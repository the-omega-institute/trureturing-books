"""Certify fixed-start midpoint phase variance and exact slope return counts.

Run with Python 3. The two reported intervals are in units of (log 2)^2.
The root cells, child intersections and return graph use exact cubic arithmetic.
"""

from collections import Counter, defaultdict, deque
from functools import lru_cache
from itertools import accumulate
from typing import NamedTuple

# A triple represents a+b*beta+c*beta^2. Tile lengths and offsets are in
# quarter units, so the initial origin (beta^2-1)/4 has integral coordinates.
ZERO = (0, 0, 0)
WEIGHT = {"A": (4, 0, 0), "B": (-4, 4, 0), "C": (-4, -4, 4)}
IMAGE = {"A": "ABACABABACABA", "B": "ABACABACABA", "C": "ABACABA"}
DEN = 10**19
BETA_LO = 18392867552141611325
BETA_HI = BETA_LO + 1
UNIT = 1 << 70


def add(left, right):
    return tuple(a + b for a, b in zip(left, right))


def subtract(left, right):
    return tuple(a - b for a, b in zip(left, right))


def twice(value):
    return tuple(2 * x for x in value)


def inflate(value):
    for _ in range(4):
        a, b, c = value
        value = (c, a + c, b + c)
    return value


def prefixes(word, origin=ZERO):
    return list(accumulate((WEIGHT[x] for x in word), add, initial=origin))


@lru_cache(None)
def cubic_bounds(triple):
    """Enclose a field element with common denominator DEN squared."""
    a, b, c = triple
    linear = (b * BETA_LO, b * BETA_HI)
    quadratic = (c * BETA_LO**2, c * BETA_HI**2)
    base = a * DEN**2
    return (base + min(linear) * DEN + min(quadratic),
            base + max(linear) * DEN + max(quadratic))


def positive(triple):
    if triple == ZERO:
        return False
    lower, upper = cubic_bounds(triple)
    assert lower > 0 or upper < 0, "increase beta precision for this comparison"
    return lower > 0


def overlaps(x, y, offset):
    return (positive(add(twice(WEIGHT[x]), offset))
            and positive(subtract(WEIGHT[y], offset)))


def graph():
    # For 20<u<30, kappa >= 1 and w_X > 1/2 give these root-index bounds.
    # Including the entire root cells gives a superset of the required seeds.
    word = "A"
    while len(word) < 121:
        word = "".join({"A": "AB", "B": "AC", "C": "A"}[x] for x in word)
    origins = prefixes(word, (-1, 0, 1))
    seeds = set()
    for i in range(61):
        for j in range(121):
            offset = subtract(twice(origins[i]), origins[j])
            if overlaps(word[i], word[j], offset):
                seeds.add((word[i], word[j], offset))

    starts = {x: prefixes(children) for x, children in IMAGE.items()}
    assert all(starts[x][-1] == inflate(WEIGHT[x]) for x in IMAGE)
    pending = deque(sorted(seeds))
    reached = set(seeds)
    outgoing = {}
    while pending:
        state = pending.popleft()
        x, y, offset = state
        edges = []
        for i, child_x in enumerate(IMAGE[x]):
            base = add(inflate(offset), twice(starts[x][i]))
            for j, child_y in enumerate(IMAGE[y]):
                child_offset = subtract(base, starts[y][j])
                if overlaps(child_x, child_y, child_offset):
                    child = (child_x, child_y, child_offset)
                    edges.append((child, i, j))
                    if child not in reached:
                        reached.add(child)
                        pending.append(child)
        outgoing[state] = edges
    return seeds, outgoing


def visit(start, neighbors):
    found = {start}
    pending = [start]
    while pending:
        for target in neighbors[pending.pop()]:
            if target not in found:
                found.add(target)
                pending.append(target)
    return found


