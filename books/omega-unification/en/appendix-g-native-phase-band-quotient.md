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

## Stability of signed recovery

Fix the known normal magnitude $\gamma\in(0,1/2]$ and the maximum-determinant width design. Put $\delta_X=\operatorname{dist}_{\infty,K}(H_X,\mathcal P_{k-1})$, the positive distance from $H_X$ to the polynomials of degree at most $k-1$. If all planar conditional mean vectors at the selected widths have Euclidean error at most $\xi$ before the known multipliers are applied, the signed offsets admit estimates satisfying
$$
 \min_{s=\pm1}\max_i|\widehat d_i-sd_i|
 \lesssim
 \frac{d\,\xi}{B_X\beta_X}
 +\left(\max_i |d_i|\right)\min(1,\xi/\delta_X).
$$
The implicit constant may depend on the fixed spectrum, band, scale bounds, $k$ and $\gamma$. The positive $d$ is any reference normalization used in $B_X$.

After multiplication, interpolate the noisy readings as $H_X\widetilde a+\widetilde g$. The exact interpolation is $H_Xa+g$, where $g=2B_Xp\,m_E$. The norming inequality bounds the vector function error uniformly by $E=O(\xi)$. For any unit vector $f$ in the plane, the component in direction $f$ gives $|f\cdot(\widetilde a-a)|\delta_X\le E$ by the definition of $\delta_X$. The quotient inequality for the polynomial error gives $\beta_X\mathcal L_X(f\cdot(\widetilde g-g))\le E$. Maximizing over $f$ yields
$$
 \|\widetilde a-a\|\le E/\delta_X,\qquad
 \max_i\frac{D_{\min}}{D_i}\|(\widetilde g-g)(-x_i/X)\|\le E/\beta_X.
$$
Writing $\sigma_i=\operatorname{sgn}(\prod_{j\ne i}(x_j-x_i))$, the estimates $\widetilde v_i=\frac{d}{2B_X}\sigma_i\frac{D_{\min}}{D_i}\widetilde g(-x_i/X)$ thus approximate $d_i m_E$ with error at most $d E/(2B_X\beta_X)$.

Project $\widetilde a$ to the circle of radius $\sqrt{1-\gamma^2}$, using any circle point if $\widetilde a=0$, and write the result as $\widehat a$. The nearest-point inequality and the circle diameter give $\|\widehat a-a\|\lesssim\min(1,\xi/\delta_X)$. On this circle put $T_a=I+aa^{\mathsf T}/[\gamma(1+\gamma)]$. Its eigenvalues along $a$ and perpendicular to $a$ are $1/\gamma$ and $1$. Hence $T_a^2=I+aa^{\mathsf T}/\gamma^2$, and orthogonality of $n$ and $m$ gives $\|T_a m_E\|=1$. Also $a\mapsto T_a$ is Lipschitz on the circle. Thus $w_i=T_{\widehat a}\widetilde v_i$ differs from $d_i u$, for the common unit vector $u=T_a m_E$, by at most $\varepsilon$ of the order on the right of the proposed bound.

Choose a unit vector $e$ along one of the largest nonzero $w_i$, and set $\widehat d_i=e\cdot w_i$. If all $w_i=0$, output zero. To bound the error for nonzero data, let $D=\max_i|d_i|$. If $D\le2\varepsilon$, choose a sign $s$ with $s(e\cdot u)\ge0$, giving error at most $\varepsilon+D$. If $D>2\varepsilon$, the selected $w_j$ has norm at least $D-\varepsilon$ and its exact scalar $d_j$ is nonzero. In this case $\|e-\operatorname{sgn}(d_j)u\|\le2\varepsilon/(D-\varepsilon)$. Projecting all vectors onto $e$ gives an error at most $\varepsilon+2D\varepsilon/(D-\varepsilon)\le5\varepsilon$ with this same sign.

## Sharp deterministic stability at fixed normal magnitude

Keep the fixed-band positive-spectrum experiment and the known normal magnitude $\gamma\in(0,1/2]$. In this recovery problem the offset class is the box $|d_i|\le\mu(\{x_i\})$, including the zero vector. Choose a reference size $0<d\le\min_i\mu(\{x_i\})$ in the definition of $B_X$. Suppose each conditional planar mean vector is perturbed by a deterministic Euclidean error at most $\xi$, measured before the known multiplier. At the $k+1$ maximum-determinant widths, fitting a legal model gives
$$
 \min_{s=\pm1}\max_i|\widehat d_i-sd_i|\lesssim
 \frac{d\,\xi}{B_X\beta_X}
$$
for all sufficiently large $X$. The estimate holds for mean-vector errors at most $\xi$ and requires no lower bound on a nonzero offset. The constant can depend on the fixed data in the preceding stability result. For the subclass $\max_i|d_i|\le d$, the optimal worst-case error has order $\min(d,d\,\xi/(B_X\beta_X))$ at every error radius. The lower bound allows adaptive planar width choices throughout the band.

To prove the upper bound, compare two legal models at the same normal magnitude. Write their multiplied mean functions as $H_Xa_j+2B_Xp_jm_E^j$ for $j=0,1$, and suppose the difference in supremum norm on $K$ is at most $E$. The quotient inequality and the signed residue formula give
$$
 \max_i\|d_i^1m_E^1-d_i^0m_E^0\|\le\varepsilon,
 \qquad \varepsilon=C\,dE/(B_X\beta_X).
$$
Put $D=\max_{i,j}|d_i^j|$. If $D\le 2\varepsilon/\gamma$, the scalar bound follows from the triangle inequality. Otherwise choose an index and, after exchanging labels if needed, let $|d_i^1|=D$. Since $\|m_E^1\|\ge\gamma$, the vector in model $0$ at this index is nonzero. Reflect $m^0$ and all its signed changes together if needed. The normalized vectors $e_j=m_E^j/\|m_E^j\|$ can then be oriented so that $\|e_1-e_0\|=O_\gamma(\varepsilon/D)$, by normalizing the two signed vectors at that index.

Let $e=e_1$ and $\ell_j=\|m_E^j\|$. At any fixed node in $K$, taking the component of the multiplied readings along $e^\perp$ gives
$$
 |(a_1-a_0)\cdot e^\perp|\lesssim E+X^{-1/2}\|e_1-e_0\|.
$$
Indeed $H_X$ is bounded below and for a legal split $|t|\le\max_i u_{x_i}=O(X^{-1/2})$, so $B_X|p_0|$ is of that order on $K$. The known normal magnitude gives $\|a_1\|=\|a_0\|$, hence
$$
 |(a_1\cdot e)^2-(a_0\cdot e)^2|
 =|((a_1-a_0)\cdot e^\perp)((a_1+a_0)\cdot e^\perp)|.
$$
Use $\ell_j=(1+(a_j\cdot e_j)^2/\gamma^2)^{-1/2}$. Replacing $e_0$ by $e$ costs $O_\gamma(\varepsilon/D)$, and the squared-dot-product identity gives $D|\ell_1-\ell_0|\lesssim_\gamma DE+\varepsilon$. Since $D\le\max_i\mu(\{x_i\})\lesssim XS(X)$ and $D_{\min}=O(X^{k-3/2})$, we have $DB_X/d=O(X^{-1/2})$. With $\beta_X\le1$ this absorbs $DE$ into $\varepsilon$. Projecting the signed-vector estimate along $e$ and replacing $e_0$ by $e$ costs at most $O_\gamma(\varepsilon)$, as does replacing $\ell_0$ by $\ell_1$. Divide by $\ell_1\ge\gamma$ to obtain the scalar bound with the chosen common sign.

A minimizer of the maximum discrepancy from the noisy nodal means exists because legal frames and offsets form a compact set. Its nodal discrepancy from the true model is at most $2\xi$. Bounded multipliers and the norming inequality give $E=O(\xi)$. On the subclass with maximum offset at most $d$, output zero when $\xi\ge B_X\beta_X$ to get the bound by $d$.

For the lower bound, take a minimizing pair $(p,\lambda)$ for $\beta_X$ and flip both signs if needed to make $\lambda\ge0$. Scale the signed offsets and the nuisance shift $\tau=2B_X\lambda$ by $s\in[0,1]$. Apply the equal-normal construction at shift $s\tau$ to get a symmetric null and an alternative with maximum offset $sd$. At $s\tau=0$ take the same projection for the two models. Their conditional mean functions differ by at most $C s B_X\beta_X$ on the whole band. Choose $s=\min(1,\xi/(C B_X\beta_X))$. The pointwise midpoint is a permissible perturbed response under either law, including for adaptively selected widths. Since the two offset vectors differ by $sd$ in the maximum norm even modulo a common sign, at least one error is at least $sd/2$.

## Scaled spectral support and band stability

For the known positive spectrum, write $y_i=x_i/X$ and let $\pi_X$ be the law of $u=x/X$ under the normalized positive resolvent weights $d\mu(x)/[(x+X)S(X)]$. Put $d\vartheta_X(u)=(1-u_{Xu}^2)\,d\pi_X(u)$, $Q_Y(r)=\prod_i(r+y_i)$ and $G_Y(u)=(1+u)^{-k}\prod_i(u-y_i)$. The last expression extends to $u=\infty$ with value one. The distance from $H_X$ to polynomials of degree at most $k-1$ satisfies
$$
 c_0\int G_Y(u)^2\,d\vartheta_X(u)
 \le \delta_X
 \le C_0\int |G_Y(u)|\,d\vartheta_X(u).
$$
Both constants are uniform over $y_i\in[c,C]$. Moreover $\beta_X\gtrsim\delta_X$. When the $y_i$ are uniformly separated, $\beta_X\asymp\delta_X$ as $X\to\infty$.

The exact integral identity is
$$
 H_X(r)=Q_Y(r)\int\frac{1+u}{r+u}\,d\vartheta_X(u).
$$
Choose $2k+1$ distinct fixed nodes $r_j\in K$. The linear functional
$$
 L(f)=\sum_j\frac{Q_Y(r_j)f(r_j)}{\prod_{\ell\ne j}(r_j-r_\ell)}
