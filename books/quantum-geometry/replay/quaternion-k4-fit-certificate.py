"""Exact rational checks for the scalar inequalities in E.8.1.15."""

from fractions import Fraction as F
from functools import lru_cache
from math import factorial, isqrt

def atan_sum(x, n):
    return sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(n))

pi_low, pi_high = F(314159,100000), F(314160,100000)
assert pi_low < 16*atan_sum(F(1,5),8)-4*atan_sum(F(1,239),9)
assert 16*atan_sum(F(1,5),9)-4*atan_sum(F(1,239),8) < pi_high

def tay(x, n, offset):
    return sum((-1)**j*x**(2*j+offset)/factorial(2*j+offset) for j in range(n))

def cos_interval(deg_low, deg_high=None):
    if deg_high is None:
        deg_high = deg_low
    return tay(pi_high*deg_high/180,8,0), tay(pi_low*deg_low/180,9,0)

beta_low, beta_high = F(60817,100000), F(60818,100000)
assert cos_interval(90*beta_low)[0]**2 > F(1,3) > cos_interval(90*beta_high)[1]**2

# High-defect physical polynomial: at 112.5 degrees the target cosine is below the root.
d = F(225,2)
xlo,xhi = cos_interval(d)
tlo,thi = cos_interval(d*beta_low,d*beta_high)
assert 0 < tlo <= thi < F(2,5)
assert (4+xlo)*thi**2+(1-xlo)*thi-1 < 0
print("Unrestricted high-defect endpoint verified.")


SCALE = 10**12

