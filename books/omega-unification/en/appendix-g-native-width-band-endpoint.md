# Two-width recovery at a band endpoint {#ou-native-two-width-band-endpoint}

For two coalescing actual zeta targets, we determine the sharp deterministic two-query adaptive recovery order at every noise radius when $s_\theta$ has a fixed positive lower bound. For arbitrary positive plane angles we prove uniform lower and upper bounds, and an actual-zeta counterexample rules out extending the same $E$-only law uniformly in the angle. We also determine the sharp rate for every predeclared distinct width pair and optimize that design over a band with endpoint $1$. The finite-scale resolvent minimum controls both the left/right comparison and the transition through saturation.

Keep the [two calibrated plane recovery model](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes) and the coalescing zeta interpolation argument on that page. The results and proofs below are written derivations. The spectral identification uses the book's frozen classical RH [@thm-ou-ch03-imported-rh]. The analytic input is the [real-axis resolvent](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale), with the required twice differentiated proof retained here.

## Model and sharp two-width rate {#ou-native-two-width-rate}

Let $\mu$ be the counting measure of the actual nontrivial zeta zeros at squared ordinates $x=\gamma_o^2$. Count both signs of the ordinates with analytic multiplicity, aggregating the mass at each squared location. Take two distinct target atoms $x_1<x_2$ with
$$
y_i=x_i/X\longrightarrow1,\qquad g=y_2-y_1>0,\qquad
m_X=(y_1+y_2)/2.
$$
Fix a compact positive interval $K=[r_-,r_+]$ with nonempty interior. The physical squared width is $z=rX$, where $r\in K$. Write
$$
\begin{aligned}
u_x&=\frac{\sqrt x}{x+1/4},&
S(z)&=\int\frac{d\mu(x)}{x+z},&
S_2(z)&=\int\frac{u_x^2\,d\mu(x)}{x+z},&v(z)&=S_2(z)/S(z),\\
D_i&=u_{x_i}|x_2-x_1|,&D_{\min}&=\min_iD_i,&
B=B_X&=\frac{dD_{\min}}{X^2S(X)},\\
Q_Y(r)&=(r+y_1)(r+y_2),&
F_X(r)&=Q_Y(r)S(rX)/S(X),\\
H_X(r)&=(1-v(rX))F_X(r),&
M_X(r)&=(1+v(rX))F_X(r).
\end{aligned}
$$
The legal offsets are real signed changes $d_i$ from the symmetric allocation, supported on these two atoms, with $|d_i|\le d$ and $0<d\le\min_i\mu(\{x_i\})$. Represent them by an affine polynomial $p$ and put
$$
\begin{aligned}
\rho_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right)\frac{D_{\min}}{D_i},&
w_i&=|\rho_i|,\\
\mathcal L_X(p)&=\max_i w_i|p(-y_i)|,&
d_i&=d\rho_i p(-y_i).
\end{aligned}
$$
Thus the legal box is exactly $\mathcal L_X(p)\le1$, includes zero offsets, and has $w_i\asymp1$ and $\max_iw_i=1$. The first comparison follows from $u_{x_1}/u_{x_2}\to1$.

Two known observation planes $E_1,E_2$ observe the same preparation in common coordinates, with orthogonal projectors $P_1,P_2$. Their normal lines have angle $0<\theta\le\pi/2$. Put $s_\theta=\sqrt{1-\cos\theta}$ and $E=\xi/s_\theta$. The unknown real pair $(n,m)$ is orthonormal in $\mathbb R^3$ and is shared across all widths and both planes. The full multiplied mean is
$$
Y(r)=H_X(r)n+2Bp(r)m.
$$
The true conditional mean in plane $\ell$ is $P_\ell Y(r)/M_X(r)$. Each reading admits an arbitrary Euclidean error of size at most $\xi$ before multiplication, separately in each plane at each width. Reading both planes at one width counts as one paired width.

Predeclare $R=(r_1,r_2)$ with $r_1<r_2$ and set
$$
L=r_2-r_1,\qquad h=h_R=I_RH_X,\qquad W=W_R=\mathcal L_X(h).
$$
Let $\mathfrak R_X(R,\theta,d,\xi)$ be the minimax value of $\min_{s=\pm1}\max_i|\widehat d_i-sd_i|$ over all shared orthonormal frames, the radius-$d$ offset box and the allowed noise. For sufficiently large $X$, every distinct width pair satisfies
$$
\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{WE/L}}{B}\right\}.
$$
The constants depend on the fixed band and fixed spectrum and are uniform in the width gap, target gap, admissible $d$, plane angle and all $\xi\ge0$. The nodes may depend on the known spectrum and target locations and may approach each other arbitrarily as $X$ varies. Recovery is exact at $E=0$. This predeclared result is complemented below by the [sharp adaptive low-noise order](#ou-native-two-width-endpoint-low-noise), the [angle-uniform cube-root window](#ou-native-two-width-endpoint-cubic-window), and the [all-noise bounded-angle law and general-angle bounds](#ou-native-two-width-endpoint-all-noise).

## Proof for arbitrary separation {#ou-native-two-width-proof}

First check that the interpolation estimates on the preceding page apply to endpoint bands. Its compactified Stieltjes representation gives
$$
H_X(r)=Q_Y(r)\int\frac{1+u}{r+u}\,d\vartheta_X(u),\qquad
d\pi_*(u)=\frac{du}{\pi\sqrt u(1+u)},
$$
Here $\pi_X$ is the law of $u=x/X$ under the probability weights $d\mu(x)/[(x+X)S(X)]$, and $d\vartheta_X(u)=(1-u_{Xu}^2)\,d\pi_X(u)$. The preceding page proves $\pi_X\Rightarrow\pi_*$, and the positive measure $\pi_X-\vartheta_X$ has mass $v(X)=o(1)$. The kernel and its $r$ derivative are jointly continuous and bounded on a fixed positive compact interval times $[0,\infty]$. Hence $H_X\to H=(1+r)^2/\sqrt r$ in $C^1$. Affine divided differences are bounded by the derivative, so the coefficients of $h_R$ and its derivative on the negative target interval are uniformly bounded. They converge to the corresponding quantities for $h_R^0=I_RH$, uniformly over all distinct $R$, including their Hermite limits at collisions.

To check the required positive lower bound, put $A_R(r)=(r-r_1)(r-r_2)$, $C_R=(1+r_1)(1+r_2)$ and $D_R(u)=(u+r_1)(u+r_2)$. The differentiated identity on the preceding page, at $k=2$, is
$$
(h_R^0)'(-1)-\frac{A_R'(-1)}{A_R(-1)}h_R^0(-1)
=\frac{C_R}{\pi}\int_0^\infty\frac{u^{-1/2}}{D_R(u)}\,du\ge j_0>0.
$$
A common integrable bound and the positive compact interval give $j_0$ uniformly in $R$. Choose a target with $w_*=1$. Coefficient convergence and $y_*\to1$ give $|h_R^0(-1)|\le W+o(1)$. If $W$ is below a sufficiently small fixed threshold, the identity and boundedness of $A_R'/A_R$ imply $h_R'\ge j_0/4$ for large $X$. Thus
$$
g\,j_0/4\le|h_R(-y_1)-h_R(-y_2)|\le C W.
$$
If $W$ exceeds that threshold, $g\to0$ gives the same comparison. Consequently $W\gtrsim g>0$ and $W\le C$ for every distinct pair. This argument needs a positive compact band. The interiority of $1$ was used on the preceding page to construct a separated tuned design.

The polynomial $h/W$ corresponds to a legal allocation with maximal offset exactly $d$. At the two nodes $h=H_X$, and the signed preparation ratio $t$ obeys
$$
t(r_jX)=\frac{B}{W}(1-v(r_jX)).
$$
The positive resolvent weights give $|t|\le\max_i u_{x_i}\lesssim X^{-1/2}$, while $1-v\to1$ uniformly on the band. Therefore
$$
B/W\lesssim X^{-1/2}.
$$
This physical legality comparison applies at the selected nodes regardless of their separation. Also $H_X$ and $M_X$ have uniform positive lower and finite upper bounds on the band.

For the upper bound, the two-plane projection operator has smallest singular value $s_\theta$. Its left inverse recovers $Y(r_j)$ from the noisy projections with error $O(E)$. Both affine Lagrange coefficients at $-y_i$ have absolute value at most $C/L$. Interpolate and apply the signed weighted evaluation $T_iq=\rho_iq(-y_i)$ to obtain vectors
$$
Z_i=\rho_i h(-y_i)n+2B\rho_i p(-y_i)m,\qquad
\|\widetilde Z_i-Z_i\|\le CE/L.
$$
Their true norms are $O(W+B)=O(W)$. Write $a_i=\rho_i p(-y_i)=d_i/d$ and $\omega_i=\rho_i h(-y_i)$. Orthonormality gives the exact Gram correction
$$
Z_i\cdot Z_j-\omega_i\omega_j=4B^2a_i a_j.
$$
Expanding the noisy inner products yields
$$
\|\widetilde G-4B^2aa^{\mathsf T}\|_{\mathrm F}
\lesssim WE/L+(E/L)^2.
$$
Fit the offset outer product over the compact box $[-1,1]^2$. The true vector is feasible, so the fitted and true outer products differ by at most twice this bound. For real vectors $a,b$, orient the sign of $b$ so that $q=a\cdot b\ge0$, and put $A=\|a\|$, $D=\|b\|$. Then
$$
\begin{aligned}
\|a-b\|^2&=(A-D)^2+2(AD-q)\\
&\le|A^2-D^2|+2\sqrt{A^2D^2-q^2}\\
&\le(1+\sqrt2)\|aa^{\mathsf T}-bb^{\mathsf T}\|_{\mathrm F}.
\end{aligned}
$$
The last step uses the expansion $(A^2-D^2)^2+2(A^2D^2-q^2)$ of the squared Frobenius norm. Hence the offset error is at most
$$
C\frac dB\left(\sqrt{WE/L}+E/L\right)
$$
modulo one common sign. If $WE/L\le B^2$, then $E/L\le B^2/W\lesssim W/X$, so the linear term is absorbed into the square-root term. In the remaining case output zero to obtain the cap at $d$. At $E=0$ the Gram outer products agree exactly, and the same inequality gives exact recovery, including zero offsets.

For the lower bound let $E>0$, fix a sufficiently small $\varepsilon>0$, and take
$$
\ell(r)=r-r_1,\qquad
a=\varepsilon\min\left\{B/W,\sqrt{E/(WL)}\right\},\qquad
t=aW>0,\qquad q=\sqrt{1+a^2}.
$$
Let $e$ be a unit eigenvector of $P_1+P_2$ for its weakest eigenvalue $s_\theta^2$, and let $f\perp e$ be a unit vector. Use the two fixed real orthonormal frames and polynomials
$$
\begin{aligned}
n_\pm&=(e\mp af)/q,&m_\pm&=(\pm ae+f)/q,\\
2Bp_\pm&=\pm ah+t\ell.
\end{aligned}
$$
The two models use the same positive coefficient $t$. Since the negative targets and positive nodes lie in fixed compact intervals, $\mathcal L_X(\ell)\asymp1$. Thus $\mathcal L_X(2Bp_\pm)\le CaW\le2B$, and both models lie in the original legal box.

At both nodes $h=H_X$, so direct expansion gives
$$
Y_\pm=qH_Xe+\frac{t\ell}{q}f\pm\frac{at\ell}{q}e.
$$
The common first reply is exact. At the second node return the midpoint of the two models' mean readings in each plane. Since $\|P_\ell e\|\le s_\theta$ and $M_X$ is bounded below, each plane's error before multiplication is at most
$$
Cs_\theta atL=Cs_\theta a^2WL\le C\varepsilon^2\xi\le\xi.
$$
The maximum norms of the difference and sum of the two offset vectors are $daW/B$ and $dt\mathcal L_X(\ell)/B$, respectively, both comparable to $daW/B$. Their distance modulo a common sign has the same order. The common complete transcript forces every estimator to have at least half this error under one model. This proves the lower bound. At $E=0$ the stated lower bound is zero, and the exact reconstruction above handles the boundary case.

