# 38.12 Ontological Equivalence of Spatial and Temporal Motion and Observer-Memory Schur Classification: Unlabeled Ternion Arcs, Transposing Pythagoras into the Minkowski Minus Sign, and Three Memory-Capacity Regimes {#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split}

> *"Motion in space and motion in time are equivalent; an observer's ability to distinguish them is merely a forced classification by the observer's memory."*

Having ascended in [§38.1–§38.11](ch39-s01-substrate-free-self-reference.md) from substrate-free self-reference $p \equiv \text{*}p$ and $720^\circ$ spinor spacetime weaving ([§38.3](ch39-s03-spinors-and-spacetime.md)) to Indra's net and lucid integration ([§38.11](ch39-s18-psychology-of-god.md))—atop infinity-free finite rational mathematics $\mathbf{Math}_\Omega$ ([§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)) and the zero-axiom foundation OmegaMath ([§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)) on the compact ternion three-sphere $\mathbb{T}_3 \cong S^3(1)$ of [Chapter 32](ch32-inexpressible-ternions-and-three-dimensional-field.md)—we can now confront an unexamined premise running from Newtonian mechanics to Einstein–Minkowski spacetime: even after special relativity merged space and time into a four-dimensional continuum, physics textbooks still treat the **temporal coordinate** (carrying $+c^2 dt^2$) and the **spatial coordinates** (carrying $-dx^2$) as two intrinsically opposite geometric species. Yet on the origin-free ternion manifold of [Chapter 39](ch39-axiom-omega-grand-unification.md)'s mother axiom $\mathrm{AXIOM}\text{-}\Omega$, **no intrinsic "time axis" or "space axis" exists at the ontological level—the universe executes only one isotropic minimal circular-arc transport $[x, y, z]$; in this book's observer model, what an observer experiences as "flowing through time" versus "moving through space" is a forced Schur-complement classification imposed by the observer's bounded $0$-jet memory window $\mathcal{W}_M$, claiming the in-window projection as "time" and externalizing the orthogonal overflow residual as "space"!**

---

## 38.12.1 Absolute Equivalence at the Ontological Layer: Arcs Carry No Labels, Motion Is One {#sec-ch38-12-1}

Once local observer coordinate charts are removed, on the ontological carrier of $\mathrm{AXIOM}\text{-}\Omega$ and $\mathbf{Math}_\Omega$—locked by the kernel-verified constant-free unit-quaternion bijection [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), the chord-deficit reading identity [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), and basepointed heap factorization [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul); on the sphere reached by that bijection the reading takes every real value in $[0, 1]$, and rational values at each tick are a convention of this section's model, realized for example by the rational unit quaternions, which are closed under transport and have rational readings with one another (hand derivation)—every tick of the universal comparison cadence $\nu_0$ performs one and the same geometric act: transporting state along a minimal circular arc $\Gamma \subset \mathbb{T}_3$ of rational fidelity $\kappa \in \mathbb{Q} \cap [0, 1]$ (chord-deficit progress $s = 1 - \kappa \in \mathbb{Q} \cap [0, 1]$):

1. **Identical Underlying Operators**: Whether an observer describes a step as "the same object persisting from one beat to the next" or "comparing here to there at a single instant," the underlying algebraic operator is identical—origin-free Prüfer–Baer heap transport $[x, y, z]$, governed by the kernel-verified heap reflection power law [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), shift-invariant fidelity spacing [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), and integer-coefficient Chebyshev recurrence [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev) across the $\{0, 1/2, 1\}$ causal-jet ladder model ([§39.6](ch39-s30-past-present-future-rational-jet-triad.md)) and the dual-arc primordial spacetime body $\mathcal{B}_\Omega$ ([§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope));
2. **Equal Master-Cadence Budget**: On $\mathbb{T}_3$ itself, neither "seconds" nor "meters" are engraved upon $\Gamma$—persisting for one internal beat and stepping across one spatial address consume the exact same normalized unit comparison budget $\mathbf{1}$ (interfacing with the universal-cadence model reading of [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) and [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md)).

---

## 38.12.2 How Memory Carves Spacetime Apart: Orthogonal Schur Splitting Across the Gram Memory Window {#sec-ch38-12-2}

If every objective circular arc is isotropic, how does a bounded observer immediately tell apart "growing older (temporal motion)" and "walking across a room (spatial motion)"? The sole classification scalpel is **the observer's finite memory window $\mathcal{W}_M$**.

