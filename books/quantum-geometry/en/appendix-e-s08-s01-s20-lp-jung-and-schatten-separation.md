# E.8.1.20 Sharp Real Jung Bounds and Schatten Separations {#sec-appe-lp-jung-schatten}

How much room does a ball need to enclose a finite cloud of a given diameter? The preceding section bounds the real $\ell_1$ radius using the signs at the farthest sites. In smooth coordinate norms, the corresponding balance of derivatives gives sharp cubic bounds for every list size and sharp quartic bounds for four and five sites. A manual derivation extends the exact constant to every real exponent from two on and to every list size. Matrix geometry changes the answer. Four complex matrices can require a strictly larger relative radius at both exponents four and six. By manual derivations, the matrix value equals the real one at every exponent from two to three and for every list size; it is strictly larger at every exponent above three for every list of at least four sites, so for such lists the two agree exactly when the exponent is at most three; and it is strictly larger at every exponent above four for three sites. For three sites and exponents between three and four it equals the real value, by a manual derivation that uses one literature result, so for three sites the two agree exactly when the exponent is at most four. When the center must lie in the triangle of the three sites, the best constant is found at every exponent from two on, and it also bounds the matrix constant for three sites from above when the exponent exceeds four. At every exponent from two on, the matrix value obeys an upper bound that tends, as the list grows, to the limit of the real values, so the two spaces have the same constant when the list size is unrestricted. At exponent four it obeys an explicit upper bound for every list size, it equals the real value for three sites, and its fourth power is exactly $9/56$ for four sites. [Real $\ell_1$ Jung constants](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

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

**Every list length (`manual derivation`).** The estimate above first uses the $\lambda$ inequality to exclude weights below $1/(8k)$, and that substitution was made only for $k=4,5$. The manual derivation at the end of E.8.1.20.3 does not need this step. It gives $M\ge2F/k$ directly for every $k\ge2$, and hence $J_k(L_4)^4=(k-1)/(2(k+6))$; at $k=2$ this is the midpoint value $1/16$.

## E.8.1.20.3 A sextic bound from coordinate midranges

::: {.theorem #thm-appe-lp-jung-l6-four-upper title="Sextic upper bound for four real sites" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l6_four_point_upper"}
For any integer $d\ge0$, every four-site list $X$ in real $\ell_6^d$ has a center $z\in\ell_6^d$ with $\|X_i-z\|_6^6\le(3/64)\Delta_6(X)$ for all $i$.
:::

::: {.proof #pf-appe-lp-jung-l6-four-upper}
Take $z_t$ to be the midpoint of the minimum and maximum at coordinate $t$. If $X_{it}\ge z_t$, its residual is at most half its distance to the minimum. If $X_{it}\le z_t$, use the maximum. In either case the sixth power of the residual is at most $2^{-6}\sum_{j\ne i}|X_{it}-X_{jt}|^6$, since the selected distance is either zero or appears in the sum. Summing coordinates gives at most $2^{-6}$ times three pair costs, each bounded by $\Delta_6(X)$. The full proof is checked by the Lean kernel.
:::

**Every list length and every real exponent from two on (`manual derivation`).** The coefficient $3/64$ of [@thm-appe-lp-jung-l6-four-upper] is not optimal. Let $p\ge2$ be a real number. The estimate below gives $F\le\frac{k-1}{2(k-2+2^{p-1})}\Delta_p(X)$ for every $k\ge2$, and the ordered-pair cloud attains this bound. This derivation is not formalized and is not counted as Lean-verified.

The minimizing center and the weights of E.8.1.20.1 exist for every $p>1$: the coordinate cost $|a|^p$ is continuously differentiable with derivative $p\,a|a|^{p-2}$, and the argument is unchanged. So $\sum_i\mu_ia_{it}|a_{it}|^{p-2}=0$ in every coordinate, and $W\le(1-P)\Delta_p(X)/2\le(1-1/k)\Delta_p(X)/2$.

For real numbers $a,b$ put

$$
\kappa(a,b)=|a-b|^p-|a|^p-|b|^p+p\bigl(a|a|^{p-2}b+b|b|^{p-2}a\bigr).
$$

Fix a coordinate and drop the index $t$. Write $m=\sum_i\mu_i|a_i|^p$ and $K=\sum_{i,j}\mu_i\mu_j\kappa(a_i,a_j)$, where the sum runs over all ordered pairs, including $i=j$. When $|a_i-a_j|^p$ is summed with the weights $\mu_i\mu_j$, the balance condition removes the mixed terms, so this coordinate contributes $2m+K$ to $2W$. Since $\sum_tm_t=F$, summing over the coordinates gives $2W=2F+\sum_tK_t$.

Let $S=\sum_i|a_i|^p$, summed over all $k$ sites without weights. We show that

$$
K\cdot S\ge(2^p-4)\,m^2 .
$$

For $p=2$ one has $\kappa(a,b)=2ab$ and $K=2(\sum_i\mu_ia_i)^2\ge0$, which is the claim. Let $p>2$. One has $\kappa(a,0)=0$, $\kappa(-a,-b)=\kappa(a,b)$ and $\kappa(a,a)=(2p-2)|a|^p$. Sites with $a_i=0$ therefore contribute to none of the terms, and the sums below run over the sites with $a_i\ne0$. For $a,b>0$ put $\omega(a,b)=\kappa(a,-b)=(a+b)^p-a^p-b^p-p(a^{p-1}b+ab^{p-1})$. At the end of the derivation it is shown that

$$
\omega(a,b)=p(p-1)(p-2)(p-3)\int_0^a\!\!\int_0^b(a-\sigma)(b-\tau)(\sigma+\tau)^{p-4}\,d\tau\,d\sigma .
$$

The Cauchy–Schwarz inequality gives $m^2\le S\sum_i\mu_i^2|a_i|^p$ for every $p$.

Suppose first that $2<p\le3$. For $a,b>0$ put $\theta(a,b)=(a+b)^p+|a-b|^p-2a^p-2b^p$, so that $\kappa(a,b)=\theta(a,b)-\omega(a,b)$ and $\theta(a,a)=(2^p-4)a^p$. Here $\theta\ge0$: the power mean inequality gives $\frac12\bigl[(a+b)^p+|a-b|^p\bigr]\ge(a^2+b^2)^{p/2}$, and $(a^2+b^2)^{p/2}\ge a^p+b^p$. Let $\varepsilon_i=\pm1$ be the sign of $a_i$. Then

$$
K=\sum_{\varepsilon_i=\varepsilon_j}\mu_i\mu_j\,\theta(|a_i|,|a_j|)-\sum_{i,j}\varepsilon_i\varepsilon_j\mu_i\mu_j\,\omega(|a_i|,|a_j|),
$$

where the first sum runs over the ordered pairs of sites with the same sign and the second over all ordered pairs. For $p=3$ the function $\omega$ vanishes. For $2<p<3$ insert $(\sigma+\tau)^{p-4}=\Gamma(4-p)^{-1}\int_0^\infty x^{3-p}e^{-x(\sigma+\tau)}\,dx$ into the integral for $\omega$. All integrands are positive, so the order of integration may be exchanged. Put $\Phi_a(x)=\int_0^a(a-\sigma)e^{-x\sigma}\,d\sigma$ and $c_p=p(p-1)(p-2)(3-p)/\Gamma(4-p)>0$. Since $0\le\Phi_a(x)\le\min(a^2/2,\,a/x)$, the integral below is finite, and

$$
-\sum_{i,j}\varepsilon_i\varepsilon_j\mu_i\mu_j\,\omega(|a_i|,|a_j|)=c_p\int_0^\infty x^{3-p}\Bigl(\sum_i\varepsilon_i\mu_i\Phi_{|a_i|}(x)\Bigr)^2dx\ge0 .
$$

All terms of the first sum are nonnegative. Keeping only those with $i=j$ gives $K\ge(2^p-4)\sum_i\mu_i^2|a_i|^p$, and the claim follows. The balance condition is not used in this step.

Now let $p>3$. The integral for $\omega$ shows that $\omega\ge0$; in particular $c=\omega(1,1)=2^p-2-2p\ge0$. At the end of the derivation it is also shown that, for $a,b>0$,

$$
2(a^p+b^p)\,\omega(a,b)\ge c\,(ab)^{p-1}(a+b)^2 .
$$

Moreover $\kappa(a,b)\ge0$ when $a$ and $b$ have the same sign: for $0<b\le a$ and $x=b/a$, Bernoulli's inequality $(1-x)^p\ge1-px$ gives $\kappa(a,b)\ge a^px^{p-1}(p-x)\ge0$. Split the sites by the sign of $a_i$ into a positive and a negative side; write $\alpha_i>0$ for the values on the positive side and $\beta_j>0$ for the absolute values on the negative side. Then $K\ge(2p-2)\sum_i\mu_i^2|a_i|^p+2\Omega$, where $\Omega=\sum\mu_i\mu_j\,\omega(\alpha_i,\beta_j)$ is summed over $i$ on the positive side and $j$ on the negative side. The balance condition says that the two sides have the same sum $\sum\mu|a|^{p-1}$; call it $s$. If $s=0$, every site of positive weight has $a_i=0$, and $m=0$. Otherwise multiply the part of $m$ on the positive side by the sum $s$ of the negative side, and the part on the negative side by the sum $s$ of the positive side:

$$
ms=\sum\mu_i\mu_j(\alpha_i\beta_j)^{p-1}(\alpha_i+\beta_j),
$$

with the same range of summation as in $\Omega$. Apply the Cauchy–Schwarz inequality with the weights $\mu_i\mu_j(\alpha_i\beta_j)^{p-1}$, whose sum is $s^2$; this gives $m^2\le\sum\mu_i\mu_j(\alpha_i\beta_j)^{p-1}(\alpha_i+\beta_j)^2$. Since $c\ge0$ and $\omega\ge0$, the displayed inequality and $\alpha_i^p+\beta_j^p\le S$ give

$$
c\,m^2\le\sum\mu_i\mu_j\cdot2(\alpha_i^p+\beta_j^p)\,\omega(\alpha_i,\beta_j)\le2S\,\Omega .
$$

Adding this to $(2p-2)m^2\le(2p-2)S\sum_i\mu_i^2|a_i|^p$ gives the coefficient $(2p-2)+c=2^p-4$.

Now sum over the coordinates. A coordinate with $S_t=0$ has $m_t=0$. On the others $K_t\ge(2^p-4)m_t^2/S_t$, and one more application of the Cauchy–Schwarz inequality gives $\sum_tK_t\ge(2^p-4)(\sum_tm_t)^2/\sum_tS_t$. The denominator is $\sum_i\|X_i-z\|_p^p\le kF$, so $\sum_tK_t\ge(2^p-4)F/k$. Hence

$$
\Bigl(1+\frac{2^{p-1}-2}{k}\Bigr)F\le W\le\Bigl(1-\frac1k\Bigr)\frac{\Delta_p(X)}{2},
$$

which is $F\le\frac{k-1}{2(k-2+2^{p-1})}\Delta_p(X)$.

The ordered-pair cloud has site cost $2(k-1)$ and pair cost $2^{p+1}+4(k-2)$, and the average-cost argument of E.8.1.20.1 holds for every $p\ge1$. Together with the approximation and conditional-expectation arguments at the beginning of this section, for every real $p\ge2$ and every $k\ge2$,

$$
J_k(L_p)^p=\frac{k-1}{2(k-2+2^{p-1})} .
$$

For $p=2$ this is $(k-1)/(2k)$. For $p=4$ it is $(k-1)/(2(k+6))$, which at $k=4,5$ gives the values $3/20$ and $2/11$ of the frozen theorems; in the notation of E.8.1.20.2 one has $\kappa(a,b)=6a^2b^2$ and $\sum_tK_t=6M$, so the estimate is $M\ge2F/k$. For $p=6$ it is $(k-1)/(2(k+30))$, which at $k=4$ equals $3/68<3/64$.

It remains to prove the integral for $\omega$ when $p>2$ and the displayed inequality when $p>3$. Put $r=p-2$. For $s\ge0$ and $t>0$ one has $\partial_t\bigl[(s+t)^r-s^r-t^r\bigr]=r\bigl[(s+t)^{r-1}-t^{r-1}\bigr]=r(r-1)\int_0^s(\sigma+t)^{r-2}\,d\sigma$. The function $(\sigma+\tau)^{r-2}$ is positive, and it is integrable over the rectangle $[0,s]\times[0,t]$ because $r>0$. The difference $(s+t)^r-s^r-t^r$ is continuous for $t\ge0$ and vanishes at $t=0$, and $t^{r-1}$ is integrable near $0$. Integrating in $t$ therefore gives $(s+t)^r-s^r-t^r=r(r-1)\int_0^s\!\int_0^t(\sigma+\tau)^{r-2}\,d\tau\,d\sigma$. In the same way $\omega(s,t)$ vanishes when $s=0$ or $t=0$, and its mixed derivative is $p(p-1)\bigl[(s+t)^r-s^r-t^r\bigr]$. Integrating once more and exchanging the order of integration gives the integral for $\omega$.

Let $p>3$. Write $g=(ab)^{1/2}$, $a=ge^{u}$ and $b=ge^{-u}$, and rescale $\sigma$ by $a$ and $\tau$ by $b$:

$$
\omega(a,b)=p(p-1)(p-2)(p-3)\,g^p\int_0^1\!\!\int_0^1(1-\sigma)(1-\tau)\,(e^{u}\sigma+e^{-u}\tau)^{p-4}\,d\tau\,d\sigma .
$$

The weight $(1-\sigma)(1-\tau)$ is symmetric in $\sigma$ and $\tau$, so the last factor may be replaced by $E_u(\sigma,\tau)$, its average with $(e^{-u}\sigma+e^{u}\tau)^{p-4}$. At $u=0$ this is $E_0=(\sigma+\tau)^{p-4}$, and the integral with $E_0$ gives $\omega(g,g)=c\,g^p$.

If $p\ge4$, write $e^{u}\sigma+e^{-u}\tau=2(\sigma\tau)^{1/2}\cosh(u+\delta)$ with $\delta=\frac12\ln(\sigma/\tau)$; exchanging $\sigma$ and $\tau$ replaces $\delta$ by $-\delta$. The function $\psi(v)=(\cosh v)^{p-4}$ is even and convex, since $\psi''(v)=(p-4)(\cosh v)^{p-6}\bigl(1+(p-4)\sinh^2v\bigr)\ge0$. So $u\mapsto\frac12[\psi(u+\delta)+\psi(u-\delta)]$ is even and convex, and therefore smallest at $u=0$. Thus $E_u\ge E_0$ and $\omega(a,b)\ge c\,(ab)^{p/2}$. The displayed inequality follows from $(ab)^{p/2-1}(a+b)^2\le4\bigl(\frac{a+b}{2}\bigr)^p\le2(a^p+b^p)$.

If $3<p<4$, the function $z\mapsto z^{p-4}$ is convex on the positive axis, and the mean of $e^{u}\sigma+e^{-u}\tau$ and $e^{-u}\sigma+e^{u}\tau$ is $(\sigma+\tau)\cosh u$. So $E_u\ge(\cosh u)^{p-4}E_0$, and with $\cosh u=(a+b)/(2g)$ this is $\omega(a,b)\ge c\,(ab)^2\bigl(\frac{a+b}{2}\bigr)^{p-4}$. The displayed inequality then reduces to $(ab)^{p-3}\bigl(\frac{a+b}{2}\bigr)^{6-p}\le\frac{a^p+b^p}{2}$, which holds because $(ab)^{1/2}\le\frac{a+b}{2}$ and $\bigl(\frac{a+b}{2}\bigr)^p\le\frac{a^p+b^p}{2}$.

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

**No matrix separation at exponents from two to three (`manual derivation`).** For every $k\ge2$ and every real $p$ with $2\le p\le3$,

$$
J_k(S_p)^p=J_k(L_p)^p=\frac{k-1}{2(k-2+2^{p-1})} .
$$

At $p=3$ this is $(k-1)/(2(k+2))$. This derivation is not formalized and is not counted as Lean-verified.

The key is a matrix form of the scalar estimate in E.8.1.20.3. For Hermitian matrices $A,B$ of the same size take spectral decompositions $A=\sum_ka_k\Pi_k$ and $B=\sum_lb_l\Pi'_l$, with distinct $a_k$, distinct $b_l$, and the projection for the eigenvalue zero included, so that each family of projections sums to the identity. For a function $g$ of two real variables write

$$
\langle g\rangle_{A,B}=\sum_{k,l}\operatorname{Tr}(\Pi_k\Pi'_l)\,g(a_k,b_l).
$$

The weights $\operatorname{Tr}(\Pi_k\Pi'_l)$ are nonnegative, $\langle u(a)v(b)\rangle_{A,B}=\operatorname{Tr}(u(A)v(B))$ and $\langle u(a)\rangle_{A,B}=\operatorname{Tr}u(A)$. Put $\gamma(a,b)=|a-b|^p$ when $ab\le0$ and $\gamma(a,b)=2|a|^p+2|b|^p-(|a|+|b|)^p$ when $ab>0$. The claim is that for $2\le p\le3$,

$$
\operatorname{Tr}|A-B|^p\ge\langle\gamma\rangle_{A,B}.
$$

Let $\varepsilon_a$ be the sign of the real number $a$, with value zero at $a=0$. Expanding with the function $\omega$ of E.8.1.20.3 gives $\gamma(a,b)=|a|^p+|b|^p-p\bigl(a|a|^{p-2}b+b|b|^{p-2}a\bigr)-\varepsilon_a\varepsilon_b\,\omega(|a|,|b|)$. At $p=3$ one has $\omega=0$ and the inequality reads $\operatorname{Tr}|A-B|^3\ge\operatorname{Tr}|A|^3+\operatorname{Tr}|B|^3-3\operatorname{Tr}(A|A|B)-3\operatorname{Tr}(B|B|A)$, a matrix form of the scalar inequality in the proof of [@thm-appe-lp-jung-l3-upper]. At $p=2$ one has $\gamma(a,b)=(a-b)^2$ and the two sides are equal. The proof has four steps.

The first step treats positive semidefinite matrices. Let $T_1,T_2$ be positive semidefinite of the same size and let $p\ge2$ be real. Then

$$
\operatorname{Tr}|T_1-T_2|^p+\bigl\langle(x+y)^p\bigr\rangle_{T_1,T_2}\ge2\operatorname{Tr}T_1^p+2\operatorname{Tr}T_2^p .
$$

At $p=2$ the two sides are equal. Let $p>2$ and write $(u)_+=\max(u,0)$. For real $t$ one has $|t|^p=\frac12p(p-1)(p-2)\int_0^\infty(|t|-s)_+^2\,s^{p-3}\,ds$. So it suffices to prove, for every $s\ge0$,

$$
\operatorname{Tr}(|T_1-T_2|-s)_+^2+\bigl\langle(x+y-s)_+^2\bigr\rangle_{T_1,T_2}\ge2\operatorname{Tr}(T_1-s)_+^2+2\operatorname{Tr}(T_2-s)_+^2 ,
$$

and then to multiply by $\frac12p(p-1)(p-2)s^{p-3}$ and integrate in $s$. Every term vanishes once $s$ exceeds the sum of the norms of the two matrices, and $s^{p-3}$ is integrable near zero.

For Hermitian matrices $X,Z$ and $s\ge0$ one has $\operatorname{Tr}(|X|-s)_+^2\ge2\operatorname{Tr}(XZ)-\operatorname{Tr}Z^2-2s\|Z\|_1$. Indeed, let $Y$ be the matrix obtained by clipping the eigenvalues of $X$ to the interval $[-s,s]$, and put $D=X-Y$. Then $\operatorname{Tr}D^2=\operatorname{Tr}(|X|-s)_+^2$, the inequality $\operatorname{Tr}(D-Z)^2\ge0$ gives $\operatorname{Tr}D^2\ge2\operatorname{Tr}(DZ)-\operatorname{Tr}Z^2$, and since the eigenvalues of $Y$ have absolute value at most $s$, $\operatorname{Tr}(YZ)\le s\|Z\|_1$. Take $X=T_1-T_2$ and $Z=G_1-G_2$ with $G_i=(T_i-s)_+$. Then $\|Z\|_1\le\operatorname{Tr}G_1+\operatorname{Tr}G_2$ and $T_iG_i=G_i^2+sG_i$, and after substitution

$$
\operatorname{Tr}(|T_1-T_2|-s)_+^2\ge\operatorname{Tr}G_1^2+\operatorname{Tr}G_2^2-2\operatorname{Tr}(T_1G_2)-2\operatorname{Tr}(T_2G_1)+2\operatorname{Tr}(G_1G_2).
$$

The last three terms on the right equal $-\bigl\langle2x(y-s)_++2y(x-s)_+-2(x-s)_+(y-s)_+\bigr\rangle_{T_1,T_2}$, and $\operatorname{Tr}G_1^2+\operatorname{Tr}G_2^2=\bigl\langle(x-s)_+^2+(y-s)_+^2\bigr\rangle_{T_1,T_2}$. So the inequality reduces to the following one for $x,y\ge0$:

$$
(x+y-s)_+^2\ge(x-s)_+^2+(y-s)_+^2+2x(y-s)_++2y(x-s)_+-2(x-s)_+(y-s)_+ .
$$

If $x,y\ge s$, the left side minus the right side equals $s^2$. If $x\ge s>y$ it equals $y^2$, and if $y\ge s>x$ it equals $x^2$. If $x,y<s$ the right side is zero.

The second step is a superadditivity statement. On the space of complex matrices of the given size take the inner product $(Y,Y')=\operatorname{Tr}(Y^*Y')$. For a positive semidefinite matrix $C$ let $\mathcal L_C$ be left multiplication $Y\mapsto CY$ and $\mathcal R_C$ right multiplication $Y\mapsto YC$. Both are positive semidefinite operators on this inner product space, and left multiplications commute with right multiplications. If $C=\sum_kc_k\Pi_k$ and $D=\sum_ld_l\Pi'_l$ are spectral decompositions, the joint spectral projections of $\mathcal L_C$ and $\mathcal R_D$ are $Y\mapsto\Pi_kY\Pi'_l$, so for a function $g$ of two variables $\bigl(I,g(\mathcal L_C,\mathcal R_D)I\bigr)=\langle g\rangle_{C,D}$, where $I$ is the identity matrix.

Let $\lambda>0$ and let $\mathcal L$ and $\mathcal R$ be commuting positive semidefinite operators on a finite-dimensional inner product space. For every vector $v$,

$$
\bigl(v,\mathcal L\mathcal R(\lambda+\mathcal L+\mathcal R)^{-1}v\bigr)=\inf_{v_1+v_2+v_3=v}\Bigl[(v_1,\mathcal Lv_1)+(v_2,\mathcal Rv_2)+\lambda^{-1}(v_3,\mathcal L\mathcal Rv_3)\Bigr].
$$

In a common eigenbasis the three quadratic forms are diagonal and the problem separates into coordinates. For a joint eigenvalue $(x,y)$ and a complex number $c$ one needs the infimum of $x|c_1|^2+y|c_2|^2+\lambda^{-1}xy|c_3|^2$ subject to $c_1+c_2+c_3=c$. For $x,y>0$ the Cauchy–Schwarz inequality gives $|c|^2\bigl(\frac1x+\frac1y+\frac{\lambda}{xy}\bigr)^{-1}=|c|^2\frac{xy}{\lambda+x+y}$. For $x=0$ or $y=0$ the infimum is zero.

Now let $C_1,D_1,C_2,D_2$ be positive semidefinite matrices of the same size, put $T_1=C_1+D_1$ and $T_2=C_2+D_2$, and write $\rho_\lambda(x,y)=xy/(\lambda+x+y)$. Then

$$
\langle\rho_\lambda\rangle_{T_1,T_2}\ge\langle\rho_\lambda\rangle_{C_1,D_2}+\langle\rho_\lambda\rangle_{D_1,C_2}.
$$

Indeed $\mathcal L_{T_1}=\mathcal L_{C_1}+\mathcal L_{D_1}$, $\mathcal R_{T_2}=\mathcal R_{D_2}+\mathcal R_{C_2}$, and

$$
\mathcal L_{T_1}\mathcal R_{T_2}-\mathcal L_{C_1}\mathcal R_{D_2}-\mathcal L_{D_1}\mathcal R_{C_2}=\mathcal L_{C_1}\mathcal R_{C_2}+\mathcal L_{D_1}\mathcal R_{D_2}
$$

is a positive semidefinite operator, because $(Y,CYC')=\|C^{1/2}YC'^{1/2}\|_2^2\ge0$ for positive semidefinite $C,C'$. So for every decomposition $I=v_1+v_2+v_3$, the three-term sum for the pair $(\mathcal L_{T_1},\mathcal R_{T_2})$ is at least the three-term sum for $(\mathcal L_{C_1},\mathcal R_{D_2})$ plus the one for $(\mathcal L_{D_1},\mathcal R_{C_2})$, and each of these two is at least its own infimum. Taking the infimum on the left gives the claim. Multiplying $C_1,D_1$ by $\sigma>0$ and $C_2,D_2$ by $\tau>0$ gives the same inequality for the function $xy/(\lambda+\sigma x+\tau y)$. This step needs no orthogonality condition.

The third step is a regrouping inequality. For $x,y\ge0$ write $\Upsilon(x,y)=(x+y)^p-x^p-y^p$. Suppose the four matrices above also satisfy $C_1C_2=0$ and $D_1D_2=0$, and let $2\le p\le3$. Then

$$
\langle\Upsilon\rangle_{T_1,T_2}\le\langle\Upsilon\rangle_{C_1,D_2}+\langle\Upsilon\rangle_{D_1,C_2}.
$$

At $p=2$ one has $\Upsilon=2xy$ and $\operatorname{Tr}(T_1T_2)=\operatorname{Tr}(C_1D_2)+\operatorname{Tr}(D_1C_2)$, because $\operatorname{Tr}(C_1C_2)=\operatorname{Tr}(D_1D_2)=0$. At $p=3$ one has $\Upsilon=3x^2y+3xy^2$. In the expansion of $\operatorname{Tr}(T_1^2T_2)$, every term other than $\operatorname{Tr}(C_1^2D_2)$ and $\operatorname{Tr}(D_1^2C_2)$ contains, cyclically under the trace, adjacent factors $C_1,C_2$ or adjacent factors $D_1,D_2$, and so vanishes; the same holds for $\operatorname{Tr}(T_1T_2^2)$. Equality holds in both cases.

Let $2<p<3$ and put $r=p-2$. The function $\Upsilon$ vanishes on both coordinate axes and has mixed partial derivative $p(p-1)(x+y)^r$, so

$$
\Upsilon(x,y)=p(p-1)\,xy\int_0^1\!\!\int_0^1(\sigma x+\tau y)^r\,d\tau\,d\sigma ,
$$

while for $u\ge0$ one has $u^r=\frac{\sin\pi r}{\pi}\int_0^\infty\lambda^{r-1}\frac{u}{\lambda+u}\,d\lambda$. Fix $\sigma,\tau\in(0,1]$ and $\lambda>0$, and put $u=\sigma x+\tau y$. Then $xy\,\frac{u}{\lambda+u}=xy-\lambda\,\frac{xy}{\lambda+\sigma x+\tau y}$. The first term $xy$ has the same value on both sides of the inequality; this is the case $p=2$, and it is the only place where the orthogonality conditions are used. By the second step, the value of the second term on the left is at most its value on the right. So the regrouping inequality holds for each function $xy\,u/(\lambda+u)$. These functions are nonnegative and bounded by $xy\min(1,u/\lambda)$, so one may multiply by $\lambda^{r-1}$ and integrate in $\lambda$, and then in $\sigma$ and $\tau$.

The fourth step. Let $C,D$ be positive semidefinite of the same size and let $2\le p\le3$. Then

$$
\operatorname{Tr}(C+D)^p\ge\bigl\langle(x+y)^p\bigr\rangle_{C,D}.
$$

At $p=2$ and $p=3$ expansion shows that the two sides are equal. Let $2<p<3$ and $r=p-2$. For $t\ge0$ one has $t^p=\frac{\sin\pi r}{\pi}\int_0^\infty\lambda^{r-1}\frac{t^3}{\lambda+t}\,d\lambda$; applying it to every eigenvalue of $C+D$ and to every $x+y$ writes both sides as integrals in $\lambda$. Moreover $\frac{t^3}{\lambda+t}=t^2-\lambda t+\lambda^2-\frac{\lambda^3}{\lambda+t}$, and $\operatorname{Tr}(C+D)^j=\langle(x+y)^j\rangle_{C,D}$ for $j=0,1,2$. So it suffices to prove, for every $\lambda>0$,

$$
\Bigl\langle\frac1{\lambda+x+y}\Bigr\rangle_{C,D}\ge\operatorname{Tr}(\lambda+C+D)^{-1}.
$$

Put $\mathcal M=\lambda+\mathcal L_C+\mathcal R_D$, a positive definite operator; by the spectral formula of the second step the left side equals $(I,\mathcal M^{-1}I)$. For a positive definite operator $\mathcal M$ and arbitrary vectors $v,w$, expanding $\bigl(w-\mathcal M^{-1}v,\mathcal M(w-\mathcal M^{-1}v)\bigr)\ge0$ gives $(v,\mathcal M^{-1}v)\ge2\operatorname{Re}(v,w)-(w,\mathcal Mw)$. Take $v=I$ and $w=Q$ with $Q=(\lambda+C+D)^{-1}$. Then $(I,Q)=\operatorname{Tr}Q$ and $(Q,\mathcal MQ)=\operatorname{Tr}\bigl(Q(\lambda Q+CQ+QD)\bigr)=\operatorname{Tr}\bigl(Q^2(\lambda+C+D)\bigr)=\operatorname{Tr}Q$. So the left side is at least $\operatorname{Tr}Q$.

Now combine the four steps. Given Hermitian matrices $A,B$, let $A_+,A_-$ be the positive and negative parts of $A$, so that $A=A_+-A_-$ and $A_+A_-=0$, and likewise for $B$. Take $C_1=A_+$, $C_2=A_-$, $D_1=B_-$ and $D_2=B_+$. Then $A-B=T_1-T_2$, $C_1C_2=0$ and $D_1D_2=0$. The inequality of the first step can be written as $\operatorname{Tr}|T_1-T_2|^p\ge\operatorname{Tr}T_1^p+\operatorname{Tr}T_2^p-\langle\Upsilon\rangle_{T_1,T_2}$. Using the first, third and fourth steps in turn, and the symmetry of $\Upsilon$:

$$
\begin{aligned}
\operatorname{Tr}|A-B|^p&\ge\operatorname{Tr}T_1^p+\operatorname{Tr}T_2^p-\langle\Upsilon\rangle_{T_1,T_2}\\
&\ge\operatorname{Tr}T_1^p+\operatorname{Tr}T_2^p-\langle\Upsilon\rangle_{A_+,B_+}-\langle\Upsilon\rangle_{A_-,B_-}\\
&\ge\bigl\langle(x+y)^p\bigr\rangle_{A_+,B_-}+\bigl\langle(x+y)^p\bigr\rangle_{A_-,B_+}-\langle\Upsilon\rangle_{A_+,B_+}-\langle\Upsilon\rangle_{A_-,B_-}.
\end{aligned}
$$

The matrices $A_\pm$ and $B_\pm$ are functions of $A$ and of $B$, so the last line can be written with the spectral projections of $A$ and $B$ as $\langle g\rangle_{A,B}$. With $a^+=\max(a,0)$ and $a^-=\max(-a,0)$, one has $g(a,b)=(a^++b^-)^p+(a^-+b^+)^p-\Upsilon(a^+,b^+)-\Upsilon(a^-,b^-)$. For $a\ge0\ge b$ this is $(a+|b|)^p$, for $a,b\ge0$ it is $a^p+b^p-\Upsilon(a,b)$, and the other two cases are symmetric. Hence $g=\gamma$, which proves the two-matrix inequality.

Let the sites $X_i$ be Hermitian. Take a Hermitian center $Z$ minimizing $\max_i\operatorname{Tr}|X_i-Z|^p$, write $A_i=X_i-Z$, and let $F$ be the minimum. If $F=0$ there is nothing to prove. The function $Z\mapsto\operatorname{Tr}|X_i-Z|^p$ is convex and continuously differentiable with gradient $-p\,A_i|A_i|^{p-2}$. As in E.8.1.20.1, there are weights $\mu_i\ge0$ with $\sum_i\mu_i=1$, positive only at sites of cost $F$, such that $\sum_i\mu_iA_i|A_i|^{p-2}=0$. By the expansion of $\gamma$, the two-matrix inequality gives

$$
\operatorname{Tr}|A_i-A_j|^p\ge\operatorname{Tr}|A_i|^p+\operatorname{Tr}|A_j|^p-p\operatorname{Tr}\bigl(A_i|A_i|^{p-2}A_j\bigr)-p\operatorname{Tr}\bigl(A_j|A_j|^{p-2}A_i\bigr)+N_{ij},
$$

where $N_{ij}=-\bigl\langle\varepsilon_a\varepsilon_b\,\omega(|a|,|b|)\bigr\rangle_{A_i,A_j}$. Sum over ordered pairs $i\ne j$ with weights $\mu_i\mu_j$. The left sides total $2W$, where $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|_p^p\le(1-P)\Delta_p(X)/2$. The first two terms on the right total $2(1-P)F$. If the terms with $i=j$ are included, the two kinds of mixed terms total zero by the balance condition, and the mixed terms with $i=j$ amount to $-2p\mu_i^2F$, so the mixed terms with $i\ne j$ total $2pPF$.

It remains to treat $N_{ij}$. For $2<p<3$ the integral representation in E.8.1.20.3 gives $-\omega(a,b)=c_p\int_0^\infty x^{3-p}\Phi_a(x)\Phi_b(x)\,dx$ for $a,b>0$. For real $t$ put $f_x(t)=\varepsilon_t\Phi_{|t|}(x)$. Then $N_{ij}=c_p\int_0^\infty x^{3-p}\operatorname{Tr}\bigl(f_x(A_i)f_x(A_j)\bigr)\,dx$, and the integral converges because $0\le\Phi_a(x)\le\min(a^2/2,\,a/x)$. Hence

$$
\sum_{i\ne j}\mu_i\mu_jN_{ij}=c_p\int_0^\infty x^{3-p}\Bigl[\operatorname{Tr}\Bigl(\sum_i\mu_if_x(A_i)\Bigr)^2-\sum_i\mu_i^2\operatorname{Tr}f_x(A_i)^2\Bigr]dx\ge-\sum_i\mu_i^2N_{ii}.
$$

Since $\omega(a,a)=(2^p-2-2p)a^p$, one has $N_{ii}=(2p+2-2^p)\operatorname{Tr}|A_i|^p$. At $p=3$, $N_{ij}=0$. At $p=2$, $\omega(a,b)=-2ab$ and $N_{ij}=2\operatorname{Tr}(A_iA_j)$, and again $\sum_{i\ne j}\mu_i\mu_jN_{ij}\ge-\sum_i\mu_i^2N_{ii}$. So these terms total at least $-(2p+2-2^p)PF$, and altogether

$$
2W\ge\bigl[2(1-P)+2pP-(2p+2-2^p)P\bigr]F=\bigl(2+(2^p-4)P\bigr)F .
$$

At most $k$ sites have positive weight, so $P\ge1/k$, and $(1-P)/(2+(2^p-4)P)$ is decreasing in $P$. Therefore

$$
F\le\frac{1-P}{2+(2^p-4)P}\,\Delta_p(X)\le\frac{k-1}{2(k-2+2^{p-1})}\,\Delta_p(X).
$$

For a general list of complex matrices, replace each $X$ by the Hermitian matrix $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$, which doubles the $p$-th power of every distance. Take a center $\tilde Z$ of these Hermitian sites. Conjugation by $U=\operatorname{diag}(I,-I)$ sends every site to its negative, so the site costs at $-U\tilde ZU$ equal those at $\tilde Z$. The average of the two has only off-diagonal blocks and does not increase any site cost, and its upper right block is a center for the original list. Approximating the sites by finite-rank compressions, the argument given for $L_p$ at the start of this section carries the bound to $S_p$. Conversely, diagonal matrices embed $\ell_p^d$ isometrically in $S_p^d$, taking the diagonal part of a matrix does not increase the Schatten norm and fixes diagonal matrices, and replacing the diagonal entries by their real parts does not increase the distance to any real diagonal site, so the ordered-pair cloud keeps its minimal radius in the matrix space. Together with the real formula of E.8.1.20.3 this gives the equality; at $p=3$ the real side is [@thm-appe-lp-jung-l3-upper] with [@thm-appe-lp-jung-l3-attainment]. The reduction, the passage to $S_p$ and the lower bound of this paragraph hold for every real $p>1$ and are used again below.

The third and fourth steps and the integral representation of the kernel $-\omega$ all use $p\le3$. The witnesses below show that the conclusion itself fails for $k\ge4$ and $p>3$.

The argument above still holds when the center is restricted to the real affine hull of the sites, again for $2\le p\le3$. Let $V$ be the real affine hull of the Hermitian sites $X_1,\ldots,X_k$ and $V_0$ the real linear span of the differences $X_i-X_j$. Take a minimizing center $Z$ in $V$; the balance condition becomes $\sum_i\mu_i\operatorname{Tr}\bigl(A_i|A_i|^{p-2}H\bigr)=0$ for every $H\in V_0$. Each $A_j=X_j-Z$ lies in $V_0$, and the summation above uses the balance condition only at $H=A_j$, so the same bound holds, with $Z\in V$. Replacing matrices by functions in a real space $L_p(m)$ over a positive measure $m$ and traces by integrals, and using pointwise the bound $K\ge(2^p-4)\sum_i\mu_i^2|a_i|^p$ of E.8.1.20.3, gives the same conclusion: the derivation there does not use the balance condition, and for $v\in V_0$ the cost $s\mapsto\int|a_i-sv|^p\,dm$ is differentiable at $s=0$, because for $|s|\le1$ the difference quotient is dominated by the integrable function $p(|a_i|+|v|)^{p-1}|v|$.

Consequently the constant depends only on the dimension of the affine hull. Let $d\ge1$ and let finitely many Hermitian sites lie in one real affine subspace $V$ of dimension $d$. Then there is $Z\in V$ with

$$
\max_i\|X_i-Z\|_p^p\le\frac{d}{2(d-1+2^{p-1})}\,\Delta_p(X),
$$

whatever the number of sites. For at most $d+1$ sites this follows directly from the bound, because $(k-1)/(2(k-2+2^{p-1}))$ is increasing in $k$. For more sites, the sets $\{Z\in V:\|X_i-Z\|_p^p\le\frac{d}{2(d-1+2^{p-1})}\Delta_p(X)\}$ are convex. Any $d+1$ of them have a common point: apply the previous conclusion to the corresponding $d+1$ sites; the resulting center lies in their affine hull, hence in $V$, and the diameter of these sites is at most that of the whole list. By Helly's theorem in $V$ all of them have a common point. For $d=2$ the coefficient on the right is $1/(1+2^{p-1})$, the constant for three sites.

**An upper bound at every exponent, and the constant for unrestricted list size (`manual derivation`).** For every real $p\ge2$ and every $k\ge2$,

$$
J_k(S_p)^p\le\frac{k-1}{2(k+p-2)}<\frac12,\qquad\text{hence}\qquad\sup_kJ_k(S_p)=\sup_kJ_k(L_p)=2^{-1/p}.
$$

This derivation is not formalized and is not counted as Lean-verified.

At $p=2$ the bound is $(k-1)/(2k)$, which is contained in the equality above. Let $p>2$. For real $t$ and $s\ge0$ put $h_s(t)=\varepsilon_t(|t|-s)_+$. Let $A,B$ be Hermitian matrices of the same size. In the inequality $\operatorname{Tr}(|X|-s)_+^2\ge2\operatorname{Tr}(XZ)-\operatorname{Tr}Z^2-2s\|Z\|_1$ of the first step above, take $X=A-B$ and $Z=h_s(A)-h_s(B)$. Then $\|Z\|_1\le\operatorname{Tr}|h_s(A)|+\operatorname{Tr}|h_s(B)|$, and for real $a$ one has $2a\,h_s(a)-h_s(a)^2-2s|h_s(a)|=(|a|-s)_+^2$, so

$$
\operatorname{Tr}(|A-B|-s)_+^2\ge\operatorname{Tr}(|A|-s)_+^2+\operatorname{Tr}(|B|-s)_+^2-2\operatorname{Tr}\bigl(A\,h_s(B)\bigr)-2\operatorname{Tr}\bigl(B\,h_s(A)\bigr)+2\operatorname{Tr}\bigl(h_s(A)h_s(B)\bigr).
$$

Multiply by $\frac12p(p-1)(p-2)s^{p-3}$ and integrate in $s$. Since $p(p-1)(p-2)\int_0^\infty h_s(t)\,s^{p-3}\,ds=p\,t|t|^{p-2}$, this gives

$$
\operatorname{Tr}|A-B|^p\ge\operatorname{Tr}|A|^p+\operatorname{Tr}|B|^p-p\operatorname{Tr}\bigl(A|A|^{p-2}B\bigr)-p\operatorname{Tr}\bigl(B|B|^{p-2}A\bigr)+\mathcal I(A,B),
$$

where $\mathcal I(A,B)=p(p-1)(p-2)\int_0^\infty s^{p-3}\operatorname{Tr}\bigl(h_s(A)h_s(B)\bigr)\,ds$, and $\mathcal I(A,A)=2\operatorname{Tr}|A|^p$.

Keep the sites, the minimizing center, the weights and the balance condition as above; they are available for every real $p>1$. Apply this inequality to $A_i,A_j$ and sum over the ordered pairs $i\ne j$ with weights $\mu_i\mu_j$. As above, the first two terms sum to $2(1-P)F$ and the mixed terms to $2pPF$, while

$$
\sum_{i\ne j}\mu_i\mu_j\,\mathcal I(A_i,A_j)=p(p-1)(p-2)\int_0^\infty s^{p-3}\Bigl[\operatorname{Tr}\Bigl(\sum_i\mu_ih_s(A_i)\Bigr)^2-\sum_i\mu_i^2\operatorname{Tr}h_s(A_i)^2\Bigr]ds\ge-2PF .
$$

Hence $2W\ge\bigl(2+(2p-4)P\bigr)F$. Together with $W\le(1-P)\Delta_p(X)/2$ and $P\ge1/k$ this gives

$$
F\le\frac{1-P}{2+(2p-4)P}\,\Delta_p(X)\le\frac{k-1}{2(k+p-2)}\,\Delta_p(X).
$$

Complex matrices and $S_p$ are handled by the reductions above.

The right-hand side is below $\frac12$ for every $k$. On the other hand $J_k(S_p)\ge J_k(L_p)$, and the formula $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$ of E.8.1.20.3 tends to $\frac12$ as $k$ grows. So both suprema equal $2^{-1/p}$, and neither is attained at a finite $k$: the separation found below for $p>3$ occurs only at finite list sizes, and the two constants tend to the same limit as the list grows. For $2<p\le3$ this bound is weaker than the exact value above, and at $p=4$ it is weaker than the bound $k(k-1)/(2(k+2)^2)$ below.

**The same witness at a general exponent (`manual derivation`).** For a general $p\ge1$ keep $\|A\|_p^p=\operatorname{Tr}((A^*A)^{p/2})$. The power sums in the table determine the spectra of both kinds of matrices. Direct computation gives $\operatorname{Tr}Y_i=0$ and $\operatorname{Tr}Y_i^2=24$, and with the entries $288$ and $3456$ of the table this yields $\sum_\lambda\lambda^2(\lambda^2-12)^2=0$, where $\lambda$ runs over the eigenvalues of $Y_i$. So the eigenvalues of $Y_i$ are $\pm2\sqrt3$ and a double zero. For $i\ne j$, the first and third powers of $Y_i-Y_j$ have trace zero, $\operatorname{Tr}(Y_i-Y_j)^2=64$, and with the entry $1792$ the characteristic polynomial is $x^4-32x^2+64$, with roots $\pm(2\sqrt3+2)$ and $\pm(2\sqrt3-2)$. Hence for every $p\ge1$,

$$
\|Y_i\|_p^p=2\cdot12^{p/2},\qquad
\|Y_i-Y_j\|_p^p=2\bigl[(2\sqrt3+2)^p+(2\sqrt3-2)^p\bigr].
$$

For an arbitrary complex center $Z$, take $V_i=Y_i/(2\sqrt3)$. Its eigenvalues are $\pm1$ and a double zero, and $\sum_iV_i=0$. Hölder's inequality for Schatten norms gives $2^{1-1/p}\|Y_i-Z\|_p\ge\operatorname{Re}\operatorname{Tr}((Y_i-Z)V_i)=4\sqrt3-\operatorname{Re}\operatorname{Tr}(ZV_i)$. Averaging over $i$ removes the term containing $Z$, so $\max_i\|Y_i-Z\|_p\ge2^{1/p}\cdot2\sqrt3$, that is, $\max_i\|Y_i-Z\|_p^p\ge2\cdot12^{p/2}$. Therefore, for every $p\ge1$,

$$
J_4(S_p)^p\ge\frac{1}{(1+x)^p+(1-x)^p},\qquad x=3^{-1/2},
$$

which is $9/56$ at $p=4$ and $27/416$ at $p=6$.

Let $k\ge4$, and suppose there is a $k\times k$ unitary matrix $U$ with zero diagonal whose off-diagonal entries all have modulus $(k-1)^{-1/2}$. Then the same lower bound holds with $x=(k-1)^{-1/2}$. Let $e_1,\ldots,e_k$ be the standard basis of $\mathbb C^k$, and put $f_i=Ue_i$ and $u_i=e_ie_i^*-f_if_i^*$. Since $\langle e_i,f_i\rangle=U_{ii}=0$, the eigenvalues of $u_i$ are $\pm1$ and zeros, and $\sum_iu_i=I-UU^*=0$. For $i\ne j$ write $u_i-u_j$ as $(e_ie_i^*+f_jf_j^*)-(e_je_j^*+f_if_i^*)$. Each of $e_i,f_j$ is orthogonal to each of $e_j,f_i$, so the two brackets act on two mutually orthogonal planes. When the inner product of two unit vectors has modulus $x$, the sum of the projections onto them has eigenvalues $1\pm x$ on the plane they span. So the eigenvalues of $u_i-u_j$ are $\pm(1+x)$, $\pm(1-x)$ and zeros, $\|u_i\|_p^p=2$, and $\|u_i-u_j\|_p^p=2[(1+x)^p+(1-x)^p]$. Replacing both $Y_i$ and $V_i$ by $u_i$ in the Hölder argument above gives $\max_i\|u_i-Z\|_p^p\ge2$ for every center $Z$. For $k=6$ one may take $U=C/\sqrt5$, where $C$ is the symmetric matrix with zero diagonal whose first row is $(0,1,1,1,1,1)$ and whose remaining $5\times5$ block is the circulant matrix with first row $(0,1,-1,-1,1)$. For $k=5$ one may take $U=C'/2$, where $C'$ is the circulant matrix with first row $(0,1,\rho,\rho,1)$ and $\rho=e^{2\pi i/3}$: the inner product of two different rows has three non-zero terms, namely $1$, $\rho$ and $\rho^2$ in some order. For $k=3$ there is no such matrix: the inner product of two rows would consist of a single non-zero term.

By the derivation at the end of E.8.1.20.3, $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))=1/(2+(2^p-2)x^2)$ for every real $p\ge2$, with the same $x$. For fixed $0<x<1$, which of the two values is larger is decided by the sign of

$$
h(p)=2+(2^p-2)x^2-(1+x)^p-(1-x)^p .
$$

The function $h$ is an exponential sum with four terms. By induction with Rolle's theorem, an exponential sum with $n$ terms has at most $n-1$ real zeros counted with multiplicity. Here $h(1)=h(2)=h(3)=0$, and $h(p)\to+\infty$ as $p\to\infty$. So $h>0$ for $p>3$ and $h<0$ for $2<p<3$. Hence for $k=4$, $k=5$, $k=6$ and every other $k$ that admits such a matrix $U$, $J_k(S_p)>J_k(L_p)$ at every real exponent $p>3$, while the two are equal at $p=3$. For $2<p<3$ the matrix witness stays strictly below the real value.

**Every list size from four on (`manual derivation`).** For every $k\ge4$ and every real $p>3$, $J_k(S_p)>J_k(L_p)$. This derivation is not formalized and is not counted as Lean-verified.

A direct sum carries the witness from $m$ sites to every longer list. Let $4\le m\le k$, suppose an $m\times m$ matrix $U$ of the kind above exists, and write $x=(m-1)^{-1/2}$. For each $m$-element subset $\mathcal S$ of $\{1,\ldots,k\}$ take a copy of $\mathbb C^m$ and a copy of the list $u_1,\ldots,u_m$ above, with its members indexed by the elements of $\mathcal S$; call them $u^{\mathcal S}_i$ for $i\in\mathcal S$, and put $u^{\mathcal S}_i=0$ for $i\notin\mathcal S$. Let $X_i=\bigoplus_{\mathcal S}u^{\mathcal S}_i$ be the block-diagonal matrix with these blocks. A site lies in $n_1=\binom{k-1}{m-1}$ of the subsets, two different sites lie together in $n_2=\binom{k-2}{m-2}$ of them, and $n_3=\binom{k-2}{m-1}$ subsets contain the first of two different sites but not the second. The $p$-th power of a Schatten norm adds over diagonal blocks. So $\|X_i\|_p^p=2n_1$, and for $i\ne j$

$$
\|X_i-X_j\|_p^p=2n_2\bigl[(1+x)^p+(1-x)^p\bigr]+4n_3 .
$$

The eigenvalues of $X_i$ are $\pm1$ and zeros, and $\sum_iX_i=0$ because the sum vanishes in every block. For an arbitrary complex center $Z$, Hölder's inequality gives $(2n_1)^{1-1/p}\|X_i-Z\|_p\ge\operatorname{Re}\operatorname{Tr}((X_i-Z)X_i)=2n_1-\operatorname{Re}\operatorname{Tr}(ZX_i)$. Averaging over $i$ removes the term containing $Z$, so $\max_i\|X_i-Z\|_p^p\ge2n_1$. Since $n_1=\frac{k-1}{m-1}n_2$ and $n_3=\frac{k-m}{m-1}n_2$, for every $p\ge1$

$$
J_k(S_p)^p\ge\frac{k-1}{(m-1)\bigl[(1+x)^p+(1-x)^p\bigr]+2(k-m)},\qquad x=(m-1)^{-1/2}.
$$

For $p>3$ the inequality $h(p)>0$ at this $x$ reads $(m-1)\bigl[(1+x)^p+(1-x)^p\bigr]<2(m-1)+2^p-2$. The denominator is then smaller than $2(k-2+2^{p-1})$, and the bound exceeds $J_k(L_p)^p$. The choice $m=4$ is available for every $k\ge4$, which proves the claim. At $p=4$ the bound is $(k-1)/(2k+10+2/(m-1))$, against the real value $(k-1)/(2k+12)$. It equals $3(k-1)/(2(3k+16))$ for $m=4$, and $8/41$ for $m=k=5$.

**Three sites above exponent four (`manual derivation`).** For every real $p>4$, $J_3(S_p)\ge3^{-1/2}>J_3(L_p)$. This derivation is not formalized and is not counted as Lean-verified.

Take the real symmetric matrices

$$
\Sigma_1=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
\Sigma_2=\frac12\begin{pmatrix}-1&\sqrt3\\\sqrt3&1\end{pmatrix},\qquad
\Sigma_3=\frac12\begin{pmatrix}-1&-\sqrt3\\-\sqrt3&1\end{pmatrix}.
$$

Each has trace zero and determinant $-1$, so its eigenvalues are $\pm1$, and $\Sigma_1+\Sigma_2+\Sigma_3=0$. Each difference $\Sigma_i-\Sigma_j$ with $i\ne j$ has trace zero and determinant $-3$, so its eigenvalues are $\pm\sqrt3$. Hence $\|\Sigma_i\|_p^p=2$ and $\|\Sigma_i-\Sigma_j\|_p^p=2\cdot3^{p/2}$ for every $p\ge1$. The Hölder argument, with $\Sigma_i$ in the place of $X_i$ and $2$ in the place of $2n_1$, gives $\max_i\|\Sigma_i-Z\|_p^p\ge2$ for every complex center $Z$. So $J_3(S_p)\ge3^{-1/2}$ for every $p\ge1$. This is the Euclidean ratio of an equilateral triangle: on the plane spanned by the three matrices every Schatten norm is a multiple of the Euclidean norm.

On the real side $J_3(L_p)^p=1/(1+2^{p-1})$ for $p\ge2$. The exponential sum $1+2^{p-1}-3^{p/2}$ has three terms, so it has at most two real zeros. It vanishes at $p=2$ and at $p=4$, and it tends to $+\infty$ as $p\to\infty$. So $3^{p/2}<1+2^{p-1}$ for $p>4$, which is the strict inequality claimed, and $3^{p/2}>1+2^{p-1}$ for $2<p<4$. At $p=4$ the witness gives $1/9$, which is the exact common value by the derivation for three sites below. For $2<p<4$ it stays below the real value.

**An upper bound on the matrix side for exponent four (`manual derivation`).** For every $k\ge2$ one has $J_k(S_4)^4\le\frac{k(k-1)}{2(k+2)^2}$. At $k=2$ this is the exact value $1/16$. The next paragraph gives smaller upper bounds for $k\ge5$, and the two derivations after it give the exact values at $k=3$ and $k=4$, which are smaller than this bound. This derivation is not formalized and is not counted as Lean-verified.

The reduction from complex matrices to Hermitian ones and the passage to $S_4$ are the same as in the case of exponents from two to three above, with fourth powers in place of $p$-th powers. So let the sites $X_i$ be Hermitian matrices, take a Hermitian center $Z$ minimizing $\max_i\operatorname{Tr}(X_i-Z)^4$, put $A_i=X_i-Z$, and let $F$ be the minimum. The cost $Z\mapsto\operatorname{Tr}(X_i-Z)^4$ is convex and continuously differentiable with gradient $-4A_i^3$, so there are weights $\mu_i\ge0$ with $\sum_i\mu_i=1$, supported on the active sites, such that $\sum_i\mu_iA_i^3=0$. Sites of weight zero play no role below; let all sums run over the sites with $\mu_i>0$, of which there are at most $k$, and each of which has $\operatorname{Tr}A_i^4=F$. Put

$$
Q=\sum_i\mu_iA_i^2,\qquad T=\operatorname{Tr}Q^2,\qquad E=\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_iA_jA_iA_j).
$$

By the cyclicity of the trace, $\operatorname{Tr}(A-B)^4=\operatorname{Tr}A^4+\operatorname{Tr}B^4-4\operatorname{Tr}(A^3B)-4\operatorname{Tr}(AB^3)+4\operatorname{Tr}(A^2B^2)+2\operatorname{Tr}(ABAB)$ for Hermitian $A,B$. Sum over all ordered pairs with the weights $\mu_i\mu_j$. The balance condition removes the terms that contain a cube, since for example $\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j)=\operatorname{Tr}\bigl((\sum_i\mu_iA_i^3)(\sum_j\mu_jA_j)\bigr)=0$. This gives $2W=2F+4T+2E$, that is, $W=F+2T+E$, where $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|_4^4\le\bigl(1-\sum_i\mu_i^2\bigr)\Delta_4(X)/2$ and $\sum_i\mu_i^2\ge1/k$.

The first estimate uses pairs. For real $\lambda$ the matrix $K_{ij}=\frac12(A_iA_j+A_jA_i)+\frac\lambda2(A_i^2+A_j^2)$ is Hermitian, so $\operatorname{Tr}K_{ij}^2\ge0$. Expanding and summing over all ordered pairs with the weights $\mu_i\mu_j$, the balance condition again removes the terms with a cube, and the sum equals $\frac12(E+T)+\frac{\lambda^2}{2}(F+T)$. The terms with $i=j$ contribute $(1+\lambda)^2F\sum_i\mu_i^2$, and the others are nonnegative. Hence

$$
E+(1+\lambda^2)T\ge\Bigl[2(1+\lambda)^2\sum_i\mu_i^2-\lambda^2\Bigr]F .
$$

The second estimate is $T\ge2F/k$. Write $A_i=P_i-N_i$ with positive semidefinite $P_i,N_i$ and $P_iN_i=0$. Then $A_i^2=P_i^2+N_i^2$, $A_i^3=P_i^3-N_i^3$ and $A_i^4=P_i^4+N_i^4$. The balance condition says that $\sum_i\mu_iP_i^3$ and $\sum_i\mu_iN_i^3$ are the same matrix; call it $B$. Put $Q_+=\sum_i\mu_iP_i^2$ and $Q_-=\sum_i\mu_iN_i^2$, so that $Q=Q_++Q_-$, and, without weights,

$$
\mathcal P=\Bigl(\sum_iP_i^4\Bigr)^{1/2},\qquad \mathcal N=\Bigl(\sum_iN_i^4\Bigr)^{1/2},\qquad R_+=\operatorname{Tr}\mathcal P^2,\qquad R_-=\operatorname{Tr}\mathcal N^2 .
$$

Then $R_++R_-=\sum_i\operatorname{Tr}A_i^4\le kF$. The square root preserves the order of positive semidefinite matrices: if $0\le X\le Y$ and $v$ is a unit eigenvector of $D=Y^{1/2}-X^{1/2}$ with eigenvalue $\delta$, then $Y-X=Y^{1/2}D+DX^{1/2}$ gives $0\le\langle v,(Y-X)v\rangle=\delta\langle v,(Y^{1/2}+X^{1/2})v\rangle$; if the last factor is zero then $Y^{1/2}v=X^{1/2}v=0$ and $\delta=0$, and otherwise $\delta\ge0$. Applying this twice to $P_i^4\le\mathcal P^2$ gives $P_i\le\mathcal P^{1/2}$, and likewise $N_i\le\mathcal N^{1/2}$.

Let $F_+=\sum_i\mu_i\operatorname{Tr}P_i^4$ and $F_-=\sum_i\mu_i\operatorname{Tr}N_i^4$, so that $F=F_++F_-$. From $P_i\le\mathcal P^{1/2}$ one gets $\operatorname{Tr}P_i^4=\operatorname{Tr}(P_i^{3/2}P_iP_i^{3/2})\le\operatorname{Tr}(\mathcal P^{1/2}P_i^3)$, so

$$
F_+\le\operatorname{Tr}(\mathcal P^{1/2}B)=\sum_j\mu_j\operatorname{Tr}(\mathcal P^{1/2}N_j^3)\le\sum_j\mu_j\operatorname{Tr}(N_j\mathcal P^{1/2}N_j\mathcal N^{1/2}),
$$

where the last step uses $\operatorname{Tr}(\mathcal P^{1/2}N_j^3)=\operatorname{Tr}(C_jN_j)$ with $C_j=N_j\mathcal P^{1/2}N_j\ge0$, together with $\operatorname{Tr}(C_jN_j)=\operatorname{Tr}(C_j^{1/2}N_jC_j^{1/2})\le\operatorname{Tr}(C_j^{1/2}\mathcal N^{1/2}C_j^{1/2})$, which follows from $N_j\le\mathcal N^{1/2}$. The Cauchy–Schwarz inequality for the trace inner product gives $\operatorname{Tr}(N_j\mathcal P^{1/2}N_j\mathcal N^{1/2})=\operatorname{Tr}((\mathcal P^{1/2}N_j)^*(N_j\mathcal N^{1/2}))\le[\operatorname{Tr}(N_j^2\mathcal P)\operatorname{Tr}(N_j^2\mathcal N)]^{1/2}$, and the Cauchy–Schwarz inequality over $j$ with the weights $\mu_j$ then gives $F_+\le[\operatorname{Tr}(Q_-\mathcal P)\operatorname{Tr}(Q_-\mathcal N)]^{1/2}$. In the same way $F_-\le[\operatorname{Tr}(Q_+\mathcal P)\operatorname{Tr}(Q_+\mathcal N)]^{1/2}$. For every $t>0$ the inequality between the geometric and the arithmetic mean therefore gives

$$
F\le\tfrac12\operatorname{Tr}\bigl(Q\,(t\mathcal P+\mathcal N/t)\bigr)\le\tfrac12\,T^{1/2}\,\bigl[t^2R_++R_-/t^2+2\operatorname{Tr}(\mathcal P\mathcal N)\bigr]^{1/2},
$$

and $\operatorname{Tr}(\mathcal P\mathcal N)\le(R_+R_-)^{1/2}$. If $R_+=0$ or $R_-=0$, then all $P_i$ or all $N_i$ vanish, so $B=0$, all $A_i$ vanish and $F=0$. Otherwise take $t^2=(R_-/R_+)^{1/2}$: the bracket is at most $4(R_+R_-)^{1/2}\le2(R_++R_-)$. Hence $F^2\le\frac12T(R_++R_-)\le\frac12kTF$, which is $T\ge2F/k$. The same argument without the equal traces gives $\operatorname{Tr}(Q^2)\sum_i\operatorname{Tr}A_i^4\ge2\bigl(\sum_i\mu_i\operatorname{Tr}A_i^4\bigr)^2$, with equality for $A_2=-A_1$ and $\mu_1=\mu_2=\frac12$.

Now take $\lambda=2/k$. Since $k\ge2$, one has $1-\lambda^2\ge0$, so the estimate $T\ge2F/k$ may be multiplied by $1-\lambda^2$. By the two estimates and $\sum_i\mu_i^2\ge1/k$,

$$
2T+E=(1-\lambda^2)T+\bigl[E+(1+\lambda^2)T\bigr]\ge\Bigl[\frac{2(1-\lambda^2)}{k}+\frac{2(1+\lambda)^2}{k}-\lambda^2\Bigr]F=\Bigl(\frac4k+\frac4{k^2}\Bigr)F .
$$

So $\frac{(k+2)^2}{k^2}F\le W\le\bigl(1-\frac1k\bigr)\frac{\Delta_4(X)}{2}$, that is,

$$
F\le\frac{k(k-1)}{2(k+2)^2}\,\Delta_4(X).
$$

**Smaller upper bounds from five sites on (`manual derivation`).** For every $k\ge2$, $J_k(S_4)^4\le\frac{7(k-1)^2}{2(7k^2+26k-28)}$, which is smaller than the bound $\frac{k(k-1)}{2(k+2)^2}$ above exactly when $k\ge5$; moreover $J_k(S_4)^4\le\frac{12(k-1)^2}{24k^2+88k-89}$ (the smallest of the three at $k=5,6$) and $J_k(S_4)^4\le\frac{k-1}{2(k+4\sqrt6-5)}$ (the smallest from $k\ge10$ on). For $5\le k\le12$ there are upper bounds smaller than all three: $J_5(S_4)^4\le\frac{17025}{85153}<\frac15$, $J_6(S_4)^4\le\frac{466875}{2042152}<\frac{500}{2187}$, and $J_k(S_4)^4\le\frac{k-1}{2(k+x_k)}$ for $7\le k\le12$, where $x_k=\frac{4794}{1025}+\frac{20164}{123(109k-9)}$. For $5\le k\le20$ a computer-assisted proof (argument below) gives still smaller upper bounds: $J_5(S_4)^4\le\frac{10}{51}$, $J_6(S_4)^4\le\frac{50}{223}$, $J_7(S_4)^4\le\frac{25}{101}$, $J_8(S_4)^4\le\frac{35}{131}$, and $J_k(S_4)^4<\frac{k-1}{2(k+5)}$ for $5\le k\le20$. The lower-bound formula $\frac{k-1}{2k+10+2/(m-1)}$ above with $m=k$ gives $J_5(S_4)^4\ge\frac8{41}$ and $J_6(S_4)^4\ge\frac{25}{112}$, so the exact values for $k\ge5$ remain undetermined. This derivation is not formalized and is not counted as Lean-verified.

Keep the notation above, and write $\eta=\sum_i\mu_i^2$, $A_i=P_i-N_i$, $Q_\pm$ as above and $V=2\operatorname{Tr}(Q_+Q_-)$. First take two sites $A=P-N$ and $B=P'-N'$. Put $u=\|PP'\|_2^2+\|NN'\|_2^2$, $v=\|PN'\|_2^2+\|NP'\|_2^2$, $s=\operatorname{Tr}(PBPB)+\operatorname{Tr}(NBNB)+\operatorname{Tr}(P'AP'A)+\operatorname{Tr}(N'AN'A)$, and for real $x,y$ let $L(x,y)=\operatorname{Tr}(P(xP'-yN')P(xP'-yN'))+\operatorname{Tr}(N(xN'-yP')N(xN'-yP'))+\operatorname{Tr}(P'(xP-yN)P'(xP-yN))+\operatorname{Tr}(N'(xN-yP)N'(xN-yP))$; each term has the form $\operatorname{Tr}(PHPH)=\|P^{1/2}HP^{1/2}\|_2^2\ge0$, so $L\ge0$, and $L(1,1)=s$. The four products $w_1,\ldots,w_4=PP',PN',NP',NN'$ are pairwise orthogonal in the trace inner product (for instance $\operatorname{Tr}((PP')^*PN')=\operatorname{Tr}(P^2N'P')=0$), so $\operatorname{Tr}(ABAB)$, $s$, $L(x,y)$ and $\|x\{P,P'\}+x\{N,N'\}-y\{P,N'\}-y\{N,P'\}\|_2^2$, $\|[P+N,P'+N']\|_2^2$, $\|[P,P']-[N,N']\|_2^2$, $\|[P,N']-[N,P']\|_2^2$ are all linear combinations of $u$, $v$ and the real numbers $\operatorname{Re}\operatorname{Tr}(w_iw_j)$ ($i\le j$). Comparing coefficients gives three identities: $\operatorname{Tr}(ABAB)+2u+\frac27v-\frac5{14}s$ equals $\frac17L(2,1)$ plus a nonnegative combination of the last four squared norms; $\operatorname{Tr}(ABAB)+2u+\frac13v-\frac{23}{48}s$ equals a nonnegative combination of the last four squared norms; and $\operatorname{Tr}(ABAB)+2u+\varepsilon v$ with $\varepsilon=10-4\sqrt6$ equals $\frac12L(2b,1)$ plus such a combination, $b=(4-\varepsilon)/(4(1+\varepsilon))$. So all three quantities are nonnegative, and the $\varepsilon$ in the third cannot be lowered: equality holds for rank-one projections of order two with $P+N=P'+N'=I$ and $\operatorname{Tr}(PP')=1-\sqrt6/4$. Next, $\mu_iP_i^2\le Q_+$ and the operator monotonicity of the square root give $Q_+^{1/2}\ge\mu_i^{1/2}P_i$, and likewise $Q_-^{1/2}\ge\mu_i^{1/2}N_i$; by the balance condition $\sum_i\mu_iP_i^3=\sum_i\mu_iN_i^3$, the quantity $G=\sum_i\mu_i[\operatorname{Tr}(P_i^3Q_-^{1/2})+\operatorname{Tr}(N_i^3Q_+^{1/2})]$ also equals $\sum_i\mu_i[\operatorname{Tr}(N_i^3Q_-^{1/2})+\operatorname{Tr}(P_i^3Q_+^{1/2})]\ge F\sum_i\mu_i^{3/2}$, while the Cauchy–Schwarz inequality gives $G\le(FV)^{1/2}$, so $V\ge F(\sum_i\mu_i^{3/2})^2\ge F/k$. Next, for real $c$, adding $\operatorname{Tr}(P_i(A_j+cP_i)P_i(A_j+cP_i))\ge0$ and $\operatorname{Tr}(N_i(A_j-cN_i)N_i(A_j-cN_i))\ge0$ gives $\operatorname{Tr}(P_iA_jP_iA_j)+\operatorname{Tr}(N_iA_jN_iA_j)\ge-2c\operatorname{Tr}(A_i^3A_j)-c^2F$; by the balance condition $\sum_{i\ne j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j)=-\eta F$, and $c=\eta/(1-\eta)$ gives $\sum_{i\ne j}\mu_i\mu_j[\operatorname{Tr}(P_iA_jP_iA_j)+\operatorname{Tr}(N_iA_jN_iA_j)]\ge\eta^2F/(1-\eta)$. Finally, $T=\operatorname{Tr}Q_+^2+\operatorname{Tr}Q_-^2+V$ and $\operatorname{Tr}Q_+^2+\operatorname{Tr}Q_-^2=\eta F+\sum_{i\ne j}\mu_i\mu_ju_{ij}$ give the exact decomposition $2T+E=3\eta F+2V+\sum_{i\ne j}\mu_i\mu_j[\operatorname{Tr}(A_iA_jA_iA_j)+2u_{ij}]$, where $u_{ij},v_{ij},s_{ij}$ are the quantities above for the pair $(A_i,A_j)$, $\sum_{i\ne j}\mu_i\mu_jv_{ij}=V$, and $\sum_{i\ne j}\mu_i\mu_js_{ij}$ is twice the sum of the previous sentence. Inserting the three pair identities in turn gives $2T+E\ge F[3\eta+\frac{12}{7k}+\frac57\frac{\eta^2}{1-\eta}]\ge F[\frac4k+\frac57\frac{\eta}{1-\eta}]$, $2T+E\ge F[3\eta+\frac5{3k}+\frac{23}{24}\frac{\eta^2}{1-\eta}]$ and $2T+E\ge F[3\eta+\frac{4\sqrt6-8}{k}]$. All three lower bounds increase with $\eta$, so the upper bound on $F/\Delta_4(X)$ obtained from $W=F+2T+E\le(1-\eta)\Delta_4(X)/2$ is largest at $\eta=1/k$, and inserting that value gives the three upper bounds. If the $\frac57$ in the first bound could be replaced by $1$, the upper and lower bounds would coincide at $k=5,6$; a numerical search over balanced lists with $k=5,6$ and orders three to six found no counterexample (`NUM`), which is not a proof.

The bounds for $5\le k\le12$ come from a pair identity that contains the cubic terms. Keep $A,B,u,v$ from the preceding paragraph (the letters $x,y$ below no longer denote the variables of $L(x,y)$), let the real numbers $x,y,p,q,\delta,z$ satisfy $x^2+2p^2=3y^2+2q^2$, $xy+2pq+2y^2+2q^2=2$ and $z(x-y)=2\delta(q-p)$, and put $\kappa=y^2+q^2-\frac12$, $\lambda=x^2+p^2-y^2-q^2$, $\sigma=2-2(p^2+\delta^2+\kappa+\lambda)$, $\theta=2(q^2+\delta^2+\kappa)$, $\tau=2xz+4p\delta$ and $\ell=2(z^2+\delta^2)$. Write both sides as linear combinations of $u$, $v$, the numbers $\operatorname{Re}\operatorname{Tr}(w_iw_j)$, $\operatorname{Tr}(A^4+B^4)$, $\operatorname{Tr}(P^3P'+N^3N'+PP'^3+NN'^3)$ and $\operatorname{Tr}(P^3N'+N^3P'+PN'^3+NP'^3)$. Comparing coefficients, $\operatorname{Tr}(ABAB)+2u+\theta v+\tau\operatorname{Tr}(A^3B+AB^3)+\frac\ell2\operatorname{Tr}(A^4+B^4)$ equals the sum of four terms $\operatorname{Tr}(PHPH)$ (in the first one $H=xP'-yN'+zP$; the other three come from exchanging $P$ with $N$ and $P'$ with $N'$ together, and from exchanging $A$ with $B$), $\|p(\{P,P'\}+\{N,N'\})-q(\{P,N'\}+\{N,P'\})+\delta(A^2+B^2)\|_2^2$, $\kappa\|[P+N,P'+N']\|_2^2$, $\lambda\|[P,P']-[N,N']\|_2^2$ and $\sigma u$. So it is nonnegative when $\kappa,\lambda,\sigma\ge0$. Suppose also that $\theta\le2$ and $\tau\ge0$. In the exact decomposition write $2V$ as $(2-\theta)V+\theta V$, use $V\ge F/k$ in the first part and $\sum_{i\ne j}\mu_i\mu_jv_{ij}=V$ in the second; the balance condition gives $\sum_{i\ne j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j+A_iA_j^3)=-2\eta F$, so $2T+E\ge F[3\eta+\frac{2-\theta}k+2\tau\eta-\ell(1-\eta)]$. The right side increases with $\eta$, and $\eta=1/k$ gives $J_k(S_4)^4\le\frac{k-1}{2(k+x_k)}$ with $x_k=5-\theta+2\tau-(k-1)\ell$. For $k=5$ take $(x,y,p,q,\delta,z)=\sqrt{2/681}\,(21,11,5,8,\frac72,\frac{21}{10})$, for $k=6$ take $\sqrt{1/1494}\,(44,24,11,15,\frac{29}5,\frac{58}{25})$, and for $7\le k\le12$ take $\sqrt{2/3075}\,(45,25,11,14,d,\frac{3d}{10})$ with $d=\frac{3550}{109k-9}$; all the conditions hold, and inserting these values gives the stated bounds.

The smaller upper bounds for $5\le k\le20$ use sums of squares that involve all sites (a computer-assisted proof). Write $w_i=(k\mu_i)^{1/2}$ and $r_\pm=(kQ_\pm)^{1/2}$. Then $\sum_iw_i^2=k$, and the operator monotonicity of the square root gives $r_+-w_iP_i\ge0$ and $r_--w_iN_i\ge0$. The balance condition gives $\sum_i\mu_i\operatorname{Tr}(A_i^3(r_+-r_-))=0$ and $\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j)=0$. For each $k$ a certificate writes $2T+E$ as the sum of the following terms: $\|Z\|_2^2$ with weight $\mu_i\mu_j$, $i\ne j$, where $Z$ is a real linear combination of products of two letters from $P_i,N_i,P_j,N_j,r_\pm$; $\|Z\|_2^2$ with weight $\mu_i$, where $Z$ is a real linear combination of products of two letters from $P_i,N_i,r_\pm$, possibly multiplied by $w_i$; $\operatorname{Tr}(HP_iHP_i)$ with weight $\mu_i\mu_j$, where $H$ is a real linear combination of $P_i,P_j,N_j$; $\operatorname{Tr}(HP_iHP_i)$ and $\operatorname{Tr}(HP_iH(r_+-w_iP_i))$ with weight $\mu_i$, where $H$ is a real linear combination of $P_i,r_+,r_-$; the last three kinds of trace after exchanging $P$ with $N$ and $r_+$ with $r_-$ simultaneously; multiples of the two balance expressions above; and $F\sum_i\mu_i(g_0+g_1w_i+g_2w_i^2)$. Here $H$ is Hermitian, and $\operatorname{Tr}(HXHY)=\|X^{1/2}HY^{1/2}\|_2^2\ge0$ for $X,Y\ge0$, so the squares and traces are nonnegative, while the balance multiples are zero. Put $\kappa=\frac{k+x_k'}{k(k-1)}$. Since $\sum_i\mu_iw_i\ge1$ and $\sum_i\mu_iw_i^2=k\eta\ge\sum_i\mu_iw_i$, the last term is at least $F[\frac{x_k'}k-\kappa(k\eta-1)]=F[\kappa k(1-\eta)-1]$. Hence $\kappa k(1-\eta)F\le W\le(1-\eta)\Delta_4(X)/2$, that is $J_k(S_4)^4\le\frac1{2\kappa k}=\frac{k-1}{2(k+x_k')}$. The coefficients of the combinations come from rational positive definite matrices, and two separately written programs check the identity and the positive definiteness in exact integer arithmetic, not a formal verification. The resulting $x_k'$ are $\frac{26}5,\frac{103}{20},\frac{128}{25},\frac{51}{10},\frac{127}{25},\frac{507}{100},\frac{253}{50},\frac{101}{20}$ for $k=5,\ldots,12$, and $\frac{251}{50}$ for $13\le k\le20$.


**Three sites at exponent four (`manual derivation`).** $J_3(S_4)^4=J_3(L_4)^4=1/9$, so three sites do not separate the matrix space from the real one at this exponent. This derivation is not formalized and is not counted as Lean-verified.

The value $J_3(L_4)^4=1/9$ is the case $p=4$, $k=3$ of the derivation at the end of E.8.1.20.3. The same value is a lower bound on the matrix side. Take the diagonal matrices $X_1=\operatorname{diag}(1,0,-1)$, $X_2=\operatorname{diag}(-1,1,0)$ and $X_3=\operatorname{diag}(0,-1,1)$. Each difference has the diagonal entries $2,-1,-1$ in some order, so $\Delta_4(X)=18$. The mean cost $\frac13\sum_i\operatorname{Tr}(X_i-Z')^4$ is a convex function of the Hermitian matrix $Z'$, and its gradient at $Z'=0$ is $-\frac43\sum_iX_i^3=-\frac43\sum_iX_i=0$. So for every Hermitian $Z'$ the largest of the three costs is at least the mean cost at zero, which is $2=\Delta_4(X)/9$. The reduction from complex centers to Hermitian ones and the passage to $S_4$ are the same as in the case of exponents from two to three, here and below. This gives $J_3(S_4)^4\ge1/9$.

For the upper bound keep the setting of the preceding derivation with $k=3$: Hermitian sites $X_i$, a minimizing Hermitian center $Z$, $A_i=X_i-Z$, the minimum $F$, and weights $\mu_i$ on the active sites with $\sum_i\mu_iA_i^3=0$. The weighted cost $\Psi(Z')=\sum_i\mu_i\operatorname{Tr}(X_i-Z')^4$ is a convex function of the Hermitian matrix $Z'$ with gradient $-4\sum_i\mu_i(X_i-Z')^3$, and this gradient vanishes at $Z'=Z$. So $Z$ minimizes $\Psi$, and

$$
F=\Psi(Z)\le\Psi(Z')\qquad\text{for every Hermitian }Z' .
$$

It is therefore enough to find one matrix $Z'$ with $\Psi(Z')\le\Delta_4(X)/9$; it need not be a minimizing center. If only one site has positive weight, then $F\le\Psi(X_i)=0$. If exactly two have, their midpoint gives $F\le\|X_i-X_j\|_4^4/16\le\Delta_4(X)/16$. Suppose from now on that $\mu_1,\mu_2,\mu_3>0$.

The first ingredient is a linear relation among six fourth powers. Let $l_1,\ldots,l_6$ be real linear forms in two variables $a,b$, no two of them proportional, and for $l=pa+qb$ and $l'=p'a+q'b$ write $[l,l']=pq'-p'q$. Then

$$
\sum_{m=1}^{6}\frac{l_m^4}{\prod_{n\ne m}[l_m,l_n]}=0 .
$$

A linear change of the variables multiplies every bracket by the same determinant, so one may assume that no $l_m$ is a multiple of $b$. Then $l_m=\gamma_m(a-\zeta_mb)$ with $\gamma_m\ne0$ and distinct numbers $\zeta_m$, and $[l_m,l_n]=\gamma_m\gamma_n(\zeta_m-\zeta_n)$, so the $m$-th term equals $(a-\zeta_mb)^4/\prod_{n\ne m}(\zeta_m-\zeta_n)$ divided by $\prod_n\gamma_n$. For fixed $a,b$ the function $\phi(\zeta)=(a-\zeta b)^4$ is a polynomial of degree at most four. Its Lagrange interpolation polynomial at the six nodes $\zeta_m$ is $\phi$ itself, and the coefficient of $\zeta^5$ in that polynomial is $\sum_m\phi(\zeta_m)/\prod_{n\ne m}(\zeta_m-\zeta_n)$. So this sum is zero.

Now let $\nu_1,\nu_2,\nu_3>0$ with $\nu_1+\nu_2+\nu_3=1$. For real numbers $x_1,x_2,x_3$ put $w_i=x_i-\sum_j\nu_jx_j$, and use the variables $a=x_1-x_3$ and $b=x_2-x_3$. Then $w_1=(1-\nu_1)a-\nu_2b$, $w_2=-\nu_1a+(1-\nu_2)b$ and $w_3=-\nu_1a-\nu_2b$, and the three differences $x_1-x_3$, $x_2-x_3$, $x_1-x_2$ are $a$, $b$, $a-b$. The brackets of these six forms are

$$
\begin{aligned}
&[w_1,w_2]=\nu_3,\quad [w_1,w_3]=-\nu_2,\quad [w_2,w_3]=\nu_1,\quad [a,b]=1,\quad [a,a-b]=-1,\quad [b,a-b]=-1,\\
&[w_1,a]=\nu_2,\quad [w_1,b]=1-\nu_1,\quad [w_1,a-b]=-\nu_3,\\
&[w_2,a]=-(1-\nu_2),\quad [w_2,b]=-\nu_1,\quad [w_2,a-b]=-\nu_3,\\
&[w_3,a]=\nu_2,\quad [w_3,b]=-\nu_1,\quad [w_3,a-b]=1-\nu_3 .
\end{aligned}
$$

None of them is zero, so no two of the forms are proportional. The six products $\prod_{n\ne m}[l_m,l_n]$ are $\nu_2^2\nu_3^2(1-\nu_1)$, $\nu_1^2\nu_3^2(1-\nu_2)$, $\nu_1^2\nu_2^2(1-\nu_3)$ for $w_1,w_2,w_3$ and $-\nu_2^2(1-\nu_2)$, $-\nu_1^2(1-\nu_1)$, $-\nu_3^2(1-\nu_3)$ for $a$, $b$, $a-b$. The relation above therefore reads

$$
\sum_{i<j}\pi_{ij}(x_i-x_j)^4=\sum_im_iw_i^4,\qquad
\pi_{ij}=\frac{1}{\nu_k^2(1-\nu_k)},\qquad
m_i=\frac{1}{\nu_j^2\nu_k^2(1-\nu_i)},
$$

where in each formula $i,j,k$ are the three indices. All coefficients are positive.

The second ingredient carries such relations to matrices. For Hermitian matrices $H_1,H_2$ and real numbers $\alpha,\beta$, cyclicity of the trace gives

$$
\operatorname{Tr}(\alpha H_1+\beta H_2)^4=\alpha^4\operatorname{Tr}H_1^4+4\alpha^3\beta\operatorname{Tr}(H_1^3H_2)+\alpha^2\beta^2\bigl[4\operatorname{Tr}(H_1^2H_2^2)+2\operatorname{Tr}(H_1H_2H_1H_2)\bigr]+4\alpha\beta^3\operatorname{Tr}(H_1H_2^3)+\beta^4\operatorname{Tr}H_2^4 .
$$

A relation $\sum_mc_m(p_ma+q_mb)^4=0$ that holds for all real $a,b$ means that $\sum_mc_mp_m^{4-r}q_m^r=0$ for $r=0,\ldots,4$. The expansion above is a combination of the same five monomials $\alpha^{4-r}\beta^r$, with traces that do not depend on $\alpha,\beta$. So such a relation implies $\sum_mc_m\operatorname{Tr}(p_mH_1+q_mH_2)^4=0$. With $H_1=X_1-X_3$, $H_2=X_2-X_3$ and $Z_\nu=\sum_i\nu_iX_i$ this gives

$$
\sum_{i<j}\pi_{ij}\|X_i-X_j\|_4^4=\sum_im_i\|X_i-Z_\nu\|_4^4 .
$$

Next, $\sum_{i<j}\pi_{ij}\le\frac19\sum_im_i$ for every such $\nu$. Multiply both sums by $\nu_1^2\nu_2^2\nu_3^2\prod_n(1-\nu_n)$ and use $(1-\nu_i)(1-\nu_j)=\nu_k+\nu_i\nu_j$. With $q_2=\nu_1\nu_2+\nu_2\nu_3+\nu_3\nu_1$ and $q_3=\nu_1\nu_2\nu_3$, the first sum becomes $\sum_k\nu_i^2\nu_j^2(\nu_k+\nu_i\nu_j)=q_2q_3+(q_2^3-3q_2q_3+3q_3^2)=q_2^3-2q_2q_3+3q_3^2$, and the second becomes $\sum_i\nu_i^2(\nu_i+\nu_j\nu_k)=(1-3q_2+3q_3)+q_3=1-3q_2+4q_3$. So the claim is

$$
\Xi(q_2,q_3)=1-3q_2+4q_3-9\bigl(q_2^3-2q_2q_3+3q_3^2\bigr)\ge0 .
$$

Here $0<q_2\le\frac13$, because $1=(\nu_1+\nu_2+\nu_3)^2\ge3q_2$, and $q_3\le q_2^2/3$, because $q_2^2-3q_3=\frac12\sum_{i<j}\nu_k^2(\nu_i-\nu_j)^2$. For fixed $q_2$ the polynomial $\Xi$ increases in its second argument on the whole half-line $q_3\le q_2^2/3$, since there $\partial\Xi/\partial q_3=4+18q_2-54q_3\ge4+18q_2-18q_2^2>0$. Schur's inequality $\sum_i\nu_i(\nu_i-\nu_j)(\nu_i-\nu_k)\ge0$ reads $1-4q_2+9q_3\ge0$ for three nonnegative numbers of sum one. So $q_3\ge(4q_2-1)/9$, and inserting this lower value gives

$$
\Xi(q_2,q_3)\ge\Xi\bigl(q_2,\tfrac{4q_2-1}{9}\bigr)=\tfrac19(1-3q_2)(2+q_2+27q_2^2)\ge0 .
$$

Finally choose $\nu$ so that the $m_i$ are proportional to the $\mu_i$. After the multiplication above, $m_i$ is proportional to $\nu_i^2/(1-\nu_i)$. The function $x\mapsto x^2/(1-x)$ increases continuously from $0$ to $\infty$ on $[0,1)$. For $\varsigma>0$ let $\nu_i(\varsigma)\in(0,1)$ be the solution of $\nu_i^2/(1-\nu_i)=\varsigma\mu_i$. The sum $\nu_1(\varsigma)+\nu_2(\varsigma)+\nu_3(\varsigma)$ is continuous and increasing in $\varsigma$, tends to $0$ as $\varsigma\to0$ and to $3$ as $\varsigma\to\infty$, so it equals $1$ for some $\varsigma$. For this $\nu$ one has $m_i=\mu_i\sum_nm_n$, and therefore

$$
F\le\Psi(Z_\nu)=\frac{\sum_{i<j}\pi_{ij}\|X_i-X_j\|_4^4}{\sum_im_i}\le\frac{\sum_{i<j}\pi_{ij}}{\sum_im_i}\,\Delta_4(X)\le\frac19\,\Delta_4(X).
$$

The constants for three sites at exponents three to four, centers inside the triangle and the two-sided bound for $p \ge 4$ are on the sub-page [E.8.1.20.6](appendix-e-s08-s01-s20-s01-three-sites-and-in-triangle-centres.md).

**Four sites at exponent four: the exact value (`manual derivation`).** $J_4(S_4)^4=9/56$. The lower bound is [@thm-appe-lp-jung-s4-four-lower]; the upper bound is $F\le\frac9{56}\Delta_4(X)$ for every list of four sites. This derivation is not formalized and is not counted as Lean-verified.

Keep the setting and the notation of the derivation of the upper bound for general $k$, with $k=4$, and write $\eta=\sum_i\mu_i^2$. If $F=0$ there is nothing to prove, so let $F>0$. There $W=F+2T+E\le(1-\eta)\Delta_4(X)/2$, so it is enough to prove

$$
W\ge\tfrac{28}{9}(1-\eta)F .
$$

The first step is again an estimate over pairs, now with a matrix subtracted. Put $\bar A=\sum_i\mu_iA_i$ and $\Theta=\sum_i\mu_i(1-2\mu_i)A_i^2$. For every Hermitian matrix $\Lambda$ and all $i\ne j$ one has $\operatorname{Tr}\bigl[\frac12(A_i+A_j)^2-\Lambda\bigr]^2\ge0$. Sum over the ordered pairs $i\ne j$ with the weights $\mu_i\mu_j$. Over all ordered pairs, the balance condition gives $\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_i+A_j)^4=2F+4T+2E=2W$, and $\sum_{i,j}\mu_i\mu_j(A_i+A_j)^2=2Q+2\bar A^2$. The terms with $i=j$ contribute $16\eta F$ to the first sum and $4\sum_i\mu_i^2A_i^2$ to the second, and $\sum_{i\ne j}\mu_i\mu_j=1-\eta$. Since $2Q+2\bar A^2-4\sum_i\mu_i^2A_i^2=2(\bar A^2+\Theta)$, this gives

$$
0\le\tfrac14\bigl(2W-16\eta F\bigr)-2\operatorname{Tr}\bigl(\Lambda(\bar A^2+\Theta)\bigr)+(1-\eta)\operatorname{Tr}\Lambda^2 ,
$$

and the choice $\Lambda=(\bar A^2+\Theta)/(1-\eta)$ gives

$$
W\ge8\eta F+\frac{2}{1-\eta}\operatorname{Tr}\bigl(\bar A^2+\Theta\bigr)^2 .
$$

In particular $W\ge8\eta F$. If $\eta\ge\frac7{25}$, then $8\eta\ge\frac{28}{9}(1-\eta)$ and the claim holds. So let $\eta<\frac7{25}$. With three or fewer sites of positive weight one would have $\eta\ge\frac13$, so all four weights are positive. Write $\mu_i=(1-\xi_i)/4$; then $\sum_i\xi_i=0$, and with $\chi=\sum_i\xi_i^2$ one has $\eta=\frac14+\frac{\chi}{16}$, so $\chi<\frac{12}{25}$ and $|\xi_i|<0.7$ for every $i$. In particular $0<\mu_i<\frac12$, the matrix $\Theta$ is positive semidefinite, $\operatorname{Tr}(\bar A^2\Theta)\ge0$, and $\operatorname{Tr}(\bar A^2+\Theta)^2\ge\operatorname{Tr}\Theta^2$.

The second step bounds mixed moments from below. Write $g_{ij}=\operatorname{Tr}(A_i^2A_j^2)$, so that $g_{ii}=F$. With $A_i=P_i-N_i$ and $B=\sum_i\mu_iP_i^3=\sum_i\mu_iN_i^3$ as before, let $a_j,b_j$ be positive numbers, one pair for each site. Then

$$
\sum_{i,j}a_ib_j\,g_{ij}\ge F\sum_j\Bigl[a_jb_j+2\mu_ja_j^{1/2}-\frac{\mu_j^2}{b_j}\Bigr].
$$

Put $\Pi_+=\sum_ia_iP_i^2$ and $\Pi_-=\sum_ia_iN_i^2$. Since $a_iP_i^2\le\Pi_+$ and the square root preserves the order of positive semidefinite matrices, $P_i\le a_i^{-1/2}\Pi_+^{1/2}$, so $\operatorname{Tr}P_i^4=\operatorname{Tr}(P_i^{3/2}P_iP_i^{3/2})\le a_i^{-1/2}\operatorname{Tr}(\Pi_+^{1/2}P_i^3)$. Multiply by $\mu_ia_i^{1/2}$ and sum over $i$: the right-hand side becomes $\operatorname{Tr}(\Pi_+^{1/2}B)=\sum_j\mu_j\operatorname{Tr}(\Pi_+^{1/2}N_j^3)$. By the Cauchy–Schwarz inequality for the trace inner product and the inequality between the geometric and the arithmetic mean,

$$
\operatorname{Tr}(\Pi_+^{1/2}N_j^3)=\operatorname{Tr}\bigl((\Pi_+^{1/2}N_j)\,N_j^2\bigr)\le\bigl[\operatorname{Tr}(\Pi_+N_j^2)\operatorname{Tr}N_j^4\bigr]^{1/2}\le\frac{b_j}{2\mu_j}\operatorname{Tr}(\Pi_+N_j^2)+\frac{\mu_j}{2b_j}\operatorname{Tr}N_j^4 .
$$

The same holds, with the same numbers $b_j$, when the roles of the positive and the negative parts are exchanged. Adding the two chains and using $\operatorname{Tr}P_j^4+\operatorname{Tr}N_j^4=F$ gives

$$
F\sum_i\mu_ia_i^{1/2}\le\frac12\sum_jb_j\bigl[\operatorname{Tr}(\Pi_+N_j^2)+\operatorname{Tr}(\Pi_-P_j^2)\bigr]+\frac F2\sum_j\frac{\mu_j^2}{b_j}.
$$

Since $\Pi_++\Pi_-=\sum_ia_iA_i^2$ and $P_j^2+N_j^2=A_j^2$, the bracket equals $\sum_ia_ig_{ij}-\operatorname{Tr}(\Pi_+P_j^2)-\operatorname{Tr}(\Pi_-N_j^2)$, and $\operatorname{Tr}(\Pi_+P_j^2)\ge a_j\operatorname{Tr}P_j^4$, $\operatorname{Tr}(\Pi_-N_j^2)\ge a_j\operatorname{Tr}N_j^4$. So the bracket is at most $\sum_ia_ig_{ij}-a_jF$, and rearranging gives the inequality. Now let $d_j>0$ and $\varrho>0$, and apply it to $a_j=d_j/\varrho^2$ and $b_j=d_j$. After multiplication by $\varrho^2$,

$$
\operatorname{Tr}\Bigl(\sum_jd_jA_j^2\Bigr)^2=\sum_{i,j}d_id_j\,g_{ij}\ge F\Bigl[\sum_jd_j^2+2\varrho\sum_j\mu_jd_j^{1/2}-\varrho^2\sum_j\frac{\mu_j^2}{d_j}\Bigr].
$$

The third step puts the two together. The matrix $\Theta$ has the coefficients $d_j=\mu_j(1-2\mu_j)=(1-\xi_j^2)/8$. Take $\varrho=1/(4\sqrt2)$. Then $d_j^2=(1-\xi_j^2)^2/64$, $2\varrho\mu_jd_j^{1/2}=\frac1{32}(1-\xi_j)(1-\xi_j^2)^{1/2}$ and $\varrho^2\mu_j^2/d_j=\frac1{64}(1-\xi_j)/(1+\xi_j)$, so $\operatorname{Tr}\Theta^2\ge\frac F{64}\sum_j\vartheta(\xi_j)$ with

$$
\vartheta(\xi)=(1-\xi^2)^2+2(1-\xi)(1-\xi^2)^{1/2}-\frac{1-\xi}{1+\xi}.
$$

For $0\le y\le1$ one has $(1-y)^{1/2}\ge1-\frac y2-\frac{y^2}2$: with $v=(1-y)^{1/2}$ the difference of the two sides is $\frac12v(v+2)(1-v)^2$. Insert $y=\xi^2$, and $\frac{1-\xi}{1+\xi}=1-2\xi+2\xi^2-2\xi^3+\frac{2\xi^4}{1+\xi}$. Since $1-\xi>0$, this gives

$$
\vartheta(\xi)\ge2-5\xi^2+3\xi^3+\xi^5-\frac{2\xi^4}{1+\xi},
\qquad\text{so}\qquad
\operatorname{Tr}\Theta^2\ge\frac F{64}\Bigl[8-5\chi+\sum_j\Bigl(3\xi_j^3+\xi_j^5-\frac{2\xi_j^4}{1+\xi_j}\Bigr)\Bigr].
$$

By the first step, the claim follows from $2\operatorname{Tr}\Theta^2\ge(1-\eta)\bigl[\frac{28}{9}(1-\eta)-8\eta\bigr]F$. Here $1-\eta=(12-\chi)/16$ and $\frac{28}{9}(1-\eta)-8\eta=(12-25\chi)/36$, so the right-hand side is $(12-\chi)(12-25\chi)F/576$. After multiplication by $576/F$ it suffices that $144-90\chi+18\sum_j\bigl(3\xi_j^3+\xi_j^5-2\xi_j^4/(1+\xi_j)\bigr)\ge144-312\chi+25\chi^2$, that is,

$$
\sum_j\Bigl[222\,\xi_j^2+54\,\xi_j^3+18\,\xi_j^5-\frac{36\,\xi_j^4}{1+\xi_j}\Bigr]\ge25\chi^2 .
$$

For $|\xi|<0.7$ one has $54\xi^3\ge-37.8\,\xi^2$, $18\xi^5\ge-6.2\,\xi^2$ and $36\xi^4/(1+\xi)\le58.8\,\xi^2$. So the left-hand side is at least $(222-37.8-6.2-58.8)\chi=119.2\,\chi$, while $25\chi^2\le12\chi$. This proves the claim, and with it

$$
F\le\frac{1-\eta}{2\cdot\frac{28}{9}(1-\eta)}\,\Delta_4(X)=\frac{9}{56}\,\Delta_4(X).
$$

Every step is an equality for the four matrices $u_i$ of the witness above with $k=4$: there $\mu_i=\frac14$, $F=2$, $(u_i+u_j)^2=\frac23I$ for $i\ne j$, $\bar A=0$, $\Theta=\frac14I$ and $W=\frac73F$.

**The $k$-site constant in the operator norm (`manual derivation`).** Write $J_k(S_\infty)$ for the $k$-site constant of complex matrices of arbitrary order in the operator norm. For every $k\ge2$, $J_k(S_\infty)\le\frac18\bigl(\sqrt{k^2+12k-12}-k+2\bigr)$, and for every even $k\ge2$, $J_k(S_\infty)\ge1-1/\sqrt{2k}$; at $k=2$ both give the exact value $\frac12$. For four and six sites the lower bound is the exact value, $J_4(S_\infty)=1-\frac{\sqrt2}4$ and $J_6(S_\infty)=1-\frac1{\sqrt{12}}$ (the upper bounds are the computer-assisted proofs below); for every even $k\ge14$ a different witness below gives $J_k(S_\infty)>1-1/\sqrt{2k}$, so this lower bound is not the exact value; and $\sup_kJ_k(S_\infty)=1$. From $k=4$ on, $J_k(S_\infty)$ is strictly larger than the Hilbert-space value $\sqrt{(k-1)/(2k)}$. This derivation is not formalized and is not counted as Lean-verified.

First the lower bound. Let $k=2m$ and take the standard basis and the discrete Fourier basis of $\mathbb C^m$; a vector from one and a vector from the other always have an inner product of modulus $m^{-1/2}$. Let $P_i,Q_j$ ($1\le i,j\le m$) be the projections onto the vectors of the two bases, put $c=1/(2\sqrt m-1)\le1$, and take the $k$ sites $A_i=P_i-c(I-P_i)$ and $B_j=-Q_j+c(I-Q_j)$. Every site has operator norm $1$. Since $\sum_iP_i=\sum_jQ_j=I$, every complex center $Z$ satisfies $2m=\operatorname{Re}\bigl[\sum_i\operatorname{Tr}P_i(A_i-Z)-\sum_j\operatorname{Tr}Q_j(B_j-Z)\bigr]$, and the right side is at most $2m$ times the largest distance from a site to $Z$; so the minimum radius is $1$, attained at $Z=0$. For $m\ge2$ the difference of two sites of one family has norm $1+c$. The difference $A_i-B_j=(1+c)(P_i+Q_j)-2cI$ of sites from different families has largest eigenvalue $(1+c)(1+m^{-1/2})-2c=1+c$ and smallest eigenvalue at least $-2c\ge-(1+c)$. So the diameter is $1+c$, and the ratio of radius to diameter is $1/(1+c)=1-1/(2\sqrt m)=1-1/\sqrt{2k}$. For $m=1$ the two sites are $1$ and $-1$, with ratio $\frac12$. For $m=2$ the sites are, up to unitary equivalence, $tI\pm v\sigma_x$ and $-tI\pm v\sigma_y$ with $v=2/(4-\sqrt2)$, $t=1-v$ and Pauli matrices $\sigma_x,\sigma_y$. The four-site witness $u_i$ above gives only the smaller ratio $1/(1+3^{-1/2})$ in the operator norm. For odd $k\ge5$, repeating a site gives $J_k(S_\infty)\ge J_{k-1}(S_\infty)\ge1-1/\sqrt{2(k-1)}$, which also exceeds $\sqrt{(k-1)/(2k)}$. The choice $Z=X_1$ shows $J_k(S_\infty)\le1$, so the supremum is $1$.

Now the upper bound. Pass to Hermitian block matrices as above, so let the sites $X_i$ be Hermitian. Take an optimal Hermitian center $Z$, put $A_i=X_i-Z$, scale so that the minimum radius is $1$, and let $d$ be the diameter; then $d\ge1$. If $d\ge2$, the ratio is at most $\frac12$ and the claim holds, so let $d<2$. Each cost $\|X_i-Z\|_\infty$ is the larger of the largest eigenvalues of $\pm A_i$, and optimality gives $a_i,b_i\ge0$ with $A_ia_i=a_i$, $A_ib_i=-b_i$ and $\sum_ia_i=\sum_ib_i$; call this last common matrix $M$ and normalize by $\operatorname{Tr}M=1$. Write $f_{ij}=a_i^{1/2}b_j^{1/2}$ and $\Phi=\sum_{i,j}\|f_{ij}\|_1$; since $a_ib_i=0$, $f_{ii}=0$. For $i\ne j$ choose a partial isometry $K$ with $\operatorname{Tr}a_i^{1/2}Kb_j^{1/2}=\|f_{ij}\|_1$ and put $W_{ij}=a_i+b_j+a_i^{1/2}Kb_j^{1/2}+b_j^{1/2}K^*a_i^{1/2}$, which is positive semidefinite. From $A_i-A_j\le dI$ one gets $\operatorname{Tr}W_{ij}(A_i-A_j)\le d\operatorname{Tr}W_{ij}$, whose left side equals $\operatorname{Tr}a_i+\operatorname{Tr}b_j+4\|f_{ij}\|_1+\operatorname{Tr}b_jA_i-\operatorname{Tr}a_iA_j$. Sum over ordered pairs $i\ne j$. The last two terms add up to $\sum_i\operatorname{Tr}(M-b_i)A_i-\sum_j\operatorname{Tr}(M-a_j)A_j=2$, so $2k+4\Phi\le d\bigl(2(k-1)+2\Phi\bigr)$, that is, $(2-d)\Phi\le(k-1)d-k$.

It remains to show $\Phi\ge2/d$. Put $c=d/2$, so $\frac12\le c<1$. Let $p_i,q_j$ be the projections onto the ranges of $a_i,b_j$. For $i\ne j$ and unit vectors $x,y$ in the two ranges, $2\langle x,y\rangle=\langle x,(A_i-A_j)y\rangle$, so $\|p_iq_j\|_\infty\le c$; for $i=j$, $p_iq_i=0$. Since $f_{ij}=a_i^{1/2}p_iq_jb_j^{1/2}$, the block matrix with first row $ca_i,f_{ij}$ and second row $f_{ij}^*,cb_j$ is positive semidefinite for all $i,j$. On the range of $M$ put $m_{ij}=b_j^{1/2}M^{-1}a_i^{1/2}$. Since $a_i,b_j\le M$, its norm is at most $1$; moreover $\sum_{i,j}\operatorname{Tr}m_{ij}f_{ij}=\operatorname{Tr}M=1$, $\sum_{i,j}\operatorname{Tr}m_{ij}^*m_{ij}a_i=\sum_i\operatorname{Tr}a_i^2M^{-1}\le\sum_i\operatorname{Tr}a_i=1$, and likewise $\sum_{i,j}\operatorname{Tr}m_{ij}m_{ij}^*b_j\le1$. Drop the indices and take the polar decomposition $m=w|m|$. For $0\le\mu\le1$, $|2\mu/c-\mu^2/c^2|=|1-(1-\mu/c)^2|\le1$, so $w(2c^{-1}|m|-c^{-2}|m|^2)$ has norm at most $1$, and hence $\|f\|_1\ge2c^{-1}\operatorname{Re}\operatorname{Tr}mf-c^{-2}\operatorname{Re}\operatorname{Tr}w|m|^2f$. Because $w|m|^2=|m^*|w|m|$, the real part of the last trace is at most $\bigl\||m|f|m^*|\bigr\|_1$. Conjugate the block matrix by $|m|$ and $|m^*|$; an off-diagonal block of a positive semidefinite block matrix has trace norm at most half the total trace, so $\bigl\||m|f|m^*|\bigr\|_1\le\frac c2(\operatorname{Tr}m^*ma+\operatorname{Tr}mm^*b)$. Summing over $i,j$ gives $\Phi\ge2c^{-1}-c^{-1}=2/d$. Insert this in the inequality of the preceding paragraph: $(k-1)d^2-(k-2)d-4\ge0$, and solving for $1/d$ gives the stated upper bound.

**The exact value for four sites (a computer-assisted proof: a manual reduction, plus a finite certificate checked in exact arithmetic by two programs that share no code).** $J_4(S_\infty)=1-\frac{\sqrt2}4$, hence $J_4(S_p)\to1-\frac{\sqrt2}4$ as $p\to\infty$. The lower bound is the witness above. The upper bound has two steps. The first is a manual derivation: let $\tau>0$, and suppose that for all $E_1,\ldots,E_k\ge0$ of any order with $\sum_iE_i=I$ there are $P_{ij}\ge0$ ($i<j$) with $\sum_{i<j}P_{ij}\le\tau I$ such that $\sum_i\langle h_i,E_ih_i\rangle-\|\sum_iE_ih_i\|^2\le\sum_{i<j}\langle h_i-h_j,P_{ij}(h_i-h_j)\rangle$ for all vectors $h_1,\ldots,h_k$; then $J_k(S_\infty)^2\le\tau$. Indeed $\max_i\|X_i-Z\|_\infty^2$ is the maximum of $\sum_i\operatorname{Tr}s_i|X_i-Z|^2$ over $s_i\ge0$ with $\sum_i\operatorname{Tr}s_i=1$, and by Sion's theorem it suffices to find one centre for each fixed $s$. Let $R=\sum_is_i$; on the range of $R$ take $E_i=R^{-1/2}s_iR^{-1/2}$ and $Z=(\sum_iX_is_i)R^{-1}$, take $Z=0$ on its orthogonal complement, and apply the vector inequality to the adjoints of the rows of $X_iR^{1/2}$, summing over the rows. This gives $\sum_i\operatorname{Tr}s_i|X_i-Z|^2\le\sum_{i<j}\operatorname{Tr}(R^{1/2}P_{ij}R^{1/2})|X_i-X_j|^2\le\tau\max_{i,j}\|X_i-X_j\|_\infty^2$. The second step is a finite certificate. For $k=4$ the $P_{ij}$ are noncommutative polynomials of degree at most five in $E_1,\ldots,E_4$, each a nonnegative combination of terms $q^*E_lq$, with $\sum_{i<j}P_{ij}=\frac{9-4\sqrt2}8I=\bigl(1-\frac{\sqrt2}4\bigr)^2I$, and the right side minus the left side of the vector inequality is a nonnegative combination of terms $\langle q,E_lq\rangle$, where $q$ is a linear combination of the $h_i$ whose coefficients are polynomials of degree at most two in the $E_i$. The coefficients come from positive semidefinite matrices over $\mathbb Q(\sqrt2)$ (two of size $13\times13$ and one of size $39\times39$, of ranks $11$, $11$ and $33$, whose kernels are spanned by the evaluations at the witness; the certificate is symmetrized under the symmetric group of the four sites); the identities and the positivity were checked in exact arithmetic by two programs that share no code, which is not a formal verification. The upper bound for five sites and the exact value for six sites come from different reductions below. For five sites there is also the lower bound $J_5(S_\infty)>0.6750236$, larger than the value $1-\frac{\sqrt2}4$ obtained by repeating a site. The witness consists of five real symmetric matrices of order five, written in an orthonormal basis $x_1,x_2,g_+,g_-,h$ of $\mathbb R^5$. Let $T=\operatorname{diag}(-1,1,1,1,-1)$, and let $W$ be the orthogonal matrix that sends $x_1,x_2,g_+,g_-,h$ to $x_2,-x_1,g_+,-g_-,h$ in this order. $X_1$ is the direct sum of the matrix $A$ on $(x_1,g_+,g_-)$ and the matrix $B$ on $(x_2,h)$, $X_2=TX_1T$, $X_3=-WX_1W^*$, $X_4=-WX_2W^*$, and $X_5$ multiplies $x_1,x_2,h$ by $\mu,-\mu,0$ respectively and exchanges $g_+$ and $g_-$, where

$$
\begin{aligned}
10^7A&=\begin{pmatrix}1889042&6586850&-3388099\\6586850&2297275&-2864845\\-3388099&-2864845&-4817250\end{pmatrix},\\
10^7B&=\begin{pmatrix}4434507&7407146\\7407146&141788\end{pmatrix},\qquad10^7\mu=6640422.
\end{aligned}
$$

All pairwise differences have norm less than $1.4814295$. For any matrices $c_i$ with $\sum_ic_i=0$, trace duality shows that the largest distance from any centre is at least $\operatorname{Re}\sum_i\operatorname{Tr}(c_iX_i)\big/\sum_i\|c_i\|_1$. Let $c_1$ be the direct sum of $uu^*$ on $(x_1,g_+,g_-)$ and $vv^*$ on $(x_2,h)$, where $u=(10000,10130,-4245)$ and $v=(10000,7514)$ are read as column vectors, and put $c_2=Tc_1T$, $c_3=-Wc_1W^*$, $c_4=-Wc_2W^*$ and $c_5=-(c_1+c_2+c_3+c_4)$. Here $c_1,c_2\ge0$ and $c_3,c_4\le0$, while the only nonzero entries of $c_5$ are the two between $g_+$ and $g_-$, both equal to $-4u_2u_3$; so its two nonzero eigenvalues have opposite signs and $\|c_5\|_1=8|u_2u_3|$. It follows that the radius is larger than $0.9999999$ and the ratio larger than $0.6750236$. The lower bound for the radius and the upper bound for the diameter were checked in exact integer arithmetic by two programs that share no code (a computer-assisted proof). The exact values for $k=5$ and $k\ge7$ remain undetermined. This derivation is not formalized and is not counted as Lean-verified.

**Smaller upper bounds for five and six sites (a computer-assisted proof: a manual reduction, plus finite certificates checked in exact arithmetic by two programs that share no code).** $J_5(S_\infty)<0.679$ and $J_6(S_\infty)<0.71185$. The reduction differs from the one above. First pass to a list of Hermitian matrices, take an optimal Hermitian centre, let $A_i$ be the sites minus the centre, scale the radius to $1$ and write $d$ for the diameter. Optimality of the centre gives $a_i,b_i\ge0$ with $A_ia_i=a_i$, $A_ib_i=-b_i$, $\sum_ia_i=\sum_ib_i=M$ and $\operatorname{Tr}M=1$; call $(a_i,b_i)$ a dual certificate at that centre. If $W_{ij}\ge0$ ($i\ne j$) satisfy $\sum_j(W_{ij}-W_{ji})=a_i-b_i$ and $\sum_{i\ne j}W_{ij}=tM$, then $2=\sum_i\operatorname{Tr}(a_i-b_i)A_i=\sum_{i\ne j}\operatorname{Tr}W_{ij}(A_i-A_j)\le d\sum_{i\ne j}\operatorname{Tr}W_{ij}=dt$, so the ratio is at most $t/2$. On the range of $M$, Naimark dilations, first of the $M^{-1/2}b_iM^{-1/2}$ and then of the $M^{-1/2}a_iM^{-1/2}$, give two families of projections $f_i$ and $e_i$, mutually orthogonal within each family and summing to $I$ in each, and a matrix $\Psi$ with $a_i=\Psi e_i\Psi^*$, $b_i=\Psi f_i\Psi^*$ and $\Psi\Psi^*=M$. So it suffices to find polynomials $w_{ij}$ in the two families, each a sum of squares $\sum q^*q$, with $\sum_j(w_{ij}-w_{ji})=e_i-f_i$ and $\sum_{i\ne j}w_{ij}=t$, and to take $W_{ij}=\Psi w_{ij}\Psi^*$. In the certificates the coefficients are rational and each $q$ is a linear combination of words of length at most four, with $t=\frac{34}{25}$ for five sites and $t=\frac{57}{40}$ for six, which gives $\frac{17}{25}$ and $\frac{57}{80}$. The smaller bounds also use the values of $A_i$ on the ranges of $a_i$ and $b_i$. For a polynomial $x$ in the two families of projections put $L(x)=\operatorname{Tr}\Psi x\Psi^*$ and $w_i(x)=\operatorname{Tr}A_i\Psi x\Psi^*$. Then $w_i(e_ix)=L(e_ix)$, $w_i(f_ix)=-L(f_ix)$, $L(e_ixf_i)=0$, and $\delta L(x^*x)-w_i(x^*x)+w_j(x^*x)\ge0$ for $\delta\ge d$ and $i\ne j$. The certificates are positive definite matrices with rational entries for which a nonnegative combination of these inequalities reduces, under the relations above and $\sum_ie_i=\sum_if_i=1$, to a negative constant plus values of $L$ and $w_i$ on words; these values are at most $1$ in absolute value, and the absolute values of their coefficients add up to less than the absolute value of the constant. Hence $d>\delta$. Here $\delta=1/0.679$ for five sites and $\delta=1/0.71185$ for six, with words of length at most four. The bound for five sites is improved to $0.6771$ below. For six sites this upper bound exceeds the lower bound $1-\frac1{\sqrt{12}}$ by less than $0.00053$; the next paragraph improves it to the exact value. The same method gives smaller bounds when the number of nonzero sites on each side is restricted. If five Hermitian matrices have, at some optimal Hermitian centre, a dual certificate with at most one site where both are nonzero, then the ratio is below $0.67503$; the five-site witness above is of this kind. This derivation is not formalized and is not counted as Lean-verified.

**The exact value for six sites (a computer-assisted proof: a manual reduction, plus a finite certificate checked in exact arithmetic by two programs that share no code).** $J_6(S_\infty)=1-\frac1{\sqrt{12}}$. The lower bound is the witness above with $m=3$. The upper bound keeps $A_i$, $a_i$, $b_i$, $e_i$, $f_i$, $\Psi$ and $d$ from the preceding paragraph but also allows words in the $A_i$ to the left of $\Psi$. For a word $\alpha$ in the $A_i$ and a word $x$ in the two families of projections put $v(\alpha;x)=\operatorname{Tr}\alpha\Psi x\Psi^*$; then $A_i\Psi e_i=\Psi e_i$, $A_i\Psi f_i=-\Psi f_i$, $(\Psi f_i)^*\Psi e_i=0$, $\sum_ie_i=\sum_if_i=1$ and the cyclicity of the trace give linear relations between these numbers. For every real linear combination $q$ of matrices $\beta\Psi x$ ($\beta$ a word in the $A_i$), every real $\delta$ and all $i\ne j$, $\operatorname{Tr}q^*(\delta-A_i+A_j)q\ge(\delta-d)\operatorname{Tr}q^*q$. Take $\delta=\frac{12+2\sqrt3}{11}$, the reciprocal of $1-\frac1{\sqrt{12}}$. The certificate consists of ten positive semidefinite matrices over $\mathbb Q(\sqrt3)$, and the length of $x$ is at most $3,2,1$ when $\beta$ has length $0,1,2$ respectively. It gives a nonnegative combination of numbers of the kind on the left side of this inequality; after taking real parts and averaging over all permutations of the labels and over the change $A_i\mapsto-A_i$, $e_i\leftrightarrow f_i$, this combination is identically zero by the relations above, and every $q=\Psi e_if_je_l$ ($i\ne l$, any $j$) occurs in it with a positive coefficient. Suppose $d<\delta$. Then every term of the combination is nonnegative and hence zero, so all these $\Psi e_if_je_l$ vanish, and $\Psi e_if_j=\Psi e_if_je_i=\Psi f_je_i$. Multiplication by $A_i$ on the left fixes this matrix and multiplication by $A_j$ changes its sign, so if it is nonzero then $i\ne j$ and $d\ge2$, contradicting $d<\delta<2$; but the sum of these matrices over $i,j$ is $\Psi\ne0$, so they cannot all vanish. Hence $d\ge\delta$. So for $k=2,4,6$ the lower bound $1-1/\sqrt{2k}$ is the exact value; for every even $k$ from $14$ on it is not, as shown below. This derivation is not formalized and is not counted as Lean-verified.

**A smaller upper bound for eight sites (a computer-assisted proof: a manual reduction, plus a finite certificate checked in exact arithmetic by two programs that share no code).** $\frac34\le J_8(S_\infty)<0.7507$. The lower bound is the witness above with $m=4$; the upper bound above for all $k$ is about $0.7707$ at $k=8$. The upper bound here keeps the notation and the inequality of the preceding paragraph, now with eight labels, and takes $\delta=\frac{10000}{7507}$, the reciprocal of $0.7507$. The certificate consists of twenty positive semidefinite matrices, each written as $LL^T$ where the entries of $L$ are rational numbers whose denominators are powers of $2$; the length of $x$ is at most $4,3,1,0$ when $\beta$ has length $0,1,2,3$ respectively, and the words $x$ of length four are only those with at most two distinct labels. It gives a nonnegative combination of numbers of the form $\operatorname{Tr}q^*(\delta-A_i+A_j)q$. After taking real parts and averaging over all permutations of the labels and over the change $A_i\mapsto-A_i$, $e_i\leftrightarrow f_i$, this combination becomes a constant below $-2.3\times10^{-6}$ plus averages of numbers $v(\alpha;x)$ whose coefficients have absolute values with sum below $1.8\times10^{-8}$. Since $\|A_i\|_\infty\le1$ and $\operatorname{Tr}\Psi\Psi^*=1$, every $v(\alpha;x)$ has absolute value at most $1$, so the combination is negative; but if $d\le\delta$ each of its terms is nonnegative, a contradiction. The coefficients are affine functions of $\delta$, so the combination stays negative for a slightly larger $\delta$. Hence the diameters $d$ of all lists have a common lower bound greater than $\frac{10000}{7507}$, and the supremum is also strictly below $0.7507$. This derivation is not formalized and is not counted as Lean-verified.

**The eight-site witness is optimal when the two sides are separated (a computer-assisted proof: a manual reduction, plus finite certificates checked in exact arithmetic by two programs that share no code).** For a list of Hermitian matrices of any finite order and any length, if at some optimal Hermitian centre a dual certificate has at most four nonzero $a_i$ and at most four nonzero $b_j$, then the ratio of radius to diameter is at most $\frac34$, and the witness above with $m=4$ attains it. The reduction is as follows. Repeat some sites in the list if necessary, so that the nonzero $a_i$ occur only at the labels $1,2,3,4$ and the nonzero $b_j$ only at the labels $5,6,7,8$; repetition changes neither the centre, nor the radius, nor the diameter. The Naimark dilation can be made with these labels only, so that $\sum_{i\le4}e_i=\sum_{j\ge5}f_j=1$ and the other $e_i$ and $f_j$ vanish. Keep $A_i$, $\Psi$, $v(\alpha;x)$ and the inequality from above, and take $\delta=\frac43$. The certificate consists of thirteen positive definite matrices with rational entries, of orders $3,3,4,1,1,29,66,18,20,18,45,8,9$, and one additional square; the length of $x$ is at most $2,3$ when $\beta$ has length $0,1$ respectively. It gives a nonnegative combination of numbers of the form $\operatorname{Tr}q^*(\delta-A_i+A_j)q$. After taking real parts and averaging over the permutations of the labels within each side and over the change $A_i\mapsto-A_i$ (which also exchanges the two sides), this combination is identically zero by $A_i\Psi e_i=\Psi e_i$, $A_j\Psi f_j=-\Psi f_j$, the sum relations above and the cyclicity of the trace, and every $q=(3A_i+1)\Psi e_l$ ($i,l\le4$, $i\ne l$) occurs in it with a positive coefficient. Suppose $d<\delta$. Then every term of the combination is nonnegative, so every term is zero, and $A_i\Psi e_l=-\frac13\Psi e_l$. Also $A_l\Psi e_l=\Psi e_l$, so $(A_l-A_i)\Psi e_l=\frac43\Psi e_l$. The sum of these $\Psi e_l$ is $\Psi\ne0$, so they are not all zero, and $d\ge\frac43$, a contradiction. When a dual certificate of eight Hermitian matrices has no site with $a_i$ and $b_i$ both nonzero, the remaining cases give smaller bounds: with at most five sites on one side and at most three on the other the ratio is below $0.7384$, and with at most six on one side and at most two on the other it is below $0.6735$, each by a rational certificate and the argument of the preceding paragraph, except that the average is taken only over the permutations of the labels within each side; with a single site on one side, $d=2$. Hence, if the ratio of eight Hermitian matrices exceeds $\frac34$, every dual certificate at every optimal Hermitian centre has a site with $a_i$ and $b_i$ both nonzero. Whether such a list exists is undetermined. This derivation is not formalized and is not counted as Lean-verified.

**An improved upper bound for five sites (a computer-assisted proof: a manual reduction, plus a finite certificate checked in exact arithmetic by two programs that share no code).** $J_5(S_\infty)<0.6771$. Keep the notation and the inequality of the paragraph on six sites, now with five labels, take $\delta=\frac{10000}{6771}$, the reciprocal of $0.6771$, and allow $x$ to have length at most $4,2,1,0$ when $\beta$ has length $0,1,2,3$ respectively. The certificate consists of six positive definite matrices with rational entries, of orders $121$, $123$, $174$, $179$, $62$ and $64$. It gives a nonnegative combination of numbers of the form $\operatorname{Tr}q^*(\delta-A_i+A_j)q$. After taking real parts and averaging over all permutations of the labels and over the change $A_i\mapsto-A_i$, $e_i\leftrightarrow f_i$, this combination becomes, by the linear relations of the paragraph on six sites, a constant below $-1.7\times10^{-6}$ plus averages of numbers $v(\alpha;x)$ whose coefficients have absolute values with sum below $2.5\times10^{-8}$. The rest is as for eight sites. Every $v(\alpha;x)$ has absolute value at most $1$, so the combination is negative; but if $d\le\delta$ each of its terms is nonnegative, a contradiction. The coefficients are affine functions of $\delta$, so the combination stays negative for a slightly larger $\delta$, and the supremum is also strictly below $0.6771$. The exact value of $J_5(S_\infty)$ remains undetermined. This derivation is not formalized and is not counted as Lean-verified.

**From fourteen sites on the two-basis lower bound is not the exact value (`manual derivation`).** For every even $k\ge14$, $J_k(S_\infty)>1-1/\sqrt{2k}$. More precisely, let $k=2n$, $s=1/\sqrt{n-1}$, and let $\mu$ be the positive root of $\mu^2-(1-s)\mu-s(1-s^2)=0$; then $J_{2n}(S_\infty)\ge\frac12+\frac{1-s}{2\mu}>1-\frac1{2\sqrt n}$ for $n\ge7$. At $k=14$ this lower bound is about $0.81148$, while $1-1/\sqrt{28}$ is about $0.81102$. First construct, for every $n\ge5$, an $n\times n$ block matrix $W$ whose diagonal blocks are zero, whose other blocks $W_{ij}$ are unitary matrices of order $r$, and which satisfies $WW^*=(n-1)I$. Take $h$ pairwise anticommuting Hermitian unitary matrices $\Gamma_1,\ldots,\Gamma_h$; tensor products of Pauli matrices give such a family of order $r=2^{\lfloor h/2\rfloor}$. For a real unit vector $v$ put $\Gamma(v)=\sum_av_a\Gamma_a$; this is a Hermitian unitary matrix, and $\Gamma(v)\Gamma(w)+\Gamma(w)\Gamma(v)=2\langle v,w\rangle I$. For odd $n$ let $h=\frac{n-1}2$ and take unit vectors $v_1,\ldots,v_h$ in $\mathbb R^h$ with pairwise inner products $-\frac1{n-3}$; they exist because this Gram matrix has eigenvalues $1+\frac1{n-3}$ and $\frac12$. For $1\le j\le h$ put $U_j=U_{-j}=\Gamma(v_j)$, with indices modulo $n$, and let $W_{ii}=0$ and $W_{ij}=U_{i-j}$ for $i\ne j$. For $t\ne0$ the block $(i,i-t)$ of $WW^*$ is $\sum_{j\ne0,-t}U_{j+t}U_j$. The substitution $j\mapsto-j-t$ exchanges the two factors of each term, so the sum equals $I$ times a sum of $n-2$ inner products: the term $j=-t/2$ is $1$ and each of the other $n-3$ terms is $-\frac1{n-3}$, with total zero. For even $n$ let $h=\frac{n-2}2$, use indices modulo $n-1$, put $U_j=\Gamma_j$ and $U_{-j}=-\Gamma_j$ for $1\le j\le h$, and again take zero diagonal blocks. The same substitution makes the terms with $j\ne-t/2$ cancel in pairs, and the term $j=-t/2$ is $-I$, so in the block matrix $(U_{i-j})$ of order $n-1$ the product of row $i$ with the conjugate transpose of any other row is $-I$. Moreover $\sum_jU_j=0$, so adding one row and one column of identity blocks, with a zero block at the new diagonal position, gives $W$.

Let $E_i$ be the projection onto the $i$-th block coordinate and $F_j$ the projection onto the range of the $j$-th block column of $W$; both have rank $r$. Then $\sum_iE_i=\sum_jF_j=I$, $E_iF_i=0$, and $E_iF_jE_i=s^2E_i$, $F_jE_iF_j=s^2F_j$ for $i\ne j$. Put $b=\frac2{1-s+\mu}$, $a=b-1$, $g=bs$, and take the $2n$ sites $A_i=bE_i+gF_i-aI$ and $B_j=-(bF_j+gE_j-aI)$. Since $E_iA_i=E_i$ and $F_jB_j=-F_j$, every center $Z$ satisfies $2nr=\operatorname{Re}\bigl[\sum_i\operatorname{Tr}E_i(A_i-Z)-\sum_j\operatorname{Tr}F_j(B_j-Z)\bigr]$, and the right side is at most $2nr$ times the largest distance from a site to $Z$; so the minimum radius is at least $1$. For the diameter let $i\ne j$. In $A_i-A_j=(bE_i-gF_j)-(bE_j-gF_i)$ the two brackets have orthogonal ranges. On the sum of the ranges of $E_i$ and $F_j$, $bE_i-gF_j$ splits into blocks of order two with trace $b-g>0$ and determinant $-bg(1-s^2)$, and by the equation for $\mu$ the eigenvalue of largest absolute value is $b\mu$; the other bracket is treated in the same way. So $\|A_i-A_j\|_\infty=b\mu$, and likewise for $B_i-B_j$. Next, $A_i-B_i=(b+g)(E_i+F_i)-2aI$ and $A_i-B_j=b(E_i+F_j)+g(F_i+E_j)-2aI$. In the second expression the two brackets have orthogonal ranges, and $g<b$, so both differences have largest eigenvalue $b+g-2a=2-b(1-s)=b\mu$, and their smallest eigenvalues are at least $-2a$. The inequality $2a\le b\mu$ is equivalent to $1+s\le2\mu$, which holds because $x^2-(1-s)x-s(1-s^2)$ equals $\frac{(1+s)(4s^2-s-1)}4<0$ at $x=\frac{1+s}2$. So the diameter is $b\mu$, and the ratio of radius to diameter is at least $\frac1{b\mu}=\frac12+\frac{1-s}{2\mu}$. Finally put $R=\sqrt{1+s^2}$, so that $\frac1{\sqrt n}=\frac sR$. This ratio exceeds $1-\frac1{2\sqrt n}$ if and only if $\mu<(1-s)\big/\bigl(1-\frac sR\bigr)$, which by the equation for $\mu$ is equivalent to $R(1+s+2s^2)>(1+s)(1+2s^2)$. The difference of the squares of the two sides is $s^2\bigl((1-s)^2-4s^3\bigr)$; it is positive for $n\ge7$, that is, for $s\le1/\sqrt6$, and negative for $n=5,6$, so for $k=10,12$ this witness is worse than the two bases. Whether $1-1/\sqrt{2k}$ is the exact value for $k=8,10,12$ remains undetermined. This derivation is not formalized and is not counted as Lean-verified.

Finite projective planes give larger ratios. Let $q\ge3$ be a prime power, $m=q^2+q+1$, $u=\frac1q$, and let $\nu$ be the positive root of $\nu^2-(1-u)\nu-u(1-u)=0$; then $J_{2m}(S_\infty)\ge\frac12+\frac{1-u}{2\nu}>1-\frac1{2\sqrt m}$. For $q=3$, $\nu=\frac{1+\sqrt3}3$, so $J_{26}(S_\infty)\ge\frac{\sqrt3}2$, while $1-1/\sqrt{52}$ is about $0.86132$. Choose a representative vector for each of the $m$ points of the projective plane over the field $\mathbb F_q$ with $q$ elements, take a nontrivial character $\chi$ of $\mathbb F_q^*$, and put $\chi(0)=0$ and $V_{xy}=\frac1q\chi(\langle x,y\rangle)$. The matrix $V$ is unitary: every row has exactly $q^2$ nonzero entries, and for $x\ne x'$ the pair $\langle x,y\rangle$, $\langle x',y\rangle$ takes every value in $\mathbb F_q^2$ exactly $q$ times as $y$ runs over $\mathbb F_q^3$, while $\sum_c\chi(c)=0$. Let $E_x$ and $F_y$ be the rank-one projections onto the coordinate vectors and onto the columns of $V$, let $X_x$ be the sum of the $F_y$ with $V_{xy}=0$, and let $Y_y$ be the sum of the $E_x$ with $V_{xy}=0$; then $E_xX_x=0$ and $F_yY_y=0$. Put $b=\frac2{1-u+\nu}$, $a=b-1$, $g=bu$, and take the $2m$ sites $A_x=bE_x+gX_x-aI$ and $B_y=-(bF_y+gY_y-aI)$; as before, the radius is at least $1$. Two different points $x,x'$ have exactly one common line, so exactly one $F_y$ cancels in $A_x-A_{x'}$. Let $\tilde X_x$ and $\tilde X_{x'}$ be the remaining projections, of rank $q$; then $A_x-A_{x'}=(bE_x-g\tilde X_{x'})-(bE_{x'}-g\tilde X_x)$, the two brackets have orthogonal ranges, and $E_x\tilde X_{x'}E_x=uE_x$. Apart from the eigenvalues $-g$ and $0$, each bracket has only one block of order two, with trace $b-g$ and determinant $-bg(1-u)$, so the difference has norm $b\nu$ (here $\nu\ge1-u\ge u$ gives $g\le b\nu$); the same holds for $B_y-B_{y'}$. If $V_{xy}\ne0$, then $A_x-B_y=b(E_x+F_y)+g(X_x+Y_y)-2aI$, the two brackets have orthogonal ranges, and the largest eigenvalue is $\max\bigl(b(1+u),\|g(X_x+Y_y)\|_\infty\bigr)-2a$; since $2g\le b(1+u)$, it equals $2-b(1-u)=b\nu$. If $V_{xy}=0$, then $F_y\le X_x$ and $E_x\le Y_y$, so $A_x-B_y=(b+g)(E_x+F_y)+g\bigl((X_x-F_y)+(Y_y-E_x)\bigr)-2aI$, and since $2g\le b+g$ the largest eigenvalue is again $b+g-2a=b\nu$. In both cases the smallest eigenvalue is at least $-2a$, and $2a\le b\nu$ is equivalent to $1+u\le2\nu$, which follows from $\frac{7u^2-2u-1}4<0$. So the diameter is $b\nu$. For the comparison with $1-\frac1{2\sqrt m}$ the same simplification gives the condition $(1+u)\sqrt{1+u+u^2}>1+u+2u^2$; the difference of the squares of the two sides is $u(1-u-u^2-3u^3)$, which is positive for $u\le\frac13$. This derivation is not formalized and is not counted as Lean-verified.

**The six-site witness is optimal when the two sides are separated (a computer-assisted proof: the reduction by $W_{ij}$ above, plus finite certificates checked in exact arithmetic by two programs that share no code).** The case below is contained in the exact value for six sites; the certificate here uses no words in the $A_i$. For a list of Hermitian matrices of any finite order and any length, if at some optimal Hermitian centre a dual certificate has at most three nonzero $a_i$ and at most three nonzero $b_j$, then the ratio of radius to diameter is at most $1-\frac1{\sqrt{12}}$, and the six-site witness attains it; here the certificate is over $\mathbb Q(\sqrt3)$ with $t=2-\frac1{\sqrt3}$. When a dual certificate of six Hermitian matrices has no site where both are nonzero, the remaining cases give smaller bounds: with at most four sites on one side and at most two on the other, a certificate with rational coefficients ($t=\frac{141}{100}$) bounds the ratio by $\frac{141}{200}$, and with a single site $j$ on one side, $W_{ij}=a_i$ ($i\ne j$) gives $t=1$ and $d=2$. This derivation is not formalized and is not counted as Lean-verified.

**Two structural results on the four-site operator-norm constant (`manual derivation`).** Write $d^\ast=4/(4-\sqrt2)$, so that $1/d^\ast=1-\frac{\sqrt2}4$. First: for four Hermitian $2\times2$ matrices the ratio of radius to diameter is at most $1-\frac{\sqrt2}4$, and the witness above attains it. Second: for a list of any order, if at some optimal center a certificate has at most two nonzero $a_i$ and at most two nonzero $b_j$, the ratio is again at most $1-\frac{\sqrt2}4$. Both are special cases of the four-site upper bound above, proved here without a computer.

First result. Keep the notation of the preceding paragraph: center $0$, radius $1$, diameter $d$, certificate $a_i,b_i$; assume $d\le d^\ast$ and show $d\ge d^\ast$. Call a site active when $a_i$ or $b_i$ is nonzero. Keeping only the active sites leaves the radius at $1$, so with at most three active sites $J_3(S_\infty)=3^{-1/2}$ gives $d\ge\sqrt3>d^\ast$; let all four sites be active. If some $A_i=\pm I$ (in particular if some $a_i$ or $b_i$ has rank $2$), a unit vector $x$ in the range of any nonzero $b_j$ or $a_j$ on the other side gives $|\langle x,(A_i-A_j)x\rangle|=2$ and $d=2$; so let every $A_i\ne\pm I$, whence every $a_i,b_i$ has rank at most $1$. Write $A_i=t_i+v_i\,m_i\cdot\sigma$ with a unit vector $m_i$ and $v_i>0$; then $\|A_i\|=|t_i|+v_i=1$, with $t_i\ge0$ at a site where only $a_i\ne0$, $t_i\le0$ where only $b_i\ne0$, and $t_i=0$ where both are nonzero. The range of $a_i$ has Bloch vector $m_i$ and that of $b_i$ has $-m_i$, so the traceless part of $\sum_ia_i=\sum_ib_i$ gives $\sum_iW_im_i=0$ with $W_i=\operatorname{Tr}a_i+\operatorname{Tr}b_i>0$ and $\sum_iW_i=2$. If $i,j$ are not both pure $a$ sites and not both pure $b$ sites, then $t_it_j\le0$, and $\|A_i-A_j\|=|t_i-t_j|+|v_im_i-v_jm_j|$ together with $(v_im_i-v_jm_j)\cdot(m_i-m_j)=\frac12(v_i+v_j)|m_i-m_j|^2$ gives $d\ge|t_i|+|t_j|+\frac12(v_i+v_j)|m_i-m_j|\ge|m_i-m_j|$, hence $m_i\cdot m_j\ge1-\frac12d^2\ge-\delta$ with $\delta=\frac12d^{\ast2}-1<\frac15$.

Suppose no site carries both. If $\sum_ib_i$ has a single term, that term equals $M$ and has rank $1$, every $a_i\le M$ has its range inside that of $M$, and $d=2$; so exactly two sites are pure $a$ (call them $1,2$) and two are pure $b$ (call them $3,4$). Let $n_1,n_2$ be the Bloch vectors of the ranges of $a_1,a_2$ and $n_3,n_4$ those of $b_3,b_4$. The identity $\sum_ia_i=\sum_ib_i$ says that the chords $n_1n_2$ and $n_3n_4$ meet in their interiors; if two of the four points coincide, two ranges on opposite sides coincide and $d=2$, and otherwise the four points lie on one circle with these chords as diagonals. Put $|n_1-n_2|=2s$, $|n_3-n_4|=2u$, $h=su\le1$ and $K=d^\ast/2$. A unit vector $x$ in the range of $a_2$ gives $\langle x,(A_2-A_1)x\rangle=2v_1s^2\le d\le d^\ast$, so $v_1\le K/s^2$, hence $t_1,t_2\ge T(s)=\max(0,1-K/s^2)$ and likewise $|t_3|,|t_4|\ge T(u)$. By Ptolemy's theorem the two products of opposite side lengths add up to $4h$, so some side $n_in_j$ with $i\in\{1,2\}$, $j\in\{3,4\}$ has $|n_i-n_j|^2\le2h$, and the overlap of the two ranges is $c=\sqrt{(1+n_i\cdot n_j)/2}\ge\sqrt{1-h/2}$. Projecting this pair onto $n_i+n_j$ gives $d\ge t_i+|t_j|+(v_i+v_j)c=2c+(t_i+|t_j|)(1-c)\ge2c+(1-c)B(h)$, where $B(h)$ is the infimum of $T(s)+T(u)$ over $su=h$: for fixed $su$ the sum $s^2+u^2$ is largest at an end of its interval, so $B=2-K-K/h^2$ for $h^2\ge K$, $B=1-K^2/h^2$ for $K\le h\le\sqrt K$, and $B=0$ for $h\le K$. Write $c(h)=\sqrt{1-h/2}$ and $L(h)=2c+(1-c)B(h)$. A direct computation gives $L(1)=d^\ast$, and $L$ decreases on $[K,1]$: for $h\ge\sqrt K$, $L'<0$ is equivalent to $4c/(1+c)<1+h^2$ (the left side is at most $1.72$, the right side at least $1.77$), and for $K\le h\le\sqrt K$ to $4cK^2/(1+c)<h^2+K^2$ (the left side is below $2K^2$, the right side at least $2K^2$); for $h\le K$, $L\ge2\sqrt{1-K/2}>1.56>d^\ast$. Hence $d\ge d^\ast$.

Suppose some site carries both. Let $g$ sites be pure $a$ and $g'$ pure $b$. If $g,g'\le1$, the inner-product bound holds for every pair, and with $Q=\sum_iW_i^2\ge1$ we get $0=|\sum_iW_im_i|^2\ge Q-\delta(4-Q)\ge1-3\delta>0$, a contradiction. If $g=2$ (the case $g'=2$ is symmetric), put $A=W_1+W_2\le1$ and $B=W_3+W_4\ge1$; every pair except $(1,2)$ obeys the inner-product bound, so $0=|\sum_iW_im_i|^2\ge|W_3m_3+W_4m_4|^2-2\delta AB\ge\frac12B^2(1-\delta)-2\delta AB\ge\frac12B(1-5\delta)>0$, a contradiction. If $g=3$ or $g'=3$, then $\sum_ib_i$ or $\sum_ia_i$ has a single term and $d=2$. This proves the first result.

Second result. If $\sum_jb_j$ has a single term $b_j=M$, a nonzero $a_i$ satisfies $a_i\le M$, so its range lies in that of $b_j$; since the ranges of $a_j$ and $b_j$ are orthogonal, $i\ne j$ and $d=2$. So let $a_1+a_2=b_3+b_4=M$ (indices on the two sides may coincide). On the range of $M$ put $E=M^{-1/2}a_1M^{-1/2}$ and $F=M^{-1/2}b_3M^{-1/2}$, so $0\le E,F\le I$. Naimark dilations, first of $F$ and then of $E$, give one isometry $V$ and two projections $E',F'$ on a finite-dimensional space with $E=V^*E'V$ and $F=V^*F'V$. Put $\Psi=M^{1/2}V^*$; then $a_1=\Psi E'\Psi^*$, $a_2=\Psi(I-E')\Psi^*$, $b_3=\Psi F'\Psi^*$ and $b_4=\Psi(I-F')\Psi^*$. Two projections split the space into common invariant blocks of dimension at most $2$; take a block projection $z$ with $\Psi z\ne0$ and put $a_1^z=\Psi E'z\Psi^*$, and similarly for the other three. Then $0\le a_i^z\le a_i$, $0\le b_j^z\le b_j$, $A_ia_i^z=a_i^z$, $A_jb_j^z=-b_j^z$, and $a_1^z+a_2^z=b_3^z+b_4^z=\Psi z\Psi^*$, of rank at most $2$. Compress the $A_i$ to the range of $\Psi z\Psi^*$: the norms stay at most $1$, the pairwise differences have norm at most $d$, and $(a^z,b^z)$ is still a certificate, which forces the compressed list to have radius $1$. These are at most four Hermitian matrices of order at most $2$, and the first result gives $d\ge d^\ast$. This derivation is not formalized and is not counted as Lean-verified.

