# Sharp reciprocal-width testing with spectral-band readings {#ou-native-paired-reciprocity-spectral-bands}

Fix $k=2m\ge4$ and $0<\tau_0<1$. A width $r>0$ has Cayley parameter $\tau=(r-1)/(r+1)$; all parameters lie in $[-\tau_0,\tau_0]$. Sort the parameter list and denote by $d_{\rm rec}$ its bottleneck distance to sign-symmetric lists. This equals half the largest absolute opposite-pair sum.

The finite-scale model uses a known probability law $\mu$ for $U\in[0,1]$. Set $x=2U-1$, $v=x^2$ and $Q_R(x)=\prod_{j=1}^k(1+\tau_j x)$. Given a closed amplitude band $J\subset(0,1)$ of positive probability, evaluate the scalar arc integrand

$$
\phi_R(U)=(2U-1)^{k-1}
       \prod_j\frac{1+r_j}{1+(r_j-1)U}
       =\frac{2^k x^{k-1}}{Q_R(x)}
$$

under the conditional law on $v\in J$. Take half the difference of the evaluations for $R$ and $R^{-1}$, using the same law and band. This uses two scalar evaluations per band when the half-difference is formed after averaging. If their errors are each bounded in absolute value by $\eta$, their half-difference has error at most $\eta$.

Choose $m$ bands $J_1,\ldots,J_m$, with $\max J_i<\min J_{i+1}$. Let $\nu_i$ be the conditional law of $v$ on $J_i$. For the resulting band contrasts $Y_i(\tau)$ define the real moment matrix

$$
M_{ij}=\int v^{m+j}\,d\nu_i(v),
\qquad 1\le i\le m,\quad 0\le j<m.
$$

Write $C_{\boldsymbol{\nu}}$ for the sum of the absolute values in the last row of $M^{-1}$. Exact zero contrasts certify reciprocity, and the optimal leading radius on the all-zero transcript of these fixed $m$ bands is

$$
\lim_{\eta\downarrow0}\eta^{-1/(k-1)}
  \sup_{\substack{|\tau_j|\le\tau_0\\ |Y_i(\tau)|\le\eta,\ i\le m}}
  d_{\rm rec}(\tau)
 =\mathcal B_k\left(\frac{C_{\boldsymbol{\nu}}}{2^k}\right)^{1/(k-1)}.
$$

