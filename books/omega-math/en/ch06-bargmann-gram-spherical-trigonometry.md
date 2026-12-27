# Chapter 6 Rational Spherical Trigonometry: The Bargmann–Gram Closure Law

> *"A single projective edge carries irrational square roots in its direction cosine, yet traverse a closed three-point loop and every vertex norm appears twice, canceling every root and every sign; all of spherical trigonometry then collapses—without a single $\sin$, $\cos$, $\arccos$, or $\pi$—into one purely rational polynomial closure law."*

With origin-free heaps and Lie triple curvature in [Chapter 4](ch04-heaps-and-lie-triple-curvature.md) and rational Cayley rotations and Chebyshev harmonics in [Chapter 5](ch05-rational-cayley-rotations.md), Volume II now confronts the most entrenched transcendental fortress of classical geometry: **spherical trigonometry**. Standard expositions fill spherical triangles with $\cos c = \cos a\cos b + \sin a\sin b\cos C$, inverse cosines $\arccos$, and Girard's angular excess $\Omega = A + B + C - \pi$. Even for the simplest integer rays `[1:0:0:0]`, `[1:1:0:0]`, and `[1:0:1:0]`, the direction cosines of both edges leaving the first vertex immediately drop out of $\mathbb{Q}$ into $\frac{1}{\sqrt{2}}$.

This chapter proves that those irrationals and transcendentals are artifacts of tearing a closed three-point loop apart. Introducing the **scale- and sign-invariant rational Bargmann three-point loop invariant** $B(\mathbf{a}, \mathbf{b}, \mathbf{c}) \in \mathbb{Q}$ together with the normalized $3 \times 3$ **Bargmann–Gram closure determinant** $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \ge 0$ converts all of spherical trigonometry into pure polynomial algebra over $\mathbb{Q}$: in the cited D5 proofs on the strict backend (`strict_omega.axioms: []`), it is proved universally nonnegative for all nonzero integer quaternions, vanishes identically on every heap geodesic-doubling triad while locking the integer-coefficient arc-doubling law, yields universal zero-axiom proofs of the rational spherical sine and Pythagorean laws, and certifies nondegeneracy through the exact value $\det\mathbf{G}_3 \equiv \frac{1}{4} > 0$ on the benchmark orthogonal half-step triad $(o, p_{\mathrm{Half}}, q_{\mathrm{Half}})$—without a single $\sin$, $\cos$, $\arccos$, or $\pi$.

## 6.1 Beyond Sine and Cosine: The Rational Bargmann Loop Invariant

Work in any rational inner-product space $\mathbb{Q}^d$ with $d \ge 2$ (our primary arena is the four-dimensional projective ternion space $\mathbb{QP}^3$ of `ProjTernion`, while $d = 3$ recovers classical spherical geometry on $\mathbb{QP}^2$). For nonzero rays $\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{Q}^d \setminus \{\mathbf{0}\}$, recall the pairwise rational fidelity and spread:

$$
\kappa(\mathbf{a}, \mathbf{b}) := \frac{\langle\mathbf{a}, \mathbf{b}\rangle^2}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2} \in \mathbb{Q} \cap [0, 1], \qquad s(\mathbf{a}, \mathbf{b}) := 1 - \kappa(\mathbf{a}, \mathbf{b}) \in \mathbb{Q} \cap [0, 1].
$$

Trying to extract an individual signed cosine $\frac{\langle\mathbf{a}, \mathbf{b}\rangle}{\lVert\mathbf{a}\rVert\lVert\mathbf{b}\rVert}$ fails twice: whenever the inner product is nonzero and $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$ is not a rational square it leaves $\mathbb{Q}$, and flipping $\mathbf{a} \mapsto -\mathbf{a}$ reverses its sign. Multiplying the three inner products around the closed loop $\mathbf{a} \to \mathbf{b} \to \mathbf{c} \to \mathbf{a}$ cures both defects at once: **every vertex enters once and exits once, so its norm and sign appear twice, annihilating every square root and every sign ambiguity.**

::: {.definition #def-ch06-bargmann-and-gram3 title="Rational Bargmann Three-Point Loop Invariant and Bargmann–Gram Determinant"}
For any nonzero rational vectors $\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{Q}^d \setminus \{\mathbf{0}\}$:

1. Define the **Bargmann three-point loop invariant**:

   $$
   B(\mathbf{a}, \mathbf{b}, \mathbf{c}) := \frac{\langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{b}, \mathbf{c}\rangle\langle\mathbf{c}, \mathbf{a}\rangle}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2\,\lVert\mathbf{c}\rVert^2} \in \mathbb{Q}.
   $$

2. Writing the unnormalized Gram matrix as $G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := \bigl[\langle\mathbf{u}_i, \mathbf{u}_j\rangle\bigr]_{i,j=1}^3$ with $(\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3) = (\mathbf{a}, \mathbf{b}, \mathbf{c})$, define the normalized **Bargmann–Gram closure determinant**:

   $$
   \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) := \frac{\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c})}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2\,\lVert\mathbf{c}\rVert^2} \in \mathbb{Q}.
   $$
:::

These definitions satisfy four purely rational structural laws. Lean verifies them for rational vectors of any dimension, and each law names its declaration. The axioms are `[]` in the strict backend. The official backend records `[]` for `symmetric_determinant` and `propext` for the others:

1. **Scale and sign invariance**: rescaling $(\mathbf{a}, \mathbf{b}, \mathbf{c}) \mapsto (\lambda\mathbf{a}, \mu\mathbf{b}, \nu\mathbf{c})$ for any $\lambda, \mu, \nu \in \mathbb{Q}^\times$ multiplies both numerator and denominator of $B$ by $\lambda^2\mu^2\nu^2 > 0$. Even sign flips cancel identically, so both $B$ and $\det\mathbf{G}_3$ descend cleanly to projective triples on $(\mathbb{QP}^{d-1})^3$ ([`loop_scale`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.loop_scale), [`gram_scale`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.gram_scale)). On the integer quaternion carrier `Quad4`, with three arbitrary nonzero integer factors of either sign, [`bargmann_triple_scale`](lean:D5/S3/LinearAlgebra/Matrix/BargmannGramDeterminant.bargmann_triple_scale) and [`gram_triple_scale`](lean:D5/S3/LinearAlgebra/Matrix/BargmannGramDeterminant.gram_triple_scale) prove the same invariance of $B$ and $\det\mathbf{G}_3$, respectively, at the level of integer fractions.
2. **Exact rational signed square root of the fidelity product** ([`loop_square`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.loop_square)): squaring gives

   $$
   B(\mathbf{a}, \mathbf{b}, \mathbf{c})^2 = \kappa(\mathbf{a}, \mathbf{b})\,\kappa(\mathbf{b}, \mathbf{c})\,\kappa(\mathbf{c}, \mathbf{a}).
   $$

   Even when $\sqrt{\kappa_{ab}}$, $\sqrt{\kappa_{bc}}$, and $\sqrt{\kappa_{ca}}$ are individually irrational, their loop product returns cleanly to $\mathbb{Q}$ while retaining the loop sign that the three edge fidelities alone forget.
3. **Rank-one projector Bargmann trace**: using the rank-one orthogonal projectors $P(\mathbf{v}) = \frac{\mathbf{v}\mathbf{v}^\top}{\lVert\mathbf{v}\rVert^2} \in \operatorname{Sym}_d(\mathbb{Q})$ from [Chapter 4](ch04-heaps-and-lie-triple-curvature.md), we have $\operatorname{Tr}\bigl(P(\mathbf{a})P(\mathbf{b})P(\mathbf{c})\bigr) = B(\mathbf{a}, \mathbf{b}, \mathbf{c})$ ([`projection_loop_trace`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.projection_loop_trace)).
4. **Exact closure expansion**: expanding the $3 \times 3$ determinant $\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c})$ and dividing by the strictly positive rational denominator $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2 > 0$ yields—with zero vector normalization—the **Bargmann–Gram closure equation** ([`gram_closed_form`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.gram_closed_form)):

$$
\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) = 1 + 2B(\mathbf{a}, \mathbf{b}, \mathbf{c}) - \bigl(\kappa(\mathbf{a}, \mathbf{b}) + \kappa(\mathbf{b}, \mathbf{c}) + \kappa(\mathbf{c}, \mathbf{a})\bigr).
$$

The frozen theorems later in this chapter work on `Quad4`, where `detGram3` is defined by the expression on the right. Is it really a Gram determinant? Putting it over a common denominator shows that it is. Write $p = \langle\mathbf{a}, \mathbf{b}\rangle$, $q = \langle\mathbf{b}, \mathbf{c}\rangle$, $r = \langle\mathbf{c}, \mathbf{a}\rangle$. For any three nonzero integer quaternions, [`gram_triple_value`](lean:D5/S3/LinearAlgebra/Matrix/BargmannGramDeterminant.gram_triple_value) proves (zero axioms on the strict backend; the official backend records `propext`)

$$
1 + 2B - (\kappa_{ab} + \kappa_{bc} + \kappa_{ca}) \;\equiv\; \frac{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2 + 2pqr - p^2\lVert\mathbf{c}\rVert^2 - q^2\lVert\mathbf{a}\rVert^2 - r^2\lVert\mathbf{b}\rVert^2}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2}.
$$

The numerator is precisely the Sarrus expansion of $\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c})$: a symmetric $3 \times 3$ determinant with diagonal entries $x, y, z$ and off-diagonal entries $p, q, r$ equals $xyz + 2pqr - p^2z - q^2x - r^2y$ over every commutative ring ([`symmetric_determinant`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.symmetric_determinant)). Try it by hand on the three vertices from the opening of the chapter, $[1:0:0:0]$, $[1:1:0:0]$, $[1:0:1:0]$: the squared norms are $1, 2, 2$ and $p = q = r = 1$, so the numerator is $4 + 2 - 2 - 1 - 2 = 1$, the denominator is $4$, and the value is $\frac{1}{4}$.

