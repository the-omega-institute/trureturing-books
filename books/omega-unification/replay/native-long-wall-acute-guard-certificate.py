"""Verify rational long-wall acute guard examples and the two registered transition laws."""

from fractions import Fraction
from itertools import product
from math import isqrt, lcm


SIGNED_AXES = tuple(product(range(3), (-1, 1)))
ROOT = (Fraction(1), Fraction(0), Fraction(1))


def rotate(point, axis, sign):
    first, second = (axis + 1) % 3, (axis + 2) % 3
    result = list(point)
    result[first] = (-7 * point[first] - 24 * sign * point[second]) / 25
    result[second] = (24 * sign * point[first] - 7 * point[second]) / 25
    return tuple(result)


def wall_spinor(scaled_point):
    first, middle, third = scaled_point
    return (first + third) / 2, -middle / 2, (first - third) / 2, middle / 2


def overlap(point, next_point):
    return sum(a * b for a, b in zip(point, next_point, strict=True)) / 2


def collapsed(point):
    spinor = wall_spinor(point)
    if any(coordinate == 0 for coordinate in spinor):
        return True
    return any(
        sum(a * b for a, b in zip(signs, spinor, strict=True)) == 0
        for signs in product((-1, 1), repeat=4)
    )


def exponent(point):
    denominator = lcm(*(coordinate.denominator for coordinate in wall_spinor(point)))
    count = 0
    while denominator % 5 == 0:
        denominator //= 5
        count += 1
    return count


def eligible(point):
    selected = []
    for axis, sign in SIGNED_AXES:
        changed = rotate(point, axis, sign)
        value = (16 * point[axis] ** 2 - 7) / 25
        assert value == overlap(point, changed)
        assert sum(component**2 for component in changed) == 2
        assert rotate(changed, axis, -sign) == point
        if 0 < value < 1:
            selected.append((axis, sign, changed))
    return selected


def apply_word(point, word):
    for axis, sign in word:
        point = rotate(point, axis, sign)
    return point


cap_at_tip = apply_word(ROOT, ((1, -1), (1, -1)))
cap_away = apply_word(ROOT, ((0, -1), (1, -1), (0, 1)))
assert cap_at_tip == (Fraction(-191, 625), 0, Fraction(-863, 625))
assert cap_away == tuple(Fraction(value, 15625) for value in (-175, -19776, 9857))
assert collapsed(ROOT) and collapsed(cap_at_tip) and not collapsed(cap_away)
assert cap_away[1]**2 > Fraction(25, 16)
assert {axis for axis, _, _ in eligible(ROOT)} == {0, 2}
assert {axis for axis, _, _ in eligible(cap_at_tip)} == {2}
assert {axis for axis, _, _ in eligible(cap_away)} == {1}
for point, expected_exponent in ((ROOT, 2), (cap_at_tip, 6)):
    for _, _, target in eligible(point):
        assert not collapsed(target)
        assert exponent(target) == expected_exponent

assert overlap(ROOT, rotate(ROOT, 1, -1)) == Fraction(-7, 25)
assert apply_word(ROOT, ((1, -1), (1, 1))) == ROOT
print("Two collapsed representatives have disjoint off-tip acute transition exponents 2 and 6")
print("An explicit off-tip cap has only its middle axis eligible")

corridor_entrance = ROOT
for axis, sign in ((0, -1), (1, 1), (1, 1), (0, 1), (0, 1), (0, 1)):
    assert any((a, s) == (axis, sign) for a, s, _ in eligible(corridor_entrance))
    corridor_entrance = rotate(corridor_entrance, axis, sign)
for offset in range(11):
    assert any((axis, sign) == (1, 1) for axis, sign, _ in eligible(corridor_entrance))
    if offset >= 7:
        assert len(eligible(corridor_entrance)) == 2
    corridor_entrance = rotate(corridor_entrance, 1, 1)
print("Four consecutive degree-two vertices verified on the native-root transient component")

transverse_square = cap_away[0] ** 2 + cap_away[2] ** 2
assert transverse_square == Fraction(97191074, 15625**2)
assert isqrt(transverse_square.numerator) ** 2 != transverse_square.numerator
print("The explicit off-tip cap line never reaches the collapsed coordinates")
