# Optimal predeclared widths at an endpoint for even target counts {#ou-native-even-target-endpoint-width}

For a fixed even number $k$ of distinct coalescing zeta targets, we determine the optimal deterministic recovery error at every noise radius using $k$ distinct predeclared paired widths in a positive band with endpoint $1$. The finite-scale interpolation value at the colliding endpoint determines whether cancellation can be tuned inside the band. For actual clusters with ordinary zero spacing at their squared-target midpoint scale, this value is negative. The left band therefore improves the recovery order over the right band on an explicit common noise window.

## Model and sharp endpoint law {#ou-native-even-endpoint-law}

Use the [two calibrated plane model](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes). The measure $\mu$ counts actual nontrivial zeta zeros at squared ordinates $x=\gamma_o^2$, counting both signs with analytic multiplicity and aggregating mass at each squared location. Fix even $k\ge2$, constants $0<c<C<\infty$, and distinct target atoms $x_i\in[cX,CX]$ with $y_i=x_i/X\to1$. Take a fixed positive band

$$
K=\{1+\sigma s\mid 0\le s\le b_K\},\qquad
\sigma\in\{-1,1\},\qquad b_K>0.
$$

The sign $\sigma$ points into the band. Physical squared widths are $rX$ with $r\in K$. Retain the known resolvent functions and legal radius

$$
\begin{aligned}
u_x&=\frac{\sqrt x}{x+1/4},&
S(z)&=\int\frac{d\mu(x)}{x+z},&
S_2(z)&=\int\frac{u_x^2\,d\mu(x)}{x+z},\\
v(z)&=S_2(z)/S(z),&
D_i&=u_{x_i}\prod_{j\ne i}|x_j-x_i|,&D_{\min}&=\min_iD_i,\\
B=B_X&=\frac{dD_{\min}}{X^kS(X)},&
Q_Y(r)&=\prod_i(r+y_i),&0&<d\le\min_i\mu(\{x_i\}),\\
F_X(r)&=Q_Y(r)S(rX)/S(X),&
H_X(r)&=(1-v(rX))F_X(r),&
M_X(r)&=(1+v(rX))F_X(r).
\end{aligned}
$$

For $q\in\mathcal P_{k-1}$, the space of real polynomials of degree at most $k-1$, the signed residue map is

$$
\begin{aligned}
\rho_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right)w_i,&
w_i&=D_{\min}/D_i,\\
\mathcal L(q)&=\max_iw_i|q(-y_i)|,&
d_i&=\frac d{2B}\rho_iq(-y_i),&\mathcal L(q)&\le2B.
\end{aligned}
$$

This is a bijection onto the legal offset box $|d_i|\le d$. All weights are positive and $\max_iw_i=1$. Put

$$
\Delta=\min_{t\in\mathbb R}\max_iw_i|y_i-t|>0
$$

and fix the first indexed weight-one target $y_*$. A minimizing center exists by continuity and coercivity and may be chosen in the target interval. In particular,

$$
w_i|y_i-y_*|\le2\Delta,\qquad
\mathcal L(h)\le |h(-y_*)|+2\Delta\|h'\|_{\infty,[-C,-c]}.
$$

The unknown real orthonormal pair $(n,m)$ in $\mathbb R^3$ is shared across both known planes and all widths. If $P_1,P_2$ are the projectors and $0<\theta\le\pi/2$ is their normal-line angle, a paired query returns both conditional means with separate deterministic Euclidean errors at most $\xi$.

$$
Y(r)=H_X(r)n+q(r)m,\qquad
\mu_\ell(r)=P_\ell Y(r)/M_X(r),\qquad
s_\theta=\sqrt{1-\cos\theta},\qquad E=\xi/s_\theta.
$$

For a predeclared distinct tuple $R=(r_1,\ldots,r_k)\in K^k$, let $\mathfrak R_X(R,E)$ be the minimax loss $\min_{\varepsilon=\pm1}\max_i|\widehat d_i-\varepsilon d_i|$ over legal offsets, shared frames and allowed errors. Designs can depend on the known spectrum, targets and noise radius, and are chosen before any replies. Write $I_Rf$ for the polynomial of degree at most $k-1$ interpolating $f$ at these nodes. Define

$$
\begin{aligned}
A_X&=(I_{(1,\ldots,1)}H_X)(-y_*),&
\delta_X&=(\sigma A_X)_+,\\
\Gamma_X&=\min\{1,\Delta/\delta_X^{k-1}\},&
\mathfrak R_X^{\mathrm{fix}}(E)&=\inf_{R\text{ distinct}}\mathfrak R_X(R,E).
\end{aligned}
$$

Here $a_+=\max(a,0)$ and $\Gamma_X=1$ when $\delta_X=0$. The interpolation at $(1,\ldots,1)$ is the Taylor polynomial of degree $k-1$ at $1$.

**Sharp endpoint law.** For sufficiently large $X$,

$$
\mathfrak R_X^{\mathrm{fix}}(E)
\asymp d\min\left\{1,\frac{\sqrt{E\Gamma_X}}B\right\}
\qquad(E\ge0).
$$

The constants depend only on fixed $k,K,c,C$ and the zeta input. They are uniform in target gap ratios, legal $d$, positive plane angle and all noise radii. Recovery is exact at $E=0$, and saturation occurs in order at $E=B^2/\Gamma_X$. The value $\delta_X$ is comparable to the inward tuning distance when positive. It is defined from the actual finite-scale column rather than its limit.

These are written derivations. The analytic inputs are the [real-axis resolvent asymptotic](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale) and the [coalescing-target parity identities](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity). The book's frozen classical RH [@thm-ou-ch03-imported-rh] identifies the complete nontrivial spectrum with critical-line ordinates. The actual-cluster consequence below also uses the cited simple-zero result and Montgomery's proved restricted-band theorem.

Repeated queries are excluded from the design class because a repeated bounded-error reading need not reduce uncertainty. An adversary can return the same reply at every repeat. More sharply, fewer than $k$ distinct widths leave a nonzero polynomial of degree at most $k-1$ vanishing at every queried width. Normalize its weighted target norm to $2B$. With one fixed frame, this polynomial and zero offsets give identical exact readings and offset distance $d$ modulo sign. Thus even at zero noise every estimator has worst-case error at least $d/2$. Hermite interpolation below describes limits of the known column as distinct nodes collide. It supplies no derivative readings to the experiment.

## Risk for each distinct predeclared tuple {#ou-native-even-endpoint-fixed-tuple}

Set

$$
h=I_RH_X,\qquad W=\mathcal L(h),\qquad
P_R=\min_j\prod_{\ell\ne j}|r_j-r_\ell|>0.
$$

**Fixed-tuple law.** Every distinct tuple, including arbitrarily close widths, satisfies

$$
\mathfrak R_X(R,E)\asymp
d\min\left\{1,\frac{\sqrt{WE/P_R}}B\right\}
\qquad(E\ge0).
$$

The parity identities on the cited page give uniformly bounded coefficients of $h$, bounded derivatives on the negative target interval, and $c_0\Delta\le W\le C_0$. Their proof needs only positivity and compactness of the width band for these estimates. Interiority of $1$ is needed for its separated cancellation design, which is replaced here by endpoint tuning. The known functions $H_X,M_X$ have uniform positive lower and finite upper bounds on $K$.

We also need a physical legality bound independent of width separation. The polynomial $p=h/W$ has $\mathcal L(p)=1$, hence defines a legal radius-$d$ allocation. Its signed resolvent ratio at a queried node is

$$
t(z)=\frac1{S(z)}\sum_i\frac{u_{x_i}d_i}{x_i+z},\qquad
t(r_jX)=\frac B W(1-v(r_jX)).
$$

Positive resolvent weights give $|t|\le\max_i u_{x_i}\lesssim X^{-1/2}$. Since $v\to0$ uniformly on $K$,

$$
B/W\lesssim X^{-1/2}.
$$

For the upper bound, the two-plane map has smallest singular value $s_\theta$. Its left inverse reconstructs each $Y(r_j)$ with error $O(E)$. At every negative target the Lagrange numerator is uniformly bounded, and each denominator is at least $P_R$. Signed weighted evaluation after interpolation therefore gives

$$
Z_i=\omega_i n+2Ba_i m,\qquad
\omega_i=\rho_i h(-y_i),\qquad a_i=d_i/d,\qquad
\|\widetilde Z_i-Z_i\|\le CE/P_R.
$$

The exact Gram correction and its noisy error are

$$
Z_i\cdot Z_j-\omega_i\omega_j=4B^2a_i a_j,\qquad
\|\widetilde G-4B^2aa^{\mathsf T}\|_{\mathrm F}
\lesssim WE/P_R+(E/P_R)^2.
$$

Here $\|Z_i\|\lesssim W+B\lesssim W$. Fit $4B^2aa^{\mathsf T}$ over $a\in[-1,1]^k$, choosing a minimizer by a fixed lexicographic rule. Compactness gives a deterministic estimator. The true vector is feasible. For real vectors $a,b$, orient $b$ so $q_0=a\cdot b\ge0$ and put $A=\|a\|$, $D=\|b\|$. Then

$$
\begin{aligned}
\|a-b\|^2
&\le |A^2-D^2|+2\sqrt{A^2D^2-q_0^2}\\
&\le(1+\sqrt2)\|aa^{\mathsf T}-bb^{\mathsf T}\|_{\mathrm F}.
\end{aligned}
$$

Indeed the squared Frobenius norm is $(A^2-D^2)^2+2(A^2D^2-q_0^2)$. This proves an offset error at most

$$
\frac{Cd}B\left(\sqrt{WE/P_R}+E/P_R\right).
$$

If $WE/P_R\le B^2$, then $E/P_R\le B^2/W\lesssim W/X$, so the linear term is absorbed. Otherwise output zero, whose error is at most $d$. At $E=0$ exact Gram recovery includes the zero vector.

For the lower bound choose a minimizing index $j_0$ for $P_R$ and put

$$
\ell(r)=\prod_{j\ne j_0}(r-r_j),\qquad
\mathcal L(\ell)\asymp1.
$$

The last comparison follows because positive nodes and negative targets are separated and one weight is one. For $E>0$ choose small fixed $\eta,\varepsilon>0$ and set

$$
v_0=\varepsilon\min\left\{1,\frac{\sqrt{WE/P_R}}B\right\},\qquad
a=\eta Bv_0/W,\qquad t=\eta Bv_0,\qquad
q_\pm=\pm ah+t\ell.
$$

Both polynomials satisfy $\mathcal L(q_\pm)\le2B$. Also $a=o(1)$ uniformly by the legality bound. Choose a weakest unit direction $e$ of $P_1+P_2$ and a unit $f\perp e$, and use the fixed orthonormal frames

