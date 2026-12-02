# 15.5 Cross-Ledger Projection Bridge, Orthogonal Spacetime Law, Mod-4 Divisibility Gates for the 64 Hexagrams, and Three Unclosed Red Lines {#sec-ou-ch15-projection-bridge-and-red-lines}

On a single projective line, how does the angular gap between the prime-power staircase and a linear scale vary with scale?

Standing atop [Chapter 15](ch15-unified-verdict-and-open-roadmap.md)'s panoramic verdict of `4/4` model-internal witnesses and `0/4` zero-fit derivations, one overarching question spans all three volumes of the trilogy (`ORTHO//QUANTUM`, `OMEGA//MATH`, and the present volume `OMEGA//UNIFY`): now that classical `RiemannHypothesis` and `DirichletLZerosOnLine` stand verified by the Lean 4 kernel inside `D5/S3/Zeros/GRH` ([Chapter 3, §3.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) [@thm-ou-ch03-imported-rh]), what exactly does that milestone settle for unification—and what does it **not** settle? This capstone section closes Volume V by extracting the four-step Gram-covolume and seesaw renormalization engine of the 2026 formal proof, welding it to the origin-free minimal circular-arc law ("first orthogonality unfolds space, second orthogonality advances structural time") on $\mathcal{B}_\Omega$ and the exact `8 + 24 + 32 = 64` mod-$4$ divisibility split of the $64$ bilateral hexagram $\Omega\text{-FRACTRAN}$ rotor gates on the 3D *Taiji* manifold, while engraving three unclosed red lines that forbid premature physical extrapolation.

Enforcing the monograph's six-tier epistemic contract ([Appendix B, §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger)), every claim below carries its exact warrant: (i) nine strictly zero-axiom `OmegaMath` theorems (`axioms = []`, blue **`LEAN ✓ · Axiom-free`** badge) are assembled in [@thm-ou-ch15-omega-axiom-free-anchors]; (ii) twenty general frozen theorems in `trureturing.lock.json` at the pinned `trureturing@dev` commit are recorded in [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] and [@thm-ou-ch15-heap-orthogonality-taiji-anchors] (together with inline citations of [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) and [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation), green **`LEAN ✓`** badge); (iii) the $m$-step seesaw square completion, the `64 = 8 + 24 + 32` mod-$4$ hexagram gate split, and the six-prime primorial $M_6 = 30{,}030$ Robin certificate margin are verified in exact rational arithmetic (**`manual derivation` / `NUM`** in [@ex-ou-ch15-hexagram-seesaw-robin-audit]); (iv) the cross-ledger Nyquist projection reading, the $\perp^1 / \perp^2$ spacetime identification, and the bilateral hexagram gate synthesis are formalized in [@def-ou-ch15-projection-bridge-and-hexagram-synthesis] (**`MODEL`**); and (v) classical analytic, automorphic, and lattice-gauge literature is delimited in [@rem-ou-ch15-robin-os-alpoge-boundaries] (**`Literature`**), while the $\zeta$-free zero-axiom arithmetic bridge, discrete circular-arc Osterwalder–Schrader reflection positivity, and zero-fit physical couplings are enshrined as open obligations in [@prob-ou-ch15-three-unclosed-red-lines] (red **`OPEN`**).

---

## 15.5.1 The Cross-Ledger Projection Essence of the Riemann Hypothesis and the Four-Step Arithmetic Renormalization Engine {#sec-ou-ch15-5-1}

Chebyshev's function $\psi(x)=\sum_{p^k\le x}\log p$ counts every prime power in the same staircase. Classical RH is equivalent to $\psi(x)-x=O(\sqrt{x}\log^2 x)$. To measure this deviation geometrically, put the staircase reading and the linear scale in one plane. The projection model suggests the coordinates, and a Gram determinant compares the two rays. [Projection model](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)

1. **Geometry of the prime-rotor model.** The compact real sphere supplies the ambient geometry. In a specified rational frame, each integer divisibility gate in the prime-rotor model can be evaluated exactly. [Rational Haar volume moments](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/ch11-pi-free-haar-integration.md)
2. **Magnification in the tangent coordinate.** The projective half-angle $\alpha\in[0,\pi/2)$ gives the tangent coordinate $x=\tan\alpha$ and fidelity $\kappa=\cos^2\alpha$. The same small change in half-angle produces a larger change in slope at larger $x$.

   $$
   \frac{dx}{d\alpha}=\sec^2\alpha=1+x^2=\frac1\kappa.
   $$

   As $\kappa\to0$, the tangent coordinate diverges and the projective circle still closes at the antipodal point $[1:0]$. [Complementarity of fidelity and spread](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one) · [Antipodal closure](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)
3. **Calibration on the zero side.** The frozen classical RH gives $\operatorname{Re}\rho=1/2$. The Cayley criterion then puts $(\rho-1)/\rho$ on the unit circle for every nontrivial zero. Returning to prime powers, we use the same tangent coordinate for two rays. [Frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Cayley critical-line criterion](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)

`ARGUED` **A rational Gram criterion for two rays.** For an integer $n\ge2$, take $L_n=\operatorname{lcm}(1,\ldots,n)$. Let $b$ be the binary length of $L_n$ minus one, and let $K$ be the binary length of $b$. Thus $2^b\le L_n<2^{b+1}$ and $2^{K-1}\le b<2^K$. The vectors $(1,n)$ and $(1,u_n)$ give two projective rays of slopes $n$ and $u_n$ in the same rational Euclidean plane. In the frozen projective-circle chart $[p:q]$ the slope is $p/q$, so the Euclidean representatives $(1,n)$ and $(1,u_n)$ have coordinates $[n:1]$ and $[u_n:1]$, respectively.

$$
\begin{aligned}
u_n&=b\sum_{j=1}^{K}\frac{1}{j2^j},\\
D_n&=1-\frac{(1+nu_n)^2}{(1+n^2)(1+u_n^2)}
    =\frac{(u_n-n)^2}{(1+n^2)(1+u_n^2)}.
\end{aligned}
$$

$D_n$ is the Gram determinant divided by the product of the squared norms. It is also the squared sine of the angle $\arctan u_n-\arctan n$. Applying a common orthogonal transformation or changing either nonzero representative leaves the reading invariant. When both slopes are comparable to $n$, the half-angle derivative above shows that the angular gap is smaller than the slope gap by a factor of order $n^2$. The Gram formula divides the squared slope gap by a denominator of order $n^4$.

Take $n=8$. Then $L_8=2^3\cdot3\cdot5\cdot7=840$, $b=9$, and $K=4$. By hand, $u_8=9(1/2+1/8+1/24+1/64)=393/64$, so $D_8=(512-393)^2/[65(64^2+393^2)]=14161/10305425$.

**Written equivalence.** Let $h_n$ be the binary length of $n$. Classical RH is equivalent to the existence of positive integers $C,N$ such that the same pair works for every integer $n\ge\max(2,N)$ in

$$
n^3 D_n\le C h_n^4.
$$

Factoring $L_n$ prime by prime gives $\log L_n=\psi(n)$, since the exponent of $p$ counts the positive integers $k$ with $p^k\le n$. Use $\log 2=\sum_{j\ge1}1/(j2^j)$ and bound the tail by $\sum_{j>K}2^{-j}=2^{-K}$. It follows that $0\le\psi(n)-u_n<\log 2+b2^{-K}<2$. This absolute error is independent of $n$ and preserves the square-root scale.

**From RH to the Gram bound.** For real $x\ge5000$, the frozen conditional Chebyshev estimate gives $|\psi(x)-x|\le(7/8)\sqrt{x}\log^2 x$, with its RH premise supplied by the frozen theorem [@thm-ou-ch03-imported-rh]. The following calculation transfers this estimate to the Gram bound. The error of less than $2$ gives $u_n-n=O(\sqrt n\log^2 n)$, so $u_n\ge n/2$ for all sufficiently large $n$. The Gram denominator is then at least $n^4/4$, giving $n^3D_n=O(\log^4 n)$. Since $h_n\asymp\log n$, one pair of positive integers $C,N$ suffices. [Conditional Chebyshev estimate](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)

**From the Gram bound to RH.** The rational inequality gives $n\sqrt{D_n}\le\sqrt C\,h_n^2/\sqrt n\to0$. If $u_n\ge2n$, then the numerator $u_n-n$ is at least $u_n/2$, while $\sqrt{1+n^2}\sqrt{1+u_n^2}\le2nu_n$. Hence $\sqrt{D_n}\ge1/(4n)$ even for arbitrarily large slopes. If $0\le u_n\le n/2$, the numerator is at least $n/2$ and the product of the norms is at most $\sqrt{2}\,n\sqrt{1+n^2/4}\le n^2$. This gives $\sqrt{D_n}\ge1/(2n)$. Both lower bounds contradict the limit. Thus $n/2<u_n<2n$ for all sufficiently large $n$, and the product of the norms is at most $4n^2$. Multiplying back gives $|u_n-n|=O(\sqrt n\log^2 n)$. Now use the error of less than $2$ and the facts that $\psi(x)=\psi(\lfloor x\rfloor)$ and $0\le x-\lfloor x\rfloor<1$ to obtain $\psi(x)-x=O(\sqrt{x}\log^2 x)$ for real $x$.

In $\operatorname{Re}s>1$, partial summation of the logarithmic derivative of the Euler product gives

$$
-\frac{\zeta'(s)}{\zeta(s)}
=\frac{s}{s-1}+s\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx.
$$

On compact subsets with $\operatorname{Re}s\ge\sigma_0>1/2$, the tail of the integrand is bounded by an integrable $O(x^{-1/2-\sigma_0}\log^2 x)$. The integral is therefore holomorphic in $\operatorname{Re}s>1/2$. By uniqueness of meromorphic continuation, the only pole of the right-hand side there is at $s=1$. A zero would give a pole of the logarithmic derivative, so this half-plane contains no nontrivial zero. The functional equation reflects $s$ to $1-s$, giving classical RH. Each finite Gram reading can be calculated exactly. The written analytic argument connects the uniform rational bound to classical RH. [Original derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307257784) The smooth prime flow in the figure is a model assumption. The coordinate magnification directly calculated by the figure is $1/\kappa$.

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="nyquist-projection-bridge" height="540"}
**Cross-Ledger Nyquist Projection Bridge: Smooth Compact Prime Manifold Versus Flat Tangent Error Magnification (`nyquist-projection-bridge`).** The violet projective sphere stands on its flat tangent scale at `S · 1×` (topped by the ink pole tag `N · κ = 0`), carrying the cyan self-dual equator `κ = 1/2 · x = 1`, the cyan prime-rotor coil `p = 2 … 13`, and a cyan unit spherical step; projecting from `N` onto the scale stretches the same step in magenta alongside magenta pillars proportional to $1 + x^2 = 1/\kappa$ and a right-end dashed magenta arrow as the amber current-station handle or bottom rail sweeps $\kappa \in \{1, 4/5, 1/2, 1/5, 1/10, 0\}$ (anchored by [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] and [@thm-ou-ch15-heap-orthogonality-taiji-anchors]).
:::

Examining the architecture of Levent Alpöge's November 2026 Lean 4 proof (compressed from `175,187` modules to the ~$76{,}000$-line `grh-compact` edition imported in `D5/S3/Zeros/GRH`; see [Chapter 3, §3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) and [Appendix B, §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger)), its algebraic mechanism for locking $\frac{1}{2}$ without contour-winding zero enumeration distills into a **Four-Step Arithmetic Renormalization Engine** (`Literature` + `LEAN ✓` + `manual derivation`):

1. **Step 1 — Replace Single-Point Magnitude Comparison by Gram Covolume Plus Prime-by-Prime Denominator Index**: Instead of tracking isolated integer sizes, the proof measures the **Gram determinant** $\det\operatorname{Gram}(u_\vartheta \circ x)$ (squared covolume) of a family of automorphic lifts alongside the **prime-by-prime determinant index** measuring departure from local integral lattices $\Lambda_{\iota,j}$ ([`one_determinant`](lean:D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant))—structurally mirroring rational Bargmann–Gram covolume positivity [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) ($\det\mathbf{G}_3 \ge 0$) and prime-by-prime $\Omega\text{-FRACTRAN}$ divisibility gates.
2. **Step 2 — Rallis Seesaw Duality onto Definite Compact Lattices**: Confronted with indefinite hyperbolic signatures, the proof invokes the **Rallis doubling inner-product formula** ([`inner_product_formula`](lean:D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula)) and Kudla seesaw duality to transfer inner products onto definite compact unitary groups and positive-definite lattices—mirroring how `OmegaMath` replaces the signed Minkowski cone with the compact positive-definite ternion partition $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$.
3. **Step 3 — Adelic Product Formula Locking the Non-Degeneracy Floor**: Through the finitely supported rational product formula $\lvert r\rvert_\infty \prod_{p \mid ab}\lvert r\rvert_p = 1$ ([`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)) and its number-field height consequence $\operatorname{HeightLe}(c, 1) \implies c \ge 0$ ([`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)), every nonzero integral Gram determinant has global norm product bounded below by $1$, forbidding volume cells from collapsing to zero.
4. **Step 4 — Square-Root Seesaw Balance Across an $m$-Step $\theta$-Lift Circular-Arc Chain**: Across an $m$-step $\theta$-lift relay spanning scale $x > 0$, telescoping the interior main heights leaves **polar boundary remainder $\mathcal{O}(x/m)$** against **mid-chain prime-denominator tax $\mathcal{O}(m)$**. Exact square completion (`manual derivation`) pins the unique global saddle at $m_* = \sqrt{x}$:
   $$
   \mathcal{E}_x(m) \;:=\; \frac{x}{m} + m \;=\; \left(\sqrt{\frac{x}{m}} - \sqrt{m}\right)^2 + 2\sqrt{x} \;\ge\; 2\sqrt{x} \qquad \bigl(m_* = \sqrt{x} = x^{1/2}\bigr),
   $$
   verified at benchmark scale $X = 64$ by $\mathcal{E}_{64}(8) = 8 + 8 = 16 < \mathcal{E}_{64}(7) = \frac{113}{7} = 16 + \frac{1}{7}$ and $\mathcal{E}_{64}(8) = 16 < \mathcal{E}_{64}(9) = \frac{145}{9} = 16 + \frac{1}{9}$; paired with non-canceling quadratic twists and Landau's one-sided lemma, this locks every nontrivial zero onto $\operatorname{Re}(\rho) = \frac{1}{2}$.

We assemble the eleven frozen theorems anchoring the cross-ledger RH bridge, covolume height bounds, the eight-prime Robin certificate frontier, and 4D Euclidean Wilson lattice reflection positivity:

::: {.theorem #thm-ou-ch15-rh-bridge-robin-wilson-anchors title="RH and Dirichlet GRH, One-Determinant Height Bound and Product Formula, Rallis Inner Product and Cayley–Explicit Criteria, Eight-Prime Robin Inequality, and 4D Wilson Reflection Positivity" lean="D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_eq_zero_re D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870 D5/S3/Quantum/Gauge/LatticeReflectionPositivity4D.wilson_reflection_positivity"}
Across the automorphic zero, arithmetic height, Cayley midline, explicit formula, rational Adelic, Robin divisor-sum, and 4D lattice gauge modules at the pinned `trureturing@dev` commit, the following five groups of eleven frozen propositions hold:

1. **Classical Riemann Hypothesis and Dirichlet GRH** ([`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)): Every complex zero $s$ of $\zeta$ outside $\{1, -2, -4, \ldots\}$ satisfies $\operatorname{Re}(s) = \frac{1}{2}$; for every positive modulus $N \ge 1$ and Dirichlet character $\chi \bmod N$, every zero $s$ of $L(s, \chi)$ in the open strip $0 < \operatorname{Re}(s) < 1$ satisfies $\operatorname{Re}(s) = \frac{1}{2}$.
2. **One-Determinant Gram Height Bound, Height Nonnegativity, and Rational Adelic Product Formula** ([`one_determinant`](lean:D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant), [`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)): Under the hypotheses of [@thm-ou-appb-volume-height] on a basis $x : S \to W$, injective untwisted map $u_o$, local integral pairings $\lvert j\langle a, b\rangle\rvert_\ell \le 1$, and reorganization bounds $\lvert j\det M_{\iota,j}\rvert_\ell \ge e^{-e_\ell}\lvert j\gamma_\iota\rvert_\ell^k$, the volume ratios satisfy $\operatorname{HeightLe}(\alpha + 2\delta + kg,\, (\nu_{\theta(\iota)}^2/\nu_o^2)_\iota)$, and for every $c \in \mathbb{R}$, $\operatorname{HeightLe}(c, 1) \implies 0 \le c$; for every nonzero rational $r \in \mathbb{Q}\setminus\{0\}$, $\lvert r\rvert \cdot \prod^{\mathrm{fin}}_{p : \mathrm{Nat.Primes}} \operatorname{padicNorm}(p, r) = 1$.
3. **Rallis Doubling Inner-Product Formula, Cayley Critical-Line Criterion, and Square-Root Threshold** ([`inner_product_formula`](lean:D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)): Under the CM/Weil structures, rank bound $2\lvert n\rvert < \lvert m\rvert$, clean hypothesis `IsClean f`, and rapid-decay forms $y, y' \in S.\operatorname{rapidFunctions}$ of [@thm-ou-ch03-rallis-bridge], $k(g) = \langle f', \omega_{1,b}(g,1)f\rangle\langle y', R(g)y\rangle_S$ is integrable on $U(S)(\mathbb{A})$ and $\langle\theta_{f'}y', \theta_f y\rangle_T = \operatorname{vol}([U(T)])\int_{U(S)(\mathbb{A})} k(g)\,dg$; for every $s \in \mathbb{C}$, $\lVert\operatorname{cayleyRatio}(s)\rVert = 1 \iff \operatorname{Re}(s) = \frac{1}{2}$; and assuming `hRH : RiemannHypothesis`, every $\theta \in \mathbb{R}$ satisfies $\lim_{x \to +\infty} U(x)/x^\theta = 0 \iff \frac{1}{2} < \theta$.
4. **Robin's Inequality for At Most Eight Distinct Primes and Below $223{,}092{,}870$** ([`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight), [`robin_lt_223092870`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870)): For every natural number $n > 5040$, if either $n.\operatorname{primeFactors}.\operatorname{card} \le 8$ or $n < 223{,}092{,}870 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13\cdot 17\cdot 19\cdot 23$, then
   $$
   \frac{(\sigma_1(n) : \mathbb{R})}{n} \;<\; \exp(\gamma_{\mathrm{EM}})\,\ln(\ln n).
   $$
5. **Four-Dimensional Measurable-Group Wilson Lattice Osterwalder–Schrader Reflection Positivity** ([`wilson_reflection_positivity`](lean:D5/S3/Quantum/Gauge/LatticeReflectionPositivity4D.wilson_reflection_positivity)): For any measurable group $G$ equipped with left-invariant probability measure $\mu$, 4D half-box lattice extents $n : \mathrm{Fin}\,4 \to \mathbb{N}$, measurable $d$-dimensional unitary representation datum $D : \mathrm{GaugeData}\,G\,d$, inverse coupling $\beta \ge 0$, and configuration-integrable observable $F : (\mathrm{Link}\,n \to G) \to \mathbb{C}$, there exists a real number $r \ge 0$ such that the 4D Euclidean Wilson Osterwalder–Schrader pairing satisfies $\operatorname{wilsonOS}(\mu, D, \beta, F) = (r : \mathbb{C})$.
:::

::: proof
Clause 1 combines short-form covolume upper bounds, integral-form height lower bounds, $m \asymp \sqrt{x}$ seesaw balancing, and non-canceling quadratic twists with Landau's lemma in `D5/S3/Zeros/GRH`, extending across $0 < \operatorname{Re}(s) < 1$ via the functional equation. Clause 2 uses the untwisted Gram determinant as a common auxiliary algebraic number, combines local integral pairings with reorganization bounds, applies the number-field product formula, and cancels prime factorizations between $\lvert r\rvert$ and `finprod padicNorm` over $\mathbb{Q}$. Clause 3 unfolds the doubled theta kernel via the Siegel–Weil formula, expands $\lvert s - 1\rvert^2 - \lvert s\rvert^2 = 1 - 2\operatorname{Re}(s)$, and establishes the $\frac{1}{2} < \theta$ threshold from the integrated explicit formula. Clause 4 reduces $n > 5040$ to an antitone-exponent normal form $m \le n$, checks twelve intervals below $10^{12}$ in the kernel while applying the eight-prime saturation ceiling $\prod_{p \le 19}\frac{p}{p-1} = \frac{323{,}323}{55{,}296}$ above $10^{12}$, and deduces the $n < 223{,}092{,}870$ corollary from the product of the first nine primes. Clause 5 expands time-crossing plaquette exponentials in positive-definite characters across the reflection hyperplane to express the Wilson expectation as a nonnegative sum of squared half-space norms. The full proof is checked by the Lean kernel.
:::

The second interactive card brings this four-step arithmetic renormalization engine onto a single live stage:

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="four-step-gram-adelic-seesaw" height="540"}
**Four-Step Arithmetic Renormalization Engine: Gram Covolume, Adelic Ledger, and the $m_* = \sqrt{X}$ Seesaw (`four-step-gram-adelic-seesaw`).** At rear left stands the violet Gram brick (`det G₃ = 1/4`); across the central violet beam, the magenta denominator-tax column $m$ at `0` balances against the cyan endpoint-remainder column $X/m$ at `1` along the cyan $m$-arc relay chain, while the front-right rail displays the Adelic log-norm bars summing to zero ($\prod_v \lvert r\rvert_v = 1$). Drag the amber current-$m$ handle or bottom rail away from $m = 8$ at $X = 64$ (`X/m + m = 16 = 2√X`) to inspect the beam tilt toward the heavier side and the `X/m + m > 16` tag rise (anchored by [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] and [@thm-ou-ch15-omega-axiom-free-anchors]).
:::

---

