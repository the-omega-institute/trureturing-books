# Inside the Lean 4 Axiom Sanctuary (Part II): From Rank-One Born Reduction to Unread Fixed Points and $\psi = \psi(\psi)$ {#inside-the-lean-4-axiom-sanctuary-part-ii-from-rank-one-born-reduction-to-unread-fixed-points-and-ψψψ}

> *"This is the $\psi = \psi(\psi)$ that we studied at the beginning."*

Looking back across the preceding sanctuary audit and the book's geometric ascent — from pairwise measurement and inner-product overlap in [Chapter 1](ch01-measurement.md) to contracting self-reference in [Chapter 24](ch24-cosine-fixed-points-and-self-reference.md) — our opening epigraph brings the journey full circle: **"This is the $\psi = \psi(\psi)$ that we studied at the beginning."**

In the operator geometry of quantum measurement, a projective record measurement $P = \{P_k\}_{k \in \kappa}$ acts on a state $\rho$ in two complementary ways: conditioned on a specific outcome $k$ with nonzero weight, it updates the state to $\operatorname{conditionalState}(P, \rho, k) = (\operatorname{recordWeight}(P, \rho, k))^{-1} P_k \rho P_k$; when the outcome record is left unread, it applies the pinching channel $\operatorname{unreadState}(P, \rho) = \sum_{k \in \kappa} P_k \rho P_k$. When is a state $\rho$ a **self-consistent fixed point** $\operatorname{unreadState}(P, \rho) = \rho$ of measurement? In `trureturing`, this question is answered not by metaphor, but by a machine-checked necessary and sufficient theorem: if and only if every off-diagonal interference block $P_k \rho P_l$ ($k \neq l$) vanishes!

In this concluding chapter of *[Forge and Sanctuary](sanctuary.md)*, we audit four frozen declarations from `D5/S3/Observer/` line by line — **the rank-one pure-state Born modulus-squared reduction**, **the three-conjunct Born pairing and ensemble bridge**, **validity of Lüders conditional states**, and **the unread fixed-point equivalence** — and conclude with a **comprehensive audit table of frozen declarations across Parts IV–VI**.

::: {.figure src="sanctuary-lean-ii-overview"}
**From Born weights to unread-state fixed points.** The chapter at a glance. Left panel: the amber arrow $\psi$ casts a cyan shadow $\lvert\langle\phi\mid\psi\rangle\rvert = 3/5$ on the cyan line $\phi$, and the cyan square on that shadow is the record weight $9/25$ ([@thm-audit-rank-one-born]). Middle panel, upper half: a bar of length $1$ split by the weights $w_0 = 9/25$ and $w_1 = 16/25$, which together make the unread state ([@lemma-audit-born-pairing-weight]); lower half: each piece divided by its own weight fills a whole bar, so each conditional state has trace $1$ again ([@prop-audit-conditional-state]). Right panel: $\rho$ with magenta cross blocks is changed by the pinching, while $\rho'$ with its cross blocks struck out is a fixed point ([@cor-audit-unread-fixed-iff]). The numbers come from the worked example at the end of the chapter.
:::

## Source Anatomy of the Rank-One Born Reduction and Three-Conjunct Pairing Bridge {#sec-audit-rank-one-born-and-pairing}

In [Chapter 1](ch01-measurement.md) and [Chapter 2](ch02-born-rule.md), we saw that when both the state $\rho = \lvert\psi\rangle\langle\psi\rvert$ and the projector $P_k = \lvert\phi\rangle\langle\phi\rvert$ have rank one, the trace pairing $\Tr(\rho P_k)$ collapses to the squared modulus of the inner product $\lvert\langle\phi \mid \psi\rangle\rvert^2$. Let us open `D5/S3/Observer/BornReduction.lean:27` and inspect the exact Lean 4 proof (Panel I of the chapter overview figure).

For a finite index type $n$ and vectors $\phi, \psi : n \to \mathbb{C}$, the rank-one outer product `Matrix.vecMulVec` has $(i, j)$ entry $\operatorname{vecMulVec}(\psi, \operatorname{star}\psi)_{ij} = \psi_i \overline{\psi_j}$, the Hermitian inner product is the dot product $\operatorname{star}\phi \bullet_{v} \psi = \sum_{i \in n} \overline{\phi_i}\psi_i$, and the outcome weight is

$$
\operatorname{recordWeight}(P, \rho, k) = \operatorname{bornProbability}(\rho, P_k) = \Tr(\rho \cdot P_k) \in \mathbb{C}.
$$

