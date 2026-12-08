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

## Reciprocal cancellation widths for power-law Stieltjes limits {#ou-native-power-law-reciprocal-widths}

For a fixed integer $k\ge2$ and $0<\nu<1$, put $H_\nu(r)=(1+r)^k r^{-\nu}$ for $r>0$. Let $F_\nu(R)=(I_RH_\nu)(-1)$, where $R=(r_1,\ldots,r_k)$ consists of positive widths and interpolation means Hermite interpolation at collisions. If $k$ is odd, $F_\nu(R)>0$ everywhere. If $k$ is even, $F_\nu$ is strictly decreasing in each width throughout the positive domain. There is a unique $r_\nu>0$ with $F_\nu(r_\nu,\ldots,r_\nu)=0$. The map $\nu\mapsto r_\nu$ is smooth, strictly increasing from zero to infinity, and satisfies $r_\nu r_{1-\nu}=1$. In particular $r_{1/2}=1$.

Consequently a positive nondegenerate compact band admits a distinct limiting cancelling tuple for even $k$ exactly when $r_\nu$ lies in its interior. At a band endpoint the only cancelling tuple is the coincident one. For bands whose closure excludes $r_\nu$, the limiting value has a uniform nonzero sign. At an admissible cancellation the nuisance interpolant has strictly positive slope at the negative target, giving the weighted lower bound $W_R\gtrsim\Delta$ for coalescing finite target clusters as in the zeta model.

### Resolvent representation and monotonicity

Write $C_R=\prod_j(1+r_j)$, $D_R(u)=\prod_j(u+r_j)$, and $A_R(r)=\prod_j(r-r_j)$. The Stieltjes formula

$$
r^{-\nu}=\frac{\sin\pi\nu}{\pi}\int_0^\infty\frac{u^{-\nu}}{r+u}\,du
$$

and the [single-resolvent interpolation formula for zeta targets](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity) give

$$
F_\nu(R)=\frac{\sin\pi\nu}{\pi}\int_0^\infty
u^{-\nu}(1-u)^{k-1}\frac{C_R}{D_R(u)}\,du.
$$

The integrand is $O(u^{-\nu})$ at zero and $O(u^{-1-\nu})$ at infinity, uniformly on compact positive width domains. Node derivatives, with the factors $1/(1+r_j)-1/(u+r_j)$, have the same integrable bounds. Divided differences or the single-resolvent polynomial identity extend the interpolation and these expressions across all collisions. For odd $k$ positivity follows from the sign of $(1-u)^{k-1}$. For even $k$, differentiation gives the global identity

$$
\partial_{r_j}F_\nu(R)=-\frac{\sin\pi\nu}{\pi}\int_0^\infty
\frac{u^{-\nu}(1-u)^k C_R}{(1+r_j)(u+r_j)D_R(u)}\,du<0 .
$$

On each compact positive width domain this derivative is bounded away from zero, by its integral on a fixed compact subinterval of $(0,1)$.

On the diagonal $R=(t,\ldots,t)$, the positive part from $u\in[t,2t]$ is of order $t^{1-\nu-k}$ as $t\downarrow0$, whereas the negative part from $u>1$ remains bounded. Thus $F_\nu(t,\ldots,t)\to+\infty$. As $t\to\infty$ the positive part from $u<1$ is bounded, while the absolute negative contribution from $u\in[t,2t]$ has order $t^{k-\nu}$. Thus the same diagonal value tends to $-\infty$. Strict monotonicity and continuity give the unique diagonal root. Differentiating in $\nu$ at a zero removes the derivative of the sine factor and inserts $-\log u$ in the integral. Its product with $(1-u)^{k-1}$ is positive for $u\ne1$ when $k$ is even. Local domination in $\nu$ also holds with each fixed power of $\log u$. The implicit function theorem gives $r_\nu'>0$ and smoothness.

Inverting $u$ in the integral yields the exact identity $F_\nu(R)=-F_{1-\nu}(R^{-1})$ for even $k$, where $R^{-1}=(r_1^{-1},\ldots,r_k^{-1})$. In fact $C_{R^{-1}}/D_{R^{-1}}(v)=C_R/\prod_j(1+r_jv)$ and the transformed weight is $-v^{-(1-\nu)}(1-v)^{k-1}$. The relation for the unique diagonal zeros follows. As $\nu\downarrow0$, for any fixed $t>0$, the Hermite interpolant of $(1+r)^k r^{-\nu}$ at $t$ tends to that of $(1+r)^k$. The latter is $(1+r)^k-(r-t)^k$, whose value at $-1$ is $-(1+t)^k$. Therefore $r_\nu\downarrow0$, and inversion gives $r_\nu\uparrow\infty$ as $\nu\uparrow1$.

### Distinct width designs and finite-scale transfer

For a band $[a,b]$, global strict monotonicity puts $F_\nu(R)$ between its values at the two diagonal corners. If a diagonal zero is at an endpoint, every tuple using at least one width strictly toward the band interior has a strictly signed value. If $a<r_\nu<b$, start at the cancelling diagonal. All node derivatives are equal there by permutation symmetry and are nonzero. Pick fixed distinct $v_1,\ldots,v_k$ with sum zero. Move the first $k-1$ widths to $r_\nu+\varepsilon v_j$, and solve $F_\nu=0$ for the remaining node. Its first derivative at $\varepsilon=0$ is $v_k$. Thus for one sufficiently small fixed nonzero $\varepsilon$ the tuple is interior and distinct. Uniform $C^1$ convergence in the node parameters preserves a zero nearby for finite-scale columns converging in $C^k$, by varying just the final width across the limiting zero.

The corresponding identity for $h=I_R H_\nu$ is

$$
h'(-1)-\frac{A_R'(-1)}{A_R(-1)}F_\nu(R)
=\frac{\sin\pi\nu}{\pi}\int_0^\infty
u^{-\nu}(1-u)^{k-2}\frac{C_R}{D_R(u)}\,du .
$$

This is obtained by differentiating the single-resolvent interpolating polynomial at $-1$. For even $k$ the integrand has fixed positive sign, so the right side has a uniform positive lower bound on each compact positive band. At finite scales assume $H_X\to H_\nu$ in $C^k$ on a fixed compact positive width band and let $h_R=I_RH_X$. Take coalescing targets $y_i\to1$, normalized weights $0<w_i\le1$ with $\max_iw_i=1$, and a target $y_*$ of weight one. Set $\Delta=\min_t\max_i w_i|y_i-t|$. A small $W_R=\max_i w_i|h_R(-y_i)|$ then forces $h_R'$ to remain bounded below near the targets by uniform coefficient convergence. Hence $w_i|y_i-y_*|\lesssim W_R$, and minimizing over centers gives $\Delta\lesssim W_R$. When $W_R$ is bounded below the same inequality is immediate from coalescence.

In the zeta setting $\nu=1/2$ is the exponent of the limiting resolvent after squaring ordinates. The diagonal centre $1$ is then fixed by reciprocal inversion. This argument identifies which part of the recovery phase diagram uses the spectral exponent and supplies the same endpoint interpolation geometry for any other model with the stated $C^k$ power-law column limit. Applying the recovery rates to another spectrum requires its legal-model and finite-scale noise hypotheses.

### The diagonal root as a beta-distribution center

For even $k$, there is also an exact finite-dimensional description of the diagonal root. Let $U$ have the beta distribution with parameters $(\nu,1-\nu)$ and set $p=t/(1+t)$. With $z=(r-t)/(1+t)$, write

$$
H_\nu(r)=(1+t)^k t^{-\nu}(1+z)^k(1+z/p)^{-\nu}.
$$

The diagonal Hermite interpolation is its Taylor polynomial through degree $k-1$ in $z$, evaluated at $z=-1$. For each $j\le k-1$, the coefficient from $(1+z/p)^{-\nu}$ is $(-1)^j(\nu)_j/(p^j j!)$. Summing the allowed binomial terms from $(1+z)^k$ at $z=-1$ uses $\sum_{i=0}^{k-1-j}(-1)^i\binom{k}{i}=(-1)^{k-1-j}\binom{k-1}{j}$. The beta integral gives $\mathbb E U^j=(\nu)_j/j!$. It follows that

$$
F_\nu(t,\ldots,t)=-(1+t)^k t^{-\nu}p^{-(k-1)}
\,\mathbb E (p-U)^{k-1}.
$$

Thus $p_\nu=r_\nu/(1+r_\nu)$ is the unique minimizer of $\mathbb E|p-U|^k$, whose derivative is $k\,\mathbb E(p-U)^{k-1}$ and whose strictly increasing derivative changes sign on $[0,1]$. This gives $r_\nu=\nu/(1-\nu)$ at $k=2$, since $p_\nu=\mathbb E U=\nu$.

At fixed $0<\nu<1$ and $k$ tending to infinity through even values,

$$
\log r_\nu
=\frac{(2\nu-1)\log(2k)+\log\!\bigl(\Gamma(1-\nu)/\Gamma(\nu)\bigr)}{k}
+o(k^{-1}).
$$