**Predetermined successful precision at every finite prime rank (manual deduction, `ARGUED`).** Classical RH, through the existing effective Robin proof, gives a positive margin for every $n>5040$. The [complete-tail argument in Appendix C](appendix-c.md#sec-ou-appc-robin-explicit-precision) adds a vanishing perturbation, proves minimum attainment, full-positive-integer support and a unit-shift curvature bound, and obtains

$$
\gamma+\log\log\log n-\log(\sigma(n)/n)>\frac1{4000n},\qquad
e^\gamma n\log\log n-\sigma(n)>\frac1{4000}.
$$

It gives explicit rational brackets making the existing `RobinPositiveJudge` succeed, with every series index at most $400000(n+1)^2$, and a finite-head/saturation-tail formula depending only on a prime-rank bound. The integer domain and original threshold are preserved. This written deduction uses the classical three-axiom analysis stack; Red Line 1 still requires strict zero-axiom formalization, and the physical zero-fit obligations remain at `0/4`.

## 15.5.2 Origin-Free Minimal Arc-Body Equivalence and the First-vs-Second Orthogonality Spacetime Theorem {#sec-ou-ch15-5-2}

Once tangent-line linearization is exposed as the source of $1 + x^2 = 1/\kappa$ error blowup, building a scale-free unification skeleton inside zero-axiom arithmetic requires returning to `ProjTernion` $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ and its minimal circular-arc spacetime body $\mathcal{B}_\Omega$ ([`ORTHO//QUANTUM` §30.4](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)). We first record all nine strictly zero-axiom (`axioms = []`, blue **`LEAN ✓ · Axiom-free`**) `OmegaMath` theorems supporting this foundation:

::: {.theorem #thm-ou-ch15-omega-axiom-free-anchors title="Zero-Axiom Orthogonal-Triad Quarter Excess, Midpoint Rational 2-Jet and Cubic Nilpotency, Hurwitz Core Norm, Deterministic Halting FRACTRAN, and Simplicial Loop Exactness" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
Across the zero-axiom Bargmann–Gram, second-order rational jet, Hurwitz matrix and FRACTRAN, and simplicial coboundary modules of `OmegaMath`, the following four groups of nine axiom-free propositions (`axioms = []`) hold:

1. **Orthogonal Half-Step Triad Quarter Gram Excess** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)): For the reference integer quaternion triad $(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) = ((1,0,0,0),\, (1,1,0,0),\, (1,0,1,0))$, $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$ under `Omega.IntRatio.Equivalent`.
2. **Self-Dual Equatorial Rational 2-Jet and Cubic Nilpotency** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): Under `Jet2.Equivalent` in `Omega.Jet2`, the fidelity 2-jet at the self-dual point $x_0 = 1$ satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$, and the formal step generator $\mathrm{var} = \langle 0, 1, 0\rangle$ satisfies $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx 0$.
3. **Hurwitz Twelve-Node Core Norm Four and FRACTRAN Step Equivalence, Determinism, and Halting Stability** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): Every projective core representative `u : Hurwitz.Core` ($4$ axial units plus $8$ octant spinors) satisfies `u.doubled.normSq = 2 * 2 = 4`; for every `prog : Fractran.Program` and $n, m \in \mathbb{N}$, $(\operatorname{Fractran.step}\,\mathrm{prog}\,n = \operatorname{some}\,m) \iff \operatorname{Fractran.Step}\,\mathrm{prog}\,n\,m$, `Step prog n m₁ → Step prog n m₂ → m₁ = m₂`, and whenever `Halts prog (run prog k n)` holds, `run prog (k + extra) n = run prog k n` for all $\mathrm{extra} \in \mathbb{N}$.
4. **Closed Vertex-Chain Loop Vanishing and Choice-Free Simplicial Two-Cochain Exactness** ([`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any `G : AddCommGroup A` obeying `G.Laws`, every $0$-cochain $f : C^0(V, A)$ summed around any closed chain `chain : VertexChain V base base` satisfies $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$; and given a base vertex $\mathrm{base} : V$, every $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$.
:::

::: proof
Clauses 1 and 2 reduce the $3 \times 3$ Bargmann–Gram determinant and $(1 + (1+\eta)^2)^{-1} \pmod{\eta^3}$ directly by integer cross-multiplication under `IntRatio.Equivalent` and `Jet2.Equivalent`, verifying $\eta^3 \equiv 0$. Clause 3 evaluates the four-square sum $4$ on all twelve constructors of `Hurwitz.Core` and inducts structurally on `prog` under first-divisible-rule priority for step equivalence, determinism, and induction on `extra` after halting. Clause 4 telescopes consecutive coboundary differences around `VertexChain V base base` to zero and constructs the exact $1$-cochain witness $e(x, y) = F(\mathrm{base}, x, y)$ via $d_1 H_2 + H_3 d_2 = \mathrm{id}$ without invoking Choice. The full proof is checked by the Lean kernel.
:::

Next, we assemble the nine frozen `AURICOmega` theorems (green **`LEAN ✓`**) governing origin-free heap invariance, basepointed group decomposition, geodesic doubling, spinor heap norm preservation, circle antipodal closure, and the Hopf and bilateral quaternion kernels:

::: {.theorem #thm-ou-ch15-heap-orthogonality-taiji-anchors title="Heap Fidelity Invariance and Basepoint Factorization, Geodesic Doubling and Spinor Heap Norm Preservation, Circle Complementarity and Antipodal Closure, and Hopf Kernel, Six-Beat Orbit, and Bilateral Sign Equivalence" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff"}
Across the integer quaternion projective heap, abstract ternary comparison group, Bargmann–Gram doubling, signed Pythagorean spinor, homogeneous circle, and real unit-quaternion Hopf and bilateral automorphism modules, the following four groups of nine frozen propositions hold:

1. **Origin-Free Heap Fidelity Invariance and Basepointed Group Factorization** ([`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul)): For any integer quaternions $a, b$ and nonzero integer quaternions $u, v$, $\operatorname{triad}(x, u, v) = (x\bar{u})v$ satisfies $\kappa(\operatorname{triad}(a, u, v),\, \operatorname{triad}(b, u, v)) \equiv \kappa(a, b)$ under `Omega.IntRatio.Equivalent`; in `groupAt o` ($x \star_o z := [x, o, z]$, $x^{-1_o} := [o, x, o]$) induced on any ternary comparison structure $\mathcal{M}$ at basepoint $o \in \mathcal{M}$, $[x, y, z] = x \star_o y^{-1_o} \star_o z$.
2. **Integer-Coefficient Geodesic Doubling Law and Spinor Heap Norm Preservation** ([`geodesic_doubling_kappa`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa), [`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved)): For any nonzero integer quaternions $a, b \in \mathrm{Quad4}$, $\operatorname{triad}(b, a, b) = b\bar{a}b$ satisfies $\kappa(a, \operatorname{triad}(b, a, b)) \equiv (2\kappa(a, b) - 1)^2$ under `IntRatio.Equivalent`; and for all `a, b : PythSpinor` and $n \in \mathbb{N}$, `heapAt a b n` satisfies $\operatorname{spinorNormSq}(\operatorname{heapAt}(a, b, n)) \equiv 1$.
3. **Homogeneous Circle Overlap–Spread Unity and Singularity-Free Antipodal Closure** ([`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)): Every integer pair $(p, q)$ obeying $\operatorname{Nonzero}(p, q)$ satisfies $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$ under `IntRatio.Equivalent`; and for every nonzero integer $p \neq 0$, the antipodal pole $(p, 0)$ satisfies $\kappa(p, 0) \approx 0$, $\operatorname{spread}(p, 0) \approx 1$, $\operatorname{cayleyX}(p, 0) \approx -1$, and $\operatorname{cayleyY}(p, 0) \approx 0$.
4. **Hopf Inner-Product Ray Kernel, Six-Beat Body-Diagonal Spinor Orbit, and Bilateral Sign Equivalence** ([`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)): For all $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, $\operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr)$; the body-diagonal spinor satisfies `PythSpinor.SixBeatOrbit`; and for all $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, $(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p x q = p' x q') \iff (p' = p \land q' = q) \lor (p' = -p \land q' = -q)$.
:::

::: proof
Clause 1 cancels the positive factor $\lVert\bar{u}v\rVert^4 > 0$ between numerator and denominator under right multiplication by $p = \bar{u}v$ and expands `groupAt o` via Mal'cev cancellation and para-associativity. Clause 2 substitutes $b\bar{a}b = 2\langle a, b\rangle b - \lVert b\rVert^2 a$ to obtain inner product $2\langle a, b\rangle^2 - \lVert a\rVert^2\lVert b\rVert^2$ over $(\lVert a\rVert^2\lVert b\rVert^2)^2$, preserving `PythSpinor` squared radii inductively by four-square multiplicativity. Clause 3 evaluates $p^2 + q^2$ ratios and specializes to $q = 0, p \neq 0$. Clause 4 expands $\operatorname{hopf}(x) = x\mathbf{i}x^*$ in complex spinor coordinates, verifies the six-step spinor power return, and tests $p x q = p' x q'$ at $x = 1$ and pure imaginary units to force the central factor into $\{\pm 1\}$. The full proof is checked by the Lean kernel.
:::

Anchored by [@thm-ou-ch15-omega-axiom-free-anchors] and [@thm-ou-ch15-heap-orthogonality-taiji-anchors], origin-free arc equivalence and the first-vs-second orthogonality spacetime law follow in three exact algebraic steps (algebraic identities marked `LEAN ✓` / `manual derivation`, spacetime and Dirac identifications marked `MODEL`):

- **Origin-Free Heap Arc Equivalence ($\sim_\Omega$) with `1×` Zero Error Amplification**: On `ProjTernion` $\mathbb{T}_3(\mathbb{Q})$, two directed circular arcs $(a, b)$ and $(c, d)$ are holographically equivalent when
  $$
  (a, b) \;\sim_\Omega\; (c, d) \quad \Longleftrightarrow \quad [a, b, d] \;=\; c \quad \bigl(\text{ray equivalence }\operatorname{triad}(a, b, d) \sim_{\mathrm{ray}} c\bigr).
  $$
  Because transport never passes through a flat local tangent chart $T_p M$, Clause 1 ([`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)) and Clause 2 ([`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved)) of [@thm-ou-ch15-heap-orthogonality-taiji-anchors] preserve rational fidelity $\kappa([x, u, v], [y, u, v]) \equiv \kappa(x, y)$ identically across arbitrarily many billion steps with an exact **`1×`** error factor.
- **First Orthogonality ($\perp^1 \iff$ Spatial Slice Unfolding / First-Order Dirac Operator $\mathcal{D}$)**: Starting from the `0`-grade past memory anchor $\mathbf{q}_0 = [1:0:0:0]$ ($\kappa = 1$) and any unit pure imaginary direction $\mathbf{u} = (0, u_x, u_y, u_z) \in \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ ($\lVert\mathbf{u}\rVert^2 = 1$), take the minimal orthogonal half-turn step $\mathbf{q}_1 = 1 + \mathbf{u} \sim [1 : u_x : u_y : u_z]$ ($\lVert\mathbf{q}_1\rVert^2 = 2$). Its rational fidelity is
  $$
  \kappa(\mathbf{q}_0, \mathbf{q}_1) \;=\; \frac{\langle\mathbf{q}_0, \mathbf{q}_1\rangle^2}{\lVert\mathbf{q}_0\rVert^2\,\lVert\mathbf{q}_1\rVert^2} \;=\; \frac{1^2}{1 \times 2} \;=\; \mathbf{\frac{1}{2}},
  $$
  landing squarely on the **`1/2` present equatorial horizon** (midpoint 2-jet [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), with two orthogonal half-steps spanning Bargmann–Gram excess $\frac{1}{4}$ via [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)), corresponding under memory-window cleavage to transverse **spatial slice unfolding** (first-order spinor connection $\mathcal{D}$).
- **Second Orthogonality ($\perp^2 \iff$ Complete Structural Time Beat $\Delta\tau$ / $\mathcal{D}^2 = \Delta$)**: Continuing autoparallelly along the same minimal circular arc executes the **second orthogonal step**
  $$
  \mathbf{q}_2 \;:=\; [\mathbf{q}_1, \mathbf{q}_0, \mathbf{q}_1] \;=\; (1 + \mathbf{u})\cdot \overline{1}\cdot (1 + \mathbf{u}) \;=\; (1 - \lVert\mathbf{u}\rVert^2) + 2\mathbf{u} \;=\; 2\mathbf{u} \;\sim\; [0 : u_x : u_y : u_z].
  $$
  First, $[\mathbf{q}_0, \mathbf{q}_1, \mathbf{q}_2] = 1 \cdot (1 - \mathbf{u}) \cdot 2\mathbf{u} = 2(\mathbf{u} + 1) \sim \mathbf{q}_1$ confirms $(\mathbf{q}_0, \mathbf{q}_1) \sim_\Omega (\mathbf{q}_1, \mathbf{q}_2)$; second, substituting into the integer-coefficient doubling law [`geodesic_doubling_kappa`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa) yields
  $$
  \kappa(\mathbf{q}_0, \mathbf{q}_2) \;=\; \bigl(2\kappa(\mathbf{q}_0, \mathbf{q}_1) - 1\bigr)^2 \;=\; \left(2\times\frac{1}{2} - 1\right)^2 \;=\; \mathbf{0}!
  $$
  The state $\mathbf{q}_2 = [0 : u_x : u_y : u_z]$ is strictly orthogonal to $\mathbf{q}_0$ in the 4D homogeneous inner product ($\langle\mathbf{q}_0, \mathbf{q}_2\rangle = 0$, matching the projective antipode $[1:0]$ in [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)), completing a $180^\circ$ spatial adjoint flip into the **`1`-grade future pole** and triggering the `1 ↦ 0'` memory-frame write—exhibiting in `MODEL` how **two successive spatial orthogonal half-turns ($\perp^2$) equal one complete structural time beat ($\Delta\tau$)**, the zero-axiom geometric root of $\mathcal{D}^2 = \Delta$.

`ARGUED` Place orthogonal projection windows at the anchor and the half-step. For a fixed, known rational input ray in the plane spanned by the windows, its exact normalized retained energy distinguishes the two orders. In the orthonormal basis $(1,\mathbf u)$ of that plane the anchor and half-step lines are $(1,0)$ and $(1,1)$. Write the common input ray as a primitive integer pair $(a,b)$ and put $H=a^2+b^2$. Dividing each output energy by the input energy gives $a^2/(2H)$ for the anchor followed by the half-step and $(a+b)^2/(4H)$ in reverse order. Their difference $D=[2a^2-(a+b)^2]/(4H)$ vanishes on the real rays of slope $-1\pm\sqrt2$. On every rational input ray the integer numerator is nonzero, so $|D|\ge1/(4H)$. Write $(1+\sqrt2)^n=t_n+s_n\sqrt2$ and take $(a,b)=(s_n,t_n-s_n)$. The identity $t_n^2-2s_n^2=(-1)^n$ makes the coordinates coprime and gives equality for infinitely many inputs. Rational rays can thus bring these two readings arbitrarily close, while a bound on their coordinate height gives a computable lower bound on their separation. [Equal-energy sections and the height of a rational ray](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328525955)

Applying the same ternary translation to a pair of adjacent points preserves their fidelity. When an instrument samples only certain points along each route, equality of the records also depends on what it measures. `MODEL` Take a right isosceles triangle on the unit sphere with leg length $e$. Use the standard Hopf connection on the direct great-circle arc and on the two legs meeting at the right angle. Read two ordered axes at departure and halfway along each route's own length. Even with an unknown but fixed laboratory orientation, bilateral gate and initial fiber phase within each trial, the angle between its two attitudes is observable. It equals $\arcsin(\sin e/\sqrt2)$ on the direct arc and $e$ on the wall route. If a zero's Cayley angle sets $e$ and the observer knows its index, the gap between those angles sets the instrument's resolution scale. With the index hidden, an observation from one route must also be compared with observations from the other at different heights. [Clock convention and attainment on the spherical routes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296401941) · [Minimum angle in a finite catalogue](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-affine-references)

`ARGUED` How can we tell whether a second leg of equal length continues the first along the same oriented great circle? In the spherical metric on the unit $S^3$, write $r(u)=c+su$ with $c=\cos\theta$, $s=\sin\theta$, and $0<\theta<\pi/2$. Fix the known first unit imaginary axis $u$. Two great-circle steps by right multiplication visit $1,\ q_1=r(u),\ Q=q_1r(v)$ with $v\in S^2$. Each leg has length $\theta$, so both take the same time at a common constant speed. The continuation endpoint is $Q_*=q_1^2$. Since $[1,q_1,Q]=\bar q_1 Q=r(v)$ and both factors $r(u),r(v)$ have real part $c>0$, the heap condition $[1,q_1,Q]\sim_{\mathrm{ray}}q_1$ holds exactly when $v=u$. The pi-free constant-rate law for the planar Taiji S-arc compares the combined lengths of its two semicircles with the outer semicircle. See [`ORTHO//QUANTUM` §38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2).

Put $w=v-u$ and $z=\lVert w\rVert^2$, so $u\cdot w=-z/2$. Squaring the real parts of $Q$ and of the relative rotor $R=\bar Q_*Q=\overline{r(u)}r(v)$ gives the fidelities to the seed and to the continuation endpoint, respectively.

$$
\begin{aligned}
\kappa(1,Q)&=(c^2-s^2u\cdot v)^2,\\
\kappa(Q_*,Q)&=(c^2+s^2u\cdot v)^2=(1-s^2z/2)^2.
\end{aligned}
$$

A unit probe $p$ reads the signed Hopf direction $H_p(Q)=Qp\bar Q$. Write $h=\operatorname{Im}R=s(cw-su\times w)$. Conjugation preserves norms and $Rp-pR=2h\times p$, so the chord discrepancy from the continuation reading is $\Delta_p=\lVert H_p(Q)-H_p(Q_*)\rVert=2\lVert h\times p\rVert$. For any orthonormal probes $p_1,p_2$ in $u^\perp$, resolving $h$ along $p_1,p_2,u$ gives

$$
E=\Delta_{p_1}^2+\Delta_{p_2}^2=4\bigl(\lVert h\rVert^2+(u\cdot h)^2\bigr).
$$

For the $\theta=\pi/4$ steps above, $Q=(1+u)(1+v)/2$ and $Q_*=u$. The fidelities become $\kappa(1,Q)=z^2/16$ and $\kappa(Q_*,Q)=(1-z/4)^2$. Write $Ax=x-u\times x$, so $2h=Aw$. A single probe matches the reference exactly when $w=t b$ for $b=A^{-1}p$. Intersecting this line with $\lVert u+tb\rVert=1$ and using $u\cdot b=u\cdot p$ gives $t=0$ or $t=-2(u\cdot p)/\lVert b\rVert^2$. Every probe with $u\cdot p\ne0$ thus admits exactly one false match. At $p=u=\mathbf i$, the maximally separated choices $v=u$ and $v=-u$ end at $\mathbf i$ and $1$, yet both readings are $\mathbf i$.

For $p\perp u$, the discrepancy satisfies $\Delta_p=\lVert Aw\times p\rVert\ge\lvert u\cdot Aw\rvert=z/2$. Equality is attainable at every $0\le z\le4$. Take $u\cdot w=-z/2$ and choose the component of $w$ in $u^\perp$ along $A^{-1}p$ with length $\sqrt{z-z^2/4}$. Two orthonormal tangent probes give $E=\lVert Aw\rVert^2+(u\cdot w)^2=2\lVert v-u\rVert^2$, recovering the chord distance of the second axis from the first.

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="heap-equivalence-double-orthogonality" height="540"}
**Origin-Free Heap Equivalence ($\sim_\Omega$) and the First-vs-Second Orthogonality Spacetime Law (`heap-equivalence-double-orthogonality`).** Inside the projective quaternion rotation-vector ball (violet outer shell `κ = 0 · antipodes glued`, inner cyan shell $\kappa = 1/2$), the cyan first step carries $\mathbf{q}_0 = [1:0:0:0]$ to the amber current station $\mathbf{q}_1 = [1:r\mathbf{u}]$ ($\perp^1$ spatial slice at $r = 1$), and the magenta second step $\mathbf{q}_1 \to \mathbf{q}_2 = [\mathbf{q}_1, \mathbf{q}_0, \mathbf{q}_1]$ reaches the $\kappa = 0$ boundary $\mathbf{q}_2 = [0:\mathbf{u}]$ ($\perp^2$ full time beat), while the dashed violet arc and beads plot the heap-transported triple `[q₀, g, h]` preserving $\kappa$ (anchored by [@thm-ou-ch15-omega-axiom-free-anchors] and [@thm-ou-ch15-heap-orthogonality-taiji-anchors]).
:::

---

### What can a history of three cuts detect? {#ou-prime-octant-itinerary}

Use the three coordinate signs of an oriented direction as the observer's record. In the quarter-turn experiment of *Quantum Geometry* §30.6, the 24 cube rotations carry the seed $(1,1,1)$ to all eight body diagonals. Thus every open octant of §30.7 already has an address. The norm-five letter $q=1+2i$ sends the same seed to $(5,-7,1)/5$. The old diagonal $(1,-1,1)$ has the same signs. Even the best squared normalised dot product with an old diagonal is only $169/225$. A finer angular reading detects a missing direction after the eight occupancy bits have saturated. [§30.6](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` Repeat the same letter and record one octant per step. It fixes $x>0$ and multiplies $y+iz$ by $z_0=(-3+4i)/5$ on each step. Set $z_0=e^{2\pi i\beta}$ with $0<\beta<1$. If $z_0$ were a root of unity, $z_0+z_0^{-1}=-6/5$ would be a rational algebraic integer. Thus the angle is irrational in turns. Its orbit visits the four available octants with frequency $1/4$ each. At length $k$ there are exactly $4k$ different consecutive records. Their boundaries on the angle circle are $j/4-r\beta$ for $0\le j<4$ and $0\le r<k$. These $4k$ points are distinct. Each word is the intersection of translated quarter arcs, connected inside its first quarter, and the dense orbit visits every open component. The seed angle $1/8$ misses their boundaries. This concerns repetition of one specified gate.

A spin lift carries another observable. In the §30.8 double-cover experiment, $u=(1+i)/\sqrt2$ obeys $u^4=-1$ and $u^8=1$. Conjugation by $u^4$ fixes every spatial direction. No history of direction readings distinguishes a lift from its simultaneous negative. A signed reference gives opposite overlaps at the end of four and eight quarter turns. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)

