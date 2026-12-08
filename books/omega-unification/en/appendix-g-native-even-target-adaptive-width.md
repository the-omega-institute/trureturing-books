# Sharp adaptive recovery for an even number of targets {#ou-native-even-target-adaptive-width}

For any fixed even number of distinct coalescing zeta targets, we determine the sharp recovery error at every noise radius using at most $k$ deterministic adaptive paired-width queries. One adaptive width improves the square-root error to a cube-root order before either the linear noise term or saturation takes over. The proof uses a weighted target evaluation to synchronize all residual signs and two causal constructions for the matching lower bound.

## Model and recovery law

Use the radius-$d$ model in [Recovery from two calibrated planes](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes). Let $\mu$ count the actual nontrivial zeta zeros at squared ordinates $x=\gamma_o^2$, counting both signs with analytic multiplicity and aggregating mass at each squared location. Fix an even $k\ge2$ and scale bounds $0<c<C<\infty$. Take distinct target atoms $x_i\in[cX,CX]$ with $y_i=x_i/X\to1$. Fix a compact positive band $K=[r_-,r_+]$ with $1\in\operatorname{int}K$. Physical squared widths are $rX$ for $r\in K$.

The [opening definitions of Planar testing in a fixed width band](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-band-quotient) and its two-plane section specify the following known functions and normalization.

$$
\begin{aligned}
u_x&=\frac{\sqrt x}{x+1/4},&
S(z)&=\int\frac{d\mu(x)}{x+z},&
S_2(z)&=\int\frac{u_x^2\,d\mu(x)}{x+z},&v(z)&=S_2(z)/S(z),\\
D_i&=u_{x_i}\prod_{j\ne i}|x_j-x_i|,&D_{\min}&=\min_iD_i,&
B=B_X&=\frac{dD_{\min}}{X^kS(X)},\\
F_X(r)&=\frac{S(rX)}{S(X)}\prod_i(r+y_i),&
H_X(r)&=(1-v(rX))F_X(r),&
M_X(r)&=(1+v(rX))F_X(r).
\end{aligned}
$$

The legal signed offsets satisfy $|d_i|\le d$ with $0<d\le\min_i\mu(\{x_i\})$. They correspond bijectively to real polynomials $p\in\mathcal P_{k-1}$ of degree at most $k-1$ by the signed residue formula. Put $q=2Bp$ and retain its sign factor explicitly.

$$
\begin{aligned}
\sigma_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right),&
w_i&=D_{\min}/D_i,&\rho_i&=\sigma_iw_i,\\
\mathcal L(q)&=\max_iw_i|q(-y_i)|,&
d_i&=\frac d{2B}\rho_iq(-y_i),&
\mathcal L(q)&\le2B.
\end{aligned}
$$

Here $0<w_i\le1$ and $\max_iw_i=1$. No comparison between different weights is assumed. Let $u_*$ be a weighted center in the target interval and choose $y_*$ to be the first indexed target of weight one.

$$
\Delta=\min_{u\in\mathbb R}\max_iw_i|y_i-u|
=\max_iw_i|y_i-u_*|>0.
$$

The minimum exists because the objective is continuous and coercive. Projecting a center to the closed target interval cannot increase it. Choose the smallest minimizing center there to fix the choice.

Two known planes in common coordinates have projectors $P_1,P_2$ and normal-line angle $0<\theta\le\pi/2$. The unknown real pair $(n,m)$ is orthonormal in $\mathbb R^3$ and fixed across both planes and all widths. Each paired query returns both conditional planar means, each with deterministic Euclidean error at most $\xi$.

$$
Y(r)=H_X(r)n+q(r)m,\qquad
\mu_\ell(r)=\frac{P_\ell Y(r)}{M_X(r)},\qquad
s=s_\theta=\sqrt{1-\cos\theta}>0,\qquad E=\xi/s.
$$

