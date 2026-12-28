# O.2.2 Maximal entropy, return durations, and the horizon problem {#sec-ch39-s05-s08-s02-maximal-entropy}

::: {.theorem #thm-ch39-p2e-parry-ks-entropy title="The Parry Law Attains the Bilateral Shift Entropy Bound" lean="D5/S3/TotalVariation/ParryKSEntropy.bilateral_parry_entropy"}
Fix $K\ge2$, set $p=\operatorname{parryParameter}(K)$, and let $T$ be the left shift of the admissible bilateral relation paths $X_K$. There exist a measurable equivalence $e:\mathrm{Bool}\times X_K\simeq_{\mathrm m}Y_K$ and an invariant probability $\mu$ on $X_K$ such that the suffix component of $e(\mathrm{false},r)$ satisfies the stationary cylinder formula in clause 5 of [@thm-ch39-p2e-native-bilateral-parry-law] at every integer origin. With that law,

$$
h_{\mathrm{KS}}(\mu,T)=-\log p,\qquad
h_{\mathrm{KS}}(\rho,T)\le-\log p
\quad\text{for every invariant probability }\rho\text{ on }X_K.
$$
:::

::: proof
Take the coding $e$ and probability $\mu$ supplied by [@thm-ch39-p2e-native-bilateral-parry-law]. For any realized suffix word with $n$ transitions, the logarithm of its Parry mass is $n\log p$ plus terms depending only on its first and last suffixes. Those terms are uniformly bounded on the finite alphabet. Gibbs' inequality bounds each competitor's word entropy by the cross entropy against these reference masses. For the Parry law itself, the same endpoint estimate also bounds word entropy from below. The endpoint terms vanish after division by the word length and passage to the limit.

Suffix partitions at successively earlier starting points have the same entropy rate by stationarity. Their forward translates generate all Boolean coordinates, since the suffix after a bit is zero precisely when that bit is false. This gives the full Kolmogorov–Sinai entropy. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch39-p2e-parry-ks-maximizer title="The Bilateral Parry Law Is the Unique Entropy Maximizer" lean="D5/S3/TotalVariation/ParryKSMaximizer.bilateral_parry_maximizer"}
Let $K\ge2$ and take a coding $e$ with the nearest-zero suffix property and a probability $\mu$ with the stationary suffix cylinders of [@thm-ch39-p2e-native-bilateral-parry-law] at every integer origin. Set $p=\operatorname{parryParameter}(K)$. For every probability $\rho$ preserved by the left shift $T$ on the admissible unsigned paths,

$$
h_{\mathrm{KS}}(\rho,T)\le -\log p,\qquad
h_{\mathrm{KS}}(\rho,T)=-\log p\quad\Longleftrightarrow\quad\rho=\mu.
$$
:::

::: proof
At equality the joint law of each finite history and its next suffix agrees with the history marginal followed by the Parry kernel. Stationarity determines the initial suffix marginal because each positive suffix has a unique possible predecessor. These marginal and transition formulas determine all suffix cylinders. A relation bit is false exactly when the next suffix is zero, so equality on those cylinders identifies the entire bilateral relation law. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch39-p2e-abramov-literature title="Maximal-Entropy Application of the Actual Bilateral Parry Law and Separate Literature Boundaries"}
**The application and its objects.** Fix any integer order $K\ge2$ (the preceding $k=K$), and put $p=\operatorname{parryParameter}(K)$, $X_K=\operatorname{RelationPath}(K)$, and $T=\operatorname{relationShift}$, so $(Tr)_t=r_{t+1}$. Take the joint witness $e,\mu,\nu$ from [@thm-ch39-p2e-native-bilateral-parry-law]; throughout, $\mu$ is that same unsigned probability law. For every Borel probability measure $\rho$ on $X_K$ with $T_*\rho=\rho$, the application below gives

$$
\begin{aligned}
h_{\mathrm{KS}}(\rho,T)&\le-\log p,\\
h_{\mathrm{KS}}(\mu,T)&=-\log p,\\
h_{\mathrm{KS}}(\rho,T)=-\log p
&\quad\Longleftrightarrow\quad\rho=\mu,\\
\rho\ne\mu&\quad\Longrightarrow\quad h_{\mathrm{KS}}(\rho,T)<-\log p.
\end{aligned}
$$

Logarithms are natural, and the unit is nats per original step. Here $h_{\mathrm{KS}}$ is the supremum of entropy rates over all finite measurable partitions, initially regarded as an extended real number; the conclusion also proves that it is finite in this system. Competitors range over all invariant Borel probabilities, with no additional Markov, ergodicity, generation, entropy-limit, or uniqueness assumption. The signed extension $\nu$ helps construct $\mu$, while the entropy comparison takes place on the unsigned space $X_K$. The owning exposition is the [bilateral Parry law discussion](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/Blueprint/D5/S3/TotalVariation/ParryBilateralLaw.md). The entropy bound and attainment are formalized in [@thm-ch39-p2e-parry-ks-entropy]. The equality criterion is formalized in [@thm-ch39-p2e-parry-ks-maximizer] and derived below.

**From the actual suffix to a two-sided generator.** Set $J_t(r)=J_t^e(r)$, the second coordinate of $e(\mathrm{false},r)$ at integer time $t$. The nearest-zero characterization makes $J_t$ exactly the length of the true run immediately preceding $t$, independently of the sign anchor. On every admissible path,

$$
\begin{aligned}
J_{t+1}(r)&=\begin{cases}
0,&r_t=\mathrm{false},\\
J_t(r)+1,&r_t=\mathrm{true},
\end{cases}\\
r_t=\mathrm{false}&\quad\Longleftrightarrow\quad J_{t+1}(r)=0.
\end{aligned}
$$

The true branch automatically has $J_t+1<K$. For every $c\in\mathbb Z$, translation $(\theta_c r)_t=r_{t+c}$ preserves $X_K$ and satisfies $J_t(\theta_c r)=J_{t+c}(r)$. These are pathwise identities, including on paths of probability zero.

Take the finite measurable partition $\mathcal P_j=\{r:J_0(r)=j\}$, $j\in\operatorname{Fin}K$. The measurable inverse of $T=\theta_1$ is $\theta_{-1}$. The space $X_K$ is a closed subset of the bilateral product of discrete Boolean spaces, with its Borel structure, so it is standard Borel. Every suffix cell is measurable. Conversely, the displayed identity recovers every relation-coordinate event from a translated zero-suffix cell. Thus **all integer translates** of $\mathcal P$ generate the entire Borel $\sigma$-algebra. The two-sided finite-generator theorem for invertible probability-preserving systems therefore gives

$$
h_{\mathrm{KS}}(\rho,T)=h_\rho(T,\mathcal P).
$$

The two-sided generator and integer-iterate suppliers are Marcel Morgenstern's [generator theorem](https://github.com/marcmorningstar/lean4-ergodic-theory/blob/040fec2e0ddf4fcba49af9f76c866d295308dd7f/ErgodicTheory/Entropy/GeneratorTheoremTwoSided.lean) and [integer iterates](https://github.com/marcmorningstar/lean4-ergodic-theory/blob/040fec2e0ddf4fcba49af9f76c866d295308dd7f/ErgodicTheory/Krieger/ZIterate.lean); attribution and licensing are recorded in the [entropy supplier note](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/Library/Entropy/morgenstern2026ks.md). These are library sources, cited here without presenting them as newly frozen theorems of this book. A condition using only nonnegative iterates cannot replace this bilateral step.

**Finite histories and the entropy rate.** For $n\ge0$ and $w\in(\operatorname{Fin}K)^n$, write

$$
\begin{aligned}
A_{\ell,n}(w)&=\{r:\ J_{\ell+i}(r)=w_i\ (0\le i<n)\},\\
m_n(w)&=\rho(A_{0,n}(w)),\\
H_n&=-\sum_w m_n(w)\log m_n(w),\\
c_n&=H_\rho(J_n\mid J_0,\ldots,J_{n-1}).
\end{aligned}
$$

The empty history is the one-cell partition, so $H_0=0$ and $c_0=H_\rho(J_0)$. Zero-mass terms use $0\log0=0$. The finite partition chain rule gives $H_{n+1}=H_n+c_n$. Conditioning on more information cannot increase conditional entropy; stationarity of this same joint law then gives $c_{n+1}\le c_n$, without assuming that the competitor is Markov. Stationarity also makes $H_n$ subadditive, and the Fekete entropy-rate limit gives

$$
\begin{aligned}
h_\rho(T,\mathcal P)&=\lim_{N\to\infty}\frac{H_N}{N},\\
H_N&\le H_m+(N-m)c_m\quad(N\ge m),\\
h_\rho(T,\mathcal P)&\le c_m\quad(m\ge0).
\end{aligned}
$$

The second line bounds each summand in $H_N=H_m+\sum_{i=m}^{N-1}c_i$; the third follows by taking the limit. This connects the entropy rate to every finite history and derives existence of the limit rather than assuming it. The finite chain rule, conditioning, and limit suppliers appear in the library's [partition](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/D5/S3/Entropy/KolmogorovSinai/Partition.lean), [conditioning](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/D5/S3/Entropy/KolmogorovSinai/GeneratorConditioning.lean), and [entropy-rate](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/D5/S3/Entropy/KolmogorovSinai/EntropyRate.lean) modules. Their partition conditional-entropy identities are distinct from the first-return formula stated separately below.

