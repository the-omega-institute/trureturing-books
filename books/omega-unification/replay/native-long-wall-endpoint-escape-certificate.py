from collections import defaultdict
from fractions import Fraction
from math import comb


def axial_step_law(start, kill_probability, steps):
    axial = {start: Fraction(1)}
    killed = [Fraction(0)]
    for _ in range(steps):
        exit_mass = axial.get(0, 0) * kill_probability
        killed.append(exit_mass)
        following = defaultdict(Fraction)
        for site, mass in axial.items():
            if site == 0:
                mass -= exit_mass
            following[site - 1] += mass / 2
            following[site + 1] += mass / 2
        axial = following
        assert sum(axial.values()) + sum(killed) == 1
    return killed


def renewal_law(start, kill_probability, steps):
    from_origin = [Fraction(0)] * (steps + 1)
    from_origin[1] = kill_probability
    for time in range(2, steps + 1):
        for half_return in range(1, (time + 1) // 2):
            return_mass = Fraction(
                comb(2 * half_return, half_return),
                4**half_return * (2 * half_return - 1),
            )
            from_origin[time] += (
                (1 - kill_probability) * return_mass * from_origin[time - 2 * half_return]
            )
    distance = abs(start)
    if distance == 0:
        return from_origin
    killed = [Fraction(0)] * (steps + 1)
    for hit in range(distance, steps, 2):
        hit_mass = Fraction(
            distance * comb(hit, (hit + distance) // 2),
            hit * 2**hit,
        )
        for time in range(hit + 1, steps + 1):
            killed[time] += hit_mass * from_origin[time - hit]
    return killed


def check_hazard_windows(denominator, offset):
    half_angle_tangent = offset / (6 * denominator)
    divisor = 1 + half_angle_tangent**2
    cosine = (1 - half_angle_tangent**2) / divisor
    sine = 2 * half_angle_tangent / divisor
    sine_window_sq = Fraction(1, 9 * denominator**2)
    eligible = []
    for direction in [-1, 1]:
        x, y = cosine, sine
        for index in range(denominator):
            if min(x * x, y * y) < sine_window_sq:
                eligible.append(direction * index)
            x, y = (-7 * x - 24 * direction * y) / 25, (24 * direction * x - 7 * y) / 25
    assert eligible == [0, 0], (denominator, offset, eligible)


trials = 0
for start in [-9, -4, -1, 0, 1, 4, 9]:
    for probability in [Fraction(1, 101), Fraction(1, 7), Fraction(1, 2), Fraction(1)]:
        assert axial_step_law(start, probability, 40) == renewal_law(start, probability, 40)
        trials += 41

# Small convergent denominators of arg((-7 + 24i) / 25) / (pi / 2).
windows = 0
for convergent in [5, 6, 11, 72, 83, 155]:
    for relative_offset in map(Fraction, ["-9/10", "-1/2", "0", "1/2", "9/10"]):
        check_hazard_windows(convergent, relative_offset)
        windows += 2 * convergent

print(f"{trials} exact exit-time coefficients and {windows} axial-window tests passed.")