$$
n_\pm=\frac{e\mp af}{\sqrt{1+a^2}},\qquad
m_\pm=\frac{\pm ae+f}{\sqrt{1+a^2}}.
$$

At queried nodes $h=H_X$, so

$$
Y_\pm=\sqrt{1+a^2}H_Xe+
\frac{t\ell}{\sqrt{1+a^2}}f
\pm\frac{at\ell}{\sqrt{1+a^2}}e.
$$

The strong component is identical. The weak discrepancy vanishes at every node except $j_0$, where $|\ell(r_{j_0})|=P_R$. Since $\|P_\ell e\|\le s_\theta$ and $M_X$ is bounded below, each plane's midpoint error is at most

$$
Cs_\theta atP_R\le
Cs_\theta\eta^2B^2v_0^2P_R/W\le\xi
$$

for sufficiently small fixed constants. The difference and sum polynomials have weighted norms $2aW$ and $2t\mathcal L(\ell)$, respectively. Their offset distance modulo sign is thus $\gtrsim dv_0$. On the common midpoint transcript any estimator errs by at least half that distance under one model. This proves the lower bound at every positive radius. At zero radius it is zero, as required.

## Endpoint sign and node derivatives through collisions {#ou-native-even-endpoint-derivatives}

Write $H(r)=(1+r)^k r^{-1/2}$. The public compactified Stieltjes proof gives $H_X\to H$ in $C^k(K)$. To check the additional derivative, for every fixed $m\le k$ use

$$
\partial_r^m\frac{1+u}{r+u}
=(-1)^m m!\frac{1+u}{(r+u)^{m+1}}.
$$

These kernels are jointly continuous and bounded on a fixed positive neighborhood of $K$ times $[0,\infty]$. Weak convergence of the scaled spectral law and the removed mass $v(X)=o(1)$ give pointwise convergence. A finite net and uniform continuity make it uniform. Multiplication by $Q_Y\to(1+r)^k$ preserves it.

For completeness, the simplex formula for divided differences reads

$$
f[r_0,\ldots,r_m]=\int_{\Sigma_m}
f^{(m)}\!\left(\sum_{j=0}^m\lambda_jr_j\right)d\lambda,
\qquad \operatorname{vol}(\Sigma_m)=1/m!.
$$

Here $\lambda_j\ge0$ and $\sum_j\lambda_j=1$. Differentiating in a node inserts its barycentric coordinate $\lambda_j$ and differentiates $f$ once more. The formula remains valid at collisions by continuity. For $m\le k-1$, the $C^k$ convergence therefore gives uniform $C^1$ convergence in all node variables of the Newton coefficients and of the interpolating polynomial's ordinary coefficients. Evaluation at $-y_*\to-1$ preserves this convergence. This justifies node derivatives on the entire collision closure without interpreting any repeated node as a query.

Let $\mathcal F(R)=(I_RH)(-1)$ and set $C_R=\prod_j(1+r_j)$, $D_R(u)=\prod_j(u+r_j)$. The even-parity integral is

$$
\mathcal F(R)=\frac{C_R}{\pi}\int_0^1
u^{-1/2}(1-u)^{k-1}
\left(\frac1{D_R(u)}-\frac1{\prod_j(1+r_ju)}\right)du.
$$

It holds also at repeated nodes by the preceding bounds. Since $u+r_j$ is less than $1+ur_j$ exactly when $r_j<1$, it gives

$$
\mathcal F(1,\ldots,1)=0,\qquad
\sigma\mathcal F(R)<0
$$

whenever at least one node lies strictly inside the endpoint band. At the all-endpoint tuple, the derivative identity at a zero of $\mathcal F$ is

$$
\partial_{r_j}\mathcal F(R)=
-\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-1}}{D_R(u)}
\left(\frac1{r_j+u}-\frac1{r_j+1}\right)du<0.
$$

The bracket is $(1-u)/[(r_j+u)(r_j+1)]$. Its product with $(1-u)^{k-1}$ is positive off $u=1$ because $k$ is even. The integral and its node derivatives have common integrable bounds at zero and infinity.

The value-variable derivative identity from the same parity proof gives $W\gtrsim\Delta$ on the whole collision closure. Explicitly, if $A_R(r)=\prod_j(r-r_j)$ and $h^0=I_RH$, then

$$
(h^0)'(-1)-\frac{A_R'(-1)}{A_R(-1)}\mathcal F(R)
=\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-2}}{D_R(u)}du\ge j_0>0.
$$

The ratio $A_R'/A_R$ is uniformly bounded there. If $W$ is small, coefficient convergence and $|\mathcal F(R)|\le W+o(1)$ imply $h'\ge j_0/4$ on the shrinking negative target interval. Thus $w_i|y_i-y_*|\le C W$, and using $y_*$ as a candidate center yields $\Delta\le C W$. If $W$ is bounded below by a fixed threshold, the same conclusion follows from $\Delta\to0$. This proves the needed lower bound without a target-weight comparison.

## Optimizing the signed finite-scale value {#ou-native-even-endpoint-optimum}

For $r_j=1+\sigma s_j$ let

$$
\Phi_X(s_1,\ldots,s_k)=\sigma(I_RH_X)(-y_*),\qquad
L=\max_js_j.
$$

Near the all-endpoint tuple every $\partial_{s_j}\Phi_X$ lies between two fixed negative constants. Indeed the two factors $\sigma$ from value and node differentiation cancel, and the preceding $C^1$ convergence applies. Integrating on the ray $(ts_j)_j$, $0\le t\le1$, gives

$$
\Phi_X(s)=\sigma A_X-\Lambda_R,\qquad
cL\le\Lambda_R\le CL.
$$

Here $\sum_js_j$ and $L$ differ by at most the fixed factor $k$. If $L\ge C_1\delta_X$ in this neighborhood, choose $C_1$ large enough to obtain $\Phi_X(s)\le-cL/2$, including $\delta_X=0$. Hence $W\ge|(I_RH_X)(-y_*)|\gtrsim L$. Outside the neighborhood, compactness and the strict limiting endpoint sign give a uniform positive lower bound on this absolute value. Since $L\le b_K$, it again bounds $W$ below by a multiple of $L$.

Every width gap is at most $L$, so $P_R\le L^{k-1}$. In the preceding range,

$$
W/P_R\gtrsim L^{-(k-2)}\gtrsim1.
$$

For $0<L<C_1\delta_X$, instead use $W\gtrsim\Delta$ and $P_R\lesssim\delta_X^{k-1}$. Every distinct design consequently satisfies

$$
W/P_R\gtrsim\min\{1,\Delta/\delta_X^{k-1}\}=\Gamma_X.
$$

A fixed separated tuple in the band gives $W/P_R\lesssim1$. If $\delta_X>0$, choose fixed distinct positive numbers $v_1,\ldots,v_k$ and take $r_j=1+\sigma tv_j$. Along this ray the inward signed evaluation starts at $\delta_X$ and has derivative between two fixed negative constants. Since $A_X\to0$, it has a unique local zero at $t\asymp\delta_X$, with every node inside the band for large $X$. At this zero,

$$
P_R=t^{k-1}\min_j\prod_{\ell\ne j}|v_j-v_\ell|
\asymp\delta_X^{k-1},\qquad W\lesssim\Delta.
$$

The second estimate uses the weighted distance bound and the uniform polynomial derivative bound. Choosing the better of this tuned tuple and the fixed separated tuple proves $\inf_RW/P_R\asymp\Gamma_X$. The fixed-tuple law then proves the endpoint law at every radius, including its exact zero-noise case and saturation.

The weight-one choice does not affect the order. Two such targets differ by at most $2\Delta$, so their Taylor evaluations differ by $O(\Delta)$, as do the positive parts $\delta_X$. If either positive part is $O(\Delta)$, both capped ratios are bounded below by a positive constant for small $\Delta$ and fixed $k\ge2$. Otherwise the positive parts are comparable. Thus either prescribed choice gives the same $\Gamma_X$ up to fixed constants.

## Agreement with the two-target endpoint geometry {#ou-native-even-endpoint-two-target}

For $k=2$, order the targets and put $g=y_2-y_1$, $m_X=(y_1+y_2)/2$ and $G_X(r)=H_X(r)/(r+m_X)$. The weights are comparable since $u_{x_1}/u_{x_2}\to1$, and

$$
\Delta=\frac{w_1w_2}{w_1+w_2}g\asymp g,\qquad
A_X=H_X(1)-(1+y_*)H_X'(1)
=-(1+m_X)^2G_X'(1)+O(g).
$$

The [two-width endpoint geometry](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-optimum) gives a locally unique $r_*\to1$ with $G_X'(r_*)=0$ and uniformly positive curvature near $1$. The mean value theorem therefore makes $-G_X'(1)$ comparable to $r_*-1$ with the same sign. Thus $\delta_X$ and $(\sigma(r_*-1))_+$ agree up to positive comparison constants and additive $O(g)$. If the latter is $O(g)$, both capped coefficients have order one. If it is larger than a sufficiently large multiple of $g$, the displacements are comparable. Consequently $\Gamma_X$ recovers the existing coefficient $\min\{1,g/(\sigma(r_*-1))_+\}$ with the same zero-displacement convention.

## Actual clusters at the midpoint scale {#ou-native-even-endpoint-actual-cluster}

The [actual-zeta construction in the width-band analysis](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) cites Bui, Conrey and Young, Theorem 1.1, for a lower proportion $0.4058$ of simple critical-line zeros. If $N_+(T)$ counts all positive ordinates with multiplicity, then $N_+(T/8)/N_+(T)\to1/8<0.4058$. Hence there are $\gg T\log T$ distinct simple critical-line ordinates in $[T/8,T]$.