$$
annihilates every polynomial $p$ of degree at most $k-1$ by the interpolation formula for the leading coefficient of $Q_Yp$, whose degree is at most $2k-1$. The norm of $L$ on $C(K)$ is bounded uniformly in the target positions. Partial fractions give
$$
 \sum_j\frac{Q_Y(r_j)^2}{(u+r_j)\prod_{\ell\ne j}(r_j-r_\ell)}
 =\frac{Q_Y(-u)^2}{\prod_j(u+r_j)}.
$$
Both sides have the same simple pole residues and decay at infinity. Thus $L(H_X)$ is the integral of $(1+u)Q_Y(-u)^2/\prod_j(u+r_j)$ against $\vartheta_X$. The ratios $(u+r_j)/(1+u)$ have fixed positive lower and upper bounds, so $L(H_X)\asymp\int G_Y^2\,d\vartheta_X$. The annihilation property gives $L(H_X)\le\|L\|\delta_X$.

For an upper bound interpolate $H_X$ at $k$ distinct fixed nodes in $K$. For finite $u$ write $Q_Y(r)/(r+u)$ as a polynomial part and $Q_Y(-u)/(r+u)$. Interpolation reproduces the polynomial part. The interpolation remainder of the whole integrand is
$$
 (1+u)Q_Y(-u)\frac{(-1)^k\prod_j(r-r_j)}
 {(r+u)\prod_j(r_j+u)}.
$$
To verify it, multiply the remainder of interpolation of $(r+u)^{-1}$ by $r+u$. The resulting polynomial vanishes at all $r_j$ and equals one at $r=-u$. The displayed remainder has absolute value at most $C_0 |G_Y(u)|$ on $K$ and extends continuously at infinity. Integrating it proves the upper bound.

For the comparison with $\beta_X$, normalization requires $\|p\|_{\infty,K}\gtrsim\mathcal L_X(p)=1$ by fixed-degree polynomial interpolation. The uniform upper bound for $H_X$ then gives $|\lambda|\gtrsim1$ whenever $\|p-\lambda H_X\|_{\infty,K}$ is below a fixed positive constant. For such pairs the error is at least $|\lambda|\delta_X$. For the other pairs use the boundedness of $\delta_X$. If the $y_i$ are uniformly separated, $\mathcal L_X(p)\gtrsim\|p\|_{\infty,K}$ follows by interpolation at the negative target positions and the uniform positive lower bound on the ratios $D_{\min}/D_i$. A best polynomial approximant $p_*$ to $H_X$ has $\mathcal L_X(p_*)\gtrsim1$ when $\delta_X$ is below half the uniform positive lower bound for $H_X$. Normalize the pair $(p_*,1)$ to get $\beta_X\lesssim\delta_X$. In the other case use $\beta_X\le1$.

There is a uniform comparison that also covers coalescence. Choose $k$ fixed distinct nodes in $K$ and write $h_X$ for the degree-at-most-$k-1$ interpolant of $H_X$ at these nodes. Then
$$
 \beta_X\asymp\frac{\delta_X}{\delta_X+\mathcal L_X(h_X)} .
$$
Indeed $\delta_X>0$ at every finite $X$, and the interpolation operator is a bounded projection onto the polynomial space. Hence $\|H_X-h_X\|_{\infty,K}\le C\delta_X$. For a pair with $\mathcal L_X(p)=1$ and error $E=\|p-\lambda H_X\|_{\infty,K}$, one has $|\lambda|\delta_X\le E$ and $\|p-\lambda h_X\|_{\infty,K}\le (1+C)E$. The evaluation seminorm on the polynomial space satisfies $\mathcal L_X(q)\le C'\|q\|_{\infty,K}$ uniformly, even when targets coalesce. Consequently $1\le C'' E+E\mathcal L_X(h_X)/\delta_X$. Conversely, $\beta_X\le1$, and when $\mathcal L_X(h_X)>0$ the pair $(h_X,1)/\mathcal L_X(h_X)$ gives $\beta_X\le C\delta_X/\mathcal L_X(h_X)$. This proves the comparison, including the case $\mathcal L_X(h_X)=0$. Along any admissible sequence, $\beta_X\to0$ exactly when $\mathcal L_X(h_X)/\delta_X\to\infty$.

Along a subsequence where $\pi_X$ converges weakly on $[0,\infty]$ to a probability $\pi_*$ and $y_i\to y_i^*$, the nuisance column converges uniformly on $K$ to
$$
 H_*(r)=\prod_i(r+y_i^*)\int_{[0,\infty]}\frac{1+u}{r+u}\,d\pi_*(u).
$$
The kernel extends to one at infinity and is jointly continuous on the compact product. The earlier uniform estimate gives $v(rX)\to0$ on $K$, so the factor $1-v(rX)$ in $H_X$ converges uniformly to one. Thus the finite bounds apply to $H_*$ with $\pi_*$ in place of $\vartheta_X$. The distance for $H_*$ vanishes exactly when $\pi_*$ is supported on the finite set $\{y_i^*\}$. It follows that exterior mass forces $\beta_X$ to stay bounded away from zero along the subsequence. When the target limits are distinct, support on the target set also implies $\beta_X\to0$.

For the zeta resolvent, the limiting law has density $u^{-1/2}/[\pi(1+u)]$ on the positive axis. Indeed its integral against $(1+u)/(r+u)$ is $r^{-1/2}$ by the substitution $u=rt^2$, matching the zeta asymptotic. The transform determines the probability on the compactification. Expanding at $r=1$ gives all the moments of $(1+u)^{-1}$, and polynomials are dense among continuous functions on $[0,1]$. This law gives positive mass outside every finite target set and hence keeps the quotient bounded away from zero.

## Exact width count for a polynomial compatibility test

Let $Q(r)=\prod_{i=1}^k(r+y_i)$ with all $y_i>0$, allowing
multiplicity. Let $o$ be the number of distinct target locations
having odd multiplicity. For an arbitrary positive probability law
$\eta$ on $[0,\infty]$ set
$H_\eta(r)=Q(r)\int (1+u)/(r+u)\,d\eta(u)$.
The smallest number of distinct prescribed positive width readings
that certifies, by testing exact agreement with an arbitrary polynomial
of degree at most $k-1$, that $\eta$ is carried by the target set
is $k+o+1$. For distinct targets this is $2k+1$. Here the readings and the polynomial agreement are exact. In the known-spectrum planar recovery experiment, the nuisance column $H_X$ is given in advance and the $k+1$ width design applies.

For $n=k+o+1$ widths $r_j$ choose
$P(u)=\prod_{y:\operatorname{mult}(y)\text{ odd}}(y-u)$
and let $a_j$ be the partial fraction coefficients of
$P(u)/\prod_{j=1}^n(u+r_j)$. Its decay $O(u^{-k-1})$
at infinity gives $\sum_j a_j r_j^m=0$ for $0\le m\le k-1$.
Polynomial division of $Q(r)$ by $r+u$ now gives
$$
 \sum_j a_j H_\eta(r_j)=
 \int_{[0,\infty]} \frac{(1+u)Q(-u)P(u)}{\prod_{j=1}^n(u+r_j)}
 \,d\eta(u).
$$
The left annihilates every polynomial of degree at most $k-1$.
The integrand is nonnegative with exactly the distinct targets as
its zero set, including the boundary checks at zero and infinity.
At infinity its value is one,
since the numerator and denominator have the same degree and
$k+o$ is even. A law carried by the target set gives a polynomial
on the whole positive axis by cancellation, so the test is exact.

For $n\le k$ any readings admit a polynomial interpolant and no
diagnosis of support follows. Suppose $k<n\le k+o$. Every functional
$a$ on the readings annihilating the polynomial space satisfies
$\sum_j a_j r_j^m=0$ for $0\le m\le k-1$. Consequently
$\sum_j a_j/(u+r_j)$ has the common denominator
$D(u)=\prod_{j=1}^n(u+r_j)$ and numerator degree at most
$n-k-1\le o-1$. Choose $o+1$ increasing positive points $b_i$,
one in each interval cut by the odd-multiplicity targets, avoiding
the even-multiplicity targets. The values $Q(-b_i)$ alternate in
sign. The divided-difference coefficients
$w_i=1/\prod_{\ell\ne i}(b_i-b_\ell)$ also alternate, and
$\sum_i w_i P_0(b_i)=0$ for every polynomial $P_0$ of degree
at most $o-1$. Multiplying by $(-1)^o$, the numbers
$w_iD(b_i)/[(1+b_i)Q(-b_i)]$ are strictly positive. Normalize
them to probabilities at $b_i$. The displayed identity with the
numerator for each $a$ shows that this entirely exterior law gives
readings annihilated by all the polynomial-space annihilators.
Hence its reading vector has a degree-at-most-$k-1$ interpolant.
This witnesses failure for every prescribed set of fewer widths.

## Coincident limiting supports can give different stability

Support on the coalesced target need not decide whether the band
degenerates, even for a fixed admissible infinite-mass spectrum.
Take $k=2$, $M_n=2^{2^n}$ and $X_n=M_n^3$. At block $n$ put
mass $M_n$ at each of $X_n$ and $X_n(1+g_n)$, with two choices
of the fixed spectrum, $g_n=M_n^{-1/4}$ or $g_n=M_n^{-1}$. In
both constructions the total mass is infinite and the weighted
mass with weight $(1+x)^{-1}$ is finite by summing $O(M_n^{-2})$.
At scale $X=X_n$, use the two atoms of block $n$ as the targets.

Before normalization, the width-$X_n$ resolvent mass from the
target block is of order $M_n/X_n=M_n^{-2}$. From earlier blocks,
for $n\ge2$, it is of order $M_{n-1}/X_n$: all earlier positions
are $o(X_n)$ uniformly and the mass sum is comparable to
$M_{n-1}$. From later blocks the resolvent mass is at most
$O(M_{n+1}^{-2})=O(M_n^{-4})$. Thus for the normalized law
$\pi_{X_n}$, the respective masses have orders $1$,
$\epsilon_n=M_n^{-1/2}$, and $O(M_n^{-2})$, where order $1$
for the target block holds separately at each atom. The same
estimates apply to $\vartheta_{X_n}$ because $1-u_x^2$ is
uniformly bounded above and below on this spectrum. The target
positions both converge to one and the exterior mass tends to
zero, so both normalized laws converge weakly to the same
point mass at one.

