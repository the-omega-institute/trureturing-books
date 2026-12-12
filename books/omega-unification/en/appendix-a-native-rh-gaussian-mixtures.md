# Gaussian model mixtures, fixed thresholds and forward grids

Can mixing different Gaussian models, or changing a fixed threshold within each model,
evade the Gaussian-sign obstruction for the complete RH correlation?
We prove a localized spectral-mass inequality that survives mixing and, under the four right-inclusive count assumptions below,
yields explicit finite-window error floors.
At every sufficiently large fixed horizon, the floor excludes common-width approximation mechanisms
for actual continuous forward-circle paths when their comparator error vanishes.
When widths vary with the model, a positive population must retain grids at a fixed coarse scale.
A second exact result characterizes finite-lag matching by the convex hull of an arcsine image of a Toeplitz set.
It gives at most $N+1$ models, their actual paths, whole-window error and direct cost;
the actual target eventually fails this condition on every sufficiently fine mesh.
These restrictions concern Gaussian grids. The [logarithmic order for the full class on every fixed horizon](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
comes from combining narrow triangles with residual rotations.

This page uses the `ARGUED` manual-derivation convention.
RH, the complete spectrum and the native metric are the inputs used in
[global spectral realizations](appendix-a-native-rh-global-observables.md).
The path class, lifted travel and variational problem are those of
[stationary forward circles](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-setting).
We state the finite count premises below; their numerical evidence does not become a new kernel certificate.

## The complete target and Gaussian comparison classes {#sec-rh-gm-setting}

Let $I$ index every signed nontrivial zero occurrence, retaining analytic multiplicity. Fix

$$
\begin{aligned}
w_k&=(1/4+\gamma_k^2)^{-1},\qquad M=\sum_{k\in I}w_k\in(0,\infty),\\
\mu&=\sum_{k\in I}\frac{w_k}{M}\delta_{\gamma_k},\qquad
F(t)=\frac{K(t)}M=\int e^{it\omega}\,d\mu(\omega).
\end{aligned}
$$

The given spectrum has real nonzero $\gamma_k$; $\mu$ is symmetric with total mass one and $\mu(\{0\})=0$.
Let $\beta$ be the conjugate-pair probability on positive ordinates.
For a distinct positive ordinate $\gamma$ of analytic multiplicity $r_\gamma$,

$$
\beta(\{\gamma\})=\frac{2r_\gamma}{M(\gamma^2+1/4)},\qquad
F(t)=\int_0^\infty\cos(\gamma t)\,d\beta(\gamma).
$$

Grouping equal ordinates adds their masses; every occurrence, both signs and the entire tail remain in this normalized target.
Use the original real station time, the orthonormal $u,v$, and the circle

$$
q(\theta)=u\cos\theta+v\sin\theta,\qquad \rho_0=1/\sqrt2-1/2.
$$

Its six forward sectors have angular width $\pi/3$ and repeat the gate order $(1,910,462,1,910,462)$.
The original class $\mathcal A$ contains all Borel probability laws on continuous circle paths
invariant under every real time shift, with almost surely locally absolutely continuous,
globally nondecreasing real lifts $\Theta$ and finite samplewise travel on compact intervals.
Arbitrary latent dependence, dwelling, nonnegative speeds without a common bound and infinite expectations are allowed.
For fixed $H>0$, write $\|G\|_H=\sup_{0\le t\le H}|G(t)|$. The original problem remains

$$
V_H(\delta)=\inf_{\substack{\Pi\in\mathcal A\\\|C_\Pi-F\|_H\le\delta}}
\rho_0\mathbb E_\Pi[\Theta(H)-\Theta(0)],\qquad
C_\Pi(t)=\mathbb E_\Pi\langle Q(0),Q(t)\rangle.
$$

The Gaussian models below define comparison classes and particular construction subclasses.
A continuous centered Gaussian-sign correlation is
$C(t)=\mathbb E[\operatorname{sign}Z(0)\operatorname{sign}Z(t)]$,
where $Z$ is a real, jointly centered, unit-variance stationary Gaussian family with continuous covariance $R$.
Set $\operatorname{sign}(0)=1$. Continuous Gaussian sample paths are not required.
A model mixture averages these correlations over any probability space $(\mathcal M,P)$,
with jointly measurable model and time evaluations.
Models can have different covariances and arbitrary latent dimension.
The extended class allows a threshold $z_m\in[-\infty,\infty]$ fixed in advance for each model,
and uses $B_m(t)=\operatorname{sign}(Z_m(t)-z_m)$.
Conditional on the model, the threshold is fixed; it is neither selected from that Gaussian sample nor varied in time.
At infinite thresholds set $B_{+\infty}=-1$ and $B_{-\infty}=1$.
Stationary Gaussian means and positive variances reduce to this class by standardization.

## A spectral gap, explicit constants and main results {#sec-rh-gm-results}

The count $N_+(t)$ includes all actual nontrivial zeros with analytic multiplicity,
using the right-inclusive convention $0<\operatorname{Im}\rho\le t$.
The separation results here are conditional on the following four counts and that counting contract:

$$
N_+(14)=0,\qquad N_+(57/4)=1,\qquad N_+(42)=N_+(43)=7.
$$

The existing FLINT 3.6.0, 128-bit Arb execution and associated ABI record are fallible numerical evidence.
The reported `verified` guard conjoins exact input and roundtrip agreement, finite output,
unique `fmpz` extraction, equality with the expected `fmpz`, and containment.
The output predicates `is_exact`, `is_int` and `equal_si` were separately recorded as one;
they are not additional conjuncts of that guard.
These premises assert no new count execution, ABI audit or Lean verification.
In the absence of a public versioned numerical source that can be checked further here,
the four counts retain their explicit conditional evidence status.

The right-inclusive difference $N_+(v)-N_+(u)$ counts $(u,v]$.
Thus the least positive support point $b$ exists, $14<b\le57/4$, and
$p=\beta(\{b\})>0$, with $\mu(\{b\})=\mu(\{-b\})=p/2$.
Also $\mu((-b,b))=0$, and the positive support avoids $(42,43]$, so $42<3b\le171/4<43$.
Define positive constants

$$
r=\min\left\{\frac{3b-42}{8},\frac{43-3b}{8},\frac b8\right\},\qquad s=b/2,
$$

and put $j(y)=(1-y^2)_+^3$, $\chi(y)=1-10y^3+15y^4-6y^5$.
Use the three even tests

$$
\begin{aligned}
f(\omega)&=j((|\omega|-b)/r),\qquad \ell(\omega)=j(\omega/s),\\
d(\omega)&=\bigl||\omega|-3b\bigr|,\\
h(\omega)&=\begin{cases}
1,&d(\omega)\le3r,\\
\chi((d(\omega)-3r)/r),&3r<d(\omega)<4r,\\
0,&d(\omega)\ge4r.
\end{cases}
\end{aligned}
$$

They are nonnegative, bounded by one, and belong to $C_c^2(\mathbb R)$.
The positive support of $h$ lies in $[3b-4r,3b+4r]\subset(42,43)$, with symmetric negative support.
The two lobes of $f$ surround $\pm b$, are disjoint, and stay away from zero. Hence

$$
\mu(f)\ge p,\qquad \mu(h)=\mu(\ell)=0,\qquad \ell(0)=1.
$$

Other target atoms are allowed in the support of $f$, and $b=57/4$ is included.
The needed integral constants are

$$
\begin{aligned}
A_{f0}&=64r/35,& A_{f2}&=768/(25\sqrt5\,r),\\
A_{h0}&=14r,& A_{h2}&=15/r,\\
A_{00}&=32s/35,& A_{02}&=384/(25\sqrt5\,s),\\
B_f&=(A_{f0}+A_{f2})/\pi,& B_h&=(A_{h0}+A_{h2})/\pi,\\
B_0&=(A_{00}+A_{02})/\pi,& \tau_0(H)&=2A_{02}/(\pi H).
\end{aligned}
$$

Here $A_{g0}=\int|g|$ and $A_{g2}=\int|g''|$. Set

$$
\begin{aligned}
H_M&=\max\{1,8A_{f2}/(\pi p),384A_{h2}/(\pi p^3)\},\\
\epsilon&=\min\{p/(4B_f),p^3/(192B_h)\}>0,\\
H_T&=\max\{H_M,8192A_{02}/(\pi\epsilon^2)\},\\
\epsilon_T&=\min\{\epsilon/8,\epsilon^2/(4096B_0)\}>0.
\end{aligned}
$$

These are finite symbolic constants in the original frequency and time variables; no numerical evaluation is needed.
We prove the following results.
Every centered Gaussian-sign model mixture $\bar C$, with spectral probability $\bar\nu$, satisfies

$$
\bar\nu(h)\ge\bar\nu(f)^3/12.
$$

For $E=\|\bar C-F\|_H$ and every $H>0$,

$$
\left(p-B_fE-\frac{2A_{f2}}{\pi H}\right)_+^3
\le12\left(B_hE+\frac{2A_{h2}}{\pi H}\right).
$$

Consequently $E\ge\epsilon$ at every fixed $H\ge H_M$,
also for the closed convex hull in the finite-window uniform norm.
For any fixed-threshold model mixture and $H\ge H_M$,

$$
E+2\sqrt{B_0E+\tau_0(H)}\ge\epsilon;
$$

in particular $E\ge\epsilon_T$ for $H\ge H_T$.
We then transfer these correlation floors to width conditions for actual forward-grid laws
and give the exact finite convex-hull criterion.

## Test integrals and finite-window control {#sec-rh-gm-tests}

On $(-1,1)$,

$$
j'(y)=-6y(1-y^2)^2,\qquad j''(y)=-6(1-y^2)(1-5y^2).
$$

The functions $j,j',j''$ match zero at both endpoints.
Termwise polynomial integration gives $\int j=32/35$.
The two nonzero extrema of $j'$ occur at $\pm1/\sqrt5$, each of magnitude $96/(25\sqrt5)$.
Adding its variation from zero through the positive extremum, zero and the negative extremum back to zero gives
$\int|j''|=384/(25\sqrt5)$.
Scaling two lobes gives $A_{f0},A_{f2}$; one lobe at scale $s$ gives $A_{00},A_{02}$.
For the taper, $\chi'=-30y^2(1-y)^2$ has minimum $-15/8$,
$\chi''$ vanishes at both endpoints, and
$\int_0^1\chi=1/2$, $\int_0^1|\chi''|=15/4$.
Each $h$ lobe has a plateau of length $6r$ and two tapers of integral $r/2$ each,
so both lobes integrate to $14r$.
The four scale-$r$ tapers give $\int|h''|=15/r$.
These endpoint identities also prove $C^2$ matching and the asserted bounds on all three tests.

For any of these $g$, write $A_{g0}=\int|g|$, $A_{g2}=\int|g''|$ and
$B_g=(A_{g0}+A_{g2})/\pi$; for $g=\ell$ these are $A_{00},A_{02},B_0$.
Define its inverse transform by

$$
\psi_g(t)=\frac1{2\pi}\int_{\mathbb R}e^{-it\omega}g(\omega)\,d\omega.
$$

It is real and even. Compact support and $C^2$ matching permit two integrations by parts
without boundary terms, giving

$$
|\psi_g(t)|\le\frac{A_{g0}}{2\pi},\qquad
|\psi_g(t)|\le\frac{A_{g2}}{2\pi t^2}\quad(t\ne0).
$$

Integrating separately on $|t|\le1$ and $|t|>1$, and on $|t|>H$, yields

$$
\|\psi_g\|_1\le B_g,\qquad
\int_{|t|>H}|\psi_g(t)|\,dt\le\frac{A_{g2}}{\pi H}.
$$

Integrability gives Fourier inversion, $g(\omega)=\int\psi_g(t)e^{it\omega}\,dt$.
Pairings with finite spectral measures are justified by absolutely integrable Fubini.
Two normalized even correlations differ by at most two on the whole line.
If their error on $[-H,H]$ is $E$, then

$$
|\nu(g)-\mu(g)|\le B_gE+\frac{2A_{g2}}{\pi H}.
$$

The global error bound is used only in the explicit tail term.
No Fourier uniqueness from finite-time data is inferred here.

## Component spectral domination and the mass inequality preserved by mixing {#sec-rh-gm-mass}

First consider a centered unit-variance Gaussian pair of correlation $x$.
For $-1<x<1$, write it as $A$ and $xA+\sqrt{1-x^2}B$, with independent standard normals $A,B$.
Uniform polar angle gives disagreement probability $\arccos(x)/\pi$, hence sign correlation

$$
\phi(x)=\frac2\pi\arcsin x.
$$

At $x=1$ the signs agree almost surely, and at $x=-1$ they are opposite.
Thus the formula includes both singular endpoints.
It follows that $C=\phi(R)$; continuity of $R$ is equivalent to continuity of $C$,
since $R=\sin(\pi C/2)$.

To obtain the needed positivity, write
$A(x)=\arcsin x=\sum_{n\ge1,\ n\ {\rm odd}}a_nx^n$.
Integration of the binomial series and then $x\uparrow1$ give $a_n>0$ and $\sum a_n=\pi/2$.
Put $A^3=\sum b_nx^n$.
The operator $\mathcal D=(1-x^2)d^2/dx^2-xd/dx$ satisfies
$\mathcal D A=0$ and $\mathcal D(A^3)=6A$.
Comparison of coefficients on $|x|<1$ gives

$$
\begin{aligned}
(n+2)(n+1)a_{n+2}&=n^2a_n,\\
(n+2)(n+1)b_{n+2}&=n^2b_n+6a_n,\qquad b_1=0,\\
\frac{b_n}{a_n}&=6\sum_{\substack{1\le j<n\\j\ {\rm odd}}}\frac1{j^2}.
\end{aligned}
$$

The last identity follows by dividing by the first recurrence and summing successive differences.
The binary square wave has positive odd sine coefficients $4/(\pi j)$ and mean square one.
Parseval therefore gives $1=(8/\pi^2)\sum_{j\ge1,\ j\ {\rm odd}}j^{-2}$.
The ratio of the $n$th odd coefficient of $\phi^3$ to that of $\phi$ is consequently
$(24/\pi^2)\sum_{j<n,\ j\ {\rm odd}}j^{-2}<3$.
Thus $3\phi-\phi^3$ has nonnegative coefficients summing to two,
and its series converges absolutely and uniformly on $[-1,1]$.

Every positive integer entrywise power of a covariance Gram matrix is a Gram matrix of tensor powers.
It is therefore positive semidefinite.
Nonnegative coefficient sums and finite-matrix limits show that $3C-C^3$ is positive definite for each component.
For $B(t)=\operatorname{sign}Z(t)$, the finite Gram sums of its correlation $C$ are
$\mathbb E|\sum_j a_jB(t_j)|^2\ge0$, and $C(0)=1$.
Bochner's theorem represents continuous $C$ by a symmetric spectral probability $\nu$.
Bounded Fubini represents $C^3$ by the transform of $\nu*\nu*\nu$.
The positive spectral measure of $3C-C^3$ has mass two.
Uniqueness of the Fourier transform for finite signed measures on the whole line now gives the measure domination

$$
3\nu\ge\nu*\nu*\nu.
$$

We use this statement component by component.
Let $f_+,f_-$ denote the lobes of $f$ at $b,-b$.
Three arguments in the positive lobe have sum in $[3b-3r,3b+3r]$, where $h=1$;
the negative lobe has the corresponding property.
The two events are disjoint and each product is at most one, so pointwise

$$
h(x+y+z)\ge f_+(x)f_+(y)f_+(z)+f_-(x)f_-(y)f_-(z).
$$

For $m=\nu(f)$, symmetry gives $\nu(f_+)=\nu(f_-)=m/2$.
Nonnegative integration and spectral domination yield

$$
\nu^{*3}(h)\ge2(m/2)^3=m^3/4,\qquad \nu(h)\ge m^3/12.
$$

For any normalized measurable model mixture, $\bar C=\mathbb E_m C_m$ is continuous,
even and positive definite, with value one at zero. It therefore has its own spectral probability $\bar\nu$.
There is no need to select a measurable kernel of spectral measures:
the integrable inverse transform above writes $\nu_m(g)$ as $\int\psi_g(t)C_m(t)\,dt$.
Joint measurability and bounded Fubini make these pairings measurable and give
$\bar\nu(g)=\mathbb E_m\nu_m(g)$.
Jensen applied to $0\le m_m=\nu_m(f)\le1$ gives

$$
\bar\nu(h)\ge\frac{\mathbb E_m m_m^3}{12}
\ge\frac{(\mathbb E_m m_m)^3}{12}=\frac{\bar\nu(f)^3}{12}.
$$

One can also put $u=\mathbb E_m m_m$ and integrate
$m_m^3-u^3-3u^2(m_m-u)=(m_m-u)^2(m_m+2u)\ge0$.
This localized mass inequality is what survives mixing.
The proof makes no positive-definiteness assertion about the nonlinear expression $3\bar C-\bar C^3$.

## Finite-window floors and fixed thresholds {#sec-rh-gm-floors}

Put $u=B_fE+2A_{f2}/(\pi H)$ and $v=B_hE+2A_{h2}/(\pi H)$.
The test estimate gives $\bar\nu(f)\ge(p-u)_+$ and $\bar\nu(h)\le v$.
Substitution in the mass inequality gives $(p-u)_+^3\le12v$.
At $H\ge H_M$ the two tail terms are at most $p/4$ and $p^3/192$.
If $E<\epsilon$, then $u<p/2$ and $v<p^3/96$.
The left side is strictly greater than $p^3/8$ and the right side strictly less, a contradiction.
Thus $E\ge\epsilon$.
The inequality is closed under uniform limits on $[0,H]$, so it also separates the closed convex hull
of continuous centered sign correlations.
The endpoint $H=H_M$ is included; attainment of $E=\epsilon$ is not determined.

For one fixed-threshold model, put $m=\mathbb E B_z(t)$.
The function $C_z-m^2$ is the covariance of the centered signs and is positive definite.
Continuity follows directly: in $(A,xA+\sqrt{1-x^2}B)$ let $x\to x_0\in[-1,1]$.
The coordinates converge almost surely, and finite-threshold boundary events have probability zero,
so bounded convergence applies, including $x_0=\pm1$.
Infinite thresholds give constant correlations separately.
Bounded convergence also gives continuity after model averaging.
Bochner thus puts at least $m^2\delta_0$ in the component spectral probability.
The same decomposition survives mixing, and

$$
v_0=\mathbb E_m m_m^2\le\bar\nu(\ell)
\le B_0E+\tau_0(H).
$$

The first inequality uses $\ell\ge0$, $\ell(0)=1$; the last uses $\mu(\ell)=0$.
Additional zero-frequency mass is allowed. Neither ergodicity nor equality of the atom with $m^2$ is needed.

Couple $B_z$ and $B_0$ on the same Gaussian family.
The standard normal mass between zero and $z$ is $|m|/2$, so
$\mathbb P(B_z(t)\ne B_0(t))=|m|/2$ and $\mathbb E|B_z(t)-B_0(t)|=|m|$.
These identities hold for infinite thresholds too.
Expanding the difference of two products gives $|C_z(t)-C_0(t)|\le2|m|$ for every real $t$.
Average and apply Cauchy-Schwarz to bound the difference between the threshold mixture
and its zero-threshold mixture by $2\sqrt{v_0}$.
The latter obeys the centered floor, giving

$$
\epsilon\le E+2\sqrt{B_0E+\tau_0(H)}\qquad(H\ge H_M).
$$

For $H\ge H_T$, $\tau_0(H)\le\epsilon^2/4096$.
If $E<\epsilon_T$, then $E<\epsilon/8$ and $B_0E<\epsilon^2/4096$.
The displayed right side is then less than $\epsilon/8+\epsilon/16<\epsilon$, a contradiction.
Nonzero stationary Gaussian means and positive variances standardize to fixed thresholds.
Zero-variance signs are constant and already included.
No nonzero-threshold arcsine formula was used.

## From Gaussian labels to actual continuous forward laws {#sec-rh-gm-paths}

Now let each model specify a real unit-variance positive semidefinite covariance sequence
$(r_k)_{k\in\mathbb Z}$, a fixed threshold $z$, a positive finite width $a$, and $0<\eta<1$,
with measurable parameters.
Positive semidefiniteness gives consistent finite Gaussian distributions;
countable-product extension gives their probability $\Gamma_r$ on $\mathbb R^{\mathbb Z}$.
Dependence of covariance only on index differences makes this law strictly stationary under two-sided integer shifts.
Finite Gaussian distributions depend weakly continuously on the finite covariance, including singular matrices:
apply the continuous positive semidefinite square root to a standard Gaussian vector.
Cylinder events generate the countable-product Borel structure;
a monotone-class argument makes $r\mapsto\Gamma_r$ a measurable probability kernel.
Thresholding is Borel, and finite-threshold equality events remain a null set across the countably many coordinates.
Put $B_n=\operatorname{sign}(Z_n-z)$ and independently take $V$ uniform on $[0,1)$.
The mixture measure

$$
P(dm)\,\Gamma_{r_m}(dZ)\,dV
$$

is nonnegative and has total mass one.
Set $U=aV$, $b_n=U+na$, and define the comparator by $S(t)=B_nu$ on $[b_n,b_{n+1})$.
This step path is used for calculation; the actual law uses the following positive-duration interpolation.
Write $c_k=\mathbb E B_0B_k$, with $c_0=1$.
If $x/a=k+v$, $0\le v<1$, uniform origin makes the two observation indices differ by $k$ or $k+1$
with probabilities $1-v$ and $v$. Hence

$$
T_a(x)=\mathbb E\langle S(0),S(x)\rangle=(1-v)c_k+vc_{k+1}.
$$

This holds for all fixed thresholds.
Writing $S(t)=Y(t)u$, the scalar sign process $Y$ has conditional mean $\mathbb E B_0$;
its even correlation is continuous, positive definite and normalized at zero.

This instantiates the [general forward-grid construction](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-grid-laws)
for binary labels.
Put $A_n=\pi\mathbf1_{\{B_{n-1}\ne B_n\}}$,
choose $\theta_0\in\{0,\pi\}$ with $q(\theta_0)=B_{-1}u$, and define

$$
J_n=\begin{cases}
\sum_{j=0}^{n-1}A_j,&n>0,\\
0,&n=0,\\
-\sum_{j=n}^{-1}A_j,&n<0.
\end{cases}
$$

For $b_n\le t\le b_{n+1}$, take

$$
\Theta(t)=\theta_0+J_n+A_n\min\{(t-b_n)/(\eta a),1\},\qquad Q(t)=q(\Theta(t)).
$$

The identity $J_{n+1}=J_n+A_n$ matches every endpoint,
and the direction after a transition is exactly $B_nu$.
The lift is anchored consistently in both directions, globally continuous and nondecreasing.
Each compact interval meets finitely many cells, so the sample lift is piecewise linear,
locally absolutely continuous and has finite travel there.
Each sample has speed at most $\pi/(\eta a)$; speeds over different models can be unbounded.
A flip advances by a half-circle through three consecutive original sectors.
Later flips continue the same six-sector forward cycle.
When there is no flip, $A_n=0$ and the path dwells.

Floor and remainder maps, finite angle sums and the evaluation formula are Borel.
Rational-time evaluations generate the compact-open Borel structure of $C(\mathbb R,q(\mathbb R))$,
so the pushforward is a Borel path probability.
For any real shift $h$, write $U-h=U'+ka$ with $0\le U'<a$.
The new residue $U'$ is uniform.
Conditional on it, the labels undergo a deterministic integer reindexing;
independence and strict integer stationarity preserve their distribution.
The interpolation commutes with this transformation.
The lift anchor can change by full turns, which leave $Q$ unchanged.
Thus each whole path law is stationary under every real shift, as is its parameter mixture,
and the actual law belongs to $\mathcal A$.

At a deterministic time, $Q$ can differ from $S$ only in the first fraction $\eta$ of its cell.
Unit norms give $\mathbb E\|Q(t)-S(t)\|\le2\eta$.
Expanding the two factors of an inner product bounds correlation discrepancy by $4\eta$ at every real lag,
and after mixing gives

$$
s_{\rm comp}\le4\mathbb E_m\eta_m.
$$

Write $c_1=\mathbb E B_0B_1$.
The flip probability at a boundary is $(1-c_1)/2$, regardless of the threshold mean.
Uniform origin places a deterministic time in a transition window with probability $\eta$,
where its conditional angular speed is $A_n/(\eta a)$.
The mean angular rate is therefore $\pi(1-c_1)/(2a)$.
Tonelli applied to nonnegative speed, first over time and then over models, gives the direct actual length

$$
L_H(\Pi)=\frac{\pi H\rho_0}{2}\,
\mathbb E_m\left[\frac{1-c_{1,m}}{a_m}\right].
$$

The identity allows infinite values.
The expectation is finite exactly when the displayed nonnegative rate integral is finite.
Finite samplewise travel and finite mean are distinct conditions, and no span-endpoint correction is needed.
This counts all lifted travel directly, without replacing it by a spectral first moment.

## Continuous Gaussian comparison and adjacent sign loss {#sec-rh-gm-comparison}

For one centered Gaussian sequence, first linearly interpolate $r_k$ at the original mesh $ka$
and extend evenly to obtain $R_a$.
This continuous function is positive definite on $\mathbb R$.
Indeed, quotient the countable positive semidefinite bilinear form by its null space and complete it
to obtain unit Gram vectors $v_n$ with $\langle v_i,v_j\rangle=r_{j-i}$.
For independent uniform $U\in[0,a)$, the phase-averaged Gram kernel of the auxiliary step vectors
$v_{\lfloor(t-U)/a\rfloor}$ is exactly $R_a(t-s)$:
if $(t-s)/a=k+v$, the index gap is $k$ or $k+1$ with probabilities $1-v$ and $v$.
Each finite Gram sum is an expected squared norm, hence nonnegative, and $R_a(0)=1$.
Consistent finite Gaussian distributions give a stationary Gaussian family
whose sign correlation is $\widetilde C_a=\phi(R_a)$.
Only continuous covariance is required; this auxiliary family is not offered as a continuous forward path.

If $x/a=k+v$, $0\le v<1$, the step-comparator correlation is

$$
T_a(x)=(1-v)c_k+vc_{k+1},\qquad c_k=\phi(r_k).
$$

Monotonicity of $\phi$ places both $T_a(x)$ and $\widetilde C_a(x)$ between $c_k,c_{k+1}$.
Integer stationarity and binary values give

$$
|c_{k+1}-c_k|\le\mathbb E|B_{k+1}-B_k|=1-c_1,
\qquad \sup_{\mathbb R}|\widetilde C_a-T_a|\le1-c_1.
$$

The formulas depend measurably on covariance coordinates and width.
Model averaging and bounded convergence give a continuous centered sign comparison $\widetilde C$
within $\Delta=\mathbb E_m(1-c_{1,m})$ of the mixture comparator $T$ on the whole line.
For $H\ge H_M$ and $E=\|T-F\|_H$, it follows that $\epsilon\le E+\Delta$.
If there is one common width $a\le H$, then
$\Delta=1-T(a)\le1-F(a)+E$, giving the sharper necessary condition

$$
\epsilon\le2E+1-F(a).
$$

Covariance was interpolated within each model before taking signs.
No nonlinear positivity inference was made for an averaged correlation.

## A necessary coarse population for varying widths {#sec-rh-gm-widths}

For any stationary binary step comparator, put
$l_a(t)=1-T_a(t)=2\mathbb P(S(0)\ne S(t))\ge0$.
The mismatch triangle inequality through time $t+a$, together with stationarity, gives
$l_a(a)\le l_a(t)+l_a(t+a)$.
If $a\le z$, integrate over $0\le t\le z$.
Both integration intervals lie in $[0,2z]$, so

$$
z(1-c_1)\le2\int_0^{2z}l_a(t)\,dt.
$$

Average over models with $a\le z$ and use nonnegativity to enlarge the integral to all models.
For the others use $1-c_1\le2$. For every $0<z\le H/2$ this gives

$$
\begin{aligned}
\Delta&\le\frac2z\int_0^{2z}(1-T(t))\,dt+2P(a>z)\\
&\le4(E+L_F(2z))+2P(a>z),\\
L_F(t)&=\max_{0\le x\le t}(1-F(x)).
\end{aligned}
$$

Thus centered models at $H\ge H_M$ satisfy

$$
5E+4L_F(2z)+2P(a>z)\ge\epsilon.
$$

The boundary $a=z$ belongs to the fine portion; the remaining probability is exactly $P(a>z)$.
For fixed thresholds, the scalar step-sign process $Y$ still has conditional mean $m$;
its correlation is continuous, positive definite and normalized.
The centered covariance puts at least $m^2\delta_0$ in its spectrum.
Test the whole step mixture with $\ell$, then replace the thresholds by zero
on the same Gaussian labels, widths and origins. This gives

$$
v_0=\mathbb E_m m_m^2\le B_0E+\tau_0(H),\qquad
E_0\le E+2\sqrt{B_0E+\tau_0(H)}.
$$

The width distribution is unchanged.
Apply the centered inequality to error $E_0$ to obtain

$$
5E+10\sqrt{B_0E+\tau_0(H)}+4L_F(2z)+2P(a>z)\ge\epsilon.
$$

If an actual path has target error $e$ and comparator discrepancy at most $s_{\rm comp}$,
then $E\le e+s_{\rm comp}$.
Every term involving $E$ is nondecreasing, so both necessary inequalities remain valid
with $E$ replaced by $e+s_{\rm comp}$.
The positive-duration construction in particular gives $s_{\rm comp}\le4\mathbb E_m\eta_m$.

Now fix $H\ge H_T$, then fix $0<z\le H/2$ such that $4L_F(2z)\le\epsilon/4$.
Continuity and $F(0)=1$ ensure that such a $z$ exists.
Along any family with $e,s_{\rm comp}\to0$, we have $E\to0$ and
$10\sqrt{\tau_0(H)}\le5\epsilon/32$.
Rearranging the necessary inequality and taking lower limits yields

$$
\liminf P(a>z)\ge\frac{\epsilon-\epsilon/4-5\epsilon/32}{2}
=\frac{19\epsilon}{64}.
$$

For centered models at $H\ge H_M$, the square-root term is absent,
and the same choice gives the stronger bound $3\epsilon/8$.
Thus widths cannot tend to zero in model probability while both errors vanish.
This is a necessary coarse-population condition.
It does not decide whether arbitrary varying-width mixtures retaining that population can succeed.

Common-width families are excluded completely under the same vanishing-error requirement,
because the cusp forces their widths to zero.
If $E_j\to0$ but a subsequence has $a_j\ge a_*>0$, then on $[0,a_*]$,

$$
1-T_j(x)=\frac{x}{a_j}(1-\bar c_{1,j})\le\frac{2x}{a_*}.
$$

The existing cusp gives $(1-F(x))/x\to\infty$.
Choose one fixed $0<x\le\min(H,a_*)$ for which this ratio exceeds $2/a_*+1$.
Then $T_j(x)-F(x)>x$ along the subsequence, contradicting $E_j\to0$.
Hence $a_j\to0$, contradicting the necessary coarse population.
This excludes common-width approximating families for centered models at $H\ge H_M$
and arbitrary fixed thresholds at $H\ge H_T$, always with both target and comparator errors vanishing.
The conclusion is independent of the cost paid.

## The exact finite Toeplitz convex-hull correspondence {#sec-rh-gm-toeplitz}

Fix an integer $N\ge1$ and $a=H/N$. Define

$$
\begin{aligned}
\mathcal T_N&=\{(r_1,\ldots,r_N):r_0=1,\ [r_{|i-j|}]_{i,j=0}^N\succeq0\},\\
\mathcal G_N&=\operatorname{conv}\{(\phi(r_1),\ldots,\phi(r_N)):r\in\mathcal T_N\}.
\end{aligned}
$$

The real vector $(F(a),\ldots,F(Na))$ belongs to $\mathcal G_N$ exactly when those lags
can be matched by a probability mixture of centered zero-threshold stationary Gaussian-sign sequences.
At most $N+1$ models suffice. This criterion concerns zero thresholds.

Every two-by-two principal minor gives $|r_k|\le1$,
so $\mathcal T_N$ is closed and bounded, hence compact.
Its coordinatewise arcsine image is compact too.
Caratheodory's theorem in $\mathbb R^N$ represents each point of the convex hull using at most $N+1$ image points.
The convex hull is therefore a continuous image of the product of $N+1$ copies of that compact image
and their probability simplex, so it is compact.
Any probability barycenter also belongs to this convex hull:
otherwise a separating linear functional would strictly exceed its supremum over the image,
contradicting integration.
The component arcsine formula immediately proves necessity.

For sufficiency, choose a finite convex combination.
Factor each positive semidefinite Toeplitz matrix as Gram vectors $v_0,\ldots,v_N$
in their finite-dimensional span.
The Toeplitz identities make

$$
\sum_{j=0}^{N-1}t_jv_j\longmapsto\sum_{j=0}^{N-1}t_jv_{j+1}
$$

preserve inner products.
A zero-norm vector maps to a zero-norm vector, so the map is well-defined even for singular matrices.
Its domain and image have equal dimension, as do their orthogonal complements in the full span.
Choose any isometry between these complements to extend the map to an orthogonal operator $O$ on the span.
Then $O^kv_0=v_k$ for $0\le k\le N$.
For a standard Gaussian vector $G$ in this finite-dimensional space, define the two-sided sequence

$$
Z_n=\langle G,O^nv_0\rangle\qquad(n\in\mathbb Z).
$$

Orthogonal invariance of $G$ makes all finite joint distributions invariant under integer shifts.
The variance is one and the required finite covariances are exactly $r_k$.
The arcsine formula gives the required sign correlations;
the finite probability mixture then matches all specified lags.
This covers $N=1$, singular matrices and arcsine endpoints,
without assuming an unproved stationary extension.

Use the actual construction for this finite mixture with common positive width $a$ and any $0<\eta<1$.
The comparator agrees with the complete $F$ at every mesh point and interpolates linearly between them.
Define the global modulus of the complete spectrum by

$$
\omega_F(a)=\sup_{\substack{t\in\mathbb R\\|h|\le a}}|F(t+h)-F(t)|.
$$

The interpolated value differs from the current $F(t)$ by a convex average of differences
at distances at most $a$. Thus on the same whole window,

$$
\|C_\Pi-F\|_H\le\omega_F(a)+4\eta,\qquad
L_H(\Pi)=\frac{\pi H\rho_0}{2a}(1-F(a)).
$$

The cost uses $\mathbb E_m c_{1,m}=F(a)$, rather than a component spectral first moment.
Finite positive $a,\eta$ give finite expectation for every such law.
No zero-duration step path is admitted as an actual law.

## Complete-spectrum modulus, conditional cost and fine-mesh failure {#sec-rh-gm-mesh}

The absolutely summable cosine series of the complete probability makes $F$ uniformly continuous on the whole line.
More quantitatively, put

$$
m_\beta(T)=\int_{(0,T]}\gamma\,d\beta(\gamma),\qquad
r_\beta(T)=\beta((T,\infty)).
$$

The bound $|\cos(\gamma(t+h))-\cos(\gamma t)|\le\min(2,\gamma a)$,
with all masses nonnegative and summable, gives

$$
\omega_F(a)\le a\,m_\beta(1/a)+2r_\beta(1/a).
$$

Use the [complete-spectrum partial summation for constant-speed cost](appendix-a-native-rh-global-observables.md#least-expected-length-in-the-constant-speed-circle-class),
whose count input is precisely

$$
N_+(T)=B(T)+O(\log^2T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right).
$$

We give the required derivation to track endpoints and normalization.
For every positive occurrence use $w(t)=2/(t^2+1/4)$ and $g(t)=2t/(t^2+1/4)$.
Evaluate $\int w\,dN_+$ on $(T,\infty)$ and $\int g\,dN_+$ from a fixed positive lower endpoint to $T$.
Stieltjes integration by parts retains an atom at $T$ in the moment and excludes it from the tail.
Since $w(t)N_+(t)\to0$ and $|w'(t)|=O(t^{-3})$, the tail is $O(\log T/T)$.
For the moment, $g(t)=2/t+O(t^{-3})$ and $B'(t)=\log(t/(2\pi))/(2\pi)$
give main term $\log^2T/(2\pi)+O(\log T)$ after integration.
The cumulative remainder contributes a bounded moment term:
$g(T)O(\log^2T)=O(\log^2T/T)$ and $\int^\infty|g'|\log^2t\,dt<\infty$.
Its tail contribution is $O(\log^2T/T^2)$.
Divide by the original $M$ to obtain

$$
m_\beta(T)=\frac{\log^2T}{2\pi M}+O(\log T),\qquad
r_\beta(T)=O(\log T/T),\qquad
\omega_F(a)=O(a\log^2(1/a))\longrightarrow0.
$$

Now fix $H\ge H_M$.
If the actual target vector belonged to $\mathcal G_N$,
the centered comparison above would also give a continuous Gaussian-sign mixture
with error at most $\omega_F(a)+1-F(a)\le2\omega_F(a)$.
The finite-window floor would force $2\omega_F(H/N)\ge\epsilon$.
The right side is fixed and positive, whereas the left tends to zero.
Thus the convex-hull condition fails for every sufficiently large integer $N$.
This already allows arbitrary probability mixtures of different Gaussian models;
it is more than a test of one sine matrix.
No numerical eigenvalue or optimization is used.

The cost conversion when the condition holds still has a precise statement.
Put $D=\log(1/\delta)$ and take

$$
N_\delta=\left\lceil\frac{HD^3}{\delta}\right\rceil,\qquad
a_\delta=H/N_\delta,\qquad \eta_\delta=\delta/16.
$$

For fixed $H>0$ and sufficiently small positive $\delta$, these parameters are positive and $\eta_\delta<1$.
Moreover $a_\delta\le\delta/D^3$ and
$\log(1/a_\delta)=D+3\log D+O_H(\delta/D^3)$.
The modulus is consequently $O(\delta/D)<\delta/4$, and the interpolation error is $\delta/4$.
If this mesh vector belongs to $\mathcal G_{N_\delta}$,
the actual law has error less than $\delta/2$ on the same whole window.
The cusp input is `cusp_remainder_bound` in the fixed revision of
[`ActualKernelCusp.lean`](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean):

$$
1-F(a)=\frac{a}{2M}\log(1/a)-\frac{c_0a}{M}+O(a^2),\qquad
c_0=(\gamma_E-1+\log(2\pi))/2.
$$

The direct length formula therefore gives the conditional conclusion

$$
L_H(\Pi_\delta)=\frac{\pi H\rho_0}{4M}D+O_H(\log D).
$$

At every fixed $H\ge H_M$, its decisive convex-hull premise has been proved false for sufficiently small $\delta$.
Thus it supplies neither a new all-horizon logarithmic upper family nor a sharp value coefficient.
Membership at intermediate horizons remains to be determined separately.

## Limits of Gaussian grids and logarithmic order in the full class {#sec-rh-gm-boundaries}

Each error floor holds for every fixed $H$ above its stated threshold; $H$ does not vary with tolerance.
No optimality, equality attainment or minimizing law is asserted for these floors.
Fixed infinite thresholds, constant signs, zero flips, singular Gaussian covariances and infinite model mixtures are included.
Every actual sample keeps positive finite width and positive duration.
Extended expectations are handled by nonnegative integration, with no subtraction of infinities.
Varying-width mixtures retaining a coarse population, non-Gaussian dependence and readouts,
sample-selected or time-varying thresholds, and mechanisms with nonvanishing comparator modification remain unclassified.
The auxiliary continuous Gaussian correlation supplies no actual forward path;
actual admissibility and direct length were established by the separate path construction.

[Full-class periodization, the same-positive-tolerance four infima and attained duality](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-periodic)
continue to apply at arbitrary fixed horizons.
The [sharp local value](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-sharp) still holds only
for each fixed $0<H\le H_{\rm grid}$:
$V_H(\delta)=H\rho_0\log(1/\delta)/(2M\kappa_{\rm circ})+o_H(\log(1/\delta))$,
where $\kappa_{\rm circ}=(1-\cos\alpha)/\alpha$,
$\tan(\alpha/2)=\alpha$ and $\pi/2<\alpha<\pi$.
Its full endpoint atoms, finite signed algebraic identity, nonnegative residual probability after logarithmic tapering,
and positive-duration construction retain their original meanings.
The scalar limits first send tolerance to zero at fixed finite block length and positive reserve,
then send reserve to zero and block length to infinity.
A bounded remainder for each fixed constructed family still does not give a bounded value remainder.
The constant-speed benchmark, exact zero-tolerance feasibility with infinite expectation,
and constant-path zero-cost threshold remain in their respective proofs.

For every fixed $H>0$ the [full-class construction](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
and lower bound give $V_H(\delta)=\Theta_H(\log(1/\delta))$.
The construction fixes $s>0$ first. At sufficiently small tolerances the widths in $[s/2,s]$ still carry mass $s/(4M)>0$,
alongside residual rotations. This decides no Gaussian mixture membership question.
The sharp general-horizon coefficient, nontrivial positive-tolerance minimizers and uniqueness, a bounded value remainder or second term,
and the inner dual atom extremum remain unresolved.
The mechanism obstruction here does not turn these open questions into impossibility statements.
Circle-path correlation and cost results also give no deduction of native controls, full Law III or physical unification.