**Two upper bounds at finite exponents, and the limit as the exponent tends to infinity (`manual derivation`).** For every real $p\ge2$ and every $k\ge2$, $J_k(S_p)^2\le(k-1)/(k+1)$, and also $J_k(S_p)\le\bigl(\frac{k(k-1)}2\bigr)^{1/p}J_k(S_\infty)$. Hence $J_k(S_p)\to J_k(S_\infty)$ as $p\to\infty$, for every $k$. This derivation is not formalized and is not counted as Lean-verified.

The first bound comes from expanding squares. Let the sites be complex matrices of finite order, $Z$ an optimal center, $A_i=X_i-Z$, $\rho>0$ the minimum radius and $d$ the diameter. The balance condition gives weights $m_i\ge0$ supported on the active sites, with $\sum_im_i=1$ and $\sum_im_iA_i|A_i|^{p-2}=0$ (with $|A_i|^0=I$ when $p=2$). Put $s_i=\rho^{2-p}m_i|A_i|^{p-2}$ and let $r'$ be the conjugate exponent of $p/2$. Then $\|s_i\|_{r'}=m_i$, $\operatorname{Tr}s_i|A_i|^2=m_i\rho^2$ and $\sum_iA_is_i=0$. Hölder's inequality gives $\sum_{i\ne j}\operatorname{Tr}s_i|A_i-A_j|^2\le(k-1)d^2$. The left side equals $(k-1)\rho^2+2\rho^2+\sum_j\operatorname{Tr}\bigl(\sum_is_i-s_j\bigr)|A_j|^2$, whose last term is nonnegative, so $(k+1)\rho^2\le(k-1)d^2$. For fixed $k$ the earlier upper bound $\bigl(\frac{k-1}{2(k+p-2)}\bigr)^{1/p}$ tends to $1$ as $p\to\infty$, so the bound here is smaller once $p$ is large enough; for $k=4$ it is smaller from $p=7.5$ on.

