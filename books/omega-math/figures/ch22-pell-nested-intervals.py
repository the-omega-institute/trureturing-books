"""Four Pell intervals, each magnified to the full width of the row below it, trap the point whose square is 2."""

from fractions import Fraction
from math import isqrt

SIZE = (480, 556)
ALT = {
    "zh": "四行水平线段依次是区间 I₀=[1, 3/2]、I₁=[7/5, 3/2]、I₂=[7/5, 17/12]、I₃=[41/29, 17/12]，"
          "宽度为 1/2、1/10、1/60、1/348。每行里的粗线段是下一个区间，斜线把它放大成下一行的整个宽度，"
          "累计放大 1、5、30、174 倍。青色分数的平方小于 2，品红分数的平方大于 2，虚线标出的根号二始终夹在两者之间。",
    "en": "Four rows show the intervals I₀=[1, 3/2], I₁=[7/5, 3/2], I₂=[7/5, 17/12], I₃=[41/29, 17/12], of "
          "widths 1/2, 1/10, 1/60, 1/348. The thick segment in each row is the next interval, and slanted lines "
          "magnify it to the full width of the row below, for total magnifications 1, 5, 30, 174. Cyan fractions "
          "have square below 2, magenta fractions have square above 2, and the dashed line at root two always "
          "lies between them.",
}

ROWS = 4
LEFT, WIDTH = 34, 306
TOP, STEP = 104, 128
CLEAR = 58                                        # the magnified window opens this far above its row


def draw(fig):
    pairs = [(1, 1)]
    while len(pairs) < ROWS + 2:
        p, q = pairs[-1]
        pairs.append((p + 2*q, p + q))
    assert pairs == [(1, 1), (3, 2), (7, 5), (17, 12), (41, 29), (99, 70)]
    assert [p*p - 2*q*q for p, q in pairs] == [-1, 1, -1, 1, -1, 1]
    x = [Fraction(p, q) for p, q in pairs]
    intervals = [tuple(sorted(x[k:k + 2])) for k in range(ROWS + 1)]
    widths = [hi - lo for lo, hi in intervals]
    assert widths[:ROWS] == [Fraction(1, 2), Fraction(1, 10), Fraction(1, 60), Fraction(1, 348)]
    assert all(a[0] <= b[0] and b[1] <= a[1] and a != b for a, b in zip(intervals, intervals[1:]))
    zooms = [widths[0] / w for w in widths[:ROWS]]
    assert zooms == [1, 5, 30, 174]
    root = Fraction(isqrt(2 * 10**24), 10**12)      # only its position on the page is read from this

    def at(k, value):
        lo, _ = intervals[k]
        return LEFT + float((value - lo) / widths[k]) * WIDTH

    def tone(value):
        return "cyan" if value * value < 2 else "magenta"

    fig.text(410, 40, fig.t("区间 · 宽度", "interval, width"), size=14, color="dim", anchor="middle")
    for k in range(ROWS):
        y = TOP + k * STEP
        a, b = (at(k, v) for v in intervals[k + 1])
        if k + 1 < ROWS:
            below = y + STEP - CLEAR
            fig.polygon([(a, y), (b, y), (LEFT + WIDTH, below), (LEFT, below)], "blue", fill_opacity=0.10)
            fig.line(a, y, LEFT, below, "faint", 1.2)
            fig.line(b, y, LEFT + WIDTH, below, "faint", 1.2)
            fig.line(LEFT, below, LEFT + WIDTH, below, "faint", 1.2)
            fig.line(at(k, root), y, at(k + 1, root), below, "ink", 1.3, dash="4 4")
    for k in range(ROWS):
        y = TOP + k * STEP
        lo, hi = intervals[k]
        a, b = (at(k, v) for v in intervals[k + 1])
        fig.line(LEFT, y, LEFT + WIDTH, y, "dim", 2)
        fig.line(a, y, b, y, "blue", 6)
        fig.line(at(k, root), y - CLEAR, at(k, root), y, "ink", 1.3, dash="4 4")
        for value in (lo, hi, x[k + 2]):
            i = x.index(value)
            px = at(k, value)
            fig.dot(px, y, 5, tone(value), ring="bg")
            fresh = value == x[k + 2]
            anchor = "middle" if not fresh else ("end" if px > LEFT + WIDTH/2 else "start")
            fig.text(px, y - 14, f"{value.numerator}/{value.denominator}",
                     size=17, color=tone(value), anchor=anchor, weight=600, halo=True)
            fig.text(px, y - 34, f"*k* = {i}", size=14, color="dim", anchor=anchor, halo=True)
        w = widths[k]
        fig.text(410, y - 22, f"*I*_{{{k}}}", size=18, anchor="middle", weight=600)
        fig.text(410, y + 1, f"{w.numerator}/{w.denominator}", size=16, anchor="middle")
        fig.text(410, y + 22, fig.t(f"放大 {zooms[k]} 倍", f"zoom ×{zooms[k]}"), size=14, color="dim", anchor="middle")
    y = TOP + (ROWS - 1) * STEP
    fig.text(at(0, root), TOP - CLEAR - 8, "√2", size=16, anchor="middle")
    fig.legend(130, y + 36, [("cyan", fig.t("平方小于 2", "square below 2")),
                             ("magenta", fig.t("平方大于 2", "square above 2"))], size=14, gap=20, swatch="dot")
