"""No second locator window with half bandwidth B <= 0.222 (Appendix C.14.5).

Claim.  Let H be even, integrable, with Fourier support in [-B, B], non-positive on the positive half-line
outside the open box (L2, U2) and zero at its ends.  If B <= 0.222, the sum S(H) over the positive zeta
ordinates is <= 0.  The appendix reduces this to the inequality
    q_max * 2 A' delta <= q_min * (1 - 2 c0 w B - A' w B Phi),
which this program checks in Arb ball arithmetic.  Notation: w = U2 - L2, delta = largest gap of the set
Lambda' of all ordinates other than +-gamma_2, A' = (B / 2 pi) (1 - delta B / 2 pi)^(-2),
phi(u) = c0 [sinc(B(u-m)/4)^4 + sinc(B(u+m)/4)^4] with m the box midpoint, Phi >= sum over Lambda' of
(cell length) * phi, q(u) = (u^2 - L2^2)(U2^2 - u^2), q_max = max of q on the box, q_min = min of |q|
over the ordinates other than gamma_2.

Inputs beyond the frozen theorem D5/S3/Zeros/GRH.riemannHypothesis:
  (a) the two boxes contain the first two ordinates and (0, 21.1] holds exactly two zeros
      (the certificates of the C.8 example and of Appendix C.14);
  (b) sign changes of Hardy's Z function on [21.1, 1000] with step 1/4, decided by Arb balls;
  (c) the zero-counting bound |N(T) - F(T)| < 0.137 log T + 0.443 log log T + 4.350 for T >= 2,
      F(T) = (T/2pi) log(T/2pi) - T/2pi + 7/8 (Backlund 1918; literature result).

Run with Python and python-flint 0.9.0:
    python first-two-ordinates-band-lower-bound-certificate.py [B]
Default B = 0.222."""
import sys

from flint import acb, arb, ctx, fmpq

ctx.prec = 120
L1, U1 = arb("14.134725139"), arb("14.134725145")
L2, U2 = arb("21.022039636"), arb("21.022039642")
T0 = 1000


def hardy_z(t):
    t = arb(t)
    theta = acb(arb(1) / 4, t / 2).lgamma().imag - t / 2 * arb.pi().log()
    return (acb(0, theta).exp() * acb(arb(1) / 2, t).zeta()).real


def main_term(T):
    T = arb(T)
    return T / (2 * arb.pi()) * (T / (2 * arb.pi())).log() - T / (2 * arb.pi()) + arb(7) / 8


def count_error(T):
    T = arb(T)
    return arb("0.137") * T.log() + arb("0.443") * T.log().log() + arb("4.350")


def sign_change_brackets():
    step, t = fmpq(1, 4), fmpq(211, 10)
    prev = hardy_z(t)
    assert prev > 0 or prev < 0
    out = []
    while t < T0:
        nxt = t + step
        v = hardy_z(nxt)
        assert v > 0 or v < 0, nxt
        if (v > 0) != (prev > 0):
            out.append((t, nxt))
        t, prev = nxt, v
    return out


def main(argv):
    B = arb(argv[0] if argv else "0.222")
    brackets = sign_change_brackets()
    # gaps of Lambda': (-gamma_1, gamma_1); gamma_1 to the first bracket; consecutive brackets
    delta = 2 * U1
    gaps = [arb(brackets[0][1]) - L1] + [arb(b[1]) - arb(a[0]) for a, b in zip(brackets, brackets[1:])]
    assert all(g < delta for g in gaps)
    print("sign changes of Z on [21.1, %d]: %d, largest gap bound below %d: %s, 2 gamma_1 < %s"
          % (T0, len(brackets), T0, max(gaps).str(6), delta.str(10)))
    # above the last bracket: N(T + delta) - N(T) >= F(T + delta) - F(T) - E(T + delta) - E(T) > 0,
    # checked at the start; afterwards the increment of F grows faster than the error terms
    start = arb(brackets[-1][0])
    assert main_term(start + delta) - main_term(start) - count_error(start + delta) - count_error(start) > 0
    assert delta * start / (start + delta) / (2 * arb.pi()) > 2 * (arb("0.137") + arb("0.443") / start.log())

    w = U2 - L2
    m = (L2 + U2) / 2
    c0 = arb("1.000001")
    assert c0 * (1 - (B * w / 8) ** 2 / 6) ** 4 >= 1           # phi >= 1 on the box, sinc(x) >= 1 - x^2/6
    ratio = delta * B / (2 * arb.pi())
    assert ratio < 1
    a_prime = B / (2 * arb.pi()) / (1 - ratio) ** 2
    # Phi <= 2 delta sum_{gamma > 0, gamma != gamma_2} phi(gamma), phi(u) <= c0 [min(1, X/|u-m|)^4 + min(1, X/(u+m))^4]
    X = 4 / B
    T1 = arb(200)
    assert main_term(T1) + count_error(T1) <= T1 * T1.log()
    head = 2 * c0 * (main_term(T1) + count_error(T1))           # each term <= 2 c0, at most N(T1) terms
    # tail: sum_{gamma > T1} 2 c0 (X/(gamma-m))^4 <= int_{T1}^inf N(t) 8 c0 X^4 (t-m)^(-5) dt with N(t) <= t log t
    tail = 8 * c0 * X ** 4 * (T1 / (T1 - m)) ** 5 * (T1.log() + arb(1) / 3) / (3 * T1 ** 3)
    phi_sum = 2 * delta * (head + tail)
    q_max = ((U2 - L2) * (U2 + L2) / 2) ** 2
    q_far = (arb("21.1") ** 2 - U2 ** 2) * (arb("21.1") ** 2 - L2 ** 2)      # ordinates above 21.1
    q_first = (L2 ** 2 - U1 ** 2) * (U2 ** 2 - U1 ** 2)                     # gamma_1 <= U1
    q_min = q_far if q_far < q_first else q_first
    lhs = q_max * 2 * a_prime * delta
    rhs = q_min * (1 - 2 * c0 * w * B - a_prime * w * B * phi_sum)
    print("B = %s: A' <= %s, Phi <= %s, left side %s, right side %s"
          % (B.str(6), a_prime.str(5), phi_sum.str(5), lhs.str(5), rhs.str(5)))
    assert lhs < rhs
    print("RESULT: S(H) <= 0 for every admissible second locator window with this half bandwidth")


if __name__ == "__main__":
    main(sys.argv[1:])
