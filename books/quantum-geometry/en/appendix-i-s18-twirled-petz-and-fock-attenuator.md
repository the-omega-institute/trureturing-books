# I.18 Twirled-Petz Recovery Thresholds and Balanced Fock Attenuator Majorization {#sec-appendix-i-18}

This section collects two exact formalizations on approximate quantum channel recovery and spectral majorization of non-Gaussian bosonic channels. Section I.18.1 establishes on finite-dimensional matrix algebras the existence of the canonical twirled-Petz recovery channel, its dimension-free two-sided $4/3$ infidelity comparison with ordinary Petz recovery, and the resulting exact equality of recoverable regions and thresholds across every real-parameterized code and noise family. Section I.18.2 constructs a single fixed two-photon superposition in the completed Fock space that strictly beats the vacuum Ky Fan 2-sum of the balanced Fock attenuator (transmissivity $\eta = 1/2$, Van Herstraeten, Guha, and Cerf, 2024) at every positive even environment occupation $2k \ge 2$, yielding a universal vacuum-majorization obstruction across all positive even occupations.

## I.18.1 Canonical Twirled-Petz Channel and Threshold Equality {#sec-appendix-i-18-1}

Let $d, n, s$ be finite index types, let $\sigma$ be a density state on $d$, and let $K : s \to \mathbb{C}^{n \times d}$ be a trace-preserving Kraus family ($\sum_{a \in s} K_a^\dagger K_a = I_d$) defining the noise channel $\mathcal{N}(X) = \sum_{a \in s} K_a X K_a^\dagger$, with output reference state $\tau = \mathcal{N}(\sigma)$ and spectral support projection $P_\tau$. For each rotation parameter $t \in \mathbb{R}$, the support-completed rotated Petz map combines the rotated Petz Kraus action on $P_\tau$ with the reference reset $\operatorname{Tr}((I_n - P_\tau) Y)\,\sigma$ on the output kernel; denote its canonical squared entanglement fidelity by $f_t = \mathrm{rotatedFidelity}(K, \sigma, t)$ (at $t = 0$ this coincides with every support-completed ordinary Petz recovery channel by [`ordinaryPetz_fidelity_eq_rotatedFidelity_zero`](lean:D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.ordinaryPetz_fidelity_eq_rotatedFidelity_zero)). With the canonical probability density

$$
\beta_0(t) = \frac{\pi}{2(\cosh(\pi t) + 1)}, \qquad \int_{\mathbb{R}} \beta_0(t)\,dt = 1, \qquad \int_{\mathbb{R}} t^2 \beta_0(t)\,dt = \frac{1}{3},
$$

define the canonical twirled-Petz squared entanglement fidelity $f_{\mathrm{tw}} = \int_{\mathbb{R}} \beta_0(t) f_t\,dt$.

::: {.theorem #thm-appi-18-twirled-petz-channel lean="D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.exists_canonicalTwirledPetzChannel" title="Existence and Four-Thirds Infidelity Comparison of the Canonical Twirled-Petz Channel"}
For every finite-dimensional density state $\sigma$ and every noise channel $\mathcal{N}$ given by a trace-preserving Kraus family $K$, integrating the support-completed rotated Petz map entrywise against $\beta_0(t)$ yields a finite-dimensional completely positive trace-preserving (CPTP) quantum channel $\mathcal{R}_{\mathrm{tw}}$ satisfying:

1. For all $X \in \mathbb{C}^{n \times n}$ and indices $i, j \in d$, $\mathcal{R}_{\mathrm{tw}}(X)_{ij} = \int_{\mathbb{R}} \beta_0(t)\,\mathrm{rotatedPetzAction}(K, \sigma, t, X)_{ij}\,dt$;
2. Its canonical entanglement fidelity equals $F(\sigma, \mathcal{R}_{\mathrm{tw}} \circ \mathcal{N}) = f_{\mathrm{tw}}$;
3. For every support-completed ordinary Petz recovery channel $\mathcal{R}_{\mathrm{Petz}}$, the infidelity obeys the dimension-free two-sided comparison

$$
1 - F(\sigma, \mathcal{R}_{\mathrm{Petz}} \circ \mathcal{N}) \le 1 - F(\sigma, \mathcal{R}_{\mathrm{tw}} \circ \mathcal{N}) \le \frac{4}{3}\bigl(1 - F(\sigma, \mathcal{R}_{\mathrm{Petz}} \circ \mathcal{N})\bigr).
$$
:::

::: proof
At each $t \in \mathbb{R}$, the support-completed rotated Petz map is CPTP; continuity and uniform boundedness of complex-power matrix entries permit entrywise Bochner integration, giving complete positivity by integrating amplified quadratic forms and trace preservation from $\int_{\mathbb{R}} \beta_0(t)\,dt = 1$. Linearity of canonical entanglement fidelity identifies $F(\sigma, \mathcal{R}_{\mathrm{tw}} \circ \mathcal{N})$ with $f_{\mathrm{tw}}$, and combining this with the two-sided infidelity bound below and the ordinary Petz bridge completes the comparison. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-18-twirled-petz-bounds lean="D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.canonical_twirledPetz_infidelity_bounds" title="Dimension-Free Two-Sided Canonical Twirled-Petz Infidelity Bounds"}
For every finite-dimensional density state $\sigma$ and trace-preserving Kraus family $K$ ($\sum_{a \in s} K_a^\dagger K_a = I_d$),

