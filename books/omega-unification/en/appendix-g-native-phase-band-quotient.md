# Planar testing in a fixed width band {#ou-native-signed-observer-band-quotient}

Let $\mu$ be a fixed known positive discrete spectrum of infinite mass with $\int(1+x)^{-1}\,d\mu(x)<\infty$. For a known success factor $P_*>0$, take $k$ distinct target atoms $x_i\in[cX,CX]$, with $0<c<C<\infty$ and $k$ fixed. Compare the symmetric split with alternatives supported on those atoms whose largest signed change is at least $d$, where $0<d\le\min_i\mu(\{x_i\})$. Fix a known normal magnitude $\gamma\in(0,1/2]$ and an otherwise unknown planar frame. On a fixed compact positive band $K=[r_-,r_+]$ with nonempty interior, each trial may choose a squared width $z\in XK$ and an in-plane Pauli direction from the preceding classical record. The preparation law is the one in the [positive-spectrum experiment](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-positive-resolvent).

Write
$$
 B_X=\frac{dD_{\min}}{X^kS(X)},\quad
 F_X(r)=\frac{S(rX)}{S(X)}\prod_i(r+x_i/X),\quad
 H_X(r)=(1-v(rX))F_X(r),\quad
 \mathcal L_X(p)=\max_i\frac{D_{\min}}{D_i}|p(-x_i/X)|.
$$
As $X\to\infty$, the minimax trial order for both errors at most $1/4$ is
$$
 \Theta\!\left(\frac{1}{P_* B_X^2 \beta_X^2}\right),\qquad
 \beta_X=
 \inf_{\deg p\le k-1,\ \mathcal L_X(p)=1}
 \inf_{\lambda\in\mathbb R}\|p-\lambda H_X\|_{\infty,K}.
$$
The upper bound uses $k+1$ deterministic widths in the band, selected before sampling from the known spectrum and target positions.
Constants are independent of the cluster gaps, $X$, and admissible
threshold $d$, with $K,c,C,k,\gamma$ and the measure fixed.

Here $D_i=u_{x_i}\prod_{j\ne i}|x_j-x_i|$ and $D_{\min}=\min_iD_i$, using the preparation coefficient $u_x=\sqrt{x}/(x+1/4)$.

## Conditional means and the quotient norm

The conditional mean after
multiplication by $(1+v)F_X$ is
$y(r)=H_X(r)a+2B_Xp(r)m_E$, with $\mathcal L_X(p)\ge1$ for
every alternative. Pointwise kernel comparison and $v(rX)\to0$
uniformly give bounded and uniformly positive $H_X$ and
measurement multipliers on $K$. The transforms $S$ and $S_2$ are
real analytic on the positive axis by integrating the local geometric
series for the resolvent kernel. For fixed $X$, $H_X(r)/r^{k-1}\to\infty$
as $r\to\infty$, since $zS(z)\to\infty$ and $v(z)\to0$.
It cannot agree with a polynomial of degree at most $k-1$ on $K$.
Thus $(p,\lambda)\mapsto\|p-\lambda H_X\|_{\infty,K}$ is a norm
on its $(k+1)$-dimensional coefficient space. For fixed $X$,
a bounded sublevel is compact, and the closed normalization
constraint misses zero. The infimum defining $\beta_X$ is attained
and positive. The choice $p=1,\lambda=0$ gives $\beta_X\le1$.

## Upper bound

In the space spanned by $H_X$ and monomials
of degree at most $k-1$, choose $k+1$ nodes maximizing the absolute
evaluation determinant on $K^{k+1}$. The maximum exists and is
nonzero because the functions are linearly independent on $K$.
Each cardinal interpolation function has absolute value at most
one on $K$: replacing its associated row by evaluation at any
$r$ gives its value as a determinant ratio. Consequently every
function $f$ in the space satisfies
$\|f\|_{\infty,K}\le(k+1)\max_j|f(r_j)|$.

Fix one of the nodes $r_0$. Subtract $H_X(r_j)y(r_0)/H_X(r_0)$
from $y(r_j)$. The result is $2B_Xm_E f(r_j)$ for
$f=p-[p(r_0)/H_X(r_0)]H_X$. The definition and homogeneity give
$\|f\|_{\infty,K}\ge\beta_X\mathcal L_X(p)\ge\beta_X$.
Thus some residual has norm at least
$2B_X\gamma\beta_X/(k+1)$. The null residuals vanish.
The ordinary mean estimates along two orthogonal directions at
each node have variance $O(1/(NP_*))$. The bounded known
multipliers and reference coefficients preserve this order,
so thresholds at the guaranteed separation give the upper rate.

## Lower bound

