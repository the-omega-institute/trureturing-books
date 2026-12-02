"""Replay the exact interval checks for the bottle in §30.8.

Run with Python 3.7 or later. All decisions use integers or fractions.
The objective is |sin(2u) - sin(2u')| over distinct coincident preimages.
"""

from collections import Counter
from fractions import Fraction
from math import ceil, floor
from typing import NamedTuple, Tuple

SCALE = 1 << 40
GAP_THRESHOLD = Fraction(1698, 1000)
GAP_LOWER = Fraction(1697711528, 10**9)
GAP_UPPER = Fraction(1697711530, 10**9)
LOCAL_BOX = (
    (Fraction(-620, 1000), Fraction(-618, 1000)),
    (Fraction(553, 1000), Fraction(555, 1000)),
)
SEAM_CUTOFF = Fraction(7, 8)
SLOPE_CUTOFF = -800


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


class Interval(NamedTuple):
    """Closed interval with endpoints in units of 1/SCALE."""

    lower: int
    upper: int

    @classmethod
    def enclose(cls, lower, upper=None):
        return cls(floor(lower * SCALE), ceil((lower if upper is None else upper) * SCALE))

    def __add__(self, other):
        if isinstance(other, int):
            offset = other * SCALE
            return Interval(self.lower + offset, self.upper + offset)
        return Interval(self.lower + other.lower, self.upper + other.upper)

    __radd__ = __add__

    def __neg__(self):
        return Interval(-self.upper, -self.lower)

    def __sub__(self, other):
        return self + (-other)

    def __rsub__(self, other):
        return other + (-self)

    def __mul__(self, other):
        if isinstance(other, int):
            endpoints = (self.lower * other, self.upper * other)
            return Interval(min(endpoints), max(endpoints))
        products = (
            self.lower * other.lower, self.lower * other.upper,
            self.upper * other.lower, self.upper * other.upper,
        )
        return Interval(min(products) // SCALE, -(-max(products) // SCALE))

    __rmul__ = __mul__

    def __truediv__(self, other):
        require(other.lower > 0, "Division requires a strictly positive interval")
        reciprocal = Interval(SCALE**2 // other.upper, -(-SCALE**2 // other.lower))
        return self * reciprocal

    def square(self):
        return Interval(self.abs_lower()**2 // SCALE, -(-self.abs_upper()**2 // SCALE))

    def abs_lower(self):
        return max(0, self.lower, -self.upper)

    def abs_upper(self):
        return max(abs(self.lower), abs(self.upper))

    def inside(self, bounds):
        lower, upper = bounds
        return lower * SCALE <= self.lower and self.upper <= upper * SCALE


Vector = Tuple[Interval, Interval]


class Slice(NamedTuple):
    center: Vector
    cosine: Vector
    radius: Interval
    height: Interval


def subtract(left, right):
    return (left[0] - right[0], left[1] - right[1])


def determinant(left, right):
    return left[0] * right[1] - left[1] * right[0]


def dot(left, right):
    return left[0] * right[0] + left[1] * right[1]


def bottle_slice(parameter, derivative=False):
    """Return (p, h, r, w), or their parameter derivatives.

    The laboratory's 3D coordinates are scaled by 15: 15 B = (p + h cos v, r sin v).
    The height w = sin(2u) is unscaled, with parameter tan((u - pi/2)/2).
    """
    parameter2 = parameter.square()
    denominator = 1 + parameter2
    a = (1 - parameter2) / denominator  # sin u
    c = -2 * parameter / denominator   # cos u
    a2, c2 = a.square(), c.square()
    a4, c4 = a2.square(), c2.square()
    d = a * c
    q = 3 + 5 * d
    f = a * a2 * (1 - 16 * c4)
    if derivative:
        angle_slope = Interval.enclose(2) / denominator
        q_u = 5 * (c2 - a2)
        f_u = 3 * a2 * c * (1 - 16 * c4) + 64 * a4 * c * c2
        center = (-60 * a * f * angle_slope, 120 * a * c * angle_slope)
        cosine = (-2 * (q_u * c - q * a) * angle_slope, -(q_u * f + q * f_u) * angle_slope)
        height = 4 * (c2 - a2) / denominator
        return Slice(center, cosine, 5 * height, height)
    center = (60 * d * a4 * (1 + 2 * c2), 60 * a2)
    cosine = (-2 * q * c, -q * f)
    return Slice(center, cosine, 2 * q, 2 * d)


def check_seam():
    """Check the rational margin in the strict xz-ellipse nesting proof."""
    sin_bound = Fraction(1, 4)
    cos_lower = 1 - sin_bound**2
    require((1 - SEAM_CUTOFF**2) / (1 + SEAM_CUTOFF**2) < sin_bound,
            "Seam boxes exceed the signed angle neighborhood")
    # Use unscaled semiaxes A = c R and R. For a unit direction, the
    # support derivative is at least -|P_x'| + cos_lower * min(A', R').
    radius_upper = Fraction(2, 15) * (3 + 5 * sin_bound)
    radius_slope = Fraction(2, 3) * (1 - 2 * sin_bound**2)
    axis_slope = cos_lower * radius_slope - sin_bound * radius_upper
    center_speed = 60 * sin_bound**4
    support_slope = -center_speed + cos_lower * min(axis_slope, radius_slope)
    require(support_slope > 0, "Seam ellipses need a strictly positive support derivative")
    return support_slope


def collision_exclusion(radius, other_radius, area, first_numerator, second_numerator):
    """Test the two cosine bounds and the squared-height equation F = 0."""
    area_limit = area.abs_upper()
    if first_numerator.abs_lower() > area_limit or second_numerator.abs_lower() > area_limit:
        return "cosine"
    area2 = area.square()
    height_residual = (
        radius.square() * (area2 - first_numerator.square())
        - other_radius.square() * (area2 - second_numerator.square())
    )
    if height_residual.abs_lower() > 0:
        return "squared height"
    return None


def exclude_box(t, s):
    if t.lower >= s.upper:
        return "order"
    if min(t.abs_lower(), s.abs_lower()) >= SEAM_CUTOFF * SCALE:
        return "seam"
    first, second = bottle_slice(t), bottle_slice(s)
    gap = first.height - second.height
    if gap.abs_lower() >= GAP_THRESHOLD * SCALE:
        return "gap"

    offset = subtract(second.center, first.center)
    if any(delta.abs_lower() > left.abs_upper() + right.abs_upper()
           for delta, left, right in zip(offset, first.cosine, second.cosine)):
        return "coordinate reach"
    area = determinant(first.cosine, second.cosine)
    first_numerator = determinant(offset, second.cosine)
    second_numerator = determinant(offset, first.cosine)
    reason = collision_exclusion(first.radius, second.radius, area, first_numerator, second_numerator)
    if reason:
        return reason

    # For nearby slices, bound each divided difference by the corresponding
    # derivative on the hull. The three determinants have the same factor s-t.
    if s.upper - t.lower <= SCALE // 4 and t.upper >= s.lower - SCALE // 16:
        hull = Interval(min(t.lower, s.lower), max(t.upper, s.upper))
        difference = bottle_slice(hull, derivative=True)
        reason = collision_exclusion(
            first.radius, second.radius,
            determinant(first.cosine, difference.cosine),
            determinant(difference.center, second.cosine),
            determinant(difference.center, first.cosine),
        )
        if reason:
            return "divided difference " + reason
    return None


def cover_slice_pairs():
    """Cover the square by closed dyadic boxes and certify every leaf."""
    domain = Interval.enclose(-1, 1)
    pending = [(domain, domain, 0)]
    leaves = Counter()
    max_depth = 0
    while pending:
        t, s, depth = pending.pop()
        reason = exclude_box(t, s)
        if reason is None and t.inside(LOCAL_BOX[0]) and s.inside(LOCAL_BOX[1]):
            reason = "inside isolating rectangle"
        if reason:
            leaves[reason] += 1
            max_depth = max(max_depth, depth)
            continue
        require(depth < 52, f"Unresolved parameter box: {t}, {s}")
        if t.upper - t.lower >= s.upper - s.lower:
            middle = (t.lower + t.upper) // 2
            pending.extend(((Interval(t.lower, middle), s, depth + 1),
                            (Interval(middle, t.upper), s, depth + 1)))
        else:
            middle = (s.lower + s.upper) // 2
            pending.extend(((t, Interval(s.lower, middle), depth + 1),
                            (t, Interval(middle, s.upper), depth + 1)))
    return leaves, max_depth


def check_monotonicity():
    """Enclose derivatives of F, U = N2 + D, and W = w(t) - w(s)."""
    t, s = (Interval.enclose(*bounds) for bounds in LOCAL_BOX)
    first, second = bottle_slice(t), bottle_slice(s)
    first_slope, second_slope = (bottle_slice(parameter, derivative=True) for parameter in (t, s))
    h, g = first.cosine, second.cosine
    h_t, g_s = first_slope.cosine, second_slope.cosine
    offset = subtract(second.center, first.center)
    offset_t = tuple(-entry for entry in first_slope.center)
    offset_s = second_slope.center

    area = determinant(h, g)
    first_numerator = determinant(offset, g)
    second_numerator = determinant(offset, h)
    area_t, area_s = determinant(h_t, g), determinant(h, g_s)
    first_num_t = determinant(offset_t, g)
    first_num_s = determinant(offset_s, g) + determinant(offset, g_s)
    second_num_t = determinant(offset_t, h) + determinant(offset, h_t)
    second_num_s = determinant(offset_s, h)

    r, rho = first.radius, second.radius
    r2, rho2, area2 = r.square(), rho.square(), area.square()
    f_t = (
        2 * r * first_slope.radius * (area2 - first_numerator.square())
        + 2 * r2 * (area * area_t - first_numerator * first_num_t)
        - 2 * rho2 * (area * area_t - second_numerator * second_num_t)
    )
    f_s = (
        2 * r2 * (area * area_s - first_numerator * first_num_s)
        - 2 * rho * second_slope.radius * (area2 - second_numerator.square())
        - 2 * rho2 * (area * area_s - second_numerator * second_num_s)
    )
    u_t, u_s = second_num_t + area_t, second_num_s + area_s
    w_t, w_s = first_slope.height, -second_slope.height
    require(area.upper < 0 and 0 < f_t.lower and f_t.upper < f_s.lower,
            "Need D < 0 and 0 < F_t < F_s throughout the isolating rectangle")
    require(u_t.upper < SLOPE_CUTOFF * SCALE < u_s.lower,
            "Need U_t < -800 < U_s throughout the isolating rectangle")
    require(w_t.lower > 0 and w_s.upper < 0,
            "Need W_t > 0 > W_s throughout the isolating rectangle")
    return dict(D=area, F_t=f_t, F_s=f_s, U_t=u_t, U_s=u_s, W_t=w_t, W_s=w_s)


def check_endpoint():
    """Prove a root of E = p(t) + h(t) - p(s) + h(s) by contraction."""
    centers = (-680430878468, 609195830182)
    radius = 64  # In units of 1/SCALE
    t, s = tuple(Interval(center - radius, center + radius) for center in centers)
    require(t.inside(LOCAL_BOX[0]) and s.inside(LOCAL_BOX[1]),
            "Contraction box must lie inside the isolating rectangle")
    first_slope, second_slope = (bottle_slice(parameter, derivative=True) for parameter in (t, s))
    columns = (
        tuple(p + h for p, h in zip(first_slope.center, first_slope.cosine)),
        subtract(second_slope.cosine, second_slope.center),
    )
    first, second = (bottle_slice(Interval(center, center)) for center in centers)
    residual = tuple(p + h - q + g for p, h, q, g in
                     zip(first.center, first.cosine, second.center, second.cosine))

    matrix = ((1210, 662), (-1378, 440))
    require(determinant(*matrix) != 0, "The contraction matrix must be invertible")
    row_bounds = []
    for row_index, row in enumerate(matrix):
        coefficients = tuple(Interval.enclose(Fraction(entry, 100000)) for entry in row)
        displacement = dot(coefficients, residual).abs_upper()
        slope = sum((int(row_index == column_index) - dot(coefficients, column)).abs_upper()
                    for column_index, column in enumerate(columns))
        require(slope < SCALE and displacement * SCALE + slope * radius < radius * SCALE,
                f"Contraction row {row_index} needs a norm below one and strict self-mapping")
        row_bounds.append((displacement, slope))

    gap = bottle_slice(t).height - bottle_slice(s).height
    require(0 < GAP_LOWER < GAP_UPPER < GAP_THRESHOLD, "Gap targets must be strictly ordered")
    require(GAP_LOWER * SCALE < gap.lower and gap.upper < GAP_UPPER * SCALE,
            "Endpoint gap does not lie strictly within the claimed enclosure")
    return row_bounds, gap


def main():
    support_slope = check_seam()
    leaves, max_depth = cover_slice_pairs()
    derivatives = check_monotonicity()
    row_bounds, gap = check_endpoint()
    print(f"Seam support derivative lower bound: {support_slope}")
    print(f"Coverage: {sum(leaves.values())} leaves, maximum depth {max_depth}")
    print(dict(sorted(leaves.items())))
    print(f"Derivative endpoints in units of 1/{SCALE}:")
    for name, interval in derivatives.items():
        print(f"  {name}: [{interval.lower}, {interval.upper}]")
    print(f"Contraction row (displacement, norm) bounds in units of 1/{SCALE}: {row_bounds}")
    print(f"Root gap endpoints in units of 1/{SCALE}: [{gap.lower}, {gap.upper}]")
    print(f"Strict enclosure: {GAP_LOWER} < eta < {GAP_UPPER}")


if __name__ == "__main__":
    main()