class Interval(NamedTuple):
    """Outward-rounded endpoints, in units of 2^-70."""
    lo: int
    hi: int

    @classmethod
    def integer(cls, n):
        return cls(n * UNIT, n * UNIT)

    @classmethod
    def cubic(cls, triple):
        lo, hi = cubic_bounds(triple)
        return cls(lo * UNIT // DEN**2, -(-hi * UNIT // DEN**2))

    def __add__(self, other):
        return Interval(self.lo + other.lo, self.hi + other.hi)

    def times_integer(self, n):
        a, b = n * self.lo, n * self.hi
        return Interval(min(a, b), max(a, b))

    def __mul__(self, other):
        products = [x * y for x in self for y in other]
        return Interval(min(products) // UNIT, -(-max(products) // UNIT))

    def divide_positive(self, other):
        assert other.lo > 0
        inverse = Interval(UNIT**2 // other.hi, -(-UNIT**2 // other.lo))
        return self * inverse


def cell_width(state):
    """Eight times the unscaled width; the common factor cancels in ratios."""
    x, y, offset = state
    first = Interval.cubic(twice(WEIGHT[x]))
    second = Interval.cubic(subtract(WEIGHT[y], offset))
    left = Interval.cubic(offset).times_integer(-1)
    return Interval(min(first.lo, second.lo) - max(0, left.hi),
                    min(first.hi, second.hi) - max(0, left.lo))


def transition(states, outgoing):
    index = {state: i for i, state in enumerate(states)}
    widths = [cell_width(state) for state in states]
    growth = Interval.cubic(inflate((1, 0, 0)))
    rows = []
    for i, state in enumerate(states):
        counts = Counter(index[child] for child, _, _ in outgoing[state])
        denominator = growth * widths[i]
        row = [(j, widths[j].times_integer(count).divide_positive(denominator))
               for j, count in sorted(counts.items())]
        assert sum(p.lo for _, p in row) <= UNIT <= sum(p.hi for _, p in row)
        rows.append(row)
    return rows, widths


def step(rows, vector):
    return [sum((prob * vector[j] for j, prob in row), Interval.integer(0))
            for row in rows]


def after(rows, vector, steps):
    for _ in range(steps):
        vector = step(rows, vector)
    return vector


def hull(values):
    return Interval(min(v.lo for v in values), max(v.hi for v in values))


def variance(rows, rewards):
    lags = 32
    f = [Interval.integer(r) for r in rewards]
    future = f
    score = [x * x for x in f]
    for _ in range(1, lags):
        future = step(rows, future)
        score = [s + (x * y).times_integer(2) for s, x, y in zip(score, f, future)]
    residual = hull(step(rows, future))
    tail = 12000 * (max(rewards) - min(rewards)) * (residual.hi - residual.lo)
    mean = hull(after(rows, f, 32))
    history = hull(after(rows, score, 32)) + (mean * mean).times_integer(1 - 2 * lags)
    return Interval(history.lo - tail, history.hi + tail)


def slope_return_counts(outgoing):
    """Count interior joint returns with prescribed total digit reward."""
    scores = {
        "A": {2: 0, 4: 0, 8: 0, 10: 0, 3: 1, 5: 1, 7: 1, 9: 1},
        "B": {2: 0, 4: 0, 6: 0, 8: 0, 3: 1, 5: 1, 7: 1},
        "C": {2: 0, 4: 0, 3: 1},
    }
    weighted = {}
    for state, edges in outgoing.items():
        left, right, _ = state
        weighted[state] = [
            (child, 2 * scores[right][j] - scores[left][i])
            for child, i, j in edges if i in scores[left] and j in scores[right]
        ]

    start = ("A", "B", (-5, 0, 1))
    counts = {start: Counter({0: 1})}
    for _ in range(128):
        following = defaultdict(Counter)
        for state, totals in counts.items():
            for child, reward in weighted[state]:
                target = following[child]
                for score, number in totals.items():
                    target[score + reward] += number
        counts = following
    return counts[start][-16], counts[start][104]


def certify():
    def polynomial(n):
        return n**3 - n**2 * DEN - n * DEN**2 - DEN**3

    assert polynomial(BETA_LO) < 0 < polynomial(BETA_HI) and BETA_LO > DEN
    seeds, outgoing = graph()
    states = sorted(outgoing)
    forward = {s: {child for child, _, _ in edges} for s, edges in outgoing.items()}
    backward = {s: set() for s in states}
    for source, neighbors in forward.items():
        for dest in neighbors:
            backward[dest].add(source)
    assert len(visit(states[0], forward)) == len(visit(states[0], backward)) == len(states)
    edges = [edge for targets in outgoing.values() for edge in targets]
    resets = sum(i == j == 3 and child[:2] == ("C", "C") for child, i, j in edges)
    assert (len(seeds), len(states), len(edges), resets) == (59, 90, 977, 4)
    print(f"{len(seeds)} seed states, {len(states)} reachable states, "
          f"{len(edges)} labelled edges, {resets} simultaneous resets")

    rows, widths = transition(states, outgoing)
    anchor = max(range(len(states)), key=lambda i: widths[i].lo)
    atom = [Interval.integer(int(i == anchor)) for i in range(len(states))]
    assert min(v.lo for v in after(rows, atom, 6)) * 1000 >= UNIT
    fixed = variance(rows, [2 * int(y != "A") - int(x != "A") for x, y, _ in states])
    generic = variance(rows, [int(x != "A") for x, _, _ in states]).times_integer(5)
    for label, result, expected in (("fixed", fixed, (1107283, 1107284)),
                                    ("generic", generic, (1138071, 1138072))):
        bounds = (result.lo * 10**6 // UNIT, -(-result.hi * 10**6 // UNIT))
        assert bounds == expected
        print(f"{label} normalized variance in [{bounds[0]}, {bounds[1]}] / 1000000")


    low, high = slope_return_counts(outgoing)
    assert low > 7 * 10**58 and high > 3 * 10**61
    assert BETA_HI**4 * 100 < 1145 * DEN**4
    assert (7 * 10**58)**500 * 100**(128 * 217) > 1145**(128 * 217)
    print(f"128-step returns with scores -16 and 104: {low}, {high}")


if __name__ == "__main__":
    certify()
