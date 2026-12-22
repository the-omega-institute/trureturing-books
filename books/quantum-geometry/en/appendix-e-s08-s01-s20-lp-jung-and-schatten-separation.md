# E.8.1.20 Sharp Real Jung Bounds and Schatten Separations {#sec-appe-lp-jung-schatten}

How much room does a ball need to enclose a finite cloud of a given diameter? The preceding section bounds the real $\ell_1$ radius using the signs at the farthest sites. In smooth coordinate norms, the corresponding balance of derivatives gives sharp cubic bounds for every list size and sharp quartic bounds for four and five sites. A separate account of the sites with very small weights extends the quartic value to every list size, by a manual derivation. Matrix geometry changes the answer. Four complex matrices can require a strictly larger relative radius at both exponents four and six. [Real $\ell_1$ Jung constants](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

For a nonempty list $X=(X_1,\ldots,X_k)$ in a normed space $E$, write $\Delta_p(X)=\max_{i,j}\|X_i-X_j\|^p$ and $R_p(X;z)=\max_i\|X_i-z\|^p$. A coefficient $c$ is admissible if every such list has an ambient center $z\in E$ with $R_p(X;z)\le c\Delta_p(X)$. Write $J_k(E)$ for the supremum of the minimum radius divided by the diameter over positive-diameter lists. Repeated sites allow shorter nonempty lists to be padded, and a zero-diameter list is centered at its common site. All finite-dimensional minima exist because the maximum site cost is continuous and tends to infinity with the norm of the center. This makes $J_k(E)^p$ the least admissible coefficient whenever positive-diameter lists exist.

Use $L_p$ for the real $L_p([0,1])$ space with Lebesgue measure and $S_p$ for the complex Schatten class on a separable infinite-dimensional Hilbert space. The frozen statements below use finite-dimensional spaces. The real upper bounds also hold in $L_p$ by applying the finite-coordinate result on common simple-function approximations. A common partition with cell measures $m_t>0$ identifies its simple functions with $\ell_p^d$ via the factors $m_t^{1/p}$. If each site is approximated within $\varepsilon$ in norm, an approximating center is within $J(\delta+2\varepsilon)+\varepsilon$ of all the original sites, where $\delta$ is their diameter and $J$ is the finite-coordinate bound in norm units. Taking $\varepsilon\downarrow0$ bounds the infimum. A bounded minimizing sequence has a weakly convergent subsequence by reflexivity for $1<p<\infty$, and weak lower semicontinuity gives a minimizing center. Conditional expectation onto the partition is contractive by Jensen's inequality, so the finite-coordinate witnesses preserve their radii in $L_p$. Likewise, zero padding preserves the matrix witnesses in $S_p$ since orthogonal compression is contractive by the Schatten ideal inequality.

## E.8.1.20.1 Cubic balance and the ordered-pair cloud

For real coordinate costs with $p=3$ or $4$, take a minimizing center $z$ and write $a_{it}=X_{it}-z_t$ and $F=R_p(X;z)$. The convex hull of the gradients of the active site costs contains zero. Otherwise strict separation gives a direction that decreases all active costs, and the finite set of inactive costs has positive slack. Thus there are weights $\mu_i\ge0$ with $\sum_i\mu_i=1$, positive only at sites of cost $F$, and $\sum_i\mu_i a_{it}|a_{it}|^{p-2}=0$ in every coordinate. Write $P=\sum_i\mu_i^2$ and $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|^p$. The diagonal costs vanish, so $W\le (1-P)\Delta_p(X)/2$, and Cauchy–Schwarz gives $P\ge1/k$.

::: {.theorem #thm-appe-lp-jung-l3-upper title="Sharp cubic upper bound for every list size" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l3_upper"}
Let $k\ge2$ and $d\ge0$ be integers. Every $k$-site list $X$ in real $\ell_3^d$ has a center $z\in\ell_3^d$ with $\|X_i-z\|_3^3\le (k-1)\Delta_3(X)/(2(k+2))$ for every $i$.
:::

::: {.proof #pf-appe-lp-jung-l3-upper}
For scalars $a,b$, expanding by sign gives

$$
|a-b|^3\ge |a|^3+|b|^3-3(a|a|b+b|b|a).
$$

Equality holds for opposite signs. For $0\le a\le b$, the difference between the left and right sides is $2a^2(3b-a)$, and simultaneous sign reversal covers the nonpositive case. Sum with weights $\mu_i\mu_j$ over ordered pairs in each coordinate. The mixed term cancels by cubic balance. Each diagonal term on the right had value $-4\mu_i^2|a_{it}|^3$, so replacing it by zero adds $4PF$ after summing coordinates. Dividing by two gives $W\ge (1+2P)F$. Combining the bounds for $W$ and using $P\ge1/k$ gives the result. The full proof is checked by the Lean kernel.
:::

To attain the bound, index the coordinates by ordered pairs $(a,b)$ of distinct site labels and set $X_i(a,b)=\mathbf{1}_{i=a}-\mathbf{1}_{i=b}$. Each row has $2(k-1)$ unit entries in absolute value. Two rows differ by magnitude two on two coordinates and by magnitude one on $4(k-2)$ coordinates. Thus the site power at zero is $2(k-1)$ and the distinct pair power is $2^{p+1}+4(k-2)$. In each coordinate the entries consist of a positive unit, a negative unit and zeros. The sum of the coordinate costs over sites is therefore even and convex as a function of the center coordinate, hence minimized at zero. Summing and dividing by $k$ bounds every maximal site cost from below by the common cost at zero.

::: {.theorem #thm-appe-lp-jung-l3-attainment title="Cubic attainment in ordered-pair coordinates" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l3_attainment"}
For every integer $k\ge2$ there is a $k$-site list in real $\ell_3^{k(k-1)}$ with $\|X_i\|_3^3=2(k-1)$ for all $i$, $\|X_i-X_j\|_3^3=4(k+2)$ for $i\ne j$, and $\sum_i X_{it}|X_{it}|=0$ in every coordinate. Every ambient center satisfies $R_3(X;z)\ge (k-1)\Delta_3(X)/(2(k+2))$.
:::

::: {.proof #pf-appe-lp-jung-l3-attainment}
The ordered-pair cloud gives the site and pair powers at $p=3$. The opposite entries cancel in the coordinate balance, and the average-cost argument gives the lower bound $2(k-1)$ at any center. Dividing by $4(k+2)$ gives the coefficient in [@thm-appe-lp-jung-l3-upper]. The full proof is checked by the Lean kernel.
:::

## E.8.1.20.2 Quartic moments at four and five sites

For $p=4$, write $D=\Delta_4(X)$ and $M=\sum_t(\sum_i\mu_i a_{it}^2)^2$. Expanding $(a_{it}-a_{jt})^4$ and cancelling the mixed cubic terms gives $W=F+3M$. For $\lambda\ge0$, the weighted sum of the squares of $a_{it}a_{jt}+(\lambda/2)(a_{it}^2+a_{jt}^2)$ over all ordered pairs contains the diagonal contribution $(1+\lambda)^2PF$ after summing coordinates. Expanding that sum gives $(\lambda^2/2)F+(1+\lambda^2/2)M$ by cubic balance. Eliminating $M$ yields

$$
[2-2\lambda^2+6(1+\lambda)^2P]F\le (2+\lambda^2)W.
$$

For $k=4,5$, set $c_k=(k-1)/(2(k+6))$ and $P_k=1/k+\frac{k}{k-1}\left(\frac{7}{8k}\right)^2$.

If $D=0$, the common site is a center of radius zero. Otherwise, assume $F>c_kD$. At $\lambda=3/5$ for $k=4$ and $\lambda=107/200$ for $k=5$, direct substitution gives

$$
(2+\lambda^2)(1-P_k)/2
<
[2-2\lambda^2+6(1+\lambda)^2P_k]c_k.
$$

The left side decreases and the bracket increases when $P_k$ is replaced by a larger $P$. Together with $W\le(1-P)D/2$, this forces $P<P_k$. Cauchy–Schwarz on the other $k-1$ deviations from $1/k$ gives $(\mu_i-1/k)^2\le(1-1/k)(P-1/k)$, so $\mu_i>1/(8k)$ and all sites are active.

Put $b_i=\mu_i^{1/3}$ and $q=k^{-1/3}$. In a fixed coordinate let $v_i=(b_i a_{it})^2$, $S=\sum_i v_i$ and $T=\sum_i(b_i-q/2)v_i$. Cubic balance gives $v_i^{3/2}\le\sum_{j\ne i}v_j^{3/2}\le(\sum_{j\ne i}v_j)^{3/2}$, so $2v_i\le S$. As $b_i>q/2$, this implies

$$
\sum_i (4qb_i-2q^2)v_i^2\le 2qST\le(T+qS/2)^2.
$$

The last square equals $(\sum_i\mu_i a_{it}^2)^2$. Summing over coordinates gives $M\ge F\sum_i(4qb_i-2q^2)b_i^4$. Each summand is $2\mu_i^2-2b_i^4(b_i-q)^2$, and $b_i^4(b_i-q)^2\le(\mu_i-1/k)^2$ by factoring the difference of cubes. Thus $M\ge2F/k$. Now $W=F+3M$ and $P\ge1/k$ imply $(1+6/k)F\le(1-1/k)D/2$, contradicting $F>c_kD$.

::: {.theorem #thm-appe-lp-jung-l4-four-upper title="Quartic upper bound for four real sites" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.real_l4_four_point_upper"}
For any integer $d\ge0$, every four-site list $X$ in real $\ell_4^d$ has a center $z\in\ell_4^d$ satisfying both

$$
\|X_i-z\|_4^4\le \frac{3}{20}\Delta_4(X),\qquad
\|X_i-z\|_4\le (3/20)^{1/4}\Delta_1(X)
$$

for every $i$. Here $\Delta_1$ is the ordinary diameter in the same $\ell_4^d$ norm.
:::

::: {.proof #pf-appe-lp-jung-l4-four-upper}
The quartic moment estimate with $k=4$ gives $F\le3D/20$. Taking fourth roots preserves the inequality and gives the ordinary norm bound at the same center. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-lp-jung-l4-four-exact title="Exact quartic threshold in twelve real coordinates" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.real_l4_twelve_four_point_exact"}
A real coefficient $c$ is admissible at exponent four for four-site lists in $\ell_4^{12}$ if and only if $c\ge3/20$.
:::

::: {.proof #pf-appe-lp-jung-l4-four-exact}
The four-site ordered-pair cloud has twelve coordinates, fourth-power radius $6$ at zero and fourth-power diameter $40$. The average-cost argument forces every center to have cost at least $6$, so any admissible coefficient is at least $6/40$. Conversely, [@thm-appe-lp-jung-l4-four-upper] supplies a center for $3/20$, and the diameter power is nonnegative. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-lp-jung-l4-five-upper title="Quartic upper bound for five real sites" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l4_five_point_upper"}
For any integer $d\ge0$, every five-site list $X$ in real $\ell_4^d$ has a center $z\in\ell_4^d$ with $\|X_i-z\|_4^4\le(2/11)\Delta_4(X)$ for all $i$.
:::

::: {.proof #pf-appe-lp-jung-l4-five-upper}
The quartic moment estimate with $k=5$ gives $F\le2D/11$ at the minimizing center. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-lp-jung-l4-five-attainment title="Quartic attainment in twenty real coordinates" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l4_five_point_attainment"}
There is a five-site list $X$ in real $\ell_4^{20}$ with $\|X_i\|_4^4=8$ for all $i$, $\|X_i-X_j\|_4^4=44$ for $i\ne j$, and $\sum_i X_{it}^3=0$ in every coordinate. Every ambient center satisfies $R_4(X;z)\ge(2/11)\Delta_4(X)$.
:::

::: {.proof #pf-appe-lp-jung-l4-five-attainment}
For the five-site ordered-pair cloud, the site and pair powers are $8$ and $44$. The opposite entries cancel in the cube sum and the average-cost argument forces radius power at least $8$ at every center. Thus $8/44$ matches [@thm-appe-lp-jung-l4-five-upper]. The full proof is checked by the Lean kernel.
:::

**Every list length (`manual derivation`).** The estimate above first uses the $\lambda$ inequality to exclude weights below $1/(8k)$, and that substitution was made only for $k=4,5$. The coordinatewise inequality below accounts for such sites separately and gives $M\ge2F/k$ directly for every $k\ge2$. This derivation is not formalized and is not counted as Lean-verified.

First discard zero weights. Let $I=\{i:\mu_i>0\}$ and $k'=|I|$. The quantities $W$, $M$, $P$ and the cubic balance involve only the sites in $I$, all of which are active, and $P\ge1/k'$. Assume from now on that every $\mu_i>0$ and write $k$ for $k'$. Since $c_k=(k-1)/(2(k+6))$ increases with $k$, the bound $F\le c_{k'}D$ obtained for $I$ also gives the bound at the original list length.

Keep $b_i=\mu_i^{1/3}$, $q=k^{-1/3}$ and $v_i=(b_ia_{it})^2$, put $\tau=q/2$, and split the sites into $H=\{i:b_i\ge\tau\}$ and $L=\{i:b_i<\tau\}$. In a fixed coordinate,

$$
\Bigl(\sum_i b_iv_i\Bigr)^2+8\tau^3\sum_{j\in L}\frac{v_j^2}{b_j}
\ge 8\tau\sum_{i\in H}(b_i-\tau)v_i^2 .
$$

To prove this, write $T=\sum_{i\in H}(b_i-\tau)v_i$, $S_H=\sum_{i\in H}v_i$, $y=\sum_{j\in L}b_jv_j$, $z=\sum_{j\in L}v_j^2/b_j$ and $Y=\tau S_H+y$. Then $\sum_ib_iv_i=T+Y$ and $(T+Y)^2=4TY+(T-Y)^2$. If $S_H=0$, the right side vanishes. Otherwise take a site of $H$ with the largest $v_i$, write $v_0$ and $b_0$ for its value and coefficient, and put $x=S_H-v_0$ and $d=v_0-x$. Every other site of $H$ has $v_i\le v_0$ and $v_i\le x$, so $Y\ge\tau S_H\ge2\tau v_i$. The maximizing site has $Y=2\tau v_0-(\tau d-y)$. Hence

$$
4TY\ge 8\tau\sum_{i\in H}(b_i-\tau)v_i^2-4(b_0-\tau)v_0(\tau d-y).
$$

If $\tau d\le y$, the inequality follows. Suppose $\tau d>y$, so $0<d\le v_0$. If $b_0\ge9\tau$, then $T\ge(b_0-\tau)v_0$ and $Y<2\tau v_0$ give $(T-Y)^2\ge(b_0-3\tau)^2v_0^2\ge4\tau(b_0-\tau)v_0^2$, which is at least the subtracted term. If $b_0<9\tau$, cubic balance gives $v_0^{3/2}\le x^{3/2}+\sum_{j\in L}v_j^{3/2}$. Since $x\le v_0$, we have $x^{3/2}\le xv_0^{1/2}$ and therefore $dv_0^{1/2}\le v_0^{3/2}-x^{3/2}$. Cauchy–Schwarz gives $\sum_{j\in L}v_j^{3/2}\le(yz)^{1/2}$, so $d^2v_0\le yz$. Thus $y>0$ and

$$
8\tau^3z\ge\frac{8\tau^3d^2v_0}{y}\ge4(b_0-\tau)v_0(\tau d-y),
$$

where the last step uses $y(\tau d-y)\le\tau^2d^2/4$ and $b_0-\tau<8\tau$.

Now sum over coordinates. From $\sum_tv_{it}^2=b_i^4F$ and $8\tau^3=1/k$,

$$
M\ge F\Bigl[\sum_{i\in H}(4qb_i-2q^2)b_i^4-\frac1k\sum_{j\in L}\mu_j\Bigr].
$$

The termwise estimate above gives $(4qb_i-2q^2)b_i^4\ge4\mu_i/k-2/k^2$. With $n=|L|$ and $s=\sum_{j\in L}\mu_j$, the bracket is at least $2/k+2n/k^2-5s/k$. Every weight in $L$ is below $\tau^3=1/(8k)$, so $5s/k\le5n/(8k^2)$ and $M\ge2F/k$. Then $W=F+3M$ and $P\ge1/k$ give $(1+6/k)F\le(1-1/k)D/2$, that is, for every $k\ge2$,

$$
F\le\frac{k-1}{2(k+6)}D .
$$

For $p=4$ the ordered-pair cloud has site cost $2(k-1)$ and pair cost $4(k+6)$, and every center has maximal site cost at least $2(k-1)$. Together with the approximation and conditional-expectation arguments at the start of this section, for every $k\ge2$,

$$
J_k(L_4)^4=\frac{k-1}{2(k+6)} .
$$

At $k=2$ this is the midpoint value $1/16$, and at $k=4,5$ it is the frozen $3/20$ and $2/11$.

## E.8.1.20.3 A sextic bound from coordinate midranges

::: {.theorem #thm-appe-lp-jung-l6-four-upper title="Sextic upper bound for four real sites" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l6_four_point_upper"}
For any integer $d\ge0$, every four-site list $X$ in real $\ell_6^d$ has a center $z\in\ell_6^d$ with $\|X_i-z\|_6^6\le(3/64)\Delta_6(X)$ for all $i$.
:::

::: {.proof #pf-appe-lp-jung-l6-four-upper}
Take $z_t$ to be the midpoint of the minimum and maximum at coordinate $t$. If $X_{it}\ge z_t$, its residual is at most half its distance to the minimum. If $X_{it}\le z_t$, use the maximum. In either case the sixth power of the residual is at most $2^{-6}\sum_{j\ne i}|X_{it}-X_{jt}|^6$, since the selected distance is either zero or appears in the sum. Summing coordinates gives at most $2^{-6}$ times three pair costs, each bounded by $\Delta_6(X)$. The full proof is checked by the Lean kernel.
:::

## E.8.1.20.4 Four Hermitian sites and complex ambient centers

Write $S_p^m$ for the space of complex $m\times m$ matrices with Schatten norm $\|A\|_p^p=\operatorname{Tr}((A^*A)^{p/2})$ at $p=4,6$, where the trace is unnormalized. For Hermitian $A$ this is $\operatorname{Tr}(A^p)$. For Hermitian sites, the Hermitian part $H=(Z+Z^*)/2$ of any complex center can only decrease the costs, by the norm triangle inequality and adjoint invariance. For a Hermitian site $X_i$, the function $s\mapsto\operatorname{Tr}((X_i-sH)^p)$ is convex because it is the $p$th power of a norm on an affine line. Trace cyclicity gives its derivative at zero as $-p\operatorname{Tr}(X_i^{p-1}H)$. If $\sum_iX_i^{p-1}=0$, the tangent inequalities averaged over sites show that the mean cost at $H$ is at least the mean cost at zero. When the costs at zero are equal, their common value is therefore the minimum of the maximal cost over all complex centers.

Use the four sign rows $(+,+,+)$, $(+,-,-)$, $(-,+,-)$ and $(-,-,+)$. For the order-six cloud, each row gives a block diagonal matrix with three blocks of order two. In block $j$ put $cI+sB+tC$, where $c$ is $9/8$ times sign $j$ and $s,t$ are the other two signs in increasing index order. Here $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $C=\operatorname{diag}(1,-1)$. The matrices satisfy $B^2=C^2=I$ and $BC=-CB$.

::: {.theorem #thm-appe-lp-jung-s4-six-lower title="Four-site quartic witness in matrix order six" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.schatten4_six_four_point_lower"}
There is a four-site list $X$ in $S_4^6$ with $\Delta_4(X)=49953/64$ and $R_4(X;0)=255459/2048$ such that every complex center $Z$ satisfies $R_4(X;Z)\ge(85153/532832)\Delta_4(X)$.
:::

::: {.proof #pf-appe-lp-jung-s4-six-lower}
With $Y=sB+tC$, each block has $Y^2=2I$ and $\operatorname{Tr}(Y)=0$. Its fourth-power trace is $2(c^4+12c^2+4)$. A distinct pair flips two signs, producing one block of fourth-power cost $128$ and two blocks of cost $32(1+6(9/8)^2+(9/8)^4)$. These traces give the stated site and diameter powers. Each block cube is $(c^3+6c)I+(3c^2+2)Y$, which sums to zero over the four rows. The tangent argument gives the stated lower bound because the ratio of the two powers is $85153/532832$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-lp-jung-s4-six-separation title="Strict separation from the universal real quartic bound" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.schatten4_six_strict_real_l4_separation"}
The least quartic coefficient admissible for all finite real $\ell_4^d$ and four-site lists is $3/20$. The number $85153/532832$ is strictly greater than $3/20$ and at most the infimum of the admissible quartic coefficients for four-site lists in $S_4^6$.
:::

::: {.proof #pf-appe-lp-jung-s4-six-separation}
The upper bound in [@thm-appe-lp-jung-l4-four-upper] holds in every finite dimension, and [@thm-appe-lp-jung-l4-four-exact] establishes necessity in dimension twelve. The complex admissible set contains $1$, by choosing a site as center. Every complex admissible coefficient is at least $85153/532832$ by [@thm-appe-lp-jung-s4-six-lower] and its positive diameter. Rational comparison gives the strict gap. The full proof is checked by the Lean kernel.
:::

## E.8.1.20.5 One matrix cloud works at both powers

For the order-four cloud, use the same four sign rows. With row $i$ denoted $\sigma_i$, set $Y_i=\sum_{j=1}^3\sigma_{ij}G_j$ for the three symmetric integer generators

$$
G_1=\begin{pmatrix}-1&0&0&-1\\0&-1&1&0\\0&1&1&0\\-1&0&0&1\end{pmatrix},
\qquad
G_2=\begin{pmatrix}-1&-1&0&0\\-1&1&0&0\\0&0&-1&1\\0&0&1&1\end{pmatrix},
$$

$$
G_3=\begin{pmatrix}-1&0&-1&0\\0&1&0&1\\-1&0&1&0\\0&1&0&-1\end{pmatrix}.
$$

Multiplying these matrices gives the following power data. For example, to obtain the pair traces, each difference has the form $2(\pm G_a\pm G_b)$ for the two flipped indices. The diagonal sums give the traces and the odd powers are summed as matrices.

| $p$ | $\operatorname{Tr}(Y_i^p)$ | $\operatorname{Tr}((Y_i-Y_j)^p)$ for $i\ne j$ | $\sum_iY_i^{p-1}$ |
| --- | ---: | ---: | ---: |
| $4$ | $288$ | $1792$ | $0$ |
| $6$ | $3456$ | $53248$ | $0$ |

::: {.theorem #thm-appe-lp-jung-s4-four-lower title="Improved quartic bound from the order-four cloud" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.schatten4_four_by_four_lower"}
For the specified list $Y$ in $S_4^4$, every complex center $Z$ satisfies $R_4(Y;Z)\ge(9/56)\Delta_4(Y)$. The coefficients obey $3/20<85153/532832<9/56$.
:::

::: {.proof #pf-appe-lp-jung-s4-four-lower}
The cubes sum to zero and the common cost at zero is $288$, so the tangent argument gives $R_4(Y;Z)\ge288$. Dividing by $1792$ yields $9/56$. The strict comparisons follow by cross multiplication. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-lp-jung-s6-four-lower title="Sextic separation from the same order-four cloud" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.schatten6_four_by_four_lower"}
For the same list $Y$ in $S_6^4$, every complex center $Z$ satisfies $R_6(Y;Z)\ge(27/416)\Delta_6(Y)$, and $27/416>3/64$.
:::

::: {.proof #pf-appe-lp-jung-s6-four-lower}
This time the fifth powers sum to zero. The tangent argument gives $R_6(Y;Z)\ge3456$, and dividing by $53248$ yields $27/416$. The strict comparison with $3/64$ gives separation from [@thm-appe-lp-jung-l6-four-upper]. The full proof is checked by the Lean kernel.
:::

::: {.problem #prob-appe-lp-jung-schatten title="Exact Schatten radii and separation at general exponents"}
The frozen bounds and their ambient consequences give $J_k(L_3)^3=(k-1)/(2(k+2))$ for $k\ge2$, $J_4(L_4)^4=3/20$, $J_5(L_4)^4=2/11$ and $J_4(L_6)^6\le3/64$. The manual derivation at the end of E.8.1.20.2 gives $J_k(L_4)^4=(k-1)/(2(k+6))$ for $k\ge2$. On the matrix side they give $J_4(S_4)^4\ge9/56>85153/532832>3/20$ and $J_4(S_6)^6\ge27/416>3/64$. Determine the exact values of $J_4(S_4)$ and $J_4(S_6)$ and the exponents $p$ for which $J_4(S_p)>J_4(L_p)$.
:::
