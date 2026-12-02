# 38.12 Ontological Equivalence of Spatial and Temporal Motion and Observer-Memory Schur Classification: Unlabeled Ternion Arcs, Transposing Pythagoras into the Minkowski Minus Sign, and Three Memory-Capacity Regimes {#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split}

> *"Motion in space and motion in time are equivalent; an observer's ability to distinguish them is merely a forced classification by the observer's memory."*

Having ascended in [§38.1–§38.11](ch39-s01-substrate-free-self-reference.md) from substrate-free self-reference $p \equiv \text{*}p$ and $720^\circ$ spinor spacetime weaving ([§38.3](ch39-s03-spinors-and-spacetime.md)) to Indra's net and lucid integration ([§38.11](ch39-s18-psychology-of-god.md))—atop infinity-free finite rational mathematics $\mathbf{Math}_\Omega$ ([§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)) and the zero-axiom Lean 4 foundation `OmegaMath` ([§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)) on the compact ternion three-sphere $\mathbb{T}_3 \cong S^3(1)$ of [Chapter 32](ch32-inexpressible-ternions-and-three-dimensional-field.md)—we can now confront an unexamined premise running from Newtonian mechanics to Einstein–Minkowski spacetime: even after special relativity merged space and time into a four-dimensional continuum, physics textbooks still treat the **temporal coordinate** (carrying $+c^2 dt^2$) and the **spatial coordinates** (carrying $-dx^2$) as two intrinsically opposite geometric species. Yet on the origin-free ternion manifold of [Chapter 39](ch39-axiom-omega-grand-unification.md)'s mother axiom $\mathrm{AXIOM}\text{-}\Omega$, **no intrinsic "time axis" or "space axis" exists at the ontological level—the universe executes only one isotropic minimal circular-arc transport $[x, y, z]$; what an observer experiences as "flowing through time" versus "moving through space" is a forced Schur-complement classification imposed by the observer's bounded `0`-jet memory window $\mathcal{W}_M$, claiming the in-window projection as "time" and externalizing the orthogonal overflow residual as "space" (`MODEL`)!**

---

## 38.12.1 Absolute Equivalence at the Ontological Layer: Arcs Carry No Labels, Motion Is One {#sec-ch38-12-1}

Once local observer coordinate charts are removed, on the ontological carrier of $\mathrm{AXIOM}\text{-}\Omega$ and $\mathbf{Math}_\Omega$—locked by the constant-free unit-quaternion bijection [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), the chord-deficit reading identity [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), and basepointed heap factorization [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul) (`LEAN ✓`)—every tick of the universal comparison cadence $\nu_0$ performs one and the same geometric act: transporting state along a minimal circular arc $\Gamma \subset \mathbb{T}_3$ of rational fidelity $\kappa \in \mathbb{Q} \cap [0, 1]$ (chord-deficit progress $s = 1 - \kappa \in \mathbb{Q} \cap [0, 1]$):

1. **Identical Underlying Operators**: Whether an observer describes a step as "the same object persisting from one beat to the next" or "comparing here to there at a single instant," the underlying algebraic operator is identical—origin-free Prüfer–Baer heap transport $[x, y, z]$, governed by the heap reflection power law [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), shift-invariant fidelity spacing [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), and integer-coefficient Chebyshev recurrence [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev) (`LEAN ✓`) across the `{0, 1/2, 1}` causal-jet ladder ([§39.6](ch39-s30-past-present-future-rational-jet-triad.md), `MODEL`) and the dual-arc primordial spacetime body $\mathcal{B}_\Omega$ ([§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope));
2. **Equal Master-Cadence Budget**: On $\mathbb{T}_3$ itself, neither "seconds" nor "meters" are engraved upon $\Gamma$—persisting for one internal beat and stepping across one spatial address consume the exact same normalized unit comparison budget $\mathbf{1}$ (interfacing with the universal-cadence reading of [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) and [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md), `MODEL`).

---

## 38.12.2 How Memory Carves Spacetime Apart: Orthogonal Schur Splitting Across the Gram Memory Window {#sec-ch38-12-2}

If every objective circular arc is isotropic, how does a bounded observer immediately tell apart "growing older (temporal motion)" and "walking across a room (spatial motion)"? The sole classification scalpel is **the observer's finite memory window $\mathcal{W}_M$**.

Within the `{0, 1/2, 1}` pure rational architecture, "memory" is not a vague psychological metaphor: it is a closed subspace $\mathcal{W}_M = \operatorname{span}\{m_1, m_2, \dots, m_M\} \subset \mathcal{H}$ of dimension (slot capacity) $M = \dim\mathcal{W}_M$ of frozen **`0`-jet past-anchor registers** maintained by the observer to preserve self-continuity (corresponding physically to internal bound-state degrees of freedom and computationally to a fixed-length `KV-Cache` history window, `MODEL`). Whenever a normalized unit-budget transition state $\psi \in \mathcal{H}$ ($\lVert\psi\rVert^2 = 1$) executes one arc step, the closed-subspace orthogonal-complement projection identities [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), complementary-context probability Pythagoras [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), and pinching Hilbert–Schmidt Pythagoras [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) together with discarded coherence mass [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) (paired with the attained Hermitian Schur minimum [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), `LEAN ✓`) enforce $P_{\mathcal{W}_M}^2 = P_{\mathcal{W}_M}$, $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$, and $P_{\mathcal{W}_M} P_{\mathcal{W}_M^\perp} = 0$, cleaving the exact same objective arc into two orthogonal shares (the norm decomposition is `manual derivation` + `LEAN ✓`; naming the two shares "temporal motion" and "spatial motion" is `MODEL`):

$$
\underbrace{\kappa_{\mathrm{mem}} := \lVert P_{\mathcal{W}_M}\psi\rVert^2}_{\substack{\text{Projected inside memory }\mathcal{W}_M\\\textbf{Classified as "Temporal Motion"}}} \;+\; \underbrace{\bigl(1 - \kappa_{\mathrm{mem}}\bigr) = \lVert P_{\mathcal{W}_M^\perp}\psi\rVert^2}_{\substack{\text{Orthogonal overflow in }\mathcal{W}_M^\perp\\\textbf{Classified as "Spatial Motion"}}} \;\equiv\; \mathbf{1}.
$$

Connect the two ports to identical lamps and remove their labels. For a real planar window with axis $\alpha$ and a probe at angle $\phi$, the dimmer lamp reads $m_\alpha(\phi)=\min\{\cos^2(\phi-\alpha),\sin^2(\phi-\alpha)\}$. Turning the probe through $90^\circ$ exchanges the lamps. Even a $45^\circ$ turn leaves some windows indistinguishable. For example, windows at $-\pi/16$ and $\pi/16$ agree at both $\phi=0$ and $\phi=\pi/4$. Probe them again at $\phi=\pi/8$ and the smaller shares are $\sin^2(3\pi/16)$ and $\sin^2(\pi/16)$, respectively.

This $22.5^\circ$ spacing also maximizes the worst-case resolving power of two preparations. Let $h\in[0,\pi/4]$ be the angle between two windows after allowing a swap with the orthogonal complement, and measure their separation by $s=\sin h$. With probe angles $0,\pi/8$, one or both dimmer-lamp readings differ by at least $s\sin(\pi/8)$. The window axes $-\pi/16$ and $3\pi/16$ attain equality. Use [@conj-riemann-hypothesis] for the critical-line input and drive the planar probe with the normalized phase of the first positive zeta ordinate $\gamma_1$, so $\phi=\gamma_1t$. The shortest optimal separation in log-time is then $\pi/(8\gamma_1)\approx0.02778257644$. This error coefficient applies to the planar experiment. The assignment of its two complementary readings to space and time belongs to the observer model. [Worst-case derivation and first-zero calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264050619)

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
The two-zero phase average is smooth at the origin. With the entire positive spectrum, the high-frequency tail gives $1-\operatorname{Re}F(t)$ a leading term $t\log(1/t)/(4W)$. Once the linear variation shared by the four samples is removed, their departure from an affine function determines the worst resolution. Thus halving a short sampling interval cuts the smallest reading difference relative to window distance to about one quarter of its value for two zeros, and to about one half for the full positive spectrum. [Two-zero calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264136371) · [Full positive-spectrum derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264561982)
:::

Over the rational carrier $\mathbb{Q}^d$ of $\mathbf{Math}_\Omega$, choosing any pairwise-orthogonal nonzero rational basis $\{u_1, \dots, u_M\}$ of $\mathcal{W}_M$ ($i \neq j \implies \langle u_i, u_j\rangle = 0$) yields $P_{\mathcal{W}_M}\psi = \sum_{j=1}^M \frac{\langle \psi, u_j\rangle}{\langle u_j, u_j\rangle} u_j$ and the exact rational memory share

$$
\kappa_{\mathrm{mem}}(\psi \mid \mathcal{W}_M) \;=\; \sum_{j=1}^M \frac{\langle \psi, u_j\rangle^2}{\langle u_j, u_j\rangle\,\langle \psi, \psi\rangle} \;\in\; \mathbb{Q} \cap [0, 1]
$$

using four-operation rational arithmetic alone—**with zero square roots and zero transcendentals** (`manual derivation`):

1. **In-Window Projection $\kappa_{\mathrm{mem}} \longrightarrow$ Classified as "Time" (Longitudinal Self-Overwrite)**: The share $\kappa_{\mathrm{mem}}$ aligning coaxially with existing memory records $\{m_k\}$ (continuing $[m_t, m_{t-1}, m_t]$) and overwriting internal identity registers is experienced as "the self remaining in place while proper time advances by $\Delta\tau$." Without cross-frame memory comparison, no sensation of temporal passage can arise;
2. **Out-of-Window Schur Residual $1 - \kappa_{\mathrm{mem}} \longrightarrow$ Classified as "Space" (Transverse Address Shift)**: The $90^\circ$-orthogonal Schur residual $\psi_\perp = (I - P_{\mathcal{W}_M})\psi \in \mathcal{W}_M^\perp$ that cannot be absorbed as an internal state update—yet cannot vanish under unit budget conservation—is externalized by the observer as "my internal identity stayed fixed, while my external spatial address shifted by $\Delta x$."

In one sentence: **time is change written inward into memory; space is change that overflows memory and is pushed outside the door (`MODEL`)!**

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="isotropic-arc-memory-schur-split" height="540"}
**Unlabeled Objective Arc and Observer-Memory Schur Split (`isotropic-arc-memory-schur-split`).** No intrinsic time or space axis is drawn on the violet ternion sphere $\mathbb{T}_3 \cong S^3(1)$, which carries one motionless objective arc $\Gamma$ of unit comparison budget; drag the amber handle or select a rational slope $p/q$ to tilt the cyan memory subspace $\mathcal{W}_M$, watching the exact same arc split into $\kappa_{\mathrm{time}} = \frac{q^2}{p^2+q^2}$ (cyan in-window memory overwrite) and $\kappa_{\mathrm{space}} = \frac{p^2}{p^2+q^2}$ (magenta orthogonal overflow) summing identically to $\mathbf{1} = 1.0000$ (e.g. $p/q = 3/4$ gives $\frac{16}{25} + \frac{9}{25} = 1$; `orthogonal_complement_projection_identities` and `schur_quadratic_is_least` carry green `LEAN ✓` badges).
:::

---

### One orthogonal memory window and two successive windows {#sec-ch38-12-memory-window-composition}

`ARGUED` On a real finite inner-product space, let $P,Q$ be orthogonal projections onto two memory windows. Compare a single-window retained energy $\|Rx\|^2$ with $\|QPx\|^2$ on the same unit input. Equality for every input holds exactly when $R=PQP$. Here $T=PQP$ satisfies $T-T^2=[(I-P)QP]^\top[(I-P)QP]$, so $T$ is a projection exactly when $PQ=QP$. In that case $R=PQ$ projects onto the intersection and the two vector reports agree too.

The best uniform energy error over real projections is

$$
\inf_R\|PQP-R\|_{\rm op}
=\max_{\lambda\in\sigma(PQP)}\min(\lambda,1-\lambda)
=\frac{1-\sqrt{1-4\|PQ-QP\|_{\rm op}^2}}2.
$$

Thresholding $PQP$ at $1/2$ attains the eigenvalue-wise error. Weyl's inequality bounds every competing projection by that error because its eigenvalues are zero or one. In $\operatorname{ran}P\oplus\ker P$, the commutator has off-diagonal blocks $PQ(I-P)$ and its negative transpose. Its squared norm is $\|T-T^2\|_{\rm op}$, which gives the last equality.

For two real rays in a plane with unit generators $u,v$, set $c=u^\top v\ge0$ by choosing their signs and $s=\sqrt{1-c^2}$. For the vector reports, $\inf_R\|QP-R\|_{\rm op}=\min\{c,\sqrt{(1-c)(1+s)/2}\}$. The zero projection achieves $c$. For a rank-one competitor $ww^\top$, write $x=w^\top(QP+PQ)w/2$. The error matrix has squared Frobenius norm $c^2+1-2x$ and determinant $x-c^2$. Its largest squared singular value is $(c^2+1-2x+\sqrt{(1-c^2)(1+3c^2-4x)})/2$, decreasing in $x$. The angle bisector maximizes $x$ at $c(1+c)/2$ and gives the stated second value. The identity has error at least one on $\ker P$. The two optima tie at $c=3/5$. Near coincident rays of angle $\theta$, the vector error is $\theta/2+O(\theta^2)$ and the energy error is $\theta^2+O(\theta^4)$. The infima are unchanged if $R$ has rational entries, by density in each rank. At $c=3/5$, the rational generators $(1,0),(3/5,4/5)$ have rational bisector ray $(2,1)$.

