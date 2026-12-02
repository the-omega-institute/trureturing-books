from fractions import Fraction
from itertools import product
from math import acosh, cosh, exp, sinh, sqrt, tanh


def check_periodic_transform(period, coordinate, probability):
    discount = 2 * coordinate / (1 + coordinate**2)
    entrance = [
        (coordinate**index + coordinate ** (period - index)) / (1 + coordinate**period)
        for index in range(period)
    ]
    at_trap = discount * probability / (1 - (1 - probability) * discount * entrance[1])
    transform = [at_trap * value for value in entrance]
    for index, value in enumerate(transform):
        neighbor_mean = (transform[index - 1] + transform[(index + 1) % period]) / 2
        if index == 0:
            assert value == discount * (probability + (1 - probability) * neighbor_mean)
        else:
            assert value == discount * neighbor_mean


periodic_checks = 0
for period in [2, 3, 5, 12, 25]:
    for coordinate in map(Fraction, ["1/3", "1/2", "9/10"]):
        for probability in map(Fraction, ["1/41", "1/11", "1/2", "1"]):
            check_periodic_transform(period, coordinate, probability)
            periodic_checks += period

tanaka_checks = 0
for start in [-2, 0, 3]:
    for trap in [-3, -1, 0, 2, 4]:
        for steps in product([-1, 1], repeat=9):
            site = start
            visits = martingale = 0
            for step in steps:
                displacement = site - trap
                sign = (displacement > 0) - (displacement < 0)
                visits += int(displacement == 0)
                martingale += sign * step
                site += step
            assert abs(site - trap) - abs(start - trap) == visits + martingale
            tanaka_checks += 1

diffusion_checks = 0
period = 2048
for strength, x, time in product([0.125, 0.5, 1.5], [0, 0.25, 0.5], [0.125, 1, 4]):
    discount = exp(-time / period**2)
    eta = acosh(1 / discount)
    boundary = cosh(eta * period * (x - 0.5)) / cosh(eta * period / 2)
    prob = strength / period
    defect = discount * sinh(eta) * tanh(eta * period / 2)
    discrete = boundary * discount * prob / (prob + (1 - prob) * defect)

    rate = sqrt(2 * time)
    limit = cosh(rate * (x - 0.5)) * strength / (
        cosh(rate / 2) * (strength + rate * tanh(rate / 2))
    )
    assert abs(discrete - limit) < 1 / period
    diffusion_checks += 1

print(f"{periodic_checks} exact periodic recurrence checks and {tanaka_checks} exact Tanaka identities passed.")
print(f"{diffusion_checks} periodic diffusion checks passed on a finite grid.")
