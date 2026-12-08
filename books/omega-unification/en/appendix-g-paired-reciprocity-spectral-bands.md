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

## Finite zeta spectra and the joint limit

Under the frozen classical RH [@thm-ou-ch03-imported-rh] use the real positive ordinates $\gamma$ with multiplicity. The finite-scale normalized resolvent law gives $u=\gamma^2/X$ weights proportional to $(\gamma^2+X)^{-1}$. Set $U=(1+u)^{-1}$. The compactified Stieltjes limit in the [planar testing appendix](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes) sends this law to the quarter-circle arc-length law. Hence the squared amplitude $v=(2U-1)^2$ converges in law to $dv/(\pi\sqrt{v(1-v)})$. The reason is that $2U-1=\cos(2\theta)$ for $\theta$ uniform on $[0,\pi/2]$, so $v$ has the stated arcsine law. This uses the analytic compactified limit as well as reality of the ordinates. It applies to a theoretical conditional spectral readout with the specified resolvent weights.

Each fixed band of positive length in $(0,1)$ has positive limiting mass and endpoints of mass zero. It follows that the conditional finite-scale band laws exist for all sufficiently large $X$ and converge to the corresponding conditioned arcsine laws. In particular their moment matrices and last-row constants converge. The sharp radius formula also holds in the joint limit $X\to\infty,\ \eta\downarrow0$ with $m$ and the bands fixed, using the limiting last-row constant on the right. The uniform determinant bounds and the uniform $O(h^2)$ difference between the two band matrices give the upper bound along any joint sequence. For the lower bound use the single polynomial $B$ fitted to the limiting band matrix, with the same fixed slack. Its finite-scale band integrals converge, and the denominator correction is uniform, so all inequalities remain valid for sufficiently large $X$ and small $h$ independently. The same physical-root construction then gives the joint lower bound.