The finite interpolation certificate gives
$\delta_{X_n}\asymp\epsilon_n$. For its lower bound, all earlier
positions after scaling satisfy $u=o(1)$ uniformly, so
$G_Y(u)^2$ is bounded below there. For its upper bound, $G_Y$
vanishes on the target block, is bounded uniformly elsewhere,
and the exterior mass is $O(\epsilon_n)$.

Let $T_n(r)=a_1(1+y_1)(r+y_2)+a_2(1+y_2)(r+y_1)$, where
$a_i=\vartheta_{X_n}(\{y_i\})$. This is the exact target contribution
to $H_{X_n}$, since the kernel numerator at $u=y_i$ is $1+y_i$.
The exterior part of the nuisance column has uniform norm $O(\epsilon_n)$ on
$K$ by boundedness of the compactified kernel. Since the fixed
interpolation operator is bounded and reproduces $T_n$,
$\|h_{X_n}-T_n\|_{\infty,K}=O(\epsilon_n)$. At the negative
target evaluations, the magnitudes of $T_n$ are
$a_1(1+y_1)g_n$ and $a_2(1+y_2)g_n$, with both
$a_i(1+y_i)$ bounded above and away from zero.
Here the evaluations have weights at most one, one of which
equals one, so $\mathcal L_{X_n}(T_n)\asymp g_n$.
The uniform evaluation bound implies
$\big|\mathcal L_{X_n}(h_{X_n})-\mathcal L_{X_n}(T_n)\big|
=O(\epsilon_n)$. For $g_n=M_n^{-1/4}\gg\epsilon_n$ the quotient
is of order $\epsilon_n/g_n=M_n^{-1/4}\to0$. For
$g_n=M_n^{-1}\ll\epsilon_n$ it is bounded below by a positive
constant. The two examples have the same limit law and the same
two limiting target locations with multiplicity. The rates of
coalescence relative to exterior mass determine the difference.

## Sharp recovery when the normal magnitude is unknown

The sharp deterministic offset recovery bound extends to an unknown
normal magnitude with a fixed positive lower bound
$\gamma\ge\gamma_0>0$ in the planar experiment. The known-spectrum
widths are unchanged. For the full legal box the upper bound remains
$O_{\gamma_0}(d\xi/(B_X\beta_X))$. For the smaller box of radius $d$,
the worst-case order is $\min(d,d\xi/(B_X\beta_X))$ whenever the
allowed normal magnitudes include a fixed value in $(0,1/2]$.
The same fixed-magnitude lower-bound subfamily is then admissible.

Write $W_X=\mathcal L_X(h_X)$ for the fixed-node interpolant from
the exact coalescing criterion. A comparison uniform in the target
gaps is
$$
 \delta_X+W_X\gtrsim D_{\min}X^{-(k-3/2)}.                 \tag{1}
$$
The right side is bounded above by a constant by the gap and
$u_x$ bounds. Hence the bound follows when $\delta_X$ exceeds
a suitably small fixed constant. In the other case let
$b(u)$ be the coefficient of $r^{k-1}$ in the interpolant of
$(1+u)Q_Y(r)/(r+u)$ at the $k$ fixed positive nodes $r_j$.
Polynomial division and the leading coefficient of interpolation
of $(r+u)^{-1}$ give
$$
 b(u)=(1+u)\left(1+\frac{(-1)^{k-1}Q_Y(-u)}
                                   {\prod_j(r_j+u)}\right).
$$
It is uniformly bounded on the compactified positive axis,
since the values at the fixed nodes are uniformly bounded and
the interpolation coefficients depend linearly on these values.
On the set $|G_Y(u)|\le\eta$, with $\eta>0$ a small fixed constant,
the absolute value of the fraction in parentheses is at most
$1/2$, because $(1+u)^k/\prod_j(r_j+u)$ is uniformly bounded.
Thus $b(u)\ge1/2$ there. The mass of the complement under
$\vartheta_X$ is at most $C\delta_X/\eta^2$ by the squared
certificate, whereas the total mass $1-v(X)$ is at least $1/2$
for large $X$. With the fixed $\delta_X$ threshold small enough,
integration gives that the leading coefficient of $h_X$ is
bounded below by a positive constant. At the distinct finite-$X$
negative targets, the Lagrange formula for that coefficient
gives its absolute value at most
$$
 \sum_i\frac{|h_X(-y_i)|}{\prod_{j\ne i}|y_i-y_j|}
 \le W_X\frac{X^{k-1}}{D_{\min}}\sum_i u_{x_i}
 \lesssim W_X\frac{X^{k-3/2}}{D_{\min}}.
$$
This proves (1) without any lower bound on the target gaps.

For any legal offsets put $D=\max_i|d_i|$. Then $D\lesssim XS(X)$
and $D B_X/d\lesssim D_{\min}X^{-(k-1)}$. Combining (1) with the
quotient comparison proves
$$
 \frac{D B_X\beta_X}{d\,\delta_X}\lesssim X^{-1/2}.
$$
To recover offsets, use the prior interpolation estimator at the
$k+1$ norming widths. It estimates $a$ within $O(\xi/\delta_X)$
and all vectors $d_i m_E$ within $O(d\xi/(B_X\beta_X))$.
Instead of projecting the $a$ estimate to a circle of known
radius, project it to the closed disk of radius
$\sqrt{1-\gamma_0^2}$. On this disk use
$\gamma(a)=\sqrt{1-\|a\|^2}$ in
$T_a=I+aa^{\mathsf T}/[\gamma(a)(1+\gamma(a))]$.
The map is bounded and Lipschitz with constants depending only
on $\gamma_0$, and the true $T_a m_E$ is unit by orthogonality.
The transformed vectors approximate $d_i$ times that common
unit vector within
$O_{\gamma_0}(d\xi/(B_X\beta_X)+D\min(1,\xi/\delta_X))$.
The second term is absorbed by the first by the preceding
display. Recover a common orientation up to sign by the
largest-vector argument. For the smaller box, output zero when
the error scale exceeds $d$. The lower bound follows by
restricting the allowed normal magnitudes under both hypotheses
to the same fixed value in $(0,1/2]$.

## Realization of compactified spectral limits

For every probability measure $\eta$ on $[0,\infty]$ and every
list of positive target limits $y_i$, including repeats, there
is one fixed positive discrete spectrum $\mu$ of infinite mass
with $\int(1+x)^{-1}\,d\mu(x)<\infty$, scales $X_n\to\infty$,
and distinct target atoms at each scale with $x_i/X_n\to y_i$,
such that $\pi_{X_n}\Rightarrow\eta$. The same weak limit holds
for $\vartheta_{X_n}$.

Choose $L_n\to\infty$ of at most linear growth, with $L_n>1$
large enough that the target limits are interior to
$[L_n^{-1},L_n]$. In the compactification coordinate
$t=(1+u)^{-1}$, clip to the image of this interval and then
replace the law by a finite positive approximation with mesh
at most $1/n$. This gives finite probabilities converging
weakly to $\eta$. Mix in a mass $1/(n+1)$ evenly distributed
on $k$ distinct points $y_{i,n}\to y_i$ in the same interval.
Combine coincident atoms in the resulting finite probability
$\eta_n=\sum_j w_{n,j}\delta_{u_{n,j}}$, keeping every target
point represented with positive mass.

Let $A_n=2^{-2^n}$. After the first $n-1$ blocks have been placed,
choose $X_n$ large enough that the interval
$[X_n/L_n,X_nL_n]$ lies above every previous position, that
$X_n/L_n\ge n$, that $A_nX_n\ge 2^n$, and that
$\sum_{m<n}\mu_m((0,\infty))/X_n\le A_n/n$. Put
$$
 \mu_n=\sum_j A_nX_n(1+u_{n,j})w_{n,j}\delta_{X_nu_{n,j}},
 \qquad \mu=\sum_n\mu_n.
$$
The block mass is at least $A_nX_n$, so the total mass is
infinite. Its weighted mass is at most $A_n(1+L_n)$ by using
$1+x\ge x$, hence the required weighted mass is finite. Blocks
escape to infinity, so the spectrum is locally finite and
discrete. At $X_n$ the current block contributes exactly $A_n$
to $S(X_n)$ and precisely $A_n\eta_n$ to the unnormalized scaled
resolvent law. Earlier contributions have total mass at most
$A_n/n$. Later contributions are at most
$\sum_{m>n}A_m(1+L_m)=o(A_n)$ by the same weighted estimate.
Thus the normalized law differs from $\eta_n$ in total
variation by $o(1)$, and it converges weakly to $\eta$.

Finally $\pi_{X_n}-\vartheta_{X_n}$ is positive and its total
mass is $v(X_n)\to0$. This follows either from the general
large-scale estimate or by bounding $u_x^2$ uniformly by
$O(L_n/X_n)$ on the current block and bounding all other mass
by $o(1)$. Hence the weak limits agree. The construction
realizes a prescribed limiting law along a subsequence of a
fixed spectrum, with freely specified finite positive target
limits.

## Exact finite-scale compatibility for an admissible spectrum

Fix $X>0$, distinct positive target positions $y_i$, and $n$
distinct prescribed positive normalized widths $r_j$. The
known-column values $H_X(r_j)$ cannot fit a polynomial of degree
at most $k-1$ for any admissible infinite-mass spectrum when
$n\ge 2k+1$. For every $n\le 2k$ and set of widths, there exists
one admissible positive discrete infinite-mass spectrum containing
the $k$ target atoms $x_i=Xy_i$ for which the values do fit.
The spectrum is chosen for the declared finite-scale widths.
This is a test of the given nuisance column against polynomials.