To see that $p_\nu\to1/2$, the $L^k$ norm at $p=1/2$ is at most $1/2$. If $|p-1/2|\ge\epsilon>0$, an interval of $U$ of fixed positive mass near the farther endpoint has $|p-U|\ge 1/2+\epsilon/2$. Its $L^k$ contribution eventually exceeds $1/2$, uniformly on that set of $p$. At the root, the positive and negative contributions to the odd moment are equal. Cancelling the beta normalization, the left contribution is

$$
p^{k-1+\nu}\int_0^1 (1-v)^{k-1}v^{\nu-1}(1-pv)^{-\nu}\,dv
=p^{k-1+\nu}\Gamma(\nu) k^{-\nu}(1+O_\nu(k^{-1})),
$$

where $p\in[1/4,3/4]$ at large $k$. The relative error follows from $(1-pv)^{-\nu}=1+O_\nu(v)$, the ratio of the two beta integrals, and the gamma ratio asymptotic. The right contribution is the reflected expression with $p$ and $\nu$ replaced by $1-p$ and $1-\nu$. Taking logs and using $p\to1/2$ gives the displayed asymptotic because $\log r_\nu=\log(p/(1-p))$.

### Finite-scale logarithmic correction

Fix even $k$ and a spectral exponent $0<\nu_0<1$. Suppose a family of known columns satisfies

$$
H_X=H_{\nu_0}+\varepsilon_X H_{\nu_0}\log r+o_{C^k}(\varepsilon_X)
$$

near $r_{\nu_0}$, with a target evaluation point $-y_*=-1+o(\varepsilon_X)$ and $\varepsilon_X\downarrow0$. Let $t_X$ solve $(I_{(t_X,\ldots,t_X)}H_X)(-y_*)=0$ in a fixed small neighborhood of $r_{\nu_0}$. The divided-difference convergence makes the diagonal derivative uniformly negative there, and the limiting signs at the neighborhood ends give a unique root. Since

$$
H_{\nu_0-\varepsilon_X}
=H_{\nu_0}+\varepsilon_X H_{\nu_0}\log r+O_{C^k}(\varepsilon_X^2),
$$

the finite-scale evaluation at $r_{\nu_0-\varepsilon_X}$ is $o(\varepsilon_X)$. The derivative bound and differentiability of $r_\nu$ therefore give

$$
t_X=r_{\nu_0-\varepsilon_X}+o(\varepsilon_X)
=r_{\nu_0}-\varepsilon_X r'_{\nu_0}+o(\varepsilon_X).
$$