On a restricted input subspace $K$, a single vector projection representing $M=QP|_K$ exists exactly when $x-Mx$ is perpendicular to $M(K)$ for all $x\in K$. In that case projection onto $M(K)$ suffices. For energy reports let $A=P_KPQP|_K$. A projection on $K\oplus L$ with this compression exists exactly when $A(I-A)=BB^\top$ for some $B:L\to K$. The upper-left idempotence equation gives necessity. Conversely set

$$
R=\begin{pmatrix}A&B\\B^\top&B^\top A^+ B\end{pmatrix}.
$$

Writing $R=VV^\top$ for $V=\binom{A^{1/2}}{B^\top(A^+)^{1/2}}$ gives $V^\top V$ equal to the projector onto $\operatorname{ran}A$, since $BB^\top=A(I-A)$. The real auxiliary dimension is the rank of the defect. Over rational orthonormal coordinates, $A^+$ is rational and the minimum dimension is the least column number of a rational Gram factor. Rational $LDL^\top$ and four squares bound it by four times the real dimension. The factor four is sharp for $A=1/8$. Here $A(I-A)=7/64$ is a sum of four rational squares from $(2,1,1,1)/8$. A three-square representation would give $7d^2$ as three integer squares, impossible modulo eight after removing factors of four. The value $1/8$ occurs by applying coordinate projection onto $e_1$ and then projecting onto the rational ray $(1,2,1,1,1)$.

### The exact rational auxiliary dimension in the worst case {#sec-ch38-12-rational-memory-overhead}

`ARGUED` Write $r=\operatorname{rank}(A(I-A))>0$. The minimum rational auxiliary dimension is at most $r+3$, and this bound is attained for every positive rank. In a rational $LDL^\top$ decomposition of the defect, let $H$ be its positive diagonal part of size $r$. The form $\langle1\rangle^{r+3}\oplus(-H)$ has signature $(r+3,r)$. Meyer's theorem gives a rational isotropic vector in any indefinite rational form of dimension at least five. After removing each rational hyperbolic plane, the remaining signature is $(r+3-j,r-j)$, down to $(4,1)$ just before the last removal. The $r$ mutually orthogonal isotropic directions form a subspace whose projection to the negative summand is injective, since the positive summand contains no nonzero isotropic vector. It is thus the graph of a rational map $J$ with $J^\top J=H$. This gives a rational Gram factor of the defect with at most $r+3$ columns.

For sharpness take $A=\operatorname{diag}(1/2,\ldots,1/2,1/8)$ of size $r$. Its defect is $\operatorname{diag}(1/4,\ldots,1/4,7/64)$. The first $r-1$ rows of any Gram factor, scaled by two, are orthogonal unit rational vectors. Rational Householder reflections send them to the first $r-1$ coordinate axes while preserving the lengths and inner products. The last row then needs at least four remaining coordinates by the three-square obstruction for $7/64$. Hence every rational factor has at least $r+3$ columns. This $A$ comes from the direct sum of two-window blocks with coordinate projection followed by projection onto $(1,1)$ for each $1/2$ block and onto $(1,2,1,1,1)$ for the final block.

### Retained-energy error with a fixed auxiliary dimension {#sec-ch38-12-memory-window-budget}

`ARGUED` Let $A=P_KPQP|_K$ be the two-window retained-energy observable on the real input space $K$. Sort the distances of its eigenvalues from $\{0,1\}$ as $d_1\ge\cdots\ge d_n$, counting multiplicity and appending zeros. Among single-window projections on $K\oplus\mathbb R^k$, the best uniform error on unit inputs in $K$ is $d_{k+1}$.

To see this, a positive contraction $C$ is a compression of one such projection exactly when $\operatorname{rank}(C(I-C))\le k$. The upper-left block identity gives the lower bound on auxiliary dimension, and a spectral Gram factor attains it. If $\|A-C\|\le e$, pair the ordered eigenvalues of $A$ and $C$. Weyl's inequality puts them within $e$. Every eigenvalue of $A$ farther than $e$ from both endpoints must be paired with an interior eigenvalue of $C$, and there are at most $k$ of these. To attain $d_{k+1}$, keep the $k$ most distant eigenvalues in the eigenbasis of $A$ and round the others to the closer endpoint. For the full two-window input, $A=PQP$. If $s_j$ are the decreasing singular values of $PQ(I-P)$, then $d_j=(1-\sqrt{1-4s_j^2})/2$ by the defect identity.

In standard rational coordinates the infimum remains $d_{k+1}$. A rational matrix $V$ with independent columns can approximate any chosen real basis of a projection's range. Its projection matrix $V(V^\top V)^{-1}V^\top$ varies continuously with $V$. For $A=1/8$ and $1\le k\le3$, the lower bound is zero and is unattained over the rationals by the three-square obstruction for $7/64$.

For that scalar example restrict the single window to a primitive integer ray $(q,p_1,\ldots,p_k)$ of height at most $H$. The discrepancy is $|7q^2-\sum_i p_i^2|/[8(q^2+\sum_i p_i^2)]$, at least $1/[8(k+1)H^2]$ when $1\le k\le3$. For the matching upper bound use $p_j+q_j\sqrt7=(8+3\sqrt7)^j$ with all other auxiliary coordinates zero. The rays have heights $p_j$ and consecutive heights satisfy $p_{j+1}<16p_j$. Their discrepancies are $1/[8(p_j^2+q_j^2)]$. The optimum is therefore of order $H^{-2}$ for $1\le k\le3$, while $k=4$ gives exact energy at height two via the ray $(1,2,1,1,1)$.

### The four rational auxiliary overheads {#sec-ch38-12-rational-overhead-classes}

`ARGUED` Let $H=\langle h_1,\ldots,h_r\rangle$ be the positive definite part of a rational diagonalization of the energy defect $A(I-A)$. Its least rational Gram column count is $r+s$, where $s$ is the least dimension of a positive definite rational form $W$ with $H\oplus W\simeq\langle1\rangle^{r+s}$. A rational isometric embedding gives a rational orthogonal complement, and a direct-sum isometry gives the reverse implication.

Write $d$ for a positive representative of the determinant class of $H$. At each place $v$ write $(\cdot,\cdot)_v$ for the Hilbert symbol, $\epsilon_v(H)=\prod_{i<j}(h_i,h_j)_v$ and $\tau_v=\epsilon_v(H)(d,d)_v$. Test the following possibilities in order:

1. $s=0$ is possible exactly when $d$ is a square and every $\epsilon_v(H)=1$.
2. $s=1$ is possible exactly when every $\tau_v=1$, because the complement must be $\langle d\rangle$ up to isometry.
3. $s=2$ is possible exactly when $\tau_v=1$ at each place where $-d$ is a square.
4. $s=3$ suffices by the preceding Meyer argument.

The first two tests use the determinant and Hasse invariants of the standard form. For the third test, a binary complement of determinant class $d$ has local presentation $\langle a,d/a\rangle$ and Hasse sign $(a,-d)_v$. At split places this forces sign $1$, and at the other finite places either sign is attainable by nondegeneracy of the Hilbert pairing. Choose a positive definite complement at the real place. The signs $\tau_v$ are trivial outside finitely many places and have product one by Hilbert reciprocity. The existence theorem for rational quadratic forms gives a positive definite binary complement with these invariants. The determinant of the sum is a square and its Hasse signs are all one, so Hasse–Minkowski identifies it with the standard form. The finite tests only need the place $2$ and odd primes appearing in the numerators or denominators of the $h_i$.

At any positive rank $r$, use $r-1$ scalar energy values $1/2$ and a last value among $1/2,1/3,1/4,1/8$. The last defects $1/4,2/9,3/16,7/64$ require respectively one, two, three or four rational squares. For $3/16$ the two-square obstruction follows from descent modulo three, and for $7/64$ the three-square obstruction is the one above. Rational Householder alignment puts the preceding $r-1$ scaled unit rows on coordinate axes, so the last defect gives the exact overhead. An energy value $1/j$ arises by projecting first onto a coordinate axis and then onto the all-ones ray in $\mathbb Q^j$. Thus each overhead occurs in the two-window model.

### Recovering the energy budget from the cross block {#sec-ch38-12-memory-cross-block}

**Finite projection model (`MODEL`).** For a full input split into $U=\operatorname{ran}P$ and $V=\ker P$, write the second projection as $Q=\bigl(\begin{smallmatrix}A&B\\ B^*&D\end{smallmatrix}\bigr)$ in this order. The energy operator $PQP$ is $A$ on $U$ and zero on $V$. Suppose the observer reads only the cross block $B\colon V\to U$. At a positive singular value $s$, let $J_s=B|_{V_s}/s$ identify its right and left singular spaces. The fiber consists of

$$
A_s=\tfrac12 I+\sqrt{\tfrac14-s^2}\,H_s,\qquad D_s=I-J_s^*A_sJ_s,
$$

where $H_s$ is any self-adjoint involution on $U_s$. To see this, expand $Q^2=Q$ to get $A(I-A)=BB^*$, $D(I-D)=B^*B$ and $AB+BD=B$. Both diagonal blocks preserve their respective singular spaces. On each positive singular pair the displayed formulas solve all three identities. On the two kernels one may choose independent orthogonal projections. In particular every rectangular $B$ of norm at most $1/2$ occurs. A singular value of multiplicity $r$ with $0<s<1/2$ permits a choice of any positive eigenspace of $H_s$. The full energy is unique exactly when $\ker B^*=0$ and every positive singular value is $1/2$.

The optimal energy error with $k$ auxiliary coordinates is constant on this fiber. For $k<\min(\dim U,\dim V)$ it is $E_k(B)=f(\sigma_{k+1}(B))$, with $f(s)=(1-\sqrt{1-4s^2})/2$. For larger $k$ it is zero. The exact modulus of $E_k$ for a report perturbation of size $\delta\in[0,1/2]$ in operator norm is $\sqrt{\delta(1-\delta)}$. Singular values move by at most $\delta$. By convexity of $f$ the largest increment is between $1/2-\delta$ and $1/2$. Equality is attained with $k+1$ identical entries at each of these two values, on common singular directions. For rational $t\in[0,1]$, the single-direction choices $s=(1-t^2)/(2(1+t^2))$ and $A_s=1/2\pm t/(1+t^2)$ show equality along rational projections at $\delta=t^2/(1+t^2)$.

If a compatible observation $\widetilde B$ is known within $\varepsilon$ in operator norm, write $\tilde s=\sigma_{k+1}(\widetilde B)$. The compatible energy interval is exactly

$$
\left[f\bigl(\max(0,\tilde s-\varepsilon)\bigr),f\bigl(\min(1/2,\tilde s+\varepsilon)\bigr)\right].
$$

For any target singular value in the indicated interval before applying $f$, keep the observed singular vectors and clip all singular values to $[0,1/2]$. Place the target in slot $k+1$, raising earlier entries or lowering later entries as needed. The observed order ensures that each change stays within $\varepsilon$. The resulting matrix is a realizable cross block, so every interval value is attainable. The interval midpoint is minimax under absolute loss. Its worst error over all compatible observations is $\tfrac12\sqrt{w(1-w)}$ for $w=\min(2\varepsilon,1/2)$. A midpoint observation of the two common-direction extremizers at distance $w$ attains this bound.

### The sharp energy change as the windows move {#sec-ch38-12-memory-window-motion}

**Finite projection model (`MODEL`).** For two orthogonal projections $P,Q$ of ranks $p,q$ on $\mathbb R^n$, let $E_k(P,Q)$ denote the best uniform retained-energy discrepancy of a single window with $k$ auxiliary coordinates. Put $m=\min(p,n-p,q,n-q)$. If $k\ge m$, then $E_k=0$ because $B=PQ(I-P)|_{\ker P}$ has rank at most $m$. Here the bound by $n-q$ follows from $PQ(I-P)=-P(I-Q)(I-P)$.

For $k<m$, vary both windows at fixed ranks within operator-norm allowances $\|P-P'\|\le\delta_P$ and $\|Q-Q'\|\le\delta_Q$ in $[0,1]$. The largest possible change of $E_k$ is

$$
\tfrac12\sin(2\alpha),\qquad \alpha=\min\{\arcsin\delta_P+\arcsin\delta_Q,\pi/4\}.
$$

