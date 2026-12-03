// Compact the assembled mdBook editions and Canvas players for GitHub Pages.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import katex from "katex";

const site = process.env.TBOOK_SITE_OUT;
if (!site) throw new Error("TBOOK_SITE_OUT must point to the assembled site");
const manifest = JSON.parse(fs.readFileSync(path.join(site, "manifest.json"), "utf8"));
const macros = JSON.parse(execFileSync("python3", ["-B", "-c",
  "import json; from tools.tbook.mathrender import TEX_MACROS; print(json.dumps(TEX_MACROS))",
], { cwd: path.resolve(import.meta.dirname, ".."), encoding: "utf8" }));

function* files(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* files(file);
    else if (entry.isFile()) yield file;
  }
}

function replaceFile(file, content) {
  const temp = file + ".compact-tmp";
  fs.writeFileSync(temp, content);
  fs.renameSync(temp, file);
}

const entities = { amp: "&", quot: '"', lt: "<", gt: ">", apos: "'" };
function decodeLabel(encoded) {
  return encoded.replace(/&(?:#x([\da-f]+)|#(\d+)|(amp|quot|lt|gt|apos));/gi,
    (_, hex, decimal, name) => name ? entities[name] : String.fromCodePoint(parseInt(hex || decimal, hex ? 16 : 10)));
}

const cache = new Map();
function nativeMath(label, display) {
  const key = (display ? "block " : "inline ") + label;
  if (cache.has(key)) return cache.get(key);
  const tex = decodeLabel(label);
  let math = null;
  // A TeX comment ends at a newline. The accessible label normalizes newlines.
  // Keep the existing layout when that distinction could affect the expression.
  if (!/(?:^|[^\\])(?:\\\\)*%/.test(tex)) {
    try {
      const markup = katex.renderToString(tex, {
        output: "mathml", displayMode: display, strict: "ignore", macros: { ...macros },
      });
      const body = /<semantics>([\s\S]+)<annotation encoding="application\/x-tex">/.exec(markup);
      if (body) math = `<math${display ? ' display="block"' : ""} aria-label="${label}">${body[1]}</math>`;
    } catch (error) {
      if (!(error instanceof katex.ParseError)) throw error;
      // The original renderer can recover malformed or paper-specific TeX.
    }
  }
  if (cache.size > 60_000) cache.clear();
  cache.set(key, math);
  return math;
}

const noBreak = '<span class="tr-nobr">';
function compactPage(source) {
  const head = source.indexOf("<main>");
  const tail = source.indexOf("</main>", head);
  if (head < 0 || tail < 0) return source;
  const token = /<span class="katex" (?:role="math" aria-label="([^"]*)"|aria-hidden="true")>/g;
  const nestedSpan = /<(\/?)span\b[^>]*>/g;
  const formulas = [];
  token.lastIndex = head;
  for (let match; (match = token.exec(source)) && match.index < tail;) {
    nestedSpan.lastIndex = token.lastIndex;
    let depth = 1;
    while (depth) {
      const tag = nestedSpan.exec(source);
      if (!tag || tag.index >= tail) throw new Error("Unclosed KaTeX span in chapter");
      depth += tag[1] ? -1 : 1;
    }
    formulas.push({ start: match.index, end: nestedSpan.lastIndex, label: match[1] });
    token.lastIndex = nestedSpan.lastIndex;
  }
  const output = [];
  let copied = 0;
  for (const [i, formula] of formulas.entries()) {
    if (formula.label === undefined) continue;
    const display = source.slice(Math.max(0, formula.start - 32), formula.start).endsWith('class="katex-display">');
    const math = nativeMath(formula.label, display);
    if (!math) continue;
    let start = formula.start;
    let end = formula.end;
    let result = math;
    // mathrender.glue detaches the outer KaTeX boxes to glue punctuation. The
    // accessible label still contains the complete formula. Reunite its wrappers.
    const left = formulas[i - 1];
    const right = formulas[i + 1];
    const gluedLeft = left?.label === undefined && left && source.slice(left.end, start) === "</span>";
    const gluedRight = right?.label === undefined && right && source.slice(end, right.start) === noBreak;
    if (gluedLeft) start = left.start;
    if (gluedRight) end = right.end;
    if (gluedLeft && !gluedRight) result += "</span>";
    if (gluedRight && !gluedLeft) result = noBreak + result;
    if (start < copied) throw new Error("Overlapping KaTeX punctuation fragments");
    output.push(source.slice(copied, start), result);
    copied = end;
  }
  if (!copied) return source;
  output.push(source.slice(copied));
  return output.join("");
}

