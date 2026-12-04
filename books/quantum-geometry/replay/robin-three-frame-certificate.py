"""Verify dyadic mixtures of n, 64*n and 4096*n with rational arithmetic.

Run from this directory:
  python3 robin-three-frame-certificate.py verify 5042 --a 0 2 78/4096 --b 0 1 145/4096
  python3 robin-three-frame-certificate.py calibration --bits 32

Each edge gives its left index, right index and probability of the right index.
The three printed intervals enclose L_B-L_A, (D_B-D_A)-(L_B-L_A) and
D_A*L_B-D_B*L_A. Their signs give certified (all positive), false
(at least one nonpositive) or inconclusive at the given precision.
The calibration uses the excluded boundary n=5040.
"""

import argparse
from fractions import Fraction
from math import ceil, floor
from pathlib import Path
from runpy import run_path


moments = run_path(str(Path(__file__).with_name("robin-endpoint-moments.py")))
log_bounds = moments["log_bounds"]
gamma_at_precision = moments["gamma_at_precision"]


def edge_weights(left, right, weight):
    if type(left) is not int or type(right) is not int or not 0 <= left < right <= 2:
        raise ValueError("expected frame indices 0 <= left < right <= 2")
    if type(weight) not in (int, Fraction) or not 0 <= weight <= 1:
        raise ValueError("the right weight must be an exact probability in [0, 1]")
    if weight.denominator & (weight.denominator - 1):
        raise ValueError("the right weight must have a power-of-two denominator")
    weights = [0, 0, 0]
    weights[left], weights[right] = 1 - weight, weight
    return weights


def divisor_ratios(n):
    """Factor the odd part once and evaluate sigma(n*64**j)/(n*64**j)."""
    two_power = n & -n
    odd = n // two_power
    ratio = Fraction(1)
    prime = 3
    while prime * prime <= odd:
        power = 1
        while odd % prime == 0:
            odd //= prime
            power *= prime
        if power > 1:
            ratio *= Fraction(prime * power - 1, (prime - 1) * power)
        prime += 2
    if odd > 1:
        ratio *= Fraction(odd + 1, odd)
    return [ratio * (2 - Fraction(1, two_power * 64**j)) for j in range(3)]


def dyadic_enclosure(lower, upper, bits):
    scale = 1 << bits
    return Fraction(floor(lower * scale), scale), Fraction(ceil(upper * scale), scale)


def robin_constant(bits):
    """Enclose exp(gamma) using a positive Taylor sum and a geometric tail."""
    low, high = dyadic_enclosure(*gamma_at_precision(bits), bits)
    assert 0 <= low <= high <= 1
    term_lo = term_hi = total_lo = total_hi = Fraction(1)
    for k in range(1, bits + 1):
        term_lo *= low / k
        term_hi *= high / k
        total_lo += term_lo
        total_hi += term_hi
    # After the first omitted term every successive ratio is at most 1/2.
    return dyadic_enclosure(total_lo, total_hi + 2 * term_hi * high / (bits + 1), bits)


def linear_bounds(coefficients, intervals):
    lower = upper = 0
    for coefficient, (lo, hi) in zip(coefficients, intervals):
        if coefficient < 0:
            lo, hi = hi, lo
        lower += coefficient * lo
        upper += coefficient * hi
    return lower, upper


def _compare(n, edge_a, edge_b, bits):
    if type(bits) is not int or bits < 1:
        raise ValueError("expected a positive integer precision in bits")
    weights_a, weights_b = edge_weights(*edge_a), edge_weights(*edge_b)
    ratios = divisor_ratios(n)
    d_a = sum(w * d for w, d in zip(weights_a, ratios))
    d_b = sum(w * d for w, d in zip(weights_b, ratios))
    precision = bits + 8
    c_lo, c_hi = robin_constant(precision)
    rulers = []
    for j in range(3):
        lo, hi = log_bounds(Fraction(n * 64**j), precision)
        rulers.append((c_lo * log_bounds(lo, precision)[0], c_hi * log_bounds(hi, precision)[1]))

    # Combine shared frame coefficients exactly before enclosing each linear form.
    delta = [b - a for a, b in zip(weights_a, weights_b)]
    det = [d_a * b - d_b * a for a, b in zip(weights_a, weights_b)]
    low, high = linear_bounds(delta, rulers)
    bounds = [
        dyadic_enclosure(low, high, bits),
        dyadic_enclosure(d_b - d_a - high, d_b - d_a - low, bits),
        dyadic_enclosure(*linear_bounds(det, rulers), bits),
    ]
    if all(lo > 0 for lo, hi in bounds):
        return "certified", bounds
    if any(hi <= 0 for lo, hi in bounds):
        return "false", bounds
    return "inconclusive", bounds


def verify(n, edge_a, edge_b, bits=32):
    """Classify a proposed certificate for a legal integer n > 5040."""
    if type(n) is not int or n <= 5040:
        raise ValueError("the base integer n must exceed 5040")
    return _compare(n, edge_a, edge_b, bits)


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    modes = parser.add_subparsers(dest="mode", required=True)
    reader = modes.add_parser("verify", help="check a legal base integer and two dyadic edges")
    reader.add_argument("n", type=int)
    for option in ("--a", "--b"):
        reader.add_argument(option, nargs=3, required=True, metavar=("LEFT", "RIGHT", "WEIGHT"))
    calibration = modes.add_parser("calibration", help="replay the fixed boundary example at n=5040")
    for mode in (reader, calibration):
        mode.add_argument(
            "--bits", type=int, default=32, help="dyadic output grid precision (default 32)"
        )
    args = parser.parse_args()
    try:
        if args.mode == "calibration":
            edge_a = (0, 2, Fraction(78, 4096))
            edge_b = (0, 1, Fraction(145, 4096))
            status, bounds = _compare(5040, edge_a, edge_b, args.bits)
            print("Out-of-domain calibration at n=5040")
        else:
            edges = [(int(left), int(right), Fraction(w)) for left, right, w in (args.a, args.b)]
            status, bounds = verify(args.n, *edges, args.bits)
    except (ValueError, ZeroDivisionError) as error:
        parser.error(str(error))
    print(status)
    for name, (lo, hi) in zip(("delta_L", "delta_D - delta_L", "D_A L_B - D_B L_A"), bounds):
        print(f"{name} in [{lo}, {hi}]")


if __name__ == "__main__":
    main()