The §30.9 inflation matrix sends $(S,M)$ to $(7S+6M,S+M)$. The limiting Mystic fraction among the two counted types is $4-\sqrt{15}$. A fixed rule outputting one symbol per step from a finite window of this prime-rotor octant history has frequency in $\tfrac14\mathbb Z+\beta\mathbb Z$, because each selected word occupies an interval with the endpoints above. Gelfond–Schneider makes $\beta$ transcendental: an algebraic irrational $2\beta$ would give a transcendental value $(-1)^{2\beta}=z_0$ on the branch $\log(-1)=i\pi$. Thus that frequency group contains no irrational algebraic number. This rules out that particular route to the Mystic fraction. Chair44's seven occupied unit cubes out of eight count spatial cells in a prototile. Its contact rules supply additional data about how tiles can meet. The deductions here use the stated gates and observation rule, independently of the frozen classical RH. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [Gelfond's proof](https://www.mathnet.ru/eng/im4924) · [Integer replay](https://github.com/the-omega-institute/trureturing-books/blob/f8d665c4bb202da05e50fa71dd6ce9386a6ff90e/books/omega-unification/replay/prime-octant-itinerary.py)

**Can prime powers supply the observed words?** Choose a logarithmic clock with period $T=\log(5)/\beta$. At starting scale $X$, set the angular origin on a quarter boundary. The phase at $x$ is $\log(x/X)/T$ in turns, so the scale change $x\mapsto5x$ advances one norm-five rotor step. Take one turn $(X,Xe^T]$, with each boundary assigned to the interval ending there. A length-$k$ word selects one initial phase interval of length $\ell$, or equivalently one scale interval $(a,b]$. The symbol history is read from that initial phase by the known rotation. Only its starting sample is drawn from the prime powers.

Give $n=p^j$ weight $\Lambda(n)/n=\log(p)/n$ and divide the mass of the interval by $T$. The continuous comparison $dx/x$ assigns it mass $\ell$. The [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the input to the [frozen Chebyshev bound](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le). Write $C=7/8$ and $f(X)=\log^2(X)/\sqrt X$. For $X\ge5000$, integration by parts against $E(x)=\psi(x)-x$ gives
$$
\left|\frac1T\sum_{a<n\le b}\frac{\Lambda(n)}n-\ell\right|
\le C f(X)\left(\frac2T+\ell\right).
$$
Indeed the two endpoints contribute at most $2Cf(X)$ before division by $T$, and the integral of $|E(x)|/x^2$ contributes at most $Cf(X)\log(b/a)$. The bound holds for each word at every length. To obtain probability frequencies, divide the measured masses by their measured total.

`ARGUED / CERT` Each word has an arithmetic sample whenever $b-a>C(\sqrt a\log^2a+\sqrt b\log^2b)$ for its two endpoints. At $X=10^{12}$ this test covers all **1908 words of length 477**. At length 478 one interval exceeds the resolving power of this estimate. At smaller scales an exact sieve can decide the contents. At $X=5000$ all 368 words of length 92 occur in the 39578 prime-power samples. At length 93 exactly one word is absent: the integers in its interval are 7130 through 7147. At $X=10000$ the first absent word has length 330. The measured probability law at length 329 has total variation $0.05313862$ from geometric interval length. The logarithmic clock is the model choice. The large-scale coverage guarantee uses the frozen arithmetic bounds, and the finite occupancies follow from the sieve. [Interval and sieve replay](https://github.com/the-omega-institute/trureturing-books/blob/547f6096b24559f7070254507fdd370d910d9973/books/omega-unification/replay/prime-octant-log-clock.py)

To detect a prime in $(a,b]$, subtract an allowance for higher prime powers from the same lower bound. For each $j\ge2$, at most $1+(b-a)/(j\sqrt a)$ positive integers $m$ satisfy $a<m^j\le b$, and each prime base contributes at most $(\log b)/j$. Summing up to $\lfloor\log b/\log 2\rfloor$ and using $\sum_{j\ge2}1/j^2<1$ gives the following allowance for the Chebyshev increment:
$$
(\log b)\left(\frac{b-a}{\sqrt a}+\log\frac{\log b}{\log 2}\right).
$$
At $X=10^{12}$ the remaining prime weight $\sum_{a<p\le b}\log p$ exceeds $267496534$ in each of the 1908 intervals. Every word therefore has a prime starting point. At length 478, 1911 intervals still pass this prime test. The remaining interval contains $1960285590217$, whose primality is verified by trial division through its square root. Thus all 1912 words have a prime starting point. The finite sieve shows where the two kinds of coverage part company. At $X=5000$ the first word containing a higher prime power and no prime has length 457. Its interval contains the integers 6230 through 6245, with $79^2$ as its only prime power. At $X=10000$ the first such word has length 335 and contains the integers 12166 through 12196, with $23^3$ as its only prime power. [Prime and higher-power replay](https://github.com/the-omega-institute/trureturing-books/blob/a4737ddafe1a14fa7c632b26b9c39a61a9ba271f/books/omega-unification/replay/prime-octant-log-clock.py)

## 15.5.3 The 3D True Taiji Clifford–Hopf Manifold and the 64 = 8 + 24 + 32 Bilateral Mod-4 Gate Split {#sec-ou-ch15-5-3}

Embedding this orthogonality ladder into four-coordinate homogeneous ternions $[w : x : y : z] \in \mathbb{T}_3(\mathbb{Q})$ (see companion volume [`ORTHO//QUANTUM` §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)), the rational spinor-plane fidelity partition
$$
\kappa_+(q) \;=\; \frac{w^2 + x^2}{w^2 + x^2 + y^2 + z^2}, \qquad \kappa_-(q) \;=\; \frac{y^2 + z^2}{w^2 + x^2 + y^2 + z^2}, \qquad \kappa_+(q) + \kappa_-(q) \;\equiv\; \mathbf{1}
$$
stands the 3D *Taiji* manifold upright (`manual derivation` + `LEAN ✓`, with its structural parallel to 3D mutually unbiased basis collision purity $\sum_{b} p_b^2 = 1 + \operatorname{tr}\rho^2$ noted in Item 3 of [@rem-ou-ch15-robin-os-alpoge-boundaries], `Literature`): the `1/2` self-dual cut $\kappa_+ = \kappa_- = \frac{1}{2}$ ($w^2 + x^2 = y^2 + z^2$) is the corner-free **Clifford torus** $\mathcal{T}_{\mathrm{Clifford}} \cong S^1 \times S^1 \subset S^3$ splitting $S^3$ into congruent solid tori; their core spines $C_+ = \{\kappa_+ = 1\}$ and $C_- = \{\kappa_- = 1\}$ (mapped to antipodal Hopf poles by [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)) form a **Hopf link** of linking number $\mathrm{Lk} = +1$ whose cross-section punctures the dual fish-eyes; and the double-semicircle **Taiji S-arc** centered at rational ternary landmarks $\frac{1}{4}$ and $\frac{3}{4}$ preserves total arc length without $\pi$ via Euclidean homothety $\frac{1}{2} + \frac{1}{2} \equiv 1$, sharing vertical unit tangent $(0, -1)$ with zero corner crease at $u = \frac{1}{2}$ (loop cancellation anchored by [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)).

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="taiji-clifford-hopf-s-arc" height="540"}
**3D True *Taiji* Clifford–Hopf Manifold, Three-Beat Return, and Pi-Free S-Arc (`taiji-clifford-hopf-s-arc`).** Under stereographic 3D projection, the cut-open violet $\kappa_+ = \kappa_- = 1/2$ Clifford torus reveals the cyan *Yang* cross-section $V_+$ and circular spine $C_+$, the magenta *Yin* halo $V_-$ and vertical spine $C_-$ ($\mathrm{Lk} = +1$), and the violet trigram nodes with their three-beat orbit $1 \to \mathbf{h} \to \mathbf{h}^2 \to \mathbf{h}^3 = (-8, 0, 0, 0) \sim 1$; the base planar *Taiji* pairs cyan/magenta halves and the zero-crease S-arc through `u = 1/2` as the amber current-beat handle or bottom rail drives the orbit and the cyan S-arc / violet outer-circle runners in lockstep (anchored by [@thm-ou-ch15-omega-axiom-free-anchors] and [@thm-ou-ch15-heap-orthogonality-taiji-anchors]).
:::

Inside $\mathbb{Z}^4$, removing the four axial units from the twelve projective representatives of [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) leaves the **$8$ primitive octant trigram rotors** $\mathbf{h}_a = 1 + \mathbf{v}_a = (1, \epsilon_{a,1}, \epsilon_{a,2}, \epsilon_{a,3}) \in \mathbb{Z}^4$ indexed by $\mathbf{v}_a = (\epsilon_{a,1}, \epsilon_{a,2}, \epsilon_{a,3}) \in \{-1, +1\}^3$ ($\lVert\mathbf{v}_a\rVert^2 = 3$, $a \in \{0, 1, \dots, 7\}$): every trigram has squared norm $\lVert\mathbf{h}_a\rVert^2 = 1 + 3 = \mathbf{4 = 2^2}$, sits simultaneously on the Clifford torus $\kappa_+(\mathbf{h}_a) = \kappa_-(\mathbf{h}_a) = \mathbf{\frac{1}{2}}$ and fish-eye shell $\kappa(\mathbf{1}, \mathbf{h}_a) = \mathbf{\frac{1}{4}}$, and returns projectively in three beats via $\mathbf{h}_a^3 = (1 + \mathbf{v}_a)^3 = (-8, 0, 0, 0) \sim [1:0:0:0]$ (corresponding to the signed six-beat spinor orbit [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)).

Coupling the left inner memory-core rotor $\mathbf{L}_a = 1 + \mathbf{v}_a$ with the right conjugated outer horizon rotor $\bar{\mathbf{R}}_b = 1 - \mathbf{v}_b$ (all $64$ operators pairwise distinct by [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff) since scalar part $+1 > 0$, with noncommutative word-order sensitivity witnessed by [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)) defines the **$8 \times 8 = 64$ bilateral $\Omega\text{-FRACTRAN}$ mod-$4$ divisibility gates** (`manual derivation` / `NUM`):
$$
\mathcal{G}_{a, b}(\mathbf{\Psi}) \;:=\; \frac{\mathbf{L}_a \cdot \mathbf{\Psi} \cdot \bar{\mathbf{R}}_b}{4}, \qquad (a, b) \in \{0,\dots,7\} \times \{0,\dots,7\}.
$$
Let $d_H(a, b) := \frac{1}{2}\sum_{k=1}^3 \lvert\epsilon_{a,k} - \epsilon_{b,k}\rvert \in \{0, 1, 2, 3\}$ be the three-line Hamming distance, so $\mathbf{v}_a \cdot \mathbf{v}_b = 3 - 2 d_H(a, b)$. Using the pure-imaginary quaternion product $\mathbf{v}_a \mathbf{v}_b = -(\mathbf{v}_a \cdot \mathbf{v}_b) + \mathbf{v}_a \times \mathbf{v}_b$, a six-line elementary vector-cross-product expansion evaluates $\mathbf{L}_a \bar{\mathbf{R}}_b \in \mathbb{Z}^4$ on the seed state $\mathbf{\Psi} = \mathbf{1} = (1, 0, 0, 0)$ completely:
$$
\begin{aligned}
\mathbf{L}_a \bar{\mathbf{R}}_b
&= (1 + \mathbf{v}_a)(1 - \mathbf{v}_b) \;=\; 1 + \mathbf{v}_a - \mathbf{v}_b - \mathbf{v}_a \mathbf{v}_b \\
&= \bigl(1 + \mathbf{v}_a \cdot \mathbf{v}_b\bigr) \;+\; (\mathbf{v}_a - \mathbf{v}_b) \;-\; (\mathbf{v}_a \times \mathbf{v}_b) \\
&= \bigl(4 - 2 d_H(a, b)\bigr) \;+\; (\mathbf{v}_a - \mathbf{v}_b) \;-\; (\mathbf{v}_a \times \mathbf{v}_b) \;\in\; \mathbb{Z}^4.
\end{aligned}
$$
Testing the $\Omega\text{-FRACTRAN}$ zero-remainder mod-$4$ gate $\mathbf{L}_a \bar{\mathbf{R}}_b \equiv \mathbf{0} \pmod 4$ (step semantics anchored by [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)) splits the $64$ hexagrams without free parameters into **`32` integral bosonic gates $+$ `32` half-integral fermionic spinor gates** (`8 + 24 + 32 = 64`):

- **When $d_H(a, b) = 0$ ($\mathbf{v}_b = \mathbf{v}_a$, $8 \times \binom{3}{0} = 8$ pure doubled hexagrams)**: Scalar part $4 - 0 = 4$ and imaginary part $\mathbf{v}_a - \mathbf{v}_a - \mathbf{v}_a \times \mathbf{v}_a = \mathbf{0}$ give $\mathbf{L}_a \bar{\mathbf{R}}_a = (4, 0, 0, 0) \equiv \mathbf{0} \pmod 4$, passing in one beat to $\mathcal{G}_{a,a}(\mathbf{1}) = (1, 0, 0, 0) \in \mathbb{Z}^4$ ($\kappa = 1$).
- **When $d_H(a, b) = 2$ (two flipped lines and one shared line, $8 \times \binom{3}{2} = 24$ double-flip even hexagrams)**: Scalar part $4 - 4 = 0$; if line $1$ is shared ($\epsilon_{b,1} = \epsilon_{a,1}$) while lines $2, 3$ flip ($\epsilon_{b,2} = -\epsilon_{a,2},\; \epsilon_{b,3} = -\epsilon_{a,3}$), then $\mathbf{v}_a - \mathbf{v}_b = (0,\, 2\epsilon_{a,2},\, 2\epsilon_{a,3})$ and $\mathbf{v}_a \times \mathbf{v}_b = (0,\, 2\epsilon_{a,1}\epsilon_{a,3},\, -2\epsilon_{a,1}\epsilon_{a,2})$! Because $\epsilon_{a,k} \in \{\pm 1\}$, subtracting cancels one flipped coordinate to $2 - 2 = 0$ and doubles the other to $\pm 4$, so $\mathbf{L}_a \bar{\mathbf{R}}_b \in \{(0, \pm 4, 0, 0),\, (0, 0, \pm 4, 0),\, (0, 0, 0, \pm 4)\} \equiv \mathbf{0} \pmod 4$, passing in one beat $4$-to-$1$ onto the six axial poles $\mathcal{G}_{a,b}(\mathbf{1}) \in \{\pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\} \subset \mathbb{Z}^4$. These endpoints have zero overlap with the seed, $\kappa(1,Q)=0$. The two factor axes have dot product $1/3$ here. Only the triple flip ($d_H=3$) repeats the first oriented axis.
- **When $d_H(a, b) \in \{1, 3\}$ ($24$ single-flip $+$ $8$ antipodal complement $= 32$ odd-flip hexagrams)**: Scalar part $4 - 2 d_H \in \{+2, -2\} \equiv 2 \pmod 4$ and all three imaginary components equal $\pm 2 \equiv 2 \pmod 4$ (for $d_H = 1$, the two unflipped axes contribute $0$ to $\mathbf{v}_a - \mathbf{v}_b$ and $\pm 2$ to $\mathbf{v}_a \times \mathbf{v}_b$ while the flipped axis contributes $\pm 2$ and $0$; for $d_H = 3$, $\mathbf{v}_b = -\mathbf{v}_a \implies \mathbf{v}_a \times \mathbf{v}_b = \mathbf{0}$ and $\mathbf{v}_a - \mathbf{v}_b = 2\mathbf{v}_a$), leaving mod-$4$ remainder $2$ in every coordinate and blocking single-beat integer division on the half-integral spinor shell $\mathcal{G}_{a,b}(\mathbf{1}) = (\pm\frac{1}{2}, \pm\frac{1}{2}, \pm\frac{1}{2}, \pm\frac{1}{2}) \notin \mathbb{Z}^4$ ($\kappa = \frac{1}{4}$). For the hand calculation, start from the unit seed $1$ and allow rational intermediate states. Both normalized factors belong to the Hurwitz unit group $2T$, so every step stays in that group. Its integral units form $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. Write $c:2T\to 2T/Q_8\cong\mathbb Z/3\mathbb Z$ for the quotient map, with $u_a=\mathbf L_a/2$ and $u_b=\mathbf R_b/2$. Each step gives $c(\mathcal G_{a,b}(X))=c(X)+c(u_a)-c(u_b)$. Since $2T\cap\mathbb Z^4=Q_8$, the output after exactly two odd gates is integral precisely when the two increments cancel. Swapping the trigrams negates the increment, so each nonzero increment occurs for $16$ of the $32$ odd gates. Of the $32^2=1{,}024$ ordered odd pairs, $512$ satisfy this condition, including all $32$ mirror pairs $\mathcal G_{b,a}\circ\mathcal G_{a,b}$. A first return can also occur on the third step. For example, put $u=(1+i+j+k)/2$ and take $u_a=u$ and $u_b=\bar u$ ($\mathbf v_b=-\mathbf v_a$). From $1$ the gate $G(X)=uXu$ gives $(-1+i+j+k)/2$, then $(-1-i-j-k)/2$, then $1$. A divisibility check at every step rejects this path at its first step.

`ARGUED` At the unit seed, $Q=\mathcal G_{a,b}(1)=(\mathbf L_a/2)(\bar{\mathbf R}_b/2)$. In the comparison of §15.5.2 the axes are $u=\mathbf v_a/\sqrt3$ and $v=-\mathbf v_b/\sqrt3$. Each factor has spherical step length $\theta=\pi/3$, and the continuation reference is $Q_*=(\mathbf L_a/2)^2$. Thus $u\cdot v=2d_H/3-1$ and $z=4(1-d_H/3)$. Substituting $c=1/2$, $s^2=3/4$ and $u\cdot w=-z/2$ into the expression for $E$ gives $E=3z-3z^2/8$. Every orthonormal probe pair in the tangent plane of the known first axis distinguishes the four Hamming classes by this sum. Gates in one class can share an endpoint, as all eight doubled hexagrams return to $1$. These readings use the product of the factors at seed $1$. A physical path and clock for a compiled gate would require a separate specification.

| $d_H$ (hexagram) | Gates | $4Q\bmod 4$ | One-beat output $Q$ | $\kappa(1,Q)$ | $\kappa(Q_*,Q)$ | $E$ | Endpoint (`MODEL`) |
| :--- | ---: | :---: | :--- | :---: | :---: | :---: | :--- |
| $0$ (doubled) | $8$ | $(0,0,0,0)$ | Pass, $1$ | $1$ | $1/4$ | $6$ | `0`-grade identity stabilizer |
| $1$ (single flip) | $24$ | $(2,2,2,2)$ | Remainder $2$, half-integral | $1/4$ | $0$ | $16/3$ | `1/2`-grade half-spinor shell |
| $2$ (double flip) | $24$ | $(0,0,0,0)$ | Pass, six axial poles | $0$ | $1/4$ | $10/3$ | Zero overlap with the seed |
| $3$ (triple flip) | $8$ | $(2,2,2,2)$ | Remainder $2$, half-integral | $1/4$ | $1$ | $0$ | Continuation of the first oriented step, $Q=Q_*$ |

**Relative readings on the two address parities (`ARGUED`).** The table divides the same gate space into two sets of $32$ addresses. What can readings on just one set of labeled addresses reveal about a fixed positive integer $n$? In the order $p=2,3,5,7,11,13$, assign the first three primes to the left trigram and the last three to the right. Encode a positive sign as $1$ and a negative sign as $0$ on both sides, writing the six bits as $x_p$. The address is then $d=\prod_p p^{x_p}\mid P$, with $P=30030$. Since $\sum_p x_p\equiv d_H(a,b)\pmod 2$, at the identity seed $q_0=1$ the even addresses pass the one-step mod-four divisibility test and the odd addresses have four strictly half-integral output coordinates. Attach the arithmetic reading $v_d(n)=F(nd)$ to each label, where $F(k)=\sigma_1(k)/k$ and $\sigma_1$ is the sum of positive divisors. Strict divisibility retains the even addresses. One can also deliberately take the arithmetic readings on the odd labels.

Write $e_p=\operatorname{ord}_p(n)$ for the exponent of $p$ in $n$. By multiplicativity of the divisor sum, six ratios $r_p(e_p)$ determine all readings relative to address $1$.

$$
r_p(e)=1+\frac{p-1}{p(p^{e+1}-1)},\qquad
\frac{v_d(n)}{v_1(n)}=\prod_{p\mid d}r_p(e_p).
$$

Since $r_p(e)$ is strictly decreasing, the full set of exact readings determines the six exponents even with an unknown common positive gain. Information about the other prime factors is absorbed into the scale. For example, the readings at backgrounds $n=17,19$ have ratio $171/170$ at every address and coincide after normalization. [Written derivation of the ratios and finite-precision criterion](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306281241)

Suppose a report satisfies $\log y_d=\log v_d(n)+c+\eta_d$, where $c$ is the unknown common log gain for that measurement and $|\eta_d|\le\varepsilon$. How can we compare two candidates $n,n'$? For their exponent vectors $e,e'$, put $s_p=\log(r_p(e_p)/r_p(e'_p))$, $L=\sum_p|s_p|$, $a_*=\min_p|s_p|$, and $j=\#\{p:s_p>0\}$. The range of the log differences across all addresses is $L$. On the addresses whose bit sum is $b\bmod 2$ ($b=0,1$), it is

$$
W_b=
\begin{cases}
L,&b\equiv j\pmod 2,\\
L-2a_*,&b\not\equiv j\pmod 2.
\end{cases}
$$

Indeed, the log differences are a common constant plus the subset sums of the $s_p$. The address taking all positive terms and its complement attain the maximum and minimum, respectively. Both have the same parity because there are six bits. In the other parity, flipping a bit with the smallest absolute difference gives each extremum. If a difference vanishes, that bit can be flipped at no cost. Each candidate can have its own gain. Centering minimizes the maximum absolute difference, leaving half the range. Each candidate's errors can close up to $\varepsilon$ of the difference at each address, so a common report exists exactly when $W_b\le4\varepsilon$ (use $L$ for the full set). When this holds, take the coordinatewise midpoint after centering. Thus separation for every allowed error requires $4\varepsilon<W_b$. Both $W_b$ and $\varepsilon$ are dimensionless natural-log quantities. The latter is the error budget per address and corresponds to multiplicative error factors in $[\exp(-\varepsilon),\exp(\varepsilon)]$.

Suppose all exponents satisfy $0\le e_p\le E$ for a known integer $E\ge1$, and set

$$
g=\min_{p\mid P,\,0\le k<E}\log\frac{r_p(k)}{r_p(k+1)}.
$$

With just the even set, just the odd set, or all addresses, the necessary and sufficient condition for unique recovery of the six exponents for every background is the same, $4\varepsilon<g$. If two distinct exponent vectors agree in one coordinate, both ranges are $L\ge g$. If all six differ, $L-2a_*\ge4a_*\ge4g$. Changing only an adjacent exponent at the minimum gap $g$ yields a common report at equality. For $E=2$, the threshold is $\exp(4\varepsilon)<33489/33320$. The backgrounds $13$ and $169$ already admit ambiguity at equality. Thus with exact readings either parity identifies exactly the six exponents. With no common upper bound on the exponents, $r_p(e)\to1$, so any positive error budget allows ambiguity.

For a comparison of individual pairs, take $\exp(4\varepsilon)=5/2$. For backgrounds $25025$ and $12$, $(\exp W_0,\exp W_1)$ is approximately $(2.675,2.332)$, and only the even set guarantees separation. For $7007$ and $90$, the corresponding values are approximately $(2.237,2.566)$, and only the odd set guarantees separation. The full set guarantees separation for both pairs, and all six exponents are at most $2$. This budget exceeds the uniform threshold for $E=2$, yet each pair still has a parity that guarantees separation. [Parity range formula and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306708557)

`ARGUED` Now let a zero select a gate from the table. Which continuations does the seed fidelity miss? Fix a known unit quaternion seed $X$ before sampling a nontrivial zero with $0<\gamma\le T$, giving equal weight to each occurrence counted with analytic multiplicity. Chapter 3 uses the frozen classical Riemann Hypothesis theorem [@thm-ou-ch03-imported-rh] to place these zeros at $1/2+i\gamma$ in the word law. At depth $d=1$, set $s_p=+1$ when $\cos(\gamma\log p)\ge0$ and $s_p=-1$ otherwise. The left and right trigrams have sign vectors $\mathbf v_a=(s_2,s_3,s_5)$ and $\mathbf v_b=(s_7,s_{11},s_{13})$. In the range $\log T\ge C2^d$ of the word estimate, each address has probability $(1+O(1/\log T))/64$, uniformly in the address. The zero selects the address. Given the seed and address, geometry determines the arcs and their fidelities. [Chapter 3, individual six-prime word frequencies](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

At $X=1$, write $h=d_H(a,b)$ and $r_a=(1+\mathbf v_a)/2$. The apparatus uses the first left label $a$ to set the continuation reference $Q_*=r_a^2$. The decoder receives only the specified squared fidelities, optionally together with $a$. For each $a$, exactly $\binom{3}{h}$ right labels lie at distance $h$, giving $8,24,24,8$ addresses in the four rows. With just the seed fidelity $\kappa(1,Q)$, readings $1$ and $0$ identify $h=0$ and $h=2$ respectively. A reading of $1/4$ can mean $h=1$ or $h=3$, and only $h=3$ continues the first arc. For each $a$ the two explanations have three addresses and one address respectively. The uniform estimate makes the combined mass of the three strictly larger for all sufficiently large $T$. Thus with exact readings and equal cost per error, the optimal decoder chooses $h=1$ on this overlap. With or without the left label, the Bayes error for either four-way classification or binary continuation is exactly $\Pr_T(h=3)=1/8+O(1/\log T)$.

Suppose each reported fidelity has deterministic absolute error at most $\varepsilon$. In the maximum norm the closest two rows of the table are $1/4$ apart, so choosing the nearest fidelity pair recovers $h$ whenever $\varepsilon<1/8$. At equality, $h=1,2$ can both report $(1/8,1/8)$. For binary continuation, the reading of $\kappa(Q_*,Q)$ alone suffices. Its true value is $1$ for continuation and at most $1/4$ otherwise, so a report above $5/8$ identifies continuation whenever $\varepsilon<3/8$. At equality, $h=2,3$ can both report $(1/8,5/8)$. Each ambiguity occurs with the same left label, so both bounds are sharp even for a decoder given the pair and $a$.

For any fixed unit seed $X$, translate the two arcs $X\to r_aX\to r_aX\bar r_b$ by right multiplication by $\bar X$. The first factor is $r_a$ and the second is $X\bar r_b\bar X$. Both have real part $1/2$, so the second arc continues the first with the same orientation exactly when $X\mathbf v_b\bar X=-\mathbf v_a$. Each body diagonal carried to a cube body diagonal contributes two addresses, one for each oriented endpoint. If two diagonals match, choose a vertex on each to form a directed edge. Their images also form a directed edge. The 24 proper cube rotations send one directed edge to all 24, since the images of its two noncollinear vertex vectors determine a rotation uniquely. The rotation in question therefore preserves the cube and matches all four diagonals. The identity gives eight addresses, and a sufficiently small nonzero rotation about a body diagonal gives two. For each prescribed address the qualifying seeds form a Hopf fibre circle. Their finite union has Haar measure zero, so an independent Haar seed gives continuation probability zero.

For fixed $X$, summing the address law over the $k(X)$ qualifying labels gives $\Pr_T(\text{continuation}\mid X)=k(X)(1+O(1/\log T))/64$. The probability is exactly zero when no labels qualify. Its leading term is $1/32$ for two labels and $1/8$ for eight. Continuation here concerns oriented arcs in the round quaternion sphere. The physical path and duration of a compiled gate depend on its implementation.

`ARGUED` Fix the gate set and vary the input ray. Choose $a\in\mathbb Q^4\setminus\{0\}$ and write $N=\sum a_j^2$. In one registered frame, apply the $64$ gates to independently prepared copies of $a/\sqrt N$. Record the exact scalar intensity of each gate and erase the addresses, retaining multiplicities. For left and right unit rotors $l,r$, the probe line is spanned by $b=\bar l r$ and the intensity is $I=\langle a,b\rangle^2/N$. Each of the four coordinate axes occurs eight times and each of the eight half-integral probe lines occurs four times. Every nonzero reading gives the same rational square class $[I]=[N]$.

Along one imaginary coordinate direction, prepare the start $[1:0:0:0]$, half-step $[1:1:0:0]$ and second step $[0:1:0:0]$ separately and probe each with the full gate set. The start and the second step each give $24$ zeros, $32$ quarters and $8$ ones. The half-step gives $32$ zeros and $32$ halves. Complete reports from different norm square classes share at most $24$ entries, all zero. If the same damaged report fits both originals, at least $64-e-2t$ entries must match between them. If $e$ entries are erased and at most $t$ retained entries arbitrarily replaced, $e+2t<40$ guarantees unique recovery of the square class. At equality the half-step and second-step records can be changed into one common report. [Gate counts and construction of the common report](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322900336)

Suppose $N=pu^2$ for a prime $p$ and $0\ne u\in\mathbb Q$. In any nonzero intensity written in lowest terms, $p$ is the unique prime whose exponents in the numerator and denominator differ by an odd integer. For example, $v_7(1/28)=-1$. How many gates can read zero in this square class? The maximum is $32$ for $p=2$, $16$ for odd primes $p\equiv1,5\pmod8$, $8$ for $p\equiv3\pmod8$, and zero for $p\equiv7\pmod8$. In the last case, a rational orthogonal transformation carries any chosen probe direction to a coordinate axis. A zero intensity would give $A^2+B^2+C^2=pD^2$ after clearing denominators. If $D$ is even, reduction modulo four forces $A,B,C$ all even. After common factors have been removed, $D$ is odd and three squares would have to sum to seven modulo eight. Thus for this class the exact rational intensity of any one gate identifies $p$. [Bounds and extremal inputs in the other three cases](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322557257)

`ARGUED` When intensity measurements carry error, the preparation height affects prime discrimination. Choose an integer quaternion $a$ of squared length exactly $n\equiv7\pmod8$, and prepare $x=a/\sqrt n$. With $l,r$ among the eight unit trigram rotors, the ideal intensity of the normalized rotation against reference state $1$ is $I=\operatorname{Re}(lx\bar r)^2$. Any of the $64$ gate addresses may have been used. The report contains only an estimate of $I$. Over all inputs on this integer shell and all addresses, the possible ideal intensities are precisely $j^2/(4n)$ for $1\le j\le\lfloor2\sqrt n\rfloor$ with $8\nmid j$. An even index $j=2k$ uses a coordinate probe, so $n-k^2$ must be a sum of three integer squares. Its residue modulo eight is seven if $4\mid k$, and three or six otherwise. The three-square theorem permits precisely the last two residues here. For odd $j$, write $4n-j^2$ as a sum of three odd squares and choose signs on their roots so their sum with $j$ is divisible by four. In the order-four Hadamard matrix with all-positive first row and two sign changes in each other row, all four transformed entries are then divisible by four. Dividing by four gives an integer input with signed coordinate sum $j$, attaining the required intensity on a half-integral probe line.

If $n$ is known to be either $7$ or $23$, the closest intensities from the two classes are $1/28$ and $1/23$. With the address erased and absolute reporting error at most $\varepsilon$, the condition $\varepsilon<5/1288$ guarantees discrimination. At equality both classes can report the midpoint. If instead $n=pu^2$ for an unknown $p\in\{7,23\}$ and a positive odd integer $u$ of unbounded size, the minimum intensity $1/(4pu^2)$ can approach zero in each class, so there is no uniform positive error threshold. [Integer-shell spectrum and attaining inputs](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7323586544)

`ARGUED` How can one scalar reading tell whether the state has returned to the integer lattice at a given step? Start at $q_0=1$ and apply the normalized gate $q_n=u_{\alpha_n}q_{n-1}\overline{u_{\beta_n}}$ at each beat. Half-integral intermediate states are allowed, so the trajectory evolves in the group of unit Hurwitz quaternions. Fix a unit probe $v=(a,b,c)/D$ with integer $a,b,c,D$, $D>0$, $\gcd(a,b,c,D)=1$, and $a^2+b^2+c^2=D^2$. Regard $v$ as a pure imaginary quaternion. With $q=q_n$ the state after step $n$, measure at that step $x=v\cdot(qv\bar q)$, the dot product of the initial and rotated directions. Squares modulo four are zero or one, so $D$ is odd and exactly one of $a,b,c$ is odd. An integral unit acts by coordinate sign changes. Its numerator $D^2x$ is a signed sum of the three squares and is odd. A half-integral unit acts by a signed three-cycle. Its numerator is a signed sum of $ab,bc,ca$ and is even. The first odd numerator at a positive beat gives the first return to the integer lattice. An odd scaled numerator on the first beat counts as an immediate return. If all numerators in a finite record are even, the trajectory is still outside the lattice at its final beat. Taking the absolute value preserves parity. If the error in each scalar reading has magnitude strictly less than $1/(2D^2)$, multiplying the reading by the known $D^2$ and rounding to the nearest integer recovers the class.

Equality permits two different endpoints for infinitely many denominators. Choose $v=(t,t,t+1)/D$. Starting at $(s,D)=(1,1)$, iterate $(s,D)\mapsto(7s+12D,4s+7D)$ and put $t=(s-1)/3$. The recurrence preserves $s^2-3D^2=-2$ and $s\equiv1\pmod3$, giving $2t^2+(t+1)^2=D^2$. Set $u=(1+i+j+k)/2$. On the first beat the rotor labels $(u_{\alpha_1},u_{\beta_1})=(u,u)$ give $u\bar u=1$. The labels $(u,\bar u)$ give $uu=u^2$, which sends $(i,j,k)$ to $(k,i,j)$. Their readings are $1$ and $1-1/D^2$. The midpoint is compatible with either state. For example, $v=(6,6,7)/11$ gives $1$ and $120/121$. [Gate replay and error boundary](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7295939024)

`ARGUED / CERT` Identifying an entire gate word depends on which records the apparatus retains. Start from $P_0=(i-k)/\sqrt2$ and $Q_0=(1+j)/\sqrt2$ and apply the same three-beat word to both. Each address is a positive divisor of $30030$, with six divisibility bits specifying the signs of the left and right trigrams in order. Retain the true addresses of the first two beats, the projection of each preparation's Hopf axis $qi\bar q$ onto the oriented $ij$ screen after every beat, and the last address's bits for $2,7,13$. Also record the $i$ component of the final relative spinor $D=P_3^{-1}Q_3$ and whether it lies on the $k$ axis. The shared left factor cancels from the relative spinor, so each beat updates $D$ by conjugation with the right factor. The initial relative spinor is $-i$, and its direction stays on a signed coordinate axis.

Write the extra final reading as $R_{e,b}=e\cdot(P_3 b\bar P_3)$ with $e,b$ drawn from $i,j,k$. To enumerate the $64^3$ gate words, update the integer rotation columns along each fixed prefix and group their successors by the records above. This gives $131072$ singleton groups and $65536$ pairs. Each pair differs in exactly two extra coordinates, each by $2$ in absolute value. The coordinates are $(R_{i,k},R_{k,i})$, $(R_{i,k},R_{j,j})$, or $(R_{i,j},R_{k,k})$.

If the extra coordinates must be fixed before the trial and one exposure may be lost at a known position, every pair must differ in at least two slots. The first and third pairs of coordinates are disjoint, so at least four exposures are needed. Two readings each of $R_{i,k}$ and $R_{k,k}$ attain the bound. With the original records exact, every pair still has maximum coordinate difference $2$ after any one extra slot is lost, so the closed error half-width per reading must be strictly less than $1$. For example, $(1,1,1)$ and $(1,1,15)$ are separated in this design only by $R_{i,k}$. When one copy is lost, the midpoint of the remaining opposite readings is a common report at error half-width $1$. If the apparatus can choose the coordinate after receiving the original records, two copies of a coordinate that differs on the remaining pair suffice. This gives a resolution bound for the gate table and the specified observations. Chapter 3's sampling law governs how actual zeros select the words. Physical observations on equal-time routes still require a realization of the same repeatable preparations and labeled readings. [Integer calculation and table of differing coordinates](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7318491916)

### Return of a word and identification of its endpoint {#ou-native-gate-endpoint-observation}

`ARGUED` Choose a word of length $d$ under the Haar law of the six prime phases. Each complete word has probability $64^{-d}$. Starting from $g=h=1$, its successive gates multiply the left and right factors on the left by their respective trigrams from $\{(1\pm i\pm j\pm k)/2\}$. The accumulated factors $g,h$ are independent walks on the 24 Hurwitz units. Their signed pair sends an input quaternion to $F(x)=gx\bar h$. `NUM` Exact rational convolution gives positive mass to all 576 signed pairs at depth three. For $d\ge1$ the probability of a particular pair is $p_d(2\Re g)p_d(2\Re h)$, where

$$
 p_d(r)=\frac1{24}+b_r(-1/2)^d+c_r(1/2)^d+e_r(-1/4)^d .
$$

| $r$ | Number of units | $b_r$ | $c_r$ | $e_r$ |
|---:|---:|---:|---:|---:|
| $-2$ | 1 | $1/12$ | $-1/6$ | $-1/3$ |
| $-1$ | 8 | $-1/24$ | $-1/12$ | $1/12$ |
| $0$ | 6 | $1/12$ | $0$ | $0$ |
| $1$ | 8 | $-1/24$ | $1/12$ | $-1/12$ |
| $2$ | 1 | $1/12$ | $1/6$ | $1/3$ |

`ARGUED` The probability of returning at step $d$ to the signed identity pair is $p_d(2)^2$. For the identity linear transformation it is $p_d(2)^2+p_d(-2)^2$. Indeed, evaluating $F$ at $1$ gives $g=h$, and identity at every input forces $g$ to lie in the centre $\{1,-1\}$. For identity on unoriented quaternion rays the probability is $(p_d(2)+p_d(-2))^2$. An orthogonal map preserving every line is a scalar sign. The twelve native rays already distinguish all 144 induced ray maps, as the response-matrix certificate below verifies. These probabilities count return at the specified step, including words that returned earlier.

`NUM` With $s=2^{-d}$, at depths $d\ge3$ the total-variation distances from uniform on the 288 linear maps and on the 144 ray maps are both $\frac89s-(-1)^d\frac49s^2$. For the 576 signed pairs the distance is $\frac{209}{144}s+\frac{71}{144}s^2-\frac{23}{18}s^3+\frac13s^4$ at even depths $d\ge4$, and $\frac{209}{144}s-\frac{35}{144}s^2-\frac{29}{18}s^3-\frac13s^4$ at odd depths $d\ge5$. To obtain the table, let $P$ be convolution by the uniform measure on the eight trigrams and $\mu_1$ the one-step law. Exact rational convolution on the 24 units gives $(P-I)(P+I/2)(P-I/2)(P+I/4)\mu_1=0$. Projecting onto these four distinct roots gives the displayed coefficients (`ARGUED`). Summing pair probabilities over central signs gives the two visible distributions. For each parity the deviation of an orbit mass from its uniform value is a polynomial of degree at most four in $s$. Exact rational checks show that its Bernstein coefficients have one weak sign on $[0,1/16]$ for even depths or $[0,1/32]$ for odd depths. Summing the resulting absolute deviations and dividing by two gives the formula for those depths. At depth three, direct convolution gives $17/144$ for both the linear and ray maps and $6481/36864$ for the signed pairs. [Exact convolution, sign orbits and Bernstein coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298808639)

`ARGUED` Under Chapter 3's sharp-cutoff sampling law, draw one ordinate $\gamma$ of a nontrivial zeta zero with $0<\gamma\le T$, giving equal weight to each occurrence counted with analytic multiplicity. Use this same $\gamma$ to form the six prime phases and successively double those phases to obtain the word. For a sufficiently large fixed $C$ and $\log T\ge C2^d$, Chapter 3 gives relative error $O(2^d/\log T)$ from the Haar probability, uniformly in the word and depth, using the frozen RH theorem as its critical-line input. Summing over all words with endpoint in any nonempty attainable set gives the same relative error for its probability. The resulting endpoint law is within $O(2^d/\log T)$ in total variation of the Haar endpoint law. Taking $d=\lfloor\tfrac12\log_2\log T\rfloor$ gives distance $O((\log T)^{-1/2})$ from uniform under each of the three endpoint conventions. [@thm-ou-ch03-imported-rh] · [Individual word frequencies under the sharp cutoff](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

`ARGUED` The same zero sampling law bounds the probability that a single endpoint measurement misses a norm prime. Fix a rational homogeneous input $a$ with $N=\sum a_j^2=pr^2$, where $p$ is prime and $0\ne r\in\mathbb Q$. Apply a word of depth $d\ge1$ with left and right unit rotors $g,h$ to $a/\sqrt N$. By the preceding criterion for a nonzero intensity, the endpoint loses its prime label exactly when $I=\operatorname{Re}(ga\bar h)^2/N=0$. Write $\delta=4^{-d}$. Under the Haar law the unoriented probe line $[\bar gh]$ has weight $(1+2\delta)/12$ on each of the four coordinate axes and $(1-\delta)/12$ on each of the eight half-integral directions. Using the [one-sided rotor convolution](https://github.com/the-omega-institute/trureturing-books/blob/f48cfbdc4b38e06fe89ad5562a98a16f3e22cc2c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3), sum these weights over the coordinate axes and half-integral lines that give zero. At $d=1$ their respective weights are $8/64$ and $4/64$ per line, recovering the single-gate counts above. Maximized over inputs in the given norm square class, the probability of a zero reading is $1/2$ for $p=2$, $(1+2\delta)/6$ for $p\equiv1,5\bmod8$, $(1+2\delta)/12$ for $p\equiv3\bmod8$, and zero for $p\equiv7\bmod8$. Summing the individual-word estimate above over the zero words for each input gives a relative correction $O(2^d/\log T)$ to each of the first three maxima in the same height range. In the last class a single exact rational intensity reading identifies $p$ for every gate word. [Direction convolution, extremal inputs and word counts](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322894023)

`ARGUED` At the same depth, the coordinate start $q_0$ and the endpoint $q_2$ after two half-steps have the same marginal Haar intensity law. Retaining paired readings recovers the fidelity from the means at two adjacent depths. Choose two real unit spinors $x,y$. Prepare both afresh for each trial, apply the same hidden normalized bilateral gate word drawn under the six-prime phase Haar law above, and measure both intensities against the fixed reference state $1$. At depth $d\ge1$, write $\kappa=(x\cdot y)^2$, $E_d=\mathbb E[(I_x-I_y)^2]$, $D=xx^t-yy^t$ and $K=\sum_i D_{ii}^2$. For probe line $b$ the intensity difference is $b^tDb$, and $\operatorname{tr}D=0$. The four coordinate probe lines contribute $K$ to the unweighted sum of squared differences. Averaging sign products on the eight half-integral lines cancels the mixed terms, so the unweighted total over all twelve lines is $\operatorname{tr}(D^2)=2(1-\kappa)$. Inserting the word weights of the two families gives

$$
 E_d=\frac{1-4^{-d}}6(1-\kappa)+\frac{4^{-d}}4K,\qquad
 \kappa=1-2(4E_{d+1}-E_d).
$$

The two depths may be sampled independently. Within each trial the two inputs share one word. Absolute errors of at most $\varepsilon$ in each mean give an error of at most $10\varepsilon$ in the recovered fidelity. For the coordinate arc in §15.5.2, comparing the start to the endpoints after one and two half-steps gives $1/2$ and $0$, respectively. With a single gate, the start and the second endpoint give different exact intensities with probability $1/4$. The first and second endpoints do so with probability $3/4$. [Probability of separation with a shared word](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7324647437) · [Fidelity from two depths](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7324678178) Positive zero $89$ also gives a timing tolerance for smoothed gate selection. With fixed exposure marginals, the critical radius depends on the joint law of the two exposure offsets. See the [timing calibration of the prime window](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-gate-exposure-bias).

`ARGUED / CERT` In a finite zero window one can balance the signs of the trace-zero gates while preserving the distribution on projective endpoints. For this experiment take the first twelve primes and at one ordinate $\gamma$ split $\operatorname{sgn}\cos(\gamma\log p)$ into trigrams for $L_1,R_1,L_2,R_2$. The frozen classical RH gives the normalized phase $p^{\rho-1/2}=e^{i\gamma\log p}$. The two-beat endpoint is $T(x)=(L_2L_1)x\overline{R_2R_1}$. Trace zero means that at least one factor is purely imaginary. Reversing and conjugating the two rotors on that side sends $T$ to $-T$ within the native address set. Integer enumeration gives 63 such pairs. Both signs occur for 47 pairs among the first 512 actual zeros and for 62 through zero 1709. Zero 1710 first completes the support, and the cutoff can be $2208$. Strictly positive weights cannot balance a pair represented on only one side.

Set $N=1710$. If the two sides occur $a,b$ times, give their samples weights $(a+b)/(2Na)$ and $(a+b)/(2Nb)$ respectively. Leave every other sample at $1/N$. The pair retains total mass $(a+b)/N$, divided equally between the two signs. By the triangle inequality, the sum of the absolute changes in the two side masses is at least $|a-b|/N$. These weights attain equality on every pair and give minimum total variation $151/1710$. The last pair has counts $1$ and $11$, forcing the ratio of the largest to the smallest weight to be at least $11$. The same weights attain that bound. Mass moves only within central sign pairs, so Hopf readings at a fixed input and other sign-even observations keep their original distribution. The weights are fitted to the actual catalogue. Applying this comparison to one or two orthogonal turns on the same arc body would require checking that the route lifts differ by a central sign in a common connection and frame, together with a separate check of the elapsed clocks along the routes. [Zero intervals, balancing, and optimality replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7315388308)

Changing the preparation constraint shows how much information a trace measurement loses. Keep the target gate distribution induced by the $4096$ equally likely two-beat addresses and require the weights on positive zeros to be nonincreasing with height. The first $3870$ zeros are the shortest prefix that can match all six signed trace levels exactly. Even among matching preparations, the smallest total variation distance from the full target distribution is $4777109/28409856$. The gate distributions attaining that distance still have $13$ independent directions of variation. Identifying an overall sign leaves $12$. Only $21$ uniform prefixes can enter an optimal mixture. Seven independent equations leave $14$ degrees of freedom in their weights. One disappears on passing to the full gate distribution and another on identifying opposite signs. [Prefix duality, a rational interior point, and integer matrix ranks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314869915)

A finite catalogue also lets us count how often a particular kind of gate is selected. Assign the first twelve primes in order to the left and right trigrams of two successive beats and take the phase cosine signs at the same positive zero. In the endpoint-frame experiment on equal-time arc routes, four gates give the largest guaranteed trace separation. Each pairs a real unit on one side with a pure unit along the endpoint axis on the other. They occupy $128$ of the $4096$ addresses. By [@thm-ou-ch03-imported-rh] and the fixed-frequency Landau formula, the twelve prime phases are jointly equidistributed. The probability of selecting one of the four gates under a sharp height cutoff therefore tends to $1/32$. The first $512$ positive zeros select them $11$ times.

There is a quantitative limit when the twelve binary readings are conditionally independent at a common zero height and each has conditional mean $\cos(\gamma\log p)$. Exactly half of the $128$ addresses are positive in each coordinate. Thus all single-coordinate coefficients vanish when the event indicator is expanded in products of signs. Every remaining nonconstant term involves at least two different primes. Taking the conditional expectation and expanding the cosines produces frequencies whose associated positive rationals, and their reciprocals, involve at least two distinct primes. The prime-power term in Landau's formula vanishes. Each fixed frequency contributes $O(\log T)$, and there are finitely many. Dividing by the positive-zero count gives a hit probability of $1/32+O(1/T)$. Weighting all positive zeros by $e^{-t\gamma^2}$ instead gives $1/32+O(\sqrt t)$ by partial summation as $t\downarrow0$. On the same first $512$ zeros this probabilistic readout averages about $0.03013999$. [Gate addresses, first hits, and phase averages](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317417199)

If the instrument can check the joint readings of any eleven bits, what further observable does it need? Fix a zero ordinate and suppose that deleting any bit leaves the same marginal law as in the conditionally independent model above. All $128$ addresses for the four optimal gates have $\chi(z)=\prod_{j=1}^{12}z_j=1$. On the real-unit side all three signs change between the two trigram seeds. On the pure endpoint-axis side exactly one changes. This gives four sign changes in total.

Write $m_j=\cos(\gamma\log p_j)$. Under full conditional independence an address has probability $2^{-12}\prod_j(1+z_jm_j)$, and the hit probability is $H_0$. For any law with the same eleven-bit marginals, its difference from the product law changes sign across each edge that flips a single bit. It therefore equals $2^{-12}\lambda_\gamma\chi(z)$ at every address. The probability of hitting one of the four gates is exactly $H_0+\lambda_\gamma/32$, where $\lambda_\gamma=\mathbb E[\chi\mid\gamma]-\prod_jm_j$. Measuring the mean product of all twelve bits supplies the missing reading. Both choices $\lambda_\gamma=\pm\prod_j(1-|m_j|)$ preserve nonnegativity and every eleven-bit marginal. Average with equal weight over the positive zeros $0<\gamma\le T$, counting multiplicities, and let $T\to\infty$. Joint equidistribution of their phases gives limiting hit probabilities $[1\pm(1-2/\pi)^{12}]/32$ for these two preparations. [Parity and two attainable preparations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327846893)

`ARGUED` The origin-free arc equivalence of §15.5.2 also tests successive applications of the same word. Sample one word under the Haar law with endpoint $F(x)=gx\bar h$ and apply this entire word twice at a fixed native input ray $x$. The squared normalized dot product gives equal fidelities for the arcs $(x,F(x))$ and $(F(x),F^2(x))$ because $F$ is an isometry. The heap condition $(a,b)\sim_\Omega(c,d)$ means $ab^{-1}d=c$ in the ray group, equivalently $ba^{-1}=dc^{-1}$. Set $E_x=F(x)x^{-1}=g(xhx^{-1})^{-1}$. Then $E_{F(x)}=gE_xg^{-1}$. Thus all successive increments agree exactly when $g$ commutes with $xhx^{-1}$ in $A_4$, or equivalently when $h$ commutes with $x^{-1}gx$. At a fixed input, exactly 16 of the 64 single gates satisfy this condition (`NUM`, direct enumeration). Each left letter allows either of the two right letters about the conjugated body diagonal. At depth $d\ge1$ put $z=(-1/2)^d$. The one-sided mass on the Klein four subgroup is $u=(1+2z)/3$ from its quotient of order three, and the identity has mass $e=u/4$ by the table. The remaining order-three mass is shared equally among four diagonal lines. Conjugation by $x$ preserves this law. Counting commuting pairs with an identity, two nonidentity involutions, or order-three elements on the same diagonal gives the Haar probability of equal directed increments,

$$
 2e-e^2+(u-e)^2+(1-u)^2/4=\frac{1+(-1/2)^d+4^{-d}}3 .
$$

Under the Haar law this gives $1/4$ for one gate and $7/16$ for a two-gate word repeated in the same order. Under the sharp-cutoff zero law in the stated range, summing the individual-word estimate gives the displayed Haar probability multiplied by $1+O(2^d/\log T)$. [Exact counts by direct heap comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298965409)

OmegaMath defines rational ray equivalence by requiring two nonzero integer representatives to have a common nonzero integer multiple, with either sign allowed for the two scale factors. `ARGUED` Among normalized native units this identifies precisely the two antipodes. [Definition of rational ray equivalence](https://github.com/the-omega-institute/omegamath/blob/7c27e57f7671c6739b42c5c0b6639f9dd3108f50/src/OmegaMath/Ternion/Heap/Core.lean#L24-L29)

How many preparations identify the action of one fixed unknown word? For the table, take $d\ge2$ and allow any of the twelve unit Hurwitz rays $x$ on each trial, with exact readings of the same endpoint throughout. At depth two each side reaches every signed unit except $-1$, whose ray is represented by $1$. Multiplication by a fixed trigram permutes the rays, so the two independent sides give all 144 ray maps at every depth $d\ge2$. At depth one there are 64 ray maps. A Hopf detector with fixed imaginary unit $u$ reads the vector $F(x)u\overline{F(x)}$ or its unoriented line. Its visible map assigns the reading to each native input. The table gives the visible-map counts and the least worst-case number of preparations to recover the whole map (`NUM`, exact response-matrix enumeration). Later inputs may depend on previous replies.

| Reading | Visible maps | Fewest preparations |
|---|---:|---:|
| Output quaternion ray | 144 | 3 |
| Hopf vector on a coordinate axis | 72 | 5 |
| Hopf line on a coordinate axis | 3 | 1 |
| Hopf vector or line on a body diagonal | 48 | 3 |
| Hopf vector on any other axis | 144 | 3 |
| Hopf line in a coordinate plane, away from its coordinate axes | 72 | 5 |
| Hopf line with all coordinates nonzero, away from the body diagonals | 144 | 3 |

`ARGUED` On imaginary quaternions the twelve native conjugations form the tetrahedral rotation group $A_4$. The output is $\operatorname{Ad}(g)\operatorname{Ad}(x)\operatorname{Ad}(h)^{-1}u$. Two readouts coincide precisely when the corresponding relative rotation stabilizes the measured vector or line. A coordinate vector has stabilizer of order two and its line has the normal Klein four subgroup. The quotient of order three acts regularly on those three lines, so one input determines the entire map. A body diagonal has stabilizer of order three for either readout. Each axial half-turn fixes its axis and negates its perpendicular plane. The rotations of order three fix only their body diagonals and have no negative real eigenvalue. These possibilities exhaust the detector directions.

`ARGUED` For each stabilizer, tabulate the twelve replies for every pair of native rays $(g,h)$ and identify identical rows. A set of candidate rows can be distinguished in zero further trials precisely when its size is at most one. It can be distinguished within $k$ trials precisely when some input partitions it by reply into sets all distinguishable within $k-1$ trials. `NUM` Evaluating this recursion on the exact response matrices gives the lower bounds in the table. In doubled quaternion coordinates the fixed preparations $(1,1,1,-1),(1,1,1,1),(2,0,0,0)$ attain every three-input bound. Adding $(1,1,-1,-1),(1,1,-1,1)$ attains both five-input bounds. Each of the twelve native preparations works for the one-input case. [Exact response matrices, optimal fixed inputs and adaptive lower bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298888291)

`ARGUED` Under a uniform prior on the 144 ray maps the visible maps are uniform, since all their fibres for a given detector have the same size. For the sharp-cutoff zero law their probabilities are sums over the corresponding endpoint fibres.

### Three ordinary calls identify the full bilateral process {#ou-bilateral-process-three-calls}

`ARGUED` Exact identification requires exactly three ordinary ququart-channel calls for both the 64 elementary gates and all 144 native projective bilateral processes. With exactly three parallel calls, the minimum ancillary dimension is four for either set. Using [D.6's Choi encoding](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout), define, for unit Hurwitz quaternions $a,b$,

$$
W(a,b)=U(a)\otimes\overline{U(b)},\qquad
\mathcal W_{a,b}(\rho)=W(a,b)\rho W(a,b)^\dagger,\qquad
W(a,b)J(q)=J(aq\bar b).
$$

Each call acts on the entire complex space $\mathbb C^2\otimes\mathbb C^2$, allowing inputs entangled with ancillas. Each trial retains the same unknown process, with arbitrary known preparation, controls and measurement. Call slots have a fixed order, and the access resource is an ordinary $\mathcal W_{a,b}$ call. Left and right labels range independently over their candidate sets. Two unitaries define the same channel exactly when they differ by an overall phase. The factors of a nonzero simple tensor are unique up to scalars, and scalar ambiguities in $U(a),U(b)\in\mathrm{SU}(2)$ are each $\pm1$. Thus distinct projective pairs $([a],[b])$ give distinct channels, totaling $12^2=144$. The seed endpoint $[a\bar b]$ does not determine the process, as all eight elementary gates with $a=b$ return the seed to $1$.

First exclude at most two calls. Apply [D.7's purification and padding argument](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition), retaining records and environments and routing unused calls in early-stopping branches to dummy ququarts by known controlled swaps. This fills two ordinary call slots without controlled access to an unknown gate. Since $U(a)$ and $\overline{U(b)}$ are linear in their respective four real coordinates, the final state is

$$
\lvert\Psi_{a,b}\rangle=
\sum_{0\le i\le j\le3}\sum_{0\le k\le\ell\le3}
a_i a_j b_k b_\ell\lvert v_{ij,k\ell}\rangle,\qquad
\dim\operatorname{span}\{\Psi_{a,b}\}\le10\cdot10=100<144.
$$

The coefficient vectors depend only on the protocol. For elementary gates, $a=(1,s_1,s_2,s_3)/2$ and $b=(1,t_1,t_2,t_3)/2$ have independent signs $s_i,t_i\in\{\pm1\}$. Reducing by $s_i^2=t_i^2=1$ leaves seven squarefree monomials of degree at most two per side, namely $1,s_1,s_2,s_3,s_1s_2,s_1s_3,s_2s_3$. The output span then has dimension at most $7^2=49<64$. Perfectly distinguishable outputs have orthogonal supports, and their purifications are orthogonal too. Neither span can contain all the required nonzero label states. These lower bounds allow arbitrary ancillas and ordered adaptive known operations.

For three parallel calls, a known permutation of wires gives

$$
W(a,b)^{\otimes3}\cong U(a)^{\otimes3}\otimes\overline{U(b)}^{\otimes3}.
$$

Use [D.7's one-ancilla-qubit probe](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) on the left triple and its complex conjugate, including the readout, on the right triple. Put $K(g)=((\operatorname{tr}U(g))^3-\operatorname{tr}U(g))/6$. The joint output overlap is $K(a^{-1}a')\overline{K(b^{-1}b')}$. D.7 gives $K=0$ off the center and $K(\pm1)=\pm1$, so the joint measurement recovers both projective labels exactly. The two ancillary qubits have joint dimension $2\cdot2=4$.

For the parallel ancillary lower bound, let $H$ be the 24-element signed unit group, with $H/\{\pm1\}\cong A_4$. The projective elementary octant set $S$ is the union of the two nonzero cosets of the cyclic quotient $r\colon A_4\to\mathbb Z/3\mathbb Z$. Given any $g\in A_4$, choose $c\in\{1,2\}$ with $c+r(g)\in\{1,2\}$. Every $x$ with $r(x)=c$ then has $x,xg\in S$, proving $S^{-1}S=A_4$. Independent choices in the two factors give all 144 relative classes.

For a pure joint probe $\lvert\psi\rangle$, let $R=\operatorname{tr}_A\lvert\psi\rangle\langle\psi\rvert$ be the reduced state of the six queried qubits and put

$$
V(g,h)=U(g)^{\otimes3}\otimes\overline{U(h)}^{\otimes3},\qquad
f(g,h)=\operatorname{tr}(RV(g,h)).
$$

Exact identification on the elementary set already forces $f$ to vanish off the four central pairs, since every nontrivial relative projective class occurs and changing signed lifts changes only the overlap's sign. At the center $f(\epsilon,\nu)=\epsilon\nu$ for $\epsilon,\nu\in\{\pm1\}$, since each side has three calls. D.7 gives $U^{\otimes3}\cong U^{\oplus2}\oplus\chi U\oplus\bar\chi U$, where $\chi$ is a nontrivial character of the cyclic quotient. Thus the irreducible blocks of $V$ have dimension four and are

$$
D_{\alpha\beta}(g,h)=\alpha(g)U(g)\otimes\overline{\beta(h)U(h)},
\qquad \alpha,\beta\in\{1,\chi,\bar\chi\}.
$$

Let $M_{\alpha\beta}$ be the multiplicity space and $\Pi_{\alpha\beta}$ the isotypic projection. As in D.7, compress and trace over multiplicity to define $R_{\alpha\beta}=\operatorname{tr}_{M_{\alpha\beta}}(\Pi_{\alpha\beta}R\Pi_{\alpha\beta})$. At the center $D_{\alpha\beta}(\epsilon,\nu)=\epsilon\nu I_4$, so matrix coefficient inversion on $H\times H$ gives

$$
R_{\alpha\beta}=\frac4{576}\sum_{g,h\in H}
f(g,h)D_{\alpha\beta}(g,h)^\dagger
=\frac4{576}\sum_{\epsilon,\nu\in\{\pm1\}}I_4
=\frac{I_4}{36}.
$$

For $\alpha,\beta\in\{\chi,\bar\chi\}$ the multiplicity is one, so this partial trace does not increase rank. A pure joint probe with ancillary dimension $d_A$ has $\operatorname{rank}R\le d_A$, and compression cannot increase rank. Hence $4=\operatorname{rank}R_{\alpha\beta}\le d_A$. If a fixed POVM exactly distinguishes the outputs of a mixed probe, every pure component with positive weight in a positive decomposition has the same deterministic outcomes for every label, because error probabilities are nonnegative. The lower bound therefore covers mixed probes too, and fixed postprocessing pulls back to an output POVM. The minimum ancillary dimension is consequently four for both candidate sets.

This ancillary lower bound concerns exactly three parallel calls. To estimate a random process law by label frequencies, retain one draw within each trial and redraw independently across trials. These resource counts belong to the ideal access model and give no hardware runtime or performance bounds.

### Optimal worst-case success from zero to three calls {#ou-bilateral-process-minimax-success}

`ARGUED` In the same ideal access model, let $p_k$ be the optimal worst-case probability of identifying the exact process label with at most $k$ ordinary calls. Each trial retains the same unknown process, allowing ordered adaptive known operations and arbitrary finite ancillas. The probability concerns the protocol's measurement randomness, minimized over promised labels, separately from a sampling law for process labels or hardware noise. Its exact values are

| Candidate count $N$ / ordinary calls $k$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $64$ | $1/64$ | $1/4$ | $49/64$ | $1$ |
| $144$ | $1/144$ | $1/9$ | $25/36$ | $1$ |

Purify and pad any protocol as above, and pull its final readout back to a POVM $\{E_x\}_{x=1}^N$ on the purified outputs. Let $P$ project onto the shared span of all unit outputs $\lvert\Psi_x\rangle$, with $d=\operatorname{tr}P$. Since $\lvert\Psi_x\rangle\langle\Psi_x\rvert\le P$ and $\sum_xE_x=I$,

$$
\min_x\langle\Psi_x\rvert E_x\lvert\Psi_x\rangle
\le\frac1N\sum_x\operatorname{tr}\bigl(E_x\lvert\Psi_x\rangle\langle\Psi_x\rvert\bigr)
\le\frac{\operatorname{tr}P}{N}.
$$

The uniform prior serves only this upper bound. With no calls $d=1$. One call has four linear coordinates per side, giving $d\le4^2=16$. For two calls the preceding result gives $d\le49$ or $100$, proving every nontrivial upper bound in the table.

Fixed parallel probes and measurements attain these bounds. Partition the twelve native rays into the three four-element classes of the cyclic quotient above, taking its two nonzero classes for the elementary set. Put $m=2$ or $3$, so each side has $N_0=4m$ labels and $N=N_0^2$. For one call use the Bell probe $\Phi$ on each side, conjugated on the right. D.6's normalized Choi vectors form a four-dimensional orthonormal basis within each class. Their $m$ bases therefore have projector sum $mI_4$, a local tight frame of rank four.

For two parallel calls use any purification of the following reduced state of each side's two queried qubits, conjugating both probe and readout on the right,

$$
R=\alpha P_{\mathrm{singlet}}+\frac{1-\alpha}{3}P_{\mathrm{sym}},\qquad
\alpha=\frac1{3m+1}.
$$

The singlet and symmetric irreducible blocks have dimensions one and three, with weights $1/7,6/7$ for the elementary set and $1/10,9/10$ for the full set. For a relative unitary of trace $t$, their characters are $1,t^2-1$, so the local output overlap is $\alpha+(1-\alpha)(t^2-1)/3$. The native coordinates give $t=0$ for distinct labels in the same class and $t=\pm1$ across classes. Thus the Gram matrix has diagonal one, same-class off-diagonal $u=(4\alpha-1)/3$ and cross-class entry $\alpha$. On the within-class zero-sum subspaces its eigenvalue is $1-u=4(1-\alpha)/3$ with multiplicity $3m$. On normalized class-constant vectors every matrix entry is $4\alpha$, giving eigenvalue $4m\alpha$ and $m-1$ zeros. Both nonzero eigenvalues equal $4m/(3m+1)$, so the local outputs form a tight frame of rank $d_0=3m+1$.

For either local unit tight frame $\{\lvert v_x\rangle\}_{x=1}^{N_0}$ with support projection $P_0$, take the fixed measurement

$$
\sum_x\lvert v_x\rangle\langle v_x\rvert=\frac{N_0}{d_0}P_0,\qquad
E_x=\frac{d_0}{N_0}\lvert v_x\rangle\langle v_x\rvert+\frac{I-P_0}{N_0}.
$$

These positive effects sum to $I$ and succeed with probability $d_0/N_0$ for every label. Taking products of the left and right probes and measurements gives $16/N$ for one call and $(7/8)^2=49/64$ or $(10/12)^2=25/36$ for two. Uniform guessing attains $1/N$ with no calls, and the preceding exact identification protocol attains one with three calls.

### Two ordinary calls stably recover the population process law {#ou-bilateral-process-population-inversion}

`ARGUED` For the 64 or 144 processes above, two ordinary ququart calls per draw are necessary and sufficient to recover an arbitrary population process law from exact report probabilities. Each trial draws a fresh bilateral label independently from the same unknown distribution and retains that process for both calls. The joint law of the left and right labels may have arbitrary correlations. Reusing the preceding two-call probe and fixed product measurement gives an explicit population inverse with sharp stability constants.

Let $m=2$ or $3$ be the number of cyclic classes, with $n=4m$ labels per side and local output span dimension $d=3m+1$. Write $G$ for the preceding local Gram matrix, $x$ for the hidden label and $y$ for the measurement report. Every output lies in the frame support, so the measurement's completion outside that support contributes zero probability. The local response is

$$
T_{yx}=\Pr(y\mid x)=\frac dn|G_{yx}|^2
=\begin{cases}
d/n,&y=x,\\
(m-1)^2/(nd),&y\ne x\text{ in the same class},\\
1/(nd),&\text{different classes}.
\end{cases}
$$

$T$ is symmetric and each row sums to $d/n+3(m-1)^2/(nd)+4(m-1)/(nd)=1$. Vectors summing to zero within each class have eigenvalue $\lambda_w=2(m+1)/d$, obtained by subtracting a same-class off-diagonal entry from the diagonal. Vectors constant within classes and summing to zero overall have eigenvalue $\lambda_c=3m/d$, obtained by adding three same-class off-diagonal entries to the diagonal and subtracting four cross-class entries. Together with the constant vectors of eigenvalue one, these subspaces have dimensions $3m,m-1,1$ and exhaust all $n$ dimensions. Thus the spectral values are $1,6/7$ for $m=2$ and $1,9/10,4/5$ for $m=3$, with least eigenvalues $6/7,4/5$, respectively.

The inverse can be implemented explicitly by class averages. Let $J_k$ be the $k\times k$ all-ones matrix and let $H=\operatorname{diag}(J_4/4,\ldots,J_4/4)$ have $m$ blocks. Define the three orthogonal projections by

$$
\Pi_0=J_n/n,\qquad \Pi_w=I-H,\qquad \Pi_c=H-\Pi_0,
\qquad
T^{-1}=\Pi_0+\frac{d}{2(m+1)}\Pi_w+\frac{d}{3m}\Pi_c.
$$

Write an arbitrary bilateral joint law as an $n\times n$ probability matrix $P$, whose rows and columns index the hidden left and right labels. Conditional on both labels, the product measurement gives independent local reports. The population probability matrix $Q$ of report pairs therefore satisfies

$$
Q=TPT^{\mathsf T},\qquad P=T^{-1}QT^{-\mathsf T},\qquad
\operatorname{vec}(Q)=(T\otimes T)\operatorname{vec}(P).
$$

No independence of the hidden left and right factors is required. The operator $T\otimes T$ is invertible, and any two population laws and their report laws satisfy the Frobenius bound

$$
\|P-P'\|_F\le C_m\|Q-Q'\|_F,\qquad
C_2=\left(\frac76\right)^2=\frac{49}{36},\qquad
C_3=\left(\frac54\right)^2=\frac{25}{16}.
$$

These are the exact inverse Lipschitz constants in the $\ell^2$ norm of vectorized probabilities. Take $v=(e_1-e_2)/\sqrt2$, using two coordinate unit vectors in the same class. In both cases it belongs to the least-eigenvalue subspace. For $0<\varepsilon<2/n^2$, both $P_\pm=J_n/n^2\pm\varepsilon vv^{\mathsf T}$ are strictly positive probability laws, since the perturbation has total mass zero and changes each entry by at most $\varepsilon/2$. Their difference is multiplied by exactly $\lambda_w^2$ under $T(\cdot)T^{\mathsf T}$, attaining the bound within probability laws. When the conditional process model is accurate, the same linear inverse propagates report-probability error by $\|T^{-1}\widehat QT^{-\mathsf T}-P\|_F\le C_m\|\widehat Q-Q\|_F$. This is an error bound within that model and gives no universal hardware or finite-sample guarantee.

`ARGUED` The same fixed response also has an exact sharp amplification constant in total variation. Write $B=T^{-1}$ and $C=B\otimes B$, and define $\operatorname{TV}(P,P')=\tfrac12\|\operatorname{vec}(P-P')\|_1$. Any bilateral population laws and their report laws satisfy

$$
\operatorname{TV}(P,P')\le K_m\operatorname{TV}(Q,Q'),\qquad
K_2=\frac{77}{48},\qquad K_3=\frac{10145}{5184}.
$$

The key is the induced $\ell^1$ norm of $C$ on signed vectors of total mass zero,

$$
K_m=\sup_{\substack{z\ne0\\\mathbf1^{\mathsf T}z=0}}
\frac{\|Cz\|_1}{\|z\|_1}
=\frac12\max_{u,v}\|Ce_u-Ce_v\|_1.
$$

Indeed, split a nonzero $z$ into its positive and negative parts and put $t=\|z\|_1/2$, $\mu=z^+/t$ and $\nu=z^-/t$. The zero-mass condition makes $\mu,\nu$ probability vectors, so $Cz=t\sum_{u,v}\mu_u\nu_v(Ce_u-Ce_v)$. The triangle inequality and $\sum_{u,v}\mu_u\nu_v=1$ give the upper bound. Taking $z=e_u-e_v$ for a pair maximizing the column-difference norm attains equality on this subspace.

The projector inverse above gives the diagonal, same-class off-diagonal and cross-class entries of $B$ as $a/D,b/D,c/D$, respectively, where

$$
(a,b,c,D)=
\begin{cases}
(55,-1,-1,48),&m=2,\\
(521,-19,-4,432),&m=3.
\end{cases}
$$

Let $S,W,A$ denote identical local column labels, distinct labels within one class, and labels across classes. Pairing two columns row by row gives the following multisets $\mathcal M_X$ of numerator pairs, with bracketed superscripts denoting multiplicities.

| Type $X$ | Multiset $\mathcal M_X$ |
|---|---|
| $S$ | $(a,a)^{[1]},(b,b)^{[3]},(c,c)^{[4(m-1)]}$ |
| $W$ | $(a,b)^{[1]},(b,a)^{[1]},(b,b)^{[2]},(c,c)^{[4(m-1)]}$ |
| $A$ | $(a,c)^{[1]},(c,a)^{[1]},(b,c)^{[3]},(c,b)^{[3]},(c,c)^{[4(m-2)]}$ |

For a bilateral column pair with local types $X,Y$, half its column-difference norm is

$$
F_m(X,Y)=\frac1{2D^2}
\sum_{(x,x')\in\mathcal M_X}\sum_{(y,y')\in\mathcal M_Y}
|xy-x'y'|.
$$

The sums include multiplicities. The symmetry $F_m(X,Y)=F_m(Y,X)$ reduces all nine types to the following six.

| $(X,Y)$ | $4608F_2(X,Y)$ | $373248F_3(X,Y)$ |
|---|---|---|
| $(S,S)$ | $0$ | $0$ |
| $(S,W)$ | $6944$ | $658800$ |
| $(S,A)$ | $6944$ | $695400$ |
| $(W,W)$ | $7392$ | $693360$ |
| $(W,A)$ | $7392$ | $729960$ |
| $(A,A)$ | $7392$ | $730440$ |

The respective denominators are $2\cdot48^2=4608$ and $2\cdot432^2=373248$. Taking maxima and reducing the fractions gives the stated $K_2,K_3$.

Equality is attained by strictly positive feasible probability laws. Choose a maximizing column pair $(u,v)$ and let $q_0=\mathbf1/n^2$ be the uniform report vector. The unit row and column sums of $T$ imply that $C$ preserves the uniform vector and total mass, so

$$
q_\pm=q_0\pm\varepsilon(e_u-e_v),\qquad
p_\pm=Cq_\pm=q_0\pm\varepsilon C(e_u-e_v).
$$

For $0<\varepsilon<[n^2\max\{1,\|C(e_u-e_v)\|_\infty\}]^{-1}$, all four vectors are strictly positive with total mass one. The populations $p_\pm$ produce the reports $q_\pm$, and the ratio of their total-variation distances is $\|C(e_u-e_v)\|_1/2=K_m$. These are the exact inverse constants for the specified probe and fixed product measurement. For arithmetic and Haar laws on the same label set and with this conditional response, a report error $\operatorname{TV}(Q_{\mathrm{arith}},Q_{\mathrm{Haar}})\le\delta$ therefore gives population error $\operatorname{TV}(P_{\mathrm{arith}},P_{\mathrm{Haar}})\le K_m\delta$.

The one-call obstruction already occurs for two uniform coset laws. Take the two nonzero four-element classes $C_1,C_2$ of the cyclic quotient, fix the same right octant label $b_0$, and distribute the left label uniformly on either $C_1$ or $C_2$. These are distinct bilateral population laws available in both candidate sets. Each $C_j$ is a left coset of the Klein four subgroup, so its four unitary conjugations are the Pauli conjugations followed by a fixed unitary conjugation. Hence every single-qubit operator $A$ satisfies

$$
\frac14\sum_{x\in C_j}U(x)AU(x)^\dagger
=\mathcal D(A),\qquad \mathcal D(A)=\frac{\operatorname{tr}(A)}2I_2,
\qquad j=1,2.
$$

Both averaged ququart channels are the tensor product of the completely depolarizing left channel $\mathcal D$ with the same fixed right channel. They remain equal after tensoring with the identity channel on any ancilla. Fresh independent draws ensure the same averaged channel at each trial conditional on the existing record, so arbitrarily many independent one-call trials have identical statistics even with ancillas and deterministic adaptive processing. One call cannot identify an arbitrary population law, and the two-call inverse attains the minimum. Three calls accomplish the further exact task of reporting the full process label of every retained draw with certainty.

### An observable cubic prime bias under ternary transport {#ou-zero-ternary-cubic-bias}

`ARGUED` At what order does the zero-driven gate clock retain its prime bias after TFT's ternary operation $XY^{-1}Z$? With independent sampling in the three slots, the full law on the $144$ bilateral processes agrees with its independent Haar-phase baseline through second order and has a nonzero cubic correction. The preceding two-call readout recovers that correction. Fix [Chapter 3's first-harmonic offset model](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-repeated-arc-parity) to compute the coefficient and prove the cancellation. The formal source input is classical RH [@thm-ou-ch03-imported-rh], used through its critical-line statement $\rho=1/2+i\gamma$.

Each gate draws one nontrivial zero ordinate $0<\gamma\le T$ uniformly with analytic multiplicity. All six primes in that gate use this ordinate. Each prime also receives an independent circle offset $v_p$ of density $1+\cos(2\pi v_p)$, independent of the zero. Set $s_p=\operatorname{sgn}_+\cos(\gamma\log p+2\pi v_p)$, assigning ties to the positive sign. In the orders $L=(2,3,5)$ and $R=(7,11,13)$, assign the signs to the respective $i,j,k$ coordinates. Put

$$
k=\frac2\pi,\qquad a_T=\frac{T}{2\pi N(T)},\qquad
e_T=\frac{\log^2(3T)}{N(T)},\qquad
\ell_p=-\frac{2\log p}{\pi\sqrt p}.
$$

Here $N(T)$ counts the eligible zeros with multiplicity. Zero counting gives $a_T\sim1/\log T$ and $e_T=o(a_T^3)$. Integrating the offset density at a fixed phase gives

$$
\mathbb E[s_p\mid\gamma]=k\cos(\gamma\log p),\qquad
\Pr_T(s_p=\sigma)=\frac12+\frac{a_T\sigma\ell_p}{2}+O(e_T)
\quad(\sigma\in\{-1,1\}).
$$

The factor $k$ comes from $\int_0^1\operatorname{sgn}_+\cos(2\pi x)\cos(2\pi x)\,dx=2/\pi$. Conditional on the ordinate, the six signs are independent, so a prescribed sign record has conditional probability $2^{-6}\prod_p(1+ks_p\cos(\gamma\log p))$. The [sharp-cutoff formula in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), at fixed $r>1$, gives

$$
\mathbb E_T e^{i\gamma\log r}
=-a_T\frac{\Lambda(r)}{\sqrt r}+O_r(e_T),
$$

where $\Lambda(r)=0$ unless $r$ is an integer prime power. Negative frequencies give conjugates. Expanding the conditional probability retains exponents $0,\pm1$. Unique factorization makes the rational frequency ratio a prime power precisely when just one prime coordinate is nonzero. Thus mixed coordinates have no $a_T$ term, and the signed expansion of all $64$ input probabilities is

$$
\Pr_T(s)=\frac1{64}\left(1+a_T\sum_{p\in L\cup R}\ell_p s_p\right)+R_T(s),
\qquad \sum_s|R_T(s)|\le C e_T.
$$

The constant $C$ depends only on the six fixed primes. Summing the sharp-cutoff remainders over the finite $3^6-1$ nonzero modes gives this bound without a frequency truncation growing with $T$. [Formula (1.6) of Ford, Soundararajan and Zaharescu](https://arxiv.org/html/0805.2745v3#S1.E6) supplies the literature estimate used here. Explicitly, the coefficient vectors are

$$
\ell_L=-\frac2\pi\left(\frac{\log2}{\sqrt2},\frac{\log3}{\sqrt3},\frac{\log5}{\sqrt5}\right),\qquad
\ell_R=-\frac2\pi\left(\frac{\log7}{\sqrt7},\frac{\log11}{\sqrt{11}},\frac{\log13}{\sqrt{13}}\right).
$$

**The cubic term in the full process law.** Take $A=2T/\{\pm1\}\cong A_4$, $V=V_4\subset A$ and $W=A\setminus V$. The ray $u_s$ of $(1+s_1i+s_2j+s_3k)/2$ runs over $W$. Let $U$ assign mass $1/8$ to each element of $W$ and zero to $V$. For $J=L,R$, define the signed measure $\delta_J(u_s)=\ell_J\cdot s/8$, extended by zero on $V$. Write $*$ for convolution under group multiplication and $\nu^\vee(g)=\nu(g^{-1})$ for inversion. The single-gate law on $G=A\times A$ is then

$$
\mu_T=B+a_TD+O_{\ell^1}(e_T),\qquad
B=U\otimes U,\qquad D=\delta_L\otimes U+U\otimes\delta_R.
$$

The three slots $X,Y,Z$ draw their ordinates and six offsets independently. A label $(g,h)$ acts by $F_{g,h}(q)=gqh^{-1}$, and process composition is componentwise multiplication in $G$. Put $H=XY^{-1}Z$. Relative to the baseline with independent product Haar phases in each slot, its full law satisfies

$$
\begin{aligned}
\mathcal L_T(H)&=\mu_T*\mu_T^\vee*\mu_T
=U^{*3}\otimes U^{*3}+a_T^3 C+O_{\ell^1}(e_T),\\
C&=\frac{\|\ell_L\|^2}{4}\,\delta_L\otimes U^{*3}
+\frac{\|\ell_R\|^2}{4}\,U^{*3}\otimes\delta_R.
\end{aligned}
$$

A finite group calculation explains the lower-order cancellation. Inversion sends $u_s$ to $u_{-s}$, so $U^\vee=U$ and $\delta_J^\vee=-\delta_J$. The two nonzero classes of $A/V$ are distinguished by $s_1s_2s_3$. In each four-element class every sign coordinate sums to zero. Thus $\delta_J$ has zero total mass in all three quotient classes. Since $U$ is constant within each class, direct summation gives $U*\delta_J=\delta_J*U=0$.

In the three-dimensional rotation representation $\rho$, quaternion conjugation gives $\rho(u_s)v=-v/2+s(s\cdot v)/2+(s\times v)/2$. Weight by $\ell_J\cdot s/8$ and sum over all eight sign vectors. The first two terms vanish, giving

$$
\sum_{g\in A}\delta_J(g)\rho(g)=\frac{[\ell_J]_\times}{2},\qquad
[\ell_J]_\times v=\ell_J\times v,\qquad
\delta_J^{*3}=-\frac{\|\ell_J\|^2}{4}\delta_J.
$$

For the last identity use $[\ell]_\times^3=-\|\ell\|^2[\ell]_\times$. All three one-dimensional irreducible representations factor through $A/V$ and have zero transform on $\delta_J$. The rotation representation is irreducible too, since commuting with the three coordinate half-turns forces a matrix to be diagonal, and commuting also with the coordinate cycle forces it to be scalar. Their squared dimensions sum to $3+9=12$, so finite group Fourier inversion determines the whole signed measure and proves the convolution identity. On $G$ this yields $BD=DB=0$, $D^\vee=-D$ and

$$
(B+aD)*(B-aD)*(B+aD)=B^{*3}-a^3D^{*3},\qquad
D^{*3}=\delta_L^{*3}\otimes U^{*3}+U^{*3}\otimes\delta_R^{*3}.
$$

This proves the displayed coefficient $C$. The inequality $\|\alpha*\beta\|_1\le\|\alpha\|_1\|\beta\|_1$ and invariance of the norm under inversion keep the input remainder at order $O_{\ell^1}(e_T)$ in the output. The linear and quadratic coefficients vanish exactly. Counting three independent $\pm1$ increments in the quotient, with uniform mass within each class, gives $U^{*3}=1/16$ per element of $V$ and $3/32$ per element of $W$. The left marginal of $C$ has mass $\|\ell_L\|^2(\ell_2+\ell_3+\ell_5)/32<0$ at $u_{+++}$. The right marginal is also nonzero, proving that the cubic order is the first nonzero order.

**Matrices, arcs and reports.** On the standard basis of $\mathbb R^G$, use the real left regular permutation matrices $M_Xe_K=e_{XK}$ of size $144\times144$. TFT's operation obeys the exact identities

$$
M_H=M_XM_Y^{\mathsf T}M_Z,\qquad HZ^{-1}=XY^{-1},\qquad
(Y,X)\sim_\Omega(Z,H).
$$

The last relation applies [§15.5.2's directed arc condition](#sec-ou-ch15-5-2) componentwise to the two native rotor factors, since $YX^{-1}H=Z$. Here $HZ^{-1}$ is the right displacement from $Z$ to $H$. The identity column of the averaged regular matrix is exactly the full probability vector of $H$.

The mean $12\times12$ action matrix on native rays, $P_{g,h}(y,x)=\mathbf1_{y=gxh^{-1}}$, loses $C$. For example, at any seed and output the left contribution contains $\sum_g\delta_L(g)U^{*3}(y^{-1}gx)=0$, since the second factor depends only on the quotient class of $g$. The right contribution vanishes by the same class sum. Thus the mean native-ray matrix differs from its baseline by $O(e_T)$.

The [preceding calibrated two-call response](#ou-bilateral-process-population-inversion) is invertible on all $144$ labels. For the full process probability matrix $P$ and report probability matrix $Q$, it gives $Q=\mathcal T P\mathcal T^{\mathsf T}$ with that section's $m=3$ response $\mathcal T$, hence $\|\Delta P\|_F\le(25/16)\|\Delta Q\|_F$. A nonzero contrast is also directly available. Define $f_i(u_s)=s_i$ and extend it by zero on $V$. Its sum within each class is zero, so its response eigenvalue is $4/5$. Relative to the independent Haar baseline, the single-side report marginal satisfies

$$
\Delta\mathbb E[f_i(\text{report}_J)]
=\frac{a_T^3}{5}\|\ell_J\|^2\ell_{J,i}+O(e_T)\ne o(a_T^3).
$$

Each trial first constructs and retains the same $H$, then measures it with two ordinary calls. Trials redraw independently. Constructing $XY^{-1}Z$ separately requires the ability to implement the inverse of the sampled process, for example synthesis from known labels or separately supplied inverse access. The two readout calls count queries to the retained composite process. Preparation, retention, inverse access and the calibrated response are assumptions of the ideal access model.

**Two adjacent orthogonal bias directions.** `ARGUED` The three slots can have equal bias strength while their cubic correction vanishes or yields a rotation block of rank one. Keep the independent sampling above and add a fixed phase $\phi_{\tau,p}$ at each prime in slot $\tau\in\{X,Y,Z\}$, setting

$$
s_{\tau,p}=\operatorname{sgn}_+\cos(\gamma_\tau\log p+2\pi v_{\tau,p}+\phi_{\tau,p}),\qquad
c_{\tau,p}=\ell_p\cos\phi_{\tau,p}.
$$

Integrating the offset gives conditional mean $k\cos(\gamma_\tau\log p+\phi_{\tau,p})$. The main term in the fixed-frequency explicit formula above is real, so taking real parts replaces the single-coordinate coefficient $\ell_p$ by exactly $c_{\tau,p}$. Mixed frequencies still have no main term. Phase factors have modulus one, so the same finite-frequency estimate gives

$$
\Pr_T(s_\tau)=\frac1{64}\left(1+a_T\sum_p c_{\tau,p}s_{\tau,p}\right)
+O_{\ell^1}(e_T).
$$

The remainder bound is uniform over the fixed phases, and fixed translations preserve the Haar baseline. Every target $c_{\tau,p}\in[-|\ell_p|,|\ell_p|]$ is realized by $\phi_{\tau,p}=\arccos(c_{\tau,p}/\ell_p)$. Set every right-side phase to $\pi/2$, making its first-order coefficients zero. Write the left coefficient vectors in slot order as $x=c_{X,L}$, $y=c_{Y,L}$ and $z=c_{Z,L}$, and put $\delta_v(u_s)=v\cdot s/8$, extended by zero on $V$. Each $\delta_v$ has the same zero class sums and convolution cancellation as above, so the full process law is

$$
\mathcal L_T(H)=U^{*3}\otimes U^{*3}+a_T^3\Delta\otimes U^{*3}+O_{\ell^1}(e_T),\qquad
\Delta=\delta_x*\delta_y^\vee*\delta_z.
$$

Its left rotation block is the exact ternary matrix product

$$
R(x,y,z)=\widehat\Delta(\rho)
=\frac{[x]_\times[y]_\times^{\mathsf T}[z]_\times}{8}
=\frac{(x\cdot y)[z]_\times-y(x\times z)^{\mathsf T}}8.
$$

Here $[x]_\times[y]_\times^{\mathsf T}=(x\cdot y)I-yx^{\mathsf T}$ and $x^{\mathsf T}[z]_\times=(x\times z)^{\mathsf T}$. The three one-dimensional Fourier blocks vanish, so the preceding Fourier inversion gives $\Delta=0$ exactly when $R=0$. A zero vector in any slot makes the product zero. For three nonzero vectors, if $x\cdot y\ne0$, the two sides of $(x\cdot y)[z]_\times=y(x\times z)^{\mathsf T}$ have ranks two and at most one, respectively, and cannot agree. Thus the full cubic coefficient vanishes precisely under

$$
\Delta=0\quad\Longleftrightarrow\quad x\cdot y=0\ \text{and}\ x\times z=0
\qquad(x,y,z\ne0).
$$

In particular, for nonzero vectors satisfying $x\perp y$ and $y\perp z$, the vector $x\times z$ is parallel to $y$. Parallel outer directions give $R=0$, and linearly independent outer directions give rank one, with

$$
\|R\|_{\mathrm{op}}=\frac{\|x\|\|y\|\|z\|}{8}|\sin\theta|,\qquad
\theta=\angle(x,z).
$$

Choose $0<\lambda\le\min_{p\in L}|\ell_p|$ and let $e_1,e_2,e_3$ be the standard basis in the registered frame. The coordinatewise phase formula realizes the two equal-strength settings

$$
(x,y,z)_0=(\lambda e_1,\lambda e_2,\lambda e_1),\qquad
(x,y,z)_1=(\lambda e_1,\lambda e_2,\lambda e_3),\qquad
R_0=0,\quad R_1=r e_2e_2^{\mathsf T},\quad r=\lambda^3/8.
$$

**The optimal leading term with one ordinary call.** In this section's ideal ququart access model, let $\Phi_{T,0},\Phi_{T,1}$ be the averaged composite channels constructed from these settings. Under the existing two-qubit identification, left conjugation acts as $1\oplus\rho$ on Pauli operator space. Writing $\sigma_2$ for the Pauli operator along $e_2$, the block $R_1$ corresponds to $\mathscr L(A)=r\sigma_2\operatorname{Tr}(\sigma_2A)/2$. Averaging the quaternion rotation formula directly gives $\sum_gU(g)\rho(g)=0$, so the right-side $U^{*3}$ averages to the channel $\mathcal D(A)=\operatorname{Tr}(A)I_2/2$. Consequently

$$
\Phi_{T,1}-\Phi_{T,0}=a_T^3(\mathscr L\otimes\mathcal D)+\mathcal E_T.
$$

The input and output law remainders express $\mathcal E_T$ as a signed sum of unitary channels with total absolute weight $O(e_T)$. Unitary conjugation preserves trace norm after adjoining any ancilla, so the output remainder is $O(e_T)$ uniformly over input states and ancillary dimensions.

To prove the optimal constant, take any state $\omega_{LRA}$ with a finite-dimensional ancilla $A$, put $P_\pm=(I_2\pm\sigma_2)/2$, and define the positive subnormalized ancillary states

$$
A_\pm=\operatorname{Tr}_{LR}\bigl[(P_\pm\otimes I_{RA})\omega_{LRA}(P_\pm\otimes I_{RA})\bigr],\qquad
\operatorname{Tr}A_++\operatorname{Tr}A_-=1.
$$

The leading output and its trace norm satisfy

$$
((\mathscr L\otimes\mathcal D)\otimes\operatorname{id}_A)(\omega)
=r\frac{\sigma_2}{2}\otimes\frac{I_2}{2}\otimes(A_+-A_-),\qquad
\|\cdot\|_1=|r|\|A_+-A_-\|_1\le|r|.
$$

A left $\sigma_2$ eigenstate of eigenvalue $+1$ tensored with any right state, followed by a left $\sigma_2$ measurement, attains this bound without an ancilla. For a traceless output difference $D$, its positive spectral projection maximizes $\operatorname{Tr}(ED)$ over $0\le E\le I$, giving $\|D\|_1/2$. The optimal equal-prior binary success is therefore $1/2+\|D\|_1/4$. The uniform remainder yields the optimum over all preparations, ancillas and measurements with one ordinary call,

$$
p_{\mathrm{succ}}^{(1)}(T)=\frac12+\frac{\lambda^3}{32}a_T^3+O(e_T).
$$

This determines the optimal asymptotic leading coefficient, with finite-$T$ deviation controlled by $O(e_T)$. The call queries an already constructed $H$, whose construction still uses three independently sampled slots and the label synthesis or inverse access specified above. The calibrated vectors describe probability bias in a registered frame. Relating them to actual arc tangents and physical clocks requires a path and elapsed-time model.

[Appendix G.12's equal-time transport readout](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout) applies this cubic channel to actual equal-time geodesic routes with one and two orthogonal joins under registered spin access.

**Sharp budget for repeated ordinary calls.** `ARGUED` Fix a positive admissible $\lambda$ as above. The unknown setting $h\in\{0,1\}$ stays the same across calls. Each ordinary call draws a fresh independent $H$, with independent sampling in its three slots. The budget $n$ counts ordinary calls to already constructed composites under the ideal access and construction assumptions above. Allow arbitrary ancillas, entanglement across calls, adaptive operations and stopping rules using at most $n$ calls. Let $p_n(T)$ be the optimal equal-prior success probability and put

$$
\epsilon_T=\frac{\lambda^3}{8}a_T^3,\qquad
\Psi_{T,h}=\Lambda_{h\epsilon_T}\otimes\mathcal D,\qquad
\Lambda_\epsilon(A)=\frac{\operatorname{Tr}(A)}2I_2+
\epsilon\frac{\sigma_2\operatorname{Tr}(\sigma_2A)}2.
$$

For sufficiently large $T$, $0<\epsilon_T<1$. This pair of surrogate channels is exactly equivalent to the classical experiment of $n$ independent signs $B_i\in\{\pm1\}$ with $\Pr_h(B_i=1)=(1+h\epsilon_T)/2$. Every adaptive policy's final state is obtained by applying a channel independent of $h$ to this same sign sequence. Preparing a product of left $P_+$ and a fixed right state, then measuring left $\sigma_2$ on each call, directly recovers the sign. Consequently

$$
\begin{aligned}
p_n^{\mathrm{sur}}(T)&=\frac12\left[1+\operatorname{TV}\left(\operatorname{Bin}(n,1/2),
\operatorname{Bin}(n,(1+\epsilon_T)/2)\right)\right],\\
|p_n(T)-p_n^{\mathrm{sur}}(T)|&\le Cne_T.
\end{aligned}
$$

The constant $C$ is independent of $n$, the policy and the ancillary dimension. Under each hypothesis, the trace-norm distance between the final states of an actual policy and the same surrogate policy is also at most $Cne_T$. Writing $\Phi$ for the standard normal distribution function, as $T\to\infty$ we have

$$
p_n(T)\longrightarrow
\begin{cases}
1/2,&n\epsilon_T^2\to0,\\
\Phi(\sqrt\tau/2),&n\epsilon_T^2\to\tau\in(0,\infty),\\
1,&n\epsilon_T^2\to\infty.
\end{cases}
$$

For fixed $0<\delta<1/2$, the minimum number of ordinary calls giving equal-prior average error at most $\delta$ satisfies

$$
n_{\min}(T,\delta)\sim\frac{4[\Phi^{-1}(1-\delta)]^2}{\epsilon_T^2}
=\frac{256[\Phi^{-1}(1-\delta)]^2}{\lambda^6a_T^6}
\sim\frac{256[\Phi^{-1}(1-\delta)]^2}{\lambda^6}(\log T)^6.
$$

**Proof.** The preceding full process law controls the two channels individually. Both sides of the baseline average to $\mathcal D$, the zero rotation block gives $\Psi_{T,0}$, and the rank-one block gives $\Psi_{T,1}$. The trace-norm estimate on each signed unitary term therefore gives

$$
\sup_{A,\omega}\|((\Phi_{T,h}-\Psi_{T,h})\otimes\operatorname{id}_A)(\omega)\|_1
\le Ce_T\qquad(h=0,1),
$$

where the supremum runs over all ancillas and extended input states. For a common simulator, let $M_b$ measure $\sigma_2$, prepare $P_{bs}$ when the result is $s$, and apply $\mathcal D$ on the right. Mixing these two fixed maps with a sign $b$ of mean $h\epsilon_T$ gives exactly $\Psi_{T,h}$. Substitute this simulation into any policy in order. Conditional on all $n$ independent signs, its initial state, measurements, records and later operations are independent of $h$. Pad a stopped policy with unused signs. This proves the upper bound by the same classical experiment for every policy. On input $P_+$ the output sign is $b$, so fixed preparation and readout attain the bound. The sequence likelihood ratio depends only on the positive-sign count, and conditional on the count the sequence is uniform under both hypotheses. Thus the count retains all discrimination information, giving the binomial formula. This is a direct instance of environment-parametrized and environment-seizable channels in [Wilde, Berta, Hirche and Kaur, §VII.2, Definition 36 and Theorem 37](https://arxiv.org/html/1808.01498#S7.SS2).

Replace actual calls by surrogate calls one at a time. The quantum state and classical record before each replacement can be included in the ancilla, the displayed bound controls that replacement, and later operations contract trace norm. The triangle inequality gives $Cne_T$ under each hypothesis, and the binary discrimination formula gives the success bound. Zero counting also gives

$$
\frac{e_T}{\epsilon_T^2}=O_\lambda\!\left(\frac{(\log T)^7}{T}\right)\longrightarrow0.
$$

Thus the hybrid error vanishes when $n\epsilon_T^2$ is bounded. For a finite positive limit, write $S_n=\sum_iB_i$. The likelihood ratio is $\prod_i(1+\epsilon_TB_i)$. The optimal equal-prior test chooses $h=1$ above the following threshold, with arbitrary randomization at equality,

$$
\frac{S_n}{\sqrt n}\ge
-\frac{\sqrt n\log(1-\epsilon_T^2)}{\log((1+\epsilon_T)/(1-\epsilon_T))}
\longrightarrow\frac{\sqrt\tau}{2}.
$$

Under either hypothesis, $(S_n-nh\epsilon_T)/\sqrt{n(1-h^2\epsilon_T^2)}$ tends to the standard normal law. The signs within each row are independent, centered third absolute moments are uniformly bounded, and variances tend to one. Hence [Berry's normal approximation bound](https://doi.org/10.1090/S0002-9947-1941-0003498-3) gives a uniform distribution-function error $O(n^{-1/2})$, and the tie probability at the threshold vanishes. Both conditional errors tend to $1-\Phi(\sqrt\tau/2)$.

At the zero limit, the sign product law has $\chi^2$ divergence $(1+\epsilon_T^2)^n-1$ relative to the fair product law. Since $\operatorname{TV}\le\sqrt{\chi^2}/2$, success tends to $1/2$, including bounded $n$.

The midpoint test $S_n\ge n\epsilon_T/2$ also bounds either surrogate error by $\exp(-n\epsilon_T^2/8)$ using [Hoeffding's bounded-sum inequality](https://doi.org/10.1080/01621459.1963.10500830). If $n\epsilon_T^2\to\infty$, fix $M>0$ and apply Pauli readout with the likelihood test to just the first $\lfloor M/\epsilon_T^2\rfloor$ calls. Its actual success has lower limit at least $\Phi(\sqrt M/2)$. Letting $M\to\infty$ gives the third regime without requiring $ne_T\to0$ for the full budget.

For fixed $\delta$, put $c_\delta=4[\Phi^{-1}(1-\delta)]^2$, take $0<\eta<c_\delta$, and set the integer budgets $n_\pm=\lfloor(c_\delta\pm\eta)/\epsilon_T^2\rfloor$. Apply the finite limit at these two budgets. The smaller budget cannot reach the target, and fixed Pauli readout with the likelihood test attains it at the larger budget. Optimal success is monotone in the call cap, so $n_-<n_{\min}(T,\delta)\le n_+$ for sufficiently large $T$. Letting $\eta\downarrow0$ proves the minimum-call asymptotic.

For $\delta\ge1/2$, zero calls suffice. For $\delta=0$, no finite budget suffices at any finite $T$ with eligible zeros. Each conditional sign probability is at least $(1-2/\pi)/2>0$, so the two settings have the same support of finite slot records and hence a common composite-label support after the same finite multiplication. Their finite independent product laws have total variation strictly below one, and every call policy is common post-processing of these labels.

If all calls instead retain one sampled composite label, the same post-processing argument bounds success at every budget by $1/2+\operatorname{TV}(\mathcal L_{T,0}(H),\mathcal L_{T,1}(H))/2=1/2+O(a_T^3)$. The sharp budget here uses a fresh draw on each call.

[Appendix A's calibrated cubic-moment estimation](appendix-a-cayley-label-information.md#ou-folded-prime-three-partitions) also has a sixth-power logarithmic scale. The common simulator here supplies the converse for arbitrary adaptive quantum probes and the exact Gaussian constant.

**An observable obstruction from a shared ordinate.** Now all three slots use one $\Gamma$, with all $18$ offsets still independent. Choose the quotient generator so that $c(u_s)=s_1s_2s_3\in\{\pm1\}\subset\mathbb Z/3$. Reversing both class names leaves the result unchanged. For one side $J$, put

$$
b_J(\gamma)=k^3\prod_{p\in J}\cos(\gamma\log p),\qquad
\Pr(c=\pm1\mid\gamma)=\frac{1\pm b_J(\gamma)}2.
$$

The slots are independent conditional on $\Gamma$. The event $c(X_J)-c(Y_J)+c(Z_J)=0$ has exactly the class patterns $(+,-,+)$ and $(-,+,-)$. The single-side probabilities of returning to $V$ are consequently

$$
P_{J,\mathrm{shared}}=\frac{1-\mathbb E_T b_J^2}{4},\qquad
P_{J,\mathrm{ind}}=\frac{1-(\mathbb E_T b_J)^2}{4},\qquad
P_{J,\mathrm{shared}}-P_{J,\mathrm{ind}}=-\frac{\operatorname{Var}_T(b_J)}4.
$$

Here $\mathbb E_T b_J=O(e_T)$ because every mixed frequency of the three distinct primes is not a prime power. Expanding $\prod_{p\in J}\cos^2(\gamma\log p)=2^{-3}\prod_{p\in J}(1+\cos(2\gamma\log p))$ retains finite exponents $0,\pm2$. Pure single-coordinate modes give prime squares $p^2$ with Landau coefficient $-a_T\log p/p$, and mixed modes again have no main term. Therefore

$$
\begin{aligned}
P_{J,\mathrm{shared}}
&=\frac14-\frac2{\pi^6}
+a_T\frac2{\pi^6}\sum_{p\in J}\frac{\log p}{p}+O(e_T),\\
P_{J,\mathrm{ind}}&=\frac14+O(e_T^2).
\end{aligned}
$$

Shared Haar phases give $\mathbb E b_J^2=k^6/8$, so that model's own baseline is $1/4-2/\pi^6$. The independent Haar-phase baseline is $1/4$. The shared model has a positive first-order prime-square term relative to its own baseline, and the independent model has the cubic prime term in its full process law proved above. The [existing phase-persistence setting](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7312580483) and [full rotation readout](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7312865736) study conditionally independent signs with persistent phases. This comparison fixes the first-harmonic offset density and the inverse middle slot of the ternary operation. Its single-side quotient return is also recoverable from the full population law by the two-call inverse above.

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="hexagram-mod4-gates-and-red-lines" height="540"}
**Exact `8 + 24 + 32 = 64` Mod-4 Divisibility Split of the 64 Bilateral Hexagram Rotor Gates (`hexagram-mod4-gates-and-red-lines`).** Inside the rotation-vector ball, the central cyan bead marks the identity landing `1 · κ = 1` (`8` pure $d_H = 0$ gates), the six violet axial poles mark `i, j, k · κ = 0` (`24` double-flip $d_H = 2$ solid violet `PASS` arrows, with the default still showing `Qian · Zhen` at `(0, 0, 0, 1) ∈ ℤ⁴`), and the inner magenta cube and shell mark `(±½, ±½, ±½, ±½) · κ = 1/4` (where dragging the amber current-gate handle or bottom rail across the `32` odd-flip gates switches to dashed magenta `BLOCKED` arrows and rings; anchored by [@thm-ou-ch15-omega-axiom-free-anchors] and [@thm-ou-ch15-rh-bridge-robin-wilson-anchors]).
:::

---

## 15.5.4 Epistemic Balance Sheet, the Six-Prime Robin Certificate Interface, and Three Unclosed Red Lines {#sec-ou-ch15-5-4}

Upholding our repository-wide rule that defining a structure never substitutes for proving a theorem and interactive geometry never upgrades epistemic warrant, we lock in the formal model definition, exact rational audit, five-row epistemic stratification table, classical literature boundaries, and three unclosed red lines.

::: {.definition #def-ou-ch15-projection-bridge-and-hexagram-synthesis title="Cross-Ledger Nyquist Projection Bridge, First/Second Orthogonality Spacetime Law, and 64-Hexagram Mod-4 Gate Architecture (MODEL)"}
On the ternion manifold $\mathbb{T}_3(\mathbb{Q})$ and minimal circular-arc spacetime body $\mathcal{B}_\Omega$, define the **`OMEGA//UNIFY-BRIDGE` Structural Synthesis** (`MODEL`):

1. **Cross-ledger projection.** The model compares angular and slope differences in a tangent chart on the real sphere. Classical RH supplies the arithmetic input for the uniform bound on the normalized Gram reading of the prime-power staircase. The interpretation of the critical line as a projection of a smooth prime-rotor flow is a model assumption. The model compares scales using Gram covolumes, seesaw duality, the product formula and the balance of two terms at $m_* = \sqrt{x}$.
2. **First/Second Orthogonality Spacetime Equivalence**: Replaces tangent-chart parallel transport by origin-free heap equivalence $(a, b) \sim_\Omega (c, d) \iff [a, b, d] = c$, pairing the first orthogonal half-turn $\kappa(\mathbf{q}_0, \mathbf{q}_1) = \frac{1}{2}$ ($\perp^1$) with spatial slice unfolding ($\mathcal{D}$) and the autoparallel second orthogonal step $\kappa(\mathbf{q}_0, \mathbf{q}_2) = (2\cdot\frac{1}{2}-1)^2 = 0$ ($\perp^2$) with one complete structural time beat ($\Delta\tau,\; \mathcal{D}^2 = \Delta$);
3. **64-Hexagram Bilateral Mod-$4$ Gate Encoding**: On the unit seed $1$, $8+24=32$ gates pass the one-step divisibility test and the other $32$ give remainder $2$. The model interprets these outcomes as bosonic lattice transitions and fermionic half-spinor channels, respectively. When rational intermediate states are allowed, the output is integral exactly at prefixes whose cumulative coset increment is zero.
:::

::: {.example #ex-ou-ch15-hexagram-seesaw-robin-audit title="Quantitative Audit: Three-Axis Orthogonality Equivalence, Mod-4 Hexagram Counts and Paired Odd Closure, X = 64 Seesaw Saddle, and Six-to-Eight-Prime Primorial Robin Margins"}
We verify all four quantitative pillars of this section in exact rational arithmetic and double-precision logarithms (`manual derivation` / `NUM`):

1. **First/Second Orthogonality Equivalence Across All Three Pure Axes $\mathbf{u} \in \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$**: From $\mathbf{q}_0 = (1,0,0,0)$, each $\mathbf{q}_{1,\mathbf{i}} = (1,1,0,0)$, $\mathbf{q}_{1,\mathbf{j}} = (1,0,1,0)$, and $\mathbf{q}_{1,\mathbf{k}} = (1,0,0,1)$ has $\kappa(\mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}}) = \frac{1}{1\cdot 2} = \frac{1}{2}$; heap doubling $\mathbf{q}_{2,\mathbf{u}} = \operatorname{triad}(\mathbf{q}_{1,\mathbf{u}}, \mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}})$ gives $(0,2,0,0) \sim [0:1:0:0]$, $(0,0,2,0) \sim [0:0:1:0]$, and $(0,0,0,2) \sim [0:0:0:1]$, each satisfying $\langle\mathbf{q}_0, \mathbf{q}_{2,\mathbf{u}}\rangle = 0$, $\kappa(\mathbf{q}_0, \mathbf{q}_{2,\mathbf{u}}) = 0$, and $\operatorname{triad}(\mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}}, \mathbf{q}_{2,\mathbf{u}}) = 2\mathbf{q}_{1,\mathbf{u}} \sim \mathbf{q}_{1,\mathbf{u}}$, confirming $(\mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}}) \sim_\Omega (\mathbf{q}_{1,\mathbf{u}}, \mathbf{q}_{2,\mathbf{u}})$.
2. **Mod-$4$ Split Counts and Paired Odd-Gate Re-Entry into $\mathbb{Z}^4$**: For each of the $8$ inner trigrams $\mathbf{v}_a \in \{\pm 1\}^3$, there are $\binom{3}{0} = 1$ outer trigram at $d_H = 0$, $\binom{3}{2} = 3$ at $d_H = 2$, and $\binom{3}{1} + \binom{3}{3} = 3 + 1 = 4$ at odd $d_H \in \{1, 3\}$, yielding $8 + 24 + 32 = 64$. Taking the $d_H(0,1) = 1$ odd gate $\mathbf{L}_0 = (1,1,1,1)$, $\bar{\mathbf{R}}_1 = (1,-1,-1,1)$ ($\mathbf{v}_0 = (1,1,1)$, $\mathbf{v}_1 = (1,1,-1)$) gives single-beat half-integer output $\mathcal{G}_{0,1}(\mathbf{1}) = \frac{1}{4}(2, 2, -2, 2) = (\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}, \frac{1}{2}) \notin \mathbb{Z}^4$; whereas composing with its antipodal-conjugate odd gate $\mathcal{G}_{7,6}$ ($\mathbf{v}_7 = -\mathbf{v}_0$, $\mathbf{v}_6 = -\mathbf{v}_1$, $d_H(7,6) = 1$) yields $\mathcal{G}_{7,6}(\mathcal{G}_{0,1}(\mathbf{1})) = \frac{1}{16}(4\cdot\mathbf{1}\cdot 4) = (1, 0, 0, 0) \in \mathbb{Z}^4$, and composing with its transposed odd gate $\mathcal{G}_{1,0}$ ($d_H(1,0) = 1$) yields $\mathcal{G}_{1,0}(\mathcal{G}_{0,1}(\mathbf{1})) = \frac{1}{16}(4\mathbf{i})(-4\mathbf{j}) = (0, 0, 0, -1) \in \mathbb{Z}^4$! Both two-step computations allow the half-integral intermediate state.
3. **Strict Rational Seesaw Minimum at Scale $X = 64$**: $\mathcal{E}_{64}(8) = \frac{64}{8} + 8 = \mathbf{16}$ lies strictly below both neighbors $\mathcal{E}_{64}(7) = \frac{64}{7} + 7 = \mathbf{\frac{113}{7}} = 16 + \frac{1}{7} > 16$ and $\mathcal{E}_{64}(9) = \frac{64}{9} + 9 = \mathbf{\frac{145}{9}} = 16 + \frac{1}{9} > 16$.
4. **Exact Rational Robin Ratios Across Six-to-Eight-Prime Primorials ($M_6, M_7, M_8 > 5040$)**: Above the last classical exception $5040 = 2^4\cdot 3^2\cdot 5\cdot 7$ ($\frac{\sigma_1(5040)}{5040} = \frac{403}{105} \approx 3.838095 > e^\gamma\ln\ln 5040 \approx 3.816877$), the six-prime register $M_6 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 = \mathbf{30{,}030} > 5040$ of [`ORTHO//QUANTUM` §31.8](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) and [§38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)—together with $M_7 = 510{,}510$ and $M_8 = 9{,}699{,}690$, all certified in Lean by Clause 4 of [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] ([`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight) and [`robin_lt_223092870`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870))—yields:
   - **$M_6 = 30{,}030$**: $\sigma_1(30{,}030) = 3\cdot 4\cdot 6\cdot 8\cdot 12\cdot 14 = 96{,}768$; canceling $\gcd(96{,}768, 30{,}030) = 42$ gives $\frac{\sigma_1(30{,}030)}{30{,}030} = \mathbf{\frac{2{,}304}{715}} \approx 3.222378 < e^\gamma\ln\ln(30{,}030) \approx 4.155437$ (and even raising exponents to $2^2\cdot 3^2\cdot 5\cdot 7\cdot 11\cdot 13 = 180{,}180$ gives $\frac{224}{55} \approx 4.072727 < e^\gamma\ln\ln(180{,}180) \approx 4.440831$);
   - **$M_7 = 510{,}510 = 17 M_6$**: $\frac{\sigma_1(510{,}510)}{510{,}510} = \frac{2{,}304}{715}\cdot\frac{18}{17} = \mathbf{\frac{41{,}472}{12{,}155}} \approx 3.411929 < e^\gamma\ln\ln(510{,}510) \approx 4.587868$;
   - **$M_8 = 9{,}699{,}690 = 19 M_7$**: $\frac{\sigma_1(9{,}699{,}690)}{9{,}699{,}690} = \frac{41{,}472}{12{,}155}\cdot\frac{20}{19} = \mathbf{\frac{165{,}888}{46{,}189}} \approx 3.591504 < e^\gamma\ln\ln(9{,}699{,}690) \approx 4.947907$.
:::

The five-row stratification table below partitions every module of our synthesis according to the repository's strict epistemic tiers, separating kernel-checked mathematics from open physical unification problems:

| Proposition Module | Epistemic Warrant | Current Status and Strict Boundary Verdict |
| :--- | :---: | :--- |
| **1. Classical RH and Dirichlet GRH** | **`LEAN ✓`** (classical 3-axiom stack) | Verified by the Lean 4 kernel in `D5/S3/Zeros/GRH` under standard `Mathlib` definitions (Clause 1 of [@thm-ou-ch15-rh-bridge-robin-wilson-anchors]), relying on `{propext, Classical.choice, Quot.sound}` and real/complex analysis |
| **2. Zero-Axiom Arc Cell, $\perp^1/\perp^2$ Law & $64$-Hexagram Split** | **`LEAN ✓ · Axiom-free`** $+$ **`manual derivation · NUM`** | Nine `OmegaMath` anchors satisfy `axioms = []` ([@thm-ou-ch15-omega-axiom-free-anchors]); paired with geodesic doubling ([@thm-ou-ch15-heap-orthogonality-taiji-anchors]) and finite integer quaternion algebra, the `64 = 8 + 24 + 32` mod-$4$ split closes $100\%$ decidably |
| **3. $\zeta$-Free Arithmetic Descent of RH into `OmegaMath`** | **`LEAN ✓`** ($\omega(n)\le 8$) $\to$ **`OPEN`** (all-rank axiom-free) | **Red Line 1 (Axiom Isolation)**: Importing classical RH directly would infect `OmegaMath` with `Classical.choice` and completed infinity; `trureturing` certifies Robin's bound for $n > 5040$ with $\omega(n) \le 8$ (covering $M_6 = 30{,}030$ through $n < 223{,}092{,}870$), while an all-rank $\zeta$-free zero-axiom rational bridge remains `OPEN` |
| **4. Compact Definite Arcs $\to$ Lorentzian QFT** | **`LEAN ✓`** (4D Wilson lattice) $\to$ **`OPEN`** (arc/Regge continuation) | **Red Line 2 (Metric Analytic Continuation)**: Both Rallis seesaw lifts and the 3D *Taiji* sphere live on compact definite spaces; 4D hypercubic Wilson reflection positivity (`wilson_reflection_positivity`) is proved, whereas discrete rational circular-arc and conformal-mode Regge OS reflection positivity remain `OPEN` |
| **5. Physical Four-Force Couplings & Mass Spectrum** | **`MODEL`** / **`OPEN`** (`4/4` witnesses vs. `0/4` zero-fit) | **Red Line 3 (No Over-Extrapolation to TOE)**: Proving RH in number theory **does not solve** a physical Theory of Everything; minimal arcs and $64$ hexagram gates supply a discrete symmetry skeleton, not a parameter-free derivation of $\alpha^{-1} \approx 137.035999$, $G_N$, or three-generation fermion masses ([@prob-ou-q1-action-and-ew]–[@prob-ou-q4-lorentzian-gravity-and-dark-energy]) |

::: {.remark #rem-ou-ch15-robin-os-alpoge-boundaries title="Literature Boundaries: Robin's Criterion, Osterwalder–Schrader Positivity, MUB Purity, and Automorphic Seesaw Duality (Literature / OPEN)"}
**Literature results, not formalized in this repository beyond the theorem boxes above.** Four classical and external pillars frame the boundaries of this section:

1. **Robin's Divisor-Sum Criterion**: G. Robin (*J. Math. Pures Appl.* (9) **63**, 187–213, 1984) proved that `RiemannHypothesis` holds if and only if $\sigma_1(n) < e^{\gamma_{\mathrm{EM}}} n \ln\ln n$ for every integer $n > 5040$; Clause 4 of [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] proves the unconditional $\omega(n) \le 8$ and $5040 < n < 223{,}092{,}870$ cases directly by elementary exponent normal forms without invoking RH, whereas Robin's full equivalence and a transcendental-free rational reformulation are not formalized in `OmegaMath`.
2. **Osterwalder–Schrader Reflection Positivity and Wilson Lattice Gauge Theory**: Reconstructing a relativistic Wightman quantum field theory with a positive-definite Hilbert space and causal unitary time evolution from Euclidean correlators rests on reflection positivity due to K. Osterwalder and R. Schrader (*Commun. Math. Phys.* **31**, 83–112, 1973; **42**, 281–305, 1975), with compact lattice gauge reflection positivity established by K. G. Wilson (*Phys. Rev. D* **10**, 2445–2459, 1974) and K. Osterwalder & E. Seiler (*Ann. Phys.* **110**, 440–471, 1978).
3. **Mutually Unbiased Basis Collision-Purity Parallel**: On a prime-power-dimensional Hilbert space, complete mutually unbiased bases (W. K. Wootters & B. D. Fields, *Ann. Phys.* **191**, 363–381, 1989; A. Klappenecker & M. Rötteler, *LNCS* **2948**, 137–144, 2004) obey collision-probability conservation $\sum_{b=0}^{d}\sum_{m=1}^{d} p_{b,m}^2 = 1 + \operatorname{tr}(\rho^2)$ ($x^2 + y^2 + z^2 = 2\operatorname{tr}\rho^2 - 1 \le 1$ across the three orthogonal Pauli bases for $d = 2$), offering a quantum-information literature parallel to the rational spinor partition $\kappa_+ + \kappa_- \equiv 1$.
4. **Rallis Inner-Product Formula, Kudla Seesaw Duality, and the 2026 Formal Proof**: Doubling inner-product formulas for $\theta$-lifts originate with S. Rallis (*Compos. Math.* **51**, 333–399, 1984) and seesaw dual reductive pairs with S. S. Kudla (*Progr. Math.* **46**, 244–268, 1984); Levent Alpöge's November 20, 2026 `175,187`-module Lean 4 proof and the ~$76{,}000$-line [`lsernau/grh-lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md) compact edition imported in `D5/S3/Zeros/GRH` are documented in [Chapter 3, §3.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) and [Appendix B, §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger).
:::

::: {.problem #prob-ou-ch15-three-unclosed-red-lines title="Three Unclosed Red Lines Across Stacks: Zeta-Free Zero-Axiom Arithmetic Bridge, Discrete Circular-Arc OS Positivity, and Zero-Fit Physical Couplings"}
Advancing `OMEGA//UNIFY` toward genuine cross-stack closure with `OmegaMath` requires discharging three explicit mathematical and physical proof obligations (`OPEN`):

1. **Red Line 1 (Axiom Isolation — A $\zeta$-Free Constructive Arithmetic Bridge into Zero-Axiom `OmegaMath`)**: Without importing `Classical.choice`, real/complex continua $\mathbb{R}/\mathbb{C}$, or transcendental $\zeta(s)$ and $e^\gamma\ln\ln n$, formulate and prove inside strictly zero-axiom `OmegaMath` (`axioms = []`) a purely rational divisor-sum inequality or finite Gram covolume bound extending Clause 4 of [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] ($M_6 = 30{,}030$ through $\omega(n) \le 8$) to arbitrary finite prime rank as an `#eval`-computable constructive convergence lemma. The classical written all-rank success index is established in [Appendix C](appendix-c.md#sec-ou-appc-robin-explicit-precision); the strict `axioms=[]` proof obligation remains.
2. **Red Line 2 (Metric Analytic Continuation — Discrete Rational Circular-Arc Osterwalder–Schrader Positivity)**: Beyond 4D hypercubic compact-group Wilson reflection positivity ([`wilson_reflection_positivity`](lean:D5/S3/Quantum/Gauge/LatticeReflectionPositivity4D.wilson_reflection_positivity)), prove discrete Osterwalder–Schrader reflection positivity and real-time Lorentzian Hilbert-space reconstruction for circular-arc partition functions on $\mathcal{B}_\Omega \subset \mathbb{T}_3(\mathbb{Q})$—ensuring microscopic causal unitarity under continuation from compact definite $\mathrm{SU}(2)\times\mathrm{SU}(2)$ to the noncompact Lorentzian cone while resolving the helicity-$\pm 1$ vector and unbounded conformal-mode reflection-positivity obstructions of [@prob-ou-q4-lorentzian-gravity-and-dark-energy], part 1.
3. **Red Line 3 (No Over-Extrapolation to Physical Couplings and TOE)**: Uphold without compromise that proving RH in number theory does **not** solve a physical Theory of Everything; construct a falsifiable dynamical renormalization-group and weight-selection action atop $\mathcal{B}_\Omega$ and the $64$ bilateral rotor gates capable of clearing all `0/4` zero-fit gates of [@prob-ou-q1-action-and-ew]–[@prob-ou-q4-lorentzian-gravity-and-dark-energy] to derive the fine-structure constant $\alpha^{-1} \approx 137.035999$, Newton's constant $G_N$ ($v/M_P \sim 10^{-17}$ and $\Lambda\ell_P^2 \sim 10^{-122}$), and the three-generation fermion mass and mixing spectrum with zero post-hoc parameter fitting.
:::

## A zeta-free finite certificate at arbitrary prime rank {#ou-arbitrary-prime-rank-rational-bound}

`ARGUED` Let $c(x)$ be the binary depth of a positive integer $x$, defined by $2^{c(x)}\le x<2^{c(x)+1}$. For every integer $n\ge16$, put $B=c(n)$ and $L=c(B)$. The following purely rational divisor-sum bound has no restriction on the number of distinct prime factors or their exponents.

$$
(L-1)\sigma_1(n)<6nL^2.
$$

Its order in $L$ is optimal up to an absolute multiplicative constant. It gives an elementary finite-rank bound toward the first red line, with a separate exact convergence certificate for the Euler factors below. The Robin constant and sharp Robin threshold are a stronger arithmetic target.

For a finite set $S$ of distinct primes define

$$
P=\prod_{p\in S}(1-p^{-1})^{-1},\quad \mu=\sum_{p\in S}\frac{c(p)}{p-1},\quad T_K=\sum_{\sum_p c(p)a_p\le K}\prod_{p\in S}p^{-a_p},\qquad R=\prod_{p\in S}(1-(3/2)^{c(p)}/p)^{-1}.
$$

Here $a_p$ are nonnegative integers and every sum and product is finite. With $q=3/2$, the exact rational certificate is

$$
0\le P-T_K\le\min\left(\frac{P\mu}{K+1},Rq^{-K-1}\right).
$$

To see this, for each prime put $r=1/p$. Use a finite variable $J_p$ of weights $(1-r)r^j$ for $0\le j\le K$ and $r^{K+1}$ at $j=K+1$. The weights sum to one by telescoping and $\Pr(J_p\ge j)=r^j$ for $1\le j\le K+1$. Take product weights and $W=\sum c(p)J_p$. The weight of $W\le K$ is exactly $T_K/P$, since $c(p)\ge1$. The indicator sum for $J_p$ gives $\mathbb E J_p\le1/(p-1)$, hence the weight of $W>K$ is at most $\mu/(K+1)$. For the geometric bound let $v=q^{c(p)}$ and use the finite telescoping identity $v^{J_p}=1+(v-1)\sum_{j=1}^{J_p} v^{j-1}$. This gives $\mathbb E v^{J_p}\le(1-r)/(1-vr)$ by the finite geometric sum, where $vr\le(3/4)^{c(p)}\le3/4$. Multiply these inequalities and use $q^W\ge q^{K+1}$ on the discarded set. Induction on $c\ge1$ gives $2(3/2)^c\le 2^c+1$: the first case is equality, and the next-step slack is $(2^c-1)/2$. Since $p\ge2^{c(p)}$, each factor $(p-1)/(p-q^{c(p)})$ of $R/P$ is at most two. Also $(2/3)^2<1/2$. In particular $K+1\ge2(|S|+m)$ suffices for relative error at most $2^{-m}$ for every positive integer $m$.

The truncated sum is computable without enumerating the exponent box. Initialize $A_0=1$ and $A_j=0$ for $1\le j\le K$. For each prime in $S$, visit $j=c(p),\ldots,K$ in increasing order and replace $A_j$ by $A_j+A_{j-c(p)}/p$. Then $T_K=\sum_{j=0}^K A_j$, by the coefficient recurrence for multiplication by the truncated geometric polynomial with step $c(p)$. This supplies a finite rational certificate and an explicit uniform truncation bound for any given prime list.

To prove the divisor-sum inequality, first let $S$ be any set of primes at most an integer $B\ge2$ and put $L=c(B)$. For each positive integer $u\le B$ the product of the distinct primes in $S$ dividing $u$ divides $u$, hence $\sum_{p\in S,p\mid u}c(p)\le c(u)$. Summation gives $\sum_{p\in S} c(p)\lfloor B/p\rfloor\le(B-1)L$. For $v=\lfloor B/p\rfloor\ge1$ write $B=vp+s$ with $0\le s<p$. Then $2v(p-1)-(B-1)=(v-1)(p-2)+(p-1-s)\ge0$. These two elementary comparisons give $\mu\le2L$. For any $M\ge1$ use the same capped variables with cap $M$. Since $\sum_{k=0}^{M-1}1_{W>k}=\min(W,M)$, summing deficits gives $\sum_{k=0}^{M-1}(P-T_k)\le P\mu$. For $k\ge1$, every vector in $T_k$ has a distinct $d=\prod p^{a_p}<2^{2k}$, since $p<2^{c(p)+1}\le2^{2c(p)}$. Put $H_i=\sum_{d=2^i}^{2^{i+1}-1}1/d$. Pairing denominators $2d,2d+1$ yields $H_{i+1}\le H_i$. The first pair has sum $H_0+H_1=11/6$, and $H_2+H_3=535097/360360<3/2$. Consequently $T_0=1$ and $T_k\le(3/2)k+1/3$ for $k\ge1$. With $M=4L$, the deficit bound and $\mu\le2L$ give $2LP\le\sum_{k=0}^{M-1}T_k\le3M(M-1)/4+(M+2)/3$. Hence $P\le6L-5/6+1/(3L)<6L$.

For general $n\ge16$, use $B=c(n)$ and $L=c(B)\ge2$. Its primes larger than $B$ have $c(p)\ge L$, so their number $s$ satisfies $sL\le B$ by the product-divides-$n$ comparison. The sum of their reciprocals is at most $B/((B+1)L)<1/L$. The elementary inequality $\prod_i(1-x_i)\ge1-\sum_i x_i$ for $0\le x_i\le1$, obtained by induction, bounds their Euler product by $(1-B/[L(B+1)])^{-1}<L/(L-1)$. Multiply by the small-prime bound $6L$. Finally the divisor identity $\sigma_1(n)/n=\sum_{d\mid n}1/d$ and finite geometric factors from the prime exponents bound this ratio by the combined Euler product. This also gives the stronger $(L(B+1)-B)\sigma_1(n)<6nL^2(B+1)$.

For the lower order take $n=(2^j)!$, $j\ge3$. Every $d\le2^j$ divides $n$, so $\sigma_1(n)/n\ge\sum_{d\le2^j}1/d\ge j/2$ by dyadic blocks. Also $n\le2^{j2^j}$, hence $c(c(n))\le j+c(j)\le2j$. The lower bound is therefore at least $c(c(n))/4$ along integers of unbounded prime rank. The derivation uses finite factorization, integer powers, rational sums, and the elementary dyadic comparisons throughout. The exact replay checked $n=16,\ldots,10000$ and 96 truncation cases on the first sixteen prime ranks, including a $2^{-10}$ relative-error certificate at the prescribed cutoff for each rank. These checks and the written proof precede strict Omega kernel formalization.

## A finite omitted-prime cutoff and smoothing certificate {#ou-finite-omitted-prime-smoothing}

`ARGUED` Keep the arbitrary-rank binary depth bound above. Let $n\ge16$, $B=c(n)$, $L=c(B)$, and $U=6L^2(B+1)/(L(B+1)-B)$. Let $S$ be the distinct primes dividing $n$. Retain $R=\{p\in S:p\le Y\}$ and omit $O=S\setminus R$ for an integer $Y\ge1$. We use two probability laws on independent exponent rows. In the divisor law the exponent $e_p=j$, $0\le j\le v_p(n)$, has probability proportional to $p^{-j}$. In the inverse Euler law the uncapped geometric probability is $(1-1/p)p^{-j}$ for $j\ge0$. For all cutoffs below $M=K+H$, where $K\ge0$, $H\ge1$ are integers, the latter law is represented exactly by capping each exponent at $M$. Its row weights, in common integer denominator $p^M$, are $(p-1)p^{M-j-1}$ for $j<M$ and one at $j=M$. The row sum is $p^M$. A term with any exponent at least $M$ already has binary depth at least $M$, so this capping preserves all below-$M$ product decisions.

Write $W=c(\prod_{p\in S}p^{e_p})$ and $V=c(\prod_{p\in R}p^{e_p})$. For $X=W,V$ let $F_X(t)=\Pr(X\le t)$ and $A_X(K,H)=H^{-1}\sum_{t=K}^{K+H-1}F_X(t)$. The hard event is the exact integer comparison $\prod p^{e_p}<2^{t+1}$. Define

$$
D=1-\prod_{p\in O}(1-\Pr(e_p>0)),\qquad
J=\sum_{p\in O}(c(p)+1)\mathbb E e_p .
$$

For every retained threshold $t$ and window $[K,K+H-1]$,

$$
0\le F_V(t)-F_W(t)\le D,\qquad
0\le A_V(K,H)-A_W(K,H)\le\min(D,J/H).
$$

Indeed $W\ge V$, and the discarded event $V\le t<W$ requires at least one nonzero omitted exponent. Independence gives its enclosing event mass $D$ exactly. On each exponent vector the number of discarded thresholds in the length-$H$ window is at most both $H$ and $W-V$. The comparison $2^{c(p)+1}>p$ and the integer product bound give $W-V\le\sum_{p\in O}(c(p)+1)e_p$. Averaging proves the displayed smoothing bound. Each row in either finite law is rational, and both differences are exactly nonnegative integer weighted sums divided by the corresponding box product normalizer (and by $H$ for the window). The number of discarded thresholds of a nonnegative integer cost $w$ below a cap $M$ is $\min(w,M)$. Thus finite layer counting and exchanging two finite sums supply the exact cutoff-deficit identity.

For nonempty $O$ put $q=\min O$. The probability of a nonzero exponent satisfies $\Pr(e_p>0)\le1/p$ for divisor rows and equals $1/p$ for geometric rows. The divisor inequality follows because removing the last term from the finite geometric row leaves its tail after multiplying by $1/p$. The mean exponent is no greater than the uncapped geometric mean $1/(p-1)$ for either law, by the same tail comparison at every exponent level. Since $\prod_{p\in O}p$ divides $n$, $\sum_{p\in O}c(p)\le B$ and $|O|\le\lfloor B/c(q)\rfloor$. Therefore

$$
D\le\frac{\lfloor B/c(q)\rfloor}{q},\qquad
J\le\frac{B+|O|}{q-1}.
$$

Both errors vanish if $O$ is empty. Let $Z_S=\sigma_1(n)/n$ for divisor rows, or $Z_S=\prod_{p\in S}(1-1/p)^{-1}$ for Euler rows, and $Z_R$ the retained normalizer in either case. The previous arbitrary-rank proof bounds both $Z_S<U$. The omitted-prime event mass in the unnormalized reciprocal sum is exactly $Z_S D=Z_S-Z_R$ (using the uncapped geometric law for the full Euler sum). The full-mass-normalized cutoff comparison expressed in units $Z_S$ thus has error bounded by $U\min(D,J/H)$, and the unnormalized omitted mass by $UD$. In particular for rational error tolerance $\varepsilon>0$, the integer choice $Y\ge\max(1,\lceil UB/\varepsilon\rceil)$ gives both hard and smoothed errors in units $Z_S$, as well as discarded mass, at most $\varepsilon$. This constructive truncation uses only finite integer factorization, powers, sums and rational comparisons, with no additional prime distribution premise. The compiled capped-row normalizer, arbitrary box mass and layer-count identities give a formal finite arithmetic route toward the complete bound.

Before turning to the philosophical synthesis of the [Coda](coda.md), step into the complete five-card interactive 3D reasoning workbench **`OMEGA//UNIFY-BRIDGE`** below to test every decidable rational gear alongside the three unclosed red lines:

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" height="620"}
**The `OMEGA//UNIFY-BRIDGE` Interactive Workbench: 3D *Taiji* Clifford Manifold, 64-Hexagram Mod-4 Gates, and RH Cross-Ledger Projection Bridge (`omega-unification-taiji-hexagram-rh-bridge-lab`).** Five integrated 3D and exact-rational cards span the entire capstone synthesis: (1) **Cross-Ledger Nyquist Projection Bridge**, contrasting the cyan equator, prime-rotor coil, and unit step on the violet sphere against magenta $1 + x^2 = 1/\kappa$ tangent pillars and the bottom strip's Chebyshev staircase residual; (2) **Four-Step Gram–Adelic Square-Root Seesaw**, pairing the violet Gram brick (`det G₃ = 1/4`) and Adelic log-norm ledger ($\prod_v\lvert r\rvert_v = 1$) with the violet beam balancing magenta tax $m$ against cyan remainder $X/m$ at $X = 64,\; m_* = 8$ ($16 < 113/7, 145/9$); (3) **Origin-Free Heap Equivalence & First/Second Orthogonality**, tracing the cyan step to the $\kappa = 1/2$ shell, the magenta doubled step to the $\kappa = 0$ boundary, and the dashed violet transported triple $[\mathbf{q}, g, h]$; (4) **3D True *Taiji* Clifford–Hopf Manifold & Three-Beat Return**, exploring the cut-open violet $\kappa_+ = \kappa_- = 1/2$ torus, cyan/magenta *Yang*/*Yin* bodies and $\mathrm{Lk} = +1$ spines, three-beat return $\mathbf{h}^3 = (-8,0,0,0) \sim 1$, and zero-crease S-arc runners; and (5) **64-Hexagram Mod-4 Gates & Three Unclosed Red Lines**, pairing the 3D landing ball with the clickable $8 \times 8$ gate matrix, the $M_6 = 30{,}030$ Robin margin bar, and the red `OPEN` evidence box of the three unclosed red lines.
:::
