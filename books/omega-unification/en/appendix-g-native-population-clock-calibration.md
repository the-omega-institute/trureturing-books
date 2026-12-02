# G.8.3 Calibrating Native Clock Gain and Weights from Population Records

Consider the [raw-clock histories of a complete native orbit](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification). Each path retains one spectral mark. The experiment below uses joint laws of durations from independently prepared paths to identify a common gain and the relative weights of legal gate addresses.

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

Return to the [statement and observation contract](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration).