Let $\mathfrak R_X^{\mathrm{ad}}$ be the infimum, over deterministic strategies using at most $k$ paired queries and their estimators, of the worst-case loss $\min_{\varepsilon=\pm1}\max_i|\widehat d_i-\varepsilon d_i|$. Widths and stopping may depend on previous replies. The worst case ranges over legal offsets, shared orthonormal frames and allowed errors.

**Sharp recovery law.** For sufficiently large $X$,

$$
\mathfrak R_X^{\mathrm{ad}}\asymp
d\min\left\{1,\max\left\{\frac EB,
\min\left(\frac{\sqrt{\Delta E}}B,
\left(\frac{\Delta^2E}{B^2}\right)^{1/3}\right)\right\}\right\}
\qquad(E\ge0).
$$

The constants depend only on fixed $k,K,c,C$ and the zeta input. They are uniform in the positive plane angle, legal radius $d$, noise radius and coalescing gap ratios. At every finite scale the targets remain distinct and $B,\Delta>0$. Recovery is exact at $E=0$.

The transition and saturation radii are

$$
E_-=\Delta B^2,\qquad
E_{\mathrm{cap}}=\min(B,B^2/\Delta^2),\qquad
E_{\mathrm{lin}}=\Delta\sqrt B.
$$

For $0<E\le E_-$ the order is $d\sqrt{\Delta E}/B$. For $E_-\le E\le E_{\mathrm{cap}}$ it is $d\max\{E/B,(\Delta^2E/B^2)^{1/3}\}$. For $E\ge E_{\mathrm{cap}}$ it is $d$. These are inclusive boundaries and the adjacent formulas agree in order there. The linear and cubic terms meet at $E_{\mathrm{lin}}$. This occurs strictly before the cap exactly when $\Delta<\sqrt B$, at the cap when $\Delta=\sqrt B$, and beyond the cap when $\Delta>\sqrt B$.

This is a written proof. Its public analytic inputs are the [real-axis resolvent asymptotic](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale) and the [coalescing-target parity argument](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity). The book's frozen classical RH [@thm-ou-ch03-imported-rh] identifies the complete zero spectrum with real critical-line ordinates.

## Interpolation and finite-scale bounds

We record precisely the consequences of the public parity argument used below. For every distinct $k$-tuple $R\subset K$, let $I_R$ interpolate into $\mathcal P_{k-1}$ and put

$$
h_R=I_RH_X,\qquad W_R=\mathcal L(h_R),\qquad
c_0\Delta\le W_R\le C_0.
$$

The coefficients and derivatives of $h_R$ are uniformly bounded on a fixed interval containing $K$ and the negative targets, including as positive widths coalesce. The cited proof obtains this from $H_X\to(1+r)^k/\sqrt r$ in $C^{k-1}(K)$ and Newton divided differences. It also proves the lower bound $W_R\gtrsim\Delta$ without any separation assumption on $R$.

Fix $k-1$ nodes $a_1,\ldots,a_{k-1}$ from a separated reciprocal limiting design. Let the remaining node $b$ vary on a fixed closed interval $J$ about its reciprocal-design value. The interval lies inside $K$ and remains separated from the fixed nodes. At the limiting zero, the derivative in $b$ of the limiting interpolant evaluated at $-1$ is strictly negative. Uniform coefficient convergence therefore gives opposite endpoint signs of fixed size for both of the following functions, for large $X$.

$$
b\longmapsto h_{R(b)}(-y_*),\qquad
b\longmapsto h_{R(b)}(-u_*),\qquad
R(b)=(a_1,\ldots,a_{k-1},b).
$$

Their ranges contain a fixed interval $[-\epsilon_0,\epsilon_0]$. Thus either evaluation can be set to zero, and the first can be set to any prescribed value in that interval. Whenever tuning has several solutions, choose the smallest $b\in J$. The solution set is nonempty and compact. This rule is deterministic.

