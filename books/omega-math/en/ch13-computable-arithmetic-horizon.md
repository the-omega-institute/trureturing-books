# Chapter 13 Euclid Prime Escape, Finite Continued Fractions, and Quarter-Depth Budgets

Having constructed rational harmonic analysis on the three-sphere across Volume IV — from the integer-coefficient Chebyshev character kernels of [Chapter 10](ch10-peter-weyl-rational-spin-shells.md) and the $\pi$-free factorial Haar integral of [Chapter 11](ch11-pi-free-haar-integration.md) to the zero-axiom quadratic extensions and rational Schur positivity of [Chapter 12](ch12-algebraic-extensions-and-schur-positivity.md) — we now enter Volume V: **Adelic Arithmetic and Rational Hecke–Riemann Spectral Theory**.

Classical number theory routinely begins from a Platonic premise: that the natural numbers $\mathbb{N}$ form a completed infinite totality and that the primes $\mathbb{P}$ sit already laid out along an infinite number line. Analytic number theory then layers on the real completion $\mathbb{R}$, infinite limits, and the transcendental logarithm $\ln x$. In zero-axiom rational mathematics without infinity or transcendentals (`OmegaMath`), we face a foundational challenge before touching a single spectrum: **if we reject completed infinities, limits, and transcendental functions, can the three workhorses of arithmetic — the inexhaustibility of primes, finite continued-fraction approximation of rationals, and geometric error-decay budgets — be rebuilt entirely as finite, terminating, executable integer constructions?**

This chapter delivers three affirmative answers and anchors all core integer pillars in D5 on the strict backend (`strict_omega.axioms: []`). First, we formalize Bézout's identity and the **Euclid Prime-Escape theorem** with literal zero axioms, replacing the static claim of infinitely many primes with a constructive proof that every finite natural-number list of positive product carries a blind-spot witness $N_S = 1 + \prod S$ birthing a fresh prime outside the list; Section 13.2 also gives a diagonal escape that does not require a finite table: when rows and columns share one index type and the values admit a transformation without fixed points, some row is always missing. Second, we anchor the **Euler–Wallis convergent determinant** and automatic convergent coprimality in zero axioms, together with the reduced-denominator formula, the logarithmic bound on convergent length, and executable prime-factor order stripping in decidable monoids. Third, we certify the **quarter-depth integer budget inequality** in literal zero axioms and set it beside the parallel classical integer theorem in Layer-2 `Mathlib`, from which the error bound for real majorants follows without limits.

## 13.1 From Completed Infinite Sets to the Computable Arithmetic Horizon

An observer inside a finite computational horizon holds only finite integer tables and finite arithmetic loops. Traditional textbooks often frame Euclid's proof by contradiction: suppose only finitely many primes exist, derive an absurdity, and conclude that $\mathbb{P}$ is an infinite set. Within bare inductive type theory, turning a constructive procedure into a proof by contradiction hides the real engine beneath an unnecessary classical detour.

From a zero-axiom standpoint, arithmetic is governed not by completed infinities but by **computable closure and escape rules**. For any natural numbers $a, b$ with $b > 0$, **Euclidean division** terminates in at most $a$ bounded steps and outputs unique quotient $q$ and remainder $r$ satisfying

$$
a = q b + r, \qquad 0 \le r < b.
$$

Iterating the Euclidean step $(a, b) \mapsto (b, a \bmod b)$ produces a strictly decreasing sequence of remainders that reaches $0$ in finitely many steps, yielding $\gcd(a, b)$ (with $\gcd(0, 0) = 0$). Back-substituting the quotients along that finite trace yields the following **zero-axiom Bézout identity**, checked in D5 on the strict backend (`strict_omega.axioms: []`):

