# G.8.2 Stability of native population calibration

`ARGUED` For a known preparation, the [finite population identification argument](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration) shows that the first $2m-2$ shortest-duration prefix probabilities jointly determine the positive gain and the relative weights on the orbit. How far can the parameters move when these probabilities have small errors? On every declared compact positive parameter box, the inverse satisfies a uniform Lipschitz bound. We prove smoothness and full column rank throughout the positive domain, control both near and far secants on the box, and transfer the resulting error bound to finite-horizon probability predictions for the original paths. The inverse constant is proved to exist; its numerical value remains unevaluated.

When the original Poisson preparation's width and center are also unknown, the [enlarged parameter-box result](#ou-native-unknown-preparation-stability) proves that finitely many original prefixes, with a box-dependent length, identify gain, relative weights, squared width and squared center, with a Lipschitz inverse in these coordinates. The proof separates tangents using all moments, extracts a finite block of full rank, then controls near and far parameter pairs separately. Centered preparations are included; the center magnitude has a square-root bound there.

As gain tends to zero, what remains visible if the comparator can recalibrate the same unknown relative weights? The [full-record boundary expansion](#ou-native-zero-record-law) gives two scales: zero-gain weights absorb the $\kappa\log^2(1/\kappa)$ one-completion drift exactly, while every fixed joint record of length at least two retains dependence of order $\kappa\log(1/\kappa)$. The [independent-path detection scale for fixed records](#ou-native-zero-detection) is consequently $n\kappa^2\log^2(1/\kappa)$. If a growing common record length can be chosen in advance, the [completion-budget result](#ou-native-growing-record-budget) proves that an allowance $B_0(k)$ admits consistent detection exactly when $kB_0(k)\to\infty$, through an allocation and test that do not know the true weights. Longer records resolve the conditional rows retained by independently prepared paths; one path or a fixed number of paths still faces an exact collision obstruction. The joint inverse bound also cannot remain uniform as the gain floor tends to zero. All deductions below are `ARGUED` written mathematics within the stated `MODEL`.

## The original experiment, parameters and result {#ou-native-stability-setting}

`MODEL` Fix a known, nonexceptional complete finite native orbit $O$. Retain all 64 addresses, the strict guard $0<u_\alpha(q)=q\cdot g_\alpha q<1$, the original durations $\tau_\alpha(q)=-\log u_\alpha(q)$ and every address multiplicity. Write its distinct durations and original legal address counts as

$$
T_O=\{t_1<\cdots<t_m\},\qquad m\ge2,\qquad c_j=c_O(t_j)>0.
$$

Conjugation preserves the duration histogram, so $c_j$ does not depend on the current orbit point. All attained weights are strictly positive and finite. Set

$$
b_j=c_jw(e^{-t_j}),\quad r_j=b_j/b_1,\quad
d_j=t_j-t_1>0\quad(2\le j\le m),\qquad d_1=0.
$$

Each path starts at an instruction epoch from a known ray, independently of its mark. Preparations are independent across paths; each path draws its hidden mark $\Lambda$ once and retains it thereafter. Use the original full, known Poisson law

$$
p_\lambda=\frac{a m_\lambda}{Z_a(u_0)}
\left[\frac1{a^2+(u_0-\lambda)^2}+\frac1{a^2+(u_0+\lambda)^2}\right],
\qquad a>0,
$$

where $\lambda$ ranges over all distinct positive zero ordinates and $m_\lambda$ is their multiplicity. Both signs are aggregated, $\sum_\lambda p_\lambda=1$, and the support is infinite with positive masses. The [frozen classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), `D5/S3/Zeros/GRH.riemannHypothesis`, supplies these zeros' critical-line positions. Preparation, persistence and raw-clock units remain separate premises of this experiment.

Put $\eta_j=\log r_j$ and use Euclidean coordinates in the fixed raw-duration units:

$$
\theta=(\kappa,\eta_2,\ldots,\eta_m)\in
\mathcal D=(0,\infty)\times\mathbb R^{m-1},\qquad N=2m-2.
$$

The original conditional duration probabilities and population moment map are

$$
\begin{aligned}
S_\theta(\lambda)&=\sum_{j=2}^m e^{\eta_j-\kappa d_j\lambda},\qquad
x_\theta(\lambda)=(1+S_\theta(\lambda))^{-1},\\
f_{\theta,\lambda}(t_1)&=x_\theta(\lambda),\qquad
f_{\theta,\lambda}(t_j)=x_\theta(\lambda)e^{\eta_j-\kappa d_j\lambda}\quad(j\ge2),\\
F_h(\theta)&=\sum_\lambda p_\lambda x_\theta(\lambda)^h
=\Pr_\theta(\tau_1=\cdots=\tau_h=t_1),\quad 1\le h\le N,\\
F(\theta)&=(F_1(\theta),\ldots,F_N(\theta)).
\end{aligned}
$$

For each address in duration class $j$, denote the original address kernel by $K_{\theta,\lambda}(q,\alpha)=f_{\theta,\lambda}(t_j)/c_j$. Conditional on the mark, the durations are IID by the [histogram argument for the original kernel](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail); the rays need not be independent. There is no spectral truncation, mark refresh or address removal.

**Compact-box stability result (written deduction).** On $\mathcal D$, the map $F$ is $C^\infty$, injective, and satisfies $\operatorname{rank}DF=m$ everywhere. For every nonempty box

$$
B=[\kappa_-,\kappa_+]\times\prod_{j=2}^m[\eta_j^-,\eta_j^+],
\qquad 0<\kappa_-\le\kappa_+<\infty,
\qquad -\infty<\eta_j^-\le\eta_j^+<\infty,
$$

there is a finite constant $L_B$ such that all $\theta,\theta'\in B$ satisfy

$$
\|\theta-\theta'\|_2\le L_B\|F(\theta)-F(\theta')\|_2.
$$

Both parameter and moment vectors use Euclidean norms. The constant depends on the fixed orbit, full prior, box endpoints and units. It covers every face, edge and corner, and allows degenerate coordinate intervals. The following sections supply all dependencies of this result.

## Differentiating the full law without spectral moments {#ou-native-stability-smoothness}

Choose any compact neighborhood inside $\mathcal D$, with gain bounded below by $a_*>0$ and finite upper bounds on all weight ratios. Each positive-order parameter derivative $\partial^\alpha(x_\theta^h)$ is a finite sum of terms whose denominator is a positive integer power of $1+S_\theta$ and whose numerator contains at least one factor $e^{\eta_j-\kappa d_j\lambda}$, possibly multiplied by a finite power of $\lambda$. A gain derivative introduces $-d_j\lambda$, while a log-ratio derivative retains the corresponding exponential term. Repeated product and chain rules give this structure. The denominator is at least one and the other exponential factors are bounded on the neighborhood, so for a constant $C_{\alpha,h}$ independent of $\lambda$ and a nonnegative integer $q$,

$$
|\partial^\alpha(x_\theta(\lambda)^h)|
\le C_{\alpha,h}(1+\lambda^q)e^{-a_*d_2\lambda}.
$$

The right side has a finite supremum on $\lambda\ge0$. Multiplying by $p_\lambda$ gives a summable uniform majorant; the zero-order function itself lies in $[0,1]$. Dominated convergence permits termwise differentiation of every finite order and proves continuity of the resulting derivatives. For difference quotients, first apply the mean value theorem within a slightly larger positive neighborhood and then use the same majorant. Thus $F\in C^\infty(\mathcal D)$, and the derivative and infinite-sum exchanges below are legitimate.

The [original law's tail estimate](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) is $\Pr(\Lambda>T)\sim A\log T/T$, with $A=a/(\pi Z_a(u_0))>0$. Tonelli's identity $\mathbb E\Lambda=\int_0^\infty\Pr(\Lambda>T)\,dT$ gives $\mathbb E\Lambda=\infty$. Positive-gain exponential damping supplies the required domination; a finite first spectral moment would be a false premise.

## Tangent zero counting and full column rank {#ou-native-stability-rank}

We first prove the needed zero bound. If $a_1,\ldots,a_k$ are distinct real numbers and each $P_j$ is a nonzero real polynomial of degree at most one, the nonzero function

$$
G(\lambda)=\sum_{j=1}^kP_j(\lambda)e^{-a_j\lambda}
$$

has at most $2k-1$ distinct real zeros. These blocks are linearly independent: order the $a_j$ increasingly, divide an identity by the slowest-decaying exponential, and let $\lambda\to\infty$. Every other polynomial times exponential tends to zero, so the first polynomial must tend to zero and must therefore vanish identically. Repeat for each block.

Induct on the number of blocks for the zero bound. With $k=1$, it is the bound for an affine polynomial. For $k>1$, divide $G$ by $e^{-a_1\lambda}$ and differentiate twice, killing the first polynomial. Each remaining polynomial becomes $(D+a_1-a_j)^2P_j$, where $D=d/d\lambda$. For nonzero $b$, the map $D+b$ is invertible on polynomials of degree at most one. Thus these blocks remain nonzero with distinct exponents. By induction the new function has at most $2k-3$ distinct zeros. If the original function had $2k$ distinct zeros, two applications of Rolle's theorem would give at least $2k-2$ new zeros, a contradiction. Applying this argument to any finite selection of zeros also excludes infinitely many zeros.

Now fix $\theta\in\mathcal D$ and a direction $v=(v_0,v_2,\ldots,v_m)$. Set

$$
\begin{aligned}
H_v(\lambda)&=\sum_{j=2}^m r_j(v_j-v_0d_j\lambda)e^{-\kappa d_j\lambda},\\
\dot x(\lambda):=D_vx_\theta(\lambda)&=-x_\theta(\lambda)^2H_v(\lambda),\\
(DF(\theta)v)_h&=h\sum_\lambda p_\lambda
x_\theta(\lambda)^{h-1}\dot x(\lambda).
\end{aligned}
$$

Distinct $d_j$ give distinct exponents. Block independence shows that $H_v\equiv0$ forces every $v_0d_jr_j=0$ and $v_jr_j=0$, hence $v=0$. If $v\ne0$, remove zero blocks and apply the bound: $H_v$ has at most $2(m-1)-1=N-1$ distinct real zeros.

Suppose instead that $v\ne0$ and $DF(\theta)v=0$. List only the zeros $\ell_1<\cdots<\ell_k$ in $\lambda>0$ at which $\dot x$ changes sign; $k\le N-1$. Since

$$
\frac{d}{d\lambda}x_\theta(\lambda)
=\kappa x_\theta(\lambda)^2\sum_{j=2}^m r_jd_je^{-\kappa d_j\lambda}>0,
$$

one choice of the overall sign in the polynomial

$$
Q(s)=\varepsilon\prod_{i=1}^k(s-x_\theta(\ell_i)),\qquad
\varepsilon\in\{1,-1\},
$$

makes $Q(x_\theta(\lambda))\dot x(\lambda)\ge0$, strictly positive outside the finite zero set of $H_v$. The empty product is one. Both factors change sign at each listed crossing; a tangency changes neither sign. Since $\deg Q\le N-1$, write $Q(s)=\sum_{h=1}^N a_hh s^{h-1}$. It follows that

$$
\sum_\lambda p_\lambda Q(x_\theta(\lambda))\dot x(\lambda)
=\sum_{h=1}^N a_h(DF(\theta)v)_h=0.
$$

The left side converges absolutely because $Q$ is bounded on $[0,1]$ and $\dot x$ has the uniform bound already proved. Infinite positive-mass support cannot lie within the finite zero set. At least one summand is strictly positive and all others are nonnegative, a contradiction. Hence $\ker DF(\theta)=\{0\}$ and the column rank is the parameter dimension $m$.

## From local derivatives to global secants on a box {#ou-native-stability-secants}

Injectivity uses the [existing polynomial separator proof](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration). That proof uses equality of $F_1,\ldots,F_N$ alone: a nonzero difference of the two exponential sums has at most $N-1$ zeros. Its sign-changing crossings yield a polynomial $P$ of degree at most $N$ for which $P(x)-P(y)$ is nonnegative everywhere and strictly positive when $x\ne y$. Equal moments make its full-law average zero; infinite positive-mass support forces equality of the exponential sums. Exponential independence and positive coefficients then equate their smallest exponents $\kappa d_2=\kappa'd_2$, giving the same gain, and their remaining coefficients give the same $r_j$. Thus $F(\theta)=F(\theta')$ if and only if $\theta=\theta'$. Global injectivity is not inferred from derivative rank.

