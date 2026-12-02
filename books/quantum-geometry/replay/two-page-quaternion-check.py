"""Certify when two conjugate square pages attain the pinned round radius in Appendix E.8.1.15.7."""

from fractions import Fraction as F
from math import isqrt

class Interval:
    """Closed rational bounds for the algebraic root and its square roots."""

    def __init__(self, lo, hi=None):
        self.lo, self.hi = F(lo), F(lo if hi is None else hi)
        assert self.lo <= self.hi

    @staticmethod
    def of(x):
        return x if isinstance(x, Interval) else Interval(x)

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
        return Interval(min(products), max(products))

    __rmul__ = __mul__

    def __truediv__(self, other):
        other = self.of(other)
        assert other.lo > 0
        return self * Interval(1/other.hi, 1/other.lo)

    def __rtruediv__(self, other):
        return self.of(other)/self

    def square(self):
        if self.lo >= 0:
            return Interval(self.lo**2, self.hi**2)
        if self.hi <= 0:
            return (-self).square()
        return Interval(0, max(self.lo**2, self.hi**2))

    def sqrt(self):
        assert self.lo >= 0
        scale = 10**16
        def floor_scaled(q):
            return isqrt(q.numerator * scale**2 // q.denominator)
        return Interval(F(floor_scaled(self.lo), scale),
                        F(floor_scaled(self.hi) + 1, scale))

def above(x, lower=0):
    assert Interval.of(x).lo > lower

def check_range(k, h):
    """Verify the two endpoint quadratics over a cell of cosine and root values."""
    rho = (1-k)/2
    c, b = k.sqrt(), rho.sqrt()
    xlo, xhi = F(381, 500), F(21, 25)
    u = 2*h.square()-1
    j = (1-h.square()).sqrt()
    s = 2*h*j
    d = rho+k-u.square()
    vstar = 2*(b*h-c*j)

    def defining_function(x):
        x = Interval(x)
        return 2*x.square()-1-c*x-b*(1-x.square()).sqrt()

    above(-defining_function(h.lo))
    above(defining_function(h.hi))
    above(h.square()-xlo)
    above(xhi-h.square())
    above(vstar)
    above(d)

    def tangent(v):
        A = (1/u+s/v)/(1+s/v)
        B = 2*rho/(u*(1+s/v))
        above(2+rho/k-2*A.square())
        return A, B

    A, B = tangent(F(4, 5))
    def D(x):
        return rho+k*x-u.square()

    def p(x):
        v = F(4, 5)
        return u.square()-(s*v)/(2*(1+s/v))-A*(rho+k*x)+B*x

    above(D(xlo))
    above(p(xlo))
    above(B-A*k)
    above(4*rho.square()*xhi*(1-xhi)-2*D(xhi).square())
    for x in (xlo, xhi):
        T = (D(x)-p(x))/(1+A)
        above(4*rho.square()*x*(1-x)-(rho/k)*T.square()-(D(x)+T).square())

    A, B = tangent(vstar)
    q = B-A*k
    above(q-k)
    lam = (q-k)/(1+A)
    delta_max = 1-xhi
    above(q+A*lam)
    above(d-(q+A*lam)*delta_max)
    common = 4*rho.square()-4*d*(q-k)
    for delta in (0, delta_max):
        above(common + (2*(q.square()-k.square())-4*rho.square())*delta)
        above(common + ((q+A*lam).square()-(k-lam).square()
                        -(rho/k)*lam.square()-4*rho.square())*delta)

def estimate_root(c, b):
    """A floating estimate proposes endpoints, which check_range proves enclose h."""
    from math import sqrt
    lo, hi = 0.86, 0.90
    for _ in range(40):
        x = (lo+hi)/2
        if 2*x*x-1 < c*x+b*sqrt(1-x*x):
            lo = x
        else:
            hi = x
    return (lo+hi)/2

a = F(546, 625)
k0 = 4*a**3-3*a
h0 = Interval(F(87297987, 10**8), F(87297989, 10**8))
check_range(Interval(k0), h0)
j = (1-h0.square()).sqrt()
above(F(2439, 5000)-j)
above(2*(a-h0)/(F(2439, 5000)*(F(11, 7)-k0)), F(1, 600))

def certify_sector():
    n = 256
    top = F(49, 1000)
    step = (top-k0)/n
    for i in range(n):
        k = Interval(k0+i*step, k0+(i+1)*step)
        c, b = k.sqrt(), ((1-k)/2).sqrt()
        scale = 10**8
        lo = int(scale*estimate_root(float(c.lo), float(b.lo)))-1
        hi = int(scale*estimate_root(float(c.hi), float(b.hi)))+2
        check_range(k, Interval(F(lo, scale), F(hi, scale)))

# Section E.8.1.15.2 locates the switch by the unique zero of this polynomial.
def crossover(x):
    return 4*x**6 - 44*x**5 - 23*x**4 + 44*x**3 + 14*x**2 - 8*x + 1

left, right = F(87401, 100000), F(87402, 100000)
assert crossover(left) > 0 > crossover(right)
assert k0 < 4*left**3-3*left < 4*right**3-3*right < F(49, 1000)
certify_sector()
print("Two square pages attain the pinned radius from the crossover to 3 acos(546/625).")
