"""Check the registered bilateral actions for generic right continuation."""

from collections import deque
from fractions import Fraction
from itertools import product


UNIT = (1, 0, 0, 0)
BASIS = [tuple(int(i == j) for i in range(4)) for j in range(4)]


def multiply(first, second):
    a, b, c, d = first
    e, f, g, h = second
    return (a*e-b*f-c*g-d*h, a*f+b*e+c*h-d*g,
            a*g-b*h+c*e+d*f, a*h+b*g-c*f+d*e)


def conjugate(vector):
    return vector[0], *(-entry for entry in vector[1:])


def action_closure(generators):
    actions = {(UNIT, UNIT)}
    frontier = deque(actions)
    while frontier:
        present = frontier.popleft()
        for step in generators:
            left, right = (multiply(factor, old) for factor, old in zip(step, present, strict=True))
            if next(entry for entry in left if entry) < 0:
                left = tuple(-entry for entry in left)
                right = tuple(-entry for entry in right)
            action = left, right
            if action not in actions:
                actions.add(action)
                frontier.append(action)
    return actions


def transpose(matrix):
    return tuple(zip(*matrix, strict=True))


def matrix_product(first, second):
    columns = transpose(second)
    return tuple(tuple(sum(a*b for a, b in zip(row, column, strict=True)) for column in columns)
                 for row in first)


def doubled_matrix(action):
    left, right = action
    columns = [multiply(multiply(left, axis), conjugate(right)) for axis in BASIS]
    rows = tuple(tuple(2*entry for entry in row) for row in zip(*columns, strict=True))
    assert all(entry.denominator == 1 for row in rows for entry in row)
    return tuple(tuple(int(entry) for entry in row) for row in rows)


def has_scalar_symmetric_part(matrix):
    return all(matrix[i][j] + matrix[j][i] == (2*matrix[0][0] if i == j else 0)
               for i, j in product(range(4), repeat=2))


def verify():
    trigrams = [tuple(Fraction(entry, 2) for entry in (1, *signs))
                for signs in product((-1, 1), repeat=3)]
    gates = list(product(trigrams, repeat=2))
    actions = action_closure(gates)
    last_leg_inverses = [transpose(doubled_matrix(gate)) for gate in gates]
    assert len(last_leg_inverses) == 64
    assert not any(map(has_scalar_symmetric_part, last_leg_inverses))

    non_scalar = 0
    nonzero_skew_parts = []
    for action in actions:
        matrix = doubled_matrix(action)
        if not has_scalar_symmetric_part(matrix):
            non_scalar += 1
            continue
        skew = tuple(tuple(matrix[i][j] - (matrix[0][0] if i == j else 0) for j in range(4))
                     for i in range(4))
        if any(map(any, skew)):
            nonzero_skew_parts.append(skew)

    assert (len(actions), non_scalar, len(nonzero_skew_parts)) == (288, 242, 44)
    for inverse, skew in product(last_leg_inverses, nonzero_skew_parts):
        assert matrix_product(transpose(inverse), skew) != matrix_product(skew, inverse)
    print("Verified 288 signed actions and 2,816 noncentral scalar-symmetric pair checks.")


def dot(first, second):
    return sum(a*b for a, b in zip(first, second, strict=True))


