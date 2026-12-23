# Chapter 6 The Geometric Product $\vv{A}\vv{B} = \vv{A}\cdot\vv{B} + \vv{A}\wedge\vv{B}$: The Ultimate Suture of Wave-Particle Duality {#ch06-geometric-product}

As the author of this monograph observes:

> *"Area is the wave and the particle is the line; if both the line and the area are projections of a single state, that looks like a remarkably clean explanation of wave–particle duality."*
>
> *"Then area and line, wave and particle, are in essence a single field."*

No conceptual wound in twentieth-century physics runs deeper than **wave–particle duality**. Electrons and photons sometimes behave like localized pellets that trigger a single detector click (particles), and at other times behave like extended ripples that paint bright and dark interference fringes across a screen (waves). Niels Bohr elevated this tension into his principle of *complementarity*, declaring that wave and particle are mutually exclusive classical pictures that can never be beheld within a single unified geometric frame.

Look back, however, from the orthogonal ladder we have already climbed: in Part I ([Chapter 1](ch01-measurement.md) through [Chapter 4](ch04-decoherence.md)) we proved that **particle counting stems from the pairwise inner product** $\vv{A}\cdot\vv{B} = \cos\theta$, while in [Chapter 5](ch05-complex-phase-and-rotors.md) we proved that **wave phase rotation stems from the pairwise exterior bivector area** $\vv{A}\wedge\vv{B} = \sin\theta\,\vv{I}$. If "the particle is the line and the area is the wave," why did standard linear algebra sever a single relational comparison into two disconnected operations — the scalar dot product and the exterior wedge/cross product?

This chapter achieves the central synthesis of Part II: **we suture the inner product and the exterior product back into a single unified operation — Clifford's geometric product**:

$$
\vv{A}\vv{B} = \vv{A}\cdot\vv{B} + \vv{A}\wedge\vv{B} = \cos\theta + \sin\theta\,\vv{I}!
$$

Before this six-symbol identity, wave–particle duality, the Robertson–Schrödinger uncertainty relation, double-slit interference, Wheeler's delayed-choice experiment, and the five disconnected postulates of textbook quantum mechanics all collapse into a single elementary geometric law: **Pythagorean conservation $\cos^2\theta + \sin^2\theta = 1$ between the cosine particle line and the sine wave area**.

::: {.figure src="ch06-overview"}
**Figure 6.** The chapter at a glance. Panel I: the cyan shadow of the amber $\vv{B}$ on $\vv{A}$ is $\cos\theta$, and the magenta parallelogram they span is $\sin\theta$. Panel II: for equal-weight pure paths with ideal balanced recombination and a scanned reference phase, set $\alpha = \arccos|c|$; the quarter circle $D^2 + V^2 = 1$; the amber point at $\alpha = 60^\circ$ is made of the cyan $V = 0.5$ across and the magenta $D \approx 0.87$ up; the right end of the arc is “fringes only”, the top end “path only” ([@thm-record-coherence-complementarity]). Panel III: the row $\vv{r} = (0.5, 0.5, 0.5)$ of [@ex-mixed-qubit-robertson-slack] as one upright bar of total height $(\sigma_A\sigma_B)^2 = 0.5625$; from the bottom up, the magenta commutator term $\lvert C_{1/2}\rvert^2 = r_z^2 = 0.25$ (the floor, marked by a dashed line), a thin cyan piece, the squared covariance $\mathrm{cov}^2 = r_x^2 r_y^2 = 0.0625$, and the grey mixedness $1 - \norm{\vv{r}}^2 = 0.25$; everything above the floor is slack ([@thm-mixed-state-robertson]).
:::

## 6.1 Why Is the Inner Product $\vv{A}\cdot\vv{B}$ the "Particle" and the Exterior Product $\vv{A}\wedge\vv{B}$ the "Wave"? {#sec-inner-particle-outer-wave}

Follow the author's intuition as we place the meeting of two quantum states under a geometric magnifying glass:

> *"A quantum state itself — a directional vector on an isotropic sphere — should already be something particle-like. And there will also be a corresponding wave-like counterpart."*

When two unit rays $\vv{A}$ and $\vv{B}$ ($\|\vv{A}\| = \|\vv{B}\| = 1$, separated by angle $\theta$) meet on the sphere, their complete relational geometry splits into two orthogonal parts and nothing more:

1. **The symmetric collinear part — the inner product $\vv{A}\cdot\vv{B} := \frac{1}{2}(\vv{A}\vv{B} + \vv{B}\vv{A}) = \cos\theta$ (Particle / Line)**:
   It measures the **collinear shadow length** cast by $\vv{B}$ along the reference axis $\vv{A}$ (the endogenous compatibility vector $\vv{c} = (\vv{A}\cdot\vv{B})\vv{A}$ of [Chapter 2](ch02-born-rule.md)). It changes no direction; it simply reports how much of $\vv{B}$ aligns with the ruler $\vv{A}$, condensing under idempotent projection $P_{\vv{A}}^2 = P_{\vv{A}}$ into a repeatable detector click ([Chapter 3](ch03-projectors-and-duality.md)). **That is the exact algebraic meaning of "the particle is the line": particle nature is the grade-0 scalar (collinear projection) component of the geometric product.**
2. **The antisymmetric orthogonal part — the exterior product $\vv{A}\wedge\vv{B} := \frac{1}{2}(\vv{A}\vv{B} - \vv{B}\vv{A}) = \sin\theta\,\vv{I}$ (Wave / Area)**:
   It measures the **oriented parallelogram area** spanned by $\vv{B}$ perpendicular to $\vv{A}$. Because swapping the order reverses orientation ($\vv{B}\wedge\vv{A} = -\vv{A}\wedge\vv{B}$), it naturally carries signed phase coherence and the planar rotation generator $\vv{I}^2 = -1$ ([Chapter 5](ch05-complex-phase-and-rotors.md)), governing interference between paths and unitary gate rotations. **That is the exact algebraic meaning of "area is the wave": wave nature is the grade-2 bivector (orthogonal wedge area) component of the geometric product.**

Adding the symmetric collinear particle part and the antisymmetric orthogonal wave part recovers the **geometric product** introduced by Clifford in 1878:

$$
\vv{A}\vv{B} = \underbrace{\frac{\vv{A}\vv{B} + \vv{B}\vv{A}}{2}}_{\vv{A}\cdot\vv{B}\text{ (collinear particle scalar)}} + \underbrace{\frac{\vv{A}\vv{B} - \vv{B}\vv{A}}{2}}_{\vv{A}\wedge\vv{B}\text{ (orthogonal wave bivector)}}.
$$

::: {.figure src="ch06-swap"}
**Swap the order: the line stays, the area flips.** Both panels show the same two unit arrows, $\vv{A}$ and the amber $\vv{B}$. The cyan shadows are equally long, $\vv{A}\cdot\vv{B} = \vv{B}\cdot\vv{A} = \cos\theta$, and the magenta parallelograms are equally large, but the violet curved arrows turn opposite ways: $\vv{A}\wedge\vv{B} = +\sin\theta\,\vv{I}$ on the left, $\vv{B}\wedge\vv{A} = -\sin\theta\,\vv{I}$ on the right. The symmetric half keeps the line; the antisymmetric half keeps the oriented area.
:::

