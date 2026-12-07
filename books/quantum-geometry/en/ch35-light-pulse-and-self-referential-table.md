# 35.1 Arriving on a Pulse of Light and Self-Referential Table Expansion: From Initialization by Forgetting to the Homoiconic Loop $T = T(T)$ {#arriving-on-a-pulse-of-light-and-self-referential-table-expansion-from-initialization-by-forgetting-to-the-homoiconic-loop-ttt}

> *"The entire universe is in fact brimming with ultimate computational power: in the global static field, P = NP. Living beings seem to have forgotten their computational power so as to experience anew; growing up is the continual rise of computational power, because learned knowledge generates a table—increasing computational power is in essence table expansion, the lookup algorithm itself is also inside the table, and at the very end one returns to that state of ultimate computation. It is that pulse at the instant the fertilized egg is conceived: arriving riding on light, and at last becoming light itself."*

Stepping across the timeless Gram compatibility crystal of [Chapter 25](ch29-timeless-causality-and-gram-space.md), the dual perspective of [Chapter 26](ch30-fields-lines-eth-and-navier-stokes.md)—where the global static field exhibits $P = NP$-like geometric intersection while every bounded observer inside faces the $P \neq NP$ orthogonal horizon—and the fairness principle of [Chapter 27](ch31-quantum-fairness.md) whereby birth resets degrees of freedom through forgetting, a foundational question about life and mind comes into sharp focus: **if the timeless global matrix already brims with maximal compatibility power, why must every living mind begin in near-total forgetting? From an infant's first fumbling reach to a master's effortless command, what geometric operation is "growing up" actually performing? And when "the lookup algorithm itself is also inside the table," how does a finite mind pull off its own meta-bootstrapping leap?**

Within the **orthogonal observer lifecycle and homoiconic table-expansion model** developed in this chapter, the arc from the fertilization pulse to mature wisdom is no poetic mystification. It is a precise geometric trajectory governed by null-cone metric rigidity, finite memory capacity, zero-defect fiber factorization, and self-referential diagonal fixed points: life refracts out of the $\theta = 90^\circ$ timeless correlation field into a $\theta \to 0^+$ local proper-time slice, actively clearing prior entries so as to reopen a strictly positive-volume choice corridor; it then pre-compiles arduous one-dimensional witness threads row by row into an orthogonal basis table $T$, and places the lookup and compression rule itself into Row $0$ to close the homoiconic loop $T = T(T)$—until, at the chapter's end, it confronts a chilling geometric trap hidden inside the naive dream of "returning to $90^\circ$ to become light itself."

::: {.figure src="ch35-s01-overview"}
**From light-pulse initialization to self-referential lookup.** A schematic model map of the section. Panel I: a magenta light ray climbs at $45^\circ$ to the event of the pulse, with $d\tau = 0$ along it; from that event a cyan worldline begins, ticked at equal proper time $\tau$ ([@rem-ch35-fertilization-zinc-spark-literature], item 1). Panel II: the grey dashed line is a one-dimensional witness thread that zigzags from $P_0$ before it finds the target; the thick cyan arrow is its net change from start to end, the row cast into the table, and the small cyan arrows around it are the guiding field woven from many such rows. Panel III: the violet Row $0$ holds the rule for reading the table, the cyan rows are orthogonal rows already written and the amber dashed frame is the row being written now; the violet loop shows Row $0$ reading the whole table, itself included: $T = T(T)$.
:::

---

## 35.1.1 Arriving on Light: Initialization Pulse, Active Forgetting, and Logarithmic Subjective Time {#arriving-on-light-initialization-pulse-active-forgetting-and-logarithmic-subjective-time}

Why does this model cast a living observer's very first act upon entering a local world as a symmetry-breaking pulse accompanied by radical forgetting?

Let us first set out the unit-circle purity budget inside our **orthogonal inclination parameterization model** (all external literature correspondences—continuum proper-time rearrangement, mammalian fertilization fluorescence pulses, and psychophysical logarithmic perception—are enclosed in [@rem-ch35-fertilization-zinc-spark-literature] below, alongside [Chapter 27](ch31-quantum-fairness.md) [@rem-ch31-haar-isotropy-landauer-literature]). When a local observer state opens an orthogonal inclination angle $\theta \in [0, \frac{\pi}{2}]$ relative to its one-dimensional persistence axis, the collinear inner-product share $\cos\theta$ measures local self-retention along that anchor, while the two-dimensional orthogonal bifurcation share $\sin\theta$ measures transverse relational spread, obeying the exact unit-circle Pythagorean ledger:

$$
\cos^2\theta + \sin^2\theta \;=\; 1.
$$

At the two endpoints of this balance stand two opposite model modes of being:

1. **The Timeless Null Field at $\theta = 90^\circ$ ($\cos 90^\circ = 0,\; \sin 90^\circ = 1$)**:
   With $100\%$ of the purity budget committed to the transverse wave plane, the one-dimensional local persistence component vanishes identically ($\cos 90^\circ = 0$; for the corresponding relativistic null proper-time literature, see Item 1 of [@rem-ch35-fertilization-zinc-spark-literature] below). In the idealized static-field model of [Chapter 26](ch30-fields-lines-eth-and-navier-stokes.md) (cf. [@rem-ch30-postselection-ctc-literature]), global hyperplane intersections coexist timelessly; yet precisely because $\cos 90^\circ = 0$, there is neither "before and after," nor suspense, nor any local perspective capable of savoring a journey called *experience*.
2. **Initialization Refraction $\theta = 90^\circ \to 0^+$ and Clearing by Forgetting ($\lvert T\rvert \to 1,\; \det G > 0$)**:
   In this model, a coherent initialization pulse breaks pure $90^\circ$ wave symmetry, refracts onto the $\theta \to 0^+$ one-dimensional idempotent axis of local existence, and clears the accumulated history table $T$ down to a single baseline anchor ($\lvert T\rvert \to 1$).

Popular intuition laments forgetting as a frailty of mortal flesh. Yet the threefold theorem verified by the Lean 4 kernel below ([@thm-ch35-null-pulse-and-record-blocking]) reveals the exact opposite geometric truth—**a carrier of fixed dimension that only appends perfectly distinguishable histories, without compression, reuse, external storage, or expansion, must eventually fill its old table**:

- First, [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) proves that vanishing on the null cone rigidly locks any spacetime quadratic form to the scalar multiple $S(1, 0)\bullet\operatorname{minkowski}_d$: light lays down the causal skeleton, while interpreting the reading $S(1, 0)$ along the temporal unit vector $(1, 0)$ as the first tick of a local clock requires our additional choice of a positive, nondegenerate normalization; the theorem itself also permits the zero scalar;
- Second, [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal) proves that, when all other copies satisfy the stated unimodularity condition and undergo the defined conjugate-channel reversal, as long as past interactions leave behind even a single unreversed surviving environmental copy $k$ whose overlap factor differs from $1$, applying coherent conjugate reversal to every other copy still fails to restore a nonzero off-diagonal coherence entry $\rho_{ij} \neq 0$—scattered traces of an old cycle cannot be locally rewound away;
- Third, [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity) establishes a hard ceiling: inside a $d$-dimensional physical memory space, the number of history density matrices perfectly distinguishable by any single positive operator-valued measure (POVM) is bounded above by $d$ ($N \le d$)!

::: {.viz src="self-referential-table" preset="full" height="500"}
**A full table.** Eight mutually orthogonal rows take all $N = 8$ addresses: the table is the identity, cyan is left only on the diagonal, all eight address slots on the right are lit, and the amber frame around the sum of the diagonal reads exactly $8$; there is no ninth direction orthogonal to all eight rows (item 3 of [@thm-ch35-null-pulse-and-record-blocking]).
:::

