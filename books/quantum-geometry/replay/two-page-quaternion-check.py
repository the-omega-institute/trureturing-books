"""Interval certificate for the two conjugate squares of Appendix E.8.1.15.7."""

from fractions import Fraction
from functools import lru_cache
from math import factorial, isqrt

SCALE = 10**14
K_MIN = Fraction(21, 500)
K_MAX = Fraction(49, 1000)


class Interval:
    """Closed interval with integer endpoints in units of 1/SCALE."""

    def __init__(self, lo, hi):
        assert lo <= hi
        self.lo = lo
        self.hi = hi

    @classmethod
    def rational(cls, lo, hi=None):
        a, b = Fraction(lo), Fraction(lo if hi is None else hi)
        return cls(a.numerator * SCALE // a.denominator,
                   -(-b.numerator * SCALE // b.denominator))

    @classmethod
    def of(cls, x):
        return x if isinstance(x, cls) else cls.rational(x)

    def __add__(self, other):
        other = self.of(other)
        return Interval(self.lo + other.lo, self.hi + other.hi)

    __radd__ = __add__

    def __neg__(self):
        return Interval(-self.hi, -self.lo)

    def __sub__(self, other):
        return self + (-self.of(other))

    def __rsub__(self, other):
        return self.of(other) + (-self)

    def __mul__(self, other):
        other = self.of(other)
        products = [a*b for a in (self.lo, self.hi) for b in (other.lo, other.hi)]
        return Interval(min(products)//SCALE, -(-max(products)//SCALE))

    __rmul__ = __mul__

    def __truediv__(self, other):
        other = self.of(other)
        assert other.lo > 0
        return self * Interval(SCALE**2//other.hi, -(-SCALE**2//other.lo))

    def __rtruediv__(self, other):
        return self.of(other)/self

    def square(self):
        low = 0 if self.lo <= 0 <= self.hi else min(self.lo**2, self.hi**2)
        return Interval(low//SCALE, -(-max(self.lo**2, self.hi**2)//SCALE))

    def sqrt(self):
        # Only nonnegative arguments can occur in the real cap constraints.
        assert self.hi >= 0
        return Interval(isqrt(max(0, self.lo)*SCALE), isqrt(self.hi*SCALE)+1)


def estimate_root(c, b):
    """Propose a root bracket. Its two signs are checked in integer arithmetic."""
    lo, hi = 0.86, 0.90
    for _ in range(42):
        h = (lo+hi)/2
        if 2*h*h-1 < c*h + b*(1-h*h)**0.5:
            lo = h
        else:
            hi = h
    return (lo+hi)/2


class Square:
    def __init__(self, k):
        self.k = k
        self.rho = (1-k)/2
        self.b, self.c = self.rho.sqrt(), k.sqrt()
        lo = int(SCALE*estimate_root(self.c.lo/SCALE, self.b.lo/SCALE))-300
        hi = int(SCALE*estimate_root(self.c.hi/SCALE, self.b.hi/SCALE))+300
        self.h = Interval(lo, hi)

        def defining(h):
            return 2*h.square()-1-self.c*h-self.b*(1-h.square()).sqrt()

        assert defining(Interval(lo, lo)).hi < 0 < defining(Interval(hi, hi)).lo
        self.j = (1-self.h.square()).sqrt()
        self.u = 2*self.h.square()-1
        self.s = 2*self.h*self.j
        assert self.u.lo > SCALE//2

    def excludes_page(self, x, f, x_squared, y_squared, weight):
        """Exclude a fit using the two weighted centers on one page."""
        rho, k = self.rho, self.k
        gamma = x.sqrt()
        skew = 2*self.b*self.c*gamma*f
        mean = rho+k*x-skew
        a = weight.square()*x_squared
        d = mean+a*(1-mean)-self.u.square()
        spread = 2*rho*gamma*(1-a)
        if (d-spread*y_squared.sqrt()).hi < 0:
            return True
        product_squared = d.square()-spread.square()*y_squared
        if product_squared.hi < 0:
            return True
        product = product_squared.sqrt()
        sum_squared = 2*(d+product)
        if sum_squared.hi < 0:
            return True
        dot = (mean-2*rho*x-4*weight*self.b*self.c*gamma*x_squared
               - a*(k-rho+(2*rho-k)*x+skew))
        return (product+self.s*sum_squared.sqrt()-self.u.square()+dot/self.u).hi < 0

    def check_near_pinned(self):
        """Check both endpoint quadratics for 19/20 <= x < 1."""
        rho, k, u, s = self.rho, self.k, self.u, self.s
        assert self.h.square().lo > 758*SCALE//1000
        v = 2*(self.b*self.h-self.c*self.j)
        assert v.lo > 0
        a = (1/u+s/v)/(1+s/v)
        b = 2*rho/(u*(1+s/v))
        assert (2+rho/k-2*a.square()).lo > 0
        d = rho+k-u.square()
        q = b-a*k
        lam = (q-k)/(1+a)
        assert lam.lo > 0
        assert (d-(q+a*lam)*Interval.rational(0, Fraction(1, 20))).lo > 0
        common = 4*rho.square()-4*d*(q-k)
        slope0 = 2*(q.square()-k.square())-4*rho.square()
        slope1 = (q+a*lam).square()-(k-lam).square()-(rho/k)*lam.square()-4*rho.square()
        for delta in (0, Fraction(1, 20)):
            assert (common+slope0*delta).lo > 0
            assert (common+slope1*delta).lo > 0


@lru_cache(maxsize=1024)
def square_for(lo, hi):
    return Square(Interval(lo, hi))


def certify_weighted_caps():
    weights = [Interval.rational(Fraction(i, 8)) for i in (4, 5, 0, 3, 6, 2)]
    unit = Interval.rational(0, 1)
    stack = [(Interval.rational(K_MIN, K_MAX),
              Interval.rational(Fraction(758, 1000), Fraction(19, 20)), unit, unit)]
    nodes, leaves = 0, 0
    while stack:
        box = stack.pop()
        k, x, t, w = box
        nodes += 1
        square = square_for(k.lo, k.hi)
        f = t*(1-x).sqrt()
        remaining = (1-x)*(1-t.square())
        x_squared, y_squared = remaining*w, remaining*(1-w)
        if x.hi < square.h.square().lo or any(
            square.excludes_page(x, f, x_squared, y_squared, weight)
            or square.excludes_page(x, -f, y_squared, x_squared, weight)
            for weight in weights
        ):
            leaves += 1
            continue
        # Split the widest scaled coordinate. Both children include the midpoint.
        widths = [(z.hi-z.lo)*scale for z, scale in zip(box, (25, 5, 1, 1))]
        i = widths.index(max(widths))
        z = box[i]
        mid = (z.lo+z.hi)//2
        assert z.lo < mid < z.hi
        for half in (Interval(z.lo, mid), Interval(mid, z.hi)):
            stack.append(box[:i]+(half,)+box[i+1:])
    assert nodes == 2*leaves-1
    return nodes


def cosine_partial(angle, terms):
    return sum((-1)**j * angle**(2*j) / factorial(2*j) for j in range(terms+1))


def crossover(x):
    return 4*x**6-44*x**5-23*x**4+44*x**3+14*x**2-8*x+1


def main():
    left, right = Fraction(87401, 100000), Fraction(87402, 100000)
    assert crossover(left) > 0 > crossover(right)
    assert K_MIN < 4*left**3-3*left < 4*right**3-3*right < K_MAX

    # The alternating cosine sums give rigorous angle bounds at k=21/500.
    endpoint = Square(Interval.rational(K_MIN))
    assert cosine_partial(Fraction(1026007, 10**6), 7) > Fraction(endpoint.u.hi, SCALE)
    assert cosine_partial(Fraction(1528784, 10**6), 8) < K_MIN
    assert Fraction(1026007, 1528784) > Fraction(67112, 100000)

    slabs = 1024
    for i in range(slabs):
        k = Interval.rational(K_MIN+(K_MAX-K_MIN)*i/slabs, K_MIN+(K_MAX-K_MIN)*(i+1)/slabs)
        Square(k).check_near_pinned()
    nodes = certify_weighted_caps()
    print(f"Certified {nodes} weighted-cap boxes and {slabs} near-pinned parameter slabs.")


if __name__ == "__main__":
    main()
