"""One finite word and one unfolding stream supply five pillars, each with one finite witness."""

from fractions import Fraction
from itertools import product
from math import isqrt, prod

SIZE = (358, 540)
MARKUP = 2
ALT = {
    "zh": "五根支柱的导图。左上是一枚 12 位字，分成 a、b 两半，每半三根轴、每轴两位，共 4096 个取值；"
          "右上是喉口流，每步输出一段并交出下一状态。字的青色竖线接到第二十、二十一、二十三章，"
          "并以虚线接到第二十四章；流的紫色竖线接到第二十一、二十二章。五张卡依次写着逻辑与集合、算术与数论、"
          "构造性实数、几何与拓扑、微积分各自的有限见证。",
    "en": "A map of five pillars. Top left, a 12-bit word is split into halves a and b, each with three axes "
          "of two bits, giving 4096 values. Top right, the throat stream emits one piece per step and hands over "
          "the next state. The word's cyan rail reaches Chapters 20, 21 and 23, and Chapter 24 by a dashed line; "
          "the stream's violet rail reaches Chapters 21 and 22. Five cards name the finite witness for logic and "
          "sets, arithmetic and number theory, constructive real numbers, geometry and topology, and calculus.",
}

TIMES = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]]      # the product of F4 on the codes 0..3


def act(a, b, x):
    """T_(a,b)(x): on each of the three axes, multiply by a in F4, then exclusive-or with b."""
    return sum((TIMES[a >> s & 3][x >> s & 3] ^ (b >> s & 3)) << s for s in (0, 2, 4))


def compose(p, q):
    (a, b), (c, d) = divmod(p, 64), divmod(q, 64)
    return 64 * act(a, 0, c) + act(a, b, d)


def limbs(n, base):
    """The terminating stream of 19.3: emit n mod base, hand over the quotient."""
    out = []
    while True:
        n, r = divmod(n, base)
        out.append(r)
        if not n:
            return out


def check():
    axes, values = 3, len(TIMES)
    words = values ** (2 * axes)
    idempotents = sum(compose(w, w) == w for w in range(words))
    assert (words, idempotents) == (4096, 125) and idempotents == 5 ** axes and words == 2 ** 12
    primes = [p for p in range(2, 14) if all(p % d for d in range(2, isqrt(p) + 1)) and 12 % (p - 1) == 0]
    modulus = prod(primes)
    assert primes == [2, 3, 5, 7, 13] and modulus == 2730 and limbs(8255, modulus) == [65, 3]
    p, q, gaps = 1, 1, []
    for k in range(12):                                                # Pell fractions 1/1, 3/2, 7/5, ...
        assert p * p - 2 * q * q == (-1) ** (k + 1)
        p2, q2 = p + 2 * q, p + q
        gaps.append(abs(Fraction(p, q) - Fraction(p2, q2)))
        p, q = p2, q2
    assert all(b < a for a, b in zip(gaps, gaps[1:]))
    # the octahedron: vertices ±x, ±y, ±z; two vertices span an edge unless they are opposite
    corners = list(product(range(3), (1, -1)))
    edges = [(u, v) for i, u in enumerate(corners) for v in corners[i + 1:] if u[0] != v[0]]
    cells = (len(corners), len(edges), 2 ** 3)
    assert cells == (6, 12, 8) and 2 ** cells[1] == words
    jets = values ** 3
    assert jets == 64 == 2 ** 6
    return words, idempotents, primes, modulus, cells, jets


def starred(fig, x, y, s, size, color="ink"):
    """Text whose ⋆ is set larger, since the glyph is tiny at label size."""
    parts = s.split("⋆")
    for i, part in enumerate(parts):
        if part:
            fig.text(x, y, part, size=size, color=color, middle=True)
        x += fig.measure(part, size)
        if i < len(parts) - 1:
            fig.text(x + 9, y, "⋆", size=24, color=color, anchor="middle", middle=True)
            x += 15


