# 22.4 The Critical Symmetry Line $\sigma = 1/2$ and the Epistemic Boundary of the Riemann Hypothesis {#sec-ch22-4}

As shown below ([@prop-xi-zeros-strip-zeros] and the one-line manual derivation after it), $\zeta(s)$ has no zeros inside the half-plane $\operatorname{Re}(s) > 1$ of absolute Euler-product convergence (nor on the line $\operatorname{Re}(s) = 1$), whereas once $\zeta(s)$ is analytically continued leftward across the simple pole at $s = 1$ (whose residue theorem is frozen in [@lem-riemann-zeta-residue-one] above) into the **critical strip** $0 < \operatorname{Re}(s) < 1$, the Dirichlet series and Euler product no longer converge absolutely and, figuratively speaking, interference among the prime phase pointers $p^{-\sigma} e^{-it\ln p}$ produces nontrivial zeros $\zeta(\rho) = 0$ at specific complex frequencies $\rho = \sigma + it$.

Why does every nontrivial zero ever computed lie on the vertical **critical line** $\operatorname{Re}(s) = \frac{1}{2}$ (recorded in `D5/S3/Weil/Convention` as the self-dual abscissa [`criticalAbscissa`](lean:D5/S3/Weil/Convention.criticalAbscissa) $= 1/2$)?

Geometrically, Riemann's completed zeta function $\xi(s) = \frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ obeys the reflection symmetry $\xi(s) = \xi(1 - s)$, whose fixed locus under $s \leftrightarrow 1 - \bar{s}$ is precisely the vertical axis $\operatorname{Re}(s) = \frac{1}{2}$ — the Fourier-dual balance line between primal scale and spectral frequency.

The previous paragraph cited the reflection symmetry $\xi(s) = \xi(1 - s)$ as an intuitive picture. The symmetry itself is not a conjecture, and it need not stay at the level of the literature: the module `D5/S3/Zeros/CompletedZeta` of the pinned repository freezes it together with the fact that $\xi$ is entire.

::: {.definition #def-xi-reading title="The Completed Zeta Reading and the Pole-Removed Xi Reading" lean="D5/S3/Zeros/CompletedZeta.completedZetaReading D5/S3/Zeros/CompletedZeta.xiReading"}
In the module `CompletedZeta`:

1. The **completed zeta reading** [`completedZetaReading`](lean:D5/S3/Zeros/CompletedZeta.completedZetaReading) $s$ is defined as Mathlib's `completedRiemannZeta s`, the meromorphic continuation of $\Lambda(s) = \pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)$ (with Mathlib's conventional values at $s = 0$ and $s = 1$);
2. The **xi reading** [`xiReading`](lean:D5/S3/Zeros/CompletedZeta.xiReading) is defined as

   $$
   \operatorname{xiReading}\ s \;=\; \frac{1}{2}\Bigl(s\,(s - 1)\,\Lambda_0(s) + 1\Bigr),
   $$

   where $\Lambda_0$ is Mathlib's `completedRiemannZeta₀`: the entire function obtained from $\Lambda$ by subtracting its two simple poles at $s = 0$ and $s = 1$, so that $\Lambda(s) = \Lambda_0(s) - \frac{1}{s} - \frac{1}{1 - s}$.
:::