## Optimal predeclared design in an endpoint band {#ou-native-two-width-endpoint-optimum}

For every fixed even target count, the [endpoint width theorem](appendix-g-native-even-target-endpoint-width.md#ou-native-even-target-endpoint-width) gives the optimal predeclared order and its actual midpoint left-right comparison.

Now let $K$ have endpoint $1$. Write $r=1+\sigma s$, where $\sigma\in\{-1,1\}$ points into the band, $0\le s\le b_K$ and $b_K>0$ is fixed, with the entire band positive. Put
$$
G_X(r)=\frac{H_X(r)}{r+m_X},\qquad G(r)=\frac{1+r}{\sqrt r}.
$$
On a fixed positive neighborhood of $1$, convergence $G_X\to G$ in $C^2$ gives a unique local critical point $r_*\to1$. Define
$$
\delta=\bigl(\sigma(r_*-1)\bigr)_+.
$$
For sufficiently large $X$, the design coefficient defined using this actual finite-scale critical point satisfies
$$
\inf_{r_1<r_2,\ r_i\in K}\frac{W_R}{r_2-r_1}
\asymp\min\{1,g/\delta\},
$$
with the right side defined to be one when $\delta=0$. The arbitrary-separation rate gives the optimal predeclared two-width risk
$$
\inf_R\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{E\min\{1,g/\delta\}}}{B}\right\}.
$$
These comparisons use the actual critical point of $G_X$ at each sufficiently large finite $X$. They state uniform orders. The next section computes the asymptotic expansion of the critical point.

To prove $C^2$ convergence, apply the compactified kernel argument on a slightly larger positive interval around $1$. For $j=0,1,2$,
$$
\partial_r^j\frac{1+u}{r+u}=(-1)^j j!\frac{1+u}{(r+u)^{j+1}}.
$$
These kernels are continuous and bounded on the compactified product. Weak convergence and the removed mass $v(X)=o(1)$ give pointwise derivative convergence, and a finite net makes it uniform. Together with $Q_Y\to(1+r)^2$ and $m_X\to1$, this gives the required $C^2$ convergence. Since $G'(1)=0$ and $G''(1)=1/2$, curvature has a positive lower bound on a fixed small neighborhood and the derivatives at its endpoints have opposite signs. Thus $r_*$ exists, is locally unique and tends to $1$.

For every distinct pair, the affine derivative bound and $w_i\le1$ give $W\lesssim g+|h(-m_X)|$. Conversely, $w_i\asymp1$ and evaluation at the midpoint give $|h(-m_X)|\le CW$, and we have already proved $g\lesssim W$. Hence
$$
W\asymp g+|h(-m_X)|.
$$
Direct Lagrange evaluation gives
$$
h(-m_X)=\frac{(r_1+m_X)(r_2+m_X)}{r_2-r_1}
\bigl[G_X(r_1)-G_X(r_2)\bigr].
$$

Put $\Phi_X(s)=G_X(1+\sigma s)$. If the critical point lies outside the band, integrate positive curvature from that point in the local neighborhood to get $\Phi_X'(s)\ge cs$. If it lies inside, integrate the uniform lower and upper curvature bounds up or down from $s=\delta$ to obtain
$$
\Phi_X'(s)\ge cs-C\delta.
$$
Away from a small neighborhood of zero, uniform derivative convergence and $\sigma G'(1+\sigma s)>0$ extend this bound across the band after decreasing $c$. The two nodes' $s$ coordinates also have gap $L$, so the mean derivative is at least $cL/2-C\delta$. Thus for $L\ge C'\delta$, one has $|h(-m_X)|\gtrsim L$ and $W/L\gtrsim1$, including when $\delta=0$. If $L<C'\delta$, the bound $W\gtrsim g$ gives $W/L\gtrsim g/\delta$. These two cases prove the lower bound.

A fixed separated pair gives $W/L=O(1)$. If $\delta>0$, place one node at $s=0$ and seek the other after the minimum with $\Phi_X(s)=\Phi_X(0)$. On a fixed small neighborhood take $0<c_0\le\Phi_X''\le C_0$. We have $\Phi_X(\delta)<\Phi_X(0)$ and $\Phi_X'(0)\ge-C_0\delta$, while
$$
\Phi_X(s)-\Phi_X(0)\ge-C_0\delta s+c_0s^2/2.
$$
For fixed $M>2C_0/c_0$, the right side is strictly positive at $s=M\delta$. The intermediate value theorem supplies a matching node in $(\delta,M\delta)$, at distance $\asymp\delta$ from the endpoint and inside the band for sufficiently large $X$. This pair has $h(-m_X)=0$, hence $W\asymp g$ and $W/L\asymp g/\delta$. Choosing the better of this pair and the fixed separated pair proves the upper bound and the risk formula.

## Twice differentiated correction for the actual zeta resolvent {#ou-native-two-width-zeta-shift}

