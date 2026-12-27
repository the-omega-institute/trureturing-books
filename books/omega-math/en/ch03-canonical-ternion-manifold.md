# Chapter 3 Locking the Three-Dimensional Manifold and Canonical Ternions

> *"In one dimension a point can only glide around a commutative ring; in two dimensions any commutator preserving a nondegenerate invariant form sits orthogonal to both basis axes and collapses to zero. Only when a third degree of freedom stands upright does non-Abelian rotation close—and writing it as a canonical homogeneous integer quadruple $[w : x : y : z]$ wipes out both `Quot.sound` and $\sqrt{2}$ in one stroke."*

[Chapter 2](ch02-homogeneous-projective-line.md) tamed $\infty$ completely on the homogeneous projective circle $\mathbb{QP}^1$, yet uncovered an unavoidable limitation: circular composition is everywhere commutative, so it fails Law III of `AXIOM-Ω`. This chapter resolves the two foundational questions that lock the geometry of the entire monograph:

1. **Why does a Lie algebra with a positive invariant form need at least three dimensions to be non-Abelian?** And why does the cross product emerge in dimension three?
2. **How do we build this three-dimensional manifold over pure integers with zero axioms, zero square roots, and zero quotient postulates?** We construct the canonical homogeneous integer ternion manifold $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ and draw the exact completion line separating it from its classical real shadow.

Throughout this chapter we keep our epistemic boundary razor-sharp: the **four classical shadow anchor theorems** in Sections 3.1 and 3.4 live on the `Mathlib` real/complex side (under the official backend’s permitted axiom ceiling `{propext, Classical.choice, Quot.sound}`; the official record of the isomorphism theorem lists exactly these three, while the other three declaration rows carry no axiom field and only this ceiling can be stated) and provide external rigidity benchmarks, whereas the **eight zero-axiom kernel theorems** in Sections 3.2 and 3.3 (packaged into three green theorem boxes depending solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure) directly lock down Euler–Lagrange four-square multiplicativity, the projective heap laws, the four-dimensional Lagrange identity, the unit bound $\kappa \le 1$, heap-translation invariance of projective fidelity, and the explicit projective ternary noncommutativity witness for quarter-turns about perpendicular axes over pure integers; Section 3.3 cites the frozen declarations for uniqueness of canonical representatives, their coordinatewise laws, and the feature ranks $10$ and $5$ of the projective and signed kernels, while the reading properties of canonical representatives and the remaining hand calculations on integer anchors are marked at their respective tiers (`ARGUED` / `NUM`). Section 3.4 closes with two further theorem boxes, axiom-free on the strict backend: one giving, for every pair of integers, four integer quaternions of equal length with a common pairwise inner product, the other showing that not even three vertices of a regular tetrahedron can be rational unit vectors in dimension three.

## 3.1 Low-Dimensional Collapse and the Three-Dimensional Lock: Classical Shadow Anchors {#sec-ch03-dimension-lock}

Begin with a two-line algebraic fact (frozen on the classical side as [`isLieAbelian_of_finrank_le_two`](lean:D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.isLieAbelian_of_finrank_le_two)): **in dimensions one and two, any nondegenerate invariant bilinear form chokes off noncommutativity completely.**

Let $L$ be a finite-dimensional Lie algebra over a field $K$ carrying a bilinear form $\Phi : L \times L \to K$ (not even assumed symmetric) that is invariant:

$$
\Phi\bigl([x, y],\, z\bigr) \;=\; -\Phi\bigl(y,\, [x, z]\bigr) \qquad (\forall\, x, y, z \in L).
$$

Skew-symmetry $[x, x] = 0$ and $[x, y] = -[y, x]$ immediately force every bracket $[x, y]$ to be left-orthogonal to both $x$ and $y$:

$$
\Phi\bigl([x, y],\, x\bigr) \;=\; -\Phi\bigl(y,\, [x, x]\bigr) \;=\; 0, \qquad \Phi\bigl([x, y],\, y\bigr) \;=\; \Phi\bigl(x,\, [y, y]\bigr) \;=\; 0.
$$

Now suppose $\dim_K L \le 2$ and assume for contradiction that $[x, y] \neq 0$. Then $x \neq 0$, and $x, y$ must be linearly independent (for if $sx + ty = 0$, bracketing with $x$ gives $t[x, y] = 0 \implies t = 0 \implies s = 0$), so $x$ and $y$ span all of $L$. Yet the linear functional $\Phi([x, y], \cdot)$ vanishes on both $x$ and $y$, hence vanishes identically on $L$. Whenever $\Phi$ is left-nondegenerate ($\forall z,\; \Phi(u, z) = 0 \implies u = 0$), this forces $[x, y] = 0$, a contradiction!

A one- or two-dimensional Lie algebra with a left-nondegenerate invariant bilinear form must therefore be Abelian. In the two-dimensional affine algebra $[H,E]=E$, invariance gives $\Phi(E,E)=\Phi([H,E],E)=\Phi(H,[E,E])=0$, ruling out a positive invariant form.

The smallest dimension capable of hosting non-Abelian invariant geometry is therefore **$3$**. Better yet, in three dimensions, positivity of an invariant bilinear form locks the Lie bracket uniquely onto a positive scalar multiple of the cross product. The next two frozen theorems sit on the classical `Mathlib` shadow side as kernel-checked rigidity benchmarks:

::: {.theorem #thm-ch03-dim3-cross-bracket title="Cross-Product Lock for Non-Abelian Three-Dimensional Lie Algebras (Classical Shadow Anchor)" lean="D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross"}
Let $L$ be a non-Abelian real Lie algebra of dimension $\dim_{\mathbb{R}} L = 3$, and let $\Phi : L \times L \to \mathbb{R}$ be an invariant bilinear form ($\Phi([x, y], z) = -\Phi(y, [x, z])$ for all $x, y, z$, without assuming symmetry) that is strictly positive on nonzero vectors ($\Phi(x, x) > 0$ for all $x \neq 0$). Then there exist a basis $b_0, b_1, b_2$ of $L$ and a strictly positive real constant $c > 0$ such that:

1. the basis is $\Phi$-orthonormal: $\Phi(b_i, b_j) = \delta_{ij}$ for all $i, j \in \{0, 1, 2\}$;
2. writing $v_b \in \mathbb{R}^3$ for the coordinate vector of $v \in L$ in the basis $b$, the Lie bracket equals $c$ times the Euclidean cross product for all $x, y \in L$:

   $$
   [x, y]_b \;=\; c\,(x_b \times y_b).
   $$
:::

::: {.proof}
Because $L$ is non-Abelian, choose $x, y \in L$ with $[x, y] \neq 0$. Invariance gives $\Phi([x, [x, y]], y) = -\Phi([x, y], [x, y]) < 0$, so $[x, [x, y]] \neq 0$ as well. The orthogonality calculation above shows that $x$, $[x, y]$, and $[x, [x, y]]$ are nonzero and pairwise orthogonal in both slots of $\Phi$. Scaling each by a positive factor via positivity yields $\Phi$-unit vectors $e_1, e_2, e_3$ satisfying $[e_1, e_2] = c\,e_3$ with $c > 0$. Being three pairwise orthogonal unit vectors in dimension $3$, they form a basis; invariance then fixes $\Phi([e_2, e_3], e_1) = -\Phi(e_3, [e_2, e_1]) = c\,\Phi(e_3, e_3) = c$ and $\Phi([e_3, e_1], e_2) = c$, determining every cyclic bracket, and bilinearity extends the identity to all of $L$. This declaration lives on the classical `Mathlib` shadow side; the full proof is checked by the Lean kernel.
:::

Notice how [@thm-ch03-dim3-cross-bracket] wipes out every noncompact three-dimensional competitor in one sweep (`ARGUED`): the Heisenberg algebra $H_3(\mathbb{R})$ (with central commutator $Z = [X, Y]$) has proper derived subalgebra whereas the cross product satisfies $[L, L] = L$, and $\mathfrak{sl}(2, \mathbb{R})$ has $\operatorname{ad}_H$ with real eigenvalues $\pm 2$ whereas every skew-symmetric cross-product operator has purely imaginary nonzero eigenvalues. The sole survivor in three dimensions is $\mathfrak{so}(3) \cong \mathfrak{su}(2)$.

A second frozen classical anchor arrives at the exact same oriented three-dimensional cross product from a completely independent direction—directed positivity and phase balance on a four-dimensional spin factor:

::: {.theorem #thm-ch03-spinfactor-cross-lock title="Oriented Cross-Product Classification on the Four-Dimensional Spin Factor (Classical Shadow Anchor)" lean="D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences"}
Equip the four-dimensional real spin-factor carrier $E = \mathbb{R} \times \mathbb{R}^3$ with its Jordan product $\operatorname{jordan}\bigl((s, x), (t, y)\bigr) = (st + x \cdot y,\, sy + tx)$, positive cone $\lVert x\rVert \le s$, order-unit norm $\lvert s\rvert + \lVert x\rVert$, and all positive evaluations $\alpha(s, x) = m s + v \cdot x$ ($\lVert v\rVert \le m$). If a total binary map $D : E \to E \to E$ satisfies directed two-label complex Gram positivity (`P2 D`) and $\pm 1$ phase-square balance (`PB D`), then there exists a single global orientation $\varepsilon \in \{\mathrm{plus}, \mathrm{minus}\}$ such that:

1. for all $(s, x), (t, y) \in E$, $D$ equals the oriented three-dimensional cross channel $D\bigl((s, x), (t, y)\bigr) = \bigl(0,\, \pm(x \times y)\bigr)$ (`crossD ε`);
2. the full structural package `Consequences D` (unit annihilation, translation invariance, real bilinearity, order-unit norm and difference bounds, continuity, positive semidefiniteness of all finite complex Gram tables, and Jordan–cross reassociation) and the $2 \times 2$ Hermitian Pauli matrix realization `MatrixInterfaces` hold simultaneously.
:::

::: {.proof}
Directed two-label Gram positivity `P2 D` forces skew-symmetry, proportional vanishing, and zero rows without any assumed regularity. Combining `P2 D` with phase-square balance `PB D` fixes a single global orientation $\varepsilon \in \{\mathrm{plus}, \mathrm{minus}\}$ on pure vectors and extends it across all scalar-plus-vector inputs. Realizing the orientations $\mathrm{plus}$ and $\mathrm{minus}$ by the opposite product $BA$ and the standard product $AB$ of $2 \times 2$ Hermitian matrices, respectively, then certifies every finite Gram table and matrix interface at once. This declaration lives on the classical `Mathlib` shadow side; the full proof is checked by the Lean kernel.
:::

The converse also holds (frozen on the classical side as [`complete_classification`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_classification)): `P2 D` and `PB D` hold together if and only if $D=\operatorname{crossD}(\varepsilon)$ for some orientation $\varepsilon$.

The figure pairs the invariant-form constraint in low-dimensional Lie algebras with an integer quaternion witness to noncommutativity in three-dimensional rational rotations.

::: {.figure src="ch03-ternion-3d-lock"}
**Lie brackets in low dimensions and order in integer ternions.** On the left, a nondegenerate invariant form forces a one- or two-dimensional Lie bracket to vanish. On the right, two integer quaternions witness noncommutativity among three-dimensional rational projective rotations. See [@thm-ch03-dim3-cross-bracket] for the cross-product classification and [@thm-ch03-phalf-qhalf-noncommutative] for the ray witness.
:::

## 3.2 The Canonical Homogeneous Integer Ternion Manifold $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$: Free of Quotients and Radicals {#sec-ch03-canonical-ternions}

Our classical shadow benchmarks confirm that minimal non-Abelian geometry lives on three-dimensional rotations and quaternions. Now we return to our zero-axiom bare CIC floor: **how do we construct this three-dimensional non-Abelian manifold directly over pure integers, with zero real numbers, zero square roots, and zero `Quot.sound`?**

First see why forcing unit vectors fails on step one. Consider the simplest $90^\circ$ rotation about the first coordinate axis $p_{\mathrm{Half}} = (1, 1, 0, 0)$. Its squared norm is $1^2 + 1^2 + 0^2 + 0^2 = 2$, which is not a square integer! Normalizing it to length $1$ immediately drags in the irrational radical $\frac{1 + \mathbf{i}}{\sqrt{2}}$ and breaks rational arithmetic before we begin.

The cure is the exact three-dimensional upgrade of [Chapter 2](ch02-homogeneous-projective-line.md): lift homogeneous integer pairs $[P : Q] \in \mathbb{QP}^1$ to homogeneous integer quadruples $[w : x : y : z] \in \mathbb{QP}^3$. Four integer coordinates modulo nonzero scaling carry **strictly three degrees of freedom**, and two elementary integer operations give every projective ray a unique canonical identity—eliminating `Quot.sound` completely:

1. Compute $g = \gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert) \ge 1$ and divide all four entries by $g$ to obtain coprime $(w', x', y', z')$.
2. Multiply by $s \in \{+1, -1\}$ so that the **first nonzero entry is strictly positive**.

The resulting subtype `CanonProjTernion` is pure integer data. Equality of its four integer entries is decidable, and the canonicity predicate lands in `Prop`, where any two proofs are definitionally equal, so the subtype has zero-axiom decidable equality. It also automatically squares away every radical from both observable fidelities and three-dimensional rotations!

::: {.definition #def-ch03-canonical-ternion title="Canonical Homogeneous Integer Ternions, Ternary Transport, and Radical-Free Fidelity (ARGUED)"}
Define the **canonical homogeneous integer ternion manifold** $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ (written here as the canonical subtype `CanonProjTernion`) as the set of integer quadruples satisfying $\operatorname{IsCanonical}(w, x, y, z)$: $(w, x, y, z) \neq (0, 0, 0, 0)$, $\gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert) = 1$, and the first nonzero coordinate is strictly positive. Write $\operatorname{norm}$ for this GCD-and-sign normalization operator. For integer quadruples $\mathbf{a} = (a_w, a_x, a_y, a_z)$ and $\mathbf{b} = (b_w, b_x, b_y, b_z)$ (with $\mathbf{a}, \mathbf{b}, \mathbf{c}, \mathbf{p}$ all nonzero in items 2 through 4), define:

1. **Pure-integer Hamilton product and conjugate**: $\bar{\mathbf{b}} := (b_w, -b_x, -b_y, -b_z)$ and

   $$
   \mathbf{a}\mathbf{b} \;:=\; \begin{pmatrix}
   a_w b_w - a_x b_x - a_y b_y - a_z b_z \\
   a_w b_x + a_x b_w + a_y b_z - a_z b_y \\
   a_w b_y - a_x b_z + a_y b_w + a_z b_x \\
   a_w b_z + a_x b_y - a_y b_x + a_z b_w
   \end{pmatrix}^{\!\top}.
   $$

2. **Origin-free ternary comparison transport**:

   $$
   [\mathbf{a}, \mathbf{b}, \mathbf{c}] \;:=\; \operatorname{norm}\bigl(\mathbf{a}\,\bar{\mathbf{b}}\,\mathbf{c}\bigr).
   $$

3. **Radical-free rational projective fidelity**: writing $\langle\mathbf{a}, \mathbf{b}\rangle := a_w b_w + a_x b_x + a_y b_y + a_z b_z$ and $\lVert\mathbf{a}\rVert^2 := \langle\mathbf{a}, \mathbf{a}\rangle \in \mathbb{Z}_{\ge 1}$, define

   $$
   \kappa_{\mathrm{proj}}(\mathbf{a}, \mathbf{b}) \;:=\; \frac{\langle\mathbf{a}, \mathbf{b}\rangle^2}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2} \;\in\; \mathbb{Q} \cap [0, 1].
   $$

