# Chapter 12 Quadratic Extensions and Rational Schur Positivity {#chapter-12-zero-axiom-quadratic-extensions-and-rational-schur-positivity}

> *"Meeting $\sqrt{2}$ or the golden ratio $\varphi$ never requires retreating to an axiom-of-choice continuum; adjoining one finite relation $\alpha^2 = b\alpha + c$ to ordered pairs of rationals closes algebraic extrema, pentagonal Chebyshev cycles, and Schur positivity certificates in finite arithmetic."*

The previous two chapters carried purely rational harmonic analysis to unexpected depth: the integer-spin characters $E_n(\kappa)$ eliminated $\sqrt{\kappa}$, and the factorial Haar functional $H(a, b, c, d)$ eliminated $\pi$. Yet physics and geometry confront three genuine boundaries that cannot stay inside $\mathbb{Q}$:

1. **Unit normalization along a non-square ray**: The canonical equatorial state `pHalf = (1, 1, 0, 0)` has squared norm $\lVert p_{\mathrm{Half}}\rVert^2 = 2$, which is not a rational square. Although its projective fidelity $\kappa = \frac{1}{2}$ and adjoint rotation $\operatorname{Ad}(p_{\mathrm{Half}}) \in \mathrm{SO}(3, \mathbb{Z})$ remain purely rational, normalizing along the same ray to a unit spinor $p_{\mathrm{Half}} / \lVert p_{\mathrm{Half}}\rVert$ inevitably encounters $\sqrt{2}$.
2. **Quantum nonlocality extrema**: The Tsirelson quantum ceiling of the Clauser–Horne–Shimony–Holt (CHSH) Bell inequality equals $2\sqrt{2}$.
3. **Pentagonal symmetry and golden Chebyshev closure**: Pentagonal and icosahedral spinor cycles hinge on $\cos(\pi/5) = \varphi/2$, a root of the irreducible quadratic $4x^2 - 2x - 1 = 0$.

Classical analysis reacts to any of these three thresholds by dumping the entire calculation into the real continuum $\mathbb{R}$, developed in Mathlib through Cauchy quotients and classical choice. This chapter executes the surgical alternative of `OmegaMath`: **never swallow an uncountable continuum merely to adjoin a single square root**. Constructing degree-2 algebraic extensions `QuadPoly(b, c)` (realized over integral parameters as `RatQuadPoly b c`) directly as ordered pairs of finite rationals—and pairing them with rational Lagrange–Gram identities and block Schur complement positivity—captures both algebraic extrema and operator positivity with zero limits and zero numerical eigenvalue approximations. The full zero-axiom core—norm multiplicativity, exact inversion, the `QSqrt2` spinor closure and squared Bell value, the `QPhi` Fibonacci power and norm laws, pentagonal Chebyshev closure, and rational Lagrange–Gram and Schur completion—is proved in D5 on the strict backend (`strict_omega.axioms: []`).

---

## 12.1 Degree-2 Algebraic Extensions QuadPoly(b, c) via Ordered Pairs {#sec-ch12-quadpoly-extensions}

Forming the quadratic extension $\mathbb{Q}[\alpha]/(\alpha^2 - b\alpha - c)$ ($b, c \in \mathbb{Q}$) never requires locating an infinite decimal expansion $\alpha$ on a real line. Inside bare Calculus of Inductive Constructions (CIC), it is simply the type of ordered pairs $(p, q) \in \mathbb{Q}^2$ (written intuitively as $p + q\alpha$), endowed with finite arithmetic completely determined by the rewrite rule $\alpha^2 \mapsto b\alpha + c$.

