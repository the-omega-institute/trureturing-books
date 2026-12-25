# Appendix B Classical-to-OmegaMath Dictionary and Evidence Ledger

This appendix provides four rapid-reference ledgers for the six volumes and the Continuation: a symbol-and-concept dictionary translating classical ZFC + real analysis into the zero-axiom rational framework $\mathbf{Math}_\Omega$, a six-tier epistemic evidence stratification ledger, a map of the 3D interactive laboratories together with all static figures and the overview presentation deck, and the live monograph verification statistics compiled automatically from the pinned `trureturing@dev` commit [{commit}](trureturing:). For the strict-library modules behind the six volumes, the paired axiom records of their core D5 theorems, and the empty-kernel replay checklist, see [Appendix A](appendix-a.md). The frozen declarations cited in the Continuation are linked where they are used.

## B.1 Classical-to-OmegaMath Symbol and Concept Translation Dictionary {#sec-om-appb-dictionary}

The lookup table below maps core concepts and symbols of classical ZFC + real/complex analysis to their infinity-free, transcendental-free replacements in $\mathbf{Math}_\Omega$, paired with chapter cross-links. Theorems that are zero-axiom on the strict backend form the backbone of the second column; the main exceptions are marked in place, and the listed chapters give the evidence for each item:

| Classical ZFC + $\mathbb{R}$ Symbol or Concept | $\mathbf{Math}_\Omega$ Replacement and Mechanism | Chapter Links |
| :--- | :--- | :--- |
| Real continuum $\mathbb{R}$ (Cauchy quotient, `Classical.choice`, `Quot.sound`) | Quotient-free homogeneous integer ratios `Omega.IntRatio`, projective circle $\mathbb{QP}^1$, and canonical integer ternion manifold $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ (`ARGUED`) | [Ch 1](ch01-axiom-omega-and-cic.md), [Ch 2](ch02-homogeneous-projective-line.md), [Ch 3](ch03-canonical-ternion-manifold.md) |
| Point at infinity $\infty$ and $1/0$ division blowup | Antipodal projective anchor $[1 : 0] \in \mathbb{QP}^1$ with positive denominator $P^2 + Q^2 = 1$ and finite readouts $\kappa = 0$, $s = 1$, Cayley image $(-1, 0)$ | [Ch 2](ch02-homogeneous-projective-line.md) |
| Transcendental $\pi$ (polygon limit and sphere normalization) | $\pi$-free rational Machin tangent chain (`machin_rational_chain`) with its two-sided brackets (`ARGUED`), and the $\pi$-free Catalan-factorial Haar functional $H(a,b,c,d)$ | [Ch 8](ch08-dfinite-jets-and-cayley-unification.md), [Ch 11](ch11-pi-free-haar-integration.md) |
| Euler's number $e$ (Euler's limit $(1+1/N)^N$) | Arbitrary-order D-finite exponential jet $\mathrm{Exp}_N(a\eta) \in J_N(\mathbb{Q})$ and exact on-sphere rational Cayley transform | [Ch 5](ch05-rational-cayley-rotations.md), [Ch 8](ch08-dfinite-jets-and-cayley-unification.md) |
| Golden ratio irrational $\varphi = (1+\sqrt{5})/2$ | Zero-axiom quadratic extension `QPhi` $= \mathrm{QuadPoly}(1, 1)$ (ordered pairs with $\varphi^2 = \varphi + 1$, Fibonacci power law, pentagonal Chebyshev closure) | [Ch 12](ch12-algebraic-extensions-and-schur-positivity.md) |
| Quadratic radical $\sqrt{2}$ (spinor scaling and CHSH bound) | Zero-axiom quadratic extension `QSqrt2` $= \mathrm{QuadPoly}(0, 2)$ (ordered pairs with $\delta^2 = 2$, exact CHSH square $(8,0)$, algebraic spinor scaling) | [Ch 12](ch12-algebraic-extensions-and-schur-positivity.md) |
| Transcendental angles and trigonometry $\theta, \sin, \cos, \arccos$ | Rational fidelity $\kappa$, spread $s = 1 - \kappa$, Bargmann 3-point loop invariant $B$, and Gram closure determinant $\det\mathbf{G}_3 = 1 + 2B - \Sigma\kappa \ge 0$ | [Ch 2](ch02-homogeneous-projective-line.md), [Ch 6](ch06-bargmann-gram-spherical-trigonometry.md) |
| Lie matrix exponential $e^X$, logarithm $\ln R$, Euler angles | 3D rational Cayley map $\mathbf{R}(\boldsymbol{\sigma}) \in \mathrm{SO}(3, \mathbb{Q})$ for ordinary Cayley parameters, dual MRP charts on $\operatorname{Ad}(S^3(\mathbb{Q}))$ with selected denominator $\ge 1/2$, and radical-free adjoint rotation $\operatorname{Ad}(p)$ | [Ch 5](ch05-rational-cayley-rotations.md) |
| Origin-anchored vector addition and Lie commutator $[X, Y]$ | Origin-free Prüfer–Baer ternion heap $[x, y, z]$, Lie triple curvature bracket, and signed spinor double cover `PythSpinor` | [Ch 4](ch04-heaps-and-lie-triple-curvature.md) |
| Infinitesimal limit $\lim_{h \to 0}$ and `Filter.Tendsto` derivative | Second-order nilpotent jet ring $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$ with exact two-term inverse and symmetric midpoint $\alpha = 1/2$ | [Ch 7](ch07-second-order-jet-calculus.md) |
| Tangent bundle $T_p M$, connection $\Gamma^k_{ij}$, smooth Stokes | Telescoping integrals (strict-backend theorem for commutative groups, `ARGUED` for non-Abelian heaps), choice-free simplicial cone homotopy ($dH + Hd = \mathrm{id}$), and osculating $\mathbb{T}_3(\mathbb{Q})$ arc manifold $\mathcal{M}_\Omega$ | [Ch 9](ch09-telescoping-stokes-and-arc-manifold.md) |
| Flat Fourier integral $\int_{\mathbb{R}} e^{-i2\pi\xi x}\,dx$ and complex $Y_\ell^m$ | Compact-sphere Peter–Weyl rational spin shells and integer-coefficient even Chebyshev kernels $E_n(\kappa) = U_{2n}(\sqrt{\kappa})$ | [Ch 10](ch10-peter-weyl-rational-spin-shells.md) |
| Continuous Lebesgue Haar integral $\int_{S^3} f\,d\mu$ (with $2\pi^2$) | Intrinsic $\pi$-free Catalan-factorial Haar functional $H(a,b,c,d) = \frac{(2a)!(2b)!(2c)!(2d)!}{4^m a!b!c!d!(m+1)!}$ and exact rational moment recurrence | [Ch 11](ch11-pi-free-haar-integration.md) |
| Static infinite prime set, complex $\zeta(s)$, $\ln p$, and $\sqrt{p}$ | Constructive Euclid prime escape, finite continued fractions, and integer quarter-depth; Adelic closure $\lvert x\rvert_\infty\prod_p\lvert x\rvert_p = 1$ (a frozen theorem built on Mathlib), Hurwitz free group $F_3$, and complex-free Hecke–Ramanujan PSD form $4p\langle f,f\rangle_{\mathbb{Q}} - \langle \widehat{T}_p f, \widehat{T}_p f\rangle_{\mathbb{Q}} \ge 0$ for mean-zero spherical harmonic polynomials $f$ (the low-degree margins at $p = 5$ are strict-backend theorems; the full spectral bound on $\mathrm{SO}(3)$ for the canonical sets $S_p$ with $p \equiv 1 \pmod 4$ is a literature result) | [Ch 13](ch13-computable-arithmetic-horizon.md), [Ch 14](ch14-adelic-closure-and-hurwitz-primes.md), [Ch 15](ch15-rational-hecke-ramanujan-spectrum.md) |
| Turing tape, mutable byte arrays, and irreversible logic gates | Non-Abelian $\Omega$-FRACTRAN quaternion spinor divisibility gates (paired with zero-axiom `Mat2` Cayley–Hamilton and mod-$5$ rank-one splitting) | [Ch 16](ch16-omega-fractran-and-nonabelian-stack.md) |
| External real clock $t \in \mathbb{R}$ and fixed background spacetime | Observer-internal rational structural time $\tau = \sum(\Delta\mathcal{I}_{\mathrm{Schur}} + \Delta b_1)$ and static-canvas memory split $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$ (`MODEL`) | [Ch 17](ch17-observer-universe-and-single-gradient.md) |
| `noncomputable` `Mathlib.Real` carrying three classical axioms | The import closure of the selected strict library roots (`OmegaInit`, `OmegaMath`) replays in an empty kernel with no transitive axiom dependencies. This core is separated from classical analysis by the one-way shadow functor $\Pi_{\mathbb{R}}$ (`OmegaShadowBridge`) | [Ch 1](ch01-axiom-omega-and-cic.md), [Ch 18](ch18-zero-axiom-kernel-and-shadow-bridge.md) |
| Finite instances of propositional logic, modular arithmetic, and mod-2 cohomology | Idempotent words, the five-prime ring modulo $2730$, and octahedral cochains on the finite code words $\{0,\dots,4095\}$ (one encoding, three different operations) | [Ch 20](ch20-idempotent-projections-and-boolean-kernel.md), [Ch 21](ch21-crt-2730-and-limb-streams.md), [Ch 23](ch23-rational-circle-and-octahedral-cochains.md) |
| An individual real number obtained from a Dedekind cut or Cauchy quotient | Computable streams of nested rational intervals with modulus $2^{-k}$, as in the Pell stream around $\sqrt2$; these give exactly the computable reals | [Ch 19](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-demarcation), [Ch 22](ch22-pell-interval-streams.md) |

## B.2 Six-Tier Epistemic Evidence Stratification Ledger {#sec-om-appb-epistemic-ledger}

Every claim across the monograph is assigned to one of six explicit epistemic tiers so that zero-axiom kernel proofs, one-way bridges, classical gauges, constructive derivations, computational certificates, conceptual models, and open frontiers remain strictly separated:

