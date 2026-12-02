#!/usr/bin/env python3
"""Exact covering radii for the §30.6 prime-rotor card and free Cliffords.

All points at depth L use the common denominator D=5**L.
Coverage is certified with integer halfspaces and rational polar norms.
Only the displayed depths 0..3 require a hull calculation.
"""
from fractions import Fraction
from itertools import combinations, permutations, product
from math import gcd

E1 = (1, 0, 0)
POLES = {
    tuple(sign if i == axis else 0 for i in range(3))
    for axis in range(3) for sign in (-1, 1)
}
LETTERS = tuple((axis, sign) for axis in range(3) for sign in (1, -1))
TARGET = (3, 4, 12)


def dot(u, v):
    return sum(a * b for a, b in zip(u, v))


def cross(u, v):
    a, b, c = u
    x, y, z = v
    return (b * z - c * y, c * x - a * z, a * y - b * x)


def scale(k, p):
    return tuple(k * x for x in p)


def turn(p, axis, sign):
    # q=(1, ±2 e_axis), acting by q p q-bar / 5, as in turnQ.
    j, k = (axis + 1) % 3, (axis + 2) % 3
    out = list(p)
    out[axis] = 5 * p[axis]
    out[j] = -3 * p[j] - 4 * sign * p[k]
    out[k] = 4 * sign * p[j] - 3 * p[k]
    return tuple(out)


def grow(points):
    # Carry shorter words forward at the new common denominator.
    return {scale(5, p) for p in points} | {
        turn(p, *letter) for p in points for letter in LETTERS
    }


def orbit(p, six_poles):
    if six_poles:
        return {
            tuple(a * s for a, s in zip(q, signs))
            for q in permutations(p)
            for signs in product((-1, 1), repeat=3)
        }
    a, b, c = p
    return {
        (a, s * y, t * z)
        for y, z in ((b, c), (c, b))
        for s, t in product((-1, 1), repeat=2)
    }


def representative(p, six_poles):
    if six_poles:
        return tuple(sorted(map(abs, p), reverse=True))
    a, b, c = p
    return (a, max(abs(b), abs(c)), min(abs(b), abs(c)))


