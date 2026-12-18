# Inside the Lean 4 Axiom Sanctuary (Part I): From the Parallelogram Law to Finite Record Pinching {#inside-the-lean-4-axiom-sanctuary-part-i-from-the-parallelogram-law-to-finite-record-pinching}

> *"Build an academic theory of a universal machine for proposition proofs: define, state, prove."*

In conventional mathematical physics monographs, a "proof" relies on an unwritten pact between author and reader: a phrase such as *"it is easy to see"*, an implicit assumption that an index set is nonempty, or a quiet slide from coordinate-line invariance to a single global phase can hide subtle gaps. From [Chapter 1](ch01-measurement.md) onward, this book has operated under a stricter contract captured by our opening epigraph — **define, state, prove**: every formal theorem, lemma, proposition, and corollary carrying the green kernel-verified badge is anchored to a declaration in `trureturing` (pinned at commit [{commit}](trureturing:)) that has been type-checked by the Lean 4 kernel and frozen without a single unfinished placeholder.

::: {.figure src="sanctuary-lean-i-overview"}
**From the parallelogram law to finite-record pinching.** The chapter at a glance. Panel I: the ink arrows $x$ and $y$ span a parallelogram, and the squares of its two cyan diagonals $x + y$ and $x - y$ add up to the squares of its four sides ([@thm-audit-parallelogram-law]). Panel II: four coordinates form a chain; each cyan arc is a test vector that is non-zero on two neighbouring coordinates, and, for a unitary $A$ preserving the coordinate rays and all these test rays, the violet phase arrows in all four diagonal entries point the same way, $A = c \cdot 1$ ([@prop-audit-ray-phase-rigidity]). Panel III: pinching strips the magenta off-diagonal blocks from the $3 \times 3$ block matrix $\rho$ and keeps the cyan diagonal ones; pinching again leaves the matrix in place ([@cor-audit-pinching-idempotent]).
:::

In this chapter and [Inside the Lean 4 Axiom Sanctuary (Part II): From Rank-One Born Reduction to Unread Fixed Points and $\psi = \psi(\psi)$](ch28-reading-frozen-proofs-ii.md), we open the formal source modules of `trureturing` and audit their mathematical proof architecture step by step (a sample audit: the two chapters read 8 representative proofs in detail and list 76 declarations in their two audit tables — sampling the foundational spine of Parts I–VI, far fewer than all frozen declarations cited across the book):

1. In this chapter (Part I of our kernel audit), we dissect four foundational proofs underlying Parts I through III: **the real inner-product parallelogram norm law**, **the three-part Born probability skeleton on positive trace-one matrices**, **unitary global phase rigidity under support-connected ray tests**, and **idempotence of finite complete orthogonal record pinching**;
2. We trace the exact Mathlib lemmas and deduction chains (`parallelogram_law_with_norm`, `mul_mul_conjTranspose_same`, `Relation.ReflTransGen` closure induction, `Finset.sum_eq_single` orthogonal block elimination) used in the kernel proofs, and conclude with a **comprehensive audit table of frozen declarations across Parts I–III**.

## Define, State, Prove: Inside the Lean 4 Kernel Audit {#sec-lean-kernel-audit-architecture}

In the `trureturing` verification pipeline, every green theorem in this book passes three machine-enforced stages:

1. **Define**: Every mathematical object — such as a real inner-product space $(E, \langle\cdot,\cdot\rangle_{\mathbb{R}})$, a square complex matrix space $M_n(\mathbb{C})$, the positive-semidefinite cone $\rho \succeq 0$, or a complete orthogonal projective record measurement $\{P_k\}_{k \in \kappa}$ — is defined unambiguously in dependent type theory;
2. **State**: The theorem header specifies all algebraic structure instances and explicit hypotheses; the source module produces a module-level SHA-256 `statement_id`, recorded in `Golden/Frozen/state/<module>.lean.json`, which may be shared by several declarations in that module;
3. **Prove**: The proof term is checked by the Lean 4 kernel with zero unproved placeholders and only standard foundational axioms (`propext`, `Classical.choice`, `Quot.sound`, confirmed by kernel axiom-closure inspection at the end of each source file).

We begin by auditing two cornerstone declarations from Part I: the parallelogram norm identity and the finite-dimensional Born probability skeleton (Panel I of the chapter overview figure).