function sharePlayerFonts(player) {
  const html = fs.readFileSync(player, "utf8");
  const directory = path.dirname(player);
  const copied = new Set();
  const updated = html.replace(/url\((['"]?)(fonts\/[\w./-]+\.woff2)\1\)/g, (_, quote, url) => {
    const original = path.join(directory, url);
    const data = fs.readFileSync(original);
    const id = createHash("sha256").update(data).digest("hex");
    const shared = path.join(site, "assets", "film-fonts", id + ".woff2");
    fs.mkdirSync(path.dirname(shared), { recursive: true });
    if (!fs.existsSync(shared)) replaceFile(shared, data);
    copied.add(original);
    return `url(${quote}${path.relative(directory, shared).split(path.sep).join("/")}${quote})`;
  });
  if (updated !== html) replaceFile(player, updated);
  for (const original of copied) fs.unlinkSync(original);
}

const compressedIndex = "/* Compressed mdBook search index */";
function compactSearch(file) {
  const source = fs.readFileSync(file, "utf8").trimEnd();
  if (source.startsWith(compressedIndex)) return;
  const prefix = "window.search = Object.assign(window.search, JSON.parse('";
  const suffix = "'));";
  if (!source.startsWith(prefix) || !source.endsWith(suffix)) {
    throw new Error(`Unsupported mdBook search index in ${file}`);
  }
  // mdBook escapes backslashes and single quotes for its JavaScript string.
  const json = source.slice(prefix.length, -suffix.length).replace(/\\([\\'])/g, "$1");
  const data = gzipSync(json, { level: 9 }).toString("base64");
  // The pinned toolchain includes pako through JSZip. The unminified browser
  // distribution preserves the zlib notices; include the package license too.
  // Decode synchronously so mdBook's script.onload sees the complete index,
  // including when the book is opened from disk.
  const inflate = fs.readFileSync(new URL(import.meta.resolve("pako/dist/pako_inflate.js")), "utf8");
  const license = fs.readFileSync(new URL(import.meta.resolve("pako/LICENSE")), "utf8");
  replaceFile(file, `${compressedIndex}
/* ${license} */
(function () {
  const module = {exports: {}};
  const exports = module.exports;
  ${inflate}
  const binary = atob("${data}");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < bytes.length; ++i) bytes[i] = binary.charCodeAt(i);
  const json = new TextDecoder().decode(module.exports.inflate(bytes));
  Object.assign(window.search, JSON.parse(json));
})();
`);
}

// Pages has no whole-book print view: the Release PDF is the printable edition.
function removeWholeBookPrint(html) {
  return html.replace(/<a\b[^>]*\bhref="[^"]*\bprint\.html"[^>]*>[\s\S]*?<\/a>/g,
    (anchor) => /\bid="print-button"/.test(anchor) ? "" : anchor);
}

for (const book of manifest.books) {
  for (const edition of book.editions) {
    if (!edition.html) continue;
    const editionRoot = path.join(site, edition.html);
    // Remove the duplicate whole-book document before rendering its formulas.
    fs.rmSync(path.join(editionRoot, "print.html"), { force: true });
    for (const file of files(editionRoot)) {
      if (/^searchindex-[\da-f]+\.js$/.test(path.basename(file))) compactSearch(file);
      if (!file.endsWith(".html")) continue;
      const html = fs.readFileSync(file, "utf8");
      const withoutPrint = removeWholeBookPrint(html);
      if (/\bid="print-button"/.test(withoutPrint)) throw new Error(`Unremoved print control in ${file}`);
      const updated = compactPage(withoutPrint);
      if (updated !== html) replaceFile(file, updated);
    }
  }
  const films = path.join(site, book.slug, "films");
  if (fs.existsSync(films)) {
    for (const file of files(films)) if (path.basename(file) === "player.html") sharePlayerFonts(file);
  }
}
