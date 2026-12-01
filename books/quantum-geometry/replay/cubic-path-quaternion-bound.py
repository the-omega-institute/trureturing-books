"""Certify the finite width-three path-power witness in Appendix E.8.1.9.4."""

from fractions import Fraction as F
from math import comb

def quaternion(vector):
    n = 5000
    norm_squared = sum(component * component for component in vector)
    denominator = n * n + norm_squared
    return (F(n * n - norm_squared, denominator),
            *(F(2 * n * component, denominator) for component in vector))

def dot(left, right):
    return sum(x * y for x, y in zip(left, right))

def multiply(left, right):
    a, x, y, z = left
    b, u, v, w = right
    return (a*b - x*u - y*v - z*w,
            a*u + b*x + y*w - z*v,
            a*v + b*y + z*u - x*w,
            a*w + b*z + x*v - y*u)

def conjugate(value):
    return (value[0], *(-component for component in value[1:]))

A, B, C = (quaternion(vector) for vector in
           ((0, 0, 2768), (-894, -97, 9040), (-58597, -6369, -5376)))
w = F(29, 800)
defect_upper = F(2849, 20000)
spectral_upper = F(98633, 100000)
face_cosines = (dot(multiply(A, A), B), dot(multiply(A, B), C),
                dot(multiply(B, A), C))
assert 1 > min(face_cosines) > 1 - defect_upper**2/2 + defect_upper**4/24
Ainv = conjugate(A)
Q = multiply(C, multiply(Ainv, multiply(Ainv, Ainv)))
Q_rotated = multiply(multiply(A, Q), Ainv)
assert dot(Q[1:], Q[1:])**2 > dot(Q[1:], Q_rotated[1:])**2

# Ascending power coefficients of D and of each coordinate of H.
D = [spectral_upper + w*B[0], 3*(1-w)*C[0], -2*w*B[0], -4*(1-w)*C[0]]
H = [[-(1-w)*C[j], 2*w*B[j], 4*(1-w)*C[j]] for j in (1, 2, 3)]
assert spectral_upper > w * abs(B[0]) + (1-w) * abs(C[0])
P = [F(0) for _ in range(7)]
for i, left in enumerate(D):
    for j, right in enumerate(D):
        P[i+j] += left * right
for coordinate in H:
    for i, left in enumerate(coordinate):
        for j, right in enumerate(coordinate):
            P[i+j] -= left * right
            P[i+j+2] += left * right

def bernstein_coefficients(lo, hi):
    local = [(hi-lo)**i * sum(P[j]*comb(j,i)*lo**(j-i) for j in range(i,7))
             for i in range(7)]
    return [sum(local[i]*F(comb(k,i),comb(6,i)) for i in range(k+1))
            for k in range(7)]

minimum = min(min(bernstein_coefficients(F(i,64)-1,F(i+1,64)-1))
              for i in range(128))
assert minimum > F(1, 10000000)
count = 2000
radius = F(827, 5000)
assert 3 * radius**2 > 4 * defect_upper**2
cosine_bound = 1 - radius**2 / 2 + radius**4 / 24 - radius**6 / 720
window_bound = 1 - 9 * F(22, 7)**2 / (2 * (count + 1)**2)
assert cosine_bound * window_bound > spectral_upper + F(1, 100000)
print("Certified lower bound for R/e:", radius / defect_upper)
print("Minimum Bernstein coefficient:", minimum)