**A KL defect for the same joint distribution.** Keep the original law's $Q=\operatorname{suffixKernel}(K)$ and $q_j=\operatorname{suffixLaw}(K,j)$, and set $R_j=w_j=\operatorname{suffixWeight}(K,p,j)$. The bounds and normalization in [@thm-ch39-p2e-parry-escape-laws] give $p>1/2$, $0<R_j\le1$, $R_0=1$, and nonnegative stochastic rows of $Q$. Exactly on the allowed edges $i\to j$, namely $j=0$ or the available $j=i+1$, we have $Q(i,j)>0$ and

$$
\log Q(i,j)=\log p+\log R_j-\log R_i.
$$

For any history length $n\ge1$, define two arrays on the finite index set $(w,j)$:

$$
\begin{aligned}
a(w,j)&=\rho\bigl(A_{0,n}(w)\cap\{J_n=j\}\bigr),\\
b(w,j)&=m_n(w)Q(w_{n-1},j).
\end{aligned}
$$

Both arrays are nonnegative and sum to $1$. They satisfy $b(w,j)=0\Rightarrow a(w,j)=0$: a zero-mass history has only zero-mass extensions, and a zero kernel entry makes the forbidden extension event itself empty by the suffix recurrence. Absolute continuity therefore covers all histories, including zero-mass histories and forbidden transitions, under every competitor.

The actual joint array has row masses $m_n(w)$ and next-suffix column masses $\rho(J_n=j)$; its last-history-suffix marginal is $\rho(J_{n-1}=i)$. Stationarity equates the last two marginals. Expand logarithms only where $a(w,j)>0$, defining zero terms to contribute zero. Then

$$
\begin{aligned}
D(a\Vert b)
&=\sum_{a(w,j)>0}a(w,j)\log\frac{a(w,j)}{b(w,j)}\\
&=-c_n-\sum_{a(w,j)>0}a(w,j)\log Q(w_{n-1},j)\\
&=-c_n-\log p.
\end{aligned}
$$

The two expected $\log R$ terms cancel exactly because those marginals agree. [Finite Gibbs nonnegativity](lean:D5/S3/Divergence/GrandmotherTheorem.kl_divergence_nonneg) gives $D(a\Vert b)\ge0$, so for every $n\ge1$,

$$
h_{\mathrm{KS}}(\rho,T)\le c_n\le-\log p.
$$

This uses the actual history/next-suffix joint distribution throughout, with no substitution by separately chosen marginals.

**Equality forces the original kernel after every history.** If $h_{\mathrm{KS}}(\rho,T)=-\log p$, the preceding inequalities force $c_n=-\log p$ and hence $D(a\Vert b)=0$ at every history length. [The Gibbs equality criterion](lean:D5/S3/Divergence/GibbsEquality.kl_divergence_eq_zero_iff) gives $a=b$ pointwise. Since $T$ is invertible and preserves $\rho$, every $\theta_\ell$ preserves $\rho$. Translation therefore gives, for all $\ell\in\mathbb Z$, $n\ge1$, words $w$, and destination suffixes $j$,

$$
\begin{aligned}
&\rho\bigl(A_{\ell,n}(w)\cap\{J_{\ell+n}=j\}\bigr)\\
&\qquad=\rho(A_{\ell,n}(w))Q(w_{n-1},j).
\end{aligned}
$$

Dividing by a positive history mass identifies the conditional next-suffix distribution given that entire finite history as $Q(w_{n-1},\cdot)$. The undivided identity also retains zero histories. No infinite-past conditional-expectation formula is needed or asserted.

**The original $\mu$ attains the bound.** Clause 5 of the original law directly gives, for every $\ell$, $n\ge1$, and word $w$,

$$
\mu(A_{\ell,n}(w))=q_{w_0}\prod_{i=0}^{n-2}Q(w_i,w_{i+1}).
$$

At $n=1$ the product is empty; words with zero transitions remain in the formula. Extending the word by one entry gives the preceding undivided transition identity, with the same initial mass $q$ and without constructing another candidate law. Thus for $\rho=\mu$, every KL defect at $n\ge1$ vanishes and $c_n=-\log p$. Monotonicity also gives $c_0\ge-\log p$, so the chain rule yields $H_N\ge N(-\log p)$. The established Fekete limit and universal upper bound now give $h_{\mathrm{KS}}(\mu,T)=-\log p$.

**Rigidity from stationary marginals to the full law.** Continue to suppose that $\rho$ attains the bound. The length-one transition identity and stationarity imply that $u_j=\rho(J_0=j)$ satisfies $uQ=u$; the original law likewise has $qQ=q$. Uniqueness of this initial marginal need not be assumed. Every row has $Q(i,0)=p/R_i\ge1/2$, so put

$$
\begin{aligned}
d_j&=\tfrac12\mathbf1_{\{j=0\}},\\
U(i,j)&=2\bigl(Q(i,j)-d_j\bigr).
\end{aligned}
$$

The kernel $U$ is nonnegative and stochastic. For any normalized stationary probability rows $u,v$, the common reset mass cancels, and [total-variation contraction under a stochastic channel](lean:D5/S3/TotalVariation/DataProcessing.total_variation_channel_le) gives

$$
\operatorname{TV}(u,v)
=\tfrac12\operatorname{TV}(uU,vU)
\le\tfrac12\operatorname{TV}(u,v).
$$

[Nonnegativity](lean:D5/S3/TotalVariation/Metric.total_variation_nonneg) and [the zero criterion](lean:D5/S3/TotalVariation/Metric.total_variation_eq_zero_iff) imply $u=v$, hence $u=q$. Starting from this common initial mass, induction on word length using the undivided transition identity gives agreement of $\rho$ and $\mu$ on all finite suffix cylinders at every integer origin. The cylinder for a length-zero window is the whole space and has mass $1$ under both laws.

The identity $r_t=\mathrm{false}\Longleftrightarrow J_{t+1}=0$ makes each finite relation-bit window a measurable function of a finite suffix window. Equality of suffix cylinders therefore gives equality of all cylinders of the actual Boolean relation paths. [Bilateral Boolean cylinder uniqueness](lean:D5/S3/Observer/ProbabilisticClosure/TrajectoryLaws/TwelveStateGhost.visible_eq_of_cylinders) identifies the pushforward measures on $\mathrm{Bool}^{\mathbb Z}$; the measurable subtype embedding of $X_K$ then gives $\rho=\mu$. Conversely, equality with $\mu$ gives the attainment already proved. This establishes the equality criterion. In the extended-real order, the universal upper bound together with exclusion of equality gives the strict inequality for each $\rho\ne\mu$. This strictness is pointwise in the measure and supplies no common positive entropy gap for all distinct measures.

