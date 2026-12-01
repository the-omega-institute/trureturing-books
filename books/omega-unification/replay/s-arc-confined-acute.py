from fractions import Fraction
from heapq import heappop, heappush
from itertools import product


def multiply(first, second):
    a, b, c, d = first
    e, f, g, h = second
    return (
        a * e - b * f - c * g - d * h,
        a * f + b * e + c * h - d * g,
        a * g - b * h + c * e + d * f,
        a * h + b * g - c * f + d * e,
    )


def conjugate(spinor):
    scalar, i, j, k = spinor
    return scalar, -i, -j, -k


def inner(first, second):
    return sum(x * y for x, y in zip(first, second, strict=True))


factors = [(1, *signs) for signs in product((-1, 1), repeat=3)]
gates = list(product(factors, map(conjugate, factors)))


def confined_acute_edges(spinor):
    norm = inner(spinor, spinor)
    for left, conjugate_right in gates:
        numerator = multiply(multiply(left, spinor), conjugate_right)
        if numerator[3] != 0:
            continue
        assert all(coordinate % 4 == 0 for coordinate in numerator)
        endpoint = tuple(coordinate // 4 for coordinate in numerator)
        overlap = Fraction(inner(spinor, endpoint), norm)
        if 0 < overlap < 1:
            yield endpoint, overlap


def best_reachable_products(start):
    weights = {}
    queue = [(-Fraction(1), start)]
    while queue:
        negative_product, spinor = heappop(queue)
        if spinor in weights:
            continue
        weights[spinor] = -negative_product
        for endpoint, overlap in confined_acute_edges(spinor):
            if endpoint not in weights:
                heappush(queue, (negative_product * overlap, endpoint))
    return weights


def check_special_midpoint():
    # Scale by four to keep the signed orbit integral.
    start = (8, -4, -4, 0)
    targets = {(8, 4, 4, 0), (-8, -4, -4, 0)}
    assert not any(endpoint in targets for endpoint, _ in confined_acute_edges(start))
    assert max(
        first_overlap * second_overlap
        for middle, first_overlap in confined_acute_edges(start)
        for endpoint, second_overlap in confined_acute_edges(middle)
        if endpoint in targets
    ) == Fraction(4, 9)
    optimal = best_reachable_products(start)
    assert len(optimal) == 24
    assert max(optimal[target] for target in targets) == Fraction(25, 54)


def check_generic_parameter(parameter):
    denominator = parameter.denominator
    numerator = parameter.numerator
    scalar = denominator ** 2 + numerator ** 2
    i = numerator * denominator
    j = denominator ** 2
    start = (4 * scalar, -4 * i, -4 * j, 0)
    targets = {(4 * scalar, 4 * i, 4 * j, 0), (-4 * scalar, -4 * i, -4 * j, 0)}
    pair_products = (scalar * i, i * j, j * scalar)
    largest = max(pair_products)
    rest = sum(pair_products) - largest
    optimal = best_reachable_products(start)
    if largest > rest:
        assert len(optimal) == 12
        expected = Fraction(largest ** 2 - rest ** 2, (scalar ** 2 + i ** 2 + j ** 2) ** 2)
        assert max(optimal.get(target, 0) for target in targets) == expected
    else:
        assert len(optimal) == 3
        assert all(target not in optimal for target in targets)


if __name__ == "__main__":
    check_special_midpoint()
    parameters = {Fraction(i, j) for i in range(1, 19) for j in range(1, 17)}
    parameters.remove(Fraction(1))
    for parameter in sorted(parameters):
        check_generic_parameter(parameter)
    print(f"Exact checks passed on {len(parameters)} generic parameters and the special midpoint.")
