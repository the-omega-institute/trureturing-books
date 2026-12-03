"""Exact checks for the two-layer large-prime removal bound of Appendix C.13.4 and for its lower side.

Notation of the appendix: c(u) is the binary depth, h_i the harmonic sum of the block
[2^i, 2^(i+1)), q = 2^j, m_p the least m with p^q <= 2^m, w(p) = m_p/q, R = L+1, M = 2r,
lambda = h_10 - 2^(-11), C = 11/4 + 17/7 = 145/28, W_k the reciprocal sum of the primes in
[2^k, 2^(k+1)), and
    gamma(d) = alpha d - alpha_0 - (theta_2 d^2 + theta_1 d + theta_0)/R,
    alpha = lambda - h_j/q,  alpha_0 = g_j/q,  theta_2 = (1 + 1/q) h_j/2,
    theta_1 = (1 + 1/q)(h_j/2 + g_j) + C h_j,  theta_0 = C g_j.

Part 1 (two-sided dyadic estimate).  For q = 512 and 2 <= K <= 17 it checks
    K - 11/4 < beta_K < (1 + 1/q) K + 17/7,   beta_K = sum of w(p)/p over primes p < 2^(K+1),
with every 1/p rounded in the direction that makes the check harder.

Part 2 (the chain on actual primes).  For a few (L, j, r), with S the primes below 2^(L+1),
it evaluates as exact rationals
    P_S (M - mu) <= (1/q) sum_t T(t) <= sum_tau (H(2^(tau+1)-1) - N(tau))
                 <= sum_tau H - sum_k W_k sum_tau E(tau, k)
                 <= sum_tau H - sum_k W_k sum_tau (H(2^min(tau-k,k) - 1) + max(G(tau-k, k), 0))
                 <= sum_tau H - sum_k W_k (lambda I(k) + S(k))
                 <= sum_tau H - lambda (Xi - psi(R) e) - (Xi' - Phi(R) e)
                 <= h_j r (2r+1) + 2 g_j r - lambda (Xi_0 - psi(R) e) - (Xi'_0 - Phi(R) e),
where e = C + L/q, N(tau) is the reciprocal sum of the integers below 2^(tau+1) that are not
S-smooth, E(tau, k) the reciprocal sum of the e < 2^(tau-k) with all prime factors below 2^k,
G(n, k) the second-layer term (zero for n <= k), S(k) the sum of max(gamma(d), 0) over
1 <= d <= M-1-2k, Phi(k) = S(k)/(k+1), Xi' the sum of Phi(k) over R <= k < r, and Xi_0, Xi'_0
the closed lower bounds of Xi, Xi'.  It checks every inequality.  For these small L every
gamma(d) is negative, so a second run checks the second-layer bound where it is positive:
    G(n, k) > alpha (n-k) - alpha_0 - (theta_2 (n-k)^2 + theta_1 (n-k) + theta_0)/k
for q = 512 and 16 <= k < n <= 20, on the actual primes below 2^20 with directed rounding.

Part 3 (constants).  With j = 9, a = 5/4, b0 = 9 and r = ceil(3R/2) it checks, for R >= 16,
that gamma(d) > 0 for 1 <= d <= R, so that S(k) is the cubic Q(M-1-2k), and
    U_2(r, R) <= (a (R-1) + b0) (2r - mubar)   for every R >= 16,
where U_2 is the last line of Part 2 and mubar = (1 + 1/q)(R-1) + 9/2 + 3/(8q).  After
multiplication by R (R+1) (R+r+1) the difference is a polynomial of degree 5 in s on each
parity class R = 2s, 2s+1; its value and its first five differences at the first s are not
negative, and two more values confirm that the sixth difference vanishes.  It then checks
    (a L + b0) L/(L-1) <= a L + 11 for L >= 15,  and
    prod_{p < 2^(L+1)} p/(p-1) * L/(L-1) < a L + 11 for 2 <= L <= 14.

Part 4 (lower side).  With k = 3m, D = 8m, n_m the product of p^(a_p) over the primes p < 2^k,
where p^(a_p) < 2^D <= p^(a_p + 1), and Psi(D, k) the reciprocal sum of the integers below 2^D
with all prime factors below 2^k, it checks
    fewer than 2^(i+1)/i primes in [2^i, 2^(i+1)) for 2 <= i < 24,
    s_k <= 2^(k+1)/(k-3) for 6 <= k <= 200, where s_k is the sum of 2^(i+1)/i over 1 <= i < k,
    (8k/3) s_k <= 2^(k+3) for 9 <= k = 3m <= 200, and c(c(n_m)) <= 3m + 2 for m <= 4,
    sum of 1/k' over 3m <= k' < 8m  <=  1661/1680 + 5/(48m) for m <= 120,
and, on the actual primes with directed rounding, the chain
    sigma_1(n_m)/n_m >= Psi(8m, 3m) >= H(2^D - 1) - sum_k' W_k' H(2^(D-k') - 1)
                     >= lambda D - sum_k' W_k' ((D-k') h_j + g_j)   (m = 1, 2)
                     >  lambda D - (1 + 1/q) sum_k' F(k') - (C + (k-1)/q) F(k)   (m = 1, 2, 3),
where F(k') = ((D-k') h_j + g_j)/k', the sum of 1/k' is replaced by its chord bound, and the last
line equals A m - rest(m).  With j = 9 it then checks A >= 7/2, rest(3) <= 15/2 and the two
inequalities that turn 7m/2 - 15/2 into (7/6) L - 13.

Part 5 (lower side, one sum added back).  With k = 4s, D = 3k = 12s, K = (D-4)/2,
S(m) = H(2^m - 1), delta_k = C + (k-1)/q and delta* = C + K/q, the appendix proves
    Psi(D, k) >= S(D) - sum_{k'=k}^{D-1} W_k' S(D-k')
                      + sum_{k'=k}^{K} W_k' sum_{kappa=k'+1}^{D-k'-2} W_kappa S(D-k'-kappa-1)
              >  Lambda(s),
where Lambda(s) is the rational function obtained from the chord bound 30581/27720 + 1/(12s)
of the sum of 1/x over 4s <= x < 12s, and from the tangent lower bound of
    Delta = sum of (D+1-a-b)/(ab) over k < a < b <= D - a
on the cells is <= a < (i+1)s, is < b <= (i+1)s with midpoints (i + 1/2)s.  The run checks
    for s <= 12, in exact rationals: the chord bound, the tangent bound with every tangent
        value positive, J(k) <= (k-2)(k-1)/(2(k+2)), and the bound of the sum of B(k')/k',
    3k s_k <= 2^(k+3) for 12 <= k = 4s <= 200,
    the displayed expansion on the actual primes for five pairs (k, n) with n <= 3k + 3,
    for s = 1, 2 on the actual primes below 2^24: the single sum is below, and the double sum
        above, the closed forms that enter Lambda(s),
    s^4 (4s+1)(4s+2) (Lambda(s) - (6/5) 4s + 12), a polynomial of degree at most 7 in s, has a
        positive value and non-negative first seven differences at s = 3, and its eighth and
        ninth differences vanish,
and the two inequalities that turn (6/5) k - 12 into (6/5) L - 18.

Run with Python, no third-party package (about half a minute):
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


def second_layer(j):
    """The coefficients (alpha, alpha_0, theta_2, theta_1, theta_0) of gamma."""
    q, hj = 2 ** j, H_BLOCK[j]
    gj = sum(H_BLOCK[i] - hj for i in range(j))
    return LAM - hj / q, gj / q, (1 + F(1, q)) * hj / 2, (1 + F(1, q)) * (hj / 2 + gj) + C * hj, C * gj


def gamma(j, scale, d):
    al, al0, th2, th1, th0 = second_layer(j)
    return al * d - al0 - (th2 * d * d + th1 * d + th0) / scale


def cubic(j, big_r, top):
    """Q(D) = sum of gamma(d) over 1 <= d <= D."""
    al, al0, th2, th1, th0 = second_layer(j)
    pairs, squares = F(top * (top + 1), 2), F(top * (top + 1) * (2 * top + 1), 6)
    return al * pairs - al0 * top - (th2 * squares + th1 * pairs + th0 * top) / big_r


def xi2_0(j, r, big_r):
    """Xi'_0 = 2/(R+r+1) times the sum of Q(2i+1) over 0 <= i < m, m = r - R."""
    al, al0, th2, th1, th0 = second_layer(j)
    m = r - big_r
    pairs, squares = F(m * (m + 1) * (4 * m - 1), 6), F(m * (m + 1) * (4 * m * m - 1), 6)
    return 2 * (al * pairs - al0 * m * m - (th2 * squares + th1 * pairs + th0 * m * m) / big_r) / (big_r + r + 1)


