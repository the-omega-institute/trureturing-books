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

## Binomial moments and the equal-weight preparation count {#haar-count-padic-binomial}

`ARGUED` Suppose an equal-weight list of $N$ frames integrates polynomials of degree at most $B$ in the rotation entries exactly. For the rational loops the entries lie in $\mathbb Z[1/5]$, so take any odd prime $p\ne5$. For the fixed $m=2$ rounded loops put $K=F'=\mathbb Q(\sqrt{3},\sqrt{14},\sqrt{1+s^2})$, where $s$ is the sine of the rounding angle. The entries lie in $\mathcal O_K[1/D]$ with $D=5^4\cdot2251879892501^8$. Take a prime $p\nmid 2D$ that splits completely in this degree-eight multiquadratic field and use an embedding $K\hookrightarrow\mathbb Q_p$. In both cases $x=(1+R_{33})/2$ belongs to $\mathbb Z_p$ at every node and is uniform on $[0,1]$ under Haar probability. [Parameters and denominator for the fixed rounded loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words)

The polynomial $\binom{x}{k}$ takes integer values at nonnegative integers, so by density and continuity it maps $\mathbb Z_p$ into $\mathbb Z_p$. Put $c_k=\int_0^1\binom{x}{k}\,dx$. Integrating $(1+t)^x$ coefficient by coefficient gives

$$
\sum_{k\ge0}c_kt^k=\frac{t}{\log(1+t)}
=\left(1+\sum_{j\ge1}\frac{(-1)^j}{j+1}t^j\right)^{-1}.
$$

For $j\ge1$, we have $v_p(j+1)\le j/(p-1)$, with equality only at $j=p-1$. Indeed, if $a=v_p(j+1)>0$, then $j\ge p^a-1\ge a(p-1)$, with the second inequality strict for $a>1$. In the reciprocal series, each product of total degree $k$ has valuation at least $-k/(p-1)$. When $k=b(p-1)$, only the product of $b$ factors of degree $p-1$ attains that valuation. Thus $v_p(c_{b(p-1)})=-b$. Take $b=\lfloor B/(p-1)\rfloor$. Exactness makes $Nc_{b(p-1)}$ a sum of $p$-adic integers at the nodes, so

$$
v_p(N)\ge\left\lfloor\frac{B}{p-1}\right\rfloor .
$$

This is the largest denominator exponent detectable by an integer-valued polynomial in this coordinate through degree $B$. Extend the rational moment functional $\mathbb Q_p$-linearly. If $f\in\mathbb Q_p[x]$ is integer-valued on $\mathbb Z_p$, the coefficient of $\binom{x}{k}$ in its Newton expansion is the forward difference $(\Delta^k f)(0)\in\mathbb Z_p$. For $k\le B$ every $v_p(c_k)\ge-b$, and the single binomial above attains equality.

Sum the exponents with weights $\log p$. Taking floors costs at most $\sum_{p\le B+1}\log p=O(B)$. For the rational loops, omitting $2,5$ still gives $\sum_{p\le B+1}\log p/(p-1)=\log B+O(1)$. For the rounded loops, the three independent quadratic characters are simultaneously $1$ on one eighth of the reduced residue classes modulo the fixed conductor. The prime number theorem in those progressions and partial summation give $\tfrac{1}{8}\log B+O_{K,D}(1)$ for the same weighted sum after omitting $p\mid 2D$. The resulting bounds are

$$
\begin{aligned}
\log N &\ge B\log B-O(B) && \text{(rational loops)},\\
\log N &\ge \tfrac{1}{8} B\log B-O_{K,D}(B) && \text{(fixed rounded loops)}.
\end{aligned}
$$