4. **Radical-free three-dimensional rational adjoint rotation**: for any pure vector $\mathbf{v} = (0, v_x, v_y, v_z) \in \mathbb{Q}^3$,

   $$
   \operatorname{Ad}(\mathbf{p})(\mathbf{v}) \;:=\; \frac{\mathbf{p}\,\mathbf{v}\,\bar{\mathbf{p}}}{\lVert\mathbf{p}\rVert^2} \;\in\; \mathbb{Q}^3, \qquad \operatorname{Ad}(\mathbf{p}) \;\in\; \mathrm{SO}(3, \mathbb{Q}).
   $$
:::

Why can ternary transport $[\mathbf{a}, \mathbf{b}, \mathbf{c}] = \operatorname{norm}(\mathbf{a}\bar{\mathbf{b}}\mathbf{c})$ never collapse three nonzero integer ternions to $(0, 0, 0, 0)$, and why do left cancellation, right cancellation, and outer associativity hold unconditionally at the projective level? Inside the zero-axiom library `OmegaMath`, we do not even need to bake GCD reduction into the core algebraic laws: working directly on integer quaternions `Quaternion` with the raw ternary product $\operatorname{triad}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := (\mathbf{a}\bar{\mathbf{b}})\mathbf{c}$ and signed integer ray equivalence `RayEquiv` (completely free of `Quot.sound`), the next four zero-axiom frozen theorems seal both norm multiplicativity and the projective heap laws inside bare CIC:

::: {.theorem #thm-ch03-quaternion-norm-and-heap-laws title="Four-Square Norm Multiplicativity and Projective Ternion Heap Laws" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_assoc"}
Let `Quaternion` be the type of integer quadruples over `Omega.Int`, equipped with Hamilton multiplication $\mathbf{a}\mathbf{b}$, conjugation $\bar{\mathbf{b}}$, natural squared norm $\lVert\mathbf{a}\rVert^2 := \operatorname{normSq}(\mathbf{a}) \in \mathbb{N}$, nonzero predicate `Nonzero`, and ternary representative $\operatorname{triad}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := (\mathbf{a}\bar{\mathbf{b}})\mathbf{c}$. Write $\mathbf{a} \sim_{\mathrm{ray}} \mathbf{b}$ (`RayEquiv a b`) when both $\mathbf{a}$ and $\mathbf{b}$ are nonzero and there exist nonzero integers $k, l \in \mathbb{Z} \setminus \{0\}$ such that $k\mathbf{a} = l\mathbf{b}$. Then in bare CIC (relying solely on `OmegaInit` and `OmegaMath`, with zero axioms):

1. **Euler–Lagrange four-square multiplicativity** ([`normSq_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul)): for all $\mathbf{a}, \mathbf{b} : \mathrm{Quaternion}$,

   $$
   \lVert\mathbf{a}\mathbf{b}\rVert^2 \;=\; \lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2.
   $$

2. **Left ray absorption** ([`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)): for all nonzero $\mathbf{x}, \mathbf{z} : \mathrm{Quaternion}$,

   $$
   \operatorname{triad}(\mathbf{x}, \mathbf{x}, \mathbf{z}) \;\sim_{\mathrm{ray}}\; \mathbf{z}.
   $$

3. **Right ray absorption** ([`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption)): for all nonzero $\mathbf{x}, \mathbf{z} : \mathrm{Quaternion}$,

   $$
   \operatorname{triad}(\mathbf{x}, \mathbf{z}, \mathbf{z}) \;\sim_{\mathrm{ray}}\; \mathbf{x}.
   $$

4. **Outer ternary associativity** ([`triad_assoc`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_assoc)): for all nonzero $\mathbf{x}, \mathbf{y}, \mathbf{z}, \mathbf{u}, \mathbf{v} : \mathrm{Quaternion}$,

   $$
   \operatorname{triad}\bigl(\operatorname{triad}(\mathbf{x}, \mathbf{y}, \mathbf{z}),\, \mathbf{u},\, \mathbf{v}\bigr) \;\sim_{\mathrm{ray}}\; \operatorname{triad}\bigl(\mathbf{x},\, \mathbf{y},\, \operatorname{triad}(\mathbf{z}, \mathbf{u}, \mathbf{v})\bigr).
   $$
:::

::: {.proof}
For part 1, expanding the sum of the four squared integer coordinates of $\mathbf{a}\mathbf{b}$ cancels every cross term pairwise, yielding $(a_w^2 + a_x^2 + a_y^2 + a_z^2)(b_w^2 + b_x^2 + b_y^2 + b_z^2)$ and pulling back to $\mathbb{N}$ by injectivity of `Int.ofNat`; in particular, any three nonzero quaternions satisfy $\lVert\mathbf{a}\bar{\mathbf{b}}\mathbf{c}\rVert^2 = \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2 \ge 1$ and therefore never vanish. For parts 2 and 3, the conjugate identities $\mathbf{x}\bar{\mathbf{x}} = \lVert\mathbf{x}\rVert^2\mathbf{1}$ and $\bar{\mathbf{z}}\mathbf{z} = \lVert\mathbf{z}\rVert^2\mathbf{1}$ give $\operatorname{triad}(\mathbf{x}, \mathbf{x}, \mathbf{z}) = \lVert\mathbf{x}\rVert^2\mathbf{z}$ and $\operatorname{triad}(\mathbf{x}, \mathbf{z}, \mathbf{z}) = \lVert\mathbf{z}\rVert^2\mathbf{x}$; nonvanishing of $\mathbf{x}$ (respectively $\mathbf{z}$) keeps the integer scale factor nonzero, witnessing `RayEquiv` directly. For part 4, associativity of integer quaternion multiplication yields exact entrywise equality $\bigl(((\mathbf{x}\bar{\mathbf{y}})\mathbf{z})\bar{\mathbf{u}}\bigr)\mathbf{v} = (\mathbf{x}\bar{\mathbf{y}})\bigl((\mathbf{z}\bar{\mathbf{u}})\mathbf{v}\bigr)$, and reflexivity of `RayEquiv` on the nonzero ternary product completes the claim. This declaration depends solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

Equal input rays allow independent choices of representative. In left absorption, taking them to be $a\mathbf{x}$ and $b\mathbf{x}$ gives the raw output $ab\lVert\mathbf{x}\rVert^2\mathbf{z}$. Modulo positive rational scaling it is the lift of $\mathbf{z}$ when the two scales have the same sign and the lift of $-\mathbf{z}$ when they have opposite signs. In right absorption the scales of the repeated inputs enter through their product as well. The ray space that allows all nonzero rational scales identifies the two resulting signs.

With four-square multiplicativity and the heap laws locked in place, we turn to the observable readout: how do we certify $\kappa(\mathbf{a}, \mathbf{b}) \le 1$ without calling real Cauchy–Schwarz, and prove that projective fidelity survives common heap translation? The key is the four-dimensional Lagrange identity: the deficit between $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$ and $\langle\mathbf{a}, \mathbf{b}\rangle^2$ equals the exact sum of the six squared $2 \times 2$ Plücker minors. All three results below are frozen in the zero-axiom `OmegaInit` and `OmegaMath` kernel layer:

::: {.theorem #thm-ch03-lagrange-and-kappa-invariance title="Four-Dimensional Lagrange Identity, Fidelity Bound, and Heap-Translation Invariance" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_le_one D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant"}
For integer quaternions $\mathbf{a} = (a_w, a_x, a_y, a_z)$ and $\mathbf{b} = (b_w, b_x, b_y, b_z)$, let $\langle\mathbf{a}, \mathbf{b}\rangle := \mathbf{a}\cdot\mathbf{b} \in \mathbb{Z}$ be the Euclidean dot product, define exact rational projective fidelity in `Omega.IntRatio` by $\kappa(\mathbf{a}, \mathbf{b}) := \operatorname{IntRatio.value}\bigl(\langle\mathbf{a}, \mathbf{b}\rangle^2,\, \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\bigr)$, and define the sum of the six squared $2 \times 2$ Plücker minors by

$$
\begin{aligned}
\operatorname{minorSquares}(\mathbf{a}, \mathbf{b}) \;:=\;& (a_w b_x - a_x b_w)^2 + (a_w b_y - a_y b_w)^2 + (a_w b_z - a_z b_w)^2 \\
&+ (a_x b_y - a_y b_x)^2 + (a_x b_z - a_z b_x)^2 + (a_y b_z - a_z b_y)^2 \;\in\; \mathbb{Z}.
\end{aligned}
$$

Then in bare CIC (relying solely on `OmegaInit` and `OmegaMath`, with zero axioms):

1. **Four-dimensional Lagrange identity** ([`lagrange_identity`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity)): for all $\mathbf{a}, \mathbf{b} : \mathrm{Quaternion}$,

   $$
   \lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2 - \langle\mathbf{a}, \mathbf{b}\rangle^2 \;=\; \operatorname{minorSquares}(\mathbf{a}, \mathbf{b}).
   $$

2. **Unit upper bound on projective fidelity** ([`kappa_le_one`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_le_one)): for all nonzero $\mathbf{a}, \mathbf{b} : \mathrm{Quaternion}$, in the rational order `IntRatio.Le`,

   $$
   \kappa(\mathbf{a}, \mathbf{b}) \;\le\; 1.
   $$

3. **Right heap-translation invariance** ([`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)): for all $\mathbf{a}, \mathbf{b}, \mathbf{u}, \mathbf{v} : \mathrm{Quaternion}$ with $\mathbf{u}$ and $\mathbf{v}$ nonzero, in `IntRatio.Equivalent`,

   $$
   \kappa\bigl(\operatorname{triad}(\mathbf{a}, \mathbf{u}, \mathbf{v}),\, \operatorname{triad}(\mathbf{b}, \mathbf{u}, \mathbf{v})\bigr) \;\equiv\; \kappa(\mathbf{a}, \mathbf{b}).
   $$
:::

::: {.proof}
For part 1, polynomial expansion in the eight integer coordinates cancels all four diagonal terms $a_i^2 b_i^2$ and regroups the remaining twelve squares $a_i^2 b_j^2$ ($i \ne j$) and six cross terms $-2a_i a_j b_i b_j$ ($i < j$) into the six squared $2 \times 2$ minors $(a_i b_j - a_j b_i)^2$. For part 2, every squared integer minor is nonnegative, so $\operatorname{minorSquares}(\mathbf{a}, \mathbf{b}) \ge 0$, whence part 1 yields $\langle\mathbf{a}, \mathbf{b}\rangle^2 \le \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$; because $\mathbf{a}$ and $\mathbf{b}$ are nonzero, the denominator $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$ is strictly positive, directly certifying `IntRatio.Le (kappa a b) 1`. For part 3, set $\mathbf{p} := \bar{\mathbf{u}}\mathbf{v}$; nonvanishing of $\mathbf{u}$ and $\mathbf{v}$ makes $\mathbf{p}$ nonzero with positive norm $n := \lVert\mathbf{p}\rVert^2 > 0$. By associativity, $\operatorname{triad}(\mathbf{a}, \mathbf{u}, \mathbf{v}) = \mathbf{a}\mathbf{p}$. Right multiplication scales the dot product by $\langle\mathbf{a}\mathbf{p}, \mathbf{b}\mathbf{p}\rangle = \langle\mathbf{a}, \mathbf{b}\rangle\,n$ (multiplying its square by $n^2$) and, via part 1 of [@thm-ch03-quaternion-norm-and-heap-laws], scales the denominator by $\lVert\mathbf{a}\mathbf{p}\rVert^2\lVert\mathbf{b}\mathbf{p}\rVert^2 = \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\,n^2$; this common nonzero natural factor $n^2$ cancels identically in `IntRatio.Equivalent` (and preserves `undefined` if either $\mathbf{a}$ or $\mathbf{b}$ is zero). This declaration depends solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

The Lean carrier `Omega.Ternion.ProjTernion` requires only that the representative have positive squared norm. Its ternary product keeps the raw result, so $p_{\mathrm{Half}}\overline{p_{\mathrm{Half}}}\,p_0=2p_0=(2,0,0,0)$ lies on the ray of $p_0$ and has different coordinates. Right cancellation gives the same witness, $p_0\overline{p_{\mathrm{Half}}}\,p_{\mathrm{Half}}=2p_0$. Raw ternary associativity holds as an entrywise equality by `triad_assoc_eq`.

Four frozen declarations carry the laws over to the canonical model. The rational ray of every nonzero integer quaternion contains exactly one canonical representative, the primitive quadruple whose first nonzero entry is positive ([`canonical_representative_unique`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.canonical_representative_unique)). The reason for uniqueness is short. Write two primitive quadruples on the same ray as $\mathbf{b}=(m/n)\mathbf{a}$ with $m,n$ coprime and $n>0$. Then $n$ divides every entry of $\mathbf{a}$, so $n=1$, primitivity of $\mathbf{b}$ gives $\lvert m\rvert=1$, and the leading-positive condition forces $m=1$. Hence two nonzero integer quaternions lie on one ray exactly when their canonical representatives agree entry by entry ([`ray_iff_canonical_eq`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.ray_iff_canonical_eq)). Rescaling any slot of the ternary product changes only the overall scalar, so reducing the three inputs before multiplying leaves the final canonical representative unchanged ([`canonical_triad_reduction`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.canonical_triad_reduction)). Applying $\operatorname{norm}$ to the final representatives turns ray cancellation into entrywise equality, carries associativity over to the canonical model, and returns a canonical representative ([`canonical_triad_laws`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.canonical_triad_laws)). These four declarations have the axioms `[]` in the strict backend, and the official backend records `propext`.

The reading properties of canonical representatives are still derived by hand (`ARGUED`). The reading is scale-invariant. All six minors vanish exactly when the two nonzero vectors lie on the same ray, so [@thm-ch03-lagrange-and-kappa-invariance] gives separation for canonical representatives. Squaring gives nonnegativity, and $1$ and $\mathbf{i}$ give a zero reading. Common left and right multiplication both scale the inner product and squared norms by the same positive factor. The projector coordinates below give finite Gram positivity because the quadratic form equals $\sum_{i,j}(\sum_k c_k P(\mathbf{a}_k)_{ij})^2$.

**Keeping signs on four rays (`ARGUED`).** With equivalence under positive rational scaling, every projective ray has two lifts. Choose one lift for each of the rays of $1,\mathbf{i},\mathbf{j},\mathbf{k}$, and let $s(x)$ be its unit representative. The projective product $[\mathbf{i},1,\mathbf{i}]$ lies on the ray of $1$. For every sign choice, the lifted product is $s(\mathbf{i})\overline{s(1)}s(\mathbf{i})=-s(1)$, in the opposite positive-scale class. Thus every choice of signs fails to preserve a ternary product on these four rays.

Fix the middle ray $y$ and right-multiply each chosen representative by $s(y)^{-1}$. The middle representative becomes $1$, so ternary multiplication reduces to the product of the two translated outer representatives. All seven ordered cases with at least one outer ray equal to $y$ preserve the product. The three cases with equal outer rays distinct from $y$ fail because the translated pure basis quaternion squares to $-1$. The remaining six ordered cases form three pairs. Swapping the outer rays negates the product of their distinct pure basis quaternions while leaving the projective target fixed, so exactly one case in each pair succeeds. Every one of the $16$ sign choices therefore preserves exactly $40$ of the $64$ ordered ternary products.

With two copies of the same signed lift, $x\bar x=\lVert x\rVert^2$ is a positive scalar, so both absorptions hold modulo positive rational scaling. If the two positions only agree as projective rays, choosing $x$ and $-x$ independently reverses the raw result of left absorption. Modulo positive rational scaling, each projective ray retains two opposite lifts. A section chooses one, and every section fails on $[\mathbf{i},1,\mathbf{i}]$ because two copies of the chosen imaginary lift multiply to $-1$, reversing the selected scalar lift.

**Six rays with signs retained (hand derivation).** Take $r=-(1+\mathbf{i}+\mathbf{j}+\mathbf{k})/2$ and $w=\mathbf{i}-\mathbf{j}$. Direct multiplication gives $r^3=1$, $w^2=-2$, and $wrw^{-1}=r^{-1}$. Write $g_{a,e}=r^aw^e$, with $a$ modulo $3$ and $e\in\{0,1\}$. The three rotation rays have nonzero scalar parts and are pairwise distinct. The other three rays are pure imaginary and become the three rotation rays upon right multiplication by $w^{-1}$. Modulo positive rational scaling, $g_{a,e}g_{b,f}$ is the class of $(-1)^{ef}g_{a+(-1)^e b,e\oplus f}$, where $\oplus$ denotes addition modulo $2$. Modulo all nonzero rational scalars the factor $(-1)^{ef}$ disappears, giving the dihedral group of order six.

Since $y\bar y$ is a positive rational, $x\bar y z$ and $xy^{-1}z$ induce the same ternary product in both quotients. The output label for $(a,e),(b,f),(c,g)$ is $(d,h)=(a+(-1)^{e\oplus f}(c-b),e\oplus f\oplus g)$. The product of the chosen representatives $g_{a,e},g_{b,f},g_{c,g}$ in the ternary operation has the extra sign $(-1)^{(e\oplus f)(g\oplus f)}$ in the quotient that retains signs. A section chooses a sign $s_e(a)\in\{\pm1\}$ at every ray. Its ternary product agrees with its chosen output precisely when the following sign is $+1$.

$$
(-1)^{(e\oplus f)(g\oplus f)}s_e(a)s_f(b)s_g(c)s_h(d).
$$

Left and right absorption hold for every section. For a short witness to the failure of product preservation, the projective triple $[w,1,w]$ gives the ray of $1$. Its lifted product always has the opposite sign to the lift chosen at $1$, since the two outer signs cancel and $w^2=-2$.

To count the agreements, set $C_e(t)=\sum_{a\bmod 3}s_e(a)s_e(a+t)$. Each input pattern of reflection parities has $27$ triples. If all four labels have parity $e$, then $a-b=d-c$, and the excess of agreements over disagreements is $\sum_t C_e(t)^2$. In each of the six mixed patterns, the two indices of parity zero and the two of parity one can be paired so their differences equal a common $t$. The sum of the four-sign products is therefore $\sum_t C_0(t)C_1(t)$ in each such pattern. Four patterns keep this contribution, and two reverse its sign. The excess of agreements over disagreements is thus $\sum_t(C_0(t)+C_1(t))^2$.

Always $C_e(0)=3$. A constant $s_e$ gives $C_e(1)=C_e(2)=3$, and any other choice gives $C_e(1)=C_e(2)=-1$. The four sections with a constant sign in each parity class agree on $162$ of the $216$ ordered triples. The other sixty sections each agree on $130$.

**Exact enumeration of sections on the octahedral rays (`NUM`).** The quarter turn $t=1+\mathbf{i}$ from this section gives a finite count of such failures. Let $G$ be the group of twenty-four units generated by $\{\pm1,\pm\mathbf{i},\pm\mathbf{j},\pm\mathbf{k}\}$ and $r=-(1+\mathbf{i}+\mathbf{j}+\mathbf{k})/2$. Conjugation by $t$ preserves $G$, and $t^2=2\mathbf{i}$, so $G$ and $Gt$ give a group of forty-eight classes modulo positive rational scaling. Their squared norms are $1$ and $2$ respectively, in distinct rational square classes. Identifying opposite signs then gives twenty-four octahedral rotation rays, twelve in each coset.

For each ordered triple, integer Hamilton multiplication gives the product sign $\sigma$ relative to the fixed output lift. Multiply $\sigma$ by the section signs at the three inputs and the output. A result of $+1$ records an agreement. Group the counts by the set of indices that occur an odd number of times in those four positions. An integer Walsh transform then gives the agreement count for each of the $2^{24}$ sections. The maximum on each same-coset block is $1080/1728$. A section attaining both maxima preserves at most $5616/10368$ mixed triples. The mixed maximum is $5888/10368$, and each of its $2304$ maximizing sections preserves $1000$ triples in each same-coset block. These are exactly the sections attaining the overall maximum of $7888/13824$. The fractions give exact agreement probabilities for uniform samples of ordered triples from the indicated blocks.

On the $24$ octahedral rotation rays, two choices of signed lifts can be compared after independently flipping either of two cosets. Here a signed lift identifies representatives up to positive rational scaling. Each coset contains $12$ rays, distinguished by whether their squared norms have rational square class $1$ or $2$. If two choices disagree at $m_0,m_1$ rays in the respective cosets, the fewest individual sign changes is $\min(m_0,12-m_0)+\min(m_1,12-m_1)$. Applying the same signed left multiplication, right multiplication, or inversion to both choices permutes the rays and preserves or interchanges the two cosets, so it preserves the distance.

For a finite calculation (NUM), put $u=-1-\mathbf{i}-\mathbf{j}-\mathbf{k}$ and $v=1+\mathbf{i}$. List the lifts $a u^r v^e$ in order by $e=0,1$, then $r=0,1,2$, then $a=1,\mathbf{i},\mathbf{j},\mathbf{k}$, with $a$ varying fastest. Fix the sign of the first lift in each coset to be positive relative to this list. Encode the other signs from the least to the most significant bit, with $1$ meaning a flip. Generate orbits by signed left and right multiplication by $\mathbf{i},\mathbf{j},u,v$ and inversion, fixing the two anchor signs after every move. Masks $0$ and $43$ generate distinct orbits of size $192$, and mask $1057$ generates an orbit of size $64$.

From any member of either larger orbit, the numbers of members of the smaller orbit at distances $3,6,7,8,9,10,11,12$ are $2,6,6,12,18,12,6,2$, with zero at every other distance. With the anchor signs fixed, ordinary Hamming distance from masks $0$ and $43$ exceeds $12$ for $14$ and $16$ members of the smaller orbit, respectively. Allowing the coset flips makes the two full distance distributions equal.

The signed unit spinors give a second carrier with a different reading. Steps without a cited declaration are hand derivations.

- **Projective quotient carrier `CanonProjTernion` ($\mathbb{QP}^3 \cong \mathrm{SO}(3, \mathbb{Q})$)**: first-nonzero sign locking identifies $+\mathbf{a}$ with $-\mathbf{a}$, matching three-dimensional rational rotations one-to-one: a rational matrix is special orthogonal exactly when it is the adjoint matrix of a nonzero integer quaternion, and the nonzero integer quaternions with the same matrix form exactly one rational ray ([`special_orthogonal_iff_unique_ray`](lean:D5/S3/Quantum/AURICOmega/RationalRotation/QuaternionRay.special_orthogonal_iff_unique_ray)); its ray kernel $\kappa_{\mathrm{proj}}(\mathbf{a}, \mathbf{b}) = \operatorname{Tr}\bigl(P(\mathbf{a})P(\mathbf{b})\bigr)$ (with rank-$1$ symmetric projectors $P(\mathbf{a}) = \frac{\mathbf{a}\mathbf{a}^\top}{\lVert\mathbf{a}\rVert^2} \in \mathrm{Sym}_4(\mathbb{Q})$) has **feature rank $10$**: it is a sum $\sum_k f_k(\mathbf{a})g_k(\mathbf{b})$ of $m$ products of rational-valued functions exactly when $m\ge10$ ([`projective_fidelity_rank_ten`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.projective_fidelity_rank_ten)). On real unit quaternions modulo sign, the same reading $\langle u,v\rangle^2$ has feature rank exactly $10$ by the frozen classical declaration [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten).
- **Signed unit spinors ($S^3(\mathbb{Q}) \subset \mathrm{Sp}(1)$)** retain the distinction between $+u$ and $-u$, with reading $\kappa_{S^3}(u,v)=(1+\langle u,v\rangle)/2$. The adjoint map has kernel $\{\pm1\}$ and covers the subgroup of rotations with rational unit lifts two-to-one. This subgroup is proper in $\mathrm{SO}(3,\mathbb{Q})$, as shown in [Chapter 5](ch05-rational-cayley-rotations.md). In the same sense the signed kernel has rank **$5$** ([`signed_fidelity_rank_five`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.signed_fidelity_rank_five)). Chapter 4 builds a Gram witness attaining it from integer quintuples.

Place two perpendicular pointers on the frame. A quarter turn about $\mathbf k$ carries the first from $\mathbf i$ to $\mathbf j$. The rational unit spinor $(1+\mathbf k)(1-\mathbf i)/2$ gets that pointer into place. Require the second pointer to move from $\mathbf j$ to $-\mathbf i$ as well, and the rotation is uniquely determined. Every quaternion realizing it is a scalar multiple of $1+\mathbf k$, whose squared norm is $2$. No rational scalar makes it a unit. A second quarter turn gives the ray $(1+\mathbf k)^2=2\mathbf k$, with rational unit representative $\mathbf k$.

The two pointers also give a measure of finite precision. Write a rational unit spinor in reduced coordinates as $(A,B,C,D)/H$ and measure the error of the entire frame by the operator norm of the difference of its rotation matrices. Relative to the quarter turn above, the squared error times $H^2$ equals $2(A-D)^2+4B^2+4C^2$. The minima below come from a finite integer enumeration (`NUM`). Raising the denominator limit from $2$ to $3$ lowers the smallest error from $\sqrt2$ to $2/3$. The spinor $(2,1,0,2)/3$ attains it by tilting the axis slightly. At a limit of $5$ the spinor $(4,0,0,3)/5$ rotates about the original axis and reduces the error to $\sqrt2/5$. If the phase of the first positive zeta-zero ordinate supplies the clock, the same frame experiment occurs at $\gamma_1t=\pi/2$.

A second reading at twice the time compares $U^2$ with the target half turn $R^2$ using the same rotor $U$. At denominator budget $10$, the axial choice $(3,0,0,4)/5$ and the tilted choice $(7,1,1,7)/10$ give the same first squared error, $2/25$. What breaks the tie on the second reading? With $x=1-2|AD|/H^2$, the squared error for the half turn is $4x(2-x)$. The axial rotor has $x=1/25$ and squared error $196/625$. The tilted rotor has $x=1/50$ and squared error $99/625$, attaining the smallest possible worst squared error over the two readings at this budget (`NUM`, finite integer enumeration).

The two appearances of a repeated ray can be given independent signs. For example, $\mathbf{i}\overline{(-\mathbf{i})}\,1=1\bar{\mathbf{i}}(-\mathbf{i})=-1$. In both absorption calculations the two representatives of the repeated input have opposite signs, which reverses the output sign. Ray equivalence allows negative scales, so both expressions give the identity ray in the projective quotient.

To compare whole sets of sign choices, take the cube rotation group generated by $1+\mathbf{i}$ and $-1-\mathbf{i}-\mathbf{j}-\mathbf{k}$. Its $24$ rays split by the rational square class $1$ or $2$ of the squared norm, with $12$ rays in each coset. Choose one signed lift on every ray and allow a common sign flip within either coset. If two choices differ at $m_0,m_1$ rays in the even and odd cosets respectively, the minimum number of individual sign changes is $\min(m_0,12-m_0)+\min(m_1,12-m_1)$. Flipping a whole coset replaces its disagreement count by the complement. Applying a common left or right translation or inversion to both choices permutes the rays and their signed lifts together, preserving the distance.

Count the ordered triples on which a choice preserves the sign of the ternary product, separately for all-even, all-odd, and mixed inputs. Each coset occurs an even number of times among the three inputs and the output, so a whole-coset flip preserves sign agreement. Exhaustive integer quaternion arithmetic (NUM) gives two coordinatewise maximal count triples, $(1080,1080,5616)$ and $(1000,1000,5888)$. The first splits under left and right translation and inversion into three orbits of sizes $192,192,64$. Between any two of these orbits the minimum is $3$ sign changes and is attained. The second forms a single $576$-element orbit, at minimum distance $8$ from each of the first three. In particular the two $192$-element orbits are equally distant from the $64$-element orbit.

## 3.3 Hand Calculations in Integer Ternions: Anchors, Three-Beat Closure, and Noncommutativity {#sec-ch03-worked-calculations}

Nothing beats working out the integer arithmetic by hand. Using nothing beyond integer addition, multiplication, and GCD reduction, five elementary quadruples exhibit radical-free $90^\circ$ rotation, three-beat projective closure, and noncommutativity on the spot.

::: {.example #ex-ch03-five-anchors-and-closure title="Five Integer Ternion Anchors, Three-Beat Closure, Adjoint Rotation, and Noncommutativity Witness (NUM)"}
Consider the five canonical integer ternions

$$
\begin{aligned}
p_0 &= (1, 0, 0, 0), & p_{\mathrm{Half}} &= (1, 1, 0, 0), & q_{\mathrm{Half}} &= (1, 0, 1, 0), \\
p_{\mathrm{Inf}} &= (0, 1, 0, 0), & g_{120} &= (1, 1, 1, 1).
\end{aligned}
$$

Compute every observable directly in integers:

1. **Radical-free rational fidelity spectrum**: their squared norms are $1, 2, 2, 1, 4$, yielding exact rational fidelities against the Past anchor $p_0$:

   $$
   \begin{aligned}
   \kappa_{\mathrm{proj}}(p_0, p_0) &= 1, & \kappa_{\mathrm{proj}}(p_0, p_{\mathrm{Half}}) &= \frac{1^2}{1 \cdot 2} = \frac{1}{2}, & \kappa_{\mathrm{proj}}(p_0, q_{\mathrm{Half}}) &= \frac{1}{2}, \\
   \kappa_{\mathrm{proj}}(p_0, p_{\mathrm{Inf}}) &= 0, & \kappa_{\mathrm{proj}}(p_0, g_{120}) &= \frac{1^2}{1 \cdot 4} = \frac{1}{4},
   \end{aligned}
   $$

   together with the mutual fidelity of the two quarter-turn anchors about perpendicular axes, $\kappa_{\mathrm{proj}}(p_{\mathrm{Half}}, q_{\mathrm{Half}}) = \frac{1^2}{2 \cdot 2} = \frac{1}{4}$.

2. **Exact integer $90^\circ$ adjoint rotation without $\sqrt{2}$**: even though $\lVert p_{\mathrm{Half}}\rVert^2 = 2$ is not a square, evaluating $(1 + \mathbf{i})(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})(1 - \mathbf{i}) = 2x\mathbf{i} - 2z\mathbf{j} + 2y\mathbf{k}$ and dividing by $\lVert p_{\mathrm{Half}}\rVert^2 = 2$ yields the pure integer rotation

   $$
   \operatorname{Ad}(p_{\mathrm{Half}})(x, y, z) \;=\; (x,\; -z,\; y), \qquad \operatorname{Ad}(p_{\mathrm{Half}}) \;\in\; \mathrm{SO}(3, \mathbb{Z}),
   $$

   an exact right-handed quarter-turn about the $x$-axis ($\mathbf{j} \mapsto \mathbf{k}$, $\mathbf{k} \mapsto -\mathbf{j}$). Moreover, doubling Present produces $[p_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}] = \operatorname{norm}\bigl((1 + \mathbf{i})\cdot 1 \cdot (1 + \mathbf{i})\bigr) = \operatorname{norm}(0, 2, 0, 0) = (0, 1, 0, 0) = p_{\mathrm{Inf}}$, embedding the antipodal circle closure of [Chapter 2](ch02-homogeneous-projective-line.md) directly inside three dimensions.