Here $\mathcal B_k$ is the exact Chebyshev extremal constant of the [paired-arc theorem](appendix-g-native-even-target-adaptive-width.md#ou-native-even-width-reciprocity-distance). At least $m$ band contrasts are necessary for exact deterministic adaptive certification under the fixed measure model.

## The width half-difference and the rank argument

The width involution changes $\tau_j$ to $-\tau_j$. Since $k$ is even, its half-difference cancels the reflection-odd part of the law and depends pointwise only on $v$:

$$
\frac{\phi_R(U)-\phi_{R^{-1}}(U)}2
 =-\frac{2^k v^m A_\tau(v)}{D_\tau(v)},\qquad
 A_\tau(v)=\sum_{j=0}^{m-1}e_{2j+1}(\tau)v^j,\qquad
 D_\tau(v)=\prod_j(1-\tau_j^2v).
$$

This is the signed paired-arc response. Its identity follows by putting the difference of the two reciprocals over $Q_R(x)Q_R(-x)$ and using $Q_R(x)-Q_R(-x)=2xA_\tau(x^2)$. The denominator is positive on all allowed bands.

Let $M(\tau)$ have entries $\int v^{m+j}D_\tau(v)^{-1}\,d\nu_i(v)$. Multilinearity of the determinant in the rows gives

$$
\det M(\tau)=\int\!\cdots\!\int
   \prod_{i=1}^m\frac{v_i^m}{D_\tau(v_i)}
   \prod_{1\le i<\ell\le m}(v_\ell-v_i)
   \prod_{i=1}^m d\nu_i(v_i).
$$

All factors have positive uniform lower bounds on the product of bands. The entries have finite uniform upper bounds since $D_\tau(v)\ge(1-\tau_0^2)^k$. Thus the inverse is uniformly bounded in $\tau$ and in the conditional laws on those bands. Since $Y(\tau)=-2^k M(\tau)(e_1,e_3,\ldots,e_{k-1})^\mathsf{T}$, zero readings force all odd elementary coefficients to vanish. The real root polynomial is then even, which is equivalent to reciprocal widths. In particular, the matrix $M=M(0)$ used in the constant is invertible.

For the noiseless adaptive lower bound, fix a symmetric list with all roots distinct and strictly inside $(-\tau_0,\tau_0)$, and write $P_0$ for its even monic root polynomial. Follow the all-zero path of a deterministic strategy using $n<m$ band contrasts. The path fixes those bands and their known laws through stopping. For $a=(a_0,\ldots,a_{m-1})$ on a sufficiently small sphere in $\mathbb R^m$, let $P_a(z)=P_0(z)+ \sum_{j=0}^{m-1}a_j z^{2j+1}$. All roots remain simple, real and in the physical interval by sign preservation in disjoint intervals around the roots of $P_0$. The sorted roots are continuous on this sphere. They reflect under $a\mapsto-a$, since $P_{-a}(z)=P_a(-z)$. Thus the $n$ contrast readings on the zero path define a continuous odd map into $\mathbb R^n$. The Borsuk–Ulam theorem gives a zero of this map for $n\le m-1$, also immediate for $n=0$. All the sphere inputs are nonsymmetric, so one such input generates the same complete adaptive history as the symmetric input. This argument allows overlaps or repeated bands in the worked-through query sequence.

## Matching first-order bounds

Let $h=\eta^{1/(k-1)}$. The matrix bound first gives all odd coefficients $O(\eta)$. The two-far-root argument of the paired-arc theorem therefore applies unchanged. Along every sequence with $d_{\rm rec}(\tau)/h$ bounded away from zero, $\max_i|\tau_i|=O(h)$. Then $M(\tau)=M+O(h^2)$ and the last row of its inverse bounds

$$
|e_{k-1}(\tau)|\le \eta\,2^{-k}
      (C_{\boldsymbol{\nu}}+O(h^2)).
$$

Every limit of $\tau/h$ has all lower odd elementary coefficients zero. The definition and homogeneity of $\mathcal B_k$ give the displayed upper constant.

For the matching lower bound let $w$ be the last row of $M^{-1}$. Take a degree-at-most-$m-1$ polynomial $B(v)=\sum_j b_jv^j$ with $M b=(\operatorname{sgn}w_i)_i$. Its top coefficient is $C_{\boldsymbol{\nu}}>0$. Fix $0<\delta<1$. Approximate the extremizer for $\mathcal B_k$ by distinct real roots preserving its odd polynomial $c z$, as in the original paired-arc proof. Reflect and rescale that list so its only nonzero odd coefficient is $(1-\delta)2^{-k}C_{\boldsymbol{\nu}}$. Keep its even coefficients and perturb each lower odd elementary coefficient of order $2j+1$ to $(1-\delta)2^{-k} b_j h^{k-2-2j}$. These edits tend to zero and preserve all simple real roots for sufficiently small $h$, by the interval sign test. Scaling the new roots by $h$ gives a physical list $\tau=O(h)$ with $A_\tau(v)=\eta(1-\delta)2^{-k}B(v)$. Its band contrasts have magnitude at most $\eta(1-\delta)(1+O(h^2))$, by the saturation choice and $D_\tau(v)=1+O(h^2)$. The limiting normalized distance can be made arbitrarily close to the stated value by removing the simple-root approximation and then taking $\delta$ to zero.

## Randomized band queries {#ou-native-paired-randomized-spectral-bands}

Take a library of $D$ fixed, ordered, strictly separated bands, each with its own probability law. A query returns one reciprocal-width contrast. A test may choose up to $s$ queries, with $0\le s\le D$, using randomization and adaptation. Put $d=\min(m-1,D)$. With exact readings and false rejection at most $\beta$ on symmetric inputs, the minimum worst-case false acceptance on nonsymmetric inputs is

$$
(1-\beta)q,\qquad q=\frac{\binom d s}{\binom D s},
$$

where the numerator is zero for $s>d$. Every $m$-band matrix is invertible, so a nonsymmetric input has at most $d$ zero readings. Draw a uniformly random $s$-element subset. Reject at a nonzero reading and accept with probability $1-\beta$ if all readings are zero. This gives the upper bound.

For the lower bound, prescribe a $d$-element set $T$ of bands and apply the earlier Borsuk–Ulam argument to these bands. Their reading map from the same fixed small sphere to $\mathbb R^d$ is continuous and odd. It therefore vanishes at some input on the sphere. If $d=D$, these are all the bands. If $d<D$, then $d=m-1$, and another zero reading would force reciprocity by the full-rank argument. Every sphere input is nonsymmetric, so the zero set is exactly $T$. The sphere depends only on the permitted width interval and the base polynomial, and can be used for every choice of band laws. Reciprocity distance is continuous and positive on this compact sphere, so its positive minimum is uniform over the laws.

Fix the test's random seed and follow its all-zero history through stopping. Let $S$ be the set of distinct queried bands on this history. If the test accepts there, it also accepts every constructed input with $T\supseteq S$. A uniformly random $d$-element $T$ contains $S$ with probability $\binom d {|S|}/\binom D {|S|}$, which is at least $q$. Now average over the seed. Acceptance on the all-zero history has probability at least $1-\beta$, so some nonsymmetric input is accepted with probability at least $(1-\beta)q$.

Allow contrast errors of magnitude at most $\eta$. Let the false-acceptance cap be $\alpha$ and the false-rejection cap $\beta$, with $\alpha+\beta<1$. If $\alpha<(1-\beta)q$, the minimum reciprocity distance on the fixed sphere bounds the separation below, since exact readings are admissible. If $\alpha\ge(1-\beta)q$, then $D\ge m$ and $s\ge1$. An alternative at separation $\delta$ must satisfy $d_{\rm rec}\ge\delta$. Let $\delta_\star(\eta)$ be the infimum of positive separations at which both caps can be met, and let $L(W)$ be the first-order coefficient at the start of this page for the $m$-band sublibrary $W$. With $N=k-1$,

$$
2^{1/N}K_m
\le \liminf_{\eta\downarrow0}\frac{\delta_\star(\eta)}{\eta^{1/N}}
\le \limsup_{\eta\downarrow0}\frac{\delta_\star(\eta)}{\eta^{1/N}}
\le 2^{1/N}\max_{|W|=m}L(W).
$$

Here $K_m$ is the [optimal paired-reading all-zero coefficient](appendix-g-native-even-target-adaptive-width.md#ou-native-paired-reciprocity-testing). If the separation exceeds every $m$-band all-zero radius at budget $2\eta$, an alternative has at most $m-1$ bands with true magnitude at most $2\eta$. Draw a uniform $s$-element subset. Reject when a received magnitude exceeds $\eta$, and accept with probability $1-\beta$ if every received magnitude is at most $\eta$. This meets both caps. The finite collection of radius formulas gives the upper limit. For the lower bound, the paired-reading construction bounded by $2\eta$ at every amplitude also bounds every band average by $2\eta$. Choosing the midpoint response between that alternative and a symmetric input produces identical reading functions with admissible errors. The two error probabilities add to one, which gives the stated lower limit.

For any positive false-acceptance cap $\alpha$, a library of size $D\ge\max\{m,(1-\beta)(m-1)/\alpha\}$ makes one random band query sufficient for the optimal noise exponent.

## The sharp constant for one randomized band query {#ou-native-paired-one-band-constant}

Fix $D\ge m$ and take one query in the preceding model. Set $\theta=\alpha/(1-\beta)$ and $N=k-1$. For a set $S$ of bands, let $R_S(t)$ be the maximum of $d_{\rm rec}(\tau)$ over lists with $|Y_i(\tau)|\le t$ for every $i\in S$. The maximum exists by continuity on the compact domain. Let $\Delta_D$ be the probability simplex and write $p(S)=\sum_{i\in S}p_i$. The exact optimal separation infimum at noise bound $\eta$ is

$$
\delta_\star(\eta)=
 \min_{p\in\Delta_D}\ \max_{S:\,p(S)>\theta} R_S(2\eta).
$$

For any one-query procedure, let $\pi_i$ be the probability of querying band $i$. A branch with no query can draw and ignore an index. Conditional on the index, let $g_i$ be the supremum rejection probability over received values in $[-\eta,\eta]$, with $g_i=0$ if $\pi_i=0$. Under the null, an adversary can assign any one such value to each band before the query. Approximating these finitely many suprema gives $\sum_i\pi_i g_i\le\beta$. Let $w_i=\pi_i(1-g_i)$, $b=\sum_i w_i\ge1-\beta$, and $p_i=w_i/b$. For an alternative $\tau$, write $Z_\eta(\tau)=\{i:|Y_i(\tau)|\le2\eta\}$. On these bands the alternative's admissible reading interval intersects the null interval. Choosing values in the intersections in advance gives false acceptance at least $b\,p(Z_\eta(\tau))$.

Conversely, for any $p$, sample a band with law $p$. Reject if the received magnitude exceeds $\eta$, and reject with probability $\beta$ otherwise. The worst false acceptance at $\tau$ is exactly $(1-\beta)p(Z_\eta(\tau))$. A set $S$ of weight greater than $\theta$ can lie in $Z_\eta(\tau)$ for some alternative with $d_{\rm rec}(\tau)\ge\delta$ exactly when $R_S(2\eta)\ge\delta$. Hence the threshold test with law $p$ succeeds for separations strictly above the displayed maximum. The lower bound for arbitrary procedures uses $p$ obtained by normalizing their acceptance weights. A minimizing law exists because the family of sets with $p(S)>\theta$ takes only finitely many values.

For $\lvert S\rvert\ge m$, define $L(S)=\min_{W\subseteq S,\,\lvert W\rvert=m}L(W)$ using the square-band constants above. The radius for the rectangular set of constraints satisfies

$$
R_S(t)=L(S)t^{1/N}+o(t^{1/N}).
$$

To see this, let $M_S$ collect the unperturbed moment rows for $S$. Since the feasible set is symmetric, maximizing $\lvert b_{m-1}\rvert$ is equivalent to maximizing $b_{m-1}$. By linear programming duality the maximum under $\lVert M_S b\rVert_\infty\le1$ is the minimum of $\lVert\lambda\rVert_1$ under $M_S^{\mathsf T}\lambda=e_{m-1}$, where $e_{m-1}$ is the last coordinate vector with zero-based indices. Choose a minimizer with smallest support. If its support has more than $m$ elements, a null direction supported there gives an interval of allowable moves with fixed signs. The slope of the norm is zero since the minimizer is interior to that interval. Moving until a coefficient reaches zero reduces the support at equal cost. With $r<m$ nonzero coefficients, the equations for the first $r$ columns force those coefficients to vanish since the $r$-by-$r$ moment matrix is invertible by the determinant argument. Thus the minimum is attained on $m$ rows, where the norm is the absolute row sum of the last row of the inverse. The minimum over such subsets is the dual optimum.

For the radius upper bound, retain any $m$ constraints and apply the square-band result. For the lower bound, take a maximizing vector $b$ in the rectangular problem with positive last coefficient, which exists because the feasible polytope is compact and symmetric and contains a neighborhood of zero. The real-root perturbation in the first-order proof realizes odd coefficient vector $(1-\varepsilon)t\,b/2^k$ for any fixed $0<\varepsilon<1$, with $\tau=O(t^{1/N})$. Since $\lVert M_S b\rVert_\infty\le1$, all $S$ contrasts then have magnitude at most $(1-\varepsilon)t(1+O(t^{2/N}))$. Removing the simple-root approximation and the slack gives the lower constant $L(S)$.

Write $\mathcal P_\theta=\{p\in\Delta_D:p(T)\le\theta\text{ for every }\lvert T\rvert=m-1\}$. For $\theta\ge(m-1)/D$, this set contains the uniform law and

$$
\lim_{\eta\downarrow0}\frac{\delta_\star(\eta)}{\eta^{1/N}}
 =2^{1/N}\min_{p\in\mathcal P_\theta}\ \max_{S:\,p(S)>\theta} L(S).
$$

Every $(m-1)$-element set has a zero-reading witness on the fixed sphere. A law outside $\mathcal P_\theta$ therefore incurs the same positive lower bound on the separation, while the uniform law's separation tends to zero. For $p\in\mathcal P_\theta$, every set of weight greater than $\theta$ has at least $m$ bands. The maximum and minimum in the formula preserve the uniform radius convergence over these finitely many sets. At $\theta=(m-1)/D$, the average weight of the $(m-1)$-element sets equals their cap, so their weights all coincide for $p\in\mathcal P_\theta$. Exchanging indices shows that the uniform law is the unique member of $\mathcal P_\theta$. The limiting maximum then reduces to $\max_{|W|=m}L(W)$ because adding constraints cannot enlarge a radius. If $\theta<(m-1)/D$, averaging produces an overweight $(m-1)$-element set for every law, so the separation has a positive lower bound uniform over the band laws.

## The error cap for the global one-query optimum {#ou-native-paired-global-one-band-threshold}

Fix $0<\theta<1$ and let $\Delta_\theta(\eta)$ be the infimum of the one-query separation over all finite libraries of ordered, strictly separated bands at noise bound $\eta$. The library can depend on $\eta$. If $\theta\ge(m-1)/m$, then $\Delta_\theta(\eta)/\eta^{1/N}$ tends to $2^{1/N}K_m$. Below this threshold its lower limit exceeds $2^{1/N}K_m$ by a positive gap depending only on $m$.

Let $P_\star$ be a monic degree-$(m-1)$ polynomial minimizing $\lVert v^mP(v)\rVert_\infty$ on $[0,1]$, with minimum $M_m$. By [weighted alternation](appendix-g-native-even-target-adaptive-width.md#ou-native-optimal-paired-arc-magnitudes), the weighted polynomial attains absolute value $M_m$ at $m$ nodes $0<v_1<\cdots<v_m=1$ with alternating signs. These are all the extremal nodes. Its $m-1$ interior extrema exhaust the roots of the degree-$(m-1)$ factor in its derivative on $(0,1)$, and its value at zero vanishes. Set $C_*=1/M_m$ and $e=e_{m-1}$.

Choose disjoint relative open neighborhoods $U_j$ of the nodes in $[0,1]$. A band belongs to group $j$ if its law gives $U_j$ mass greater than $1/2$, so each band belongs to at most one group. For a law $\nu$, write $r_\nu=(\int v^{m+\ell}\,d\nu)_{\ell=0}^{m-1}$. For any nonempty set $S$ of separated bands missing one group, the distance of $e/C_*$ to the convex hull of the signed rows $\pm r_{\nu_i}$ for $i\in S$ has a positive lower bound $d_m$ uniform over the bands and the missing group.

Suppose otherwise. By Carathéodory's theorem, convex combinations of at most $m+1$ signed rows from libraries missing one fixed group would converge to $e/C_*$. Pass to a subsequence fixing the signs and order of the rows and taking limits of the weights and weak limits of the band laws. Rows from a repeated band keep the same law. Distinct bands retain ordered supports in the limit, because reversed support points would give disjoint neighborhoods with positive mass in reversed order before the limit. The limiting laws give the missing neighborhood mass at most $1/2$ by lower semicontinuity of mass on an open set.

Apply the coefficient vector of $P_\star$ to the limiting combination. Its value is $M_m$, so every positive-weight signed row is supported on extremal nodes of its designated sign. Surviving rows from a repeated band must have the same sign. The signed weights at the $m$ nodes are uniquely determined by the moment equations. They are $1/C_*$ times the nonzero interpolation weights

$$
\frac{1}{v_j^m\prod_{\ell\ne j}(v_j-v_\ell)}.
$$

Every node must therefore be in the support of a surviving law. If a surviving law covered two nodes of the same sign, it would straddle a node of opposite sign covered by a different law, violating support order. Each surviving law is thus a point mass, including one at the missing node. That law gives the missing neighborhood mass one, a contradiction.

Choose $\sigma>C_*$ with $\lVert e/\sigma-e/C_*\rVert<d_m/2$. The unit vector $b$ pointing from the nearest point of the convex hull to $e/\sigma$ satisfies

$$
e^{\mathsf T}b/\sigma \ \ge\ \max_{i\in S}|r_{\nu_i}\cdot b|+d_m/2.
$$

Rescale this vector to $B$ with last coefficient $\sigma$. Then $\lVert B\rVert\le2/d_m$ and $\max_{i\in S}|r_{\nu_i}\cdot B|\le1-\rho_m$, where $\rho_m=(d_m/2)/(\sqrt m+d_m/2)>0$ since each row has Euclidean norm at most $\sqrt m$.

If $\theta<(m-1)/m$, any law $p$ assigns some group mass at most $1/m$. Its complement $S$ has weight greater than $\theta$. Apply the real-root construction at $t=2\eta$, fixing a simple-root approximation to the Chebyshev extremizer with last odd coefficient $\sigma/2^k$ in the rescaled roots. Use the vector $B$ to realize physical odd coefficients $tB/2^k$. All lower-coefficient edits in the rescaled polynomial tend uniformly to zero because $\lVert B\rVert$ is bounded. The denominator estimate and the fixed slack $\rho_m$ give $|Y_i|\le t$ for $i\in S$ uniformly over the libraries for small $t$. The distances of the rescaled root lists converge uniformly to that of the chosen simple-root approximation, which can be made arbitrarily close to $\mathcal B_k(\sigma/2^k)^{1/N}$ by choosing the approximation. The exact one-query formula gives the lower leading coefficient $2^{1/N}\mathcal B_k(\sigma/2^k)^{1/N}$, strictly above $2^{1/N}K_m$. Libraries with fewer than $m$ bands already have a uniform positive separation floor from the fixed sphere.

If $\theta\ge(m-1)/m$, take $D=m$ and sample uniformly. The only set with weight greater than $\theta$ is the whole library. Shrink one band to each alternating node, approaching $1$ from below. The moment matrix tends to the invertible matrix of point evaluations with constant $C_*$. This holds for any laws carried by those bands, including the conditioned arcsine laws below. Each such fixed library bounds the optimized upper limit by its coefficient. The universal midpoint construction supplies the matching lower limit uniformly over changing libraries.

## The global threshold for several adaptive queries {#ou-native-paired-global-adaptive-band-threshold}

Fix $1\le s\le m$ and error caps $\alpha,\beta\ge0$ with $\alpha+\beta<1$. Put $\theta=\alpha/(1-\beta)$. Let $\Delta_{\theta,s}(\eta)$ be the infimum separation for a test making at most $s$ band queries, over all finite ordered separated libraries at noise bound $\eta$. The library may depend on $\eta$. The test may randomize, adapt to previous replies, repeat bands, or stop early. Each band has one fixed additive error of magnitude at most $\eta$, chosen before the test's random seed is drawn. Then

$$
\begin{aligned}
\theta\ge(m-s)/m&\ \Longrightarrow\
 \lim_{\eta\downarrow0}\frac{\Delta_{\theta,s}(\eta)}{\eta^{1/N}}=2^{1/N}K_m,\\
\theta<(m-s)/m&\ \Longrightarrow\
 \liminf_{\eta\downarrow0}\frac{\Delta_{\theta,s}(\eta)}{\eta^{1/N}}>2^{1/N}K_m .
\end{aligned}
$$

The positive gap in the second line has a lower bound depending only on $m$. To obtain a common null transcript, write $B_*$ for the coefficient vector of $P_\star/M_m$, with last coefficient $C_*$. Give a reciprocal input the fixed replies $y_i^0=-\eta\,r_{\nu_i}\cdot B_*$, which satisfy $|y_i^0|\le\eta$. For each of the $m$ groups above, apply the signed-moment separation bound to its complement $S_j$. It gives a uniformly bounded vector $B_j$ with last coefficient $\sigma>C_*$ and $|r_{\nu_i}\cdot B_j|\le1-\rho_m$ on $S_j$. For an empty complement take $B_j=\sigma e_{m-1}$. Put $Q_j=(B_*+B_j)/2$, with common last coefficient $C'=(C_*+\sigma)/2$.

Set $t=2\eta$ and $h=t^{1/N}$. For alternative $j$, realize physical odd coefficients $tQ_j/2^k$ using a fixed simple-root approximation to the Chebyshev extremizer with rescaled last odd coefficient $C'/2^k$. The rescaled polynomial perturbations tend uniformly to zero since the $Q_j$ are uniformly bounded. The rescaled reciprocity distances can therefore be made arbitrarily close to $\mathcal B_k(C'/2^k)^{1/N}$. The denominator estimate gives the true readings $Y_i^{(j)}$ with

$$
Y_i^{(j)}-y_i^0=-\eta\,r_{\nu_i}\cdot B_j+O(\eta h^2).
$$

The remainder is uniform over the libraries. On $S_j$, the slack $\rho_m$ allows the alternative to return $y_i^0$ for all sufficiently small $\eta$. Use the error $y_i^0-Y_i^{(j)}$ there and zero on group $j$. This fixes the whole error vector before the draw, including replies to repeated queries.

For each fixed seed, the null transcript visits at most $s$ groups. If the test accepts that transcript, it also accepts every alternative whose group was missed, since it receives identical replies up to stopping. Averaging over the $m$ alternatives and then over the seed gives false acceptance at least $(1-\beta)(m-s)/m$ for some alternative. If this exceeds $\alpha$, the test fails at the constructed separation. Uniformity and the simple-root approximation give the lower leading coefficient $2^{1/N}\mathcal B_k(C'/2^k)^{1/N}>2^{1/N}K_m$.

When $\theta\ge(m-s)/m$, take $m$ fixed bands near the alternating extrema and sample $s$ distinct bands uniformly. Reject on a reply of magnitude above $\eta$, and otherwise reject with probability $\beta$. Above the full $m$-band radius at $2\eta$, at most $m-1$ bands can have true magnitude at most $2\eta$. The sample falls entirely among them with probability at most $\binom{m-1}s/\binom ms=(m-s)/m$, including zero for $s=m$. The rule meets both caps at equality of the threshold. Letting the fixed bands approach the extrema gives the upper limit, and the universal midpoint alternative supplies the lower limit uniformly over all libraries.

## Finite zeta spectra and the joint limit

Under the frozen classical RH [@thm-ou-ch03-imported-rh] use the real positive ordinates $\gamma$ with multiplicity. The finite-scale normalized resolvent law gives $u=\gamma^2/X$ weights proportional to $(\gamma^2+X)^{-1}$. Set $U=(1+u)^{-1}$. The compactified Stieltjes limit in the [planar testing appendix](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes) sends this law to the quarter-circle arc-length law. Hence the squared amplitude $v=(2U-1)^2$ converges in law to $dv/(\pi\sqrt{v(1-v)})$. The reason is that $2U-1=\cos(2\theta)$ for $\theta$ uniform on $[0,\pi/2]$, so $v$ has the stated arcsine law. This uses the analytic compactified limit as well as reality of the ordinates. It applies to a theoretical conditional spectral readout with the specified resolvent weights.

Each fixed band of positive length in $(0,1)$ has positive limiting mass and endpoints of mass zero. It follows that the conditional finite-scale band laws exist for all sufficiently large $X$ and converge to the corresponding conditioned arcsine laws. In particular their moment matrices and last-row constants converge. The sharp radius formula also holds in the joint limit $X\to\infty,\ \eta\downarrow0$ with $m$ and the bands fixed, using the limiting last-row constant on the right. The uniform determinant bounds and the uniform $O(h^2)$ difference between the two band matrices give the upper bound along any joint sequence. For the lower bound use the single polynomial $B$ fitted to the limiting band matrix, with the same fixed slack. Its finite-scale band integrals converge, and the denominator correction is uniform, so all inequalities remain valid for sufficiently large $X$ and small $h$ independently. The same physical-root construction then gives the joint lower bound.

For a fixed library of $D$ bands of positive length and caps satisfying $\alpha\ge(1-\beta)q$, the randomized upper bound also holds in this joint limit with the maximum of the limiting coefficients over the $m$-band sublibraries. Each of the finitely many sublibraries satisfies the joint radius formula. The midpoint lower bound is uniform in the spectral scale.

For a single randomized query with $\theta\ge(m-1)/D$, the sharp one-query formula also holds in this joint limit with $L(W)$ evaluated in the conditioned arcsine laws. For a rectangular set $S$, the upper bound follows from the square-band joint limits and the minimum over $W$. For the lower bound choose a maximizing vector for the limiting rectangular problem, keep fixed slack in its constraints, and use the same real-root perturbation. Convergence of all its band moments preserves the slack for large $X$. The finite set of joint radius limits and the uniform sphere lower bound for $p\notin\mathcal P_\theta$ give the joint limit of the optimized separation. If $\theta<(m-1)/D$, the sphere lower bound stays positive uniformly over all $X$ for which the band laws exist.

The global $s$-query threshold also holds for libraries drawn from the finite zeta spectra in the joint limit $X\to\infty$, $\eta\downarrow0$. For the upper side use fixed bands of positive length tending toward the alternating nodes. Each such library exists for all sufficiently large $X$, and the joint square-band radius limit gives its upper coefficient. The coefficients tend to $K_m$ before the factor $2^{1/N}$ as the limiting arcsine bands narrow. Both lower bounds are uniform over band laws and so apply to libraries chosen using $X$ and $\eta$.

## Scalar spectral readings and reflection symmetry {#ou-native-scalar-band-reflection-bias}

A single scalar band mean equals its paired contrast for every width list exactly when the conditional law of $x=2U-1$ is invariant under $x\mapsto-x$. This equality holds in the limiting zeta law. On every fixed interior band at large finite scale, the scalar mean has a negative correction of order $1/\log X$. After subtracting the known scalar baseline at all widths one, the remaining correction has size comparable to $\lVert\tau\rVert_2^2/\log X$.

Write $F_{X,J}(\tau)$ for the conditional scalar mean of $\phi_R$, and retain $Y_{X,J}(\tau)$ for the paired contrast. Set

$$
W_\tau(x)=\frac{Q_R(x)^{-1}+Q_R(-x)^{-1}}2,\qquad
\Psi_\tau(x)=2^k x^{k-1} W_\tau(x).
$$

The reflection identity $\phi_{R^{-1}}(x)=-\phi_R(-x)$ gives $F_{X,J}(\tau)-Y_{X,J}(\tau)=\mathbf E_{X,J}\Psi_\tau(x)$. The integrand is odd, so a reflection-invariant law gives equality. Conversely, take $\tau=(z,0,\ldots,0)$ for $|z|<\tau_0$. Then $W_\tau(x)=(1-z^2x^2)^{-1}$. Equality for all such $z$ and power-series uniqueness give $\mathbf E[x^{k-1}(x^2)^n]=0$ for every $n\ge0$. Thus the signed difference of the positive and negative pushforwards to $v=x^2$, weighted by $v^{(k-1)/2}$, annihilates every polynomial. Polynomial density on the compact band forces that measure to vanish. The weight has positive minimum on the band, so the conditional law is reflection invariant. The limiting quarter-circle law stays invariant under this reflection when conditioned on an amplitude band.

For the finite scale put $T=\sqrt X$, $y=\gamma/T$, $x(y)=(1-y^2)/(1+y^2)$ and $L=\log(T/(2\pi))$. For a fixed positive-length band $J\subset(0,1)$, the set $I_J=\{y>0:x(y)^2\in J\}$ consists of two compact intervals exchanged by $y\mapsto1/y$. Write $d\lambda=dy/(1+y^2)$ and $Z_J=\int_{I_J}d\lambda$. Inversion preserves $d\lambda$ and reverses the sign of $\log y$. For any $C^1$ function $g$ of $x$, Abel summation gives

$$
\mathbf E_{X,J}g(x)=\frac1{Z_J}\int_{I_J}g(x(y))\,d\lambda(y)
 +\frac1{LZ_J}\int_{I_J}g(x(y))\log y\,d\lambda(y)
 +O_J\!\left(\frac{\lVert g\rVert_{C^1}}{T}\right).
$$

The Riemann–von Mangoldt formula gives the positive-ordinate count $N_\zeta(t)=\frac{t}{2\pi}(\log(t/(2\pi))-1)+O(\log t)$. On the two scaled intervals the main term yields the weighted sum $\frac{T}{2\pi}\int_{I_J}g(x(y))(L+\log y)\,d\lambda(y)$. The counting remainder contributes $O_J(\lVert g\rVert_{C^1}\log T)$, including endpoint atoms whose multiplicities are $O_J(\log T)$. The common $T^{-2}$ resolvent factor cancels in the conditional mean. For $g=1$ the $\log y$ integral vanishes by inversion, and the remaining normalization gives the formula. [Counting asymptotic for the resolvent law](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale)

Define $c_J(\tau)=Z_J^{-1}\int_{I_J}\Psi_\tau(x(y))\log y\,d\lambda(y)$. Then $F_{X,J}(\tau)-Y_{X,J}(\tau)=c_J(\tau)/L+O(T^{-1})$, uniformly on the parameter cube. The leading coefficient is strictly negative and bounded away from zero there because $x(y)$ and $\log y$ have opposite signs, are bounded away from zero in magnitude on $I_J$, and $W_\tau$ has a positive uniform lower bound.

After subtracting $F_{X,J}(0)$ the same expansion applied to the odd difference $\Psi_\tau-\Psi_0$ gives

$$
F_{X,J}(\tau)-F_{X,J}(0)-Y_{X,J}(\tau)
=\frac{c_J(\tau)-c_J(0)}{L}
 +O\!\left(\frac{\lVert\tau\rVert_2^2}{T}\right).
$$

Smoothness and $W_{-\tau}=W_\tau$ bound $\lVert W_\tau-1\rVert_{C^1}$ by $O(\lVert\tau\rVert_2^2)$. The arithmetic–geometric mean inequality gives
$W_\tau(x)\ge\prod_j(1-\tau_j^2x^2)^{-1/2}\ge1+\tfrac12x^2\lVert\tau\rVert_2^2$.
Integrating against the signed factor $x^{k-1}\log y$ bounds $c_J(0)-c_J(\tau)$ above and below by positive multiples of $\lVert\tau\rVert_2^2$. Because $L/T\to0$, the negative sign and quadratic size of the calibrated correction are uniform for all nonzero $\tau$, including reciprocal lists with zero paired contrast.

For any fixed finite library let $b_X$ bound the maximum absolute calibrated correction, so $b_X=O(1/\log X)$. At each input the scalar reply box at error $\eta$ contains the paired reply box at $\eta-b_X$ for $\eta>b_X$, and is contained in the paired box at $\eta+b_X$. These inclusions follow by translating the prechosen per-band errors by the input's correction vector, so they also hold for adaptive histories. With the same budget of band replies and error caps, the optimal scalar separation is between the two paired separations. Thus any sharp joint asymptotic on the fixed library transfers when $\eta\log X\to\infty$. The scalar observation uses one evaluation per band and its exact known baseline. The paired observation uses the half-difference of two evaluations.

## Testing reflection symmetry on finite support {#ou-native-finite-reflection-certificate}

Suppose the amplitude $v=x^2$ in one band has $d\ge1$ known distinct values $v_i\in(0,1)$ with known masses $a_i>0$ summing to one. The question is whether the conditional law of $x$ in the band is reflection symmetric. The sign split is unknown. All scalar means in this test, including the value at the all-unit-width setting, are obtained by querying under the same reply rules. Deterministic testing with exact replies requires exactly $d$ queries in the one-pair calibration family below, and randomization allows one query with zero error for each input fixed in advance. In the noise range specified below, $d$ alternating nodes suffice at every separation strictly above a sharp threshold. The threshold holds for arbitrarily many randomized adaptive queries.

Write $b_i=\Pr(x=\sqrt{v_i})-\Pr(x=-\sqrt{v_i})$. The masses on the two sides are $(a_i\pm b_i)/2$, so the physical parameters are exactly $|b_i|\le a_i$, and reflection symmetry is $b=0$. Take a reciprocal calibration list $\tau=(z,-z,0,\ldots,0)$ with $t=z^2\in I=[0,\tau_0^2]$. Then $Q_R(x)=1-tv$, the paired contrast is identically zero, and the scalar reading is

$$
F_b(t)=\sum_{i=1}^d\frac{c_i b_i}{1-v_i t},\qquad
c_i=2^k v_i^{(k-1)/2}.
$$

Set $D(t)=\prod_i(1-v_i t)$, $P(t)=D(t)F_b(t)$ and $\omega_i=1/v_i>\tau_0^2$. Then $\deg P\le d-1$ and

$$
P(\omega_i)=c_i b_i\prod_{\ell\ne i}(1-v_\ell/v_i).
$$

The products are nonzero, and evaluation at the $d$ distinct $\omega_i$ gives interpolation coordinates for polynomials of degree at most $d-1$. Thus $b\mapsto P$ is a linear isomorphism.

**Exact replies.** Query $d$ distinct points. If all readings vanish, $P=0$. A deterministic test using fewer queries follows a null history of zero replies that imposes fewer than $d$ homogeneous linear constraints. Take a nonzero solution and scale it into the physical box. This input produces the same queries and stopping history. For a single randomized query, reject at a nonzero reply. Under an atomless sampling law every nonzero $P$ has a finite zero set, which the query hits with probability zero. If $d\ge2$ and the sampling law has an atom at $t_*$, a physical input with $P$ a nonzero multiple of $t-t_*$ produces a zero there, so accepting the null almost surely forces a positive error probability on that input. When $d=1$, a nonzero $P$ is constant and any one point suffices.

**Bounded errors.** Each input has reply function $F_b(t)+e(t)$ with a measurable error function $|e(t)|\le\eta$ fixed before the random seed is drawn. Take the alternative to be $\|b\|_\infty\ge\delta$, with false rejection and false acceptance caps whose sum is less than one. Normalize a degree-$d-1$ monic minimizer of $\|P/D\|_{\infty,I}$ by dividing it by its norm. The resulting polynomial $H$ satisfies $\|H/D\|_{\infty,I}=1$ and $H(\omega_i)>0$ as shown below. Define

$$
K_i=\frac{H(\omega_i)}
 {c_i\left|\prod_{\ell\ne i}(1-v_\ell/v_i)\right|},\qquad
C_{\rm ref}=\max_i K_i .
$$

For $0\le\eta\le\min_i a_i/(2K_i)$, with at least $d$ queries available, a positive separation $\delta$ is feasible exactly when $\delta>2\eta C_{\rm ref}$.

A monic minimizer exists because $1/D$ is continuous and positive and bounded closed sets in this finite-dimensional norm are compact. Its normalization has $d$ alternating nodes $t_1<\cdots<t_d$. Indeed, if the signs on the extremal set $\{t\in I:|H(t)|=D(t)\}$ had fewer than $d$ alternating blocks, choose one root in each gap between successive blocks. The two sets of opposite-sign extrema are disjoint compact sets, so these gaps exist. The resulting polynomial has degree at most $d-2$ and can be signed to agree with $H$ at all extrema. Subtracting a sufficiently small positive multiple reduces the absolute value near the extrema. The remaining compact set has a strict margin below the maximum, so this reduces the norm while preserving the leading coefficient, a contradiction. The $d-1$ sign changes between nodes account for every root, and the leading coefficient is positive. Thus $H(t_j)=(-1)^{d-j}D(t_j)$ and $H(\omega_i)>0$. For $d=1$, $H$ is a positive constant and one node attaining its weighted norm suffices.

For any $w>\tau_0^2$, the $j$th Lagrange basis value $L_j(w)$ for these nodes has sign $(-1)^{d-j}$. If $|P(t_j)|\le2\eta D(t_j)$ at each node, interpolation gives

$$
|P(w)|\le 2\eta\sum_j |L_j(w)|D(t_j)=2\eta H(w).
$$

Evaluation at the $\omega_i$ yields $\|b\|_\infty\le2\eta C_{\rm ref}$. Query the $d$ nodes and reject if any reply has magnitude greater than $\eta$. The null always passes. If $\delta>2\eta C_{\rm ref}$, an alternative has a true reading of magnitude greater than $2\eta$ at some node and is rejected under every allowed error.

Conversely, take $P=2\eta H$. The corresponding input satisfies $|b_i|=2\eta K_i\le a_i$ and $\|b\|_\infty=2\eta C_{\rm ref}$. For $\eta>0$ and $0<\delta\le2\eta C_{\rm ref}$ it lies in the alternative. On all of $I$, $|F_b|\le2\eta$, so the fixed reply function $F_b/2$ is legal at both this input and the null. For every random seed the two inputs generate identical adaptive histories, making the sum of the two error probabilities one. The closed alternative therefore makes the infimum infeasible at equality for positive noise.

## Optimal reflection tests with several reciprocal pairs {#ou-native-equal-pair-reflection}

Keep the known amplitudes and masses, the unknown sign imbalances, and the raw scalar reply model of the preceding test. Order the amplitudes as $0<v_1<\cdots<v_d<1$ and set $T=\tau_0^2$. Allow $1\le p\le m$ reciprocal pairs in a calibration. Write $t_j$ for the squared Cayley parameter of pair $j$, and fill the remaining slots with zeros. The query is $\mathbf t\in[0,T]^p$, and its true scalar mean is

$$
F_{b,p}(\mathbf t)=\sum_{i=1}^d c_i b_i\prod_{j=1}^p(1-v_i t_j)^{-1},
\qquad G_{b,p}(t)=F_{b,p}(t,\ldots,t).
$$

For bounded error in the range below, $d$ fixed queries with equal pairs suffice at every separation strictly above the sharp threshold for the full query cube. Allowing more pairs strictly lowers the threshold coefficient. If $d$ distinct amplitudes approach the same interior value at scale $\varepsilon$, the coefficient grows at order $\varepsilon^{-(d-1)}$ with the limit given below.

**Reduction to equal pairs.** For positive $A_j$, integrate $\exp(-\sum_j A_j u_j)$ over the positive orthant. The integral equals $\prod_j A_j^{-1}$. Set $r=\sum_j u_j$ and $\lambda_j=u_j/r$. The Jacobian $r^{p-1}$ and integration over $r$ give $(p-1)!(\sum_j\lambda_j A_j)^{-p}$. The remaining integration is over the simplex in $\lambda_1,\ldots,\lambda_{p-1}$, with uniform probability density $(p-1)!$. For $p=1$ the simplex consists of one point. Applying this identity with $A_j=1-v_i t_j$ and summing over $i$ gives

$$
F_{b,p}(\mathbf t)=\mathbb E_\lambda G_{b,p}\!\left(\sum_j\lambda_j t_j\right),
\qquad
\|F_{b,p}\|_{\infty,[0,T]^p}=\|G_{b,p}\|_{\infty,[0,T]} .
$$

The mixture gives the upper bound on the full cube, and diagonal queries give equality.

**Sharp threshold.** Put $f_i(t)=c_i(1-v_i t)^{-p}$. Every square minor of the evaluation matrix at distinct increasing nodes and increasing amplitude indices is positive. To see this, truncate the positive power series of the kernel. Cauchy–Binet expresses each minor as a sum of products of generalized Vandermonde determinants, with positive coefficient and column factors. For positive increasing arguments each such determinant is nonzero by Descartes' rule of signs, since a nonzero combination of $r$ ordered monomials has at most $r-1$ positive zeros. Its sign is constant on the connected domain. As the arguments coalesce at a positive point, the Taylor expansion gives the sign of the monomial Wronskian, whose sign is positive by the Vandermonde product of the exponents. Continuity gives nonnegativity if the first node is zero. The term with exponents $0,\ldots,r-1$ has two positive ordinary Vandermonde determinants, including at a zero node. Passing to the limit of the truncations proves strict positivity.

Minimize $\|G_{b,p}\|_\infty$ under $b_d=1$ and normalize the minimizing vector to a vector $b^*$ with response $H=G_{b^*,p}$ of norm one. Evaluation at $d$ distinct nodes is invertible, so the response norm is equivalent to the coefficient norm and the positive minimum exists. The response $H$ has $d$ alternating extrema. Indeed, if its extremal set had $r<d$ successive sign blocks, choose one point in each gap between blocks. Evaluate $f_1,\ldots,f_r$ at those $r-1$ points and at the variable $t$, and take the determinant. The positive minors show that this function changes sign exactly at the chosen points. Choose its overall sign to agree with $H$ at all extrema. Subtracting a sufficiently small positive multiple strictly reduces the norm by the extremal-set argument above and preserves the last coefficient. This contradicts minimality.

Write the alternating nodes as $t_1<\cdots<t_d$ and put $A_{ji}=f_i(t_j)$. The cofactor formula gives $\operatorname{sgn}(A^{-1})_{ij}=(-1)^{i+j}$, with empty cofactor equal to one. Since $b_d^*>0$, the alternating values are $H(t_j)=(-1)^{d-j}$. It follows that

$$
K_{p,i}:=\max_{\|G_{b,p}\|_\infty\le1}|b_i|
       = |b_i^*|=\sum_j |(A^{-1})_{ij}|,\qquad
C_p=\max_i K_{p,i}.
$$

The row sums bound each coefficient of any response bounded by one at the nodes, and $H$ attains every bound simultaneously. For $0\le\eta\le\min_i a_i/(2K_{p,i})$, the closed alternative $\|b\|_\infty\ge\delta$ at positive separation is testable exactly when $\delta>2\eta C_p$ if at least $d$ queries are available and the two error caps sum to less than one. Query the $d$ diagonal nodes and reject on a reply of magnitude greater than $\eta$. The row sums give the upper bound. For $\eta>0$, the physical vector $2\eta b^*$ gives a response on the full cube bounded by $2\eta$ in magnitude. Its midpoint with the null is a legal fixed reply function under either input. This proves the lower bound, including the boundary, for arbitrary randomized adaptive queries on the full cube. With exact replies and all nonzero physical inputs as alternatives, the rank argument on the zero history still requires $d$ deterministic queries. One atomless diagonal query suffices for each fixed input because a nonzero diagonal response is a nonzero rational function and has finitely many zeros.

**Strict gain from more pairs.** For $1\le p<q\le m$, use the normalized $q$-pair extremizer and apply the simplex identity with $p$ coordinates equal to $t$ and the rest zero. Its $p$-pair diagonal mean is the average of its $q$-pair diagonal mean at $\lambda t$, where the sum $\lambda$ of the first $p$ simplex coordinates has positive mass in every open subinterval of $(0,1)$. The $q$-pair response is nonconstant because a nonzero coefficient supplies an uncancelled pole at its distinct $1/v_i$. Thus at every $t>0$ this average has magnitude strictly less than one. There is a positive $p$-pair alternating node when $d\ge2$. When $d=1$ the positive increasing kernel attains its maximum at $T$. Every entry of the inverse at the $p$-pair nodes has nonzero magnitude, so the coefficient bound is strict in every row for the $q$-pair extremizer. Hence $K_{q,i}<K_{p,i}$ for every $i$ and $C_q<C_p$.

**Coalescing amplitudes.** Let $v_i=v_*+\varepsilon\xi_i$ for fixed increasing $\xi_i$ and fixed $v_*\in(0,1)$. Let $c_i\to c_i^0>0$ as $\varepsilon\downarrow0$. Put $h(t)=t/(1-v_*t)$, $W(t)=(1-v_*t)^{-p}$, and let $L_p$ be the maximum absolute coefficient of the term of degree $d-1$ among polynomials $Q$ of degree at most $d-1$ with $\|W Q(h)\|_{\infty,[0,T]}\le1$. Then

$$
\lim_{\varepsilon\downarrow0}\varepsilon^{d-1}K_{p,i}
=\frac{L_p}{c_i^0\binom{p+d-2}{d-1}
              \left|\prod_{j\ne i}(\xi_i-\xi_j)\right|}.
$$

For the proof set $B_r=\binom{p+r-1}{r}$ and $V_{ri}=\xi_i^r$ for $0\le r<d$. Use coordinates $z_r=\varepsilon^r B_r\sum_i V_{ri}c_i b_i$. The inverse Vandermonde gives $\|b\|_\infty=O(\varepsilon^{-(d-1)}\|z\|_\infty)$. The first $d$ terms of the power series for $(1-\varepsilon\xi_i h)^{-p}$ have a uniform remainder $O(\varepsilon^d)$ on $[0,T]$, since $h$ is bounded. Multiplying by $Wc_i b_i$ and summing gives $G_{b,p}=W\sum_r z_r h^r+O(\varepsilon\|z\|_\infty)$ in sup norm. The norm $N(z)=\|W\sum_r z_r h^r\|_\infty$ is equivalent to the coefficient norm because $h$ is strictly increasing. Thus the exact response unit ball in $z$ is between dilations of the $N$-unit ball with factors tending to one.

On those bounded balls, $\varepsilon^{d-1}b_i$ converges uniformly to $(V^{-1})_{i,d-1}z_{d-1}/(c_i^0 B_{d-1})$. The factor $(V^{-1})_{i,d-1}$ is the leading coefficient of the Lagrange polynomial at $\xi_i$, namely $\prod_{j\ne i}(\xi_i-\xi_j)^{-1}$. Taking the supremum on the converging balls proves the formula, with the empty product for $d=1$. Taking the maximum over $i$ gives the limit for $\varepsilon^{d-1}C_p$. For fixed positive masses, the noise cap of the sharp formula is of order $\varepsilon^{d-1}$.

## Logarithmic stability on continuous amplitude bands {#ou-native-continuous-reflection-stability}

Let $J=[A,B]\subset(0,1)$ be a fixed band of positive length and $\nu$ the known radial law on $J$. The unknown sign split assigns $(1\pm g)d\nu/2$ to the two signs, where $|g|\le1$. Use $c(v)=2^k v^{(k-1)/2}$ and write $\sigma=cg\,d\nu$. Reflection symmetry is $\sigma=0$. Measure separation by
$$
\|\sigma\|_{\rm BL}
=\sup_{\|f\|_\infty\le1,\ \operatorname{Lip}(f)\le1}
  \left|\int_J f\,d\sigma\right|.
$$
The norm of $g\,d\nu$ is comparable because $c$ and $1/c$ are bounded Lipschitz functions on $J$.

For a fixed $1\le p\le m$, a query with reciprocal pairs $\mathbf t\in[0,T]^p$ has true mean $F_\sigma(\mathbf t)=\int_J\prod_j(1-vt_j)^{-1}\,d\sigma(v)$. The error is fixed before randomization and has magnitude at most $\eta$. Put $G_\sigma(t)=F_\sigma(t,\ldots,t)$. The simplex identity above passes through this bounded integral, so the full-cube and diagonal sup norms agree.

For sufficiently small positive $\eta$, $O(\log(1/\eta))$ fixed diagonal queries test all alternatives separated in bounded Lipschitz norm by more than $C/\log(1/\eta)$, with zero errors. If $\nu$ dominates a positive multiple of Lebesgue measure on an interval, the order $1/\log(1/\eta)$ is sharp even with unrestricted randomized adaptive queries. In that case a fixed positive separation in total variation remains untestable at every positive noise level for error caps summing to less than one.

**Upper bound.** Set $s=\|G_\sigma\|_{\infty,[0,T]}$. On every fixed disk $|z|\le R$ with $T<R<1/B$, the analytic continuation is uniformly bounded by a constant $M$, since $\|\sigma\|_{\rm TV}\le\max_J c$. For $0<r<T/4$, the two-constants theorem on this disk slit along $[T/2,3T/4]$ gives $\sup_{|z|=r}|G_\sigma(z)|\le M^{1-\theta}s^\theta$. Here $\theta>0$ is the minimum harmonic measure of the slit on the smaller circle. It is positive by the strong maximum principle and compactness. The analytic identity theorem covers $s=0$. The Taylor coefficient of order $n$ is $\binom{p+n-1}{n}\int v^n\,d\sigma(v)$, so Cauchy's formula gives $|\int v^n\,d\sigma(v)|\le M^{1-\theta}s^\theta r^{-n}$.

For each test function $f$ in the norm, Jackson approximation on $J$ gives a polynomial $Q_n$ of degree at most $n$ with uniform error $O_J(1/n)$ and bounded sup norm. Its Chebyshev coefficients after rescaling $J$ to $[-1,1]$ are bounded by twice its sup norm. The three-term recurrence for the affine-transformed Chebyshev polynomials bounds the sum of absolute monomial coefficients by $C_0^n$, with a fixed $C_0>1$ after enlarging it to absorb the sum over degrees. Therefore
$$
\|\sigma\|_{\rm BL}\le C_J\big(n^{-1}+C_1^n s^\theta\big).
$$
Taking $n$ to be a sufficiently small positive multiple of $\log(1/s)$, rounded down, gives the upper modulus as $s\downarrow0$.

To obtain that modulus from noisy queries, take a degree-$n$ Taylor polynomial of $G_\sigma$ at zero. Its uniform error on $[0,T]$ is at most $M(T/R)^{n+1}/(1-T/R)$, hence at most $\eta$ for some $n=O(\log(1/\eta))$. Query at the affine images of $\cos(j\pi/N)$ for $0\le j\le N$, with $N=\lceil\pi n\rceil$. A degree-$n$ polynomial composed with the affine image of $\cos\phi$ is trigonometric of degree at most $n$. Bernstein's derivative inequality and the nearest grid point give a sup norm at most twice the maximum at the nodes, since $n\pi/(2N)\le 1/2$. Reject if any reply has magnitude greater than $\eta$. At acceptance the true node values are bounded by $2\eta$, the Taylor polynomial at the nodes by $3\eta$, and the true full response by $7\eta$. The upper modulus bounds the separation of every accepted input, and the null always passes.

**Lower bound.** Suppose $\nu$ dominates Lebesgue measure times a positive constant on $[a,b]\subset J$, with midpoint $a_*$ and half-length $\ell_*>0$. Set $\phi(v)=\arccos((v-a_*)/\ell_*)$ on $[a,b]$. For a sufficiently small fixed $h_0>0$, the signed measure $d\sigma_n=h_0\sin(n\phi(v))\,dv$ there, extended by zero, is physical because $h_0\,dv\le c\,d\nu$ on that interval. Write $\sigma_n=cg_n\,d\nu$. In the angle variable its density is $h_0\ell_*\sin(n\phi)\sin\phi$. This is proportional to $\cos((n-1)\phi)-\cos((n+1)\phi)$, so all moments below degree $n-1$ vanish. The tail of the kernel series in $v$ then gives $\|G_{\sigma_n}\|_\infty=O(q^n)$ for any fixed $BT<q<1$, which absorbs the polynomial growth of the binomial coefficients.

The cumulative signed mass at $a_*+\ell_*\cos\phi$ for $n\ge2$ is
$$
S_n=\frac{h_0\ell_*}{2}
\left(-\frac{\sin((n-1)\phi)}{n-1}+\frac{\sin((n+1)\phi)}{n+1}\right)
=\frac{h_0\ell_*}{n}\cos(n\phi)\sin\phi+O(n^{-2}).
$$
The total signed mass is zero. Integration by parts gives $\|\sigma_n\|_{\rm BL}=\int_J|S_n(v)|\,dv$, with equality given by a function with derivative $-\operatorname{sgn}S_n$ and value zero at $A$. Its magnitude is at most $B-A<1$. On the middle half of the angle interval, $\sin\phi$ is bounded below and the full periods of $|\cos(n\phi)|$ give a uniform positive integral for large $n$. Thus the norm is bounded below by a positive multiple of $n^{-1}$. The integral of $|\sin(n\phi)|\sin\phi$ gives a uniform positive lower bound on the total variation. Choose $n=O(\log(1/\eta))$ large enough that the response on the full cube has magnitude at most $2\eta$. The midpoint reply with zero is allowed at both inputs, so every randomized adaptive strategy has identical transcript laws at the two inputs. The sum of its error probabilities on this pair is one. This proves the claimed lower bounds, using sufficiently large $n$ at any positive noise for the total variation conclusion.

**Transfer to the finite $\zeta$ radial law.** The limiting conditional law on $J$ has density proportional to $1/\sqrt{v(1-v)}$ and satisfies the lower-bound hypothesis. For another known radial law $\nu_X$ on $J$, put $D_X=W_1(\nu_X,\nu)$ and take a coupling $(V_X,V)$ at that distance. Push a hard sign assignment forward by $g_X(V_X)=\mathbf E[g_n(V)\mid V_X]$, which has magnitude at most one. For a bounded Lipschitz test $f$, the change of its signed pairing is
$$
\left|\mathbf E\!\left[g_n(V)\big(c(V_X)f(V_X)-c(V)f(V)\big)\right]\right|
\le \operatorname{Lip}(cf)D_X .
$$
This is $O(D_X)$ uniformly over the BL tests and over the full family of reciprocal query kernels. Choose the witness with continuum response at most $\eta$. If $\eta\ge C D_X$ for a sufficiently large fixed $C$, the finite response is at most $2\eta$ and the loss in BL separation is $O(\eta)$. The midpoint proof then supplies the same logarithmic lower order.

For the finite resolvent law of the positive $\zeta$ ordinates, $D_X=O_J(X^{-1/2})$. In the Abel summation calculation for the scalar bias, use the radial test $f(x(y)^2)$ on the two intervals $I_J$. The product with $(1+y^2)^{-1}$ is Lipschitz on each interval, with variation bounded by a constant times $\|f\|_\infty+\operatorname{Lip}(f)$. The counting remainder is therefore $O_J((\|f\|_\infty+\operatorname{Lip}f)\log\sqrt X)$ in the weighted sum with its common resolvent factor cancelled, including endpoint atoms. The $\log y$ main-term correction vanishes by inversion for every such radial test and for the normalizing function $1$. The normalization has order $\sqrt X\log\sqrt X$. Subtracting $f(A)$ from each Lipschitz test bounds its supremum, and the dual formula for $W_1$ gives the rate. The actual finite radial law thus has the sharp logarithmic testing order when $\eta\downarrow0$ with $\eta\ge C_J X^{-1/2}$. The frozen classical RH [@thm-ou-ch03-imported-rh] supplies the real ordinate model. The unknown inputs for this test are the sign splits of the known radial law.

## Exact moment cancellation on the finite zeta spectrum {#ou-native-finite-spectrum-reflection-moments}

For the same fixed band and sign-split model, the sharp bounded Lipschitz separation has order $1/\log(1/\eta)$ throughout the wider range
$$
\log(1/\eta)\le c_J\sqrt X\,\log\log X
$$
for sufficiently large $X$ and sufficiently small positive $\eta$. The constant $c_J>0$ can be taken sufficiently small with the band and query parameters fixed. The upper bound holds for every radial law by the preceding diagonal sampling argument. For the lower bound, we construct a sign split whose low moments vanish exactly on the known finite radial law.

Let $n\ge1$ and put $\ell=(B-A)/(8n)$. Suppose the positive measure $\mu=c\,d\nu$ gives every subinterval of length $\ell$ mass at least $c_1/n$. On the successive odd intervals of the partition of $J$ into $8n$ equal intervals, set $f_n$ equal to alternating values $\ell/4$ and $-\ell/4$. Interpolate across the gaps and extend the last value across the final gap. This is an admissible bounded Lipschitz test. Group the $4n$ plateaus into $2n$ successive pairs. If a nonzero polynomial $P$ of degree at most $n-1$ takes the correct strict sign somewhere on both plateaus of a pair, it has a root between those points. The pairs have disjoint spans, so at least $n+1$ pairs have a whole plateau on which $|f_n-P|\ge\ell/4$. The zero polynomial satisfies the same conclusion. Thus for every such $P$,
$$
\int_J |f_n-P|\,d\mu\ge(n+1)(\ell/4)(c_1/n)\ge c_2/n .
$$

The polynomial subspace is closed in real $L^1(\mu)$ because it has finite dimension. Apply Hahn–Banach to the coset of $f_n$ in the quotient by that subspace. By $L^1$–$L^\infty$ duality for the finite measure $\mu$, the resulting norm-one functional is integration against a real $g_n$ with $|g_n|\le1$. It annihilates moments of degrees $0,\ldots,n-1$ and gives $\int f_n g_n\,d\mu$ equal to the quotient norm. Hence the physical sign split $\sigma_n=g_n\,d\mu$ has bounded Lipschitz norm at least $c_2/n$. Uniformly over the radial law, its diagonal response is bounded by $C_2 q^n$ for fixed $BT<q<1$. Indeed, from degree $n$ onward the kernel series is bounded by $q^n\sum_{j\ge0}\binom{p+j-1}{j}(BT/q)^j$, multiplied by $\max_J c$. The simplex identity gives the full-cube bound. Take $n=\lceil\log(C_2/(2\eta))/|\log q|\rceil$ for small $\eta$. The common midpoint reply gives the desired lower bound whenever the interval mass hypothesis holds at this $n$.

For the finite $\zeta$ radial law, write $T_X=\sqrt X$. The inverse of the radial map on the branch $0<y<1$ is $y(v)=\sqrt{(1-\sqrt v)/(1+\sqrt v)}$, with its absolute derivative bounded above and below on $J$. The middle half of a radial interval of length $\ell$ therefore has an inverse image of ordinate length comparable to $T_X\ell$. On the resulting compact scaled range the Riemann–von Mangoldt main term has derivative comparable to $\log T_X$. The frozen classical RH [@thm-ou-ch03-imported-rh] supplies the hypothesis for Carneiro, Chandee and Milinovich's bound $|S(t)|=O(\log t/\log\log t)$, which bounds both one-sided counting errors at an endpoint. Once the ordinate interval has length at least a sufficiently large multiple of $1/\log\log T_X$, the difference of main counts dominates the two endpoint errors. The open interval then contains at least a constant times $T_X\ell\log T_X$ zeros counted with multiplicity. [Counting estimate, Theorem 2](https://arxiv.org/abs/1309.1526)

With the common resolvent prefactor removed, each ordinate on this branch has weight bounded below, and the total weight on the two fixed branch intervals is $O_J(T_X\log T_X)$. Thus each such radial interval has conditional mass at least a constant times $\ell$. Multiplying by $\min_J c$ gives the required $\mu$ mass. The ordinate length requirement holds for $n\le c_3 T_X\log\log T_X$ with $c_3>0$ sufficiently small. The chosen $n$ is in that range under the displayed noise condition, by reducing $c_J$ and increasing the lower bound on $X$ to absorb the rounding. This proves the sharp order in the stated joint range. Using the classical $O(\log t)$ counting remainder in the same argument gives the range $\log(1/\eta)\le c_J\sqrt X$.

## Deterministic query budgets and noise {#ou-native-deterministic-reflection-query-budget}

Allow at most $Q\ge1$ queries at arbitrary points in the reciprocal query cube. In the sign-split model above, suppose the radial law dominates a positive multiple of Lebesgue measure on a subinterval. For sufficiently small positive noise $\eta$, the optimal bounded Lipschitz separation for deterministic testing with zero errors is
$$
\asymp \max\left\{\frac1Q,\frac1{\log(1/\eta)}\right\}.
$$
For the finite $\zeta$ radial law, the same estimate is uniform in the preceding range $\log(1/\eta)\le c_J\sqrt X\log\log X$.

The upper bound uses the diagonal grid. For large enough $Q$, set $N=Q-1$ and $n=\lfloor N/\pi\rfloor$. At acceptance under the reply threshold $\eta$, the true node values have magnitude at most $2\eta$. With Taylor error bound $E_n=M(T/R)^{n+1}/(1-T/R)$ the polynomial values at the nodes have magnitude at most $2\eta+E_n$. The factor-two grid estimate gives $\|G_\sigma\|_\infty\le4\eta+3E_n$. The logarithmic modulus yields the stated upper bound. For the finitely many smaller values of $Q$, the a priori bound $\max_J c$ on the separation suffices after increasing the upper constant.

For the budget lower bound, follow a deterministic strategy's all-zero history at the null until it stops. Its $q\le Q$ query kernels are $K_j(v)=\prod_{\ell=1}^p(1-vt_{j\ell})^{-1}$. Multiplication by the positive common denominator $D(v)=\prod_{j,\ell}(1-vt_{j\ell})$ turns every linear combination of the kernels into a polynomial of degree at most $pQ$. With $n=pQ+1$, use the earlier alternating plateau test function on a subinterval with the required mass bound. The root argument uses only signs, so its distance in real $L^1(c\,d\nu)$ from the span of the kernels is at least $c_4/n$ for a positive constant $c_4$. The same norming functional on the quotient gives a physical signed measure with separation at least $c_4/n$ and zero true replies at every point of the all-zero history. Exact replies are admissible at every allowed noise bound, so the test reaches the same decision.

The density lower bound gives the required interval masses for every $n$. For the finite radial law the construction applies whenever $pQ+1\le\kappa\sqrt X\log\log X$ with a sufficiently small fixed $\kappa>0$, including at $\eta=0$. In the remaining budget range $Q\gtrsim\sqrt X\log\log X$, the preceding $1/\log(1/\eta)$ lower bound also controls $1/Q$ throughout the stated positive-noise joint range. Together the two lower bounds give the claimed order. The noise lower bound also applies to randomized adaptive tests. The query-budget lower bound uses the deterministic all-zero history.

## Randomized queries and zero false acceptance {#ou-native-randomized-reflection-query-budget}

Fix false-acceptance and false-rejection caps $\alpha,\beta\ge0$ with $\alpha+\beta<1$. Let $\eta>0$ be sufficiently small. In the preceding density and finite $\zeta$ regimes, if $\alpha>0$, one randomized diagonal query gives the sharp separation order $1/\log(1/\eta)$. If $\alpha=0$, the sharp order with at most $Q\ge1$ randomized queries is $\max\{Q^{-1},1/\log(1/\eta)\}$, the same as for deterministic tests.

For $\alpha>0$, put $\theta=\alpha/(1-\beta)$ and $A_\theta=6e/\theta$. Choose $T<R<1/B$ and fix $0<L\le T$ with $R/L>A_\theta^2$. Query uniformly on the diagonal over $[0,L]$. Accept with probability $1-\beta$ on a reply of magnitude at most $\eta$, and reject otherwise. At the null this gives false rejection $\beta$. For an alternative, define $E=\{t\in[0,L]: |G_\sigma(t)|\le2\eta\}$. Only a point in $E$ can give acceptance. If $|E|\ge\theta L$, select $n+1$ points of $E$ as the first locations where accumulated Lebesgue measure in $E$ reaches $j|E|/(n+2)$, for $1\le j\le n+1$. The set is closed, and the accumulated measure is $1$-Lipschitz, so consecutive nodes are separated by at least $\theta L/(n+2)$.

For $n=\lceil\log(C/\eta)/\log(R/L)\rceil$, with a fixed sufficiently large $C$, the Taylor polynomial of degree $n$ has error at most $\eta$ on $[0,L]$. Its node values have magnitude at most $3\eta$. In each Lagrange basis polynomial, the numerator factors have magnitude at most $L$. The denominator factors are bounded below by integer multiples of the node spacing. Summing the resulting bounds over nodes gives
$$
\left(\frac{n+2}{\theta}\right)^n\frac{2^n}{n!}\le A_\theta^n .
$$
Consequently $\|G_\sigma\|_{\infty,[0,L]}\le3\eta A_\theta^n+\eta=O(\eta^{1/2})$. The earlier logarithmic modulus with $L$ in place of $T$ gives $\|\sigma\|_{\rm BL}\le C_\theta/\log(1/\eta)$. An alternative beyond this bound has $|E|<\theta L$, so its false acceptance is at most $\alpha$. The full-cube midpoint lower bound gives sharpness.

For $\alpha=0$, follow a randomized strategy on exact zero replies at the null. Some number $0\le q\le Q$ of queries occurs with positive probability among seeds that accept, because total acceptance is at least $1-\beta$. Push the probability restricted to those seeds forward to the ordered $q$-tuples of query points and select a point of its support. At this tuple the rational-span construction gives a physical alternative at separation at least $c_4/(pQ+1)$ with true replies zero at every coordinate, under the same plateau mass condition. At $q=0$ the span is zero and the tuple space is a point. By continuity, on a product neighborhood of the chosen tuple, all those true replies have magnitude at most $\eta$. Fix the alternative's error function to be minus its response at every query point where the response magnitude is at most $\eta$, and zero elsewhere. It is measurable and admissible. The accepting seeds with tuples in this neighborhood have positive probability. Induction through the queries gives the same zero replies and the same accepting decision for them under the alternative. This forces the $1/Q$ budget lower bound for zero false acceptance. In the complementary finite $\zeta$ budget range the midpoint noise lower bound already controls $1/Q$, as in the deterministic result. Its grid also gives the randomized upper bound.

## Optimal calibration for the actual finite zeta sign split {#ou-native-actual-zeta-reflection-calibration}

Fix an interior band $J$ of positive length. Take the alternative to be the actual finite $\zeta$ sign assignment, with the reflection-symmetric null on the same radial law. For sufficiently large $X$, the scalar signal is strongest when every reciprocal pair takes the largest allowed squared Cayley parameter $T$. One query at that setting distinguishes the two hypotheses whenever the signal exceeds twice the noise bound. At or below that signal-to-noise threshold, the two hypotheses share an admissible reply function on the whole query cube.

Let $\rho_X$ be the positive-side radial probability minus the negative-side radial probability of the actual conditional law. Both sides use the same band normalization. Let $\nu$ be the limiting conditional radial law and put $T_X=\sqrt X$, $L_X=\log(T_X/(2\pi))$. Then
$$
\left\|\rho_X+L_X^{-1}\operatorname{artanh}(\sqrt v)\,\nu\right\|_{\rm BL}
=O_J(T_X^{-1}).
$$
In the Abel summation calculation above, take the signed test $f(x(y)^2)\operatorname{sgn}x(y)$. For a bounded Lipschitz $f$ it has bounded variation on each branch, uniformly for the norm's test class. The leading term cancels between the two branches by inversion. On both branches $\operatorname{sgn}x(y)\log y=-\operatorname{artanh}(\sqrt v)$, so the logarithmic term gives the displayed negative density with respect to $\nu$. The conditional normalization and endpoint bounds give the uniform remainder.

Write $F_X(\mathbf t)=\int_J c(v)\prod_j(1-vt_j)^{-1}\,d\rho_X(v)$ for the actual scalar response. The weighted kernel and each of its first query derivatives have uniformly bounded Lipschitz norms in $v$ on the compact domain. They are also strictly positive there, with positive uniform minima because $J\subset(0,1)$. Applying the expansion to each gives $F_X<0$ and $\partial_{t_j}F_X<0$ uniformly for sufficiently large $X$. Thus the unique maximizing point for the absolute response is $(T,\ldots,T)$, and for $p$ pairs
$$
\|F_X\|_\infty
=\frac1{L_X}\int_J
\frac{c(v)\operatorname{artanh}(\sqrt v)}{(1-vT)^p}\,d\nu(v)
+O_J(T_X^{-1}).
$$
If up to $m$ pairs are allowed, embed the smaller cubes by padding with zeros. The maximum uses all $m$ pairs. For error caps summing to less than one, the test is feasible exactly when $2\eta<\|F_X\|_\infty$. At the maximizing query, reject when the reply magnitude exceeds $\eta$. If $2\eta\ge\|F_X\|_\infty$, the midpoint function $F_X/2$ is legal for both the actual assignment and the null at every query point. This blocks even unrestricted randomized adaptive testing, including at equality.

## Stable recovery of consecutive zero gaps {#ou-zeta-gap-wasserstein-tails}

Set $x=X/T^2\in[1,2]$, $D_T=T\log T/(2\pi)$, and $m_\gamma(X)=(X-\gamma^2)/(X+\gamma^2)$. An eligible ordinate satisfies $m_\gamma(X)^2\in J$ for a fixed closed band $J\subset(0,1)$ of positive length. Its angular coordinate is $\theta_\gamma(X)=\arcsin m_\gamma(X)$. Put
$$
 K=\left\{u>0:\left(\frac{1-u^2}{1+u^2}\right)^2\in J\right\},\qquad
 C_J=\int_K\frac{du}{1+u^2}.
$$
The narrow-band contact curve of a homogeneous consecutive-gap law $\mathcal G$ is $L(\eta)=\int_1^2 f(2\eta\sqrt{x})\,dx$, with $f(t)=\int\min(s,t)\,d\mathcal G(s)$. For two such curves write $g=f_1-f_2$, $H(t)=t^2[L_1(t/2)-L_2(t/2)]/2$, and $A(t)=H'(t)/t$. The identity $2g(t)=A(t/\sqrt2)+g(t/\sqrt2)$ and the compact-interval stability estimates follow from the [contact inversion formula](appendix-g-arc-body-reflection-quotient.md#ou-hopf-zeta-gap-law-inversion).

**Global stability for actual gap laws with tails.** Let $\mathcal G_1,\mathcal G_2$ be unit-mean gap laws with second moments at most $M$. Observe their homogeneous contact curves up to $T_0/2$, with uniform difference at most $\delta$. Then
$$
 W_1(\mathcal G_1,\mathcal G_2)
 \le C M^{2/3}\delta^{1/3}+\frac{2M}{T_0}.
$$
Here $C$ is absolute. If the curves are observed on the whole positive axis, the $2M/T_0$ term drops out. The compactly supported examples in the [integrated-tail proof](appendix-g-arc-body-reflection-quotient.md#ou-hopf-zeta-gap-law-inversion) have second moments at most two, since they have mean one and support in $[0,2]$. They already make the global exponent $1/3$ sharp in the moment-bounded class.

Use the notation just defined. Unit means give $g(t)=-\int(s-t)_+\,d(\mathcal G_1-\mathcal G_2)(s)$, so $|g(t)|\le2M/t$ and the tail and variation bounds for $g'$ on arguments of order $r$ are $O(M/r^2)$. For the variation, the signed difference of the two tails has total variation bounded by the sum of the two laws' masses above the left endpoint. Markov's inequality bounds both masses. Thus on $[3r/4,9r/4]$, $A$ is $O(M/r)$, $A'$ has sup norm and total variation $O(M/r^2)$, and $H''=A+tA'$ has sup norm and total variation $O(M/r)$.

Take $U=T_0/\sqrt2$ and a dyadic interval $[r,2r]\subset(0,U]$. For $r\le1$ the unweighted triangle-kernel estimate in the contact inversion proof gives $O(\delta^{1/3}r^{2/3})$ for $\int_r^{2r}|A'|$. For $r>1$, suppose first that $\delta r\le M/64$ and $\delta>0$. For every $t\in[r,2r]$ the forward difference at step $k=\sqrt{\delta r^3/M}\le r/4$ gives
$$
 |A(t)|\le C\bigl(\delta r/k+Mk/r^2\bigr)
       \le C\sqrt{M\delta/r}.
$$
Indeed, the data bound estimates the difference quotient of $H$ divided by $t$, and the bound on $H''$ divided by $t$ estimates its error. The triangle-kernel argument at step $h=(\delta r^4/M)^{1/3}\le r/4$ estimates $H''$ in $L^1([r,2r])$, with data term $O(\delta r^3/h^2)$ and approximation term $O(Mh/r)$. The identity $A'=H''/t-A/t$ then yields
$$
 \int_r^{2r}|A'|\le C\bigl(\delta r^2/h^2+Mh/r^2+\sqrt{M\delta/r}\bigr)
 \le C M^{2/3}\delta^{1/3}r^{-2/3}.
$$
The square-root term is bounded by the final term because $\delta r\le M/64$. If $\delta r>M/64$, integrating the $O(M/r^2)$ bound for $A'$ gives $O(M/r)$, which satisfies the same estimate. All sampled arguments remain in $(0,T_0)$ since $2r+\max(h,k)\le9U/8$. Summation gives $\|A'\|_{L^1(0,U)}\le C M^{2/3}\delta^{1/3}$, using $M\ge1$. The $\delta=0$ case follows by exact inversion on the observed domain. Differentiating the displayed inversion identity controls $\|g'\|_{L^1(0,T_0)}$ by this bound. For the tail of the integral, $\int_{T_0}^\infty\mathcal G_i((t,\infty))\,dt=\int(s-T_0)_+\,d\mathcal G_i\le M/T_0$. Integrating the absolute difference of tails gives $W_1$, as seen from the monotone quantile coupling.

**Why the moment assumption holds for the homogeneous zeta subsequential limits.** Fix a compact scaled ordinate interval $I=[a,b]\subset(0,\infty)$ of positive length. Write $\ell_T=\log T/(2\pi)$, $D_T=T\ell_T$, and order the zero occurrences $\gamma_j$ in $TI$, counting repetitions. Put $h_j=\gamma_j/T$ and $s_j=\ell_T(\gamma_{j+1}-\gamma_j)$ to define the consecutive-gap measure $\nu_T=D_T^{-1}\sum_j\delta_{(h_j,s_j)}$. For $1\le x\le\ell_T$, set $u=x/\ell_T\le1$. A gap of length $d$ supplies $(d-u)_+$ empty interval starts. These sets are disjoint across gaps, up to endpoints. Thus
$$
 \int(s-x)_+\,d\nu_T
 \le T^{-1}\operatorname{meas}\{t\in TI:N(t+u)=N(t)\}
 \ll_I \frac{\log(2+x)}{x^2}.
$$
For the last inequality, the Riemann–von Mangoldt formula on $TI$ gives $N(t+u)-N(t)=x+S(t+u)-S(t)+O_I(u+T^{-1})$ away from the countable endpoints. An empty interval has $|S(t+u)-S(t)|\ge x/2$ for large $T$. Fujii's second-moment estimate at height $bT$ bounds the integral of that squared difference by $O_I(T\log(2+x))$, uniformly for $0<u\le1$. [Goldston, Lee, Schettler and Suriajaya, Proposition 2, equation (5.6)](https://arxiv.org/pdf/2503.15449v4#page=4)

The Riemann–von Mangoldt remainder $S(t)=O(\log t)$ also gives a fixed upper bound on unscaled gaps inside $TI$: the main count in an interval of sufficiently large constant length exceeds the remainder there. Thus $s_j=O_I(\ell_T)$. For $x>\ell_T$ the clipped excess is bounded by its value at $\ell_T$ until it becomes zero at $C_I\ell_T$. For $0\le x\le1$, it is at most $\int s\,d\nu_T\le |I|$ by telescoping the gaps. Integrating the displayed excess bound in $x$ gives a uniform second moment for $\nu_T$, since $s^2=2\int_0^\infty(s-x)_+\,dx$. This gives uniform integrability of first moments as well.

For every continuous $\varphi$ on $I$, $\int\varphi(h)s\,d\nu_T=\sum_j\varphi(h_j)(h_{j+1}-h_j)$ tends to $\int_I\varphi(h)\,dh$. The maximum scaled gap, including the endpoint gaps, tends to zero by the same counting estimate. Uniform integrability passes the identity to every weak subsequential limit $\nu(dh,ds)=dh\,\mathcal G_h(ds)$. It follows that $\mathcal G_h$ has mean one almost everywhere, and its second moment is integrable over $I$. If the limit is homogeneous on $I$, its common gap law $\mathcal G$ therefore has mean one and a bounded second moment. The global Wasserstein stability bound applies to two such homogeneous laws with any common second-moment bound.

## Recovering the joint height and gap law from a fixed starting point {#ou-zeta-prefix-gap-law}

Fix $0<a<b$ with $[\sqrt a,\sqrt b]$ in the interior of the scaled ordinate interval. For a measurable family of gap laws $\mathcal G_h$, let $\mu$ be the law of $(h,s)$ obtained by drawing $x=h^2$ uniformly on $[a,b]$ and then $s$ from $\mathcal G_{\sqrt x}$. The cumulative contact data from the localized scale-window formula are
$$
 P(x,t)=(x-a)L_{a,x}(t)=\int_a^x\int\min(s,2t\sqrt y)\,d\mathcal G_{\sqrt y}(s)\,dy,
 \qquad P(a,t)=0 .
$$
[Localized scale-window formula](appendix-g-arc-body-reflection-quotient.md#ou-hopf-zeta-gap-law-inversion)

For two such laws assume $\int s^2\,d\mu_i\le M$. For $0<U\le\infty$, if $|P_1(x,t)-P_2(x,t)|\le\delta$ for $a\le x\le b$ and $0\le t\le U$, then
$$
 W_1(\mu_1,\mu_2)\le C_{a,b}\left((1+M)^{2/3}\delta^{1/3}+\frac{M}{U}\right)
$$
for the metric $|h-h'|+|s-s'|$. With readings for all $t\ge0$ the term $M/U$ is zero. The exponent $1/3$ is sharp even for conditional gap laws of mean one supported on $[0,2]$, with data on the whole positive axis. The upper bound applies to measurable height dependence. For a consecutive-zero subsequential limit $\nu(dh,ds)=dh\,\mathcal G_h(ds)$, the law $\mu$ is the restriction of $\nu$ to $[\sqrt a,\sqrt b]$ weighted by $2h/(b-a)$, so it has a finite second moment by the preceding estimate.

Write $w(x)=2\sqrt x$ and $u=s/w(x)$. Let $\widetilde\mu_i$ be the law of $(x,u)$ and set $d\lambda=w(x)d(\widetilde\mu_1-\widetilde\mu_2)$. For finite $U>0$, replacing $u$ by $\min(u,U)$ preserves the data on $[0,U]$. The clipped data are constant for $t\ge U$, so the same data error holds on the whole axis for the clipped laws. Coupling each original gap with its clipped value costs at most $\int w(x)(u-U)_+\,d\widetilde\mu_i\le M/(2\sqrt a\,U)$ for each law, since $w(x)(u-U)_+\le s^2/(w(x)U)$. Clipping also decreases the second moment. It suffices to prove the estimate for data on the whole axis.

The signed measure $\lambda$ has height marginal zero. Also $\int(1+u^2)\,d|\lambda|\le C_{a,b}(1+M)$. Let $\varphi(h,s)$ be a $1$-Lipschitz test and put
$$
 \Phi(x,u)=\frac{\varphi(\sqrt x,w(x)u_+)-\varphi(\sqrt x,0)}{w(x)},\qquad u_+=\max(u,0).
$$
Then $\int\varphi\,d(\mu_1-\mu_2)=\int\Phi\,d\lambda$. We have $|\Phi|\le u_+$, Lipschitz constant at most one in $u$, and Lipschitz constant at most $C_{a,b}(1+|u|)$ in $x$. The last bound follows by subtracting the two numerators and using the Lipschitz bounds of $w,1/w,\sqrt x$ on $[a,b]$.

Choose a smooth even cutoff $\theta$ equal to one on $[-1,1]$, vanishing outside $[-2,2]$ and decreasing from one to zero on $[1,2]$. Set $R_j=2^j$, $\beta_0(u)=\theta(u)$ and $\beta_j(u)=\theta(u/R_j)-\theta(2u/R_j)$ for $j\ge1$. The sum of $\beta_j$ is one by telescoping. Let $\psi_j=\beta_j\Phi$. Each has Lipschitz constants $O(1)$ in $u$ and $O_{a,b}(R_j)$ in $x$. For $j\ge1$ its support in $u$ is contained in $[R_j/2,2R_j]$ because $\Phi$ vanishes for $u\le0$. The support for $j=0$ is contained in $[0,2]$.

For $0<e\le1/8$, retain the indices with $R_j\le 1/(8e)$. Convolve each retained $\psi_j$ in $u$ with a smooth probability kernel of radius $r_j=eR_j^2$ obtained by dilating a single fixed kernel. Denote the result by $q_j$. On its enlarged support the approximation error is $O(r_j)$ and it vanishes outside that support. The enlarged supports for $j\ge1$ lie in $[3R_j/8,17R_j/8]$ and have bounded overlap. On each of them $R_j^2\le C(1+u^2)$, including the analogous bound for $j=0$. Every discarded term is supported at $u>1/(16e)$, and their sum has absolute value at most $u$ there by the nonnegative partition. Consequently
$$
 \left|\int\left(\Phi-\sum_j q_j\right)d\lambda\right|
 \le C_{a,b}(1+M)e .
$$

For $u\ge0$, the compactly supported function $q_j(x,\cdot)$ satisfies
$$
 q_j(x,u)-q_j(x,0)=-\int_0^\infty\min(u,t)\,\partial_t^2q_j(x,t)\,dt .
$$
This identity follows by differentiating in $u$ and using the vanishing derivative at infinity. The height marginal cancels the term $q_j(x,0)$. For each $t$, the signed measure $\int\min(u,t)\,d\lambda(x,u)$ in $x$ has cumulative function $F(x,t)=(P_1(x,t)-P_2(x,t))/(b-a)$. Its integral against $\partial_t^2q_j$ is therefore a sum of the endpoint term at $b$ and an integral against $\partial_x\partial_t^2q_j$ by integration by parts. The term at $a$ vanishes since $F(a,t)=0$. The test is Lipschitz in $x$, and the cumulative function is absolutely continuous.

The bounds on $\psi_j$ give $|\partial_t^2q_j|\le C/r_j$ by placing one derivative on $\psi_j$ and one on the kernel. Placing both derivatives on the kernel bounds the Lipschitz constant in $x$ of $\partial_t^2q_j$ by $C_{a,b}R_j/r_j^2$. Both functions vanish outside an interval in $t$ of length $O(R_j)$. Thus
$$
 \left|\int q_j\,d\lambda\right|
 \le C_{a,b}\delta\left(\frac{R_j}{r_j}+\frac{R_j^2}{r_j^2}\right).
$$
Summing the geometric series gives a bound $C_{a,b}\delta e^{-2}$. Kantorovich–Rubinstein duality applies because the laws have finite first moments. Optimizing the sum $(1+M)e+\delta e^{-2}$ with $e=(\delta/(1+M))^{1/3}$ gives the result for $e\le1/8$. For larger $e$ the bound follows by coupling at the same height and using $\int s\,d\mu_i\le\sqrt M$. At $\delta=0$ let $e\downarrow0$.

For sharpness, take the common baseline with each $s$ uniform on $[0,2]$. Its conditional density in $u$ is $\sqrt x\,\mathbf1_{[0,1/\sqrt x]}(u)$. Fix nonzero smooth functions $\zeta,\chi$ with compact supports in $(a,b)$ and $(0,1/\sqrt b)$ respectively. Write $v_n(u)=\chi(u)\cos(nu)$. Perturb the two conditional densities in $u$ by
$$
 \pm c n^{-2}\zeta(x)\sin(nx)\,v_n''(u)
$$
with a positive fixed $c$ sufficiently small. The perturbations are uniformly bounded in absolute value by $C c$, on a set where the baseline is at least $\sqrt a$. Integration by parts shows that their conditional masses and first moments vanish. The two gap laws thus have support in $[0,2]$ and mean one at each height.

The clipped-mean difference in the $u$ coordinate is $-2c n^{-2}\zeta(x)\sin(nx)v_n(t)$, since $\int\min(u,t)v_n''(u)\,du=-v_n(t)$ for every $t\ge0$. One integration by parts bounds every prefix integral of $w(x)\zeta(x)\sin(nx)$ by $C/n$, giving a uniform cumulative data error $O(n^{-3})$. Because the height cutoff is supported away from $a$, division by $x-a$ gives the same order for the normalized contact curves. The test $n^{-1}\zeta(x)\sin(nx)v_n(u)$ has uniformly bounded Lipschitz constant in $(h,s)$ under $x=h^2$ and $u=s/(2h)$. On its gap support the derivative of $u$ with respect to $h$ is bounded, and the derivatives of the test vanish outside that support. Pairing it with the signed difference of the two laws gives, in absolute value,
$$
 \frac{2c}{(b-a)n^3}
 \left(\int_a^b\zeta(x)^2\sin^2(nx)\,dx\right)
 \left(\int_0^\infty |v_n'(u)|^2\,du\right).
$$
The first integral tends to $\frac12\int\zeta^2>0$ by integration by parts of the double-frequency term. The second divided by $n^2$ tends to $\frac12\int\chi^2>0$, by the same argument and the expansion $v_n'=\chi'\cos(nu)-n\chi\sin(nu)$. The Wasserstein distance is therefore at least a positive multiple of $n^{-1}$, which excludes every larger Hölder exponent.

For finite $U$, the cutoff loss is also necessary. Fix $M>1$ and take $R=2\sqrt b\,U$ sufficiently large that $p=(M-1)/(10R^2)$ satisfies $3Rp\le1/2$ and $R\ge1$. Put $r=(1-3Rp)/(1-p)\in[0,1]$. At every height compare the gap laws $(1-p)\delta_r+p\delta_{3R}$ and $(1-p)\delta_r+\tfrac p2(\delta_{2R}+\delta_{4R})$, where $\delta_v$ denotes the point mass at $v$. Both have mean one and second moment at most $1+10R^2p=M$. The data agree for $t\le U$ since $2t\sqrt x\le R$ and both tails contribute the same clipped value. The $1$-Lipschitz test $|s-3R|$ gives a joint Wasserstein distance at least $pR=(M-1)/(20\sqrt b\,U)$.

## Estimating the reciprocal contact curve from qubit blocks {#ou-hopf-zeta-contact-qubit-estimation}

Use a fixed band $J\subset(0,1)$ of positive length. At each of $N$ independent trials, draw $X$ uniformly from $[T^2,2T^2]$, record $X$, and receive $B$ pure qubits prepared with the actual band mean $m_\gamma(X)$, with $\gamma$ drawn using the normalized resolvent weights. The supplied reflected reference set at $X$ permits nearest-angle queries but need not reveal the actual label drawn for any block. The unobserved nearest angular distance, multiplied by $D_T$, is
$$
 Z=D_T\min_{\gamma'\,\mathrm{in\,band}}
   |\theta_\gamma(X)+\theta_{\gamma'}(X)|.
$$
Write $C_{T,J}(\eta)=\Pr(Z\le\eta)$. For all sufficiently large $T$ and $0<\alpha<1$, a block measurement and an empirical curve $\widehat C$ give the following bound with probability at least $1-\alpha$.
$$
 \sup_{\eta\ge0}|\widehat C(\eta)-C_{T,J}(\eta)|
 \le C_J'\frac{D_T}{\sqrt B}
       +\sqrt{\frac{\log(2/\alpha)}{2N}} .
$$
The constant $C_J'$ can depend on the fixed band. This result uses an addressed reflected reference query, along with independent block preparations. It makes no assumption that the gate word generating the sampled actual label is revealed.

First establish the uniform margin bound $\Pr(|Z-\eta|\le e)\le K_J e$. If the event occurs, at least one eligible pair of ordinates attains the minimum and has scaled mismatch within $e$ of $\eta$. The possible scaled ordinates $g,h$ lie in a fixed compact interval $I\subset(0,\infty)$. Here $G_{g,h}(x)=\arcsin((x-g^2)/(x+g^2))+\arcsin((x-h^2)/(x+h^2))$. Its derivative is bounded below by a positive constant on $x\in[1,2]$, uniformly for $g,h\in I$. Its preimage of the union of the two intervals specified by $\big||D_TG_{g,h}(x)|-\eta\big|\le e$ has length $O(e/D_T)$. There are $O(D_T^2)$ ordered candidate pairs by the counting formula, with repetitions counted. On its allowed set the actual first ordinate has weight $O_J(D_T^{-1})$ by the uniform band mass estimate in the [averaged overlap proof](appendix-g-arc-body-reflection-quotient.md#ou-hopf-zeta-reciprocal-spacings). Integrating over $x$ and summing the pair bounds proves the margin bound for all large $T$.

Measure Pauli $Z$ on every qubit in the block. Its outcomes are in $\{-1,1\}$ with mean $m_\gamma(X)$. Clip their average to $[-\sqrt{\sup J},\sqrt{\sup J}]$, then apply arcsine to get $\widehat\theta$. Clipping decreases distance to the true mean, and arcsine on that interval has a finite Lipschitz constant. The nearest-angle reference query at $\widehat\theta$ gives $\widehat Z$. The distance to a fixed set is $1$-Lipschitz in the query angle, so, conditional on $X,\gamma$,
$$
 \Pr(|\widehat Z-Z|\ge y\mid X,\gamma)
 \le 2\exp(-c_JB y^2/D_T^2).
$$
Here the right-hand side follows from Hoeffding's inequality. If the events $\widehat Z\le\eta$ and $Z\le\eta$ differ, the distance error is at least $M_\eta=|Z-\eta|$. The conditional estimate therefore bounds the difference of the two event probabilities by $2\,\mathbb E e^{-aM_\eta^2}$, where $a=c_J B/D_T^2$. The identity $e^{-am^2}=\int_m^\infty 2ar e^{-ar^2}dr$ and the margin bound give this expectation as $O_J(a^{-1/2})$, uniformly in $\eta$. Thus the distribution function of a single $\widehat Z$ has a uniform error $O_J(D_T/\sqrt B)$. The empirical distribution function of the $N$ independent $\widehat Z$'s satisfies the displayed estimate by the Dvoretzky–Kiefer–Wolfowitz inequality. [Massart, sharp constant in the empirical distribution bound](https://doi.org/10.1214/aop/1176990746)

For a homogeneous consecutive-gap subsequential limit $dh\,\mathcal G(ds)$ on a common compact ordinate interval $I$, use the **probability of a reflected candidate** theorem. It gives the fixed-$J$ pointwise limit of $C_{T,J}$ as
$$
 \frac{1}{C_J}\int_1^2\int_K
 \frac{f\bigl(\eta\sqrt{x}(1+u^{-2})\bigr)}{1+u^2}\,du\,dx.
$$
Its proof computes the union length in every consecutive reflected-ordinate gap, including zero gaps, with the actual resolvent weights. Define $\Delta_{T,J}(T_0)=\sup_{0\le\eta\le T_0/2}|C_{T,J}(\eta)-L_\mathcal G(\eta)|$. The fixed-band convergence is uniform on compact tolerance intervals by the finite-$T$ margin bound and a finite mesh. For $J=[\epsilon,2\epsilon]$, the measure $C_J^{-1}\mathbf1_K(1+u^2)^{-1}du$ is a probability and $|(1+u^{-2})-2|=O(\sqrt\epsilon)$ uniformly on $K$. Lipschitz continuity of the clipped mean gives $\limsup_T\Delta_{T,J}(T_0)\ll T_0\sqrt\epsilon$ along the subsequence. [Nearest-candidate gap formula and its union-length proof](appendix-g-arc-body-reflection-quotient.md#ou-hopf-zeta-reciprocal-spacings)

One recovery rule takes the law with mean one and second moment at most $M$ whose contact curve best fits $\widehat C$ uniformly on $[0,T_0/2]$. The true $\mathcal G$ belongs to this class by the preceding moment estimate for any sufficiently large $M$. The class is compact in $W_1$ by tightness, uniform integrability of the means, and lower semicontinuity of the second moment. The map from the law to its contact curve is $1$-Lipschitz from $W_1$ to uniform norm, since $s\mapsto\min(s,t)$ is $1$-Lipschitz. A minimizer exists. For a measurable fit within any positive tolerance $\xi$, use the first law in a fixed countable dense list whose loss is less than the infimum plus $\xi$. Each loss is measurable because the supremum is taken over right-continuous functions and may be evaluated at a countable dense subset together with the right endpoint. The inferred curve differs from $L_\mathcal G$ by at most twice the sum of $\Delta_{T,J}(T_0)$ and the statistical bound, plus $\xi$. The preceding inverse estimate bounds $W_1$ of the fitted gap law by $C M^{2/3}$ times the cube root of that curve error plus $2M/T_0$. This keeps the large-$T$ limit at fixed band before narrowing the band and allows the copy counts to control angular resolution separately from the number of sampled blocks.

## Sharp sampling rate for the joint gap law {#ou-zeta-joint-gap-sampling}

Keep the scale interval $[a,b]\subset(0,\infty)$ as in the fixed-starting-point recovery result. Write $x=h^2$ and let $\mu$ be the law of $(x,s)$ with $x$ uniform on $[a,b]$, conditional gap law $\mathcal G_{\sqrt x}$ of mean one, and $\int s^2\,d\mu\le M$. In the narrow-band limit the contact readout $Z$ has conditional distribution function $t\mapsto f_{\sqrt x}(2\sqrt x\,t)$, where $f_h(t)=\int\min(s,t)\,d\mathcal G_h(s)$. Indeed the fixed-starting-point formula integrates this conditional distribution over every prefix. Thus $Y=2\sqrt x\,Z$ has conditional density $\mathcal G_{\sqrt x}((y,\infty))$ on $y>0$. Write $\nu_\mu$ for the joint law of $(x,Y)$. The mean-one condition makes it a probability, and Tonelli gives $\int y\,d\nu_\mu=\tfrac12\int s^2\,d\mu$.

From $N$ independent observations with law $\nu_\mu$, the minimax expected joint $W_1$ error over this class is of order $N^{-1/4}$ for each fixed $M>1$. The cost is $|x-x'|+|s-s'|$, equivalent on this interval to using $|h-h'|$ for the height cost. The lower bound already holds for gaps supported in $[0,2]$. For $M=1$ the conditional law is the unit point mass by equality in the second-moment inequality.

**Estimator and upper bound.** For a $1$-Lipschitz test $\varphi(x,s)$ put $\Phi(x,s)=\varphi(x,s_+)-\varphi(x,0)$ and extend it in $x$ by clamping to $[a,b]$. Let $\beta_j$ be the smooth nonnegative dyadic partition in the fixed-starting-point proof with $R_j=2^j$. The functions $\psi_j=\beta_j\Phi$ are uniformly Lipschitz in $(x,s)$. Indeed $|\Phi|\le s_+$, its Lipschitz constants are at most two in $x$ and one in $s$, and $\beta_j'$ is $O(1/R_j)$ on its support. For $j\ge1$ the second-coordinate support is in $[R_j/2,2R_j]$, and for $j=0$ it is in $[0,2]$.

For $0<e\le1/8$ retain the indices $R_j\le1/(8e)$. Convolve $\psi_j$ in both variables with a fixed smooth symmetric probability kernel dilated to radius $r_j=eR_j$, obtaining $q_j$. Write $q=\sum_j q_j$. The supports in the gap coordinate enlarge by at most $R_j/8$ and have bounded overlap. The approximation error for each retained term is $O(eR_j)$. The discarded terms have combined absolute value at most $s$ on $s>1/(16e)$ and vanish elsewhere. With $\int s\,d\mu=1$ and $\int s^2\,d\mu\le M$, this gives
$$
 \left|\int\bigl(\Phi(x,s)-q(x,s)+q(x,0)\bigr)\,d\mu(x,s)\right|
 \le C(1+M)e.
$$
The term $q(x,0)$ has size $O(e)$ since only the first kernel can reach zero and $\Phi(x,0)=0$. Integrating $\partial_s q(x,y)$ from zero to $s$ and interchanging the integrals gives $\int (q(x,s)-q(x,0))\,d\mu=\int\partial_s q\,d\nu_\mu$. Hence the sample average of $\partial_s q$ estimates the integral of $\Phi$.

Let $\nu_N$ be the empirical measure. For each retained $j$, the pairing of $\partial_s q_j$ with $\nu_N-\nu_\mu$ equals the pairing of $\partial_s\psi_j$ with the kernel smoothing of $\nu_N-\nu_\mu$. The derivative of $\psi_j$ exists almost everywhere, is bounded by an absolute constant, and vanishes outside its gap support. In the $x$ coordinate the smoothed measure is supported within distance $1/8$ of $[a,b]$. On the resulting region of area $O_{a,b}(R_j)$ the integrated pointwise variance of its density is at most
$$
 \frac{C}{N r_j^2}\,\nu_\mu\bigl\{y\text{ within }r_j
                    \text{ of the gap support of }\psi_j\bigr\}.
$$
This follows by integrating the squared two-dimensional kernel and retaining only observations whose kernel reaches the region. The probability is at most one for $j=0$ and at most $CM/R_j$ for $j\ge1$, by the first moment of $Y$. Cauchy–Schwarz bounds the expected integral of the absolute smoothed density by $C_{a,b}(1+\sqrt M)/(\sqrt N\,eR_j)$. Summing over $j$ gives $C_{a,b}(1+\sqrt M)/(\sqrt N\,e)$, uniformly over the tests.

To obtain a probability-valued estimator, fit the law in the stated class whose integrals of $\Phi$ best match the sample integrals of $\partial_s q$, taking the supremum over all tests as the loss. A measurable fit within $e$ of the infimum suffices. Use the first qualifying element of a fixed countable $W_1$-dense set of candidate laws. The loss is $1$-Lipschitz in a candidate law since their height marginals agree. It is measurable in the observations because the tests, normalized at one common point, have a countable dense subset for uniform convergence on compact sets. For fixed $e$ the smoothed derivatives depend continuously on those tests on each compact set, and the candidate integrals converge by domination by a linear function of $s$. Kantorovich–Rubinstein duality and comparison of the fit with the true law bound the expected error by $C_{a,b,M}(e+N^{-1/2}/e)$. Take $e=\min(1/8,N^{-1/4})$.

**Lower bound.** Fix $0<d<\min(1,M-1)$ and use the baseline gap density uniform on $[1-d,1+d]$ at every height. Put disjoint squares of side $r$ in a rectangle strictly inside $(a,b)\times(1-d,1+d/2)$, with $\asymp r^{-2}$ squares for small $r$. Let $(x_j,s_k)$ be their lower corners. Fix nonzero smooth functions $A,C$ supported in $(0,1)$ and in square $(j,k)$ perturb the conditional gap density by
$$
 c\,\theta_{jk} A\bigl((x-x_j)/r\bigr)C''\bigl((s-s_k)/r\bigr),
 \qquad \theta_{jk}\in\{-1,1\}.
$$
Here $c>0$ is fixed and small, so every density is nonnegative. The integral and first moment of $C''((s-s_k)/r)$ vanish. The second moment of a supported unit-mean gap is at most $1+d<M$. Thus the whole family is in the model class.

Flipping one sign changes the conditional density of $Y$ by $-2cr\theta_{jk}A((x-x_j)/r)C'((y-s_k)/r)$ on the corresponding square and by zero elsewhere. All observation densities on that square are bounded below by a fixed positive constant for small $r$, since the baseline survival is at least $1/4$ there. The one-observation chi-squared divergence between neighbors is at most $C_{a,b,d}r^4$. For $N$ observations the product identity gives divergence at most $\exp(C_{a,b,d}Nr^4)-1$. Taking $r=c' N^{-1/4}$ with a sufficiently small fixed $c'$ makes the neighboring product laws have total variation distance at most $1/2$ by Cauchy–Schwarz.

The test $r A((x-x_j)/r)C((s-s_k)/r)$ pairs with the target minus the baseline as $-\kappa r^3\theta_{jk}$ for a fixed $\kappa>0$, since $\int CC''=-\int(C')^2$. Decode the sign from the corresponding signed pairing of an estimate minus the baseline, with a fixed convention at zero. Each erroneous sign incurs a discrepancy in this pairing of at least $\kappa r^3$. The sum of the tests with any signs has bounded Lipschitz constant, because the smooth supports are disjoint and their gradients are uniformly bounded. The joint $W_1$ error therefore bounds a fixed multiple of $r^3$ times the number of erroneous signs. Under the uniform prior on the signs, neighboring pairs give mean error probability at least $1/4$ for each sign by their total variation distance. The worst expected error is at least the prior average, which is bounded below by a positive multiple of $r^3 r^{-2}=r$.

### Dependence on the second-moment bound {#ou-zeta-joint-gap-moment-budget}

**Small variance.** Let $0<v=M-1\le 1/4$ and put $d=\sqrt v$. The minimax expected joint $W_1$ error is comparable, with constants depending only on $[a,b]$, to
$$
 \min\{d,\ d^{1/2}N^{-1/4}\}.
$$
The integrated variance about $1$ is at most $d^2$ because every conditional mean is one. When $M=1$ the conditional gap is exactly $1$.

**Upper bound.** The point mass at one at every height has error at most $d$. For a test $\varphi$, instead subtract the known value $\varphi(x,1)$, and write $\Phi(x,s)=\varphi(x,s_+)-\varphi(x,1)$ with $x$ clamped as before. Then $|\Phi|\le |s-1|$. Let $\nu_1$ be the equilibrium observation law for the unit point mass at every height, so its conditional density is $\mathbf1_{[0,1]}$. For a smooth test $q$,
$$
 \int[q(x,s)-q(x,1)]\,d\mu(x,s)
 =\int\partial_s q\,d(\nu_\mu-\nu_1).
$$
This follows by applying the tail identity to both laws, whose height marginals are equal. Use the empirical measure in place of $\nu_\mu$.

Center the previous dyadic partition at $s=1$ with initial scale $R_0=d$ and $R_j=2^jd$. For $e\le d/8$, retain those $R_j$ for which $r_j=e R_j^2/d^2\le R_j/8$ and smooth in both coordinates with radius $r_j$. The Lipschitz constants of the partitioned tests are uniform. Enlarged supports still have bounded overlap. Retained terms have approximation error at most $C e[1+(s-1)^2/d^2]$ at each $s$. The omitted part is bounded by $|s-1|\mathbf1_{\{|s-1|>d^2/(16e)\}}$, with expectation at most $16e$. The subtraction of $q(x,1)$ costs at most $Ce$ as only the first term contributes there. Thus the bias is $O(e)$ uniformly in $d$.

The area in the integrated-variance bound is now $O_{a,b}((1+r_j)R_j)$. The probability of reaching this region is bounded by $\min(1,C R_j)$ because the gap survival density is at most one. For $r_j\le1$ the expected absolute pairing error on the shell is at most $C_{a,b}R_j/(\sqrt N r_j)=C_{a,b}d^2/(\sqrt N eR_j)$. Summing the geometric series gives $O_{a,b}(d/(\sqrt N e))$. For $r_j>1$ the bound is $C_{a,b}\sqrt{R_j/r_j}/\sqrt N=C_{a,b}d/\sqrt{N e R_j}$, summing to at most $C_{a,b}\sqrt d/(\sqrt N e^{1/4})$ because $R_j>d/\sqrt e$. This is at most $C_{a,b}d/(\sqrt N e)$ since $e\le d\le1$. The total uniform error after the same measurable fit is therefore $C_{a,b}(e+d/(\sqrt N e))$. Take $e=d^{1/2}N^{-1/4}$ if it is at most $d/8$. Otherwise use the point mass at one, whose error is within a fixed factor of the claimed bound.

**Lower bound.** Center the baseline gap uniform law at one with half-width $d$, so its conditional density is $1/(2d)$. In the square construction of the joint lower bound use a gap rectangle strictly inside $[1-d/2,1+d/2]$ of width comparable to $d$. Use side $r=c_0\min\{d,d^{1/2}N^{-1/4}\}$ for small fixed $c_0$ and perturb with amplitude $c/d$ instead of a fixed amplitude. The support $[1-d,1+d]$ and the preserved mean imply variance at most $d^2$. There are order $d/r^2$ squares. The observation density difference between neighbors has amplitude $O(r/d)$ on area $O(r^2)$, with a fixed lower bound on the baseline survival throughout the perturbed region. The one-observation chi-squared divergence is $O(r^4/d^2)$, so the product distance is at most $1/2$ by choice of $c_0$. Each decoding error costs order $r^3/d$ in the disjoint Lipschitz tests. Averaging over the signs gives joint $W_1$ risk of order at least $r$, as claimed.

**Larger moment bounds.** Let $N\ge1$ and $M\ge2$. There exist positive constants depending only on $[a,b]$ such that the minimax expected joint $W_1$ error is comparable, uniformly in $(M,N)$, to
$$
 \min\left\{1,\ N^{-1/4}+\left(\frac{\log(2+M)}{N}\right)^{1/3}\right\}.
$$
Here the model class retains the conditional mean-one constraint and the integrated bound $\int s^2\,d\mu\le M$. With the conditional means still fixed at one but no common moment bound, the minimax error has constant order, even for height-independent laws each with compact support.

**Upper bound.** The estimator is given by a fit of estimated expectations of Lipschitz tests, as in the sharp sampling proof. Fix $x_0\in[a,b]$. After subtracting the known contribution $\varphi(x,0)$ for a $1$-Lipschitz test, decompose its remainder into
$$
 F_0(s)=\varphi(x_0,s)-\varphi(x_0,0),\qquad
 \Psi(x,s)=\varphi(x,s)-\varphi(x,0)-F_0(s).
$$
The latter is bounded by $\min\{2s,2(b-a)\}$ for $s\ge0$, and is uniformly Lipschitz in both coordinates. Extend it by clamping $x$ and by using $s_+$, then carry out exactly the earlier dyadic smoothing with $r_j=eR_j$, $R_j\le1/(8e)$. On the retained shells the approximation error sums to at most $Ce\int(1+s)\,d\mu=2Ce$. On discarded shells the error is at most $2(b-a)\mathbf1_{\{s>1/(16e)\}}$, whose expectation is $O_{a,b}(e)$ by the unit mean. The $s=0$ anchor costs $O(e)$. For shell $j$ the earlier integrated-variance bound, with the probability factor bounded by one, becomes $C/(Nr_j^2)$. The area is $O_{a,b}(R_j)$, so the expected absolute pairing error is at most $C_{a,b}/(\sqrt N\,e\sqrt{R_j})$. The sum over $j$ is bounded by $C_{a,b}/(\sqrt N e)$. Thus the residual can be estimated to expected error $C_{a,b}N^{-1/4}$ uniformly over tests, independent of $M$.

For $F_0$, the observation marginal density is $g(y)=\Pr_\mu(s>y)$. It is nonincreasing with $0\le g\le1$, integral one and first moment at most $M/2$. By the tail identity, $\mathbb E F_0(s)=\int F_0'(y)g(y)\,dy$. Estimate $g$ by empirical bin counts divided by their lengths. Partition $[0,1]$ into bins of width at most $u$ using at most $\lceil1/u\rceil$ equal bins, for $0<u\le1/2$. Above one use endpoints $t_j=(1+u)^j$ through the first endpoint at least $M/u$, and set the estimate to zero above that endpoint. The tail contributes at most $u/2$ by the first moment. Replacing $g$ by its bin means on $[0,1]$ costs at most $u[g(0)-g(1)]$ in $L^1$ by monotonicity. On the geometric bins the cost is at most $\sum_j u t_j[g(t_j)-g(t_{j+1})]\le2u$. Indeed summation by parts bounds the sum by $u[g(1)+\sum_{j\ge1}(t_j-t_{j-1})g(t_j)]$, and the bracket is at most two. There are $O(u^{-1}\log(2+M/u))$ bins, and the sum of expected bin-mass fluctuations is at most the square root of the bin count divided by $N$, since the total probability is at most one. Thus the expected $L^1$ error is bounded by $C(u+\sqrt{\log(2+M/u)/(Nu)})$.

Write $Q=\log(2+M)+\log(2+N)$. If $Q/N$ is small enough, take $u=(Q/N)^{1/3}$, so $\log(2+M/u)\le C Q$ and the density error is $O((Q/N)^{1/3})$. The target rate absorbs the $\log(2+N)$ term since $(\log(2+N)/N)^{1/3}\le C N^{-1/4}$. If $Q/N$ is bounded below, the target rate is bounded below by an absolute constant as well, by that same inequality. An estimate coupling every gap to one at the same height then gives the necessary constant upper bound. Use the same measurable fit within a countable dense set. The new histogram contribution is measurable and continuous in each normalized test under local uniform convergence because each integral over a bin uses the difference of $F_0$ at its endpoints. Its uniform error is bounded by the $L^1$ error above, since $|F'_0|\le1$.

**Lower bound.** The compact lower bound in the sharp sampling theorem can be taken at $M=2$ and hence gives $c_{a,b}N^{-1/4}$ uniformly for $M\ge2$. To obtain the other term, fix $K$ and set $R_j=4^j$ and $m_j=1/(4KR_j)$ for $1\le j\le K$. Use a height-independent baseline gap law with mass $m_j$ uniformly spread on $[R_j,2R_j]$. Place the remaining mass at $s_*=(1-3/8)/(1-\sum_j m_j)\in(0,1)$, so the mean is one. In each bin choose $L$ disjoint subintervals of length $r_j=R_j/(2L)$ within its middle half. At each subinterval with left endpoint $v_{jk}$ add the density $c\theta_{jk}(m_j/R_j) C''((s-v_{jk})/r_j)$ for independent signs, where $C$ is nonzero smooth and supported in $(0,1)$. Small fixed $c>0$ ensures positivity. The mass and first moment of each perturbation vanish. If $2\cdot4^K\le M$, the mean and support give second moment at most $M$.

Changing one sign changes the observation density on that subinterval by a function of amplitude at most $C_0(m_j/R_j)r_j$, by integration of the density perturbation. The neighbor densities there are at least a constant times $m_j$, since the baseline tail from the bin is at least $m_j/4$ and the perturbation is smaller for small $c$. Perturbations in other subintervals contribute no survival change there, by their zero masses. The one-observation chi-squared divergence is at most $C_1 m_j r_j^3/R_j^2=C_2/(KL^3)$, including the independent common height. Take $L=\max(1,\lceil C_3(N/K)^{1/3}\rceil)$ with large fixed $C_3$. Neighboring product laws have total variation distance at most $1/2$ by the same product and Cauchy–Schwarz inequalities as before.

The test $r_j C((s-v_{jk})/r_j)$ gives a signed pairing with the target minus baseline of magnitude $c(m_j/R_j)r_j^2\int(C')^2=c_4/(KL^2)$. Arbitrary signed sums of these disjoint tests have uniformly bounded Lipschitz constants. The earlier sign-decoding argument therefore gives expected $W_1$ risk at least $c_5 KL/(KL^2)=c_5/L\ge c_6\min\{1,(K/N)^{1/3}\}$. For $M\ge8$ take $K=\lfloor\log_4(M/2)\rfloor$, comparable to $\log(2+M)$. For $2\le M<8$ the compact lower bound already controls the claimed rate. Combining the two lower bounds proves the result. Without a common moment bound take $K\ge N$, giving a constant lower bound for individually compactly supported laws. Coupling at the same height to the unit point mass gives a constant upper bound.

For $5/4\le M\le2$, nesting between the two endpoint classes gives the uniform order $N^{-1/4}$.

### Finite-band qubit readings {#ou-zeta-joint-gap-raw-qubit-error}

The retained tests in the sharp sampling proof are $F=\partial_s q$, where the dyadic terms $q_j=\rho_{eR_j}*\psi_j$ have $R_j=2^j$ and $\|\partial_s\psi_j\|_\infty\le C$. To compare the observed and limiting laws, use the bounded metric
$$
 d_*\big((x,y),(x',y')\big)=|x-x'|+
 \min\{1,|\log(1+y)-\log(1+y')|\}.
$$
This metric induces the usual product topology on $[a,b]\times[0,\infty)$.

The retained supports of $F_j=\partial_s q_j$ have bounded overlap, and on each of them $1+y\le C R_j$. Convolution places one derivative on $\psi_j$ and the next on the kernel. Hence $\|F_j\|_\infty\le C$ and $|\partial_xF_j|+|\partial_yF_j|\le C/(eR_j)$. Summing the active terms gives $\|F\|_\infty\le C$, $|\partial_x F|\le C/e$ and $(1+y)|\partial_yF|\le C/e$. Integrate along each coordinate in turn. For the vertical coordinate integrate in $\log(1+y)$ when that difference is less than one, and use the bound on $F$ otherwise. Thus $F$ is $C/e$-Lipschitz for $d_*$ on the whole observation domain. The empirical coupling argument yields
$$
 \mathbb E W_1(\mu,\widehat\mu)\le C_{a,b,M}
 \left(e+\frac{N^{-1/2}+W_{1,d_*}(\widehat\nu,\nu_\mu)}{e}\right).
$$
Here $W_{1,d_*}$ uses $d_*$ as its transport cost. Combine the empirical expectation bound for ideal data with the Lipschitz comparison by independently coupling each observation to an ideal one. The result applies directly to the untruncated observations.

The fixed-band formula on scale prefixes gives convergence of all lower-rectangle probabilities for $(x,Z)$. The limit has uniform $x$ and conditional distribution function
$$
 \int_K f_{\sqrt{x}/v}\bigl(t\sqrt{x}(1+v^{-2})\bigr)\,dm(v),
 \qquad dm(v)=\frac{\mathbf1_K(v)\,dv}{C_J(1+v^2)}.
$$
The conditional means give total mass one, and the distribution function is continuous in $t$. After the continuous map $(x,Z)\mapsto(x,2\sqrt{x}Z)$ this gives weak convergence, hence convergence in $W_{1,d_*}$ because $d_*$ is bounded. Denote the distance to this fixed-band limit for the exact finite-height angle law by $\Delta_{T,J}$.

For the band error, at fixed $v$ couple $x/v^2$, uniform on $[a/v^2,b/v^2]$, to a point uniform on $[a,b]$ using the common part of their densities. On the common part use the same ideal equilibrium observation $Y_h$ at the shared height. Its candidate second coordinates are $Y_h$ and $Y_h/c_v$, where $c_v=(1+v^{-2})/2$. For all $Y_h\ge0$ their log displacement is at most $|\log c_v|$ since $(1+Y_h/c_v)/(1+Y_h)$ lies between $1$ and $1/c_v$. The first-coordinate cost and the unmatched probability are each $O_{a,b}(|v-1|)$. The bounded diameter controls the unmatched contribution. Integrate against the band mixture and use $\sup_K|v-1|=O(\sqrt\epsilon)$ to obtain a uniform bound $C_{a,b}\sqrt\epsilon$ for the near-band comparison. The estimate requires no pointwise height regularity or uniform conditional second moment.

For the measured-angle term use the Pauli block experiment with $x=X/T^2$ uniform on $[a,b]$ and $B$ copies per block. Couple the actual and estimated distances at the same sampled scale and ordinate. The distance function and $\log(1+y)$ are $1$-Lipschitz, and the worst derivative of arcsine on the clipped mean interval is $(1-\sup J)^{-1/2}$. This factor is bounded uniformly for $J=[\epsilon,2\epsilon]$ with $0<\epsilon<1/4$. Since the variance of a Pauli outcome is at most one, the expected coupling cost in $d_*$ is at most $C_{a,b}D_T/\sqrt B$. With $\Delta_{T,J}\to0$ on the given gap-measure subsequence, the resulting bound is
$$
 \mathbb E W_1(\mu,\widehat\mu)\ \le\
 C_{a,b,M}\bigl(N^{-1/4}+D_T^{1/2}B^{-1/4}
                  +\Delta_{T,J}^{1/2}+\epsilon^{1/4}\bigr).
$$
Indeed choose $e=\min\{1/8,(N^{-1/2}+D_T/\sqrt B+\Delta_{T,J}+\sqrt\epsilon)^{1/2}\}$. If the unconstrained optimum exceeds $1/8$, use the uniform diameter bound of the target model class in $W_1$, which follows by coupling at the same height and using the unit means. With the ideal sample rate as target, the band contribution is then compatible with $\epsilon$ of order $N^{-1}$, provided the finite-height and copy terms meet the same accuracy.

### Scale averaging reduces Pauli block bias {#ou-zeta-joint-gap-pauli-bias}

Keep the independent Pauli blocks, clipping the sample mean to $[-3/4,3/4]$ before applying arcsine, and query the nearest reflected angle. Write $D=D_T$ and multiply the angular distance by $w(x)D$, where $w(x)=2\sqrt{x}\rho_T(\sqrt x)$. If $\eta_{\rm model}$ is the Wasserstein distance in $d_*$ from the exact-angle law to the target equilibrium observation law, the fit with smoothing parameter $0<e\le1/8$ satisfies
$$
 \mathbb E W_1(\mu,\widehat\mu)
 \le C\left(e+\frac{N^{-1/2}+\eta_{\rm model}}{e}
              +\frac{D}{Be}+\frac{1/e+\log T}{\sqrt{\epsilon B}}\right).
$$
The constant is uniform for sufficiently narrow $J=[\epsilon,2\epsilon]$ and sufficiently large $T\sqrt\epsilon$ and $De\sqrt\epsilon$. In the finite-height schedule $\epsilon\asymp N^{-1}$ and $N\lesssim T^{1/2}$, take $e\asymp N^{-1/4}$ and $B\gtrsim D_T N^{1/2}$. These choices meet the two size conditions and give an $O(N^{-1/4})$ recovery error. Indeed, the last term divided by $e$ is at most $C(N^{1/4}+\log T)N^{1/2}/\sqrt D$, bounded throughout this range. [Finite-height normalization and model discrepancy](appendix-g-arc-body-reflection-quotient.md#ou-zeta-finite-height-gap-transfer)

**Gaussian comparison independent of scale.** Condition on $(x,g)$, where $g=\gamma/T$ is the actual zero occurrence. Write $\theta_g(x)$ for its angle, $m=\sin\theta_g(x)$ for the Pauli mean and $\bar X$ for the sample mean. The clipped arcsine has uniformly bounded second derivative in a fixed neighborhood of $m$. Outside that neighborhood, $C|\bar X-m|^2$ still bounds the first-order Taylor remainder because $|\bar X-m|$ has a fixed positive lower bound. The angle error therefore differs from $(\bar X-m)/\sqrt{1-m^2}$ by $O(B^{-1})$ in expected absolute value. The standardized single outcomes have mean zero, variance one and uniformly bounded fourth moments. The Wasserstein normal approximation puts the standardized mean within $O(B^{-1})$ in $W_1$ of $t\sim\mathcal N(0,1/B)$. The arcsine derivative cancels the factor $1-m^2$ in the variance, so the comparison shift law is independent of $(x,g)$. [Ross, *Fundamentals of Stein’s Method*, Theorem 3.2](https://arxiv.org/abs/1109.1880)

**Differentiating along the scale.** Let $d_x$ be distance to the band-eligible reflected angles, set $y_t=wD\,d_x(\theta_g+t)$, and write $F=\partial_y q$ for the retained estimating test. The kernel bounds give $\|F\|_\infty\le C$ and $\|F_x\|_\infty+\|F_y\|_\infty\le C/e$. Only shells $R_j\le1/(8e)$ are retained, so $F(x,y)=0$ for $y>C_0/e$. Put $H(t)=\mathbb E_{x,g}F(x,y_t)$. Since the Lipschitz constant in $t$ is at most $CD/e$, replacing the actual angle noise by the Gaussian shift changes each averaged test by at most $CD/(Be)$.

Fix a small constant $t_0>0$. For $|t|\le t_0$, partition the scale interval for each $g$ at changes of the eligible set and kinks of the nearest distance. On one piece $y_t=\sigma DwR$, where $R=\theta_g+\theta_h+t$, $h$ is the nearest label and $\sigma=\pm1$ is constant. The formula $\theta_g'(x)=g/(\sqrt{x}(x+g^2))$ gives $R'\ge c>0$ and $|R''|\le C$, and the band gives $|R|\le C\sqrt\epsilon+t_0$. For small enough $t_0$ and band width, $wR'+w'R$ stays uniformly positive. Set $J_R=w/(wR'+w'R)$. Then $|J_R|+|J_R'|\le C$, and
$$
 \partial_t F(x,y_t)=J_R\left(\frac{d}{dx}F(x,y_t)-F_x(x,y_t)\right).
$$
The Lipschitz bound in $t$ permits differentiating $H$ under the integral for almost every $t$. Integrate the first term by parts on each piece with $p_gJ_R$, where $p_g$ is the actual conditional occurrence weight. Within fixed eligibility, $|p_g'|\le Cp_g$ since the weights are proportional to $(x+g^2)^{-1}$. By $\sum_g p_g=1$, the bulk integrals cost at most $C/e$, and the endpoints of $[a,b]$ contribute at most $C$.

**Kinks of the nearest reference.** At a reflected angle itself the sign changes but $J_R$ and $F(x,y_t)$ are continuous, so the internal boundary cancels. At the midpoint of adjacent reference angles within one band component, $F$ is continuous and the jump of $J_R$ is at most $C|h-h'|$. This follows from the uniform Lipschitz dependence of the angle and its scale derivative on the reference ordinate, and the lower bound on the denominator of $J_R$. For each pair and actual $g$ the midpoint equation $\theta_g+(\theta_h+\theta_{h'})/2+t=0$ has at most one scale solution. There are $O(D\sqrt\epsilon)$ simultaneously eligible occurrences $g$ per pair, each of weight at most $C/(D\sqrt\epsilon)$, so that pair contributes at most $C|h-h'|$. The within-component pairs are adjacent in the full list of distinct ordinates, and their spacings sum to at most $|I|$. Across components the two reflected angles are separated by at least $2\arcsin\sqrt\epsilon$. The midpoint output is at least $cD\sqrt\epsilon$, outside the support of $F$ when $De\sqrt\epsilon$ is sufficiently large.

**Changes of band eligibility.** At a cut let $k$ count all entering and departing occurrences, including multiplicity. The one-sided weights satisfy $\sum_g|p_g^+-p_g^-|\le Ck/(D\sqrt\epsilon)$, taking a weight zero on any ineligible side. The unnormalized weights are bounded above and below, there are order $D\sqrt\epsilon$ occurrences on either side, and deleting or adding $k$ terms alters the raw mass by at most $Ck$. Each occurrence meets at most four band endpoints, giving $\sum k=O(D)$ over cuts. Thus changes of weights cost $O(\epsilon^{-1/2})$ in total.

For an actual occurrence present on both sides, suppose its nearest reference changes and either side has $F\ne0$. Then an entering or departing reference is within $C/(De)$ of $\theta_g+t$. If both nearest labels persist, they can switch only at a tie. This excludes at most finitely many shifts. If just one enters or departs, on the side where it is present it is at least as near as the persistent label. If both change eligibility, use the near label on the side where $F\ne0$. For each changed reference the magnitude of the ordinate derivative of $\theta_g(x)$ is bounded below. Hence the near condition puts $g$ in an interval of length $O(1/(De))$. The Riemann–von Mangoldt count bounds its occurrences by $C(1/e+\log T)$. Multiply by the weight per occurrence and sum over the $O(D)$ entering and departing references to bound these boundary terms by $C(1/e+\log T)/\sqrt\epsilon$.

Together the bounds give $|H'(t)|\le C(1/e+\log T)/\sqrt\epsilon$ for almost every $t$ in $[-t_0,t_0]$. Integrate using the Lipschitz continuity of $H$. Outside this interval the bound on $\|F\|_\infty$ gives the same estimate $|H(t)-H(0)|\le C(1/e+\log T)|t|/\sqrt\epsilon$. Taking the expectation over the Gaussian shift gives $C(1/e+\log T)/\sqrt{\epsilon B}$. Adding the Gaussian comparison cost proves the two stated measurement terms.

For empirical fluctuations, apply the dyadic variance bound to the measured law. Bounding the probability of reaching each shell by one gives a sum of expected errors bounded by $C/(\sqrt N e)$. The exact-law discrepancy is controlled by the $C/e$ Lipschitz bound of $F$ for $d_*$. With the smoothing error for the target and the same measurable probability fit, this proves the recovery estimate.

### Half-count randomization {#ou-zeta-joint-gap-pauli-dither}

The per-block copy allocation can be reduced further by randomizing the Pauli count before converting it to an angle. If $K$ is the count of positive outcomes among $B$ independent copies, draw an independent $U$ uniformly from $[-1/2,1/2]$. Clip $2(K+U)/B-1$ to $[-3/4,3/4]$, apply arcsine, and use the same reference query. With independent randomizations in the blocks, the risk becomes
$$
 \mathbb E W_1(\mu,\widehat\mu)
 \le C\left[e+\frac{N^{-1/2}+\eta_{\rm model}}e
 +\frac{D}{e}\left(\frac{\sqrt\epsilon}{B}+B^{-3/2}\right)
 +\frac{1/e+\log T}{\sqrt{\epsilon B}}\right].
$$
In the finite-height schedule $\epsilon\asymp N^{-1}$ and $N\lesssim T^{1/2}$, $B\gtrsim D_T$ copies per block suffice for the same $O(N^{-1/4})$ recovery rate.

**Local normal approximation.** Write $K\sim\operatorname{Binomial}(B,p)$, $p\in[1/4,3/4]$, $q=1-p$, $v=\sqrt{Bpq}$, $h=1/v$ and $Z=(K-Bp+U)/v$. For a standard normal $G$,
$$
 W_1(\mathcal L(Z),\mathcal L(G))\le
 C\left(|2p-1|/\sqrt B+1/B\right).
$$
To prove this, put $z_k=(k-Bp)/v$, $I_k=[z_k-h/2,z_k+h/2)$, $a_k=\Pr(K=k)$ (zero outside $0,\ldots,B$) and $b_k=\int_{I_k}\phi(z)\,dz$, with $\phi$ the standard normal density. On $|z_k|\le B^{1/12}$ and for sufficiently large $B$, $r=k/B$ lies in $[1/8,7/8]$. Stirling's formula gives
$$
 \log a_k=-B L_p(r)-\tfrac12\log(2\pi B r(1-r))+O(B^{-1}),
 \quad L_p(r)=r\log(r/p)+(1-r)\log((1-r)/q).
$$
Here $L_p(p)=L_p'(p)=0$, $L_p''(p)=1/(pq)$, $L_p'''(p)=(2p-1)/(p^2q^2)$ and the fourth derivative is uniformly bounded on the stated interval. The derivative of $\log(r(1-r))$ at $p$ is $(1-2p)/(pq)$. Expanding both terms at $p$ yields
$$
 \left|\log\frac{a_k}{h\phi(z_k)}\right|
 \le C\left[\frac{|2p-1|(|z_k|+|z_k|^3)}{\sqrt B}
              +\frac{1+z_k^2+z_k^4}{B}\right].
$$
The right side tends uniformly to zero on the central region, so the same bound holds for the relative error of $a_k$. By midpoint Taylor expansion, $|b_k-h\phi(z_k)|\le Ch^3(1+z_k^2)\phi(z_k)$ there. Gaussian lattice moments are uniformly bounded after multiplication by $h$, independently of the lattice offset. On the remaining cells, Hoeffding's inequality and Gaussian tail integration give weighted first-moment tails of order $O(B^{-1})$, since the cutoff is $B^{1/12}$ and the standardized binomial has uniformly sub-Gaussian tails. The same constant can absorb finitely many small $B$ by the uniform first-moment bounds. We obtain
$$
 \sum_{k\in\mathbb Z}(1+|z_k|)|a_k-b_k|
 \le C\left(|2p-1|/\sqrt B+1/B\right).
$$
The law of $Z$ distributes mass $a_k$ uniformly within each cell. Replacing it by the uniform-in-cell law of masses $b_k$ costs at most $\sum_k(|z_k|+h/2)|a_k-b_k|$ in $W_1$, by testing against unit-Lipschitz functions vanishing at zero. To compare the latter law with the Gaussian, transport within each cell at cost at most $h\int_{I_k}|\phi-b_k/h|\le h^2\int_{I_k}|\phi'|$. Summing over cells gives $O(B^{-1})$, proving the stated approximation.

**Angular error.** With $m=2p-1$, $S=2(K+U)/B-1-m$ has $\mathbb E S^2=O(B^{-1})$ and $\mathbb E|S|^3=O(B^{-3/2})$ by the fourth moment of the independent bounded centered summands and bounded $U$. For the clipped arcsine $A$, Taylor expansion gives a remainder bounded by $C(|m|S^2+|S|^3)$ after subtracting $A(m)+S/\sqrt{1-m^2}$. This holds in a fixed smooth neighborhood of the in-band mean because $A''(m)=m/(1-m^2)^{3/2}$, and outside it by the global Lipschitz bound and the positive lower bound on $|S|$. Since $S/\sqrt{1-m^2}=Z/\sqrt B$, the normal approximation shows that the randomized angle error is within $C(|m|/B+B^{-3/2})$ in conditional $W_1$ of $N(0,1/B)$, independently of the scale and ordinate. The band gives $|m|\le\sqrt{2\epsilon}$, so the estimating test has Gaussian replacement cost at most $CD(\sqrt\epsilon/B+B^{-3/2})/e$. The preceding scale integral controls the Gaussian shift itself by $C(1/e+\log T)/\sqrt{\epsilon B}$. The empirical, smoothing and exact-model error terms are unchanged, giving the claimed risk.

For $e\asymp N^{-1/4}$ and $\epsilon=c/N$ the model error is $O(N^{-1/2})$ by the finite-height comparison. If $B\gtrsim D_T$, the new angular term is $O(N^{-1/4}+N^{1/4}/\sqrt D_T)=O(N^{-1/4})$. The scale term divided by $e$ is at most $C(N^{1/4}+\log T)N^{3/4}/\sqrt{D_T}$, uniformly bounded in the stated height range. The requisite bounds $T\sqrt\epsilon\gg1$ and $D_Te\sqrt\epsilon\gg1$ follow in the same range. The additional randomization is classical and uses no additional copies.

### Gap recovery without a reference set {#ou-zeta-joint-gap-no-reference-lower-bound}

The [finite-height transfer](appendix-g-arc-body-reflection-quotient.md#ou-zeta-finite-height-gap-transfer) uses an exact reference query. Consider instead an unknown model spectrum of ordinate occurrences having the same known smooth density $D_T\rho_T$, with cumulative discrepancy $O(1)$ in the fixed ordinate compact, and bounded scaled gaps. Each trial uses the same uniform recorded $x$ and normalized band resolvent weights. The received state for occurrence $g$ is $B$ copies of the canonical real-angle pure qubit with mean $m_g(x)$ and squared overlap $\cos^2((\theta_g(x)-\theta_{g'}(x))/2)$ with the qubit for $g'$ at the same scale. The observer receives neither the fine reference set nor the actual occurrence label, and may make any collective measurement conditional on all recorded scales.

There are two such spectra with consecutive-gap targets $\mu_0,\mu_1$ satisfying $W_1(\mu_0,\mu_1)\ge c>0$. For any measurement on $N$ blocks the total variation distance of the data laws satisfies
$$
 \operatorname{TV}\le
 \sqrt{CN\left(\frac{B}{D_T^2}+\frac1{D_T\sqrt\epsilon}\right)}.
$$
Consequently every estimator has worst-case expected joint $W_1$ error bounded below by a positive constant if $NB\le c_0D_T^2$ and $N\le c_0D_T\sqrt\epsilon$ for sufficiently small fixed $c_0$. In the finite-height schedule $\epsilon\asymp N^{-1}$, $N\lesssim\sqrt T$, the second constraint holds for large $T$.

**Two spectra with a common counting law.** Write $D=D_T$, $\rho=\rho_T$, and use the coordinate $H(h)=D\int_{h_{\mathrm{left}}}^h\rho(z)\,dz$ on the fixed enlarged ordinate interval $I^+$. For each complete consecutive integer pair $(2k,2k+1)$ strictly inside its range, spectrum 0 contains the two inverse images under $H$, and spectrum 1 contains two occurrences at $H^{-1}(2k+1/2)$. Both cumulative counts differ from $H$ by $O(1)$. The pairwise matched displacement is $O(D^{-1})$, since $H'=D\rho$ is comparable to $D$. Spectrum 0 has scaled consecutive gaps $\rho(h_j)^{-1}+O(D^{-1})$ by smoothness of $\rho$. Spectrum 1 alternates zero gaps with $2\rho(h_j)^{-1}+O(D^{-1})$. The band and target ranges stay in the interior of $I^+$, away from incomplete endpoint pairs.

In a cell of length comparable to $\ell=T^{-1/2}$, the counts are $D\int_{\rm cell}\rho+O(1)$ and the sum of scaled gaps is $D|\mathrm{cell}|+O(1)$ by telescoping. Hence the normalized gaps in spectrum 0 are $1+O(\ell+(D\ell)^{-1})$. In spectrum 1 the zero share is $1/2+O((D\ell)^{-1})$ and other normalized gaps are $2+O(\ell+(D\ell)^{-1})$. These bounds hold uniformly in the target cells, including the repeated occurrences. The common $1$-Lipschitz test $|s-1|$ has an expectation difference of $1+O(\ell+(D\ell)^{-1})$, proving the separation and, from bounded gap support, both uniform second moments.

**Coupling the preparations.** At each $x$ match occurrence indices by the paired construction. The sets of eligible indices differ only where a location is within $C/D$ of one of the four band endpoints. Counting gives $O(1)$ such indices, whereas both eligible counts are comparable to $D\sqrt\epsilon$. For spectrum $i$, give each eligible occurrence weight $w_i(j)=(x+g_{i,j}^2)^{-1}$ and each ineligible one weight zero. At common eligible indices the weight difference is $O(D^{-1})$, so $\sum_j|w_0(j)-w_1(j)|=O(1)$ including eligibility changes. The normalizations are comparable to $D\sqrt\epsilon$. The total variation of the normalized index distributions is therefore $O((D\sqrt\epsilon)^{-1})$. Couple them on the common mass at each index. A matched pair has angle difference $O(D^{-1})$ and squared-overlap deficit at most $C B/D^2$ for its $B$ pure copies, by $1-u^B\le B(1-u)$ for $0\le u\le1$. Unmatched blocks have deficit at most one.

Couple all scales identically and use independent occurrence-index couplings conditional on them. If $u_i$ are the squared overlaps between the coupled pure blocks, the trace distance of their tensor products is $\sqrt{1-\prod_i u_i}\le\sqrt{\sum_i(1-u_i)}$. A measurement at the shared recorded scales cannot increase this distance. Mixing over coupled records and applying Jensen's inequality gives the displayed total variation bound. This estimate allows collective measurements across blocks.

Finally, choose the nearer of $\mu_0,\mu_1$ in $W_1$ to an arbitrary estimate. By the triangle inequality the loss on a misclassification is at least half their separation. Equal-prior testing has mean error at least $(1-\operatorname{TV})/2$, which gives the asserted constant lower bound by choosing $c_0$ small. In the stated schedule, $N/(D\sqrt\epsilon)=O(T^{3/4}/D)=o(1)$. Uniformly consistent recovery over this model class thus requires total copy budget of at least order $D_T^2$. The classical exact-reference scheme at the same heights uses one supplied reference query per observation and achieves the $N^{-1/4}$ error rate. This comparison quantifies the information supplied by the reference set. The lower bound concerns the class of unknown spectra with the common counting law.

### Sample size with exact labelled ordinates {#ou-zeta-joint-gap-labelled-threshold}

In the unknown-spectrum model just considered, grant the observer the exact sampled ordinate and its integer occurrence label, along with the scale, but no reference query. Put $D=D_T=T\log T/(2\pi)$, $\rho=\rho_T$, and $\ell=T^{-1/2}$ as in the finite-height transfer. On the fixed positive compacts, $\rho$ is uniformly positive and smooth. The observation design uses independent uniform scales on $[a,b]$ and the same band $J=[\epsilon,2\epsilon]$ and normalized resolvent weights. Suppose the cumulative count discrepancy is bounded by a fixed constant and all consecutive ordinate gaps in the enlarged compact are at most $C/D$. For $D\sqrt\epsilon\to\infty$, uniform consistency for the joint cell-normalized gap law is possible with exact labelled data whenever $N^2/D\to\infty$. In the schedule $\epsilon\asymp N^{-1}$, it requires $N^2/D\to\infty$.

The lower bound holds already for simple spectra whose gaps are bounded below by $c/D$. In particular, for $N\lesssim\sqrt T$ and $\epsilon\asymp N^{-1}$, even exact labelled observations have risk bounded away from zero. Any collective measurement on any number of copies of the canonical states in the preceding model has the same lower bound, since the states can be prepared from those exact observations. The supplied reference query changes the attainable accuracy in this regime.

**Four-point construction.** Use the coordinate $H(h)=D\int_{h_{\rm left}}^h\rho(z)\,dz$ and retain complete blocks of four consecutive integer coordinates $4k,\ldots,4k+3$ interior to its range in the enlarged compact. Fix $0<\alpha<1/4$ and take independent equiprobable signs $\sigma_k=\pm1$. In both models the first and fourth coordinates are exact integers. The two middle coordinates in model 0 are $4k+1+\alpha\sigma_k$ and $4k+2+\alpha\sigma_k$, while in model 1 they are $4k+1+\alpha\sigma_k$ and $4k+2-\alpha\sigma_k$. The ordinates are the inverse images under $H$. Use the same integer origin and, if needed, the same spectrum outside the retained interval. In either model the points are strictly ordered, with successive coordinate gaps in $[1-2\alpha,1+2\alpha]$. Their ordinate displacements from the nominal grid are $O(D^{-1})$, their ordinate gaps lie in $[c/D,C/D]$, and the cumulative counting error is $O(1)$ uniformly in the signs.

For a coordinate gap $v_j=H(h_{j+1})-H(h_j)$, the sum of $|v_j-1|$ over the four gaps starting at a complete block is exactly $2\alpha$ in model 0 and $4\alpha$ in model 1. The outer integer gap to the next block contributes zero. In every target cell $A$ of length comparable to $\ell$, the count $n_A=D\int_A\rho+O(1)$ is of order $D\ell$, and all but at most six left labels belong to complete four-gap blocks. Writing $m_A$ for the sample mean of scaled gaps there, telescoping gives $m_A=(D|A|+O(1))/n_A$. Also $D(h_{j+1}-h_j)=v_j/\rho(h_j)+O(D^{-1})$ by smoothness. It follows that every normalized gap differs from $v_j$ by at most $C(\ell+(D\ell)^{-1})$. The joint target expectation of the 1-Lipschitz test $F(x,s)=|s-1|$ is therefore $\alpha/2+O(\ell+(D\ell)^{-1})$ in model 0 and $\alpha+O(\ell+(D\ell)^{-1})$ in model 1, uniformly in the signs. The two sets of target laws are separated by at least $\alpha/4$ for large $T$.

**Lower bound for sampling.** Conditional on a spectrum and $x$, compare its index sampling law with the nominal grid law, retaining the same integer labels. The band $K=\{u>0:((1-u^2)/(1+u^2))^2\in J\}$ has two components of length comparable to $\sqrt\epsilon$, at distances of order $\sqrt\epsilon$ from $1$. This follows from $u=\sqrt{(1-m)/(1+m)}$ for $m\in\pm[\sqrt\epsilon,\sqrt{2\epsilon}]$. The weight $w(x,h)=(x+h^2)^{-1}$ and its ordinate derivative are bounded uniformly on the fixed positive compacts, independently of the bandwidth. With displacements $O(D^{-1})$, at most $O(1)$ labels per scale change eligibility at one of the four endpoints. The total unnormalized weight difference is $O(1)$ and each normalization is comparable to $D\sqrt\epsilon$ by the counting bound. Thus the conditional index laws have total variation at most $C/(D\sqrt\epsilon)$. Couple the scale and index selections in each trial and return the actual ordinate of the selected index in both experiments. The resulting joint data law differs by at most $CN/(D\sqrt\epsilon)$ from the experiment in which the indices and scales are sampled from the nominal grid independently of all signs.

In that nominal experiment the marginal probability of any one index is at most $C/D$. Indeed eligibility restricts $x$ to a set of length $O(\sqrt\epsilon)$ in $h_j^2K^{-2}$ and the conditional probability is at most $C/(D\sqrt\epsilon)$. Each four-index block therefore has mass at most $C/D$. With independent nominal trials, the probability that two trials select the same block is bounded above by $CN(N-1)/D$. Moreover if $CN/D\le1/2$, the probability of all distinct blocks is bounded below by $\prod_{r=0}^{N-1}(1-Cr/D)\ge\exp(-CN^2/D)$. Conditional on the nominal scales and indices with distinct blocks, the exact returned ordinates are independent and have identical marginal laws in both models. Each middle coordinate takes its two perturbed values with equal probability and the outer coordinates are fixed. Consequently, for the two actual mixture data laws,
$$
 \operatorname{TV}(P_0^{(N)},P_1^{(N)})\le C\left(\frac{N}{D\sqrt\epsilon}+\frac{N(N-1)}D\right),
 \qquad 1-\operatorname{TV}(P_0^{(N)},P_1^{(N)})\ge e^{-CN^2/D}-\frac{CN}{D\sqrt\epsilon}\quad (CN/D\le1/2).
$$
Given any estimator, threshold its expectation of $F$ at $3\alpha/4$. On a wrong model decision its $W_1$ loss is at least $\alpha/8$ for large $T$. Testing the equally weighted priors has error at least $(1-\operatorname{TV})/2$, giving a lower bound on worst-case risk. When $N^2/D$ is bounded and $\epsilon\asymp1/N$, the second term in the exponential bound tends to zero. For the finite-height schedule $N\lesssim\sqrt T$, the two terms in the upper bound for total variation both tend to zero. The canonical qubit angle depends only on $x,h_j$, so a common probability kernel from the exact record simulates any of the quantum measurement data, with arbitrary numbers of copies.

**Estimator from adjacent labels.** Let $C_\rho(x)=\int_{\sqrt xK}\rho(h)/(x+h^2)\,dh\asymp\sqrt\epsilon$. Integration against the two band intervals, using the bounded cumulative count error and the bounded variation of the resolvent there, gives $Z(x)=D C_\rho(x)+O(1)$ for the exact normalization. Define the known function
$$
 q(h)=\frac1{b-a}\int_a^b\frac{\mathbf1_{h\in\sqrt xK}}{D C_\rho(x)(x+h^2)}\,dx.
$$
For the true marginal probability of label $j$ we have $p_j=q(h_j)(1+O((D\sqrt\epsilon)^{-1}))$. All $p_j\le C/D$ by the same scale restriction. For $h$ in $[\sqrt a,\sqrt b]$ or within $C/D$ of it, $q(h)\asymp D^{-1}$, since the two components of $h^2K^{-2}$ lie on opposite sides of $h^2$, with lengths and offsets of order $\sqrt\epsilon$. At least one has intersection of length comparable to $\sqrt\epsilon$ with $[a,b]$, including at the boundary when $D\sqrt\epsilon$ is large.

Drop the at most two cells crossing the ends of $[\sqrt a,\sqrt b]$, whose target mass is $O(\ell)$. For a retained cell $A$ define $w_A=|A^2|/(b-a)$, $n_A^*=D\int_A\rho$, and $\overline\rho_A=|A|^{-1}\int_A\rho$, where $A^2=\{h^2:h\in A\}$. If $h_j$ lies there put $a_j=w_A/n_A^*$ and $y_j=(x_A,\overline\rho_A D(h_{j+1}-h_j))$, where $x_A$ is the squared midpoint. Then $a_j\le C/D$ and the $y_j$ have bounded support. The finite measure $\nu^*=\sum_j a_j\delta_{y_j}$ differs in every bounded unit Lipschitz test from the target by $O(\ell+(D\ell)^{-1})$: move the scale within its cell, use $n_A=n_A^*+O(1)$ and $m_A=\overline\rho_A^{-1}(1+O((D\ell)^{-1}))$, and account for the discarded mass.

Split the $N$ exact labelled data into independent groups of sizes $n_1,n_2\asymp N$. For each pair of samples from the first and second group with labels $j,k=j+1$ and $h_j$ in a retained cell, give the observed feature $y_j$ mass $a_j/(n_1n_2 q(h_j)q(h_k))$. Sum these to a positive measure $\widehat\nu$. All weights are known from the observed points and smooth density. The next ordinate of a retained label lies within $C/D$ of the target interval, so both denominators are bounded below by $c/D$. Its expected integral of a bounded test $f$ is $\sum_j a_j f(y_j)p_jp_{j+1}/(q(h_j)q(h_{j+1}))$, whose difference from $\nu^*(f)$ is at most $C\|f\|_\infty/(D\sqrt\epsilon)$.

The pair kernel before the division by $n_1n_2$ has magnitude $O(D)\|f\|_\infty$ and is nonzero with probability at most $C/D$. Its second moment is $O(D)\|f\|_\infty^2$. Given either sample, its mean is bounded by $C\|f\|_\infty$, since the one adjacent label has probability at most $C/D$. Disjoint pairs in the variance expansion are independent, while the covariance for pairs sharing one sample is the variance of this conditional mean. Counting these terms yields
$$
 \operatorname{Var}(\widehat\nu(f))\le C\|f\|_\infty^2\left(\frac{D}{n_1n_2}+\frac1{n_1}+\frac1{n_2}\right).
$$
Normalize the measure when its mass is at least one half and return a fixed probability measure on the compact otherwise. The constant test gives uniform convergence in probability of the mass to one. On this fixed compact the 1-Lipschitz functions vanishing at a fixed point have a finite uniform $\delta$-net for every $\delta>0$. The bias and variance bounds, applied to its members and the mass, give convergence in probability of the joint $W_1$ loss to zero uniformly when $D/N^2\to0$, $D\sqrt\epsilon\to\infty$ and $D\ell\to\infty$. Bounded support upgrades this to convergence in expectation. In particular, for $\epsilon\asymp N^{-1}$ and $N=o(D^2)$ the matching labelled sample-size condition is $N/\sqrt D\to\infty$. The lower bound applies to unknown spectra with the prescribed counting law, and the estimator uses the granted exact integer labels.

### Higher-order obstruction without occurrence labels {#ou-zeta-joint-gap-unlabelled-parity}

If the exact ordinate is supplied without its integer occurrence label, the same counting-law class permits additional sampling obstructions. For each fixed integer $m\ge2$, there is a class of simple spectra with cumulative count discrepancy bounded by a constant depending on $m$, and gaps in $[c_m/D,C_m/D]$, for which uniform joint gap recovery has risk bounded below by a positive constant when
$$
 \frac{N}{D\sqrt\epsilon}+\frac{N^m}{D^{m-1}}\longrightarrow0.
$$
The scale, bandwidth, weights, and $D=D_T$, $\rho=\rho_T$, $\ell=T^{-1/2}$ are the same as above. At fixed sufficiently narrow bandwidth this gives an obstruction at $N=o(D^{1-1/m})$ for each $m$, with a separate class and constants for each $m$.

**Parity priors.** In the coordinate $H(h)=D\int_{h_{\rm left}}^h\rho(z)\,dz$, use complete blocks $[kM,(k+1)M)$ in the enlarged compact, where $M=m+2$ and $L=3M/4$. Include fixed points at $kM$ and $kM+L$. For $r=1,\ldots,m$, include one of two positions $kM+u_r$ or $kM+v_r$, where
$$
 u_r=\frac{rL}{m+1},\qquad v_r=L+\frac{r(M-L)}{m+1}.
$$
A bit $b_r$ selects $u_r$ for value one and $v_r$ for value zero. In prior 0 the vector is uniformly distributed on even parity and in prior 1 on odd parity, independently between blocks. Both priors put exactly $M$ points per period of length $M$. Their candidate sites are at least $d_m=\min(L,M-L)/(m+1)>0$ apart. The fixed point starting the next block closes the exterior interval. Thus consecutive coordinate gaps lie between $d_m$ and $L$, and the cumulative count differs from $H$ by $O_m(1)$. Inverting $H$ gives the stated ordinate gap bounds. Incomplete outer periods can use a common fixed arrangement, with the target and band ranges in the interior.

The coordinate gap of length $L$ between the two fixed points occurs exactly when all bits are zero. For a nonempty central interval each of its gaps is at most $L-d_m$, and all exterior gaps are at most $M-L$. With $\Delta=\min(d_m,2L-M)>0$, define $f(s)=(s-(L-\Delta/2))_+$. Applied to coordinate gaps it is zero except at an empty central interval, where it equals $\Delta/2$. The latter event has probability $2^{-(m-1)}$ in prior 0 and probability zero in prior 1.

For target cell $A$ use the equal-weight law of gaps with left endpoint in $A$, scaled by $D$ and divided by their sample mean $m_A$, at each scale $x$ with $\sqrt x\in A$. Its count is $n_A=D\int_A\rho+O_m(1)\asymp D\ell$. Telescoping gives $m_A=(D|A|+O_m(1))/n_A$. The mean value theorem and uniform smoothness of $\rho$ show that each cell-normalized gap differs from its $H$-coordinate gap by $O_m(\ell+(D\ell)^{-1})$. The joint test $F(x,s)=f(s)$ is 1-Lipschitz for the cost $|x-x'|+|s-s'|$.

In prior 1 the target expectation of $F$ tends to zero uniformly. In prior 0, write $w_A=|[a,b]\cap A^2|/(b-a)$ for the deterministic scale mass of a cell and replace $n_A$ by $n_A^*=D\int_A\rho$, with total error $O_m((D\ell)^{-1})$. Each block-start fixed point belongs to a deterministic cell and contributes its empty-central indicator times the weight $w_A/n_A^*$ and $\Delta/2$. These weights are $O_m(D^{-1})$ and sum to $1/M+O_m((D\ell)^{-1})$, since the number of block starts in $A$ is $n_A^*/M+O(1)$. The indicators are independent across blocks. Their weighted sum has variance $O_m(D^{-1})$. Consequently the target expectation converges in probability to $c_*=(\Delta/2)2^{-(m-1)}/M>0$.

**Observation law.** Use a nominal spectrum with all the variable sites chosen exterior, and index both nominal and actual sites by block and slot. These auxiliary identifiers are independent of the bits when sampled from the nominal spectrum. Actual locations with the same identifier are displaced by $O_m(D^{-1})$. At each scale the four band endpoints change the eligibility of at most $O_m(1)$ identifiers. The derivative of the resolvent weight is bounded on the fixed compacts, so the total unnormalized weight difference is $O_m(1)$ and the normalizations are comparable to $D\sqrt\epsilon$. Coupling index selections with the nominal experiment changes the joint law by at most $C_mN/(D\sqrt\epsilon)$, when the actual ordinate of the selected slot is returned in both experiments.

In the nominal experiment each block has marginal sampling probability at most $C_m/D$. Each of its finitely many sites restricts the possible scales to an interval union of length $O(\sqrt\epsilon)$, with conditional sampling probability $O((D\sqrt\epsilon)^{-1})$. For any fixed $m$ trials the probability that their independent nominal block selections coincide is at most $(C_m/D)^{m-1}$, by summing the $m$th powers of the block masses. The probability of any block being sampled in at least $m$ distinct variable slots is thus at most $C_mN^m/D^{m-1}$.

Conditional on all nominal scales and identifiers outside this event, each block reveals a proper subset of its parity bits. Under either parity, every proper subset has the same uniform product law, since each assignment to those bits has the same number of completions of each parity. This also covers repeated observations of a slot. The returned ordinate vectors have identical conditional laws under the two priors. The auxiliary slot identifier specifies the variable being sampled. The true integer rank of a point depends on the other bits. The experiment here gives only the scales and exact ordinates. Taking the common part of the nominal laws and the two approximation errors yields
$$
 \operatorname{TV}(P_0^{(N)},P_1^{(N)})\le C_m\left(\frac{N}{D\sqrt\epsilon}+\frac{N^m}{D^{m-1}}\right).
$$
Threshold an estimate's $F$-expectation at $c_*/2$. A wrong decision incurs $W_1$ loss at least $c_*/4$ for large $T$, except on the prior-0 event of vanishing probability where the target expectation falls below $3c_*/4$. Equal-prior testing has average error at least $(1-\operatorname{TV})/2$. This gives the worst-case risk lower bound. Exact ordinates and scales determine the canonical states, so their collective quantum readout obeys the same lower bound for arbitrary copy counts. For shrinking bands the normalization term in the displayed condition remains part of the bound.

### Recovery by bounded-order coincidences {#ou-zeta-joint-gap-unlabelled-estimator}

For the unknown simple spectra with common cumulative count bound and fixed known gaps in $[c/D,C/D]$, put $R=\lfloor C/c\rfloor+1$. The exact unlabelled ordinate experiment admits uniform joint $W_1$ recovery when
$$
 D\sqrt\epsilon\longrightarrow\infty,\qquad \frac{N^R}{D^{R-1}}\longrightarrow\infty.
$$
The assumptions on compacts, independent scales, density, and the narrow reciprocal band are those of the two preceding sampling results. Use a half-open convention for cells, including the final endpoint. All constants in the spectrum class are common. The upper bound uses the absence of intermediate points to express consecutive gaps through a finite alternating sum of tuple measures.

**Marginal weights and target.** Use the known $q(h)$ from the labelled estimator. Explicitly, for $K=\{u>0:((1-u^2)/(1+u^2))^2\in J\}$ the two components of $h^2K^{-2}$ lie on opposite sides of $h^2$ and have lengths and offsets comparable to $\sqrt\epsilon$ on the fixed compact. This follows by writing $u=\sqrt{(1-s)/(1+s)}$ for $s\in\pm[\sqrt\epsilon,\sqrt{2\epsilon}]$. Choose the narrow band so the maximum offset is smaller than $(b-a)/4$. If $h$ is within $C/D$ of $[\sqrt a,\sqrt b]$, at least one component intersects the scale range in an interval of length comparable to $\sqrt\epsilon$, because $D\sqrt\epsilon\to\infty$. Every eligibility set has length $O(\sqrt\epsilon)$, and $C_\rho(x)\asymp\sqrt\epsilon$ by the resolvent and positive density bounds. Integration against the bounded-discrepancy count yields the actual normalization $D C_\rho(x)+O(1)$. Thus $p(h)=q(h)(1+O((D\sqrt\epsilon)^{-1}))$, $p(h)\le C_1/D$ everywhere, and $q(h)\asymp D^{-1}$ on the specified target neighbourhood.

The joint target has uniform scale $x$ and, for $\sqrt x\in A$, the equal-weight law of the gaps starting in cell $A$, scaled by $D$ and divided by their sample mean $m_A$. Drop the at most two partial boundary cells of total mass $O(\ell)$. For a retained cell let $w_A=|A^2|/(b-a)$, $n_A^*=D\int_A\rho$, $\bar\rho_A=|A|^{-1}\int_A\rho$, and $x_A$ be its squared midpoint. Assign a genuine consecutive pair $h,h'$ starting in $A$ the mass $a(h)=w_A/n_A^*$ and feature $y(h,h')=(x_A,\bar\rho_A D(h'-h))$. Moving the scale to $x_A$ costs $O(\ell)$, and the true count and mean satisfy $n_A=n_A^*+O(1)$ and $m_A=\bar\rho_A^{-1}(1+O((D\ell)^{-1}))$ by telescoping. The measure $\nu^*$ of these weighted genuine gaps consequently differs from the target on bounded unit Lipschitz tests by $O(\ell+(D\ell)^{-1})$. The weights are $O(D^{-1})$ and the features have common bounded support.

**Inclusion–exclusion.** Consider any pair $h<h'$ with $h$ in a retained cell and $h'-h\le C/D$. The number $t$ of intermediate spectrum points satisfies $(t+1)c\le C$, so $t\le R-2$, and
$$
 \mathbf1_{h,h'\,\text{consecutive}}=\sum_{k=0}^{R-2}(-1)^k\binom{t}{k}.
$$
All genuine gaps are included by the upper gap bound. For $0\le k\le R-2$, let $\nu_k$ sum $a(h)\delta_{y(h,h')}$ over all increasing $(k+2)$-tuples of distinct spectrum points with endpoints $h,h'$ in this range. A pair occurs exactly $\binom{t}{k}$ times, hence $\nu^*=\sum_{k=0}^{R-2}(-1)^k\nu_k$. Each $\nu_k$ has mass $O_R(1)$ because there are $O(D)$ possible first points and only a bounded number of tuples per first point by the lower gap bound.

**Tuple estimator.** Split the exact unlabelled samples into $R$ independent groups of sizes $n_i\asymp N$. For order $r=k+2$, take all choices of one sample from each of the first $r$ groups. Accept a tuple when its coordinates $z_0,\ldots,z_{r-1}$ in group order are strictly increasing, $z_0$ lies in a retained cell, and its span is at most $C/D$. Assign the feature $y(z_0,z_{r-1})$ mass
$$
 \frac{a(z_0)}{\prod_{i=1}^{r} n_i\ \prod_{i=0}^{r-1}q(z_i)}.
$$
Their sum is a positive measure $\widehat\nu_k$. All accepted coordinates are within $C/D$ of the target interval, where every denominator $q$ is comparable to $1/D$. Independence gives expectation $\sum a(z_0)f(y(z_0,z_{r-1}))\prod_i p(z_i)/q(z_i)$ for a bounded test $f$, summed over allowed spectrum tuples. Hence the bias against $\nu_k(f)$ is $O_R(\|f\|_\infty/(D\sqrt\epsilon))$, and its expected mass is bounded.

Before division by $\prod_i n_i$, the kernel has magnitude at most $C_R D^{r-1}\|f\|_\infty$. Disjoint sample choices in the variance expansion are independent. If two tuples share $t$ sample indices, $1\le t\le r$, both kernels being nonzero confines the $2r-t-1$ other draws within distance $C/D$ of one shared point. The interval contains at most $O_R(1)$ possible spectrum points. Conditional on that shared draw, the other independent draws have probability at most $C_R/D$ each of lying there. The absolute expected product is consequently at most $C_R D^{t-1}\|f\|_\infty^2$. The product of the expectations is bounded as well. There are $O_R(N^{2r-t})$ such pairs of sample choices. Dividing by the squared group-size product yields
$$
 \operatorname{Var}(\widehat\nu_k(f))\le C_R\|f\|_\infty^2\sum_{t=1}^r\frac{D^{t-1}}{N^t}.
$$
If $N\le D$, all terms for $t\le R$ are at most $D^{R-1}/N^R$. If $N>D$ they are at most $1/N$. Thus the displayed conditions make every bias and variance vanish.

**Probability output.** The signed estimate $\widehat\nu=\sum_{k=0}^{R-2}(-1)^k\widehat\nu_k$ has expected total variation bounded by the sum of the positive expected masses. For every bounded unit Lipschitz test its error against the target tends uniformly to zero in probability. To make this uniform over all such tests, first bound the signed total variation by an arbitrarily large fixed constant with high probability using Markov's inequality. Then use a finite uniform-norm net of the bounded unit Lipschitz functions on the fixed compact, and the pointwise error bounds on that net. This gives $d_{\rm BL}(\widehat\nu,\mu)\to0$ uniformly in probability, where $d_{\rm BL}$ takes the supremum over $\|f\|_\infty\le1$ and $\operatorname{Lip}(f)\le1$.

Choose a deterministic finite $1/T$-net of probability laws on this compact in $W_1$, and output a law from the net minimizing its $d_{\rm BL}$ distance to $\widehat\nu$, with fixed tie-breaking. The criterion is measurable by taking the supremum over a countable dense test set. The triangle inequality yields $d_{\rm BL}(\widehat\mu,\mu)\le2d_{\rm BL}(\widehat\nu,\mu)+1/T$. Between probabilities on this compact, $W_1$ is at most $\max(1,\operatorname{diam})d_{\rm BL}$ by subtracting a fixed-point value from the Lipschitz transport test and rescaling. The risk hence tends uniformly to zero in probability and in expectation by bounded diameter. At finite sample sizes before the stated positivity and group-size conditions hold, use a fixed probability law. This gives a finite-order sufficient condition determined by the ratio of the two gap bounds.

### A finite prime-power reference query {#ou-zeta-joint-gap-prime-reference}

The classical synthetic-ordinate experiment of the [finite-height transfer](appendix-g-arc-body-reflection-quotient.md#ou-zeta-finite-height-gap-transfer) can obtain its approximate reference queries from prime powers. Use the frozen classical RH theorem, so the signed ordinates of the nontrivial zeros are real, counted with multiplicity. For $0<\delta\le1$, put $\Delta=\delta/\log T$ and choose an integer $k\ge2$ of order $O(\log\log T)$ as below. The following construction uses the von Mangoldt values up to $X=T^{16k/\delta}$ and the known analytic terms of the explicit formula. It approximates nearest-zero distance at each height in a fixed positive scaled compact to error at most $\Delta$.

**Positive spectral test.** Set $s=8/\Delta$, $\psi(v)=\operatorname{sinc}^{2k}(sv)$, where $\operatorname{sinc}(u)=\sin u/u$ with value one at zero, and $P_y(z)=(\psi(z-y)+\psi(z+y))/2$. Symmetry gives $S(y)=\sum_\gamma P_y(\gamma)=\sum_\gamma\psi(\gamma-y)\ge0$. The even entire test decays as $O((1+|\Re z|)^{-2k})$ in each fixed horizontal strip. With angular Fourier convention $\widehat h(u)=\int_{\mathbb R}h(v)e^{-iuv}\,dv$, its transform is supported on $[-2ks,2ks]$ by convolution of the uniform interval densities. The [Guinand–Weil explicit formula](appendix-c.md#ou-overlapping-prime-power-windows) gives
$$
 S(y)=P_y(i/2)+P_y(-i/2)+\frac1{2\pi}\int_{\mathbb R}P_y(v)\left[\Re\frac{\Gamma'}{\Gamma}(1/4+iv/2)-\log\pi\right]dv
 -\frac1\pi\sum_{2\le n\le e^{2ks}}\frac{\Lambda(n)}{\sqrt n}\widehat P_y(\log n).
$$
The integral converges by the strip decay and the logarithmic growth of the digamma factor. All arithmetic data in the finite sum have $n\le X$, and the remaining terms are known functions of the test parameters. The construction permits their evaluation to fixed absolute accuracy.

**Threshold and local grid.** Riemann–von Mangoldt and symmetry give $O(\log(3+|u|))$ signed ordinate occurrences per real unit interval $[u,u+1]$. If every zero is at distance at least $\Delta$ from a center $y$ in the scaled compact enlarged by a bounded amount, then the shell of radius one and the successive unit shells give
$$
 S(y)\le C\log T\,8^{-2k}+Cs^{-2k}\sum_{j\ge1}\log(3+T+j)j^{-2k}\le C'\log T\,8^{-2k}.
$$
For $k\ge2$ the series bound follows from $\log(3+T+j)\le\log(3+T)+\log(1+j)$ and the summable fourth-power tail. Choose $k$ so the final bound is at most $1/4$. Conversely, if some zero is within $1/(s\sqrt k)$ of $y$, its contribution is at least $(1-1/(6k))^{2k}\ge2/3$ by the sine bound and Bernoulli's inequality. Nonnegativity uses RH. Evaluation of $S(y)$ with absolute error at most $1/12$ and threshold $1/2$ therefore flags every center within $1/(s\sqrt k)$ of a zero, and every flag lies within $\Delta$ of a zero.

The counting formula gives a fixed $H>0$ such that both intervals $(t-H,t)$ and $(t,t+H)$ contain a positive zero uniformly for $t$ in the fixed positive scaled compact and all sufficiently large $T$. Indeed the length-$H$ main-term increment is $(H/(2\pi)+o(1))\log T$, so choose $H/(2\pi)$ greater than the sum of the constants in the two counting remainders. Scan a grid of mesh at most $1/(s\sqrt k)$ in $[t-H-1,t+H+1]$, with endpoints included. The two threshold implications show that the minimum distance from $t$ to a flag differs from nearest-zero distance by at most $\Delta$. The grid has $O((\log T)\sqrt k/\delta)$ centers. All evaluations reuse the same finite prime-power data.

**Reflected-angle observation.** Set $D_T=T\log T/(2\pi)$ and $\rho_T(h)=1+\log(h/(2\pi))/\log T$, which is uniformly bounded above and below on the fixed positive compacts for large $T$. For $K=\{u>0:((1-u^2)/(1+u^2))^2\in[\epsilon,2\epsilon]\}$ its two intervals have lengths comparable to $\sqrt\epsilon$. Consequently $C_{T,\rho}(x)=\int_{\sqrt xK}\rho_T(g)/(x+g^2)\,dg\asymp\sqrt\epsilon$. In the synthetic experiment draw $x,g$ as in the finite-height transfer, with $g$ in the reciprocal band $\sqrt xK$ and density $\rho_T(g)/[(x+g^2)C_{T,\rho}(x)]$. Put $h_0=x/g$ and $t=T h_0$. Since $K$ is reciprocal-invariant, $h_0$ is eligible. The canonical angle $\theta_h(x)=\arcsin((x-h^2)/(x+h^2))$ is decreasing for positive $h$ with derivative $-2\sqrt x/(x+h^2)$, and $\theta_{h_0}=-\theta_g$. If $h_0$ is farther than $H/T$ from the four band endpoints, both adjacent zeros on either side of $h_0$ are eligible. The exact reflected minimum is then the minimum over all positive zeros. Replace it by the minimum of $|\theta_g(x)+\theta_{y/T}(x)|$ over flags in the grid about $t$. The true minimizing point has a flag within $\Delta$, and every flag is within $\Delta$ of a real zero. Monotonicity and the bounded derivative on the compact bound the resulting angular error by $C\Delta/T$.

Take the same sufficiently narrow band $0<\epsilon<1/4$ with $T\sqrt\epsilon$ sufficiently large. The conditional synthetic density is bounded by $C/\sqrt\epsilon$, and the transformation $g\mapsto x/g$ has bounded Jacobian and inverse Jacobian. Thus the probability of the four endpoint strips of width $H/T$ is $O(1/(T\sqrt\epsilon))$. Use the same finite query there, with bounded vertical cost in $d_*$. Multiplying angular residuals by $2\sqrt x\rho_T(\sqrt x)D_T$ gives pointwise error $O(D_T\Delta/T)=O(\delta)$ away from the strips. The additional observation-law error in the bounded logarithmic metric is at most
$$
 C\left(\delta+\frac1{T\sqrt\epsilon}\right).
$$
The coupling uses identical $x,g$ for both queries. The finite-height comparison in $d_*$ consequently has model error $\eta_{\rm model}\le C(\sqrt\epsilon+(T\epsilon)^{-1/2}+\delta+1/(T\sqrt\epsilon))$. With $\epsilon\asymp N^{-1}$, $N\lesssim T^{1/2}$ and $\delta=N^{-1/2}$, this is $O(N^{-1/2})$. The classical fit with smoothing $e\asymp N^{-1/4}$ retains its expected joint $W_1$ error $O(N^{-1/4})$. The required prime-power cutoff is $T^{O(\sqrt N\log\log T)}$. This is a finite data-access bound with exact analytic terms and fixed absolute query precision.

### An average query with polynomial prime cutoff {#ou-zeta-joint-gap-average-prime-reference}

At fixed accuracy $0<\eta\le1/4$, the synthetic-ordinate query admits a polynomial prime-power cutoff in $T$. For sufficiently large $T$ depending on $\eta$, the additional observation-law error in $d_*$ is at most $C(\eta+1/(T\sqrt\epsilon))$, with prime powers up to $T^{O(\eta^{-1}(1+\log(1/\eta)))}$. The improvement uses the random query location and the [integrated gap second moment](#ou-zeta-gap-wasserstein-tails).

At fixed $x$, the reciprocal target $h_0=x/g$ has density $\rho_T(x/h)/[(x+h^2)C_{T,\rho}(x)]$ on $\sqrt xK$, by its absolute Jacobian. This is bounded by $C/\sqrt\epsilon$. For fixed $h$, the possible scales lie in $h^2K^{-2}\cap[a,b]$, of total length $O(\sqrt\epsilon)$. Integrating over the uniform scale bounds the marginal density of $h_0$ by a constant. Thus $t=T h_0$ and each deterministic bounded translation of $t$ have density at most $C/T$ on a fixed enlarged scaled compact.

Write $d(h)$ for ordinary distance to the nearest scaled positive zero. A complete consecutive gap of length $L$ contributes $L^2/4$ to $\int d(h)\,dh$. The established second moment bounds $D_T\sum_j L_j^2$ on the enlarged compact, and the compact can be chosen to contain full gaps meeting the target. Hence $\mathbb E[(\log T)\operatorname{dist}(t,\{\gamma\})]\le C$. Markov's inequality gives probability $O(1/R)$ that the nearest zero is farther than $R/\log T$, for $R\ge1$. Exclude also the four band endpoint strips of width $H/T$, of probability $O(1/(T\sqrt\epsilon))$ as in the pointwise query. On the complement the unrestricted angular minimum agrees with the eligible minimum. If a zero is within $R/\log T$ and $R/\log T\le1$, the minimizing zero is within $C_0R/\log T$ by the uniform positive lower and upper angle derivative bounds on the compact containing both adjacent zeros.

Use the previous positive test $\psi(v)=\operatorname{sinc}^{2k}(sv)$, $S(y)=\sum_\gamma\psi(\gamma-y)$ with $\Delta=\eta/\log T$, $s=8/\Delta$, and evaluation error at most $1/12$. Every query center within $1/(s\sqrt k)$ of a zero is flagged at threshold $1/2$. Call a flag false if its distance to every zero is at least $\Delta$. On that event the separated sum is at least $5/12$. We bound its expectation for every deterministic translation $y$ of $t$ by $O(1)$.

Choose a fixed $C_1$ large enough that the support of $y$ is inside $[-C_1T/2,C_1T/2]$. There are $O(T\log T)$ signed occurrences with $|\gamma|\le C_1T$. The density bound gives their expected separated contribution at most
$$
 C\log T\int_{|v|\ge\Delta}\psi(v)\,dv
 \le C\log T\,\frac{2s^{-2k}\Delta^{1-2k}}{2k-1}\le C\eta\,8^{-2k}.
$$
For $|\gamma|>C_1T$, $|\gamma-y|\ge|\gamma|/2$. Dyadic shells and the zero count give $\sum_{|\gamma|>C_1T}|\gamma|^{-2k}\le C T^{1-2k}\log T$ uniformly for $k\ge2$ after taking $C_1\ge2$. Their expected contribution is at most $C(2/s)^{2k}T^{1-2k}\log T\le C\eta8^{-2k}$, since $\Delta/T\le1/4$. Markov's inequality therefore bounds the false-flag probability of each center by $C\eta8^{-2k}$.

Take $R=1/\eta$. Scan equally spaced centers with deterministic offsets in $[-C_0 R/\log T-\Delta,C_0 R/\log T+\Delta]$ relative to $t$, using the ceiling of the interval length times $s\sqrt k$ as the number of subintervals. For $T$ sufficiently large that $R/\log T\le1$, the offsets are bounded. There are $O(R\sqrt k/\eta)$ centers. The union bound makes the probability of any false flag at most $CR\sqrt k8^{-2k}$. Choose $k\ge2$ of order $O(1+\log(1/\eta))$ so this is at most $\eta$.

Outside the endpoint strips, the nearest-distance tail event and the false-flag event, the minimizing zero has a flagged center within $\Delta$ and every flag is within $\Delta$ of a positive zero. The minimum reflected residual over flags thus differs from the exact angular residual by $C\Delta/T$. If there is no flag, use value zero. Coupling at the same synthetic $x,g$, multiplication by $2\sqrt x\rho_T(\sqrt x)D_T$ costs $O(\eta)$ on the good event in $d_*$, and the bounded vertical cost controls the exceptional probability $O(\eta+1/(T\sqrt\epsilon))$. The same prime list suffices for all grid centers, with cutoff $T^{16k/\eta}$. Together with the uniform query this gives the smaller exponent $O(\eta^{-1}\min(\log\log T,1+\log(1/\eta)))$ when the stated size conditions hold.

### Sharp sample hierarchy for fixed gap ratios {#ou-zeta-joint-gap-sharp-hierarchy}

For every fixed integer $m\ge2$ there are fixed bounds $0<c<C$ with $\lfloor C/c\rfloor+1=m$, and a common bounded count discrepancy, such that the exact unlabelled simple-spectrum model has uniform consistency at fixed sufficiently narrow bandwidth if and only if $N^m/D^{m-1}\to\infty$. The sufficiency follows from [bounded-order coincidences](#ou-zeta-joint-gap-unlabelled-estimator). The necessity uses a parity-sensitive consecutive gap with precisely that gap ratio.

**Geometry for $m\ge3$.** Put $\tau=1/8$, $\sigma=1/4$, $L=m-1$, $B=m+1+2\tau$, $E=L+\sigma$, $P=B+E$ and $M=m+2$. Use a half-open period $[0,P)$ with anchors $0,B$. The left endpoint slot selects $1+\tau$ for bit zero and $1$ for bit one. The right endpoint slot selects $m+\tau$ for bit zero and $m+2\tau$ for bit one. For $r=1,\ldots,m-2$, slot $r$ selects $B+r$ for bit zero and $1+\tau+r$ for bit one. Each configuration has $M$ sites. Different simultaneously possible sites are separated by at least one. The central interval between endpoint slots has length at most $L+2\tau$, the exterior interval from $B$ to the next anchor has length $E$, and each anchor-to-endpoint gap is at most $1+\tau$. Thus all actual gaps lie in $[1,L+1/4]$, including across periods.

Scale the period and sites by $\lambda=M/P$, giving $M$ points per $H$-coordinate period of length $M$. Use independent uniform even or odd parity bit vectors in complete periods as in the earlier parity construction. Incomplete outer periods can use the same fixed bit configuration in both priors, outside the band and target ranges. The discrepancy is $O_m(1)$. Since $\rho_T\to1$ uniformly on the fixed compact, the $D$-scaled physical gaps lie in $[\lambda(1-\xi),\lambda(L+1/4)(1+\xi)]$ for sufficiently large $T$ and any fixed small $\xi>0$. Choose $\xi$ so $(L+1/4)(1+\xi)/(1-\xi)<m$. These endpoints give $c,C$ with $m-1<C/c<m$.

The unscaled gap of length $L$ occurs exactly between the two endpoint slots in the all-zero configuration. Indeed, if an interior point is present, each central gap is at most $L-1+\tau$. Otherwise the central gap is $L+\tau(b_{\rm left}+b_{\rm right})$. An empty exterior interval has length $L+\sigma$, and if split by a point its gaps are at most $L+\sigma-1$. Anchor-to-endpoint gaps are at most $1+\tau$. Hence every other gap differs from $L$ by at least $\tau$. The 1-Lipschitz bump $f(s)=(\lambda\tau/2-|s-\lambda L|)_+$ vanishes on all other coordinate gaps and equals $\lambda\tau/2$ on the distinguished gap.

The same cell normalization gives error $O_m(\ell+(D\ell)^{-1})$ per gap. In the odd prior the expected target test $F(x,s)=f(s)$ is uniformly $o(1)$. In the even prior the all-zero indicators are independent, of probability $2^{-(m-1)}$. Their gap-left coordinate in each period is deterministic when the indicator is one. Replacing each cell count by $n_A^*=D\int_A\rho_T$ assigns weight $w_A/n_A^*=O_m(1/D)$ to that deterministic left location. The number of such locations per cell is $n_A^*/M+O(1)$, so their weights sum to $1/M+O_m((D\ell)^{-1})$ and the variance of their weighted sum is $O_m(1/D)$. The target test converges in probability to $c_*=(\lambda\tau/2)2^{-(m-1)}/M>0$ in the even prior.

**Bounded collision intensity.** Use the nominal all-zero configuration and the same slot coupling as in the earlier parity lower bound. All displacements are $O_m(D^{-1})$, hence the actual experiment differs from its nominal-sampling surrogate by at most $C_mN/(D\sqrt\epsilon)$ in total variation. The nominal block masses $p_b$ satisfy $\max_b p_b\le C_m/D$. Given the nominal scale and slot record, the parity data laws agree whenever no block reveals all $m$ variable slots.

Suppose $N^m/D^{m-1}\le K_0$ along a subsequence with $N\to\infty$. Then $N/D\to0$. Poissonize the number of nominal trials with independent mean $2N$ so the block counts are independent Poisson variables of means $2Np_b$. For sufficiently small $Np_b$, the probability of count at least $m$ is at most $C_m(Np_b)^m$. Their sum is at most $C_mN^m/D^{m-1}$ by $\sum_b p_b^m\le(\max_b p_b)^{m-1}$. All these probabilities are at most one half for large $T$. The product of their complements is at least $\exp(-C_mN^m/D^{m-1})$, using $\log(1-u)\ge-2u$. Couple fixed-size and Poissonized samples as prefixes of one iid sequence. With probability tending to one the Poissonized count is at least $N$. Thus the probability that no block occurs $m$ times in the first $N$ trials is at least $\exp(-C_mK_0)-o(1)$. For bounded $N$ the earlier union bound gives probability tending to one.

On this event all conditional nominal data laws agree. At fixed bandwidth the nominal approximation errors vanish as $N/D\to0$, so the actual mixture laws have $1-\operatorname{TV}$ bounded below by a positive constant on the subsequence. Thresholding the estimate's $F$-expectation at $c_*/2$ gives a positive minimax expected $W_1$ loss by the target separation and equal-prior testing inequality. This proves necessity at bounded collision intensity.

For $m=2$, use the [four-point construction](#ou-zeta-joint-gap-labelled-threshold) with $0<\alpha<1/6$, so $(1+2\alpha)/(1-2\alpha)<2$. Uniform convergence of $\rho_T$ to one allows fixed gap bounds with $1<C/c<2$. The lower bound there applies at fixed bandwidth whenever $N^2/D$ stays bounded, even with occurrence labels. It consequently applies to unlabelled data. The inclusion–exclusion upper bound with $R=2$ supplies sufficiency. This completes the exact hierarchy in the constructed fixed gap-ratio classes.

### Direct gap-law reconstruction from prime powers {#ou-zeta-joint-gap-prime-quantiles}

Using classical RH and [finite-height normalization](appendix-g-arc-body-reflection-quotient.md#ou-zeta-finite-height-gap-transfer), the cell-normalized joint gap law $\mu_T=\mu_T^*$ defined there can be recovered from finite prime-power data by quantile projection. For sufficiently large $T$ and $T^{-1/2}\le\eta\le1$ the cutoff $X=T^{1/\eta}$ suffices for expected error $O(\eta)$ in joint $W_1$ with cost $|x-x'|+|s-s'|$. Use $D=D_T$, $\ell=T^{-1/2}$, $\rho=\rho_T$. The expectation here is over two randomly chosen endpoints of a reconstruction window.

**Smooth count.** Put $A=\log T/\eta$ and let $K_A(v)=3A\operatorname{sinc}^4(Av/4)/(8\pi)$. It is a nonnegative unit-mass kernel with angular frequency support $[-A,A]$, first absolute moment $O(A^{-1})$, and tail mass beyond $r$ at most $C\min(1,(Ar)^{-3})$ by scaling. For $P_t(z)=(K_A(z-t)+K_A(z+t))/2$, symmetry gives $S_A(t)=\sum_\gamma K_A(t-\gamma)=\sum_\gamma P_t(\gamma)$. The even entire test has fourth-power decay on horizontal strips, so the preceding explicit formula expresses $S_A(t)$ using prime powers up to $e^A$ and its known pole and gamma terms. Integrating the test over any finite interval of $t$ preserves support and decay, and gives the corresponding mass of the nonnegative density $S_A(t)$. These interval masses and their quantiles are determined by the finite arithmetic data.

**Count and ordered locations.** Fix positive $c_0<c_1<\sqrt a<\sqrt b<c_2<c_3$. Choose independent uniform endpoints $U\in[c_0T,c_1T]$, $V\in[c_2T,c_3T]$ and let $I=[U,V]$. The true count $n$ in $I$ is comparable to $T\log T$ by Riemann–von Mangoldt. Let $Z$ have density $K_A$ and let $Q$ be the sum over all signed zeros of the probabilities that $\gamma,\gamma+Z$ cross either endpoint. For $|\gamma|\le C_1T$ there are $O(T\log T)$ occurrences. Averaging an endpoint over its interval of length comparable to $T$, each crossing probability is at most $C\mathbb E|Z|/T$. For the other zeros, with $C_1$ sufficiently large, a crossing requires $|Z|\ge|\gamma|/2$, and their total crossing mass is bounded by $CA^{-3}\sum_{|\gamma|>C_1T}|\gamma|^{-3}=O(A^{-3}T^{-2}\log T)$ by the count and dyadic shells. Thus $\mathbb E Q=O(\log T/A)=O(\eta)$.

Write $\mu_0$ for the true count measure on $I$, $\nu_0$ for the distribution obtained by shifting each of its atoms by an independent kernel displacement and clipping to $I$ (averaged over the displacements), and $\nu=S_A(t)\mathbf1_I(t)dt$ with mass $M$. Then $\nu_0$ has mass $n$ and $W_1(\mu_0/n,\nu_0/n)\le C/A$. The outgoing inside masses clipped to the endpoints and the incoming outside masses account for the signed difference of $\nu_0,\nu$, so $\|\nu_0-\nu\|_{\rm TV}\le Q$ and $|M-n|\le Q$. Round $M$ to the nearest nonnegative integer $\widehat n$ with fixed ties. The probability $\widehat n\ne n$ is at most $2\mathbb E Q=O(\eta)$. On $\widehat n=n$, scaling to equal mass gives $\|\nu_0/n-\nu/M\|_{\rm TV}\le2Q/n$, and the window diameter is $O(T)$. Hence
$$
 W_1(\mu_0/n,\nu/M)\le C/A+CQ/\log T.
$$
For $M>0$ and $\widehat n\ge2$, take the sorted quantiles of $\nu/M$ at probabilities $(j-1/2)/\widehat n$. These minimize $W_1$ over empirical laws of $\widehat n$ equal masses: in one dimension the distance integrates absolute quantile differences, and each mass bin's optimal constant is its midpoint median. On correct count the true empirical law is admissible, so by the triangle inequality the fitted law is within twice the displayed bound of the true one. In increasing order with multiplicity, put $h_j=\gamma_j/T$, $\widehat h_j=\widehat\gamma_j/T$ and $S=\sum_j|h_j-\widehat h_j|$ on correct count. The quantile distance gives $S\le C(\log T/A+Q)$, hence $\mathbb E[\mathbf1_{\widehat n=n}S]\le C\eta$.

**Joint gap model.** Let $\chi_\ell$ be the continuous piecewise linear cutoff equal to one on $[\sqrt a+\ell,\sqrt b-\ell]$, zero outside $[\sqrt a,\sqrt b]$, with linear transitions. Set $a_\ell(h)=2h\chi_\ell(h)/[(b-a)\rho(h)]$ and $s_j=\rho(h_j)D(h_{j+1}-h_j)$. The true weighted finite measure is
$$
 \nu_{\rm gap}=D^{-1}\sum_{j<n}a_\ell(h_j)\delta_{(h_j^2,s_j)}.
$$
Its mass tends uniformly to one and its normalization differs from $\mu_T$ by $O(\ell+(T\ell)^{-1})$ in $W_1$. To see this, discard cells meeting a width-$\ell$ boundary strip. Their scale mass is $O(\ell)$ with conditional mean one, and empirical mass and first gap moment there are $O(\ell+1/T)$ by the count and telescoping (the maximum scaled ordinate gap is $O(1/T)$). In any remaining cell $A_0$, $n_{A_0}=D\int_{A_0}\rho+O(\log T)$ and the scaled-gap mean is $\bar\rho_{A_0}^{-1}(1+O((T\ell)^{-1}))$. Each weight $a_\ell(h_j)/D$ differs from $|A_0^2|/[(b-a)n_{A_0}]$ by relative $O(\ell+(T\ell)^{-1})$ using smoothness, and each $s_j$ differs by that same relative amount from the cell-normalized gap. Moving scale to the squared cell midpoint costs $O(\ell)$. Summing against unit Lipschitz tests vanishing at $(a,0)$ uses the unit cell means and the bounded weighted empirical first moment. The mass comparison and normalization cost the same order. This proves the claimed approximation.

Use the same formula with $\widehat h_j$ to form $\widehat\nu_{\rm gap}$, and return its normalized law $\widehat\mu_T$ if $M>0$, $\widehat n\ge2$ and its mass is at least one half. Otherwise return uniform scale and gap one. In every case the loss is bounded by a common constant, since $a_\ell,\rho$ are bounded and the estimated first gap moment is at most $C\sum_j(\widehat h_{j+1}-\widehat h_j)\le C$ by ordering and the fixed enclosing compact.

On correct count, let $w_j=a_\ell(h_j)/D$, $\widehat w_j=a_\ell(\widehat h_j)/D$, and $\Delta_w=\sum|w_j-\widehat w_j|$. The cutoff has Lipschitz constant $O(1/\ell)$, so $\Delta_w\le CS/(D\ell)$ and both weights are at most $C/D$. The gap feature difference satisfies $D^{-1}\sum|s_j-\widehat s_j|\le CS$ by summing the two endpoint errors and using the bounded Lipschitz density. The scale feature difference is at most $C|h_j-\widehat h_j|$. Common parts of the weights thus cost $O(S)$ against anchored unit Lipschitz tests. The true features obey $s_j\le C\log T$ by the maximum gap bound, so unmatched weights contribute at most $C\log T\Delta_w\le CS/(T\ell)$ on the true side. The estimated side also costs at most this plus $CS$, by $\widehat s_j\le s_j+|\widehat s_j-s_j|$. Including the horizontal costs and mass normalization gives $W_1(\widehat\mu_T,\nu_{\rm gap}/\nu_{\rm gap}(1))\le CS$ when estimated mass is at least one half. Otherwise $\Delta_w\ge1/4$ for large $T$, so the bounded fallback loss obeys the same estimate.

Taking expectations on correct count and using the bounded loss and $O(\eta)$ probability of wrong count proves
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T)\le C(\eta+\ell+(T\ell)^{-1})=O(\eta).
$$
The construction uses exact interval masses and quantiles of the finite-data density, with cutoff $e^A=T^{1/\eta}$.

[Precision of the prime-data reconstruction](appendix-g-prime-quantile-precision.md)

[Unlabelled gap recovery through interval voids](appendix-g-unlabelled-void-recovery.md)