The classical analysis library contains frozen declarations for [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and for the [zeros of every Dirichlet $L$-function in the open critical strip](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re). [Chapter 15](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-rh-epistemology) gives their proof sources and axiom audit. The Cayley-radius example there is a Tier 4 manual algebraic derivation; it supplies no reverse bridge from rational finite matrices to global zero theory.

| Evidence Tier and Label | Repository Scope and Check Mechanism | Axiom Closure and Logical Boundary | Representative Coverage and Pointers |
| :--- | :--- | :--- | :--- |
| **Tier 1 — Strict libraries and core D5 theorems** | Selected strict library import closures replay in `mkEmptyEnvironment`. D5 theorems undergo paired builds, export comparison, and per-backend measurement | Strict library closures have no transitive axioms. The listed D5 theorems have `strict_omega.axioms` equal to `[]`. Each declaration row’s `axioms` records its official dependencies | Projective circle, ternion heaps and constant unit Lie triple curvature $K \equiv +1$, 3D Cayley rotations and singularity-free dual-chart half-bound ($\max(D_+, D_-) \ge 1/2$) plus unit-ball containment, Bargmann–Gram and rational spherical sine/Pythagorean laws, second-order jets with $\alpha$-sampling drift and midpoint Cayley conservation, all-order D-finite composition chain rule and Cayley–trig unification, simplicial cone homotopy, all-degree even-character fusion and $\pi$-free Peter–Weyl Haar orthonormality for all integer-spin characters, quadratic fields and rational Schur positivity, Euclid/CF/depth budgets, $S_5$ mod-$5$ non-cancellation and $F_3 \hookrightarrow \mathrm{SO}(3,\mathbb{Q})$ adjoint injectivity, norm-$5$ Hecke traces and margins, `Mat2` (with determinant multiplicativity and Cayley–Hamilton), non-Abelian FRACTRAN, and four explicit witnesses (non-commutativity, 6-beat `g120_spin` orbit, the orthogonal triad's normalized squared volume $\det\mathbf{G}_3 = \frac{1}{4}$, and $P_\Omega$ halting at $22$); see [Appendix A §A.1–§A.3](appendix-a.md#sec-om-appa-omegainit) |
| **Tier 2 — Layer-2 One-Way Shadow Functor** (`OmegaShadowBridge`, `LEAN ✓` Bridge) | `D5/S3/Quantum/AURICOmega/OmegaShadowBridge` exporting 11 public bridge theorems (with 10 private helpers) | Outer one-way projection $\Pi_{\mathbb{R}}$ with stratified axioms (`[]` $\to$ `propext` $\to$ `{Quot.sound, propext}` $\to$ classical closure); zero back-leakage into Layers 0–1 | Homomorphisms on `Omega.Nat`/`Omega.Int`/`Omega.IntRatio`, cross-multiplication quotient collapse, and real shadows of the Cayley circle and fidelity unit interval; see [Ch 18](ch18-zero-axiom-kernel-and-shadow-bridge.md) and [Appendix A §A.4](appendix-a.md#sec-om-appa-shadow-bridge) |
| **Tier 3 — Classical Mathlib Shadow Anchors** (`LEAN ✓` Classical Gauge) | Frozen `trureturing@dev` declarations built on Mathlib and cited in the main text of Volumes I–VI: [Appendix A §A.5](appendix-a.md#sec-om-appa-classical-anchors) indexes the classical continuum anchors among them, and the rest (such as the classical Riemann hypothesis and Dirichlet GRH) appear in the chapters that cite them, under the same evidence standard; live classified counts in [§B.4](#sec-om-appb-live-stats) | None has a strict-backend record, so none counts as zero-axiom. Where a declaration row records official `axioms`, the record is exactly `{propext, Classical.choice, Quot.sound}`; where the field is absent, the same set is only a permitted upper bound | 3D invariant-metric cross-bracket lock, spin-factor classification, Peter–Weyl coefficient density, Hermitian Schur minimum, adelic $p$-adic product formula, Toeplitz unit-circle criterion, Krylov bounds, and reversible QRAM |
| **Tier 4 — Constructive Manual Derivations & Literature Boundaries** (`ARGUED`) | Author- and reviewer-checked elementary algebraic proofs and bounded literature citations | Carries no Lean kernel badge; constructive higher-order results remain candidates for further zero-axiom formalization | Higher-shell actual-matrix Hecke spectral checks on $V_3 \dots V_6$ (the positivity of the leading principal minors is an exact Tier 5 `NUM` check) and rational Lorentz / Weinberg $3/8$ trace derivations ([Ch 15](ch15-rational-hecke-ramanujan-spectrum.md), [Ch 17](ch17-observer-universe-and-single-gradient.md)), one-way shadow bracketing of classical $\pi$ via alternating Machin series ([Ch 8](ch08-dfinite-jets-and-cayley-unification.md)), plus literature theorems such as Jacobi's $r_4(n)$, Eichler–Deligne–LPS bounds, Singer–Thorpe curvature decomposition, Hedberg's theorem, and classical Turing / Banach–Tarski / Hermite–Lindemann results |
| **Tier 5 — Exact Rational, Arb, and Lean Computational Certificates** (`NUM`) | Pure integer/fraction trajectories, exact rational PSD matrix shift certificates, rigorous Arb interval enclosures, and finite decidable Lean checks | Zero floating-point rounding drift; verifiable line by line via exact integer arithmetic (core finite witnesses `phalf_qhalf_noncommutative`, `g120_spin_six_beat_orbit`, `orthogonal_triad_excess_quarter`, and `p_omega_halts_at_22` are now promoted to Tier 1 zero-axiom frozen theorems) | $\mathbb{QP}^1$ anchor tables ([Ch 2](ch02-homogeneous-projective-line.md)), worked canonical ternions ([Ch 3](ch03-canonical-ternion-manifold.md)), $\eta = 1/2$ jet truncation ledgers ([Ch 8](ch08-dfinite-jets-and-cayley-unification.md)), `QSqrt2`/`QPhi` checks ([Ch 12](ch12-algebraic-extensions-and-schur-positivity.md)), pointwise $\mathbf{q}=(3,1,-2,4)$ verification and the $1092\times 1092$ exact rational shift certificate $M \succeq I_{1092}$ for the 2184-vertex graph $X^{5,13}$ ([Ch 15](ch15-rational-hecke-ramanujan-spectrum.md)), and the five-prime exponent ledger of the four-gate program $P_\Omega$, which halts at $22$ after $15$ transitions from $2^{17}$ ([Ch 16](ch16-omega-fractran-and-nonabelian-stack.md)) |
| **Tier 6 — Structural Unification Models & Genuine Open Frontiers** (`MODEL` and `OPEN`) | Separates interpretive syntheses (`MODEL`) from genuinely unsolved problems (`OPEN`) | `MODEL` claims never pose as deductive theorems; `OPEN` items retain unproved status without verification links | **`MODEL`**: `{0 · 1/2 · 1}` causal jet interpretation ([Ch 7](ch07-second-order-jet-calculus.md)), osculating manifold $\mathcal{M}_\Omega$ ([Ch 9](ch09-telescoping-stokes-and-arc-manifold.md)), primes as ultrametric curvature reclamation cores ([Ch 14](ch14-adelic-closure-and-hurwitz-primes.md)), rational internalization of critical Hecke spectra ([Ch 15](ch15-rational-hecke-ramanujan-spectrum.md)), and the observer-universe / static-canvas / TFT synthesis ([Ch 17](ch17-observer-universe-and-single-gradient.md)); **`OPEN`**: Extended RH for general number fields and Grand RH for higher automorphic $L$-functions, general Maass and $\mathrm{GL}_n$ ($n \ge 3$) Ramanujan–Petersson conjectures, standalone zero-axiom $\zeta(s)$ spectral theory without $\mathbb{R}/\mathbb{C}$, all-degree actual-matrix Hecke trace closure, non-isotropic Weyl/Ricci curvature coupling, and deriving $3+1$D Lorentzian Einstein equations and horizon unitarity from discrete ternary comparisons |

### B.2.1 How a Rational Matrix Records Squared Zero Multiplicity {#sec-om-appb-hilbert-multiplicity}

The resolvent example in [Chapter 15](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes) records multiplicity $m$ in a residue. Approximation theory can instead produce $m^2$: evaluation and derivatives through order $m-1$ at the same zero impose correlated constraints whose Gram energy must be computed together. We separate the finite rational calculation from the analytic interface it requires.

::: {.remark #rem-om-appb-hilbert-multiplicity title="Endpoint evaluation, finite-scale errors and Burnol's jet blocks (manual derivation and literature result)"}
**The finite rational calculation.** For an integer $m\ge1$, set

$$
H_m=\left[\frac1{i+j+1}\right]_{0\le i,j<m},\qquad
P_m(t)=t^{m-1}(1-t)^m,\qquad
q_m(t)=-\frac{P_m^{(m)}(t)}{(m-1)!}
       =\sum_{k=0}^{m-1}c_{m,k}t^k,
$$

where the binomial expansion gives

$$
c_{m,k}=m(-1)^k\binom{m-1}{k}\binom{m+k}{k+1}.
$$

Every complex polynomial $p$ of degree less than $m$ satisfies $\int_0^1p(t)q_m(t)\,dt=p(0)$. Here is the full boundary calculation: integrate $\int pP_m^{(m)}$ by parts $m$ times. The zeros of $P_m$ have orders $m$ at $1$ and $m-1$ at $0$, so the only surviving boundary term is $-p(0)P_m^{(m-1)}(0)=-p(0)(m-1)!$ at the lower endpoint. The remainder vanishes because $p^{(m)}=0$. Multiplication by the negative factor defining $q_m$ gives the identity.

Taking $p=t^j$ yields $H_mc_m=e_0$, where $c_m=(c_{m,0},\ldots,c_{m,m-1})^{\mathsf T}$ and $e_0=(1,0,\ldots,0)^{\mathsf T}$. The matrix is invertible: for a nonzero complex vector $a$, $a^*H_ma=\int_0^1|\sum a_kt^k|^2dt>0$, since a nonzero polynomial cannot vanish on an entire interval. Consequently,

$$
(H_m^{-1})_{00}=c_{m,0}=m^2,\qquad
\int_0^1q_m(t)^2dt=q_m(0)=m^2.
$$

This is the squared norm of **endpoint evaluation** $p\mapsto p(0)$, not the smallest eigenvalue. Cauchy--Schwarz gives the sharp bound

$$
|p(0)|^2\le m^2\int_0^1|p(t)|^2dt,\qquad
\min_{\deg p<m,\ p(0)=1}\int_0^1|p(t)|^2dt=\frac1{m^2},
$$

with the minimum attained by $p=q_m/m^2$. For example, $q_2(t)=4-6t$ gives $\int q_2=1$, $\int tq_2=0$ and $\int q_2^2=4$, rather than the cost $2$ of two independent unit constraints. The polynomial integrations used for the matrix identity can all be defined by the rational coefficient functional $t^j\mapsto1/(j+1)$, so that identity itself needs no continuum. This is a manual proof, not a formalization in the zero-axiom kernel.

**The exact conditions for an approximation obstruction.** In a complex Hilbert space, let $g$ be a target and $V_L$ a linear approximation space depending on $L>0$. Use an inner product conjugate linear in the first variable. Fix a finite label set $R$, integers $m_r\ge1$ and complex numbers $b_r$. Suppose vectors $X_{r,k}(L)\in V_L^\perp$ exist for $0\le k<m_r$ and satisfy, as $L\to\infty$,

$$
\langle X_{r,k},X_{s,l}\rangle\longrightarrow
\frac{\delta_{rs}}{k+l+1},\qquad
\sqrt L\,\langle X_{r,k},g\rangle\longrightarrow\delta_{k0}b_r.
$$

Put

$$
W_L=\sum_{r\in R}b_r\sum_{k<m_r}c_{m_r,k}X_{r,k}(L),\qquad
K=\sum_{r\in R}m_r^2|b_r|^2.
$$

Finite summation and $H_mc_m=e_0$ give $\|W_L\|^2\to K$ and $\sqrt L\langle W_L,g\rangle\to K$. For every $v\in V_L$, orthogonality gives $|\langle W_L,g\rangle|=|\langle W_L,g-v\rangle|\le\|W_L\|\|g-v\|$. Taking the infimum and, when $K>0$, dividing by the eventually positive $\|W_L\|^2$ yields

$$
\liminf_{L\to\infty}L\,\operatorname{dist}(g,V_L)^2\ge K;
$$

the case $K=0$ follows from nonnegativity. This proof uses a single scalar witness $W_L$ and never inverts a Gram matrix varying with $L$.

**Replacing limits with a finite-scale certificate (manual derivation).** The same argument answers a practical question: at a given $L>0$, how accurate must the Gram readings and target correlations be? Keep the finite label set and coefficients, write $a=(r,k)$ and $b=(s,l)$, and set $\mathsf H_{ab}=\delta_{rs}/(k+l+1)$. Still require actual vectors $X_a\in V_L^\perp$, but replace the limit assumptions with proved nonnegative error bounds

$$
\begin{aligned}
|\langle X_a,X_b\rangle-\mathsf H_{ab}|&\le\varepsilon_{ab},\\
|\sqrt L\,\langle X_{r,k},g\rangle-\delta_{k0}b_r|&\le\eta_{r,k}.
\end{aligned}
$$

Weight each error by the coefficients this witness actually uses:

$$
\begin{aligned}
w_{r,k}&=b_rc_{m_r,k},& C&=\sum_a|w_a|,\\
E&=\sum_{a,b}|w_a|\,|w_b|\varepsilon_{ab},&
T&=\sum_a|w_a|\eta_a.
\end{aligned}
$$

For $W=\sum_aw_aX_a$, the finite matrix identity and triangle inequalities give

$$
\bigl|\|W\|^2-K\bigr|\le E,\qquad
\bigl|\sqrt L\,\langle W,g\rangle-K\bigr|\le T.
$$

Thus, whenever $K>0$, the following bound holds at the given finite scale:

$$
L\,\operatorname{dist}(g,V_L)^2
\ge\frac{\max\{K-T,0\}^2}{K+E}.
$$

The complete argument needs only one more use of orthogonality. For every $v\in V_L$, the modulus of the scaled correlation above is at most $\sqrt L\|W\|\|g-v\|$, with $\|W\|\le\sqrt{K+E}$, and at least $\max\{K-T,0\}$. Square and take the infimum. This neither divides by a possibly zero $\|W\|$ nor requires a lower bound for the smallest eigenvalue of the perturbed Gram matrix. When $K=0$, all $w_a=0$; retain the nonnegative bound $0$ without writing $0/0$. For a fixed finite family, entrywise errors tending to zero recover the preceding asymptotic lower bound.

For example, uniform entrywise bounds $\varepsilon_{ab}\le\varepsilon$ and $\eta_a\le\eta$ give $E\le\varepsilon C^2$ and $T\le\eta C$. For a single block with $m=2$ and $b_r=1$, we have $w=(4,-6)$, $K=4$ and $C=10$. If $\varepsilon=1/1000$ and $\eta=1/100$ have been proved, then $E,T\le1/10$ and the certificate gives $L\operatorname{dist}(g,V_L)^2\ge1521/410$. This is an exact fraction example of error budgeting; it does not assert that any actual arithmetic vector family already satisfies these numerical bounds. Large endpoint-polynomial coefficients amplify errors even when no matrix inversion is used.

**Where frequency separation and height enter.** A concrete comparison model in $L^2(0,1)$ is $v_{r,k}(x)=x^ke^{-i\gamma_rLx}$, with distinct real frequencies $\gamma_r$ for different labels. With the inner-product convention above, its Gram entry is $J_{k+l}(L(\gamma_r-\gamma_s))$, where, for $p\in\mathbb N$,

$$
J_p(u)=\int_0^1x^pe^{iux}\,dx,\qquad
J_p(0)=\frac1{p+1},\qquad
|J_p(u)|\le\min\left\{\frac1{p+1},\frac2{|u|}\right\}\quad(u\ne0).
$$

The first bound integrates the absolute value. For the second, integrate the exponential directly when $p=0$. When $p\ge1$, integration by parts gives an upper endpoint term of modulus $1/|u|$, a zero lower endpoint term and a remainder at most $p\int_0^1x^{p-1}dx/|u|=1/|u|$. A same-frequency block is exactly $H_m$; a different-frequency block has error at most $2/(L|\gamma_r-\gamma_s|)$.

If an isometric realization has additionally been proved that places the actual vectors and these model vectors in the same Hilbert space with $\|X_a-v_a\|\le e_a$, expand $X_a=v_a+(X_a-v_a)$. The comparison error is at most $e_a\|v_b\|+e_b\|v_a\|+e_ae_b$, where $\|v_{r,k}\|=1/\sqrt{2k+1}$. For at least two frequencies, put $\Delta=\min_{r\ne s}|\gamma_r-\gamma_s|>0$. Using these comparison and different-frequency bounds as the entrywise budgets gives an aggregate bound

$$
E\le\frac{2C^2}{L\Delta}+2AD+D^2,\qquad
A=\sum_{r,k}\frac{|w_{r,k}|}{\sqrt{2k+1}},\qquad
D=\sum_a|w_a|e_a.
$$

For a single frequency, omit the first term. Target-correlation errors $\eta_a$ still require a separate proof. In the critical-line arithmetic application, $|w_{\rho,k}|=|c_{m_\rho,k}|/\sqrt{1/4+\gamma_\rho^2}$, so height, multiplicity, frequency separation and the constants in the actual comparison and target-correlation bounds must all be retained. An upper height cutoff alone supplies no uniform quantitative control of these quantities. In particular, if two frequencies move with $L$ and their difference is $c/L$ for $c\ne0$, their model Gram entry is $J_{k+l}(c)$, which in general does not tend to zero. This explains why a lower bound for a fixed finite family cannot directly establish a shrinking-gap or pair-correlation conclusion.

**A full-space error budget for actual jets (literature input and manual derivation).** Norm closeness between the actual vectors and a model is not a prerequisite: we can compare their inner products directly. We use the vectors and estimates in Burnol, *A lower bound in an approximation problem involving the zeros of the Riemann zeta function* (2002, [arXiv:math/0103058v2](https://arxiv.org/abs/math/0103058v2), the final jet-estimate theorem in §4 and the Gram-limit theorem in §5). Denote his unitary operator by $\mathcal V$ and use the analytically continued scalar multiplier

$$
v(s)=\left(\frac{s}{1-s}\right)^3
\pi^{1/2-s}\frac{\Gamma(s/2)}{\Gamma((1-s)/2)}.
$$

On $s=1/2+i\gamma$, we have $1-s=\overline s$, and the Gamma factors are finite and nonzero, so $|v(s)|=1$ pointwise. At a zeta zero, the Gamma ratio cannot simply be replaced by $\zeta(1-s)/\zeta(s)$: the uncontinued $0/0$ does not define this phase.

Take $L\ge1$, $\lambda=e^{-L}$ and labels $a=(s,k)$, $b=(z,l)$, where $s=1/2+i\gamma$, $z=1/2+i\omega$. The source's actual regularized jet is defined by a boundary limit in $L^2(0,\infty)$:

$$
Y_{s,k}^\lambda=
\lim_{\substack{w\to s\\\operatorname{Re}w<1/2}}
\mathcal V^{-1}Q_\lambda\mathcal V\psi_{w,k},\qquad
\psi_{w,k}(t)=(\log(1/t))^kt^{-w}\mathbf1_{(0,1]}(t),
$$

where $Q_\lambda$ is the orthogonal projection retaining $t\ge\lambda$. Existence of this limit is an analytic result of the source. Set $X_a=L^{-k-1/2}Y_a^\lambda$. The source supplies nonnegative constants $C_a,D_a$, independent of $\lambda$, such that $F_a=\mathcal VY_a^\lambda$ satisfies

$$
\begin{aligned}
F_a(t)&=0 &&(0<t<\lambda),\\
F_a(t)&=P_a(t)+R_a(t),\quad |R_a(t)|\le C_a
    &&(\lambda<t\le1),\\
|F_a(t)|&\le D_a\frac{(1+\log t)^2}{t} &&(t\ge1),\\
P_a(t)&=t^{-s}\sum_{j=0}^k\alpha_{a,j}(\log(1/t))^{k-j},\quad
\alpha_{a,j}=\binom{k}{j}v^{(j)}(s).
\end{aligned}
$$

These constants can be chosen uniformly for a fixed jet order and bounded heights; this source statement supplies no numerical constants uniform over all heights. Define

$$
\begin{aligned}
A_a&=\sum_{j=0}^k|\alpha_{a,j}|\,2^{k-j+1}(k-j)!,\\
Q_{ab}(L)&=\frac{C_bA_a+C_aA_b+C_aC_b+65D_aD_b}{L^{k+l+1}},\\
M_{ab}(L)&=\sum_{j=0}^k\sum_{h=0}^l
\frac{\overline{\alpha_{a,j}}\alpha_{b,h}}{L^{j+h}}
J_{k+l-j-h}(L(\omega-\gamma)).
\end{aligned}
$$

The full half-line inner product then satisfies $|\langle X_a,X_b\rangle-M_{ab}(L)|\le Q_{ab}(L)$. Here is the proof. Unitarity replaces the inner product by the integral of $F_a,F_b$. On the middle interval, expand the two principal/remainder cross terms and the remainder product; on the outer interval, retain the entire tail integral. For a nonnegative integer $r$, the substitutions $y=\log(1/t)$ and $y=\log t$ respectively give

$$
\begin{aligned}
\int_0^1t^{-1/2}(\log(1/t))^r\,dt&=2^{r+1}r!,\\
\int_1^\infty\frac{(1+\log t)^4}{t^2}\,dt
&=\sum_{r=0}^4\binom4r r!=65.
\end{aligned}
$$

Integration by parts gives the exponential moments in both identities. Thus $\int_\lambda^1|P_a|\le A_a$, and the four errors are bounded respectively by $C_bA_a,C_aA_b,C_aC_b,65D_aD_b$. Dividing by the normalization factor $L^{k+l+1}$ gives $Q_{ab}$. The substitution $t=e^{-Lx}$ in the principal integral gives exactly $M_{ab}$. The actual $t^{-s}$ modes have positive exponential sign, so their frequency difference here is $\omega-\gamma$, opposite to that of the earlier negative-exponential model.

To feed this into the certificate above, the target block at a single zero is $1/(k+l+1)$. Since $\overline{v(s)}v(s)=1$, only the lower terms need budgeting there; at distinct zeros, budget every finite summand. Explicitly, one may take

$$
\varepsilon_{ab}=Q_{ab}(L)+
\begin{cases}
\displaystyle\sum_{\substack{0\le j\le k,\ 0\le h\le l\\j+h\ge1}}
\frac{|\alpha_{a,j}\alpha_{b,h}|}{L^{j+h}(k+l-j-h+1)},&s=z,\\
\displaystyle\sum_{j=0}^k\sum_{h=0}^l
\frac{|\alpha_{a,j}\alpha_{b,h}|}{L^{j+h}}
\min\left\{\frac1{k+l-j-h+1},\frac2{L|\omega-\gamma|}\right\},&s\ne z.
\end{cases}
$$

All parameters here lie on the critical line, so $s\ne z$ ensures $\omega\ne\gamma$. For a fixed finite zero set and fixed orders, this gives $\varepsilon_{ab}=O(L^{-1})$; weighting these entries gives the actual-jet budget for $E$ above. It retains multiplier phases, lower derivatives and the $t\ge1$ tail. The same unitary representation supplies the target-correlation error $T$ below. A numerical certificate still needs concrete bounds for $C_a,D_a,v^{(j)}(s)$. Existence estimates at bounded heights supply neither these numbers nor control at moving heights or shrinking gaps.

**Explicit target-correlation errors (manual derivation).** The same unitary representation also supplies $T$. Retain the inner product conjugate-linear in its first slot, and set $g(t)=(1+\log t)\mathbf1_{(0,1]}(t)$ and $h=\mathcal Vg$. The target-correlation theorem and its proof in §5 of the same fixed version of Burnol's paper give

$$
h(t)=f(t)-\frac1t\int_0^tf(u)\,du,\qquad
f(t)=\frac{\sin(2\pi t)}{\pi t}.
$$

Since $f(t)=2\int_0^1\cos(2\pi tu)\,du$ and $|\sin x|\le|x|$, we have $|f'(t)|\le8\pi^2t/3$. Thus, for $0<u<t$, we have $|f(t)-f(u)|\le4\pi^2(t^2-u^2)/3$. Averaging over $u$ gives $|h(t)|\le C_0t^2$, where $C_0=8\pi^2/9$.

Let $\Phi_a(t)$ be the source's pointwise analytic continuation of $\mathcal V\psi_{w,k}$, evaluated at $w=s$. Then $F_a=Q_\lambda\Phi_a$, and on $0<t\le1$ the expansion $\Phi_a=P_a+R_a$ uses the same $\alpha_{a,j},C_a$ as above. This construction does not place a non-$L^2$ critical-line function $\psi_{s,k}$ in the unitary operator's domain. Apply unitarity first for $\operatorname{Re}w<1/2$, subtract the removed integral, and then take the boundary limit to obtain the exact identity

$$
\begin{aligned}
\langle Y_a^\lambda,g\rangle&=\beta_{s,k}
 -\int_0^\lambda\overline{\Phi_a(t)}h(t)\,dt,\\
\beta_{s,k}&=\int_0^1(1+\log t)(\log(1/t))^kt^{s-1}\,dt
 =\frac{k!}{s^{k+1}}-\frac{(k+1)!}{s^{k+2}}.
\end{aligned}
$$

Here the critical-line relation is $1-\overline s=s$. The second integral follows by $t=e^{-y}$ and integration by parts for exponential moments. For the first identity, the source's locally uniform principal-term and remainder estimates, together with $h(t)=O(t^2)$, justify passage to the limit. More explicitly, in a left neighborhood of $w=s$ choose a fixed $\sigma<1$: the integrand of the removed integral is bounded by a constant times $t^{2-\sigma}(1+|\log t|^k)+t^2$, an integrable function. On the left, the defining limit for $Y_a^\lambda$ converges in $L^2$, so pairing is continuous. The full half-line pairing transforms both the vector and the target: $\langle Y_a^\lambda,g\rangle=\langle F_a,h\rangle$. The outer contribution is already included in $\beta_{s,k}$ through unitarity.

For an integer $r\ge0$, define the explicit truncated exponential moment

$$
\begin{aligned}
I_r(L)&=\int_L^\infty y^re^{-5y/2}\,dy
 =e^{-5L/2}\sum_{j=0}^r
 \frac{r!}{(r-j)!}\left(\frac25\right)^{j+1}L^{r-j},\\
B_a(L)&=C_0\left(\sum_{j=0}^k|\alpha_{a,j}|I_{k-j}(L)
                 +\frac{C_a}{3}e^{-3L}\right).
\end{aligned}
$$

Integration by parts gives the finite sum for $I_r$. Insert $|h(t)|\le C_0t^2$ into the removed integral. Each principal term contributes $\int_0^\lambda t^{3/2}(\log(1/t))^{k-j}dt=I_{k-j}(L)$, and the remainder contributes $\int_0^\lambda t^2dt=e^{-3L}/3$. Hence

$$
\left|\sqrt L\,\langle X_a,g\rangle
       -\frac{\beta_{s,k}}{L^k}\right|
\le\frac{B_a(L)}{L^k}.
$$

For the scalar witness take $b_s=\beta_{s,0}=(s-1)/s^2$. Admissible bounds are then

$$
\eta_{s,k}=\begin{cases}
B_{(s,0)}(L),&k=0,\\
\displaystyle\frac{|\beta_{s,k}|+B_{(s,k)}(L)}{L^k},&k\ge1,
\end{cases}
\qquad
|\beta_{s,k}|=\frac{k!\,|s-k-1|}{|s|^{k+2}}.
$$

All jet orders and height dependence remain explicit. For a fixed finite family, the cutoff part $B_a(L)/L^k=O(e^{-5L/2})$, but higher target correlations also contain $\beta_{s,k}/L^k$. For example, the first-order term is $(s-2)/(Ls^3)$, so the entire $T$ cannot be treated as exponentially small. Substituting into $T=\sum_a|w_a|\eta_a$ gives $T=O(L^{-1})$, or exponential decay when only zeroth-order jets occur. Together with $E=O(L^{-1})$ above, this gives a $K-O(L^{-1})$ distance lower bound for the fixed family. Actual annihilation is still required; numerical use still needs concrete bounds for $C_a,D_a,v^{(j)}(s)$. No uniform estimate for moving heights or shrinking gaps is claimed.

**Removing the multiplier from the principal term (manual derivation).** The lower principal terms within a zero block come from differentiating $v(s)$, rather than from new zero constraints. An invertible triangular change of basis removes them exactly. Put $u=1/v$; near every critical-line point, $v$ is analytic and nonzero. Define

$$
\begin{aligned}
\widetilde Y_{s,k}^\lambda
 &=\sum_{j=0}^k\binom{k}{j}u^{(j)}(s)Y_{s,k-j}^\lambda,\\
\widetilde X_{s,k}
 &=L^{-k-1/2}\widetilde Y_{s,k}^\lambda
 =\sum_{j=0}^k\binom{k}{j}\frac{u^{(j)}(s)}{L^j}X_{s,k-j}.
\end{aligned}
$$

Leibniz's rule and $uv=1$ give the inverse transformation

$$
Y_{s,k}^\lambda
 =\sum_{j=0}^k\binom{k}{j}v^{(j)}(s)\widetilde Y_{s,k-j}^\lambda.
$$

Thus the first $m$ vectors span the same space at each fixed $L$. If $V_L$ is the dilation approximation space in §4 of the source or a subspace of it, $s$ is an actual zero of multiplicity $m_s$ and $k<m_s$, the annihilation relation there places every lower jet used here in $V_L^\perp$, so $\widetilde X_{s,k}\in V_L^\perp$. An arbitrary critical-line parameter cannot replace this zero condition.

Set $\widetilde F_a=\mathcal V\widetilde Y_a^\lambda$. The same Leibniz rule reduces its middle-interval principal term to

$$
\sum_{j=0}^k\binom{k}{j}u^{(j)}(s)
 \frac{d^{k-j}}{ds^{k-j}}\bigl(v(s)t^{-s}\bigr)
 =\frac{d^k}{ds^k}t^{-s}
 =t^{-s}(\log(1/t))^k.
$$

Hence $\widetilde F_a$ still vanishes for $t<\lambda$, equals this monomial principal term plus a remainder on the middle interval, and retains the full tail for $t\ge1$. Admissible constants are

$$
\begin{aligned}
\widetilde C_{s,k}
 &=\sum_{j=0}^k\binom{k}{j}|u^{(j)}(s)|C_{(s,k-j)},\\
\widetilde D_{s,k}
 &=\sum_{j=0}^k\binom{k}{j}|u^{(j)}(s)|D_{(s,k-j)},\qquad
\widetilde A_{s,k}=2^{k+1}k!.
\end{aligned}
$$

Substituting these into the middle-interval and tail integral proof above gives

$$
\begin{aligned}
\widetilde Q_{ab}(L)
 &=\frac{\widetilde C_b\widetilde A_a+
          \widetilde C_a\widetilde A_b+
          \widetilde C_a\widetilde C_b+
          65\widetilde D_a\widetilde D_b}{L^{k+l+1}},\\
\left|\langle\widetilde X_a,\widetilde X_b\rangle
 -J_{k+l}(L(\omega-\gamma))\right|
 &\le\widetilde Q_{ab}(L).
\end{aligned}
$$

The principal term is now an **exact finite-scale oscillatory matrix**: each equal-frequency block is $H_m$, with no lower corrections from multiplier derivatives. The distance certificate can use

$$
\widetilde\varepsilon_{ab}=\widetilde Q_{ab}(L)+
\begin{cases}
0,&s=z,\\
\displaystyle\min\left\{\frac1{k+l+1},\frac2{L|\omega-\gamma|}\right\},&s\ne z.
\end{cases}
$$

**The target must change with the basis.** Write $F(s)=(s-1)/s^2$; this scalar $F$ is distinct from the indexed functions $F_a(t)$. Conjugate-linearity in the first slot requires conjugating the change-of-basis coefficients. Thus

$$
\begin{aligned}
\widetilde\beta_{s,k}
 &=\sum_{j=0}^k\binom{k}{j}\overline{u^{(j)}(s)}\,\beta_{s,k-j}
 =(-1)^k\frac{d^k}{ds^k}\bigl(v(s)F(s)\bigr),\\
\widetilde b_s&=\widetilde\beta_{s,0}=v(s)F(s).
\end{aligned}
$$

To check the second equality, start with $\overline{u(s)}=v(s)$ on the critical line. Repeated differentiation along $s=1/2+i\gamma$ gives $\overline{u^{(j)}(s)}=(-1)^jv^{(j)}(s)$. Combine this with $\beta_{s,r}=(-1)^rF^{(r)}(s)$ and apply Leibniz's rule. Make the same finite linear combination of the boundary-continuation functions; the cutoff identity and $|h(t)|\le C_0t^2$ then give

$$
\begin{aligned}
\widetilde B_a(L)
 &=C_0\left(I_k(L)+\frac{\widetilde C_a}{3}e^{-3L}\right),\\
\left|\sqrt L\,\langle\widetilde X_a,g\rangle
       -\frac{\widetilde\beta_{s,k}}{L^k}\right|
 &\le\frac{\widetilde B_a(L)}{L^k},\\
\widetilde\eta_{s,k}
 &=\begin{cases}
\widetilde B_{(s,0)}(L),&k=0,\\
\displaystyle\frac{|\widetilde\beta_{s,k}|+\widetilde B_{(s,k)}(L)}{L^k},&k\ge1.
\end{cases}
\end{aligned}
$$

Here $I_k$ and $C_0$ have the explicit values given above. Take $\widetilde w_{s,k}=\widetilde b_sc_{m_s,k}$ and weight $\widetilde\varepsilon,\widetilde\eta$ to obtain $\widetilde E,\widetilde T$. The finite-scale distance certificate applies unchanged; since $|v(s)|=1$, its constant remains $K=\sum_sm_s^2|\widetilde b_s|^2=\sum_sm_s^2/|s|^2$.

For example, within a single zero block the error bounds for $(k,l)=(0,1)$ and $(1,1)$ are now $O(L^{-2})$ and $O(L^{-3})$, respectively, while $(0,0)$ remains $O(L^{-1})$. The first-order target principal term is

$$
\frac{\widetilde\beta_{s,1}}L
 =\frac1L\left(v(s)\frac{s-2}{s^3}
              -v'(s)\frac{s-1}{s^2}\right).
$$

**Explicit constants for the first two remainders (literature kernel formulas and manual derivation).** Numerical use requires concrete envelopes in place of existence constants. We derive them from the kernel formulas in §4, Theorems 4.7–4.11 of the same version of Burnol's paper. Write $\mathcal M f(t)=t^{-1}\int_0^tf(u)du$ and let $\mathcal U$ be the source's unitary operator satisfying $\mathcal V=(I-\mathcal M)^2\mathcal U$, with scalar multiplier $U(s)=((1-s)/s)^2v(s)$. For $s=1/2+i\gamma$, $|\gamma|\ge14$, define

$$
\begin{aligned}
D&=1/4+\gamma^2,\quad r=\sqrt D,\quad d=|s+2|=\sqrt{\gamma^2+25/4},\\
A_+&=\log\frac r{2\pi}+\frac1D+\frac1{\gamma^2},\quad
\nu=A_++\frac3{2D},\quad \mu=A_++\frac1{2D}.
\end{aligned}
$$

The digamma derivation below gives $0<A\le A_+$, $v'/v=A+3/(2D)$ and $U'/U=A-1/(2D)$, hence $|v'/v|\le\nu$ and $|U'|\le\mu$; here $|U|=1$. For the pointwise continuation $\varphi_{s,k}$ of $\mathcal U\psi_{s,k}$, the source's integration by parts gives, for $k=0,1$,

$$
\begin{aligned}
\varphi_{s,0}(t)&=\frac{\sin(2\pi t)}{\pi t}
 +\frac{s}{\pi t}\int_1^\infty u^{s-2}\sin(2\pi tu)du,\\
\varphi_{s,1}(t)&=\frac1{\pi t}\int_1^\infty
 (1+s\log u)u^{s-2}\sin(2\pi tu)du.
\end{aligned}
$$

The zeroth-order formula retains its boundary term. Absolute integration using $\int_1^\infty u^{-3/2}du=2$ and $\int_1^\infty u^{-3/2}\log u\,du=4$ gives $|\varphi_{s,k}(t)|\le b_k^{\mathrm U}/t$ for $t\ge1$, where $b_0^{\mathrm U}=(1+2r)/\pi$ and $b_1^{\mathrm U}=2b_0^{\mathrm U}$. On the small interval the same kernel expands as

$$
\varphi_{s,k}(t)-\frac{d^k}{ds^k}(U(s)t^{-s})
 =2(-1)^kk!\sum_{j\ge1}
 \frac{(-1)^j(2\pi t)^{2j}}{(2j+1)!}
 \frac{2j}{(s+2j)^{k+1}}\quad(k=0,1).
$$

The series converges absolutely and uniformly on $0\le t\le1$. Since $2j/|s+2j|\le1$ and $|s+2j|\ge d$, the respective remainders are at most $c_k^{\mathrm U}t^2$, where $c_0^{\mathrm U}=84$ and $c_1^{\mathrm U}=84/d$. The constant $84$ has a direct rational check: put $a_j=(44/7)^{2j}/(2j+1)!$ and $q=(44/7)^2/(28\cdot29)<1$. Using $2\pi<44/7$ and the ratio bound after term $13$ gives

$$
2\sum_{j\ge1}\frac{(2\pi)^{2j}}{(2j+1)!}
 <2\sum_{j=1}^{12}a_j+\frac{2a_{13}}{1-q}<84.
$$

Applying $(I-\mathcal M)^2$ termwise multiplies each $t^{2j}$ coefficient by $(2j/(2j+1))^2\le1$, so the remainder of $\Phi_{(s,k)}$ relative to its original principal term $P_{(s,k)}$ also satisfies the bound $c_k^{\mathrm U}t^2$. For the tail we must integrate the whole $\varphi_{s,k}$. Its small-interval principal term and remainder give the bounds

$$
\begin{aligned}
J_0&=2+c_0^{\mathrm U}/3,& K_0&=4+c_0^{\mathrm U}/9,\\
J_1&=4+2\mu+c_1^{\mathrm U}/3,&
K_1&=16+4\mu+c_1^{\mathrm U}/9,
\end{aligned}
$$

for $\int_0^1|\varphi_{s,k}(t)|dt$ and $\int_0^1|\varphi_{s,k}(t)|\log(1/t)dt$, respectively. With $y=\log t\ge0$, two Hardy averages give

$$
\begin{aligned}
|\mathcal M\varphi_{s,k}(t)|&\le(J_k+b_k^{\mathrm U}y)/t,\\
|\mathcal M^2\varphi_{s,k}(t)|&\le(K_k+J_ky+b_k^{\mathrm U}y^2/2)/t.
\end{aligned}
$$

In particular, Fubini's formula supplies the weight $\log(1/t)$ in the second average's integral over $0<t<1$; that contribution is retained. Thus admissible constants are

$$
\begin{aligned}
d_0^{\mathrm V}&=b_0^{\mathrm U}+8+7c_0^{\mathrm U}/9,\\
d_1^{\mathrm V}&=b_1^{\mathrm U}+24+8\mu+7c_1^{\mathrm U}/9,\\
\widetilde C_{s,0}&=84,&\widetilde C_{s,1}&=84(d^{-1}+\nu),\\
\widetilde D_{s,0}&=d_0^{\mathrm V},&
\widetilde D_{s,1}&=d_1^{\mathrm V}+\nu d_0^{\mathrm V}.
\end{aligned}
$$

Indeed, the numerator bounding $|(I-\mathcal M)^2\varphi_{s,k}(t)|$ is $b_k^{\mathrm U}+2J_k+K_k+(2b_k^{\mathrm U}+J_k)y+b_k^{\mathrm U}y^2/2$; each coefficient is bounded by the corresponding coefficient of $(b_k^{\mathrm U}+2J_k+K_k)(1+y)^2$. The last two lines also apply the triangular change of basis with $|u|=1$ and $|u'|=|v'/v|\le\nu$. These normalized constants therefore satisfy both the stronger small-interval remainder bound $|\widetilde R_{s,k}(t)|\le\widetilde C_{s,k}t^2$ and the preceding full-half-line tail bound. They are explicit at every $|\gamma|\ge14$ and grow with height; arithmetic annihilation still requires actual zeros and the corresponding multiplicities.

**Choosing the witness direction from the complete target moments (manual derivation).** The first moment can help choose the witness rather than being charged entirely as error. Assume that $s=1/2+i\gamma$ is an actual zero of multiplicity at least $2$, and retain the annihilation assumptions for the actual approximation space above. Use only the first two normalized jets at this zero. Set

$$
\begin{aligned}
D&=1/4+\gamma^2,\qquad b=\widetilde b_s,\qquad h=\gamma/D,\\
A&=\frac{v'(s)}{v(s)}-\frac3{2D},\qquad
z=\frac{\widetilde\beta_{s,1}}{Lb}=-\frac{A+ih}{L},\qquad
p=b\begin{pmatrix}1\\z\end{pmatrix}.
\end{aligned}
$$

Here $A$ is real: differentiating $|v(s)|=1$ along the critical line gives $v'(s)/v(s)\in\mathbb R$. Substituting $F'/F=1/(s-1)-2/s$ into the preceding formula then gives the expression for $z$. Since $|b|^2=1/D$, the vector $p$ is nonzero. The principal Gram matrix in two dimensions and its inverse are

$$
H_2=\begin{pmatrix}1&1/2\\1/2&1/3\end{pmatrix},\qquad
H_2^{-1}=\begin{pmatrix}4&-6\\-6&12\end{pmatrix}.
$$

Choose coefficients depending on $L$ by $w=H_2^{-1}p=b(4-6z,-6+12z)^{\mathsf T}$. Then

$$
\begin{aligned}
M_L=w^*H_2w=w^*p
 &=\frac{4-12\operatorname{Re}z+12|z|^2}{D}\\
 &=\frac1D\left(4+\frac{12A}{L}
                  +\frac{12(A^2+h^2)}{L^2}\right)>0.
\end{aligned}
$$

The scope of optimality is explicit. The first leading principal minor of $H_2$ is $1$ and its determinant is $1/12$, so it is positive definite. Applying Cauchy–Schwarz in the inner product $\langle a,c\rangle_{H_2}=a^*H_2c$ gives

$$
\sup_{a\in\mathbb C^2\setminus\{0\}}
 \frac{|a^*p|^2}{a^*H_2a}=p^*H_2^{-1}p=M_L,
$$

with equality exactly when $a$ is a nonzero complex multiple of $w$. The same ratio for the fixed direction $a=b(4,-6)^{\mathsf T}$ is $D^{-1}(4-12\operatorname{Re}z+9|z|^2)$, so using the complete target moments adds exactly $3|z|^2/D$. This comparison concerns the exact principal model.

The actual certificate must retain errors on the entire half-line. Write $B_k=\widetilde B_{(s,k)}(L)$ and $Q_{kl}=\widetilde Q_{(s,k),(s,l)}(L)$, and set

$$
\begin{aligned}
E(w)&=|w_0|^2Q_{00}+2|w_0||w_1|Q_{01}+|w_1|^2Q_{11},\\
T(w)&=|w_0|B_0+|w_1|B_1/L,\qquad
W=w_0\widetilde X_{s,0}+w_1\widetilde X_{s,1}.
\end{aligned}
$$

The entrywise budgets above give $|\|W\|^2-M_L|\le E(w)$ and $|\sqrt L\langle W,g\rangle-M_L|\le T(w)$. Together with $W\in V_L^\perp$, they yield

$$
L\,\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{M_L-T(w),0\}^2}{M_L+E(w)}.
$$

A lower bound for the first moment also suffices to choose a direction. If $0\le a\le A$ has been proved, replace $z$ by $z_a=-(a+ih)/L$ and set $p_a=b(1,z_a)^{\mathsf T}$, $w_a=H_2^{-1}p_a$ and $M_L(a)=p_a^*H_2^{-1}p_a$. The actual principal target remains $p$, but direct expansion gives

$$
\operatorname{Re}(w_a^*p)
 =M_L(a)+\frac{(6+12a/L)(A-a)}{DL}\ge M_L(a).
$$

Thus the preceding certificate remains valid with $M_L(a),E(w_a),T(w_a)$ replacing $M_L,E(w),T(w)$; take the real part of the target pairing in the proof. The unknown nonnegative difference $A-a$ need not be charged as another error. The tail moment $65$ in $Q_{kl}$ and the cutoff remainder in $B_k$ are retained. Choosing the optimal principal direction does not establish optimality for the perturbed arithmetic Gram matrix, nor guarantee that the complete certificate improves on the fixed direction at every finite scale.

Removing lower terms from the Gram principal part therefore leaves higher target moments and couplings between distinct frequencies to control. This is a change of basis within the same jet space; the resulting scalar witness need not have a smaller complete error bound. For a fixed finite family, $\widetilde E,\widetilde T=O(L^{-1})$ still holds. Numerical use still requires bounds on inverse-multiplier derivatives, remainder constants and frequency gaps; neither simplicity nor uniformity over all heights follows.

**Parity blocks for conjugate double zeros (manual derivation).** Discarding the different-frequency block at conjugate zeros loses finite-scale information that can be retained exactly. Assume that $s_\pm=1/2\pm i\gamma$, $\gamma>0$, are actual zeros of multiplicity at least $2$, retaining the annihilation relations above and $L\ge1$. Put $a=\gamma L$ and $X_{\pm,k}=\widetilde X_{s_\pm,k}$ for $k=0,1$. Their exact Gram principal part is the Gram matrix of $x^ke^{\pm iax}$ in $L^2(0,1)$. Center the interval at $y=x-1/2$ by the invertible change of actual vectors

$$
\begin{aligned}
Z_{\pm,0}&=e^{\mp ia/2}X_{\pm,0},&
Z_{\pm,1}&=e^{\mp ia/2}(X_{\pm,1}-X_{\pm,0}/2),\\
C_k&=(Z_{+,k}+Z_{-,k})/2,&
S_k&=(Z_{+,k}-Z_{-,k})/(2i).
\end{aligned}
$$

The corresponding principal functions are $y^k\cos(ay)$ and $y^k\sin(ay)$. In the order $(C_0,S_1,S_0,C_1)$, the first pair is even and the second odd, so the **principal** Gram matrix splits exactly as $P=P_{\mathrm e}\oplus P_{\mathrm o}$. Write

$$
\begin{aligned}
c(a)&=\frac{\sin a}{a},\\
d(a)&=\frac{\sin a-a\cos a}{2a^2},\\
e(a)&=\frac{\sin a}{4a}+\frac{\cos a}{2a^2}
                         -\frac{\sin a}{2a^3}.
\end{aligned}
$$

The two real symmetric blocks are

$$
\begin{aligned}
P_{\mathrm e}&=\frac12
 \begin{pmatrix}1+c(a)&d(a)\\d(a)&1/12-e(a)\end{pmatrix},\\
P_{\mathrm o}&=\frac12
 \begin{pmatrix}1-c(a)&d(a)\\d(a)&1/12+e(a)\end{pmatrix}.
\end{aligned}
$$

The full integration needs only three moments: $\int_{-1/2}^{1/2}\cos(2ay)\,dy=c(a)$, differentiation in $a$ gives $\int y\sin(2ay)\,dy=-c'(a)/2=d(a)$, and a second derivative gives $\int y^2\cos(2ay)\,dy=-c''(a)/4=e(a)$. The trigonometric square identities and $\int y^2dy=1/12$ give every block entry; mixed even-odd integrals vanish. Both blocks are positive definite for every $a>0$. A linear dependence between the two even functions has zero coefficients by evaluating the function and its second derivative at $y=0$. For the odd pair, the first and third derivatives at $0$ give a coefficient matrix of determinant $-2a^3\ne0$. A nonzero continuous function has strictly positive squared integral, so this function independence proves positive definiteness.

Positive definiteness can also be quantified away from coalescing frequencies. Set $R=\operatorname{diag}(\sqrt2,\sqrt{24})$, $A_{\mathrm e}=RP_{\mathrm e}R$, $A_{\mathrm o}=RP_{\mathrm o}R$, and write $u=\sin a$, $t=\cos a$. Direct substitution gives

$$
\begin{aligned}
A_{\mathrm e}-I
 &=\frac1a\begin{pmatrix}u&-\sqrt3t\\-\sqrt3t&-3u\end{pmatrix}\\
 &\quad+\frac1{a^2}\begin{pmatrix}0&\sqrt3u\\\sqrt3u&-6t\end{pmatrix}
  +\frac1{a^3}\begin{pmatrix}0&0\\0&6u\end{pmatrix},\\
A_{\mathrm o}-I&=-J(A_{\mathrm e}-I)J,\qquad
J=\operatorname{diag}(1,-1).
\end{aligned}
$$

The three numerator matrices have Euclidean operator norms at most $3,6,6$: the first two have eigenvalues $-u\pm\sqrt{3+u^2}$ and $-3t\pm\sqrt{3+6t^2}$, respectively, and $u^2+t^2=1$. Thus both blocks satisfy

$$
\begin{aligned}
\|A_{\mathrm e}-I\|,\ \|A_{\mathrm o}-I\|
 &\le\eta(a):=\frac3a+\frac6{a^2}+\frac6{a^3},\\
\eta(a)&\le\eta(14)=\frac{339}{1372}<\frac14
 \qquad(a\ge14).
\end{aligned}
$$

Every eigenvalue of either scaled block therefore lies in $[1-\eta(a),1+\eta(a)]\subset[3/4,5/4]$, and its inverse has operator norm at most $(1-\eta(a))^{-1}<4/3$. These bounds concern the scaled principal matrices; actual remainders retain the budgets below.

**Targets and actual errors in the same coordinates.** Put $b=\widetilde\beta_{s_+,0}$ and retain the complete first target moment:

$$
p_0=e^{ia/2}b,\qquad
p_1=e^{ia/2}\left(\frac{\widetilde\beta_{s_+,1}}L-\frac b2\right).
$$

The multiplier satisfies $v(\overline s)=\overline{v(s)}$, as does the rational target function $F$, so $\widetilde\beta_{s_-,k}=\overline{\widetilde\beta_{s_+,k}}$. Conjugate-linearity in the first slot gives a minus sign for the sine coordinates. The two real target columns are precisely

$$
q_{\mathrm e}=
 \begin{pmatrix}\operatorname{Re}p_0\\-\operatorname{Im}p_1\end{pmatrix},
\qquad
q_{\mathrm o}=
 \begin{pmatrix}-\operatorname{Im}p_0\\\operatorname{Re}p_1\end{pmatrix}.
$$

For example, the principal part of $\sqrt L\langle S_k,g\rangle$ is $i(p_k-\overline p_k)/2=-\operatorname{Im}p_k$. This uses conjugacy of the target principal parts, without requiring reflection symmetry of the actual remainders. Set

$$
\begin{aligned}
z_{\mathrm e}&=P_{\mathrm e}^{-1}q_{\mathrm e},&
z_{\mathrm o}&=P_{\mathrm o}^{-1}q_{\mathrm o},\\
M&=q_{\mathrm e}^{\mathsf T}P_{\mathrm e}^{-1}q_{\mathrm e}
  +q_{\mathrm o}^{\mathsf T}P_{\mathrm o}^{-1}q_{\mathrm o}>0.
\end{aligned}
$$

Here $b\ne0$, so $q_{\mathrm e},q_{\mathrm o}$ cannot both vanish. Each inverse uses only the formula
$\begin{pmatrix}u&v\\v&w\end{pmatrix}^{-1}
=(uw-v^2)^{-1}\begin{pmatrix}w&-v\\-v&u\end{pmatrix}$.
Use the real coefficients $z=(z_{\mathrm e},z_{\mathrm o})$ on the actual vectors $(C_0,S_1,S_0,C_1)$ to obtain a witness $W$, and put $q=(q_{\mathrm e},q_{\mathrm o})$. Substitute the displayed change of basis back to write $W=\sum_{\sigma=\pm}\sum_{k=0}^1w_{\sigma,k}X_{\sigma,k}$ with the resulting original-coordinate coefficients. Use the original budgets directly:

$$
\begin{aligned}
E&=\sum_{\sigma,k,\tau,l}|w_{\sigma,k}|\,|w_{\tau,l}|\,
       \widetilde Q_{(s_\sigma,k),(s_\tau,l)}(L),\\
T&=\sum_{\sigma,k}|w_{\sigma,k}|\,
       \frac{\widetilde B_{(s_\sigma,k)}(L)}{L^k}.
\end{aligned}
$$

Then $|\|W\|^2-M|\le E$ and $|\sqrt L\langle W,g\rangle-M|\le T$: the principal identities are $z^{\mathsf T}Pz=M$ and $z^{\mathsf T}q=M$, and triangle inequalities bound the remainders. Every actual vector remains in $V_L^\perp$, so the same Cauchy–Schwarz argument gives

$$
L\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{M-T,0\}^2}{M+E}.
$$

For the exact principal model and every nonzero complex column $h$, Cauchy–Schwarz in the positive definite inner product gives
$|h^*q|^2/(h^*Ph)\le q^*P^{-1}q=M$, with equality at $h=P^{-1}q$. This is optimality for the **principal model** only: the actual Gram matrix's mixed parity blocks need not vanish. All such errors and the tail moment $65$ remain in $E$, and the cutoff errors remain in $T$.

The scaled spectral bounds also enclose the principal mass without knowing the multiplier's phase. Since $P_{\mathrm e}^{-1}=RA_{\mathrm e}^{-1}R$, with the same identity for the odd block, the inverse spectral bounds give

$$
\frac{N}{1+\eta(a)}\le M\le\frac{N}{1-\eta(a)},\qquad
N=\|Rq_{\mathrm e}\|^2+\|Rq_{\mathrm o}\|^2
 =2|p_0|^2+24|p_1|^2\quad(a\ge14).
$$

Take $\gamma\ge14$, $L\ge1$. Write $D=1/4+\gamma^2$ and use $A_\pm(\gamma)$ and $0<A_-\le A(\gamma)\le A_+$ from the digamma derivation below. Since $|b|^2=1/D$ and $p_1=p_0(-1/2-(A(\gamma)+i\gamma/D)/L)$, the phase cancels completely from $N$. Consequently,

$$
\begin{aligned}
N_\pm&=\frac1D\left(8+\frac{24A_\pm(\gamma)}L
             +\frac{24(A_\pm(\gamma)^2+\gamma^2/D^2)}{L^2}\right),\\
M_-&:=\frac{N_-}{1+\eta(\gamma L)}\le M
 \le\frac{N_+}{1-\eta(\gamma L)}=:M_+.
\end{aligned}
$$

Here $A\mapsto8+24A/L+24(A^2+\gamma^2/D^2)/L^2$ is increasing for $A\ge0$. In particular, $M_-\ge4N_-/5>0$. Retaining $E,T$ for the same actual witness, this lower bound also enters the complete certificate: for fixed nonnegative $E,T$, the function $x\mapsto\max\{x-T,0\}^2/(x+E)$ is nondecreasing on $x>0$ (its derivative for $x>T$ is $(x-T)(x+T+2E)/(x+E)^2$). Therefore

$$
L\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{M_--T,0\}^2}{M_-+E}.
$$

**From spectral stability to a phase-independent distance certificate (manual derivation).** The principal-mass enclosure also controls every coefficient of the same actual witness, removing the need for the multiplier's phase in $E,T$. Continue to assume $\gamma\ge14$, $L\ge1$ and actual conjugate zeros of multiplicity at least $2$, retaining the annihilation relations above. Write the real coefficients as $z=(z_{\mathrm e,0},z_{\mathrm e,1},z_{\mathrm o,0},z_{\mathrm o,1})$. Undoing the change of basis gives

$$
\begin{aligned}
w_{+,0}&=\frac{e^{-ia/2}}2
 \left(z_{\mathrm e,0}-iz_{\mathrm o,0}
       -\frac{z_{\mathrm o,1}-iz_{\mathrm e,1}}2\right),\\
w_{+,1}&=\frac{e^{-ia/2}}2
       (z_{\mathrm o,1}-iz_{\mathrm e,1}),\qquad
w_{-,k}=\overline{w_{+,k}}.
\end{aligned}
$$

Put $r_0=(z_{\mathrm e,0},z_{\mathrm o,0})$, $r_1=(z_{\mathrm o,1},z_{\mathrm e,1})$, $\mathcal R=R\oplus R$ and $h=\mathcal R^{-1}z$. All norms below are Euclidean. The triangle inequality and two-dimensional Cauchy–Schwarz give

$$
\begin{aligned}
\sum_{\sigma,k}|w_{\sigma,k}|
 &=\|r_0-r_1/2\|+\|r_1\|\\
 &\le\|r_0\|+\tfrac32\|r_1\|\\
 &\le\sqrt{56}
       \sqrt{\|r_0\|^2/2+\|r_1\|^2/24}
 =\sqrt{56}\,\|h\|.
\end{aligned}
$$

The last inequality uses $2+(3/2)^2\,24=56$. Since $P^{-1}=\mathcal R(A_{\mathrm e}^{-1}\oplus A_{\mathrm o}^{-1})\mathcal R$, we have $h=(A_{\mathrm e}^{-1}\oplus A_{\mathrm o}^{-1})\mathcal Rq$. The spectral bounds and $N\le N_+$ therefore give

$$
\sum_{\sigma,k}|w_{\sigma,k}|
 \le\frac{\sqrt{56N}}{1-\eta(a)}
 \le C_w:=\frac{\sqrt{56N_+}}{1-\eta(a)}.
$$

This requires no conjugate symmetry of the actual remainders. To obtain budgets using only scalar remainder constants, take $C_*\ge\max_{\sigma,k}\widetilde C_{s_\sigma,k}$ and $D_*\ge\max_{\sigma,k}\widetilde D_{s_\sigma,k}$, where $\sigma=\pm$ and $k=0,1$. The first two kernel envelopes give the same constants at conjugate heights, so an explicit choice is $C_*=84\max\{1,d^{-1}+\nu\}$ and $D_*=\max\{d_0^{\mathrm V},d_1^{\mathrm V}+\nu d_0^{\mathrm V}\}$, with $d=\sqrt{\gamma^2+25/4}$. Retaining $C_0=8\pi^2/9$ from above, define

$$
\begin{aligned}
Q_*&=\frac{8C_*+C_*^2+65D_*^2}{L},\\
B_*&=C_0\left[
 \left(\frac25+\frac4{25L}\right)e^{-5L/2}
 +\frac{C_*}{3}e^{-3L}\right].
\end{aligned}
$$

Since $\widetilde A_{s,0}=2$, $\widetilde A_{s,1}=4$ and $L\ge1$, every $\widetilde Q_{ab}\le Q_*$. Likewise, $I_0=(2/5)e^{-5L/2}$ and $I_1/L=(2/5+4/(25L))e^{-5L/2}$, so every $\widetilde B_{(s,k)}/L^k\le B_*$. Thus the actual budgets for the same witness satisfy

$$
\begin{aligned}
E&\le E_*:=C_w^2Q_*,\qquad T\le T_*:=C_wB_*,\\
L\operatorname{dist}(g,V_L)^2
 &\ge\frac{\max\{M_--T_*,0\}^2}{M_-+E_*}.
\end{aligned}
$$

The last step first enlarges $E,T$, then uses the proved monotonicity in the principal mass. Substituting the explicit $C_*,D_*$ above leaves a right-hand side depending only on $\gamma,L$, evaluable through interval enclosures for square roots, logarithms and exponentials, with no multiplier phase or unspecified existence constants. The tail moment $65$, actual mixed-parity errors and cutoff remainder are all retained. If $T_*\ge M_-$, the certificate gives only the zero lower bound.

**Quadratic remainders and an explicit scale retaining half the cost (manual derivation).** The limiting cost also yields a sufficient finite-scale condition. Continue to assume $\gamma\ge14$, $L\ge1$, actual zeros $s_\pm$ of multiplicity at least $2$, and the actual annihilation relations. Use the kernel constants $C_*,D_*$ above: they satisfy the stronger small-interval envelope $|\widetilde R_{s_\sigma,k}(t)|\le C_*t^2$ for $0<t\le1$, $k=0,1$, while retaining the full-tail bound with $D_*$. Define

$$
\begin{aligned}
H&=\frac{4C_*+C_*^2}{5}+65D_*^2,\qquad Q_2(L)=\frac HL,\\
B_2(L)&=C_0\left[
 \left(\frac25+\frac4{25L}\right)e^{-5L/2}
 +\frac{C_*}{5}e^{-5L}\right].
\end{aligned}
$$

The preceding uniform budgets may replace $Q_*,B_*$ by $Q_2,B_2$, respectively. Indeed, each principal/remainder cross integral is bounded by $C_*\int_0^1t^{3/2}(\log(1/t))^kdt=C_*k!(2/5)^{k+1}\le2C_*/5$, while the remainder-product integral is at most $C_*^2\int_0^1t^4dt=C_*^2/5$. The normalization denominator is $L^{k+l+1}\ge L$, and the entire outer interval still contributes $65D_*^2/L$. The target-cutoff remainder is bounded by $C_0C_*\int_0^\lambda t^4dt=C_0C_*e^{-5L}/5$; the principal terms still use $I_0,I_1/L$. No tail or mixed-parity errors are removed.

A fixed endpoint direction gives a simple scale condition without the optimal direction's coefficient amplification. Set $b_+=b$, $b_-=\overline b$ and use the actual witness

$$
W_0=\sum_{\sigma=\pm}b_\sigma(4X_{\sigma,0}-6X_{\sigma,1}),
\qquad \sum_{\sigma,k}|w^{(0)}_{\sigma,k}|=\frac{20}{\sqrt D}.
$$

Replace $p_1$ temporarily by $-p_0/2$ in the target column to obtain $q^{(0)}$. This witness then has parity coefficients $z^{(0)}=\mathcal R^2q^{(0)}$, with $\|\mathcal Rq^{(0)}\|^2=8/D$. The spectral bounds enclose its Gram principal part between $8(1\pm\eta(a))/D$. The actual target retains the complete first moment: $\widetilde\beta_{s_+,1}=-b(A+i\gamma/D)$, so the real principal pairing is exactly $(8+12A/L)/D\ge8/D$. Bounding all errors by the coefficient sum of the same witness gives

$$
\begin{aligned}
\|W_0\|^2&\le\frac{8(1+\eta(a))+400H/L}{D},\\
\sqrt L\operatorname{Re}\langle W_0,g\rangle
 &\ge\frac{8+12A/L}{D}-\frac{20B_2(L)}{\sqrt D},\\
L\operatorname{dist}(g,V_L)^2
 &\ge\frac{\max\{8-20\sqrt D\,B_2(L),0\}^2}
 {D\bigl(8(1+\eta(a))+400H/L\bigr)}.
\end{aligned}
$$

The last line uses $W_0\in V_L^\perp$, Cauchy–Schwarz and $A>0$, without asserting finite-scale optimality of this direction. Set

$$
\begin{aligned}
B_0&=C_0\left(\frac{14}{25}+\frac{C_*}{5}\right),\\
L_{1/2}(\gamma)&=\max\left\{1,\ 100H,
 \frac25\log\bigl(40B_0\sqrt D\bigr)\right\}.
\end{aligned}
$$

Since $B_2(L)\le B_0e^{-5L/2}$, every $L\ge L_{1/2}(\gamma)$ satisfies $400H/L\le4$, $20\sqrt D\,B_2(L)\le1/2$ and $\eta(\gamma L)<1/4$. Therefore

$$
L\operatorname{dist}(g,V_L)^2
 \ge\frac{(15/2)^2}{14D}
 =\frac{225}{56D}>\frac4D
 =\frac12\,\frac8D.
$$

This is a conservative sufficient threshold depending on the height envelopes, rather than the smallest scale; $L$ is the logarithmic cutoff scale, with $\lambda=e^{-L}$. Substituting the kernel's quadratic-remainder and tail constants makes the threshold depend only on height. It turns the squared-multiplicity obstruction for a conjugate double-zero pair into a finite-scale lower bound, but supplies no conflicting arithmetic approximation-rate upper bound.

For fixed $\gamma$ as $L\to\infty$, we have $c,d,e\to0$ and $p_1+p_0/2=O(L^{-1})$, hence $M\to8/D$; in the stated height range, $M_\pm$ tend to the same value, recovering the squared-multiplicity cost of two double zeros. Fixed remainder constants give $E_*=O(L^{-1})$ and $T_*=O(e^{-5L/2})$, so the complete lower bound also tends to $8/D$; the lower bound from the fixed endpoint witness has the same limit. The stability bound for $a\ge14$ does not cover coalescing frequencies: both blocks become singular as $a\to0$. Simplicity remains open.

**The sign and height of the first target moment (manual derivation).** At a zero of multiplicity at least $2$, the endpoint-evaluation witness using the first two jets has coefficients $(4,-6)$. A known sign for the first target moment lets us retain it in the pairing instead of charging its full modulus as a loss. Let $s=1/2+i\gamma$, $|\gamma|\ge14$, and write

$$
\begin{aligned}
D&=|s|^2=1/4+\gamma^2,\qquad \psi(z)=\Gamma'(z)/\Gamma(z),\\
A_0(\gamma)&=\log\frac{\sqrt D}{2\pi}+\frac1D,\qquad
A_\pm(\gamma)=A_0(\gamma)\pm\frac1{\gamma^2}.
\end{aligned}
$$

Logarithmically differentiating the multiplier and using the conjugate Gamma arguments gives the real identity

$$
\frac{v'(s)}{v(s)}
 =\frac3D-\log\pi+\operatorname{Re}\psi(s/2).
$$

This uses the analytically continued $v$, with no quotient of two vanishing zeta values at a zero. The classical digamma series gives $\psi(z)=\lim_{n\to\infty}(\log n-\sum_{j=0}^{n-1}(z+j)^{-1})$; see the NIST *Digital Library of Mathematical Functions*, equation [5.7.6](https://dlmf.nist.gov/5.7.E6). We derive an explicit remainder rather than use asymptotic notation as a numerical bound. For $\operatorname{Re}z>0$, two integrations by parts for $f(x)=(z+x)^{-1}$ on each unit interval give the trapezoidal-rule error $\int_j^{j+1}\{x\}(1-\{x\})(z+x)^{-3}dx$, where $\{x\}$ is the fractional part. Sum the intervals and pass to the limit using the series above. With the principal logarithm, this gives

$$
\psi(z)=\log z-\frac1{2z}+R(z),\qquad
R(z)=-\int_0^\infty\frac{\{x\}(1-\{x\})}{(z+x)^3}\,dx.
$$

For $z=a+ib$, $a>0$, $b\ne0$, use $0\le\{x\}(1-\{x\})\le1/4$ to obtain

$$
|R(z)|\le\frac14\int_0^\infty
 \frac{dx}{((a+x)^2+b^2)^{3/2}}
 =\frac1{4b^2}\left(1-\frac a{\sqrt{a^2+b^2}}\right).
$$

At $z=s/2$, the remainder has modulus at most $\gamma^{-2}$. The first target moment therefore has the exact expression

$$
\begin{aligned}
A(\gamma)&=\operatorname{Re}\psi(s/2)-\log\pi+\frac3{2D},\\
|A(\gamma)-A_0(\gamma)|&\le\gamma^{-2},\\
\frac{\widetilde\beta_{s,1}}{\widetilde b_s}
 &=-A(\gamma)-i\frac\gamma D.
\end{aligned}
$$

The last identity can also be checked directly from $-F'/F-v'/v$. Since $2\pi<7$ and $\log2>1/2$, the stated height range gives $A_-(\gamma)>1/2-1/196>0$. This determines the sign and encloses the full modulus:

$$
\frac{\sqrt{A_-(\gamma)^2+\gamma^2/D^2}}{\sqrt D}
 \le|\widetilde\beta_{s,1}|
 \le\frac{\sqrt{A_+(\gamma)^2+\gamma^2/D^2}}{\sqrt D}.
$$

Its size at large heights is of order $\log|\gamma|/|\gamma|$; the first moment itself is not merely an exponentially small cutoff term.

Now **assume that $s$ is an actual zero of multiplicity at least $2$**, retaining the annihilation hypotheses for the actual approximation space above. Use only its first two normalized jets, and put $b=\widetilde b_s$, $W=b(4\widetilde X_{s,0}-6\widetilde X_{s,1})$. Abbreviate $B_k=\widetilde B_{(s,k)}(L)$ and $Q_{kl}=\widetilde Q_{(s,k),(s,l)}(L)$. From the same full-half-line error budgets, define

$$
\begin{aligned}
K&=\frac4D,\qquad
E_2=\frac{16Q_{00}+48Q_{01}+36Q_{11}}D,\\
T_{\mathrm{cut}}&=\frac{4B_0+6B_1/L}{\sqrt D}.
\end{aligned}
$$

Conjugate-linearity in the first slot gives

$$
\begin{aligned}
\|W\|^2&\le K+E_2,\\
\left|\sqrt L\,\langle W,g\rangle
 -\frac1D\left(4+\frac{6A(\gamma)}L
                    +i\frac{6\gamma}{LD}\right)\right|
 &\le T_{\mathrm{cut}}.
\end{aligned}
$$

Taking the real part of the pairing, then using orthogonality and Cauchy–Schwarz, yields the stronger finite-scale certificate

$$
L\,\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{K+6A_-(\gamma)/(LD)-T_{\mathrm{cut}},0\}^2}{K+E_2}.
$$

The first-order correction contributes positively to this witness's numerator; taking absolute values of each target moment before applying the triangle inequality would charge it as a loss. All other errors remain: $Q_{kl}$ includes the tail moment $65$, $B_k$ includes the cutoff remainder, and both still depend on the actual jets' height constants. This signed estimate supplies no arithmetic approximation-rate upper bound and excludes no multiple zero; it strengthens a lower bound under the stated annihilation hypotheses.

**Mixed jet depths: the finite Li baseline and derivative surplus (manual derivation).** Distance lower bounds cannot simply be added: all jets must annihilate the same approximation space. Take a finite nonempty family of distinct positive heights $\gamma_j\ge14$ such that every $1/2\pm i\gamma_j$ is an actual zero, and label all signed heights by $r$. Choose conjugation-invariant depths $n_r\in\{1,2\}$ not exceeding the actual multiplicities. Set $\Delta=\min_{r\ne s}|\gamma_r-\gamma_s|>0$, $D_r=1/4+\gamma_r^2$, $b_r=\widetilde b_{1/2+i\gamma_r}$ and $L\ge1$. Retain $\widetilde X_{r,k}\in V_L^\perp$ for every used jet. Define

$$
\begin{aligned}
p_r(x)&=1\quad(n_r=1),\qquad p_r(x)=4-6x\quad(n_r=2),\\
W&=\sum_{n_r=1}b_r\widetilde X_{r,0}
 +\sum_{n_r=2}b_r(4\widetilde X_{r,0}-6\widetilde X_{r,1}),\\
K&=\sum_r\frac{n_r^2}{D_r}=\mathcal B+\mathcal P,\qquad
\mathcal B=\sum_r\frac{n_r}{D_r},\quad
\mathcal P=2\sum_{n_r=2}\frac1{D_r}.
\end{aligned}
$$

With critical-line localization, use the [Burnol–Li identity in the companion volume](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/appendix-m.md#rem-appm-burnol-li-multiplicity-penalty). When $n_r$ equals the actual multiplicity at every selected zero, $\mathcal B$ is precisely that finite family's contribution to the Li mass $2\lambda_1=\sum_\rho m_\rho/|\rho|^2$, and $\mathcal P$ is its squared-minus-linear multiplicity penalty. Otherwise these are truncated-jet quantities; $\mathcal B$ must not be substituted for the full finite Li contribution. Both conjugate zeros occur in all sums.

The classical separated-node Hilbert inequality supplies a bound independent of the number of zeros (Montgomery–Vaughan, *Hilbert's Inequality*, 1974, [10.1112/jlms/s2-8.1.73](https://doi.org/10.1112/jlms/s2-8.1.73)); here is the finite matrix proof needed. For finitely many real nodes $\Omega_r$ with separation at least $\delta>0$, define real matrices $A_{rs}=1/(\Omega_r-\Omega_s)$ and $B_{rs}=A_{rs}^2$, both with zero diagonal, and set $a_r=\sum_sA_{rs}$, $h_r=\sum_sB_{rs}$, $R=\operatorname{diag}(a_r)$, $S=\operatorname{diag}(h_r)$. Partial fractions at three distinct nodes give $(A^2)_{rs}=(a_r-a_s)/(\Omega_r-\Omega_s)-2/(\Omega_r-\Omega_s)^2$ off the diagonal and $-h_r$ on it, hence

$$
A^2=RA-AR-S-2B.
$$

Since $A^*=-A$, its eigenvalues in an orthonormal eigenbasis are $i\tau$, $\tau\in\mathbb R$. On a corresponding eigenvector $v$, the commutator's quadratic form vanishes, so $\tau^2\|v\|^2=v^*Sv+2v^*Bv\le3\sum_rh_r|v_r|^2$, using $2|v_rv_s|\le|v_r|^2+|v_s|^2$. After sorting the nodes, the $n$th neighbor on either side is at distance at least $n\delta$, hence $h_r\le2\delta^{-2}\sum_{n\ge1}n^{-2}=\pi^2/(3\delta^2)$. The spectral theorem gives $\|A\|\le\pi/\delta$, including the bilinear bound $|u^*Av|\le(\pi/\delta)\|u\|\|v\|$.

Take $\Omega_r=L\gamma_r$, $d(x)=(b_rp_r(x))_r$, and $\alpha,\beta\ge0$ with $\alpha^2=\sum_{n_r=1}|b_r|^2$ and $\beta^2=\sum_{n_r=2}|b_r|^2$, so $K=\alpha^2+4\beta^2$. Integrate each off-diagonal oscillatory term by parts once. Phase conjugation preserves the matrix norm, so the two endpoints cost $\|d(0)\|^2+\|d(1)\|^2=2\alpha^2+20\beta^2$, while the differentiated profiles cost at most $2\int_0^1\|d\|\|d'\|\le12\alpha\beta+20\beta^2$, since $\|d\|\le\alpha+|4-6x|\beta$, $\|d'\|=6\beta$ and $\int_0^1|4-6x|dx=5/3$. Therefore

$$
\begin{aligned}
\left|\int_0^1\left|\sum_rb_rp_r(x)e^{iL\gamma_rx}\right|^2dx-K\right|
 &\le\frac\pi{L\Delta}(2\alpha^2+12\alpha\beta+40\beta^2)\\
 &\le\frac{11\pi}{L\Delta}K,
\end{aligned}
$$

where the final difference is $(3\alpha-2\beta)^2\ge0$. Write $\chi=11$; if every depth is $1$ or every depth is $2$, respectively, the preceding bound allows $\chi=2$ or $\chi=10$. The latter recovers the conjugate double-zero family without weakening its constant. Using the signed difference kernel avoids a dimension loss from absolute inverse-gap row sums.

Actual remainders still cover the whole family and the full half-line. Let $C_r=C_*(|\gamma_r|)$ and $D_r^{\mathrm{tail}}=D_*(|\gamma_r|)$ be the explicit kernel envelopes above, and put $\ell_r=1$ for $n_r=1$, $\ell_r=10$ for $n_r=2$. Thus $\ell_r|b_r|$ is the coefficient sum at node $r$. Define

$$
\begin{aligned}
S_0&=\sum_r\ell_rD_r^{-1/2},\quad S_C=\sum_r\ell_rC_rD_r^{-1/2},\quad
S_D=\sum_r\ell_rD_r^{\mathrm{tail}}D_r^{-1/2},\\
\mathcal E&=\frac{4S_0S_C+S_C^2}{5}+65S_D^2,\qquad
\mathcal T=C_0\left(\frac{14S_0}{25}+\frac{S_C}{5}\right).
\end{aligned}
$$

For each used $k,l\in\{0,1\}$, the principal/remainder integrals are at most $2C_s/5$ and $2C_r/5$, the remainder product at most $C_rC_s/5$, and the full tail at most $65D_r^{\mathrm{tail}}D_s^{\mathrm{tail}}$; the normalization denominator is at least $L$. Weighting by the actual coefficients gives Gram error $\mathcal E/L$. Each target-cutoff error is at most $C_0[(2/5+4/(25L))e^{-5L/2}+C_re^{-5L}/5]$, giving total error at most $\mathcal T e^{-5L/2}$. The real principal target pairing is $K+(6/L)\sum_{n_r=2}A(\gamma_r)/D_r\ge K$. Consequently common annihilation and Cauchy–Schwarz give

$$
\begin{aligned}
\|W\|^2&\le K\left(1+\frac{\chi\pi}{L\Delta}\right)+\frac{\mathcal E}{L},\qquad
\sqrt L\operatorname{Re}\langle W,g\rangle\ge K-\mathcal T e^{-5L/2},\\
L\operatorname{dist}(g,V_L)^2&\ge
\frac{\max\{K-\mathcal T e^{-5L/2},0\}^2}
 {K(1+\chi\pi/(L\Delta))+\mathcal E/L}\\
&\ge\mathcal B+\mathcal P-
 \frac{\chi\pi K/\Delta+\mathcal E}{L}-2\mathcal T e^{-5L/2}.
\end{aligned}
$$

The last inequality uses $\max\{K-t,0\}^2/(K+e)\ge K-e-2t$ for $e,t\ge0$: when $t\le K$ the difference is $(e+t)^2/(K+e)$; when $t>K$ the right-hand side is negative. This retains the finite baseline with an additive error instead of losing a fixed fraction of it. If $\mathcal P>0$, an explicit sufficient scale retaining half the derivative surplus is

$$
L\ge\max\left\{1,\frac{4(\chi\pi K/\Delta+\mathcal E)}{\mathcal P},
 \frac25\log\frac{8\mathcal T}{\mathcal P}\right\}
\quad\Longrightarrow\quad
L\operatorname{dist}(g,V_L)^2\ge\mathcal B+\frac{\mathcal P}{2}.
$$

Each loss term is then at most $\mathcal P/4$. With $\mathcal P=0$, retain the additive bound without dividing by $\mathcal P$. For a fixed finite family the complete certificate tends to $K$. Only the relative cross-frequency constant is independent of cardinality; $\mathcal E,\mathcal T$ still retain the whole family's height envelopes. For exact depths, the omitted Li mass is $2\lambda_1-\mathcal B\ge0$. The [companion volume's tail comparison](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/appendix-m.md#rem-appm-li-tail-surplus) controls the high-zero tail under an explicit counting envelope valid at all heights beyond its threshold, retaining omitted low zeros or multiplicity deficits separately. A conflicting arithmetic upper bound for the same distance is still missing, so no actual multiple zero has been excluded.

**The status of the arithmetic input.** Burnol's source also establishes actual annihilation relations and target-correlation limits. In its application, the transformed target is $g(t)=(1+\log t)\mathbf1_{(0,1]}(t)$, and the critical-line target correlations satisfy $|b_\rho|=|\rho-1|/|\rho|^2=1/|\rho|$, so a block of multiplicity $m_\rho$ contributes $m_\rho^2/|\rho|^2$. Actual annihilation, regularization, the source's full-space estimates and the identification of approximation spaces remain literature analytic inputs. The finite-scale integral derivations above supply $E,T$ without turning these inputs into Lean theorems. Once critical-line location is known, start with each fixed finite zero set, then take the supremum of its lower bounds to obtain the nonnegative sum over all zeros; convergence of the squared-multiplicity sum need not be assumed beforehand.

Thus linear multiplicity in a trace residue and squared multiplicity in an approximation obstruction measure different objects. No arithmetic approximation rate attaining the lower bound has been proved here, and [@prob-ch15-post-grh-simplicity] remains open. The finite rational identity, the Hilbert-space derivation with explicit hypotheses and Burnol's literature theorem retain their separate evidence status.
:::

## B.3 Interactive 3D Laboratories and Media Coverage Map {#sec-om-appb-media-map}

The six volumes are paired with **3D interactive laboratories**, **bespoke static figures (one for the Prelude and one for each of Chapters 1–24)**, and the **bilingual `overview` presentation deck**. The Continuation proceeds through text, worked examples, tables and one static figure per chapter, and has no paired interactive laboratory. The first table below summarizes the laboratories and the overview deck, and the second maps the static figures chapter by chapter alongside their paired interactive laboratories:

| Media Code and Directory ID | Format | Core Themes and Experimental Cards | Primary Chapters |
| :--- | :--- | :--- | :--- |
| **`OMEGA//SPIN`** (`ternion-cayley-lab`) | 3D interactive lab | Homogeneous $\mathbb{QP}^1$ antipodal closure, canonical integer ternions, $720^\circ$ signed spinor double cover and origin-free heaps, 3D rational Cayley rotations | [Ch 2](ch02-homogeneous-projective-line.md), [Ch 3](ch03-canonical-ternion-manifold.md), [Ch 4](ch04-heaps-and-lie-triple-curvature.md), [Ch 5](ch05-rational-cayley-rotations.md) |
| **`OMEGA//LAB`** (`omega-math-workbench`) | 3D interactive lab | Bargmann–Gram triads (`bargmann-gram-triad`), second-order osculating jets (`jet2-osculating-sphere`), $\pi$-free Haar moments and spin shells (`pi-free-haar-peter-weyl`), norm-$5$ Hecke jumps and $\Omega$-FRACTRAN gates (`hecke-p5-and-omega-fractran`) | [Ch 6](ch06-bargmann-gram-spherical-trigonometry.md), [Ch 7](ch07-second-order-jet-calculus.md), [Ch 11](ch11-pi-free-haar-integration.md), [Ch 15](ch15-rational-hecke-ramanujan-spectrum.md), [Ch 18](ch18-zero-axiom-kernel-and-shadow-bridge.md) |
| **`OMEGA//JET`** (`dfinite-algebraic-schur-lab`) | 3D interactive lab | D-finite Cayley unification and Machin brackets, coarse simplicial cone homotopy, Peter–Weyl even Chebyshev spin shells, zero-axiom quadratic fields and rational Schur complements | [Ch 8](ch08-dfinite-jets-and-cayley-unification.md), [Ch 9](ch09-telescoping-stokes-and-arc-manifold.md), [Ch 10](ch10-peter-weyl-rational-spin-shells.md), [Ch 12](ch12-algebraic-extensions-and-schur-positivity.md) |
| **`OMEGA//ARC`** (`adelic-arithmetic-observer-lab`) | 3D interactive lab | Euclid prime escape and finite continued fractions, Adelic product closure and Hurwitz free group $F_3$, the halting scalar FRACTRAN trace and `Mat2` Cayley–Hamilton, observer static-canvas memory splits | [Ch 13](ch13-computable-arithmetic-horizon.md), [Ch 14](ch14-adelic-closure-and-hurwitz-primes.md), [Ch 16](ch16-omega-fractran-and-nonabelian-stack.md), [Ch 17](ch17-observer-universe-and-single-gradient.md) |
| **`overview`** (`slides/overview`) | Bilingual slide deck (`zh` / `en`) | Executive panoramic briefing: three hidden bills, six-volume rational spine, empty-kernel audit and one-way shadow bridge, epistemic tiers, and reading paths | [Coda](coda.md) |

| Prelude / Chapter | Bespoke Static Figure Focus (One per Chapter) | Paired Lab / Deck |
| :--- | :--- | :--- |
| [Prelude](README.md) | Six-volume roadmap from bare CIC and $\mathrm{AXIOM}\text{-}\Omega$ to empty-kernel auditing and the real shadow | `overview` deck |
| [Ch 1](ch01-axiom-omega-and-cic.md) | Bare CIC kernel firewall, classical-axiom isolation, and computable `OmegaSpace` typeclass design | `overview` deck |
| [Ch 2](ch02-homogeneous-projective-line.md) | Homogeneous projective circle $\mathbb{QP}^1$, antipodal pole $[1:0]$ closure, and rational Cayley image | `OMEGA//SPIN` |
| [Ch 3](ch03-canonical-ternion-manifold.md) | Three-dimensional locking of canonical integer ternions $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ and non-commutativity | `OMEGA//SPIN` |
| [Ch 4](ch04-heaps-and-lie-triple-curvature.md) | Origin-free heap transport $[a,b,c]$, Lie triple curvature, and the $720^\circ$ signed spinor double cover | `OMEGA//SPIN` |
| [Ch 5](ch05-rational-cayley-rotations.md) | 3D rational Cayley map, singularity-free dual-chart composition (denominator $\ge 1/2$), and adjoint rotations | `OMEGA//SPIN` |
| [Ch 6](ch06-bargmann-gram-spherical-trigonometry.md) | Bargmann–Gram spherical triad closure $\det\mathbf{G}_3 \ge 0$ and collinear geodesic doubling | `OMEGA//LAB` |
| [Ch 7](ch07-second-order-jet-calculus.md) | Second-order nilpotent jet ring $\mathcal{J}_2(\mathbb{Q})$ hugging the sphere and symmetric midpoint $\alpha = 1/2$ | `OMEGA//LAB` |
| [Ch 8](ch08-dfinite-jets-and-cayley-unification.md) | Arbitrary-order D-finite Cayley–trigonometric unification and $\pi$-free rational Machin brackets | `OMEGA//JET` |
| [Ch 9](ch09-telescoping-stokes-and-arc-manifold.md) | Coarse telescoping heap Stokes, simplicial cone-homotopy exactness, and osculating manifold $\mathcal{M}_\Omega$ | `OMEGA//JET` |
| [Ch 10](ch10-peter-weyl-rational-spin-shells.md) | Peter–Weyl spherical spin-shell ladder and integer even Chebyshev kernels $E_n(\kappa)$ | `OMEGA//JET` |
| [Ch 11](ch11-pi-free-haar-integration.md) | $\pi$-free Catalan-factorial Haar moments $H(a,b,c,d)$ and all-degree even-shell Peter–Weyl orthonormality | `OMEGA//LAB` |
| [Ch 12](ch12-algebraic-extensions-and-schur-positivity.md) | Zero-axiom quadratic fields `QSqrt2`/`QPhi` and rational block Schur complement positivity | `OMEGA//JET` |
| [Ch 13](ch13-computable-arithmetic-horizon.md) | Constructive Euclid prime escape, finite continued-fraction convergents, and integer quarter-depth steps | `OMEGA//ARC` |
| [Ch 14](ch14-adelic-closure-and-hurwitz-primes.md) | Adelic product curvature balance and the norm-$5$ Hurwitz six-spinor free-group tree $F_3$ | `OMEGA//ARC` |
| [Ch 15](ch15-rational-hecke-ramanujan-spectrum.md) | Norm-$5$ Hecke–Ramanujan rational spectral gap $\widehat{\lambda}^2 \le 20$ and the $X^{5,13}$ shift bound | `OMEGA//LAB` |
| [Ch 16](ch16-omega-fractran-and-nonabelian-stack.md) | Non-Abelian $\Omega$-FRACTRAN spinor divisibility gate passing `XY` and blocking `YX` | `OMEGA//ARC`, `OMEGA//LAB` |
| [Ch 17](ch17-observer-universe-and-single-gradient.md) | Self-contained static canvas, legless ternion sphere, and orthogonal memory split $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$ | `OMEGA//ARC` |
| [Ch 18](ch18-zero-axiom-kernel-and-shadow-bridge.md) | Three-layer zero-axiom firewall, `OmegaInit`/`OmegaMath` empty-kernel replay, and one-way shadow functor $\Pi_{\mathbb{R}}$ | `OMEGA//LAB`, `overview` |
| [Ch 19](ch19-closed-4096-and-throat42-coinduction.md) | One 12-bit word ($2^{12}=4096$ values) and one throat stream (`MODEL`), with the later Continuation chapters that each of them feeds | — |
| [Ch 20](ch20-idempotent-projections-and-boolean-kernel.md) | Arrow diagrams of the sixteen affine maps $x\mapsto(a\odot_4 x)\oplus b$ on one axis, exactly five of which are idempotent | — |
| [Ch 21](ch21-crt-2730-and-limb-streams.md) | The sum $777+2026$ split into the five channels modulo $2,3,5,7,13$, added channel by channel and reassembled as $73 \pmod{2730}$ | — |
| [Ch 22](ch22-pell-interval-streams.md) | The Pell intervals $I_0$ to $I_3$ nested under successive magnification, each one trapping $\sqrt2$ | — |
| [Ch 23](ch23-rational-circle-and-octahedral-cochains.md) | Facewise curl of two 1-cochains on the unfolded octahedron: the gradient $2313$ vanishes on every face, while $2113$ equals 1 on two faces | — |
| [Ch 24](ch24-divided-power-jets.md) | The three components $21,25,21$ of a quartic at $2+\eta$, where the third component is half the second derivative $42$ | — |

## B.4 Live Monograph Formalization Statistics {#sec-om-appb-live-stats}

This section embeds the book-wide evidence summary generated from `trureturing.lock.json`. Counts of environments with empty, nonempty, or unknown axiom dependencies use the `axioms` field on each cited declaration’s frozen row. An environment citing several theorems counts as axiom-free only when each has an empty record. For strict measurements and the two verification commands, see [Appendix A](appendix-a.md).

::: {.stats src="summary"}
:::

The complete index of frozen declarations cited across text and media, with direct line-level source links at the pinned commit, is generated on demand during compilation; inclusion in the index does not alter any result's epistemic tier.

::: {.stats src="declarations" display="link" format="html"}
Open the generated declaration index
:::

When consulting these compiled statistics, keep the boundary between indexing and proof responsibility explicit:

::: {.remark #rem-om-appb-epistemic-boundary title="Boundary Between Live Statistics and Mathematical Warrant"}
The summary and index track the frozen references, axiom dependencies, and environment counts used in publication. The chapters provide the mathematical hypotheses and proofs. For backend axiom evidence, see [Appendix A §A.3](appendix-a.md#sec-om-appa-frozen-registry).
:::