On the fixed compact box $B$, continuity and full rank give

$$
\sigma_B=\min_{\theta\in B}\sigma_{\min}(DF(\theta))>0,
$$

where $\sigma_{\min}$ denotes the smallest singular value. A singleton $B$ is trivial. Otherwise put $D_B=\operatorname{diam}B>0$. Uniform continuity of $DF$ on $B$ gives $0<\rho\le D_B$ such that points at distance at most $\rho$ satisfy $\|DF(\theta)-DF(\theta')\|_{\rm op}\le\sigma_B/2$. The box is convex, so for $h=\theta'-\theta$ with $\|h\|_2\le\rho$, the integral Taylor formula gives

$$
\begin{aligned}
F(\theta')-F(\theta)
&=DF(\theta)h+\int_0^1[DF(\theta+sh)-DF(\theta)]h\,ds,\\
\|F(\theta')-F(\theta)\|_2&\ge(\sigma_B/2)\|h\|_2.
\end{aligned}
$$

More distant pairs belong to the compact set $\{(\theta,\theta')\in B^2:\|\theta-\theta'\|_2\ge\rho\}$. It excludes the diagonal, and continuity and injectivity imply

$$
\delta_B(\rho)=\min_{\substack{\theta,\theta'\in B\\
\|\theta-\theta'\|_2\ge\rho}}
\|F(\theta)-F(\theta')\|_2>0.
$$

We may therefore take $L_B=\max\{2/\sigma_B,D_B/\delta_B(\rho)\}$. Omit the second term if the chosen far-pair set is empty. Every box boundary point still lies in the open domain $\mathcal D$, so neighborhood derivatives and the segment formula apply there too. The far-pair step ensures the global conclusion: integrating a lower singular-value bound alone would not control cancellation in a vector integral.

This constructs a finite real $L_B$ but supplies no certified numerical lower bound for $\sigma_B$ or $\delta_B(\rho)$. A floating-point Jacobian, a finite grid or full rank at one fitted point cannot replace these bounds over the whole box.

## Report errors, fit residuals and independent paths {#ou-native-stability-errors}

Let the true $\theta$ belong to $B$, and suppose a report $y\in\mathbb R^N$ satisfies $\|y-F(\theta)\|_2\le\epsilon$. For any $\widehat\theta\in B$, denote its actual fit residual by $\xi=\|F(\widehat\theta)-y\|_2$. The triangle inequality and the compact inverse bound give

$$
\|\widehat\theta-\theta\|_2\le L_B(\epsilon+\xi)=:E.
$$

A report outside $F(B)$ has no literal inverse; the selected fit and its residual must be specified. A minimum-residual fit exists by compactness. Since the true parameter is a candidate, this fit has residual at most $\epsilon$ and parameter error at most $2L_B\epsilon$. An optimization tolerance $\tau\ge0$ above the minimum residual gives $L_B(2\epsilon+\tau)$ instead. If $y\in F(B)$ is inverted exactly, then $\xi=0$ and the factor two drops. These are mathematical properties of fitting, without a specified solution algorithm.

Coordinatewise moment probability errors at most $\delta$ give $\epsilon=\sqrt N\delta$. If two population laws on the same labelled duration records satisfy $\operatorname{TV}(Q_N,\widetilde Q_N)\le\delta$, each shortest-prefix event also has error at most $\delta$, yielding the same implication. Here and below, $\operatorname{TV}(P,Q)=\sup_A|P(A)-Q(A)|$; on a common discrete alphabet it is half the $\ell^1$ distance between probability masses.

The parameter bound gives $|\widehat\kappa-\kappa|\le E$ and $|\widehat\eta_j-\eta_j|\le E$, hence

$$
e^{-E}\le\widehat r_j/r_j\le e^E.
$$

Since $r_j=(c_j/c_1)w(e^{-t_j})/w(e^{-t_1})$, the known multiplicities cancel, and the same multiplicative bound applies to the estimated physical weight ratios. Relative gain error is at most $E/\kappa_-$. In the original weights, equal moments correspond exactly to the same gain and a common positive scale on this orbit. The common weight scale, off-orbit weights, ordinate sign and occurrence labels within one ordinate remain invisible.

**Finitely many independent preparations.** For $n$ independent original paths, each retaining its first $N$ completions, let $I_{i,h}$ indicate that path $i$ has duration $t_1$ on its first $h$ completions, and put $\widehat M_h=n^{-1}\sum_iI_{i,h}$. For fixed $h$, these are independent Bernoulli observations with mean $F_h(\theta)$. Different $h$ within one path need not be independent.

To make the probability bound explicit, a centered Bernoulli log moment generating function and its first derivative vanish at zero. Its second derivative is a tilted Bernoulli variance, at most $1/4$. Integrating twice gives $\mathbb E e^{s(I-\mathbb EI)}\le e^{s^2/8}$. Multiply over independent paths and apply the exponential Markov inequality, choosing $|s|=4\delta$ for the upper and lower tails. A single frequency has deviation probability at most $2e^{-2n\delta^2}$. A union bound over the $N$ frequencies then gives

$$
\Pr\!\left(\max_{1\le h\le N}|\widehat M_h-F_h(\theta)|>\delta\right)
\le2N e^{-2n\delta^2}.
$$

For $0<\alpha<1$, a minimum-residual fit of $\widehat M$ over the box consequently satisfies, with probability at least $1-\alpha$,

$$
\|\widehat\theta-\theta\|_2
\le2L_B\sqrt{\frac{N\log(2N/\alpha)}{2n}}.
$$

Independence comes from different preparations; successive completions within one path are not independent population redraws. This conditional probability bound still contains the unevaluated $L_B$ and supplies no certified numerical sample size. Common positive support also continues to exclude a universally zero-error parameter certificate from finite data.

## Finite-horizon prediction for the original paths {#ou-native-stability-prediction}

How does parameter error affect the same original process? Put

$$
R_B=\sum_{j=2}^m e^{\eta_j^+},\qquad
A_B=\frac{R_B}{e\kappa_-},\qquad
K_B=\sqrt{A_B^2+\frac{m-1}{16}},
$$

where $e$ is the base of the natural logarithm. Fix the current state and a finite mark $\lambda$, write $f_j=f_{\theta,\lambda}(t_j)$, and let $\mathbb E_f$ denote expectation under this one duration-class distribution. The conditional address distribution is uniform within each class. Its one-step total-variation derivative in the gain direction is

$$
\frac12\sum_\alpha|\partial_\kappa K_{\theta,\lambda}(q,\alpha)|
=\frac\lambda2\mathbb E_f|d-\mathbb E_fd|
\le\lambda\mathbb E_fd
\le\sum_{j=2}^m r_j\lambda d_je^{-\kappa d_j\lambda}
\le A_B.
$$

The first inequality uses $d\ge0$ and $|d-\mathbb E_fd|\le d+\mathbb E_fd$. The last uses $s e^{-\kappa_-s}\le1/(e\kappa_-)$ with $s=d_j\lambda$. The corresponding derivative for each $\eta_j$ is $f_j(1-f_j)\le1/4$. Integrate along the segment within the box and apply Cauchy-Schwarz to obtain, uniformly over states and finite marks,

$$
\operatorname{TV}(K_{\theta,\lambda}(q,\cdot),K_{\theta',\lambda}(q,\cdot))
\le A_B|\kappa-\kappa'|+\frac14\sum_{j=2}^m|\eta_j-\eta_j'|
\le K_B\|\theta-\theta'\|_2.
$$

Let $\mathcal P_\theta^{(\ell)}$ be the full addressed path law of the first $\ell$ completions from the same known epoch start. Draw the same original mark for both processes, and maximally couple each address choice while their paths agree. Each step has discrepancy probability at most the preceding bound. A union bound over the finite steps, followed by mixing under the same full $p$, yields

$$
\operatorname{TV}(\mathcal P_\theta^{(\ell)},\mathcal P_{\widehat\theta}^{(\ell)})
\le\min\{1,\ell K_BE\}.
$$

This coupling retains the persistent mark of each path and all addresses. Complete rays, raw durations and source-held clock records are deterministic functions of the same addressed records, so total variation cannot increase under these readouts. For a fixed raw-clock budget $T$ from an epoch start, $\ell=\lfloor T/t_1\rfloor+1$ choices suffice to include the budget-crossing instruction, giving the same finite bound. For a measurable reading $g$ with values in $[a_g,b_g]$, the layer-cake identity $\mathbb Eg=a_g+\int_{a_g}^{b_g}\Pr(g>s)\,ds$ further gives

$$
|\mathbb E_\theta g-\mathbb E_{\widehat\theta}g|
\le(b_g-a_g)\min\{1,\ell K_BE\}.
$$

This predicts unconditioned finite records from the fixed preparation. Conditioning on an arbitrary rare history can amplify errors and requires an additional positive likelihood bound. No uniform total-variation bound for the entire infinite future follows. The box endpoints give an explicit forward factor $K_B$, while the composed moment-to-prediction bound still contains the unevaluated $L_B$.

## Connecting probability errors to timing errors {#ou-native-stability-observation}

Shortest-prefix events require every original completion to be visible and the same duration label to be decoded correctly. The [complete-ray and jump-time contract](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction) supplies exact durations. Endpoint snapshots, hidden intermediate jumps, selective retention and stationary or Palm starts with hidden age do not automatically supply this population law.

A small additive duration error alone is not a small event-probability error: reporting every true $t_1$ as $t_1+\varepsilon$, for any arbitrarily small nonzero $\varepsilon$, makes the literal shortest-prefix frequency zero. A sufficient additional decoder contract uses the known finite duration set. Put $g=\min_{j<m}(t_{j+1}-t_j)>0$, require each duration error to be strictly below $g/2$, and decode to the nearest duration; the labels are then exact. If each completion timestamp has error at most $\delta_t$, a duration difference has error at most $2\delta_t$, so $2\delta_t<g/2$ suffices.

More generally, if a readout contract bounds the probability of any wrong label among the first $h$ completions by $\beta_h$, coupling true and reported records gives $|M_h^{\rm report}-M_h|\le\beta_h$. Combine this bias with frequency-estimation errors before forming a moment-vector error budget. Label errors need not be independent. No such budget for an actual instrument is supplied here. Noisy rays likewise require a declared metric, error bound and decoding margin.

An unknown external clock scale also needs separate treatment. If labels are correctly decoded independently of that clock, $F$ still identifies intrinsic gain using intrinsic $d_j$. Substituting reported gaps $s d_j$ into the same exponential family instead gives matching gain $\kappa/s$. Probability stability cannot replace unit conversion or physical clock calibration.

## Finite prefixes and a compact inverse for unknown Poisson preparation {#ou-native-unknown-preparation-stability}

Use $A=a^2$, $V=u^2$, $s=A+V$, $c=A-V$, $R_{A,V}$, $\mathcal S$ and the full masses $p_{A,V}$ from the [population equivalence classification within the same preparation family](appendix-g-native-population-clock-calibration.md#ou-population-unknown-preparation). The orbit, strict guard, all addresses, actual durations and multiplicities, raw units and persistent mark on each path are unchanged. Put

$$
\xi=(\kappa,\eta_2,\ldots,\eta_m,A,V),\qquad
M_h(\xi)=\sum_\lambda p_{A,V}(\lambda)x_\theta(\lambda)^h,\qquad
\Phi_H(\xi)=(M_1(\xi),\ldots,M_H(\xi)).
$$

**Result (`ARGUED`).** For every predeclared nonempty compact box

$$
\mathcal B=[\kappa_-,\kappa_+]\times\prod_{j=2}^m[\eta_j^-,\eta_j^+]
\times[A_-,A_+]\times[V_-,V_+],\qquad
\kappa_->0,\quad A_->0,\quad 0\le V_-\le V_+,
$$

with finite endpoints and each lower endpoint at most its upper endpoint, there are an integer $H_{\mathcal B}<\infty$ and a constant $L_{\mathcal B}<\infty$ such that

$$
\|\xi-\xi'\|_2\le L_{\mathcal B}
\|\Phi_{H_{\mathcal B}}(\xi)-\Phi_{H_{\mathcal B}}(\xi')\|_2
\qquad(\xi,\xi'\in\mathcal B).
$$

Thus the exact population law of the first $H_{\mathcal B}$ original completions identifies the parameter quotient among tuples in the box. Degenerate intervals are allowed, including $V_-=V_+=0$. Length and constant depend on the orbit, full zero set and multiplicities, units and box. Their existence is proved here; their values and optimality are not. Neither a common finite length on the whole domain nor sufficiency of the known-preparation length $2m-2$ is established or refuted. Comparators outside the box are not excluded by this finite result.

### Full-spectrum smoothness and infinite tangent separation {#ou-native-unknown-preparation-tangents}

First justify differentiation. The original [zero count and full-spectrum tail estimate](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) give the positive-zero count with multiplicity $N_+(T)=O(T\log T)$, hence $\sum_\lambda m_\lambda/\lambda^2<\infty$ by dyadic summation: the sum on $[2^k,2^{k+1})$ is $O(k2^{-k})$, and finitely many low marks do not affect convergence. In a slightly larger neighborhood of the box, keep $A>0$ and $s>0$, allowing slightly negative $V$ to cover the centered boundary. This is a mathematical extension for differentiation; experimental and comparison parameters still satisfy $V\ge0$. The denominator

$$
D(y)=y^2+2cy+s^2=(y+s)^2-4Vy
$$

is strictly positive at every actual $y=\lambda^2$. For $V<0$ this is immediate; for $V\ge0$ it equals $[A+(\lambda-u)^2][A+(\lambda+u)^2]$ with $u=\sqrt V$. Bounded parameters give a uniform lower bound from the leading term $y^2$ at large $y$, and continuity gives a uniform positive bound at the finitely many low marks. Write $R=y^{-1}(1+s/y)/(1+2c/y+s^2/y^2)$. For sufficiently large $y$, the denominator in parentheses is uniformly at least $1/2$, and every fixed-order parameter derivative of the ratio is uniformly bounded. Thus $|\partial^\alpha R_{A,V}(y)|\le C_\alpha/y$, with low marks absorbed into the constant. The normalizer $\mathcal S$ has a positive lower bound on the compact neighborhood, so

$$
|\partial^\alpha p_{A,V}(\lambda)|\le C_\alpha\frac{m_\lambda}{\lambda^2}.
$$

Together with the [positive-gain exponential derivative bounds](#ou-native-stability-smoothness), this gives a uniform summable majorant for every term obtained by product differentiation. Apply the mean value theorem to difference quotients within the larger neighborhood, then dominated convergence. Each $M_h$ is smooth and has a smooth extension to an open neighborhood of $V=0$. In particular, in any parameter direction, $\sum_n|\dot p_n|<\infty$ and $\sum_np_n|\dot x_n|<\infty$, where $p_n=p_{A,V}(\lambda_n)$, $x_n=x_\theta(\lambda_n)$ and a dot denotes that directional derivative. The divergent first spectral moment is never assumed finite.

Now suppose $D M_h(\xi)v=0$ for every $h\ge1$. Normalization also gives $D M_0v=0$. The functional

$$
\mathcal L(\varphi)=\sum_{n\ge1}
[\dot p_n\varphi(x_n)+p_n\dot x_n\varphi'(x_n)]
$$

is bounded in the $C^1[0,1]$ norm and vanishes on every polynomial. To extend this to $C^1$, use the [polynomial approximation in the moment-uniqueness proof](appendix-g-native-population-clock-calibration.md#ou-population-unknown-preparation) to approximate the continuous derivative $\varphi'$ uniformly by polynomials $q_k$. Set $P_k(z)=\varphi(0)+\int_0^zq_k(t)\,dt$. Then $P_k\to\varphi$ in $C^1$, so $\mathcal L(\varphi)=0$.

Each $x_n$ is isolated. Choose a smooth function supported in an open interval containing that atom alone, first with value zero and derivative one at $x_n$, giving $p_n\dot x_n=0$, then with value one and derivative zero, giving $\dot p_n=0$. Such functions are obtained by multiplying $(z-x_n)$ or one by a smooth cutoff equal to one near $x_n$. Thus every $\dot x_n=\dot p_n=0$.

Direct differentiation of the original kernel gives

$$
\dot x(\lambda)=-x(\lambda)^2
\sum_{j=2}^m r_j(\dot\eta_j-\dot\kappa d_j\lambda)e^{-\kappa d_j\lambda}.
$$

The [zero bound for affine polynomials times exponentials](#ou-native-stability-rank) forces the sum to vanish identically when it vanishes at infinitely many $\lambda_n$. Exponential-block independence and $r_j,d_j>0$ give $\dot\kappa=\dot\eta_j=0$. Meanwhile $\dot p_n=0$ gives $\dot R/R=\dot{\mathcal S}/\mathcal S$ at every $y_n=\lambda_n^2$. This is a rational identity, whose left side tends to zero at infinity. Hence $\dot{\mathcal S}=0$ and $\dot R=0$. The numerator of the latter derivative is

$$
\dot sD(y)-(y+s)(2\dot c\,y+2s\dot s).
$$

Its constant coefficient is $-s^2\dot s$, so $\dot s=0$; its $y^2$ coefficient then gives $\dot c=0$. Thus $\dot A=\dot V=0$. The infinite moment derivative has trivial kernel in all $m+2$ ambient directions, including at $V=0$. The squared-center coordinate preserves rank at that boundary.

### Extracting finite rank and controlling near and far secants {#ou-native-unknown-preparation-secants}

Fix $\xi$. The decreasing finite-dimensional subspaces $\ker D\Phi_H(\xi)$ have zero intersection, so the kernel is already zero for some finite $H$. There are finitely many dimension drops; after the last one the nested subspaces have the same dimension, coincide, and equal their zero intersection. Full column rank persists in a neighborhood. A finite cover of $\mathcal B$ and the maximum of its selected lengths give one $h_0$ for which $D\Phi_{h_0}$ has full column rank throughout the box. Therefore

$$
\sigma=\min_{\xi\in\mathcal B}\sigma_{\min}(D\Phi_{h_0}(\xi))>0.
$$

For a singleton box the result is immediate. Otherwise, uniform continuity of the derivative gives $0<\rho\le\operatorname{diam}\mathcal B$ such that derivatives at box points at distance at most $\rho$ differ by at most $\sigma/2$. The line-segment Taylor remainder in the convex box yields

$$
\|\Phi_{h_0}(\xi')-\Phi_{h_0}(\xi)\|_2
\ge(\sigma/2)\|\xi'-\xi\|_2\qquad(\|\xi'-\xi\|_2\le\rho).
$$

The remainder control is essential; integrating a singular-value lower bound alone would ignore vector cancellation. The far-pair set $\mathcal C=\{(\xi,\xi')\in\mathcal B^2:\|\xi-\xi'\|_2\ge\rho\}$ is compact and avoids the diagonal. By [global injectivity of all moments](appendix-g-native-population-clock-calibration.md#ou-population-unknown-preparation), each far pair differs in some $M_h$. The difference stays nonzero on an open neighborhood of that pair; a finite subcover selects finitely many such $h$. Take $H_{\mathcal B}$ as their maximum together with $h_0$. Then

$$
\delta=\min_{(\xi,\xi')\in\mathcal C}
\|\Phi_{H_{\mathcal B}}(\xi)-\Phi_{H_{\mathcal B}}(\xi')\|_2>0,
\qquad
L_{\mathcal B}=\max\{2/\sigma,\operatorname{diam}(\mathcal B)/\delta\}.
$$

If there are no far pairs, omit the second term. Adding coordinates cannot decrease the output norm for near pairs, so the same length controls both classes of secants. This proves finite sufficiency and the inverse bound on the whole box, including degenerate intervals and its centered face. Compactness alone has not been used to assert finite injectivity, and no numerical certification of $\sigma,\delta$ is supplied.

### Independent-preparation fitting and the center metric {#ou-native-unknown-preparation-fit}

Abbreviate $H=H_{\mathcal B}$, $L=L_{\mathcal B}$. If $\|y-\Phi_H(\xi)\|_2\le\epsilon$ and a box-constrained fit has actual residual $\zeta=\|\Phi_H(\widehat\xi)-y\|_2$, then $\|\widehat\xi-\xi\|_2\le L(\epsilon+\zeta)$. Compactness ensures that a minimum-residual fit exists, with error at most $2L\epsilon$. For $n$ independent preparations, each retained for $H$ completions, fit the shortest-prefix frequencies $\widehat M_h$. The [existing independent Bernoulli frequency proof](#ou-native-stability-errors) gives

$$
\Pr\!\left(\max_{1\le h\le H}|\widehat M_h-M_h|>\varepsilon\right)
\le2H e^{-2n\varepsilon^2},\qquad
\|\widehat\xi-\xi\|_2\le
2L\sqrt{\frac{H\log(2H/\alpha)}{2n}}
$$

where the second bound holds for a minimum-residual fit with probability at least $1-\alpha$, $0<\alpha<1$. Prefixes within a path need not be independent. Since $H,L$ are unevaluated, this is not a certified numerical sample size, and no fitting algorithm is specified. Common positive support of every finite realized record still excludes universally error-free certificates.

If $E$ bounds the error in squared coordinates, gain and each $\eta_j$ have error at most $E$, the original relative weights satisfy $e^{-E}\le\widehat r_j/r_j\le e^E$, and

$$
|\widehat a-a|\le\frac{E}{2\sqrt{A_-}},\qquad
\big||\widehat u|-|u|\big|\le\sqrt{|\widehat V-V|}\le\sqrt E.
$$

If $|u|,|\widehat u|\ge v_->0$, the latter bound improves to $E/(2v_-)$. A Lipschitz inverse in center magnitude generally fails through zero. On the original complete Pell orbit take $\kappa=a=1$ and every attained weight equal to one, and compare $u=h$ with $u=0$. The $\ell^1$ smoothness above gives $\operatorname{TV}(p_{1,h^2},p_{1,0})=O(h^2)$, with subscripts still denoting $(A,V)$. Mixing the same conditional kernels is a probability kernel, so the total variation distance of the complete original record at any finite length is also at most $O(h^2)$, whereas center magnitudes differ by $|h|$. Every fixed finite collection of bounded population readings changes by $O(h^2)$, refuting that Lipschitz assertion. For the selected finite full-rank prefixes on a box containing this parameter line, the inverse bound also gives an output difference at least $h^2/L$. The output difference is therefore $\Theta(h^2)$, attaining the square-root exponent.

### Width collapse and boundary scope {#ou-native-unknown-preparation-boundaries}

The positive width floor has an actual within-family reason. On the same original complete Pell orbit choose an actual ordinate $\lambda_*$, set $u=\lambda_*$ and let $a\downarrow0$. After removing the common factor $a/Z_a(u)$ from the original paired kernel, the central term is at least $m_{\lambda_*}/a^2$. The sum of all remaining paired kernels is uniformly bounded: finitely many low ordinates are isolated from $\lambda_*$, and high ordinates are controlled by $C m_\lambda/\lambda^2$. Thus $1-p_{a^2,\lambda_*^2}(\lambda_*)=O(a^2)$. For a fixed $\Delta>0$, compare

$$
\kappa'=\kappa+\Delta,\qquad
r_j'=r_j e^{\Delta d_j\lambda_*}.
$$

These are fixed positive finite weights, and the two original conditional address kernels agree exactly at $\lambda_*$. Their mixed record laws share the same component of mass $p_{a^2,\lambda_*^2}(\lambda_*)$. Total variation is therefore at most $O(a^2)$ for every finite length, while gain separation remains $\Delta$. Every $a>0$ retains every actual mark and address. This rules out a uniform Lipschitz inverse after removing the width floor when output error is measured by record total variation or a fixed finite collection of bounded readings. It is a conditioning obstruction, not an exact collision at a positive finite width.

At $\kappa=0$, preparation is entirely invisible while the full duration row identifies every weight ratio; for $m=1$, gain and preparation are always invisible. The [fixed-preparation saturation and zero-gain obstructions](#ou-native-stability-boundaries) also lie within the enlarged family by holding $a,u$ fixed. The zero-gain expansions and growing-budget results below retain their respective fixed full priors; they do not optimize over unknown preparations. The unknown-preparation result varies parameters within the same full-spectrum Poisson family, without refreshing marks, adding a signed sensor or changing the original observation contract. Statistical identification of the quotient remains distinct from selecting a physical preparation, clock unit or complete unification.

## Noncompact saturation and the zero-gain boundary {#ou-native-stability-boundaries}

Fix finite log ratios $\eta$ and compare $\theta_k=(k,\eta)$ with $\theta_k'=(k+1,\eta)$. Their parameter distance is one, while $x_{\theta_k}(\lambda),x_{\theta_k'}(\lambda)\to1$ at every finite $\lambda>0$. Dominated convergence, using $0\le x^h\le1$, sends both moment vectors to $(1,\ldots,1)$ and their mutual distance to zero. This falsifies the claim that a uniform inverse Lipschitz constant exists on all of $\mathcal D$; it even excludes uniform continuity of the unrestricted inverse. Every finite $k$ still uses all original marks and legal edges; the limit is a comparison. At fixed gain, sending all $\eta_j$ together to $+\infty$ and comparing common shifts of one also sends both moment vectors to zero while their parameter distance stays $\sqrt{m-1}$. Moving compact boxes can therefore have progressively worse, though finite, conditioning constants.

As $\kappa\downarrow0$, dominated convergence first gives the continuous extension

$$
x_0=(1+\sum_{j=2}^m r_j)^{-1},\qquad
F_h(0,\eta)=x_0^h.
$$

For $m\ge3$, different positive ratio vectors can have the same sum, so this $F$ loses individual ratios; $m=2$ has no such sum ambiguity. The richer full duration row still satisfies $r_j=f_0(t_j)/f_0(t_1)$, so zero gain does not erase its weight ratios. Also, $F_2-F_1^2$ is zero at zero gain and strictly positive at positive gain because $x_\theta(\Lambda)$ is nonconstant. Exact population moments can thus distinguish this boundary.

Positive-domain smoothness cannot extend through this heavy-tail boundary. At each finite mark, the right gain difference quotient of $x_\theta^h$ tends to

$$
h\lambda x_0^{h+1}\sum_{j=2}^m r_jd_j.
$$

The difference quotients are nonnegative, so Fatou's lemma and $\mathbb E\Lambda=\infty$ send the right difference quotient of $F_h$ at zero to $+\infty$. There is no finite gain derivative there, and that column cannot be described as zero. The constant-duration case $m=1$ is different: gain is always invisible. Zero weights, infinite weights, an altered or unknown prior, and changed preparations lie outside this result.

### The full finite record near zero gain {#ou-native-zero-record-law}

Fix the true positive finite weights and let gain $k=\kappa\downarrow0$. The zero-gain comparator may change its weights with $k$, but must share one row across all independent paths. Keep the orbit's actual $t_j,c_j$, the fixed raw units and the full prior $p$. For example, the [complete Pell-orbit histogram](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) is

$$
\begin{array}{c|rrrrrrrr}
e^{-t_j}&17/18&8/9&5/6&2/3&5/9&1/2&5/18&2/9\\
c_j&4&2&4&8&4&2&8&8
\end{array}.
$$

The argument retains every actual duration class. For $z\ge0$, define the zero-gain row, the finite exponential family and its derivative at zero by

$$
\pi_j=\frac{b_j}{\sum_i b_i},\qquad
f_j(z)=\frac{\pi_j e^{-d_jz}}{\sum_i\pi_i e^{-d_iz}},\qquad
\bar d=\sum_i\pi_i d_i,\qquad v_j=f_j'(0)=\pi_j(\bar d-d_j).
$$

Thus $\sum_jv_j=0$, and $f(k\lambda)$ is the original conditional duration row. For a fixed integer $\ell\ge1$, on the alphabet $\{1,\ldots,m\}^{\ell}$ put

$$
G_\ell(z)=f(z)^{\otimes\ell},\qquad
P_\ell=\pi^{\otimes\ell},\qquad
Q_\ell(k)=\mathbb E_pG_\ell(k\Lambda).
$$

This is the exact population probability vector of the first $\ell$ whole completions. For $\sum_jh_j=0$, define the product-family tangent

$$
T_\ell(h)=\sum_{r=1}^{\ell}
\pi^{\otimes(r-1)}\otimes h\otimes\pi^{\otimes(\ell-r)},
\qquad G_\ell'(0)=T_\ell(v).
$$

The [original full-prior tail](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) supplies an integrable remainder as well as an equivalence:

$$
\begin{aligned}
\overline p(T):=\Pr(\Lambda>T)
&=A\frac{\log T+b_0}{T}+O\!\left(\frac{\log T}{T^2}\right),\\
A&=\frac{a}{\pi Z_a(u_0)}>0,\qquad b_0=1-\log(2\pi),\\
L&=\log(1/k),\qquad \beta=\frac A2 kL^2,\qquad \epsilon=AkL.
\end{aligned}
$$

**Two-term full-vector expansion.** For each fixed $\ell$, in any finite-dimensional norm,

$$
\begin{aligned}
Q_\ell(k)&=P_\ell+\beta T_\ell(v)+\epsilon B_\ell+O(k),\\
B_\ell&=b_0G_\ell'(0)
+\int_0^1\frac{G_\ell'(z)-G_\ell'(0)}z\,dz
+\int_1^\infty\frac{G_\ell'(z)}z\,dz.
\end{aligned}
$$

Vector integrals are coordinatewise. To prove convergence and the remainder, take a coordinate $g$ of $G_\ell$. The one-row normalizer is bounded below by $\pi_1>0$. The finite exponential sums give bounded $g'$, $g'(z)-g'(0)=O(z)$ near zero, and $g'(z)=O(e^{-d_2z})$ at infinity. In particular, $g'$ is absolutely integrable. From $g(k\lambda)-g(0)=\int_0^{k\lambda}g'(z)\,dz$, the absolute bound $\int_0^\infty|g'(z)|\overline p(z/k)\,dz\le\int_0^\infty|g'(z)|\,dz$ permits exchange of the original infinite sum and integral, giving

$$
\mathbb E_pg(k\Lambda)-g(0)
=\int_0^\infty g'(z)\overline p(z/k)\,dz.
$$

Choose a fixed $T_0>1$ for which the tail formula holds on $T\ge T_0$. The interval $0<z<kT_0$ contributes $O(k)$, and the absolute contribution of the tail remainder is at most

$$
Ck\|g'\|_\infty\int_{T_0}^\infty\frac{\log T}{T^2}\,dT=O(k).
$$

The remaining main term is $Ak\int_{kT_0}^\infty g'(z)(L+\log z+b_0)\,dz/z$. Write $g'(z)=g'(0)\mathbf1_{z<1}+r(z)$ in this integral. The constant part integrates to $g'(0)(L^2/2+b_0L+O(1))$. Since $r(z)=O(z)$ near zero and decays exponentially for $z>1$, both $\int|r(z)|/z\,dz$ and $\int|r(z)\log z|/z\,dz$ are finite. Extending its lower integration endpoint to zero introduces an error $O(k^2L)$ after multiplication by $k$; the remaining integral without $L$ is $O(k)$. This proves the displayed $B_\ell$ and $O(k)$ remainder. Splitting at $z=1$ compensates an integral in fixed units and changes no spectral mass. The proof never differentiates an infinite first spectral moment.

### Exact one-completion fitting and the joint residual {#ou-native-zero-residual}

Let $\mu_k=Q_1(k)$ be the exact one-completion row. Every entry is strictly positive. Every positive probability row $q$ is realized by legal zero-gain weights: assign $w_0(e^{-t_j})=Cq_j/c_j$, $C>0$, at the finitely many distinct attained overlaps and keep the original positive finite function elsewhere. This finite modification defines one positive finite weight function for the entire orbit; it preserves measurability if required of the original function. Thus the zero-gain comparison family is exactly all $q^{\otimes\ell}$ with $q_j>0$ and $\sum_jq_j=1$. In particular, $q=\mu_k$ matches $\ell=1$ exactly at every gain. Any number of independent one-completion paths still has no separation.

Write $\Delta(z)=f(z)-\pi$, and put

$$
\begin{aligned}
H_\ell(z)&=G_\ell(z)-P_\ell-T_\ell(\Delta(z)),\\
R_\ell&=\int_0^\infty\frac{H_\ell(z)}{z^2}\,dz.
\end{aligned}
$$

Here $H_\ell(z)=O(z^2)$ near zero and is bounded at infinity, so the integral converges absolutely. The one-completion expansion gives $\mu_k-\pi=\beta v+\epsilon B_1+O(k)$; the quadratic product remainder is $O(\beta^2)=o(k)$. Since $H_\ell(0)=H_\ell'(0)=0$, both boundary values of $H_\ell(z)/z$ vanish in integration by parts. Hence

$$
B_\ell-T_\ell(B_1)
=\int_0^\infty\frac{H_\ell'(z)}z\,dz
=R_\ell,\qquad
Q_\ell(k)-\mu_k^{\otimes\ell}=\epsilon R_\ell+O(k).
$$

The total mass and every one-coordinate marginal of $H_\ell$ vanish identically, and therefore so do those of $R_\ell$. We have $R_1=0$, while for two completions,

$$
R_2=\int_0^\infty\frac{\Delta(z)\Delta(z)^{\mathsf T}}{z^2}\,dz,
\qquad
C_{11}:=(R_2)_{11}=\int_0^\infty\frac{(f_1(z)-\pi_1)^2}{z^2}\,dz>0.
$$

This matrix is positive semidefinite. Since $m\ge2$ and all weights are positive, $f_1(z)$ increases strictly from $\pi_1$, proving the strict inequality. For every fixed $\ell\ge2$, each pair marginal of $R_\ell$ is $R_2$, so $R_\ell\ne0$. In particular, the existing prefix readings satisfy

$$
V_k:=F_2(k,\eta)-F_1(k,\eta)^2
=\operatorname{Var}_p(f_1(k\Lambda))
=\epsilon C_{11}+O(k).
$$

At every $k>0$, $f_1(k\lambda)$ is nonconstant on the infinite positive-mass support, so $V_k>0$. Every zero-gain product law has zero such covariance. Two completions therefore suffice to distinguish zero from positive gain; this does not identify every positive parameter pair from two completions. The original $N=2m-2$ identification result keeps its scope. An isolated scalar $F_h$ can instead be matched by setting the zero-gain row's $q_1=F_h^{1/h}$.

Longer records require more than pair interactions. Expanding $(\pi+\Delta(z))^{\otimes\ell}$ shows that $H_\ell$ is exactly the sum of all tensors placing $\Delta(z)$ in at least two positions and $\pi$ in the others. Each term is integrable after division by $z^2$. All enter $R_\ell$ at the same $\epsilon$ order and cannot be discarded as higher powers of $k$.

### Information distances after unrestricted weight recalibration {#ou-native-zero-profiles}

Every infimum below ranges over all positive probability rows $q$, allowing $q=q(k)$. For positive probability vectors $U,W$ on the same finite alphabet, use natural logarithms and define

$$
\begin{aligned}
D(U\|W)&=\sum_J U_J\log(U_J/W_J),\\
\chi^2(U\|W)&=\sum_J (U_J-W_J)^2/W_J,\\
H^2(U,W)&=\frac12\sum_J(\sqrt{U_J}-\sqrt{W_J})^2
=1-\sum_J\sqrt{U_JW_J}.
\end{aligned}
$$

Total variation remains $\|U-W\|_1/2$. For fixed $\ell\ge2$, define the finite positive constants

$$
I_\ell=\sum_J\frac{R_\ell(J)^2}{P_\ell(J)},\qquad
c_\ell=\frac12\min_{\sum_jh_j=0}\|R_\ell-T_\ell(h)\|_1.
$$

The sharp leading terms are

$$
\begin{aligned}
\inf_qD(Q_\ell(k)\|q^{\otimes\ell})
&=\frac{\epsilon^2}{2}I_\ell+o(\epsilon^2),\\
\inf_qD(q^{\otimes\ell}\|Q_\ell(k))
&=\frac{\epsilon^2}{2}I_\ell+o(\epsilon^2),\\
\inf_q\chi^2(Q_\ell(k)\|q^{\otimes\ell})
&=\epsilon^2I_\ell+o(\epsilon^2),\\
\inf_qH^2(Q_\ell(k),q^{\otimes\ell})
&=\frac{\epsilon^2}{8}I_\ell+o(\epsilon^2),\\
\inf_q\operatorname{TV}(Q_\ell(k),q^{\otimes\ell})
&=\epsilon c_\ell+o(\epsilon).
\end{aligned}
$$

Reverse $\chi^2$ has the same leading term. For $\ell=1$, all these infima are exactly zero.

**Localizing the global optimization.** The candidate $q=\mu_k$ already gives $O(\epsilon^2)$ upper bounds for the four quadratic distances and an $O(\epsilon)$ total-variation bound. Write $\mathcal A(U,W)=\sum_J\sqrt{U_JW_J}$ for affinity. Jensen's inequality gives $D(U\|W)\ge-2\log\mathcal A(U,W)\ge2H^2(U,W)$; Cauchy–Schwarz gives $\operatorname{TV}^2\le2H^2$ and $\operatorname{TV}\le\sqrt{\chi^2}/2$. For any candidate competitive at these orders, marginal contraction of total variation therefore forces $\|q-\mu_k\|_1=O(\epsilon)$. This excludes distant and simplex-boundary rows without first restricting the unknown weights to a box.

It suffices to write $q=\mu_k+\epsilon h$ with bounded, sum-zero $h$. Every such bounded family of rows is positive for sufficiently small $k$. Finite Taylor expansion of the product gives, uniformly for bounded $h$,

$$
Q_\ell(k)-q^{\otimes\ell}
=\epsilon\{R_\ell-T_\ell(h)\}+o(\epsilon).
$$

For two vectors tending to the strictly positive $P_\ell$, the coordinate Taylor formulas for logarithms, square roots and reciprocals give quadratic coefficients $1/2,1/8,1$, respectively, with weight $1/P_\ell(J)$; the remainders are uniformly $o(\epsilon^2)$ for bounded $h$. These expansions concern the difference between the vectors, so their larger common $\beta$ drift is not counted as residual. The Fisher inner product $\langle U,W\rangle_{P_\ell}=\sum_JU_JW_J/P_\ell(J)$ satisfies

$$
\langle R_\ell,T_\ell(h)\rangle_{P_\ell}=0,\qquad
\|T_\ell(h)\|_{P_\ell}^2=\ell\sum_jh_j^2/\pi_j.
$$

Position by position, the first expression is $\sum_j(h_j/\pi_j)$ times the corresponding zero marginal of $R_\ell$. Cross terms in the second vanish because $\sum_jh_j=0$. Thus the minimum quadratic form is $I_\ell>0$, attained at $h=0$. Forward KL also has the exact identity

$$
D(Q_\ell(k)\|q^{\otimes\ell})
=D(Q_\ell(k)\|\mu_k^{\otimes\ell})+\ell D(\mu_k\|q),
$$

so its unique exact optimal row is $\mu_k$. Total variation requires the separate displayed $\ell^1$ minimum; KL optimality does not establish its optimizer. A one-coordinate marginal of $T_\ell(h)$ is $h$, so $\|T_\ell(h)\|_1\ge\|h\|_1$. The minimization is coercive, and finite-dimensional continuity gives attainment. A zero minimum would force $h=0$ by marginalization, then $R_\ell=0$, contradicting its pair marginal. Hence $c_\ell>0$. Localizing actual near-optimizers and taking convergent subsequences of their bounded $h$ gives the lower bounds; choosing a tangent minimizer gives the upper bounds. This proves the asymptotics of the unrestricted infima.

### Independent paths, confidence and probability noise {#ou-native-zero-detection}

Use the existing first two shortest-prefix frequencies $\widehat M_1,\widehat M_2$, and set $\widehat V=\widehat M_2-\widehat M_1^2$. Each path retains at least two completions; paths are the independent sampling units. The [preceding Bernoulli proof](#ou-native-stability-errors) and a two-event union bound give, for $0<\alpha<1$,

$$
\delta_n=\sqrt{\frac{\log(4/\alpha)}{2n}},\qquad
\Pr(|\widehat V-V_k|>3\delta_n)\le\alpha.
$$

Indeed, two frequency errors at most $\delta_n$ give a squared-frequency error at most $2\delta_n$. Rejecting zero gain when $\widehat V>3\delta_n$ has type-I error at most $\alpha$ for every zero-gain weight row. If the actual $V_k>6\delta_n$, type-II error is also at most $\alpha$. A sufficient symbolic sample bound is $n>18\log(4/\alpha)/V_k^2$. The constant $C_{11}$ is a convergent, unevaluated model integral; this is not a certified numerical sample size for an instrument.

More explicitly, predeclare a signal floor $s_n>0$ before observing data, and require $V_k\ge s_n$ under the alternative. Rejecting when $\widehat V>s_n/2$ bounds each error by $4e^{-ns_n^2/18}$. Thus $ns_n^2\to\infty$ gives consistent detection. For shrinking alternatives with fixed true weights, $V_k\sim\epsilon C_{11}$, so an appropriate predeclared signal floor gives the sufficient scale $n\epsilon^2\to\infty$. This does not assert that one untuned vanishing significance level adapts to every unknown shrinking rate.

The squared scale is necessary as well. Choose the legal zero row $\mu_k$, shared across paths. Its one-path affinity is

$$
\mathcal A_k=\mathcal A(Q_\ell(k),\mu_k^{\otimes\ell})
=1-\epsilon^2I_\ell/8+o(\epsilon^2).
$$

Independence makes the $n$-path affinity exactly $\mathcal A_k^n$. Applying Cauchy–Schwarz to $U-W=(\sqrt U-\sqrt W)(\sqrt U+\sqrt W)$ gives $\operatorname{TV}(U,W)\le\sqrt{1-\mathcal A(U,W)^2}$. The minimum equal-prior average error for a simple pair is $(1-\operatorname{TV})/2$: choosing the larger likelihood at each record makes the sum of the two errors $\sum\min(U,W)=1-\operatorname{TV}$. Consequently, if $n\epsilon^2\to0$, average error tends to $1/2$. If $n\epsilon^2$ stays bounded, $\mathcal A_k^{2n}$ has a positive lower bound and error cannot vanish. This legal zero-gain sequence already supplies a testing lower bound for the whole composite null. Common positive support also excludes a universally zero-error certificate at every finite $n$.

If a probability report has declared per-record total-variation error $\rho$, each of the first two prefix probabilities has bias at most $\rho$, and covariance bias is at most $3\rho$. If reported paths are also independent with this common reported law, replace $\delta_n$ by $\delta_n+\rho$ in the risk bounds. Per-path error control allowing arbitrary dependence between reports does not justify independent-path concentration. For population probability-vector reports alone, write $\Delta_k=\inf_q\operatorname{TV}(Q_\ell(k),q^{\otimes\ell})$. The two families of report balls of radius $\rho$ are disjoint when $2\rho<\Delta_k$. When $2\rho>\Delta_k$, a midpoint between the alternative and a suitable zero law belongs to both. For sufficiently small $k$, total variation attains its minimum on the closed simplex and marginal separation excludes boundary optimizers, so a midpoint also exists at $2\rho=\Delta_k$. The sharp leading radius threshold is $\epsilon c_\ell/2$. Timing errors must first meet the [duration-label decoder contract](#ou-native-stability-observation) before supplying this probability budget.

### Growing records and a predeclared completion allowance {#ou-native-growing-record-budget}

More completions within a path reduce sampling error in its conditional row; more independent paths supply more independent spectral marks. Fix the original orbit, full prior and an unknown true positive row $\pi$ that remains fixed as $k\downarrow0$, retaining $f,Q_\ell,P_\ell$. Predeclare integers $n=n(k)\ge1$, a common finite whole-completion length $\ell=\ell(k)\ge1$, and a test $0\le\phi_k\le1$, interpreted as the probability of rejecting zero gain. Here $B=n\ell$ counts completions. The null and alternative data laws and their errors are

$$
\mathsf N_q=q^{\otimes B},\qquad
\mathsf P_{k,\pi}=Q_\ell(k)^{\otimes n},\qquad
\alpha_k=\sup_{\substack{q_j>0\\\sum_jq_j=1}}\mathbb E_{\mathsf N_q}\phi_k,
\qquad \beta_{k,\pi}=\mathbb E_{\mathsf P_{k,\pi}}(1-\phi_k).
$$

One $q$ must be shared across all paths, although it may recalibrate with $k$. The [legal weight realization of every positive row](#ou-native-zero-residual) already covers this entire composite null. The type-II error $\beta_{k,\pi}$ is distinct from the earlier expansion coefficient $\beta$. Consistency means $\alpha_k,\beta_{k,\pi}\to0$: null risk is uniform over all positive rows, while alternative power holds pointwise for every fixed true positive row. The target $k$ is a shrinking scale declared before observation, without a claim of adaptation to an unknown rate inferred from data.

**Completion-budget result.** For each predeclared, pointwise finite allowance $B_0(k)$, equal-length designs with $n\ell\le B_0$ and one family of tests independent of the true weights have both errors tending to zero for every fixed $\pi$ if and only if $kB_0(k)\to\infty$. They can satisfy $n\ell/B_0\to1$. Necessity constrains every equal-length allocation; sufficiency constructs one allocation. It does not assert that every allocation with $kB\to\infty$ works. We first establish the path-count obstruction and a bound valid at every length, then prove both directions.

**The exact obstruction from persistent atoms.** Put

$$
S_n=\sum_\lambda p_\lambda^n>0.
$$

On the event $\Lambda_1=\cdots=\Lambda_n=\lambda$, all records have one legal common row $q_\lambda=f(k\lambda)$, and this event has mass $p_\lambda^n$. Therefore, for every $k>0$, finite $n,\ell$ and test,

$$
\beta_{k,\pi}\ge\sum_\lambda p_\lambda^n
\mathbb E_{q_\lambda^{\otimes B}}(1-\phi_k)
\ge(1-\alpha_k)S_n.
$$

Each term compares with a legal null sharing one row over the entire experiment; it does not assign different null rows to different paths. Since $S_1=1$, a single path has power at most the uniform null level, however long its record. Separation of the population law $Q_\ell(k)$ from each individual product row and a uniformly valid test from one realized path are different assertions: the former concerns a mixed population, while the latter obeys this convex-mixture inequality. Any fixed prior atom of mass $p_*>0$ gives $S_n\ge p_*^n$, so a bounded path count cannot make both errors vanish.

### A legal-null Hellinger bound uniform over every finite length {#ou-native-all-length-hellinger}

Directly from the full mixture, we prove that finite constants $C_\pi,k_\pi>0$, depending on the fixed orbit, prior and true $\pi$, satisfy

$$
H^2(Q_\ell(k),P_\ell)\le\min\{1,C_\pi k\ell\},
\qquad 0<k<k_\pi,\quad \ell\in\mathbb N,\quad\ell\ge1.
$$

The comparison row is the legal $q=\pi$. No fixed-length expansion remainder is assumed uniform in $\ell$. Write $Z=k\Lambda$, $s(z)=\min(z,1)$ and $D=d_m>0$. The full tail law gives fixed $T_0>1,C_p$ such that $\overline p(T)\le C_p\log T/T$ for $T\ge T_0$. Tonelli yields

$$
a_k:=\mathbb E s(Z)=\int_0^1\overline p(z/k)\,dz
\le kT_0+C_pk\int_{kT_0}^1\frac{\log(z/k)}z\,dz
=O(kL^2).
$$

Also, for $kT_0\le h\le1$, $\Pr(Z>h)\le C_pkL/h$. These are bounded tail integrals under the original full prior; $\mathbb E\Lambda$ remains infinite.

To control mixture likelihoods, define

$$
\begin{aligned}
W(z)&=\sum_j\pi_je^{-d_jz},\qquad \psi(z)=\log W(z),\\
K(z,w)&=\sum_j\frac{f_j(z)f_j(w)}{\pi_j}
=\frac{W(z+w)}{W(z)W(w)}.
\end{aligned}
$$

Differentiation of the finite sum gives $\psi''(z)=\operatorname{Var}_{f(z)}(d)\in[0,D^2/4]$. The upper bound follows by averaging $(d-0)(D-d)\ge0$ and completing the square. Since $\psi(0)=0$, integrating twice gives

$$
0\le\log K(z,w)=\int_0^z\int_0^w\psi''(u+v)\,dv\,du
\le C_0zw,\qquad C_0=D^2/4.
$$

Moreover, $1\le K(z,w)\le R:=1/\pi_1$, because $W(z+w)\le W(z)$ and $W(w)\ge\pi_1$. In the norm $\|a\|_\pi^2=\sum_j a_j^2/\pi_j$, bounded derivatives of the finite family and boundedness of probability rows give $\|f(z)-\pi\|_\pi\le C s(z)$. Hence

$$
0\le K(z,w)-1
=\sum_j\frac{(f_j(z)-\pi_j)(f_j(w)-\pi_j)}{\pi_j}
\le C s(z)s(w).
$$

Explicitly, $f_j'=f_j(\sum_i f_id_i-d_j)$, so $|f_j'|\le D$ can be integrated on $[0,1]$; for $z\ge1$ use the finite norm bound for probability rows. All constants are independent of record length.

For any mixing law $\nu$ of the effective mark, let $M_\ell=\mathbb E_\nu f(Z)^{\otimes\ell}$. Expanding on the finite alphabet and using two independent analytic copies $Z,Z'$ gives the exact identity

$$
1+\chi^2(M_\ell\|P_\ell)
=\sum_J\frac{M_\ell(J)^2}{P_\ell(J)}
=\mathbb E_{\nu\otimes\nu}K(Z,Z')^\ell.
$$

For each finite $\ell$ the integrand is at most $R^\ell$, so the expectation exchanges are valid. The analytic copy does not refresh a mark within a path. Choose fixed $c>0$ with $c\log R\le1/2$. For $1\le\ell\le cL$, the inequality $K^\ell-1\le\ell R^{\ell-1}(K-1)$ gives

$$
\chi^2(Q_\ell(k)\|P_\ell)
\le C\ell R^\ell a_k^2
\le C\ell k^{3/2}L^4=o(k\ell).
$$

The ratio bound is uniform over this whole length range, since $k^{1/2}L^4\to0$.

For $cL<\ell\le1/k$, set

$$
h=\min\left\{1,\sqrt{\frac{L}{2C_0\ell}}\right\},\qquad
\rho=\Pr(Z>h),\qquad
Q_\ell=(1-\rho)Q_{\le h}+\rho Q_{>h}.
$$

This is an exact decomposition of the original mixture. Uniformly in this range, $h/k\to\infty$, and

$$
\rho\le CkL/h
\le C\{kL+k\sqrt{\ell L}\}=O(k\ell),\qquad
\sup_{cL<\ell\le1/k}\rho=O(kL+\sqrt{kL})\to0.
$$

Thus the lower component has positive normalizing mass $1-\rho\ge1/2$, and $\mathbb E[Z\mid Z\le h]\le2a_k$. Omit the upper component if its mass is zero. For $z,w\le h$, we have $C_0\ell h^2\le L/2$. The exact identity and $e^x-1\le xe^x$ therefore yield

$$
\begin{aligned}
\chi^2(Q_{\le h}\|P_\ell)
&\le C_0\ell e^{C_0\ell h^2}
\{\mathbb E[Z\mid Z\le h]\}^2\\
&\le C\ell k^{3/2}L^4=o(k\ell).
\end{aligned}
$$

Concavity of the square root makes $H^2$ convex under mixing. The coordinate inequality $(\sqrt a-\sqrt b)^2\le(a-b)^2/b$ also gives $H^2\le\chi^2/2$. Consequently,

$$
H^2(Q_\ell,P_\ell)
\le(1-\rho)H^2(Q_{\le h},P_\ell)+\rho H^2(Q_{>h},P_\ell)
\le\tfrac12\chi^2(Q_{\le h}\|P_\ell)+\rho
\le Ck\ell.
$$

The entire original upper-component mass $\rho$ is accounted for. No mark is discarded, refreshed or prepared anew. Finally, for $\ell>1/k$, use $H^2\le1\le k\ell$. For sufficiently small $k$, $cL<1/k$, so these ranges cover every finite length. Take the combined constant $C_\pi\ge1$ and also use $H^2\le1$ to obtain the asserted bound.

### Budget necessity and an allocation independent of the weights {#ou-native-completion-budget-proof}

**A lower bound for every allocation.** Write $h_\ell=H^2(Q_\ell,P_\ell)$ for the one-path distance just bounded. Independence across paths makes the full-data affinity against the legal shared row $q=\pi$ exactly $(1-h_\ell)^n$. For any test, the simple-pair bound and the composite-null supremum give

$$
\alpha_k+\beta_{k,\pi}
\ge1-\operatorname{TV}(Q_\ell^{\otimes n},\pi^{\otimes B})
\ge1-\sqrt{1-(1-h_\ell)^{2n}}.
$$

If $kB\to0$, then $1-(1-h_\ell)^n\le nh_\ell\le C_\pi kB\to0$. Total variation tends to zero, and the optimal simple-pair equal-prior average error tends to $1/2$. More generally, suppose a subsequence has $kB\le M<\infty$. Choose an integer $N>\max\{1,2C_\pi M\}$. For $n\ge N$, $h_\ell\le C_\pi M/n<1/2$, and $\log(1-h_\ell)\ge-2h_\ell$. The displayed risk bound is therefore at least $1-\sqrt{1-e^{-4C_\pi M}}>0$. For $n<N$, the collision bound gives $\alpha_k+\beta_{k,\pi}\ge S_n\ge p_*^N>0$. This covers every allocation, even if the test knows the true row. Consistency thus requires $kB\to\infty$, and $B\le B_0$ also requires $kB_0\to\infty$.

**Finite conditional concentration.** Given $n,\ell,u>0$, put

$$
Y_i=\frac1\ell\sum_{r=1}^{\ell}\mathbf1_{\{\tau_{ir}=t_1\}},\qquad
\phi=\mathbf1_{\{\max_iY_i-\min_iY_i>2u\}},\qquad
e_{n,\ell,u}=2n e^{-2\ell u^2}.
$$

Equality is assigned to acceptance. Given any complete mark vector, each $Y_i$ averages $\ell$ conditionally IID Bernoulli variables. The [proved moment-generating-function bound](#ou-native-stability-errors) applies to each mean $f_1(k\Lambda_i)$, giving, at every mark vector,

$$
\Pr\!\left(\max_i|Y_i-f_1(k\Lambda_i)|>u\mid\Lambda_1,\ldots,\Lambda_n\right)
\le e_{n,\ell,u}.
$$

This bound is uniform over all finite marks and remains unchanged after averaging. Under the null all means coincide, so $\alpha\le e_{n,\ell,u}$ uniformly over every positive $q$. Put $r_a(k)=\overline p(a/k)$. The function $f_1$ is strictly increasing, since $f_1'(z)=f_1(z)\sum_j f_j(z)d_j>0$. If $\delta_\pi:=f_1(2)-f_1(1)>4u$, a path with $k\Lambda_i\le1$ and a path with $k\Lambda_i>2$ force rejection on the concentration event. Independent preparations give the finite power bound

$$
\beta_{k,\pi}\le e_{n,\ell,u}+(1-r_2(k))^n+r_1(k)^n.
$$

The two mark groups are events under the full prior used to bound power. They impose no selective preparation, observation or retention.

**Rounding, budget use and limits.** If $M(k):=kB_0(k)\to\infty$, predeclare for sufficiently small $k$

$$
\ell=\left\lceil L\sqrt M\right\rceil,\qquad
n=\left\lfloor B_0/\ell\right\rfloor,\qquad
u=\sqrt{\frac{\log(2n/k)}{2\ell}}.
$$

These quantities use the target $k$, allowance and actual duration labels, without the true row, null row or realized marks. Since $L\sqrt M\to\infty$ and $B_0/\ell\sim\sqrt M/(kL)\to\infty$, eventually $n\ge2$, and

$$
\begin{aligned}
\ell&\sim L\sqrt M,\qquad n\sim\frac{\sqrt M}{kL},\\
0\le B_0-n\ell&<\ell,\qquad \frac{n\ell}{B_0}\to1,\\
\log n&=L+\tfrac12\log M-\log L+o(1),\qquad
u^2=O\!\left(\frac{L+\log M}{L\sqrt M}\right)\to0.
\end{aligned}
$$

The last limit follows from $M^{-1/2}\to0$ and $\log M/\sqrt M\to0$, with no extra restriction on allowance growth. The concentration term is exactly $e_{n,\ell,u}=k$. For each fixed $a>0$, the full tail gives $r_a(k)\sim(A/a)kL$, so $nr_2(k)\sim(A/2)\sqrt M\to\infty$ and $r_1(k)\to0$. For every fixed positive $\pi$, $\delta_\pi>0$, so the strict power condition eventually holds and

$$
\alpha_k\le k\to0,\qquad
\beta_{k,\pi}\le k+e^{-nr_2(k)}+r_1(k)^n\to0.
$$

This proves the budget equivalence. The original fixed-$\ell\ge2$ result still requires $Bk^2L^2\to\infty$; allowing growing lengths changes the existence threshold to $kB_0\to\infty$. For example, with $B_0=(\log L)^2/k$, this design has $\ell\sim L\log L$ and $n\sim\log L/(kL)$, whereas $B_0k^2L^2\to0$. At that same allowance every fixed-length design becomes indistinguishable from a legal simple comparator.

### Length boundaries for a fixed number of paths {#ou-native-fixed-path-collisions}

The collision bound shows that spending arbitrarily many completions on a fixed number of paths cannot give consistency. At what lengths is its floor attained? Fix $n$ and the true positive $\pi$. If $\ell k^2\to\infty$, use the same range test with $u=k(\ell k^2)^{-1/4}$. Then $u/k\to0$ and $\ell u^2=\sqrt{\ell k^2}\to\infty$, so the uniform null level vanishes. For each fixed finite mark vector whose entries are not all equal, the finite family's derivative at zero gives

$$
\max_i f_1(k\lambda_i)-\min_i f_1(k\lambda_i)
=kv_1(\max_i\lambda_i-\min_i\lambda_i)+o(k),\qquad
v_1=\pi_1\bar d>0.
$$

Its conditional power therefore tends to one. An all-equal vector gives a legal null row, so its conditional rejection probability is at most $e_{n,\ell,u}\to0$. These conditional probabilities lie in $[0,1]$. Dominated convergence under the full countable prior $p^{\otimes n}$ gives $\beta_{k,\pi}\to S_n$. No global minimum spacing of zero ordinates or finite spectral moment is required; for $n=1$ this correctly returns $S_1=1$.

The same likelihood kernel gives a short complete proof at the other boundary. For a fixed mark vector $\boldsymbol\lambda$, let $\mathcal L_{k,\boldsymbol\lambda}$ be the conditional full-record likelihood ratio against the legal null $\pi^{\otimes B}$. Then

$$
\mathbb E_{\pi^{\otimes B}}\mathcal L_{k,\boldsymbol\lambda}^2
=\prod_{i=1}^n K(k\lambda_i,k\lambda_i)^\ell
\le\exp\!\left(C_0\ell k^2\sum_i\lambda_i^2\right).
$$

If $\ell k^2\to0$, this second moment tends to one for every fixed vector. The inequality $\operatorname{TV}\le\sqrt{\mathbb E\mathcal L^2-1}/2$ gives conditional total variation tending to zero. The total variation of the mixture is at most the average conditional total variation. Dominated convergence under $p^{\otimes n}$, with bound one, gives $\operatorname{TV}(\mathsf P_{k,\pi},\pi^{\otimes B})\to0$. If instead $\ell k^2\le M<\infty$, Cauchy-Schwarz gives, for every fixed vector,

$$
\mathbb E[\phi_k\mid\boldsymbol\lambda]
\le\exp\!\left(\tfrac12 C_0M\sum_i\lambda_i^2\right)\sqrt{\alpha_k}\to0
\quad\text{when }\alpha_k\to0.
$$

A randomized test also satisfies $\mathbb E_{\pi^{\otimes B}}\phi_k^2\le\mathbb E_{\pi^{\otimes B}}\phi_k\le\alpha_k$. Conditional power is still bounded by one. Averaging over the full mixture therefore gives power tending to zero, or $\beta_{k,\pi}\to1$. This is one-way contiguity to that legal null for fixed $n$ and bounded $\ell k^2$; no fixed-level risk curve at a positive critical scale is evaluated. The nontrivial vanishing-level power allowed by the collision floor is attained when $\ell k^2\to\infty$.

### Failure of a uniform joint inverse even between positive gains {#ou-native-zero-inverse}

The comparison need not place a parameter outside the positive domain. Keep the true $\eta_j=\log(\pi_j/\pi_1)$, define $\eta_j^0(k)=\log(\mu_{k,j}/\mu_{k,1})$, and compare

$$
\theta_k=(k,\eta),\qquad \theta_k'=(k^2,\eta^0(k)).
$$

The one-completion expansion and finite Taylor expansion of the logarithm give

$$
\eta_j^0(k)-\eta_j=-\beta d_j+O(\epsilon),\qquad
\|\theta_k-\theta_k'\|_2\sim\beta\|(d_2,\ldots,d_m)\|_2.
$$

Here $v_j/\pi_j-v_1/\pi_1=-d_j$, $\beta^2=o(k)$, and $k=o(\beta)$. Both rows remain in one positive interior neighborhood. We must also control the second positive gain's change from its zero row. Write $f_{q,j}(z)=q_je^{-d_jz}/\sum_iq_ie^{-d_iz}$. Since $f_{q,j}'=f_{q,j}(\sum_i f_{q,i}d_i-d_j)$, we have $\|f_q'\|_1\le2d_m$, and the product derivative has $\ell^1$ norm at most $2\ell d_m$. Integrating this bound and using the probability-vector distance bound of two gives $\|f_q(z)^{\otimes\ell}-q^{\otimes\ell}\|_1\le C\min(z,1)$ with $C=2\max\{\ell d_m,1\}$, uniformly over all positive rows $q$. The tail identity yields

$$
\mathbb E_p\min(k^2\Lambda,1)
=k^2\int_0^{1/k^2}\overline p(T)\,dT=O(k^2L^2)=o(k).
$$

Thus the second positive-gain record law is $\mu_k^{\otimes\ell}+O(k^2L^2)$, and the difference of the two positive-parameter laws is $\epsilon R_\ell+O(k)$. For fixed $\ell\ge2$, its size in any fixed probability-vector norm is $\Theta(kL)$, whereas parameter distance is $\Theta(kL^2)$. Their ratio diverges proportionally to $L$. The existing $N$-dimensional prefix vector retains this obstruction: its first-component difference is $o(\epsilon)$, its second is $\epsilon C_{11}+O(k)$, and its other finitely many components are $O(\epsilon)$. Hence $L_B$ cannot stay uniformly bounded as the gain floor tends to zero, even with weights in an interior neighborhood. Every fixed positive-box proof remains valid. This concerns joint inversion of gain and unknown weights, rather than a gain-only obstruction with known weights.

### Full records, preparations and boundaries {#ou-native-zero-record-contract}

The statistical comparison leaves the native dynamics intact. Recursively follow a legal address word $\boldsymbol\alpha$ from the known start, and let its duration-class word be $J=(j_1,\ldots,j_\ell)$. Each step has $c_{j_h}$ addresses of that class, so the exact address likelihood is

$$
\Pr_{k,w}(\boldsymbol\alpha)
=\frac{Q_\ell(k)(J)}{\prod_{h=1}^{\ell}c_{j_h}}.
$$

Each class word has exactly $\prod_hc_{j_h}$ compatible address words. Given a class word, sequential uniform choices among that class's addresses at the actual current state define a parameter-independent reconstruction kernel. Conversely, an address word determines its class word. Summing over these finite fibers gives exact equality of all the displayed distances, and therefore of their weight profiles. This is an exact identity for every finite $\ell$, so it applies at every predeclared $\ell(k)$ and to products of $n$ paths. Conditionally averaging any full-address test through this kernel gives a duration-word test with the same risks. Thus the budget lower bound constrains all original records, while the upper test reads durations directly from those records. [Complete rays and exact jump times](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction) are functions of the address record and recover its duration word, retaining the same distances and risks. Sparse endpoint readouts, hidden completions or unspecified noisy decoding can lose the signal.

The main formulas always start from an ordinary instruction epoch and stop after a fixed number of completions. For comparison with the [existing stationary/Palm preparations](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations), write $m_t(z)=\sum_jt_jf_j(z)$ and $\bar m_k=\mathbb E_pm_t(k\Lambda)$. The stationary suspension with epoch Palm mark law $p$ has random-time mark law $p_\lambda m_t(k\lambda)/\bar m_k$. Starting instead from a mixture of stationary time components with mark law $p$ and pooling events gives epoch mark law proportional to $p_\lambda/m_t(k\lambda)$. The instruction containing a time cut is additionally length biased and has hidden age; its residual is not a whole $t_j$. These mean-duration tilts and initial residuals require their own likelihoods rather than the ordinary-epoch coefficients above.

At exact zero gain, the full duration row still identifies weight ratios, while the prefix summary retains the earlier sum ambiguity for $m\ge3$. For $\ell=1$, $q=\mu_k$ exactly matches any number $n$ of paths. For constant duration $m=1$, $v=R_\ell=0$ and gain is invisible at every length. On a nonexceptional orbit, positive weights and the full prior give strictly positive coefficients at every fixed $\ell\ge2$. Those expansions and profiled asymptotics fix $\ell$; the growing-length budget result uses its separately proved all-length bound, without replacing their remainders. At every finite $n,\ell$ the duration-word alphabet is finite, and every word has strictly positive probability under every positive null row and the alternative. A universally error-free finite certificate remains impossible.

Alternative power cannot be uniform over all positive weights. For any pointwise finite $B(k)$, take legal positive rows $\pi(k)$ with $B(k)(1-\pi_1(k))\to0$, retaining positivity of the other coordinates. Since $f_1(z)\ge\pi_1$, both the alternative and the legal common null $q=\pi$ give the all-shortest word across all $B$ completions probability at least $\pi_1^B$. Hence

$$
\operatorname{TV}(\mathsf P_{k,\pi(k)},\pi(k)^{\otimes B})
\le1-\pi_1(k)^B\le B(1-\pi_1(k))\to0.
$$

The reconstruction kernel transfers this obstruction to the full original records. Every finite parameter retains every legal address, and the obstruction does not contradict the pointwise budget result for fixed true weights. For every design the actual accumulated literal duration also satisfies pathwise

$$
t_1B\le\sum_{i=1}^n\sum_{r=1}^{\ell}\tau_{ir}\le t_mB.
$$

Thus, on this fixed orbit and in these units, completion cost and accumulated raw duration differ by fixed factors. This is not wall-clock time for parallel paths, and assigns no preparation or instrument cost. Zero or infinite weights, an altered or unknown prior, mark refresh and selective retention do not meet this experiment's premises. The budget theorem concerns predeclared common whole-completion lengths; it asserts no optimality for unequal lengths, adaptive allocation or data-dependent stopping. Optimal constants, risk curves at positive critical scales and actual instrument error budgets remain undetermined.

These results use the original kernel and full spectral probability law. Classical RH supplies the zeros' critical-line positions; static Omega, Hopf or Gram identities do not supply sampling, persistence or physical gain. A domain-, connection- and clock-preserving identification from the minimal arc body to these paths, and physical preparation and calibration, still need their own arguments or observations. The written asymptotics and risk bounds here are neither full unification nor a numerical conditioning certificate.

### Comparing the two native frames at the same zero {#ou-native-prime-paired-noncoincidence}

Use the same positive zero ordinate for the XYZ and XYX schedules, with spatial angles $a=\gamma\log p_1$, $b=\gamma\log p_2$, $c=\gamma\log p_3$ for fixed distinct primes. The fourth reading $J_4(R)=\sum_{r,s}R_{rs}^4$ is invariant under native bilateral actions. Write $s=\sin b$, $t=\cos b$ and $s_u=\sin(2u)$, $c_u=\cos(2u)$. The pointwise difference is

$$
F=J_4(R_{XYZ})-J_4(R_{XYX})=(t-s)s_as_c\big[(2+st)c_ac_c-\tfrac74(t+s)s_as_c\big].
$$

For each schedule the mixed two-by-two block, up to signs and ordering of columns, is $R_2(a)\operatorname{diag}(1,z)R_2(c)$ for $z=s$ or $z=t$, where $R_2$ is the planar rotation. Set $P_u=\sin^2u\cos^2u$, $Q_u=1-2P_u$. Its fourth-power sum is $Q_aQ_c(1+z^4)+24P_aP_cz^2-(\sin(4a)\sin(4c)/4)(z+z^3)$. The five other entries give $t^4(Q_a+Q_c)+s^4$ or $s^4(Q_a+Q_c)+t^4$. Subtracting gives the factorization. [First arithmetic correction](appendix-a-native-haar-moment-denominators.md#ou-native-frame-prime-order)

**Exact coincidence condition.** For every positive real $\gamma$ and distinct primes, the two frames lie in one native orbit exactly when $c=\gamma\log p_3\in(\pi/2)\mathbb Z$. The native spatial rotations have even coordinate permutations and sign product $+1$. They preserve the permanent, whose difference factors as

$$
\operatorname{per}(R_{XYZ})-\operatorname{per}(R_{XYX})=\tfrac12s_as_c(t+s)(2-3st).
$$

The factorization follows by expanding the permanent, which gives $\tfrac12s_as_c(3t^3-3t^2s-t+2s)$, and using $s^2+t^2=1$. The last factor $2-3st$ is strictly positive. If the orbit agrees and $s_as_c\ne0$, then $t+s=0$. The fourth-reading equation then forces $c_ac_c=0$. This makes two different prime angles rational multiples of $\pi$, which is impossible since their prime logarithms have irrational ratio.

If $s_a=0$, the common leading rotation normalizes the native spatial group, so it can be canceled by conjugating the left action. The two remaining matrices have their sole zero in row two at columns three and one, since both sine and cosine of $b,c$ are nonzero by the same irrationality. An even row permutation fixing row two is the identity. Moving column three to column one forces $|s|=|t|$ from the first-row entries. That would make both $a,b$ rational multiples of $\pi$. The only remaining possibility is $s_c=0$. In this case the two terminal rotations are proper signed permutations of the same permutation parity, so their quotient is native and the full frames are right equivalent. Central sign is a native action on the spin lifts.

The exact condition gives the sharper proportion $O(1/\log T)$ for actual ordinates using the frozen critical-line theorem to replace $x^\rho$ by $\sqrt{x}x^{i\gamma}$ in the Landau sum. Use the nonnegative Fejér kernel of degree $M=\lfloor\log T/(32\log p_3)\rfloor$ at angle $4c$, with mean one and value $M+1$ at zero. Its actual mean is $O(1)$ by the fixed one-prime Landau band because all modes in $c$ have absolute degree at most $4M$. The atom at $4c=0$ thus has mass at most $O(1/(M+1))$. [Critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Exact factorization](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-prime-paired-noncoincidence.py)

For normalized Haar measure $m$ on the angle torus, $m\{|F|\le\epsilon\}=O(\epsilon(1+\log(1/\epsilon))^2)$. At fixed $b,c$, the bracket in $F$ has the form $r\sin(2a+\phi)$ with $r\sin\phi=(2+st)c_c$. The inequality $|\sin\phi|\le |\sin(2a)|+|\sin(2a+\phi)|$ bounds the conditional $a$-measure by $C\min(1,\epsilon/(|t-s|\,|s_c c_c|))$ at every nonzero denominator. Both denominator factors have simple zeros and involve independent angles. The region where either factor is at most $\epsilon$ has measure $O(\epsilon)$, and integrating each truncated reciprocal gives one logarithm. The corresponding lower order is attained locally near $a=c=0$, $b=\pi/4$, where exactly the three exterior factors vanish simply and the bracket stays away from zero.

With the critical-line input, use the actual phase law with multiplicity and inclusive cutoff $(0,T]$. For $M=\lfloor(\log T)/(8\sum_j\log p_j)\rfloor$, the Fourier coefficients in $|k|_\infty\le M$ agree up to $O(T^{-3/4})$ with those of the bounded prime-power-corrected density. The product Fejér kernel of bandwidth $M$ has a fixed positive mass on the cube of radius $1/M$, so the convolution of $1_{\{|F|\le \epsilon+C/M\}}$ with this kernel, multiplied by a fixed constant, majorizes $1_{\{|F|\le\epsilon\}}$. Summing the coefficient errors costs $O(M^3T^{-3/4})$. The resulting tolerance bound has order $(\epsilon+1/\log T)(1+\log(1/(\epsilon+1/\log T)))^2$. [Uniform Landau cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

### Sharp tolerance for paired native-orbit distance {#ou-native-prime-paired-orbit-tolerance}

Keep the same paired frames $AR_k(c),AR_i(c)$ with $A=R_i(a)R_j(b)$. Let $d_{\mathrm{nat}}$ be their minimum rotation-angle distance over native left and right actions $U,V$ on the first frame. For uniform torus angles,

$$
m\{d_{\mathrm{nat}}<\varepsilon\}=\frac{2\sqrt2}{\pi}\varepsilon+
\frac{\sqrt2}{\pi^2}\varepsilon^2\log(1/\varepsilon)+o(\varepsilon^2\log(1/\varepsilon)).
$$

With $U=I$, the distance is from $Q(c)=R_k(-c)R_i(c)$ to the native spatial group. Its lift $(x^2,xy,-y^2,-xy)$, $x=\cos(c/2)$ and $y=\sin(c/2)$, is a Hurwitz unit exactly at the four quarter-turn residues $c_0$. The four values of $Q(c_0)$ are distinct. For small $\varepsilon$, compactness and discreteness reduce this event to the distance to $Q(c_0)$ in each of four neighborhoods. The relative frame is conjugate to $R_k(-\delta)R_i(\delta)$ with $\delta=c-c_0$, of angle $2\arccos(\cos^2(\delta/2))=\sqrt2|\delta|+O(|\delta|^3)$. The four intervals have half-width $\varepsilon/\sqrt2+O(\varepsilon^3)$ and give the displayed coefficient.

For fixed $U\ne I,V$, compare $A^{-1}UA$ with $R_i(c)V^{-1}R_k(-c)$. With a Hurwitz lift $w$ of $V^{-1}$, the second quaternion's scalar is

$$
h(c)=\tfrac12(w_0+w_2)+\tfrac12(w_0-w_2)\cos c+\tfrac12(w_3-w_1)\sin c.
$$

Angle distance less than $\varepsilon$ forces quaternion distance $O(\varepsilon)$ up to sign. Thus $h(c)$ lies within $O(\varepsilon)$ of either sign of the scalar of the lift of $U$. The first quaternion's unit imaginary direction $W=R_j(-b)R_i(-a)v$ must lie in one of two caps of radius $O(\varepsilon)$ about the signed unit imaginary directions of the second. Here $v$ is the axis of the fixed lift of $U$, whose imaginary part has norm at least $\sqrt3/2$.

For a regular level of a nonconstant $h$, its scalar condition costs $O(\varepsilon)$ in $c$. The cap at each $c$ costs $O(\varepsilon)$ in $(a,b)$. If $v$ is not parallel to $i$, the $a$ path at fixed $b$ is a circle of fixed positive radius. If $v$ is parallel to $i$, the $b$ path is a great circle. In either case the parameter length meeting the cap is at most its diameter times a fixed constant, giving $O(\varepsilon^2)$ overall.

If $h$ is constant, $w_0=w_2$ and $w_3=w_1$, so $w$ and the lift of $U$ are half-units. The target axis has constant $j$ component $\pm1/\sqrt3$. This is a regular level of the first axis's $j$ component, which has sinusoidal amplitude $\sqrt{2/3}$ in $a$. The projection therefore costs $O(\varepsilon)$ in $a$ and the $b$ circle, whose radius is at least $1/\sqrt3$, costs $O(\varepsilon)$ in $b$. At a tangent scalar level for a half-unit lift of $U$, the $j$ projection can cost $O(\sqrt\varepsilon)$ in $a$. The $b$ cost remains $O(\varepsilon)$ and the tangent scalar condition costs $O(\sqrt\varepsilon)$ in $c$. These cases also give $O(\varepsilon^2)$.

For a half-turn lift of $U$, the remaining tangent scalar level is $h=0$. The equality $w_0w_2=(w_3-w_1)^2/4$ holds here, with $h$ nonconstant. The Hurwitz unit list gives $w=\pm1$, $w=\pm j$, or a half-unit with $w_0=w_2$, $w_1=-w_3$. The scalar has its zero at a quarter-turn $c_0$. The target's axis is then $\pm j$, and its transverse component has size comparable to $|\delta|$ near $c_0$, where $\delta=c-c_0$. The first two cases have opposite $i,k$ components proportional to $\sin c$. The half-unit case has components $\pm w_1\cos c$. The scalar condition restricts $|\delta|\ll\sqrt\varepsilon$. If $U$ is about $i$, its conjugated axis has zero $j$ component and misses the cap. If $U$ is about $j$ or $k$, the polar angle about $j$ is uniform on $[0,\pi]$ and azimuth is conditionally uniform by $b$. A cap at polar distance comparable to $|\delta|$ from its pole costs $O(\varepsilon)$ in polar angle and $O(\min(1,\varepsilon/|\delta|))$ in azimuth. Integration over $\delta$ gives $O(\varepsilon^2\log(1/\varepsilon))$.

Each quarter-turn $c_0$ has exactly one such $V$. Up to sign, its inverse lift is $j$ at $0$, $1$ at $\pi$, and the half-unit with $w_1\sin c_0=w_0$ at the other two. The left half-turns about $j,k$ have disjoint $a$ ranges near the poles because they require $|\cos a|$ or $|\sin a|$ near one. Thus the eight contributions add. The target polar distance from the pole is $\alpha=|\delta|/\sqrt2+O(|\delta|^3)$. Fix $0<\eta<1/4$. On $\varepsilon^{1-\eta}\le|\delta|\le\varepsilon^{1/2+\eta}$ the scalar is $o(\varepsilon)$, so the quaternion distance condition gives two caps of angular radius $(1+o(1))\varepsilon/2$. The density inside them relative to sphere area is $(1+o(1))/(2\pi^2\sin\alpha)$, because both the polar angle and azimuth are uniform. Their combined conditional measure is $(1+o(1))\varepsilon^2/(4\pi\alpha)$. Integrating on both sides of each $c_0$ with density $1/(2\pi)$ gives $(1-4\eta)(\sqrt2/\pi^2)\varepsilon^2\log(1/\varepsilon)$ after summing the eight contributions, up to lower order. This range is outside the four identity-left intervals. The earlier cap bound on the omitted part gives $O(\eta\varepsilon^2\log(1/\varepsilon)+\varepsilon^2)$. Sending $\eta$ to zero gives the coefficient. The same argument permits multiplying the identity-left exclusion threshold by any fixed positive constant.

For actual positive zeros with multiplicity, use the same sharp Landau box with $M\asymp\log T$. Each fixed-action distance is Lipschitz in the angles. The Fejér majorant of its enlarged radius $\varepsilon+C/M$ bounds the nonidentity contribution by $O((\varepsilon+1/M)^2\log(2/(\varepsilon+1/M)))$. Each coefficient is bounded by a constant times the enlarged event's volume, and the sum of low-mode errors is bounded by $O(M^3T^{-3/4})$ times that volume. The four $U=I$ intervals use one-dimensional trigonometric majorants and minorants with volume error $O(1/M)$. The prime-power density correction is $O((\varepsilon+1/M)/\log T)$ there. Hence the actual fraction is asymptotic to $(2\sqrt2/\pi)\varepsilon$ when $\varepsilon\to0$ and $\varepsilon\log T\to\infty$. Uniformly at smaller tolerances the same estimates give the upper bound $O(\varepsilon+1/\log T)$.

The second coefficient transfers when $\varepsilon^2\log(1/\varepsilon)\log T\to\infty$. The identity-left interval error $O(1/\log T)$ is then below the second term. The extra event has two Lipschitz conditions, nonidentity distance below $\varepsilon$ and identity-left distance at least $\varepsilon$. Move both boundaries outwards or inwards by $Ch$, where $h=\varepsilon(\log T)^{-1/4}$, and convolve the resulting indicators with a smooth nonnegative probability bump of support radius $h$. The tests sandwich the event and have the same second-order mean. Their Fourier coefficients are $O_A(m(E)(1+h|k|)^{-A})$, where $E$ is the unsmoothed event. In the Landau box the error is $o(m(E))$. Outside it the bound is $O_A(m(E)h^{-3}(hM)^{3-A})$. The scale condition gives $\varepsilon>(\log T)^{-3/5}$ eventually, so taking $A$ sufficiently large makes this error $o(m(E))$.

### A middle-prime observable on the observer quotient {#ou-native-prime-middle-normalizer}

Keep the [paired XYZ and XYX schedules at the same ordinate](#ou-native-prime-paired-noncoincidence), with three distinct fixed primes, analytic multiplicities, and the cutoff $(0,T]$. For a rotation matrix $R$, write $P(R)=\operatorname{per}(R)$ and $J_4(R)=\sum_{r,s}R_{rs}^4$. Set

$$
M(R)=512\left(P(R)^2-\frac5{14}J_4(R)+\frac{109}{224}\right).
$$

This reading is invariant under the full orthogonal normalizer of the bilateral Hurwitz action on spinors. In the orientation-preserving normalizer the two Spin factors belong to the binary octahedral group, since conjugation must preserve the three imaginary coordinate axes distinguished by the Hurwitz elements of order four. On rotation matrices the two factors act by left and right proper signed permutations. A signed permutation changes the permanent by at most a sign and preserves $J_4$. Quaternion conjugation supplies the orientation-reversing part and transposes the rotation matrix.

Put $\sigma=-1$ for XYZ and $\sigma=+1$ for XYX. The normalized Haar mean of $M$ on the angle torus is zero. Its marginal projections onto $a$ and $c$ vanish identically. Its projection onto $b$ is

$$
24\cos(4b)+\sigma\bigl(15\cos(2b)+9\cos(6b)\bigr).
$$

To obtain this projection, $P^2$ has Haar mean $49/256$, outer-axis projections after centering $(15/256)\cos(4t)$, and middle projection after centering $(47/256)\cos(4b)+\sigma[(55/512)\cos(2b)+(9/512)\cos(6b)]$. These coefficients follow from the sextic $P=e_1^3-8e_1 e_2+48e_3$, with $e_\ell$ the elementary symmetric polynomials in the squares of the four spinor coordinates. For an exact expansion use variables $X=A,B,C$ for the three half-angles and lift an axis $v$ by the numerator $(X^2+1)-iv(X^2-1)$ over $2X$, where $i$ in the coefficient denotes the complex scalar. Hamilton-multiply the three numerator quaternions and evaluate the square of the sextic. In the denominator $8^{12}(ABC)^{12}$, the constant numerator is $13153337344$. The pure positive-frequency coefficients use exponent $12+2m$ at the chosen axis and $12$ at the other two. At each outer axis only $m=4$ is nonzero, with numerator $2013265920$. At the middle axis the numerators for $m=2,4,6$ are $\sigma\,3690987520$, $6308233216$, and $\sigma\,603979776$. The negative modes match them. The known $J_4$ constant is $243/128$, its centered outer projections are $(21/128)\cos(4t)$, and its centered middle projection is $(49/128)\cos(4b)+\sigma(7/32)\cos(2b)$. [Fourth-power projections](appendix-a-native-haar-moment-denominators.md#ou-native-frame-prime-order)

Let $a_T=T/(2\pi N(T))$. The frozen critical-line input and the sharp Landau box now give

$$
\mathbb E_T M
=-a_T\log(p_2)\left[\frac{24}{p_2^2}+
                 \sigma\left(\frac{15}{p_2}+\frac9{p_2^3}\right)\right]
  +O(T^{-3/4}).
$$

The frequencies are fixed and mixed Fourier coefficients have zero first arithmetic term. For XYZ the bracket is $-3(5p_2-3)(p_2-1)/p_2^3<0$, while for XYX it is positive. Consequently the single actual mean has opposite signs for these routes for all sufficiently large $T$, and its leading coefficient depends only on $p_2$. The native observer quotient therefore retains an arithmetic difference between the two paired schedules. [Sharp height Landau input](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)
