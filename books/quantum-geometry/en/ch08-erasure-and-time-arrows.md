# Chapter 8 The Cost of Erasure: Landauer's Principle and the Thermodynamic Arrow of Time {#ch08-erasure-and-time-arrows}

As the author of this monograph observes:

> *"Then in essence the field is time — or rather, linear time is merely the particle of the field, while the time wave corresponds to the area; as a whole it is a single field, and everything is a time field."*
>
> *"So everything is settled, without a single exception — even the structure of the observer works this way."*

In [Chapter 7](ch07-geometric-time-and-speed-limits.md), we uncovered the duality of time: the continuously sweeping two-dimensional bivector area $\vv{A}\wedge\vv{B}$ is **quantum time (the time wave)**, whereas the sequence of orthogonal ticks sliced out by an idempotent projector $P^2 = P$ is **classical time (the particle of linear time)**. As the author summarizes in the first epigraph above: *"linear time is merely the particle of the field, while the time wave corresponds to the area; as a whole it is a single field, and everything is a time field."*

Place these two faces of time side by side, however, and Loschmidt's classic reversibility paradox confronts us immediately: **if the underlying unitary rotation $U(t) = \exp((-it/\hbar)H_{\mathrm{op}})$ is $100\%$ reversible — reversed without residue by turning through the opposite angle $R(-\theta) = R(\theta)^\dagger$ — why do macroscopic experience and observer memory obey an unyielding, one-way thermodynamic arrow of time? Why can we remember yesterday but never tomorrow?**

Closing Part II (*Unfolding Wings — From Line to Plane*), this chapter settles the information-theoretic and thermodynamic ledger of flattening a two-dimensional area into a one-dimensional line through the following formal results verified in the Lean 4 kernel.

1. **Unitary rotation produces zero entropy; only basis pinching of off-diagonal area produces entropy**: Across any unitary rotation $U$ followed by computational-basis diagonal pinching $\Pi$, the system von Neumann entropy production $\Delta S_{\mathrm{pinch}} = S(\Pi(U\rho U^*)) - S(\rho)$ equals the exact quantum relative entropy of deleted coherence $D(U\rho U^* \,\|\, \Pi(U\rho U^*)) \ge 0$;
2. **No physical process makes two states more distinguishable**: for every completely positive, trace-preserving finite-dimensional quantum channel $\Phi$, $D(\Phi\rho \,\|\, \Phi\sigma) \le D(\rho \,\|\, \sigma)$ (the data processing inequality); unitary processes attain equality, which is why they are reversible;
3. **Flattening a $1$-bit orthogonal area produces $\ln 2$ nats of system entropy, kept cleanly distinct from non-unital Landauer reset**: Pinching a $d$-dimensional $Z$-record state in a mutually unbiased $X$-basis (a unital operation) drives it straight to the maximally mixed center $I_d/d$ at relative-entropy and von Neumann entropy-increase cost $\ln d - S(\rho)$ ($\ln 2 \approx 0.6931\text{ nats} = 1\text{ bit}$ for a pure qubit); how a subsequent non-unital reset step expels that system mixture into an external thermal bath is isolated in the thermodynamic literature notes [@rem-landauer-stage-b-statement-literature] and [@rem-landauer-thermodynamic-bridge-literature];
4. **Not even the observer is exempt**: Under the specified conjugated-overlap reversal protocol and restricted access, if the other copies are unimodular, the surviving overlap differs from $1$, and the selected $\rho_{ij} \neq 0$, that surviving copy blocks restoration of that selected coherence entry;
5. **Monotonicity of additive generation on prime-exponent ledgers**: On finitely supported natural-number prime-exponent ledgers, every nonzero additive generation step strictly increases logarithmic ledger length, ruling out return to an earlier ledger state by subsequent nonnegative generation steps alone.