3. **Three-beat projective closure of `g120 = (1, 1, 1, 1)` and left cancellation**: iterating $g_{120}$ ($\lVert g_{120}\rVert^2 = 4$) at basepoint $p_0$:
   - Beat 2: raw square $(1 + \mathbf{i} + \mathbf{j} + \mathbf{k})^2 = (-2, 2, 2, 2)$ (norm check: $4 + 4 + 4 + 4 = 16 = 4 \times 4$); dividing by $\gcd = 2$ gives $(-1, 1, 1, 1)$, and flipping the leading negative sign yields $g_2 = (1, -1, -1, -1)$.
   - Beat 3: raw product $(1 - \mathbf{i} - \mathbf{j} - \mathbf{k})(1 + \mathbf{i} + \mathbf{j} + \mathbf{k}) = (4, 0, 0, 0)$ (norm check: $16 = 4 \times 4$); dividing by $\gcd = 4$ lands squarely back on $g_3 = (1, 0, 0, 0) = p_0$. (Without sign locking on the spinor double cover, beat 3 gives $(-1, 1, 1, 1)(1, 1, 1, 1) = (-4, 0, 0, 0) \to (-1, 0, 0, 0)$, requiring $6$ beats to return to $(+1, 0, 0, 0)$; see [@thm-ch04-g120-spin-six-beat-orbit].)
   - Left cancellation check: $[p_{\mathrm{Half}}, p_{\mathrm{Half}}, g_{120}] = \operatorname{norm}\bigl((1+\mathbf{i})(1-\mathbf{i})(1+\mathbf{i}+\mathbf{j}+\mathbf{k})\bigr) = \operatorname{norm}(2, 2, 2, 2) = (1, 1, 1, 1) = g_{120}$.

4. **One-step integer noncommutativity witness**: composing $p_{\mathrm{Half}}$ and $q_{\mathrm{Half}}$ at $p_0$ in both orders yields

   $$
   \begin{aligned}
   [p_{\mathrm{Half}},\, p_0,\, q_{\mathrm{Half}}] &= \operatorname{norm}\bigl((1 + \mathbf{i})(1 + \mathbf{j})\bigr) = (1, 1, 1, 1) = g_{120}, \\
   [q_{\mathrm{Half}},\, p_0,\, p_{\mathrm{Half}}] &= \operatorname{norm}\bigl((1 + \mathbf{j})(1 + \mathbf{i})\bigr) = (1, 1, 1, -1).
   \end{aligned}
   $$

   The unreduced product $(1 + \mathbf{i})(1 + \mathbf{j}) = (1, 1, 1, 1)$ in the first line is proved over the integer quaternions by the frozen declaration [`two_half_beat_closure`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.two_half_beat_closure), whose axiom record is empty in both the official and the strict backend. The reversed product in the second line lies outside that declaration and rests on the hand computation above.

   They split explicitly in the fourth coordinate ($+1 \neq -1$), with mutual fidelity $\frac{(1 + 1 + 1 - 1)^2}{4 \cdot 4} = \frac{1}{4}$. Three lines of integer multiplication witness noncommutativity in the canonical model.
:::