::: {.theorem #thm-ch13-bezout-identity title="Natural-Number Bézout Identity" lean="D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.bezout_identity"}
The cited D5 declarations record `strict_omega.axioms: []`. For all natural numbers $a, b \in \mathbb{N}$ (`Omega.Nat`, including zero inputs), there exist signed integers $x, y \in \mathbb{Z}$ (`Omega.Int`) satisfying

$$
a x + b y = \gcd(a, b).
$$

:::

::: {.proof}
The proof proceeds by strong induction on the second argument $b$. In the base case $b = 0$, we have $\gcd(a, 0) = a$ and the choice $(x, y) = (1, 0)$ satisfies $a \cdot 1 + 0 \cdot 0 = a$. When $b > 0$, Euclidean division yields $a = q b + r$ with $0 \le r < b$ and $\gcd(a, b) = \gcd(b, r)$. Applying the inductive hypothesis to the strictly smaller remainder $r < b$ produces integers $x', y'$ with $b x' + r y' = \gcd(b, r)$. Substituting $r = a - q b$ gives $a y' + b (x' - q y') = \gcd(a, b)$, so setting $x = y'$ and $y = x' - q y'$ completes the zero-axiom construction. The full proof is checked by the Lean kernel.
:::

Euclidean division together with [@thm-ch13-bezout-identity] already unlocks the core of elementary arithmetic: whenever a prime $p$ divides a product $a b$ and $p \nmid a$, we have $\gcd(p, a) = 1$, and multiplying $p x + a y = 1$ by $b$ yields $p (b x) + (a b) y = b$, forcing $p \mid b$ (Euclid's lemma, proved purely constructively with no completed infinity or choice). This property characterizes the primes exactly: a natural number $p$ is prime if and only if $p > 1$ and, for all natural numbers $a$ and $b$, $p \mid ab$ implies $p \mid a$ or $p \mid b$ (frozen declaration [`prime_iff_dvd_mul`](lean:D5/S3/Arith/EuclideanDivision/PrimeCharacterization.prime_iff_dvd_mul)). More factors change nothing: a prime divides the product of a finite list if and only if it divides one of the entries (frozen declaration [`prime_dvd_prod_iff`](lean:D5/S3/Arith/EuclideanDivision/PrimeCharacterization.prime_dvd_prod_iff)). The prime found by [@thm-ch13-euclid-prime-escape] divides the product plus one, so it does not divide the product, and hence it is not only absent from the list but divides none of its entries. Both declarations use only `OmegaInit` and `OmegaMath` on the strict backend with the axiom record `[]`; the official backend records `propext`.

The same identity also reassembles a number from its remainders under coprime moduli. For example, $210$ and $13$ are coprime, and the certificate $210\cdot7-13\cdot113=1$ shows that $1470=210\cdot7$ leaves remainder $1$ on division by $13$, while it is plainly divisible by $2,3,5,7$: it is a switch that responds only to the modulus $13$. Five such switches split addition, subtraction and multiplication modulo $2730=2\cdot3\cdot5\cdot7\cdot13$ into five residue channels that pass no carries to one another. Euclidean division then cuts larger numbers, on demand, into base-$2730$ limbs, and each such cutting stops after finitely many steps. For the full hand computation and its costs, see [Chapter 21](ch21-crt-2730-and-limb-streams.md#sec-om-appd-crt-2730).

## 13.2 Euclidean Division, Bézout's Identity, and the Euclid Prime-Escape Mechanism

Restoring Euclid's ancient argument from contradiction back to an explicit algorithm yields the first dynamical law of the arithmetic horizon: **every finite list of positive natural numbers — in particular, every finite prime list — leaves a common blind spot, and stepping into that blind spot deterministically generates a new prime outside the list within a bounded search.**

::: {.definition #def-ch13-euclid-escape-witness title="Euclid Prime-Escape Witness and Smallest Prime Divisor Search"}
For any finite list of natural numbers $S = [a_1, a_2, \dots, a_k]$ (including the empty list $S = []$, with empty product $1$; every finite prime list satisfies $\prod S > 0$), define its **Euclid product-plus-one witness** by

$$
N_S := 1 + \prod_{a \in S} a \;\ge\; 2 \qquad \bigl(\text{whenever } \prod S > 0\bigr).
$$

For every integer $n \ge 2$, define the **bounded smallest prime divisor operator** $\operatorname{minPrimeDiv}(n)$ as the least divisor of $n$ in the finite range $\{2, 3, \dots, n\}$:

$$
\operatorname{minPrimeDiv}(n) := \min\{\, d \in \{2, 3, \dots, n\} : d \mid n \,\}.
$$

:::

This construction needs no non-constructive existence principle, and its full prime-escape law is formally anchored in D5 on the strict backend (`strict_omega.axioms: []`):

::: {.theorem #thm-ch13-euclid-prime-escape title="Euclid Prime-Escape Theorem" lean="D5/S3/Arith/EuclideanDivision/EscapeAndDepth.prime_escape_iff_prod_pos"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. Let $s$ be any finite natural-number list (`s : NatList`; its entries may be any natural numbers, and the empty list has product $1$). Then a prime that divides $s.\mathrm{prod} + 1$ and is absent from the list exists if and only if the product of the list is positive:

$$
\Bigl(\exists\, p \in \mathbb{N},\;\; \operatorname{IsPrime}(p) \;\wedge\; p \mid (s.\mathrm{prod} + 1) \;\wedge\; p \notin s\Bigr) \iff 0 < s.\mathrm{prod}.
$$

:::

::: {.proof}
From left to right, if $s.\mathrm{prod} = 0$ then $s.\mathrm{prod} + 1 = 1$, whose only divisor is $1$; a prime is greater than $1$, so no such $p$ exists. From right to left, $0 < s.\mathrm{prod}$ gives $s.\mathrm{prod} \ge 1$, so the witness $N_s := s.\mathrm{prod} + 1$ satisfies $N_s \ge 2$. Within the finite range $\{2, \dots, N_s\}$, $N_s$ divides itself, so bounded smallest-divisor search returns a least divisor $p$ with $2 \le p \le N_s$ and $p \mid N_s$. Any proper divisor $1 < a < p$ of $p$ would divide $N_s$ by transitivity, contradicting minimality; hence $\operatorname{IsPrime}(p)$ holds. For escape, if $p \in s$ then $p \mid s.\mathrm{prod}$; combined with $p \mid (s.\mathrm{prod} + 1)$ this forces $p \mid 1$ (mirrored arithmetically by remainder $1$ and the Bézout certificate $1 \cdot N_s - M_p \cdot p = 1$), contradicting primality ($p \ge 2$). Therefore $p \notin s$. The full proof is checked by the Lean kernel.
:::

One classic misconception must be guarded against: **the witness $N_S$ itself need not be prime.** [@thm-ch13-euclid-prime-escape] guarantees that $N_S$ possesses a prime divisor outside $S$ (such as the bounded smallest divisor $q = \operatorname{minPrimeDiv}(N_S)$), not that $N_S$ stays indivisible. Nor can the positive-product hypothesis be dropped: if the list contains $0$, the witness is $1$ and has no prime divisor, which is the left-to-right half of the theorem. The worked ledger below exhibits the exact threshold where $N_S$ first splits.

::: {.example #ex-ch13-euclid-escape-chain title="Worked Constructive Prime-Escape Chain: From Empty List to 30031 = 59 × 509"}
Starting from the empty list, compute $N_S$, its remainder modulo every $p \in S$, and its smallest prime divisor $q = \operatorname{minPrimeDiv}(N_S)$ for the initial prime prefixes (illustrating [@thm-ch13-euclid-prime-escape] and [@thm-ch13-bezout-identity]):

| Finite prime list $S$ | Product $\prod S$ | Witness $N_S = 1 + \prod S$ | Remainders mod $p \in S$ | Smallest prime $q$ | Full factorization of $N_S$ |
| :--- | ---: | ---: | :---: | ---: | :--- |
| $[]$ | $1$ | $2$ | (vacuous) | $2$ | $2$ (prime) |
| $[2]$ | $2$ | $3$ | $1$ | $3$ | $3$ (prime) |
| $[2, 3]$ | $6$ | $7$ | $1, 1$ | $7$ | $7$ (prime) |
| $[2, 3, 5]$ | $30$ | $31$ | $1, 1, 1$ | $31$ | $31$ (prime) |
| $[2, 3, 5, 7]$ | $210$ | $211$ | $1, 1, 1, 1$ | $211$ | $211$ (prime) |
| $[2, 3, 5, 7, 11]$ | $2310$ | $2311$ | all $1$ | $2311$ | $2311$ (prime) |
| $[2, 3, 5, 7, 11, 13]$ | $30030$ | $30031$ | all $1$ | $59$ | $59 \times 509$ (composite) |

Across the first six rows, $N_S$ happens to be prime itself; at the seventh row $S = [2, 3, 5, 7, 11, 13]$, $N_S = 30031$ first factors into the composite product $59 \times 509$. Even so, $30031$ leaves remainder $1$ upon division by each of $2, 3, 5, 7, 11, 13$ (by the frozen declaration [`remainder_succ_prod_eq_one`](lean:D5/S3/Arith/EuclideanDivision/EscapeAndDepth.remainder_succ_prod_eq_one), dividing $\prod S + 1$ by any member of the list $S$ that is greater than $1$ leaves remainder $1$, for every finite natural-number list $S$; the member need not be prime and the product need not be positive, and the strict axiom list is `[]`), bounded trial division captures the fresh prime $q = 59 \notin S$ on the spot, and explicit Bézout identities such as $1 \cdot 30031 - 2310 \cdot 13 = 1$ certify in pure integer arithmetic that no prior prime can divide $N_S$.
:::

Prime escape builds a number missing from a list. If each entry of the list is a whole row of values instead of a single number, can the list itself still supply a missing row? It can, and we need not know in advance how long the list is. Take a table of $0$s and $1$s with three rows and three columns, read off the diagonal, and flip each entry:

| | Column $1$ | Column $2$ | Column $3$ |
| :--- | :---: | :---: | :---: |
| Row $1$ | $\mathbf{0}$ | $1$ | $1$ |
| Row $2$ | $1$ | $\mathbf{1}$ | $0$ |
| Row $3$ | $0$ | $0$ | $\mathbf{0}$ |
| Flipped diagonal | $1$ | $0$ | $1$ |

The new row differs from row $1$ in column $1$, from row $2$ in column $2$, and from row $3$ in column $3$ (`by direct algebraic derivation`). Neither the number three nor the restriction to two values plays any role in the argument. All it uses is that flipping changes every value:

::: {.theorem #thm-ch13-relative-diagonal-escape title="Relative Diagonal Escape" lean="D5/S0/Diagonal/Naturality/RelativeDiagonalEscape.relative_diagonal_escape"}
The cited D5 declaration records `strict_omega.axioms: []`. Let $A$ and $Y$ be arbitrary types and let $L : A \to A \to Y$ be any function, with $L(a)$ called row $a$. Let $\tau : Y \to Y$ have no fixed point, meaning $\tau(y) \ne y$ for every $y \in Y$. Then the transformed diagonal is not a row of $L$:

$$
\neg\,\exists\, a \in A,\quad L(a) = \bigl(b \mapsto \tau(L(b)(b))\bigr).
$$

:::

::: {.proof}
If row $a$ were equal to this function, evaluating at $b = a$ would give $L(a)(a) = \tau(L(a)(a))$, contradicting the absence of fixed points. The full proof is checked by the Lean kernel.
:::

The two escapes differ in what they need and what they deliver. Euclid's witness requires a finished product, so its list must be finite, and in return it yields a prime. The diagonal allows $A$ to be all the natural numbers, and yields only a row the table lacks. Taking $Y = \{0, 1\}$ shows that any rule assigning a sequence of $0$s and $1$s to each natural number misses some sequence, and this step never treats the sequences as a completed totality. If $L$ and $\tau$ can be computed entry by entry, so can the missing sequence: its entry $b$ takes one evaluation of $L(b)(b)$ and one application of $\tau$ (`by direct algebraic derivation`).

The absence of fixed points cannot be dropped. If $\tau(y_0) = y_0$, fill the whole table with $y_0$: the transformed diagonal is still $y_0$ everywhere and agrees with every row. For nonempty $A$, then, $\tau$ sends the diagonal of every table outside that table if and only if $\tau$ has no fixed point (`by direct algebraic derivation`). With only two values, flipping is the sole transformation that qualifies: for a Boolean operation $\sigma$, the equation $\sigma(V(h)(h)) = V(h)(h)$ fails for every type $H$ (a `Type` in Lean), every $V : H \to H \to \{0, 1\}$ and every $h \in H$ if and only if $\sigma$ agrees pointwise with negation (frozen declaration [`boolean_swap_carries_diagonal_escape`](lean:D5/S0/Computability/Diagonalization/BooleanSwapLoad.boolean_swap_carries_diagonal_escape)). Both this declaration and the theorem above use only `OmegaInit` on the strict backend and only `Init` on the official backend, and both backends record the axiom list `[]`. [Chapter 17](ch17-observer-universe-and-single-gradient.md#sec-om-ch17-observer-pentad-and-structural-time) applies the same argument to published predictions, with predictors in place of rows.

## 13.3 Finite Continued Fractions, the Euler–Wallis Determinant, and the Logarithmic Length Bound

Collecting the successive quotients of the Euclidean algorithm carries divisibility seamlessly into **finite continued fractions**. Given any rational $x \in \mathbb{Q}$, set $a_0 = \lfloor x \rfloor$; as long as the fractional part $\operatorname{fract}(x) = x - \lfloor x \rfloor$ is nonzero, invert it and take the floor again. Because each inversion strictly lowers the reduced denominator, the process terminates in finitely many stages $m$, producing partial quotients $[a_0; a_1, \dots, a_m]$ with $a_0 \in \mathbb{Z}$ and $a_k \in \mathbb{Z}_{\ge 1}$ for $k \ge 1$.

::: {.definition #def-ch13-euler-wallis-convergents title="Finite Continued-Fraction Convergents and the Euler–Wallis Recurrence"}
Given partial quotients $[a_0; a_1, \dots, a_m]$ ($a_0 \in \mathbb{Z}$, $a_k \ge 1$ for $1 \le k \le m$), define the **Euler–Wallis numerator and denominator sequences** $(p_n), (q_n)$ by

$$
p_{-2} = 0,\quad p_{-1} = 1,\qquad q_{-2} = 1,\quad q_{-1} = 0,
$$

together with the second-order linear integer recurrence

$$
p_n = a_n p_{n-1} + p_{n-2}, \qquad q_n = a_n q_{n-1} + q_{n-2} \qquad (0 \le n \le m).
$$

Writing $M_k := \begin{pmatrix} a_k & 1 \\ 1 & 0 \end{pmatrix} \in \mathrm{GL}_2(\mathbb{Z})$, every stage $0 \le n \le m$ satisfies the matrix product identity (one inductive step in $n$, valid for arbitrary integer partial quotients; frozen declaration [`prefix_product`](lean:D5/S3/Arith/ContinuedFractions/CoefficientMatrices.prefix_product))

$$
\begin{pmatrix} p_n & p_{n-1} \\ q_n & q_{n-1} \end{pmatrix}
= M_0 M_1 \cdots M_n.
$$

:::

This $2 \times 2$ integer matrix product exposes the algebraic rigidity of continued fractions at once: every step matrix has determinant $\det(M_k) = a_k \cdot 0 - 1 \cdot 1 = -1$, so evaluating a finite list `coeffs` of integer partial quotients, of length `coefficientCount coeffs`, to its convergent pair `convergentPair coeffs` (in the sources of the declarations cited by the next two theorems, these are written `coeffs.length` and `continuants coeffs`) flips the determinant sign at every step while preserving unit area. Both the **Euler–Wallis convergent determinant identity** and automatic **convergent coprimality** are formally verified in D5 on the strict backend with `OmegaInit` and `OmegaMath` (`strict_omega.axioms: []`), and they hold for arbitrary integer partial quotients, zero and negative ones included:

::: {.theorem #thm-ch13-cf-convergent-determinant title="Finite Continued-Fraction Convergent Determinant Identity" lean="D5/S3/Arith/ContinuedFractions/CoefficientMatrices.list_product"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. For every finite list $\mathrm{coeffs}$ of integer partial quotients, the Euler–Wallis convergent pair $\operatorname{convergentPair}(\mathrm{coeffs})$ equals the product of the step matrices, taken from left to right in the order of the list (the empty list gives the identity matrix), and its integer determinant satisfies

$$
\bigl(\operatorname{convergentPair}(\mathrm{coeffs})\bigr).\mathrm{determinant} = (-1)^{\operatorname{coefficientCount}(\mathrm{coeffs})}.
$$

:::

::: {.proof}
The proof proceeds by structural induction on the integer list `coeffs`. For the empty list (`coefficientCount = 0`), the base convergent pair is the identity matrix $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ (corresponding to $p_{-1} = 1, p_{-2} = 0, q_{-1} = 0, q_{-2} = 1$), whose determinant is $1 = (-1)^0$. Each step incorporating a partial quotient $a \in \mathbb{Z}$ is multiplication on the right by $M(a) = \begin{pmatrix} a & 1 \\ 1 & 0 \end{pmatrix}$ and satisfies $(a p + p') q - p (a q + q') = -(p q' - p' q)$, multiplying the determinant by $-1$ while incrementing `coefficientCount` by $1$. For a nonempty prefix $[a_0, \dots, a_m]$ (coefficient count $m + 1$), this reads $p_m q_{m-1} - p_{m-1} q_m = (-1)^{m+1}$, equivalently $p_{n+1} q_n - p_n q_{n+1} = (-1)^{n+2} = (-1)^n$ for $-1 \le n \le m - 1$. The full proof is checked by the Lean kernel.
:::

The unit determinant immediately enforces our first zero-axiom structural corollary: every convergent fraction is automatically in lowest terms, requiring no secondary reduction.

::: {.theorem #thm-ch13-cf-convergent-coprime title="Coprimality of Continued-Fraction Convergent Numerator and Denominator" lean="D5/S3/Arith/ContinuedFractions/CoefficientMatrices.list_coprime"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. For every finite list $\mathrm{coeffs}$ of integer partial quotients, the convergent numerator $\mathrm{num}$ and denominator $\mathrm{den}$ in $\operatorname{convergentPair}(\mathrm{coeffs})$ satisfy

$$
\gcd(|\mathrm{num}|, |\mathrm{den}|) = 1.
$$

:::

::: {.proof}
By [@thm-ch13-cf-convergent-determinant], the determinant formed from $\mathrm{num}$, $\mathrm{den}$, and the preceding convergent pair equals $(-1)^{\operatorname{coefficientCount}(\mathrm{coeffs})} \in \{-1, 1\}$. A natural number $d$ dividing both $|\mathrm{num}|$ and $|\mathrm{den}|$ divides this integer linear combination, forcing $d \mid 1$ and therefore $d = 1$. The full proof is checked by the Lean kernel.
:::

Dividing the determinant identity by the positive product $q_n q_{n+1}$ yields a second free corollary (`by direct algebraic derivation`): adjacent convergents satisfy $\frac{p_{n+1}}{q_{n+1}} - \frac{p_n}{q_n} = \frac{(-1)^n}{q_n q_{n+1}}$, bracketing the target rational from alternating sides inside a purely rational interval of width $(q_n q_{n+1})^{-1}$.

The same integer route also yields the reduced denominator of an arbitrary fraction and a bound on the length of the Euclidean convergent list:

::: {.theorem #thm-ch13-reduced-den title="Exact GCD Formula for Reduced Rational Denominators" lean="D5/S3/Arith/EuclideanDivision/ReducedFractions.reduced_denominator_iff"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. For all natural numbers $s, r \in \mathbb{N}$ with $0 < r$, a natural number $b$ is the positive denominator of some reduced form of the fraction $s/r$ if and only if $b = r/\gcd(s, r)$:

$$
\bigl(\exists\, a \in \mathbb{N},\;\; 0 < b \;\wedge\; \gcd(a, b) = 1 \;\wedge\; a r = s b\bigr) \iff b = \frac{r}{\gcd(s, r)}.
$$

So the reduced form $\operatorname{reduced}(s, r)$ of $s/r$ has the unique positive denominator $\operatorname{den}\bigl(\operatorname{reduced}(s, r)\bigr) = r/\gcd(s, r)$.
:::

::: {.proof}
Put $g = \gcd(s, r)$. Since $r > 0$, we have $g > 0$, and $s/g$ and $r/g$ are coprime, so $b = r/g$ works with $a = s/g$. Conversely, if $a r = s b$ and $\gcd(a, b) = 1$, cancelling $g$ gives $a (r/g) = (s/g) b$; the two coprimality relations make $b$ and $r/g$ divide each other, so they are equal. The full proof is checked by the Lean kernel.
:::

A signed numerator changes nothing, and the numerator is then determined as well: let $n$, $m$ be integers and let $r > 0$ and $b$ be natural numbers with $\gcd(|m|, b) = 1$, and put $g = \gcd(|n|, r)$; then $m r = n b$ if and only if $b = r/g$ and $m g = n$ (frozen declaration [`signed_reduced_form_iff`](lean:D5/S3/Arith/EuclideanDivision/ReducedFractions.signed_reduced_form_iff)). Below we can therefore speak of the reduced denominator $\operatorname{den}(x)$ of any rational $x$.

::: {.theorem #thm-ch13-convergents-length-log title="Logarithmic Length Bound for Rational Continued-Fraction Convergents" lean="D5/S3/Arith/ContinuedFractions/RationalExpansion.convergent_length_bounds D5/S3/Arith/ContinuedFractions/RationalExpansion.convergent_recursion"}
Both cited D5 declarations record `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. For every rational $x$ (an integer numerator over a positive integer denominator, compared by value), the Euclidean convergent list $\operatorname{convergents}(x)$ is given by the recursion that returns $[\lfloor x \rfloor]$ when $\operatorname{fract}(x) = 0$, and otherwise prepends $\lfloor x \rfloor$ to the image of $\operatorname{convergents}(\operatorname{fract}(x)^{-1})$ under $z \mapsto \lfloor x \rfloor + z^{-1}$. Let $L$ be the length of the list and $d = \operatorname{den}(x)$ the reduced denominator of $x$. Then

$$
L \le 2\lfloor\log_2 d\rfloor + 1, \qquad F_{L+1} \le d,
$$

where $\lfloor\log_2 d\rfloor$ is the largest natural number $k$ with $2^k \le d$ and $F_n$ are the Fibonacci numbers ($F_0 = 0$, $F_1 = 1$).
:::

::: {.proof}
The proof proceeds by strong induction on the reduced denominator $d$. When $\operatorname{fract}(x) = 0$, we have $L = 1$ and $d = 1$, and both bounds hold. Otherwise set $t = \operatorname{fract}(x)^{-1}$; if $\operatorname{fract}(t) = 0$, then $L = 2$ while $d \ge 2 = F_3$, and both bounds hold again. If $\operatorname{fract}(t) \neq 0$, put $u = \operatorname{fract}(t)^{-1}$. Because $\lfloor t \rfloor \ge 1$, the denominators two stages on satisfy $\operatorname{den}(u) + \operatorname{den}(t) \le d$, and $\operatorname{den}(u) < \operatorname{den}(t)$. The first inequality together with the inductive hypotheses $F_{L-1} \le \operatorname{den}(u)$ and $F_L \le \operatorname{den}(t)$ gives $F_{L+1} \le d$; the two together give $2\operatorname{den}(u) \le d$, so the denominator halves at least once every two Euclidean stages, and the logarithmic bound follows (counting complete-quotient stages, not bit operations). The full proof is checked by the Lean kernel.
:::

The list is exact: $z$ occurs in $\operatorname{convergents}(x)$ if and only if its numerator and denominator are the $p_n$ and $q_n$ reached at the last step of the recurrence of [@def-ch13-euler-wallis-convergents] on some nonempty prefix of the partial quotients of $x$ (frozen declaration [`mem_convergents_iff`](lean:D5/S3/Arith/ContinuedFractions/RationalExpansion.mem_convergents_iff)). The partial quotients themselves depend only on the value of $x$: two fractions have the same partial quotients if and only if they are equal, and the convergent of the whole list is $x$ (frozen declaration [`coefficients_determine_ratio`](lean:D5/S3/Arith/ContinuedFractions/RationalExpansion.coefficients_determine_ratio)).

::: {.example #ex-ch13-fibonacci-convergents title="Worked Verification: Euler–Wallis Determinants and Length Bound for 34/21"}
Take the ratio of consecutive Fibonacci numbers $x = \frac{34}{21}$ (the worst-case growth profile for Euclidean stages). Checking [@thm-ch13-reduced-den] first on a reducible fraction, $\gcd(12, 30) = 6$ gives $\operatorname{den}(\operatorname{reduced}(12, 30)) = 30 / 6 = 5$; for $x = 34/21$, $\gcd(34, 21) = 1$ gives $\operatorname{den}(34/21) = 21$. Expanding $\frac{34}{21} = [1; 1, 1, 1, 1, 1, 2]$ produces all $7$ convergents and their Euler–Wallis determinants (illustrating [@thm-ch13-cf-convergent-determinant] and [@thm-ch13-cf-convergent-coprime], with row $n$ matching the prefix of coefficient count $k = n + 2$):

| Stage $n$ | Partial quotient $a_n$ | Convergent $p_n / q_n$ | Determinant $p_{n+1} q_n - p_n q_{n+1}$ | $(-1)^n = (-1)^{n+2}$ |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $1$ | $1 / 1$ | $2\cdot 1 - 1\cdot 1 = +1$ | $+1$ |
| $1$ | $1$ | $2 / 1$ | $3\cdot 1 - 2\cdot 2 = -1$ | $-1$ |
| $2$ | $1$ | $3 / 2$ | $5\cdot 2 - 3\cdot 3 = +1$ | $+1$ |
| $3$ | $1$ | $5 / 3$ | $8\cdot 3 - 5\cdot 5 = -1$ | $-1$ |
| $4$ | $1$ | $8 / 5$ | $13\cdot 5 - 8\cdot 8 = +1$ | $+1$ |
| $5$ | $1$ | $13 / 8$ | $34\cdot 8 - 13\cdot 21 = 272 - 273 = -1$ | $-1$ |
| $6$ | $2$ | $34 / 21$ | (terminates) | — |

Every convergent is certified coprime by [@thm-ch13-cf-convergent-coprime]. Testing [@thm-ch13-convergents-length-log]: since $2^4 = 16 \le 21 < 32 = 2^5$, we have $\lfloor\log_2 21\rfloor = 4$, giving upper bound $2 \times 4 + 1 = 9 \ge 7$, while the Fibonacci bound holds with equality, $F_8 = 21$. At every double step the Fibonacci sum confirms the halving inequality directly: $8 + 13 = 21 \le 21$ and $3 + 5 = 8 \le 8$.
:::

The static figure below places the chapter's three zero-axiom arithmetic pillars in one view: at upper left, the Euclid prime-escape chain through $30031 = 59 \times 509$ ([@thm-ch13-euclid-prime-escape], [@ex-ch13-euclid-escape-chain]); at lower left, the seven convergents of $34/21$ with their alternating Euler–Wallis determinants ([@thm-ch13-cf-convergent-determinant], [@thm-ch13-cf-convergent-coprime], [@ex-ch13-fibonacci-convergents]); and on the right, a preview of the base-$4$ quarter-depth integer budget $70 < 128$ formalized in Section 13.5 ([@thm-ch13-omega-quarter-depth-integer], [@ex-ch13-quarter-depth-worked]).

::: {.figure src="ch13-euclid-cf-depth"}
**Prime escape, finite continued fractions, and quarter-depth budgets.** The figure juxtaposes the Euclid witness sequence $N_S = 1 + \prod S$ reaching its first composite split at $30031 = 59 \times 509$ ([@thm-ch13-euclid-prime-escape]), the seven Euler–Wallis convergents of $34/21$ preserving alternating unit determinant $p_{n+1}q_n - p_n q_{n+1} = (-1)^n$ and automatic coprimality ([@thm-ch13-cf-convergent-determinant], [@thm-ch13-cf-convergent-coprime]), and the staircase $2 \cdot 4^{N+1}$ first rising above $c q = 70$ at the sharp depth $N = 2$, which certifies the limit-free integer budget $70 < 2 \cdot 4^3 = 128$ ([@thm-ch13-omega-quarter-depth-integer]).
:::

## 13.4 Executable Prime-Factor Stripping in Decidable Monoids

Finite arithmetic algorithms extend well beyond fraction reduction. Suppose an operator or rotation $x$ in a monoid $G$ returns to the identity after $m > 0$ steps ($x^m = 1$), and we wish to find its **exact minimal period (order)** $\operatorname{orderOf}(x)$. We do not need to scan all $m$ exponents: given any finite list $P$ covering the prime divisors of $m$, repeatedly testing whether dividing the current exponent by $p \in P$ preserves $x^{n/p} = 1$ strips away every extraneous factor and lands squarely on $\operatorname{orderOf}(x)$. The whole process needs a single kind of decision: is this element equal to $1$?

::: {.theorem #thm-ch13-strip-factors-correct title="Correctness of Executable Prime-Factor Stripping for Element Order" lean="D5/S3/FiniteGroups/Cyclic/StrippedExactOrder.stripped_exponent_is_order"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. Let $G$ be a monoid, not necessarily commutative; equality of elements may be any equivalence relation that products respect, and only the question whether an element equals $1$ has to be decidable. Let $x \in G$, and let $m \in \mathbb{N}$ satisfy $0 < m$ and $x^m = 1$. Let $P$ be any finite list of natural numbers covering all prime divisors of $m$ (for every prime $p$, $p \mid m \implies p \in P$; duplicates and extra naturals are permitted). Start from the exponent $n = m$ and take each $p$ of $P$ in order: as long as $p \mid n$ and $x^{n/p} = 1$, replace $n$ by $n/p$, with at most as many attempts for one $p$ as the exponent at which its turn began. Let $M$ be the exponent left after the whole list. Then

$$
0 < M, \qquad M \mid m, \qquad x^M = 1, \qquad \forall\, k \in \mathbb{N},\;\; x^k = 1 \iff M \mid k.
$$

The last statement says that $M = \operatorname{orderOf}(x)$.
:::

::: {.proof}
Let $d$ be the least positive integer with $x^d = 1$. By division with remainder, $x^k = 1$ if and only if $d \mid k$. Every stripping step preserves $0 < n$, $n \mid m$, and $x^n = 1$, so $n$ always remains a multiple of $d$. Once a prime $p$ has been processed, $p \nmid n/d$; otherwise $n/p$ would still be a multiple of $d$, giving $x^{n/p} = 1$, and the stripping would have continued. Later steps only replace $n/d$ by one of its divisors, so this property is never lost. Because $P$ covers all prime divisors of $m$, the final quotient $M/d$ has no prime divisor and must equal $1$, so $M = d$ (no complexity claim is attached to the theorem). The full proof is checked by the Lean kernel.
:::

As a concrete hand check, in the multiplicative group $(\mathbb{Z}/13\mathbb{Z})^\times$, we know $3^{12} \equiv 1 \pmod{13}$ and $P = [2, 3]$ covers the primes dividing $12 = 2^2 \cdot 3$. Stripping $p = 2$ tests $3^6 \equiv 729 \equiv 1 \pmod{13}$ (reducing to $6$) and $3^3 \equiv 27 \equiv 1 \pmod{13}$ (reducing to $3$); stripping $p = 3$ tests $3^1 \equiv 3 \not\equiv 1 \pmod{13}$ and halts, returning the exact order $M = 3 = \operatorname{orderOf}(3)$ (`by direct algebraic derivation`).

Covering all prime factors is sufficient but not always necessary. When every number in the list is prime, the stripped $M$ is the order of $x$ if and only if the list contains every prime $p$ with $p\mid m$ and $x^{m/p}=1$ (frozen declaration [`stripped_exponent_is_order_iff`](lean:D5/S3/FiniteGroups/Cyclic/StrippedExactOrder.stripped_exponent_is_order_iff), with the setting and the axiom records of [@thm-ch13-strip-factors-correct]). In other words, one power taken at the starting exponent $m$ decides whether leaving out a prime does harm. In the example $3^{12/2}\equiv1$ while $3^{12/3}=81\equiv3\not\equiv1\pmod{13}$, so $2$ is indispensable and $3$ may be omitted: the list $P=[2]$ alone still strips $12$ down to $3$.

## 13.5 Computable Quarter-Depth Integer Budgets and Limit-Free Real Transfer

Analytic number theory and spectral estimates abound with arguments that appear inseparable from real logarithms and limits: given a majorant $C > 0$ and a tolerance $\varepsilon > 0$, because $(1/4)^N \to 0$, there exists a convolution depth $N$ such that $(1/4)^{N+1} C < \varepsilon$. In classical real analysis, locating $N$ invokes either a non-constructive convergence threshold or an irrational logarithm $\log_4(C/\varepsilon)$ computed in floating point.

Yet the moment we bound the majorant by a rational fraction $C \le c/d$ and express the tolerance rationally as $\varepsilon = p/q$, the entire geometric budget collapses into a single total function of natural numbers:

$$
\operatorname{quarterDepth}(c, d, p, q) := \left\lfloor \log_4 \left\lfloor \frac{c q}{d p} \right\rfloor \right\rfloor \qquad (d, p > 0),
$$

with the value taken to be $0$ when the inner quotient is $0$. The function of the same name in the zero-axiom library performs no division and counts repeated multiplications by $4$ instead. For $d, p > 0$ the two procedures give the same value, by the manual derivation later in this section.

In the pinned `trureturing` library, this budget exhibits the monograph's cleanest separation between the **zero-axiom integer core** and the **Layer-2 real shadow**. First, the equivalence between the depth bound and the integer strict inequality is proved with **literal zero axioms (`strict_omega.axioms: []`)** in the strict build of D5 using `OmegaInit` and `OmegaMath`, importing neither Lean's standard `Init` nor `Mathlib`:

::: {.theorem #thm-ch13-omega-quarter-depth-integer title="Necessary and Sufficient Condition for the Quarter-Depth Integer Budget" lean="D5/S3/Arith/EuclideanDivision/EscapeAndDepth.quarter_depth_le_iff"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `propext` on the official backend. For natural numbers $c, d, p, q$ (`Omega.Nat`), $\operatorname{quarterDepth}(c, d, p, q)$ starts from the threshold $4dp$, multiplies it by $4$ until it exceeds $c q$, with at most $c q$ multiplications allowed, and returns the number of multiplications made. If $0 < d$ and $0 < p$, then for every natural number $N$,

$$
\operatorname{quarterDepth}(c, d, p, q) \le N \iff c \cdot q < (d \cdot p) \cdot 4^{N + 1}.
$$

:::

::: {.proof}
After $k$ multiplications the threshold is $4dp \cdot 4^k = (d p) \cdot 4^{k + 1}$. Since $d, p > 0$, we have $c q < 4^{c q} \le 4dp \cdot 4^{c q}$, so the cap never cuts the search short, and when the search stops the threshold really does exceed $c q$. If the returned value is at most $N$, then, because the thresholds increase, the threshold $(d p) \cdot 4^{N + 1}$ after $N$ multiplications also exceeds $c q$. Conversely, if $c q < (d p) \cdot 4^{N + 1}$, the search stops after at most $N$ multiplications, so the returned value is at most $N$. The full proof is checked by the Lean kernel.
:::

Both sides use only multiplication and comparison of natural numbers. The right-hand side holds when $N$ is the depth itself and fails for every smaller $N$. So `quarterDepth` returns exactly the least $N$ with $c q < (d p) \cdot 4^{N + 1}$.

When classical analytic Weil–Burnol estimates require transferring this integer budget onto a real majorant $C \in \mathbb{R}$, the Layer-2 `Mathlib` module `BurnolRationalDepthBudget` provides the parallel `Init`/`Mathlib` integer certificate (`rationalQuarterDepth_integer_sound`, which states only the half that derives the inequality from the depth bound) together with the one-way, limit-free real-shadow transfer (`rationalQuarterDepth_real_sound`). Both declarations rest on `Mathlib`. Their frozen records contain no axiom measurement; the three standard axioms `propext`, `Classical.choice`, and `Quot.sound` are the permitted upper bound:

::: {.theorem #thm-ch13-quarter-depth-integer title="Exact Integer Strict Inequality for the Quarter-Depth Budget" lean="D5/S3/Weil/BurnolGram/BurnolRationalDepthBudget.rationalQuarterDepth_integer_sound"}
For natural numbers $c, d, p, q \in \mathbb{N}$, define the computable integer depth

$$
\operatorname{rationalQuarterDepth}(c, d, p, q) := \operatorname{Nat.log}\; 4\; \bigl((c \cdot q) / (d \cdot p)\bigr),
$$

using natural floor division and the total convention $\operatorname{Nat.log}\; 4\; 0 = 0$. Whenever $0 < d$, $0 < p$, and $N \in \mathbb{N}$ satisfies $\operatorname{rationalQuarterDepth}(c, d, p, q) \le N$, the exact integer strict inequality holds:

$$
c q < (d p) \cdot 4^{N + 1}.
$$

:::

::: {.proof}
Set $m := \lfloor (c q) / (d p) \rfloor$. Because $d > 0$ and $p > 0$, we have $d p > 0$, and the hypothesis $\operatorname{Nat.log}\; 4\; m \le N < N + 1$ implies $m < 4^{N + 1}$, equivalently $m + 1 \le 4^{N + 1}$ in $\mathbb{N}$. Writing Euclidean division as $c q = (d p) m + r$ with $r < d p$ gives immediately

$$
c q = (d p) m + r < (d p)(m + 1) \le (d p) \cdot 4^{N + 1}.
$$

The proof uses only natural-number multiplication, division, and the discrete integer logarithm, with no real completion and no floating-point approximation. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch13-quarter-depth-real title="Limit-Free Real Transfer of the Quarter-Depth Integer Budget" lean="D5/S3/Weil/BurnolGram/BurnolRationalDepthBudget.rationalQuarterDepth_real_sound"}
Let $c, d, p, q, N \in \mathbb{N}$ satisfy $0 < d$, $0 < p$, $0 < q$, and $\operatorname{rationalQuarterDepth}(c, d, p, q) \le N$. Then for every real number $C \in \mathbb{R}$ bounded above by $C \le \frac{c}{d}$, without any limiting argument,

$$
\left(\frac{1}{4}\right)^{N + 1} C < \frac{p}{q}.
$$

:::

::: {.proof}
Casting the exact integer inequality $c q < (d p) \cdot 4^{N + 1}$ from [@thm-ch13-quarter-depth-integer] into $\mathbb{R}$ and dividing both sides by the strictly positive product $d q \cdot 4^{N + 1}$ gives $\frac{c / d}{4^{N + 1}} < \frac{p}{q}$. Dividing $C \le \frac{c}{d}$ by $4^{N + 1} > 0$ and chaining the inequalities yields $(1/4)^{N + 1} C \le \frac{c / d}{4^{N + 1}} < \frac{p}{q}$. The full proof is checked by the Lean kernel.
:::

The real theorem rests directly on the parallel `Mathlib` integer theorem; the pinned frozen library contains no declaration transferring it from the zero-axiom version. The correspondence can be completed by hand. The readout `toStdNat` sends zero to $0$ and successor to successor, and it preserves addition and multiplication ([@thm-ch18-omega-shadow-bridge]). It is therefore a bijection onto $\mathbb{N}$ that preserves and reflects strict order, so the inequality $c q < (d p) \cdot 4^{N + 1}$ is true in one version of the natural numbers exactly when it is true in the other.

It remains to compare the two depth functions. By [@thm-ch13-omega-quarter-depth-integer], for $d, p > 0$ we have $\operatorname{quarterDepth}(c, d, p, q) \le N$ if and only if $c q < (d p) \cdot 4^{N + 1}$. The `Mathlib` version first takes the quotient $m = \lfloor c q / (d p) \rfloor$ and then the logarithm: $\operatorname{Nat.log}\; 4\; m \le N$ if and only if $m < 4^{N+1}$, while every positive integer $K$ satisfies $m < K$ if and only if $c q < (d p) K$, so $K = 4^{N+1}$ gives the same condition:

$$
\operatorname{rationalQuarterDepth}(c, d, p, q) \le N \iff c q < (d p) \cdot 4^{N + 1}.
$$

The two depth functions therefore take the same values, and the logarithm formula at the start of this section also holds for the zero-axiom version (`by direct algebraic derivation`).

::: {.example #ex-ch13-quarter-depth-worked title="Worked Example: Sharp Depth N = 2 for Majorant 7/2 and Error Budget 1/10"}
Take the rational majorant $\frac{c}{d} = \frac{7}{2}$ ($c = 7, d = 2$) and target error budget $\frac{p}{q} = \frac{1}{10}$ ($p = 1, q = 10$), and evaluate [@thm-ch13-omega-quarter-depth-integer] and [@thm-ch13-quarter-depth-real] by hand (`by direct algebraic derivation`). The cross products are $c q = 7 \times 10 = 70$ and $d p = 2 \times 1 = 2$, yielding natural quotient $\lfloor 70 / 2 \rfloor = 35$. Since $4^2 = 16 \le 35 < 64 = 4^3$, the computable depth is exactly

$$
N_0 = \operatorname{quarterDepth}(7, 2, 1, 10) = \lfloor\log_4 35\rfloor = 2.
$$

At $N = 2$, both the exact integer certificate and the real transfer bound hold cleanly:

$$
c q = 70 < (d p) \cdot 4^{2 + 1} = 2 \times 64 = 128,
\qquad
\left(\frac{1}{4}\right)^3 \cdot \frac{7}{2} = \frac{7}{128} = 0.0546875 < \frac{1}{10} = 0.1.
$$

Conversely, reducing the depth to $N = 1$ fails both tests immediately: $(d p) \cdot 4^{1 + 1} = 2 \times 16 = 32 < 70$ and $(1/4)^2 \cdot (7/2) = \frac{7}{32} = 0.21875 > 0.1$. Hence $N = 2$ is not only sufficient, but sharp.
:::

::: {.remark #rem-ch13-zero-axiom-horizon title="The Strict Integer Core and the Classical Real Shadow"}
Stepping back across the chapter's eleven theorem boxes reveals a razor-sharp axiomatic boundary. Bézout's identity ([@thm-ch13-bezout-identity]), Euclid prime escape ([@thm-ch13-euclid-prime-escape]), relative diagonal escape ([@thm-ch13-relative-diagonal-escape]), the Euler–Wallis convergent determinant ([@thm-ch13-cf-convergent-determinant]), convergent coprimality ([@thm-ch13-cf-convergent-coprime]), the reduced-denominator formula ([@thm-ch13-reduced-den]), the length bound for the convergent list ([@thm-ch13-convergents-length-log]), order by prime-factor stripping ([@thm-ch13-strip-factors-correct]), and the integer quarter-depth inequality ([@thm-ch13-omega-quarter-depth-integer]) are all formally verified in the strict build of D5 using `OmegaInit` and `OmegaMath` with **literal zero axioms (`strict_omega.axioms: []`)**, touching neither classical choice, quotient axioms, nor real completeness. Meanwhile, the classical Layer-2 `BurnolRationalDepthBudget` pair ([@thm-ch13-quarter-depth-integer] and [@thm-ch13-quarter-depth-real]) is stated in parallel with the zero-axiom integer theorem and serves classical analytic Weil–Burnol majorants — exemplifying the layered pattern of a zero-axiom rational core with a one-way classical shadow, audited across the full monograph in [Chapter 18](ch18-zero-axiom-kernel-and-shadow-bridge.md).
:::

The film below follows the chapter's hand-worked examples, threading Euclidean division, prime escape, finite continued fractions, and the quarter-depth budget into a single line.

::: {.film src="euclids-escape"}
**A division that always stops is enough to make primes escape, fractions close in, and error budgets land in integers (2 min 45 s).** A cyan bar cuts $30031$ into $2310$ blocks of $13$ plus a magenta remainder $1$, and the amber certificate $1 \cdot 30031 - 2310 \cdot 13 = 1$ leads to the green Bézout identity ([@thm-ch13-bezout-identity]). In the escape ledger the first six witnesses $2, 3, 7, 31, 211, 2311$ are prime; at $30031$ bounded trial division stops at the amber $59$, $30031 = 59 \times 509$, and the green tag points to [@thm-ch13-euclid-prime-escape]. Euclid's ladder unfolds $34/21$ as $[1; 1, 1, 1, 1, 1, 2]$, and the Euler–Wallis convergents $1/1$ through $34/21$ meet the length bound $7 \le 2 \cdot 4 + 1 = 9$ ([@thm-ch13-convergents-length-log]); the step determinant $-1$, the determinant $(-1)^7$ of $M(1)^6 M(2)$, and the neighbouring cross products $\pm 1$ correspond to [@thm-ch13-cf-convergent-determinant] and [@thm-ch13-cf-convergent-coprime], while the alternating gaps $1/(q_n q_{n+1})$ on the number line are a violet hand derivation. Finally, majorant $7/2$ and tolerance $1/10$ give $\lfloor 70/2 \rfloor = 35$ and depth $2$; the green integer inequality $70 < 128$ ([@thm-ch13-omega-quarter-depth-integer]) sits beside the classical shadow $7/128 < 1/10$ ([@thm-ch13-quarter-depth-real]), and depth $1$ fails. All worked numbers are computed on screen; "strict backend, zero axioms" appears only on five theorem boxes: Bézout's identity, prime escape, the convergent determinant, convergent coprimality, and the integer budget.
:::

Before moving on to global adelic closure, you can test all three finite integer constructions interactively in the lab card below: step through the prime-escape chain up to $30031 = 59 \times 509$, trace the Euler–Wallis alternating determinants on $34/21$, and vary the rational majorant and tolerance to inspect the sharp quarter-depth threshold $70 < 128$.

::: {.viz src="adelic-arithmetic-observer-lab" preset="euclid-cf-quarter-depth" height="520"}
**Prime escape, continued fractions, and quarter-depth budget lab card (`euclid-cf-quarter-depth`).** Step interactively through finite prime lists and the Euclid witness $N_S = 1 + \prod S$ up to the composite split $30031 = 59 \times 509$ ([@thm-ch13-euclid-prime-escape]), inspect the Euler–Wallis convergents and alternating unit determinants $\pm 1$ for $34/21$ ([@thm-ch13-cf-convergent-determinant], [@thm-ch13-cf-convergent-coprime]), and verify the integer inequality $c q = 70 < (d p)\cdot 4^{N+1} = 128$ at sharp depth $N = 2$ for majorant $c/d = 7/2$ and tolerance $p/q = 1/10$ alongside its limit-free real shadow ([@thm-ch13-omega-quarter-depth-integer], [@thm-ch13-quarter-depth-real]).
:::

Finite arithmetic now guarantees that primes emerge on demand whenever stepping escapes all prior periods. Two deeper questions immediately arise: **across all metrics on $\mathbb{Q}$, how does flat archimedean stretching balance against every prime contraction? And when an odd prime leaves the commutative line to split into non-commuting integer spinors on the three-sphere, what free geometric labyrinth does it build?** We turn to these questions in [Chapter 14](ch14-adelic-closure-and-hurwitz-primes.md).