## 6.2 Universal Nonnegativity via Lagrange–Gram and Cauchy–Binet

Why does $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \ge 0$ hold for every nonzero triple? Neither spectral theory nor real square roots are needed: a single application of the frozen **Lagrange–Gram sum-of-squares identity** settles universal nonnegativity directly. The box below first states its classical version in real coordinates: although the coordinates are real, the identity itself uses only addition, subtraction, multiplication and division by $2$, with no roots. The two declarations cited there are built on Mathlib; their frozen records contain no axiom measurement, so the three standard axioms serve as the permitted upper bound. A zero-axiom version over every commutative ring, with rational coordinates as a special case, follows right after the box.

::: {.theorem #thm-ch06-lagrange-gram-identity title="Lagrange–Gram Sum-of-Squares Identity" lean="D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity D5/S3/DivergenceSupport/ShadowOfIdentity.cauchy_schwarz_of_lagrange_gram"}
Let $\iota$ be a finite index set and let $u, v : \iota \to \mathbb{R}$. Then the polynomial sum-of-squares identity holds:

$$
\left(\sum_{i \in \iota} u_i^2\right)\left(\sum_{j \in \iota} v_j^2\right) - \left(\sum_{i \in \iota} u_i v_i\right)^2 = \frac{1}{2}\sum_{i, j \in \iota} (u_i v_j - u_j v_i)^2.
$$

In particular, the right-hand side is nonnegative, yielding the Cauchy–Schwarz inequality $\langle u, v\rangle^2 \le \lVert u\rVert^2\lVert v\rVert^2$.
:::

::: {.proof}
Expanding the double sum on the right gives

$$
\frac{1}{2}\sum_{i, j} (u_i^2 v_j^2 - 2 u_i v_j u_j v_i + u_j^2 v_i^2) = \left(\sum_i u_i^2\right)\left(\sum_j v_j^2\right) - \left(\sum_i u_i v_i\right)^2.
$$

Every squared term is nonnegative, so the Cauchy–Schwarz inequality follows. The full proof is checked by the Lean kernel.
:::

A sum of squares vanishes exactly when every term does, so equality holds in this inequality if and only if $u_i v_j = u_j v_i$ for all $i, j$, that is, exactly when the two vectors are linearly dependent (manual derivation). For rational coordinates Lean verifies this equality criterion, with one declaration for each form ([`equality_iff_minors_vanish`](lean:D5/S3/LinearAlgebra/Matrix/CauchySchwarzEquality.equality_iff_minors_vanish), [`equality_iff_dependent`](lean:D5/S3/LinearAlgebra/Matrix/CauchySchwarzEquality.equality_iff_dependent), with axioms `[]` in the strict backend and `propext` in the official one). The identity itself does not need the reals. Written with the squared minors for $i < j$, as $\sum_{i<j}(u_i v_j - u_j v_i)^2$, its right-hand side even dispenses with division by $2$, so it holds over every commutative ring: this is the frozen declaration [`ring_lagrange_gram`](lean:D5/S3/LinearAlgebra/Matrix/RingGramIdentity.ring_lagrange_gram) (its axiom record is `[]` on both the strict and the official backend). Rational coordinates give [`rational_lagrange_gram`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_lagrange_gram) (zero axioms on the strict backend). The inequality, by contrast, needs an order in which squares are nonnegative, which a general commutative ring does not have. In any dimension $d \ge 2$ over $\mathbb{Q}^d$, orthogonalizing $\mathbf{b}$ and $\mathbf{c}$ against $\mathbf{a}$ and applying [@thm-ch06-lagrange-gram-identity] yields $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \ge 0$ by pure polynomial algebra ([`gram_nonnegative`](lean:D5/S3/LinearAlgebra/Matrix/RationalBargmannLoop.gram_nonnegative), with axioms `[]` in the strict backend and `propext` in the official one). On the nonzero elements of our four-component integer quaternion carrier `Quad4` ($\mathbb{Z}^4$), this fundamental rational spherical closure inequality leaves the classical real continuum behind altogether and is proved in the cited D5 proofs on the strict backend (`strict_omega.axioms: []`) under the signed rational order `Omega.IntRatio.Le`:

::: {.theorem #thm-ch06-detgram3-nonneg title="Universal Nonnegativity of the Bargmann–Gram Closure Determinant" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg"}
Let $\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{Z}^4$ be any three nonzero integer quaternions in `Quad4` ($\mathbf{a} \neq \mathbf{0}$, $\mathbf{b} \neq \mathbf{0}$, $\mathbf{c} \neq \mathbf{0}$). Under the zero-axiom signed rational type `Omega.IntRatio` and its order relation `IntRatio.Le`, the normalized $3 \times 3$ Bargmann–Gram closure determinant is universally nonnegative:

$$
0 \;\le\; \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \;=\; 1 + 2B(\mathbf{a}, \mathbf{b}, \mathbf{c}) - \bigl(\kappa(\mathbf{a}, \mathbf{b}) + \kappa(\mathbf{b}, \mathbf{c}) + \kappa(\mathbf{c}, \mathbf{a})\bigr).
$$
:::

::: {.proof}
Construct the two division-free integer quadruples orthogonal to $\mathbf{a}$:

$$
\mathbf{w} := \lVert\mathbf{a}\rVert^2\mathbf{b} - \langle\mathbf{a}, \mathbf{b}\rangle\mathbf{a}, \qquad \mathbf{v} := \lVert\mathbf{a}\rVert^2\mathbf{c} - \langle\mathbf{a}, \mathbf{c}\rangle\mathbf{a}.
$$

One checks $\langle\mathbf{w}, \mathbf{a}\rangle = \langle\mathbf{v}, \mathbf{a}\rangle = 0$ and evaluates the three integer inner products:

$$
\lVert\mathbf{w}\rVert^2 = \lVert\mathbf{a}\rVert^2\bigl(\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2 - \langle\mathbf{a}, \mathbf{b}\rangle^2\bigr), \qquad \lVert\mathbf{v}\rVert^2 = \lVert\mathbf{a}\rVert^2\bigl(\lVert\mathbf{a}\rVert^2\lVert\mathbf{c}\rVert^2 - \langle\mathbf{a}, \mathbf{c}\rangle^2\bigr),
$$

$$
\langle\mathbf{w}, \mathbf{v}\rangle = \lVert\mathbf{a}\rVert^2\bigl(\lVert\mathbf{a}\rVert^2\langle\mathbf{b}, \mathbf{c}\rangle - \langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{a}, \mathbf{c}\rangle\bigr).
$$

The third formula is the frozen identity [`normal_tangent_dot_formula`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.normal_tangent_dot_formula), which holds unconditionally for any three integer quaternions; replacing $\mathbf{c}$ by $\mathbf{b}$ in it gives the formula for $\lVert\mathbf{w}\rVert^2$, and replacing $\mathbf{b}$ by $\mathbf{c}$ gives the formula for $\lVert\mathbf{v}\rVert^2$. The declaration has zero axioms on the strict backend, and its official record lists `propext`.

Substituting into $\lVert\mathbf{w}\rVert^2\lVert\mathbf{v}\rVert^2 - \langle\mathbf{w}, \mathbf{v}\rangle^2$ cancels the quartic cross term $\langle\mathbf{a}, \mathbf{b}\rangle^2\langle\mathbf{a}, \mathbf{c}\rangle^2$ identically, leaving $\lVert\mathbf{a}\rVert^6\,\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c})$. Expanding the remaining difference as a sum of integer squares yields

$$
\lVert\mathbf{a}\rVert^6\,\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c}) = \lVert\mathbf{w}\rVert^2\lVert\mathbf{v}\rVert^2 - \langle\mathbf{w}, \mathbf{v}\rangle^2 = \frac{1}{2}\sum_{i, j = 1}^4 (w_i v_j - w_j v_i)^2 \ge 0.
$$

Because $\mathbf{a}, \mathbf{b}, \mathbf{c}$ are nonzero, their integer squared norms $\lVert\mathbf{a}\rVert^2, \lVert\mathbf{b}\rVert^2, \lVert\mathbf{c}\rVert^2$ are strictly positive; hence $\lVert\mathbf{a}\rVert^6 > 0$ and the common denominator $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2 > 0$ are strictly positive, forcing $\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c}) \ge 0$ and establishing `IntRatio.Le 0 (detGram3 a b c)` with zero axioms in `OmegaInit` and `OmegaMath`. The full proof is checked by the Lean kernel.
:::

From the matrix viewpoint in any dimension $d \ge 2$ (manual derivation), setting $A = [\mathbf{a}, \mathbf{b}, \mathbf{c}] \in \mathbb{Q}^{d \times 3}$, the Cauchy–Binet formula (frozen declaration [`cauchyBinet`](lean:D5/S3/Quantum/Schatten/CompoundMatrices.cauchyBinet), valid for matrices over any commutative ring; it is built on Mathlib, and its frozen record contains no axiom measurement, so the three standard axioms serve as the permitted upper bound) expresses the exact same nonnegative rational quantity as a sum of squared $3 \times 3$ minors:

$$
\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) = \frac{\det(A^\top A)}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2} = \frac{\sum_{1 \le i < j < k \le d}(\det A_{ijk})^2}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2} \ge 0.
$$

In $d = 3$ this reduces to the single squared parallelepiped volume $\frac{(\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}))^2}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2}$; in $d = 4$ (`ProjTernion`) it sums the $\binom{4}{3} = 4$ squared $3 \times 3$ minors, measuring the normalized squared three-volume $\lVert\hat{\mathbf{a}} \wedge \hat{\mathbf{b}} \wedge \hat{\mathbf{c}}\rVert^2$.