The upper implication uses the positive certificate with distinct
targets. The normalized measure $\vartheta_X$ has positive mass
outside the target set, since removing finitely many atoms and
the unique point $x=1/4$ cannot exhaust its infinite-mass input.
For $n\le k$ any values have a polynomial interpolant.

Suppose $k<n\le2k$, put $m=n-k-1$ and
$D(u)=\prod_{j=1}^n(u+r_j)$. The annihilators of polynomial
reading vectors have kernels described by numerator polynomials
of degree at most $m$. Thus to force the reading vector into
the polynomial space, it suffices to annihilate the $m+1$
bounded test functions
$$
 \psi_\ell(u)=\frac{(1+u)Q(-u)u^\ell}{D(u)},\qquad 0\le\ell\le m .
$$
Choose $k+1$ positive interleaved points $b_i$ as in the
arbitrary-law lower bound, also avoiding $1/(4X)$. The positive
weights from that proof satisfy $\sum_i p_i\psi_\ell(b_i)=0$
for all $\ell\le m$, since $m\le k-1$. The matrix
$A_{\ell i}=\psi_\ell(b_i)$ has full row rank. It is a
rectangular Vandermonde matrix scaled by nonzero column
factors. In particular there is a fixed right inverse.

Choose a geometric sequence $u_j\to\infty$ beyond the
interleaved points, targets, and $1/(4X)$, and add to the
unnormalized transform measure the tail
$\nu_\varepsilon=\varepsilon\sum_j(1+u_j)^{-1}\delta_{u_j}$.
Its moment vector against the $\psi_\ell$ is $O(\varepsilon)$.
Use the right inverse to adjust the vector of weights $p_i$
by $O(\varepsilon)$ so that the tail and adjusted interleaved
masses have exactly zero moment vector. For sufficiently small
positive $\varepsilon$, all adjusted weights remain positive.

Convert this unnormalized transform measure to the input
spectrum at $x=Xu$ by multiplying each weight at $u$ by
$X(1+u)/(1-u_{Xu}^2)$. This is legitimate on the chosen support.
The converted tail has mass comparable to $\varepsilon X$ at
each $u_j$, so it has infinite total mass and finite integral
against $(1+x)^{-1}$. Finally add a positive original-spectrum
mass at each $x_i$. Their transform masses make zero
contribution to every test function because $Q(-y_i)=0$.
If an $x_i$ is $1/4$, its transform mass is zero, and the
same assertion holds. The normalization by $S(X)$ is a
common positive factor. Thus all the required annihilator
equations hold for the resulting physical $\vartheta_X$,
giving exact polynomial compatibility at these widths.

## Sharp recovery near a blind observer plane

Treat $\gamma_0$ as a variable, with $0<\gamma_0\le1/4$, and
allow all frames with $\gamma\in[\gamma_0,1/2]$. In the fixed-band
deterministic recovery problem on the radius-$d$ offset box, the
minimax error has the following uniform upper bound:
$$
 O\!\left(
 d\min\left\{1,\ \xi
  \left(\frac{1}{\gamma_0 B_X\beta_X}
       +\frac{1}{\gamma_0^2\delta_X}\right)
 \right\}\right).
$$
The same construction gives the bound without the outer cap on
the full legal box, with $d/(\gamma_0^2\delta_X)$ in the second
summand replaced by $D/(\gamma_0^2\delta_X)$ for the true
$D=\max_i|d_i|$. On informative bands where both $\beta_X$ and
$\delta_X$ are bounded below, the radius-$d$ minimax error is
$$
 \Theta\!\left(
 d\min\left\{1,\ \xi
  \left(\frac{1}{\gamma_0 B_X}+\frac{1}{\gamma_0^2}\right)
 \right\}\right).
$$
The constants are uniform in $\gamma_0$ for sufficiently large
$X$ with $k$ fixed. The lower bound allows adaptive width queries
within the band. The lower-bound pair for normal calibration uses
only frames with $\gamma\in[\gamma_0,2\gamma_0]$.

For the upper bound, repeat the $k+1$-node reconstruction to get
errors $O(\xi/\delta_X)$ in $a$ and $O(d\xi/(B_X\beta_X))$ in
every $z_i=d_i m_E$. Project the $a$ estimate to the disk on which
$\gamma(a)\ge\gamma_0$. The projection preserves the stated order
of the $a$ error. Write $\widehat a,\widehat\gamma$ for the fitted
projection and its associated magnitude. The operator norm of
$T_{\widehat a}$ is at most $1/\gamma_0$. For its action on the
true $m_E$, write $f(s)=1/[s(1+s)]$ and split
$$
 T_{\widehat a}-T_a
 = f(\widehat\gamma)(\widehat a\widehat a^{\mathsf T}-aa^{\mathsf T})
  +[f(\widehat\gamma)-f(\gamma)]aa^{\mathsf T}.
$$
The first term on $m_E$ is bounded by
$2\|\widehat a-a\|/\gamma_0$. In the second use
$|a\cdot m_E|\le\gamma$ and
$|f(s)-f(t)|\le 2|s-t|/(st)$, obtained by writing
$f(s)=1/s-1/(1+s)$. Its action is thus bounded by a constant
times $|\widehat\gamma-\gamma|/\widehat\gamma$. Finally
$|\widehat\gamma-\gamma|\le
2\|\widehat a-a\|/(\widehat\gamma+\gamma)$. Combining gives
$\|(T_{\widehat a}-T_a)m_E\|\lesssim
\|\widehat a-a\|/\gamma_0^2$. Thus the transformed vectors
approximate $d_iT_a m_E$ to within
$O(d\xi/(\gamma_0 B_X\beta_X)+D\xi/(\gamma_0^2\delta_X))$.
The largest-vector argument recovers all scalars up to one common
sign. The zero estimator supplies the cap on the radius-$d$ box.

For the first lower bound choose an in-plane unit vector $e$ and
one fixed frame whose projections are
$a=\sqrt{1-\gamma_0^2}\,e$ and $m_E=\gamma_0 e$. This comes from
orthonormal vectors $n=\sqrt{1-\gamma_0^2}\,e+\gamma_0 e_\perp$
and $m=\gamma_0 e-\sqrt{1-\gamma_0^2}\,e_\perp$, where $e_\perp$
is a unit normal to the plane. Use zero offsets in one model
and the offsets of $p=s$ in the other. Here $\mathcal L_X(1)=1$
so the radius of the second vector is exactly $sd$ for
$0\le s\le1$. The two conditional mean functions differ
uniformly by $O(\gamma_0 B_Xs)$ because the known multipliers
have a positive lower bound. The common midpoint response gives
error $\gtrsim d\min(1,\xi/(\gamma_0 B_X))$.

For the second lower bound use the same construction of $n,m$
with magnitudes $\gamma_0$ and $(1+h)\gamma_0$, $0\le h\le1$.
Choose the polynomials $p=1$ and $p=1/(1+h)$ so that the products
$p\,m_E$ agree at all widths. The planar mean difference comes
from $H_X(a_1-a_0)$ alone after multiplication, and
$\|a_1-a_0\|\lesssim h\gamma_0^2$ because both magnitudes are at
most $1/2$. The radii of the two signed offset vectors are
$d$ and $d/(1+h)$. Their distance modulo overall sign is
$dh/(1+h)$. Again use common midpoint responses, now with
$h$ of order $\min(1,\xi/\gamma_0^2)$. The maximum of the two
lower orders is comparable to the capped sum. On informative
bands the upper denominators add only fixed constants, proving
the stated order.

## Recovery from two calibrated planes {#ou-native-signed-observer-two-planes}

Keep the fixed band and the radius-$d$ offset box, with $0<d\le\min_i\mu(\{x_i\})$ and $\mathcal L_X(p)\le1$. At each chosen width, two known observation planes $E_1,E_2$ give projections of the conditional mean in common coordinates. The two planes observe the same preparation. The unknown pair $(n,m)$ ranges over all orthonormal pairs in $\mathbb R^3$ and is fixed across widths. The only calibration is of the two plane projections in common coordinates. After the common known multiplier $M_X(r)=(1+v(rX))F_X(r)$, the observations are the projections of
$$
Y(r)=H_X(r)n+2B_Xp(r)m.
$$
Count measurements at the same width in both planes as one paired width. Suppose the angle between the two normal lines is $0<\theta\le\pi/2$ and set $s_\theta=\sqrt{1-\cos\theta}$. Noise of size $\xi$ means a Euclidean error of at most $\xi$ in each plane's conditional mean before the multiplier.

Exactly $k$ distinct paired widths suffice to recover the $k$ signed offsets up to a common sign. Fewer widths cannot guarantee exact recovery, even with adaptive deterministic selection. To state the sharp stability order at these $k$ widths, declare $R=(r_1,\ldots,r_k)$ before the data, with $r_j\in K$ and $|r_j-r_\ell|\ge\kappa>0$ for $j\ne\ell$. The nodes may depend on $X$ through the known spectrum and target locations, with the same separation constant $\kappa$. Let $I_R$ be nodal interpolation into $\mathcal P_{k-1}$ and set
$$
h_R=I_RH_X,\qquad W_R=\mathcal L_X(h_R).
$$
Here $W_R$ belongs to the declared design, while $W_X$ above retains its meaning for the earlier fixed interpolation design. Let $\mathfrak R_X(R,\theta,d,\xi)$ be the optimal worst-case maximal offset error modulo one common sign at these nodes, over all shared real orthonormal frames, the legal radius-$d$ offset box and the specified noise. For sufficiently large $X$, the written argument in this section gives
$$
\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{W_R\xi/s_\theta}}{B_X}\right\}.
$$
The constants depend only on $K,\kappa,k,c,C$ and the fixed spectrum. They are uniform in the target gaps, plane geometry, admissible $d>0$ and $\xi\ge0$. For distinct targets at each finite scale, $W_R>0$. When $k=1$, $W_R=H_X(r_1)\asymp1$, recovering the original square-root order at one width. The complete optimal rate under arbitrary adaptive choices of $k$ noisy paired widths remains open in general. The coalescing zeta parity analysis below gives several sharp adaptive regimes, while this $k$-width formula concerns designs declared before the data.