To obtain the upper bound, let $U=\operatorname{ran}P$ and $W=\operatorname{ran}Q$. The angle of a unit vector $x$ to $W$ is $\arccos\|Qx\|$, with value $\pi/2$ when $W=0$. By Rayleigh min–max, the $j$-th principal angle in increasing order is the minimum over $j$-dimensional subspaces of $U$ of the largest vector angle on that subspace. When $W$ moves, each unit vector of $W$ is within angle $\arcsin\delta_Q$ of a unit vector of $W'$. Indeed its orthogonal residual to $W'$ is at most $\delta_Q$. Using nearest unit vectors and the angular triangle inequality in both directions gives the same bound for the vector angles. When $U$ moves, the polar isometry $T$ of $P'|_U$ identifies $U$ with $U'$ for $\delta_P<1$. Its displacement angle is at most $\arcsin\delta_P$ because $\langle x,Tx\rangle=\langle x,(PP'P|_U)^{1/2}x\rangle\ge\sqrt{1-\delta_P^2}$ for every unit $x\in U$. Transporting the test subspaces by $T$ yields the claimed sum bound for every principal angle. An allowance of $1$ gives the angular bound directly from the range of angles.

Fold each principal angle $\theta$ to $\min(\theta,\pi/2-\theta)$. Folding is 1-Lipschitz and has range $[0,\pi/4]$. The corresponding endpoint distance is the squared sine of the folded angle. The derivative of the squared sine is increasing on this range, so the greatest change between folded angles at distance at most $\alpha$ is from $\pi/4-\alpha$ to $\pi/4$. Sorting these endpoint distances preserves the bound. For equality, take $k+1$ orthogonal planes and a pair of lines at angle $\pi/4$ in each. Rotate the lines toward each other by a total angle $\alpha$, splitting it within the two angular allowances. A planar rotation through angle $\beta$ changes its line projector by $\sin\beta$ in operator norm. Use fixed coordinate subspaces of the needed ranks in the remaining coordinates. Their projectors commute and contribute zero endpoint distances. The $k+1$ planes attain the bound.

In the one-moving-window extremizer at fixed $P$, the cross-block perturbation is $\sin^2\alpha$, while the change of $E_k$ is $\sin\alpha\cos\alpha$. This gives the square-root inverse law for the projected report even though the energy discrepancy varies to first order in the window angle.

### The critical-line Cayley phase as a memory-window input {#sec-ch38-12-memory-rh-cayley}

**Conditional finite projection model (`MODEL`).** Assume the classical Riemann hypothesis. For a positive zero ordinate $\gamma>1/2$ set $\rho=1/2+i\gamma$. Use the [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) phase $\arg((\rho-1)/\rho)=2\arctan(1/(2\gamma))$. In a real Euclidean plane choose the two window lines at half this angle. The spectral endpoint distance and the positive cross-block singular value are then

$$
d(\gamma)=\frac{1}{1+4\gamma^2},\qquad s(\gamma)=\frac{2\gamma}{1+4\gamma^2}.
$$

Both decrease with $\gamma$. On an orthogonal sum of finitely many such planes, the optimal auxiliary error $E_k$ therefore selects the $(k+1)$-st smallest source ordinate when that index exists, with multiplicities. On $[T,2T]$ for $T\ge1$, their derivatives have absolute values of orders $T^{-3}$ and $T^{-2}$, respectively. Hence a height difference $h$ gives readout differences of orders $hT^{-3}$ and $hT^{-2}$. Under absolute noise $\varepsilon$ on the continuous band, inverse height errors have orders $\min(T,\varepsilon T^3)$ and $\min(T,\varepsilon T^2)$. For the upper bounds invert the compatible interval by monotonicity. For the lower bounds take two heights separated by a sufficiently small constant times the claimed scale and use the midpoint of their readouts as a common noisy value. A known discrete list has its own resolution threshold. Any two distinct ordinate candidates are uniformly distinguishable exactly when their scalar values differ by more than $2\varepsilon$.

The phase projection has an exact fiber away from the critical line. Take $\sigma=1/2+u$ with $|u|<1/2$, and set $z=(\sigma-1+i\gamma)/(\sigma+i\gamma)$. At a fixed critical-line height $\gamma_0>1$, write $r=\gamma_0-1/(4\gamma_0)$. Multiplication by $\sigma-i\gamma$ shows that the ratio of the real and imaginary parts is $(\gamma^2+u^2-1/4)/\gamma$. The phase of the critical-line input thus recurs at the unique positive solution of

$$
\gamma^2-r\gamma+u^2-\tfrac14=0,\qquad \gamma_0-\gamma=\frac{u^2}{\gamma+1/(4\gamma_0)}.
$$

The two memory readouts are identical for these comparison inputs on the first-quadrant phase branch. The complex modulus supplies additional information since $|z|^2-1=(1-2\sigma)/(\sigma^2+\gamma^2)$. It vanishes exactly on the critical line.

The native bilateral letter with $a=b=(1+i+j+k)/2$ fixes $1$ and sends $i$ to $j$ by quaternion conjugation. With a separately prepared real unit input $v_\gamma=\sqrt c+\sqrt{1-c}\,i$ for $c=\cos(\tfrac12\arg((\rho-1)/\rho))$, the inner product of the input and its image is exactly $c$. The two lines therefore realize the required half-angle. This construction uses a height-dependent preparation, one orthogonal copy per input occurrence, and the ability to project onto the two lines. With rational projective preparation, the overlap of a line with its native image must be rational. Exact realization in that setting requires $\gamma^2\in\mathbb Q$. A procedure that supplies the height-dependent preparations and all memory readouts from the native gates alone remains `OPEN`.

### Measuring the radial information absent from the phase {#sec-ch38-12-reciprocal-cayley-radii}

**Finite radial readout (`MODEL`).** Put $z=(\rho-1)/\rho=Re^{i\alpha}$ and $r=\log R$. The reflection $\rho\mapsto1-\bar\rho$ sends $z$ to $1/\bar z$, preserving $\alpha$ and changing $r$ to $-r$. The zeta functional equation and conjugation give this symmetry with multiplicity in a complete finite height band. Under classical RH the log-radius list is identically zero. The line comparisons above use $\alpha$. A separate radial readout must retain $R$ through the preparation for the normalized rotor.

Suppose the instrument reports $y_i=g+r_i+e_i$ with one unknown common gain $g$ in log units and $|e_i|\le\eta$. For a nonempty symmetric clean list let $a=\max_i|r_i|$. If $M=\max_i y_i$ and $m=\min_i y_i$, then

$$
\left|\frac{M+m}{2}-g\right|\le\eta,\qquad
\left|\frac{M-m}{2}-a\right|\le\eta.
$$

The two clean extremes are $g+a$ and $g-a$, each of which moves by at most $\eta$. The gain bound is attained in the minimax sense by two gains differing by $2\eta$ and the same template. For amplitude use the same gain and symmetric templates with amplitudes $a$ and $a+2\eta$. In each case the midpoint observations fit both inputs. The amplitude witness uses the continuous model class.

For testing a specified symmetric template against the zero list with unknown gain, the exact threshold for uniform discrimination is $a>2\eta$. The null can produce a report exactly when its range is at most $2\eta$. A template with $a>2\eta$ always produces a greater range, while for $a\le2\eta$ the reports $g+r_i/2$ are admissible under both hypotheses. This uses only the unordered multiset. For an independently matched pair, the two readings also give the signed contrast $(y_1-y_2)/2$ up to error $\eta$ and cancel any gain that is common to that pair.

For $\rho=1/2+u+i\gamma$,

$$
r=-\operatorname{artanh}\!\left(\frac{u}{\gamma^2+u^2+1/4}\right).
$$

The magnitude increases with $|u|$ and decreases with $\gamma$ in the positive-height strip. For $T\ge1$ and $0<\delta<1/2$, the smallest amplitude of a reflected comparison pair in $[T,2T]$ with $|u|\ge\delta$ is

$$
a_*(T,\delta)=\operatorname{artanh}\!\left(\frac{\delta}{4T^2+\delta^2+1/4}\right).
$$

The pair at height $2T$ and offsets $\pm\delta$ attains this value. Thus the radial tolerance for the continuous comparison family is $\eta<a_*(T,\delta)/2$, whose upper endpoint is asymptotic to $\delta/(8T^2)$ at fixed $\delta$. A specified zero catalogue uses its actual amplitude $a$ in the exact test. Realizing the continuous extremizer with a zeta zero catalogue remains open.

#### The radial test with missing and corrupted observations {#sec-ch38-12-reciprocal-radii-outliers}

**Finite radial readout (`MODEL`).** Let $W_h(r)$ be the narrowest interval width containing at least $h$ entries of the log-radius list $r$, counted with multiplicity, with $W_0=0$. Allow at most $e$ erasures and at most $k$ arbitrary corruptions among the surviving entries. Each hypothesis may have its own unknown common gain. A report of length $\ell$ is compatible with the zero template exactly when $\max(0,n-e)\le\ell\le n$ and $W_{\max(0,\ell-k)}(y)\le2\eta$.

Put $q=e+2k$ and $h=\max(0,n-q)$. The zero template and $r$ can give the same report exactly when

$$
W_h(r)\le4\eta.
$$

At least $h$ positions are good under both descriptions. The clean radii at these positions lie within $2\eta$ of the difference of the gains. For the converse choose $h$ entries in a shortest interval, center the gain difference on their range and report the midpoint of the two adjusted clean values there. Erase up to $e$ other entries and partition the remaining positions into two sets of size at most $k$. On each such set use the clean value under the hypothesis for which it is good. For a fixed observed erasure pattern, restrict the list to the survivors and use their number in place of $n$, with no further erasures.

Suppose the full list is reciprocal and at least $m$ pairs have magnitude at least $a>0$. The sharp minimum of $W_h(r)$ over such lists is

$$
\begin{cases}
2a & q<m,\\
a & m\le q<\min(2m,\lceil n/2\rceil),\\
0 & q\ge\min(2m,\lceil n/2\rceil).
\end{cases}
$$

Fewer than $m$ omissions leave an extreme of each sign. Fewer than $2m$ omissions leave at least one extreme. When fewer than $\lceil n/2\rceil$ entries can be omitted, the jointly good subset has more than $\lfloor n/2\rfloor$ entries. It cannot lie wholly on one strict side of zero, so that remaining extreme gives width at least $a$. For the first two branches, take $m$ entries of each sign at magnitude $a$ and fill the remainder with zeros. In the second branch omit one extreme sign. In the third branch one can either keep just zeros when $q\ge2m$, or populate both signs with $\lfloor n/2\rfloor$ entries and keep a single sign when $q\ge\lceil n/2\rceil$. Thus uniform separation holds exactly when the displayed width exceeds $4\eta$. The continuous strip has these sharp thresholds with $a=a_*(T,\delta)$, realized by model pairs at height $2T$. For a prescribed zeta zero catalogue the criterion uses its own shortest width.

#### Radial calibration when gain drifts with height {#sec-ch38-12-reciprocal-radii-gain-drift}

**Finite radial readout (`MODEL`).** Retain each height tag $t_i$. A good report has the form $y_i=r_i+g(t_i)+e_i$, with $|e_i|\le\eta$ and $|g(t)-g(u)|\le L|t-u|$. For a fixed template, write $z_i=y_i-r_i$ on a proposed good set $S$. A fitting gain exists exactly when

$$
|z_i-z_j|\le L|t_i-t_j|+2\eta\qquad(i,j\in S).
$$

Subtracting good observations proves necessity. When $S$ is nonempty, $g(t)=\max_{i\in S}(z_i-\eta-L|t-t_i|)$ proves sufficiency. It is $L$-Lipschitz and the pairwise inequalities put $g(t_j)$ in $[z_j-\eta,z_j+\eta]$. An empty $S$ imposes no constraint.

For two templates $r,s$ with the same tags, put $d_i=r_i-s_i$, $q=e+2k$ and $h=\max(0,n-q)$. Allow up to $e$ erasures and $k$ additional substitutions per hypothesis. Define

$$
D_L(S)=\max\left(\{0\}\cup
\bigl\{|d_i-d_j|-2L|t_i-t_j|:i,j\in S\bigr\}\right).
$$

The two hypotheses share an admissible report exactly when $\min_{|S|=h}D_L(S)\le4\eta$. A common report has at least $h$ jointly good labels. Their $d_i$ fit the difference of the gains within $2\eta$, and the gain difference is $2L$-Lipschitz. Conversely, construct this difference by the preceding formula and assign its positive and negative halves to the two gains. At each jointly good label, the midpoint of the adjusted template values is admissible for both. Erase up to $e$ other labels and partition the remainder into two sets of size at most $k$. On each set use the adjusted value for the hypothesis that marks it good. If the erasure pattern is given, use the retained labels and set $e=0$ on that list.

In a complete reciprocal catalogue, the two members of a reflected pair have the same height. Against the zero template, the largest-amplitude pair forces $D_L=2a$ on the full list, where $a=\max_i|r_i|$. The overlap threshold is therefore $a\le2\eta$ at every $L$. To see the effect of one erasure, place a pair $\pm a$ at height $2T$ and the remaining entries at zero radius in log units at height $T$. If at least one of these zero entries is present, erasing one member of the pair gives the exact minimum $\max(0,a-2LT)$. Erasing a zero leaves both extremes and gives $2a$. In the continuous Cayley comparison with $a=a_*(T,\delta)$, a gain drift $L\ge a_*(T,\delta)/(2T)$ suffices for ambiguity at zero noise after one erasure. At fixed $\delta$ this drift is of order $T^{-3}$.

### Exact height recovery on a band and on its zero catalogue {#sec-ch38-12-memory-rh-zero-catalogue}

**Conditional finite projection model (`MODEL`).** Under classical RH, use either of the scalar readings $f=d$ or $f=s$ above. If the true height belongs to a nonempty compact set $X\subseteq[T,2T]$ and the reading has absolute error at most $\varepsilon$, the deterministic minimax height error is

$$
R_X(f,\varepsilon)=\tfrac12\max\bigl\{|x-x'|:x,x'\in X,\ |f(x)-f(x')|\le2\varepsilon\bigr\}.
$$

For each compatible observation take the midpoint of the extreme compatible heights. This attains the bound since both readings lie within $\varepsilon$ of the observation. Conversely the midpoint of the readings of a maximizing pair is compatible with both true heights and forces at least half their height difference in worst loss.

On $I=[T,2T]$ for $T\ge1$, both derivative magnitudes decrease. A given height separation therefore costs the least readout difference at the high end, giving the exact radius

$$
R_I(f,\varepsilon)=\tfrac12\bigl[2T-f^{-1}(\min\{f(T),f(2T)+2\varepsilon\})\bigr].
$$

For $d$ at $\varepsilon=\kappa/T^2$ and $s$ at $\varepsilon=\kappa/T$, the respective limits of $R_I/T$ are

$$
\min\{1/2,1-(1+32\kappa)^{-1/2}\},\qquad \min\{1/2,8\kappa/(1+8\kappa)\}.
$$

The limits follow by uniformly rescaling the readings on $1\le x\le2$ to $1/(4x^2)$ and $1/(2x)$ and solving the inverse equation. When the scaled noise tends to zero through positive values, the respective first-order radii are $16\varepsilon T^3$ and $8\varepsilon T^2$, from the derivative at $2T$.

For the set $Z_T$ of distinct actual zero heights, use the RH bound $S(t)=O(\log t/\log\log t)$ in the Riemann–von Mangoldt formula. The main count over an interval of width $b_T=C/\log\log T$ is $b_T\log T/(2\pi)+O(b_T)$. The two endpoint errors are $O(\log T/\log\log T)$, so a sufficiently large absolute $C$ makes the count positive for every such interval in $I$ at large $T$. [Carneiro, Chandee and Milinovich, Theorem 1](https://arxiv.org/abs/1503.00955)

Move the two endpoints of a maximizing band pair inward to catalogue heights by at most $b_T$ each whenever their separation is larger than $2b_T$. Monotonicity can only decrease the corresponding readout gap. Thus

$$
\max\{0,R_I(f,\varepsilon)-b_T\}\le R_{Z_T}(f,\varepsilon)\le R_I(f,\varepsilon).
$$

The normalized limits transfer to the actual catalogue, and the first-order estimates transfer when their height-error scales dominate $b_T$. At finer scales the exact catalogue formula uses the actual readout gaps. The same height readout is shared by all occurrences at a repeated zero height.

### Rational preparation under the native bilateral letters {#sec-ch38-12-memory-native-overlap}

**Finite gate and projection model (`MODEL`).** For a nonzero rational quaternion $v$, let $s_G(v)=\langle v,Gv\rangle/\langle v,v\rangle$ be the signed overlap with its image under a native gate. The angle between the unoriented lines has cosine $c=|s_G(v)|$. Take the conjugation $G(v)=ava^*$ with $a=(1+i+j+k)/2$ from [§38.18.3](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3). It fixes the plane with orthogonal basis $1,i+j+k$ of squared lengths $1,3$. On the plane with orthogonal basis $i-j,i+j-2k$ of squared lengths $2,6$, the symmetric part of $G$ is $-I/2$. Indeed the rotation on this plane has period three and no fixed vector.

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

### Rational overlap across the full angle range {#sec-ch38-12-memory-native-mixed-overlap}

**Finite gate and projection model (`MODEL`).** For a word with one pure factor and one half-scalar factor, rational similarities and quaternion conjugation reduce the signed overlap to the case $a=i$, $b=(1+i+j+k)/2$. In coordinates $u_1+u_2i+w_1j+w_2k$, twice the symmetric part is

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

### Which native actions preserve the overlap equivalence? {#sec-ch38-12-memory-native-overlap-equivalence}

**Finite gate and projection model (`MODEL`).** Fix any of the 64 bilateral letters $G(v)=avb^*$. Two prepared projective lines are equivalent when their acute overlap readouts $F_G(v)=|\langle v,Gv\rangle|/\|v\|^2$ agree. An orthogonal map $H$ preserves this equivalence exactly when it preserves the fixed two-plane of $G$. In that case every acute overlap value is preserved. This holds over real preparations and over rational preparations for rational $H$.

Let $M=(G+G^*)/2$ and $N=H^*MH$. The eigenvalues of $M$ are $1$ and $-1/2$ on its fixed and complementary planes. On the unit sphere each signed Rayleigh fiber of $M$ is connected. In the interior it is a product of two circles with fixed positive radii, and at the endpoints it is a single circle. If the absolute Rayleigh value of $N$ is constant on each such fiber, its signed value is constant by continuity. Coordinate sign changes in an orthogonal eigenbasis then force all off-diagonal entries of $N$ to vanish. Equality of signed values within either plane forces the restriction there to be scalar. As $N$ is orthogonally conjugate to $M$, either $N=M$ or $N=\tfrac12 I-M$.

For rational preparations, both eigenspaces have rational bases, and each rational plane rotation group is dense in its real counterpart. In a rational plane basis a nonzero rational skew-adjoint $J$ supplies dense rotations via the Cayley transforms of $tJ$ for $t\in\mathbb Q$. For a fixed rational input, invariance of the absolute value of the $N$ readout along these rational rotations extends to the connected product of real plane rotation groups. Its signed value is therefore constant there. Approximate arbitrary real inputs by rational inputs to get the same signed invariance on each real fiber. The same two scalar possibilities for $N$ follow.

To distinguish the two possibilities by rational inputs, normalize by rational left and right similarities to the conjugation by $(1+i+j+k)/2$. The inputs $v_+=1+(i+j-2k)/3$ and $v_-=1+3i-j-2k$ have signed readouts $2/5$ and $-2/5$. The swapped assignment changes these to $1/10$ and $9/10$. Their acute overlaps were equal before applying $H$. The same rational witness pair transports to any of the 64 letters. This excludes the swap and proves $N=M$.

For a native word $H(v)=cvd^*$, the condition can be stated in its two factors. The fixed plane is $E=\{v:av=vb\}$. Write $E=v_0K_b=K_a v_0$ for a nonzero $v_0\in E$, where $K_a,K_b$ are the real planes generated by the two rotors as quaternion algebras. If $v_1=H(v_0)\in E$, then $H(v_0z)=v_1(dzd^*)$ shows that $d$ must normalize $K_b$, with the same conclusion for $c$ on the left. The Hurwitz conjugation action preserves the two oriented tetrahedra of body-diagonal directions, so an unoriented axis stabilizer fixes its direction and consists of the six powers of the associated rotor. Conversely commuting with the two axes preserves the fixed-plane equation. Hence the exact stabilizer is $c\in\langle a\rangle$ and $d\in\langle b\rangle$. There are 18 signed linear actions, nine projective actions, and four of the original 64 single letters in this stabilizer. Exact multiplication confirms these counts for all $64\times288$ letter and action combinations.

### A single rational comparison for the finite native action set {#sec-ch38-12-memory-native-single-comparison}

**Finite gate and projection model (`MODEL`).** For conjugation by $(1+i+j+k)/2$, use the prepared quaternion coordinate tuples

$$
x=(-429,979,-53,1882),\qquad y=(1,-11,-18,17).
$$

Their signed overlaps are $2/5$ and $-2/5$. For each native letter, transport the pair by the rational left and right similarities from the norm calculation. On each side take the sum of the standard and target body-diagonal vectors, or use $(0,1,-1,0)$ when they are antipodal.

Direct exact multiplication of all $64\times288$ letter and signed action combinations gives equality of the two transported acute readouts precisely on the stabilizer of the letter. The arithmetic uses the rational readout $|\langle v,avb^*\rangle|/\|v\|^2$ on each image. Both values are $2/5$ for stabilizing actions. Over all other actions, the minimum absolute difference between them is $g=14525032/689020605$, and the minimum sup-norm distance of the ordered pair from $(2/5,2/5)$ is $d=48821/1562405$.

If each acute readout admits an independent absolute error of at most $\eta$, classification from the measured difference alone is possible exactly when $4\eta<g$. A preserved pair gives a measured difference of at most $2\eta$, while a nonpreserving action gives at least $g-2\eta$. Their attainable intervals touch at equality. If the observer retains both measurements and knows the prescribed pair, the sharp condition is $2\eta<d$. The two closed measurement boxes, centered on the prescribed pair and a closest nonpreserving output, meet exactly at half their sup-norm separation. These bounds use the stated prepared pair and the finite native action set.

### Linear stability of a finite rational overlap test {#sec-ch38-12-memory-native-overlap-stability}

**Finite projection model (`MODEL`).** For an arbitrary real orthogonal action $H$, write $N=H^*MH$ and let $P$ project onto the fixed plane of the letter. Put $\delta=\|H^*PH-P\|$. Transport the rational bases $e_1=1$, $e_2=i+j+k$, $e_3=i-j$, $e_4=i+j-2k$ to the letter as above. A common similarity scale cancels from all comparisons, so their squared lengths $w_i$ may be taken as $1,3,2,6$. Use the following 29 pairs of inputs with equal original acute readings.

- For each $i<j$, compare $e_i+t e_j$ with $e_i-t e_j$ at $t=1,2$.
- For each $i<j$ and $\ell\notin\{i,j\}$, compare $e_i+e_j+e_\ell$ with $e_i-e_j+e_\ell$.
- Within each plane compare $e_i$ with $e_j$ and with $e_i+e_j$.
- Compare the transported signed-collision pair $v_+,v_-$ at overlaps $2/5$ and $-2/5$.

Let $\varepsilon$ be the largest difference of acute readings after $H$ on these pairs. Then

$$
\varepsilon\le3\delta,\qquad \delta\le1000\varepsilon.
$$

The inverse estimate improves to $\delta\le(400/3)\varepsilon$ when $\varepsilon\le10^{-3}$. For the first inequality each readout changes by at most $\|N-M\|=(3/2)\delta$.

For the inverse estimate put $A_i=\langle e_i,Ne_i\rangle$ and $B_{ij}=\langle e_i,Ne_j\rangle$. The sign comparisons and $||u+v|-|u-v||=2\min(|u|,|v|)$ imply

$$
\min(|A_i+t^2A_j|,\ 2t|B_{ij}|)\le\tfrac12\varepsilon(w_i+t^2w_j),\qquad t=1,2.
$$

If $|B_{ij}|>(15/4)\varepsilon$, the two values of $t$ imply $|A_i|,|A_j|\le13\varepsilon$. Since $\sum_i A_i/w_i=1$, some complementary index $\ell$ has $A_\ell\ge1/4$ at the stated small error. The same pair tests force the two cross entries to this index to have magnitudes at most $(15/4)\varepsilon$. In the triple comparison the shared term is at least $1/4-(67/2)\varepsilon>9\varepsilon$, so $2|B_{ij}+B_{j\ell}|\le9\varepsilon$. This bounds every $|B_{ij}|$ by $(33/4)\varepsilon$.

The two within-plane comparisons force each pair of normalized diagonals $C_i=A_i/w_i$, $C_j=A_j/w_j$ to differ by at most $75\varepsilon$. If their signs agree, the first comparison already gives a bound of $\varepsilon$. If their signs oppose, write $C_j=-C_i+\Delta$ with $|\Delta|\le\varepsilon$. The signed value at $e_i+e_j$ has magnitude at most $(5/7)|C_i|+(37/4)\varepsilon$, using the unequal length weights and the off-diagonal bound. The second comparison bounds $|C_i|$ by $36\varepsilon$ and $|C_j|$ by $37\varepsilon$. Thus $N$ is within $100\varepsilon$ of a block-scalar matrix, by the row sum bound in the orthonormalized basis. Eigenvalue perturbation places this block matrix within $100\varepsilon$ of $M$ or of $\tfrac12 I-M$. The signed-collision pair would retain a discrepancy of at least $4/5-400\varepsilon$ in the swapped case, which exceeds $\varepsilon$. Consequently $\|N-M\|\le200\varepsilon$. For larger $\varepsilon$ use $\delta\le1$.

The constants give a linear inverse exponent. That exponent is sharp since rotating a line into the complementary plane gives arbitrarily small positive $\delta$ and still satisfies $\varepsilon\le3\delta$.

### Ten equality comparisons and their two error scales {#sec-ch38-12-memory-native-ten-comparisons}

**Finite projection model (`MODEL`).** For the two rational eigenplanes of the same letter, use the basis $e_i$ above. In each plane compare $e_i$ with $e_j$, $e_i+e_j$ and $e_i-e_j$. Let $C_i,C_j$ denote normalized diagonal entries of $N=H^*MH$. The first test gives a common absolute value $r$. The other two require $|D+w|=|D-w|=r$, with $D$ their length-weighted diagonal average and $w$ the normalized cross term. This gives $Dw=0$. If $r=0$, both vanish. If $r>0$, the unequal basis lengths prevent a zero weighted average of $r$ and $-r$. Thus $w=0$, and $|D|=r$ forces equal signs. These six comparisons force the two diagonal blocks of $N$ to be scalar, say $aI_2$ and $dI_2$.

We have $a+d=1/2$ by trace. The spectral identity $N^2-\tfrac12N-\tfrac12I=0$ gives $BB^*=(1-a)(a+1/2)I_2$ for the cross block. If $B$ is nonzero it is invertible. Next compare $e_1+q$ and $e_1-q$ for $q=e_3,e_4,e_3+e_4$. Their shared midpoint terms are $a+2d$, $a+6d$ and $a+8d$. At most one vanishes. For each other term equality forces $\langle e_1,Nq\rangle=0$. Any two of the three $q$ span the complementary plane, leaving the first cross-block row zero and hence $B=0$. The tenth comparison, the signed-collision pair above, excludes the swapped scalar assignment. The ten comparisons thus certify $N=M$ for arbitrary real orthogonal $H$.

Write $Q=H^*PH$, and let $\varepsilon$ be the largest acute cosine discrepancy on these pairs. For sufficiently small $\varepsilon$, $N$ is close to $M$ by compactness and the exact criterion. In the orthonormalized eigenbasis, compare $e_1+e_2$ and $e_1-e_2$ through their two comparisons with $e_1$. Both signed values are positive near $M$, giving $N_{12}=O(\varepsilon)$. The two cross pairs with $q=e_4,e_3+e_4$ both have negative signed values there and give two independent bounds, so $N_{13},N_{14}=O(\varepsilon)$. The first diagonal entry of the spectral identity yields

$$
(1-N_{11})(N_{11}+1/2)=\sum_{j=2}^4|N_{1j}|^2.
$$

It follows that $1-N_{11}=O(\varepsilon^2)$. The comparison with $e_2$ implies $1-N_{22}=O(\varepsilon)$. The identity $\|Q-P\|_{\mathrm F}^2=(4/3)((1-N_{11})+(1-N_{22}))$ yields a square-root inverse. For sharpness rotate the line of $e_2$ toward that of $e_3$ by a small angle $\theta$. The cross tests at $e_1$ stay equal, and all other discrepancies are $O(\theta^2)$. The first pair differs by exactly $(3/2)\sin^2\theta$ and the plane moves by $|\sin\theta|$.

If the largest discrepancy is $\eta$ in acute angles in radians, then $\varepsilon\le\eta$. The row argument now gives $\arccos N_{11}=O(\eta)$, and the first angle comparison gives $\arccos N_{22}=O(\eta)$. Both diagonal deficits are $O(\eta^2)$, so the same projector identity gives a linear inverse bound. In the rotation witness the first angle discrepancy is $2\arcsin((\sqrt3/2)|\sin\theta|)$, and all other angle discrepancies are $O(|\theta|)$. This gives the sharp linear exponent for angular error.

### Readout equivalence for all native word actions {#sec-ch38-12-memory-native-word-stabilizers}

**Finite projection model (`MODEL`).** For a §38.18 native test word $G(x)=ax\bar b$, write $a=s+A$, $b=t+B$ with $A,B$ pure. Its signed overlap is the normalized quadratic form of $M=(G+G^*)/2=stI-L_A R_B$, where $L_A$ and $R_B$ multiply on the left and right. The readout takes its absolute value. If a factor is scalar, the readout is constant. Otherwise $M$ has two two-dimensional eigenspaces with eigenvalues $st\pm\|A\|\|B\|$ on opposite sides of zero.

**Equivalence test (`ARGUED`).** If a real orthogonal action $H$ preserves readout equality, the signed quotient of $H^*MH$ is constant on each signed fiber of $M$ by continuity. Each fiber on the unit sphere is a product of circles, with one circle at an endpoint. Invariance under the two independent plane rotations makes $H^*MH$ scalar on each plane, with its original spectrum. The assignments are $M$ and $2stI-M$. Both preserve the readout when $st=0$. When $st\ne0$, two original signed quotients $u,-u$ for sufficiently small $u>0$ give different absolute values after the swap, so only $M$ preserves equality.

The test also applies when equality is required on rational projective inputs and their transformed rays are read in the real ambient space. The skew matrices commuting with the rational matrix $M$ solve a rational linear system. Cayley transforms of its rational solutions act on rational rays and are dense in the two independent plane rotations. Their invariance extends from rational rays to real rays by continuity. In the half–half case, normalize the sign of the test word to make $st=1/4$ and transport the rational collision $2/5,-2/5$ to its two axes. The swapped assignment then gives absolute values $1/10,9/10$.

For a native carrier $H(x)=cx\bar d$, conjugation transports the two axes to $\bar c A c,\bar d B d$. Equality of two nonzero operators $L_XR_Y$ requires their factors to be proportional by reciprocal real scalars, since an operator that is both left and right multiplication has a real multiplier. Axis lengths are fixed, so a carrier must preserve each axis up to sign. A coordinate axis has eight Hurwitz units preserving its unoriented line. A body diagonal has six such units, all preserving its orientation. These counts follow from the tetrahedral rotations on the three coordinate axes and the four unoriented body diagonals. Thus the additional sign condition when $st\ne0$ is automatic for native carriers.

| Test word factor types | Signed test words | Signed preserving actions | Projective preserving actions | Preserving one-step letters |
| --- | ---: | ---: | ---: | ---: |
| At least one scalar | 46 | 288 | 144 | 64 |
| Both pure | 18 | 32 | 16 | 0 |
| One pure and one half-scalar | 96 | 24 | 12 | 0 |
| Both half-scalar | 128 | 18 | 9 | 4 |

The signed pair count identifies simultaneous negation of the two factors. The projective action count also identifies $H$ with $-H$. The one-step letters have half-scalar factors. Each such factor cyclically permutes the coordinate axes and preserves its own body diagonal, giving the last column. **Finite replay (`CERT`).** Double each Hurwitz factor to enumerate the eight signed coordinate units and the sixteen sign patterns of the half-scalar units as integer tuples. Applying both doubled factors to each coordinate basis vector gives the integer carrier matrix $4H$. With $C=8(M-stI)$, compare $(4H)^\top C(4H)$ with $16C$, also accepting $-16C$ when $st=0$. Integer matrix and quaternion conjugation agree on all 82,944 ordered test and carrier pairs.

Restricting the preparation domain to a single gate orbit can enlarge the stabilizer. On the orbit of $[1]$, the test $x\mapsto ix\bar i$ reads one on the four coordinate rays and zero on the eight half-unit rays. Conjugation by $(1+i+j+k)/2$ preserves those two sets. On the full rational domain, $[1]$ and $[1+i]$ both read one but their conjugated rays read one and zero.

### Minimum number of test words for projective rigidity {#sec-ch38-12-memory-native-three-word-rigidity}

**Finite projection model (`MODEL`).** Use the three one-step words with factor pairs $(u,u),(v,u),(w,v)$, where $u=(1+i+j+k)/2$, $v=(1+i-j-k)/2$, and $w=(1+i+j-k)/2$. Put $A=i+j+k$, $B=i-j-k$, and $C=i+j-k$. Their centered symmetric parts are proportional to $L_AR_A,L_BR_A,L_CR_B$. Each test has a nonzero scalar center. A carrier preserving its readout equivalence therefore commutes with its symmetric part.

**Common commutant (`ARGUED`).** Let $n=A\times B$. An operator commuting with the first two tests also commutes with $L_n$, obtained by taking the pure part of their product in the left factor. The products $L_eR_f$ for $e,f\in\{1,i,j,k\}$ form an orthogonal basis of real endomorphisms, as follows from $\operatorname{tr}(L_pR_q)=4\operatorname{Re}(p)\operatorname{Re}(q)$. Only $1$ and $n$ span the left factors commuting with $n$. The operator thus has the form $X=R_q+L_nR_r$. Commutation with $L_AR_A$ gives $Aq=qA$ and $Ar=-rA$, since $nA=-An$ and the left factors $A,nA$ are independent.

Write $C=an+p$ with $p\perp n$. Both $a$ and $p$ are nonzero. The commutator with $L_CR_B$ has independent left factors $C,1,np$, and the corresponding right coefficients are $Bq-qB$, $-a\|n\|^2(Br-rB)$ and $Br+rB$. Thus $r=0$ and $q$ commutes with both $A$ and $B$, so $q$ is real. The only orthogonal carriers are $I,-I$. The rational-input equivalence theorem above gives the same conclusion using rational preparations.

To see that two test words are insufficient on $O(4)$, take the spectral plane projection $P$ of one nonconstant test and the symmetric involution $J$ with the two spectral planes of the other. Choose a unit eigenvector $x$ of the compression $PJP$ on $\operatorname{ran}P$. Then the span of $x,Jx$ is invariant under both $P$ and $J$, since $PJx$ is a multiple of $x$ and $J^2=I$. It is nonzero and has dimension at most two. The orthogonal map that changes sign on this span and fixes its orthogonal complement commutes with both symmetric parts, and is distinct from $I,-I$. A constant readout leaves every orthogonal carrier. Thus the full orthogonal group requires three tests.

For the native group, use $(u,u)$ and $(w,v)$. On each side the two distinct body diagonals have trivial intersection of their order-three tetrahedral stabilizers. Only central units remain in the two lifts, giving $I,-I$. Every one-word test leaves at least nine projective native actions by the preceding table. Thus the native group requires two tests.

**Finite replay (`CERT`).** For the three symmetric parts $M_i$, form $\mathcal C(X)=([M_i,X])_{i=1}^3$ in the matrix-unit basis, using Frobenius norms. The leading principal minors of all sixteen orders of $\mathcal C^*\mathcal C+\Pi_I-(7/16)I_{16}$ are positive over the rationals, with $\Pi_I$ denoting projection onto the scalar line. This gives the bound $\mathcal C^*\mathcal C\ge 7/16$ on trace-zero matrices. Consequently,

$$
\min_{\sigma=\pm1}\|H-\sigma I\|_{\rm op}
\le \frac8{\sqrt7}\left(\sum_{i=1}^3\|H^*M_iH-M_i\|_{\rm F}^2\right)^{1/2}.
$$

Indeed, with $\alpha=\operatorname{tr}(H)/4$, the distance to the nearer scalar sign is at most $2\|H-\alpha I\|_{\rm F}$, since $\|H-\alpha I\|_{\rm op}\ge1-|\alpha|$. Each conjugation discrepancy equals its commutator discrepancy in Frobenius norm.

### Coordinate budget for critical-line Cayley preparations {#sec-ch38-12-memory-rh-rational-preparation}

**Conditional projection model (`MODEL`).** Assume classical RH for the catalogue of ordinates. The ideal acute overlap at height $\gamma>0$ is $c(\gamma)=2\gamma/\sqrt{1+4\gamma^2}$. With $u=(1+i+j+k)/2$, the native letter $x\mapsto ux\bar u$ fixes $1$ and sends $i$ to $j$. Its overlap on $q+pi$ is $q^2/(p^2+q^2)$ for positive integers $p,q$. If the primitive coordinates have bound $B$, the ideal height recovered from that overlap belongs to the finite set $D_B$ of values

$$
F(q/p),\qquad F(r)=\frac{r^2}{2\sqrt{1+2r^2}},\qquad 1\le p,q\le B.
$$

**Rounding estimate (`ARGUED`).** For $T\ge2$ and integer $B\ge16T$, the worst distance to $D_B$ on $[T,2T]$ is between $(\sqrt2/6)T/B$ and $8\sqrt3 T/B$. Write $r_-=F^{-1}(T)$ and $r_+=F^{-1}(2T)$. On $r\ge1$ we have $r/(2\sqrt3)\le F(r)\le r/(2\sqrt2)$ and $1/6<F'(r)<1$. Choose $p=\lfloor B/(2r_+)\rfloor$, and round $pr$ to the nearest $q$ for any $r\in[r_-,r_+]$. Then $p\ge B/(4r_+)$, $q\le B$, and $|q/p-r|\le2r_+/B$, giving the upper bound.

For the lower bound put $m=\lceil r_-\rceil$, $K=\lfloor(B-1)/m\rfloor$. The interval $[m,m+1/K]$ lies in $[r_-,r_+]$ because the latter has length greater than $T$. A feasible $q/p>m$ has $q\ge mp+1$, so $p\le K$ and $q/p\ge m+1/K$. Both endpoints are feasible. The midpoint of the corresponding height gap has distance at least $1/(12K)\ge m/(12B)\ge(\sqrt2/6)T/B$.

Suppose instead that any native word $G$ and four integer coordinates bounded by $B$ are allowed. For a nonzero input $x$, the acute deficit from one equals $\min_\pm\|Gx\pm x\|^2/(2\|x\|^2)$. Both differences belong to the Hurwitz order, so a positive deficit is at least $1/(8B^2)$. The ideal deficit obeys $1-c(\gamma)\le1/(8T^2)$ on the band. Approximating it to within half its value requires $B\ge\sqrt{2/3}\,T$. An order-$T$ budget suffices for this relative tolerance by taking $p=1$ and rounding $F^{-1}(\gamma)$ to $q$. In this construction $q$ lies within ten percent of $r=F^{-1}(\gamma)$, and the prepared-to-ideal deficit ratio $(1+r^2)/(1+q^2)$ lies in $[100/121,100/81]$.

For the complete RH height catalogue $Z_T$, let $b_T=C/\log\log T$ be the covering radius above for sufficiently large $T$. Distance to $D_B$ is $1$-Lipschitz, so the catalogue's worst error differs from the band error by at most $b_T$. The $T/B$ estimate transfers when $b_T=o(T/B)$. For finer resolution the error depends on the actual locations of the ordinates relative to $D_B$. The height-dependent rounding specifies a preparation for the native letter.

### Height precision with four integer quaternion coordinates {#sec-ch38-12-memory-rh-four-coordinate-budget}

**Conditional projection model (`MODEL`).** For the real band $[T,2T]$ let $E(T,B)$ be the largest distance from a height to the finite set of heights decoded from any native word and an integer input of coordinate bound $B$. Use classical RH when the target heights are actual ordinates. For $T\ge2$ and integer $B\ge96T$,

$$
\frac{T}{72B^2}\le E(T,B)\le\frac{4608T}{B^{3/2}}.
$$

**Longitudinal rounding (`ARGUED`).** Use conjugation by $(1+i+j+k)/2$ on $x=q+b(i+j+k)+p(i-j)$. The fixed-plane square norm is $q^2+3b^2$, and the complementary square norm is $2p^2$. Put $r=(q^2+3b^2)/p^2$. For $r>1$ the overlap is $(r-1)/(r+2)$, and the decoded height is $G(r)=(r-1)/(2\sqrt{6r+3})$.

For a target $\gamma$ choose $r=G^{-1}(\gamma)$. The bounds $\sqrt r/12\le G(r)\le\sqrt r/(2\sqrt6)$ for $r\ge2$ give $24T^2\le r\le576T^2$. Choose $p=\lfloor B/(96T)\rfloor$ and set $R=p\sqrt r$, $q=\lfloor R\rfloor$. With $D=R^2-q^2\le2R$, take $b$ nearest to $\sqrt{D/3}$. Then $|q^2+3b^2-R^2|\le4\sqrt R$. We have $R\le B/4$, $0\le b\le R$, and $q^2+3b^2\ge R^2/2$. Thus all four input coordinates are within budget. The new ratio is at least $r/2$ and $G'\le1/(16T)$ between the two ratios. The height error is at most $\sqrt B/(8Tp^2)\le4608T/B^{3/2}$.

**Denominator gap (`ARGUED`).** Each column of a native word matrix is a Hurwitz unit and therefore half-integral. For a finite prepared height, the reciprocal acute deficit is $z=2\|x\|^2/K$ with $K=2(\|x\|^2-|\langle x,Gx\rangle|)$ a positive integer. In the band the deficit is at most $1/(8T^2)$, so $K\le B^2/T^2$. Write $K_0=\lfloor B^2/T^2\rfloor$. No such rational $z$ lies strictly between $n$ and $n+1/K_0$ for integer $n$. The ideal value $z(\gamma)=1+4\gamma^2+2\gamma\sqrt{1+4\gamma^2}$ has derivative between $8\gamma$ and $18\gamma$ on the band. Its range contains a whole gap of this form. The gap in height has length at least $1/(36TK_0)$, giving the lower bound by its midpoint.

The upper bound applies to the actual RH catalogue. Its covering radius in a band of length $T$ is at least of order $1/\log T$ by the zero count $O(T\log T)$. The continuous-band estimate here is $O(T^{-1/2})$ for $B\ge96T$, so the covering-radius comparison alone gives a zero lower bound asymptotically. The sharp continuous-band exponent and a positive quantified lower bound on actual ordinates remain open.

### Linear cosine stability for the three-word test {#sec-ch38-12-memory-native-three-word-cosine}

**Finite projection model (`MODEL`).** For the three words $(u,u),(v,u),(w,v)$ above, transport the ten-pair comparisons from $(u,u)$ by $x\mapsto cx\bar d$ with factor pairs $(c,d)=(1,1),(i,1),(i+j,i)$. These rational similarities carry the original eigenspaces to the respective eigenspaces and leave the length ratios $1,3,2,6$ unchanged. The thirty comparisons have exact zero set $\{I,-I\}$ by the ten-pair test and common commutant.

**Tangent criterion (`ARGUED`).** On each word take the two comparisons $e_1+q$ against $e_1-q$ using the transported $q=e_4,e_3+e_4$. Their signed reference values are $-2/7,-1/3$, respectively. For a skew tangent $X$ of the carrier at identity, the derivative of the difference of absolute readings is

$$
\frac{6\langle q,Xe_1\rangle}{\|e_1\|^2+\|q\|^2}.
$$

Indeed, the symmetric part varies by $[M,X]$, and the eigenvalue difference between the two planes is $3/2$. The two readings are negative near the reference carrier, giving the sign of the derivative.

**Finite replay (`CERT`).** In coordinates $X_{01},X_{02},X_{03},X_{12},X_{13},X_{23}$, the six unweighted forms given by $q=e_3,e_4$ in the three bases have matrix

$$
\begin{pmatrix}
-1&1&0&0&0&0\\
-1&-1&2&0&0&0\\
-1&0&0&0&1&0\\
-1&0&0&-2&-1&0\\
0&-2&0&0&0&2\\
-2&0&-4&0&2&0
\end{pmatrix}.
$$

Its determinant is $32$. The normalized comparison derivative has determinant $-512/343$. The inverse function theorem bounds the carrier displacement near identity linearly by the maximum cosine discrepancy in these six pairs. Invariance under the overall sign gives the same near $-I$. Compactness and the exact zero set of the thirty comparisons extend the estimate to all of $O(4)$. Each comparison discrepancy is itself bounded linearly by the distance to the two scalar signs.

The six local comparisons also vanish at the reflection that fixes $1,i,k$ and reverses $j$. It fixes the three transported first rays $[1],[i],[1+k]$, which are positive eigenrays of their respective words. Each chosen complementary direction remains orthogonal to that fixed first ray after reflection, so its two mirror readings still agree.

### Seven comparisons for linear cosine inversion {#sec-ch38-12-memory-native-seven-linear-cosine}

**Finite comparison design (`MODEL`).** For the rational eigenbasis with squared length ratios $1,3,2,6$, compare $e_1$ with $e_2,e_1+e_2,e_1-e_2$. Also compare the two signs in $3e_1\pm2e_3$, $5e_1\pm2e_4$ and $e_2\pm e_3$. The final pair is $2e_2+e_4$ versus $e_4$, with signed reference values $1/2,-1/2$. Let $\varepsilon$ be the maximum discrepancy of the absolute overlap on these pairs, and $\delta$ the operator distance of the conjugated positive-plane projector to its reference value.

**Paired diagonal blocks (`ARGUED`).** Write the positive-plane projector of $N=H^*MH$ as $UU^*$ with $U=\binom{X}{Y}$ a two-column isometry. The two diagonal blocks are $XX^*$ and $YY^*$. Since the square matrices $XX^*,X^*X$ have the same spectrum, as do $YY^*,Y^*Y$, the identity $X^*X+Y^*Y=I$ pairs the block spectra by $\lambda\mapsto1-\lambda$. Thus the diagonal blocks $A,D$ of $N$ have equally large operator deviations from their scalar means $a,d$.

On the first plane the three comparisons give $||C_j|-r|\le\varepsilon$ and $||m\pm v|-r|\le\varepsilon$, where $r=|C_i|$, $m=(C_i+3C_j)/4$ and $v=(\sqrt3/2)A_{12}$ in orthonormal coordinates. Hence $\min(|m|,|v|)\le\varepsilon$ and $r-\varepsilon\le |m|+|v|\le r+\varepsilon$. For equal diagonal signs, $|m|\ge r-3\varepsilon/4$. For opposite signs, $||m|-r/2|\le3\varepsilon/4$. If $|m|>\varepsilon$, the first inequality bounds $|v|$ by $\varepsilon$, and in the opposite-sign case $r\le11\varepsilon/2$. If $|m|\le\varepsilon$, the lower bounds on $|m|$ bound $r$ by $7\varepsilon/2$ in either sign case. Thus $|C_i-C_j|\le12\varepsilon$, $|A_{12}|\le3\sqrt3\varepsilon$, and both diagonal-block deviations are at most $8\varepsilon$.

For $\varepsilon\le10^{-3}$ the three mixed midpoints are positive. Their positive-plane weights $9/17,25/49,3/5$ give scalar means at least $1/10$ under $a+d=1/2$ and $|a-d|\le3/2$, with deviation at most $8\varepsilon$. Their absolute differences bound the entries $13,14,23$ by $\varepsilon$. With cross block $B$, the spectral identity $BB^*=(I-A)(A+I/2)$ implies $\|B\|^2\le24\varepsilon+2\varepsilon^2$, using the first row of $B$ and the $3/2$ Lipschitz bound for the quadratic on $[-1/2,1]$. Each mean is within $17\varepsilon$ of a spectral endpoint. Thus $N$ is within $0.181$ of $M$ or $I/2-M$. The last pair has unit gap at the swapped assignment, so the small-error case selects $M$.

The signed sum for the final pair near $M$ is $(2/3)N_{22}+(4/3)N_{44}+(2\sqrt2/3)N_{24}$. Its absolute value is at most $\varepsilon$. Each displayed diagonal differs from its reference by at most $23\varepsilon$, first giving $\delta\le51\varepsilon$. For a sharper estimate, the diagonal blocks of $(Q-P)^2$ are $I-Q_{++}$ and $Q_{--}$. The weighted diagonal contribution is thus at most $2\delta^2$. Using the exact weights of the three mixed comparisons gives the entrywise cross-block envelope

$$
|B|\le \varepsilon
\begin{pmatrix}
17/(24\sqrt2)&49/(40\sqrt6)\\
5/(4\sqrt6)&3/(2\sqrt2)
\end{pmatrix}
+\frac3{\sqrt2}\delta^2 E_{22}.
$$

Call the displayed matrix $C$. A nonnegative entrywise envelope bounds the operator norm. Hence $\delta\le(2/3)\|C\|_{\rm op}\varepsilon+(1+\sqrt2)\delta^2$. Since $(2/3)\|C\|_{\rm op}<0.906$, applying this twice with the preliminary bound yields $\delta\le0.909\varepsilon$. Globally $\delta\le1000\varepsilon$ follows from $\delta\le1$ above the small-error threshold. The forward bound is $\varepsilon\le3\delta$. The tangent whose cross derivative is $C$ makes the four mixed and collision derivatives have absolute magnitude one, while within-plane derivatives vanish. It attains the sharp limiting inverse factor $(2/3)\|C\|_{\rm op}$.

### Six global equality comparisons and their inverse exponent {#sec-ch38-12-memory-native-six-exact-cosine}

Keep the seven-pair design and remove the mixed comparison of $e_2+e_3$ and $e_2-e_3$. Exact equality on the three first-plane pairs still makes the first diagonal block scalar. Its paired block is also scalar. The two remaining mixed midpoints are positive, and equality of their absolute readings forces the first row of $B$ to vanish. The identity $BB^*=(1-a)(a+1/2)I$ implies $B=0$. The final pair rules out the swapped spectral assignment, so the exact zero set remains $N=M$.

For $\varepsilon\le10^{-3}$ the previous bound on diagonal deviations and the first-row estimates still give

$$
\delta\le\frac23\bigl(25\varepsilon+\sqrt{24\varepsilon+2\varepsilon^2}\bigr)
\le4\sqrt\varepsilon.
$$

To attain the exponent, rotate the line of $e_2$ into that of $e_3$ by $\theta$. With $s=\sin\theta$, the three within-plane residuals are $(3/2)s^2,(9/8)s^2,(9/8)s^2$ for small $|s|$. Both mixed comparisons remain equal. The collision pair has signed values $1/2-s^2,-1/2$, with absolute discrepancy $s^2$. Thus $\varepsilon=(3/2)s^2$ while $\delta=|s|$. These six comparisons have a sharp square-root inverse.

## 38.12.3 Solving the Mystery of the Minkowski Minus Sign: Transposing the Positive Pythagorean Budget and Rotating Memory Slices {#sec-ch38-12-3}

This Schur classification immediately demystifies one of the oldest formal puzzles in physics: **why are Euclidean geometry and Hilbert-space norms governed entirely by plus signs `+`, whereas the Einstein–Minkowski spacetime interval $d\tau^2 = dt^2 - dx^2$ ($c = 1$) suddenly introduces a minus sign `-`?**

Placed back on the positive-definite rational ledger of $\mathrm{AXIOM}\text{-}\Omega$ and $\mathbf{Math}_\Omega$, that famous minus sign does not mean the ontological universe is carved out of an indefinite saddle—it is an **algebraic remainder subtraction** from a positive-definite master budget (`manual derivation` for algebraic transposition and rational parameterization, `LEAN ✓` for null-cone rigidity and hyperbolic norm conservation, with relativistic boost vs. Epstein slice boundaries recorded in the literature remark below):

1. **The Ontological Master-Cadence Conservation Law Uses Only Plus Signs**: Over $\Delta N$ ticks of shared comparison cadence (written $\Delta t \equiv \Delta N > 0$ on the reference clock), let $\Delta\tau$ denote the equivalent beats projected into internal memory refresh ($\kappa_{\mathrm{mem}} = \frac{\Delta\tau^2}{\Delta t^2}$) and $\Delta x$ denote the equivalent beats diverted into orthogonal external addressing ($1 - \kappa_{\mathrm{mem}} = \frac{\Delta x^2}{\Delta t^2}$). By orthogonal-complement Pythagoras, both squares add with `+`:
   $$
   \Delta\tau^2 + \Delta x^2 \;\equiv\; \Delta t^2.
   $$
2. **Solving for the Subjective Memory Remainder Produces the Minus Sign**: Because a bounded observer measures proper time solely by internal memory updates $\Delta\tau$, the observer asks a remainder question: *"Out of the total cadence budget $\Delta t^2$, after subtracting the share $\Delta x^2$ diverted into external spatial addressing, how much net budget remains to refresh my own memory?"* Transposing $+\Delta x^2$ to the right-hand side turns the positive-definite circle straight into the Minkowski quadratic form:
   $$
   \Delta\tau^2 \;=\; \Delta t^2 - \Delta x^2 \;=\; \Delta t^2\bigl(1 - v^2\bigr), \qquad v := \frac{\Delta x}{\Delta t}.
   $$
   At fixed unit proper-time memory refresh $\Delta\tau = 1$, $(\frac{\Delta t}{\Delta\tau}, \frac{\Delta x}{\Delta\tau}) = (\cosh r, \sinh r)$ traces the Bogoliubov hyperbolic norm identity [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation) ($\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$) governed by Minkowski null-cone rigidity [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) (every real quadratic form vanishing on the null cone $\Delta t^2 - \lVert\Delta\mathbf{x}\rVert^2 = 0$ is a scalar multiple of `minkowski d`, `LEAN ✓`). Substituting the rational half-tangent parameter $u = \frac{m}{n} \in \mathbb{Q} \cap [0, 1)$ (corresponding to slope ratio $[p : q] = [\Delta x : \Delta\tau] = [2mn : n^2 - m^2]$) in $\mathbf{Math}_\Omega$ simultaneously rationalizes both the Pythagorean budget circle and the hyperbolic Lorentz factor with zero transcendentals:
   $$
   v = \frac{2u}{1 + u^2} \in \mathbb{Q}, \qquad \frac{\Delta\tau}{\Delta t} = \frac{1 - u^2}{1 + u^2} \in \mathbb{Q}, \qquad \gamma = \cosh r = \frac{1 + u^2}{1 - u^2} \in \mathbb{Q}, \qquad \gamma v = \sinh r = \frac{2u}{1 - u^2} \in \mathbb{Q}, \qquad \gamma^2 - (\gamma v)^2 \equiv \mathbf{1}.
   $$

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="minkowski-minus-from-pythagorean-budget" height="540"}
**Transposing the Positive Pythagorean Budget into the Minkowski Minus Sign (`minkowski-minus-from-pythagorean-budget`).** Contrasts the positive-definite sphere budget $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ with the transposed Minkowski hyperbola $\cosh^2 r - \sinh^2 r = 1$ (at rational $u = 1/2$, exact fractions $\gamma = 5/3$ and $\gamma v = 4/3$ satisfy $(5/3)^2 - (4/3)^2 = 9/9 = 1$) alongside the $\eta_{\mathrm{load}} = 1/2$ watershed and $\eta_{\mathrm{load}} \to 1$ $90^\circ$ archive flip (`eq_smul_minkowski_of_null` and `bogoliubov_norm_conservation` carry green `LEAN ✓` badges).
:::

**Recovering spatial speed from a clock history (hand derivation).** In a common coordinate time, let two dimensionless speed curves take values in $[p,q]$ with $0\le p\le q<1$. The curves agree at the start and agree at the finish. Assume they are $A$-Lipschitz for $A>0$, equivalently absolutely continuous with $|u_i'|\le A$ almost everywhere. When $A=0$, the common initial speed forces the two curves to coincide. Write $h=\|u_1-u_0\|_\infty$, $m=p+h/2$, and $F(u)=1-\sqrt{1-u^2}$ for the clock deficit rate. The maximum absolute difference of the accumulated proper times is at least
$$
C_p(h)=\frac{1}{2A}\int_0^h [F(m+r/2)-F(m-r/2)]\,dr.
$$
Around the largest speed gap, the two speed envelopes force the clock difference to change by at least $2C_p(h)$. If the coordinate duration is $T\ge4h/A$, three alternating triangular speed gaps with common ramps attain $C_p(h)$ with equal route lengths, equal final clock readings, and initial and final speeds $p$. Two candidates fitting the same clock history within error $\eta$ must have $C_p(h)\le2\eta$. At $p=0$, $C_0(h)=h^3/(8A)+O(h^5/A)$. With fixed $p>0$, the leading term is $ph^2/(4A\sqrt{1-p^2})$. The worst-case speed error therefore follows a cube-root law when rest is allowed and a square-root law with a positive speed floor. The ultrastatic sphere clocks for the [orthogonal routes in §29.5.1](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1) obey the same readout bound. [Sharp construction and independent checks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7271281653)

Next, consider **dual-observer simultaneity tilt and horizon signature flip (`MODEL` vs. relativistic boundaries)**: two observers $A$ and $B$ in relative motion correspond in our `MODEL` to two memory subspaces $\mathcal{W}_A$ and $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$ tilted by a rational Cayley rotor $\mathbf{R}(\boldsymbol{\sigma}_{AB}) \in \mathrm{SO}(3, \mathbb{Q})$. For the exact same cosmic arc $\Gamma$, components falling in $\mathcal{W}_A^\perp$ are classified by $A$ as "simultaneous pure spatial distance" ($\kappa_{\mathrm{time}}^{(A)} = 0,\; \kappa_{\mathrm{space}}^{(A)} = 1$), whereas $\Gamma$ slicing into $\mathcal{W}_B$ is classified by $B$ as "sequential temporal history" ($\kappa_{\mathrm{time}}^{(B)} > 0$). Note the exact geometric distinction: rotating a memory slice on the shared-cadence circle $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ (an Epstein space–proper-time diagram) is a compact orthogonal rotation, whereas a subluminal physical Lorentz boost in $\mathrm{SO}^+(1,3)$ ($u \in [0, 1),\; \lvert v\rvert < 1$) between inertial coordinate frames is a non-compact hyperbolic transformation strictly preserving the causal sign $\operatorname{sgn}(\Delta t^2 - \Delta x^2)$ (yielding relativity of simultaneity $\Delta t_B \neq 0$ on spacelike separations without flipping spacelike intervals into timelike causal order; the full $90^\circ$ space-to-time swap $\sigma = 1$ in the compact `MODEL` corresponds instead to the null/horizon limit $u \to 1$ outside subluminal $\mathrm{SO}^+(1,3)$). Likewise, in the exterior Schwarzschild metric $ds^2 = -(1 - r_s/r)dt^2 + (1 - r_s/r)^{-1}dr^2 + r^2 d\Omega^2$, the holographic load $\eta_{\mathrm{load}}(r) := \frac{r_s}{r}$ crosses the `1/2` equal-split watershed at $r = 2r_s$ ($\kappa_{\mathrm{time}} = \kappa_{\mathrm{space}} = \frac{1}{2}$) and saturates $\eta_{\mathrm{load}} = 1$ at the horizon $r = r_s$, inside which ($r < r_s$) the asymptotic Killing vector $\partial_t$ becomes spacelike while inward-decreasing $r$ becomes timelike (Kruskal–Szekeres coordinates remove the coordinate singularity at $r = r_s$ while retaining light-cone tipping, `Literature`; deriving full 3+1D Einstein field equations and horizon unitarity from discrete memory windows remains `OPEN`: [@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="dual-observer-simultaneity-rotor-tilt" height="540"}
**Dual-Observer Rational Rotor Tilt and Relativity of Simultaneity (`dual-observer-simultaneity-rotor-tilt`).** Places two memory subspaces $\mathcal{W}_A$ and $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$ onto one immutable cosmic arc $\Gamma$: under the $\sigma = 1$ $90^\circ$ rational $\mathbf{i}$-axis rotor `pHalf = (1, 1, 0, 0)`, Observer $A$ classifies $\Gamma$ as $100\%$ simultaneous space ($\kappa_{\mathrm{time}}^A = 0,\; \kappa_{\mathrm{space}}^A = 1$) while Observer $B$ classifies the exact same $\Gamma$ as $100\%$ sequential time ($\kappa_{\mathrm{time}}^B = 1,\; \kappa_{\mathrm{space}}^B = 0$).
:::

---

## 38.12.4 Three Regimes of Memory Capacity $M$: From Timeless Photons and Spaceless Ontology to Space-by-Forgetting and `KV-Cache` Duality {#sec-ch38-12-4}

Because spacetime classification depends on the observer's memory dimension $M = \dim\mathcal{W}_M$ (inside a carrier of total distinguishable rank $M_\Omega$), sweeping $M$ across its three structural regimes yields three distinct modes of physical and cognitive existence (`MODEL`):

| Memory Window Capacity $M$ | Physical / Cognitive System (`MODEL`) | Temporal Share $\kappa_{\mathrm{time}}$ | Spatial Share $\kappa_{\mathrm{space}}$ | Spacetime Experience Under Memory Classification |
| :--- | :--- | :---: | :---: | :--- |
| **$M = 0$ (Zero-Memory Limit)** | **Photon / massless null gauge mode** | **`0`** (frozen proper time $\Delta\tau = 0$) | **`1`** (lightspeed saturation $v = 1$) | **Pure space, zero time**: $\mathcal{W}_0 = \{0\}$ stores no `0`-jet anchor; emission and absorption collapse into one eternal present |
| **$1 \le M < M_\Omega$ (Finite Memory)** | **Massive particle / organism / finite observer** | **$\kappa \in (0, 1) \cap \mathbb{Q}$** | **$1 - \kappa \in (0, 1) \cap \mathbb{Q}$** | **Dualistic spacetime**: retained projections form historical proper time; orthogonal overflow & eviction precipitate as extended space |
| **$M = M_\Omega$ (Full-Carrier Memory)** | **Self-contained ternion ontology (exteriorless)** | **`1`** (pure internal phase rearrangement) | **`0`** (zero external "elsewhere") | **Pure interiority, zero external space**: $\mathcal{W}_{M_\Omega}^\perp = \{0\}$; nothing overflows memory, dissolving external distance |

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="memory-capacity-three-regime-phase" height="540"}
**Three Regimes of Memory Capacity $M$ and Rest-Mass Refresh Tax (`memory-capacity-three-regime-phase`).** Sweep memory slot capacity $M \in \{0, 1, \dots, 8\}$ across an $M_\Omega = 8$ rational orthogonal carrier: $M = 0$ freezes proper time ($\kappa_{\mathrm{time}} = 0, \kappa_{\mathrm{space}} = 1$, photon regime), $1 \le M \le 7$ coexists in dualistic spacetime with nonzero rest-mass refresh, and $M = 8 = M_\Omega$ dissolves external space completely ($\kappa_{\mathrm{time}} = 1, \kappa_{\mathrm{space}} = 0$).
:::

Pairing the three-regime table and experiment card above with the kernel-verified **Fubini–Study orthogonal record-time lower bound** [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound) ($\tau \ge \frac{\pi\hbar}{4E}$ under assumed speed bounds $\theta_{\mathrm{FS}}(a, m_i) \le E\tau/\hbar$ with $E > 0,\; \hbar > 0$ to distinguish orthogonal unit records $m_0 \perp m_1$), **surviving-copy reversal blocking** [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal) (where unimodular overlaps $\overline{o_l(i,j)}\,o_l(i,j) = 1$ for $l \neq k$ paired with $o_k(i,j) \neq 1$ on finite `Copy` block recovery of $\rho_{ij} \neq 0$), and **permanent observable Krylov stability** [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently) (`LEAN ✓`) yields three structural corollaries:

1. **Rest Mass as the Master-Cadence Tax of Refreshing Identity Memory in Place (`MODEL`)**: Why does a massive particle sitting motionless in external space ($\Delta x = 0,\; \kappa_{\mathrm{space}} = 0$) still possess rest energy $E_0 = m_0 c^2$? Because at spatial rest it devotes $100\%$ of its comparison cadence ($\kappa_{\mathrm{time}} = 1$) to cycling its internal ternion topological knot, overwriting beat after beat the `0`-jet identity record "I am this particle"; strip away that internal memory loop ($M = 0$) and rest mass drops to zero, pouring $100\%$ of cadence into lightspeed spatial propagation ($v = c$);
2. **Forgetting Generates Space (FIFO Eviction and Spatial Extension)**: Because a finite observer holds at most $M$ memory slots, admitting each new present beat evicts the oldest past record out of $\mathcal{W}_M$, rotating its unreversed surviving copy (`surviving_copy_blocks_reversal`) and discarded coherence mass (`pinching_discarded_coherence_mass`) $90^\circ$ into $\mathcal{W}_M^\perp$—**remembered causal chains appear as longitudinal "time," while forgotten historical complexity precipitates around the observer as re-explorable "external space"**;
3. **Sequence-Time $\leftrightarrow$ Channel-Space Isomorphism in Geodesic Computation**: In the Ternion-Field Transformer ([Chapter 37](ch37-ternion-field-transformer-and-geodesic-intelligence.md)) and state-space models, keeping a ternary relation inside explicit longitudinal `KV-Cache` slots ($K_{\mathrm{seq}}$) manifests as cross-token **sequence-time attention**, whereas folding the exact same relation into fixed rotor channel weights across $(\mathbb{T}_3)^{K - K_{\mathrm{seq}}}$ manifests as single-step **feature-space geometry**—trading time steps and spatial channels under one conserved ternary budget.

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="forgetting-generates-space-and-kv-cache" height="540"}
**Forgetting Generates Space and `KV-Cache` Sequence-Time $\leftrightarrow$ Channel-Space Swap (`forgetting-generates-space-and-kv-cache`).** Watch a capacity-$M$ sliding memory ring evict oldest `0`-jet records $90^\circ$ outward into $\mathcal{W}_M^\perp$ across $12$ beats while trading longitudinal `KV-Cache` sequence slots $K_{\mathrm{seq}}$ against transverse $(\mathbb{T}_3)^{K-K_{\mathrm{seq}}}$ channel rotors at constant total budget (`record_time_lower_bound`, `surviving_copy_blocks_reversal`, and `observable_krylov_once_stable_permanently` carry green `LEAN ✓` badges).
:::

---

## 38.12.5 Formal Definition, Literature and Open Boundaries, and Sixteen Frozen Theorems {#sec-ch38-12-5}

We consolidate the observer-memory Schur spacetime classification model, its sixteen frozen kernel theorems, and exact rational Pythagorean benchmarks:

::: {.definition #def-ch38-memory-schur-spacetime-split title="Observer-Memory Window Schur Spacetime Classification Map (MODEL)"}
Let $(\mathbb{T}_3, [-,-,-], \kappa)$ be a compact ternary comparison manifold obeying $\mathrm{AXIOM}\text{-}\Omega$, $\mathcal{H}$ its associated finite-dimensional or complete inner-product reading space, and $\mathcal{W}_M \subset \mathcal{H}$ a closed observer memory subspace of dimension $M$ with orthogonal projector $P_{\mathcal{W}_M}$ and complement projector $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$. Define the **observer-memory spacetime classification map** (`MODEL`) on any unit-budget transition vector $\psi \in \mathcal{H}$ ($\lVert\psi\rVert^2 = 1$) by

$$
\mathcal{C}_{\mathcal{W}_M}(\psi) \;:=\; \bigl(\kappa_{\mathrm{time}}(\psi),\; \kappa_{\mathrm{space}}(\psi)\bigr) \;=\; \bigl(\lVert P_{\mathcal{W}_M}\psi\rVert^2,\; \lVert(I - P_{\mathcal{W}_M})\psi\rVert^2\bigr),
$$

obeying exact conservation $\kappa_{\mathrm{time}}(\psi) + \kappa_{\mathrm{space}}(\psi) \equiv 1$ and, over shared comparison cadence $\Delta t > 0$, the transposed proper-time remainder law $\Delta\tau^2 := \kappa_{\mathrm{time}}\Delta t^2 = \Delta t^2 - \Delta x^2$ with $\Delta x^2 := \kappa_{\mathrm{space}}\Delta t^2$.
:::

::: {.theorem #thm-ch38-spacetime-memory-schur-anchors title="Ternary Arc Isomorphism, Heap Reflection Shift, Orthogonal-Complement & Schur Projection, Pinching Pythagoras, Null-Cone Rigidity, Bogoliubov Conservation, and Memory-Record Bounds" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul,D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound,D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently"}
Across ternary comparison sphere geometry, Hilbert orthogonal projection algebra, Lorentzian quadratic rigidity, and observer-memory dynamics, the following sixteen propositions hold:

1. **Unlabeled Ternary Arc Isomorphism, Chord Kernel, Basepoint Heap Law, Chebyshev Recurrence, and Shift-Invariant Reflection (`exists_unitQuaternion_equiv`, `kappa_eq_one_sub_dist_sq`, `tri_eq_mul_inv_mul`, `normSq_and_chebyshev`, `reflectionSeq_eq_pow`, `kappa_reflectionSeq_add`)**: Every noncommutative, chain-connected, zero-touching, rank-five, reading-complete ternary comparison structure is isomorphic for any basepoint $o$ to $\mathrm{U}(\mathbb{H})$ with $\kappa(a,b) = 1 - \frac{1}{4}\operatorname{dist}(a,b)^2$ and $[x,y,z] = x \cdot_o y^{-1_o} \cdot_o z$; unit-initialized quaternion heap recurrence $\forall n,\, x_{n+2} = x_{n+1}x_n^* x_{n+1}$ is equivalent to the three-part condition $\operatorname{normSq}(x_n) = 1$, $x_{n+1} = U_n(c)\,x_1 - U_{n-1}(c)\,x_0$ ($c = \langle x_0, x_1\rangle,\; U_{-1} = 0$), and $\langle x_0, x_n\rangle = T_n(c)$ for all $n$; and `reflectionSeq C a b n` equals $b^n$ in `groupAt a` with shift-invariant reading $\kappa(r_m, r_{m+n}) = \kappa(a, r_n)$;
2. **Closed-Subspace Orthogonal-Complement Identities, Attained Schur Minimum, and Complementary / Pinching Pythagoras (`orthogonal_complement_projection_identities`, `schur_quadratic_is_least`, `complementary_context_probability_pythagoras`, `pinching_hilbert_schmidt_pythagorean`, `pinching_discarded_coherence_mass`)**: For any closed subspace $M$ of a complete inner-product space $E$, $P_{M^\perp} = I - P_M$, $P_M^2 = P_M$, $P_{M^\perp}^2 = P_{M^\perp}$, $P_M P_{M^\perp} = P_{M^\perp} P_M = 0$, and $P_M + P_{M^\perp} = I$; for Hermitian $A$ and $C \succ 0$, $\min_y (x\oplus y)^*\bigl[\begin{smallmatrix}A & B\\ B^{\mathrm{H}} & C\end{smallmatrix}\bigr](x\oplus y) = x^*(A - B C^{-1} B^{\mathrm{H}})x$; on a closed subspace $\mathrm{visible}$ of a complete real inner-product space $E$ (over nonempty finite $d$ and finite $L$), under the purity link $\operatorname{Re}\operatorname{Tr}(\rho^2) - \lvert d\rvert^{-1} = \lVert s\rVert^2$ and visible-coordinate link $\lVert P_{\mathrm{visible}} s\rVert^2 = \sum_{l,j}(p_{l,j} - \lvert d\rvert^{-1})^2$, total state purity excess splits into visible squared coordinate deviations plus `residualMass visible state`; and qubit pinching satisfies $\langle\rho,\rho\rangle_{\mathrm{HS}} = \langle\mathcal{P}(\rho),\mathcal{P}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \mathcal{P}(\rho),\rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}}$ with discarded coherence mass $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$;
3. **Minkowski Null-Cone Quadratic Rigidity and Bogoliubov Hyperbolic Norm Conservation (`eq_smul_minkowski_of_null`, `bogoliubov_norm_conservation`)**: Every real quadratic form $S$ vanishing on all null vectors $\operatorname{minkowski}_d(v) = 0$ satisfies $S = S(1,0)\cdot\operatorname{minkowski}_d$; and for every $r \in \mathbb{R}$, $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$;
4. **Fubini–Study Record-Time Floor, Surviving-Copy Reversal Blocking, and Permanent Krylov Stability (`record_time_lower_bound`, `surviving_copy_blocks_reversal`, `observable_krylov_once_stable_permanently`)**: For $E > 0,\; \hbar > 0$, driving unit state $a$ to orthogonal unit records $\langle m_0, m_1\rangle = 0$ under assumed Fubini–Study speed bounds $\theta_{\mathrm{FS}}(a,m_i) \le E\tau/\hbar$ ($i \in \{0,1\}$) requires $\tau \ge \frac{\pi\hbar}{4E}$; across finite `Copy`, if every copy $l \neq k$ satisfies unimodularity $\overline{\operatorname{recordOverlap}(l)_{ij}}\,\operatorname{recordOverlap}(l)_{ij} = 1$ while copy $k$ satisfies $\operatorname{recordOverlap}(k)_{ij} \neq 1$ (with $\rho_{ij} \neq 0$), `reverseChannelOn (univ.erase k)` cannot restore $\rho_{ij}$; and on finite-dimensional inner-product spaces $V, Y$ over $\mathbb{R}$ or $\mathbb{C}$, once $\mathcal{K}_m = \operatorname{span}\{(T^*)^k(C^* y) : k \le m,\, y \in Y\}$ satisfies $\mathcal{K}_m = \mathcal{K}_{m+1}$, $\mathcal{K}_{m+r} = \mathcal{K}_m$ holds for all $r \in \mathbb{N}$.
:::

::: proof
Group 1 follows from rank-five Gram realization, Chebyshev double induction, and associativity in `groupAt a`; Group 2 follows from $x = P_M x + P_{M^\perp} x$, Hermitian square completion $(y + C^{-1}B^{\mathrm{H}}x)^{\mathrm{H}} C (y + C^{-1}B^{\mathrm{H}}x) \ge 0$, and diagonal/off-diagonal Hilbert–Schmidt orthogonality; Group 3 uses null-generator polarization and $\cosh^2 r - \sinh^2 r = 1$; Group 4 combines $\frac{\pi}{2} = \theta_{\mathrm{FS}}(m_0,m_1) \le \theta_{\mathrm{FS}}(a,m_0) + \theta_{\mathrm{FS}}(a,m_1)$, nonzero remainder multiplication on the unreversed record factor, and preimage induction. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch38-minkowski-epstein-horizon-literature title="Literature and Open Boundaries: Minkowski Spacetime, Epstein Diagrams, Schwarzschild–Kruskal Horizons, and Erasure"}
**Literature results, not formalized in this book (with open boundaries).** Four-dimensional spacetime geometry dates to H. Minkowski (1908), with causal-automorphism rigidity proved by E. C. Zeeman (*J. Math. Phys.* **5**, 490–493, 1964) and A. D. Alexandrov (1967); plotting $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ as an Euclidean space–proper-time circle at shared coordinate-clock budget appears in L. C. Epstein (*Relativity Visualized*, 1981) and is kept strictly distinct from non-compact inertial Lorentz boosts $\mathrm{SO}^+(1,3)$; the exterior vacuum metric and maximal analytic horizon extension are due to K. Schwarzschild (1916) and M. D. Kruskal (*Phys. Rev.* **119**, 1743–1745, 1960); thermodynamic memory-erasure bounds date to R. Landauer (1961) and C. H. Bennett (1982), and state-space vs. `KV-Cache` sequence compression to A. Gu and T. Dao (2023). Deriving the full 3+1D Lorentzian Einstein field equations and black-hole horizon unitarity from discrete memory-window dynamics remains explicitly `OPEN` ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).
:::