::: {.figure src="ch06-bargmann-triad"}
**A doubled arc and a spherical triangle.** The cyan arc on the left doubles along one great circle and has Gram determinant zero. The orthogonal half-steps on the right enclose a magenta triangle with Gram determinant $1/4$.
:::

## 6.3 Great-Circle Collinearity and the Integer Arc-Doubling Law

The exact sum-of-squares formula reads off the equality case immediately: **$\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) = 0$ if and only if $\mathbf{w}$ and $\mathbf{v}$ are linearly dependent, i.e., if and only if $\dim\operatorname{span}_{\mathbb{Q}}(\mathbf{a}, \mathbf{b}, \mathbf{c}) \le 2$—the three rays lie in a common two-plane, meaning they are collinear on a single great circle.**

Great-circle collinearity locks the closure equation to the linear Bargmann relation

$$
1 + 2B(\mathbf{a}, \mathbf{b}, \mathbf{c}) = \kappa(\mathbf{a}, \mathbf{b}) + \kappa(\mathbf{b}, \mathbf{c}) + \kappa(\mathbf{c}, \mathbf{a}).
$$

Isolating $2B$, squaring, and substituting $B^2 = \kappa_{ab}\kappa_{bc}\kappa_{ca}$ eliminates $B$ to give the **rational collinearity polynomial** (algebraically identical to Wildberger's triple spread formula $(s_{ab} + s_{bc} + s_{ca})^2 = 2(s_{ab}^2 + s_{bc}^2 + s_{ca}^2) + 4 s_{ab} s_{bc} s_{ca}$):

$$
\bigl(\kappa(\mathbf{a}, \mathbf{b}) + \kappa(\mathbf{b}, \mathbf{c}) + \kappa(\mathbf{c}, \mathbf{a}) - 1\bigr)^2 = 4\,\kappa(\mathbf{a}, \mathbf{b})\,\kappa(\mathbf{b}, \mathbf{c})\,\kappa(\mathbf{c}, \mathbf{a}).
$$

The equation retaining $B$ records the product of signed inner products. Squaring keeps only its magnitude squared. The value of $B$ is invariant under every vertex permutation and every common orthogonal transformation, so it cannot record direction along a great circle.

Now apply this collinearity law to the equal-step heap parallel continuation from [Chapter 4](ch04-heaps-and-lie-triple-curvature.md): for any two nonzero integer quaternions $\mathbf{a}, \mathbf{b} \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$, set $\mathbf{c} := [\mathbf{b}, \mathbf{a}, \mathbf{b}] = \mathbf{b}\bar{\mathbf{a}}\mathbf{b}$ (`triad b a b`). The cited D5 declarations record `strict_omega.axioms: []`. The next two frozen theorems certify first that every doubling triad sits strictly on a great circle, and second that its doubled projective fidelity obeys the exact integer-coefficient polynomial law.

::: {.theorem #thm-ch06-geodesic-doubling-detgram3-zero title="Vanishing Bargmann–Gram Determinant on Geodesic Doubling Triads" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero"}
Let $\mathbf{a}, \mathbf{b} \in \mathbb{Z}^4$ be any two nonzero integer quaternions in `Quad4` ($\mathbf{a} \neq \mathbf{0}$, $\mathbf{b} \neq \mathbf{0}$), and let $[\mathbf{b}, \mathbf{a}, \mathbf{b}] := \mathbf{b}\bar{\mathbf{a}}\mathbf{b}$ (`triad b a b`) denote the equal-step heap continuation. Then under the zero-axiom equivalence `Omega.IntRatio.Equivalent`, the Bargmann–Gram closure determinant vanishes identically:

$$
\det\mathbf{G}_3\bigl(\mathbf{a},\, \mathbf{b},\, [\mathbf{b}, \mathbf{a}, \mathbf{b}]\bigr) \;\equiv\; 0.
$$
:::

::: {.proof}
Right-multiplying the quaternion reflection identity $\mathbf{b}\bar{\mathbf{a}} + \mathbf{a}\bar{\mathbf{b}} = 2\langle\mathbf{a}, \mathbf{b}\rangle\mathbf{1}$ by $\mathbf{b}$ expresses $\mathbf{c} := [\mathbf{b}, \mathbf{a}, \mathbf{b}]$ as an explicit integer linear combination of $\mathbf{a}$ and $\mathbf{b}$:

$$
\mathbf{c} = \mathbf{b}\bar{\mathbf{a}}\mathbf{b} = 2\langle\mathbf{a}, \mathbf{b}\rangle\,\mathbf{b} - \lVert\mathbf{b}\rVert^2\,\mathbf{a}.
$$

By Euler–Lagrange four-square multiplicativity, $\lVert\mathbf{c}\rVert^2 = \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^4 > 0$, so the common denominator $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2$ is strictly positive. Meanwhile, because $\mathbf{c}$ lies in the linear span of $\mathbf{a}$ and $\mathbf{b}$, the third row of $G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c})$ is a linear combination of its first two rows, forcing $\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c}) = 0$. Hence $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, [\mathbf{b}, \mathbf{a}, \mathbf{b}]) \equiv 0$ in `Omega.IntRatio.Equivalent` with zero axioms. The full proof is checked by the Lean kernel.
:::

Combining [@thm-ch06-geodesic-doubling-detgram3-zero] with the collinearity quadratic, put $\kappa_1 := \kappa(\mathbf{a}, \mathbf{b})$ and $\kappa_2 := \kappa(\mathbf{a}, [\mathbf{b}, \mathbf{a}, \mathbf{b}])$. Since $\langle\mathbf{b}, \mathbf{c}\rangle = \lVert\mathbf{b}\rVert^2\langle\mathbf{a}, \mathbf{b}\rangle$ gives $\kappa(\mathbf{b}, \mathbf{c}) = \kappa_1$, the collinearity polynomial factors cleanly over $\mathbb{Z}[\kappa_1, \kappa_2]$:

$$
\bigl(2\kappa_1 + \kappa_2 - 1\bigr)^2 - 4\kappa_1^2\kappa_2 \equiv (\kappa_2 - 1)\Bigl(\kappa_2 - (2\kappa_1 - 1)^2\Bigr) = 0.
$$

The two constructions are return to the starting ray ($\mathbf{c}=\mathbf{a}$, $B=\kappa_1$, $\kappa_2=1$) and geodesic doubling. Substituting $\mathbf{c}=2\langle\mathbf{a},\mathbf{b}\rangle\mathbf{b}-\lVert\mathbf{b}\rVert^2\mathbf{a}$ into the product of inner products gives $B=\kappa_1(2\kappa_1-1)$ for doubling. The linear equation then gives $\kappa_2=(2\kappa_1-1)^2$. For $0<\kappa_1<1$, the full readouts differ between the two constructions. At $\kappa_1=0$ or $1$, the roots coincide and the doubled point lies on the starting ray. The zero-axiom kernel also verifies the integer-coefficient doubling law:

::: {.theorem #thm-ch06-geodesic-doubling-kappa title="Integer-Coefficient Fidelity Law for Geodesic Arc Doubling" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa"}
Let $\mathbf{a}, \mathbf{b} \in \mathbb{Z}^4$ be any two nonzero integer quaternions in `Quad4` ($\mathbf{a} \neq \mathbf{0}$, $\mathbf{b} \neq \mathbf{0}$). Then under the zero-axiom equivalence `Omega.IntRatio.Equivalent`, the rational projective fidelity between $\mathbf{a}$ and its geodesic doubling $[\mathbf{b}, \mathbf{a}, \mathbf{b}] = \mathbf{b}\bar{\mathbf{a}}\mathbf{b}$ (`triad b a b`) satisfies

$$
\kappa\bigl(\mathbf{a},\, [\mathbf{b}, \mathbf{a}, \mathbf{b}]\bigr) \;\equiv\; \bigl(2\kappa(\mathbf{a}, \mathbf{b}) - 1\bigr)^2.
$$
:::

::: {.proof}
Taking the integer inner product of $\mathbf{c} := [\mathbf{b}, \mathbf{a}, \mathbf{b}] = 2\langle\mathbf{a}, \mathbf{b}\rangle\,\mathbf{b} - \lVert\mathbf{b}\rVert^2\,\mathbf{a}$ with $\mathbf{a}$ yields $\langle\mathbf{a}, \mathbf{c}\rangle = 2\langle\mathbf{a}, \mathbf{b}\rangle^2 - \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$. By four-square multiplicativity, $\lVert\mathbf{c}\rVert^2 = \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^4$, so the shared denominator $\lVert\mathbf{a}\rVert^2\lVert\mathbf{c}\rVert^2 = \lVert\mathbf{a}\rVert^4\lVert\mathbf{b}\rVert^4 = (\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2)^2$ is strictly positive. Squaring the inner product gives

$$
\kappa(\mathbf{a}, \mathbf{c}) = \frac{\bigl(2\langle\mathbf{a}, \mathbf{b}\rangle^2 - \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\bigr)^2}{\lVert\mathbf{a}\rVert^4\lVert\mathbf{b}\rVert^4} \;\equiv\; \left(\frac{2\langle\mathbf{a}, \mathbf{b}\rangle^2}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2} - 1\right)^2 = \bigl(2\kappa(\mathbf{a}, \mathbf{b}) - 1\bigr)^2
$$

