from math import isqrt

scale = 10**16
subdivisions = 128
rows = 515

def ceil_ratio(a, b):
    return (a + b - 1) // b

def mul_hi(a, b):
    return ceil_ratio(a * b, scale)

def mul_lo(a, b):
    return a * b // scale

def div_hi(a, b):
    return ceil_ratio(a * scale, b)

def sqrt_hi(a):
    return isqrt(scale * a) + 1

# Enclose the endpoints of both logarithmic grids.
lower, upper = [scale], [scale]
for _ in range(2700):
    lower.append(lower[-1] * subdivisions // (subdivisions + 1))
    upper.append(ceil_ratio(upper[-1] * subdivisions, subdivisions + 1))

total = rectangles = 0
for i in range(rows):
    z, z_low = upper[i], lower[i + 1]
    w = mul_hi(z, z)
    v = mul_hi(w, w)
    w_low = mul_lo(z_low, z_low)
    v_low = mul_lo(w_low, w_low)
    mu_low = 3 * scale + 4 * v_low
    q_low = v_low * scale // (3 * scale + 6 * v + 4 * mul_hi(v, v))
    assert upper[-1] < q_low

    pivot = 2 * scale + 2 * w if w <= scale // 2 else 6 * scale
    A = div_hi(mul_hi(mul_hi(pivot, scale + v), z), 3 * scale + 3 * v_low)
    p = min(scale, div_hi(mul_hi(mul_hi(v, 3 * scale + 2 * v), scale + v), mu_low))
    s = min(scale, div_hi(mul_hi(mul_hi(v, 2 * v + p), scale + v), mu_low))
    f_low = z_low * scale // (scale + v)
    a = mul_hi(w, z)
    root_p, root_s = sqrt_hi(p), sqrt_hi(s)
    for j, y in enumerate(upper):
        if y < q_low:
            break
        u, u_low = 2 * y, 2 * lower[j + 1]
        X = u * u + a * a
        d = isqrt(X * scale * scale // (X + f_low * f_low)) + 1
        r = ceil_ratio(a * d, u_low)
        cross = scale // 2 if r >= scale else ceil_ratio(r * scale * scale, scale * scale + r * r)
        total += min(scale // 2, mul_hi(A, u) + cross + mul_hi(root_p, d) + root_s)
        rectangles += 1

z = upper[rows]
z2 = mul_hi(z, z)
z3 = mul_hi(z, z2)
z5 = mul_hi(z2, z3)
tail = 3 * z + z3 + z5 + 31 * z2
# Upper bound for log(129/128) from the first three alternating terms.
area_num = (6 * subdivisions**2 - 3 * subdivisions + 2)**2
area_den = (6 * subdivisions**3)**2
enclosure = ceil_ratio(442 * (ceil_ratio(total * area_num, area_den) + tail), 1000)
assert 1000 * enclosure < 1417 * scale
print(rectangles, total, tail, enclosure)