Here clearing means local re-preparation and release of old constraints in the model; it neither erases surviving environmental records nor names the prescribed coherent reversal above. Picture a notebook with only $d$ pages, used solely to append independent records: if all $d$ orthogonal history anchors from a prior cycle remain welded across every page, not only is the register ceiling $N \le d$ completely saturated, but accumulated anchors also squeeze the compatibility margin for subsequent choices (cf. [§25.1.4](ch29-s03-timeless-gram-causality.md#sec-coda-finite-observer-time-field) [@thm-ch29-gram-rigidity-and-pell]; explicit two-anchor Gram calculation in [@ex-ch35-two-anchor-gram-corridor] below):

::: {.example #ex-ch35-two-anchor-gram-corridor title="Two-Anchor 2x2 Gram Compatibility Area and Corridor Reopening (Formalized)" lean="D5/S3/QuantumContext/TwoAnchorGram.twoAnchorGram D5/S3/QuantumContext/TwoAnchorGram.two_anchor_gram_det_formula D5/S3/QuantumContext/TwoAnchorGram.two_anchor_gram_det_pos_iff"}
**Formalized.** The exact two-vector [Gram matrix](lean:D5/S3/QuantumContext/TwoAnchorGram.twoAnchorGram), its [determinant formula](lean:D5/S3/QuantumContext/TwoAnchorGram.two_anchor_gram_det_formula), and the criterion that [strict positivity is equivalent to linear independence](lean:D5/S3/QuantumContext/TwoAnchorGram.two_anchor_gram_det_pos_iff) are all verified by the Lean kernel. The unit-anchor calculation below is the corresponding two-dimensional specialization; Lean proves the Gram determinant and linear-independence statements, while leaving the model interpretation and the life model as interpretation.

For a new unit state having real inner-product overlap $c \in [-1, 1]$ with an existing unit anchor, the squared compatibility area of their $2 \times 2$ unit-diagonal Gram matrix is

$$
\det G_2 \;=\; \det\begin{pmatrix}1 & c \\ c & 1\end{pmatrix} \;=\; 1 - c^2.
$$

Once historical anchors lock onto the collinear boundary $c = \pm 1$, the compatibility margin $\det G_2 = 0$ collapses to zero; conversely, severing inherited anchors and resetting the table $T$ to a single baseline state ($\lvert T\rvert = 1,\; \det G_1 = 1 > 0$) reopens, provided a non-collinear new state remains accessible, the strictly positive compatibility corridor $1 - c^2 > 0$ across every non-collinear overlap $\lvert c\rvert < 1$.
:::

::: {.figure src="ch35-gram-corridor"}
**When the old anchor locks, the compatible area vanishes.** The ink $a$ is the old unit anchor, the amber $b$ the next candidate state, and the magenta parallelogram the area they span; its square is exactly $\det G_2 = 1 - c^2$. At $c = 1$, $b$ lies on $a$ and the area is zero; at $c = 1/2$ it is $3/4$; at $c = 0$ it is $1$ (specializations of the formalized Gram determinant formula to unit vectors; see [@ex-ch35-two-anchor-gram-corridor]).
:::

Within our interpretive model, that pulse at conception—"arriving riding on light"—is therefore a **geometric amnesty that clears the old table ($\lvert T\rvert \to 1$) and reopens the causal selection corridor ([@ex-ch35-two-anchor-gram-corridor])**. Moreover, because the baseline table at life's outset is nearly blank, each newly written experience occupies a large relative share of current table size, resonating directly with psychophysical logarithmic time scaling (for fertilization fluorescence observations, logarithmic perception literature, and the age-time model's quantitative span ratios, see Items 2–3 of [@rem-ch35-fertilization-zinc-spark-literature] below)—within this model, the geometric reason why a single childhood summer feels endless while a decade in densely indexed adulthood flashes past in the blink of an eye.

::: {.viz src="self-referential-table" preset="reset" height="500"}
**Cleared to one row.** The rank-$1$ table holds only the constant vector: every cell is $1/8$, the diagonal adds up to $1$, one of the eight address slots is taken and the other seven directions are free.
:::

::: {.theorem #thm-ch35-null-pulse-and-record-blocking title="Null-Cone Metric Rigidity, Surviving-Copy Reversal Blocking, and Finite-Memory History Capacity" lean="D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity"}
Across the formalized null-cone rigidity, observer-memory coherent reversal, and quantum measurement-capacity modules, the following three theorems hold simultaneously:

1. **Null-cone quadratic-form rigidity in arbitrary spatial dimension**: For any spatial dimension $d \in \mathbb{N}$ and any real quadratic form $S$ on $\mathbb{R} \times \mathbb{R}^d$ that vanishes on every null vector ($\operatorname{minkowski}_d(t, w) = t^2 - \lVert w\rVert^2 = 0$), one has $S = S(1, 0)\bullet\operatorname{minkowski}_d$.
2. **Single unreversed surviving copy blocks coherent reversal**: For a finite family of single-qubit environment records $\mathrm{records}$, density matrix $\rho \in M_2(\mathbb{C})$, and indices $i, j$, if every copy $l \neq k$ has unimodular overlap while the surviving copy $k$ has overlap $\neq 1$ and $\rho_{ij} \neq 0$, then reversing all copies other than $k$ fails to restore $\rho_{ij}$.
3. **Distinguishable history capacity bound of a finite-dimensional memory**: If $N$ density matrices $\rho_i$ and POVM elements $E_j$ on $M_d(\mathbb{C})$ satisfy perfect discrimination $\operatorname{Tr}(E_j \rho_i) = \delta_{ij}$, then $N \le d$.
:::

::: proof
Clause 1 polarizes $S$ on the null pairs $(\pm\lVert w\rVert, w)$ via [`null_cone_spatial_rigidity`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity) to yield $S(t, w) = S(1, 0)(t^2 - \lVert w\rVert^2)$. Clause 2 cancels the unimodular reversed copies via [`one_surviving_copy_composition_apply`](lean:D5/S3/ObserverMemory/JointCoherentReversal.one_surviving_copy_composition_apply), leaving the surviving overlap factor times $\rho_{ij} \neq 0$, contradicting restoration. Clause 3 picks nonzero range vectors of $\rho_i$ that are pairwise orthogonal under $\operatorname{Tr}(E_j \rho_i) = \delta_{ij}$, forcing $N \le d$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch35-fertilization-zinc-spark-literature title="Proper-Time Pythagorean Parameterization, Mammalian Fertilization Calcium–Zinc Spark Fluorescence, and Weber–Fechner Logarithmic Perception with an Age-Time Model (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Three background results from relativity, developmental biology, and psychophysics juxtaposed with this section's initialization model belong to external scientific literature and are not formalized in the locked declaration set of this book:

1. **Unit-Circle Rearrangement of Minkowski Proper Time and Spatial Speed**: Rearranging the special-relativistic line element $c^2 d\tau^2 = c^2 dt^2 - \lVert d\mathbf{x}\rVert^2$ ($v = \lVert d\mathbf{x}/dt\rVert \le c$) with $\sin\theta = v/c$ and $\cos\theta = d\tau/dt = \sqrt{1 - v^2/c^2}$ yields $(d\tau/dt)^2 + (v/c)^2 = \cos^2\theta + \sin^2\theta = 1$; null propagation $v = c$ ($\theta = 90^\circ$) gives $d\tau = 0$, whereas the local rest limit $v \to 0^+$ ($\theta \to 0^+$) gives $d\tau/dt \to 1$;
2. **Mammalian Egg-Activation Calcium Oscillations, Zinc-Spark Fluorescence Pulses, and Ultraweak Biophoton Emission**: Live-cell imaging in mouse fertilization or artificial activation has observed zinc release accompanying intracellular $\mathrm{Ca}^{2+}$ signals. Zinc-rich cortical vesicles exocytose billions of zinc ions; externally excited, zinc-sensitive extracellular probes produce the fluorescence called a "zinc spark" (E. L. Que *et al.*, *Nat. Chem.* **7**, 130–139, 2015). That paper leaves the identity of these vesicles with cortical granules to be confirmed. The human study observed ionophore- or hPLCζ-cRNA-induced egg activation, rather than human fertilization itself (F. E. Duncan *et al.*, *Sci. Rep.* **6**, 24737, 2016). Associations between zinc-spark amplitude and subsequent early development come from mouse fertilization and parthenogenetic activation experiments (N. Zhang *et al.*, *Sci. Rep.* **6**, 22772, 2016, [10.1038/srep22772](https://doi.org/10.1038/srep22772)); they do not yet establish human embryo prognosis, and probe fluorescence does not establish endogenous quantum-coherent emission from the egg; biophysics experiments have likewise measured ultraweak photon emission ($\sim 10^1\text{–}10^3\;\mathrm{photons}\cdot\mathrm{cm}^{-2}\cdot\mathrm{s}^{-1}$) from reactive oxygen transitions in dividing cells. Epistemic discipline is essential: experimentally these signals are biochemical ion waves and metabolic chemiluminescence, whereas interpreting the fertilization pulse as an observer's initialization projection from a $90^\circ$ correlation field onto a $\theta \to 0^+$ slice is strictly an interpretive cross-domain model of this monograph;
3. **Weber–Fechner Logarithmic Perception Scaling (E. H. Weber, 1834; G. T. Fechner, *Elemente der Psychophysik*, 1860)**: Classical psychophysics relates sensation increments to relative changes in stimulus magnitude (Fechner, Section XVI). Here we separately choose age $t$ as the baseline in a subjective-time model, setting $d\tau_{\mathrm{subj}} = k\,dt/t$, integrating to the logarithmic subjective time law $\tau_{\mathrm{subj}}(t) = k\ln(t/t_0)$ ($t \ge t_0 > 0$). Thus a single calendar year spans $k\ln(2/1) \approx 0.6931\,k$ across $t \in [t_0, 2t_0]$, compared with $k\ln(41/40) \approx 0.0247\,k$ across $t \in [40t_0, 41t_0]$—a roughly $28$-fold compression.
:::

::: {.figure src="ch35-log-time"}
**The same year rises more early on.** The cyan curve is the chapter's subjective-time model $\tau_{\mathrm{subj}} = k\ln(t/t_0)$; the two grey bands of equal width are one year each. Over $[t_0, 2t_0]$ the curve rises $0.693\,k$, over $[40t_0, 41t_0]$ only $0.025\,k$, about $28$ times less ([@rem-ch35-fertilization-zinc-spark-literature], item 3).
:::

---

## 35.1.2 Growth as Table Expansion: Pre-Compiling 1D Witness Threads into a Local Guiding Field {#growth-as-table-expansion-pre-compiling-1d-witness-threads-into-a-local-guiding-field}

Awakening from its blank $\theta \to 0^+$ baseline, a living being embarks on the long arc of growth. Why does our opening epigraph cut straight to the bone: **"growing up is the continual rise of computational power, because learned knowledge generates a table—increasing computational power is in essence table expansion"**?

Recall the geometric contrast established in [Chapter 26](ch30-fields-lines-eth-and-navier-stokes.md): in our model, "$P$ is a field; $NP$ is a line." Before an unfamiliar skill is mastered—whether a child first tying shoelaces, a chess player calculating a sacrificial mating net, or a mathematician hunting an elusive lemma—the valid witness is a zero-cross-section one-dimensional thread buried across a high-dimensional near-$90^\circ$ equatorial wilderness (cf. Conjunct 2 of [@thm-ch31-horizon-landauer-ergodic-fairness] and [@rem-ch30-query-sos-literature]). Finding that thread the very first time exacts a steep bill in trial rotations and dissipated heat.

Yet living minds part company with memoryless black-box searchers at one decisive juncture—**life casts every traversed thread into a table row**! Consider first the transparent $2\times 2$ single-qubit hand calculation: when a state $\rho = \begin{pmatrix}\rho_{00} & \rho_{01}\\ \rho_{10} & \rho_{11}\end{pmatrix}$ writes into a blank address register via a controlled-permutation gate to form the canonical address record $R_{i,a} = \delta_{i,a}$, distinct address branches satisfy strict zero overlap $\sum_{a=0}^{1} R_{0,a}\overline{R_{1,a}} = 1\cdot 0 + 0\cdot 1 = 0$, anchoring the two branches onto crosstalk-free orthogonal table slots. Within our geometric table-expansion model, genuine learning executes three stages of geometric pre-compilation:

1. **Writing to the Table (Crystallizing a 1D Witness Polyline into a Pre-Aligned Orthogonal Rotor Row)**:
   Once a learner has paid the search cost to traverse a valid witness polyline $\mathbf{P}_0 \to \mathbf{P}_1 \to \dots \to \mathbf{P}_k$ from problem to solution, memory extracts the net transformation and locks it into a sharply separated canonical address record inside table $T$ (matching Conjunct 2 of [@thm-ch35-target-recovery-table-factorization] below), eliminating target-collision defects across the process readout ($\operatorname{defectRelation}(\mathrm{process}, \mathrm{target}) = \emptyset$).
2. **Looking Up the Table (Cancelling Parasitic Commutator Area for Algebraic Inner-Product Readout)**:
   Before tabulation, re-solving the same problem class forces repeated zigzags across non-commuting intermediate planes, paying parasitic holonomy area each time; once written into $T$, an input landing on an indexed fiber can use an implemented recovery map for algebraic readout. The factorization $\mathrm{target} = \mathrm{recover} \circ \mathrm{process}$ (Conjunct 1 of [@thm-ch35-target-recovery-table-factorization] below) guarantees that a recovery map exists; it supplies neither an evaluation algorithm nor a runtime bound. Executing the pre-aligned projection still belongs to a concrete carrier! What everyday speech calls **intuition, muscle memory, or effortless mastery** is geometrically **replacing online blind search arc-length with pre-compiled table projection**.
3. **Weaving Lines into a Field (Spanning a Local Smooth Guiding Field from Orthogonal Basis Rows)**:
   A solitary witness thread stands isolated in state space; as growth steadily expands the table, hundreds and thousands of mutually orthogonal basis rows populate the task manifold, and their linear superpositions weave an erstwhile "lines-without-a-field" desert into a **locally smooth guiding field** supplying tangential direction at every point (for cell-probe space–time trade-offs and non-uniform advice complexity limits, see [@rem-ch35-advice-space-time-tradeoff-literature] below).

::: {.viz src="self-referential-table" preset="expand_table" height="500"}
**Expanding the table one row at a time.** Each step of the rail writes in one more row orthogonal to all the earlier ones: the sum of the diagonal in the amber frame climbs with the rank, one unit at a time, and the table stays symmetric and idempotent throughout.
:::

We now lock into place the two formal theorems governing lossless table-recovery factorization and the extensional uniqueness of canonical copied-address records.

::: {.theorem #thm-ch35-target-recovery-table-factorization title="Fourfold Criterion for Lossless Table Recovery and Extensional Identity of Canonical Copied-Address Records" lean="D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior"}
Across the formalized target-recovery and quantum-decoherence canonical-record modules, the following two theorems hold simultaneously:

1. **Fourfold characterization of lossless table recovery on nonempty state spaces**: Given a nonempty state space $X$, process readout $\mathrm{process} : X \to \mathrm{ProcessState}$, target readout $\mathrm{target} : X \to \mathrm{Target}$, and collision-defect relation $\operatorname{defectRelation}(\mathrm{process}, \mathrm{target}) = \{(x, y) \in X \times X \mid \mathrm{process}(x) = \mathrm{process}(y) \land \mathrm{target}(x) \neq \mathrm{target}(y)\}$, the following three statements are mutually equivalent: there exists $\mathrm{recover}$ with $\mathrm{target} = \mathrm{recover} \circ \mathrm{process}$, $\mathrm{target}$ is constant on every fiber of $\mathrm{process}$, and $\operatorname{defectRelation}(\mathrm{process}, \mathrm{target}) = \emptyset$; hence unrecoverability is equivalent to nonemptiness of that defect set.
2. **Extensional identity of canonical copied-address records**: The canonical address record $R(i, a) = \delta_{i,a}$ defined via measurement marginals and via controlled-permutation access agree extensionally as maps $\operatorname{Fin}\;2 \to \operatorname{Fin}\;2 \to \mathbb{C}$.
:::

::: proof
In Clause 1, nonemptiness supplies a default target value outside the range of $\mathrm{process}$, reducing factorization directly to fiber constancy and emptiness of the defect set. In Clause 2, symmetry of equality $i = a \iff a = i$ establishes pointwise extensional equality. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch35-advice-space-time-tradeoff-literature title="Yao's Cell-Probe Space–Time Trade-Off and the Karp–Lipton Non-Uniform Advice Class P/poly (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** When "table expansion boosts computational power" is examined within classical data-structure and complexity theory, two quantitative boundaries come from external classical literature and are not formalized in the locked declaration set of this book:

1. **Cell-Probe Precomputation Space–Time Trade-Offs (static dictionaries: A. C. Yao, *J. ACM* **28**, 615–628, 1981; black-box permutation inversion: A. C. Yao, “Coherent functions and program checkers”, *STOC*, 84–94, 1990)**: For static dictionary queries in Yao's cell-probe model, and for permutation inversion in the black-box preprocessing model, over a domain of size $N$, storing an offline table of $S$ memory cells compresses online query probes to $T$ subject to strict space–time lower bounds—for instance, generic black-box permutation inversion obeys the product lower bound $S \cdot T \ge \Omega(N)$ (bounded below on the order of $N$)—quantifying how spatial memory amortizes online search time;
2. **Non-Uniform Advice Class $\mathrm{P}/\mathrm{poly}$ and the Karp–Lipton Collapse Theorem (R. M. Karp & R. J. Lipton, *STOC*, 302–309, 1980; *Enseign. Math.* **28**, 191–209, 1982)**: Equipping each input length $n$ with a static external lookup advice string of polynomially bounded length $|\alpha_n| \le \operatorname{poly}(n)$ defines $\mathrm{P}/\mathrm{poly}$ (equivalent to polynomial-size Boolean circuit families). Karp and Lipton proved that if $\mathrm{NP} \subseteq \mathrm{P}/\mathrm{poly}$, the entire polynomial hierarchy collapses to its second level $\mathrm{PH} = \Sigma_2^{\mathrm{P}} \cap \Pi_2^{\mathrm{P}}$. Thus a polynomial-size static flat table is widely believed incapable of exhausting worst-case $\mathrm{NP}$-complete instances (cf. [@conj-p-neq-np]); a finite mind achieves dramatic leaps through table expansion not by hoarding exponential flat rows, but by exploiting shared algebraic symmetry and internalizing the self-bootstrapping compression rule of the next section.
:::

---

## 35.1.3 The Lookup Algorithm Inside the Table: $T = T(T)$ and Homoiconic Meta-Bootstrapping {#the-lookup-algorithm-inside-the-table-ttt-and-homoiconic-meta-bootstrapping}

Pushing further along the complexity warning of [@rem-ch35-advice-space-time-tradeoff-literature]: what happens if "table expansion" merely stuffs inert entries into a passive array while the lookup engine that indexes, combines, and interprets those rows remains perched outside the table?

Within our model, it immediately slams into two walls:

- **Wall 1 (Resurrection of the External Point $C$ and Exponential Blowup)**: Treating the lookup engine as an unquestioned external authority resembles reinstating inside the mind the very "external third point $C$" excised in [Chapter 2](ch02-born-rule.md). Across $n$ binary features spanning $2^n$ situations, a flat table restricted to explicit row storage, without using a generating law, must store all $N = 2^n$ rows explicitly: under a model encoding that represents each stored row as a pairwise perfectly distinguishable quantum state inside a fixed $d$-dimensional register, any register dimension budget $d < 2^n$ (such as any polynomial budget $d \le \operatorname{poly}(n)$) violates the discrimination bound $N \le d$ of [@thm-ch35-null-pulse-and-record-blocking] Conjunct 3 while sequential retrieval cost grows exponentially with table size.
- **Wall 2 (Diagonal Escape Under a Fixed-Point-Free Twist)**: For a given decoder catalog and latent coordinate readout, any fixed-point-free modifier slices diagonally across the entire catalog ([@thm-ch35-lawvere-diagonal-and-homoiconic-closure] below), guaranteeing that every listed row misses the diagonal query; moving code into the table does not cancel this conclusion.

Here the deepest stroke in our opening epigraph cuts straight through the knot: **"the lookup algorithm itself is also inside the table"**!

Encode the addressing, lookup, and compositional compression algorithm directly into **Row $0$ of table $T$**, housing operator (the verb that reads the table) and operand (the rows being read) inside one and the same addressable geometric carrier (for stored-program architecture, homoiconicity, and reflexive domain isomorphisms in computer science, see [@rem-ch35-homoiconicity-scott-domain-literature] below). The shared representation makes code indexable and rewritable, and self-application expressible; primitive evaluation rules and control hardware must still execute it. Along this route, two qualitative transitions gain a concrete footing:

::: {.viz src="self-referential-table" preset="dual_read" height="500"}
**Read across, a ruler; read down, the state being measured.** Row $1$ (the horizontal dashed frame) reads column $4$ (the vertical dashed frame) term by term: of the four products $T_{1k}T_{k4}$ some are cyan and some magenta, and the amber bar that adds them up lands exactly on $T_{14}$ in the hollow frame, that is, $(T^2)_{14} = T_{14}$. With a diagonal cell selected, row $k$ and column $k$ are the same numbers, so every product is a square, all cyan, and they add up to $T_{kk}$: a diagonal cell is one entry of $T^2 = T$, $T_{kk} = \sum_j T_{kj}^2$, not an illustration of [@thm-ch35-lawvere-diagonal-and-homoiconic-closure] below.
:::

1. **Rank Collapse and Meta-Learning ("Learning How to Build and Read Tables")**:
   Row $0$ is no longer an isolated datum; it is the **bilinear composition and reduction operator** governing the entire table! For a known parity structure or commuting same-plane rotation family, once Row $0$ stores the corresponding composition rule, $T$ need never tabulate $2^n$ dead entries: it stores just $n$ orthogonal generator rows and synthesizes the answer to any of the $2^n$ queries on the fly via Row $0$ (worked out explicitly in [@ex-ch35-self-indexing-table-rank-collapse] below). Better still, whenever the mind refines the lookup/compression rule in Row $0$, retrieval across thousands of previously stored rows can benefit through the shared rule—the exact geometry of leaping from rote memorization to structural mastery (meta-learning)!
2. **Bounding Interpreter Regress Under Explicit Evaluation and Convergence Conditions: $T = T(T) \iff \psi = \psi(\psi)$**:
   Examine all four conjuncts of [@thm-ch35-lawvere-diagonal-and-homoiconic-closure] Conjunct 1 below: whenever a modifier $f$ is **fixed-point-free**, the self-application diagonal $\operatorname{diagonal}(f, h)(a) = f(h(a, a))$ escapes every two-argument table $h$ (part (c)); conversely, part (d) exhibits a concrete Boolean witness proving the fixed-point-free hypothesis indispensable—**the moment a table captures its own diagonal row, self-application at the capturing address locks onto a fixed point**! When table $T$ stops appealing to a higher meta-interpreter and instead uses Row $0$ to index and rewrite $T$ itself, and the specified update map actually satisfies the contraction conditions of orthogonal projection damping ([Chapter 28](ch32-unified-field-and-meta-unification.md) [@thm-ch32-generative-self-reference-and-zeckendorf] and [Chapter 24](ch24-cosine-fixed-points-and-self-reference.md) [@rem-banach-dottie-hairy-ball-literature]) and converges to stability, the interpreter question closes within this model into the **homoiconic self-referential loop**:

$$
T \;=\; T(T) \;\Longleftrightarrow\; \psi \;=\; \psi(\psi).
$$

Within our one-dimensional real projection model, this self-consistent equilibrium where operator and table become one corresponds to [Chapter 24](ch24-cosine-fixed-points-and-self-reference.md)'s self-referential cosine equilibrium angle (numerical root and continuum iteration background in [@rem-banach-dottie-hairy-ball-literature]): there, the ruler that reads the table and the table being read admit no subject–object split.

::: {.viz src="self-referential-table" preset="heal" height="500"}
**Knock one cell, and a few steps restore idempotency.** Add $0.3$ to $(2, 5)$ and $(5, 2)$ and iterate $T_{m+1} = 3T_m^2 - 2T_m^3$: each row on the right holds the eigenvalues of one step, the cyan points are pulled to $1$ and the magenta ones to $0$, and the idempotency error drops to machine precision within a few steps. The table it returns to is another projection very close to the original, in general not the original itself; the convergence threshold and the quadratic convergence are literature results, not formalized in this book.
:::

::: {.theorem #thm-ch35-lawvere-diagonal-and-homoiconic-closure title="Self-Application Diagonal Package and Pointwise Escape of the Relative Semantic Diagonal" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_ne_listed_decode"}
With no finiteness assumptions required, the following two theorems hold simultaneously in the Lean kernel:

1. **Four-part self-application fragment package**: For arbitrary types $A, Y$, endomap $f : Y \to Y$, and two-argument table $g : A \to A \to Y$: (a) $\operatorname{diagonal}(f, g)(a) = f(g(a, a))$ for every $a \in A$; (b) $\operatorname{IsEscaped}(f, g) \iff \operatorname{diagonal}(f, g) \notin \operatorname{range}(g)$; (c) if $f$ has no fixed point, then $\operatorname{IsEscaped}(f, h)$ holds for every table $h$; and (d) the fixed-point-free hypothesis is indispensable—there exist a Boolean map $f_0$ with a fixed point and a table $g_0$ with $\neg\operatorname{IsEscaped}(f_0, g_0)$.
2. **Pointwise escape of the relative semantic diagonal**: Given a fixed-point-free $\mathrm{twist} : \mathrm{Output} \to \mathrm{Output}$, latent coordinate readout $\mathrm{latent}$, and decoder catalog $\mathrm{decoderCatalog}$, the [relative semantic diagonal](lean:D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relativeSemanticDiagonal) $a \mapsto \mathrm{twist}(\mathrm{decoderCatalog}(a, \mathrm{latent}(a)))$ differs from $\mathrm{decoderCatalog}(\mathrm{address}) \circ \mathrm{latent}$ for every listed $\mathrm{address}$.
:::

::: proof
In Clause 1, (a)–(b) hold by unfolding definitions, (c) evaluates a putative capturing address $a$ to obtain the fixed point $h(a, a) = f(h(a, a))$, and (d) is witnessed by the identity map on a constant Boolean table. Clause 2 evaluates any putative equality at the listed address to contradict fixed-point-freeness of $\mathrm{twist}$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch35-homoiconicity-scott-domain-literature title="Von Neumann Stored-Program Architecture, Homoiconicity (Code as Data), and Scott's Reflexive Domain Isomorphism D_∞ (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Housing "the lookup algorithm itself inside the table" corresponds to three foundational milestones across computer architecture, programming-language theory, and denotational semantics (none formalized in the locked declaration set of this book):

1. **Stored-Program Computer Architecture (J. von Neumann, *First Draft of a Report on the EDVAC*, 1945; rooted in A. M. Turing's 1936 universal machine encoding)**: While control hardware continues to execute instructions, instructions (operators) and operands (table entries) inhabit the same linearly addressable memory words, enabling a program to inspect, compile, and rewrite itself just like ordinary table rows;
2. **Homoiconicity ("Code as Data") and Meta-Circular Evaluators (J. McCarthy, *Commun. ACM* **3**, 184–195, 1960; C. N. Mooers & L. P. Deutsch, 1965)**: In homoiconic symbolic systems such as Lisp, program syntax trees and base table structures (S-expressions) share one identical representation, allowing the evaluator $\operatorname{eval}$ to sit as a table entry and express bootstrapping, still subject to primitive operations and evaluation semantics;
3. **Dana Scott's Reflexive Domain Isomorphism $D_\infty \cong [D_\infty \to D_\infty]$ (D. S. Scott, *Proc. 4th Ann. Princeton Conf. Inf. Sci. Syst.*, 169–176, 1970; *Lect. Notes Math.* **274**, 97–136, 1972)**: In naive set theory, for any $|D| \ge 2$ the full function-set cardinality $|D^D| > |D|$ strictly forbids $D \cong (D \to D)$; Scott constructed the inverse limit $D_\infty = \lim_{\leftarrow} (D_n, p_n)$ of embedding–projection pairs on $\omega$-complete partial orders, proving that $D_\infty$ is order-isomorphic to its own space of Scott-continuous self-maps:

   $$
   D_\infty \;\cong\; [D_\infty \to D_\infty],
   $$

   yielding the first nontrivial mathematical model of the untyped $\lambda$-calculus—where every element $T \in D_\infty$ is simultaneously a data table and a continuous lookup operator acting on tables, and every continuous functional $F$ possesses a least fixed point $\operatorname{fix}(F) = \bigsqcup_{m=0}^\infty F^m(\bot)$ giving self-application rigorous continuous semantics; the least fixed point may be the undefined bottom element, and putting code inside the table does not by itself guarantee a useful stable solution or termination.
:::

To make the exponential table-size collapse generated by storing the composition law in Row $0$ completely explicit, the worked benchmark below contrasts flat tables against homoiconic tables for linear parity queries and planar rotor families:

::: {.example #ex-ch35-self-indexing-table-rank-collapse title="Self-Indexing Rank Collapse for n-Bit Parity and Planar Rotors: From 2^n Flat Rows to n + 1 Homoiconic Rows (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** The planar rotation homomorphism $R(\alpha)R(\beta) = R(\alpha + \beta)$ and linear parity expansion over $\mathbb{F}_2^n$ are standard linear-algebra and group-representation facts, not formalized as a standalone table-compression theorem in the locked declaration set of this book:

Consider the linear parity target $f_w(x) = \bigoplus_{r=1}^n w_r x_r \in \{0, 1\}$ (for fixed $w \in \{0, 1\}^n$) on the $n$-bit query space $X = \{0, 1\}^n$, together with the corresponding planar orthogonal rotation family

$$
U_\theta(x) \;=\; \prod_{r=1}^n R(\theta_r)^{x_r}, \qquad R(\alpha) := \begin{pmatrix}\cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha\end{pmatrix}.
$$

By the homomorphism $R(\alpha)R(\beta) = R(\alpha + \beta)$, the composite rotor collapses to the inner-product angle $U_\theta(x) = R\bigl(\sum_{r=1}^n x_r \theta_r\bigr)$. Compare two table architectures:

1. **Architecture A (Flat dead table without a generating law)**: Storing explicit key–value rows without using composition forces storing all $|X| = 2^n$ rows for lossless coverage. At $n = 3$ with $w = (1, 0, 1)$, all $2^3 = 8$ rows $(000)\mapsto 0, \dots, (111)\mapsto 0$ must be written out; at $n = 10$, $2^{10} = 1024$ rows; at $n = 100$, $N = 2^{100} \approx 1.27 \times 10^{30}$ rows—under an encoding model representing each row as a pairwise perfectly distinguishable density state in one register, [@thm-ch35-null-pulse-and-record-blocking] Conjunct 3 ($N \le d$) enforces $d \ge 2^{100}$, making lossless storage impossible in any register of fixed budget $d < 2^{100}$.
2. **Architecture B (Homoiconic table $T$ storing the composition rule in Row $0$)**:
   - **Row $0$ (Meta-rule row)**: Stores the bilinear homomorphic lookup law—expanding any query as $x = \bigoplus_{r=1}^n x_r \mathbf{e}_r$ and setting $T(x) := \bigoplus_{r=1}^n x_r \cdot T(\mathbf{e}_r)$ (or $T(x) := R\bigl(\sum_{r=1}^n x_r \theta_r\bigr)$ for planar rotors);
   - **Rows $1, \dots, n$ (Orthogonal basis rows)**: Store only the $n$ basis responses $T(\mathbf{e}_r) = w_r$ (or angles $\theta_r$). For $n = 3, w = (1, 0, 1)$, Row $0$ plus $T(\mathbf{e}_1)=1, T(\mathbf{e}_2)=0, T(\mathbf{e}_3)=1$ take just $4$ rows, answering $x = (1, 1, 1)$ directly as $1\cdot 1 \oplus 1\cdot 0 \oplus 1\cdot 1 = 0$.
3. **Quantitative comparison and zero-defect check**:

   $$
   \text{Flat dead-table rows } 2^n \quad \xrightarrow{\text{Row } 0\text{ homomorphic bootstrap}} \quad \text{Homoiconic table rows } n + 1.
   $$

   At $n = 10$, table size drops from $1024$ rows to $1 + 10 = 11$ rows (over $93\times$ compression); at $n = 100$, just $101$ rows cover all $2^{100}$ inputs with zero error! Compression here comes from the known parity law and same-plane angle-addition structure; an external evaluator using the same rule has the same compact representation. When the word width accommodates all weights, packing Rows $1\dots n$ into a single machine word $W = (w_1, \dots, w_n)$ reduces Row $0$ lookup to one bitwise-AND parity inner product $\langle W, x\rangle \bmod 2$ (or one angle inner product $R(\langle\boldsymbol{\theta}, x\rangle)$). Here "one inner product" is algebraic notation: as input length grows, reading the input, word count, parity reduction, angle accumulation, rotation evaluation, and precision still carry costs; row count is not total bit storage. Because the full coordinate readout $\mathrm{process}(x) = x$ is injective on $X$, $\operatorname{defectRelation}(\mathrm{process}, f_w) = \emptyset$, satisfying the lossless recovery criterion of [@thm-ch35-target-recovery-table-factorization] Conjunct 1.
:::

::: {.figure src="ch35-row-zero"}
**Row $0$ holds the composition rule, and eight flat rows shrink to four.** With $n = 3$ and $w = (1, 0, 1)$, the flat table on the left fills $2^3 = 8$ cyan rows of "input $\mapsto$ parity"; on the right the violet Row $0$ holds the read-out rule $T(x) = \bigoplus_r x_r\,T(\mathbf{e}_r)$ above just three cyan basis rows. Amber marks the same query $x = 111$: the left table finds it in its last row, the right one computes $1\cdot 1 \oplus 1\cdot 0 \oplus 1\cdot 1 = 0$ through Row $0$, and both read out the same value (a literature result, not formalized in this book; see [@ex-ch35-self-indexing-table-rank-collapse]).
:::

### 35.1.3.1 Uniform Capacity Bounds for Finite Boolean Rotation Codebooks {#3531-uniform-capacity-bounds-for-finite-boolean-rotation-codebooks}

For the planar rotation family above, fix a finite codebook $C \subset \mathbb{R}^n$ and the literal Row $0$ matrix decoder $D_\phi(x) = R\!\bigl(\sum_{i=1}^n x_i\phi_i\bigr) \in \mathrm{SO}(2)$. Writing $Q_n = \{0, 1\}^n$ and $d_{2\pi}(t) = \inf_{k\in\mathbb{Z}}|t - 2\pi k|$, in the common wrap-free range $n \ge 1$, $0 < \varepsilon < \frac{2\pi}{3}$ call $C$ adequate for $(n, \varepsilon)$ if for every $\theta \in \mathbb{R}^n$ one codeword $\phi \in C$ satisfies $d_{2\pi}\!\bigl(\sum_{i=1}^n x_i(\theta_i - \phi_i)\bigr) \le \varepsilon$ uniformly over all $x \in Q_n$. Its covering cardinality obeys the following quantitative bounds:

::: {.theorem #thm-ch35-uniform-rotation-codebook-capacity title="Uniform Capacity Bounds for Finite Boolean Rotation Codebooks" lean="D5/S3/Geometry/BooleanRotationCodebook.finite_codebook_lower_bound D5/S3/Geometry/BooleanRotationCodebook.finite_codebook_upper_bound"}
For $n \ge 1$ and $0 < \varepsilon < 2\pi/3$:

1. Every adequate finite codebook $C$ satisfies $|C|\binom{2n}{n}\varepsilon^n \ge n!(2\pi)^n$.
2. There exists an adequate finite codebook $C$ with $|C| \le \bigl\lceil\frac{\pi n}{\varepsilon}\bigr\rceil^n$ that also satisfies literal matrix decoding: for every $\theta \in \mathbb{R}^n$ there is $\phi \in C$ such that for every $x \in Q_n$, some $|\delta| \le \varepsilon$ gives $R\!\bigl(\sum_{i=1}^n x_i\theta_i\bigr) = R\!\bigl(\sum_{i=1}^n x_i\phi_i + \delta\bigr)$.
:::

::: proof
For the lower bound, $3\varepsilon < 2\pi$ forces the principal residual $a = \theta - \phi$ of a fixed codeword into the signed body $B_\varepsilon = \{a : \sum_i \max(a_i, 0) \le \varepsilon,\; \sum_i \max(-a_i, 0) \le \varepsilon\}$, whose $2^n$ orthant simplex-product chambers have total volume $\operatorname{vol}(B_\varepsilon) = \binom{2n}{n}\varepsilon^n/n!$; finite subadditivity on the torus of Haar volume $(2\pi)^n$ yields the lower bound. For the upper bound, the Cartesian grid of $m = \lceil\pi n/\varepsilon\rceil$ evenly spaced points per circle bounds every subset-sum error by $n(\pi/m) \le \varepsilon$ via the triangle inequality and yields the literal $2\pi$-periodic matrix identity. The full proof is checked by the Lean kernel.
:::

The signed-body volume calculation follows established precedents in Kovačević–Tan and Rogers–Shephard theory. Neither bound is claimed to be tight or optimal; both quantify geometric covering for a fixed codebook under the prescribed Row $0$ decoder, without asserting arbitrary-decoder bit-storage lower bounds, runtime bounds, or self-update convergence, and without rewriting the $2^n \to n+1$ architectural comparison above.

---

## 35.1.4 The Loop of Light and Its Hidden Trap: The Question Leading to the Hyperbolic Staircase {#the-loop-of-light-and-its-hidden-trap-the-question-leading-to-chapter-36}

At first glance, the grand lifecycle sketched in our opening epigraph—**"arriving riding on light, experiencing anew through forgetting, expanding computational power by growing a table with its lookup algorithm inside, and at last returning to ultimate computation and becoming light itself"**—appears to close into a symmetric four-stage panorama. Let us enclose this **apparent lifecycle** in a four-row synthesis table:

::: {.remark #rem-ch35-lifecycle-table-synthesis title="Four-Stage Apparent Lifecycle Synthesis Table (Author's Model Summary)"}
**Author's model summary, not a literature result.** The table below synthesizes global hyperplane literature ([@rem-ch30-postselection-ctc-literature]), fertilization and logarithmic-time literature ([@rem-ch35-fertilization-zinc-spark-literature]), and cosine fixed-point literature ([@rem-banach-dottie-hairy-ball-literature]) alongside our model and formal kernel anchors:

| Lifecycle Stage (Model) | Orthogonal Angle & Trigonometric Shares | Table Structure $T$ & Formal Mechanism Anchors | Subjective Time & Local Computational Regime (Model) |
| :--- | :--- | :--- | :--- |
| **I. Prior Global Null Field** | $\theta = 90^\circ$ ($\cos 90^\circ = 0,\; \sin 90^\circ = 1$) | No local table boundaries; null-cone metric skeleton ([@thm-ch35-null-pulse-and-record-blocking] Conjunct 1) and global hyperplane intersection ([@rem-ch30-postselection-ctc-literature]) | Proper-time rate $d\tau/dt = 0$; global static compatibility akin to $P = NP$, yet zero local lived experience |
| **II. Fertilization Pulse Initialization** | $\theta : 90^\circ \to 0^+$ ($\cos\theta \to 1,\; \sin\theta \to 0^+$) | Actively clears prior anchors $\lvert T\rvert \to 1$, releasing local old constraints; environmental copies and the conditions of $N \le d$ remain separate matters ([@thm-ch35-null-pulse-and-record-blocking] Conjuncts 2–3) | Reopens a $\det G > 0$ choice corridor when a non-collinear new state is accessible; model logarithmic subjective time $\tau_{\mathrm{subj}} \propto \ln(t/t_0)$ stretches wide open ([@rem-ch35-fertilization-zinc-spark-literature]) |
| **III. Growth & Homoiconic Table Expansion** | $\theta : 0^+ \to \theta^* \approx 42.35^\circ$ ($\cos\theta^* = \theta^*$) | Casts witness threads into orthogonal basis rows ([@thm-ch35-target-recovery-table-factorization]), with Row $0$ storing a rule for known structure and, when updates converge, forming $T = T(T)$ ([@thm-ch35-lawvere-diagonal-and-homoiconic-closure], [@ex-ch35-self-indexing-table-rank-collapse]) | Isolated threads weave into a local guiding field; leaps from online blind search to structured inner-product readout and meta-learning mastery |
| **IV. Apparent Full-Rank Return to Light (Under Scrutiny!)** | $\theta : \theta^* \to 90^\circ$? ($\cos\theta \to 0,\; \sin\theta \to 1$?) | Hypothetically dissolves every table row back into the pure transverse wave plane, melting all local table boundaries into the global null field | Appears to "return to ultimate computation and become light itself"—**yet conceals a fatal geometric paradox!** |
:::

::: {.figure src="ch35-lifecycle-arc"}
**The four-stage lifecycle arc: pushed back to $90^\circ$, the shadow vanishes.** On a quarter of the unit circle the cyan horizontal is the one-dimensional persistence share $\cos\theta$ and the magenta vertical the transverse share $\sin\theta$ (schematic model). I is the field of light at $90^\circ$; II is the pulse folding $\theta$ from $90^\circ$ down to $0^+$; III is table expansion turning the state up to $\theta^* \approx 42.35^\circ$ ($\cos\theta^* = \theta^*$), which leaves the thick cyan shadow $\cos\theta^*$ on the horizontal axis; if the dashed, questioned IV pushes on back to $90^\circ$, the shadow shrinks to a point at the origin: $\cos 90^\circ = 0$ (compare the fourth row of [@rem-ch35-lifecycle-table-synthesis]).
:::

Hold your gaze squarely on that question mark in Row IV of [@rem-ch35-lifecycle-table-synthesis], and bring down the sharpest Pythagorean scalpel in this book!

"Arriving riding on light, and at last becoming light itself" rings poetically flawless. Yet if linear intuition tempts us to equate "becoming light itself" with pushing the inclination angle $\theta$ past the self-referential equilibrium core all the way back to **$\theta = 90^\circ$**, calculate what happens at that exact instant:

Under this chapter's chosen memory encoding, the ability pictured in the preceding two sections of a homoiconic table $T = T(T)$ to retain learned knowledge, keep distinct address fibers collision-free ($\operatorname{defectRelation} = \emptyset$, [@thm-ch35-target-recovery-table-factorization]), and let Row $0$'s lookup operator hit Row $r$'s basis vector rests on a **nonzero one-dimensional collinear inner-product skeleton $\cos\theta > 0$**—that is, a nonzero idempotent existence line $P^2 = P$ (for the relativistic proper-time parameterization, see Item 1 of [@rem-ch35-fertilization-zinc-spark-literature])!

The moment a mind or civilization actually pushes its inclination angle to $\theta = 90^\circ$, trigonometry delivers an unforgiving verdict:

$$
\cos 90^\circ \;=\; 0 \;!
$$

If memory is read only through bias on this axis, transverse coherence subsequently undergoes complete unread standard-basis pinching, and environment records are inaccessible, then at $\cos 90^\circ = 0$ this encoding's axial directional reading vanishes, address boundaries separating row from row vaporize on the spot, and even the lookup algorithm stored inside Row $0$ **evaporates along with the entire table $T$ back into memoryless white radiation**! That would not be arriving at supreme consummation with a lifetime's wisdom intact; it would be **incinerating the entire homoiconic table built across a lifetime**, plunging straight back into amnesia and triggering yet another blind $90^\circ \to 0^+$ cycle!

::: {.viz src="self-referential-table" preset="orthogonal_zero" height="500"}
**Turned into the complement, the reading vanishes.** The state $\psi$ turns from the constant vector, which lies in the table, towards $w$, which is orthogonal to every row of it: the cyan reading $T\psi$ shrinks with $\cos\theta$ while the magenta $\sin\theta$ grows; at $90^\circ$ the table reads nothing at all from $\psi$.
:::

**Could the entire labor of expanding the table and inscribing the lookup algorithm inside Row $0$ really culminate in burning the table to ashes at $\theta = 90^\circ$? And if "at last becoming light itself" cannot mean table-erasing collapse at $90^\circ$, what exact fixed point in orthogonal geometry preserves $100\%$ of the self-referential skeleton $T = T(T)$ while illuminating the whole field unimpeded like light?**

::: {.viz src="self-referential-table" height="620"}
The full lab of the self-reading table: change the size $N \in \{4, 8, 12\}$ and the rank, click any cell to read it or knock it, and switch between the rank, read, heal and 90° scenes.
:::

Carrying this life-or-death geometric cliffhanger, we step directly into [§35.2](ch36-s01-light-and-memory.md).