in `Omega.IntRatio.Equivalent` with zero axioms. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch06-collinear-doubling title="Great-Circle Collinear Doubling with Both Positive and Negative Bargmann Invariants"}
1. **Positive loop invariant**: take $\mathbf{a} = [1:0:0:0]$ and $\mathbf{b} = [2:1:0:0]$ ($\kappa_1 = \frac{4}{5}$). Parallel continuation produces $\mathbf{c} = (2 + \mathbf{i})\cdot 1\cdot(2 + \mathbf{i}) = [3:4:0:0]$ ($\lVert\mathbf{c}\rVert^2 = 25$). Directly $\kappa_{ab} = \frac{4}{5}$, $\kappa_{bc} = \frac{10^2}{5 \cdot 25} = \frac{4}{5}$, $\kappa_{ca} = \frac{9}{25} = (2\cdot\frac{4}{5} - 1)^2$, and $B = \frac{2 \cdot 10 \cdot 3}{1 \cdot 5 \cdot 25} = +\frac{12}{25}$; the closure determinant is $\det\mathbf{G}_3 = 1 + \frac{24}{25} - (\frac{4}{5} + \frac{4}{5} + \frac{9}{25}) = 0$.
2. **Negative loop invariant and sign invariance**: take $\mathbf{a} = [1:0:0:0]$ and $\mathbf{b} = [1:2:0:0]$ ($\kappa_1 = \frac{1}{5}$). Parallel continuation yields $(1 + 2\mathbf{i})^2 = [-3:4:0:0]$, whose leading-positive representative is $\mathbf{c}' = [3:-4:0:0]$. We compute $\langle\mathbf{a}, \mathbf{b}\rangle = 1$, $\langle\mathbf{b}, \mathbf{c}'\rangle = 3 - 8 = -5$, and $\langle\mathbf{c}', \mathbf{a}\rangle = 3$, giving $B = \frac{1 \cdot (-5) \cdot 3}{1 \cdot 5 \cdot 25} = -\frac{3}{25} < 0$ (the unflipped representative $[-3:4:0:0]$ yields the exact same $\frac{1 \cdot 5 \cdot (-3)}{125} = -\frac{3}{25}$). With $\kappa_{ab} = \kappa_{bc} = \frac{1}{5}$ and $\kappa_{ca} = \frac{9}{25} = (2\cdot\frac{1}{5} - 1)^2$, the closure equation again vanishes identically: $\det\mathbf{G}_3 = 1 - \frac{6}{25} - (\frac{1}{5} + \frac{1}{5} + \frac{9}{25}) = 0$.
3. **Doubling and return with the same sign**. Keep $\mathbf{a}=1$ and $\mathbf{b}=2+\mathbf{i}$ but set $\mathbf{c}=\mathbf{a}$. Then $B=2\cdot2\cdot1/(1\cdot5\cdot1)=4/5$, the same sign as $12/25$ for doubling. Both Gram determinants vanish. Conjugating both $\mathbf{b}$ and $\mathbf{c}$ in the doubling example reverses the arc orientation while preserving $B$ and all three edge fidelities.
:::

### How much absolute noise can one spread reading tolerate? {#ou-projective-spread-finite-noise}

`ARGUED` An unknown slope $u$ lies in $[L,U]$, where $1\le L<U$. Each query chooses a reference angle $\theta$ and reports $D_\theta(u)=\sin^2(\arctan u-\theta)$ with absolute error at most $\delta$. Let $A(x)=\arctan x$ and let $h_*$ be the largest $h\in[0,U-L]$ satisfying $\sin(A(U)-A(U-h))\le2\delta$. The smallest guaranteed worst-case absolute slope error is $h_*/2$. One suitably chosen reference attains it, with the midpoint of $[L,U]$ sufficing when $h_*=U-L$.

For the lower bound compare $U-h_*$ with $U$. For every reference the spread difference has absolute value at most $\sin(A(U)-A(U-h_*))$, by the difference-of-squares identity for the sines. The instrument can return the midpoint of the two true readings at each query. Even a reference chosen from earlier answers then receives identical data on both slopes. The estimate has error at least $h_*/2$ on one of them.

For the upper bound assume $0<h_*<U-L$, put $V=U-h_*$, and use $2\theta=A(V)+A(U)-\pi/2$. Here $D_\theta$ increases strictly on $[L,U]$. The endpoint pair $V,U$ has reading gap $2\delta$. For any $x,y=x+h_*$ in the interval write $t=V-x=U-y\ge0$. The sine difference identity gives
$$
D_\theta(y)-D_\theta(x)=
\frac{h_*[(1+xV)(1+yU)-t^2]}
{(1+x^2)(1+y^2)\sqrt{(1+V^2)(1+U^2)}}.
$$
The numerator in brackets is
$$
(1+x^2)(1+y^2)
+t[x(1+y^2)+y(1+x^2)]+t^2(xy-1).
$$
Since $x,y\ge1$, every pair separated by $h_*$ has a reading gap at least $2\delta$. Every wider pair has a strictly larger gap by monotonicity. Given a reading, take the midpoint of the feasible slope interval. Its diameter is at most $h_*$, proving the upper bound. When $\delta=0$, a strictly increasing reference reading gives exact inversion.

Below saturation, the tangent subtraction identity gives

$$
w=\frac{2\delta}{\sqrt{1-4\delta^2}},\qquad
h_*=\frac{(1+U^2)w}{1+Uw}.
$$

The finite-noise reference aligns the maximum angular secant with the uppermost pair still compatible with the error bound. As $\delta$ tends to zero, $h_*/2\sim(1+U^2)\delta$. Rational reference rays approximate the optimum arbitrarily closely because changing the reference by $\epsilon$ changes every spread by at most $|\epsilon|$. An exact rational case uses $L=2,\ U=4,\ \delta=13/170$. Then $V=19/8$, $\tan\theta=1/2$, and the minimax error is $13/16$.

For $n\ge5000$, apply [Schoenfeld's Chebyshev estimate](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) with the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). Accounting for the error of less than $2$ between the rational slope and $\psi(n)$ gives the arithmetic slope envelope $[L,U]$, where $U=n+E_n$, $L=n-E_n$, and $E_n=(7/8)\sqrt n\log^2n+2$. Every $n\ge5000$ satisfies $1\le L<U$. The slope error is of the same order as $\min\{E_n,n^2\delta\}$, with the exact bound above applying to the unknown-slope model on this interval. [The arithmetic projection in Omega Unification](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1)

### What changes when the reference rays come from a finite library? {#ou-projective-spread-finite-reference-library}

`ARGUED`. Use the bounded-error spread model above on $[L,U]$, now with $L\ge\sqrt3$. Let the allowed reference angles form a nonempty finite set $\Theta\subset[0,\pi/4]$. For a slope gap $h\in[0,U-L]$ define
$$
F(h)=\max_{\theta\in\Theta}\bigl[D_\theta(U)-D_\theta(U-h)\bigr].
$$
The smallest guaranteed worst-case slope error is $h_\Theta/2$, where $h_\Theta$ is the largest $h$ for which $F(h)\le2\delta$.

For any allowed reference, the spread increases and is concave on $[L,U]$. With $A(u)=\arctan u$, direct differentiation gives
$$
D_\theta''(u)=\frac{2\cos(3A(u)-2\theta)}{(1+u^2)^{3/2}}\le0,
$$
since $3A(u)-2\theta$ lies in $[\pi/2,3\pi/2)$. Thus among pairs of slopes separated by $h$, the smallest reading gap for this reference is the one at the upper endpoint. For $0<h_\Theta<U-L$, choose a reference attaining $F(h_\Theta)=2\delta$. All greater slope gaps then give reading gaps larger than $2\delta$, so the midpoint of the feasible interval attains error $h_\Theta/2$. In the saturated case use the interval midpoint. At zero noise any allowed reference inverts exactly. For the lower bound, $U-h_\Theta$ and $U$ give gaps at most $2\delta$ for every allowed reference. Their midpoint readings defeat even adaptive reference selection.

Put $\theta_h=(A(U-h)+A(U))/2-\pi/4$. The reference attaining $F(h)$ is one of the nearest angles to $\theta_h$, since the gap is
$$
\sin\bigl(A(U)-A(U-h)\bigr)\cos\bigl(2(\theta-\theta_h)\bigr).
$$
For rational references of slope $p/q$ with $0\le p\le q\le H$, choose $q=H$ and round $H\tan\theta_h$. The angle error is at most $1/(2H)$. Hence $F(h)$ is at least $\cos(1/H)$ times the unrestricted maximum. The unrestricted gap $G(h)=\sin(A(U)-A(U-h))$ is convex in $h$, since its second derivative is $[2V\cos\Delta-\sin\Delta]/(1+V^2)^2>0$ for $V=U-h$, $\Delta=A(U)-A(V)$. With $G(0)=0$, this gives $h_*\le h_\Theta\le h_*/\cos(1/H)$ for the full library, including saturation. Thus even a finite height incurs a relative loss of order at most $H^{-2}$.

For $H=1$ the available slopes are $0,1$. Take $[L,U]=[7/4,4]$ and $\delta=7/85$. The larger gap between slopes $2$ and $4$ is $14/85$, attained by slope $1$. Hence $h_\Theta=2$ and the exact error is $1$.

### When do two available references improve on every single reference? {#ou-projective-spread-two-reference-threshold}

`ARGUED`. Let $u\in[1,3]$ and allow only the two reference slopes $0$ and $1$, with spread functions $S_0,S_1$. Given $0<\delta\le29/2740$, let $0<h\le1/4$ solve $S_1(3)-S_1(3-h)=2\delta$. Two fixed readings attain the smallest worst-case error $h/2$. Either single reference has strictly greater worst-case error.

The derivatives are $S_0'(u)=2u/(1+u^2)^2$ and $S_1'(u)=(u^2-1)/(1+u^2)^2$. Since $S_1'>S_0'$ on $[11/4,3]$, the slopes $3-h$ and $3$ can give identical midpoint readings under either reference. This gives the lower bound even for adaptive reference selection.

For a gap $h$ beginning at $x\le2$, the reading difference under reference $0$ is at least $hS_0'(9/4)=1152h/9409$. This exceeds $hS_1'(11/4)=1680h/18769$, an upper bound on the gap for reference $1$ at the top. For a gap beginning at $x\ge2$, concavity of $S_1$ puts its smallest reading difference at the top. Thus every pair separated by $h$ has at least one reading difference of $2\delta$ or greater. Every wider pair has a strictly larger difference for one reference. Taking the midpoint of the interval compatible with both readings gives error at most $h/2$.

With only reference $0$, the upper pair at gap $h$ has a reading difference strictly below $2\delta$, so a slightly wider pair is still indistinguishable. With only reference $1$, the lower pair $1,1+h$ has a gap at most $h^2/4\le h/16$, strictly below $2h/25\le S_1(3)-S_1(3-h)$. Again a wider pair is indistinguishable. At $\delta=29/2740$, the top gaps for the two references are $23/1370$ and $29/1370$, and the lower gap for reference $1$ is $1/82$. The exact two-reading error is $1/8$.

### Can three references attain the exact minimax error at a known noise level? {#ou-projective-spread-calibrated-minimax}

`MODEL / ARGUED`. Let the slope $u$ lie in $[L,U]$ with $2\le L<U$. A reference at angle $\theta$ gives the ideal reading $B+g\sin^2(\arctan u-\theta)$. The unknown offset $B\in\mathbb R$ and gain $g\ge g_*>0$ are fixed across readings. Each reading has absolute error at most $\delta$.

Set $t(u)=\arctan(1/u)$ and $p(t)=(-\cos2t,\sin2t)$. For two slopes, the ideal reading difference is $C-\mathbf d\cdot(\cos2\theta,\sin2\theta)/2$, with $\mathbf d=g p(t(u))-g' p(t(v))$. The offsets let $C$ take any real value. For a finite library, optimizing $C$ gives a maximum absolute difference equal to one quarter of the range of the doubled-angle projections. Over all angles that difference is $\|\mathbf d\|_2/2$. Since $\|\mathbf d\|_2^2=(g-g')^2+4gg'\sin^2(t(u)-t(v))$, the smallest difference occurs at equal gains $g_*$. For a fixed slope gap, the smallest angular gap occurs at the upper endpoint because $|t'(u)|$ decreases with $u$.