::: {.theorem #thm-audit-parallelogram-law title="Parallelogram Norm Identity in Real Inner-Product Spaces (Kernel Audit)" lean="D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law"}
Let $E$ be a normed additive commutative group equipped with a real inner product $\langle\cdot,\cdot\rangle_{\mathbb{R}}$. For any two vectors $x, y \in E$,

$$
\norm{x + y}^2 + \norm{x - y}^2 = 2\bigl(\norm{x}^2 + \norm{y}^2\bigr).
$$
:::

::: proof
In `D5/S3/QuantumContext/ParallelogramNormLaw.lean:22`, the frozen declaration is proved directly by a single exact application of `parallelogram_law_with_norm` specialized to $\mathbb{R}$ and the vectors $x, y \in E$.

In the pinned Mathlib's `Mathlib.Analysis.InnerProductSpace.Basic`, `parallelogram_law_with_norm` rewrites squares as self-products and calls `parallelogram_law_with_norm_mul`; the latter rewrites norm products as real parts of self-inner products and applies the inner-product identity `parallelogram_law`. For a manual derivation, one can instead expand $\norm{x + y}^2$ and $\norm{x - y}^2$ via `norm_add_sq_real` and `norm_sub_sq_real` into $\norm{x}^2 \pm 2\langle x, y\rangle_{\mathbb{R}} + \norm{y}^2$ and cancel the opposite inner-product cross terms $\pm 2\langle x, y\rangle_{\mathbb{R}}$. Line 26 of the source file performs a kernel axiom-closure check on `inner_product_norm_parallelogram_law` confirming that no unverified assumptions enter. The full proof is checked by the Lean kernel.
:::

Why must `parallelogram_law_with_norm` and `norm_add_sq_real` square 1D vectors into a 2D quadratic form before orthogonal cross terms disappear? Here lies the geometric synthesis formulated in the author's design notes:

> **Author's original words**: "Pythagoras — all things are number — the Pythagorean theorem."

**From non-additive 1D lengths to grade-0 area scalars and canceling grade-2 bivector orientations**: In a positive-definite Euclidean inner-product space, let two orthogonal vectors $\vv{a} \perp \vv{b}$ have scalar norms $a = \norm{\vv{a}}, b = \norm{\vv{b}}, c = \norm{\vv{a} + \vv{b}}$. When both vectors are non-zero, their 1D lengths cannot add linearly ($a + b \neq c$) because they point along perpendicular axes; if one vector is zero, that strict inequality degenerates to equality. In positive-definite Euclidean Clifford geometric algebra, squaring the resultant $\vv{c} = \vv{a} + \vv{b}$ yields

$$
\vv{c}^2 = (\vv{a} + \vv{b})(\vv{a} + \vv{b}) = \vv{a}^2 + \vv{b}^2 + (\vv{a}\vv{b} + \vv{b}\vv{a}) = a^2 + b^2 + 2(\vv{a}\cdot\vv{b}) + (\vv{a}\wedge\vv{b} + \vv{b}\wedge\vv{a}).
$$

Here $\vv{a}^2 = a^2$, $\vv{b}^2 = b^2$, and $\vv{c}^2 = c^2$ are **grade-0 scalars** carrying squared-length (area) measure, whereas $\vv{a}\wedge\vv{b}$ and $\vv{b}\wedge\vv{a}$ are **grade-2 oriented-area bivectors**. Since $\vv{a}\cdot\vv{b} = 0$ and the oppositely oriented bivectors anticommute ($\vv{b}\wedge\vv{a} = -\vv{a}\wedge\vv{b}$), the grade-2 oriented areas cancel identically ($\vv{a}\wedge\vv{b} + \vv{b}\wedge\vv{a} = 0$), leaving the grade-0 Pythagorean identity $c^2 = a^2 + b^2$! In the author's reading, this is the exact geometric meaning behind the vanishing cross term $2\langle x, y\rangle_{\mathbb{R}} = 0$ in `norm_add_sq_real` and the cancellation between $\norm{x+y}^2$ and $\norm{x-y}^2$ in [@thm-audit-parallelogram-law] (Mathlib's proofs have no wedge product; only the grade-0 inner-product cross term does any work). The classical number-theoretic consequences and conceptual progression triggered when this quadratic identity is evaluated on the unit integer lattice are recorded in the following literature note:

::: {.remark #rem-ch27-pell-transcendence-literature title="Hippasus's √2 Parity Contradiction, Pell Continued-Fraction Convergents, and the Four-Stage Progression of Number (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** The 2-adic valuation parity proof of the irrationality of $\sqrt{2}$, the canonical Pell continued-fraction best rational approximants, and the transcendence of $\pi$ and the cosine fixed point $\theta^*$ below (see also [@rem-lean-kernel-trust-boundary-literature], [Chapter 24](ch24-cosine-fixed-points-and-self-reference.md) [@rem-banach-dottie-hairy-ball-literature], and [Chapter 23 §23.1](ch29-s01-pythagoras-and-number-systems.md) [@rem-ch29-pell-convergents-literature]) belong to the classical number-theory literature together with this book's conceptual synthesis, and are not part of the frozen theorems audited line by line in this chapter. The unit remainder of the Pell convergents, however, is no longer only a literature result: writing $m_k = Q_k$ and $n_k = P_k$ (the companion Pell and Pell numbers of [@def-ch29-pell-silver-slope] in [Chapter 23 §23.1](ch29-s01-pythagoras-and-number-systems.md)), the identities $m_k^2 - 2n_k^2 = (-1)^k$ and $m_k + n_k\sqrt{2} = (1 + \sqrt{2})^k$ below follow by a manual derivation from the Lean-verified [@thm-ch29-silver-pell-remainder], and [@thm-ch29-silver-best-approximation] adds the best-approximation lower bound; what remains literature is the identification of these fractions with the continued-fraction convergents of $\sqrt{2}$ and the general theory of best approximation.

Setting $a = 1, b = 1$ on the unit integer lattice forces $c^2 = 1^2 + 1^2 = 2$, so $c = \sqrt{2}$. For any positive integers $m, n \in \mathbb{Z}_{>0}$ ($n \neq 0$), a putative rational solution $c = m/n \in \mathbb{Q}$ ($m^2 = 2n^2$) shatters against 2-adic valuation parity: $v_2(m^2) = 2v_2(m)$ is always **even**, whereas $v_2(2n^2) = 2v_2(n) + 1$ is always **odd** ($2v_2(m) \neq 2v_2(n) + 1$). While arbitrary rational sequences (such as decimal truncations $\lfloor 10^k\sqrt{2}\rfloor / 10^k$) can converge to $\sqrt{2}$, the **canonical best continued-fraction approximants** are the Pell convergents $m_k/n_k$ defined by $m_k + n_k\sqrt{2} = (1 + \sqrt{2})^k$ ($k \ge 1, n_k > 0$),

$$
\frac{m_k}{n_k} = \frac{1}{1},\; \frac{3}{2},\; \frac{7}{5},\; \frac{17}{12},\; \frac{41}{29},\; \frac{99}{70},\; \dots,
$$

which satisfy the alternating unit-gap Pell equation:

$$
m_k^2 - 2n_k^2 = (-1)^k = \pm 1 \qquad\Longleftrightarrow\qquad \left(\frac{m_k}{n_k}\right)^2 = 2 + \frac{(-1)^k}{n_k^2}.
$$

For every $k \ge 1$, an indestructible unit arithmetic crack $(-1)^k = \pm 1$ separates $m_k^2$ from $2n_k^2$. In this book's conceptual and philosophical synthesis, that unit crack propels the classical Chinese concept of *number* (*shù* / *shǔ*) from the discrete counting verb operator (*shǔ*, $\mathbb{N} \to \mathbb{Q}$) to the continuous geometric noun coordinate (*shù*), tracing a four-stage conceptual progression (note that this is a conceptual hierarchy rather than a chain of field inclusions $\pi \subset \theta^*$; the algebraic golden ratio $\varphi = \frac{1+\sqrt{5}}{2} \in \overline{\mathbb{Q}}$ satisfying $\varphi = 1 + 1/\varphi$ belongs to Stage 2, whereas Stage 4's $\theta^* \approx 0.739085$ denotes the transcendental self-referential cosine fixed point $\cos\theta^* = \theta^*$):