In the [ordinary-spacing midpoint ζ family](appendix-g-native-even-target-endpoint-width.md#ou-native-even-endpoint-midpoint), $\nu_0=1/2$, $\varepsilon_X=1/\Lambda_X$, and $y_*-1=O((\sqrt X\log X)^{-1})$. For the additional width derivative, the counting remainder satisfies $|R(x)|\lesssim\log(2+x)$. After $j$ derivatives in $z$, integration by parts bounds the remainder in the resolvent by a constant times $z^{-j-1}+\int_0^\infty \log(2+x)(z+x)^{-j-2}\,dx=O_j(z^{-j-1}\log z)$ for each fixed $j\le k$. With $z=Xr$ the width factors $X^j$ leave the same $O(X^{-1}\log X)$ error for all these derivatives. The correction from the finite $u_x^2$ mass is $O(X^{-1})$ in the same derivative norm. Dividing by $S(X)\asymp\Lambda_X/\sqrt X$ and replacing the clustered factors by $(1+r)^k$ gives the claimed $C^k$ expansion with residual $O(X^{-1/2})=o(\Lambda_X^{-1})$. Thus the diagonal cancellation width is displaced to the left by $r'_{1/2}/\Lambda_X+o(\Lambda_X^{-1})$.

The coefficient can be written explicitly using the change of variable $x=(1-u)/(1+u)$ in the two partial derivatives at the reciprocal fixed point. It is

$$
r'_{1/2}
=\frac{2}{k}
\frac{\displaystyle\int_{-1}^{1}
\frac{x^{k-1}\log((1+x)/(1-x))}{\sqrt{1-x^2}}\,dx}
{\displaystyle\int_{-1}^{1}
\frac{x^{k}}{\sqrt{1-x^2}}\,dx}.
$$

Both integrals are finite and positive. In the two-target model this coefficient is $4$, in agreement with $r_\nu=\nu/(1-\nu)$.

### Orthogonal components and symmetric finite measures

Set $U=1/(1+u)$ in the integral. The normalized Stieltjes measure $(\sin\pi\nu/\pi)u^{-\nu}\,du/(1+u)$ becomes $\operatorname{Beta}(\nu,1-\nu)$. More generally, let $\mu$ be any probability measure on $[0,1]$ and let

$$
H_\mu(r)=(1+r)^k\int_{[0,1]}\frac{d\mu(U)}{1+(r-1)U}.
$$

The single-kernel interpolation identity, extended continuously at $U=0,1$, gives

$$
(I_RH_\mu)(-1)
=\int_{[0,1]} (2U-1)^{k-1}
\prod_{j=1}^k\frac{1+r_j}{1+(r_j-1)U}\,d\mu(U).
$$

For $k$ even and $\mu(\{1/2\})<1$, the derivative in each width is strictly negative. Indeed the logarithmic derivative of the corresponding product factor is $(1-2U)/[(1+r_j)(1+(r_j-1)U)]$, which multiplies the odd factor by another signed factor of opposite sign. This argument includes finite measures with positive mass away from the midpoint.

The reflection $U\mapsto1-U$ sends the product for $R$ to the product for $R^{-1}$. Thus a measure invariant under this reflection gives exact cancellation for every reciprocal multiset of widths when $k$ is even, including the all-one tuple. Under $\mu(\{1/2\})<1$, the all-one tuple is the unique diagonal cancelling tuple by strict monotonicity. For $\operatorname{Beta}(\nu,1-\nu)$ the reflection sends $\nu$ to $1-\nu$, recovering the formula for $F_\nu$.

To realize the reciprocal case by arc length, take the unit-speed quarter-circle $q(\theta)=\cos\theta\, e_1+\sin\theta\,e_2$ for $0\le\theta\le\pi/2$, with $e_1,e_2$ orthonormal. The squared coordinates are $U=\cos^2\theta$ and $1-U=\sin^2\theta$. Uniform arc length corresponds to $2\,d\theta/\pi$, and $u=\tan^2\theta$ pushes it forward to $du/(\pi\sqrt u(1+u))$, the normalized Stieltjes limit used for the squared ζ ordinates. Swapping the two orthogonal coordinates sends $\theta$ to $\pi/2-\theta$ and $u$ to $1/u$. The finite identity therefore applies to symmetric discrete approximations of this arc law as well as to the limiting spectral law itself.

### Exact number of paired arc tests for reciprocal widths {#ou-native-paired-arc-reciprocity}

Fix even $k$ and set $x=2U-1$, $\tau_j=(r_j-1)/(r_j+1)\in(-1,1)$. In these coordinates the symmetric two-point test at $x,-x$, with $0<x\le1$, gives

$$
\frac{2^{k-1}x^{k-1}}{Q_R(x)Q_R(-x)}
\bigl[Q_R(-x)-Q_R(x)\bigr],
\qquad Q_R(x)=\prod_{j=1}^k(1+\tau_j x).
$$

The denominators are positive on $[-1,1]$. The widths are a reciprocal multiset if and only if $Q_R$ is even. In fact replacement of each width by its reciprocal replaces $\tau_j$ by $-\tau_j$. The roots of $Q_R$ determine the nonzero $\tau_j$ with multiplicities, and $k-\deg Q_R$ gives the number of $\tau_j=0$. This proves both directions including repetitions and width one.

Any $k/2$ distinct positive test parameters certify reciprocity when all their readings vanish. The odd difference $Q_R(x)-Q_R(-x)$ has degree at most $k-1$. After division by $x$, it is a polynomial in $x^2$ of degree at most $k/2-1$. The vanishing readings give $k/2$ distinct roots and force the polynomial to vanish identically.

The count is sharp for every set of fewer than $k/2$ such tests. Start with an even product $Q_0(x)=\prod_{j=1}^{k/2}(1-\tau_j^2x^2)$ with distinct $0<\tau_j<1$. Given the $m<k/2$ tested magnitudes $x_1,\ldots,x_m$, perturb $Q_0$ by $\epsilon x\prod_{i=1}^m(x^2-x_i^2)$ with small nonzero real $\epsilon$. This odd perturbation has degree at most $k-1$ and preserves the constant coefficient one. Each simple root of $Q_0$ remains in a disjoint real neighborhood outside $[-1,1]$ by opposite signs at the endpoints of a small neighborhood. The resulting degree-$k$ product therefore has factors $1+\tau'_j x$ with $\tau'_j\in(-1,1)$ and represents positive widths. It passes all $m$ paired arc tests, but its odd part is nonzero. Thus the exact worst-case number of fixed paired tests is $k/2$.

The bound also applies to deterministic adaptive tests with exact readings. Follow the all-zero transcript on the reciprocal product $Q_0$ until the strategy stops. Insert the distinct parameters it tested into the same perturbation. The nonreciprocal product produces the identical transcript, including the stopping decision. Hence adaptivity and repeated parameters cannot lower the worst-case count.

### Sharp stability under noisy paired readings {#ou-native-paired-arc-reciprocity-stability}

Let even $k\ge2$, choose any fixed $k/2$ distinct magnitudes $x_i\in(0,1]$, and bound the Cayley parameters by $|\tau_j|\le\tau_0$ for some $0<\tau_0<1$. If the true paired readings have absolute values at most $\eta$, then the bottleneck distance of the parameter multiset from a sign-symmetric multiset is $O(\eta^{1/(k-1)})$. The bound gives the same order in width coordinates on this compact positive interval. The exponent is optimal even when the readings at all magnitudes are simultaneously $O(\eta)$.

The observation formula and positivity of the denominators give $|Q_R(x_i)-Q_R(-x_i)|\lesssim\eta$. Dividing by the fixed nonzero $x_i$ and applying the fixed inverse Vandermonde matrix on $x_i^2$ bounds every odd coefficient of $Q_R$ by $O(\eta)$. Let $P(z)=\prod_j(z-\tau_j)$ be the monic root polynomial. Since $P(z)=z^kQ_R(-1/z)$ and $k$ is even, all its odd coefficients are likewise $O(\eta)$. In particular the mean root $\overline\tau$ is $O(\eta)$, and

$$
|P(z)-P(-z)|\le C\eta|z|
$$

on every fixed bounded disk.

For small positive $\eta$, set $h=A\eta^{1/(k-1)}$ with a sufficiently large fixed $A$. Group the sorted real roots of $P$ into consecutive clusters by separating at gaps greater than $2h$. Around each cluster take the complex rectangle with imaginary limits $\pm h$ and real limits $h$ beyond its extreme roots. The rectangles are disjoint and bounded, including at repeated roots. At any boundary point all distances $|z-\tau_j|$ are at least $h$. At least one of them is also at least $|z-\overline\tau|$. Consequently

$$
|P(z)|\gtrsim h^{k-1}\max(h,|z|)> |P(z)-P(-z)|
$$

for large enough $A$. For the first bound, if $|z|\ge 2C\eta$ use $|z-\overline\tau|\ge |z|/2$, and otherwise $h\gtrsim\eta$ suffices. Both polynomials are holomorphic and monic of degree $k$. Rouché's theorem gives equal root counts for $P(z)$ and $P(-z)$ in each rectangle. The latter roots are the reflected multiset. Each real cluster has diameter $O(kh)$, so the original and reflected sorted lists differ coordinatewise by $O(h)$. Averaging them gives the sign-symmetric list $b_i=(\tau_i-\tau_{k+1-i})/2$ within $O(h)$, still in $[-\tau_0,\tau_0]$.

For sharpness start with a monic even polynomial with $k$ distinct paired roots strictly inside $(-\tau_0,\tau_0)$. Add a small fixed nonzero multiple of $z$, preserving its $k$ distinct real roots in the interval. The new root multiset $T$ is not sign-symmetric and has a fixed positive bottleneck distance from the closed set of symmetric multisets. Scale its roots by $h\downarrow0$. The only odd coefficient of the resulting monic root polynomial has order $h^{k-1}$. The relation to $Q_R$ and the uniform denominator bounds show that all paired readings, even with variable magnitudes, are $O(h^{k-1})$. Its distance from reciprocity is of order $h$, proving the claimed exponent. In the case $\eta=0$, the exact test theorem gives reciprocity.

## Algebraic paired arc tests for rational widths {#ou-native-rational-paired-arc-tests}

Let $k=2m$ with $m\ge1$. The unknown positive widths $r_1,\ldots,r_k$ have Cayley parameters $\tau_j=(r_j-1)/(r_j+1)\in(-1,1)$. Assume $\tau_j\in\mathbb Q$ and write $Q_R(x)=\prod_{j=1}^k(1+\tau_j x)$. A paired arc test at magnitude $x\in(0,1]$ is zero exactly when

$$
A_R(x^2)=0,\qquad
A_R(x^2)=\frac{Q_R(x)-Q_R(-x)}{2x}.
$$

Here $A_R\in\mathbb Q[v]$, $\deg A_R\le m-1$, and the widths form a reciprocal multiset exactly when $A_R=0$.

One exact paired test with $v=x^2$ of algebraic degree at least $m$ certifies reciprocity. A transcendental $v$ works as well. One test is necessary, since both reciprocal and nonreciprocal rational width multisets exist. For example, choose $v=2^{-1/m}$. Its degree is $m$ because its inverse is a root of the Eisenstein polynomial $z^m-2$. More generally several algebraic tests also suffice when the sum of the degrees of their distinct minimal polynomials is at least $m$, because vanishing forces their product to divide $A_R$.

### Finite precision with bounded input height

Assume $|\tau_j|\le \tau_0<1$ and write $\tau_j=a_j/b_j$ in lowest terms, $1\le b_j\le H$. Let $L=\prod_jb_j\le H^k$. The polynomial $L A_R$ has integer coefficients of size $O_k(L)$. Fix a test $v=x^2\in(0,1]$ of algebraic degree $d\ge m$ and let $a>0$ be the leading coefficient of its primitive integral minimal polynomial. Then $av$ is an algebraic integer. The polynomial

$$
G(w)=a^{m-1}L\,A_R(w/a)
$$

has integer coefficients. If $A_R\ne0$, then $G(av)\ne0$ by the degree bound. Its field norm is a nonzero integer. Each of the other $d-1$ values $G(av_j)$ at the conjugates $v_j$ is $O_{k,v}(L)$. Consequently

$$
|A_R(v)|\gtrsim_{k,v} L^{-d}\ge c_{k,v}H^{-kd}.
$$

The paired arc reading equals $-2^k x^k A_R(x^2)/(Q_R(x)Q_R(-x))$. For the fixed $x$ its denominator has uniform positive upper and lower bounds. Thus the same $H^{-kd}$ lower bound holds for any nonzero reading. It gives a finite guaranteed gap between reciprocal and nonreciprocal inputs at this height, and one bounded-error test distinguishes them whenever the native error is less than one third of that gap.

### The robust obstruction without a height bound

Fewer than $m$ fixed paired magnitudes give no uniform stability modulus over rational widths when their heights are unbounded. Fix any such list and a compact symmetric parameter interval $[-\tau_0,\tau_0]$ with $0<\tau_0<1$. The [real polynomial perturbation construction](#ou-native-paired-arc-reciprocity) gives a nonreciprocal real width multiset inside the interval that has zero readings at the chosen test parameters. In the original construction one may start with all reciprocal Cayley parameters strictly inside $(-\tau_0,\tau_0)$ and choose the perturbation small enough that each parameter remains there. Its bottleneck distance to the closed set of sign-symmetric multisets is a fixed positive number. Approximate each parameter by rationals within the interval. The readings tend to zero by continuity while the distance from reciprocity stays bounded below. The same argument applies to any deterministic adaptive strategy with a fixed positive noise allowance with fewer than $m$ queries: use the test list on its all-zero history, then choose a rational approximation accurate enough that the all-zero history is allowed for the nonreciprocal input.

For any $m$ fixed pairwise distinct magnitudes in $(0,1]$, the [stability bound for real widths](#ou-native-paired-arc-reciprocity-stability) of order $\eta^{1/(k-1)}$ applies to these rational inputs too. Its exponent remains optimal on unbounded-height rational widths. In the real sharpness family the bottleneck distance has order $h$ and all magnitudes give readings $O(h^{k-1})$. Choose rational parameter approximations within $o(h^{k-1})$, staying inside the interval. The paired readings are uniformly Lipschitz in the parameters since each product denominator is uniformly positive on $x\in[0,1]$. All readings remain $O(h^{k-1})$ and the bottleneck distance still has order $h$.

### A finite-height test with rational arc coordinates

At known input height $H$, one can also choose a single rational arc pair with the same guaranteed gap order $H^{-km}$. This choice depends on $H$. Let $M_k$ bound the absolute coefficients of $L A_R$ by $M_kL$, and choose an even $n\ge4$ with

$$
(n^2+1)^4>M_kH^k,\qquad n\asymp_k H^{k/8}.
$$

Use the unit rational coordinates

$$
\cos\theta=\frac{n^2-1}{n^2+1},\qquad
\sin\theta=\frac{2n}{n^2+1}.
$$

The two arc points exchange these coordinates. Their magnitude is

$$
x=\cos(2\theta)=\frac{n^4-6n^2+1}{(n^2+1)^2}.
$$

Its numerator differs from its denominator by $8n^2$. The denominator is odd and coprime to $n$, so the fraction is reduced. Thus $v=x^2$ has reduced denominator $q=(n^2+1)^4$. If $A_R\ne0$ and $A_R(v)=0$, the rational root theorem would force $q$ to divide the leading coefficient of $L A_R$. Its absolute value is at most $M_kH^k<q$, a contradiction. Also $Lq^{m-1}A_R(v)$ is a nonzero integer. Thus $|A_R(v)|\ge (Lq^{m-1})^{-1}\gtrsim_k H^{-km}$. Since $x$ is bounded below by a positive constant for $n\ge4$, this applies to the paired reading through its exact denominator formula. This gives a finite-height version with rational coordinates in both orthogonal directions.

## Optimal paired arc magnitudes for a small-noise reciprocity certificate {#ou-native-optimal-paired-arc-magnitudes}

Let $k=2m$ and consider the [paired arc model](#ou-native-paired-arc-reciprocity) with Cayley parameters $|\tau_j|\le\tau_0$, where $0<\tau_0<1$. Write $Q_R(x)=\prod_j(1+\tau_jx)$, $A_R(v)=(Q_R(x)-Q_R(-x))/(2x)$ at $v=x^2$, and denote by $a_{m-1}(R)$ the coefficient of $v^{m-1}$ in $A_R$. The native paired reading is

$$
F_R(\sqrt v)=-\frac{2^k v^m A_R(v)}{D_R(v)},\qquad
D_R(v)=\prod_j(1-\tau_j^2v).
$$

This result determines the smallest worst possible value of $|a_{m-1}(R)|$ compatible with an all-zero transcript of $m$ paired readings and noise bound $\eta$, to first order as $\eta\downarrow0$. It concerns the highest odd coefficient of $Q_R$.

For fixed distinct $0<v_1<\cdots<v_m\le1$, put

$$
C(V)=\sum_{i=1}^m\frac{1}{v_i^m\prod_{j\ne i}|v_i-v_j|}.
$$

The sharp all-zero transcript radius is

$$
\sup_{\substack{|\tau_j|\le\tau_0\\ |F_R(\sqrt{v_i})|\le\eta\ \forall i}}
|a_{m-1}(R)|
= \frac{\eta}{2^k}\bigl(C(V)+o(1)\bigr).
$$

Across all fixed $m$-point designs the smallest asymptotic coefficient is $1/(2^k M_m)$, where $M_m$ is the weighted minimax value

$$
M_m=\min_{\substack{P\text{ monic}\\\deg P=m-1}}\max_{0\le v\le1}v^m|P(v)|.
$$

An optimal design consists of the $m$ alternating extrema of the weighted minimizing polynomial, including $v_m=1$. The same minimum is sharp for deterministic adaptive strategies using at most $m$ paired queries. In particular at $k=4$ an optimal design uses $v_2=1$, $v_1=2a/3$, where the unique $a\in(0,1)$ satisfies $1-a=4a^3/27$.

### Fixed design and physical sharpness

Since $D_R(v_i)\le1$, an all-zero transcript gives $v_i^m|A_R(v_i)|\le\eta/2^k$. The leading coefficient in Lagrange interpolation is

$$
a_{m-1}(R)=\sum_i \frac{A_R(v_i)}{\prod_{j\ne i}(v_i-v_j)}.
$$

Taking absolute values gives the upper bound. Choose the polynomial $P_V$ of degree at most $m-1$ that takes values $v_i^{-m}\operatorname{sgn}\prod_{j\ne i}(v_i-v_j)$. Its leading coefficient is exactly $C(V)$.

For a positive calibration slack $\delta<1$, start at an even product $Q_0(x)$ whose nonzero Cayley parameters are distinct and lie in opposite pairs sufficiently close to zero that $D_0(v)>1-\delta/2$ uniformly on $[0,1]$. Set

$$
Q_\eta(x)=Q_0(x)+x\,\eta(1-\delta)P_V(x^2)/2^k.
$$

The perturbation has degree at most $2m-1$, and the constant term is one. For small $\eta$, all $k$ distinct real roots of $Q_0$ persist in disjoint intervals, outside $[-1/\tau_0,1/\tau_0]$. Thus $Q_\eta$ factors into $1+\tau_jx$ with $|\tau_j|<\tau_0$, and its denominator satisfies $D_R(v)\ge1-\delta$ uniformly on $[0,1]$. Its odd quotient is exactly $\eta(1-\delta)P_V/2^k$. Consequently its readings obey the noise constraint at each selected magnitude and its coefficient is $\eta(1-\delta)C(V)/2^k$. Letting $\delta\downarrow0$ proves the limit.

### Weighted alternation and deterministic adaptation

On the affine space of monic polynomials the weighted supremum norm is coercive on the free coefficients, since values at $m$ fixed positive points control the coefficients. A minimizer exists and $M_m>0$. Its weighted graph has $m$ successive alternating extrema with absolute value $M_m$. To justify alternation, if its positive and negative extremal sets have fewer than $m$ successive sign runs, choose a degree-at-most-$(m-2)$ polynomial with one root in each gap between opposite runs, and match its sign to the weighted minimizer on the extremal sets. The extrema lie in a compact subinterval of $(0,1]$, and the sets of opposite signs are separated. Subtracting a sufficiently small positive multiple of this polynomial strictly lowers the norm by compactness, a contradiction. For $m=1$ there are no free coefficients and the one extremum is at one. For $m\ge2$, distinct interior extrema give distinct positive zeros of the derivative of $v^mP(v)$, which is $v^{m-1}$ times a polynomial of degree $m-1$. Thus the last of the $m$ alternating extrema is at one.

For arbitrary $V$, interpolation of the monic weighted minimizer $P_\star$ gives $1\le M_m C(V)$. At its alternating extrema the summands in the leading coefficient identity have a common sign, so equality holds. This proves the design formula. At $m=2$, the minimizer is $v-a$; its interior weighted minimum is at $v=2a/3$, and alternation with $1$ gives the stated cubic.

For any deterministic adaptive strategy, use the all-zero transcript to determine which magnitudes it would query. The perturbed physical product with $P_\star/M_m$ in place of $P_V$ gives $|F_R(\sqrt v)|\le\eta$ simultaneously at every $v\in[0,1]$. It is therefore consistent with all decisions on that transcript, regardless of repeated magnitudes or an early stop. Its coefficient approaches $\eta/(2^kM_m)$ in the same calibration-slack limit. The fixed alternating design attains this order and leading constant.

## Sharp four-width reciprocity distance from two noisy paired readings {#ou-native-four-width-reciprocity-distance}

Take four positive widths and write their Cayley parameters as a sorted list $\tau_1\le\tau_2\le\tau_3\le\tau_4$ in $[-\tau_0,\tau_0]$, where $0<\tau_0<1$. Let $d_{\rm rec}$ be the bottleneck distance of this list to a sign-symmetric multiset. For a pair $V=(v_1,v_2)$ of distinct squared arc magnitudes in $(0,1]$, define

$$
C(V)=\sum_{i=1}^2 \frac{1}{v_i^2\prod_{j\ne i}|v_i-v_j|}.
$$

The largest reciprocity distance compatible with two zero readings of noise radius $\eta$ satisfies

$$
\lim_{\eta\downarrow0}\eta^{-1/3}
\sup_{\substack{|\tau_j|\le\tau_0\\ |F_R(\sqrt{v_i})|\le\eta,\ i=1,2}}
d_{\rm rec}
=\left(\frac{C(V)}{128}\right)^{1/3}.
$$

The smallest leading constant for any deterministic strategy using at most two paired queries is $(128M_2)^{-1/3}$, in the sense of the radius on its all-zero transcript. Here $M_2=\min_a\max_{v\in[0,1]}v^2|v-a|$. A fixed optimal design is $v_2=1,\ v_1=2a/3$, where $1-a=4a^3/27$.

### Four real roots

For sorted lists on the real line, the bottleneck distance is realized by matching in order. Hence the distance to a sign-symmetric multiset is exactly

$$
d_{\rm rec}=\tfrac12\max\{|\tau_1+\tau_4|,|\tau_2+\tau_3|\},
$$

because any symmetric list must be at least this distance away and the list $(\tau_i-\tau_{5-i})/2$ realizes equality. Put $\mu=(\sum_i\tau_i)/4$ and $t_i=\tau_i-\mu$. The centered list has the form

$$
(a-u,\,-a-v,\,-a+v,\,a+u),\qquad u\ge v\ge0,\quad u-v\ge2|a|.
$$

In particular its reciprocity distance is $|a|$, and translating back changes that distance by at most $|\mu|$. If $e_j$ denotes the $j$th elementary symmetric polynomial, direct multiplication gives $e_3(t)=2a(u^2-v^2)$, hence

$$
|e_3(t)|\ge 8|a|^3.
$$

Equality occurs at $v=0,\ u=2|a|$, for example the triple $(-a,-a,-a)$ with the fourth root $3a$ when $a>0$.

### Upper bound at fixed measurements

Since $A_R(v)=e_1(\tau)+e_3(\tau)v$, distinct sampling and the positive denominator bound imply $e_1(\tau)=O(\eta)$, $e_3(\tau)=O(\eta)$ and $|e_3(\tau)|\le C(V)\eta/16$. Translation changes $e_3$ by $2\mu e_2(t)+4\mu^3$, so $e_3(t)=O(\eta)$ on the fixed compact parameter interval. Consider a sequence on which the leading normalized distance is bounded below by a positive number. Then $|a|\gtrsim\eta^{1/3}$, and $u^2-v^2\lesssim\eta/|a|\lesssim\eta^{2/3}$. As $u-v\ge2|a|$, this yields $u+v=O(\eta^{1/3})$. All centered roots have that order. Thus $e_3(t)=e_3(\tau)+o(\eta)$ and $d_{\rm rec}=|a|+o(\eta^{1/3})$. The inequality for four real roots gives the desired upper leading constant. Sequences whose normalized distance tends to zero already satisfy it.

### Matching physical lower bounds

For any fixed polynomial $P(v)=p_0+p_1v$ with $p_1>0$, take a fixed $0<\delta<1$, put $h=\eta^{1/3}$ and $\mu=\eta(1-\delta)p_0/64$. Choose $a$ of order $h$ so that

$$
8a^3-12\mu a^2+4\mu^3=\eta(1-\delta)p_1/16 .
$$

After division by $h^3$, the left side with $a=h b$ converges uniformly for bounded $b$ to $8b^3$. The real root near $b=((1-\delta)p_1/128)^{1/3}$ exists by continuity and converges to that value. Set $\tau=(-a,-a,-a,3a)+\mu$. For small $\eta$ its entries belong to the allowed compact interval. Its elementary symmetric coefficients give

$$
A_R(v)=\eta(1-\delta)P(v)/16,\qquad
D_R(v)=\prod_j(1-\tau_j^2v)=1+O(\eta^{2/3})
$$

uniformly in $v\in[0,1]$. If $v_i^2|P(v_i)|\le1$, its zero observations are allowed, and its normalized distance tends to $((1-\delta)p_1/128)^{1/3}$.

For a fixed design, choose the sign-saturating interpolation polynomial from the [leading-coefficient problem](#ou-native-optimal-paired-arc-magnitudes), with $p_1=C(V)$, and let $\delta\downarrow0$. This proves the matching fixed-design lower bound. For any deterministic adaptive strategy use $P=P_\star/M_2$, where $P_\star=v-a$ is the weighted minimizer. Then $v^2|P(v)|\le1$ simultaneously at every magnitude. With fixed slack $\delta$ and small enough $\eta$, the same physical list produces the all-zero transcript whatever the queries and stopping decisions. Its leading coefficient $p_1=1/M_2$ yields the universal lower constant. The fixed two-point alternating design attains it by the preceding upper bound.

## Sharp reciprocity distance for any fixed even number of real widths {#ou-native-even-width-reciprocity-distance}

Fix $k=2m\ge4$ and $0<\tau_0<1$. Use the paired arc model with sorted Cayley parameters $\tau_j\in[-\tau_0,\tau_0]$. Write

$$
d_{\rm rec}(\tau)=\tfrac12\max_i|\tau_i+\tau_{k+1-i}|
$$

for the bottleneck distance to sign-symmetric multisets. The formula follows by ordered matching on the real line and the attaining sequence $(\tau_i-\tau_{k+1-i})/2$. Let

$$
\mathcal B_k=
\max\{d_{\rm rec}(t):t\in\mathbb R^k,
e_1(t)=e_3(t)=\cdots=e_{k-3}(t)=0,\ |e_{k-1}(t)|=1\}.
$$

The maximum exists, is finite and is positive. For $m$ fixed distinct squared arc magnitudes $V=(v_1,\ldots,v_m)\subset(0,1]$, the all-zero transcript under noise radius $\eta$ has sharp first-order reciprocity radius

$$
\lim_{\eta\downarrow0}\eta^{-1/(k-1)}
\sup_{\substack{|\tau_j|\le\tau_0\\|F_R(\sqrt{v_i})|\le\eta,\ i\le m}}
d_{\rm rec}(\tau)
=\mathcal B_k\left(\frac{C(V)}{2^k}\right)^{1/(k-1)}.
$$

Here $C(V)=\sum_i [v_i^m\prod_{j\ne i}|v_i-v_j|]^{-1}$. The best deterministic adaptive strategy using at most $m$ queries has the same leading constant as the fixed alternating design, namely

$$
\mathcal B_k(2^k M_m)^{-1/(k-1)},\qquad
M_m=\min_{\substack{P\text{ monic}\\\deg P=m-1}}\max_{[0,1]}v^m|P(v)|.
$$

The radius is the supremum on the all-zero transcript, including when a strategy depends on $\eta$. For $k=4$, the [four-real-root calculation](#ou-native-four-width-reciprocity-distance) gives $\mathcal B_4=1/2$, so the fixed-design formula reduces to $(C(V)/128)^{1/3}$.

For every even width count the [extremizer calculation](#ou-native-even-width-exact-extremizers) gives the geometric factor in terms of Chebyshev roots. At six and eight widths the factors simplify to $3/(2\cdot216^{1/5})$ and $(\sqrt7-1)/24^{3/7}$.

### A two-far-root argument

Write $P_\tau(z)=\prod_j(z-\tau_j)$. For $k$ even, the reflected multiset is the root multiset of $P_\tau(-z)$. Set $h=\eta^{1/(k-1)}$. Suppose $\tau$ belongs to a sequence in the fixed compact interval, all its odd elementary symmetric coefficients are $O(\eta)$, and $r=\max_j|\tau_j|$ satisfies $r/h\to\infty$. Passing to a subsequence, the sorted list $\tau/r$ converges to a list of maximal magnitude one. Each limiting odd coefficient vanishes: for odd $j\le k-1$,

$$
e_j(\tau/r)=O(h^{k-1}/r^j)=o(1).
$$

This follows from $h/r\to0$ and $h^{k-1-j}\le1$ for small $h$. The limit root polynomial is even, so its multiset is symmetric and at least one pair is nonzero. At any one distinct limiting root value there are at least two entries at other values. Indeed a nonzero value has multiplicity at most $k/2$, while a zero value has at most $k-2$.

Fix $\epsilon>0$, group consecutive roots of $P_\tau$ at gaps at most $2\epsilon h$, and enclose each group by a rectangle with real limits $\epsilon h$ beyond its outermost roots and imaginary limits $\pm\epsilon h$. Boundaries stay at distance at least $\epsilon h$ from all original roots. Each rectangle, divided by $r$, approaches a single limiting root value. Thus at least two factors in $P_\tau$ have magnitude at least $c r$ along that rectangle's boundary, with $c>0$ fixed along the subsequence. It follows that

$$
|P_\tau(z)|\gtrsim_\epsilon h^{k-2}r^2,\qquad
|P_\tau(z)-P_\tau(-z)|\lesssim\eta |z|\lesssim h^{k-1}r .
$$

The difference bound uses the compact parameter range and the small odd coefficients. The first bound eventually dominates the second since $r/h\to\infty$. Rouché's theorem puts equal numbers of original and reflected roots in each rectangle. Consequently $d_{\rm rec}(\tau)=O_k(\epsilon h)$. Since $\epsilon$ is arbitrary, $d_{\rm rec}(\tau)/h\to0$ on every such subsequence.

The same argument on the constraint set defining $\mathcal B_k$ shows that $d_{\rm rec}(t)\to0$ along any sequence with $r=\max_i|t_i|\to\infty$. Normalize by $r$ as above. The normalized even limit again has the two-far-root property. Use fixed-size $\epsilon$ rectangles and the exact difference $|P_t(z)-P_t(-z)|=2|z|$. The same comparison is now $c_\epsilon r^2$ versus $O(r)$. For positivity, start with a monic even polynomial with distinct nonzero real roots in opposite pairs. Adding a small nonzero multiple of $z$ preserves distinct real roots. Rescale those roots to make $|e_{k-1}|=1$. The resulting non-even polynomial has positive reciprocity distance. Thus the continuous distance attains its positive maximum on a bounded part of the closed constraint set.

### Fixed-design upper bound

Since $D_R(v)=\prod_j(1-\tau_j^2v)\le1$, the $m$ fixed zero observations imply $v_i^m|A_R(v_i)|\le\eta/2^k$, where

$$
A_R(v)=e_1(\tau)+e_3(\tau)v+\cdots+e_{k-1}(\tau)v^{m-1}.
$$

The fixed inverse Vandermonde matrix gives all these odd coefficients as $O(\eta)$, and Lagrange interpolation gives $|e_{k-1}(\tau)|\le C(V)\eta/2^k$. For sequences whose normalized distance has positive lower bound, the two-far-root argument forces $r=O(h)$. Extract a subsequential limit of $\tau/h$. Its odd coefficients up to $k-3$ vanish, since dividing their bounds by $h^j$ gives $O(h^{k-1-j})$. Its leading odd coefficient has magnitude at most $C(V)/2^k$. If that coefficient vanishes, the limit multiset is symmetric. Otherwise scale to the defining constraint of $\mathcal B_k$. This gives the required upper constant on every subsequence and hence for the full supremum.

### Real-root approximation and matching lower bounds

A maximizing shape for $\mathcal B_k$ may have repeated roots. It can be approximated by distinct real-root shapes preserving all its odd coefficients. For a real-rooted polynomial $P$, $P+cP'$ with real $c\ne0$ is real-rooted and changes a multiplicity $s$ at an old root to $s-1$. Its other roots are simple: away from the old roots their equation is $P'/P=-1/c$, and the sum of reciprocal differences is strictly decreasing, with one crossing in each interior gap and one in a complementary exterior interval. Applying $1-\lambda^2\partial_z^2=(1-\lambda\partial_z)(1+\lambda\partial_z)$ repeatedly removes all multiplicities after at most $k$ factors of this form. This operator preserves parity and fixes the odd part $\pm z$. With $\lambda\downarrow0$ the resulting roots tend to the original roots, all remain real, and the odd coefficient constraints are unchanged.

Choose fixed design polynomial $B(v)=\sum_{j=0}^{m-1} b_jv^j$ with $v_i^m|B(v_i)|\le1$, $b_{m-1}=C(V)>0$. It is the sign-saturating interpolation polynomial. Fix a slack $\delta\in(0,1)$. Reflect the approximating real-root shape if necessary and scale it so that its only nonzero odd coefficient is $e_{k-1}=(1-\delta)b_{m-1}/2^k$. Its distance can be made arbitrarily close to $\mathcal B_k[(1-\delta)b_{m-1}/2^k]^{1/(k-1)}$. Keep the even coefficients of its monic polynomial and change each odd elementary symmetric coefficient of order $2j+1<k-1$ to

$$
(1-\delta)b_j h^{k-2-2j}/2^k .
$$

These changes tend to zero. Since the reference roots are distinct and real, the perturbed polynomial retains distinct real roots, which converge to them. Multiplying the roots by $h$ gives actual parameters $\tau$ in the compact allowed interval with

$$
A_R(v)=\eta(1-\delta)B(v)/2^k,\qquad
D_R(v)=1+O(h^2)
$$

uniformly in $v\in[0,1]$. The exact paired formula consequently makes all the assigned zero replies legal for small $\eta$. The distance divided by $h$ tends to the chosen shape's distance. Taking the shape approximation and $\delta$ sufficiently small proves the fixed-design lower bound.

For an arbitrary deterministic adaptive strategy, replace $B$ by $P_\star/M_m$, the monic weighted minimizer divided by its weighted norm. This has leading coefficient $1/M_m$ and $v^m|B(v)|\le1$ for every $v\in[0,1]$. The same fixed physical list permits the all-zero transcript along all allowed queries, including repeats and early stopping. The lower bound is uniform over the strategies. The fixed alternating design has $C(V)=1/M_m$ and attains the constant by the fixed-design upper bound.

### Exact extremizers for every even width count {#ou-native-even-width-exact-extremizers}

Every maximizing list for $\mathcal B_{2m}$ has $m$ distinct nonzero roots. In increasing order of absolute value the multiplicities are $3,2,\ldots,2,1$ and the signs alternate. Normalize the largest magnitude to one and put $p=(2m-1)^{-2}$, $h=(1-p)/4$, $b=(1+p)/2$. The squared magnitudes are $p$, $1$ and the $m-2$ interior roots in $(p,1)$ of

$$
U_{m-1}\!\left(\frac{x-b}{2h}\right)
 +\frac{m}{m-1}U_{m-2}\!\left(\frac{x-b}{2h}\right),
$$

where $U_j$ denotes the Chebyshev polynomial of the second kind. Sort the resulting list $t^\star$. The two sign choices give reflected lists. The exact geometric constant is

$$
\mathcal B_{2m}
=\frac{d_{\rm rec}(t^\star)}
 {\big(2\sqrt{m/(m-1)}\,h^{m-1/2}\big)^{1/(2m-1)}}.
$$

This also gives algebraicity of $\mathcal B_{2m}$. The extremal root collision is determined by the vanishing odd moments and a polynomial Pell identity.

#### The odd-moment equations and the number of distinct roots

Write the monic polynomial of a feasible root list as $P(z)=A(z^2)+cz$, with $c=-e_{2m-1}\ne0$. A nonzero root and its negative cannot both occur since $P(-z)-P(z)=-2cz$. Zero is simple since $P'(0)=c$. Denote the distinct roots by $a_i$, their multiplicities by $n_i$ and their distinct squares by $x_i$. For either fixed sign of $e_{2m-1}$, Newton's identities identify the constraints with

$$
\sum_i n_i a_i x_i^j=0\quad(0\le j\le m-2),\qquad
\sum_i n_i a_i x_i^{m-1}=\mu,\quad \mu=(2m-1)e_{2m-1}.
$$

At each odd degree, terms containing a smaller odd coefficient or odd power sum vanish, which gives the equivalence by induction. There are at least $m$ nonzero distinct values. With fewer, the lowest homogeneous moments form an invertible Vandermonde system on the nonzero weights $n_i a_i$, forcing $\mu=0$.

At a maximizer choose an opposite pair attaining the positive maximum absolute sum. If there are at least $m+2$ distinct values, choose $m$ other values as variables for the implicit function theorem. The Jacobian on those values has entries $(2j+1)n_i x_i^j$ and is invertible by the distinct squares. Move a selected value in either direction while solving for those $m$ other values. The signed order and multiplicities persist, so in one direction the selected absolute sum increases. This also excludes a pair using the same value twice when the total number of distinct values is $m+1$.

Suppose there are $m+1$ distinct values and set $D_i=\prod_{\ell\ne i}(x_i-x_\ell)$. The leading coefficients in the Lagrange interpolation of $X^j$ give $\sum_i x_i^j/D_i=0$ for $j<m$ and one for $j=m$. The weight equations and the one-dimensional nullspace give $n_i a_i=\mu(x_i-\lambda)/D_i$ for some real $\lambda$. The tangent vector to the moment constraints has components $v_i=1/(n_iD_i)$. For two distinct values $a_i,a_j$ in an active opposite pair, stationarity gives $v_i+v_j=0$. If both are nonzero, multiplying by the nonzero factors $x_i-\lambda,x_j-\lambda$ yields $(a_i+a_j)(a_ia_j-\lambda)=0$. Hence $a_ia_j=\lambda$. If one is zero then the weight formula already gives $\lambda=0$.

#### Multiplicities from the odd moments

For the distinct nonzero roots $\epsilon_i r_i$, take $0<r_1<\cdots<r_s$ and $\epsilon_i=\pm1$. The integer-valued function $g(t)=\sum_{r_i>t}\epsilon_i n_i$ on $(0,r_s)$ satisfies $\int_0^{r_s}g(t)t^{2j}\,dt=0$ for $0\le j\le m-2$ by integrating each step. After zero intervals are omitted, $g$ has at least $m-1$ sign changes. With fewer, place one root in the squared variable at each sign change, using a boundary or a point of the intervening zero interval. A sign choice makes the resulting polynomial of degree at most $m-2$ agree in sign with $g$ on its nonzero intervals, contradicting the vanishing integral.

Write its successive levels as $g_1,\ldots,g_s$, with $g_{s+1}=0$. Then $g_i-g_{i+1}=\epsilon_i n_i$. When $s=m$, all $m$ levels are nonzero and alternate, and the total nonzero multiplicity is $|g_1|+2\sum_{i=2}^m|g_i|$. Without a zero root this forces magnitudes $2,1,\ldots,1$ and multiplicities $3,2,\ldots,2,1$. With a simple zero root it forces all level magnitudes to equal one and gives nonzero multiplicities $2,\ldots,2,1$.

Consider $m+1$ nonzero distinct values. The total variation through the terminal zero equals $2m$. Alternation of all $m+1$ nonzero levels would require at least $2m+1$. If all levels are nonzero, precisely one adjacent pair shares a sign. The baseline variation of $m$ alternating unit sign runs is $2m-1$. A run of distinct magnitudes $u,v$ after the first contributes $u+|u-v|+v=2\max(u,v)$, counting each opposite-sign edge as the sum of its endpoint magnitudes. Its excess over a unit run is at least two. The duplicated sign run must therefore be first, with $|u-v|+v\le2$, forcing $u=2,v=1$. The other magnitudes are one, giving multiplicities $1,2,\ldots,2,1$.

If there is a zero level, the other $m$ levels alternate. An initial zero yields variation $2\sum_{g_i\ne0}|g_i|$, so each nonzero level magnitude is one and again the root multiplicities are $1,2,\ldots,2,1$. An interior zero preserves the variation of the alternating nonzero sequence. Its first magnitude is two and the others are one. The split jump across zero makes two successive signed roots agree in sign, so $n_i a_i=\mu(x_i-\lambda)/D_i$ forces $\lambda>0$, since the signs of $D_i$ alternate with $x_i$. The first level gives a majority of $m+1$ entries and a minority of $m-1$. Only the central opposite pair has matching signs. The value of smallest magnitude has the majority sign. Its multiplicity is two if the zero level immediately follows the first level, and three otherwise. For a positive majority the central pair consists of the first two positive entries, both copies of this value. Reflection gives the same conclusion for a negative majority. Since $\lambda>0$ forces an active pair to have matching signs and an active pair must use distinct values, the interior-zero case is impossible. The remaining case without zero has multiplicities $1,2,\ldots,2,1$.

#### The squared polynomial

In each remaining case, for suitable endpoints $p<q$ and a monic polynomial $B$ of degree $m-1$,

$$
A(x)^2-c^2 x=(x-p)(x-q)B(x)^2 .
$$

This follows by multiplying $P(z)P(-z)$ with $x=z^2$. For $m$ distinct values, $p,q$ are the least and greatest squares, and $B$ has a root at $p$ and $m-2$ inside $(p,q)$. For $m+1$ values without zero, the endpoints are the least and greatest squares and all roots of $B$ are interior. For $m+1$ values including zero, $p=0$, $q$ is the greatest square, and all roots of $B$ are interior.

Put $h=(q-p)/4$, $b=(p+q)/2$, $x(w)=b+h(w+w^{-1})$, $S(w)=h(w-w^{-1})$. The Laurent polynomial $G(w)=A(x(w))+S(w)B(x(w))$ has highest exponent $m$ with coefficient $C=2h^m$. It satisfies $G(w)G(w^{-1})=c^2x(w)$. If $\ell$ is the lowest exponent of $G$, the highest exponent of this product is $m-\ell$, with a nonzero coefficient from the two endpoint exponents. Thus $\ell=m-1$ and $G(w)=Cw^{m-1}(w+\kappa)$, where coefficient comparison gives $c^2h=C^2\kappa$ and $b/h=\kappa+\kappa^{-1}$. In particular $\kappa>0$. Adding and subtracting the Laurent expressions gives, with $y=(x-b)/(2h)$,

$$
A(x)=C[T_m(y)+\kappa T_{m-1}(y)],\qquad
B(x)=h^{m-1}[U_{m-1}(y)+\kappa U_{m-2}(y)],\qquad
|c|=2\sqrt{\kappa}\,h^{m-1/2}.
$$

Here $T_j$ denotes the Chebyshev polynomial of the first kind. When $B(p)=0$, the equalities $x'(-1)=S(-1)=0$ give $G'(-1)=0$. Hence $\kappa=m/(m-1)$, and $b/h=\kappa+\kappa^{-1}$ yields $p/q=(2m-1)^{-2}$. When all roots of $B$ are interior, its sign at $p$ is $(-1)^{m-1}$, so $U_j(-1)=(-1)^j(j+1)$ gives $\kappa<m/(m-1)$. If $p=0$, $b/h=2$ gives $\kappa=1$.

#### Excluding the remaining extra-root cases

When $m+1$ values occur, $H(x)=2xA'(x)-A(x)$ has the factorization $H(x)=(2m-1)(x-\lambda)B(x)$. Indeed, $H(z^2)=zP'(z)-P(z)$ vanishes at each nonzero root to order one less than its multiplicity, giving the factor $B$. For the remaining root, Lagrange interpolation gives $p_{2m+1}=\mu(\sum_i x_i-\lambda)$, where $p_j=\sum_i n_i a_i^j$. Here $\sum_i x_i^{m+1}/D_i=\sum_i x_i$ by reducing $X^{m+1}$ modulo $\prod_i(X-x_i)$. Newton's identity gives $p_{2m+1}=-(2m+1)e_2e_{2m-1}$ from the lower odd constraints and $p_2=-2e_2$. The coefficient of $x^{m-1}$ in $H$ is $(2m-3)e_2$. Using $\sum_i n_i x_i=-2e_2$ shows that its remaining root is $\sum_i x_i+(2m+1)e_2/(2m-1)=\lambda$.

In both extra-root cases the smallest root of $B$ is $x=b-2h\cos\phi$ with $0<\phi<\pi/m$. At $y=-1$ the Chebyshev combination has sign $(-1)^{m-1}$. At $y=-\cos(\pi/m)$ only the $U_{m-2}$ term survives and has sign $(-1)^{m-2}$. All roots are interior, so the first root lies in this interval. Its equation is $\sin(m\phi)=\kappa\sin((m-1)\phi)$. Thus

$$
\sqrt{x/q}=\frac{|1-\kappa e^{i\phi}|}{1+\kappa}
=\frac{\sin\phi}{\sin((m-1)\phi)+\sin(m\phi)}
>\frac1{2m-1}.
$$

The middle equality uses $\sin((m-1)\phi)-e^{i\phi}\sin(m\phi)=-e^{im\phi}\sin\phi$. The strict bound follows by expressing $\sin(j\phi)/\sin\phi$ as the sum of $j$ unit complex numbers, with strict inequality in absolute value for $j\ge2$ in this interval.

With no zero, the squared identity at $0$ gives $|A(0)/B(0)|=\sqrt{pq}$, so $H(0)=-A(0)$ gives $|\lambda|=\sqrt{pq}/(2m-1)$. The product of any two distinct magnitudes is at least $\sqrt{p x}$, greater than $|\lambda|$. With zero, every active pair must use zero since its product equals $\lambda=0$. At zero the denominator satisfies $|D_0|=q|B(0)|=4h^m$. Because $n_iD_i=\mu a_i$ for each nonzero value, tangent cancellation with zero would require $|a_i|=|D_0|/|\mu|=\sqrt q/(2m-1)$. This is less than the smallest nonzero magnitude. Thus neither extra-root case can maximize.

The previously proved positive attainment now forces exactly $m$ distinct roots. Their squared polynomial determines the unique normalized values and the sign of $c$ determines reflection. The multiplicity and sign description follows from the tail levels. Scaling to $|c|=1$ gives the displayed exact constant and all its equality cases.

#### Six and eight widths {#ou-native-six-width-reciprocity-distance}

For $m=3$ the magnitudes in increasing order are $1/5,4/5,1$. After rescaling and reflection the extremizer is $(-5,-1,-1,-1,4,4)$, with $d_{\rm rec}=3/2$ and $|e_5|=216$. Thus $\mathcal B_6=3/(2\cdot216^{1/5})$.

For $m=4$, the Chebyshev combination is $(y+1)(24y^2-8y-4)/3$. The two interior magnitudes are $r_2=(2\sqrt7-1)/7$ and $r_3=(2\sqrt7+1)/7$. The full list can be written $(-1,-r_2,-r_2,1/7,1/7,1/7,r_3,r_3)$. The largest absolute opposite sum is $r_2-1/7$, since $r_2>3/5$ and $4/5<r_3<1$. The root coefficient has $7|e_7|^{1/7}=24^{3/7}$ from the formula for $|c|$. This gives $\mathcal B_8=(\sqrt7-1)/24^{3/7}$.

#### Extremizing widths and readings {#ou-native-paired-width-extremizing-readings}

Fix a design $V$ and write $h=\eta^{1/(k-1)}$, $L=(C(V)/2^k)^{1/(k-1)}$. Suppose a sequence of zero-compatible lists attains the leading radius, so $d_{\rm rec}(\tau)/h\to L\mathcal B_k$. Then $\tau/h$ approaches the two reflected Chebyshev extremizers scaled to $|e_{k-1}|=L^{k-1}$. The true paired readings have magnitudes $\eta(1+o(1))$ at every node and have alternating signs in increasing node order for sufficiently small $\eta$.

Indeed, the two-far-root argument forces $\tau/h$ to stay bounded. Each limit has lower odd coefficients zero and $|e_{k-1}|\le L^{k-1}$. Since its distance is $L\mathcal B_k>0$, homogeneity forces equality in this coefficient bound. The equality classification then determines every limit, giving the stated approach to the two extremizers.

Write $\gamma_i=[v_i^m\prod_{j\ne i}(v_i-v_j)]^{-1}$ and $\alpha_i=2^k v_i^m A_R(v_i)/\eta$. The zero-compatible constraints give $|\alpha_i|\le D_R(v_i)\le1$ and interpolation gives $2^k e_{k-1}(\tau)/\eta=\sum_i\gamma_i\alpha_i$. Its absolute value tends to $C(V)=\sum_i|\gamma_i|$. For $s=\operatorname{sgn}(e_{k-1}(\tau))$, the deficit is $\sum_i|\gamma_i|(1-s\,\operatorname{sgn}(\gamma_i)\alpha_i)$, a sum of nonnegative terms that tends to zero. Thus each $\alpha_i=s\,\operatorname{sgn}(\gamma_i)+o(1)$. As $D_R(v_i)\to1$, the response formula gives $F_R(\sqrt{v_i})/\eta=-s\,\operatorname{sgn}(\gamma_i)+o(1)$. The signs of the interpolation factors alternate.

#### Logarithmic distance between physical widths {#ou-native-paired-log-width-distance}

In physical coordinates use the bottleneck distance in $\log r$ to reciprocal width lists. Ordered matching gives

$$
d_{\log}(R)=\tfrac12\max_i|\log r_i+\log r_{k+1-i}| .
$$

A closest list in the same width band has entries $\sqrt{r_i/r_{k+1-i}}$. The logarithm is increasing, reciprocity acts as negation, and the attaining logarithms are the half-differences of the ordered logarithms.

For fixed $V$ the sharp leading radius in this metric is $2L\mathcal B_k$. Indeed, $\log r_i=2\operatorname{artanh}\tau_i$ and the mean value theorem give $d_{\log}\le 2d_{\rm rec}/(1-\tau_0^2)$. Any sequence with $d_{\log}/h$ bounded away from zero therefore lies in the concentration regime $\max_i|\tau_i|=O(h)$, where $d_{\log}=2d_{\rm rec}+O(h^3)$. This gives the upper constant, and the concentrating lower construction attains it. For deterministic adaptive designs the universal lower construction also has $\max_i|\tau_i|=O(h)$ and the fixed alternating design attains the upper bound. Thus the optimal adaptive constant in logarithmic distance is twice the optimal one in Cayley distance.

#### The optimal constant as the number of widths grows {#ou-native-large-even-width-design}

Put $N=2m-1$ and let $\rho$ be the unique solution of $\tan\rho=\rho$ in $(\pi,3\pi/2)$. The geometric factor and the optimal leading constant $K_m=\mathcal B_{2m}(2^{2m}M_m)^{-1/N}$ satisfy

$$
N\mathcal B_{2m}\longrightarrow \sqrt{1+\rho^2}-1,\qquad
N K_m\longrightarrow \frac{8}{3\sqrt3}\big(\sqrt{1+\rho^2}-1\big).
$$

The coefficient $K_m$ is obtained by taking the small-noise limit at fixed $m$ before allowing $m$ to grow.

Write the extremal magnitudes as $0<r_1<\cdots<r_m=1$. Start with the outer pair in the signed sorted list and work inward. The unique outermost magnitude $r_m$ pairs with one copy of $r_{m-1}$. Its other copy then pairs with one of $r_{m-2}$, continuing until $r_2$ pairs with one of the three copies of $r_1$. The two remaining copies form the middle pair. Hence $2d_{\rm rec}(t^\star)=\max(2r_1,r_{j+1}-r_j:1\le j<m)$.

In the Chebyshev expression put $y=-\cos\phi$ and $u=N\phi/2$. The magnitudes are values of $r(u)=\sqrt{N^{-2}+(1-N^{-2})\sin^2(u/N)}$. The endpoints correspond to $u=0,N\pi/2$. The interior equation $\sin(m\phi)=\frac{m}{m-1}\sin((m-1)\phi)$ gives $\tan u=N\tan(u/N)$ on $0<u<N\pi/2$, since $\cos(\phi/2)>0$ and the equation rules out $\cos u=0$. For each $j=1,\ldots,m-2$ there is a solution $u_j\in(j\pi,(j+1/2)\pi)$, by the sign at the left endpoint and the pole at the right. Their count exhausts the $m-2$ interior roots.

The phase $u_j-j\pi$ is at least $\arctan\pi$, since $N\tan(u_j/N)\ge u_j\ge\pi$. It is less than $\pi/2$, and the upper endpoint has phase $\pi/2$ at index $m-1$. All $u$-gaps after the first are at most $C=3\pi/2-\arctan\pi$. The derivative of $r$ lies in $[0,1/N]$, because $r(u)\ge\sqrt{1-N^{-2}}\sin(u/N)$. All later magnitude gaps are therefore at most $C/N$.

On $[\pi,3\pi/2]$ we have uniform convergence $N\tan(u/N)\to u$ as $N\to\infty$. The pole and the left endpoint cannot be limit points of $u_1$, and $\tan u-u$ increases strictly in the open interval. Thus $u_1\to\rho$ and $N(r(u_1)-r(0))\to\sqrt{1+\rho^2}-1$. This limit exceeds $2$ and $C$. For the strict comparison, $\rho>3\pi/2-1/3$ follows from $\rho=\pi+\arctan\rho$ and $\pi>3$. Also $C<22/7+1/3$. The rational inequality $1+(3\cdot157/100-1/3)^2>(1+22/7+1/3)^2$, with $157/50<\pi$, gives the conclusion. For all sufficiently large $m$, the first gap gives the bottleneck distance. Finally, $|e_{2m-1}(t^\star)|^{1/N}=(2\sqrt{m/(m-1)})^{1/N}\sqrt{(1-N^{-2})/4}\to1/2$. This proves the geometric limit.

To obtain the optimal design limit, let $n=m-1$ and let $J_m$ be the minimum of $\|x^mP\|_{L^2([0,1])}$ over monic degree-$n$ polynomials. The polynomial

$$
Q_n(x)=\frac{x^{-2m}}{n!}\frac{d^n}{dx^n}\big[x^{2m+n}(x-1)^n\big]
$$

has leading coefficient $L=\binom{2m+2n}{n}$. Integration by parts $n$ times against lower-degree polynomials gives orthogonality for weight $x^{2m}$. The bracket has zeros of order at least $n$ at both endpoints, so the boundary terms vanish. Integrating against $Q_n$ itself gives $\int_0^1 x^{2m}Q_n(x)^2\,dx=L\int_0^1 x^{2m+n}(1-x)^n\,dx=1/(2m+2n+1)$. Therefore the monic minimizer is $Q_n/L$ and $J_m=1/(\sqrt{4m-1}\binom{4m-2}{m-1})$.

For any polynomial $R$ of degree at most $N$ on $[0,1]$, Markov's inequality gives $\|R'\|_\infty\le2N^2\|R\|_\infty$. Within distance $1/(4N^2)$ of a maximizer of $|R|$, its absolute value is at least half the maximum. The neighborhood inside $[0,1]$ has length at least $1/(4N^2)$, even at an endpoint. Thus $\|R\|_\infty\le4N\|R\|_2$. Applying this to $R=x^mQ_n/L$ and using $\|R\|_2\le\|R\|_\infty$ gives $J_m\le M_m\le4NJ_m$. Stirling's formula gives $M_m^{1/N}\to\sqrt{27}/16$. Together with $2^{2m/N}\to2$, this yields the stated limit for $K_m$.

#### Sharp testing separation with bounded errors {#ou-native-paired-reciprocity-testing}

Fix $m\ge2$, the same Cayley range, and an error probability budget $0\le\beta<1/2$. Test sign symmetry against $d_{\rm rec}(\tau)\ge\delta$ using at most $m$ paired readings. At amplitude $\sqrt v$ the answer is $F_\tau(\sqrt v)+e(v)$, where $e$ is any function bounded by $\eta$ and chosen independently of the test's random coins. Let $\delta_\star(\eta,\beta)$ be the infimum of the positive separations admitting a test with each error probability at most $\beta$ uniformly. For deterministic or randomized adaptive queries, the sharp limit is

$$
\lim_{\eta\downarrow0}\eta^{-1/(2m-1)}\delta_\star(\eta,\beta)
=2^{1/(2m-1)}K_m.
$$

For the upper bound, use the $m$ optimal fixed alternating amplitudes and accept sign symmetry if each received reading has magnitude at most $\eta$. The paired readout is zero on sign-symmetric lists, so all null answers pass. An accepted candidate satisfies $|F_\tau(\sqrt{v_i})|\le2\eta$ at each fixed amplitude by the triangle inequality. All separations strictly larger than the radius of this feasible set admit a zero-error test. The fixed-design radius at budget $2\eta$ has the stated leading coefficient.

For the lower bound, use the uniform all-zero-transcript construction at budget $2\eta$. For every $\varepsilon>0$ and sufficiently small $\eta$, it gives one $\tau^\eta$ with $|F_{\tau^\eta}(\sqrt v)|\le2\eta$ simultaneously for all $v$, and $d_{\rm rec}(\tau^\eta)\ge(K_m-\varepsilon)(2\eta)^{1/(2m-1)}$. Take any null list and give it the fixed error function $F_{\tau^\eta}(\sqrt v)/2$. Give the alternative the opposite error function. Both budgets are valid and yield identical responses at every permitted amplitude. For each random seed the query sequence and decision agree, including repeated queries and early stopping. The two error probabilities sum to one, so both cannot be at most $\beta$. This proves the matching lower limit.

The midpoint construction uses prechosen error functions. The upper bound only needs the magnitude bound per reading. The same limit therefore holds if an error is allowed to depend on the previous queries and answers.

For separation measured in [logarithmic distance](#ou-native-paired-log-width-distance), the sharp constant is $2^{1+1/(2m-1)}K_m$. The acceptance rule uses the fixed-design logarithmic radius at budget $2\eta$. In the indistinguishability construction the alternatives have $\max_i|\tau_i|=O(\eta^{1/(2m-1)})$, so their logarithmic distance is twice their Cayley distance to leading order.

Conditional averages over separated bands preserve the sharp paired-width law and apply to the finite-scale zeta spectrum. [Spectral-band readings](appendix-g-paired-reciprocity-spectral-bands.md#ou-native-paired-reciprocity-spectral-bands)
