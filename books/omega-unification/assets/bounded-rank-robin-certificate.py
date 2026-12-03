"""Decide the bounded-rank rational Robin sentence T_k(g, K) of Appendix C.13.4.

Sentence for one integer n:  y = sigma(n)/(g n),  y < K,  U(y) < K,  U(U(y)) <= n,
with U(y) = (K/(K-y))^K.  U is increasing, so a family of integers with sigma(n)/n <= H
and n >= N satisfies the sentence as soon as the pair (H, N) does.

Step 1 lists every violator whose exponents are non-increasing on the first primes
(compressed form).  Compression keeps the number of prime factors, does not increase n
and does not decrease sigma(n)/n, so a rank without compressed violators has no violator,
and otherwise every violator of that rank is at least the smallest compressed one.
Step 2 lists all violators of such a rank.  Every comparison is an Arb ball comparison;
only certain outcomes are used and an undecided leaf aborts the run.

Run with Python and python-flint 0.9.0:
    python bounded-rank-robin-certificate.py [g_num g_den K rank]
Defaults 177 100 1024 23.  The run also confirms the smallest violator above 5040 in
exact integer arithmetic and lists every violator up to it, whatever its number of
prime factors."""
import sys

from flint import arb, ctx, fmpz

ctx.prec = 192


def primes_up_to(limit):
    sieve = bytearray([1]) * (limit + 1)
    sieve[0] = sieve[1] = 0
    for i in range(2, int(limit**0.5) + 1):
        if sieve[i]:
            sieve[i * i :: i] = bytearray(len(sieve[i * i :: i]))
    return [i for i in range(limit + 1) if sieve[i]]


PRIMES = primes_up_to(3_000_000)


class Decider:
    def __init__(self, g_num, g_den, big_k):
        self.g = arb(g_num) / g_den
        self.k = big_k
        self._log = {}
        self._sup = {}
        self._pow = {}
        self.tests = 0

    def log(self, p):
        if p not in self._log:
            self._log[p] = arb(p).log()
        return self._log[p]

    def sup(self, p):
        """p/(p-1): strict upper bound of sigma(p^a)/p^a over all a."""
        if p not in self._sup:
            self._sup[p] = arb(p) / (p - 1)
        return self._sup[p]

    def ratio(self, p, a):
        """sigma(p^a)/p^a."""
        if (p, a) not in self._pow:
            self._pow[(p, a)] = arb(p ** (a + 1) - 1) / arb(p**a * (p - 1))
        return self._pow[(p, a)]

    def status(self, h, log_n):
        """+1: the pair certainly satisfies the sentence; -1: certainly not; 0: undecided."""
        self.tests += 1
        big_k = self.k
        y = h / self.g
        if y >= big_k:
            return -1
        if not y < big_k:
            return 0
        u = (arb(big_k) / (big_k - y)) ** big_k
        if u >= big_k:
            return -1
        if not u < big_k:
            return 0
        log_uu = big_k * (arb(big_k) / (big_k - u)).log()
        if log_uu < log_n:
            return 1
        if log_uu > log_n:
            return -1
        return 0

    def holds(self, h, log_n):
        return self.status(h, log_n) == 1

    def margin(self, h, log_n):
        """U(U(y))/n as a float, or None when U(y) >= K."""
        y = h / self.g
        u = (arb(self.k) / (self.k - y)) ** self.k
        if not u < self.k:
            return None
        return float((self.k * (arb(self.k) / (self.k - u)).log() - log_n).exp().mid())


def value(factors):
    n = 1
    for p, a in factors:
        n *= p**a
    return n


def compressed_violators(dec, rank, log_cap=None):
    """All violators 2^a1 3^a2 ... with a1 >= a2 >= ... >= 1 and at most `rank` primes."""
    found = []
    first = PRIMES[:rank]

    def completions_hold(j, h, log_n, b):
        # the node has j primes; completions append t more primes with exponents <= b
        for t in range(rank - j + 1):
            if t:
                p = first[j + t - 1]
                h = h * dec.ratio(p, b)
                log_n = log_n + dec.log(p)
            if log_cap is not None and log_n > log_cap:
                return True
            if not dec.holds(h, log_n):
                return False
        return True

    def descend(exps, h, log_n):
        j = len(exps)
        s = dec.status(h, log_n)
        if s == 0:
            raise RuntimeError("undecided compressed node %r" % (exps,))
        if s == -1:
            found.append(tuple(zip(first[:j], exps)))
        if j == rank:
            return
        p = first[j]
        for b in range(1, exps[-1] + 1):
            h2 = h * dec.ratio(p, b)
            log2 = log_n + b * dec.log(p)
            if log_cap is not None and log2 > log_cap:
                break
            if not completions_hold(j + 1, h2, log2, b):
                descend(exps + [b], h2, log2)

    a = 1
    while True:
        # family: exponent of 2 at least a, t further primes, any admissible exponents
        h = dec.sup(2)
        log_n = a * dec.log(2)
        tail_holds = True
        for t in range(rank):
            if t:
                h = h * dec.sup(first[t])
                log_n = log_n + dec.log(first[t])
            if log_cap is not None and log_n > log_cap:
                break
            if not dec.holds(h, log_n):
                tail_holds = False
                break
        if tail_holds:
            return found, a
        h1 = dec.ratio(2, a)
        if not completions_hold(1, h1, a * dec.log(2), a):
            descend([a], h1, a * dec.log(2))
        a += 1