::: {.theorem #thm-audit-rank-one-born title="Rank-One Pure-State Born Modulus-Squared Reduction (Kernel Audit)" lean="D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction"}
Let $n$ be a finite index type, let $\kappa$ be an outcome index type, let $P : \kappa \to M_n(\mathbb{C})$ be an operator family, let $\rho \in M_n(\mathbb{C})$ be a square complex matrix, let $k \in \kappa$ be an outcome, and let $\phi, \psi : n \to \mathbb{C}$ be complex vectors. Suppose

$$
P_k = \operatorname{Matrix.vecMulVec}\bigl(\phi,\, \operatorname{star}\phi\bigr), \qquad \rho = \operatorname{Matrix.vecMulVec}\bigl(\psi,\, \operatorname{star}\psi\bigr).
$$

Then the record weight of outcome $k$ reduces to the squared norm of the inner product (coerced to $\mathbb{C}$):

$$
\operatorname{recordWeight}(P, \rho, k) = \bigl(\norm{\operatorname{star}\phi \bullet_{v} \psi}^2 : \mathbb{R}\bigr).
$$
:::

::: proof
In `D5/S3/Observer/BornReduction.lean:27`, the frozen kernel proof simplifies the left-hand side through a single ten-lemma equational chain and closes with the conjugate-product norm-squared identity; tracing those ten rewrites and final folding step by step:

1. Unfolding `recordWeight` and `bornProbability` rewrites the left-hand side as $\Tr(\rho \cdot P_k)$;
2. Substituting the rank-one pure-state and rank-one projection hypotheses replaces $\rho$ and $P_k$ with $\operatorname{vecMulVec}(\psi, \operatorname{star}\psi)$ and $\operatorname{vecMulVec}(\phi, \operatorname{star}\phi)$;
3. `Matrix.vecMulVec_mul_vecMulVec` contracts the product of outer products into $(\operatorname{star}\psi \bullet_{v} \phi) \bullet \operatorname{vecMulVec}(\psi, \operatorname{star}\phi)$;
4. `Matrix.trace_vecMulVec` and `dotProduct_smul` evaluate the trace of the outer product as $(\operatorname{star}\psi \bullet_{v} \phi) \bullet (\operatorname{star}\phi \bullet_{v} \psi)$;
5. `dotProduct_comm`, `Matrix.star_dotProduct`, and `smul_eq_mul` rewrite the first factor as the complex conjugate $\operatorname{star}(\operatorname{star}\phi \bullet_{v} \psi)$, producing $\overline{z} \cdot z$ for $z = \operatorname{star}\phi \bullet_{v} \psi$;
6. Finally, applying `Complex.normSq_eq_conj_mul_self` in reverse together with `Complex.normSq_eq_norm_sq` folds $\overline{z} z$ into $\bigl(\norm{\operatorname{star}\phi \bullet_{v} \psi}^2 : \mathbb{R}\bigr)$ embedded into $\mathbb{C}$.

The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch28-rank-one-chain"}
**The rank-one reduction is a chain of six rewrites.** Read from the top; beside each arrow is the lemma the proof uses for that step. The trace is first split into the two outer products $\lvert\psi\rangle\langle\psi\rvert$ and $\lvert\phi\rangle\langle\phi\rvert$; multiplying them contracts out one inner product, taking the trace contracts out another, the two are complex conjugates of each other, and their product is the cyan $\lvert z\rvert^2$ with $z = \langle\phi\mid\psi\rangle$. The chain ends in the green [@thm-audit-rank-one-born].
:::

Next, `D5/S3/Observer/Conditioning/RankOneBornPairingWeight.lean:36` links this single-branch modulus-squared identity to the trace pairing and the full weighted ensemble decomposition of $\operatorname{unreadState}(P, \rho)$ (upper-middle panel of the chapter overview figure).

::: {.lemma #lemma-audit-born-pairing-weight title="Three-Conjunct Bridge for Rank-One Born Pairing and Unread Ensemble Decomposition (Kernel Audit)" lean="D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight"}
Let $n$ be a finite index type with decidable equality, let $\kappa$ be a finite outcome type, let $P : \kappa \to M_n(\mathbb{C})$ satisfy $\operatorname{IsRecordMeasurement}(P)$, and let $\rho \in M_n(\mathbb{C})$ satisfy positive semidefiniteness $\rho \succeq 0$ and unit trace $\Tr(\rho) = 1$. Given $k \in \kappa$ and vectors $\phi, \psi : n \to \mathbb{C}$ satisfying

$$
P_k = \operatorname{Matrix.vecMulVec}\bigl(\phi,\, \operatorname{star}\phi\bigr), \qquad \rho = \operatorname{Matrix.vecMulVec}\bigl(\psi,\, \operatorname{star}\psi\bigr),
$$

all three identities hold simultaneously:

1. **Modulus-squared reduction**: $\operatorname{recordWeight}(P, \rho, k) = \bigl(\norm{\operatorname{star}\phi \bullet_{v} \psi}^2 : \mathbb{R}\bigr)$;
2. **Trace pairing identity**: $\operatorname{recordWeight}(P, \rho, k) = \Tr(\rho \cdot P_k)$;
3. **Weighted conditional-state ensemble decomposition**:
   $$
   \operatorname{unreadState}(P, \rho) = \sum_{j \in \kappa} \operatorname{recordWeight}(P, \rho, j) \bullet \operatorname{conditionalState}(P, \rho, j).
   $$
:::

::: proof
In `RankOneBornPairingWeight.lean:36`, the proof splits the conjunction into three subgoals:

- Conjunct 1 applies `rank_one_pure_state_modulus_square_reduction`;
- Conjunct 2 holds directly by definitional reflexivity;
- Conjunct 3 invokes `unread_eq_weighted_ensemble` from `Conditioning.lean:189`. For each outcome $j \in \kappa$, the proof branches on whether the weight $w_j = \operatorname{recordWeight}(P, \rho, j)$ vanishes:
  - When $w_j \neq 0$, `smul_smul` and right-inverse cancellation `mul_inv_cancel₀` simplify $w_j \bullet (w_j^{-1} \bullet (P_j \rho P_j)) = P_j \rho P_j$;
  - When $w_j = 0$, the left-hand side is $0 \bullet \operatorname{conditionalState}(P, \rho, j) = 0$, while on the right-hand side `compressed_eq_zero_of_recordWeight_eq_zero` proves $P_j \rho P_j = 0$ by combining positive semidefiniteness $P_j \rho P_j \succeq 0$ with $\Tr(P_j \rho P_j) = w_j = 0$ and applying Mathlib's `PosSemidef.trace_eq_zero_iff` (**a positive-semidefinite matrix with zero trace is identically the zero matrix**).

Lines 57–91 of `RankOneBornPairingWeight.lean` also include three anonymous verification probes (at lines 57, 72, and 88): Probe 1 (line 57) extracts the second conjunct (the trace-pairing identity $\operatorname{recordWeight}(P, \rho, k) = \Tr(\rho P_k)$), Probe 2 (line 72) extracts the third conjunct (the weighted-ensemble reconstruction $\operatorname{unreadState}(P, \rho) = \sum_j \operatorname{recordWeight}(P, \rho, j)\bullet\operatorname{conditionalState}(P, \rho, j)$), and Probe 3 (line 88) proves that the zero matrix in $M_n(\mathbb{C})$ has trace $\Tr(0) \neq 1$, verifying that $\rho = 0$ is excluded by the trace-one state hypothesis $\Tr(\rho) = 1$. The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch28-bridge-skeleton"}
**The three-conjunct bridge: one conjunct borrows the previous theorem, one holds by definition, one splits each term into two cases.** The green "① rank one" is [@thm-audit-rank-one-born]; ② holds directly by definitional reflexivity; ③ is `unread_eq_weighted_ensemble`, which branches for each $j$ on whether $w_j$ vanishes — if not, the scalar factors cancel; if so, the dashed hypothesis $\rho \succeq 0$ forces $P_j \rho P_j = 0$. All three meet in the green [@lemma-audit-born-pairing-weight]; in the figure $\rho_j$ stands for $\operatorname{conditionalState}(P, \rho, j)$.
:::

## Lüders Conditional State Validity and the Unread Fixed-Point Equivalence {#sec-audit-conditional-state-and-fixed-point}

We now turn to lines 108 and 143 of `D5/S3/Observer/Conditioning.lean` to audit the two central theorems of observer conditioning (lower-middle and right panels of the chapter overview figure).

At `Conditioning.lean:137`, given an outcome $k \in \kappa$, the **Lüders conditional state** is defined as

$$
\operatorname{conditionalState}(P, \rho, k) = \bigl(\operatorname{recordWeight}(P, \rho, k)\bigr)^{-1} \bullet (P_k \rho P_k).
$$

Because multiplicative inversion on $\mathbb{C}$ in Mathlib is total with default value $0^{-1} = 0$, the definition of `conditionalState` requires no nonzero proof argument; however, proving that the resulting matrix is a valid physical state (positive semidefinite with unit trace) requires the explicit nonzero-weight hypothesis $\operatorname{recordWeight}(P, \rho, k) \neq 0$.

::: {.proposition #prop-audit-conditional-state title="Positive Semidefiniteness and Unit Trace of Lüders Conditional States (Kernel Audit)" lean="D5/S3/Observer/Conditioning.conditionalState_isState"}
Let $n$ be a finite index type with decidable equality, let $\kappa$ be a finite outcome type, let $P : \kappa \to M_n(\mathbb{C})$ satisfy $\operatorname{IsRecordMeasurement}(P)$, and let $\rho \in M_n(\mathbb{C})$ satisfy $\rho \succeq 0$ and $\Tr(\rho) = 1$. For any outcome $k \in \kappa$ with nonzero weight $\operatorname{recordWeight}(P, \rho, k) \neq 0$,

$$
\bigl(\operatorname{conditionalState}(P, \rho, k)\bigr).\operatorname{PosSemidef} \qquad\land\qquad \Tr\bigl(\operatorname{conditionalState}(P, \rho, k)\bigr) = 1.
$$
:::

::: proof
In `D5/S3/Observer/Conditioning.lean:143` (explicitly omitting decidable equality on $\kappa$ since no comparison between distinct outcomes is needed), the proof proceeds in four steps:

1. **Positive semidefiniteness of the compressed numerator $P_k \rho P_k$**: Self-adjointness $P_k^* = P_k$ together with `mul_mul_conjTranspose_same` directly establishes $P_k \rho P_k \succeq 0$;
2. **Trace of the compressed numerator**: Using `Matrix.trace_mul_cycle`, projection idempotence $P_k^2 = P_k$, and `Matrix.trace_mul_comm`, a four-step trace identity proves
   $$
   \Tr(P_k \rho P_k) = \Tr(P_k P_k \rho) = \Tr(P_k \rho) = \Tr(\rho P_k) = \operatorname{recordWeight}(P, \rho, k);
   $$
3. **Nonnegativity of the weight and its inverse**: Applying the third conjunct of `born_probability_skeleton` to $P_k$ (using $P_k^* = P_k$ and $P_k^2 = P_k$) yields $0 \le \operatorname{recordWeight}(P, \rho, k)$, so `inv_nonneg` gives $0 \le (\operatorname{recordWeight}(P, \rho, k))^{-1}$;
4. **Concluding both conjuncts**:
   - Positive semidefiniteness follows from closure of the positive-semidefinite cone under nonnegative scalar multiplication `PosSemidef.smul`;
   - Unit trace follows from `Matrix.trace_smul`, the compressed-trace equality from Step 2, and left inverse cancellation `inv_mul_cancel₀`: $w_k^{-1} \cdot w_k = 1$.

The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch28-conditional-skeleton"}
**Four steps make a conditional state a state, and the third borrows the Born skeleton of [Part I](ch27-reading-frozen-proofs-i.md).** The right-hand column lists the four steps from top to bottom, each with its lemma; each dashed hypothesis on the left feeds one step, and the green [@lemma-audit-born-skeleton] feeds step ③ with the nonnegativity of the weight. The chain ends in the green [@prop-audit-conditional-state]; in the figure $\rho_k$ stands for $\operatorname{conditionalState}(P, \rho, k)$ and $w_k$ for $\operatorname{recordWeight}(P, \rho, k)$.
:::

Finally, we audit `unreadState_fixed_iff` at `D5/S3/Observer/Conditioning.lean:108`, which gives the exact algebraic criterion for a state $\rho$ to be a fixed point of unread measurement $\operatorname{unreadState}(P, \rho) = \rho$.

::: {.figure src="ch28-fixed-skeleton"}
**The fixed-point criterion, both directions in three steps each.** The left column, "⇒", starts from $U(\rho) = \rho$: replace $\rho$ by $U(\rho)$, let the left projection absorb it, and orthogonality sends the block to zero. The right column, "⇐", starts from vanishing cross blocks: completeness expands $P_k\rho$ into a sum, the sum keeps only its diagonal term, and summing over $k$ returns $\rho$. Both columns meet in the green [@cor-audit-unread-fixed-iff]; in the figure $U(\rho)$ stands for $\operatorname{unreadState}(P, \rho)$.
:::

::: {.corollary #cor-audit-unread-fixed-iff title="Necessary and Sufficient Off-Diagonal Block Criterion for Unread Measurement Fixed Points (Kernel Audit)" lean="D5/S3/Observer/Conditioning.unreadState_fixed_iff"}
Let $n$ be a finite index type with decidable equality, let $\kappa$ be a finite outcome type, let $P : \kappa \to M_n(\mathbb{C})$ satisfy $\operatorname{IsRecordMeasurement}(P)$, and let $\rho \in M_n(\mathbb{C})$ be any square complex matrix. Then $\rho$ is a fixed point of the unread measurement map if and only if all off-diagonal projection blocks vanish:

$$
\operatorname{unreadState}(P, \rho) = \rho \;\Longleftrightarrow\; \forall k, l \in \kappa,\; k \neq l \longrightarrow P_k \rho P_l = 0.
$$
:::

::: proof
In `D5/S3/Observer/Conditioning.lean:108`:

1. **Forward implication ($\Rightarrow$)**: Assume $\operatorname{unreadState}(P, \rho) = \rho$ and take distinct outcomes $k, l \in \kappa$ ($k \neq l$). Replacing the central $\rho$ in $P_k \rho P_l$ by $\operatorname{unreadState}(P, \rho)$ and applying left-projection absorption `left_project_unread` ($P_k \cdot \operatorname{unreadState}(P, \rho) = P_k \rho P_k$) transforms the expression into
   $$
   (P_k \rho P_k) P_l = P_k \rho (P_k P_l).
   $$
   Pairwise orthogonality $P_k P_l = 0$ immediately yields $P_k \rho \cdot 0 = 0$.
2. **Converse implication ($\Leftarrow$)**: Assume $P_k \rho P_l = 0$ for all $k \neq l$. First establish the row-absorption identity $P_k \rho = P_k \rho P_k$ for every $k \in \kappa$:
   - Insert the completeness resolution $\sum_{l \in \kappa} P_l = 1$ on the right of $P_k \rho$ and distribute multiplication via `Matrix.mul_sum` to obtain $P_k \rho \cdot 1 = P_k \rho \bigl(\sum_{l \in \kappa} P_l\bigr) = \sum_{l \in \kappa} P_k \rho P_l$;
   - Apply single-index sum elimination `Finset.sum_eq_single`: for every $l \neq k$, off-diagonal block vanishing forces $P_k \rho P_l = 0$, collapsing the entire sum to $P_k \rho P_k$;
   - Sum over all $k \in \kappa$ and apply completeness $\sum_{k \in \kappa} P_k = 1$ a second time:
     $$
     \operatorname{unreadState}(P, \rho) = \sum_{k \in \kappa} P_k \rho P_k = \sum_{k \in \kappa} P_k \rho = \Bigl(\sum_{k \in \kappa} P_k\Bigr)\rho = 1 \cdot \rho = \rho.
     $$

The full proof is checked by the Lean kernel.
:::

## Comprehensive Audit Table of Frozen Declarations Across Parts IV–VI {#sec-parts-iv-to-vi-frozen-audit-table}

Completing the audit table begun in [Inside the Lean 4 Axiom Sanctuary (Part I): From the Parallelogram Law to Finite Record Pinching](ch27-reading-frozen-proofs-i.md), the table below records the exact source files, line numbers, `statement_id` prefixes, and formal contracts for the declarations audited in this section together with representative frozen declarations across Parts IV, V, and VI at commit [{commit}](trureturing:).

| Chapter | Frozen GID | Source File & Line | `statement_id` Prefix | Exact Formal Scope & Contract |
| :---------: | ---------------------------- | ---------------------------- | :------------------: | ----------------------------------------------------- |
| Ch 2 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part II) | [`D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction) | [{source}](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction) | [{statement_id}](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction) | $\operatorname{recordWeight}(P,\rho,k)=\norm{\operatorname{star}\phi\bullet_{v}\psi}^2$ for rank-one $P_k$ and $\rho$ |
| Ch 2 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part II) | [`D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight) | [{source}](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight) | [{statement_id}](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight) | Three-conjunct bridge: modulus squared, trace pairing, and weighted ensemble sum |
| Ch 3 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part II) | [`D5/S3/Observer/Conditioning.conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState) | [{source}](lean:D5/S3/Observer/Conditioning.conditionalState_isState) | [{statement_id}](lean:D5/S3/Observer/Conditioning.conditionalState_isState) | Nonzero weight $w_k \neq 0$ preserves positive semidefiniteness and unit trace on `conditionalState` |
| Ch 3 / Forge and Sanctuary · Inside the Lean 4 Axiom Sanctuary (Part II) | [`D5/S3/Observer/Conditioning.unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff) | [{source}](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff) | [{statement_id}](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff) | $\operatorname{unreadState}(P,\rho)=\rho \iff \forall k\neq l,\; P_k\rho P_l = 0$ |
| Ch 13 | [`D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal) | [{source}](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal) | [{statement_id}](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal) | Partial trace marginal of the Bell pure state equals $\frac{1}{2}I_2$ |
| Ch 13 | [`D5/S3/QuantumBounds/LandauIdentity.landau_identity`](lean:D5/S3/QuantumBounds/LandauIdentity.landau_identity) | [{source}](lean:D5/S3/QuantumBounds/LandauIdentity.landau_identity) | [{statement_id}](lean:D5/S3/QuantumBounds/LandauIdentity.landau_identity) | Algebraic Landau identity $S^2 = 4I - [A_0,A_1][B_0,B_1]$ for involutory observables |
| Ch 13 | [`D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes`](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes) | [{source}](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes) | [{statement_id}](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes) | $S^2 = 4I$ when one local pair of Hermitian involutions commutes; an operator identity with no expectation bound |
| Ch 13 | [`D5/S3/QuantumBounds/CHSHSpectrum.chsh_spectrum`](lean:D5/S3/QuantumBounds/CHSHSpectrum.chsh_spectrum) | [{source}](lean:D5/S3/QuantumBounds/CHSHSpectrum.chsh_spectrum) | [{statement_id}](lean:D5/S3/QuantumBounds/CHSHSpectrum.chsh_spectrum) | For $0 < N < 4$, real spectrum of the commutator term $\subseteq \{N, -N\}$ implies real spectrum of the CHSH operator $\subseteq \{\pm\sqrt{4+N}, \pm\sqrt{4-N}\}$ (inclusion only) |
| Ch 13 | [`D5/S3/QuantumBounds/PeritoTsirelson.bell_value_le`](lean:D5/S3/QuantumBounds/PeritoTsirelson.bell_value_le) | [{source}](lean:D5/S3/QuantumBounds/PeritoTsirelson.bell_value_le) | [{statement_id}](lean:D5/S3/QuantumBounds/PeritoTsirelson.bell_value_le) | Bell value of finite-dimensional unitary strategies $\le 2/\sin(\pi/(2d))$, $d \ge 2$; at $d = 2$ (manual derivation) the CHSH bound $2\sqrt{2}$ |
| Ch 13 | [`D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) | [{source}](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) | [{statement_id}](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) | Tightness of Tsirelson's $2\sqrt{2}$ bound for a fixed CHSH operator, achieved on the Bell witness state |
| Ch 13 | [`D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_bound_is_exact`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_bound_is_exact) | [{source}](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_bound_is_exact) | [{statement_id}](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_bound_is_exact) | For a finite fiber type with nonnegative normalized weights, the set of $\lvert\mathrm{CHSH}\rvert$ values of deterministic local models has greatest element $2$ |
| Ch 14 | [`D5/S3/Quantum/Recovery/OrthogonalSyndromeDecoding.orthogonal_syndrome_recovery`](lean:D5/S3/Quantum/Recovery/OrthogonalSyndromeDecoding.orthogonal_syndrome_recovery) | [{source}](lean:D5/S3/Quantum/Recovery/OrthogonalSyndromeDecoding.orthogonal_syndrome_recovery) | [{statement_id}](lean:D5/S3/Quantum/Recovery/OrthogonalSyndromeDecoding.orthogonal_syndrome_recovery) | Exact state recovery via orthogonal syndrome subspace projections |
| Ch 14 | [`D5/S3/Quantum/CloningMachine.machine_reduced_spectrum`](lean:D5/S3/Quantum/CloningMachine.machine_reduced_spectrum) | [{source}](lean:D5/S3/Quantum/CloningMachine.machine_reduced_spectrum) | [{statement_id}](lean:D5/S3/Quantum/CloningMachine.machine_reduced_spectrum) | For normalized input, the spectrum of $\frac{1}{3}\psi\psi^{*} + \frac{2}{3}\psi^\perp(\psi^\perp)^{*}$ is exactly $\{\frac{1}{3}, \frac{2}{3}\}$ |
| Ch 15 | [`D5/S3/Fourier/FinitePoisson.finite_poisson_summation`](lean:D5/S3/Fourier/FinitePoisson.finite_poisson_summation) | [{source}](lean:D5/S3/Fourier/FinitePoisson.finite_poisson_summation) | [{statement_id}](lean:D5/S3/Fourier/FinitePoisson.finite_poisson_summation) | Finite Poisson summation orthogonality for additive subgroups $H : \operatorname{AddSubgroup}(\mathrm{ZMod}\;m)$ of $\mathrm{ZMod}\;m$ |
| Ch 17 | [`D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation) | [{source}](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation) | [{statement_id}](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation) | Hyperbolic normalization identity $(\cosh r)^2 - (\sinh r)^2 = 1$ |
| Ch 17 | [`D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity) | [{source}](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity) | [{statement_id}](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity) | Spatial restriction $Q(0,x,y,z)=-Q(1,0,0,0)(x^2+y^2+z^2)$ and zero polar term for quadratic forms $Q$ vanishing on $t^2=x^2+y^2+z^2$ |
| Ch 18 | [`D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) | [{source}](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) | [{statement_id}](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) | Exact classification of anchored loop holonomy phases |
| Ch 19 | [`D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result) | [{source}](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result) | [{statement_id}](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result) | Quantum max-flow min-cut identity on the width-three bridge-graph family (under bond-dimension inequality conditions) |
| Ch 20 | [`D5/S3/Quantum/Dynamics/OpenIntegrableCircuitDepthRefutation.result`](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitDepthRefutation.result) | [{source}](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitDepthRefutation.result) | [{statement_id}](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitDepthRefutation.result) | Explicit finite counterexample refuting naive open-integrable circuit depth bounds |
| Ch 21 | [`D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_topological_settlement`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_topological_settlement) | [{source}](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_topological_settlement) | [{statement_id}](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_topological_settlement) | Four-conjunct bundle: non-refinement ($\neg(\mathrm{Obs}\le\mathrm{Target})$), target discontinuity, nonempty separation deficit, and strict refinement after adjoining the diagonal witness |
| Ch 21 | [`D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le) | [{source}](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le) | [{statement_id}](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le) | In a complete normed algebra, $\lVert\exp z - \sum_{k<n} z^k/k!\rVert \le \frac{r^n}{n!}e^r$ for $\lVert z\rVert \le r$ |
| Ch 21 | [`D5/S3/Quantum/QuantumChannels/FiniteRecordCosineObstruction.finite_record_cosine_obstruction`](lean:D5/S3/Quantum/QuantumChannels/FiniteRecordCosineObstruction.finite_record_cosine_obstruction) | [{source}](lean:D5/S3/Quantum/QuantumChannels/FiniteRecordCosineObstruction.finite_record_cosine_obstruction) | [{statement_id}](lean:D5/S3/Quantum/QuantumChannels/FiniteRecordCosineObstruction.finite_record_cosine_obstruction) | For $N\in\mathbb{N}$, $c:\mathbb{Z}\to\mathbb{C}$ supported in $[0,N]$ with $\sum_{k\in\mathbb{Z}}\lvert c_k\rvert^2=1$, and labels $q:\iota\to\mathbb{Z}$ on a finite index set, the canonical shifted-record channel determined by $c,q$ has, for any realized label gap $\ell=q_i-q_j\ne0$ and any CPTP recovery, a supremum of trace-distance error over density states $\ge \frac{1}{2}\bigl(1 - \cos\frac{\pi}{\lfloor N/\lvert\ell\rvert\rfloor + 2}\bigr) > 0$ |
| Ch 22 | [`D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product) | [{source}](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product) | [{statement_id}](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product) | Identity between the Dirichlet series and Euler product of $\zeta(s)$ for $\operatorname{Re}(s)>1$ |
| Ch 22 | [`D5/S3/Zeros/CompletedZeta.xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection) | [{source}](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection) | [{statement_id}](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection) | Reflection symmetry $\xi(1 - s) = \xi(s)$ of the pole-removed xi reading, for every $s \in \mathbb{C}$ |
| Ch 22 | [`D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.riemann_zeta_conj`](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.riemann_zeta_conj) | [{source}](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.riemann_zeta_conj) | [{statement_id}](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.riemann_zeta_conj) | $\zeta(\overline{s}) = \overline{\zeta(s)}$ for all $s \in \mathbb{C}$ |
| Ch 22 | [`D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_conj`](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_conj) | [{source}](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_conj) | [{statement_id}](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_conj) | $\xi(\overline{s}) = \overline{\xi(s)}$ for all $s \in \mathbb{C}$ |
| Ch 22 | [`D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj`](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj) | [{source}](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj) | [{statement_id}](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj) | $\xi(1-\overline{s}) = \overline{\xi(s)}$ for all $s \in \mathbb{C}$ |
| Ch 22 | [`D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line) | [{source}](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line) | [{statement_id}](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line) | $\norm{(s-1)/s} = 1 \iff \operatorname{Re}(s) = \tfrac12$ for all $s \in \mathbb{C}$ |
| Ch 22 | [`D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion`](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion) | [{source}](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion) | [{statement_id}](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion) | The Riemann Hypothesis statement is equivalent to zero logarithmic radial defect at every nontrivial zero (a restatement, not a proof) |
| Ch 22 | [`D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization) | [{source}](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization) | [{statement_id}](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization) | For $\delta,\gamma \ne 0$ the off-critical quartic is entire, has full $\zeta$ symmetry and exactly four zeros, none on the critical line |
| Ch 23 | [`D5/S3/PrimeForms/Crossing/CrossingNormForm.Qform_range_eq_eisNorm`](lean:D5/S3/PrimeForms/Crossing/CrossingNormForm.Qform_range_eq_eisNorm) | [{source}](lean:D5/S3/PrimeForms/Crossing/CrossingNormForm.Qform_range_eq_eisNorm) | [{statement_id}](lean:D5/S3/PrimeForms/Crossing/CrossingNormForm.Qform_range_eq_eisNorm) | Equality between the range of $a^2-ab+b^2$ and the norm image of $\mathbb{Z}[\omega]$ |
| Ch 24 | [`D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize`](lean:D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize) | [{source}](lean:D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize) | [{statement_id}](lean:D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize) | Deletion-only set updates $U(S)\subseteq S$ on finite $X$ stabilize within $(S_0).\mathrm{ncard}$ steps |
| Ch 24 | [`D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique`](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique) | [{source}](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique) | [{statement_id}](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique) | Positivity ($0<\varphi$), fixed-point equation $\varphi=1+1/\varphi$ ($\varphi^2=\varphi+1$), and uniqueness on $(0,\infty)$ |
| Ch 24 | [`D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates) | [{source}](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates) | [{statement_id}](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates) | A nondegenerate binary fractional map has exactly one self-application fate; the persistent live branch holds iff it lies in the $\varphi$-family |
| Ch 24 | [`D5/S3/Constants/PentagonCosines.pentagon_golden_cosines`](lean:D5/S3/Constants/PentagonCosines.pentagon_golden_cosines) | [{source}](lean:D5/S3/Constants/PentagonCosines.pentagon_golden_cosines) | [{statement_id}](lean:D5/S3/Constants/PentagonCosines.pentagon_golden_cosines) | $2\cos\frac{\pi}{5} = \varphi$, $2\cos\frac{2\pi}{5} = \varphi^{-1}$, their sum is $\sqrt{5}$, and the latter is irrational |
| Ch 24 | [`D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed) | [{source}](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed) | [{statement_id}](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed) | $g\ a_0 = \operatorname{diagonal} f\ g \Rightarrow f(g\ a_0\ a_0) = g\ a_0\ a_0$ |
| Ch 24 | [`D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package) | [{source}](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package) | [{statement_id}](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package) | A fixed-point-free twist escapes every listing (no finiteness assumption), and the hypothesis cannot be dropped |
| Ch 24 | [`D5/S3/Geometry/FixedPoint/Brouwer.Brouwer`](lean:D5/S3/Geometry/FixedPoint/Brouwer.Brouwer) | [{source}](lean:D5/S3/Geometry/FixedPoint/Brouwer.Brouwer) | [{statement_id}](lean:D5/S3/Geometry/FixedPoint/Brouwer.Brouwer) | For a positive integer coordinate count $n$, every continuous self-map of the standard simplex $\operatorname{stdSimplex}\ \mathbb{R}\ (\operatorname{Fin} n)$ has a fixed point (including the singleton case $n=1$) |
| Ch 24 | [`D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar`](lean:D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar) | [{source}](lean:D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar) | [{statement_id}](lean:D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar) | Under an irrational rotation, orbit averages of a continuous function tend to the Haar integral (any initial phase) |
| Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/Algebra/WeylDisplacement.displacement_mul`](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_mul) | [{source}](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_mul) | [{statement_id}](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_mul) | $D(a,b)\,D(c,d) = \omega^{bc}\,D(a+c,\ b+d)$ for all $a,b,c,d \in \mathbb{Z}_M$ |
| Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/Algebra/WeylDisplacementAdjoint.displacement_adjoint`](lean:D5/S3/Quantum/Algebra/WeylDisplacementAdjoint.displacement_adjoint) | [{source}](lean:D5/S3/Quantum/Algebra/WeylDisplacementAdjoint.displacement_adjoint) | [{statement_id}](lean:D5/S3/Quantum/Algebra/WeylDisplacementAdjoint.displacement_adjoint) | $D(a,b)^{\dagger} = \omega^{ab}\,D(-a,-b)$ |
| Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/Algebra/WeylDisplacement.displacement_comm`](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_comm) | [{source}](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_comm) | [{statement_id}](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_comm) | $\omega^{da}\,D(a,b)D(c,d) = \omega^{bc}\,D(c,d)D(a,b)$ |
| Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/Algebra/WeylDisplacementConjugation.displacement_conjugation`](lean:D5/S3/Quantum/Algebra/WeylDisplacementConjugation.displacement_conjugation) | [{source}](lean:D5/S3/Quantum/Algebra/WeylDisplacementConjugation.displacement_conjugation) | [{statement_id}](lean:D5/S3/Quantum/Algebra/WeylDisplacementConjugation.displacement_conjugation) | $D(a,b)\,D(c,d)\,D(a,b)^{\dagger} = \omega^{bc-ad}\,D(c,d)$ |
| Forge and Sanctuary · Reducing Matrices to XOR | [`D5/S3/Quantum/Algebra/WeylDisplacement.displacement_two_anticommute`](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_two_anticommute) | [{source}](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_two_anticommute) | [{statement_id}](lean:D5/S3/Quantum/Algebra/WeylDisplacement.displacement_two_anticommute) | $M = 2$: $D(0,1)D(1,0) = -D(1,0)D(0,1)$ |

