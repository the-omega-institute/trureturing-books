# 4.2.1 Phase damping, repeated records, and retained environments {#sec-ch04-s02-s01-phase-and-environment}

::: {.theorem #thm-pinching-pythagorean title="Hilbert–Schmidt Pythagorean Split and Discarded Coherence Mass of Qubit Pinching" lean="D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass"}
For every qubit matrix $\rho \in M_2(\mathbb{C})$, writing $\mathcal{P}(\rho)_{ij} = \delta_{ij}\rho_{ij}$ for standard-basis pinching and $\langle A, B\rangle_{\mathrm{HS}} = \Tr(A^* B)$ for the Hilbert–Schmidt inner product:

1. **Orthogonal Pythagorean decomposition**:

   $$
   \langle \rho, \rho\rangle_{\mathrm{HS}} = \langle \mathcal{P}(\rho), \mathcal{P}(\rho)\rangle_{\mathrm{HS}} + \langle \rho - \mathcal{P}(\rho),\, \rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}};
   $$

2. **Explicit discarded coherence mass**:

   $$
   \langle \rho - \mathcal{P}(\rho),\, \rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}} = |\rho_{01}|^2 + |\rho_{10}|^2.
   $$

:::

::: proof
Split $\rho = \mathcal{P}(\rho) + D$ with purely off-diagonal residual $D = \rho - \mathcal{P}(\rho)$. Because $\mathcal{P}$ is Hilbert–Schmidt self-adjoint and $\mathcal{P}(D) = 0$, the cross-terms vanish and expanding $\langle \mathcal{P}(\rho) + D,\, \mathcal{P}(\rho) + D\rangle_{\mathrm{HS}}$ yields the Pythagorean identity, while direct evaluation of $\Tr(D^* D)$ gives $|\rho_{01}|^2 + |\rho_{10}|^2$. The full proof is checked by the Lean kernel.
:::

In continuous laboratory time, nature rarely crushes the sphere flat in a single blow; instead, repeated weak collisions in the strictly noisy regime multiply the equatorial waist by a retention factor $c \in [0, 1)$ at each step (with $c = 1$ being the noiseless identity endpoint). That is **phase damping** ($T_2$ transverse relaxation): whenever $c \in [0, 1)$, every vertical height $r_z$ stays frozen while the equatorial radius $(r_x, r_y)$ contracts strictly as $c^N$, squeezing the sphere into a prolate cigar that converges onto the north–south axis as $N \to \infty$!

::: {.viz src="bloch-noise" preset="dephase" height="500"}
**The waist goes, the height stays.** Each step multiplies the sideways part by $c = 0.7$ and keeps the height: the cyan ball pinches into an upright cigar and thins towards the violet axis, while $\rho$ and $\sigma$ move horizontally towards it. The rail below counts the steps $N$ ([@prop-phase-damping-decay]).
:::