For the second bound, first write the operator-norm constant as a dual problem. Put $J=J_k(S_\infty)$ and let $E_1,\ldots,E_k\ge0$ with $\sum_iE_i=I$. Then there are $P_{ij}\ge0$ ($i<j$) with $\sum_{i<j}P_{ij}\le J^2I$ such that, for all vectors $h_1,\ldots,h_k$ and $u=\sum_iE_ih_i$, $\sum_i\langle h_i-u,E_i(h_i-u)\rangle\le\sum_{i<j}\langle h_i-h_j,P_{ij}(h_i-h_j)\rangle$. To prove this, take a positive definite $R$ with $\operatorname{Tr}R=1$ and put $s_i=R^{1/2}E_iR^{1/2}$. When all pairwise distances are at most $1$, the definition of $J$ gives $\inf_Z\sum_i\operatorname{Tr}s_i|X_i-Z|^2\le J^2$. The left side is attained at $Z=(\sum_iX_is_i)R^{-1}$ and is a linear function of the block Gram matrix $G=(X_i^*X_j)$; here $G$ may be any positive semidefinite block matrix, the constraints are $G_{ii}+G_{jj}-G_{ij}-G_{ji}\le I$, and $G=\frac14I$ satisfies them strictly. Strong duality for semidefinite programs gives $S_{ij}\ge0$ with $\sum_{i<j}\operatorname{Tr}S_{ij}\le J^2$ for which $P_{ij}=R^{-1/2}S_{ij}R^{-1/2}$ satisfies the vector inequality, and $\operatorname{Tr}\bigl(R\sum_{i<j}P_{ij}\bigr)\le J^2$. All $(P_{ij})$ satisfying the vector inequality form a closed convex set that does not depend on $R$, and the infimum of $\operatorname{Tr}\bigl(R\sum_{i<j}P_{ij}\bigr)$ over it is a concave function of $R$, so the bound also holds for singular $R$; Sion's minimax theorem gives one choice of $P_{ij}$ that works for all $R$ at once, that is, $\sum_{i<j}P_{ij}\le J^2I$.

