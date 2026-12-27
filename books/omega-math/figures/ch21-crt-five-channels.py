"""Two numbers split into five residue channels, add inside each channel, and one number comes back."""

from math import cos, prod, radians, sin

SIZE = (358, 440)
MARKUP = 2
ALT = {
    "zh": "777 与 2026 拆进模 2、3、5、7、13 的五条通道。每条通道有一圈余数点，从 777 的余数出发，"
          "向前走 2026 的余数那么多步，落点依次是 1、1、3、3、8。五个落点乘以开关 1365、910、546、1170、1470 再相加，"
          "得 19183，模 2730 余 73；直接相加得 2803 = 2730 + 73，结果相同。",
    "en": "777 and 2026 split into five channels modulo 2, 3, 5, 7 and 13. Each channel has a ring of residues; "
          "starting at the residue of 777 and stepping forward by the residue of 2026 lands on 1, 1, 3, 3 and 8. "
          "Multiplying these by the switches 1365, 910, 546, 1170 and 1470 and adding gives 19183, which is 73 "
          "modulo 2730. Adding directly gives 2803 = 2730 + 73, the same result.",
}


def draw(fig):
    t = fig.t
    primes = (2, 3, 5, 7, 13)
    m = prod(primes)
    a, b = 777, 2026
    ra, rb = tuple(a % p for p in primes), tuple(b % p for p in primes)
    rs = tuple((x + y) % p for x, y, p in zip(ra, rb, primes))
    switches = tuple(m // p * pow(m // p, -1, p) for p in primes)
    total = sum(r * e for r, e in zip(rs, switches))
    back = total % m
    assert m == 2730 and switches == (1365, 910, 546, 1170, 1470)
    assert (ra, rb, rs) == ((1, 0, 2, 0, 10), (0, 1, 1, 3, 11), (1, 1, 3, 3, 8))
    assert (total, back, a + b) == (19183, 73, 2803) and a + b == m + back
    assert [n for n in range(m) if all(n % p == r for p, r in zip(primes, rs))] == [back]

    fig.rect(105, 4, 148, 32, color="ink", fill="panel", rx=6, width=1.4)
    fig.text(179, 20, f"{a} + {b}", size=18, weight=600, anchor="middle", middle=True)

    lane, x0 = 70, 4
    for i, p in enumerate(primes):
        cx = x0 + (i + 0.5) * lane
        fig.arrow(179 + (cx - 179) * 0.42, 38, cx, 68, "dim", 1.3, head=6)
        fig.rect(cx - 33, 72, 66, 190, color="edge", fill="cyan", fill_opacity=0.07, rx=6, width=1.1)
        fig.text(cx, 91, t(f"模 {p}", f"mod {p}"), size=14, weight=600, anchor="middle")
        fig.text(cx, 116, f"{ra[i]} + {rb[i]}", size=15, anchor="middle")

        cy, r = 168, 20                                               # the ring of residues, 0 at the top, clockwise
        at = lambda k: 90 - 360 * k / p
        fig.circle(cx, cy, r, color="faint", width=1)
        for k in range(p):
            q = radians(at(k))
            x, y = cx + r * cos(q), cy - r * sin(q)
            if k == rs[i]:
                continue
            fig.dot(x, y, 2.4, "dim")
        if rb[i]:                                                     # step forward by the second residue
            pts = []
            n = 60
            for j in range(n + 1):
                q = radians(at(ra[i]) - 360 * rb[i] / p * j / n)
                pts.append((cx + 28 * cos(q), cy - 28 * sin(q)))
            fig.curve_arrow(pts, "cyan", 1.7, head=6)
        q = radians(at(ra[i]))
        fig.circle(cx + r * cos(q), cy - r * sin(q), 4.6, color="ink", fill="bg", width=1.5)
        q = radians(at(rs[i]))
        fig.dot(cx + r * cos(q), cy - r * sin(q), 4.2 if rs[i] != ra[i] else 2.8, "cyan")
        fig.text(cx, 222, str(rs[i]), size=19, weight=600, color="cyan", anchor="middle")
        fig.text(cx, 250, f"× {switches[i]}", size=14, anchor="middle")
        fig.arrow(cx, 266, 179 + (cx - 179) * 0.55, 302, "dim", 1.3, head=6)

    fig.rect(74, 306, 210, 58, color="cyan", fill="cyan", fill_opacity=0.12, rx=6, width=1.6)
    fig.text(179, 326, t(f"和为 {total}，模 {m} 余", f"sum {total}, mod {m}:"), size=14, anchor="middle")
    fig.text(179, 354, str(back), size=22, weight=600, color="cyan", anchor="middle")
    fig.text(179, 392, t("直接相加，结果相同：", "Adding directly gives the same:"), size=14, color="dim", anchor="middle")
    fig.text(179, 416, f"{a} + {b} = {a + b} = {m} + {back}", size=15, anchor="middle")
