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

This page records both sign tuples exactly, or the specified tuple exactly in a one-side experiment. The proved invertible oriented bilateral Hopf record is a relabeling of the bilateral signs, so the result applies unchanged. Seed-fidelity coarsening merges addresses and can make the native-match score negative. It requires a separate analysis, and no mixture rate for that coarsening is asserted here. All results are manual arguments within the stated model.