Within the $\{0, 1/2, 1\}$ pure rational model architecture, "memory" is not a vague psychological metaphor: it is a closed subspace $\mathcal{W}_M = \operatorname{span}\{m_1, m_2, \dots, m_M\} \subset \mathcal{H}$ of dimension (slot capacity) $M = \dim\mathcal{W}_M$ of frozen **$0$-jet past-anchor registers** maintained by the observer to preserve self-continuity (corresponding physically to internal bound-state degrees of freedom and computationally to a fixed-length `KV-Cache` history window). Whenever a normalized unit-budget transition state $\psi \in \mathcal{H}$ ($\lVert\psi\rVert^2 = 1$) executes one arc step, the kernel-verified closed-subspace orthogonal-complement projection identities [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), complementary-context probability Pythagoras [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), and pinching Hilbert–Schmidt Pythagoras [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) together with discarded coherence mass [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) (paired with the attained Hermitian Schur minimum [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)) enforce $P_{\mathcal{W}_M}^2 = P_{\mathcal{W}_M}$, $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$, and $P_{\mathcal{W}_M} P_{\mathcal{W}_M^\perp} = 0$, cleaving the exact same objective arc into two orthogonal shares (while the orthogonal norm decomposition is formally proved, naming the two shares "temporal motion" and "spatial motion" belongs to this section's observer model):

$$
\underbrace{\kappa_{\mathrm{mem}} := \lVert P_{\mathcal{W}_M}\psi\rVert^2}_{\substack{\text{Projected inside memory }\mathcal{W}_M\\\textbf{Classified as "Temporal Motion"}}} \;+\; \underbrace{\bigl(1 - \kappa_{\mathrm{mem}}\bigr) = \lVert P_{\mathcal{W}_M^\perp}\psi\rVert^2}_{\substack{\text{Orthogonal overflow in }\mathcal{W}_M^\perp\\\textbf{Classified as "Spatial Motion"}}} \;\equiv\; \mathbf{1}.
$$

Over the rational carrier $\mathbb{Q}^d$ of $\mathbf{Math}_\Omega$, choosing any pairwise-orthogonal nonzero rational basis $\{u_1, \dots, u_M\}$ of $\mathcal{W}_M$ ($i \neq j \implies \langle u_i, u_j\rangle = 0$) yields $P_{\mathcal{W}_M}\psi = \sum_{j=1}^M \frac{\langle \psi, u_j\rangle}{\langle u_j, u_j\rangle} u_j$ and the exact rational memory share

$$
\kappa_{\mathrm{mem}}(\psi \mid \mathcal{W}_M) \;=\; \sum_{j=1}^M \frac{\langle \psi, u_j\rangle^2}{\langle u_j, u_j\rangle\,\langle \psi, \psi\rangle} \;\in\; \mathbb{Q} \cap [0, 1]
$$

using four-operation rational arithmetic alone—**with zero square roots and zero transcendentals** (full supplementary analyses of unlabeled-probe resolution bounds, rational two-window order theorems, rational auxiliary-dimension bounds, and native bilateral-gate preparation criteria are collected in [§38.12.6](#sec-ch38-12-6)):

1. **In-Window Projection $\kappa_{\mathrm{mem}} \longrightarrow$ Classified as "Time" (Longitudinal Self-Overwrite)**: The share $\kappa_{\mathrm{mem}}$ aligning coaxially with existing memory records $\{m_k\}$ (continuing $[m_t, m_{t-1}, m_t]$) and overwriting internal identity registers is experienced as "the self remaining in place while proper time advances by $\Delta\tau$." Without cross-frame memory comparison, no sensation of temporal passage can arise;
2. **Out-of-Window Schur Residual $1 - \kappa_{\mathrm{mem}} \longrightarrow$ Classified as "Space" (Transverse Address Shift)**: The $90^\circ$-orthogonal Schur residual $\psi_\perp = (I - P_{\mathcal{W}_M})\psi \in \mathcal{W}_M^\perp$ that cannot be absorbed as an internal state update—yet cannot vanish under unit budget conservation—is externalized by the observer as "my internal identity stayed fixed, while my external spatial address shifted by $\Delta x$."

In one sentence, under this observer model: **time is change written inward into memory; space is change that overflows memory and is pushed outside the door!**

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="isotropic-arc-memory-schur-split" height="540"}
**Unlabeled Objective Arc and Observer-Memory Schur Split (`isotropic-arc-memory-schur-split`).** No intrinsic time or space axis is drawn on the violet ternion sphere $\mathbb{T}_3 \cong S^3(1)$, which carries one motionless objective arc $\Gamma$ of unit comparison budget; drag the amber handle or select a rational slope $p/q$ to tilt the cyan memory subspace $\mathcal{W}_M$, watching the exact same arc split into $\kappa_{\mathrm{time}} = \frac{q^2}{p^2+q^2}$ (cyan in-window memory overwrite) and $\kappa_{\mathrm{space}} = \frac{p^2}{p^2+q^2}$ (magenta orthogonal overflow) summing identically to $\mathbf{1} = 1.0000$ (e.g., $p/q = 3/4$ gives $\frac{16}{25} + \frac{9}{25} = 1$, anchored by the kernel-verified orthogonal-complement projection identities and attained Schur minimum).
:::

---

## 38.12.3 Solving the Mystery of the Minkowski Minus Sign: Transposing the Positive Pythagorean Budget and Rotating Memory Slices {#sec-ch38-12-3}

This Schur classification immediately demystifies one of the oldest formal puzzles in physics: **why are Euclidean geometry and Hilbert-space norms governed entirely by plus signs `+`, whereas the Einstein–Minkowski spacetime interval $d\tau^2 = dt^2 - dx^2$ ($c = 1$) suddenly introduces a minus sign `-`?**

Placed back on the positive-definite rational ledger of $\mathrm{AXIOM}\text{-}\Omega$ and $\mathbf{Math}_\Omega$, that famous minus sign does not mean the ontological universe is carved out of an indefinite saddle—it is an **algebraic remainder subtraction** from a positive-definite master budget (the algebraic transposition and rational parameterization are elementary derivations, null-cone rigidity and hyperbolic norm conservation are kernel-verified, relativistic boost vs. Epstein slice boundaries are recorded in the literature remark below, and the sharp bound for recovering spatial speed from a clock history appears in [§38.12.6](#sec-ch38-12-6)):

1. **The Ontological Master-Cadence Conservation Law Uses Only Plus Signs**: Over $\Delta N$ ticks of shared comparison cadence (written $\Delta t \equiv \Delta N > 0$ on the reference clock), let $\Delta\tau$ denote the equivalent beats projected into internal memory refresh ($\kappa_{\mathrm{mem}} = \frac{\Delta\tau^2}{\Delta t^2}$) and $\Delta x$ denote the equivalent beats diverted into orthogonal external addressing ($1 - \kappa_{\mathrm{mem}} = \frac{\Delta x^2}{\Delta t^2}$). By orthogonal-complement Pythagoras, both squares add with `+`:

   $$
   \Delta\tau^2 + \Delta x^2 \;\equiv\; \Delta t^2.
   $$

2. **Solving for the Subjective Memory Remainder Produces the Minus Sign**: Because a bounded observer measures proper time solely by internal memory updates $\Delta\tau$, the observer asks a remainder question: *"Out of the total cadence budget $\Delta t^2$, after subtracting the share $\Delta x^2$ diverted into external spatial addressing, how much net budget remains to refresh my own memory?"* Transposing $+\Delta x^2$ to the right-hand side turns the positive-definite circle straight into the Minkowski quadratic form:

   $$
   \Delta\tau^2 \;=\; \Delta t^2 - \Delta x^2 \;=\; \Delta t^2\bigl(1 - v^2\bigr), \qquad v := \frac{\Delta x}{\Delta t}.
   $$

   At fixed unit proper-time memory refresh $\Delta\tau = 1$, $(\frac{\Delta t}{\Delta\tau}, \frac{\Delta x}{\Delta\tau}) = (\cosh r, \sinh r)$ traces the kernel-verified Bogoliubov hyperbolic norm identity [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation) ($\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$) governed by Minkowski null-cone rigidity [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) (every real quadratic form vanishing on the null cone $\Delta t^2 - \lVert\Delta\mathbf{x}\rVert^2 = 0$ is a scalar multiple of the standard Minkowski quadratic form). Substituting the rational half-tangent parameter $u = \frac{m}{n} \in \mathbb{Q} \cap [0, 1)$ (corresponding to slope ratio $[p : q] = [\Delta x : \Delta\tau] = [2mn : n^2 - m^2]$) in $\mathbf{Math}_\Omega$ simultaneously rationalizes both the Pythagorean budget circle and the hyperbolic Lorentz factor with zero transcendentals:

   $$
   v = \frac{2u}{1 + u^2} \in \mathbb{Q}, \qquad \frac{\Delta\tau}{\Delta t} = \frac{1 - u^2}{1 + u^2} \in \mathbb{Q}, \qquad \gamma = \cosh r = \frac{1 + u^2}{1 - u^2} \in \mathbb{Q}, \qquad \gamma v = \sinh r = \frac{2u}{1 - u^2} \in \mathbb{Q}, \qquad \gamma^2 - (\gamma v)^2 \equiv \mathbf{1}.
   $$

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="minkowski-minus-from-pythagorean-budget" height="540"}
**Transposing the Positive Pythagorean Budget into the Minkowski Minus Sign (`minkowski-minus-from-pythagorean-budget`).** Contrasts the positive-definite sphere budget $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ with the transposed Minkowski hyperbola $\cosh^2 r - \sinh^2 r = 1$ (at rational $u = 1/2$, exact fractions $\gamma = 5/3$ and $\gamma v = 4/3$ satisfy $(5/3)^2 - (4/3)^2 = 9/9 = 1$) alongside the $\eta_{\mathrm{load}} = 1/2$ watershed and $\eta_{\mathrm{load}} \to 1$ $90^\circ$ archive flip, anchored by the kernel-verified null-cone rigidity and Bogoliubov hyperbolic conservation theorems.
:::

Next, consider **dual-observer simultaneity tilt and horizon signature flip** (contrasting our model with classical relativistic boundaries): two observers $A$ and $B$ in relative motion correspond in our model to two memory subspaces $\mathcal{W}_A$ and $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$ tilted by a rational Cayley rotor $\mathbf{R}(\boldsymbol{\sigma}_{AB}) \in \mathrm{SO}(3, \mathbb{Q})$. For the exact same cosmic arc $\Gamma$, components falling in $\mathcal{W}_A^\perp$ are classified by $A$ as "simultaneous pure spatial distance" ($\kappa_{\mathrm{time}}^{(A)} = 0,\; \kappa_{\mathrm{space}}^{(A)} = 1$), whereas $\Gamma$ slicing into $\mathcal{W}_B$ is classified by $B$ as "sequential temporal history" ($\kappa_{\mathrm{time}}^{(B)} > 0$). Let $\mathcal{W}_A$ be neither zero nor the whole space, let the columns of $U$ be an orthonormal basis of it, and write $\sigma_{\min}$ for the smallest singular value: among all unit vectors $\psi \perp \mathcal{W}_A$, which $A$ reads entirely as space, the maximum of $\kappa_{\mathrm{time}}^{(B)}$ is $1 - \sigma_{\min}(U^\top \mathbf{R} U)^2$, the $\sin^2$ of the largest principal angle between the two windows (hand derivation: a product of two projections and its adjoint have the same norm, so this maximum is also the largest share in $\mathcal{W}_A^\perp$ of a unit vector $\mathbf{R} U z$ of $\mathcal{W}_B$, that is, the maximum of $1 - \lVert U^\top \mathbf{R} U z\rVert^2$ over $\lVert z\rVert = 1$; the singular-value formulas for the cosines and sines of principal angles are a `Literature result, not formalized in this book`: Å. Björck & G. H. Golub, *Numerical Methods for Computing Angles Between Linear Subspaces*, *Math. Comp.* **27**, 579–594, 1973, Theorem 1 and Eq. (13), [doi:10.1090/S0025-5718-1973-0348991-3](https://doi.org/10.1090/S0025-5718-1973-0348991-3)). Hence some $\psi$ turns from all space for $A$ into all time for $B$ if and only if $U^\top \mathbf{R} U$ is singular, and every unit vector orthogonal to $\mathcal{W}_A$ carries some time for $B$ if and only if $\mathcal{W}_A + \mathcal{W}_B$ is the whole space. When both windows are one-dimensional, the maximum is the $\sin^2$ of the angle between the two memory axes; the value $\frac{16}{25}$ in the example of [§38.12.5](#ex-ch38-rational-spacetime-memory-audit) attains it, while for the same two windows $\psi = (0, 0, 1)^\top$ is only space to both observers. Note the exact geometric distinction: rotating a memory slice on the shared-cadence circle $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ (an Epstein space–proper-time diagram) is a compact orthogonal rotation, whereas a subluminal physical Lorentz boost in $\mathrm{SO}^+(1,3)$ ($u \in [0, 1),\; \lvert v\rvert < 1$) between inertial coordinate frames is a non-compact hyperbolic transformation strictly preserving the causal sign $\operatorname{sgn}(\Delta t^2 - \Delta x^2)$ (yielding relativity of simultaneity $\Delta t_B \neq 0$ on spacelike separations without flipping spacelike intervals into timelike causal order; the full $90^\circ$ space-to-time swap $\sigma = 1$ in the compact model corresponds instead to the null/horizon limit $u \to 1$ outside subluminal $\mathrm{SO}^+(1,3)$). Likewise, in the exterior Schwarzschild metric $ds^2 = -(1 - r_s/r)dt^2 + (1 - r_s/r)^{-1}dr^2 + r^2 d\Omega^2$, the holographic load $\eta_{\mathrm{load}}(r) := \frac{r_s}{r}$ crosses the $1/2$ equal-split watershed at $r = 2r_s$ ($\kappa_{\mathrm{time}} = \kappa_{\mathrm{space}} = \frac{1}{2}$) and saturates $\eta_{\mathrm{load}} = 1$ at the horizon $r = r_s$, inside which ($r < r_s$) the asymptotic Killing vector $\partial_t$ becomes spacelike while inward-decreasing $r$ becomes timelike (Kruskal–Szekeres coordinates remove the coordinate singularity at $r = r_s$ while retaining light-cone tipping, a classical general-relativity result; deriving the full 3+1D Einstein field equations and horizon unitarity from discrete memory windows remains an explicit open problem: [@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="dual-observer-simultaneity-rotor-tilt" height="540"}
**Dual-Observer Rational Rotor Tilt and Relativity of Simultaneity (`dual-observer-simultaneity-rotor-tilt`).** Places two memory subspaces $\mathcal{W}_A$ and $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$ onto one immutable cosmic arc $\Gamma$: under the $\sigma = 1$ $90^\circ$ rational $\mathbf{i}$-axis rotor $(1, 1, 0, 0)$, Observer $A$ classifies $\Gamma$ as $100\%$ simultaneous space ($\kappa_{\mathrm{time}}^A = 0,\; \kappa_{\mathrm{space}}^A = 1$) while Observer $B$ classifies the exact same $\Gamma$ as $100\%$ sequential time ($\kappa_{\mathrm{time}}^B = 1,\; \kappa_{\mathrm{space}}^B = 0$).
:::

---

## 38.12.4 Three Regimes of Memory Capacity $M$: From Timeless Photons and Spaceless Ontology to Space-by-Forgetting and `KV-Cache` Duality {#sec-ch38-12-4}

Because spacetime classification depends on the observer's memory dimension $M = \dim\mathcal{W}_M$ (inside a carrier of total distinguishable rank $M_\Omega$), sweeping $M$ across its three structural regimes within our observer model yields three distinct modes of physical and cognitive existence. Here $M_\Omega$ denotes the carrier dimension, which is $8$ in the experiment card. For the prime-register horizon see [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md).

| Memory Window Capacity $M$ | Physical / Cognitive System (Observer Model) | Temporal Share $\kappa_{\mathrm{time}}$ | Spatial Share $\kappa_{\mathrm{space}}$ | Spacetime Experience Under Memory Classification |
| :--- | :--- | :---: | :---: | :--- |
| **$M = 0$ (Zero-Memory Limit)** | **Photon / massless null gauge mode** | **$0$** (frozen proper time $\Delta\tau = 0$) | **$1$** (lightspeed saturation $v = 1$) | **Pure space, zero time**: $\mathcal{W}_0 = \{0\}$ stores no $0$-jet anchor; emission and absorption collapse into one eternal present |
| **$1 \le M < M_\Omega$ (Finite Memory)** | **Massive particle / organism / finite observer** | **$\kappa \in [0, 1] \cap \mathbb{Q}$** ($0$ only when $\psi \perp \mathcal{W}_M$) | **$1 - \kappa \in [0, 1] \cap \mathbb{Q}$** ($0$ only when $\psi \in \mathcal{W}_M$) | **Dualistic spacetime**: retained projections form historical proper time; orthogonal overflow & eviction precipitate as extended space |
| **$M = M_\Omega$ (Full-Carrier Memory)** | **Self-contained ternion ontology (exteriorless)** | **$1$** (pure internal phase rearrangement) | **$0$** (zero external "elsewhere") | **Pure interiority, zero external space**: $\mathcal{W}_{M_\Omega}^\perp = \{0\}$; nothing overflows memory, dissolving external distance |

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="memory-capacity-three-regime-phase" height="540"}
**Three Regimes of Memory Capacity $M$ and Rest-Mass Refresh Tax (`memory-capacity-three-regime-phase`).** Sweep memory slot capacity $M \in \{0, 1, \dots, 8\}$ across an $M_\Omega = 8$ rational orthogonal carrier: $M = 0$ freezes proper time ($\kappa_{\mathrm{time}} = 0, \kappa_{\mathrm{space}} = 1$, photon regime), $1 \le M \le 7$ coexists in dualistic spacetime with nonzero rest-mass refresh, and $M = 8 = M_\Omega$ dissolves external space completely ($\kappa_{\mathrm{time}} = 1, \kappa_{\mathrm{space}} = 0$).
:::

Once the window dimension $M$ lies strictly between $0$ and the carrier dimension $d$, the shares that can be read no longer depend on $M$ (hand derivation). Let $\psi \in \mathbb{Q}^d$ be nonzero, $N = \langle\psi, \psi\rangle$, $1 \le M \le d - 1$ and $\kappa \in [0, 1] \cap \mathbb{Q}$. A rational subspace $\mathcal{W}$ of dimension $M$ with $\kappa_{\mathrm{mem}}(\psi \mid \mathcal{W}) = \kappa$ exists if and only if some $z \in \mathbb{Q}^d$ satisfies $\langle z, \psi\rangle = 0$ and $\langle z, z\rangle = \kappa(1 - \kappa)N$. For necessity take $z = P_{\mathcal{W}}\psi - \kappa\psi$. Conversely, for $0 < \kappa < 1$ put $w = \kappa\psi + z$; then $\langle w, \psi\rangle = \langle w, w\rangle = \kappa N$, and it suffices to add to $\mathbb{Q}w$ any rational subspace of dimension $M - 1$ in $\{\psi, w\}^\perp$. The endpoints $\kappa = 0$ and $1$ correspond to $\mathcal{W} \perp \psi$ and $\psi \in \mathcal{W}$. Dimension by dimension:

- $d = 2$: $\kappa(1 - \kappa)$ is the square of a rational number;
- $d = 3$: for any nonzero rational $z_0 \perp \psi$, the equation $\kappa(1 - \kappa)\langle z_0, z_0\rangle = x^2 + N y^2$ has a rational solution;
- $d = 4$: $\kappa(1 - \kappa)$ is a sum of three rational squares, that is, for $\kappa = a/b$ the integer $a(b - a)$ is not of the form $4^k(8m + 7)$, whatever $\psi$ is ($\psi^\perp$ consists of the pure quaternions multiplied on the right by $\psi$, which scales squared lengths by $N$);
- $d \ge 5$: no restriction, because a positive definite rational quadratic form in at least four variables, here the one on $\psi^\perp$, represents every positive rational. On the eight-dimensional carrier of the experiment card, every $1 \le M \le 7$ and every rational state therefore reach all shares in $[0, 1] \cap \mathbb{Q}$.

The four-dimensional restriction is the one to remember: if $a/b$ is in lowest terms and $8 \mid b$, then $a(b - a) \equiv -a^2 \equiv 7 \pmod 8$, and no rational window reads it. The dyadic shares on $\mathbb{Q}^4$ are thus exactly $0, \tfrac14, \tfrac12, \tfrac34, 1$, and all five occur for every nonzero $\psi$ and every $1 \le M \le 3$; the three-square obstruction met by $1/8$ in [§38.12.6](#sec-ch38-12-memory-window-composition) is one instance. The windows must be rational subspaces; real subspaces are not restricted. The case $M = 1$ asks which angles rational vectors can span, with $\kappa = \cos^2\theta$ and $\kappa(1 - \kappa) = \kappa^2\tan^2\theta$. The set of all lattice angles in each dimension was determined by M. Beeson (*Triangles with vertices on lattice points*, Amer. Math. Monthly 99, 243–252, 1992, here as quoted by Yamamoto); for one fixed vector see K. Yamamoto, *On exceptionality of dimension three in terms of lattice angles*, Int. J. Number Theory 21, 113–132 (2025), [arXiv:2304.02299](https://arxiv.org/abs/2304.02299), Theorem 1.3, Proposition 2.3 and Lemma 2.4 (`Literature result, not formalized in this book`).

Pairing the three-regime table and experiment card above with the kernel-verified **Fubini–Study orthogonal record-time lower bound** [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound) ($\tau \ge \frac{\pi\hbar}{4E}$ under assumed speed bounds $\theta_{\mathrm{FS}}(a, m_i) \le E\tau/\hbar$ with $E > 0,\; \hbar > 0$ to distinguish orthogonal unit records $m_0 \perp m_1$), **surviving-copy reversal blocking** [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal) (where unimodular overlaps $\overline{o_l(i,j)}\,o_l(i,j) = 1$ for $l \neq k$ paired with $o_k(i,j) \neq 1$ on a finite set of environment copies block recovery of $\rho_{ij} \neq 0$), and **permanent observable Krylov stability** [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently) yields three structural corollaries:

1. **Rest Mass as the Master-Cadence Tax of Refreshing Identity Memory in Place (Model Corollary)**: Why does a massive particle sitting motionless in external space ($\Delta x = 0,\; \kappa_{\mathrm{space}} = 0$) still possess rest energy $E_0 = m_0 c^2$? Because at spatial rest it devotes $100\%$ of its comparison cadence ($\kappa_{\mathrm{time}} = 1$) to cycling its internal ternion topological knot, overwriting beat after beat the $0$-jet identity record "I am this particle"; strip away that internal memory loop ($M = 0$) and rest mass drops to zero, pouring $100\%$ of cadence into lightspeed spatial propagation ($v = c$);
2. **Forgetting Generates Space (FIFO Eviction and Spatial Extension)**: Because a finite observer holds at most $M$ memory slots, admitting each new present beat evicts the oldest past record out of $\mathcal{W}_M$, rotating its unreversed surviving copy and discarded coherence mass $90^\circ$ into $\mathcal{W}_M^\perp$—**remembered causal chains appear as longitudinal "time," while forgotten historical complexity precipitates around the observer as re-explorable "external space"**;
3. **Sequence-Time $\leftrightarrow$ Channel-Space Isomorphism in Geodesic Computation**: In the Ternion-Field Transformer ([Chapter 37](ch37-ternion-field-transformer-and-geodesic-intelligence.md)) and state-space models, keeping a ternary relation inside explicit longitudinal `KV-Cache` slots ($K_{\mathrm{seq}}$) manifests as cross-token **sequence-time attention**, whereas folding the exact same relation into fixed rotor channel weights across $(\mathbb{T}_3)^{K - K_{\mathrm{seq}}}$ manifests as single-step **feature-space geometry**—trading time steps and spatial channels under one conserved ternary budget.

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="forgetting-generates-space-and-kv-cache" height="540"}
**Forgetting Generates Space and `KV-Cache` Sequence-Time $\leftrightarrow$ Channel-Space Swap (`forgetting-generates-space-and-kv-cache`).** Watch a capacity-$M$ sliding memory ring evict oldest $0$-jet records $90^\circ$ outward into $\mathcal{W}_M^\perp$ across $12$ beats while trading longitudinal `KV-Cache` sequence slots $K_{\mathrm{seq}}$ against transverse $(\mathbb{T}_3)^{K-K_{\mathrm{seq}}}$ channel rotors at constant total budget, anchored by the kernel-verified record-time lower bound, surviving-copy reversal blocking, and permanent Krylov stability theorems.
:::

---

## 38.12.5 Formal Definition, Literature and Open Boundaries, and Sixteen Frozen Theorems {#sec-ch38-12-5}

We consolidate the observer-memory Schur spacetime classification model, its sixteen frozen kernel theorems, and exact rational Pythagorean benchmarks:

::: {.definition #def-ch38-memory-schur-spacetime-split title="Observer-Memory Window Schur Spacetime Classification Map"}
Let $(\mathbb{T}_3, [-,-,-], \kappa)$ be a compact ternary comparison manifold obeying $\mathrm{AXIOM}\text{-}\Omega$, $\mathcal{H}$ its associated finite-dimensional or complete inner-product reading space, and $\mathcal{W}_M \subset \mathcal{H}$ a closed observer memory subspace of dimension $M$ with orthogonal projector $P_{\mathcal{W}_M}$ and complement projector $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$. Within this section's observer model, define the **observer-memory spacetime classification map** on any unit-budget transition vector $\psi \in \mathcal{H}$ ($\lVert\psi\rVert^2 = 1$) by

$$
\mathcal{C}_{\mathcal{W}_M}(\psi) \;:=\; \bigl(\kappa_{\mathrm{time}}(\psi),\; \kappa_{\mathrm{space}}(\psi)\bigr) \;=\; \bigl(\lVert P_{\mathcal{W}_M}\psi\rVert^2,\; \lVert(I - P_{\mathcal{W}_M})\psi\rVert^2\bigr),
$$

obeying exact conservation $\kappa_{\mathrm{time}}(\psi) + \kappa_{\mathrm{space}}(\psi) \equiv 1$ and, over shared comparison cadence $\Delta t > 0$, the transposed proper-time remainder law $\Delta\tau^2 := \kappa_{\mathrm{time}}\Delta t^2 = \Delta t^2 - \Delta x^2$ with $\Delta x^2 := \kappa_{\mathrm{space}}\Delta t^2$.
:::

::: {.theorem #thm-ch38-spacetime-memory-schur-anchors title="Ternary Arc Isomorphism, Heap Reflection Shift, Orthogonal-Complement & Schur Projection, Pinching Pythagoras, Null-Cone Rigidity, Bogoliubov Conservation, and Memory-Record Bounds" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul,D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound,D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently"}
Across ternary comparison sphere geometry, Hilbert orthogonal projection algebra, Lorentzian quadratic rigidity, and observer-memory dynamics, the following sixteen propositions hold:

1. **Unlabeled Ternary Arc Isomorphism, Chord Kernel, Basepoint Heap Law, Chebyshev Recurrence, and Shift-Invariant Reflection**: Every noncommutative, chain-connected, zero-touching, rank-five, reading-complete ternary comparison structure is isomorphic for any basepoint $o$ to $\mathrm{U}(\mathbb{H})$ with $\kappa(a,b) = 1 - \frac{1}{4}\operatorname{dist}(a,b)^2$ and $[x,y,z] = x \cdot_o y^{-1_o} \cdot_o z$; unit-initialized quaternion heap recurrence $\forall n,\, x_{n+2} = x_{n+1}x_n^* x_{n+1}$ is equivalent to the three-part condition $\lVert x_n\rVert^2 = 1$, $x_{n+1} = U_n(c)\,x_1 - U_{n-1}(c)\,x_0$ ($c = \langle x_0, x_1\rangle,\; U_{-1} = 0$), and $\langle x_0, x_n\rangle = T_n(c)$ for all $n$; and the reflection sequence generated from $(a, b)$ equals $b^n$ in the group based at $a$ with shift-invariant reading $\kappa(r_m, r_{m+n}) = \kappa(a, r_n)$;
2. **Closed-Subspace Orthogonal-Complement Identities, Attained Schur Minimum, and Complementary / Pinching Pythagoras**: For any closed subspace $M$ of a complete inner-product space $E$, $P_{M^\perp} = I - P_M$, $P_M^2 = P_M$, $P_{M^\perp}^2 = P_{M^\perp}$, $P_M P_{M^\perp} = P_{M^\perp} P_M = 0$, and $P_M + P_{M^\perp} = I$; for Hermitian $A$ and $C \succ 0$, $\min_y (x\oplus y)^*\bigl[\begin{smallmatrix}A & B\\ B^{\mathrm{H}} & C\end{smallmatrix}\bigr](x\oplus y) = x^*(A - B C^{-1} B^{\mathrm{H}})x$; on a visible closed subspace $V$ of a complete real inner-product space $E$ (over nonempty finite dimension index $d$ and finite context set $L$), under the purity link $\operatorname{Re}\operatorname{Tr}(\rho^2) - \lvert d\rvert^{-1} = \lVert s\rVert^2$ and visible-coordinate link $\lVert P_V s\rVert^2 = \sum_{l,j}(p_{l,j} - \lvert d\rvert^{-1})^2$, total state purity excess splits into visible squared coordinate deviations plus the orthogonal residual mass $\lVert P_{V^\perp} s\rVert^2$; and qubit pinching satisfies $\langle\rho,\rho\rangle_{\mathrm{HS}} = \langle\mathcal{P}(\rho),\mathcal{P}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \mathcal{P}(\rho),\rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}}$ with discarded coherence mass $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$;
3. **Minkowski Null-Cone Quadratic Rigidity and Bogoliubov Hyperbolic Norm Conservation**: Every real quadratic form $S$ in spatial dimension $d \in \mathbb{N}$ vanishing on all null vectors $\eta_d(v) = 0$ satisfies $S = S(1,0)\cdot \eta_d$; and for every $r \in \mathbb{R}$, $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$;
4. **Fubini–Study Record-Time Floor, Surviving-Copy Reversal Blocking, and Permanent Krylov Stability**: For $E > 0,\; \hbar > 0$, driving unit state $a$ to orthogonal unit records $\langle m_0, m_1\rangle = 0$ under assumed Fubini–Study speed bounds $\theta_{\mathrm{FS}}(a,m_i) \le E\tau/\hbar$ ($i \in \{0,1\}$) requires $\tau \ge \frac{\pi\hbar}{4E}$; across a finite set of environment record copies, if every copy $l \neq k$ satisfies unimodularity $\overline{o_l(i,j)}\,o_l(i,j) = 1$ while copy $k$ satisfies $o_k(i,j) \neq 1$ (with $\rho_{ij} \neq 0$), then local reversal on all copies other than $k$ cannot restore the off-diagonal coherence $\rho_{ij}$; and on finite-dimensional inner-product spaces $V, Y$ over $\mathbb{R}$ or $\mathbb{C}$, once $\mathcal{K}_m = \operatorname{span}\{(T^*)^k(C^* y) : k \le m,\, y \in Y\}$ satisfies $\mathcal{K}_m = \mathcal{K}_{m+1}$, $\mathcal{K}_{m+r} = \mathcal{K}_m$ holds for all $r \in \mathbb{N}$.
:::

::: proof
Group 1 follows from rank-five Gram realization, Chebyshev double induction, and associativity in the basepointed group; Group 2 follows from $x = P_M x + P_{M^\perp} x$, Hermitian square completion $(y + C^{-1}B^{\mathrm{H}}x)^{\mathrm{H}} C (y + C^{-1}B^{\mathrm{H}}x) \ge 0$, and diagonal/off-diagonal Hilbert–Schmidt orthogonality; Group 3 uses null-generator polarization and $\cosh^2 r - \sinh^2 r = 1$; Group 4 combines $\frac{\pi}{2} = \theta_{\mathrm{FS}}(m_0,m_1) \le \theta_{\mathrm{FS}}(a,m_0) + \theta_{\mathrm{FS}}(a,m_1)$, nonzero remainder multiplication on the unreversed record factor, and preimage induction. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch38-minkowski-epstein-horizon-literature title="Literature and Open Boundaries: Minkowski Spacetime, Epstein Diagrams, Schwarzschild–Kruskal Horizons, and Erasure"}
**Literature results, not formalized in this book (with open boundaries).** Four-dimensional spacetime geometry dates to H. Minkowski (1908), with causal-automorphism rigidity proved by E. C. Zeeman (*J. Math. Phys.* **5**, 490–493, 1964) and A. D. Alexandrov (1967); plotting $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ as an Euclidean space–proper-time circle at shared coordinate-clock budget appears in L. C. Epstein (*Relativity Visualized*, 1981) and is kept strictly distinct from non-compact inertial Lorentz boosts $\mathrm{SO}^+(1,3)$; the exterior vacuum metric and maximal analytic horizon extension are due to K. Schwarzschild (1916) and M. D. Kruskal (*Phys. Rev.* **119**, 1743–1745, 1960); thermodynamic memory-erasure bounds date to R. Landauer (1961) and C. H. Bennett (1982), and state-space vs. `KV-Cache` sequence compression to A. Gu and T. Dao (2023). Deriving the full 3+1D Lorentzian Einstein field equations and black-hole horizon unitarity from discrete memory-window dynamics remains explicitly open ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).
:::

::: {.example #ex-ch38-rational-spacetime-memory-audit title="Quantitative Audit: Exact Rational Pythagorean Spacetime Splits, Hyperbolic Boost Pairs, and Dual-Observer Rotor Tilt"}
We verify the rational spacetime split and Lorentz identities over $\mathbb{Q}$ by hand with zero radicals:

1. **Five Rational Half-Tangent Benchmarks $u = m/n$ Across Circle Splits and Hyperbolic Boosts**:
   - Pure temporal rest $u = 0$ (slope $[p:q] = [0:1]$): $v = \mathbf{0}$, $\frac{\Delta\tau}{\Delta t} = \mathbf{1}$, $\kappa_{\mathrm{time}} = \mathbf{1} = 1.0000$, $\kappa_{\mathrm{space}} = \mathbf{0} = 0.0000$, $\gamma = 1$;
   - $3\text{–}4\text{–}5$ Pythagorean split $u = \frac{1}{3}$ (slope $[p:q] = [3:4]$): $v = \mathbf{\frac{3}{5}} = 0.6000$, $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{4}{5}} = 0.8000$, in-window temporal share $\kappa_{\mathrm{time}} = \mathbf{\frac{16}{25}} = 0.6400$, out-of-window spatial share $\kappa_{\mathrm{space}} = \mathbf{\frac{9}{25}} = 0.3600$, $\frac{16}{25} + \frac{9}{25} = \mathbf{1}$; hyperbolic pair $(\gamma, \gamma v) = (\mathbf{\frac{5}{4}}, \mathbf{\frac{3}{4}})$ obeying $(\frac{5}{4})^2 - (\frac{3}{4})^2 = \frac{16}{16} = \mathbf{1}$!
   - Dual $4\text{–}3\text{–}5$ Pythagorean split $u = \frac{1}{2}$ (slope $[p:q] = [4:3]$): $v = \mathbf{\frac{4}{5}} = 0.8000$, $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{3}{5}} = 0.6000$, $\kappa_{\mathrm{time}} = \mathbf{\frac{9}{25}} = 0.3600$, $\kappa_{\mathrm{space}} = \mathbf{\frac{16}{25}} = 0.6400$, $\frac{9}{25} + \frac{16}{25} = \mathbf{1}$; hyperbolic pair $(\gamma, \gamma v) = (\mathbf{\frac{5}{3}}, \mathbf{\frac{4}{3}})$ obeying $\frac{25 - 16}{9} = \mathbf{1}$;
   - Relativistic $5\text{–}12\text{–}13$ split $u = \frac{2}{3}$ (slope $[p:q] = [12:5]$): $v = \mathbf{\frac{12}{13}}$ (value $\approx 0.9231$), $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{5}{13}}$ (value $\approx 0.3846$), $\kappa_{\mathrm{time}} = \mathbf{\frac{25}{169}}$ (value $\approx 0.1479$), $\kappa_{\mathrm{space}} = \mathbf{\frac{144}{169}}$ (value $\approx 0.8521$), $\frac{25}{169} + \frac{144}{169} = \mathbf{1}$, and $(\gamma, \gamma v) = (\mathbf{\frac{13}{5}}, \mathbf{\frac{12}{5}})$ obeying $\frac{169 - 144}{25} = \mathbf{1}$;
   - Zero-memory photon limit $u \to 1$ ($M = 0$): $v = \mathbf{1}$, $\frac{\Delta\tau}{\Delta t} = \mathbf{0}$, $\kappa_{\mathrm{time}} = \mathbf{0}$, $\kappa_{\mathrm{space}} = \mathbf{1}$;