Tuning at $-u_*$ gives $W_R\lesssim\Delta$ by the derivative bound. The positive-resolvent legality comparison in the two-plane section, applied to $p=h_R/W_R$, gives $B/W_R\lesssim X^{-1/2}$. Consequently

$$
\frac B\Delta\lesssim X^{-1/2}=o(1),\qquad
\Delta\to0,\qquad B\to0.
$$

In particular $E_-<E_{\mathrm{cap}}$ for large $X$. The weight-one target also gives the useful distance and evaluation bounds

$$
\begin{aligned}
w_i|y_i-y_*|
&\le w_i|y_i-u_*|+w_i|u_*-y_*|\le2\Delta,\\
\mathcal L(h)&\le |h(-y_*)|+2\Delta\|h'\|_{\infty,[-C,-c]}.
\end{aligned}
$$

The second bound holds for every polynomial $h$. A polynomial vanishing at $-y_*$ with derivative $O(a)$ therefore has weighted norm $O(a\Delta)$.

The known $H_X,M_X$ have uniform positive lower and upper bounds on $K$. Every legal fit also has uniformly bounded normalized means. For the signed resolvent ratio $t$, the polynomial identity and positivity of the resolvent weights give

$$
\begin{aligned}
t(z)&=\frac1{S(z)}\sum_i\frac{u_{x_i}d_i}{x_i+z},\qquad
Bp(r)=F_X(r)t(rX),\\
\frac{|q(r)|}{H_X(r)}&=\frac{2|t(rX)|}{1-v(rX)}
\lesssim X^{-1/2}\qquad(r\in K).
\end{aligned}
$$

This bound uses $|t|\le\max_i u_{x_i}$ and remains uniform when some $w_i$ tend to zero. The two-projector map in the public two-plane proof has smallest singular value $s$, so its left inverse reconstructs $Y$ with error $O(E)$. Dividing by $H_X$ preserves this order.

## Upper bound with one adaptive width

For $0<E\le E_-$ use the separated design tuned at $-u_*$ and its public fixed-design square-root estimate. At $E=0$ its exact Gram reconstruction recovers the polynomial and offsets up to one common sign, including the zero polynomial. For $E\ge E_{\mathrm{cap}}$ the zero estimator has error at most $d$.

It remains to treat the closed middle interval. Put

$$
T=L(BE/\Delta)^{1/3},\qquad
E_-\le E\le E_{\mathrm{cap}},\qquad
T\ge L\max(B,\sqrt E).
$$

The last inequality follows respectively from $E\ge\Delta B^2$ and $E\le B^2/\Delta^2$. Here $L$ is a sufficiently large fixed constant, chosen below.

Query $a_1$ first and reconstruct its normalized full vector. Every compatible legal fit has $Z_1=n+cm$, where $c=q(a_1)/H_X(a_1)$. From the noisy reconstruction form

$$
A=\sqrt{\max(0,\|\widetilde Z_1\|^2-1)},\qquad
|c^2-A^2|\le C E.
$$

Orthonormality gives $\|Z_1\|^2=1+c^2$. The uniform boundedness above and $E\le B=o(1)$ justify the displayed squared-norm error for every compatible fit. Query the other fixed nodes, then tune $b$ by the rule below. This uses exactly $k$ paired queries, with only the last width adaptive.

For the resulting separated tuple $R=(r_1,\ldots,r_k)$, with $r_j=a_j$ for $j<k$ and $r_k=b$, define cardinal polynomials $\ell_j$ and residual coefficients $t_j$ by

$$
\begin{aligned}
\ell_j(r_i)&=H_X(r_j)\mathbf1_{i=j},\qquad 2\le j\le k,\\
Z_j&=n+(c+t_j)m,\qquad
q=ch_R+\sum_{j=2}^k t_j\ell_j.
\end{aligned}
$$

Separation bounds the coefficients, derivatives and weighted norms of all $\ell_j$ uniformly over $b\in J$. Subtracting the first normalized readout from each other one shows that any two compatible fits satisfy

