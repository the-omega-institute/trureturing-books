"""Replay the minimum address-exchange asymmetry at zeta zero 660 with python-flint.

Each symmetric pair contributes to two cells of the joint law and has zero charge.
Each directed cell has unit charge. The stored support and dual potentials certify
the optimum without a numerical optimizer. Address bits are ordered from -1 to +1.
"""
from itertools import combinations, product
from math import prod

from flint import acb, arb, ctx, fmpq_mat

PRIMES = (2, 3, 5, 7, 11, 13)
ADDRESSES = list(product((-1, 1), repeat=6))
SPIN_A = (745, 144, 0, 0)
SPIN_B = (756, 65, 0, 0)
COST_DEN = 16 * 575761

SYMMETRIC = (
    (0, 35), (0, 48), (0, 58), (1, 20), (2, 16), (2, 37), (3, 20),
    (4, 48), (5, 52), (6, 16), (7, 52), (8, 48), (9, 48), (10, 16),
    (11, 20), (12, 16), (13, 52), (14, 16), (15, 20), (16, 26), (16, 30),
    (16, 31), (16, 40), (16, 42), (16, 44), (16, 52), (16, 60), (17, 52),
    (18, 24), (18, 43), (18, 48), (18, 49), (18, 53), (18, 56), (18, 57),
    (19, 52), (20, 32), (20, 34), (20, 36), (20, 46), (20, 47), (20, 48),
    (20, 50), (20, 62), (21, 52), (22, 48), (25, 48), (27, 33), (28, 37),
    (32, 59), (33, 54), (36, 48), (38, 52), (39, 41), (39, 52), (45, 48),
    (48, 54), (48, 55), (48, 61), (48, 63), (51, 52),
)
DIRECTED = (
    (16, 23), (16, 29), (16, 36), (20, 32), (20, 48), (23, 33), (29, 48),
    (32, 16), (33, 36), (36, 20), (48, 36),
)
DUAL_DEN = 60439
LEFT = (
    415707, -536529, -2726136, -2605258, -1778179, -1536423, -3016686, -3669870, -1060277,
    303387, -2193830, -536529, -3137564, -1713461, -4206399, -2669976, 1842897, -1657301,
    411428, -2189607, 185596, -1947851, -1657301, -2903174, -467588, -1060277, 1185490,
    415707, -2484380, -2959334, -2072952, -2249990, -1245873, -56160, -2782296, -2193886,
    411428, 1842897, -2310485, -1657301, -2903174, 476146, -2129112, -224640, -2726136,
    415707, -2726136, -536529, 0, -2306206, -1124995, -2245767, 1185490, -467588, 476146,
    -1181155, -2245767, -1120772, -56160, 657407, -2193830, -1181155, -415651, 303387,
)
RIGHT = (
    0, -1314870, -3383599, -3625355, -2073008, -2435642, -4036783, -4569089, -1959496, 0,
    -2972171, -1314870, -3915905, -2370924, -5226496, -3448317, 943678, -2314764, 116599,
    -2726192, -713623, -2967948, -2193886, -3681515, -1004173, -1959496, 407149, 0,
    -3625355, -3681515, -3093049, -3028331, -1661580, -471867, -3560637, -2488715, 116599,
    943678, -2605314, -2314764, -3318881, 60439, -3149209, -415707, -3383599, 0, -3504477,
    -1314870, -415707, -2488715, -1782458, -2782352, 407149, -1004173, -60439, -1838618,
    -2549154, -1294723, -471867, 362578, -2972171, -1838618, -1435748, 0,
)
MULTIPLIER = -3454566


def multiply(a, b):
    w, x, y, z = a
    t, u, v, s = b
    return (w*t - x*u - y*v - z*s, w*u + x*t + y*s - z*v,
            w*v - x*s + y*t + z*u, w*s + x*v - y*u + z*t)


def outputs(spin):
    return [multiply(multiply((1, *word[:3]), spin), (1, *(-b for b in word[3:])))
            for word in ADDRESSES]


def certificate():
    if not __debug__:
        raise RuntimeError("Use standard Python execution so every certificate assertion is checked.")
    ctx.prec = 192
    height = acb.zeta_zero(660).imag
    means = [(height * arb(p).log()).cos() for p in PRIMES]
    weights = [prod(1 + bit*c for bit, c in zip(word, means)) / 64 for word in ADDRESSES]
    outputs_b = outputs(SPIN_B)
    costs = [[sum(x*y for x, y in zip(a, b)) for b in outputs_b] for a in outputs(SPIN_A)]

    # Integer dual inequalities. Forward accounts for one assigned cell.
    def forward(i, j):
        return (LEFT[i] + RIGHT[j]) * COST_DEN + MULTIPLIER * costs[i][j]

    for i, j in product(range(64), repeat=2):
        assert forward(i, j) <= DUAL_DEN * COST_DEN
    for i in range(64):
        assert forward(i, i) <= 0
    for i, j in combinations(range(64), 2):
        assert forward(i, j) + forward(j, i) <= 0

    # The final columns encode the 64 common marginals and the desired contrast.
    support = [((i, j), (j, i)) for i, j in SYMMETRIC] + [((i, j),) for i, j in DIRECTED]
    count = len(support)
    equations = fmpq_mat(129, count + 65)
    for k, cells in enumerate(support):
        for i, j in cells:
            equations[i, k] += 1
            equations[64 + j, k] += 1
            equations[128, k] += costs[i][j]
        charge = int(k >= len(SYMMETRIC))
        assert sum(forward(i, j) for i, j in cells) == charge * DUAL_DEN * COST_DEN
    for i in range(64):
        equations[i, count + i] = equations[64 + i, count + i] = 1

    equations[128, count + 64] = COST_DEN
    basis, rank = equations.rref()
    assert rank == count and all(basis[k, k] == 1 for k in range(count))
    masses = [sum(arb(basis[k, count + i]) * weights[i] for i in range(64)) for k in range(count)]
    slopes = [basis[k, count + 64] for k in range(count)]
    # Nonnegative masses at both endpoints give a feasible family on the whole interval.
    for target in (arb('-0.000020'), arb('0.000089')):
        assert all(mass + arb(slope) * target > 0 for mass, slope in zip(masses, slopes))
    assert sum(slopes[len(SYMMETRIC):]) * DUAL_DEN == MULTIPLIER
    assert all((j, i) not in DIRECTED for i, j in DIRECTED)
    lower = sum(w * (a + b) for w, a, b in zip(weights, LEFT, RIGHT)) / DUAL_DEN
    upper = sum(masses[len(SYMMETRIC):])
    assert lower.overlaps(upper)
    assert arb('0.0101918362100977429819183931788') < lower
    assert upper < arb('0.0101918362100977429819183931790')
    return lower, upper


if __name__ == '__main__':
    lower, upper = certificate()
    print("Minimum TV(P, transpose(P)), dual and primal enclosures:")
    print(lower.str(36))
    print(upper.str(36))