def certify(points, D, six_poles, expected_normal, expected_cos2):
    # For positive support, the polar of conv(points) is bounded:
    # six poles contain the octahedron; the single seed at L>=1
    # contains the square pyramid with the origin strictly inside.
    if six_poles:
        assert {scale(D, p) for p in POLES} <= points
    else:
        pyramid = {(5, 0, 0), (-3, 4, 0), (-3, -4, 0),
                   (-3, 0, 4), (-3, 0, -4)}
        assert D % 5 == 0
        assert {scale(D // 5, p) for p in pyramid} <= points

    reps = sorted({representative(p, six_poles) for p in points})
    assert points == set().union(*(orbit(p, six_poles) for p in reps))
    # Rearrangement within the chamber replaces each orbit by its representative.
    # In the single-seed case x is unrestricted.
    walls = [(0, -1, 1), (0, 0, -1)]
    if six_poles:
        walls.append((-1, 1, 0))
    rows = [(p, 1) for p in reps] + [(p, 0) for p in walls]

    vertices = set()
    for (a, r), (b, s), (c, t) in combinations(rows, 3):
        bc, ca, ab = cross(b, c), cross(c, a), cross(a, b)
        det = dot(a, bc)
        if det == 0:
            continue
        n = tuple(r*x + s*y + t*z for x, y, z in zip(bc, ca, ab))
        if det < 0:
            n, det = scale(-1, n), -det
        if any(dot(p, n) > rhs * det for p, rhs in rows):
            continue
        common = gcd(*n, det)
        vertices.add((tuple(x // common for x in n), det // common))

    # Every vertex has three independent active rows. A strictly convex
    # squared norm achieves its maximum only at vertices of the bounded
    # polar chamber, so these tests cover every direction and all ties.
    scores = {(n, d): Fraction(dot(n, n), d*d) for n, d in vertices}
    best = max(scores.values())
    winners = sorted(key for key, score in scores.items() if score == best)
    assert len(winners) == 1
    n, m = winners[0]
    assert n == expected_normal and gcd(*n) == 1
    assert m > 0 and max(dot(n, p) for p in points) == m
    cos2 = 1 / (D*D * best)
    assert cos2 == expected_cos2
    contacts = sorted(p for p in points if dot(n, p) == m)
    assert len(contacts) >= 3
    print(f"  {'six poles' if six_poles else 'FILL'}: "
          f"points={len(points)} reps={len(reps)} vertices={len(vertices)} "
          f"n={n} h(n)={m} h(n)/D={m}/{D} polar norm^2={best} cos^2={cos2} "
          f"extremizers={len(orbit(n, six_poles))}")
    print(f"    contacts={contacts}")


def apply_word(seed, word):
    # Chronological order of letters, matching the lab's right-to-left word action.
    p = seed
    for letter in word.split():
        axis = "xyz".index(letter[0])
        sign = 1 if letter[1] == "+" else -1
        p = turn(p, axis, sign)
    return p


def deficit(p, D):
    return 13*D - dot(TARGET, p)


def verify_target_witness(seed, word, expected, h):
    p = apply_word(seed, word)
    D = 5 ** len(word.split())
    assert p == expected and dot(p, p) == D*D
    assert gcd(*p, D) == 1
    assert tuple(x % 4 for x in p) == tuple(x % 4 for x in seed)
    assert deficit(p, D) == h
    print(f"target witness L={len(word.split())} seed={seed} "
          f"n={p} D={D} h={h} word={word}")


def main():
    fill, six = {E1}, set(POLES)
    single = [
        ((1, 2, 2), Fraction(1, 9)),
        ((-1, 0, 0), Fraction(9, 25)),
        ((-1, 0, 0), Fraction(11449, 15625)),
    ]
    free = [
        ((1, 1, 1), Fraction(1, 3)),
        ((1, 1, 1), Fraction(49, 75)),
        ((3, 3, 1), Fraction(441, 475)),
        ((25, 25, 13), Fraction(866761, 886875)),
    ]
    target_cosines = [Fraction(3, 13), Fraction(3, 5),
                      Fraction(63, 65), Fraction(323, 325)]
    for L in range(4):
        D = 5 ** L
        assert len(fill) == D and len(six) == 6*D
        assert all(dot(p, p) == D*D for p in six)
        assert fill == {p for p in six if tuple(x % 4 for x in p) == E1}
        print(f"L={L} D={D}")
        if L == 0:
            assert fill == {E1}
            # h(u)=u_x. Cauchy-Schwarz gives min h=-1 uniquely at -e1.
            print("  FILL: points=1 min support=-1 n=(-1, 0, 0) radius=pi")
        else:
            certify(fill, D, False, *single[L-1])
        certify(six, D, True, *free[L])
        best = max(dot(TARGET, p) for p in fill)
        assert Fraction(best, 13*D) == target_cosines[L]
        ties = sorted(p for p in fill if dot(TARGET, p) == best)
        print(f"  target: cos={target_cosines[L]} h={13*D-best} ties={ties}")
        if L < 3:
            fill, six = grow(fill), grow(six)

    # For the one-pole invariant a == D (mod 8), hence h == 2 (mod 8).
    D = 625
    frame = (TARGET, (-12, -3, 4), (4, -12, 3))
    assert all(dot(p, p) == 13**2 for p in frame)
    assert all(dot(p, q) == 0 for p, q in combinations(frame, 2))
    # The two earlier candidates h=2,10 fail the two-square test:
    # h(26D-h) has odd valuation at 3 or 7, respectively.
    for h, prime in ((2, 3), (10, 7)):
        value = h * (26*D-h)
        assert value % prime == 0 and value % (prime*prime) != 0
    print("target L=4 FILL: h=2,10 excluded by the two-square test")
    verify_target_witness(E1, "y+ z+ z+ x+", (105, 184, 588), 18)
    verify_target_witness((0, -1, 0), "z- x- y+ z+", (144, 183, 580), 1)
    verify_target_witness(E1, "z+ y- y- x+ y- z+ y+ z- y-",
                          (450069, 601380, 1802908), 2)


if __name__ == "__main__":
    main()
