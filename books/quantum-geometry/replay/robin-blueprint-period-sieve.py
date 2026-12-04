"""Certify strict Robin positivity for rooted blueprint periods of at most five frames.

Run python3 robin-blueprint-period-sieve.py. The sentinel is 1, the initial
vertex offset is 0, and only raw endpoints greater than 5040 are considered.
Hertlein's Theorems 1 and 2 and Axler's Theorem 3 give the necessary divisors.
"""

from itertools import product
from math import gcd


PRIMES = (3, 5, 7, 11, 13, 17, 19, 23)
TWO_POWER = 2**20


def candidate_words(length):
    """All rooted rotations containing the required cyclic substring 21|21|21."""
    words = set()
    for extra in product(range(64), repeat=length - 3):
        word = (21, 21, 21) + extra
        for start in range(length):
            words.add(word[start:] + word[:start])
    return words


def arithmetic_period(word):
    """Translate from the sentinel until the cyclic vertex offset returns to 0."""
    gates = []
    offset = 0
    for _ in range(3):
        for gate in word:
            converted = 0
            for shift in (4, 2, 0):
                branch = (gate >> shift) & 3
                if branch == 0:
                    digit = 3
                else:
                    offset = (offset + branch - 1) % 3
                    digit = offset
                converted = 4 * converted + digit
            gates.append(converted)
        if offset == 0:
            return gates
    raise AssertionError("the three cyclic vertex offsets did not close")


def zero_hits(start, multiplier, increment, prime):
    """Return the congruence class of iteration counts yielding zero, if any."""
    first = residue = start % prime
    hit = None
    for step in range(1, prime + 1):
        if residue == 0:
            hit = step - 1
        residue = (multiplier * residue + increment) % prime
        if residue == first:
            return None if hit is None else (hit, step)
    raise AssertionError("an invertible affine map must close its orbit")


def intersect(left, right):
    a, m = left
    b, n = right
    common = gcd(m, n)
    if (b - a) % common:
        return None
    scale = n // common
    offset = (b - a) // common * pow(m // common, -1, scale) % scale
    return a + m * offset, m * scale


def certify(length):
    words = candidate_words(length)
    survivors = [0] * len(PRIMES)
    for word in words:
        gates = arithmetic_period(word)
        size = len(gates)
        multiplier = 64**size
        addresses = [1]
        for digit in gates + gates:
            addresses.append(64 * addresses[-1] + digit)

        for phase in range(size):
            start = addresses[phase]
            following = addresses[phase + size]
            # Since size >= 4, all positive iterations have the same last
            # 20 bits. The initial endpoint either shares those bits (phase
            # >= 4) or is smaller than 2**20, and hence cannot be divisible.
            if following % TWO_POWER:
                assert start % TWO_POWER
                continue
            increment = following - multiplier * start
            indices = (0, 1)
            for i, prime in enumerate(PRIMES):
                hits = zero_hits(start, multiplier, increment, prime)
                if hits is None:
                    break
                indices = intersect(indices, hits)
                if indices is None:
                    break
                survivors[i] += 1
    print(f"period={length}  rooted_words={len(words)}  surviving_phases={survivors}")
    if survivors[-1]:
        raise ArithmeticError("some phases still pass every necessary divisor")


if __name__ == "__main__":
    # For shorter periods the cyclic substring forces the all-21 word.
    # Its arithmetic digits are all zero, so every endpoint is a power of 2.
    assert arithmetic_period((21,)) == [0]
    print(f"periods=1..3  only_candidate=all-21  missing_prime=3  primes={PRIMES}")
    certify(4)
    certify(5)