Why does the author remark, *"Then area and line, wave and particle, are in essence a single field"*? Because no inner-product line exists in isolation from its exterior wedge area, and no wedge area floats free of its inner-product line — they are simply **the grade-0 scalar slice and the grade-2 bivector slice of one and the same multivector field $\vv{A}\vv{B}$**! Read out diagonal populations alone, and you see the cosine line $\cos\theta$; recombine two branches in an interferometer, and you see the sine bivector area $\sin\theta\,\vv{I}$.

Even better, this single geometric product unifies the **five textbook postulates** of quantum mechanics into a single coherent table:

| The Five Textbook Postulates | Zero-Redundancy Geometric Reconstruction | Kernel-Verified Theorems & Chapters |
| :--- | :--- | :--- |
| **Postulate 1: State Space** (Pure states are rays in a complex Hilbert space) | Quotienting invisible global phase $U(1)$ turns a single-qubit pure state into a real unit ray $\vv{a} \in S^2$, and a mixed state into a truncated interior chord $\norm{\vv{r}} \le 1$ | [@thm-ray-phase-rigidity], [@prop-qubit-bloch-core] ([Chapter 1](ch01-measurement.md)) |
| **Postulate 2: Observables** (Physical quantities are Hermitian operators $A^* = A$) | Every sharp yes/no question is an idempotent line $P^2 = P = P^*$; every rotation plane $J^2 = -I$ multiplied by $i$ is dual to a Hermitian involution axis $(iJ)^* = iJ$ | [@def-record-measurement] ([Chapter 3](ch03-projectors-and-duality.md)), [@thm-relative-complex-structure-square] ([Chapter 5](ch05-complex-phase-and-rotors.md)) |
| **Postulate 3: Born's Rule** (Measurement probability $p = \Tr(\rho P) = |\langle\phi\mid\psi\rangle|^2$) | Eliminating the external point $C$ and taking $\vv{A}$ itself as basis extracts the inner-product projection $\vv{A}\cdot\vv{B} = \cos\theta$ ($\cos^2(\theta/2)$ in Hilbert half-angle) | [@thm-born-modulus-square], [@thm-rank-one-born-pairing] ([Chapter 2](ch02-born-rule.md)) |
| **Postulate 4: Unitary Evolution** (Quantum gates & Schrödinger flow $\rho \mapsto U\rho U^*$) | Two-sided rigid rotation by the Clifford rotor $R(\theta) = \exp(-\vv{B}\theta/2)$ generated by the exterior bivector area $\vv{A}\wedge\vv{B} = \sin\theta\,\vv{I}$ | [@thm-balanced-sum-skew-adjoint] ([Chapter 5](ch05-complex-phase-and-rotors.md)), [@thm-calibrated-unitary-group] ([Chapter 7](ch07-geometric-time-and-speed-limits.md)) |
| **Postulate 5: Projective Collapse & Decoherence** (State update upon measurement) | Partial trace over an orthogonally coupled environment register performs an orthogonal Hilbert–Schmidt pinching projection $\Pi(\rho)$, discarding transverse bivector coherence | [@thm-nonselective-marginal] ([Chapter 4](ch04-decoherence.md)), [@thm-pinching-pythagorean] ([Section 4.2.1](ch04-s02-s01-phase-and-environment.md)) |

::: {.viz src="qubit-geometry" preset="half" height="500"}
**Line and area.** The thick cyan line is the shadow of $\vv{B}$ on the ruler $\vv{A}$, $\vv{A}\cdot\vv{B} = \cos\theta$; the magenta face is what the two span, $\lvert\vv{A}\wedge\vv{B}\rvert = \sin\theta$. Drag the amber arrow on the sphere: one grows as the other shrinks, and at $60^\circ$ the line is $0.5$ and the area $0.87$.
:::

## 6.2 Pythagorean Conservation $\cos^2\theta + \sin^2\theta = 1$: The Trade-Off Between Particle Certainty and Wave Interference Area {#sec-pythagorean-complementarity}

If the geometric product $\vv{A}\vv{B}$ houses both the particle inner product $\vv{A}\cdot\vv{B}$ and the wave exterior product $\vv{A}\wedge\vv{B}$, what quantitative conservation law binds the two halves together?

In finite-dimensional real Euclidean space $\mathbb{R}^n$, take any two vectors $\vv{u} = (u_i)_{i \in s}$ and $\vv{v} = (v_i)_{i \in s}$. Subtract the squared inner product $(\vv{u}\cdot\vv{v})^2$ from the product of their squared norms $\|\vv{u}\|^2\|\vv{v}\|^2$. What remains? Lagrange's classic algebraic identity reveals that the difference equals one-half the sum of squares of all $2\times 2$ oriented area determinants $u_i v_j - u_j v_i$ across every coordinate plane $(i, j)$ — which is literally the squared norm $\|\vv{u}\wedge\vv{v}\|^2$ of the exterior bivector!

In the Lean module `QuantumBounds/LagrangeGramIdentity`, this foundational bridge between inner-product lines and exterior-product areas is verified for any finite index set $s : \mathrm{Finset}\,\iota$.