At $k+1$ fixed paired widths, the error is at most $C d\min(1,\xi/(s_\theta B_X\beta_X))$. When $\beta_X$ has a positive lower bound, including for the coalescing zeta clusters above, the optimal order is
$$
\Theta\!\left(d\min\left(1,\frac{\xi}{s_\theta B_X}\right)\right).
$$
The lower bound for this linear order allows arbitrarily many adaptive paired widths in the band for this frame class. These noise estimates hold for sufficiently large $X$, uniformly in the plane angle, the target gaps and the admissible radius $d$. The positive lower bound on $\beta_X$ is the spectral input to the sharp linear rate.

Let $P_\ell$ be the orthogonal projector onto $E_\ell$. Orient the unit normals $u_1,u_2$ so that their dot product is $\cos\theta$. Since $P_1+P_2=2I-u_1u_1^{\mathsf T}-u_2u_2^{\mathsf T}$, its eigenvalues are $1-\cos\theta$, $1+\cos\theta$, and $2$, on the sum and difference of the normals and their common orthogonal line. The operator $Y\mapsto(P_1Y,P_2Y)$ has smallest singular value $s_\theta$. Its left inverse gives full vectors with error at most $C\xi/s_\theta$ since $M_X$ is bounded above. At $\theta=0$ the coincident planes can both miss $m$ when it is a unit normal and $n$ lies in the plane. Then the data agree for every legal $p$.

For exact data at distinct $r_1,\ldots,r_k$, subtract $H_X(r_i)H_X(r_j)$ from $Y(r_i)\cdot Y(r_j)$. The corrected Gram matrix is the outer product of the vector $(2B_Xp(r_i))_{i=1}^k$ with itself. Orthonormality gives the subtraction identity. A nonzero outer product fixes the vector up to one sign, while the zero matrix gives the zero vector. Polynomial interpolation and the signed residue formula give the offsets. To prove minimality, follow the transcript with zero offsets in a fixed frame. If it uses fewer than $k$ widths, there is a nonzero polynomial of degree at most $k-1$ vanishing at those widths. Normalize it to $\mathcal L_X(p)=1$ and use it in the same frame. It gives the same transcript and a different offset vector.

The improved coefficient comes from applying the signed weighted residue evaluations before forming the shifted Gram matrix. Write $y_i=x_i/X$ and define
$$
\begin{aligned}
\rho_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right)\frac{D_{\min}}{D_i},&
T_iq&=\rho_iq(-y_i),\\
\omega_i&=T_ih_R,& a_i&=T_ip=d_i/d.
\end{aligned}
$$
Thus $\|\omega\|_\infty=W_R$, $\|a\|_\infty\le1$ and $\max_i|\rho_i|=1$. At each finite scale, $T$ is an isomorphism from the polynomial space to $\mathbb R^k$. Since $h_R(r_j)=H_X(r_j)>0$, the polynomial $h_R$ is nonzero and $W_R>0$. Uniform separation of the positive nodes bounds the coefficients of $I_R$ and its evaluation operator on $[-C,-c]$. The uniform upper bound on $H_X$ therefore gives $W_R\le C_1$, without requiring separation of the targets.

A physical legality comparison will also be needed. The polynomial $p=h_R/W_R$ corresponds to a legal allocation whose maximal offset is exactly $d$. At the declared nodes, the identity $B_Xp=F_Xt$ gives
$$
t(r_jX)=\frac{B_X}{W_R}(1-v(r_jX)).
$$
The positive resolvent weights give $|t|\le\max_i u_{x_i}\lesssim X^{-1/2}$, while $1-v$ tends uniformly to one on the band. Consequently
$$
\frac{B_X}{W_R}\lesssim X^{-1/2}.
$$
This comparison is uniform over the declared designs and admissible radii.

First recover full vectors $\widetilde Y(r_j)$ from the noisy two-plane readings. Interpolate them and apply $T_i$, writing $\widetilde Z_i$ for the resulting vectors. Their exact values and errors satisfy
$$
\begin{aligned}
Z_i&=\omega_i n+2B_Xa_i m,\\
\max_i\|\widetilde Z_i-Z_i\|&\le E,\qquad E=C_2\xi/s_\theta.
\end{aligned}
$$
Form $\widetilde G_{i\ell}=\widetilde Z_i\cdot\widetilde Z_\ell-\omega_i\omega_\ell$ for each pair of indices. The exact matrix is $4B_X^2aa^{\mathsf T}$. Since $\|Z_i\|\le W_R+2B_X\lesssim W_R$, expansion of each inner product gives
$$
\|\widetilde G-4B_X^2aa^{\mathsf T}\|_{\mathrm F}
\lesssim W_RE+E^2.
$$
This replaces the nuisance column's size at the positive nodes by its size $W_R$ at the weighted negative target evaluations.

Choose $\widehat a$ in the compact box $[-1,1]^k$ to minimize $\|4B_X^2\widehat a\widehat a^{\mathsf T}-\widetilde G\|_{\mathrm F}$. The true $a$ is feasible, so the fitted and true outer products differ by at most twice the displayed error. For any $a,b\in\mathbb R^k$, orient the sign of $b$ so that $a\cdot b\ge0$. Writing $A=\|a\|$, $D=\|b\|$ and $q=a\cdot b$, one has
$$
\|a-b\|^2=(A-D)^2+2(AD-q)
\le |A^2-D^2|+2\sqrt{A^2D^2-q^2}
\le(1+\sqrt{2})\|aa^{\mathsf T}-bb^{\mathsf T}\|_{\mathrm F}.
$$
The last bound follows by expanding the squared Frobenius norm as $(A^2-D^2)^2+2(A^2D^2-q^2)$. Set $\widehat d_i=d\widehat a_i$ to obtain error at most $C d(\sqrt{W_RE}+E)/B_X$. If $W_RE\ge B_X^2$, output zero instead. Otherwise $E<B_X^2/W_R\lesssim W_R/X$, so $E\lesssim\sqrt{W_RE}$. The legality comparison thus absorbs the additive linear-noise term and proves the capped bound. The construction also applies to zero offsets. At $\xi=0$ the outer products agree exactly, and the inequality gives exact recovery. With exact data, a zero true outer product forces the fitted vector to be zero as well.

The matching lower bound uses two fixed real orthonormal frames at all $k$ nodes. Choose a unit eigenvector $e$ of $P_1+P_2$ for $s_\theta^2$ and a unit vector $f$ orthogonal to it. For $0\le\eta\le1$, set
$$
\begin{aligned}
\alpha&=\arctan(B_X\eta/W_R),\\
p_0&=\frac{\eta}{2}(1+h_R/W_R),&
p_1&=\frac{\eta}{2}(1-h_R/W_R),\\
n_0&=\cos\alpha\,e-\sin\alpha\,f,&
m_0&=\sin\alpha\,e+\cos\alpha\,f,\\
n_1&=\cos\alpha\,e+\sin\alpha\,f,&
m_1&=-\sin\alpha\,e+\cos\alpha\,f.
\end{aligned}
$$
Each pair consists of orthogonal unit vectors and is fixed across widths. Since $\mathcal L_X(1)=1$ and $\mathcal L_X(h_R)=W_R$, both polynomials satisfy $\mathcal L_X(p_j)\le\eta$. At the nodes $h_R=H_X$. The $f$ components cancel exactly because $\tan\alpha=B_X\eta/W_R$, giving
$$
Y_1(r_j)-Y_0(r_j)=-2B_X\eta\sin\alpha\,e.
$$
In each plane the difference before the multiplier is at most $C s_\theta B_X^2\eta^2/W_R$. This uses $\|P_\ell e\|\le s_\theta$ and the positive lower bound on $M_X$. On the other hand, $p_0-p_1=\eta h_R/W_R$ and $p_0+p_1=\eta$. Hence both the difference and the sum of the two offset vectors have maximal norm exactly $d\eta$. Their distance modulo a common sign is also $d\eta$. Choose $\eta$ as a sufficiently small fixed multiple of $\min(1,\sqrt{W_R\xi/s_\theta}/B_X)$. The midpoint reading at each node in each plane is then an admissible noisy response under both models. Every estimator has error at least $d\eta/2$ under one of them. This proves the lower bound and identifies the balance between the nuisance interpolant and the constant polynomial that produces the square-root coefficient.

At $k+1$ widths use the norming design for $H_X,\mathcal P_{k-1}$ and apply the quotient inequality to the reconstructed vectors. The signed residue formula gives estimates of $d_i m$ with maximal vector error at most $C d\,\xi/(s_\theta B_X\beta_X)$. Since $m$ is unit, the longest-vector procedure above recovers the offsets modulo one sign with the same order of error. For the lower bound take a common frame with $m$ in the weak direction and compare $p=0$ with $p=t$, $0\le t\le1$. The two projected readings differ by at most $C s_\theta B_Xt$ at every width. Their pointwise midpoint gives the same perturbed reply under both laws, including along adaptive transcripts. The two offset vectors are distance $td$ apart modulo sign because $\mathcal L_X(1)=1$. Taking $t$ of order $\min(1,\xi/(s_\theta B_X))$ gives the lower bound.

### Band-qualified parity for coalescing zeta targets

Now take a fixed number $k$ of actual zeta target atoms with $y_i=x_i/X\to1$, still distinct at every finite scale. Keep the shared orthonormal frame class, the two calibrated planes and deterministic bounded projection noise above. For every distinct width tuple $R$ in $K$, retain $h_R=I_RH_X$ and $W_R=\mathcal L_X(h_R)$. All orders in this subsection hold for sufficiently large $X$. Constants depend on the fixed $k,K,c,C$ and are uniform in width and target gaps, plane angle, admissible radius $d$ and noise radius.