def draw(fig):
    t = fig.t
    words, idempotents, primes, modulus, cells, jets = check()
    left, right = 12, 346                                              # the two rails

    # the word: twelve bits, two halves of three axes, two bits an axis
    fig.text(10, 20, t("一枚 12 位字", "One 12-bit word"), size=15, color="cyan", weight=600)
    x = 10
    for half in ("a", "b"):
        x_half = x
        for axis in (3, 2, 1):
            for _ in range(2):
                fig.rect(x, 32, 11, 18, color="cyan", fill="cyan", fill_opacity=0.14, width=1.1)
                x += 11
            fig.text(x - 11, 65, f"*{half}*_{{{axis}}}", size=13, anchor="middle")
            x += 2 if axis > 1 else 8
        assert x - x_half == 78
    fig.text(10, 88, t(f"共 2^{{12}} = {words} 个取值", f"2^{{12}} = {words} values"), size=13)

    # the stream: a state emits a payload and hands over the next state
    fig.text(348, 20, t("一条喉口流", "One throat stream"), size=15, color="violet", weight=600, anchor="end")
    fig.chip(t(258, 206), 20, "MODEL", "model", anchor="end")
    xs = [208, 258, 308]
    for i, sx in enumerate(xs):
        fig.circle(sx, 41, 10, color="violet", fill="violet", fill_opacity=0.14, width=1.4)
        fig.text(sx, 41, ["*s*_{0}", "*s*_{1}", "*s*_{2}"][i], size=13, anchor="middle", middle=True)
        fig.arrow(sx, 53, sx, 70, "violet", 1.3, head=5)
        fig.text(sx, 84, ["*o*_{0}", "*o*_{1}", "*o*_{2}"][i], size=13, anchor="middle")
        fig.arrow(sx + 12, 41, sx + (38 if i < 2 else 24), 41, "violet", 1.6, head=6)
    fig.text(343, 41, "⋯", size=14, color="violet", anchor="middle", middle=True)
    fig.text(334, 105, t("吐出一段，交出状态", "emit, hand over state"), size=13, anchor="end")

    p = "·".join(str(v) for v in primes)
    v, e, f = cells
    rows = [
        (20, t("逻辑与集合", "Logic and sets"),
         t(f"*P*⋆*P* = *P*，恰有 5^{{3}} = {idempotents} 枚字", f"*P*⋆*P* = *P*: exactly 5^{{3}} = {idempotents} words"),
         t("复合⋆", "composition ⋆"), None, False),
        (21, t("算术与数论", "Arithmetic and number theory"), f"{modulus} = {p}",
         t(f"码字 0 至 {modulus - 1}", f"code words 0 to {modulus - 1}"), t("会停止的流", "terminating stream"), False),
        (22, t("构造性实数", "Constructive real numbers"), "*p*_{*k*}^{2} − 2*q*_{*k*}^{2} = (−1)^{*k*+1}",
         None, t("不停止的流", "non-terminating stream"), False),
        (23, t("几何与拓扑", "Geometry and topology"),
         t("有理单位圆群；", "circle group; ") + t("上链 ", "cochains ") + f"2^{{{v}}} → 2^{{{e}}} → 2^{{{f}}}",
         t("十二条棱上的按位异或", "bitwise exclusive or on twelve edges"), None, False),
        (24, t("微积分", "Calculus"),
         t("*η*^{3} = 0，一次读出 *P*、*P*′、*P*^{[2]}", "*η*^{3} = 0: *P*, *P*′, *P*^{[2]} in one evaluation"),
         t(f"环取 **F**₄ 时：4^{{3}} = {jets} 个元素，6 位", f"over **F**₄: 4^{{3}} = {jets} elements, 6 bits"), None, True),
    ]
    zh = dict(zip(range(20, 25), "二十 二十一 二十二 二十三 二十四".split()))
    top, step, h = 126, 84, 73
    y_of = {ch: top + i * step for i, (ch, *_) in enumerate(rows)}
    tool = 62                                                          # where a card's tool line sits
    fig.line(left, 97, left, y_of[24] + tool - 5, "cyan", 2.4)
    fig.line(right, 53, right, y_of[22] + tool - 5, "violet", 2.4)
    for ch, name, witness, word, stream, optional in rows:
        y = y_of[ch]
        fig.rect(30, y, 298, h, color="edge", fill="panel", rx=6)
        fig.text(40, y + 20, name, size=15, weight=600)
        fig.text(318, y + 20, t(f"第{zh[ch]}章", f"Ch. {ch}"), size=13, color="dim", anchor="end")
        starred(fig, 40, y + 37, witness, 14)
        yt = y + tool - 5
        if word:
            fig.line(left, yt, 36, yt, "cyan", 2, dash="4 3" if optional else None)
            fig.circle(left, yt, 4.4, color="cyan", fill="bg" if optional else "cyan", width=1.8)
            starred(fig, 40, yt, word, 13, "cyan")
        if stream:
            fig.line(322, yt, right, yt, "violet", 2)
            fig.circle(right, yt, 4.4, color="violet", fill="violet", width=1.8)
            fig.text(318, yt, stream, size=13, color="violet", anchor="end", middle=True)