With one bath qubit, we also determine the full heat range and the separability boundary of the joint states at minimum heat. See [the one-qubit bath model](#sec-qubit-bath-optimality).

::: {.figure src="ch08-overview"}
**Figure 8.** The chapter at a glance. Panel I: the amber arrow $\lvert +\rangle$ is pinched, its magenta sideways part is removed and it shrinks to the cyan point at the centre, while the entropy column rises from $0$ to $\ln 2$. Panel II: two pairs of grey columns, the system's entropy $S$ on the left of each pair and the heat paid $\beta Q$ on the right; after the pinch of stage A, $S$ is at $\ln 2$ and the heat is $0$; after the reset of stage B, $S$ is back to $0$ and the heat has risen to $\ln 2$, just touching the line marked “floor”. The heat step is a literature result, and equality is an ideal limit ([@rem-landauer-stage-b-statement-literature]). Panel III: under the conjugated-overlap reversal protocol specified in this section, the system is linked to five environment copies; four are rewound (cyan), and the one left over, $k$, is magenta. The other copies satisfy $|c_l| = 1$ ($l \neq k$), with $c_k \neq 1$ and $\rho_{01} \neq 0$, so the rewind gives only $c_k\rho_{01} \neq \rho_{01}$.
:::

## 8.1 Unitary Rotational Reversibility versus the Irreversibility of Information Erasure {#sec-unitary-reversibility-vs-erasure}

Why does a pure quantum gate rotation never generate an arrow of time? Because unitary conjugation $\rho \mapsto U\rho U^*$ rotates the Bloch ball rigidly: pure states remain on the spherical shell, interior ellipsoids keep their principal semi-axes, the eigenvalue spectrum of $\rho$ is invariant, and the von Neumann entropy $S(U\rho U^*) = -\Tr(U\rho U^* \ln(U\rho U^*)) = S(\rho)$ is strictly conserved!

When, then, is irreversible entropy born? At the exact instant when an observer — in order to register a definite classical tick along a line — performs a **diagonal pinching projection** $\Pi_P(\sigma) = \sum_k P_k \sigma P_k$ that discards the transverse exterior coherence blocks $P_j \sigma P_k$ ($j \neq k$) from the local ledger!

Let us first audit the sharpest case: complete erasure across **mutually unbiased bases (MUB)**. Suppose a $d$-dimensional system sits in a state $\rho$ already diagonal in a rank-one record basis $Z$ ($\Pi_Z(\rho) = \rho$). Now let an apparatus rotated by $90^\circ$ into a mutually unbiased rank-one record basis $X$ (where every pair of basis projectors has uniform overlap $|\langle z_j, x_k\rangle|^2 = \frac{1}{d}$) pinch $\rho$ into the unread state $\sigma = \Pi_X(\rho)$.

In the Lean module `Quantum/Divergence/DualAccountFull`, the **Dual Account Full Theorem** proves that pinching a $Z$-diagonal state in a mutually unbiased $X$-basis erases all prior bias in a single stroke, driving the state to the maximally mixed center $\omega = I_d / d$, while the Umegaki quantum relative entropy $D(\rho \,\|\, \sigma) := \Tr(\rho(\ln\rho - \ln\sigma))$ equals the exact von Neumann entropy increase $S(\sigma) - S(\rho) = \ln d - S(\rho)$!

::: {.figure src="ch08-mub-gap"}
**An unbiased pinch pushes the entropy all the way to $\ln 2$; the extra piece is exactly $D(\rho \,\|\, \sigma)$.** For $d = 2$: the horizontal axis is the height $r$ of a $Z$-diagonal state $\rho$ on the vertical axis, the arch is $S(\rho)$, and the dashed line on top is $S(\sigma) = \ln 2$ after pinching in the $X$ basis; the magenta region between them is $D(\rho \,\|\, \sigma) = \ln 2 - S(\rho)$. The amber point at the right end is the pure state $\lvert 0\rangle$, where the magenta piece is the whole $\ln 2$ ([@thm-dual-account-full]).
:::

::: {.theorem #thm-dual-account-full title="Dual-Account Relative Entropy and Maximal Entropy Production Across Mutually Unbiased Record Bases" lean="D5/S3/Quantum/Divergence/DualAccountFull.dual_account_full"}
Let $d \ge 1$, and let $Z, X$ be two complete orthogonal rank-one record bases satisfying mutual unbiasedness:

$$
\forall j, k \in \{0, \dots, d-1\}, \qquad |\langle z_j, x_k\rangle|^2 = \frac{1}{d}.
$$

Let $\rho$ be a $d$-dimensional density state diagonal in $Z$ ($\Pi_Z(\rho) = \rho$), let $\sigma = \Pi_X(\rho)$ be its unread state pinched in $X$, and write $\omega := \frac{1}{d}I_d$ for the maximally mixed state. Then all five statements hold:

1. **Mutually unbiased pinching reaches the maximally mixed center**: $\sigma = \omega$;
2. **Relative-entropy reference equivalence**: $D(\rho \,\|\, \sigma) = D(\rho \,\|\, \omega)$;
3. **Entropy-freedom identity**: $D(\rho \,\|\, \sigma) = \ln d - S(\rho)$ (paired with $0 \le S(\rho) \le \ln d$ and $D(\rho \,\|\, \sigma) \ge 0$ in [`entropy_freedom_segment`](lean:D5/S3/Quantum/Divergence/DualAccountFull.entropy_freedom_segment));
4. **Equality of relative entropy and von Neumann entropy production**: $S(\sigma) - S(\rho) = D(\rho \,\|\, \sigma)$;
5. **Uniqueness of the cross-basis fixed point**: $\Pi_X(\rho) = \rho \iff \rho = \omega$.
:::

::: proof
Expanding $\rho = \sum_j p_j Z_j$ ($\sum_j p_j = 1$) and pinching in $X$ assigns weight $\sum_j p_j \cdot \frac{1}{d} = \frac{1}{d}$ to every channel, so $\sum_k X_k = I_d$ gives $\sigma = \omega$ (claims 1 and 2). Since $-\Tr(\rho\ln\omega) = \ln d = S(\omega)$, the definition of relative entropy yields $D(\rho \,\|\, \omega) = \ln d - S(\rho) = S(\sigma) - S(\rho)$ (claims 3 and 4). Finally, $\Pi_X(\rho) = \rho$ forces $\rho = \sigma = \omega$, and the converse is immediate (claim 5). The full proof is checked by the Lean kernel.
:::

Specialize [@thm-dual-account-full] to a single qubit ($d = 2$) starting in a pure record state ($S(\rho) = 0$): pinching in a mutually unbiased basis raises the system's von Neumann entropy from $0$ to $\ln 2$, converting the deleted coherence area into

$$
\Delta S_{\mathrm{pinch}} = S(\sigma) - S(\rho) = D(\rho \,\|\, \omega) = \ln 2 \text{ nats} \;\;(1\text{ bit})!
$$

::: {.viz src="erasure-ledger" preset="pinch" height="500"}
**Turn, then pinch: ln 2 more entropy.** During the 90° turn the amber arrow swings from |0⟩ to lying flat and the “system S” column on the right does not move; at the pinch the magenta sideways part is wiped out, leaving only a dashed outline of its old length, the arrow shrinks to the centre, the entropy column rises to the dashed ln 2 line, and the heat paid is still 0 ([@thm-dual-account-full]).
:::

**Not only pinching: no process makes two states more distinguishable.** [@thm-dual-account-full] keeps the ledger for one particular operation, basis pinching. Widen the question. Send two states $\rho$ and $\sigma$ through the same physical process (noise, a measurement whose result is thrown away, a coupling to an environment that is then discarded). What happens to the relative entropy between them? The answer is the same for **every** finite-dimensional quantum channel: it can only go down.

::: {.theorem #thm-channel-data-processing title="The Data Processing Inequality: Quantum Channels Do Not Increase Relative Entropy" lean="D5/S3/Quantum/Divergence/CanonicalChannelDPI.extended_quantum_relative_entropy_channel_dpi"}
Let $a$ and $b$ be nonempty finite index sets and $\Phi$ a finite-dimensional quantum channel from complex $a \times a$ matrices to complex $b \times b$ matrices, that is, a completely positive, trace-preserving linear map. For density states (positive semidefinite matrices of trace $1$) $\rho$ and $\sigma$ on $a$, write the relative entropy with its support convention as

$$
D(\rho \,\|\, \sigma) =
\begin{cases}
\operatorname{Tr}\bigl(\rho(\log\rho - \log\sigma)\bigr), & \operatorname{supp}\rho \subseteq \operatorname{supp}\sigma, \\
+\infty, & \text{otherwise},
\end{cases}
$$

where $\log$ is the natural logarithm (taken as $0$ on zero eigenvalues) and $\operatorname{supp}\rho \subseteq \operatorname{supp}\sigma$ means that every vector annihilated by $\sigma$ is also annihilated by $\rho$. Then

$$
D\bigl(\Phi(\rho) \,\|\, \Phi(\sigma)\bigr) \le D(\rho \,\|\, \sigma).
$$
:::

::: proof
If the support of $\rho$ is not inside that of $\sigma$, the right-hand side is $+\infty$ and there is nothing to prove. Otherwise Lean writes the channel in Kraus form $\Phi(X) = \sum_c K_c X K_c^\dagger$ ($\sum_c K_c^\dagger K_c = I$) and puts the spectra of the two states together into Petz's "relative modular operator" data. On each side, the relative entropy becomes minus the quadratic form, on a unit vector, of the logarithm of a diagonal "ratio operator" (ratios of eigenvalues). The Kraus operators assemble into a contraction $V$ ($V^\dagger V \le I$) that carries the unit vector of one side to that of the other and, sandwiching the two ratio operators, satisfies an operator inequality. The logarithm is operator monotone and operator concave, so the contraction cannot push one quadratic form past the other; changing sign gives the theorem. The full proof is checked by the Lean kernel.
:::

Two consequences follow from the theorem by hand:

- **Unitary processes keep relative entropy (manual derivation).** $\rho \mapsto U\rho U^\dagger$ is a channel, and so is its inverse $\rho \mapsto U^\dagger\rho U$. Applying [@thm-channel-data-processing] in both directions gives $D(U\rho U^\dagger \,\|\, U\sigma U^\dagger) \le D(\rho \,\|\, \sigma) \le D(U\rho U^\dagger \,\|\, U\sigma U^\dagger)$, so equality holds. Not a bit of distinguishability is lost, which is exactly what §8.1 means by "reversible".
- **A quantum H-theorem (manual derivation).** If a channel has a fixed state, $\Phi(\sigma) = \sigma$, then for every $\rho$, $D(\Phi^{n+1}\rho \,\|\, \sigma) = D(\Phi(\Phi^n\rho) \,\|\, \Phi(\sigma)) \le D(\Phi^n\rho \,\|\, \sigma)$: repeating the same process never lets the relative entropy to the fixed state climb back up.

::: {.example #ex-channel-data-processing-qubit title="One Qubit: Relative Entropy Under Depolarizing, Pinching and Rotation"}
Natural logarithms throughout; values are rounded to the digits shown and computed directly from eigendecompositions of $2 \times 2$ matrices.

**Depolarizing towards $I/2$.** Take $\rho = \operatorname{diag}(0.9, 0.1)$ (Bloch vector $(0, 0, 0.8)$) and $\sigma = I/2$. The depolarizing channel $\Phi_\lambda(X) = \lambda X + (1 - \lambda)\operatorname{Tr}(X)\, I/2$ shrinks Bloch vectors by the factor $\lambda$ and leaves $I/2$ fixed. Since $D(\rho \,\|\, I/2) = \ln 2 - S(\rho)$ (manual derivation),

| $\lambda$ | $1$ | $0.75$ | $0.5$ | $0.25$ | $0$ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $D(\Phi_\lambda\rho \,\|\, I/2)$ | $0.3681$ | $0.1927$ | $0.0823$ | $0.0201$ | $0$ |

Applying $\Phi_{1/2}$ again and again, $n = 0, 1, 2, 3, 4$ times, gives $0.36806$, $0.08228$, $0.02014$, $0.00501$, $0.00125$: the quantum H-theorem above.

**From infinity to finite.** $\lvert 0\rangle\langle 0\rvert$ and $\lvert +\rangle\langle +\rvert$ are two different pure states whose supports do not contain each other, so their relative entropy is $+\infty$. After depolarizing, both have full rank and the relative entropy is finite: $1.325$ at $\lambda = 0.9$, $0.2747$ at $\lambda = 0.5$, $0.0100$ at $\lambda = 0.1$.

**Pinching can erase every difference.** $\lvert +\rangle\langle +\rvert$ and $\lvert -\rangle\langle -\rvert$ are also at $+\infty$; pinched in the $Z$ basis (keeping only the diagonal) both become $I/2$, and the relative entropy is $0$: an observer who records only $Z$-basis readings can no longer tell them apart.

**Rotation keeps it, pinching lowers it.** For two general states with Bloch vectors $(0.3, 0.2, 0.5)$ and $(-0.1, 0.4, 0.2)$, the relative entropy is $0.1602$; after a rotation by $0.7$ radians about the $y$-axis it is still $0.1602$; after pinching in the $Z$ basis it drops to $0.0499$.
:::

::: {.viz src="erasure-ledger" preset="dpi" height="500"}
**Two states sent through the same process are only ever pushed closer.** The amber $\rho$ starts at $\lvert 0\rangle$ and the grey dashed $\sigma$ at $\lvert +\rangle$, so at first $D(\rho \,\|\, \sigma) = +\infty$. Depolarizing with $\lambda = 0.5$ shrinks both points together along their radii towards the centre, and $D$ drops to $0.2747$; a turn of $0.7$ rad about $y$ turns both rigidly, and $D$ stays; pinching in the $Z$ basis drops both onto the cyan vertical line, and $D$ falls to $0.258$; two more depolarizations lower it further. The dotted lines are the paths of the two points; on the right there is one bar per step, none taller than the one before ([@thm-channel-data-processing]; the equality across the turn is a hand derivation, and the bars are computed from $2 \times 2$ matrices).
:::

::: {.remark #rem-channel-dpi-literature title="Literature result, not formalized in this book"}
The following are **literature results, not formalized in this book**:

- the monotonicity was first proved by G. Lindblad (1975) for completely positive trace-preserving maps and by A. Uhlmann (1977) in a more general setting;
- the quantum Stein lemma gives relative entropy its operational meaning as the optimal asymptotic type-II error exponent for testing i.i.d. copies of $\rho$ against $\sigma$, with type-I error bounded by a fixed $0 < \epsilon < 1$, so "$D$ only goes down" reads "no preprocessing makes the hypothesis test easier";
- the monotonicity also holds for trace-preserving maps that are merely positive, not completely positive (A. Müller-Hermes and D. Reeb, 2017).
:::

> A process can only erase differences, never create them.

## 8.2 Two-Stage Geometric Picture of Coherence-Deletion Entropy Production and Landauer's Principle {#sec-landauer-principle-geometry}

A complete cycle of "unread measurement followed by register reset" starting from a pure superposition comprises two distinct stages, separating **Stage A (unital basis pinching / coherence deletion, formalized in this book)** cleanly from **Stage B (non-unital logical reset / bath heat dissipation in the physics literature)**:

- **Stage A (Unital basis pinching / coherence deletion, formalized in our Lean modules)**: A reversible unitary gate $U$ rotates a state into $\rho_U := U\rho U^*$ ([`unitaryConjugateState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.unitaryConjugateState)) at zero entropy cost ($S(\rho_U) = S(\rho)$); computational-basis diagonal pinching $\Pi(\rho_U) := \operatorname{basisPinchingState}(\rho_U)$ ([`basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.basisPinchingState), whose diagonal entropy expansion is given by [`von_neumann_entropy_basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.von_neumann_entropy_basisPinchingState)) then crushes the two-dimensional transverse coherence area flat onto the diagonal. Stage A ([@thm-entropy-production-coherence-deletion], [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity)) establishes the **dimensionless system von Neumann entropy increase** $\Delta S_{\mathrm{pinch}} = S(\Pi(\rho_U)) - S(\rho) = D(\rho_U \,\|\, \Pi(\rho_U)) \ge 0$ ($+\ln 2$ nats for $\lvert +\rangle\langle +\rvert \mapsto \frac{1}{2}I_2$) under unital computational-basis pinching ($\Pi(I_n) = I_n$); this formal theorem does not specify a system Hamiltonian, thermal bath, or Landauer reset heat cost (see [@rem-landauer-thermodynamic-bridge-literature]).

::: {.remark #rem-landauer-stage-b-statement-literature title="Stage B: Landauer's Principle and Finite-Bath Reset Heat Dissipation (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** In 1961, Rolf Landauer formulated **Landauer's principle** (the slogan *information is physical* comes from his 1991 article): irreversibly erasing $1$ bit of information in an environment at temperature $T$ must dissipate at least $\Delta Q \ge k_B T \ln 2$ of heat. In **Stage B (non-unital logical reset / Landauer heat dissipation; detailed citations in [@rem-landauer-thermodynamic-bridge-literature])**, resetting the pinched mixed register ($\frac{1}{2}I_2$, $S = \ln 2$) back to a pure reference state $\lvert 0\rangle\langle 0\rvert$ ($S = 0$) for reuse compresses the system's entropy by $\Delta S_S := S(\rho_{\mathrm{init}}) - S(\rho_{\mathrm{final}}) = +\ln 2$. By Landauer's principle and the Reeb–Wolf finite-bath identity $\beta\Delta Q_{\mathrm{bath}} = \Delta S_S + I(S':E') + D(\rho_E'\,\|\,\rho_E) \ge \Delta S_S$, the $\ln 2$ nats of mixture generated by Stage A coherence deletion must ultimately be expelled during Stage B reset as at least $Q_L = k_B T \ln 2$ of heat into a thermal bath at temperature $T$.
:::

In the Lean module `Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity`, the diagonal functional-calculus theorems [`cfc_diagonal`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.cfc_diagonal), [`cfc_log_diagonal`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.cfc_log_diagonal), and [`von_neumann_entropy_basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.von_neumann_entropy_basisPinchingState) culminate in the main theorem below: **along any discrete trajectory $\rho(k+1) = \Pi(U\rho(k)U^*)$ generated by alternating unitary conjugation $U$ and computational-basis pinching $\Pi$, each step's von Neumann entropy increase equals the quantum relative entropy of deleted coherence $D\bigl(\rho_U(k) \,\big\|\, \Pi(\rho_U(k))\bigr) \ge 0$, and the cumulative $N$-step entropy production equals the sum of single-step coherence-deletion divergences!**

::: {.theorem #thm-entropy-production-coherence-deletion title="Single-Step and Cumulative Entropy Production of Unitary Evolution Followed by Basis Pinching" lean="D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity"}
Let $n$ be a finite index set, $U \in U(n, \mathbb{C})$ a unitary matrix, and $\rho : \mathbb{N} \to \mathcal{D}(n)$ a discrete-time sequence of density states. Write $\rho_U(k) := U\rho(k)U^*$ ([`unitaryConjugateState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.unitaryConjugateState)) and let $\Pi$ denote computational-basis diagonal pinching ([`basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.basisPinchingState)). If $\rho(k + 1) = \Pi(\rho_U(k))$ for all $k \in \mathbb{N}$, then:

1. **Single-step coherence-deletion identity and nonnegativity**: for every $k \in \mathbb{N}$,
   $$
   S\bigl(\rho(k + 1)\bigr) - S\bigl(\rho(k)\bigr) = D\Bigl(\rho_U(k) \,\Big\|\, \Pi\bigl(\rho_U(k)\bigr)\Bigr) \ge 0;
   $$
2. **Cumulative $N$-step telescoping identity**: for every $N \in \mathbb{N}$,
   $$
   S\bigl(\rho(N)\bigr) - S\bigl(\rho(0)\bigr) = \sum_{k=0}^{N-1} D\Bigl(\rho_U(k) \,\Big\|\, \Pi\bigl(\rho_U(k)\bigr)\Bigr).
   $$
:::

::: proof
Unitary conjugation preserves the spectrum, so $S(\rho_U(k)) = S(\rho(k))$. By the diagonal logarithm functional calculus [`cfc_log_diagonal`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.cfc_log_diagonal) and [`von_neumann_entropy_basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.von_neumann_entropy_basisPinchingState), $\Tr\bigl(\rho_U(k)\ln\Pi(\rho_U(k))\bigr) = -S\bigl(\Pi(\rho_U(k))\bigr)$, giving $D(\rho_U(k)\,\|\,\Pi(\rho_U(k))) = S(\rho(k+1)) - S(\rho(k))$, which is nonnegative by Klein's inequality (claim 1). Telescoping the sum over $0 \le k < N$ gives claim 2. The full proof is checked by the Lean kernel.
:::

For the unread-pinching model considered in this chapter, this is the geometric ledger behind the Second Law in quantum mechanics: **every irreversible pinching entropy increase is the exact geometric remainder $D\bigl(\rho_U(k) \,\big\|\, \Pi(\rho_U(k))\bigr) \ge 0$ sliced off when a two-dimensional oriented area $\vv{A}\wedge\vv{B}$ is flattened onto a one-dimensional diagonal line!**

::: {.viz src="erasure-ledger" preset="steps" height="500"}
**Pinching step by step: each block of entropy is that step's D.** Turn by 50° and pinch, three times over: the amber arrow drops step by step onto the cyan record line and gets shorter; the entropy column stacks up block by block, each block marked D₁, D₂, D₃, and together they make the total rise ([@thm-entropy-production-coherence-deletion]).
:::

::: {.example #ex-landauer-one-bit-ledger title="Two-Stage 1-Bit (ln 2) Ledger: Hadamard Wave Creation, Unital Z-Basis Pinching, and Non-Unital Landauer Reset"}
Follow a single qubit starting at the pure north pole $\rho_0 = \lvert 0\rangle\langle 0\rvert$, rotated by Hadamard $H = \frac{1}{\sqrt{2}}(X + Z)$ to the equatorial superposition $\rho_H = H\rho_0 H^* = \lvert +\rangle\langle +\rvert$, pinched in the computational $Z$ basis to $\Pi(\rho_H) = \frac{1}{2}I_2$, and finally reset to $\lvert 0\rangle\langle 0\rvert$ in a room-temperature bath:

1. **Unitary preparation (Hadamard rotation $\rho_0 \mapsto \rho_H$)**:
   $$
   \rho_0 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \;\xrightarrow{\;H\,\cdot\,H^*\;}\; \rho_H = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}.
   $$
   Unitary rotation preserves the eigenvalue spectrum and is isentropic: $S(\rho_H) = S(\rho_0) = 0$, purity remains $\Tr(\rho_H^2) = 1$, and off-diagonal coherence $\rho_{01} = \rho_{10} = \frac{1}{2}$ is opened.
2. **Stage A (Unital computational-basis pinching $\rho_H \mapsto \Pi(\rho_H) = \frac{1}{2}I_2$, Lean-formalized)**:
   - **Hilbert–Schmidt coherence mass ([@thm-pinching-pythagorean])**: Total squared norm $\langle\rho_H, \rho_H\rangle_{\mathrm{HS}} = 1$ splits orthogonally into diagonal population norm $\langle\Pi(\rho_H), \Pi(\rho_H)\rangle_{\mathrm{HS}} = (\frac{1}{2})^2 + (\frac{1}{2})^2 = \frac{1}{2}$ and discarded off-diagonal coherence mass $|\rho_{01}|^2 + |\rho_{10}|^2 = (\frac{1}{2})^2 + (\frac{1}{2})^2 = \frac{1}{2}$;
   - **System von Neumann entropy production ([@thm-dual-account-full] & [@thm-entropy-production-coherence-deletion])**: Unital pinching deletes the off-diagonal coherence area and raises the **system's own** dimensionless von Neumann entropy by
     $$
     \Delta S_{\mathrm{pinch}} = S\bigl(\Pi(\rho_H)\bigr) - S(\rho_0) = D\Bigl(\lvert +\rangle\langle +\rvert \,\Big\|\, \frac{1}{2}I_2\Bigr) = \ln 2 \approx 0.693147\text{ nats} = 1\text{ bit}.
     $$
3. **Stage B (Non-unital logical reset $\frac{1}{2}I_2 \mapsto \lvert 0\rangle\langle 0\rvert$ at $T = 300\text{ K}$; literature result, not formalized in this book — see [@rem-landauer-thermodynamic-bridge-literature])**:
   Compressing the maximally mixed register $\frac{1}{2}I_2$ ($S = \ln 2$) back to the pure reference state $\lvert 0\rangle\langle 0\rvert$ ($S = 0$) reduces system entropy by $\Delta S_S = S(\frac{1}{2}I_2) - S(\lvert 0\rangle\langle 0\rvert) = +\ln 2$. The Landauer heat lower bound for ideal one-bit reset is $Q_L = k_B T\ln 2$; pure-state reset and saturation are ideal limits and cannot be realized exactly in the stated finite Gibbs-bath model. With Boltzmann's constant $k_B \approx 1.380649 \times 10^{-23}\text{ J/K}$ at $T = 300\text{ K}$, this bound evaluates to:
   $$
   Q_L = k_B T \ln 2 \approx (1.380649 \times 10^{-23}\text{ J/K}) \times (300\text{ K}) \times 0.693147 \approx 2.87 \times 10^{-21}\text{ J}\;(\approx 17.9\text{ meV}).
   $$
:::

::: {.viz src="erasure-ledger" preset="cycle" height="500"}
**Two stages: entropy goes into the system, then out as heat.** In stage A (turn by 90°, then pinch) the entropy column rises to ln 2 while the heat stays 0; in stage B the ideal reset pulls the arrow back to |0⟩, the entropy column drops to 0, and the heat paid rises to ln 2, just touching the “floor” line. The heat of stage B is a literature result, and the “ideal reset” is the limit in which the bound is attained; see [@rem-landauer-thermodynamic-bridge-literature].
:::

::: {.remark #rem-density-matrix-balance-inputs-literature title="Density-Matrix Reservoir and Unitary Balances: Matrix Results and Physical Interfaces"}
Stage B of [@ex-landauer-one-bit-ledger] quoted the inequality $\beta\Delta Q_{\mathrm{bath}} \ge \Delta S_S$. The underlying finite-matrix balances already have frozen sources; connecting them to physical heat requires additional conditions (see [@rem-landauer-thermodynamic-bridge-literature] for the physical background):

- **Matrix source for the reservoir balance**: for a finite nonempty carrier, Hermitian $H_E$, any real $\beta$, and Gibbs initial state $\rho_E = e^{-\beta H_E}/Z_E$, the [reservoir energy-difference identity](lean:D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.gibbs_relative_entropy_energy_difference) gives $D = \beta\Delta E_E - \Delta S_{\mathrm{res}}$; the final state may be singular and need not commute with $H_E$. The underlying [Gibbs decomposition](lean:D5/S3/Quantum/Divergence/GibbsVariationalIdentity.gibbs_variational_identity) uses the dimensionless generator $K = -\beta H_E$, and [positive definiteness of the Gibbs state](lean:D5/S3/Quantum/Divergence/GibbsVariationalIdentity.gibbs_state_posDef) makes the reference positive definite. Only after identifying the mean-energy change for the same fixed $H_E$ with heat $Q$ do we write $\beta Q = \Delta S_{\mathrm{res}} + D$;
- **Matrix source for the unitary balance**: for any joint density state and joint unitary evolution, the [marginal entropy-change identity](lean:D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.marginal_entropy_change_eq_mutual_information_change) gives $\Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}} = I_{\mathrm{final}} - I_{\mathrm{initial}}$. With actual partial traces, the [system marginal of a product state](lean:D5/S3/Quantum/Information/PartialTraceMutualInformation.marginalRight_productState) (`marginalRight`) and its [reservoir marginal](lean:D5/S3/Quantum/Information/PartialTraceMutualInformation.marginalLeft_productState) (`marginalLeft`) recover the respective factors, and [zero mutual information of product states](lean:D5/S3/Quantum/Information/PartialTraceMutualInformation.quantumMutualInformation_productState) also allows singular factors. Thus a product initial state reduces the relation to $I = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}}$, without requiring a thermal initial system state;
- **Algebraic consequence**: eliminating $\Delta S_{\mathrm{res}}$ gives $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$ (where $\Delta S_{\mathrm{sys}}$ is final minus initial system entropy, so $-\Delta S_{\mathrm{sys}}$ matches $\Delta S_S$ in [@ex-landauer-one-bit-ledger]).

The matrix sources use a real-valued trace-log expression for $D$ with their total-function logarithm convention; the book's general DPI instead uses extended relative entropy with a support condition.

The two remainders can also be connected to existing matrix results for this same actual protocol. For the final mutual information, relabel $S\times E$ as $S\times(\{*\}\times E)$ and apply [strong subadditivity](lean:D5/S3/Quantum/Information/StrongSubadditivity.strong_subadditivity) with a singleton middle system. Its entropy is zero, and the other two partial traces are the original final system and bath marginals. The [entropy carrier bridge](lean:D5/S3/Quantum/Information/StrongSubadditivity.entropy_toMState) and [relabeling invariance](lean:D5/S3/Quantum/Information/StrongSubadditivity.entropy_relabelState) preserve the same matrix and natural-log entropy. Thus $I(S':E')\ge0$, without requiring invertible marginals.

For the bath remainder, the Gibbs reference $\rho_E$ is positive definite, so $\ker\rho_E\subseteq\ker\rho_E'$ holds automatically. Positive semidefinite trace-one matrices are bounded above by the identity. Apply the [actual-matrix strong Klein inequality](lean:D5/S3/Quantum/Divergence/SpectralCeilingRelativeEntropy.actual_matrix_spectral_ceiling_strong_klein) on this same bath carrier at spectral ceiling $M=1$: the two unit traces cancel, and discarding the nonnegative Hilbert–Schmidt remainder gives $D(\rho_E'\|\rho_E)\ge0$. Functional calculus under the star-algebra equivalence transports its two matrix logarithms to the same relative-entropy expression used in the energy-difference identity. The argument throughout uses the real-valued trace-log expression in the energy-difference identity. The positive definite Gibbs reference supplies the support condition required in this application; the final state may still be singular.

Consequently, for arbitrary finite nonempty system and bath carriers, any system density state $\rho_S$, a fixed Hermitian $H_E$, any real $\beta$, the actual product initial state $\rho_S\otimes\rho_E$, and any joint unitary evolution, eliminating the bath entropy gives

$$
\begin{aligned}
\beta Q
&= S(\rho_S)-S(\rho_S')+I(S':E')+D(\rho_E'\|\rho_E) \\
&\ge S(\rho_S)-S(\rho_S').
\end{aligned}
$$

Here $\rho_{SE}'=U(\rho_S\otimes\rho_E)U^*$, $\rho_S'=\Tr_E\rho_{SE}'$, and $\rho_E'=\Tr_S\rho_{SE}'$: every final state and partial trace comes from that same evolution, and $Q=\operatorname{Re}\Tr\bigl(H_E(\rho_E'-\rho_E)\bigr)$. The complete [source derivation](https://github.com/the-omega-institute/trureturing/blob/a313d1ce217f58f284d14d3b7d8231c5773b8d55/Blueprint/D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.md#product-initialization-and-the-landauer-application) reuses these declarations. This application assembles the existing declarations; [@prop-landauer-identity-from-balances] retains its two real-number balance hypotheses. Entropies use natural logarithms and are measured in nats. The initial system need not be thermal, full rank, or commuting with a Hamiltonian; the joint evolution need not conserve energy. Interpreting this fixed-$H_E$ bath energy increase as dissipated heat remains a physical model premise. Division by $\beta$ gives the positive-temperature heat bound only when $\beta=1/(k_B T)>0$, $k_B>0$, and $T>0$.
:::

The two short results below isolate the purely scalar algebraic core of this accounting; taken on their own, they are conditional statements about real numbers and neither classify saturating states nor construct attainable protocols.

::: {.proposition #prop-landauer-identity-from-balances title="The Heat–Entropy–Information Identity from the Reservoir and Unitary Balances" lean="D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances"}
Let $\beta, Q, \Delta S_{\mathrm{sys}}, \Delta S_{\mathrm{res}}, I, D \in \mathbb{R}$. If the reservoir balance $\beta Q = \Delta S_{\mathrm{res}} + D$ and the unitary balance $I = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}}$ hold, then

$$
\beta\,Q \;=\; -\Delta S_{\mathrm{sys}} + I + D .
$$
:::

::: proof
Eliminate $\Delta S_{\mathrm{res}} = I - \Delta S_{\mathrm{sys}}$ between the two equations (the source file also records counterexamples showing neither hypothesis can be dropped). The full proof is checked by the Lean kernel.
:::

::: {.corollary #cor-landauer-bound-saturation title="The Landauer Lower Bound with Its Criteria for Equality and Strictness" lean="D5/S3/DivergenceSupport/LandauerBound.landauer_bound_of_balance D5/S3/DivergenceSupport/LandauerSaturation.landauer_saturation_iff D5/S3/DivergenceSupport/LandauerSaturation.landauer_strict_iff"}
Let $\beta, Q, \Delta S, I, D \in \mathbb{R}$ satisfy $\beta Q = -\Delta S + I + D$ with $I \ge 0$ and $D \ge 0$. Then:

1. **Lower bound**: $-\Delta S \le \beta\,Q$;
2. **Criterion for equality**: $-\Delta S = \beta\,Q \iff I = 0 \land D = 0$;
3. **Criterion for strictness**: $-\Delta S < \beta\,Q \iff 0 < I + D$.
:::

::: proof
The slack $\beta Q - (-\Delta S)$ equals $I + D$; since $I, D \ge 0$, its nonnegativity, vanishing, and strict positivity yield all three claims immediately. The full proof is checked by the Lean kernel.
:::

When does the Landauer bound fail to be attained? Claim 2 of [@cor-landauer-bound-saturation] gives the criterion: either correlations are left between system and reservoir ($I > 0$), or the reservoir has been pushed out of equilibrium ($D > 0$). Let us run the ledger once with the smallest reservoir one can think of.

::: {.figure src="ch08-bath-excess"}
**The cleaner one reservoir qubit erases, the faster the excess $D$ grows, while the entropy drop is capped at $\ln 2$.** Each bar is a row of the table in the example below: its full height is the heat $\beta Q$ (the number on top), the grey part is the system's entropy drop $-\Delta S_{\mathrm{sys}}$, the dashed box the reservoir's relative entropy $D$, and $I = 0$. The grey parts approach the dashed $\ln 2$ line without crossing it, while the dashed boxes keep growing. Numerical values; see [@rem-density-matrix-balance-inputs-literature] for the matrix sources and application boundaries. This figure does not constitute a verified matrix protocol; the ledger identity is [@prop-landauer-identity-from-balances].
:::

::: {.example #ex-one-qubit-reservoir-swap-erasure title="Erasing with a Single Reservoir Qubit: The Excess Heat of a Finite Reservoir"}
This is a **numerical example, not a verified matrix protocol**; see [@rem-density-matrix-balance-inputs-literature] for the frozen sources of the two density-matrix balances and their application boundaries. Every number is computed directly from the definitions and cross-checked against the identity of [@prop-landauer-identity-from-balances]. Entropies are in nats.

**Model.** The system is a maximally mixed qubit $\rho_S = \frac12 I_2$. The reservoir is also a single qubit, in the Gibbs state $\rho_E = \operatorname{diag}(p,\, 1 - p)$, where $p > \frac12$ is the ground-state population and the level spacing $E$ satisfies $\beta E = \ln\frac{p}{1-p}$. The joint unitary is the SWAP gate: afterwards the system holds $\operatorname{diag}(p, 1-p)$, the reservoir holds $\frac12 I_2$, and the two are still in a product state.

**Term by term.** Write the binary entropy as $h(p) = -p\ln p - (1-p)\ln(1-p)$.

- System entropy change: $\Delta S_{\mathrm{sys}} = h(p) - \ln 2 < 0$, an entropy decrease of $\ln 2 - h(p)$;
- Reservoir entropy change: $\Delta S_{\mathrm{res}} = \ln 2 - h(p)$;
- Final mutual information: $I = 0$ (the final state is a product), in agreement with the unitary balance $I = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}}$;
- Reservoir relative entropy: $D = D\bigl(\tfrac12 I_2 \,\big\|\, \rho_E\bigr) = -\ln 2 - \tfrac12\ln\bigl(p(1-p)\bigr)$;
- Heat: the excited-state population of the reservoir rises from $1 - p$ to $\frac12$, so $\beta Q = \beta E\,\bigl(\tfrac12 - (1 - p)\bigr) = \bigl(p - \tfrac12\bigr)\ln\frac{p}{1-p}$, which expands to $-h(p) - \tfrac12\ln\bigl(p(1-p)\bigr)$, in agreement with the reservoir balance $\beta Q = \Delta S_{\mathrm{res}} + D$.

**Numbers.**

| ground population $p$ | entropy decrease $-\Delta S_{\mathrm{sys}}$ | mutual information $I$ | relative entropy $D$ | heat $\beta Q$ | $\beta Q / (-\Delta S_{\mathrm{sys}})$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0.6$ | $0.0201$ | $0$ | $0.0204$ | $0.0405$ | $2.01$ |
| $0.75$ | $0.1308$ | $0$ | $0.1438$ | $0.2747$ | $2.10$ |
| $0.9$ | $0.3681$ | $0$ | $0.5108$ | $0.8789$ | $2.39$ |
| $0.99$ | $0.6371$ | $0$ | $1.6145$ | $2.2516$ | $3.53$ |
| $0.999$ | $0.6852$ | $0$ | $2.7612$ | $3.4465$ | $5.03$ |

Every row satisfies $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$ and the Landauer lower bound, and in every row the inequality is strict: since $D > 0$, claim 3 of [@cor-landauer-bound-saturation] rules out equality.

**Reading.** The cleaner the erasure is meant to be ($p \to 1$, the final system state approaching the pure state $\lvert 0\rangle\langle 0\rvert$), the closer the entropy decrease comes to its ceiling $\ln 2 \approx 0.6931$, while the excess term $D$ grows without bound. With one reservoir qubit and one swap, a bit cannot be erased at the price $k_B T\ln 2$; the dimensionless excess heat $\beta Q-(\ln 2-h(p))$ equals $D$, so the corresponding excess physical heat is $k_B T D$. Approaching the Landauer bound requires both $D$ and $I$ to tend to zero; a larger reservoir and a quasistatic implementation provide a standard route to this limit.
:::

::: {.viz src="erasure-ledger" preset="bath" height="500"}
**One reservoir qubit: the extra is D.** The arrow is first pinched to the centre, then swapped with a bath qubit at p = 0.9: it climbs back only to height 0.8, an entropy decrease of 0.368; the heat paid is 0.879, above the “floor” line by the hatched piece of 0.511, the D by which the bath qubit in the small disc is pushed from its equilibrium (the open ring) to the centre. Dragging the population p reproduces the table above row by row ([@cor-landauer-bound-saturation]).
:::

### Which joint states minimize heat with a single bath qubit? {#sec-qubit-bath-optimality}

The preceding SWAP takes the system as far from the maximally mixed state as this bath permits. At a smaller target bias, a rotation between $\lvert01\rangle$ and $\lvert10\rangle$ transfers only part of the bath's initial bias. The amount transferred fixes the lowest possible heat. The two qubits can still share coherence at that minimum.

::: {.theorem #thm-qubit-bath-heat-interval title="The Attained Heat Interval for a One-Qubit Bath" lean="D5/S3/Quantum/Decoherence/QubitBathHeatOptimality.unitary_heat_iff"}
Use system–bath basis order $00,01,10,11$. The initial state is $I_2/2\otimes\tau(r)$, with $\tau(r)=\operatorname{diag}((1+r)/2,(1-r)/2)$ and $0\le r\le1$. A joint unitary must leave the system in $\tau(s)$, with $0\le s\le r$. Let $Q$ be the increase in bath energy for the Hamiltonian $\operatorname{diag}(0,\Delta)$, where $\Delta>0$. The possible heat values form the entire closed interval
$$
   \left[\frac{\Delta s}{2},\,\Delta\left(r-\frac{s}{2}\right)\right].
$$
:::

::: proof
The joint spectrum has the two eigenvalues $(1+r)/4$ and $(1-r)/4$, each twice. Write the output as $(1-r)I_4/4+(r/2)P$ with a rank-two orthogonal projection $P$. If $a,b,c,d$ are its four diagonal entries and $t$ is the final bath bias measured in the energy basis, then $s+t=r(a-d)$ and $s-t=r(b-c)$. Each entry is between zero and one. This gives $s-r\le t\le r-s$.

Conversely, when $r>0$, take $P$ to project onto two orthogonal unit vectors, one in the span of $\lvert00\rangle,\lvert11\rangle$ and the other in the span of $\lvert01\rangle,\lvert10\rangle$. Choose their squared first amplitudes as $(1+(s+t)/r)/2$ and $(1+(s-t)/r)/2$. Both marginals are diagonal because each superposition connects strings that differ in both bits. The resulting system and bath biases are $s$ and $t$. Each such projection is a unitary image of the initial high eigenspace. Finally, $Q=\Delta(r-t)/2$. At $r=0$ the unique joint state is $I_4/4$.
:::

::: {.theorem #thm-qubit-bath-optimal-entanglement title="All Minimum-Heat Outputs and Their Entanglement Boundary" lean="D5/S3/Quantum/Decoherence/QubitBathHeatOptimality.minimum_heat_output_iff D5/S3/Quantum/Decoherence/QubitBathHeatOptimality.minimum_heat_separable_iff"}
At $r=0$ the unique output is $I_4/4$. For $r>0$, at the minimum $Q=\Delta s/2$, the joint outputs are exactly
$$
  \frac{1-r}{4}I_4+
  \frac r2\bigl(\lvert00\rangle\langle00\rvert+
     \lvert v_\theta\rangle\langle v_\theta\rvert\bigr),\qquad
  \lvert v_\theta\rangle=
     \sqrt{\frac{s}{r}}\lvert01\rangle+
     e^{i\theta}\sqrt{1-\frac{s}{r}}\lvert10\rangle .
$$
Every minimum-heat output at the same $r,s$ is entangled if $4s(r-s)>1-r^2$. Every output in this family is separable if $4s(r-s)\le1-r^2$, including the equality case. At $s=0$ or $s=r$ the phase drops out and the output is a product.
:::

::: proof
At the lowest heat $t=r-s$, so $a=1$ and $d=0$. A projection with these entries fixes $\lvert00\rangle$ and annihilates $\lvert11\rangle$. Its restriction to the other two basis vectors is a rank-one projection, with first squared amplitude $s/r$. This gives the displayed family, and its marginals give the required heat.

The lone off-diagonal pair has squared magnitude $s(r-s)/4$. The partial transpose of the bath moves it into the $00$–$11$ block, whose diagonal product is $(1-r^2)/16$. A negative determinant gives a negative eigenvalue and rules out separability. When the determinant is nonnegative, the same off-diagonal entry can be produced by a product vector averaged over four common local phases. The missing diagonal weights are nonnegative because both relevant $2\times2$ blocks have nonnegative determinant. Adding them as coordinate product states proves separability.
:::

For the bath with ground population $p=0.9$, the bias is $r=4/5$. A target $s=2/5$ can be reached with heat anywhere from $\Delta/5$ to $3\Delta/5$. All outputs attaining $\Delta/5$ are entangled, while the full SWAP at $s=r$ ends in a product. The two results concern bath energy for arbitrary joint unitaries. With a system Hamiltonian of the same gap, an energy-conserving rotation of the one-excitation subspace realizes the minimum-heat family.

Away from minimum heat, the same heat can come with different amounts of entanglement. The bath energy reads only the component $t=r-2Q/\Delta$ of the final bath Bloch vector along the energy axis. Write $b$ for the vector's length. Components perpendicular to the energy axis can change $b$ while $Q$ stays fixed.

::: {.theorem #thm-qubit-bath-negativity-radius title="The Partial-Transpose Spectrum from the Two Marginal Biases" lean="D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.partialTranspose_spectrum D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.negativity_eq"}
Use the initial state and target system marginal $\tau(s)$ above, with $0\le s\le r\le1$. After partially transposing the bath, the four joint eigenvalues, counted with multiplicity, are

$$
\frac{1\pm\sqrt{r^2+4sb}}{4},
\qquad
\frac{1\pm\sqrt{r^2-4sb}}{4}.
$$
Here $b$ comes from an attainable joint state. The entanglement negativity, the sum of the magnitudes of the negative partial-transpose eigenvalues, is $F(b)=\max(0,\sqrt{r^2+4sb}-1)/4$.
:::

::: {.proof #pf-qubit-bath-negativity-radius}
Center the joint state by setting $X=4\rho-I$. The rank-two projection gives $X^2=r^2I$. Conjugating the bath partial transpose of $X$ by the bath Pauli $Y$ gives $K=\operatorname{Tr}_B(X)\otimes I-X$. The calibrated system marginal gives $K^2=r^2I-4sZ\otimes B$, where $Z$ is Pauli $Z$ on the system and $B=\operatorname{Tr}_S(X)/2$ has eigenvalues $\pm b$. The eigenvalues of $K$ sum to zero. The block equation for $X^2$ makes $2s$ times the difference of the two system-diagonal bath blocks of $X$ a scalar matrix. It therefore pairs to zero with the traceless matrix $B$. Using the expression for $K^2$ then gives $\operatorname{Tr}(K^3)=0$, including when $s=0$. For four numbers with zero sum, the sum of cubes factors into a constant times three pair sums. One pair therefore sums to zero, and the remaining pair does as well. Write the two pairs as $\pm u$ and $\pm v$. Taking the trace of $K^2$ gives $u^2+v^2=2r^2$. Squaring $K^2$ and taking the trace gives $u^4+v^4=2(r^4+(4sb)^2)$. The squared values are therefore $r^2+4sb$ and $r^2-4sb$, including coincident and zero levels. Shifting and scaling by $(I+K)/4$ yields the displayed spectrum. The smaller square root is at most $r\le1$, so the negativity comes entirely from the larger root. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-qubit-bath-negativity-heat-range title="The Exact Negativity Interval at Fixed Heat" lean="D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.bathBlochRadius_heat_iff D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.negativity_heat_range"}
In the same model, fix attainable heat $Q\in[\Delta s/2,\Delta(r-s/2)]$. The exact range of bath radii over joint unitaries is $[|r-2Q/\Delta|,r-s]$. The attainable negativities fill the interval

$$
\left[F\bigl(|r-2Q/\Delta|\bigr),\ F(r-s)\right].
$$
:::

::: {.proof #pf-qubit-bath-negativity-heat-range}
The radius is at least the magnitude of its energy-axis projection. To bound it above, rotate the bath bias onto the energy axis and apply the heat bounds. Conversely, first construct a diagonal bath marginal with the desired radius, then rotate it locally to realize the required projection $t$. This attains every radius in the interval. The continuous, nondecreasing function $F$ gives the full negativity interval. The full proof is checked by the Lean kernel.
:::

For $r=1$, $s=1/2$, and $Q=\Delta/2$, the negativity varies continuously from $0$ to $(\sqrt2-1)/4$ at that one heat value. At minimum heat, $|t|=r-s$ and the interval collapses to one value.

## 8.3 Observer Memory and the Arrow of Time: Why "Remembering the Past" Must Consume Free Energy {#sec-observer-memory-time-arrow}

Now turn the lens onto the **observer's own memory register**, confirming the second epigraph of this chapter: *"So everything is settled, without a single exception — even the structure of the observer works this way."*

When an observer (or environment) copies a system's state via the controlled-copy gate $U_{\mathrm{copy}}$, [@thm-reduced-access-defect] in [Chapter 4](ch04-decoherence.md) already established the split between global unitary reversibility and local partial-trace non-recoverability. The Lean module `Quantum/Decoherence/CanonicalRecordAccessRecovery` verifies that the canonical copied-address joint state $R_{\mathrm{canon}}(\tau)$ coincides with Chapter 4's controlled permutation-copy record ([`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior)), transferring the full access-defect package directly:

::: {.theorem #thm-reduced-irreversibility-access-defect title="Canonical Controlled-Record Marginal Coincidence and Impossibility of Local Recovery" lean="D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.reduced_irreversibility_is_canonical_record_access_defect"}
Let $\rho, \sigma \in M_2(\mathbb{C})$ be single-qubit matrices with equal diagonals ($\rho_{ii} = \sigma_{ii}$) and at least one distinct off-diagonal entry ($\rho_{ij} \neq \sigma_{ij},\, i \neq j$). Write $U_{\mathrm{copy}}$ for the controlled address-copy operator, $B(\tau)$ for the blank-environment embedding, and $R_{\mathrm{canon}}(\tau)$ for the canonical copied-address joint state. Then:

1. **Global unitary writing and exact adjoint reversal**: $U_{\mathrm{copy}}$ is unitary, maps $B(\rho), B(\sigma)$ to $R_{\mathrm{canon}}(\rho), R_{\mathrm{canon}}(\sigma)$, and its adjoint $U_{\mathrm{copy}}^*$ restores both to $B(\rho), B(\sigma)$;
2. **Coincident reduced marginals yet distinct global records**: $\Tr_{\mathrm{env}}\bigl(R_{\mathrm{canon}}(\rho)\bigr) = \Tr_{\mathrm{env}}\bigl(R_{\mathrm{canon}}(\sigma)\bigr)$, whereas $R_{\mathrm{canon}}(\rho) \neq R_{\mathrm{canon}}(\sigma)$;
3. **No reduced-state recovery map**: no map $\mathcal{R}$ acting on the single-qubit reduced state alone can simultaneously recover both $R_{\mathrm{canon}}(\rho)$ and $R_{\mathrm{canon}}(\sigma)$ from their common partial trace.
:::

::: proof
By [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior), the canonical copied-address record agrees with the controlled permutation-copy record of [@thm-reduced-access-defect], so rewriting reduces all assertions immediately to [@thm-reduced-access-defect]: orthogonal branch records wipe out off-diagonals under $\Tr_{\mathrm{env}}$ while keeping the joint states distinct, ruling out any single-valued local inverse. The full proof is checked by the Lean kernel.
:::

::: {.viz src="erasure-ledger" preset="copy" height="500"}
**Copying: the local entropy rises, no heat is paid, and it can be undone.** After a 90° turn the state is copied into the record bit E: on the system's side the amber arrow $\rho$ shrinks to the centre, the entropy column rises to ln 2 (hatched: only the local entropy), and the heat paid is 0. The grey dashed arrow $\sigma$ has the same diagonal as $\rho$ and the opposite sideways part; after the copy it shrinks to the same point at the centre, so locally the two states coincide. The next step undoes the copy: each arrow goes back to where it was, and the entropy is back to 0 ([@thm-reduced-irreversibility-access-defect]).
:::

Why, then, can't a macroscopic observer simply apply $U_{\mathrm{copy}}^*$ to run time backward? Because in the real world a system does not copy its record into a single isolated ancilla; it broadcasts redundant records across a finite copy family $\mathrm{Copy}$ of environmental degrees of freedom (photons, phonons, air molecules, detector pointers, and the observer's own memory cells)!

In the Lean module `ObserverMemory/JointCoherentReversal`, we formalize this multi-copy memory structure and conjugated-overlap reversal protocol on a finite copy index set $\mathrm{Copy}$. Each copy $l \in \mathrm{Copy}$ contributes a branch overlap $c_l(i, j)$; the forward channel $\Phi_{\mathrm{fwd}}(\rho)$ multiplies $\rho_{ij}$ by $\prod_{l \in \mathrm{Copy}} c_l(i, j)$, while reversing records on a subset $S \subseteq \mathrm{Copy}$ ([`reverseRecord`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseRecord), [`reverseOn`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseOn)) defines the reversal channel $\Phi_{\mathrm{rev}, S}$ ([`reverseChannelOn`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseChannelOn)):

- Lemma [`reverse_record_overlap`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverse_record_overlap) proves that reversing a record conjugates its overlap ($c_l \mapsto \overline{c_l}$); when every reversed copy is unimodular ($\overline{c_l} c_l = 1$), forward and reversed factors cancel to $1$, so reversing **all** copies restores $\rho_{ij}$ identically ([`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal));
- Yet if even a **single surviving copy** $k \in \mathrm{Copy}$ escapes reversal and carries a nontrivial overlap $c_k(i, j) \neq 1$, theorem [`one_surviving_copy_composition_apply`](lean:D5/S3/ObserverMemory/JointCoherentReversal.one_surviving_copy_composition_apply) and the proposition below prove that **no nonzero coherence entry $\rho_{ij} \neq 0$ can be restored** (see also the explicit two-copy certificate [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate)).

::: {.figure src="ch08-surviving-copy"}
**Rewinding undoes only the unit-modulus phases; the copy $k$ left over keeps its $c_k$.** In the complex plane the grey dashed arrow is the original coherence $\rho_{01}$. Going forward it turns along the unit circle through the phases of copies 1 and 2 (cyan arcs), then copy $k$ shortens and turns it (magenta segment); rewinding, the phases of copies 1 and 2 turn back along the smaller circle (cyan dashed arcs) and it stops at the amber arrow $c_k\rho_{01}$, short of the tip of the grey arrow ([@prop-surviving-copy-blocks-reversal]). The figure takes $c_1 = e^{i40^\circ}$, $c_2 = e^{i30^\circ}$, $c_k = 0.6\,e^{i25^\circ}$.
:::

::: {.proposition #prop-surviving-copy-blocks-reversal title="A Single Surviving Unreversed Environmental Copy Blocks Coherent Reversal" lean="D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal"}
Let $\mathrm{Copy}$ be a finite copy index set, $c_l(i, j)$ the branch overlap of copy $l$ on entry $(i, j)$, $\rho \in M_2(\mathbb{C})$, and $k \in \mathrm{Copy}$ a distinguished surviving copy. Assume:

1. **Unimodular overlaps on all other copies**: $\overline{c_l(i, j)}\, c_l(i, j) = 1$ for all $l \neq k$;
2. **Nontrivial witness overlap on copy $k$**: $c_k(i, j) \neq 1$;
3. **Nonzero initial matrix entry**: $\rho_{ij} \neq 0$.

Then applying the reversal channel [`reverseChannelOn`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseChannelOn) on all copies except $k$ to $\Phi_{\mathrm{fwd}}(\rho)$ fails to restore entry $(i, j)$:

$$
\bigl(\Phi_{\mathrm{rev},\, \mathrm{Copy}\setminus\{k\}}(\Phi_{\mathrm{fwd}}(\rho))\bigr)_{ij} \neq \rho_{ij}.
$$
:::

::: proof
By [`one_surviving_copy_composition_apply`](lean:D5/S3/ObserverMemory/JointCoherentReversal.one_surviving_copy_composition_apply), every reversed factor $l \neq k$ cancels with its conjugate to $1$, leaving entry $(i, j)$ equal to $c_k(i, j)\,\rho_{ij}$. Since $\rho_{ij} \neq 0$ and $c_k(i, j) \neq 1$ in $\mathbb{C}$, $c_k(i, j)\,\rho_{ij} \neq \rho_{ij}$. The full proof is checked by the Lean kernel.
:::

Under the conjugated-overlap protocol with inaccessible records and the stated restricted operations, [@prop-surviving-copy-blocks-reversal] gives local irrecoverability: a surviving unreversed copy satisfying its hypotheses prevents restoration of the selected nonzero matrix entry. For the memory-reuse protocol considered here, which first applies unread pinching and then discards old information by reset, Stage A entropy production and Stage B heat cost are bounded by [@thm-entropy-production-coherence-deletion] and [@rem-landauer-thermodynamic-bridge-literature]; reversible copying or uncomputation lies outside this two-stage model.

The film below walks through these accounts in order: pinching books entropy into the system, a reset pays the bill to a bath, and copying never appears on that bill.

::: {.film src="landauer-ledger"}
**The bill for erasure (2 min 30 s).** A qubit is written as a 2 × 2 table: the cyan diagonal is the record, the two magenta off-diagonal cells are the coherence, and pinching shreds the magenta cells (the shredder is only an analogy). For $\lvert +\rangle$ all four cells are $\tfrac12$; once they are shredded the entropy jumps from $0$ to $\ln 2$, exactly the relative entropy between the table before and after the pinch. Turning by $60^\circ$ and pinching three times takes the diagonal to $\tfrac34$, $\tfrac58$ and $\tfrac{9}{16}$, while the entropy column stacks blocks of $0.5623$, $0.0992$ and $0.0238$ ([@thm-entropy-production-coherence-deletion]). The reset bill $\beta Q = -\Delta S + I + D$ (here $D$ is the relative entropy of the bath) uses the $p = \tfrac34$ row of [@ex-one-qubit-reservoir-swap-erasure]: the bit starts from $\tfrac12 I$ and one bath qubit only takes it to $\operatorname{diag}(\tfrac34, \tfrac14)$, for a bill of $0.1308 + 0 + 0.1438 = 0.2747$, with the magenta $D$ stacked on the cyan entropy drop and the part above the floor being what was overpaid ([@cor-landauer-bound-saturation]). Copying $\lvert +\rangle$ and $\lvert -\rangle$ into a blank record leaves both local tables with only $\tfrac12$ on the diagonal, while the magenta $\pm\tfrac12$ move to the corners of the joint table; running the copy backwards restores both ([@thm-reduced-irreversibility-access-defect]). Pinching is this same copy with the record out of reach; in the bookkeeping of this chapter's two-stage model, pinching and copying record only entropy, and the heat bill is paid at reset. The heat floor of about $2.87 \times 10^{-21}$ J per bit at room temperature is a literature result, see [@rem-landauer-thermodynamic-bridge-literature], and real chips dissipate far more; all numbers in the film are computed on screen.
:::

Alongside relative-entropy contraction on density matrices and surviving-copy obstruction, abstracting each newly appended record as a nonnegative increment on a discrete prime-exponent ledger reveals an equally clean one-way growth law. View a finitely supported function $a : \mathbb{P} \to \mathbb{N}$ from primes to natural-number exponents as a ledger representing the positive integer $\prod_p p^{a(p)} \ge 1$, with real logarithmic ledger length

$$
\operatorname{length}(a) := \sum_{p \in \operatorname{supp}(a)} a(p)\,\ln p \in \mathbb{R}.
$$

Starting from the empty ledger $a = 0$ (length $0$, integer $1$), appending two unit increments $\delta_2$ at $p = 2$ raises the length successively to $\ln 2$ and $2\ln 2$ (integers $2$ and $4$). Any nonzero increment $u \neq 0$ forces strict growth.

::: {.theorem #thm-ledger-generation-arrow title="Strict Ledger-Length Growth under Nonzero Generation" lean="D5/S1/Ledger/GenerationArrowOfTime.length_strictly_increases_under_generation"}
Let $a, u$ be finitely supported natural-number prime-exponent ledgers. If the generation increment is nonzero ($u \neq 0$), then

$$
\operatorname{length}(a + u) > \operatorname{length}(a).
$$
:::

::: proof
Pointwise additivity gives $\operatorname{length}(a + u) = \operatorname{length}(a) + \operatorname{length}(u)$. Every prime satisfies $p \ge 2$ so $\ln p > 0$, and $u \neq 0$ ensures some $p_0$ has $u(p_0) \ge 1$, making $\operatorname{length}(u) > 0$. The full proof is checked by the Lean kernel.
:::

Keep the scope boundary of [@thm-ledger-generation-arrow] clear: taking values in $\mathbb{N}$ rules out negative exponents that could undo prior entries, so no finite chain of nonzero nonnegative steps can revisit an earlier ledger state; however, this is a purely algebraic monotonicity theorem on an additive semigroup, not an equivalent of the thermodynamic Second Law or Landauer's heat bound (which depend on the thermal-bath model below).

::: {.remark #rem-landauer-thermodynamic-bridge-literature title="Landauer, Reversible Computation and the Finite Gibbs-Bath Application"}
The core literature underlying Stage B's physical interpretation is summarized below (the finite Gibbs-bath matrix derivation is already wired to frozen matrix declarations in [@rem-density-matrix-balance-inputs-literature]; reading bath energy increase as heat in positive-temperature units remains the physical model premise of Stage B):

1. **Landauer's erasure principle (R. Landauer, 1961) and Bennett's reversible computation (C. H. Bennett, 1973, 1982)**: Rolf Landauer (*Irreversibility and heat generation in the computing process*, IBM J. Res. Dev. **5**, 183–191, 1961) showed that logically irreversible many-to-one non-unital reset operations (such as $\frac{1}{2}I_2 \mapsto \lvert 0\rangle\langle 0\rvert$) compress register entropy and must expel at least $\Delta Q \ge k_B T \ln 2$ of heat per erased bit into a thermal environment at temperature $T$. Charles H. Bennett (IBM J. Res. Dev. **17**, 525–532, 1973; Int. J. Theor. Phys. **21**, 905–940, 1982) showed that computation itself can run reversibly via unitary/bijective gates at zero fundamental entropy cost (matching the isentropic property of [`unitaryConjugateState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.unitaryConjugateState)), and in the standard view resolved Maxwell's demon via the Landauer cost of resetting the demon's memory.
2. **Reeb–Wolf exact finite-bath quantum Landauer identity and bound (D. Reeb & M. M. Wolf, 2014)**: In *An improved Landauer principle with finite-size corrections* (New J. Phys. **16**, 103011, 2014; [arXiv:1306.4352v3](https://arxiv.org/abs/1306.4352v3), DOI [10.1088/1367-2630/16/10/103011](https://doi.org/10.1088/1367-2630/16/10/103011), Theorem 3), for an uncorrelated initial state $\rho_S \otimes \rho_E$ ($\rho_E = e^{-\beta H_E}/Z_E$) and any joint unitary evolution,
   $$
   \beta\Delta Q_{\mathrm{bath}} = \Delta S_S + I(S' : E') + D(\rho_E' \,\|\, \rho_E) \ge \Delta S_S,
   $$
   yielding $\Delta Q_{\mathrm{bath}} \ge k_B T \Delta S_S$ without any thermodynamic-limit approximation. Pure-state reset and equality are ideal limits; this model constructs no attainable saturation protocol and makes no claims about equality-state classification, infinite-dimensional baths, or zero-temperature limits.
:::

::: {.viz src="erasure-ledger" height="560"}
**The erasure ledger · full lab.** Keep the books of one bit with the operations: turn, pinch, ideal reset, reset with a bath qubit, copy and undo; the disc on the left draws the state, the two columns on the right record the system's entropy and the heat paid to the environment. Entropy and heat at whole steps are computed from density matrices; the animation between steps is only an interpolated sketch, not the entropy of the state in between. Green boxes go only to the frozen theorems this chapter cites; the heat of stage B is marked as a literature result.
:::

## 8.4 Part II Summary and Bridge: When a Single Plane Cannot Hold Three Orthogonal Bifurcations, Leap to the Three-Dimensional Sphere {#sec-part2-summary-bridge}

Across the four chapters of Part II (*Unfolding Wings — From Line to Plane*), backed by the Lean-verified theorems, lemmas, propositions, and corollaries of Chapters 5 through 8, together with this book's hand calculations and geometric readings, we have unfolded the geometry of two-dimensional oriented area:

- **Chapter 5** demystified the imaginary unit $i$, deriving the skew-adjoint relative complex structure $J := 2AB^*$ satisfying $J^2 = -I$ from a balanced unitary sum $S = A + B$ ([@thm-balanced-sum-skew-adjoint], [@lemma-skew-adjoint-unitary-square], [@thm-relative-complex-structure-square]) alongside the phase-locked real factorization ([@prop-phase-locked-overlap]), showing through the double cover of the circle ([@thm-circle-double-cover-history-lift]) that the sign reversal of a rotor after a full turn is a topological fact, and turning all standard single-qubit gates into three-dimensional Clifford rotors $R(\theta) = \cos(\theta/2) - \vv{B}\sin(\theta/2)$;
- **Chapter 6** unified wave–particle duality and the five textbook postulates through the geometric product $\vv{A}\vv{B} = \vv{A}\cdot\vv{B} + \vv{A}\wedge\vv{B}$, anchored by the Lagrange–Gram identity ([@thm-lagrange-gram-identity]), the Robertson–Schrödinger conservation identity ([@thm-robertson-schrodinger]) and its mixed-state inequality ([@thm-mixed-state-robertson]), the pure-record complementarity circle $D^2 + V^2 = 1$ ([@thm-record-coherence-complementarity]), the Hilbert–Schmidt pinching Pythagorean split ([@thm-pinching-pythagorean]), and the live interactive laboratory `ORTHO//QUBIT`;
- **Chapter 7** established the duality of time — "the line is classical time, and the area is quantum time" — proving that any calibrated unitary group (with bounded generator) satisfies Hamiltonian self-adjointness, exponential generation, and the infinitesimal derivative law ([@thm-calibrated-unitary-group]), projection probability flow is driven by commutator area ([@prop-projection-probability-flow]), crossing a $90^\circ$ orthogonal wall obeys the Fubini–Study speed limit ([@thm-fubini-study-record-time]), first-return and survival probabilities under stroboscopic monitoring are conserved step by step ([@prop-monitored-return-conservation]), alongside stroboscopic Zeno dynamics and the scalar free-energy accounting threshold criterion for critical inverse temperature ([@thm-decoherence-freeze-critical]);
- **Chapter 8** audited the information-theoretic and thermodynamic ledger of flattening an area into a line, proving that mutually unbiased pinching produces $\ln d - S(\rho)$ of relative entropy and entropy increase ([@thm-dual-account-full]), quantum channels never increase relative entropy ([@thm-channel-data-processing]), single-step and cumulative basis-pinching entropy production equal the relative entropy of deleted coherence ([@thm-entropy-production-coherence-deletion]), the reservoir and unitary balances yield the heat–entropy–information identity and the equality criterion of the Landauer bound ([@prop-landauer-identity-from-balances], [@cor-landauer-bound-saturation]), local irreversibility stems from environment-record access defect ([@thm-reduced-irreversibility-access-defect]), in the conjugate-overlap reversal model, a single surviving environmental copy blocks coherent time reversal ([@prop-surviving-copy-blocks-reversal]), and nonzero additive generation strictly increases prime-exponent ledger length ([@thm-ledger-generation-arrow]).

Now stand at the threshold between Part II and Part III and ask the question that forces our next dimensional leap: **if only a single two-dimensional plane $\operatorname{span}\{\vv{e}_1, \vv{e}_2\}$ existed, once you turned by $90^\circ$ from $\vv{e}_1$ to $\vv{e}_2$, where could you find a third direction simultaneously orthogonal at $90^\circ$ to both $\vv{e}_1$ and $\vv{e}_2$?**

A single plane has no room left! To step orthogonally a second time — realizing the author's observation:

> *"At the core of this is how isotropy reaches another point through orthogonality: one is orthogonal once, and the other is orthogonal twice, because the triad is pairwise orthogonal"*

— we must step out of a single plane and let three pairwise orthogonal bivector planes close into a complete **three-dimensional sphere $S^2$**! In **Part III (*Closing the Loop — From Plane to Sphere*)**, we will see how triad orthogonality ($X, Y, Z$) addresses the entire sphere in two orthogonal steps, how Berry curvature measures spherical solid angle, and how equatorial measure concentration on high-dimensional spheres shapes variational quantum algorithms!

::: {.figure src="ch08-third-direction"}
**A plane holds only one orthogonal step; the second has to leave it.** The disc is the plane spanned by $\vv{e}_1$ and $\vv{e}_2$: the cyan arc from $\vv{e}_1$ to $\vv{e}_2$ is the first orthogonal step and stays in the disc; the only direction perpendicular to both is the magenta $\vv{e}_3$, and the magenta arc from $\vv{e}_2$ to $\vv{e}_3$ is the second orthogonal step, which leaves the plane: the three axes close into a sphere.
:::