If $k$ is odd, or if $K\subset(0,1)$ or $K\subset(1,\infty)$, then $W_R\asymp1$ for all distinct tuples, including arbitrarily close widths. The deterministic minimax error with at most $k$ adaptive paired-width queries is
$$
\Theta\!\left(d\min\left\{1,\frac{\sqrt{\xi/s_\theta}}{B_X}\right\}\right).
$$
If $k$ is even and $1\in\operatorname{int}K$, put
$$
w_i=|\rho_i|=\frac{D_{\min}}{D_i},\qquad
\Delta_w=\min_{t\in\mathbb R}\max_i w_i|y_i-t|.
$$
These $w_i$ are the absolute values of the signed residue coefficients above. Taking the infimum over all distinct predeclared designs gives
$$
\inf_R W_R\asymp\Delta_w,\qquad
\inf_R\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{\Delta_w\xi/s_\theta}}{B_X}\right\}.
$$
A design with a fixed positive separation attains the optimal order in both displays, and the lower bounds cover all distinct designs. At every finite scale both $W_R$ and $\Delta_w$ are strictly positive. For even $k\ge2$ and $1\in\operatorname{int}K$, write $B=B_X$, $\Delta=\Delta_w$, $E=\xi/s_\theta$, and let $\mathfrak R_X^{\mathrm{ad}}$ denote the minimax error with at most $k$ deterministic adaptive paired queries. There is a $c_0>0$ depending only on the fixed model constants such that
$$
\mathfrak R_X^{\mathrm{ad}}\asymp\frac{d\sqrt{\Delta E}}{B}
\quad\text{for }0<E\le c_0\Delta B^2.
$$
Recovery is exact at $E=0$. For every $E\ge0$ there is also the monotone lower bound
$$
\mathfrak R_X^{\mathrm{ad}}\gtrsim d\max\left\{\min\left(\Delta,\frac{\sqrt{\Delta E}}B\right),\min\left(1,\frac EB\right)\right\}.
$$
Thus, with model constants fixed, the low-noise range is sharp and the existing saturation order is $\Theta(d)$ for $E\ge C_0 B$. The two-target result below resolves every noise radius when $1\in\operatorname{int}K$. The sharp adaptive middle-noise order for even $k\ge4$ remains open. For endpoint bands, $k=2$ has a [sharp adaptive low-noise order](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise), an [angle-uniform cube-root window](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window), and an [all-noise matching law when $s_\theta$ is bounded below, with uniform unequal bounds for arbitrary angles](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise). That section also gives the actual midpoint comparison, actual-zeta realization of the fifth-root range and an anisotropic counterexample to the angle-uniform $E$-only law. The exact order for vanishing angles outside the proved regimes remains open. The [endpoint appendix](appendix-g-native-width-band-endpoint.md#ou-native-two-width-band-endpoint) retains the sharp rate for every distinct pair and the optimal predeclared two-width endpoint order.

The recovery results and integral identities in this subsection are written proofs. The actual zeta input is the earlier [real-axis resolvent asymptotic](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale) and the compactified Stieltjes limit established on this page. The book's frozen classical RH [@thm-ou-ch03-imported-rh] identifies the complete nontrivial zero spectrum with real critical-line ordinates. The real-axis asymptotic and the parity calculation still require their respective analytic arguments.

First consider interpolation of the known nuisance column when widths collide. The preceding integral representation and zeta limit give
$$
H_X(r)=Q_Y(r)\int\frac{1+u}{r+u}\,d\vartheta_X(u),\qquad
\pi_X\Rightarrow\pi_*,\qquad
d\pi_*(u)=\frac{du}{\pi\sqrt u(1+u)}.
$$
The positive measure $\pi_X-\vartheta_X$ has total mass $v(X)\to0$. For every fixed $m\ge0$ the kernel derivative is
$$
\partial_r^m\frac{1+u}{r+u}
=(-1)^m m!\frac{1+u}{(r+u)^{m+1}}.
$$
It is jointly continuous and bounded on $K\times[0,\infty]$, with value one at infinity for $m=0$ and zero for $m\ge1$. These bounds permit differentiation under the integral. Weak convergence and the total-variation estimate give pointwise convergence of each derivative. Joint continuity and a finite net in $K$ then make the convergence uniform. Together with $Q_Y\to(1+r)^k$, this proves $H_X\to H=(1+r)^k/\sqrt r$ in $C^{k-1}(K)$.

Newton divided differences satisfy $|f[r_1,\ldots,r_{m+1}]|\le\|f^{(m)}\|_{\infty,K}/m!$. Since the nodes lie in a fixed compact interval, the Newton basis has uniformly bounded coefficients. Thus the coefficients of $I_RH_X$ are uniformly bounded and converge to those of $I_RH$, uniformly over distinct $R$. Their evaluations and derivatives on a fixed negative interval converge as well. The integral representation of divided differences gives their continuous Hermite extension to colliding nodes. These bounds apply to interpolation of a known smooth function. Interpolation of arbitrary bounded nodal noise can still amplify errors as the width gaps shrink.

We compute the limiting interpolant by setting
$$
A_R(r)=\prod_j(r-r_j),\qquad C_R=\prod_j(1+r_j),\qquad
D_R(u)=\prod_j(u+r_j),\qquad h=I_RH.
$$
Since $H(r)=\pi^{-1}\int_0^\infty u^{-1/2}(1+r)^k/(r+u)\,du$, the interpolating polynomial for one resolvent kernel is
$$
Q_u(r)=\frac{(1+r)^k-(1-u)^kA_R(r)/A_R(-u)}{r+u}.
$$
Its numerator vanishes at $r=-u$, so $Q_u$ is a polynomial of degree at most $k-1$ and reproduces $(1+r_j)^k/(r_j+u)$ at every node. Applying the Newton bound to this smooth kernel shows that its coefficients multiplied by $u^{-1/2}$ are $O(u^{-1/2})$ at zero and $O(u^{-3/2})$ at infinity, uniformly for $R\in K^k$. We may therefore integrate coefficientwise and evaluate or differentiate at $r=-1$. Using $A_R(-1)/A_R(-u)=C_R/D_R(u)$ gives
$$
F(R):=h(-1)=\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-1}}{D_R(u)}\,du.
$$
For $k\ge2$, both $(1+r)^k$ and its first derivative vanish at $-1$, which yields
$$
h'(-1)-\frac{A_R'(-1)}{A_R(-1)}F(R)
=J(R):=\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-2}}{D_R(u)}\,du.
$$
Both integrands are integrable at zero and are respectively $O(u^{-3/2})$ and $O(u^{-5/2})$ at infinity. The apparent singularity from $r+u$ at $r=-1,u=1$ has been removed. Common integrable bounds also permit differentiation in node parameters and extend both formulas uniformly and continuously to collisions.

For odd $k$ the integrand for $F$ is nonnegative. On the fixed interval $u\in[1/4,1/2]$ the ratio $C_R/D_R(u)$ has a uniform positive lower bound, so $F(R)\ge c_0>0$. The common integrable majorant gives $F(R)\le C_0$. For even $k$, split at $u=1$ and invert the variable in the upper half to obtain
$$
F(R)=\frac{C_R}{\pi}\int_0^1 u^{-1/2}(1-u)^{k-1}
\left(\frac1{D_R(u)}-\frac1{\prod_j(1+r_ju)}\right)du.
$$
If every $r_j<1$, then $u+r_j<1+r_ju$ gives $F>0$. If every $r_j>1$, the inequalities reverse and $F<0$. For a band strictly on one side, compactness bounds $|F|$ away from zero, including on collision faces. Since $w_i\le1$ and one weight is one, uniform convergence of the interpolation coefficients gives
$$
\sup_{R\text{ distinct}}\bigl|W_R-|F(R)|\bigr|\longrightarrow0.
$$
This proves $W_R\asymp1$ in the odd and strictly one-sided regimes without a quantitative target-spacing condition. If an even-$k$ band merely touches one, the same sign comparison shows that limiting cancellation requires every node to equal one. A separated design therefore has no limiting cancellation, and cancellation along a varying design forces all nodes toward one. For $k=2$, the [two-width endpoint analysis](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-optimum) combines finite-scale tuning of colliding nodes with explicit noise amplification and proves the optimal predeclared order.

Suppose $k$ is even and $1\in\operatorname{int}K$. Choose $k/2$ distinct reciprocal pairs near one to form an interior tuple $R^0$ with a fixed positive separation. Then $D_R(u)=\prod_j(1+r_ju)$ and $F(R^0)=0$. At any even-$k$ zero, vary one node $r_j$, differentiate under the integral and subtract $F/(1+r_j)=0$ to get
$$
\partial_{r_j}F(R)
=-\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-1}}{D_R(u)}
\left(\frac1{r_j+u}-\frac1{r_j+1}\right)du<0.
$$
The bracket is $(1-u)/[(r_j+u)(r_j+1)]$, so its product with $(1-u)^{k-1}$ is strictly positive away from one.

For any known $t_X\to1$, fix the other nodes of $R^0$ and vary $r_j=b$ over a small closed interval about its original value $b_0$. The interval preserves distinctness, interiority and a fixed positive separation. The strict negative derivative makes $b_0$ the unique root of $F(R(b))$ there, with opposite signs at the endpoints. Uniform coefficient convergence gives
$$
\Phi_X(b):=(I_{R(b)}H_X)(-t_X)\longrightarrow F(R(b))
$$
uniformly on that interval. The intermediate value theorem supplies an exact finite-scale root $b_X$. Uniqueness of the limiting root gives $b_X\to b_0$. Only local uniqueness of the limiting root is needed, not uniqueness of a finite-scale root.

The function $\max_iw_i|y_i-t|$ is continuous and coercive, so a weighted center exists. Projecting a center to $[\min_i y_i,\max_i y_i]$ cannot increase the objective. Choose an optimal $t_X$ there, so $t_X\to1$. The exact tuned design $R_X$ just constructed satisfies $h_{R_X}(-t_X)=0$. The uniform derivative bound for the interpolating polynomials gives
$$
W_{R_X}\le C\max_iw_i|y_i-t_X|=C\Delta_w.
$$

