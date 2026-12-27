# 38.48.2 Fourteen General Frozen Anchors, the Pointer-Free `bits 42..63` Inter-Level Elevator, and the `256 / 256` `1 : 2` Spatiotemporal Renormalization Commutation Law {#sec-ch38-48-2}

Referenced alongside as monograph structural baselines—covering the bounded-step physical binary divider, recursive self-mapped page-table walks, retrospective lookup non-anticipation failure, Zeckendorf legality and golden real-thread injectivity, quaternion `FRACTRAN` order separation, $2\times 2$ determinant multiplicativity, finite-record unread pinching idempotence and discarded coherence mass, the eight-mode Walsh Choi matrix, compatible axis-permutation fixed-slot squaring, Cayley unit-circle closure, and readout partition factorization—are fourteen general frozen declarations pinned by this edition's lockfile (carrying the **group-level** green **`LEAN ✓`** badge, rendered as `LEAN ✓ · Uses axioms`):

::: {.theorem #thm-ch38-fractal-hierarchy-renorm-page-pinching-anchors title="Physical Binary Divider, Recursive Page-Table Walk, and Retrospective Lookup Failure; Zeckendorf Automaton, Real-Thread Injectivity, and Quaternion FRACTRAN Order Separation; Determinant Multiplicativity, Finite-Record Pinching Idempotence, Unread Orthogonal Projections, and Coherence Mass; and Walsh Eight-Channel Choi Matrix, Fixed-Slot Squaring, Cayley Unit Circle, and Partition Factorization" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
According to the frozen declaration signatures recorded in this edition's `trureturing.lock.json`, the following fourteen mathematical theorems, organized into four thematic clauses, hold simultaneously under their explicit hypotheses:

1. **Physical Binary Divider, Recursive Self-Mapped Page-Table Walks, and Static Lookup Non-Anticipation Failure** ([`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct), [`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk), [`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)): For natural numbers $w,a,d$ with $a < 2^w$, $0 < d$, and $d < 2^w$, start with `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))`. Iterating `fun o : Option divMachine.Cfg => o.bind divMachine.step` exactly `divPositiveRunTime w` times yields `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`, encoding the remainder and quotient. If `lookup root selfSlot = root`, `lookup root i = leaf`, and `lookup leaf j = data`, then `pageWalk` from `root` sends `[i,j]` to `data`, `[selfSlot,i]` to `leaf`, and every finite repetition of `selfSlot` to `root`. For a finite index type with decidable equality, assume pointwise self-loss is zero and the commitment depends on every record. The table copy has zero retrospective loss, and the commitment fails non-anticipation at every index. Zero loss fails to imply positive prospective gain for the copy under every natural-valued gain function.
2. **Zeckendorf No-Adjacent-Ones Legality, Golden Real-Thread Injectivity, and Quaternion `FRACTRAN` Order Separation** ([`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes), [`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective), [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)): The binary Zeckendorf base automaton returns a state exactly when its input word has no adjacent ones. `zeckendorfRealThread` is injective. The squared norms of the reversed quaternion words `psiXY` and `psiYX` both equal the square of `unwindDenominator`. At that denominator, `gateUnwindY` takes `psiXY` to `psiX` and is disabled on `psiYX`.
3. **Determinant Multiplicativity, Finite-Record Pinching Idempotence, Unread Orthogonal Projections, and Discarded Coherence Mass** ([`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)): Determinants of integer $2\times 2$ matrices are multiplicative. For a finite complete family of orthogonal projections on a finite-dimensional complex space, unread pinching is an idempotent, self-adjoint projection onto the matrices with $P_i X P_j=0$ for $i\ne j$. Every matrix splits into its pinched part and the Hilbert–Schmidt orthogonal residual, and the squared norms of these parts add to its squared norm. For qubit pinching in the computational basis, the discarded squared norm is the sum of the squared moduli of the two off-diagonal matrix entries in that basis.
4. **Walsh Eight-Channel Choi Matrix, Fixed-Slot Squaring, Cayley Unit Circle, and Partition Factorization** ([`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi), [`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count), [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)): In dimension eight, computational-then-Walsh pinching sends $X$ to $\operatorname{tr}(X)\mathbf I_8/8$ and has Choi matrix $\mathbf I_{64}/8$ of rank $64$. All $64$ branch operators are nonzero and pairwise Hilbert–Schmidt orthogonal, with squared norm $1/8$. Let $\sigma$ permute a finite label set with decidable equality and let $\pi$ permute ordered pairs of labels. If `Compatible π σ` holds (each $\pi(i,j)$ is $(\sigma(i),\sigma(j))$ or its reverse) and $\pi^3=\mathrm{id}$, the number of ordered pairs fixed by $\pi$ is the square of the number of labels fixed by $\sigma$. For any integer pair $(p,q)\ne(0,0)$, the rational Cayley coordinates have squared sum $1$. For readout and target concepts on a nonempty domain $X$, the target factors through the readout by a recovery function on its codomain exactly when the target is continuous from the readout partition topology to the discrete target space.
:::

::: proof
Clause 1 verifies shift-subtract invariants, self-slot depth induction, and the non-anticipation witness; Clause 2 follows from Zeckendorf automata, golden spacing, and quaternion divisibility gates; Clause 3 expands $2\times 2$ determinants and projector trace identities; Clause 4 follows from flat Walsh bases, the fixed-pair characterization under compatibility and $\pi^3=\mathrm{id}$, the two-square identity, and open preimages. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch38-octant-dilation-threshold title="Full occupancy in a bounded octant grid" lean="D5/S3/Combinatorics/Polycubes/OctantDilation.coarsen_reached_iff"}
Let $w$ be a positive integer and partition a cubic grid of side $2w$ into eight octants of side $w$. Start with all sites lit in an arbitrary set of seed octants. At each step, retain the lit sites and light their face neighbors inside the grid. For any step count $n$ and target octant, the target is fully lit after $n$ steps if and only if some seed octant has a coordinate label whose Hamming distance from the target label, multiplied by $w$, is at most $n$.
:::

Parent and child levels store zero heap pointers; instead, they couple through the **pointer-free `bits 42..63` inter-level elevator** and **three-bit octal telescopic shifts**, obeying, on clean wall-free windows, an exact **`1 : 2` spatiotemporal renormalization commutation law** (all operator identities and `256 / 256` exhaustive audits below carry **`manual derivation` / `NUM`** status):

**Window extraction and deposit**. The operators $\mathsf{PEXT}_{42} : \mathrm{u64} \to \mathbb{B}^8$ and $\mathsf{PDEP}_{42} : \mathbb{B}^8 \to \mathrm{u64}$ gather and scatter at positions $42 + \mathrm{off}_k$. The summands occupy distinct bits, so their sum has no carries. The offsets above bit $42$ are $\mathrm{off}=[0,1,4,5,16,17,20,21]$.

$$
\mathsf{PEXT}_{42}(w) \;:=\; \sum_{k=0}^{7}\Bigl(\bigl((w \gg (42 + \mathrm{off}_k))\mathbin{\&} 1\bigr)\ll k\Bigr), \qquad \mathsf{PDEP}_{42}(W_8) \;:=\; \sum_{k=0}^{7}\Bigl(\bigl((W_8 \gg k)\mathbin{\&} 1\bigr)\ll (42 + \mathrm{off}_k)\Bigr); \tag{38.48.2}
$$