These anchors generate the cube rotation group of $24$ rays, with two cosets distinguished by whether the rotation preserves one fixed regular tetrahedron on alternating cube vertices. Modulo positive rational scaling, each ray has two signed lifts. Choose one per ray and count the ordered ternary products whose signed output agrees with the chosen lift on its ray. Record the counts with all three inputs in the first coset, all in the second, and across both cosets, in that order. Exact enumeration with integer quaternions (NUM) identifies choices that differ by an overall sign in either coset. Among these normalized choices, those attaining $(1080,1080,5616)$ split into three orbits of sizes $192$, $192$, and $64$ under left and right translation and inversion. The choices attaining $(1000,1000,5888)$ form one orbit of size $576$. Translations preserve the ternary product, and inversion exchanges the two outer inputs in the corresponding inverted product. A symmetry can also exchange the two same-coset counts.

Item 4 above is not merely a hand check (`NUM`): without GCD reduction or `Quot.sound`, the next zero-axiom theorem frozen in `OmegaInit` and `OmegaMath` certifies noncommutativity directly on the projective ray equivalence `Ternion.RayEquiv`:

::: {.theorem #thm-ch03-phalf-qhalf-noncommutative title="Projective Ternary Noncommutativity Witness for Quarter-Turns about Perpendicular Axes" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.phalf_qhalf_noncommutative"}
Inside the zero-axiom library `OmegaMath` (relying solely on `OmegaInit` and `OmegaMath`, with zero axioms), let $p_0 := (1, 0, 0, 0)$, $p_{\mathrm{Half}} := (1, 1, 0, 0)$, and $q_{\mathrm{Half}} := (1, 0, 1, 0)$ in `Quaternion`, with ternary representative $\operatorname{triad}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := (\mathbf{a}\bar{\mathbf{b}})\mathbf{c}$ and projective ray equivalence $\sim_{\mathrm{ray}}$ (`Ternion.RayEquiv`) as in [@thm-ch03-quaternion-norm-and-heap-laws]. Then the two reversed ternary products are not ray-equivalent:

$$
\neg\Bigl(\operatorname{triad}(p_{\mathrm{Half}},\, p_0,\, q_{\mathrm{Half}}) \;\sim_{\mathrm{ray}}\; \operatorname{triad}(q_{\mathrm{Half}},\, p_0,\, p_{\mathrm{Half}})\Bigr).
$$
:::

::: {.proof}
Direct integer quaternion multiplication evaluates $\operatorname{triad}(p_{\mathrm{Half}}, p_0, q_{\mathrm{Half}}) = (1, 1, 1, 1)$ and $\operatorname{triad}(q_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}) = (1, 1, 1, -1)$. Assume for contradiction that `Ternion.RayEquiv` holds, yielding nonzero integers $k, l \in \mathbb{Z} \setminus \{0\}$ such that $k(1, 1, 1, 1) = l(1, 1, 1, -1)$. Comparing the $w$-coordinates gives $k = l$, while comparing the $z$-coordinates gives $k = -l$, hence $l = -l$. Over `Omega.Int` this forces $l = 0$, contradicting $l \neq 0$. Thus the two ternary products lie on distinct projective rays, certifying Law III noncommutativity of `AXIOM-Ω` on $\mathbb{T}_3(\mathbb{Q})$ directly in bare CIC. This declaration depends solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

**When do the two orders agree? (Written derivation.)** At the identity ray $[1]$, take nonzero rational quaternion representatives $a=(s,u)$ and $b=(t,v)$ with scalar parts $s,t$ and vector parts $u,v$. The reversed products $ab$ and $ba$ have the same nonzero squared norm, so they lie on the same ray only if they are equal or negatives of each other. Hamilton multiplication gives $ab-ba=(0,2u\times v)$ and $ab+ba=2(st-u\cdot v,\,sv+tu)$. If $u\times v\ne0$, the equation $sv+tu=0$ forces $s=t=0$. Thus $[ab]=[ba]$ exactly when $u\times v=0$ or both quaternions are pure and $u\cdot v=0$. The second case includes $\mathbf{i}\mathbf{j}=\mathbf{k}$ and $\mathbf{j}\mathbf{i}=-\mathbf{k}$, which both normalize to $(0,0,0,1)$. The squared norm of $ab-ba$ also gives the fidelity $\kappa_{\mathrm{proj}}(ab,ba)=\bigl(1-2\lVert u\times v\rVert^2/(\lVert a\rVert^2\lVert b\rVert^2)\bigr)^2$. Independently rescaling the inputs by nonzero rationals multiplies both raw products by a common nonzero factor and preserves the canonical coordinates and fidelity.