Let $h_*$ be the largest $h\in[0,U-L]$ satisfying $g_*\sin(t(U-h)-t(U))\le2\delta$. The slopes $U-h_*$ and $U$ can give the same midpoint reading at every angle. Every adaptive procedure therefore incurs worst-case error at least $h_*/2$. When $h_*=U-L$, the midpoint of the entire interval attains this bound. At zero noise, three distinct doubled-angle directions determine the shared constant and both coordinates, hence the slope.

In the noisy, unsaturated case $0<h_*<U-L$, the critical slopes are $V_*=U-h_*$ and $U$. Their mean angle is $m_*=(t(V_*)+t(U))/2$, and their angular gap is $\Delta_*=t(V_*)-t(U)$, so $g_*\sin\Delta_*=2\delta$. Use doubled-angle references $r_*=p'(m_*)/2$ and $-r_*$. Rotate $r_*$ clockwise through $2\omega$ for the third doubled-angle direction, where $2(t(L)-m_*)<\omega<2t(L)$. These three fixed references attain worst-case slope error $h_*/2$.

For a pair of slopes $u\ge v$ with $u-v>h_*$, write $t=t(v),\ t'=t(u),\ m=(t+t')/2$, and $\Delta=t-t'$. The angular separations satisfy
$$
\frac{\sin\Delta}{\sin\Delta_*}
=\frac{u-v}{h_*}\frac{\sin t\,\sin t'}{\sin t(V_*)\,\sin t(U)}
> \exp\big(2L(m-m_*)\big).
$$
Indeed $t\ge t(V_*)$ and $t'\ge t(U)$, and the derivative of $\log\sin t$ is $\cot t\ge L$ throughout the two integration intervals. Set $\varepsilon=2(m-m_*)$, so $0\le\varepsilon<\omega$. The chords from $-r_*$ to the other two references, divided by two, are vectors at clockwise angles $0$ and $\omega$ with lengths $1$ and $\cos\omega$. The unit tangent $p'(m)/2$ at angle $\varepsilon$ is their nonnegative linear combination with coefficient sum $\cos\varepsilon+\sin\varepsilon\tan\omega$. Thus the optimized maximum discrepancy of the three readings is at least
$$
\frac{g_*\sin\Delta}{\cos\varepsilon+\sin\varepsilon\tan\omega}>g_*\sin\Delta_*.
$$
The last inequality uses $\cos\varepsilon+\sin\varepsilon\tan\omega\le1+\varepsilon\tan\omega\le e^{L\varepsilon}$, since $\tan\omega<\tan(2t(L))=2L/(L^2-1)<L$. No pair of slopes more than $h_*$ apart shares compatible noisy readings. The midpoint of the compatible slope bounds gives the upper bound, and the critical pair gives the matching lower bound.

In this noisy, unsaturated case, a fixed finite rational library attains this exact error if and only if the ray at $\theta_*=\pi/4-m_*$ is rational, meaning $\tan\theta_*\in\mathbb Q$. For necessity, set both gains to $g_*$ in the critical pair. Then $\mathbf d$ points along $r_*$. If the doubled-angle library lacks either $r_*$ or $-r_*$, its range is strictly smaller than the all-angle range. Optimizing the two offsets gives a maximum discrepancy strictly below $2\delta$. The finite maximum depends continuously on the slopes, so a slightly larger slope gap still has compatible readings. Conversely, if the ray at $\theta_*$ is rational, its orthogonal ray is rational as well. A third rational ray exists in the open interval of allowed angles.

For example, take $L=5$, $U=15$, $g_*=1$, and $\delta=543/32770$. The critical slopes are $2169/217$ and $15$, with $\tan m_*=1/12$. Choosing $\tan\omega=1/3$ gives the three reference rays represented by $(13,11),(-11,13),(5,2)$.

In the unsaturated case, two fixed real references attain the same error exactly when $h_*\ge s_*-L$, where $s_*=\cot m_*$. The critical pair requires both doubled directions $r_*$ and $-r_*$, by the same range argument. The projection of $p(t)$ onto $r_*$ is $\sin 2(t-m_*)$. Two slopes strictly on the same side of $s_*$ have projections of the same nonzero sign. Independent choices of their unknown gains, both at least $g_*$, can make the projections identical. Their offsets can then make both ideal readings agree. If $s_*-L>h_*$, two interior slopes below $s_*$ give such an ambiguity at a gap larger than $h_*$.

If $h_*\ge s_*-L$, every pair with gap greater than $h_*$ straddles $s_*$. The upper interval has width $U-s_*<h_*$. The projections of a straddling pair have opposite signs, so the minimum discrepancy occurs at both gains $g_*$. The centered two-reading discrepancy is $g_*\sin\Delta\cos\varepsilon$. The preceding gap estimate and $e^{L\varepsilon}\cos\varepsilon\ge1$ make this greater than $2\delta$. The last inequality follows because the logarithmic derivative $L-\tan\varepsilon$ is positive for $0\le\varepsilon\le2t(L)$. An adaptive second reference has the same necessity. Fix the first reply at zero to determine the second reference, then shift both offsets by the same constant so the two ideal first readings have midpoint zero. Every compatible two-reading pair for those fixed references can thus give a common transcript to the adaptive procedure. A single reference leaves the full envelope compatible by varying the offset.

## 6.4 Spherical Excess, Rational Vertex Spreads, and Worked Triads {#64-rational-spherical-excess-vertex-spreads-and-worked-triads}

Whenever $\mathbf{a}, \mathbf{b}, \mathbf{c}$ are not collinear on any great circle (linearly independent), $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) > 0$ is a strictly positive rational number measuring the squared curvature volume of the triad, that is, the squared volume of the parallelepiped spanned by the three unit directions. It certifies that the spherical triangle is nondegenerate and its excess strictly positive, but it is not numerically equal to the excess $\Omega$ (see [@rem-ch06-classical-shadow] for the relation). Even better, this single closure determinant unifies the rational spherical sine, cosine, and Pythagorean laws.

::: {.definition #def-ch06-vertex-spread title="Rational Edge Spread and Rational Vertex Spread"}
For any nonzero rational vectors (in particular, any nonzero integer quaternions in `Quad4`) $\mathbf{a}, \mathbf{b}, \mathbf{c}$, write the pairwise **rational edge spread** as $s(\mathbf{a}, \mathbf{b}) := 1 - \kappa(\mathbf{a}, \mathbf{b})$. Whenever the three rays are pairwise distinct ($s(\mathbf{a}, \mathbf{b}), s(\mathbf{b}, \mathbf{c}), s(\mathbf{c}, \mathbf{a}) \not\equiv 0$), define the **rational vertex spread** at vertex $\mathbf{a}$ (the squared sine of the dihedral angle between the two adjacent great circles) by

$$
S_a \;:=\; \operatorname{vertexSpread}(\mathbf{a}, \mathbf{b}, \mathbf{c}) \;:=\; \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \cdot \bigl(s(\mathbf{a}, \mathbf{b})\,s(\mathbf{c}, \mathbf{a})\bigr)^{-1},
$$

and define $S_b := \operatorname{vertexSpread}(\mathbf{b}, \mathbf{c}, \mathbf{a})$ and $S_c := \operatorname{vertexSpread}(\mathbf{c}, \mathbf{a}, \mathbf{b})$ cyclically.
:::

A one-line completion of the square ([`spread_product_sub_gram`](lean:D5/S3/LinearAlgebra/Matrix/RationalVertexSpread.spread_product_sub_gram)) proves $S_a \in \mathbb{Q} \cap [0, 1]$ ([`vertex_spread_mem_unit`](lean:D5/S3/LinearAlgebra/Matrix/RationalVertexSpread.vertex_spread_mem_unit)). Both declarations hold for nonzero rational vectors of any dimension, and `vertex_spread_mem_unit` also requires that the two adjacent spreads $s_{ab}$ and $s_{ca}$ are nonzero. The axioms are `[]` in the strict backend and `propext` in the official one. Expanding $s_{ab} s_{ca} - \det\mathbf{G}_3 = (1 - \kappa_{ab})(1 - \kappa_{ca}) - (1 + 2B - \kappa_{ab} - \kappa_{bc} - \kappa_{ca}) = \kappa_{bc} - 2B + \kappa_{ab}\kappa_{ca}$ reveals an exact rational square:

$$
s(\mathbf{a}, \mathbf{b})\,s(\mathbf{c}, \mathbf{a}) - \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) = \frac{\bigl(\lVert\mathbf{a}\rVert^2\langle\mathbf{b}, \mathbf{c}\rangle - \langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{a}, \mathbf{c}\rangle\bigr)^2}{\lVert\mathbf{a}\rVert^4\,\lVert\mathbf{b}\rVert^2\,\lVert\mathbf{c}\rVert^2} \ge 0.
$$

