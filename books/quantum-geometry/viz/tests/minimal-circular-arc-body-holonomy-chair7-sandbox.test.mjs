import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cjkLeftovers, openStill, overflowX, session, settle, stageFirstChecks, stageView, until } from '../../../../tools/node/viz-testkit.mjs';
import { readLock, readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { boundary, cayley, frame, kleinGrid, skeleton, spinor, transport } from '../minimal-circular-arc-body-holonomy-chair7-sandbox/main.js';

const screen = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8')).screen;
const book = 'quantum-geometry';
const id = 'minimal-circular-arc-body-holonomy-chair7-sandbox';
const entry = readRegistry(resolveBook(book)).visualizations.find(v => v.id===id);
const answers=['6 − 12 + 8 = 2','(-30, -32, 24, 40, 50)','w1 = (0, 0, 1)','q^4 = −64','12 = 3 + 9'];
const presets = [
  "flat-cube-to-12arc-minimal-body-morph",
  "two-arc-cayley-rational-sphere-cascade",
  "octant-loop-90deg-vector-holonomy",
  "spinor-quat-minus64-plus4096-double-cover",
  "punctured-chair7-throat42-3plus9-split"
];
const examples = [
  [1,1,[0,0,4,4,4]], [1,2,[0,-6,8,10,10]],
  [2,3,[-30,-32,24,40,50]], [3,5,[-208,-144,60,156,260]]
];

// Square the Gaussian integers 1+ui and 1+vi by repeated complex multiplication.
// All the expected coordinates, norms and quaternion powers are exact integers.
function exactChecks() {
  const complex = ([x,y],[a,b]) => [x*a-y*b,x*b+y*a];
  for (const [u,v,expected] of examples)
    assert.deepEqual(cayley(u,v).tuple,expected.map(BigInt),'Cayley tuple');
  for (let u=0n; u<=5n; u++) for (let v=0n; v<=5n; v++) {
    const [x,y]=complex([1n,u],[1n,u]), [p,r]=complex([1n,v],[1n,v]);
    const scale=1n+v*v, D=y*scale, R=(1n+u*u)*scale;
    assert.deepEqual(cayley(u,v),{
      tuple:[x*scale,y*p,y*r,D,R],meridian:R*R,slice:D*D,sphere:R*R
    },'Cayley identities');
  }

  let loop=[1,0], circle=[1,0];
  for (let n=0; n<=8; n++) {
    const [y,z]=[[1,0],[0,1],[-1,0],[0,-1]][n%4];
    assert.deepEqual(transport(n),{w:[0,y,z],inner:y,outer:[z,0,0],angle:n*90},'vector return');
    const s=spinor(n);
    assert.deepEqual(s.q,[2,2,0,0],'quaternion order');
    assert.equal(s.norm2,8);
    assert.deepEqual(s.loop,[...loop,0,0],'octant power');
    assert.deepEqual(s.circle,[circle[0],0,0,circle[1]],'single-circle power');
    loop=complex(loop,[2,2]);
    circle=complex(circle,[1,1]);
  }
  assert.deepEqual([4,8].map(n => [spinor(n).loop[0],spinor(n).circle[0]]),[[-64,-4],[4096,16]]);

  for (const open of [false,true]) {
    const body=skeleton(open);
    assert.deepEqual([body.poles.length,body.edges.length,body.cells.length,body.chi],open?[6,12,7,1]:[6,12,8,2]);
    assert.equal(body.cells.some(c => c.every(x => x===1)),!open,'positive octant');
    const pairs=new Set();
    for (const {a,b,incidence,parity} of body.edges) {
      const pole = p => (p.findIndex(x => x!==0)+1)*p.reduce((sum,x) => sum+x,0);
      const i=pole(a), j=pole(b);
      assert.notEqual(Math.abs(i),Math.abs(j));
      pairs.add([i,j].sort().join('/'));
      const collar=open && i>0 && j>0;
      assert.deepEqual([incidence,parity],collar?[1,1]:[2,0],'arc incidence');
    }
    assert.equal(pairs.size,12);
    assert.deepEqual([body.rank,body.nullity],open?[3,9]:[0,12],'diagonal projection');
  }
  console.log('PASS  exact arithmetic, all 36 Cayley inputs, 9 loop counts, both boundary projections');
}

// Only the rendering layer uses approximate coordinates.
function geometryChecks() {
  const close = (a,b) => Math.abs(a-b)<1e-9;
  const dot = (a,b) => a.reduce((sum,x,i) => sum+x*b[i],0);
  for (const {a,b} of skeleton(false).edges) {
    const cube=[0,0.5,1].map(t => boundary(a,b,t,0));
    assert.ok(cube[0].every((x,i) => close(x+cube[2][i],2*cube[1][i])),'flat edge');
    assert.ok(cube[0].every(x => close(3*x*x,1)),'cube corners');
    for (const t of [0,0.25,0.5,0.75,1]) {
      const p=boundary(a,b,t,1);
      assert.ok(close(dot(p,a),Math.cos(t*Math.PI/2)) && close(dot(p,b),Math.sin(t*Math.PI/2)),'quarter arc');
    }
  }
  for (let k=0; k<24; k++) {
    const {point,tangent}=frame(k/3);
    assert.ok(close(point[k%3],1),'ordered arc endpoints');
    const mid=frame((k+0.5)/3);
    assert.ok(close(dot(mid.point,mid.tangent),0) && close(dot(mid.tangent,mid.tangent),1));
    const normal=(k+2)%3;
    assert.ok(close(mid.tangent[normal],tangent[normal]),'constant geodesic normal component');
    if (k%3===0) assert.ok(close(dot(tangent,transport(k/3).w),1));
  }
  console.log('PASS  cube edges, quarter arcs and 24 geodesic segments');
}

async function inkBounds(page) {
  return page.evaluate(async () => {
    TRV.kit.flush();
    await TRV.kit.ready();
    TRV.kit.flush();
    const canvas=document.querySelector('canvas.solid-gl') || document.querySelector('#cv');
    const {width:w,height:h}=canvas;
    const copy=document.createElement('canvas');
    copy.width=w;
    copy.height=h;
    const ctx=copy.getContext('2d');
    ctx.drawImage(canvas,0,0);
    const pixels=ctx.getImageData(0,0,w,h).data;
    let left=w, right=-1, top=h, bottom=-1;
    for (let i=0; i<w*h; i++) {
      if (pixels[i*4+3]===0) continue;
      const x=i%w, y=Math.floor(i/w);
      left=Math.min(left,x);
      right=Math.max(right,x);
      top=Math.min(top,y);
      bottom=Math.max(bottom,y);
    }
    const rect=canvas.getBoundingClientRect();
    const title=document.querySelector('.hud-tl').getBoundingClientRect();
    const legend=document.querySelector('.hud-bl').getBoundingClientRect();
    const clearHud=rect.top+top*rect.height/h>title.bottom && rect.top+(bottom+1)*rect.height/h<legend.top;
    return {extent:[(right-left+1)/w,(bottom-top+1)/h],clearHud,clipped:left<=0 || top<=0 || right>=w-1 || bottom>=h-1};
  });
}

async function citedReadouts(page,i) {
  const hud=page.locator('#stage .hud-tl');
  assert.ok(await hud.isVisible());
  const text=await hud.innerText();
  assert.ok(text.includes(answers[i]),text);
  const detail=['χ(RP²) = 1 · χ(K₁₆) = 0 · ℚ[η]/(η³)','(A,B,C,D,R)','w₀ × w1 = (1, 0, 0)','(1+k)^4 = −4','7 × 3 = 21'];
  assert.ok(text.includes(detail[i]),text);
}

async function narrow(T,lang,width) {
  const page=await T.newPage();
  await page.setViewportSize({width,height:500});
  for (const preset of presets) {
    await T.goto(book,id,'?embed=1&lang='+lang+'&preset='+preset,page);
    await page.evaluate(() => document.fonts.ready);
    await settle(page);
    assert.equal(await page.locator('[data-preset][aria-pressed=true]').getAttribute('data-preset'),preset);
    await citedReadouts(page,presets.indexOf(preset));
    if (preset===presets[4]) {
      const num=await page.innerText('#comparison');
      assert.match(num,/NUM.*inc = 1.*inc = 2/);
      await page.click('[data-lens=model]');
      assert.match(await page.innerText('#comparison'),/MODEL.*π_macro.*3.*9/);
      await page.click('[data-lens=num]');
      assert.equal(await page.innerText('#comparison'),num);
      await settle(page);
    }
    if (preset===presets[1]) {
      await page.click('#rew');
      await settle(page);
      await stageChecks(page,lang);
      for (const [j,[u,v,expected]] of examples.entries()) {
        await page.locator('#stageHandle').press(j ? 'ArrowRight' : 'Home');
        const visible=await page.innerText('#stageSub');
        assert.ok(visible.includes('('+u+','+v+')') && visible.includes('('+expected.join(', ')+')'),visible);
        const [a,b,c,d,r]=expected;
        assert.equal(await page.innerText('#comparison'),[
          'A²+D²=R² · '+(a*a+d*d)+' = '+r*r,
          'B²+C²=D² · '+(b*b+c*c)+' = '+d*d,
          'A²+B²+C²=R² · '+(a*a+b*b+c*c)+' = '+r*r
        ].join('\n'));
        await settle(page);
        const handle=page.locator('#stageHandle');
        const {x,y,width,height}=await handle.boundingBox();
        const cx=x+width/2, cy=y+height/2;
        const step=j===examples.length-1 ? -1 : 1;
        await page.mouse.move(cx,cy);
        await page.mouse.down();
        await page.mouse.move(cx+step*60,cy,{steps:2});
        assert.ok((await page.innerText('#stageSub')).includes('('+examples[j+step][2].join(', ')+')'));
        await page.mouse.move(cx,cy);
        await page.mouse.up();
        assert.equal(await page.innerText('#stageSub'),visible);
      }
      await page.locator('#stageHandle').press('ArrowLeft');
      await settle(page);
    }
    if (lang==='en') assert.deepEqual(await cjkLeftovers(page),[]);
    for (const scale of [1,1.18]) {
      if (scale>1) {
        await page.evaluate(factor => {
          for (const el of document.querySelectorAll('.hud-tl .big,.hud-tl .sub,.hud-bl'))
            el.style.fontSize=parseFloat(getComputedStyle(el).fontSize)*factor+'px';
        },scale);
        await settle(page);
      }
      const view=await stageView(page,'#stage',true);
      await stageChecks(page,lang);
      const {extent,clearHud,clipped}=await inkBounds(page);
      const x=await overflowX(page);
      const label=[lang,width,preset,scale,extent.map(a => a.toFixed(3)).join('×')].join(' ');
      T.check(label+' clearHud='+clearHud+' overflowX='+x,
        extent.every(a => a>=0.54) && !clipped && clearHud && x===0 && !view.hud.length && !view.layout.length,
        JSON.stringify({view,clipped}));
    }
  }
  await page.close();
}

async function embeddedPlayback(T) {
  const host=await T.newPage();
  // A same-origin book page keeps animation frames available to the scrolled-out iframe.
  await host.route(T.origin+'/chapter',route => route.fulfill({contentType:'text/html',
    body:`<body style="margin:0;height:300vh"><iframe width="740" height="620"
      src="${T.url(book,id,'?embed=1&lang=en')}"></iframe></body>`}));
  await host.goto(T.origin+'/chapter');
  const page=host.frames()[1];
  await settle(page);
  await page.evaluate(() => {
    document.getElementById('rew').click();
    document.getElementById('play').click();
  });
  assert.ok(await until(page,() => document.getElementById('lam').valueAsNumber>0));
  const before=await page.evaluate(() => TRV.solids[0].contexts);
  assert.equal(await page.getAttribute('#play','aria-pressed'),'true');
  await host.evaluate(() => scrollTo(0,innerHeight*2));
  await page.waitForFunction(() => TRV.solids[0].parked());
  const counts=await page.evaluate(async () => {
    const sc=TRV.solids[0], slider=document.getElementById('lam');
    const start=slider.valueAsNumber;
    for (let frame=0;frame<4;frame++) await new Promise(requestAnimationFrame);
    const paused=slider.valueAsNumber===start && document.getElementById('play').getAttribute('aria-pressed')==='false';
    // Exercise the clock's repaint path even while automatic ticks are paused.
    for (const t of [0.1,0.2,0.3]) {
      slider.valueAsNumber=t;
      slider.dispatchEvent(new Event('input',{bubbles:true}));
      await new Promise(requestAnimationFrame);
    }
    return {after:sc.contexts,parked:sc.parked(),paused};
  });
  assert.deepEqual(counts,{after:before,parked:true,paused:true},'no offscreen WebGL contexts');
  await host.evaluate(() => scrollTo(0,0));
  await page.waitForFunction(() => !TRV.solids[0].parked());
  await settle(page);
  assert.equal(await page.evaluate(() => TRV.solids[0].contexts),before+1);
  await page.click('[data-preset="'+presets[4]+'"]');
  await page.click('[data-lens=model]');
  assert.ok(await page.isVisible('#model'));
  assert.match(await page.innerText('#modelNote'),/Rank 3.*Nullity 9/);
  await page.click('[data-lens=num]');
  assert.ok(await page.isHidden('#model'));
  await host.close();
  T.check('playing embed parks on scroll, creates zero offscreen contexts and resumes rendering',true);
}

async function cardMotion(T) {
  for (const query of ['', '&shot=1', '&reduced']) {
    const p=await T.open(book,id,'?lang=en'+query,{reducedMotion:query==='&reduced' ? 'reduce' : 'no-preference'});
    await settle(p);
    const {start,clicked,end}=await p.evaluate(preset => {
      const cam=TRV.solids[0].cam, start=cam.yaw;
      document.querySelector('[data-preset="'+preset+'"]').click();
      const clicked=cam.yaw;
      TRV.kit.flush();
      return {start,clicked,end:cam.yaw};
    },presets[1]);
    assert.notEqual(start,end);
    assert.equal(clicked,query ? end : start,'card tween vs instant view '+query);
    await p.context().close();
  }
  T.check('interactive card transition, still and reduced motion',true);
}

async function quotientChecks(p) {
  // RP² has one pole per axis, two arc classes per axis pair and four relative sign pairs.
  const plane=[3,3*2,2**2];
  // Start with an unglued square mesh. Fuse opposite sides and the four corners.
  const n=4, grid=[(n+1)**2-2*(n-1)-3,2*n*(n+1)-2*n,n*n];
  const {faces}=kleinGrid();
  assert.deepEqual(faces.slice(-n),[[12,13,3,0],[13,14,2,3],[14,15,1,2],[15,12,0,1]],'reversed throat');
  const equation=([v,e,f]) => `${v} − ${e} + ${f} = ${v-e+f}`;
  // Values and first two derivatives of x and y at zero, using the product rule.
  const square=([x,d,dd]) => [x*x,2*x*d,d*d+x*dd];
  const y2=square([0,2,0]), jet=square([1,0,-4]).map((x,i) => x+y2[i]);
  assert.deepEqual(jet,[1,0,0]);
  assert.deepEqual((await p.locator('#readouts dd').allTextContents()).slice(-3),[
    'RP²  '+equation(plane),'K₁₆  '+equation(grid),'(1 − 2η²)² + (2η)² mod η³ = ('+jet.join(', ')+')'
  ]);
}

async function shellChecks(T, p, closeId) {
  const mismatches = await p.evaluate(tokens => {
    const root = getComputedStyle(document.documentElement);
    return Object.entries(tokens).filter(([key, value]) => root.getPropertyValue('--tr-' + key).trim() !== value);
  }, screen);
  T.check('All 22 screen tokens reach the page', Object.keys(screen).length === 22 && !mismatches.length, JSON.stringify(mismatches));
  const missing = await p.evaluate(() => [
    '.app.lab#app', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
    '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
    '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
    '#stage .hud-tr', '#tour', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]'
  ].filter(selector => !document.querySelector(selector)));
  T.check('Standalone shell is complete', !missing.length, missing.join(' | '));
  T.check('The lab has exactly five direct children in order', await p.evaluate(() => {
    const app = document.getElementById('app');
    const expected = ['header.top', 'aside.col.deck', 'main.center', 'aside.col.side', 'footer.rail'];
    return document.querySelectorAll('#app.app.lab').length === 1 && app.childElementCount === 5 &&
      [...app.children].map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))
        .every((name, i) => name === expected[i]);
  }));

  const uniqueIds = () => {
    const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
    return document.querySelectorAll('[id="infoBtn"]').length === 1 &&
      document.querySelectorAll('aside.col.side #evidence #infoBtn').length === 1 &&
      ids.length === new Set(ids).size;
  };
  T.check('One sidebar info button and unique IDs before opening the drawer', await p.evaluate(uniqueIds));
  await p.click('#infoBtn');
  T.check('One sidebar info button and unique IDs while the drawer is open', await p.evaluate(uniqueIds));
  T.check('Info opens a centered modal and disables the page behind it', await p.evaluate(id => {
    const drawer = document.querySelector('#drawer'), app = document.querySelector('#app');
    const r = drawer.querySelector('.sheet').getBoundingClientRect();
    return drawer.hidden === false && app.inert === true && app.getAttribute('aria-hidden') === 'true' &&
      document.activeElement.id === id && Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 &&
      r.width > 0 && r.width <= 760 + 2 && r.height > 0;
  }, closeId));
  const lastLink = p.locator('#drawer a[href]:visible').last();
  for (const blur of [false, true]) {
    const mode = blur ? ' after focus loss' : '';
    if (blur) await p.evaluate(() => document.activeElement.blur());
    await p.keyboard.press('Shift+Tab');
    T.check('Shift+Tab reaches the last visible drawer link' + mode, await lastLink.evaluate(el => el === document.activeElement));
    if (blur) await p.evaluate(() => document.activeElement.blur());
    await p.keyboard.press('Tab');
    T.check('Tab returns to Close' + mode, await p.evaluate(id => document.activeElement.id === id, closeId));
  }
  await p.keyboard.press('Escape');
  T.check('Escape restores the app and opener focus', await p.evaluate(() => {
    const app = document.querySelector('#app');
    return document.querySelector('#drawer').hidden === true && app.inert === false && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.querySelector('#infoBtn');
  }));
}

