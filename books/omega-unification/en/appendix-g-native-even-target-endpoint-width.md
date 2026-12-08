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