::: {.proposition #prop-phase-damping-decay title="Iterated Phase-Damping Entries and Exponential Decay of Equatorial Coherence" lean="D5/S3/Quantum/QubitWitnesses.phaseDampingIterate_apply D5/S3/Quantum/Decoherence/CoherenceDecay.equal_superposition_coherence_tendsto_zero"}
Let $c \in [0, 1]$ be a real coherence-retention coefficient, and let $\mathcal{D}_c^{(N)}$ denote the $N$-fold iterate ($N \in \mathbb{N}$) of the single-step phase-damping map that preserves diagonal entries and scales off-diagonal entries by $c$. Then:

1. For every qubit matrix $\rho \in M_2(\mathbb{C})$ and indices $i, j \in \{0, 1\}$,

   $$
   \bigl(\mathcal{D}_c^{(N)}(\rho)\bigr)_{i, j} = \begin{cases} \rho_{i, j}, & i = j, \\ c^N \rho_{i, j}, & i \neq j; \end{cases}
   $$

2. Whenever $c < 1$, for the equal-superposition density matrix $\rho_+ = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, the off-diagonal coherence converges to zero as $N \to \infty$:

   $$
   \lim_{N \to \infty} \bigl(\mathcal{D}_c^{(N)}(\rho_+)\bigr)_{0, 1} = 0.
   $$

:::

::: proof
Induction on $N$ yields claim 1; evaluating at $(0, 1)$ on $\rho_+$ gives $\frac{1}{2}c^N \to 0$ whenever $0 \le c < 1$ (claim 2). The full proof is checked by the Lean kernel.
:::

In [@prop-phase-damping-decay], the north–south computational basis acts as the pointer axis because phase damping preserves its diagonal directly. Switching to Fourier (Hadamard) coordinates rotates the fixed-point spine onto the equator. Writing the self-inverse Hadamard coordinate map as

$$
\mathcal{H}(\rho) := \begin{pmatrix} \dfrac{\rho_{00} + \rho_{01} + \rho_{10} + \rho_{11}}{2} & \dfrac{\rho_{00} - \rho_{01} + \rho_{10} - \rho_{11}}{2} \\[6pt] \dfrac{\rho_{00} + \rho_{01} - \rho_{10} - \rho_{11}}{2} & \dfrac{\rho_{00} - \rho_{01} - \rho_{10} + \rho_{11}}{2} \end{pmatrix},
$$

define Fourier phase damping by $\mathcal{F}_c(\rho) := \mathcal{H}^{-1}\bigl(\mathcal{D}_c(\mathcal{H}(\rho))\bigr)$. At $c = 0$, the equatorial state $\rho_+ = \lvert +\rangle\langle +\rvert$ transforms to diagonal $\lvert 0\rangle\langle 0\rvert$ and stays fixed, whereas $\rho_0 = \lvert 0\rangle\langle 0\rvert$ transforms to $\rho_+$ and collapses to $\frac{1}{2}I_2$. The theorem below extends this characterization to every nontrivial $c \neq 1$.

::: {.theorem #thm-fourier-pointer-fixed title="Fixed Points of Fourier Pointer-Basis Damping" lean="D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff"}
Let $c \in [0, 1]$ satisfy $c \neq 1$, and let $\rho \in M_2(\mathbb{C})$. Then $\rho$ is a fixed point of Fourier phase damping if and only if every off-diagonal entry of its Hadamard coordinate matrix vanishes:

$$
\mathcal{F}_c(\rho) = \rho \iff \forall i, j \in \{0, 1\},\; i \neq j \implies \mathcal{H}(\rho)_{i,j} = 0.
$$
:::

::: proof
Applying the bijection $\mathcal{H}$ reduces the fixed-point equation to $\mathcal{D}_c(\mathcal{H}(\rho)) = \mathcal{H}(\rho)$; diagonal entries match identically, while off-diagonal entries obey $(c - 1)\mathcal{H}(\rho)_{i,j} = 0$, which for $c \neq 1$ is equivalent to $\mathcal{H}(\rho)_{i,j} = 0$. The full proof is checked by the Lean kernel.
:::

Two scope boundaries apply: at $c = 1$, $\mathcal{F}_1$ is the identity on $M_2(\mathbb{C})$, so $c \neq 1$ is indispensable; and although $\mathcal{H}(\rho)$ coincides with unitary Hadamard conjugation $H\rho H$ on $M_2(\mathbb{C})$, this result characterizes the fixed points of Fourier phase damping rather than asserting $\{\lvert +\rangle, \lvert -\rangle\}$ is a universal pointer basis for arbitrary environments.

The qubit formula above compresses the environment's action into one real number $c$. What if the system has many branches and complex phases enter the overlaps? Attach a unit environment vector $E_i$ to each system address $i$. After the controlled recording map $V\lvert i\rangle=\lvert i\rangle\otimes\lvert E_i\rangle$, tracing out the environment multiplies entry $(i,j)$ by $G_{ij}=\sum_a E_i(a)\overline{E_j(a)}$, the entry formula of [`environment_marginal_channel`](lean:D5/S3/Quantum/Decoherence/EnvironmentMarginalChannel.environment_marginal_channel). Exact orthogonality can therefore be relaxed to a sufficient condition with a quantitative error bound.

::: {.theorem #thm-repeated-record-decay title="Exponential Error Bound for Repeated Finite Records and Record-Class Pinching" lean="D5/S3/Quantum/Decoherence/RepeatedRecordExponentialDecay.repeated_record_exponential_decay"}
Let $d,e\in\mathbb{N}$ and $E:\mathrm{Fin}\,d\to\mathrm{Fin}\,e\to\mathbb{C}$, with $\sum_a |E_i(a)|^2=1$ for every system address $i$. Define

$$
G_{ij}=\sum_a E_i(a)\overline{E_j(a)},\qquad
\Phi_E(\rho)_{ij}=G_{ij}\rho_{ij}.
$$

Given $q\in[0,1)$, assume that $|G_{ij}|\le q$ whenever $E_i\ne E_j$. For each $v\in\operatorname{range} E$, define the diagonal projector

$$
\begin{aligned}
(P_v)_{ij}&=\begin{cases}1,&i=j\text{ and }E_i=v,\\0,&\text{otherwise},\end{cases}\\
\Pi_E(\rho)&=\sum_{v\in\operatorname{range}E}P_v\rho P_v.
\end{aligned}
$$

Then for every $N\in\mathbb{N}$, $\rho\in M_d(\mathbb{C})$ and $i,j\in\mathrm{Fin}\,d$, all three statements hold:

$$
\begin{aligned}
\bigl(\Phi_E^N(\rho)\bigr)_{ij}&=G_{ij}^N\rho_{ij},\\
\Pi_E(\rho)_{ij}&=\begin{cases}\rho_{ij},&E_i=E_j,\\0,&E_i\ne E_j,\end{cases}\\
\|\Phi_E^N(\rho)-\Pi_E(\rho)\|_{\mathrm F}
&\le q^N\|\rho-\Pi_E(\rho)\|_{\mathrm F},
\end{aligned}
$$

Here $\|A\|_{\mathrm F}=(\sum_{i,j}|A_{ij}|^2)^{1/2}$ is the Frobenius, or Hilbert–Schmidt, norm, and $\Phi_E^0$ is the identity map.
:::

::: proof
Each application multiplies entry $(i,j)$ by $G_{ij}$ again, so induction gives the first identity. Multiplication on both sides by the diagonal projector $P_v$ retains precisely rows and columns carrying record $v$; summing gives the second identity. Equal normalized records have $G_{ij}=1$, so their error vanishes. Across different classes, the error is $G_{ij}^N\rho_{ij}$, whose magnitude is at most $q^N|\rho_{ij}|$. Square these bounds, sum over entries and take the square root to obtain the third statement. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-nonorthogonal-record-decay title="A Little Separation Each Time: How Much Error Remains after Ten Steps?"}
Take the nonorthogonal unit records $E_0=(1,0)$ and $E_1=(1/2,\sqrt{3}/2)$. Then $G_{01}=G_{10}=1/2$, so $q=1/2$ is admissible. The records are distinct, their classes are singletons, and $\Pi_E$ is computational-basis pinching. Substituting the equatorial state $\rho_+=\frac12\bigl(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\bigr)$ gives

$$
\Phi_E^N(\rho_+)=\frac12\begin{pmatrix}1&2^{-N}\\2^{-N}&1\end{pmatrix},\qquad
\|\Phi_E^N(\rho_+)-\Pi_E(\rho_+)\|_{\mathrm F}=\frac{2^{-N}}{\sqrt2}.
$$

After ten steps the error relative to the initial off-diagonal residual is $1/1024$. No finite step has been called exact erasure: this is the coherence residual of the specified model.
:::

Classes here mean **identical record vectors**. Coherence within a class survives; the limit is complete dephasing of individual basis addresses only when all classes are singletons. If $E_1=-E_0$, the vectors are distinct but $|G_{01}|=1$, violating the strict overlap bound: the channel changes phase without reducing this coherence's magnitude. Distinct vectors alone do not establish distinguishable environment records.

::: {.remark #rem-ray-record-orbit title="Ray-Orbit Reduction, Retained-Environment Defect Bounds, and Output Environment Purity"}
The following finite-dimensional consequences describe the repeated-record model. The distance region in item 3 comes from [@thm-near-pure-environment-region]. The other estimates use [@thm-repeated-record-decay], partial-trace contractivity, and the entrywise formulas shown below.

1. **Ray grouping and rotating coherent-block orbits**: Define ray equivalence $i \sim j \iff \exists u \in \mathbb{C}\,(|u| = 1,\; E_i = u E_j)$, pick unit ray representatives $R_i$ with $E_i = u_i R_i$, and set $U = \operatorname{diag}(u_i)$. By Cauchy–Schwarz, the finitely many cross-ray overlaps automatically admit a uniform bound $q \in [0, 1)$. Letting $P_{\mathrm{ray}}$ keep only same-ray entries, $\Phi_E^N(\rho) = U^N \Phi_R^N(\rho)(U^N)^*$ and [@thm-repeated-record-decay] yield, for every $N \in \mathbb{N}$ and $\rho \in M_d(\mathbb{C})$,
   $$
   \bigl\|\Phi_E^N(\rho) - U^N P_{\mathrm{ray}}(\rho)(U^N)^*\bigr\|_{\mathrm F} \le q^N \bigl\|\rho - P_{\mathrm{ray}}(\rho)\bigr\|_{\mathrm F}.
   $$
   Coherence magnitudes within a ray remain constant while conditional phases rotate (for general quantum-channel rotating points, see V. V. Albert, *Quantum* **3**, 151 (2019), DOI [10.22331/q-2019-06-06-151](https://doi.org/10.22331/q-2019-06-06-151), §2).
2. **Retained-environment accumulated defect bound**: When the environment is retained along a fixed joint unitary evolution $\tau_{k+1} = U\tau_k U^*$ with system marginals $\rho_k = \Tr_{\mathrm E}(\tau_k)$, single-step reset channel $R(\rho) = \Tr_{\mathrm E}\bigl(U(\rho \otimes \eta)U^*\bigr)$, and factorization defects $\delta_k = D(\tau_k,\, \rho_k \otimes \eta)$ (where $D = \frac{1}{2}\|\cdot\|_1$ is the trace distance of [@def-trace-distance] in [Section 4.2.2](ch04-s02-s03-amplitude-and-distance.md)), contractivity of partial trace and $R$ gives $D\bigl(\rho_N, R^N(\rho_0)\bigr) \le \sum_{k=0}^{N-1} \delta_k$. When $\eta = \lvert a\rangle\langle a\rvert$ and the corresponding columns of $U$ implement controlled recording $U_{(i,b),(j,a)} = [j=i]\,E_i(b)$ (unitarity of these columns implies $\sum_b |E_j(b)|^2 = 1$ and $R = \Phi_E$), using $\|M\|_{\mathrm F} \le \|M\|_1 = 2D$ gives
   $$
   \bigl\|\rho_N - \Pi_E(\rho_0)\bigr\|_{\mathrm F} \le 2\sum_{k=0}^{N-1} \delta_k + q^N \bigl\|\rho_0 - \Pi_E(\rho_0)\bigr\|_{\mathrm F}
   $$
   (or the rotating target $U_{\mathrm{ray}}^N P_{\mathrm{ray}}(\rho_0)(U_{\mathrm{ray}}^N)^*$ in the ray formulation).
3. **Exact and near-pure environment marginals and population-support restriction**: Take $p=\lvert a\rangle\langle a\rvert$ as the reference pure environment state. The population outside that ray is $\varepsilon=1-\Tr((I\otimes p)X)$. [@thm-near-pure-environment-region] gives the full range of the single-step factorization defect. At $\varepsilon=0$, the joint state factors exactly as $X=\Tr_{\mathrm E}(X)\otimes p$. If $\Tr_{\mathrm S}(\tau_k) = p$ at every input $0 \le k < N$, then $\rho_N = R_p^N(\rho_0)$. Requiring a controlled-record step to preserve the **same** pure marginal $p$ at both input and output forces $E_i = u_i \lvert a\rangle$ ($|u_i| = 1$) on the occupied support $S = \{i : \rho_{ii} > 0\}$, conserving every entry magnitude $|R_p(\rho)_{ij}| = |\rho_{ij}|$ (and leaving the supported subspace invariant under a fixed $U$).
4. **Actual output environment purity controls single-step coherence loss**: Without fixing a comparison ray, for $X = W\rho W^*$ with actual marginals $\sigma_{\mathrm E} = \Tr_{\mathrm S}(X)$ and $\rho' = \Tr_{\mathrm E}(X)$, write $p_i = \rho_{ii}$ and output environment purity $q = \Tr(\sigma_{\mathrm E}^2) = \sum_{i,j} p_i p_j |G_{ij}|^2$. Comparing $|\rho_{ij}|^2 \le p_i p_j$ termwise bounds the system purity (equivalently off-diagonal Frobenius) loss $L_2 = \Tr(\rho^2) - \Tr(\rho'^2) = \sum_{i,j} |\rho_{ij}|^2(1 - |G_{ij}|^2)$ by
   $$
   0 \le L_2 \le 1 - q = \Delta,
   $$
   with equality for pure system inputs. Note carefully that unit output purity $q = 1$ only forces occupied records onto some shared ray $E_i = u_i v$: it neither prevents phase flips on the system (e.g., $E_0 = v, E_1 = -v$ flips $\lvert +\rangle \to \lvert -\rangle$ with $L_2 = \Delta = 0$ yet $D(\rho, \rho') = 1$) nor guarantees purity at the next step of a fixed $U$ when $v \neq \lvert a\rangle$.
:::

**How large can the factorization defect be at a given leakage?** Fix a unit environment vector $a$ and let $p=\lvert a\rangle\langle a\rvert$ and $P=I\otimes p$. For a joint density $X$, put $\varepsilon=1-\Tr(PX)$ and $\delta=D(X,\sigma\otimes p)$ with $\sigma=\Tr_{\mathrm E}X$, the system marginal of that $X$.

::: {.theorem #thm-near-pure-environment-region title="Attainable leakage and factorization defect" lean="D5/S3/Quantum/Decoherence/FixedMarginalTraceDistance.singleton_environment_region D5/S3/Quantum/Decoherence/FixedMarginalTraceDistanceRegion.scalar_system_region D5/S3/Quantum/Decoherence/FixedMarginalTraceDistanceRegion.nontrivial_system_region"}
Let the system and environment have positive dimensions $m$ and $n$. As $X$ varies over joint densities, if $n=1$ the sole attainable pair $(\varepsilon,\delta)$ is $(0,0)$. If $n\ge2$, the attainable pairs are exactly those satisfying

$$
0\le\varepsilon\le1,\qquad
\varepsilon\le\delta\le
\begin{cases}
\sqrt{\varepsilon},&m=1,\\
\dfrac{\varepsilon+\sqrt{4\varepsilon-3\varepsilon^2}}{2},&m\ge2.
\end{cases}
$$
:::

::: proof
For a pure joint state with $0<\varepsilon<1$, both components in the ranges of $P$ and $I-P$ are nonzero. If $\varepsilon=0$, the state already equals its reference product. If $\varepsilon=1$, the product and joint state have orthogonal environment support, so $\delta=1$. For intermediate leakage, use the two normalized components as a basis. On their span, $X-PXP$ has diagonal entries $0,\varepsilon$ and off-diagonal magnitude $\sqrt{\varepsilon(1-\varepsilon)}$, giving trace norm $\sqrt{4\varepsilon-3\varepsilon^2}$. Subtracting the positive correction $(\sigma-\Tr_{\mathrm E}(PXP))\otimes p$ adds at most its trace $\varepsilon$. With a one-dimensional system, the direct pure-state difference instead has diagonal entries $-\varepsilon,\varepsilon$ and trace norm $2\sqrt{\varepsilon}$. The two bounds extend to mixed states by concavity and pure-state decomposition.

For attainment in two or more dimensions on each side, choose orthonormal system vectors $s_0,s_1$ and a unit environment vector $b\perp a$. Put diagonal entries $1-\varepsilon,\varepsilon$ on $s_0\otimes a,s_1\otimes b$ and a real cross term $0\le c\le\sqrt{\varepsilon(1-\varepsilon)}$. The actual system marginal stays fixed along this family. The additional diagonal entry $-\varepsilon$ on $s_1\otimes a$ gives $\delta=(\varepsilon+\sqrt{\varepsilon^2+4c^2})/2$. In a one-dimensional system the same construction uses a single system vector and gives $\delta=\sqrt{\varepsilon^2+c^2}$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-near-pure-environment-lower-equality title="Equality at the minimum defect" lean="D5/S3/Quantum/Decoherence/FixedMarginalTraceDistance.lower_endpoint"}
Every joint density satisfies $\delta\ge\varepsilon$, with equality exactly when $PX(I-P)=0$, so the coherence block joining the reference environment ray and its orthogonal complement vanishes.
:::

::: proof
Testing whether the environment has left the reference ray gives $\delta\ge\varepsilon$. If the test attains the trace distance, the positive and negative parts of the difference are supported on $I-P$ and $P$, respectively. If the cross block vanishes, the positive and negative blocks each have trace $\varepsilon$ in absolute value. The full proof is checked by the Lean kernel.
:::

The general upper estimate also follows from Regula, Lami and Datta's projection bound. With leakage $\varepsilon_k$ measured at each input, the upper endpoint can be substituted for $\delta_k$ in item 2.[^near-pure-gentle-projection]

[^near-pure-gentle-projection]: Bartosz Regula, Ludovico Lami, and Nilanjana Datta, *Tight relations and equivalences between smooth relative entropies*, IEEE Trans. Inf. Theory 72(5) (2026), 3051–3073, Lemma 6, Eq. (56). [Paper](https://doi.org/10.1109/TIT.2026.3661711) · [Full text](https://arxiv.org/html/2501.12447v5#S6.E56)

::: {.example #ex-ray-record-rotation title="Three-Record Hand Calculation: Phase Rotation and Cross-Ray Contraction"}
Take $d=3, e=2$ and unit records $E_0=(1,0)$, $E_1=(i,0)$, $E_2=(\frac{3}{5},\frac{4}{5})$, with ray classes $\{0,1\}$ and $\{2\}$, phases $u=(1,i,1)$, and cross-ray bound $q = \frac{3}{5}$. Starting from the equal-superposition density matrix $\rho_{ij} = \frac{1}{3}$, after $N$ steps the same-ray entry $(\Phi_E^N(\rho))_{01} = \frac{(-i)^N}{3}$ rotates with constant modulus $\frac{1}{3}$, while the four cross-ray entries shrink as $(\frac{3}{5})^N$, yielding Frobenius error $\frac{2}{3}(\frac{3}{5})^N$ to $U^N P_{\mathrm{ray}}(\rho)(U^N)^*$ ($2/3$, $2/5$, and $0.0040310784$ at $N = 0, 1, 10$).
:::

::: {.example #ex-retained-environment-cnot title="Two-Qubit Controlled Flip: A Stationary Mixed Environment Does Not Guarantee Reset Convergence"}
For system-controlled $X$, $U = \lvert 0\rangle\langle 0\rvert \otimes I + \lvert 1\rangle\langle 1\rvert \otimes X$, system input $\rho_0 = \lvert +\rangle\langle +\rvert$, and reference environment $\eta_r = \frac{1}{2}(I + rX)$ ($0 \le r \le 1$), evolve $\tau_0 = \rho_0 \otimes \eta_r$. Because $X\eta_r X = \eta_r$, the actual environment marginal stays stationary at $\eta_r$, yet $U^2 = I$ gives $\rho_{2m} = \rho_0$ while the reset channel multiplies coherence by $r$ at each step, giving

$$
D\bigl(\rho_{2m},\, R^{2m}(\rho_0)\bigr) = \frac{1 - r^{2m}}{2}, \qquad D\bigl(\eta_r,\, \lvert +\rangle\langle +\rvert\bigr) = \frac{1 - r}{2}.
$$

At $r = 0.99$, the environment is only $0.005$ from $\lvert +\rangle\langle +\rvert$, yet by step $N = 100$ the discrepancy reaches $\frac{1 - 0.99^{100}}{2} \approx 0.31698383$. This separates two obligations: for fixed $N = 2m$, the error tends to $0$ as $r \to 1$ (vanishing identically at $r = 1$), whereas for any fixed $r \in [0, 1)$ the even-time supremum is $\frac{1}{2}$, so a stationary near-pure environment marginal does not by itself yield a time-uniform reset approximation.
:::

**Decay to zero: is it still reversible?** In [@prop-phase-damping-decay] the coherence is multiplied by $c$ at each step, leaving $c^N\rho_{01}$ after $N$ steps and finally zero. Section 4.1 showed that one step of decoherence can be seen as a reversible coupling followed by discarding the environment ([@thm-stinespring-dilation], [@thm-reduced-access-defect]). But "each step can be seen this way" and "all the steps together are still the shadow of one reversible evolution" are different claims: the first allows a different dilation at every step, the second asks one unitary $U$ to account for all the powers $T^n$ at once. The next theorem says that the second holds for every contraction.

::: {.theorem #thm-unitary-power-dilation title="Sz.-Nagy Unitary Power Dilation: Every Power of a Contraction Is a Shadow of the Same Unitary" lean="D5/S3/HilbertOperators/UnitaryPowerDilation.exists_unitary_power_dilation"}
Let $E$ be a complex Hilbert space (a complete complex inner product space), and let $T : E \to E$ be a bounded linear operator with $\lVert T\rVert \le 1$. Then there are a complex Hilbert space $H$, a bounded linear operator $V : E \to H$ and a unitary operator $U$ on $H$ such that:

1. $V$ preserves inner products: $\langle Vx, Vy\rangle = \langle x, y\rangle$ for all $x, y \in E$;
2. $V^{\dagger}\,U^n\,V x = T^n x$ for all $n \in \mathbb{N}$ and $x \in E$.
:::

::: proof
The Lean proof has two steps, and the second is exactly a "collision model".

(1) One step: the Halmos dilation. On $E \oplus E$ take the self-adjoint block operator $a = \begin{pmatrix} 0 & T \\ T^{\dagger} & 0 \end{pmatrix}$, whose norm is at most $\lVert T\rVert \le 1$; with the continuous functional calculus, build $\sqrt{I - a^2}$, so that $a + i\sqrt{I - a^2}$ is unitary, and multiply by the permutation that swaps the two components to get a unitary $J$. Since $a^2$ is block diagonal, so is $\sqrt{I - a^2}$, and therefore the first component of $J$ applied to $(x, 0)$ is exactly $Tx$.

(2) All steps: the collision model. Take $H = \ell^2(\mathbb{Z};\, E \oplus E)$, with one copy of the system and one of the environment at every integer site. $U$ first applies $J$ at every site at once and then moves every environment component one site to the right; a product of two unitaries, it is unitary. $V$ puts $x$ into the system component of site 0, and $V^{\dagger}$ reads back the system component of site 0. Induction on $n$ shows that after $n$ steps the system component of site 0 is $T^n x$, its environment component is zero, and all sites with negative index are zero. The reason is that at every step the system at site 0 meets a blank environment arriving from the left, while the used environment leaves to the right and never comes back. The full proof is checked by the Lean kernel.
:::

**Why the total dilation space $H$ must be infinite-dimensional.** Whenever a nonzero vector $x \neq 0$ decays ($\lVert T^n x\rVert \to 0$) and $(U, V)$ compresses all powers $V^{\dagger} U^n V x = T^n x$ for $n \in \mathbb{N}$, the total space $H$ cannot be finite-dimensional (manual application argument, not formalized in this book): if $H$ were finite-dimensional, its unitary group would be compact, giving a subsequence $m_k \to \infty$ with $U^{m_k} \to I$ and hence

$$
\lVert T^{m_k} x\rVert = \lVert V^{\dagger} U^{m_k} V x\rVert \;\longrightarrow\; \lVert V^{\dagger} I V x\rVert = \lVert x\rVert > 0,
$$

contradicting $\lVert T^n x\rVert \to 0$! Compactness constrains the entire dilation space $H$ (which forces an infinite-dimensional environment when $E$ itself is finite-dimensional, as in $E = \mathbb{C}$ below), and it does not rule out exact or approximate finite-horizon dilations ($n \le N$).

::: {.example #ex-halmos-one-step-recurrence title="A One-Step Dilation Only Covers One Step: at c = 0.8 the Leaked Amplitude Comes Back"}
Take the simplest contraction, $E = \mathbb{C}$ and $T = c = 0.8$: the factor by which the coherence of [@prop-phase-damping-decay] is multiplied at each step. With $s = \sqrt{1 - c^2} = 0.6$, the Halmos construction of step (1) of the proof gives

$$
J = \begin{pmatrix} c & i s \\ i s & c \end{pmatrix} = \begin{pmatrix} 0.8 & 0.6\,i \\ 0.6\,i & 0.8 \end{pmatrix}.
$$

At the first step it indeed sends the amplitude $1$ to $0.8$, and $0.6\,i$ leaks into the environment. If the same $J$ is used again with the same environment, then $J = \cos\varphi\, I + i\sin\varphi\,\sigma_x$ (with $\varphi = \arccos 0.8 = 36.87^\circ$) is just a rotation about the $x$ axis, and $(J^n)_{00} = \cos n\varphi$. The fourth column of the table is a numerical simulation of the collision model (site 0 meets a fresh environment at every step); values are rounded to the digits shown.

| $n$ | $c^n$ (wanted) | $(J^n)_{00}$ (one environment reused) | collision model, site 0 | leaked probability $1 - c^{2n}$ |
| ---: | ---: | ---: | ---: | ---: |
| $1$ | $0.8000$ | $0.8000$ | $0.8000$ | $0.3600$ |
| $2$ | $0.6400$ | $0.2800$ | $0.6400$ | $0.5904$ |
| $3$ | $0.5120$ | $-0.3520$ | $0.5120$ | $0.7379$ |
| $4$ | $0.4096$ | $-0.8432$ | $0.4096$ | $0.8322$ |
| $5$ | $0.3277$ | $-0.9971$ | $0.3277$ | $0.8926$ |
| $6$ | $0.2621$ | $-0.7522$ | $0.2621$ | $0.9313$ |

From the second step on, a single environment sends the leaked amplitude back; at $n = 39$, $(J^{39})_{00} = 0.99934$, an almost complete recovery, while $c^{39} = 0.00017$. Site 0 of the collision model gives exactly $c^n$ in every row, in agreement with the induction in the proof. The leaked probability $1 - c^{2n}$ has not vanished: it is spread over sites $1, 2, \dots, n$, and the total norm stays $1$.
:::

::: {.figure src="ch04-fresh-environment"}
**The same environment sends the amplitude back; only a fresh one lets it go for good.** The cyan points are $c^n$ ($c = 0.8$) at cell $0$ of the collision model, which meets a fresh environment at every step and decays to zero ([@thm-unitary-power-dilation]); the grey points are $(J^n)_{00} = \cos n\varphi$ for the same environment used again and again, swinging between $-1$ and $1$ and back at $0.999$ at $n = 39$ (the circled point). Both columns of numbers are the hand computation of [@ex-halmos-one-step-recurrence]; that a finite-dimensional total dilation space must send the amplitude back is the text's manual application argument, not formalized in this book.
:::