$$
1 - f_0 \le 1 - f_{\mathrm{tw}} \le \frac{4}{3}(1 - f_0).
$$
:::

::: proof
Writing the rotated fidelity as a cosine-weighted sum yields the pointwise bound $f_t \le f_0$, while complex-power difference estimates and Gram-operator transport give the pointwise infidelity bound $1 - f_t \le (1 + t^2)(1 - f_0)$. Integrating both inequalities against $\beta_0(t)\,dt$ and substituting $\int_{\mathbb{R}} \beta_0(t)\,dt = 1$ and $\int_{\mathbb{R}} t^2 \beta_0(t)\,dt = 1/3$ produces the factors $1$ and $1 + 1/3 = 4/3$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-18-twirled-petz-threshold lean="D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.kim_recoverable_region_and_threshold_eq" title="Exact Equality of Recoverable Regions and Thresholds Across Twirled, Rotated, and Ordinary Petz Recovery"}
For any family of finite-dimensional states and trace-preserving Kraus noise channels indexed by a real parameter $p \in \mathbb{R}$ and sequence index $k \in \mathbb{N}$, the recoverable parameter sets where entanglement fidelity converges to $1$ as $k \to \infty$ coincide identically, together with their threshold suprema:

$$
\begin{aligned}
\bigl\{p \in \mathbb{R} : f_{\mathrm{tw}}(p, k) \to 1\bigr\} &= \bigl\{p \in \mathbb{R} : f_0(p, k) \to 1\bigr\}, \\
\sup\bigl\{p \in \mathbb{R} : f_{\mathrm{tw}}(p, k) \to 1\bigr\} &= \sup\bigl\{p \in \mathbb{R} : f_0(p, k) \to 1\bigr\}.
\end{aligned}
$$

Moreover, for every fixed rotation parameter $t \in \mathbb{R}$, the recoverable set $\{p \in \mathbb{R} : f_t(p, k) \to 1\}$ and its supremum likewise coincide with those of ordinary Petz recovery. Here $\sup$ denotes Lean's totalized real supremum `sSup` (evaluating to $0$ on empty or unbounded-above sets, as no boundedness or nonemptiness hypothesis is imposed on the recoverable set).
:::

::: proof
Along any filter, squeezing with [@thm-appi-18-twirled-petz-bounds], $1 - f_t \le (1 + t^2)(1 - f_0)$, and $f_t \le f_0 \le 1$ yields the filter-general convergence equivalence [`kim_twirled_petz_threshold_equivalence`](lean:D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.kim_twirled_petz_threshold_equivalence). Specializing to the `atTop` filter on $\mathbb{N}$ identifies the recoverable parameter sets pointwise and hence their suprema. The full proof is checked by the Lean kernel.
:::

## I.18.2 Universal Vacuum-Majorization Obstruction for Positive Even Balanced Fock Attenuators {#sec-appendix-i-18-2}