For the converse take any distinct design. For even $k$ one has $J(R)\ge j_0>0$, since its integrand is nonnegative and uniformly positive on $[1/4,1/2]$. Choose a target $y_*$ whose weight is $w_*=1$. Uniform coefficient and evaluation convergence give $|F(R)|\le W_R+o(1)$ with the remainder uniform in $R$. The ratio $A_R'(-1)/A_R(-1)$ is uniformly bounded. Hence if $W_R$ is below a sufficiently small fixed threshold and $X$ is large, the derivative identity gives $h'(-1)\ge j_0/2$. Coefficient convergence and uniform polynomial derivative bounds then give $h_R'\ge j_0/4$ throughout the short negative target interval. Consequently
$$
w_i|y_i-y_*|
\le \frac4{j_0}w_i|h_R(-y_i)-h_R(-y_*)|
\le\frac8{j_0}W_R.
$$
Using $y_*$ as a candidate center gives $\Delta_w\le C W_R$. If $W_R$ is above the threshold, the uniform upper bound on $\Delta_w$ gives the same conclusion. Thus every design satisfies $W_R\gtrsim\Delta_w$, and the tuned design attains the reverse bound. All finite-scale weights are positive, and distinct targets cannot share one center, so $\Delta_w>0$. The fixed-design two-frame lower bound does not use width separation. Applying $W_R\gtrsim\Delta_w$ there and the upper bound for the tuned separated design proves the stated sharp risk over all predeclared designs.

We prove the even-case low-noise adaptive lower bound. The estimates above give $c\Delta\le W_R\le C$ uniformly over all distinct tuples, including collision approaches, and the tuned separated design supplies the matching upper bound. Before choosing a strategy, choose a sufficiently small fixed $c_1>0$ and fix
$$
a=c_1\sqrt{E/\Delta},\qquad t=c_1\sqrt{\Delta E},\qquad q=\sqrt{1+a^2},
$$
together with a weakest unit direction $e$ satisfying $\|P_\ell e\|\le s_\theta$ and a unit $f\perp e$. Now fix any deterministic strategy with at most $k$ queries. At every issued query $r$ before the $k$th, return the two plane projections of $qH_X(r)e$ divided by $M_X(r)$. Before answering the $k$th query, or after an early stop, let $S$ be the distinct widths already answered and take
$$
\ell(r)=\prod_{u\in S}(r-u).
$$
The empty product is one. Pad all selected widths to $k$ distinct points $R$ and put $h=I_RH_X$. Since $|S|\le k-1$, one has $\ell\in\mathcal P_{k-1}$. After a stop at $j<k$ queries, every answered width is a root, including the case $j=0$. All roots lie in the fixed positive band, all negative targets lie in a fixed negative interval, and some $w_i=1$, so uniformly
$$
\mathcal L_X(\ell)=\max_i w_i\prod_{u\in S}(y_i+u)\asymp1,\qquad
\|\ell\|_{\infty,K}\le C.
$$
Using one shared real frame throughout the band, construct
$$
p_\pm=\frac{\pm a h+t\ell}{2B},\qquad
n_\pm=\frac{e\mp a f}{q},\qquad
m_\pm=\frac{\pm a e+f}{q}.
$$
Each frame pair is orthonormal. Since $E\le c_0\Delta B^2$, $W_R\le C$ and $\Delta\le C$, sufficiently small fixed constants give
$$
aW_R+t\mathcal L_X(\ell)\le2B.
$$
Thus $\mathcal L_X(p_\pm)\le1$ and both models are legal. At every selected width $h=H_X$, and direct expansion gives
$$
Y_\pm=qH_Xe+\frac{t\ell}{q}f\pm\frac{at\ell}{q}e.
$$
Earlier replies are exact because $\ell=0$. If the $k$th query is issued, return the midpoint of the two models' planar readings there. In each plane the error before the multiplier is at most $C s_\theta at=Cc_1^2\xi\le\xi$. If this query repeats an earlier width, then $\ell=0$ and the same reply results. An early stop requires no further reply. The deterministic strategy therefore has one common complete transcript under both models. The signed residue formula gives offset separation modulo a common sign
$$
\frac dB\min\{aW_R,t\mathcal L_X(\ell)\}\gtrsim\frac{d\sqrt{\Delta E}}B.
$$
An estimate on the common transcript has at least half this error under one model, proving the lower bound. The tuned separated design gives the matching upper bound, and its exact Gram recovery covers $E=0$. Finally, admissible noise sets are nested as $E$ increases. Freeze the low-noise lower bound at $E=c_0\Delta B^2$ and combine it with the earlier all-band linear lower bound $d\min(1,E/B)$, valid for arbitrarily many adaptive queries, to obtain the stated monotone lower bound for all $E$.

For $k=2$ the reciprocal and midpoint formulas are exact. At distinct limiting widths $a,b$,
$$
(I_{a,b}H)(-1)=\frac{(1+a)(1+b)}{b-a}
\left(\frac{1+a}{\sqrt a}-\frac{1+b}{\sqrt b}\right).
$$
The parenthesis is $(\sqrt a-\sqrt b)(1-1/\sqrt{ab})$, so cancellation occurs if and only if $ab=1$. Put $y_1<y_2$, $g=y_2-y_1>0$ and $m_X=(y_1+y_2)/2$. When $1\in\operatorname{int}K$, fix an interior $a<1$ with $1/a$ also interior, and tune the other node with $t_X=m_X$. Then
$$
h_{R_X}(r)=A_X(r+m_X),\qquad
A_X=\frac{H_X(a)}{a+m_X}\asymp1,\qquad
W_{R_X}=\frac{A_Xg}{2}.
$$
The last equality uses $\max_iw_i=1$. Also $\Delta_w=w_1w_2g/(w_1+w_2)\asymp g$, because the two preparation coefficients $u_{x_i}$ have ratio tending to one. Thus every distinct two-width design satisfies $W_R\gtrsim g$. Exact midpoint tuning attains the gap order, with risk of order $d\min\{1,\sqrt{g\xi/s_\theta}/B_X\}$. The finite-scale root follows from the intermediate value argument without imposing a rate on $g\to0$.

Finally, prove the adaptive lower bound in the odd and strictly one-sided regimes. Choose $e$ in the weakest eigendirection of $P_1+P_2$ as above, and a unit $f\perp e$. Fix $C_0\ge1$ bounding $W_R$ for all distinct tuples. Before the algorithm starts, set
$$
\eta=c\min\left\{1,\frac{\sqrt{\xi/s_\theta}}{B_X}\right\},\qquad
\lambda=\eta/C_0,\qquad \alpha=\arctan(B_X\lambda),
$$
where $c>0$ is a sufficiently small fixed constant. At a query $r$, return both projections of $Y_{\mathrm{mid}}(r)$ divided by $M_X(r)$, where
$$
Y_{\mathrm{mid}}(r)=H_X(r)\sec\alpha\,e+B_X\eta\cos\alpha\,f.
$$
This response function is fixed before the run. After the transcript, pad its distinct queried widths to $k$, put $h_R=I_RH_X$, and use the earlier symmetric frame rotations with
$$
p_0=\frac{\eta+\lambda h_R}{2},\qquad
p_1=\frac{\eta-\lambda h_R}{2}.
$$
Both allocations are legal since $\mathcal L_X(p_j)\le(\eta+\lambda W_R)/2\le\eta\le1$. At every queried width, $h_R=H_X$ and $\tan\alpha=B_X\lambda$ give
$$
\frac{Y_0(r)+Y_1(r)}2=Y_{\mathrm{mid}}(r),\qquad
Y_1(r)-Y_0(r)=-2B_X\eta\sin\alpha\,e.
$$
Since $\|P_\ell e\|\le s_\theta$ and $M_X$ is bounded below, the true conditional planar differences are $O(s_\theta B_X^2\eta^2)$. Choosing $c$ small puts the fixed transcript in both admissible noise balls. The difference and sum of the offset vectors have maximal norms $d\lambda W_R$ and $d\eta$, respectively. Their distance modulo sign is therefore $d\min(\lambda W_R,\eta)\asymp d\eta$. This proves the lower bound for every deterministic adaptive strategy with at most $k$ queries. A fixed separated $k$-width design gives the matching upper bound.

### Sharp recovery of two coalescing targets at every noise radius

For $k=2$ and $1\in\operatorname{int}K$, the sharp deterministic minimax error with at most two adaptive paired-width queries is
$$
\mathfrak R_X^{\mathrm{ad}}\asymp
d\min\left\{1,\max\left\{\frac EB,
\min\left(\frac{\sqrt{gE}}B,\left(\frac{g^2E}{B^2}\right)^{1/3}\right)\right\}\right\},
\qquad E=\xi/s_\theta\ge0.
$$
Here $g=y_2-y_1>0$ and $B=B_X>0$. This is a written result in the same common orthonormal frame model and legal radius-$d$ box. Its constants are uniform as above, including in $d$, $g$, $\theta$ and $E$, for sufficiently large $X$. At $E=0$ recovery is exact. The square-root and cubic terms meet at $E=gB^2$, and saturation occurs at $E_{\mathrm{cap}}=\min(B,B^2/g^2)$. The cubic and linear terms cross at $E=g\sqrt B$ if this lies below saturation.

We first record the finite-scale facts used in the proof. The two weights satisfy $w_i\asymp1$ and $\max_iw_i=1$. Every distinct pair has $cg\le W_R\le C$, with a uniform bound on the derivative of its affine interpolant $h_R$, even when the widths approach each other. The midpoint design has $W_R\asymp g$. Applying the physical legality comparison to that design gives $B/g\lesssim X^{-1/2}=o(1)$. Also $H_X$ and $M_X$ have uniform positive lower and upper bounds on $K$.

