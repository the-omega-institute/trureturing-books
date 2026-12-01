#!/usr/bin/env python3
"""Certify bounds on the curvature-calibrated separation of equal-time waist routes."""

from dataclasses import dataclass
from fractions import Fraction
from math import isqrt


SCALE = 1 << 56
UPPER = Fraction("0.02032510")
LOWER = Fraction("0.02032502")


def ceil_div(numerator, denominator):
    return -(-numerator // denominator)


@dataclass(frozen=True, slots=True)
class Interval:
    """Closed interval with endpoints stored as integer multiples of 1/SCALE."""

    low: int
    high: int

    @classmethod
    def cast(cls, value):
        if isinstance(value, cls):
            return value
        scaled = Fraction(value) * SCALE
        return cls(scaled.numerator // scaled.denominator, ceil_div(scaled.numerator, scaled.denominator))

    def __add__(self, other):
        if isinstance(other, Derivative):
            return NotImplemented
        other = self.cast(other)
        return Interval(self.low + other.low, self.high + other.high)

    __radd__ = __add__

    def __neg__(self):
        return Interval(-self.high, -self.low)

    def __sub__(self, other):
        return self + (-self.cast(other))

    def __rsub__(self, other):
        return self.cast(other) + (-self)

    def __mul__(self, other):
        if isinstance(other, Derivative):
            return NotImplemented
        other = self.cast(other)
        products = tuple(left * right for left in (self.low, self.high) for right in (other.low, other.high))
        return Interval(min(products) // SCALE, ceil_div(max(products), SCALE))

    __rmul__ = __mul__

    def square(self):
        endpoints = self.low**2, self.high**2
        lower = 0 if self.low <= 0 <= self.high else min(endpoints)
        return Interval(lower // SCALE, ceil_div(max(endpoints), SCALE))

    def __truediv__(self, other):
        other = self.cast(other)
        assert other.low > 0
        return self * Interval(SCALE**2 // other.high, ceil_div(SCALE**2, other.low))

    def __rtruediv__(self, other):
        return self.cast(other) / self

    def sqrt(self):
        return Interval(isqrt(max(0, self.low) * SCALE), isqrt(max(0, self.high) * SCALE) + 1)

    def max_abs(self):
        return max(-self.low, self.high)


@dataclass(frozen=True, slots=True)
class Derivative:
    """Interval value and first partial derivatives in c and s."""

    value: Interval
    dc: Interval
    ds: Interval

    @classmethod
    def cast(cls, value):
        if isinstance(value, cls):
            return value
        return cls(Interval.cast(value), Interval(0, 0), Interval(0, 0))

    def __add__(self, other):
        other = self.cast(other)
        return Derivative(self.value + other.value, self.dc + other.dc, self.ds + other.ds)

    __radd__ = __add__

    def __neg__(self):
        return Derivative(-self.value, -self.dc, -self.ds)

    def __sub__(self, other):
        return self + (-self.cast(other))

    def __rsub__(self, other):
        return self.cast(other) + (-self)

    def __mul__(self, other):
        other = self.cast(other)
        return Derivative(
            self.value * other.value,
            self.dc * other.value + self.value * other.dc,
            self.ds * other.value + self.value * other.ds,
        )

    __rmul__ = __mul__

    def square(self):
        return Derivative(self.value.square(), 2 * self.value * self.dc, 2 * self.value * self.ds)

    def __truediv__(self, other):
        other = self.cast(other)
        value = self.value / other.value
        return Derivative(value, (self.dc - value * other.dc) / other.value, (self.ds - value * other.ds) / other.value)

    def __rtruediv__(self, other):
        return self.cast(other) / self

    def sqrt(self):
        root = self.value.sqrt()
        return Derivative(root, self.dc / (2 * root), self.ds / (2 * root))


ONE = Interval.cast(1)
TWO = Interval.cast(2)
HALF = Interval.cast(Fraction(1, 2))
MERIDIAN = ONE / TWO.sqrt()
RADIUS = MERIDIAN - HALF
RATIO = RADIUS / MERIDIAN


def coefficient(c, b):
    squared_sum = 1 + c.square() + b.square()
    return c * b / (8 * squared_sum * squared_sum.sqrt())


def aligned_cap(c, s):
    x = (1 - s.square()).sqrt()
    # Rationalize the two nonnegative differences in the length deficit.
    first = (1 - (1 - RATIO.square()) * s.square()).sqrt() + x
    second = (RATIO.square() + (1 - RATIO.square()) * s.square()).sqrt() + s
    deficit = RATIO.square() * (s.square() / first + c * x.square() / second)
    floor = RATIO.square() / 2
    # Both rationalized denominators are at most two.
    if isinstance(deficit, Derivative):
        value = Interval(max(deficit.value.low, floor.low), deficit.value.high)
        deficit = Derivative(value, deficit.dc, deficit.ds)
    else:
        deficit = Interval(max(deficit.low, floor.low), deficit.high)
    angular_difference = c * x - s
    return RATIO * angular_difference.square() / (2 * deficit) - deficit / (2 * RATIO)


def lengths(c, s, b, aligned):
    x = (1 - s.square()).sqrt()
    first = (MERIDIAN.square() * x.square() + RADIUS.square() * s.square()).sqrt()
    last = c * (MERIDIAN.square() * s.square() + RADIUS.square() * x.square()).sqrt()
    if aligned:
        meridian = MERIDIAN * (x + c * s)
        angular = RADIUS * (b.square() + (c * x - s).square()).sqrt()
    else:
        meridian = MERIDIAN * ((x - c * s).square()).sqrt()
        angular = RADIUS * (b.square() + (c * x + s).square()).sqrt()
    return meridian, angular, first + RADIUS * b + last


def centered_upper(c, s):
    mid_c = (c.low + c.high) // 2
    mid_s = (s.low + s.high) // 2
    zero = Interval(0, 0)
    shape = Derivative(c, ONE, zero)
    angle = Derivative(s, zero, ONE)
    enclosing = coefficient(shape, aligned_cap(shape, angle))
    center_c, center_s = Interval(mid_c, mid_c), Interval(mid_s, mid_s)
    center = coefficient(center_c, aligned_cap(center_c, center_s))
    radius = (
        enclosing.dc.max_abs() * max(mid_c - c.low, c.high - mid_c)
        + enclosing.ds.max_abs() * max(mid_s - s.low, s.high - mid_s)
    )
    return min(enclosing.value.high, center.high + ceil_div(radius, SCALE))


def verify_upper(aligned):
    bounds = [Interval(ONE.low, TWO.high), Interval(0, ONE.high)]
    if not aligned:
        bounds.append(Interval(HALF.low, TWO.high))
    pending = [tuple(bounds)]
    visited = 0
    target = Interval.cast(UPPER).low
    while pending:
        box = pending.pop()
        c, s = box[:2]
        visited += 1
        if aligned:
            cap = aligned_cap(c, s)
            if cap.high < HALF.low:
                continue
            stationary = ((1 + c.square()) / 2).sqrt()
            top = min(TWO.high, cap.high)
            optimum = Interval(min(stationary.low, top), min(stationary.high, top))
            if coefficient(c, optimum).high <= target:
                continue
            if cap.low > HALF.low and cap.high < stationary.low and 0 < s.low < s.high < ONE.low:
                if centered_upper(c, s) <= target:
                    continue
        else:
            b = box[2]
            if coefficient(c, b).high <= target:
                continue
            meridian, angular, fold = lengths(c, s, b, aligned=False)
            if meridian.low > angular.high:
                maximum = meridian + angular
            else:
                maximum = (2 * (meridian.square() + angular.square())).sqrt()
            if maximum.high < fold.low:
                continue
        axis = max(range(len(box)), key=lambda i: box[i].high - box[i].low)
        chosen = box[axis]
        midpoint = (chosen.low + chosen.high) // 2
        assert chosen.low < midpoint < chosen.high and visited < 4_000_000
        pending.append(box[:axis] + (Interval(chosen.low, midpoint),) + box[axis + 1:])
        pending.append(box[:axis] + (Interval(midpoint, chosen.high),) + box[axis + 1:])
    return visited


def verify_witness():
    t = Fraction(201, 1000)
    s = Interval.cast(2 * t / (1 + t**2))
    c = Interval.cast(Fraction(8063, 5000))
    b = Interval.cast(Fraction(98583, 100000))
    meridian, angular, fold = lengths(c, s, b, aligned=True)
    shortest = (meridian.square() + angular.square()).sqrt()
    assert meridian.low > angular.high
    assert shortest.high < fold.low <= fold.high < (meridian + angular).low
    assert Fraction(coefficient(c, b).low, SCALE) > LOWER


def main():
    # If c>=2 or b is outside [1/2,2], maximize over the third leg directly.
    outside = Interval.cast(Fraction(2, 5)) / (12 * Interval.cast(3).sqrt())
    assert outside.high < Interval.cast(UPPER).low
    verify_witness()
    print("Aligned meridian signs:", verify_upper(aligned=True), "cells")
    print("Opposite meridian signs:", verify_upper(aligned=False), "cells")
    print(f"Verified strict coefficient bounds {float(LOWER):.8f} and {float(UPPER):.8f}")


if __name__ == "__main__":
    main()