Consider the infinite-dimensional balanced (transmissivity $\eta = 1/2$) non-Gaussian Fock attenuator channel $\mathcal{A}_{1/2, |2k\rangle\langle 2k|}$ on the completed Bargmann–Fock space (Van Herstraeten, Guha, and Cerf, 2024, *Int. J. Quantum Inf.*, DOI `10.1142/S0219749924400033`), with positive even Fock environment state $|2k\rangle$ ($k \ge 1$). Let $A_{\mathrm{vac}}$ denote the output operator at the vacuum input $|0\rangle\langle 0|$, whose diagonal binomial spectrum has central weight and adjacent ratio

$$
b_k = \frac{\binom{2k}{k}}{2^{2k}}, \qquad r_k = \frac{k}{k + 1}.
$$

Fix the $k$-independent unit two-photon superposition

$$
|\psi_*\rangle = \frac{3|0\rangle + |2\rangle}{\sqrt{10}},
$$

let $A_{\mathrm{out}}$ denote the corresponding attenuator output operator, and let

$$
|e_1^{(k)}\rangle = |k\rangle, \qquad |e_2^{(k)}\rangle = \frac{|k - 1\rangle - |k + 1\rangle}{\sqrt{2}}
$$

be the $k$-dependent orthonormal probe pair (normalization and orthonormality are recorded in [`obstructionInput_norm`](lean:D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.obstructionInput_norm) and [`probe_orthonormal`](lean:D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.probe_orthonormal)).

::: {.theorem #thm-appi-18-fock-vacuum-kyfan2 lean="D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.balanced_even_vacuum_kyfan2_le" title="Exact Ky Fan 2-Sum Upper Bound for the Vacuum Output of Positive Even Balanced Fock Attenuators"}
For every integer $k \ge 1$ and every orthonormal pair $(u_1, u_2)$ in the completed Fock space ($\|u_1\| = \|u_2\| = 1$, $\langle u_1, u_2\rangle = 0$), the two-dimensional expectation sum of the vacuum output satisfies

$$
\operatorname{Re}\langle u_1, A_{\mathrm{vac}} u_1\rangle + \operatorname{Re}\langle u_2, A_{\mathrm{vac}} u_2\rangle \le b_k(1 + r_k).
$$
:::

::: proof
In the Fock basis, $A_{\mathrm{vac}}$ is diagonal with binomial eigenvalues $p_a = \binom{2k}{a}/2^{2k}$, whose two largest entries are $p_k = b_k$ and $p_{k-1} = p_{k+1} = b_k r_k$. By Parseval's inequality for the orthonormal pair $(u_1, u_2)$, the combined coordinate weight at each Fock level is at most $1$ with total weight $2$, bounding the sum by the top two eigenvalues $b_k + b_k r_k = b_k(1 + r_k)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appi-18-fock-obstruction-separation lean="D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.balanced_even_strict_kyfan2_separation" title="Universal Strict Ky Fan 2-Sum Separation Across All Positive Even Occupations"}
For every integer $k \ge 1$ and every orthonormal pair $(u_1, u_2)$ in the completed Fock space,

$$
\operatorname{Re}\langle u_1, A_{\mathrm{vac}} u_1\rangle + \operatorname{Re}\langle u_2, A_{\mathrm{vac}} u_2\rangle < \operatorname{Re}\langle e_1^{(k)}, A_{\mathrm{out}} e_1^{(k)}\rangle + \operatorname{Re}\langle e_2^{(k)}, A_{\mathrm{out}} e_2^{(k)}\rangle.
$$
:::

::: proof
Evaluating the infinite-dimensional attenuator operator on the fixed pure input $|\psi_*\rangle = (3|0\rangle + |2\rangle)/\sqrt{10}$ against $(|e_1^{(k)}\rangle, |e_2^{(k)}\rangle)$ establishes the quantitative lower bound $\operatorname{Re}\langle e_1^{(k)}, A_{\mathrm{out}} e_1^{(k)}\rangle + \operatorname{Re}\langle e_2^{(k)}, A_{\mathrm{out}} e_2^{(k)}\rangle \ge b_k(1 + r_k) + b_k / 40$ (see [`balanced_even_obstruction_kyfan2_gt`](lean:D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.balanced_even_obstruction_kyfan2_gt)). Combining this with [@thm-appi-18-fock-vacuum-kyfan2] and $b_k > 0$ yields strict separation for every $k \ge 1$, ruling out vacuum majorization of the $|\psi_*\rangle$ output at every positive even occupation $2k \ge 2$. The full proof is checked by the Lean kernel.
:::
