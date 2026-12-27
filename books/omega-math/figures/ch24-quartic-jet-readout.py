"""Substituting 2 + η into a quartic fills three slots; the third is half of the second derivative."""

SIZE = (500, 412)
MARKUP = 2
ALT = {
    "zh": "多项式 X⁴−3X²+5X+7 在 2+η 处代入。三组阶梯柱按项累加：16−12+10+7=21 是函数值，"
          "32−12+5=25 是一阶导数，24−3=21 是二阶除幂导数。右侧另立一根高 42 的柱表示二阶导数，"
          "由两段 21 叠成，第三分量恰与其中一段等高。",
    "en": "The polynomial X⁴−3X²+5X+7 evaluated at 2+η. Three groups of step bars add up term by term: "
          "16−12+10+7=21 is the value, 32−12+5=25 is the first derivative, and 24−3=21 is the second "
          "divided-power derivative. A separate bar of height 42 on the right is the second derivative, made "
          "of two blocks of 21, and the third slot is exactly as tall as one block.",
}

BASE, UNIT, BAR, PITCH = 306, 4.9, 27, 30


def times(a, b):
    """Product of two jets, with η³ and beyond dropped."""
    return tuple(sum(a[i] * b[k - i] for i in range(k + 1)) for k in range(3))


def draw(fig):
    point = (2, 1, 0)
    powers = [(1, 0, 0)]
    for _ in range(4):
        powers.append(times(powers[-1], point))
    coefficients = {4: 1, 2: -3, 1: 5, 0: 7}
    terms = [tuple(c * t for t in powers[k]) for k, c in coefficients.items()]
    jet = tuple(map(sum, zip(*terms)))
    second = sum(k * (k - 1) * c * 2**(k - 2) for k, c in coefficients.items() if k >= 2)
    assert terms == [(16, 32, 24), (-12, -12, -3), (10, 5, 0), (7, 0, 0)]
    assert jet == (21, 25, 21) and second == 42 == 2 * jet[2]
    horner = (0, 0, 0)
    for k in range(4, -1, -1):
        r = times(horner, point)
        horner = (r[0] + coefficients.get(k, 0), r[1], r[2])
    assert horner == jet

    fig.text(250, 28, "*P* = *X*^{4} − 3*X*^{2} + 5*X* + 7", size=17, anchor="middle", weight=600)
    fig.text(250, 56, "*P*(2+*η*) = **21** + **25** *η* + **21** *η*²", size=17, anchor="middle", color="violet")

    slots = [
        (12, 0, ["*x*⁴", "−3*x*²", "5*x*", "7"], ["*P*(2)", fig.t("函数值", "value")]),
        (176, 1, ["4*x*³", "−6*x*", "5"], ["*P*′(2)", *fig.t(["一阶", "导数"], ["first", "derivative"])]),
        (310, 2, ["6*x*²", "−3"], ["*P*^{[2]}(2)", *fig.t(["二阶", "除幂导数"], ["second divided-", "power derivative"])]),
    ]
    for x0, slot, labels, names in slots:
        values = [t[slot] for t in terms if t[slot]]
        assert len(values) == len(labels)
        level = 0
        for i, (value, label) in enumerate(zip(values, labels)):
            x = x0 + i * PITCH
            top, bottom = max(level, level + value), min(level, level + value)
            tone = "cyan" if value > 0 else "magenta"
            fig.rect(x, BASE - top * UNIT, BAR, (top - bottom) * UNIT, color=tone, fill=tone, width=1.2, fill_opacity=0.25)
            fig.text(x + BAR/2, BASE - top * UNIT - 7, str(value).replace("-", "−"), size=14, anchor="middle", color=tone)
            fig.text(x + BAR/2, BASE + 20, label, size=14, anchor="middle", color="dim")
            level += value
            fig.line(x + BAR, BASE - level * UNIT, x + PITCH, BASE - level * UNIT, "dim", 1)
        assert level == jet[slot]
        x = x0 + len(values) * PITCH
        fig.rect(x, BASE - level * UNIT, BAR, level * UNIT, color="violet", fill="violet", width=1.8, fill_opacity=0.45)
        fig.text(x + BAR/2, BASE - level * UNIT - 8, str(level), size=18, anchor="middle", color="violet", weight=700)
        centre = x0 + (len(values) * PITCH + BAR) / 2
        fig.lines(centre, BASE + 50, names, size=14, anchor="middle")
        fig.line(x0 - 3, BASE, x + BAR + 3, BASE, "ink", 1.6)
    # the second derivative stands apart: two blocks, each as tall as the third slot
    x = 434
    half = jet[2] * UNIT
    for i in range(2):
        fig.rect(x, BASE - (i + 1) * half, BAR + 6, half, color="ink", fill="panel", width=1.6)
        fig.text(x + (BAR + 6)/2, BASE - (i + 0.5) * half, str(jet[2]), size=15, anchor="middle", middle=True)
    fig.text(x + (BAR + 6)/2, BASE - 2 * half - 8, str(second), size=18, anchor="middle", weight=700)
    fig.line(310 + 2 * PITCH + BAR, BASE - half, x, BASE - half, "violet", 1.4, dash="4 4")
    fig.line(x - 5, BASE, x + BAR + 11, BASE, "ink", 1.6)
    fig.lines(x + (BAR + 6)/2, BASE + 50, ["*P*″(2)", *fig.t(["二阶", "导数"], ["second", "derivative"])], size=14, anchor="middle")