$$
\max_{2\le j\le k}\|t_jm-t'_jm'\|\le C E.
$$

There is one sign $\varepsilon$ such that all scalar discrepancies $|t_j-\varepsilon t'_j|$ are at most $C_1E$. To check this, let $M=\max_j|t_j|$. If $M\le2CE$, the reverse triangle inequality bounds the entire primed array by $3CE$, so either sign works with a larger constant. Otherwise choose an index attaining $M$ and align the primed sign there. The vector discrepancy and the reverse triangle inequality give

$$
\|m-\varepsilon m'\|\le2CE/M,\qquad
\max_j|t'_j|\le M+CE.
$$

For every index, insert $\varepsilon t'_jm$ between the two residual vectors. Their discrepancy is then at most $CE+(M+CE)2CE/M=O(E)$. This proves the common scalar sign comparison, including zero residual arrays.

If $A\le T$, tune $h_R(-u_*)=0$. Use the common residual sign to orient the two fits, changing $(q',m')$ to $(-q',-m')$ if necessary. The pilot gives $|c|,|c'|\lesssim T$, and $W_R\lesssim\Delta$. Hence

$$
\mathcal L(q-q')
\le |c-c'|W_R+\sum_{j=2}^k|t_j-t'_j|\mathcal L(\ell_j)
\lesssim\Delta T+E.
$$

If $A>T$, orient each fit so that $c,c'>0$. Choosing $L$ large in the pilot estimate gives

$$
\frac cA,\frac{c'}A\in[1/2,2],\qquad
|c-c'|\lesssim E/A.
$$

Choose a fixed large $\kappa$ and tune

$$
h_R(-y_*)=\kappa B/A.
$$

This value is in the available tuning interval because $A>T\ge LB$. Choose $L$ after $\kappa$ so that $\kappa/L<\epsilon_0$. At the weight-one target, legality gives for both fits

$$
\sum_{j=2}^k t_j\ell_j(-y_*)
=q(-y_*)-ch_R(-y_*)\le(2-\kappa/2)B.
$$

The choice $\varepsilon=-1$ in the scalar comparison would bound the absolute value of the sum of these two evaluations by $C_2E$. The displayed negative bounds instead make that sum at most $-(\kappa-4)B$. Choose $\kappa>4+C_2$ once and for all. Since $E\le B$, the negative sign is impossible. Thus the residual comparison holds with $\varepsilon=+1$ in the same orientation as $c,c'>0$. This evaluation synchronizes the entire residual array.

The derivative bound gives $W_R\lesssim\Delta+B/A$, so

$$
\begin{aligned}
\mathcal L(q-q')
&\lesssim E+\frac EA\left(\Delta+\frac BA\right)
\lesssim E+\Delta T,\\
E/T&\le T/L^2,\qquad BE/T^2=\Delta T/L^3.
\end{aligned}
$$

Choose a compatible legal fit as the estimator. The compatible set in the finite real coordinates of the frame and polynomial is nonempty, since it contains the true model, and compact. The offset box bounds polynomial coefficients at each finite scale because the targets are distinct. A fixed lexicographic order gives a deterministic choice by successive coordinate minimization on this compact set. The signed residue formula converts either branch's bound into offset error at most $Cd(E+\Delta T)/B$ modulo one sign.

Finally $\sqrt{\Delta E}/B\le(\Delta^2E/B^2)^{1/3}$ exactly when $E\le E_-$. On that range $E/B\le\sqrt{\Delta E}/B$ for large $X$. On the middle interval $(E+\Delta T)/B$ is comparable to the maximum of the linear and cubic terms. This proves the stated upper bound with the inclusive boundary conventions above.

## Lower bounds and a common causal transcript

The public [even-target low-noise construction](appendix-g-native-phase-band-quotient.md#ou-native-even-target-low-noise) proves $d\sqrt{\Delta E}/B$ for $0<E\le c_1\Delta B^2$, against every deterministic strategy with at most $k$ queries. Nested noise classes extend this order to $E_-$, with a changed fixed constant.

The all-radius linear witness can be stated directly. Fix one shared frame with $m=e$, where $e$ is a unit eigenvector of $P_1+P_2$ for $s^2$, so $\|P_\ell e\|\le s$. Compare $p=0$ with $p=t$, for $0\le t\le1$. Their conditional planar means differ by at most $CsBt$ at every width. The pointwise midpoint is a common response along any adaptive transcript. Since $\mathcal L(1)=1$, the offset distance modulo sign is $dt$. Taking $t$ a small fixed multiple of $\min(1,E/B)$ proves the linear lower bound.

To prove the cubic term, fix a deterministic strategy and a radius in the middle interval. Before any replies choose small fixed $\alpha>0$ and put

$$
a=\alpha(BE/\Delta)^{1/3},\qquad z=\Delta a,\qquad Q(c)=\sqrt{1+c^2}.
$$

The endpoint inequalities imply

$$
\alpha B\le a\le\alpha B/\Delta=o(1),\qquad
z\le\alpha B,\qquad a^2z=\alpha^3BE.
$$

Choose the same weak unit direction $e$ and a unit $f\perp e$. For a real frame parameter $c$ use

$$
n(c)=\frac{e-cf}{Q(c)},\qquad m(c)=\frac{ce+f}{Q(c)}.
$$

At each of the first $k-1$ issued queries return both projections of $Q(a)H_X(r)e/M_X(r)$. If a $k$th query is issued, its width is fixed by these replies before we answer it. For an early stop use the completed query list. Pad all distinct queried widths to a distinct $k$-tuple $R\subset K$, and put

$$
h=h_R,\qquad W=W_R,\qquad
\ell(r)=\prod_{u\in S}(r-u).
$$

Here $S$ is the set of distinct widths at which the preliminary reply was issued. Thus $|S|\le k-1$, even with repeated queries. The empty product is one. The positive band and negative target interval are separated, so

$$
\deg\ell\le k-1,\qquad
\mathcal L(\ell)\asymp1,\qquad
|\ell(-y_*)|\asymp1.
$$

Its coefficients and derivatives are uniformly bounded. Every preliminary width is a root of $\ell$, and $h=H_X$ at every queried width. A strategy making no queries already has a common empty transcript for $p=0$ and $p=1$, giving error at least $d/2$. We may therefore treat the two cases below for nonempty query lists.

### The case $aW\le B$

Use the frames with parameters $c=\pm a$ and choose a small fixed $\eta>0$.

$$
q_\pm=\pm ah+\eta z\ell,\qquad
\mathcal L(q_\pm)\le B+C\eta z\le2B.
$$

Thus both models are legal. At any queried node their multiplied means are

$$
Y_\pm=Q(a)H_Xe+\frac{\eta z\ell}{Q(a)}f
\ \pm\frac{a\eta z\ell}{Q(a)}e.
$$

All preliminary replies are exact under both models because $\ell=0$ there. If the $k$th query is issued, return the midpoint of their planar readings. Only the weak component differs, with size $O(a\eta z)$ before division. The budget holds because

$$
\frac{az}{E}=\frac{\alpha^3B}{a}\le\alpha^2.
$$

Bounded multipliers and $\|P_\ell e\|\le s$ put each midpoint error within $\xi$ for small fixed constants. A repeated final width has $\ell=0$, so the preliminary reply is also the midpoint. The sum and difference polynomials are $2\eta z\ell$ and $2ah$. Since $W\gtrsim\Delta$, their weighted norms are both at least a fixed multiple of $z$. Their offset distance modulo sign is therefore $\gtrsim dz/B$.

### The case $aW>B$

Write $h_*=h(-y_*)$ and $\ell_*=\ell(-y_*)$. The finite-scale evaluation bound gives

$$
W>B/a\ge\Delta/\alpha,\qquad
|h_*|\ge W-C\Delta\ge W/2
$$

after fixing $\alpha$ sufficiently small. Define

$$
t_0=-\frac{ah_*}{\ell_*},\qquad
b=\frac{\eta z}{W},\qquad
q_c=ch+t_0\frac{Q(c)}{Q(a)}\ell,\qquad c\in\{a,a+b\}.
$$

Here $b/a=\eta\Delta/W<\eta\alpha$. The baseline polynomial $q_a$ vanishes at $-y_*$ and has derivative $O(a)$ because $|t_0|\lesssim a$ and the polynomial coefficients are bounded. The weighted distance bound yields $\mathcal L(q_a)\lesssim a\Delta=z$. Also $|Q(a+b)-Q(a)|\lesssim ab$, and hence

$$
\begin{aligned}
\mathcal L(q_{a+b}-q_a)&\lesssim(W+a^2)b\lesssim Wb=\eta z,\\
\frac{a^2}{W}&<\frac{a^3}{B}=\frac{\alpha^3E}{\Delta}
\le\frac{\alpha^3B}{\Delta}=o(1).
\end{aligned}
$$

For sufficiently small fixed $\alpha,\eta$, both polynomials have weighted norm at most $2B$ and are legal. At the weight-one target,

$$
q_a(-y_*)=0,\qquad
q_{a+b}(-y_*)
=h_*\left[b-a\left(\frac{Q(a+b)}{Q(a)}-1\right)\right].
$$

Since $a=o(1)$, the bracket is $b(1+O(a^2))$. Its absolute value is at least $b/2$ for large $X$. Thus both the sum and the difference of these polynomials have weighted norm $\gtrsim Wb=\eta z$. The offset distance modulo sign is again $\gtrsim dz/B$.

At any queried node the full multiplied mean of this model is

$$
Y_c=\left[Q(c)H_X+\frac{ct_0\ell}{Q(a)}\right]e
+\frac{t_0\ell}{Q(a)}f.
$$

Its strong $f$ component is independent of $c$. The weak $e$ component changes by $O(ab)$, using $|t_0|\lesssim a$. At a preliminary width $\ell=0$, the baseline model $c=a$ gives exactly the already issued reply. The perturbed model is within the native error allowance because

$$
\frac{ab}{E}=\frac{\eta\alpha^3B}{aW}<\eta\alpha^3.
$$

At the $k$th query return the midpoint if its width is new. If it repeats a preliminary width, return the same preliminary reply. These responses are admissible for both models by the full weak discrepancy bound. After an early stop every completed reply already satisfies that bound. Each frame and polynomial defines one fixed model across the whole band. The deterministic strategy therefore has one common complete causal transcript under the two models.

Choose constants in the following order. The band, interpolation and projection constants are fixed first. Choose $\alpha$ small enough for the evaluation and legality bounds in both lower cases, then choose a fixed small $\eta$ for their remaining legality and noise inequalities. Neither depends on $E,d,s$ or any target gap ratio. An estimator on the common transcript must err by at least half the offset distance in one model. Thus throughout the closed middle interval,

$$
\mathfrak R_X^{\mathrm{ad}}\gtrsim\frac{dz}{B}
\asymp d\left(\frac{\Delta^2E}{B^2}\right)^{1/3}.
$$

At $E_{\mathrm{cap}}=B$ the linear lower bound has order $d$. At $E_{\mathrm{cap}}=B^2/\Delta^2\le B$ the cubic lower bound has order $d$. Nested noise classes give the same saturation lower bound at every larger radius. Together with the low-noise construction and the linear witness this proves the sharp law at all radii, including both transitions.

## The two-target specialization

For $k=2$, write $g=y_2-y_1>0$ after ordering the targets. Then

$$
\Delta=\frac{w_1w_2}{w_1+w_2}g\asymp g,
\qquad w_1,w_2\asymp1.
$$

The comparison of weights follows from $u_{x_1}/u_{x_2}\to1$. Substitution recovers, up to fixed constants, the [existing all-noise two-target law](appendix-g-native-phase-band-quotient.md#ou-native-two-target-all-noise) on an interval with $1$ in its interior. The general proof above uses the full residual array and requires no weight comparability for larger even $k$.

## Saturation with one additional predeclared width {#ou-native-even-target-extra-width-saturation}

For the actual simple-zero clusters below, the best $k$ predeclared widths, $k$ adaptive widths and $k+1$ predeclared widths have three distinct saturation scales. Here both $k$-query experiments use the same fixed band with $1$ in its interior. Fix the same legal radius, positive plane angle, and physical noise for all three experiments.

Apply the [two-plane reconstruction with one additional width](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes) using a fixed evaluation matrix. The uniform upper bound follows from $H_X\to H=(1+r)^k/\sqrt r$ on $K$. The functions $H,1,r,\ldots,r^{k-1}$ are linearly independent. Otherwise $H$ would equal a polynomial $p$ on $K$, and $rp(r)^2=(1+r)^{2k}$ would hold as a polynomial identity, which fails at zero. The row evaluation vectors of the $k+1$ functions therefore span $\mathbb R^{k+1}$. Choose $k+1$ basis rows at distinct fixed widths in $K$. Replacing $H$ by $H_X$ gives uniformly bounded inverses for large $X$.

The plane inverse recovers the full $Y(r_j)$ with errors $O(E)$. Inverting the node matrix gives the vector coefficients of $q(r)m$ with the same order of error. Evaluation at the negative targets and multiplication by $\rho_i$ preserve that order since the targets lie in a fixed compact interval and $\lvert\rho_i\rvert\le1$. Thus the estimated vector array has entries within $O(E)$ of $2B(d_i/d)m$. A largest measured vector of size $O(E)$ implies that the entire true array has that size. Otherwise orient $m$ to agree with the measured unit direction to within Euclidean error $O(E)$ divided by that vector's length, and use scalar projections onto the measured direction. Since all true magnitudes are bounded by that length plus $O(E)$, the scalar error is $O(E)$ in a common sign. The residue factor and the zero estimator cap give $O(d\min(1,E/B))$, with exact recovery at zero. The linear lower witness above applies at every width, so this order is sharp even if the $k+1$ widths may be adaptive.

Use the [ordinary-spacing actual clusters](appendix-g-native-even-target-endpoint-width.md#ou-native-even-endpoint-actual-cluster) at fixed $0<d\le2$. Their squared-target gaps have order $\sqrt X/\log X$, and comparable residue weights give
$$
\Delta\asymp X^{-1/2}(\log X)^{-1},\qquad
B\asymp d\,X^{-(k+1)/2}(\log X)^{-k}.
$$
The second estimate follows from $u_{x_i}\asymp X^{-1/2}$, the $k-1$ gap factors in $D_i$, and $S(X)\asymp X^{-1/2}\log X$. In particular $\Delta^2/B\to\infty$. The [best predeclared $k$-width law](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity) and the adaptive law above give
$$
E_{k,\mathrm{fix}}\asymp B^2/\Delta
\ \ll\ E_{k,\mathrm{ad}}\asymp B^2/\Delta^2
\ \ll\ E_{k+1,\mathrm{fix}}\asymp B .
$$
Here each saturation scale refers to the onset of risk of order $d$. The successive increases are of orders $\Delta^{-1}$ and $\Delta^2/B\asymp d^{-1}X^{(k-1)/2}(\log X)^{k-2}$. At $E=B^2/\Delta^2$, the optimal adaptive $k$-width risk has order $d$, while adding the predeclared width gives order $dB/\Delta^2=o(d)$. The same frozen RH and simple-zero selection apply as in the prescribed cluster construction.
