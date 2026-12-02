# G.8.2 Stability of native population calibration

`ARGUED` The [finite population identification argument](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration) shows that the first $2m-2$ shortest-duration prefix probabilities jointly determine the positive gain and the relative weights on the orbit. How far can the parameters move when these probabilities have small errors? On every declared compact positive parameter box, the inverse satisfies a uniform Lipschitz bound. We prove smoothness and full column rank throughout the positive domain, control both near and far secants on the box, and transfer the resulting error bound to finite-horizon probability predictions for the original paths. The inverse constant is proved to exist; its numerical value remains unevaluated.

As gain tends to zero, what remains visible if the comparator can recalibrate the same unknown relative weights? The [full-record boundary expansion](#ou-native-zero-record-law) gives two scales: zero-gain weights absorb the $\kappa\log^2(1/\kappa)$ one-completion drift exactly, while every fixed joint record of length at least two retains dependence of order $\kappa\log(1/\kappa)$. The [independent-path detection scale](#ou-native-zero-detection) is consequently $n\kappa^2\log^2(1/\kappa)$, and the joint inverse bound cannot remain uniform as the gain floor tends to zero. All deductions below are `ARGUED` written mathematics within the stated `MODEL`.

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

Each class word has exactly $\prod_hc_{j_h}$ compatible address words. Given a class word, sequential uniform choices among that class's addresses at the actual current state define a parameter-independent reconstruction kernel. Conversely, an address word determines its class word. Summing over these finite fibers gives exact equality of all the displayed distances, and therefore of their weight profiles. [Complete rays and exact jump times](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction) are functions of the address record and recover its duration word, so retain the same distances. Sparse endpoint readouts, hidden completions or unspecified noisy decoding can lose the signal.

The main formulas always start from an ordinary instruction epoch and stop after a fixed number of completions. For comparison with the [existing stationary/Palm preparations](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations), write $m_t(z)=\sum_jt_jf_j(z)$ and $\bar m_k=\mathbb E_pm_t(k\Lambda)$. The stationary suspension with epoch Palm mark law $p$ has random-time mark law $p_\lambda m_t(k\lambda)/\bar m_k$. Starting instead from a mixture of stationary time components with mark law $p$ and pooling events gives epoch mark law proportional to $p_\lambda/m_t(k\lambda)$. The instruction containing a time cut is additionally length biased and has hidden age; its residual is not a whole $t_j$. These mean-duration tilts and initial residuals require their own likelihoods rather than the ordinary-epoch coefficients above.

At exact zero gain, the full duration row still identifies weight ratios, while the prefix summary retains the earlier sum ambiguity for $m\ge3$. For constant duration $m=1$, $v=R_\ell=0$ and gain is invisible at every length. On a nonexceptional orbit, positive weights and the full prior give strictly positive coefficients at every fixed $\ell\ge2$. The results fix the orbit, prior, true interior weights and finite $\ell$; they do not concern record lengths growing with $k$. Nor is detection uniform over all positive weights. Let $\pi_1\uparrow1$. Since $f_1(z)\ge\pi_1$, at every gain the probability of an all-shortest record is at least $\pi_1^\ell\to1$. All these laws approach the same point mass, although every finite parameter retains every legal address. Zero or infinite weights, an altered or unknown prior, mark refresh and selective retention do not meet this experiment's premises.

These results use the original kernel and full spectral probability law. Classical RH supplies the zeros' critical-line positions; static Omega, Hopf or Gram identities do not supply sampling, persistence or physical gain. A domain-, connection- and clock-preserving identification from the minimal arc body to these paths, and physical preparation and calibration, still need their own arguments or observations. The written asymptotics and risk bounds here are neither full unification nor a numerical conditioning certificate.
