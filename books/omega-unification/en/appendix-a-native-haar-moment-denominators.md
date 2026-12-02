# Haar Moments of Bilateral Gates and Denominators for Equal-Weight Preparations

## Full sixth moments from the identity spinor {#ou-native-projective-sixth-moment}

`MODEL` Start each run at the unit spinor $1$ and draw one ordered address $(a,b)$ to produce $q=a\bar b$. The eight native labels are $u_\alpha=(1+\alpha_1 i+\alpha_2 j+\alpha_3 k)/2$, with $\alpha\in\{-1,1\}^3$. The readout is the four-dimensional spinor line $\mathbb R q$, so $q$ and $-q$ give the same result. The gate acts by ternary transport $[a,z,b^{-1}]=az\bar b$. The AXIOM-Ω comparison between unit representatives is $\kappa(s,q)=\langle s,q\rangle^2$. A directed readout in three dimensions has its own input and probe. For example, start at $k$ and take a half turn about $i$ followed by a half turn about $j$. Taking both turns returns $k$, and taking just one gives $-k$. All four choices give the same three-dimensional line. The four-dimensional spinor line retains the entire rotation, while a three-dimensional direction line records the image of one probe. [OMEGA MATH §1.3](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/en/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)

`ARGUED` Let $T$ be the twelve Hurwitz lines and let $V$ be the four coordinate lines. Under quaternion multiplication modulo sign, $T$ is the tetrahedral rotation group and $V$ is its Klein four subgroup. The other eight lines have half-integral representatives. Let $M=\mathbb E[q^{\otimes6}]$, and let $M_H$ be the same tensor for normalized Haar measure on $S^3$. Use the tensor norm induced by the Euclidean inner product on four coordinates. **The minimum squared defect for the native addresses is $1/64$, with equality exactly when the twelve endpoint lines each have probability $1/12$.** The bound also applies to every finite native gate word from $1$. The addresses may be correlated across steps or chosen using a shared zero ordinate because all gate factors belong to the Hurwitz unit group.