async function drawerChecks(T,p,lang) {
  T.check('Visible sidebar evidence matches the drawer without duplicate IDs', await p.evaluate(() => {
    const side = [...document.querySelectorAll('aside.col.side .lean')];
    const copy = document.querySelectorAll('#drawer .drawer-evidence .lean');
    return side.length > 0 && side.length === copy.length && !document.querySelector('.drawer-evidence [id]') &&
      side.every((box, i) => {
        const rect = box.getBoundingClientRect();
        const css = getComputedStyle(box);
        return box.closest('#evidence') && rect.width > 0 && rect.height > 0 &&
          css.visibility === 'visible' && css.display !== 'none' && Number(css.opacity) > 0 &&
          box.className === copy[i].className && box.textContent === copy[i].textContent;
      });
  }));
  const crumb=p.getByRole('link',{name:lang==='en' ? '◂ Visualizations' : '◂ 可视化索引',exact:true});
  assert.equal(await crumb.getAttribute('href'),'../');
  const dialog=p.getByRole('dialog');
  const focused=selector => p.locator(selector).evaluate(el => el===document.activeElement);
  const inert=() => p.locator('.app').evaluate(el => el.inert);
  const open=async () => {
    await p.locator('#infoBtn').press('Enter');
    assert.ok(await dialog.isVisible() && await inert() && await focused('#closeInfo'));
  };
  const closed=async () => {
    assert.ok(await dialog.isHidden() && !await inert() && await focused('#infoBtn'));
  };
  await open();
  assert.equal(await dialog.getAttribute('aria-modal'),'true');
  assert.ok(await dialog.evaluate(el => el.scrollWidth<=el.clientWidth));
  if (lang==='en') {
    assert.deepEqual(await cjkLeftovers(p),[]);
    assert.doesNotMatch(await p.innerText('body'),/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/u);
  }
  const gids=entry.lean.map(ref => ref.gid);
  const lock=readLock();
  assert.equal(await dialog.locator('.revision').innerText(),lock.commit);
  assert.match(await dialog.locator('.measurement').innerText(),lang==='en' ? /official Lean backend/ : /官方 Lean 后端/);
  for (const gid of gids.slice(0,8)) assert.deepEqual(lock.declarations[gid].axioms,[],gid);
  assert.equal(gids.length,22);
  assert.equal(new Set(gids).size,22);
  for (const [kind,color] of Object.entries({num:'cyan',model:'amber',argued:'violet',open:'warn'})) {
    const badge=dialog.locator('.lean.'+kind+' .ok');
    assert.equal(await badge.innerText(),kind.toUpperCase());
    await checkColor(badge,color);
  }
  const literature=await dialog.locator('.lean.argued').innerText();
  for (const name of ['Girard','Gauss','Bonnet','Klein','Hatcher','Rodrigues','Hamilton','Cayley',
    'Lipschitz','Hurwitz','Levi-Civita','Cartan','Dirac','Regge','Wilson','Golomb','Baake & Grimm','Tsiokos','Chair7','Chair44'])
    assert.ok(literature.includes(name),name);
  const groups=await dialog.locator('.lean:has(a[data-lean-gid])').evaluateAll(boxes =>
    boxes.map(box => [box.hasAttribute('data-axiom-free'),
      [...box.querySelectorAll('a[data-lean-gid]')].map(a => a.dataset.leanGid)]));
  assert.deepEqual(groups,[[true,gids.slice(0,8)],[false,gids.slice(8)]]);
  const links = await p.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
    anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
  assert.deepEqual(links, [
    ['§29.14', `../../${lang}/ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.html#sec-ch29-minimal-circular-arc-body-oksg-skeleton-holonomy-chair7`],
    ['A208', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
  ], lang + ' drawer links');
  const noSection = p.locator('#drawer a[data-lean-gid="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section"]');
  assert.deepEqual(await noSection.allTextContents(), ['no_continuous_global_section']);
  await p.keyboard.press('Shift+Tab');
  assert.ok(await focused(`#drawer a[data-lean-gid="${gids.at(-1)}"]`));
  await p.keyboard.press('Tab');
  assert.ok(await focused('#closeInfo'));
  await p.keyboard.press('Tab');
  assert.ok(await focused(`#drawer .${lang} a[href*="ch29-s14"]`));
  await p.keyboard.press('Escape');
  await closed();
  await open();
  await p.click('#closeInfo');
  await closed();
  await open();
  await p.locator('#drawer').click({position:{x:2,y:2}});
  await closed();
  T.check(lang+' '+p.viewportSize().width+' drawer, ordered baselines, Tab cycle and focus restoration',true);
}

async function phoneAndStills(T,lang) {
  const p=await T.open(book,id,'?lang='+lang,{viewport:{width:390,height:844}});
  await settle(p);
  await drawerChecks(T,p,lang);
  for (const [i,preset] of presets.entries()) {
    await p.click(`[data-preset="${preset}"]`);
    await p.locator('#stage').scrollIntoViewIfNeeded();
    await settle(p);
    const ink=await inkBounds(p);
    await stageChecks(p,lang);
    assert.ok(!ink.clipped && ink.clearHud && ink.extent.every(a => a>=0.54),JSON.stringify(ink));
    assert.equal(await overflowX(p),0);
    assert.equal(await p.innerText('#hero'),answers[i]);
    if (lang==='en') assert.deepEqual(await cjkLeftovers(p),[]);
    const still=await openStill(T,book,id,preset,lang);
    await citedReadouts(still,i);
    if (i===3) assert.match(await still.innerText('#comparison'),/q\^8 = \+4096 · \(1\+k\)\^8 = \+16/);
    if (i===1) assert.deepEqual((await still.innerText('#comparison')).split('\n'),[
      'A²+D²=R² · 2500 = 2500','B²+C²=D² · 1600 = 1600','A²+B²+C²=R² · 2500 = 2500',
      ...examples.map(([u,v,tuple]) => '('+u+', '+v+') → ('+tuple.join(', ')+')')]);
    if (lang==='en') assert.deepEqual(await cjkLeftovers(still),[]);
    assert.ok(await still.isHidden('#stageHandle'));
    await still.context().close();
  }
  await p.context().close();
  T.check(lang+' 390×844 phone and five cited stills',true);
}

async function controls(T,lang) {
  const p=await T.goto(book,id,'?lang='+lang);
  await settle(p);
  assert.deepEqual(p.viewportSize(),{width:1440,height:900});
  assert.deepEqual(entry.presets,presets);
  assert.deepEqual(await p.locator('[data-preset]').evaluateAll(cards =>
    cards.map(card => [card.dataset.preset,card.querySelector('.cn.zh').textContent,card.querySelector('.cn.en').textContent])),
    presets.map(key => [key,entry.preset_titles[key].zh,entry.preset_titles[key].en]));
  await shellChecks(T,p,'closeInfo');
  await drawerChecks(T,p,lang);
  const hero=() => p.innerText('#hero');
  const choose=i => p.click('[data-preset="'+presets[i]+'"]');
  const press=(selector,key) => p.locator(selector).press(key);
  const camera=() => p.evaluate(() => ({...TRV.solids[0].cam}));
  const before=await camera();
  const {x,y,width,height}=await p.locator('#stage').boundingBox();
  await p.mouse.move(x+width/2,y+height/2);
  await p.mouse.down();
  await p.mouse.move(x+width*0.65,y+height*0.6,{steps:4});
  await p.mouse.up();
  await p.mouse.wheel(0,-60);
  assert.ok(await until(p,z => TRV.solids[0].cam.zoom>z,before.zoom));
  const after=await camera();
  assert.notEqual(before.yaw,after.yaw);
  await press('#stage','w');
  assert.ok((await camera()).pitch>after.pitch);
  await press('#stage','-');
  assert.ok((await camera()).zoom<after.zoom);
  await choose(1);
  await press('#stage','a');
  await p.evaluate(key => {
    document.getElementById('resetView').click();
    document.querySelector('[data-preset="'+key+'"]').click();
  },presets[4]);
  await settle(p);
  const chairView=await camera();
  assert.ok(Math.abs(chairView.yaw+2.35)<1e-9 && Math.abs(chairView.pitch-0.60)<1e-9 &&
    chairView.zoom===1,'Chair7 view after interrupting a Cayley reset '+JSON.stringify(chairView));
  for (const [i,preset] of presets.entries()) {
    await choose(i);
    await settle(p);
    const ink=await inkBounds(p);
    await stageChecks(p,lang);
    assert.ok(!ink.clipped && ink.clearHud && ink.extent.every(a => a>=0.54),JSON.stringify(ink));
    assert.equal(await hero(),answers[i]);
    assert.equal(await p.locator('.key').count(),1);
    assert.ok(await p.locator('#readouts dd').count()<=6);
    const ledger=await p.innerText('#readouts');
    if (i===0) await quotientChecks(p);
    if (i===4) {
      assert.doesNotMatch(ledger,/rank|nullity|π_macro|秩|零度/i);
      assert.deepEqual((await p.locator('#readouts dd').allTextContents()).slice(1,4),[
        '3 '+(lang==='en'?'arcs':'条弧')+' · inc = 1 (mod 2)',
        '9 '+(lang==='en'?'arcs':'条弧')+' · inc = 2 ≡ 0 (mod 2)',
        '7 × 3 = 21 '+(lang==='en'?'incidences':'次关联')
      ]);
    }
    await p.click('[data-lens=model]');
    assert.ok(await p.isVisible('#model'));
    assert.equal(await p.innerText('#readouts'),ledger);
    if (i===4) {
      assert.match(await p.innerText('#modelNote'),lang==='en' ? /π_macro.*Rank 3.*Nullity 9/ : /π_macro.*秩 3.*零度 9/);
      await p.click('#puncture');
      assert.ok((await p.innerText('#modelNote')).startsWith('∂₂[S_oct] = 0'));
      assert.doesNotMatch(await p.innerText('#modelNote'),/π_macro|Rank|Nullity|秩|零度|42/);
      assert.match(await p.innerText('#modelNote'),lang==='en' ? /Closed sphere: all 12 even-incidence arcs cancel modulo 2/ : /闭合球面 12 条偶关联内弧模 2 全相消/);
      assert.match(await p.innerText('#readouts'),/8 × 3 = 24/);
      await p.click('#puncture');
      assert.equal(await p.innerText('#readouts'),ledger);
    }
    if (lang==='en') assert.deepEqual(await cjkLeftovers(p),[]);
    await p.click('[data-lens=num]');
    assert.ok(await p.isHidden('#model'));
    if (i===1 || i===4) await geometryColors(p,i);
    await handleChecks(p,i);
    assert.equal(await overflowX(p),0);
    T.check(lang+' '+preset+' desktop, ledger and lens',true);
  }
  await choose(0);
  await press('#lambda','Home');
  assert.equal(await hero(),'8 − 12 + 6 = 2');
  await press('#lambda','ArrowRight');
  assert.equal(await hero(),'λ = 0.01');
  await choose(1);
  await settle(p);
  assert.equal(await p.locator('#stageHandle').getAttribute('data-occluded'),'false');
  const defaultCascade=await hero(), defaultHandle=await p.locator('#stageHandle').boundingBox();
  await p.mouse.move(defaultHandle.x+defaultHandle.width/2,defaultHandle.y+defaultHandle.height/2);
  await p.mouse.down();
  const cx=defaultHandle.x+defaultHandle.width/2, cy=defaultHandle.y+defaultHandle.height/2;
  const uValue=() => p.locator('#u').evaluate(el => el.valueAsNumber);
  await p.mouse.move(cx,cy+3);
  assert.equal(await uValue(),2,'sub-threshold vertical jitter');
  await p.mouse.move(cx+65,cy+65);
  const halfway=await uValue();
  await p.mouse.move(cx+130,cy+130);
  const diagonal=await uValue();
  assert.ok(2<halfway && halfway<diagonal,'monotone diagonal drag');
  await p.mouse.move(cx+130,cy+131);
  await p.mouse.up();
  assert.equal(await uValue(),diagonal,'crossing the diagonal preserves the initial drag axis');
  assert.notEqual(await hero(),defaultCascade);
  await choose(1);
  await p.locator('#lam').press('Home');
  assert.match(await p.innerText('#explain'),lang==='en' ? /At endpoint t = 1.*interpolates/ : /终点 t = 1.*中途/);
  let firstSlice;
  for (const [i,[,,expected]] of examples.entries()) {
    await p.locator('#stops button').nth(i).click();
    assert.equal(await hero(),'('+expected.join(', ')+')');
    if (i<2) {
      const {circles,tubes,magenta}=await renderedGeometry(p);
      const slice=circles.filter(([,,,s]) => s.color===magenta);
      assert.deepEqual(slice.map(c => c.slice(0,3)),[[[0,0,0],[1,0,0],1]]);
      const arc=tubes.find(([name]) => name==='latitude')[1];
      const end=arc.at(-1).map(x => Number(x.toFixed(9)));
      assert.deepEqual(end,expected.slice(0,3).map(x => x/expected[4]));
      if (i===0) firstSlice={slice,arc};
      else {
        assert.deepEqual(slice,firstSlice.slice,'fixed u preserves the transverse circle');
        assert.notDeepEqual(arc,firstSlice.arc,'v selects a different arc');
      }
    }
  }
  await press('#u','Home');
  await press('#v','Home');
  assert.equal(await hero(),'(1, 0, 0, 0, 1)');
  await choose(2);
  await p.click('#rew');
  await press('#stage',' ');
  assert.ok(await until(p,() => document.getElementById('lam').valueAsNumber>0));
  await press('#stage',' ');
  await press('#loops','Home');
  for (let n=1; n<=8; ++n) {
    await press('#loops','ArrowRight');
    const expected=['0, 1, 0','0, 0, 1','0, -1, 0','0, 0, -1'][n%4];
    assert.equal(await hero(),'w'+n+' = ('+expected+')');
  }
  await choose(3);
  await settle(p);
  for (const [loops,vector,spinor] of [
    [1,[0,0,1],[0,Math.SQRT1_2,Math.SQRT1_2]],
    [4,[0,1,0],[0,-1,0]],
    [8,[0,1,0],[0,1,0]]
  ]) {
    await p.locator('#stops button').filter({hasText:'N = '+loops}).click();
    const {arrows,cyan,amber}=await renderedGeometry(p);
    assert.deepEqual(arrows.map(([,,style]) => style.color),[cyan,amber]);
    for (const [i,expected] of [vector,spinor].entries()) {
      const [a,b]=arrows[i], d=b.map((x,j) => x-a[j]);
      const len=Math.hypot(...d);
      assert.ok(expected.every((x,j) => Math.abs(x-d[j]/len)<1e-9),'arrow '+i+' at N = '+loops);
    }
  }
  await press('#stage','Home');
  await press('#stage','End');
  assert.equal(await hero(),'q^8 = +4096');
  assert.match(await p.innerText('#readouts'),/\+16/);
  await choose(4);
  await p.click('#puncture');
  assert.equal(await hero(),'12 = 0 + 12');
  await p.click('#puncture');
  assert.equal(await hero(),'12 = 3 + 9');
  for (const i of [0,4]) {
    await choose(i);
    await p.evaluate(() => {
      TRV.solids[0].view([0.77,0.60],0);
      TRV.kit.flush();
    });
    const handle=p.locator('#stageHandle'), before=await camera();
    assert.equal(await handle.evaluate(el => getComputedStyle(el).pointerEvents),'none');
    const box=await handle.boundingBox();
    await p.mouse.move(box.x+box.width/2,box.y+box.height/2);
    await p.mouse.down();
    await p.mouse.move(box.x-40,box.y,{steps:2});
    await p.mouse.up();
    assert.notEqual((await camera()).yaw,before.yaw);
    assert.equal(await hero(),answers[i]);
    await press('#stage','r');
    await settle(p);
    assert.notEqual(await handle.evaluate(el => getComputedStyle(el).pointerEvents),'none');
  }
  T.check(lang+' interactive controls, pointer orbit, zoom, keyboard, transport and puncture',true);
}

async function checkColor(locator,token) {
  const {actual,expected,green,border}=await locator.evaluate((el,name) => {
    const probe=document.createElement('span');
    el.append(probe);
    const color=key => {
      probe.style.color='var(--'+key+')';
      return getComputedStyle(probe).color;
    };
    const expected=color(name), green=color('ok');
    probe.remove();
    const style=getComputedStyle(el);
    return {actual:style.color,expected,green,border:el.matches('.handle') ? style.borderTopColor : null};
  },token);
  assert.notEqual(actual,green);
  assert.equal(actual,expected,token);
  if (border) assert.equal(border,expected);
}

async function stageChecks(p,lang) {
  const stage=p.locator('#stage'), handle=stage.locator('button.handle#stageHandle');
  assert.equal(await stage.evaluate(el => getComputedStyle(el).containerType),'size');
  assert.equal(await stage.getAttribute('role'),'region');
  assert.equal(await stage.getAttribute('aria-keyshortcuts'),'a d w s + - r');
  assert.equal(await stage.getAttribute('aria-label'),lang==='en'
    ? 'Interactive 3D minimal circular-arc body stage (WASD orbit, plus or minus zoom, R reset)'
    : '三维极小圆弧体交互舞台（WASD 旋转，加减号缩放，R 复位）');
  assert.equal(await handle.getAttribute('aria-label'),lang==='en'
    ? 'Drag or use arrow keys to adjust current geometric parameter' : '拖动或用方向键调节当前几何参数');
  assert.ok(await handle.isVisible());
  assert.ok(await handle.evaluate(el => {
    const style=getComputedStyle(el);
    return style.pointerEvents!=='none' && Number(style.opacity)>0;
  }),'projected handle accepts pointer input');
  await checkColor(handle,'amber');
  assert.ok(await handle.evaluate(el => {
    const box=el.getBoundingClientRect(), stage=el.parentElement.getBoundingClientRect();
    const clearTags=[...el.parentElement.querySelectorAll('.tag:not([hidden])')].every(tag => {
      const r=tag.getBoundingClientRect();
      return r.right<=box.left || r.left>=box.right || r.bottom<=box.top || r.top>=box.bottom;
    });
    return clearTags && box.left>stage.left && box.right<stage.right &&
      box.top>document.querySelector('.hud-tl').getBoundingClientRect().bottom &&
      box.bottom<document.querySelector('.hud-bl').getBoundingClientRect().top;
  }),'handle clears visible labels, title and legend');
}

// Inspect the calls reaching the real renderer during one repaint.
async function renderedGeometry(p) {
  return p.evaluate(() => {
    const sc=TRV.solids[0], {ink,amber,violet,magenta,cyan}=TRV.palette;
    const calls={line:[],circle:[],tube:[],arrow:[]};
    const originals={};
    for (const name of Object.keys(calls)) {
      originals[name]=sc[name];
      sc[name]=(...args) => {
        calls[name].push(args);
        return originals[name](...args);
      };
    }
    try {
      TRV.kit.flush();
    } finally { Object.assign(sc,originals); }
    return {lines:calls.line,circles:calls.circle,tubes:calls.tube,arrows:calls.arrow,ink,amber,violet,magenta,cyan};
  });
}

async function geometryColors(p,index) {
  const {lines,circles,tubes,ink,amber,violet}=await renderedGeometry(p);
  if (index===1) {
    const neutral=lines.filter(([,s]) => s.color===ink && !s.dash).map(([points]) =>
      points.map(point => point.map(n => Number(n.toFixed(9)))));
    const o=[0,0,0], center=[-0.6,0,0];
    assert.deepEqual(neutral,[[o,[-0.6,0.8,0],center,o],
      [center,[-0.6,-0.64,0],[-0.6,-0.64,0.48],center]],'closed meridian and slice for (2,3)');
  } else {
    assert.deepEqual(lines.map(([,s]) => [s.dash,s.color]),Array(3).fill([[5,5],ink]));
    assert.deepEqual(circles.map(([,,r,s]) => [r,s.color]),[[0.43,ink],[0.47,ink]]);
    const seams=tubes.filter(([key]) => key.startsWith('seam'));
    assert.equal(seams.length,12);
    assert.equal(tubes.filter(([,,s]) => s.color===amber).length,3);
    for (const [key,points,s] of seams) {
      const positive=[points[0],points.at(-1)].every(point => Math.max(...point)>0.99);
      assert.equal(s.color,positive ? amber : violet,key);
    }
    assert.deepEqual(await p.locator('#stage .tag.c-am:visible').allTextContents(),['42']);
  }
}

async function handleChecks(p,i) {
  const handle=p.locator('#stageHandle');
  await settle(p);
  const rim=[Math.SQRT1_2,Math.SQRT1_2,0];
  const focus=[rim,[-0.6,-0.64,0.48],[1,0,0],[0,-0.875,0],rim][i];
  const error=await handle.evaluate((el,focus) => {
    const [x,y]=TRV.solids[0].p(focus);
    return Math.hypot(parseFloat(el.style.left)-x,parseFloat(el.style.top)-y);
  },focus);
  assert.ok(error<1,presets[i]+' projection error '+error);
  const input=p.locator(['#lambda','#u','#loops','#loops','#puncture'][i]);
  const read=() => input.evaluate(el => el.valueAsNumber ?? Number(el.getAttribute('aria-pressed')==='true'));
  const first=['8 − 12 + 6 = 2','(10, 0, 0, 0, 10)','w0 = (0, 1, 0)','q^0 = +1','12 = 0 + 12'];
  const next=['λ = 0.01','(0, -16, 12, 20, 20)',answers[2],'q^1 = (2, 2, 0, 0)',answers[4]];
  const last=[answers[0],'(-240, -80, 60, 100, 260)','w8 = (0, 1, 0)','q^8 = +4096',answers[4]];
  const step=i===0 ? 0.01 : 1, max=[1,5,8,8,1][i];
  for (const [key,value,hero] of [['Home',0,first],['ArrowRight',step,next],['ArrowLeft',0,first],
    ['ArrowUp',step,next],['ArrowDown',0,first],['End',max,last]]) {
    await handle.press(key);
    assert.equal(await read(),value,presets[i]+' '+key);
    assert.equal(await p.innerText('#hero'),hero[i],key);
  }
  await settle(p);
  const box=await handle.boundingBox(), x=box.x+box.width/2, y=box.y+box.height/2;
  const camera=() => p.evaluate(() => ({...TRV.solids[0].cam}));
  const before=await camera();
  await p.mouse.move(x,y);
  await p.mouse.down();
  await p.mouse.move(x-100,y,{steps:3});
  assert.ok(await read()<max,presets[i]+' drag');
  assert.notEqual(await p.innerText('#hero'),last[i]);
  await p.mouse.move(x,y);
  await p.mouse.up();
  assert.equal(await read(),max);
  assert.equal(await p.innerText('#hero'),last[i]);
  assert.deepEqual(await camera(),before);
}

exactChecks();
geometryChecks();
const T=await session();
try {
  await stageFirstChecks(T,book,id,{solid:true});
  await cardMotion(T);
  await embeddedPlayback(T);
  for (const lang of ['en','zh']) {
    await controls(T,lang);
    await phoneAndStills(T,lang);
    for (const width of [334,360]) await narrow(T,lang,width);
  }
} catch (error) {
  T.check('sandbox assertions',false,error.stack);
} finally {
  T.check('zero console, page and request errors',T.errors.length===0,T.errors.join(' | '));
  await T.finish();
}
