"""Of the sixteen single-axis maps, five do nothing new when they are applied a second time."""

from math import atan2, comb, cos, degrees, hypot, pi, sin

SIZE = (358, 414)
MARKUP = 2
ALT = {
    "zh": "十六张四点箭头图排成四行四列，行是乘子 a，列是平移 b。青色的五张是 a=0 的整行与 a=1、b=0："
          "每个箭头一步就落到带自环的点上。其余十一张是灰色的，点在两两互换或三点轮转中继续移动。",
    "en": "Sixteen arrow diagrams on four points in a four-by-four grid, with rows for the multiplier a and "
          "columns for the shift b. The five cyan ones are the whole row a=0 and the cell a=1, b=0: every "
          "arrow lands in one step on a point with a loop. In the other eleven, drawn gray, points keep moving "
          "in swaps or three-cycles.",
}


def times(a, b):
    """The product of F4 = {0, 1, w, w+1}, coded 0..3, with w² = w + 1."""
    r = (a if b & 1 else 0) ^ (a << 1 if b & 2 else 0)
    return r ^ 0b111 if r & 4 else r


def draw(fig):
    t = fig.t
    assert (times(2, 2), times(2, 3), times(3, 3)) == (3, 1, 2)
    maps = {(a, b): tuple(times(a, x) ^ b for x in range(4)) for a in range(4) for b in range(4)}
    idem = {k for k, f in maps.items() if all(f[f[x]] == f[x] for x in range(4))}
    assert len(set(maps.values())) == 16 and idem == {(1, 0)} | {(0, b) for b in range(4)}
    assert idem == {(a, b) for a, b in maps if times(a, a) == a and times(a, b) == 0}
    # the counts of the theorem: one axis, then the three axes of the text
    assert len(idem) == 1 + 4
    ranks = [sum(a for a, _ in idem if a == r) if r else sum(a == 0 for a, _ in idem) for r in (0, 1)]
    assert ranks == [comb(1, r) * 4 ** (1 - r) for r in (0, 1)] == [4, 1]
    assert len(idem) ** 3 == 125 == sum(comb(3, r) * 4 ** (3 - r) for r in range(4))
    assert [comb(3, r) * 4 ** (3 - r) for r in range(4)] == [64, 48, 12, 1]

    x0, y0, cell, pad = 38, 28, 79, 3
    r, d = 8.5, 19                                                    # a point, and half the side of the square
    for k in range(4):
        fig.text(x0 + (k + 0.5) * cell, 17, f"*b* = {k}", size=14, anchor="middle")
        fig.text(2, y0 + (k + 0.5) * cell, f"*a* = {k}", size=14, middle=True)

    for (a, b), f in maps.items():
        on = (a, b) in idem
        color = "cyan" if on else "dim"
        cx, cy = x0 + (b + 0.5) * cell, y0 + (a + 0.5) * cell
        fig.rect(cx - cell / 2 + pad, cy - cell / 2 + pad, cell - 2 * pad, cell - 2 * pad, color="cyan" if on else "edge",
                 fill="cyan" if on else None, fill_opacity=0.12 if on else None, width=1.8 if on else 1, rx=5)
        at = [(cx + (d if x & 1 else -d), cy + (d if x & 2 else -d)) for x in range(4)]
        for x, y in enumerate(f):
            (px, py), (qx, qy) = at[x], at[y]
            if x == y:                                                # a fixed point: a loop on its outer corner
                out = atan2(py - cy, px - cx)
                lx, ly, lr = px + 9.5 * cos(out), py + 9.5 * sin(out), 6.2
                turn = [out - 0.72 * pi + 1.44 * pi * i / 24 for i in range(25)]
                fig.polyline([(lx + lr * cos(s), ly + lr * sin(s)) for s in turn], color, 1.5)
                s = turn[-1]
                fig.arrow_head(lx + lr * cos(s), ly + lr * sin(s), degrees(atan2(-cos(s), -sin(s))), color, head=5)
                continue
            n = hypot(qx - px, qy - py)
            ux, uy = (qx - px) / n, (qy - py) / n
            back = f[y] == x                                          # a swap: its two arrows run side by side
            sx, sy = (-uy * 2.6, ux * 2.6) if back else (0, 0)
            fig.arrow(px + ux * (r + 1) + sx, py + uy * (r + 1) + sy, qx - ux * (r + 1.5) + sx, qy - uy * (r + 1.5) + sy,
                      color, 1.5 if on else 1.2, head=5)
        for x, (px, py) in enumerate(at):
            fig.circle(px, py, r, color=color, fill="bg", width=1.2)
            fig.text(px, py, str(x), size=12, anchor="middle", middle=True, color="ink" if on else "dim")

    y = y0 + 4 * cell + 24
    fig.rect(x0 + pad, y - 12, 14, 14, color="cyan", fill="cyan", fill_opacity=0.12, width=1.8, rx=3)
    fig.text(x0 + 24, y, t(f"做两遍等于做一遍：{len(idem)} 个", f"twice is the same as once: {len(idem)}"), size=14, color="cyan")
    fig.rect(x0 + pad, y + 12, 14, 14, color="edge", width=1.2, rx=3)
    fig.text(x0 + 24, y + 24, t(f"做两遍不同于做一遍：{len(maps) - len(idem)} 个", f"twice differs from once: {len(maps) - len(idem)}"),
             size=14, color="dim")