$$
\begin{aligned}
&\mathbb{Q}\text{ (rational grid)} \\
&\longrightarrow\; \overline{\mathbb{Q}}\text{ (algebraic numbers: $\sqrt{2}$ diagonal \& golden ratio $\varphi$)} \\
&\longrightarrow\; \pi\text{ (transcendental circle rotation)} \\
&\longrightarrow\; \theta^*\text{ (self-referential cosine fixed point $\cos\theta^* = \theta^*$)}.
\end{aligned}
$$
:::

Next we inspect `born_probability_skeleton` in `D5/S3/Quantum/FiniteDimensional.lean:78`. For any finite index type $n$ and matrices $\rho, P \in M_n(\mathbb{C})$, the trace pairing is defined as

$$
\operatorname{bornProbability}(\rho, P) = \Tr(\rho \cdot P) \in \mathbb{C}.
$$

When $\rho$ is positive semidefinite ($\rho \succeq 0$) and has unit trace ($\Tr(\rho) = 1$), the following frozen lemma establishes **normalization on the identity**, **additivity over matrix addition**, and **nonnegativity on self-adjoint idempotent projections** (in the standard complex partial order $0 \le z$, meaning $\operatorname{Re} z \ge 0$ and $\operatorname{Im} z = 0$).

::: {.lemma #lemma-audit-born-skeleton title="Born Probability Three-Part Skeleton on Positive Trace-One Matrices (Kernel Audit)" lean="D5/S3/Quantum/FiniteDimensional.born_probability_skeleton"}
Let $n$ be a finite index type with decidable equality, and let $\rho \in M_n(\mathbb{C})$ satisfy positive semidefiniteness $\rho \succeq 0$ and unit trace $\Tr(\rho) = 1$. Then all three properties hold:

1. **Identity normalization**: $\operatorname{bornProbability}(\rho, 1) = 1$;
2. **Additivity**: For all $P, Q \in M_n(\mathbb{C})$,
   $$
   \operatorname{bornProbability}(\rho, P + Q) = \operatorname{bornProbability}(\rho, P) + \operatorname{bornProbability}(\rho, Q);
   $$
3. **Nonnegativity on self-adjoint idempotent projections**: For every $P \in M_n(\mathbb{C})$, if $\operatorname{star}(P) = P$ and $P \cdot P = P$, then
   $$
   0 \le \operatorname{bornProbability}(\rho, P).
   $$
:::

::: proof
In `D5/S3/Quantum/FiniteDimensional.lean:78`:

- Conjunct 1 unfolds $\operatorname{bornProbability}$ and uses $\rho \cdot 1 = \rho$ together with the unit-trace hypothesis $\Tr(\rho) = 1$;
- Conjunct 2 uses left matrix distributivity `Matrix.mul_add` ($\rho(P+Q) = \rho P + \rho Q$) and trace linearity $\Tr(A + B) = \Tr(A) + \Tr(B)$ for arbitrary $P, Q \in M_n(\mathbb{C})$;
- Conjunct 3 uses a sandwich-compression identity to avoid spectral decomposition of the non-Hermitian product $\rho P$: given conjugate-transpose self-adjointness $P^* = P$ and idempotence $P^2 = P$, the proof applies `mul_mul_conjTranspose_same` to certify that the sandwiched matrix $P \rho P^*$ remains positive semidefinite ($P \rho P^* \succeq 0$). A four-step trace chain using `Matrix.trace_mul_cycle` and `Matrix.trace_mul_comm` then equates their traces:
  $$
  \Tr(P \rho P^*) = \Tr(P^* P \rho) = \Tr(P P \rho) = \Tr(P \rho) = \Tr(\rho P).
  $$
  Substituting this trace equality into $\operatorname{bornProbability}(\rho, P)$ and applying `PosSemidef.trace_nonneg` completes the proof.

The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch27-born-skeleton"}
**The Born skeleton is proved along three branches, and only the third takes a detour.** Dashed ovals are hypotheses; boxes are the steps the proof names, each with the lemma that does it. Branches ① and ② take one step each; branch ③ first turns $\rho \succeq 0$ into the sandwich $P\rho P^* \succeq 0$, then uses $P^* = P$ and $P^2 = P$ with the cyclic trace to bring its trace back to $\Tr(\rho P)$, and finally takes a nonnegative trace. All three meet in the green [@lemma-audit-born-skeleton].
:::

## Support-Chain Ray Phase Rigidity and Finite Record Pinching Idempotence {#sec-audit-ray-rigidity-and-pinching}

We now audit two structural theorems from Part I that showcase graph induction and block-diagonal projection algebra in Lean 4 (Panels II and III of the chapter overview figure).

The first structural theorem comes from `D5/S3/Quantum/Foundation/RayPhaseRigidity.lean:97`. If a unitary operator $A \in U(\iota, \mathbb{C})$ leaves every coordinate basis vector $\vv{e}_i = \operatorname{Pi.single}\,i\,1$ on its own complex ray (where the ray-preservation predicate $\operatorname{PreservesRay}(A, x)$ means $A *_{v} x \in \operatorname{Submodule.span}\,\mathbb{C}\,\{x\}$), then $A$ must be diagonal; how, then, do we force all diagonal entries $A_{ii}$ to equal a **single common unit-modulus global phase** $c \in \mathbb{C}$ ($\norm{c} = 1$, $A = c \bullet I$)?

Many informal accounts demand a single full-support test state with every coordinate nonzero, even though physical coupling graphs are typically sparse. `RayPhaseRigidity.lean` formulates a sharper graph-theoretic condition — **support connectivity** $\operatorname{RaySupportConnected}(\mathrm{tests})$: provided $A$ preserves all coordinate rays and every test ray in $\mathrm{tests}$, whenever the reflexive-transitive closure `Relation.ReflTransGen` of pairwise nonzero overlaps ($\exists x \in \mathrm{tests},\; x_i \neq 0 \land x_j \neq 0$) connects all indices in $\iota$, $A$ collapses rigidly to $c \bullet I$ even when no single test state has full support (and even when $\iota = \varnothing$).

::: {.proposition #prop-audit-ray-phase-rigidity title="Unitary Global Phase Rigidity Under Connected Ray Tests (Kernel Audit)" lean="D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests"}
Let $\iota$ be a finite index type with decidable equality, let $A \in U(\iota, \mathbb{C}) \subseteq M_\iota(\mathbb{C})$ be a unitary matrix, and let $\mathrm{tests} \subseteq (\iota \to \mathbb{C})$ be a set of test vectors. Suppose:

1. **Coordinate ray invariance**: For every $i \in \iota$, $\operatorname{PreservesRay}\bigl(A, \operatorname{Pi.single}\,i\,1\bigr)$;
2. **Test ray invariance**: For every $x \in \mathrm{tests}$, $\operatorname{PreservesRay}(A, x)$;
3. **Connected test supports**: $\operatorname{RaySupportConnected}(\mathrm{tests})$.

Then there exists a complex scalar $c \in \mathbb{C}$ such that

$$
\norm{c} = 1 \qquad\text{and}\qquad A = c \bullet (1 : M_\iota(\mathbb{C})).
$$
:::

::: proof
In `D5/S3/Quantum/Foundation/RayPhaseRigidity.lean:97`, the proof proceeds in two stages:

1. **Private lemma `coordinate_shape_of_connected_ray_tests`**:
   - First, off-diagonal vanishing proves $A_{ij} = 0$ for all $i \neq j$: coordinate ray invariance at $j \in \iota$ gives $A *_{v} \vv{e}_j = d\,\vv{e}_j$ for some $d \in \mathbb{C}$, whose $i$-th component ($i \neq j$) reduces to $A_{ij} = 0$.
   - Second, single-step overlap propagation proves that whenever some $x \in \mathrm{tests}$ satisfies $x_i \neq 0$ and $x_j \neq 0$, we have $A_{ii} = A_{jj}$: test ray invariance gives $A *_{v} x = d\,x$, and because $A$ is diagonal (collapsing off-diagonal terms via `Finset.sum_eq_single`), each component $k$ obeys $A_{kk} x_k = d x_k$. Canceling $x_k \neq 0$ via `mul_right_cancel₀` gives $A_{ii} = d = A_{jj}$.
   - Third, structural induction over the reflexive-transitive closure `Relation.ReflTransGen` (reflexive base by equality reflexivity, transitive extension step chaining the induction hypothesis with single-step overlap equality) establishes $A_{ii} = A_{jj}$ for all $i, j \in \iota$.
2. **Main theorem and empty-type guard**: Splitting on `isEmpty_or_nonempty` for the index type $\iota$:
   - If $\iota$ is empty, $c = 1$ satisfies `norm_one` and uniqueness on the subsingleton matrix space over an empty index type.
   - If $\iota$ is nonempty, choosing a reference index $i_0 \in \iota$ via `Classical.choice` and setting $c := A_{i_0, i_0}$ yields $A = c \bullet 1$. Substituting $A = c \bullet 1$ into the unitary group criterion `Matrix.mem_unitaryGroup_iff'` ($A^* A = 1$) at diagonal entry $(i_0, i_0)$ gives $\bar{c} c = 1$, and taking norms together with `norm_one` and nonnegativity of $\norm{c}$ proves $\norm{c} = 1$.

The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch27-ray-skeleton"}
**Phase rigidity: first force $A$ diagonal, then pass one phase along the support chain.** The large dashed frame holds the three steps of the private lemma `coordinate_shape_of_connected_ray_tests`, each fed by one dashed hypothesis on the left; below the frame the proof splits on whether $\iota$ is empty, and the non-empty branch uses "$A$ unitary" to get $\lvert c\rvert = 1$. Both branches meet in the green [@prop-audit-ray-phase-rigidity].
:::

Our fourth audited declaration in this chapter is `finite_record_pinching_idempotent` in `D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.lean:30`, lifting Lüders pinching idempotence from [Chapters 3](ch03-projectors-and-duality.md) and [4](ch04-decoherence.md) to functional composition over any finite outcome set $\kappa$.

In `D5/S3/Observer/Conditioning.lean`, a complete orthogonal record measurement $\operatorname{IsRecordMeasurement}(P)$ bundles four axioms — self-adjointness ($\forall k, P_k^* = P_k$), idempotence ($\forall k, P_k^2 = P_k$), pairwise orthogonality ($\forall k \neq l, P_k P_l = 0$), and completeness ($\sum_k P_k = 1$) — and defines the unread pinching map by

$$
\operatorname{unreadState}(P, \rho) = \sum_{k \in \kappa} P_k \rho P_k.
$$

::: {.corollary #cor-audit-pinching-idempotent title="Functional Idempotence of Finite Complete Record Pinching (Kernel Audit)" lean="D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent"}
Let $n$ be a finite index type with decidable equality, let $\kappa$ be a finite outcome type, and let $P : \kappa \to M_n(\mathbb{C})$ satisfy $\operatorname{IsRecordMeasurement}(P)$. Then as a self-map on $M_n(\mathbb{C})$,

$$
\operatorname{Function.comp}\bigl(\operatorname{unreadState}(P),\; \operatorname{unreadState}(P)\bigr) = \operatorname{unreadState}(P).
$$
:::

::: proof
In `FiniteRecordPinchingIdempotence.lean:30`, function extensionality reduces functional composition equality to the pointwise idempotence theorem `unreadState_idempotent` in `D5/S3/Observer/Conditioning.lean:98`. There, the private left-absorption lemma `left_project_unread` first expands

$$
P_k \cdot \operatorname{unreadState}(P, \rho) = P_k \cdot \Bigl(\sum_{l \in \kappa} P_l \rho P_l\Bigr) = \sum_{l \in \kappa} (P_k P_l)\rho P_l.
$$

By single-index sum elimination `Finset.sum_eq_single`, pairwise orthogonality $P_k P_l = 0$ annihilates $(P_k P_l)\rho P_l = 0$ whenever $l \neq k$, leaving only the $l = k$ term $(P_k P_k)\rho P_k$, which projection idempotence $P_k^2 = P_k$ simplifies to $P_k \rho P_k$. Multiplying on the right by $P_k$ inside `unreadState_idempotent` and applying $P_k^2 = P_k$ a second time yields

$$
\sum_{k \in \kappa} P_k \cdot \operatorname{unreadState}(P, \rho) \cdot P_k = \sum_{k \in \kappa} (P_k \rho P_k) P_k = \sum_{k \in \kappa} P_k \rho P_k = \operatorname{unreadState}(P, \rho).
$$

The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch27-pinching-skeleton"}
**The idempotence of pinching is proved in one straight chain.** The dashed hypotheses, orthogonality and idempotence, first let the left projection absorb the whole sum, $P_k \cdot U(\rho) = P_k \rho P_k$; multiplying by $P_k$ on the right absorbs once more and gives pointwise idempotence; function extensionality then carries it to every $\rho$, ending in the green [@cor-audit-pinching-idempotent]. In the figure, $U(\rho)$ stands for $\operatorname{unreadState}(P, \rho)$.
:::

## Line-by-Line Source Anatomy: From Mathlib Lemmas to Graph Induction and Block Elimination {#sec-line-by-line-proof-anatomy-i}

Across the four proofs above, four recurring Lean 4 proof engineering patterns stand out:

1. **Finite-index entrywise exhaustion**: In `FiniteDimensional.lean`, `QubitBloch.lean`, and `ActualPureQubitGeometry.lean`, concrete low-dimensional matrix identities (over $\{0, 1\}$ or $\{0, 1, 2\}$) reduce by matrix extensionality and `Fin.sum_univ_two` or `Fin.sum_univ_three` to scalar commutative-ring equations over $\mathbb{R}$ or $\mathbb{C}$ that cancel identically;
2. **Positive-semidefinite cone preservation under conjugate compression (`mul_mul_conjTranspose_same`)**: Rather than diagonalizing $\rho P$, both [@lemma-audit-born-skeleton] and [Part II](ch28-reading-frozen-proofs-ii.md) [@prop-audit-conditional-state] rewrite $\Tr(\rho P) = \Tr(P \rho P^*)$ using self-adjointness, idempotence, and `Matrix.trace_mul_cycle` so that `PosSemidef.trace_nonneg` applies directly;
3. **Single-index sum collapse (`Finset.sum_eq_single`)**: Orthogonality relations ($A_{kl} = 0$ or $P_k P_l = 0$ for $k \neq l$) prune finite sums $\sum_{l} F(k, l)$ down to the diagonal term $F(k, k)$ once off-diagonal vanishing and vacuous out-of-range cases are checked;
4. **Reflexive-transitive closure induction (`Relation.ReflTransGen`)**: Local two-coordinate overlap steps ($\exists x \in \mathrm{tests},\; x_i \neq 0 \land x_j \neq 0$) lift to global constancy $A_{jj} = A_{kk}$ across arbitrary connected support graphs by two-step structural induction over the reflexive base and single-edge transitive extension.

## Comprehensive Audit Table of Frozen Declarations Across Parts I–III {#sec-parts-i-to-iii-frozen-audit-table}

The table below audits representative frozen declarations cited across Parts I through III at commit [{commit}](trureturing:). As required by our verification contract, prose labels such as "parallelogram law", "probability skeleton", or "pinching idempotence" are descriptive titles only and carry no formal claim beyond the exact Lean signature.

| Chapter | Frozen GID | Source File & Line | `statement_id` Prefix | Exact Formal Scope & Contract |
| :---------: | ---------------------------- | ---------------------------- | :------------------: | ----------------------------------------------------- |
| Ch 1 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part I) | [`D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law) | [{source}](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law) | [{statement_id}](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law) | $\norm{x+y}^2+\norm{x-y}^2=2(\norm{x}^2+\norm{y}^2)$ in real inner-product spaces |
| Ch 1 / Ch 18 / Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/FiniteDimensional.qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star) | [{source}](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star) | [{statement_id}](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star) | `qubitX` and `qubitZ` anticommute, are self-adjoint, and square to $1$ |
| Ch 1 / Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character`](lean:D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character) | [{source}](lean:D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character) | [{statement_id}](lean:D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character) | $\operatorname{IsEmpty}(\mathrm{QubitMatrix} \to_{\mathrm{alg}[\mathbb{C}]} \mathbb{C})$ |
| Ch 1 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part I) | [`D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests`](lean:D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests) | [{source}](lean:D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests) | [{statement_id}](lean:D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests) | Invariance of coordinate rays and all test rays, with connected test supports, forces unitary $A = c\bullet 1$ ($\norm{c}=1$) |
| Ch 2 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part I) | [`D5/S3/Quantum/FiniteDimensional.born_probability_skeleton`](lean:D5/S3/Quantum/FiniteDimensional.born_probability_skeleton) | [{source}](lean:D5/S3/Quantum/FiniteDimensional.born_probability_skeleton) | [{statement_id}](lean:D5/S3/Quantum/FiniteDimensional.born_probability_skeleton) | Normalization, additivity, and projection nonnegativity of $\Tr(\rho P)$ |
| Ch 3 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part I) | [`D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent) | [{source}](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent) | [{statement_id}](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent) | $(\operatorname{unreadState} P)\circ(\operatorname{unreadState} P) = \operatorname{unreadState} P$ |
| Ch 3 | [`D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras) | [{source}](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras) | [{statement_id}](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras) | For $\rho \in M_d(\mathbb{C})$ ($d$ finite nonempty), an abstract vector $v$ in a complete real inner-product space $E$ (distinct from $\rho$), a closed real subspace $V \subseteq E$, and probabilities $p : L \times d \to \mathbb{R}$ ($L$ finite), under the calibrations $\operatorname{Re}\Tr(\rho^2) - d^{-1} = \norm{v}^2$ and $\norm{P_V v}^2 = \sum_{l,j}(p_{l,j} - d^{-1})^2$, proves $\operatorname{Re}\Tr(\rho^2) - d^{-1} = \sum_{l,j}(p_{l,j} - d^{-1})^2 + \operatorname{residualMass}(V, v)$ |
| Ch 3 | [`D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity) | [{source}](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity) | [{statement_id}](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity) | $N$ density matrices perfectly distinguished by an $N$-outcome POVM ($\Tr(E_j\rho_i)=\delta_{ij}$) force $N \le d$ |
| Ch 3 | [`D5/S3/QuantumBounds/CollisionEntropyUncertainty.collision_entropy_uncertainty`](lean:D5/S3/QuantumBounds/CollisionEntropyUncertainty.collision_entropy_uncertainty) | [{source}](lean:D5/S3/QuantumBounds/CollisionEntropyUncertainty.collision_entropy_uncertainty) | [{statement_id}](lean:D5/S3/QuantumBounds/CollisionEntropyUncertainty.collision_entropy_uncertainty) | For $d+1$ distributions on $d$ outcomes with collision sum $1+P$: $\sum_b H(p_b) \ge (d+1)\ln\frac{d+1}{1+P}$ |
| Ch 4 | [`D5/S3/Quantum/Decoherence/NonselectiveMarginalization.nonselective_recording_marginal`](lean:D5/S3/Quantum/Decoherence/NonselectiveMarginalization.nonselective_recording_marginal) | [{source}](lean:D5/S3/Quantum/Decoherence/NonselectiveMarginalization.nonselective_recording_marginal) | [{statement_id}](lean:D5/S3/Quantum/Decoherence/NonselectiveMarginalization.nonselective_recording_marginal) | Nonselective recording marginal equals the dephased diagonal mixture |
| Ch 4 | [`D5/S3/HilbertOperators/Stinespring.stinespring_dilation`](lean:D5/S3/HilbertOperators/Stinespring.stinespring_dilation) | [{source}](lean:D5/S3/HilbertOperators/Stinespring.stinespring_dilation) | [{statement_id}](lean:D5/S3/HilbertOperators/Stinespring.stinespring_dilation) | A completely positive map $\varphi : A \to_{\mathrm{CP}} \mathcal{B}(H)$ admits a Hilbert space $K$, a unital \*-homomorphism $\pi$, and a bounded operator $V$ with $\varphi(a)x = V^{\dagger}\pi(a)Vx$ |
| Ch 4 | [`D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance`](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance) | [{source}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance) | [{statement_id}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance) | Definition: $\operatorname{traceDistance}(\rho,\sigma)=\tfrac12\operatorname{traceNorm}(\rho-\sigma)$ |
| Ch 4 | [`D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_nonneg`](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_nonneg) | [{source}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_nonneg) | [{statement_id}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_nonneg) | $0 \le \operatorname{traceDistance}(\rho,\sigma)$ |
| Ch 4 | [`D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_symm`](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_symm) | [{source}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_symm) | [{statement_id}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_symm) | $\operatorname{traceDistance}(\rho,\sigma)=\operatorname{traceDistance}(\sigma,\rho)$ |
| Ch 4 | [`D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_triangle`](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_triangle) | [{source}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_triangle) | [{statement_id}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_triangle) | Triangle inequality for the trace distance |
| Ch 4 | [`D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_le_one`](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_le_one) | [{source}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_le_one) | [{statement_id}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_le_one) | $\operatorname{traceDistance}(\rho,\sigma)\le 1$ |
| Ch 4 | [`D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_contract`](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_contract) | [{source}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_contract) | [{statement_id}](lean:D5/S3/Quantum/Foundation/FiniteTraceDistance.traceDistance_contract) | Trace distance does not increase under any finite-dimensional trace-preserving completely positive quantum channel on $M_\iota(\mathbb{C})$ |
| Ch 5 | [`D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) | [{source}](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) | [{statement_id}](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) | Squaring map of the circle: unique path lifts, no continuous global section, and the lift of the full-turn loop runs from $1$ to $-1$ |
| Ch 5 | [`D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) | [{source}](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) | [{statement_id}](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) | No continuous $s : S^1 \to S^1$ with $s(z)^2 = z$ |
| Ch 6 | [`D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity) | [{source}](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity) | [{statement_id}](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity) | Two-vector Lagrange–Gram area-squared identity |
| Ch 6 | [`D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity`](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity) | [{source}](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity) | [{statement_id}](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity) | Pure-state record distinguishability + squared coherence norm identity |
| Ch 6 | [`D5/S3/QuantumBounds/Designs/MixedStateRobertson.mixed_state_robertson_uncertainty`](lean:D5/S3/QuantumBounds/Designs/MixedStateRobertson.mixed_state_robertson_uncertainty) | [{source}](lean:D5/S3/QuantumBounds/Designs/MixedStateRobertson.mixed_state_robertson_uncertainty) | [{statement_id}](lean:D5/S3/QuantumBounds/Designs/MixedStateRobertson.mixed_state_robertson_uncertainty) | Density state $\rho$, Hermitian $A,B$, Hilbert–Schmidt (Frobenius) norms on the two centered matrix factors: $\norm{(A-\langle A\rangle)\sqrt\rho}\,\norm{(B-\langle B\rangle)\sqrt\rho} \ge \tfrac12\lvert\Tr(\rho(AB-BA))\rvert$ |
| Ch 4 / Ch 6 | [`D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) | [{source}](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) | [{statement_id}](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) | Hilbert–Schmidt Pythagorean decomposition under pinching (only for $2\times 2$ qubit matrices, standard-basis pinching) |
| Ch 8 | [`D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) | [{source}](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) | [{statement_id}](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) | Exact identity between entropy production and coherence deletion |
| Ch 7 | [`D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation`](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation) | [{source}](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation) | [{statement_id}](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation) | Monitored return protocol: $s_0 = 1$, $p_{n+1} = s_n - s_{n+1}$, $\sum_{n<N} p_{n+1} + s_N = 1$ |
| Ch 8 | [`D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances`](lean:D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances) | [{source}](lean:D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances) | [{statement_id}](lean:D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances) | Real-number level: reservoir and unitary balances give $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$ |
| Ch 8 | [`D5/S3/DivergenceSupport/LandauerSaturation.landauer_saturation_iff`](lean:D5/S3/DivergenceSupport/LandauerSaturation.landauer_saturation_iff) | [{source}](lean:D5/S3/DivergenceSupport/LandauerSaturation.landauer_saturation_iff) | [{statement_id}](lean:D5/S3/DivergenceSupport/LandauerSaturation.landauer_saturation_iff) | Under the balance and $I, D \ge 0$: $-\Delta S = \beta Q \iff I = 0 \land D = 0$ |
| Ch 9 / Ch 16 | [`D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word) | [{source}](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word) | [{statement_id}](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word) | Finite-word generation of $\mathrm{SO}(3)$ from two noncollinear axis circles |
| Ch 9 | [`D5/S3/Geometry/Orthogonality/RationalSixAxisCover.rational_six_axis_open_cover`](lean:D5/S3/Geometry/Orthogonality/RationalSixAxisCover.rational_six_axis_open_cover) | [{source}](lean:D5/S3/Geometry/Orthogonality/RationalSixAxisCover.rational_six_axis_open_cover) | [{statement_id}](lean:D5/S3/Geometry/Orthogonality/RationalSixAxisCover.rational_six_axis_open_cover) | Explicit rational six-axis orthogonality-free open cover of $S^2$ |
| Ch 10 | [`D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq`](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq) | [{source}](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq) | [{statement_id}](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq) | $B^*B = A^*A \Rightarrow \exists U \in U(m),\; B = UA$ |
| Ch 7 / Ch 11 | [`D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary) | [{source}](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary) | [{statement_id}](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary) | Unitarity of $\exp(-itH)$ and stationarity $U\rho U^* = \rho$ of energy eigenstates |
| Ch 12 | [`D5/S3/Geometry/Riemannian/GradientDissipation.S2_dissipation`](lean:D5/S3/Geometry/Riemannian/GradientDissipation.S2_dissipation) | [{source}](lean:D5/S3/Geometry/Riemannian/GradientDissipation.S2_dissipation) | [{statement_id}](lean:D5/S3/Geometry/Riemannian/GradientDissipation.S2_dissipation) | Speed integrability and exact potential dissipation along negative Riesz gradient flow |