In this section set $X=(x_1+x_2)/2$, so $m_X=1$, and write $\Lambda_X=\log X-2\log(2\pi)$. The tangent admission page already gives the [finite-scale correction to the single-target optimal width](appendix-g-native-tangent-admission-mask.md#ou-native-signed-optimum-width). Here we control two derivatives of $S-S_2$ directly and compute the critical point for the two targets.

With the stated convention of both signed ordinates and analytic multiplicities, Riemann–von Mangoldt gives the square-counting function
$$
N(x)=\mu((0,x])
=\frac{\sqrt x}{\pi}\left(\log\frac{\sqrt x}{2\pi}-1\right)
+O(\log(2+x)).
$$
Call the displayed smooth term $N_0(x)$ and use it for all $x>0$. It tends to zero at zero, and
$$
N_0'(x)=\frac{\log x-2\log(2\pi)}{4\pi\sqrt x}
$$
is integrable near zero against the resolvent kernel. Put $R(x)=N(x)-N_0(x)$. For $j=0,1,2$, differentiation of the Stieltjes integral is valid locally at each positive $z$, since its derivatives are dominated by a constant times $(x+z)^{-1}$ and $S(z)<\infty$. Integration by parts for the remainder gives
$$
\begin{aligned}
\frac{d^j}{dz^j}\left(S(z)-\int_0^\infty\frac{N_0'(x)}{x+z}\,dx\right)
&=(-1)^j j!(j+1)\int_0^\infty\frac{R(x)}{(x+z)^{j+2}}\,dx,\\
\left|\frac{d^j}{dz^j}\left(S(z)-\int_0^\infty\frac{N_0'(x)}{x+z}\,dx\right)\right|
&\le C_j\int_0^\infty\frac{\log(2+x)}{(x+z)^{j+2}}\,dx\\
&=O_j\!\left(\frac{\log z}{z^{j+1}}\right).
\end{aligned}
$$
The boundary term at zero vanishes because $N(0)=N_0(0)=0$. The term at infinity vanishes by $R(x)=O(\log(2+x))$. The last estimate follows from $x=zu$ and integrability of $(1+u)^{-j-2}(1+\log(1+u))$ as $z\to\infty$.

The same substitution $x=zu$ evaluates the smooth density integral exactly as
$$
\int_0^\infty\frac{N_0'(x)}{x+z}\,dx
=\frac{\log z-2\log(2\pi)}{4\sqrt z}.
$$
Here $\int_0^\infty du/(\sqrt u(1+u))=\pi$, and the corresponding integral with $\log u$ vanishes because inversion $u\mapsto1/u$ changes its sign. The remainder bounds above control the zeroth, first and second derivatives of the error in this approximation to $S$.

Also $u_x^2\lesssim(1+x)^{-1}$ on the zeta spectrum, so $\int u_x^2\,d\mu(x)<\infty$. Differentiation under the integral gives
$$
|S_2^{(j)}(z)|\le C_j z^{-j-1},\qquad j=0,1,2.
$$
With $z=rX$, each $j$th derivative in $r$ introduces a factor $X^j$. Dividing by $S(X)\sim\Lambda_X/(4\sqrt X)$ gives, as functions on a fixed positive neighborhood of $1$,
$$
\frac{S(rX)-S_2(rX)}{S(X)}
=r^{-1/2}\left(1+\frac{\log r}{\Lambda_X}\right)
+O_{C^2}(X^{-1/2}).
$$
Thus the integration-by-parts estimates control the errors through both derivatives used below.

Since $v=S_2/S$, we have $H_X=Q_Y(S(rX)-S_2(rX))/S(X)$. Midpoint normalization gives $y_1=1-g/2$ and $y_2=1+g/2$, hence
$$
G_X(r)=\left(r+1-\frac{g^2}{4(r+1)}\right)
\frac{S(rX)-S_2(rX)}{S(X)}.
$$
Differentiating at $r=1$ gives
$$
G_X'(1)=\frac{2}{\Lambda_X}+\frac{g^2}{8}
-\frac{g^2}{8\Lambda_X}+O(X^{-1/2})>0
$$
for sufficiently large $X$, with $g\to0$. Since $G_X''\to G''$ uniformly near $1$, $r_*\to1$ and $G''(1)=1/2$, the mean value theorem yields
$$
1-r_*=\left(\frac4{\Lambda_X}+\frac{g^2}{4}\right)(1+o(1)).
$$
The error $O(X^{-1/2})$ is $o(1/\Lambda_X+g^2)$. This equivalent therefore holds for every coalescence rate and retains the two-target $g^2$ term.

## Risks on the two sides and their scope {#ou-native-two-width-endpoint-risk}

For a band extending right from $1$, sufficiently large $X$ has $r_*<1$ and hence $\delta=0$. For a band extending left, $\delta=1-r_*\asymp1/\log X+g^2$. Consequently
$$
\inf_R\frac{W_R}{L}\asymp
\begin{cases}
1,&K=[1,r_+],\quad r_+>1,\\
\min\{1,g\log X\},&K=[r_-,1],\quad 0<r_-<1.
\end{cases}
$$
If $g\log X\le1$, then $g^2=O((\log X)^{-2})$, so the left-side value of $g/\delta$ is comparable to $g\log X$. If $g\log X\ge1$, then $\delta/g\lesssim1/(g\log X)+g\lesssim1$, making the capped coefficient comparable to one. This proves the orders on both sides for every coalescence rate.

The corresponding optimal predeclared two-width risks are
$$
\inf_R\mathfrak R_X(R,\theta,d,\xi)\asymp
\begin{cases}
d\min\{1,\sqrt E/B\},&K=[1,r_+],\\
d\min\{1,\sqrt{E\min\{1,g\log X\}}/B\},&K=[r_-,1].
\end{cases}
$$
When $g\log X\to0$, the left-side design coefficient $W_R/L$ is of smaller order than the right-side coefficient, and the square-root noise coefficient improves by a factor of order $\sqrt{g\log X}$. The risk retains its cap at $d$. For positive noise sequences with $E/B^2=O(1)$, the ratio of the left-side risk to the right-side risk tends to zero. More generally, $E g\log X/B^2\to0$ still gives a strict improvement in risk order. Once $E\min\{1,g\log X\}\gtrsim B^2$, both sides have risk of order $d$.

The endpoint designs use the finite-scale function $G_X$. Its limit $G$ has its minimum exactly at $1$, and the twice differentiated counting term determines the leftward displacement of the finite-scale minimum. This establishes the optimal predeclared two-width order. The following sections prove the adaptive low-noise and cube-root orders uniformly in the angle, then continue through saturation with matching bounds for $s_\theta$ bounded below and a uniform sandwich at arbitrary angles. The final actual-zeta construction tunes $X$ to put the minimum at the endpoint. The midpoint-normalized comparison keeps $X=(x_1+x_2)/2$.

## Sharp adaptive low-noise recovery on either endpoint band {#ou-native-two-width-endpoint-low-noise}

Keep this page's two-target deterministic model, with one shared real orthonormal frame and the legal radius-$d$ offset box, and let $K$ be a fixed positive band with endpoint $1$. Continue to write widths as $r=1+\sigma s$, with $\sigma$ pointing into the band. Define the signed displacement of the finite-scale minimum and the associated geometric scales by
$$
s_*=\sigma(r_*-1),\qquad
\delta=(s_*)_+,\qquad \lambda=(-s_*)_+,\qquad
w=g+\lambda,\qquad D=g+\lambda+\delta.
$$
Thus $\delta$ is the inward displacement, $\lambda$ is the magnitude of the outward displacement, and at least one is zero. Let $X$, the targets and $E=\xi/s_\theta$ be known. For sufficiently large $X$, the minimax error with at most two adaptive paired queries satisfies
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp\frac{d\sqrt{wE}}B,
\qquad 0<E\le wB^2,\qquad
\mathfrak R_X^{\mathrm{ad},2}(0)=0.
$$
This is a written derivation. The constants depend only on the fixed band and spectrum and are uniform in the relative sizes of $g,\delta,\lambda$, admissible $d$, plane angle and the entire displayed noise interval. In particular, an inward displacement gives $w=g$ whether it is larger than, equal to or smaller than the target gap; an outward displacement enters the sharp order through $w=g+\lambda$.

**Uniform geometry and one close width pair.** The [arbitrary-separation proof](#ou-native-two-width-proof) and [endpoint design proof](#ou-native-two-width-endpoint-optimum) give uniform affine coefficient and derivative bounds for every distinct width pair, together with
$$
W_R=\mathcal L_X(h_R)\asymp g+|h_R(-m_X)|,\qquad
cg\le W_R\le C,\qquad h_R=I_RH_X.
$$
If $s_*\le0$, write $s_*=-\lambda$. Curvature is uniformly positive on a fixed full neighborhood of zero, so integration from $-\lambda$ gives $\Phi_X'(s)\ge c(s+\lambda)$, where $\Phi_X(s)=G_X(1+\sigma s)$. On the rest of the band, uniform $C^1$ convergence and positivity of the limiting derivative $\sigma G'(1+\sigma s)>0$ give the same bound after decreasing $c$. The Lagrange identity expresses $|h_R(-m_X)|$ as the absolute inward secant slope times a uniformly positive bounded factor, so $W_R\gtrsim g+\lambda=w$. If $s_*>0$, we already have $W_R\gtrsim g=w$. Hence every distinct width pair satisfies
$$
cw\le W_R\le C.
$$

There is also a pair with first width $1$ such that
$$
|r_2-1|\asymp D,\qquad W_{\{1,r_2\}}\asymp w.
$$
If $s_*\le0$, take inward distance $s=D=g+\lambda$; the upper curvature bound gives $|\Phi_X'(s)|\le C(s+\lambda)$, so this secant slope is $O(w)$. If $\delta\ge g$, use the exact matching level $\Phi_X(s)=\Phi_X(0)$ from the endpoint design proof. Its distance is $\asymp\delta\asymp D$, and it gives $h_R(-m_X)=0$ and $W_R\asymp g$. If $0<\delta<g$, take $s=D=g+\delta$; since $\Phi_X'(\delta)=0$, the upper curvature bound gives $|\Phi_X'(s)|\le C(s+\delta)$, so the secant slope is $O(g)$. All these nodes eventually lie in the band, covering inward, zero and outward displacements. Physical legality applied to this pair gives
$$
\frac Bw\lesssim X^{-1/2},\qquad \frac BD=o(1).
$$

We also need control of $B/g$ for all legal fits. By definition, and because either target atom has mass at least $d$, directly
$$
\frac Bg=\frac{d\min_i u_{x_i}}{XS(X)}
\le\min_i u_{x_i}\,(1+\max_i y_i)\lesssim X^{-1/2}.
$$
Here we used $S(X)\ge d/(x_i+X)$. For every legal affine $q=2Bp$, extrapolation from the two negative target values therefore gives $\|q\|_{\infty,K}\lesssim B/g=o(1)$, without any relative-size condition on the displacement and $g$.

**Upper bound from compatible fits, including signs.** Query $r_1=1$ first. The two-plane left inverse, the known multiplier $M_X$ and division by $H_X$ give an estimate of the normalized vector $Z_1=Y(1)/H_X(1)$, denoted $\widetilde Z_1$, with error $O(E)$. For any subsequently chosen $r_2\ne1$, set
$$
h=I_{\{1,r_2\}}H_X,\qquad
\ell(r)=H_X(r_2)\frac{r-1}{r_2-1},\qquad
q=2Bp=ch+t\ell.
$$
Write $Z_2=Y(r_2)/H_X(r_2)$. Every legal fit compatible with the same noisy record satisfies, within its own shared orthonormal frame,
$$
Z_1=n+cm,\qquad Z_2-Z_1=tm,\qquad
Z_1\cdot(Z_2-Z_1)=ct.
$$
Define
$$
A=\sqrt{\bigl(\|\widetilde Z_1\|^2-1\bigr)_+}.
$$
The true normalized vectors are uniformly bounded because $H_X,M_X$ are uniformly positive and bounded and $\|q\|_{\infty,K}=o(1)$. The vectors of two fits are each within $O(E)$ of the same reconstructed record. Comparing their squared norms, their difference-vector norms and the displayed inner product, respectively, gives
$$
|A^2-c^2|\le CE,\qquad
\bigl||t|-|t'|\bigr|\le CE,\qquad
|ct-c't'|\le CE.
$$
The inner-product bound retains the relative sign of $c$ and $t$ and holds for arbitrary allowed adversarial errors in each plane and query.

For a sufficiently large fixed $C_0$, put $T=C_0\sqrt{E/w}$. If $A\le T$, choose the close pair constructed above. Flip $q,m$ together within each fit so that $t\ge0$, including $t=0$. Then $|c|+|c'|\lesssim T$, $|t-t'|\lesssim E$, and $\mathcal L_X(\ell)\lesssim1/D$ gives
$$
\mathcal L_X(q-q')\lesssim wT+E/D\lesssim\sqrt{wE},
\qquad
\frac{E/D}{\sqrt{wE}}=\frac{\sqrt{E/w}}D\le\frac BD=o(1).
$$

If $A>T$, choose any second width at a fixed positive distance from $1$. Now $W_R,\mathcal L_X(\ell)=O(1)$. Since $w\to0$, the pilot bound allows every fit to be oriented with $c>0$ and gives
$$
c,c'\asymp A,\qquad |c-c'|\lesssim E/A.
$$
If $t,t'$ have the same sign, allowing either to be zero, the magnitude bound gives $|t-t'|\lesssim E$. If they have opposite signs, the inner-product bound gives
$$
A(|t|+|t'|)\lesssim |ct-c't'|\lesssim E.
$$
Thus in both sign cases
$$
\mathcal L_X(q-q')\lesssim E+E/A\lesssim\sqrt{wE},
\qquad E\le B\sqrt{wE},\qquad E/A\le E/T\lesssim\sqrt{wE}.
$$
The true model is compatible with the record, so a legal fit can be selected. The signed residue map multiplies this diameter modulo one common sign by $d/(2B)$, giving the upper bound. For $E=0$, use any fixed distinct width pair instead; [exact Gram recovery](#ou-native-two-width-proof) gives zero error, including zero offsets.

**Causal adaptive lower bound and degenerate queries.** Let $0<E\le wB^2$. Before the strategy starts, fix a sufficiently small absolute $\varepsilon>0$ and put
$$
a=\varepsilon\sqrt{E/w}\le\varepsilon B,\qquad
t=\varepsilon\sqrt{wE}\le\varepsilon wB,\qquad
Q_a=\sqrt{1+a^2}.
$$
Choose a unit eigenvector of $P_1+P_2$ in its weakest direction, denoted $e$, so $\|P_\ell e\|\le s_\theta$, and a unit $f\perp e$. At any deterministic strategy's first query $r_1$, return the two plane projections of $Q_aH_X(r_1)e/M_X(r_1)$. This reply does not yet depend on the second width. Once that width is chosen, let $R$ consist of the two distinct selected nodes; if the width repeats or the strategy stops after one query, pad with a distinct unread node. Set $h=I_RH_X$, $\ell_0(r)=r-r_1$, and construct
$$
q_\pm=2Bp_\pm=\pm ah+t\ell_0,\qquad
n_\pm=\frac{e\mp af}{Q_a},\qquad
m_\pm=\frac{\pm ae+f}{Q_a}.
$$
Each frame is real orthonormal and shared across all widths. The positive band and negative target interval are separated, so $\mathcal L_X(\ell_0)\asymp1$ and $\|\ell_0\|_{\infty,K}\le C$ uniformly without a width-separation assumption. Since $cw\le W_R\le C$,
$$
\mathcal L_X(q_\pm)\le aW_R+t\mathcal L_X(\ell_0)
\le C\varepsilon B(1+w)\le2B,
$$
so both models are legal. At each queried node $h=H_X$, and direct expansion gives
$$
Y_\pm=Q_aH_Xe+\frac{t\ell_0}{Q_a}f
\pm\frac{at\ell_0}{Q_a}e.
$$
The first reply is exact for both models because $\ell_0(r_1)=0$. At a distinct second width, return the midpoint of their means in each plane; at a repeat, reuse the first reply. The means differ only in direction $e$, so after division by $M_X$ each plane's midpoint error is at most
$$
Cs_\theta at=C\varepsilon^2s_\theta E
=C\varepsilon^2\xi\le\xi.
$$
Thus the first reply, the second width it determines and the complete record are compatible with these two fixed models. After a stop at one query, the padded node adds no reading and the first reply remains exact. With no query at all, zero offsets and a legal vector of maximal offset $d$ share the empty record and directly force error at least $d/2$.

When there is at least one query, the weighted target norms of the polynomials' difference and sum are $2aW_R$ and $2t\mathcal L_X(\ell_0)$, respectively. The residue map gives the offset vectors' distance modulo one common sign as
$$
\frac dB\min\{aW_R,t\mathcal L_X(\ell_0)\}
\gtrsim\frac{d\sqrt{wE}}B.
$$
Every estimate on their common complete record has at least half this error under one model. Since $\sqrt{wE}/B\le w=o(1)$, the no-query lower bound also suffices. This proves the matching lower bound, including repeated queries, early stopping and arbitrary relative target gap.

**Left and right risks at the actual zeta midpoint scale.** Set $X=(x_1+x_2)/2$. The [twice differentiated correction](#ou-native-two-width-zeta-shift) gives $r_*<1$ and
$$
1-r_*\asymp\frac1{\log X}+g^2,\qquad
w_{\mathrm L}=g,\qquad
w_{\mathrm R}=g+(1-r_*)\asymp g+\frac1{\log X}.
$$
Here $g^2=o(g)$. For the same targets, $d$, planes and noise, compare the matching adaptive risks on fixed left and right bands only on their common low-noise interval:
$$
\frac{\mathfrak R_{X,\mathrm L}^{\mathrm{ad},2}(E)}
{\mathfrak R_{X,\mathrm R}^{\mathrm{ad},2}(E)}
\asymp\sqrt{\frac{g}{g+1/\log X}}
\asymp\sqrt{\min\{1,g\log X\}},\qquad 0<E\le gB^2.
$$
In particular, when $g\log X\to0$, the ratio is $\asymp\sqrt{g\log X}$. Both sides recover exactly at $E=0$, where this risk ratio is undefined. This corollary connects the sign of the actual zeta displacement directly to adaptive low-noise risk.

## A two-query adaptive separation inside a favorable endpoint band {#ou-native-two-width-endpoint-adaptive}

The predeclared formula above holds for every noise radius. We now give an adaptive upper bound at one radius. Let the local minimum of $G_X$ lie inside the band at distance $\delta>0$ from the endpoint. Assume
$$
\delta\longrightarrow0,\qquad g/\delta\longrightarrow0,\qquad B/\delta^2=O(1).
$$
Take the known noise radius
$$
E=\frac{gB^2}{\delta^2},\qquad \xi=s_\theta E.
$$
This is a member of the same admissible noise family because the two-plane model and the predeclared theorem allow every $E=\xi/s_\theta\ge0$. If $\mathfrak R_X^{\mathrm{ad},2}(E)$ denotes deterministic recovery with at most two adaptive paired queries, with $X$ and $E$ known, then
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\lesssim d\,\frac g\delta,\qquad
\inf_R\mathfrak R_X(R,\theta,d,\xi)\asymp d\min\left\{1,\frac g{\delta^{3/2}}\right\}.
$$
The ratio of the adaptive upper bound to the optimal predeclared risk tends to zero, including when the latter is capped at $d$.

Write $r_1=1$ and $\Phi_X(s)=G_X(1+\sigma s)$. For a sufficiently large fixed $M$, the curvature bounds from the endpoint proof give, for $L\in[\delta,M\delta]$,
$$
\Phi_X(\delta)-\Phi_X(0)\le-\frac c2\delta^2,\qquad
\Phi_X(M\delta)-\Phi_X(0)\ge\left(-CM+\frac c2M^2\right)\delta^2.
$$
Choose $r_2=1+\sigma L$. The Lagrange identity is
$$
h(-m_X)=\frac{(1+m_X)(r_2+m_X)}{r_2-1}\bigl[G_X(1)-G_X(r_2)\bigr].
$$
Thus $h(-m_X)$ has opposite signs at the two ends of the $L$ interval and has magnitude at least $c'\delta$. Choose a target $y_*$ with $w_*=1$. The affine derivative bound gives $h(-y_*)=h(-m_X)+O(g)$, so $h(-y_*)$ ranges across $[-\varepsilon\delta,\varepsilon\delta]$. In particular, one choice has $h(-m_X)=0$ and hence $W=\mathcal L_X(h)\asymp g$. Every choice in this tuning family has $L\asymp\delta$.

For the estimation step define
$$
\ell(r)=H_X(r_2)\frac{r-1}{r_2-1}.
$$
Then $\ell(1)=0$, $\ell(r_2)=H_X(r_2)$, $\ell(-y_i)$ has sign $-\sigma$, and $\mathcal L_X(\ell)\asymp1/\delta$. The two-plane left inverse and division by $H_X$ recover the normalized vectors at the two queried widths with error $O(E)$. For every legal fit compatible with the same record, write
$$
q=2Bp=ch+t\ell,\qquad
\frac{Y(1)}{H_X(1)}=n+cm,\qquad
\frac{Y(r_2)}{H_X(r_2)}-\frac{Y(1)}{H_X(1)}=tm.
$$
The affine extrapolation bound at the two negative target points gives $\|q\|_{\infty,K}\lesssim B/g$. The tuned design and the physical legality comparison above give $B/g\lesssim X^{-1/2}$, so all normalized vectors in the fit are uniformly bounded. From the first noisy vector set
$$
A=\sqrt{\bigl(\|\widetilde Z_1\|^2-1\bigr)_+}.
$$
For every compatible fit,
$$
|A^2-c^2|\le CE,\qquad \bigl||t|-|t'|\bigr|\le CE.
$$

Put $T=C_0B/\delta$ with $C_0$ large. Since $\sqrt E=\sqrt g\,B/\delta\ll T$, there are two cases. If $A\le T$, select the midpoint-tuned width with $h(-m_X)=0$ and orient all fits so that $t\ge0$. Then $|c|,|c'|\lesssim T$ and
$$
\mathcal L_X(q-q')\lesssim gT+\frac E\delta.
$$
If $A>T$, orient all fits so that $c>0$. The pilot estimate gives $c/A\in[1/2,2]$ and $|c-c'|\lesssim E/A$. Select $r_2$ so that
$$
h(-y_*)=\sigma\kappa\frac BA,\qquad \kappa\ge8.
$$
This is feasible because $B/A<\delta/C_0$. The same finite target constraint applies to every compatible fit
$$
|q(-y_*)|\le2B.
$$
Since $ch(-y_*)$ has sign $\sigma$ and magnitude at least $\kappa B/2>2B$, while $\ell(-y_*)$ has sign $-\sigma$, this common constraint forces $t>0$ for every fit. Consequently
$$
\mathcal L_X(q-q')\lesssim \frac E\delta+\frac{BE}{A^2}+\frac{gE}{A}.
$$
In both cases, using $A>T$ in the second one and the selected value of $E$ gives
$$
\mathcal L_X(q-q')\lesssim\frac E\delta+\frac{gB}{\delta}.
$$
The signed residue map converts this into an offset error at most
$$
C\,d\left(\frac{E}{B\delta}+\frac g\delta\right)=O\left(d\,\frac g\delta\right)
$$
where $B/\delta^2=O(1)$ was used. A legal fit exists because the true model is feasible.

At the same radius, the predeclared endpoint formula and $g/\delta\to0$ give
$$
d\min\left\{1,\frac{\sqrt{E(g/\delta)}}B\right\}=d\min\left\{1,\frac g{\delta^{3/2}}\right\}.
$$
Therefore
$$
\frac{\mathfrak R_X^{\mathrm{ad},2}(E)}{\inf_R\mathfrak R_X(R,\theta,d,\xi)}\lesssim
\frac{g/\delta}{\min\{1,g/\delta^{3/2}\}}=
\begin{cases}
\sqrt\delta,&g/\delta^{3/2}\le1,\\
g/\delta,&g/\delta^{3/2}\ge1,
\end{cases}
$$
which tends to zero in both the unsaturated and saturated cases.

For the actual zeta spectrum in the left band at the midpoint scale $X=(x_1+x_2)/2$, the twice differentiated correction gives
$$
\delta=1-r_*\asymp\frac1{\log X}+g^2.
$$
Along every coalescing sequence with $g\log X\to0$, this yields $\delta\sim4/\log X$ and $g/\delta\to0$. The tuned physical comparison gives $B/g\lesssim X^{-1/2}$, hence
$$
\frac B{\delta^2}=\frac Bg\,\frac g{\delta^2}\longrightarrow0.
$$
Also $E/B=gB/\delta^2=O(g)\to0$, so the selected radius is in the small-noise part of the same admissible family. The next cube-root window improves the preceding estimate and gives matching bounds at this radius. The [all-noise section](#ou-native-two-width-endpoint-all-noise) gives the broader recovery law with its angle qualification.

### A sharp cube-root window for either signed endpoint displacement {#ou-native-two-width-endpoint-cubic-window}

Keep the same two-target deterministic model, common real orthonormal frame and legal radius-$d$ box on a fixed positive width band $K$ with endpoint $1$. Use the signed displacement and scales from the [sharp low-noise theorem](#ou-native-two-width-endpoint-low-noise):
$$
s_*=\sigma(r_*-1),\qquad \lambda=(-s_*)_+,\qquad \delta=(s_*)_+,\qquad
w=g+\lambda,\qquad D=w+\delta.
$$
Let $X$, the targets, $B=B_X$ and $E=\xi/s_\theta$ be known. With $w,D\to0$, on the closed interval
$$
E_-:=wB^2\le E\le
E_+:=\min\left\{B,\frac{B^2}{w^2},w\sqrt B\,D^{3/2}\right\},
$$
the minimax error with at most two deterministic adaptive paired queries satisfies
$$
\mathfrak R_X^{\mathrm{ad},2}(E)
\asymp d\left(\frac{w^2E}{B^2}\right)^{1/3}.
$$
This is a written derivation. The comparison constants depend only on the fixed band and spectrum and are uniform over all relative sizes of the gap and signed displacement, the entire closed window, admissible $d$ and $0<\theta\le\pi/2$, for sufficiently large $X$. At $E=wB^2$, both this order and the sharp low-noise order $d\sqrt{wE}/B$ equal $dw$. The former inward result is a specialization: if $s_*=\delta>0$ and $g=o(\delta)$, then $w=g$ and $D=g+\delta\sim\delta$, and the former interval with upper endpoint $\min\{B,B^2/g^2,g\sqrt B\,\delta^{3/2}\}$ is contained in this window.

The low-noise proof gives the physical legality bound $B/g\lesssim X^{-1/2}$. Since $D\ge w\ge g$,
$$
\frac BD\le\frac Bw\le\frac Bg\lesssim X^{-1/2}\longrightarrow0.
$$
The window is eventually nonempty, with $E_-/E_+\to0$, because the ratios of $E_-$ to the three candidate upper endpoints in $E_+$ are respectively
$$
\frac{E_-}{B}=wB,\qquad
\frac{E_-}{B^2/w^2}=w^3,\qquad
\frac{E_-}{w\sqrt B\,D^{3/2}}
=\left(\frac BD\right)^{3/2},
$$
and all tend to zero. Since $E\le B^2/w^2$, the displayed cube-root order is at most $d$.

**Upper bound.** Keep the first width at $1$. The close pair in the [low-noise proof](#ou-native-two-width-endpoint-low-noise), obtained from the [endpoint design geometry](#ou-native-two-width-endpoint-optimum), has second width $1+\sigma L_0$ with $L_0\asymp D$ and $W_{\{1,1+\sigma L_0\}}\asymp w$. Fix a sufficiently small $s_0>0$ inside the band, independent of $X$, so eventually $L_0<s_0$. For $r_2=1+\sigma s$ and $L_0\le s\le s_0$, put $h_s=I_{\{1,r_2\}}H_X$ and $\Phi_X(s)=G_X(1+\sigma s)$. The Lagrange identity gives
$$
h_s(-m_X)=\frac{(1+m_X)(r_2+m_X)}{r_2-1}
\bigl[\Phi_X(0)-\Phi_X(s)\bigr].
$$
The limiting inward secant slope from $0$ to $s_0$ is strictly positive. The identity multiplies the finite-scale secant slope by a uniformly positive factor and the sign $-\sigma$. Uniform convergence of $G_X$ therefore gives $-\sigma h_{s_0}(-m_X)\ge c>0$. Choose a target with $w_*=1$. The uniform affine derivative bound gives $h_s(-y_*)=h_s(-m_X)+O(g)$, so, for a fixed $c_0>0$,
$$
\Phi(s):=-\sigma h_s(-y_*),\qquad
|\Phi(L_0)|\le Cw,\qquad \Phi(s_0)\ge c_0.
$$
For the selected width put $h=h_s$ and
$$
\ell(r)=H_X(r_2)\frac{r-1}{r_2-1}.
$$
Every such width has separation at least $L_0\asymp D$, so $\mathcal L_X(\ell)\le C/D$, and $\ell(-y_i)$ has sign $-\sigma$.

Use the preceding normalized pilot vector and pilot $A$, and write every legal fit compatible with the record as $q=2Bp=ch+t\ell$. The normalized pilot vector is $n+cm$, and the difference of the two normalized vectors is $tm$, each recovered with error $O(E)$. Thus fits with different common frames also satisfy
$$
|A^2-c^2|\le CE,\qquad \bigl||t|-|t'|\bigr|\le CE.
$$
Here legality and the low-noise proof's physical bound give $\|q\|_{\infty,K}\lesssim B/g\lesssim X^{-1/2}$, so the means used in the squared-norm estimate are uniformly bounded.

For a sufficiently large fixed $C_1$, put
$$
T=C_1(BE/w)^{1/3}\ge C_1\max\{B,\sqrt E\}.
$$
The last inequality follows from $E\ge wB^2$ and $E\le B^2/w^2$, respectively. If $A\le T$, choose the close pair at $s=L_0$ and orient every fit so that $t\ge0$, including $t=0$. Then $|c|,|c'|\lesssim T$ and
$$
\mathcal L_X(q-q')\lesssim wT+E/D.
$$
If $A>T$, orient every fit so that $c>0$. The pilot bound gives $c/A\in[1/2,2]$ and $|c-c'|\lesssim E/A$. Fix $\kappa\ge8$ and choose $C_1$ sufficiently large that $\kappa/C_1<c_0$. If $\Phi(L_0)\ge\kappa B/A$, select $s=L_0$. Otherwise, since $\kappa B/A<\kappa/C_1<c_0$, continuity supplies an $s\in[L_0,s_0]$ with $\Phi(s)=\kappa B/A$; choose the smallest such $s$. In both cases,
$$
\Phi(s)\ge\kappa B/A,\qquad
|\Phi(s)|\lesssim w+B/A,\qquad W_R\lesssim w+B/A.
$$
The last bound uses the affine derivative bound across the two targets and $g\le w$. Now $ch(-y_*)$ and $\ell(-y_*)$ both have sign $-\sigma$, and the former has magnitude at least $\kappa B/2>2B$. The common legal constraint $|q(-y_*)|\le2B$ forces $t<0$ in every fit. Thus $|t-t'|\lesssim E$ in the same orientation, and
$$
\mathcal L_X(q-q')\lesssim
\frac ED+\frac{BE}{A^2}+\frac{wE}{A}
\lesssim\frac ED+wT.
$$
Here $BE/T^2=wT/C_1^3$ and $E/T\le T$. The final window constraint gives exactly
$$
E\le w\sqrt B\,D^{3/2}
\quad\Longrightarrow\quad
\frac ED\le w(BE/w)^{1/3}.
$$
Both cases therefore have fit diameter $O(w(BE/w)^{1/3})$. The true model is compatible, so a legal fit can be selected. The signed residue formula multiplies this diameter by $d/(2B)$, giving the stated upper bound modulo one common sign, including both window endpoints.

**Transfer of the lower bound.** Use the cubic lower witness in ["Sharp recovery of two coalescing targets at every noise radius"](appendix-g-native-phase-band-quotient.md#sharp-recovery-of-two-coalescing-targets-at-every-noise-radius), checking its inputs individually. The [arbitrary-separation proof](#ou-native-two-width-proof) establishes on this endpoint band that $w_i\asymp1$ and $\max_iw_i=1$; that $H_X,M_X$ are uniformly positive and bounded; and that every distinct pair has uniformly bounded affine coefficients and derivatives of $h_R$, with no minimum width separation. The [low-noise geometry](#ou-native-two-width-endpoint-low-noise) strengthens the bound on every distinct pair to $cw\le W_R\le C$ and gives $B/g\lesssim X^{-1/2}=o(1)$. The band is compact positive and contains at least two distinct widths. These are the band properties used by the scaled cubic lower witness below; its proof uses neither interiority of $1$ nor widths on opposite sides of $1$. The present window satisfies
$$
wB^2=E_-\le E\le E_+\le\min\{B,B^2/w^2\}.
$$

To make the adaptive transfer explicit, choose sufficiently small fixed $\alpha,\eta>0$ and put
$$
a=\alpha(BE/w)^{1/3},\qquad z=wa,\qquad Q(c)=\sqrt{1+c^2},
\qquad \alpha B\le a\le\alpha B/w=o(1),\qquad z\le\alpha B.
$$
Before the strategy chooses its second width, answer its first width $r_1$ with the two planar projections of $Q(a)H_X(r_1)e/M_X(r_1)$, where $e$ is a weakest unit direction satisfying $\|P_\ell e\|\le s_\theta$. After the second width is fixed, put $h=I_RH_X$, $W=\mathcal L_X(h)$ and $\ell(r)=r-r_1$. Here $\ell$ is the unnormalized affine function used for the lower bound, with $\mathcal L_X(\ell)\asymp1$.

If $aW\le B$, the cited construction uses opposite frame parameters $\pm a$ and
$$
q_\pm=\pm ah+t\ell,\qquad t=\eta wa>0.
$$
Both models are legal and have the same exact first reply. The weighted target norms of both the sum and difference of the polynomials are $\gtrsim wa$, giving offset distance $\gtrsim dwa/B$ modulo one common sign. Return the midpoint of the two means at the second query. Its error is confined to the weakest direction, and
$$
\frac{wa^2}{E}=\frac{\alpha^3B}{a}\le\alpha^2.
$$
After projection and division by $M_X$, the error is therefore at most $\xi$.

If $aW>B$, then $W>w/\alpha$. At the target with $w_*=1$, write $h_*=h(-y_*)$ and $\ell_*=\ell(-y_*)$. Since $g\le w$, the derivative bound gives $|h_*|\ge W-Cg\ge W/2$. The cited construction cancels at this target while fixing the strong-direction mean coefficient:
$$
t_0=-ah_*/\ell_*,\qquad \varepsilon=\eta wa/W,\qquad
q_c=ch+t_0\frac{Q(c)}{Q(a)}\ell,\qquad c\in\{a,a+\varepsilon\}.
$$
The common frames specified there are fixed across all widths. Cancellation and the derivative bound give $\mathcal L_X(q_a)\lesssim ag\le z$, while $\mathcal L_X(q_{a+\varepsilon}-q_a)\lesssim W\varepsilon=\eta wa$, so both fits are legal. Moreover $q_a(-y_*)=0$ and $|q_{a+\varepsilon}(-y_*)|\gtrsim\eta wa$, so both the sum and difference give offset distance $\gtrsim dwa/B$. The means differ only in the weakest direction by $O(a\varepsilon)$. The first model produces the already issued first reply exactly. The other model's full first discrepancy and the later midpoint reply's half discrepancy are both admissible because
$$
\frac{a\varepsilon}{E}=\frac{\eta\alpha^3B}{aW}<\eta\alpha^3.
$$
Neither branch introduces an inverse width gap. On a repeated width reuse the first reply; on an early stop pad the interpolation nodes to two distinct widths without taking another reading. If there is no query, zero offsets and a legal offset vector of norm $d$ already share the empty record and give a stronger lower bound. Thus every deterministic strategy with at most two queries has two legal models with the same complete record, forcing error at least half their distance modulo one common sign:
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\gtrsim\frac{dwa}{B}
\asymp d\left(\frac{w^2E}{B^2}\right)^{1/3}.
$$

**Midpoint scale for actual zeta targets.** In the fixed left band $K=[r_-,1]$, take $X=(x_1+x_2)/2$. Along every actual coalescing target sequence with $g\log X\to0$, the [twice differentiated correction](#ou-native-two-width-zeta-shift) gives $\delta\sim4/\log X$, hence $\delta\to0$ and $g/\delta\to0$. For every fixed $\nu>0$, the tuned physical comparison further gives
$$
\frac B{\delta^\nu}\lesssim X^{-1/2}g(\log X)^\nu
=X^{-1/2}(g\log X)(\log X)^{\nu-1}\longrightarrow0.
$$
Here $w=g$ and $D=g+\delta\sim\delta$, so the former inward window is a specialization of the signed theorem. The sharp window therefore applies in these actual near-target regimes, and at the lower endpoint $E_-$ the matched order is $dg$. The preceding special radius $E_0=gB^2/\delta^2$ satisfies $E_0/E_-=\delta^{-2}\to\infty$, while
$$
\frac{E_0}{B}=\frac{gB}{\delta^2}\longrightarrow0,\qquad
\frac{E_0}{B^2/g^2}=\frac{g^3}{\delta^2}\longrightarrow0,\qquad
\frac{E_0}{g\sqrt B\,\delta^{3/2}}
=\frac{B^{3/2}}{\delta^{7/2}}\longrightarrow0.
$$
Thus $E_0$ eventually lies inside the enlarged window, with sharp order
$$
\mathfrak R_X^{\mathrm{ad},2}(E_0)\asymp d\,\frac g{\delta^{2/3}}.
$$
Compared with the optimal predeclared risk at the same radius,
$$
\frac{\mathfrak R_X^{\mathrm{ad},2}(E_0)}{\inf_R\mathfrak R_X(R,\theta,d,s_\theta E_0)}
\asymp\frac{g/\delta^{2/3}}{\min\{1,g/\delta^{3/2}\}}
=\begin{cases}
\delta^{5/6},&g/\delta^{3/2}\le1,\\
g/\delta^{2/3},&g/\delta^{3/2}\ge1,
\end{cases}
\longrightarrow0.
$$
The second branch tends to zero because $g/\delta^{2/3}=(g/\delta)\delta^{1/3}\to0$. The preceding single-radius upper bound under $B/\delta^2=O(1)$ remains valid. At the actual midpoint scale, the cube-root upper and lower bounds give the sharper order $d g/\delta^{2/3}$.

## Adaptive recovery through saturation {#ou-native-two-width-endpoint-all-noise}

Keep the two-target model, the fixed positive endpoint band and the known scales $E=\xi/s_\theta$, $w=g+\lambda$ and $D=w+\delta$. For $E\ge wB^2$ and $u>0$, define
$$
Z(E,u)=\min\left\{B,\max\left\{(Bw^2E)^{1/3},
\min\left(\frac uD,(BEu^2)^{1/5}\right)\right\}\right\}.
$$
For sufficiently large $X$, the written proof below gives
$$
\frac dB\max\{Z(E,\xi),\min(B,E)\}
\lesssim\mathfrak R_X^{\mathrm{ad},2}(E)
\lesssim\frac dB Z(E,E).
$$
The constants depend only on the fixed band and spectrum and are uniform in the legal radius, gaps, signed displacement and $0<\theta\le\pi/2$. If $s_\theta\ge s_{\min}>0$, then $\xi=s_\theta E\asymp E$ and $Z(E,\xi)\asymp Z(E,E)$, with constants also depending on $s_{\min}$. Thus the sharp order is $dZ(E,E)/B$ at every $E\ge wB^2$ under this angle condition. Together with [exact and low-noise recovery](#ou-native-two-width-endpoint-low-noise), this covers every noise radius. At $E=wB^2$, both $Z(E,\xi)$ and $Z(E,E)$ equal $wB$ for large $X$. The cubic term equals $wB$ and $E/D\le wB$ because $B/D\to0$. The earlier low-noise and cube-root matching bounds remain uniform in all positive angles on their stated intervals.

Before capping at $B$ and multiplying by $d/B$, the bounded-angle order is
$$
\begin{cases}
(Bw^2E)^{1/3},&wB^2\le E\le w\sqrt B\,D^{3/2},\\
E/D,&w\sqrt B\,D^{3/2}\le E\le\sqrt B\,D^{5/2},\\
(BE^3)^{1/5},&E\ge\sqrt B\,D^{5/2}.
\end{cases}
$$
The cubic/linear equality gives the first boundary, and the linear/fifth-root equality gives the second. Since $w\le D$, the boundaries occur in this order, and the formulas agree there. At the second boundary the polynomial error is $\sqrt B\,D^{3/2}$, so the fifth-root branch has a nonempty unsaturated interval precisely when $D^3<B$. Solving for the first radius at which the cap is reached gives the saturation order
$$
E_{\mathrm{sat}}=\min\left\{\frac{B^2}{w^2},\max(BD,B^{4/3})\right\}.
$$

### Width geometry and the adaptive upper bound

For any distinct pair $R$, write $L=|r_2-r_1|$, $h=I_RH_X$ and $W=\mathcal L_X(h)$. The preceding proofs give $cw\le W\le C$, $W\asymp g+|h(-m_X)|$, uniform affine coefficient and derivative bounds, and $B/g\to0$. To control large separations, set $\Phi_X(s)=G_X(1+\sigma s)$. Near zero, integrate the positive curvature bound from $s_*$ to obtain $\Phi_X'(s)\ge cs-C\delta$ for inward $s\ge0$. On the rest of the band the same estimate follows from uniform derivative convergence and the strictly positive limiting inward derivative. For inward node distances $s_1<s_2$, the secant slope is at least $c(s_1+s_2)/2-C\delta\ge cL/2-C\delta$. The Lagrange identity converts this to
$$
L\lesssim D+W.
$$
For the pair $\{1,1+\sigma s\}$ at small inward distance $s$, the upper curvature bound gives $|\Phi_X'(u)|\lesssim u+\delta+\lambda$ on $0\le u\le s$, hence $W_s\lesssim D+s$. The tuned pair has distance $L_0\asymp D$ and $W_{L_0}\asymp w$. Fix a small $s_0>0$ inside the band and a target with $w_*=1$. The preceding cubic proof gives, with $h_s=I_{\{1,1+\sigma s\}}H_X$,
$$
\Psi(s)=-\sigma h_s(-y_*),\qquad \Psi(s_0)\ge c_0>0.
$$

If $Z(E,E)=B$, output zero. Otherwise put $z=Z(E,E)<B$ and $S=E/z$. If $S\le D$, set $v=w$ and $s_b=L_0$. Then $E/s_b\lesssim z$ and $W_{s_b}=O(v)$. If $S>D$, set $v=S$ and $s_b=\max(L_0,S)$. Here $z<E/D$, so the definition of $z$ forces $z\ge(BE^3)^{1/5}$. Consequently $E<B^{4/3}$ and $S\le B^{1/3}$. Thus $s_b<s_0$ for large $X$, $W_{s_b}=O(v)$ and $E/s_b\le z$. In both cases
$$
z^3\ge BEv^2,\qquad \frac zv\ge\max(B,\sqrt E).
$$
For $v=w$, the second inequality follows from $z\ge(Bw^2E)^{1/3}$, $E\ge wB^2$ and $E<B^2/w^2$. For $v=S$, use
$$
\frac zv=\frac{z^2}E\ge B^{2/5}E^{1/5}\ge\max(B,\sqrt E),
\qquad wB^2\le E<B^{4/3},\qquad B/w=o(1).
$$

Query width $1$ and use the normalized pilot $A$ from the compatible-fit proof. For a selected second distance $s$, any two compatible legal fits can be written as
$$
q=ch_s+t\ell_s,\qquad q'=c'h_s+t'\ell_s,\qquad
\ell_s(r)=H_X(1+\sigma s)\frac{r-1}{\sigma s},
$$
and satisfy $|A^2-c^2|\lesssim E$ and $\bigl||t|-|t'|\bigr|\lesssim E$. Take $T=C_0z/v$, with $C_0$ sufficiently large. If $A\le T$, choose $s_b$ and orient each fit so $t\ge0$. Since $\mathcal L_X(\ell_{s_b})\lesssim1/s_b$, their weighted diameter is $O(vT+E/s_b)=O(z)$.

If $A>T$, orient every fit with $c>0$, obtaining $c\asymp A$ and $|c-c'|\lesssim E/A$. Choose $s_b$ if $\Psi(s_b)\ge\kappa B/A$. In the other case choose the first $s\in[s_b,s_0]$ attaining $\Psi(s)=\kappa B/A$. Continuity and $T\ge C_0B$ ensure existence for fixed large $\kappa$ and then large $C_0$. The affine derivative bound across the targets gives $W_s\lesssim v+B/A$, since $g\le v$. At the unit-weight target, $ch_s(-y_*)$ and $\ell_s(-y_*)$ have the same sign and $|ch_s(-y_*)|>2B$. Legality forces $t<0$ in every fit, so $|t-t'|\lesssim E$. Their diameter is at most
$$
C\left(\frac E{s_b}+\frac{vE}T+\frac{BE}{T^2}\right)=O(z).
$$
Indeed $E/s_b\lesssim z$, $vE/T\lesssim vT=O(z)$ because $T\ge\sqrt E$, and $BE/T^2\lesssim z$ because $z^3\ge BEv^2$. A legal fit exists since the true model is compatible. Apply the signed residue map, with factor $d/(2B)$, to obtain the upper bound.

### Uniform lower bounds and causal transcripts

The preceding cubic lower witness remains valid on $wB^2\le E\le B^2/w^2$. It uses $a=\alpha(BE/w)^{1/3}$, $wa\le\alpha B$ and $a\ge\alpha B$. Those bounds and the endpoint geometry control the lower-bound estimates throughout this interval. Above $B^2/w^2$, monotonicity supplies the cap. This proves the capped cubic contribution to $Z(E,\xi)$.

For the direct noise floor, compare $q=0$ with the constant $q=\eta\min(B,E)$ in one common frame with $m=e$ in a weakest direction and fixed $n\perp e$. They are legal, and their conditional means differ by at most $Cs_\theta\eta\min(B,E)\le C\eta\xi$ in each plane at every width. Pointwise midpoint replies hide an offset distance of order $d\min(B,E)/B$, even for adaptive queries. The upper formula dominates this floor. When the upper formula is uncapped, its construction gives $E/z\le\max(D,B^{1/3})=o(1)$.

For the remaining contribution, fix sufficiently small $\beta>0$ and put
$$
z=\beta\min\{B,\xi/D,(BE\xi^2)^{1/5}\},\qquad
a=z^2/\xi,\qquad Q(c)=\sqrt{1+c^2}.
$$
Then $a\le\beta z/D=o(1)$ and $ag\le\beta z$. At the first selected width $r_1$, issue the projections of $Q(a)H_X(r_1)e/M_X(r_1)$, where $e$ is a weakest unit direction and $f\perp e$ is unit. Before the second width is chosen this reply is already fixed. Use the shared orthonormal frames
$$
n_c=\frac{e-cf}{Q(c)},\qquad m_c=\frac{ce+f}{Q(c)}.
$$
Once the distinct nodes are determined, let $h=I_RH_X$, $\ell_0(r)=r-r_1$ and $q_c=ch+t_c\ell_0$. At either node,
$$
Y_c(r_j)=Q(c)H_X(r_j)e+
\frac{t_c\ell_0(r_j)}{Q(c)}(ce+f).
$$
The target evaluations of $\ell_0$ have magnitudes bounded below, and $h,\ell_0$ have uniformly bounded coefficients and derivatives. Set
$$
t_0=-\frac{ah(-y_*)}{\ell_0(-y_*)},\qquad q_a=ah+t_0\ell_0.
$$
This polynomial vanishes at the unit-weight target and satisfies $\mathcal L_X(q_a)=O(ag)$ by the derivative bound.

If $L\le\xi/z$, compare $q_a$ and $q_a+\eta z\ell_0$ in the same frame, for a sufficiently small fixed $\eta>0$. Both are legal, their first means agree exactly, and their second means differ by $O(\eta zL)\le O(\eta\xi)$. The midpoint reply is therefore admissible. At the cancelling target both their sum and difference have magnitude $\asymp z$, giving separation modulo sign.

If $L>\xi/z\ge D/\beta$, the width inequality gives $W\gtrsim L$ and $L\lesssim W$ for small enough $\beta$, while $aW\gtrsim z$. When $aW\le B$, use $q_{\pm a}=\pm ah+\eta z\ell_0$ with frame parameters $\pm a$. They are legal, give the issued first reply exactly, and both their sum and difference have weighted norm $\gtrsim z$. Their second means differ only in direction $e$ by $O(\eta azL)\lesssim\eta zB$. This is $O(\eta E)$ because
$$
\frac{zB}E\le\beta s_\theta\frac BD=o(1).
$$
Projection and division by $M_X$ make their midpoint admissible in each plane.

When $aW>B$, put $\varepsilon=\eta z/W$ and use $c=a,a+\varepsilon$, with $t_c=t_0Q(c)/Q(a)$. Here $\varepsilon\lesssim\eta a$ and $W\gg g$, since $ag\le\beta z\le\beta^2B$. Thus $|h(-y_*)|\ge W-Cg\ge W/2$. Using $|t_0|\lesssim aW$ and $|Q(a+\varepsilon)-Q(a)|\lesssim a\varepsilon$, the polynomial change has weighted norm $O(W\varepsilon)$. At the cancelling target it equals
$$
h(-y_*)\left[\varepsilon-a\left(\frac{Q(a+\varepsilon)}{Q(a)}-1\right)\right],
$$
of magnitude at least $W\varepsilon/4$ for large $X$. Both models are legal, and both their sum and difference have weighted norm $\gtrsim z$. Their $f$ mean components agree exactly. Their weak components differ at either query by $O(a\varepsilon)$, and
$$
a\varepsilon<\eta\frac{a^2z}B
=\eta\frac{z^5}{B\xi^2}\le\eta\beta^5E.
$$
The first issued reply is exact for $c=a$ and admissible for $c=a+\varepsilon$. The midpoint at the second query is admissible for both. All models use one fixed frame across the widths. On a repeated query reuse the first reply. On an early stop, pad by any distinct unread node and keep only the issued reply. With no query, zero offsets and a legal vector of maximal offset $d$ share the empty record. Thus every deterministic strategy with at most two queries has a common complete transcript forcing error $\gtrsim dz/B$. Taking the maximum of this bound, the capped cubic bound and the direct noise floor proves the stated sandwich.

### Actual midpoint comparison at right-band saturation

If $B\le w^2D$, then $B^2/w^2\le w\sqrt B\,D^{3/2}$. The cubic term reaches its cap before the linear term can dominate. The upper and capped cubic lower bounds consequently match for every angle and every radius, together with the preceding low-noise result.

Now keep the actual midpoint normalization $X=(x_1+x_2)/2$. On the two endpoint bands,
$$
\tau=1-r_*\asymp\frac1{\log X}+g^2,\qquad
D=g+\tau,\qquad w_R=D,\qquad w_L=g.
$$
Because $B/g=O(X^{-1/2})$ and $D\gtrsim1/\log X$,
$$
\frac B{D^3}\lesssim\frac{X^{-1/2}}{D^2}\longrightarrow0.
$$
The right band therefore saturates at $E_R=B^2/D^2$ in order, uniformly in the angle. At this radius the left band lies in its angle-uniform cubic window, since
$$
\begin{aligned}
\frac{E_R}{gB^2}&=\frac1{gD^2}\to\infty,&
\frac{E_R}{B^2/g^2}&=(g/D)^2\le1,\\
\frac{E_R}B&=\frac B{D^2}\to0,&
\frac{E_R}{g\sqrt B\,D^{3/2}}
&=\frac{B^{3/2}}{gD^{7/2}}\lesssim\frac{X^{-3/4}}{D^3}\to0.
\end{aligned}
$$
Hence, for the same physical noise $\xi=s_\theta E_R$,
$$
\frac{\mathfrak R_{X,L}^{\mathrm{ad},2}(E_R)}
{\mathfrak R_{X,R}^{\mathrm{ad},2}(E_R)}
\asymp(g/D)^{2/3}
\asymp\min\{1,(g\log X)^{2/3}\},
$$
uniformly in the plane angle. If $g\log X\to0$, both bands have $D\sim4/\log X$ and $B/D^3\to0$. Their bounded-angle law simplifies, for every $E\ge wB^2$, to
$$
Z(E,E)=\min\{B,\max((Bw^2E)^{1/3},E/D)\}.
$$
Indeed at $E\ge\sqrt B\,D^{5/2}$ both $E/D$ and $(BE^3)^{1/5}$ are already at least $B$. Thus the midpoint-normalized actual-zeta model has no unsaturated fifth-root branch.

### Actual zeta targets with an unsaturated fifth-root interval

There are infinitely many actual target pairs and known scales $X$ for which $D=w=g$ and $g^3/B\to0$, even with fixed legal radius $d=1$. Bui, Conrey and Young, Theorem 1.1, give a lower proportion $0.4058$ of simple critical-line zeros among all positive-ordinate zeros counted with multiplicity. [Bui, Conrey and Young, *More than 41% of the zeros of the zeta function are on the critical line*, Theorem 1.1](https://arxiv.org/abs/1002.4127)

Write $N_+(T)$ for the usual positive-ordinate zero count. Since $N_+(T/8)/N_+(T)\to1/8<0.4058$, the interval $[T/8,T]$ contains $\gg T\log T$ distinct simple critical-line ordinates. Their successive gaps telescope to at most $T$, so two have gap $O(1/\log T)$. Let their squares be $x_1<x_2$ and set $A=(x_1+x_2)/2$. For $X$ near $A$,
$$
g=\frac{x_2-x_1}X=O\!\left(\frac1{\sqrt X\log X}\right).
$$
The frozen classical RH is used solely to identify the complete zero spectrum with real critical-line ordinates, as at the opening of this page.

Keep this pair fixed and vary $X$ over $[A/(1+8/\Lambda_A),A]$, where $\Lambda_X=\log X-2\log(2\pi)$ and $m_X=A/X$. This is a change of the known physical scale, so $g$ varies with it. The twice differentiated expansion remains uniform on this interval and gives
$$
\begin{aligned}
G_X(r)&=\left(r+m_X-\frac{g^2}{4(r+m_X)}\right)
\left[r^{-1/2}\left(1+\frac{\log r}{\Lambda_X}\right)
+O_{C^2}(X^{-1/2})\right],\\
G_X'(1)&=\frac{1-m_X}2+\frac{1+m_X}{\Lambda_X}
+O(g^2+X^{-1/2}).
\end{aligned}
$$
At $X=A$ the derivative is $(2+o(1))/\Lambda_A$. At the other endpoint it is $(-2+o(1))/\Lambda_A$. The Stieltjes integrals and their width derivatives are continuous in $X>0$, by local domination of their kernels by an integrable positive resolvent. The intermediate value theorem supplies an $X$ with $G_X'(1)=0$. Uniform local strict convexity then identifies $r_*=1$, so $\delta=\lambda=0$ on either band and $D=w=g$.

Each squared target has mass at least two from the two signed ordinates, making $d=1$ legal. From the definitions,
$$
\frac Bg=\frac{\min_i u_{x_i}}{XS(X)}
\sim\frac4{X\Lambda_X},\qquad
\frac{g^3}B\sim\frac{g^2X\Lambda_X}4
=O(1/\log X)\longrightarrow0.
$$
The fifth-root interval starts at $\sqrt B\,g^{5/2}$ and ends at the saturation radius $B^{4/3}$. Their ratio is
$$
\frac{\sqrt B\,g^{5/2}}{B^{4/3}}=(g^3/B)^{5/6}\longrightarrow0.
$$
For $s_\theta$ bounded below this is an actual, asymptotically nonempty unsaturated fifth-root range. Here tuning $X$ aligns the finite-scale minimum with the endpoint. The preceding midpoint comparison fixes $X=A$ and has a different displacement.

### An anisotropic actual-zeta counterexample to an angle-uniform $E$-only law

The assertion to be falsified is
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp dZ(E,E)/B,\qquad 0<\theta\le\pi/2,
$$
with comparison constants uniform in the angle. Use the actual target pairs and endpoint-aligned scales just constructed, with $d=1$, $D=w=g$, and set
$$
\rho=\frac{g^3}B\to0,\qquad a_X=\frac Bg\to0,\qquad
E=B^{4/3},\qquad
\eta=\max\{\rho^{1/12},a_X^{1/4},E^{1/4}\}\to0,\qquad
s_\theta=Bg\eta^{12},\qquad \xi=s_\theta E.
$$
These specify admissible positive angles for large $X$, via $\theta=\arccos(1-s_\theta^2)$. Here $Z(E,E)=B$. We prove instead that $\mathfrak R_X^{\mathrm{ad},2}(E)\lesssim d\eta^{1/10}=o(d)$.

Let $e$ be the weakest singular direction of the two-plane operator and let $\Pi$ project onto $e^\perp$. The other two singular values are at least one. From the paired readings, the normalized vector $Z_j=Y(r_j)/H_X(r_j)$ can therefore be reconstructed with error $O(E)$ in its $e$ coordinate and $O(\xi)$ in its two strong coordinates $\Pi Z_j$. These are simultaneous coordinate bounds. Every legal fit has
$$
q=ch+t\ell,\qquad |c|\le Ca_X,\qquad
Z_1=n+cm,\qquad Z_2-Z_1=tm,
$$
where $r_1=1$ and $\ell=H_X(r_2)(r-1)/(r_2-1)$. Denote the reconstructed weak first coordinate by $x$.

First suppose $|x|\le2\eta$. All compatible fits have $|(Z_1)_e|\le C\eta$, since $E\le\eta^4$. Comparing squared norms now improves the pilot error from $O(E)$ to
$$
|A^2-c^2|\le C(\eta E+E^2+\xi)\le C\eta E=:\epsilon_0.
$$
The magnitude comparison for $t$ still has error $O(E)$. Put
$$
z=B\eta^{1/10},\qquad s_b=E/z=B^{1/3}\eta^{-1/10},\qquad
v=s_b,\qquad T=C_0z/v=C_0B^{2/3}\eta^{1/5}.
$$
Then $s_b/g=\rho^{-1/3}\eta^{-1/10}\to\infty$, $s_b\to0$ and $W_{s_b}=O(v)$. Also $T\gg B$, $T^2\gtrsim\epsilon_0$ and
$$
z^5=B^5\eta^{1/2}\ge B^5\eta=BE^3\eta.
$$
Apply the upper-bound selection rule above, with this $s_b,T$ and the improved pilot error $\epsilon_0$. In the small-pilot branch the diameter is $O(vT+E/s_b)=O(z)$. In the large-pilot branch the sign-forcing rule gives diameter
$$
O\left(E/s_b+v\epsilon_0/T+B\epsilon_0/T^2\right)=O(z).
$$
The first term equals $z$, the second is bounded by $vT$, and the last follows from $z^5\ge BE^3\eta$. This proves the required bound when $|x|\le2\eta$.

Now suppose $|x|>2\eta$. Every compatible frame has $|n_e|\ge\eta$ for large $X$, because $|c|\le Ca_X$, $a_X\le\eta^4$ and $E\le\eta^4$. Hence $\beta=\|\Pi m\|\ge|n_e|\ge\eta$, using $n_e^2+m_e^2\le1$. We need the following improved comparison for two fits whose $t,t'$ have the same sign, with zero allowed. If $L\gtrsim g$ and legality gives $|t|/L,|t'|/L\le CB$, then
$$
\frac{|t-t'|}{L}
\le C B\left(\eta+\frac{a_X+E}{\eta^2}\right)
+\frac{C\xi}{g\eta^8}=O(B\eta).
$$
To verify it, write $a=\Pi Z_1$, $b=\Pi(Z_2-Z_1)=t\Pi m$ for one fit, and use primes for the other. Corresponding $a,b$ differ by $O(\xi)$ and the weak first coordinates differ by $O(E)$. Put $\tau_0=Bg\eta^2$. If either $|t|$ or $|t'|$ is at most $\tau_0$, the comparison of $\|b\|=|t|\beta$, with $\beta,\beta'\ge\eta$, gives $|t|+|t'|\lesssim(\tau_0+\xi)/\eta$. Division by $L\gtrsim g$ proves the displayed bound.

Otherwise orient the unit vectors $v=\Pi m/\beta$ and $v'=\Pi m'/\beta'$ using the common sign of $t,t'$. Then $\|v-v'\|\lesssim\xi/(\tau_0\eta)$. Let $a_\perp=a-(a\cdot v)v$. Orthogonality and unit norms give the exact identities
$$
k=\sqrt{1-\|a_\perp\|^2}=\frac{|n_e|}{\beta}\ge\eta,\qquad
\beta=\frac{|(Z_1)_e-cm_e|}{k}.
$$
For the first identity, write $\Pi n=\alpha v+a_\perp$. Since $a_\perp$ is perpendicular to $\Pi m$, orthogonality gives $\alpha\beta+n_em_e=0$, and therefore
$$
1=\|a_\perp\|^2+\alpha^2+n_e^2
=\|a_\perp\|^2+\frac{n_e^2}{\beta^2}.
$$
Thus $|k-k'|\lesssim\xi/(\tau_0\eta^2)$ and
$$
|\beta-\beta'|
\lesssim\frac{a_X+E}{\eta}+\frac{\xi}{\tau_0\eta^4}.
$$
Use $\bigl||t|\beta-|t'|\beta'\bigr|\lesssim\xi$, $\beta\ge\eta$ and $|t'|/L\le CB$. This gives $|t-t'|/L\lesssim B(a_X+E)/\eta^2+\xi/(g\eta^7)+\xi/(g\eta)$, which implies the claimed bound. Its final $O(B\eta)$ uses $a_X+E\le2\eta^4$ and $\xi=EBg\eta^{12}$.

Use the usual pilot, now with threshold
$$
T=C_0\sqrt E\,\rho^{-1/6},\qquad gT=C_0B\rho^{1/6},\qquad T\gg\sqrt E,\ B.
$$
If $A\le T$, select the tuned pair with $L\asymp g$, $W\asymp g$, and orient every fit so $t\ge0$. If $A>T$, orient every fit so $c>0$ and apply the previous sign-forcing selection from the tuned distance toward $s_0$. It gives $L\gtrsim g$, $W\lesssim g+B/A$ and $t<0$ in every fit. In both branches legality and $|c|\le Ca_X$ give
$$
|t|/L\lesssim B+|c|W\lesssim B.
$$
For the large-pilot branch also use $c\asymp A$ in this inequality. The improved magnitude comparison just proved therefore applies. The small-pilot weighted diameter is $O(gT+B\eta)=O(B\eta)$, since $\rho^{1/6}\le\eta^2$. In the large-pilot branch it is
$$
O\left(gE/T+BE/T^2+B\eta\right)
=O\left(B\rho^{1/2}+B\rho^{1/3}+B\eta\right)=O(B\eta).
$$
Select a compatible legal fit in either case and apply the residue map. Combining the two ranges of $x$ gives
$$
\mathfrak R_X^{\mathrm{ad},2}(B^{4/3})
\lesssim d\eta^{1/10}\longrightarrow0,\qquad
\frac dB Z(B^{4/3},B^{4/3})=d=1.
$$
This actual-zeta sequence disproves the asserted angle-uniform $E$-only equivalence. The bounded-angle matching law and the general-angle sandwich remain valid. At the fixed radius $E=B^{4/3}$, the [angle-dependence theorem](appendix-g-native-endpoint-angle-transition.md#ou-native-endpoint-angle-rate) gives the exact replacement when $D=w=g$ and $a_X\lesssim\rho^{10/9}$, where $\rho=g^3/B$ and $a_X=B/g$. The [signed-displacement all-angle all-radius theorem](appendix-g-native-endpoint-angle-transition.md#ou-native-signed-endpoint-all-noise) determines every noise radius under this page's finite-scale geometry, $B/g=o(1)$, $0<\rho=w^3/B\le\rho_0$ and $a_w=B/w\le C_a\rho^2$, for either displacement sign and with $w/g$ allowed to be unbounded. At $D=w=g$ it reduces to the [aligned theorem](appendix-g-native-endpoint-angle-transition.md#ou-native-aligned-endpoint-all-noise). Outside these hypotheses, general-angle sectors not covered by the established matching results remain open. The sector theorem below gives the all-radius cubic law for nearly coincident planes.

### All noise radii for nearly coincident planes {#ou-native-two-width-endpoint-small-angle}

Keep $D=w=g$, assume
$$g^3=o(B),\qquad B\le Cg^{7/3},\qquad s_\theta\le Cg^2,$$
with legal radius $d$. Then, for every $E\ge0$, the adaptive two-query risk has the all-radius order
$$\mathfrak R_X^{\mathrm{ad},2}(E)\asymp \begin{cases} 0,&E=0,\\[2pt] d\sqrt{gE}/B,&0<E\le gB^2,\\[2pt] d\min\{1,(g^2E/B^2)^{1/3}\},&E\ge gB^2. \end{cases}$$
The constants depend on the fixed band, spectrum and the constant $C$. All errors are understood modulo one common sign of the recovered residue vector. The two pieces meet at $E=gB^2$, where both equal $dg$, and the cubic piece reaches the cap $d$ at
$$E_c=\frac{B^2}{g^2},\qquad \frac{E_c}{B^{4/3}}=\left(\frac{B}{g^3}\right)^{2/3}.$$

**Comparison from the strong coordinates.** Let $e$ be the weak singular direction and use the preceding componentwise error bounds. For each fit write $V=n+cm=\alpha e+u$ and $\Delta=tm=xe+v$, with $u,v\perp e$. Compare fits in orientations where $t,t'$ share a sign $\varepsilon\in\{-1,1\}$, allowing zero. Since $V\cdot\Delta=ct$, the weak difference coordinate solves
$$f(x)=\alpha x+u\cdot v-\varepsilon c\sqrt{x^2+\|v\|^2}=0.$$
The square root is $1$-Lipschitz in $x$. When $|\alpha|>|c|$, it follows that $|f(x)-f(x')|\ge (|\alpha|-|c|)|x-x'|$. Substituting the other fit at $x'$ gives a residual $O((E+|c-c'|)|t'|+\xi)$ because $|x'|\le |t'|$, $|\alpha-\alpha'|=O(E)$, and the strong components differ by $O(\xi)$. If $|\alpha|\ge 2|c|+c_0\rho$, where $\rho=B/g$, the reverse triangle inequality for the two difference vectors gives
$$|t-t'|\lesssim \rho^{-1}\big((E+|c-c'|)|t'|+\xi\big).$$
At the unit-weight target, legality and $|\ell_s(-y_*)|\asymp 1/L$ give $|t'|/L\lesssim B+|c'|W$.

For $gB^2\le E<E_c$, put $z=(Bg^2E)^{1/3}$ and $S=E/z$. Query width $1$ and reconstruct the first vector. Use $\widetilde\alpha$ for its weak coordinate and $A$ for the squared-norm pilot defined above. Legality gives $|c|\lesssim\rho$ for every fit, and $E/\rho\le\rho=o(1)$. Thus $|\widetilde\alpha|>M\rho$ for sufficiently large fixed $M$ ensures the root comparison applies. Its complement gives $|\alpha|\lesssim\rho$ for every compatible fit.

If $|\widetilde\alpha|>M\rho$, use $T=C_0z/g\ge C_0\max(B,\sqrt E)$. For $A\le T$, choose the tuned pair with $L\asymp W\asymp g$, orient $t,t'\ge0$, and use $|c|+|c'|\lesssim T$. For $A>T$, use the signed crossing from the tuned distance. With $c,c'>0$, it gives $L\gtrsim g$, $W\lesssim g+B/A$, $|c-c'|\lesssim E/A$, and $t,t'<0$. In both cases $B+|c'|W=O(B)$, using $gT\lesssim B$ in the first and $A=O(\rho)$ in the second. The root comparison bounds the weighted diameters by
$$O(gT+\xi/B)\quad\text{and}\quad O(gE/T+BE/T^2+\xi/B),$$
respectively. Both are $O(z)$. Here $BE/T^2\lesssim z$ follows from $z^3=Bg^2E$. Also $\xi/(Bz)\lesssim s_\theta/g^2$ because $S$ increases with $E$ and reaches $B/g^2$ at $E_c$.

If $|\widetilde\alpha|\le M\rho$, the componentwise pilot error for $c^2$ is $R=O(\xi+\rho E+E^2)=O(\rho E)$, since $E\le\rho^2$ and $s_\theta\lesssim g^2=o(\rho)$. When $S\le g$, select the tuned pair for $A\le T$ and the signed crossing for $A>T$. The ordinary magnitude comparison for $t$ suffices because $E/L\lesssim E/g\le z$. The other diameter terms are bounded by $O(gT)$ in the small-pilot case and $O(gE/T+BE/T^2)$ in the large-pilot case.

When $S>g$, start at distance $S$, where $W=O(S)$ by the width geometry, and take $T'=C_0z/S$. The bounds $S\le B/g^2=o(1)$ and $T'/B\ge C_0g^2/B\to\infty$ follow by evaluating $E/z$ and $z^2/E$ at $E_c$. Moreover,
$$\frac{B\rho E^3}{z^5}\le\frac{B^3}{g^7}=O(1),$$
so $BR/(T')^2\lesssim z$ and $R/(T')^2$ is small for large fixed $C_0$, since $z\le B$. For $A\le T'$, query at distance $S$ and orient $t,t'\ge0$. The diameter is $O(ST'+E/S)=O(z)$. For $A>T'$, use the signed crossing starting at $S$. It yields $L\ge S$, $W\lesssim S+B/A$, and $t,t'<0$ after taking $c,c'>0$. The improved pilot gives $|c-c'|\lesssim R/A$. The ordinary magnitude comparison then gives diameter $O(E/S+SR/T'+BR/(T')^2)=O(z)$.

Select a compatible legal fit and apply the residue map with factor $d/(2B)$. The capped cubic lower witness above matches this estimate throughout $gB^2\le E\le E_c$. For $E\ge E_c$, the zero estimator gives the upper cap and monotonicity gives the lower cap. Exact recovery and the low-noise theorem supply the first two pieces.

It remains to verify that the sector contains actual fixed-radius zeta pairs. Let $N_+(T)$ count positive ordinates. The positive proportion of simple critical-line zeros gives $\gg T\log T$ such ordinates in $[T/8,T]$. The book's Montgomery restricted-band consequence in [appendix A](appendix-a-native-observer-prime-residues.md) gives
$$\sum_{\substack{0<\gamma,\gamma'\le T\\|\gamma-\gamma'|\le c/\log T}}m_\gamma m_{\gamma'}\ll T\log T.$$
Divide $[T/8,T]$ into intervals of length $c/(2\log T)$ and let $n_j$ count the selected simple zeros in the $j$th interval. Then
$$\sum_jn_j\gg T\log T,\qquad \sum_jn_j^2\ll T\log T.$$
Thus Cauchy--Schwarz gives $\gg T\log T$ occupied intervals. One parity of the intervals has the same order of occupied intervals, so its representatives have separation at least $c/(2\log T)$. Their total span is at most $T$, hence two successive representatives have separation $\asymp1/\log T$. For $x_i=\gamma_i^2$ this gives $g\asymp1/(\sqrt X\log X)$.

Set $A=(x_1+x_2)/2$ and vary the known scale $X$ in $[A/(1+8/\Lambda_A),A]$. The twice-differentiated endpoint expansion already proved above has
$$G_X'(1)=\frac{1-m_X}{2}+\frac{1+m_X}{\Lambda_X}+O(g^2+X^{-1/2}),\qquad m_X=A/X,$$
with opposite signs at the two ends. The intermediate value theorem therefore supplies a scale with $G_X'(1)=0$. Strict local convexity gives $D=w=g$. Each squared simple ordinate carries the two signed zeros, so $d=1$ is admissible. At this tuned scale,
$$\frac Bg\sim\frac4{X\Lambda_X},\qquad \frac{g^3}{B}\asymp(\log X)^{-1},\qquad B\asymp X^{-3/2}(\log X)^{-2}.$$
Hence $B\le Cg^{7/3}$ for large $X$, and
$$\frac{E_c}{B^{4/3}}\asymp(\log X)^{2/3}.$$
At the bounded-angle saturation radius $E=B^{4/3}$, the sector theorem gives the matched small-angle order
$$\mathfrak R_X^{\mathrm{ad},2}(B^{4/3})\asymp d\left(\frac{g^3}{B}\right)^{2/9} \asymp d(\log X)^{-2/9},$$
while the small-angle cap is delayed until $E_c$. This proves both actual fixed-$d$ realizability and the stated saturation separation.

## Largest gain from adapting the second width {#ou-native-endpoint-optimal-adaptation-gain}

For the deterministic two-target endpoint model, compare the adaptive risk $\mathfrak R_{\rm ad}(E)$ using at most two paired widths with the optimal predeclared-pair risk $\mathfrak R_{\rm fix}(E)$. For all positive plane angles, the ratio has infimum of order $(wD)^{1/3}$ over $E>0$ if $B^3\lesssim w^4D$, attained in order at $E_f=B^2D/w$. When the plane angle is bounded below, the infimum over noise is of order $\max\{(wD)^{1/3},(BD)^{1/4}\}$ throughout the endpoint model. Both experiments use the same legal radius $d$.

The [optimal fixed design](#ou-native-two-width-endpoint-optimum) uses the weight $w/D$ up to constants. If $\delta=0$ then $w/D=1$, and if $\delta>0$ then $w=g$ and $g/(g+\delta)\asymp\min(1,g/\delta)$. Hence the fixed risk is of order $(d/B)\min(B,\sqrt{wE/D})$. It saturates at scale $E_f$. Write $C(E)=(Bw^2E)^{1/3}$, $E_-=wB^2$ and $E_c=B^2/w^2$. We have $E_-/E_f=w^2/D\to0$ and $E_f/E_c=wD\to0$.

For $0<E\le E_-$ the [adaptive low-noise result](#ou-native-two-width-endpoint-low-noise) gives ratio of order $\sqrt D\ge(wD)^{1/3}$. For $E_-\le E\le E_f$, the [general endpoint bounds](#ou-native-two-width-endpoint-all-noise) give the lower bound from $C(E)$ and the fixed square root. The ratio of these expressions is
$$
\frac{C(E)}{\sqrt{wE/D}}=(wD)^{1/3}(E_f/E)^{1/6}.
$$
For $E\ge E_f$, the capped cubic lower expression stays at least its value at $E_f$, while the best fixed risk is at most $d$. These three ranges give the angle-uniform lower bound. At $E_f$, the adaptive upper expression has cubic term $B(wD)^{1/3}$ and angular term at most $E_f/D=B^2/w$. The latter is at most a constant times the cubic term if $B^3\lesssim w^4D$. The fixed risk there has order $d$, giving a matching ratio.

More generally, when the adaptive envelope matches, set $F_s(E)=(BsE^3)^{1/5}$. For angles bounded below take $s=1$ in the comparison law. For the [signed all-angle theorem](appendix-g-native-endpoint-angle-transition.md#ou-native-signed-endpoint-all-noise), use $s=s_\theta$ under its hypotheses $\rho=w^3/B\le\rho_0$ and $B^3\le C_a w^7$. The matching high-noise envelope is the capped maximum of $C(E)$ and $\min(E/D,F_s(E))$.

Before $E_f$ these adaptive terms are uncapped, since $C(E_f)/B=(wD)^{1/3}\to0$ and $E_f/(BD)=B/w\to0$. After division by $\sqrt{wE/D}$ the cubic ratio decreases as $E^{-1/6}$ and the angular ratio increases as the minimum of positive multiples of $E^{1/2}$ and $E^{1/10}$. The angular contribution first reaches the cubic one when both $E/D$ and $F_s(E)$ reach it. Thus set
$$
E_\times=\max\{\sqrt B\,wD^{3/2},\sqrt B\,w^{5/2}s^{-3/4}\},\qquad E_*=\min(E_f,E_\times).
$$
Here $E_\times/E_-\ge(D/B)^{3/2}\to\infty$. With the low-noise comparison and the nondecreasing adaptive envelope after $E_f$, the infimum has order $(wD)^{1/3}(E_f/E_*)^{1/6}$. At $s=1$ the first term in $E_\times$ is the larger one. Then $E_\times<E_f$ exactly when $B^3>w^4D$, at the level of the comparison expressions. Substitution gives ratio of order $(BD)^{1/4}$ in this case and $(wD)^{1/3}$ when $E_\times\ge E_f$. The ratio of $(BD)^{1/4}$ to $(wD)^{1/3}$ is $(B^3/(w^4D))^{1/12}$, so the condition $B^3\lesssim w^4D$ is also necessary along a parameter family for the cubic gain to hold uniformly over all positive angles.
