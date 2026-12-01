"""Reproduce the return renewal series of the six-regular connector tree."""

from fractions import Fraction
from math import comb


def catalan(index):
    return comb(2 * index, index) // (index + 1)


size = 19
first_return = [Fraction(0)] + [
    Fraction(6 * 5**(n - 1) * catalan(n - 1), 6 ** (2 * n))
    for n in range(1, size)
]
renewals = [Fraction(1)]
for n in range(1, size):
    renewals.append(sum(first_return[k] * renewals[n - k] for k in range(1, n + 1)))

depths = [1]
for steps in range(1, 2 * size - 1):
    following = [0] * (len(depths) + 1)
    following[1] = 6 * depths[0]
    for depth, count in enumerate(depths[1:], start=1):
        following[depth - 1] += count
        following[depth + 1] += 5 * count
    depths = following
    assert sum(depths) == 6**steps
    if steps % 2 == 0:
        assert Fraction(depths[0], 6**steps) == renewals[steps // 2]
    else:
        assert depths[0] == 0

squared_reproduction = [Fraction(1)] + [-value * Fraction(5, 3) for value in first_return[1:]]
for n in range(size):
    expected = (Fraction(1), Fraction(-5, 9))[n] if n < 2 else 0
    assert sum(squared_reproduction[i] * squared_reproduction[n - i] for i in range(n + 1)) == expected
print("First return and renewal verified through 36 connector steps")


def logarithm_interval(integer, terms):
    ratio = Fraction(integer - 1, integer + 1)
    partial = 2 * sum(ratio ** (2 * k + 1) / (2 * k + 1) for k in range(terms))
    tail = 2 * ratio ** (2 * terms + 1) / ((2 * terms + 1) * (1 - ratio * ratio))
    return partial, partial + tail


def arctangent_partial(denominator, terms):
    return sum(Fraction((-1)**k, (2 * k + 1) * denominator ** (2 * k + 1))
               for k in range(terms))


pi_lower = 16 * arctangent_partial(5, 4) - 4 * arctangent_partial(239, 3)
pi_upper = 16 * arctangent_partial(5, 3) - 4 * arctangent_partial(239, 4)
height_lower, height_upper = Fraction(1413, 100), Fraction(707, 50)

for prime, cell in ((2, Fraction(3, 2)), (3, Fraction(7, 3))):
    log_lower, log_upper = logarithm_interval(prime, 5)
    phase_lower = height_lower * log_lower / (2 * pi_upper)
    phase_upper = height_upper * log_upper / (2 * pi_lower)
    assert cell < phase_lower < phase_upper < cell + Fraction(1, 6)

print("First positive ordinate selects inverse signed-axis macros (−j, j)")


def ordinary_walk_probability(steps, displacement):
    forward = (steps + displacement) // 2
    return Fraction(comb(steps, forward) * 5**forward, 6**steps)


depths = [1]
for steps in range(1, 2 * size - 1):
    following = [0] * (len(depths) + 1)
    following[1] = 6 * depths[0]
    for depth, count in enumerate(depths[1:], start=1):
        following[depth - 1] += count
        following[depth + 1] += 5 * count
    depths = following
    for cost in range(1, len(depths)):
        if (steps - cost) % 2:
            assert depths[cost] == 0
            continue
        expected = Fraction(0)
        for last_root in range((steps - cost) // 2 + 1):
            final_steps = steps - 2 * last_root
            ballot = Fraction(6 * cost, 5 * final_steps)
            expected += renewals[last_root] * ballot * ordinary_walk_probability(final_steps, cost)
        assert Fraction(depths[cost], 6**steps) == expected

print("Exact ballot renewal verified for every positive cost through 36 steps")