def violators_of_rank(dec, m, log_floor, log_cap=None):
    """All violators with exactly m distinct primes, given that each of them has log n >= log_floor."""
    found = []

    def passes(h, log_n):
        return dec.holds(h, log_n) or dec.holds(h, log_floor)

    def descend(count, last, factors, h, log_n):
        if count == m:
            s = dec.status(h, log_n)
            if s == 0:
                raise RuntimeError("undecided integer %r" % (factors,))
            if s == -1:
                found.append(tuple(factors))
            return
        rest = m - count - 1
        qi = last + 1
        while True:
            q = PRIMES[qi]
            tail = PRIMES[qi + 1 : qi + 1 + rest]
            if len(tail) < rest:
                raise RuntimeError("prime table too short")
            h_tail = arb(1)
            log_tail = arb(0)
            for p in tail:
                h_tail *= dec.sup(p)
                log_tail += dec.log(p)
            h_all = h * dec.sup(q) * h_tail
            log_min = log_n + dec.log(q) + log_tail
            if (log_cap is not None and log_min > log_cap) or passes(h_all, log_min):
                return  # larger q only lowers h_all and raises log_min
            a = 1
            while True:
                log_a = log_n + a * dec.log(q) + log_tail
                if (log_cap is not None and log_a > log_cap) or passes(h_all, log_a):
                    break  # larger exponents only raise log_a
                if not passes(h * dec.ratio(q, a) * h_tail, log_a):
                    descend(count + 1, qi, factors + [(q, a)], h * dec.ratio(q, a), log_n + a * dec.log(q))
                a += 1
            qi += 1

    descend(0, -1, [], arb(1), arb(0))
    return found


def all_violators(dec, rank, cap=None):
    log_cap = None if cap is None else arb(cap).log() + arb("1e-40")
    compressed, _ = compressed_violators(dec, rank, log_cap)
    by_rank = {}
    for f in compressed:
        if cap is None or value(f) <= cap:
            by_rank.setdefault(len(f), []).append(value(f))
    out = []
    for m in sorted(by_rank):
        floor = arb(min(by_rank[m])).log() - arb("1e-40")
        for f in violators_of_rank(dec, m, floor, log_cap):
            if cap is None or value(f) <= cap:
                out.append(f)
    return by_rank, sorted(out, key=value)


def exact_violation(factors, g_num, g_den, big_k):
    """Exact integer test that n does not satisfy the sentence."""
    s_num = fmpz(1)
    s_den = fmpz(1)
    for p, a in factors:
        s_num *= p ** (a + 1) - 1
        s_den *= (p - 1) * p**a
    y_num = s_num * g_den  # y = y_num / y_den
    y_den = s_den * g_num
    if not y_num < big_k * y_den:
        return True
    d = (big_k * y_den - y_num) ** big_k  # U(y) = (K y_den)^K / d
    e = big_k * d - (big_k * y_den) ** big_k  # K - U(y) = e / d
    if not e > 0:
        return True
    return (big_k * d) ** big_k > fmpz(value(factors)) * e**big_k


def show(f):
    return " ".join("%d^%d" % (p, a) if a > 1 else str(p) for p, a in f)


def main(argv):
    g_num, g_den, big_k, rank = (int(x) for x in (argv + ["177", "100", "1024", "23"][len(argv) :])[:4])
    dec = Decider(g_num, g_den, big_k)
    print("g = %d/%d, K = %d, ranks 1..%d, %d-bit balls" % (g_num, g_den, big_k, rank, ctx.prec))

    by_rank, viol = all_violators(dec, rank)
    print("ranks with compressed violators:", {m: len(v) for m, v in sorted(by_rank.items())})
    small = [f for f in viol if value(f) <= 5040]
    large = [f for f in viol if value(f) > 5040]
    print("violators with n <= 5040: %d, largest %d" % (len(small), max(map(value, small), default=0)))
    print("violators with n > 5040: %d" % len(large))
    for f in large:
        h = arb(1)
        for p, a in f:
            h *= dec.ratio(p, a)
        n = value(f)
        print("  omega = %d  n = %d = %s  U(U(y))/n = %.5f" % (len(f), n, show(f), dec.margin(h, arb(n).log())))
    ranks_large = sorted({len(f) for f in large})
    top = (ranks_large[0] - 1) if ranks_large else rank
    print("T_k(%d/%d, %d) holds for every k <= %d" % (g_num, g_den, big_k, top))

    if large:
        n0 = value(large[0])
        print("exact integer check that n0 = %d violates: %s" % (n0, exact_violation(large[0], g_num, g_den, big_k)))
        m_max = 0
        prod = 1
        while prod * PRIMES[m_max] <= n0:
            prod *= PRIMES[m_max]
            m_max += 1
        _, below = all_violators(dec, m_max, cap=n0)
        mid = [value(f) for f in below if 5040 < value(f) < n0]
        print("integers below n0 have at most %d distinct primes" % m_max)
        print("violators with 5040 < n < %d, any rank: %d" % (n0, len(mid)))
        print("violators with n <= n0, any rank: %d (of which <= 5040: %d)" % (len(below), sum(value(f) <= 5040 for f in below)))
    print("ball tests:", dec.tests)


if __name__ == "__main__":
    main(sys.argv[1:])