Let us trace all four theorems of this chapter on a single concrete qubit state.

::: {.example #ex-lean-audit-part4-6 title="Numerical Audit of Rank-One Born Weights, Conditional States, and Unread Fixed Points on a Qubit State"}
Take $n = \kappa = \operatorname{Fin} 2 = \{0, 1\}$ with computational-basis projectors $P_0 = \lvert 0\rangle\langle 0\rvert = \operatorname{vecMulVec}(\phi_0, \operatorname{star}\phi_0)$ and $P_1 = \lvert 1\rangle\langle 1\rvert = \operatorname{vecMulVec}(\phi_1, \operatorname{star}\phi_1)$, where $\phi_0 = (1, 0)$ and $\phi_1 = (0, 1)$. For the pure state $\psi = (\frac{3}{5}, \frac{4}{5}i)$, the density matrix is

$$
\rho = \operatorname{vecMulVec}(\psi, \operatorname{star}\psi) = \begin{pmatrix} 9/25 & -12i/25 \\ 12i/25 & 16/25 \end{pmatrix}.
$$

1. **Rank-one modulus-squared reduction ([@thm-audit-rank-one-born])**: Since $\operatorname{star}\phi_0 \bullet_{v} \psi = \frac{3}{5}$ and $\operatorname{star}\phi_1 \bullet_{v} \psi = \frac{4}{5}i$, the record weights are
   $$
   w_0 = \operatorname{recordWeight}(P, \rho, 0) = \Bigl|\frac{3}{5}\Bigr|^2 = \frac{9}{25} \neq 0, \qquad w_1 = \operatorname{recordWeight}(P, \rho, 1) = \Bigl|\frac{4}{5}i\Bigr|^2 = \frac{16}{25} \neq 0.
   $$
2. **Conditional states and ensemble sum ([@prop-audit-conditional-state] and [@lemma-audit-born-pairing-weight])**: Because $w_0, w_1 \neq 0$, the conditional states are $\rho_0 = (25/9) P_0 \rho P_0 = \lvert 0\rangle\langle 0\rvert$ and $\rho_1 = (25/16) P_1 \rho P_1 = \lvert 1\rangle\langle 1\rvert$, both positive semidefinite with trace $1$, and their weighted sum gives the unread state
   $$
   \rho' = \operatorname{unreadState}(P, \rho) = \frac{9}{25}\lvert 0\rangle\langle 0\rvert + \frac{16}{25}\lvert 1\rangle\langle 1\rvert = \begin{pmatrix} 9/25 & 0 \\ 0 & 16/25 \end{pmatrix}.
   $$
3. **Unread fixed-point equivalence ([@cor-audit-unread-fixed-iff])**: For the initial pure state $\rho$, the off-diagonal block $P_0 \rho P_1 = \begin{pmatrix} 0 & -12i/25 \\ 0 & 0 \end{pmatrix} \neq 0$, so $\operatorname{unreadState}(P, \rho) \neq \rho$. After one unread measurement, $\rho'$ has $P_0 \rho' P_1 = P_1 \rho' P_0 = 0$, making $\rho'$ an exact fixed point $\operatorname{unreadState}(P, \rho') = \rho'$!
:::

::: {.remark #rem-psi-fixed-point-synthesis-literature title="Von Neumann–Lüders Measurement Updating and the Self-Referential Fixed-Point Motif (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Two foundational points contextualize the formal theorems audited in this chapter:

1. **The von Neumann–Lüders projection postulate** (J. von Neumann, *Mathematische Grundlagen der Quantenmechanik*, Springer, 1932; G. Lüders, *Über die Zustandsänderung durch den Meßprozeß*, Annalen der Physik **443**(5–8), 322–328, 1950, DOI [10.1002/andp.19504430510](https://doi.org/10.1002/andp.19504430510)): Lüders generalized von Neumann's rank-one collapse rule to arbitrary orthogonal projection families $\{P_k\}$, establishing both the selective update $\rho \mapsto P_k \rho P_k / \Tr(\rho P_k)$ and the nonselective pinching channel $\rho \mapsto \sum_k P_k \rho P_k$. In [@prop-audit-conditional-state] and [@cor-audit-unread-fixed-iff], both laws are machine-checked for arbitrary finite complete orthogonal projection families (this sentence concerns the book's frozen theorems, not the literature).
2. **Philosophical synthesis of $\psi = \psi(\psi)$ versus formal kernel scope**: Throughout this book, the expression $\psi = \psi(\psi)$ serves as a unifying philosophical and geometric motif that is instantiated in distinct, rigorously scoped formal theorems: idempotence and off-diagonal block vanishing of unread pinching $\operatorname{unreadState}(P, \rho) = \rho$ in [Chapter 3](ch03-projectors-and-duality.md) and this chapter ([@cor-audit-pinching-idempotent], [@cor-audit-unread-fixed-iff]); the four-conjunct diagonal observation-topology escape bundle in Chapter 21; and stabilization of deletion-only set updates $U(S)\subseteq S$ within $(S_0).\mathrm{ncard}$ steps alongside positive-real uniqueness of the golden fixed point $\varphi = 1 + 1/\varphi$ in Chapter 24. In strict accordance with our verification discipline, no speculative metaphysical claim is ever conflated with a kernel-verified theorem; every green badge stands strictly for the definitions, hypotheses, and conclusions verified by the Lean 4 kernel.
:::

With this audit complete, we have walked through all four chapters of *[Forge and Sanctuary](sanctuary.md)*: we built a zero-dependency 3-bit Clifford and Pauli rewriting engine ([Reducing Matrices to XOR: Three-Bit Blades and the XOR–Pauli Geometric Algebra Engine](ch25-rewriting-and-xor.md)), compiled arbitrary single-qubit rotations into ZYZ Euler rotors ([Single-Qubit Rotor Compilation: Bloch Geometry Theorems and the ZYZ Euler Compiler](ch26-single-qubit-rotor-compilation.md)), and audited a sample of the Lean 4 source proofs underlying Parts I through VI ([Inside the Lean 4 Axiom Sanctuary (Part I): From the Parallelogram Law to Finite Record Pinching](ch27-reading-frozen-proofs-i.md) and this chapter). Readers may now proceed into [Appendix A](appendix-a.md)–[Appendix P](appendix-p.md) for the master concept dictionary, Clifford cheat sheet, verification boundaries, and specialized formal monographs.