**The general Parry theorem.** The application above gives the metric entropy bound, attainment, and uniqueness for this bilateral system. The following references address the general finite-type theorem. M. Pollicott et al.'s survey *The mathematical research of William Parry FRS* ([institutional PDF](https://wrap.warwick.ac.uk/id/eprint/682/1/WRAP_pollicott_Parry_research.pdf), §2.3, pp. 323–324; DOI: [10.1017/S0143385708000102](https://doi.org/10.1017/S0143385708000102)) describes the unique intrinsic Markov measure of maximal entropy under a **primitive finite adjacency matrix, that is, irreducibility and aperiodicity**. Aperiodicity alone does not replace irreducibility. This section used that survey; for Parry's 1964 original paper (*Trans. Amer. Math. Soc.* **112**, 55–66; DOI: [10.1090/S0002-9947-1964-0161372-1](https://doi.org/10.1090/S0002-9947-1964-0161372-1)), only bibliographic information was checked, and the original text was not read.

**Abramov's first-return formula: a separate literature result, not formalized in this book.** L. M. Abramov (*Dokl. Akad. Nauk SSSR* **128**, 1959, 647–650) proved that in a probability-preserving ergodic system $(X,\mathcal B,\eta,S)$, for a measurable return set $A\in\mathcal B$ with $\eta(A)>0$, the first-return time $\tau_A(x)=\min\{n\ge1:S^nx\in A\}$ is finite almost everywhere on $A$. With induced map $S_A(x)=S^{\tau_A(x)}x$ and normalized conditional measure $\eta_A(B)=\eta(B\cap A)/\eta(A)$,

$$
h_{\eta_A}(S_A)=\frac{h_\eta(S)}{\eta(A)}.
$$

Both sides must use the same logarithm base. The left side is entropy per return, while $h_\eta(S)$ on the right is entropy per original step. The maximal-entropy application above does not prove this first-return formula or supply an entropy formula for a physical realization, irreversible readout, or finite $p$-adic remainder tree. Applying the literature result to such objects still requires the actual probability-preserving system, return set, and correspondence to be established separately.
:::

::: {.theorem #thm-ch39-p2e-parry-topological-entropy title="Topological Entropy of the Bilateral Parry Shift" lean="D5/S3/TotalVariation/ParryTopologicalEntropy.bilateral_entropy"}
Let $K\ge2$ and equip $\mathrm{Bool}^{\mathbb Z}$ with the product uniformity. Let $X_K$ consist of paths whose every length-$K$ window contains a zero. Write $T$ for the one-step left shift and $\beta_K$ for the order-$K$ d-bonacci Perron root. Use Mathlib's cover entropy on $X_K$. Then

$$
h_{\mathrm{top}}(T,X_K)=\log\beta_K.
$$
:::

::: proof
Appending zeros extends each admissible finite word to a one-sided path. Let $a_n$ count the words of length $n$. The word counts and the powers $\beta_K^n$ obey the same $K$-term recurrence. The initial values give $\beta_K^n\le a_n\le 2^K\beta_K^n$. The limit of $n^{-1}\log a_n$ gives the one-sided topological entropy $\log\beta_K$.

Reading the entire forward tail from any nonpositive integer origin maps the bilateral space onto the same one-sided subshift and intertwines the shifts. Moving the origin to the left includes any prescribed finite set of coordinates. Thus every entourage of the bilateral product uniformity can be controlled by one forward-tail reading, and the two cover entropies agree. The full proof is checked by the Lean kernel.
:::

Complementing bits identifies this model with the finite $S$-gap shift for $S=\{0,\ldots,K-1\}$. The entropy formula then also follows from Ahmadi Dastjerdi and Jangjoo’s entropy function. [Computations on Sofic S-gap Shifts](https://doi.org/10.1007/s12346-013-0096-2)

Dividing by $\log 2$ gives $\log_2\beta_K$ bits per step. Numerical evaluation gives approximately $0.69424$, $0.87915$, and $0.94678$ bits per step at $K=2,3,4$. As $\beta_K\nearrow2$, the value increases to one bit per step.

In the bilateral Parry system above, take the return section to consist of paths that have just read a zero. Every path encounters another zero within $K$ steps. The conditional measure on this section reconstructs the original measure.

::: {.theorem #thm-ch39-p2e-native-parry-first-return title="First Return and Occupation Measure of the Bilateral Parry Source" lean="D5/S3/TotalVariation/ParryFirstReturn.actual_first_return_system"}
Let $K\ge2$. On $X_K$ let $T$ be the left shift and let $J_t$ be the suffix length at time $t$ under the bilateral coding above. Take a coding and probability $\mu$ that satisfy the preceding-zero condition, shift invariance and the suffix-cylinder formula of [@thm-ch39-p2e-native-bilateral-parry-law]. Set $A=\{r:r_{-1}=\mathrm{false}\}$. Then $A=\{J_0=0\}$ and $\mu(A)=1/\operatorname{normalizer}(K)>0$, where $\operatorname{normalizer}(K)=\sum_{j=0}^{K-1}p^jR_j$.

For each $r\in X_K$, let $\tau(r)$ be the least positive integer for which $T^{\tau(r)}r\in A$. It satisfies $1\le\tau(r)\le K$. The map $T_A(r)=T^{\tau(r)}r$ preserves the probability $\mu_A=\mu|_A/\mu(A)$, represented as a measure on $X_K$ supported on $A$. The original probability satisfies the measure identity

$$
\mu=\mu(A)\sum_{i=0}^{K-1}(T^i)_*
  \bigl(\mu_A|_{\{r:\,i<\tau(r)\}}\bigr).
$$
:::

::: proof
The variable $J_0$ counts the consecutive true bits immediately before position $0$, so $J_0=0$ exactly when $r_{-1}=\mathrm{false}$. The one-coordinate suffix cylinder gives the probability of this event. A zero occurs within the next $K$ steps from every position. Partition $A$ by the first-return time. On each part the return map is a fixed iterate of the left shift. To invert it, search the image path backward from index $-2$ and shift the first zero found there to index $-1$. This determines a unique inverse branch, so the images are disjoint and cover $A$. Shift invariance then transfers to the conditional probability.

At level $i$, take the paths in $A$ that have taken $i$ steps without yet returning. Shifting them by $i$ gives exactly the paths with $J_0=i$. Shifting back by $i$ recovers the starting point in $A$, and the preceding-zero condition excludes an intervening return. Thus the mass of every measurable event splits by its value of $J_0$. Multiplying the conditional level contributions by $\mu(A)$ and adding them recovers the original event mass. The full proof is checked by the Lean kernel.
:::

Consider any probability distribution on the same duration alphabet. Dividing its entropy per return by the mean number of original steps puts the entropy in units of nats per step.

::: {.remark #rem-ch39-p2e-parry-duration-entropy-rate title="The Parry Distribution Uniquely Maximizes Entropy per Original Step"}
Let $K\ge2$, $p=\beta_K^{-1}$, and $q_d=p^d$ for $1\le d\le K$. For any probability vector $a=(a_1,\ldots,a_K)$, write $H(a)=-\sum_d a_d\log a_d$ and $\ell(a)=\sum_d d\,a_d$. With natural logarithms and zero contributions at zero probabilities,

$$
D(a\Vert q)=-H(a)-\ell(a)\log p,
\qquad
\frac{H(a)}{\ell(a)}\le-\log p.
$$

Equality holds exactly when $a=q$.

Expand each $a_d\log(a_d/q_d)$ using $\log q_d=d\log p$. At zero probability the contributions vanish directly. The mean duration $\ell(a)$ is at least one. Apply the [finite Gibbs inequality](lean:D5/S3/Divergence/GrandmotherTheorem.kl_divergence_nonneg) and divide by this mean to get the upper bound. The [Gibbs equality criterion](lean:D5/S3/Divergence/GibbsEquality.kl_divergence_eq_zero_iff) gives uniqueness.
:::

::: {.theorem #thm-ch39-p2e-parry-raw-window title="Raw Bit Windows on the Parry Zero Section" lean="D5/S3/TotalVariation/ParryFirstReturn.zero_section_raw_window"}
With the coding and measure of [@thm-ch39-p2e-native-parry-first-return], write $p=\beta_K^{-1}$ and $h_j=\sum_{\ell=1}^{K-j}p^\ell$. Let $v_0,\ldots,v_m\in\{0,\ldots,K-1\}$ start at $v_0=0$ and satisfy $v_{i+1}\in\{0,v_i+1\}$ at every step. Set $w_i=\mathbf{1}_{v_{i+1}\ne 0}$ for $0\le i<m$, with $0$ and $1$ denoting the false and true relation bits. Then

$$
\mu_A\{r:(r_0,\ldots,r_{m-1})=w\}=p^m h_{v_m}.
$$

For $m=0$ the event is the whole path space and $h_0=1$.
:::

::: proof
On $A$, the suffix at position zero is zero. Each successive raw bit either resets the suffix to zero or increments it by one. Starting with $v_0=0$, induction identifies the raw window event on $A$ with the single suffix cylinder $(v_0,\ldots,v_m)$. Dividing its mass by $\mu(A)$ removes the initial suffix mass. The ratios $h_{v_{i+1}}/h_{v_i}$ from the allowed transition probabilities telescope to $h_{v_m}$. Thus an unfinished run at the end of a window retains a suffix weight. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch39-p2e-parry-zero-marginals title="The Zero-Section Law under the Original Shift" lean="D5/S3/TotalVariation/ParrySectionMarginals.section_zero_marginals"}
Use the native bilateral Parry law and its conditional probability $\mu_A$ from [@thm-ch39-p2e-native-parry-first-return]. Write $p=\beta_K^{-1}$. Then

$$
\mu_A\{r:r_0=0\}=p,\qquad
\mu_A\{r:r_1=0\}=2p^2.
$$

The one-step left shift $T$ does not preserve $\mu_A$.
:::

::: proof
The windows $0$, $00$, and $10$ all end at suffix zero. By [@thm-ch39-p2e-parry-raw-window], their conditional masses are $p$, $p^2$, and $p^2$. The windows $00$ and $10$ disjointly exhaust the event $r_1=0$, which is the $T$-preimage of $r_0=0$. Since $p>1/2$, the preimage has strictly larger mass. The full proof is checked by the Lean kernel.
:::

A return orbit records how many steps it takes to read each successive zero. On the zero section, the joint probability of these durations can be computed directly from a suffix cylinder of the original path.

::: {.theorem #thm-ch39-p2e-parry-return-durations title="Joint Distribution of Return Durations in the Bilateral Parry Source" lean="D5/S3/TotalVariation/ParryFirstReturn.return_time_cylinder_probability"}
Use the same $K$, coding and probability $\mu$, zero section $A$, first-return time $\tau$, return map $T_A$, and conditional probability $\mu_A$ as in [@thm-ch39-p2e-native-parry-first-return]. Set $p=\beta_K^{-1}$. For every finite sequence of durations $d_0,\ldots,d_{m-1}\in\{1,\ldots,K\}$,

$$
\mu_A\bigl(\{r\in A:\tau(T_A^i r)=d_i\ \text{for every }0\le i<m\}\bigr)
=\prod_{i=0}^{m-1}p^{d_i}.
$$

For $m=0$ the event is the entire section and the empty product is $1$.
:::

::: proof
A return of duration $d$ traces the suffix sequence $0,1,\ldots,d-1,0$. Its final zero also starts the next return. Joining successive blocks at their common zeros identifies the duration event with one suffix cylinder on the original path. Each allowed transition contributes a factor $p$ times the ratio of the destination and origin weights. The ratios telescope because the initial and final suffixes are both zero. Conditioning divides out the initial cylinder mass $\mu(A)$ and leaves one factor $p^d$ per return. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch39-p2e-iid-return-prefix title="Raw Windows under Independent Return Durations" lean="D5/S3/TotalVariation/ParryReturnPrefix.iid_return_prefix"}
For $K\in\mathbb{N}$, let $X_K$ be the space of bilateral bit paths with a zero in every block of $K$ consecutive positions. Let $\eta$ be a measure on $X_K$ and let $q_d\in[0,\infty]$ for $1\le d\le K$. Write $[w]_0$ for the cylinder fixing the finite word $w$ from coordinate $0$ onward. All other coordinates are free subject to admissibility, including coordinate $-1$. Assume that for every finite list of durations $d_i\in\{1,\ldots,K\}$, the cylinder of the concatenated blocks $1^{d_i-1}0$ has mass $\prod_{i<m}q_{d_i}$. This includes the empty list and its cylinder $X_K$, with empty product $1$. For any such list and $j\in\mathbb{N}$, the extended window has mass

$$
\eta\bigl([1^{d_0-1}0\cdots 1^{d_{m-1}-1}0\,1^j]_0\bigr)
=\left(\prod_{i<m}q_{d_i}\right)\left(\sum_{d>j}q_d\right).
$$

The last sum runs over $1\le d\le K$.
:::

::: proof
The complete durations fix the number of raw steps already read. At the next return origin, the first $j$ bits are true exactly when the next duration is strictly greater than $j$. Partition the window by this next duration. The complete-duration cylinders are disjoint and measurable, and their masses factor by hypothesis. Summing over the next durations gives the formula. The full proof is checked by the Lean kernel.
:::

The duration distribution also determines the entropy of the induced system. One step here is one return and may span several steps of the original shift.

::: {.theorem #thm-ch39-p2e-parry-induced-entropy title="Kolmogorov–Sinai Entropy of the Induced Parry Return Map" lean="D5/S3/TotalVariation/ParryInducedEntropy.actual_return_entropy"}
Under the hypotheses of [@thm-ch39-p2e-native-parry-first-return], let $T_A$ be the actual first-return map on the same zero section, with normalized conditional probability $\mu_A$. Put $p=\beta_K^{-1}$. With natural logarithms,

$$
h_{\mu_A}(T_A)
=-\sum_{d=1}^{K}p^d\log(p^d)
=\frac{-\log p}{\mu(A)}.
$$

The entropy is in nats per return.
:::

::: proof
By [@thm-ch39-p2e-parry-return-durations], the joint entropy of the first $n$ durations is $n$ times the entropy of one duration. The duration partition therefore gives a lower bound on the Kolmogorov–Sinai entropy.

For the upper bound, observe the relation bits within radius $m$ at each of the first $n$ return points. A duration $d$ determines the block $1^{d-1}0$. The $m$ bits before the starting point and the first $n+m$ durations determine all these windows. The initial bits contribute at most $m\log 2$ to the entropy bound. Dividing by $n$ and taking the limit bounds the rate for each fixed window by the entropy of one duration. As the radius increases, the windows generate the measurable structure of the full bilateral path. The same upper bound then applies to the supremum over all finite measurable partitions.

Finally, expand the stationary suffix weights. The term $p^d$ appears exactly $d$ times in the normalizing sum, so $\sum_{d=1}^K d\,p^d=\operatorname{normalizer}(K)=1/\mu(A)$. Substitution of $\log(p^d)=d\log p$ gives the second equality. The full proof is checked by the Lean kernel.
:::

**Rauzy boundary dimension, the linear ceiling in one dimension, and a planar stabilizer construction (`manual derivation`, using `Literature`).** Let $\beta_3>1$ satisfy $\beta_3^3=\beta_3^2+\beta_3+1$, let $\alpha$ be one of its nonreal conjugates, and put $r=|\alpha|=\beta_3^{-1/2}$ by the product of the three roots. Write $\mathcal R=\mathcal R_3$ for the full Tribonacci Rauzy tile and $U_1=\alpha\mathcal R$, $U_2=1+\alpha^2\mathcal R$, $U_3=1+\alpha+\alpha^3\mathcal R$ for its subtiles. Legal addresses forbid runs of $3$ consecutive $1$s. Let $K_i$ be the set of legal tail sums after a run of $i$ digits equal to $1$. In a contact $K_i\cap(K_j+\delta)$, reading legal digits $u,v$ on the two sides updates the carry $\delta$ to $(\delta+v-u)/\alpha$. Each edge has similarity ratio $r$. Legal tail differences have modulus below $4$, so retain carries of modulus at most $4$ and prune states that cannot extend indefinitely. The interface $J=U_1\cap(U_2\cup U_3)$ starts with opposite digits $0,1$ and initial tail carry $1/\alpha$. The exterior boundary comes from contacts with nonzero translates by the lattice $\mathbb Z(\alpha-2)+\mathbb Z(\alpha^2-\alpha-2)$.

Enumerating from the interface seed by the rule above and then identifying address swaps gives a finite graph with $14$ states. Write $(i,j,\delta)$ for $K_i\cap(K_j+\delta)$, which a swap turns into $(j,i,-\delta)$. Put $A=(1,0,\alpha^2-2\alpha)$ and $C=(1,0,\alpha^2-\alpha-2)$. The cyclic strongly connected component has only $7$ states, and its simple directed cycles are $A\to(0,0,2-\alpha)\to C\to A$, $A\to(2,1,\alpha-2)\to(2,0,\alpha^2-\alpha-2)\to A$ and $A\to(2,0,-\alpha^2+2\alpha-1)\to(1,0,\alpha-2)\to C\to A$. They all pass through the vertex $A$ and have lengths $3,3,4$. The component is primitive, with Perron root $\rho$ determined by $\rho^{-3}+\rho^{-3}+\rho^{-4}=1$, or $\rho^4-2\rho-1=0$. The exterior seeds are the $12$ nonzero lattice vectors of modulus at most $4$, of which $6$ survive the pruning. Both the exterior and interface seeds reach that component, so the depth-$m$ path count is $\Theta(\rho^m)$. The exterior dimension is a literature result of Ito–Kimura (1991) and Messaoudi (2000), and F. Durand and A. Messaoudi ([arXiv:0807.3321](https://arxiv.org/abs/0807.3321), introduction) describe both computations and give their references. In the graph-directed framework of Mauldin–Williams (1988), for the dimension equation $\rho r^{D_F}=1$, the covering and lower bounds also follow directly from the separation estimate below. Distinct legal length-$m$ prefixes have distinct real embeddings because the highest differing digit decides their order. Their difference is a nonzero algebraic integer with real modulus at most $\beta_3^m/(\beta_3-1)$. Its field norm then gives projected separation at least $\sqrt{\beta_3-1}\,r^m>\frac{9}{10}r^m$. Each depth-$m$ path gives a cylinder in a ball of radius $4r^m$. A ball of radius $r^m$ meets only a bounded number of ordered prefix pairs by separation on each side, and the ordered pair, recorded in the orientation of the seed, determines the path. The positive Perron weights $w$ assign probability $w_j/(\rho w_i)$ to each edge $i\to j$, giving a path cylinder mass bounded by a constant times $\rho^{-m}$. The mass distribution principle gives the Hausdorff lower bound and the cylinder cover gives the box upper bound. The exterior boundary, $\partial U_1$, and $J$ thus share the same Hausdorff and lower and upper box dimensions, with

$$
D_F=\dim_H(\partial\mathcal R)=\dim_B(\partial\mathcal R)
=\frac{2\log\rho}{\log\beta_3}\approx 1.09336416,\qquad \rho\approx 1.39533699.
$$

**An interval bound for one-dimensional cut-and-project chains (`manual derivation`).** With minimum site separation $a>0$, an interval of length $R$ meets at most $1+R/a$ sites. If each site's Hilbert space has dimension at most $d_{\mathrm{loc}}<\infty$, the reduced entropy is at most $(1+R/a)\log d_{\mathrm{loc}}=O(R)$. As $D_F>1$, this rules out two-sided $R^{D_F}$ entropy scaling on intervals.

**Crossing edges on planar cut-and-project patches (manual derivation).** Let $W_n$ be the legal words of length $n\ge1$ and set

$$
\begin{aligned}
R_n&=r^{-n},\qquad X_n=\left\{\alpha^{-n}\sum_{j=0}^{n-1}d_j\alpha^j:d\in W_n\right\},\\
A_n&=X_n\cap\alpha^{-n}U_1,\qquad B_n=X_n\setminus A_n .
\end{aligned}
$$

The ambient cut-and-project set is the complex projection of the elements of $\mathbb Z[\beta_3]$ with real embedding in $[0,1)$. The patches have separation at least $\frac{9}{10}$. Truncating infinite addresses shows that every point of the scaled tile is within $4$ of $X_n$. The legal word counts start at $1,2,4$ and satisfy the Tribonacci recurrence, so $\beta_3^n\le |X_n|\le 2\beta_3^n$. In the contact graph above, unfold the address swaps into two orientations and use the swap recorded on each edge to track the original order of the addresses. Retain only the edges whose first oriented digit is $0$. Repeated deletion of vertices with no successor exhausts the oriented graph. Swapping the addresses gives the same conclusion for the second oriented digit. Finite zero-padded prefixes therefore avoid the interface, and $A_n$ consists exactly of sites whose first digit is $0$.

Join all distinct sites of $X_n$ at distance at most $8$ to form the proximity graph $G_n$. This rule is the same on every patch and independent of the cut. The disks of radius $9/20$ around a site and all its neighbors have disjoint interiors and fit in a disk of radius $8+9/20$. Thus the degree has a common bound $\Delta\ge1$ independent of $n$. Contact paths of depth $n-1$ from the oriented interface seed give $\Theta(\rho^{n-1})$ distinct crossing prefix pairs. Both endpoints are within $4$ of the same contact point, so each pair is an edge of $G_n$. Conversely, each crossing endpoint in $A_n$ is within $8$ of $\alpha^{-n}\partial U_1$. Cover this boundary by $O(\rho^{n-1})$ disks of radius $4$ and enlarge them to radius $12$. Each enlarged disk contains a bounded number of sites. The degree bound then gives a total of $e_n=\Theta(\rho^{n-1})$ crossing edges. These geometric estimates use the separation bound, the cylinder radius and the contact-path count above, together with the fact that $A_n$ consists exactly of the sites whose first digit is $0$.

**From Bell pairs to graph states (manual derivation).** Take a maximal matching of crossing edges. Each matched edge meets at most $2\Delta-1$ crossing edges, so the matching has $\Theta(e_n)$ edges. Put one qubit at each site, a Bell pair $\Phi=(\lvert00\rangle+\lvert11\rangle)/\sqrt2$ on each matched edge, and $\lvert0\rangle$ at each unmatched site. The complementary projectors to these states act on disjoint blocks. Their sum has this tensor product as its unique ground state, with gap $1$ and entropy $\log 2$ per matched edge. The matching is chosen for the specified cut.

To define a Hamiltonian before choosing any cut, again put one qubit at each site. On every edge of $G_n$, apply a controlled-$Z$ gate, which changes only the sign of $\lvert11\rangle$. Let $U_n$ be their product and write $X_v,Z_v$ for the Pauli operators on site $v$. Then

$$
\begin{aligned}
H_n&=U_n\left[\sum_{v\in X_n}\frac{I-X_v}{2}\right]U_n^\dagger\\
&=\sum_{v\in X_n}\frac{I-X_v\prod_{w\sim v}Z_w}{2}.
\end{aligned}
$$

Each incident gate contributes one $Z_w$ when conjugating $X_v$. Before conjugation the sum has the unique ground state $\lvert+\rangle^{\otimes |X_n|}$, and flipping one site to $\lvert-\rangle$ gives the lowest excitation energy $1$. Hence $H_n$ has the graph state $U_n\lvert+\rangle^{\otimes |X_n|}$ as its unique ground state and gap exactly $1$. Its terms are commuting projectors, each supported on at most $\Delta+1$ sites with support diameter at most $16$.

For any bipartition $A\mid B$, let $M$ be the binary crossing adjacency matrix and $k=\operatorname{rank}_{\mathbb F_2} M$. Gates internal to either side are local unitaries for this cut and can be dropped when computing the entropy. The remaining amplitudes are $2^{-|X_n|/2}(-1)^{x^\mathsf TMy}$ for bit strings $x,y$ on the two sides. Summing over $y$ gives the reduced matrix entry $2^{-|A|}$ when $M^\mathsf T x=M^\mathsf T x'$, and zero otherwise by cancellation of opposite signs. The matrix has $2^k$ constant blocks of size $2^{|A|-k}$, each contributing one eigenvalue $2^{-k}$. Thus $S(\rho_A)=k\log 2$ with natural logarithms. [Hein, Eisert and Briegel, Proposition 3](https://arxiv.org/abs/quant-ph/0307130) and the [binary-rank calculation in Appendix O.2.4](ch39-s05-s08-s04-cuts-and-circuits.md#sec-ch39-s05-s08-s04-cuts-and-circuits)

If the cut crosses $m$ edges, then $k\le m$. Choose $k$ basis rows. Every nonzero column is nonzero in at least one basis row, since those rows span all the rows. They cover at most $k\Delta$ columns, with at most $\Delta$ ones per column. Thus $m\le k\Delta^2$. On $A_n\mid B_n$ the count $e_n=\Theta(\rho^{n-1})$ and the identity $\rho^n=R_n^{D_F}$ give

$$
S(\rho_{A_n})=\Theta(R_n^{D_F}),
$$

with constants independent of $n$. The subtile diameter is comparable to $R_n$ and $D_F>1$, so the entropy grows faster than linearly in the diameter while obeying the bound $S(\rho_A)\le m\log 2$ in terms of the actual crossing edges.

The same $G_n$ also admits a zero-entropy ground state. Put $Q_v=(I-Z_v)/2$, with one term $Q_v$ at each site and one term $Q_uQ_v$ on each edge $uv$. A computational basis string has energy equal to the number of sites set to $1$ plus the number of edges with both ends set to $1$. The unique ground state is the all-zero product state, and a single site set to $1$ has energy $1$, so the gap is again exactly $1$. This cut-independent local rule gives zero entropy on every cut.

**Square-lattice crossings and translation-invariant realizations (`manual derivation`).** Digitize $U_1$ on the full square grid of mesh $h$, assigning boundary sites to either side. The compact Rauzy tile $\mathcal R$ is regular closed with nonempty interior and has an exact three-branch cover. The Jacobian sum $r^2+r^4+r^6=1$ forces the subtile interiors to be disjoint. Since $U_1=\overline{\operatorname{int}U_1}$, an open set disjoint from $\operatorname{int}U_1$ misses $U_1$, so $\operatorname{int}U_j$ lies outside closed $U_1$ for $j=2,3$. [Section 35.6.4](ch39-s05-s04-rauzy-windows.md#sec-ch39-p2e-rauzy)

At each $x\in J$, follow nested similarity cylinders containing $x$ in $U_1$ and a touching $U_j$. The step ratios lie in $[r^3,r]$, so for small $s$ the first cylinders of diameter at most $s$ have diameter greater than $r^3s$. The cylinders place copies of a fixed interior disk of $\mathcal R$ on opposite sides inside $B(x,s)$, each of radius at least $cs$. Choose $s=Ch$ with $cs>h/\sqrt2$. Each disk contains a grid site, and a coordinate-monotone nearest-neighbor path between them stays in $B(x,2s)$ and crosses the cut. The Perron probability on $J$ gives radius-$4s$ balls mass $O(s^{D_F})$. A maximal $4s$-separated set covers $J$ with these balls and thus has $\Omega(s^{-D_F})$ contacts. The balls $B(x,2s)$ are disjoint, yielding distinct crossings. Every crossing meets $\partial U_1$, whose earlier cover at mesh $h$ has $O(h^{-D_F})$ disks of radius $O(h)$. Each disk enlarged by $h$ contains only boundedly many edges. Thus $m=\Theta(h^{-D_F})$ uniformly over grid offsets, rotations, and boundary assignments.

Equivalently, the tile scaled by $1/h$ has this crossing count on the unit grid. On a periodic square grid enclosing the tile with a guard band wider than one lattice step, the crossing edges stay off the seam. The physical sites form the ambient grid, and the digitized cut carries the fractal geometry. With one qubit per site, the commuting five-site graph-state projectors are translates, giving strict translation invariance. The same conjugation gives a unique ground state and gap exactly $1$. The degree-four rank bound gives $m/16\le k\le m$, hence $S=k\log 2=\Theta(h^{-D_F})$. With four directional qubits per site (onsite dimension $16$), pair facing qubits on each nearest-neighbor bond. The uniform Bell-pair complement projectors act on disjoint factors, giving gap $1$ and entropy exactly $m\log 2$. These entropies also hold for finite regions of the infinite grid. The controlled-$Z$ gates fit into four layers by edge direction and parity, so local expectations stabilize on sufficiently large even tori. For the Bell state only the bonds crossing the finite region contribute.

**Commuting two-site terms on square tori (`manual derivation`).** Place one qubit per site on a finite square torus $(\mathbb Z/L\mathbb Z)^2$ with side length $L>2R$. Suppose $H$ has interaction range at most $R$, is invariant under each coordinate unit translation, and is a sum of mutually commuting Hermitian terms supported on at most two sites each. If the ground state is unique, it is a product over sites, with zero reduced entropy across every spatial cut.

Group the original terms by support, summing those on each unordered pair $uv$ into $B_{uv}$ and aggregating the single-site terms at each site. The groups still commute pairwise. Fix the tensor-Pauli basis $P_0=I,P_1=X,P_2=Y,P_3=Z$ throughout the torus. In the unique expansion of $H$, draw an edge $uv$ if any coefficient of $P_a^{(u)}P_b^{(v)}$ with $a,b>0$ is nonzero. Only $B_{uv}$ can contribute these coefficients. The graph is translation invariant because $H$ is. If an edge of displacement $d\ne0$ exists, every $v$ has neighbors $v+d$ and $v-d$. Since $d$ has an integer representative with coordinate magnitudes at most $R$ and $L>2R$, the two neighbors are distinct. If the graph has no edges, $H$ is already a sum of onsite operators and a constant, even if individual two-site terms have canceled. It then has a product eigenbasis.

When the graph has edges, take any two different original bond groups sharing $v$, with $B_{vu}=\sum_{a=0}^3 A_a^{(v)}\otimes P_a^{(u)}$ and $B_{vw}=\sum_{b=0}^3 C_b^{(v)}\otimes P_b^{(w)}$, where $u\ne w$ and the coefficients are Hermitian matrices. Commutativity and linear independence of the tensor-Pauli basis on the two outer sites give

$$
0=[B_{vu},B_{vw}]=\sum_{a,b}[A_a,C_b]^{(v)}\otimes P_a^{(u)}\otimes P_b^{(w)}
\quad\Longrightarrow\quad [A_a,C_b]=0\quad\text{for all }a,b.
$$

Each graph edge has at least one nonscalar coefficient at $v$. Choose such coefficients from two distinct genuine two-body edges. They commute, and a nonscalar two-by-two Hermitian matrix has two distinct eigenvalues, so they share a local eigenbasis. Every original bond group incident on $v$, including groups with no genuine two-body contribution, shares only $v$ with at least one of these two edges. All its coefficients at $v$ are therefore diagonal in this basis. Expanding the commutator of the onsite group with a chosen edge group likewise shows that the onsite group commutes with its nonscalar coefficient and is diagonal in this basis. Choosing these bases at every site makes each bond group commute with the rank-one basis projections at both endpoints, so all groups are diagonal in a common tensor-product basis. The argument uses commutativity of the original decomposition throughout and uses translation invariance only for the coefficient graph of $H$. In either case there is a product eigenbasis, and uniqueness forces the ground state to be one of its vectors up to overall phase. Thus $S(\rho_A)=0$ for every cut $A\mid B$.

Dropping unit translation invariance permits disjoint Bell dimers on an even-sided torus with nonzero entropy across a cylinder cut through dimers. Allowing ground-state degeneracy also permits nonzero entropy in a coherent superposition of the two aligned ground states of a diagonal ferromagnetic Ising model. For the general interaction-algebra structure, see [Bravyi and Vyalyi, Section 5](https://doi.org/10.26421/QIC5.3-2).

**Noncommuting two-site realization on square tori (`manual derivation`, using `Literature`).** On any square torus of even side length $L\ge4$, place one qubit per site and take the nearest-neighbor Hamiltonian

$$
H(g)=-\sum_v Z_v-g\sum_{\langle uv\rangle}X_uX_v.
$$

There exists $g_*>0$ independent of $L$ such that, for each fixed $0<g<g_*$, $H(g)$ has a unique ground state and a uniform positive spectral gap. For every cut $A\mid B$ with $m$ crossing edges, let $\rho_A$ denote the reduced ground state on $A$. Using natural logarithms,

$$
c_gm\le S(\rho_A)\le C_gm,\qquad 0<c_g\le C_g<\infty,
$$

where the constants are independent of both $L$ and the cut. The following manual derivation applies results from four published papers to this model.

Let $N=L^2$ and consider the path $H(sg)$ for $s\in[0,1]$. With $Q_v=(I-Z_v)/2$, write on each translated three-site block $\{v,v+\hat x,v+\hat y\}$

$$
\begin{aligned}
h_v^0&=Q_v+Q_{v+\hat x}+Q_{v+\hat y},\\
\phi_v(s)&=-\tfrac32 sg X_v(X_{v+\hat x}+X_{v+\hat y}),\\
\sum_v(h_v^0+\phi_v(s))&=\tfrac32(H(sg)+NI).
\end{aligned}
$$

Each $h_v^0$ is diagonal in the computational basis, has a unique zero eigenstate, and has local gap $1$. Each site is counted three times and each undirected edge once. The perturbation satisfies $\|\phi_v(s)\|\le3g$. Yarotsky's Theorem 1(1) applies to periodic boxes under the local hypotheses of Eqs. (1)–(2). Take its fixed small-perturbation bounds $\alpha_*,\beta_*>0$, for instance restricting to $0<g<g_*=\min(1/4,\beta_*/6)$. The same local bounds can be used to choose the time step and cluster-expansion decay constant in the proof (Section 2, Eq. (8)), yielding a gap bound for the rescaled Hamiltonians uniform in $s,L$. Multiplying by $2/3$ recovers a uniform positive gap and uniqueness of the ground state along the original path. [Yarotsky, Ground states in relatively bounded quantum perturbations of classical lattice systems](https://arxiv.org/abs/math-ph/0412040v1)

For the lower bound, distribute the energy over the edges as $H(g)=\sum_e h_e$, where $e=uv$ and $h_e=-(Z_u+Z_v)/4-gX_uX_v$. For the Bloch components $x_i,z_i$ of a two-site product state, $1-z_i\ge x_i^2/2$, so

$$
\langle h_e\rangle+\tfrac12
\ge \tfrac18(x_u^2+x_v^2)-gx_ux_v\ge0
\qquad (0<g\le1/4).
$$

By convexity, all separable two-qubit states have energy at least $-1/2$, a threshold attained by the all-zero state. Choose a horizontal perfect matching on the even torus and put each dimer in the ground state of $-Z_u-Z_v-gX_uX_v$. The even-parity block has eigenvalues $\pm\sqrt{4+g^2}$ and the odd-parity block has eigenvalues $\pm g$. The dimer ground state has even parity, so each single-site $X$ expectation vanishes and bonds outside the matching contribute zero interaction energy to this trial product state. The variational principle gives $E_0\le-(N/2)\sqrt{4+g^2}$. The unique ground-state density matrix respects all translations and quarter-turn rotations, so the $h_e$ expectations are equal on all $2N$ edges. Thus every ground-state bond marginal $\rho_e$ satisfies

$$
\operatorname{tr}(h_e\rho_e)\le-\tfrac12-\delta_g,\qquad
\delta_g=\frac{\sqrt{4+g^2}-2}{4}>0.
$$

Let $d_\to(\rho_e,\mathrm{Sep})=\inf_{\sigma\in\mathrm{Sep}}\|\rho_e-\sigma\|_{\mathrm{LOCC}\to}$ be the distance to the two-qubit separable set in the norm of local operations and one-way classical communication (LOCC). Measuring $Z_u$ alone, $Z_v$ alone, or both local $X$ observables and reporting their product gives binary measurements implementable by one-way LOCC. For every separable $\sigma$, the absolute energy difference is therefore at most $(1/2+g)\|\rho_e-\sigma\|_{\mathrm{LOCC}\to}$. The witness gap gives $d_\to\ge\delta_g/(1/2+g)$. Equation (12) (Corollary 1) of the corrected Brandão–Christandl–Yard paper bounds squashed entanglement by $E_{\rm sq}\ge d_\to^2/(16\ln2)$ in bits, yielding $E_{\rm sq}(\rho_e)\ge\delta_g^2/[16(1/2+g)^2]$ in nats. [Faithful Squashed Entanglement, Corollary 1, Eq. (29), and footnote 3](https://arxiv.org/abs/1010.1750v5)

Greedily select a matching $M$ among the $m$ crossing edges. Each selection eliminates at most $7$ edges including itself, since both endpoint degrees are at most $4$. Thus $|M|\ge m/7$. Pure-state normalization of squashed entanglement gives $E_{\rm sq}(A:B)=S(\rho_A)$. Iterating strong superadditivity over the disjoint endpoints of the matching and using nonnegativity on the remaining subsystems yields

$$
S(\rho_A)\ge\sum_{e\in M}E_{\rm sq}(\rho_e)
\ge\frac{\delta_g^2}{112(1/2+g)^2}\,m.
$$

This gives the uniform positive lower-bound constant $c_g$. [Christandl and Winter, Squashed Entanglement, Example 2 and Proposition 4](https://arxiv.org/abs/quant-ph/0308088v3)

For the upper bound, transport the unique ground state from $\lvert0\rangle^{\otimes N}$ along the uniformly gapped path by quasi-adiabatic continuation. Van Acoleyen, Mariën, and Verstraete's Eqs. (16)–(19) decompose its generator into terms $k_v(s,r)$ supported on Manhattan-metric balls of integer radius $r$ centered at sites $v$. The path has uniform bounds on local terms, derivatives, interaction range, and gap, so the filter can be chosen with $\|k_v(s,r)\|\le F_g(r)$, where $F_g$ decays faster than any power and is independent of $s,L,v$. Each ball has at most $b_r=1+2r(r+1)$ sites, since taking coordinates modulo $L$ can only reduce its cardinality. The ball is connected, so if it meets both $A,B$, it contains a crossing edge. For each such edge, the center is within $r$ of its $A$ endpoint. Hence at most $mb_r$ centers contribute to the entropy rate at radius $r$. Terms supported entirely on either side contribute zero. The small incremental entangling bound (Eq. (2)) bounds the absolute rate contributed by each term by $18b_r\log2\,F_g(r)$. Integrating from the product state's zero entropy along $s$ gives

$$
S(\rho_A)\le C_gm,\qquad C_g=18\log2\sum_{r\ge0}b_r^2F_g(r)<\infty.
$$

The sum converges since $b_r^2=O((1+r)^4)$. This ball count applies directly to cuts of arbitrary shape. [Van Acoleyen, Mariën, and Verstraete, Entanglement rates and area laws, Eqs. (2), (16)–(19)](https://arxiv.org/abs/1304.5931v3)

For the digitized Rauzy tile cut above, choose even tori with a sufficient guard band. At fixed sufficiently small $g>0$, $S(\rho_A)=\Theta(h^{-D_F})$. The Hamiltonian is strictly translation invariant, has interaction range $1$, and uses at most two-site terms with one qubit per site. Its genuine two-body coefficient graph is the degree-four nearest-neighbor graph, and every cut with a crossing edge has positive entropy. The preceding commuting obstruction therefore rules out a decomposition into mutually commuting Hermitian terms supported on at most two sites. This establishes the leading power-law order under the noncommuting condition.

<a id="ch39-p2e-ising-weak-cut-expansion"></a>

**Two-term cut entropy at weak coupling (`manual derivation`, using `Literature`).** On the even square tori $L\ge4$ above, let $M$ be the nearest-neighbor crossing matrix of any cut $A\mid B$, with rows in $A$ and columns in $B$. Each undirected crossing edge contributes one entry equal to $1$, and all other entries are $0$. Set $G=MM^{\mathsf T}$, so $\operatorname{Tr}G=m$. There are $g_0\in(0,1)$ and $C<\infty$, independent of $L$ and the cut, such that for every $0<g<g_0$ the ground-state entropy of $H(g)$ in nats satisfies

$$
\left|S(\rho_A)-\frac{g^2}{16}
 \left[m\log\frac{16e}{g^2}-\operatorname{Tr}(G\log G)\right]\right|
 \le C m g^{13/6}\log(1/g).
$$

The function $x\log x$ acts on the spectrum, with $0\log0=0$. If $m=0$, one side is empty and both sides of the bound vanish. Since each row and column has at most four ones, $\|M\|\le4$. Thus $\operatorname{spec}(G)\subset[0,16]$ and $\operatorname{rank}G\le m$, giving $\lvert\operatorname{Tr}(G\log G)\rvert=O(m)$. On all cuts with $m>0$, the ratio $S(\rho_A)/(mg^2\log(1/g))$ tends uniformly to $1/8$. The coefficient of the next term depends on how crossing edges share endpoints.

Let $\Omega=\lvert0\rangle^{\otimes L^2}$ and $H_0=2\sum_v Q_v$. For the constant-depth circuit $U(g)$ constructed below, write $F=U(g)^\dagger(H(g)+L^2 I)U(g)=\sum_v f_v(g)$. Form $f_v$ by conjugating the shifted onsite term $2Q_v$ and the two bond terms from $v$ in the positive coordinate directions. Let $T$ be the sum of the second-degree Taylor polynomials of the $f_v$ at $g=0$. The comparison path is $T+s(F-T)$, $0\le s\le1$. The circuit bounds the support radius and the first three derivatives of each $f_v$ uniformly, so each local term of $F-T$ has norm $O(g^3)$. The following second-order coefficients give the vacuum eigenvector at the initial endpoint $T$.

Let $E$ be the undirected nearest-neighbor edge set, $a_v^\dagger=\lvert1\rangle\langle0\rvert_v$, and $P_{uv}=a_u^\dagger a_v^\dagger-a_u a_v$. Apply a gate $\exp(gP_{uv}/4)$ on each edge $uv$, then apply $\exp(g^2P_{uw}/8)$ for each unordered pair of distinct adjacent edges $uv,vw$. Count pairs with the same outer endpoints and different centers separately. Color the designated edge and three-site path supports so that supports of each color are disjoint. Each support intersects only boundedly many others, so the resulting circuit $U$ has depth independent of $L$.

On a fixed torus, normalize the ground vector and choose its vacuum component positive. Flipping a nonempty site set $D$ costs unperturbed energy $2|D|$. In the eigenvalue equation for $H(g)+L^2I=H_0+gV$, where $V=-\sum_{uv\in E}X_uX_v$, the first-order pair amplitude is $g/4$ per edge and the first-order energy shift vanishes. At second order an ordered edge pair $(e,f)$ contributes $g^2/(8|D|)$ on the nonempty symmetric difference $D=e\triangle f$. An unordered disjoint pair thus gives coefficient $1/16$ on its four flips, and an unordered adjacent pair gives $1/8$ on its two outer flips. Contributions to the same flipped set add. Normalization gives the second-order vacuum coefficient $-|E|/32$. In $U\Omega$, the quadratic term of each edge gate gives $-1/32$, two disjoint first-order gates give $1/16$, and two first-order generators sharing exactly one site give zero when applied in sequence to the vacuum. Each three-site path gate supplies the required $1/8$. The two normalized vectors have identical Taylor coefficients through degree two. Consequently $T\Omega=E_T(g)\Omega$, where $E_T(g)=-|E|g^2/4$ is the degree-two Taylor polynomial of the shifted ground energy. This coefficient comparison uses finite-dimensional perturbation theory on each fixed torus.

After division by two, the unperturbed Hamiltonian of the comparison path is the sum of onsite projectors $\sum_v Q_v$. Its local restrictions have gap $1$, and each local ground projection fixes the interior sites in the vacuum, giving Local-TQO with zero error. The sum of the norms of the fixed-range perturbation terms meeting any one site is $O(g)$ and meet the hypotheses of the gap stability theorem of Michalakis and Zwolak, which allows site-dependent interactions. Interpolating linearly from $H_0$ to any point of the comparison path keeps the same local bound. The low-energy projection therefore retains rank one and stays uniformly separated from the rest of the spectrum. For the finitely many sizes below the theorem's size threshold, Weyl's inequality gives a uniform positive gap after shrinking $g_0$. Along the straight path to $T$, $\Omega$ remains an eigenvector, and its eigenvalue cannot cross the continuously separated ground eigenvalue, so it is the unique ground state of $T$. [Michalakis and Zwolak, Stability of Frustration-Free Hamiltonians, Sections II–IV, Definitions 1, 4, and 5, and Theorem 1](https://arxiv.org/abs/1109.1588)

Conjugating the comparison path by the fixed $U(g)$ gives endpoints with ground vectors $U(g)\Omega$ and the physical ground state. Its $s$ derivative still consists of fixed-radius terms of norm $O(g^3)$. Apply the same gapped spectral-flow filter to each derivative term and localize by taking differences of conditional expectations onto successive balls. This gives generator terms $k_v(s,r)$ supported on Manhattan balls. The uniform gap and finite-range Lieb–Robinson bound give $\|k_v(s,r)\|\le g^3 F_*(r)$ with $F_*$ decaying faster than every power, independently of $s,L,g$. The construction is linear in each local derivative term and the localization bound is proportional to that term's norm. [Bachmann, Michalakis, Nachtergaele, and Sims, Automorphic Equivalence within Gapped Phases of Quantum Lattice Systems, Proposition 2.4, Corollary 2.8, and Lemma 4.7](https://arxiv.org/abs/1102.0842)

By the ball count above, at most $mb_r$ balls at radius $r$ meet both sides, where $b_r=1+2r(r+1)$ bounds the number of sites in a ball. Small incremental entangling bounds the absolute rate from each term by $18b_r\log 2\,\|k_v(s,r)\|$. Integrating in $s$ and summing using $\sum_r b_r^2F_*(r)<\infty$ gives an entropy difference of $O(mg^3)$ between the physical ground state and $U(g)\Omega$. [Van Acoleyen, Mariën, and Verstraete, Entanglement Rates and Area Laws, Eqs. (2) and (16)–(19)](https://arxiv.org/abs/1304.5931v3)

Split layer $j$ into a product $I_j$ of gates internal to either side and a product $C_j$ of crossing gates, using the designated edge or three-site supports. The two products commute. Set $D_j=I_j\cdots I_1$. Moving the internal gates to the output leaves the layers $D_j^\dagger C_jD_j$ in their original order. For a circuit of $d$ layers, the output factor $D_d$ is local to $A\mid B$. Conjugation gives one gate supported on a fixed-radius ball per original crossing gate, with uniform derivative bounds. The conjugates from a single layer still commute, and recoloring their enlarged supports keeps the circuit depth bounded. Each crossing edge or three-site path contains a crossing bond, and each bond belongs to boundedly many such supports. There are therefore $O(m)$ gates left. Each is the identity at $g=0$. Its derivative there is $P_{uv}/4$ for an original edge gate and zero for an original three-site path gate.

In any subcircuit, the past light cone of a site contains boundedly many gates, each at operator-norm distance $O(g)$ from the identity. The probability of finding that site in state $1$ is $O(g^2)$. Single-site dephasing in the computational basis and subadditivity bound the entropy of any fixed-size region by $O(g^2\log(1/g))$. To compare the two output states before and after a gate deletion, conjugate the deleted gate through the later layers. The resulting unitary acts on a fixed-size support $X$, so the two $A\setminus X$ marginals coincide. Araki–Lieb and subadditivity bound the change in the entropy of $A$ by the sum of the two entropies on $A\cap X$. Each deletion therefore costs $O(g^2\log(1/g))$, including along a sequence of deletions.

Take $k=\lfloor g^{-1/6}\rfloor$. For $L>k$, partition each coordinate circle into $\lceil L/k\rceil$ intervals of length at most $k$, and shift each partition uniformly around its circle. Each fixed-radius gate support ball straddles a box seam with probability $O(1/k)$, since the seam density in each direction is at most $2/k$. Some pair of shifts requires deleting only $q_{\rm all}=O(m/k)$ gates, including at most $q_{\rm edge}\le q_{\rm all}$ gates from original crossing edges. All deletions contribute to the entropy comparison, while only these edge gates enter the first-order matrix. For $L\le k$, use the whole torus as one box and keep every gate. The surviving state factors over boxes, with the sites outside the retained supports still in the vacuum. In active box $i$, let $n_i$ be the number of sites in the union of the enlarged supports of its retained conjugated gates. Then $1\le n_i\le k^2$ and $\sum_i n_i=O(m)$, since each retained gate has bounded support size.

In box $i$, let $M_i$ be the crossing matrix of the retained original edge gates, $G_i=M_iM_i^{\mathsf T}$, and $m_i=\operatorname{Tr}G_i\le2n_i$. Put $\alpha=g^2/16$. A single crossing flip puts one excitation on each side, giving the first-order vector and the normalized reference state

$$
\eta_i=\frac14\sum_{uv\ {\rm retained}}\lvert u,v\rangle,\qquad
\phi_i=\frac{\Omega_i+g\eta_i}{\sqrt{1+\alpha m_i}},
$$

where $\lvert u,v\rangle$ has one flip at $u\in A$ and one at $v\in B$, and the sum is over retained original crossing edge gates. Bounded local gate multiplicity gives $O(n_i)$ gates in the box. The product rule bounds the operator norm of the circuit's second derivative by $O(n_i^2)$. Its output lies at vector distance at most $\delta_i=O(g^2n_i^2)$ from $\phi_i$, including the $O(g^2m_i)$ change from normalizing the reference vector.

The Schmidt coefficients of $\phi_i$ come from the vacuum block and the block with one excitation on each side. The former gives the largest coefficient $(1+\alpha m_i)^{-1/2}$ because $\|M_i\|\le4$ and $g<1$. The latter gives the singular values of $M_i$ multiplied by $\sqrt{\alpha/(1+\alpha m_i)}$. By von Neumann's trace inequality, the ordered singular-value lists of the two coefficient matrices have $\ell^2$ distance at most their Frobenius distance, here at most $\delta_i$. After squaring and omitting the largest entry of each list, Cauchy–Schwarz bounds the $\ell^1$ difference by $\delta_i(2\sqrt{\alpha m_i}+\delta_i)$. The two full probability lists sum to $1$, so their total variation distance $t_i$ is at most this same bound. Since $gn_i^{3/2}\le gk^3\le g^{1/2}$, we have $t_i=O(g^3 n_i^{5/2})$. A maximal coupling of the two lists on at most $2^{n_i}$ labels, conditioning on whether the labels differ, bounds the entropy difference by $h_2(t_i)+t_i n_i\log2$, with $h_2$ the binary entropy. This is $O(g^3 n_i^{7/2}\log(1/g))$.

Summing the reference probabilities gives the exact entropy

$$
S((\phi_i)_A)=
 \log(1+\alpha m_i)-\frac{\alpha}{1+\alpha m_i}
 \operatorname{Tr}\bigl(G_i\log(\alpha G_i)\bigr).
$$

On $[0,16]$, $x\log x$ is bounded and $\operatorname{rank}G_i\le m_i$. Expanding the vacuum normalization in this formula gives $\alpha[m_i\log(e/\alpha)-\operatorname{Tr}(G_i\log G_i)]$ with error $O(g^4 n_i^2\log(1/g))$. Adding the state and reference entropy errors over boxes and using $\sum_i n_i=O(m)$ gives $O(m(g^3k^5+g^4k^2)\log(1/g))$.

Restore the zero rows and columns to the direct sum of the $M_i$, obtaining a matrix $M'$ of the same dimensions as $M$. If $q=q_{\rm edge}$ original crossing edge gates were deleted, then $m-\operatorname{Tr}(M'M'^{\mathsf T})=q$ and $\operatorname{rank}(M-M')\le q$. The Gram matrices differ by a matrix of rank at most $2q$. The min–max principle bounds the difference in their eigenvalue counts above any threshold by $2q$. Integrate these count differences against $1+\log x$ for $0<x\le16$. Since $\int_0^{16}|1+\log x|\,dx<\infty$, the two traces of $x\log x$ differ by $O(q)$. Restoring $M$ changes the entropy formula by $O(qg^2\log(1/g))$. Combining this with the gate deletions and the spectral-flow error proves the bound, since $q=O(m/k)$ and $g^3k^5=O(g^{13/6})$.

The leading term comes from the single-bond flip amplitude $g/4$. Flips sharing an endpoint contribute to the same local excitation, so the next term depends on the real singular spectrum of the crossing matrix. For example, on the $L=4$ torus, two adjacent columns give $G=I_8$, and the two-site set $\{(0,0),(2,2)\}$ gives $G=4I_2$. Both cuts cross eight bonds. The column cut has greater entropy by $g^2\log2+O(g^{13/6}\log(1/g))$.

For the digitized Rauzy cut above, $m(h)=\Theta(h^{-D_F})$. The $g^2\log(1/g)$ term has coefficient $1/8$ per crossing bond, while the full $g^2$ term depends on how the crossings connect. For a specified digitization, convergence of $h^{D_F}\operatorname{Tr}(G_h^p)$ for every integer $p\ge1$ would give convergence of both weak-coupling coefficients after multiplication by $h^{D_F}$. The trace $\operatorname{Tr}(G_h^p)$ counts closed walks of length $2p$ starting in $A$ and alternating between sides. Approximate $x\log x$ uniformly on $[0,16]$ by polynomials vanishing at zero. The trace error is at most the approximation error times $\operatorname{rank}G_h\le m(h)$, and $h^{D_F}m(h)$ is bounded. The uniform remainder at fixed positive $g$ still has order $O(g^{13/6}\log(1/g)\,h^{-D_F})$. To distinguish different limiting values of the normalized entropy, one needs a geometric separation larger than that error. The rotating phases of the Rauzy cut give such a separation. [Appendix O.2.2.1](ch39-s05-s08-s02-s01-rauzy-cut-phases.md)

::: {.problem #prob-ch39-p2e-fractal-horizon title="Open Problem: Rauzy Fractal-Horizon Entanglement Scaling in Pisot Cut-and-Project Quantum Many-Body Systems"}
**Remaining questions (`OPEN`).** For the directional Bell-pair model and for the one-qubit Ising model at every sufficiently small fixed positive coupling, the normalized entropy admits different subsequential limits at each fixed grid orientation. On suitably adjusted mesh sequences this holds for every offset and boundary assignment. On the exact geometric meshes the oscillation holds for the translation average and a positive-measure set of fixed relative offsets. The construction is given in [Appendix O.2.2.1](ch39-s05-s08-s02-s01-rauzy-cut-phases.md). Which other realizations have a definite leading entropy coefficient? For the strictly translation-invariant, one-qubit-per-site noncommuting two-site model with unique ground state above, the leading power-law order is established for sufficiently small fixed positive coupling. Use dyadic tori enclosing the tile with a fixed positive physical guard. At every fixed grid orientation and sufficiently small fixed $g>0$, subtract the complete phase-dependent leading term from the mesh-cell mean entropy. Along $h=|\alpha|^{n+1}$, the remainder divided by $h^{-d_\lambda}$ has positive limsup and negative liminf, with $d_\lambda=\log|\lambda|/\log(1/|\alpha|)\approx0.67625$. The correction at a prescribed offset or with a one-step guard remains open. [Appendix O.2.2.2](ch39-s05-s08-s02-s02-rauzy-ising-subleading.md)

Appendix O.2.6 gives an area-law bound at strong-$C$ filling and a uniform logarithmic interval entropy bound [@rem-ch39-p2e-tribonacci-log-interval-entropy] at half filling ($\mu=0$) in the actual even Tribonacci open chain. At half filling, the half-lengths $n$ for which the midpoint entropy of the $2n$-site chain exceeds any fixed threshold have natural density one, uniformly over starts. [@rem-ch39-p2e-tribonacci-half-filled-interval] At typical half-lengths the midpoint entropy has logarithmic order. [@rem-ch39-p2e-tribonacci-typical-midpoint-order] Stationary moments determine its leading coefficient. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] Five scalar fractional-linear maps give a convergent evaluation with a geometric error bound. Does the coefficient have a finite elementary expression? [Appendix O.2.7.1](ch39-s05-s08-s07-s01-midpoint-coefficient.md) At every start there are infinitely many half-lengths with bounded midpoint entropy. [@rem-ch39-p2e-tribonacci-bounded-midpoints] At the limiting particle densities $1-\beta^{-1}$ and $\beta^{-1}$, the $B,C$-dimer filling and its particle–hole partner give an interval entropy of $\log 2$ per split dimer, with a sharp $O(\rho^2\log(1/\rho))$ error uniform in chain length, starting site, and contiguous interval as $\rho\downarrow0$. [Appendix O.2.6](ch39-s05-s08-s06-open-chain-spectrum.md#sec-ch39-s05-s08-s06-open-chain-spectrum) At every fixed $0<\rho<1$, the interval entropy at these two particle counts is uniformly bounded over all finite open chains. [Appendix O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) Whenever the chemical potential lies in a bulk gap, the interval entropy at every particle number has a uniform bound depending only on the gap distance and on the particle-number offset. [Appendix O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) At the remaining fillings, whose chemical potential lies in the bulk spectrum and which include every rational density other than $1/2$, does the interval entropy also grow at most logarithmically, and how does the leading coefficient depend on the density and on $\rho$? Polynomial growth of the transfer-matrix norms at that energy already gives a logarithmic bound; at $\rho=1/2$ the supertile norms are proved bounded at one energy $\mu^*\approx-0.49941$ of the bulk spectrum (`manual derivation` / `NUM`), which floating-point counts suggest is not the Fermi energy of a rational density. [Appendix O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) The two pair-block bulk gaps with IDS $\beta^{-3}+\beta^{-5}$ and $\beta^{-2}+\beta^{-3}-\beta^{-5}$, together with their chiral mirror images, are proved open for every $0<\rho<1$ (`manual derivation` / `NUM`). [Appendix O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) Apart from the dimer gap and these four, which bulk gaps are open for all $0<\rho<1$? More is known near $\rho=1$. Write $\nu\in\mathbb Z[\beta]\cap(0,1)$ as $\nu\equiv a\beta^{-1}+b\beta^{-2}\pmod1$ with $a,b\in\mathbb Z$. Every $\nu$ with $\lvert a\rvert,\lvert b\rvert\le10^4$ gives a bulk gap with IDS $\nu$ once $\rho$ is close enough to $1$, with a threshold that depends on $\nu$; among the $\nu$ with $\lvert a\rvert,\lvert b\rvert\le R$, the proportion with this property tends to one as $R\to\infty$ (`manual derivation` / `NUM`). [Appendix O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) Does every $\nu\in\mathbb Z[\beta]\cap(0,1)$ have this property? Can such scaling occur for general anisotropic Pisot acceptance windows with $K\ge4$? For a given spatial cut, what further conditions characterize failure of the codimension-one area law in Euclidean scale?
:::