Let us trace a concrete hypothesis-mutation check on [@prop-audit-ray-phase-rigidity].

::: {.example #ex-lean-audit-part1-3 title="Hypothesis Mutation Audit: Where Disconnected Test Supports Break Phase Rigidity"}
Consider $\iota = \operatorname{Fin} 2 = \{0, 1\}$ in [@prop-audit-ray-phase-rigidity]:

1. **When support connectivity $\operatorname{RaySupportConnected}(\mathrm{tests})$ holds**: Take $\mathrm{tests} = \{x\}$ with $x = (1, 1)$, so $x_0 = 1 \neq 0$ and $x_1 = 1 \neq 0$. For any $A \in U(2, \mathbb{C})$ preserving the coordinate rays $\vv{e}_0 = (1, 0)$ and $\vv{e}_1 = (0, 1)$ and the test ray $x = (1, 1)$, off-diagonal vanishing forces $A = \operatorname{diag}(c_0, c_1)$, and single-step overlap propagation between indices $0$ and $1$ cancels $x_0, x_1 \neq 0$ from $A *_{v} (1, 1) = d(1, 1)$ via `mul_right_cancel₀` to lock $c_0 = d = c_1$, yielding $A = c_0 I_2$ ($|c_0| = 1$).
2. **When support connectivity $\operatorname{RaySupportConnected}(\mathrm{tests})$ is dropped or broken**: Take $\mathrm{tests} = \{\vv{e}_0, \vv{e}_1\}$, so no vector in $\mathrm{tests}$ is simultaneously nonzero at both $0$ and $1$, breaking `Relation.ReflTransGen` between $0$ and $1$. Then the unitary phase gate $A = \operatorname{diag}(1, i) \in U(2, \mathbb{C})$ preserves both coordinate rays and all test rays, yet $A$ is not a scalar multiple of $I_2$! The support-connectivity hypothesis together with transitive-closure induction is the exact step that blocks disconnected phase sectors.
:::

::: {.figure src="ch27-ray-counterexample"}
**Cut the support graph and the two phases go their own ways.** In both panels the two circles are the two coordinates of $\iota = \operatorname{Fin} 2$, and the violet arrow in each circle is the phase of the diagonal entry $A_{00}$ or $A_{11}$. On the left the only test vector is $x = (1, 1)$, and a cyan arc joins the two cells; the unitary $A$ preserves both coordinate rays and this test ray, so both arrows point the same way: $A = c_0 I_2$ ([@prop-audit-ray-phase-rigidity]). On the right the test vectors $\vv{e}_0$ and $\vv{e}_1$ each cover one cell only, and the dashed arc between the cells is struck out; $\operatorname{diag}(1, i)$ keeps both coordinate rays, yet its two arrows are $90^\circ$ apart, so it is not $c I_2$. The right panel is a counterexample once the connectivity hypothesis is dropped, not a conclusion of the theorem.
:::

::: {.remark #rem-lean-kernel-trust-boundary-literature title="Dependent Type Theory, the de Bruijn Criterion, and the Modeling Boundary (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Two foundational principles govern the formal verification architecture audited in this chapter:

1. **The Calculus of Inductive Constructions and the de Bruijn criterion** (L. de Moura & S. Ullrich, *The Lean 4 Theorem Prover and Programming Language*, CADE-28, LNAI **12699**, 625–635, 2021, DOI [10.1007/978-3-030-79876-5_37](https://doi.org/10.1007/978-3-030-79876-5_37); M. Carneiro, *The Type Theory of Lean*, MS thesis, Carnegie Mellon University, 2019): Lean 4 satisfies the de Bruijn criterion: external equational simplifiers, commutative-ring normalizers, and linear or nonlinear arithmetic decision procedures must construct explicit proof terms that are independently verified by a small, trusted type-checking kernel.
2. **Formal deduction versus physical modeling assumptions**: The Lean 4 kernel certifies that each conclusion follows with mathematical certainty from its stated definitions and hypotheses; whether a physical laboratory apparatus satisfies the idealizations of a given hypothesis belongs to empirical physics and prose commentary rather than the formal theorem itself.
3. **Classical number-theoretic results versus the book's philosophical synthesis**:
   - **Classical theorems**: The Pythagorean theorem and incommensurability of $\sqrt{2}$ appear in Euclid, *Elements*, Book I Prop. 47 & Book X; the 2-adic parity contradiction $2v_2(m) \neq 2v_2(n) + 1$ for $m^2 = 2n^2$ ($m, n \in \mathbb{Z}_{>0}$) and the best continued-fraction Pell convergents $m_k^2 - 2n_k^2 = (-1)^k$ are treated in G. H. Hardy & E. M. Wright, *An Introduction to the Theory of Numbers*, 6th ed., Oxford University Press, 2008, Ch. 4 & Ch. 10; transcendence of $\pi$ and of the cosine fixed point $\theta^* \approx 0.739085$ ($\cos\theta^* = \theta^*$) follows from the Lindemann–Weierstrass theorem (F. Lindemann, *Math. Ann.* **20**, 213–225, 1882; see also T. Y. Chow, *Amer. Math. Monthly* **106**(5), 440–448, 1999).
   - **Conceptual synthesis**: The reading of the classical Chinese term for number (*shù* / *shǔ*) from the counting verb operator (*shǔ*) to the continuous geometric noun coordinate (*shù*) and the four-stage conceptual progression $\mathbb{Q} \to \overline{\mathbb{Q}} \to \pi \to \theta^*$ represent the author's philosophical synthesis around [@thm-audit-parallelogram-law] rather than a chain of field inclusions or part of the four frozen Lean declarations of this chapter.
:::

Having audited the formal spine of Parts I–III, let us now enter [Inside the Lean 4 Axiom Sanctuary (Part II): From Rank-One Born Reduction to Unread Fixed Points and $\psi = \psi(\psi)$](ch28-reading-frozen-proofs-ii.md) to audit the rank-one Born reduction, the three-part Born pairing bridge, Lüders conditional state validity, and the fixed-point equivalence that closes the book's self-referential loop $\psi = \psi(\psi)$.