Write $w_s$ for the mass on line $s$ and use unit representatives in inner products. The coordinate lines form one orthogonal group of four. The half-integral representatives with positive real part form two further orthogonal groups, distinguished by the product of the three imaginary signs. Across groups the absolute inner product is $1/2$. Thus each row of the Gram matrix $K_{st}=\kappa(s,t)^3$ has one $1$, three zeros and eight entries of $1/64$, for a row sum of $9/8$. The Haar sixth moment of a single coordinate is $5/64$. Rotation invariance gives $\langle s^{\otimes6},M_H\rangle=\|M_H\|^2=5/64$, so the squared defect is $w^{\mathsf T}Kw-5/64$. [OMEGA MATH §11.2, the factorial Haar functional](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/en/ch11-pi-free-haar-integration.md#sec-ch11-intrinsic-functional-and-recurrence)

Set $d_s=w_s-1/12$ and let $S_j$ be the sum of the differences in group $j$. Since $\sum_j S_j=0$ and $S_j^2\le4\sum_{s\text{ in group }j}d_s^2$, the row structure gives

$$
\|M-M_H\|^2=\frac1{64}+\sum_s d_s^2-\frac1{64}\sum_{j=1}^3S_j^2
\ \ge\ \frac1{64}+\frac{15}{16}\sum_s d_s^2.
$$

Addresses at even Hamming distance hit $V$, with eight preimages per line. Those at odd distance hit $T\setminus V$, with four per line. The existing reweighting assigns $1/96$ to each even address and $1/48$ to each odd address. Every row and column has four addresses of each parity, so both marginals are uniform at $1/8$ and $p(a,b)=p(b,a)$. With all 64 addresses equally likely, each coordinate line has mass $1/8$ and each remaining line has mass $1/16$. Substitution gives squared defect $13/512$. Concentrating all the mass on any one line gives squared defect $59/64$. Under uniform line weights, $\mathbb E q_i^4=1/8$ and $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$. Sign symmetry kills every quartic term with an odd exponent. This matches the full fourth tensor and gives mean square $1/3$ for each entry of the conjugation rotation. The joint moments of three sections in §38.18.3 use meridional directions on $S^2$. [The Geometric Intuition of Quantum Computing §38.18.3, reweighting and section moments](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-curvature-moments)

The squared fidelities of the same endpoint to the twelve reference lines give the scalar reading

$$
F(q)=\frac1{12}\sum_{t\in T}\kappa(t,q)^3-\frac5{64}.
$$

Summing sixth powers of the projections onto the twenty-four doubled Hurwitz units counts each line twice and multiplies each term by $2^6$. Thus $F$ is the source definition `moment` divided by $1536$, with $5/64$ subtracted. The existing kernel proof gives invariance under finite native words and enters the comparison of the direct and broken routes [@thm-ou-hurwitz-endpoint-coincidence]. The row sum above gives $F=1/64$ on every native endpoint line. Its Haar mean is zero. [Invariant for native gate words](https://github.com/the-omega-institute/trureturing/blob/856829aa1fd7065ff79300b7768a5ad7afc00f4f/D5/S3/Geometry/UnitQuaternions/HurwitzEndpointMoment.lean#L88).

`MODEL` Suppose each squared fidelity in the same calibrated frame has absolute error at most $\eta$. Clip the readings to $[0,1]$ and the error in $F$ is at most $3\eta$. Clipping can only shrink the error, and the cube has derivative at most $3$ on that interval. The two-window formula in C.10 recovers the prime-power masses $\Lambda(8)/\sqrt8$ and $\Lambda(9)/3$ with maximum-norm inverse gain $7/4$. Using these two masses as input to a gate preparation requires a specified and calibrated map to address probabilities. Any such map that produces native words from $1$ obeys the same defect bound. A physical readout error bound, elapsed arc-body times and orthogonal joins each require their own evidence. [Two-window readings and their error bound](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)

### Why one additional rational unit label cannot suffice {#ou-native-one-label-sixth-moment}

`ARGUED` Keep the original eight labels and add the same rational unit quaternions on both sides. Apply one bilateral gate with $p(a,b)=p(b,a)$. In the group argument, identify each quaternion line with its conjugation rotation in $SO(3)$. Let $\rho$ be the orthogonal action of rotations on harmonic cubics in three variables and let $v$ be the normalization of $xyz$. A rotation fixing $v$ must permute the three coordinate planes in its zero set and preserve the product of the coordinate signs. Its stabilizer is therefore $T$. The matrix coefficients of $\rho$ are homogeneous sextics in the quaternion coordinates, since the rotation entries are quadratic and the substitutions act on cubics. Haar averaging projects onto the rotation-invariant subspace, which is zero because rotations are transitive on the unit two-sphere and cubics are odd. Matching the full sixth tensor therefore requires $\mathbb E[\rho(q)]v=0$.

Suppose the sole new label is $g$. If $g\in T$, all endpoints still lie in $T$. If $g\notin T$, the intersection $T\cap g^{-1}Tg$ has order at most $3$. Indeed, $T\cong A_4$ is generated by three-cycles, so it has no subgroup of index two. The possible larger orders are $4$ and $12$, both of which force the intersection to contain $V$. Since the three nonidentity elements of order two in $T$ are the three half turns in $V$, $g$ must normalize $V$ and permute their axes. A signed rotation with an even axis permutation belongs to $T$. An odd permutation swaps two axes and fixes the third. If the sign on the fixed axis is positive, the trace is $1$. Then $\operatorname{tr}R=4q_0^2-1$ gives $q_0^2=1/2$. If the sign is negative, the trace is $-1$ and the fixed diagonal entry is $-1$. Here $q_0=0$ and the swapped axes have zero diagonal entries, so $R_{jj}=2q_j^2-1$ gives $q_j^2=1/2$ on either swapped axis. Both cases rule out a rational unit lift.

Old–old addresses and $(g,g)$ fix $v$. For an old label $u$ write $\lambda_u=p(g,u)=p(u,g)$. Set $c=\langle v,\rho(g)v\rangle$, $s=\rho(g)v-cv$ and $r=\rho(g^{-1})v-cv$. Projection onto $v^\perp$ gives

$$
\sum_u\lambda_u\rho(u)r=-\left(\sum_u\lambda_u\right)s.
$$

The norms satisfy $\|r\|=\|s\|>0$. If both vanished, $g$ would send $v$ to $\pm v$ and hence normalize $T$, contradicting the bound on the intersection. If the mixed addresses have positive total weight, equality in the triangle inequality forces $\rho(u)r=-s$ for each positively weighted $u$. Fix one such label $u_0$. Then $u_0^{-1}u$ fixes $r$. Within $T$, fixing $r$ is equivalent to fixing $\rho(g^{-1})v$, so $u_0^{-1}u\in T\cap g^{-1}Tg$. At most three $u$ can have positive weights. The support therefore has at most $12+2\cdot3=18$ lines. With zero total weight on mixed addresses, the support lies on at most twelve lines.

The space of homogeneous cubics in four variables has dimension twenty. Every support line imposes one linear vanishing condition. With fewer than twenty lines, a nonzero cubic $f$ vanishes at all the nodes. Homogeneity implies that $f$ is nonzero on an open subset of the unit sphere, so $\int f^2\,d\mathrm{Haar}>0$. Yet $f^2$ is a sextic and its weighted sum on the support is zero. This proves that at least two labels must be added, even with arbitrary nonnegative real address weights.

### Four labels that reproduce the Haar moments {#ou-native-four-label-sixth-moment}

`ARGUED` Take $g=(4+3i)/5$ and $h=(1+i+j+k)/2$. Add $g,gh,g^{-1},g^{-1}h$ on both sides. In coordinate order $(1,i,j,k)$ these four labels are

$$
\frac{(4,3,0,0)}5,\quad \frac{(1,7,1,7)}{10},\quad
\frac{(4,-3,0,0)}5,\quad \frac{(7,1,7,1)}{10}.
$$

Put $U=T\setminus V$. Since $U^{-1}=U$ and left multiplication by $h$ cycles the three cosets of $V$, one has $U^{-1}\cup hU^{-1}=T$. The new left labels $(g,gh)$ with old right labels cover the lines in $gT$. The pair $(g^{-1},g^{-1}h)$ with old right labels covers $g^{-1}T$. Swapping the addresses inverts the output lines in each set. Use the component masses below. Divide each mass equally among its twelve target lines and divide each line's mass equally among its address preimages within that component. Give every new–new address zero weight. Swapping the addresses pairs each line with its inverse and preserves the number of preimages, so the address law is symmetric.

| Addresses | Target lines | Component mass |
| --- | --- | ---: |
| Old left, old right | $T$ | $527/1152$ |
| $g,gh$ on the left, old right | $gT$ | $625/4608$ |
| $g^{-1},g^{-1}h$ on the left, old right | $g^{-1}T$ | $625/4608$ |
| Addresses of the second row swapped | $(gT)^{-1}$ | $625/4608$ |
| Addresses of the third row swapped | $(g^{-1}T)^{-1}$ | $625/4608$ |

On the harmonic polynomial spaces of spins $1,2,3$, the group averages over $T$ are $0,0,vv^{\mathsf T}$, respectively. Flipping pairs of signs eliminates every linear invariant. Cycling the axes leaves only the sum of squares at degree two, whose harmonic part is zero. The only cubic invariant is $xyz$. Thus only spin three needs cancellation. Conjugation by $g$ turns about $i$ with cosine $7/25$ and sine $24/25$. Averaging the forward and inverse turns cancels the $x(y^2-z^2)$ terms and gives the coefficient $(7/25)^2-(24/25)^2=-527/625$ on $xyz$. Write $P=vv^{\mathsf T}$ and $A=(\rho(g)+\rho(g^{-1}))/2$. The four mixed components contribute $(625/2304)(AP+PA)$ in spin three. Since $Av=-(527/625)v$ and $A$ is self-adjoint, this cancels the old component $(527/1152)P$. On $S^3$, the restrictions of homogeneous sextics are spanned by harmonics of degrees $0,2,4,6$. These are the matrix coefficients of integer spins $0,1,2,3$ on $SU(2)$. All the nonconstant averages vanish and the constant moment is $1$. [OMEGA MATH §10.1, Peter–Weyl decomposition](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/en/ch10-peter-weyl-rational-spin-shells.md#sec-ch10-flat-fourier-pathology)

To reproduce the example with fractions, enumerate the $144$ ordered pairs of labels, multiply $a\bar b$, and choose the sign making the first nonzero coordinate positive. For each line in a mixed component, count its preimages $n$ and give each the corresponding row mass divided by $12n$. Each mixed component has eight lines with $n=1$ and four with $n=2$. The resulting law gives positive weight to $128$ addresses, including all $64$ original ones, on a combined support of $52$ lines. For each nonnegative integer tuple with $m_0+m_1+m_2+m_3=6$, sum $\sum_{a,b}p(a,b)\prod_{j=0}^3(a\bar b)_j^{m_j}$ and compare with

$$
H_m=\begin{cases}
0 & \text{any odd exponent},\\
\displaystyle\frac{\prod_j m_j!}{4^3\,4!\,\prod_j(m_j/2)!} & \text{all exponents even}.
\end{cases}
$$

All $84$ differences are zero. For the original addresses, summing the squares of these differences with multiplicities $6!/\prod_j m_j!$ recovers the full squared tensor defects above. Matching the sixth moments also matches lower even moments, since a homogeneous polynomial of lower even degree can be raised to degree six using $\|q\|^2=1$.

::: {.problem #prob-ou-native-two-label-sixth-moment title="Minimum label expansion for one bilateral preparation"}
Start at $1$ and keep the original eight labels. Add the same rational unit spinors on both sides and require $p(a,b)=p(b,a)$. Can exactly two new labels reproduce the full sixth Haar moment tensor? If two are impossible, do three suffice?
:::

## Haar moment denominators for equal-weight native gates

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
