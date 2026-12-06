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
