# E.8.1.20 Sharp Real Jung Bounds and Schatten Separations {#sec-appe-lp-jung-schatten}

How much room does a ball need to enclose a finite cloud of a given diameter? The preceding section bounds the real $\ell_1$ radius using the signs at the farthest sites. In smooth coordinate norms, the corresponding balance of derivatives gives sharp cubic bounds for every list size and sharp quartic bounds for four and five sites. A manual derivation extends the exact constant to every real exponent from two on and to every list size. Matrix geometry changes the answer. Four complex matrices can require a strictly larger relative radius at both exponents four and six. By manual derivations, the matrix value equals the real one at exponent three, it is strictly larger at every exponent above three for lists of four or six sites, and at exponent four it obeys an explicit upper bound. [Real $\ell_1$ Jung constants](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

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

**No matrix separation at exponent three (`manual derivation`).** For every $k\ge2$, $J_k(S_3)^3=J_k(L_3)^3=(k-1)/(2(k+2))$. This derivation is not formalized and is not counted as Lean-verified.

The key is a matrix form of the scalar inequality in the proof of [@thm-appe-lp-jung-l3-upper]. For Hermitian matrices $A,B$ of the same size, with $|A|=(A^2)^{1/2}$,

$$
\operatorname{Tr}|A-B|^3\ge\operatorname{Tr}|A|^3+\operatorname{Tr}|B|^3-3\operatorname{Tr}(A|A|B)-3\operatorname{Tr}(B|B|A).
$$

Put $S=|A|+|B|$ and $X=A-B$. Since $A$ commutes with $|A|$, cyclicity of the trace gives $\operatorname{Tr}(|A|X^2)=\operatorname{Tr}|A|^3-2\operatorname{Tr}(A|A|B)+\operatorname{Tr}(|A|B^2)$, and likewise for $|B|$. On the other hand $\operatorname{Tr}S^3=\operatorname{Tr}|A|^3+\operatorname{Tr}|B|^3+3\operatorname{Tr}(A^2|B|)+3\operatorname{Tr}(|A|B^2)$. Hence the right-hand side of the inequality equals $\frac32\operatorname{Tr}(SX^2)-\frac12\operatorname{Tr}S^3$. With $T=|X|$, so that $T^2=X^2$, the inequality becomes

$$
\operatorname{Tr}S^3-3\operatorname{Tr}(ST^2)+2\operatorname{Tr}T^3\ge0 .
$$

This is Klein's inequality for the positive semidefinite matrices $S,T$ and the convex function $t\mapsto t^3$. Take a unit eigenvector $\varphi$ of $T$ with eigenvalue $t\ge0$. Expanding $\varphi$ in eigenvectors of $S$ and using $s^3-t^3-3t^2(s-t)=(s-t)^2(s+2t)\ge0$ for each eigenvalue $s\ge0$ of $S$ gives $\langle\varphi,S^3\varphi\rangle\ge t^3+3t^2(\langle\varphi,S\varphi\rangle-t)$. Summing over an eigenbasis of $T$ proves it.

Let the sites $X_i$ be Hermitian. Take a Hermitian center $Z$ minimizing $\max_i\operatorname{Tr}|X_i-Z|^3$, write $A_i=X_i-Z$, and let $F$ be the minimum. The function $Z\mapsto\operatorname{Tr}|X_i-Z|^3$ is convex and continuously differentiable with gradient $-3A_i|A_i|$. As in E.8.1.20.1, there are weights $\mu_i$ supported on the active sites with $\sum_i\mu_iA_i|A_i|=0$. Sum the inequality above over ordered pairs $i\ne j$ with weights $\mu_i\mu_j$. If the terms with $i=j$ are included, the right-hand sides total $2F$, because the balance condition cancels the mixed terms. Each term with $i=j$ equals $-4\mu_i^2F$. Hence $2W\ge(2+4P)F$, where $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|_3^3\le(1-P)\Delta_3(X)/2$. Therefore

$$
F\le\frac{1-P}{2(1+2P)}\Delta_3(X)\le\frac{k-1}{2(k+2)}\Delta_3(X).
$$

For a general list of complex matrices, replace each $X$ by the Hermitian matrix $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$, which doubles the cube of every distance. Take a center $\tilde Z$ of these Hermitian sites. Conjugation by $U=\operatorname{diag}(I,-I)$ sends every site to its negative, so the site costs at $-U\tilde ZU$ equal those at $\tilde Z$. The average of the two has only off-diagonal blocks and does not increase any site cost, and its upper right block is a center for the original list. Approximating the sites by finite-rank compressions, the argument given for $L_p$ at the start of this section carries the bound to $S_3$. Conversely, diagonal matrices embed $\ell_3^d$ isometrically in $S_3^d$, taking the diagonal part of a matrix does not increase the Schatten norm and fixes diagonal matrices, and replacing the diagonal entries by their real parts does not increase the distance to any real diagonal site, so the ordered-pair cloud keeps its minimal radius in the matrix space. Together with [@thm-appe-lp-jung-l3-attainment] this gives the equality.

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

Let $k\ge4$, and suppose there is a $k\times k$ unitary matrix $U$ with zero diagonal whose off-diagonal entries all have modulus $(k-1)^{-1/2}$. Then the same lower bound holds with $x=(k-1)^{-1/2}$. Let $e_1,\ldots,e_k$ be the standard basis of $\mathbb C^k$, and put $f_i=Ue_i$ and $u_i=e_ie_i^*-f_if_i^*$. Since $\langle e_i,f_i\rangle=U_{ii}=0$, the eigenvalues of $u_i$ are $\pm1$ and zeros, and $\sum_iu_i=I-UU^*=0$. For $i\ne j$ write $u_i-u_j$ as $(e_ie_i^*+f_jf_j^*)-(e_je_j^*+f_if_i^*)$. Each of $e_i,f_j$ is orthogonal to each of $e_j,f_i$, so the two brackets act on two mutually orthogonal planes. When the inner product of two unit vectors has modulus $x$, the sum of the projections onto them has eigenvalues $1\pm x$ on the plane they span. So the eigenvalues of $u_i-u_j$ are $\pm(1+x)$, $\pm(1-x)$ and zeros, $\|u_i\|_p^p=2$, and $\|u_i-u_j\|_p^p=2[(1+x)^p+(1-x)^p]$. Replacing both $Y_i$ and $V_i$ by $u_i$ in the Hölder argument above gives $\max_i\|u_i-Z\|_p^p\ge2$ for every center $Z$. For $k=6$ one may take $U=C/\sqrt5$, where $C$ is the symmetric matrix with zero diagonal whose first row is $(0,1,1,1,1,1)$ and whose remaining $5\times5$ block is the circulant matrix with first row $(0,1,-1,-1,1)$. For $k=3$ there is no such matrix: the inner product of two rows would consist of a single non-zero term.

By the derivation at the end of E.8.1.20.3, $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))=1/(2+(2^p-2)x^2)$ for every real $p\ge2$, with the same $x$. For fixed $0<x<1$, which of the two values is larger is decided by the sign of