::: {.example #ex-ch38-rational-spacetime-memory-audit title="Quantitative Audit: Exact Rational Pythagorean Spacetime Splits, Hyperbolic Boost Pairs, and Dual-Observer Rotor Tilt"}
We verify the rational spacetime split and Lorentz identities over $\mathbb{Q}$ with zero radicals (`manual derivation` / `NUM`):

1. **Five Rational Half-Tangent Benchmarks $u = m/n$ Across Circle Splits and Hyperbolic Boosts**:
   - Pure temporal rest $u = 0$ (slope $[p:q] = [0:1]$): $v = \mathbf{0}$, $\frac{\Delta\tau}{\Delta t} = \mathbf{1}$, $\kappa_{\mathrm{time}} = \mathbf{1} = 1.0000$, $\kappa_{\mathrm{space}} = \mathbf{0} = 0.0000$, $\gamma = 1$;
   - `3–4–5` Pythagorean split $u = \frac{1}{3}$ (slope $[p:q] = [3:4]$): $v = \mathbf{\frac{3}{5}} = 0.6000$, $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{4}{5}} = 0.8000$, in-window temporal share $\kappa_{\mathrm{time}} = \mathbf{\frac{16}{25}} = 0.6400$, out-of-window spatial share $\kappa_{\mathrm{space}} = \mathbf{\frac{9}{25}} = 0.3600$, $\frac{16}{25} + \frac{9}{25} = \mathbf{1}$; hyperbolic pair $(\gamma, \gamma v) = (\mathbf{\frac{5}{4}}, \mathbf{\frac{3}{4}})$ obeying $(\frac{5}{4})^2 - (\frac{3}{4})^2 = \frac{16}{16} = \mathbf{1}$!
   - Dual `4–3–5` Pythagorean split $u = \frac{1}{2}$ (slope $[p:q] = [4:3]$): $v = \mathbf{\frac{4}{5}} = 0.8000$, $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{3}{5}} = 0.6000$, $\kappa_{\mathrm{time}} = \mathbf{\frac{9}{25}} = 0.3600$, $\kappa_{\mathrm{space}} = \mathbf{\frac{16}{25}} = 0.6400$, $\frac{9}{25} + \frac{16}{25} = \mathbf{1}$; hyperbolic pair $(\gamma, \gamma v) = (\mathbf{\frac{5}{3}}, \mathbf{\frac{4}{3}})$ obeying $\frac{25 - 16}{9} = \mathbf{1}$;
   - Relativistic `5–12–13` split $u = \frac{2}{3}$ (slope $[p:q] = [12:5]$): $v = \mathbf{\frac{12}{13}}$ (value $\approx 0.9231$), $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{5}{13}}$ (value $\approx 0.3846$), $\kappa_{\mathrm{time}} = \mathbf{\frac{25}{169}}$ (value $\approx 0.1479$), $\kappa_{\mathrm{space}} = \mathbf{\frac{144}{169}}$ (value $\approx 0.8521$), $\frac{25}{169} + \frac{144}{169} = \mathbf{1}$, and $(\gamma, \gamma v) = (\mathbf{\frac{13}{5}}, \mathbf{\frac{12}{5}})$ obeying $\frac{169 - 144}{25} = \mathbf{1}$;
   - Zero-memory photon limit $u \to 1$ ($M = 0$): $v = \mathbf{1}$, $\frac{\Delta\tau}{\Delta t} = \mathbf{0}$, $\kappa_{\mathrm{time}} = \mathbf{0}$, $\kappa_{\mathrm{space}} = \mathbf{1}$;