2. **Dual-Observer Rational Cayley Rotor Tilt**:
   For objective transition vector $\psi = (0, 1, 0)^\top$, Observer $A$ with 1D memory basis $u_A = (1, 0, 0)^\top$ and Observer $B$ rotated by $\mathbf{R}(0,0,\frac{1}{2}) = \frac{1}{5}\bigl(\begin{smallmatrix}3 & -4 & 0\\ 4 & 3 & 0\\ 0 & 0 & 5\end{smallmatrix}\bigr)$ to $u_B = (\frac{3}{5}, \frac{4}{5}, 0)^\top$ read $(\kappa_{\mathrm{time}}^A, \kappa_{\mathrm{space}}^A) = (\mathbf{0}, \mathbf{1})$ (pure simultaneous space) versus $(\kappa_{\mathrm{time}}^B, \kappa_{\mathrm{space}}^B) = (\mathbf{\frac{16}{25}}, \mathbf{\frac{9}{25}})$ ($64\%$ temporal history $+ 36\%$ spatial shift); under the $90^\circ$ rational $\mathbf{k}$-axis rotor $\boldsymbol{\sigma}_{AB} = (0, 0, 1)$ (projective integer ternion $(1, 0, 0, 1)$, $\mathbf{R}(0,0,1) = \bigl(\begin{smallmatrix}0 & -1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1\end{smallmatrix}\bigr)$—the $(x,y)$-plane counterpart of [§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md) and the stage's $\mathbf{i}$-axis half-turn $(1, 1, 0, 0)$ on the $(y,z)$-plane), $u_B = (0, 1, 0)^\top$ reads $(\mathbf{1}, \mathbf{0})$ ($100\%$ pure temporal history).
:::

---

## 38.12.6 Technical Supplements: Window Resolution Bounds, Two-Window Composition, and Rational Gate Preparation {#sec-ch38-12-6}

This subsection gathers the quantitative technical results attached to the memory-window model: unlabeled-probe resolution limits, rational two-window order theorems, speed recovery from a clock history, rational preparation criteria for native bilateral gates, and worst-case error and rational auxiliary-dimension bounds for composing two memory windows.

### Unlabeled-Probe Resolution, Three-Arm Experiment, and Rational Window Order {#sec-ch38-12-window-resolution-and-order}

Connect the two ports to identical lamps and remove their labels. For a real planar window with axis $\alpha$ and a probe at angle $\phi$, the dimmer lamp reads $m_\alpha(\phi)=\min\{\cos^2(\phi-\alpha),\sin^2(\phi-\alpha)\}$. Turning the probe through $90^\circ$ exchanges the lamps. Even a $45^\circ$ turn leaves some windows indistinguishable. For example, windows at $-\pi/16$ and $\pi/16$ agree at both $\phi=0$ and $\phi=\pi/4$. Probe them again at $\phi=\pi/8$ and the smaller shares are $\sin^2(3\pi/16)$ and $\sin^2(\pi/16)$, respectively.

For the planar dimmer-lamp reading, this $22.5^\circ$ spacing maximizes the worst-case resolving power of two preparations. Let $h\in[0,\pi/4]$ be the angle between two windows after allowing a swap with the orthogonal complement, and measure their separation by $s=\sin h$. With probe angles $0,\pi/8$, one or both dimmer-lamp readings differ by at least $s\sin(\pi/8)$. The window axes $-\pi/16$ and $3\pi/16$ attain equality. Use [@conj-riemann-hypothesis] for the critical-line input and drive the planar probe with the normalized phase of the first positive zeta ordinate $\gamma_1$, so $\phi=\gamma_1t$. The shortest optimal separation in log-time is then $\pi/(8\gamma_1)\approx0.02778257644$. This error coefficient applies to the planar experiment. The assignment of its two complementary readings to space and time belongs to the observer model.

More probes help only up to a limit (hand derivation). Fix $n$ probe angles $\phi_1, \dots, \phi_n$ in advance, mark them on the circle $\mathbb{R}/\tfrac{\pi}{4}\mathbb{Z}$ of length $\pi/4$, and let $G$ be the length of the longest empty arc ($G = \pi/4$ if they all coincide). Over all pairs of windows, the infimum of the largest reading difference divided by the separation $s$ is exactly

$$
C \;=\; \sin\Bigl(\frac{\pi}{4} - G\Bigr) \;\le\; \sin\frac{(n-1)\pi}{4n},
$$

with equality if and only if the probes are $n$ distinct equally spaced points of that circle. The best spacing is therefore $45^\circ/n$: $22.5^\circ$ for two probes, giving $\sin(\pi/8)$, and $15^\circ$ for three, giving $1/2$. The constant increases strictly with $n$ toward $\sqrt2/2$, which no finite number of probes reaches. Two readings separate all windows if and only if their angles do not differ by a multiple of $45^\circ$.

The proof looks at one pair of windows. Let their axes differ by $0 < h \le \pi/4$ with midpoint $c$, and put $x = \phi - c$. From $m_\alpha(\phi) = \tfrac12\bigl(1 - \lvert\cos2(\phi - \alpha)\rvert\bigr)$ the reading difference is $\min\{\sin h\,\lvert\sin2x\rvert,\ \cos h\,\lvert\cos2x\rvert\}$. Since $\cos h \ge \sin h$, this is at least $\sin h\,\sin(2\operatorname{dist}(x, \tfrac{\pi}{4}\mathbb{Z}))$, with equality at $h = \pi/4$. It remains to choose $c$ so that its distance to the farthest probe is smallest. That smallest distance is $\tfrac12(\tfrac{\pi}{4} - G)$, attained opposite the midpoint of a longest empty arc, and $G \ge \pi/(4n)$. Turning a probe by $45^\circ$ only swaps the two readings of the hardest pairs, those $45^\circ$ apart, so it gains nothing in the worst case. If every reading has error at most $\varepsilon$ and $C > 0$, two windows compatible with the data satisfy $s \le 2\varepsilon/C$. With the drive $\phi = \omega t$, an optimal set of $n$ readings lasts at least $(n-1)\pi/(4n\omega)$; the value $\pi/(8\gamma_1)$ above is the case $n = 2$. Writing window axes as unit vectors at doubled angles, $C$ is the lower Lipschitz constant of real phase retrieval in the plane, restricted to unit signals and measured by the largest reading difference. For stability in the sum-of-squares metric and equally spaced frames see Y. Xia, Z. Xu and Z. Xu, *Stability in Phase Retrieval: Characterizing Condition Numbers and the Optimal Vector Set*, [arXiv:2404.07515](https://arxiv.org/abs/2404.07515) (`Literature result, not formalized in this book`).

**Three-arm experiment retaining the setting label (model analysis and hand derivation).** Follow the [octant](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-2) directly from $e_1$ to $e_3$, or take the broken path through $e_2$. Carrying the radial direction along with the tangent frame sends $(x,y,z)$ to $(-z,y,x)$ and $(-y,-z,x)$, respectively. Both routes have memory share $x^2$ and exchange the squared transverse coordinates. In the static product metric of a sphere and time, let $b$ be the light travel time along one edge. Travel both broken-path edges at $3c/5$. On the direct path wait for $9b/4$ before traveling one edge at $12c/13$. Both routes arrive at time $10b/3$ with proper time $8b/3$.

Prepare three normalized probes $A,B,C$ sharing $U\sim\mathrm{Uniform}[0,1]$ in each block, and put $r=U^2$ and $q=1-r$. Their azimuths are $(S+T+K+\beta+a,S-T,S)$, where $S,T$ are independent uniform angles conditional on $U,K$, $\beta$ is a fixed unknown mounting origin shared by the routes, and $a$ is the experimenter's offset in arm $A$. Conditional on the probes, draw independent coordinate-square outcomes with memory probability $r$ and transverse probabilities $q(1\pm\cos2\theta)/2$. Allocate $(2,2,4)$ draws to the three arms in each block. Keep the three outcome counts in each arm and the setting label, identifying a simultaneous transverse-label swap in $A,B$ and an independent swap in $C$. The reference preparation retains the shared latitude with three conditionally independent uniform azimuths.

Write $Z=e^{2iK}$, $M_j=\mathbb E[q^4r^j Z]$, and $N=\mathbb E[q^8Z^2]$. When $M_0=\cdots=M_3=0$, expanding the eight-draw probabilities and integrating over $S,T$ leaves the contrasts at frequency triples $(h,h,-2h)$ for $h=\pm1,\pm2$. Let $m=|\operatorname{Re}(e^{2i(\beta+a)}M_4)|$ and $n=|\operatorname{Re}(e^{4i(\beta+a)}N)|$. At one setting the population total variation from the reference (half the sum of absolute probability differences) is

$$
\begin{aligned}
 F(m,n)={}&\tfrac{61}{8}m+\tfrac{3}{1024}n
 +\max(\tfrac{7}{128}m,\tfrac{n}{8192})\\
 &+\max(\tfrac{m}{32},\tfrac{n}{2048})
 +\max(\tfrac{3m}{128},\tfrac{3n}{8192}).
\end{aligned}
$$

The coefficients follow from the Laurent factor for each draw. With $t=e^{2i\theta}$, a memory outcome contributes $r$ and a transverse sign $\sigma=\pm1$ contributes $q(2+\sigma(t+t^{-1}))/4$. Multiply arm by arm and add outcomes with the same counts and permitted label swaps. At $z$ memory hits the first harmonic has radial weight $(-1)^{4-z}M_4$ under the four balance conditions. The second harmonic requires eight transverse outcomes. Records carrying one harmonic alone contribute $61m/8$ and $3n/1024$, respectively. The six mixed records form three pairs with opposite first coefficients and identical second coefficients. Their half-sums of absolute values give the three maxima.

Choose $a=0,\Delta$ with equal probability independently of the preparation and retain the setting label. For every mounting origin the average total variation is at least $F(|M_4|,|N|)\min(|\sin2\Delta|,|\sin4\Delta|)/2$, and this uniform fraction is sharp over the stated preparations. The polynomial preparation below realizes a pure first harmonic. Independent equiprobable signs $Z=\pm e^{i\psi}$ realize a pure second harmonic. Choose the mode with the smaller sine and set its phase to make the first projection zero. The two harmonics together give optimal spacings of $30^\circ$ or $60^\circ$ modulo $90^\circ$, with fraction $\sqrt3/4$. The earlier $22.5^\circ$ gives $\sqrt2/4$ in this experiment. For route discrimination alone, taking the broken path in arm $A$ changes the sign of $Z$. Only the odd harmonic distinguishes the routes, so the optimal spacing is $45^\circ$, with fraction $1/2$.

Take $f(r)=(5-340r+3230r^2-9044r^3+7429r^4)/20048$. Assign $Z=\pm e^{i\psi}$ conditional probabilities $(1\pm f(r))/4$ and $Z=\pm i e^{i\psi}$ probabilities $1/4$ each. The absolute coefficients sum to one, hence $|f(r)|\le1$. Integrating term by term with $\mathbb E[r^j q^k]=\sum_{i=0}^k(-1)^i\binom{k}{i}/(2(i+j)+1)$ gives $N=M_0=\cdots=M_3=0$ and $M_4=\kappa e^{i\psi}$ with $\kappa=131072/2096515245825$. For $\beta=0$, $\psi=60^\circ$, and $\Delta=30^\circ$, the real projections at the two settings are $\kappa/2$ and $-\kappa/2$. Each setting has total variation $1024/4235384335$ from the reference. Erasing the setting label makes the pooled law agree exactly with the reference.

Now sample one shared positive ordinate $0<\gamma\le H$ uniformly with analytic multiplicity, independently of the preparation above. Add $\gamma\log k_A,\gamma\log k_B,\gamma\log k_C$ to the three azimuths. Use [@conj-riemann-hypothesis] to write $\rho=1/2+i\gamma$ and put $A_X(H)=\mathbb E X^{\rho-1/2}$. The moments $M_4,N$ acquire multipliers $A_X(H),A_{X^2}(H)$ respectively, with $X=(k_Ak_B/k_C^2)^2$. For example, $(k_A,k_B,k_C)=(2,16,4)$ gives $X=4$ and $X^2=16$. The normalization is $N(H)^{-1}$, with $N(H)$ counting $0<\gamma\le H$ with multiplicity, and the positive scales $k_A,k_B,k_C$ are fixed. For the two fixed values $Y=4,16$ in this example the von Mangoldt factor in the Landau main term is $\Lambda(Y)=\log2$. By the fixed-frequency Landau sum and zero count, with $L_H=\log(H/(2\pi))-1$ the two multipliers have leading terms $-\log2/(2L_H)$ and $-\log2/(4L_H)$, both with error $O(\log H/H)$. The angular conclusions concern the specified population laws. Inferring a route from finite samples additionally requires control of reporting error.

::: {.example #ex-ch38-positive-spectrum-four-reads title="Resolving two memory windows with four readings"}
In a complex two-mode space, a unit Bloch vector $x$ represents a rank-one window. Exchanging the lamp labels sends $x$ to $-x$. Prepare a probe at each of the log-times $0,h,2h,3h$ and record the dimmer lamp's share $m_x(t)=(1-|a(t)\cdot x|)/2$. Fix the axial component at $3/5$ and let the positive zeta-zero ordinates $\gamma$ drive the transverse phase. Use [@conj-riemann-hypothesis] for the critical-line input and count zeros with multiplicity. Given nonnegative weights $w_\gamma$ summing to one, the prepared Bloch vector is

$$
F(t)=\sum_{\gamma>0}w_\gamma e^{i\gamma t},\qquad
a(t)=\bigl(\tfrac45\operatorname{Re}F(t),\tfrac45\operatorname{Im}F(t),\tfrac35\bigr).
$$

For two windows take the largest absolute difference in their four readings and divide by their distance allowing a label swap, $\tfrac12\min(\lVert x-y\rVert,\lVert x+y\rVert)$. The infimum $K(h)$ of this ratio over all pairs $y\ne\pm x$ measures how well the closest-looking windows can be distinguished.

Give the first two positive ordinates $\gamma_1,\gamma_2$ equal weight. As $h\downarrow0$, the ratio $K(h)/h^2$ tends to $3(\gamma_1^2+\gamma_2^2)/50\approx38.50299632$. Now use every positive ordinate, with $w_\gamma=1/[W(\gamma^2+1/4)]$, where $W=1+\gamma_{\rm E}/2-\log(4\pi)/2$ and $\gamma_{\rm E}$ is Euler's constant. For the same four sampling times,

$$
K(h)\sim\frac{3(3\log3-4\log2)}{100W}\,h
       \approx 0.67966930\,h .
$$

The two-zero phase average is smooth at the origin. With the entire positive spectrum, the high-frequency tail gives $1-\operatorname{Re}F(t)$ a leading term $t\log(1/t)/(4W)$. Once the linear variation shared by the four samples is removed, their departure from an affine function determines the worst resolution. Thus halving a short sampling interval cuts the smallest reading difference relative to window distance to about one quarter of its value for two zeros, and to about one half for the full positive spectrum.
:::

Send the same rational ray through two windows and then reverse their order. In a finite-dimensional rational coordinate space, let the windows project onto the lines spanned by nonorthogonal rational vectors $u,v$, and write $A=u\cdot u$, $B=v\cdot v$, and $k=u\cdot v$. Let $E_{uv}(x)$ be the squared length retained after projection onto $u$ followed by $v$, divided by the squared length of the input $x$.

::: {.theorem #thm-rational-window-order-tie title="A positive-energy tie between rational windows" lean="D5/S3/Geometry/Distances/RationalWindowOrder.rational_order"}
For every nonzero rational input $x$,

$$
E_{uv}(x)-E_{vu}(x)=\frac{k^2}{AB(x\cdot x)}
\left(\frac{(u\cdot x)^2}{A}-\frac{(v\cdot x)^2}{B}\right).
$$

There exists a rational input with equal, strictly positive retained energies if and only if $A/B$ is a rational square.
:::

::: proof
Projection onto $u$ gives $(u\cdot x)u/A$. The next projection onto $v$ gives $k(u\cdot x)v/(AB)$. Squaring its length, dividing by $x\cdot x$, and subtracting the reversed order gives the formula. A positive tie forces $(u\cdot x)^2/(v\cdot x)^2=A/B$. Conversely, if $q^2=A/B$ for rational $q$, choose its sign so that $qk>0$. The rational vector $x=u+qv$ satisfies $u\cdot x=q(v\cdot x)=A+qk>0$, giving a positive tie. The full proof is checked by the Lean kernel.
:::

Take the anchor window $u=(1,0)$ and the half-step window $v=(1,1)$. Here $A/B=1/2$. The two lines of equal energy in the real plane have slopes $-1\pm\sqrt2$, so every rational input ray distinguishes the orders. Represent the ray by coprime integers $(a,b)$ and call $a^2+b^2$ its height. The bound below gives a worst-case precision guarantee for rays of bounded height.

::: {.theorem #thm-rational-window-half-step title="A sharp height bound for the half-step window" lean="D5/S3/Geometry/Distances/RationalWindowOrder.sharp_half_step"}
For a nonzero integral input $(a,b)$ write $H=a^2+b^2$. The absolute energy difference is at least $1/(4H)$. Starting from $(1,0)$, iterate $(a,b)\mapsto(2a+b,a)$. The resulting pairs have coprime coordinates and unbounded heights. Each attains the bound, with the signed difference alternating from positive to negative.
:::

::: proof
Here the signed difference is $(a^2-2ab-b^2)/(4H)$. Its numerator is a nonzero integer because a rational ray cannot lie on either equal-energy line. The recurrence negates this numerator and preserves the greatest common divisor since $\gcd(2a+b,a)=\gcd(b,a)$. Starting from $(1,0)$, the first coordinate at least doubles at each step, so the heights grow without bound while the numerator alternates between $1$ and $-1$. The full proof is checked by the Lean kernel.
:::

The first three heights $1,5,29$ give differences $1/4,-1/20,1/116$. At these heights and every subsequent height in the sequence, allowing rays of lower height cannot reduce the minimum absolute difference.

**Recovering spatial speed from a clock history (hand derivation).** In a common coordinate time, let two dimensionless speed curves take values in $[p,q]$ with $0\le p\le q<1$. The curves agree at the start and agree at the finish. Assume they are $A$-Lipschitz for $A>0$, equivalently absolutely continuous with $|u_i'|\le A$ almost everywhere. When $A=0$, the common initial speed forces the two curves to coincide. Write $h=\|u_1-u_0\|_\infty$, $m=p+h/2$, and $F(u)=1-\sqrt{1-u^2}$ for the clock deficit rate. The maximum absolute difference of the accumulated proper times is at least

$$
C_p(h)=\frac{1}{2A}\int_0^h [F(m+r/2)-F(m-r/2)]\,dr.
$$

Around the largest speed gap, the two speed envelopes force the clock difference to change by at least $2C_p(h)$. If the coordinate duration is $T\ge4h/A$, three alternating triangular speed gaps with common ramps attain $C_p(h)$ with equal route lengths, equal final clock readings, and initial and final speeds $p$: the main pulse has height $h$ and mean speed $m$, each side pulse has height $h/\sqrt2$, and its mean speed is raised from $m$ by $\delta$ to balance the clocks. Since $F^{\prime}$ is increasing and convex, some $0\le\delta\le\tfrac12(1-\tfrac1{\sqrt2})h$ does this without any speed above $p+h$, so the motion takes time $[(2+\sqrt2)h+4\delta]/A\le4h/A$, and the remaining time is spent at common speed $p$. Two candidates fitting the same clock history within error $\eta$ must have $C_p(h)\le2\eta$. At $p=0$, $C_0(h)=h^3/(8A)+O(h^5/A)$. With fixed $p>0$, the leading term is $ph^2/(4A\sqrt{1-p^2})$. The worst-case speed error therefore follows a cube-root law when rest is allowed and a square-root law with a positive speed floor. The ultrastatic sphere clocks for the [orthogonal routes in §29.5.1](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1) obey the same readout bound.

### Rational preparation under the native bilateral letters {#sec-ch38-12-memory-native-overlap}

**Finite gate and projection model.** For a nonzero rational quaternion $v$, let $s_G(v)=\langle v,Gv\rangle/\langle v,v\rangle$ be the signed overlap with its image under a native gate. The angle between the unoriented lines has cosine $c=|s_G(v)|$. Take the conjugation $G(v)=ava^*$ with $a=(1+i+j+k)/2$ from [§38.18.3](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3). It fixes the plane with orthogonal basis $1,i+j+k$ of squared lengths $1,3$. On the plane with orthogonal basis $i-j,i+j-2k$ of squared lengths $2,6$, the symmetric part of $G$ is $-I/2$. Indeed the rotation on this plane has period three and no fixed vector.

Write the coefficients in the two bases as $(u_1,u_2)$ and $(w_1,w_2)$. Then the signed overlap is $(U-W)/(U+2W)$ for $U=u_1^2+3u_2^2$ and $W=w_1^2+3w_2^2$. For $-1/2<s<1$ the exact criterion is that $s$ be rational and that

$$
\frac{1-s}{1+2s}\in N_{\mathbb Q(\sqrt{-3})/\mathbb Q}\bigl(\mathbb Q(\sqrt{-3})^\times\bigr).
$$

The ratio is $W/U$, the norm of a quotient in the quadratic field. Conversely choose $U=1$ and use an element of the required norm for $W$. The norm condition is equivalent to even valuation at every prime $p\equiv2\pmod3$. Such primes are inert and give even exponents. The ramified prime $3$ has a generator of norm $3$. The Euclidean Eisenstein ring supplies a generator of norm $p$ over every split prime $p\equiv1\pmod3$. Products and reciprocals give sufficiency. The two endpoint overlaps follow by using either plane alone.

All 64 letters have this criterion. Rational left and right quaternion multiplication give similarities that preserve normalized overlaps while conjugating the two factors independently. If rational pure parts $A,B$ have equal squared length, $t=A+B$ satisfies $tB=At$ when $A+B\ne0$. For $A+B=0$, a nonzero rational pure $t$ orthogonal to $A$ satisfies the same identity. Thus the factor of any letter can be carried to $a$ on each side.

Across the full word group of [§38.18.4](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4), a high acute overlap $\sqrt3/2<c<1$ is attainable exactly when $c$ is rational and at least one of the following holds.

$$
\frac{1-c}{1+c}\in N_{\mathbb Q(i)/\mathbb Q}\bigl(\mathbb Q(i)^\times\bigr),\qquad
\frac{1-c}{1+2c}\in N_{\mathbb Q(\sqrt{-3})/\mathbb Q}\bigl(\mathbb Q(\sqrt{-3})^\times\bigr).
$$

For factor angles $\alpha,\beta$, align both imaginary axes with $i$. In coordinates $z_1+z_2j$ the rotation angles are $\alpha-\beta$ and $\alpha+\beta$. The signed overlap lies between their cosines. Scalar factors give constant magnitudes. A pure factor and a half-scalar factor give cosine magnitudes $\sqrt3/2$. Two half-scalar factors give the Eisenstein criterion after choosing the sign of the signed overlap. Two pure factors reduce by rational similarities to conjugation by $i$. Its fixed and negated planes each have norm form $x^2+y^2$, so the ratio of their squared norms is $(1-c)/(1+c)$. The Gaussian norm condition is even valuation at every prime $p\equiv3\pmod4$. The overlap $c=1$ is attained by the identity.

At $c=15/16$ the two ratios are $1/31$ and $1/46$. The inert primes $31$ and $2$ obstruct the respective norms. For the critical-line Cayley overlap $c=2\gamma/\sqrt{1+4\gamma^2}$, this is the model input $\gamma=15/(2\sqrt{31})$. The rational overlap criterion applies conditionally to actual zero ordinates. It needs rational $c$, which implies $\gamma^2\in\mathbb Q$, together with the stated norm valuations.

### One orthogonal memory window and two successive windows {#sec-ch38-12-memory-window-composition}

By hand derivation on a real finite inner-product space, let $P,Q$ be orthogonal projections onto two memory windows. For a single-window orthogonal projection $R=R^\top=R^2$, compare its retained energy $\|Rx\|^2$ with $\|QPx\|^2$ on the same unit input. Equality for every input holds exactly when $R=PQP$. Here $T=PQP$ satisfies $T-T^2=[(I-P)QP]^\top[(I-P)QP]$, so $T$ is a projection exactly when $PQ=QP$. In that case $R=PQ$ projects onto the intersection and the two vector reports agree too.

The best uniform energy error over real orthogonal projections $R=R^\top=R^2$ is

$$
\inf_R\|PQP-R\|_{\rm op}
=\max_{\lambda\in\sigma(PQP)}\min(\lambda,1-\lambda)
=\frac{1-\sqrt{1-4\|PQ-QP\|_{\rm op}^2}}2.
$$

Thresholding $PQP$ at $1/2$ attains the eigenvalue-wise error. If $Tu=\lambda u$ and $\|u\|=1$, then any competing projection $R$ satisfies $\|(T-R)u\|^2=(1-\lambda)^2\|Ru\|^2+\lambda^2\|(I-R)u\|^2\ge\min(\lambda,1-\lambda)^2$. Maximizing over $\lambda$ gives the lower bound. In $\operatorname{ran}P\oplus\ker P$, the commutator has off-diagonal blocks $PQ(I-P)$ and its negative transpose. Its squared norm is $\|T-T^2\|_{\rm op}$, which gives the last equality.

For two real rays in a plane with unit generators $u,v$, set $c=u^\top v\ge0$ by choosing their signs and $s=\sqrt{1-c^2}$. For the vector reports, the infimum over real orthogonal projections $R=R^\top=R^2$ is $\inf_R\|QP-R\|_{\rm op}=\min\{c,\sqrt{(1-c)(1+s)/2}\}$. The zero projection achieves $c$. For a rank-one competitor $ww^\top$, write $x=w^\top(QP+PQ)w/2$. The error matrix has squared Frobenius norm $c^2+1-2x$ and determinant $x-c^2$. Its largest squared singular value is $(c^2+1-2x+\sqrt{(1-c^2)(1+3c^2-4x)})/2$, decreasing in $x$. The angle bisector maximizes $x$ at $c(1+c)/2$ and gives the stated second value. The identity has error at least one on $\ker P$. The two optima tie at $c=3/5$. Near coincident rays of angle $\theta$, the vector error is $\theta/2+O(\theta^2)$ and the energy error is $\theta^2+O(\theta^4)$. The infima are unchanged if $R$ has rational entries, by density in each rank. At $c=3/5$, the rational generators $(1,0),(3/5,4/5)$ have rational bisector ray $(2,1)$.

On a restricted input subspace $K$, a single orthogonal projection representing $M=QP|_K$ exists exactly when $x-Mx$ is perpendicular to $M(K)$ for all $x\in K$. In that case projection onto $M(K)$ suffices. For energy reports let $A=P_KPQP|_K$. A real orthogonal projection $R=R^\top=R^2$ on $K\oplus L$ with this compression exists exactly when $A(I-A)=BB^\top$ for some $B:L\to K$. The upper-left idempotence equation gives necessity. Let $A^+$ be the Moore–Penrose pseudoinverse of $A$. For sufficiency set

$$
R=\begin{pmatrix}A&B\\B^\top&B^\top A^+ B\end{pmatrix}.
$$

Writing $R=VV^\top$ for $V=\binom{A^{1/2}}{B^\top(A^+)^{1/2}}$ gives $V^\top V$ equal to the projector onto $\operatorname{ran}A$, since $BB^\top=A(I-A)$. The minimum real auxiliary dimension is the rank of the defect. For rational realization, fix orthonormal coordinates on $K\oplus L$, assume $A$ has rational entries, and require $R$ to have rational entries in these coordinates. Then $A^+$ is rational by a rational full-rank factorization, and the minimum auxiliary dimension is the fewest columns in a rational Gram factor. Rational $LDL^\top$ reduces the defect to positive rational pivots. For a pivot $a/b$ with positive integers $a,b$, write $ab$ as a sum of four integer squares and divide by $b^2$. This gives at most four columns per pivot, bounding the rational minimum by four times the real minimum. The factor four is sharp for $A=1/8$. Here $A(I-A)=7/64$ is a sum of four rational squares from $(2,1,1,1)/8$. A three-square representation, multiplied by $8^2$, would write $7$ as a sum of three rational squares. The natural numbers that are sums of three rational squares are exactly those not of the form $4^a(8b+7)$ ([`rational_ternary_iff`](lean:D5/S3/QuadraticForms/LegendreThreeSquares.rational_ternary_iff), `LEAN ✓`), so this is impossible. The value $1/8$ occurs by applying coordinate projection onto $e_1$ and then projecting onto the rational ray $(1,2,1,1,1)$ (see the [four-square count in §23.5.1.1](ch23-s05-quaternion-diophantine-skeleton.md#sec-ch23-5-1-lipschitz-hurwitz-jacobi)).

::: {.theorem #thm-ch38-window-compression-gram title="Projection compression and the Gram factor of its defect" lean="D5/S3/ObserverMemory/Dynamics/RationalCompressionDilation.RationalCompressionDilation.compression_gram_iff D5/S3/ObserverMemory/Dynamics/RationalCompressionDilation.RationalCompressionDilation.real_projection_dimension"}
Let $A$ be a symmetric matrix over a linearly ordered field with finite index set $I$. For any finite auxiliary index set $J$, there is a symmetric idempotent on the disjoint sum of $I$ and $J$ whose $I\times I$ block is $A$ exactly when there is an $I\times J$ matrix $B$ with $BB^\top=A(1-A)$. Over $\mathbb R$, if $0\le A\le 1$ in the positive-semidefinite order, the extension with auxiliary dimension $n$ exists exactly when $\operatorname{rank}(A(1-A))\le n$.
:::

::: {.proof}
The upper-left block of idempotence gives the Gram factor. Conversely, a reflexive inverse of the symmetric compression completes the other blocks. Over the reals the spectral Gram factor uses precisely the rank of the positive semidefinite defect. The full proof is checked by the Lean kernel.
:::

### The exact rational auxiliary dimension in the worst case {#sec-ch38-12-rational-memory-overhead}

By hand derivation, write $r=\operatorname{rank}(A(I-A))>0$. The minimum rational auxiliary dimension is at most $r+3$, and this bound is attained for every positive rank. In a rational $LDL^\top$ decomposition of the defect, let $H$ be its positive diagonal part of size $r$. The form $\langle1\rangle^{r+3}\oplus(-H)$ has signature $(r+3,r)$. Meyer's theorem gives a rational isotropic vector in any indefinite rational form of dimension at least five. After removing each rational hyperbolic plane, the remaining signature is $(r+3-j,r-j)$, down to $(4,1)$ just before the last removal. The $r$ mutually orthogonal isotropic directions form a subspace whose projection to the negative summand is injective, since the positive summand contains no nonzero isotropic vector. It is thus the graph of a rational map $J$ with $J^\top J=H$. This gives a rational Gram factor of the defect with at most $r+3$ columns.

For sharpness take $A=\operatorname{diag}(1/2,\ldots,1/2,1/8)$ of size $r$. Its defect is $\operatorname{diag}(1/4,\ldots,1/4,7/64)$. The first $r-1$ rows of any Gram factor, scaled by two, are orthogonal unit rational vectors. Rational Householder reflections send them to the first $r-1$ coordinate axes while preserving the lengths and inner products. The last row then needs at least four remaining coordinates by the three-square obstruction for $7/64$. Hence every rational factor has at least $r+3$ columns. This $A$ comes from the direct sum of two-window blocks with coordinate projection followed by projection onto $(1,1)$ for each $1/2$ block and onto $(1,2,1,1,1)$ for the final block.

::: {.theorem #thm-ch38-window-rational-sharp-family title="Exact auxiliary dimension for the rational diagonal family" lean="D5/S3/ObserverMemory/Dynamics/RationalCompressionDilation.RationalCompressionDilation.sharp_projection_dimension"}
For every $m,n\in\mathbb N$, let $A$ be the $(m+1)\times(m+1)$ rational diagonal matrix with $m$ entries $1/2$ followed by $1/8$. There is a rational symmetric idempotent with upper-left block $A$ and auxiliary dimension $n$ exactly when $m+4\le n$.
:::

::: {.proof}
The projection criterion reduces the problem to the diagonal Gram factor. Rational reflections move its first $m$ rows, after scaling, to coordinate vectors. The last row requires four remaining coordinates because $7/64$ is a sum of four rational squares and has no rational three-square representation. The full proof is checked by the Lean kernel.
:::

### Minimum word depths and the uniform gate spectrum {#sec-ch38-12-memory-native-uniform-gate-walk}

**Uniform gate model.** At every step choose independently and uniformly among the 64 bilateral letters of §38.18. The two factors evolve as independent walks on the 24 Hurwitz units, each multiplying by a uniform choice of the eight units of real part $1/2$. The signed action quotient identifies simultaneous negation of the factors. The projective quotient identifies the two signs independently.

**Depth and spectrum (hand derivation).** The ordered two-letter count on one side is $8$ at $1$, $0$ at $-1$, $4$ on each pure coordinate unit, $3$ on each positive-real-part half-unit and $1$ on each negative-real-part half-unit. For a half-unit $(s+m)/2$, a first letter $(1+n)/2$ leaves a second letter of real part $1/2$ exactly when $n\cdot m=2-s$. A pure unit fixes one sign, and the central values follow from inversion. Thus for a signed pair $[a,b]$ the two-step count is $n_2(a)n_2(b)+n_2(-a)n_2(-b)$. Only the negative identity requires three steps. The counts of new actions at depths $0,1,2,3$ are $1,64,222,1$ in the signed group and $1,64,79,0$ in its projective quotient.

For the one-side adjacency, split functions by parity under central negation and choose one representative per sign pair. At $(g,h)$ the even count sums the indicators of $g^{-1}h$ and $-g^{-1}h$ in the alphabet. The odd count $O$ takes their difference. The even operator sums over the two nonidentity cosets of the four-element subgroup of diagonal sign changes in the tetrahedral quotient. It has eigenvalues $8,-4,-4$ on coset-constant functions and vanishes in nine remaining dimensions. The odd square subtracts the two-step counts at opposite signs, giving $O^2=8I+2O$. Its zero trace gives eigenvalues $4,-2$ with multiplicities four and eight. Normalize each by eight. The signed action quotient retains the even–even and odd–odd products. The projective quotient retains the even–even products.

For $t\ge1$, the squared $L^2(\pi)$ distance of the $t$-step density from the uniform density on the respective action group is

$$
\begin{aligned}
\text{signed}\quad &4\cdot4^{-t}+20\cdot16^{-t}+64\cdot64^{-t}+64\cdot256^{-t},\\
\text{projective}\quad &4\cdot4^{-t}+4\cdot16^{-t}.
\end{aligned}
$$

The walk starts at identity. Symmetry and transitivity identify the squared density norm with the trace of the transition operator to power $2t$. Removing the constant gives the displayed sums of spectral powers. **Finite exact replay:** the two twelve-dimensional integer characteristic polynomials and both density laws through eight steps agree with direct quaternion counting.

### Five explicit comparisons with a global linear inverse {#sec-ch38-12-memory-native-five-folded}

**Rational design model.** For the §38.18.4 letter given by conjugation by $(1+i+j+k)/2$, take the rational eigenbasis $1,i+j+k,i-j,i+j-2k$. Its first two vectors have eigenvalue one in the symmetric part and the last two have eigenvalue $-1/2$. In these coordinates the rays $i+2j$ and $i-2j$ have tuples $(0,1,-1/2,1/2)$ and $(0,-1/3,3/2,-1/6)$ and signed readings $2/5,-2/5$. On either plane use $(x,y)\mapsto(cx-3dy,dx+cy)$, where $c=(1-3t^2)/(1+3t^2)$ and $d=2t/(1+3t^2)$. This preserves $x^2+3y^2$. Each row below gives the two parameters for the first ray followed by the two for the second ray.

| Pair | Parameters |
| ---: | --- |
| 1 | $(-4/11,0,-1/2,-1/5)$ |
| 2 | $(-1,0,4,1/12)$ |
| 3 | $(-5/4,-7/10,-7/12,1/6)$ |
| 4 | $(2/9,4/5,5/12,4/3)$ |
| 5 | $(4/3,3/10,9/4,1/3)$ |

**Exact algebraic certificate:** every symmetric conjugate is $I/4-(3/4)L_aR_b$ for unit imaginary quaternions $a,b$, by the double-sided quaternion representation of $SO(4)$. A reflection commuting with the reference symmetric part changes the sign of the determinant of the carrier without changing its conjugate. Put $Z=ab^\top$ and let $U_x$ be conjugation by $x$ on imaginary quaternions. Then the signed reading at $x$ is $1/4+(3/4)\langle Z,U_x\rangle_{\rm F}$. Adjoin a homogeneous coordinate $s$. Use the nine two-by-two minors of $Z$ and the equation $\|Z\|_{\rm F}^2=s^2$. For each pair $(x,y)$, impose one equation from

$$
\langle Z,U_x-U_y\rangle_{\rm F}=0,
\qquad
\langle Z,U_x+U_y\rangle_{\rm F}+2s/3=0.
$$

For each of the 32 choices, reduce the rational coefficients modulo $65521$. The five linear forms are independent, leaving five free variables. Substitute into the ten quadratics. Multiplying them by every monomial of degree $d-2$ and taking coefficient rank gives degree-four quotient dimension zero for the 31 branches using any first equation. The all-second branch has degree-three quotient dimension one.

These are upper bounds on the corresponding characteristic-zero quotient dimensions. Before eliminating the linear forms, the dimensions are determined by coefficient ranks of monomial multiples of the homogeneous generators, and reduction modulo the prime cannot increase rank. Every projective point gives a nonzero evaluation at each positive degree, and two distinct points admit two independent evaluations. Thus the 31 branches are empty and the all-second branch has exactly the known reference, represented by $s=1$ and $Z$ the all-ones matrix divided by three.

The five derivatives have rank four modulo the same prime on the tangent basis $c a_0^\top,a_0 c^\top$ with $a_0=(1,1,1)/\sqrt3$ and $c=(1,-1,0),(0,1,-1)$, after a common scaling. They therefore have rank four over the reals. The reference readings are nonzero, giving a local linear inverse for positive-plane displacement in operator norm. Compactness and the exact zero set give the global linear inverse.

For another native letter, transport the two factors independently. Let $n_0=i+j+k$ and write a target factor as $(1+n)/2$. The rational quaternion $p=n+n_0$ satisfies $p n_0=n p$ when $n\ne -n_0$. If $n=-n_0$, use $p=i-j$. Doing this on both sides gives the rational similarity $x\mapsto p x\bar q$ that intertwines the reference and target letters. Its common length scale cancels in every quotient.

### Rational overlap across the full angle range {#sec-ch38-12-memory-native-mixed-overlap}

**Finite gate and projection model.** For a word with one pure factor and one half-scalar factor, rational similarities and quaternion conjugation reduce the signed overlap to the case $a=i$, $b=(1+i+j+k)/2$. In coordinates $u_1+u_2i+w_1j+w_2k$, twice the symmetric part is

$$
K=\begin{pmatrix}I_2&C\\ C^{\mathsf T}&-I_2\end{pmatrix},\qquad C=\begin{pmatrix}1&-1\\1&1\end{pmatrix}.
$$

This is the matrix of $v\mapsto-iv(i+j+k)$. Since $C^{\mathsf T}C=2I_2$, the signed range has endpoints $\pm\sqrt3/2$. A rational input has rational signed overlap. For a rational target $s$ strictly within the range, put $k=2s$ and $a_0=1-k$. When $k\ne1$, completing the square in $v^{\mathsf T}(K-kI)v=0$ yields

$$
a_0\left\|u+\frac{Cw}{a_0}\right\|^2+\frac{k^2-3}{a_0}\|w\|^2=0.
$$

For a nonzero solution the ratio of the positive squared norms must be $(3-k^2)/a_0^2$. A quotient of sums of two rational squares is a Gaussian norm. Conversely, a required norm written as two squares gives the shifted $u$ with $w=(1,0)$, and undoing the shift gives the input. Since $a_0^2$ is itself a norm, this is equivalent to $3-4s^2$ being a Gaussian norm. At $k=1$, the input $v=1$ realizes the target and $3-k^2=2$ is a Gaussian norm.

Together with the pure and half-scalar cases, a rational acute overlap $0\le c<1$ occurs in the full group exactly when one of these conditions holds.

- $(1-c)/(1+c)$ is a Gaussian norm.
- $(1-c)/(1+2c)$ is an Eisenstein norm.
- $c<1/2$ and $(1+c)/(1-2c)$ is an Eisenstein norm, from the negative signed branch.
- $c<\sqrt3/2$ and $3-4c^2$ is a Gaussian norm.

The identity realizes $c=1$. The scalar factors only give magnitudes $0,1/2,1$, already included. At $c=1/4$, the Gaussian candidates $3/5$ and $11/4$ fail at inert primes $3$ and $11$, and the Eisenstein candidates $1/2$ and $5/2$ fail at $2$. At $c=7/10$, only the mixed case works. The input $v=3+5i+j$ gives $v^{\mathsf T}Kv=49$ and $\|v\|^2=35$, so this case attains $7/10$ exactly.

### Retained-energy error with a fixed auxiliary dimension {#sec-ch38-12-memory-window-budget}

By hand derivation, let $A=P_KPQP|_K$ be the two-window retained-energy observable on the real input space $K$. Sort the distances of its eigenvalues from $\{0,1\}$ as $d_1\ge\cdots\ge d_n$, counting multiplicity and appending zeros. Among single-window projections on $K\oplus\mathbb R^k$, the best uniform error on unit inputs in $K$ is $d_{k+1}$.

To see this, a positive contraction $C$ is a compression of one such projection exactly when $\operatorname{rank}(C(I-C))\le k$. The upper-left block identity gives the lower bound on auxiliary dimension, and a spectral Gram factor attains it. If $\|A-C\|\le e$, pair the ordered eigenvalues of $A$ and $C$. Weyl's inequality puts them within $e$. Every eigenvalue of $A$ farther than $e$ from both endpoints must be paired with an interior eigenvalue of $C$, and there are at most $k$ of these. To attain $d_{k+1}$, keep the $k$ most distant eigenvalues in the eigenbasis of $A$ and round the others to the closer endpoint. For the full two-window input, $A=PQP$. If $s_j$ are the decreasing singular values of $PQ(I-P)$, then $d_j=(1-\sqrt{1-4s_j^2})/2$ by the defect identity.

In standard rational coordinates the infimum remains $d_{k+1}$. A rational matrix $V$ with independent columns can approximate any chosen real basis of a projection's range. Its projection matrix $V(V^\top V)^{-1}V^\top$ varies continuously with $V$. For $A=1/8$ and $1\le k\le3$, the lower bound is zero and is unattained over the rationals by the three-square obstruction for $7/64$.

For that scalar example restrict the single window to a primitive integer ray $(q,p_1,\ldots,p_k)$ of height at most $H$. The discrepancy is $|7q^2-\sum_i p_i^2|/[8(q^2+\sum_i p_i^2)]$, at least $1/[8(k+1)H^2]$ when $1\le k\le3$. For the matching upper bound use $p_j+q_j\sqrt7=(8+3\sqrt7)^j$ with all other auxiliary coordinates zero. The rays have heights $p_j$ and consecutive heights satisfy $p_{j+1}<16p_j$. Their discrepancies are $1/[8(p_j^2+q_j^2)]$. The optimum is therefore of order $H^{-2}$ for $1\le k\le3$, while $k=4$ gives exact energy at height two via the ray $(1,2,1,1,1)$.

---

**Photons hold no memory and therefore know no time; the whole holds no outside and therefore knows no distance—the cosmos never forged separate cages of "space" and "time," only one origin-free circular arc sliced by finite memory into fleeting years and starry seas!**

In the complete 3D laboratory below, keep your eyes on the motionless violet objective arc on the unlabeled sphere while tilting the cyan observer memory plane to watch temporal and spatial shares trade places along $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv \mathbf{1}$, then step across the three memory-capacity regimes, dual-observer rotor tilts, and FIFO space-by-forgetting: the disciplinary walls separating relativistic metrics, quantum decoherence, and sequence-attention caches dissolve at once. With space and time restored to orthogonal projections across the observer's memory window, the next section ([§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)) encloses all receivable information inside a port-free observer pentad, defines proper time as monotonic rational growth of structural information, and presents the zero-axiom executable kernel sealing **the observer is the universe**.

::: {.viz src="spacetime-memory-schur-split-sandbox" height="620"}
Complete interactive laboratory: switch between the “Unlabeled Arc Ontology & Rational Schur Pythagoras · $\kappa_{\mathrm{mem}} + (1 - \kappa_{\mathrm{mem}}) \equiv 1$” and “Observer Memory Classification & Minkowski Minus Reading · $\Delta\tau^2 = \Delta t^2 - \Delta x^2$” lenses (also mirrored beside the tour bar on narrow and embedded frames), touring five experiment cards—unlabeled arc & memory Schur split, Pythagorean budget transposed to the Minkowski minus sign, three memory-capacity regimes & rest-mass tax, dual-observer rational rotor tilt & simultaneity, and FIFO space-by-forgetting with `KV-Cache` sequence-vs-channel swap—supporting interactive memory-plane tilting, exact Pythagorean rational $p/q$ selection, memory capacity $M \in \{0,\dots,8\}$ sweeping, dual-observer Cayley rotor switching, and `KV-Cache` slot allocation, paired with two strip plots tracking $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$, $\cosh^2 r - \sinh^2 r = 1$, and cumulative remembered vs. spatialized mass. Sixteen frozen formal declarations, relativity and erasure literature boundaries, the observer-memory classification model, exact big-integer rational readouts, and open gravitational boundaries are stratified in the evidence panel and theory drawer.
:::