def ceildiv(x, y):
    return -((-x) // y)

class Interval:
    def __init__(self, lo, hi):
        assert lo <= hi
        self.lo, self.hi = lo, hi

    def __add__(self, other):
        return Interval(self.lo + other.lo, self.hi + other.hi)

    def __neg__(self):
        return Interval(-self.hi, -self.lo)

    def __sub__(self, other):
        return self + (-other)

    def __mul__(self, other):
        candidates = [x*y for x in (self.lo, self.hi)
                          for y in (other.lo, other.hi)]
        return Interval(min(candidates)//SCALE, ceildiv(max(candidates), SCALE))

    def __truediv__(self, other):
        assert other.lo > 0
        candidates = [(x*SCALE, y) for x in (self.lo, self.hi)
                                  for y in (other.lo, other.hi)]
        return Interval(min(x//y for x, y in candidates),
                        max(ceildiv(x, y) for x, y in candidates))

    def square(self):
        lo = 0 if self.lo <= 0 <= self.hi else min(self.lo**2, self.hi**2)
        hi = max(self.lo**2, self.hi**2)
        return Interval(lo//SCALE, ceildiv(hi, SCALE))

    def nonnegative(self):
        return Interval(max(0, self.lo), max(0, self.hi))

    def sqrt(self):
        assert self.lo >= 0
        lo = isqrt(self.lo*SCALE)
        hi = isqrt(self.hi*SCALE)
        return Interval(lo, hi + int(hi**2 < self.hi*SCALE))

def point(n, d=1):
    return Interval(n*SCALE//d, ceildiv(n*SCALE, d))

def imin(a, b):
    return Interval(min(a.lo, b.lo), min(a.hi, b.hi))

zero, one, two, three, four = [point(j) for j in range(5)]
kappa = point(27, 40)
threshold = three*kappa - one
pi_lo, pi_hi = point(314159, 100000), point(314160, 100000)
start, finish = point(43, 100), point(12, 5)

@lru_cache(None)
def taylor(x, odd):
    # Use the order-16/18 cosine or order-17/19 sine pair.
    # The even-index sum is an upper bound, the odd-index sum a lower bound.
    z = Interval(x, x)
    z2 = z.square()
    term = z if odd else one
    total = term
    for j in range(1, 9):
        term = term*z2/point((2*j+odd-1)*(2*j+odd))
        total = total-term if j%2 else total+term
    remainder = term*z2/point((17+odd)*(18+odd))
    return Interval((total-remainder).lo, total.hi)

def cosine(z):
    assert 0 <= z.lo <= z.hi <= finish.hi
    return Interval(taylor(z.hi, 0).lo, taylor(z.lo, 0).hi)

def sine(z):
    assert 0 <= z.lo <= z.hi < (pi_lo/two).lo
    return Interval(taylor(z.lo, 1).lo, taylor(z.hi, 1).hi)

def tangent(z):
    return sine(z)/cosine(z)

assert tangent(start/two).hi < sine(threshold*start/two).lo
assert threshold.lo > one.hi
assert (kappa*finish).lo > (pi_hi/two).hi

@lru_cache(None)
def angle_data(lo, hi):
    e = Interval(lo, hi)
    a = cosine(e/two)
    h = two*sine(e/two)
    r = kappa*e
    return (a, h, cosine(r), sine(r/two), cosine(r/two), cosine(e),
            sine(threshold*e/two))

def branch(elo, ehi, slo, shi):
    s = Interval(slo, shi)
    a, h, u, eta, xi, cose, small_s = angle_data(elo, ehi)
    if u.hi < 0:
        return 0                         # Orthogonal construction.
    if s.hi < small_s.lo:
        return 1                         # Midpoint and triangle inequality.
    lower_chord = two*a*s
    if lower_chord.lo > h.hi:
        return 2                         # Excluded by the two chord bounds.
    if s.lo <= 0:
        return None
    mu = a*eta/s
    if mu.lo > u.hi:
        return 3                         # Common direction with both endpoints fixed.
    w = (one-s.square()).nonnegative().sqrt()
    q = (h.square()-lower_chord.square()).nonnegative().sqrt()
    if ehi <= (pi_lo/two).lo:
        delta_cos = w*xi+s*eta
        delta_sin = (s*xi-w*eta).nonnegative()
        arc = a*delta_cos - (q/(two*s))*delta_sin
        if arc.lo > u.hi:
            return 4                     # Move the two pair midpoints along their arc.
    if (w*q).hi <= (two*a*s.square()).lo:
        error = q
    else:
        error = (one-a)*w+q
    longitudinal = imin(h-lower_chord, h*w/s)
    f = lower_chord-longitudinal
    if f.lo <= 0:
        return None
    def product_bound(projection, err):
        sum_bound_sq = (four-projection.square()).nonnegative()
        if (two*err.square()).hi <= sum_bound_sq.lo:
            return (err.square()*(sum_bound_sq-err.square())).nonnegative().sqrt()
        return err*sum_bound_sq.sqrt()
    shift_scale = eta.square()/s
    center_projection = two*a*w.square()
    required = mu.square() + (((u-mu*xi).nonnegative())/eta).square()
    for band in range(-8, 8):
        x_low = longitudinal*point(band, 8)
        x_high = longitudinal*point(band+1, 8)
        projection = lower_chord+x_low
        if projection.lo <= 0:
            return None
        directional_j = center_projection-s*x_high
        directional_e = imin(error, (h.square()-projection.square()).nonnegative().sqrt())
        shift = shift_scale*imin(projection*directional_j, h*directional_j) - eta*xi*product_bound(projection,directional_e)
        if ((one+u*cose+shift)/two).lo <= required.hi:
            return None
    return 5

counts = [0]*6
deepest = 0
stack = [(start.lo, finish.hi, 0, SCALE, 0)]
while stack:
    elo, ehi, slo, shi, depth = stack.pop()
    deepest = max(deepest, depth)
    outcome = branch(elo, ehi, slo, shi)
    if outcome is not None:
        counts[outcome] += 1
        continue
    assert depth < 40, (elo, ehi, slo, shi)
    if depth % 2 == 0:
        mid = (elo+ehi)//2
        stack.append((elo, mid, slo, shi, depth+1))
        stack.append((mid, ehi, slo, shi, depth+1))
    else:
        mid = (slo+shi)//2
        stack.append((elo, ehi, slo, mid, depth+1))
        stack.append((elo, ehi, mid, shi, depth+1))
print("Leaf counts:", counts, "Maximum depth:", deepest)
