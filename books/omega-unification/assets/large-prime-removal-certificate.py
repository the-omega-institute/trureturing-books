"""Exact checks for the large-prime removal bound of Appendix C.13.4.

Notation of the appendix: c(u) is the binary depth, h_i the harmonic sum of the block
[2^i, 2^(i+1)), q = 2^j, m_p the least m with p^q <= 2^m, w(p) = m_p/q, R = L+1, M = 2r,
lambda = h_10 - 2^(-11), C = 11/4 + 17/7 = 145/28.

Part 1 (two-sided dyadic estimate).  For q = 512 and 2 <= K <= 17 it checks
    K - 11/4 < beta_K < (1 + 1/q) K + 17/7,   beta_K = sum of w(p)/p over primes p < 2^(K+1),
with every 1/p rounded in the direction that makes the check harder.

Part 2 (the chain on actual primes).  For a few (L, j, r), with S the primes below 2^(L+1),
it evaluates as exact rationals
    P_S (M - mu) <= (1/q) sum_t T(t) <= sum_tau (H(2^(tau+1)-1) - N(tau))
                 <= sum_tau H - sum_k W_k sum_tau H(2^min(tau-k,k) - 1)
                 <= sum_tau H - lambda sum_k W_k I(k)
                 <= sum_tau H - lambda (Xi - psi(R) (C + L/q))
                 <= h_j r (2r+1) + 2 g_j r - lambda (Xi_0 - psi(R) (C + L/q)),
where N(tau) is the reciprocal sum of the integers below 2^(tau+1) that are not S-smooth and
Xi_0 is the polynomial lower bound of Xi, and checks every inequality.

Part 3 (constants).  With j = 9, a = 63/50, b0 = 39/4 and r = R + ceil(R/4) it checks
    U_0(r, R) <= (a (R-1) + b0) (2r - mubar)   for every R >= 16,
where U_0 is the last line of Part 2 and mubar = (1 + 1/q)(R-1) + 9/2 + 3/(8q).  After
multiplication by R+1 the difference is a cubic polynomial in s = ceil(R/4) on each residue
class of R modulo 4; its value and its first three differences at the first s are not
positive, and a fifth value confirms that the third difference is constant.  It then checks
    (a L + b0) L/(L-1) <= a L + 12 for L >= 15,  and
    prod_{p < 2^(L+1)} p/(p-1) * L/(L-1) < a L + 12 for 2 <= L <= 14.

Run with Python, no third-party package (a few seconds):
    python large-prime-removal-certificate.py"""
from fractions import Fraction as F
from math import lcm


def block(i):
    return sum(F(1, d) for d in range(2 ** i, 2 ** (i + 1)))


H_BLOCK = [block(i) for i in range(11)]
LAM = H_BLOCK[10] - F(1, 2 ** 11)
C = F(11, 4) + F(17, 7)


def smallest_factor(limit):
    spf = list(range(limit + 1))
    for p in range(2, int(limit ** 0.5) + 1):
        if spf[p] == p:
            for u in range(p * p, limit + 1, p):
                if spf[u] == u:
                    spf[u] = p
    return spf