Use a minimizing pair $(p,\lambda)$, giving
an admissible alternative of size exactly $d$. Flip both signs
if needed to arrange $\lambda\ge0$. At any fixed interior node,
the physical bound $|t(z)|\le\max_i u_{x_i}=O(X^{-1/2})$
from the admissible split yields $B_X|p(r)|=O(X^{-1/2})$.
Since $H_X\gtrsim1$, $\beta_X\le1$, and $B_X=O(X^{-1/2})$,
one has $\tau=2B_X\lambda=O(X^{-1/2})$. Choose an allowed
alternative frame with $a_0=a+\tau m_E$ of the same norm as $a$,
which is possible for sufficiently large $X$ because $\tau<1$, by the [equal-normal construction](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cluster-widths), including
$\tau=0$ by taking $a_0=a$. The null uses $a_0$.
The multiplied mean difference is $2B_X(p-\lambda H_X)m_E$,
bounded in norm by $2B_X\beta_X$. The actual means satisfy the
same order, their success probabilities agree, and every null
planar mean has $1-\mu_0^2\ge\gamma^2$. The single-trial chi-squared
divergence is $O(P_* B_X^2\beta_X^2)$ at every width and direction.
The adaptive KL bound in the [planar trial proof](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-planar-trials) gives the matching lower order.

## One target atom

For $k=1$, the definition gives exactly
$\beta_X=(H_{\max}-H_{\min})/(H_{\max}+H_{\min})$ by equating
the errors at $H_{\min}$ and $H_{\max}$ in the approximation to the constant one.
The [lacunary example](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-lacunary-band) evaluates this gap explicitly.

## Exact recovery from a fixed band

In the known positive-spectrum experiment, $k+1$ suitably chosen deterministic widths in any fixed nontrivial positive scale band recover the entire vector of signed cluster offsets up to a common sign whenever $\gamma>0$. The statement applies to exact two-direction planar readings and requires no positive detection threshold. Conversely, for large $X$, each declared deterministic set of at most $k$ positive widths admits an exact planar ambiguity between the symmetric split and an admissible alternative at every allowed threshold $d>0$. The two frames can have the same prescribed $\gamma\in(0,1/2]$.

At $k+1$ unisolvent nodes for $H_X,1,r,\ldots,r^{k-1}$, the inverse evaluation matrix recovers $a=n_E$ and every coefficient vector of $2B_Xp(r)m_E$. Here $d$ may be any fixed positive reference normalization for exact recovery. The observations themselves determine $\gamma^2=1-\|a\|^2$. If all coefficient vectors vanish, then $p=0$ because $\gamma>0$ guarantees $m_E\ne0$. Otherwise choose either unit orientation $e$ of their common line. The missing normal components are linked by $n\cdot m=0$, so
$$
 \|m_E\|=\left(1+\frac{(a\cdot e)^2}{\gamma^2}\right)^{-1/2}.
$$
Projecting each coefficient vector onto $e$ and dividing by $2B_X\|m_E\|$ gives the scalar polynomial up to a common sign. The signed change at $x_i$ is $dD_{\min}p(-x_i/X)/(u_{x_i}\prod_{j\ne i}(x_j-x_i))$. Reversing $m$ while reversing all signed changes gives the same observations, so the common sign ambiguity is attained.

For the converse the fixed spectrum has $1-\sup_{z>0}v(z)>0$. At infinity $v\to0$. At zero, if $S(0)=\int x^{-1}\,d\mu(x)$ is finite, dominated convergence gives $v(0)<1$ because some mass lies away from the unique point $x=1/4$ where $u_x^2=1$. If $S(0)=\infty$, then $S(z)\to\infty$ as $z\downarrow0$, whereas $S_2(z)\le\int(x+1/4)^{-2}\,d\mu(x)\le16\int(1+x)^{-1}\,d\mu(x)$. Thus $v$ tends to zero in this case. Continuity and strict $v<1$ at positive $z$ give the gap. Interpolate $H_X$ at the declared widths by a polynomial of degree at most $k-1$, and normalize it to $\mathcal L_X(p)=1$. At each declared width the legal alternative satisfies $t(z)=\tau(1-v(z))/2$ for one $\tau>0$. Its positive resolvent weights give $|t(z)|\le\max_i u_{x_i}=O(X^{-1/2})$, so the uniform gap gives $\tau<1$ for large $X$, independently of the declared width set and admissible $d$. The equal-normal frame construction matches all planar observations at those widths. [Construction with a common normal magnitude](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cluster-widths)

## The fixed-band parameter for zeta spectra

For a coalescing zeta cluster and a fixed positive band $K$, let $H(r)=(1+r)^k/\sqrt r$. Then
$$
 \beta_X\longrightarrow
 \inf_{\deg p\le k-1,\ |p(-1)|=1}\inf_{\lambda\in\mathbb R}
       \|p-\lambda H\|_{\infty,K}>0 .
$$
The zeta resolvent asymptotic gives $S(rX)/S(X)\to r^{-1/2}$ uniformly on $K$, and $v(rX)\to0$ there, so $H_X\to H$ uniformly. In addition, $\mathcal L_X(p)\to|p(-1)|$ uniformly on bounded coefficient sets. For the latter, all evaluation points converge to $-1$, all the weights are at most one, and one weight equals one. Since $H$ is not a polynomial of degree at most $k-1$ on $K$, the limiting norm on coefficient pairs is positive definite. Uniform convergence of the norms on the coefficient unit sphere bounds every family of normalized minimizers with bounded objective. A subsequential limit satisfies $|p(-1)|=1$ and gives the lower limit. For the upper limit, divide a minimizing pair for the limiting problem by $\mathcal L_X(p)\to1$. The limiting norm and the closed constraint also make the limiting value strictly positive.
