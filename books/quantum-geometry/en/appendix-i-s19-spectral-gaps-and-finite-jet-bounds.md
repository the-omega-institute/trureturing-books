# I.19 Random-Matching Spectral Gaps, Finite-Jet Observable Leakage, and Bogoliubov Block Spectra {#sec-appendix-i-19}

This section brings together three groups of operator-spectral inequalities and exact algebraic certificates: Section I.19.1 derives a conditional Loewner-order upper bound for random-matching projection averaging from Alon–Puder $k$-subset bounds together with subnormalized occupation-block clipping; Section I.19.2 establishes an exact order-19 finite-jet cutoff for four-dimensional observable-algebra reversal asymmetry alongside an explicit zero-nested-radical $4 \times 4$ traceless Hermitian witness; and Section I.19.3 proves exact spectral, scalar-crossing, threshold-minimum, and quartic completing-square bounds for the explicit $2 \times 2$ real symmetric Bogoliubov model blocks associated with Hopf-soliton stability on $S^3$.

## I.19.1 Conditional Random-Matching Loewner Bound and Subnormalized Block Clipping {#sec-appendix-i-19-1}

In a finite-dimensional complex matrix algebra, let $(P_B)$ be a family of orthogonal projections indexed by finite subsets $B \subseteq \alpha$ ($P_B^\dagger = P_B$, $P_B^2 = P_B$) that commute on disjoint subsets ($A \cap B = \varnothing \Rightarrow P_A P_B = P_B P_A$). Denote by $\operatorname{subsetAvg}(P, k, S)$ the uniform average of $P_B$ over all $k$-element subsets $B \subseteq S$ (taken as $0$ when $k > |S|$), by

$$
g_k(n) = \frac{(n + 1)\,k(k - 1)}{(k + 1)\,n(n - 1)}
$$

the Alon–Puder rational gap function (evaluating to $0$ at $n \in \{0, 1\}$ under real division by zero), and by $N_S$ the recursively defined random-matching average: $N_S = I$ when $|S| < 2$, and

$$
N_S = \frac{1}{\binom{|S|}{2}} \sum_{e \subseteq S,\; |e| = 2} P_e N_{S \setminus e}
$$

when $|S| \ge 2$.