::: {.example #ex-ch03-octahedral-sign-distance title="Sign Distance on the Octahedral Rotation Rays (NUM)"}
In the absorption laws of [@thm-ch03-quaternion-norm-and-heap-laws], the two occurrences of a repeated ray can use different representatives. Reversing just one of their signs reverses the raw ternary product, and the outputs lie on the same ray. Choosing one sign per ray lets us compare entire sets of choices. The squared norms of the $24$ octahedral rotation rays have rational square class $1$ or $2$, forming two cosets of $12$ rays each. Multiplication of square classes shows that each coset occurs an even number of times across the three inputs and the output of a ternary product. Reversing all signs in either coset therefore preserves agreement with the product sign. If two choices have $m_0$ and $m_1$ disagreements in the two cosets, their distance after allowing independent coset flips is $\min(m_0,12-m_0)+\min(m_1,12-m_1)$.

Take $u=-1-\mathbf{i}-\mathbf{j}-\mathbf{k}$ and $v=1+\mathbf{i}$. List $a u^r v^e$ in order by $e=0,1$, then $r=0,1,2$, then $a=1,\mathbf{i},\mathbf{j},\mathbf{k}$, with $a$ varying fastest. Fix the sign of the first lift of each coset to its listed sign and encode the other flips in bits from least to most significant. Generate the orbits by left and right multiplication by $\mathbf{i},\mathbf{j},u,v$ and by inversion, resetting the two fixed signs after every move. Iterating these operations with integer quaternion arithmetic gives $192$, $192$, and $576$ sign choices in the orbits generated by masks $0$, $43$, and $277639$, respectively.

For any member of either of the first two orbits, the third orbit has $6,72,204,216,78$ members at distances $8,9,10,11,12$, respectively, and zero at every other distance. The generating operations preserve the distance and permute the target orbit, so the distribution is constant within each source orbit. If only a simultaneous flip of all $24$ signs is allowed, the counts at distance $8$ from masks $0$ and $43$ to the target orbit become $2$ and $6$, respectively.
:::

## 3.4 The Real-Shadow Completion Boundary: From Rank-Five Embedding to Unit-Quaternion Isomorphism {#sec-ch03-real-shadow-completion}

Before closing Volume I, one final check ties our rational universe to classical geometry: **when our three-dimensional rational ternion skeleton is viewed inside the classical real-analytic shadow, how exactly does it meet the coordinate-free classification of `AXIOM-Ω`?**

On the classical side, `TernaryComparison` already has a real-valued reading and assumes cancellation, associativity, symmetry, separation, nonnegativity, bilateral invariance, and finite Gram positivity for real coefficients. For this carrier, noncommutativity and chain-connectedness alone force every Euclidean feature realization to have dimension at least $5$ (`five_le_of_hasFeatureRank`). Chain-connectedness means that for each $\varepsilon>0$, any two points can be joined by a finite chain with consecutive readings $>1-\varepsilon$. Zero-reaching and a feature realization in $\mathbb{R}^5$ then give the injection below.

::: {.theorem #thm-ch03-rank-five-embedding title="Unit-Quaternion Embedding of Rank-Five Ternary Comparison Systems (Classical Shadow Anchor)" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonRankFive.exists_unitQuaternion_embedding"}
Let $C=(M,\operatorname{tri},\kappa)$ be a real-valued ternary comparison structure as above. Assume it is noncommutative, chain-connected, and zero-reaching (for each $\varepsilon>0$ some pair has $\kappa(x,y)<\varepsilon$). Assume also that there exists $\varphi:M\to\mathbb{R}^5$ with $\kappa(x,y)=\langle\varphi(x),\varphi(y)\rangle$ (`HasFeatureRank 5`). Then there is an injection $u:M\to\mathrm{Sp}(1)$ such that for all $x,y,z\in M$,

$$
u\bigl(\operatorname{tri}(x, y, z)\bigr) \;=\; u(x)\,u(y)^{-1}\,u(z), \qquad \kappa(x, y) \;=\; \frac{1 + \langle u(x), u(y)\rangle_{\mathbb{R}}}{2}.
$$
:::

::: {.proof}
Pass to the span $W \subseteq \mathbb{R}^5$ of the feature map. Left translations extend to isometries of $W$ fixing the unique least-norm point $m \neq 0$ of the closed convex hull of the image. Centering in the orthogonal complement $E = (\mathbb{R} m)^\perp$ (of dimension at most $4$) yields two commuting isometry families for left and right translations; noncommutativity and chain-connectedness force $\dim_{\mathbb{R}} E = 4$ and endow $E$ with quaternionic coordinates, giving an injective map $q : M \to \mathrm{Sp}(1)$ with $\kappa(x, y) = a + (1 - a)\langle q(x), q(y)\rangle$ where $a = \lVert m\rVert^2 < 1$. Zero-reaching forces $a \le \frac{1}{2}$, while powers of unit quaternions driving real parts below $-\operatorname{Re} p$ combined with chain-connectedness force $a \ge \frac{1}{2}$, locking $a = \frac{1}{2}$. Taking $u = \bar{q}$ turns product-reversal into the required ternary homomorphism while preserving the real inner product. This declaration lives on the classical `Mathlib` shadow side; the full proof is checked by the Lean kernel.
:::

The rational unit quaternions $S^3(\mathbb{Q})$ show why the injection may have proper image (hand derivation). Use the real-valued reading $(1+\langle u,v\rangle)/2$ with feature vector $(1,u)/\sqrt{2}$. The pair $\mathbf{i},\mathbf{j}$ witnesses noncommutativity and $\pm1$ gives a zero reading. Rational stereographic parameters are dense in real parameter space, so their images are dense in the real unit sphere. Subdivide a real path joining two endpoints into short segments and approximate the subdivision points by rational unit points to obtain a finite chain at any prescribed precision. This countable group meets all hypotheses of the embedding theorem. The next result also assumes reading completeness (`ReadingComplete`). Whenever $\kappa(x_m,x_n)$ tends to $1$ as both indices tend to infinity, some $a\in M$ must satisfy $\kappa(x_n,a)\to 1$. On the unit quaternion image, this is Cauchy completeness for the chord distance $d_\kappa=2\sqrt{1-\kappa}$.

::: {.theorem #thm-ch03-rank-five-isomorphism title="Unit-Quaternion Isomorphism for Reading-Complete Rank-Five Systems (Classical Shadow Anchor)" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv"}
Under all hypotheses of [@thm-ch03-rank-five-embedding], assume additionally that $C$ is reading-complete (`ReadingComplete C`). Then for every prescribed base point $o \in M$, there exists a bijection $u : M \simeq \mathrm{Sp}(1)$ satisfying $u(o) = 1$ and, for all $x, y, z \in M$,

$$
u\bigl(\operatorname{tri}(x, y, z)\bigr) \;=\; u(x)\,u(y)^{-1}\,u(z), \qquad \kappa(x, y) \;=\; \frac{1 + \langle u(x), u(y)\rangle_{\mathbb{R}}}{2}.
$$
:::

::: {.proof}
Take the embedding of [@thm-ch03-rank-five-embedding] and left-multiply by $u(o)^{-1}$ so that $u(o) = 1$; left multiplication by a unit quaternion preserves both the real inner product and the ternary product, so the image $H$ is a noncommutative, chain-connected subgroup of $\mathrm{Sp}(1)$. By the chord-distance identity $\kappa(a, b) = 1 - \frac{1}{4}\operatorname{dist}(a, b)^2$, any sequence in $H$ converging in $\mathrm{Sp}(1)$ has preimages whose readings tend uniformly to $1$; reading completeness supplies a limit in $M$ whose image is the limit of the sequence, proving $H$ closed in $\mathrm{Sp}(1)$. Every closed, chain-connected, noncommutative subgroup of $\mathrm{Sp}(1)$ equals all of $\mathrm{Sp}(1)$, making $u$ a bijection. This declaration lives on the classical `Mathlib` shadow side; the full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch03-shadow-boundary title="The Exact Division Between Rational Skeleton and Real Shadow (MODEL)"}
Both rank-five theorems start with a real-valued comparison structure. Completeness makes the injective image closed, which yields surjectivity under the shared hypotheses. For the signed rational unit subgroup here, the chord-distance completion is the real unit sphere. Canonical integer ternions use the squared reading of rank $10$ and identify antipodes. Chapter 4 gives the quadratic relation between the two readings on rational unit spinors.
:::

**A uniform chord bound for rational-circle readings.**

**Paper argument (ARGUMENT; not Lean verified).** How does a reading close to $1$ control the chord between two points? The following finite formula gives a complete comparison on $S^1=\{\rho\in\mathbb C:|\rho|=1\}$. For an integer $k\ge2$, put

$$
m=k-1,\qquad C_k=\binom{2k}{k}-1,\qquad
 e_k=\frac1{4C_k},\qquad A_k=2m+2e_k,\qquad D_k=4m,
$$

and define the real-valued reading

$$
F_k(\rho)=\frac{A_k+\sum_{h=1}^{m}(\rho^h+\rho^{-h})
-e_k(\rho^k+\rho^{-k})}{D_k}.
$$

When both coordinates of $\rho$ are rational, this is the rational value formula of the [native normalized Laurent kernel](https://github.com/the-omega-institute/omegamath/blob/8198d9e54de369d04754f4ceb3c72960398305c8/src/OmegaMath/Matrix/LagrangeSchur/RationalLaurentNormalizedKernel.lean#L33), at parameter $n=k-2$ and relative point $\rho=\bar z w$. For any two rational unit points $z,w$, Lean verifies that this reading lies in $[0,1]$ ([`kernel_bounds`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_bounds)) and that it equals $1$ if and only if $z=w$ ([`kernel_eq_one_iff`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_eq_one_iff)). For example, with $k=2$, $z=1$ and $w=(3+4i)/5$, the reading is $104/125$. Here the same finite expression is extended to the whole complex unit circle; the classical analysis below is outside the native kernel verification.

Write $d=|1-\rho|^2$ and $B_k=(4m)^{-1}\sum_{h=1}^{m}h^2=k(2k-1)/24$. For every $\rho\in S^1$ and every $k\ge2$, the uniform comparison is

$$
\frac{75}{608}\,d\ \le\ 1-F_k(\rho)\ \le\ B_kd.
$$

Equality on the left holds exactly when $\rho=1$ (for any $k$), or when $k=3$ and $\rho=-1$. Thus, after excluding the diagonal point $\rho=1$, the minimum of $(1-F_k(\rho))/d$ over the entire family is $75/608$, attained only at $(k,\rho)=(3,-1)$.

First suppose $\rho\ne1$. Set $d_h=|1-\rho^h|^2$, $L_h=d_h/d$ and $R_k=(1-F_k(\rho))/d$. The choice $A_k=2m+2e_k$ gives directly

$$
1-F_k(\rho)=\frac{\sum_{h=1}^{m}d_h-e_kd_k}{4m},\qquad
R_k=\frac{\sum_{h=1}^{m}L_h-e_kL_k}{4m}.
$$

Since $1-\rho^k=(1-\rho)\sum_{j=0}^{k-1}\rho^j$, the triangle inequality gives $L_k\le k^2$. We also need $\sum_{h=1}^{m}L_h\ge m/2$ for every $m\ge1$. After conjugating if necessary, write $\rho=e^{i\theta}$ with $0<\theta\le\pi$. Put $Q=\sum_{h=1}^{m}\cos(h\theta)$; the required estimate is equivalent to $Q\le m(1+\cos\theta)/2$.

If $\theta\le\pi/m$, each $h\theta$ lies in $[\theta,\pi]$, so $Q\le m\cos\theta\le m(1+\cos\theta)/2$. If $\theta>\pi/m$, put $s=\sin(\theta/2)$. Concavity of sine gives $s\ge\sin(\pi/(2m))\ge1/m$, while the finite geometric sum gives

$$
1+2Q=\frac{\sin((m+\tfrac12)\theta)}s\le\frac1s,
\qquad \frac{1/s-1}{2}\le m(1-s^2).
$$

Multiplying the second inequality by $2s$ makes it equivalent to $(1-s)[2ms(1+s)-1]\ge0$, which follows from $1/m\le s\le1$. Since $1-s^2=(1+\cos\theta)/2$, both cases establish the cosine-sum bound. Consequently,

$$
R_k\ge\frac18-b_k,\qquad b_k=\frac{k^2}{16(k-1)C_k}.
$$

The central binomial coefficients satisfy $\binom{2k+2}{k+1}/\binom{2k}{k}=4-2/(k+1)>3$. Hence $C_{k+1}>3C_k$, and therefore

$$
\frac{b_{k+1}}{b_k}<\frac{(k+1)^2(k-1)}{3k^3}<1\qquad(k\ge2).
$$

This controls the entire infinite tail: for $k\ge5$, we have $b_k\le b_5=25/16064$, so

$$
R_k\ge\frac{1983}{16064}=\frac{75}{608}+\frac{27}{305216}>\frac{75}{608}.
$$

The remaining three indices admit direct calculation. Let $c=\operatorname{Re}\rho<1$. For $k=2$, $R_2=(9-c)/40>1/5$. For $k=4$, we have $e_4=1/276$, $\sum_{h=1}^{3}L_h=4(c+3/4)^2+7/4$ and $L_4\le16$, giving $R_4\ge(7/4-16/276)/12=467/3312>1/8$. For $k=3$, direct factorization gives

$$
R_3-\frac{75}{608}=\frac{(c+1)(38-c)}{152}\ge0.
$$

For $-1\le c<1$, this vanishes only at $c=-1$, namely $\rho=-1$. The minimum is therefore attained at a rational unit point. Finally restore $\rho=1$: normalization gives $F_k(1)=1$, so equality in the undivided lower bound holds there for every $k$.

For the upper bound, discard the nonpositive term $-e_kd_k$ in the defect identity and use $d_h\le h^2d$. When $z,w$ are rational unit points and $\rho=\bar zw$, a Lean-verified two-sided bound holds for each fixed $k\ge2$ (lower bound [`kernel_coercivity`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_coercivity), upper bound [`kernel_gap_upper_bound`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_gap_upper_bound)):

$$
\frac{d}{5(k-1)}\ \le\ 1-F_k(\rho)\ \le\ \frac{1^2+2^2+\cdots+(k-1)^2}{4(k-1)}\,d.
$$

Take $k=2$ and $\rho=(3+4i)/5$ again. Then $d=4/5$, and the three terms are $4/25$, $21/125$ and $1/5$. The coefficient on the right is $B_k$; its closed form $k(2k-1)/24$ follows by hand from the sum-of-squares formula. The coefficient on the left is $1/5$ at $k=2$, better than the uniform constant $75/608$, and $R_2=(9-c)/40$ shows that it cannot be increased (hand derivation). For $k\ge3$ it is at most $1/10$, weaker than $75/608$. The two-sided comparison on the real circle, the uniform constant $75/608$ and its equality cases remain supported by this paper argument.

This section cites six declarations about the rational kernel, all from one module. On the strict backend their axioms are `[]`, and their libraries are `OmegaInit`, `OmegaMath` and the ported library `OmegaMathlib`, which supplies the binomial coefficients in the kernel's definition. The official record of each lists `propext`.

For any sequence $(z_j)$ on $S^1$ and each fixed $k$, substituting $\rho=\bar z_jz_\ell$ shows that $1-F_k(\bar z_jz_\ell)\to0$ exactly when $|z_j-z_\ell|\to0$ as $j,\ell\to\infty$. Thus the reading-Cauchy and chord-Cauchy conditions agree. For sequences of rational unit points, both directions follow from the rational two-sided bound above by squeezing (hand derivation). This comparison grants neither positive semidefiniteness of Gram matrices of every finite size nor completeness of the rational unit circle: a chord-Cauchy sequence of rational unit points can still approach an irrational unit point.

**A three-point Gram obstruction on a small Cayley arc.**

**Paper argument (ARGUMENT; not Lean verified).** The preceding sharp chord bound controls separation. For the original $k=2$ reading, three distinct points on a sufficiently short arc already give a negative Gram determinant. Work in the declared real-circle extension, with

$$
\begin{aligned}
q(t)&=\frac{1+it}{1-it},\\
f_2(x)&=\frac{11+10x-x^2}{20},\\
K(t,s)&=f_2\!\left(\operatorname{Re}(\overline{q(t)}q(s))\right).
\end{aligned}
$$

Here $t,s$ are real. An irrational ordinate is not being identified with a Gaussian rational, and the argument does not add a native carrier.

First, every one- or two-point Gram matrix is positive semidefinite. Its diagonal is $1$, and for $-1\le x\le1$,

$$
\begin{aligned}
f_2(x)&=\frac{(1+x)(11-x)}{20}\ge0,\\
1-f_2(x)&=\frac{(1-x)(9-x)}{20}\ge0.
\end{aligned}
$$

Thus each off-diagonal entry lies in $[0,1]$, and the two-point determinant is nonnegative.

This is the case $k=2$ of a general fact. Lean verifies that for every $k\ge2$, if there are $N\le k$ rational unit points $z_i$, then $\sum_{i,j}w_iw_jF_k(\bar z_iz_j)\ge0$ for rational weights $w_i$ of any sign, and the nodes may repeat ([`energy_nonnegative`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.energy_nonnegative)). For example, at $k=2$ take as nodes $1$ and the imaginary unit $i$, with weights $1,-1$: since $F_2(i)=11/20$, the energy is $2-11/10=9/10$. Rational unit points are dense in the real circle and $F_k$ is continuous, so real unit points with real weights satisfy the same inequality (hand derivation). The three-point obstruction below shows that at $k=2$ the limit of $2$ nodes cannot be raised to $3$.

Now take three unit-circle points $z_0,z_1,z_2$, and let $K_{ij}=f_2(\operatorname{Re}(\overline{z_i}z_j))$. Write

$$
\begin{aligned}
d&=|z_0-z_1|^2,\qquad &S&=d+e+f,\\
e&=|z_0-z_2|^2,\qquad &U&=de+df+ef,\\
f&=|z_1-z_2|^2,\qquad &T&=def.
\end{aligned}
$$

Their ordinary dot-product Gram matrix has rank at most two. Substituting its entries $1-d/2$, $1-e/2$, $1-f/2$ into its zero determinant gives

$$
S^2-4U+T=0.
$$

The comparison entry at squared chord $d$ is $1-d/5-d^2/80$. Expand the comparison determinant as $1+2abc-a^2-b^2-c^2$, where $a=K_{01}$, $b=K_{02}$ and $c=K_{12}$. Before imposing the circle relation, the exact polynomial identity is

$$
\begin{aligned}
256000\det K
={}&T(36S^2+704S-1536-5T)\\
&-(S^2-4U+T)\bigl(40(S+16)^2-4T\bigr).
\end{aligned}
$$

Consequently, on the circle,

$$
\det K=\frac{T}{256000}\bigl(36S^2+704S-1536-5T\bigr).
$$

This is an identity, not an inference from sampled triples.

The polynomial $36S^2+704S-1536$ increases for $S\ge0$. Hence $S\le32/25$ gives

$$
36S^2+704S-1536-5T\le-\frac{359936}{625}<0.
$$

Distinct points have $d,e,f>0$, so $T>0$ and the Gram determinant is strictly negative. This is a local condition, not a claim that every triple on the whole circle has negative determinant.

An explicit Cayley interval ensuring this condition is $|t_i|\le1/5$. The exact chord formula gives

$$
|q(t_i)-q(t_j)|^2
=\frac{4(t_i-t_j)^2}{(1+t_i^2)(1+t_j^2)}
\le4(t_i-t_j)^2.
$$

Order the parameters as $u\le v\le w$. Then

$$
\begin{aligned}
\sum_{i<j}(t_i-t_j)^2
&=(v-u)^2+(w-v)^2+(w-u)^2\\
&\le2(w-u)^2\le\frac8{25}.
\end{aligned}
$$

Therefore $S\le32/25$. Every three distinct parameters in this closed interval give a negative determinant. A concrete real weight vector is $(ac-b,ab-c,1-a^2)$: its quadratic form equals $(1-a^2)\det K<0$. These weights need not be rational.

For the zero application, use the critical-line location given by [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and supply distinct positive ordinates $\gamma_j\ge5/2$ of actual nontrivial zeros. Then $\rho_j=1/2+i\gamma_j$ and

$$
\begin{aligned}
\frac{\rho_j-1}{\rho_j}&=q\!\left(\frac1{2\gamma_j}\right),\\
0<\frac1{2\gamma_j}&\le\frac15.
\end{aligned}
$$

The [RH-to-line lemma](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Weil/ZetaCore/Statement.lean#L146) supplies the stated real part, its explicit `RiemannHypothesis` argument being provided by the frozen theorem just cited; the [existing Cayley identity](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Analytic/LiCausalTrichotomy.lean#L393) supplies the relative-point formula. Distinct heights, rather than repeated multiplicity labels, are required. Any catalogue containing such a triple therefore has least Gram-failure arity three. On the same actual nodes, continuity of the quadratic form gives rational-weight approximations retaining strict negativity; the nodes and matrix entries need not be rational.

The existing [large-height zero-window theorem](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Weil/ZeroInfinitude/WindowZero.lean#L557) supplies constants $R>0,T_0$ and an actual zero ordinate within $R$ of every $T\ge T_0$. For $H=5/2$, choose $B=\max(T_0,H+R+1)$ and centers $B+j(2R+1)$ for $j=0,1,2,\ldots$. Their disjoint windows supply arbitrarily many distinct ordinates above $H$; no numerical first-zero claim is needed. This supply does not depend on the classical RH theorem, which is used above only to place the selected zeros on the critical line. The determinant conclusion remains a paper argument.

For every $k\ge2$, $F_k$ has a failure witness on $2k$ points (manual derivation): take all $2k$-th roots of unity $\zeta^j$ with $\zeta=e^{i\pi/k}$ and weights $(-1)^j$. The weighted sums $\sum_j(-1)^j\zeta^{jh}$ vanish for $0\le h<k$ and equal $2k$ at $h=k$, so the Gram energy is exactly $-8k^2e_k/D_k<0$. At $k=2$, for example, the energy is $-2/5$.

At $k=2$ these four roots, $\pm1$ and $\pm i$, are rational points. For $k\ge3$ some of the roots have irrational coordinates (hand derivation: the only roots of unity in $\mathbb{Q}(i)$ are $\pm1$ and $\pm i$). Rational unit points alone also give a failure witness on $2k$ points for every $k\ge2$. Take $z_j=q(j)=(1+ij)/(1-ij)$, where $i$ is the imaginary unit, with integer weights $w_j=(-1)^j\binom{2k-1}{j}(1+j^2)^{k-1}$ for $0\le j<2k$. Lean verifies that these points all lie on the unit circle and are pairwise distinct, and that their energy is exactly ([`witness_energy_negative`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.witness_energy_negative))

$$
-\,\frac{e_k\,4^{2k-1}\,\bigl((2k-1)!\bigr)^2}{2(k-1)\prod_{j=0}^{2k-1}(1+j^2)}\ <\ 0.
$$

At $k=2$ the four points are $1,\ i,\ (-3+4i)/5,\ (-4+3i)/5$, the weights are $1,-6,15,-10$, and the energy is $-72/125$. At $k=3$ the energy is $-4608/4199$. On the rational unit circle, then, the energy is always nonnegative with at most $k$ nodes, and with $2k$ nodes it can already be negative.

The local three-point criterion above uses the displayed determinant identity. It concerns the original reading, without entrywise squaring, and supplies no physical identification.

**Paper argument (ARGUMENT; not Lean verified).** A fixed correction on the state diagonal gives another positive kernel on the actual-zero catalogue, with different geometric consequences. By [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), every actual nontrivial zero has the form $\rho=1/2+i\gamma$. Put $z_\gamma=(\rho-1)/\rho$ for distinct positive ordinates. Then

$$
D=\sum_{\gamma>0}|z_\gamma-1|^2
=\sum_{\gamma>0}\frac1{1/4+\gamma^2}<\infty.
$$

Here each distinct height occurs once. The [existing weighted inverse-square summability theorem](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.lean#L268) supplies finiteness: each multiplicity is at least one, and $1/(1/4+\gamma^2)\le1/\gamma^2$. The preceding window theorem makes this catalogue infinite; its positive summands also give $D>0$. No rationality of the zero images or value for this sum is assumed. The following catalogue repair calculation concerns the same real-circle extension of $F_k$.

For $k\ge2$, set $m=k-1$, $a=e_k/(2m)$ and $b=1/(2m)$. For finitely supported real weights indexed by distinct catalogue states, put $s=\sum_iw_i$, $M_h=\sum_iw_iz_i^h$ and $U=M_k-s$. Expanding the finite Fourier formula gives

$$
\begin{aligned}
E_k&=\sum_{i,j}w_iw_jF_k(\bar z_i z_j)\\
&=\frac12|s-2aU|^2+b\sum_{h=1}^{m}|M_h|^2-(a+2a^2)|U|^2.
\end{aligned}
$$

The geometric-sum bound $|z^k-1|\le k|z-1|$ and Cauchy--Schwarz imply $|U|^2\le k^2D\sum_iw_i^2$. Writing $C_k=\binom{2k}{k}-1$, we have $C_{k+1}>3C_k$ for $k\ge2$, so $e_kk^2\le1/5$ and $a\le1/40$. Consequently

$$
(a+2a^2)k^2D\le\frac{21D}{200m}\le\frac{21D}{200}.
$$

Thus the single shift $\lambda=21D/200$ works simultaneously for every $k\ge2$. On this catalogue define

$$
R_{k,\lambda}(x,y)=\frac{F_k(\bar x y)+\lambda\mathbf1_{x=y}}{1+\lambda}.
$$

This kernel has unit diagonal and positive semidefinite Gram matrices of every finite size. Repeated samples are handled by first summing their weights at each actual state: before normalization, the added energy is $\lambda\sum_x|\sum_{i:x_i=x}w_i|^2$. The indicator is equality of states. The shift is a sufficient bound; no least-shift assertion is made.

There is a cost for the geometry. Fix $k$ and take $N$ distinct catalogue states. The original finite Fourier matrix has rank at most $2k+1$, hence the repaired matrix has rank at least $N-(2k+1)$. The infinite catalogue therefore gives unbounded feature rank. Moreover, for distinct $x,y$,

$$
1-R_{k,\lambda}(x,y)\ge\frac{\lambda}{1+\lambda}>0.
$$

Since $D<\infty$, any injective enumeration tends to $1$ and is chord-Cauchy, whereas repaired-reading-Cauchy sequences are exactly the eventually constant sequences. This changes the Cauchy structure; the original catalogue is already a discrete topological subspace, since its points accumulate only at $1$, which lies outside it. The result is a finite-support PSD certificate on the stated catalogue. It supplies neither a bounded infinite Gram operator on $\ell^2$ nor a finite-rank circle or quaternion completion. The combined repair and these limits remain paper arguments.

**Paper argument (ARGUMENT; not Lean verified).** The obstruction concerns the original reading. A nonlinear change of its scalar output recovers an existing positive reading. The following paper calculation only recovers this existing reading; it introduces no new model. This changes the Gram entries; the preceding negative determinant still applies to the unchanged original reading. For unit vectors $q,r\in\mathbb R^d$, put $c=q\cdot r\in[-1,1]$ and $y=f_2(c)$. Then

$$
\begin{aligned}
u&=\frac{1+c}{2},\\
y&=\frac{u(6-u)}5,\\
\Phi(y)&=3-\sqrt{9-5y}=u.
\end{aligned}
$$

Indeed, $9-5y=(3-u)^2$ and $2\le3-u\le3$, so the principal square root has the required sign. Define the recovered reading $K_\Phi(q,r)=\Phi(f_2(q\cdot r))$.

For every finite family $q_i$ and arbitrary real weights $w_i$, write $s=\sum_iw_i$ and $A_\ell=\sum_iw_iq_{i,\ell}$. Its Gram energy is

$$
\begin{aligned}
\sum_{i,j}w_iw_jK_\Phi(q_i,q_j)
&=\frac12\left(s^2+\sum_{\ell=1}^d A_\ell^2\right)\\
&\ge0.
\end{aligned}
$$

This includes repeated sample points and proves positivity at every matrix size. The feature vector is $(1,q)/\sqrt2$, giving rank at most $d+1$.

The recovery also preserves the original small-defect geometry. With $\delta=\|q-r\|^2$, the exact factorization and bounds are

$$
\begin{aligned}
1-y&=\frac{(1-K_\Phi)(5-K_\Phi)}5,\\
1-y&\le1-K_\Phi\le\frac54(1-y),\\
\delta&=4(1-K_\Phi).
\end{aligned}
$$

Thus pairwise readings approach one exactly when the chords approach zero. The original and recovered readings have the same Cauchy sequences on the given carrier. This comparison does not establish density or add states.

On a circle the features reduce to $(1,\operatorname{Re}z,\operatorname{Im}z)/\sqrt2$. Any three distinct circle points are noncollinear, so their recovered Gram rank is exactly three; a catalogue containing them also has exact rank three. Here exact rank means the largest rank of its finite Gram matrices, rather than merely an upper bound from a feature map. The [existing signed quaternion model](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.lean#L72) on the full unit-quaternion sphere has the [five-coordinate feature realization](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.lean#L166). Its five states $1,-1,i,j,k$ give Gram determinant $1/8$, hence exact rank five. This is the classical real-quaternion model. By the frozen classical RH theorem, actual zero images $(\rho-1)/\rho$ remain in one complex circle: three distinct images give rank three. They do not supply the full sphere, a new action, catalogue closure or a physical identification.

For native rational arithmetic, decode only the certified actual image. On that certified image, the recovered value is the unique rational $u\in[0,1]$ satisfying $5y=u(6-u)$ on this branch. The input must come from the actual rational carrier's image; rationality and membership in the interval alone do not supply that certificate. This graph does not provide a general rational square-root operation: for example, $\Phi(3/5)=3-\sqrt6$ is irrational. The ordinates of actual zeros need not be rational either.

**Paper argument (ARGUMENT; not Lean verified).** Certification of a rational image also has a joint aspect: realizing every pair of readings by rational-coordinate unit quaternions does not guarantee one shared assignment of such states to all labels. This can fail even when the whole table is compatible over the reals. Write $e_1,e_2,e_3,e_4$ for the coordinate unit vectors. For three labels $0,1,2$, prescribe the inner-product matrix $C$ and put $Y_{ij}=f_2(C_{ij})$:

$$
\begin{aligned}
C&=\begin{pmatrix}1&0&0\\0&1&1/2\\0&1/2&1\end{pmatrix},\\
Y_{01}=Y_{02}&=\frac{11}{20},\\
Y_{12}&=\frac{63}{80},\\
Y_{ii}&=1.
\end{aligned}
$$

Pairwise realizations choose their witnesses separately, without assuming a shared state assignment. Each zero inner product is realized by $e_1,e_2$; the inner product $1/2$ is realized by $e_1$ and $(1,1,1,1)/2$. These are rational unit vectors. The whole table also has a simultaneous real realization:

$$
\begin{aligned}
q_0&=e_1,\\
q_1&=e_2,\\
q_2&=(0,1/2,\sqrt3/2,0).
\end{aligned}
$$

The three vectors are linearly independent, so $C$ is positive definite and $\det C=3/4$. That determinant alone does not exclude a rational $3\times4$ Gram factor: a rectangular factor imposes no requirement that the determinant be a rational square.

The obstruction lies in the two remaining coordinates. Suppose rational unit vectors $q_0,q_1,q_2\in\mathbb Q^4$ jointly realize $C$. If $q_0=e_1$, keep the coordinates. Otherwise use the rational Householder reflection

$$
\begin{aligned}
v&=q_0-e_1,\\
H&=I-\frac{2vv^{\mathsf T}}{v^{\mathsf T}v},\\
v^{\mathsf T}q_0&=1-q_{0,1},\\
v^{\mathsf T}v&=2(1-q_{0,1})>0.
\end{aligned}
$$

It satisfies $H^{\mathsf T}H=I$ and $Hq_0=e_1$, preserving all inner products and rational coordinates. The transformed $q_1$ is orthogonal to $e_1$. Within the three coordinates of $e_1^\perp$, the same rational reflection fixes $e_1$ and sends $q_1$ to $e_2$, again using the identity if it already equals $e_2$. The third vector must then have the form

$$
\begin{aligned}
q_2&=(0,1/2,a,b),\\
a,b&\in\mathbb Q,\\
a^2+b^2&=\frac34.
\end{aligned}
$$

This is impossible. Clear denominators to obtain integers $A=2Da$, $B=2Db$ and a positive integer $D$ with $A^2+B^2=3D^2$. Choose such a solution with least $D$. Squares modulo three are zero or one, so both $A$ and $B$ are divisible by three; the equation then forces $D$ to be divisible by three as well. Dividing all three by three gives a smaller positive $D$, a contradiction. The rational reflections are proof coordinates; they need not be supplied quaternion gates.

Since $f_2$ is strictly increasing on $[-1,1]$, any unit states realizing the same $f_2$ inner-product formula with table $Y$ must have the original matrix $C$; another inverse branch cannot avoid the obstruction. Thus this entirely rational reading table has separate rational pair witnesses and a joint real witness, but no joint rational four-dimensional witness. Among symmetric unit-diagonal correlation arrays that are pairwise realizable in $\mathbb Q^4$ and jointly realizable in $\mathbb R^4$, the least number of states at which joint realization in $\mathbb Q^4$ can fail is exactly three: one unit state is realized by $e_1$, while for two states the pairwise hypothesis already supplies the joint realization.

Finally, this is the signed reading: antipodes have $K_\Phi(q,-q)=0$. The projective reading $(q\cdot r)^2=(2K_\Phi-1)^2$ identifies antipodes and is a different kernel.

**The rational tetrahedron: in three dimensions four rays fit, three unit directions do not.**

The three inner products in the table above are not all equal. Ask for the most symmetric arrangement instead, with the same inner product between every two vectors. How many rational vectors can still fit? In ordinary three-dimensional space the four vertex directions of a regular tetrahedron form such a set, with every inner product equal to $-1/3$. The answer depends on whether the vectors live in four dimensions or three and, in three dimensions, on whether their lengths must be scaled to $1$.

First build four points. Take integers $u,v$ and place the signs $+++$, $+--$, $-+-$, $--+$ on the three imaginary coordinates of a quaternion:

$$
\begin{aligned}
P_0&=(u,v,v,v), & P_1&=(u,v,-v,-v),\\
P_2&=(u,-v,v,-v), & P_3&=(u,-v,-v,v).
\end{aligned}
$$

For $u=1,v=4$ we get $P_0=(1,4,4,4)$ and $P_1=(1,4,-4,-4)$. The squared norm is $1+3\cdot16=49=7^2$ and the inner product is $1+16-16-16=-15$. Dividing everything by $7$ gives four unit quaternions with rational coordinates and pairwise inner product $-15/49$, only $4/147$ away from $-1/3$. For $u=v=1$ the inner product becomes $0$, and dividing by $2$ gives a rational orthonormal basis containing the vector $(1,1,1,1)/2$ used above.

::: {.theorem #thm-ch03-tetrahedral-four-points title="Common Norm and Common Inner Product of Four Integer Quaternions" lean="D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.four_common_norms D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.six_common_dots"}
For all integers $u,v$, the four integer quaternions $P_0,P_1,P_2,P_3$ above satisfy

$$
\begin{aligned}
\langle P_i,P_i\rangle&=u^2+3v^2 && (0\le i\le3),\\
\langle P_i,P_j\rangle&=u^2-v^2 && (0\le i<j\le3).
\end{aligned}
$$
:::

Write $n=u^2+3v^2$ and $c=u^2-v^2$. The same module settles three further accounts. The four points add up to the scalar $4u$, with all imaginary parts cancelling ([`preparation_sum`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.preparation_sum)). The six products $P_i\overline{P_j}$ with $i<j$ all have scalar part $c$. One designated imaginary coordinate is identically zero, and the other two have absolute values $\lvert p\rvert$ and $\lvert m\rvert$, where $p=2uv+2v^2$ and $m=2uv-2v^2$ ([`six_ordered_products`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.six_ordered_products) records every position and sign). These numbers satisfy $c^2+p^2+m^2=n^2$ ([`product_norm_formula`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.product_norm_formula)). In the example, $P_0\overline{P_1}=(-15,0,-24,40)$ and $225+576+1600=2401=49^2$.

Another identity constrains the common inner product within this family: $(n-c)(n+3c)=16(uv)^2$ for all integers $u,v$ ([`preparation_field_square`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.preparation_field_square)). In the example this reads $64\cdot4=256=16^2$. When $n\ne0$, dividing by $n^2$ shows that the ratio $r=c/n$ makes $(1-r)(1+3r)$ a rational square.

The condition reaches beyond this family. For every rational $r<1$ the following three statements are equivalent (hand derivation, `ARGUED`): $\mathbb Q^4$ contains four nonzero vectors of equal length whose pairwise inner products all equal $r$ times the squared length; $\mathbb Q^4$ contains four unit vectors with all pairwise inner products equal to $r$; and $(1-r)(1+3r)$ is the square of a rational number. The second plainly implies the first. Necessity comes from the Gram determinant. At squared length $\ell$ it is the square of the coordinate determinant and also equals $\ell^4(1-r)^3(1+3r)$; divide by the nonzero square $\ell^4(1-r)^2$. Conversely, if $(1-r)(1+3r)=q^2$, choose integers with $u:v=q:(1-r)$, and the four points above have common ratio $r$, since $v\ne0$ and $(u^2-v^2)/(u^2+3v^2)=4r/4=r$. The length can always be scaled to $1$ as well: right multiplication by $\overline{P_0}$ multiplies every inner product by $n$, so the $P_i\overline{P_0}/n$ are four rational unit quaternions whose pairwise inner products are still $c/n=r$.

Thus $r=1/2$ is impossible, because $5/4$ is not a rational square. The three rational vectors $(1,1,0,0)$, $(1,0,1,0)$, $(1,0,0,1)$ meet pairwise at $60^\circ$, and no fourth rational vector in $\mathbb Q^4$ can join them.

Now take $u=0$ and $v=1$. The four points drop into the three-dimensional pure imaginary space as $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$, $(-1,-1,1)$. Their squared length is $3$, their inner products are $-1$, and the ratio is exactly $-1/3$. All four **directions** of a regular tetrahedron are therefore rational rays. Could some other orientation stay in three dimensions and also have its lengths scaled to $1$? States on the Bloch sphere are precisely such three-dimensional unit vectors, and there not even three vertices fit.

::: {.theorem #thm-ch03-no-rational-bloch-triangle title="No Three Rational Bloch Unit Vectors with Pairwise Inner Product Minus One Third" lean="D5/S3/Quantum/AURICOmega/RationalBlochTetrahedron.no_rational_bloch_tetrahedral_triangle"}
There are no positive integer $D$ and integer quaternions $a,b,c$ with zero scalar part that satisfy simultaneously

$$
\begin{aligned}
\langle a,a\rangle&=\langle b,b\rangle=\langle c,c\rangle=D^2,\\
3\langle a,b\rangle&=3\langle b,c\rangle=3\langle c,a\rangle=-D^2.
\end{aligned}
$$
:::

::: {.proof}
From $3\langle a,b\rangle=-D^2$ write $D^2=3t$ with $t$ a positive integer, so all three inner products are $-t$. The vectors have only three coordinates that can be nonzero, hence their Gram determinant is the square of an integer $\delta$. Direct expansion gives $\delta^2=16t^3$. Then $(3\delta)^2=3(4tD)^2$, but three times the square of a nonzero integer is never a square. The full proof is checked by the Lean kernel.
:::

After division by the common denominator $D$, the theorem says that $\mathbb Q^3$ contains no three unit vectors with pairwise inner product $-1/3$. The two theorems do not conflict. The four-point formula lets the common squared length be any $u^2+3v^2$. At $u=0$ this is $3v^2$, and the length $\sqrt3\,\lvert v\rvert$ is irrational. The Bloch theorem requires a rational length and confines the vectors to three dimensions.

The restriction on dimension cannot be dropped either (hand derivation). In four dimensions, take $u=0$ and $v=1$ again. The quaternions $P_i\overline{P_0}/3$ above are, in order,

$$
(1,0,0,0),\quad \tfrac13(-1,0,2,-2),\quad \tfrac13(-1,-2,0,2),\quad \tfrac13(-1,2,-2,0).
$$

They are all rational unit vectors with pairwise inner product exactly $-1/3$. The second and third, for example, have inner product $(1-4)/9$. So the $-1/3$ table and the earlier table $C$ pose different problems. Their determinants $16/27$ and $3/4$ are both $3$ times a rational square, so neither table can be realized in $\mathbb Q^3$. In $\mathbb Q^4$ the determinant no longer imposes this restriction. The $-1/3$ table has the solution above, while $C$ is still blocked by $a^2+b^2=3/4$.

On the strict backend, the seven declarations cited in this rational-tetrahedron passage use only `OmegaInit` and `OmegaMath` and have an empty axiom record. The official record of each lists `propext`, and the badges on the theorem boxes follow the official backend.

The film below walks through the chapter from the dimension lock to the real-shadow boundary.

::: {.film src="four-integers-one-turn"}
**In two dimensions the bracket must vanish, three dimensions make room for order, and four integers with GCD reduction and a leading positive sign write rational rotations with no radicals and no quotients (2 min 54 s).** In the left plane, the amber candidate bracket $[x, y]$ is orthogonal to both cyan inputs $x$ and $y$ and shrinks to zero (violet, written argument, schematic); on the right, the magenta third axis carries the cross product, and the green tag refers to [@thm-ch03-dim3-cross-bracket] (classical `Mathlib` side). The quarter turn $p_{\mathrm{Half}} = (1, 1, 0, 0)$ has squared norm $2$, yet conjugating by it and dividing by $2$ gives the exact rotation $(x, y, z) \mapsto (x, -z, y)$; $(-2, 2, 2, 2)$ is reduced by $\gcd = 2$ and a sign flip to the canonical name $(1, -1, -1, -1)$ (computed on screen). The green tags for four-square multiplicativity, left ray absorption, the four-dimensional Lagrange identity, and $\kappa \le 1$ refer to [@thm-ch03-quaternion-norm-and-heap-laws] and [@thm-ch03-lagrange-and-kappa-invariance]; the worked values $\lvert(1 + \mathbf{i})(1 + \mathbf{j})\rvert^2 = 4$, $\kappa(p_0, p_{\mathrm{Half}}) = 1/2$, and the six squared minors $1 + 1 + 0 + 1 + 0 + 0 = 3$ are computed on screen. On the cyan triangle, $g_{120} = (1, 1, 1, 1)$ returns to $p_0$ in three beats, while the violet hexagon with signs kept needs six ([@ex-ch03-five-anchors-and-closure], computed on screen). The exact integer rotation matrices of both orders sit beside the quadruples $(1, 1, 1, 1) \neq (1, 1, 1, -1)$; $k = l$ and $k = -l$ force $l = 0$, and the green tag refers to [@thm-ch03-phalf-qhalf-noncommutative]. Finally, rational points of a circle stand in for the gaps left by the rational unit quaternions (hand derivation); reading completeness fills them to $\mathrm{Sp}(1)$, with the green tag referring to [@thm-ch03-rank-five-isomorphism] (classical side), and the rank-$10$ squared reading with antipodal gluing is labeled as the reading of [@rem-ch03-shadow-boundary].
:::

Before closing Volume I, test canonical integer ternion normalization and noncommutativity firsthand in the closing interactive experiment card below: vary the integer quadruple inputs to watch `gcd` reduction together with first-nonzero positive sign locking assign every ray a unique canonical representative without `Quot.sound`, and compare the reversed ternary transports $[p_{\mathrm{Half}}, p_0, q_{\mathrm{Half}}] = (1, 1, 1, 1) \neq (1, 1, 1, -1) = [q_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}]$ splitting cleanly in the fourth coordinate ([@thm-ch03-phalf-qhalf-noncommutative]) with exact rational fidelity readouts.

::: {.viz src="ternion-cayley-lab" preset="canonical-ternion-noncomm" height="520"}
**Interactive canonical integer ternion normalization and noncommutativity witness.** Explore `gcd` reduction and leading-positive sign normalization (`norm`), inspect the order-sensitive split $[p_{\mathrm{Half}}, p_0, q_{\mathrm{Half}}] = (1, 1, 1, 1) \neq (1, 1, 1, -1) = [q_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}]$, step through the three-beat projective closure of $g_{120} = (1, 1, 1, 1)$, and read exact rational fidelities $\kappa_{\mathrm{proj}}$; the proofs are in [@thm-ch03-quaternion-norm-and-heap-laws] and [@thm-ch03-lagrange-and-kappa-invariance], with hand calculations in [@ex-ch03-five-anchors-and-closure].
:::

Volume I is now complete: bare CIC, the observer precision contract $\varepsilon_{\mathrm{self}} = 1/M$, the model laws of AXIOM-Ω, the zero-axiom projective circle $\mathbb{QP}^1$, and the canonical integer ternion manifold $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ are all in place. In Volume II, starting with [Chapter 4](ch04-heaps-and-lie-triple-curvature.md), we dissect origin-free heaps, Lie triple curvature, and the signed spinor double cover—bringing the rank-$5$ signed spinor geometry itself directly into zero-axiom integer arithmetic.