Fix an interior $a<1$ whose reciprocal is interior. The preceding tuning argument supplies a fixed closed interval of possible second widths $b>a$, near $1/a$, separated from $a$. For the exact finite-scale target $y_*$ with $w_*=1$, the continuous function $b\mapsto h_{a,b}(-y_*)$ has opposite signs of fixed size at the interval endpoints for large $X$. This follows from its uniform convergence to $F(a,b)$ and the strict negative derivative at the reciprocal root. Its range therefore contains $[-\varepsilon,\varepsilon]$ for a fixed $\varepsilon>0$. The same interval permits exact midpoint cancellation. For every such $b$, set
$$
h=h_{a,b},\qquad
\ell(r)=\frac{H_X(b)(r-a)}{b-a},\qquad
q(r)=2Bp(r)=c h(r)+t\ell(r).
$$
Then $\ell(a)=0$, $\ell(b)=H_X(b)$, and $-C\le\ell(-y_i)\le-c_1<0$ uniformly. Legality gives $\mathcal L_X(q)\le2B$. Since $w_i\asymp1$, interpolation at the two negative targets bounds $\|q\|_{\infty,K}\le CB/g=o(1)$, hence $c$ and $t$ are uniformly bounded for these separated positive widths.

For the upper bound with $0<E\le E_{\mathrm{cap}}\le B=o(1)$, reconstruct full vectors with the preceding two-projector left inverse, and divide by $H_X$ at each node. Their errors are $O(E)$. The first query is at $a$. From its reconstructed normalized vector $\widetilde Z_a$, form the pilot
$$
A=\sqrt{\max(0,\|\widetilde Z_a\|^2-1)}.
$$
After the second query, choose a model minimizing the maximum planar discrepancy over the compact legal class. The true model is feasible at discrepancy $\xi$. Thus the true model and every legal fit with discrepancy at most $\xi$ obey
$$
Z_a=n+cm,\qquad Z_b=n+(c+t)m,\qquad
|c^2-A^2|\le CE,\qquad
\bigl||t|-|t'|\bigr|\le CE.
$$
Primes denote any second fit. The first inequality uses $\|n+cm\|^2=1+c^2$ and bounded legal means. The second follows from $Z_b-Z_a=tm$ and the reverse triangle inequality. These estimates hold for all fits, regardless of their frames.

For $0\le E\le gB^2$, use the fixed midpoint design and its proved square-root upper bound. Now suppose $gB^2\le E\le E_{\mathrm{cap}}$ and put
$$
T=L(BE/g)^{1/3}.
$$
Choose the fixed constant $L$ large. Since $E\ge gB^2$ and $E\le B^2/g^2$, one has $T\ge L\max(B,\sqrt E)$. If $A\le T$, use midpoint tuning and orient each fit by the common sign change $(q,m)\mapsto(-q,-m)$ so that $t\ge0$. Then $|c|\le CT$, $|t-t'|\le CE$, and
$$
\mathcal L_X(q-q')\le C(gT+E).
$$
This orientation also covers $t=0$.

If $A>T$, orient each fit with $c>0$. For large $L$ the pilot inequality gives $c/A\in[1/2,2]$ and $|c-c'|\le CE/A$. Choose the second width to satisfy
$$
h(-y_*)=\kappa B/A
$$
with fixed $\kappa\ge8$. This is feasible in the same interval because $B/A<1/L$. At this exact target, $ch(-y_*)\ge\kappa B/2>2B$ and $|q(-y_*)|\le2B$, so $\ell(-y_*)<0$ forces $t>0$ for every fit. The residual inequality therefore gives $|t-t'|\le CE$ in the same orientation as $c>0$. The derivative bound gives $W_R\le C(B/A+g)$, hence
$$
\mathcal L_X(q-q')\le C\left(E+\frac{BE}{A^2}+\frac{gE}{A}\right)
\le C(E+gT).
$$
Indeed $BE/T^2=gT/L^3$ and $E/A\le E/T\le T$. In both branches the signed residue formula converts this into error $Cd(E+gT)/B$ modulo one sign. The inequality $\sqrt{gE}/B\le(g^2E/B^2)^{1/3}$ holds exactly when $E\le gB^2$. In that range $E/B\le\sqrt{gE}/B$ for large $X$. On the middle range, $(E+gT)/B$ is comparable to the maximum of the linear and cubic terms. Both terms are at most one up to $E_{\mathrm{cap}}$. For $E\ge E_{\mathrm{cap}}$ output zero, proving the claimed upper bound at every radius.

For the lower bound, the existing low-noise adaptive result and $\Delta_w\asymp g$ give $d\sqrt{gE}/B$ up to a fixed multiple of $gB^2$. Monotonicity of the noise classes extends this order across the interval between that threshold and $E=gB^2$. The earlier lower bound $d\min(1,E/B)$ holds for arbitrarily many adaptive queries. It remains to prove the cubic lower bound for
$$
gB^2\le E\le E_{\mathrm{cap}}
$$
Before fixing a strategy, choose sufficiently small positive constants $\alpha,\eta$ and set
$$
a_0=\alpha(BE/g)^{1/3},\qquad z=ga_0,\qquad Q(c)=\sqrt{1+c^2}.
$$
Then $\alpha B\le a_0\le\alpha B/g=o(1)$ and $z\le\alpha B$. Choose a weakest unit direction $e$ with $\|P_\ell e\|\le s_\theta$ and a unit $f\perp e$. At the first query $r_1$, return the projections of $Q(a_0)H_X(r_1)e/M_X(r_1)$. This answer is fixed before the second width is chosen. After the strategy selects its second width, pad the distinct queried widths to two distinct nodes $R$ if necessary. For a stop after one query use $r_1$ and any other legal node. Put
$$
h=I_RH_X,\qquad W=\mathcal L_X(h),\qquad \ell(r)=r-r_1,\qquad
n(c)=\frac{e-cf}{Q(c)},\qquad m(c)=\frac{ce+f}{Q(c)}.
$$
These are orthonormal frames fixed across the band, and $\mathcal L_X(\ell)\asymp1$, $\|\ell\|_{\infty,K}\le C$. A strategy issuing no query has the same empty transcript for zero offsets and any legal offset vector of norm $d$, which already gives a stronger lower bound.

If $a_0W\le B$, use the two models with frames at $c=\pm a_0$ and
$$
q_\pm=\pm a_0h+t\ell,\qquad t=\eta z>0.
$$
The coefficient $t$ is the same in both models. They are legal because $\mathcal L_X(q_\pm)\le B+C\eta z\le2B$. At the selected nodes their full multiplied means are
$$
Y_\pm=Q(a_0)H_Xe+\frac{t\ell}{Q(a_0)}f
\pm\frac{a_0t\ell}{Q(a_0)}e.
$$
The first reply is exact in both models since $\ell(r_1)=0$. Return their midpoint at the second node. The errors are in the weak direction and have magnitude at most $Ca_0t$ before projection. Since
$$
\frac{a_0z}{E}=\frac{\alpha^3B}{a_0}\le\alpha^2,
$$
division by $M_X$ and projection put them inside the noise radius $\xi$. The difference and sum of $q_+$ and $q_-$ give offset separation modulo one sign
$$
\frac dB\min\{a_0W,t\mathcal L_X(\ell)\}\ge c_2 dz/B,
$$
using $W\ge cg$.

If $a_0W>B$, then $W>g/\alpha$. At the finite target with $w_*=1$, write $h_*=h(-y_*)$ and $\ell_*=\ell(-y_*)$. Uniform affine derivative bounds give $|h_*|\ge W-Cg\ge W/2$ for small $\alpha$. Set
$$
t_0=-a_0h_*/\ell_*,\qquad \delta=\eta z/W,\qquad
q_c=c h+t_0\frac{Q(c)}{Q(a_0)}\ell,
\qquad c\in\{a_0,a_0+\delta\}.
$$
Use the frame $(n(c),m(c))$ for each model. Here $|t_0|\le Ca_0W$, $\delta/a_0=\eta g/W<\eta\alpha$, and $a_0=o(1)$. The polynomial $q_{a_0}$ vanishes at $-y_*$ and has derivative $O(a_0)$, so $\mathcal L_X(q_{a_0})\le Cz$. Also $|Q(a_0+\delta)-Q(a_0)|\le Ca_0\delta$ gives $\mathcal L_X(q_{a_0+\delta}-q_{a_0})\le CW\delta$. Thus both models are legal for sufficiently small fixed constants. At the same target,
$$
q_{a_0+\delta}(-y_*)
=h_*\left[\delta-a_0\left(\frac{Q(a_0+\delta)}{Q(a_0)}-1\right)\right],
\qquad |q_{a_0+\delta}(-y_*)|\ge c_3\eta z.
$$
Since $q_{a_0}(-y_*)=0$, both the sum and difference have this lower bound there. Their offset distance modulo one sign is at least $c_4 dz/B$.

At every selected node, direct expansion gives
$$
Y_c=\left[Q(c)H_X+\frac{ct_0\ell}{Q(a_0)}\right]e
+\frac{t_0\ell}{Q(a_0)}f.
$$
The two means differ only along $e$, by at most $Ca_0\delta$. At the first node the model with $c=a_0$ gives exactly the already issued reply. The other model's full first discrepancy, and the half discrepancy at a second-node midpoint reply, satisfy
$$
\frac{a_0\delta}{E}=\frac{\eta\alpha^3B}{a_0W}<\eta\alpha^3.
$$
Projection and division by $M_X$ therefore make both replies admissible. If the second width repeats $r_1$, return the first reply again. A stop after one reply needs no further answer. These rules apply in both cases and give one complete deterministic transcript under two legal models, even though the models are chosen after the adaptive second width. Every estimator has error at least half their distance modulo one sign, proving $\mathfrak R_X^{\mathrm{ad}}\gtrsim dz/B\asymp d(g^2E/B^2)^{1/3}$ on the middle range.

At $E_{\mathrm{cap}}=B$, the linear lower bound is of order $d$. At $E_{\mathrm{cap}}=B^2/g^2\le B$, the cubic lower bound is of order $d$. Monotonicity supplies saturation thereafter. Combining these with the low-noise and linear bounds proves the formula for every $E\ge0$. The argument uses $1\in\operatorname{int}K$ and two targets throughout.