::: {.theorem #thm-appi-19-kac-matching-loewner lean="D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.random_matching_uniform_spectral_gap" title="Conditional Loewner-Order Bound for Random-Matching Averaging"}
Suppose the orthogonal projections $P_B$ commute on disjoint subsets and satisfy the Alon–Puder Loewner bound

$$
\operatorname{subsetAvg}(P, k, T) \preceq \bigl(1 - g_k(|T|)\bigr)(I - P_T) + P_T
$$

at $k = 2$ and $k = |T| - 2$ for every finite even set $T$ with $|T| \ge 4$. Then for every finite even set $S$ with $d = |S| \ge 2$,

$$
N_S \preceq \left(\frac{3}{4} - \frac{1}{d(d - 1)^2}\right)(I - P_S) + P_S.
$$
:::

::: proof
Proceed by strong induction on the even cardinality $d = |S|$. For each $2$-element subset $e \subseteq S$, disjoint commutation between $P_e$ and $N_{S \setminus e}$ combines with the inductive bound $N_{S \setminus e} \preceq \frac{3}{4}(I - P_{S \setminus e}) + P_{S \setminus e}$ to bound $P_e N_{S \setminus e}$ by $\frac{3}{4} P_e + \frac{1}{4} P_e P_{S \setminus e}$. Averaging over all pairs $e$, applying the assumed Alon–Puder bounds at $k = 2$ and $k = d - 2$, and substituting the exact rational identity $\frac{3}{4} g_2(d) + \frac{1}{4} g_{d-2}(d) = \frac{1}{4} + \frac{1}{d(d - 1)^2}$ (see [`alonPuder_matching_gap_identity`](lean:D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.alonPuder_matching_gap_identity)) yields the Loewner bound. The full proof is checked by the Lean kernel.
:::

For a finite family of positive semidefinite complex matrices $(\sigma_a)_{a \in \Gamma}$ and threshold $\mathrm{cap} \ge 0$, define the clipping weight $\theta(p, \mathrm{cap}) = 1$ for $p \le 0$ and $\theta(p, \mathrm{cap}) = \min(1, \mathrm{cap}/p)$ for $p > 0$, and set $\tau_a = \theta(\operatorname{Re}\operatorname{Tr}\sigma_a, \mathrm{cap})\,\sigma_a$.

::: {.theorem #thm-appi-19-subnormalized-block-clipping lean="D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.subnormalized_block_clipping" title="Subnormalized Occupation-Block Clipping and Hilbert–Schmidt Bound"}
Let $(\sigma_a)_{a \in \Gamma}$ be positive semidefinite complex matrices with unit total trace $\sum_{a \in \Gamma} \operatorname{Re}\operatorname{Tr}(\sigma_a) = 1$, and let $\mathrm{cap} \ge 0$. Then the clipped blocks $(\tau_a)_{a \in \Gamma}$ satisfy:

1. $0 \preceq \tau_a \preceq \sigma_a$ for every $a \in \Gamma$;
2. The exact removed trace mass equals $\sum_{a \in \Gamma} \operatorname{Re}\operatorname{Tr}(\sigma_a - \tau_a) = \sum_{a \in \Gamma} \max\bigl(\operatorname{Re}\operatorname{Tr}(\sigma_a) - \mathrm{cap},\, 0\bigr)$;
3. The squared Hilbert–Schmidt norm sum obeys $\sum_{a \in \Gamma} \operatorname{Re}\operatorname{Tr}(\tau_a^2) \le \mathrm{cap}$.
:::

::: proof
Because every scaling weight lies in $[0, 1]$, operator domination $0 \preceq \tau_a \preceq \sigma_a$ and the removed-trace identity hold blockwise. Nonnegativity of eigenvalues yields $\operatorname{Re}\operatorname{Tr}(\tau_a^2) \le (\operatorname{Re}\operatorname{Tr}\tau_a)^2 \le \mathrm{cap}\cdot\operatorname{Re}\operatorname{Tr}\tau_a$, and summing over $a \in \Gamma$ against total trace at most $1$ gives the $\mathrm{cap}$ bound (paired with the fiber-excess transfer lemma [`fiber_excess_le_marginal_excess`](lean:D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.fiber_excess_le_marginal_excess) to pull block excess back to marginal weights). The full proof is checked by the Lean kernel.
:::

## I.19.2 Order-19 Finite-Jet Cutoff and Explicit 4×4 Hermitian Witness {#sec-appendix-i-19-2}

Consider the factored four-dimensional observable-algebra reversal asymmetry $4\Delta(t) = \zeta(t)\,D(t)$. Let a complex moment sequence $(a_n)_{n \in \mathbb{N}}$ satisfy the real traceless degree-four Cayley–Hamilton recurrence `SatisfiesCH4`:

$$
a_0 = 0, \qquad a_n = -e_2 a_{n-2} + e_3 a_{n-3} - e_4 a_{n-4} \qquad (n \ge 4,\; e_2, e_3, e_4 \in \mathbb{R}),
$$

with odd off-diagonal asymmetry Taylor coefficients $\zeta_m = \operatorname{zetaCoeff}(a, m)$ (at degree $2m + 1$). For four real eigenvalues $\lambda \in \mathbb{R}^4$ and weights $p, q \in \mathbb{R}^4$, define the even Bohr-gap diagonal imbalance moment

$$
D_k(\lambda, p, q) = 2 \sum_{0 \le i < j \le 3} (p_i p_j - q_i q_j)(\lambda_i - \lambda_j)^{2k},
$$

and the degree-$(2N+1)$ odd Cauchy-product coefficient

$$
\Delta_N^{\mathrm{odd}} = \frac{1}{4}\sum_{m=1}^{N-1} \zeta_m \cdot \frac{(-1)^{N - m - 1}}{(2(N - m))!}\,D_{N - m}(\lambda, p, q).
$$

::: {.theorem #thm-appi-19-order19-cutoff lean="D5/S3/Quantum/Thermal/ObservableLeakageOrder19Cutoff.order19_finite_jet_cutoff" title="Order-19 Finite-Jet Cutoff for Four-Dimensional Observable-Algebra Leakage"}
If $(a_n)$ satisfies the real traceless degree-four Cayley–Hamilton recurrence `SatisfiesCH4` $(e_2, e_3, e_4)$ and $\Delta_N^{\mathrm{odd}} = 0$ for every $1 \le N \le 9$ (odd orders $3$ through $19$), then $\Delta_N^{\mathrm{odd}} = 0$ for every $N \in \mathbb{N}$.
:::

::: proof
On the off-diagonal side, [`zetaCoeff_all_zero_of_three_five_seven`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Cutoff.zetaCoeff_all_zero_of_three_five_seven) shows that $\zeta_1 = \zeta_2 = \zeta_3 = 0$ forces $\zeta_m = 0$ for all $m$. On the diagonal side, the degree-six annihilator of the six squared Bohr gaps yields [`diagGapMoment_all_zero_of_first_six`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Cutoff.diagGapMoment_all_zero_of_first_six), forcing $D_k = 0$ for all $k \ge 1$ once $D_1 = \cdots = D_6 = 0$. If neither factor vanished identically, their least nonzero indices $m_0 \in \{1, 2, 3\}$ and $k_0 \in \{1, \dots, 6\}$ would produce a nonzero Cauchy-product coefficient at $N_0 = m_0 + k_0 \le 9$, contradicting vanishing through order $19$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-19-order19-witness lean="D5/S3/Quantum/Thermal/ObservableLeakageOrder19Witness.ord19_witness_certificate" title="Exact Order-19 Certificate for the Explicit Zero-Nested-Radical 4×4 Hermitian Matrix"}
There exists an explicit $4 \times 4$ complex matrix $H_{\mathrm{ord19}}$ with only unnested rational square-root entries (see [`H_ord19`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Witness.H_ord19)) satisfying:

1. $H_{\mathrm{ord19}}^\dagger = H_{\mathrm{ord19}}$, $\operatorname{Tr}(H_{\mathrm{ord19}}) = 0$, and $H_{\mathrm{ord19}}^4 - 4400 H_{\mathrm{ord19}}^2 - 5280 H_{\mathrm{ord19}} + 1522224 I_4 = 0$;
2. The off-diagonal moments $a_n = (H_{\mathrm{ord19}}^n)_{01}$ obey `SatisfiesCH4` $(-4400, 5280, 1522224)$, with $\zeta_m = 0$ for $m \in \{0, 1, 2\}$ and exact order-7 value $\zeta_3 = -\frac{2560}{3}\sqrt{7341026}$;
3. The diagonal power real parts $\operatorname{Re}(H_{\mathrm{ord19}}^n)_{11}$ and $\operatorname{Re}(H_{\mathrm{ord19}}^n)_{00}$ obey the integer recurrence $x_{n+4} = 4400 x_{n+2} + 5280 x_{n+1} - 1522224 x_n$ with initial quadruples $(1, 11, 396, 4516)$ and $(1, -13, 444, -7772)$, whose diagonal imbalance Taylor coefficients vanish for $k = 1, \dots, 5$ and equal $-\frac{12419686400}{7}$ at $k = 6$ (order $12$);
4. The resulting matrix odd Cauchy-product coefficients vanish for all $1 \le N \le 8$ (odd orders $3$ through $17$) and equal exactly $\frac{7948599296000}{21}\sqrt{7341026}$ at $N = 9$ (order $19$).
:::

::: proof
Row-by-row matrix multiplication certifies Hermiticity, tracelessness, and the integer quartic annihilator of $H_{\mathrm{ord19}}$, inducing the four-term linear recurrence for every matrix entry; exact rational and radical evaluation of the finite Taylor and Cauchy-product sums then verifies all vanishing orders and the exact order-19 value (and immediately yields existential sharpness of the order-7 off-diagonal cutoff in [`exists_order7_ch4_sharpness`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Witness.exists_order7_ch4_sharpness)). The full proof is checked by the Lean kernel.
:::

## I.19.3 Exact 2×2 Bogoliubov Block Spectrum, Scalar Crossing, and Quartic Certificate {#sec-appendix-i-19-3}

The following theorems formalize the explicit algebraic model blocks, scalar branches, and quartic functional associated with Hopf-soliton stability on $S^3$ (taken directly as algebraic definitions without deriving the continuum PDE Hessian or Peter–Weyl decomposition on $S^3$). For doubled spin $n = 2j \in \mathbb{N}$, doubled magnetic shift $\ell = 2(m - 1) = 2k \in \mathbb{N}$, and real coupling $\kappa \in \mathbb{R}$, set $J = \frac{n}{2}\left(\frac{n}{2} + 1\right)$, half-trace $T = (1 + \kappa)J - 2 + \kappa k^2$, discriminant radicand $R = \kappa^2(J - k^2)^2 + 4(1 - \kappa)k^2$, normalized $2 \times 2$ real symmetric block

$$
\widetilde{M}(n, \ell; \kappa) = \begin{pmatrix} T + (\kappa - 2)k & -\kappa\sqrt{(J - k^2)^2 - k^2} \\ -\kappa\sqrt{(J - k^2)^2 - k^2} & T - (\kappa - 2)k \end{pmatrix},
$$

scaled branches $\lambda_\mp(n, \ell; \kappa) = 8(T \mp \sqrt{R})$, self-paired scalar branch $E_{\mathrm{sd}}(j) = 8(j(j + 1) - 2)$ on integer indices $j \in \mathbb{N}$, conformal scalar branch $E_{\mathrm{conf}}(\kappa) = 4\kappa - 2$, and critical quartic functional

$$
C_4(\alpha, \beta, q_\perp) = \frac{7}{12} - \frac{1}{3}\alpha - \frac{1}{8}\beta + \frac{1}{16}\alpha^2 + \frac{1}{24}\beta^2 + q_\perp.
$$

::: {.theorem #thm-appi-19-bogoliubov-trace-det lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.bogoliubovMatrix_trace_det" title="Symmetry, Trace, Determinant, and Scaled Vieta Identities on the Exact Reality Domain"}
For all natural numbers $n, \ell$ satisfying the exact reality condition $\ell \neq n + 1$ and every $\kappa \in \mathbb{R}$, the matrix $\widetilde{M}(n, \ell; \kappa)$ is symmetric and satisfies

$$
\begin{aligned}
\operatorname{Tr}\widetilde{M}(n, \ell; \kappa) &= 2T, & \det\widetilde{M}(n, \ell; \kappa) &= T^2 - R, \\
\lambda_-(n, \ell; \kappa) + \lambda_+(n, \ell; \kappa) &= 8\operatorname{Tr}\widetilde{M}(n, \ell; \kappa), & \lambda_-(n, \ell; \kappa)\,\lambda_+(n, \ell; \kappa) &= 64\det\widetilde{M}(n, \ell; \kappa).
\end{aligned}
$$
:::

::: proof
The off-diagonal radicand factors exactly as $(J - k^2)^2 - k^2 = \frac{1}{16}(n - \ell)(n + 2 - \ell)(n + \ell)(n + \ell + 2)$, which is nonnegative precisely when $\ell \neq n + 1$; this implies $R \ge 0$ and eliminates both square roots in the determinant and Vieta product (with the explicit quadratic determinant expansion in $\kappa$ given by [`bogoliubovDet_eq_quadratic`](lean:D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.bogoliubovDet_eq_quadratic)). The full proof is checked by the Lean kernel.
:::

Under the doubled-index encoding, physical $SU(2)$ Peter–Weyl modes satisfy both the highest-weight bound $\ell + 2 \le n$ ($m \le j$) and the parity constraint $n \equiv \ell \pmod 2$; the next two theorems hold on the parity-relaxed highest-weight algebraic supersets.

::: {.theorem #thm-appi-19-bogoliubov-lower-pos lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.bogoliubovLower_pos" title="Strict Positivity and Positive Definiteness on the Highest-Weight Domain"}
For all natural numbers $n \ge 3$ and $\ell + 2 \le n$, and every $\kappa \ge 0$, we have $\lambda_-(n, \ell; \kappa) > 0$ and $v^\top \bigl(8\widetilde{M}(n, \ell; \kappa)\bigr) v > 0$ for every nonzero $v \in \mathbb{R}^2$.
:::

::: proof
On $n \ge 3$, $\ell + 2 \le n$, one has $J \ge 15/4$ and $J - 2 - 2k \ge 3/4 > 0$, making $T > 0$ and every coefficient in the quadratic determinant expansion nonnegative with strictly positive constant term for all $\kappa \ge 0$. Thus $\det\widetilde{M} > 0$ and $\lambda_- > 0$; completing the square against the strictly positive top-left entry $\widetilde{M}_{00} > 0$ yields strict positive definiteness on $\mathbb{R}^2 \setminus \{0\}$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-19-bogoliubov-paired-gap lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.paired_mode_gt_spectral_gap" title="Paired Lower Branches Strictly Exceed the Conformal Scalar Branch"}
For all natural numbers $\ell \ge 1$ and $\ell + 2 \le n$, and every $\kappa \ge 0$,

$$
E_{\mathrm{conf}}(\kappa) = 4\kappa - 2 < \lambda_-(n, \ell; \kappa).
$$
:::

::: proof
Splitting into $\kappa \ge 1$ (where $\sqrt{R} \le \kappa(J - k^2)$) and $0 \le \kappa \le 1$ (where $\sqrt{R} \le \kappa(J - k^2) + 2k$) and combining with $J \ge 15/4$, $k \ge 1/2$, and $J - 2 - 2k \ge 3/4$ gives $8(T - \sqrt{R}) > 4\kappa - 2$ throughout $\kappa \ge 0$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-19-scalar-crossing lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.nine_fold_level_crossing" title="Exact Scalar Level Crossing at κ = 17/2"}
For every $\kappa \in \mathbb{R}$, $E_{\mathrm{sd}}(2) = 32$, every natural number $j \in \mathbb{N}$ with $j \ge 2$ obeys $E_{\mathrm{sd}}(j) \ge 32$, and

$$
E_{\mathrm{conf}}(\kappa) = E_{\mathrm{sd}}(2) \iff \kappa = \frac{17}{2}.
$$
:::

::: proof
Direct evaluation of $E_{\mathrm{sd}}(j) = 8(j(j+1) - 2)$ and $E_{\mathrm{conf}}(\kappa) = 4\kappa - 2$ verifies the monotonicity lower bound and the unique linear crossing at $\kappa = 17/2$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-19-threshold-first-positive lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.threshold_first_positive_eigenvalue" title="First Paired Positive Eigenvalue at κ = 1/2 and Sharp Uniform Lower Bound for n ≥ 4"}
At $\kappa = 1/2$:

1. $\lambda_-(3, 1; 1/2) = 30 - 2\sqrt{57} > 0$;
2. $\lambda_-(4, 0; 1/2) = 32$, and $\lambda_-(n, \ell; 1/2) \ge 32$ for every natural $n \ge 4$ and every natural $\ell \in \mathbb{N}$ (in particular $30 - 2\sqrt{57} < 32 \le \lambda_-(n, \ell; 1/2)$).
:::

::: proof
Direct radical evaluation certifies $(3, 1)$ and $(4, 0)$, while the exact polynomial identity $(T - 4)^2 - R = 2(J - 6)(J - 3) + 2(J - 4)k^2$ implies $\sqrt{R} \le T - 4$, hence $\lambda_- \ge 32$, for all $n \ge 4$ ($J \ge 6$) and all $\ell \in \mathbb{N}$, with equality attained at $(4, 0)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-19-quartic-certificate lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.hopf_quartic_completing_square_certificate" title="Exact Completing-Square Minimum and Benchmark Ratios of the Critical Quartic Functional"}
For all $\alpha, \beta, q_\perp \in \mathbb{R}$,

$$
C_4(\alpha, \beta, q_\perp) = \frac{13}{288} + \frac{1}{16}\left(\alpha - \frac{8}{3}\right)^2 + \frac{1}{24}\left(\beta - \frac{3}{2}\right)^2 + q_\perp.
$$

Whenever $q_\perp \ge 0$, we have $C_4(\alpha, \beta, q_\perp) \ge 13/288$ with equality if and only if $(\alpha, \beta, q_\perp) = (8/3, 3/2, 0)$, and the benchmark-to-minimum ratios satisfy

$$
\frac{C_4(3, 1, 0)}{C_4(8/3, 3/2, 0)} = \frac{18}{13}, \qquad \frac{C_4(3, 3/2, 0)}{C_4(8/3, 3/2, 0)} = \frac{15}{13}.
$$
:::

::: proof
Completing the square yields the nonnegative decomposition, the attained minimum $13/288$, and uniqueness of the minimizer $(8/3, 3/2, 0)$; rational evaluation at $(3, 1, 0)$ and $(3, 3/2, 0)$ gives the exact ratios $18/13$ and $15/13$. The full proof is checked by the Lean kernel.
:::