def closed(j, r, big_r, phi):
    """U_2(r, R) with a given value of Phi(R)."""
    hj = H_BLOCK[j]
    gj = sum(H_BLOCK[i] - hj for i in range(j))
    e = C + F(big_r - 1, 2 ** j)
    return (hj * r * (2 * r + 1) + 2 * gj * r - LAM * (xi0(r, big_r) - psi(r, big_r) * e)
            - (xi2_0(j, r, big_r) - phi * e))


def chain(depth, j, r):
    q, big_r, m = 2 ** j, depth + 1, 2 * r
    assert big_r <= r and 2 * r <= 3 * big_r + 2
    x, top = 2 ** (depth + 1) - 1, 2 ** m - 1
    spf = smallest_factor(top)
    den = lcm(*range(1, top + 1))
    weight = {p: (p ** q - 1).bit_length() for p in range(2, x + 1) if spf[p] == p}
    value, smooth, largest = [0] * (top + 1), [False] * (top + 1), [1] * (top + 1)
    smooth[1] = True
    hist = [0] * (q * m)
    hist[0] = den
    harmonic, smooth_sum, at = [0] * (m + 1), [0] * (m + 1), 1   # prefix sums at 2^t - 1
    prime_block = [0] * m
    by_size = [[0] * (m + 1) for _ in range(m)]   # by_size[g][b]: 2^g <= e < 2^(g+1), largest prime factor of b bits
    by_size[0][1] = den
    run_h = run_s = den
    for d in range(2, top + 1):
        if d == 2 ** at:
            harmonic[at], smooth_sum[at] = run_h, run_s
            at += 1
        p, inv = spf[d], den // d
        run_h += inv
        largest[d] = max(p, largest[d // p])
        by_size[d.bit_length() - 1][largest[d].bit_length()] += inv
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
    w = [F(v, den) for v in prime_block]
    hsum = [F(v, den) for v in harmonic]                 # hsum[g] = H(2^g - 1)
    ks = range(big_r, m - 1)

    def rough_free(n, k):                                # E(tau, k) with n = tau - k
        return F(sum(by_size[g][b] for g in range(n) for b in range(1, k + 1)), den)

    def gain(n, k):                                      # G(n, k)
        if n <= k:
            return F(0)
        return hsum[n] - hsum[k] - sum(w[kk] * hsum[n - kk] for kk in range(k, n))

    def s_of(k):                                         # S(k)
        return sum(max(gamma(j, big_r, d), F(0)) for d in range(1, m - 2 * k))

    steps = [p_s * (m - mu), F(total, q * den), F(sum(smooth_sum[1:]), den)]
    steps.append(all_h - sum(w[k] * rough_free(t - k, k) for k in ks for t in range(k + 1, m)))
    steps.append(all_h - sum(w[k] * (hsum[min(t - k, k)] + max(gain(t - k, k), F(0)))
                             for k in ks for t in range(k + 1, m)))
    steps.append(all_h - sum(w[k] * (LAM * inner(m, k) + s_of(k)) for k in ks))
    xi = sum(F(inner(m, k), k + 1) for k in ks)
    xi2 = sum(s_of(k) / (k + 1) for k in range(big_r, r))
    phi = s_of(big_r) / (big_r + 1)
    e = C + F(depth, q)
    assert psi(r, big_r) == F(inner(m, big_r), big_r + 1) and xi > xi0(r, big_r) and xi2 >= xi2_0(j, r, big_r)
    steps.append(all_h - LAM * (xi - psi(r, big_r) * e) - (xi2 - phi * e))
    steps.append(closed(j, r, big_r, phi))
    ok = all(a <= b for a, b in zip(steps, steps[1:]))
    print("  L = %d, q = %d, M = %d: %s  %s" % (depth, q, m, " <= ".join("%.3f" % s for s in steps), ok))
    return ok, min((float(b / a), n) for n, (a, b) in enumerate(zip(steps, steps[1:])))


def second_layer_on_primes(j=9, first=16, last=20, shift=96):
    """G(n, k) > gamma with R replaced by k, for first <= k < n <= last, rounding against the claim."""
    top = 2 ** last
    sieve = bytearray([1]) * top
    sieve[0:2] = b"\x00\x00"
    for p in range(2, int(top ** 0.5) + 1):
        if sieve[p]:
            sieve[p * p::p] = bytearray(len(sieve[p * p::p]))
    one = 1 << shift
    low, high, w_high = [0] * last, [0] * last, [0] * last   # block sums of 1/d below and above; W_k above
    for i in range(last):
        for d in range(2 ** i, 2 ** (i + 1)):
            floor = one // d
            low[i] += floor
            high[i] += floor + 1
            if sieve[d]:
                w_high[i] += floor + 1
    ok, least = True, None
    for k in range(first, last):
        for n in range(k + 1, last + 1):
            removed = sum(w_high[kk] * sum(high[:n - kk]) for kk in range(k, n))
            g_low = F(sum(low[k:n]), one) - F(removed, one * one)
            gap = g_low - gamma(j, k, n - k)
            ok = ok and gap > 0
            least = min(least, (gap, k, n)) if least else (gap, k, n)
    print("  second layer on the primes below 2^%d: G(n, k) above its lower bound for %d <= k < n <= %d: %s"
          % (last, first, last, ok))
    print("  smallest gap %.4f at k = %d, n = %d; lower bound there %.4f"
          % (float(least[0]), least[1], least[2], float(gamma(j, least[1], least[2] - least[1]))))
    return ok


def constants(j=9, a=F(5, 4), b0=F(9), b=F(11), first=16):
    q = 2 ** j
    al, al0, th2, _, _ = second_layer(j)

    def length(big_r):
        """2r - mubar for r = ceil(3R/2); linear in s on each parity class."""
        r = -(-3 * big_r // 2)
        assert big_r <= r and 2 * r <= 3 * big_r + 2 and 2 * (r - big_r) - 1 <= big_r
        return r, 2 * r - (1 + F(1, q)) * (big_r - 1) - F(9, 2) - F(3, 8 * q)

    def excess(big_r):
        r, den = length(big_r)
        phi = cubic(j, big_r, 2 * (r - big_r) - 1) / (big_r + 1)
        return big_r * (big_r + 1) * (big_r + r + 1) * ((a * (big_r - 1) + b0) * den - closed(j, r, big_r, phi))

    # gamma is concave in d; R gamma(1) and gamma(R) increase with R because alpha > alpha_0, theta_2
    sign = al > al0 and al > th2 and gamma(j, first, 1) > 0 and gamma(j, first, first) > 0
    ok, worst = True, None
    for start in (first, first + 1):
        diffs = [[excess(start + 2 * n) for n in range(8)]]
        for _ in range(7):
            diffs.append([y - x for x, y in zip(diffs[-1], diffs[-1][1:])])
        ok = ok and all(row[0] >= 0 for row in diffs[:6]) and diffs[6] == [0, 0] and diffs[7] == [0]
        (r, den0), den1 = length(start), length(start + 2)[1]
        ok = ok and 0 < den0 < den1
        slack = diffs[0][0] / (start * (start + 1) * (start + r + 1) * den0)
        worst = min(worst, (slack, start)) if worst else (slack, start)
    print("Part 3: gamma(d) > 0 for 1 <= d <= R and all R >= %d: %s" % (first, sign))
    print("  U_2 <= (a (R-1) + b0)(2r - mubar) for all R >= %d with a = %s, b0 = %s: %s" % (first, a, b0, ok))
    print("  smallest slack in b0 at the two starting values: %.4f at R = %d" % (float(worst[0]), worst[1]))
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
    return sign and ok and tail and direct


def lower_side(j=9, a=F(7, 6), b=F(13), first=3, shift=96):
    """Part 4: k = 3m, D = 8m, n_m the product of p^(a_p) over p < 2^k with p^(a_p) < 2^D <= p^(a_p + 1)."""
    q, hj = 2 ** j, H_BLOCK[j]
    gj = sum(H_BLOCK[i] - hj for i in range(j))
    chord = sum(F(i + 1, i) - F(i, i + 1) for i in range(3, 8)) / 2
    lead = 8 * LAM - (1 + F(1, q)) * (8 * chord - 5) * hj - 5 * hj / q

    def rest(m):
        return ((1 + F(1, q)) * (F(5, 6) * hj + chord * gj + F(5, 48 * m) * gj)
                + (C - F(1, q)) * (F(5, 3) * hj + gj / (3 * m)) + gj / q)

    def weight(k, n, kk):
        return F((n - kk) * hj + gj, kk)                 # F(k') of the appendix

    def before(m):
        """lambda D - (1 + 1/q) sum F - (C + (k-1)/q) F(k), with the chord bound for the harmonic sum."""
        k, n = 3 * m, 8 * m
        total = (n * hj + gj) * (chord + F(5, 48 * m)) - (n - k) * hj
        return LAM * n - (1 + F(1, q)) * total - (C + F(k - 1, q)) * weight(k, n, k)

    # sizes: prime counts per block, s_k = sum of 2^(i+1)/i, and c(c(n_m))
    top = 24
    sieve = bytearray([1]) * 2 ** top
    sieve[0:2] = b"\x00\x00"
    for p in range(2, 2 ** (top // 2) + 1):
        if sieve[p]:
            sieve[p * p::p] = bytearray(len(sieve[p * p::p]))
    count = [sum(sieve[2 ** i:2 ** (i + 1)]) for i in range(top)]
    counts = count[1] == 2 and all(count[i] * i < 2 ** (i + 1) for i in range(2, top))
    s, sizes = F(0), True
    for k in range(2, 201):
        s += F(2 ** k, k - 1)                             # s is now s_k
        if k >= 6:
            sizes = sizes and s * (k - 3) <= 2 ** (k + 1)
        if k >= 9 and k % 3 == 0:
            sizes = sizes and F(8 * k, 3) * s <= 2 ** (k + 3)
    depths = []
    for m in range(1, 5):
        k, n, number = 3 * m, 8 * m, 1
        for p in range(2, 2 ** k):
            if sieve[p]:
                power = p
                while power * p < 2 ** n:
                    power *= p
                number *= power
        depths.append(((number.bit_length() - 1).bit_length() - 1, k + 2))
    sizes = sizes and all(deep <= cap for deep, cap in depths)
    print("Part 4: fewer than 2^(i+1)/i primes in [2^i, 2^(i+1)) for 2 <= i < %d: %s" % (top, counts))
    print("  s_k <= 2^(k+1)/(k-3) for 6 <= k <= 200, (8k/3) s_k <= 2^(k+3) for 9 <= k = 3m <= 200,")
    print("  and c(c(n_m)) = %s <= 3m + 2 for m = 1..4: %s" % (", ".join(str(deep) for deep, _ in depths), sizes))

    # chord bound for the harmonic sum over [3m, 8m)
    harmonic = all(sum(F(1, x) for x in range(3 * m, 8 * m)) <= chord + F(5, 48 * m) for m in range(1, 121))
    print("  sum of 1/k' over 3m <= k' < 8m at most %s + 5/(48m) for m <= 120: %s" % (chord, harmonic))

    # the chain on actual primes, rounding against each claim
    one = 1 << shift
    w_low, w_high = [0] * top, [0] * top
    for i in range(1, top):
        for p in range(2 ** i, 2 ** (i + 1)):
            if sieve[p]:
                w_low[i] += one // p
                w_high[i] += one // p + 1
    spf = smallest_factor(2 ** 16)
    largest = [1] * 2 ** 16
    chain_ok = True
    for m in (1, 2, 3):
        k, n = 3 * m, 8 * m
        removed_high = sum(F(w_high[kk], one) * weight(k, n, kk) * kk for kk in range(k, n))
        abel = LAM * n - removed_high                     # lambda D - sum W_k' ((D-k') h_j + g_j), from below
        steps = [abel, before(m), lead * m - rest(m)]
        chain_ok = chain_ok and steps[0] > steps[1] == steps[2]
        text = "%.4f > %.4f" % (steps[0], steps[1])
        if m <= 2:
            psi_low = psi_high = 0
            h_low, h_high = [0] * (n + 1), [0] * (n + 1)  # H(2^g - 1) from below and above
            for d in range(1, 2 ** n):
                if d > 1:
                    largest[d] = max(spf[d], largest[d // spf[d]])
                g = d.bit_length()
                h_low[g] += one // d
                h_high[g] += one // d + 1
                if largest[d] < 2 ** k:
                    psi_low += one // d
                    psi_high += one // d + 1
            for g in range(1, n + 1):
                h_low[g] += h_low[g - 1]
                h_high[g] += h_high[g - 1]
            layer_high = F(h_high[n], one) - sum(F(w_low[kk] * h_low[n - kk], one * one) for kk in range(k, n))
            layer_low = F(h_low[n], one) - sum(F(w_high[kk] * h_high[n - kk], one * one) for kk in range(k, n))
            ratio, number = F(1), 1
            for p in range(2, 2 ** k):
                if sieve[p]:
                    power = p
                    while power * p < 2 ** n:
                        power *= p
                    ratio *= F(power * p - 1, power * (p - 1))
            chain_ok = chain_ok and ratio * one >= psi_high and F(psi_low, one) >= layer_high and layer_low >= abel
            text = "%.4f >= %.4f >= %.4f >= %s" % (ratio, psi_low / one, layer_high, text)
        print("  m = %d: %s" % (m, text))
    print("  sigma_1(n_m)/n_m >= Psi(8m, 3m) >= one layer >= Abel step > chord form = closed form: %s" % chain_ok)

    # constants
    final = (lead >= 3 * a and rest(first) <= F(15, 2) and F(15, 2) + 4 * a <= b
             and a * 12 - b <= 1 and 3 * first + 2 <= 13)
    print("  leading coefficient per m: %.5f >= %s; rest(%d) = %.4f <= 15/2; so sigma_1(n_m)/n_m > 7m/2 - 15/2 for m >= %d"
          % (lead, 3 * a, first, rest(first), first))
    print("  (7/6)(L-4) - 15/2 >= %s L - %s, and %s L - %s <= 1 for L <= 12: %s" % (a, b, a, b, final))
    return counts and sizes and harmonic and chain_ok and final


def two_sums(j=9, a=F(6, 5), c0=F(12), b=F(18), first=3, shift=96):
    """Part 5: k = 4s, D = 3k; one more sum is added back."""
    q, hj = 2 ** j, H_BLOCK[j]
    gj = sum(H_BLOCK[i] - hj for i in range(j))
    chord = sum(F(i + 1, i) - F(i, i + 1) for i in range(4, 12)) / 2

    def delta(k):
        return C + F(k - 1, q)

    def double_sum(k, n):
        """Delta = sum of (n+1-a-b)/(ab) over k < a < b <= n - a."""
        return sum(F(n + 1 - x - y, x * y) for x in range(k + 1, (n - 1) // 2 + 1) for y in range(x + 1, n - x + 1))

    def cells(s):
        """Tangent form of Delta: a in [is, (i+1)s), b in (is, (i+1)s], midpoints (i + 1/2)s."""
        k, n, total, valid = 4 * s, 12 * s, F(0), True
        for x in range(k + 1, (n - 1) // 2 + 1):
            cx = F((2 * (x // s) + 1) * s, 2)
            for y in range(x + 1, n - x + 1):
                cy = F((2 * ((y - 1) // s) + 1) * s, 2)
                tangent = (2 * cx - x) * (2 * cy - y) / (cx * cx * cy * cy)
                valid = valid and 2 * cx > x and 2 * cy > y and tangent * x * y <= 1
                total += (n + 1 - x - y) * tangent
        return total, valid

    def pieces(s):
        k, n = 4 * s, 12 * s
        top = (n - 3) // 2                                    # K_2
        star = C + F(top, q)
        j_up = F((k - 2) * (k - 1), 2 * (k + 2))
        b_sum_up = star * (hj * F(k * (k - 2), 4) + gj * F(k - 2, 2)) / (k * (k + 2))
        b_first = star * ((k - 2) * hj + gj) / (k + 2)
        return k, n, top, star, j_up, b_sum_up, b_first

    def closed(s, form):
        k, n, _, _, j_up, b_sum_up, b_first = pieces(s)
        single = ((1 + F(1, q)) * ((n * hj + gj) * (chord + F(1, 12 * s)) - (n - k) * hj)
                  + delta(k) * ((n - k) * hj + gj) / k)
        return (LAM * n - single + LAM * (form - delta(k) * j_up / (k + 1))
                - (1 + F(1, q)) * b_sum_up - delta(k) * b_first / k)

    # envelopes, exact, without primes
    envelopes = True
    for s in range(1, 13):
        k, n, top, star, j_up, b_sum_up, _ = pieces(s)
        form, valid = cells(s)
        j_first = sum(F(n - k - x, x) for x in range(k + 2, n - k))
        b_sum = sum(star * ((n - 2 * kk - 2) * hj + gj) / ((kk + 2) * kk) for kk in range(k, top + 1))
        envelopes = (envelopes and valid and form <= double_sum(k, n) and j_first <= j_up and b_sum <= b_sum_up
                     and sum(F(1, x) for x in range(k, n)) <= chord + F(1, 12 * s))
    print("Part 5: chord %s + 1/(12s), tangent cells, J(k) and the sum of B(k')/k' for s <= 12: %s" % (chord, envelopes))

    # sizes
    s_k, sizes = F(0), True
    for k in range(2, 201):
        s_k += F(2 ** k, k - 1)
        if k >= 12 and k % 4 == 0:
            sizes = sizes and 3 * k * s_k <= 2 ** (k + 3)
    print("  3k s_k <= 2^(k+3) for 12 <= k = 4s <= 200: %s" % sizes)

    # the expansion and the two summations by parts on actual primes
    top_bits = 24
    sieve = bytearray([1]) * 2 ** top_bits
    sieve[0:2] = b"\x00\x00"
    for p in range(2, 2 ** (top_bits // 2) + 1):
        if sieve[p]:
            sieve[p * p::p] = bytearray(len(sieve[p * p::p]))
    one = 1 << shift
    w_low, w_high = [0] * top_bits, [0] * top_bits
    for i in range(1, top_bits):
        for p in range(2 ** i, 2 ** (i + 1)):
            if sieve[p]:
                w_low[i] += one // p
                w_high[i] += one // p + 1
    wl = [F(v, one) for v in w_low]
    wh = [F(v, one) for v in w_high]
    spf = smallest_factor(2 ** 15)
    largest = [1] * 2 ** 15
    h_low, h_high = [0] * 16, [0] * 16                    # H(2^g - 1) from below and above
    for d in range(1, 2 ** 15):
        if d > 1:
            largest[d] = max(spf[d], largest[d // spf[d]])
        g = d.bit_length()
        h_low[g] += one // d
        h_high[g] += one // d + 1
    for g in range(1, 16):
        h_low[g] += h_low[g - 1]
        h_high[g] += h_high[g - 1]
    expansion, shown = True, []
    for k, n in ((3, 9), (3, 12), (4, 12), (4, 15), (5, 15)):
        psi_low = sum(one // d for d in range(1, 2 ** n) if largest[d] < 2 ** k)
        x1_low = sum(wl[kk] * F(h_low[n - kk], one) for kk in range(k, n))
        x2_high = sum(wh[kk] * sum(wh[ka] * F(h_high[n - kk - ka - 1], one) for ka in range(kk + 1, n - kk - 1))
                      for kk in range(k, (n - 3) // 2 + 1))
        upper = F(h_high[n], one) - x1_low + x2_high
        expansion = expansion and F(psi_low, one) >= upper
        shown.append("%.4f >= %.4f" % (psi_low / one, upper))
    print("  Psi(n, k) >= S(n) - single sum + double sum for (k, n) = (3,9), (3,12), (4,12), (4,15), (5,15): %s" % expansion)
    print("    " + ", ".join(shown))
    parts_ok = True
    for s in (1, 2):
        k, n, top, star, j_up, b_sum_up, b_first = pieces(s)
        single_high = sum(wh[kk] * ((n - kk) * hj + gj) for kk in range(k, n))
        single_bound = ((1 + F(1, q)) * ((n * hj + gj) * (chord + F(1, 12 * s)) - (n - k) * hj)
                        + delta(k) * ((n - k) * hj + gj) / k)
        double_low = sum(wl[kk] * sum(wl[ka] * LAM * (n - kk - ka - 1) for ka in range(kk + 1, n - kk - 1))
                         for kk in range(k, top + 1))
        double_bound = (LAM * (cells(s)[0] - delta(k) * j_up / (k + 1))
                        - (1 + F(1, q)) * b_sum_up - delta(k) * b_first / k)
        parts_ok = parts_ok and single_high < single_bound and double_low > double_bound
        print("  s = %d: single sum %.4f < %.4f, double sum %.4f > %.4f" % (s, single_high, single_bound, double_low, double_bound))

    # the polynomial s^4 (4s+1)(4s+2) (LB(s) - a 4s + c0) has degree at most 7
    values = []
    for s in range(first, first + 10):
        values.append(s ** 4 * (4 * s + 1) * (4 * s + 2) * (closed(s, cells(s)[0]) - a * 4 * s + c0))
    diffs = [values]
    for _ in range(9):
        diffs.append([y - x for x, y in zip(diffs[-1], diffs[-1][1:])])
    positive = all(row[0] >= 0 for row in diffs[:8]) and diffs[0][0] > 0 and diffs[8] == [0, 0] and diffs[9] == [0]
    slope = (closed(400, cells(400)[0]) - closed(399, cells(399)[0])) / 4
    least = min(closed(s, cells(s)[0]) - a * 4 * s for s in range(first, first + 10))
    print("  Lambda(s) > %s (4s) - %s for every s >= %d: %s" % (a, c0, first, positive))
    print("    slope of Lambda per k near k = 1600: %.5f; least Lambda(s) - %s (4s) for %d <= s <= %d: %.4f"
          % (slope, a, first, first + 9, least))
    final = a * 5 + c0 <= b and a * 15 - b <= 1 and 4 * first + 2 <= 16
    print("  (6/5)(L-5) - %s >= %s L - %s, and %s L - %s <= 1 for L <= 15: %s" % (c0, a, b, a, b, final))
    return envelopes and sizes and expansion and parts_ok and positive and final


if __name__ == "__main__":
    first = mertens()
    print("Part 2: the eight quantities of the chain, left to right")
    runs = [chain(*args) for args in ((3, 2, 4), (3, 2, 5), (3, 3, 6), (4, 2, 5), (4, 3, 7), (5, 2, 6), (5, 3, 8))]
    second = all(ok for ok, _ in runs)
    ratio, where = min(tight for _, tight in runs)
    print("  smallest ratio between neighbours: %.5f at step %d" % (ratio, where + 1))
    second = second_layer_on_primes() and second
    third = constants()
    fourth = lower_side()
    fifth = two_sums()
    print("RESULT:", "as stated" if first and second and third and fourth and fifth else "NOT as stated")
