# G.8.3 Calibrating Native Clock Gain and Weights from Population Records

Consider the [raw-clock histories of a complete native orbit](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification). Each path retains one spectral mark. The experiment below uses joint laws of durations from independently prepared paths to identify a common gain and the relative weights of legal gate addresses.

If the width and center of the same full Poisson preparation are also unknown, the [population-law classification](#ou-population-unknown-preparation) still determines gain, width, squared center and relative weights. Center reflection and a common weight scale are invisible; on a predeclared compact box, a finite but unevaluated prefix length suffices. We first prove the explicit length bound for a known preparation, then treat the unknown preparation with its distinct premises.

If the initial native orbit is also unknown, the [conjugate seed pair](#ou-population-unknown-native-orbit) gives distinct rational unit orbits with equal raw-duration laws at every finite length, even under shared calibrated weights and identical gain and preparation. Away from the exception, gain and preparation remain identifiable, while orbit and weights enter the observation through the duration support and proportional aggregate coefficients. Address counts are not an additional observed quantity.

## Identifying a retained mark from clock histories {#ou-population-mark-clock-histories}

**A finite legal record never determines the mark.** At every finite supported mark, every original legal edge has strictly positive probability. Each finite legal record therefore has positive likelihood at every supported mark, giving $\pi_n(\lambda)>0$. With at least two marks, this refutes the assertion that every finite exact ray/raw-clock record uniquely determines its persistent ordinate. Even if an observer chooses when to stop from the observed history, a finite stopping prefix has positive probability under other marks and triggers the same stopping decision. Conditional on the initial ray, the countably many finite stopping prefixes thus cannot give a zero-error mark certificate. Single-step conditional distributions may nevertheless differ: statistical identifiability does not identify a parameter from a finite random realization.

**An exact conditional population law identifies the effective mark.** On a nonexceptional orbit choose distinct durations $t_1,t_2$ and put $b_j=c_O(t_j)w(e^{-t_j})$. If the exact conditional duration probabilities $f_j=f_{O,z}(t_j)$ for one fixed mark are known, then

$$
z=\frac{\log(f_1b_2/(f_2b_1))}{t_2-t_1}.
$$

This inverts the probability ratio of the original finite exponential family. For individual address probabilities omit $c_O$; for successor-ray probabilities use their address multiplicities. Known $\kappa$ then gives $\lambda$ by division. A population row already mixed over hidden marks of different paths is not the conditional row of an individual path and does not assign that path's realized mark. On $\mathcal E$ every future law is mark-independent, so even exact population knowledge cannot distinguish the marks.

**Infinite raw clocks identify the mark almost surely.** On one fixed nonexceptional orbit put

$$
m_O(z)=\sum_{t\in T_O}t f_{O,z}(t)=-\frac{d}{dz}\log D_O(z).
$$

Direct differentiation of the finite sum gives $m_O'(z)=-\operatorname{Var}_{O,z}(\tau)<0$. Thus $m_O$ is continuous and strictly decreasing. The conjugation symmetry already proved says that the next duration has the same $f_{O,z}$ law given the entire past and mark. Iterating conditional probabilities proves conditional IID sampling for every initial point, without irreducibility or recurrence to a state.

To justify the limiting passage explicitly, take bounded independent centered variables $Z_j=\tau_j-m_O(z)$. Independence and zero means give

$$
\mathbb E\left(\sum_{j=1}^n Z_j\right)^4
=n\mathbb EZ_1^4+3n(n-1)(\mathbb EZ_1^2)^2=O(n^2).
$$

For each fixed $\varepsilon>0$, the fourth-moment Markov inequality makes $\sum_n\Pr(|S_n/n-m_O(z)|>\varepsilon)<\infty$. The probability that any of these events occurs after $N$ is bounded by the corresponding tail sum. Sending $N\to\infty$ excludes infinitely many occurrences. Taking all positive rational $\varepsilon$ simultaneously yields

$$
S_n/n\longrightarrow m_O(z)\quad\text{almost surely}.
$$

Strict monotonicity recovers the unique $z$ and, with known gain, the same persistent $\lambda$. The proof applies separately to every finite supported mark; summing under the original countable prior retains probability one. Infinite history laws for different marks are mutually singular through their different limiting means, although all finite history laws have common support. This is not a claim for every legal infinite word. For example, choose a legal edge on a nonexceptional orbit and alternate its gate and inverse forever. Every finite prefix has positive likelihood at every mark, but the infinite word has probability zero at each mark. Each selected address has probability below one, so probabilities of the repeated prefixes tend to zero; its constant duration does not represent a typical sample.

The original preparation's exception survives the limiting passage. The Hurwitz orbit has 24 rational unit points and minimum height one, hence original mass $24/Z$. On this event every history, however long, is independent of the mark and the posterior stays $p$. Thus unconditional almost-sure recovery under the full rational height preparation is false; the complement on which the almost-sure identification conclusion applies has mass $1-24/Z$. Under the separately specified real Haar preparation the finite set $\mathcal E$ is null, giving the corresponding almost-sure recovery. On each fixed orbit $\min T_O>0$, so infinitely many instructions consume unbounded accumulated raw time. No infinite observation in finite physical time follows.

**Scope of finite-time and stability guarantees.** Let $t_*=\min T_O$, let $\Delta>0$ be the gap to the next duration, and put

$$
B_t=c_O(t)w(e^{-t}),\qquad C_O=\frac{\sum_{t>t_*}B_t}{B_{t_*}}.
$$

The original normalizer gives $\epsilon_z:=\Pr_z(\tau>t_*)\le C_Oe^{-z\Delta}$. Conditional on choosing a minimum-duration address at any state, all such addresses have equal weight, so their selection is uniform and independent of $z$. Couple the original path step by step to this limiting choice. The total-variation distance between the full addressed/ray path laws of length $n$ is at most $n\epsilon_z$. Two marks therefore have path laws at distance at most $n(\epsilon_z+\epsilon_{z'})$. The complete actual zero support is unbounded. For every fixed $n$, two distinct sufficiently high marks consequently have arbitrarily close laws, and optimal equal-prior binary testing success $(1+\mathrm{TV})/2$ approaches $1/2$. No fixed finite sample size gives a uniform nonzero testing advantage over all marks. A fixed raw-clock budget $T$ records at most $\lfloor T/t_*\rfloor+1$ completed or budget-crossing instructions. A budget-stopped record is a function of that finite prefix, so the same obstruction excludes a uniform finite raw-clock budget across the spectrum. The limiting choice serves as a comparison and does not replace the original process at any finite mark.

On a declared compact parameter interval $I\subset(0,\infty)$, continuous positive variance gives $c_I=\min_{z\in I}\operatorname{Var}_{O,z}(\tau)>0$. Put $R=\max T_O-\min T_O$. Taking expectations in $(\tau-\min T_O)(\max T_O-\tau)\ge0$ gives $\operatorname{Var}(\tau)\le(m_O(z)-\min T_O)(\max T_O-m_O(z))\le R^2/4$. Conditional independence then yields, for every $\varepsilon>0$,

$$
\Pr_z\big(|S_n/n-m_O(z)|\ge\varepsilon\big)
\le\frac{R^2}{4n\varepsilon^2}.
$$

If one additionally assumes error at most $\delta$ in each reported duration, the sample-mean error increases to at most $\varepsilon+\delta$. Project the reported mean onto $m_O(I)$ and invert. The mean value theorem bounds the $z$ error by $(\varepsilon+\delta)/c_I$, and the $\lambda$ error by this quantity divided by known $\kappa$. These bounds require true $z\in I$, calibrated relative weights and the declared duration-error contract. They do not control noisy ray reconstruction near guard boundaries. Variance tends to zero as $z\to\infty$, so this inverse bound has no uniform positive variance floor across the full spectrum.

## Joint calibration of gain and gate weights {#ou-population-calibrating-gain-and-weights}

**Preparation, kernel and readings.** `MODEL` Fix a known, nonexceptional complete finite native $G$-orbit $O$ with $m\ge2$ distinct legal durations and strictly positive gain $\kappa$. Set $N=2m-2$ and retain the first $N$ completions of each independently prepared path. Start each independent path at an instruction epoch from a known ray, with the initial ray chosen independently of the mark. Use a unit lift $q$ of the current ray and the original bilateral gate $g_\alpha$. Keep all 64 addresses and the strict guard $0<u_\alpha(q)=q\cdot g_\alpha q<1$; the original duration of a legal address is $\tau_\alpha(q)=-\log u_\alpha(q)$. Require $0<w(u)<\infty$ at each attained overlap. Each path draws its hidden mark $\Lambda$ once and retains it thereafter. The fixed, known Poisson width $a>0$ and center $u_0\in\mathbb R$ give

$$
p_\lambda=\Pr(\Lambda=\lambda)
=\frac{a m_\lambda}{Z_a(u_0)}
\left[\frac1{a^2+(u_0-\lambda)^2}+\frac1{a^2+(u_0+\lambda)^2}\right].
$$

Here $\lambda$ runs over all distinct positive zero ordinates, $m_\lambda$ is their multiplicity, and $Z_a(u_0)$ is the normalizer of the [original full signed preparation](ch03-s04-poisson-preparations-and-clock-readouts.md). Both signs and every multiplicity are aggregated, $\sum_\lambda p_\lambda=1$, and infinitely many distinct finite positive marks have positive mass. The frozen classical RH theorem [@thm-ou-ch03-imported-rh] supplies these zeros' critical-line positions. The probability argument below uses the specified full common law $p$; it does not derive sampling or clock calibration from RH.

Write $T_O=\{t_1<\cdots<t_m\}$ and let $c_j=c_O(t_j)$ count the original legal addresses. Put

$$
b_j=c_jw(e^{-t_j})\quad(1\le j\le m),\qquad
r_j=b_j/b_1,\quad d_j=t_j-t_1\quad(2\le j\le m).
$$

Conjugation $\alpha\mapsto h\alpha h^{-1}$ preserves the original alphabet and transports the overlap histogram at $q$ to that at $hq$. Hence $c_j$ is independent of the current point on the orbit. Retain the original kernel

$$
K_z(q,\alpha)=\frac{w(u_\alpha(q))e^{-z\tau_\alpha(q)}}{D_O(z)},\qquad
D_O(z)=\sum_{j=1}^m b_je^{-zt_j},\qquad z=\kappa\lambda.
$$

Given the mark and the entire past, the next duration always has probability $f_z(t_j)=b_je^{-zt_j}/D_O(z)$. Iterating conditional probabilities proves conditional IID sampling; the rays themselves need not be independent. This is the [histogram argument for the persistent kernel](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail), with no change of dynamics or mark refresh.

Record every completion's exact raw duration and stop at completion $N$. Retain every path, address class and completion, without selection by its observed value. Accumulated raw time is at most $Nt_m$. Under the [complete-ray source-holding contract](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction), every legal instruction changes the ray, so complete successor rays and each jump's exact time also supply these durations. Endpoint snapshots, hidden intermediate jumps, an unknown clock scale, or stationary/Palm starts at random times do not meet this contract.

**Exact equivalence from finitely many moments.** The protocol's population duration law is

$$
Q_N(j_1,\ldots,j_N)
=\sum_\lambda p_\lambda\prod_{h=1}^N f_{\kappa\lambda}(t_{j_h}).
$$

For any two admissible pairs $(\kappa,w)$ and $(\kappa',w')$, we prove

$$
Q_N=Q_N'\quad\Longleftrightarrow\quad
\kappa'=\kappa,\qquad
w'(e^{-t_j})=Cw(e^{-t_j})\ (1\le j\le m),\quad C>0.
$$

The same equivalence therefore holds for richer records retaining addresses or complete rays. Arbitrary changes of weights at overlaps outside this orbit are invisible.

Let the conditional probability of the shortest duration be

$$
x(\lambda)=f_{\kappa\lambda}(t_1)
=\left(1+\sum_{j=2}^m r_je^{-\kappa d_j\lambda}\right)^{-1}.
$$

Since $r_j,d_j,\kappa>0$, $x'(\lambda)=\kappa x(\lambda)^2\sum_{j=2}^m r_jd_je^{-\kappa d_j\lambda}>0$. Thus $x$ is strictly increasing on the real line and takes values in $(0,1)$. Marginals of $Q_N$ give

$$
M_h=\Pr(\tau_1=\cdots=\tau_h=t_1)
=\sum_\lambda p_\lambda x(\lambda)^h,\qquad 1\le h\le N.
$$

Persistence produces powers of the same $x(\lambda)$; redrawing the mark at each step would give a different formula. Every integrand lies in $[0,1]$, so the full mixtures converge absolutely without $\mathbb E\Lambda$ or any positive spectral moment. The [original Poisson tail estimate](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) gives a divergent first moment, which does not affect this argument.

**A zero bound for exponential sums.** Use primes for the second pair's corresponding weight ratios, write $y(\lambda)$ for its shortest-duration probability, and set

$$
H(\lambda)=\sum_{j=2}^m r_je^{-\kappa d_j\lambda}
-\sum_{j=2}^m r'_je^{-\kappa'd_j\lambda}.
$$

Combine equal exponents and remove zero coefficients. If $H$ is not identically zero, it has $L\le2m-2$ distinct real exponential terms and at most $L-1$ distinct real zeros. Induct on $L$: one nonzero exponential has no zeros. Dividing by one everywhere positive exponential introduces a nonzero constant term; differentiation leaves exactly $L-1$ distinct exponential terms. If the original function had $L$ distinct zeros, Rolle's theorem would give at least $L-1$ derivative zeros, contradicting the inductive bound $L-2$. This also excludes infinitely many distinct zeros.

**A bounded polynomial separator.** Suppose $H$ is not identically zero. List the zeros $\ell_1<\cdots<\ell_k$ in $\lambda>0$ at which $x-y$ changes sign. Since $x-y=-xyH$, there are $k\le2m-3$ such zeros; omit tangencies without a sign change. Put $s_i=x(\ell_i)=y(\ell_i)$. Strict increase of both functions gives $s_1<\cdots<s_k$. Choose a polynomial $P$ with

$$
P'(s)=\varepsilon\prod_{i=1}^k(s-s_i),\qquad \varepsilon\in\{1,-1\},
\qquad \deg P=k+1\le N.
$$

For $k=0$ the empty product is one. Between consecutive crossings, both $x(\lambda)$ and $y(\lambda)$ lie in the corresponding interval $(s_i,s_{i+1})$; the analogous one-sided inequalities hold before the first and after the last crossing. Thus the interval joining $x(\lambda)$ and $y(\lambda)$ contains no $s_i$ in its interior, and $P'$ has constant sign there. The identity $P(x)-P(y)=\int_y^xP'(s)\,ds$ makes its sign the product of the sign of $x-y$ and that of $P'$ on this interval. At each sign-changing crossing both signs reverse; at a tangency neither reverses. One choice of the overall sign $\varepsilon$ therefore gives $P(x(\lambda))-P(y(\lambda))\ge0$ for every positive $\lambda$, strictly positive whenever $x(\lambda)\ne y(\lambda)$.

If $Q_N=Q_N'$, then $M_h=M_h'$ for $1\le h\le N$. Both constant moments are one, so the degree bound on $P$ yields

$$
\sum_\lambda p_\lambda\bigl[P(x(\lambda))-P(y(\lambda))\bigr]=0.
$$

A polynomial is bounded on $[0,1]$, justifying the exchange of the finite linear combination and the infinite mixture. If $H$ were nonzero, its finitely many zeros could not contain the entire infinite support with positive masses. At least one term would be strictly positive and all others nonnegative, contradicting the zero sum. Hence $H\equiv0$. Infinite support and the same known $p$ for both pairs are essential premises of this proof; neither has been replaced by a finite spectral truncation.

**Recovering the parameters and checking the converse.** Distinct real exponential functions are linearly independent: order their exponents, divide an identity by its slowest-decaying term, and send $\lambda\to\infty$ to make that coefficient zero, then repeat. Since the original coefficients on each side are strictly positive, $H\equiv0$ forces equality of the exponent sets $\{\kappa d_j:j\ge2\}$ and $\{\kappa'd_j:j\ge2\}$. Their smallest elements give $\kappa d_2=\kappa'd_2$, hence $\kappa=\kappa'$. Linear independence now gives every $r_j=r_j'$. Thus $b_j'=Cb_j$, and the known nonzero address counts $c_j$ give the stated weight ratios. Conversely, a common weight factor at the same gain cancels between numerator and denominator of every original kernel. The complete addressed path law is unchanged at each mark, so every mixed record law of every length is unchanged. This proves both directions of the equivalence, beyond separation of selected parameter pairs by the shortest-duration statistic.

The [eight overlaps and original address counts](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) on the complete Pell orbit of $q=(1+2j+2k)/3$ give $m=8$, so the first 14 completions per path suffice. Minimality of this bound is not proved.

**Boundaries and the meaning of data.** On a constant-duration exceptional orbit, $m=1$ and all legal addresses have equal weight, making gain invisible. At $\kappa=0$ the kernel is also mark independent, although its population row $b_j/\sum_i b_i$ still determines the orbit's weight ratios; the result requires strictly positive gain. Zero weights remove support, and nonfinite weights can prevent the kernel from being defined; both are excluded. An unknown or changed prior, selective retention, or starts with hidden age do not satisfy the common mixture formula above. The original zero's sign and occurrence labels within one absolute ordinate remain unidentifiable.

Any finite dataset of realized paths has strictly positive likelihood under every admissible parameter pair. Parameter-independent, nonanticipating stopping that is almost surely finite selects finite prefixes from this same common support. The finite data laws under two pairs are therefore mutually absolutely continuous, excluding an exact parameter certificate with zero error for every pair. Identifiability from exact $Q_N$ supplies neither exact recognition from finite samples nor uniform inverse stability, noise bounds or an effective accuracy certificate on the unrestricted parameter domain. The preceding saturation bound at large effective marks still applies. Preparation, visibility of every completion and raw-duration units remain separate `MODEL` premises; this written deduction establishes neither physical calibration nor full unification.

Distinguishing zero from positive gain requires the joint dependence of just two completions, a different question from identifying all positive parameters above. The [full-vector boundary expansion and weight profiling](appendix-a-native-population-stability.md#ou-native-zero-record-law) prove exact zero-gain matching for one completion and a signal of order $\kappa\log(1/\kappa)$ for every fixed full-record length at least two, with information distances, independent-path risk bounds and failure of uniform joint inverse stability as gain tends to zero. The [growing-record completion-budget result](appendix-a-native-population-stability.md#ou-native-growing-record-budget) separately proves an all-length Hellinger bound from the full mixture: with the same unknown true positive weights fixed, and an arbitrarily recalibrating zero-gain row shared across paths, a predeclared allowance $B_0(k)$ admits consistent testing exactly when $kB_0(k)\to\infty$, through an allocation and test independent of the weights. That argument also proves the one-path and fixed-path collision obstructions, their length boundaries and literal-duration cost comparison. It neither treats one realized path as a population law nor applies the fixed-length expansion to growing records.

Return to the [statement and observation contract](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration).

## Population equivalence with an unknown Poisson preparation {#ou-population-unknown-preparation}

`MODEL` Retain the preceding section's complete nonexceptional orbit, every actual duration and multiplicity, strict signed guard, positive finite weights, fixed raw units and independent preparations at ordinary instruction epochs. Each path still draws its mark once. The common unknown parameters are now $\kappa>0$, $a>0$, $u\in\mathbb R$ and the attained weights; $u$ denotes the original preparation center $u_0$, not a gate overlap. The full preparation family is unchanged. Set

$$
A=a^2>0,\quad V=u^2\ge0,\quad s=A+V,\quad c=A-V,\quad
R_{A,V}(y)=\frac{y+s}{y^2+2cy+s^2},\qquad
\mathcal S(A,V)=\sum_\lambda m_\lambda R_{A,V}(\lambda^2).
$$

Combining the original positive and negative ordinate terms gives exactly $Z_a(u)=2a\mathcal S(A,V)$, hence

$$
p_{A,V}(\lambda)=\frac{m_\lambda R_{A,V}(\lambda^2)}{\mathcal S(A,V)},\qquad
M_h=\sum_\lambda p_{A,V}(\lambda)x(\lambda)^h\quad(h\ge1).
$$

Here $x(\lambda)$ remains the preceding section's conditional shortest-duration probability, and $M_h$ is the original probability that the first $h$ completions all have duration $t_1$. Varying the unknown parameters leaves the actual zero set, multiplicities and units fixed.

**Exact classification (`ARGUED` written deduction).** For $m\ge2$ and two strictly positive gains, the following are equivalent: equality of all finite-length original population record laws; equality of every $M_h$; and

$$
\kappa'=\kappa,\qquad a'=a,\qquad (u')^2=u^2,\qquad
w'(e^{-t_j})=Cw(e^{-t_j})\quad(1\le j\le m),\quad C>0.
$$

This is the complete observable parameter quotient. Off-orbit weights, the center sign, ordinate signs and occurrence labels at the same absolute ordinate remain invisible. The global classification here uses all prefixes; the [compact-box finite-prefix inverse](appendix-a-native-population-stability.md#ou-native-unknown-preparation-stability) separately proves a finite, box-dependent sufficient length. The known-preparation bound $2m-2$ cannot simply be transferred.

**Recovering ordered atoms from moments.** Enumerate the actual distinct ordinates as $\lambda_1<\lambda_2<\cdots\to\infty$. Strict increase of $x$ makes

$$
\mu=\sum_{n\ge1}p_{A,V}(\lambda_n)\delta_{x(\lambda_n)}
$$

a probability measure on $[0,1]$ whose atoms are strictly increasing and individually isolated. Their sole accumulation point is one, which has no atom. Equal $M_h$ for every $h$, together with $M_0=1$, give equal polynomial integrals. This is the setting of [Hausdorff moment uniqueness on a compact interval](https://mathworld.wolfram.com/MomentProblem.html). The required approximation has a direct proof: for continuous $g$, the Bernstein polynomial is $B_ng(z)=\mathbb E g(K/n)$ with $K\sim\operatorname{Bin}(n,z)$. On $|K/n-z|\le\delta$, use uniform continuity; on its complement, use $\Pr(|K/n-z|>\delta)\le1/(4n\delta^2)$. Letting $n\to\infty$ and then $\delta\downarrow0$ gives uniform polynomial approximation. The two measures therefore integrate every continuous function equally. Continuous triangular functions shrinking to any point, followed by dominated convergence, recover its atom mass. Both measures are purely atomic, so they are equal.

Strict positivity of every mass aligns the two atom sequences in increasing order: $x(\lambda_n)=x'(\lambda_n)$ and $p_{A,V}(\lambda_n)=p_{A',V'}(\lambda_n)$. This ordering is inferred from atom locations, not from observed latent labels. Full positive support also prevents skipping an initial mark or rescaling the zero set. Equality of $x,x'$ at infinitely many actual ordinates and the preceding exponential zero bound force the identity

$$
\sum_{j=2}^m r_je^{-\kappa d_j\lambda}
=\sum_{j=2}^m r_j'e^{-\kappa'd_j\lambda}.
$$

Comparing the smallest exponents and using exponential independence gives $\kappa=\kappa'$ and every $r_j=r_j'$. We have first recovered the atoms; we have not integrated two different preparations as though they were one common known prior.

**Recovering width and squared center from masses.** Canceling the known $m_{\lambda_n}$ in the equal masses gives $R_{A,V}(\lambda_n^2)/\mathcal S=R_{A',V'}(\lambda_n^2)/\mathcal S'$. Since $yR_{A,V}(y)\to1$, taking $\lambda_n\to\infty$ yields $\mathcal S=\mathcal S'$. The two rational functions then agree at infinitely many distinct points, so their cross-multiplied polynomial is identically zero:

$$
(y+s)(y^2+2c'y+(s')^2)=(y+s')(y^2+2cy+s^2).
$$

The constant coefficients give $s(s')^2=s's^2$. Since $s,s'>0$, we obtain $s=s'$; the $y^2$ coefficients then give $c=c'$. Thus $A=A'$, $V=V'$, or equivalently $a=a'$ and $(u')^2=u^2$. Cross multiplication includes $u=0$ and requires no assumption that the numerator and denominator are relatively prime. The known positive $c_j$ turn equal $r_j$ into one common positive scale on attained weights. Conversely, these parameter relations preserve the original mixing masses and each conditional kernel, hence every finite record law.

**Original addresses add no hidden sensor.** For any length $\ell$, put $Q_\ell(J)=\sum_\lambda p_{A,V}(\lambda)\prod_hf_{\kappa\lambda}(t_{j_h})$. Recursively follow a legal address word $\boldsymbol\alpha$ from the known start. Its duration-class word $J=(j_1,\ldots,j_\ell)$ satisfies

$$
\Pr(\boldsymbol\alpha)=\frac{Q_\ell(J)}{\prod_hc_{j_h}}.
$$

Each class word has exactly $\prod_hc_{j_h}$ compatible address words. Given the class word, choose uniformly at each step among that class's addresses at the actual current state. This reconstruction kernel is independent of every unknown parameter; erasing address labels gives the reverse map. Exact equivalence and total variation distances are therefore preserved. The [full-ray and exact-jump-time contract](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction) also recovers the class word and is a deterministic readout of the address record, so it has the same parameter quotient.

At $\kappa=0$, the full row $b_j/\sum_i b_i$ still identifies weight ratios, while every $a,u$ is invisible. For $m\ge2$, $M_2-M_1^2=\operatorname{Var}(x(\Lambda))$ is strictly positive at positive gain and zero at zero gain, so exact population laws distinguish them. For $m=1$, each step is uniform within the sole duration class, and every gain and preparation is invisible. Every finite collection of realized legal records still has positive likelihood at every admissible tuple. Neither the global classification nor compact-box finite population identification therefore gives a universally error-free certificate from finite random data. Selecting a physical preparation, gain and clock unit remains separate. This classification is `ARGUED` mathematics within the stated `MODEL`, not new Lean verification or complete unification.

## What can raw durations distinguish when the initial native orbit is unknown? {#ou-population-unknown-native-orbit}

`MODEL` Each independent path begins at an ordinary instruction epoch from the same unknown deterministic rational unit seed $q$ and evolves on the complete native orbit $O_q=Gq$, where $G=(H\times H)/\{(1,1),(-1,-1)\}$ and $H$ is the 24-element Hurwitz unit group. Observe each completed raw duration, erasing addresses and rays. Retain all 64 bilateral addresses, the strict signed guard $0<u_\alpha<1$, durations $-\log u_\alpha$, every multiplicity and positive finite weights. Each path draws one absolute-ordinate mark from the preceding section's same signed, multiplicity-counted, single-center full Poisson family and retains it throughout. Gain, width, finite center and weights are common across paths; there is no random mixture of seeds or orbits.

**An all-length collision between distinct orbits (`ARGUED`).** Take the existing [rational Hopf preparation](appendix-a-arc-body-taiji-subarc-clocks.md#ou-fiber-fixed-axis-gate-depth) and its quaternion conjugate

$$
q=\frac{1+2i+2j+4k}{5},\qquad q'=\bar q=\frac{1-2i-2j-4k}{5}.
$$

They belong to distinct intrinsic native $G$-orbits, yet give the same duration population law at every finite length for any common $\kappa>0,a>0,u\in\mathbb R$ and any common positive finite overlap weight law $w$. Conjugation is an existing alphabet symmetry; we prove what it preserves under the original guard and persistent kernel.

**Rational units and orbit separation.** Both seeds have squared norm $(1+4+4+16)/25=1$. By the [coordinate description of native Hurwitz actions](appendix-a-rational-orthogonal-gates.md#ou-native-integral-clock-gap), every $G$-action matrix is either a signed coordinate permutation with even underlying permutation, or has every entry equal to $\pm1/2$; all these actions have determinant one. Put $X=(1,2,2,4)$ and $X'=(1,-2,-2,-4)$. In the half-integral case each output coordinate is half an odd integer, since the coordinate sum of $X$ is odd, so the output cannot be the integral vector $X'$. In the coordinate-permutation case, matching absolute values permits only the identity or the transposition of the two coordinates equal to two. The latter is odd, leaving the identity. It would require three sign changes, contradicting determinant one. Thus $q'\notin Gq$. Since $-I\in G$, their ray orbits are distinct as well.

**The guard, multiplicities and entire paths.** Write $Jx=\bar x$ and $g_{\ell,r}x=L_\ell x\overline{R_r}$, with each factor ranging over the eight values $(1\pm i\pm j\pm k)/2$. The anti-automorphism gives directly

$$
Jg_{\ell,r}J=g_{r,\ell},\qquad
u_{r,\ell}(Jx)=(Jx)\cdot g_{r,\ell}(Jx)=x\cdot g_{\ell,r}x=u_{\ell,r}(x).
$$

Swapping the two address factors is therefore a bijection of all 64 letters, and $J$ maps $O_q$ onto $O_{q'}$. It preserves the signed overlap itself: negative values remain excluded, as do overlaps zero and one. Admission has not changed to absolute overlap. Legal addresses retain their raw durations and multiplicities term by term, so $T_{O_q}=T_{O_{q'}}$ and $c_{O_q}(t)=c_{O_{q'}}(t)$. These orbits are not constant-duration exceptions. In the [original addressed overlap formula](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state) $u_{\ell,r}(q)=(1+\ell^{\mathsf T}\operatorname{Ad}_q r)/4$, take $\ell=(1,1,1)$ and $r=(1,1,1)$ or $(1,1,-1)$. The conjugation rotation already given for this seed yields $21/25$ and $1/50$, respectively, both strictly legal and distinct.

For each finite mark $\lambda$, this bijection preserves the original kernel numerator and full normalizer $D_O(\kappa\lambda)$. Starting at corresponding points and swapping each address maps every legal path bijectively to its conjugate path, preserving every duration and its conditional path probability. Summing against the same full $p_{a,u}(\lambda)$ preserves the mixed path law: the mixing masses are nonnegative and sum to one, and each conditional path probability is at most one, requiring neither spectral moments nor truncation. Erasing addresses and rays therefore gives equal duration laws at every finite length, with equal raw total elapsed times. This is a path argument with one persistent mark, rather than an inference from equal one-step marginals. Neither durations nor marks have been rescaled or refreshed.

**The parameter quotient with an unknown orbit.** More generally, compare any two candidate orbits in this model, each with its admissible parameters held common across paths. First read the support $T_O$ from the exact one-completion population law: every legal address and every spectral mass is strictly positive, so every $t\in T_O$ has positive probability and every value outside it has probability zero. All-length equivalence first requires the same actual support $T=T_O=T_{O'}$. Only then put

$$
\begin{aligned}
b_O(t)&=c_O(t)w(e^{-t}),\quad b_{O'}(t)=c_{O'}(t)w'(e^{-t}),\\
f_{O,\kappa\lambda}(t)&=\frac{b_O(t)e^{-\kappa\lambda t}}
{\sum_{s\in T}b_O(s)e^{-\kappa\lambda s}}.
\end{aligned}
$$

The [histogram proof for the original persistent kernel](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail) makes successive durations conditionally independent and identically distributed given the mark. Write $Q_\ell^O$ for the joint duration law of the first $\ell$ completions. If $|T|\ge2$, the preceding section's ordered-atom, exponential-sum and Poisson-mass recovery proofs use precisely the same actual $T$, positive coefficients $b$, positive gains and this full preparation family. They therefore apply term by term and give the exact equivalence

$$
Q_\ell^{O}=Q_\ell^{O'}\ (\ell\ge1)
\quad\Longleftrightarrow\quad
\begin{cases}
\kappa'=\kappa,\quad a'=a,\quad (u')^2=u^2,\\
\exists C>0:\ b_{O'}(t)=C b_O(t)\quad(t\in T).
\end{cases}
$$

with equal supports already checked as a premise. Conversely, the displayed relations preserve each conditional duration row and the mixing masses. Population laws identify the proportionality class of $b$, without observing $c_O$ and $w$ separately. With one shared calibrated $w$, the last condition becomes $c_{O'}(t)=C c_O(t)$; the conjugate pair above has $C=1$. With weights freely fitted as nuisance parameters, any two candidates with the same support can instead be made duration-equivalent by setting

$$
w'(e^{-t})=C\frac{c_O(t)}{c_{O'}(t)}w(e^{-t})\qquad(t\in T).
$$

These weights remain positive, finite and fixed across all paths of their respective candidate. Off-orbit weights are invisible. The known-preparation bound $2|T|-2$ and compact-box inverse bounds retain their respective premises; no uniform prefix or inverse bound over unknown seeds is supplied here.

**The exception and the remaining geometry.** The [complete constant-duration classification](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure) shows that among rational unit seeds, $|T_O|=1$ holds exactly on the single Hurwitz orbit: $T_O=\{\log2\}$, with 24 legal addresses per row, all of overlap $1/2$. Overlaps zero and one fail the guard. Duration records are then deterministic repetitions of $\log2$; gain, preparation and the sole attained weight are invisible. Every other rational unit orbit satisfies the nonexceptional parameter quotient above. The conjugate pair proves that this duration projection does not determine the intrinsic orbit. What remains unclassified is the full collection of fibers of $q\mapsto T_{O_q}$ on rational units: in particular, whether equal supports occur beyond the verified alphabet symmetries, and when further proportional histograms occur under shared calibrated weights. The existing [anonymous angular multiset classification](appendix-a-hopf-fiber-clocks.md#ou-anonymous-gate-turn-spectrum) retains all 64 angles and multiplicities within its specified angular band. Its observation differs from guarded, randomly sampled durations. Likewise, the preceding section's address reconstruction kernel depends on the known orbit; it cannot automatically turn erased durations on unknown orbits into fixed-label or ray observations.

**The support boundary for finite data.** For any fixed candidate, a finite collection of realized duration records from independent paths has strictly positive likelihood if and only if every observed duration belongs to its $T_O$. Within the support, each finite word has a strictly positive conditional probability product, followed by a mixture with positive spectral masses; outside it, the probability is zero. An observed duration outside the support can therefore exclude a candidate, while finite nonobservation cannot certify zero probability. Candidates with the same support have mutually absolutely continuous finite data laws and supply no universally error-free exact parameter certificate. That common-likelihood statement does not extend to different supports. The conjugate pair is stronger: all its finite population laws already agree exactly. These conclusions are `ARGUED` mathematics within the original `MODEL`; they select no physical preparation and establish no complete unification.

## The equivalence visible in two-step native returns {#ou-native-two-step-overlap-quotient-detail}

`ARGUED` For a free unit spinor, let $u_a$ be the strictly eligible overlaps of its literal Hurwitz addresses and $Z(s)=\sum_a u_a^s$. In group coordinates each address acts as a right increment, and its inverse has the same overlap. Freeness makes the two-step signed return probability $p(s)=Z(2s)/Z(s)^2$. The projective return is the same. A product of two literal addresses can equal the central antipodal element only if one address is that central sign times the other's inverse. Such an element has order six, whereas each literal action has order three. [The complete acute orbit and overlap kernel](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-gap)

For $U=\max_a u_a$, the function $F(s)=\log[Z(s)/U^s]$ satisfies $F(2s)-2F(s)=\log p(s)$ and $0\le F(s)\le\log64$. Hence
$$
F(s)=-\sum_{j\ge0}2^{-j-1}\log p(2^j s).
$$
The first $K$ terms have truncation error at most $2^{-K}\log64$. Since $p(s)\ge1/64$, readings with uniformly bounded small errors also bound the error in this log power sum. The positive power sums $e^{F(s)}$ determine the finite multiset $r_a=u_a/U$, for example by removing its largest scale with its multiplicity and repeating.

Use the four tetrahedral directions $\alpha_i$ of positive sign product and the matrix $D_{ij}=\langle\bar q\alpha_i q,\alpha_j\rangle$ at unit norm. At each position the two unguarded overlaps $(1\pm D_{ij})/4$ have sum $1/2$, and each has inverse multiplicity two. The full squared overlap sum is $(16+\|D\|_{\mathrm F}^2)/4=16$. A free input has no overlap-one addresses. Every omitted negative term pairs with a retained $u_a>1/2$. Thus $U$ is the unique positive solution of $\sum_a(Ur_a)^2+\sum_a(Ur_a-1/2)_+^2=16$. Each actual $u_a>1/4$ gives an absolute matrix value $4u_a-1$ with half its literal multiplicity. At $u_a=1/4$, divide the multiplicity by four to count zero entries.

The comparison can use only actual positive RH ordinates at fixed $s=\kappa\gamma$, $\kappa>0$. Equality of two profiles on an unbounded sequence of these marks makes $Z(2s)\widetilde Z(s)^2-\widetilde Z(2s)Z(s)^2$ vanish there. Every nonzero finite sum of real exponentials has an eventually dominating term. The cross product is therefore identically zero, giving all the return probabilities used by the inverse. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Let $W$ be the reflection group of the $F_4$ roots. The 24 unit short roots are the Hurwitz units $H$. Left multiplication $\sigma q=(1+i)q/\sqrt2$ exchanges them with the 24 normalized long roots. It normalizes the reflection group because it permutes the combined root directions. Its square is left multiplication by $i$, a signed coordinate permutation in $W$. Write $\widehat W=\langle W,\sigma\rangle$. A root reflection of unit normal $h$ is $q\mapsto-h\bar q h$. Both this map and $\sigma$ preserve the full literal overlap multiset, since the unit root directions are Hurwitz normalizers and quaternion conjugation exchanges the two literal factors. They also preserve freeness.

To prove that the inverse determines the $\widehat W$ orbit, keep $D_{ij}$ homogeneous of degree two at arbitrary norm and put $S_k=\sum_{i,j}D_{ij}^k$ for even $k$. These are $\widehat W$ invariants of degree $2k$. Let $n=\|q\|^2$ and $I_d(q)=\sum_{h\in H}\langle h,q\rangle^d$. The four $W$-invariants
$$
n,\quad A=I_6-I_6\circ\sigma,\quad B=I_8+I_8\circ\sigma,\quad C=I_{12}-I_{12}\circ\sigma
$$
have degrees $2,6,8,12$. `CERT` Their rational Jacobian determinant at $(8,4,2,1)$ is $-3706409460289536000000$. `ARGUED` The four basic degrees of the $F_4$ polynomial invariant ring and this algebraic independence give generation by equality of the graded Hilbert series. The extra involution changes the signs of $A,C$ and fixes $n,B$. The extended ring is generated by $n,B,A^2,AC,C^2$.

Four of the even moments recover these generators successively. `CERT` The coefficients of $B,A^2,nAC,C^2$ in $S_4,S_6,S_{10},S_{12}$ are respectively $2048/5$, $16384/9$, $-268435456/81$ and $68719476736/2025$. In that order each of the other terms uses only quantities previously determined and the known norm. To replay the arithmetic, run `python3 books/omega-unification/replay/native-overlap-quotient-certificate.py` from the repository root. It enumerates the even-parity homogeneous monomials and checks exact full-column-rank interpolation on fourteen integer seeds. `ARGUED` The polynomial invariant theorem and the $F_4$ basic degrees are standard in the reflection-group theory of Humphreys, *Reflection Groups and Coxeter Groups*. Finite-group polynomial invariants separate orbits, since for an orbit $X$ the invariant product $\prod_{x\in X}\|q-x\|^2$ vanishes exactly on $X$. Equality of the two-step profiles therefore gives exactly the equivalence by $\widehat W$.

The extension is the 2304-element group of bilateral normalizer maps and their compositions with quaternion conjugation. It contains the 288-element native signed group, so a generic free return fiber has eight distinct native orbits. Registration of the actual arc body collapses the orbits meeting the short-root walls. The extension exchanges short and normalized-long walls. For example $(7,7,2,1)/\sqrt{103}$ lies on just one long wall and no short wall. It is free because its reflection-group stabilizer has only one nonidentity element, a reflection. Multiplying by $\sigma$ gives $(0,14,1,3)/\sqrt{206}$ in the merged tip class with the same two-step profile. In this fiber the short-wall half collapses into the tip class, and the long-wall half consists of two uncollapsed native classes, from $1152/(2\cdot288)=2$. [Registration of the native classes](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### Extension to nonfree orbits {#ou-native-two-step-nonfree-detail}

`ARGUED` Let $m_x$ be the number of eligible addresses from $q$ to one signed endpoint $x$, with overlap $u_x=\langle q,x\rangle$. Reversibility gives $p(s)=\sum_x m_x^2 u_x^{2s}/(\sum_x m_x u_x^s)^2$. Bilateral normalizer maps and quaternion conjugation permute the labeled addresses and carry their actual endpoints by the same isometry. They therefore preserve the endpoint multiplicities $m_x$ as well as the overlaps. The projective return is the same. Once the first step has positive overlap with $q$, that intermediate spinor has negative overlap with $-q$. The finite exponential-sum argument still extends equality along unbounded RH marks to all positive marks and hence to $p(0)$ by continuity.

A nonfree seed matches a coordinate or body-diagonal axis of $H$ under conjugation. Two coordinate matches preserve the third coordinate axis. Two distinct body-diagonal matches generate $H$ by their different order-three subgroups in $A_4$. A coordinate match together with a body-diagonal match also generates $H$, since a half-unit cycles the three coordinate axes. In each of these cases the seed normalizes $H$. Hence a nonnormalizer nonfree seed has exactly one matched axis. A normalizer has 24 eligible addresses of overlap $1/2$, split evenly among eight endpoints, and $p(s)=1/8$.

By applying normalizers on the left and right, the one matched axis can be taken to be the same oriented axis at both ends, so the seed commutes with it. The normalizer rotation periods about the coordinate and body-diagonal axes are $\pi/2$ and $2\pi/3$, respectively. Reducing the angle modulo the period and then using quaternion inversion gives the coordinate form $(1,t,0,0)$ with $0<t\le\sqrt2-1$, or the body-diagonal form $(1,t,t,t)$ with $0<t\le1/3$, followed by normalization. The stabilizers are constant on each of these intervals, so equality of actual address endpoints is equivalent to equality of their linear polynomials in $t$. `CERT` Multiplication of the 64 literal addresses gives the following positive non-self overlap numerators. The denominators are $1+t^2$ and $1+3t^2$ respectively.

| Axis | Overlap numerators | Endpoint count and multiplicity |
| --- | --- | --- |
| Coordinate | $1,\ (1+t)^2/2,\ (1-t)^2/2,\ t^2$ | Each covers four endpoints with two addresses |
| Coordinate | $(1-t^2)/2,\ t$ | Each covers eight endpoints with one address |
| Body diagonal | $1-t^2,\ 2t(t+1)$ | Each covers three endpoints with two addresses |
| Body diagonal | $(1+4t-t^2)/2$ and $(1-4t-t^2)/2$ when positive | Each covers six endpoints with one address |
| Body diagonal | $(1+3t^2)/2$ | Twelve endpoints with one address |

`CERT` The same arithmetic replay checks both tables. `ARGUED` The coordinate $p(0)$ is $5/144$. The body-diagonal $p(0)$ is $1/27$ for $t<t_c=\sqrt5-2$ and $7/150$ otherwise. These values distinguish the two nonfree types and the normalizer. For a free seed there are at least 32 eligible addresses, by the two inverse representatives of at least one positive orientation at every tetrahedral position. Its $p(0)$ is at most $1/32$.

If $U,V$ are the highest and second-highest distinct overlaps, let $M_U,M_V$ be their total literal multiplicities. The first correction to $p(\infty)$ is $-2p(\infty)(M_V/M_U)(V/U)^s$, because the numerator's correction starts at $(V/U)^{2s}$. The coordinate value $p(\infty)=1/8$ detects the endpoint tie $t=\sqrt2-1$. Otherwise $p(\infty)=1/4$, and $V/U=(1+t)^2/2$ determines $t$. In the body-diagonal case the largest two candidates are $1-t^2$ and $(1+4t-t^2)/2$. Their tie at $t_c$ gives $p(\infty)=1/8$. On the lower side $p(\infty)=1/3$ and on the upper side it is $1/6$. These two cases read $V/U$ as $(1+4t-t^2)/(2(1-t^2))$ or its reciprocal, determining $t$ by monotonicity. At $t=1/3$ the next-highest value is tied with $2t(t+1)$, which changes its multiplicity and preserves the formula for the ratio. Thus the return profile gives exactly the extended $F_4$ orbit on every unit seed, with the guard and all multiplicities included.

A finite common list of 13,824 distinct positive marks already gives exact identification. Each row of $D$ has sum zero and squared norm twelve. If three entries had absolute value below one, the fourth would have absolute value below three by the zero sum, contradicting the squared norm. Thus at most eight of the sixteen positions contribute a positive smaller orientation. There are at most 24 distinct positive overlap levels in either orbit. For level counts $L,L'$, write the numerator of each two-step probability as a sum in $u^{2s}$ and its denominator as a square of a sum in $u^s$. In the cross product the two diagonal terms for each pair of levels have the same exponent and combine. There are at most $LL'(L+L')/2\le13{,}824$ remaining exponent terms. A nonzero sum of $M$ distinct real exponentials has at most $M-1$ distinct real zeros. Divide by its smallest exponential and apply Rolle's theorem repeatedly to prove this by induction. Hence equality on the indicated finite list forces the cross product to vanish identically. The list may consist of actual positive RH ordinates at fixed calibration.

### Seven selected marks determine the return equivalence {#ou-native-seven-selected-marks-detail}

`ARGUED` From any prescribed infinite set of positive marks one can select seven distinct marks whose exact two-step reports determine the extended $F_4$ orbit of every unit seed. The frozen Riemann hypothesis in §3.1 gives real part $1/2$ for every nontrivial zero. `MODEL` For the readout choose a fixed calibration $\kappa>0$ and set $s=\kappa\gamma$ at the positive zero ordinates $\gamma$. `ARGUED` Seven marks can be selected from this infinite set. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

The probability $p_q(s)$ is definable in the real exponential field $\mathbb R_{\exp}$. Its guards and endpoint multiplicities are specified by polynomial sign and equality conditions on $q$. On each positive weight use $u^s=\exp(s\log u)$. The unequal-orbit pairs form a definable subset $X$ of $S^3\times S^3$ of dimension at most six. At each pair only finitely many positive marks give equal reports, by the nonzero exponential cross product above.

Let $X_j$ be the unseparated pair set after $j$ marks. If $X_j$ has dimension $d\ge0$, the incidence set of its pairs and their additional equal-report marks has dimension at most $d$, since each pair has a finite mark fiber. The fiber dimension theorem in an o-minimal structure shows that the marks with pair fiber of dimension at least $d$ form a definable set of dimension at most zero. This set is finite. Choose the next mark from the prescribed infinite set outside it and outside the previously chosen list. Then $\dim X_{j+1}<d$. At dimension zero this step removes every remaining pair, so at most seven choices suffice. The o-minimality input is Wilkie's theorem for the real exponential field.

For unrestricted positive marks, the incidence set of unequal-orbit pairs and seven lists of equal reports also has dimension at most six, by the finite fibers over pairs. Its projection and closure in the seven-dimensional mark space have dimension at most six. Thus an open dense set of seven distinct positive marks works. The selected lists give exact identification. The arbitrary-list bound above gives a separate guarantee without selection.

### Three signs identify the registered native class {#ou-native-return-registered-three-signs-detail}

`ARGUED` Fix the short and long root directions with first nonzero coordinate positive. Their respective products, with positive constants omitted, are
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\prod_{\epsilon_i=\pm1}(q_0+\epsilon_1q_1+\epsilon_2q_2+\epsilon_3q_3),
\qquad
P_{\mathrm L}(q)=\prod_{i<j}(q_i^2-q_j^2).
$$
Each has degree twelve and has the same sign on antipodal lifts. A member of $W$ permutes the signed factors within each root length, so each product transforms by a character. A short reflection changes just the short character and a long reflection changes just the long character. To see which sign changes, take a generic point near the reflecting wall and compare the linear factors there and at its reflection. Only the factor for that wall crosses zero, and only its length class contains it. The joint kernel has order 288. It contains $G$ because $G\subset W$ is generated by the order-three literal addresses, which each have trivial character. Thus the joint kernel is $G$.

Within one $W$ orbit the two wall signs distinguish all native orbits. If $q'=wq$ and a wall product is nonzero, equality of its sign forces that character of $w$ to be positive. If the product vanishes, a reflection of that type through $q$ fixes the seed. Composing $w$ on the right with this reflection adjusts only the corresponding character. Equal signs for both products therefore give a native map from $q$ to $q'$.

The return data give $(A,C)$ up to common sign. Read the sign of its first nonzero coordinate, with value zero when both vanish. On a nonzero pair this determines which $W$ orbit in the extended orbit is present, since $\sigma$ reverses both signs. When both vanish, $q$ and $\sigma q$ share the four $W$ generators and lie in the same $W$ orbit. Appending the two wall signs therefore recovers the exact native projective orbit. At a generic seed, the eight native orbits in its return fiber require at least three binary observations, and these three signs attain the count. Their homogeneous formulas apply directly to rational ray representatives.

For actual registration first test $P_{\mathrm S}=0$. Every seed satisfying it receives the same merged tip class. For $P_{\mathrm S}\ne0$, use the return profile and the three signs as the registered class. [Registration by acute word reachability](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### Can an unmarked frame shared across trials distinguish mirror images? {#ou-population-tetrahedral-orbits}

Keep the six signs on the two arms, allowing the twelve proper tetrahedral rotations to act on all trials together. Let $P_T$ be the address law at the actual zeros and $S_T$ the [continuous scan law](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7365477663) starting each segment at its actual zero ordinate and normalizing by total length. Write $a\in\{-1,1\}^6$ for an address and $c=(x,y)$ for the coefficients on the two arms. Classical RH [@thm-ou-ch03-imported-rh] makes $p^{\rho-1/2}$ a pure phase. Conditional on the ordinate, draw each sign independently with mean equal to the cosine of its prime phase. The fixed-frequency Landau formula gives $\log T\,[P_T(a)-S_T(a)]\to-a\cdot c/64$. The readings below are limits of normalized product contrasts for fixed bounded reports on independent draws. Averaging an unmarked direction cancels its coefficient in a single observation. With two independent draws in the same frame, one can still report the inner product of the left sign vector from the first draw and the right sign vector from the second. Choose the point or scan law for each draw, take the alternating sum of the four means, and multiply by $(\log T)^2$. The limit is $x\cdot y$. For $k$ independent draws the product contrast, scaled by $(-\log T)^k$, gives access to every tetrahedrally invariant polynomial in the components of $c$ that is homogeneous of degree $k$. Assign the coordinate signs in each monomial to distinct draws and average over the twelve common rotations.

Put $L_i=sx_i+ty_i$. Observations of orders two, three and four give $\sum_i L_i^2$, $\prod_i L_i$, and $\sum_i L_i^4$, determining the polynomial whose roots are the three forms $L_i^2$. Factoring it recovers the two arms up to coordinate permutations and an even number of common axis reversals. To resolve the remaining mirror choice, represent each coordinate pair by the point $(x_i^2,x_i y_i,y_i^2)$. When the arms are linearly independent and the three points are distinct, they are noncollinear. Their signed area in at least one coordinate plane gives a nonzero fourth-order reading that reverses sign if two axes are exchanged. If two points coincide, interchanging them already gives an equivalent proper frame. For the six primes $(2,3,5;7,11,13)$, interval arithmetic gives one signed fourth-order determinant of approximately $-0.00269085187961$. For one, two or three draws, these shared-frame reports have the same limiting normalized product contrasts as the mirror image. [Mirror of the actual coefficients and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366186423)

A uniform bound also covers degenerate inputs. If the three squared forms are distinct, $(L_1^2-L_2^2)(L_2^2-L_3^2)(L_3^2-L_1^2)$ resolves the mirror choice. For $x=(1,2,3),y=0$ and its image under exchange of the first two axes, this sixth-order reading gives $120,-120$, respectively, while all limiting normalized product contrasts through order five coincide. Thus order four suffices for linearly independent arms, and six is the sharp uniform worst-case order over all real coefficient pairs. The order counts independent draws within a group. Estimating each mean requires repeated groups. [General factorization, signed areas and a sixth-order witness](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366251920)

If the instrument marks only the four unoriented body diagonals and retains spatial handedness, it admits 24 common rotations. Every limiting normalized product contrast through order four then agrees on the two mirrors. The fifth-order quantity $(x\times y)\cdot(x_1^3,x_2^3,x_3^3)$ is invariant under these proper rotations and reverses sign if the first two axes are exchanged. Its value for the actual six primes is approximately $-0.00384812164$. If handedness is also erased, the axis exchange itself is an allowed relabeling. For the direct and orthogonally folded arcs with common endpoints on the round $S^3$, Levi-Civita parallel transport gives a small relative proper rotation. A common full material frame reveals its action on the transported lines at the endpoint. [Unoriented lines, fifth-order handedness and the actual transport angle](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366767278)

## The equivalence visible in two-step native returns {#ou-native-two-step-overlap-quotient-detail}

`ARGUED` For a free unit spinor, let $u_a$ be the strictly eligible overlaps of its literal Hurwitz addresses and $Z(s)=\sum_a u_a^s$. In group coordinates each address acts as a right increment, and its inverse has the same overlap. Freeness makes the two-step signed return probability $p(s)=Z(2s)/Z(s)^2$. The projective return is the same. A product of two literal addresses can equal the central antipodal element only if one address is that central sign times the other's inverse. Such an element has order six, whereas each literal action has order three. [The complete acute orbit and overlap kernel](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-gap)

For $U=\max_a u_a$, the function $F(s)=\log[Z(s)/U^s]$ satisfies $F(2s)-2F(s)=\log p(s)$ and $0\le F(s)\le\log64$. Hence
$$
F(s)=-\sum_{j\ge0}2^{-j-1}\log p(2^j s).
$$
The first $K$ terms have truncation error at most $2^{-K}\log64$. Since $p(s)\ge1/64$, readings with uniformly bounded small errors also bound the error in this log power sum. The positive power sums $e^{F(s)}$ determine the finite multiset $r_a=u_a/U$, for example by removing its largest scale with its multiplicity and repeating.

Use the four tetrahedral directions $\alpha_i$ of positive sign product and the matrix $D_{ij}=\langle\bar q\alpha_i q,\alpha_j\rangle$ at unit norm. At each position the two unguarded overlaps $(1\pm D_{ij})/4$ have sum $1/2$, and each has inverse multiplicity two. The full squared overlap sum is $(16+\|D\|_{\mathrm F}^2)/4=16$. A free input has no overlap-one addresses. Every omitted negative term pairs with a retained $u_a>1/2$. Thus $U$ is the unique positive solution of $\sum_a(Ur_a)^2+\sum_a(Ur_a-1/2)_+^2=16$. Each actual $u_a>1/4$ gives an absolute matrix value $4u_a-1$ with half its literal multiplicity. At $u_a=1/4$, divide the multiplicity by four to count zero entries.

The comparison can use only actual positive RH ordinates at fixed $s=\kappa\gamma$, $\kappa>0$. Equality of two profiles on an unbounded sequence of these marks makes $Z(2s)\widetilde Z(s)^2-\widetilde Z(2s)Z(s)^2$ vanish there. Every nonzero finite sum of real exponentials has an eventually dominating term. The cross product is therefore identically zero, giving all the return probabilities used by the inverse. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Let $W$ be the reflection group of the $F_4$ roots. The 24 unit short roots are the Hurwitz units $H$. Left multiplication $\sigma q=(1+i)q/\sqrt2$ exchanges them with the 24 normalized long roots. It normalizes the reflection group because it permutes the combined root directions. Its square is left multiplication by $i$, a signed coordinate permutation in $W$. Write $\widehat W=\langle W,\sigma\rangle$. A root reflection of unit normal $h$ is $q\mapsto-h\bar q h$. Both this map and $\sigma$ preserve the full literal overlap multiset, since the unit root directions are Hurwitz normalizers and quaternion conjugation exchanges the two literal factors. They also preserve freeness.

To prove that the inverse determines the $\widehat W$ orbit, keep $D_{ij}$ homogeneous of degree two at arbitrary norm and put $S_k=\sum_{i,j}D_{ij}^k$ for even $k$. These are $\widehat W$ invariants of degree $2k$. Let $n=\|q\|^2$ and $I_d(q)=\sum_{h\in H}\langle h,q\rangle^d$. The four $W$-invariants
$$
n,\quad A=I_6-I_6\circ\sigma,\quad B=I_8+I_8\circ\sigma,\quad C=I_{12}-I_{12}\circ\sigma
$$
have degrees $2,6,8,12$. `CERT` Their rational Jacobian determinant at $(8,4,2,1)$ is $-3706409460289536000000$. `ARGUED` The four basic degrees of the $F_4$ polynomial invariant ring and this algebraic independence give generation by equality of the graded Hilbert series. The extra involution changes the signs of $A,C$ and fixes $n,B$. The extended ring is generated by $n,B,A^2,AC,C^2$.

Four of the even moments recover these generators successively. `CERT` The coefficients of $B,A^2,nAC,C^2$ in $S_4,S_6,S_{10},S_{12}$ are respectively $2048/5$, $16384/9$, $-268435456/81$ and $68719476736/2025$. In that order each of the other terms uses only quantities previously determined and the known norm. To replay the arithmetic, run `python3 books/omega-unification/replay/native-overlap-quotient-certificate.py` from the repository root. It enumerates the even-parity homogeneous monomials and checks exact full-column-rank interpolation on fourteen integer seeds. `ARGUED` The polynomial invariant theorem and the $F_4$ basic degrees are standard in the reflection-group theory of Humphreys, *Reflection Groups and Coxeter Groups*. Finite-group polynomial invariants separate orbits, since for an orbit $X$ the invariant product $\prod_{x\in X}\|q-x\|^2$ vanishes exactly on $X$. Equality of the two-step profiles therefore gives exactly the equivalence by $\widehat W$.

The extension is the 2304-element group of bilateral normalizer maps and their compositions with quaternion conjugation. It contains the 288-element native signed group, so a generic free return fiber has eight distinct native orbits. Registration of the actual arc body collapses the orbits meeting the short-root walls. The extension exchanges short and normalized-long walls. For example $(7,7,2,1)/\sqrt{103}$ lies on just one long wall and no short wall. It is free because its reflection-group stabilizer has only one nonidentity element, a reflection. Multiplying by $\sigma$ gives $(0,14,1,3)/\sqrt{206}$ in the merged tip class with the same two-step profile. In this fiber the short-wall half collapses into the tip class, and the long-wall half consists of two uncollapsed native classes, from $1152/(2\cdot288)=2$. [Registration of the native classes](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### Extension to nonfree orbits {#ou-native-two-step-nonfree-detail}

`ARGUED` Let $m_x$ be the number of eligible addresses from $q$ to one signed endpoint $x$, with overlap $u_x=\langle q,x\rangle$. Reversibility gives $p(s)=\sum_x m_x^2 u_x^{2s}/(\sum_x m_x u_x^s)^2$. Bilateral normalizer maps and quaternion conjugation permute the labeled addresses and carry their actual endpoints by the same isometry. They therefore preserve the endpoint multiplicities $m_x$ as well as the overlaps. The projective return is the same. Once the first step has positive overlap with $q$, that intermediate spinor has negative overlap with $-q$. The finite exponential-sum argument still extends equality along unbounded RH marks to all positive marks and hence to $p(0)$ by continuity.

A nonfree seed matches a coordinate or body-diagonal axis of $H$ under conjugation. Two coordinate matches preserve the third coordinate axis. Two distinct body-diagonal matches generate $H$ by their different order-three subgroups in $A_4$. A coordinate match together with a body-diagonal match also generates $H$, since a half-unit cycles the three coordinate axes. In each of these cases the seed normalizes $H$. Hence a nonnormalizer nonfree seed has exactly one matched axis. A normalizer has 24 eligible addresses of overlap $1/2$, split evenly among eight endpoints, and $p(s)=1/8$.

By applying normalizers on the left and right, the one matched axis can be taken to be the same oriented axis at both ends, so the seed commutes with it. The normalizer rotation periods about the coordinate and body-diagonal axes are $\pi/2$ and $2\pi/3$, respectively. Reducing the angle modulo the period and then using quaternion inversion gives the coordinate form $(1,t,0,0)$ with $0<t\le\sqrt2-1$, or the body-diagonal form $(1,t,t,t)$ with $0<t\le1/3$, followed by normalization. The stabilizers are constant on each of these intervals, so equality of actual address endpoints is equivalent to equality of their linear polynomials in $t$. `CERT` Multiplication of the 64 literal addresses gives the following positive non-self overlap numerators. The denominators are $1+t^2$ and $1+3t^2$ respectively.

| Axis | Overlap numerators | Endpoint count and multiplicity |
| --- | --- | --- |
| Coordinate | $1,\ (1+t)^2/2,\ (1-t)^2/2,\ t^2$ | Each covers four endpoints with two addresses |
| Coordinate | $(1-t^2)/2,\ t$ | Each covers eight endpoints with one address |
| Body diagonal | $1-t^2,\ 2t(t+1)$ | Each covers three endpoints with two addresses |
| Body diagonal | $(1+4t-t^2)/2$ and $(1-4t-t^2)/2$ when positive | Each covers six endpoints with one address |
| Body diagonal | $(1+3t^2)/2$ | Twelve endpoints with one address |

`CERT` The same arithmetic replay checks both tables. `ARGUED` The coordinate $p(0)$ is $5/144$. The body-diagonal $p(0)$ is $1/27$ for $t<t_c=\sqrt5-2$ and $7/150$ otherwise. These values distinguish the two nonfree types and the normalizer. For a free seed there are at least 32 eligible addresses, by the two inverse representatives of at least one positive orientation at every tetrahedral position. Its $p(0)$ is at most $1/32$.

If $U,V$ are the highest and second-highest distinct overlaps, let $M_U,M_V$ be their total literal multiplicities. The first correction to $p(\infty)$ is $-2p(\infty)(M_V/M_U)(V/U)^s$, because the numerator's correction starts at $(V/U)^{2s}$. The coordinate value $p(\infty)=1/8$ detects the endpoint tie $t=\sqrt2-1$. Otherwise $p(\infty)=1/4$, and $V/U=(1+t)^2/2$ determines $t$. In the body-diagonal case the largest two candidates are $1-t^2$ and $(1+4t-t^2)/2$. Their tie at $t_c$ gives $p(\infty)=1/8$. On the lower side $p(\infty)=1/3$ and on the upper side it is $1/6$. These two cases read $V/U$ as $(1+4t-t^2)/(2(1-t^2))$ or its reciprocal, determining $t$ by monotonicity. At $t=1/3$ the next-highest value is tied with $2t(t+1)$, which changes its multiplicity and preserves the formula for the ratio. Thus the return profile gives exactly the extended $F_4$ orbit on every unit seed, with the guard and all multiplicities included.

A finite common list of 13,824 distinct positive marks already gives exact identification. Each row of $D$ has sum zero and squared norm twelve. If three entries had absolute value below one, the fourth would have absolute value below three by the zero sum, contradicting the squared norm. Thus at most eight of the sixteen positions contribute a positive smaller orientation. There are at most 24 distinct positive overlap levels in either orbit. For level counts $L,L'$, write the numerator of each two-step probability as a sum in $u^{2s}$ and its denominator as a square of a sum in $u^s$. In the cross product the two diagonal terms for each pair of levels have the same exponent and combine. There are at most $LL'(L+L')/2\le13{,}824$ remaining exponent terms. A nonzero sum of $M$ distinct real exponentials has at most $M-1$ distinct real zeros. Divide by its smallest exponential and apply Rolle's theorem repeatedly to prove this by induction. Hence equality on the indicated finite list forces the cross product to vanish identically. The list may consist of actual positive RH ordinates at fixed calibration.

### Seven selected marks determine the return equivalence {#ou-native-seven-selected-marks-detail}

`ARGUED` From any prescribed infinite set of positive marks one can select seven distinct marks whose exact two-step reports determine the extended $F_4$ orbit of every unit seed. The frozen Riemann hypothesis in §3.1 gives real part $1/2$ for every nontrivial zero. `MODEL` For the readout choose a fixed calibration $\kappa>0$ and set $s=\kappa\gamma$ at the positive zero ordinates $\gamma$. `ARGUED` Seven marks can be selected from this infinite set. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

The probability $p_q(s)$ is definable in the real exponential field $\mathbb R_{\exp}$. Its guards and endpoint multiplicities are specified by polynomial sign and equality conditions on $q$. On each positive weight use $u^s=\exp(s\log u)$. The unequal-orbit pairs form a definable subset $X$ of $S^3\times S^3$ of dimension at most six. At each pair only finitely many positive marks give equal reports, by the nonzero exponential cross product above.

Let $X_j$ be the unseparated pair set after $j$ marks. If $X_j$ has dimension $d\ge0$, the incidence set of its pairs and their additional equal-report marks has dimension at most $d$, since each pair has a finite mark fiber. The fiber dimension theorem in an o-minimal structure shows that the marks with pair fiber of dimension at least $d$ form a definable set of dimension at most zero. This set is finite. Choose the next mark from the prescribed infinite set outside it and outside the previously chosen list. Then $\dim X_{j+1}<d$. At dimension zero this step removes every remaining pair, so at most seven choices suffice. The o-minimality input is Wilkie's theorem for the real exponential field.

For unrestricted positive marks, the incidence set of unequal-orbit pairs and seven lists of equal reports also has dimension at most six, by the finite fibers over pairs. Its projection and closure in the seven-dimensional mark space have dimension at most six. Thus an open dense set of seven distinct positive marks works. The selected lists give exact identification. The arbitrary-list bound above gives a separate guarantee without selection.

### Three signs identify the registered native class {#ou-native-return-registered-three-signs-detail}

`ARGUED` Fix the short and long root directions with first nonzero coordinate positive. Their respective products, with positive constants omitted, are
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\prod_{\epsilon_i=\pm1}(q_0+\epsilon_1q_1+\epsilon_2q_2+\epsilon_3q_3),
\qquad
P_{\mathrm L}(q)=\prod_{i<j}(q_i^2-q_j^2).
$$
Each has degree twelve and has the same sign on antipodal lifts. A member of $W$ permutes the signed factors within each root length, so each product transforms by a character. A short reflection changes just the short character and a long reflection changes just the long character. To see which sign changes, take a generic point near the reflecting wall and compare the linear factors there and at its reflection. Only the factor for that wall crosses zero, and only its length class contains it. The joint kernel has order 288. It contains $G$ because $G\subset W$ is generated by the order-three literal addresses, which each have trivial character. Thus the joint kernel is $G$.

Within one $W$ orbit the two wall signs distinguish all native orbits. If $q'=wq$ and a wall product is nonzero, equality of its sign forces that character of $w$ to be positive. If the product vanishes, a reflection of that type through $q$ fixes the seed. Composing $w$ on the right with this reflection adjusts only the corresponding character. Equal signs for both products therefore give a native map from $q$ to $q'$.

The return data give $(A,C)$ up to common sign. Read the sign of its first nonzero coordinate, with value zero when both vanish. On a nonzero pair this determines which $W$ orbit in the extended orbit is present, since $\sigma$ reverses both signs. When both vanish, $q$ and $\sigma q$ share the four $W$ generators and lie in the same $W$ orbit. Appending the two wall signs therefore recovers the exact native projective orbit. At a generic seed, the eight native orbits in its return fiber require at least three binary observations, and these three signs attain the count. Their homogeneous formulas apply directly to rational ray representatives.

For actual registration first test $P_{\mathrm S}=0$. Every seed satisfying it receives the same merged tip class. For $P_{\mathrm S}\ne0$, use the return profile and the three signs as the registered class. [Registration by acute word reachability](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

## How a reference bit changes the cost of recovering a clock partition law {#ou-reference-partition-sampling-cost}

`MODEL` Fix a known starting ray among the twelve native Hurwitz rays. Use the three labeled depth-four offset settings of the [six-clock experiment](appendix-d-agreement-counts-and-height-reuse.md#ou-six-clock-partition-three-rates). The modulation amplitude $a$ is common to every trial and belongs to $[\eta,2\eta]$, where $0<2\eta\le1$. Each new ordinary batch draws a partition of the six prime clocks independently from the same unknown law, even conditional on all previous observations, and retains it for at most ten orthogonality trials. Each trial resets the ray, independently redraws either of the first two positive zeta ordinates with equal probability for each block, and draws fresh offsets. On each trial one of the three labeled settings may be selected. The record contains the chosen setting and its orthogonality bit. For a reference acquisition, the experimenter chooses its setting and imposes a known partition before the draw. Given the model parameters, the observations so far, and that current choice, the next reference bit uses fresh independent randomness with the prescribed Bernoulli law. Ordinary and reference acquisitions share the same amplitude.

`CERT` For the reference, put all six clocks in a single block and use the setting $(5,3,0,-1,-2,0)$ in prime order $(2,3,5,7,11,13)$. Its success probability is $75/512+s_Fa$, where the frame determines the signed slope $s_F$. Among the $3\cdot203$ choices of one setting and one reference partition, this design maximizes the minimum of $|s_F|$ over the twelve frames. That minimum lies between $1.61314411615\times10^{-6}$ and $1.61314411616\times10^{-6}$. Precisely five full partitions attain it. They share one block on the four modulated clocks. The two zero frequencies drop out of the block-frequency sums, so only fifteen restrictions per setting require comparison. Interval arithmetic strictly separates the winner from the other 44 choices. [Loning, reference design, `main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/e9b36a6aaebee2548ccca0c14522bd7189c0a973/experiments/ch39-omega-research/replay/native-axis-order/reference-partition-design.py)

`ARGUED` Write $N$ for the ordinary batch budget and $M$ for the independent reference-bit budget. Fix a success probability strictly between $1/2$ and $1$ and a total variation accuracy $0<\delta\le0.49477761893237$. As $\eta$ tends to zero, uniform recovery over all amplitudes in the band and all laws on the 203 partitions requires

$$
N\eta^{18}\ge c,\qquad N\eta^{20}+M\eta^2\ge c.
$$

Both inequalities together also suffice with a sufficiently large constant in place of $c$. The constants may depend on the chosen accuracy, confidence and native instrument. The same bounds hold uniformly over the finite set of known frames.

The following interval certificates supply the ranks, the collision pair and the degree-ten separation used in the argument. For the first lower bound, the degree-eight moment matrix has rank 165. The two normalized parts of a nonzero null vector give disjoint laws with equal moments through degree eight at the same amplitude. Their reference bits coincide in law. On each ordinary transcript the first possible difference has order $\eta^9$. At zero modulation every ten-bit transcript on a fixed settings tree has positive probability, so the divergence per batch is $O(\eta^{18})$. For the second lower bound use the certified pair at amplitudes $\eta$ and $10051\eta/10000$. Its amplitude-scaled moments agree through degree nine and their total variation distance exceeds $0.98955523786474$. The divergence is $O(\eta^{20})$ per ordinary batch and $O(\eta^2)$ per reference bit. At each acquisition, condition on the history so far, the public random seed and the current choice, before generating its observation. The conditional divergence bound then holds along adaptive settings trees. The chain rule and the test between the disjoint accuracy balls give the two bounds. [Ordinary batches with known amplitude](https://github.com/the-omega-institute/trureturing-books/blob/ca0e649d91d50f89010c456231cec3c0c1eeb981/books/omega-unification/en/appendix-d-agreement-counts-and-height-reuse.md#L137) · [Ordinary-only inverse](https://github.com/the-omega-institute/trureturing-books/blob/ca0e649d91d50f89010c456231cec3c0c1eeb981/books/omega-unification/en/appendix-d-agreement-counts-and-height-reuse.md#L145) · [Loning, moment ranks, `main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/852ef8056b50d1555143c408ff324c182ddcb8a8/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py) · [Loning, collision replay, `main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/a018d63a8c7334866ec52ab3b826bb25a7b5d20d/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-weak-modulation-cost.py)

For sufficiency, a large $N\eta^{20}$ permits fitting the moments through degree ten after dividing each centered product of degree $d$ by $\eta^d$ and its known nonzero frame and setting factors. On the compact set of normalized amplitudes $a/\eta\in[1,2]$ and partition laws, the certified separation gives a positive gap between the observations of any two laws separated by at least the prescribed accuracy. Otherwise the second inequality gives enough reference bits to estimate $a$ to any prescribed fixed relative precision by subtracting $75/512$ and dividing by $s_F$. For a predetermined schedule of $d$ trials in one ordinary batch, conditional on its partition the mean of the product of the $d$ centered bits is the product of their conditional means. Each conditional mean has a factor $a$, so the population product moment has a factor $a^d$. Allocate a fixed fraction of ordinary batches to each required schedule. For each $d\le9$ the first inequality gives absolute error at most $\epsilon\eta^d$ on the sample mean of the centered products, for any fixed $\epsilon>0$ with a sufficiently large budget constant. Divide by the known nonzero frame and setting factors and by the estimated amplitude to power $d$. Since $a\ge\eta$ and $d\le9$, both the sampling error and the error from the relative amplitude estimate can be made uniformly small. A fixed left inverse of the rank-203 degree-nine matrix gives a vector within the chosen tolerance of the law. Projecting onto the probability simplex in total variation increases this error by at most a factor of two. Choose the sampling and calibration tolerances accordingly. This use of a reference assumes control over the block partition while preserving the amplitude of the ordinary experiment. [Loning, degree-ten inverse, `verify_separators()`](https://github.com/the-omega-institute/trureturing-experiments/blob/ca5b08db195c143cd47a53b99994737bf53a5908/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-inverse.py) · [Loning, rational witness data](https://github.com/the-omega-institute/trureturing-experiments/blob/ca5b08db195c143cd47a53b99994737bf53a5908/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-witnesses.json) · [Statistical argument](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359341190)

## How many trials identify a partition law on an unknown ray? {#ou-unknown-frame-partition-depth}

`MODEL` In the [six-clock experiment](appendix-d-agreement-counts-and-height-reuse.md#ou-six-clock-partition-three-rates), the band scale is $\eta$, with $0<2\eta\le1$. All trials share a fixed but unknown amplitude $a\in[\eta,2\eta]$. The same unknown one of the twelve native Hurwitz rays is reset before every trial. Each new ordinary batch independently draws one partition from a common law on the 203 partitions. It retains that partition for all its trials. On each trial every block independently redraws one of the first two positive zeta ordinates with equal probabilities, and the offsets are fresh. An ordinary record consists of the chosen setting labels and orthogonality bits. Different batches may use different schedules of the three labeled settings.

`CERT` Without reference bits, the population probabilities of records through ten trials determine the partition law. For frame $F$, amplitude $a$, and partition $P$, the success probability in setting $j$ is $p_j(F,a,P)=b+aC_{F,j}H_jx_{P,j}$, where $b=75/512$, $C_{F,j}$ is the signed frame coefficient, $H_j$ is the known nonzero carrier factor, and $x_{P,j}$ is the product of block cosines. To compare candidates $(F_1,a_1)$ and $(F_2,a_2)$, subtract $b$ from both probabilities and divide by $a_1H_j$ in each setting. The resulting partition node coordinates in setting $j$ are $C_{F_1,j}x_{P,j}$ and $rC_{F_2,j}x_{P,j}$, respectively, with $r=a_2/a_1\in[1/2,2]$. For each candidate, form the vectors of monomials through total degree ten at its 203 partition nodes. Their convex hull consists of the mixed moments attained by all partition laws. A separating polynomial gives a linear functional with disjoint ranges on the two hulls.

For 36 of the 66 pairs of distinct frames, the centered means in the third setting have opposite signs. The unit ray and the ray of $(1,1,1,1)$ have proportional triples of slopes. For that pair, and for two candidates on the same frame, a separate radial separator rules out unequal effective scales. Equal scales give equal laws by the full column rank of the degree-nine moment matrix. For the remaining 29 pairs, 482 closed intervals cover the entire amplitude-ratio range. On 181 intervals the projected node enclosures form alternating runs from the two clouds, with a strict gap between successive runs. One root in each gap gives a univariate separator of degree at most ten. The other 301 intervals use rational combinations of Chebyshev products. For these 301 witnesses, the replay uses 192-bit ball arithmetic to check that the polynomial is positive on the fixed cloud and that every Bernstein coefficient along each radial segment of the scaled cloud is strictly negative. It checks interval coverage with rational arithmetic. [Degree-ten replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c84428c8e586412f74e1ed9b4954a4dab367d164/experiments/ch39-omega-research/replay/native-axis-order/unknown-frame-partition-inverse.py) · [Interval certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/c84428c8e586412f74e1ed9b4954a4dab367d164/experiments/ch39-omega-research/replay/native-axis-order/unknown-frame-separators.json) · [Radial separation](https://github.com/the-omega-institute/trureturing-experiments/blob/ca5b08db195c143cd47a53b99994737bf53a5908/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-inverse.py) · [Degree-nine rank](https://github.com/the-omega-institute/trureturing-experiments/blob/852ef8056b50d1555143c408ff324c182ddcb8a8/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py)

`CERT` The nine-trial collision already occurs on one known frame, at amplitudes $\eta$ and $10051\eta/10000$. Thus ten trials per batch are necessary and sufficient for universal population identification from these schedules without a reference. Two parameters can give the same law and record distribution while assigning different values to both frame and amplitude. [Collision witness](https://github.com/the-omega-institute/trureturing-experiments/blob/a018d63a8c7334866ec52ab3b826bb25a7b5d20d/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-weak-modulation-cost.py) · [Proportional frames](https://github.com/the-omega-institute/trureturing-experiments/blob/a7788034b916e50fb3081d46daa7fb3775288007/experiments/ch39-omega-research/replay/native-axis-order/two-reference-frame-calibration.py)

`ARGUED` For fixed success probability $1/2<p<1$ and total variation accuracy $0<\delta\le0.49477761893237$, the minimax number of independent ordinary batches over admissible frames, amplitudes, and partition laws at depth ten without a reference is $\Theta(\eta^{-20})$ as $\eta\to0$. For the lower bound, the matched nine-trial laws have total variation distance greater than $2\delta$. Their ten-bit record probabilities differ by $O(\eta^{10})$. Every leaf probability has a positive limit at zero modulation, giving $O(\eta^{20})$ relative entropy per batch even when settings depend on previous bits. For the upper bound, divide each degree-$d$ centered moment by $\eta^d$. Its population value is continuous on the compact parameter space of frame, $a/\eta\in[1,2]$ and partition law. Among pairs of laws at distance at least $\delta$, the distance between normalized observations has a strictly positive minimum by the ten-trial result. Allocate a fixed fraction of batches to each required schedule. Average products of centered bits from $d$ distinct trials within a batch to estimate each moment within the tolerance for a minimum-distance fit. The budget constant depends on the instrument, accuracy and confidence. [Sampling argument](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360488230)

`CERT` Suppose independent reference trials put all six clocks in one block, giving the partition $P_*$, and use the **same frame and amplitude** as ordinary trials. With reference success probability $m_j=\mathbb E[Y_j]$ in setting $j$, the centered reference vector for settings $j,k$ is $(m_j-75/512,m_k-75/512)$. Dividing the centered mean in setting $j$ by the known nonzero all-shared node coordinate $x_{P_*,j}$ gives the ordinary effective scale $aC_{F,j}H_j$. For each pair of different labeled settings, the twelve frames' centered reference vectors lie on eleven positive rays. The one proportional pair has the same proportionality across all three settings. Each single setting admits a collision of reference means with different scales in another setting. The moment matrices through degrees eight and nine have ranks 165 and 203, respectively. [Reference replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a7788034b916e50fb3081d46daa7fb3775288007/experiments/ch39-omega-research/replay/native-axis-order/two-reference-frame-calibration.py) · [Moment ranks](https://github.com/the-omega-institute/trureturing-experiments/blob/852ef8056b50d1555143c408ff324c182ddcb8a8/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py)

`ARGUED` After dividing the centered reference vectors by $\eta$, distinct rays give disjoint compact segments. For the proportional pair, the ratio of the third scale to either observed scale is the same for both frames. The two reference means therefore determine all three effective scales. Concentration of the sample means from $O(\eta^{-2})$ independent reference bits split between the settings gives any fixed relative precision for all three scales at fixed confidence. With that calibration, moment estimates from nine-trial ordinary schedules and the degree-nine moment matrix's left inverse recover the partition law at fixed accuracy and confidence with $O(\eta^{-18})$ independent ordinary batches. The kernel of the degree-eight moment matrix gives two disjointly supported laws with the same moments through degree eight at a common scale, so eight ordinary trials are insufficient even with exact calibration.

### How does the time for which the frame is held affect the cost of identifying a prime mirror? {#ou-population-tetrahedral-hold-time}

Keep the relative orientations of independent six-bit reports within a group, retaining their orbit under the twelve common orientation-preserving tetrahedral rotations. At ordinate $u$ the sign at prime $p$ has mean $\cos(u\log p)$ for $p=(2,3,5;7,11,13)$ in arm order. Sample point ordinates with analytic multiplicity in the high window. On each shot choose one of the six positions uniformly, then choose with equal probability between sampling at an actual zero and scanning continuously along a geometrically measured spacing. Preserve the selected sign for the scan and reverse it for the point sample. Fill the other five positions with independent fair signs. This gives the exact finite-window probability $2^{-6}(1+b\cdot\theta_T)$, where $b$ is the reported sign vector. Normalize the scan by its actual total length. Classical RH [@thm-ou-ch03-imported-rh] locates the zeros. The fixed-frequency Landau formula and the scan error give $(\log T)\theta_{T,i}\to\log(p_i)/(12\sqrt{p_i})$. The competing mirror exchanges the first two coordinates on both arms. [Preparation law and affinity](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366408527)

The instrument can first compare the arms at the chosen position. When they agree, send the left sign to the left output. When they differ, send it to the right output. Apply the same preparation-dependent sign reversal and fill the other five positions with fair signs. The output means now give the sum and difference of the two arms' preparation contrasts, both scaled by $1/12$. Among six-bit readouts with an exact linear probability law for any two preparations and equivariance under the common tetrahedral rotations, this circuit reduces the worst Euclidean inverse gain from $12$ to the sharp value $6\sqrt2$. With a frame held throughout, the mirror orbit separation grows by $\sqrt2$. For four-shot blocks the leading high-window affinity deficit grows sixteenfold. [Positivity, two-arm implementation and sharp worst-direction gain](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366702515)

Suppose that $B$ shots share one unmarked tetrahedral frame and each group is remounted independently. All joint terms through order three agree exactly between the mirrors. The first detectable signal requires four shots. Put $a=(\log T)^2$. For $4\le B=o(a)$, reaching a fixed error rate takes a total of $\Theta(Ba^4/\binom B4)$ shots. Remounting every four shots gives a count of order $(\log T)^8$. Holding the frame for $B\asymp\log T$ shots reduces the count to order $(\log T)^5$. With a hold of $B\asymp a$, a total of $\Theta(a)$ shots is necessary and sufficient. [Binomial expansion and Gaussian limit for grouped reports](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366485711)

Return to the single-position circuit that keeps one uniformly chosen sign. Its two frame protocols can be compared at a finite pair of zeros. Sample the 6,709th and 6,710th zeros with equal probability for the point preparation. For the scan start at the first and use length $\ell=M/2$, where $M$ is the normalized angular discrepancy between the two routes. Interval integration of the phases covers the full range of admissible lengths. With a fresh frame every four shots and the actual length known, reaching $10\%$ equal-prior error requires at least $1.98\times10^{36}$ independent groups. With one frame held throughout, comparing the six sample means with the two candidate orbits requires at most $1.23\times10^{12}$ shots, even when only the length interval is known. [Actual zero pair, angular discrepancy and finite sample bounds](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366547480)

## Calibrating three-channel sharing from prime jumps {#ou-population-prime-jump-sharing}

<a id="jump-clock-prime-fractions-two-exposures"></a>

**If all three pure sampling preparations can be calibrated, how many exposure settings identify the mixture?** `MODEL` Write $P_3,P_2,P_1$ for the [three-channel](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) all-dark probabilities under full sharing, one shared pair, and independent draws. Hold the mixing fractions fixed across settings. With $F=P_3-P_1$ and $G=P_2-P_1$, the mixture satisfies $P-P_1=r_3F+r_2G$.

`ARGUED` Choose any positive exposure interval containing $\log(2)/3$ and $\log(2)/2$ in its interior. If every vector $(F(s),G(s))$ in it lay on a single line through the origin, some $(a,b)\ne(0,0)$ would satisfy $aF+bG=0$. At the first exposure only $F$ has a nonzero second-derivative jump, forcing $a=0$. The jump of $G$ at the second exposure then forces $b=0$. Thus there are settings $x,y$ with $\Delta=F(x)G(y)-F(y)G(x)\ne0$. Continuity allows both exposures to be rational. The two linear equations determine $r_3,r_2$ and the remainder $r_1$. One scalar mean cannot identify an unrestricted mixture: at an interior point of the probability triangle a sufficiently small displacement in either direction along the kernel leaves the mean fixed.

In a calibration experiment, let the estimated probabilities for all three pure preparations at both settings have absolute errors at most $\delta$. Form $\widetilde F,\widetilde G,\widetilde\Delta$ from those estimates and select settings with $|\widetilde\Delta|>0$. Suppose the mixture readings have absolute errors at most $\eta$. At the true fractions the residual in each mixture equation is bounded by $\eta+\delta$, since the calibration errors are weighted by nonnegative fractions summing to one. Solving the estimated system gives

$$
|\widehat r_3-r_3|\le(\eta+\delta)\frac{|\widetilde G(x)|+|\widetilde G(y)|}{|\widetilde\Delta|},\qquad
|\widehat r_2-r_2|\le(\eta+\delta)\frac{|\widetilde F(x)|+|\widetilde F(y)|}{|\widetilde\Delta|}.
$$

The sum bounds the error in the remaining fraction. The measured denominator and the precision of the calibration determine the precision required of the mixture readings.

<a id="jump-clock-labelled-prime-sharing"></a>

**Can one exposure curve identify which labelled pair of instruments shared an ordinate?** `MODEL` In the common active cell assign gains $g_1=1,g_2=2,g_3=4$ to the three detectors. Keep the uniform discrepancy and centered signed width-one law. The five sampling mechanisms have fractions $f_3$ for all sharing, $f_{ij}$ for a draw shared only by channels $i,j$, and $f_0$ for three independent draws, summing to one. Split the uniform observation origin into its cell index and an independent uniform position within the cell. Only initial cell zero makes all three cells active. There the common discrepancy is determined by the within-cell position and is uniform on $[0,a]$. The partition flag and the block draws are independent of the observation origin and exposure setting. Put $M=Y/Z$, $Z=Y(0)$ and $L=\log2$. Write $K$ for the triple dark probability conditional on three active cells. The record probability is still $P(\ell)=(12\ell)^{-1}\int_0^\ell K(s)\,ds$. [Three-port sharing experiment](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions)

`ARGUED` When only $i,j$ share, with $k$ the remaining channel,

$$
K_{ij}(s)=\frac{1-M(g_i s)-M(g_j s)+[M((g_i+g_j)s)+M(|g_i-g_j|s)]/2}{8}\,[1-M(g_k s)] .
$$

The fully shared term is $K_3=\mathbb E\prod_i[1-\cos(g_i\gamma s)]/8$. Expanding the cosines gives coefficient $-1/32$ for $M(7s)$. Every other frequency multiplier is at most six. At $\ell=L/7$ this is the only term reaching the first prime. Since $Y'$ jumps by $L/\sqrt2$ at $L$, the right-minus-left jump of $P''$ there equals $-49 f_3/(384\sqrt2\,Z)$.

Solve this reading for $f_3$ and subtract its full contribution to the curve. Next take $(d,ij,k)=(6,23,1),(5,13,2),(3,12,3)$ in order. Read the second-derivative jump of the residual curve at $\ell=L/d$, subtracting each newly determined contribution in full. The respective jumps are

$$
\frac{d^2}{192\sqrt2\,Z}\,[1-M(g_k L/d)]\,f_{ij}.
$$

At each step the selected pair is the only remaining one with sum frequency $g_i+g_j=d$. Prime-power echoes belonging to earlier terms were removed when those terms were subtracted. On the last step the independent channel argument $4L/3$ lies strictly between $\log2$ and $\log3$ and has no slope jump. The full-spectrum cosine losses in brackets are positive at these nonzero delays. This recovers the three labelled pair fractions and then $f_0$ by subtraction from one. The instrument must cover both sides of each prescribed exposure. Individual jumps may vanish. At $L/3$ the subtractions include the prime power $4$ at multiplier $6$ and the difference frequency $4-1=3$. Positivity of the singleton losses also follows from the jump locations. If $M(u)=1$, positive spectral weights give $\cos(\gamma u)=1$ at every ordinate, making $u$ a period. The nonzero slope jump at $L$ would recur at $L+u$, whereas none of the three selected values of $L+u$ is the log of a prime power.

<a id="jump-clock-prime-fractions-differences"></a>

**How accurately can finite click frequencies resolve the two jumps from the first prime?** `MODEL` Use the [three-channel sharing experiment](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) with calibrated probability and exposure axes. Under schedule $A$, $P$ is the full-spectrum probability that all three detectors register a dark-port click in the same record. It includes the $1/12$ probability that all three cells are active. At either $x=\log(2)/3$ or $x=\log(2)/2$, choose $h$ with $x-2h>0$ so that the only possible jump in $[x-2h,x+2h]$ is at its center. Supply a bound $|P'''|\le B$ on both open sides and an absolute probability error bound $\epsilon$ at each of the four settings.

`ARGUED` An estimate of $D=P''(x+)-P''(x-)$ and its error are

$$
\widehat D_h=\frac{\widehat P(x+2h)-2\widehat P(x+h)+2\widehat P(x-h)-\widehat P(x-2h)}{h^2},
\qquad |\widehat D_h-D|\le 2Bh+\frac{6\epsilon}{h^2}.
$$

The right second difference divided by $h^2$ averages $P''$ against a triangular probability density on $[x,x+2h]$ centered at $x+h$. The left difference has the reflected density. Subtraction cancels $P(x)$. Each average lies within $Bh$ of its one-sided limit, and the absolute measurement coefficients sum to $6/h^2$. For positive $B,\epsilon$, the bound is minimized at $h=(6\epsilon/B)^{1/3}$ when the window admits that spacing. Take $n$ independent records at each of the eight settings, scoring whether all three ports were dark. With $\epsilon=\sqrt{\log(16/\alpha)/(2n)}$, Hoeffding's inequality and a union bound give simultaneous coverage of both jumps with probability at least $1-\alpha$.

Write $E_3,E_2$ for the two jump error bounds, $k=\sqrt2\,Z$, and $m=1-M(\log(2)/2)>0$. Substitution in the sharing equations bounds the three fraction errors by $e_3=128kE_3/3$, $e_2=(48kE_2+3e_3)/m$, and $e_3+e_2$, respectively. Add any certified truncation or readout bias to the per-setting $\epsilon$. If $m,k$ are known only within calibration intervals, propagate those intervals with a strictly positive lower bound for $m$. A fixed finite zero catalogue gives a smooth probability curve and requires an error bound relative to the full spectrum. Using $0<h\le10^{-3}$ in both windows excludes every other possible prime-power jump, the nearest candidate being $\log(3)/3$. [Explicit formula and smooth background for the Poisson trace](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

A value of $B$ for $h\le10^{-3}$ follows from the same trace. All arguments $j\ell$ for $j=1,2,3$ lie in $[0.22,1.06]$. On the smooth parts of $[0.2,1.09]$, the bound $|Y|<0.047$ and the explicit formula give $|Y''|\le0.047+2\cosh(1.09/2)+(1-e^{-0.4})^{-1}<6$. Splitting at $\log 2$, every required point admits a one-sided step of length $0.1$ within its smooth piece. Taylor's formula gives $|Y'|\le2(0.047)/0.1+6(0.1)/2<1.25$. Set $U=1.25/Z$, $V=6/Z$. Differentiating the three conditional click probabilities and using $0\le\mathbb E q,\mathbb E q^2\le1$ for $q=(1-\cos(\gamma\ell))/2$ gives $|K'|\le3U/2$ and $|K''|\le3(V+U^2)/2$. Differentiating $12\ell P=\int_0^\ell K$ three times on each open half-window and using $|K-12P|\le1$ gives the bound

$$
B=\frac{3(V+U^2)}{24b}+\frac{3U}{8b^2}+\frac{1}{2b^3},\qquad b=0.22.
$$

<a id="jump-clock-prime-fractions-short-exposures"></a>

**Before the first prime echo, can one short exposure and its double distinguish the sharing mechanisms?** `MODEL` Use the three [pure-preparation all-dark probabilities](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) $P_3,P_2,P_1$ with independent ordinate draws across blocks, fixed start distribution, the same zero spectrum, and calibrated ports. Put $w(s)=s\log(1/s)$. The [local expansion of the full Poisson spectrum](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $1-M(js)\sim j w(s)/(2Z)$ for each fixed positive integer $j$.

`ARGUED` For a given actual phase delay $t$ in the three active cells, put $q=(1-\cos(\gamma t))/2$ and average over the drawn ordinate $\gamma$. With $w=w(t)$ the multiple-angle formulas give leading terms $w/(4Z),w/(8Z),3w/(32Z)$ for $\mathbb E q,\mathbb E q^2,\mathbb E q^3$, respectively. The three sharing mechanisms use $\mathbb E q^3$, $\mathbb E q^2\,\mathbb E q$, and $(\mathbb E q)^3$. Integrate each from $0$ to $s$ and divide by $12s$. Since $\int_0^s w(t)^j\,dt\sim s w(s)^j/(j+1)$, the three readings satisfy

$$
P_3(s)\sim A w(s),\quad P_2(s)\sim B w(s)^2,\quad P_1(s)\sim \frac{w(s)^3}{3072Z^3},
\qquad A=\frac1{256Z},\quad B=\frac1{1152Z^2}.
$$

Set $F=P_3-P_1$ and $G=P_2-P_1$. Form the matrix with rows at $s,2s$ and columns $F,G$. Since $w(2s)/w(s)\to2$, its determinant satisfies $\Delta(s,2s)\sim2ABw(s)^3=w(s)^3/(147456Z^3)>0$. Every sufficiently small rational $s>0$ and its double therefore identify all three fractions from population means. With exact pure-preparation templates and absolute error at most $\eta$ on each mixture reading, the absolute row sums of the inverse are asymptotic to $5/(2Aw(s))$ and $3/(2Bw(s)^2)$. Multiplication by $\eta$ bounds the worst errors in the full-sharing and pair-sharing fractions. Shortening the exposure raises the precision requirement faster for the pair-sharing fraction.

<a id="jump-clock-prime-fractions-rational-certificate"></a>

**Which two exposures give a certified numerical separation?** `CERT` In the [three-channel experiment](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) take $x=1/120$ and $y=1/30$, or instrument settings $t=2,8$ since $\ell=t/240$. The following full-spectrum enclosures concern population probabilities. With rows at $x,y$ and columns $F=P_3-P_1$, $G=P_2-P_1$, they give $2.10\times10^{-6}<\det(F,G)<3.45\times10^{-6}$.

| $\ell$ | $F(\ell)$ | $G(\ell)$ |
|---|---|---|
| $1/120$ | $(0.003155,0.003317)$ | $(0.0003625,0.0003857)$ |
| $1/30$ | $(0.007627,0.008126)$ | $(0.001661,0.001871)$ |

Put $h=1/10$, $D(v)=1-M(v)$. The [full-spectrum bounds](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion) give $Y(h)\in(-0.007181,-0.006647)$ and $Z<0.04614$. Summing $2/(1+(\widehat\gamma+3\times10^{-9})^2)$ over the first $10142$ tabulated positive ordinates gives $Z>0.04586$. On $0<v\le h$ the explicit formula gives $|Y''(v)-1/(2v)+7/4|<1/12$. Indeed, replacing $e^{v/2}v/\sinh v$ by $1+v/2$ costs at most $v^2 e^{h/2}(1/8+\cosh(h)/6)$. The other errors are bounded by $Z+2(\cosh(h/2)-1)$. Subtract $v\log(v)/2-7v^2/8$ from $Y$ and use the linear interpolation remainder at $0,h$. With $v\log(h/v)=0$ at zero, this encloses $D(v)$ by
$$
\frac vh+\frac1Z\left(-\frac vhY(h)+\frac v2\log(h/v)-\frac78v(h-v)\ \pm\frac{v(h-v)}{24}\right).
$$

For each exposure divide $[0,\ell]$ into $2048$ equal intervals. On each $[a,b]$, the monotonicity of $D$ on $[0,h]$ encloses $d_j=D(js)$ between the lower endpoint bound at $ja$ and the upper one at $jb$ for $j=1,2,3$. Set $k=(d_1/2)^3$. Sum the interval evaluations of $(15d_1-6d_2+d_3)/32-k$ and $(4d_1-d_2)d_1/16-k$, dividing each sum by $12\cdot2048$. These rectangles include the integration error. Rounding logarithms outwards to 35 significant digits suffices with rational endpoint arithmetic. With exact templates, absolute error $\eta$ in each mixture probability gives errors below $1080\eta$ and $5500\eta$ in the full-sharing and pair-sharing fractions for $\eta>0$. Finite-sample uncertainty enters through $\eta$. [Zero table and stated precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Gates and horizontal lifts in a four-tick reunion

<a id="mirror-arc-native-gate-right-turn-clock-reunion"></a>

**Can native bilateral gates make one and two right-angle turns reunite with equal clocks after four ticks?** `MODEL` Use the [§38.18 gates](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) whose two sides use the same trigram rotor $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. Their action is $q\mapsto u_\sigma q\bar u_\sigma$. Start at $q_0=-k$ on the sphere of unit imaginary quaternions. Take $A=(1+i+j+k)/2$ and $B=(1-i+j+k)/2$. Run the four-tick words $AABB$ and $ABBA$ in a moving frame. If $P$ is the accumulated frame and $G=A$ or $B$ is next, update the frame by $P\gets PG$. The laboratory rotor is $PGP^{-1}$ evaluated before the update and acts on the current state by the usual left conjugation.

`ARGUED` Every laboratory rotor is again a native trigram, with the same sign triple on both sides. Multiplication gives the following gates and states.

| Moving-frame word | Laboratory trigrams in time order | Spherical states including departure |
| --- | --- | --- |
| $AABB$ | $(+++),(+++),(++-),(++-)$ | $-k,-i,-j,-i,k$ |
| $ABBA$ | $(+++),(+-+),(+-+),(+--)$ | $-k,-i,-k,j,k$ |

To test the arcs between ticks, assign duration $D$ to each tick and interpolate each trigram at constant generator rate along its principal one-parameter subgroup of unit quaternions. The generators are $i+j+k$ and $-i+j+k$ multiplied by $\pi/(3\sqrt3 D)$. At $q_0$ their commutators give tangent vectors proportional by the same factor to $-2i+2j$ and $-2i-2j$. They are perpendicular and have equal length. At each junction the current $P$ conjugates both initial tangents, so changing letters makes an exact right-angle turn and repeating a letter gives smooth continuation. Both routes have spherical speed $v=2\sqrt2\pi/(3\sqrt3 D)$. With spacetime metric $-dt^2+d\ell^2$ and $D$ chosen so that $v<1$, both clocks accumulate $4D\sqrt{1-v^2}$.

The final frames are $A^2B^2=-j$ and $AB^2A=-i$. Both send $-k$ to $k$. Carry an oriented tangent marker $i$ by the differential of each gate and it arrives as $-i$ on the first route and $i$ on the second. This supplies explicit endpoint, clock and frame readings. The interpolation and metric are additional choices in the experiment, and the four gate addresses on each route are prescribed.

<a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a>

**What round Hopf-transport difference remains when the two four-tick native routes reunite?** `MODEL` In the [one-turn and two-turn native-gate experiment](#mirror-arc-native-gate-right-turn-clock-reunion), the spherical state moves from $q_0=-k$ to $k$. Use the Hopf projection $\pi(P)=Pq_0P^{-1}$ with right fibre group $\exp(q_0 u)$ over the round sphere. Orient the fibre by increasing $u$ and use the round connection $\mathcal A=\langle\operatorname{Im}(P^{-1}dP),q_0\rangle$. Both lifts begin at $P(0)=1$. The comparison concerns horizontal lifts of the spherical state routes in this principal bundle.

`ARGUED` Each tick has duration $D$. The two moving-frame generators are $(i+j+k)\pi/(3\sqrt3D)$ and $(-i+j+k)\pi/(3\sqrt3D)$. Their components along $q_0$ both equal $-\pi/(3\sqrt3D)$, so both four-tick connection integrals equal $-4\pi/(3\sqrt3)$. Right multiplication of $P(t)$ by $\exp(-q_0\int_0^t\mathcal A)$ gives the horizontal lift $\widehat P(t)$ with the same starting point. The original lifts end at $P_1=-j$ and $P_2=-i$. The common horizontal correction belongs to the same abelian fibre group, and $P_2^{-1}P_1=-k=q_0$, giving

$$
\widehat P_2(4D)^{-1}\widehat P_1(4D)=q_0=\exp(q_0\pi/2).
$$

With this orientation the first horizontal endpoint is a quarter-turn ahead of the second. Subtraction of the two raw connection integrals alone would omit the fibre displacement between the final frames.

One can also carry tangent arrows on the unit sphere. If $\widehat P^{-1}\dot{\widehat P}$ is perpendicular to $q_0$, the spatial angular velocity $2\widehat P(\widehat P^{-1}\dot{\widehat P})\widehat P^{-1}$ is perpendicular to the current point $q$. Its cross product with a carried tangent arrow is normal to the sphere, so the arrow has zero spherical covariant derivative. The horizontal lift therefore gives round-sphere parallel transport. Conjugation by the fibre element $\exp(q_0\pi/2)$ rotates every initial tangent through $\pi$. The same oriented arrow transported on the two routes points in opposite directions at reunion. This gives exact clock, spherical direction and phase-referenced fibre readings on one pair of routes.

## Conditions, execution and suffixes of four-tick reunions {#four-turn-gates}

<a id="four-turn-gates-all-diagonal-trigram-right-turn-reunions"></a>

**Which trigrams allow four-tick right-angle reunion anywhere on the continuous sphere of starting states?** `MODEL` In the [experiment with the same trigram on both sides](#mirror-arc-native-gate-right-turn-clock-reunion), choose an ordered pair $A=u_\sigma,B=u_\tau$ from the eight trigrams. Compare $AABB$ with $ABBA$ in the moving frame. Allow any unit imaginary quaternion $q$ as the initial state, and let $h$ count the sign positions where the trigrams differ. The routes reach the same spherical endpoint with genuine right-angle changes of direction at nonzero speed exactly when $h=1$ and $q$ is one of the two starting states identified below.

`ARGUED` Put $P=A^2B^2$ and $Q=AB^2A$. The endpoints coincide precisely when the relative rotor $C=Q^{-1}P$ commutes with $q$. For $h=0$ or $3$ the two generator axes coincide or are opposite, giving collinear nonzero tangents at every regular start. For $h=1$ and $2$ the 24 proper rotations of the cube reduce the ordered pairs to the respective representatives below. Each class has $8\cdot3=24$ pairs. A proper rotation fixing two nonparallel vectors is the identity, so each class forms a single orbit. In the table $A$ has signs $(+++)$ throughout, and the tangents omit a common positive speed factor.

| $h$ | Signs of $B$ | $C$ | Two tangents at $q=C$ | Endpoint |
| --- | --- | --- | --- | --- |
| $1$ | $(-++)$ | $-k$ | $-i+j,\ -i-j$ | $k$ |
| $2$ | $(--+)$ | $-k$ | $-i+j,\ i-j$ | $i$ |

Direct multiplication gives $P=-j,Q=-i$ in the first row and $P=(1+i-j-k)/2,Q=(1-i-j+k)/2$ in the second. In both classes $C$ is a unit imaginary rotor. The commutator of imaginary quaternions is twice their cross product, so the only reunion points of departure on the continuous sphere are $q=\pm C$. Negating the starting state negates both tangents and the endpoint, preserving the turn angles. Thus exactly 24 ordered trigram pairs each have two right-angle reunion starts, giving 48 preparations including the initial state. All reach their antipodes. The other nonparallel trigram pairs reverse direction at their reunion starts. The count applies to these two words and to addresses using equal left and right trigrams.

- <a id="mirror-arc-same-clock-one-two-turn-spin-readout"></a> [Under which spin observations do two right-angle routes with equal clocks remain equivalent?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-same-clock-one-two-turn-spin-readout)

<a id="four-turn-gates-all-bilateral-native-right-turn-reunions"></a>

**Which of the 64 bilateral addresses can form a right-angle reunion on $S^3$ when the two trigrams may differ?** `MODEL` Use the [four-tick moving-frame words $AABB,ABBA$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-diagonal-trigram-right-turn-reunions). Let $A=(a_L,a_R)$ act by $q\mapsto a_L q a_R^{-1}$ and similarly for $B=(b_L,b_R)$. Each factor is one of the eight §38.18 trigrams. Use the same principal one-parameter interpolation with tick duration $D$. Let $h_L,h_R$ count the signs flipped from $A$ to $B$ on each side. Allow any unit quaternion $q$ and require nonzero perpendicular tangents when letters change.

`ARGUED` On each side compute $P=a^2b^2$, $Q=ab^2a$ and $C=Q^{-1}P$. The routes reunite at the image of $q$ exactly when $C_L q=q C_R$. If exactly one flip count belongs to $\{1,2\}$, one relative factor is a unit imaginary quaternion and the other is $1$, so there is no reunion start. If both counts belong to $\{1,2\}$, independent proper cube rotations on the left and right reduce the factors to the preceding representatives. Now $C_L=C_R=-k$ and the reunion starts form the great circle $q=\exp(kt)$.

In these coordinates the unscaled generators of $A$ on both sides are $(1,1,1)$. Both generators of $B$ keep their third component $1$. Their planar components rotate $(1,1)$ by $\delta_L,\delta_R$, with $\delta=\pi/2$ for $h=1$ and $\delta=\pi$ for $h=2$. Put $x=e^{2it}$. Translate the tangents at $q$ to the identity on the right. Their third components cancel, and up to one common nonzero factor the planar complex vectors are $1-x$ and $e^{i\delta_L}-xe^{i\delta_R}$. Writing the exponential differences in terms of sines shows that whenever both are nonzero their direction difference modulo $\pi$ is $(\delta_L+\delta_R)/2$. Thus only $(h_L,h_R)=(1,1)$ gives right angles. The second tangent equals $i$ times the first, so their speeds agree. Every start on the great circle other than the stationary points $q=\pm1$ qualifies. This accounts for $24^2=576$ ordered gate pairs.

Finally, if both counts belong to $\{0,3\}$, the two words induce the same terminal map on all of $S^3$. Write $\ell,r$ for the left and right sign vectors of $A$ and put $R_qr=qrq^{-1}$. Equal flip counts give collinear tangents. If one count is zero and the other three, the two tangents up to scale and an overall sign are $\ell-R_qr$ and $\ell+R_qr$. They are perpendicular because $\ell,r$ have equal length. Every start with $R_qr\ne\pm\ell$ gives genuine turns, and the axial speeds agree exactly when $\ell\cdot R_qr=0$. This accounts for $2\cdot8^2=128$ ordered gate pairs.

Exactly $704$ of the $64^2$ ordered pairs thus admit at least one nondegenerate right-angle reunion start. Each individual leg has constant speed along its generator flow, and each word spends two ticks on each axis. Choosing $D$ long enough for subluminal speeds gives equal proper times in the product metric $-dt^2+d\ell^2$, including the case of unequal axial speeds.

`CERT` From the repository root, run `python3 books/omega-unification/replay/native-four-tick-reunion.py` with the Python standard library to check the spherical nodes, frames and FRACTRAN integers along both routes. The program computes both relative factors for all 4096 ordered gate pairs and counts 96 whole-space and 72 equal-speed great-circle reunions at each of the 24 signed Hurwitz starts. For the fixed start $q=(3+4k)/5$, it computes the eighth chord moment directly from the two endpoints and checks it against the relative factors. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/0910e4e72557c38e6b7469f8909c2ec78a470a20/books/omega-unification/replay/native-four-tick-reunion.py)

### Reunions, preparation weights and prime frequencies

The classification identifies which gate pairs can reunite. To count how often they do, we now specify how addresses and starting states are prepared.

<a id="measurement-arc-four-tick-reunion-resolution-law"></a>

**How many reunions does an instrument report when two endpoints within distance $\epsilon$ count as equal?** `MODEL` Draw the ordered addresses $A,B$ independently and uniformly in the [four-tick bilateral-gate experiment](#four-turn-gates-all-bilateral-native-right-turn-reunions), and measure only the Euclidean chord $D$ between the two endpoints on the unit $S^3$. For each pair the two words begin at the same $q$. Draw a Haar start independently of $(A,B)$ in the continuous preparation and take any one fixed Hurwitz unit for the native preparation. This reading includes every word, including collinear turns and locally stationary legs. With the same relative factors $C_L,C_R$, invariance of quaternion norm under unit multiplication gives

$$
D=|C_L q-qC_R|=|C_L-qC_Rq^{-1}| .
$$

`ARGUED` Of the $64^2$ ordered pairs, 256 have both relative factors equal to $1$ and give $D=0$. Another 1536 have one factor $1$ and one unit imaginary factor, giving $D=\sqrt2$. In the remaining 2304 pairs both factors are signed coordinate axes. With a Haar start $q$, the direction $qC_Rq^{-1}$ is uniform on the unit sphere and its dot product $u$ with a fixed $C_L$ is uniform on $[-1,1]$. Thus $D^2=2-2u$ is uniform on $[0,4]$ in this class. The full cumulative distribution for $0\le\epsilon\le2$ is

$$
\mathbb P(D\le\epsilon)=\frac1{16}+\frac9{64}\epsilon^2+\frac38\,\mathbf1_{\{\epsilon\ge\sqrt2\}}.
$$

For any given Hurwitz unit $q$, in the third class $C_L$ and $qC_Rq^{-1}$ are independent uniform signed coordinate axes. Their probabilities of agreeing, being perpendicular and being opposite are $1/6,\,2/3,\,1/6$. Combining all three classes gives $D=0,\sqrt2,2$ with probabilities $5/32,\,3/4,\,3/32$.

Both preparations give $\mathbb E D^2,\mathbb E D^4,\mathbb E D^6$ equal to $15/8,\,9/2,\,12$. The first differing integer moment of the squared chord is the fourth, namely $\mathbb E D^8$. It is $174/5$ for a Haar start and $36$ for a native start. The continuous component has squared-chord moment $4^j/(j+1)$ at order $j$, which gives the values by direct substitution. Calibration with the lower moments gives identical readings. The exact reunion frequency or a threshold scan distinguishes the two preparations.

<a id="measurement-arc-native-reunion-preparation-measure"></a>

**How does the frequency of four-tick right-angle reunion change with the preparation of the starting state?** `MODEL` In the [classification for all bilateral gates](#four-turn-gates-all-bilateral-native-right-turn-reunions), draw the two ordered addresses independently and uniformly from the 64 addresses. Success requires a common endpoint and nonzero perpendicular tangents at each change of direction. Prepare the start independently of the addresses, either by normalized Haar measure on $S^3$ or at any one of the 24 signed Hurwitz units.

`ARGUED` With a Haar start, the 576 pairs requiring a particular reunion great circle each succeed with probability zero. The 128 pairs with the same terminal map on the whole space and opposite flip parity exclude only $R_qr=\pm\ell$, two fibres of measure zero. Thus the success probability is $128/4096=1/32$. Equal instantaneous speeds on the two axes additionally require $\ell\cdot R_qr=0$, the inverse image of an equator under the Hopf projection, again of three-dimensional Haar measure zero. In the product metric, choose the tick duration so both axial speeds are subluminal. Each word spends two ticks at each speed, so the total proper times agree.

For any Hurwitz start $q$, conjugation $r\mapsto qrq^{-1}$ permutes the eight trigrams. Relabeling all right factors this way reduces the count to $q=1$. Of the 128 whole-space pairs, two of the eight right sign vectors are parallel or antiparallel to each fixed left vector. This leaves 96 nondegenerate pairs. Unnormalized body-diagonal dot products take only the values $\pm1,\pm3$, so all 96 have unequal axial speeds. In the class with one flip on each side, the relative rotor $C$ of the 24 ordered pairs on each side takes each of the six signed coordinate axes four times, by transitivity of the proper cube rotations. Requiring $C_L=C_R$ leaves $6\cdot4^2=96$ pairs. A stationary start requires equal left and right axes for $A$. Equality of the axial speeds then forces equal left and right axes for $B$ as well. Thus the stationary cases are exactly the 24 identical left and right pairs. The remaining 72 reunite at equal speed.

Every native start consequently has exactly 168 successful ordered gate pairs, a frequency of $21/512$, including $72/4096=9/512$ with equal speeds on every leg. Doubled integer quaternions give a direct check on all 24 starts. For each gate pair, test $C_Lq=qC_R$ and then accept the pair if both tangent norms are nonzero and their dot product vanishes. Among accepted pairs, compare the squared norms to count the equal-speed subset. The gate set and decision rule are the same for both preparations. The frequencies differ because their starting-state measures assign different mass to the exact reunion set.

<a id="measurement-arc-native-eighth-chord-prime-frequency"></a>

**When every pair in a row starts from the same chosen spinor, which even moment of the four-tick chord first records that choice?** `MODEL` In the [endpoint-chord experiment](#measurement-arc-four-tick-reunion-resolution-law), fix a unit spinor $q$ and run all 4096 ordered gate pairs. Let $R$ be the rotation matrix of $w\mapsto qwq^{-1}$ in the $i,j,k$ frame, let $D$ be the chord between the two word endpoints and take $\mathbb E$ over the gate pairs alone.

`ARGUED` In the class where both relative factors are imaginary units, of weight $9/16$, the dot product $u$ takes the values $\pm R_{ij}$ with equal weights on the coordinate pairs and signs. Consequently $\mathbb E[u^2\mid\text{this class}]=1/3$, because the three columns of $R$ each have unit length, and all odd moments vanish. Together with the two constant-chord classes this gives, for every $q$,

$$
\begin{aligned}
(\mathbb E D^2,\mathbb E D^4,\mathbb E D^6)&=(15/8,9/2,12),\\
\mathbb E D^8&=33+\sum_{i,j=1}^3 R_{ij}^4 .
\end{aligned}
$$

For example $q=(3+4k)/5$ gives $\mathbb E D^8=13949604/390625$, also obtained by direct summation over the integer-coded gates. For an axial preparation $q=\exp(k\theta/2)$ the formula becomes $2\mathbb E D^8-71=\cos(4\theta)$. Each reading uses endpoint chords alone. Setting a continuously varying starting angle across rows requires external calibration.

For a fixed integer $m\ge2$ prescribe $\theta=\gamma\log m$ on row $\gamma$, counting $0<\gamma\le X$ with analytic multiplicity. The [book's frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^4$ yield

$$
\frac1X\sum_{0<\gamma\le X}(2\mathbb E_\gamma D^8-71)
=-\frac{\Lambda(m)}{2\pi m^2}+O_m\!\left(\frac{\log^2 X}{X}\right).
$$

`CERT` The [128-bit ball-arithmetic replay](https://github.com/the-omega-institute/trureturing-books/blob/fe7b0e3656d47d1b1798b0ed4b5d9af84d58e17b/books/omega-unification/replay/native-eighth-chord-window.py) uses Python 3 and python-flint 0.8. Using the 128 positive ordinates below height 284 in 128-bit ball arithmetic gives the height-normalized sums $-0.01192,-0.02951,-0.06245$ for $m=2,4,6$ respectively, rounded to five decimals. In the same four-tick experiment the second, fourth and sixth moments are constant for every choice of angle. The eighth moment carries the arithmetic readout.

<a id="measurement-arc-two-labelled-native-chords-determine-zero-phase"></a>

**Can two labeled gate-pair chords recover the direction of a zero phase lost in the unlabeled statistics?** `MODEL` In the [four-tick experiment with axial start $q=\exp(k\theta/2)$](#measurement-arc-native-eighth-chord-prime-frequency), compare $AABB$ and $ABBA$ in each setting. Use signs $(+++)$ on both sides of $A$. In the first setting take both sides of $B$ to be $(+-+)$. In the second use $(++-)$ on the left and $(+-+)$ on the right. Measure the two endpoint chords $D_1,D_2$ and keep the setting labels.

`ARGUED` For one side with $a=(+++)$ and $b=(+-+)$, the relative rotor $(ab^2a)^{-1}a^2b^2$ is $-i$. Changing $b$ to $(++-)$ gives $-j$. Thus the first setting compares $-i,-i$ on its two sides, and the second compares $-j,-i$. Rotation about $k$ sends $i$ to $i\cos\theta+j\sin\theta$, giving

$$
(D_1^2,D_2^2)=(2-2\cos\theta,\,2-2\sin\theta).
$$

The two readings determine $\theta\bmod 2\pi$. For any two input angles the Euclidean separation of the reading vectors is exactly $4|\sin((\theta-\phi)/2)|$. A single fixed continuous real reading cannot identify every angle on the circle, since there is no continuous injection of a circle into the real line. When $\theta=\gamma\log m$, using the conjugate ordinate $-\gamma$ preserves the first component and reflects the second about $2$. The second resolves the orientation whenever $\sin\theta\ne0$.

If the experiment still uses all 4096 pairs but discards their labels, the active branch records only the equally weighted signed entries $\pm R_{ij}$. It retains the unordered magnitudes $|\cos\theta|,|\sin\theta|$ together with fixed entries. Two axial angles have identical full unlabeled chord distributions precisely when $\phi=\pm\theta+n\pi/2$ modulo $2\pi$. Necessity follows by recovering $\cos4\theta$ from the eighth moment. Conversely, sign changes and the interchange of the two magnitudes leave the distribution invariant. This characterizes observational equivalence for the same native experiment with and without the address labels.

<a id="measurement-arc-rational-seeds-preserve-prime-frequency"></a>

**Does the four-tick prime-power limit survive if every prepared spinor must have rational coordinates?** `MODEL` Fix an integer $m\ge2$ in the [eighth chord-moment experiment](#measurement-arc-native-eighth-chord-prime-frequency). On each row reduce $\gamma\log m$ to a principal angle $\theta\in[-\pi,\pi]$ and put $t=\tan(\theta/4)$. For integer precision $Q\ge1$ take a nearest integer $b$ to $Qt$, with either choice at a tie. Use the rational start

$$
q_{Q,b}=\frac{Q^2-b^2+2Qb\,k}{Q^2+b^2}.
$$

Its norm is exactly one, with a common denominator at most $2Q^2$. Every gate factor has rational coordinates, so all four tick endpoints and their squared chords are rational as well.

`ARGUED` The prepared angle is $\widehat\theta=4\arctan(b/Q)$. Since the absolute derivative of $\arctan$ is at most one, $|\widehat\theta-\theta|\le2/Q$. The recorded $2\mathbb E D^8-71=\cos(4\widehat\theta)$ is within $8/Q$ of the target cosine on every row. If $N(X)$ counts the positive zero ordinates through height $X$ with multiplicity, the additional absolute error in the height-normalized sum is at most $8N(X)/(XQ)$ beyond the explicit-formula error. Take $Q=\lceil(\log X)^2\rceil$. Since $N(X)=O(X\log X)$ the fixed-frequency limit is again $-\Lambda(m)/(2\pi m^2)$. The [classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) identifies the zero terms, while the rational gate coordinates permit exact execution on each row.

`CERT` The [128-bit ball-arithmetic replay](https://github.com/the-omega-institute/trureturing-books/blob/fe7b0e3656d47d1b1798b0ed4b5d9af84d58e17b/books/omega-unification/replay/native-eighth-chord-window.py) uses Python 3 and python-flint 0.8. For $X=284,\ Q=32$, determine the unique rounding integer $b$ for each of the first 128 positive ordinates with 128-bit ball arithmetic, then evaluate $\cos(4\widehat\theta)$ with rational Chebyshev identities. The height-normalized sums for $m=2,4,6$ are respectively $-0.01122,-0.03115,-0.06458$, rounded to five decimal places. On these rows the absolute changes from the continuous preparations are below $0.00070,0.00165,0.00213$ respectively.

For routes that reunite, the [local speed gap at rational starts](#mirror-arc-rational-equal-speed-approach) and the [axial denominator bound](#mirror-arc-axial-rational-height-sharp-law) give the resolution attainable at a specified preparation height.

### Replaying four-tick reunions with an integer program

<a id="four-turn-gates-native-four-tick-fractran-address-trace"></a>

**Can one integer FRACTRAN program actually emit both four-tick reunion routes?** `MODEL` For the [native four-tick routes](#mirror-arc-native-gate-right-turn-clock-reunion), encode equal left and right trigrams with the six §38.18 primes $2,3,5,7,11,13$. A positive sign sets the corresponding bit, and the product of all six primes is $M=30030$. The four laboratory trigrams $(+++),(++-),(+-+),(+--)$ have bilateral addresses $30030,462,910,14$ respectively. Run an ordinary ordered FRACTRAN program using the first fraction from the left whose product with the current integer is integral. At each successful transition, decode $\gcd(n,M)$ from the pre-transition integer $n$ and apply the corresponding bilateral gate to the spherical register.

$$
\left(\frac{19}{17},\ \frac{23}{1235},\ \frac{29}{23},\ \frac{47}{13398},\
\frac{37}{1023},\ \frac{41}{37},\ \frac{43}{2665},\ \frac{47}{602}\right).
$$

`ARGUED` Multiplication gives the two integer traces.

| Route tag | Integer trace including the halted value | Four emitted addresses |
| --- | --- | --- |
| $17$ | $510510,\ 570570,\ 10626,\ 13398,\ 47$ | $30030,\ 30030,\ 462,\ 462$ |
| $31$ | $930930,\ 33670,\ 37310,\ 602,\ 47$ | $30030,\ 910,\ 910,\ 14$ |

For uniqueness, write each active integer as $p_j a_j$, where $a_j\mid M$ is its address. The stage primes are $(17,19,23,29)$ and $(31,37,41,43)$ respectively, all distinct and coprime to $M$. Before reduction each fraction is the next integer divided by the current integer, with final numerator 47. After reduction the stage prime still divides its outgoing denominator and divides no other denominator. Exactly one fraction is enabled at each active state, and none is enabled at 47. Both runs therefore start from spherical state $-k$ with the same first address and reach spherical state $k$ and integer 47 after four ticks. The different initial integers store the route tag. The arc interpolation supplies the within-tick proper times and frame transport.

- <a id="mirror-arc-analytic-history-quarter-dwell-threshold"></a> [Do minimum-dwell blind intervals still destroy exact identification if the history has finite Fourier bandwidth?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-analytic-history-quarter-dwell-threshold)

- <a id="mirror-arc-phase-grid-sharp-minimax-error"></a> [What is the exact worst-case error for each bin average relative to a reference?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-phase-grid-sharp-minimax-error)

<a id="four-turn-gates-native-suffix-traces-compose"></a>

**How can two routes with the same endpoint and clock but different final frames be compared after attaching the same gate?** `MODEL` Use the final operators $P=T(-j,-j)$ and $Q=T(-i,-i)$ of the [four-tick reunion](#mirror-arc-native-gate-right-turn-clock-reunion), where $T(l,r)x=lx\bar r$. At the single prepared start $-k$, both routes end at $k$. Appending the same laboratory gate $S$ preserves that endpoint equality. A calibrated operator reading uses four preparations. Feed in $1,i,j,k$, measure each output's signed component along the corresponding input axis and sum the four results. This gives the four-dimensional real trace of $SP$ or $SQ$.

`ARGUED` Quaternion multiplication gives $\operatorname{tr} T(l,r)=4\operatorname{Re}(l)\operatorname{Re}(r)$. Both original traces vanish. After $S=T(u_\sigma,u_\tau)$ the two traces are $\sigma_j\tau_j$ and $\sigma_i\tau_i$, with subscripts indicating the corresponding imaginary-coordinate signs. Among the 64 suffix gates, 32 give equal readings and 16 each give trace differences $+2$ and $-2$. For example, left signs $(+++)$ and right signs $(-++)$ give traces $+1,-1$ respectively. The original equality of conjugacy-class readings can thus be distinguished in a continuation experiment.

For any real linear transport $M$ in four dimensions, 16 such suffixes suffice to reconstruct the entire operator. On each side take the four trigrams $(+++),(+--),(-+-),(--+)$. Their unit quaternions form an orthonormal basis of $\mathbb R^4$. Let $\mathcal S$ comprise the 16 bilateral combinations. The trace formula gives $\operatorname{tr}(S^T S')=4\delta_{SS'}$. Hence

$$
\begin{aligned}
M&=\tfrac14\sum_{S\in\mathcal S}\operatorname{tr}(SM)S^T,\\
\sum_{S\in\mathcal S}\big|\operatorname{tr}(S(M-N))\big|^2&=4\|M-N\|_F^2 .
\end{aligned}
$$

These readings give a finite calibrated test of interchangeability under all later gates. If the model class includes every four-dimensional real linear operator, it has dimension 16, and fewer than 16 fixed scalar trace readings cannot identify every operator. The exact norm identity gives the error gain of this linear readout in the specified norms.

<a id="four-turn-gates-native-reunion-sign-tag-visibility"></a>

**Why can two coherent native arcs show no fringe after their detection records are pooled?** `MODEL` In the [four-tick Hopf reunion](#mirror-arc-four-native-ticks-horizontal-hopf-phase), put $C=P_2^{-1}P_1=-k$. Each preparation fixes a spherical starting point $q_0=\sigma C$ with $\sigma=\pm1$. Within a preparation recombine the two routes coherently at equal amplitude and scan a calibrated phase $u$ at one output port. Orient each fibre by $\exp(q_0 v)$ and calibrate the scan origin and sign between preparations. The routes receive the same dynamical phase. Different starting points are used in separate runs, with detection probabilities pooled after readout.

`ARGUED` Both words take two $A$ ticks and two $B$ ticks. Their raw-lift connection integrals thus agree for either start. Since $C=\exp(q_0\sigma\pi/2)$, the relative horizontal phase in preparation $\sigma$ is $\sigma\pi/2$. Equal-amplitude recombination gives

$$
p_+(u\mid\sigma)=\frac{1+\cos(u+\sigma\pi/2)}{2}
=\frac{1-\sigma\sin u}{2}.
$$

With equally frequent starts at each value of $u$, pooling the two records gives probability $1/2$ at every $u$. Record a tag $b=\pm1$ before launch by flipping the true sign with independent symmetric probability $e$. Conditional on the true sign this tag error is independent of the output port, route and phase setting. Then $\mathbb E[\sigma\mid b]=(1-2e)b$. The sorted fringe is $p_+(u\mid b)=[1-(1-2e)b\sin u]/2$ with visibility $|1-2e|$. At $u=\pi/2$ the interferometer sends the two preparations to opposite ports, and a perfect tag records their respective starting signs. A fully dephased two-route mixture within each preparation gives $1/2$ at every setting in both tag classes. The tag records the polarity of the common starting point and can be read without identifying the one-turn or two-turn arm.

<a id="four-turn-gates-four-tick-single-shot-prime-tag"></a>

**Can one random detection per zero ordinate retain the prime-power limit of a four-tick interferometer?** `MODEL` Use the [starting-polarity tag of the four-tick reunion](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-reunion-sign-tag-visibility). Make one independent preparation for each positive zero ordinate $\gamma$, counting analytic multiplicity. Choose the true starting sign $\sigma=\pm1$ with equal probability and record a possibly erroneous tag $b$. It flips symmetrically with fixed probability $e$ and is independent of the output port conditional on $\sigma$. For a fixed integer $m\ge2$, set the scan phase to $u_\gamma=\pi/2+2\gamma\log m$. Assign $Y=-1$ at the $+$ port and $Y=1$ at the other port. Each shot records the single sign $bY$.

`ARGUED` From $p_+(u\mid\sigma)=(1-\sigma\sin u)/2$ and $\mathbb E[b\mid\sigma]=(1-2e)\sigma$ we obtain $\mathbb E[bY]=(1-2e)\cos(2\gamma\log m)$. For integer heights $X$ write $L_X=X^{-1}\sum_{0<\gamma\le X}b_\gamma Y_\gamma$. The [book's frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^2$ give

$$
\lim_{X\to\infty}\mathbb E L_X=-(1-2e)\frac{\Lambda(m)}{2\pi m}.
$$

If $N(X)$ is the number of rows, independence and the range $\{-1,1\}$ give the Hoeffding bound

$$
\mathbb P\{|L_X-\mathbb E L_X|\ge\delta\}
\le 2\exp\!\left(-\frac{\delta^2 X^2}{2N(X)}\right).
$$

For sufficiently large $X$ there are $N(X)>0$ rows, with $N(X)=O(X\log X)$. For any fixed $\delta>0$ the bound is summable over positive integer heights. Taking $\delta=1/j$ and applying the Borel–Cantelli lemma gives almost-sure convergence of the actual one-shot statistic $L_X$ to the same limit. At $e=1/2$ the limit vanishes for every $m$. The zeros set the reference phase, the four native ticks supply the tag-oriented quarter-turn, and the probabilistic conclusion uses independent preparations across rows.

- <a id="mirror-arc-all-bilateral-native-right-turn-reunions"></a> [Which of the 64 bilateral addresses can form a right-angle reunion on $S^3$ when the two trigrams may differ?](appendix-g-native-population-clock-calibration.md#four-turn-gates-all-bilateral-native-right-turn-reunions)

- <a id="mirror-arc-native-suffix-traces-compose"></a> [How can two routes with the same endpoint and clock but different final frames be compared after attaching the same gate?](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-suffix-traces-compose)

## Clock precision, denominators and vector moments

<a id="mirror-arc-rational-equal-speed-approach"></a>

**When two routes already have identical clocks, can rational starts also equalize the speeds on their two axes?** `MODEL` Use the [four-tick bilateral experiment](#four-turn-gates-all-bilateral-native-right-turn-reunions) with all signs reversed only on the right. Take $A$ with signs $(+++)$ on both sides, and $B$ with $(+++)$ on the left and $(---)$ on the right. Write $\ell=r=(1,1,1)$, $R_qr=qrq^{-1}$ and $\mu=\pi/(3\sqrt3D)$ for tick duration $D$. At start $q$ the axial speeds are $v_A=\mu|\ell-R_qr|$ and $v_B=\mu|\ell+R_qr|$. Each word spends two ticks on each axis, giving exactly equal total proper times when both speeds are subluminal. Another observable is $\left|v_B^2-v_A^2\right|=4\mu^2|\ell\cdot R_qr|$.

`ARGUED` For a rational unit $q$ let $R_qr=(x,y,z)/d$ be in lowest common-denominator form. Its squared norm is three, so $x^2+y^2+z^2=3d^2$. If $d$ were even, reduction modulo four would force all three numerators to be even. Thus $d$ is odd and all three numerators are odd. Their sum is odd as well, precluding exact speed equality. If the least common denominator of $q$ is $H$, quaternion conjugation gives $d\mid H^2$, so the squared-speed gap is at least $4\mu^2/H^2$. For example $q=(-2-2i+k)/3$ has $\ell\cdot R_qr=-1/9$, attaining this bound.

Rational preparations can still approach equal speeds arbitrarily closely. For positive integers $n$ write $Q+P\sqrt3=(2+\sqrt3)^n$, so $Q^2-3P^2=1$. Set

$$
H=Q^2+P^2,\qquad q=(Q^2-P^2+2PQk)/H .
$$

The integers $P,Q$ are coprime and of opposite parity, so the unit spinor has least common denominator $H$. Rotation about $k$ gives

$$
\ell\cdot R_qr=\frac{(3Q^2-P^2)(Q^2-3P^2)}{H^2}=\frac{2H+1}{H^2}.
$$

The squared-speed gap tends to zero as $n$ grows, with both tangents perpendicular and nonzero throughout the family. Endpoint and total clock equivalence hold exactly on every row. Equal local axial speeds are approached in the limit.

<a id="mirror-arc-axial-rational-height-sharp-law"></a>

**How much denominator does an observer need to approach equal speeds about a fixed coordinate axis?** `ARGUED` In the [right-trigram reversal experiment](#mirror-arc-rational-equal-speed-approach), restrict the initial spinor to $q=(a+bk)/H$, a rational unit with least common denominator $H>0$. Then $a^2+b^2=H^2$. Normalize the difference of squared axial speeds as $E=|v_B^2-v_A^2|/(4\mu^2)$. Conjugation fixes the $k$ component and rotates the equatorial plane with cosine $(a^2-b^2)/H^2$. Hence

$$
E=\left|1+2\frac{a^2-b^2}{H^2}\right|=\frac{|4a^2-H^2|}{H^2}\ \ge\ \frac{2H-1}{H^2}.
$$

A primitive Pythagorean triple has odd hypotenuse $H$, including the cases with a zero leg. The even integer $2|a|$ therefore differs from $H$ by at least one. Below $H$ its square is at most $(H-1)^2$. Above $H$ its square is at least $(H+1)^2$. The smaller of the resulting gaps is $2H-1$.

Equality occurs at infinitely many heights. Write $Q+P\sqrt3=(2+\sqrt3)^{2m+1}$ for $m\ge0$. The binomial expansion gives $Q\equiv2\pmod3$. Set $a=(Q-2)/3$, $b=P$ and $H=2a+1$. Substitution in $Q^2-3P^2=1$ gives $b^2=3a^2+4a+1$, so $a^2+b^2=H^2$. Since $\gcd(a,H)=1$, this is the least denominator. The first two nontrivial preparations are $(8+15k)/17$ and $(120+209k)/241$. Over all rational preparations on this fixed axis the lower limit of $HE$ as $H$ grows is exactly $2$. This resolution limit concerns the local speed reading. The two four-tick routes retain identical endpoints and total clock readings in each experiment.

<a id="measurement-arc-one-prime-speed-resolution-frequency"></a>

**How often does a single prime arc from §30.6 pass a local equal-speed test?** `MODEL` In the [fixed-axis experiment](#mirror-arc-axial-rational-height-sharp-law), retain the [norm-five rotor from §30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) $1+2k$. Two applications of its normalized rotor give the unit spinor $z=(-3+4k)/5$. Start experiment $m$ at $q_m=z^m$ for $m=1,2,\ldots$. Read the local speed difference of the same four-tick routes as $E_m=|v_B^2-v_A^2|/(4\mu^2)$. With $\alpha=\arg z$ this gives $E_m=|1+2\cos(2m\alpha)|$.

`ARGUED` For a detector threshold $0\le e\le1$, the experiments that pass have natural density

$$
\lim_{N\to\infty}\frac{\#\{1\le m\le N:E_m\le e\}}{N}
=\frac{\arccos((-1-e)/2)-\arccos((-1+e)/2)}{\pi}.
$$

In the plane $\mathbb Z[k]$, the numerator and denominator of $z=(1+2k)/(1-2k)$ are nonassociate Gaussian primes. No positive power of $z$ is one. For every nonzero integer $h$, the sum of $z^{2hm}$ from $m=1$ to $N$ is a geometric sum with ratio different from one, so its average tends to zero. The circle equidistribution criterion gives the uniform limiting distribution of $2m\alpha$. The threshold selects the interval $(-1-e)/2\le\cos(2m\alpha)\le(-1+e)/2$. Dividing the lengths of its two arcs by the circumference gives the displayed density. As $e$ decreases to zero the density is asymptotic to $2e/(\pi\sqrt3)$. Every positive threshold is reached infinitely often. The rational parity obstruction excludes exact equality. This frequency counts run indices along the fixed-axis orbit.

<a id="measurement-arc-pell-sharp-full-rational-speed-gap"></a>

**Can a change of initial spin axis attain the lower speed-gap bound at arbitrarily large rational heights?** `ARGUED` In the [bilateral reversal experiment](#mirror-arc-rational-equal-speed-approach), write $\ell=(1,1,1)$ and $q=(a+bi+cj+dk)/H$ with least common denominator $H>0$. Define the signed reading $F=\ell\cdot R_q\ell$. The absolute gap between squared segment speeds is $4\mu^2|F|$. Expanding conjugation and using $a^2+b^2+c^2+d^2=H^2$ gives

$$
H^2 F=6a^2+2(b+c+d)^2-3H^2 .
$$

The parity bound gives $|F|\ge1/H^2$. If the numerator has magnitude one, its residue modulo three is $2(b+c+d)^2$. Hence it can only be $-1$.

::: {.theorem #thm-ou-pell-sharp-diagonal-rotors title="Pell rotors at arbitrarily large least denominators" lean="D5/S3/Geometry/UnitQuaternions/PellSharpDiagonal.unbounded_pell_rotors"}
For every natural number $N$, there are integers $H,x,y,z$ with $H>N$ such that the pure rational quaternion $q=(xi+yj+zk)/H$ has squared norm one. Let $F$ be the sum of the three imaginary coordinates of $q\ell\bar q$ for $\ell=i+j+k$. Then
$$
2(x+y+z)^2-3H^2=-1,\qquad H^2F=-1 .
$$
The coordinates of $Hq$ are integers. For every integer $k$ such that $kq$ has integer coordinates, $H$ divides $k$. Thus $H$ is the least positive common denominator of $q$.
:::

::: proof
Starting at $(s,H)=(1,1)$, take two steps at a time in the Pell recursion $(s,H)\mapsto(5s+6H,4s+5H)$. The resulting heights grow without bound, $s\equiv 1\pmod3$, and $2s^2-3H^2=-1$. Set $z=(s-1)/3$, $x+y=(2s+1)/3$, and $x-y=H$. Then $x+y+z=s$ and $x^2+y^2+z^2=H^2$. Substitution into the conjugation formula gives $H^2F=-1$. If an integer $k$ clears every coordinate denominator of $q$, then $H$ divides $ks$. The identity $k=3kH^2-2s(ks)$ shows that $H$ divides $k$. The full proof is checked by the Lean kernel.
:::

The first two nontrivial starts in this two-step family are $(81i-8j+36k)/89$ and $(7921i-800j+3560k)/8721$. This family has $H^2|F|=1$ throughout. Fixed coordinate-axis preparations have the [first-order resolution floor](#mirror-arc-axial-rational-height-sharp-law). With common tick duration $D>2\pi/3$, the two four-tick routes have the same endpoint and the same total proper time for every start in the family.

<a id="measurement-arc-rational-height-prime-obstruction"></a>

**Infinitely many denominators attain $1/H^2$. Which heights necessarily miss it?** `ARGUED` In the [rational spinor speed-gap experiment](#measurement-arc-pell-sharp-full-rational-speed-gap), take odd $H$, write $s=b+c+d$ and put $N=H^2F$. Then

$$
s^2+3a^2=(3H^2+N)/2,\qquad N\equiv3\ \text{or}\ 11\pmod{12}.
$$

Exactly one of the four numerators is odd, so $a,s$ have opposite parity, giving the residue modulo four. Modulo three we have $N\equiv2s^2$. For an odd prime $p\equiv2\pmod3$, divisibility of $s^2+3a^2$ by $p$ forces $p$ to divide both $a$ and $s$. Otherwise $s/a$ would be a square root of $-3$ modulo $p$, and $(-1+s/a)/2$ would be a nontrivial cube root of unity, contradicting $3\nmid(p-1)$. An exponent of one for such a prime on the right therefore rules out that $N$.

Take $N=-1$ and $p=11$. For odd $H\equiv\pm2\pmod{11}$ the numerator $3H^2-1$ is divisible by eleven. Each class has eleven lifts modulo 121. Since $6H$ is nonzero modulo eleven, exactly one lift per class has $121\mid3H^2-1$. This single obstruction excludes a set of relative natural density $20/121$ among all odd heights from attaining equality.

For example, at $H=13$ the only allowed numerators of magnitude below eleven are $-1,3,-9$. The corresponding right sides are $253=11\cdot23$, $255=3\cdot5\cdot17$ and $249=3\cdot83$, each with a prime of the stated kind to exponent one. The choice $(a,b,c,d)=(-9,-6,-4,6)$ has squared norm $169$, least denominator $13$, and gives $N=11$. The exact minimum normalized speed gap at this height is consequently $11/169$.

<a id="measurement-arc-native-clock-spectrum-height-doubling"></a>

**Does doubling an odd preparation height $h$ add local clock readings?** `ARGUED` Use the signed reading $F(q)=\ell\cdot(q\ell q^{-1})$ from the [bilateral reversal experiment](#measurement-arc-pell-sharp-full-rational-speed-gap), with $\ell=i+j+k$. Let $\mathcal F_H$ consist of its values on rational unit spinors with least denominator exactly $H$. For every odd $h$,

$$
\mathcal F_{2h}=\mathcal F_h .
$$

The native Hurwitz unit $t=(1+i+j+k)/2$ commutes with $\ell$, so right multiplication by $t$ or $\bar t$ preserves the whole vector $q\ell q^{-1}$. If $q=(a+bi+cj+dk)/h$, the sum of the four integer squares is an odd square. Exactly one numerator is odd by reduction modulo four. Each numerator of $qt$ over $2h$ is a signed sum of all four, hence odd. If an odd prime dividing $h$ divided all the new numerators, multiplying back by the conjugate and clearing powers of two would give the same divisor in every old numerator. Thus $qt$ has least denominator $2h$.

Conversely, if a primitive preparation has even denominator $H$, the four squared numerators sum to zero modulo four. Primitivity forces all four to be odd, and reduction modulo eight then gives $H=2h$ with $h$ odd. Write both $qt$ and $q\bar t$ over $4h$. For the first spinor, the scalar numerator is $a-b-c-d$. The differences of its other numerators from the scalar are $2(b+c),2(c+d),2(b+d)$, all divisible by four. Since $qt+q\bar t=q$, corresponding numerators of the two spinors sum to twice the original odd numerator. Exactly one of the two spinors has four numerators divisible by four. Its least denominator is $h$, since any further common divisor would have an odd prime factor and inverse multiplication would cancel that prime in the original preparation. This degeneracy comes from the symmetry of the preparation. On the Pell family attaining the odd-height bound, the minimum absolute reading at height $2h$ is again $1/h^2$.

<a id="measurement-arc-octant-prime-fourth-clock-measure"></a>

**Do equal limiting frequencies in all eight octants determine the preparation law?** `MODEL` Add the [octant cuts of §30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) to the [single norm-five arc experiment](#measurement-arc-one-prime-speed-resolution-frequency). For each integer $1\le m\le N$, run the fixed pair of routes from each of four equally weighted starts $q=h z^m$, $h=1,i,j,k$. Average over all $4N$ preparations before taking $N\to\infty$. In unit radius and unit light speed choose a common tick length $D>2\pi/3$, so both segment speeds are subluminal for every start. Write $\ell=(1,1,1)$, $X=R_q\ell$ and $E=|\ell\cdot X|$ for the dimensionless local speed-gap reading. A second ensemble prepares its starts with normalized Haar measure on $S^3$.

`ARGUED` In the first ensemble $X$ lies on two latitude circles at heights $+1$ and $-1$. For each fixed $h$ the prime rotation gives a uniform limiting planar angle. The four choices of $h$ act by coordinate sign changes, two preserving the height and two reversing it. The limiting law is therefore $X=(\sqrt2\cos\phi,\sqrt2\sin\phi,\epsilon)$ with uniform $\phi$ and an independent fair sign $\epsilon$. In the Haar ensemble $X$ covers the entire sphere of radius $\sqrt3$ uniformly. Both give weight $1/8$ to each open octant and satisfy $\mathbb E[XX^{\mathsf T}]=I_3$.

Resolve the two segment speeds within their ticks and use their squared difference to obtain $E$. On the latitudes $E$ has the law of $|1+2\cos\phi|$. Using $\mathbb E[\cos^2\phi]=1/2$, $\mathbb E[\cos^4\phi]=3/8$ and the vanishing odd cosine moments gives $\mathbb E[E^4]=19$. On the uniform sphere, equal-height bands have equal areas, so the signed reading $\ell\cdot X$ is uniform on $[-3,3]$ and $\mathbb E[E^4]=81/5$. The fourth moments differ by $14/5$. The limiting octant frequencies and second moments therefore leave the preparation law of $X$ underdetermined. The accumulated proper time of either route also distinguishes the distributions. Each route spends two ticks at each of the two squared speeds $\{\mu^2(6-2E),\mu^2(6+2E)\}$. Thus both routes on the same preparation give

$$
\tau(E)=2D\bigl(\sqrt{1-\mu^2(6-2E)}+\sqrt{1-\mu^2(6+2E)}\bigr).
$$

For $0<E\le3$ the positive derivative of the first square root is smaller in magnitude than the negative derivative of the second. Thus $\tau$ is strictly decreasing on $[0,3]$. The two different laws of $E$ give different distributions of the accumulated clock reading.

## Denominators, frequencies and signed readings of rational clock gaps

<a id="mirror-arc-rational-clock-phase-sign-decoder"></a>

**Does the magnitude of the local speed gap identify the faster segment?** `ARGUED` In the [native reversal-gate experiment](#measurement-arc-native-clock-spectrum-height-doubling), the signed difference is $v_B^2-v_A^2=4\mu^2F$. For any rational unit spinor, write the observed dimensionless gap as a positive reduced fraction $|F|=u/v$. Both integers are odd, and

$$
F=+u/v\quad\Longleftrightarrow\quad u\equiv-v\pmod4 .
$$

Every preparation has an odd-height representative giving the same vector. At such a height $h$, the signed numerator $N=h^2F$ satisfies $N\equiv3\bmod4$. If $F>0$ then $h^2u=Nv$, giving $u\equiv-v\bmod4$. For $F<0$ one obtains $u\equiv v\bmod4$. The reduced denominator divides the odd square $h^2$, and the numerator is odd, so the two tests are mutually exclusive. The exact unsigned reading suffices even when the preparation height is unknown.

If the observer knows the odd height $h$, possible magnitudes are odd integers divided by $h^2$. Distinct values are separated by at least $2/h^2$, so absolute error strictly below $1/h^2$ permits nearest-value decoding. At $h=3$ both $N=-9$ and $N=11$ occur. An error radius of $1/9$ admits their common midpoint. If heights are unrestricted, the magnitudes of positive and negative readings are both dense in $(0,3)$. Indeed rational stereographic parameters give a dense set of unit spinors, and the continuous function $q\mapsto\ell\cdot R_q\ell$ ranges over $[-3,3]$. The ordering recovered from exact rational data therefore has no uniform positive error tolerance over unbounded heights.

<a id="mirror-arc-exact-sharp-height-factorization"></a>

**For a given odd height, can integer arithmetic decide whether the lower bound on the local squared-speed gap is attainable and produce a preparation?** `ARGUED` Let $H$ be positive and odd, and set $n=(3H^2-1)/2$. In the [bilateral reversal readout](#measurement-arc-rational-height-prime-obstruction), write $|F|=|v_B^2-v_A^2|/(4\mu^2)$ for the normalized squared-speed gap of the two segments. The two four-tick routes have equal accumulated proper times on each timelike run. Some start of least denominator $H$ attains $|F|=1/H^2$ precisely when every prime $p\equiv2\pmod3$ in the factorization of $n$ has even exponent.

First reduce the preparation condition to $n=S^2+3a^2$. Attainment forces $H^2F=-1$, so such a representation is necessary. Conversely, given a representation, choose the sign of $S$ so that $S\equiv1\pmod3$, possible since $n\equiv1\bmod3$. Set $d=(S-1)/3$, $b+c=(2S+1)/3$ and $b-c=H$. The sum and difference are odd, so $b,c,d$ are integral and sum to $S$. Squaring gives $b^2+c^2+d^2=H^2/2+(2S^2+1)/6=H^2-a^2$. Thus $(a+bi+cj+dk)/H$ is a unit spinor whose reading is $-1/H^2$. A common divisor of the denominator and all four numerators would have its square divide the integer expansion of $H^2F=-1$, proving that this preparation has the required least denominator.

It remains to decide the binary representation. The integer $n$ is odd and prime to three. The preceding modular argument forces every prime divisor $p\equiv2\bmod3$ of $S^2+3a^2$ to divide both $S$ and $a$. Iteration gives an even exponent.

For sufficiency work in the Euclidean ring $\mathbb Z[\omega]$, where $\omega^2+\omega+1=0$. If $p\equiv1\bmod3$, choose a nontrivial cube root $r$ modulo $p$. Then $\gcd(p,r-\omega)$ has norm $p$. Indeed both elements lie in the kernel of evaluation at $\omega\mapsto r\bmod p$, so their gcd is a nonunit. Since $p$ does not divide $r-\omega$, the gcd’s norm is a nontrivial proper divisor of $p^2$. Multiply these norm-$p$ elements with the required exponents, and use the integer $p^e$ for an inert prime of exponent $2e$. The resulting element has norm $n$. Modulo two the ring is the field of four elements, whose nonzero classes are represented by $1,\omega,\omega^2$. Multiplication by a unit therefore makes the resulting $x+y\omega$ congruent to one modulo two. Now $y$ is even and $n=(x-y/2)^2+3(y/2)^2$, supplying $S,a$ for the construction. Among the 500 odd heights $1\le H\le999$, the criterion selects 299 sharp heights.

<a id="mirror-arc-native-clock-divisor-multiplicity"></a>

**Can prime factorization count all preparations giving a specified clock reading?** `ARGUED` Extend the [odd-height attainment criterion](#mirror-arc-exact-sharp-height-factorization) to a signed reading $F=N/H^2$. Fix odd $H>0$, $|N|<3H^2$ and $N\equiv3$ or $11\bmod12$. Put $M=(3H^2+N)/2$ and $K=(3H^2-N)/4$. Let $f(t)=\sum_{d\mid t}\chi_{-3}(d)$, where $\chi_{-3}$ takes values $0,1,-1$ on $0,1,2\bmod3$. First count all signed integer quadruples of squared norm $H^2$, allowing common factors. The number producing this reading is

$$
C(H,N)=
\begin{cases}
12f(M)f(K),&3\mid N,\\
6f(M)f(K),&3\nmid N .
\end{cases}
$$

Write $s=b+c+d$, $u=b-c$ and $v=c-d$. The reading and normalization become $s^2+3a^2=M$ and $u^2+uv+v^2=K$. Reconstruction requires only that $c=(s-u+v)/3$ be integral, giving $b=c+u$ and $d=c-v$. The two norm equations give $s^2\equiv(u-v)^2\bmod3$. When $3\mid N$ both residues are zero and every pair is compatible. Otherwise $(u,v)\mapsto(-u,-v)$ leaves exactly half the pairs compatible for each $s$.

By unique factorization in the Eisenstein integers, the number of norm representations of a positive integer $t$ is $6f(t)$. The six units supply the factor six. Exponent $e$ at a split prime can be distributed between its conjugate factors in $e+1$ ways, an inert prime needs even exponent, and the ramified prime three allows one choice. The second equation has $6f(K)$ solutions directly. Since $M$ is odd, there are three equally represented nonzero classes modulo two, and the class of one corresponds exactly to the signed solutions of $s^2+3a^2=M$. This gives $2f(M)$ solutions of the first equation. Multiplication with the modulo-three compatibility factor gives the formula.

Set $C=0$ for readings outside the allowed congruence classes. For preparations of least denominator exactly $H$, the count is $\sum_{e\mid H,\,e^2\mid N}\mu(e)\,C(H/e,N/e^2)$, where $\mu$ denotes the arithmetic Möbius function. Dividing all four numerators by $e$ divides the height by $e$ and the integer reading numerator by $e^2$, giving the inversion. For example $H=3,N=-1$ gives $24$ signed preparations and $H=13,N=11$ gives $48$. An observer identifying $q$ with $-q$ as one rotation divides every count by two.

<a id="mirror-arc-zero-density-sharp-rational-heights"></a>

**How often does the optimal local speed gap occur if preparation heights are sampled uniformly?** `ARGUED` Sample $H$ uniformly from the positive odd integers up to $X$. Call a height sharp if a rational unit spinor of least denominator $H$ gives $|F|=1/H^2$. The [inert-prime obstruction](#measurement-arc-rational-height-prime-obstruction) shows that the sharp heights form an infinite set of relative natural density zero among odd integers.

Every prime $p\equiv11\pmod{12}$ is $2\bmod3$, while quadratic reciprocity gives $(3/p)=1$. Thus $3H^2-1$ has two nonzero simple roots modulo $p$, and precisely one of the $p$ lifts of each root still vanishes modulo $p^2$. Sharpness requires $H^2F=-1$, so $H$ must avoid the $2(p-1)$ residue classes modulo $p^2$ on which $v_p(3H^2-1)=1$. For any finite set $P$ of such primes, the Chinese remainder theorem gives the relative density of odd integers passing all these tests as

$$
\prod_{p\in P}\left(1-\frac{2(p-1)}{p^2}\right).
$$

This bounds the upper density of sharp heights. The fixed-modulus Mertens formula for modulus twelve gives $\sum_{p\le y,\ p\equiv11\bmod12}1/p=\tfrac14\log\log y+O(1)$, as in [Languasco and Zaccagnini](https://arxiv.org/abs/0906.2132). The product therefore tends to zero as $P$ exhausts the primes in this class. Here $X$ first tends to infinity for fixed finite $P$. Each height in the explicit Pell sequence still attains the floor exactly. The density describes uniform sampling over heights.

<a id="mirror-arc-fixed-quadratic-speed-precision-density"></a>

**Does allowing a constant factor in the error give a positive proportion of heights with quadratic precision?** `ARGUED` Fix a real $B>0$. Among the positive odd heights $H$, the set admitting a rational unit spinor of least denominator $H$ with $|F|\le B/H^2$ still has relative natural density zero. This extends the [zero density of exact attainment](#mirror-arc-zero-density-sharp-rational-heights) to every fixed precision constant.

There are only finitely many possible nonzero integers $N=H^2F$ with $|N|\le B$ and $N\equiv3$ or $11\pmod{12}$. None is a rational square, since both classes are $3\bmod4$. Fix one such $N$. We seek a reduced prime progression in which $p\equiv2\pmod3$ and $-3N$ is a nonzero quadratic residue, dropping finitely many primes dividing $6N$.

If $-3N$ is an integer square, take $p\equiv5\pmod6$. Otherwise take the quadratic character $\chi$ of $\mathbb Q(\sqrt{-3N})$ and the character $\psi$ of $\mathbb Q(\sqrt{-3})$. Both are nontrivial on the units modulo the least common multiple of the absolute fundamental discriminants. They are distinct because the ratio of the two square classes is $N$, a nonsquare. Some unit class in $\ker\chi$ therefore has $\psi=-1$, since otherwise the two index-two kernels, and hence the characters, would coincide. For the primes in that class, $\psi(p)=-1$ gives $p\equiv2\bmod3$ and $\chi(p)=1$ gives the required quadratic residue.

For each such prime the congruence $3H^2+N\equiv0\bmod p$ has two simple roots, since $(3H)^2\equiv-3N\bmod p$. If $p$ divides $3H^2+N$ exactly once, the identity $s^2+3a^2=(3H^2+N)/2$ is impossible. The reciprocal prime sum in the chosen fixed progression diverges, so the preceding finite Chinese remainder sieve gives upper density zero for this $N$. Take the finite union over the allowed $N$. The Pell preparations still give the exact reading $1/H^2$ at infinitely many heights. Under uniform sampling over heights, the success proportion tends to zero for every fixed $B$.

<a id="mirror-arc-native-speed-cubic-prime-readout"></a>

**Can local clock rates of the same two four-tick routes read a prime-power frequency?** `MODEL` Use the signed reading $F=(v_B^2-v_A^2)/(4\mu^2)$ from the [native bilateral reversal experiment](#mirror-arc-rational-clock-phase-sign-decoder), with a common tick length $D>2\pi/3$. Take all $24$ permutations and $16$ sign choices of the four real coordinates of a unit spinor as equally weighted initial preparations. Run the same two routes each time, counting coordinate repetitions with their multiplicity. Write $\mathbb E$ for the average over these $384$ preparations.

`ARGUED` Put $p_j=\sum_{r=0}^3 q_r^{2j}$, so $p_1=1$. Then

$$
\mathbb EF=0,\qquad \mathbb EF^2=3,\qquad
\mathbb EF^3=30-120p_2+96p_3.
$$

To check this, write the permuted coordinates as $(a,b,c,d)$. The reading is $F=4a^2-1+4K$ with $K=bc+bd+cd$. Keep the absolute coordinates and scalar position fixed while averaging over signs. The first three moments of $K$ are $0$, $b^2c^2+b^2d^2+c^2d^2$ and $6b^2c^2d^2$. Substitute in the first three powers of $F$ and then average over the four possible scalar positions. This gives the displayed identities. For an axial seed $q=\cos(\theta/2)+k\sin(\theta/2)$ set $u=\cos^2(\theta/2)\sin^2(\theta/2)$. Then $p_2=1-2u$, $p_3=1-3u$ and $\mathbb EF^3=6\cos(2\theta)$.

Fix an integer $m\ge2$. Prescribe $\theta=\gamma\log(m)/2$ on the row indexed by each positive zero ordinate $\gamma$, counting analytic multiplicity. The [repository's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [explicit formula of Appendix C.1](appendix-c.md) give

$$
\frac1T\sum_{0<\gamma\le T}\frac{\mathbb E_\gamma F^3}{6}
=-\frac{\Lambda(m)}{2\pi\sqrt m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

The two routes have equal accumulated proper times on every run. The instrument reads within-tick differences of squared segment speeds, using externally supplied zero ordinates and preparation angles.

<a id="mirror-arc-cubic-clock-sharp-axial-trough"></a>

**Can rational starts reach both the positive and negative peaks of the cubic clock waveform?** `ARGUED` For the [cubic clock reading](#mirror-arc-native-speed-cubic-prime-readout), put $C=\mathbb EF^3/6$ and $y_i=q_i^2$. The four nonnegative $y_i$ sum to one and $C=5-20\sum_i y_i^2+16\sum_i y_i^3$. Its range is $[-1,1]$. The maximum occurs at permutations of $(1,0,0,0)$ or $(1/4,1/4,1/4,1/4)$ in squared coordinates, both admitting rational preparations. The minimum occurs only at permutations of $(1/2,1/2,0,0)$, whose nonzero spinor coordinates have magnitude $1/\sqrt2$.

To check the endpoints, use a Lagrange multiplier on the relative interior of each simplex face. Every positive coordinate satisfies the same equation $48y^2-40y=\lambda$. When all $k$ positive coordinates are equal, $k=1,2,3,4$ gives $C=1,-1,1/9,1$, respectively. If two distinct values occur, their sum is $5/6$. The unit sum and the multiplicities then allow only permutations of $(2/3,1/6,1/6)$ and $(3/4,1/12,1/12,1/12)$ among the positive coordinates, giving $-1/9$ and $1/9$. Continuity supplies the full range.

For a rational axial seed $q=(a+bk)/H$ of least denominator $H$, let $d=\bigl||a|-|b|\bigr|$. The two legs of a primitive Pythagorean preparation have opposite parity, so $1\le d\le H$. The double-angle identity gives

$$
1+C=\frac{2(a^2-b^2)^2}{H^4}=\frac{2d^2(2H^2-d^2)}{H^4}\ \ge\ \frac4{H^2}-\frac2{H^4}.
$$

The inequality uses monotonicity of $d^2(2H^2-d^2)$ on this range. Infinitely many heights attain equality. Write $s+H\sqrt2=(1+\sqrt2)(3+2\sqrt2)^n$, and take $a=(s+1)/2$, $b=(s-1)/2$. Then $s^2-2H^2=-1$ gives $a^2+b^2=H^2$ and the consecutive integers are coprime with $d=1$. The first three nontrivial heights are $5,29,169$. Thus a continuous target waveform can take the value $-1$ while every finite-height rational axial preparation has a quantified deficit there.

<a id="mirror-arc-two-unsigned-speed-reads-prime-signal"></a>

**Which preparations suffice for an observer using unsigned clock rates to read the prime-power signal of an axial angle?** `MODEL` Use an axial seed $q=a+bk$ in the [cubic-moment experiment](#mirror-arc-native-speed-cubic-prime-readout), with $a=\cos(\theta/2)$, $b=\sin(\theta/2)$, $x=\cos\theta$ and $y=\sin\theta$. Moving either of the two designated coordinates to the scalar position gives signed segment-speed readings $1+2x$ and $1-2x$. Putting both in imaginary positions with either relative sign gives $-1+2y$ and $-1-2y$. Each of the four cases has weight one quarter when preparations are counted with multiplicity, including zero coordinates and coincident readings. Representatives are $a+bk$, $b+ak$, $ai+bj$ and $ai-bj$.

`ARGUED` Suppose the instrument reports only the magnitude of the normalized local squared-speed gap. Retain the first two settings and write $E_1=|1+2x|$, $E_2=|1-2x|$. Then

$$
\cos(2\theta)=\frac{E_1^2+E_2^2-6}{4}.
$$

Even the unordered pair therefore determines each summand in the height average. If each reading has absolute error at most $\eta$, the error in this formula is at most $2\eta+\eta^2/2$ because $E_1+E_2\le4$. This holds for all real axial angles without supplying $\theta$ to the decoder.

One setting does not suffice when the instrument must choose from these four in advance, sees only a magnitude, and the unknown angle can vary continuously. At setting $|1+2x|$, the values $x=0,-1$ both give one, while the targets $\cos(2\theta)$ are $-1,1$. For $|1-2x|$ take $x=0,1$. For $|-1\pm2y|$ take $y=0,\pm1$ with the corresponding sign. Two settings are therefore minimal for this instrument. With a known rational start and an exact reading, the [modulo-four test](#mirror-arc-rational-clock-phase-sign-decoder) recovers the signed $1+2x$ from $E_1$, so a single setting suffices in that domain.

<a id="mirror-arc-unsigned-axial-phase-collision"></a>

**Can unsigned clock readings recover the full axial angle?** `MODEL` Use the [four unsigned settings](#mirror-arc-two-unsigned-speed-reads-prime-signal). Write $x=\cos\theta,\ y=\sin\theta$ and retain the setting labels on $U=|1+2x|$ and $V=|1+2y|$. Angles are taken modulo $2\pi$.

`ARGUED` The pair determines the point on the unit circle except for $(-1,0)$ and $(0,-1)$, which both give $(U,V)=(1,1)$. Equal readings require $x'=x$ or $x'=-1-x$, and $y'=y$ or $y'=-1-y$. Reflecting a single coordinate while preserving the circle forces that coordinate to stay fixed. Reflecting both and subtracting the two unit-circle equations gives $x+y=-1$. Substitution gives $xy=0$. Only the reading $(1,1)$ needs a third setting. At the two candidates $|1-2x|$ gives three and one respectively.

Even an adaptive choice of the second setting requires three readings in the worst case over all real angles. Coordinate and sign symmetry allow the first setting to be $U$. After $U=1$, the candidates are $(-1,0),(0,-1),(0,1)$. Each remaining setting takes only two distinct values on these three points. If the axial unit spinor $a+bk$ has rational coefficients, $x=a^2-b^2$ cannot vanish, since this would give $a^2=1/2$. The pair of readings then determines every realized direction exactly. Finite precision changes this conclusion. Rational axial unit spinors are dense on the unit circle, so their doubled angles approach the missing direction $(0,-1)$. The corresponding readings approach those of the realized direction $(-1,0)$ while the distance between directions tends to $\sqrt2$. Consequently no uniform direction-recovery error bound over all rational seeds tends to zero with the error bound on the two readings.
