"""No second locator window with half bandwidth B <= 401/500 (Appendix C.14.5).

Claim.  Let H be even, integrable, with Fourier support in [-B, B], non-positive on the positive half-line
outside the open box (L2, U2) and zero at its ends.  If B <= 401/500, the sum S(H) over the positive zeta
ordinates is <= 0.  With q(u) = (u^2 - L2^2)(U2^2 - u^2), w = U2 - L2 and the auxiliary function
    Theta(u) = u^2 (u^2 - a^2)^2 (u^2 - b^2)^2 sinc(eps u)^6,   a = 7, b = 39/2, eps = 1/1600,
the appendix reduces the claim to the inequality
    q_max * 2 A' delta * rho  <  Theta_min * (1 - A' w Bt Phi),
which this program checks in Arb ball arithmetic.  Notation: Bt = B + 6 eps; delta = 389/50 bounds every gap
of the set Lambda made of 0, +-a, +-b and all ordinates other than +-gamma_2;
A' = (Bt / 2 pi) (1 - delta Bt / 2 pi)^(-2); q_max = max of q on the box; Theta_min = min of Theta on the box;
rho = sup of Theta / |q| over the first box and [21.1, inf), a set that holds every ordinate other than gamma_2;
Phi = 2 c0 (2 delta + 32 / (3 Bt)) bounds the sum over Lambda of (cell length) * phi,
phi(u) = c0 [sinc(Bt(u-m)/4)^4 + sinc(Bt(u+m)/4)^4], m the box midpoint, c0 = 1.000001.

Inputs beyond the frozen theorem D5/S3/Zeros/GRH.riemannHypothesis:
  (a) the two boxes contain the first two ordinates and (0, 21.1] holds exactly two zeros
      (the certificates of the C.8 example and of Appendix C.14);
  (b) sign changes of Hardy's Z function on [21.1, T0] with step 1/4, decided by Arb balls;
  (c) the zero-counting bound |N(T) - F(T)| < 0.137 log T + 0.443 log log T + 4.350 for T >= 200,
      F(T) = (T/2pi) log(T/2pi) - T/2pi + 7/8 (Backlund 1918; literature result).

Run with Python and python-flint 0.9.0:
    python first-two-ordinates-band-lower-bound-certificate.py [B] [T0]
Defaults B = 401/500 and T0 = 1020000; the sign-change pass then evaluates Z at about four million points
and takes about forty minutes on one core."""
import sys

from flint import acb, arb, ctx, fmpq

ctx.prec = 96
L1, U1 = arb("14.134725139"), arb("14.134725145")
L2, U2 = arb("21.022039636"), arb("21.022039642")
AUX_A, AUX_B, EPS = fmpq(7), fmpq(39, 2), fmpq(1, 1600)
DELTA = fmpq(389, 50)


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


def sign_change_brackets(T0):
    """first bracket, last bracket, number of brackets, largest b' - a over consecutive brackets (a, b), (a', b')"""
    step, t = fmpq(1, 4), fmpq(211, 10)
    prev = hardy_z(t)
    assert prev > 0 or prev < 0
    first = last = None
    count, worst = 0, fmpq(0)
    while t < T0:
        nxt = t + step
        v = hardy_z(nxt)
        assert v > 0 or v < 0, nxt
        if (v > 0) != (prev > 0):
            if last is not None and nxt - last[0] > worst:
                worst = nxt - last[0]
            last = (t, nxt)
            first = first or last
            count += 1
        t, prev = nxt, v
    return first, last, count, worst


def aux(u):
    """Theta(u) for an Arb ball u"""
    u2 = u * u
    return u2 * (u2 - arb(AUX_A) ** 2) ** 2 * (u2 - arb(AUX_B) ** 2) ** 2 * (arb(EPS) * u).sinc() ** 6


def q_abs(u):
    u2 = u * u
    return abs((u2 - L2 ** 2) * (U2 ** 2 - u2))


