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


def check_high_defect_rows():
    # Machin upper bound refined to resolve the first row's target cosine.
    pi_upper = 16*atan_sum(F(1, 5), 13) - 4*atan_sum(F(1, 239), 12)
    c_lower = F("0.6081734")
    cosine_lower = tay(c_lower*pi_upper/2, 8, 0)
    assert cosine_lower > 0 and 3*cosine_lower**2 > 1

    rows = [
        ("1.878", "1.880", ".415641", "-.30431", ".85006"),
        ("1.880", "1.886", ".414540", "-.31100", ".85040"),
        ("1.886", "1.900", ".411220", "-.32400", ".85300"),
        ("1.900", "1.940", ".403440", "-.36200", ".85700"),
        ("1.940", "2.025", ".381060", "-.43900", ".85170"),
    ]
    previous = F(939, 500)
    for row in rows:
        low, high, t, x, z = map(F, row)
        assert previous == low < high <= F(81, 40)
        assert tay(high, 8, 0) > x and tay(c_lower*low, 9, 0) < t
        assert -1 < x < 0 and F(1, 3) < t and 3*t*t < 1
        b0 = (1 + t*x)/2
        y = 4*t*t/(1 - t) - 1
        q = 2*(x*x + max(0, y - t*x)**2/(1 - t*t)) - 1
        u = 2*t + 4*b0*(1 - (1 - t)*b0/(t*t))
        assert t*t < b0 and u <= 0 and -1 < q < 0
        assert 0 < z < 1 and 3*z*z <= 1 - 2*q

        # W > t iff (1-t²)z > sqrt(a) + sqrt(b).
        a = t*t*(1 - t*t)*(1 - z*z)
        b = 4*t*t/(3*(1 - x*x))
        residual = ((1 - t*t)*z)**2 - a - b
        assert residual > 0 and residual**2 > 4*a*b
        previous = high
    assert previous == F(81, 40) and tay(c_lower*previous, 9, 0) < F(1, 3)
    print("Five high-defect intervals and the absolute-radius endpoint verified.")


check_high_defect_rows()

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

one, two, three, four = [point(j) for j in range(1, 5)]
kappa = point(13, 20)
threshold = three*kappa - one
pi_lo = point(pi_low.numerator, pi_low.denominator)
start, finish = point(157079, 100000), point(196350, 100000)
assert F(start.lo, SCALE) < pi_low / 2
assert 5 * pi_high / 8 <= F(finish.hi, SCALE) < pi_low
assert (kappa*finish).hi < (pi_lo/two).lo
assert threshold.lo > kappa.hi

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
    if s.hi < small_s.lo:
        return 0                         # Midpoint and triangle inequality.
    lower_chord = two*a*s
    if s.lo <= 0:
        return None
    mu = a*eta/s
    if mu.lo > u.hi:
        return 1                         # Common perpendicular with fixed endpoints.
    w = (one-s.square()).nonnegative().sqrt()
    span = imin(h-lower_chord, h*w/s)
    center = two*a*w.square()
    required = mu.square() + ((u-mu*xi).nonnegative()/eta).square()
    for index in range(-40, 40):
        x_low = span*point(index, 40)
        x_high = span*point(index+1, 40)
        f = lower_chord+x_low
        if f.lo <= 0:
            return None
        # The larger longitudinal component of the two matched chords
        # is at least high + s*abs(a-b) in manuscript notation.
        abs_x_low = -imin(-x_low, x_high)
        high = lower_chord+abs_x_low.nonnegative()
        perp = (h.square()-high.square()).nonnegative().sqrt()
        if (two*w*perp).hi <= (s*high).lo:
            error = perp
        else:
            error = (h*(s.square()+four*w.square()).sqrt()-two*w*high)/s
        error = imin(error, (h.square()-f.square()).nonnegative().sqrt())

        j_low = center-s*x_high
        axis = (eta*j_low/(s*xi)).nonnegative()
        csum = (four-f.square()-axis.square()).nonnegative()
        cap = imin(error.square(), csum/two)
        product = (cap*(csum-cap)).nonnegative().sqrt()
        shift = imin(imin(f*(center-s*x_low), (lower_chord+x_high)*j_low), h*j_low)
        z = u*cose+(eta.square()/s)*shift-eta*xi*product
        if ((one+z)/two).lo <= required.hi:
            return None
    return 2                             # Move both endpoints.

counts = [0]*3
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
assert counts == [34, 241, 5651] and deepest == 26
print("Leaf counts:", counts, "Maximum depth:", deepest)
