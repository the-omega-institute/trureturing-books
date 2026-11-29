"""Certify the least positive filter degree for the first zero pair of the angular clock.

Run with python-flint 0.8.0 (python3 -m pip install python-flint==0.8.0).
Set theta = 4 alpha. A polynomial in cos(theta) has cosine coefficients in
its Chebyshev basis. An everywhere positive weight has positive mean, so its
constant coefficient can be normalized to one. The program excludes degrees
up to two at cos(theta) = -1. For the cubic it uses a positive constant plus
three nonnegative squared-modulus kernels. Their exact barycentric weights
cancel the first residue by construction. The numerical bounds certify the
strict inequalities and the surviving second residue.

For the normalization of G_k see the angular Hecke inventory in Omega Unification.
"""

import argparse
from math import comb, isqrt
from flint import acb, acb_series, arb, ctx


def require(condition, message):
    if not condition:
        raise ArithmeticError(message)


def shells(k, cutoff):
    """Sum Re((x+iy)^(8k))/4 on each complete nonzero Gaussian norm shell."""
    degree = 8 * k
    coefficients = [0] * (cutoff + 1)
    for x in range(1, isqrt(cutoff) + 1):
        for y in range(min(x, isqrt(cutoff - x*x)) + 1):
            norm = x*x + y*y
            real_part = sum((-1)**j * comb(degree, 2*j) * x**(degree-2*j) * y**(2*j)
                            for j in range(degree//2 + 1))
            # Four points on an axis or diagonal, eight elsewhere.
            coefficients[norm] += real_part * (1 if y == 0 or x == y else 2)
    return coefficients


def residue(s, denominator, k, coefficients):
    """Evaluate the split theta integral, including the constant-mode polar terms."""
    pi = arb.pi()
    order = 4*k
    u, v = s+order, 1-s+order
    value = acb(0) if k else 1/(4*(s-1)) - 1/(4*s)
    for n, a in enumerate(coefficients):
        if a:
            z = acb(pi*n)
            value += a * (z.gamma_upper(u)/z**u + z.gamma_upper(v)/z**v)

    # |a_n| <= 2n^(4k+1). On t>=1, both Mellin powers have modulus <= t^(4k).
    # With m the first omitted shell, successive majorants have ratio
    # at most exp(-pi+(4k+1)/m), since the integral denominators increase.
    m = len(coefficients)
    exponent = order + 1
    ratio = (-pi + arb(exponent)/m).exp()
    require(pi*m > order and ratio < 1, "tail does not contract")
    bound = 4*arb(m)**exponent*(-pi*m).exp() / ((pi*m-order)*(1-ratio))
    error = arb(0, bound)
    return (value+acb(error, error)) * acb(pi)**u / (u.gamma()*denominator)


def row(index, coefficients):
    rho = acb.zeta_zero(index)
    s = rho/2
    derivative = acb_series([rho, 1], 2).zeta()[1]
    require(0 < s.real and s.real < 1, "Mellin strip is undecided")
    denominator = rho*(1+acb(2)**(-s))*derivative
    require(abs(denominator) > 0, "residue denominator includes zero")
    return [residue(s, denominator, k, shell) for k, shell in enumerate(coefficients)]


def area(a, b):
    return a.real*b.imag - a.imag*b.real


def kernel_coefficients(v):
    """Chebyshev coefficients of |sum v_j exp(ij theta)|^2 / sum v_j^2."""
    energy = sum(a*a for a in v)
    return [arb(1)] + [arb(2)*sum(a*b for a, b in zip(v, v[lag:]))/energy
                       for lag in range(1, len(v))]


def linear_reading(coefficients, residues):
    return sum((c*r for c, r in zip(coefficients, residues)), acb(0))


def certify(bits):
    ctx.prec = bits
    cutoff = 28 + bits//4
    coefficients = [shells(k, cutoff) for k in range(4)]
    first, second = (row(j, coefficients) for j in (1, 2))
    det = area(first[1], first[2])
    require(abs(det) > 0, "quadratic linear system is singular")
    c1 = area(-first[0], first[2])/det
    c2 = area(first[1], -first[0])/det
    endpoint = 1-c1+c2
    require(endpoint < 0, "quadratic endpoint does not exclude positivity")

    basis = [kernel_coefficients(v) for v in ((1,0,0,1), (1,1,1,1), (2,1,1,2))]
    points = [linear_reading(b, first) for b in basis]
    a, b, c = points
    floor = arb(1)/100
    target = -floor*first[0]/(1-floor)
    orientation = area(b-a, c-a)
    require(abs(orientation) > 0, "kernel triangle is degenerate")
    # The exact barycentric solution sums to one and maps to target by Cramer's rule.
    weights = [area(y-target,z-target)/orientation for y,z in ((b,c),(c,a),(a,b))]
    require(all(w > 0 for w in weights), "target is not certified interior")
    filt = [arb(1)] + [(1-floor)*sum(w*k[j] for w,k in zip(weights,basis))
                        for j in range(1,4)]
    require(abs(filt[3]) > 0, "cubic leading coefficient includes zero")
    require(linear_reading(filt, first).contains(0), "barycentric identity failed")
    surviving = abs(linear_reading(filt, second))
    require(surviving > 0, "second residue includes zero")
    print(f"{bits} bits, complete norm shells 1 through {cutoff}")
    print("quadratic endpoint", endpoint.str(14))
    print("barycentric weights", *(w.str(14) for w in weights))
    print("positive floor 1/100")
    print("second residue magnitude", surviving.str(14))
    return [*first, *second, endpoint, *weights, *filt, surviving]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bits", type=int, default=160, help="first precision, 128 to 512 bits")
    args = parser.parse_args()
    if not 128 <= args.bits <= 512:
        parser.error("--bits must be between 128 and 512")
    first = certify(args.bits)
    second = certify(args.bits+64)
    require(all(a.overlaps(b) for a,b in zip(first,second)), "precision runs disagree")


if __name__ == "__main__":
    main()
