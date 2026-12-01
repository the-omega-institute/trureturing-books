"""Exclude a common endpoint fit for the two-page example in Appendix E.8.1.15.7."""

from math import isqrt

SCALE = 10**12
MAX_DEPTH = 32

def ceildiv(n, d):
    return -((-n) // d)

class Interval:
    # Integer endpoints are in units of 1/SCALE.
    def __init__(self, lo, hi):
        assert lo <= hi
        self.lo, self.hi = lo, hi

    def __add__(self, other):
        return Interval(self.lo + other.lo, self.hi + other.hi)

    def __sub__(self, other):
        return Interval(self.lo - other.hi, self.hi - other.lo)

    def __mul__(self, other):
        corners = [a * b for a in (self.lo, self.hi) for b in (other.lo, other.hi)]
        return Interval(min(corners) // SCALE, ceildiv(max(corners), SCALE))

    def __truediv__(self, other):
        assert other.lo > 0
        corners = [(a * SCALE, b) for a in (self.lo, self.hi) for b in (other.lo, other.hi)]
        return Interval(min(n // d for n, d in corners), max(ceildiv(n, d) for n, d in corners))

    def square(self):
        lo = 0 if self.lo <= 0 <= self.hi else min(self.lo**2, self.hi**2)
        hi = max(self.lo**2, self.hi**2)
        return Interval(lo // SCALE, ceildiv(hi, SCALE))

    def positive(self):
        return Interval(max(0, self.lo), max(0, self.hi))

    def sqrt(self):
        assert self.lo >= 0
        lo, hi = isqrt(self.lo * SCALE), isqrt(self.hi * SCALE)
        return Interval(lo, hi + (hi**2 < self.hi * SCALE))

def rational(n, d=1):
    return Interval(n * SCALE // d, ceildiv(n * SCALE, d))

one, two = rational(1), rational(2)
defect_third_cos = rational(546, 625)
fit_half_cos = rational(1747, 2000)
k = rational(4) * defect_third_cos.square() * defect_third_cos - rational(3) * defect_third_cos
b_squared = (one - k) / two
twice_cb = two * (k * b_squared).sqrt()
u = two * fit_half_cos.square() - one
u_squared = u.square()
s = (one - u_squared).sqrt()
assert SCALE > defect_third_cos.lo > fit_half_cos.hi > 0 and k.lo > 0 and u.lo > SCALE // 2
assert fit_half_cos.square().lo > 3 * SCALE // 4
# k>0 makes 0<e<pi/2. u>1/2 makes 0<r<pi/3.

def pages_exclude(cosine, f):
    cosine_squared = cosine.square()
    free_squared = one - cosine_squared - f.square()
    if free_squared.hi < 0:
        return True
    center_base = b_squared + k * cosine_squared
    signed_shift = twice_cb * cosine * f
    pair_separation = two * b_squared * cosine_squared
    imbalance_squared = (two * b_squared * cosine).square()
    allowances = []
    for mean in (center_base - signed_shift, center_base + signed_shift):
        d = mean - u_squared
        if d.hi < 0:
            return True
        dot = mean - pair_separation
        z_floor = ((s.square() + two * (mean - dot / u)).positive().sqrt() - s).positive()
        product_floor = (z_floor.square() / two - d).positive()
        allowance = d.positive().square() - product_floor.square()
        if allowance.hi < 0:
            return True
        allowances.append(allowance / imbalance_squared)
    return (allowances[0] + allowances[1] - free_squared).hi < 0

# |F| cannot exceed the sine of the half angle of the fitting radius.
work = [(fit_half_cos.lo, SCALE, 0, (one - fit_half_cos.square()).sqrt().hi, 0)]
checked = leaves = depth_max = 0
while work:
    c_lo, c_hi, f_lo, f_hi, depth = work.pop()
    checked += 1
    depth_max = max(depth_max, depth)
    if pages_exclude(Interval(c_lo, c_hi), Interval(f_lo, f_hi)):
        leaves += 1
        continue
    if depth == MAX_DEPTH:
        raise RuntimeError(("Unresolved box", c_lo, c_hi, f_lo, f_hi))
    if c_hi - c_lo >= f_hi - f_lo:
        mid = (c_lo + c_hi) // 2
        work.extend([(c_lo, mid, f_lo, f_hi, depth + 1),
                     (mid, c_hi, f_lo, f_hi, depth + 1)])
    else:
        mid = (f_lo + f_hi) // 2
        work.extend([(c_lo, c_hi, f_lo, mid, depth + 1),
                     (c_lo, c_hi, mid, f_hi, depth + 1)])
print(f"Certified: {checked} boxes checked, {leaves} excluded leaves, maximum depth {depth_max}.")