These arithmetic bounds hold unconditionally. For the same-clock comparisons at integer bandwidth $L\ge2$, take $B=2L$, since all rotation-entry polynomials of degree at most $B$ belong to $V_B$. [Energy exactness and prefix moments](appendix-a-rational-orthogonal-gates.md#ou-s3-native-exact-energy-moments) · [Classical prime-counting estimates](https://dlmf.nist.gov/27.12)

## Congruence obstructions for fixed-depth preparation {#haar-count-fixed-depth}

`ARGUED` Let $g,h$ be the rational loop rotations in the common base frame and put $P=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$. Substituting the two quaternion lifts into the rotation formula over $\mathbb Z[1/5]$ gives

$$
g\equiv\begin{pmatrix}0&3&0\\0&0&3\\1&0&0\end{pmatrix},\quad
h\equiv\begin{pmatrix}0&1&0\\0&0&3\\3&0&0\end{pmatrix}\pmod4,
\qquad g\equiv h\equiv P\pmod3.
$$

For each depth-$n$ forward word with rotation $X$, the matrix $Y=XP^{-n}$ is diagonal with signs modulo $4$ and satisfies $Y\equiv I\pmod3$. Suppose an equal-weight list of $N$ such words integrates $V_{2J}$ exactly, where $J\ge1$. The count includes repetitions.

Right multiplication by $P^{-n}$ preserves Haar probability and $V_{2J}$, so we can test the moments of $Y$ directly. Its off-diagonal entries are multiples of $4$ and its diagonal entries are odd. Column orthogonality gives $Y_{12}+Y_{21}\equiv0\pmod8$, and $2Y_{21}\equiv0\pmod8$. Thus $T=(Y_{12}-Y_{21})/8$ belongs to $\mathbb Z_2$ at the nodes. Under Haar probability, $Y_{12}-Y_{21}=\pm4wz$ for a uniform unit quaternion $(w,x,y,z)$ on $S^3$. The odd moments of $T$ vanish. For even $k$ the sphere moment formula gives

$$
M_k=\int T^k\,d\mu=\frac{((k-1)!!)^2}{2^{2k}(k+1)!},
\qquad v_2(M_k)=s_2(k)-3k .
$$

Here $s_2(k)$ is the binary digit sum, $v_2(k!)=k-s_2(k)$, and $k+1$ is odd. Adding one increases the digit sum by at most one, so the valuations of the nonzero moments decrease strictly over even degrees. The falling factorial $(2J)!\binom{T}{2J}$ is monic with integer coefficients. Only its top term attains the least valuation after integration. Dividing by $(2J)!$ and using $s_2(2J)=s_2(J)$ gives

$$
v_2\left(\int\binom{T}{2J}\,d\mu\right)=-8J+2s_2(J),
\qquad v_2(N)\ge8J-2s_2(J).
$$

At $3$, the unit length of the third column gives $(Y_{33}-1)(Y_{33}+1)=-Y_{13}^2-Y_{23}^2$. Since $Y\equiv I\pmod3$, the right side is divisible by $9$ and $Y_{33}+1$ is a unit. Thus $U=(Y_{33}-1)/9$ belongs to $\mathbb Z_3$ at the nodes. Under Haar probability $U$ is uniform on $[a,0]$ with $a=-2/9$, so its degree-$j$ moment is $a^j/(j+1)$.

To compare the integrated terms of $k!\binom{U}{k}$, let $E_d(k)$ be the elementary symmetric sum of degree $d$ in $0,\ldots,k-1$. From $E_0=1$ and $E_d(k+1)-E_d(k)=kE_{d-1}(k)$, induction gives a polynomial $E_d$ of degree at most $2d$. Its values at nonnegative integers, hence its Newton coefficients, are integers. Thus $(2d)!E_d(X)\in\mathbb Z[X]$. For $d\ge1$, the zero $E_d(d-1)=0$ gives the factor $X-d+1$ over $\mathbb Z$. Evaluating at $X=k$ controls the denominator of each lower term. For $1\le d\le k$,

$$
\begin{aligned}
v_3\left(E_d(k)\frac{a^{k-d}}{k-d+1}\right)
 &\ge -2(k-d)-v_3((2d)!)\\
 &> -2k \ge v_3\left(\frac{a^k}{k+1}\right),
\end{aligned}
$$

since $v_3((2d)!)=\sum_{i\ge1}\lfloor 2d/3^i\rfloor\le d<2d$. Only the leading term attains the least valuation. After division by $k!$, the binomial moment therefore has valuation exactly $-2k-v_3((k+1)!)$. Taking $k=2J$ and using integrality at the nodes gives

$$
v_3(N)\ge4J+v_3((2J+1)!).
$$

Through degree $2J$ these exponents are optimal for univariate integer-valued tests in $T$ and $U$, respectively. For $T$, every nonzero power moment in a lower-degree falling factorial has valuation above $v_2(M_{2J})$, and its factorial divisor has valuation at most $v_2((2J)!)$. For $U$, the binomial moment denominator exponents increase strictly with degree. Newton expansion extends both bounds to every integer-valued polynomial in the respective coordinate. The same rational prefix list satisfies these two bounds together with the binomial divisibility conditions for all $p\notin\{2,3,5\}$. Under the comparison-energy exactness hypothesis at integer bandwidth $L\ge2$, take $J=L$. [Binomial moments and the equal-weight preparation count](#haar-count-padic-binomial)

By the critical-line theorem and equidistribution of the ordinates, the height-$T$ gate-word law differs in total variation from the fair depth-$n$ word law by at most $C_{\mathrm{RH}}(2^n+1)/\log T$. In the range of the law, an error below $2^{-n}$ guarantees at least one zero ordinate representing each prescribed depth-$n$ word. The divisibility conditions apply to exact equal-weight lists formed from those words. [Finite-height gate-word law](ch03-s04-poisson-preparations-and-clock-readouts.md)

Return to the [native gate preparations](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators).