::: {.theorem #thm-ch38-chairtile64-window-roundtrips title="Extraction and deposit on the eight-bit window" lean="D5/S3/Combinatorics/Polycubes/ChairTile64Window.pext_pdep D5/S3/Combinatorics/Polycubes/ChairTile64Window.pdep_pext"}
The window takes bits $42,43,46,47,58,59,62,63$ in that order, starting with the least significant bit. For every eight-bit word $W_8$, $\mathsf{PEXT}_{42}(\mathsf{PDEP}_{42}(W_8))=W_8$. For every 64-bit word $w$, $\mathsf{PDEP}_{42}(\mathsf{PEXT}_{42}(w))=w\mathbin{\&}\mathtt{0xCC00CC0000000000}$.
:::

::: proof
Deposit places each byte bit at a distinct position, and extraction reads the positions in the same order. In the other direction, deposit restores the bits selected by the mask and clears the rest. The two maps are inverse when the 64-bit words are restricted to those with zeros outside the window. The full proof is checked by the Lean kernel.
:::

1. **The `bits 42..63` Inter-Level Elevator Operators and Three-Bit Octal Telescopic Shift**:
   Let $\mathrm{off} = [0, 1, 4, 5, 16, 17, 20, 21]$ list the eight window offsets above `bit 42`, let $\mathrm{originOct8} := \mathtt{0x0000000000330033}$ be the origin octant `[0,2)³` mask, and let $M_k := \mathrm{originOct8} \ll 2\mathrm{off}_k$ be the mask of child $2\times 2\times 2$ octant $k \in \{0,\dots,7\}$ (for $k = 7,\; \mathrm{off}_7 = 21$, $2 \times 21 = 42$ maps $M_7$ onto $\mathtt{0xCC00CC0000000000} = \mathrm{window42\_8}$):
   - **Zoom-in inflation and dual zoom-out coarsenings**: Pushing into a child level expands each active window bit $k$ into its $2\times 2\times 2$ child octant $M_k$, whereas returning to the parent admits dual existential ($\mathsf{Coarsen}_{\exists}$, any-hit) and universal ($\mathsf{Coarsen}_{\forall}$, full-octant) coarsenings:

     $$
     \mathsf{Inflate}(W_8) \;:=\; \bigvee_{k : ((W_8 \gg k)\mathbin{\&} 1) = 1} (\mathtt{0x0000000000330033} \ll 2\mathrm{off}_k), \quad
     \begin{cases}
     \mathsf{Coarsen}_{\exists}(C_{64})_k = 1 \iff (C_{64} \mathbin{\&} M_k) \neq 0, \\
     \mathsf{Coarsen}_{\forall}(C_{64})_k = 1 \iff (C_{64} \mathbin{\&} M_k) = M_k;
     \end{cases} \tag{38.48.3}
     $$

   - **Three-bit octal telescopic address shift**: Paired with `ChairAddr64` ([§38.42.2](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md#sec-ch38-42-2)), descending into child slot $s_3 \in \{0,\dots,7\}$ and ascending back to the parent reduce to three-bit octal telescopic shifts $\operatorname{levelDown}(A, s_3) := (A \ll 3) \mathbin{|} (s_3 \mathbin{\&} 7)$ and $\operatorname{levelUp}(A') := A' \gg 3$, which round-trip losslessly on `u64` ($\operatorname{levelUp}(\operatorname{levelDown}(A, s_3)) = A$) whenever **$A < 2^{61}$ (prefix occupying at most `61` bits, accommodating `20` full three-bit octal levels)**. What is recovered is the address prefix, not always the spatial parent of the voxel: the two-level word $\mathtt{0o07}$ decodes to $(2,2,2)$, whose parent cell is $(1,1,1)$, while the shifted one-level word $\mathtt{0o0}$ decodes to $(0,0,0)$; the spatial parent is obtained by decoding, halving the coordinates and encoding again. For example, $\mathtt{0o7521} = \mathtt{0xF51} \xrightarrow{\operatorname{levelDown}(\cdot, 5)} \mathtt{0o75215} = \mathtt{0x7A8D} \xrightarrow{\operatorname{levelUp}} \mathtt{0o7521}$, while a `12-bit` 4-digit octal prefix partitions $16^3 = 4096$ (`64` `u64` words) across the three-shell `Chair44` address partition $4096 = 3584_{L_3} + 448_{L_2} + 56_{L_1} + 8_{L_1,\mathrm{win}}$ prior to final `8 → 64` inflation into the $L_0$ tile ($32^3 = 32{,}768$ micro-voxels = `512` `u64` words at uniform $L_0$ resolution).

2. **Exact `1 : 2` Spatiotemporal Renormalization Commutation Across All `256 / 256` Macro States and Its Geometric Proof (`manual derivation` / `NUM`)**:
   Write $\mathcal{F}_0 := \operatorname{stepChair64}(0, \cdot)$ for unobstructed (`wall = 0`) propagation. Under the **clean-window parent precondition** $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$ satisfying $(w_{\mathrm{parent}} \mathbin{\&} \neg\mathrm{window42\_8}) = 0$ (no pre-existing non-window body bits bleeding into `bits 42..63`) paired with inflated child seed $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$, across **all $2^8 = 256$ macroscopic window bytes (`256 / 256`)** $W_8 \in \{0, \dots, 255\}$, **one** macro tick extracted from `bits 42..63` equals universal coarsening after **two** inflated child ticks:

   $$
   \mathsf{PEXT}_{42}\!\Bigl(\mathcal{F}_0\bigl(\mathsf{PDEP}_{42}(W_8)\bigr)\Bigr) \;=\; \mathsf{Coarsen}_{\forall}\!\Bigl(\mathcal{F}_0\bigl(\mathcal{F}_0(\mathsf{Inflate}(W_8))\bigr)\Bigr) \qquad \forall W_8 \in \{0, \dots, 255\}. \tag{38.48.4}
   $$

   With $w=n=2$, the theorem gives the geometric condition for a child block to be full after two ticks. The following derivation relates the condition to the word operations in Eq. (38.48.4).

   **Geometric proof**: Identify each window bit $k = U_x + 2U_y + 4U_z \in \{0,\dots,7\}$ with $U = (U_x, U_y, U_z) \in \{0,1\}^3$, and let $S \subseteq \{0,1\}^3$ be the active set of $W_8$. On the left, $\mathsf{PDEP}_{42}(W_8)$ populates $(2+V_x, 2+V_y, 2+V_z) \in [2,4)^3$ for $V \in S$, so one macro tick sets window bit $U$ iff $d_{\mathrm{Hamming}}(U, V) \le 1$ for some $V \in S$. On the right, $M_U = [2U_x, 2U_x+1]\times[2U_y, 2U_y+1]\times[2U_z, 2U_z+1]$, and two child ticks $\mathcal{F}_0^2(\mathsf{Inflate}(W_8))$ activate precisely those voxels in $\{0,1,2,3\}^3$ within $L^1$ (Manhattan) distance $\le 2$ of $\bigcup_{V\in S} M_V$:
   - If $d_{\mathrm{Hamming}}(U, V) \le 1$ for some $V \in S$, then $M_U$ either coincides with $M_V$ (distance $0$) or adjoins $M_V$ along one axis (along which $\{0,1\}$ lies at distance $\in \{1, 2\}$ from $\{2,3\}$, with identical ranges on the other two axes); thus **every voxel** in $M_U$ lies at Manhattan distance $\le 2$ from $M_V$, so $\mathsf{Coarsen}_{\forall}$ sets bit $U$ to `1`;
   - Conversely, if $d_{\mathrm{Hamming}}(U, V) \ge 2$ for every $V \in S$ (including $S = \varnothing$), inspect the outer corner $\mathbf{c}(U) := (3U_x, 3U_y, 3U_z) \in M_U$: along every axis $a$ with $U_a \neq V_a$, $|3U_a - y_a| \ge 2$ for all $y_a \in \{2V_a, 2V_a+1\}$ ($|0 - 2| = |3 - 1| = 2$); summing over at least two differing axes gives $d_{L^1}(\mathbf{c}(U), M_V) \ge 2 + 2 = 4 > 2$ for all $V \in S$, leaving $\mathbf{c}(U)$ clear after two child ticks so $\mathsf{Coarsen}_{\forall}$ sets bit $U$ to `0`. $\square$
   - **Exact contrast with existential coarsening $\mathsf{Coarsen}_{\exists}$**: Replacing $\mathsf{Coarsen}_{\forall}$ by $\mathsf{Coarsen}_{\exists}$ diverges from the 1-tick macro window on **`72 / 256` states**, because two child ticks already touch the nearest voxels of edge-adjacent (face-diagonal) octants ($d_{\mathrm{Hamming}} = 2$, minimum $L^1$ distance $1 + 1 = 2$ from the source octant): for $W_8 = \mathtt{0x01}$ ($S = \{(0,0,0)\}$), 1-tick macro and $\mathsf{Coarsen}_{\forall}$ both yield **`0x17`** (origin octant `0` plus the three face-adjacent octants `{1, 2, 4}`), whereas $\mathsf{Coarsen}_{\exists}$ also grazes the three edge-adjacent (face-diagonal) octants `{3, 5, 6}` to yield **`0x7F`**. The $72$ states are exactly the non-empty windows in which some octant lies at Hamming distance at least $2$ from every active octant, $2^8 - 1 - 183$ in all, where $183$ is the number of dominating sets of the cube graph $Q_3$ ([OEIS A284704](https://oeis.org/A284704)); for a $d$-dimensional window with two blocks per axis and $b$ fine steps, the criterion for the two coarsenings to differ is unchanged and the same for every $b \ge 2$ (blocks have side $b$; if a block lies at Hamming distance $h$ from the nearest active block, the smallest and largest Manhattan distances from its voxels to that block are $h$ and $bh$, so existential coarsening sets it iff $h\le b$ and universal coarsening iff $h\le1$; along an axis-by-axis path to that active block $h$ drops by $1$ at each step, so a block with $h\ge2$ implies one with $h=2\le b$), with $0, 4, 72, 19{,}828$ states for $d = 1, 2, 3, 4$ (criterion `manual derivation`, counts `NUM`).

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" preset="one-to-two-renormalization-commutation-256" height="500"}
`1 : 2` spatiotemporal renormalization commutation and existential divergence (`OMEGA//FRACTAL-HIERARCHY` · `one-to-two-renormalization-commutation-256`): under unobstructed clean parent windows, one parent window tick $\mathsf{PEXT}_{42}(\mathcal{F}_0(\mathsf{PDEP}_{42}(W_8)))$ matches universal coarsening $\mathsf{Coarsen}_{\forall}(\mathcal{F}_0^2(\mathsf{Inflate}(W_8)))$ after two child ticks across all `256 / 256` states, whereas $\mathsf{Coarsen}_{\exists}$ diverges on `72 / 256` wavefront-boundary states by grazing edge-adjacent inner corners (e.g., `0x17` vs. `0x7F` at `W₈ = 0x01`, outer corner distance `4 > 2`) (`NUM`).
:::

3. **Scope of the Commutation Law and Its All-Scale Version (`manual derivation` / `NUM`)**:
   Equation (38.48.4) concerns one clean, wall-free window with two blocks per axis. Placing it in a general block grid shows where it holds, where it fails, and which local step makes it hold exactly at every scale. Divide a $d$-dimensional grid into $m$ blocks per axis, each block $b$ cells on a side. A coarse state $S$ is a set of blocks; $\mathsf{Inflate}_b(S)$ is the set of all cells of those blocks; $\mathsf{Coarsen}_{\forall}$ and $\mathsf{Coarsen}_{\exists}$ read each block as "full" and "touched", as in Eq. (38.48.3). Let $\mathcal{F}$ be the six-neighbor step on the fine grid ($2d$ neighbors in $d$ dimensions: a cell is lit iff it is not a wall and it or an axis neighbor is lit), and $\mathcal{F}^{\mathrm{c}}$ the same step on the coarse grid. Equation (38.48.4) is the case $d = 3$, $m = 2$, $b = 2$: one parent tick read through the window is exactly $\mathcal{F}^{\mathrm{c}}$ on $\{0,1\}^3$.
   - **Two blocks per axis: any block side, any number of steps**: Take $m = 2$ and no walls. For every coarse state $S$, every $b \ge 1$ and every $t \ge 0$,

     $$
     \mathsf{Coarsen}_{\forall}\bigl(\mathcal{F}^{t}(\mathsf{Inflate}_b(S))\bigr) \;=\; \bigl(\mathcal{F}^{\mathrm{c}}\bigr)^{\lfloor t/b \rfloor}(S).
     $$

     The proof is the geometric proof above. The outer corner of block $U$ lies at Manhattan distance exactly $b\,d_{\mathrm{Hamming}}(U,V)$ from a source block $V$, and this is also the largest distance from any cell of $U$ to $V$; with only two blocks per axis this one corner is farthest from all source blocks at once. So $U$ is full iff some source block $V$ satisfies $b\,d_{\mathrm{Hamming}}(U,V) \le t$, and the right-hand side is the Hamming ball of radius $\lfloor t/b \rfloor$ on $\{0,1\}^d$. For $d = 3$, "$U$ is full iff some source block $V$ satisfies $b\,d_{\mathrm{Hamming}}(U,V) \le t$" is the statement of [@thm-ch38-octant-dilation-threshold] (with $w = b$, $n = t$); the other dimensions, and reading the right-hand side as $\lfloor t/b \rfloor$ coarse steps, are `manual derivation`. Equation (38.48.4) is $b = 2$, $t = 2$; the `1 : 4` law of [§38.49.1](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md#sec-ch38-49-1) (Eq. (38.49.2)) is $b = 4$, $t = 4$ and follows directly from the same argument. `NUM`: exhaustive by definition up to $d = 4$ ($b \le 5$ for $d \le 3$, $b \le 3$ for $d = 4$), all coarse states and all $t$.
   - **Any number of blocks: the coarse level can only under-report**: With $m$ blocks per axis and walls made of whole blocks (block-aligned walls), $\mathsf{Inflate}_b\bigl((\mathcal{F}^{\mathrm{c}})^{r}(S)\bigr) \subseteq \mathcal{F}^{br}\bigl(\mathsf{Inflate}_b(S)\bigr)$ for every $r \ge 0$. Reason: let a free block $V$ be axis-adjacent to a full block $U$; each cell of $V$ reaches the nearest cell of $U$ along that axis line within $b$ steps, on a segment that passes only through $U$ and $V$, so $V$ is full after $b$ steps; induction on $r$ finishes the argument. Hence every block the parent level lights is already full at the child level; the coarse prediction can miss blocks the fine level has filled, never the reverse. Without walls the delay has an exact bound: the axes may have different numbers of blocks, and if $K$ is the number of axes divided into at least three blocks, then a block that is full at the fine level at a whole tick $t = br$ is lit by the coarse level at most $\lfloor K\lfloor b/2\rfloor / b\rfloor$ coarse ticks later, and this value is attained; so equality holds at whole ticks for all coarse states iff $K\lfloor b/2\rfloor < b$, and in three dimensions with at least three blocks on every axis and $b \ge 2$ the worst case is exactly one tick (the bound applies [@thm-ch38-cooperative-fill-time-bounds] to each block, attainment uses the [reflected source theorem](lean:D5/S3/Combinatorics/Polycubes/CooperativeFillTime.reflected_fill_iff), and the assembly is `manual derivation`). With block-aligned walls there is no bound independent of the number of blocks, for any $d \ge 2$ and $b \ge 2$: wall in a strip of $2 \times (2n+1)$ blocks and close the upper and the lower block in turn in columns $2, 4, \dots, 2n$; from the end block of the resulting corridor the fine level hugs the midline, spends only $2b + 1$ steps on passing each closed block, and has filled the block at the other end by step $b(2n+1) + n$, while the coarse level lights it only at tick $3n + 1$, at least $\lfloor n(b-1)/b\rfloor$ coarse ticks late at whole ticks (`manual derivation`). The inclusion at the start of this item is also checked numerically (`NUM`): exhaustive by definition over all block-aligned walls and all coarse states on the $3\times 3$, $3\times 4$, $4\times 4$ and `2×2×2` coarse grids, $b = 2, 3, 4$.
   - **Equality fails from three blocks per axis**: Take $d = 2$, $m = 3$, $b = 2$ and let $S$ be the four corner blocks. Every cell of the centre block lies at Manhattan distance exactly $2$ from some corner block, so after two fine steps the centre block is full; one coarse step from the corners reaches only the four edge-midpoint blocks, and the centre needs two. Of the $2^9 = 512$ coarse states on the $3\times 3$ grid this is the only one that fails at $t = 2$; on $3\times 4$ there are $16 / 4{,}096$ and on $4\times 4$ there are $512 / 65{,}536$. For general $b \ge 2$ the four corners fail at $t = b$ when $b$ is even and at $t = b + 1$ when $b$ is odd. In three dimensions two source blocks suffice: $m = 3$, $S = \{(2,2,0), (0,0,2)\}$; the distances from any cell of the centre block $(1,1,1)$ to the two sources add up to $3b + 3$, the smaller one is at most $\lfloor (3b+3)/2 \rfloor \le 2b$, so after $2b$ fine steps the centre block is full, although its coarse distance to both sources is $3$. The equality meant here is the $\lfloor t/b \rfloor$ form above, stated for every $t$: without walls and for $b \ge 2$, one axis with at least three blocks is enough for it to fail for some coarse state already at $t = \lceil b/2 \rceil$ (one source block on each side of a middle block); if only whole ticks $t = br$ are compared, then without walls equality always holds on a line for every $b$ and in the plane for odd $b$ (`manual derivation`). The two-block proof uses a corner that is farthest from all source blocks at once. For the four-corner source family around the central target, no target corner has this property. Hence the `1 : 4` law of §38.49 is not obtained by applying the `1 : 2` law twice: on the intermediate level, which splits the `8×8×8` lattice into `2×2×2` sub-octants, four blocks per axis, the four sub-octants $(0,0,0)$, $(2,0,0)$, $(0,2,0)$, $(2,2,0)$ fill $(1,1,0)$ after two fine steps, while the coarse rule needs two ticks (four fine steps).
   - **Existential coarsening has no closed coarse dynamics**: Under the six-neighbor step no other coarse rule can rescue $\mathsf{Coarsen}_{\exists}$. Take a wall-free grid with $b \ge 2$ and two blocks on at least two axes. The fine states $X_1 = \{(b-1, b-1)\}$ (the cell of block $(0,0)$ nearest the diagonal block) and $X_2 = \{(0,0)\}$ have the same existential coarsening $\{(0,0)\}$, yet after $b$ steps $X_1$ touches the diagonal block $(1,1)$ (distance $2 \le b$) while $X_2$ does not (distance $2b > b$). So no map $G$ satisfies $\mathsf{Coarsen}_{\exists} \circ \mathcal{F}^{b} = G \circ \mathsf{Coarsen}_{\exists}$. In this section's window the single-cell states `bit 0` and `bit 21` (coordinates $(1,1,1)$) both have $\mathsf{Coarsen}_{\exists} =$ `0x01`, and after two ticks they give `0x17` and `0x7F`.
   - **King step: exact commutation at every scale**: Replace the six-neighbor step by the king step $\mathcal{K}$, in which each coordinate changes by at most $1$ per step ($26$ neighbors in three dimensions): a cell is lit iff it is not a wall and lies within Chebyshev distance $1$ of a lit cell. In bitwise form $\mathcal{K}(X) = \mathrm{free} \wedge D_z D_y D_x(X)$ with $D_a(Y) = Y \vee \operatorname{shift}_{+a} Y \vee \operatorname{shift}_{-a} Y$ shifted inside the box: six shifts and one mask. Let $\mathcal{K}^{\mathrm{c}}$ be the king step on the coarse grid. For every $d$, $m$, $b \ge 1$ and every block-aligned wall set,

     $$
     \begin{aligned}
     \mathsf{Coarsen}_{\exists} \circ \mathcal{K}^{b} &= \mathcal{K}^{\mathrm{c}} \circ \mathsf{Coarsen}_{\exists} && \text{(on all fine states with no lit wall cell)}, \\
     \mathcal{K}^{b} \circ \mathsf{Inflate}_b &= \mathsf{Inflate}_b \circ \mathcal{K}^{\mathrm{c}} && \text{(on all coarse states)}.
     \end{aligned}
     $$

     Hence $\mathsf{Coarsen}_{\forall}$ and $\mathsf{Coarsen}_{\exists}$ of $\mathcal{K}^{br}(\mathsf{Inflate}_b(S))$ both equal $(\mathcal{K}^{\mathrm{c}})^{r}(S)$, and levels compose: blocks of side $b_1$ grouped $b_2$ to a side form one level of side $b_1 b_2$. Proof: in $b$ steps no coordinate moves by more than $b$, so nothing gets beyond a king-adjacent block (Chebyshev distance at most $1$), and every lit cell is free, so its block is free; this gives "$\subseteq$" in both identities. Conversely, let a free block $V$ be king-adjacent to a block $U$. First identity: from any lit cell of $U$, move along every differing axis towards $V$, let the axes that reach the block boundary early wait, and cross all boundaries in the same step; the path lies in $U$ before that step and in $V$ after it, and takes at most $b$ steps. Second identity: $U$ is full; for a cell $v$ of $V$, start from the cell $u$ of $U$ that has, on each differing axis, the coordinate of $U$ next to $V$ and, on the other axes, the coordinate of $v$. The first step crosses all differing axes together, and at most $b - 1$ further steps reach $v$. Both paths stay inside $U \cup V$, so block-aligned walls cannot block them. Intuitively, a Chebyshev ball is a cube and coarsens to a cube, while a Manhattan ball is an octahedron and does not coarsen to a Manhattan ball.
     Two limits apply. First, on the `2×2×2` window one king step turns any non-empty state into `0xFF`, so the law is trivial there and has content only from three blocks per axis. Second, with walls, masking after each axis pass gives a different rule, and the law above holds only for the king step that masks once at the end: under the $\mathrm{microWall}$ of [§38.48.3](ch38-s48-s03-roughness-syndrome-and-focusing-cascade.md#sec-ch38-48-3), seed $(1,0,2)$ reaches $(2,0,1)$ and $(2,1,1)$ in one king step, but the pass-by-pass version must first move along $x$ through the wall cell $(2,0,2)$ and does not get there. `NUM`: exhaustive by definition over all block-aligned walls on $1$ to $6$ blocks in one dimension, on $2\times 2$, $2\times 3$, $3\times 3$ and $4\times 4$ in two dimensions and on `2×2×2`, with a sample on $3\times 3\times 3$, $b \le 4$, no exception; every operator distributes over unions, so the checks on single blocks and single cells settle all states under each wall tested.
   - **Which neighborhoods have an exact commutation law: exactly the boxes**: In free space without walls, replace the local step by a general OR step. For a finite non-empty $B \subset \mathbb{Z}^d$ let $\mathcal{F}_B(X) = X + B = \{x + \beta : x \in X,\ \beta \in B\}$, so each step lights the whole $B$-translate of every lit cell; the six-neighbor step is $B = \{0, \pm e_1, \dots, \pm e_d\}$ and the king step is $B = \{-1, 0, 1\}^d$. The block side is $b \ge 2$, $\mathsf{Coarsen}_{\exists}$ sends a cell $x$ to the block $\lfloor x / b \rfloor$ (floor taken coordinatewise), and $\mathsf{Inflate}_b(S)$ consists of all cells of the blocks in $S$. For fixed $b \ge 2$ the following three conditions are equivalent: (1) for every $X \subseteq \mathbb{Z}^d$, $\mathsf{Coarsen}_{\exists}\bigl(\mathcal{F}_B^{\,b}(X)\bigr) = \mathcal{F}_B\bigl(\mathsf{Coarsen}_{\exists}(X)\bigr)$; (2) for every $S \subseteq \mathbb{Z}^d$, $\mathcal{F}_B^{\,b}\bigl(\mathsf{Inflate}_b(S)\bigr) = \mathsf{Inflate}_b\bigl(\mathcal{F}_B(S)\bigr)$; (3) $B$ is a box: $B = \prod_{j=1}^{d} [\mathit{lo}_j, \mathit{hi}_j]$ (a product of coordinate intervals). The equivalence of (2) and (3) is [`scaleLaw_translateUnion_iff`](lean:D5/S1/Dynamics/Symbolic/BlockInflation/ShiftUnions.scaleLaw_translateUnion_iff) (`LEAN ✓`); it also holds for infinite $B$, where the coordinate intervals may be unbounded. Their equivalence with (1) is a `manual derivation`. The inclusion "$\supseteq$" in both identities holds for every $B$ (use the same $\beta$ in all $b$ steps; for (2) this half is [`inflate_translateUnion_subset`](lean:D5/S1/Dynamics/Symbolic/BlockInflation/ShiftUnions.inflate_translateUnion_subset), `LEAN ✓`), so for a non-box $B$ the coarse level can only under-report; this is the same phenomenon as the one-way inclusion for the six-neighbor step above.

     Proof: both sides distribute over unions, so taking a single cell $X = \{bq + r\}$ ($r \in \{0, \dots, b-1\}^d$) and a single block $S = \{q\}$ shows that (1) and (2) are each equivalent to the criterion

     $$
     \left\lfloor \tfrac{r + \beta_1 + \dots + \beta_b}{b} \right\rfloor \in B \qquad \text{for all } r \in \{0, \dots, b-1\}^d,\ \beta_1, \dots, \beta_b \in B. \qquad (\ast)
     $$

     A box satisfies $(\ast)$: coordinatewise, $b\,\mathit{lo}_j \le r_j + \sum_i \beta_{i,j} \le b\,\mathit{hi}_j + b - 1$. Conversely, assume $(\ast)$ and let $x, y \in B$ with $\delta = y - x$. Taking $\beta = (y, x, \dots, x)$, the point given by $(\ast)$ has $j$-th coordinate $x_j + \lfloor (r_j + \delta_j)/b \rfloor$; as $r_j$ runs over $0, \dots, b - 1$ this takes the two values $x_j + \lfloor \delta_j / b \rfloor$ and $x_j + \lceil \delta_j / b \rceil$, and the coordinates can be chosen independently. Induct on $D = \max_j \lvert \delta_j \rvert$ to show that the box with opposite corners $x, y$ lies in $B$. If $D \le 1$ the two values are $x_j$ and $y_j$, which gives every vertex of the box, that is, the whole box. If $D \ge 2$, on each coordinate with $\lvert \delta_j \rvert \ge 2$ take the value farther from $x_j$; it lies strictly between $x_j$ and $y_j$ (since $1 \le \lceil \lvert \delta_j \rvert / b \rceil \le \lvert \delta_j \rvert - 1$). Choosing the other coordinates arbitrarily gives $c \in B$ whose coordinate differences from $x$ and from $y$ are all at most $D - 1$. Each point $z$ of the box lies, on every coordinate, either between $x_j$ and $c_j$ or between $c_j$ and $y_j$; let $u_j \in \{x_j, c_j\}$ and $v_j \in \{c_j, y_j\}$ be the two ends of that segment. Then $u$ lies in the box with corners $x, c$ and $v$ in the box with corners $c, y$, so $u, v \in B$ by the induction hypothesis; the coordinate differences between $u$ and $v$ are at most $D - 1$ and $z$ lies in the box with corners $u, v$, so $z \in B$ by the induction hypothesis again. Finally, a finite non-empty set that contains the box spanned by any two of its points is closed under coordinatewise minimum and maximum, contains $\mathit{lo} = (\min_B x_j)_j$ and $\mathit{hi} = (\max_B x_j)_j$, and therefore equals $\prod_j [\mathit{lo}_j, \mathit{hi}_j]$.

     Corollary (`manual derivation`): a box containing $\pm e_1, \dots, \pm e_d$ contains $\{-1, 0, 1\}^d$, so among neighborhoods that contain the six-neighborhood the king step is the smallest with an exact commutation law; the six-neighborhood itself is not a box and has only the one-way inclusion for every $b \ge 2$. The criterion $(\ast)$ is equivalent to "box" independently of $b$, so a neighborhood has an exact commutation law either for every $b \ge 2$ or for none. `NUM`: for all non-empty $B$ in the following ranges, identities (1) and (2) were tested by definition (single-cell fine states and single-block coarse states, since every operator distributes over unions), and "is a box" and criterion $(\ast)$ were decided independently; all four give the same set: `45` of the subsets of $\{-4, \dots, 4\}$ ($b = 2, \dots, 5$); `36` of the subsets of $\{-1, 0, 1\}^2$ ($b = 2, \dots, 5$); `225` of the $2^{25} - 1$ subsets of $\{-2, \dots, 2\}^2$ ($b = 2, 3, 4$); `216` of the $2^{27} - 1$ subsets of $\{-1, 0, 1\}^3$ ($b = 2, 3, 4$). Of these `216` boxes only $\{-1, 0, 1\}^3$ itself contains all six $\pm e_j$. On a torus of side $bm$ the result is unchanged when $m$ exceeds the width $\mathit{hi}_j - \mathit{lo}_j$ of $B$ on every axis (`manual derivation`: the points given by $(\ast)$ all lie in the bounding box of $B$, on which reduction mod $m$ is injective); for smaller $m$, wrap-around lets some non-box neighborhoods satisfy the identities as well, for example for $d = 2$ and side $4$ ($b = 2$, $m = 2$), `162` subsets of $\{-1, 0, 1\}^2$ satisfy them and `126` of these are not boxes (`NUM`). The case $d = 1$, $B = \{-1, 0, 1\}$, $b = 2$ corresponds, after interchanging $0 \leftrightarrow 1$, to the example of Israeli and Goldenfeld in which Rule `128` coarse-grains to itself under the projection "both cells equal $1$" [Israeli & Goldenfeld 2006, arXiv version, Eqs. (7)–(10)] (`literature result`; the interchange step is a `manual derivation`).

     The version with walls (`manual derivation` / `NUM`): take a finite grid of $m$ blocks per axis, block-aligned walls and $\mathcal{K}_B(X) = \mathrm{free} \cap (X + B)$, use the same $B$ on the coarse level, and fix $b \ge 2$. The two identities of the king-step item (with $\mathcal{K}$ replaced by $\mathcal{K}_B$) hold for every $m$ and every block-aligned wall if and only if $B$ belongs to one of two classes: $B = I_1 \times \dots \times I_d$ with each $I_j \in \{\{0\},\ \{-1, 0\},\ \{0, 1\},\ \{-1, 0, 1\}\}$ ($4^d$ sets); or $B = \{e_j\}$ or $\{-e_j\}$, a translation by one cell per step along a single axis ($2d$ sets). Sufficiency: in the first class every axis can wait in place ($0 \in I_j$), so the synchronized boundary-crossing path of the king-step item applies unchanged, moving only in the directions $I_j$ allows; in the second class $b$ steps translate by exactly one block, and the path passes only through the start and end blocks. Necessity: without walls and with $m$ large enough we are back in the classification above, so $B$ is a box. If some $\mathit{hi}_j \ge 2$, take a full wall slab perpendicular to axis $j$ of thickness $\mathit{hi}_j - 1$ blocks: the coarse level crosses it in one step, while a fine step moves at most $\mathit{hi}_j \le b(\mathit{hi}_j - 1)$ cells, so it lands inside the wall and cannot get through; $\mathit{lo}_j \le -2$ is symmetric. So every $I_j \subseteq [-1, 1]$. If some axis $j$ is a forced translation ($I_j = \{1\}$ or $\{-1\}$) while another axis $l$ has $I_l \ne \{0\}$: take the fine cell at the last cell of its block along axis $j$ and at the cell farthest from the target block along axis $l$. Its first step is forced across into the next layer of blocks along axis $j$, while along axis $l$ it cannot yet reach the target block; make every block of that layer not yet in place along axis $l$ a wall. The fine level is blocked at the first step, yet the coarse level reaches the target block in one step. This is why the step "an axis that reaches the block boundary first waits in place" in the king-step proof cannot be dropped. `NUM`: for $d = 1$, of the `31` non-empty subsets of $\{-2, \dots, 2\}$, on all block-aligned walls with $m = 3, 4, 5$ ($b = 2, 3, 4$), exactly `6` pass: $\{0\}$, $\{1\}$, $\{-1\}$, $\{-1, 0\}$, $\{0, 1\}$, $\{-1, 0, 1\}$. For $d = 2$, of all `511` non-empty subsets of $\{-1, 0, 1\}^2$, on all block-aligned walls of the $3 \times 3$ and $4 \times 4$ coarse grids ($b = 2, 3, 4$), exactly `20` pass: `16` products and `4` single-axis translations. For $d = 3$, of the `216` boxes, on all block-aligned walls of the `2×2×2` coarse grid and `20,958` sampled walls on $3 \times 3 \times 3$ ($b = 2, 3$), exactly `70` pass: `64` products and `6` single-axis translations; each of the other `146` boxes has a counterexample with $b = 2$ and a single wall block in the exhaustive `2×2×2` search, for example $B = \{1\} \times \{1\} \times \{1\}$ with wall block $(1, 0, 0)$ starting from fine cell $(1, 0, 0)$: the first step lands inside the wall and the fine level becomes empty, yet the coarse level reaches block $(1, 1, 1)$. Non-box $B$ in three dimensions were not tested with walls (they already fail without walls).
   - **Additive rules: an exact commutation law for every neighborhood**: Replace OR by XOR. For a finite non-empty $B \subset \mathbb{Z}^d$ let $\mathcal{A}_B(s)(x) = \bigoplus_{\beta \in B} s(x + \beta)$, acting on finitely supported bit fields on $\mathbb{Z}^d$ or on bit fields on a torus with even sides. $\mathsf{Dec}$ keeps the cells whose coordinates are all even ($\mathsf{Dec}(s)(q) = s(2q)$), $\mathsf{Up}$ places a coarse field on those cells and fills the other cells with $0$, and $\mathsf{Par}$ takes the XOR over each $2^d$ block. For every $B$ (`manual derivation`),

     $$
     \mathsf{Dec} \circ \mathcal{A}_B^{\,2} = \mathcal{A}_B \circ \mathsf{Dec}, \qquad \mathsf{Par} \circ \mathcal{A}_B^{\,2} = \mathcal{A}_B \circ \mathsf{Par}, \qquad \mathcal{A}_B^{\,2} \circ \mathsf{Up} = \mathsf{Up} \circ \mathcal{A}_B ,
     $$

     and applying them $k$ times gives the same three identities at scale $2^k$. So at even times the values on even cells depend only on the initial values on even cells, and on the image of $\mathsf{Up}$ two fine steps are exactly one coarse step. Proof: write bit fields as Laurent polynomials over $\mathbb{F}_2$; then $\mathcal{A}_B$ is multiplication by $P_B(x) = \sum_{\beta \in B} x^{-\beta}$. In characteristic $2$, $P_B(x)^2 = P_B(x^2)$, that is, $\mathcal{A}_B^{\,2} = \mathcal{A}_{2B}$: after two steps each cell reads only cells of its own parity. The identities for $\mathsf{Dec}$ and $\mathsf{Up}$ follow directly; $\mathsf{Par} = \mathsf{Dec} \circ \mathcal{A}_R$ with $R = \{0, 1\}^d$, and all the $\mathcal{A}$ commute with one another. This squaring identity is a standard tool in the theory of additive cellular automata [Martin, Odlyzko & Wolfram 1984] (`literature result`). That one-dimensional nearest-neighbor additive rules with a prime number $S$ of states coarse-grain to themselves under the projection "sum of $S$ cells mod $S$" was pointed out by Israeli and Goldenfeld [Israeli & Goldenfeld 2004, arXiv version, p. 4] (`literature result`); for $S = 2$ this is the $\mathsf{Par}$ identity here with $d = 1$ and $B \subseteq \{-1, 0, 1\}$. The three identities here hold in every dimension, for every finite neighborhood and for both the $\mathsf{Dec}$ and $\mathsf{Up}$ maps, and they have the second-order reversible and hard-wall versions below; the basis is the one-line proof above (`manual derivation`). On $\mathbb{Z}^d$ and for the enlargement $\mathsf{Inflate}_b$ by full blocks, $\mathcal{A}_B^{\,b} \circ \mathsf{Inflate}_b = \mathsf{Inflate}_b \circ \mathcal{A}_B$ holds for every $B$ when $b$ is a power of $2$; if $B$ has at least two elements, it fails for every other $b \ge 2$ (take the coefficient ring $\mathbb{F}_2$ in [`scaleLaw_linearRule_iff_coeff`](lean:D5/S1/Dynamics/Symbolic/BlockInflation/LinearRules.scaleLaw_linearRule_iff_coeff) and [`scaleLaw_linearRule_iff_monomial`](lean:D5/S1/Dynamics/Symbolic/BlockInflation/LinearRules.scaleLaw_linearRule_iff_monomial), both `LEAN ✓`; this special case is a `manual derivation`). In contrast with the previous item: OR rules have an exact commutation law only for box-shaped neighborhoods, XOR rules have one for every neighborhood at the scales that are powers of $2$; the six-neighborhood has only a one-way inclusion in the former case and an equality in the latter.

     The second-order reversible rule $\Phi_B(p, q) = (q,\ \mathcal{A}_B(q) \oplus p)$ is a bijection with inverse $(p, q) \mapsto (\mathcal{A}_B(p) \oplus q,\ p)$. For $C \in \{\mathsf{Dec}, \mathsf{Par}\}$ put $\Pi_C(p, q) = \bigl(C(\mathcal{A}_B(p) \oplus q),\ C(q)\bigr)$; then $\Pi_C \circ \Phi_B^{\,2} = \Phi_B \circ \Pi_C$ (`manual derivation`). Indeed, an orbit $x_{t+1} = \mathcal{A}_B x_t \oplus x_{t-1}$ satisfies $x_{t+2} = \mathcal{A}_B^{\,2} x_t \oplus x_{t-2}$, so $y_s = C(x_{2s})$ satisfies the same second-order rule, and $x_{2s-2} = \mathcal{A}_B x_{2s-1} \oplus x_{2s}$. The coarse evolution is again the same reversible rule.

     Hard walls (zero outside the box): take the box $\{1, \dots, N\}^d$ with every side $N$ odd, and let $\mathsf{Dec}$ keep the cells whose coordinates are all even (aligned with the walls $0$ and $N + 1$ on both sides; the coarse box has side $(N - 1)/2$). For every $B \subseteq \{-1, 0, 1\}^d$, with hard boundaries on both sides, $\mathsf{Dec} \circ \mathcal{A}_B^{\,2} = \mathcal{A}_B \circ \mathsf{Dec}$ (`manual derivation`): an even cell $2q$ plus any offset of radius $1$ stays inside the box, so in the two-step expansion $\bigoplus_{\beta, \beta'} s(2q + \beta + \beta')$ the intermediate step never touches a wall, the cross terms $(\beta, \beta')$ and $(\beta', \beta)$ cancel in pairs, and only $\bigoplus_{\beta} s(2q + 2\beta)$ remains, where $2q + 2\beta$ is outside the box if and only if the coarse cell $q + \beta$ is. The identity for $\mathsf{Up}$ holds as well: a target term that is nonzero at a cell with an odd coordinate needs the two offsets to be $0$ and $\pm 1$ in that coordinate, both intermediate cells lie in the box, and the cross terms again cancel in pairs. The second-order identity $\Pi_{\mathsf{Dec}} \circ \Phi_B^{\,2} = \Phi_B \circ \Pi_{\mathsf{Dec}}$ then holds on the same boxes, since its derivation uses only the identity above and linearity. Applying the identity level by level requires every side to be odd before each coarsening; $k$ levels need $N \equiv 2^k - 1 \pmod{2^k}$. The identities can fail in the following cases, and every failing neighborhood has a single-cell counterexample (`NUM`): for even $N$ the walls on the two sides cannot both be aligned (for $N = 4$ and $B = \{-1, +1\}$, `8` of the `16` states fail); two-sided neighborhoods with an offset $\pm 2$ (for $d = 1$ and $N = 7, 15$, exactly `15` of the `31` non-empty subsets of $\{-2, \dots, 2\}$ satisfy the $\mathsf{Dec}$ identity: the `7` non-empty subsets of $\{-1, 0, 1\}$ and all one-sided neighborhoods); under hard walls $\mathsf{Par}$ works only for one-sided neighborhoods ($d = 1$, $N = 4, 6, 8$: `13` of `31`); and level-by-level application fails when some level has even side ($N = 5, 9$ fail for two levels, $N = 7, 11, 15$ hold for two levels, $N = 15$ holds for three).

     `NUM`: on tori, for $d = 1$ and $n = 4, 6, \dots, 12, 16$, exhaustively over all states, the $\mathsf{Dec}$ and $\mathsf{Par}$ identities hold for all `31` non-empty subsets of $\{-2, \dots, 2\}$; the `511` neighborhoods for $d = 2$ and the `205` for $d = 3$, tested on all single-cell states plus `2,000` random states, all pass; the identities at scale $2^k$ (for $d = 1$, $n = 16$ with $k = 2, 3$, and for $d = 3$, $n = 8$ with $k = 2$) pass as well; there are `0` failures. The $\mathsf{Up}$ identity, compared cell by cell (with $0$ required on cells with an odd coordinate): for $d = 1$ and $n = 8, 12, 16$, exhaustively over all coarse states, `31 / 31`; for $d = 2$, $n = 8$, `511 / 511`; for $d = 3$, $n = 8$, `53 / 53`. The second-order identity is checked exhaustively over all $2^{2n}$ pairs for $d = 1$ and $n = 4, 6, 8$, and otherwise on single-cell pairs plus `2,000` random pairs, with `0` failures. Under hard walls, the $\mathsf{Dec}$ identity: for $d = 2$, all `511` non-empty subsets of $\{-1, 0, 1\}^2$ pass for $N = 3, 5, 7$ (exhaustively over all states for $N = 3, 5$); for $d = 3$ and $N = 3, 5, 7$, the six-neighborhood, the six-neighborhood with the origin, the $26$-neighborhood with and without the origin, and `200` random subsets all pass (single-cell states plus `2,000` random states). The $\mathsf{Up}$ identity: for $d = 1$ and $N = 5, 7, 9, 15$, exhaustively, exactly the same `15` of the `31` non-empty subsets pass, and the `16` that fail are all neighborhoods with offsets on both sides including $\pm 2$; for $d = 2$ and $N = 5, 7$, exhaustively, `511 / 511`; for $d = 3$ and $N = 5$, exhaustively, `52 / 52`. The second-order identity: for $d = 1$ and $N = 3, 5, 7$, exhaustively over all pairs $(p, q)$, all `7` non-empty subsets of $\{-1, 0, 1\}$ pass; for $d = 2$ and $N = 5$, `21` neighborhoods (the four-neighborhood, $\{-1, 0, 1\}^2$ and random subsets) pass on all single-cell pairs plus `2,000` random pairs. As a control, on tori with XOR replaced by OR and $\mathsf{Par}$ replaced by an OR over each block: for $d = 1$ and $n = 8, 12$, exactly the `15` intervals among the `31` non-empty subsets pass; for $d = 2$ and $n = 8$, exactly the `36` boxes among the `511`; for $d = 3$ and $n = 8$, the six-neighborhood, the six-neighborhood with the origin, the $26$-neighborhood, $\{0, e_1, e_2, e_3\}$ and `200` random subsets all fail, while $\{-1, 0, 1\}^3$ passes.
   - **Reversible coarse–fine interfaces (`manual derivation` / `NUM`)**: For reversible lattice gases with collisions the difficulty concentrates at the interface between the fine and the coarse region. Model it as a reversible automaton whose memory $q$ takes values in a finite set $Q$: in each coarse tick it receives $K_f = 2^d K_c$ bits from the fine side and $K_c$ bits from the coarse side, and sends the same number of bits back to each side; fine and coarse particles have mass $1$ and $\mu$. Where probabilities occur, the inflow bits are independent and equal $1$ with probability $\rho_f$ on the fine side and $\rho_c$ on the coarse side; with inflow on the fine side only, write $\rho = \rho_f$. The conclusions are as follows, numbered as in [Appendix S.19](appendix-s-s19-reversible-coarse-fine-interfaces.md#sec-appendix-s-19), which gives the full statements, derivations and checks; none of these derivations is formalized, and none is counted as Lean-verified.

     1. **Information must be reflected**: for fixed initial memory and zero coarse-side inflow there are at least $2^{(K_f - K_c)n}/\lvert Q\rvert$ distinct reflected sequences within $n$ coarse ticks; no reversible interface has a reflection independent of the inflow.
     2. **Mass and normal momentum**: a reversible interface with finite memory cannot conserve both; with one unbounded momentum counter added it can, and for zero coarse-side inflow the counter grows at exactly twice the rate of the reflected mass.
     3. **Block swap**: for $K_c = 1$ and $\mu = K_f$, exchanging a full block of fine particles with one coarse particle is a reversible mass-conserving construction; for zero coarse-side inflow its transmitted share of mass is $\rho^{K_f - 1}$, the maximum among mass-conserving reversible interfaces without additional memory.
     4. **Transmission capacity**: for zero coarse-side inflow, the long-run transmitted share of a reversible mass-conserving interface with finite memory is at most the value $t^\ast(\rho)$ determined by an entropy–mass inequality; for rational $\mu$ it can come arbitrarily close to it, and for irrational $\mu$ the share tends to $0$.
     5. **Equilibrium densities**: in a closed system, every invariant independent-occupation measure of a reversible mass-conserving interface with finite memory and unbounded net transmission satisfies $\rho_c/(1-\rho_c) = \bigl(\rho_f/(1-\rho_f)\bigr)^{\mu}$; when each side has a single empty state, then unless a coarse cell has in every mass exactly as many states as the $2^d$ fine cells it replaces taken together, the equilibrium mass densities on the two sides agree for at most finitely many values of the density parameter $z$, so reversible coarsening saves no bits.
     6. **Inflow on both sides**: write $\Delta = \ln\frac{\rho_f}{1-\rho_f} - \frac{1}{\mu}\ln\frac{\rho_c}{1-\rho_c}$. The expected net flow over $n$ ticks times $\Delta$ equals the relative entropy of the outflow with respect to the inflow distribution plus a bounded term; so the long-run net flow $J$ of a mass-conserving interface can only follow the sign of $\Delta$ and lies between $0$ and the two-way transport capacity $J^\ast$ (for rational $\mu$ it can come arbitrarily close to $J^\ast$), and the long-run force equals $2(K_f\rho_f - \mu K_c\rho_c - J)$, in general nonzero at $\Delta = 0$.
     7. **Movable interfaces**: let there be $L$ slots, $x$ of them stored fine, and let $r(z)$ be the ratio of the mass-counting generating functions of a slot stored fine and stored coarse. A mass-conserving closed system has an invariant measure with $P(x) \propto r(z)^x$; when the coarse state set injects into the fine one in a mass-preserving way but not surjectively, $r(z) > 1$ and the fine format dominates at every density. Expected motion against the pressure difference of the two phases must, beyond a bound $B_n$, be paid for by mass flow along the chemical-potential difference. The canonical re-encoding, whose interface position follows the data, adds no reflection to that of the fine dynamics, at the price of saving neither alphabet nor clock.
     8. **Speed of advance and reflection** (the choice of window is `MODEL`): when the fine gas only streams, the coarse region is autonomous, the inflow is unrestricted and the interface advances on a fixed schedule at rational speed $v \in [0, 1]$, the minimum reflection rate is exactly $\max\bigl\{0, \frac{(K_f - K_c)(1 - v) - s_f v}{1 + v}\bigr\}$ bits per tick, where $s_f$ is the number of rest and transverse bits of a fine slot; the minimum rates for restricted inflow or a retreating interface are also given in that item.
     9. **Fluctuation and approach of the position** (opening the two ends is `MODEL`): for $r = r(z) > 1$, a given initial position and equilibrium weights on the slots and the memory, the expected number of coarsened slots in a closed system is at most $r/(r-1)^2$ for every rule and every number of steps; with open ends, a gas without collisions and the rule used in that item, the total variation distance of the position distribution from $P(x) \propto r^x$ is multiplied by exactly $r^{-(L+1)}$ every $2(L+1)$ steps; with the conditional mirror added, this reduction fails.

   The epigraph says that "each level of spatial zoom-in naturally doubles the local causal clock rate". Under the six-neighbor step this holds when a two-block window is compared directly with its $k$-th refinement (take $b = 2^k$ above); between two adjacent intermediate levels, the coarser one already has four or more blocks per axis, and only the one-way inclusion survives, and in three dimensions without walls the coarse level is at most one coarse tick late. Keeping the equality at every level requires a box-shaped neighborhood as the local step; among box-shaped neighborhoods containing the six-neighborhood, the smallest is the king step (see the item "Which neighborhoods have an exact commutation law" above, and [@rem-ch39-scale-exact-local-rules] in [§39.16.1](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#sec-ch39-46-1)).

The cooperation between several source blocks admits a sharp quantitative estimate. Allow a finite rectangular block grid with different margins along different axes, translate the target block to coarse coordinate zero, and suppose the initial lit sites are exactly the union of a nonempty family $S$ of whole source blocks. The grid is wall-free, and one fine step preserves lit sites and lights their face neighbors within the grid. Let $D$ be the nearest coarse Manhattan distance from the target to $S$, $F$ the first fine tick at which the target is full, and $k$ the number of axes on which the target has at least one block on both sides. The block side length is $b\ge 1$.

::: {.theorem #thm-ch38-cooperative-fill-time-bounds lean="D5/S3/Combinatorics/Polycubes/CooperativeFillTime.actual_bounds" title="Sharp cooperative fill-time bounds"}
The target satisfies

$$
bD-\min(k,D)\lfloor b/2\rfloor\;\le\;F\;\le\;bD.
$$

In particular $0\le bD-F\le\min(d,D)\lfloor b/2\rfloor$ in dimension $d$.
:::

::: {.proof}
In a wall-free rectangle, changing one coordinate at a time towards a source site gives a shortest path that stays within the grid. Translate a target voxel to coordinates $t_j\in\{0,\ldots,b-1\}$. The distance to an inflated source block with coarse displacement $s$ is the sum over coordinates of $b|s_j|$ minus an offset. The offset is $t_j$ for $s_j>0$, $b-1-t_j$ for $s_j<0$, and zero for $s_j=0$. Therefore a nearest source block reaches the entire target within $bD$ ticks.

For the lower bound, probe one target voxel. On a two-sided axis use the middle coordinate $\lfloor b/2\rfloor$, on a one-sided axis the endpoint farthest from the side with potential sources. The latter contributes zero offset. A source of coarse distance $L$ can save at most $\min(k,L)\lfloor b/2\rfloor$, since at most $\min(k,L)$ two-sided axes have nonzero displacement. The lower estimate $bL-\min(k,L)\lfloor b/2\rfloor$ is nondecreasing in $L\ge D$. No source reaches this probe earlier than the stated lower bound. Lean checks the connection to the actual recursive fine-step dynamics.
:::

The [reflected source theorem](lean:D5/S3/Combinatorics/Polycubes/CooperativeFillTime.reflected_fill_iff) proves an exact fill time for a set of sources with prescribed magnitudes $a_j\ge 0$ of the coarse displacements and every independent choice of their signs. When the target has at least $a_j$ blocks on each side of axis $j$, put $A=\sum_j a_j$ and let $r$ count the positive $a_j$. Its exact time is $F=bA-r\lfloor b/2\rfloor$. Indeed, signs can be chosen separately at each voxel to save $\max(t_j,b-1-t_j)$ per active axis. The minimum of this saving over each voxel coordinate is $\lfloor b/2\rfloor$. The [attainment theorem](lean:D5/S3/Combinatorics/Polycubes/CooperativeFillTime.actual_sharp) works in positive dimension $d\ge 1$. For $D>0$ it sets $r=\min(d,D)$, assigns $D-r+1$ to the first axis, one to each of the following $r-1$ axes, and zero to the rest. For $D=0$ every magnitude is zero. If both margins along each axis fit its assigned magnitude, the construction attains $F=bD-r\lfloor b/2\rfloor$. For example, the four-corner source family in the $3\times3$ grid has magnitudes $(1,1)$ and $F=2b-2\lfloor b/2\rfloor$, so $F=b$ at even widths and $b+1$ at odd widths.

At an outer corner $k=0$, hence $F=bD$ in any dimension, recovering the two-block-per-axis case for nonempty sources. Wall masks and initial states containing partially occupied source blocks are outside this theorem's assumptions. The distance-transform viewpoint is standard (Meijster, Roerdink and Hesselink, [*A General Algorithm for Computing Distance Transforms in Linear Time*](https://doi.org/10.1007/0-306-47025-X_36), §§1, 3); the inequalities and attainment above concern cooperative full-block filling under this book's specified update.

---

The exact capacity of asymmetric margins depends on parity. For the same wall-free rectangular grid, write $L_i,R_i$ for the number of available blocks on each side of the target on axis $i$, and define

$$
c_i=\begin{cases}
\min(L_i,R_i),& L_i>0,\ R_i>0,\\
\max(L_i,R_i),&\text{otherwise},
\end{cases}
\qquad C=\sum_i c_i.
$$

::: {.theorem #thm-ch38-cooperative-fill-capacity lean="D5/S3/Combinatorics/Polycubes/BoundaryCapacity.capacity_criterion" title="Exact even-width capacity for attaining the timing bound"}
For every positive even block width $b$, there exists a whole-block source family with nearest distance $D$ attaining $F=bD-\min(k,D)(b/2)$ precisely when $D\le C$. For every positive width, including odd widths, $D\le C$ suffices to attain $F=bD-\min(k,D)\lfloor b/2\rfloor$.
:::

::: {.proof}
To construct such a family for $D\le C$, allocate $D$ integral units among the axes within the capacities $c_i$. If $D\le k$, use a single unit on each of $D$ bilateral axes. If $D>k$, allocate one unit to every bilateral axis and then allocate the remaining $D-k$ units among the residual capacities. Reflect the selected magnitudes independently on bilateral axes, and fix the available direction on one-sided axes. The nearest source distance is $D$, and every target voxel has a choice of reflected source saving at least $\lfloor b/2\rfloor$ on each active bilateral axis, in addition to any savings on other axes.

For necessity when $b=2h$, use the outward endpoint on one-sided axes and the middle coordinate $h$ or $h-1$ on bilateral axes according to which margin is smaller. If $D\le k$, then $D\le k\le C$. If $D>k$, reaching the probe at the lower threshold forces a source at distance exactly $D$ that saves $h$ on every bilateral axis. Each such saving requires the source to lie toward the smaller margin. Its displacement magnitude on each axis is therefore bounded by $c_i$, so the sum $D$ is at most $C$.

The full proof is checked by the Lean kernel.
:::

The [odd-width counterexample](lean:D5/S3/Combinatorics/Polycubes/BoundaryCapacity.odd_counterexample) uses the two source blocks $(2,-1)$ and $(-1,2)$ in a translated rectangular grid $[-1,2]^2$, width three and central target at zero. Now $D=3$, $k=C=2$, and the distances from target coordinate $(x,y)\in\{0,1,2\}^2$ to the two sources are $7-x+y$ and $7+x-y$. Their minimum attains its maximum $7$ on the diagonal. Hence $F=7=bD-k\lfloor b/2\rfloor$ although $D>C$.

For arbitrary positive width $b$, the optimum can be evaluated from the source directions that fit inside the rectangle. Write $B$ for the set of bilateral axes and $k=|B|$. A direction $\sigma\in\{-1,+1\}^{B}$ has capacity

$$
T(\sigma)=\sum_{i\notin B}\max(L_i,R_i)+\sum_{i\in B}\begin{cases}R_i,&\sigma_i=+1,\\L_i,&\sigma_i=-1.\end{cases}
$$

It is feasible at distance $D$ when $T(\sigma)\ge D$. At a target fine coordinate $t_i\in\{0,\ldots,b-1\}$, let $s_i(+1,t_i)=t_i$ and $s_i(-1,t_i)=b-1-t_i$.

::: {.theorem #thm-ch38-cooperative-fill-timing-criterion lean="D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.timing_criterion" title="Exact feasible full-block timing"}
If $D\ge k$, there is an admissible whole-block source family at nearest distance $D$ filling the target by tick $n$ if and only if every bilateral probe $t$ admits a feasible direction $\sigma$ satisfying $bD\le n+\sum_{i\in B}s_i(\sigma_i,t_i)$.
:::

For reachable $D\ge k$, the optimal first full tick is therefore $bD-\min_t\max_{\sigma:T(\sigma)\ge D}\sum_{i\in B}s_i(\sigma_i,t_i)$. If no direction is feasible, no configuration has nearest distance $D$. For $D<k$, the capacity theorem already attains the lower bound because every bilateral axis contributes at least one unit of capacity. The necessity uses probes at the outward endpoint on each one-sided axis, where every allowed source saves zero on that axis. For sufficiency, give every bilateral axis one unit in its selected direction and distribute $D-k$ remaining units within the residual capacities. Take the full shell of admissible source blocks at distance $D$ as the initial source family.

For odd $b=2h+1$ and $D\ge k$, put $x_i=t_i-h$. The [odd-width attainment criterion](lean:D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.probe_criterion) says that the lower bound $bD-kh$ is attained precisely when every integer $x\in[-h,h]^B$ has a feasible $\sigma$ with $\sum_{i\in B}\sigma_i x_i\ge0$. A [complementary feasible pair](lean:D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.complementary_criterion) always suffices, since the two dot products sum to zero. If $h\ge |R_i-L_i|$ on every bilateral axis, then it is also necessary. Probe at $x_i=L_i-R_i$. Any feasible $\sigma$ that reaches this probe satisfies $T(-\sigma)\ge T(\sigma)\ge D$.

The [sharp half-width family](lean:D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.family_attainment) has $m+1$ bilateral axes for $m\ge3$, all left margins one, right margins $(m,2,\ldots,2)$, and $D=2m+1$. The complementary capacities sum to $4m+1<2D$, yet the lower bound is attained exactly for $h<m-1$. For the small half-widths, use the direction positive on all last $m$ axes and negative on the first, together with the $m$ directions positive on the first and one last axis. If all these directions missed an integer probe, write $y_i=-x_i$ and $H=\sum_{j\ge1} y_j$. Then $H-y_0\ge1$ and $y_0+2y_j-H\ge1$ for each $j$. Summing forces $y_0\ge m-1$. At $m=3$ the width-three example attains the bound at tick $17$ despite having no complementary feasible pair. The sign family here is a weighted threshold family (Johan Håstad, [*On the Size of Weights for Threshold Gates*](https://www.csc.kth.se/~johanh/threshweights.pdf), §1). The claim concerns this particular finite Manhattan model with full source blocks and no walls.

The sign criterion also determines how optimal timing scales with refinement. Fix the coarse rectangle, target, and reachable nearest source distance $D\ge k$. Let $Q=\operatorname{conv}\{\sigma:T(\sigma)\ge D\}\subseteq\mathbb{R}^k$ and define its distance from zero in the $L^1$ norm by

$$
\delta=\min_{v\in Q}\sum_{i\in B}|v_i|,\qquad \rho=D-\frac{k}{2}+\frac{\delta}{2}.
$$

The [origin criterion](lean:D5/S3/Combinatorics/Polycubes/ConvexFillRate.complementary_iff_origin) identifies exactly when $\delta=0$ in this margin-threshold family. If a feasible complementary pair exists, its midpoint is zero. Otherwise every feasible direction has $T(\sigma)-T(-\sigma)\ge1$, so the linear functional $\sigma\mapsto\sum_i (R_i-L_i)\sigma_i$ is at least one throughout $Q$ and excludes the origin.

::: {.theorem #thm-ch38-cooperative-fill-convex-rate lean="D5/S3/Combinatorics/Polycubes/ConvexFillRate.optimal_fill_rate" title="Optimal fine-grid timing at growing block width"}
For every positive integer block width $b$, let $F_b$ be the least first full-target tick achievable by an admissible whole-source-block configuration at nearest coarse distance $D$. Then

$$
b\rho-\frac{\delta}{2}\le F_b\le b\rho+\frac{k-\delta}{2},\qquad \lim_{b\to\infty}\frac{F_b}{b}=\rho.
$$
:::

::: {.proof}
Use the doubled centered probe coordinate $z_i=2t_i-(b-1)$ and write $r=b-1$. The sum of bilateral savings of direction $\sigma$ is $(kr+\sigma\cdot z)/2$. For every allowed probe some feasible sign satisfies $\sigma\cdot z\ge-r\delta$, since any point of $Q$ of minimum $L^1$ norm satisfies that inequality and is a convex combination of feasible signs. Conversely, separate $Q$ from the open $L^1$ ball of radius $\delta$ when $\delta>0$. Normalize the separating functional so each coefficient has magnitude at most one and its value on $Q$ is at least $\delta$ (Boyd and Vandenberghe, [*Convex Optimization*](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf), §2.5.1). The negative functional scaled by $r$ can be rounded into the probe grid with coordinate error at most one. At that probe every feasible dot product is at most $-r\delta+k$. If $\delta=0$, the continuous centered point zero gives the same rounding bound. Substituting these two estimates into the exact timing criterion gives the stated interval. Its width is $k/2$ ticks, independent of $b$, so division by $b$ gives the limit.

The full proof is checked by the Lean kernel.
:::

Thus the loss of advance when a complementary pair is absent grows linearly with fine resolution, even though small odd widths can still attain the universal lower threshold. The limit holds with $D,L,R$ fixed; changing the coarse geometry with $b$, wall masks, and partial initial source occupancy are outside these hypotheses.

The asymmetric family above also has an exact parity correction to the convex rate. Keep its margins and $D=2m+1$, and put $r=b-1$.

::: {.theorem #thm-ch38-cooperative-fill-family-parity lean="D5/S3/Combinatorics/Polycubes/FamilyFillParity.family_exact_tick" title="Exact parity correction for the asymmetric margin family"}
For each integer $m\ge3$ and each positive integer width $b$, set $F=b(2m+1)-((m+1)r-p)/2$. Within the fixed margins above, some admissible whole-block source family at nearest coarse Manhattan distance exactly $D=2m+1$ fills the target by tick $F$. If any such family fills the target by tick $n$, then $F\le n$. Define the numerical offset $p$ by

$$
p=\begin{cases}
2\lfloor h/(m-1)\rfloor,&r=2h,\\
r+2-m,&r\text{ odd},\ r<m-2,\\
1+2\left\lfloor\dfrac{r-(m-1)}{2(m-1)}\right\rfloor,&r\text{ odd},\ r\ge m-2,\ m\text{ even},\\
2\left\lfloor\dfrac{r-(m-2)}{2(m-1)}\right\rfloor,&r\text{ odd},\ r\ge m-2,\ m\text{ odd}.
\end{cases}
$$

:::

In the doubled centered coordinates $y_i=r-2t_i$, a grid lemma in the Lean proof identifies the numerical offset $p$ with the largest over probes of the smallest dot product with a feasible sign. At each width every dot product has parity $(m+1)r\bmod 2$. At small even widths, $p$ can be negative. [Grid lemma](https://github.com/the-omega-institute/trureturing/blob/ed7705139e2027b78d8804afbffca46c0d5c41bc/D5/S3/Combinatorics/Polycubes/FamilyFillParity.lean#L452)

The direction negative on the first axis and positive on all others, together with the $m$ directions positive on the first axis and on one other axis, constrains each probe. At small odd $r$, if any tail coordinate is negative, a feasible direction takes the positive sign on the first axis and exactly those tail coordinates. This gives the bound in that case. A probe with equal tail coordinates attains the bound in each case. For odd width the excess above the universal lower tick is exactly $\lfloor h/(m-1)\rfloor$, so the previous strict cutoff $h<m-1$ follows. For example, the family with $m=3$ needs $17$ ticks at width three and $28$ ticks at width five.

A manual derivation gives the $L^1$ distance $\delta=1/(m-1)$ from the origin to the convex hull for this family. The functional with first coefficient $1$ and remaining coefficients $1/(m-1)$ gives a uniform lower bound of $1/(m-1)$ on feasible directions. For equality, mix the direction negative on the first axis with the mean of the $m$ directions positive on the first axis and on a single remaining axis, giving the former weight $(m-2)/(2(m-1))$. The mixture is $(1/(m-1),0,\ldots,0)$. This matches the limiting slope obtained from the finite formula. The four cases apply to these fixed margins in the wall-free whole-block model.

Let $P(r)$ be the maximum, over the radius-$r$ parity grid, of the minimum dot product against feasible directions. An ordered subset of this grid contains a maximizing probe. For the ordered-probe theorem, use positive signs for source choices on the larger-margin side, with the right side chosen on ties. Order the bilateral axes by increasing absolute margin gap $w_i=|R_i-L_i|$, with any fixed order among ties. If the fine probe index is $t_i$, its score coordinate is $y_i=r-2t_i$ when $R_i\ge L_i$ and $y_i=2t_i-r$ otherwise.

::: {.theorem #thm-ch38-cooperative-fill-ordered-probe lean="D5/S3/Combinatorics/Polycubes/OrderedFillProbe.ordered_fill_probe" title="A probe ordered by margin gap attains the exact fill score"}
In the fixed wall-free model with whole source blocks, let $D\ge k$ be the nearest coarse distance, with $k$ bilateral axes, and suppose a feasible direction exists. At every natural radius $r$, a parity-grid probe attains $P(r)$ with centered score coordinates $0\le y_1\le\cdots\le y_k$. If $M$ is this probe's minimum dot product against the feasible directions, then some admissible set of whole source blocks inside the rectangle has nearest coarse distance exactly $D$ and fills the target at width $r+1$ by nonnegative integer tick $n$ exactly when $2(r+1)D+M\le 2n+kr$.
:::

::: {.proof}
In the oriented coordinates, feasibility means that the dot product of the margin gaps and direction signs meets a fixed threshold. Reflecting a negative coordinate or exchanging an out-of-order pair preserves or increases the minimum dot product. If an exchange decreases a direction's dot product, moving its positive sign to the later axis, whose gap is at least as large, at the original probe keeps the direction feasible and matches the new dot product. Among optimal probes, maximize the sum of coordinates weighted by strictly increasing positive position weights. This rules out negative entries and inversions.

The full proof is checked by the Lean kernel.
:::

The ordering result applies to reachable rectangles with or without complementary directions. Within a class of equal gaps, the next question is how close the optimal coordinates can be.

::: {.theorem #thm-ch38-cooperative-fill-balanced-probe lean="D5/S3/Combinatorics/Polycubes/BalancedFillProbe.balanced_fill_probe" title="Optimal probes balance axes with equal margin gaps"}
In the wall-free rectangular model above with whole source blocks, a feasible direction, and $D\ge k$, fix any nondecreasing order of the bilateral margin gaps. At each natural radius $r$, there is a nonnegative nondecreasing probe attaining $P(r)$ with $|y_i-y_j|\le 2$ whenever $w_i=w_j$. Its minimum score $M$ gives the same exact threshold $2(r+1)D+M\le 2n+kr$ for the existence of an admissible source family at nearest coarse distance exactly $D$ that fills by tick $n$.
:::

::: {.proof}
Among nonnegative, nondecreasing probes that maximize the score, choose one with the least sum of squared indices in the aligned coordinates. On equal-gap axes whose score coordinates differ by more than two, add two to the smaller and subtract two from the larger. Choose the last occurrence of the smaller level and the first occurrence of the larger level, so neither move breaks the order. Swapping the two aligned direction signs preserves feasibility. Any sign whose score decreases under the move has an exchanged sign with a score at the original probe at most the new score. Thus the minimum cannot fall, while the sum of squares strictly decreases.

The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch38-cooperative-fill-balanced-sharp lean="D5/S3/Combinatorics/Polycubes/BalancedFillProbe.result" title="Equality on tied axes can miss the optimum"}
For a reachable rectangle with $D\ge k$, requiring equal coordinates within every margin-gap class can reduce the maximum score over the full parity grid.
:::

::: {.proof}
Take the radius-two rectangle with left margins $(1,1,1,1)$, right margins $(2,2,3,3)$, and nearest distance $D=8$. The direction with just the two heavier signs positive bounds the score by $4-y_0-y_1$. The two directions with both lighter signs and exactly one heavier sign positive have average dot product $y_0+y_1$, another upper bound. Their minimum is at most two, and the probe $(0,2,2,2)$ has minimum dot product exactly two. If the two lighter coordinates agree, their sum is a multiple of four and the bound drops to at most zero. The zero probe attains that restricted score.

The full proof is checked by the Lean kernel.
:::

A manual derivation of the first tick uses width three. Substituting the unrestricted score into the exact timing inequality gives $50\le 2n+8$. Thus some admissible whole-source configuration with nearest distance eight fills by tick $n$ exactly when $n\ge 21$. Inserting the restricted score zero instead would give twenty.

For example, take $L=(1,3,0)$, $R=(3,1,4)$ and $D=9$. The first two axes are bilateral and each has gap two. The third has one-sided capacity four. The feasible bilateral direction must choose the larger margin on both axes, since choosing a smaller one lowers total capacity to at most eight. At radius one the aligned score probe $(1,1)$ gives $M=2$. The exact inequality at width two is $38\le 2n+2$, so the first full-coverage tick is 18.

When every bilateral axis has the same absolute margin gap, the grid score only depends on the least number of axes that must point toward their larger margins in a feasible direction. Here $q$ denotes the minimum number of positive signs in one feasible aligned direction. A positive sign still chooses the larger margin, with ties oriented as before. Let $g$ be the common gap and $H$ twice the nearest distance minus the baseline capacity. The baseline sums both margins on bilateral axes and twice the available margin on one-sided axes. Then $q$ is the least $j$ from zero to $k$ with $g(2j-k)\ge H$.

::: {.theorem #thm-ch38-cooperative-fill-uniform-margin lean="D5/S3/Combinatorics/Polycubes/UniformMarginFill.uniform_margin_profile" title="Exact fill times at a uniform margin gap"}
In the same rectangular whole-block model, suppose $D\ge k$, a feasible direction exists, and the $k$ bilateral axes have a common absolute margin gap. Put $r=b-1$, $p=r\bmod 2$ and $c=2q-k$. The exact grid score is $P(r)=cr$ if $c\ge0$ and $P(r)=cp$ if $c<0$. The first tick at width $b$ is $bD-(k-q)r$ in the first case and $bD-k\lfloor r/2\rfloor-(k-q)p$ in the second. At any starting width $B\ge1$, a natural-number shift $s$ gives the same tick gain at every width $b\ge B$ exactly when the gain is $(D-k+q)s$ for $c\ge0$, or $s$ is even and the gain is $(2D-k)s/2$ for $c<0$. In particular, shift zero gives gain zero.
:::

::: {.proof}
An aligned direction is feasible by a threshold on its number of positive signs. At a nonnegative ordered optimal probe, take the feasible direction positive on just the first $q$ coordinates. Use the first suffix coordinate as a separating value, or use $r$ when the suffix is empty. At that value, its score is at most $c$ times that value, which lies between $p$ and $r$. The upper bound is attained by taking every aligned score coordinate equal to $r$ for $c\ge0$ or $p$ for $c<0$. An aligned fine index is $r-t_i$ on a right-oriented axis and $t_i$ on a left-oriented axis. The corresponding indices are $r$ and $\lfloor(r+1)/2\rfloor$. The exact timing inequality then gives the first tick. For $c<0$ the two successive increments alternate between $D-k+q$ and $D-q$, so odd shifts give different gains at the two parities.

The full proof is checked by the Lean kernel.
:::

For an empty bilateral set the grid has only the empty probe, $q=0$ and $F_b=bD$. For zero gap on a nonempty bilateral set, reachability implies that all aligned directions are feasible and $q=0$. The constant-probe conclusion uses the single-gap hypothesis. With several gap classes, the four-axis example above shows that imposing equality even within each class can lose the maximum.

With several margin gaps, the worst-direction calculation can still use just the positive-sign count in each group. Group the bilateral axes by increasing absolute gap. In group $j$ write $g_j,m_j,a_j,l_j$ for its gap, size, lowest aligned coordinate, and number of low coordinates. A balanced probe has $a_j$ on the first $l_j$ axes and $a_j+2$ on the rest. Require $1\le l_j\le m_j$. Each level used must lie in $\{r\bmod 2,r\bmod 2+2,\ldots,r\}$, and the largest coordinate in one group must be at most the smallest in the next.

::: {.theorem #thm-ch38-cooperative-fill-gap-count lean="D5/S3/Combinatorics/Polycubes/MultiGapFill.multi_gap_fill" title="Exact count recurrence for several margin gaps"}
Keep the reachable rectangular whole-block model and assume $D\ge k$. Let $H$ be twice the nearest distance minus the baseline capacity defined above, and set $T=\max\{0,\lceil(H+\sum_j g_jm_j)/2\rceil\}$. For a fixed admissible probe profile, choosing $p$ positive signs in group $j$ has minimum contribution

$$
c_j(p)=(2p-m_j)a_j+4\max\{0,p-l_j\}-2(m_j-l_j).
$$

Start at $t=T$. In each group take the minimum over counts $0\le p\le m_j$. Each candidate adds $c_j(p)$ to the minimum for the later groups at demand $\max\{0,t-g_jp\}$. An empty tail returns zero at zero demand and is unreachable otherwise. The largest recurrence value over all admissible profiles is exactly $P(r)$. Width $r+1$ can fill by tick $n$ exactly when every profile value $v$ satisfies $2(r+1)D+v\le 2n+kr$. Before imposing the threshold, there are $\prod_j(m_j+1)\le 2^k$ count choices, with strict inequality whenever some group contains at least two axes.
:::

Swapping signs within a group preserves capacity. Assigning positive signs to the smallest coordinates attains each group minimum, so an actual direction attains the cost of every count tuple that meets the capacity threshold. The balance theorem supplies a profile attaining the original maximum, and every profile expands to a probe on the original grid. With no bilateral axes the empty choice scores zero. The recurrence also allows zero-gap groups. At a fixed profile the demand stays at most $T$, so equal remaining demands can share computation. Maximizing over the probe profiles remains a separate step. [Algorithm 1 of Staudacher, Wagner and Filipp](https://www.econstor.eu/bitstream/10419/257583/1/games-13-00006-v2.pdf#page=7) uses a related take-or-skip capacity update to count coalitions.[^weighted-voting-capacity-update]

[^weighted-voting-capacity-update]: Jochen Staudacher, Felix Wagner, and Jan Filipp. 2022. “Dynamic Programming for Computing Power Indices for Weighted Voting Games with Precoalitions.” *Games* 13 (1), article 6. [10.3390/g13010006](https://doi.org/10.3390/g13010006).

The recurrence for a fixed probe can reuse neighboring capacity states. Its group cost has two affine ranges, separated by the lower-level count. For a positive gap, group the remaining demands by their residues modulo that gap. After subtracting an affine term, the nonsaturated counts ask for the minimum over a moving window of the tail row. The saturated counts share the tail at zero demand, so their least permitted count suffices.

::: {.theorem #thm-ch38-cooperative-fill-cost-table lean="D5/S3/Combinatorics/Polycubes/RemainderFillCost.fastCosts_spec" title="Exact fixed-probe cost table by sliding minima"}
For $N$ classes with nonnegative lower coordinates and lower counts at most their class sizes, the cost table has $T+1$ slots. At every demand $0\le t\le T$, the slot stores the same minimum cost or unreachable result as the class recurrence. With a positive gap, each nonempty affine interval uses a forward and a backward block scan in each residue row. For one fixed probe profile, the table-pass and initialization model counts at most $(9N+1)(T+1)$ visits to demand positions.
:::

A clipped window takes a prefix minimum from its last block and, when the window crosses a block boundary, a suffix minimum from the preceding block. The two scans and combination passes use a bounded number of arithmetic operations per position visit. Zero gap keeps the same demand and chooses count zero. The count excludes the residue directory, which has at most $T+1$ entries per class. It also excludes the search over probe profiles, integer bit complexity and measured running time. [Lemire, §2](https://arxiv.org/pdf/cs/0610046v5#page=3) describes the ordinary-window block scans due to van Herk and Gil–Werman.[^running-minimum-literature]

[^running-minimum-literature]: Daniel Lemire. 2006. “Streaming Maximum-Minimum Filter Using No More than Three Comparisons per Element.” [arXiv:cs/0610046v5](https://arxiv.org/abs/cs/0610046v5).

The outer maximum can be evaluated directly when one feasible count vector minimizes the number of positive signs in every suffix of the gap classes. Keep the class sizes $m_j$, gaps $g_j$, and demand $T$ from above. Number the $n$ classes from zero. A feasible vector $p$ satisfies $0\le p_j\le m_j$ and $\sum_j g_jp_j\ge T$.

::: {.theorem #thm-ch38-cooperative-fill-common-suffix lean="D5/S3/Combinatorics/Polycubes/CommonSuffixFill.common_suffix_fill" title="Exact probe from common suffix minima"}
Assume the rectangular whole-block model is reachable and the nearest distance satisfies $D\ge k$. For each boundary $j=0,\ldots,n$, let $u_j$ be the least number of positive signs from class $j$ onward among feasible vectors, including $u_n=0$. To test $u_j\le c$, take all axes before the boundary and the $c$ heaviest suffix axes, or the entire suffix if it has fewer than $c$ axes, then check whether their total gap reaches $T$. The differences $p_j^*=u_j-u_{j+1}$ satisfy $0\le p_j^*\le m_j$. A feasible vector attains every $u_j$ exactly when $p^*$ is feasible.

If $p^*$ is feasible, set $S_j=2u_j-\sum_{i\ge j}m_i$ and take a class boundary $a$ maximizing $S_j$. At each radius $r$, write $\varepsilon=r\bmod 2$ for the parity remainder. The exact score of the original grid is
$$
P(r)=\varepsilon S_0+(r-\varepsilon)S_a.
$$
An actual fine-grid probe attains this score with aligned coordinates $\varepsilon$ before boundary $a$ and $r$ from there on. Width $r+1$ fills by tick $t$ exactly when $2(r+1)D+P(r)\le 2t+kr$.
:::

Place the $p_j^*$ positive signs of each class at its smallest coordinates. The resulting feasible direction minimizes the suffix count at every individual axis boundary as well. Summation by parts expresses a nonnegative ordered probe's score using the suffix sign sums with nonnegative coordinate increments as coefficients. Positive signs come before negative signs within a class, so some class boundary maximizes the suffix sign sum. Concentrating the coordinate increase at that boundary attains the formula.

The common-witness test identifies when this derivation applies. For sizes $2,1$, gaps $1,2$, and demand $2$, the single heavy axis attains $u_0=1$, and the two lighter axes attain $u_1=0$. The resulting differences $(1,0)$ fail to meet the demand. The common-witness formula does not determine the maximum in this case. Reversing the order of the classes gives the prefix-count order used for complete simple games.[^complete-games-prefix-count]

[^complete-games-prefix-count]: Sascha Kurz and Nikolas Tautenhahn, “On Dedekind's Problem for Complete Simple Games,” §2. [arXiv:1001.3045](https://arxiv.org/html/1001.3045#S2).

The same capacity threshold also gives a smaller space in which to compute the [optimal fine-grid rate](#thm-ch38-cooperative-fill-convex-rate). Let $C$ be the convex hull of the integer count vectors $p$ satisfying $0\le p_j\le m_j$ and $\sum_j g_jp_j\ge T$. A point of $C$ records the expected counts of a mixture of feasible directions.

::: {.theorem #thm-ch38-cooperative-fill-class-count-rate lean="D5/S3/Combinatorics/Polycubes/ClassCountFillRate.compressed_fill_rate" title="Exact convex fill rate from gap-class counts"}
In the reachable wall-free rectangular whole-block model with $D\ge k$, group the bilateral axes by their aligned margin gaps. The class sizes are $m_j$. For the earliest attainable full-target tick $F_b$ at block width $b$, the minimum below is attained and
$$
\lim_{b\to\infty}\frac{F_b}{b}
=D-\frac{k}{2}+\frac{1}{2}\min_{q\in C}\sum_j|2q_j-m_j|.
$$
:::

::: {.proof}
Summing the aligned coordinates of a direction-hull point within each class gives totals $2q_j-m_j$ for some $q\in C$. The triangle inequality bounds the sum of their absolute values by the original $L^1$ norm. Conversely, realize each feasible integer count by signs and lift a convex combination of counts to the direction hull. Average the lift over permutations within each class.[^cooperative-fill-symmetry] The average stays in the hull and has constant coordinate $(2q_j-m_j)/m_j$ within class $j$, so the triangle inequality is an equality there. The two minima agree. Substitute the class minimum into the fine-grid rate.

The full proof is checked by the Lean kernel.
:::

The argument includes zero gaps. If there are no bilateral axes, the class sum is zero. For one bilateral axis with margins $1,3$ and $D=2$, the gap is $2$ and the demand is $1$. The only feasible integer count is $1$, so $C=\{1\}$ and the minimum is $1$. Relaxing the capacity inequality directly to real counts would admit $q=1/2$ and give zero. The convex hull formula gives the limiting rate. The finite-width maximum still depends on the probe grid.

[^cooperative-fill-symmetry]: Stephen Boyd and Lieven Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Exercise 4.4. [Author-hosted edition](https://web.stanford.edu/~boyd/cvxbook/).

A common witness is a sufficient condition for the all-radius formula. At even radii there is a weaker criterion for an optimal single class boundary. Write $\delta=\min_{q\in C}\sum_j|2q_j-m_j|$ and $M=\max_{0\le a\le n}S_a$, using the independent suffix minima $u_a$ even when their differences are infeasible.

::: {.theorem #thm-ch38-cooperative-fill-best-even-boundary lean="D5/S3/Combinatorics/Polycubes/EvenClassBoundaryFill.class_boundary_even_criterion" title="When one class boundary is optimal at every even radius"}
In the reachable wall-free rectangular whole-block model with $D\ge k$, the step at boundary $a$ has worst score $rS_a$ for every even radius $r$. Its aligned coordinates are $0$ before the boundary and $r$ from there on. This fixed boundary attains the full-grid maximum at every even radius exactly when $S_a=\delta$. In particular, the best boundary works at every even radius exactly when $M=\delta$. For every natural radius $r$ with $r(\delta-S_a)>k$, the full-grid score strictly exceeds the value $rS_a$.
:::

::: {.proof}
The probe's dot product depends only on the suffix total. The minimum of that linear functional is the same on the feasible signs and their convex hull. The class-count projection transports it, and lifting an integer count vector attaining $u_a$ gives the score $rS_a$. The convex hull of directions bounds the full-grid score above by $r\delta$. The exact tick identity and the uniform timing bound give $P(r)\ge r\delta-k$. Equality of $S_a$ and $\delta$ makes the realized step reach the upper bound. If $S_a<\delta$, the lower bound eventually exceeds $rS_a$ along the even radii.

The full proof is checked by the Lean kernel.
:::

For example, take margins $(1,1,1,1)$ and $(2,3,4,4)$ with $D=10$. The gaps are $(1,2,3)$ with class sizes $(1,1,2)$ and demand $6$. Their independent suffix minima are $(2,2,1,0)$, whose differences have capacity $5$. The feasible vectors $(0,0,2)$ and $(1,1,1)$ mix to $(1/2,1/2,3/2)$, with cost $1$. An attaining boundary step has score $r$ at even radius, proving the matching continuous lower bound. Thus $M=\delta=1$ without a common witness. The criterion applies to even radii.

The outer maximization can require several two-level classes at once. Consider radius ten with ten bilateral axes, left margins all one, right margins $(3,3,11,11,11,11,12,12,43,43)$ and nearest distance 108. The demand is 98 in the positive-gap sum. Number the axes from zero.

::: {.theorem #thm-ch38-cooperative-fill-one-split lean="D5/S3/Combinatorics/Polycubes/OneSplitFillProbe.result" title="One split class can miss the optimum"}
Even among nonnegative ordered probes, requiring all but one equal-gap class to be constant can reduce the best score.
:::

In this example the full-grid maximum is 12 and the restricted maximum is 10. For a positive index set $J$, write its score on the halved coordinates $x_i=y_i/2$ as $S_J=2\sum_{i\in J}x_i-\sum_i x_i$. To score above ten on the original grid, the probe must have $S_J\ge6$ on each feasible set. Use the four sets
$\{0,1,2,8,9\}$, $\{2,3,4,5,6,7,8\}$, $\{2,3,8,9\}$ and $\{0,1,2,3,4,6,7,8\}$.
The first two scores sum to $2(x_2+x_8)$, and the first alone is at most $10-2x_2$, since the coordinates are nondecreasing and at most five. Thus $x_2$ is one or two. If it is two, equality in the first bound forces the initial eight coordinates to be two and the last two to be five. The third score is then two. So $x_2=1$, both last coordinates are five, and the first two scores are six.

Put $a=x_0+x_1$. The first score gives $x_3+x_4+x_5+x_6+x_7=a+5$. The third requires $x_3\ge a$ and the fourth requires $x_5\le a$, so $x_3=x_4=x_5=a$. Then $x_6+x_7=5-2a$, and each is at least $a\ge1$. It follows that $a=1$, $(x_0,x_1)=(0,1)$ and $(x_6,x_7)=(1,2)$. Every score above ten therefore requires the two splits and is at most twelve.

The probe $y=(0,2,2,2,2,2,2,4,10,10)$ scores at least twelve on every feasible sign. The single-split probe $(0,0,0,0,0,0,4,6,10,10)$ scores at least ten. Both lower bounds follow by grouping the four gap-ten signs and the two gap-forty-two signs. The other axes have total gap weight 66, so every feasible set takes a gap-forty-two axis. With both heavy axes selected, the other positive axes must supply at least fourteen units of gap weight. In the first probe, selecting at most two units of probe coordinate from the other axes gives at most thirteen units of gap weight. With just one heavy axis selected, at most ten units of the other gap weights may be omitted, costing at most two of the other axes’ sixteen units of probe coordinate. In the second probe, a set with one heavy sign must take both gap-eleven signs, and both heavy signs alone supply enough score even with the other signs negative. Applying the exact timing inequality gives first tick 1144 at width eleven. Using only the restricted optimum would yield 1143.

At a single gap-class boundary, axes with gaps below the cutoff take the lower aligned coordinate, and the others take the radius. At odd radii the lowest nonnegative level is one. When the feasible positive sets have exactly two inclusion-minimal members, the loss from this restriction can be computed exactly. Removing any axis from an inclusion-minimal feasible set makes it infeasible.[^cooperative-fill-minimal-winning]

::: {.theorem #thm-ch38-cooperative-fill-odd-boundary lean="D5/S3/Combinatorics/Polycubes/OddClassBoundaryFill.odd_rectangle_cutoffs" title="The odd-radius boundary criterion for two minimal feasible sets"}
In the wall-free rectangular whole-block source model, suppose a positive set is feasible exactly when it contains $A$ or $B$, where $A$ and $B$ are incomparable by inclusion. Label them so that $|A\setminus B|\le |B\setminus A|$, and write $c=|A\cap B|$, $q=|B\setminus A|$ and $z=k-|A\cup B|$. This threshold family is reachable, $D>k$, and $|A\setminus B|=1$.

At every positive odd radius $r$, the full-grid optimum $P(r)$ and the single-boundary optimum $V(r)$ are

$$
\begin{aligned}
P(r)&=cr-z-\max\{q-r,(q-1)\bmod 2\},\\
V(r)&=cr-z-\min\{q-1,|q-r|\}.
\end{aligned}
$$

A single-boundary probe takes aligned coordinate $r$ on the axes whose gaps meet or exceed an integer cutoff, and one elsewhere, so equal gaps stay on the same side. Actual probes attain both optima, and $V(r)=P(r)$ exactly when $q\le 2$ or $r\le q+((q-1)\bmod 2)$.
:::

::: {.proof}
If both exclusive parts had at least two axes, swapping one exclusive axis from each set would make both sets infeasible. This would require each swapped axis to have a strictly larger gap than the other, so the smaller part is a singleton. On a nonnegative aligned probe, the worst score is the common coordinate sum minus the sum outside both sets and minus the absolute difference of the two exclusive sums. The ranges and parity of those sums give the least full-grid penalty. An attaining probe sets the common axes to $r$, the exclusive singleton to the largest odd level at most both $r$ and $q$, and the other axes to one. A cutoff can set the common axes to $r$ and leave all others at one. When $q\ge 2$, the singleton has a strictly larger gap than each axis in the other exclusive part, so another cutoff raises it to $r$ as well. The remaining cutoffs cannot lower the penalty.

The full proof is checked by the Lean kernel.
:::

For example, take left and right margins $(1,1,1,1,1)$ and $(2,2,2,4,5)$ with $D=12$. The gaps are $(1,1,1,3,4)$ and the demand is $7$. A feasible set needs the gap-four axis, together with either the gap-three axis or all three gap-one axes. Thus $c=1,q=3,z=0$. Substitution gives both scores equal to three at radius three. At every odd radius from five onward, $P(r)=r$ and $V(r)=r-2$. At every odd radius from three onward, the probe $(1,1,1,3,r)$ attains the full-grid optimum.

The two minimal sets give aligned sign vectors whose midpoint is one on the last axis and zero elsewhere. Since every feasible set contains that axis, the direction hull has minimum $L^1$ norm one. The suffix containing just that axis also has worst signed sum one. The example therefore has an optimal single boundary at every even radius, while the best single boundary loses two points at every odd radius of at least five.

[^cooperative-fill-minimal-winning]: Josep Freixas, Xavier Molinero, Martin Olsen and Maria Serna, “The Complexity of Testing Properties of Simple Games,” §2, inclusion-minimal winning coalitions. [arXiv:0803.0404](https://arxiv.org/abs/0803.0404)

With more minimal feasible sets, which probe coordinates still need separate choices? If two axes belong to exactly the same minimal sets, every minimal-set score depends on them through their sum. The same grouping works for a more general covering family.

::: {.theorem #thm-ch38-cooperative-fill-membership-compression lean="D5/S3/Combinatorics/Polycubes/MembershipParityFill.compressed_rectangle_scores" title="Exact compression by membership in feasible sets"}
Take a reachable wall-free rectangular whole-block model with $D\ge k$ and any numbering of its bilateral axes. Let $\mathcal M$ be a finite subfamily of feasible positive sets such that each feasible positive set contains a member of $\mathcal M$. Group axes with the same memberships. Label a group by the subfamily $W\subseteq\mathcal M$ of sets containing its axes, and keep the occupied groups. Write $n_W$ for the group size and $\varepsilon=r\bmod 2$ for any natural radius $r$.

For any integer $v$, the full-grid optimum $P(r)$ is at least $v$ if and only if one set of integer sums $s_W$ satisfies

$$
n_W\varepsilon\le s_W\le n_Wr,\qquad s_W\equiv n_W\varepsilon\pmod 2,
$$

and satisfies the following inequality for every $S\in\mathcal M$.

$$
\sum_{W\,\ni\, S}s_W-\sum_{W\,\not\ni\, S}s_W\ge v.
$$
:::

::: {.proof}
An ordered maximizing probe has nonnegative aligned coordinates. Enlarging a positive set can only increase its score. Sum within each group to obtain the aggregate inequalities. To lift the sums back, put $\varepsilon$ on each axis and distribute $(s_W-n_W\varepsilon)/2$ increments, with room for $\lfloor r/2\rfloor$ increments per axis. Each increment raises a coordinate by two. The groups are independent, and reflecting the coordinates as needed gives actual original-grid indices.

The full proof is checked by the Lean kernel.
:::

Set each group positive in all rows at its upper endpoint and each group negative in all rows at its lower endpoint. Let $\beta$ be the number of remaining occupied groups and $m=|\mathcal M|$. Keep those endpoints fixed, allow the remaining sums to vary over the same real intervals, and maximize the smallest row score.

::: {.theorem #thm-ch38-cooperative-fill-membership-rounding lean="D5/S3/Combinatorics/Polycubes/MembershipParityFill.rectangle_signed_group_rounding" title="Finite-radius loss of the real relaxation"}
Under the stated hypotheses, the real optimum $U(r)$ is attained and

$$
0\le U(r)-P(r)\le
\begin{cases}
\min(\beta,1),&m=3,\\
\min(\beta,m-1),&m\ne3.
\end{cases}
$$
:::

::: {.proof}
Use the lowest score as an additional variable and take an optimal vertex. If the number of strictly interior coordinates plus one exceeded the row count, a nonzero perturbation would keep all differences between the row scores and the lowest score fixed. Small steps in both directions would contradict extremality. Nearest parity rounding moves each interior coordinate by at most one. With three rows there are at most two interior coordinates. If their nearest errors add to more than one, both coordinates have two legal neighbors. The rows miss at least one of the four sign pairs. Choose the corner that assigns the largest loss to the missing pair. Each actual row then loses at most one.

The full proof is checked by the Lean kernel.
:::

Take left margins all one, right margins $(2,2,3,3)$, $D=8$, and $r=3$. The demand is four. With axes numbered from zero, the minimal sets are $\{0,1,2\}$, $\{0,1,3\}$ and $\{2,3\}$. Let $s$ be the sum of the first two coordinates and $y,z$ the last two. The three scores are $s+y-z$, $s+z-y$ and $y+z-s$. The smaller of the first two is at most $s$, and the third is at most $6-s$. The real vector $(3,3,3)$ attains the maximum of three. On the integer grid $s$ is even, so the optimum is at most two. The vector $(2,3,3)$ attains two, realizing the unit loss for three rows.

For four covering sets, the general rounding allowance can be reduced to two. The same bound includes the sharper allowances for smaller covers.

::: {.theorem #thm-ch38-cooperative-fill-four-row-rounding lean="D5/S3/Combinatorics/Polycubes/FourRowParityFill.four_group_rounding" title="Rounding bounds for up to four covering sets"}
In the wall-free rectangular whole-block model, let $D$ be the prescribed natural-number distance. Suppose $\mathcal M$ is a nonempty family of at most four feasible positive sets and every feasible positive set contains a member of $\mathcal M$. Then the rectangle is reachable. Let $\beta$ be the number of occupied mixed patterns. For every natural radius $r$, the real optimum $U(r)$ is attained at a vertex of the polyhedron formed by adjoining a score variable bounded above by each row. The original full-grid optimum $P(r)$ satisfies

$$
0\le U(r)-P(r)\le
\begin{cases}
0,& \text{if any condition below holds},\\
\min(\beta,c_m),&\text{otherwise},
\end{cases}
$$

The bound is zero if $r\le1$, if a row is negative on every mixed group, or if $r$ is even and two cover members are never both positive on a mixed group. For $m=|\mathcal M|$, the bounds $(c_1,c_2,c_3,c_4)$ are $(0,1,1,2)$. Replace $c_4$ by one if two distinct members are comparable by inclusion.
:::

::: {.proof}
For four rows, at an extreme optimum at most three coordinates lie strictly inside their intervals. Nearest rounding suffices if the sum of the errors is at most two. Otherwise each of the three coordinates has two legal parity neighbors. Among the nearest corner and its three single-coordinate flips, each corner has only one sign triple that can lose more than two. If the corresponding triple is absent from the four rows, that corner works. If all four triples occur, flipping two coordinates keeps the loss at most two on all four rows. For smaller covers use the existing row bounds. Degenerate intervals require no rounding. If a row is negative on every mixed group, its common lower endpoints attain the optimum. Such a row exists whenever there is at most one mixed group. If two rows are never both positive on a mixed group, their mean is at most the common offset. At even radius the all-zero mixed vector attains that offset on every row. This includes all covers of two sets. If $D<k$, every orientation is feasible at both $D$ and $k$, so the original-grid score and the real box agree at the two distances. If one row contains another, the smaller row bounds the larger throughout the box. Removing only the redundant inequality preserves the original group intervals and the extreme optimum. The remaining rows allow the one-unit bound. Exact membership compression lifts the common choice to the original grid.

The full proof is checked by the Lean kernel.
:::

The bound is attained with left margins all one, right margins $(2,3,4,4,6)$, $D=13$ and $r=3$. The gaps $(1,2,3,3,5)$ give demand eight and minimal positive sets $\{1,2,3\}$, $\{0,1,4\}$, $\{2,4\}$ and $\{3,4\}$, using zero-based indices. Each axis has a distinct mixed pattern. For aligned coordinates $(a,b,c,d,e)$, the mean of the four scores is $(e-a)/2\le 1$. The real vector $(1,1,2,2,3)$ gives score one on all four rows. If the minimum score is one, the mean is also one, forcing $a=1$ and $e=3$. Each score is at least one, so all four equal one. The row equations then give $b=1$ and $c=d=2$. The nonnegative aligned grid at radius three has only the values one and three, and its row scores are odd. The maximum of the minimum row score is therefore minus one, attained with all coordinates one. The gap is two on this rectangle.

The example uses five mixed patterns. With four minimal feasible sets, a loss of two requires at least that many. With only four patterns the loss can still exceed one. It then depends on both the incidence of the groups and their multiplicities.

::: {.theorem #thm-ch38-cooperative-fill-four-pattern-rounding lean="D5/S3/Combinatorics/Polycubes/FourPatternParityFill.rectangle_four_patterns" title="When four mixed patterns give loss three halves"}
In the wall-free rectangular whole-block model, suppose that there are exactly four inclusion-minimal feasible positive sets and at most four occupied mixed patterns. Then there are exactly four mixed patterns, the rectangle is reachable and $D>k$. For each natural radius $r$, the real optimum $U(r)$ is attained at a vertex of the score polyhedron and

$$
0\le U(r)-P(r)\le\frac32.
$$

The upper bound is attained exactly when all of the following hold. The four reduced rows can be numbered as $\{0,1\}$, $\{0,2\}$, $\{0,3\}$ and $\{1,2,3\}$. The radius $r$ is odd, every mixed multiplicity $n_i$ satisfies $2n_i\le r$, and $\lfloor r/2\rfloor$ has parity opposite to $\sum_i n_i$. In every other case the loss is at most one. It is zero when $r\le 1$ or when $r$ is even and two rows are never both positive on a mixed group.

For the four singleton rows the loss is zero at every radius. At even radius the loss is $\lfloor r/2\rfloor\bmod 2$ for a star and zero for every other shape. For a singleton opposite a triangle, write $L$ for the largest leaf multiplicity and $C$ for the common offset of unanimous groups. At odd radius the grid optimum is $C-L-1$. The real optimum is $C-L-1$ at radius one and $C-L$ at every odd radius at least three.

The two star optima have explicit formulas. Let $e=r\bmod 2$, $L=e\max(n_1,n_2,n_3)$ and $m=\lfloor r/2\rfloor$. Then

$$
\begin{aligned}
U(r)-C&=\min(r/2,r-L),\\
P(r)-C&=\begin{cases}
r-L,&2L>r,\\
m-((m-L-3e)\bmod2),&2L\le r.
\end{cases}
\end{aligned}
$$
:::

::: {.proof}
Inclusion between rows on the mixed groups implies inclusion of the original sets, since the unanimous groups agree. By Sperner's theorem, three groups allow at most three incomparable sets. The empty set is infeasible, so even the total capacity from the smaller margins falls short of $D$. Each bilateral axis contributes at least one, giving $D>k$.

There are six four-element antichains on four positions up to relabelling. Given a singleton, the other three rows must be the three remaining singletons or the three pairs on the remaining positions. Taking complements handles a triple. If all rows are edges, the two missing edges either meet or are disjoint. A cycle is impossible because its two opposite edges have the same total weight as the two losing diagonals. Two incomparable patterns cannot both contain multiple axes. Swapping one axis between two minimal sets that distinguish the patterns would make both results infeasible and require each exchanged weight to exceed the other.

The five remaining shapes consist of the singletons, their complements, a singleton opposite a triangle, three pairs sharing a center opposite a triple, and a triangle with a pendant edge. For a star or a singleton opposite a triangle the center has only one axis. To see this, remove the common contribution and write $A$ for the center, and $u,v,z$ for the leaf weights, setting the omitted term $u$ to zero in the singleton and triangle case, where only the two leaves of weights $v,z$ enter this comparison. The winning sets have weights $w(A)+u$ and $u+v+z$. If the center had more than one axis, both $w(A)-w_i+u+v$ and $w_i+u+z$ would be losing weights. The first comparison gives $w_i>v$, and the second gives $w_i<v$.

In a star the four scores after subtracting $C$ sum to twice the center. The two pairs omitting the largest leaf average to the center minus that leaf. These give the upper bounds $r/2$ and $r-L$ for $U(r)-C$. If $2L\le r$, take the center at $r$ and the leaves at $r/2$ for the real optimum. At most one leaf can contain several axes. The grid scores above the offset therefore have the parity of $L+3e$. Put $p=m-((m-L-3e)\bmod 2)$. Taking the largest leaf at $r-p$ and the other two at the smallest integer of parity $e$ at least $p$ attains this grid bound. If $2L>r$, keep the largest leaf at $L$ and take both other leaves at a common legal value between $r-L$ and $L$. Both optima then equal $r-L$ above the offset.

For singleton rows the lower endpoints suffice. At even radius, a disjoint pair in either triangle case gives an upper bound attained by the zero mixed vector. For the complements of singletons there are at least three single-axis groups. Averaging two rows bounds the score above the offset by $2r$. At even radius, taking every group at $r$ attains this bound. For the singleton opposite a triangle, at radius one all coordinates are fixed at the group sizes. The singleton has score $C+1-(L+2)=C-L-1$, and the three edge scores are at least this large. For odd radius at least three, the singleton and the edge omitting the largest leaf have mean at most $C-L$. The center at two and the leaves at their lower endpoints attain that bound. Grid parity excludes equality, and the center at one attains $C-L-1$. The pendant edge uses a balanced split of two group sums, and the complements use endpoints and nearest neighbors. The continuous witnesses attain their bounds in the mixed-coordinate polyhedron. Exact compression restores the unanimous offset and lifts the parity-grid witnesses to the original grid.

The full proof is checked by the Lean kernel.
:::

With left margins all one, right margins $(3,2,2,2)$ and $D=7$, the minimal sets are $\{0,1\}$, $\{0,2\}$, $\{0,3\}$ and $\{1,2,3\}$. At radius three the real optimum is $3/2$ and the optimal minimum grid score is zero. At radius two the real optimum is one and the grid optimum is zero. At radius five the real optimum is $5/2$ and the grid optimum is two. The same star thus realizes losses $3/2$, one and $1/2$.

To see the effect of multiplicity, take left margins all one, right margins $(7,3,3,4,4)$ and $D=14$. The four minimal sets are $\{0,1,2\}$, $\{0,3\}$, $\{0,4\}$ and $\{1,2,3,4\}$. Axes one and two form a single group. The reduced rows are the same star, now with multiplicities $(1,2,1,1)$. At radius five the real optimum is still $5/2$. The sum of the multiplicities is odd while $\lfloor 5/2\rfloor=2$ is even, so the grid optimum is one and the loss is $3/2$.

::: {.theorem #thm-ch38-cooperative-fill-four-row-equality lean="D5/S3/Combinatorics/Polycubes/FourRowParityEquality.four_row_parity_equality" title="The midpoint condition at two-unit loss"}
Consider four affine scores with coefficients $\pm 1$ and arbitrary real offsets on a finite box. The endpoints of each interval are integers of the same parity, and each grid coordinate must have that parity. Let $(x,t)$ be an extreme point of the set given by $x$ in the real box and $t$ at most every row score. If every grid vector has a row score at most $t-2$, exactly two coordinates of $x$ lie off the grid. Each is the midpoint of adjacent grid values. All four rows score $t$ at $x$, and their signs on the two midpoint coordinates realize all four sign pairs.
:::

For a rectangle with four covering sets and $D\ge k$, use the mixed-group aggregates as coordinates and include the unanimous endpoint contributions in the offsets. The exact score compression extends every legal mixed vector to the original grid with the same minimum row score. This minimum is at most $P(r)$, so every extreme optimum with $U(r)-P(r)=2$ satisfies the theorem.

The midpoint condition tests the corners obtained by keeping the other coordinates fixed. For a signed-box example, use the even grid of $[0,2]^3$ and the scores $a+b+c-2$, $a-b+c$, $-a+b+c$ and $-a-b-c+2$. The first and fourth scores sum to zero, giving a real upper bound of zero. All four rows are tight at $(1,1,0)$, and their equality equations on the face $c=0$ determine that vertex. The adjacent grid corners on this face have minimum score $-2$. The grid vector $(0,0,2)$ has minimum score zero and attains the real bound.

::: {.theorem #thm-ch38-cooperative-fill-four-row-even-radius lean="D5/S3/Combinatorics/Polycubes/FourRowEvenRadius.rectangle_even_radius" title="The rounding loss at even radius"}
Let $r$ be an even natural radius and suppose a nonempty family of at most four feasible positive sets covers all feasible positive sets by inclusion. Use the real mixed-group score box and the original rectangular grid, with respective optimal scores $U(r)$ and $P(r)$. The sign family is nonempty. The real maximum is attained at an extreme point. At every such optimizer exactly one of two cases occurs.

- All mixed coordinates are even integers, and $U(r)=P(r)$.
- There are exactly three strictly interior mixed coordinates, all odd integers. All other mixed coordinates are even endpoints, and $U(r)=P(r)+1$.

The theorem uses every occupied mixed group of the cover. Each mixed membership pattern is a nonempty proper subset of the cover, so at most fourteen occur with four rows. The distance may be any natural number.
:::

At even radius, each mixed interval is $[0,n_W r]$, and the unanimous groups contribute a common even offset $C$. Subtract $C$ from the score and divide the score and mixed coordinates by two. In the scaled box choose a tight row, subtract it from the other tight rows, divide by two and orient each column by the chosen sign. This gives a full-column-rank zero-one system on at most three interior coordinates. A nonsingular square minor has determinant of absolute value one or two. Absolute value two occurs only in order three, and then the only nonzero kernel vector modulo two is $(1,1,1)$. The [half-integral vertex theorem](lean:D5/S3/Combinatorics/Polycubes/FourRowVertex.half_grid_vertex) therefore gives either integral coordinates and score, or three interior odd halves and an odd-half score. Doubling the integral case gives a legal even grid vector. In the other case $U(r)-C$ is odd. The original grid has even scores, and the four-row bound restricts the odd difference to one. The star above at radius two attains this loss. The even-radius hypothesis supplies the integral scaled endpoints and the common grid parity.

Adding a fifth covering set permits four strictly interior mixed coordinates. Their denominators can now be thirds.

::: {.theorem #thm-ch38-cooperative-fill-five-row-denominator lean="D5/S3/Combinatorics/Polycubes/FiveRowVertex.common_denominator_vertex" title="A common denominator for five covering rows"}
On a finite box with integer endpoints, take at most five affine rows whose coefficients are all $\pm1$ and whose integer offsets have common parity. Then every extreme point of the score polyhedron has a single denominator $d\in\{1,2,3\}$ for its coordinates and its score. The rectangular mixed-group box has integer aggregate endpoints and the same unanimous offset in every row, so the bound holds there at every natural radius.
:::

::: proof
Fix the endpoint coordinates and subtract a tight reference row. This eliminates the score and gives an injective zero-one system on the strictly interior coordinates. The offset parity makes the divided right-hand side integral. Pad a nonsingular row minor by an identity to get a zero-one matrix $A$ of order four. Add a first row and column of ones to $J-2A$, where $J$ is the all-ones matrix. The resulting sign matrix $B$ has determinant $16\det A$. Its Gram determinant satisfies $\det(B)^2\le 5^5<64^2$, so $|\det A|\le3$. The adjugate identity clears the interior coordinates by the magnitude of the minor determinant. Substitution in the reference equation clears the score by the same factor. The full proof is checked by the Lean kernel.
:::

Take left margins all one, right margins $(4,2,2,2,2)$ and distance nine. The positive sets have demand four on weights $(3,1,1,1,1)$. The inclusion-minimal sets are the four center–leaf pairs and the set of all four leaves. At radius two each mixed group consists of one axis. Add the four center–leaf inequalities and twice the leaf inequality. With score $s$ and center coordinate $x_0$, this gives $6s\le2x_0\le4$. At center two with all leaves $2/3$, every row equals $2/3$, and the equality equations uniquely determine this point. The denominator-three case therefore occurs at an extreme optimum of an actual rectangle. The original grid permits the all-zero vector, which scores zero. Every grid score at this radius is even and bounded above by $2/3$, so zero is the grid optimum.

At even radius a single choice of mixed coordinates reaches the greatest even score below or equal to the real optimum.

::: {.theorem #thm-ch38-cooperative-fill-five-row-even-radius lean="D5/S3/Combinatorics/Polycubes/FiveRowEvenRadius.rectangle_even_floor" title="The exact grid score for five rows at even radius"}
Let the radius $r$ be an even natural number. Suppose a nonempty family of at most five feasible positive sets covers every feasible positive set by inclusion. The original sign family is nonempty. Over the real mixed-group box, maximize the minimum row score, including the common offset from unanimous groups. This value $U(r)$ is attained at a vertex of the polyhedron with a score variable bounded above by every row. Let $P(r)$ be the original-grid optimum against all feasible signs. Then

$$
P(r)=2\left\lfloor\frac{U(r)}2\right\rfloor,
\qquad
U(r)-P(r)\in\{0,2/3,1,4/3\}.
$$
:::

::: {.proof}
The common contribution from unanimous groups is even. Subtract it from the score and halve both the score and the mixed coordinates. The new box has integer endpoints. At an optimal vertex its common denominator is at most three. The tight row differences restrict the signs on fractional coordinates. A choice among the neighboring integer corners gives every row at least the floor of the halved optimum. Doubling the coordinates restores their grid parity, and exact membership compression lifts the corner to an original-grid probe. Every original-grid score is even, which gives the formula.

The full proof is checked by the Lean kernel.
:::

The five-axis example has losses $2/3$ at radius two and $4/3$ at radius four. At radius four the same weighted sum gives real score at most $4/3$, attained by setting the center to four and each leaf to $4/3$. The zero probe attains the largest even score below this optimum. The four-row star above realizes loss one, and radius zero gives loss zero.

At odd radius the real optimum can lie more than two units above the original-grid optimum. The same cover hypothesis gives a sharp bound for both parities.

::: {.theorem #thm-ch38-cooperative-fill-five-row-sharp-loss lean="D5/S3/Combinatorics/Polycubes/FiveRowSharpRounding.rectangle_sharp_loss" title="The sharp five-row rounding bound"}
Let the distance and radius be natural numbers. Suppose a nonempty family of at most five feasible positive sets covers every feasible positive set by inclusion. Then the original sign family is nonempty, and the real score polyhedron has an optimal vertex. Its score $U(r)$ and the original-grid optimum $P(r)$ satisfy
$$
0\le U(r)-P(r)\le \frac73.
$$
:::

::: {.proof}
Translate each mixed coordinate by its lower endpoint and subtract a reference score at the lower corner. Divide both coordinates and score by two. The new box has integer endpoints and integer row offsets. At most four coordinates of a maximizing vertex are fractional. If there are four, all five rows are tight and the oriented fractional parts satisfy a common residue condition. The denominator bound leaves normalized denominators dividing two, four or six. A finite check of the neighboring integer corners gives one corner at which every row loses at most $7/6$. With at most three fractional coordinates that bound follows from the distance to the nearest integers and the opposed corners. Lifting the common score back to the original parity grid restores the factor two.

The full proof is checked by the Lean kernel.
:::

Attaining the bound depends on the fractional parts of four mixed coordinates at the maximizing vertex and on the signs of the five covering rows in those directions.

::: {.theorem #thm-ch38-cooperative-fill-five-row-sharp-equality lean="D5/S3/Combinatorics/Polycubes/FiveRowEquality.rectangle_exceptional_shape_iff" title="Equality in the sharp five-row bound"}
Let the distance $D$ and radius $r$ be natural numbers. Suppose a nonempty family of at most five feasible positive sets covers every feasible positive set by inclusion. Let $U(r)$ be the real mixed-group optimum and $P(r)$ the original-grid optimum. Fix any maximizing extreme point of the real score polyhedron. Subtract the lower endpoint from each mixed coordinate and halve it. Orient each fractional coordinate from its nearest integer toward the point.

The loss $U(r)-P(r)$ is $7/3$ if and only if exactly four coordinates are fractional, their distances to their nearest integers can be ordered as $(1/6,1/3,1/3,1/3)$, and in that coordinate order the five cover rows have the following oriented coefficients after reordering the rows.

$$
\begin{pmatrix}
-1&-1& 1& 1\\
-1& 1&-1& 1\\
-1& 1& 1&-1\\
 1&-1&-1&-1\\
 1& 1& 1& 1
\end{pmatrix}.
$$
:::

::: {.proof}
The common residue test gives these four columns and five tight rows, with every remaining coordinate at an endpoint. Set the floor of the normalized optimum to zero. The nearest integer point then has row offsets $(0,0,0,1,-1)$. Weights $(1,1,1,2,1)$ cancel the four interior directions. A positive-weight inward column would allow a small step and interior adjustment that raised the common score, contradicting optimality. An integer step on a negative-weight column drives the weighted slack below zero. The zero-weight integer moves can be absorbed into the interior coordinates. The five inequalities then rule out normalized integer score zero, and the nearest integer point attains $-1$. The real score is $1/6$, so restoring the factor two gives the loss $7/3$.

The full proof is checked by the Lean kernel.
:::

The following five-axis rectangle realizes the equality case. With the weight-two axis first and the three light axes next, the normalized distances to the nearest integers are $(1/6,1/3,1/3,1/3)$.

::: {.theorem #thm-ch38-cooperative-fill-five-row-sharp-example lean="D5/S3/Combinatorics/Polycubes/FiveRowSharpness.rectangle_loss_attained" title="A rectangle attaining the five-row bound"}
Take left margins all one, right margins $(2,2,2,3,4)$, distance ten and radius five. The original-grid optimum is $P(5)=1$ and the optimum at a real vertex is $U(5)=10/3$.
:::

::: {.proof}
The three light axes have unit weight. The heavy axes have weights two and three. At demand five the minimal positive sets are the set of all three light axes together with the weight-two axis, each light pair with the weight-three axis, and the two heavy axes. Write $s$ for the light-coordinate sum and $d,e$ for the two heavy coordinates in that order. The first and last row scores sum to $2d$. The three pair scores plus the last score sum to $4e-2d$. Thus six copies of any common score are bounded by $4e\le20$. The light coordinates $5/3$ and heavy coordinates $10/3,5$ attain $10/3$.

By exact membership compression it suffices to use the nonnegative grouped grid, whose coordinates here are odd. A score of at least three implies $2d\ge6$ and $4e-2d\ge12$. Since $e\le5$, oddness forces $d=3$. The first and last rows then give $s=e$. Each light coordinate must then be at most $e-3$. If $e\le3$, there is no positive odd light coordinate that satisfies this. If $e=5$, every light coordinate must be one and their sum cannot be five. Taking the light coordinates all three and the heavy coordinates both five attains score one.

The full proof is checked by the Lean kernel.
:::

Varying the radius of the same rectangle makes the sharp loss recur periodically.

::: {.theorem #thm-ch38-cooperative-fill-five-row-radius-spectrum lean="D5/S3/Combinatorics/Polycubes/FiveRowRadiusSpectrum.original_rectangle_loss" title="Exact radius losses for the sharp rectangle"}
Keep the left margins all one, the right margins $(2,2,2,3,4)$ and distance ten, and let $r$ be a natural number. The loss at radius one is zero. At every other radius $r$, for residues $0,1,2,3,4,5$ modulo six, the losses $U(r)-P(r)$ are respectively

$$
0,\quad 5/3,\quad 4/3,\quad 1,\quad 2/3,\quad 7/3.
$$

Thus the rectangle attains the sharp five-row bound exactly when $r\equiv5\pmod 6$.
:::

::: {.proof}
Except at radius one, the two row sums in the example give $U(r)\le 2r/3$. Setting the three light coordinates to $r/3$ and the two heavy coordinates to $2r/3,r$ attains the bound. At radius one the grouped coordinates are all fixed at one, so both optima are $-1$. The [exact optima](lean:D5/S3/Combinatorics/Polycubes/FiveRowRadiusSpectrum.original_rectangle_optima) give an even-radius grid score of $2\lfloor r/3\rfloor$. For odd radii $6n+1,6n+3,6n+5$, the original-grid optima are $4n-1,4n+1,4n+1$, respectively.

The last residue explains why the loss is sharp. If a probe at radius $r=6n+5$ reached the next odd score $4n+3$, the two row sums and the parity of the weight-two coordinate would force that coordinate to equal $4n+3$. The first and last rows would then force the light-coordinate sum to equal the weight-three coordinate $e$. The three pair rows and parity would bound each light coordinate by $e-(4n+4)$, forcing $e\ge 6n+6$, beyond the radius. Setting each light coordinate to $2n+3$ and the heavy coordinates to $4n+5,6n+5$ attains $4n+1$.

The full proof is checked by the Lean kernel.
:::

For a fixed rectangle, the same full-grid score also controls the width correction to the fill time.

**Least width shift of the sharp rectangle.** Keep the left margins all one, the right margins $(2,2,2,3,4)$ and the nearest coarse Manhattan distance ten. Let $F_b$ be the earliest tick at which an admissible whole-block source family fills the entire target of width $b$ in the wall-free model. Then $F_{b+6}=F_b+47$ for every positive integer width $b$. More generally, for positive integers $q,K$ and an integer $c$, the equality $F_{b+q}=F_b+c$ holds for every $b\ge K$ exactly when $6\mid q$ and $6c=47q$.

The [least-tick grid identity](lean:D5/S3/Combinatorics/Polycubes/ComplementaryFillShift.least_tick_grid_identity) gives $2F_b=15r+20+P(r)$ at radius $r=b-1$. The [exact grid score](lean:D5/S3/Combinatorics/Polycubes/FiveRowRadiusSpectrum.original_rectangle_optima) increases by four when $r$ increases by six. Thus $2F_b$ increases by $94$, even when the starting width is one. For another recurrence, start at $b\ge K$. Six $q$-shifts and $q$ six-shifts reach the same width, so their gains satisfy $6c=47q$. Coprimality forces $6\mid q$. Conversely, iteration gives the required gain for every multiple of six from width one. This is the comparison used by the [affine shift certificate](lean:D5/S3/Combinatorics/Polycubes/OptimalFillShiftCertificate.affine_shift_certificate).

For any fixed wall-free coarse rectangle and target block with reachable nearest distance $D\ge k$, the bounded width correction in the whole-block source model eventually becomes periodic. Keep the convex rate $\rho=D-k/2+\delta/2$ and the least attainable full tick $F_b$.

::: {.theorem #thm-ch38-cooperative-fill-eventual-period lean="D5/S3/Combinatorics/Polycubes/FillTimePeriodicity.eventual_optimal_fill_period" title="Eventual periodic width correction"}
There is a positive even integer $q$ such that $F_{b+q}\ge F_b+q\rho$ for every positive integer width $b$. There is also an integer threshold $K$ such that

$$
F_{b+q}=F_b+q\rho\qquad(b\ge K).
$$

Thus $F_b-b\rho$ is nondecreasing under shifts by $q$ and repeats with period $q$ from that threshold onward. Both $q$ and $K$ may depend on the fixed coarse margins and $D$.
:::

::: {.proof}
Put $r=b-1$ and use probe coordinates $y_i=r-2t_i$. Let $P(r)$ be the maximum over the parity grid of the minimum dot product with a feasible direction. The continuous problem on the unit cube is a linear program with integer coefficients. At an extreme optimizer $y^\ast$, the active rows have full column rank and their Gram determinant $\Delta>0$ clears the denominators. With $q=2\Delta$, adding $qy^\ast$ sends every probe at radius $r$ to a probe of the same parity at radius $r+q$. If $s$ is $q$ times the continuous optimum, then $P(r+q)\ge P(r)+s$. Continuous optimality gives a nonnegative integer deficit $rs-qP(r)$. It is nonincreasing within each residue class modulo $q$ and therefore eventually constant. The exact timing criterion transfers this stabilization to $F_b$, and the convex error bound identifies the tick increment as $q\rho$.

The full proof is checked by the Lean kernel.
:::

For general eventual quasipolynomial behavior in parametric integer programming, see [Shen, Theorem 1.3](https://arxiv.org/abs/1510.01343) and [Bogart, Goodrick and Woods, Corollary 1.16](https://arxiv.org/abs/1608.08520). The theorem above gives a sufficient even period and the existence of an onset. The least period and an explicit upper bound on the onset are outside its conclusion.

A single period and stabilization width suffice for all the sign families with the same number of bilateral axes.

::: {.theorem #thm-ch38-cooperative-fill-effective-period lean="D5/S3/Combinatorics/Polycubes/EffectiveFillPeriod.effective_optimal_fill_period" title="An explicit stabilization width for cooperative fill"}
Keep the fixed margins, the reachable distance $D\ge k$ and the rate $\rho$ above. Set

$$
M=\operatorname{lcm}(1,\ldots,(k+1)!),\qquad q=2M,\qquad K=1+3kM.
$$

Then $F_{b+q}\ge F_b+q\rho$ for every positive integer width $b$, with equality for every $b\ge K$.
:::

::: {.proof}
Introduce a score coordinate $z$ on the unit cube with bounds $|z|\le k$ and $z\le\sigma\cdot y$ for every feasible direction $\sigma$. At each vertex, a square system of $k+1$ independent active rows has integer coefficients of magnitude at most one. Its nonzero determinant has magnitude at most $(k+1)!$, so multiplying the vertex by $M$ clears all denominators. The gap from any nonmaximizing vertex to the optimal score is at least $1/M$.

At radius $b-1+q$, rounding each probe coordinate within one unit bounds the optimal lattice score deficit by $k$. Write an optimal lattice probe together with its score as a scaled convex combination of at most $k+2$ vertices. The total weight is $b-1+q$, with at most $kM$ on nonmaximizing vertices. The maximizing vertices of this affinely independent family lie in a $k$-dimensional score hyperplane, so there are at most $k+1$ of them. When $b\ge K$, their total weight is at least $(k+1)q$, and one has weight at least $q$. Subtracting $q$ times that vertex leaves a feasible probe and score at radius $b-1$. The subtracted coordinates are even integers, which preserves the required parity. This reverse step and forward translation give equality in the score recurrence. The exact timing criterion transfers it to $F_b$.

The full proof is checked by the Lean kernel.
:::

The bounds depend only on $k$ and apply within the fixed wall-free whole-block model and the range $D\ge k$. They give sufficient values for the period and onset. For example, with one bilateral axis the theorem gives $q=4$ and $K=7$.

::: {.theorem #thm-ch38-cooperative-fill-certified-period lean="D5/S3/Combinatorics/Polycubes/EffectiveFillPeriod.optimal_fill_period_of_even_optimal_probe" title="A common onset for certified even width shifts"}
Under the same hypotheses, take a maximizer $(y,z)$ of the continuous score polytope described above. If $p$ is a positive even integer and every coordinate of $py$ is an even integer, then $F_{b+p}\ge F_b+p\rho$ for every positive integer $b$, with equality for every $b\ge K=1+3kM$.
:::

::: {.proof}
At a continuous optimum the score $z$ equals the minimum sign dot product. Thus $py$ supplies an admissible parity-grid probe with even integer score $pz$. Translation shows that $P(r)-rz$ is nondecreasing along steps of $p$. From $r\ge K-1$ this correction has period $q$. After $q$ steps of $p$ it returns to its original value, so each intervening step preserves it. The finite timing criterion gives the stated equality.

The full proof is checked by the Lean kernel.
:::

Lean reverses both the sign vector and the probe coordinate, preserving each dot product and the even-integer condition. With left margin $2$, right margin $1$ and $D=2$ on one axis, the sole feasible direction is $-1$ and a maximizing probe is $y=-1$. The step $p=2$ is certified and the same $K=7$ applies.

The explicit values of $q$ and $K$ give a finite range in which to determine the least shift and the first width at which it applies.

::: {.theorem #thm-ch38-cooperative-fill-shift-certificate lean="D5/S3/Combinatorics/Polycubes/OptimalFillShiftCertificate.optimal_fill_shift_certificate" title="Finite certificate for every eventual fill-time shift"}
Under the preceding hypotheses set $c=F_{K+q}-F_K$ and $H_b=qF_b-cb$. Extend the word $H_K,\ldots,H_{K+q-1}$ periodically to all positive widths, aligned at $K$, and call the extension $T_b$. Let $p$ be the least positive rotation preserving the word and set

$$
B_\ast=1+\max\bigl(\{b:1\le b<K,\ H_b\ne T_b\}\cup\{0\}\bigr).
$$

Then $p$ divides $q$. For positive integers $r,B$ and a nonnegative integer $a$,

$$
(\forall b\ge B,\ F_{b+r}=F_b+a)
\quad\Longleftrightarrow\quad
p\mid r\ \land\ B\ge B_\ast\ \land\ qa=cr .
$$

Every positive multiple $r$ of $p$ admits the integer gain $cr/q$. All such shifts share the earliest width $B_\ast$. The certificate uses ticks only through width $K+q$.
:::

::: {.proof}
Comparing $q$ iterations of the proposed shift with $r$ iterations of the known recurrence gives $qa=cr$. With the linear term removed, the known recurrence makes $H_b=T_b$ for $b\ge K$. A proposed period starting at $B$ preserves the cyclic word, since every residue occurs at widths beyond both $K$ and $B$. Repeated shifts by $r$ then carry every $b\ge B$ into the tail and show that $H_b=T_b$ already at that width. Conversely, agreement with the tail and preservation of the cyclic word give the proposed recurrence. The shifts preserving the word are the multiples of $p$, and $q$ is one of them. At width $K$, equality of the corrected scores at distance $r$ gives $cr=q(F_{K+r}-F_K)$, so the gain is integral.

The full proof is checked by the Lean kernel.
:::

Any verified affine tail recurrence can supply $q,K,c$ to the same computation. For left margins $(1,1,1,1)$, right margins $(4,2,2,2)$ and $D=7$, a direction is feasible if and only if its first sign is positive or the last three signs are all positive. Put $u=b-1$. The complementary feasible pair guarantees savings of at least $2u$ at every probe. If $u$ is even, the probe with every coordinate $u/2$ reaches this bound. If $u$ is odd and $u\ge3$, the probe with first coordinate $(u-3)/2$ and last three coordinates $(u-1)/2$ does so as well. At $b=2$, taking the first sign positive allows each of the last three signs to save one, and the all-zero probe bounds the savings by three. Thus the timing criterion gives $F_2=11$ and $F_b=5b+2$ at every other positive width, with $p=1$ and $B_\ast=3$. The steps two, four and twelve have eventual gains $10$, $20$ and $60$. Starting at width two they give $F_4-F_2=11$, $F_6-F_2=21$ and $F_{14}-F_2=61$, respectively. This is the case $m=3$ of [@thm-ch38-cooperative-fill-complementary-family].

With right margins $(3,2,2,2)$ and the same left margins and distance, the parity-family theorem gives $F_b=5b+2+\lfloor(b-1)/4\rfloor$. The least shift is $4$ with gain $21$, and the recurrence starts at width $1$. With a verified cutoff $K=33$, the [bisection result for these exact ticks](lean:D5/S3/Combinatorics/Polycubes/FillShiftOnsetSearch.star_and_triple_onset) also returns one.

::: {.theorem #thm-ch38-cooperative-fill-five-row-common-shift lean="D5/S3/Combinatorics/Polycubes/FiveRowCommonWidthShift.common_step_twelve" title="A common twelve-width shift for five-row covers"}
In the wall-free whole-block source model, let the nearest coarse Manhattan distance be at least the number $k$ of bilateral axes. Suppose a nonempty family of at most five feasible positive sets covers the feasible positive sets by inclusion, so that every feasible set contains a member of the family. Write $F_b$ for the earliest attainable full-target tick and let $M=\operatorname{lcm}(1,\ldots,(k+1)!)$. For some integer $a$ depending on the instance,
$$
F_{b+12}=F_b+a
$$
at every positive odd width and at every width $b\ge3kM+1$.
:::

At even radius $2j$, write the grouped real optimum as $jU_2$ and the lattice score as $2\lfloor jU_2/2\rfloor$. The radius-two gap lies in $\{0,2/3,1,4/3\}$, so $3U_2$ is integral and $P(2j+12)-P(2j)=6U_2$. The least-tick identity gives the exact gain at odd widths. Concatenation gives the same lower bound at other widths. Beyond the cutoff the general affine recurrence fixes the same rate and forces this bound to be attained.

::: {.theorem #thm-ch38-cooperative-fill-five-row-least-common-shift lean="D5/S3/Combinatorics/Polycubes/FiveRowCommonWidthShift.common_width_shift_iff" title="Twelve is the least positive common eventual shift"}
A positive width shift $q$ gives an eventual constant gain on every rectangle in this class exactly when $12\mid q$. The gain and cutoff may depend on the rectangle. For the four-row star with left margins all one, right margins $(3,2,2,2)$ and distance seven, the exact ticks along widths $1+4m$ are $7+21m$. For the sharp five-row rectangle, the ticks along widths $1+6m$ are $10+47m$. Comparing each of these formulas with an eventual shift $q$ over a common width interval forces $4\mid q$ and $6\mid q$, respectively. Iteration of the twelve-width recurrence gives every multiple of twelve.
:::

With fewer covering rows, the least common shift is smaller. Keep the fixed wall-free whole-block rectangle with reachable nearest coarse Manhattan distance $D\ge k$, where $k$ counts the bilateral axes. The cover is nonempty, every row is a feasible positive set, and every feasible positive set contains one of the rows. The [cover search](lean:D5/S3/Combinatorics/Polycubes/ThresholdCoverSearch.rectangle_cover_search) uses the gaps as weights and the quota $T$ from [@thm-ch38-cooperative-fill-gap-count]. It orders the gaps from largest to smallest, prunes a prefix when even all remaining gaps cannot meet $T$, and stops a branch at its first qualifying subset. The last selected gap is a smallest one, so removing any selected axis destroys feasibility. At zero quota, the cover contains a single row, the empty set. If the quota exceeds the sum of the gaps, both the feasible family and the returned cover are empty. When fewer than five minimal sets exist, the search returns them all as a cover. Five distinct minimal sets certify that every feasible cover has at least five rows, since each minimal set must itself appear in the cover. With $k$ axes and $r$ returned rows the bound is $1+2kr$ visited search nodes. The count excludes sorting, set decoding, arithmetic bit complexity, and exact tick evaluation.

::: {.theorem #thm-ch38-cooperative-fill-three-row-common-shift lean="D5/S3/Combinatorics/Polycubes/ThreeRowCommonWidthShift.common_step_two" title="A common two-width shift for three-row covers"}
With at most three covering rows, $F_{b+2}-F_b$ is the same integer at every positive odd width and every width $b\ge3kM+1$, where $M=\operatorname{lcm}(1,\ldots,(k+1)!)$.
:::

::: {.theorem #thm-ch38-cooperative-fill-four-row-common-shift lean="D5/S3/Combinatorics/Polycubes/FourRowCommonWidthShift.common_step_four" title="A common four-width shift for four-row covers"}
With at most four covering rows, $F_{b+4}-F_b$ is the same integer at every positive odd width and every width $b\ge3kM+1$.
:::

With at most three rows, a one-unit rounding loss at even radius would require three interior coordinates. A vertex with three interior coordinates requires at least four tight rows. Thus the grid score at radius $2j$ is exactly $jU_2$. With four rows, $U_2$ is still an integer, so the even-radius floor gives $P(2j+4)-P(2j)=2U_2$. The least-tick identity gives the increments at odd widths. At every positive width, concatenating a probe optimal at the corresponding even radius gives the same increment as a lower bound. At width one, the twelve-width increment equals six two-width gains or three four-width gains. From $3kM+1$ onward the same twelve-width increment is exactly the sum of the corresponding lower bounds, so each step attains its bound.

::: {.theorem #thm-ch38-cooperative-fill-three-row-least-common-shift lean="D5/S3/Combinatorics/Polycubes/ThreeRowCommonWidthShift.common_width_shift_iff" title="Two is the least positive eventual shift common to three-row covers"}
A positive shift $q$ gives an eventual constant tick gain on every rectangle with a cover of at most three rows exactly when $2\mid q$. The gain and starting width may depend on the rectangle.
:::

::: {.theorem #thm-ch38-cooperative-fill-four-row-least-common-shift lean="D5/S3/Combinatorics/Polycubes/FourRowCommonWidthShift.common_width_shift_iff" title="Four is the least positive eventual shift common to four-row covers"}
A positive shift $q$ gives an eventual constant tick gain on every rectangle with a cover of at most four rows exactly when $4\mid q$. The gain and starting width may depend on the rectangle.
:::

Iteration gives sufficiency. For the three-row bound, consider the complementary two-row rectangle with left margins $(1,1,1)$, right margins $(3,2,2)$, and distance five. Its two parities have different stabilized offsets, excluding odd shifts. For the four-row bound, the star rectangle above gives $F_{1+4m}=7+21m$. Start on this sequence beyond the cutoff and compare four $q$-shifts with $q$ four-width shifts. If the integer gain of a $q$-shift is $a$, then $4a=21q$, so $4\mid q$. These least shifts are common to their respective classes. The periodic word criterion still determines the least shift and earliest starting width for an individual rectangle.

::: {.theorem #thm-ch38-four-width-onset-search lean="D5/S3/Combinatorics/Polycubes/FillShiftOnsetSearch.rectangle_four_onset" title="Bisection finds the first stable four-width shift"}
Keep the hypotheses of [@thm-ch38-cooperative-fill-four-row-common-shift] and put $a=F_5-F_1$, $K=3kM+1$. Given exact least ticks, the search returns the smallest positive $B$ for which $F_{w+4}=F_w+a$ holds at every $w\ge B$. It uses at most $\lceil\log_2 K\rceil$ block tests. A block test makes at most four pairs of exact-tick queries.
:::

Let $J=\lfloor K/4\rfloor+1$ and write $T_w=F_{w+4J}-Ja$. Every $w+4J$ lies in the certified tail, so $T_{w+4}=T_w+a$. The all-width lower bound $F_{w+4}\ge F_w+a$ gives $F_w\le T_w$. If $F_w=T_w$, then $F_{w+4}$ lies between $F_w+a$ and $T_{w+4}$, which coincide. A match therefore persists along that residue. Conversely, iterating the recurrence from any stable width gives the match after $J$ steps. All gains from width $B$ onward equal $a$ exactly when $F_w=T_w$ at $w=B,B+1,B+2,B+3$. This predicate stays true as $B$ increases and holds at $K$, so bisection finds its first true width. The query bound leaves the cost of obtaining an exact tick separate.

The bisection needs the exact tick at each queried width. Once a feasible cover is available, the membership groups give a finite table for evaluating that tick.

::: {.theorem #thm-ch38-grouped-exact-fill-tick lean="D5/S3/Combinatorics/Polycubes/GroupedFillTick.rectangle_tick_eq" title="Exact fill ticks from a grouped score table"}
In the same wall-free whole-block model, suppose $D$ is reachable, $D\ge k$, and the $k$ bilateral axes are numbered. Supply a nonempty inclusion cover of the feasible positive sets and enumerate all its members in $m$ rows. Each row must belong to the cover. Repetitions are allowed. At every positive width $b=r+1$, the grouped score table returns the earliest attainable tick $F_b$.
:::

Group the axes by their membership patterns in the rows. A group of size $a$ has a signed column $v$ whose entries are $+1$ in the rows containing the group and $-1$ in the others. Its aggregate coordinate is $a(r\bmod 2)+2t$ with $0\le t\le c=a\lfloor r/2\rfloor$. Collect the fixed contributions $a(r\bmod 2)v$ in the offset vector $u$. The table records the reachable sums $x$ of the remaining column multiples $tv$, starting with only $x=0$ reachable.

If $I$ is the preceding table of reachability indicators, the group update counts $C(x)=\sum_{t=0}^{c} I(x-tv)$. The first row's sign selects a scan direction that processes the predecessor $x-v$ before $x$ whenever both are in the box. Add $I(x)$ and remove $I(x-(c+1)v)$ from $C(x-v)$, using zero for lookups outside the box. A positive count makes $x$ reachable for the next group. After the last group, score each reachable cell by the minimum component of $u+2x$ and call the largest such score $P(r)$. Membership compression identifies it with the original grid optimum, giving $2F_b=2bD-kr+P(r)$.

Each group's sliding-window scan visits $(2Q+1)^m$ cells, where $Q=k\lfloor r/2\rfloor$. This count covers the window update. Table initialization, conversion of counts to indicators, and the final maximum over cells are separate passes. The count leaves arithmetic bit costs and elapsed time unspecified. The evaluator works for any nonempty inclusion cover under the stated assumptions. The four-width bisection still uses the four-row bound on the cover.

To evaluate an exact fill tick, group score vectors that differ by a common translation. Orient every signed column so that its first entry is positive. If a column $v$ originally has a negative first entry and capacity $c$, write $tv=cv+(c-t)(-v)$ and add $2cv$ to the fixed row-score offset $u'$.

::: {.theorem #thm-ch38-compact-fill-ticks lean="D5/S3/Combinatorics/Polycubes/CompactGroupedFillTick.compact_rectangle_tick_spec" title="Row differences preserve exact fill ticks"}
Given a nonempty enumeration that covers every member of the cover family, the row-difference table returns the same tick as the original score table. Under the rectangle and cover hypotheses of [@thm-ch38-grouped-exact-fill-tick], this is the earliest attainable full tick. For $m$ enumerated rows, $g$ membership groups and $Q=k\lfloor r/2\rfloor$, each table has $(Q+1)^{m-1}$ entries. Initialization, the group directories and outputs, the window passes along the lines, and the final read of each entry together visit at most $(6g+2)(Q+1)^{m-1}$ positions.
:::

::: {.proof}
Let $x$ be the sum of the oriented column multiples. The original row scores are $u'+2x$, where $u'$ combines the parity offset and the fixed contributions from reversed columns. Put $h=x_0$ and $d_j=(x_0-x_j)/2$. Each step increases $h$ by one and each $d_j$ by zero or one. At a fixed difference vector, retaining the largest reachable $h$ suffices. Since $x_j=h-2d_j$, raising $h$ raises every coordinate by the same amount. For a nonzero step, partition the table into disjoint lines parallel to that direction. At position $p$, the legal predecessor positions $i$ lie in $[\max(0,p-c),p]$. If $h(i)$ is the previous first coordinate, the new value is $p+\max_i(h(i)-i)$ over reachable predecessors. If the step leaves every row difference unchanged, add the capacity to the first coordinate at each reachable entry.

The full proof is checked by the Lean kernel.
:::

The visit bound counts the table operations listed above. Group construction, index generation, candidate collection and reduction, coordinate computations, and arithmetic bit costs are separate.

When nearby rows differ on few axes, choose the differences along a tree on the row indices. Root it and number the rows so that each parent precedes its children.

::: {.theorem #thm-ch38-tree-fill-ticks lean="D5/S3/Combinatorics/Polycubes/TreeGroupedFillTick.tree_rectangle_tick_spec" title="Tree-edge differences preserve exact fill ticks"}
Use the same nonempty enumeration of the entire cover as in [@thm-ch38-compact-fill-ticks]. The tree table returns the same result as the grouped score evaluator. Under the hypotheses of [@thm-ch38-grouped-exact-fill-tick], this gives the earliest attainable full tick. The table has
$$
B_{\mathcal T}=\prod_{e=(S_e,T_e)\in E(\mathcal T)}\bigl(1+\lfloor r/2\rfloor\,|S_e\triangle T_e|\bigr)
$$
positions, where each factor uses the two rows at its edge's endpoints. Initialization, the group directories and outputs, the line scans, and the final read visit at most $(6g+2)B_{\mathcal T}$ positions for $g$ membership groups.
:::

::: {.proof}
Keep the orientation at the root from [@thm-ch38-compact-fill-ticks]. Store half the parent-minus-child difference of the oriented coordinates on each edge. These differences and the root coordinate recover all coordinates by following the tree. At fixed differences, raising the root raises every row score, so keep the largest reachable root coordinate.

A unit group step changes an edge by $-1$, $0$, or $1$. It changes that edge only when the two rows disagree on membership of the group. An edge's lower and upper limits sum the capacities of the groups stepping in the corresponding directions. Their difference is $\lfloor r/2\rfloor|S\triangle T|$. For each nonzero group step, reflect the decreasing coordinates in their own intervals. The reflected box splits into lines with each active coordinate increasing by one. The same clipped window then considers exactly the reachable predecessors, and the root coordinate increases by the chosen multiplicity. A zero step keeps the edge cell and adds the full group capacity to the root. Each table has one initialization and one final read, with at most six passes per group.

The visit count leaves tree selection, grouping, index generation, coordinate work, candidate collection and reduction, and arithmetic bit costs separate. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch38-tree-fill-tick-path lean="D5/S3/Combinatorics/Polycubes/TreeGroupedFillTick.path_rectangle" title="A path uses 48 cells where every star needs at least 60"}
Take left margins all one, right margins $(2,2,3,3,5)$, coarse distance $9$, and radius $2$. With axes numbered from zero, the path goes through the feasible cover rows $\{0,1,3\}$, $\{0,1,2\}$, $\{2,3\}$, and $\{4\}$. Its three edge factors are $3$, $4$, and $4$, so its table has $48$ cells. Every star on those same rows has at least $60$ cells. The path evaluator returns tick $22$.
:::

The width of each edge interval describes one coordinate at a time. Joint attainability can still distinguish the integer count box from its rational relaxation.

::: {.theorem #thm-ch38-tree-fill-tick-lattice-hole lean="D5/S3/Combinatorics/Polycubes/TreeEdgeReachabilityRefutation.result" title="Every tree has a missing integer edge state at positive capacity"}
Take left margins all one, right margins $(2,2,3,3,4)$ and coarse distance $10$. The five rows $023,123,014,24,34$ form a minimal feasible inclusion cover, with axes numbered from zero and a different membership pattern for every axis. For every positive integer $q=\lfloor r/2\rfloor$ and every rooted tree on those rows, some integer edge vector has rational counts in $[0,q]^5$ and has no integer counts in the same box. This holds with the root orientation of [@thm-ch38-tree-fill-ticks].
:::

::: {.proof}
Before complementing counts outside the root, put $q-\tfrac12$ on axes $0,1,4$ and zero on the other axes. The sum in row $014$ exceeds each other row sum by $2q-1$. This gives integer differences on every tree. Any other counts giving the same edge vector must preserve all pairwise row differences. For an integer preimage $a$, the equalities force $a_0=a_1$, $a_2=a_3$, $a_4=a_0+a_2$, and $a_2=2a_0+1-2q$. Since $0\le a_2$ and $a_0\le q$, integrality forces $a_0=q$ and hence $a_4=q+1$. Complementing the counts on selected axes is a bijection of both boxes and transports the obstruction to the evaluator's oriented coordinates.

The full proof is checked by the Lean kernel.
:::

This obstruction concerns attainable edge states. Comparing the optimal tick after relaxation requires an argument about which states attain the optimum.

A row order can also give a condition under which every integer edge state has an integer maximum height over its continuous fiber.

::: {.theorem #thm-ch38-interval-row-root-height lean="D5/S3/Combinatorics/Polycubes/IntervalRowFiber.grouped_root_height_attained" title="Two membership changes suffice for integer root-height maximizers"}
Order the covering rows along a path and use the oriented group counts and capacities of [@thm-ch38-tree-fill-ticks]. Suppose the membership bit of every occupied group changes at most twice as the rows are traversed. For any integer edge vector with a nonempty real fiber in the capacity box, there are bounded integer group counts in the same fiber whose sum is at least that of every real point in that fiber.
:::

::: {.proof}
A group column records half the parent-minus-child differences of the oriented signs. Along a path, if a bit changes twice, the two changes have opposite signs. The edge matrix therefore comes from a directed incidence matrix by deleting one dummy vertex, which supplies any missing endpoint. The edge matrix is totally unimodular. The compact maximizing face contains a vertex of the original fiber. At that vertex, the edge equations and tight coordinate bounds determine the counts uniquely. Adding the tight coordinate rows preserves total unimodularity, so the integer right-hand side forces integer counts.

The full proof is checked by the Lean kernel.
:::

The condition applies to each integer edge vector on the supplied path. A relaxation that also allows noninteger edge vectors changes the set over which the final optimum is taken.

The two-change condition can be decided from a graph when each occupied membership pattern has a side containing at most two rows. Treat the cover rows as vertices. Whenever either the members or the nonmembers of a pattern are exactly two rows, join those rows by an edge. Repeated pairs give a single edge, and a split of two rows against two contributes both pairs.

::: {.theorem #thm-ch38-two-change-cover-order lean="D5/S3/Combinatorics/Polycubes/TwoChangeCoverOrder.grouped_two_change_order_iff" title="Forced neighbors characterize two-change row orders"}
Suppose there are at least three cover rows and every occupied membership pattern has at most two members or at most two nonmembers. A bijective row order with at most two membership changes per pattern exists if and only if the forced-neighbor graph has degree at most two at every row and either has no cycle or is a single cycle spanning all rows.
:::

::: {.proof}
Close a linear order by joining its last row to its first. Changes enter and leave each membership side equally often. The closing edge adds at most one change, so the bound of two is equivalent on the line and the circle. A side of two rows gives one exit if those rows are cyclic neighbors and two exits otherwise. Thus every forced edge must lie on the circle. A cycle of forced edges must use the whole circle. When the graph has no cycle, its components are paths or isolated rows. Concatenate the components and close the resulting order.

The full proof is checked by the Lean kernel.
:::

In the five-row cover above, axes $0$ and $1$ force row $014$ next to $023$ and $123$. The nonmember pairs for axes $2$ and $3$ force it next to $34$ and $24$. Four forced neighbors rule out a two-change row order for this cover. The criterion uses the size condition on the smaller side of each pattern. For larger sides the ordering problem imposes circular contiguity of whole membership sets. For the general circular consecutive-ones property, see [Fink, Pfretzschner, and Rutter, Sections 1–2](https://arxiv.org/abs/2106.14805).

::: {.theorem #thm-ch38-threshold-three-neighbors lean="D5/S3/Combinatorics/Polycubes/IntervalThresholdObstruction.threshold_three_extensions_obstruct_two_changes" title="Three one-axis extensions force three membership changes"}
Fix nonnegative integer axis weights and a quota. Let $X$ lose, and let three distinct axes outside $X$ each make it win when added separately. If a minimal winner contains all three axes, then at least one of those three membership columns changes at least three times along every complete listing of the minimal winners. Repeated rows are allowed.
:::

The three extensions yield minimal winners that restrict to $100,010,001$ on the selected columns. The fourth row gives $111$, which would need three cyclic neighbors under the two-change bound. This is the transpose of the row-complemented three-cycle obstruction in [Safe, Theorem 6](https://arxiv.org/abs/1611.02216). For weights $(1,1,1,1,5,5,10,2)$ and quota $12$, the losing set $\{6\}$ and minimal winner $\{4,5,7\}$ give the obstruction. This obstruction also limits the rounding loss in the row-pair formula below.

For a supplied two-change row order, two linear programs recover the score over the full integer box. Write $o_i$ for the original offset of row $i$ and $c_g$ for the number of axes in group $g$ times $\lfloor r/2\rfloor$. Reflect each count $x_g$ to $y_g=c_g-x_g$ when the root row omits the group, and keep $y_g=x_g$ otherwise. Write $o'_i$ for the offset after this substitution. Let $B_{ig}$ be one when row $i$ and the root disagree on membership of $g$, and zero otherwise. Then the row score is $o'_i+2\sum_g y_g-4(By)_i$. All the offsets have the same parity $p=o_0\bmod 2$.

::: {.theorem #thm-ch38-interval-grouped-score lean="D5/S3/Combinatorics/Polycubes/IntervalGroupedScore.grouped_best_eq_residue_max" title="Two interval linear programs recover the grouped score"}
Suppose the order lists every row of a nonempty cover, with at most two membership changes per occupied group. Set $a_i=(o'_i-p)/2$. For $e=0,1$, let $S_e$ be the maximum of $4t+2\sum_g y_g+2e+p$ over real $t,y$ satisfying

$$
0\le y_g\le c_g,
\qquad
t+(By)_i\le \left\lfloor\frac{a_i-e}{2}\right\rfloor .
$$

Both programs attain integer optima at integer maximizing coordinates, and the grouped integer maximin score is $\max(S_0,S_1)$. If the original row offsets agree modulo four, then $S_{a_0\bmod 2}$ exceeds the other optimum by two and equals the maximin of the original row scores over the real count box.
:::

::: {.proof}
For fixed integer counts, put $q=\min_i(a_i-2(By)_i)$. Writing $q=2t+e$ with $e\in\{0,1\}$ gives the corresponding row constraints and recovers the original score. Conversely, each feasible integer point in either program supplies a lower bound for the original score at its counts. To evaluate either residue program, put $d_i=\lfloor(a_i-e)/2\rfloor$. For the same interval matrix $B$, the [row-pair formula](lean:D5/S3/Combinatorics/Polycubes/IntervalHeightDual.height_pair_of_intervals) says that the largest value of $2t+\sum_g y_g$ equals the least cost $d_i+d_j+\sum_{g:B_{ig}=B_{jg}=0}c_g$ over row pairs, including $i=j$. A feasible height and counts attain this value. Multiplying it by two and adding $2e+p$ gives $S_e$.

Each column of $B$ has consecutive ones because a group differs from the root only between its two changes, or from its only change to the end. A height column of ones and identity slack columns preserve total unimodularity. To see the interval step, sort the rows of any square minor and take first differences. The resulting columns are directed-incidence columns with a dummy row removed. Shifting the height by an integer lower bound makes it and the slacks fit in a bounded box, so the integer right-hand side gives integral maximizing coordinates. This uses the interval-matrix argument and integer-vertex principle from [Schrijver, Corollary 8.4c and Theorem 8.1](https://homepages.cwi.nl/~lex/files/dict.pdf).

Reflection changes offset differences by multiples of four. When the original offsets agree modulo four, all $a_i$ have the root parity. In the corresponding residue program the division is exact, so the change of height variable recovers the original real count-box optimization. The other program differs by a uniform height shift, giving a score two lower.

The full proof is checked by the Lean kernel.
:::

The [odd-radius floor formula](lean:D5/S3/Combinatorics/Polycubes/ThresholdOddRadiusTick.threshold_equal_floored_tick_at_odd_radius) takes natural weights and quota and a complete nonempty order of inclusion-minimal winners with at most two membership changes per axis. At any odd radius $r$ and any axis count $k$, the real grouped maximum $s$ gives the tick $\max(0,\lfloor(2(r+1)D-kr+s)/2\rfloor)$ for natural distance $D$. At radius one, comparison with diagonal pairs forces every minimum-cost pair to use rows of minimum size. At larger odd radii, a two-point loss would require minimum-cost pairs of both parities. Crossing gives nested unions. An omitted axis allows induction after restriction. For a covering pair, threshold exchanges and the two-change condition force one covering row inside the other pair's union. The mixed-cost bound $z+(r-1)z\le r-1$ excludes any shared gains $z$ outside that row. The remaining one-axis and multiple-axis exchanges rule out the tie. In a wall-free rectangle, the weights are absolute bilateral margin gaps, with the larger margin aligned positive and ties assigned to the right. The quota is the nonnegative part of the ceiling of $(2D-\text{base capacity}+\text{total gap weight})/2$. Every feasible positive set contains a minimal winner. With feasible signs, $D\ge k$, the supplied order and an attainable tick at width $r+1$, [@thm-ch38-grouped-exact-fill-tick] gives the least attainable tick. For left margins all one, right margins $(2,2,3)$ and $D=5$, the minimal cover is $\{\{2\},\{0,1\}\}$. At $r=3$ the intervals allow equal group values and real score $0$. Their integer grids $\{1,3\}$ and $\{2,4,6\}$ give best score $-1$. Both scores give tick $15$. At $r=2$ the residue optima are $(0,-2)$ for root $\{2\}$ and $(-2,0)$ for root $\{0,1\}$, so the winning residue depends on the root. At an even radius all original row offsets vanish. The [one-exception floor theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedEvenExceptionalColumn.grouped_even_tick_with_at_most_one_exception) still gives the exact floored tick if at most one occupied membership pattern changes more than twice. Rounding that count to the nearest integer loses at most one score unit. The remaining interval problem has an integral optimizer on that slice, and the grid gives an even tick numerator. The four-row star at radius two attains this one-unit loss. One counted exception is a membership pattern and may represent several axes. The [two-exception counterexample](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionRefutation.refutes_two_exception_floor) makes the bound sharp for arbitrary covers. Use the ordered rows $0145,0146,0346,03567,123567,12347,0247,0245$, with digits denoting axes. Their eight distinct patterns change $(2,3,1,2,2,4,2,2)$ times. At radius two the vector $(2,1,1,1,2,1,1,1)$ yields score $2$ on all rows, and their sum is $4(x_0+x_4)$, giving the real upper bound. The grid optimum is $0$. At distance eight these scores give ticks $17$ and $16$, respectively. The covered sets $0146,0247$ and the uncovered sets $0147,0246$ have equal combined axis counts. Equal combined weight excludes this cover as the complete family of minimal natural-threshold winners. The [half-grid certificate theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionHalfGrid.half_grid_of_two_point_gap) gives a finite test at radius two. Take a complete nonempty cover order at even radius with two distinct designated occupied patterns, and require at most two changes for every other pattern. If the exact integer score is $p$ and the real problem can reach at least $p+2$, half-integer normalized group counts give a score of at least that threshold on every row. Rounding both designated counts and optimizing the remaining interval slice would give an integer score above $p$ if either rounding error were strictly less than one half. Both counts therefore lie halfway between integers. Keeping them fixed and doubling the interval slice gives an integral optimizer of the scaled problem. At radius two a group with $m$ axes has doubled capacity $2m$. A doubled count $2q+e$ puts value 2 on $q$ axes, value 1 on one more axis if $e=1$, and value 0 elsewhere, with $e$ equal to 0 or 1. The capacity bound forces $e=0$ if $q=m$. Conversely, every axis probe with values in $\{0,1,2\}$ gives a feasible real count vector after grouping and halving. These probes therefore suffice to decide whether a given radius-two cover admits a two-point gap. Under these even-radius and two-exception hypotheses, take a real probe within the group capacities whose score on every row is at least $s$. If $s\ge p+2$, the [tight-row theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionTightRows.tight_exception_rows) gives a tight row for each pair of exceptional membership bits. Each such row has score exactly $s$. Rounding the two midpoint counts towards the corner adverse to that pair loses two points on its rows and loses no points on any other row. If the rows with that pair all had strict slack, the integer optimum of the resulting interval slice would exceed $p$. For the same complete cover and two-exception order, the [radius-multiple law](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionRadiusMultiples.grouped_gap_at_radius_multiples) applies when the real optimum at even radius $2h$ is exactly $p+2$, with grid optimum $p$. At radius $2nh$ for a positive integer $n$, the real optimum is $n(p+2)$ and the grid optimum is $n(p+2)-2(n\bmod 2)$. Even $n$ makes the scaled half-grid witness integral. For odd $n$, an integer optimizer attaining the real optimum would scale back to a base optimizer whose exceptional counts have odd denominators, contradicting [midpoint necessity](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionGap.midpoints_and_half_grid_of_two_point_gap). Since the integer scores are even, the grid optimum is at most the real optimum minus two once equality is ruled out. For odd $n$, pairing $n-1$ copies of the half-grid witness and adding one base grid optimizer attains that value. The eight-row cover therefore has real and grid optima $2n$ and $2n-2(n\bmod 2)$ at radius $2n$. The two-point gap also occurs for natural thresholds. The [six-axis counterexample](lean:D5/S3/Combinatorics/Polycubes/NaturalThresholdTwoExceptionRefutation.refutes_natural_threshold_two_exception_floor) uses weights $(2,2,2,1,5,4)$ and quota $10$. Order the nine minimal winning sets by the bit masks $(23,29,30,27,56,49,50,39,52)$, with axis $0$ the least significant bit. The six columns change $(7,5,2,2,2,1)$ times. At radius two, the doubled normalized counts $(1,1,1,1,2,2)$ score $2$ on every row. The scores of rows $23$ and $56$ sum to twice the doubled count on axis $4$, so a common score cannot exceed $2$. The grid optimum is $0$. The radius-multiple law gives real and grid optima $2n$ and $2n-2(n\bmod 2)$ for this cover at radius $2n$ for every positive integer $n$. For a wall-free rectangle with left margins all one, right margins $(3,3,3,2,6,5)$ and distance $16$, the positive axes of the feasible signs are exactly the winning sets of this threshold family. At width $2n+1$, the exact grid formula gives the earliest attainable tick $27n+16-(n\bmod 2)$. Substituting the real optimum into the floor formula gives $27n+16$. At width three the two ticks are $42$ and $43$. The [five-pattern bound](lean:D5/S3/Combinatorics/Polycubes/GroupedFivePatternRounding.real_lt_grid_add_two_of_at_most_five_patterns) applies to any inclusion antichain under the same even-radius, complete nonempty row order and two-exception conditions. With at most five occupied membership patterns, every feasible real score is strictly less than the grid optimum plus two. Minimal winning sets form an inclusion antichain, so the five-pattern bound and the six-pattern witness together show that six is the minimum number of occupied patterns for a two-point gap.

::: {.theorem #thm-ch38-one-exception-residue-loss lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionResidueLoss.single_exception_residue_loss" title="A score bound with one exceptional membership pattern"}
At any natural radius, fix a complete nonempty order of the cover rows and designate one occupied membership pattern. Suppose every other occupied pattern changes at most twice. For each feasible real grouped threshold $s$ there is an attainable integer grid threshold $p\ge s-3$. If the original row offsets agree modulo four, the same $p$ satisfies $p\ge s-1$.
:::

::: {.proof}
After reflection, subtract the oriented root offset from all rows. Each offset difference is a multiple of four plus a remainder in $\{0,2\}$. Removing the remainders costs at most two score points. Round the designated count, then solve the remaining interval problem on the resulting slice. This costs at most one further point. Adding back the common offset cancels its initial subtraction. Restoring the nonnegative remainders preserves the lower bound. When the original offsets agree modulo four, the remainders are zero.
:::

At odd radius in the wall-free rectangle above, retain feasible signs, $D\ge k$, a complete cover of all feasible positive sets by inclusion, and an attainable tick at width $r+1$. Let $s$ be the real optimum and $p_*$ the exact grid optimum. The integer witnesses are feasible in the real box, so $0\le s-p_*\le3$. The exact tick numerator $2(r+1)D-kr+p_*$ is even. Dividing by two and taking the nonnegative floor can therefore make the real estimate at most one tick later than the least attainable tick. If all row offsets agree modulo four, $s-p_*\le1$ makes the two ticks equal. Whether equality always holds for one exceptional pattern with mixed residues in natural-threshold covers remains open.

When two opposite directions are feasible, the parity grids give a geometric criterion for the least shift and its first width. Keep the fixed rectangular, wall-free whole-block model and reachable distance $D\ge k$. Write $A$ for the feasible signs on the $k$ bilateral axes, with $y_i=r-2t_i$ as above. The Lean proof reverses both signs and coordinates, preserving the dot products. Let $P(r)$ be the maximum of $\min_{\sigma\in A}\sigma\cdot y$ over the integer vectors $y$ in $[-r,r]^k$ with every coordinate congruent to $r$ modulo two.

::: {.theorem #thm-ch38-cooperative-fill-complementary-shift lean="D5/S3/Combinatorics/Polycubes/ComplementaryFillShift.complementary_fill_shift_classifier" title="Odd probes determine the least shift and first width"}
Assume that a feasible direction and its complement are both feasible. The least attainable full tick $F_b$ satisfies

$$
2F_{r+1}=2(r+1)D-kr+P(r).
$$

At even radii $P(r)=0$. At odd radii $P(r)$ attains a largest value, first at the positive odd radius $R_\ast$, and keeps that value at every larger odd radius. The least shift $p$ is one exactly when there is an integer vector $y$ with all coordinates odd and $\sigma\cdot y\ge0$ for every $\sigma\in A$. Otherwise $p=2$. For positive integers $s,B$ and a nonnegative integer $a$,

$$
(\forall b\ge B,\ F_{b+s}=F_b+a)
\quad\Longleftrightarrow\quad
p\mid s\ \land\ R_\ast\le B\ \land\ 2a=(2D-k)s .
$$
:::

::: {.proof}
At a probe maximizing the minimum dot product, some feasible sign attains that minimum. Its bilateral savings are an integer and equal $(kr-P(r))/2$. The exact timing inequality therefore has an attainable integer endpoint. A complementary pair bounds every minimum dot product above by zero. The zero vector realizes this bound at even radii. The odd boxes are nested on the odd lattice, so their integer maxima increase to a largest value. It is zero exactly when an all-odd vector satisfies all the sign inequalities, since each such vector belongs to some odd box.

The even and odd scores are each constant for widths from $R_\ast$ onward. If $R_\ast>1$, width $R_\ast-1$ still uses the preceding odd radius $R_\ast-2$. A shift of two crosses from that lower score to the largest odd score, so the recurrence fails there. The finite shift certificate gives the same first width for every admissible step. If the two tail scores agree, each width step increases the tick by the same amount. If they differ, each odd step switches between the two scores and cannot have constant gain for the entire tail.

The full proof is checked by the Lean kernel.
:::

For left margins $(1,1,1,1)$ and right margins $(4,2,2,2)$ at $D=7$, every feasible sign satisfies $\sigma\cdot(3,1,1,1)\ge0$. At radius one, the signs with first coordinate positive and the other three arbitrary force $y_0\ge |y_1|+|y_2|+|y_3|=3$, which the radius-one box cannot meet. Thus $(p,R_\ast)=(1,3)$. For symmetric margins $L=R=(2,2,2,2)$ with the same $D=7$, every sign is feasible. The minimum dot product at $y$ is $-\sum_i|y_i|$, and its maximum on each odd box is $-4$, already at radius one. This gives $F_b=7b-4\lfloor b/2\rfloor$ and $(p,R_\ast)=(2,1)$. The gains for their least steps are $5$ and $10$ ticks respectively. Both have growth rate $5$ with $k=4$ and $D=7$.

The criterion uses the complementary pair. For the preceding $(3,2,2,2)$ right margins with all left margins one at $D=7$, opposite capacities sum to $13$, so no pair can have both capacities at least $7$. The finite shift certificate above still applies and gives step four.

A complementary pair can coexist with an arbitrarily late first width as the dimension grows. In the wall-free Manhattan model with whole source blocks, take a positive integer $m$, put left margin one on each of the $m+1$ axes, and take right margins $(m+1,2,\ldots,2)$ with $D=2m+1$.

::: {.theorem #thm-ch38-cooperative-fill-complementary-family lean="D5/S3/Combinatorics/Polycubes/ComplementaryMarginOnset.explicit_family_profile" title="Exact first widths in a complementary margin family"}
Put $\varepsilon=0$ for odd $m$ and $\varepsilon=1$ for even $m$. For a natural radius $r$, the centered score is $P(r)=0$ at even radii and $P(r)=-\max(m-r,\varepsilon)$ at odd radii. With $k=m+1$, the least attainable full tick is given by

$$
2F_{r+1}=2(r+1)D-kr+P(r).
$$

The least step is $p=1$ for odd $m$ and $p=2$ for even $m$. For positive integer step $s$, positive integer starting width $B$, and nonnegative integer gain $a$, the recurrence $F_{b+s}=F_b+a$ holds for every $b\ge B$ exactly when

$$
p\mid s\ \land\ m-\varepsilon\le B\ \land\ 2a=(3m+1)s .
$$
:::

::: {.proof}
A direction is feasible if its first sign is positive or all its last $m$ signs are positive. The two cases give the smaller of $y_0-\sum_{j>0}|y_j|$ and $-y_0+\sum_{j>0}y_j$ as the adverse score. At odd radius the first term is at most $r-m$. The sum of the two terms is nonpositive. For even $m$ the second term is odd, so whenever the first term is nonnegative, the second is at most $-1$. Taking all tail coordinates one and $y_0=\min(r,m-\varepsilon)$ attains the bound. The complementary classifier transfers the score and first maximizing odd radius to the tick and shift formulas.

The full proof is checked by the Lean kernel.
:::

The first width is $m$ along the odd values of $m$, even within the period-one case. This varies the dimension and the rectangle. Each fixed dimension still satisfies the explicit stabilization bound above.

The first width can also be determined for two incomparable covering rows that share axes or leave axes outside their union. Keep the wall-free whole-block source model. Suppose every feasible positive set contains one of two incomparable feasible sets $S,T$, with $|S\setminus T|\le |T\setminus S|=m$. Put $c=|S\cap T|$, let $d$ count the bilateral axes outside $S\cup T$, and retain $D$ and $k$ for the nearest distance and number of bilateral axes.

Use the aligned signs on the bilateral axes. The positive sign selects the larger margin, with the right margin chosen at a tie. Weight each sign by the absolute difference of the two margins. The direction is feasible when the signed sum is at least $2D-B$, where $B$ sums both margins on each bilateral axis and twice the available margin on each other axis. Its positive set consists of the bilateral axes whose aligned signs are positive. At each positive width $b$, the least tick $F_b$ is the earliest tick at which a family of whole source blocks inside the rectangle fills the entire target block. The nearest coarse Manhattan distance from the family to the target is exactly $D$.

::: {.theorem #thm-ch38-two-row-width-onset lean="D5/S3/Combinatorics/Polycubes/TwoRowWidthOnset.two_row_exact_width_onset" title="Exact first width for even shifts of two covering rows"}
For a positive even width shift $q$ and positive starting width $K$, the recurrence $F_{b+q}=F_b+g$ has a constant gain for every $b\ge K$ exactly when
$$
K\ge m-((m+1)\bmod 2).
$$
The least such $K$ is the largest odd integer at most $m$.
:::

::: {.proof}
In the grouped nonnegative score box at even radius $r$, averaging the two covering-row scores cancels their exclusive coordinates. The remaining score is bounded above by $cr$. Setting the common coordinates to $r$ and the rest to zero attains that bound on the parity grid. At an odd radius, the [odd-grid theorem](lean:D5/S3/Combinatorics/Polycubes/OddClassBoundaryFill.odd_rectangle_cutoffs) gives $|S\setminus T|=1$ and
$$
P(r)=cr-d-\max\bigl(m-r,(m+1)\bmod 2\bigr).
$$
For a positive even shift, the [pointwise criterion](lean:D5/S3/Combinatorics/Polycubes/TwoRowWidthOnset.two_cover_even_shift_iff) gives the eventual gain $(q/2)(2D-k+c)$ immediately at even radii. At odd radii the gain takes its eventual value exactly when $m-r\le (m+1)\bmod 2$. Using $r=b-1$ gives the stated first width. At a large positive odd width the exact gain already fixes any proposed constant on the whole tail.
:::

Since $m+1\le k$, the largest first width among these rectangles is $\max(1,2\lfloor k/2\rfloor-1)$. The [complementary margin family](#thm-ch38-cooperative-fill-complementary-family) with $m=k-1$ attains it. It has all left margins one, right margins $(k,2,\ldots,2)$, and $D=2k-1$. The earlier complementary criterion also treats its odd shifts.

An odd width shift also changes the radius parity. It can have a single gain on the whole tail when the two stabilized parity branches have the same constant term after subtracting their common linear growth.

::: {.theorem #thm-ch38-two-row-odd-width-shift lean="D5/S3/Combinatorics/Polycubes/TwoRowOddWidthShift.two_row_odd_width_shift_iff" title="Exact criterion for odd shifts of two covering rows"}
In the same fixed rectangle with two incomparable covering rows, let $m$ be the larger exclusive count and $d$ the number of bilateral axes outside both rows. For a positive odd shift $q$, a positive starting width $K$, and an integer gain $g$, the recurrence $F_{b+q}=F_b+g$ holds for every $b\ge K$ exactly when
$$
d=0,\qquad m\text{ is odd},\qquad K\ge m,
\qquad 2g=q(2D-k+c).
$$
:::

::: {.proof}
Beyond the exact onset for a shift of two, the constant terms of $2F_{r+1}$ after subtracting $(2D-k+c)r$ differ by $d+((m+1)\bmod 2)$. At an even radius the constant term is $2D$. At an odd radius it is smaller by that difference. An odd shift can produce the same gain starting from each parity exactly when the difference vanishes. A recurrence for an odd shift also gives one for twice that shift at the same starting width, so the even-shift theorem supplies the necessary onset. When $d=0$ and $m$ is odd, both constant terms agree at every width from $m$ onward.
:::

For unit left margins and right margins $(7,4,2,2,2)$ at $D=14$, the minimal positive sets are $\{1,2\}$ and $\{1,3,4,5\}$. Every feasible direction needs the first axis, and it must take either the second axis or all three lighter axes. Here $m=3$ and $d=0$, so the least shift is one, with gain twelve from width three onward. With one more axis having both margins one and distance $D=15$, the same minimal rows leave that axis outside their union. The first width is still three, and the least shift is now two with gain twenty-five.
