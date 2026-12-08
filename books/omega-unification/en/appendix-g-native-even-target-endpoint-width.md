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