We use a second, separate input for the lower spacing bound. Applying the frozen classical RH [@thm-ou-ch03-imported-rh] to [Montgomery's proved restricted-band theorem](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) gives the close-pair consequence used in the [width-band bin argument](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle). For a fixed $c_0>0$ it states

$$
\sum_{\substack{0<\gamma,\gamma'\le T\\
|\gamma-\gamma'|\le c_0/\log T}}
m_\gamma m_{\gamma'}\ll T\log T.
$$

This uses the proved frequency band and its nonnegative test. Partition $[T/8,T]$ into bins of width $c_0/(2\log T)$ and let $n_j$ count its selected simple ordinates. Every pair in one bin is counted above, including diagonal pairs, so

$$
\sum_jn_j\gg T\log T,\qquad
\sum_jn_j^2\ll T\log T,\qquad
\#\{j\mid n_j>0\}\ge
\frac{(\sum_jn_j)^2}{\sum_jn_j^2}\gg T\log T.
$$

Keep a parity class of bins containing that many occupied bins and choose one representative from each. Consecutive representatives are separated by at least $c_0/(2\log T)$. Partition their ordered list into disjoint blocks of $k$ successive representatives, discarding fewer than $k$ leftovers. There are $\gg_k T\log T$ blocks and the sum of their diameters is at most $T$. One block therefore has diameter $O_k(1/\log T)$. Its internal gaps have both lower and upper bounds comparable to $1/\log T$.

For this block set $x_i=\gamma_i^2$ and $X=k^{-1}\sum_i x_i$. As $T\to\infty$, $X\asymp T^2$, and, writing $\epsilon_X=(\sqrt X\log X)^{-1}$,

$$
\sum_i(y_i-1)=0,\qquad
|y_i-1|=O_k(\epsilon_X),\qquad
|y_i-y_j|\asymp_k\epsilon_X\quad(i\ne j),\qquad
\Delta\asymp_k\epsilon_X.
$$

Indeed $u_{x_i}\asymp X^{-1/2}$ and all products of $k-1$ target separations are comparable. Hence the residue weights are bounded below by a positive constant depending on $k$, and the weighted target radius is comparable to the target diameter. Each squared simple target carries both signed ordinates, so every $0<d\le2$ is legal.

## Midpoint expansion and the left-right risk window {#ou-native-even-endpoint-midpoint}

Put $\Lambda_X=\log X-2\log(2\pi)$. The [differentiated resolvent argument](appendix-g-native-width-band-endpoint.md#ou-native-two-width-zeta-shift) extends to every fixed $0\le j\le k-1$. To give the required error explicitly, let

$$
N_0(x)=\frac{\sqrt x}{\pi}
\left(\log\frac{\sqrt x}{2\pi}-1\right),\qquad
N(x)=\mu((0,x]),\qquad
R(x)=N(x)-N_0(x)=O(\log(2+x)),\qquad
S_0(z)=\frac{\log z-2\log(2\pi)}{4\sqrt z}.
$$

Extend $N_0$ continuously to zero. Its smooth density integral equals $S_0$. At each positive $z$, every differentiated resolvent kernel is dominated locally by a constant times $(x+z)^{-1}$, which is integrable against $\mu$. Differentiation under the integral and integration by parts give

$$
\begin{aligned}
(S-S_0)^{(j)}(z)
&=(-1)^j j!(j+1)\int_0^\infty
\frac{R(x)}{(x+z)^{j+2}}dx,\\
|(S-S_0)^{(j)}(z)|
&\le C_j\int_0^\infty\frac{\log(2+x)}{(x+z)^{j+2}}dx
=O_j(z^{-j-1}\log z).
\end{aligned}
$$

The boundary terms vanish since $N_0(0)=N(0)=0$ and the remainder is logarithmic at infinity. The estimate follows by $x=zu$ and the integrability of $(1+u)^{-j-2}(1+\log(1+u))$. Also $\int u_x^2\,d\mu(x)<\infty$, so $|S_2^{(j)}(z)|=O_j(z^{-j-1})$. Multiplying each $r$ derivative by $X^j$ and dividing by $S(X)\sim\Lambda_X/(4\sqrt X)$ yields

$$
\frac{S(rX)-S_2(rX)}{S(X)}
=r^{-1/2}\left(1+\frac{\log r}{\Lambda_X}\right)
+O_{C^{k-1}}(X^{-1/2}).
$$

These estimates hold on a fixed positive neighborhood of $1$. At the actual midpoint, $\sum_i(y_i-1)=0$ makes $Q_Y(r)=(1+r)^k+O_{C^{k-1}}(\epsilon_X^2)$. Thus

$$
H_X(r)=H(r)+\Lambda_X^{-1}H(r)\log r
+O_{C^{k-1}}(X^{-1/2}).
$$

Let $T_kf=(I_{(1,\ldots,1)}f)(-1)$. For $0<\nu<1$, the Stieltjes representation of $r^{-\nu}$ and the single-resolvent interpolation formula give

$$
T_k((1+r)^kr^{-\nu})
=\frac{2^k\sin(\pi\nu)}{\pi}\int_0^\infty
\frac{u^{-\nu}(1-u)^{k-1}}{(1+u)^k}du.
$$

Indeed interpolate $(1+r)^k/(r+u)$ by subtracting $(1-u)^k(r-1)^k/(-u-1)^k$ from its numerator and then dividing by $r+u$. The numerator vanishes at $-u$, and evaluation at $-1$ gives the displayed integrand. Bounded kernel derivatives justify coefficientwise integration and the coincident-node limit.

For even $k$, inversion $u\mapsto1/u$ makes the integral zero at $\nu=1/2$. A logarithmically weighted integrable bound, uniform for $\nu$ in a compact subinterval of $(0,1)$, permits differentiation there. The prefactor's derivative vanishes at $1/2$, leaving

$$
c_k=\frac{2^k}{\pi}\int_0^\infty
\frac{u^{-1/2}(-\log u)(1-u)^{k-1}}{(1+u)^k}du>0.
$$

The factors $-\log u$ and $(1-u)^{k-1}$ have the same sign off $u=1$. Differentiating $r^{-\nu}$ gives $-(\log r)r^{-\nu}$, so $T_k(H\log r)=-c_k$. The bounded Taylor coefficients also show that evaluation at $-y_*$ instead of $-1$ changes the value by $O(\epsilon_X)$. Therefore

$$
A_X=-\frac{c_k}{\Lambda_X}+O(X^{-1/2})<0
$$

for sufficiently large $X$. For fixed left and right bands write $\delta_{X,\mathrm L}$, $\delta_{X,\mathrm R}$ and $\Gamma_{X,\mathrm L}$, $\Gamma_{X,\mathrm R}$ for their respective parameters. Then

$$
\delta_{X,\mathrm L}\asymp\Lambda_X^{-1},\qquad
\delta_{X,\mathrm R}=0,\qquad
\Gamma_{X,\mathrm L}\asymp
\frac{(\log X)^{k-2}}{\sqrt X},\qquad
\Gamma_{X,\mathrm R}=1.
$$

At all radii their optimal predeclared risks are consequently

$$
\begin{aligned}
\mathfrak R_{X,\mathrm L}^{\mathrm{fix}}(E)
&\asymp d\min\left\{1,\frac{\sqrt E}B
X^{-1/4}(\log X)^{(k-2)/2}\right\},\\
\mathfrak R_{X,\mathrm R}^{\mathrm{fix}}(E)
&\asymp d\min\{1,\sqrt E/B\}.
\end{aligned}
$$

For the same targets, radius, planes and noise, every common $0<E\le B^2$ therefore has

$$
\frac{\mathfrak R_{X,\mathrm L}^{\mathrm{fix}}(E)}
{\mathfrak R_{X,\mathrm R}^{\mathrm{fix}}(E)}
\asymp X^{-1/4}(\log X)^{(k-2)/2}\longrightarrow0.
$$

This comparison is uniform over all positive plane angles with $E=\xi/s_\theta$. Beyond the common window the capped formulas govern the ratio. The right risk has order $d$ from $E=B^2$, while the left reaches that order at $E\asymp B^2\sqrt X/(\log X)^{k-2}$. At $E=0$ both recover exactly and their ratio is undefined.

## Sharp adaptive cubic window at a favorable endpoint {#ou-native-even-endpoint-adaptive-cubic}

An endpoint permits the cubic adaptive improvement when its actual signed interpolation value points into the band and the target radius is smaller than the available tuning distance. Retain the model above and let $\mathfrak R_X^{\mathrm{ad},k}(E)$ be the minimax risk over deterministic strategies using at most $k$ paired queries in $K$. Each width and the stopping decision may depend on earlier replies. Assume

$$
\delta_X=\bigl(\sigma(I_{(1,\ldots,1)}H_X)(-y_*)\bigr)_+>0,
\qquad \frac{\Delta}{\delta_X}\longrightarrow0,
\qquad \frac{B}{\Delta^2\delta_X^{k-1}}\longrightarrow0.
$$

**Sharp favorable-endpoint window.** For sufficiently large $X$,

$$
\mathfrak R_X^{\mathrm{ad},k}(E)
\asymp d\left(\frac{\Delta^2E}{B^2}\right)^{1/3},
\qquad
E_{\mathrm{lo}}=\frac{\Delta B^2}{\delta_X^3}
\le E\le
E_{\mathrm{hi}}=\frac{B^2}{\Delta^2}.
$$

The constants depend only on fixed $k,K,c,C$ and the zeta input, uniformly over all positive plane angles, legal radii and relative target weights. Both window boundaries are included. Its endpoint ratio is

$$
\frac{E_{\mathrm{hi}}}{E_{\mathrm{lo}}}
=\left(\frac{\delta_X}{\Delta}\right)^3\longrightarrow\infty.
$$

The saturation scale is $E_{\mathrm{hi}}$. Precisely, the risk is $\asymp d$ at and beyond $E_{\mathrm{hi}}$, is always at most $d$, and is $o(d)$ whenever $E=o(E_{\mathrm{hi}})$. Below the sharp window the proof gives the monotone upper bound

$$
\mathfrak R_X^{\mathrm{ad},k}(E)
\lesssim d\frac{\Delta}{\delta_X}=o(d)
\qquad(0\le E\le E_{\mathrm{lo}}).
$$

Exact recovery at $E=0$ follows from the fixed-tuple Gram reconstruction. No sharp order below $E_{\mathrm{lo}}$ is asserted here. These are written derivations.

The conditions have a finite-scale physical meaning. The signed value uses the actual known column $H_X$ and the inward sign $\sigma$. The first smallness condition leaves room to tune the interpolant while retaining width gaps of order $\delta_X$. The second makes amplified residual noise negligible relative to $B$ even at the upper cap. The corresponding physical noise window is $s_\theta E_{\mathrm{lo}}\le\xi\le s_\theta E_{\mathrm{hi}}$, so no lower bound on the positive plane angle is imposed.

### A separated interval for the last width

Use the [endpoint tuning argument](#ou-native-even-endpoint-optimum) to choose fixed distinct positive $v_j$ and a tuple

$$
r_j^0=1+\sigma t_Xv_j,\qquad
t_X\asymp\delta_X,\qquad h_{R^0}(-y_*)=0.
$$

Here and below $h_R=I_RH_X$. Fix the first $k-1$ widths. Choose a sufficiently small fixed $\eta_0>0$ and allow the last inward distance to vary in

$$
J_X=[t_Xv_k-\eta_0\delta_X,t_Xv_k+\eta_0\delta_X],
\qquad r_k=1+\sigma s_k,\qquad s_k\in J_X.
$$

Every such tuple lies strictly in $K$, and all its width gaps are $\asymp\delta_X$. The [node-derivative bounds](#ou-native-even-endpoint-derivatives) and their signed form above give fixed positive constants $c_1,C_1,c_2$ with

$$
-C_1\le\frac{\partial}{\partial s_k}
\bigl[\sigma h_R(-y_*)\bigr]\le-c_1<0,
\qquad
\{h_R(-y_*)\mid s_k\in J_X\}
\supset[-c_2\delta_X,c_2\delta_X].
$$

Thus zero and every sufficiently small prescribed value of either sign can be attained. The solution in $J_X$ is unique, which fixes a deterministic last-width choice. At the direct root $h_R(-y_*)=0$, the weighted derivative bound above gives $W_R=\mathcal L(h_R)\lesssim\Delta$.

For this whole family the cardinal residual polynomials are

$$
\ell_j(r)=H_X(r_j)\prod_{\ell\ne j}
\frac{r-r_\ell}{r_j-r_\ell},\qquad 2\le j\le k,
\qquad \mathcal L(\ell_j)\lesssim\delta_X^{-(k-1)}.
$$

Their numerators are bounded on the negative target interval, their denominators have order $\delta_X^{k-1}$, and $w_i\le1$. This is a weighted evaluation bound and requires no inversion of the target weights. The tuned tuple and the earlier physical legality comparison also give

$$
\frac B\Delta\lesssim X^{-1/2}=o(1),\qquad
\frac{E_{\mathrm{hi}}}{B}
=\frac B{\Delta^2}=o(1).
$$

The second assertion follows from the assumed smallness and $\delta_X\to0$.

### Upper bound and the common residual sign

Fix a radius in the closed window and set

$$
T=L(BE/\Delta)^{1/3},\qquad
Z_c=(B\Delta^2E)^{1/3}=\Delta T/L,\qquad
T\ge LB/\delta_X,\qquad T\ge L\sqrt E.
$$

Choose the fixed constant $L$ sufficiently large. Query $r_1^0$ first and apply the two-plane left inverse, then divide by $H_X(r_1^0)$. If $\widetilde Z_1$ is the reconstructed normalized vector, form the pilot

$$
A=\sqrt{\max(0,\|\widetilde Z_1\|^2-1)},\qquad
c=\frac{q(r_1^0)}{H_X(r_1^0)},\qquad
|c^2-A^2|\lesssim E.
$$

This holds for every compatible legal fit. Physical legality bounds its normalized vector uniformly, and $E\le E_{\mathrm{hi}}=o(B)=o(1)$ justifies the squared-norm error. Query the other $k-2$ fixed widths and choose the last width in $J_X$ by the rule below. Exactly $k$ paired queries suffice.

For each compatible fit write

$$
q=ch_R+U,\qquad
U=\sum_{j=2}^k t_j\ell_j,\qquad
\frac{Y(r_j)}{H_X(r_j)}=n+(c+t_j)m.
$$

Subtracting the first normalized vector from the others makes the full residual vectors of any two compatible fits differ by $O(E)$ at every node. Apply the common residual-sign lemma proved in [the upper bound with one adaptive width](appendix-g-native-even-target-adaptive-width.md#upper-bound-with-one-adaptive-width). It aligns a largest residual, covers the zero-residual case, and uses no width separation. Together with the cardinal bound it gives one sign $\varepsilon$ with

$$
\max_{j\ge2}|t_j-\varepsilon t'_j|\lesssim E,
\qquad
\mathcal L(U-\varepsilon U')\lesssim
\frac E{\delta_X^{k-1}}.
$$

If $A\le T$, use the direct root $h_R(-y_*)=0$ and orient the two fits by this residual sign. The pilot gives $|c|,|c'|\lesssim T$. Since $W_R\lesssim\Delta$,

$$
\mathcal L(q-q')\lesssim
\Delta T+\frac E{\delta_X^{k-1}}.
$$

If $A>T$, orient both fits so $c,c'>0$. The pilot and $T\ge L\sqrt E$ give $c,c'\in[A/2,2A]$ and $|c-c'|\lesssim E/A$. Fix $\kappa>4$ and tune

$$
h_R(-y_*)=\kappa B/A.
$$

This value is available because $B/A<\delta_X/L$, with $L$ chosen after $\kappa$ so $\kappa/L<c_2$. At the weight-one target, legality gives

$$
U(-y_*),\ U'(-y_*)\le(2-\kappa/2)B,
\qquad
\frac E{B\delta_X^{k-1}}
\le\frac B{\Delta^2\delta_X^{k-1}}=o(1).
$$

If the residual sign were $-1$, its comparison would make $|U(-y_*)+U'(-y_*)|=o(B)$. The two negative bounds instead make their sum at most $-(\kappa-4)B$. This is impossible for large $X$, so the residual sign is $+1$ in the orientation $c,c'>0$. The weighted derivative bound now yields $W_R\lesssim\Delta+B/A$ and hence

$$
\begin{aligned}
\mathcal L(q-q')
&\lesssim\frac E{\delta_X^{k-1}}
+\frac EA\left(\Delta+\frac BA\right)
\lesssim\frac E{\delta_X^{k-1}}+\Delta T,\\
E/T&\le T/L^2,\qquad BE/T^2=\Delta T/L^3,\\
\frac{E/\delta_X^{k-1}}{Z_c}
&\le\frac B{\Delta^2\delta_X^{k-1}}=o(1).
\end{aligned}
$$

The last ratio increases with $E$, so it suffices to evaluate it at $E_{\mathrm{hi}}$. Choose any compatible legal fit by successive minimization in a fixed lexicographic order. The set is nonempty and compact in the finite frame and polynomial coordinates, as in the cited upper proof. Both branches therefore have weighted diameter $O(Z_c)$ modulo one sign. Multiplication by $d/(2B)$ in the signed residue formula proves the upper bound.

### Causal lower witnesses and saturation

Use the two middle-noise witnesses in [the common causal transcript construction](appendix-g-native-even-target-adaptive-width.md#lower-bounds-and-a-common-causal-transcript), with its small fixed $\alpha,\eta>0$. Their hypotheses here are $W_R\gtrsim\Delta$ for every distinct padded tuple, coefficient and derivative bounds through collisions, positive bounded $H_X,M_X$, $w_i\le1$, and a weight-one target. All were established above for this endpoint band. Padding needs only an interval of positive length. Neither witness uses separated queried widths or a band extending across $1$.

For clarity, the parameter inequalities needed to transfer those constructions hold throughout our window.

$$
\begin{aligned}
a&=\alpha(BE/\Delta)^{1/3},\qquad z=\Delta a,\\
\alpha B&\le a\le\alpha B/\Delta=o(1),\qquad
z\le\alpha B,\qquad a^2z=\alpha^3BE,\qquad E\le B.
\end{aligned}
$$

The last inequality follows from $E_{\mathrm{hi}}/B=o(1)$. In particular it supplies the refined perturbation estimate in the large-$W_R$ witness,

$$
\frac{a^2}{W_R}<\frac{a^3}{B}
=\frac{\alpha^3E}{\Delta}
\le\frac{\alpha^3B}{\Delta}=o(1)
\qquad(aW_R>B).
$$

For any deterministic strategy, issue the cited preliminary replies proportional to $\sqrt{1+a^2}H_Xe/M_X$ in the weakest direction $e$. After the last width is fixed, pad the queried set to $k$ distinct nodes and take the polynomial vanishing at all distinct preliminary widths. Its weighted norm and its absolute value at $-y_*$ are $\asymp1$ by positivity of the band. If $aW_R\le B$, the cited pair $q_\pm=\pm ah_R+\eta z\ell$ is legal and its sum and difference have weighted norms $\gtrsim z$. If $aW_R>B$, the cited cancellation at $-y_*$ and perturbation of the frame parameter by $\eta z/W_R$ give the same separation. The displayed perturbation bound verifies legality in that second case. The unchanged strong components and the weak-direction error bounds in that construction make every preliminary reply and the final midpoint admissible for both fixed models. Repeated widths and early stopping follow the same causal argument. Each plane's error is bounded using $\|P_\ell e\|\le s_\theta$, so the constants remain uniform at every positive angle.

The residue bijection makes both witness polynomials legal signed perturbations at the selected zeta targets. At each target put masses $(\mu(\{x_i\})+d_i)/2$ and $(\mu(\{x_i\})-d_i)/2$ at $+\sqrt{x_i}$ and $-\sqrt{x_i}$, respectively, and keep every other split symmetric. These masses are nonnegative because $|d_i|\le d\le\mu(\{x_i\})$, and their squared-location measure is the same actual $\mu$. Thus the common transcript gives offset distance $\gtrsim dz/B$ modulo sign within the stated physical model. Every estimator errs by at least half that distance in one of the two models. This proves the cubic lower bound including $E_{\mathrm{hi}}$.

At $E_{\mathrm{hi}}$ the lower bound has order $d$. Nested noise classes extend it to every larger radius, while the zero estimator has error at most $d$. For $E\le E_{\mathrm{lo}}$, monotonicity and the upper bound at $E_{\mathrm{lo}}$ give $O(d\Delta/\delta_X)$. Together with the cubic upper bound inside the window, this proves the stated $o(d)$ conclusion at every $E=o(E_{\mathrm{hi}})$.

### Actual ordinary-spacing clusters in the left band

Take the [actual simple-zero clusters](#ou-native-even-endpoint-actual-cluster) at their squared-target midpoint and fix a legal $0<d\le2$. The [midpoint expansion](#ou-native-even-endpoint-midpoint) gives the favorable sign in every fixed left band. The gap factors in $D_i$ and $S(X)\asymp X^{-1/2}\log X$ give

$$
\begin{aligned}
\delta_X&\asymp(\log X)^{-1},\qquad
\Delta\asymp X^{-1/2}(\log X)^{-1},\\
B&\asymp dX^{-(k+1)/2}(\log X)^{-k},\\
\frac{\Delta}{\delta_X}&\asymp X^{-1/2}\longrightarrow0,\qquad
\frac{B}{\Delta^2\delta_X^{k-1}}
\asymp dX^{-(k-1)/2}\log X\longrightarrow0.
\end{aligned}
$$

Hence the sharp adaptive window and saturation hold on these same actual spectra, uniformly in all positive angles. Its boundaries have orders

$$
E_{\mathrm{lo}}\asymp d^2X^{-k-3/2}(\log X)^{2-2k},
\qquad
E_{\mathrm{hi}}\asymp d^2X^{-k}(\log X)^{2-2k}.
$$

There is also a direct comparison at the optimal left predeclared cap $E_{\mathrm{fix}}=B^2/\Gamma_X$. Since $\Gamma_X\asymp\Delta/\delta_X^{k-1}$ on these clusters,

$$
\frac{E_{\mathrm{fix}}}{E_{\mathrm{lo}}}
\asymp\frac{X}{(\log X)^k}\longrightarrow\infty,
\qquad
\frac{E_{\mathrm{fix}}}{E_{\mathrm{hi}}}
\asymp X^{-1/2}(\log X)^{-k}\longrightarrow0.
$$

Thus this cap lies strictly inside the sharp adaptive window for large $X$. The predeclared risk there is $\asymp d$, whereas

$$
\mathfrak R_X^{\mathrm{ad},k}(E_{\mathrm{fix}})
\asymp d\left(\frac{\Delta^2}{\Gamma_X}\right)^{1/3}
\asymp dX^{-1/6}(\log X)^{-k/3}=o(d).
$$

## Sharp recovery at signed endpoints for all noise radii {#ou-native-even-endpoint-signed-all-noise}

How does the side of the width band affect recovery with the same number of queries and targets? Fix even $k\ge2$ and use at most $k$ deterministic adaptive paired widths in the calibrated model above. For a weight-one target $y_*$, take the signed nuisance-column value and its inward and outward parts

$$
F_R=-\sigma h_R(-y_*),\qquad F_0=-\sigma(I_{(1,\ldots,1)}H_X)(-y_*),
\qquad
\delta=(-F_0)_+,\quad \lambda=(F_0)_+,\quad w=\Delta+\lambda,\quad D=w+\delta .
$$

The subscript $0$ denotes the repeated endpoint tuple. Under $B=o(w^2D^{k-1})$, the minimax error modulo common sign, uniformly in every positive observation-plane angle, is

$$
\mathfrak R_X^{\mathrm{ad},k}(E)\asymp \frac dB
\begin{cases}
\sqrt{wE}, & 0<E\le wB^2,\\[2pt]
(Bw^2E)^{1/3}, & wB^2\le E\le B^2/w^2,\\[2pt]
B, & E\ge B^2/w^2 .
\end{cases}
$$

Here $E=\xi/s_\theta$, and exact recovery holds at $E=0$. Adjacent pieces agree at both positive transition radii. The outward displacement contributes to $w$ and changes both the onset of the cube-root law and its saturation scale. An inward displacement enlarges the available interval for selecting widths.

### Near and separated widths with one common first query

The [endpoint derivative bounds](#ou-native-even-endpoint-derivatives) give $W_R\gtrsim\Delta$, $W_R=O(1)$ and $W_R\le |F_R|+C\Delta$ for every distinct tuple. The last inequality uses $w_i|y_i-y_*|\le2\Delta$ and the uniform target-variable derivative bound. If $\lambda>0$, the inward derivatives of $F_R$ give $F_R\ge F_0=\lambda$ near the repeated endpoint. On the compact complement the strict sign of the limiting interpolation value gives $F_R\gtrsim1$, including on collision faces. Thus every tuple satisfies $W_R\gtrsim w$.

Choose fixed $0<v_1<\cdots<v_k$ and a near tuple at inward distances $s_j=t v_j$. If $\delta>w$, the signed value starts at $-\delta$ and has derivative bounded between positive constants along the ray, so choose its zero at $t\asymp\delta$. If $\delta\le w$, take $t=D$, giving $|F_R|\le |F_0|+CD=O(w)$. The near tuple has $W_R=O(w)$ and gaps of order $D$. Its first width serves as the first query for all subsequent choices.

For the tuning choice keep the first $k-1$ near nodes fixed and increase only the largest inward distance to a small fixed interior distance within the derivative neighborhood. The separations are still at least a fixed multiple of $D$. The signed value increases from its initial value of size $O(w)$ to a fixed positive level. Given $v\ge0$ below that level, retain the near tuple if its signed value is at least $v$. Otherwise choose the last width at $F_R=v$. This gives $F_R\ge v$ and $W_R\lesssim w+v$. Both the near and the tuning tuple have $\mathcal L(\ell_j)=O(D^{-(k-1)})$, since each cardinal denominator is a product of $k-1$ gaps. A separated tuple also shares the first width, with its $k-1$ other distances fixed in the interior. Its cardinal norms are $O(1)$.

### Recovery from two compatible fits

Use the first-query statistic $A=\sqrt{(\|\widetilde Z_1\|^2-1)_+}$ from the [calibrated reconstruction above](#ou-native-even-endpoint-adaptive-cubic). Write $Z_j=n+(c+t_j)m$, with $t_1=0$, and $q=ch_R+\sum_{j=2}^k t_j\ell_j$. Two legal fits of a common record satisfy

$$
|c^2-A^2|\lesssim E,\qquad
\|t_jm-t'_jm'\|\lesssim E,\qquad
|ct_j-c't'_j|\lesssim E .
$$

The product estimate follows by taking the inner product of $Z_1$ and $Z_j-Z_1$, using bounded normalized vectors. The residual-vector bound gives $\max_j|t_j-\varepsilon t'_j|=O(E)$ for one sign $\varepsilon$, by aligning a largest residual. If all residuals are $O(E)$, either sign gives that bound.

For $0<E\le wB^2$, put $T=L\sqrt{E/w}$ for a large fixed $L$. If $A\le T$, use the near tuple and the common residual orientation. The weighted diameter is $O(wT+E/D^{k-1})=O(\sqrt{wE})$, since $E/D^{k-1}\le (B/D^{k-1})\sqrt{wE}$. If $A>T$, use the separated tuple and orient both fits with $c,c'>0$. Then $c,c'\asymp A$ and $|c-c'|=O(E/A)$. Residual coefficients with equal signs differ by $O(E)$ in magnitude. For opposite signs, the product estimate bounds their difference by $O(E/A)$. With bounded cardinal norms the diameter is $O(E+E/A)=O(\sqrt{wE})$.

For $wB^2\le E\le B^2/w^2$, set $T=L(BE/w)^{1/3}$ and $z=(Bw^2E)^{1/3}$. Then $T\ge L\max(B,\sqrt E)$ and $E/(D^{k-1}z)\le B/(w^2D^{k-1})=o(1)$. If $A\le T$, the near tuple gives $O(wT+E/D^{k-1})=O(z)$. Otherwise orient $c,c'>0$ and tune with $v=\kappa B/A$ for a fixed $\kappa>4$, choosing $L$ after $\kappa$. Because $c,c'\ge A/2$, legality bounds each signed residual evaluation at $-y_*$ above by $(2-\kappa/2)B$. The negative common residual orientation would make their sum $O(E/D^{k-1})=o(B)$. The positive orientation therefore applies, and the weighted diameter is

$$
O\left(\frac{E}{D^{k-1}}+\frac EA\left(w+\frac BA\right)\right)=O(z).
$$

The bound uses $E/T\lesssim T$ and $BE/T^2=wT/L^3$. Select any compatible legal fit and multiply by $d/(2B)$ to obtain the offset error. The zero estimator gives the upper bound above saturation. At zero noise the corrected Gram identity at a distinct tuple gives exact recovery.

### Causal lower bounds

For $0<E\le wB^2$, set $a=\alpha\sqrt{E/w}$ and $t=\alpha\sqrt{wE}$ with small fixed $\alpha$. In a plane of frame parameters take a weakest unit direction $e$ and a unit direction $f\perp e$, with frames $n_c=(e-cf)/\sqrt{1+c^2}$ and $m_c=(ce+f)/\sqrt{1+c^2}$. Give the first $k-1$ issued queries the normalized reply $\sqrt{1+a^2}\,e$. Once the last width is selected or the strategy stops, pad the distinct queried widths to a distinct $k$-tuple $R$. Let $\ell(r)=\prod_{u}(r-u)$ over the distinct preliminary widths. The polynomial has degree at most $k-1$ and $\mathcal L(\ell)\asymp1$ because the positive widths are separated from the negative targets.

The pair $q_\pm=\pm a h_R+t\ell$ in the frames $c=\pm a$ is legal by $a\le\alpha B$ and $W_R=O(1)$. All preliminary replies are exact for both. At a new last width the strong components agree, and the weak discrepancy is $2at\ell/(H_X\sqrt{1+a^2})$ in normalized coordinates. Since $at=\alpha^2E$, the midpoint requires noise $O(\alpha^2 s_\theta E)$ in each native plane. A repeated width keeps its preliminary reply, and early stopping uses only replies already issued. The weighted sum and difference have orders at least $\sqrt{wE}$ because $\mathcal L(\ell)\asymp1$ and $W_R\gtrsim w$. The empty record hides two legal offsets at distance $d$. This gives the matching low-noise error.

For the cubic range use the [even-target causal constructions](appendix-g-native-even-target-adaptive-width.md#ou-native-even-target-adaptive-width) with $a=\alpha(BE/w)^{1/3}$ and $z_0=wa$. Their prerequisites are $\alpha B\le a\le\alpha B/w=o(1)$, $z_0\le\alpha B$, $a^2z_0=\alpha^3BE$, and $W_R\gtrsim w$. In the branch $aW_R\le B$, the same symmetric pair with $t=\eta z_0$ has separation $\gtrsim z_0$ and weak discrepancy $O(\eta az_0)$, with $az_0/E\le \alpha^2$. In the branch $aW_R>B$, one has $W_R>w/\alpha$ and $|h_R(-y_*)|\ge W_R-C\Delta\ge W_R/2$ for small $\alpha$. The baseline cancelling at $-y_*$ has weighted norm $O(a\Delta)\le O(z_0)$. A frame variation $b=\eta z_0/W_R$ on the curve with the strong component held fixed changes the polynomial by $O(W_R b)$ and its evaluation at $-y_*$ by at least a fixed multiple of $W_R b$. For the weight estimate in the linked construction, $a^2/W_R<a^3/B=\alpha^3 E/w=o(1)$ since $E\le B^2/w^2=o(B)$. Its weak discrepancy is $O(ab)$, with $ab/E<\eta\alpha^3$. The same causal reply convention applies in both branches. The resulting lower bound reaches order $d$ at the cubic cap and extends above it by monotonicity.

### Midpoint clusters and tolerance of width selection

The [actual simple-zero clusters](#ou-native-even-endpoint-actual-cluster) and [midpoint expansion](#ou-native-even-endpoint-midpoint), under the frozen classical RH input, give

$$
\Delta\asymp X^{-1/2}(\log X)^{-1},
\qquad B\asymp dX^{-(k+1)/2}(\log X)^{-k}.
$$

On the left band $\delta\asymp1/\log X$ and $w=\Delta$. On the right band $\lambda\asymp1/\log X$ and $w\asymp1/\log X$. Both have $D\asymp1/\log X$. For fixed legal $d$ the hypothesis $B=o(w^2D^{k-1})$ follows on each side. The upper-to-lower endpoint ratio of the cubic interval has order $X^{3/2}(\log X)^3$ on the left and $(\log X)^3$ on the right. At the same positive angle on both bands, the saturation noise scale on the left exceeds the right by a factor of order $X$.

In the inward regime $\Delta=o(\delta)$, width selection retains these sharp rates even if the function used to find the tuning level is a continuous proxy for $F_R$ of uniform error $O(\Delta)$ in the derivative neighborhood. The pilot reconstruction and fitting use the exact calibration. More generally, let the certified proxy error be $\epsilon_X$ and suppose a known bound $\rho\ge\Delta+\epsilon_X$ satisfies $\rho=o(\delta)$. Then the upper formula holds with $\rho$ in place of $w$.

Indeed the proxy has a zero along the proportional inward ray between fixed positive multiples of $\delta$. Its true $W_R$ is $O(\rho)$ and its gaps remain of order $\delta$. Use this tuple for the near choice. Starting there and moving the last width inward, choose the proxy level $\kappa B/A+\epsilon_X$. By continuity the proxy reaches this level, and the true value belongs to $[\kappa B/A,\kappa B/A+2\epsilon_X]$. The legality test forces the same residual sign, and $W_R=O(\rho+B/A)$. The fit comparisons apply with $\rho$ since $B/(\rho^2\delta^{k-1})\le B/(\Delta^2\delta^{k-1})$. For error $O(\Delta)$ one can use $\rho\asymp\Delta$. For instance the uniform target-variable derivative bound gives this tolerance when width selection uses a nominal target within an interval of radius $O(\Delta)$ around the unit-weight target.

## Width conditioning and the next nonlinear noise regime for fixed even target counts {#ou-native-even-endpoint-conditioning}

Take the deterministic calibrated two-plane model, a fixed even $k\ge2$, a fixed positive width band with endpoint $1$, and at most $k$ adaptive paired queries. Use the [signed endpoint scales](#ou-native-even-endpoint-signed-all-noise) $w=\Delta+\lambda$, $D=w+\delta$, legal offset radius $d$, residue scale $B$, native noise radius $\xi$, and reconstructed noise scale $E=\xi/s_\theta$ for $s_\theta>0$. Here $\Delta$ is the weighted radius of the target cluster, and $\delta,\lambda$ are the inward and outward parts of the coincident-node interpolation deficit at a weight-one target. Assume $B=o(D^{k-1})$. Define

$$
Z(E,u)=\min\left\{B,\max\left\{(Bw^2 E)^{1/3},
\min\left(\frac{u}{D^{k-1}},\big(B^{k-1}E^{k-1}u^2\big)^{1/(3k-1)}\right)\right\}\right\}.
$$

The low-noise risk is of order $d\sqrt{wE}/B$ for $0<E\le wB^2$, uniformly in positive plane angle. The noiseless risk is zero. For $E\ge w B^2$,

$$
\frac dB\max\{Z(E,\xi),\min(B,E)\}
\ \lesssim\ \mathfrak R_X^{\mathrm{ad},k}(E)
\ \lesssim\ \frac dB Z(E,E).
$$

The two bounds match for angles with $s_\theta$ bounded below. At $E=wB^2$ both envelopes match the low-noise rate since $B/D^{k-1}=o(1)$. Under the stronger $B=o(w^2D^{k-1})$, the cubic regime alone extends to saturation at every positive angle.

### Finite-scale width geometry

Use $h_R=I_RH_X$, $W_R=\max_iw_i|h_R(-y_i)|$, and the signed endpoint value $F_R=-\sigma h_R(-y_*)$, with $r_j=1+\sigma s_j$. The [even endpoint interpolation theorem](#ou-native-even-endpoint-derivatives) gives $W_R\gtrsim\Delta$, uniform coefficient and evaluation derivative bounds, and $W_R\le |F_R|+C\Delta$. The inward derivatives of $F_R$ are bounded between two fixed positive constants in a fixed neighborhood of the all-endpoint tuple, including collisions. On the compact complement the signed limiting value is bounded below by a positive constant. These facts imply

$$
W_R\gtrsim w,\qquad W_R=O(1),\qquad \operatorname{diam}R\lesssim D+W_R.
$$

Indeed an outward shift $\lambda$ bounds $F_R$ below in the neighborhood and the compact complement. In the neighborhood integration along the inward ray gives $F_R\ge -\delta+c\max_j s_j$, which yields the diameter bound there. The compact complement satisfies the same inequality up to constants.

Choose a near tuple with inward distances $s_j=tv_j$ for fixed $0<v_1<\cdots<v_k$ and $t\asymp D$, giving $W_R=O(w)$. If $\delta>w$, choose the ray zero of $F_R$ at $t\asymp\delta$. If $\delta\le w$, any fixed multiple of $D$ suffices by the derivative bound and $|F_0|\le D$. The first near width is the pilot throughout. A separated design with the same first width and all other widths at fixed interior locations also exists. Legality of $p=h_R/W_R$ in the normalized offset model gives $B/w\lesssim X^{-1/2}$ by the positive-resolvent comparison.

For any $S\ge D$ tending to zero, place the $k-1$ other widths at inward distances $s_1+S,\ldots,s_1+(k-1)S$ to obtain a spread tuple with $W_R=O(S)$. Either this tuple or the near tuple can serve as the start of a last-node tuning family. Move only the largest inward distance to a small fixed $s_0$ within the derivative neighborhood. Its separation from earlier nodes only grows. The signed value increases to a fixed positive level, and whenever the starting value is already above the desired positive level, use the starting tuple. Otherwise select the unique width attaining that level. If the starting diameter is of order $S$ and the starting norm bound is $v$, then the tuned width at specified level $b$ has $F_R\ge b$, $W_R\lesssim v+b$, and cardinal polynomial weighted norms $O(S^{-(k-1)})$. For the near tuple take $S=D,v=w$; for the spread tuple take $v=S$.

### Upper bound

The normalized readings are $Z_j=n+(c+t_j)m$, where $t_1=0$. Uniformly bounded compatible vectors and calibrated inverse error $O(E)$ give the pilot bound $|c^2-A^2|\lesssim E$, residual-vector discrepancy $O(E)$, and the inner-product bound $|ct_j-c't_j'|\lesssim E$ for any two compatible fits. Here $A=\sqrt{(\|\widetilde Z_1\|^2-1)_+}$. Aligning a largest residual gives one common sign in which all residual coefficient differences are $O(E)$. The fit polynomial is $q=ch_R+\sum_{j\ge2}t_j\ell_j$, where $\ell_j(r_i)=H_X(r_j)\mathbf1_{i=j}$.

For $E\le wB^2$, use threshold $L\sqrt{E/w}$ for a large fixed $L$. Below the threshold the near design and common residual orientation give weighted diameter $O(\sqrt{wE}+E/D^{k-1})=O(\sqrt{wE})$. Above it, use the separated design and orient $c,c'>0$. The norm pilot gives $|c-c'|=O(E/A)$, while equal-sign residuals differ by $O(E)$ and opposite-sign residuals differ by $O(E/A)$ by the inner-product bound. The separated cardinal polynomials and $W_R=O(1)$ then give diameter $O(E+E/A)=O(\sqrt{wE})$. Fixed distinct widths suffice at zero noise by the corrected Gram identity.

For $E\ge wB^2$, set $z=Z(E,E)$; if $z=B$, output zero. Otherwise, select the near starting tuple with $v=w, S=D$ if $E/z\le D^{k-1}$. If $E/z>D^{k-1}$, set $v=S=(E/z)^{1/(k-1)}$ and use the spread starting tuple. In the first case $z^3\ge BE w^2$. In the second case $z<E/D^{k-1}$ gives $z\ge (B^{k-1}E^{k+1})^{1/(3k-1)}$, whence $z^3\ge BE S^2$. Thus in both cases $E/S^{k-1}\le z$ and $z^3\ge BE v^2$. In the spread case one also has $z^2\ge B S^{k+1}$, so $S^{k+1}\le z^2/B<B\to0$; this makes the proposed widths admissible.

With $T=Lz/v$ one has $T\ge L\max(B,\sqrt E)$ for large $X$. In the near case this follows from $E\ge w B^2$, $z^3\ge BE w^2$ and $z<B$, since the latter forces $E<B^2/w^2$. In the spread case $z/S\ge \sqrt{B S^{k-1}}\ge B$ by $B=o(D^{k-1})$. Also $S^{k+1}\le z^2/B<z$ implies $z/S\ge\sqrt{z S^{k-1}}=\sqrt E$.

If $A\le T$, use the starting tuple and align residuals. The fit diameter is $O(vT+E/S^{k-1})=O(z)$. Otherwise orient both fits with $c,c'>0$ and use the last-node tuning at $b=\kappa B/A$. The fixed $\kappa$ is chosen first and then $L$ makes the level feasible. Each fit's residual evaluation at the weight-one target, multiplied by $-\sigma$, is at most $(2-\kappa/2)B$. Opposite common sign of the residuals would make their sum at most $C E/S^{k-1}\le Cz<CB$ in absolute value. Choose $\kappa$ to rule this out. With the residual signs aligned in the positive-pilot orientation, the diameter is

$$
O\left(E/S^{k-1}+(E/A)(v+B/A)\right)=O(z),
$$

using $v E/T\le vT$ and $BE/T^2\le z/L^2$. The cardinal coefficient bound depends only on the fixed geometry, so the order of choosing $\kappa$ and $L$ causes no circularity. Select any compatible fit and convert the weighted distance by $d/(2B)$.

### Lower bound

For $E\le wB^2$, the symmetric-frame pair from the [signed endpoint proof](#ou-native-even-endpoint-signed-all-noise) applies with $a=\alpha\sqrt{E/w}$ and last residual size $t=\alpha\sqrt{wE}$, since $W_R\gtrsim w$ for every padded tuple. It gives the matching low-noise order. The same two causal constructions give the cubic lower bound for $wB^2\le E\le B^2/w^2$, with $a=\alpha(BE/w)^{1/3}$, $z_0=wa$, and $a=o(1)$ because $B/w=o(1)$. For clarity, in the branch $aW_R>B$ the cancelling polynomial has residual coefficient $t_0=O(aW_R)$, using $|h_R(-y_*)|\le W_R$. Varying the frame by $b=\eta z_0/W_R$ changes the normalized residual multiplier by $O(ab)$ and the weighted residual polynomial by $O(a^2W_R b)$. This establishes legality and the requisite weak discrepancy $O(ab)=O(\eta\alpha^3 E)$ throughout the cubic interval. The zero estimator supplies the upper cap, and monotonicity supplies the cubic lower cap. An independent direct lower bound takes $q=0$ and $q=\eta\min(B,E)$ constant in one common frame with $m$ a weakest direction, giving polynomial error $\gtrsim\min(B,E)$.

To prove the other part of $Z(E,\xi)$, put

$$
z=\beta\min\left\{B,\frac{\xi}{D^{k-1}},
(B^{k-1}E^{k-1}\xi^2)^{1/(3k-1)}\right\},\quad
S=(\xi/z)^{1/(k-1)},\quad a=z/S
$$

with small fixed $\beta>0$. Then $S\ge\beta^{-1/(k-1)}D$, $a\Delta\le\beta^{1/(k-1)}z$, and $a\le B/D=o(1)$. Choose orthonormal directions $e,f$ with $e$ weak, put $Q(c)=\sqrt{1+c^2}$, $n_c=(e-cf)/Q(c)$, $m_c=(ce+f)/Q(c)$, and issue normalized replies $Q(a)e$ at the first $k-1$ queries. After the last width has been selected, or the strategy stops early, include the distinct queried widths in a distinct tuple $R$ of size $k$. Let $L_R$ be the diameter of the distinct issued widths. If $L_R>0$, pad within their span. If $L_R=0$, pad within distance at most $S$ in the band. Choose $\ell$ as a monic polynomial of degree $k-1$ with roots at all the distinct preliminary widths and remaining roots in the span of the padded tuple. When the last width is new, take the roots to be precisely the other $k-1$ tuple nodes. With repetition or early stopping, some padding nodes may be unused roots and every issued width can be a root. In every case $\mathcal L(\ell)\asymp1$, $|\ell(-y_*)|\asymp1$, and the coefficient and derivative bounds are uniform on the fixed intervals. For a new final width $|\ell(r_k)|\le L_R^{k-1}$. Repeated widths have $\ell=0$.

If $L_R\le S$, choose the cancelling baseline $q_a=ah_R-a h_R(-y_*)\ell/\ell(-y_*)$. It is legal since the weighted norm is $O(a\Delta)$ by the uniform derivative bound and cancellation. Compare it with $q_a+\eta z\ell$ in the same frame. All preliminary replies are exact. The final change in either projection is $O(\eta z S^{k-1})=O(\eta\xi)$, so midpoint replies are admissible for small $\eta$. The weight-one target implies separation $\gtrsim\eta z$ for either sign. An empty transcript directly gives error at least of order $d$.

If $L_R>S$, the diameter bound and small $\beta$ give $W_R\gtrsim L_R$ and $aW_R\gtrsim z$. For $aW_R\le B$, use $q_\pm=\pm a h_R+\eta z\ell$ at frame parameters $\pm a$. They are legal, and the final weak discrepancy is bounded by

$$
C\eta a z L_R^{k-1}\lesssim \eta z B L_R^{k-2}
\lesssim \eta z B .
$$

Dividing by $E$ gives $O(\eta B/D^{k-1})$ because $z\le\beta\xi/D^{k-1}$ and $\xi\le E$. The native midpoint rule is valid, and the sum and difference have weighted norms $\gtrsim z$.

For $aW_R>B$, one has $W_R>B/a\ge (B/z)S\gg\Delta$, so $|h_R(-y_*)|\ge W_R/2$. Put $t_0=-a h_R(-y_*)/\ell(-y_*)$, $b=\eta z/W_R$ and choose the two polynomials

$$
q_c=c h_R+t_0Q(c)\ell/Q(a),\qquad c\in\{a,a+b\}.
$$

Here $b/a=\eta S/W_R=O(\eta)$. The baseline has weighted norm $O(a\Delta)$ and the change has weighted norm $O(W_R b)$, making both legal. At the cancelled target the change is $h_R(-y_*)[b-a(Q(a+b)/Q(a)-1)]$, of size $\gtrsim\eta z$ since $a=o(1)$. At each queried width the $f$-component of the multiplied mean is fixed as $c$ varies. Its weak component changes by $O(ab)$. The preliminary reply is exact for the baseline; for the perturbed model the noise ratio is bounded by

$$
\frac{ab}{E}\le\frac{\eta a^2 z}{BE}
=\frac{\eta z^{(3k-1)/(k-1)}}{BE\xi^{2/(k-1)}}
\le\eta\beta^{(3k-1)/(k-1)} .
$$

The same bound permits the final midpoint. A repeated final width uses its already-issued reply. At an early stop only preliminary replies need to be admissible. This completes the causal lower bound. For angles bounded below the lower envelope with $u=\xi$ and the upper envelope with $u=E$ differ by fixed constants, since $\xi=s_\theta E$.

### Aligned actual zero clusters {#ou-native-even-endpoint-alignment-actual}

Under the frozen classical RH input, take ordinary-spacing simple ζ clusters from the [fixed-design endpoint theorem](#ou-native-even-endpoint-actual-cluster) and set $A=k^{-1}\sum_i x_i$. At physical scale $X=A$, the coincident-column value $T_{k,y_*}H_X=(I_{(1,\ldots,1)}H_X)(-y_*)$ is $-c_k/\Lambda_X+O(X^{-1/2})$, with $c_k>0$ and $\Lambda_X=\log X-2\log(2\pi)$. Vary $X$ so $m=A/X=1+O(\Lambda_A^{-1})$. The weight-one target index can be held fixed because the residue weights use $D_i=u_{x_i}\prod_{j\ne i}|x_j-x_i|$, independent of $X$.

The differentiated resolvent expansion gives, uniformly over this interval,

$$
H_X(r)=(r+m)^k r^{-1/2}(1+\Lambda_X^{-1}\log r)
+O_{C^{k-1}}(X^{-1/2}).
$$

Here replacing all $y_i$ by $m$ costs $O((\sqrt X\log X)^{-1})$ in the fixed derivative norm, and replacing $-y_*$ by $-m$ costs the same by bounded interpolation coefficients. Let $F(R)=(I_R((1+r)^kr^{-1/2}))(-1)$ be the limiting interpolation value. Rescaling $r=m v$, the leading term at the repeated width $1$ and evaluation point $-m$ is $m^{k-1/2}F(1/m,\ldots,1/m)$. Its derivative in $m$ at one equals $-\sum_j\partial_jF(1,\ldots,1)>0$. The logarithmic correction remains $(-c_k+o(1))/\Lambda_X$ by continuity, so the value is positive at $m=1+C/\Lambda_A$ for sufficiently large fixed $C$. The resolvent derivatives in the interpolation formula depend continuously on the positive scale $X$ by the fixed compact positive Stieltjes bounds. An intermediate scale therefore has exactly $T_{k,y_*}H_X=0$. Either endpoint orientation then has $w=D=\Delta$.

For these clusters $D\asymp X^{-1/2}/\log X$ and $B\asymp d X^{-(k+1)/2}(\log X)^{-k}$. At fixed legal $d>0$, $B/D^{k-1}\to0$ and $B/D^{k+1}\asymp\log X\to\infty$. For angles bounded below, all three uncapped terms meet at $E_* =\sqrt B D^{(3k-1)/2}$. Below this scale in the middle range the cubic term dominates, and above it the term $(B^{k-1}E^{k+1})^{1/(3k-1)}$ dominates until it reaches $B$ at $E_{\rm sat}=B^{2k/(k+1)}$. This interval is nonempty with unbounded radius ratio

$$
E_{\rm sat}/E_*=(B/D^{k+1})^{(3k-1)/(2(k+1))}.
$$

At $k=2$ the polynomial noise term is the established fifth-root expression $(BE^3)^{1/5}$. For general fixed even $k$, its exponent in $E$ is $(k+1)/(3k-1)$.


## The sharp angular transition at aligned endpoints for even target counts at least four {#ou-native-even-endpoint-aligned-angle}

Fix even $k\ge4$, an aligned endpoint in the deterministic calibrated two-plane model, and at most $k$ adaptive paired queries. Alignment means the coincident nuisance interpolant vanishes at a unit-weight target. Thus the signed endpoint scales satisfy $D=w=\Delta$. Write $s=s_\theta\in(0,1]$, $E=\xi/s$, and set

$$
\rho=w^{k+1}/B,\qquad E_c=B^2/w^2,\qquad
u_0=\rho^{2/(k-1)},\qquad
a_X=\sup_{q\ \mathrm{legal},\ r\in K}|q(r)|/H_X(r).
$$

Assume $0<\rho\le\rho_0<1$, $B/w^2=o(1)$, and

$$
\max\{a_X,E_c,B/w^{k-1}\}\lesssim u_0.
$$

For $0<E\le wB^2$ the risk is of order $d\sqrt{wE}/B$. For $E\ge wB^2$, uniformly over all positive angles and noise radii, it is of order

$$
\frac dB\min\left\{B,\max\left\{(Bw^2E)^{1/3},\,
\big(B^{k-1}s^2E^{k+1}\big)^{1/(3k-1)}\right\}\right\}.
$$

At zero noise the risk is zero. The additional nonlinear branch has a nonempty uncapped interval exactly when $s>\rho$. Its crossing and saturation radii are

$$
E_\times=\sqrt B\,w^{(3k-1)/2}s^{-3/2},
\qquad E_{\rm sat}=\min\{E_c,\ B^{2k/(k+1)}s^{-2/(k+1)}\}.
$$

These are the transition radii of the matching order formula. The ordinary-spacing actual aligned ζ families satisfy the assumptions with $\rho\asymp1/\log X$ at each fixed legal radius. The case $k=2$ has its [two-target term](appendix-g-native-endpoint-angle-transition.md#ou-native-aligned-endpoint-all-noise) $(BsE^3)^{1/5}$ and transition threshold $s=\rho^2$.

### Geometric input and lower bound

The signed-endpoint width geometry gives a near tuple with separation of order $w$, interpolation norm $W_R=\mathcal L(h_R)=O(w)$, and first width near the endpoint at inward distance $O(w)$. For a spread scale $S>w$, keep the same pilot width and put the remaining nodes at distinct inward distances separated by $S$, giving $W_R=O(S)$. In either case moving the last width farther inward increases the signed weight-one evaluation $F_R=-\sigma h_R(-y_*)$ up to a fixed level. At a prescribed level $b$ choose a tuple with $F_R\ge b$, $W_R\lesssim v+b$, where $v=w$ for the near tuple and $v=S$ for a spread tuple. Its cardinal polynomials have weighted norms $O(v^{-(k-1)})$. The hypotheses imply $B=o(w^{k-1})$, since $B/w^{k-1}=w^2/\rho$ and either $\rho\to0$ with $B/w^{k-1}=O(u_0)$, or $\rho$ stays bounded below and $w\to0$. More explicitly any violating subsequence must have $\rho$ bounded below and then $w^2/\rho\to0$.

Apply the [width-conditioning lower bound](#ou-native-even-endpoint-conditioning) at $D=w$. Its additional term is

$$
\min\left\{\xi/w^{k-1}, Z_s\right\},\qquad
Z_s=(B^{k-1}s^2E^{k+1})^{1/(3k-1)}.
$$

The equations $Z_s=(Bw^2E)^{1/3}$ and $Z_s=\xi/w^{k-1}$ have the same unique solution $E_\times$. For $E\ge E_\times$ the conditioning cap $\xi/w^{k-1}$ is at least $Z_s$, because it grows linearly in $E$. For earlier radii the cubic term dominates $Z_s$. Therefore the lower envelope gives exactly the claimed capped order. The two expressions agree at the junction with the low-noise law since $(Z_s/(wB))^{3k-1}=s^2(B/w^{k-1})^2=o(1)$ at $E=wB^2$. Solving $Z_s=B$ and comparing with $E_c$ gives the threshold $s=\rho$.

### A comparison using the strong components of all residuals

After the calibrated projection inverse and known normalization write the first vector as $V=\alpha e+U=n+cm$. Here $e$ is a weakest direction and $U\perp e$. Put $x=|e\cdot\widetilde V|$ for the observed reconstruction and $A=\sqrt{(\|\widetilde V\|^2-1)_+}$. The native inverse has error $O(E)$ in the weak coordinate and $O(\xi)$ in the orthogonal components, since its other singular values are bounded below. Thus

$$
|c^2-A^2|\lesssim xE+E^2+\xi .
$$

Every normalized residual is $D_j=t_jm$. For two fits their strong components $P D_j,P D'_j$ differ by $O(\xi)$, where $P$ projects onto $e^\perp$.

Suppose $x$ is sufficiently large relative to $a_X+E$, so $|\alpha|\asymp x$ and $|\alpha|-|c|\gtrsim x$ for all fits. Then $\|Pm\|\gtrsim x$. Indeed $\alpha(m\cdot e)+U\cdot Pm=c$, and either $|m\cdot e|\ge1/2$ gives the bound by taking $x$ a large multiple of $a_X+E$, or $\|Pm\|$ is bounded below directly. Write $\gamma=\|Pm\|$, $\gamma'=\|Pm'\|$, and let $p_R=\sum_{j\ge2}t_j\ell_j$ denote the residual polynomial. If all of one fit's strong residual magnitudes are $O(\xi)$, so are the other's, and both weighted residual polynomials are $O(\xi/(xv^{k-1}))$. Otherwise align the signs at an index $j_0$ where the second fit has maximal strong residual magnitude. Applying the vector triangle inequality at that index to the unit vectors $Pm/\gamma,Pm'/\gamma'$, and then at all nodes, gives $|\gamma t_j-\gamma't'_j|\lesssim\xi$ in that common orientation. For the original orientation the same statement has the corresponding common sign on the primed fit.

In the aligned orientation at $j_0$, use $D_j=y e+D_{j,\perp}$ and $t_j=\varepsilon_j\sqrt{y^2+\|D_{j,\perp}\|^2}$, where $\varepsilon_j$ is the now common sign at $j_0$. The identity

$$
\alpha y+U\cdot D_{j,\perp}
-\varepsilon_j c\sqrt{y^2+\|D_{j,\perp}\|^2}=0
$$

has inverse Lipschitz constant $O(x^{-1})$ in $y$, by the 1-Lipschitz norm and $|\alpha|-|c|\gtrsim x$. Evaluating the first equation at the second root, changing the strong residual by $O(\xi)$, costs $O((E+|c-c'|)|t'_j|+\xi)$, since the two $U$ differ by $O(\xi)$. The norm comparison gives

$$
|t_{j_0}-t'_{j_0}|\lesssim
((E+|c-c'|)|t'_{j_0}|+\xi)/x .
$$

Comparing this with the scale factor $\gamma'/\gamma$ obtained from the strong residual gives

$$
\mathcal L(p_R-p'_R)\lesssim
\frac{E+|c-c'|}{x}(B+|c'|W_R)
+ \frac{\xi}{xv^{k-1}}.
$$

In detail, write $t_j-t'_j=(\gamma'/\gamma-1)t'_j+O(\xi/x)$. The comparison at $j_0$ bounds the scalar factor by $O((E+|c-c'|)/x+\xi/(x|t'_{j_0}|))$. Since $j_0$ maximizes $|t'_j|$, interpolation gives $\mathcal L(p'_R)\lesssim |t'_{j_0}| v^{-(k-1)}$, while legality gives $\mathcal L(p'_R)\le2B+|c'|W_R$. These bounds yield the display without estimating cancellation between cardinal terms by the legal norm of individual terms.

If $c,c'>0$ and both signed residual evaluations at the weight-one target are at most $-\kappa B$, a negative common orientation from the strong-vector comparison would give

$$
\left|p_R(-y_*)+\frac{\gamma'}\gamma p'_R(-y_*)\right|
\lesssim \frac{\xi}{xv^{k-1}} .
$$

The two terms have the same sign, so this is impossible for sufficiently large $\kappa$ whenever the right side is $O(B)$. Thus in the large-pilot branch one can invoke the residual estimate directly in the positive-pilot orientation. When strong residuals are all small, their bound already gives the required difference in any orientation.

### Angularly uniform adaptive upper bound

The existing low-noise proof applies with $B=o(w^{k-1})$. For $E\ge wB^2$ put $z=\max\{(Bw^2E)^{1/3},Z_s\}$ and use the zero estimator if $z\ge B$. Otherwise $E<E_c$. Set $u=\max(s,u_0)$. Since $k-1\ge3$,

$$
z^{3k-1}\ge B^{k-1}u^{k-1}E^{k+1}.
$$

If $u=s$ this follows from $s^{k-1}\le s^2$; if $u=u_0$, the right side is at most the cubic term to the power $3k-1$ for $E\le E_c$, because the ratio at $E_c$ equals $u_0^{k-1}/\rho^2=1$.

For a fixed sufficiently large $M$, first consider $x\le Mu$. The squared pilot error is $\epsilon=O(uE)$ by $E_c=O(u_0)$. Choose base scale $v=\max(w,(E/z)^{1/(k-1)})$, using the near tuple when $v=w$ and the spread tuple otherwise. Then $E/v^{k-1}\le z$. If $v=w$ the cubic term gives $B\epsilon v^2\lesssim z^3$. Otherwise the power inequality gives the same bound, as well as $z^2\ge B u v^{k+1}$. Set $T=Lz/v$ with large fixed $L$; it dominates fixed multiples of both $B$ and $\sqrt\epsilon$. For the former in the spread case, use $z/v\ge\sqrt{Bu v^{k-1}}\gtrsim B$ by $B/w^{k-1}=O(u_0)$. In the near case use $z\ge wB$. The second domination follows from $B\epsilon v^2\lesssim z^3$ and $z<B$. All base scales tend to zero, since $E/z\le E_c/B=B/w^2=o(1)$ by the cubic lower bound on $z$. For $A\le T$ align the full residual vectors up to one sign, giving diameter $O(vT+E/v^{k-1})$. For $A>T$ orient $c,c'>0$ and use last-node signed tuning at level $\kappa B/A$. Legality forces both signed residual evaluations below a fixed negative multiple of $B$. Their negative common orientation, with discrepancy $O(E/v^{k-1})$, is impossible for fixed sufficiently large $\kappa$. The resulting diameter is $O(E/v^{k-1}+v\epsilon/T+B\epsilon/T^2)=O(z)$.

Now let $x>Mu$. Take $M$ large relative to the hypotheses so all strong-component estimates apply, and $\epsilon=O(xE)$. Use

$$
v=\max\left(w,\big(\xi/(xz)\big)^{1/(k-1)}\right),\qquad
G=v+B/x,\qquad T=Lz/G.
$$

The base is admissible since $x\ge s$ and the previous base scale tends to zero. It gives $\xi/(xv^{k-1})\le z$. The inequalities $G\lesssim z/B$ and $B\epsilon G^2\lesssim z^3$ follow as follows. First, $B/x\lesssim w\le z/B$ since $B/w\le B/w^{k-1}=O(u_0)$ for small $w$. The contribution of $B/x$ to $B\epsilon G^2$ is $O(B^3 E/x)\lesssim B w^2 E$, because $B/w\lesssim x$ and $x$ is bounded. The near case $v=w$ is controlled by the same cubic term. Otherwise

$$
BxE v^2
= \frac{BE\xi^{2/(k-1)}x^{(k-3)/(k-1)}}{z^{2/(k-1)}}
\lesssim z^3
$$

by the term $Z_s$ and boundedness of $x$. Also $z^3\gtrsim BxE v^2=B(x^2/s)zv^{k+1}$. Hence $z/v\gtrsim\sqrt{B(x^2/s)v^{k-1}}\gtrsim B$, since $x^2/s\ge x\gtrsim u_0$. These inequalities make $T$ sufficiently large compared to $B,\sqrt\epsilon$.

For $A\le T$, use the base, align strong residuals, and apply the comparison. Since $|c'|\lesssim x$ and $|c-c'|=O(T)$, the weighted fit diameter is $O(z+G(E+T))=O(z)$. For $A>T$, orient both $c,c'>0$, tune to level $\kappa B/A$, and rule out the negative common orientation as above. Then $c,c'\asymp A$, $|c-c'|\lesssim\epsilon/A$ and $W_R\lesssim v+B/A$. In the residual comparison $(B+|c'|W_R)/x\lesssim G$. Adding the nuisance term $|c-c'|W_R$ gives weighted diameter $O(z+GE+G\epsilon/T+B\epsilon/T^2)=O(z)$. Here $GE\lesssim zE/B=o(z)$ as $E_c/B=o(1)$. The choice of $\kappa$ uses the fixed interpolation and residual comparison constants, after which $L$ makes every signed level feasible. Any legal compatible fit attains the diameter bound, multiplied by $d/(2B)$.

### Actual aligned clusters

The [continuous physical-scale choice](#ou-native-even-endpoint-alignment-actual) for ordinary-spacing simple ζ clusters gives exactly aligned columns, $w\asymp X^{-1/2}/\log X$, and $B\asymp d X^{-(k+1)/2}(\log X)^{-k}$. For fixed legal $d>0$, $\rho\asymp1/\log X$, $B/w^{k-1}\asymp1/(X\log X)$, $B/w^2\to0$, and $E_c=O(X^{-k}(\log X)^{2-2k})$. The positive-resolvent legality estimate gives $a_X=O(X^{-1/2})$, so all three quantities are smaller than any fixed negative power of $\log X$. Hence the full angular law applies to the actual aligned family under the frozen classical RH input. At the fixed-angle saturation scale $E=B^{2k/(k+1)}$, the normalized risk is of order

$$
\max\left\{\rho^{2/(3(k+1))},\ s^{2/(3k-1)}\right\}.
$$

This follows by substituting that radius in the preceding rate, and gives a direct angle comparison on the same actual cluster.