Now let $p\ge2$ be finite, let all pairwise $S_p$ distances be at most $d$, and keep $r'$. Duality writes $\max_i\|X_i-Z\|_p^2$ as the maximum of $\sum_i\operatorname{Tr}s_i|X_i-Z|^2$ over $s_i\ge0$ with $\sum_i\|s_i\|_{r'}\le1$; by Sion's theorem it suffices to find one center for each fixed $s$. Let $R=\sum_is_i$; on the range of $R$ take $E_i=R^{-1/2}s_iR^{-1/2}$ and $Z=(\sum_iX_is_i)R^{-1}$, and take $Z=0$ on its orthogonal complement. Applying the vector inequality to the rows of $X_iR^{1/2}$ gives $\sum_i\operatorname{Tr}s_i|X_i-Z|^2\le d^2\sum_{i<j}\|T_{ij}\|_{r'}$, where $T_{ij}=R^{1/2}P_{ij}R^{1/2}$, $\sum_{i<j}T_{ij}\le J^2R$ and $\|R\|_{r'}\le1$. For $p>2$, $\sum_{i<j}\operatorname{Tr}T_{ij}^{r'}\le\operatorname{Tr}\bigl(\sum_{i<j}T_{ij}\bigr)^{r'}\le J^{2r'}$, and Hölder's inequality over the $\frac{k(k-1)}2$ terms gives $\sum_{i<j}\|T_{ij}\|_{r'}\le\bigl(\frac{k(k-1)}2\bigr)^{2/p}J^2$; for $p=2$ this follows directly from $\|T_{ij}\|_\infty\le J^2$. Finite-rank approximation carries both bounds to $S_p$. Conversely, for a fixed list of matrices of order $n$ one has $\|Y\|_\infty\le\|Y\|_p\le n^{1/p}\|Y\|_\infty$, so $\liminf_{p\to\infty}J_k(S_p)$ is at least the ratio of its radius to its diameter in the operator norm, and therefore at least $J_k(S_\infty)$. This gives the limit.

