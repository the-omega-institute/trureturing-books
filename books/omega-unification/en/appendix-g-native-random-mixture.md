# Encoding Order for a Mixture of Native Addresses and Randomized Preparation {#ou-native-random-mixture}

**MODEL / ARGUED** When preparation usually follows the deterministic address and occasionally uses the randomized law, observation order still changes the compression rate. At zero mixing the two orders are exactly equivalent. In a positive-rate Haar–Poisson experiment, every fixed positive proportion retains the pre-address orders $L^{-2/3}$ on one side and $L^{-1/3}$ bilaterally, and the common post-address order $L^{-2}$. More generally, when $\Pr(J=1)>0$, a coefficient uniformly quadratic in the mixing proportion requires preserving the optimal one-mark decision first. This page supplies that threshold, complete bounds, and the finite-height transfer. The record table, counts, and risk bounds for the original [purely randomized preparation](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk) continue to apply.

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
