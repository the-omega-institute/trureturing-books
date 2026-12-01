"""Certify the exact round radius of the two-page square in Appendix E.8.1.15.7."""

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

a = F(546, 625)
k = 4*a**3 - 3*a
rho = (1-k)/2
c, b = Interval(k).sqrt(), Interval(rho).sqrt()
h = Interval(F(87297987, 10**8), F(87297989, 10**8))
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
above(u-c*h)
above(u.square()+(k+rho)*h.square()-rho)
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
above(4*rho**2*xhi*(1-xhi)-2*D(xhi).square(), F(6, 1000))
for x, threshold in ((xlo, F(8, 10**5)), (xhi, F(4, 1000))):
    T = (D(x)-p(x))/(1+A)
    above(4*rho**2*x*(1-x)-(rho/k)*T.square()-(D(x)+T).square(), threshold)

A, B = tangent(vstar)
q = B-A*k
above(q-k)
lam = (q-k)/(1+A)
delta_max = 1-xhi
above(q+A*lam)
above(d-(q+A*lam)*delta_max, F(19, 1000))
common = 4*rho**2-4*d*(q-k)
for delta in (0, delta_max):
    above(common + (2*(q.square()-k**2)-4*rho**2)*delta, F(4, 100))
    above(common + ((q+A*lam).square()-(k-lam).square()
                    -(rho/k)*lam.square()-4*rho**2)*delta, F(16, 1000))

# With e = pi/2 - asin(k), these rational comparisons give R/e > 2/3 + 1/600.
above(F(2439, 5000)-j)
above(2*(a-h)/(F(2439, 5000)*(F(11, 7)-k)), F(1, 600))
print("The endpoint quadratics pin the common edge. R/e exceeds 2/3 + 1/600.")