def verify_witness_grid():
    simplex = [tuple(Fraction(entry, 2) for entry in (1, *signs))
               for signs in product((-1, 1), repeat=3)]
    gates = list(product(simplex, repeat=2))
    actions = action_closure(gates)
    identity = UNIT
    actions -= {(identity, identity), (identity, (-1, 0, 0, 0))}
    assert len(actions) == 286
    matrices = [doubled_matrix(action) for action in actions]

    grid = [point for point in product((-1, 0, 1), repeat=4) if any(point)]
    squared_norms = [dot(point, point) for point in grid]

    def overlaps(matrix):
        images = [tuple(dot(row, point) for row in matrix) for point in grid]
        scalars = [dot(image, point) for image, point in zip(images, grid, strict=True)]
        return images, scalars

    def grid_score(first, second):
        left_images, left_overlaps = first
        right_images, right_overlaps = second
        best = 0
        for norm, left, right, before, after in zip(
                squared_norms, left_images, right_images, left_overlaps, right_overlaps, strict=True):
            numerator = norm*dot(left, right) - before*after
            best = max(best, abs(numerator)*(144//norm**2))
        return best

    destinations = [overlaps(matrix) for matrix in matrices]
    worst = None
    for gate in gates:
        inverse = transpose(doubled_matrix(gate))
        previous = overlaps(inverse)
        for endpoint in destinations:
            score = grid_score(previous, endpoint)
            worst = score if worst is None else min(worst, score)

    assert Fraction(worst, 576) == Fraction(5, 12)
    print("All 18,304 registered pairs have grid witness magnitude at least 5/12.")

    scalar = has_scalar_symmetric_part
    eligible = [(scalar(matrix), readings) for matrix, readings in zip(matrices, destinations, strict=True)
                if not scalar(matrix) or matrix[0][0] == 1]
    pair_counts = {2: 0, 4: 0}
    floors = {2: 576, 4: 576}
    for index, (scalar_left, left) in enumerate(eligible):
        for scalar_right, right in eligible[index:]:
            degree = 2 if scalar_left or scalar_right else 4
            pair_counts[degree] += 1
            floors[degree] = min(floors[degree], grid_score(left, right))
    assert pair_counts == {2: 4008, 4: 29403}
    assert Fraction(floors[2], 576) == Fraction(1, 4)
    assert Fraction(floors[4], 576) == Fraction(2, 9)
    print("Both composite-action families have the claimed exact grid floors.")


def verify_quadratic_spectra():
    """Verify multiplicities, interval endpoints and constant exceptions."""
    from collections import Counter

    trigrams = [tuple(Fraction(entry, 2) for entry in (1, *signs))
                for signs in product((-1, 1), repeat=3)]
    gates = list(product(trigrams, repeat=2))
    matrices = sorted(map(doubled_matrix, action_closure(gates)))
    constant_acute = [matrix for matrix in matrices
                      if has_scalar_symmetric_part(matrix) and matrix[0][0] == 1]
    nonconstant = [matrix for matrix in matrices if not has_scalar_symmetric_part(matrix)]

    def spectrum(constant, other):
        core = matrix_product(transpose(constant), other)
        # This symmetric integer matrix represents eight times the residual.
        scaled = tuple(tuple(core[i][j] + core[j][i] - other[i][j] - other[j][i]
                             for j in range(4)) for i in range(4))
        center = Fraction(sum(scaled[i][i] for i in range(4)), 4)
        traceless = tuple(tuple(entry - center*(i == j) for j, entry in enumerate(row))
                          for i, row in enumerate(scaled))
        square = matrix_product(traceless, traceless)
        width_squared = square[0][0]
        assert width_squared >= 0
        assert all(square[i][j] == width_squared*(i == j)
                   for i, j in product(range(4), repeat=2))
        return abs(center)/8, width_squared/64

    assert (len(matrices), len(constant_acute), len(nonconstant)) == (288, 16, 242)
    composite = Counter(spectrum(matrix, other)
                        for index, matrix in enumerate(constant_acute)
                        for other in nonconstant + constant_acute[index:])
    assert sum(composite.values()) == 4008
    constants = {center: count for (center, width_squared), count in composite.items()
                 if width_squared == 0}
    assert constants == {Fraction(1, 4): 48, Fraction(3, 4): 24}
    assert min(width for (_, width) in composite if width) == Fraction(9, 64)

    expected_registered = {(Fraction(3, 8), Fraction(9, 64)): 4,
                           (Fraction(1, 8), Fraction(33, 64)): 12}
    for gate in gates:
        inverse = transpose(doubled_matrix(gate))
        assert Counter(spectrum(appended, inverse) for appended in constant_acute) == expected_registered
    print("Verified 4,008 quadratic spectra, including 72 nonzero constants and both registered spectra.")

def norm_squared(vector):
    return dot(vector, vector)


def verify_fixed_clock_latitude():
    half = Fraction(1, 2)
    axes = tuple(product((-1, 1), repeat=3))
    trigrams = [tuple(half * coordinate for coordinate in (1, *direction)) for direction in axes]
    samples = [(1, 2, 2, 0, 3), (1, 2, 2, 4, 5), (3, 4, 0, 0, 5), (2, 2, 1, 0, 3),
               (12, 9, 8, 0, 17), (0, 1, 4, 8, 9)]
    signed_preparations = [tuple(Fraction(coordinate, denominator) for coordinate in vector)
                           for *vector, denominator in samples]
    assert all(norm_squared(vector) == 1 for vector in signed_preparations)

    checked_sides = 0
    for a, b, y in product(trigrams, trigrams, signed_preparations):
        ly = multiply(multiply(a, y), conjugate(b))
        t = dot(y, ly)
        if not 0 < t < 1:
            continue
        center = (1 - t) / 6
        amplitude_squared = Fraction(4, 9) * (1 - t) * (1 + 2*t)
        h = (4*t - 1) / 3
        for left in (True, False):
            axis = (a if left else b)[1:]
            hopf_input = (b if left else a)[1:]
            representative = y if left else conjugate(y)
            hopf = multiply(multiply(representative, (0, *hopf_input)), conjugate(representative))[1:]
            assert Fraction(4, 3)*dot(axis, hopf) == h
            positives = []
            parallel = []
            for g in trigrams:
                c = Fraction(4, 3)*dot(axis, g[1:])
                q = multiply(g, y) if left else multiply(y, conjugate(g))
                residual = dot(ly, q) - half*t
                assert c in {-1, Fraction(-1, 3), Fraction(1, 3), 1}
                if c == Fraction(1, 3):
                    positives.append(residual)
                if c == 1:
                    parallel.append(residual)
            assert parallel == [(1 - t) / 2]
            deviations = [value - center for value in positives]
            assert len(deviations) == 3 and sum(deviations) == 0
            assert norm_squared(deviations) == Fraction(3, 2)*amplitude_squared
            assert amplitude_squared - center**2 == (1 - t)*(5 + 11*t)/12
            assert 16*center**2 <= amplitude_squared
            checked_sides += 1
    assert checked_sides >= 400
    print(f'Verified means, amplitudes and parallel laws for {checked_sides} rational gate/preparation sides.')


def verify_fixed_clock_corner_closure():
    half = Fraction(1, 2)
    a = (half, half, half, half)
    j = (half, half, half, -half)
    fixtures = [((-3, -3, 1, 1), -1), ((0, -3, -5, 1), Fraction(5, 7))]
    for y, canonical_f in fixtures:
        norm_squared = dot(y, y)
        v = multiply(multiply(a, y), conjugate(a))
        t = dot(v, y) / norm_squared
        assert t == Fraction(1, 5)
        for p in (j, conjugate(j)):
            x = multiply(p, v)
            assert dot(x, y) / norm_squared == half*t
            for g in (j, conjugate(j)):
                w = multiply(g, y)
                assert dot(v, w) / norm_squared == half*t
                expected = t if g == p else -half*t
                assert dot(x, w) / norm_squared == expected

                w = multiply(y, g)
                assert dot(v, w) / norm_squared == half*t
                oriented_f = canonical_f if p == g else -canonical_f
                expected = t/4 - Fraction(3, 4)*oriented_f
                overlap = dot(x, w) / norm_squared
                assert overlap == expected
                if overlap > 0:
                    assert 4*overlap/t > Fraction(10, 3)
        alternate_f = (2 + 5*t) / (3*(1 + 2*t))
        assert abs(canonical_f) in {1, alternate_f}
    print('Verified both mixed branches and all sign choices, plus both same-side overlaps, at t=1/5.')

if __name__ == "__main__":
    verify()
    verify_witness_grid()
    verify_quadratic_spectra()
    verify_fixed_clock_latitude()
    verify_fixed_clock_corner_closure()