This immediately yields the rational spherical cross law $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) = s(\mathbf{a}, \mathbf{b})\,s(\mathbf{c}, \mathbf{a})\,S_a$. On the integer quaternion carrier `Quad4`, the rational spherical sine law and rational spherical Pythagorean theorem are proved universally in the cited D5 proofs on the strict backend (`strict_omega.axioms: []`). First comes cyclic invariance of the sine ratio:

::: {.theorem #thm-ch06-rational-spherical-sine-law title="Rational Spherical Sine Law" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.rational_spherical_sine_law"}
Let $\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{Z}^4$ be any three nonzero integer quaternions in `Quad4` ($\mathbf{a} \neq \mathbf{0}$, $\mathbf{b} \neq \mathbf{0}$, $\mathbf{c} \neq \mathbf{0}$) whose three edge spreads are not equivalent to zero in `Omega.IntRatio`: $s(\mathbf{a}, \mathbf{b}) \not\equiv 0$, $s(\mathbf{b}, \mathbf{c}) \not\equiv 0$, and $s(\mathbf{c}, \mathbf{a}) \not\equiv 0$. Then under the zero-axiom equivalence `Omega.IntRatio.Equivalent`, the ratio of each vertex spread to its opposite edge spread is cyclically invariant:

$$
S_a \cdot s(\mathbf{b}, \mathbf{c})^{-1} \;\equiv\; S_b \cdot s(\mathbf{c}, \mathbf{a})^{-1} \;\equiv\; S_c \cdot s(\mathbf{a}, \mathbf{b})^{-1},
$$

where $S_a = \operatorname{vertexSpread}(\mathbf{a}, \mathbf{b}, \mathbf{c})$, $S_b = \operatorname{vertexSpread}(\mathbf{b}, \mathbf{c}, \mathbf{a})$, and $S_c = \operatorname{vertexSpread}(\mathbf{c}, \mathbf{a}, \mathbf{b})$.
:::

::: {.proof}
In the expanded $3 \times 3$ raw Gram determinant, both the integer numerator $\det G_{\mathrm{raw}}(\mathbf{a}, \mathbf{b}, \mathbf{c})$ and the strictly positive denominator $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2$ are strictly invariant under the cycle $(\mathbf{a}, \mathbf{b}, \mathbf{c}) \mapsto (\mathbf{b}, \mathbf{c}, \mathbf{a})$, giving $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \equiv \det\mathbf{G}_3(\mathbf{b}, \mathbf{c}, \mathbf{a})$. Because $\mathbf{a}, \mathbf{b}, \mathbf{c}$ are nonzero and all three edge spreads $s(\mathbf{a}, \mathbf{b}), s(\mathbf{b}, \mathbf{c}), s(\mathbf{c}, \mathbf{a})$ are finite and not equivalent to $0$, each spread and each pairwise product is invertible in `Omega.IntRatio`. Clearing the common denominator $s(\mathbf{a}, \mathbf{b})\,s(\mathbf{b}, \mathbf{c})\,s(\mathbf{c}, \mathbf{a})$ reduces the one-step ratio identity directly to $\det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \equiv \det\mathbf{G}_3(\mathbf{b}, \mathbf{c}, \mathbf{a})$. Applying this one-step cyclic identity to $(\mathbf{a}, \mathbf{b}, \mathbf{c})$ and $(\mathbf{b}, \mathbf{c}, \mathbf{a})$ proves both equivalences with zero axioms. The full proof is checked by the Lean kernel.
:::

Return to the completed square above. For any integer quaternions $\mathbf{a}, \mathbf{b}, \mathbf{c}$ with $\langle\mathbf{a}, \mathbf{a}\rangle \neq 0$, the projections $\mathbf{w} = \lVert\mathbf{a}\rVert^2\mathbf{b} - \langle\mathbf{a}, \mathbf{b}\rangle\mathbf{a}$ and $\mathbf{v} = \lVert\mathbf{a}\rVert^2\mathbf{c} - \langle\mathbf{a}, \mathbf{c}\rangle\mathbf{a}$ onto $\mathbf{a}^\perp$ are exactly orthogonal if and only if the numerator vanishes at vertex $\mathbf{a}$, that is, if and only if the pure integer right-vertex dot condition $\langle\mathbf{a}, \mathbf{a}\rangle\langle\mathbf{b}, \mathbf{c}\rangle = \langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{a}, \mathbf{c}\rangle$ holds (frozen declaration [`normal_right_join_iff`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.normal_right_join_iff), with zero axioms on the strict backend and `propext` in its official record). When the incident spreads are nonzero, this corresponds precisely to a spherical right angle $S_a = 1$ ([`vertex_spread_eq_one_iff`](lean:D5/S3/LinearAlgebra/Matrix/RationalVertexSpread.vertex_spread_eq_one_iff), for nonzero rational vectors of any dimension). Under the right-vertex condition, without even requiring nonzero edge spreads, the opposite edge fidelity factors immediately into the product of the two incident fidelities:

::: {.theorem #thm-ch06-rational-spherical-pythagorean title="Rational Spherical Pythagorean Theorem" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.rational_spherical_pythagorean"}
Let $\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{Z}^4$ be any three nonzero integer quaternions in `Quad4` ($\mathbf{a} \neq \mathbf{0}$, $\mathbf{b} \neq \mathbf{0}$, $\mathbf{c} \neq \mathbf{0}$) satisfying the integer right-vertex condition at $\mathbf{a}$:

$$
\langle\mathbf{a}, \mathbf{a}\rangle\langle\mathbf{b}, \mathbf{c}\rangle \;=\; \langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{a}, \mathbf{c}\rangle.
$$

Then under the zero-axiom equivalence `Omega.IntRatio.Equivalent`, the opposite edge fidelity equals the product of the two incident edge fidelities:

$$
\kappa(\mathbf{b}, \mathbf{c}) \;\equiv\; \kappa(\mathbf{a}, \mathbf{b}) \cdot \kappa(\mathbf{c}, \mathbf{a}).
$$
:::

::: {.proof}
Using symmetry $\langle\mathbf{a}, \mathbf{c}\rangle = \langle\mathbf{c}, \mathbf{a}\rangle$ and $\langle\mathbf{a}, \mathbf{a}\rangle = \lVert\mathbf{a}\rVert^2$, squaring the right-vertex identity $\langle\mathbf{b}, \mathbf{c}\rangle\lVert\mathbf{a}\rVert^2 = \langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{c}, \mathbf{a}\rangle$ gives the integer equation $\langle\mathbf{b}, \mathbf{c}\rangle^2\lVert\mathbf{a}\rVert^4 = \langle\mathbf{a}, \mathbf{b}\rangle^2\langle\mathbf{c}, \mathbf{a}\rangle^2$. Multiplying both sides by $\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2$ verifies cross-multiplication equality between $\kappa(\mathbf{b}, \mathbf{c}) = \frac{\langle\mathbf{b}, \mathbf{c}\rangle^2}{\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2}$ and $\kappa(\mathbf{a}, \mathbf{b})\,\kappa(\mathbf{c}, \mathbf{a}) = \frac{\langle\mathbf{a}, \mathbf{b}\rangle^2\langle\mathbf{c}, \mathbf{a}\rangle^2}{(\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2)(\lVert\mathbf{c}\rVert^2\lVert\mathbf{a}\rVert^2)}$. Because $\mathbf{a}, \mathbf{b}, \mathbf{c}$ are nonzero, all denominators are strictly positive, certifying the equivalence in `Omega.IntRatio.Equivalent` with zero axioms. The full proof is checked by the Lean kernel.
:::

Substituting $\kappa = 1 - s$ into [@thm-ch06-rational-spherical-pythagorean] yields the equivalent spread form $s(\mathbf{b}, \mathbf{c}) = s(\mathbf{a}, \mathbf{b}) + s(\mathbf{c}, \mathbf{a}) - s(\mathbf{a}, \mathbf{b})\,s(\mathbf{c}, \mathbf{a})$. Does this law conversely force a right angle? Almost. For nonzero rational vectors of any dimension it holds if and only if $\langle\mathbf{a}, \mathbf{a}\rangle\langle\mathbf{b}, \mathbf{c}\rangle = \pm\langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{c}, \mathbf{a}\rangle$ ([`spread_right_angle_law_iff`](lean:D5/S3/LinearAlgebra/Matrix/RationalVertexSpread.spread_right_angle_law_iff), with axioms `[]` in the strict backend and `propext` in the official one). The plus sign is the right angle. The minus sign is a second case that spreads cannot see, because they contain only squares of inner products. We now audit [@thm-ch06-rational-spherical-sine-law], [@thm-ch06-rational-spherical-pythagorean], and the squared-volume and vertex-spread readings on three worked integer triads.

::: {.example #ex-ch06-spherical-excess-triads title="Worked Spherical Triads: Exact det G₃ = 1/4 for [1:0:0:0], [1:1:0:0], [1:0:1:0]"}
1. **Benchmark right spherical triad $\mathbf{a} = [1:0:0:0]$, $\mathbf{b} = [1:1:0:0]$, $\mathbf{c} = [1:0:1:0]$**:
   The integer squared norms are $\lVert\mathbf{a}\rVert^2 = 1$, $\lVert\mathbf{b}\rVert^2 = 2$, $\lVert\mathbf{c}\rVert^2 = 2$, and all three pairwise inner products equal $1$. Of these, $\lVert\mathbf{b}\rVert^2$, $\lVert\mathbf{c}\rVert^2$ and the three inner products are frozen in [`half_beat_gram_data`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.half_beat_gram_data) (zero axioms on both the strict and official backends), while $\lVert\mathbf{a}\rVert^2 = 1$ is read directly from the coordinates. Without taking a single square root, we read off the edge fidelities and Bargmann loop invariant:

   $$
   \kappa_{ab} = \frac{1}{2}, \qquad \kappa_{bc} = \frac{1}{4}, \qquad \kappa_{ca} = \frac{1}{2}, \qquad B(\mathbf{a}, \mathbf{b}, \mathbf{c}) = \frac{1 \cdot 1 \cdot 1}{1 \cdot 2 \cdot 2} = \frac{1}{4}.
   $$

   Substituting into the Bargmann–Gram closure law yields the exact positive rational curvature volume squared:

   $$
   \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) = 1 + 2\left(\frac{1}{4}\right) - \left(\frac{1}{2} + \frac{1}{4} + \frac{1}{2}\right) = \frac{3}{2} - \frac{5}{4} = \frac{1}{4} > 0.
   $$

   (Checking directly from the raw Gram matrix confirms $\det\bigl(\begin{smallmatrix} 1 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{smallmatrix}\bigr) = 1$, divided by $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2 = 4$, giving $\frac{1}{4}$.) From edge spreads $(s_{ab}, s_{bc}, s_{ca}) = (\frac{1}{2}, \frac{3}{4}, \frac{1}{2})$, the three vertex spreads are

   $$
   S_a = \frac{1/4}{(1/2)(1/2)} = 1, \qquad S_b = S_c = \frac{1/4}{(1/2)(3/4)} = \frac{2}{3}.
   $$

   Vertex $\mathbf{a}$ satisfies $\langle\mathbf{a}, \mathbf{a}\rangle\langle\mathbf{b}, \mathbf{c}\rangle = 1 = \langle\mathbf{a}, \mathbf{b}\rangle\langle\mathbf{a}, \mathbf{c}\rangle$ and is an exact spherical right angle, instantiating [@thm-ch06-rational-spherical-pythagorean] directly: $\kappa_{bc} = \frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2} = \kappa_{ab}\kappa_{ca}$. Whereas a flat isosceles right triangle has acute spreads $\frac{1}{2}$, spherical curvature inflates both acute spreads to $S_b = S_c = \frac{2}{3} > \frac{1}{2}$—a purely rational sign of positive spherical excess! All three sine ratios instantiate [@thm-ch06-rational-spherical-sine-law] with the common value $\frac{S_a}{s_{bc}} = \frac{S_b}{s_{ca}} = \frac{S_c}{s_{ab}} = \frac{4}{3}$.
2. **Equilateral spherical triad $[1:1:0:0]$, $[1:0:1:0]$, $[1:0:0:1]$**: all edges satisfy $\kappa = \frac{1}{4}$ and $s = \frac{3}{4}$, with $B = \frac{1}{8}$, giving $\det\mathbf{G}_3 = 1 + \frac{2}{8} - \frac{3}{4} = \frac{1}{2} > 0$ and vertex spreads $S_a = S_b = S_c = \frac{1/2}{(3/4)^2} = \frac{8}{9}$, strictly exceeding the flat equilateral spread $\frac{3}{4}$ by the exact rational excess $\frac{8}{9} - \frac{3}{4} = \frac{5}{36} > 0$.
3. **Mutually orthogonal octant $[1:0:0:0]$, $[0:1:0:0]$, $[0:0:1:0]$**: all $\kappa = 0$ and $B = 0$, attaining the global maximum $\det\mathbf{G}_3 = 1$ with all three vertex spreads equal to $1$ (the tri-rectangular spherical triangle).
:::

The strictly positive squared volume $\det\mathbf{G}_3 \equiv \frac{1}{4}$ on the benchmark orthogonal half-step triad $(o, p_{\mathrm{Half}}, q_{\mathrm{Half}})$ in item 1 above is certified directly as a zero-axiom witness theorem frozen in `OmegaInit` and `OmegaMath`:

::: {.theorem #thm-ch06-orthogonal-triad-excess-quarter title="Exact Rational Squared-Volume Witness for the Orthogonal Half-Step Triad (Zero-Axiom Kernel Theorem)" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter"}
Inside the zero-axiom libraries `OmegaInit` and `OmegaMath` (with empty transitive axiom closure), take the three benchmark integer quaternions $o := \mathrm{Quad4.one} = (1, 0, 0, 0)$, $p_{\mathrm{Half}} := (1, 1, 0, 0)$, and $q_{\mathrm{Half}} := (1, 0, 1, 0)$ in `Quad4`. Then under the signed rational equivalence `Omega.IntRatio.Equivalent`, their normalized $3 \times 3$ Bargmann–Gram closure determinant is identically equivalent to $\frac{1}{4}$:

$$
\det\mathbf{G}_3(o,\, p_{\mathrm{Half}},\, q_{\mathrm{Half}}) \;\equiv\; \frac{1}{4}.
$$
:::

::: {.proof}
Evaluating directly from the definitions gives squared norms $\lVert o\rVert^2 = 1$, $\lVert p_{\mathrm{Half}}\rVert^2 = 2$, and $\lVert q_{\mathrm{Half}}\rVert^2 = 2$, with unit pairwise inner products $\langle o, p_{\mathrm{Half}}\rangle = \langle p_{\mathrm{Half}}, q_{\mathrm{Half}}\rangle = \langle q_{\mathrm{Half}}, o\rangle = 1$, whence $\kappa(o, p_{\mathrm{Half}}) = \frac{1}{2}$, $\kappa(p_{\mathrm{Half}}, q_{\mathrm{Half}}) = \frac{1}{4}$, $\kappa(q_{\mathrm{Half}}, o) = \frac{1}{2}$, and $B(o, p_{\mathrm{Half}}, q_{\mathrm{Half}}) = \frac{1}{4}$. Substituting into the definition $1 + 2B - (\kappa_{ab} + \kappa_{bc} + \kappa_{ca})$ of `detGram3` makes its cross-multiplication against $\frac{1}{4}$ (`IntRatio.value 1 4`) in `Omega.IntRatio` hold definitionally by `Eq.refl`. This declaration depends solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch06-classical-shadow title="Classical Trigonometry as a One-Way Real Shadow and Literature Context"}
Under the one-way shadow onto $\mathbb{R}$, writing pairwise angles $\alpha, \beta, \gamma$ and spherical vertex angle $C$ gives $\kappa_{bc} = \cos^2\alpha$, $\kappa_{ca} = \cos^2\beta$, $\kappa_{ab} = \cos^2\gamma$, and $B = \cos\alpha\cos\beta\cos\gamma$, so $\det\mathbf{G}_3 = 1 + 2\cos\alpha\cos\beta\cos\gamma - \cos^2\alpha - \cos^2\beta - \cos^2\gamma = \sin^2\alpha\sin^2\beta\sin^2 C$ and $S_c = \sin^2 C$. This recovers the classical spherical sine law exactly, together with the squared form of the cosine law, $(\cos\gamma - \cos\alpha\cos\beta)^2 = \sin^2\alpha\sin^2\beta\,(1 - S_c)$; the sign of $\cos C$ is read separately from $\lVert\mathbf{c}\rVert^2\langle\mathbf{a}, \mathbf{b}\rangle - \langle\mathbf{c}, \mathbf{a}\rangle\langle\mathbf{c}, \mathbf{b}\rangle$. The spherical excess satisfies $\sin^2\frac{\Omega}{2} = \frac{\det\mathbf{G}_3}{2(1 + \cos\alpha)(1 + \cos\beta)(1 + \cos\gamma)}$ (manual derivation): linearly independent unit vectors give $0 < \Omega < 2\pi$, and $\cos\frac{\Omega}{2}$ has the same sign as $1 + \cos\alpha + \cos\beta + \cos\gamma$, which determines $\Omega$ uniquely. For the benchmark triad with the stated representatives, $\det\mathbf{G}_3 = \frac{1}{4}$ and $\sin\Omega = \frac{1}{3}$; reversing the sign of the third representative alone leaves $\det\mathbf{G}_3 = \frac{1}{4}$ but changes $\Omega$ to $\frac{\pi}{2}$.

When the three representatives are integer quaternions of equal norm, a frozen integer identity underlies the fraction on the right. Write $n$ for the common squared norm, $u = \langle\mathbf{a}, \mathbf{b}\rangle$, $v = \langle\mathbf{b}, \mathbf{c}\rangle$, $w = \langle\mathbf{a}, \mathbf{c}\rangle$, and set $M = 2(n + u)(n + v)(n + w)$ and $\Delta = n^3 + 2uvw - n(u^2 + v^2 + w^2)$. Take the folded transport $\mathbf{f} = \overline{(n + \bar{\mathbf{a}}\mathbf{b})(n + \bar{\mathbf{b}}\mathbf{c})}$ and the direct transport $\mathbf{d} = \overline{n + \bar{\mathbf{a}}\mathbf{c}}$, with $K = \lVert\mathbf{f}\rVert^2\lVert\mathbf{d}\rVert^2$ and $L = \langle\mathbf{f}, \mathbf{d}\rangle$. Then [`direct_folded_transport_gram`](lean:D5/S3/Quantum/AURICOmega/FoldedTransportGram.direct_folded_transport_gram) proves $M(K - L^2) = \Delta K$ (zero axioms on the strict backend, `propext` in its official record). The declaration states only this integer identity and says nothing about angles. The next two steps are manual derivations. From $u = n\cos\gamma$, $v = n\cos\alpha$, $w = n\cos\beta$ we get $\Delta/M = \frac{\det\mathbf{G}_3}{2(1 + \cos\alpha)(1 + \cos\beta)(1 + \cos\gamma)}$. Moreover $K = 2n(n + u)\cdot 2n(n + v)\cdot 2n(n + w) = 4n^3M$, and $n = 0$ would force $M = 0$, so $M \neq 0$ alone gives $K \neq 0$ and $1 - L^2/K = \Delta/M$; the excess formula above then identifies this value with $\sin^2\frac{\Omega}{2}$. For example, the equilateral triad $[1:1:0:0]$, $[1:0:1:0]$, $[1:0:0:1]$ has $n = 2$ and $u = v = w = 1$, hence $M = 54$, $\Delta = 4$, $K = 1728$ and $L = 40$, and both sides give $\sin^2\frac{\Omega}{2} = \frac{2}{27}$. The benchmark triad has squared norms $1, 2, 2$, so it fails the equal-norm premise and cannot be substituted into this identity directly.

If the equal-norm triad also has a right angle at the vertex $\mathbf{b}$, that is, $nw = uv$, then for $K \neq 0$ the normalized loss $1 - L^2/K$ is determined by $n$ and the two legs' values $u$ and $v$, with no further need for $w$: [`right_join_transport_gram`](lean:D5/S3/Quantum/AURICOmega/FoldedTransportGram.right_join_transport_gram) proves $2(n^2 + uv)(K - L^2) = (n - u)(n - v)K$ (its axiom records match those of the previous declaration, and it too says nothing about angles). This is the right-angled case of the previous identity; the reduction and the reading in angles that follow are manual derivations. Substituting $nw = uv$ gives $nM = 2(n + u)(n + v)(n^2 + uv)$ and $n\Delta = (n^2 - u^2)(n^2 - v^2)$, so for $M \neq 0$ cancelling the common factor yields the formula. When the three points are linearly independent it reads $\sin^2\frac{\Omega}{2} = \frac{(1 - \cos\alpha)(1 - \cos\gamma)}{2(1 + \cos\alpha\cos\gamma)}$, which is equivalent to the classical right-triangle formula $\tan\frac{\Omega}{2} = \tan\frac{\alpha}{2}\tan\frac{\gamma}{2}$ (the tangent is positive because $\cos\frac{\Omega}{2}$ has the sign of $1 + \cos\alpha + \cos\beta + \cos\gamma = (1 + \cos\alpha)(1 + \cos\gamma) > 0$). Try it by hand first on the orthogonal octant $[1:0:0:0]$, $[0:1:0:0]$, $[0:0:1:0]$: here $n = 1$, $u = v = w = 0$, $K = 8$ and $L = 2$, so both sides equal $2\cdot(8 - 4) = 8$. Hence $\sin^2\frac{\Omega}{2} = \frac{1}{2}$ and $\Omega = \frac{\pi}{2}$, exactly one eighth of the sphere. Next take a triad whose legs both differ from $\frac{\pi}{2}$: $\mathbf{a} = (1, 2, 2, 0)$, $\mathbf{b} = (3, 0, 0, 0)$, $\mathbf{c} = (1, 2, -2, 0)$, with $n = 9$, $u = v = 3$ and $w = 1$, so that $nw = 9 = uv$. The two legs give $\frac{6\cdot 6}{2(81 + 9)} = \frac{1}{5}$, in agreement with the three-side value $\frac{\Delta}{M} = \frac{576}{2880} = \frac{1}{5}$.

Replacing angles and transcendental functions with quadrances and spreads in Euclidean and spherical geometry is developed systematically by N. J. Wildberger (*Divine Proportions: Rational Trigonometry to Universal Geometry*, 2005; literature result). Inside `OmegaMath`, the Bargmann–Gram closure law together with the zero-axiom theorems [@thm-ch06-rational-spherical-sine-law] and [@thm-ch06-rational-spherical-pythagorean] needs none of those real shadows: it stands on its own as a complete transcendental-free engine of spherical geometry.
:::

## 6.5 Interactive Workbench: The Bargmann–Gram Triad

In the interactive workbench card below, fix the past anchor $\mathbf{a} = \mathbf{o} = [1:0:0:0]$ and adjust the rational ray vertices $\mathbf{b}$ and $\mathbf{c}$ directly on the sphere: toggle onto great-circle doubling to watch $\det\mathbf{G}_3$ collapse to $0$ ([@thm-ch06-geodesic-doubling-detgram3-zero]) and verify the integer arc-doubling law $\kappa_2 = (2\kappa_1 - 1)^2$ ([@thm-ch06-geodesic-doubling-kappa]), then lift $\mathbf{c}$ off the circle into the orthogonal triad `[1:0:0:0], [1:1:0:0], [1:0:1:0]` ([@thm-ch06-orthogonal-triad-excess-quarter]) to check [@thm-ch06-rational-spherical-sine-law] and [@thm-ch06-rational-spherical-pythagorean] while inspecting how the rational Bargmann loop invariant $B \in \mathbb{Q}$ keeps the sign of the product of inner products, alongside strictly positive curvature volume squared $\det\mathbf{G}_3 > 0$ ([@thm-ch06-detgram3-nonneg]) rising to its exact value $\frac{1}{4}$.

::: {.film src="closing-a-spherical-triangle"}
**Walk a three-point loop once and every root and sign cancels in pairs, so spherical trigonometry closes into one rational law (2 min 49 s).** On the violet sphere, the integer quaternion rays $a = 1$, $b = 1 + \mathbf{i}$, $c = 1 + \mathbf{j}$ have the irrational single-edge cosine $1/\sqrt{2}$, which flips sign under $a \mapsto -a$, while the Bargmann loop number $B = 1/4$ stays fixed; the raw Gram determinant $1$ over the squared-norm product $4$ gives the magenta triangle its closing number $\det\mathbf{G}_3 = 1 + 2B - (\kappa_{ab} + \kappa_{bc} + \kappa_{ca}) = 1/4$, and the green tag refers to [@thm-ch06-orthogonal-triad-excess-quarter]. For the equal-sided triad $1 + \mathbf{i}, 1 + \mathbf{j}, 1 + \mathbf{k}$ the four $3 \times 3$ minors $1, -1, 1, 1$ square-sum to $4$, so $\det\mathbf{G}_3 = 4/8 = 1/2$ (computed on screen; the normalized Cauchy–Binet form is the chapter's manual derivation), and universal nonnegativity is [@thm-ch06-detgram3-nonneg]. On the cyan great circle, $a = 1$, $b = 2 + \mathbf{i}$, $c = b\bar{a}b = 3 + 4\mathbf{i}$ give $\kappa = 4/5, 4/5, 9/25$, $B = 12/25$ and $\det\mathbf{G}_3 = 0$, and $b = 1 + 2\mathbf{i}$ gives $B = -3/25$ (computed on screen, [@ex-ch06-collinear-doubling]); the vanishing law and the doubling law $\kappa_2 = (2\kappa_1 - 1)^2$ are [@thm-ch06-geodesic-doubling-detgram3-zero] and [@thm-ch06-geodesic-doubling-kappa], with the amber current row stepping through $4/5 \to 9/25$, $9/10 \to 16/25$, $1/2 \to 0$. The vertex spreads $1, 2/3, 2/3$ and the sine-law ratio $4/3$ are computed on screen, and the green tags refer to [@thm-ch06-rational-spherical-sine-law] and [@thm-ch06-rational-spherical-pythagorean]. Four triads side by side read $0, 1/4, 1/2, 1$; that $1$ is the largest value and the violet real shadow $\det\mathbf{G}_3 = \sin^2\alpha\sin^2\beta\sin^2 C$ are marked as argued, following [@rem-ch06-classical-shadow].
:::

Volume II has now rebuilt nonlinear spherical algebra, Lie triple curvature, rational Cayley rotations, Chebyshev harmonics, and spherical trigonometry entirely inside $\mathbb{Q}$, free of infinity and transcendentals. One challenge naturally rises next: **if algebra and trigonometry can shed infinity and transcendentals completely, can derivatives, curvature jets, and integrals also dispense with the limit $\lim_{h \to 0}$?** Carrying this spherical rational engine forward, we open Volume III in [Chapter 7 Second-Order Nilpotent Jets and Limit-Free Calculus](ch07-second-order-jet-calculus.md).

::: {.viz src="omega-math-workbench" preset="bargmann-gram-triad" height="520"}
**Interactive Bargmann–Gram Rational Spherical Triad (`bargmann-gram-triad`).** With $\mathbf{a} = \mathbf{o} = [1:0:0:0]$ fixed as the base anchor, adjust the rational ray vertices $\mathbf{b}$ and $\mathbf{c}$ on the purple sphere to inspect the square-root-free Bargmann loop invariant $B(\mathbf{a}, \mathbf{b}, \mathbf{c}) \in \mathbb{Q}$, pairwise fidelities $\kappa_{ab}, \kappa_{bc}, \kappa_{ca}$, and the closure determinant $\det\mathbf{G}_3 = 1 + 2B - (\kappa_{ab} + \kappa_{bc} + \kappa_{ca}) \ge 0$, contrasting cyan great-circle collinearity ($\det\mathbf{G}_3 = 0$) against the magenta orthogonal-triad benchmark $\det\mathbf{G}_3 = 1/4$ on `[1:0:0:0], [1:1:0:0], [1:0:1:0]`.
:::
