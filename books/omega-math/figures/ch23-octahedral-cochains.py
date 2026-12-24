"""A gradient sums to zero around every face of the octahedron; the cochain 2113 leaves 1 on two opposite faces."""

from itertools import combinations, product
from math import acos, cos, hypot, pi, sin, sqrt

SIZE = (704, 408)
WRAP = True
ALT = {
    "zh": "同一个八面体的两幅平面展开图：面 0 在正中，面 7 是曲线三角形以外的整个外圈。左图的势只在 +X 处为 1，"
          "它的梯度在青色粗棱 0、3、8、11 上为 1，八个面绕一圈的和都是 0。右图的棱赋值 2113 在棱 0、6、11 上为 1，"
          "面 0 与面 7 的和是 1，其余六个面的和是 0。",
    "en": "Two flat maps of the same octahedron, with face 0 at the center and face 7 the whole outer ring beyond "
          "the curved triangle. On the left the potential is 1 only at +X, and its gradient is 1 on the thick cyan "
          "edges 0, 3, 8, 11; the sum around each of the eight faces is 0. On the right the edge cochain 2113 is 1 "
          "on edges 0, 6, 11; the sum is 1 on faces 0 and 7 and 0 on the other six.",
}

VERTICES = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
NAMES = ["+X", "−X", "+Y", "−Y", "+Z", "−Z"]
CIRCLES = [(0, 1), (1, 2), (0, 2)]                  # the XY, YZ and XZ great circles
SIGNS = [(1, 1), (-1, 1), (-1, -1), (1, -1)]
CX, CY, RIM = 172, 236, 160


def vertex(axis, sign):
    return 2 * axis + (sign < 0)


EDGES = [(vertex(a, s), vertex(b, t)) for a, b in CIRCLES for s, t in SIGNS]
FACE_SIGNS = list(product((1, -1), repeat=3))
FACES = []
for signs in FACE_SIGNS:
    corners = {vertex(axis, s) for axis, s in enumerate(signs)}
    FACES.append([i for i, e in enumerate(EDGES) if set(e) <= corners])


def gradient(phi):
    bit = [phi >> i & 1 for i in range(6)]
    return sum((bit[u] ^ bit[v]) << i for i, (u, v) in enumerate(EDGES))


def curl(c):
    return [sum(c >> e & 1 for e in face) % 2 for face in FACES]


def flat(v):
    """Azimuthal equidistant map of the sphere centered on face 0; the rim is the center of face 7."""
    n = sqrt(sum(t * t for t in v))
    x, y, z = (t / n for t in v)
    out, east, north = (x + y + z) / sqrt(3), (z - y) / sqrt(2), (2*x - y - z) / sqrt(6)
    span = hypot(east, north)
    if span < 1e-12:
        return CX, CY
    r = RIM * acos(max(-1.0, min(1.0, out))) / pi
    return CX + r * east / span, CY + r * north / span


def arc(u, v, steps=40):
    a, b = VERTICES[u], VERTICES[v]
    ts = [pi / 2 * i / steps for i in range(steps + 1)]
    return [flat([cos(t) * p + sin(t) * q for p, q in zip(a, b)]) for t in ts]


def panel(cv, title, sub, cochain, phi=None):
    sums = curl(cochain)
    cv.text(172, 24, title, size=17, anchor="middle", weight=600)
    cv.text(172, 50, sub, size=15, anchor="middle", color="magenta" if any(sums) else "dim")
    # the outer ring, then the seven bounded faces over it
    cv.circle(CX, CY, RIM, color="faint", fill="magenta" if sums[7] else None, width=1.2, fill_opacity=0.24)
    outline = arc(1, 3) + arc(3, 5)[1:] + arc(5, 1)[1:]
    cv.polygon(outline, "bg", fill_opacity=1)
    if sums[0]:
        cv.polygon(arc(0, 2) + arc(2, 4)[1:] + arc(4, 0)[1:], "magenta", fill_opacity=0.24)
    for i, (u, v) in enumerate(EDGES):
        on = cochain >> i & 1
        cv.polyline(arc(u, v), "cyan" if on else "dim", 4 if on else 1.2)
    for i, (u, v) in enumerate(EDGES):
        if cochain >> i & 1:
            mx, my = arc(u, v)[20]
            cv.circle(mx, my, 10, color="cyan", fill="bg", width=1.4)
            cv.text(mx, my, str(i), size=13, anchor="middle", middle=True, color="cyan", weight=600)
    for f, signs in enumerate(FACE_SIGNS):
        x, y = flat(signs)
        if sum(signs) == 1:                         # keep clear of the numbered edges of face 0
            x, y = CX + 1.14 * (x - CX), CY + 1.14 * (y - CY)
        if f == 7:
            x, y = CX, CY - 0.885 * RIM              # any place in the outer ring will do
        tone = "magenta" if sums[f] else "ink"
        name = cv.t(f"面 {f}", f"face {f}")
        if f == 7:
            cv.text(x + 4, y, name, size=13, anchor="end", middle=True, color="dim")
            cv.text(x + 14, y, str(sums[f]), size=18, anchor="start", middle=True, color=tone, weight=700)
        else:
            cv.text(x, y - 9, name, size=13, anchor="middle", middle=True, color="dim")
            cv.text(x, y + 8, str(sums[f]), size=18, anchor="middle", middle=True, color=tone, weight=700)
    for i, v in enumerate(VERTICES):
        x, y = flat(v)
        if phi is None:
            cv.rect(x - 15, y - 11, 30, 22, color="ink", fill="bg", rx=11, width=1.3)
            cv.text(x, y, NAMES[i], size=14, anchor="middle", middle=True)
        else:
            on = phi >> i & 1
            cv.rect(x - 23, y - 11, 46, 22, color="cyan" if on else "ink", fill="bg", rx=11, width=2.2 if on else 1.3)
            cv.text(x, y, f"{NAMES[i]}: **{on}**", size=14, anchor="middle", middle=True, color="cyan" if on else "ink")


def draw(fig):
    assert (len(VERTICES), len(EDGES), len(FACES)) == (6, 12, 8)
    assert len(EDGES) == sum(abs(u // 2 - v // 2) > 0 for u, v in combinations(range(6), 2))
    assert FACES == [[0, 4, 8], [0, 7, 11], [3, 5, 8], [3, 6, 11], [1, 4, 9], [1, 7, 10], [2, 5, 9], [2, 6, 10]]
    assert all(sum(e in face for face in FACES) == 2 for e in range(12))
    assert all(curl(gradient(phi)) == [0] * 8 for phi in range(64))
    potential, corridor = 1, 2113
    slope = gradient(potential)
    assert slope == 2313 and [e for e in range(12) if slope >> e & 1] == [0, 3, 8, 11]
    assert [e for e in range(12) if corridor >> e & 1] == [0, 6, 11]
    assert curl(corridor) == [1, 0, 0, 0, 0, 0, 0, 1]
    assert corridor not in {gradient(phi) for phi in range(64)}

    left, right = fig.row([344, 344], 408)
    panel(left, left.t("势 1 的梯度 2313", "2313, the gradient of potential 1"),
          left.t("八个面的和都是 0", "all eight faces sum to 0"), slope, potential)
    panel(right, right.t("棱赋值 2113，不是梯度", "2113, not a gradient"),
          right.t("面 0 与面 7 的和是 1", "faces 0 and 7 sum to 1"), corridor)