def mertens(j=9, kmax=17, shift=160):
    q = 2 ** j
    spf = smallest_factor(2 ** (kmax + 1))
    low = high = 0
    ok, extremes = True, []
    for k in range(1, kmax + 1):
        for p in range(2 ** k, 2 ** (k + 1)):
            if spf[p] == p:
                m = (p ** q - 1).bit_length()
                low += m * ((1 << shift) // p)
                high += m * (-((-1 << shift) // p))
        if k >= 2:
            ok = ok and 4 * low > q * (4 * k - 11) << shift and 7 * high < (7 * (q + 1) * k + 17 * q) << shift
            extremes.append((F(low, q << shift) - k, F(high, q << shift) - k))
    print("Part 1: K - 11/4 < beta_K < (1 + 1/%d) K + 17/7 for 2 <= K <= %d: %s" % (q, kmax, ok))
    print("  beta_K - K lies between %.4f and %.4f" % (min(e[0] for e in extremes), max(e[1] for e in extremes)))
    return ok


def inner(m, k):
    """I(k) = sum over d = 1 .. M-1-k of min(d, k)."""
    return sum(min(d, k) for d in range(1, m - k))


def xi0(r, big_r):
    return (2 * LAM * r * r - 2 * r * big_r + F(3, 4) * big_r * big_r + (1 + LAM) * r - F(7, 4) * big_r
            - F(1, 4) - F((2 * r + 1) * (r - big_r), big_r + 1))


def psi(r, big_r):
    return F(big_r * (4 * r - 3 * big_r - 1), 2 * (big_r + 1))


def closed(j, r, big_r):
    hj = H_BLOCK[j]
    gj = sum(H_BLOCK[i] - hj for i in range(j))
    return hj * r * (2 * r + 1) + 2 * gj * r - LAM * (xi0(r, big_r) - psi(r, big_r) * (C + F(big_r - 1, 2 ** j)))


def chain(depth, j, r):
    q, big_r, m = 2 ** j, depth + 1, 2 * r
    assert big_r <= r and 2 * r <= 3 * big_r + 2
    x, top = 2 ** (depth + 1) - 1, 2 ** m - 1
    spf = smallest_factor(top)
    den = lcm(*range(1, top + 1))
    weight = {p: (p ** q - 1).bit_length() for p in range(2, x + 1) if spf[p] == p}
    value, smooth = [0] * (top + 1), [False] * (top + 1)
    smooth[1] = True
    hist = [0] * (q * m)
    hist[0] = den
    harmonic, smooth_sum, at = [0] * (m + 1), [0] * (m + 1), 1   # prefix sums at 2^t - 1
    prime_block = [0] * m
    run_h = run_s = den
    for d in range(2, top + 1):
        if d == 2 ** at:
            harmonic[at], smooth_sum[at] = run_h, run_s
            at += 1
        p, inv = spf[d], den // d
        run_h += inv
        if p == d and d > x:
            prime_block[d.bit_length() - 1] += inv
        if p <= x and smooth[d // p]:
            smooth[d] = True
            value[d] = value[d // p] + weight[p]
            run_s += inv
            if value[d] < q * m:
                hist[value[d]] += inv
    harmonic[m], smooth_sum[m] = run_h, run_s
    total = partial = 0
    for t in range(q * m):
        partial += hist[t]
        total += partial
    p_s, mu = F(1), F(0)
    for p, mp in weight.items():
        p_s *= F(p, p - 1)
        mu += F(mp, q * (p - 1))
    all_h = F(sum(harmonic[1:]), den)
    steps = [p_s * (m - mu), F(total, q * den), F(sum(smooth_sum[1:]), den)]
    ks = range(big_r, m - 1)
    steps.append(all_h - sum(F(prime_block[k], den) * F(sum(harmonic[min(t - k, k)] for t in range(k + 1, m)), den)
                             for k in ks))
    steps.append(all_h - LAM * sum(F(prime_block[k], den) * inner(m, k) for k in ks))
    xi = sum(F(inner(m, k), k + 1) for k in ks)
    assert psi(r, big_r) == F(inner(m, big_r), big_r + 1) and xi > xi0(r, big_r)
    steps.append(all_h - LAM * (xi - psi(r, big_r) * (C + F(depth, q))))
    steps.append(closed(j, r, big_r))
    ok = all(a <= b for a, b in zip(steps, steps[1:]))
    print("  L = %d, q = %d, M = %d: %s  %s" % (depth, q, m, " <= ".join("%.3f" % s for s in steps), ok))
    return ok, min((float(b / a), n) for n, (a, b) in enumerate(zip(steps, steps[1:])))


def constants(j=9, a=F(63, 50), b0=F(39, 4), b=F(12), first=16):
    q = 2 ** j
    def length(big_r):
        """2r - mubar for r = R + ceil(R/4); linear in s on each residue class."""
        r = big_r + -(-big_r // 4)
        assert big_r <= r and 2 * r <= 3 * big_r + 2
        return r, 2 * r - (1 + F(1, q)) * (big_r - 1) - F(9, 2) - F(3, 8 * q)

    def excess(big_r):
        r, den = length(big_r)
        return (big_r + 1) * (closed(j, r, big_r) - (a * (big_r - 1) + b0) * den)

    ok = True
    worst = None
    for start in range(first, first + 4):
        e = [excess(start + 4 * n) for n in range(5)]
        d1 = [y - x for x, y in zip(e, e[1:])]
        d2 = [y - x for x, y in zip(d1, d1[1:])]
        d3 = [y - x for x, y in zip(d2, d2[1:])]
        den0, den1 = length(start)[1], length(start + 4)[1]
        ok = ok and d3[0] == d3[1] and e[0] <= 0 and d1[0] <= 0 and d2[0] <= 0 and d3[0] <= 0
        ok = ok and 0 < den0 < den1
        slack = -e[0] / ((start + 1) * den0)
        worst = min(worst, (slack, start)) if worst else (slack, start)
    print("Part 3: U_0 <= (a (R-1) + b0)(2r - mubar) for all R >= %d with a = %s, b0 = %s: %s" % (first, a, b0, ok))
    print("  smallest slack in b0 at the four starting values: %.4f at R = %d" % (float(worst[0]), worst[1]))
    depth0 = first - 1
    tail = (b - b0 - a) * depth0 >= b
    spf = smallest_factor(2 ** depth0)
    product, direct, margin = F(1), True, None
    for depth in range(1, depth0):
        for p in range(2 ** depth, 2 ** (depth + 1)):
            if spf[p] == p:
                product *= F(p, p - 1)
        if depth >= 2:
            gap = a * depth + b - product * F(depth, depth - 1)
            direct = direct and gap > 0
            margin = min(margin, (gap, depth)) if margin else (gap, depth)
    print("  (a L + b0) L/(L-1) <= a L + %s for L >= %d: %s" % (b, depth0, tail))
    print("  direct products for 2 <= L <= %d below a L + %s: %s, smallest margin %.4f at L = %d"
          % (depth0 - 1, b, direct, float(margin[0]), margin[1]))
    return ok and tail and direct


if __name__ == "__main__":
    first = mertens()
    print("Part 2: the seven quantities of the chain, left to right")
    runs = [chain(*args) for args in ((3, 2, 4), (3, 2, 5), (3, 3, 6), (4, 2, 5), (4, 3, 7), (5, 2, 6), (5, 3, 8))]
    second = all(ok for ok, _ in runs)
    ratio, where = min(tight for _, tight in runs)
    print("  smallest ratio between neighbours: %.5f at step %d" % (ratio, where + 1))
    third = constants()
    print("RESULT:", "as stated" if first and second and third else "NOT as stated")