def main(argv):
    B = arb(fmpq(*map(int, argv[0].split("/")))) if argv else arb(401) / 500
    T0 = int(argv[1]) if len(argv) > 1 else 1020000
    delta = arb(DELTA)
    first, last, count, worst = sign_change_brackets(T0)
    # gaps of Lambda on the positive side: 0, a, gamma_1, b, first bracket, consecutive brackets
    low = [arb(AUX_A), U1 - arb(AUX_A), arb(AUX_B) - L1, arb(first[1]) - arb(AUX_B)]
    assert arb(AUX_A) < L1 and U1 < arb(AUX_B) < L2
    assert all(g < delta for g in low) and arb(worst) < delta
    print("sign changes of Z on [21.1, %d]: %d, largest gap bound between them: %s, gaps below the first: %s"
          % (T0, count, arb(worst).str(6), ", ".join(g.str(6) for g in low)))
    # above the last bracket: N(T + delta) - N(T) >= F(T + delta) - F(T) - E(T + delta) - E(T) > 0,
    # checked at the start; afterwards the increment of F grows faster than the error terms
    start = arb(last[0])
    assert main_term(start + delta) - main_term(start) - count_error(start + delta) - count_error(start) > 0
    assert delta * start / (start + delta) / (2 * arb.pi()) > 2 * (arb("0.137") + arb("0.443") / start.log())

    w = U2 - L2
    Bt = B + 6 * arb(EPS)
    c0 = arb("1.000001")
    assert c0 * (1 - (Bt * w / 8) ** 2 / 6) ** 4 >= 1          # phi >= 1 on the box, sinc(x) >= 1 - x^2/6
    ratio = delta * Bt / (2 * arb.pi())
    assert ratio < 1
    a_prime = Bt / (2 * arb.pi()) / (1 - ratio) ** 2
    # cells have length <= delta and phi <= c0 [min(1, (4/(Bt |u-m|))^4) + the mirror term]; for a unimodal
    # majorant g the cell sum is at most int g + 2 delta max g, and int min(1, y^-4) dy = 8/3
    phi_sum = 2 * c0 * (2 * delta + 32 / (3 * Bt))
    q_max = ((U2 - L2) * (U2 + L2) / 2) ** 2
    box2 = L2.union(U2)
    theta_min = aux(box2).lower()
    assert theta_min > 0
    # rho: the first box, cells of width 1/20 on [21.1, X], and beyond X = 4/eps the envelope
    # Theta <= u^10 (eps u)^(-6), |q| >= u^4 (1 - U2^2/u^2)^2
    box1 = L1.union(U1)
    rho = (aux(box1) / q_abs(box1)).upper()
    X = int(4 / EPS)
    k, lo = 0, fmpq(211, 10)
    while lo < X:
        cell = arb(lo + fmpq(1, 40), fmpq(1, 40))
        v = (aux(cell) / q_abs(cell)).upper()
        assert v.is_finite()
        rho = v if v > rho else rho
        k, lo = k + 1, fmpq(211, 10) + fmpq(k + 1, 20)
    env = (arb(EPS) ** (-6) / (1 - U2 ** 2 / arb(X) ** 2) ** 2).upper()
    rho = env if env > rho else rho
    lhs = q_max * 2 * a_prime * delta * rho
    rhs = theta_min * (1 - a_prime * w * Bt * phi_sum)
    print("B = %s: delta Bt / 2 pi <= %s, A' <= %s, Phi <= %s, rho <= %s, Theta_min >= %s, left side %s, right side %s"
          % (B.str(6), ratio.str(8), a_prime.str(6), phi_sum.str(6), rho.str(6), theta_min.str(6), lhs.str(5), rhs.str(5)))
    assert lhs < rhs
    print("RESULT: S(H) <= 0 for every admissible second locator window with this half bandwidth")


if __name__ == "__main__":
    main(sys.argv[1:])
