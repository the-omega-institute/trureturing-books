"""Verify the exact tip-adjacent witness in the dominant-axis escape model."""

from fractions import Fraction
from itertools import product


cosine = Fraction(-7, 25)
sine = Fraction(24, 25)
# Apply the negative j rotation to the scaled Hopf point (1, 0, 1).
tip_x, tip_y, tip_z = cosine - sine, Fraction(0), cosine + sine
assert (tip_x, tip_y, tip_z) == (Fraction(-31, 25), 0, Fraction(17, 25))
assert tip_x**2 + tip_y**2 + tip_z**2 == 2

a = tip_x**2 / 2
C = 32 * a - 7
B = 32 * (1 - a) - 7
assert Fraction(1, 2) < a == Fraction(961, 1250) < Fraction(25, 32)
assert 0 < C / 25 < 1 and B / C == Fraction(83, 3667)
assert (B + 7) / B == Fraction(4624, 249)

# Apply the positive i rotation once. Recover its long-wall spinor coordinates.
x, y, z = tip_x, -sine * tip_z, cosine * tip_z
spinor = ((x + z) / 2, -y / 2, (x - z) / 2, y / 2)
assert sum(value**2 for value in spinor) == 1
assert spinor[1] == -spinor[3]
assert all(spinor)
for signs in product((-1, 1), repeat=4):
    assert sum(a * b for a, b in zip(signs, spinor, strict=True)) != 0

print("Exact one-step off-tip witness and angular escape parameters verified")