::: {.theorem #thm-lagrange-gram-identity title="Lagrange–Gram Identity Relating Inner-Product Square and Exterior Bivector Area Square" lean="D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity"}
Let $\iota$ be an index type, let $s : \mathrm{Finset}\,\iota$ be a finite index set, and let $u, v : \iota \to \mathbb{R}$ be real-valued functions. Then the product of their squared norms minus the square of their inner product equals one-half the double sum of squared $2\times 2$ exterior determinants $(u_i v_j - u_j v_i)^2$:

$$
\left(\sum_{i \in s} u_i^2\right)\left(\sum_{i \in s} v_i^2\right) - \left(\sum_{i \in s} u_i v_i\right)^2 = \frac{1}{2}\sum_{i \in s}\sum_{j \in s} (u_i v_j - u_j v_i)^2.
$$
:::

::: proof
Expand each summand $(u_i v_j - u_j v_i)^2 = u_i^2 v_j^2 - 2 u_i v_i u_j v_j + u_j^2 v_i^2$ inside the double sum over $i, j \in s$ and split by linearity into three double sums. Both $\sum_{i \in s}\sum_{j \in s} u_i^2 v_j^2$ and $\sum_{i \in s}\sum_{j \in s} u_j^2 v_i^2$ factor into $\bigl(\sum_{i \in s} u_i^2\bigr)\bigl(\sum_{i \in s} v_i^2\bigr)$, while the middle cross-term $-2\sum_{i \in s}\sum_{j \in s} (u_i v_i)(u_j v_j)$ factors into $-2\bigl(\sum_{i \in s} u_i v_i\bigr)^2$. Summing the three pieces and dividing by $2$ yields $\bigl(\sum_{i \in s} u_i^2\bigr)\bigl(\sum_{i \in s} v_i^2\bigr) - \bigl(\sum_{i \in s} u_i v_i\bigr)^2$. The full proof is checked by the Lean kernel.
:::

Look at what [@thm-lagrange-gram-identity] says when rearranged:

$$
\underbrace{\|\vv{u}\|^2 \|\vv{v}\|^2}_{\text{total geometric capacity}} = \underbrace{(\vv{u}\cdot\vv{v})^2}_{\text{squared particle inner projection}} + \underbrace{\frac{1}{2}\sum_{i, j} (u_i v_j - u_j v_i)^2}_{\|\vv{u}\wedge\vv{v}\|^2\text{ (squared wave wedge area)}}!
$$

For unit vectors ($\|\vv{u}\| = \|\vv{v}\| = 1$), this is literally $\cos^2\theta + \sin^2\theta = 1$; and because the sum of squares $\|\vv{u}\wedge\vv{v}\|^2 \ge 0$ on the right is manifestly nonnegative, dropping it immediately yields the Cauchy–Schwarz inequality $(\vv{u}\cdot\vv{v})^2 \le \|\vv{u}\|^2\|\vv{v}\|^2$ — **the nonnegative "slack" in the Cauchy–Schwarz inequality is nothing other than the squared exterior bivector area $\|\vv{u}\wedge\vv{v}\|^2$!**

::: {.figure src="ch06-gram-deficit"}
**The gap in Cauchy–Schwarz is the square of the area.** Left: the grey $\vv{u}$ and the amber $\vv{v}$ span a magenta parallelogram of area $\lvert\vv{u}\wedge\vv{v}\rvert$. Right: a right triangle with legs $\lvert\vv{u}\cdot\vv{v}\rvert$ and $\lvert\vv{u}\wedge\vv{v}\rvert$ and hypotenuse $\lvert\vv{u}\rvert\lvert\vv{v}\rvert$; the cyan square $(\vv{u}\cdot\vv{v})^2$ and the magenta square $\lvert\vv{u}\wedge\vv{v}\rvert^2$ together make exactly the square $\lvert\vv{u}\rvert^2\lvert\vv{v}\rvert^2$ on the hypotenuse ([@thm-lagrange-gram-identity]).
:::

Now lift this exact Lagrange–Gram decomposition into a complex inner-product space $E$ (Lean module `QuantumBounds/RobertsonSchrodinger`). For any two vectors $u, v \in E$, the helper theorem [`gram_wedge_identity`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.gram_wedge_identity) proves that the product of squared norms splits into the squared modulus of the complex inner product plus a nonnegative Gram wedge defect $G := \|u\|^2\|v\|^2 - \|\langle u, v\rangle_{\mathbb{C}}\|^2 \ge 0$:

$$
\|u\|^2\|v\|^2 = \|\langle u, v\rangle_{\mathbb{C}}\|^2 + G, \qquad G \ge 0.
$$

Inside the complex inner product $\langle u, v\rangle_{\mathbb{C}} = \operatorname{Re}\langle u, v\rangle_{\mathbb{C}} + i\operatorname{Im}\langle u, v\rangle_{\mathbb{C}}$, what do the real and imaginary parts represent when $u = A\psi - \langle\psi, A\psi\rangle_{\mathbb{C}}\psi$ and $v = B\psi - \langle\psi, B\psi\rangle_{\mathbb{C}}\psi$ are the centered fluctuation vectors of two symmetric observables $A, B : E \to_l E$ in a unit state $\psi \in E$ ($\|\psi\| = 1$)?

- The **real part** $\operatorname{Re}\langle u, v\rangle_{\mathbb{C}}$ is the symmetrized **quantum covariance** $\operatorname{cov}(A, B)_\psi = \frac{1}{2}\operatorname{Re}\langle\psi, (AB + BA)\psi\rangle_{\mathbb{C}} - \operatorname{Re}\langle\psi, A\psi\rangle_{\mathbb{C}}\operatorname{Re}\langle\psi, B\psi\rangle_{\mathbb{C}}$;
- The **imaginary part** $\operatorname{Im}\langle u, v\rangle_{\mathbb{C}}$ is the oriented bivector area generated by the **commutator** $\frac{1}{2i}\langle\psi, (AB - BA)\psi\rangle_{\mathbb{C}}$!

Combining $\|\langle u, v\rangle_{\mathbb{C}}\|^2 = (\operatorname{Re}\langle u, v\rangle_{\mathbb{C}})^2 + (\operatorname{Im}\langle u, v\rangle_{\mathbb{C}})^2$ with $G \ge 0$ yields the exact **Robertson–Schrödinger uncertainty identity**!

::: {.theorem #thm-robertson-schrodinger title="Robertson–Schrödinger Exact Conservation of Variance, Covariance, Commutator Area, and Gram Defect" lean="D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger"}
Let $E$ be a complex inner-product space, let $A, B : E \to_l E$ be symmetric linear operators ($\forall x, y \in E,\, \langle Ax, y\rangle_{\mathbb{C}} = \langle x, Ay\rangle_{\mathbb{C}}$ and $\langle Bx, y\rangle_{\mathbb{C}} = \langle x, By\rangle_{\mathbb{C}}$), and let $\psi \in E$ be a unit state vector ($\|\psi\| = 1$). Define the centered fluctuation vectors, symmetrized covariance, half-commutator expectation, and Gram wedge defect by

$$
\begin{aligned}
u &:= A\psi - \langle\psi, A\psi\rangle_{\mathbb{C}}\psi, \qquad v := B\psi - \langle\psi, B\psi\rangle_{\mathbb{C}}\psi, \\
\mathrm{cov} &:= \frac{1}{2}\operatorname{Re}\bigl\langle\psi, (AB + BA)\psi\bigr\rangle_{\mathbb{C}} - \operatorname{Re}\langle\psi, A\psi\rangle_{\mathbb{C}}\operatorname{Re}\langle\psi, B\psi\rangle_{\mathbb{C}} \in \mathbb{R}, \\
C_{1/2} &:= \frac{1}{2i}\bigl\langle\psi, (AB - BA)\psi\bigr\rangle_{\mathbb{C}} \in \mathbb{C}, \\
G &:= \|u\|^2\|v\|^2 - \|\langle u, v\rangle_{\mathbb{C}}\|^2 \in \mathbb{R}.
\end{aligned}
$$

Then all three statements hold:

1. **Four-term Pythagorean conservation**: $\|u\|^2\|v\|^2 = \mathrm{cov}^2 + \|C_{1/2}\|^2 + G$;
2. **Nonnegativity of the Gram defect**: $G \ge 0$ ([`gram_wedge_identity`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.gram_wedge_identity));
3. **Exact identification of real and imaginary inner-product components**: $\operatorname{Re}\langle u, v\rangle_{\mathbb{C}} = \mathrm{cov}$ and $(\operatorname{Im}\langle u, v\rangle_{\mathbb{C}} : \mathbb{C}) = C_{1/2}$.
:::

::: proof
By symmetry of $A$ and $B$ and $\|\psi\| = 1$, both expectations $\langle\psi, A\psi\rangle_{\mathbb{C}}$ and $\langle\psi, B\psi\rangle_{\mathbb{C}}$ are real, so $\langle u, v\rangle_{\mathbb{C}} = \langle\psi, AB\psi\rangle_{\mathbb{C}} - \operatorname{Re}\langle\psi, A\psi\rangle_{\mathbb{C}}\operatorname{Re}\langle\psi, B\psi\rangle_{\mathbb{C}}$. Splitting $z = \langle\psi, AB\psi\rangle_{\mathbb{C}}$ and $\overline{z} = \langle\psi, BA\psi\rangle_{\mathbb{C}}$ into real and imaginary parts gives claim 3 ($\operatorname{Re}\langle u, v\rangle_{\mathbb{C}} = \mathrm{cov}$ and $(\operatorname{Im}\langle u, v\rangle_{\mathbb{C}} : \mathbb{C}) = C_{1/2}$), and combining with [`gram_wedge_identity`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.gram_wedge_identity) and Cauchy–Schwarz yields claims 1 and 2. The full proof is checked by the Lean kernel.
:::

[@thm-robertson-schrodinger] strips away every trace of mysticism from Heisenberg–Robertson uncertainty: the variance product $\Delta A^2\,\Delta B^2 = \|u\|^2\|v\|^2$ is the sum of three nonnegative squares $\mathrm{cov}^2 + \|C_{1/2}\|^2 + G$, so whenever the noncommuting bivector area $\|C_{1/2}\|^2 = \frac{1}{4}|\langle[A, B]\rangle|^2$ is nonzero, the fluctuation product can never drop below that area!

[@thm-robertson-schrodinger] assumes a unit vector $\psi$, that is, a pure state. After [Chapter 4](ch04-decoherence.md), the mixed states near the centre of the ball are equally legitimate states. Does the uncertainty relation survive there? It does, and its proof is still one Cauchy–Schwarz inequality: replace the state vector $\psi$ by the matrix $\sqrt{\rho}$ and the inner product of vectors by the Hilbert–Schmidt inner product of matrices. The module `D5/S3/QuantumBounds/Designs/MixedStateRobertson` at the pinned commit freezes this statement.

::: {.theorem #thm-mixed-state-robertson title="The Robertson Uncertainty Relation for Mixed States" lean="D5/S3/QuantumBounds/Designs/MixedStateRobertson.mixed_state_robertson_uncertainty"}
Let $d$ be a finite index set, let $\rho$ be a $d \times d$ complex density state (positive semidefinite of trace $1$), and let $A, B$ be Hermitian $d \times d$ complex matrices. Write $\sqrt{\rho}$ for the positive semidefinite square root of $\rho$ and set

$$
u := \bigl(A - \Tr(\rho A)\cdot 1\bigr)\sqrt{\rho}, \qquad v := \bigl(B - \Tr(\rho B)\cdot 1\bigr)\sqrt{\rho} .
$$

With matrices measured in the Hilbert–Schmidt norm $\norm{X} = \sqrt{\Tr(X^{\dagger}X)}$ (induced by $\langle X, Y\rangle = \Tr(X^{\dagger}Y)$),

$$
\norm{u}\,\norm{v} \;\ge\; \frac{1}{2}\,\bigl\lvert \Tr\bigl(\rho\,(AB - BA)\bigr) \bigr\rvert .
$$
:::

::: proof
By cyclicity of the trace and reality of $a = \Tr(\rho A)$ and $b = \Tr(\rho B)$, subtracting $\langle v, u\rangle$ from $\langle u, v\rangle$ cancels all constant terms to give $2i\operatorname{Im}\langle u, v\rangle = \Tr\bigl(\rho\,(AB - BA)\bigr)$; Cauchy–Schwarz then yields $\lvert\operatorname{Im}\langle u, v\rangle\rvert \le \lvert\langle u, v\rangle\rvert \le \norm{u}\,\norm{v}$. The full proof is checked by the Lean kernel.
:::

The quantity $\norm{u}$ in the theorem is the standard deviation. Again by cyclicity of the trace (a one-line manual derivation),

$$
\norm{u}^2 \;=\; \Tr\bigl(\sqrt{\rho}\,(A - a)^2\sqrt{\rho}\bigr) \;=\; \Tr\bigl(\rho\,(A - a)^2\bigr) \;=\; \Tr(\rho A^2) - \Tr(\rho A)^2 \;=\; \sigma_A^2 ,
$$

so [@thm-mixed-state-robertson] reads $\sigma_A\,\sigma_B \ge \frac{1}{2}\lvert\langle[A, B]\rangle_\rho\rvert$, the same form as for pure states. The difference hides in the slack: once the state is mixed, by how much does the inequality loosen? For one qubit the answer can be computed in full.

::: {.example #ex-mixed-qubit-robertson-slack title="A Mixed Qubit: the Slack of the Inequality Is Exactly Mixedness Plus Squared Covariance"}
Take the qubit state $\rho = \frac{1}{2}(I + r_x\sigma_x + r_y\sigma_y + r_z\sigma_z)$ with Bloch vector $\vv{r} = (r_x, r_y, r_z)$, $\norm{\vv{r}} \le 1$, together with $A = \sigma_x$ and $B = \sigma_y$.

**Three quantities.** From $\sigma_x^2 = I$ and $\Tr(\rho\,\sigma_x) = r_x$: $\sigma_A^2 = 1 - r_x^2$, and likewise $\sigma_B^2 = 1 - r_y^2$. From $\sigma_x\sigma_y - \sigma_y\sigma_x = 2i\sigma_z$: $\frac{1}{2}\lvert\Tr(\rho\,(AB - BA))\rvert = \lvert r_z\rvert$. In this case [@thm-mixed-state-robertson] asserts

$$
\sqrt{(1 - r_x^2)(1 - r_y^2)} \;\ge\; \lvert r_z\rvert .
$$

**The slack identity.** Squaring both sides, subtracting and expanding (a manual derivation):

$$
(1 - r_x^2)(1 - r_y^2) - r_z^2 \;=\; \bigl(1 - \norm{\vv{r}}^2\bigr) \;+\; r_x^2\,r_y^2 .
$$

Both terms on the right are nonnegative, which proves the inequality once more, and each has a meaning:

- $r_x^2 r_y^2$ is the squared covariance. Since $\sigma_x\sigma_y + \sigma_y\sigma_x = 0$, the symmetrized covariance is $\frac{1}{2}\langle AB + BA\rangle - \langle A\rangle\langle B\rangle = -r_x r_y$. This term is already present for pure states; it is the $\mathrm{cov}^2$ of [@thm-robertson-schrodinger].
- $1 - \norm{\vv{r}}^2 = 2\bigl(1 - \Tr(\rho^2)\bigr)$ is the mixedness, and it is exactly the Gram defect $\norm{u}^2\norm{v}^2 - \lvert\langle u, v\rangle\rvert^2$ of the two matrices $u, v$. For a pure state it vanishes: the two fluctuation vectors of a pure qubit both lie in the one-dimensional subspace orthogonal to $\psi$ and are therefore parallel. The further the state is from the sphere, the larger this term.

**Numerical table.** Each row was cross-checked by computing $u$, $v$ and both sides directly with $2 \times 2$ matrices; values are rounded to the digits shown:

| $\vv{r}$ | $\sigma_A\sigma_B$ | $\lvert r_z\rvert$ | $1 - \norm{\vv{r}}^2$ | $r_x^2 r_y^2$ | $(\sigma_A\sigma_B)^2 - r_z^2$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(0, 0, 1)$ | $1$ | $1$ | $0$ | $0$ | $0$ |
| $(0.6, 0, 0.8)$ | $0.8$ | $0.8$ | $0$ | $0$ | $0$ |
| $\frac{1}{\sqrt{3}}(1, 1, 1)$ | $0.6667$ | $0.5774$ | $0$ | $0.1111$ | $0.1111$ |
| $(0, 0, 0.6)$ | $1$ | $0.6$ | $0.64$ | $0$ | $0.64$ |
| $(0.5, 0.5, 0.5)$ | $0.75$ | $0.5$ | $0.25$ | $0.0625$ | $0.3125$ |
| $(0, 0, 0)$ | $1$ | $0$ | $1$ | $0$ | $1$ |

The first three rows are pure states: the slack comes from the covariance alone, and the first two rows attain equality. The last three rows are mixed states: in the fourth row the state has moved inward along the $z$ axis, the commutator expectation has dropped from $1$ to $0.6$, and the product of the two standard deviations is still $1$; the last row is the centre of the ball, where the commutator expectation vanishes and the inequality becomes $1 \ge 0$.
:::

::: {.figure src="ch06-robertson-budget"}
**The slack of the uncertainty relation is made of two pieces: the mixedness and the squared covariance.** Each bar is one row of the table above; its whole length is $(\sigma_A\sigma_B)^2$, and a vertical line marks $1$. The magenta piece is the commutator term $r_z^2$, the floor of the uncertainty relation; the cyan piece is the squared covariance $r_x^2 r_y^2$; the grey piece is the mixedness $1 - \norm{\vv{r}}^2$. The first three rows are pure states and have no grey, and only the third has cyan; in the last three the grey grows down the column, and the last row, the centre of the ball, has no magenta and is grey throughout ([@thm-robertson-schrodinger], [@thm-mixed-state-robertson]; the slack identity is a hand derivation).
:::

Along a fixed Bloch direction toward the centre, the variances do not decrease; the squared slack above consists of mixedness together with squared covariance (with only the mixedness term when $r_x r_y = 0$).

How much commutator volume can four observables span at a fixed state? Fix a finite-dimensional density state $\rho$. For a Hermitian observable $A$ write $A^\circ=A-\operatorname{Tr}(\rho A)I$. The same inner products define two four-by-four matrices:

$$
G_{ij}=\operatorname{Re}\operatorname{Tr}(\rho A_i^\circ A_j^\circ),\qquad
W_{ij}=\operatorname{Im}\operatorname{Tr}(\rho A_i^\circ A_j^\circ).
$$

Here $W_{ij}=\operatorname{Tr}(\rho[A_i,A_j])/(2i)$. Consider quadruples with positive-definite $G$, so their four directions stay linearly independent after removing the zero-variance directions. The ratio $\det W/\det G$ is invariant under real changes of basis among the observables.

The centered matrix $A^\circ\sqrt{\rho}$ has squared Hilbert–Schmidt norm equal to the variance. The kernel of the map $A\mapsto A^\circ\sqrt{\rho}$ gives the zero-variance directions. For a pair $i<j$ with $p_i+p_j>0$ in an eigenbasis of $\rho$, use the two Hermitian matrix-unit combinations $X_{ij}=E_{ij}+E_{ji}$ and $Y_{ij}=-i(E_{ij}-E_{ji})$. The squares satisfy $X_{ij}^2=Y_{ij}^2=E_{ii}+E_{jj}$ and the ordered product is $X_{ij}Y_{ij}=i(E_{ii}-E_{jj})$. Thus the two covariance norms are $\sqrt{p_i+p_j}$, their real covariance vanishes, and $W(X_{ij},Y_{ij})=p_i-p_j$. Normalizing gives an orthonormal pair with commutator entry of magnitude $|p_i-p_j|/(p_i+p_j)$. A pair with $p_i=p_j=0$ vanishes in the quotient.

For $\rho=\operatorname{diag}(1/2,1/3,1/6)$ the pair weights are $1/5,1/2,1/3$. The four normalized observables from pairs $(1,3)$ and $(2,3)$ have $G=I_4$ and two alternating blocks of strengths $1/2$ and $1/3$. Their determinant ratio is $1/36$. These pairs share a basis index and occupy distinct two-dimensional planes.

::: {.theorem #thm-fixed-state-four-observable-range title="Four-Observable Determinant Ratios at a Fixed Density State" lean="D5/S3/QuantumBounds/Designs/FixedStateFourObservable.fixed_state_sharp_range D5/S3/QuantumBounds/Designs/FixedStateFourObservableSpecialCases.quotient_dimension_four_iff"}
Let $r$ be the rank of $\rho$ and $d$ the dimension, and put $D=r(2d-r)-1$. In an eigenbasis of $\rho$, each pair $i<j$ with $p_i+p_j>0$ has weight $|p_i-p_j|/(p_i+p_j)$. Let $c_1\ge c_2$ be the largest two weights, counting each pair once and filling missing entries with zero. Among all quadruples with $G\succ0$, the exact set of ratios $\det W/\det G$ is

$$
\begin{cases}
\varnothing,&D<4,\\
\{1\},&D=4,\\
[0,(c_1c_2)^2],&D>4.
\end{cases}
$$

The equality $D=4$ holds exactly for a pure state in a three-dimensional space.
:::

::: {.proof #pf-fixed-state-four-observable-range}
After centering, the covariance quotient has $r-1$ real diagonal directions. Each pair with $p_i+p_j>0$ gives a real two-dimensional plane. Excluding pairs of zero eigenvalues gives dimension $D$. In covariance-orthonormal coordinates, the alternating form is represented by a skew operator $T$ that vanishes on the diagonal directions and acts on each plane by a quarter-turn scaled by the pair weight. A real basis change makes $G$ the identity and cancels the common factor from the two determinants. The ratio becomes the determinant of the compression of $T$ to the four-dimensional span.

The compression has two rotation blocks. The first has strength at most $c_1$. The four-dimensional span contains a unit vector perpendicular to a largest-weight plane. The norm of its image under the compression is at least the second block strength and at most $c_2$. Two planes of largest weight attain the upper bound. A quotient of dimension below four admits no such span. At dimension four, the span is the whole quotient, and both plane weights are one. If $D>4$ and the bound is positive, choose a unit vector perpendicular to both planes and use it to rotate one basis vector of the second plane. The strength of the second compressed block can then vary continuously down to zero. If the upper bound is zero, every admissible ratio is zero, and the dimension guarantees that admissible quadruples exist. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-fixed-state-four-observable-equality title="Equality at the Positive Upper Bound" lean="D5/S3/QuantumBounds/Designs/FixedStateFourObservableEquality.fixed_state_maximum_iff"}
Suppose $c_2>0$. Let $L$ be the four-dimensional span of the images of the observables in the covariance quotient. The ratio equals $(c_1c_2)^2$ if and only if $T$ preserves $L$, $L$ contains each pair plane of weight strictly above $c_2$, and $L$ lies in the sum of all pair planes of weight at least $c_2$.
:::

::: {.proof #pf-fixed-state-four-observable-equality}
At the positive upper bound, the two compressed blocks reach strengths $c_1$ and $c_2$. If $c_1>c_2$, the first block reaches the ambient norm bound, so its plane is the unique highest-weight plane. The second block then lies in its orthogonal complement, where the ambient norm bound is $c_2$. If $c_1=c_2$, this single ambient bound works for both blocks. In each case projection onto $L$ preserves the norms of their images under $T$. This gives invariance and the spectral conditions. Conversely, those conditions give two blocks with the stated weights. The full proof is checked by the Lean kernel.
:::

## 6.3 Pure Geometric Dissection of Double-Slit Interference and Wheeler's Delayed Choice: Discarding or Preserving the Area? {#sec-double-slit-delayed-choice}

Two record vectors already give an overlap and an area. These two quantities describe the geometry of the **double-slit experiment** and John Archibald Wheeler's **delayed-choice thought experiment**.

When a quantum passes through a left path $\lvert L\rangle$ and a right path $\lvert R\rangle$ while an environmental register (or which-way detector) couples to the two paths, the left branch prepares a unit environmental record vector $r_L \in E$ ($\|r_L\| = 1$) and the right branch prepares a unit environmental record vector $r_R \in E$ ($\|r_R\| = 1$).

::: {.figure src="ch06-three-markers"}
**The two marker arrows decide whether the screen shows fringes.** The model uses equal-weight pure paths, ideal balanced recombination, and a scanned reference phase. On the left of each row are the marker arrows, grey $r_L$ and amber $r_R$; on the right, the distribution of hits on the screen. No marker ($\alpha = 0$): the arrows coincide and the screen shows cyan fringes at full contrast. Path marker ($\alpha = 90^\circ$): the arrows are perpendicular, the magenta vertical is the distinguishability $D = 1$, and the screen shows a single bump without fringes. Erased marker: the arrows are still perpendicular, but the marker is read along the violet diagonals; sorting by that reading gives two rows, cyan fringes and dashed anti-fringes half a fringe apart, which add up to the same bump. The envelope is schematic.
:::

Examine the complex overlap $c := \langle r_L, r_R\rangle_{\mathbb{C}}$ between the two environmental record arrows:

- For **equal-weight pure paths with ideal balanced recombination and a scanned reference phase**, set $\alpha := \arccos |c| \in [0, \pi/2]$. The record-overlap visibility is $V := \|c\| = |\langle r_L, r_R\rangle_{\mathbb{C}}| = \cos\alpha \in [0, 1]$;
- **Record distinguishability** $D := \sqrt{1 - V^2} = \sin\alpha \in [0, 1]$ is the **exterior-product sine area** measuring how orthogonally separated the two records are! Note that here we compare the two **record** vectors: the area $D$ measures which-way information (particle) and the line $V$ measures the fringes (wave), the reverse of the pairing for the system qubit in Section 6.1.

::: {.viz src="double-slit-marker" preset="partial" height="500"}
**The marker turned by $60^\circ$.** In the circle on the right the amber arrow $r_R$ makes an angle $\alpha = 60^\circ$ with the horizontal $r_L$: the cyan shadow is the visibility $V = \cos\alpha = 0.5$, the magenta height the distinguishability $D = \sin\alpha \approx 0.87$, and the point is on the circle. On the screen to the left the hits still pile up into fringes, but the dark fringes are no longer black and the cyan band is half as thick.
:::

In the Lean module `Quantum/PureState/RecordCoherenceComplementarity`, the following theorem proves the exact Pythagorean conservation law $D^2 + V^2 = 1$ together with one-way implications at the extreme particle and wave endpoints. Note that $D$ is **defined** here as $\sqrt{1 - V^2}$, so the law follows directly from that definition plus Cauchy–Schwarz (which ensures $V \le 1$); the operational meaning of $D$ as the trace distance between the two records is a literature result (item 3 of [@rem-englert-greenberger-literature]).

::: {.theorem #thm-record-coherence-complementarity title="Pythagorean Complementarity Between Pure-State Record Distinguishability and Coherence Visibility" lean="D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity"}
Let $E$ be a complex inner-product space, and let $r_L, r_R \in E$ be unit environmental record states ($\|r_L\| = 1$ and $\|r_R\| = 1$). Define the record overlap, coherence visibility, and record distinguishability by

$$
c := \langle r_L, r_R\rangle_{\mathbb{C}} \in \mathbb{C}, \qquad V := \|c\| \in \mathbb{R}, \qquad D := \sqrt{1 - V^2} \in \mathbb{R}.
$$

Then all five complementarity statements hold:

1. **Exact Pythagorean circle**: $D^2 + V^2 = 1$;
2. **Orthogonal records yield the pure-particle limit**: if $c = 0$, then $D = 1$ and $V = 0$;
3. **Collinear records yield the pure-wave limit**: if $V = 1$, then $D = 0$ and $V = 1$;
4. **Full path distinguishability annihilates interference**: if $D = 1$, then $V = 0$ and $\forall a \in \mathbb{C},\, c \cdot a = 0$;
5. **Full fringe visibility precludes path distinguishability**: if $V = 1$, then $D = 0$.
:::

::: proof
Cauchy–Schwarz and unit normalization give $0 \le V \le 1$, so $D^2 + V^2 = 1$ (claim 1); the four endpoint implications follow immediately from this identity and $V = \|c\|$. The full proof is checked by the Lean kernel.
:::

Property 3 is the other end: when the two markers coincide, $V = 1$ and $D = 0$, and the screen shows fringes of full contrast.

::: {.film src="line-and-area"}
**The line and the area (2 min 21 s).** Two unit arrows have exactly two things between them: the cyan shadow is the line $\cos\theta$ and the magenta parallelogram is the area $\sin\theta$; turn one arrow and the line shortens as the area grows. For the arrows $(1, 2, 2)$ and $(1, 1, 0)$ the squared lengths multiply to $18$ and the squared dot product is $9$, and the missing $9$ is the sum $1 + 4 + 4$ of the squared areas of the parallelogram's shadows on the three coordinate planes ([@thm-lagrange-gram-identity]); for unit arrows this is $\cos^2\theta + \sin^2\theta = 1$. Each path of a double slit leaves a marker arrow: identical markers leave full fringes, perpendicular markers leave none, and at an angle of $\arccos 0.8$ the contrast is $V = 0.8$ and the distinguishability $D = 0.6$, with $0.36 + 0.64 = 1$ ([@thm-record-coherence-complementarity]); for the two markers, their shared line is the fringes and the area they span is the path information. The screen pattern is a schematic of the equal-weight model with a scanned reference phase; that $D$ is the trace distance of the two markers, and that noisy markers fall inside the circle, are literature results; every number in the film is computed on screen.
:::

Back on the single qubit of Section 6.1, this wave end is the one where the area is full and the line has shrunk to a point:

::: {.viz src="qubit-geometry" preset="area" height="500"}
**The all-area end.** With $\vv{B}$ perpendicular to $\vv{A}$ the cyan line shrinks to a point and the magenta area is as large as it gets: line $\cos\theta = 0$, area $\sin\theta = 1$. Use ◀ under the figure to reach the opposite, all-line end, and compare the two limits of [@thm-record-coherence-complementarity].
:::

Return now to the end of property 2: on the $2\times 2$ qubit density matrix $\rho \in M_2(\mathbb{C})$, when orthogonal records ($c = 0$) trigger standard-basis diagonal pinching $\Pi(\rho)_{ij} = \delta_{ij}\rho_{ij}$ ([`pinching`](lean:D5/S3/QuantumChannels/Pinching.pinching)), the diagonal particle part $\Pi(\rho)$ and off-diagonal wave residual $\rho - \Pi(\rho)$ are strictly orthogonal under the Hilbert–Schmidt inner product ([`hilbertSchmidtInner`](lean:D5/S3/QuantumChannels/Pinching.hilbertSchmidtInner), [`pinching_hilbert_schmidt_orthogonal`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_orthogonal)). Thus [@thm-pinching-pythagorean] from [Section 4.2.1](ch04-s02-s01-phase-and-environment.md) supplies the exact operator-space counterpart of this chapter's geometric-product split, decomposing the squared norm into diagonal populations plus the discarded off-diagonal coherence mass $|\rho_{01}|^2 + |\rho_{10}|^2$.

With [@thm-record-coherence-complementarity] and [@thm-pinching-pythagorean] in hand, Wheeler's delayed-choice experiment loses all retrocausal mystery:

::: {.example #ex-wheeler-delayed-choice-tradeoff title="Quantitative Ledger of a Two-Path Interferometer and Wheeler's Delayed Choice at α = 0, π/3, π/2"}
Consider a two-path interferometer preparing the joint state $\frac{1}{\sqrt{2}}(\lvert 0\rangle\otimes\lvert r_L\rangle + \lvert 1\rangle\otimes\lvert r_R\rangle)$. For the real matrix example below, take the unit environmental record states to have real nonnegative overlap $c = \langle r_L, r_R\rangle = \cos\alpha$ with $\alpha \in [0, \pi/2]$; this is the equal-weight, ideal balanced-recombination model with a scanned reference phase. Tracing out the environment leaves the reduced qubit density matrix

$$
\rho(\alpha) = \frac{1}{2}\begin{pmatrix} 1 & \cos\alpha \\ \cos\alpha & 1 \end{pmatrix}.
$$

Evaluating [@thm-record-coherence-complementarity] and [@thm-pinching-pythagorean] ([Section 4.2.1](ch04-s02-s01-phase-and-environment.md)) across three representative angles $\alpha = 0, \pi/3, \pi/2$ gives the exact trade-off between path distinguishability $D$, fringe visibility $V$, and off-diagonal coherence mass $|\rho_{01}|^2 + |\rho_{10}|^2 = \frac{1}{2}\cos^2\alpha$:

| Record Angle $\alpha$ | Overlap $c = \cos\alpha$ | Visibility $V$ | Distinguishability $D = \sin\alpha$ | Check $D^2 + V^2$ | Off-Diagonal Mass $|\rho_{01}|^2 + |\rho_{10}|^2$ | Physical Regime (Delayed Choice) |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **$\alpha = 0$** (Unmarked / beam combiner) | $1$ | $1$ | $0$ | $0 + 1 = 1$ | $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$ | Collinear records preserve $100\%$ of the 2D wave area; this is the unmarked unconditional fringe pattern |
| **$\alpha = \frac{\pi}{3} = 60^\circ$** (Partial tagging) | $\frac{1}{2}$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2} \approx 0.866$ | $\frac{3}{4} + \frac{1}{4} = 1$ | $\frac{1}{16} + \frac{1}{16} = \frac{1}{8}$ | Partial wave–particle regime: $50\%$ fringes with $86.6\%$ path info |
| **$\alpha = \frac{\pi}{2} = 90^\circ$** (Orthogonal tagging) | $0$ | $0$ | $1$ | $1 + 0 = 1$ | $0$ (both system and environment marginals have zero off-diagonal mass) | Orthogonal records pinch the system marginal to $\frac{1}{2}I_2$; the relevant coherence remains in joint system–environment correlations, so unconditional fringes vanish |

Nothing in Wheeler's delayed choice reaches backward in time: prior to the final measurement, the joint state $\frac{1}{\sqrt{2}}(\lvert 0\rangle\lvert r_L\rangle + \lvert 1\rangle\lvert r_R\rangle)$ is a single unified geometric-product field containing both diagonal populations and off-diagonal coherence blocks; on the same unmeasured preparation, choosing whether to read out orthogonal which-way records or recombine the beams at the exit port simply chooses **whether to project that field onto its diagonal particle line or preserve its transverse bivector area**. These are alternative conditional groupings: after an actual which-way projection, a later complementary erasing-basis measurement cannot recreate the conditional fringes because the joint correlation has already been projected away.
:::

::: {.viz src="double-slit-marker" preset="erase" height="500"}
**Compare two readouts of the same unmeasured preparation.** $\alpha = 90^\circ$; the readout is chosen only after all hits are in. In playback the same stored hits are first shown under the path grouping, split into a “left” and a “right” row, both magenta humps without fringes; after a pause they are gathered back to show the alternative erasing-basis grouping. The picture stops there: both rows are cyan, the “read as +” row shows fringes and the “read as −” row anti-fringes shifted by half a period, while the top row, all the hits, is the same hump throughout. This is a comparison of alternative conditional groupings, not a path measurement followed by a re-read; once the path has actually been projected, a later complementary readout cannot restore those fringes. The later choice moves no hit on the screen; it only decides how they are sorted.
:::

**How often does one eraser result occur?** The two rows in the eraser picture each have full contrast. To count how many shots enter one row, let the path probabilities be $p$ and $q=1-p$. Write $g=|\langle r_L,r_R\rangle|$ for the overlap of the two unit marker states. The probability of one selected marker result is $s$. Write $v$ for the fringe visibility within that result.

When $g<1$, choose the phase of the right path so the overlap is $g$. In the orthonormal basis formed by the left marker and the orthogonal part of the right marker, the two marker vectors have coordinates $(1,0)$ and $(g,\sqrt{1-g^2})$. A unit rank-one readout in this span has conjugated coordinates $(a,b)$. Its unnormalized conditional path amplitudes are

$$
(A_L,A_R)=\bigl(\sqrt p\,a,\sqrt q\,(ga+\sqrt{1-g^2}\,b)\bigr).
$$

The result occurs with probability $s=|A_L|^2+|A_R|^2$. When $s>0$, normalize to $(u_L,u_R)=(A_L,A_R)/\sqrt s$. At a balanced output port, scanning the phase produces sinusoidal contrast $v=2|u_Lu_R|$. Thus specifying $v$ fixes the left population $t=|u_L|^2$ up to two choices.

::: {.theorem #thm-quantum-eraser-success-visibility title="Exact probability ranges at a fixed conditional visibility" lean="D5/S3/Quantum/PureState/SingleOutcomeQuantumErasure.probability_visibility"}
Assume $0<p<1$ and $0\le g<1$. For $0\le v\le1$, set

$$
d=\sqrt{1-v^2},\qquad t_\pm=\frac{1\pm d}{2},\qquad
\Delta=pq(1-g^2),\qquad B=\sqrt{pq}\,gv.
$$

For each $t=t_+$ or $t=t_-$, write $h_t=qt+p(1-t)$. The exact set of selection probabilities for unit readouts in the two-marker span is the union of

$$
\left[\frac{\Delta}{h_t+B},\frac{\Delta}{h_t-B}\right]
\qquad(t=t_+,t_-).
$$

Both denominators are positive. The two intervals meet exactly when $|p-q|d\le2B$. Their upper endpoints differ exactly when the priors are unequal and $v<1$. The largest feasible probability is

$$
s_{\max}=\frac{2\Delta}{1-|p-q|d-2B}.
$$

Equality requires $(p-q)(2t-1)=|p-q|d$. When $B>0$, it also requires the two normalized path amplitudes to have the same phase in the chosen coordinates. When $B=0$, the phase adds no equality condition.
:::

::: proof
The visibility equation yields $4t(1-t)=v^2$, giving the two populations. Solving the triangular marker equations for $(a,b)$ and imposing $|a|^2+|b|^2=1$ gives $s=\Delta/(h_t-B\cos\phi)$, where $\phi$ is the relative phase in the real-overlap coordinates. The denominator is positive because it is a positive multiple of the squared norm of the inverse image of a unit target. Each cosine value in $[-1,1]$ comes from a relative phase, and normalizing that inverse image constructs the corresponding unit readout. The denominator intervals have centers separated by $|p-q|d$ and half-width $B$. Their separation determines whether the probability intervals meet. The smallest denominator uses the smaller center and constructive alignment when the phase term is present. The full proof is checked by the Lean kernel.
:::

With the orthogonal, equally likely markers in the eraser picture, $g=0$ and $p=q=1/2$. For full visibility both intervals collapse to $s=1/2$. Readout along the sum and difference of the markers gives the two full-contrast rows. Their relative phases differ by $\pi$, so adding the two equally weighted rows cancels the oscillation. With orthogonal markers and $p=3/4$, choosing zero visibility leaves just the two rates $1/4$ and $3/4$. Each corresponds to reading one of the two records.

::: {.remark #rem-englert-greenberger-literature title="Wootters–Zurek, Greenberger–Yasin, and Englert Wave–Particle Duality Inequalities (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** In this chapter, [@thm-record-coherence-complementarity] proves the exact pure-record equality $D^2 + V^2 = 1$ where $V = |\langle r_L, r_R\rangle|$ and $D = \sqrt{1 - V^2}$ is defined from the unit record overlap. In the interferometry literature, the historical development and mixed-state generalizations proceed through three landmarks:

1. **Wootters–Zurek double-slit information analysis (W. K. Wootters & W. H. Zurek, 1979)**: *Complementarity in the double-slit experiment: Quantum nonseparability and a quantitative statement of Bohr's principle* (Phys. Rev. D **19**, 473–484, 1979) first demonstrated quantitatively that substantial interference visibility survives alongside partial which-way information (as seen at $\alpha = \pi/3$ in [@ex-wheeler-delayed-choice-tradeoff], where $D \approx 86.6\%$ coexists with $V = 50\%$).
2. **Greenberger–Yasin predictability duality (D. M. Greenberger & A. Yasin, 1988) and Jaeger–Shimony–Vaidman (1995)**: For unbalanced prior path populations $p_0 \neq p_1$, the a priori predictability $P := |p_0 - p_1|$ and visibility $V = 2|\rho_{01}|$ obey $P^2 + V^2 \le 1$ (with equality for pure states, matching the Bloch-sphere identity $r_z^2 + (r_x^2 + r_y^2) = \|\vv{r}\|^2 \le 1$ derived from [@thm-complementary-pythagoras] in [Chapter 3](ch03-projectors-and-duality.md)).
3. **Englert's general mixed-environment inequality (B.-G. Englert, 1996)**: In *Fringe visibility and which-way information: An inequality* (Phys. Rev. Lett. **77**, 2154–2157, 1996), Englert defined unbiased path distinguishability independently for arbitrary mixed environmental states $\rho_L, \rho_R$ via the trace distance $D_{\mathrm{tr}} := \frac{1}{2}\Tr|\rho_L - \rho_R|$, proving that for any mixed initial environment state (derived in Englert's original 1996 paper via polar decomposition and the Cauchy–Schwarz inequality, and equivalently obtained in modern quantum information proofs via the Fuchs–van de Graaf trace-distance–fidelity bound)
   $$
   D_{\mathrm{tr}}^2 + V^2 \le 1,
   $$
   where when the interferometer paths have equal prior weights ($p_0 = p_1 = \frac{1}{2}$) and both the system state and the initial environment state are pure (as in the equal-prior pure-record model of [@thm-record-coherence-complementarity], where $\frac{1}{2}\Tr|\lvert r_L\rangle\langle r_L\rvert - \lvert r_R\rangle\langle r_R\rvert| = \sqrt{1 - |\langle r_L, r_R\rangle|^2} = D$), the inequality saturates to the exact unit circle $D_{\mathrm{tr}}^2 + V^2 = 1$; whereas for mixed states $D_{\mathrm{tr}}^2 + V^2 \le 1$ in general (noting that equality can also trivially occur for mixed environments when the conditional marking unitaries are identical so $D_{\mathrm{tr}} = 0, V = 1$).

Englert's trace-distance inequality for general mixed environmental states is cited from the physics literature and is not claimed in the book's Lean verification ledger.
:::

::: {.viz src="double-slit-marker" preset="mixed" height="500"}
**A mixed marker falls inside the circle.** When the marker itself is noisy (pure-state weight $\lambda = 0.5$, purity $\Tr\rho^2 = (1 + \lambda^2)/2 = 0.625$), the visibility is still $V = 0.5$, but only $0.43$ of trace-distance distinguishability can be read: the point drops inside the circle along the dashed magenta arc, $D^2 + V^2 \approx 0.44 < 1$. This is one instance of Englert's inequality above (a literature result, not formalized in this book).
:::

## 6.4 Interactive Laboratory: Hands-On Exploration of the Pairwise Geometric Product, Particle Inner Line, and Wave Wedge Area {#sec-interactive-qubit-geometry}


Nothing replaces trying it. Below is the full interactive laboratory **`ORTHO//QUBIT`**. The Bloch sphere in the middle is the subject: drag the amber state vector $\vv{B}$ and read its two projections against the cyan ruler $\vv{A}$.

- **Line and area**: the thick cyan line is the shadow $\vv{A}\cdot\vv{B} = \cos\theta$ and the magenta face is $\lvert\vv{A}\wedge\vv{B}\rvert = \sin\theta$; the readouts on the right always show that their squares sum to $1$ ([@thm-lagrange-gram-identity] with $u = \vv{A}$ and $v = \vv{B}$).
- **What a detector sees**: the lower left plot reads the line as the probabilities $\cos^2(\theta/2)$ and $\sin^2(\theta/2)$ of the two clicks, and the area as the contrast of two-path interference fringes. This reading is a schematic model, not a simulation of an apparatus.
- **Gates are rotors**: press `X, Y, Z, H, S, T` or choose your own angle, and the state vector turns on the sphere; the lower right plot draws the line $\vv{A}\cdot\vv{B}$ together with the scalar part $w$ of the rotor. When the vector is back after one turn, $w = -1$, and only after two turns is it $+1$ again; $HZH$ and $X$ are the same turn of the sphere, yet their rotors differ by a sign.

Each of the seven experiment cards on the left makes one point; the figures in the text of this chapter and of [Chapter 5](ch05-complex-phase-and-rotors.md) are some of those cards.

::: {.viz src="qubit-geometry" height="620"}
Interactive laboratory `ORTHO//QUBIT`: the line $\vv{A}\cdot\vv{B}$ and the area $\vv{A}\wedge\vv{B}$ on the Bloch sphere, the detector's clicks and fringes, and the double cover: one turn for the vector, two for the rotor. The numbers on the page are a numerical illustration; the cited theorems are checked by the Lean kernel.
:::

The double-slit marker of 6.3 has a full laboratory too, `SLIT//MARKER`: drag the marker angle $\alpha$ on the complementarity circle and the fringe contrast $V = \cos\alpha$ on the screen trades off against the magenta height $D = \sin\alpha$ on the circle, and the way the marker is read can be changed after all the hits are in.

::: {.viz src="double-slit-marker" height="560"}
Interactive laboratory `SLIT//MARKER`: hits arriving one by one on the screen with their fringes, and the two marker arrows $r_L$ and $r_R$ on the complementarity circle; drag the angle, change how the marker is read, or lower its pure-state weight $\lambda$. The numbers on the page are a numerical illustration; for a pure record marker ($\lambda = 1$), $D^2 + V^2 = 1$ with $D := \sqrt{1 - V^2}$ is [@thm-record-coherence-complementarity], checked by the Lean kernel (the page takes $D$ to be the trace distance, which coincides with it for pure states by a literature result), while a mixed marker, inside the circle for $\alpha > 0$ and on it at $\alpha = 0$, is a case of Englert's inequality (a literature result, not formalized in this book).
:::

If the particle is the line, the wave is the area, and both belong to a single geometric-product field, what happens when this oriented area sweeps continuously across the sphere? Why did the author's intuition declare, *"the line is classical time, and the area is quantum time"*? Let us turn to [Chapter 7](ch07-geometric-time-and-speed-limits.md).