::: {.problem #prob-appe-lp-jung-schatten title="Exact Schatten radii and separation at general exponents"}
The frozen bounds and their ambient consequences give $J_k(L_3)^3=(k-1)/(2(k+2))$ for $k\ge2$, $J_4(L_4)^4=3/20$, $J_5(L_4)^4=2/11$ and $J_4(L_6)^6\le3/64$. The manual derivation at the end of E.8.1.20.3 gives $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$ for every real $p\ge2$ and every $k\ge2$. On the matrix side the frozen bounds give $J_4(S_4)^4\ge9/56>85153/532832>3/20$ and $J_4(S_6)^6\ge27/416>3/64$. The manual derivations at the end of E.8.1.20.5 and on the sub-page [E.8.1.20.6](appendix-e-s08-s01-s20-s01-three-sites-and-in-triangle-centres.md) give fourteen results; the last four are on the sub-page, and two of those also use a literature result not formalized in this book. For every $k\ge2$ and every real $p$ with $2\le p\le3$, $J_k(S_p)=J_k(L_p)$. For every real $p\ge2$ and every $k\ge2$, $J_k(S_p)^p\le(k-1)/(2(k+p-2))$, so $\sup_kJ_k(S_p)=\sup_kJ_k(L_p)=2^{-1/p}$. For every $k\ge4$, $J_k(S_p)>J_k(L_p)$ at every real $p>3$, so for $k\ge4$ the two constants are equal exactly when $p\le3$. For three sites, $J_3(S_p)\ge3^{-1/2}>J_3(L_p)$ at every real $p>4$. For $k\ge2$, $J_k(S_4)^4\le k(k-1)/(2(k+2)^2)$ and $J_k(S_4)^4\le7(k-1)^2/(2(7k^2+26k-28))$, the latter smaller for $k\ge5$; moreover $J_5(S_4)^4\ge8/41$ and $J_6(S_4)^4\ge25/112$; a computer-assisted proof gives $J_5(S_4)^4\le10/51$, $J_6(S_4)^4\le50/223$, and $J_k(S_4)^4<(k-1)/(2(k+5))$ for $5\le k\le20$. For three sites, $J_3(S_4)=J_3(L_4)$. For four sites, $J_4(S_4)^4=9/56$. So at exponent four the matrix constant exceeds the real one exactly when $k\ge4$. In the operator norm, $J_k(S_\infty)\le\frac18\bigl(\sqrt{k^2+12k-12}-k+2\bigr)$ for every $k\ge2$ and $J_k(S_\infty)\ge1-1/\sqrt{2k}$ for even $k$, with strict inequality for every even $k\ge14$, so $\sup_kJ_k(S_\infty)=1$; a computer-assisted proof gives $J_4(S_\infty)=1-\frac{\sqrt2}4$, $J_6(S_\infty)=1-\frac1{\sqrt{12}}$, $0.6750236<J_5(S_\infty)<0.6771$ and $\frac34\le J_8(S_\infty)<0.7507$; moreover, if the ratio of eight Hermitian matrices exceeds $\frac34$, every dual certificate at every optimal Hermitian centre has a site with $a_i$ and $b_i$ both nonzero. For every real $p\ge2$ and every $k\ge2$, $J_k(S_p)^2\le(k-1)/(k+1)$ and $J_k(S_p)\le(k(k-1)/2)^{1/p}J_k(S_\infty)$, so $J_k(S_p)\to J_k(S_\infty)$ as $p\to\infty$. For three sites, $J_3(S_p)=J_3(L_p)$ also for $3<p<4$, so for three sites the two constants are equal exactly when $p\le4$. For every real $p\ge4$, $3^{-p/2}\le J_3(S_p)^p\le(1+2^{p-1})/3^p$; only the upper bound uses the literature result, and the two ends agree only at $p=4$. Without a literature result, $J_3(S_p)^p\le\frac73\,3^{-p/2}$ for $p\ge4$, smaller from $p\ge11$ on, and $J_3(S_\infty)=3^{-1/2}$, so $J_3(S_p)\to3^{-1/2}$ as $p\to\infty$; yet $J_3(S_p)>3^{-1/2}$ at $p=6,8,\dots,16$ and at $p=18,20,24,32,40,64$ (exact integer certificates, `NUM`); at $p=6$, $0.577376\le J_3(S_6)\le0.577888$ (`manual derivation`, certificate check `NUM`). Determine the exact value of $J_4(S_6)$, of $J_k(S_4)$ for $k\ge5$, of $J_k(S_\infty)$ for $k=5$ and $k\ge7$ (including whether it equals $1-1/\sqrt{2k}$ for $k=8,10,12$), and of $J_3(S_p)$ for finite $p>4$ (at $p=6$ it is not $3^{-1/2}$).
:::