::: {.definition #def-ch12-quadpoly title="Ordered-Pair Construction of Quadratic Extensions"}
Fix rational parameters $b, c \in \mathbb{Q}$. Define the quadratic quotient algebra $\operatorname{QuadPoly}(b, c) := \mathbb{Q}[\alpha]/(\alpha^2 - b\alpha - c)$ on ordered pairs $(p, q) \in \mathbb{Q} \times \mathbb{Q}$ (representing $p + q\alpha$) with the following zero-axiom rational operations:

1. **Addition, subtraction, and multiplication**:

   $$
   (p, q) \pm (r, s) \;=\; (p \pm r,\; q \pm s), \qquad (p, q) \cdot (r, s) \;=\; (pr + c q s,\; ps + qr + b q s);
   $$

2. **Galois conjugation**: encoding Vieta's trace identity $\alpha + \bar{\alpha} = b$,

   $$
   \overline{(p, q)} \;:=\; (p + bq,\; -q);
   $$

3. **Galois norm and exact inversion**: define the rational norm

   $$
   N(p, q) \;:=\; p^2 + b p q - c q^2 \;\in\; \mathbb{Q}.
   $$

   Whenever $N(p, q) \neq 0$, the exact multiplicative inverse takes four further rational operations once $N(p, q)$ is known (negation not counted):

   $$
   (p, q)^{-1} \;=\; \left(\frac{p + bq}{N(p, q)},\; \frac{-q}{N(p, q)}\right).
   $$

:::

The core field laws of this construction follow by direct rational algebra on pairs, with no limits (the first two items are manual derivations for general rational parameters; for integral parameters, norm multiplicativity and inversion are proved on the strict backend in [@thm-ch12-zero-axiom-quadpoly-qsqrt2]; the third item is verified in Lean by the declarations named there):

- **Conjugate-product identity**: Expanding $(p, q)\cdot\overline{(p, q)}$ gives $\alpha$-coefficient $-pq + q(p + bq) - bq^2 = 0$ and constant term $p(p + bq) - cq^2 = N(p, q)$, so $(p, q)\cdot\overline{(p, q)} = (N(p, q), 0)$; dividing by $N(p, q)$ immediately verifies $(p, q)\cdot(p, q)^{-1} = (1, 0)$.
- **Galois automorphism and norm multiplicativity**: Direct pair expansion verifies $\overline{x \cdot y} = \bar{x}\cdot\bar{y}$, yielding the **universal norm multiplicativity law**

  $$
  N(x \cdot y) \;=\; (x \cdot y)\,\overline{(x \cdot y)} \;=\; x\bar{x}\,y\bar{y} \;=\; N(x)\,N(y).
  $$

- **Discriminant irreducibility and true field criterion**: Setting $\Delta := b^2 + 4c \in \mathbb{Q}$, completing the square gives ([`four_mul_norm`](lean:D5/S3/Algebra/QuadraticFieldCriterion.four_mul_norm), valid over every commutative ring)

  $$
  4\,N(p, q) \;=\; (2p + bq)^2 - \Delta\,q^2.
  $$

  Every nonzero pair $(p, q) \neq (0, 0)$ satisfies $N(p, q) \neq 0$ if and only if $\Delta$ is not the square of a rational number ([`norm_nonzero_iff_nonsquare`](lean:D5/S3/Algebra/QuadraticFieldCriterion.norm_nonzero_iff_nonsquare)). If $\Delta$ is not a square and $N(p, q) = 0$, then $q \neq 0$ would force $\Delta = ((2p + bq)/q)^2$, a contradiction, while $q = 0$ forces $p = 0$. In the other direction, if $\Delta = s^2$, the nonzero pair $(s - b,\, 2)$ has norm zero. Hence every nonzero element has a multiplicative inverse if and only if $\Delta$ is not the square of a rational number ([`inverses_iff_nonsquare`](lean:D5/S3/Algebra/QuadraticFieldCriterion.inverses_iff_nonsquare)). In that case, without quotients or the axiom of choice, `QuadPoly(b, c)` is a **computable, decidable quadratic number field**. The two extensions used below have discriminants $8$ and $5$. Both lie strictly between $2^2$ and $3^2$, and a natural number strictly between two consecutive squares is not the square of a rational number ([`between_squares_not_rational_square`](lean:D5/S3/Algebra/QuadraticFieldCriterion.between_squares_not_rational_square)). All four declarations have the axioms `[]` in the strict backend. The official backend also records `[]` for `four_mul_norm` and `propext` for the other three.

When $q \neq 0$, conjugation replaces $x = (p, q)$ by a different element. Which readings does it leave alone? The norm is one, since $N(x) = x\bar{x}$ is unchanged when $x$ and $\bar{x}$ trade places. Replacing the product by a sum gives another, the **trace**:

$$
\operatorname{tr}(p, q) \;:=\; (p, q) + \overline{(p, q)} \;=\; 2p + bq \;\in\; \mathbb{Q}.
$$

Trace and norm together are the coefficients of a quadratic equation: $(X - x)(X - \bar{x}) = X^2 - \operatorname{tr}(x)\,X + N(x)$. The completed square above now has a reading too: $\operatorname{tr}(x)^2 - 4N(x) = \Delta q^2$ is the discriminant of this equation.

What can these two rational numbers, trace and norm, identify? The dividing line is exactly whether $\Delta$ vanishes. When $\Delta \neq 0$, the discriminant fixes $q$ up to sign, $p = (\operatorname{tr}(x) - bq)/2$ follows, and switching the sign of $q$ gives exactly $\bar{x}$. The two numbers therefore identify the pair $\{x, \bar{x}\}$, but for $q \neq 0$ they cannot say which member is in hand. When $\Delta = 0$, the norm always equals $\operatorname{tr}(x)^2/4$ and adds no information: given a trace $t$, the element $((t - bq)/2,\, q)$ has trace $t$ and norm $t^2/4$ for every $q \in \mathbb{Q}$, so not even the pair can be identified. For $b = c = 0$, for example, $(1, 1)$ and $(1, 2)$ both have trace $2$ and norm $1$, yet they are neither equal nor conjugate (from the trace formula to this point, the statements for general $(b, c)$ are manual derivations).

Take $b = c = 1$, write $\varphi$ for $\alpha$, and work out $x = 2 + 3\varphi$ by hand. Its conjugate is $5 - 3\varphi$. The traces are $4 + 3 = 7$ and $10 - 3 = 7$, and the norms are $4 + 6 - 9 = 1$ and $25 - 15 - 9 = 1$. Both elements are roots of $X^2 - 7X + 1 = 0$, whose discriminant $49 - 4 = 45 = 5\cdot 3^2$ agrees with $\Delta q^2$. For every golden integer $p + q\varphi$ with integers $p, q$, [`trace_conj`](lean:D5/S0/Carrier/TraceConjugation.D5.S0.Carrier.trace_conj) proves that conjugation preserves the trace. Its strict-backend axiom record is `[]`, and its official record lists `propext`.

---

## 12.2 Two Physical Workhorses: QSqrt2 and QPhi {#sec-ch12-qsqrt2-and-qphi}

Specializing $(b, c)$ to two elementary integer choices captures both quantum Bell extrema and pentagonal golden geometry in exact finite arithmetic.

### 12.2.1 QSqrt2 ($b = 0, c = 2$): Unit $90^\circ$ Spinor and the CHSH Tsirelson Ceiling {#sec-ch12-qsqrt2-chsh}

Setting $b = 0$ and $c = 2$ (relation $\delta^2 = 2$, discriminant $\Delta = 8$, not a rational square) yields the zero-axiom field $\operatorname{QSqrt2} = \mathbb{Q}[\delta]/(\delta^2 - 2)$, with conjugation $\overline{p + q\delta} = p - q\delta$ and norm $N(p, q) = p^2 - 2q^2$. Two constructions traditionally thought to demand $\mathbb{R}$ become exact pair arithmetic:

1. **Unit $90^\circ$ spinor $u_{90^\circ}$ and eight-beat double-cover closure**: Along the equatorial ray `pHalf = (1, 1, 0, 0)`, form the unit spinor $u_{90^\circ} := \frac{\delta}{2}(1 + \mathbf{i})$. Its squared norm inside `QSqrt2` is identically $\bigl(\frac{\delta}{2}\bigr)^2 + \bigl(\frac{\delta}{2}\bigr)^2 = \frac{2}{4} + \frac{2}{4} = 1$, and repeated squaring gives

   $$
   u_{90^\circ}^2 \;=\; \frac{\delta^2}{4}(1 + 2\mathbf{i} - 1) \;=\; \mathbf{i}, \qquad u_{90^\circ}^4 \;=\; -1, \qquad u_{90^\circ}^8 \;=\; 1.
   $$

   Each beat advances the adjoint frame by $90^\circ$: four beats ($360^\circ$) flip the spinor cleanly to $-1$, and eight beats ($720^\circ$) close back to $+1$.

2. **Floating-point-free CHSH Tsirelson ceiling**: On the maximally entangled Bell state $\lvert\Phi^+\rangle = \frac{\delta}{2}(\lvert 00\rangle + \lvert 11\rangle)$ (whose Pauli correlators satisfy $\langle Z \otimes Z\rangle = \langle X \otimes X\rangle = 1$ and $\langle Z \otimes X\rangle = \langle X \otimes Z\rangle = 0$), take four self-adjoint unitary observables over `QSqrt2`:

   $$
   A_0 = Z, \qquad A_1 = X, \qquad B_0 = \frac{\delta}{2}(Z + X), \qquad B_1 = \frac{\delta}{2}(Z - X).
   $$

   Using $Z^2 = X^2 = I$, $ZX + XZ = 0$, and $\delta^2 = 2$ verifies $B_0^2 = B_1^2 = \frac{\delta^2}{4}(2I) = I$. The four bipartite correlators equal $\langle A_0 \otimes B_0\rangle = \langle A_0 \otimes B_1\rangle = \langle A_1 \otimes B_0\rangle = +\frac{\delta}{2}$ and $\langle A_1 \otimes B_1\rangle = -\frac{\delta}{2}$, locking the Bell combination identically to (manual derivation)

   $$
   S_{\mathrm{CHSH}} \;=\; \langle A_0 \otimes B_0\rangle + \langle A_0 \otimes B_1\rangle + \langle A_1 \otimes B_0\rangle - \langle A_1 \otimes B_1\rangle \;=\; 2\delta, \qquad S_{\mathrm{CHSH}}^2 \;=\; 4\delta^2 \;=\; 8.
   $$

   In the operator shadow, any CHSH operator $C = A_0\otimes(B_0 + B_1) + A_1\otimes(B_0 - B_1)$ built from self-adjoint unitaries obeys Landau's identity $C^2 = 4I - [A_0, A_1]\otimes[B_0, B_1]$. The expansion uses only that the four operators square to $I$, not that they are self-adjoint, so the identity holds for finite matrices with entries in any commutative ring ([`landau_identity`](lean:D5/S3/LinearAlgebra/Matrix/KroneckerLandauIdentity.landau_identity), with the axiom record `[]` in both backends). Each commutator has norm at most $2$, forcing $\lVert C\rVert^2 \le 8$ (manual derivation); the `QSqrt2` construction saturates this bound exactly.

   The ceiling itself is also a frozen theorem. Give Alice two settings $x\in\{0,1\}$ and Bob $d\ge 2$ settings $y\in\{0,\dots,d-1\}$, and put $\omega=e^{2\pi i/d}$. For local unitary matrices $A_x,B_y$ of any finite dimension and any density matrix $\rho$, [`bell_value_le`](lean:D5/S3/QuantumBounds/PeritoTsirelson.bell_value_le) proves $\operatorname{Re}\Tr\bigl(\rho\sum_{x,y}\omega^{xy}A_x\otimes B_y\bigr)\le 2/\sin(\pi/(2d))$, with local dimensions independent of $d$. Setting $d = 2$ (a manual derivation) gives $\operatorname{Re}\Tr(\rho C) \le 2\sqrt{2}$. For the four fixed observables above, [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) proves that $2\sqrt{2}$ is the maximum of $\operatorname{Re}\Tr(\rho C)$ over all two-qubit density matrices, and its proof attains the maximum at the Bell state $\lvert\Phi^+\rangle$. These three declarations are built on the real and complex numbers of Mathlib. They belong to the classical shadow and are not among the zero-axiom results of this chapter.

Norm multiplicativity and exact inversion for general integral-parameter quadratic algebras `RatQuadPoly b c`, together with the `QSqrt2` unit $90^\circ$ spinor closure and the identity $(\delta + \delta)^2 = 8$ (the square of the Bell value $2\delta$ computed by hand above), are proved in D5 on the strict backend (`strict_omega.axioms: []`):

::: {.theorem #thm-ch12-zero-axiom-quadpoly-qsqrt2 title="Quadratic Norm Multiplicativity, Exact Inversion, and QSqrt2 Spinor and Squared Bell Value" lean="D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.quadratic_norm_mul D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.quadratic_mul_inv D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell"}
The cited D5 declarations record `strict_omega.axioms: []`. The following four theorems hold:

1. **Universal quadratic norm multiplicativity** (`quadratic_norm_mul`): for all integers `b c : Omega.Int` and all elements `z w : RatQuadPoly b c`, under `Omega.FiniteRatio.Equivalent`,

   $$
   N(z \cdot w) \;\equiv\; N(z)\,N(w).
   $$

2. **Exact inversion for nonzero norm** (`quadratic_mul_inv`): for all integers `b c : Omega.Int` and any `z : RatQuadPoly b c` whose norm numerator is nonzero (`(norm z).num ≠ 0`), under `QuadPoly.Equivalent`,

   $$
   z \cdot z^{-1} \;\equiv\; 1.
   $$

3. **Unit $90^\circ$ spinor normalization and eight-beat closure** (`sqrt_two_spinor`): in `QSqrt2`, the right-angle spinor `u90` simultaneously satisfies $\operatorname{normSq}(u_{90}) \equiv 1$ (under `QSqrt2.scalarRing.eqv`) and $u_{90}^8 \equiv 1$ (under `QSqrt2.spinorRing.eqv`).

4. **Squared Bell value** (`sqrt_two_bell`): in `QSqrt2`, the element `QSqrt2.bell`, defined as $\delta + \delta$, satisfies under `QSqrt2.scalarRing.eqv`

   $$
   \mathrm{bell}^2 \;\equiv\; 8.
   $$

:::

::: {.proof}
The first two items are proved inside `module` + `prelude` files directly from ordered-pair multiplication `(pr + cqs, ps + qr + bqs)` and the norm $N(p, q) = p^2 + bpq - cq^2$: direct ring expansion in `rationalRing` yields $N(zw) \equiv N(z)N(w)$, and when the norm numerator is nonzero, the inverse `z.inv` divides the conjugate pair by $N(z)$ so $z \cdot z^{-1} \equiv 1$ under `QuadPoly.Equivalent`. The last two items evaluate directly in `QSqrt2` ($\delta^2 = 2$), checking $\operatorname{normSq}(u_{90}) = \frac{\delta^2}{4} + \frac{\delta^2}{4} \equiv 1$ and repeated squaring $u_{90}^2 \equiv \mathbf{i}$, $u_{90}^4 \equiv -1$, $u_{90}^8 \equiv 1$, together with $\mathrm{bell}^2 \equiv 4\delta^2 \equiv 8$. The full proof is checked by the Lean kernel.
:::

Every calculation above uses only $\delta^2 = 2$ and never asks what $\delta$ is equal to. When an ever sharper rational reading really is needed, the same norm supplies it. Start from $1 + \delta$, whose norm is $-1$. By the multiplicativity in item 1, its successive powers $(1,1), (3,2), (7,5), (17,12), \dots$ have norms alternating between $-1$ and $+1$, so consecutive ratios $\frac{p}{q}$ always fall on opposite sides of $\sqrt{2}$, and the rational intervals they bound shrink at every step. [The Pell interval stream in Chapter 22](ch22-pell-interval-streams.md#sec-om-appd-pell-streams) begins with the first eight terms by hand, proves this contraction, gives the exact width at every level, and explains which real numbers such streams can represent. An element of norm $-1$ returns in the next extension field, where it is the generator $\varphi$ itself.

### 12.2.2 QPhi ($b = 1, c = 1$): Fibonacci Power Law, Cassini Norm, and Pentagonal Chebyshev Closure {#sec-ch12-qphi-fibonacci-pentagon}

Setting $b = 1$ and $c = 1$ (relation $\varphi^2 = \varphi + 1$, discriminant $\Delta = 5$, not a rational square) defines the golden field $\operatorname{QPhi} = \mathbb{Q}[\varphi]/(\varphi^2 - \varphi - 1)$, with conjugation $\overline{p + q\varphi} = (p + q) - q\varphi$ ($\bar{\varphi} = 1 - \varphi$) and norm $N(p, q) = p^2 + pq - q^2$. Three laws bridging number theory and pentagonal geometry fall out in three lines each:

1. **Universal Fibonacci power law**: With $F_0 = 0, F_1 = 1, F_{n+1} = F_n + F_{n-1}$, the base case reads $\varphi^1 = 0 + 1\cdot\varphi = F_0 + F_1\varphi$; assuming $\varphi^n = F_{n-1} + F_n\varphi$,

   $$
   \varphi^{n+1} \;=\; F_{n-1}\varphi + F_n(\varphi + 1) \;=\; F_n + (F_{n-1} + F_n)\varphi \;=\; F_n + F_{n+1}\varphi.
   $$

   Hence $\varphi^n = F_{n-1} + F_n\varphi$ holds universally for all $n \ge 1$.

2. **Universal Galois norm and Cassini's identity**: Since $N(\varphi) = N(0, 1) = -1$, norm multiplicativity immediately delivers

   $$
   N(\varphi^n) \;=\; N(\varphi)^n \;=\; (-1)^n \quad \Longrightarrow \quad F_{n-1}^2 + F_{n-1}F_n - F_n^2 \;=\; F_{n+1}F_{n-1} - F_n^2 \;=\; (-1)^n.
   $$

   Over the integer-coefficient ring $\mathbb{Z}[\varphi]$, two further frozen declarations cover this norm law. [`norm_pow`](lean:D5/S0/Carrier/NormPowers.D5.S0.Carrier.norm_pow) gives $N(x^n) = N(x)^n$ for every $x \in \mathbb{Z}[\varphi]$ and every natural number $n$. [`norm_phiUnit_zpow`](lean:D5/S0/Carrier/Powers/IntegerPowerNorm.D5.S0.Carrier.Powers.norm_phiUnit_zpow) extends the exponent to all integers $n$ and proves $N(\varphi^n) = (-1)^{\lvert n\rvert}$, where the negative power $\varphi^{-k}$ means the $k$-th power of $\varphi^{-1} = \varphi - 1$. For example, $\varphi^{-1} = (-1, 1)$ has norm $1 - 1 - 1 = -1$, and $\varphi^{-2} = (2, -1)$ has norm $4 - 2 - 1 = 1$. Both declarations have the strict-backend record `strict_omega.axioms: []`; their official records list `propext`. The declaration `phi_power_norm` in part 2 of the theorem below concerns `QPhi`, with rational coefficients and natural-number exponents, and stands alongside them.

3. **Trigonometry-free pentagonal Chebyshev closure**: Bypassing $\cos(\pi/5)$ and $\cos(2\pi/5)$ completely, factor the fifth first-kind Chebyshev polynomial $T_5(x) = 16x^5 - 20x^3 + 5x$ ([`fifth_square_factors`](lean:D5/S3/Algebra/ChebyshevOddFactors.fifth_square_factors), for $x$ in any commutative ring, with the axiom record `[]` in both backends):

   $$
   T_5(x) + 1 \;=\; (x + 1)(4x^2 - 2x - 1)^2, \qquad T_5(x) - 1 \;=\; (x - 1)(4x^2 + 2x - 1)^2.
   $$

   The square factors are not special to degree five. For every natural number $m$, with $U_{-1} = 0$, we have $T_{2m+1}(x) \pm 1 = (x \pm 1)\bigl(U_m(x) \mp U_{m-1}(x)\bigr)^2$ ([`odd_square_factors`](lean:D5/S3/Algebra/ChebyshevOddFactors.odd_square_factors), with the axiom record `[]` in both backends). The formulas above are the case $m = 2$.

   In `QPhi`, testing $x_1 := \frac{\varphi}{2}$ gives $4(\frac{\varphi}{2})^2 - 2(\frac{\varphi}{2}) - 1 = \varphi^2 - \varphi - 1 = 0$, immediately forcing $T_5(\varphi/2) = -1$, and hence $T_{10}(\varphi/2) = 2 T_5(\varphi/2)^2 - 1 = 1$. Likewise, testing $x_2 := \frac{\varphi - 1}{2}$ gives $4(\frac{\varphi - 1}{2})^2 + 2(\frac{\varphi - 1}{2}) - 1 = (\varphi^2 - 2\varphi + 1) + (\varphi - 1) - 1 = \varphi^2 - \varphi - 1 = 0$, proving $T_5\bigl(\frac{\varphi - 1}{2}\bigr) = 1$ with zero trigonometry.

The power law, the power norm law, and the three Chebyshev values among these golden laws are proved in D5 on the strict backend (`strict_omega.axioms: []`) across `OmegaQuadraticAndSchur` and `OmegaChebyshevHecke`:

::: {.theorem #thm-ch12-zero-axiom-qphi-fibonacci-pentagon title="Golden Field QPhi Fibonacci Powers, Norm Law, and Pentagonal Chebyshev Closure" lean="D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.phi_fibonacci D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.phi_power_norm D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.pentagonal_chebyshev"}
The cited D5 declarations record `strict_omega.axioms: []`. In the golden quadratic extension `QPhi` ($b = 1, c = 1$, relation $\varphi^2 = \varphi + 1$), the following three theorems hold:

1. **Fibonacci power law** (`phi_fibonacci`): for every natural number `n : Omega.Nat`, under `QuadPoly.Equivalent`,

   $$
   \varphi^{n+1} \;\equiv\; F_n + F_{n+1}\,\varphi.
   $$

2. **Power norm law** (`phi_power_norm`): for every natural number `n : Omega.Nat`, under `Omega.FiniteRatio.Equivalent`,

   $$
   N(\varphi^n) \;\equiv\; (-1)^n.
   $$

3. **Pentagonal first-kind Chebyshev closure** (`pentagonal_chebyshev`): under `QPhi.scalarRing.eqv`, simultaneously

   $$
   T_5\!\left(\frac{\varphi}{2}\right) \;\equiv\; -1, \qquad T_{10}\!\left(\frac{\varphi}{2}\right) \;\equiv\; 1, \qquad T_5\!\left(\frac{\varphi - 1}{2}\right) \;\equiv\; 1.
   $$

:::

::: {.proof}
Item 1 proceeds by induction on $n \in \mathbb{N}$: the base case reads $\varphi^1 = (0, 1) = (F_0, F_1)$, and multiplying $\varphi^{n+1} \equiv F_n + F_{n+1}\varphi$ by $\varphi$ using $\varphi^2 = \varphi + 1$ yields $F_{n+1} + (F_n + F_{n+1})\varphi = F_{n+1} + F_{n+2}\varphi$. Item 2 follows by induction from $N(\varphi^0) = 1$ and $N(\varphi) = -1$ via norm multiplicativity in [@thm-ch12-zero-axiom-quadpoly-qsqrt2]. Item 3 evaluates the first-kind Chebyshev recurrence directly in `QPhi.scalarRing` using $\varphi^2 = \varphi + 1$, stepping term by term to the fifth and tenth entries and certifying all three pentagonal identities with zero trigonometry. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch12-quadpoly-ledger title="Term-by-Term Pair Arithmetic Ledger for QSqrt2 and QPhi"}
Both fields reduce to crisp hand-checkable pair operations:

- **Inversion and CHSH check in `QSqrt2`**: For $(1, 1) = 1 + \delta$, we have $N(1, 1) = 1 - 2 = -1$, so $(1, 1)^{-1} = (-1, 1)$; checking $(1, 1)(-1, 1) = (-1 + 2, 1 - 1) = (1, 0)$. The CHSH sum is $S = (0, \frac{1}{2}) + (0, \frac{1}{2}) + (0, \frac{1}{2}) - (0, -\frac{1}{2}) = (0, 2)$, whose square is $(0, 2)(0, 2) = (2\cdot 4, 0) = (8, 0)$.
- **High powers and Chebyshev orbit in `QPhi`**: At $n = 12$, $F_{11} = 89$ and $F_{12} = 144$ give $\varphi^{12} = (89, 144)$, whose norm checks as $N(89, 144) = 89^2 + 89\cdot 144 - 144^2 = 7921 + 12816 - 20736 = 1 = (-1)^{12}$. Running $T_{k+1}(x) = 2x T_k(x) - T_{k-1}(x)$ at $x_1 = (0, \frac{1}{2})$ traces the exact half-decagon orbit

  $$
  T_0(x_1) = 1, \quad T_1(x_1) = \frac{\varphi}{2}, \quad T_2(x_1) = \frac{\varphi - 1}{2}, \quad T_3(x_1) = \frac{1 - \varphi}{2}, \quad T_4(x_1) = -\frac{\varphi}{2}, \quad T_5(x_1) = -1,
  $$

  where every value is a pair of rational coordinates, closing seamlessly back to $T_{10}(\varphi/2) = 1$ on the tenth beat.
:::

---

## 12.3 Rational Lagrange–Gram Identities and Schur Complement Positivity {#sec-ch12-lagrange-schur-positivity}

Having tamed quadratic irrationals, harmonic analysis and quantum bounds face one more foundational challenge: **how can we certify that a quadratic form or Gram matrix is positive semidefinite—and compute its exact minimum—without extracting irrational eigenvalues or appealing to compactness on $\mathbb{R}$?**

The answer resides in two razor-sharp rational algebraic identities: **sum-of-squares completion (Lagrange's identity)** and **block elimination (the Schur complement)**. Start with the clearest two-variable quadratic form: whenever $c > 0$, direct expansion verifies for arbitrary rational $a, b, c$ and variables $x, y$ that

$$
a x^2 + 2 b x y + c y^2 \;=\; \left(a - \frac{b^2}{c}\right)x^2 \;+\; c\!\left(y + \frac{b}{c}x\right)^2.
$$

This single line accomplishes two decisive tasks at once. First, it displays the quadratic form as a weighted sum of two squares, so **given $c > 0$, the form is positive semidefinite if and only if the rational inequality $S := a - b^2/c \ge 0$ holds, and positive definite if and only if $S > 0$**, without ever solving a characteristic polynomial. The other cases are settled too. When $c = 0$, the form is positive semidefinite if and only if $b = 0$ and $a \ge 0$. When $c < 0$, it is never positive semidefinite, and a positive definite form always has $c > 0$ ([`form_nonnegative_iff`](lean:D5/S3/LinearAlgebra/Matrix/ScalarSchurCriterion.form_nonnegative_iff), [`form_positive_iff`](lean:D5/S3/LinearAlgebra/Matrix/ScalarSchurCriterion.form_positive_iff)). The cases of positive semidefiniteness also merge into one condition without any denominator: $a \ge 0$, $c \ge 0$ and $b^2 \le ac$ ([`form_nonnegative_iff_coefficients`](lean:D5/S3/LinearAlgebra/Matrix/ScalarSchurCriterion.form_nonnegative_iff_coefficients); all three declarations have the axioms `[]` in the strict backend and `propext` in the official one). Second, because $c > 0$ and the squared term is nonnegative, minimizing over the internal variable $y$ for any fixed boundary value $x$ attains its unique global minimum at $y^* = -\frac{b}{c}x$, where the value equals the Schur complement form $S x^2 = (a - b^2/c)x^2$.

This entire rational positivity and minimization engine—spanning the Lagrange–Gram identity and Cauchy–Schwarz inequality for arbitrary finite rational coordinate sequences, nonzero-pivot scalar Schur completion, and positive-pivot global minimization—is proved directly over `Omega.FiniteRatio` in D5 on the strict backend (`strict_omega.axioms: []`):

::: {.theorem #thm-ch12-zero-axiom-lagrange-schur title="Rational Lagrange–Gram Identity, Cauchy–Schwarz Inequality, and Scalar Schur Minimum" lean="D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_lagrange_gram D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_min"}
The cited D5 declarations record `strict_omega.axioms: []`. The following four rational positivity and minimization theorems hold:

1. **Rational Lagrange–Gram identity** (`rational_lagrange_gram`): for any finite rational coordinate-pair sequence `xs : Sequence (CoordinatePair FiniteRatio)`, under `Omega.FiniteRatio.Equivalent`,

   $$
   \operatorname{gramDet}(\mathrm{xs}) \;\equiv\; \operatorname{minorSquares}(\mathrm{xs}),
   $$

   where $\operatorname{gramDet}(\mathrm{xs}) = \operatorname{sumU2}(\mathrm{xs})\cdot\operatorname{sumV2}(\mathrm{xs}) - (\operatorname{sumUV}(\mathrm{xs}))^2$ and $\operatorname{minorSquares}(\mathrm{xs})$ is the sum of squared two-coordinate minors $(u_i v_j - u_j v_i)^2$ ($i < j$).

2. **Rational Cauchy–Schwarz inequality** (`rational_cauchy_schwarz`): for any finite rational coordinate-pair sequence `xs : Sequence (CoordinatePair FiniteRatio)`, under `FiniteRatio.Le`,

   $$
   \bigl(\operatorname{sumUV}(\mathrm{xs})\bigr)^2 \;\le\; \operatorname{sumU2}(\mathrm{xs}) \cdot \operatorname{sumV2}(\mathrm{xs}).
   $$

3. **Nonzero-pivot rational Schur completion** (`rational_schur_complete`): for any finite rationals `a b c x y : Omega.FiniteRatio` with nonzero pivot (`c.num ≠ 0`, of either sign), under `Omega.FiniteRatio.Equivalent`,

   $$
   a x^2 + 2 b x y + c y^2 \;\equiv\; \left(a - \frac{b^2}{c}\right)x^2 \;+\; c\!\left(y + \frac{b}{c}x\right)^2.
   $$

4. **Positive-pivot attained global Schur minimum** (`rational_schur_min`): for any finite rationals `a b c x : Omega.FiniteRatio` with strictly positive pivot $0 < c$ (`FiniteRatio.zero.Lt c`), simultaneously:

   - for every `y : Omega.FiniteRatio`, $(a - b^2/c)x^2 \le a x^2 + 2 b x y + c y^2$ under `FiniteRatio.Le`;
   - at the explicit minimizer $y^* = -(b/c)x$ (`schurMinPoint b c x`), the quadratic form attains the Schur value under `Omega.FiniteRatio.Equivalent`: $a x^2 + 2 b x y^* + c (y^*)^2 \equiv (a - b^2/c)x^2$.
:::

::: {.proof}
Item 1 proceeds by structural induction on the finite sequence `xs`, verifying from the commutative-ring laws that adjoining a pair `(u, v)` increments `gramDet` by the sum of its squared $2 \times 2$ minors against all preceding pairs, with no division by $2$. Item 2 follows immediately because every square in `Omega.FiniteRatio` is nonnegative, forcing `minorSquares xs ≥ 0`. Item 3 expands the right-hand side using the rational inverse of the nonzero pivot $c$ and cancels $\pm (b^2/c)x^2$ under `Omega.FiniteRatio.Equivalent`. Item 4 uses $0 < c$ to certify $c(y + (b/c)x)^2 \ge 0$ for all `y`, establishing the global lower bound, and substitutes $y^* = -(b/c)x$ to annihilate the squared term and attain $(a - b^2/c)x^2$. The full proof is checked by the Lean kernel.
:::

The induction in item 1 uses only addition, subtraction, and multiplication. It never divides by $2$ and never compares sizes, so the coordinates need not be rational: [`ring_lagrange_gram`](lean:D5/S3/LinearAlgebra/Matrix/RingGramIdentity.ring_lagrange_gram) proves the same identity over every commutative ring, with the squared minors for $j < k$ again on the right (its axiom record is `[]` on both the strict and the official backend).

Coordinates of quantum states have imaginary parts. What should the identity look like then? Take $u = (1, \mathbf{i})$ and $v = (1, 1)$. Plain squaring gives $\sum_j u_j^2 = 1 - 1 = 0$, so a nonzero vector would have "length" zero; both sides of the identity equal $-2\mathbf{i}$, which is a true equation but carries no notion of size. Now use conjugation and the norm $N(a + b\mathbf{i}) = a^2 + b^2$. Both squared lengths are $2$, the norm of $\sum_j\overline{u_j}\,v_j = 1 - \mathbf{i}$ is $2$, and the defect is $2\cdot 2 - 2 = 2$. On the other side, the only minor is $1\cdot 1 - \mathbf{i}\cdot 1 = 1 - \mathbf{i}$, whose norm is also $2$. This is no coincidence:

::: {.theorem #thm-ch12-hermitian-lagrange-gram title="Lagrange–Gram Identity with Conjugation and Cauchy–Schwarz for Rational Complex Coordinates" lean="D5/S3/LinearAlgebra/Matrix/RingGramIdentity.ring_hermitian_lagrange_gram D5/S3/LinearAlgebra/Matrix/RingGramIdentity.rational_hermitian_cauchy_schwarz"}
Let $R$ be a commutative ring (`Omega.CommRingOps` with its ring laws, where equality is the ring's own equivalence relation compatible with the operations). Write the elements of $R[\mathbf{i}]/(\mathbf{i}^2 + 1)$ as $a + b\mathbf{i}$ with $a, b \in R$, and set $\overline{a + b\mathbf{i}} = a - b\mathbf{i}$ and $N(a + b\mathbf{i}) = a^2 + b^2 \in R$. For any finitely many pairs $(u_j, v_j)$ of such elements:

1. **Identity with conjugation** (`ring_hermitian_lagrange_gram`): in $R$,

   $$
   \Bigl(\sum_j N(u_j)\Bigr)\Bigl(\sum_j N(v_j)\Bigr) - N\Bigl(\sum_j \overline{u_j}\,v_j\Bigr) \;=\; \sum_{j<k} N(u_j v_k - u_k v_j).
   $$

2. **Cauchy–Schwarz for rational complex coordinates** (`rational_hermitian_cauchy_schwarz`): when $R$ is the rationals (`Omega.FiniteRatio`), under `FiniteRatio.Le`,

   $$
   N\Bigl(\sum_j \overline{u_j}\,v_j\Bigr) \;\le\; \Bigl(\sum_j N(u_j)\Bigr)\Bigl(\sum_j N(v_j)\Bigr).
   $$

:::

::: {.proof}
Item 1 is an induction on the sequence with real and imaginary parts expanded separately: each new pair of coordinates adds the same minor norms to both sides. For item 2, the right-hand side of item 1 is a sum of squares of rationals and hence nonnegative. The full proof is checked by the Lean kernel.
:::

Both declarations record `[]` as their axioms on the strict backend; on the official backend item 1 also records `[]`, and item 2 records `propext`. When every imaginary part is zero, item 1 is the identity [`ring_lagrange_gram`](lean:D5/S3/LinearAlgebra/Matrix/RingGramIdentity.ring_lagrange_gram) above, valid over every commutative ring, and item 2 is item 2 of the previous theorem. For rational $a, b$, $a^2 + b^2 = 0$ happens only when $a = b = 0$, so equality holds in item 2 if and only if every minor $u_j v_k - u_k v_j$ vanishes, that is, exactly when $u$ and $v$ are linearly dependent (manual derivation). When every imaginary part is zero, Lean verifies the same equality criterion ([`equality_iff_minors_vanish`](lean:D5/S3/LinearAlgebra/Matrix/CauchySchwarzEquality.equality_iff_minors_vanish), [`equality_iff_dependent`](lean:D5/S3/LinearAlgebra/Matrix/CauchySchwarzEquality.equality_iff_dependent), with axioms `[]` in the strict backend and `propext` in the official one).

Schur completion can likewise eliminate several internal coordinates at once. With one boundary variable $x$ and two internal coordinates, direct expansion confirms

$$
2x^2 + 2xy_1 + \frac{3}{2}y_1^2 + 2xy_2 + 3y_2^2 \;=\; x^2 + \frac{3}{2}\!\left(y_1 + \frac{2}{3}x\right)^2 + 3\!\left(y_2 + \frac{1}{3}x\right)^2,
$$

where the boundary coefficient is $2 - \frac{1}{3/2} - \frac{1}{3} = 1$: each internal coordinate subtracts its own share $b_k^2/c_k$, independently of the others. Replace the second pivot $3$ by $-3$ and the completion still holds, with boundary coefficient $2 - \frac{2}{3} + \frac{1}{3} = \frac{5}{3}$, but the remainder now contains $-3(y_2 - \frac{1}{3}x)^2$ and the form is unbounded below along $y_2$. So completing the square needs only nonzero pivots; a minimum needs positive ones. The boundary side can be a vector as well:

::: {.theorem #thm-ch12-diagonal-block-schur-completion title="Rational Schur Completion for a Diagonal Internal Block" lean="D5/S3/LinearAlgebra/Matrix/RationalSchurMinimum.vector_schur_completion"}
Let $n$ be a natural number, $x = (x_0, \dots, x_{n-1})$ a rational vector, and $a$ any rational number. Index finitely many internal coordinates by $k$. The $k$-th has an arbitrary rational coordinate $y_k$, arbitrary rational couplings $B_{ik}$ ($0 \le i < n$), and a nonzero rational pivot $c_k$ of either sign; set $\beta_k := \sum_{i<n} B_{ik}x_i$. Then, under `Omega.FiniteRatio.Equivalent`,

$$
a + \sum_k \bigl(2\beta_k y_k + c_k y_k^2\bigr) \;\equiv\; \Bigl(a - \sum_k \frac{\beta_k^2}{c_k}\Bigr) + \sum_k c_k\!\left(y_k + \frac{\beta_k}{c_k}\right)^2.
$$

:::

::: {.proof}
Complete each square separately, $2\beta_k y_k + c_k y_k^2 = c_k(y_k + \beta_k/c_k)^2 - \beta_k^2/c_k$, and sum over $k$. The full proof is checked by the Lean kernel.
:::

For a single boundary variable $x$, [`diagonal_schur_completion`](lean:D5/S3/LinearAlgebra/Matrix/RationalSchurMinimum.diagonal_schur_completion) writes this as $ax^2 + \sum_k(2b_k x y_k + c_k y_k^2) = \bigl(a - \sum_k b_k^2/c_k\bigr)x^2 + \sum_k c_k\bigl(y_k + (b_k/c_k)x\bigr)^2$; the example above is $a = 2$, $b = (1, 1)$, $c = (\frac{3}{2}, 3)$. If every pivot is positive, the remainder is nonnegative and vanishes at $y_k = -\beta_k/c_k$, so the minimum is $a - \sum_k\beta_k^2/c_k$. This corollary, together with the point that attains the minimum, is also frozen as [`vector_schur_minimum`](lean:D5/S3/LinearAlgebra/Matrix/RationalSchurMinimum.vector_schur_minimum), and in the form with one boundary variable as [`diagonal_schur_minimum`](lean:D5/S3/LinearAlgebra/Matrix/RationalSchurMinimum.diagonal_schur_minimum). All four declarations record `[]` as their axioms on the strict backend and `propext` on the official backend.

With $a = x^\top A x$ for a rational symmetric matrix $A$ and $C = \operatorname{diag}(c_k)$, the first term on the right is $x^\top(A - BC^{-1}B^\top)x$. If the internal coordinates are coupled to one another, the internal block is a general rational symmetric matrix $C$. Provided $C$ is invertible, symmetric elimination finds an invertible rational change of the variables $y$ that brings $C$ to diagonal form with every pivot nonzero, which leads back to this case (both manual derivations). When $C$ is singular, its diagonal form must contain a zero pivot. The theorem above does not cover that case, and a completion of this kind may not exist at all: the form $(y_1 + y_2)^2 + 2xy_1$ has internal block $\bigl(\begin{smallmatrix} 1 & 1 \\ 1 & 1 \end{smallmatrix}\bigr)$, and along $y_1 = t$, $y_2 = -t$ it equals $2xt$, so for $x \neq 0$ it has neither a lower bound nor a stationary point in $y$ (manual derivation).

Alongside this zero-axiom core, the classical real and complex shadow layer provides the corresponding Lean-verified theorems over arbitrary finite index sets and block complex matrices. First, the real Lagrange–Gram identity displays the Cauchy–Schwarz defect explicitly as a double sum of wedge squares:

::: {.theorem #thm-ch12-lagrange-gram title="Lagrange–Gram Sum-of-Squares Identity" lean="D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity"}
Let $\iota$ be any index type, $s \subseteq \iota$ a finite subset, and $u, v : \iota \to \mathbb{R}$ real-valued functions. Then the Cauchy–Schwarz defect equals the manifestly nonnegative sum of squares

$$
\left(\sum_{i \in s} u_i^2\right)\left(\sum_{i \in s} v_i^2\right) - \left(\sum_{i \in s} u_i v_i\right)^2 \;=\; \frac{1}{2}\sum_{i \in s}\sum_{j \in s} (u_i v_j - u_j v_i)^2.
$$

:::

::: {.proof}
Expand $(u_i v_j - u_j v_i)^2 = u_i^2 v_j^2 + u_j^2 v_i^2 - 2 u_i v_i u_j v_j$ inside the double sum over $s \times s$. Swapping summation indices gives $\sum_{i,j} u_j^2 v_i^2 = \sum_{i,j} u_i^2 v_j^2$, so the double sum equals $2(\sum_i u_i^2)(\sum_j v_j^2) - 2(\sum_i u_i v_i)^2$; dividing by $2$ completes the identity. The full proof is checked by the Lean kernel.
:::

This identity also follows from the commutative-ring version above by taking real coordinates: the sum over all ordered pairs is twice the sum over $i < j$, hence the factor $\frac{1}{2}$ (manual derivation).

Extended to complex matrices of any finite dimension, with an internal block that need not be diagonal, this completion of squares becomes the block Schur minimum theorem. The same structure governs the rational Schur innovation and the observer memory-window split in [Chapter 17](ch17-observer-universe-and-single-gradient.md), where the squared norm left after subtracting an orthogonal projection is exactly the result of minimizing over the subspace projected onto (manual derivation). Splitting a state vector into an external boundary block $x$ and an internal block $y$, whenever the internal block $C$ is positive definite, minimizing over all internal choices $y$ collapses exactly onto the boundary Schur complement $S = A - B C^{-1} B^{\mathsf{H}}$.

::: {.theorem #thm-ch12-schur-minimum title="Block Schur Complement Quadratic Form as Exact Minimum" lean="D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least"}
Let $m, n$ be finite index types, $A \in M_m(\mathbb{C})$ a Hermitian matrix, $B \in M_{m \times n}(\mathbb{C})$ any complex matrix, and $C \in M_n(\mathbb{C})$ a positive definite matrix. Set $S := A - B C^{-1} B^{\mathsf{H}}$. Then for every boundary vector $x \in \mathbb{C}^m$, the Schur complement value $x^* S x$ is the exact least element (`IsLeast`—attained in the range and bounding every element from below) of the set of values

$$
\left\{\, \begin{pmatrix} x \\ y \end{pmatrix}^* \begin{pmatrix} A & B \\ B^{\mathsf{H}} & C \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} \;\Bigg|\; y \in \mathbb{C}^n \,\right\}
$$

as $y$ ranges over $\mathbb{C}^n$.
:::

::: {.proof}
Because $C$ is positive definite, it is Hermitian and invertible. Completing the square on the block quadratic form gives the exact algebraic decomposition

$$
\begin{pmatrix} x \\ y \end{pmatrix}^* \begin{pmatrix} A & B \\ B^{\mathsf{H}} & C \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} \;=\; x^* (A - B C^{-1} B^{\mathsf{H}}) x \;+\; (C^{-1} B^{\mathsf{H}} x + y)^*\,C\,(C^{-1} B^{\mathsf{H}} x + y).
$$

Evaluating at $y^* = -C^{-1} B^{\mathsf{H}} x$ annihilates the second term, showing $x^* S x$ lies in the range; for every $y \in \mathbb{C}^n$, positivity of $C$ guarantees the second term is nonnegative, bounding all values below by $x^* S x$. The full proof is checked by the Lean kernel.
:::

The minimizer is also unique (manual derivation): since $C$ is positive definite, the remainder vanishes only when $C^{-1} B^{\mathsf{H}} x + y = 0$, so the minimum is attained at the single point $y^* = -C^{-1} B^{\mathsf{H}} x$. When all the data are rational and $C$ is a positive diagonal matrix, the completion and the minimum used here are proved with zero axioms on the strict backend by [@thm-ch12-diagonal-block-schur-completion] and the declarations cited after it.

::: {.example #ex-ch12-schur-worked title="Worked Rational Block Schur Elimination: $A = 2,\; B = 1,\; C = 3/2$"}
Consider the symmetric rational block matrix $K = \begin{pmatrix} A & B \\ B^\top & C \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 3/2 \end{pmatrix}$ with positive internal block $C = \frac{3}{2} > 0$. Pure rational arithmetic performs exact elimination:

1. **Exact rational Schur complement**: Since $C^{-1} = \frac{2}{3}$,

   $$
   S \;=\; A - B C^{-1} B^\top \;=\; 2 - 1 \cdot \frac{2}{3} \cdot 1 \;=\; \frac{4}{3} \;>\; 0.
   $$

2. **Exact internal minimizer and completion of the square**: $y^* = -C^{-1} B^\top x = -\frac{2}{3}x$, and

   $$
   2x^2 + 2xy + \frac{3}{2}y^2 \;=\; \frac{4}{3}x^2 \;+\; \frac{3}{2}\!\left(y + \frac{2}{3}x\right)^2.
   $$

3. **Determinant and positivity verification**: $\det K = AC - B^2 = 2 \cdot \frac{3}{2} - 1^2 = 2 = \frac{3}{2} \cdot \frac{4}{3} = C \cdot S > 0$. Both positivity and the exact minimum are certified in pure fractions without ever touching the irrational eigenvalues $\lambda_{\pm} = \frac{7 \pm \sqrt{17}}{4}$.
:::

The figure below pairs both zero-axiom rational tools on a single plate: the left panel traces the Fibonacci powers $\varphi^1$ through $\varphi^7$ on the coefficient lattice of `QPhi` and records the pentagonal Chebyshev closure $T_5(\varphi/2) = -1$; the right panel sets $x = 1$ and charts the parabolic valley of $2x^2 + 2xy + \frac{3}{2}y^2$ over the internal variable $y$, pinning its exact rational Schur complement minimum $S = \frac{4}{3}$ at $y^* = -\frac{2}{3}x$.

::: {.figure src="ch12-quadext-schur-valley"}
**Quadratic extension `QPhi` and the rational Schur complement valley.** The left panel joins $\varphi^1$ through $\varphi^7$ by a cyan path on the coefficient lattice $(p, q)$ of `QPhi`, and states below it the Fibonacci power law $\varphi^n = F_{n-1} + F_n\varphi$ and the trigonometry-free pentagonal closure $T_5(\varphi/2) = -1$ ([@thm-ch12-zero-axiom-qphi-fibonacci-pentagon], [@ex-ch12-quadpoly-ledger]). The right panel plots the parabolic cross-section over $y$ for the worked block matrix $A = 2,\; B = 1,\; C = \frac{3}{2}$ at $x = 1$, pinpointing the unique elimination point $y^* = -\frac{2}{3}x$ and the exact rational Schur valley floor $S = \frac{4}{3}$ ([@thm-ch12-zero-axiom-lagrange-schur], [@ex-ch12-schur-worked]).
:::

---

## 12.4 Gram Realizability, Isometry Rigidity, and the Bridge to Volume V {#sec-ch12-gram-realizability-and-isometry}

Rational sums of squares and Schur complements deliver **computable certificates** of positivity. In the Hilbert-space and geometric shadow layer, positivity of a bounded operator characterizes Gram factorization. Rigidity of a global isometry, in turn, comes from a permutation preserving every inner product of a spanning family. Two final Lean-verified theorems anchor this structural bridge at the close of Volume IV.

::: {.theorem #thm-ch12-gram-realizability title="Gram Factorization Equivalence for Positive Operators" lean="D5/S3/QuantumBounds/GramRealizability.gram_realizability"}
Let $V$ be a complex Hilbert space and $Q : V \to_L V$ a continuous linear operator. Then $Q$ is positive ($0 \le Q$) if and only if there exists a continuous linear operator $O : V \to_L V$ satisfying both the adjoint-square factorization $Q = O^\dagger O$ and the Gram pairing identity

$$
\forall x, y \in V, \qquad \langle Q x, y\rangle \;=\; \langle O x, O y\rangle.
$$

:::

::: {.proof}
In the forward direction, the continuous functional calculus supplies the canonical positive square root $O := \sqrt{Q}$, which is self-adjoint ($O^\dagger = O$) and satisfies $O^2 = Q$; hence $Q = O^\dagger O$, and the adjoint relation immediately yields $\langle Qx, y\rangle = \langle O^\dagger O x, y\rangle = \langle Ox, Oy\rangle$. Conversely, every operator of the form $O^\dagger O$ is manifestly positive, so $0 \le Q$. The full proof is checked by the Lean kernel.
:::

Whenever a permutation of a spanning family preserves all pairwise Gram inner products, that purely combinatorial invariance extends uniquely to a global linear isometry, leaving zero hidden degrees of freedom.

::: {.theorem #thm-ch12-gram-isometry-extension title="Unique Global Isometry Extension of Gram-Preserving Permutations" lean="D5/S3/Quantum/AURICOmega/GramIsometryExtension.existsUnique_linearIsometryEquiv_of_gram_preserving"}
Let $E$ be a real inner product space and $\varphi : \iota \to E$ a spanning family ($\operatorname{span}_{\mathbb{R}}(\operatorname{range}\varphi) = E$). If a permutation $\sigma \in \operatorname{Perm}(\iota)$ preserves all pairwise Gram inner products,

$$
\forall a, b \in \iota, \qquad \langle \varphi(\sigma a), \varphi(\sigma b)\rangle_{\mathbb{R}} \;=\; \langle \varphi a, \varphi b\rangle_{\mathbb{R}},
$$

then there exists a unique linear isometry equivalence $U : E \simeq_{\mathrm{li}} E$ satisfying $U(\varphi a) = \varphi(\sigma a)$ for all $a \in \iota$.
:::

::: {.proof}
For every finitely supported coefficient tuple $c$, bilinearity gives $\bigl\lVert \sum_a c_a \varphi(\sigma a)\bigr\rVert^2 = \sum_{a,b} c_a c_b \langle \varphi(\sigma a), \varphi(\sigma b)\rangle_{\mathbb{R}} = \sum_{a,b} c_a c_b \langle \varphi a, \varphi b\rangle_{\mathbb{R}} = \bigl\lVert \sum_a c_a \varphi a\bigr\rVert^2$. Thus the assignment $\sum_a c_a \varphi a \mapsto \sum_a c_a \varphi(\sigma a)$ is independent of representation and strictly norm-preserving. Because $\varphi$ spans $E$ and $\sigma$ is bijective, the induced linear isometry is surjective, yielding $U$; uniqueness follows immediately because two linear maps agreeing on the spanning range of $\varphi$ coincide on all of $E$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch12-rational-sos-vs-real-shadow title="Rational Positivity on the Strict Backend and the Hilbert Shadow"}
Observe the exact architectural division across all nine frozen theorem groups in this chapter. Among the frozen D5 results using `OmegaInit` and `OmegaMath` (`strict_omega.axioms: []`), [@thm-ch12-zero-axiom-quadpoly-qsqrt2], [@thm-ch12-zero-axiom-qphi-fibonacci-pentagon], [@thm-ch12-zero-axiom-lagrange-schur], [@thm-ch12-hermitian-lagrange-gram], and [@thm-ch12-diagonal-block-schur-completion] establish quadratic norm multiplicativity, exact inversion, the `QSqrt2` and `QPhi` spinor/squared-Bell/Fibonacci/pentagonal Chebyshev identities, the Lagrange–Gram identity with and without conjugation, Cauchy–Schwarz, and Schur completion and minimization for a diagonal internal block directly in finite pair and rational arithmetic (over any commutative ring for the Lagrange–Gram identities) with no real completeness and no eigenvalues. On the classical real and complex shadow layer, [@thm-ch12-lagrange-gram] and [@thm-ch12-schur-minimum] provide the parallel real-sum and arbitrary finite-dimensional complex block-matrix versions. If a rational certificate establishes positivity of a bounded operator $Q$ on a complex Hilbert space, [@thm-ch12-gram-realizability] yields $Q=O^\dagger O$. In a real inner product space, [@thm-ch12-gram-isometry-extension] gives a unique global linear isometry extending a specified permutation of a spanning family that preserves every pairwise Gram inner product.
:::

A hand calculation shows what each hypothesis does. In $\mathbb{R}^2$, $e_1,2e_2$ span the plane and have positive definite Gram matrix $\operatorname{diag}(1,4)$. Swapping them sends a vector of norm $1$ to a vector of norm $2$, so no isometry extends the swap. For the family consisting of $e_1$ alone, the identity permutation preserves its inner product, but both the identity and reflection across the $e_1$-axis extend it. Uniqueness can fail when the family does not span.

::: {.film src="a-root-as-a-pair"}
**One rule, $\alpha^2 = b\alpha + c$, turns a square root into a pair of fractions, and sums of squares turn positivity into a hand-checkable certificate (2 min 44 s).** A cyan pair $(p, q)$ reads as $p + q\alpha$, and multiplying pairs only expands and applies the amber rule; the conjugate $(p + bq, -q)$ cancels the $\alpha$-part and leaves the norm $N = p^2 + bpq - cq^2$, and in `QSqrt2` the inverse $(1, 1)^{-1} = (-1, 1)$ is checked by hand. On the spinor plane the unit spinor $u = \frac{\delta}{2}(1 + \mathbf{i})$ turns $45^\circ$ per beat, $u^2 = \mathbf{i}$, $u^4 = -1$, $u^8 = 1$, while the small adjoint dial turns through $720^\circ$; the `QPhi` ladder lists $\varphi^n = (F_{n-1}, F_n)$ up to $\varphi^{12} = (89, 144)$ with norms alternating $-1$, $+1$; and the Chebyshev recurrence run at $\varphi/2$ lands $T_5 = -1$ and $T_{10} = 1$ on the corners of a regular decagon (violet PICTURE tag: the points are placed using $\varphi \approx 1.618$ only). The pairs $(1, 2), (3, 1), (2, 5)$ then give a Gram determinant $420 - 225 = 195$ equal to the sum of the squares of the magenta signed areas $-5, 1, 13$, and two hand counterexamples, $e_1, 2e_2$ and $e_1$ alone, show what each hypothesis of isometry extension does. The green tags refer, in order, to the exact inversion and eight-beat closure of [@thm-ch12-zero-axiom-quadpoly-qsqrt2], the power norm law and pentagonal Chebyshev closure of [@thm-ch12-zero-axiom-qphi-fibonacci-pentagon], the rational Lagrange–Gram identity of [@thm-ch12-zero-axiom-lagrange-schur], and, on the classical real shadow, [@thm-ch12-gram-isometry-extension]; every number under the cyan NUM tag is exact arithmetic done on screen, not a proof.
:::

In the interactive laboratory card below, explore the three algebraic constructions of this chapter in one place: step the unit $90^\circ$ spinor in `QSqrt2` around its eight-beat cycle $u_{90}^8 = 1$ and verify the floating-point-free squared CHSH Bell value $S_{\mathrm{CHSH}}^2 = (2\delta)^2 = 8$ ([@thm-ch12-zero-axiom-quadpoly-qsqrt2]); advance Fibonacci powers $\varphi^{n+1} = F_n + F_{n+1}\varphi$ and the decagonal Chebyshev orbit in `QPhi` to watch $T_5(\varphi/2) = -1$ close without trigonometry ([@thm-ch12-zero-axiom-qphi-fibonacci-pentagon]); and slide the internal variable $y$ along the rational Schur valley to confirm that the exact floor $S = \frac{4}{3}$ is attained at $y^* = -\frac{2}{3}x$ ([@thm-ch12-zero-axiom-lagrange-schur], [@thm-ch12-schur-minimum]).

::: {.viz src="dfinite-algebraic-schur-lab" preset="quadratic-ext-and-schur" height="520"}
**Quadratic extensions and rational Schur valley card (`quadratic-ext-and-schur`).** Switch between the `QSqrt2` and `QPhi` ordered-pair fields to step through the eight-beat right-angle spinor $u_{90}^8 = 1$ and squared CHSH Bell value $S_{\mathrm{CHSH}}^2 = (2\delta)^2 = 8$ ([@thm-ch12-zero-axiom-quadpoly-qsqrt2]), trace Fibonacci powers alongside the pentagonal Chebyshev closure $T_5(\varphi/2) = -1$ ([@thm-ch12-zero-axiom-qphi-fibonacci-pentagon]), and drag the internal probe $y$ along $2x^2 + 2xy + \frac{3}{2}y^2$ to lock onto the exact rational Schur valley floor $S = \frac{4}{3}$ at $y^* = -\frac{2}{3}x$ ([@thm-ch12-zero-axiom-lagrange-schur], [@ex-ch12-schur-worked]).
:::

Volume IV—rational harmonic analysis on the three-sphere—now stands complete. From the Peter–Weyl spin shells and even-degree Chebyshev kernels $E_n(\kappa)$ of [Chapter 10](ch10-peter-weyl-rational-spin-shells.md), through the $\pi$-free factorial Haar expectation and zero-error character orthonormality of [Chapter 11](ch11-pi-free-haar-integration.md), to the zero-axiom quadratic extensions `QuadPoly(b, c)` and rational Lagrange–Schur positivity certificates of this chapter, the full toolkit of non-abelian rational spectral theory is forged. Volume V ([Chapter 13](ch13-computable-arithmetic-horizon.md)–[Chapter 15](ch15-rational-hecke-ramanujan-spectrum.md)) now turns this toolkit directly onto prime arithmetic, the Hurwitz quaternion free group $F_3$, and the complex-free Hecke–Ramanujan rational positive-semidefinite criterion with the norm-$5$ spectral gap.
