"use strict";

// Run with Node.js. All powers in the determinant bound use exact integers.
import assert from "node:assert/strict";
const labels = 11;
const prime = 503; // Every relevant nonzero integer determinant has magnitude at most 500.
const ones = Array(labels).fill(1);
const shores = [];
function choose(indices, start) {
    if (indices.length === 5) {
        shores.push(indices);
        return;
    }
    for (let i = start; i <= labels - (5 - indices.length); ++i) {
        choose([...indices, i], i + 1);
    }
}
choose([], 0);
assert.equal(shores.length, 462);

const inverses = [0, 1];
for (let x = 2; x < prime; ++x) {
    inverses[x] = prime - Math.floor(prime / x) * inverses[prime % x] % prime;
}

function rankWithOnes(rows) {
    const pivots = [ones];
    let rank = 1;
    for (const shore of rows) {
        const row = Array(labels).fill(0);
        for (const i of shore) row[i] = 1;
        for (let j = 0; j < labels; ++j) {
            const pivot = row[j];
            if (pivot === 0) continue;
            if (!pivots[j]) {
                pivots[j] = row.map(x => x * inverses[pivot] % prime);
                ++rank;
                break;
            }
            for (let k = j; k < labels; ++k) {
                row[k] = (row[k] + prime * prime - pivot * pivots[j][k]) % prime;
            }
        }
        if (rank === labels) break;
    }
    return rank;
}

function shoreSum(profile, shore) {
    const [a, b, c, d, e] = shore;
    return profile[a] + profile[b] + profile[c] + profile[d] + profile[e];
}

// For S = 11 sum b_i^2 - (sum b_i)^2, the projected volume bound gives
// S (99 S)^9 <= 10 [10 (30 S - D^2)]^9. Record an inclusive range.
function allowedSquares(D, K, total) {
    let low = Infinity;
    let high = -1;
    for (let squares = Math.ceil(total * total / labels); squares <= K * total; ++squares) {
        const spread = BigInt(labels * squares - total * total);
        const residual = 30n * spread - BigInt(D * D);
        if (residual > 0n && spread * (99n * spread) ** 9n <= 10n * (10n * residual) ** 9n) {
            low = Math.min(low, squares);
            high = squares;
        }
    }
    return [low, high];
}

function enumerate(D, n) {
    const K = (D + 5 * n) / 14;
    const total = 5 * K - n;
    const [low, high] = allowedSquares(D, K, total);
    if (high < low) return 0;
    const profile = Array(labels).fill(0); // b_0 = 0. Fill the other ten in sorted order.
    let tested = 0;
    function fill(pos, floor, remaining, squares) {
        if (pos === labels) {
            if (remaining === 0 && low <= squares && squares <= high) {
                ++tested;
                const rows = shores.filter(s => shoreSum(profile, s) === K);
                assert.ok(rankWithOnes(rows) < labels, 'full-rank profile in the open gap');
            }
            return;
        }
        const slots = labels - pos;
        if (remaining < slots * floor || remaining > slots * K) return;
        // The minimum comes from entries differing by at most one. The maximum
        // puts as much mass as possible at K, with the remaining entries at floor.
        const mean = Math.floor(remaining / slots);
        const extra = remaining % slots;
        const minimum = slots * mean * mean + extra * (2 * mean + 1);
        if (squares + minimum > high) return;
        let maximum = slots * floor * floor;
        if (floor < K) {
            const excess = remaining - slots * floor;
            const packed = Math.floor(excess / (K - floor));
            const rest = excess % (K - floor);
            maximum += packed * (K * K - floor * floor) + rest * (2 * floor + rest);
        }
        if (squares + maximum < low) return;
        for (let value = Math.max(floor, remaining - (slots - 1) * K); value <= mean; ++value) {
            profile[pos] = value;
            fill(pos + 1, value, remaining - value, squares + value * value);
        }
    }
    fill(1, 0, total, 0);
    return tested;
}

let tested = 0;
for (let D = 1; D <= 500; ++D) {
    for (let n = 1; 37 * n < D; ++n) {
        if ((D + 5 * n) % 14 === 0) tested += enumerate(D, n);
    }
}
assert.equal(tested, 1291927);

// At the endpoint the weights have common denominator 74. The ten listed
// shores each have weight 37/74. Their indicators and the constant row are independent.
const numerators = [8, 8, 8, 8, 7, 7, 7, 6, 5, 5, 5];
const witness = [
    [1,2,3,4,9], [1,2,3,4,10], [1,2,3,4,11], [1,2,3,5,8], [1,2,3,6,8],
    [1,2,3,7,8], [1,2,4,5,8], [1,2,5,6,7], [1,3,4,5,8], [2,3,4,5,8],
].map(s => s.map(i => i - 1));
assert.equal(numerators.reduce((a, b) => a + b), 74);
assert.ok(witness.every(s => shoreSum(numerators, s) === 37));
assert.equal(new Set(witness.flat()).size, labels);
assert.equal(rankWithOnes(witness), labels);
console.log(tested, "profiles in the open gap, zero of full rank; endpoint rank 11");