$$
h(p)=2+(2^p-2)x^2-(1+x)^p-(1-x)^p .
$$

The function $h$ is an exponential sum with four terms. By induction with Rolle's theorem, an exponential sum with $n$ terms has at most $n-1$ real zeros counted with multiplicity. Here $h(1)=h(2)=h(3)=0$, and $h(p)\to+\infty$ as $p\to\infty$. So $h>0$ for $p>3$ and $h<0$ for $2<p<3$. Hence for $k=4$, for $k=6$, and for every other $k$ that admits such a matrix $U$, $J_k(S_p)>J_k(L_p)$ at every real exponent $p>3$, while the two are equal at $p=3$. For $2<p<3$ the matrix witness stays strictly below the real value.

**An upper bound on the matrix side for exponent four (`manual derivation`).** For every $k\ge2$ one has $J_k(S_4)^4\le\frac{k(k-1)}{2(k+2)^2}$. For $k=4$, together with [@thm-appe-lp-jung-s4-four-lower], this gives $9/56\le J_4(S_4)^4\le1/6$. This derivation is not formalized and is not counted as Lean-verified.

The reduction from complex matrices to Hermitian ones and the passage to $S_4$ are the same as in the cubic case, with fourth powers in place of third powers. So let the sites $X_i$ be Hermitian matrices, take a Hermitian center $Z$ minimizing $\max_i\operatorname{Tr}(X_i-Z)^4$, put $A_i=X_i-Z$, and let $F$ be the minimum. The cost $Z\mapsto\operatorname{Tr}(X_i-Z)^4$ is convex and continuously differentiable with gradient $-4A_i^3$, so there are weights $\mu_i\ge0$ with $\sum_i\mu_i=1$, supported on the active sites, such that $\sum_i\mu_iA_i^3=0$. Sites of weight zero play no role below; let all sums run over the sites with $\mu_i>0$, of which there are at most $k$, and each of which has $\operatorname{Tr}A_i^4=F$. Put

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

::: {.problem #prob-appe-lp-jung-schatten title="Exact Schatten radii and separation at general exponents"}
The frozen bounds and their ambient consequences give $J_k(L_3)^3=(k-1)/(2(k+2))$ for $k\ge2$, $J_4(L_4)^4=3/20$, $J_5(L_4)^4=2/11$ and $J_4(L_6)^6\le3/64$. The manual derivation at the end of E.8.1.20.3 gives $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$ for every real $p\ge2$ and every $k\ge2$. On the matrix side the frozen bounds give $J_4(S_4)^4\ge9/56>85153/532832>3/20$ and $J_4(S_6)^6\ge27/416>3/64$. The manual derivations at the end of E.8.1.20.5 give three results. For $k\ge2$, $J_k(S_3)=J_k(L_3)$. When $k=4$, $k=6$, or $k$ admits a unitary matrix of the kind described there, $J_k(S_p)>J_k(L_p)$ at every real $p>3$. For $k\ge2$, $J_k(S_4)^4\le k(k-1)/(2(k+2)^2)$, so that $9/56\le J_4(S_4)^4\le1/6$. Determine the exact values of $J_4(S_4)$ and $J_4(S_6)$; is $J_4(S_4)^4=9/56$? For $2<p<3$ and $k\ge3$, can $J_k(S_p)$ exceed $J_k(L_p)$? The matrix witness above gives no separation in that range. Is $J_3(S_p)=J_3(L_p)$ for $p>3$?
:::