2. **Dual-Observer Rational Cayley Rotor Tilt**:
   For objective transition vector $\psi = (0, 1, 0)^\top$, Observer $A$ with 1D memory basis $u_A = (1, 0, 0)^\top$ and Observer $B$ rotated by $\mathbf{R}(0,0,\frac{1}{2}) = \frac{1}{5}\bigl(\begin{smallmatrix}3 & -4 & 0\\ 4 & 3 & 0\\ 0 & 0 & 5\end{smallmatrix}\bigr)$ to $u_B = (\frac{3}{5}, \frac{4}{5}, 0)^\top$ read $(\kappa_{\mathrm{time}}^A, \kappa_{\mathrm{space}}^A) = (\mathbf{0}, \mathbf{1})$ (pure simultaneous space) versus $(\kappa_{\mathrm{time}}^B, \kappa_{\mathrm{space}}^B) = (\mathbf{\frac{16}{25}}, \mathbf{\frac{9}{25}})$ ($64\%$ temporal history $+ 36\%$ spatial shift); under the $90^\circ$ rational $\mathbf{k}$-axis rotor $\boldsymbol{\sigma}_{AB} = (0, 0, 1)$ (projective integer ternion `(1, 0, 0, 1)`, $\mathbf{R}(0,0,1) = \bigl(\begin{smallmatrix}0 & -1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1\end{smallmatrix}\bigr)$—the $(x,y)$-plane counterpart of [§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md) and the stage's $\mathbf{i}$-axis `pHalf = (1, 1, 0, 0)` on the $(y,z)$-plane), $u_B = (0, 1, 0)^\top$ reads $(\mathbf{1}, \mathbf{0})$ ($100\%$ pure temporal history).
:::

---

**Photons hold no memory and therefore know no time; the whole holds no outside and therefore knows no distance—the cosmos never forged separate cages of "space" and "time," only one origin-free circular arc sliced by finite memory into fleeting years and starry seas!**

In the complete 3D laboratory below, keep your eyes on the motionless violet objective arc on the unlabeled sphere while tilting the cyan observer memory plane to watch temporal and spatial shares trade places along $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv \mathbf{1}$, then step across the three memory-capacity regimes, dual-observer rotor tilts, and FIFO space-by-forgetting: the disciplinary walls separating relativistic metrics, quantum decoherence, and sequence-attention caches dissolve at once. With space and time restored to orthogonal projections across the observer's memory window, the next section ([§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)) encloses all receivable information inside a port-free observer pentad, defines proper time as monotonic rational growth of structural information, and executes the zero-axiom Lean 4 `ObserverUniverse` kernel sealing **the observer is the universe**.

::: {.viz src="spacetime-memory-schur-split-sandbox" height="620"}
Complete interactive laboratory: switch between the “Unlabeled Arc Ontology & Rational Schur Pythagoras · $\kappa_{\mathrm{mem}} + (1 - \kappa_{\mathrm{mem}}) \equiv 1$” and “Observer Memory Classification & Minkowski Minus Reading (MODEL) · $\Delta\tau^2 = \Delta t^2 - \Delta x^2$” lenses (also mirrored beside the tour bar on narrow and embedded frames), touring five experiment cards—unlabeled arc & memory Schur split, Pythagorean budget transposed to the Minkowski minus sign, three memory-capacity regimes & rest-mass tax, dual-observer rational rotor tilt & simultaneity, and FIFO space-by-forgetting with `KV-Cache` sequence-vs-channel swap—supporting interactive memory-plane tilting, exact Pythagorean rational $p/q$ selection, memory capacity $M \in \{0,\dots,8\}$ sweeping, dual-observer Cayley rotor switching, and `KV-Cache` slot allocation, paired with two strip plots tracking $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$, $\cosh^2 r - \sinh^2 r = 1$, and cumulative remembered vs. spatialized mass. Sixteen frozen `LEAN ✓` declarations, `ARGUED` relativity and erasure literature, `MODEL` classification synthesis, `NUM` `BigInt` rational readouts, and `OPEN` gravitational boundaries are stratified in the evidence panel and theory drawer.
:::
