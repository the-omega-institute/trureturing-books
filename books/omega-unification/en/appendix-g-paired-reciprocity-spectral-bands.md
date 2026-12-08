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

For the lower bound, start with a symmetric list of distinct nonzero Cayley parameters strictly inside the permitted interval. Keep the even part $E(x)$ of its $Q_R$ and change the odd part to $xA_a(x^2)$, where $A_a(v)=\sum_{j=0}^{m-1}a_jv^j$. Near $a=0$, the degree and constant coefficient stay fixed. Opposite endpoint signs put one root in each of the original disjoint isolating intervals outside $[-1/\tau_0,1/\tau_0]$. Degree counting gives all roots there, and their negative reciprocals give a permitted Cayley list. The denominator $E(\sqrt v)^2-vA_a(v)^2$ is uniformly positive near $a=0$, which permits differentiation under the band integrals. The derivative rows at $a=0$ are the moment rows with the base denominator, multiplied by $-2^k$. The first $r$ columns of any $r\le m$ rows have the same positive Vandermonde integral for their determinant. These rows are therefore independent.

Prescribe a $d$-element set $T$ of bands. The implicit function theorem gives a local manifold on which the readings on $T$ vanish. Its tangent space is the common kernel of those $d$ rows. A row for a band outside $T$ increases the rank, so it restricts to a nonzero linear functional on this tangent space. Choose a nonzero tangent vector outside the finitely many resulting kernels. If there are no outside bands, any nonzero tangent vector suffices. Follow a curve on the manifold with this initial derivative. Every outside reading has nonzero derivative at zero, so for sufficiently small nonzero curve parameter the list is nonsymmetric and its zero set is exactly $T$.

Fix the test's random seed and follow its all-zero history through stopping. Let $S$ be the set of distinct queried bands on this history. If the test accepts there, it also accepts every constructed input with $T\supseteq S$. A uniformly random $d$-element $T$ contains $S$ with probability $\binom d {|S|}/\binom D {|S|}$, which is at least $q$. Now average over the seed. Acceptance on the all-zero history has probability at least $1-\beta$, so some nonsymmetric input is accepted with probability at least $(1-\beta)q$.

Allow contrast errors of magnitude at most $\eta$. Let the false-acceptance cap be $\alpha$ and the false-rejection cap $\beta$, with $\alpha+\beta<1$. If $\alpha<(1-\beta)q$, the minimum positive reciprocity distance of the finitely many constructed inputs bounds the separation below, since exact readings are admissible. If $\alpha\ge(1-\beta)q$, then $D\ge m$ and $s\ge1$. An alternative at separation $\delta$ must satisfy $d_{m rec}\ge\delta$. Let $\delta_\star(\eta)$ be the infimum of positive separations at which both caps can be met, and let $L(W)$ be the first-order coefficient at the start of this page for the $m$-band sublibrary $W$. With $N=k-1$,

$$
2^{1/N}K_m
\le \liminf_{\eta\downarrow0}\frac{\delta_\star(\eta)}{\eta^{1/N}}
\le \limsup_{\eta\downarrow0}\frac{\delta_\star(\eta)}{\eta^{1/N}}
\le 2^{1/N}\max_{|W|=m}L(W).
$$

Here $K_m$ is the [optimal paired-reading all-zero coefficient](appendix-g-native-even-target-adaptive-width.md#ou-native-paired-reciprocity-testing). If the separation exceeds every $m$-band all-zero radius at budget $2\eta$, an alternative has at most $m-1$ bands with true magnitude at most $2\eta$. Draw a uniform $s$-element subset. Reject when a received magnitude exceeds $\eta$, and accept with probability $1-\beta$ if every received magnitude is at most $\eta$. This meets both caps. The finite collection of radius formulas gives the upper limit. For the lower bound, the paired-reading construction bounded by $2\eta$ at every amplitude also bounds every band average by $2\eta$. Choosing the midpoint response between that alternative and a symmetric input produces identical reading functions with admissible errors. The two error probabilities add to one, which gives the stated lower limit.

For any positive false-acceptance cap $\alpha$, a library of size $D\ge\max\{m,(1-\beta)(m-1)/\alpha\}$ makes one random band query sufficient for the optimal noise exponent. For every deterministic strategy with fewer than $m$ queries, the earlier all-zero construction uses the same fixed small sphere. Reciprocity distance is positive on this compact sphere, so the separation lower bound stays positive even with exact readings.

## Finite zeta spectra and the joint limit

Under the frozen classical RH [@thm-ou-ch03-imported-rh] use the real positive ordinates $\gamma$ with multiplicity. The finite-scale normalized resolvent law gives $u=\gamma^2/X$ weights proportional to $(\gamma^2+X)^{-1}$. Set $U=(1+u)^{-1}$. The compactified Stieltjes limit in the [planar testing appendix](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes) sends this law to the quarter-circle arc-length law. Hence the squared amplitude $v=(2U-1)^2$ converges in law to $dv/(\pi\sqrt{v(1-v)})$. The reason is that $2U-1=\cos(2\theta)$ for $\theta$ uniform on $[0,\pi/2]$, so $v$ has the stated arcsine law. This uses the analytic compactified limit as well as reality of the ordinates. It applies to a theoretical conditional spectral readout with the specified resolvent weights.

Each fixed band of positive length in $(0,1)$ has positive limiting mass and endpoints of mass zero. It follows that the conditional finite-scale band laws exist for all sufficiently large $X$ and converge to the corresponding conditioned arcsine laws. In particular their moment matrices and last-row constants converge. The sharp radius formula also holds in the joint limit $X\to\infty,\ \eta\downarrow0$ with $m$ and the bands fixed, using the limiting last-row constant on the right. The uniform determinant bounds and the uniform $O(h^2)$ difference between the two band matrices give the upper bound along any joint sequence. For the lower bound use the single polynomial $B$ fitted to the limiting band matrix, with the same fixed slack. Its finite-scale band integrals converge, and the denominator correction is uniform, so all inequalities remain valid for sufficiently large $X$ and small $h$ independently. The same physical-root construction then gives the joint lower bound.

For a fixed library of $D$ bands of positive length and caps satisfying $lpha\ge(1-eta)q$, the randomized upper bound also holds in this joint limit with the maximum of the limiting coefficients over the $m$-band sublibraries. Each of the finitely many sublibraries satisfies the joint radius formula. The midpoint lower bound is uniform in the spectral scale.