::: {.theorem #thm-xi-reading-entire-reflection title="Four Properties of the Xi Reading: Relation to the Completed Zeta, Entirety, Reflection Symmetry, and Endpoint Values" lean="D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta D5/S3/Zeros/CompletedZeta.xi_reading_differentiable D5/S3/Zeros/CompletedZeta.xi_reading_reflection D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values"}
For $\operatorname{xiReading}$ of [@def-xi-reading], the following four statements hold:

1. **Relation to the completed zeta**: for every $s \in \mathbb{C}$ with $s \neq 0$ and $s \neq 1$,

   $$
   \operatorname{xiReading}\ s \;=\; \frac{1}{2}\,s\,(s - 1)\,\operatorname{completedZetaReading}\ s ;
   $$

2. **Entirety**: $\operatorname{xiReading}$ is complex differentiable on all of $\mathbb{C}$ (`Differentiable ℂ xiReading`);
3. **Reflection symmetry**: for every $s \in \mathbb{C}$,

   $$
   \operatorname{xiReading}\ (1 - s) \;=\; \operatorname{xiReading}\ s ;
   $$

4. **Endpoint values**: $\operatorname{xiReading}\ 0 = \frac{1}{2}$ and $\operatorname{xiReading}\ 1 = \frac{1}{2}$.
:::

::: proof
Claim 1 substitutes Mathlib's identity `completedRiemannZeta_eq` ($\Lambda(s) = \Lambda_0(s) - \frac{1}{s} - \frac{1}{1-s}$) into the definition and clears denominators under the hypotheses $s \neq 0$ and $1 - s \neq 0$. Claim 2 follows from the entirety of $\Lambda_0$ (`differentiable_completedZeta₀`) and the differentiability of the polynomial factor. Claim 3 follows from the reflection symmetry `completedRiemannZeta₀_one_sub` ($\Lambda_0(1 - s) = \Lambda_0(s)$), because the factor $s\,(s - 1)$ is invariant under $s \mapsto 1 - s$. For claim 4 the factor $s\,(s - 1)$ vanishes at $s = 0$ and at $s = 1$, and the definition gives $\frac{1}{2}$ directly. The full proof is checked by the Lean kernel.
:::

Claim 3 of [@thm-xi-reading-entire-reflection] has an immediate consequence (a one-line manual derivation): if $\operatorname{xiReading}\ \rho = 0$ then $\operatorname{xiReading}\ (1 - \rho) = 0$. The map $s \mapsto 1 - s$ is the half-turn of the complex plane about the point $s = \frac{1}{2}$, so zeros come in pairs with respect to that point. Adding the conjugation symmetry $\xi(\overline{s}) = \overline{\xi(s)}$ (see [@prop-zeta-conjugation-covariance] below), zeros come in groups of four, $\rho,\ \overline{\rho},\ 1 - \rho,\ 1 - \overline{\rho}$; for non-real $\rho$ the four points coincide in pairs and shrink to a single pair exactly when $\operatorname{Re}(\rho) = \frac{1}{2}$ (the zeros of $\xi$ are exactly the zeros of $\zeta$ in the critical strip, see [@prop-xi-zeros-strip-zeros], and none of them is real, see [@prop-zeta-real-axis-sign]). The Riemann hypothesis says precisely that every group has shrunk to a pair.

::: {.viz src="critical-mirror" preset="quartet" height="500"}
**Four together, apart once off the mirror.** The amber $\rho = 0.6 + 2i$ and its three magenta partners $\overline{\rho}$, $1 - \rho$, $1 - \overline{\rho}$ form a rectangle around $s = \frac{1}{2}$; the dashed cyan line is the mirror $\operatorname{Re}(s) = \frac{1}{2}$. On the right are their images under $w = (s - 1)/s$, two inside the unit circle and two outside. Drag the rail to push $\rho$ onto the mirror, and the four points merge in pairs into two cyan points ([@thm-xi-reading-entire-reflection], [@prop-zeta-conjugation-covariance]).
:::

The reflection symmetry pairs up values that look entirely unrelated.

::: {.example #ex-xi-mirror-values title="One Number on Both Sides of the Mirror: ζ(2) and ζ(−1), ζ(4) and ζ(−3)"}
Each of the special values used here — $\zeta(2) = \frac{\pi^2}{6}$, $\zeta(4) = \frac{\pi^4}{90}$, $\zeta(6) = \frac{\pi^6}{945}$, $\zeta(-1) = -\frac{1}{12}$, $\zeta(-3) = \frac{1}{120}$, $\zeta(-5) = -\frac{1}{252}$, and the values of the $\Gamma$ function at half-integers — is a **literature result, not formalized in this book**; each row is obtained by direct substitution into $\xi(s) = \frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ and was checked numerically at 30 digits.

**Hand computation at $s = 2$ and $s = -1$.** With $\Gamma(1) = 1$:

$$
\xi(2) \;=\; \frac{1}{2}\cdot 2\cdot 1\cdot \pi^{-1}\cdot\Gamma(1)\cdot\frac{\pi^2}{6} \;=\; \frac{\pi}{6} .
$$

With $\Gamma\bigl(-\tfrac{1}{2}\bigr) = -2\sqrt{\pi}$:

$$
\xi(-1) \;=\; \frac{1}{2}\cdot(-1)\cdot(-2)\cdot\pi^{1/2}\cdot\bigl(-2\sqrt{\pi}\bigr)\cdot\Bigl(-\frac{1}{12}\Bigr) \;=\; \frac{\pi}{6} .
$$

The two agree, exactly as claim 3 of [@thm-xi-reading-entire-reflection] asserts at $s = 2$: $\xi(-1) = \xi(2)$.

| mirror pair $(s,\ 1 - s)$ | value used on the right | values used on the left | common value of $\xi$ | numerically |
| :---: | :---: | :---: | :---: | :---: |
| $(2,\ -1)$ | $\zeta(2) = \frac{\pi^2}{6}$ | $\zeta(-1) = -\frac{1}{12}$, $\Gamma(-\frac{1}{2}) = -2\sqrt{\pi}$ | $\frac{\pi}{6}$ | $0.5235988$ |
| $(4,\ -3)$ | $\zeta(4) = \frac{\pi^4}{90}$ | $\zeta(-3) = \frac{1}{120}$, $\Gamma(-\frac{3}{2}) = \frac{4\sqrt{\pi}}{3}$ | $\frac{\pi^2}{15}$ | $0.6579736$ |
| $(6,\ -5)$ | $\zeta(6) = \frac{\pi^6}{945}$ | $\zeta(-5) = -\frac{1}{252}$, $\Gamma(-\frac{5}{2}) = -\frac{8\sqrt{\pi}}{15}$ | $\frac{2\pi^3}{63}$ | $0.9843262$ |
| $(1,\ 0)$ | — | — | $\frac{1}{2}$ | $0.5000000$ |
| $(\frac{1}{2},\ \frac{1}{2})$ | — | — | — | $0.4971208$ |

The fourth row is claim 4 of [@thm-xi-reading-entire-reflection]; the fifth row is the value at the fixed point $s = \frac{1}{2}$ of the mirror.

**Along the critical line.** On $s = \frac{1}{2} + it$ with real $t$, $\xi$ takes real values. Numerical evaluation gives $\xi\bigl(\tfrac{1}{2} + 14i\bigr) \approx +2.01\times10^{-4}$ and $\xi\bigl(\tfrac{1}{2} + 15i\bigr) \approx -7.06\times10^{-4}$: the sign changes between the two, in agreement with the first nontrivial zero $\rho_1 \approx \frac{1}{2} + 14.134725\,i$ recorded in the literature. Thus $\zeta(-1) = -\frac{1}{12}$, so often singled out for dramatic effect, and the Basel value $\zeta(2) = \frac{\pi^2}{6}$ are two readings of one and the same number $\frac{\pi}{6}$ on opposite sides of the mirror.
:::

::: {.figure src="ch22-critical-line"}
**Walking up the critical line, $\lvert\zeta\rvert$ keeps dropping to zero.** The ink curve is $\lvert\zeta(\frac{1}{2} + it)\rvert$ for $0 \le t \le 50$; the ten grey dots are where it touches zero, the first at $t \approx 14.13$, consistent with the sign change of $\xi$ between $t = 14$ and $t = 15$ in the example above. The curve and the zero positions are numerical. The green tag refers to [@conj-riemann-hypothesis], which places every nontrivial zero on the critical line.
:::

The reflection axis follows from [@thm-xi-reading-entire-reflection]. The D5 theorem [@conj-riemann-hypothesis] places all nontrivial zeros on that line.

The mirror has been located, but the reflection $s \mapsto 1 - s$ of [@thm-xi-reading-entire-reflection] is only a half-turn about the point $s = \frac{1}{2}$, and a half-turn fixes a single point. To fix the whole line $\operatorname{Re}(s) = \frac{1}{2}$ one must compose it with complex conjugation. This second half is also frozen at the pinned commit, in the module `D5/S3/Zeros/Symmetry/ZetaConjugationCovariance`.

::: {.proposition #prop-zeta-conjugation-covariance title="Conjugation Covariance of ζ and of the ξ Reading" lean="D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.riemann_zeta_conj D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_conj D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj"}
For every $s \in \mathbb{C}$, with $\overline{s}$ the complex conjugate of $s$:

1. $\operatorname{riemannZeta}\ \overline{s} = \overline{\operatorname{riemannZeta}\ s}$, where `riemannZeta` is Mathlib's Riemann zeta function (the function to which `classicalZeta` of [@def-classical-zeta] unfolds);
2. $\operatorname{xiReading}\ \overline{s} = \overline{\operatorname{xiReading}\ s}$;
3. $\operatorname{xiReading}\ (1 - \overline{s}) = \overline{\operatorname{xiReading}\ s}$.
:::

::: proof
Claim 2: the function $\Lambda_0$ of [@def-xi-reading] is the Mellin transform of a real-valued function, and the Mellin transform of a real-valued function commutes with complex conjugation; the factor $s\,(s - 1)$ and the constants $\frac{1}{2}$ and $1$ have real coefficients. Claim 1: at $s = 0$ both sides equal $-\frac{1}{2}$; for $s \neq 0$, Mathlib's `riemannZeta_def_of_ne_zero` writes $\zeta(s)$ as the completed zeta divided by $\Gamma_{\mathbb{R}}(s) = \pi^{-s/2}\Gamma(s/2)$, and each of the two commutes with conjugation (the latter by `Complex.Gamma_conj`). Claim 3 composes Claim 2 with the reflection symmetry of [@thm-xi-reading-entire-reflection]. The full proof is checked by the Lean kernel.
:::

Take $s = \frac{1}{2} + it$ with real $t$ in Claim 3. Then $1 - \overline{s} = s$, so $\operatorname{xiReading}\ s = \overline{\operatorname{xiReading}\ s}$: the function $\xi$ is real on the critical line (a one-line manual derivation). The statement "real along the critical line" at the end of [@ex-xi-mirror-values] is thereby kernel-backed. The two values $\xi\bigl(\tfrac{1}{2} + 14i\bigr) > 0$ and $\xi\bigl(\tfrac{1}{2} + 15i\bigr) < 0$ quoted there remain numerical computations; granting them, the real continuous function $t \mapsto \xi\bigl(\tfrac{1}{2} + it\bigr)$ must vanish somewhere between $14$ and $15$ (intermediate value theorem), and that zero lies exactly on the critical line.

**Rolling the critical line into the unit circle.** Since Chapter 1 this book has done its geometry on unit circles and unit spheres. The critical line is a straight line, but in a different coordinate it is a circle.

::: {.definition #def-cayley-ratio title="The Cayley Ratio and the Logarithmic Radial Defect" lean="D5/S3/Midline/CayleyCriticalLine.cayleyRatio D5/S3/Midline/Cayley/CayleyUnitarityDefect.cayleyCoefficient D5/S3/Midline/Cayley/LogarithmicRadialDefect.logarithmicRadialDefect"}
For $s \in \mathbb{C}$:

1. The **Cayley ratio** [`cayleyRatio`](lean:D5/S3/Midline/CayleyCriticalLine.cayleyRatio) $s$ is defined as $\dfrac{s - 1}{s}$. The [`cayleyCoefficient`](lean:D5/S3/Midline/Cayley/CayleyUnitarityDefect.cayleyCoefficient) $s$ of the module `CayleyUnitarityDefect` is the same expression $\dfrac{s - 1}{s}$. Under Lean's total division, both take the value $0$ at $s = 0$.
2. The **logarithmic radial defect** [`logarithmicRadialDefect`](lean:D5/S3/Midline/Cayley/LogarithmicRadialDefect.logarithmicRadialDefect) $s$ is defined as $\operatorname{Real.log}\,\norm{\operatorname{cayleyCoefficient}\ s}$, where `Real.log` is Mathlib's real logarithm (with the convention $\operatorname{Real.log}\ 0 = 0$).
:::

::: {.theorem #thm-cayley-critical-line-criterion title="The Cayley Ratio Lies on the Unit Circle Exactly on the Critical Line; a Radial Equivalent of the Riemann Hypothesis" lean="D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion"}
In the notation of [@def-cayley-ratio]:

1. **Unit-circle criterion.** For every $s \in \mathbb{C}$,

   $$
   \norm{\operatorname{cayleyRatio}\ s} = 1 \;\Longleftrightarrow\; \operatorname{Re}(s) = \frac{1}{2},
   $$

   and the same holds for $\operatorname{cayleyCoefficient}$.
2. **Radial equivalent.** Mathlib's proposition `RiemannHypothesis` — for every $s \in \mathbb{C}$, if $\operatorname{riemannZeta}\ s = 0$, and there is no natural number $n$ with $s = -2(n + 1)$, and $s \neq 1$, then $\operatorname{Re}(s) = \frac{1}{2}$ — holds if and only if: for every $\rho \in \mathbb{C}$, if $\operatorname{riemannZeta}\ \rho = 0$, and there is no natural number $n$ with $\rho = -2(n + 1)$, and $\rho \neq 1$, then

   $$
   \operatorname{logarithmicRadialDefect}\ \rho = 0 .
   $$
:::

::: proof
Claim 1: at $s = 0$ the Cayley ratio is $0$, so its norm is not $1$, and the real part is not $\frac{1}{2}$ either; both sides are false. For $s \neq 0$, $\norm{(s - 1)/s} = 1$ is equivalent to $|s - 1| = |s|$, that is, $s$ is equidistant from the points $1$ and $0$, which describes the perpendicular bisector $\operatorname{Re}(s) = \frac{1}{2}$ of the segment $[0, 1]$; algebraically, $|s - 1|^2 - |s|^2 = 1 - 2\operatorname{Re}(s)$. Claim 2, forward direction: a zero on the critical line has a Cayley ratio of norm $1$, whose logarithm is $0$. Backward direction: $\zeta(0) = -\frac{1}{2} \neq 0$, so a zero $\rho$ is nonzero; also $\rho \neq 1$, so the Cayley ratio is nonzero and its norm is positive; a positive number with logarithm $0$ equals $1$, and Claim 1 applies. The full proof is checked by the Lean kernel.
:::

Claim 2 of [@thm-cayley-critical-line-criterion] is by itself an **equivalent restatement of the Riemann Hypothesis, not a proof of it**: it trades "the zeros lie on a line" for "the zeros lie on a circle." Applying the frozen theorem [@conj-riemann-hypothesis] to this equivalence gives zero radial defect for every nontrivial zero: $\operatorname{logarithmicRadialDefect}\ \rho = 0$ (see [@rem-rh-grh-direct-consequences]). Claim 2 and the frozen classical RH theorem both use Mathlib's notion of a nontrivial zero, excluding $-2(n+1)$ and $1$. The equivalence with localization of zeros in the open critical strip is [@thm-right-half-strip-rh-forms]. To see how the two formulations agree, consider where $\zeta$ can vanish outside the strip. Start with the one line that can be worked by hand: the real axis.

**Subtract the even terms twice.** On $\operatorname{Re}(s) > 1$, removing the even terms of $\zeta(s)$ twice makes the signs alternate (a manual derivation, using $2\,(2m)^{-s} = 2^{1-s}\,m^{-s}$):

$$
\begin{aligned}
\bigl(1 - 2^{1-s}\bigr)\,\zeta(s)
&= \sum_{n \ge 1} n^{-s} \;-\; 2\sum_{m \ge 1} (2m)^{-s} \\
&= 1 - 2^{-s} + 3^{-s} - 4^{-s} + \cdots .
\end{aligned}
$$

The right-hand side still converges for $\operatorname{Re}(s) > 0$: grouping neighboring terms into pairs $(2n+1)^{-s} - (2n+2)^{-s}$, each pair has modulus at most $\lvert s\rvert\,(2n+1)^{-\operatorname{Re}(s)-1}$, which is summable. At a real point $s = x > 0$, every pair is a positive number. This is the same mechanism that made the remainder $R_{>p_K}(s)$ of [@ex-prime-log-orthogonality-and-sieve] positive term by term on the real half-line, with "term" replaced by "pair": positive plus positive leaves nothing to cancel.

::: {.lemma #lem-alternating-zeta-partial-sums title="The Alternating Partial Sums Converge to $(1 - 2^{1-s})\,\zeta(s)$ for $\operatorname{Re}(s) > 0$, $s \neq 1$" lean="D5/S3/Weil/ZetaBridge/AlternatingZetaContinuation.tendsto_alternating_partialSums_eta_of_ne_one D5/S3/Weil/ZetaBridge/AlternatingZetaContinuation.alternating_partialSums_eta_atom_fails_at_one"}
For $s \in \mathbb{C}$ and a natural number $N$, let $S_N(s) = \sum_{n=0}^{N-1} (-1)^n\,(n+1)^{-s}$, where $(n+1)^{-s} = e^{-s\ln(n+1)}$; $\zeta$ is Mathlib's `riemannZeta` ([@def-classical-zeta]).

1. If $\operatorname{Re}(s) > 0$ and $s \neq 1$, then $S_N(s) \to \bigl(1 - 2^{1-s}\bigr)\,\zeta(s)$ as $N \to \infty$.
2. At $s = 1$ the same formula fails: $S_N(1)$ does not converge to $\bigl(1 - 2^{1-1}\bigr)\,\zeta(1)$. Here $\zeta(1)$ is the value Mathlib assigns at the pole; since $1 - 2^{0} = 0$, this right-hand side equals $0$.
:::

::: proof
Claim 1: the partial sums with an even number of terms are paired sums, $S_{2N}(s) = \sum_{n<N}\bigl[(2n+1)^{-s} - (2n+2)^{-s}\bigr]$. By the mean value theorem each pair has modulus at most $\lvert s\rvert\,(2n+1)^{-\operatorname{Re}(s)-1}$; this majorant is uniformly summable on a small neighborhood of $s$, so the paired series converges and is holomorphic on $\operatorname{Re}(s) > 0$. A partial sum with an odd number of terms has one extra term, whose modulus $(2N+1)^{-\operatorname{Re}(s)}$ tends to $0$. On $\operatorname{Re}(s) > 1$, splitting the Dirichlet series into odd and even terms shows that the paired series equals $(1 - 2\cdot 2^{-s})\,\zeta(s)$. Both sides are holomorphic on the two convex sets $\{\operatorname{Re}(s) > 0,\ \operatorname{Im}(s) > 0\}$ and $\{\operatorname{Re}(s) > 0,\ \operatorname{Im}(s) < 0\}$ (neither contains the pole $s = 1$) and agree near $2 \pm i$, so by the identity theorem they agree on both regions; a point $x \neq 1$ of the positive real axis is reached as the limit of $x + \frac{i}{n+1}$. Finally $2\cdot 2^{-s} = 2^{1-s}$. Claim 2: the right-hand side is $0$; the real parts of $S_N(1)$ are the partial sums of the alternating harmonic series, whose terms $\frac{1}{n+1}$ decrease in absolute value, so any limit is at least $S_2(1) = 1 - \frac{1}{2} = \frac{1}{2}$ and cannot be $0$. The full proof is checked by the Lean kernel.
:::

On the real axis the left-hand side of [@lem-alternating-zeta-partial-sums] is positive pair by pair, while the factor $1 - 2^{1-x}$ on the right is negative for $0 < x < 1$. So $\zeta(x)$ has no choice but to be negative.

::: {.proposition #prop-zeta-real-axis-sign title="The Sign of ζ on the Real Axis and Its Real Zeros" lean="D5/S3/Analytic/Isolation/RiemannZetaPositiveRealSign.riemannZeta_ofReal_sign D5/S3/Weil/ZetaBridge/AlternatingZetaContinuation.riemannZeta_ne_zero_of_real_mem_Ioo D5/S3/Weil/ZetaBridge/RealAxisNonvanishing.riemannZeta_real_zero_outside_Ioo"}
Let $x$ be a real number, and let $\zeta(x)$ denote the value of Mathlib's `riemannZeta` at the complex number $x + 0i$.

1. If $x > 0$ and $x \neq 1$, then $\operatorname{Im}\zeta(x) = 0$, and either $x < 1$ and $\operatorname{Re}\zeta(x) < 0$, or $x > 1$ and $\operatorname{Re}\zeta(x) > 0$.
2. If $0 < x < 1$, then $\zeta(x) \neq 0$.
3. If "$0 < x < 1$" fails and $\zeta(x) = 0$, then there is a natural number $n$ with $x = -2(n + 1)$.
:::

::: proof
Claim 1: the module `RiemannZetaPositiveRealSign` rebuilds, independently, the paired series $P(s) = \sum_n \bigl[(2n+1)^{-s} - (2n+2)^{-s}\bigr]$ of the proof of [@lem-alternating-zeta-partial-sums] and, again by the identity theorem (on the upper region only) and a limit, obtains $P(x) = (1 - 2\cdot 2^{-x})\,\zeta(x)$ for $x > 0$, $x \neq 1$. Since $t \mapsto t^{-x}$ is strictly decreasing, every pair is a positive real number, and so is $P(x)$. For $0 < x < 1$ one has $2^{-x} > \frac{1}{2}$, so the real factor $1 - 2\cdot 2^{-x}$ is negative; comparing imaginary parts gives $\operatorname{Im}\zeta(x) = 0$, comparing real parts gives $\operatorname{Re}\zeta(x) < 0$. For $x > 1$ two Mathlib theorems apply directly: $\zeta(x)$ is real with positive real part. Claim 2 follows from Claim 1: zero has real part $0$, which is not negative. Claim 3: if $x > 0$, then $x \ge 1$, contradicting Mathlib's theorem that $\zeta$ has no zero on $\operatorname{Re}(s) \ge 1$. If $x \le 0$: $\zeta(0) = -\frac{1}{2}$, so $x \neq 0$, and therefore $\zeta(x) = \Lambda(x)/\Gamma_{\mathbb{R}}(x)$, where $\Lambda$ is the completed zeta and $\Gamma_{\mathbb{R}}(s) = \pi^{-s/2}\,\Gamma(s/2)$. The frozen theorem [`completedRiemannZeta_ne_zero_of_re_nonpos`](lean:D5/S3/Weil/ZetaRvm/CountByIntegral.completedRiemannZeta_ne_zero_of_re_nonpos) says that $\Lambda$ does not vanish on $\operatorname{Re}(s) \le 0$, so the quotient can only vanish because its denominator does: Mathlib's $\Gamma$ takes the conventional value $0$ at its poles (the non-positive integers), and under Lean's total division the quotient is then $0$. Now $\Gamma_{\mathbb{R}}(x) = 0$ exactly when $x = -2n$ ($n \in \mathbb{N}$), and $x \neq 0$ forces $n \ge 1$. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-alternating-eta-real-axis title="Adding Up the Alternating Series at s = 1/2: Positive Pairs, a Negative Factor"}
The numbers in this example come from a high-precision numerical computation (40 significant digits), rounded to the digits shown; the sum $\ln 2$ of the alternating harmonic series, used in the last paragraph, is a literature result, not formalized in this book.

**The partial sums are squeezed from both sides.** Take $s = \frac{1}{2}$ and write $S_N = S_N(\tfrac{1}{2})$. The first four partial sums are $S_1 = 1$, $S_2 = 1 - \tfrac{1}{\sqrt{2}} = 0.292893$, $S_3 = 0.870243$, $S_4 = 0.370243$. A partial sum with an even number of terms gains a positive pair at each step and increases; a partial sum with an odd number of terms gains $-(2k)^{-1/2} + (2k+1)^{-1/2} < 0$ at each step and decreases. The limit $L = (1 - \sqrt{2})\,\zeta(\tfrac{1}{2}) = 0.604899$ of [@lem-alternating-zeta-partial-sums] is caught in between:

| $N$ | $S_N$ | $S_N - L$ |
| :---: | :---: | :---: |
| $1$ | $1.000000$ | $+0.395101$ |
| $2$ | $0.292893$ | $-0.312005$ |
| $3$ | $0.870243$ | $+0.265345$ |
| $4$ | $0.370243$ | $-0.234655$ |
| $100$ | $0.555024$ | $-0.049875$ |
| $101$ | $0.654527$ | $+0.049629$ |
| $1000$ | $0.589091$ | $-0.015807$ |
| $1001$ | $0.620698$ | $+0.015800$ |

For large $N$ the error is roughly half the next term $(N+1)^{-1/2}$, so convergence is slow; but the sign is settled from the second partial sum on: $L > S_2 = 1 - 2^{-1/2} > 0$.

**Dividing by a negative factor.** The factor $1 - 2^{1 - 1/2} = 1 - \sqrt{2} = -0.414214$ is negative, so $\zeta(\tfrac{1}{2}) = L/(1 - \sqrt{2}) = -1.460355$: a positive number divided by a negative one gives the minus sign asserted in Claim 1 of [@prop-zeta-real-axis-sign].

**A sweep along the real axis.** Write $\eta(x) = (1 - 2^{1-x})\,\zeta(x)$ for the sum of the alternating series:

| $x$ | $1 - 2^{1-x}$ | $\eta(x)$ | $\zeta(x)$ | $(x - 1)\,\zeta(x)$ |
| :---: | :---: | :---: | :---: | :---: |
| $0.1$ | $-0.866066$ | $0.522270$ | $-0.603038$ | $0.542734$ |
| $0.5$ | $-0.414214$ | $0.604899$ | $-1.460355$ | $0.730177$ |
| $0.9$ | $-0.071773$ | $0.676832$ | $-9.430114$ | $0.943011$ |
| $1.1$ | $0.066967$ | $0.708809$ | $10.584448$ | $1.058445$ |
| $1.5$ | $0.292893$ | $0.765147$ | $2.612375$ | $1.306188$ |
| $2$ | $0.500000$ | $0.822467$ | $1.644934$ | $1.644934$ |

Along the whole range $\eta$ is a positive, gently varying number; the change of sign of $\zeta$ comes entirely from the factor $1 - 2^{1-x}$, which passes from negative to positive at $x = 1$. Near $x = 1$ the factor is about $(x - 1)\ln 2$ (first-order expansion, a manual derivation) while $\eta$ is close to $\ln 2 = 0.693147$, so $\zeta(x) \approx \frac{1}{x - 1}$: the last column reads $0.943011$ at $x = 0.9$ and $1.058445$ at $x = 1.1$, closing in from both sides on the unit residue of [@lem-riemann-zeta-residue-one]. At $x = 1$ itself the alternating harmonic partial sums $S_{10}(1) = 0.645635$, $S_{100}(1) = 0.688172$, $S_{1000}(1) = 0.692647$ tend to $\ln 2$ (a literature result, not formalized in this book), whereas the right-hand side $(1 - 2^{0})\,\zeta(1)$ of the formula is $0$: exactly the case excluded by Claim 2 of [@lem-alternating-zeta-partial-sums].
:::

**From the real axis to the whole plane.** Off the real axis the pairs become complex numbers and the positivity argument no longer applies. What the pinned repository supplies instead is the location of the zeros of the completed function $\Lambda$ and of the xi reading.

::: {.proposition #prop-xi-zeros-strip-zeros title="The Zeros of the Xi Reading Are Exactly the Zeros of ζ in the Critical Strip; the Completed Zeta Does Not Vanish on Re(s) ≥ 1" lean="D5/S3/Analytic/ShiftedXiPoisson/ShiftedPoissonSemigroup.xiReading_eq_zero_iff_nontrivial D5/S3/Weil/ZetaRvm/CountByIntegral.completedRiemannZeta_eq_zero_iff_of_re_pos D5/S3/Weil/ZetaRvm/CountByIntegral.completedRiemannZeta_ne_zero_of_one_le_re"}
In the notation of [@def-xi-reading], let $\Lambda(s)$ be Mathlib's `completedRiemannZeta s` (that is, $\operatorname{completedZetaReading}\ s$), and let $\zeta$ be `riemannZeta`.

1. For every $s \in \mathbb{C}$: $\operatorname{xiReading}\ s = 0$ if and only if $\zeta(s) = 0$ and $0 < \operatorname{Re}(s) < 1$.
2. For every $s \in \mathbb{C}$ with $\operatorname{Re}(s) > 0$: $\Lambda(s) = 0$ if and only if $\zeta(s) = 0$.
3. For every $s \in \mathbb{C}$ with $\operatorname{Re}(s) \ge 1$: $\Lambda(s) \neq 0$.
:::

::: proof
Claim 2: for $\operatorname{Re}(s) > 0$ one has $s \neq 0$ and $\Gamma_{\mathbb{R}}(s) \neq 0$, so Mathlib's relation $\zeta(s) = \Lambda(s)/\Gamma_{\mathbb{R}}(s)$ can be rewritten as $\Lambda(s) = \Gamma_{\mathbb{R}}(s)\,\zeta(s)$, and the two sides vanish together. Claim 3 follows from Claim 2 and Mathlib's theorem that $\zeta$ has no zero on $\operatorname{Re}(s) \ge 1$. Claim 1: if $\operatorname{xiReading}\ s = 0$, Claim 4 of [@thm-xi-reading-entire-reflection] gives $s \neq 0, 1$, and its Claim 1 gives $\operatorname{xiReading}\ s = \frac{1}{2}\,s\,(s - 1)\,\Lambda(s)$ with a nonzero prefactor, so $\Lambda(s) = 0$. The frozen theorem [`completedRiemannZeta_eq_zero_iff`](lean:D5/S3/Weil/ZetaRvm/CountByIntegral.completedRiemannZeta_eq_zero_iff) says that the zeros of $\Lambda$ are exactly the zeros of $\zeta$ in the critical strip: $\Lambda$ does not vanish on $\operatorname{Re}(s) \ge 1$ (Claim 3), nor, by $\Lambda(1 - s) = \Lambda(s)$, on $\operatorname{Re}(s) \le 0$, and inside the strip Claim 2 applies. The converse runs the same chain backwards. The full proof is checked by the Lean kernel.
:::

Claims 2 and 3 give a one-line manual derivation: if $\operatorname{Re}(s) \ge 1$ and $\zeta(s) = 0$, Claim 2 yields $\Lambda(s) = 0$, contradicting Claim 3. So $\zeta$ has no zero on the closed half-plane $\operatorname{Re}(s) \ge 1$; the part on the line $\operatorname{Re}(s) = 1$ is what Hadamard and de la Vallée Poussin (1896) established on the way to the Prime Number Theorem. In Lean this fact enters the proof of Claim 3 as a Mathlib theorem; the derivation above shows that it can also be read off directly from the frozen statements. Claim 1 says that the four-point symmetry that [@thm-xi-reading-entire-reflection] and [@prop-zeta-conjugation-covariance] give for $\xi$ is the symmetry of the zeros of $\zeta$ in the critical strip; by [@prop-zeta-real-axis-sign], none of those zeros is real.

**From no zeros to counting primes.** Why does the absence of zeros on the line $\operatorname{Re}(s) = 1$ help to count primes? Taking the logarithm of the Euler product and differentiating, the primes appear with weight $\ln p$ (a manual derivation, differentiating term by term on $\operatorname{Re}(s) > 1$):

$$
-\frac{\zeta'(s)}{\zeta(s)} = \sum_{p} \frac{\ln p \cdot p^{-s}}{1 - p^{-s}} = \sum_{n \ge 1} \Lambda(n)\, n^{-s} .
$$

Here $\Lambda$ is the von Mangoldt function: $\Lambda(p^j) = \ln p$ for a prime $p$ and $j \ge 1$, and $0$ otherwise; it merely shares its letter with the completed function $\Lambda(s)$ above. Summing these weights up to $x$ gives Chebyshev's function $\psi(x) = \sum_{n \le x} \Lambda(n)$. For instance $\psi(10) = 3\ln 2 + 2\ln 3 + \ln 5 + \ln 7 = \ln 2520$, and $2520$ is exactly the least common multiple of $1, 2, \dots, 10$: in general $\psi(x) = \ln \operatorname{lcm}(1, \dots, \lfloor x\rfloor)$, because the exponent of a prime $p$ in that least common multiple is the largest $j$ with $p^j \le x$ (a manual derivation). "The primes are spread evenly" means that $\psi(x)$ grows as fast as $x$. Since $\zeta$ has a simple pole at $s = 1$ ([@lem-riemann-zeta-residue-one]), $-\zeta'/\zeta$ has a simple pole with residue $1$ there, and it contributes the main term $x$; by the classical explicit formula (literature result, not formalized in this book), each zero $\rho$ adds a fluctuation of size about $x^{\operatorname{Re}\rho}$, and the farther the zeros stay from the line $\operatorname{Re}(s) = 1$, the smaller the fluctuations. The pinned repository freezes a quantitative version of this mechanism.

::: {.theorem #thm-medium-pnt title="The Prime Number Theorem with an Error Term (Chebyshev Function Form)" lean="D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT"}
For real $x$ let $\psi(x) = \sum_{1 \le n \le \lfloor x\rfloor} \Lambda(n)$ (Mathlib's `Chebyshev.psi`; $\lfloor x\rfloor$ is the natural floor `⌊x⌋₊` and $\Lambda$ the von Mangoldt function). There is a constant $c > 0$ such that, as $x \to +\infty$,

$$
\psi(x) - x = O\bigl(x\, e^{-c\,(\ln x)^{1/10}}\bigr),
$$

that is, there are constants $C$ and $x_0$ with $\lvert\psi(x) - x\rvert \le C\,\bigl\lvert x\, e^{-c\,(\ln x)^{1/10}}\bigr\rvert$ for every $x \ge x_0$.
:::

::: proof
The Lean proof is adapted from the PrimeNumberTheoremAnd project and follows the classical contour-integral route in five steps.

(1) Smoothing. Take a smooth, nonnegative bump $\nu$ supported in $[\tfrac{1}{2}, 2]$ with $\int_0^\infty \nu(u)\,\tfrac{du}{u} = 1$, narrow it to width $\varepsilon$, and take its Mellin convolution with $\psi$ to get a smoothed $\psi_\varepsilon$. There is a constant $C$ with $\lvert\psi_\varepsilon(X) - \psi(X)\rvert \le C\,\varepsilon X \ln X$ whenever $X > 3$, $0 < \varepsilon < 1$ and $X\varepsilon > 2$.

(2) Integral representation. $\psi_\varepsilon(X)$ is written as a contour integral over the vertical line $\operatorname{Re}(s) = 1 + 1/\ln X$ whose integrand is the product of $-\zeta'(s)/\zeta(s)$, the Mellin transform of the smoothing kernel, and $X^s$.

(3) Moving the contour. In the region $\lvert t\rvert > 3$, $\operatorname{Re}(s) \ge 1 - A/(\ln\lvert t\rvert)^9$ one has $\lvert\zeta'(s)/\zeta(s)\rvert \le C\,(\ln\lvert t\rvert)^9$, and in a rectangle with $\lvert t\rvert \le 3$ the function $\zeta'/\zeta$ is holomorphic except at $s = 1$. This is a quantitative strengthening of "no zeros on the line $\operatorname{Re}(s) = 1$" (a zero-free region). Moving the contour into this region picks up the residue at $s = 1$, which differs from $X$ by at most $c\,\varepsilon X$.

(4) Piece by piece. The integrals over the remaining pieces of the new contour are estimated one by one, using only the bounds of (3), the decay of the Mellin transform of the smoothing kernel, and $\lvert X^s\rvert = X^{\operatorname{Re}(s)}$.

(5) Choosing the parameters. With $\varepsilon = e^{-c_1(\ln X)^{1/10}}$ and cut-off height $T = e^{c_2(\ln X)^{1/10}}$, every error term becomes a multiple of $X e^{-c(\ln X)^{1/10}}$; the exponent $1/10$ comes from the $(\ln\lvert t\rvert)^9$ in the width of the zero-free region. The full proof is checked by the Lean kernel.
:::

Two remarks. First, the constant $c$ and the constant in the big $O$ are only asserted to exist; the theorem gives no values, and no finite table can test an asymptotic statement, so the example below only shows what the statement says. Second, the theorem gives a one-line manual derivation: $e^{-c(\ln x)^{1/10}} \to 0$, so $\psi(x)/x \to 1$. Passing from $\psi$ to the prime-counting function, $\pi(x) \sim x/\ln x$, is classically done by partial summation (literature result, not formalized in this book); the book cites no frozen declaration in the $\pi(x)$ form.

::: {.example #ex-chebyshev-psi-table title="ψ(x) Hugs x, While π(x) ln x / x Slowly Sinks Toward 1"}
The table comes from an exact computation that adds up the prime powers one by one, rounded to the digits shown.

| $x$ | $\psi(x)$ | $\psi(x)/x$ | $\psi(x) - x$ | $\pi(x)$ | $x/\ln x$ | $\pi(x)\ln x/x$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $10$ | $7.832$ | $0.783201$ | $-2.168$ | $4$ | $4.3$ | $0.9210$ |
| $10^2$ | $94.045$ | $0.940453$ | $-5.955$ | $25$ | $21.7$ | $1.1513$ |
| $10^3$ | $996.681$ | $0.996681$ | $-3.319$ | $168$ | $144.8$ | $1.1605$ |
| $10^4$ | $10013.397$ | $1.001340$ | $13.397$ | $1229$ | $1085.7$ | $1.1320$ |
| $10^5$ | $100051.564$ | $1.000516$ | $51.564$ | $9592$ | $8685.9$ | $1.1043$ |
| $10^6$ | $999586.597$ | $0.999587$ | $-413.403$ | $78498$ | $72382.4$ | $1.0845$ |

At $x = 10^6$, $\psi(x)/x$ is within $0.00041$ of $1$, while $\pi(x)\ln x/x$ is still $0.08$ away: counting with the weights $\ln p$ approaches the main term faster than counting the primes one by one. The sign of $\psi(x) - x$ keeps changing (positive at $10^4$ and $10^5$, negative at $10^6$); in the classical picture of the explicit formula, this is what the fluctuations from the zeros look like at small scale.

The error bound the theorem guarantees closes very slowly. Even with $c = 1$, $(\ln x)^{1/10}$ is only $1.3003$ at $x = 10^6$, a relative error bound of $e^{-1.3003} = 0.2725$, and at $x = 10^{100}$ it is still $e^{-1.7227} = 0.1786$. The actual relative error $\lvert\psi(x)/x - 1\rvert$ at $x = 10^6$ is only $0.00041$. For a comparison of shapes, the classical error term of de la Vallée Poussin, $x e^{-c\sqrt{\ln x}}$ (literature result, not formalized in this book), gives the relative value $0.0243$ at $x = 10^6$ with $c = 1$. What the frozen version buys is a proof that can be checked line by line, not the best error term.
:::

::: {.figure src="ch22-chebyshev-psi"}
**$\psi(x)$ hugs $x$, while $\pi(x)\ln x/x$ falls slowly.** Top: the cyan staircase is $\psi(x)$, which jumps by $\ln p$ at each prime power $p^k$ and climbs close to the ink line $y = x$. Bottom (logarithmic axis, $10 \le x \le 10^6$): the cyan $\psi(x)/x - 1$ soon lies on the zero line, while the grey $\pi(x)\ln x/x - 1$ is still $0.08$ at $10^6$. The curves are numerical results; [@thm-medium-pnt] is an asymptotic statement with no explicit constants, and a finite plot only shows what it says; the prime number theorem in its $\pi(x)$ form is a literature result.
:::

The prime number theorem needs only that the line $\operatorname{Re}(s) = 1$ is free of zeros; the Riemann Hypothesis asserts something deeper inside: that every zero in the critical strip lies on $\operatorname{Re}(s) = \frac{1}{2}$. Back to the wording question from the start.

::: {.theorem #thm-right-half-strip-rh-forms title="The Riemann Hypothesis Reduces to the Right Half-Strip; Mathlib's Nontrivial Zeros Lie in the Critical Strip, and the Two Formulations Agree" lean="D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh D5/S3/Zeros/ActualZeroGeometry.rh_iff_nontrivial_zeros_on_line D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Foundation.mem_criticalStrip_of_isNontrivialZetaZero"}
Let `RiemannHypothesis` be Mathlib's proposition (spelled out in Claim 2 of [@thm-cayley-critical-line-criterion]), and let $\zeta$ be `riemannZeta`.

1. **Right half-strip reduction.** If there is no $\rho \in \mathbb{C}$ with both $\zeta(\rho) = 0$ and $\frac{1}{2} < \operatorname{Re}(\rho) < 1$, then `RiemannHypothesis` holds.
2. **The two formulations agree.** `RiemannHypothesis` holds if and only if, for every $\rho \in \mathbb{C}$ with $\zeta(\rho) = 0$ and $0 < \operatorname{Re}(\rho) < 1$, one has $\operatorname{Re}(\rho) = \frac{1}{2}$.
3. **Mathlib's nontrivial zeros lie in the critical strip.** For every $\rho \in \mathbb{C}$, if $\zeta(\rho) = 0$, there is no natural number $n$ with $\rho = -2(n + 1)$, and $\rho \neq 1$, then $0 < \operatorname{Re}(\rho) < 1$.
:::

::: proof
Claim 1: take a nontrivial zero $\rho$ in Mathlib's sense (not of the form $-2(n+1)$ and not equal to $1$), suppose $\operatorname{Re}(\rho) \neq \frac{1}{2}$, and derive a contradiction in each of four cases. $\operatorname{Re}(\rho) \ge 1$: this contradicts Mathlib's theorem that $\zeta$ has no zero there. $\frac{1}{2} < \operatorname{Re}(\rho) < 1$: this contradicts the hypothesis. $0 < \operatorname{Re}(\rho) < \frac{1}{2}$: Mathlib's functional equation $\zeta(1 - \rho) = 2\,(2\pi)^{-\rho}\,\Gamma(\rho)\cos\bigl(\tfrac{\pi\rho}{2}\bigr)\,\zeta(\rho)$ gives $\zeta(1 - \rho) = 0$, and $1 - \rho$ lies in the right half-strip, again contradicting the hypothesis. $\operatorname{Re}(\rho) \le 0$: first, $\zeta(0) = -\frac{1}{2}$ gives $\rho \neq 0$; put $t = 1 - \rho$, so that $\operatorname{Re}(t) \ge 1$, and the functional equation writes $\zeta(\rho) = \zeta(1 - t)$ as $2\,(2\pi)^{-t}\,\Gamma(t)\cos\bigl(\tfrac{\pi t}{2}\bigr)\,\zeta(t)$; since $(2\pi)^{-t}$, $\Gamma(t)$ and $\zeta(t)$ are all nonzero, $\cos\bigl(\tfrac{\pi t}{2}\bigr) = 0$, that is, $t = 2k + 1$ with an integer $k \ge 0$, hence $\rho = -2k$, and $\rho \neq 0$ forces $\rho = -2(n+1)$, contradicting nontriviality (in the module `RightHalfStripRiemannReduction` this step is a private auxiliary lemma). Claim 2, forward: a zero in the critical strip has positive real part, so it is not of the form $-2(n+1)$, and real part below $1$, so it is not $1$; `RiemannHypothesis` applies directly. Backward: a zero in the right half-strip lies in the critical strip, so by hypothesis its real part is $\frac{1}{2}$, contradicting a real part above $\frac{1}{2}$; now apply Claim 1. Claim 3 is proved in a different frozen module, by exactly the arguments of the first and last cases of Claim 1: the real part is below $1$ because Mathlib's $\zeta$ has no zero on $\operatorname{Re}(s) \ge 1$, and it is positive because, if $\operatorname{Re}(\rho) \le 0$, the functional-equation argument above applied to $t = 1 - \rho$ forces $\rho = -2(n+1)$, contrary to the hypothesis. In that module the step is a public frozen theorem. The full proof is checked by the Lean kernel.
:::

Claim 1 is the mirror picture of this section: the functional equation sends a zero $\rho$ in the left half-strip $0 < \operatorname{Re}(s) < \frac{1}{2}$ to the zero $1 - \rho$ in the right half-strip, so it suffices to guard one side of the mirror. In the forged quartet of [@ex-quartic-mock-quartet] below, for instance, $\tfrac{1}{4} + 14i$ in the left half-strip is sent by $s \mapsto 1 - s$ to $\tfrac{3}{4} - 14i$ in the right half-strip. (The Lean proof uses Mathlib's functional equation for $\zeta$ itself rather than the reflection of $\xi$ in [@thm-xi-reading-entire-reflection]; both describe the same symmetry $s \mapsto 1 - s$.) Claim 3 answers the question of wording raised at the start: Mathlib's nontrivial zeros all lie in the critical strip, and conversely a zero in the strip has real part strictly between $0$ and $1$, so it is neither of the form $-2(n+1)$ nor equal to $1$ (a one-line manual derivation). The two phrasings pick out the same zeros. The right-hand side of Claim 2 states classical RH in the critical strip. This equivalence and the radial equivalence of [@thm-cayley-critical-line-criterion] give both formulations from the classical RH part of [@conj-riemann-hypothesis].

::: {.remark #rem-zeta-zero-free-region-literature title="The Trivial Zeros of ζ (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** The negative even integers $-2, -4, -6, \dots$ are indeed zeros of $\zeta$ (Riemann, 1859). The frozen results above only cover the other direction: Claim 3 of [@prop-zeta-real-axis-sign] says that a real zero outside $(0, 1)$ can only be one of these negative even integers, and Claim 3 of [@thm-right-half-strip-rh-forms] says that a zero outside the critical strip can only be one of them or $s = 1$, which the manual derivation after [@prop-xi-zeros-strip-zeros] rules out. That these negative even integers really are zeros is the Mathlib theorem `riemannZeta_neg_two_mul_nat_add_one`; the pinned repository only uses it inside proofs and does not freeze it as a citable declaration.
:::

We now return to the Cayley coordinate and look at the reflection and the conjugation on the unit circle.

Write $w = \dfrac{s - 1}{s}$. Each of the three symmetries takes a clean form in the coordinate $w$ (one line of manual derivation each):

$$
\begin{aligned}
s \mapsto 1 - s &:\qquad w \mapsto \frac{(1 - s) - 1}{1 - s} = \frac{s}{s - 1} = \frac{1}{w}, \\
s \mapsto \overline{s} &:\qquad w \mapsto \overline{w}, \\
s \mapsto 1 - \overline{s} &:\qquad w \mapsto \frac{1}{\overline{w}} .
\end{aligned}
$$

The third line is **inversion in the unit circle**: it moves a point inside the circle to the point outside on the same ray and leaves the circle itself fixed. "The critical line is a mirror" and "the unit circle is the fixed circle of inversion" are one and the same sentence. The four-point orbit $\rho,\ \overline{\rho},\ 1 - \rho,\ 1 - \overline{\rho}$ of an off-line zero becomes $w,\ \overline{w},\ \frac{1}{w},\ \frac{1}{\overline{w}}$ in the coordinate $w$: two points inside the circle and two outside. The departure from the circle also has a closed form (from $|s - 1|^2 - |s|^2 = 1 - 2\sigma$, with $s = \sigma + it$):

$$
|w|^2 - 1 \;=\; \frac{1 - 2\sigma}{\sigma^2 + t^2} .
$$

::: {.viz src="critical-mirror" preset="cayley" height="500"}
**The critical line rolled into the unit circle.** $\rho = \frac{1}{2} + 14.134725\,i$ is on the mirror, and its image $w$ lies on the cyan unit circle at an angle of $4.05^\circ$; the grey dots are the first five zeros (numerical) in both planes, all on the circle near $w = 1$ on the right. Here $s \mapsto 1 - \overline{s}$ is inversion in the circle, which leaves the circle's own points fixed ([@thm-cayley-critical-line-criterion]).
:::

::: {.example #ex-cayley-unit-circle-zeros title="Where the First Five Zeros Sit on the Unit Circle, and How Far an Off-Line Point Leaves It"}
**Points on the critical line.** For $s = \frac{1}{2} + it$ one has $s - 1 = -\overline{s}$, hence $w = -\overline{s}/s$ and $|w| = 1$. For $t > 0$, $\arg s = \arctan(2t)$, so

$$
\arg w \;=\; \pi - 2\arctan(2t) \;=\; 2\arctan\frac{1}{2t} .
$$

The point $t = 0$ (that is, $s = \frac{1}{2}$) lands at $w = -1$, and $w \to 1$ as $t \to +\infty$. The upper half of the critical line is rolled onto the upper semicircle, running from $-1$ to $1$.

**The first five zeros.** The imaginary parts $t_n$ are taken from the literature (a literature result, not formalized in this book); the other columns are computed from the formula above and rounded to the digits shown:

| $n$ | $t_n$ | $\arg w_n$ (radians) | $\arg w_n$ (degrees) | $w_n$ |
| :---: | :---: | :---: | :---: | :---: |
| $1$ | $14.134725$ | $0.070718$ | $4.0519^\circ$ | $0.997501 + 0.070659\,i$ |
| $2$ | $21.022040$ | $0.047560$ | $2.7250^\circ$ | $0.998869 + 0.047542\,i$ |
| $3$ | $25.010858$ | $0.039977$ | $2.2905^\circ$ | $0.999201 + 0.039967\,i$ |
| $4$ | $30.424876$ | $0.032865$ | $1.8830^\circ$ | $0.999460 + 0.032859\,i$ |
| $5$ | $32.935062$ | $0.030360$ | $1.7395^\circ$ | $0.999539 + 0.030356\,i$ |

The zero of smallest imaginary part in the upper half-plane is $t_1$, so by the D5 proof of the Riemann Hypothesis ([@conj-riemann-hypothesis]) together with [@thm-cayley-critical-line-criterion], every nontrivial zero of the upper half-plane is crowded onto a short arc of the unit circle with argument at most $4.06^\circ$ (exact upper bound $2\arctan\frac{1}{2t_1} \approx 4.0519^\circ$), accumulating at $w = 1$; the zeros of the lower half-plane are their conjugates.

**A few reference points.** $s = 2 \mapsto w = \frac{1}{2}$ (inside the circle), and its reflection $s = -1 \mapsto w = 2$ (outside), reciprocals of each other; $s = 1 \mapsto w = 0$; $s = \frac{1}{2} \mapsto w = -1$.

**Off-line points.** Take $s = 0.6 + 14i$: $|w|^2 - 1 = \dfrac{1 - 1.2}{0.36 + 196} = -1.0185\times10^{-3}$ and $|w| = 0.999491$. Its mirror image $1 - \overline{s} = 0.4 + 14i$ gives $|w|^2 - 1 = \dfrac{1 - 0.8}{0.16 + 196} = +1.0196\times10^{-3}$ and $|w| = 1.000510$. The product of the two norms is $1$, as inversion requires. At height $14$, leaving the critical line by $0.1$ moves the norm of the Cayley ratio away from $1$ by only about five parts in ten thousand: in the coordinate $w$, the high part of the critical strip is squeezed into a thin film hugging the circle.
:::

::: {.viz src="critical-mirror" preset="thin" height="500"}
**High up, the critical strip is a thin film on the circle.** $\rho = 0.6 + 14i$ is $0.1$ off the mirror, and its image leaves the circle by only about five parts in ten thousand: $\lvert w\rvert = 0.999491$, with the inverted image at $1.000510$. The magnifier at the lower left stretches the angle and $\ln\lvert w\rvert$ apart: the cyan circle becomes a straight line, and the four images sit on either side of it at the corners of a rectangle (the numbers are those of [@ex-cayley-unit-circle-zeros]).
:::

**Symmetry alone does not pin the zeros.** Since $\xi$ has both the reflection and the conjugation symmetry, could these two symmetries by themselves force the zeros onto the mirror? They cannot, and a quartic polynomial suffices as a counterexample. The module `D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization` at the pinned commit writes it down.

::: {.definition #def-off-critical-quartic title="The Off-Critical Quartic, Full ζ Symmetry, and Fixed-Line Localization" lean="D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.offCriticalQuartic D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.sourceZeros D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.HasFullZetaSymmetry D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.FixedLineLocalization"}
For real numbers $\delta, \gamma$ and a function $F : \mathbb{C} \to \mathbb{C}$:

1. The **off-critical quartic** [`offCriticalQuartic`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.offCriticalQuartic) $\delta\ \gamma\ s$ is defined as

   $$
   \bigl((z - \delta)^2 + \gamma^2\bigr)\,\bigl((z + \delta)^2 + \gamma^2\bigr), \qquad z = s - \frac{1}{2} ;
   $$

2. [`sourceZeros`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.sourceZeros) $\delta\ \gamma$ is the finite set $\bigl\{\tfrac{1}{2} + \delta + i\gamma,\ \tfrac{1}{2} + \delta - i\gamma,\ \tfrac{1}{2} - \delta + i\gamma,\ \tfrac{1}{2} - \delta - i\gamma\bigr\}$;
3. $F$ has **full $\zeta$ symmetry**, [`HasFullZetaSymmetry`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.HasFullZetaSymmetry) $F$, if $F(1 - s) = F(s)$ for every $s$ and $F(\overline{s}) = \overline{F(s)}$ for every $s$;
4. $F$ satisfies **fixed-line localization**, [`FixedLineLocalization`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.FixedLineLocalization) $F$, if for every $s$, $F(s) = 0$ implies $\operatorname{Re}(s) = \frac{1}{2}$.
:::

::: {.theorem #thm-full-symmetry-not-localization title="An Entire Function with Full ζ Symmetry Can Have No Zero on the Critical Line" lean="D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization"}
Let $\delta, \gamma \in \mathbb{R}$ with $\delta \neq 0$ and $\gamma \neq 0$, in the notation of [@def-off-critical-quartic]. Then:

1. The function $F = \operatorname{offCriticalQuartic}\ \delta\ \gamma$ is complex differentiable on all of $\mathbb{C}$ and has full $\zeta$ symmetry; for every $s$, $F(s) = 0$ if and only if $s \in \operatorname{sourceZeros}\ \delta\ \gamma$; the set $\operatorname{sourceZeros}\ \delta\ \gamma$ has exactly $4$ elements; and every zero $s$ of $F$ satisfies $\operatorname{Re}(s) \neq \frac{1}{2}$.
2. Consequently, the statement "every function $F : \mathbb{C} \to \mathbb{C}$ that is complex differentiable on $\mathbb{C}$ and has full $\zeta$ symmetry satisfies fixed-line localization" is false.
:::

::: proof
Since $(z \mp \delta)^2 + \gamma^2 = (z \mp \delta - i\gamma)(z \mp \delta + i\gamma)$, the quartic splits into four linear factors and its zeros are exactly $z = \pm\delta \pm i\gamma$. The reflection $s \mapsto 1 - s$ is $z \mapsto -z$, which swaps the two quadratic factors; all coefficients are real, so the function commutes with conjugation. A polynomial is complex differentiable everywhere. The four zeros have real parts $\frac{1}{2} \pm \delta$, none equal to $\frac{1}{2}$ when $\delta \neq 0$; they are pairwise distinct when $\delta \neq 0$ and $\gamma \neq 0$. Claim 2 follows by instantiating the universal statement at the $F$ of Claim 1. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-quartic-mock-quartet title="A Forged Off-Line Quartet of Zeros: δ = 1/4, γ = 14"}
Take $\delta = \frac{1}{4}$ and $\gamma = 14$. The four zeros supplied by [@thm-full-symmetry-not-localization] are

$$
\tfrac{1}{4} \pm 14i, \qquad \tfrac{3}{4} \pm 14i ,
$$

all inside the critical strip $0 < \operatorname{Re}(s) < 1$, at about the height of the first zero of $\zeta$, and none of them on the critical line.

**Numerical check of the symmetries.** At $s = 0.3 + 2i$, $F(s) = 36903.7205 - 307.1640\,i$; $F(1 - s) = F(0.7 - 2i)$ returns the same number; $F(\overline{s}) = 36903.7205 + 307.1640\,i$ is its conjugate.

**On the critical line.** Substituting $z = it$ and expanding (a manual derivation):

$$
F\bigl(\tfrac{1}{2} + it\bigr) \;=\; \bigl(\delta^2 + \gamma^2 - t^2\bigr)^2 + 4\delta^2 t^2 .
$$

The value is real — a necessary consequence of full symmetry, for the same reason that $\xi$ is real on the critical line — and strictly positive. Minimizing over $t^2$, the minimum is attained at $t^2 = \gamma^2 - \delta^2$ and equals $4\delta^2\gamma^2 = 49$; at $t = 14$, $F = 49.0039$. This function never changes sign along the critical line.

**In the Cayley coordinate.** The images of the four zeros have $|w| = 0.998727$ (for $\frac{3}{4} \pm 14i$) and $|w| = 1.001274$ (for $\frac{1}{4} \pm 14i$): two inside the unit circle and two outside, paired by inversion, with logarithmic radial defects $\mp 1.2735\times10^{-3}$, none of them zero.

Compare [@ex-xi-mirror-values]: $\xi$ is likewise real along the critical line, but it changes sign between $t = 14$ and $t = 15$. Symmetry guarantees "real on the mirror"; it does not guarantee "changes sign on the mirror".
:::

::: {.viz src="critical-mirror" preset="quartic" height="500"}
**Symmetry does not pin the zeros.** The mock quartet $\frac{1}{2} \pm \frac{1}{4} \pm 14i$ lies entirely off the mirror (left). Top right: the quartic with the same symmetries along the critical line, $F(\frac{1}{2} + it)$, real and positive everywhere, its lowest point $49$ in amber. Bottom right: $\xi(\frac{1}{2} + it)$, crossing zero between $14$ and $15$ (the grey dot is the first zero, a numerical result). Each curve has its own scale ([@thm-full-symmetry-not-localization]).
:::

[@thm-full-symmetry-not-localization] shows why zero location needs more than reflection and conjugation. The proof of the frozen theorem [@conj-riemann-hypothesis] uses arithmetic information about the distribution of primes.

::: {.viz src="critical-mirror" height="560"}
**The mirror and the Cayley circle: the full laboratory.** Two scenes share one rail, the distance $\delta$ from $\rho$ to the mirror: the mirror scene puts the critical strip beside the Cayley coordinate $w = (s - 1)/s$, and the quartic scene puts the quartic with the same symmetries beside $\xi$ along the critical line. Drag $\rho$ on the left to move it. The draggable point belongs to the symmetry model. [@conj-riemann-hypothesis] locates the actual nontrivial zeros.
:::

**Reading the Euler product at $s = 1$: Robin's inequality.** Between the arithmetic of the Euler product and the zeros runs a one-way channel that the kernel has already checked, and its integer end needs no complex numbers at all. Take a positive integer $n$ and divide the sum $\sigma(n)$ of all its divisors by $n$. By the prime-axis factorization of Section 22.1 (a manual derivation), $\sigma(n)/n = \sum_{d \mid n} 1/d$ is a finite truncation of the Euler product at $s = 1$: only the prime axes that $n$ actually occupies are switched on, and the geometric series on each axis is cut off at the exponent $v_p(n)$. For $n \ge 2$,

$$
\frac{\sigma(n)}{n} \;=\; \prod_{p \mid n}\Bigl(1 + \frac{1}{p} + \cdots + \frac{1}{p^{v_p(n)}}\Bigr) \;<\; \prod_{p \mid n}\Bigl(1 - \frac{1}{p}\Bigr)^{-1} .
$$

The right-hand side fills every prime axis of $n$ to infinite depth; each of its factors is the local factor $(1 - p^{-s})^{-1}$ of [@thm-riemann-zeta-euler-product] evaluated at $s = 1$ (the full product diverges at $s = 1$: multiplying out these factors for the primes up to $x$ produces every $1/n$ with $n \le x$ exactly once, so the partial product is at least $\sum_{n \le x} 1/n$; and $s = 1$ is precisely the pole of [@lem-riemann-zeta-residue-one]). For $5040 = 2^4\cdot 3^2\cdot 5\cdot 7$:

$$
\frac{\sigma(5040)}{5040} \;=\; \frac{31}{16}\cdot\frac{13}{9}\cdot\frac{6}{5}\cdot\frac{8}{7} \;=\; \frac{403}{105} \;\approx\; 3.8381,
$$

while its saturated value is $2\cdot\frac{3}{2}\cdot\frac{5}{4}\cdot\frac{7}{6} = \frac{35}{8} = 4.375$. To make $\sigma(n)/n$ large, an integer has to occupy many small prime axes at once, and the more axes it occupies, the larger the integer itself becomes. The balance between the two is measured by the ruler $e^{\gamma}\ln\ln n$, where $\gamma = 0.5772\ldots$ is the Euler–Mascheroni constant; where this ruler comes from is explained at the end of this passage, and its classical link with the Riemann Hypothesis is recorded in [@rem-robin-criterion-literature]. The modules `D5/S3/Arith/Robin/FewDistinctPrimes` and `D5/S3/Arith/Robin/OffLinePeak/OriginalLocalA` of the pinned repository freeze two pieces of that link.

::: {.definition #def-divisor-ratio-mertens-error title="The Divisor Ratio, the Complete Mangoldt Cumulative Error, and Nontrivial Zeros" lean="D5/S3/Arith/Robin/PrimeFiberPropagation.divisorRatio D5/S3/Arith/Robin/CompleteMertensPeak.U D5/S3/Weil/ZeroSum.IsNontrivialZero"}
Write $\sigma(n) = \sum_{d \mid n} d$ for the divisor sum (Mathlib's `ArithmeticFunction.sigma 1`), $\gamma$ for the Euler–Mascheroni constant (`Real.eulerMascheroniConstant`), and $\ln$ for Mathlib's real logarithm `Real.log`.

1. The **divisor ratio** [`divisorRatio`](lean:D5/S3/Arith/Robin/PrimeFiberPropagation.divisorRatio) $n$ of a natural number $n$ is the real number $\sigma(n)/n$ (under Lean's total division it equals $0$ at $n = 0$).
2. The **complete Mangoldt cumulative error** [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U) of a real number $t$ is

   $$
   U(t) \;=\; t\sum_{0 < k \le \lfloor t\rfloor}\frac{\Lambda(k)}{k} \;-\; \psi(t) \;-\; t\ln t \;+\; (1 + \gamma)\,t ,
   $$

   where $\lfloor t\rfloor$ is the natural-number floor `⌊t⌋₊`, $\Lambda$ is the von Mangoldt function ($\Lambda(p^j) = \ln p$ for a prime $p$ and $j \ge 1$, and $0$ otherwise; it is a function on the natural numbers, not the $\Lambda(s)$ of [@def-xi-reading]), and $\psi(t) = \sum_{0 < k \le \lfloor t\rfloor}\Lambda(k)$ is the Chebyshev function (Mathlib's `Chebyshev.psi`).
3. $\rho$ is a **nontrivial zero**, [`IsNontrivialZero`](lean:D5/S3/Weil/ZeroSum.IsNontrivialZero) $\rho$, if $\operatorname{classicalZeta}(\rho) = 0$ and $0 < \operatorname{Re}(\rho) < 1$ (for $\operatorname{classicalZeta}$ see [@def-classical-zeta]).
:::

::: {.theorem #thm-robin-at-most-eight-primes title="Robin's Inequality on at Most Eight Prime Axes, and for Every Integer with $5040 < n < 223092870$" lean="D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870"}
In the notation of [@def-divisor-ratio-mertens-error], let $\omega(n)$ be the number of distinct prime factors of $n$ (`n.primeFactors.card`).

1. For every natural number $n$ with $5040 < n$ and $\omega(n) \le 8$,

   $$
   \frac{\sigma(n)}{n} \;<\; e^{\gamma}\,\ln\ln n .
   $$

2. For every natural number $n$ with $5040 < n < 223092870$, the same inequality holds. Here $223092870 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13\cdot 17\cdot 19\cdot 23$.
:::

::: proof
Claim 1 is proved in two ranges. **(i) $5040 < n < 6000$.** If every prime factor of $n$ lies in $\{2, 3, 5, 7, 11\}$, the frozen 11-smooth case [`robin_eleven_smooth`](lean:D5/S3/Arith/Robin/ElevenSmooth.robin_eleven_smooth) of the same library applies directly. Otherwise $n$ has a prime factor $p \ge 13$; split $n = p^a\cdot r$ with $r$ coprime to $p$. Then $p^a \ge 13$ forces $r < 462$; the factor on the $p$-axis is below $\frac{p}{p-1} \le \frac{13}{12}$, and the kernel checks $\sigma(r)/r \le \frac{13}{4}$ for each $r < 462$, so $\sigma(n)/n \le \frac{169}{48} \approx 3.521$, whereas $e^{\gamma} > \frac{89}{50}$ and $\ln\ln 5040 > \frac{1071}{500}$ give $e^{\gamma}\ln\ln n > 3.8127$.

**(ii) $n \ge 6000$.** Whenever a larger prime carries a larger exponent than a smaller prime, swap the two exponents; repeating this yields $m \le n$ with the same number of distinct prime factors, exponents non-increasing along the primes, and $\sigma(n)/n \le \sigma(m)/m$ (the frozen theorem [`exists_antitone_exponent_form`](lean:D5/S3/Arith/ExponentExchange/PrefixNormalForm.exists_antitone_exponent_form)). Non-increasing exponents mean that the primes of $m$ form an initial segment of the primes, so with at most eight of them they come from $2, 3, \dots, 19$. If $m \le 5040$: the frozen theorem [`golden_resource_unique_optimum`](lean:D5/S3/Arith/GoldenResourceOptimalInteger.golden_resource_unique_optimum) says that $5040$ is the unique maximizer of $\ln(\sigma(n)/n) - \frac{1}{25}\ln n$ over all positive integers, whence $\sigma(m)/m \le \frac{403}{105} \approx 3.8381$, while $e^{\gamma}\ln\ln n > \frac{89}{50}\cdot\frac{54}{25} \approx 3.8448$. If $m > 5040$: for $m < 10^{12}$ the kernel enumerates all products of $2, 3, \dots, 19$ with non-increasing exponents, bounds $\sigma(m)/m \le K/100$ on twelve intervals, and compares with a rational lower bound for $\ln\ln$ at the left end of each interval; for $m \ge 10^{12}$ the saturation bound $\sigma(m)/m \le \prod_{p \le 19}\frac{p}{p-1} = \frac{323323}{55296} < 5.85 \le \frac{89}{50}\cdot\frac{3317}{1000}$ suffices. Finally, $\ln\ln$ is increasing and $m \le n$, which carries the strict inequality from $m$ back to $n$. Every lower bound for $\ln\ln$ is a rational number obtained from a binary splitting $t = 2^k y$ ($1 \le y < 2$) and partial sums of the $\operatorname{artanh}$ series; $e^{\gamma} > \frac{89}{50}$ comes from a decimal lower bound for $\gamma$ and the first few terms of the exponential series.

**Claim 2.** If $n < 223092870$ had at least nine distinct prime factors, nine of them would multiply to a divisor of $n$ that is at least the product $223092870$ of the first nine primes, a contradiction; hence $\omega(n) \le 8$ and Claim 1 applies. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-robin-5040-threshold title="Why the Threshold Is 5040: Divisor Ratios Against Robin's Ruler"}
**The threshold itself.** Continuing the hand computation above: $\ln 5040 = 8.5251614$, $\ln\ln 5040 = 2.1430220$, $e^{\gamma}\ln\ln 5040 = 3.8168773$, whereas $\sigma(5040)/5040 = 3.8380952$, an excess of $0.0212180$. So $5040$ violates Robin's inequality, and the hypothesis $5040 < n$ of [@thm-robin-at-most-eight-primes] cannot be relaxed by a single step. Checking $3 \le n \le 5040$ one by one (a numerical computation, not a Lean theorem) finds exactly $26$ integers with $\sigma(n)/n \ge e^{\gamma}\ln\ln n$:

$$
\begin{aligned}
&3,\ 4,\ 5,\ 6,\ 8,\ 9,\ 10,\ 12,\ 16,\ 18,\ 20,\ 24,\ 30,\ 36, \\
&48,\ 60,\ 72,\ 84,\ 120,\ 180,\ 240,\ 360,\ 720,\ 840,\ 2520,\ 5040 .
\end{aligned}
$$

Claim 2 of [@thm-robin-at-most-eight-primes] says that after $5040$ there is not a single further one below $223092870$. The same exponent exchange computes the maximum of $\sigma(n)/n$ over $1\le n\le64^t$. Enumerate nonincreasing exponents in decreasing order of the support size. For a support with prime product $P$, every finite divisor ratio is strictly below $P/\varphi(P)$. At depth $64$, visiting $97\,103$ integers gives a maximum of about $9.85308$, below the upper reference value $e^\gamma\ln\ln(2\cdot64^{64})\approx9.95037$ from §30.12. Rational comparisons at every depth from $3$ through $64$ yield no common divisor seed above the corresponding reference value. Run `python3 experiments/quantum-geometry/replay/robin-cover-seeds.py 64` from the root of the experiments repository to reproduce the last depth. [Depth-by-depth check and exact pruning rule](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-cover-seeds.py)

**A comparison table.** Entries are rounded to the digits shown; the last column names the claim that covers the integer:

| $n$ | factorization | $\omega(n)$ | $\sigma(n)/n$ | $e^{\gamma}\ln\ln n$ | covered by |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $5040$ | $2^4\cdot 3^2\cdot 5\cdot 7$ | $4$ | $3.8380952$ | $3.8168773$ | violation, out of range |
| $5041$ | $71^2$ | $1$ | $1.0142829$ | $3.8169187$ | Claims 1 and 2 |
| $10080$ | $2^5\cdot 3^2\cdot 5\cdot 7$ | $4$ | $3.9000000$ | $3.9561030$ | Claims 1 and 2 |
| $55440$ | $2^4\cdot 3^2\cdot 5\cdot 7\cdot 11$ | $5$ | $4.1870130$ | $4.2583230$ | Claims 1 and 2 |
| $720720$ | $2^4\cdot 3^2\cdot 5\cdot 7\cdot 11\cdot 13$ | $6$ | $4.5090909$ | $4.6339957$ | Claims 1 and 2 |
| $223092870$ | $2\cdot 3\cdot 5\cdots 23$ | $9$ | $3.7476568$ | $5.2650506$ | neither |
| $3491888400$ | $2^4\cdot 3^3\cdot 5^2\cdot 7\cdot 11\cdot 13\cdot 17\cdot 19$ | $8$ | $5.3262898$ | $5.5032407$ | Claim 1 |

Right after the threshold, $5041 = 71^2$ sits on a single large prime axis and reaches only $26.6\%$ of the ruler. The dangerous integers are those that occupy the first few axes starting from $2$ with exponents that never increase from one axis to the next: $10080$, $55440$ and $720720$ reach $98.6\%$, $98.3\%$ and $97.3\%$ of the ruler, which is exactly why the proof moves the larger exponents onto the smaller primes. $223092870$ occupies nine axes but goes only one step along each, reaching $71.2\%$ of the ruler; that it satisfies the inequality is a numerical fact, and neither claim covers it. $3491888400$ is larger than $223092870$ but occupies only eight axes, so Claim 1 covers it.

**Why the saturation bound suffices above $10^{12}$.** With all eight axes $2, 3, \dots, 19$ filled, $\prod_{p \le 19}\frac{p}{p-1} = 5.8471318$, while $\ln\ln 10^{12} = 3.3189391$ and $e^{\gamma}\ln\ln 10^{12} = 5.9112709$: above $10^{12}$, an integer on at most eight axes cannot reach the ruler, however large its exponents. Each additional axis multiplies the saturated value by one more factor $\frac{p}{p-1} > 1$, which is why the proof must cap the number of axes.

**How far from Robin's ruler does one gate take an integer? (manual derivation)** Use the labels from [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md), with $0,1,2$ for the three corner cells and $3$ for the center. Three successive choices $i,j,k$, read from the parent inward, form one digit $d=16i+4j+k$ in the range $0\le d<64$. For example, $(1,0,2)$ gives $18$. Retaining the parent address $n$ gives the child $N=64n+d$. Division by $64$ recovers the parent and gate. In [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) the record starts at $h=1$, so the integers encoding geometric histories are exactly those whose leading base-$64$ digit is $1$. For the arithmetic calculation, extend the same operation to any integer $n>5040$. For example, $8192=(200)_{64}$ starts with $2$ and belongs to this larger domain. Which children inherit every prime factor of the parent with at least its original multiplicity? Since $N-64n=d$, we have $n\mid N$ exactly when $n\mid d$. Only $d=0$ qualifies. In the octant this gate selects the first corner cell three times.

One can read the same step prime by prime. For the nonzero rational $q=N/n$, we have $v_p(q)=v_p(N)-v_p(n)$ and $|q|_p=p^{-v_p(q)}$. Divisibility means precisely that every $v_p(q)\ge0$. In that case each finite absolute value is at most $1$, and the rational product formula $|q|_\infty\prod_p|q|_p=1$ gives the integer lower bound $|q|_\infty\ge1$. At gate zero the quotient is $64$, with factors $64$ at the real place and $1/64$ at the prime $2$. All the others equal $1$. These factors measure **one quotient at different places**. In the divisor ratio $D(n)=\sigma(n)/n$, each factor is **a finite geometric sum on one prime axis**. [Rational product formula](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)

For gate zero write $n=2^a m$ with $m$ odd. Moving to $64n$ adds six terms on the $2$-axis. The six terms give $D(64n)-D(n)=D(m)\sum_{j=1}^6 2^{-(a+j)}=63D(m)/(64\cdot2^a)$. Let $R(n)=e^\gamma\ln\ln n-D(n)$ be Robin's margin. Subtracting gives

$$
R(64n)-R(n)=e^\gamma\ln\!\left(1+\frac{\ln64}{\ln n}\right)-\frac{63D(m)}{64\cdot 2^a}.
$$

For $n=2^{13}$ the divisor ratio gains only $63/524288$, and the margin increases by about $0.675778$. For $n=3^8$, using $D(3^8)=(3^9-1)/(2\cdot3^8)$ gives a gain of $68887/46656$ in the divisor ratio, and the margin falls by about $0.786438$. The first integer has nearly saturated its $2$-axis. The second opens that axis for the first time.

Where does repeated use of gate zero bring the margin closest to violating Robin's inequality? Set $n_k=64^k n$, $x_k=\ln n_k$, and $h=\ln64$. From $n_k$ to $n_{k+1}$ the ruler gains $H_k=e^\gamma\int_0^h(x_k+t)^{-1}\,dt$, and the divisor ratio gains $B_k=63D(m)/(64\cdot2^a\cdot64^k)$. Comparing the integrands pointwise gives $H_{k+1}/H_k\ge x_k/(x_k+h)>1/2$, while $B_{k+1}/B_k=1/64$. Thus $H_k/B_k$ grows by a factor greater than $32$ at each step. There is a first $k$ with $H_k\ge B_k$, and $R(n_k)$ is the minimum on this entire sequence. Equality gives a tie with the next term.

**How many repetitions make gate zero the only label whose ray is lowest at its parent?** Repeating digit $d$ for $t$ frames gives $q=64^t+d(64^t-1)/63$. At every depth $t\ge58$, only $d=0$ minimizes at the parent. Its parent is $64^t$ and every subsequent margin increases strictly. For $d\ne0$ we have $v_2(q)=v_2(d)\le5$, so the first margin increment is less than $e^\gamma/t-63/2048<0$. At depth $57$, digit $32$ still minimizes at the parent. Its odd part has $338$ bits. Trial division through $10000$ bounds the first margin increment strictly between $0.0000810$ and $0.0001612$. The increment ratio above then gives strict increase at every later step (manual derivation and rational checks). [Integer certificate for the threshold](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py)

Suppose the reader can query the actual bilateral gate of §39.11, retain arbitrary auxiliary states, and use adaptive controls between queries. At depths $t\ge58$, deciding whether the parent minimizes takes exactly three queries. Fix the right gate and vary the three signs of the left half-unit. After two queries every amplitude is a polynomial of degree at most two in the signs. Its alternating sum over the eight sign choices vanishes, so the output for gate zero cannot be orthogonal to all seven alternatives (manual derivation). An integer probe on three query registers distinguishes all gate labels. The answer locates the minimum. A strictly negative witness also requires checking the margin of an actual integer. [Integer three-query probe](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py) If the reader must always answer yes or no, receives no list of candidates, and needs a guarantee for every gate, the optimal worst-case success probabilities with zero, one, two and three queries are $1/2,4/5,49/50,1$, respectively. With two queries the error can be held to $1/50$ for every gate. A guarantee of zero error takes the third query. The upper bounds again come from identities in the signs. With the right gate fixed, the output vector after one query is affine in the three signs, so twice the gate-zero output is a signed sum of four other outputs. After two queries the alternating sum vanishes, so the gate-zero output is a signed sum of the other seven. If every nonzero gate answers yes with probability at most $\delta$, the triangle inequality for norms shows that gate zero answers yes with probability at most $4\delta$ or $49\delta$, respectively. Setting $\delta=1-s$ gives $s\le4/5$ and $s\le49/50$. Conversely, suppose every nonzero-gate output has overlap of absolute value at most $o$ with the gate-zero output. Project onto the gate-zero output, and on a click answer yes with probability $1/(1+o^2)$; otherwise answer no. Gate zero answers yes with probability $1/(1+o^2)$. A nonzero gate clicks with probability at most $o^2$, so it answers no with probability at least $1-o^2/(1+o^2)=1/(1+o^2)$. The one- and two-query integer probes give $o=1/2$ and $1/7$, which attain $4/5$ and $49/50$ (manual derivation). [Overlap tables for the integer probes](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py)

For the constant words, the exact query count is three at depth $3$, two at depth $4$, and three again at every depth from $5$ onward. At depth $4$ precisely right labels $0,4$ have their minimum at the parent. Let $v=(1-i+j-k)/2$ and vectorize the matrix of right multiplication by $\bar v$, normalized to a unit vector on two query registers. Applying the true gate to both registers conjugates the right factor to $s_bv\bar s_b$ and cancels the left factor. The right labels fall into four mutually orthogonal groups, the first containing exactly $0,4$. At depth $3$ even a reader with quantum memory and arbitrary intermediate control needs three queries. An integer certificate combines $234$ necessary two-query equations so that every variable cancels but the right side is $10$. At every depth from $5$ onward some fixed left gate has just one right label whose minimum is at the parent. At depths $5,6,7$ fix left gates $0,4,0$ and check each label by interval arithmetic. For $t\ge8$ fix left gate $0$: every nonzero right label gives a parent with $2$-adic valuation at most $2$, so the first margin increment is strictly below $e^\gamma/8-63/256<0$, while the ray of right label $0$ keeps rising (manual derivation with interval checks). [Two-register probe at depth four and singleton checks at depths five to seven](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py) · [Proof note for the depth-three two-query bound](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/two-query-depth-three-dual.md)

Can integer arithmetic locate the minimum even if adjacent frames tie? Put $s_k=\lfloor\log_2 n\rfloor+6k$, the bit length of $n_k$ minus one. Since $1<e^\gamma<3$ and $u/(1+u)<\ln(1+u)<u$ for $u>0$, the ruler gain $H_k=e^\gamma\ln(1+6/\log_2 n_k)$ satisfies $L_k=\frac{6}{s_k+7}<H_k<U_k=\frac{18}{s_k}$.

Compare rationals until the first index $k$ with $B_k\le U_k$. All earlier steps strictly decrease the margin. Since $s_k\ge12$, the ratio $B_k/U_k$ shrinks by a factor $(s_k+6)/(64s_k)\le3/128$ at every step, so the search terminates. Moreover, $3(s_k+13)<64s_k$ gives $U_k/64<L_{k+1}$ and hence $B_{k+1}\le U_k/64<H_{k+1}$. The margin increases strictly from frame $k+1$ onward. All minimizers lie in $\{k,k+1\}$. To test their signs, one can enclose each candidate margin separately with rational bounds, without having to decide which frame is lower.

Given an integer $r\ge1$, one can search for a depth at which two rays reach their minima at least $r$ frames apart. Repeat gates $1$ and $63$ at each depth $t=3,6,9,\ldots$ and compute the adjacent candidate sets $I_1,I_{63}$ above. To find a depth where gate $1$ takes longer, stop when $\min I_1-\max I_{63}\ge r$. Exchange the sets to find the opposite order. Let $T_\pm(r)$ be the first depth at which the actual gap reaches $r$ in the specified direction, and let $S_\pm(r)$ be the depth returned. Each candidate set has width at most one, so $T_\pm(r)\le S_\pm(r)\le T_\pm(r+2)$. Both searches halt. Checking all preceding layers gives $T_+(1)=69$ and $T_-(1)=7038$. With depths weighted by $1/t$, the limiting mean number of extra zero frames taken by gate $1$ over gate $63$ is positive. Odd primes through $5000$ and their first six powers alone give a lower bound of $0.05014712$ frames. Every endpoint examined is $1$ modulo $3$ and has strictly positive margin. [Why both searches halt](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/gate-pair-frame-gap.md#2-both-searches-halt) · [First occurrences in both directions](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py) · [Logarithmically weighted gaps](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/gate-pair-frame-gap.md#3-the-logarithmic-mean)

One endpoint can also bound the minimum margin of the entire ray. For an integer $q=2^a m>5040$ with $m$ odd, set $x=\log_{64}q$, $C=e^\gamma$, $B=\lfloor\log_2q\rfloor+1$ and $W=63xD(m)/(64C\,2^a)$. Refine rational bounds on $W$ to obtain an upper bound $W\le V\le(1+1/B)W$. Take the least integer $j\ge0$ with $64^j\ge V$. All minimizers lie in $\{j,j+1\}$, and $R(64^jq)$ exceeds the ray minimum by at most $\delta=C(j+\tfrac12)/[x(x+j+\tfrac12)]$. If rational bounds place this one margin in $[\ell,u]$ and $d\ge\delta$ is rational, the ray minimum lies in $[\ell-d,u]$. Thus $\ell>d$ certifies strict positivity throughout the ray, while $u<0$ gives the strictly negative witness $64^jq$. For $q=3^{292}$ one may take $V=63.95$, giving $j=1$. Frame $2$ attains the minimum. The actual excess is about $0.00042106960137$ and the error bound is about $0.00044046076399$. For any fixed blueprint prefix, initial labeling and $u\in[0,1]$, there are powers of $3$ along which the actual excess divided by $\delta$ tends to $u$. [Proof note for the single-endpoint error](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/single-endpoint-ray-error.md) · [Interval check of the example](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-earliest-frame-readout.py) · [Proof note on sharpness for each prefix](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/single-endpoint-sharpness.md)

For any integer $p\ge0$, the minimum over the whole ray can be enclosed to width $2^{-p}$. Put $u=1/(2(x+j)+1)$. Approximate the logarithmic ruler increment between the candidates by the first $s$ odd-power terms of $2\operatorname{atanh}(u)$. The remainder lies in $[0,2u^{2s+1}/((2s+1)(1-u^2))]$. Take $\ell=\lfloor\log_2((B+2+6j)/3)\rfloor$ and $s=\max(1,\lceil(p+1)/(2\ell)\rceil)$. Add the midpoint of the remainder interval to the partial sum and compare with $W/(x64^j)$. Even for a near tie, the cited rounding rule selects an integer $n$ whose margin exceeds the minimum by at most $h=2^{-(p+1)}$. Enclose this one $R(n)$ in a rational interval $[l,v]$ of width at most $h$ and return $[l-h,v]$. For $q=3^{292}$, one series term selects frame 2. [Proof note on endpoint selection and rounding](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/ray-minimum-to-precision.md) At a fixed depth $t\ge3$, enumerate candidate parents with their factorizations and enclose each ray minimum to width $2^{-(p+1)}$. A strictly negative upper endpoint certifies that a specific integer on the ray has negative Robin margin. If every upper endpoint is nonnegative, every margin in the layer exceeds $-2^{-p}$. At depth $3$, the filter retains $1024$ of $262144$ addresses and the ray checks certify positivity throughout. [Layer enumeration and the three-label readout](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#robin-layer-candidates)

An exact tie obeys a stronger restriction (literature result and manual derivation). The odd parts of the distinct integers $N>5040$ satisfying $R(64N)=R(N)$ are multiplicatively independent. Thus any family $N=2^a m^b$, with a fixed odd $m>1$ and $b\ge1$, has at most one tie. For a finite set of ties, take a positive common rational factor $q$ of the divisor-ratio gains, writing $B_i=q m_i$. The ruler gain decreases strictly with $N_i$, so the positive integers $m_i$ are distinct. With $u=\exp(q/e^\gamma)$ we obtain $\ln N_i/\ln64=1/(u^{m_i}-1)$. The margin increases strictly on legal powers of two. For every remaining integer the logarithmic ratio is irrational, so the Gelʹfond–Schneider theorem forces $u$ to be transcendental.

::: {.lemma #lem-robin-tie-reciprocal-powers title="A linearly independent family of rational functions" lean="D5/S3/Arith/FunctionField/ReciprocalPowerIndependence.linear_independent_reciprocal_powers"}
Let $K$ be a field and $T$ an indeterminate. In $K(T)$ the constant $1$ and the functions $(T^m-1)^{-1}$ indexed by positive integers $m$ are linearly independent over $K$. Thus for finitely many distinct positive exponents $m_i$, a relation $c+\sum_i c_i/(T^{m_i}-1)=0$ with coefficients in $K$ forces $c$ and every $c_i$ to vanish.
:::

Take $K=\mathbb Q$. Since $u$ is transcendental, evaluation at $T=u$ is injective. The lemma therefore gives linear independence of $1$ and the values $\ln N_i/\ln64$ over $\mathbb Q$. Write $N_i=2^{a_i}o_i$ with $o_i$ odd. If $\prod_i o_i^{z_i}=1$ for integers $z_i$, taking logarithms gives $\sum_i z_i\ln N_i/\ln64=(\sum_i z_i a_i)/6$. Linear independence forces every $z_i$ to vanish. [The logarithmic-ratio form of Gelʹfond–Schneider](https://www.cambridge.org/core/journals/mathematika/article/linear-forms-in-logarithms-of-algebraic-numbers/55674A9E93007ADD34DCEDC12EA4FB4D)

This restriction also gives a halting result for prototile records. The interval $[1,X]$ contains at most $O(\sqrt X/\ln X)$ tie locations. Suppose each ordered digit is drawn independently and uniformly and its orientation is then erased. The probability that any record from depth $T$ onward admits an address whose zero-digit ray has a tie is $O(4^{-T})$. Thus on almost every path, from some depth onward, interval refinement returns in finite time the unique minimizing index for each compatible address. An algorithm that must halt on every input can refine all ordered addresses of that depth in parallel. It stops when the number left undecided reaches or falls below the integer bound from the counting proof. It reports an inconclusive result if the input record contains an undecided address and otherwise returns the exact index for each branch. This algorithm uses classical arithmetic workspace. Under the sampling rule above, the probability of an inconclusive answer at ten frames is less than $0.000551$. [Proof note on the counting bound, sampling assumptions and halting](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/robin-tie-count-and-halting.md)

How close can the two candidate margins actually be? Powers of three already give examples (manual derivation). Fix any ordered prototile prefix $P$. For every sufficiently large $k$, it has two descendants of the form $3^b$, one with its unique minimum after $k$ extra frames and the other after $k+1$. The adjacent differences have opposite signs and are both $O_P(64^{-2k})$ in magnitude. Along either ray $D(64^j3^b)<3$, so the minimum margin itself can be arbitrarily large even as the candidates approach one another. For prefix $72$ and $b=313\,791\,984\,898$, the seventh margin minus the sixth lies in $(4.95,4.96)\times10^{-22}$, and the sixth frame is the unique minimum.

The size of the difference comes from saturation of the divisor ratio. Put $C=e^\gamma$, $h=\ln64$, and $x=kh+b\ln3$. The margin difference at step $k$ is $C\ln(1+h/x)-(189/128)64^{-k}(1-3^{-b-1})$. Dropping the exponentially small term inside the parentheses gives a difference that changes sign at a real exponent $\beta_k$, where $x$ is of order $64^k$. The derivative of the first term with respect to $b$ is $-Ch\ln3/[x(x+h)]$, so moving a bounded number of exponents to either side changes the difference by only $O(64^{-2k})$. The irrational rotation $b\log_{64}3\bmod 1$ returns to the prefix interval with bounded gaps, giving exponents for $P$ on both sides. The omitted correction is $o(64^{-2k})$, and the single crossing determines the minimizing frame. [Proof note on the prefix construction, with interval checks](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/near-tie-powers-of-three.md)

The [prototile of §30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-12-1) gives two paths that can be compared by hand. Starting from the sentinel $1$, take the base-four word `111` twice on one path and `222` twice on the other. The addresses are $64(64+21)+21=5461$ and $64(64+42)+42=6826$. The words select transposed matrix entries. If both paths then keep taking the zero digit, they select the same diagonal entry at every subsequent frame. The two scalar sequences agree throughout for a common real symmetric preparation. Their Robin margins reach their minima at different frames:

- At $5461=43\cdot127$ the divisor ratio gains $B_0=5544/5461>1$, while $H_0<2\cdot6/12=1$ since $e^\gamma<2$. At the next frame, $B_1=B_0/64<2/64$ and $H_1>6/25$. The minimum occurs exactly one zero digit beyond the starting address.
- At $6826=2\cdot3413$, where $3413$ is prime, $B_0=107541/218432<1/2$. Since $e^\gamma>8/5$ and $\log_2 6826<13$, we have $H_0>(8/5)\cdot6/19>1/2$. The starting address already attains the minimum. For the number of such frames along one measured direction, see the [count in §39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-1).

Can a receiver check every compatible zero-gate ray if each frame supplies only an unordered slot? Suppose the two slots, in zero-based coordinates, are $\{2,3\}$ and $\{3,5\}$. The first digit can be $19$ or $26$, and the second $29$ or $43$. Starting from the sentinel $1$ gives four possible addresses, $5341,5355,5789,5803$. All are odd, so appending $k$ zero digits multiplies each divisor ratio by $2-64^{-k}$. The ratio at $5355$ is $1248/595>2$. The other ratios, $6270/5341,6624/5789,6640/5803$, are all below $6/5$. At the same depth $k$, only the ray from $5341$ has a smaller Robin threshold than the ray from $5355$, and the difference is less than $2\ln(5355/5341)/\ln5341<1/100$. Each of the other three margins therefore exceeds the margin on the ray from $5355$ by more than $79/100$ at every depth.

On the ray from $5355$, the first divisor-ratio increment satisfies $B_0=(63/64)D(5355)>1>H_0$. At the next step $B_1<3/64<6/25<H_1$. The minimum over all four rays thus occurs at $64\cdot5355=342720$. Since $e^\gamma>89/50$ and $\ln\ln342720>5/2$, the margin there is $R(342720)>(89/50)(5/2)-4953/1190=137/476>0$. This certifies a positive margin at every subsequent zero-gate address with both frame orientations unknown.

Can the length of a prototile record alone certify every ray compatible with its orientations? Let $T=7\,200\,000\,000\,000$. After $t\le T$ complete frames from the sentinel $1$, every address $b\in[64^t,2\cdot64^t)$ above $5040$ has a strictly positive margin after any number of additional zero gates. The minimum occurs no later than the eighth additional frame, and some addresses attain it there (published result and manual derivation).

Morrill and Platt’s Theorem 5 gives a positive margin for $5040<n\le10^{10^{13.11485}}$. Since $(6T+49)\log_{10}2<10^{13.11485}$, this covers $b$ through $64^8b$. Write $b=2^a m$ with $m$ odd and $C=e^\gamma$. For $m>5040$ the same theorem gives $D(m)/C<\ln\ln m<32$. Smaller $m$ satisfy $D(m)\le1+\ln5040<10$. Now $H_k/C>1/(t+k+2)$ and $B_k/C<32/64^k$. At $k=8$ we have $64^8>32(T+10)$. At every later step $64^k$ grows by a factor of $64$ and $32(T+k+2)$ increases by $32$, so the margin grows strictly from the eighth frame onward. To see all eight initial steps decrease, take $b=64^T+5$. This odd multiple of $3$ has $D(b)\ge4/3$, giving $B_k\ge21/(16\cdot64^7)>2/T>H_k$ for $0\le k\le7$. The address consists of $T-1$ zero frames followed by the digit $5$. [Morrill–Platt, Theorem 5](https://math.colgate.edu/~integers/v28/v28.pdf)

Within this range of record lengths, the unordered slots alone locate the first minimum to within one frame. To obtain the smallest compatible exponent $a_0$ of $2$, count the trailing zero frames and inspect the preceding nonzero slot. For an all-zero record $a_0=6t$. Transposing the nonzero slot changes the exponent by at most $3$. Take the first $j\ge0$ satisfying $32(t+j+2)\le2^{a_0}64^j$ and report $\max(0,j-1)$. The increment bounds give $B_j/C<32/(2^{a_0}64^j)\le1/(t+j+2)<H_j/C$, so no compatible first minimum comes after $j$. If $j\ge3$, the failure of the condition at $j-1$ gives $2^{a_0}64^{j-3}<(t+j+1)/128$. The true exponent is at most $a_0+3$, the odd divisor ratio is at least $1$, and $e^\gamma<2$, so at step $j-3$ the divisor-ratio gain exceeds the ruler gain by a factor greater than $\frac{63}{8}\cdot\frac{t+j-3}{t+j+1}>1$. No first minimum comes before $j-2$. Every compatible first minimum therefore lies between $\max(0,j-2)$ and $j$ (manual derivation). The shortest record admitting a two-frame gap has exactly $43\,962$ frames. In every shorter record the compatible first minima differ by at most one frame. At this length, two orientations of the last slot $\{0,1\}$ after the same parent give minima at the second and fourth additional frames. Two bounds exclude all shorter records. Transposing the last nonzero slot changes the exponent of $2$ by at most $3$, and every odd integer below $2\cdot64^{43961}$ has divisor ratio less than $10.788357$. Substituting these bounds into the increment comparison rules out a two-frame gap throughout that range. [Integer verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-first-two-frame-gap.py)

On one ray, the order of two minimizing frames can determine the sign. Let $j$ be the first minimum of $R(n)$ and $i$ the first minimum of $R(n)/(e^\gamma\ln\ln n)$. If $i<j$, then $j=i+1$ and $R(64^jb)<0$. If $i>j$, every margin on the ray is strictly positive. For example, two gates $14,50$ give $b=5042$ from the sentinel. Its absolute margin first reaches its minimum at frame $0$, and its relative margin at frame $1$. The sign implications use the strict increase of the denominator $e^\gamma\ln\ln n$ along the ray. Dividing a negative minimum by a larger denominator raises the quotient. Rays with equal indices still require an absolute sign test. [Proof note on the order of the first extrema](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/first-extremum-order.md) For two constant gate words at the same depth $t=3,6,9,\ldots$, let $i_d$ be the first frame maximizing the normalized Robin score $\sigma(n)/(ne^\gamma\ln\ln n)$ after gate $d$ has been repeated $t$ times. Then $i_{63}-i_1$ is either $0$ or $1$. Through depth $X$, at most $\log_{64}(X\ln X)+O(1)$ layers give different frames. The first such depth is about $3.52194\times10^{68}$. Gates $1$ and $63$ peak after $39$ and $40$ zeros there. At every earlier depth divisible by three, all odd parent addresses in the layer share one maximizing frame. [Proof note on the threshold and sparsity](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/normalized-score-peak-frame.md) · [Interval computation of the exact first depth](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py)

Two readings separated by several zero gates also give a test on two actual addresses. Given $m>5040$, write $Y=\ln m$ and $e=v_2(m)$. Select an integer $k$ between one and three frames above $Y(Y^{1/(2^{e+1}-1)}-1)/\ln64$. The divisor ratio divided by Robin’s ruler strictly decreases from $m$ to $64^k m$. If the absolute margin also decreases, both endpoints are strictly negative witnesses. By [@conj-riemann-hypothesis] and [@thm-robin-of-rh], both margins are positive at every admissible address, so this test never issues a negative certificate. Bounded trial division and an enclosure for the remaining prime factors give a per-address test polynomial in its bit length. For example, `python3 experiments/quantum-geometry/replay/robin-two-frame-test.py 5042` selects frame $4$, where the absolute margin has increased (manual derivation). [Proof note on the deterministic two-frame test](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/two-frame-ratio-test.md) · [Program checking bounded trial division](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/two-frame-ratio-test.py)

How can neighboring frames certify any strictly negative margin? Fix $n>5040$ and plot the three integers $n_j=64^j n$ for $j=0,1,2$ as $(L,D)=(e^\gamma\ln\ln n_j,\sigma(n_j)/n_j)$. A procedure selecting between two frames with known probabilities gives an expected point on the segment joining them. At least one frame has $D>L$ exactly when two procedures $A,B$ satisfy $L_B>L_A$, $L_B-D_B<L_A-D_A$, and $D_B/L_B<D_A/L_A$. Both probabilities can be dyadic. The successive slopes decrease strictly, so the points form a triangle. Near a vertex above $D=L$, a line $D=sL+c$ with $s>1$ and $c>0$ crosses the interior. Moving right along its chord decreases both the margin and the ratio. Strictness allows the mixing weights at the endpoints to be rounded to dyadics. Conversely, the slope between the two expected points lies strictly between $1$ and $D_A/L_A$. At least one integer selected by $A$ therefore has a negative margin, and an interval check on those integers identifies a witness (manual derivation).

Given any $N>5040$, divide by $64$ as long as $64\mid N$ and $N/64>5040$. This gives a unique starting integer $b$. The starts are exactly those $b>5040$ for which $64\nmid b$ or $b\le64\cdot5040$. Robin's inequality on the full domain is therefore equivalent to strict positivity of one minimum for each start. There are still infinitely many starts.
:::

::: {.figure src="ch22-robin-ruler"}
**Every integer above the ruler lies left of 5040.** The axis across is $n$ on a logarithmic scale and the ink curve is Robin's ruler $e^{\gamma}\ln\ln n$; for $3 \le n \le 5040$, $26$ magenta dots lie above it, the last being $5040$. Right of the dashed line only a pale cyan cloud remains below the ruler (only integers within $15\%$ of it are drawn), and the cyan rings, $10080$, $55440$ and $720720$, come up close to the ruler from below. The green arrow marks the range covered by [@thm-robin-at-most-eight-primes]: no $n$ with $5040 < n < 223092870$ reaches it. The points are numerical results. Together [@thm-robin-of-rh] and [@conj-riemann-hypothesis] give the inequality for every $n > 5040$.
:::

The analytic proof uses a one-sided estimate on a **prime error function**. The polar form of Landau's lemma assumes that $E$ is measurable and $|E(v)|\le Ce^v$ for $v\ge0$. Its integral $\Phi(s)=\int_0^\infty E(v)e^{(1-s)v}\,dv$, initially defined for $\operatorname{Re}s>2$, has a meromorphic continuation with $(s-1)\Phi(s)$ analytic at each point of $\operatorname{Re}s\ge1$. In $\operatorname{Re}\rho>0$ at most simple poles are allowed, with $r(\rho)=\lim_{s\to\rho}(s-\rho)\Phi(s)$. Suppose $\beta>0$, every real $x>\beta$ satisfies $\operatorname{Re}r(x)\ge0$, and $E(v)\le e^{(\beta-1)v}$ for all sufficiently large $v$. Then $r(\rho)=0$ wherever $\operatorname{Re}\rho>\beta$. Applying this to zeros requires establishing those hypotheses for the actual prime error. [§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md#sec-ch31-9-2-1) explains how ramp smoothing supplies the integral transform for the prime remainder. For all integers $n>5040$, [@conj-riemann-hypothesis] supplies RH and [@thm-robin-of-rh] gives the strict positivity of Robin's margin. [Polar Landau lemma](lean:D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau)

**The other direction: an off-line zero leaves evidence in the integers.** [@thm-robin-at-most-eight-primes] checks one fragment: the integers on at most eight prime axes. On the other side stands an implication: if $\zeta$ has a single zero to the right of the critical line, then some integer above $5040$ violates Robin's inequality, and its shape is prescribed — it is the least common multiple of $1, 2, \dots, \lfloor t\rfloor$, which occupies every prime axis below $t$.

::: {.theorem #thm-off-line-zero-robin-violation title="A Zero Right of the Critical Line Forces Some $\operatorname{lcm}(1, \dots, \lfloor t\rfloor)$ to Violate Robin's Inequality" lean="D5/S3/Arith/Robin/OffLinePeak/OriginalLocalA.original_zero_robin5040_localA"}
In the notation of [@def-divisor-ratio-mertens-error], let $\rho \in \mathbb{C}$ satisfy $\operatorname{IsNontrivialZero}\ \rho$, $\operatorname{Re}(\rho) > \frac{1}{2}$ and $\operatorname{Im}(\rho) > 0$. Put

$$
\begin{aligned}
\delta &= \operatorname{Re}(\rho) - \tfrac{1}{2}, \qquad D = \operatorname{Im}(\rho) + 10, \\
m_0 &= \frac{100\,D^2}{\delta^2}, \qquad m_1 = \frac{500\,D^4}{\delta^2}, \\
B_0 &= \exp\bigl(4\,(28\,m_1 + 20)^2\bigr) .
\end{aligned}
$$

Then there is a real number $A$ with $e^{4m_0} \le A \le e^{28m_1}$ and

$$
\sqrt{A}\,\bigl(4\ln A + 9\bigr) \;<\; U(A),
$$

and, for this $A$, a real number $t$ with $A \le t \le \exp\bigl(4(\ln A + 20)^2\bigr)$ such that $N = \operatorname{lcm}(1, 2, \dots, \lfloor t\rfloor)$ (Mathlib's `Nat.lcmUpto ⌊t⌋₊`) satisfies all of

$$
5040 < N, \qquad \operatorname{divisorRatio}\ N \;>\; e^{\gamma}\ln\ln N, \qquad N \;\le\; \exp\bigl(B_0\ln B_0\bigr) .
$$
:::

::: proof
The proof has two steps, matching the two parts of the Lean module `OriginalLocalA`.

**Step 1: from the zero to a peak.** The frozen result [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten) of the pinned repository says that every nontrivial zero satisfies $|\operatorname{Im}\rho| > 10$, so $D > 20$; also $0 < \delta < \frac{1}{2}$, hence $m_0 > 160000$. A spectral selection lemma first picks a scale $m \in [m_0, m_1]$ at which the contribution of $\rho$ itself dominates all other zeros; the zero term $H(y)$ (a sum over all nontrivial zeros) is then probed with a Gaussian kernel centred at $y = 16m$, of width comparable to $\sqrt{m}$, and modulated at the frequency $\operatorname{Im}\rho$. The zero $\rho$ makes this response at least $\frac{1}{2}e^{am}$ with $a = \operatorname{Re}(\rho)^2 + 16\operatorname{Re}(\rho) = \frac{33}{4} + 17\delta + \delta^2$, and $e^x \ge x^2/2$ together with $m \ge m_0$ gives $4000\,mD^2 < e^{17\delta m}$. Now argue by contradiction: suppose $U(A) \le \sqrt{A}(4\ln A + 9)$ throughout the window $[e^{4m_0}, e^{28m_1}]$. The integrated explicit formula gives $H(y) \le U(e^y)$, hence $H(y) \le (4y + 11)e^{y/2}$ for $y \in [4m, 28m]$; the mass of the Gaussian kernel is concentrated on this stretch (the rest is estimated separately), so the response is at most $2000\,mD^2e^{33m/4} < \frac{1}{2}e^{am}$, a contradiction. The surplus $17\delta + \delta^2$ in the exponent is the price of the zero leaving the critical line: at $\delta = 0$ the two bounds have the same exponent and the contradiction disappears.

**Step 2: from the peak to an integer.** By a frozen tail identity, $U(A) = -A\int_A^{\infty}\frac{\psi(u) - u}{u^2}\,du$ for $A \ge 2$: a large $U(A)$ means that from $A$ onwards $\psi(u)$ lies, on average, below the straight line $u$. Regard a certain weighted average of the Chebyshev tail beyond $e^y$ as a function of $y$; multiplied by a positive weight, its Gaussian average over $[\ln A,\ 4(\ln A + 20)^2]$ is nearly zero (at most $1000/(A\ln A)$ in absolute value, less than $\frac{1}{2\sqrt{A}}$ times the Gaussian average of the weight itself), so some $y$ in that range makes the weighted average exceed $-\frac{1}{2\sqrt{A}}$. Consequently the Mertens error $E_3(t) = \sum_{p \le t}\ln(1 - 1/p) + \ln\ln t + \gamma$ cannot stay at or above $-4/\sqrt{t} - (\psi(t) - t)/(t\ln t)$ on all of $[A, e^y]$, for integrating it back would contradict the peak (the frozen theorem [`finite_mertens_peak_of_signed_endpoint`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.finite_mertens_peak_of_signed_endpoint)). At a point $t$ where $E_3(t)$ drops below this threshold, take $N = \operatorname{lcm}(1, \dots, \lfloor t\rfloor)$: then $\ln N = \psi(t)$, and the divisor ratio of $N$ is the product of the truncated Euler factors on every prime axis below $t$, whose logarithm differs from that of the saturated value $\prod_{p \le t}\frac{p}{p-1}$ by at most $4/\sqrt{t}$; on the side of the ruler, $\ln\bigl(e^{\gamma}\ln\ln N\bigr) = \gamma + \ln\ln\psi(t)$, and the tangent inequality $\ln\ln\psi(t) \le \ln\ln t + \frac{\psi(t) - t}{t\ln t}$ compares it with $\ln\ln t$ (this is where the second term of the threshold comes from); so the drop of $E_3(t)$ turns into $\operatorname{divisorRatio}\ N > e^{\gamma}\ln\ln N$ (the frozen theorem [`common_robin_response`](lean:D5/S3/Arith/Robin/LcmRobinResponse.common_robin_response)). Finally, Mathlib's Chebyshev upper bound yields $\psi(t) \le t\ln t$, so $N \le e^{t\ln t}$, and $t \le \exp(4(\ln A + 20)^2)$ together with $\ln A \le 28m_1$ gives $N \le \exp(B_0\ln B_0)$. The full proof is checked by the Lean kernel.
:::

Apply the frozen classical Riemann hypothesis [@conj-riemann-hypothesis] to [@thm-robin-of-rh]. Every $n>5040$ then satisfies $\sigma(n)/n<e^\gamma\ln\ln n$. [@thm-off-line-zero-robin-violation] provides Robin’s argument from integers back to zeros. Conjugation brings a nontrivial zero to the right of the line into the upper half-plane, with [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten) excluding the real axis. The theorem would turn such a zero into an integer witness above $5040$, contradicting Robin’s inequality. [@thm-right-half-strip-rh-forms] extends right-half-strip nonvanishing to localization across the critical strip. [@thm-robin-at-most-eight-primes] gives an independent proof for integers with at most eight distinct prime factors.

The bounds in the theorem are explicit, but far too large for any search. To get a feel for their size, substitute the coordinates of the test point $0.6 + 14i$ of [@ex-cayley-unit-circle-zeros] into the formulas (without assuming a zero there): $\delta = 0.1$, $D = 24$, $m_0 = 5760000$ and $m_1 = 1.65888\times10^{10}$; the peak sits at some $A \ge e^{23040000}$, a number with more than ten million decimal digits; and in the bound $\exp(B_0\ln B_0)$ for $N$, $\ln B_0 = 4(28m_1 + 20)^2 \approx 8.62990\times10^{23}$. If there were such an off-line zero, the theorem would guarantee a violator within a bound too large for a practical search.

**Every admissible address under a prescribed prototile prefix passes the test.** Let $H$ be the address obtained by writing the prefix after the sentinel $1$. Appending $r$ frames enumerates the integers in $[H64^r,(H+1)64^r)$. The frozen theorem [@conj-riemann-hypothesis] together with [@thm-robin-of-rh] gives a strictly positive margin for every address above $5040$.

Enumerating addresses in this subtree and refining rational bounds on the margins never yields a strictly negative upper bound. The same holds for the test that constructs a two-point distribution for each address and checks three neighboring frames. One can also prescribe a residue modulo an integer with $\ln M_t=o(t)$ and construct, under any sufficiently long prefix, an entire zero-gate ray with strictly positive margins. [Congruence filters and the smallest prototile](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)

Suppose each frame draws one ordered gate independently and uniformly. The integer $h_t$ at depth $t$ is uniform on $[64^t,2\cdot64^t)$. How far can such a path go before even appending zero gates can no longer produce a nonpositive margin? Let $E_t$ mean that $64^kh_t>5040$ and $R(64^kh_t)\le0$ for some $k\ge0$. Let $W$ be the last depth at which $E_t$ occurs, taking $W=0$ if it never occurs and $W=\infty$ if it occurs infinitely often.  By [@conj-riemann-hypothesis] and [@thm-robin-of-rh], $E_t$ is empty on every path, so $W=0$ and $\mathbb E[e^{\lambda W}]=1$ for every real $\lambda$. For all addresses $h_t$ with $3\le t\le64$ and all $k\ge0$, the minimum of $R(64^kh_t)$ can be located exactly. Its unique minimizing integer is $m_*=(251\#)(19\#)(7\#)(5\#)(3\#)^2(2\#)^3$, where $p\#$ is the product of the primes through $p$. Its margin is about $0.090151717104733527$, strictly above $9/100$. Successive interval maxima of the divisor ratio locate all possible minima through total depth $t+k=65$. Beyond that depth the odd part of the starting address gives the uniform lower bound $0.09248$. Run `python3 experiments/quantum-geometry/replay/robin-cover-seeds.py 64 --ray-minimum` from the root of the experiments repository to reproduce the uniqueness check. [Integer certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-cover-seeds.py)

**Where the ruler comes from.** Both the shape and the constant of Robin's ruler $e^{\gamma}\ln\ln n$ have frozen support in the pinned repository. The two envelopes of Gronwall's theorem (T. H. Gronwall, 1913) are frozen as [`gronwall_envelopes`](lean:D5/S3/Weil/GronwallLowerEnvelope.gronwall_envelopes): for every real $\varepsilon > 0$,

1. there is an $N$ such that every natural number $n \ge N$ satisfies $\dfrac{\sigma(n)}{e^{\gamma}\,n\ln\ln n} \le 1 + \varepsilon$;
2. for every $N$ there is a natural number $n \ge N$ with $\dfrac{\sigma(n)}{e^{\gamma}\,n\ln\ln n} \ge 1 - \varepsilon$.

A manual derivation follows: replace the constant $e^{\gamma}$ of the ruler by any smaller positive number $c$, and item 2 (with $\varepsilon$ chosen so that $(1 - \varepsilon)e^{\gamma} > c$) produces arbitrarily large violators; replace it by any larger $c$, and item 1 says that the inequality holds from some point on. Robin's inequality asks about the constant $e^{\gamma}$ itself, with no $\varepsilon$ to spare, and demands it from $5040$ on. In Lean, the proof of the upper envelope splits the prime factors of $n$ at a cutoff, pads the small ones to all prime axes below the cutoff, and estimates them with Mertens' third theorem, which is frozen as well, as [`E₃.bound''`](lean:D5/S3/Weil/Mertens/Third.E₃.bound''): as the real number $x \to \infty$, $\prod_{p \le x}(1 - 1/p) \sim e^{-\gamma}/\ln x$; taking reciprocals (a manual derivation), the saturated value $\prod_{p \le x}(1 - 1/p)^{-1}$ of all prime axes below $x$ is asymptotic to $e^{\gamma}\ln x$. The lower envelope uses powers of primorials as witnesses.

::: {.remark #rem-robin-criterion-literature title="Robin’s Criterion"}
**Robin’s criterion (G. Robin, 1984).** [@thm-robin-of-rh] gives the forward implication. The reverse implication follows by the manual derivation above, using the symmetries and [@thm-off-line-zero-robin-violation]. Applying the forward implication to the frozen [@conj-riemann-hypothesis] and dividing by $n$ gives the original inequality $\sigma(n)/n < e^\gamma\ln\ln n$ for every $n>5040$.

Given a parent $q=2^a m$ with $m$ odd and $k\ge0$ additional zero frames, summing the $2$-axis gives $R(64^kq)=e^\gamma\ln(\ln q+k\ln64)-(2-2^{-(a+6k)})\sigma(m)/m$ for every $64^kq>5040$. Rational bounds in this expression enclose any chosen endpoint using only the parent and the frame count.

The transposed frames in §30.12 give $q=8149$ or $8170$. For the first address, the margin formula above at $k=0,1,2$ gives margins $2.87637,2.53065,3.00365$ (rounded). For the second, the first two margins are $1.97624,2.01614$. The strict growth of the increment ratio above puts the first ray’s minimum at frame $1$ and the second ray’s minimum at frame $0$. Every admissible endpoint on both rays satisfies the strict inequality of this section. [Prototile readout](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-12-1) · [Rational enclosures for the endpoints](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-two-frame-test.py)

**Testing the endpoints where the least common multiple changes (manual derivation).** Write $R(N)=e^\gamma\ln\ln N-\sigma(N)/N$. For each prime power $q=p^a\ge11$, with $p$ prime and $a$ a positive integer, set $L_q=\operatorname{lcm}(1,\ldots,q)$. The first endpoint is $L_{11}=27720>5040$. Starting at $L_q$, divide by $64$ as long as the quotient is an integer greater than $5040$. This gives $L_q=64^{j_q}b_q$. Which frame of this finite zero-digit path comes closest to violating Robin’s inequality? The last frame attains the minimum $M_q=\min_{0\le k\le j_q}R(64^k b_q)=R(L_q)$.

When $q<64$, we have $64\nmid L_q$, so the endpoint is the only frame. A final step $L_q/64\to L_q$ therefore requires $q\ge64$. Write $L_q=2^a m$ with $m$ odd, so $2^a\le q$. By the increment formula in [@ex-robin-5040-threshold], the divisor ratio gains $B=63D(m)/2^a\ge63/q$ on this step, where $D(m)=\sigma(m)/m$.

To bound the ruler gain, take $r=\lfloor q/2\rfloor$. The central binomial coefficient $\binom{2r}{r}$ divides $L_q$. Indeed, its valuation at a prime $p$ is a sum over $p^i\le2r$ in which each term $\lfloor 2r/p^i\rfloor-2\lfloor r/p^i\rfloor$ is at most $1$. The product $\prod_{i=1}^r(r+i)/i$ is at least $2^r$, giving $\log_2(L_q/64)\ge r-6\ge q/3$. Since $e^\gamma<3$ and $\ln(1+u)<u$ for $u>0$, the ruler gains $H<18/\log_2(L_q/64)\le54/q$. Thus the margin drops by more than $9/q$ in the final step. At each earlier step on the path, $B$ is larger and $H/B$ is smaller, so the drop $B(1-H/B)$ is larger too. This proves uniqueness of the endpoint minimum.

For example, at $q=64$ the highest power of $2$ dividing $L_{64}$ is $64$. The odd quotient $b_{64}$ has a divisor $3^3\cdot5^2\cdot7\cdot11>5040$, so $j_{64}=1$. The finite Euler product gives the two margins as approximately $3.627315$ and $0.196602$, with the minimum at the endpoint $L_{64}$.

When does a zero gate beyond the endpoint lower the margin further? Write $J(n)$ for the number of extra frames from $n$ to its first minimum. Set $s=\lfloor\log_2q\rfloor$. Among successive prime-power endpoints of the same bit length, $v_2(L_q)=s$ stays fixed while the divisor ratio of its odd part and $\ln L_q$ increase. At a given frame the ratio $Q$ of the divisor-ratio gain to the ruler gain therefore increases strictly. The minimum can switch only once between the two adjacent frames selected by the bit length. For example, in $256\le q<512$ the minimum stays at the endpoint through $q=361=19^2$. The next prime power, $367$, moves it one frame beyond the endpoint. At $q=512$ it returns to the endpoint. [Proof note on bit-length candidates and the switch](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/lcm-endpoint-frame-switch.md)

The switch can be isolated at a prescribed precision (manual derivation). Write $X=2^s$ and group consecutive integers in $[X,2X)$ with the same $L_q$ into a plateau. At the boundary $q'=p^e$ between consecutive plateaus, the odd-part divisor ratio gains a factor $1+(p-1)/(p(q'-1))$, with $p$ an odd prime. The ruler increment also decreases, so the multiplicative gain in $Q$ exceeds $1+1/(3X)$. Binary search can use a rational enclosure of width $1/(8X)$ for $\ln Q$ at each probe. If an enclosure contains zero, the jump bound determines the signs on both sides and leaves at most the probed plateau unresolved. For example, in $4096\le q<8192$ the bounds $0.999134<Q(4139)<0.999137$ and $1.001377<Q(4153)<1.001379$ put the switch from zero to one extra frame between these consecutive plateaus. The size of a jump also identifies the contribution of the incoming prime. If $z=p^e$ and $\Delta=\ln Q(z)-\ln Q(z-1)$, then for fixed odd $p$ we have $z\Delta\to1-1/p+\ln p$ as $e$ grows. Indeed, at $z$ the odd-part divisor ratio gains a factor $1+(p-1)/(p(z-1))$, whose logarithm is $(1-1/p)/z+O(z^{-2})$. The ruler part of $\ln Q$ is $F(y)=-\ln\ln(1+\ln64/y)$ with $y=\ln L_{z-1}+j\ln64$, where $j=O(\ln\ln z)$ is the frame index selected by the bit length, and $y$ grows by $\ln p$ at the jump. The two-sided bounds on $\ln(1+u)$ give $1/(v+\ln64)<F'(v)<1/v$, and the prime number theorem gives $y\sim z$, so the ruler part grows by $(1+o(1))\ln p/z$. Adding the two terms gives the limit, and uniformly over odd primes $z\Delta\ge(1-o(1))(1-1/p+\ln p)$. On $[X,2X)$ we have $X/z\in(1/2,1]$, the quantity $1-1/p+\ln p$ increases with $p$, and since $\log_{64}3$ is irrational, powers of $3$ approach $2X$ from below arbitrarily closely (manual derivation). Hence, within full-frame address intervals $X=64^t$, the lower limit of $X\Delta$ is $(2/3+\ln3)/2$, approached by powers of three near the right endpoint. One way to reach this precision is to sieve prime power sums at only about $2\sqrt z$ distinct integer quotients $\lfloor z/i\rfloor$, then use rational polynomials to bound the logarithms. A sign query at cutoff $z$ takes $O(z^{3/4}\operatorname{polylog}z)$ bit operations and $O(\sqrt z\operatorname{polylog}z)$ space. For an address written in $t$ full frames, this cost still grows exponentially with $t$. [Rational interval check of the precision bisection](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-endpoint-moments.py) · [Integer quotient algorithm and executable calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/ch22-s04-notes/prime-cutoff-sign-readers.md#2-power-moments-on-integer-quotients)

A prototile reading can distinguish the two endpoint behaviors (manual derivation and directed-rounding check). Read $85$ frames with first unordered slot $\{1,6\}$ and all remaining slots $\{0,0\}$. From the sentinel $1$ the possible addresses are $q_-=78\cdot64^{84}$ and $q_+=113\cdot64^{84}$. Their odd parts are $39$ and $113$, respectively, and their large $2$-adic valuations give $J(q_-)=J(q_+)=0$. Now use those addresses as cutoffs. For the step starting at $64L_q$, the two ratios $Q$ lie in $(0.79712,0.79713)$ and $(1.15602,1.15603)$, respectively. The error bounds for $\ln L_q$ and the Mertens product come from [Lee–Nosal, Theorem 1.2 and Corollary 1.3](https://arxiv.org/html/2312.05628v4#S1) (literature result), whose Riemann Hypothesis premise is supplied by the frozen theorem [@conj-riemann-hypothesis]. Hence $J(L_{q_-})=1$ and $J(L_{q_+})=2$. [Proof note and computation for the endpoint ratio enclosures](https://github.com/the-omega-institute/trureturing-experiments/blob/c5a4395d68c28e4c7fd0682c1d4e94cd59b4d22a/experiments/quantum-geometry/ch22-s04-notes/lcm-endpoint-frame-switch.md) Row indices $001$ and $110$ differ in all three bits. A cube tag takes the sign of each Bloch coordinate from one bit, so the two Bloch vectors are opposite and the two tags are orthogonal pure states. If the true row controls the preparation of one additional tag qubit, one measurement along that axis distinguishes the two rows without error, and the two intervals above then give the minimum depth of the actual endpoint. Since $\operatorname{lcm}(1,\ldots,q)$ changes only when $q$ passes a prime power, $L_q$ can also be obtained from the last prime power at or below the actual address.

How much earlier can a row tag reveal a single change of orientation? Fix the antipodal cube slot $\{2,5\}$. A reference stream writes $21=8\cdot2+5$ in every frame. A second stream writes the transposed digit $42$ only in frame $n\ge2$. Measuring that frame’s true-row tag along the known axis identifies the change immediately. If one observes only $J(L_q)$ on the two streams, the first difference occurs at frame $\lfloor32\cdot64^n/21\rfloor-23$ and lasts for $24$ consecutive frames. For a change in frame $2$, the minimizing indices first differ in frame $6218$ and agree again in frame $6242$. Rounding the two crossing times gives this delay using the book’s explicit endpoint estimates (written derivation and rational computation). [First disagreement intervals for the four antipodal axes](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-single-flip-clock.py)

For a longer unordered record, it suffices to accumulate the smallest and largest compatible addresses one slot at a time. All addresses at a fixed depth have the same bit length. The minimizing index increases monotonically with the cutoff and takes at most two adjacent values, so its values at the two extremes determine the entire attainable set. The offline reader tests both addresses with rational intervals, using the Lee–Nosal estimates above for its error bounds, and returns an inconclusive result when its bounds reach the switching boundary. When the total length is known, reading can stop as soon as every legal completion gives the same answer. In the $85$-frame example the first slot already fixes the answer $\{1,2\}$. Given a tag prepared from each true row, a local measurement along the lower-digit tag and its orthogonal direction can also certify the deeper index without false positives. [Replayable integer algorithm](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-lcm-endpoint-reader.py) · [Guard band and the tag measurement](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/lcm-endpoint-prefix-reader.md#1-the-guard)

The total length $t$ also gives a bound on how much of the record to read. Choose $j$ so that $64^j<6t\le64^{j+1}$. For each extreme address, its first $j$ slots enclose the switching point for every suffix in one interval. Measured in total frame lengths, this interval has width less than $3$ (written derivation). For example, $j=2$ throughout $683\le t\le43690$. If every slot lies on one of the cube’s four body diagonals, enumerating two-slot prefixes leaves only $51$ lengths that may require further reading. At every other length the first two slots determine the attainable set of $J(L_q)$ for every record. Up to $T$ there are at most $O(T^{1/3})$ exceptional lengths, since each digit of either extreme has four possible values. Allowing all unordered slots gives $36$ possible digits for each extreme and a bound of $O(T^{\log_{64}36})$. Given the full ordered address, the fast test is inconclusive at most $O(1+\log^* T)$ times along any stream up to depth $T$. Here $\log^* T$ counts the successive base-two logarithms needed to reach a value at most $1$. Every prescribed prefix has a computable extension attaining this order of growth. Streams with infinitely many inconclusive depths form a set of Hausdorff dimension zero in the prefix metric. [Prefix intervals and integer counts](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/lcm-endpoint-prefix-reader.md#2-reading-only-a-prefix) · [Iterated-logarithm bound and matching construction](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/lcm-endpoint-prefix-reader.md#3-a-complete-ordered-stream)

Suppose a program generates the three-level prototile address one frame at a time. Can its code predict the last depth at which the fast reader is inconclusive? Even under a promise that all sufficiently late digits are zero, any algorithm giving a safe cutoff would solve the halting problem. Have the generator emit a zero for each step of another machine. If that machine halts, extend the current prefix to force a later inconclusive frame, then emit zeros forever. A safe cutoff bounds the step at which the simulated machine could halt. Conversely, a halting oracle can decide whether any inconclusive depth remains beyond a proposed cutoff and so find the least safe one. For computable digit programs that output every frame, deciding whether only finitely many depths are inconclusive is $\Sigma^0_2$-complete. Each individual depth still requires only a finite computation. These results concern the specified rational interval reader (written derivation). [Digit construction and halting reductions](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/lcm-endpoint-prefix-reader.md#4-safe-cut-offs)

To test a candidate negative witness, specify the integer $N=64^kL_z$ by its cutoff $z$ and frame index $k$. First check $N>5040$, then enclose $S=\ln((\sigma(N)/N)/(e^\gamma\ln\ln N))$ in a rational interval. A positive lower bound certifies $R(N)<0$, and a negative upper bound certifies $R(N)>0$. Prime power sums on the integer quotient grid give any prescribed precision, with cost polynomial in both the bit length of the frame index and the number of precision bits. For example, at $z=4153$ one more frame lowers the margin. The two values of $S$ are approximately $-0.00218408$ and $-0.00218366$. Both intervals have negative upper endpoints, so Robin’s inequality holds strictly at both ends of this step. For a prime cutoff, running `python3 experiments/quantum-geometry/replay/robin-endpoint-moments.py prime-frame 101` certifies a strict score increase from $64^4L_{100}$ to $64^4L_{101}$. With precision fixed in advance, rejection certifies a decrease at the prescribed frame, and acceptance certifies an increase one frame later. [Written derivation and rational sign certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/ch22-s04-notes/prime-cutoff-sign-readers.md#4-the-absolute-sign-certificate) · [Fixed-precision prime-cutoff certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/ch22-s04-notes/prime-cutoff-sign-readers.md#5-the-fixed-precision-reader-at-prime-cutoffs)

Fix the number $k$ of zero gates and move the cutoff one step to the right. At every higher power $p^a$ of an odd prime ($a\ge2$), $S$ strictly increases and $R$ strictly decreases. When a prime $p\ge13$ enters for the first time, the divisor ratio gains a factor of $1+1/p$ from $N=64^kL_{p-1}$ to $pN$. Writing $Y=\ln N$, the score $S$ rises exactly when $Y(Y^{1/p}-1)>\ln p$. The left side increases strictly with $k$. Write $K(p)$ for the first frame giving a strict rise. For example, $K(97)=2$. At this frame both $S$ and $R$ increase as the cutoff moves from $96$ to $97$. [Proof for higher prime powers](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/ch22-s04-notes/prime-power-score-steps.md#2-proper-powers-of-odd-primes) · [Prime thresholds and rational enclosures](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/ch22-s04-notes/prime-power-score-steps.md#3-the-first-rising-frame-at-a-new-prime)

The growth of these frame counts records the positions of the zeta zeros. Let $\Theta$ be the supremum of the real parts of the nontrivial zeros. Then $\limsup_{p\to\infty}\ln(1+K(p))/\ln p=\Theta$ along the primes. Indeed, $K(p)$ differs from $(p-\ln L_{p-1})_+/\ln64$ by $O(\ln p)$. The explicit formula bounds its growth from above. In the other direction, a one-sided bound on the prime error rules out zeros in the corresponding half-plane. By [@conj-riemann-hypothesis], $\Theta=1/2$, so the growth exponent is $1/2$. [Derivation of the growth exponent](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/ch22-s04-notes/prime-power-score-steps.md#4-the-growth-exponent)

In the equivalence below, $q$ ranges over these prime powers and $N$ over the integers.

$$
\mathrm{RH} \quad\Longleftrightarrow\quad (\forall q,\ M_q\ge0) \quad\Longleftrightarrow\quad (\forall N>5040,\ R(N)>0).
$$

Applying [@conj-riemann-hypothesis] to [@thm-robin-of-rh] gives $R(64^k b_q)>0$ throughout each finite segment, so the attained minimum $M_q$ is strictly positive. For the converse in the criterion, [@thm-off-line-zero-robin-violation] turns a zero in the right half-strip into a negative margin at an endpoint $L_q$, where $q$ is the greatest prime power at most $\lfloor t\rfloor$. Conjugation lets us choose a zero in the upper half-plane, with the real axis excluded by [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten). Since $\operatorname{lcm}(1,\ldots,10)=2520$, we have $q\ge11$. By [@thm-right-half-strip-rh-forms], nonnegative endpoint margins therefore imply critical-line localization.
:::

The quartic in [@thm-full-symmetry-not-localization] has the same reflection and conjugation symmetries and has all its zeros off the critical line. The theorem below locates the actual Riemann zeta zeros and cites `riemannHypothesis` and `LFunction_eq_zero_re`, both kernel-checked declarations frozen in D5. The original proof is due to Levent Alpöge.

::: {.theorem #conj-riemann-hypothesis title="The Riemann Hypothesis and Dirichlet GRH" lean="D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_eq_zero_re"}
Every complex zero $\rho$ of $\zeta$ outside $\{1,-2,-4,\ldots\}$ has real part $1/2$. For every positive modulus $q$ and Dirichlet character $\chi$ mod $q$, every zero of $L(\rho,\chi)$ in the open strip $0<\operatorname{Re}\rho<1$ also has real part $1/2$.
:::

::: proof
A one-sided bound on the weighted prime remainder and Landau’s lemma give nonvanishing for $\operatorname{Re}s>1/2$, with the principal character at $s=1$ excluded. The functional equation rules out zeros in the left half of the critical strip, and modulus $1$ gives the classical result. The full proof is checked by the Lean kernel.
:::

**Original proof and independent kernel replays.** The formalization was released by Levent Alpöge on November 20, 2026 (technical overview at [`alpo.ge/remark.pdf`](https://alpo.ge/remark.pdf), transporting Stepanov's finite-field multiplicity method to $\mathbb{Z}$ via chains of theta lifts between definite unitary groups, Rallis seesaw duality, Gan–Gross–Prasad periods, and Bost's slope inequality), spanning 175,187 Lean 4 (`v4.33.1` + pinned `Mathlib`) modules; on November 21, 2026, a joint Lean and Mathlib announcement vetted and confirmed the classical `Mathlib.RiemannHypothesis` statement ([joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)). Our organization maintains reproducible modular builds and a public replay ledger in [`the-omega-institute/riemann-hypothesis`](https://github.com/the-omega-institute/riemann-hypothesis/tree/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6) ([`Statements.lean`](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Statements.lean) defines the propositions used here, and [`Main.lean`](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Main.lean#L4-L12) exports five headline theorems: `riemannHypothesis : RiemannHypothesis`, `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine`, `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf`, `LFunction_eq_zero_re : DirichletLZerosOnLine`, and `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine`; the companion guide *Symmetry on the Critical Line: How the Riemann Hypothesis Is Proved* is available in an [online English edition](https://rh.trureturing.org/riemann-hypothesis/en/) and [source repository](https://github.com/the-omega-institute/riemann-hypothesis-book)). The pinned source static scan ([`static-scan.txt`](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/verification/static-scan.txt)) confirms zero occurrences of `sorry`, `admit`, `opaque`, `native_decide`, or custom `axiom`, and the five-theorem axiom audit ([axiom audit](https://math.mit.edu/~drew/grh/audit.log)) confirms exclusive reliance on Lean's three standard axioms `{propext, Classical.choice, Quot.sound}`. Worldwide independent replay receipts include: Andrew Sutherland (MIT), whose `leanchecker` and `lean4lean` runs accepted all `175,187` modules with zero rejections, together with full-export acceptance by the independent Rust kernel `nanoda` and `con-leche --verified` plus a separate `con-leche` check confirming all five theorems against the Mathlib-only challenge ([`math.mit.edu/~drew/grh/`](https://math.mit.edu/~drew/grh/) · [axiom audit](https://math.mit.edu/~drew/grh/audit.log) · [con-leche comparison](https://math.mit.edu/~drew/grh/con-leche-compare.log)); `mrubinst/grh-lean-verification`, which replayed all `175,187` modules independently via Lean 4.33.1 `replayFromImports` ([replay summary](https://github.com/mrubinst/grh-lean-verification/blob/cd2dad86c884ab17f348189edae2e5c3248533a9/replay_summary.txt)); Elliot Arledge and Luis Rivera, whose two separate builds produced byte-identical five-theorem exports sharing SHA-256 `4301ce4828d397c728e87f3e6a1251aa42abe5e12809bb9e0b73cc3d33072e7e`, with each independent `nanoda` run checking all `1,484,729` declarations with zero errors and Rivera publishing a matching `con-leche` challenge comparison ([Arledge receipt](https://github.com/Infatoshi/rh-verification-receipts/blob/ac99f18cef21952de094234fab95db342ed16638/VERIFICATION_RESULT.txt) · [Rivera checksum](https://github.com/chubakueno/riemann-lean-verification/blob/975074872445beee5af4ea2d8e296b4b59f1d592/evidence/export/main.ndjson.sha256) · [Rivera nanoda](https://github.com/chubakueno/riemann-lean-verification/blob/975074872445beee5af4ea2d8e296b4b59f1d592/evidence/nanoda/nanoda-out.txt) · [Rivera con-leche](https://github.com/chubakueno/riemann-lean-verification/blob/975074872445beee5af4ea2d8e296b4b59f1d592/evidence/con-leche-compare/compare-out-windows.txt)); and the LUMI supercomputer team, which completed a sandboxed build of all `175,187` modules with zero final failures (after 718 retried attempts) whose `Main.olean` SHA-256 (`9146dfb4148e24d2252e04c50742f3e49dd126dfcc5006d10bf5f873ddf796ad`) matches MIT's build ([LUMI build record](https://github.com/aapolipponen/rh-lean-check-lumi/blob/82d91dbbd04d71f2cb45c3f2898f421b91c1c9d7/results/build-summary.json)).

::: {.theorem #thm-robin-of-rh title="The Riemann Hypothesis Implies Robin’s Inequality" lean="D5/S3/Arith/Robin/PriceRecord/Effective/RobinEffectiveLargeBand.effective_robin_of_rh"}
Given a proof of `RiemannHypothesis`, every natural number $n>5040$ satisfies $\sigma(n)<e^\gamma n\ln\ln n$, where $\sigma(n)=\sum_{d\mid n}d$ and $\gamma$ is the Euler–Mascheroni constant.
:::

::: {.remark #rem-rh-grh-direct-consequences title="Direct Mathematical Consequences of the Riemann Hypothesis and Dirichlet GRH (Manual Derivation and Classical Literature Results, Not Formalized in This Book)"}
**Manual derivations and classical analytic number theory literature results (not formalized in this book), taking [@conj-riemann-hypothesis] as input.** Applying [@thm-robin-of-rh] to the proof in [@conj-riemann-hypothesis] gives Robin’s inequality for every $n>5040$. Items 1–4 follow unconditionally by applying the frozen RH and Dirichlet GRH theorems. Item 5 lists related open problems.

1. **Zero Cayley radial defect and narrow unit-circle arc (frozen equivalence $+$ [@conj-riemann-hypothesis])**: By Claim 2 of [@thm-cayley-critical-line-criterion] and Claim 2 of [@thm-right-half-strip-rh-forms] (both frozen in this book), every nontrivial zero $\rho$ satisfies $\operatorname{logarithmicRadialDefect}\ \rho = 0$, placing every Cayley image $w_\rho = (\rho - 1)/\rho$ on the unit circle $\lvert w\rvert = 1$; together with the lowest positive-ordinate zero $t_1 \approx 14.134725$ ([@ex-cayley-unit-circle-zeros]), all upper-half-plane nontrivial zeros map into the narrow arc $0 < \arg w \le 2\arctan\frac{1}{2t_1} \approx 4.0519^\circ$ accumulating uniquely at $w = 1$.
2. **Elementary divisor-sum inequalities settled (Robin 1984; Lagarias 2002)**: By [@thm-robin-of-rh] and J. C. Lagarias's equivalence (*Amer. Math. Monthly* **109**, 534–543, 2002), both elementary arithmetic inequalities hold unconditionally across all target integers:
   $$
   \forall n > 5040,\quad \frac{\sigma(n)}{n} < e^{\gamma}\ln\ln n; \qquad\qquad \forall n \ge 1,\quad \sigma(n) \le H_n + e^{H_n}\ln H_n \quad \left(H_n := \sum_{k=1}^n \frac{1}{k}\right).
   $$
3. **Explicit square-root prime bounds, prime gaps, and Mertens's bound (Schoenfeld 1976; Cramér 1936; Littlewood 1912)**: By L. Schoenfeld (*Math. Comp.* **30**, 337–360, 1976, Theorem 10 and Corollary 1), both Chebyshev's $\psi(x)$ and the prime-counting function $\pi(x)$ obey explicit square-root envelopes:
   $$
   \lvert\psi(x) - x\rvert < \frac{1}{8\pi}\sqrt{x}\,\ln^2 x \quad (x \ge 73.2), \qquad \lvert\pi(x) - \operatorname{li}(x)\rvert < \frac{1}{8\pi}\sqrt{x}\,\ln x \quad (x \ge 2657).
   $$
   Numerical benchmarks (`NUM`): at $x = 10^4$, $\pi(10^4) = 1229$ and $\lvert\pi(10^4) - \operatorname{li}(10^4)\rvert \approx 17.1372 < \frac{1}{8\pi}\sqrt{10^4}\ln 10^4 \approx 36.6468$; at $x = 10^6$, $\pi(10^6) = 78498$ and $\lvert\pi(10^6) - \operatorname{li}(10^6)\rvert \approx 129.5492 < \frac{1}{8\pi}\sqrt{10^6}\ln 10^6 \approx 549.7017$. Consecutive prime gaps satisfy Cramér's bound $p_{n+1} - p_n = O(\sqrt{p_n}\ln p_n)$ (H. Cramér, 1936). The Mertens sum $M(x) = \sum_{n \le x}\mu(n)$ obeys Littlewood's bound $M(x) = O_\varepsilon(x^{1/2 + \varepsilon})$ for every $\varepsilon > 0$—crucially, **the sharper $\varepsilon$-free bound $M(x) = O(\sqrt{x})$ is not implied by the Riemann Hypothesis and remains unknown** (see §22.4.1 below).
4. **Dirichlet GRH equidistribution in arithmetic progressions and deterministic polynomial-time algorithms (Davenport; Lamzouri–Li–Soundararajan 2015; Bach 1990)**: By `DirichletLZerosOnLine`, for every modulus $q \ge 1$ and $\gcd(a, q) = 1$, primes in arithmetic progressions satisfy the single-modulus square-root bound $\pi(x; q, a) = \frac{\operatorname{li}(x)}{\varphi(q)} + O(\sqrt{x}\ln(qx))$ (H. Davenport, *Multiplicative Number Theory*, Ch. 20), and for every $q > 3$ (i.e. $q \ge 4$) the least prime $p \equiv a \pmod q$ obeys the explicit Linnik bound $p_{\min}(q, a) \le (\varphi(q)\ln q)^2$ (Y. Lamzouri, X. Li, K. Soundararajan, *Math. Comp.* **84**, 2391–2412, 2015, Corollary 1.2). By E. Bach (*Math. Comp.* **55**, 355–380, 1990, Theorem 2), the least quadratic nonresidue modulo an odd prime $p$ satisfies $n_p < 2(\ln p)^2$, and deterministic Miller–Rabin primality testing over all bases $a < 2(\ln n)^2$ decides primality with zero randomness in $\tilde{O}((\ln n)^4)$ bit operations (for a $2048$-bit integer, $2(\ln 2^{2048})^2 \approx 4{,}030{,}331.996$, requiring at most $4{,}030{,}331$ bases). A crucial cryptographic clarification: **fast deterministic primality testing and integer factorization are fundamentally asymmetric**; neither RH nor Dirichlet GRH yields a polynomial-time factoring algorithm for $N = pq$, and the hardness foundation of RSA is unaffected.
5. **Neighboring frontiers that remain open (`OPEN`)**: The external formal archive covers $\zeta(s)$ and Dirichlet $L$-functions over $\mathbb{Q}$ only. The following closely related statements are **not implied by [@conj-riemann-hypothesis] and remain strictly open (`OPEN`)**: the **Extended Riemann Hypothesis (ERH)** for Dedekind zeta functions $\zeta_K(s)$ of general number fields (hence Hooley's conditional proof of Artin's primitive-root conjecture and Weinberger's conditional classification of Euclidean principal ideal domains remain conditional), the **Grand Riemann Hypothesis (Grand RH)** for general automorphic $L$-functions, the **Simple Zeros** conjecture for $\zeta(s)$ and $L(s, \chi)$, Montgomery's pair-correlation / GUE statistics conjecture, and the construction of a genuine self-adjoint Hilbert–Pólya operator. Spectral reproducing-kernel positivity, super-exponential Li–Toeplitz collapse, primitive complex Dirichlet Hermite–Biehler kernels, and modular scattering strips are derived in [Chapter 31 §31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#sec-ch34-arc-calculus-riemann-and-hermite-biehler).
:::

::: {.remark #rem-euler-zeta-literature title="Evidence for Half-Plane Identities, Analytic Continuation, and the Frozen RH and Dirichlet GRH Theorems"}
The chapter draws on frozen theorems and on classical literature.

1. **Kernel-verified frozen theorems in this book (`LEAN ✓`)**: The formal blocks of this chapter — the unit residue at $s = 1$ ([@lem-riemann-zeta-residue-one]), the Dirichlet series identity on $\operatorname{Re}(s) > 1$ ([@prop-riemann-zeta-dirichlet-sum]), the Euler prime product identity on $\operatorname{Re}(s) > 1$ ([@thm-riemann-zeta-euler-product]), their direct equality on $\operatorname{Re}(s) > 1$ ([@cor-dirichlet-sum-eq-euler-product]), the coefficients of the additive Euler product as coloured partition counts ([@thm-coloured-partition-euler-product]), the linear independence of prime logarithms over the integers and the rationals ([@thm-prime-log-independence]), the irrationality of logarithms of natural numbers ([@lem-log-natural-irrational]), the closure of power orbits on a finite-dimensional torus together with Kronecker density ([@thm-torus-power-orbit-closure]), the entirety, reflection symmetry $\xi(1 - s) = \xi(s)$ and endpoint values of the xi reading ([@thm-xi-reading-entire-reflection]), the conjugation covariance of $\zeta$ and $\xi$ ([@prop-zeta-conjugation-covariance]), the Cayley unit-circle criterion with the radial equivalent of the Riemann Hypothesis ([@thm-cayley-critical-line-criterion]), the convergence of the alternating partial sums to $(1 - 2^{1-s})\,\zeta(s)$ ([@lem-alternating-zeta-partial-sums]), the sign of $\zeta$ on the real axis and its real zeros ([@prop-zeta-real-axis-sign]), the zeros of the xi reading as exactly the zeros of $\zeta$ in the critical strip together with the nonvanishing of the completed zeta on $\operatorname{Re}(s) \ge 1$ ([@prop-xi-zeros-strip-zeros]), the Prime Number Theorem in Chebyshev's form with an error term ([@thm-medium-pnt]), the right half-strip reduction and the agreement of Mathlib's formulation with the critical-strip one ([@thm-right-half-strip-rh-forms]), the quartic counterexample showing that full symmetry does not imply fixed-line localization ([@thm-full-symmetry-not-localization]), Robin's inequality on at most eight prime axes and for every $5040 < n < 223092870$ ([@thm-robin-at-most-eight-primes]), and the theorem that a zero right of the critical line forces some $\operatorname{lcm}(1, \dots, \lfloor t\rfloor)$ to violate Robin's inequality ([@thm-off-line-zero-robin-violation]) — are fully verified by the Lean kernel. Note that the Euler product is invoked solely inside the absolute-convergence half-plane `1 < s.re` ($\operatorname{Re}(s) > 1$) supplied by the Lean hypotheses.
2. **Classical theorems of analytic number theory (proved in the literature, not formalized in this book)**:
   - **Analytic continuation and trivial zeros (Riemann, 1859)**: $\zeta(s)$ has trivial zeros at $s = -2, -4, -6, \dots$ ([@rem-zeta-zero-free-region-literature]). (Analyticity of $\zeta(s)$ on $\mathbb{C} \setminus \{1\}$ no longer belongs to this layer: the pinned repository freezes [`classical_zeta_unique_simple_pole_residue_one`](lean:D5/S3/Zeros/ZetaUpgrade.classical_zeta_unique_simple_pole_residue_one).) (That there are no other zeros outside the critical strip $0 < \operatorname{Re}(s) < 1$ no longer belongs to this layer: it follows from Claim 3 of [@thm-right-half-strip-rh-forms] and the one-line manual derivation after [@prop-xi-zeros-strip-zeros]; for the real axis see [@prop-zeta-real-axis-sign].) (That the completed function $\xi$ is entire and satisfies $\xi(s) = \xi(1 - s)$ and $\xi(\overline{s}) = \overline{\xi(s)}$ no longer belongs to this layer: these are given by [@thm-xi-reading-entire-reflection] and [@prop-zeta-conjugation-covariance] through Mathlib's completed zeta.)
   - **The Prime Number Theorem in the $\pi(x)$ form (Hadamard, de la Vallée Poussin, 1896)**: the nonvanishing $\zeta(1 + it) \neq 0$ ($t \neq 0$; $t = 0$, i.e. $s = 1$, is the simple pole) no longer belongs to this layer, since it follows from [@prop-xi-zeros-strip-zeros] by a one-line manual derivation, and neither does the Prime Number Theorem in Chebyshev's form with an error term, see [@thm-medium-pnt]. What remains in this layer is the step from $\psi(x) \sim x$ to $\pi(x) \sim \frac{x}{\ln x}$ by partial summation, and de la Vallée Poussin's error term $O\bigl(x e^{-c\sqrt{\ln x}}\bigr)$;
   - **Explicit formulas (von Mangoldt, Weil)**: Fourier duality pairing prime-power logarithmic weights $\Lambda(n)$ with the spectral sum over nontrivial zeros $\rho$. (One integrated form no longer belongs to this layer: the pinned repository freezes [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), which says that for every real $y > 0$ the sum $\sum_{\rho} e^{\rho y}/(\rho(1 - \rho))$ over all nontrivial zeros, counted with multiplicity, equals $U(e^y) - \ln(2\pi) + \sum_{n \ge 1} e^{-2ny}/(2n(2n + 1))$, with $U$ as in [@def-divisor-ratio-mertens-error]; the proof of [@thm-off-line-zero-robin-violation] uses it.)
3. **The Riemann Hypothesis and related questions.** D5 proves classical RH and Dirichlet GRH in [@conj-riemann-hypothesis]. The discussion after [@rem-rh-grh-direct-consequences] treats questions about other L-functions and zero statistics.
:::

In Part VIII, we return to this critical strip armed with round-trip double projection and interior-chord tunneling (`MODEL` + `LEAN ✓` + `OPEN`): [Chapter 31 §31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md#sec-ch34-riemann-path-integral-and-prime-arcs) casts the Euler–Dirichlet identity as a path-integral model over prime minimal arc-trihedra $\Delta\mathcal{T}_p$, pairing half-density dual-shell balance with Weil explicit staircase reconstructions; [§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md#sec-ch34-arithmetic-pivots-and-resonant-tunneling) then introduces self-convolved multiplicative wavefronts, block Schur arithmetic pivots $\widetilde{G}_{PP}^{(\ell)}$, and a multi-stage Cayley resonant relay beneath the $s = 1$ pole barrier, isolating area-law decay of transverse shift-convolution entanglement across pivot subtrees as an open problem ([@prob-ch34-arithmetic-pivot-area-law]).

From the concept fibers of [Chapter 21](ch21-diagonalization-and-escape.md) to the prime orthogonal axes of this chapter, we have seen the rigid crystal structure of the integers $\mathbb{Z}$. What happens, however, when $\mathbb{Z}$ is submerged inside the dense continuum of the rational field $\mathbb{Q}$, where infinitely many fractions crowd between any two integers? Can first-order polynomial equations over $\mathbb{Q}$ still isolate the discrete integer skeleton $\mathbb{Z} \subset \mathbb{Q}$ — and why does the modern lock that achieves this rely on **quaternion norm spheres** and quadratic trace projections? Let us turn to [Chapter 23](ch23-diophantine-definability.md).

## 22.4.1 From Phasors to the Prime-Power Staircase: Truncation and Continuation Do Not Commute {#sec-ch22-4-1}

Earlier in this chapter we established the linear independence of prime logarithms over the integers and rationals ([@thm-prime-log-independence]), and in the present section we used entireness and functional reflection of the completed reading ([@thm-xi-reading-entire-reflection]) to characterize mirror pairing of zeros in the critical strip. When placing "prime-frequency phasors" alongside "zero-spectrum oscillations," the first analytical boundary to enforce is the **domain of convergence together with the exact limit to which each expression converges**: on the half-plane of absolute convergence $\operatorname{Re}(s) > 1$, the Dirichlet series and the Euler product converge absolutely to the **same nonzero value $\zeta(s)$**:

$$
\zeta(s) \;=\; \sum_{n=1}^{\infty} n^{-s} \;=\; \prod_{p}\bigl(1 - p^{-s}\bigr)^{-1}, \qquad \operatorname{Re}(s) > 1;
$$

whereas the Möbius Dirichlet series does not equal $\zeta(s)$, but instead converges absolutely to the **reciprocal value $1/\zeta(s)$**:

$$
\frac{1}{\zeta(s)} \;=\; \sum_{n=1}^{\infty} \mu(n)\,n^{-s}, \qquad \operatorname{Re}(s) > 1,
$$

where $\mu(n)$ is the number-theoretic **Möbius function** ($\mu(1) = 1$, $(-1)^k$ when $n$ is a product of $k$ distinct primes, and $0$ whenever $p^2 \mid n$; not to be confused with the path-marker overlap $\mu$ in quantum interference). Even inside $\operatorname{Re}(s) > 1$, at any finite cutoff $N$ the partial sum $S_N(s) = \sum_{n=1}^N n^{-s}$ and the finite Euler product approximate $\zeta(s)$ whereas the finite Möbius sum $\sum_{n=1}^N \mu(n)n^{-s}$ approximates $1/\zeta(s)$: at finite $N$, no identity guarantees equality among these truncations (or the reciprocal of the finite Möbius sum)—they generally differ, without excluding accidental coincidences—their coiling speed varies strongly with $t = \operatorname{Im}(s)$, and one cannot claim that a finite truncation has already reached the infinite limit. Heuristically, the Euler product is often likened to a "prime-path partition function" and $\mu(n)n^{-s}$ to a "Möbius exterior product" selecting each prime axis at most once; both phrases are purely **interpretive analogies**. Algebraically, $\zeta(s)\cdot\bigl(\sum_{n\ge 1}\mu(n)n^{-s}\bigr) = 1$ is **Dirichlet convolution inversion** ($\sum_{d \mid n}\mu(d) = [n = 1]$) on the commutative ring of arithmetic functions, **not an antisymmetric wedge product on an exterior algebra**—integer multiplication is commutative, and square factors $p^2$ are removed by the arithmetic coefficient $\mu(p^2) = 0$ rather than annihilated by anticommuting generators.

::: {.viz src="zeta-spectrum-lab" preset="domain" height="500"}
**Three-dimensional finite partial-sum and finite Euler-product polylines at $\sigma = 1.6$ (`domain`).** Along the purple coordinate axes, the 3D stage plots both the cyan finite partial-sum polyline $(\log n, \operatorname{Re} S_n, \operatorname{Im} S_n)$ and the magenta finite Euler-product polyline together with their respective projections on the far complex plane, while an amber dot marks the current index $n$. The view performs only finite-cutoff computations without analytic continuation, whose coiling varies with the parameters, and provides no remainder certificate toward an infinite limit.
:::

Once we cross the pole at $s = 1$ into the critical strip $0 < \operatorname{Re}(s) < 1$, **finite truncation and analytic continuation never commute**. On the critical line $\sigma = 0.5$, the partial sum $S_N(s) = \sum_{n=1}^{N} n^{-s}$ is merely a finite exponential polynomial, not the analytically continued $\zeta(s)$: because the term magnitudes $n^{-1/2}$ are not summable, $S_N(\frac{1}{2} + it)$ keeps winding in space; transient "false zeros" where $S_N$ crosses the zero axis drift with $N$ and **must not be called zeros of $\zeta(s)$**, while a hard cutoff $n \le N$ is **neither Dijkstra's shortest-path graph algorithm** nor a **physical quantum Zeno effect** under continuous measurement. Equally important is the boundary for the Mertens function $M(x) := \sum_{1 \le n \le x}\mu(n)$: comparing $\mu(n)$ to an independent random walk may suggest $O(\sqrt{x})$ heuristically, **but $M(x) = O(\sqrt{x})$ is not a known theorem, nor is $M(x) = O(\sqrt{x})$ implied by the Riemann Hypothesis**; the classical statement equivalent to [@conj-riemann-hypothesis]—and therefore now established unconditionally via [@conj-riemann-hypothesis] ([@rem-rh-grh-direct-consequences])—carries an arbitrary positive exponent margin:

$$
\forall \varepsilon > 0,\qquad M(x) \;=\; O_\varepsilon\!\bigl(x^{1/2 + \varepsilon}\bigr) \quad (x \to +\infty).
$$

Moreover, as demonstrated earlier by the degree-four off-line counterexample in `critical-mirror` ([@thm-full-symmetry-not-localization], [@ex-quartic-mock-quartet]), the modulus reflection symmetry $|\xi(s)| = |\xi(1-s)|$ from [@thm-xi-reading-entire-reflection] **only groups non-real zeros into symmetric quartets $\{\rho,\ \overline{\rho},\ 1 - \rho,\ 1 - \overline{\rho}\}$** and never forces zeros onto the critical line by symmetry alone.

::: {.viz src="zeta-spectrum-lab" preset="partial" height="500"}
**Three-dimensional finite partial-sum polyline at $\sigma = 0.5$ (`partial`).** Along the purple coordinate axes, the 3D stage plots the cyan finite partial-sum polyline $(\log n, \operatorname{Re} S_n, \operatorname{Im} S_n)$ with the Euler product hidden, while an amber dot marks the current index $n$. The view shows only the finite-cutoff partial-sum computation at the displayed parameters without analytic continuation and provides no remainder certificate toward an infinite limit.
:::

The classical analytical bridge that connects the critical-strip zero spectrum to the discrete arithmetic staircase on $x > 1$ is the full pointwise von Mangoldt explicit formula (with $\log$ denoting the natural logarithm throughout):

$$
\psi_0(x) \;=\; x \;-\; \lim_{T \to \infty} \sum_{|\operatorname{Im}\rho| \le T} \frac{x^\rho}{\rho} \;-\; \log(2\pi) \;-\; \frac{1}{2}\log\bigl(1 - x^{-2}\bigr), \qquad x > 1.
$$

Applying this identity requires five strict conventions: first, the sum ranges over **all nontrivial zeros $\rho$** in the critical strip $0 < \operatorname{Re}(\rho) < 1$, **counted with multiplicity**; second, because the sum converges only conditionally, the outer limit must be taken over **symmetric height cutoffs $|\operatorname{Im}\rho| \le T$ as $T \to \infty$** (along symmetric ordinate sequences avoiding zero ordinates in contour-integral proofs); third, at prime-power jump discontinuities one must use the **midpoint value** $\psi_0(x) := \frac{1}{2}\bigl(\psi(x^+) + \psi(x^-)\bigr)$; fourth, $-\log(2\pi)$ and $-\frac{1}{2}\log(1 - x^{-2})$ collect the exact contributions from the origin and the negative even trivial zeros; fifth, $\psi(x) = \sum_{n \le x}\Lambda(n)$ **counts all prime powers $p^k$ (including composite prime powers such as $4, 8, 9$), not primes alone**. Although classical analytic number theory provides analytical remainder bounds for truncated and smoothed explicit formulas, the real-spectrum mode on this page **displays only the first $10$ conjugate pairs of positive-ordinate critical-line zeros and carries no implemented error certificate**, so short numerical zero samples must never be treated as proofs.

::: {.example #ex-ch22-psi0-prime-powers-and-sampling title="Hand Calculation of Prime-Power Jumps on x ≤ 10 (Including 4, 8, 9) and Boundaries of the First-10-Pair Zero Sample"}
For $1 < x \le 10$, the first ten Möbius values $\mu(1),\dots,\mu(10)$ are $1, -1, -1, 0, -1, 1, -1, 0, 0, 1$ (vanishing at the squareful integers $4, 8, 9$), summing to $M(10) = -1$. By contrast, Chebyshev's staircase $\psi(x)$ exhibits genuine upward jumps of $\log 2$, $\log 2$, and $\log 3$ precisely at the composite prime powers $4 = 2^2$, $8 = 2^3$, and $9 = 3^2$: at $x = 8$, $\psi(8^-) = 2\log 2 + \log 3 + \log 5 + \log 7 = \log 420$ and $\psi(8^+) = \log 840$, so the midpoint normalization gives the exact value

$$
\psi_0(8) \;=\; \frac{5}{2}\log 2 + \log 3 + \log 5 + \log 7 \;=\; \log\bigl(420\sqrt{2}\bigr),
$$

and moving right from the midpoint $\psi_0(8)$ contributes the remaining half-jump $\frac{1}{2}\log 2$ at $x = 8$ (to $\psi(8^+)$) before crossing $x = 9 = 3^2$ adds the full jump $\log 3$ to reach $\psi_0(9.5) = 3\log 2 + 2\log 3 + \log 5 + \log 7 = \log 2520$, while the smooth non-oscillatory terms at $x = 8$ evaluate to $8 - \log(2\pi) - \frac{1}{2}\log(1 - 8^{-2}) = 8 - \log(2\pi) + \frac{1}{2}\log\frac{64}{63}$. Conversely, the real zero sample plotted on this page **includes only the first $10$ positive-ordinate zero conjugate pairs** without any error certificate covering the tail of high-ordinate zeros ($|\operatorname{Im}\rho| > T$); no short zero sample by itself constitutes evidence of spectral completeness or a proof of [@conj-riemann-hypothesis], while `quartet` serves as a synthetic off-line comparison model.
:::

::: {.viz src="zeta-spectrum-lab" preset="powers" height="500"}
**Three-dimensional comparison of the prime-power staircase $\psi_0(x)$ and a finite zero spectrum (`powers`).** The 3D stage plots the cyan exact prime-power staircase $\psi_0(x)$ alongside the magenta finite-spectrum curve reconstructed from the first $10$ conjugate pairs of positive-ordinate zeros along the purple coordinate axes. The amber marker indicates the selected $x$ position, and the discrepancy between the two 3D curves reflects truncation oscillations in an uncertified short zero sample.
:::

::: {.remark #rem-ch22-dlmf-zeta-explicit-literature title="Literature Index on Dirichlet Series, Möbius Inversion, and the Explicit Formula"}
**Formalization boundary and literature sources.** Earlier theorems in this book that carry frozen Lean citations cover their respective verified scope—including the Dirichlet series and Euler product identities for $\zeta(s)$ on $\operatorname{Re}(s) > 1$, the entireness and reflection properties of $\xi(s)$, and partial zero results—whereas the Möbius reciprocal series and inversion, the Mertens equivalence, and the full pointwise explicit formula cited additionally here are used as classical literature results without formalization in this book and without any claim of verification by the finite computations on this page. The standard definitions and theorems belong to distinct references: the Dirichlet series, Euler product on $\operatorname{Re}(s) > 1$, and analytic continuation of $\zeta(s)$ appear in [DLMF §25.2](https://dlmf.nist.gov/25.2); the Möbius reciprocal Dirichlet series $1/\zeta(s) = \sum_{n=1}^{\infty}\mu(n)n^{-s}$ in [DLMF 27.4.E5](https://dlmf.nist.gov/27.4.E5), with Dirichlet convolution and Möbius inversion in [DLMF §27.5](https://dlmf.nist.gov/27.5); properties of nontrivial zeros in the critical strip in [DLMF §25.10](https://dlmf.nist.gov/25.10); and the definition of Chebyshev's $\psi(x)$ together with its leading Prime Number Theorem asymptotic in [DLMF §25.16](https://dlmf.nist.gov/25.16) (such as [DLMF 25.16.E2](https://dlmf.nist.gov/25.16.E2)), noting that §25.16 gives only the definition and asymptotic formula for $\psi(x)$ rather than proofs of the Möbius reciprocal series, the Mertens equivalence, or the full pointwise explicit formula. As classical analytic number theory results, the Dirichlet-series and zero-distribution foundations as well as the equivalence between the Riemann Hypothesis and the Mertens bound $M(x) = O_\varepsilon(x^{1/2+\varepsilon})$ ($\forall \varepsilon > 0$) are treated in E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, second edition (revised by D. R. Heath-Brown), Chapters 3, 4, and 14; the full pointwise von Mangoldt explicit formula on $x > 1$ (under the conventions of all nontrivial zeros counted with multiplicity, symmetric height limit, and midpoint values) is likewise proved in H. Davenport, *Multiplicative Number Theory*, third edition, Chapter 17.
:::

::: {.remark #rem-ch22-integrated-explicit-certificate title="Zero-Smoothing-Error Three-Point Stencil and Dual Computable Error Certificates from the Frozen Integrated Explicit Formula (Manual Derivation and High-Precision Numerics, Not Formalized in This Book)"}
**Manual derivation and high-precision interval-arithmetic verification (`NUM`, not formalized in this book), starting from four frozen Lean declarations in this book.** The `powers` view on this page plots the exact prime-power staircase $\psi_0(x)$ alongside unsmoothed pointwise truncations with selectable $K = 0, \dots, 10$ (its full-cutoff comparison curve being $\psi^{(10)}(x) = x - 2\sum_{j=1}^{10}\operatorname{Re}(x^{\rho_j}/\rho_j) - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})$). The obstacle to attaching a rigorous error certificate to such unsmoothed pointwise truncations is that the pointwise zero series $\sum_\rho x^\rho/\rho$ converges only **conditionally** under symmetric height cutoffs, so its omitted tail cannot be bounded absolutely from total zero weight alone. Switching to the integrated explicit formula already frozen in this book's pinned repository removes both obstructions at once and eliminates the smoothing-window error identically (continuing the convention above that $\log$ denotes the natural logarithm throughout):

1. **Frozen integrated identity and elementary closed form for the trivial-zero series**: By [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U) in [@def-divisor-ratio-mertens-error] and the frozen theorem [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) (whose domain is $y > 0$, i.e. $x = e^y > 1$), every $x > 1$ satisfies the exact identity

   $$
   U(x) \;=\; \sum_{\rho}\frac{x^\rho}{\rho(1-\rho)} \;+\; \log(2\pi) \;-\; T(x),
   \qquad
   T(x) \;:=\; \sum_{m=1}^{\infty}\frac{x^{-2m}}{2m(2m+1)},
   $$

   where the sum ranges over all nontrivial zeros in the critical strip $0 < \operatorname{Re}(\rho) < 1$ counted with multiplicity (both signs of $\operatorname{Im}\rho$). By partial fractions $\frac{1}{2m(2m+1)} = \frac{1}{2m} - \frac{1}{2m+1}$ together with the logarithm and inverse hyperbolic tangent series, the trivial-zero correction admits an **exact elementary closed form with no truncation** on $x > 1$:

   $$
   T(x) \;=\; 1 \;-\; \frac{1}{2}\log\bigl(1 - x^{-2}\bigr) \;-\; \frac{x}{2}\log\frac{x + 1}{x - 1}
   \qquad \bigl(x > 1,\;\text{e.g. } T(2) \approx 0.045229\bigr).
   $$

2. **Zero-smoothing-error three-point centered stencil (exact extraction of $\Lambda(n)$)**: Write $(v)_+ := \max(v, 0)$. From the arithmetic definition of [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U), every $x > 0$ satisfies

   $$
   U(x) + x\log x \;=\; (1 + \gamma)\,x \;+\; \sum_{m=1}^{\infty}\frac{\Lambda(m)}{m}\,(x - m)_+.
   $$

   For any integer $n \ge 2$ and any step size $h$ with $0 < h \le 1$ and $n - h > 1$ (so all three stencil nodes $n - h,\ n,\ n + h$ lie inside the domain $(1, \infty)$ of the integrated formula), define the centered second difference $\Delta_h^2 f(n) := f(n+h) - 2f(n) + f(n-h)$. Both the linear term $(1+\gamma)x$ and the constant $\log(2\pi)$ vanish identically under $\Delta_h^2$, while every positive integer $m$ satisfies $\Delta_h^2(x - m)_+\big|_{x=n} = (h - \lvert n - m\rvert)_+$; because $0 < h \le 1$, this triangular kernel vanishes **identically** at every integer $m \neq n$ and equals $h$ at $m = n$. Together with the absolute convergence established in item 3 below, this yields an exact extraction identity with **identically zero smoothing-window error**:

   $$
   \Lambda(n) \;=\; \frac{n}{h}\,\Delta_h^2\bigl(U(x) + x\log x\bigr)\Big|_{x=n} \;=\; \frac{n}{h}\,\Delta_h^2(x\log x)\Big|_{x=n} \;+\; \frac{n}{h}\sum_{\rho}\frac{(n+h)^\rho - 2n^\rho + (n-h)^\rho}{\rho(1-\rho)} \;-\; \frac{n}{h}\,\Delta_h^2 T(n).
   $$

   Using 300-bit Arb interval arithmetic across $n = 2, \dots, 10$ under the step schedule used in the table below ($h = \frac{1}{2}$ at $n = 2$ and $h = 1$ at $n = 3, \dots, 10$, evaluating the infinite zero sum via the frozen integrated identity), every stencil residual is enclosed in a zero-containing interval of radius below $1.1 \times 10^{-86}$.
3. **Dual computable tail certificates from the frozen total spectral mass $2\lambda_1$ (RH track and completely unconditional track)**: The frozen theorem [`actual_complex_pairWeight_hasSum`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum) establishes the exact total reciprocal-quadratic spectral mass over all nontrivial zeros (counted with multiplicity):

   $$
   \sum_{\rho}\frac{1}{\rho(1-\rho)} \;=\; 2\lambda_1 \;=\; 2 + \gamma - 2\log(2\sqrt{\pi}) \;=\; 2 + \gamma - \log(4\pi) \;\approx\; 0.0461914179.
   $$

   Let $\rho_j = \frac{1}{2} + i\gamma_j$ ($1 \le j \le K$, $0 < \gamma_1 < \dots < \gamma_K =: T_K$) be the first $K$ positive-ordinate critical-line zeros, certified by finite interval arithmetic to be simple and to exhaust all nontrivial zeros with $0 < \operatorname{Im}(\rho) \le T_K$ (in the literature, D. Platt & T. Trudgian, *The Riemann hypothesis is true up to $3\cdot 10^{12}$*, *Bull. London Math. Soc.* **53**(3), 792–797, 2021, Theorem 1 and §2, [10.1112/blms.12460](https://doi.org/10.1112/blms.12460), rigorously verify this up to $3 \times 10^{12}$, where matching the count of certified critical-line sign changes against the full critical-strip zero count via Turing's method in §2 establishes both simplicity and exhaustiveness; the decisive cutoffs and their predecessors below for $K \le 3000$ were also independently checked via FLINT/Arb zero enclosure and critical-strip zero counting). Combining the frozen theorem [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten) ($\lvert\operatorname{Im}\rho\rvert > 10$, ruling out real zeros) with conjugation symmetry ([@prop-zeta-conjugation-covariance], [@prop-xi-zeros-strip-zeros]), taking real parts of the mass identity and subtracting the exact contribution of the first $K$ conjugate pairs gives the **exact real tail mass determined solely by the first $K$ ordinates**:

   $$
   R_K \;:=\; \sum_{\lvert\operatorname{Im}\rho\rvert > T_K}\operatorname{Re}\!\left(\frac{1}{\rho(1-\rho)}\right) \;=\; 2\lambda_1 \;-\; 2\sum_{j=1}^{K}\frac{1}{\frac{1}{4} + \gamma_j^2} \;>\; 0.
   $$

   (Arb interval centers give, for instance, $R_{10} \approx 0.019121$, $R_{50} \approx 0.009108$, $R_{100} \approx 0.006222$, $R_{500} \approx 0.002298$, $R_{1000} \approx 0.001439$, $R_{2000} \approx 0.000885$, and $R_{3000} \approx 0.000660$, each with interval radius below $5 \times 10^{-66}$.) Define the $K$-pair truncated reconstructions

   $$
   U_K(x) \;:=\; \sum_{j=1}^{K}\frac{2\sqrt{x}\cos(\gamma_j\log x)}{\frac{1}{4} + \gamma_j^2} \;+\; \log(2\pi) \;-\; T(x),
   \qquad
   \Lambda_K(n; h) \;:=\; \frac{n}{h}\,\Delta_h^2\bigl(U_K(x) + x\log x\bigr)\Big|_{x=n}.
   $$

   For any omitted nontrivial zero $\rho = \beta + i\gamma$ ($0 < \beta < 1$, $\lvert\gamma\rvert > T_K > 0$), put $z = \rho(1-\rho) = \bigl(\beta(1-\beta) + \gamma^2\bigr) + i\,\gamma(1 - 2\beta)$. Since $\beta(1-\beta) > 0$ and $\lvert 1 - 2\beta\rvert < 1$, one has $\operatorname{Re}(z) > \gamma^2 > 0$ and $\lvert\operatorname{Im}(z)\rvert < \lvert\gamma\rvert$, whence $\lvert\operatorname{Im}(z)\rvert / \operatorname{Re}(z) < 1/\lvert\gamma\rvert < T_K^{-1}$; substituting into the elementary identity $\frac{1}{\lvert z\rvert} = \sqrt{1 + (\operatorname{Im}(z)/\operatorname{Re}(z))^2}\,\operatorname{Re}(1/z)$ (valid for $\operatorname{Re}(z) > 0$) yields **termwise absolute control without assuming any localization of omitted zeros**:

   $$
   \frac{1}{\lvert\rho(1-\rho)\rvert} \;<\; C_K\,\operatorname{Re}\!\left(\frac{1}{\rho(1-\rho)}\right),
   \qquad
   C_K \;:=\; \sqrt{1 + T_K^{-2}}
   $$

   (the same inequality with $\lvert\gamma\rvert > 10$ also establishes the absolute convergence of $\sum_\rho x^\rho/(\rho(1-\rho))$ for every $x > 1$). For every $x > 1$ and every admissible $(n, h)$, two rigorous computable remainder certificates follow immediately:
   - **RH track (invoking the frozen classical RH theorem `riemannHypothesis` in [@conj-riemann-hypothesis], so every omitted zero satisfies $\operatorname{Re}(\rho) = \frac{1}{2}$, $\lvert x^\rho\rvert = \sqrt{x}$, and $\frac{1}{\lvert\rho(1-\rho)\rvert} = \operatorname{Re}\!\left(\frac{1}{\rho(1-\rho)}\right) = \frac{1}{\frac{1}{4}+\gamma^2}$)**:

     $$
     \lvert U(x) - U_K(x)\rvert \;\le\; \sqrt{x}\,R_K,
     \qquad
     \lvert\Lambda(n) - \Lambda_K(n; h)\rvert \;\le\; B_{\mathrm{RH}}(n, h; K) \;:=\; \frac{n}{h}\bigl(\sqrt{n+h} + 2\sqrt{n} + \sqrt{n-h}\bigr)\,R_K.
     $$

   - **Completely unconditional track (entirely independent of [@conj-riemann-hypothesis], using only the finite verification up to $T_K$ and $\lvert x^\rho\rvert = x^\beta < x$)**:

     $$
     \lvert U(x) - U_K(x)\rvert \;\le\; x\,C_K\,R_K,
     \qquad
     \lvert\Lambda(n) - \Lambda_K(n; h)\rvert \;\le\; B_{\mathrm{uncond}}(n, h; K) \;:=\; \frac{4n^2}{h}\,C_K\,R_K
     $$

     (since $(n+h) + 2n + (n-h) = 4n$ cancels $h$ cleanly in the numerator).
4. **High-precision certification on $[2, 10]$ and contrast with the unsmoothed exhibit (`NUM`)**:
   - **Continuous comparison at $K = 10$ pairs ($T_{10} = \gamma_{10} \approx 49.773832$)**: On $[2, 10]$, the continuous maximum integrated error is $\max_{x \in [2, 10]}\lvert U(x) - U_{10}(x)\rvert \approx 0.012682$ (attained at $x = 7$, where the pointwise RH and unconditional bounds are $\approx 0.050589$ and $\approx 0.133874$), staying well inside the uniform certificates $\sqrt{10}\,R_{10} \approx 0.060466$ (RH track) and $10\,C_{10}\,R_{10} \approx 0.191249$ (unconditional track) (replacing the exact ordinates by the exhibit's stored IEEE-754 double-precision array `GAMMAS` shifts $U_{10}(x)$ uniformly by less than $2.671 \times 10^{-16}$). By sharp contrast, the full-cutoff unsmoothed curve $\psi^{(10)}(x)$ from the `powers` view (whose printed six-decimal errors below agree identically whether evaluated with exact ordinates or with the exhibit's stored double-precision `GAMMAS`) exhibits an integer-node maximum error of $\approx 0.110045$ (at $x = 9$), a half-integer-node maximum error of $\approx 0.189644$ (at $x = 6.5$), and a continuous supremum $\sup_{x \in [2, 10]}\lvert\psi_0(x) - \psi^{(10)}(x)\rvert \approx 1.023368$ (approached as $x \to 7^-$, equaling $\psi^{(10)}(7) - \log 60$), nearly three times the single-step prime-power half-gap $\frac{1}{2}\log 2 \approx 0.346574$.
   - **Uniform half-gap cutoffs and per-node interval cutoffs for single-step prime-power resolution**: Because every integer $n \ge 2$ obeys the strict spectral gap $\Lambda(n) \in \{0\} \cup [\log 2, \infty)$ ($\log 2 \approx 0.693147$), whenever a computable error bound satisfies the uniform half-gap criterion $B(n, h; K) < \frac{1}{2}\log 2 \approx 0.346574$, the certified interval $[\Lambda_K - B,\ \Lambda_K + B]$ automatically separates $0$ from $[\log 2, \infty)$ ($\Lambda_K > \frac{1}{2}\log 2$ rigorously certifies that $n$ is a prime power, while $\Lambda_K < \frac{1}{2}\log 2$ rigorously certifies that $n$ is not a prime power). Fixing the admissible step schedule on $[2, 10]$ ($h = \frac{1}{2}$ at $n = 2$ and $h = 1$ at $n = 3, \dots, 10$), the tightest node for both bounds is always $n = 10$ and both bounds decrease strictly with $K$:
     - **Smallest RH-track cutoff for the uniform half-gap criterion $B < \frac{1}{2}\log 2$ is $K = 382$**: at $K = 381$, $B_{\mathrm{RH}}(10, 1; 381) \approx 0.346915 > \frac{1}{2}\log 2$ falls just short; at $K = 382$, $B_{\mathrm{RH}}(10, 1; 382) \approx 0.346327 < \frac{1}{2}\log 2$, bringing all nine rows below the half-gap simultaneously and strictly certifying that $\{2, 3, 4, 5, 7, 8, 9\}$ are prime powers and $\{6, 10\}$ are not (at the benchmark $K = 500$ this bound drops further to $\approx 0.290441$, with actual error $\approx 0.013743$).
     - **Smallest completely unconditional cutoff for the uniform half-gap criterion $B < \frac{1}{2}\log 2$ is $K = 2060$**: at $K = 2059$, $B_{\mathrm{uncond}}(10, 1; 2059) \approx 0.346593 > \frac{1}{2}\log 2$; at $K = 2060$, $B_{\mathrm{uncond}}(10, 1; 2060) \approx 0.346472 < \frac{1}{2}\log 2$ (with actual error $\approx 0.004330$), **strictly certifying the prime-power versus non-prime-power classification of all nine integers in $[2, 10]$ under the uniform half-gap criterion without invoking [@conj-riemann-hypothesis]**.
     - **Sharper per-node interval cutoffs and contrast with $K = 10$**: If one instead applies the same bounds to each node's certified interval $[\Lambda_K - B,\ \Lambda_K + B]$ individually (requiring $\Lambda_K - B > 0$ for prime powers and $\Lambda_K + B < \log 2$ for non-prime-powers), all nine integers are already strictly classified at **$K = 137$ (RH track)** and **$K = 778$ (unconditional track)**. Returning to $K = 10$, every row fails the uniform half-gap criterion $B < \frac{1}{2}\log 2$; checking solely whether an individual certified interval excludes $0$, the RH track already certifies $n \in \{2, 3, 4, 5, 7\}$ as prime powers and the unconditional track certifies $n \in \{2, 3\}$, whereas the composite prime powers $8, 9$ and the non-prime-power composites $6, 10$ cannot yet be separated from the opposite class under either track. The table below summarizes the Arb-verified values at the key cutoffs (all entries rounded to six decimal places):

| $n$ | $h$ | $\Lambda(n)$ | $\Lambda_{10}$ | $B_{\mathrm{RH}}^{(10)}$ | $B_{\mathrm{uncond}}^{(10)}$ | $\Lambda_{382}$ | $B_{\mathrm{RH}}^{(382)}$ | $\Lambda_{2060}$ | $B_{\mathrm{uncond}}^{(2060)}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $2$ | $1/2$ | $0.693147$ | $0.668602$ | $0.430935$ | $0.611996$ | $0.690421$ | $0.061745$ | $0.692466$ | $0.027718$ |
| $3$ | $1$ | $1.098612$ | $1.087448$ | $0.394561$ | $0.688496$ | $1.097461$ | $0.056533$ | $1.098314$ | $0.031183$ |
| $4$ | $1$ | $0.693147$ | $0.721527$ | $0.609434$ | $1.223992$ | $0.695755$ | $0.087320$ | $0.693799$ | $0.055436$ |
| $5$ | $1$ | $1.609438$ | $1.512954$ | $0.852953$ | $1.912488$ | $1.603260$ | $0.122212$ | $1.607880$ | $0.086618$ |
| $6$ | $1$ | $0$ | $0.169280$ | $1.122113$ | $2.753982$ | $0.010388$ | $0.160777$ | $0.002629$ | $0.124730$ |
| $7$ | $1$ | $1.945910$ | $1.787942$ | $1.414686$ | $3.748476$ | $1.935019$ | $0.202697$ | $1.943158$ | $0.169771$ |
| $8$ | $1$ | $0.693147$ | $0.778065$ | $1.728939$ | $4.895969$ | $0.699462$ | $0.247723$ | $0.694755$ | $0.221742$ |
| $9$ | $1$ | $1.098612$ | $1.035803$ | $2.063470$ | $6.196460$ | $1.092223$ | $0.295655$ | $1.096966$ | $0.280643$ |
| $10$ | $1$ | $0$ | $0.148596$ | $2.417122$ | $7.649951$ | $0.016891$ | $0.346327$ | $0.004330$ | $0.346472$ |

:::

::: {.remark #rem-ch22-higher-order-bspline-certificate title="Arbitrary Even-Order $2q$ Zero-Smoothing-Error Cardinal B-Spline Certificate Family and Large-Interval $\Theta(N\log^2 N)$ Compression Law (Manual Derivation and High-Precision Numerics, Not Formalized in This Book)"}
**Manual derivation and 350-bit FLINT/Arb interval-arithmetic verification (`NUM`, not formalized in this book), starting from the same four frozen Lean declarations used in [@rem-ch22-integrated-explicit-certificate].** The three-point stencil of [@rem-ch22-integrated-explicit-certificate] corresponds to the $q = 1$ centered cardinal B-spline and exploits only $\lvert\rho(1-\rho)\rvert^{-1} = O(\gamma^{-2})$ decay, so the zero-pair count needed for uniform half-gap certification on $[2, N]$ grows like $N^{3/2}\log^2 N$ (RH track) and $N^2\log^2 N$ (unconditional track). Integrating the frozen integrated explicit formula $2q - 2$ additional times and applying a $2q$-th centered finite difference accelerates the tail decay to $O(\gamma^{-2q})$ while **preserving identically zero smoothing-window error and introducing no infinite trivial-zero series**, compressing the required zero-pair count on both tracks to the quasilinear rate $\Theta(N\log^2 N)$ at large scales (continuing the convention that $\log$ denotes the natural logarithm throughout):

1. **Unified elementary closed-form smooth potential $A_q(x)$ and arbitrary even-order $2q$ exact extraction identity**: Let $q \ge 1$ be an integer, write $m := 2q - 1$, and set $H_m := \sum_{\ell=1}^{m} 1/\ell$ (with $H_0 := 0$). Expanding the elementary trivial-zero closed form of [@rem-ch22-integrated-explicit-certificate] on $x > 1$ via $\log(1 - x^{-2}) = \log(x - 1) + \log(x + 1) - 2\log x$ gives

   $$
   x\log x - T(x) \;=\; (x - 1)\log x \;+\; \frac{x + 1}{2}\log(x + 1) \;-\; \frac{x - 1}{2}\log(x - 1) \;-\; 1.
   $$

   For every $q \ge 1$ and $x > 1$, define the elementary smooth potential free of any infinite series:

   $$
   A_q(x) \;:=\; \frac{1}{m!}\!\left[\bigl(x^m - m x^{m-1}\bigr)\log x \;+\; \frac{(x+1)^m}{2}\log(x+1) \;-\; \frac{(x-1)^m}{2}\log(x-1)\right].
   $$

   Applying $\frac{d^{m-1}}{dx^{m-1}}\!\left(\frac{u^m\log u}{m!}\right) = u(\log u + H_m - 1)$ and $\frac{d^{m-1}}{dx^{m-1}}\!\left(\frac{u^{m-1}\log u}{(m-1)!}\right) = \log u + H_{m-1}$ to $u \in \{x,\ x + 1,\ x - 1\}$, direct differentiation yields $A_q^{(m-1)}(x) = x\log x - T(x) + (H_m - 1)x + \frac{1}{m}$; hence $A_q(x)$ differs from any $(m - 1)$-fold antiderivative of $x\log x - T(x)$ by a polynomial of degree at most $m = 2q - 1$. Define the $2q$-th centered difference operator $\Delta_\eta^{2q} f(n) := \sum_{j=-q}^{q}(-1)^{q-j}\binom{2q}{q+j}f(n + j\eta)$ (which annihilates every polynomial of degree at most $2q - 1$) and the centered cardinal B-spline peak constant

   $$
   c_q \;:=\; \frac{1}{m!}\sum_{j=1}^{q}(-1)^{q-j}\binom{2q}{q+j}\,j^m \;=\; \frac{2}{\pi}\int_0^\infty \left(\frac{\sin t}{t}\right)^{2q}\,dt,
   $$

   where the right-hand integral gives the value at the origin of the $2q$-fold convolution density of the uniform law on $[-1/2, 1/2]$ by Fourier inversion, and expressing that spline density as a centered difference of truncated powers establishes its equality to the left-hand finite sum (the first six exact rational peaks are $c_1 = 1$, $c_2 = \frac{2}{3}$, $c_3 = \frac{11}{20}$, $c_4 = \frac{151}{315}$, $c_5 = \frac{15619}{36288}$, and $c_6 = \frac{655177}{1663200}$). For any integer $n \ge 2$ and any step size $\eta$ satisfying $0 < q\eta \le 1$ and $n - q\eta > 1$ (so all $2q + 1$ stencil nodes $x_j := n + j\eta$ lie strictly inside $(1, \infty)$), integrating the frozen arithmetic representation $U(x) + x\log x = (1 + \gamma)x + \sum_{k=1}^{\infty}\frac{\Lambda(k)}{k}(x - k)_+$ (from [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U)) $m - 1$ times yields $\sum_{k=1}^{\infty}\frac{\Lambda(k)}{k}\frac{(x-k)_+^m}{m!}$ modulo a polynomial of degree at most $m$. Because $q\eta \le 1$, for every integer $k \neq n$ the truncated power $(x - k)_+^m$ either vanishes at all $2q + 1$ stencil nodes ($k \ge n + 1$) or agrees across all stencil nodes with the single degree-$m$ polynomial $(x - k)^m$ ($k \le n - 1$), and is therefore annihilated identically by $\Delta_\eta^{2q}$; only $k = n$ survives via its $j > 0$ offsets, giving $\Delta_\eta^{2q}\!\left[\frac{(x-k)_+^m}{m!}\right]_{x=n} = c_q\,\eta^m\,\delta_{k,n}$. On the spectral side, the zero series in the frozen theorem [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) converges absolutely and locally uniformly on $(1, \infty)$ by [`actual_complex_pairWeight_hasSum`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum) and [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten) (with $\operatorname{Re}(\rho + \ell) > \ell \ge 1 > 0$), allowing termwise $(m - 1)$-fold integration; the integration polynomials, the constant $\log(2\pi)$, and the affine discrepancy in $A_q^{(m-1)}$ are all annihilated identically by $\Delta_\eta^{2q}$. Thus every $q \ge 1$ and every admissible $(n, \eta)$ satisfy the **arbitrary even-order zero-smoothing-error exact extraction identity**:

   $$
   \Lambda(n) \;=\; \frac{n}{c_q\,\eta^{2q-1}}\,\Delta_\eta^{2q}\!\left[\,A_q(x) \;+\; \sum_{\rho}\frac{x^{\rho + 2q - 2}}{\rho(1-\rho)\prod_{\ell=1}^{2q-2}(\rho + \ell)}\,\right]_{x=n}
   $$

   (with the empty product equal to $1$ at $q = 1$, recovering the three-point identity of [@rem-ch22-integrated-explicit-certificate]). Symbolic verification and 350-bit Arb interval arithmetic across all $108$ combinations of $q = 1, \dots, 4$, $n = 2, \dots, 10$, and the three $n = 2$ step schedules below (evaluating the full zero sum via the exact arithmetic primitive) enclosed zero residual in every case with absolute upper bound below $5.48 \times 10^{-93}$.

2. **General symmetric height-cutoff reconstruction and dual computable tail certificates**: For any cutoff height $T > 0$, retaining every nontrivial critical-strip zero with $0 < \lvert\operatorname{Im}\rho\rvert \le T$ counted with multiplicity (without assuming simplicity or critical-line localization in the unconditional framework), define the order-$2q$ height-cutoff reconstruction and exact real tail mass

   $$
   \Lambda^{(q)}(n,\eta;T) \;:=\; \frac{n}{c_q\,\eta^{2q-1}}\,\Delta_\eta^{2q}\!\left[\,A_q(x) \;+\; \sum_{0 < \lvert\operatorname{Im}\rho\rvert \le T}\frac{x^{\rho + 2q - 2}}{\rho(1-\rho)\prod_{\ell=1}^{2q-2}(\rho + \ell)}\,\right]_{x=n},
   \qquad
   R(T) \;:=\; \sum_{\lvert\operatorname{Im}\rho\rvert > T}\operatorname{Re}\!\left(\frac{1}{\rho(1-\rho)}\right) \;=\; 2\lambda_1 \;-\; \sum_{0 < \lvert\operatorname{Im}\rho\rvert \le T}\operatorname{Re}\!\left(\frac{1}{\rho(1-\rho)}\right).
   $$

   In particular, whenever $T = T_K := \gamma_K$ lies in a finitely certified range where the first $K$ positive-ordinate zeros $\rho_j = \frac{1}{2} + i\gamma_j$ ($0 < \gamma_1 < \dots < \gamma_K$) are simple, lie on the critical line, and exhaust all nontrivial zeros with $0 < \operatorname{Im}\rho \le T_K$ (so each conjugate pair satisfies $\rho_j(1 - \rho_j) = \frac{1}{4} + \gamma_j^2 > 0$), $R(T_K)$ equals $R_K = 2\lambda_1 - 2\sum_{j=1}^{K}(\frac{1}{4} + \gamma_j^2)^{-1}$ from [@rem-ch22-integrated-explicit-certificate] and the reconstruction reduces to the explicit real-part sum

   $$
   \Lambda_K^{(q)}(n;\eta) \;:=\; \Lambda^{(q)}(n,\eta;T_K) \;=\; \frac{n}{c_q\,\eta^{2q-1}}\,\Delta_\eta^{2q}\!\left[\,A_q(x) \;+\; \sum_{j=1}^{K} 2\,\operatorname{Re}\!\left(\frac{x^{2q - 3/2 + i\gamma_j}}{\bigl(\frac{1}{4} + \gamma_j^2\bigr)\prod_{\ell=1}^{2q-2}\bigl(\ell + \frac{1}{2} + i\gamma_j\bigr)}\right)\,\right]_{x=n}.
   $$

   Put $C(T) := \sqrt{1 + T^{-2}}$ (which equals $C_K$ at $T = T_K$) and $S_p(n,\eta;q) := \sum_{j=-q}^{q}\binom{2q}{q+j}(n + j\eta)^p$ for the binomial-weighted node power sum (for the integer exponent $m = 2q - 1$, $S_m = \left.\frac{d^m}{dz^m}\bigl[e^{nz}(2\cosh(\eta z/2))^{2q}\bigr]\right|_{z=0}$ is a polynomial in $(n, \eta^2)$ with integer coefficients, hence an exact rational for every rational step $\eta \in \mathbb{Q}$ used below, and obeys $4^q n^m \le S_m < 4^q (n + 1)^m$). Applying the triangle inequality to every omitted zero $\rho = \beta + i\gamma$ ($0 < \beta < 1$, $\lvert\gamma\rvert > T$) yields two rigorous computable tail certificates valid for every height $T > 0$:
   - **RH track (invoking the frozen classical RH theorem `riemannHypothesis` in [@conj-riemann-hypothesis], so $\beta = \frac{1}{2}$, $\lvert x_j^{\rho+m-1}\rvert = x_j^{m-1/2}$, and $\lvert\rho + \ell\rvert = \sqrt{(\ell + \frac{1}{2})^2 + \gamma^2} > \sqrt{T^2 + (\ell + \frac{1}{2})^2}$)**:

     $$
     \lvert\Lambda(n) - \Lambda^{(q)}(n,\eta;T)\rvert \;\le\; B_{\mathrm{RH}}^{(q)}(n,\eta;T) \;:=\; \frac{n\,R(T)}{c_q\,\eta^{2q-1}}\,S_{2q-3/2}(n,\eta;q)\,\prod_{\ell=1}^{2q-2}\!\bigl(T^2 + (\ell + \tfrac{1}{2})^2\bigr)^{-1/2}.
     $$

   - **Completely unconditional track (entirely independent of [@conj-riemann-hypothesis], using only $\lvert x_j^{\rho+m-1}\rvert < x_j^{m}$, $\lvert\rho(1-\rho)\rvert^{-1} < C(T)\operatorname{Re}((\rho(1-\rho))^{-1})$, and $\lvert\rho + \ell\rvert > \sqrt{T^2 + \ell^2}$)**:

     $$
     \lvert\Lambda(n) - \Lambda^{(q)}(n,\eta;T)\rvert \;\le\; B_{\mathrm{uncond}}^{(q)}(n,\eta;T) \;:=\; \frac{n\,C(T)\,R(T)}{c_q\,\eta^{2q-1}}\,S_{2q-1}(n,\eta;q)\,\prod_{\ell=1}^{2q-2}\!\bigl(T^2 + \ell^2\bigr)^{-1/2}.
     $$

   Because every node satisfies $x_j > 1$, these bounds obey the strict ordering $B_{\mathrm{RH}}^{(q)} < B_{\mathrm{uncond}}^{(q)}$ (and for $q \ge 2$ the first inequality is strict as well). Across all $2{,}831{,}232$ 350-bit Arb comparisons covering $q = 1, \dots, 6$, $n = 2, \dots, 100$, $K = 1, \dots, 4672$, and all three $n = 2$ step schedules below (writing $B_{\mathrm{RH}}^{(q)}(n,\eta;K) := B_{\mathrm{RH}}^{(q)}(n,\eta;T_K)$ and similarly for the unconditional track), the strict chain $\lvert\Lambda(n) - \Lambda_K^{(q)}(n;\eta)\rvert < B_{\mathrm{RH}}^{(q)} < B_{\mathrm{uncond}}^{(q)}$ held without exception.

3. **350-bit Arb cutoff compression tables on $[2, 10]$ and $[2, 100]$, and contrast at the exhibit cutoff $K = 10$ (`NUM`)**: For every $n \ge 3$ choose the maximal admissible step $\eta = 1/q$ (support half-width $q\eta = 1$); at the boundary node $n = 2$ set $\eta_2 = h_2/q$ and compare the three support half-widths $h_2 \in \{\frac{1}{2}, \frac{4}{5}, \frac{9}{10}\}$ (all keeping $2 - h_2 > 1$). Every cutoff integer in both tables below is **identical** across all three schedules because the upper endpoint ($n = 10$ or $n = 100$) is always the unique tightest node for both uniform bounds (locally at $n = 2$, enlarging $h_2$ sharpens that node's individual bound substantially—for instance, at $q = 5,\ K = 10$, $B_{\mathrm{RH}}^{(5)}$ at $n = 2$ drops from $1.007828$ at $h_2 = \frac{1}{2}$ to $0.019161$ at $h_2 = \frac{4}{5}$). Every decisive cutoff $K$ and its predecessor $K - 1$ (including $K = 10$ and $K = 3000$, up to the largest cutoff $K = 4672,\ T_{4672} \approx 5142.447908$) lies far inside the $3 \times 10^{12}$ verification bound of D. Platt & T. Trudgian (2021, Theorem 1 and §2, [10.1112/blms.12460](https://doi.org/10.1112/blms.12460)), and was additionally certified for this section via FLINT/Arb's `acb_dirichlet_zeta_zeros` and `acb_dirichlet_zeta_nzeros` routines (routine specifications in [FLINT `acb_dirichlet` documentation](https://flintlib.org/doc/acb_dirichlet.html); re-run program: [zero isolation and count checks](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch22-s04-notes/zero-isolation-checks.py)), comprising $57$ indexed ordinate enclosures with Hardy $Z$ sign-change checks and $80$ independent exact full-strip zero counts at separating heights. In every row attaining a finite cutoff, parenthetical entries give the worst-node bound at $K - 1 \to K$ (rounded to six decimal places) straddling the half-gap $\frac{1}{2}\log 2 \approx 0.346574$ (the sole exception being the $[2, 100]$, $q = 1$ row, where the parentheses report the value at $K = 3000$, still above the half-gap); every per-node classification cutoff was obtained by scanning all smaller positive $K$ to account for finite-sum oscillation:

   | Order $q$ | $c_q$ | $[2,10]$ half-gap RH | $[2,10]$ half-gap unconditional | $[2,10]$ per-node RH | $[2,10]$ per-node unconditional |
   | :---: | :---: | :---: | :---: | :---: | :---: |
   | $1$ | $1$ | **$382$** ($0.346915 \to 0.346327$) | **$2060$** ($0.346593 \to 0.346472$) | **$137$** | **$778$** |
   | $2$ | $2/3$ | **$44$** ($0.357818 \to 0.345499$) | **$80$** ($0.350669 \to 0.337080$) | **$31$** | **$56$** |
   | $3$ | $11/20$ | **$42$** ($0.383079 \to 0.341197$) | **$60$** ($0.355012 \to 0.336184$) | **$34$** | **$49$** |
   | $4$ | $151/315$ | **$49$** ($0.352584 \to 0.328722$) | **$62$** ($0.356983 \to 0.333463$) | **$42$** | **$54$** |
   | $5$ | $15619/36288$ | **$57$** ($0.366927 \to 0.337006$) | **$69$** ($0.361672 \to 0.334966$) | **$51$** | **$62$** |

   On $[2, 10]$, moving to $q = 3$ compresses the uniform half-gap cutoff from $382 \to 42$ (RH track, over a $9\times$ reduction) and from $2060 \to 60$ (unconditional track, over a $34\times$ reduction), while per-node classification drops to $K = 31$ (RH track, $q = 2$) and $K = 49$ (unconditional track, $q = 3$). At the exhibit's own cutoff $K = 10$ (identically across all three $h_2$ values), for $q = 1, 2, 3$ the individually certified prime-power sets are $\{2, 3, 4, 5, 7\}$, $\{2, 3, 4, 5, 7\}$, and $\{2, 3, 4, 5\}$ on the RH track, versus $\{2, 3\}$ ($q = 1$) expanding to $\{2, 3, 4, 5\}$ ($q = 2, 3$) on the unconditional track—so stepping up to $q = 2$ certifies $4 = 2^2$ and $5$ unconditionally already at $K = 10$, whereas the non-prime-powers $6$ and $10$ remain uncertified at $K = 10$ across all six combinations.

   Expanding the upper endpoint tenfold to $[2, 100]$ ($99$ integer nodes) amplifies the higher-order gain dramatically:

   | Order $q$ | $c_q$ | $[2,100]$ half-gap RH | $[2,100]$ half-gap unconditional |
   | :---: | :---: | :---: | :---: |
   | $1$ | $1$ | $> 3000$ ($B(3000) \approx 2.641721$) | $> 3000$ ($B(3000) \approx 26.417376$) |
   | $2$ | $2/3$ | **$1797$** ($0.346699 \to 0.346179$) | **$4672$** ($0.346645 \to 0.346408$) |
   | $3$ | $11/20$ | **$1307$** ($0.347110 \to 0.345655$) | **$2313$** ($0.346895 \to 0.346396$) |
   | $4$ | $151/315$ | **$1305$** ($0.346977 \to 0.345839$) | **$1957$** ($0.346980 \to 0.346479$) |
   | $5$ | $15619/36288$ | **$1404$** ($0.346725 \to 0.345952$) | **$1920$** ($0.348061 \to 0.346395$) |
   | $6$ | $655177/1663200$ | **$1541$** ($0.347510 \to 0.344974$) | **$1989$** ($0.347149 \to 0.345885$) |

   For the $q = 1$ baseline on $[2, 100]$, Arb certifies the lower bound $K > 3000$ on both tracks (solving the leading tail approximation below and evaluating the smooth Riemann–von Mangoldt count $\frac{T}{2\pi}\log\frac{T}{2\pi e} + \frac{7}{8}$ yields $\approx 43{,}030.08$ and $\approx 724{,}059.31$, while Arb evaluates the exact zero count at those estimated heights as $43{,}030$ and $724{,}060$, with the first unconditional index above the estimated height at $724{,}061$); by contrast, $q = 4$ requires only **$K = 1305$** pairs on the RH track and $q = 5$ requires only **$K = 1920$** pairs unconditionally—**certifying all ninety-nine integers on $[2, 100]$ completely independently of [@conj-riemann-hypothesis] with fewer zero pairs than the $q = 1$ stencil required even on $[2, 10]$ ($K = 2060$)**.

4. **Sharp optimal-order asymptotic compression law $\Theta(N\log^2 N)$ within this certificate family (matching upper and lower bounds)**: Let $N \ge 3$ be the integer upper endpoint (so $\eta = 1/q$ is admissible at $N$) with $N \to \infty$, set $s = \frac{3}{2}$ on the RH track or $s = 2$ on the unconditional track, and use the general height-cutoff reconstruction $\Lambda^{(q)}(n,\eta;T)$ of item 2 with $K(T) := N(T)$ counting all nontrivial zeros with $0 < \operatorname{Im}\rho \le T$ by multiplicity (allowing general critical-strip zeros on the unconditional track, while `riemannZeta_eq_zero_re` places them on the critical line on the RH track, with neither track requiring simplicity at arbitrary height). By the classical Riemann–von Mangoldt zero-counting formula (E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, second edition, revised by D. R. Heath-Brown, Chapter 9, §9.3–9.4, giving $N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$, so every target height $X_N \to \infty$ has a zero ordinate within $O(1)$), partial summation, and the uniform critical-strip expansion $\operatorname{Re}((\rho(1-\rho))^{-1}) = \gamma^{-2} + O(\gamma^{-4})$ ($0 < \beta < 1$), the real tail mass obeys

   $$
   R(T) \;=\; \frac{\log\bigl(T/(2\pi)\bigr) + 1}{\pi T} \;+\; O\!\left(\frac{\log T}{T^2}\right).
   $$

   For the peak constant $c_q$, on $[0, \pi/2]$ one has $\log(\frac{\sin t}{t}) = -\frac{t^2}{6} + O(t^4) \le -\frac{t^2}{6}$, so rescaling $t = u/\sqrt{q}$ yields the integrable Gaussian majorant $e^{-u^2/3}$, while the outer tail satisfies $\int_{\pi/2}^{\infty}(\frac{\sin t}{t})^{2q}\,dt \le \int_{\pi/2}^{\infty} t^{-2q}\,dt = \frac{1}{2q-1}(\frac{2}{\pi})^{2q-1}$ and decays exponentially in $q$; dominated convergence therefore gives $c_q \sim \sqrt{\frac{3}{\pi q}}$ as $q \to \infty$. Moreover, restricting the integral to $0 \le t \le \sqrt{3/q}$ and applying $\frac{\sin t}{t} \ge 1 - \frac{t^2}{6}$ together with Bernoulli's inequality $(\frac{\sin t}{t})^{2q} \ge 1 - \frac{qt^2}{3}$ yields the elementary all-$q$ enclosure

   $$
   1 \;\ge\; c_q \;\ge\; \frac{2}{\pi}\int_0^{\sqrt{3/q}}\!\left(1 - \frac{q t^2}{3}\right)dt \;=\; \frac{4\sqrt{3}}{3\pi\sqrt{q}} \;>\; \frac{1}{\sqrt{\pi q}}
   $$

   (with $c_q \le c_1 = 1$ directly from $(\frac{\sin t}{t})^{2q} \le (\frac{\sin t}{t})^2$). Taking $\eta = 1/q$ ($n \ge 3$) and using the exact combinatorial identity $4^q q^{2q-1} = 4q(2q)^{2q-2}$, in the regime $q = O(\log N)$ and $T \asymp N\log N$ one has $S_p(N, 1/q; q) = 4^q N^p\bigl(1 + O(q/N)\bigr)$ and denominator product $T^{-(2q-2)}\bigl(1 + O(q^3/T^2)\bigr)$, so the leading bound at $n = N$ takes the unified form on both tracks

   $$
   B^{(q)}(N, 1/q; T) \;\sim\; \frac{4q}{c_q}\,N^s\!\left(\frac{2qN}{T}\right)^{2q-2} R(T).
   $$

   Endpoint domination across $[2, N]$: on $n \ge 3$ with fixed $\eta = 1/q$, the node factor $n S_p(n, 1/q; q)$ is strictly increasing in $n$. Comparing $n = 2$ ($\eta_2 = h_2/q$ with fixed $h_2 \in (0, 1)$) against $n = N$, for every $q \ge 2$ combining $S_p(2, h_2/q; q) < 4^q(2 + h_2)^p$ with Jensen's inequality $S_p(N, 1/q; q) \ge 4^q N^p$ ($p = 2q - 2 + s - 1 > 1$) gives

   $$
   \frac{B^{(q)}(2, h_2/q; T)}{B^{(q)}(N, 1/q; T)} \;<\; \frac{2}{N h_2}\!\left(\frac{2 + h_2}{N}\right)^{s-1}\!\left(\frac{2 + h_2}{N h_2}\right)^{2q-2},
   $$

   where all three factors are strictly below $1$ whenever $N > (2 + h_2)/h_2$ (e.g., $N \ge 6$ for $h_2 = \frac{1}{2}$, and $N \ge 4$ for $h_2 \in \{\frac{4}{5}, \frac{9}{10}\}$); at $q = 1$, the unconditional ratio is $\frac{4}{h_2 N^2} < 1$, and on the RH track (where $x^{1/2}$ is concave) direct nodewise comparison gives $S_{1/2}(2, h_2; 1) < S_{1/2}(N, 1; 1)$ with prefactor $\frac{2}{N h_2} < 1$, so the upper endpoint $N$ strictly dominates all of $[2, N]$ for every $q \ge 1$ on both tracks.
   - **Upper-bound construction**: Setting $T \sim b N\log N$ (which may equally be chosen as a zero ordinate $T_K$ within $O(1)$) with the logarithmically growing spline order $q = \bigl\lfloor\frac{b}{2e}\log N\bigr\rfloor$ yields $R(T) \sim \frac{1}{\pi b N}$ and $\log B^{(q)}(N, 1/q; T) = \bigl(s - 1 - \frac{b}{e} + o(1)\bigr)\log N$, so every $b > e(s - 1)$ drives $B^{(q)}(N, 1/q; T) \to 0 < \frac{1}{2}\log 2$ for large $N$.
   - **Matching lower bound within this certificate family**: For every integer $N \ge 3$, every $q \ge 2$, and every height $T > 0$, convexity of $x \mapsto x^p$ ($p \ge 5/2$) and Jensen's inequality give $S_p(N, 1/q; q) \ge 4^q N^p$; combined with $c_q \le 1$, $C(T) > 1$, and $\sqrt{T^2 + (\ell + \frac{1}{2})^2} < T + 2q$ for $1 \le \ell \le 2q - 2$, both tracks satisfy

     $$
     B^{(q)}(N, 1/q; T) \;\ge\; 4q\,N^s\,R(T)\!\left(\frac{2qN}{T + 2q}\right)^{2q-2}.
     $$

     Whenever the parenthesized ratio is below $1$, one has $T > 2q(N - 1)$, which is algebraically equivalent to $\frac{2qN}{T + 2q} > \frac{2q(N - 1)}{T} =: u \in (0, 1)$, so $u\log u \ge -1/e$ implies that the power strictly exceeds $u^{2q} = \exp\!\bigl(\frac{T}{N-1}u\log u\bigr) \ge \exp\!\bigl(-\frac{T}{e(N-1)}\bigr)$; the same exponential lower bound holds trivially whenever the ratio is at least $1$. Consequently, every $q \ge 2$ and $T > 0$ satisfy $B^{(q)}(N, 1/q; T) > 8\,N^s\,R(T)\exp\!\bigl(-\frac{T}{e(N-1)}\bigr)$. Fix any $\varepsilon \in (0, e(s - 1))$ and set $X_N := \bigl(e(s - 1) - \varepsilon\bigr)N\log N$; since the positive function $R(T)$ is nonincreasing in $T$ (constant between consecutive zero ordinates) while $\exp\!\bigl(-\frac{T}{e(N-1)}\bigr)$ decreases strictly in $T$, every height $0 < T \le X_N$ obeys the uniform bound $B^{(q)}(N, 1/q; T) > 8\,N^s\,R(X_N)\exp\!\bigl(-\frac{X_N}{e(N-1)}\bigr) = N^{\varepsilon/e - o(1)} \to \infty$, uniformly ruling out all $T \le X_N$ and all $q \ge 2$ for sufficiently large $N$. Combining with $K(T) \sim \frac{T}{2\pi}\log T$, within the uniform half-gap certificate family $B_{\mathrm{RH}}^{(q)}$, $B_{\mathrm{uncond}}^{(q)}$, the infimal cutoff height $T_{\inf}(N)$ over real $T > 0$ (and the minimum attained over zero ordinates, which differs from $T_{\inf}(N)$ by $O(1)$ and therefore shares the same asymptotic law) and the minimum zero count $K_{\min}(N)$ (counted with multiplicity) obey the exact asymptotic laws

     $$
     T_{\inf}(N) \;=\; \begin{cases}\bigl(\tfrac{e}{2} + o(1)\bigr)N\log N & \text{(RH track),} \\ (e + o(1))N\log N & \text{(unconditional track),}\end{cases}
     \qquad
     K_{\min}(N) \;=\; \begin{cases}\bigl(\tfrac{e}{4\pi} + o(1)\bigr)N\log^2 N & \text{(RH track),} \\ \bigl(\tfrac{e}{2\pi} + o(1)\bigr)N\log^2 N & \text{(unconditional track).}\end{cases}
     $$

     By contrast, fixing $q = 1$ under the same symmetric height cutoff and solving $4N^s R(T) \sim \frac{1}{2}\log 2$ gives $K_{\min}^{(1)}(N) \sim \frac{4s^2}{\pi^2\log 2}N^s\log^2 N$; optimizing the order along $q \sim c\log N$ therefore saves a full factor of order $N^{1/2}$ on the RH track and a full factor of order $N$ on the completely unconditional track.
:::

::: {.problem #prob-ch22-truncated-explicit-remainder-resolution title="Live Certificate Integration in the Interactive Exhibit and Constant Optimization Beyond Nodewise B-Spline Bounds (Open Problem)"}
[@rem-ch22-integrated-explicit-certificate] and [@rem-ch22-higher-order-bspline-certificate] analytically resolve the zero-smoothing-error certificate construction and large-interval higher-order compression problem built on the frozen integrated explicit formula: using the unified elementary potential $A_q(x)$ and arbitrary even-order $2q$ cardinal B-spline differences, the uniform half-gap cutoffs on $[2, 10]$ drop to $K = 42$ (RH track) and $K = 60$ (completely unconditional track independent of [@conj-riemann-hypothesis]), with per-node classification at $K = 31$ and $K = 49$; expanding the upper endpoint tenfold to $[2, 100]$ ($99$ integer nodes), uniform half-gap certification drops to $K = 1305$ ($q = 4$, RH track) and $K = 1920$ ($q = 5$, unconditional track); and optimizing $q \asymp \log N$ as $N \to \infty$ compresses the minimum zero count within the $B_{\mathrm{RH}}^{(q)}$, $B_{\mathrm{uncond}}^{(q)}$ certificate family to the sharp quasilinear law $\Theta(N\log^2 N)$ on both tracks (with leading constants $\frac{e}{4\pi}$ and $\frac{e}{2\pi}$). The remaining open engineering and analytic problem narrows to two concrete goals: first, the `powers` view of the interactive exhibit `zeta-spectrum-lab` still plots the exact prime-power staircase alongside selectable unsmoothed truncations for $K = 0, \dots, 10$ (its full-cutoff curve being the benchmark $\psi^{(10)}(x)$ analyzed above) without rendering these computable error bands or selectable order-$q$ integrated stencil views, so audited live integration into the exhibit remains an engineering task; second, the matching lower bound in item 4 of [@rem-ch22-higher-order-bspline-certificate] applies specifically to the two displayed nodewise triangle-inequality bounds $B_{\mathrm{RH}}^{(q)}$ and $B_{\mathrm{uncond}}^{(q)}$. [The appendix M page on truncation kernels](appendix-m-explicit-truncation-kernels.md) (manual derivation checked in interval arithmetic, not formalized in this book) answers several of the earlier questions: bounding each zero's entire finite difference $\Delta_\eta^{2q}(x^{\rho+2q-2})$ before summing lowers the leading constants to about $0.133$ and $0.266$; a compactly supported Kaiser–Bessel window on the logarithmic scale lowers them to $\frac{1}{4\pi}$ and $\frac{1}{2\pi}$, and no supremum-times-mass certificate whose kernel is supported in $[n-1, n+1]$ can do better; widening the support and letting the kernel vanish at the other integers lowers the order to $N\log N$ (leading constant $\frac12$), brings the uniform half-gap cutoffs on $[2, 100]$ down to $K = 199$ (RH track) and $K = 213$ (unconditional track), and at $K = 10$ already decides every node from $2$ to $8$ of $[2, 10]$ on the RH track; a kernel with strictly compact support in frequency is impossible with these frozen statements, because the formula holds only for $x > 1$. The same page also answers the remaining three questions: for kernels that vanish at the other integers and satisfy a mass condition, no supremum-times-mass certificate can improve even the second term, so the leading constant $\frac12$ is optimal within this class of certificates; bounding further zeros one at a time from their positions brings the $[2, 100]$ cutoff down to $K = 154$, which is the true threshold for the eight kernels used; and the same method already decides every node of $[2, 10]$ at $K = 5$. What remains open is whether kernels that vanish only at prime powers, or certificates that use the positions of zeros, must also use zeros up to height about $\pi N$, and whether other kernels can bring the $[2, 100]$ cutoff below $154$. The range $1000 < N < N_0$ is covered on both tracks: that page bounds the remaining spectral mass close to the true density from the frozen explicit formula (with the frozen RH on the RH track, and without RH on the unconditional track); the explicit $N_0$ drops to $1547$ and $5303$, which meet the interval-by-interval certificates on $[2, 1546]$ and $[2, 5302]$.
:::

The full spectrum laboratory below brings together the 3D partial-sum polylines, the synthetic off-line quartet model, and the 3D prime-power curves so readers can inspect the boundary between finite truncation and analytic continuation:

::: {.viz src="zeta-spectrum-lab" height="640"}
**Three-dimensional interactive laboratory for Riemann partial-sum polylines and finite zero spectra (`zeta-spectrum-lab`).** The 3D stage presents the cyan partial-sum polylines $(\log n, \operatorname{Re} S_n, \operatorname{Im} S_n)$ together with the cyan exact prime-power staircase and magenta finite-spectrum 3D curves along the purple coordinate axes. The amber marker indicates the currently selected point, while the right-hand controls and readouts in the full laboratory let readers switch presets and compare finite cutoffs against analytic continuation.
:::
