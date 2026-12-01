"""Check the two-page quaternion fit obstruction from Appendix E.8.1.15.7."""

from fractions import Fraction as F

a, h, sine_bound = F(546, 625), F(873, 1000), F(2129, 2500)
k = 4*a**3 - 3*a
b2 = (1-k)/2
u = 2*h*h-1
assert F(3, 4) < h*h < a*a < 1
assert 0 < k < 1 and F(1, 2) < u < 1
assert sine_bound > 0 and sine_bound**2 >= 1-u*u
assert k > F(11, 7)-F(153, 100)
assert 1-h*h < F(61, 125)**2
assert 2*(a-h)/(F(61, 125)*F(153, 100)) > F(1, 625)

def linear_interval(lo, hi, value, positive):
    """Intersect a closed interval with an affine sign condition."""
    start, end = value(lo), value(hi)
    if not positive:
        start, end = -start, -end
    if start < 0 and end < 0:
        return None
    if start >= 0 and end >= 0:
        return lo, hi
    root = (lo*end-hi*start)/(end-start)
    return (root, hi) if start < 0 else (lo, root)

def quadratic_minimum(function, lo, hi):
    """Recover the quadratic on the affine coordinate from zero to one."""
    start, end = function(lo), function(hi)
    center = function((lo+hi)/2)
    curvature = 2*(start+end-2*center)
    slope = end-start-curvature
    minimum = min(start, end)
    if curvature > 0 and -2*curvature < slope < 0:
        minimum = min(minimum, start-slope*slope/(4*curvature))
    return minimum

for lo, hi, v in ((h*h, F(21, 25), F(4, 5)), (F(21, 25), F(1), F(1))):
    A = (1/u+sine_bound/v)/(1+sine_bound/v)
    B = 2*b2/(u*(1+sine_bound/v))
    weight = b2/k+2
    assert weight > 2*A*A

    def D(x):
        return b2+k*x-u*u

    def p(x):
        return u*u-sine_bound*v/(2*(1+sine_bound/v))-A*(b2+k*x)+B*x

    assert min(p(lo), p(hi)) > 0
    feasible_interval = linear_interval(lo, hi, lambda x: D(x)-p(x), True)
    assert feasible_interval is not None
    lo, hi = feasible_interval

    def T(x):
        return (D(x)-p(x))/(1+A)

    def Q0(x):
        return 4*b2**2*x*(1-x)-2*D(x)**2+2*p(x)**2

    def QT(x, positive):
        t = T(x)
        q = 4*b2**2*x*(1-x)-(b2/k)*t*t-(D(x)+t)**2
        return q+(p(x)-A*t)**2 if positive else q

    def branch_value(x):
        return p(x)-A*T(x)

    minimum0 = quadratic_minimum(Q0, lo, hi)
    assert minimum0 > F(9, 100000)
    print(f'v={v}, x=[{float(lo):.9f}, {float(hi):.9f}], t=0: floor(1e6 min)={int(1000000*minimum0)}')
    for positive in (False, True):
        piece = linear_interval(lo, hi, branch_value, positive)
        if piece is None:
            continue
        minimumT = quadratic_minimum(lambda x: QT(x, positive), *piece)
        assert minimumT > F(9, 100000)
        print(f'v={v}, x=[{float(piece[0]):.9f}, {float(piece[1]):.9f}], t=T, positive={positive}: floor(1e6 min)={int(1000000*minimumT)}')

print("All rational minima certify R/e > 2/3 + 1/625.")
