from fractions import Fraction
from itertools import product


def gap_coefficients(discount):
    divisor = 1 - discount**2
    diagonal = (1 + discount**2) / (2 * divisor)
    neighbor = discount / divisor
    assert diagonal - neighbor == (1 - discount) / (2 * (1 + discount))
    return diagonal, neighbor


def solve_periodic(strengths, discounts):
    size = len(strengths)
    coefficients = [gap_coefficients(discount) for discount in discounts]
    matrix = [[Fraction(0)] * (size + 1) for _ in range(size)]
    for index, strength in enumerate(strengths):
        left_diagonal, left_neighbor = coefficients[index - 1]
        right_diagonal, right_neighbor = coefficients[index]
        matrix[index][index] = strength + left_diagonal + right_diagonal
        matrix[index][(index - 1) % size] -= left_neighbor
        matrix[index][(index + 1) % size] -= right_neighbor
        matrix[index][-1] = strength
    for column in range(size):
        pivot = matrix[column][column]
        assert pivot > 0
        matrix[column] = [entry / pivot for entry in matrix[column]]
        for row in range(size):
            if row != column:
                multiple = matrix[row][column]
                matrix[row] = [
                    current - multiple * fixed
                    for current, fixed in zip(matrix[row], matrix[column])
                ]
    return [row[-1] for row in matrix]


uniform_cases = 0
for discount, strength, size in product(
    map(Fraction, ["1/8", "1/3", "2/3"]),
    map(Fraction, ["0", "1/9", "2/5", "3/2"]),
    [3, 5, 8],
):
    actual = solve_periodic([strength] * size, [discount] * size)
    diagonal, neighbor = gap_coefficients(discount)
    expected = strength / (strength + 2 * (diagonal - neighbor))
    assert actual == [expected] * size
    uniform_cases += 1

varying_cases = 0
for amplitude, base in product(map(Fraction, ["1/12", "1/8", "1/5", "1/3"]), [2, 3, 5]):
    size = 7
    discounts = [Fraction(1, base ** (1 + (index % 3))) for index in range(size)]
    strengths = [amplitude * ((index + base) % 4) for index in range(size)]
    change = [amplitude / (index + 2) for index in range(size)]
    actual = solve_periodic(strengths, discounts)
    larger = solve_periodic(
        [initial + increment for initial, increment in zip(strengths, change)],
        discounts,
    )
    delta = (1 - max(discounts)) / (1 + max(discounts))
    assert all(0 <= value <= later <= 1 for value, later in zip(actual, larger))
    difference = max(later - value for value, later in zip(actual, larger))
    assert difference <= max(change) / delta
    varying_cases += 1

print(f"{uniform_cases} exact periodic reductions and {varying_cases} exact perturbation bounds passed.")
