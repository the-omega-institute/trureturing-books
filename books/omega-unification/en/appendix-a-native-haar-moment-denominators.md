# Haar moment denominators for equal-weight native gates

The denominators of Haar moments constrain equal-weight preparations.

`ARGUED` Let $\mu$ be normalized Haar measure on $SO(3)$. The least common denominator of the Haar integrals of integer-coefficient polynomials of degree at most $B\ge1$ in the rotation entries is

$$
H_B=\frac{\operatorname{lcm}(1,2,\ldots,B+1)}{2}.
$$

For constants, $H_0=1$.

The rotation entries are quadratic polynomials with integer coefficients in the coordinates of a unit quaternion. Sphere integration kills terms with an odd exponent. For $m=\sum_{i=0}^3 a_i\le B$, the remaining quaternion moments are

$$
\int_{S^3}\prod_{i=0}^3 q_i^{2a_i}\,d\sigma(q)
=\frac{\prod_{i=0}^3(2a_i-1)!!}{2^m(m+1)!},
$$

where $\sigma$ is normalized sphere measure and $(-1)!!=1$. For an odd prime power $q=p^r$, put $r_i=a_i\bmod q$. Rewriting the double factorials as $(2a_i)!/(2^{a_i}a_i!)$ and using Legendre's formula gives the contribution at $q$ to the denominator valuation

$$
\left\lfloor\frac{1+\sum_i r_i}{q}\right\rfloor
-\#\{i:r_i\ge(q+1)/2\}.
$$

If $t$ residues meet the threshold, then $1+\sum_i r_i\le1+(4+t)(q-1)/2<(t+2)q$, so the contribution is at most one. For $q>m+1$, the original denominator factorial contributes nothing and the net contribution is at most zero. The denominator exponent at an odd prime $p$ is therefore at most $\lfloor\log_p(B+1)\rfloor$. Under Haar measure $R_{33}$ is uniform on $[-1,1]$, so $\int R_{33}^{2j}\,d\mu=1/(2j+1)$. Taking $2j+1=p^r\le B+1$ attains each required odd prime power.

At the prime two, take $\omega^2+\omega+1=0$ and let $W$ have columns $(1,\omega,\omega^2)^{\mathsf T}$, $(1,\omega^2,\omega)^{\mathsf T}$, and $(1,1,1)^{\mathsf T}$. Then $W^{\mathsf T}W=3J$, where $J$ swaps the first two coordinates. Thus $W,W^{-1}$ have entries in $\mathbb Z[\omega,1/3]$. After dividing $W$ by $\sqrt3$, the basis has the same complex bilinear Gram matrix as the standard weight basis $(e_1+i e_2)/\sqrt2,(e_1-i e_2)/\sqrt2,e_3$. A complex orthogonal transformation relates the two. Reversing its overall sign if necessary gives determinant one and the same conjugation action. Zariski density of the real rotations extends conjugation invariance of Haar polynomial moments to this transformation. This lets us compute moments of $W^{-1}RW$ in the standard weight basis and return to the original entries with coefficients integral at two.

In the standard weight basis, the middle Euler rotation has matrix

$$
\begin{pmatrix}
x&x-1&s\\
x-1&x&s\\
-s&-s&2x-1
\end{pmatrix},
\qquad x=(1+\cos\theta)/2,\qquad s=\sqrt{2x(1-x)}.
$$

Averaging the two outer angles retains monomials whose total row weight and total column weight are both zero. A surviving monomial contains an even number of factors $s$, because the row and column counts of nonzero weights are each even. If any factors $s$ occur, the resulting polynomial has a factor $2$. With no factors $s$, the two weight constraints force even exponents for both $x$ and $x-1$, while $2x-1\equiv1\pmod2$. Thus the averaged polynomial has degree at most $B$, with even coefficients at odd powers. Integrating uniform $x\in[0,1]$ cancels at least one factor $2$ from each even denominator. Returning to the original matrix entries gives a denominator exponent at two of at most $\max(0,\lfloor\log_2(B+1)\rfloor-1)$.

If $r=\lfloor\log_2(B+1)\rfloor\ge2$, take $k=2^r-1$ and $a=(k-1)/2$. Take $a$ factors from each of the two charged diagonal entries and one from the zero-weight diagonal. Its Haar moment is

$$
\int_0^1x^{2a}(2x-1)\,dx=\frac{k-1}{k(k+1)}.
$$

The reduced denominator has $2$-part $2^{r-1}$. Since this moment is a linear combination of the original monomial moments with coefficients integral at two, at least one of those monomials attains that exponent.

Suppose an equal-weight list of $N$ entries integrates these polynomials exactly and its node matrices have entries in $\mathcal O_K[1/D]$ for a fixed number field $K$. Multiplying each Haar moment by $N$ gives an element of $\mathcal O_K[1/D]\cap\mathbb Q=\mathbb Z[1/D]$, since clearing powers of $D$ leaves a rational algebraic integer, which is an integer. Hence $\prod_{p\nmid D}p^{v_p(H_B)}$ divides $N$. The count $N$ includes repetitions. For the unrounded rational native loops, take $D=5$.

Return to the [native gate preparations](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators).
