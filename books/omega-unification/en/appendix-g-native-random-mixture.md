# Encoding Order for a Mixture of Native Addresses and Randomized Preparation {#ou-native-random-mixture}

**MODEL / ARGUED** When preparation usually follows the deterministic address and occasionally uses the randomized law, observation order still changes the compression rate. At zero mixing the two orders are exactly equivalent. Exact one-sided and bilateral records have a quadratic mixing coefficient above the one-mark sign threshold, while the seed-fidelity record has a linear native direction. This page first proves these concrete cases, then gives a complete classification for [arbitrary address partitions](#ou-native-mixture-partitions). Native scores are nonnegative everywhere exactly when every coordinate in each fiber is fixed or exactly balanced. Otherwise every fixed finite budget has linear loss under Haar phases with fixed positive two-mark mass. Within the nonnegative class, the exact one-bit record has a cubic coefficient. The classification uses probability-aware bins and requires no globally bounded score density. The record table, counts, and risk bounds for the original [purely randomized preparation](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk) continue to apply.

## The mixture experiment and its zero endpoint {#ou-native-mixture-experiment}

Fix $0<a<1$ and keep the six primes $(2,3,5;7,11,13)$, $u_j=\gamma\log p_j\bmod2\pi$, $x_j=\cos u_j$, and $\beta=a/6$. The deterministic selector is $s_0(u)=\operatorname{sign}x$, taking a zero coordinate positive, as in the [native six-prime address](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3). Each trial independently draws from the same ordinate law and draws a hidden $\operatorname{Bernoulli}(t)$ coin, $0\le t\le1$. The coin law is common to both hypotheses. A zero selects $s=s_0(u)$ under both hypotheses. A one uses the original affine randomized preparation. Thus

$$
P_i(s\mid u)=(1-t)\boldsymbol1_{\{s=s_0(u)\}}
+\frac{t}{64}(1+i\beta s\cdot x),\qquad i=0,1.
$$

A positive sign still gives divisor bit $1$, and the gate is $(1+A)q(1-B)/4$. The right address signs are $B$, while the right factor has imaginary part $-B$. Fix one visible record throughout an experiment, choosing the left trigram, right trigram, or full bilateral sign tuple. Its active dimension is $d=3$ or $6$, and $n=2^d$. Below, $x$ contains only these active coordinates. Put $y_0=\operatorname{sign}x$ and $z_y=\beta y\cdot x$. Then

$$
\begin{aligned}
w_y(x)&=P_0(Y=y\mid x)=(1-t)\boldsymbol1_{\{y=y_0\}}+t/n,\\
r_y(x)&=\frac{P_1(Y=y\mid x)}{P_0(Y=y\mid x)}
=\begin{cases}1+z_y,&y\ne y_0,\\1+h z_y,&y=y_0,\end{cases}\\
h&=\frac{t}{n(1-t)+t}\le t.
\end{aligned}
$$

Use the ratio formula initially for $t>0$. A native match means $y=y_0(x)$, including when the randomized branch drew that address. Its score is $z_{y_0}=\beta\sum_j|x_j|\ge0$. Neither encoder nor receiver reads the hidden coin. Since the conditional address laws depend only on active $x$, conditional averaging reduces ordinate kernels to $Q(\ell\mid x)$ or $Q(\ell\mid x,y)$ without changing either output law.

Keep the original independent retention and observed count $J$. Allow $J\sim\operatorname{Bin}(K,p)$ with $Kp\le\Lambda$, or $J\sim\operatorname{Pois}(\lambda)$ with $\lambda\le\Lambda$. The count law is common to both hypotheses and independent of the retained iid marks. Use the same common kernel independently at each mark, with fresh private randomness. Pre-address and post-address kernels encode before and after seeing $Y$, respectively. The receiver always sees $(Y,\ell)$. All risks are optimal equal-prior Bayes error probabilities. The full benchmark remains $(\gamma,Y)$ with exactly the same $Y$. Write $\Delta^o_{h,L}(t)$ and $\Delta^o_{T,L}(t)$ for optimal label risk minus full risk under Haar phases and the actual cutoff roster. Both use the same actual count law. The subscript $h$ denotes Haar, and the ratio formula above defines the scalar $h$.

At $t=0$, the hypotheses agree trial by trial. Every count and label budget has risk $1/2$ and gap zero. The two orders also simulate each other exactly. The pre-address encoder computes $y_0$ from $\gamma$ and calls any post-address kernel $Q(\ell\mid\gamma,y_0)$. The reverse simulation ignores the early disclosure of $Y$. This holds for both actual rosters and Haar phases.

For $t>0$, the one-mark conditional total variation is

$$
\operatorname{TV}\bigl(P_0(Y\mid x),P_1(Y\mid x)\bigr)
=\frac{t}{2n}\sum_y|z_y|.
$$

Direct subtraction gives $P_1-P_0=t z_y/n$, without conditioning again on the hidden branch. The full one-mark risk is therefore $1/2-t\,\mathbb E\sum_y|z_y|/(4n)$. Tensorization of total variation gives the common upper bound $C_a\mathbb E[J]t$ for every label risk gap.

## The one-mark threshold and uniform risk bounds {#ou-native-mixture-rates}

Let $N_d$ be the number of open chambers of the central hyperplane arrangement $y\cdot x=0$, $y\in\{-1,1\}^d$, in $\mathbb R^d$. Every chamber meets $(-1,1)^d$. Choose $y=(1,b)$ from each pair $\{y,-y\}$. Chamber sign vectors are precisely strict affine threshold truth tables on $d-1$ binary inputs. Thus $N_3=14$ and $N_6=94572$, the entries at $2$ and $5$ of [OEIS A000609](https://oeis.org/A000609). These numerical values are used as enumerated threshold-function counts.

Define

$$
L_*^{\rm pre}=N_d,\qquad L_*^{\rm post}=2,\qquad
q_{\rm pre}=2/d,\qquad q_{\rm post}=2.
$$

**Uniform estimates.** For fixed $a,d,\Lambda$, there are positive constants $c,C,C_0$ such that, simultaneously for all $0<t\le1$ and $L\ge L_*^o$,

$$
\begin{aligned}
c\,\Pr(J=2)t^2L^{-q_o}
&\le\Delta^o_{h,L}(t)\le Ct^2L^{-q_o},\\
t^2\Pr(J=2)\bigl(cL^{-q_o}-C\rho_T^2\bigr)
&\le\Delta^o_{T,L}(t)
\le Ct^2\bigl(L^{-q_o}+\rho_TL^{-q_o/2}\bigr),\\
\rho_T&=C_0/\log T.
\end{aligned}
$$

The second line uses the existing classical RH and Landau inputs and requires sufficiently large $T$, chosen independently of $t,L$. Constants may depend on the fixed primes and record, but not on the kernel, $t,L,K,p$. For $J\sim\operatorname{Pois}(\lambda)$, $0<\lambda<\infty$, the probability $\Pr(J=2)=e^{-\lambda}\lambda^2/2>0$. The Haar gap is therefore uniformly $\Theta_{a,d,\lambda}(t^2L^{-q_o})$. In particular, this gives the sharp exponents at every fixed positive mixing proportion.

The threshold is the minimum alphabet preserving Haar one-mark Bayes risk exactly. For each fixed $L<L_*^o$, there is $c_{a,d,L}>0$ such that

$$
c_{a,d,L}\Pr(J=1)t\le\Delta^o_{h,L}(t)\le C_{a,\Lambda}t.
$$

The same lower bound holds at sufficiently large finite height after reducing its constant. For Poisson counts, $\Pr(J=1)=e^{-\lambda}\lambda>0$. Thus a fixed budget below threshold has gap $\Theta(t)$ as $t\downarrow0$, while above threshold the gap is $\Theta(t^2L^{-q_o})$. The quadratic coefficient cannot extend to every label budget. If the count law has no one-mark or two-mark mass, the corresponding stated lower bound can be zero.

### Proof of the threshold

The one-mark optimal decision is determined by the sign of $z_y$, also at native matches. A post-address kernel needs two labels to retain that sign. One label merges open sets of positive and negative scores for any fixed $y$, strictly losing total variation.

A pre-address kernel can report its chamber, determining all score signs at once. At a boundary point choose any chamber whose closure contains that point. Every nonzero score retains its sign, while a zero score contributes nothing to risk.

Conversely, choose a small closed interior box in each of $L+1$ different chambers, with all scores bounded away from zero. Each has positive Haar mass. For each box separately, choose a label that receives at least $1/L$ of that box's mass under the randomized pre-address kernel. With $L+1$ boxes and at most $L$ labels, two boxes have the same chosen label, and some row $y$ has opposite score signs on them. In that output cell, the positive and negative signed masses are each at least $c_{a,d,L}t$. Strict loss in the triangle inequality gives a one-mark risk gap of the same order. The post-address one-label case is identical. Other counts have nonnegative losses, so multiply by the actual $\Pr(J=1)$. At finite height, shrink these boxes and use the bounded jitter below to retain a uniform positive mass.

## A complete upper-bound construction {#ou-native-mixture-upper}

First work under Haar. Coordinate orthants and a native-match flag help at high resolution, although they are not part of the minimal one-mark threshold above. Take $M\ge1$ and $\delta=1/M$. For each score retain its sign, an ordinary interval of width at most $\delta$, and an interval of width at most $\delta$ for the transform

$$
v_h(z)=\frac{z}{h+|z|},\qquad
\frac{d z}{d v_h}=\frac{(h+|z|)^2}{h}.
$$

Before the address, also retain the coordinate orthant and use these intervals for all $n$ sign rows. Each interval boundary is an affine hyperplane $y\cdot x=c$. There are $O_d(M)$ hyperplanes and hence at most $C_dM^d$ cells in fixed dimension. After the address, retain only the current score intervals and native-match flag, using at most $C_dM$ cells. Ordinary intervals control errors away from zero, while the $v_h$ intervals resolve a neighborhood shrinking with $h$. Both constructions use a single deterministic kernel independently at each mark.

For each cell take the infimum $\underline r$ of its possible likelihood ratios. Choose $H_1$ when $\prod_{j=1}^m\underline r_j\ge1$, and choose $H_0$ otherwise. All ratios lie in $[1-a,1+a]$. Native-match cells have $\underline r\ge1$. The rule can disagree with the full optimal rule only by choosing $H_0$ when the true product $P=\prod r_j>1$. Its excess risk is exactly

$$
\frac12\,\mathbb E_0\bigl[(P-1)\boldsymbol1_{\{P>1,\ \prod_j\underline r_j<1\}}\mid J=m\bigr].
$$

The loss is zero at $m=0,1$. For $m\ge2$, split by the number of nonmatching marks.

**At least two nonmatching marks.** Ordinary intervals bound each log-ratio error by $C_a\delta$. A disagreement therefore requires $0<\log P\le C_am\delta$, and its loss integrand is at most $C_a^m m\delta$. Fix an ordered pair of nonmatching positions and condition on every mark except the first designated position, including the second designated mark. The score at the first position must lie in an interval of length $C_am\delta$. Its $H_0$ subprobability is at most $C_atm\delta$. Indeed, a nonmatching address has weight $t/n$. Dropping the nonmatch restriction leaves a bounded Haar density for each fixed sign score. The convolution of at least three independent arcsine variables is bounded, as proved in the [six-prime chapter](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk). Now integrate over the remaining marks. The second designated nonmatching position has total mass at most $t$. Summing over at most $m(m-1)$ ordered pairs gives $C_a^m\operatorname{poly}(m)t^2\delta^2$.

**Exactly one nonmatching mark.** Denote its score by $z$. If $z\ge0$, every cell infimum is at least one and there is no disagreement. If $z<0$ and the true product exceeds one, the native-match factors give

$$
0<-z\le C_a m h,\qquad
0<\log P\le C_a m h.
$$

The first inequality follows from $-\log(1+z)<\sum_{\rm match}\log(1+h z_j)\le C_am h$ and $-\log(1+z)\ge-z$. If $\delta\le c_a/(m+1)$, neighboring interval endpoints of the true $v_h(z)$ in this range still satisfy $1-|v_h|\ge c_a/(m+1)$. The inverse derivative formula above bounds the nonmatching score error by $C_ah(m+1)^2\delta$. Ordinary intervals bound each native-match log-ratio error by $C_ah\delta$. Consequently a disagreement satisfies

$$
0<\log P\le D_m h\delta,\qquad
D_m=C_a(m+1)^4.
$$

If $\delta>c_a/(m+1)$, the direct bound $\log P\le C_am h$ gives the same conclusion after increasing $D_m$. Conditional on the other marks, the derivative of $\log(1+z)$ lies between fixed positive constants. Thus the allowed score interval has length at most $C_aD_mh\delta$. Its $H_0$ nonmatching submass is at most $C_atD_mh\delta$. The loss integrand is at most $C_a^mD_mh\delta$. Summing over the position gives

$$
C_a^m\operatorname{poly}(m)t h^2\delta^2
\le C_a^m\operatorname{poly}(m)t^2\delta^2.
$$

Zero nonmatching marks cause no loss. These cases are exhaustive. Both count laws satisfy $\mathbb E e^{bJ}\le\exp\{\Lambda(e^b-1)\}$ for $b\ge0$. Summing over $m$ therefore gives $C_{a,d,\Lambda}t^2\delta^2$. Once the budget permits the fine grid, choose $M$ as a fixed constant multiple of $L^{1/d}$ or $L$, rounded down, obtaining the stated exponents.

There remain finitely many budgets between the exact sign threshold and the first available grid. Retain score signs alone, using chamber signs before the address and the current score sign afterward; choose $H_0$ if any reported sign is negative, choosing $H_1$ otherwise. At $x=0$, choose an origin-incident chamber that reports a positive sign for the all-plus row. At every other $x\ne0$, the native-match score $\beta\sum_j|x_j|$ is strictly positive, so every chamber whose closure contains that point preserves its positive sign. A post-address label assigns zero score to the nonnegative sign. Thus all native matches have nonnegative reported signs. A zero score on a chamber boundary can still receive a negative pre-address label. At least two nonmatching marks have probability at most $m(m-1)t^2/2$ and loss integrand at most $C_a^m$. With exactly one nonmatching mark, any disagreement places its score in the closed band $[-C_a m h,0]$, and the full product's positive margin is $O_a(mh)$. Under Haar the band's submass is $O_a(tmh)$, giving loss $C_a^m\operatorname{poly}(m)t h^2\le C_a^m\operatorname{poly}(m)t^2$. Summation gives $Ct^2$. Since $L^{-q_o}$ has a fixed positive lower bound on these finitely many budgets, increasing the constant joins the two constructions.

## The two-mark curvature lower bound {#ou-native-mixture-lower}

Let $R_2$ be the second full mark's likelihood ratio and let $\eta_t$ be the law of $1/R_2$ under $H_1$. Changing measure gives

$$
\Phi_t(r)=\mathbb E_0|rR_2-1|
=\int|r-v|\,d\eta_t(v).
$$

Inside the positive coordinate orthant, fix a row $y_*$ containing both signs and choose an interior point with $z_{y_*}=0$, together with a small neighborhood. Such a point is obtained by balancing the positive and negative sums. This row is nonmatching throughout the neighborhood. Varying one coordinate moves its score through zero while the others stay in interior intervals, giving a score density bounded below near zero. Its $H_1$ weight is $t(1+z_{y_*})/n$. The reciprocal change of variable gives an interval $I\ni1$, independent of $t$, on which $\eta_t$ has density at least $c_at$. Thus the Bregman remainder of $\Phi_t$ for $r,b\in I$ is at least $c_at(r-b)^2$.

Choose a fixed small positive-coordinate box $P$ whose closure stays inside that orthant and for which every $1+z_y(P)$ lies in the interior of $I$. Reveal the second mark fully. For the first mark reveal membership in $P$, also revealing it fully outside $P$ or at native matches. Inside $P$ at nonmatches retain only the original $Y$ and label. This refines the label experiment, so its loss cannot exceed the original label loss.

Full two-mark risk is $1/2-\mathbb E_0|R_1R_2-1|/4$. Replacing $R_1$ within a refined cell by its $H_0$ cell mean gives exactly one quarter of the corresponding Jensen gap as excess risk. For a pre-address kernel, every nonmatching address inside $P$ has the same $H_0$ weight $t/n$. Hence the conditional coordinate mean $c_\ell$ of a label does not depend on that address. With $y_0=(1,\ldots,1)$,

$$
\sum_{y\ne y_0}\bigl[z_y(x)-z_y(c_\ell)\bigr]^2
=\beta^2(x-c_\ell)^\top(nI-y_0y_0^\top)(x-c_\ell).
$$

The least eigenvalue is $n-d>0$. The first mark's weight supplies one factor $t$ and curvature supplies the other. Haar coordinate density is bounded below on $P$, so even randomized kernels have loss at least

$$
c_at^2\int_P\min_{\ell\le L}\|x-c_\ell\|^2\,dx
\ge c_at^2L^{-2/d}.
$$

For the last step, the union of $L$ balls of radius $r$ has volume at most $Lv_dr^d$. Set this equal to $|P|/2$. The uncovered half contributes at least $r^2|P|/2$. A randomized kernel's weighted squared distance is at least the squared distance to the nearest center.

After the address, fix one nonmatching row $y$. On the same small box the scalar $1+z_y$ has a density bounded below on an interior interval. Label means may now depend on $y$, but one-dimensional covering still gives $c_at^2L^{-2}$. These bounds hold for every common randomized kernel. Every other count has nonnegative loss, so multiplication by the actual $\Pr(J=2)$ proves the Haar lower bound.

## Transfer to finite height by bounded jitter {#ou-native-mixture-height}

Reuse the phase coupling in the [six-prime finite-height proof](appendix-g-norm-five-zero-testing.md#ou-six-prime-address-cutoff-proof). From the existing RH and C.1 inputs it constructs $U\sim\mu_T$ and $V\sim\nu_T$ such that

$$
c\,h_d\le\nu_T\le C\,h_d,\qquad
\|U-V\|_\infty\le\rho_T=C_0/\log T.
$$

Here $h_d$ is $d$-dimensional angular Haar measure. The construction uses only the phase roster and is independent of $t$. Each step below either transports a score at a fixed nonmatching address or restricts boxes to an orthant interior. It does not treat the native likelihood ratio across orthant transitions as globally Lipschitz.

For a fixed sign row $y$ and interval $B$, first drop the restriction $y\ne y_0(U)$. The score $z_y$ is Lipschitz in the angles. Enlarge both interval endpoints by $C_a\rho_T$ after transport and use $\nu_T\le C h_d$ and the bounded Haar score density. This gives

$$
P_{0,T}\{Y=y,\ y\ne y_0(U),\ z_y(U)\in B\}
\le C_at(|B|+\rho_T).
$$

The actual upper-bound cells still preserve signs and native-match flags. With at least two nonmatching positions, the band length is $O_a(m\delta)$ and another position still has mass at most $t$. Thus the loss is $C_a^m\operatorname{poly}(m)t^2(\delta^2+\rho_T\delta)$. With exactly one, the band length and integrand are respectively $O_a(D_mh\delta)$ and $C_a^mD_mh\delta$, giving at most

$$
C_a^m\operatorname{poly}(m)t(h\delta+\rho_T)h\delta
\le C_a^m\operatorname{poly}(m)t^2(\delta^2+\rho_T\delta).
$$

For the construction at the exact sign budgets, a pre-address chamber label can assign a true zero score the negative sign. With exactly one nonmatching mark, any disagreement therefore requires the closed band $[-C_a m h,0]$, including zero. The interval-mass bound above gives nonmatching submass $O_a(t(mh+\rho_T))$, and the loss integrand is $O(C_a^m m h)$. Summing over the nonmatching position therefore gives at most

$$
C_a^m\operatorname{poly}(m)t(mh+\rho_T)h
\le C_a^m\operatorname{poly}(m)t^2(1+\rho_T).
$$

At least two nonmatching marks still contribute at most $C_a^m\operatorname{poly}(m)t^2$, while zero nonmatches cause no loss. This supplies the $\delta=1$ estimate, including atoms at zero score. The count exponential moments complete the finite-height upper bound.

For the lower bound, use only the fixed mixed-sign row $y_*$ above and shrink its second-mark neighborhood inside the orthant. If $V$ belongs to the smaller neighborhood, then $U$ stays in the original neighborhood for large $T$, and this address is necessarily nonmatching. Use $\nu_T\ge c h_d$ and shrink both endpoints of an inverse-score interval by $C_a\rho_T$. For $B\subset I$ this gives

$$
\eta_{T,t}(B)\ge c_at(|B|-C_a\rho_T)_+.
$$

Put $\Phi_{T,t}(r)=\int|r-v|\,d\eta_{T,t}(v)$. For $r,b\in I$ and any supporting slope $d_b$, each absolute-value Bregman remainder is nonnegative. Knots in the middle half between $r$ and $b$ contribute at least $|r-b|/2$ each. The interval-mass bound and completing the square give

$$
\Phi_{T,t}(r)-\Phi_{T,t}(b)-(r-b)d_b
\ge c_at|r-b|^2-C_at\rho_T^2.
$$

This includes atoms at knots. At $v=b$, choose the corresponding supporting slope in $[-1,1]$, leaving a nonnegative remainder. Take the actual $H_0$ cell means and integrate, cancelling the linear term. The retained first-mark portion consists only of nonmatches inside the box, of total mass at most $t$. The total error is therefore $C_at^2\rho_T^2$, with no factor $L$.

Choose $P'\Subset P$ for the first mark. Membership $x(V)\in P'$ forces $x(U)\in P$, with native address fixed at $y_0$. Let $\mathcal B$ be the set of at most $L$ actual $H_0$ conditional coordinate means $c_\ell$ of the nonempty retained label cells inside $P$. Before the address retain the identity with $nI-y_0y_0^\top$ and use

$$
\operatorname{dist}(x(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}(x(V),\mathcal B)^2-C_a\rho_T^2.
$$

Haar lower domination for $V$ and the half-volume covering bound give $t^2(c_aL^{-2/d}-C_a\rho_T^2)$. After the address, the same scalar squared-distance inequality on an interior interval of a fixed nonmatching row gives $t^2(c_aL^{-2}-C_a\rho_T^2)$. Multiplication by the actual $\Pr(J=2)$ completes the finite-height lower bound.

If $\Pr(J_T=2)$ has a fixed positive lower bound and $\rho_TL^{q_o/2}$ is sufficiently small, both bounds retain order $t^2L^{-q_o}$. Thus $L\le c(\log T)^d$ before the address and $L\le c\log T$ afterward are sufficient ranges, with a small constant independent of $t$. At fixed finite $T$, enough labels can record every distinct ordinate and give gap zero, consistently with the lower bound's negative error term.

The preceding estimates record both sign tuples exactly, or the specified tuple exactly in a one-side experiment. The proved invertible oriented bilateral Hopf record is a relabeling of the bilateral signs, so those estimates apply unchanged. Recording one side together with seed fidelity gives a signed native score. We now prove its different dependence on the mixing proportion. All results are manual arguments within the stated model.

## Mixture risk with one side and seed fidelity {#ou-native-mixture-fidelity}

**MODEL / ARGUED** Change only the visible record to $Y=(A,C)$, where $C=(1-d_H(A,B)/2)^2$. Keep this page's six-prime order, fixed amplitude $0<a<1$, independent marks, common kernel applied independently at each mark, and observed count. Each risk gap uses the full $(\gamma,Y)$ benchmark with exactly the same $Y$ and count. Exchanging the left and right coordinates gives the case of the right side together with $C$. The nonnegative native-score assumption for exact sign records is no longer available.

### The native score and uniform estimates

On the 64 uniform sign addresses, the [conditional seed-fidelity averages](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk) give

$$
\begin{aligned}
b_y&=(A,\rho_C A),\qquad (\rho_1,\rho_0,\rho_{1/4})=(1,-1/3,0),\\
(\pi_{A,1},\pi_{A,0},\pi_{A,1/4})&=(1,3,4)/64,\qquad
K=\sum_y\pi_yb_yb_y^\top=\operatorname{diag}(I_3,I_3/6).
\end{aligned}
$$

Put $y_0=f(\operatorname{sign}x)$ and $z_y=\beta b_y\cdot x$. For $t>0$, the conditional weights under the two hypotheses are $w_y$ and $w_y+t\pi_yz_y=w_yr_y$, where

$$
\begin{aligned}
w_y&=(1-t)\boldsymbol1_{\{y=y_0\}}+t\pi_y,\\
r_y&=1+z_y\quad(y\ne y_0),\qquad
r_{y_0}=1+h_{y_0}z_{y_0},\\
h_y&=\frac{t\pi_y}{1-t+t\pi_y},\qquad \pi_y t\le h_y\le t.
\end{aligned}
$$

All ratios remain in $[1-a,1+a]$. Conditional averaging still reduces kernels to $Q(\ell\mid x)$ or $Q(\ell\mid x,y)$. A native match means the visible cell $y=y_0$, whether or not the randomized branch drew the same full address.

Consider the points in a single strict coordinate orthant given by

$$
x=(e,e,e,9/10,-e,-e),\qquad 0<e<1.
$$

The native signs are $(+,+,+,+,-,-)$, so $y_0=((+,+,+),0)$ and

$$
\frac{z_{y_0}}{\beta}=\frac{11e}{3}-\frac3{10}
=\begin{cases}-19/100,&e=3/100,\\0,&e=9/110,\\1/15,&e=1/10.\end{cases}
$$

The fourth coordinate retains its coefficient $-1/3$ in this calculation. The native score crosses zero within one orthant, so the native direction itself contributes discrimination curvature.

Let $d=6$ and define

$$
\alpha_{\rm post}=L^{-1},\qquad
\alpha_{\rm pre}=\max\{L^{-1},t^{5/12}L^{-1/6}\}.
$$

**Risk estimates and quantifiers.** For every fixed $a\in(0,1)$ and finite $\Lambda$, there are positive constants $c,C,C_0$ such that, simultaneously for every $0<t\le1$, integer $L\ge1$, and common count independent of the marks with law $J\sim\operatorname{Bin}(K,p)$, $Kp\le\Lambda$, or $J\sim\operatorname{Pois}(\lambda)$, $\lambda\le\Lambda$,

$$
\begin{aligned}
c\Pr(J=2)t\alpha_o^2&\le\Delta^o_{h,L}(t)\le Ct\alpha_o^2,\\
\Pr(J=2)t(c\alpha_o^2-C\rho_T^2)
&\le\Delta^o_{T,L}(t)\le Ct(\alpha_o^2+\rho_T\alpha_o),\qquad
\rho_T=C_0/\log T.
\end{aligned}
$$

The finite-height line uses the arithmetic inputs specified below and requires $T\ge T_0$, with $T_0$ independent of $t,L$. Constants may depend on the fixed primes and record, but not on the kernel, $t,L,K,p$. For every fixed positive Poisson rate, the Haar orders are

$$
\Delta^{\rm post}_{h,L}(t)=\Theta_{a,\lambda}(tL^{-2}),\qquad
\Delta^{\rm pre}_{h,L}(t)=\Theta_{a,\lambda}
\bigl(\max\{tL^{-2},t^{11/6}L^{-1/3}\}\bigr).
$$

The crossover is $L\asymp t^{-1/2}$. A bounded mean for an arbitrary count law does not suffice for these two-sided orders. The proof uses exponential moments and two-mark mass of the specified count families. At $t=0$ the gap is still exactly zero, while $t=1$ recovers the pure randomized preparation for this record.

### A finite-label upper bound adapted to the native direction

Use the same encoding under Haar and at finite height. Take $\varepsilon>0$ and put $\delta=\varepsilon/\sqrt t$. Within each fixed coordinate orthant, bin its unique native score $z_{y_0}$ at width at most $\varepsilon$. For every nonmatching row's $Z_y=\log(1+z_y)$, use ordinary bins of width at most $\delta$ and add bins of width at most $\varepsilon$ inside $[-\sqrt t,\sqrt t]$. Include $\pm\sqrt t$ as boundaries. Each row needs $O(1+\sqrt t/\varepsilon)$ cuts because the full log range is bounded. Every cut is an affine hyperplane in $x$.

Write $N=O(1+\sqrt t/\varepsilon)$. Within a fixed orthant, the nonmatching cuts make at most $O(N^6)$ cells. The native cuts are parallel. Each adds at most $O(N^5)$ cells, counted on its five-dimensional section. Thus the pre-address alphabet, including all orthants, has size at most

$$
C(1+\varepsilon^{-1})(1+\sqrt t/\varepsilon)^5.
$$

After the address, retain only the match flag and the current native-score bin or nonmatching log bin, using at most $C(1+\varepsilon^{-1})$ labels. Assign cut points to the closure of an adjacent cell within their orthant, with zero coordinates still assigned positive signs. Closure assignments require no additional labels and preserve every error bound. Choose a representative in each nonempty cell or bin. The receiver thresholds the sum of representative logs at zero. Each native log has error at most $Ct\varepsilon$ and absolute value at most $Ct$.

For sufficiently large $L$, take $\varepsilon=C_1\alpha_{\rm pre}$ before the address and $\varepsilon=C_1/L$ afterward, with a sufficiently large fixed $C_1$. The inequalities

$$
\varepsilon^{-1}\le L/C_1,\qquad
t^{5/2}\varepsilon^{-6}\le L/C_1^6
$$

and $(1+v)^5\le C(1+v^5)$ make the pre-address alphabet no larger than $L$. The post-address count follows in the same way. Fix $C_1$ first and then a minimum applicable budget $L_0$ independent of $t$.

For the risk estimate, fix a row and drop its orthant restriction. Its score contains three independent arcsine terms with coefficients of absolute value $\beta$. Their convolution has bounded density, and the remaining independent terms only convolve it further. Hence each nonmatching log has $H_0$ subdensity at most $Ct$. For each native row use the fixed formula $\log(1+h_yz_y)/t$. Its derivative with respect to the score is bounded above and below uniformly. Dropping the native-match restriction and summing the finitely many rows gives density at most $C$.

At finite height use the [existing bounded jitter](#ou-native-mixture-height). For each fixed row, these transformations are globally Lipschitz in the angles, uniformly also for the native expression divided by $t$. First drop the source match or nonmatch restriction, enlarge the interval by $C\rho_T$, and apply Haar upper domination. For every closed interval $I$ this gives

$$
\begin{aligned}
P_{0,T}\{\text{match},\ \log r_Y/t\in I\}&\le C(|I|+\rho_T),\\
P_{0,T}\{\text{nonmatch},\ \log r_Y\in I\}&\le Ct(|I|+\rho_T),\\
P_{0,T}\{\text{nonmatch}\}&\le t.
\end{aligned}
$$

For Haar put $\rho_T=0$. No step treats the native score across orthants as a Lipschitz function.

Given $J=m$, let $W$ be the true sum of logs. The excess risk of the representative test is exactly $\frac12\mathbb E_0[|e^W-1|\boldsymbol1_{\{\text{disagreement}\}}\mid J=m]$. Since $|W|\le Cm$, its integrand on a zero-centered band of width $D$ is at most $C^mD$. Split by the number of nonmatching marks.

With zero nonmatches, the total log error is at most $Cmt\varepsilon$. Condition on the other marks and use the normalized interval bound for one matching mark. The disagreement band has mass at most $C(m\varepsilon+\rho_T)$. Its loss is therefore at most $C^m\operatorname{poly}(m)t(\varepsilon^2+\rho_T\varepsilon)$.

With at least two nonmatches, the total error is at most $Cm\delta$. Fix an ordered pair of nonmatching positions and condition on all marks except the first. Its submass in the disagreement band is at most $Ct(m\delta+\rho_T)$. The second designated position still supplies mass at most $t$. Summing over positions bounds the loss by

$$
C^m\operatorname{poly}(m)t^2(\delta^2+\rho_T\delta)
\le C^m\operatorname{poly}(m)t(\varepsilon^2+\rho_T\varepsilon).
$$

With exactly one nonmatch, let $Z$ be its true log and $S$ the negative sum of the native logs. Their representatives give $\widehat S$, with $|S-\widehat S|\le Cmt\varepsilon$ and $|\widehat S|\le Cmt$. First replace the threshold $S$ by $\widehat S$, then replace $Z$ by its representative. A decision change at the first step requires $|W|\le Cmt\varepsilon$. At the second step, the closed nonmatching bin must contain $\widehat S$. If $|\widehat S|<\sqrt t$, that bin has width at most $\varepsilon$. Otherwise $m\ge c/\sqrt t$, so even an ordinary bin has width $\delta\le Cm\varepsilon$. Either disagreement thus has $|W|\le Cm\varepsilon$. Given the native marks, the nonmatching interval bound gives band submass at most $Ct(m\varepsilon+\rho_T)$, yielding the same loss bound. Closed bins cover both $|\widehat S|=\sqrt t$ and finite-roster atoms.

At $m=0$ the test is exact. For all other $m$, the Binomial and Poisson bound $\mathbb E e^{bJ}\le\exp\{\Lambda(e^b-1)\}$ sums the exponential times polynomial estimates, giving $Ct(\varepsilon^2+\rho_T\varepsilon)$. For $L<L_0$, use $P_1-P_0=t\pi_yz_y$ and total-variation tensorization to obtain $C\mathbb E[J]t$. Since $\alpha_o\ge L^{-1}\ge L_0^{-1}$, increasing the constant covers these budgets. This proves the upper bounds for every integer $L\ge1$.

### Two curvatures and a weighted distortion lower bound

Again let $\eta_t$ be the law of the second full mark's $1/R_2$ under $H_1$, with $\Phi_t(r)=\int|r-v|\,d\eta_t(v)$. The native zero-score witness lies inside a strict orthant. Restrict five coordinates to small intervals and vary one coordinate through $z_{y_0}=0$. This gives a positive lower score density near zero. The matching $H_1$ weight $w_{y_0}r_{y_0}$ is bounded below uniformly, and $h_{y_0}\asymp t$. The reciprocal change of variable gives

$$
d\eta_t(v)\ge(c/t)\,dv\quad\text{on }|v-1|\le c_1t.
$$

For a second patch take the nonmatching row $y_*=((+,-,+),1)$ in the all-positive orthant. Its score is $\beta(x_1-x_2+x_3+x_4-x_5+x_6)$, which vanishes at $(q,2q,q,q,2q,q)$ for fixed $0<q<1/2$. The same box variation and reciprocal change of variable, now with $H_1$ weight $t\pi_{y_*}(1+z_{y_*})$, give $d\eta_t(v)\ge ct\,dv$ on a fixed interval $I\ni1$. Thus the Bregman remainder of $\Phi_t$ is at least $(c/t)(r-b)^2$ in the native narrow band and at least $ct(r-b)^2$ in $I$.

Scale the native zero-score witness toward the origin, preserving its orthant and zero score, and take a fixed small box $P$ around it. We can put $r_{y_0}(P)$ inside the native narrow band and every nonmatching $r_y(P)$ inside $I$, uniformly over $0<t\le1$. Reveal the second mark fully and disclose whether the first mark lies in $P$. Outside $P$ reveal the first mark fully too. Inside $P$ retain only its original $Y$ and label. The loss of this refined experiment lower-bounds the original label loss.

Each row has constant $H_0$ weight on $P$. For a pre-address kernel the label's conditional coordinate mean $c_\ell$ is therefore common to all rows, including for randomized kernels. One quarter of the two-mark Jensen gap gives excess risk. Write $v=x-c_\ell$. The native weight, curvature and squared likelihood slope multiply explicitly to

$$
w_{y_0}\frac{c}{t}h_{y_0}^2\beta^2(b_{y_0}\cdot v)^2
=\frac{c\beta^2t\pi_{y_0}^2}{w_{y_0}}(b_{y_0}\cdot v)^2
\ge c't(b_{y_0}\cdot v)^2.
$$

Nonmatching rows contribute at least $c\beta^2t^2\sum_{y\ne y_0}\pi_y(b_y\cdot v)^2$. The sign-antipodal row $(-A,C)$ has the same mass, remains nonmatching, and has vector $-b_{y_0}$. Consequently

$$
\sum_{y\ne y_0}\pi_yb_yb_y^\top
=K-\pi_{y_0}b_{y_0}b_{y_0}^\top\succeq K/2.
$$

The Haar coordinate density is bounded below on $P$. Thus the pre-address loss is at least a constant times $\int_P\min_{\ell\le L}(x-c_\ell)^\top D_t(x-c_\ell)\,dx$, where

$$
D_t=t b_{y_0}b_{y_0}^\top+t^2I_6,\qquad
\det D_t=t^{11}(\|b_{y_0}\|^2+t)\asymp t^{11},\qquad
\|D_t\|\le Ct.
$$

A $D_t$-distance ellipsoid of radius $r$ has volume $v_6r^6/\sqrt{\det D_t}$. Choose $r$ so that $L$ such ellipsoids have total volume $|P|/2$. The uncovered portion gives $ct^{11/6}L^{-1/3}$. Keeping the native term alone, the projection $b_{y_0}\cdot x$ has a density bounded below on a fixed interior interval, so one-dimensional covering also gives $ctL^{-2}$. A randomized kernel's weighted distance is at least the distance to its nearest center, so both bounds hold simultaneously. After the address fix the native row and use this same scalar covering, allowing centers to depend on $y$. This still gives $ctL^{-2}$. Other counts have nonnegative loss. Multiplying by the actual $\Pr(J=2)$ proves the Haar lower bounds.

### Finite-height sign cuts, atoms and resolution

The arithmetic inputs remain the [frozen classical RH statement](lean:D5/S3/Zeros/GRH.riemannHypothesis), the [sharp-cutoff Landau estimate in C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), and the [six-prime frequency-box and truncated squared-Fejér proof](appendix-g-norm-five-zero-testing.md#ou-six-prime-address-cutoff-proof). For the original order $(2,3,5,7,11,13)$, the latter gives $U\sim\mu_T$ and $V\sim\nu_T$ with $c h_6\le\nu_T\le C h_6$ and $\|U-V\|_\infty\le\rho_T$. The fixed-row interval estimates have already transferred the upper bound. The lower transfer requires the following additional steps. Neither the Haar lower bound nor an average displacement bound suffices by itself for a finite roster.

Shrink both second-mark witness neighborhoods inside their strict orthants. If $V$ lies in the smaller neighborhood, then $U$ remains in the original neighborhood for sufficiently large $T$, preserving the matching type. The fixed native row's reciprocal ratio moves by at most $Ct\rho_T$, and the fixed nonmatching row's by at most $C\rho_T$. Shrink each interval at both endpoints by the corresponding amount. Haar lower domination for $\nu_T$ and the local density bounds then give

$$
\begin{aligned}
\eta_{T,t}(B)&\ge(c/t)(|B|-Ct\rho_T)_+
&&\bigl(B\subset[1-c_1t,1+c_1t]\bigr),\\
\eta_{T,t}(B)&\ge ct(|B|-C\rho_T)_+
&&\bigl(B\subset I\bigr).
\end{aligned}
$$

Intervals may be closed. Put $\Phi_{T,t}(r)=\int|r-v|\,d\eta_{T,t}(v)$ and take any supporting slope $d_b$ at $b$. Every knot in the middle half between $r$ and $b$ contributes at least $|r-b|/2$ to the Bregman remainder. All other contributions are nonnegative. Applying the interval estimates and completing the square gives, respectively,

$$
\begin{aligned}
\Phi_{T,t}(r)-\Phi_{T,t}(b)-d_b(r-b)
&\ge(c/t)|r-b|^2-Ct\rho_T^2
&&\text{in the native narrow band},\\
\Phi_{T,t}(r)-\Phi_{T,t}(b)-d_b(r-b)
&\ge ct|r-b|^2-Ct\rho_T^2
&&\text{in }I.
\end{aligned}
$$

If a knot has an atom at $b$, choose its corresponding supporting slope in $[-1,1]$, preserving nonnegativity. Use actual $H_0$ conditional means in the label cells so that the linear terms integrate to zero. The native first-mark mass is at most one and the nonmatching first-mark mass is at most $t$. The total curvature error is therefore at most $Ct\rho_T^2$, with no factor counting labels.

Choose $P'\Subset P$ for the first mark. When $x(V)\in P'$, we have $x(U)\in P$ and a fixed native row. For any set $\mathcal B$ of at most $L$ actual label means, the bound $\|D_t\|\le Ct$ gives

$$
\operatorname{dist}_{D_t}(x(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}_{D_t}(x(V),\mathcal B)^2-Ct\rho_T^2.
$$

Haar lower domination for $V$ and ellipsoid covering on $P'$ give $ct^{11/6}L^{-1/3}-Ct\rho_T^2$. The same squared-distance inequality for the native projection gives $ctL^{-2}-Ct\rho_T^2$ in either order. Take the larger pre-address bound and multiply by $\Pr(J=2)$ to obtain the stated finite-height lower bound. Every transfer either uses a fixed row or remains inside a strict orthant. Sign cuts and roster atoms require no extra continuity assumption.

If the actual $\Pr(J_T=2)$ has a fixed positive lower bound, taking $\rho_T/\alpha_o$ sufficiently small preserves the Haar orders. Explicit sufficient ranges are

$$
L\le c\log T\quad\text{after the address},\qquad
L\le c\max\{\log T,t^{5/2}(\log T)^6\}\quad\text{before the address},
$$

where $c>0$ is sufficiently small and can be independent of $t$. These conditions account jointly for fixed amplitude, actual count and resolution, without asserting necessity. At a fixed finite $T$, enough labels to record every distinct ordinate give gap zero, consistently with the lower bound containing $-Ct\rho_T^2$.

## Native sign criterion and risk classification for every address partition {#ou-native-mixture-partitions}

**MODEL / ARGUED** Fix any partition $f:\{-1,1\}^6\to\mathcal Y$, retaining only nonempty fibers $F_y=f^{-1}(y)$. Keep this page's common hidden coin, uniform affine randomized branch, six-prime phases, actual visible $Y=f(s)$, and full benchmark with the same $Y$. The observed count remains independent of the iid marks and belongs to the stated Binomial or Poisson family with mean at most $\Lambda$. Encoding still uses the same common kernel independently at each mark. Define

$$
\pi_y=|F_y|/64,\quad b_y=|F_y|^{-1}\sum_{s\in F_y}s,\quad
V=\operatorname{span}\{b_y\},\quad d=\dim V,\quad
K=\sum_y\pi_yb_yb_y^\top.
$$

Then $\sum_y\pi_yb_y=0$, and $K$ is positive definite on $V$. Here $x$ always denotes the full six-dimensional cosine vector, $y_0=f(\operatorname{sign}x)$, and $z_y=\beta b_y\cdot x$. For $t>0$, summing over addresses gives

$$
\begin{aligned}
w_y&=(1-t)\boldsymbol1_{\{y=y_0\}}+t\pi_y,\qquad P_1(Y=y\mid x)=w_y+t\pi_yz_y,\\
r_y&=1+h_yz_y\quad(y=y_0),\qquad r_y=1+z_y\quad(y\ne y_0),\\
h_y&=t\pi_y/(1-t+t\pi_y),\qquad \pi_yt\le h_y\le t.
\end{aligned}
$$

Conditional averaging reduces kernels to $Q(\ell\mid x)$ or $Q(\ell\mid x,y)$. A further reduction to the projection on $V$ is generally unavailable because the native fiber may depend on signs of inactive coordinates. The pre-address construction below records the six-dimensional orthant first and counts cells in $V$ within each orthant. If $d=0$, every $b_y=0$, the hypotheses agree exactly, and every gap is zero. Henceforth $d\ge1$. A zero-score row always has ratio exactly one.

### The fiber criterion and the unique one-bit exception {#ou-native-mixture-sign-criterion}

**Native sign criterion.** The following conditions are equivalent.

1. At every point of the cosine cube, $z_{f(\operatorname{sign}x)}(x)\ge0$.
2. For every $s\in F_y$ and every coordinate $j$, $b_{y,j}s_j\ge0$.
3. In each fiber, each coordinate is either fixed to one sign or has equally many positive and negative signs.
4. Every component of every $b_y$ belongs to $\{0,-1,1\}$.

For the proof fix a strict orthant and write $x=s\odot v$, $0<v_j<1$. The native score divided by $\beta$ is $\sum_jb_{y,j}s_jv_j$. This is nonnegative for every such $v$ exactly when each coefficient is nonnegative. If a coordinate varies within a fiber without balancing, select an address with its minority sign, keep that coordinate's magnitude fixed, and make all other magnitudes sufficiently small. This gives a strictly negative score. Choosing a majority sign and letting the same coordinate dominate gives a strictly positive score in the same fiber. Both witnesses admit positive-mass boxes inside strict orthants, which need not be the same orthant. The converse follows by summing nonnegative terms. Limits from the assigned strict orthant cover zero coordinates with the positive tie convention. A mean of $\pm1$ says exactly that the coordinate is fixed, proving all four equivalences. Checking one scalar sum at binary vertices cannot replace the coefficient conditions.

Call these partitions native nonnegative, and call all other partitions native signed. Every informative partition has a strict negative nonmatch patch. Indeed, choose a nonzero mean coordinate and an address with its aligned sign, then let that coordinate dominate to obtain a positive native score. The identity $\sum_y\pi_yz_y=0$ supplies a negative nonmatch.

An informative partition has no positive nonmatch patch exactly when its fibers are the two halfcubes of a single bit $s_j$, up to relabeling. To prove necessity, a negative native score would force a positive nonmatch by balance, so the nonnegative criterion already holds. If a nonzero $b_y$ has at least two nonzero coordinates, choose a strict orthant disagreeing with one of its fixed signs and agreeing with another. This lies outside the fiber, and letting the aligned term dominate gives a positive nonmatch, a contradiction. Thus each nonzero row has one-coordinate support. If an address in its aligned halfcube were outside $F_y$, that address's strict orthant would again give a positive nonmatch. Hence $F_y$ is that entire halfcube. Weighted mean zero requires at least two nonzero rows, while halfcubes on different coordinates intersect. Only the complementary halves of the same coordinate remain, and these exhaust all addresses. Conversely their nonmatch score is $-\beta|x_j|$. Every other informative partition therefore has both positive and negative nonmatch patches.

### Exact sign budgets and uniform quantifiers {#ou-native-mixture-partition-rates}

Let $N(f)$ count the open chambers of the nonzero-row hyperplanes $b_y\cdot v=0$ in $V$, counting repeated hyperplanes once. Define

$$
L_*^{\rm pre}=N(f),\quad L_*^{\rm post}=2,\quad
q_{\rm pre}=2/d,\quad q_{\rm post}=2,\quad
\alpha_{\rm pre}=\max\{L^{-1},t^{(d-1)/(2d)}L^{-1/d}\},\quad
\alpha_{\rm post}=L^{-1}.
$$

These $L_*^o$ are the exact minimum alphabets preserving Haar one-mark risk. Equality of the total risk requires equality in the absolute-value averaging for every visible row and label cell, since the loss in each cell is nonnegative. Retaining all nonzero score signs proves sufficiency. Before the address, report the projected point's chamber, choosing an incident chamber closure on a boundary. Nonzero signs remain unchanged, and zero scores do not affect one-mark decisions. In the native nonnegative class, perturb inside the assigned native orthant while avoiding every nonzero-row hyperplane, then choose a chamber incident along this perturbation. Its nonzero native row becomes strictly positive, so even a zero native score is reported nonnegative. Ignore zero rows.

For necessity use the preceding box argument in the six-dimensional cube preimages of $L+1$ distinct chambers. Choose one positive-mass box in each, with all nonzero scores separated from zero. Assign each box a label receiving at least $1/L$ of its mass. Two boxes share a label and have opposite signs in some row, giving positive and negative signed masses at least $c_{f,a,L}t$. After the address, one label fails for any fixed nonzero row. Consequently, for each fixed $L<L_*^o$,

$$
c_{f,a,L}\Pr(J=1)t\le\Delta^o_{h,L}(t)\le Ct.
$$

The same lower bound holds at sufficiently large finite height. It requires no two-mark mass.

The table defines $A_o(t,L)$ and an error scale $E(t)$. Positive constants $c,C,T_0$ may depend on $f,a,\Lambda$ and the fixed primes, but not on $t,L$, kernels, or count parameters. Simultaneously for all $0<t\le1$, allowed count laws, and the indicated budgets,

$$
c\Pr(J=2)A_o\le\Delta^o_{h,L}(t)\le CA_o,\qquad
\Pr(J=2)(cA_o-CE\rho_T^2)\le\Delta^o_{T,L}(t)\le CU_o,
\quad T\ge T_0.
$$

| Partition | Budget | $A_{\rm pre}$ | $A_{\rm post}$ | $E$ | $U_o$ |
| --- | --- | --- | --- | --- | --- | --- |
| Native nonnegative, other than exact one bit | $L\ge L_*^o$ | $t^2L^{-2/d}$ | $t^2L^{-2}$ | $t^2$ | $A_o$ |
| Native signed | $L\ge1$ | $t\alpha_{\rm pre}^2$ | $tL^{-2}$ | $t$ | $A_o$ |
| Exact one bit | $L\ge2$ | $t^3L^{-2}$ | $t^3L^{-2}$ | $t$ | $t^2(t+\rho_T)L^{-2}$ |

The first two upper bounds hold for every phase distribution, including atoms, and allow encoders to use that actual phase law. The third uses $\Pr(|x_j|\le v)\le Cv$ under Haar, or $C(v+\rho_T)$ under bounded jitter. All lower bounds use the strict patches and reciprocal-likelihood curvature proved below. A fixed positive Poisson rate has $\Pr(J=2)>0$, so the Haar bounds give exactly the orders in the table. For varying count families, a uniform positive lower bound on the corresponding actual $\Pr(J=2)$ suffices to extract matching uniform orders from the displayed Haar bounds; a uniform positive lower bound on the actual $\Pr(J=1)$ suffices to extract a uniform linear order from the preceding low-budget bounds. These conditions are sufficient, not necessary. A mean bound for an arbitrary count law cannot replace the exponential moments and count masses used here.

In particular, at any fixed finite $L$ and a fixed count law with $\Pr(J=2)>0$, native signed partitions have a genuine $\Theta_L(t)$ gap in both orders, even after retaining one-mark signs. Above their sign thresholds, native nonnegative partitions have $O(t^2)$ loss for every phase law. At $t=0$ the gap is still exactly zero.

Rank alone does not determine the mixing coefficient. Both $f(s)=s_1$ and $f(s)=(s_1,s_2s_3)$ satisfy the nonnegative criterion and have $K=e_1e_1^\top$. The former has no positive nonmatch. The latter has a positive nonmatch with the same first bit and a different parity label, as well as negative nonmatches. Both thresholds are two labels, but their Haar orders are respectively $t^3L^{-2}$ and $t^2L^{-2}$. Parity $s_2s_3$ alone has zero conditional means and is exactly blind.

### Probability-aware bins and the conditional Jensen telescope {#ou-native-mixture-quantile-proof}

First record a binning fact that handles atoms and unbounded densities together. A finite measure $\sigma$ on a bounded interval, with uniformly bounded total mass, admits $O(1+e^{-1})$ generalized quantile cuts such that every intervening open interval has $\sigma$ mass at most $Ce$. Make every cut and endpoint a singleton cell, and add a cut at zero. Large atoms become singleton cells, where likelihood has no Jensen loss. If $\sigma$ includes Lebesgue measure, every open interval also has length at most $Ce$. To construct the cuts, take a generalized inverse at every increment $e$ of cumulative mass and discard repeated points.

For each nonzero row let $\mu_y^n$ be the phase marginal law of the fixed formula $u=t^{-1}\log(1+h_yz_y)$, and let $\mu_y^r$ be the law of $v=\log(1+z_y)$. Take both marginals before restricting to matches or nonmatches. Their ranges are bounded uniformly in $t$. Bin native values using measure $du+d\mu_y^n$ and mesh $\varepsilon$. Bin nonmatch values using

$$
dv+d\mu_y^r(v)+t^{-1}\omega_t(v)\,dv,\qquad
\omega_t(v)=(1+|v|/t)^{-2}
$$

with mesh $\delta$. The last term has bounded total mass since $\int_{\mathbb R}t^{-1}\omega_t(v)\,dv=2$. Monotone inversion makes every cut an affine hyperplane in $V$.

Take $\delta\ge\varepsilon$. Before the address, first separate the 64 sign orthants and their boundaries. In each fixed orthant the $O(1+\delta^{-1})$ nonmatch hyperplanes give $O((1+\delta^{-1})^d)$ faces. The unique native row adds $O(1+\varepsilon^{-1})$ parallel cuts, each divided into $O((1+\delta^{-1})^{d-1})$ faces by the existing cuts. Including all equality faces, the total alphabet is at most

$$
C(1+\varepsilon^{-1})(1+\delta^{-1})^{d-1}.
$$

Inactive signs cost a fixed factor. After the address, retain the match flag and pertinent row bin, with at most $C(1+\varepsilon^{-1}+\delta^{-1})$ labels. A zero row uses one neutral bin.

Estimate optimal compressed risk directly. Given $J=m$, write $R_i$ for full ratios and $\bar R_i=\mathbb E_0(R_i\mid Y_i,\ell_i)$ for compressed ratios. Independence of marks makes the final compressed likelihood exactly $\prod_i\bar R_i$. Replacing $R_i$ by $\bar R_i$ one at a time expresses $\mathbb E_0|\prod_iR_i-1|-\mathbb E_0|\prod_i\bar R_i-1|$ as a conditional Jensen telescope. Every term is nonnegative, and the risk difference is one quarter of this sum.

Fix all other full or replaced ratios, let their product be $A$, and put $v=1/A$. Within the pivot output cell the absolute-value Jensen gap is exactly

$$
2A\min\{\mathbb E_0[(R-v)_+\mid\text{cell}],
\mathbb E_0[(v-R)_+\mid\text{cell}]\}.
$$

Only the scalar open bin containing $\log v$ in its interior can contribute. Equality at a cut contributes nothing. Subdivision into output cells does not increase total marginal mass, so all cells in that scalar bin can be estimated together. Ratios stay in a fixed positive interval, making product and change-of-variable factors at most $C^m$.

A native bin has normalized length and marginal mass at most $C\varepsilon$, giving cost at most $C^m t\varepsilon^2$ per replacement. In the nonnegative class, every native ratio and its conditional mean are at least one. A threshold inside a native bin therefore requires an informative nonmatch at another position. Its probability is at most $(m-1)t$, improving this cost to $C^m\operatorname{poly}(m)t^2\varepsilon^2$.

A nonmatch bin has ordinary log length and marginal mass at most $C\delta$, and its row has weight $t\pi_y$. If there is another informative nonmatch, its probability is at most $(m-1)t$, giving $C^m\operatorname{poly}(m)t^2\delta^2$. Otherwise all other ratios are native or neutral, so $|\log v|\le Cmt$. Because bins are split at zero, the side of the threshold toward zero lies entirely in $|v'|\le Cmt$. There $\omega_t(v')\ge c(m+1)^{-2}$, so the weighted Lebesgue term bounds that side's length by $Ct(m+1)^2\delta$. Use this side to bound the smaller expectation above, together with the entire bin's marginal mass $C\delta$. The result is again $C^m\operatorname{poly}(m)t^2\delta^2$. Only informative nonmatches must be counted, since zero rows have ratio one.

Sum over pivot positions and counts using $\mathbb E e^{bJ}\le\exp\{\Lambda(e^b-1)\}$. This gives

$$
\Delta\le C(t\varepsilon^2+t^2\delta^2)\quad\text{native signed},\qquad
\Delta\le Ct^2(\varepsilon^2+\delta^2)\quad\text{native nonnegative}.
$$

For signed partitions take $\varepsilon=C_1\alpha_{\rm pre}$ and $\delta=\varepsilon/\sqrt t$ before the address, and $\varepsilon=\delta=C_1/L$ after it. The alphabet bound follows from $\varepsilon^{-1}\le L/C_1$ and $t^{(d-1)/2}\varepsilon^{-d}\le L/C_1^d$. For nonnegative partitions take $\varepsilon=\delta=C_1L^{-1/d}$ before the address and $\varepsilon=\delta=C_1/L$ after it. Fixing a sufficiently large $C_1$ makes all $L\ge L_0$ admissible, with $L_0$ independent of $t$. For signed partitions total variation's bound $Ct$ covers smaller budgets.

For nonnegative partitions at $L_*^o\le L<L_0$, retain only score signs. Choose $H_0$ if any reported sign is negative and $H_1$ otherwise, using the incident-chamber convention to report native zeros nonnegative. Two or more informative nonmatches have mass $O(m^2t^2)$. With exactly one and an erroneous decision, that nonmatch has nonpositive score and the full log product's positive margin is at most $Cmt$. Multiplying by its mass at most $t$ gives $C^m\operatorname{poly}(m)t^2$. With no informative nonmatch the decision is exact. Absorb the finitely many budgets into the constant. This also proves the $O(t^2)$ assertion for arbitrary atoms.

### Why one bit gains another mixing factor {#ou-native-mixture-bit-proof}

For an exact one-bit partition, $\pi_+=\pi_-=1/2$ and $h=t/(2-t)$. Put $u=|x_j|$. Native log ratios are $\log(1+h\beta u)\ge0$ and nonmatch log ratios are $-B=\log(1-\beta u)\le0$. Under Haar the law $\mu$ of $B$ satisfies $\mu([0,v])\le Cv$. Under bounded jitter it satisfies $C(v+\rho_T)$. Near zero this follows from bounded density of cosine magnitude and Lipschitz transport, and away from zero an enlarged constant suffices. Write $\rho=0$ or $\rho_T$ below.

Let $\mu^-$ be the law of $-B$ and add $\omega_t(v)d\mu^-(v)/(t+\rho)$ to the nonmatch binning measure. Its total mass remains bounded. Separate $|v|\le t$ and $2^kt<|v|\le2^{k+1}t$. Each annular contribution is bounded by a constant times $2^{-2k}(2^{k+1}t+\rho)/(t+\rho)$, a summable series. Leave native bins unchanged.

If a nonmatch pivot loses information, its threshold must be nonpositive and at least $-Cmt$, since all other nonmatch logs are nonpositive and native logs sum to at most $Cmt$. The side toward zero has length at most $Ct\operatorname{poly}(m)\delta$. The added measure also bounds that side's $\mu^-$ mass by $C(t+\rho)\operatorname{poly}(m)\delta$. Multiplying by nonmatch weight $t/2$ gives cost $C^m\operatorname{poly}(m)t^2(t+\rho)\delta^2$.

If a native pivot loses information, there is another nonmatch and every such position has full or compressed ratio at least $e^{-Cmt}$. Indeed, nonmatch ratios are at most one, while all native ratios have product at most $e^{Cmt}$. For an unreplaced nonmatch, the relevant event has phase mass at most $C(mt+\rho)$. On a compressed nonmatch output cell, put $D=1-R\ge0$ under the full-mark $H_0$ law, so $\mathbb E_0(D\mid\text{cell})=1-\bar R$. If this conditional mean is at most $Cmt$, conditional Markov gives $\Pr_0(D\le2Cmt\mid\text{cell})\ge1/2$. Thus the combined $H_0$ mass of these cells is at most twice the full-mark mass of $\{\text{nonmatch},D\le2Cmt\}$. The nonmatch weight is $t/2$; dropping the sign restriction bounds this mass using the phase law. Summing positions bounds the relevant event by $C\operatorname{poly}(m)t(t+\rho)$. Multiply this by the ordinary native-bin cost $Ct\varepsilon^2$ to obtain the same order.

Take $\varepsilon=\delta=C_1/L$. Both orders need only one-dimensional cuts, giving $Ct^2(t+\rho)L^{-2}$. For fixed small budgets $2\le L<L_0$, retain the bit sign and choose $H_0$ whenever any nonmatch occurs. An error requires at least one nonmatch and $B\le Cmt$ for every nonmatch, with margin at most $C^m mt$. The bound is again $Ct^2(t+\rho)$. This proves the third upper bound.

### Curvature on strict patches and genuine lower bounds {#ou-native-mixture-partition-lower}

Use only $J=2$ for lower bounds. Define $\eta_t=\mathcal L_1(1/R_2)$ for the second full mark and $\Phi_t(r)=\int|r-v|d\eta_t(v)$ as before. We establish the needed curvature directly.

First consider an informative partition other than exact one bit. It has strict positive and negative nonmatch patches. Scaling along each strict-orthant ray realizes every sufficiently small score of the corresponding sign. In a compact box around the ray, vary one nonzero coefficient coordinate and restrict the others to interior intervals. This gives a positive density lower bound on any chosen sufficiently small compact score interval of that sign. The six Haar cosine densities have positive lower bounds on these interior boxes. The nonmatch $H_1$ weight is $t\pi_y(1+z_y)$, so reciprocal change of variable makes $\eta_t$ dominate $ct$ times Lebesgue measure on the corresponding reciprocal interval.

For a native signed partition, first select a fiber $F_0$ with a coordinate that varies without balancing, and let $b_0$ be its mean row. The sign criterion's proof supplies positive and negative native patches in two strict orthants of this fiber. Choose the first-mark box $P$ along a generic ray through the positive witness patch; for a nonnegative partition, choose a generic ray in any strict orthant. Then shrink the box toward the origin along the chosen ray, so every nonzero $z_y$ has constant sign and stays away from zero. Every reciprocal target score $-z_y/(1+z_y)$ for a nonmatching first row can then be covered by a compact interval on the opposite-sign ray just constructed. The second mark may use a different visible row from the first. Its reciprocal-ratio distribution pools all rows, so finitely many such second patches give curvature $ct$ on every nonmatch first-ratio interval, using the smallest positive constant. No interval crossing zero with a continuous density is needed.

For signed native curvature use the negative witness orthant of that same fiber $F_0$. Write the first box's positive score range as $0<m\le z_1\le M$. Varying the imbalanced coordinate in the negative witness box supplies a negative score interval, and scaling along its ray preserves that interval's relative width. Thus, after taking $M$ small enough and $m/M$ sufficiently close to one, choose a scaled, fixed negative native second box whose score image contains the compact interval $[-M,-m/(1+M)]$ in its interior. It then covers

$$
z_2=-z_1/(1+h_0z_1),\qquad 0\le h_0\le1,
$$

for every positive first-box score $z_1$, since $-M\le z_2\le-m/(1+M)<0$ for every $0\le h_0\le1$. The second box and covering compact interval are independent of $t$, with endpoints a fixed distance from zero; constants may depend on the partition and chosen boxes. The second native row's $H_1$ weight stays uniformly positive, and the reciprocal map has derivative $\Theta(t)$. Hence $\eta_t$ dominates $(c/t)\,dv$ on the first native ratio interval. Further shrinking the first box preserves all nonmatch curvature intervals simultaneously.

Reveal the whole second mark, reveal whether the first mark belongs to $P$, and reveal the full first mark outside $P$. This refines the compressed experiment, so its loss lower-bounds the original loss. Within $P$ every row's $H_0$ weight is constant. Even for randomized pre-address kernels, a label's conditional mean $c_\ell=\mathbb E_0[x\mid x\in P,\ell]$ is therefore common to all rows. Choose a supporting slope of $\Phi_t$ and integrate, canceling its linear term. Curvature times first-row weight times squared likelihood slope gives

$$
ct^2\sum_{y\ne y_0}\pi_y(b_y\cdot(x-c_\ell))^2,
\qquad ct(b_0\cdot(x-c_\ell))^2\quad\text{for the signed native term}.
$$

The native coefficient is indeed $w_0(c/t)h_0^2\beta^2\ge c't$, since $w_0h_0=t\pi_0$ and $\pi_0\le w_0\le1$. The nonmatch matrix is nondegenerate on $V$. For every vector $v$, weighted mean zero and Cauchy–Schwarz give

$$
\pi_0^2(b_0\cdot v)^2
\le(1-\pi_0)\sum_{y\ne y_0}\pi_y(b_y\cdot v)^2,
\qquad K_{\rm off}=K-\pi_0b_0b_0^\top\succeq\pi_0K.
$$

The six-dimensional interior box projects to a measure with a positive Lebesgue density lower bound on a smaller ball in $V$. This follows from the original density lower bound and positive-volume transverse sections over interior projection points. Use $t^2I_V$ in the nonnegative case, and in the signed case use

$$
D_t=t b_0b_0^\top+t^2I_V,\qquad
\det_V D_t\asymp t^{2d-1},\qquad \|D_t\|\le Ct.
$$

The total volume of $L$ ellipsoids of $D_t$ radius $r$ is at most $LC_dr^d/\sqrt{\det_VD_t}$. Set this equal to half the fixed projected ball's volume. Its uncovered part gives $ct^2L^{-2/d}$ for nonnegative partitions and $ct^{2-1/d}L^{-2/d}$ for signed partitions. Applying one-dimensional half-length covering separately to $b_0\cdot x$ gives $ctL^{-2}$. Randomized label distances are bounded below by distance to the nearest center. After the address, fix a nonmatch row for a nonnegative partition or the native row for a signed partition. One-dimensional covering on an interior score interval gives respectively $ct^2L^{-2}$ and $ctL^{-2}$.

For one bit choose the first native magnitude $u\in[1/8,1/4]$, putting $r_1=1+h\beta u$ above one at distance $\Theta(t)$. The second nonmatch reciprocal $1/(1-\beta u_2)$ has $H_1$ density at least $ct$ there. The required magnitude is $u_2=h u/(1+h\beta u)\in(0,1/4)$, and $t/2\le h\le t$ gives the uniform bounds $t/[16(1+\beta/4)]\le u_2\le t/4$. Thus the target remains valid and has order $t$, and cosine magnitude density has a uniform positive lower bound on the needed interval. The first-row mass has constant order and its likelihood slope is $\Theta(t)$, giving squared-distortion weight $t^3$. One-dimensional covering in either order gives $ct^3L^{-2}$. Other counts have nonnegative losses, so multiply every lower bound by the actual $\Pr(J=2)$.

### Joint finite-height ranges {#ou-native-mixture-partition-height}

The arithmetic input is precisely [this page's existing bounded jitter](#ou-native-mixture-height), obtained from frozen classical RH, the C.1 Landau estimate, and the original six-prime frequency box. Use the same $U,V$ with $c h_6\le\nu_T\le C h_6$ and angular displacement at most $\rho_T=C_0/\log T$. For the first two classes, probability-aware bins apply directly to the actual law, so their upper bounds have no jitter error. The one-bit upper bound already uses $\mu([0,v])\le C(v+\rho_T)$.

For lower bounds shrink each fixed second patch into its strict orthant. Nonmatch reciprocals move by at most $C\rho_T$, and native reciprocals by at most $Ct\rho_T$. Haar lower domination and interval trimming give respectively

$$
\eta_{T,t}(B)\ge ct(|B|-C\rho_T)_+,\qquad
\eta_{T,t}(B)\ge(c/t)(|B|-Ct\rho_T)_+,
$$

for every subinterval $B$ of the corresponding protected reciprocal range, using the second bound only on signed native intervals. For $r,b$ in these protected ranges, each knot in the middle half between the two endpoints contributes at least half their distance to the absolute-value Bregman remainder. Completing the square gives respectively $ct|r-b|^2-Ct\rho_T^2$ and $(c/t)|r-b|^2-Ct\rho_T^2$. This holds with knot atoms and arbitrary supporting slopes. First nonmatches have mass at most $t$, and native first marks have mass at most one. Thus total curvature error is $Ct^2\rho_T^2$ in the nonnegative class and $Ct\rho_T^2$ in the signed class. Shrink the first box once more. For any set $\mathcal B$ of at most $L$ actual conditional means,

$$
\operatorname{dist}_{D}(x(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}_{D}(x(V),\mathcal B)^2-C\|D\|\rho_T^2.
$$

Take $D=t^2I_V$ or $D_t$ and apply Haar lower domination and the same covering bound. This gives the table's finite-height lower bounds without an error factor counting labels.

For one bit the second nonmatch window is at distance $\Theta(t)$ from the zero-sign cut. When $t\ge C\rho_T$, trimming the window preserves its sign, and the first interval-mass estimate gives curvature error $Ct\rho_T^2$. The first projection's distortion weight is $t^3$, so its transport error is smaller. If $t<C\rho_T$, then $ct^3L^{-2}-Ct\rho_T^2\le0$ after enlarging constants, and nonnegativity proves the bound directly. Thus $T_0$ remains independent of $t,L$.

When actual two-mark mass is bounded below, sufficient joint ranges retaining the Haar orders in the table are

$$
\begin{aligned}
\rho_T&\le cL^{-q_o/2}&&\text{native nonnegative, other than one bit},\\
\rho_T&\le c\alpha_o&&\text{native signed},\\
\rho_T&\le ct/L&&\text{exact one bit}.
\end{aligned}
$$

The last condition also controls the upper-bound error $\rho_T/t$. Explicitly, nonnegative partitions allow $L\le c(\log T)^d$ before the address and $L\le c\log T$ after it. Signed partitions allow $L\le c\max\{\log T,t^{(d-1)/2}(\log T)^d\}$ before the address and $L\le c\log T$ after it. One bit allows $L\le ct\log T$ in either order, still subject to $L\ge2$. These are sufficient ranges. Enough labels record any fixed finite roster exactly, consistent with the table's lower bounds containing negative error terms. All additional conclusions are written arguments within this mixture experiment.

## Joint readings of mod-four passage and a squarefree denominator {#ou-native-mixture-divisibility-flags}

**MODEL / ARGUED** What phase information do two divisibility flags retain? The unit-seed mod-four flag of [§15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3) is completely blind on its own; eligibility of a scalar FRACTRAN instruction at a fixed background integer retains one direction. Their joint record reveals the sole present prime's phase direction when exactly five registered primes are missing. With one missing prime the rank stays unchanged, but the mixture risk changes from cubic to quadratic. We derive the fibers from the actual guards and then apply the [classification of all partitions](#ou-native-mixture-partitions).

Keep $(p_1,\ldots,p_6)=(2,3,5;7,11,13)$ and positive-sign incidence, writing

$$
u_j(s)=(1+s_j)/2,\qquad D(s)=\prod_{j=1}^6p_j^{u_j(s)},\qquad s=(A,B)\in\{-1,1\}^6.
$$

Here $u_j(s)$ is an address bit; write the phases separately as $\theta_j=\gamma\log p_j\bmod2\pi$ and $x_j=\cos\theta_j$. At seed $q=1$ the quaternion numerator is $(1+A)(1-B)=(4-2d_H,\,A-B-A\times B)$. The preceding componentwise calculation gives residue $(0,0,0,0)$ for even $d_H$ and $(2,2,2,2)$ for odd $d_H$. Let the passage flag $P=1$ denote the former case. Then

$$
\eta=2P-1=(-1)^{d_H}=\prod_{j=1}^6s_j,
\qquad p=(1-\eta)/2\equiv\sum_{j=1}^6u_j(s)\pmod2.
$$

The scalar probe separately fixes $n>0$ and tests only the singleton program $[1/D(s)]$ at each address, defining $E_n(s)=\boldsymbol1_{\{D(s)\mid n\}}$. [OMEGA MATH §16.1](https://books.trureturing.org/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.html#sec-om-ch16-scalar-fractran) explains the frozen [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff). The [D5 wrapper](https://github.com/the-omega-institute/trureturing/blob/2c3d54d03766411aea1aa0b43b5759c028db7c25/D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.lean#L53) at the Books pin `2c3d54d03766411aea1aa0b43b5759c028db7c25` calls `Fractran.step_iff`; that commit's [dependency record](https://github.com/the-omega-institute/trureturing/blob/2c3d54d03766411aea1aa0b43b5759c028db7c25/Meta/omegamath-release.json) fixes the actual source to `omegamath@c64650600c048fead65474535c97ea3586d63c28`. Its [`Rule`, `Divides` and `Step`](https://github.com/the-omega-institute/omegamath/blob/c64650600c048fead65474535c97ea3586d63c28/src/OmegaMath/Computability/Fractran.lean#L21-L55) store positive numerator and denominator as predecessor plus one, require a quotient $q$ with $Dq=n$, and output $q\cdot1$. Thus this probe returns $\operatorname{some}(n/D)$ exactly when $E_n=1$, and $\operatorname{none}$ otherwise. Numerator $1$ creates no cancellation exception; $D=1$ returns $\operatorname{some}(n)$.

Every record uses the same fixed $n$. This tests eligibility of one scalar instruction, without asserting priority in an ordered program or admissibility at an arbitrary rotor input. The mod-four flag and scalar guard are distinct rules, read on the same address in this page's preparation experiment. Keep fixed $0<a<1$ and $\beta=a/6$, the common hidden coin, independent use of the public encoder per mark, independent retention and the observed count. Each record $Y=P,E_n,(P,E_n)$ uses the full $(\gamma,Y)$ benchmark with that same $Y$.

### Missing primes, score rows and exact ranks

Let $M=\{j:p_j\nmid n\}$, $k=|M|$, and $v=\sum_{j\in M}e_j$, where $e_j$ is the standard basis of six-dimensional space. Since $D$ is squarefree, $E_n=1$ precisely when every missing sign is $-1$; higher prime exponents and other prime factors of $n$ do not affect eligibility. Under uniform addresses, $s\mapsto-s$ preserves $P$ and reverses every coordinate, so both rows of $P$ have $\pi=1/2$ and $b=0$. Its two hypotheses agree at every phase and every $t$. At $k=0$, $E_n$ is constant one and the joint record is also blind. For $k\ge1$,

$$
\begin{aligned}
\pi_{E=1}&=2^{-k},& b_{E=1}&=-v,\\
\pi_{E=0}&=1-2^{-k},& b_{E=0}&=v/(2^k-1),& K_E&=vv^\top/(2^k-1).
\end{aligned}
$$

Present coordinates are free and balanced in the eligible fiber; the zero mean over all addresses then gives the ineligible row. Hence $K_E$ has rank one. At $k=1$ this reads exactly the missing bit. For $k\ge2$, missing coordinates in the ineligible fiber vary and have means strictly between zero and one, placing the partition in the native signed class.

Label joint records by $(\eta,E)$. Dividing each fiber size below by $64$ gives $\pi_y$, and every row has score $z_y=\beta b_y\cdot x$; its mixture likelihood ratio uses $w_y,h_y$ from the [partition formula](#ou-native-mixture-partitions). For $k=5$, $r$ is the sole present coordinate.

| Missing count | Joint fiber | Size | Mean row $b_y$ |
| --- | --- | ---: | --- |
| $0$ | $(\eta,1)$, $\eta=\pm1$ | $32$ | $0$ |
| $1\le k\le4$ | $(\eta,1)$, $\eta=\pm1$ | $2^{5-k}$ | $-v$ |
| $1\le k\le4$ | $(\eta,0)$, $\eta=\pm1$ | $32-2^{5-k}$ | $v/(2^k-1)$ |
| $5$ | $(\eta,1)$, $\eta=\pm1$ | $1$ | $-v-\eta e_r$ |
| $5$ | $(\eta,0)$, $\eta=\pm1$ | $31$ | $(v+\eta e_r)/31$ |
| $6$ | $(+,1)$ | $1$ | $-v$ |
| $6$ | $(+,0)$ | $31$ | $v/31$ |
| $6$ | $(-,0)$ | $32$ | $0$ |

For the rows with $1\le k\le4$, the eligible fiber at fixed parity has at least two free signs. Flipping the coordinate being averaged together with another free coordinate preserves parity, so every free-coordinate mean is zero. Each complete parity half-cube also has zero mean. Subtracting its eligible part from its $32$ addresses gives the ineligible row. At $k=5$, all five missing signs are negative and $\eta=-s_r$, leaving one eligible address $s=-v-\eta e_r$ at each parity. The other $31$ addresses sum to its negative. At $k=6$, the unique eligible address is all negative and even; all $32$ odd addresses are ineligible with mean zero. This also accounts for every empty fiber.

Summing $\pi_yb_yb_y^\top$ over the table gives

$$
K_{P,E}=\begin{cases}
0,&k=0,\\
vv^\top/(2^k-1),&1\le k\le4,\\
(vv^\top+e_re_r^\top)/31,&k=5,\\
vv^\top/62,&k=6.
\end{cases}
$$

Thus the joint ranks are respectively $0,1,2,1$. At $k=5$, $v,e_r$ are nonzero and orthogonal, and the two independent row directions are $v+e_r$ and $v-e_r$. Their zero hyperplanes cut the active plane into four open chambers. Every other informative case has one normal line. The exact one-mark sign budgets $(L_*^{\rm pre},L_*^{\rm post})$ are therefore $(2,2)$ at rank one and $(4,2)$ at rank two; a blind record needs one label.

At $k=1$, every coordinate of each of the four joint fibers is fixed or balanced, so the partition remains native nonnegative. It is no longer an exact one-bit partition: another fiber with the same missing sign as the native address but opposite parity has the same positive score, giving positive nonmatches; the opposite missing sign gives negative nonmatches. Thus $K$ stays unchanged but the cubic exception disappears. For $k=2,3,4,5,6$, joint ineligible fibers have varying, unbalanced coordinates, so all these partitions are signed.

### Mixture risks, finite height and the additional direction

Substitution into the [uniform risk bounds](#ou-native-mixture-partition-rates) gives the following Haar scales $A_o(t,L)$ for $0<t\le1$. For the independent Binomial or Poisson count families with bounded mean used on this page, $c\Pr(J=2)A_o\le\Delta^o_{h,L}\le CA_o$, with constants independent of $t,L$ and the encoder. A fixed positive Poisson rate, or an actual two-mark mass bounded below, makes these uniformly sharp orders.

| Record and background | Class and rank | Applicable budget | $A_{\rm pre}$ | $A_{\rm post}$ |
| --- | --- | --- | --- | --- |
| $P$, every $k$; $E_n$ or joint, $k=0$ | Blind, $0$ | $L\ge1$ | $0$ | $0$ |
| $E_n$, $k=1$ | Exact one bit, $1$ | $L\ge2$ | $t^3L^{-2}$ | $t^3L^{-2}$ |
| Joint, $k=1$ | Nonnegative, not one bit, $1$ | $L\ge2$ | $t^2L^{-2}$ | $t^2L^{-2}$ |
| $E_n$, $2\le k\le6$; joint, $k=2,3,4,6$ | Signed, $1$ | $L\ge1$ | $tL^{-2}$ | $tL^{-2}$ |
| Joint, $k=5$ | Signed, $2$ | $L\ge1$ | $\max\{tL^{-2},t^{3/2}L^{-1}\}$ | $tL^{-2}$ |

The two terms in the last row cross at $L\asymp t^{-1/2}$. Signed bounds hold at every budget; the sign threshold answers when one-mark risk can be preserved exactly. Below threshold in the other informative classes, a fixed budget still has the lower bound $c_L\Pr(J=1)t$. Every record has exactly zero risk gap at $t=0$.

At finite height, retain the [frozen RH, C.1 and bounded-jitter inputs](#ou-native-mixture-partition-height), with $\rho_T=C_0/\log T$. With actual two-mark mass bounded below, sufficient ranges preserving the sharp orders in the table are $\rho_T\le ct/L$ for exact one bit; $\rho_T\le c/L$ for rank-one quadratic and rank-one signed records; and $\rho_T\le c\max\{L^{-1},t^{1/4}L^{-1/2}\}$ before the rank-two joint record, with $\rho_T\le c/L$ after it. The error scales are respectively $t,t^2,t$, as in the three classes of the general partition table; the first condition also controls the one-bit upper bound $Ct^2(t+\rho_T)L^{-2}$. These are sufficient joint ranges, not assertions of unlimited resolution at a fixed finite catalogue.

For a concrete background take $n=13$, so $M=\{1,2,3,4,5\}$ and $r=6$. Put $D_\eta(x)=(P_1-P_0)(\eta(s)=\eta,E_n=1\mid x)$. Each eligible cell is a singleton. Subtracting the two common-coin mixture laws directly gives

$$
D_\eta(x)=\frac{t\beta}{64}(-v\cdot x-\eta x_r),\qquad
D_+(x)-D_-(x)=-\frac{t\beta}{32}x_r,\qquad
D_+(x)+D_-(x)=-\frac{t\beta}{32}v\cdot x.
$$

For $t>0$, the sum and difference of the joint cells thus read the combined missing-prime direction and the sole present-prime direction, respectively. The parity marginal remains exactly blind at every phase. Under the uniform address reference law, each parity class has eligible fraction $2^{-k}$ for $k\le5$, so parity and eligibility are even independent there; the additional direction occurs in the joint scores that retain phase.

## Sharp readout budgets for correcting the full gate address {#ou-native-mixture-probe-budget}

**MODEL / ARGUED** Multi-prime eligibility probes cannot save reads when the entire six-prime gate address must survive worst-case flips and erasures. A reliable unit-seed parity flag reduces the required scalar reads, but counting parity among the corruptible outputs gives a different budget. We keep the preceding squarefree denominator and singleton-instruction semantics, reporting only the eligibility bit.

Put $[6]=\{1,\ldots,6\}$ and $Z=\{j\mid u_j(s)=0\}$. For each $M\subseteq[6]$ fix the background in advance as

$$
n_M=\prod_{j\notin M}p_j,\qquad
E_M(Z)=\boldsymbol1_{\{D(s)\mid n_M\}}
=\boldsymbol1_{\{M\subseteq Z\}},\qquad
P(Z)=\boldsymbol1_{\{|Z|\text{ is even}\}}.
$$

Here $2P-1=\prod_js_j=(-1)^{|Z|}$ fixes the orientation of the flag. Every output position in the fixed nonadaptive list reads the same sampled address. Repeated reads of a background each count as a position, and their errors may be fully correlated. Every positive integer background affects eligibility only through its missing set $M$, so this representation covers all fixed-background scalar eligibility probes. The mask $M=\varnothing$ always reports one.

Take nonnegative integers $e,f$. At each mark at most $f$ positions are marked erasures, and at most $e$ of the remaining bits are flipped. Write

$$
q=2e+f+1=2h+o,\qquad h=\lfloor q/2\rfloor,\quad o\in\{0,1\},\qquad B=6h+5o.
$$

A reliable $P$ is supplied outside corruption and the ordinary-read count. Ordinary parity reads share the aggregate flip and erasure budget with eligibility reads. For a fixed number $b\ge0$ of ordinary copies of $P$, put $a_b=(q-b)_+=\max\{q-b,0\}$. The sharp minima are

| Parity available | Minimum eligibility reads | Minimum total ordinary reads |
| --- | --- | --- |
| No parity read | $6q$ | $6q$ |
| One extra reliable $P$ | $B$ | $B$, plus one reliable flag |
| Fixed $b$ ordinary copies of $P$ | $\max\{6a_b,B\}$ | $b+\max\{6a_b,B\}$ |
| Exactly one ordinary $P$, $q=1$ | $5$ | $6$ |
| Exactly one ordinary $P$, $q\ge2$ | $6(q-1)$ | $6q-5$ |
| Optimizing the number of ordinary copies of $P$ | Depends on the optimal $b$ | $7h+6o$ |

**Distance and indistinguishable witnesses.** Regard the noiseless readout list as a binary codeword. Ordinary outputs need Hamming distance at least $q$ between every two distinct addresses. With reliable $P$, the distance condition applies only to distinct addresses of the same parity. For sufficiency, two candidates each differing from a received word at at most $e$ unerased positions can differ at at most $2e+f$ positions overall. Conversely, for a pair at distance $d\le2e+f$, erase $\min\{f,d\}$ disagreements and split the remaining at most $2e$ disagreements into two groups of at most $e$ each. Use one candidate's bits on one group and the other's on the other group. Both candidates can produce this same received word. In the reliable case choose a same-parity pair, so the known flag agrees too. The distance condition is therefore necessary and sufficient. A decoder can enumerate all $64$ addresses and select the unique candidate satisfying the known parity and error budget.

Let $r_i$ count copies of the singleton missing-set probe $M=\{i\}$. Addresses $Z=\varnothing$ and $Z=\{i\}$ differ only at these eligibility positions, and their parities differ. Addresses $Z=\{i\}$ and $Z=\{j\}$ differ only at these two types of singleton position, and have equal parity. Every probe list with ordinary parity must therefore satisfy

$$
r_i\ge a_b,\qquad r_i+r_j\ge q\quad(i\ne j).
$$

Reliable parity requires only the second inequality. Every probe with $|M|\ge2$ contributes zero distance to these witness pairs. Conversely, using only singleton probes, let $\Delta=Z\mathbin{\triangle}Z'$. Their eligibility distance is $\sum_{i\in\Delta}r_i$. If $|\Delta|$ is odd, ordinary parity adds $b$, and a single-coordinate constraint makes the total at least $q$. A nonempty even $\Delta$ contains at least two coordinates, so a pair constraint supplies the required distance. Reliable parity needs only this even case. Thus singleton probes attain all the lower bounds.

To minimize the sum under the pair constraints, put $m=\min_i r_i$. If $m\le h$, the other five entries are at least $q-m$, giving

$$
\sum_i r_i\ge m+5(q-m)=5q-4m\ge6h+5o=B.
$$

If $m\ge h+1$, the sum is at least $6h+6\ge B$. The vector $r^*=(h+o,h+o,h+o,h+o,h+o,h)$ attains $B$. Adding the coordinate lower bound also forces a sum of at least $6a_b$, and $r_i=\max\{a_b,r_i^*\}$ attains $\max\{6a_b,B\}$. Indeed, integer $a_b\le h$ leaves $r^*$ unchanged, while $a_b\ge h+1$ makes all six entries equal to $a_b$. This includes the boundaries $q=1$, $b\ge q$, and zero repetitions.

Now optimize over $b$. For $q=2h$, on $b\le h$ the total is $12h-5b$, and on $b\ge h$ it is $6h+b$. The unique optimum is $b=h$, with total $7h$. For $q=2h+1$, on $b\le h$ the total is $12h+6-5b$, and on $b\ge h+1$ it is $6h+5+b$. Exactly $b=h,h+1$ minimize it, both giving $7h+6$. In particular, at $q=1$ both choices $b=0,1$ require six ordinary reads.

All constructions use the concrete background integers

$$
(n_1,\ldots,n_6)=(30030/p_1,\ldots,30030/p_6)
=(15015,10010,6006,4290,2730,2310),\qquad
E_{\{j\}}=1-u_j(s).
$$

At $q=1$ with reliable $P$, omit the prime-$13$ read at $n_6=2310$ and recover its bit from $P$ and the other five. For one flip and no erasure, $q=3$ requires $18$ scalar reads without parity, $11$ with reliable parity, or $12$ scalar reads plus one ordinary parity read. For flips alone, substituting $q=2e+1$ gives $12e+6$ without parity, $6e+5$ with reliable parity, and an optimized ordinary total of $7e+6$. For erasures alone substitute $q=f+1$, retaining both parity cases. These budgets concern eligibility bits in a fixed list with each readout position counted separately.

**Risk transfer retaining only the decoded address.** Write $S$ for the sampled sign tuple. If every retained mark satisfies the stated budget, its decoded address obeys $\widehat S=S$ pointwise, independently of the phase law. Let the receiver retain $S$ as the visible record alongside a phase label with at most $L$ values, and give the encoder exactly the inputs of the corresponding pre-address or post-address experiment. The decoded full record $(\gamma,S)$ and compressed record $(\ell,S)$ then coincide with those of the exact six-sign experiment, with the same observed count and full benchmark. This pointwise identity holds even when errors are correlated across marks. The original assumptions of independent preparations, fresh randomness for the common kernel at each mark, independent retention, and an observed independent count remain in force.

The [partition risk bounds](#ou-native-mixture-partition-rates) therefore apply with the bilateral, nonnegative, non-bit record and $d=6$. For fixed $0<a<1$, $0<t\le1$, and a positive Poisson rate, the pre-address Haar gap for $L\ge94572$ is $\Theta(t^2L^{-1/3})$, and the post-address gap for $L\ge2$ is $\Theta(t^2L^{-2})$. The independent Binomial or Poisson families of bounded mean retain the original lower bound's actual factor $\Pr(J=2)$. Finite height inherits the [frozen RH, Landau and bounded-jitter inputs](#ou-native-mixture-partition-height), with error scale $t^2\rho_T^2$ and $\rho_T=C_0/\log T$. With actual two-mark mass bounded below, sufficient ranges preserving the orders are $L\le c(\log T)^6$ before the address and $L\le c\log T$ after it. At $t=0$ the hypotheses agree and every risk gap is zero.

This transfer concerns the experiment retaining the decoded address. If raw corrupted strings are also delivered, the same equivalence follows under the additional assumption of a known channel depending only on the address and having the same law under both hypotheses. For several marks this assumption applies to the joint channel given all addresses. The deterministic probe budgets themselves require neither RH nor a phase law. Finite-height risk conclusions retain the original theorem's arithmetic inputs and statistical assumptions.

## Adaptive reads and the exact role of reliable parity {#ou-native-mixture-adaptive-probe-budget}

**MODEL / ARGUED** Choosing each probe from earlier replies can reduce the worst-case cost of correcting the full gate address. Without parity, the exact budget falls from the fixed list's $6(2e+f+1)$ to $7e+6+f$. Extra reliable parity lowers the adaptive budget to $6e+5+f$, while optional, counted and corruptible mod-four reads cannot lower the total ordinary-read budget. We give a written proof for all nonnegative integers $e,f$.

Keep the six registered primes, the scalar singleton instruction $[1/D(s)]$ with eligibility bit $E_M(Z)=\boldsymbol1_{\{M\subseteq Z\}}$, and the unit-seed quaternion mod-four flag $P(Z)=\boldsymbol1_{\{|Z|\text{ is even}\}}$. The unknown $Z$ stays fixed throughout a mark. Each eligibility query resets to its prescribed background $n_M$ and reports eligibility alone, without feeding a previous FRACTRAN output into the next query. Every positive integer background still corresponds to some $M\subseteq[6]$. A deterministic strategy chooses its next query or stops using only earlier bits, erasures and extra reliable $P$ if supplied. It must decode exactly for every address and transcript with at most $e$ wrong nonerased bits and $f$ marked erasures. The budget is worst-case decision-tree depth.

| Parity available | Minimum total ordinary reads |
| --- | --- |
| No parity read | $6(e+1)+e+f=7e+6+f$ |
| Extra reliable $P=0$ or $P=1$, exact separately | $5(e+1)+e+f=6e+5+f$ |
| Optional ordinary $P$ chosen adaptively, sharing the corruption budget | $6(e+1)+e+f=7e+6+f$ |

The reliable flag is outside the counted and corruptible reads. The third row permits omitting $P$ entirely and counts each actual mod-four query as one ordinary read.

**An attaining schedule.** Inspect the six singleton eligibility probes in turn, repeating each until one value occurs $e+1$ times among its nonerased replies. This value is correct because at most $e$ replies in total are wrong. Each coordinate collects exactly $e+1$ correct replies, all excess wrong replies total at most $e$, and erasures total at most $f$. This proves the upper bounds in the first and third rows. With reliable parity inspect any five coordinates and recover the sixth from $P$, giving the second upper bound.

**A lower bound when each query isolates at most one candidate.** Suppose a restriction has $N\ge2$ candidates and every legal query is constant on them or distinguishes one candidate from all the others. Call the others' common answer ordinary and the isolated candidate's answer exceptional, allowing numerical polarity to vary with the query. Every exact strategy of bounded depth requires at least

$$
f+(N-1)(e+1)+e
$$

reads. First return $f$ erasures, leaving every candidate feasible. Then return ordinary answers to nonconstant queries and truthful answers to constants. Let $c_i$ count nonerased queries isolating candidate $i$. Candidate $i$ has discrepancy count exactly $c_i$ on this path, so it remains feasible while $c_i\le e$. Until $N-1$ distinct candidates have reached count $e+1$, at least two candidates remain feasible and the strategy cannot stop. Bounded depth therefore forces this path to reach a query about to eliminate the $(N-1)$st candidate.

Just before that pivotal query, call its candidate $i$ and the other feasible candidate $j$. Already $N-2$ candidates have each been isolated at least $e+1$ times, $c_i=e$, and $c_j=r\le e$. From the pivotal query onward, answer truthfully for address $i$. Address $i$ has exactly $e$ earlier errors and no later errors. Candidate $j$ has $r$ earlier discrepancies and gains at most one per further query, so eliminating it requires at least $e-r+1$ suffix queries. Including the pivotal query, the prefix and suffix together require at least

$$
f+(N-2)(e+1)+e+r+(e-r+1)
=f+(N-1)(e+1)+e.
$$

The entire final transcript comes from the single fixed true address $i$, with $e$ errors and $f$ erasures. Constants only add length. The argument includes $N=2$, $e=0$ and $f=0$ and does not assume queries can split arbitrary subsets of candidates.

**Witnesses for the three modes.** Without parity restrict to the seven addresses $\varnothing,\{1\},\ldots,\{6\}$. A singleton mask $M=\{i\}$ isolates $\{i\}$ and every other eligibility query is constant. Ordinary $P$ isolates $\varnothing$, so allowing adaptive mod-four queries preserves the same $N=7$ lower bound. Both modes therefore require $6(e+1)+e+f$.

For the odd class with reliable $P=0$, take the six addresses $\{1\},\ldots,\{6\}$. Every eligibility query is constant or isolates one address. For the even class with reliable $P=1$, fix reference coordinate $6$ and take $\varnothing$ and the five addresses $\{6,i\}$ for $1\le i\le5$. Mask $M=\{6\}$ isolates the empty set with answer zero. Masks $M=\{i\}$ and $\{6,i\}$ isolate their pair with answer one. The empty mask $M=\varnothing$ is constant one and every other query is constant zero. Each class has $N=6$, giving $5(e+1)+e+f$ separately. Additional counted ordinary copies of $P$ are constant within either known class and cannot improve this lower bound.

To compare with the [fixed-list budgets](#ou-native-mixture-probe-budget), retain $q=2e+f+1=2h+o$ with $o\in\{0,1\}$. Without parity the saving is $5(e+f)$. With reliable parity the fixed budget is $B=6h+5o=3q+2o$, so the saving is

$$
B-(6e+5+f)=2f-2+2o
=\begin{cases}2f,&f\text{ is even},\\2(f-1),&f\text{ is odd}.\end{cases}
$$

Thus with reliable parity, flips alone or at most one erasure give no adaptive saving, while $f\ge2$ gives a strict saving. For one flip and no erasure, no parity needs $13$ reads against the fixed list's $18$, and either reliable parity class needs $11$ under both schedules. For no flip and one erasure, no parity needs $7$ against $12$, while reliable parity needs $6$ under both schedules. The noiseless boundaries are six and five reads, respectively.

**The phase experiment after decoding.** The schedules realize $\widehat S=S$ pointwise for every admissible transcript, including errors correlated across marks. Retain only the decoded record $Y=S$. Give the phase encoder exactly the original experiment's inputs, with the address disclosed at its prescribed time in the chosen pre-address or post-address order. This gives the same full record $(\gamma,S)$ and compressed record $(\ell,S)$ as the [fixed-list risk transfer](#ou-native-mixture-probe-budget). Query histories and read counts are not delivered as extra observations. Keep the original iid preparations, independent fresh use of the common kernel per mark, independent retention, the same observed independent count, and the actual $\Pr(J=2)$ factor. Full and encoded risks thus equal their original experiments exactly under both Haar and finite height, with the original RH, Landau and bounded-jitter inputs retained at finite height. Read budgets are per mark and change neither retention nor phase sampling. The deterministic budget theorem itself needs no phase hypothesis.
