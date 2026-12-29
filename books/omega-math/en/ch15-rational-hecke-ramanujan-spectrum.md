# Chapter 15 Complex-Free Hecke–Ramanujan Rational PSD Bounds and the Norm-5 Spectral Gap

[Chapter 14](ch14-adelic-closure-and-hurwitz-primes.md) selected a canonical conjugate-paired set of norm-$p$ spinors for primes $p\equiv1\pmod4$. At $p=5$, choose one spinor from each of the three conjugate pairs in $S_5$. Their rational rotations freely generate $F_3$, and their conjugates give the three inverse rotations. Free generation keeps reduced words distinct. To measure how rapidly averaging mixes functions on the three-sphere, we need the spectrum of the spherical Hecke operator.

Squaring the Ramanujan bound gives a rational positive-semidefinite (PSD) criterion. A finite Toeplitz equivalence connects it to the unit circle for a real eigenvalue. For the canonical $S_5$, the zero-axiom results give the pointwise eigenvalue $-2/5$ on $\chi_1$, its margin $496/25$, a scalar character recurrence at every integer spin, and exact matrix data in symmetric degrees $1$ through $4$. We derive the bridge from the scalar recurrence to the harmonic trace, check six integer-spin shells, then turn to the finite bipartite graph $X^{5,13}$.

## 15.1 Spherical Hecke Operators and the Complex-Free Rational Ramanujan PSD Criterion

Take the real unit three-sphere $S^3$ with normalized Haar measure as in [Chapter 10](ch10-peter-weyl-rational-spin-shells.md) and [Chapter 11](ch11-pi-free-haar-integration.md). Restrictions of rational-coefficient polynomials form the algebraic direct sum of the harmonic shells $\mathcal H_j(\mathbb Q)$ of degrees $2j$. Their inner products are rational by the factorial Haar formula. The constant shell has $j=0$. The positive-degree shells have mean zero, and their real span is dense in the zero-mean subspace of $L^2(S^3)$. Even degrees descend under $q\sim -q$ to projective space. Odd degrees, including the coordinate $w$, distinguish the two lifts.

::: {.definition #def-ch15-spherical-hecke-psd title="General Odd-Prime Spherical Hecke Operator and Rational Ramanujan PSD Form"}
Let $p$ be an odd prime. Choose a set $A$ with one norm-$p$ representative from each of the $p+1$ left Hurwitz-unit classes. For the canonical construction when $p\equiv1\pmod4$, take $A=S_p$ from [@def-ch14-hurwitz-prime-spinors]. To act on the **unit** three-sphere, use the unit quaternions $s_\pi=\pi/\sqrt p$ and put

$$
(\widehat T_p f)(q):=\sum_{\pi\in A}f(qs_\pi),\qquad T_p:=\frac{\widehat T_p}{p+1}.
$$

Take Haar measure of total mass $1$. On finite sums of nonconstant rational harmonic polynomials restricted to the sphere, the **rational Ramanujan criterion** is $Q_p(f)\ge0$ for every such $f$, where

$$
Q_p(f):=4p\,\langle f,f\rangle_{\mathrm{Haar}}-\langle\widehat T_p f,\widehat T_p f\rangle_{\mathrm{Haar}}.
$$

For homogeneous degree $d=2j$, the unscaled substitutions $q\mapsto q\pi$ have rational coefficients. The sphere substitutions multiply their sum by $p^{-d/2}$, so the squared norm uses only the rational factor $p^{-d}$. Distinct degrees remain orthogonal, giving $Q_p(f)\in\mathbb Q$ on finite sums as well.
:::

Right translations preserve Haar measure and each harmonic degree. The constant $1$ gives $Q_p(1)=-(p-1)^2$, so we test on the zero-mean complement. The criterion is equivalent to the norm bound $\|\widehat T_p\|\le2\sqrt p$ on that complement. Rational harmonic polynomials span each real harmonic degree over $\mathbb R$, and their finite sums are dense in real zero-mean $L^2$. Conjugation closure $A=\overline A$ makes $\widehat T_p$ self-adjoint, since $s_\pi^{-1}=s_{\overline\pi}$. In that case the criterion is equivalent to $\widehat\lambda^2\le4p$ for every nonconstant shell eigenvalue. For the average, $\lambda=\widehat\lambda/(p+1)$ and the energy ratio is then at most $4p/(p+1)^2$. At $p=5$ this gives $9\lambda^2\le5$ and an energy ratio at most $5/9$. Even degrees descend to $\mathrm{SO}(3)$. On odd degrees the signs of the unit quaternion lifts matter.

Removing the constants still leaves an inequality to prove. Take $p=3$ and $\pi_{s,t}=(3,1,s,t)/2$ with $s,t\in\{1,-1\}$. Each has squared norm $3$. For two distinct choices the real part of $\pi_{s',t'}\pi_{s,t}^{-1}$ is $5/6$ or $2/3$, according as one or both signs differ. A Hurwitz unit has real part in $\{0,\pm1/2,\pm1\}$, so the four representatives belong to distinct left classes. This set lacks conjugate pairing. For the mean-zero degree-one harmonic $f(w,x,y,z)=w$, the four normalized translates sum to $(6w-2x)/\sqrt3$. The coordinate squares each integrate to $1/4$ and $\langle w,x\rangle_{\mathrm{Haar}}=0$, giving

$$
Q_3(f)=12\cdot\frac14-\frac{6^2+2^2}{3\cdot4}=-\frac13.
$$

## 15.2 The Unit-Circle Toeplitz PSD Equivalence and Epistemological Boundaries of Critical Spectra

Why does a quadratic positivity condition such as $4p - \widehat{\lambda}^2 \ge 0$ mirror critical-line and unit-circle spectral localization across number theory? The **finite power-sum Toeplitz circle criterion** in the pinned `trureturing` library pins down this equivalence with complete precision (this declaration is built on Mathlib; its frozen record carries no axiom measurement, so the three standard axioms `propext`, `Classical.choice`, and `Quot.sound` are only a permitted upper bound):

::: {.theorem #thm-ch15-toeplitz-circle title="Equivalence Between Power-Sum Toeplitz Positive Semidefiniteness and Unit-Circle Location" lean="D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one"}
Let $u : \operatorname{Fin} m \to \mathbb{C}$ be a finite family of nonzero complex numbers ($u_j \neq 0$ for all $j$) closed with multiplicities under unit-circle inversion $z \mapsto (\bar{z})^{-1}$, witnessed by a permutation $\sigma \in S_m$ satisfying $u_{\sigma(j)} = (\overline{u_j})^{-1}$ for every $j$. Define the power sums at integer indices $p_k := \sum_{j} u_j^k$ ($k \in \mathbb{Z}$) and the $(N + 1) \times (N + 1)$ Toeplitz matrix $T_N(u) := [p_{a - b}]_{0 \le a, b \le N}$. Then for every natural number $N$ with $N + 1 \ge |\{u_j : j \in \operatorname{Fin} m\}|$ (at least the number of distinct values of $u$),

$$
T_N(u) \succeq 0 \quad \Longleftrightarrow \quad \forall j \in \operatorname{Fin} m,\; |u_j| = 1.
$$

:::

::: {.proof}
If every $|u_j| = 1$, then $p_k = \sum_j u_j^k$ are the circle moments of the finite Dirac measure $\mu = \sum_j \delta_{u_j^{-1}}$, so $T_N(u)$ is positive semidefinite for every $N$ (the frozen declaration [`powerSum_toeplitz_posSemidef_of_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.powerSum_toeplitz_posSemidef_of_norm_eq_one), obtained from `circle_moment_toeplitz_posSemidef`). Conversely, using the inversion symmetry $\sigma$, the quadratic form on any coefficient vector $x$ equals $x^* T_N(u) x = \sum_j \overline{P(\overline{u_j})}\,P(\overline{u_{\sigma(j)}})$, where $P$ is the polynomial of degree $< N + 1$ with coefficients $x$. If some $|u_i| \neq 1$, then $a := \overline{u_i}$ and $b := u_i^{-1} = \overline{u_{\sigma(i)}}$ are distinct points in $s = \{\overline{u_j}\}$. Since $|s| \le N + 1$, Lagrange interpolation builds a polynomial $P$ of degree $< N + 1$ taking value $1$ at $a$, $-1$ at $b$, and $0$ at all remaining points of $s$; every summand then has nonpositive real part and the $i$-th summand equals $-1$, forcing $\operatorname{Re}(x^* T_N(u) x) \le -1 < 0$ and contradicting positive semidefiniteness. The full proof is checked by the Lean kernel.
:::

Specializing [@thm-ch15-toeplitz-circle] to a single real Hecke eigenvalue $\widehat{\lambda} \in \mathbb{R}$ makes the Satake-to-PSD bridge completely transparent (`by direct algebraic derivation`). Factor the local Euler polynomial as $1 - \widehat{\lambda} X + p X^2 = (1 - \alpha X)(1 - \beta X)$ and set $u_1 := \alpha / \sqrt{p}$ and $u_2 := \beta / \sqrt{p}$. Since $u_1 u_2 = 1$ and $u_1 + u_2 = \widehat{\lambda}/\sqrt{p} \in \mathbb{R}$, the pair $(u_1, u_2)$ is automatically closed under $z \mapsto (\bar{z})^{-1}$ (either both lie on the unit circle with $u_j = (\overline{u_j})^{-1}$, or both are real and swapped by $\sigma = (1\;2)$). Its $2 \times 2$ power-sum Toeplitz matrix ($N = 1$, $N + 1 = 2$) is

$$
p_0 = 2, \qquad p_1 = p_{-1} = u_1 + u_2 = \frac{\widehat{\lambda}}{\sqrt{p}}, \qquad
T_1(u) = \begin{pmatrix} 2 & \widehat{\lambda}/\sqrt{p} \\ \widehat{\lambda}/\sqrt{p} & 2 \end{pmatrix}.
$$

Thus $T_1(u) \succeq 0$ if and only if $\det T_1(u) = 4 - \frac{\widehat{\lambda}^2}{p} = \frac{4p - \widehat{\lambda}^2}{p} \ge 0$, matching the complex-free rational inequality **$4p - \widehat{\lambda}^2 \ge 0$** identically.

::: {.remark #rem-ch15-rh-epistemology title="Epistemological Boundaries: Quaternion Hecke–Ramanujan Bounds Versus Classical RH and Higher Automorphic Spectra"}
The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) locates every nontrivial zero of $\zeta$. The [Dirichlet zero-location theorem](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) locates the zeros of every Dirichlet $L$-function in the open critical strip. Levent Alpöge's original declarations appear in the [fixed version of `Main.lean`](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Main.lean), and their standard-axiom closures are recorded in the [independent audit](https://math.mit.edu/~drew/grh/audit.log). These declarations are frozen in the classical analysis library. The rational Hecke bounds below have their own proofs in `OmegaMath`. The following four classes retain their own evidence boundaries:

1. **Pinned Lean kernel anchors:** In the classical layer, [@thm-ch15-toeplitz-circle] formally establishes the abstract equivalence between Toeplitz positive semidefiniteness and unit-circle localization for finite inversion-closed families (a criterion equivalence, not a proof locating zeros of any specific $L$-function). Among the D5 results using `OmegaInit` and `OmegaMath` (`strict_omega.axioms: []`), [@thm-ch15-hecke-t5-chi1-eigenvalue] and [@thm-ch15-hecke-t5-ramanujan-margin] formally certify the universal norm-$5$ spin-$1$ character eigenvalue $-\frac{2}{5}$ for **every** nonzero integer quaternion $\mathbf{q} \in \mathbb{Z}^4 \setminus \{0\}$ together with its positive rational margin $\frac{496}{25} > 0$, while [@thm-ch15-lps-hecke-trace-formula], [@thm-ch15-lps-hecke-traces], [@thm-ch15-lps-ramanujan-margins], and [@thm-ch15-lps-degree-four-eigenbasis] formally certify the scalar character recurrence at every integer spin, its first six rational values, the four low symmetric-power integer matrices and strict margins ($d = 1, 2, 3, 4$, spins $j = \frac{1}{2}, 1, \frac{3}{2}, 2$), and the complete five-line degree-$4$ integer eigenbasis.
2. **Full-spectrum bounds for the canonical LPS construction (literature result, not formalized in this book).** For the canonical $S_p$ with $p\equiv1\pmod4$, Lubotzky, Phillips, and Sarnak proved the bound $|\widehat\lambda|\le2\sqrt p$ on the nonconstant harmonics of $\mathrm{SO}(3)$ (*Comm. Pure Appl. Math.* **40**, 401–420, 1987). Their finite Cayley graphs $X^{p,q}$ have the same bound on the nontrivial adjacency spectrum, excluding both $\pm(p+1)$ in the bipartite case (*Combinatorica* **8**, 261–277, 1988). The shell calculations for $V_3,\dots,V_6$ and the finite shift check for $X^{5,13}$ below use exact arithmetic.
3. **Structural correspondence (`MODEL`):** Viewing $4p\,\langle f, f\rangle_{\mathrm{Haar}} - \langle \widehat{T}_p f, \widehat{T}_p f\rangle_{\mathrm{Haar}} \ge 0$ for zero-mean harmonic polynomials $f$ (via the $2 \times 2$ Satake bridge to [@thm-ch15-toeplitz-circle]) as the complex-free, log-free rational internalization of critical-line spectral optimality on the rational-coefficient harmonics of the three-sphere (only the even degrees descend to the ray space $\mathbb{T}_3(\mathbb{Q})\cong\mathbb{QP}^3$ of Chapter 3) is a structural interpretation of `OmegaMath`; it does **not** logically imply classical RH or Dirichlet GRH.
4. **Open spectral frontiers (`OPEN`):** The general Ramanujan–Petersson conjecture for non-holomorphic Maass waveforms and higher-rank automorphic representations on $\mathrm{GL}_n$ ($n \ge 3$), the Extended Riemann Hypothesis (ERH) for Dedekind zeta functions of general number fields, the Grand Riemann Hypothesis (Grand RH) for general automorphic $L$-functions, and any standalone zero-axiom `OmegaMath` internalization of classical $\zeta(s)$ spectral theory remain strictly **`OPEN`**.

**One radius, two finite readings (manual algebraic derivation).** The companion volume's [comparison of Nyman–Beurling distance and Li curvature](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch34-s31-arc-calculus-riemann-and-hermite-biehler.md) uses the Cayley coordinate $z(s)=1-1/s$: a hypothetical nontrivial zero $\rho$ in the right half of the critical strip gives $r=|z(\rho)|\in(0,1)$ and a common floor $d_N^2\ge r^2(1-r^2)>0$ for every finite Nyman distance; the same hypothesis forces failure of positive semidefiniteness at some finite order of the canonical Li-curvature Toeplitz matrix. The first tests whether approximation errors tend to zero; the second tests the sign of a matrix.

At the rational radius $r=3/5$, both the positive polynomial and the order-two matrix for the inversion-closed family $(r,r^{-1})$ can be calculated by hand:

$$
\begin{aligned}
r^2(1-r^2)&=\frac{144}{625}>0,\\
T_1(r,r^{-1})&=\begin{pmatrix}2&34/15\\34/15&2\end{pmatrix},
\qquad \det T_1=-\frac{256}{225}<0.
\end{aligned}
$$

The matrix is the specialization of [@thm-ch15-toeplitz-circle] to two distinct real nodes. The positive number $144/625$ is only a rational evaluation of the distance-floor polynomial, not an actual $d_N^2$. This example constructs no $\zeta$ zero and does not reduce its infinite analytic zero set to an order-two matrix. Rational arithmetic retains the algebraic shape of the bridge; passing from finite certificates to the global analytic object still requires a separate proof.

:::

The unit-circle criterion locates the spectrum. To compare genuinely different proof mechanisms, we must also ask which estimate on which object forces it there. Once the location is fixed, multiplicity remains additional information.

::: {.remark #rem-ch15-independent-rh-routes title="Independent RH Routes: Proof Obligations and Multiplicity Boundaries (Source comparison, literature results and manual derivation)"}
**Separate a rewriting from an independent mechanism.** Alpöge's Stepanov-type route uses arithmetic integrality to constrain the size of theta lifts. The [fixed compact-edition guide of `lsernau/grh-lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md) explains that the roughly 76,000-line edition follows this method; it does not constitute a second independent proof. Its [proof spine](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean) uses A, "short forms," and B, "enough forms," to obtain an upper bound for the covolume of a theta-lift family, and C, "integral forms are long," to obtain a lower bound on the same covolume. Cancelling the common main term gives `star_inequality`; a one-sided prime-error estimate and a Landau-type nonvanishing criterion then give `New.grh`. The mechanism pits arithmetic size against integrality. It does not construct a self-adjoint operator whose spectrum consists of zeta zeros.

The rows below compare the mathematical obligations that an independent proof must meet directly. Classical criteria and their research programs do not become additional completed proofs merely through equivalence to RH.

| Route | Object carrying the decisive estimate | Step needed for an independent conclusion |
| --- | --- | --- |
| Stepanov / theta lifts | Automorphic forms, integral lattices and theta-lift covolumes | The upper bounds A and B and lower bound C yield a power saving for a prime error; the external formalization completes this chain |
| Masullo's functional-analysis / trace-formula draft | Adelic function spaces, spectral projections, global and local traces | Justify the global-to-$S$-local comparison and the contributions of zeros omitted outside a narrow spectral strip; an obligation remains unproved at the fixed version below |
| Weil positivity | The test-function quadratic form in the explicit formula | Prove positivity on the full test class directly from prime, pole and archimedean terms; writing its spectral side as positive squares alone would already use zero localization |
| Connes | Adelic-class-space traces and spectral realizations | Establish the required global trace comparison, including regularization and test-function domains; a local trace formula does not complete the global argument |
| Nyman / Burnol | Approximation distances and zero obstructions in Mellin / Fourier Hilbert spaces | Directly produce approximation-error upper bounds tending to zero for the actual arithmetic functions; finite Gram positivity alone does not control this limit |
| de Branges / Hermite–Biehler | Entire structure functions and reproducing kernels | Establish the required kernel positivity directly for a structure function matching zeta, with its domain checked; an RH-equivalent positivity condition cannot serve as an input |
| de Bruijn–Newman | Real zeros of the backward-heat family $H_t$ | Independently prove that every zero of $H_0$ is real, or $\Lambda\le0$; Rodgers–Tao's $\Lambda\ge0$ controls the other direction |

**The concrete interface in Masullo's route.** Alessandro Maria Masullo, *The Music of the Primes* ([draft of November 20, 2026](https://math216.wordpress.com/wp-content/uploads/2026/11/the-music-of-the-primes.pdf)), §12.3, §12.5 and Chapter 13, attempts to reach Hecke GRH over general number fields through functional analysis and a trace formula. Its theta functions cannot be identified with Alpöge's theta-lift covolume estimates by their names alone. The [fixed status account](https://github.com/mccorvie/riemann-masullo/blob/ef8ada3cd3b5ce8002f5f2d8bcbc20cec85752d7/README.md#comparator) of `mccorvie/riemann-masullo` reports that its terminal theorems still depend on the unproved `traceFormula_exteriorZeros`. Its [§12.5 source](https://github.com/mccorvie/riemann-masullo/blob/ef8ada3cd3b5ce8002f5f2d8bcbc20cec85752d7/RiemannMasullo/Ch12_TraceGeometric/Sec5.lean) retains that gap explicitly: for every positive strip width and admissible test, the sum of the exterior-zero terms must vanish, with boundary zeros included outside the strip. This attribution refers to the linked source and status account; it is neither a replay by this book nor a rejection of every possible repair. In particular, a terminal file without a local `sorry` can still depend on unproved declarations.

**Sources and status of the other routes.** Connes, *Trace formula in noncommutative geometry and the zeros of the Riemann zeta function* (1999, [arXiv:math/9811068v1](https://arxiv.org/abs/math/9811068v1)), interprets critical zeros as an absorption spectrum and possible noncritical zeros as resonances, a more precise claim than simply finding a spectrum. Burnol, *A lower bound in an approximation problem involving the zeros of the Riemann zeta function* (2002, [arXiv:math/0103058v2](https://arxiv.org/abs/math/0103058v2)), supplies approximation obstructions; Báez-Duarte, *A strengthening of the Nyman–Beurling criterion for the Riemann Hypothesis* (2003, [arXiv:math/0202141v2](https://arxiv.org/abs/math/0202141v2), Theorem 1.1) supplies the closure criterion using integer dilations. These are literature results, not new independent RH proofs supplied here. The companion volume's [§31.3](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch34-s31-arc-calculus-riemann-and-hermite-biehler.md) gives the specific de Branges kernels, Weil-type zero forms and heat-flow criteria with their sources. Conrey–Li's analysis of additional positivity conditions underscores the need to check the precise condition ([arXiv:math/9812166v1](https://arxiv.org/abs/math/9812166v1)); the Rodgers–Tao lower bound is in *The de Bruijn–Newman constant is non-negative* (2020, §1, [10.1017/fmp.2020.6](https://doi.org/10.1017/fmp.2020.6)). None of these external sources acquires this book's frozen-verification badge through this remark.

**Evidence ledger for the post-GRH frontier.** For zero localization, the frozen `LEAN ✓` declarations cited in this chapter are `D5/S3/Zeros/GRH.riemannHypothesis` and `D5/S3/Zeros/GRH.LFunction_eq_zero_re` (whose statement is the proposition `DirichletLZerosOnLine`); they certify the covered $\zeta$ and Dirichlet families, not any route in the table. The route descriptions, finite trace identities, phase countermodels and heat comparisons above are `Literature` or `manual derivation` unless a local declaration is cited explicitly. The remaining targets are `OPEN`: simplicity of the nontrivial $\zeta$ zeros, pair correlation and a canonical Hilbert–Pólya operator, extended RH for general Dedekind zeta functions, GRH for general Hecke and Artin factors (including the holomorphy needed to read their orders), and the corresponding $\mathrm{GL}_2$ and higher-rank/Grand RH problems. A criterion equivalent to RH, or a positive finite matrix, cannot be relabelled as a second proof or as a post-GRH theorem without its own global analytic and arithmetic bridge.

**Location and multiplicity separate in a hand calculation.** Repeat one unit-circle point, $u_1=u_2=u$. For every $N\ge0$,

$$
\begin{aligned}
p_k&=2u^k,\\
T_N&=[2u^{a-b}]_{0\le a,b\le N}=2vv^*,\\
v&=(1,u,\ldots,u^N)^{\mathsf T}.
\end{aligned}
$$

Thus $x^*T_Nx=2|v^*x|^2\ge0$: the localization criterion [@thm-ch15-toeplitz-circle] permits repeated nodes. Likewise, for real $\gamma$, the self-adjoint matrix $A=\gamma I_2$ satisfies, when $z\ne\gamma$,

$$
\begin{aligned}
\det(zI_2-A)&=(z-\gamma)^2,\\
(zI_2-A)^{-1}&=\frac{I_2}{z-\gamma},\\
\operatorname{Tr}(zI_2-A)^{-1}&=\frac{2}{z-\gamma}.
\end{aligned}
$$

The resolvent has a first-order pole, but its residue projection has rank $2$ and its trace has residue $2$. A first-order resolvent pole therefore does not certify a simple eigenvalue. For a positive integer $m$, the local analytic factorization $f(s)=(s-\rho)^m g(s)$, with $g(\rho)\ne0$, gives $f'/f=m/(s-\rho)+g'/g$, hence $(s-\rho)f'(s)/f(s)\to m$. This scalar reading records multiplicity. These calculations are manual algebraic or local analytic derivations, not formalized in this remark.

Readings must also distinguish complete traces from vector spectral measures. The appendix's [resolvent acquisition comparison](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-resolvent-acquisition) proves manually that $s$ prescribed distinct upper-half-plane complex probes identify a real measure with at most $s$ atoms; a complete $M$-occurrence counting source permits a direct Pick-rank simplicity test using $M-1$ complex readings and an exact mass row. With unit weight per occurrence, known compact support, and $M\ge2$, [counting-polynomial reconstruction](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-optimal-fixed-probes) needs only $\lceil M/2\rceil$ designed fixed probes; every smaller prescribed bank admits simple/repeated ambiguity. Optimal design does not make every bank of that size good, and a coefficient-error bound does not automatically certify noisy simplicity. The [fixed-height precision bounds](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-clustered-resolvent-precision) give, again for $M\ge2$, matching worst-case order $\Delta^M$: the designed bank has an explicit sufficient gap margin, while every nonempty fixed finite upper-half-plane bank has actual simple/repeated clusters attaining that order. A separate [near-real scalar certificate](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-near-real-scalar-certificate) shrinks heights with center spacing: with a complete unit-occurrence bound $M$, it uses $M$ imaginary scalars to exclude all empty cells, without first reconstructing a simple reference. Its constant peak-normalized tolerance requires suitable centers, small-shift acquisition and explicit position errors; it proves no optimal query count. A [predetermined upper-peak grid](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-count-free-grid) instead certifies local simplicity without source centers or a count input: every upper error-bound reading must be below $8/5$. Separated complete sources pass with normalized error below $19/80$; at fixed normalized error $1/10$, distinguishing separated simple sources from repeated sources needs nonadaptive query order $\Theta(W/\Delta)$ for a window of width $W$, even allowing arbitrary positive probe heights. All proofs are manual; positivity, unit occurrences and the respective geometric and complete-error contracts remain essential. Vector spectral weights may miss eigenspaces; the complete count, coordinates, background and tail errors for actual $\Xi$ still require independent acquisition, and arithmetic simplicity remains unresolved.

[Adaptive bisection](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-adaptive-scalar-certificate) refines only windows that have not passed the upper-peak test, without an occurrence-count or true-gap input. For a complete finite source it halts exactly when the tested closed interval is simple. This is a semidecision; failure or nontermination gives no finite negative answer. A supplied design gap sets a finite depth budget, yielding a finite decision only under a global-separation-or-in-window-repetition promise. For complete two-occurrence sources inside the window with $W>\Delta$, the query count is $O(1+\log(W/\Delta))$: its order improves on the preceding nonadaptive linear lower bound at the same error as $W/\Delta$ grows. The [infinite-occurrence extension](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate) uses $\sum_j(1+\lambda_j^2)^{-1}<\infty$ as the exact finiteness contract for all positive-height readings, retaining the same local-simplicity semidecision. Its query bound uses a finite padded-window count and the complete exterior coefficient $C_R$, with an additive tail cost $O(W\sqrt{C_R})$ and a matching counterfamily for this bisection strategy. A computable finite depth additionally needs an effective tail bound and an explicit local-separation-or-in-window-repetition promise; local finiteness alone is insufficient. Complete compensation, termination and charging proofs remain manual arguments in the appendix. The [actual-xi acquisition construction](appendix-c-actual-xi-acquisition.md#sec-om-appc-actual-xi-acquisition) now supplies a mathematically computable complete reading, $U_h(c)=h\operatorname{Re}(\xi'/\xi)(1/2+h+ic)$, using the frozen RH theorem and explicit theta-integral and quotient errors. Each rational probe terminates; closed-window bisection terminates exactly when that window is simple. This is an unimplemented semidecision, with no actual-zero run, uniform stopping bound or global simplicity proof.

A [complex contour certificate](appendix-c-actual-xi-acquisition.md#sec-om-appc-contour-certificate) gives another finite-window mechanism without RH: certify the enclosing rectangle's total zero count $k$ with multiplicities, then exhaust it with $k$ disjoint one-zero disks to exclude missed roots. In $\Xi$ coordinates, $K=[A,B]+i[-1/2,1/2]$ retains all nontrivial zeros in the closed ordinate band. For simplicity alone, a [joint value/derivative margin](appendix-c-actual-xi-acquisition.md#sec-om-appc-joint-margin-certificate) certifies $|f|+\lambda|f'|>0$ through a finite rational cover, dispensing with counts, isolating disks and boundary nonvanishing. The appendix manually proves completeness, error budgets and effective theta derivative bounds for both certificates, retaining normalization costs and the quadratic collision-precision obstruction. Both searches remain unimplemented semidecisions. They prove no critical-line location and supply neither an actual-window acceptance nor all-height simplicity.

These comparisons also identify additional inputs a spectral route to simplicity would need: a **multiplicity-preserving** correspondence between arithmetic zeros and the spectrum, followed by a condition excluding higher-dimensional eigenspaces. For example, if a finite-dimensional self-adjoint operator has a cyclic vector $b$, so that $b,Ab,A^2b,\ldots$ span the space, their projections onto any eigenspace $E_\gamma$ are all $\gamma^kP_\gamma b$. They span at most one dimension, so $\dim E_\gamma=1$. The arithmetic correspondence and cyclicity would still require proof. This finite-dimensional argument constructs no spectral operator for zeta.

With a nonabelian commuting symmetry, the cyclicity test must distinguish the full space from its representation multiplicity spaces. [Appendix C §C.4](appendix-c.md#sec-om-appc-symmetry-multiplicity) proves the two exact seed counts and gives explicit $S_3$ operators whose group-orbit cyclicity agrees while their factorwise simplicity differs. Stronger rational positive-semidefinite counterexamples have the same complete characteristic polynomial and every ordinary trace, yet different simplicity in the standard multiplicity block; increasing ordinary moment order or precision cannot recover the missing representation labels. Character-resolved twisted traces recover each multiplicity block's moments, provided an isotypic projection trace is first divided by the irreducible representation dimension. The appendix gives the complete manual argument and the two-dimensional block test. Artin exponents then explain why the multiplicity target for a Dedekind product differs from that for an individual factor.

Subfields also supply label probes without twisted traces. The [subfield-order study](appendix-c-artin-subfield-orders.md#sec-om-appc-artin-subfields) manually proves that local orders from all intermediate fields of one Galois extension recover exactly the order totals on cyclotomic Galois orbits of complex irreducible characters; cyclic-subgroup fixed fields suffice. This repairs the $S_3$ regular-product ambiguity, while the two nontrivial $C_3$ characters can still mix. The appendix gives the complete reconstruction, integer kernel, simplicity classification and a polynomial ambiguity preserving conjugation and the paired functional equation; those polynomials are not actual Artin functions. Signed-order recovery supplies neither factor holomorphy nor actual factor simplicity.

Reading **every cyclic twisted Hecke order** instead recovers individual labels. The [classical Heilbronn argument in the same appendix](appendix-c-artin-subfield-orders.md#sec-om-appc-heilbronn-cyclic) also gives a complete manual proof that these nonnegative orders exclude hidden Artin poles at total Dedekind order zero or one: a simple zero can come only from one linear factor. Thus a new Dedekind zero at a point where the maximal abelian intermediate field's zeta function is nonzero must have order at least two. The appendix's degree-two $A_5$ germ model concerns cyclic twists and untwisted subgroup averages; noncyclic sign twists reject it. The [exact cone for all subgroup twists](appendix-c-artin-subfield-orders.md#sec-om-appc-all-subgroup-a5) raises the first permitted signed total order to three, or four with nonvanishing base-field zeta, and classifies every integer solution as a nonnegative integer combination of thirteen indecomposable generators: the five genuine irreducible characters and eight signed atoms. The appendix gives a constructive manual decomposition for arbitrarily large coefficients, minimality and every equality model. Every permitted vector already restricts to a genuine character on every proper subgroup, so adding their higher-dimensional irreducible probes cannot narrow this observation interface. Thus, away from base-field zeros, an actual $A_5$ Dedekind zero of total order at most three, if present, can only come from a simple zero in one degree-three factor, counted three times in the regular product. The [exact fixed-order classification](appendix-c-artin-subfield-orders.md#sec-om-appc-exact-a5-pole-depths) also retains every integer gap: with nonvanishing base-field zeta and total order exactly six, the seven inequalities again force all Artin factors holomorphic, although a degree-three factor may still have a double zero. This local conclusion retains the preceding Artin/Hecke analytic inputs and needs no Hecke GRH. Sharpness of the local models supplies no actual Artin counterexample and resolves neither general holomorphy, GRH nor simplicity.

Integrality adds another layer. The appendix's [integer reconstruction](appendix-c-artin-subfield-orders.md#sec-om-appc-integral-hecke) manually proves that, for $A_5$, all cyclic-twist rows generate a lattice of index exactly two: nonnegative integer readings still admit a half-integral coefficient model. Five specified Hecke factors instead give an integer inverse, with minimum field-degree sum $29$ when each factor's field degree over the base is counted separately. Even exact recovery of all actual orders leaves [three local divisor comparisons](appendix-c-artin-subfield-orders.md#sec-om-appc-artin-divisor-sandwich) to prove before obtaining holomorphy of every Artin factor. Separate holomorphy of the five Hecke inputs supplies none of these comparisons; the appendix's germ models construct no actual arithmetic poles.

Labels can also change the precision exponent at a collision. For two specified self-adjoint blocks, internal simplicity still permits a shared eigenvalue; Newton error bounds and a Sylvester determinant provide a separate certificate for disjointness, retaining every nonlinear error term. In the appendix's two positive-definite blocks of dimension two, the minimum cross-block gap is $2h$. Four labelled readings, the first two traces of each block, have linear-in-$h$ sufficient precision and common-report obstruction, whereas four ordinary traces of their direct sum have quadratic scales for both. This manual comparison concerns the specified collision family. An arithmetic application still requires a spectral correspondence preserving labels and multiplicities, with independently controlled errors.

The Hankel factorization needed for the following argument is already a frozen algebraic identity. It does not require the nodes to be distinct or even real.

::: {.lemma #lem-ch15-atomic-hankel-factorization title="Finite atomic Hankel factorization" lean="D5/S3/Weil/Pick/FiniteAtomicHankelVandermonde.hankel_moment_matrix_factorization"}
Let $I$ be a finite index set, let $w_a,z_a\in\mathbb C$ for $a\in I$, and let $n\ge0$ be an integer. Define $\mu_k=\sum_{a\in I}w_a z_a^k$, the matrix $H=(\mu_{i+j})_{0\le i,j<n}$, and the rectangular Vandermonde matrix $W_{ia}=z_a^i$ for $0\le i<n$, $a\in I$. Then

$$
H=W\operatorname{diag}(w_a)W^{\mathsf T}.
$$

The transpose is ordinary, without conjugation.
:::

::: {.proof}
The $(i,j)$ entry of the matrix product is $\sum_{a\in I}w_a z_a^i z_a^j=\mu_{i+j}$. The full proof is checked by the Lean kernel.
:::

This declaration is built on Mathlib; the frozen record has no axiom measurement, so the three standard axioms are only a permitted upper bound.

**From trace multiplicities to strict moment positivity (manual derivation with frozen algebraic ingredients).** Let $A$ be a self-adjoint $d\times d$ matrix, $d\ge1$, with real eigenvalues $\lambda_1,\ldots,\lambda_d$ listed with multiplicity and $r$ distinct values. Put $s_k=\operatorname{Tr}(A^k)$ for $k\ge0$ (so $s_0=d$), and for $n\ge1$ define the Hankel matrix $H_n=(s_{j+k})_{0\le j,k<n}$. Then

$$
\begin{aligned}
H_n&\succeq0,\qquad \operatorname{rank}H_n=\min(n,r),\\
\det H_d&=\prod_{1\le i<j\le d}(\lambda_j-\lambda_i)^2.
\end{aligned}
$$

Here is a direct proof. Combine equal eigenvalues into distinct values $\gamma_\ell$ with multiplicities $m_\ell>0$, and set $W_{j\ell}=\gamma_\ell^j$. The spectral theorem identifies the traces with the atomic moments; [@lem-ch15-atomic-hankel-factorization] then gives $H_n=W\operatorname{diag}(m_\ell)W^{\mathsf T}$. The evaluation matrix in [`finite_atomic_hankel_posSemidef`](lean:D5/S3/Analytic/ReflectedSpectrum/FiniteSignedNormalAtomicLocalizingCone.finite_atomic_hankel_posSemidef) has entries $\gamma_\ell^j$ with nodes on rows, so it is $W^{\mathsf T}$. Its ordinary moment matrix is exactly $H_n$: the cited theorem proves positive semidefiniteness for every depth and every finite real support family with nonnegative weights. For $n\ge r$ the distinct $r$ nodes and the nonzero weights $m_\ell$ satisfy [`prony_hankel_rank`](lean:D5/S3/Analytic/GoldenTomography/FinitePronyHankelReconstruction.prony_hankel_rank) over $\mathbb R$, which proves $\operatorname{rank}H_n=r$. For $n<r$ the rank conclusion still has a manual step: choosing $n$ distinct nodes and the powers $0,\ldots,n-1$ gives an invertible Vandermonde submatrix: over a field, the Vandermonde matrix of pairwise distinct nodes has nonzero determinant ([`vandermonde_det_ne_zero_of_injective`](lean:D5/S3/Analytic/GoldenTomography/FiniteVandermondeTomography.vandermonde_det_ne_zero_of_injective)); transposition preserves its determinant. Positivity of the diagonal weights means the weighted Gram matrix has the same rank as $W$, giving rank $n$ in this short-window case. At $n=d$, retain the repeated eigenvalue list and put $V_{ji}=\lambda_i^j$, so $H_d=VV^{\mathsf T}$. The Vandermonde determinant formula gives the product, including its zero value for repeated nodes. The spectral-theorem bridge, short-window rank conclusion and determinant product are still manual deductions, not the statements of the frozen declarations. The two additional declarations are built on Mathlib with no axiom measurement in their frozen records; the three standard axioms are only a permitted upper bound. Thus $H_d\succ0$ exactly when all eigenvalues are simple, and $d-\operatorname{rank}H_d=\sum_{\ell=1}^r(m_\ell-1)$. For example, $A=\gamma I_2$ gives $H_2=2\bigl(\begin{smallmatrix}1&\gamma\\\gamma&\gamma^2\end{smallmatrix}\bigr)$ with determinant $0$; replacing it by $\operatorname{diag}(\gamma-\varepsilon,\gamma+\varepsilon)$, $\varepsilon>0$, gives determinant exactly $4\varepsilon^2$.

**How many exact trace moments are needed?** Forming $H_d$ directly uses $s_{2d-2}$; a known dimension $d\ge3$ permits a shorter reading. For every known $d\ge1$, the first $d$ positive exact traces $s_1,\ldots,s_d$ determine the characteristic polynomial and hence whether the spectrum is simple. Write $P(X)=X^d+c_1X^{d-1}+\cdots+c_d$. Newton's identities

$$
s_k+c_1s_{k-1}+\cdots+c_{k-1}s_1+kc_k=0,
\qquad 1\le k\le d
$$

recover its coefficients recursively; at $k=1$ the intervening sum is empty. The source theorem [`power_sums_determine_split_characteristic_polynomial`](lean:D5/S0/Observation/NewtonPowerSumCharacteristicPolynomial.power_sums_determine_split_characteristic_polynomial) already proves that, over a characteristic-zero field, two enumerated spectra of $d$ elements counted with multiplicity have the same monic split polynomial if their first $d$ positive power sums agree. In the same module, [`matrix_charpoly_eq_of_spectral_power_sums_eq`](lean:D5/S0/Observation/NewtonPowerSumCharacteristicPolynomial.matrix_charpoly_eq_of_spectral_power_sums_eq) draws the matrix conclusion directly: two $d\times d$ matrices whose characteristic polynomials split over such spectra have the same characteristic polynomial. Here the self-adjoint spectral theorem separately converts traces into these power sums, and the manual test $\gcd(P,P')=1$ detects simplicity. Those two steps are outside the cited declarations. Both cited declarations are built on Mathlib; their frozen records carry no axiom measurement, so the three standard axioms are only a permitted upper bound.

For every $d\ge2$, one fewer trace cannot decide uniformly over this matrix class, even with spectra restricted to $[1,3]$. The smallest example is $C=\operatorname{diag}(2+1/\sqrt2,2-1/\sqrt2)$ and $D=2I_2$: both have trace $4$, but only $C$ is simple. For the general construction, let $0\le j<d$ and take

$$
\begin{aligned}
a_j&=\cos\frac{(2j+1)\pi}{2d},
&b_j&=\cos\frac{(2j+1)\pi}{d},\\
C&=\operatorname{diag}(2+a_j),
&D&=\operatorname{diag}(2+b_j).
\end{aligned}
$$

Both are strictly positive real self-adjoint matrices. The first-kind Chebyshev polynomial $T_d(\cos\theta)=\cos(d\theta)$ has leading coefficient $2^{d-1}$, giving

$$
\begin{aligned}
P_C(X)&=2^{1-d}T_d(X-2),\\
P_D(X)&=2^{1-d}\bigl(T_d(X-2)+1\bigr)
       =P_C(X)+2^{1-d}.
\end{aligned}
$$

Multiplicity needs proof here, not just a list of roots. The $a_j$ are distinct; the $b_j$ agree precisely in pairs $j\leftrightarrow d-1-j$, with the additional singleton $-1$ for odd $d$. Each paired value lies in $(-1,1)$ and satisfies $T_d'(\cos\theta)=d\sin(d\theta)/\sin\theta=0$, so it is at least a double root of $T_d+1$. These double roots and the odd singleton exhaust degree $d$, proving the displayed characteristic polynomials with their exact multiplicities. Thus $C$ is simple and $D$ has exactly $\lceil d/2\rceil$ distinct eigenvalues. Only the constant coefficients differ, so Newton's recurrence yields

$$
\begin{aligned}
\operatorname{Tr}(C^k)&=\operatorname{Tr}(D^k),
&&0\le k<d,\\
\operatorname{Tr}(D^d)-\operatorname{Tr}(C^d)&=-\frac{d}{2^{d-1}}.
\end{aligned}
$$

Moreover, **every complete Hankel section** $H_n$ available from this common prefix, $1\le n\le\lceil d/2\rceil$, is identical and strictly positive definite for both: its highest power is $2n-2\le d-1$, and the rank formula above gives rank $n$ for each spectrum. Strict positivity of those sections therefore cannot supply the missing $d$-th trace. This is a worst-case bound for a consecutive exact prefix over the entire known-dimension matrix class. It does not say that every shorter prefix has both realizations, or address arbitrarily selected orders, noisy readings or infinite spectra. At $d=1$ the spectrum is always simple, so there is no lower-bound counterexample.

**What precision does exact uniqueness require? (Manual derivation.)** Start with $A_0=2I_2$ and $A_t=\operatorname{diag}(2-\sqrt t,2+\sqrt t)$, where $0<t<1$. Both first traces are $4$; their second traces are $8$ and $8+2t$. The report $(4,8+t)$ has coordinate errors at most $t$ for both. The squared eigenvalue gap is $4t$. Even with known dimension and sufficiently many trace orders, exact uniqueness therefore supplies no uniform positive error tolerance.

The obstruction occurs in every fixed dimension $d\ge2$. Given $0<L<U$, choose $a$ and pairwise distinct $b_1,\ldots,b_{d-2}$ in $(L,U)$, all different from $a$; use empty products when $d=2$. Set

$$
\begin{aligned}
R(X)&=\prod_{i=1}^{d-2}(X-b_i),\qquad P(X)=(X-a)^2R(X),\\
\sigma&=\operatorname{sign}R(a)\in\{-1,1\},\qquad Q_t(X)=P(X)-\sigma t.
\end{aligned}
$$

Choose $\eta>0$ so that the closed intervals of radius $\eta$ centered at $a,b_i$ are disjoint and contained in $(L,U)$. Let $G$ be their endpoint set and take $\tau=\min_{x\in G}|P(x)|>0$. For $0<t<\tau$, $Q_t$ preserves the sign of $P$ at each endpoint. At both endpoints around $a$ the sign is $\sigma$, whereas $Q_t(a)=-\sigma t$; around each $b_i$ the endpoint signs are opposite. The intermediate value theorem gives one root on each side of $a$ and one in every other interval. These $d$ distinct real roots exhaust the degree, so all are simple. Make them the diagonal entries of a positive self-adjoint matrix $A_t$, and put $A_0=\operatorname{diag}(a,a,b_1,\ldots,b_{d-2})$. The perturbation sign ensures the real roots exist and cannot be reversed arbitrarily.

Write $s_k(t)=\operatorname{Tr}(A_t^k)$. The Newton recurrence above shows that changing only the constant coefficient by $-\sigma t$ gives

$$
\begin{aligned}
s_k(t)&=s_k(0),\qquad 0\le k<d,\\
s_d(t)-s_d(0)&=d\sigma t,\qquad
\|(s_k(t)-s_k(0))_{k=1}^d\|_\infty=dt.
\end{aligned}
$$

The two coordinate error boxes of radius $\varepsilon$ consequently overlap if and only if $\varepsilon\ge dt/2$. The midpoint of the two trace vectors proves sufficiency; the infinity-norm triangle inequality proves necessity. For every $\varepsilon>0$, choosing $0<t<\min(\tau,2\varepsilon/d)$ gives a simple and a repeated spectrum of the same known dimension, in the same positive bounded interval, with one admissible report for both.

The gap scale is quantitative as well. Put $m=\prod_i(|a-b_i|-\eta)>0$ and $M=\prod_i(|a-b_i|+\eta)$, and let $g(t)$ be the gap between the roots on opposite sides of $a$. At those roots, $|X-a|^2|R(X)|=t$ and $m\le|R(X)|\le M$, hence

$$
\begin{aligned}
2\sqrt{t/M}&\le g(t)\le2\sqrt{t/m},\\
\frac{dm}{4}g(t)^2&\le dt\le\frac{dM}{4}g(t)^2,\qquad
\lim_{t\downarrow0}\frac{dt}{g(t)^2}=\frac{d|R(a)|}{4}.
\end{aligned}
$$

For the limit, both roots tend to $a$ and continuity of $R$ makes each distance divided by $\sqrt t$ tend to $1/\sqrt{|R(a)|}$. This coefficient is a sharp limit along this pencil only; it is not claimed to be the optimal distance from arbitrary trace data to the repeated-spectrum locus. The quantifiers say that every positive error tolerance admits an indistinguishable pair. They do not exclude a robust certificate for a particular simple spectrum with a separation margin, and address neither $d=1$, infinite spectra nor actual zeta zeros. This precision argument uses no RH and acquires no Lean verification from the cited power-sum declaration.

**When are noisy data sufficient?** Once the dimension is known, the first $d$ traces and independently guaranteed error bounds yield complete nonlinear error bounds for the characteristic coefficients. If the reported polynomial has opposite endpoint signs on $d$ intervals with disjoint interiors, and endpoint magnitudes strictly exceed evaluation errors, it certifies that all roots are real and simple, with inter-interval gap bounds. [Appendix C](appendix-c.md#sec-om-appc-sign-certificate) gives the full manual proof and a rational example; along the isolated-double-root pencil above, a sufficient error radius has the order of the squared gap. For a fixed exact report with only its $d$th trace uncertain, the strict threshold is $dt$; the common midpoint report's $dt/2$ threshold has a different quantifier. These positive certificates preserve the preceding lack of uniform precision and do not settle actual zero simplicity.

This connects trace and positivity routes to the same finite simplicity test and specifies the data it needs. Applying it to a finite zero family still requires a multiplicity-preserving spectral realization, its full dimension and the correct trace moments. An arbitrary finite positive-definite Gram matrix supplies none of those inputs. Apart from the separately identified power-sum declaration, these matrix arguments are manual proofs; they provide no Lean verification of simple zeta zeros.

The bridge to the Hermite–Biehler route also has an exact determinant form. [Appendix C §C.2](appendix-c.md#sec-om-appc-sign-certificate) proves that, for a real-rooted polynomial of known degree, the derivative kernel built from $p+i\varepsilon p'$ has a Gram determinant at a full-dimensional set of distinct interior samples equal to the trace-Hankel determinant times an explicit sampling Vandermonde factor. Strict positivity below the full dimension cannot uniformly exclude repeated roots. In infinite dimension, $F(z)=\cos^2z$ even makes every finite interior Gram matrix strictly positive definite while retaining double real zeros. The missing reading is on the boundary: at a real zero of $F$, the kernel diagonal is $\varepsilon F'^2$. The appendix gives the complete manual proofs, separating interior positivity from a nonzero boundary derivative.

The same appendix transports boundary multiplicity to the shifted phase reading $P_h(x)=-h\operatorname{Im}(F'/F)(x+ih)$. For an explicit real-zero product class, its value at a zero tends to that zero's multiplicity as $h\downarrow0$, so a complete interval cap strictly below $2$ excludes repeated zeros. Manual proofs give the two-zero peak, a sharp amplification factor from finite samples to the interval, and the function/derivative ratio-error bound. A global cap at fixed $h$ also forces at most linear zero counting, however, and zeta's counting growth rules it out even if every zero is simple. Adaptive finite-interval certificates remain possible; complete actual $\Xi$ tails, sample errors and positive denominator margins still have to be acquired. Using the supplied real-zero location, this comparison provides neither an independent RH proof nor actual simplicity.

Phase also has an integrated kernel reading. For a finite target with known occurrence count $M$, the appendix manually proves that the normalized squared-phase integral is exactly $\operatorname{Tr}(C^2)$ for a Cauchy Gram matrix. A strict bound below $M+2$ excludes repeated occurrences and gives a sharp pair-gap lower bound. A finite-window upper bound for the complete function, with explicit leakage added, can certify this threshold while retaining all nonnegative exterior contributions. True multiplicity counts, a window buffer and denominator and error margins for the function ratio remain necessary inputs; this bridge supplies no actual $\Xi$ simplicity certificate.

The full Cauchy matrix also separates a nonzero determinant from a measurable spectral margin. [Appendix C.2](appendix-c.md#sec-om-appc-sign-certificate) manually proves that, at fixed height, a tight cluster of $n$ distinct occurrences has determinant decay $\delta^{n(n-1)}$ but smallest-eigenvalue decay $\delta^{2(n-1)}$. An inverse-diagonal formula recovers the latter precision scale. Matching ambiguity bounds concern general correlation-matrix errors. If both candidates must instead arise from real sources with fixed labels, the maximum-entry distance from complete calibrated phase data to a collision source is exactly $g/\sqrt{\alpha^2+g^2}$, where $g$ is the smallest source gap and $\alpha>0$ is the fixed height parameter. This gives linear precision along the whole cluster. Squared-modulus data have quadratic precision along that cluster, while retaining a fixed external anchor can restore a linear scale. Unknown independent feature phases change the source class again: whole-cluster collision distance is quadratic, while mirror orientation with at least three distinct values is cubic. Rooted triangle products retain the orientation lost by squared moduli; a separated anchor still restores linear collision precision. The appendix supplies complete manual proofs, realizability criteria, real-source midpoint witnesses and an a posteriori noncollision test. Tree observations can still confuse distinct and repeated sources; fan intensities from two separated anchors recover all gaps. The [sparse-acquisition section](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-sparse-cauchy) also recovers oriented coordinates from fewer complex edges, but a genuine simple/repeated-source pair then has cubic ambiguity; a complete noisy certificate matches that exponent for the specified family. Complex edge counts do not measure total scalar acquisition cost, and every denominator-error margin remains explicit. Adaptive height removes this cluster's conditioning collapse, while noncircular acquisition of the required readings, complete occurrence counts and full error control remain separate requirements.
:::

Approximation theory supplies another reading of multiplicity: retaining the derivative constraints at a zero together can raise the cost from $m$ to $m^2$. [The Appendix B page *How a Rational Matrix Records Squared Zero Multiplicity*](appendix-b-hilbert-multiplicity.md#sec-om-appb-hilbert-multiplicity) derives this factor from a rational Hilbert matrix, converts Gram and target-correlation errors into a finite-scale distance lower bound, and derives jet Gram and target-correlation budgets from Burnol's unitary representation on the full half-line. An invertible triangular change of basis gives an exact oscillatory principal matrix while changing target correlations into derivatives of the product of the multiplier and target function. An explicit digamma remainder then determines the first target moment's sign at heights at least $14$; retaining it strengthens the numerator of the two-jet witness's distance lower bound. For conjugate double zeros, the cutoff kernel also supplies explicit height constants, making the complete distance lower bound evaluable from height and scale alone; an explicit sufficient logarithmic cutoff retains at least half of the pair's limiting cost. Multiplier derivatives, frequency separation and actual annihilation relations determine whether the certificate applies to arithmetic approximation; block orthogonality in the model limit alone does not settle simplicity.

The two obstructions also share an identity requiring no RH assumption. For the distinct nontrivial zeros throughout the critical strip, with their actual analytic multiplicities $m_\rho$, the companion volume's [reflected decomposition](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/appendix-m.md#rem-appm-burnol-li-multiplicity-penalty) gives the convergent identity by manual derivation:

$$
\begin{aligned}
\sum_\rho\frac{m_\rho^2}{|\rho|^2}-2\lambda_1
 &=\sum_\rho\frac{m_\rho(m_\rho-1)}{|\rho|^2}\\
 &\quad+\frac12\sum_\rho
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}{|\rho|^2|1-\rho|^2}.
\end{aligned}
$$

The first term on the right measures multiplicity alone; the second measures departure from the critical line. Both are nonnegative. Reflection averaging and the unconditional Li zero sum give the identity; its full derivation and finite-height tail bounds belong to the appendix. This combination is not separately checked in Lean. Unit-window counts also give distinct tail budgets: the second term's tail over $|\operatorname{Im}\rho|>H$ is $O(\log H/H^3)$ and is smaller than $1/40000$ at $H=256$, while a conservative envelope for the first is $O(\log^2 H/H)$. These manual bounds control the two readings' truncation errors; a finite table cannot thereby exclude defects at every greater height. Once localization removes the second term, equality with the Li mass still requires eliminating the first, so simplicity needs an additional input.

More quantitatively, for $T>0$, an independently certified upper bound $\varepsilon<4/(T^2+1/4)$ on the total defect on the left excludes multiple zeros through height $T$ without assuming RH: reflection selects a representative with real part at most $1/2$, and conjugation supplies the cost of two distinct zeros. An off-line four-point orbit also yields a localization threshold; at fixed offset it decays as $T^{-4}$, whereas the simplicity threshold decays as $T^{-2}$. The appendix retains the complete orbits, strict boundaries and proof; obtaining the total defect upper bound remains a separate input.

The same sequence of full-space trial errors connects localization and simplicity through two rate thresholds (manual consequence). Let integers $N_j\ge2$ tend to infinity, with $v_j\in V_{N_j}$ and $U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$. The condition $\liminf_jU_j\log N_j<\infty$ alone already forces RH localization: any right-half-strip zero would impose a fixed positive lower bound on every $d_N^2$, making this product tend to infinity; reflection then excludes the left half-strip. The stronger bound $\liminf_jU_j\log N_j\le2\lambda_1$ also eliminates the multiplicity cost and forces every zero to be simple. The [same companion appendix](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/appendix-m.md#rem-appm-burnol-li-multiplicity-penalty) gives the full lower-limit argument. The argument is independent of the critical-line theorem. Constructing trial upper bounds that retain the error on the entire half-line remains necessary.

A single vector's spectral measure can also miss an entire eigenspace. The following bridge between bosonic occupations and finite permutations gives a calculation we can check term by term. It supplies a finite spectral model for positivity methods while exposing information that an arithmetic application must retain.

**Bosonic Occupations and Star Transpositions: What Does the Vacuum See?**
**Manual derivation, not formalized in Lean.** Fix an integer $N\ge1$. Write a partition $\lambda$ as occupation numbers $(m_j)_{j\ge1}$, with $|\lambda|=\sum_jjm_j\le N$. Give the mutually orthogonal monomials $p_\lambda=\prod_jp_j^{m_j}$ squared norms $z_\lambda=\prod_jj^{m_j}m_j!$. Let $P_N$ be the orthogonal projection deleting monomials of weighted degree greater than $N$, and define

$$
J_N=P_N\left(\sum_{j=1}^N\left(p_j+j\frac{\partial}{\partial p_j}\right)\right)P_N,
\qquad \Omega=p_\varnothing=1.
$$

Here $p_j$ denotes multiplication, and the two summands are adjoints. In the orthonormal occupation basis, creating one particle in mode $j$ has coefficient $\sqrt{j(m_j+1)}$; the factorial for repeated occupations must remain. For example, at $N=2$,

$$
\begin{aligned}
J_2 1&=p_1+p_2,&J_2p_1&=1+p_1^2,\\
J_2p_1^2&=2p_1,&J_2p_2&=2.
\end{aligned}
$$

**How the same operator becomes a sum of transpositions.** In the group algebra $\mathbb C[S_{N+1}]$, make the permutations an orthonormal basis and distinguish the symbol $0$. The subgroup fixing $0$ acts by conjugation. Let $O_\lambda$ be the orbit whose cycles not containing $0$ have lengths $\lambda$; its cycle containing $0$ has length $N+1-|\lambda|$. The stabilizer has size $z_\lambda$, so $|O_\lambda|=N!/z_\lambda$, and

$$
U(p_\lambda)=\frac{z_\lambda}{\sqrt{N!}}\sum_{\sigma\in O_\lambda}\sigma
$$

is an isometry onto the orbit-invariant subspace. Left multiplication by the star-transposition sum $J=\sum_{i=1}^N(0\,i)$ preserves this subspace. There are $jm_j$ transpositions merging an external $j$-cycle into the cycle containing $0$. Splitting a $j$-cycle from the latter has exactly one choice for each $1\le j\le N-|\lambda|$. The ratio of target and source orbit sizes converts these counts into $j\,\partial/\partial p_j$ and multiplication by $p_j$, respectively. Thus $UJ_N=JU$. In particular, $U\Omega$ is the normalized class sum of all $(N+1)$-cycles, rather than a single permutation.

**The exact vacuum law.** Write $\delta_a$ for unit mass at $a$. The spectral measure of $J_N$ at the unit vector $\Omega$ is exactly

$$
\mu_N=\sum_{k=1}^N\frac{k}{N(N+1)}(\delta_k+\delta_{-k}).
$$

The proof uses two classical representation-theoretic inputs: Vershik and Okounkov, *A New Approach to the Representation Theory of the Symmetric Groups. II* (2005, [arXiv:math/0503040v3](https://arxiv.org/abs/math/0503040v3)), Theorem 5.8 (p. 22) for branching and contents, and Theorem 8.1 (p. 27) for the full-cycle character formula. These remain literature results here. Finite-group Plancherel gives the normalized full-cycle class vector total mass $|\chi_\rho(c)|^2/(N+1)$ in an irreducible representation $\rho$: its Fourier matrix is $\sqrt{N!}\chi_\rho(c)I/\dim\rho$, and substitution into the weight $\dim\rho/(N+1)!$ gives that mass.

Only hooks $(N+1-r,1^r)$, $0\le r\le N$, have nonzero full-cycle character, equal to $(-1)^r$. Each hook therefore has total mass $1/(N+1)$. Its dimension is $\binom Nr$. Removing the last box gives contents $N-r$ or $-r$, with respective dimensions $\binom{N-1}r$ or $\binom{N-1}{r-1}$. Nonexistent corners give zero terms. Dividing by $\binom Nr$ gives proportions $(N-r)/N$ and $r/N$; summing over hooks proves the formula. Its total mass is $2\sum_{k=1}^Nk/[N(N+1)]=1$. At $N=2$, each of $\pm1$ has mass $1/6$ and each of $\pm2$ has mass $1/3$, giving second moment $3=\|J_2\Omega\|^2$.

**A direction invisible to the vacuum.** At $N=3$, put $q=3p_1-3p_2-p_1^3+p_3$. Substitution into the same truncated operator gives

$$
\begin{aligned}
J_3q&=3(1+p_1^2+p_1p_2)-3(2+p_1p_2)-3p_1^2+3=0,\\
\|q\|^2&=9+18+6+3=36,\qquad \langle\Omega,q\rangle=0.
\end{aligned}
$$

Thus $0$ is an eigenvalue of $J_3$ but is absent from the support of $\mu_3$. For every $k\ge1$, self-adjointness also gives $\langle J_3^k\Omega,q\rangle=\langle\Omega,J_3^kq\rangle=0$, so the vacuum is not cyclic for the whole space.

The vacuum measures after scaling to $J_N/N$ satisfy, for every $h\in C([-1,1])$,

$$
\frac1{N(N+1)}\sum_{k=1}^Nk\bigl(h(k/N)+h(-k/N)\bigr)
\longrightarrow\int_{-1}^1h(x)|x|\,dx.
$$

This is weak convergence of probability measures by ordinary Riemann sums; it requires neither RH nor the prime number theorem. Identifying the limit with a continuum Fock operator's vacuum law requires a separate construction and moment-limit proof. Applying it to the native Weil prime operator further requires an exact correspondence preserving arithmetic weights, every prime power, and one vacuum shared by both arms. None of those steps, operator-norm convergence, or zero simplicity is proved here. Nor does this calculation identify Alpöge's theta-lift covolume mechanism with Weil positivity as the same proof.

::: {.problem #prob-ch15-post-grh-simplicity title="After Critical-Line Localization: Are All Nontrivial Zeros Simple?"}
For every $\rho$ with $0<\operatorname{Re}\rho<1$ and $\zeta(\rho)=0$, prove $\zeta'(\rho)\ne0$, or $m(\rho)=1$. Classical RH and Dirichlet GRH locate zeros without resolving this problem. The positivity and self-adjointness examples above show that these abstract properties alone do not exclude multiplicity.
:::

Extensions across function families also require separating covered cases from general frontiers. For a finite abelian extension $K/\mathbb Q$, the classical factorization $\zeta_K(s)=\prod_\chi L(s,\chi)$, with $\chi$ ranging over the primitive Dirichlet characters attached to the characters of $\operatorname{Gal}(K/\mathbb Q)$, already reduces critical-strip zero localization to Dirichlet GRH (literature result; see L. C. Washington, *Introduction to Cyclotomic Fields*, second edition, Chapter 4, 1997, [10.1007/978-1-4612-1934-7](https://doi.org/10.1007/978-1-4612-1934-7)). Such Dedekind functions must not be relisted as unresolved cases. Still open are Dedekind GRH for general number fields, GRH for general unitarily normalized Hecke $L$-functions, including imaginary-quadratic characters outside the Dirichlet family, and GRH for general $\mathrm{GL}_2$ automorphic $L$-functions. Higher-dimensional Artin $L$-functions require separate treatment of holomorphy and zero localization. Neither the Dirichlet terminal statements above nor the Ramanujan bounds on this chapter's finite Hecke shells establish these general claims.

::: {.remark #rem-ch15-post-grh-status-matrix title="Post-GRH status matrix: what is frozen, reduced, or still open"}
The following matrix is an evidence map, not an additional RH theorem. `LEAN ✓` means that this book cites a frozen declaration with a concrete GID; `WRITTEN` records a literature reduction used here without a new frozen declaration; `OPEN` means that a new theorem would need genuinely new analytic or spectral input.

| Family or question | Evidence carried by this book | Status after the frozen Dirichlet layer | Missing obligation |
| --- | --- | --- | --- |
| $\zeta(s)$ and Dirichlet $L(s,\chi)$ | The frozen declarations `D5/S3/Zeros/GRH.riemannHypothesis` and `D5/S3/Zeros/GRH.LFunction_eq_zero_re` cited in this chapter and the companion volume | **LEAN ✓** for the stated classical and Dirichlet scopes | None for zero localization in those scopes; simplicity is separate |
| Finite abelian $K/\mathbb Q$ | The factorization into primitive Dirichlet $L$-functions quoted above | **WRITTEN** reduction; no new book declaration | Track the factors and their multiplicities for any downstream claim |
| General Dedekind $\zeta_K$ | No frozen declaration is cited here | **OPEN** (ERH) | A zero-localization theorem for arbitrary number fields |
| General unitarily normalized Hecke $L$-functions | Analytic continuation and functional equations are established; the frozen Dirichlet theorem covers a subfamily | **OPEN** for general GRH | Critical-line localization beyond the covered subfamily |
| Artin $L$-functions of dimension $>1$ | Finite Hecke-shell Ramanujan bounds do not supply Artin analytic continuation | **OPEN** | Holomorphy (where required) and zero localization, separately |
| Simple zeros, pair correlation, and a Hilbert–Pólya operator | The multiplicity examples and the problem immediately above show why location alone is insufficient | **OPEN** | Multiplicity control, correlation limits, or a multiplicity-preserving self-adjoint spectral realization |

This ordering prevents a common category error: a frozen theorem for a Dirichlet $L$-function can be consumed by a written factorization argument, but it cannot silently become a frozen theorem for every Dedekind, Hecke, or Artin $L$-function. The finite Toeplitz criterion [@thm-ch15-toeplitz-circle] and its Hecke specialization above supply an analogy and a test obligation; the global zero-localization theorem remains a separate input.
:::

## 15.3 Complete Algebraic Proof of the Universal Norm-5 Eigenvalue Identity

Let us now bring the abstract PSD criterion down to concrete, rock-solid integer algebra. On the fundamental spin-$1$ shell $V_1$ of $\mathrm{SO}(3, \mathbb{Q})$ (the Chebyshev character shell of [Chapter 10](ch10-peter-weyl-rational-spin-shells.md)), the homogeneous ray fidelity relative to $\mathbf{o} = (1, 0, 0, 0)$ is

$$
\kappa(\mathbf{q}, \mathbf{o}) = \frac{w^2}{w^2 + x^2 + y^2 + z^2} = \frac{w^2}{\|\mathbf{q}\|^2},
$$

and the spin-$1$ spherical character $\chi_1$ is the integer polynomial $U_2(\sqrt{\kappa}) = 4\kappa - 1$:

$$
\chi_1(\mathbf{q}) := 4\kappa(\mathbf{q}, \mathbf{o}) - 1 = \frac{3w^2 - x^2 - y^2 - z^2}{w^2 + x^2 + y^2 + z^2}.
$$

Remarkably, for **every** nonzero integer quaternion $\mathbf{q} = (w, x, y, z) \in \mathbb{Z}^4 \setminus \{0\}$ (represented in `OmegaMath` by `q : Quad4` with `q ≠ 0`), the action of $\widehat{T}_5$ on $\chi_1$ needs no integration or matrix diagonalization at all — four elementary polynomial steps settle the exact eigenvalue pointwise under signed rational equivalence (`Omega.IntRatio.Equivalent`) in D5 on the strict backend (`strict_omega.axioms: []`):

::: {.theorem #thm-ch15-hecke-t5-chi1-eigenvalue title="Universal Norm-5 Spherical Hecke Eigenvalue Identity on the Spin-1 Character" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_chi1_eigenvalue"}
The cited D5 declarations record `strict_omega.axioms: []`. For every nonzero integer quaternion $\mathbf{q} : \mathrm{Quad4}$ ($\mathbf{q} \neq 0$, i.e., $\mathbf{q} = (w, x, y, z) \in \mathbb{Z}^4 \setminus \{0\}$), the norm-$5$ spherical Hecke sum $\operatorname{heckeT5Chi1}(\mathbf{q}) = (\widehat{T}_5 \chi_1)(\mathbf{q}) = \sum_{r \in S_5}\chi_1(\mathbf{q}\cdot r)$ and the scaled spin-$1$ character $-\frac{2}{5}\operatorname{evalChi1}(\mathbf{q}) = -\frac{2}{5}\chi_1(\mathbf{q})$ satisfy signed rational equivalence `Equivalent` (`Omega.IntRatio.Equivalent`):

$$
(\widehat{T}_5 \chi_1)(\mathbf{q}) \;\equiv\; -\frac{2}{5}\,\chi_1(\mathbf{q}).
$$

:::

::: {.proof}
The proof unfolds in four zero-axiom integer-ring steps. First, from Hamilton's product formula $(\mathbf{q}\cdot(a, b, c, d))_w = w a - x b - y c - z d$, running $r$ over $S_5 = \{(1, \pm 2, 0, 0), (1, 0, \pm 2, 0), (1, 0, 0, \pm 2)\}$ produces three conjugate pairs of scalar components:

$$
(\mathbf{q}\cdot\boldsymbol{\pi}_{5,\pm x})_w = w \mp 2x, \qquad
(\mathbf{q}\cdot\boldsymbol{\pi}_{5,\pm y})_w = w \mp 2y, \qquad
(\mathbf{q}\cdot\boldsymbol{\pi}_{5,\pm z})_w = w \mp 2z.
$$

Second, summing the squares of all six scalar components cancels every cross term $\mp 4wx, \mp 4wy, \mp 4wz$ identically:

$$
\begin{aligned}
\sum_{r \in S_5} (\mathbf{q}\cdot r)_w^2
&= (w - 2x)^2 + (w + 2x)^2 + (w - 2y)^2 + (w + 2y)^2 + (w - 2z)^2 + (w + 2z)^2 \\
&= (2w^2 + 8x^2) + (2w^2 + 8y^2) + (2w^2 + 8z^2) \\
&= 6w^2 + 8(x^2 + y^2 + z^2)
= 8\|\mathbf{q}\|^2 - 2w^2.
\end{aligned}
$$

Third, because $\mathbf{q} \neq 0$ ensures $\|\mathbf{q}\|^2 > 0$ and every $r \in S_5$ has squared norm $5$, quaternion norm multiplicativity yields $\|\mathbf{q}\cdot r\|^2 = 5\|\mathbf{q}\|^2 > 0$. Dividing by $5\|\mathbf{q}\|^2$ gives the universal fidelity contraction in `Omega.IntRatio.Equivalent`:

$$
\sum_{r \in S_5} \kappa(\mathbf{q}\cdot r, \mathbf{o})
\equiv \frac{8\|\mathbf{q}\|^2 - 2w^2}{5\|\mathbf{q}\|^2}
\equiv \frac{8}{5} - \frac{2}{5}\kappa(\mathbf{q}, \mathbf{o}).
$$

Fourth, substituting into $(\widehat{T}_5 \chi_1)(\mathbf{q}) = \sum_{r \in S_5}\bigl(4\kappa(\mathbf{q}\cdot r, \mathbf{o}) - 1\bigr)$ gives identically

$$
(\widehat{T}_5 \chi_1)(\mathbf{q})
\equiv 4\left(\frac{8}{5} - \frac{2}{5}\kappa(\mathbf{q}, \mathbf{o})\right) - \frac{30}{5}
\equiv \frac{2}{5} - \frac{8}{5}\kappa(\mathbf{q}, \mathbf{o})
\equiv -\frac{2}{5}\bigl(4\kappa(\mathbf{q}, \mathbf{o}) - 1\bigr)
= -\frac{2}{5}\chi_1(\mathbf{q}).
$$

The full proof is checked by the Lean kernel.
:::

Once [@thm-ch15-hecke-t5-chi1-eigenvalue] locks the universal eigenvalue to $\widehat{\lambda}_1 = -\frac{2}{5}$, substituting into the complex-free rational Ramanujan PSD threshold $4p - \widehat{\lambda}_1^2 = 20 - (-2/5)^2$ at $p = 5$ delivers a strictly positive rational margin, likewise verified in D5 on the strict backend (`strict_omega.axioms: []`):

::: {.theorem #thm-ch15-hecke-t5-ramanujan-margin title="Rational Ramanujan Positivity Margin at Norm 5 on the Spin-1 Shell" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin"}
The cited D5 declarations record `strict_omega.axioms: []`. The complex-free rational Ramanujan margin at $p = 5$ for the spin-$1$ shell eigenvalue $-\frac{2}{5}$ satisfies both `Omega.IntRatio` equivalence and strict positivity:

$$
20 - \left(-\frac{2}{5}\right)^2 \;\equiv\; \frac{496}{25}
\qquad \text{and} \qquad
0 < \frac{496}{25}.
$$

:::

::: {.proof}
Evaluating $(-2/5)^2 \equiv 4/25$ and subtracting from $20 = 500/25$ inside `Omega.IntRatio` verifies cross-multiplication equivalence with $496/25$, while $0 < 496/25$ follows directly from the positive integer numerator $496 > 0$ and denominator $25 > 0$. The full proof is checked by the Lean kernel.
:::

In terms of the normalized Markov operator $T_5 = \frac{1}{6}\widehat{T}_5$, the spin-$1$ shell carries eigenvalue $\lambda_1 = -\frac{1}{15}$ and normalized margin $5 - 9\lambda_1^2 = 5 - \frac{1}{25} = \frac{124}{25} > 0$; directly summing the six $3 \times 3$ rotation matrices from [Chapter 14](ch14-adelic-closure-and-hurwitz-primes.md) ([@ex-ch14-mod5-rank1-free-group]) gives diagonal entries $(10 - 6 - 6)/5 = -2/5$ (`by direct algebraic derivation`), independently confirming $\widehat{T}_5|_{V_1} = -\frac{2}{5} I_3$.

::: {.example #ex-ch15-pointwise-chi1-check title="Pointwise Integer Audit: Verifying the Norm-5 Character Identity at q = (3, 1, −2, 4)"}
Pick the asymmetric integer quaternion $\mathbf{q} = (3, 1, -2, 4) \in \mathbb{Z}^4$ and check [@thm-ch15-hecke-t5-chi1-eigenvalue] step by step (`by direct algebraic derivation`):

- Squared norm $\|\mathbf{q}\|^2 = 3^2 + 1^2 + (-2)^2 + 4^2 = 30$, fidelity $\kappa(\mathbf{q}, \mathbf{o}) = \frac{9}{30} = \frac{3}{10}$, and character $\chi_1(\mathbf{q}) = 4\cdot\frac{3}{10} - 1 = \frac{1}{5}$.
- Six scalar parts $(\mathbf{q}\cdot r)_w$: $w - 2x = 1$, $w + 2x = 5$, $w - 2y = 7$, $w + 2y = -1$, $w - 2z = -5$, and $w + 2z = 11$.
- Sum of squares: $1^2 + 5^2 + 7^2 + (-1)^2 + (-5)^2 + 11^2 = 1 + 25 + 49 + 1 + 25 + 121 = 222$, matching $8(30) - 2(9) = 240 - 18 = 222$ exactly.
- Dividing by $5\|\mathbf{q}\|^2 = 150$ yields $\sum_{r\in S_5}\kappa(\mathbf{q}\cdot r, \mathbf{o}) = \frac{222}{150} = \frac{37}{25}$, and therefore

$$
(\widehat{T}_5\chi_1)(\mathbf{q}) = 4 \cdot \frac{37}{25} - 6 = \frac{148 - 150}{25} = -\frac{2}{25} = -\frac{2}{5} \cdot \frac{1}{5} = -\frac{2}{5}\chi_1(\mathbf{q}).
$$

:::

## 15.4 Rational Trace Table on Spherical Shells $V_\ell$ and the Bipartite Ramanujan Cayley Graph $X^{5,13}$

At integer spin $\ell$, write $V_\ell=\operatorname{Sym}^{2\ell}(\mathbb C^2)$ for one irreducible copy of dimension $2\ell+1$. Right translation on spherical matrix coefficients acts on one factor, so each eigenvalue from this copy repeats $2\ell+1$ times in the full degree-$2\ell$ harmonic space on the three-sphere. The six normalized lifts share scalar coordinate $1/\sqrt5$ ([@thm-ch14-lps-norm-five]). The scalar even Chebyshev sequence starts at $E_0(\kappa)=1$, $E_1(\kappa)=4\kappa-1$, with $E_{n+2}(\kappa)=(4\kappa-2)E_{n+1}(\kappa)-E_n(\kappa)$. At $\kappa=1/5$ the following frozen identity gives its integer numerator recurrence.

::: {.theorem #thm-ch15-lps-hecke-trace-formula title="Integer Recurrence for the Scalar Norm-5 Character" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_trace_formula"}
The cited D5 declaration records `strict_omega.axioms: []` on the strict backend and `axioms: ["propext"]` on the official backend. Let $\mathrm{S5.averageCharacter}(n) := E_n(\tfrac{1}{5})$ denote the `FiniteRatio` even Chebyshev character at $\kappa = \frac{1}{5}$, and define the scaled integer trace representative $\mathrm{S5.traceRepresentative}(n) := \mathrm{IntRatio.value}(a_n, 5^n)$ via the integer recurrence $a_0 := 1$, $a_1 := -1$, and $a_{n+2} := -6 a_{n+1} - 25 a_n$. Then for every $n \in \mathbb{N}$, signed rational equivalence `Omega.IntRatio.Equivalent` holds universally:

$$
\bigl(\mathrm{S5.averageCharacter}(n)\bigr).\mathrm{toRatio}
\;\equiv\;
\mathrm{S5.traceRepresentative}(n) = \frac{a_n}{5^n}.
$$

:::

::: {.proof}
Paired mathematical induction on $n$ carries the equivalence at both $n$ and $n + 1$ simultaneously. The base cases $n = 0$ ($1 \equiv 1/5^0$) and $n = 1$ ($-1/5 \equiv -1/5^1$) close directly by definitional reduction. In the inductive step, substituting the recurrence coefficient $4 \cdot \frac{1}{5} - 2 \equiv -\frac{6}{5}$ and scaling $a_k / 5^k$ by $5^2 = 25$ aligns both terms over the common denominator $5^{k+2}$, whence congruence of multiplication and subtraction in `Omega.IntRatio` yields $(-\frac{6}{5})\frac{a_{k+1}}{5^{k+1}} - \frac{a_k}{5^k} \equiv \frac{-6 a_{k+1} - 25 a_k}{5^{k+2}} = \frac{a_{k+2}}{5^{k+2}}$. The full proof is checked by the Lean kernel.
:::

Unrolling the denominator-controlled integer recurrence of [@thm-ch15-lps-hecke-trace-formula] through the first six nontrivial degrees $n = 1, \dots, 6$ gives the first six scalar values as exact signed fractions inside `OmegaInit` and `OmegaMath`:

::: {.theorem #thm-ch15-lps-hecke-traces title="Zero-Axiom First Six Scalar Norm-5 Character Values" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces"}
The cited D5 declarations record `strict_omega.axioms: []`. The first six trace representatives $\mathrm{S5.traceRepresentative}(n)$ satisfy the exact `Omega.IntRatio` equalities (packaged as `S5.traceTable`):

$$
\begin{aligned}
\mathrm{S5.traceRepresentative}(1) &= -\frac{1}{5}, &
\mathrm{S5.traceRepresentative}(2) &= -\frac{19}{25}, &
\mathrm{S5.traceRepresentative}(3) &= \frac{139}{125}, \\
\mathrm{S5.traceRepresentative}(4) &= -\frac{359}{625}, &
\mathrm{S5.traceRepresentative}(5) &= -\frac{1321}{3125}, &
\mathrm{S5.traceRepresentative}(6) &= \frac{16901}{15625}.
\end{aligned}
$$

:::

::: {.proof}
Evaluating $a_0 = 1$, $a_1 = -1$, $a_{n+2} = -6 a_{n+1} - 25 a_n$ yields the integer numerators $-1, -19, 139, -359, -1321, 16901$ over denominators $5^1 = 5$ through $5^6 = 15625$, and all six exact `Omega.IntRatio` equalities close by definitional reduction. The full proof is checked by the Lean kernel.
:::

**From scalar values to operator traces.** The frozen recurrence and table concern exact ratios. To identify those ratios with a matrix trace, take the eigenvalues $\alpha,\beta$ of a normalized defining matrix on $\mathbb C^2$. They satisfy $\alpha+\beta=2/\sqrt5$ and $\alpha\beta=1$. On $\operatorname{Sym}^d(\mathbb C^2)$ the trace is $\sum_{r=0}^d\alpha^{d-r}\beta^r=:h_d$. This sum starts with $1,\alpha+\beta$ and obeys $h_{d+2}=(\alpha+\beta)h_{d+1}-h_d$, hence $h_d=U_d(1/\sqrt5)$. For $d=2\ell$ it equals $E_\ell(1/5)$ for each generator. Linearity of trace gives $\operatorname{Tr}(T_5|_{V_\ell})=E_\ell(1/5)$ and $\operatorname{Tr}(\widehat T_5|_{V_\ell})=6E_\ell(1/5)$. This representation-theoretic calculation supplies the trace identification for every integer spin.

::: {.figure src="ch15-hecke-p5-gap"}
**The norm-5 character identity and six shell radii.** Left, the six-term sum acts on $\chi_1$ with eigenvalue $-2/5$ and margin $496/25$. Right, the spectral radii of the six-term average on $V_1,\dots,V_6$ lie below the dashed bound $\sqrt5/3$. The plotted radii come from rational brackets computed in the homogeneous polynomial quotient by $x^2+y^2+z^2$.
:::

The trace calculation and the six frozen scalar values give the two trace columns. The final column uses the separate matrix certificates described below.

| Spin shell $V_\ell$ | $\dim = 2\ell + 1$ | Normalized trace $\operatorname{Tr}(T_5|_{V_\ell}) = E_\ell(1/5)$ | Hecke sum trace $\operatorname{Tr}(\widehat{T}_5|_{V_\ell})$ | Spectral structure and $9\lambda^2 < 5$ audit |
| :---: | :---: | :---: | :---: | :--- |
| $V_1$ | $3$ | $-\dfrac{1}{5}$ | $-\dfrac{6}{5}$ | Triple $\lambda = -\frac{1}{15}$ ($\widehat{\lambda} = -\frac{2}{5}$), $9\lambda^2 = \frac{1}{25} < 5$ ([@thm-ch15-hecke-t5-chi1-eigenvalue], [@thm-ch15-lps-ramanujan-margins]) |
| $V_2$ | $5$ | $-\dfrac{19}{25}$ | $-\dfrac{114}{25}$ | Triple $\lambda = -\frac{37}{75}$ ($\widehat{\lambda} = -\frac{74}{25}$) & double $\lambda = \frac{9}{25}$ ($\widehat{\lambda} = \frac{54}{25}$), $9\lambda^2 \in \{\frac{1369}{625}, \frac{729}{625}\} < 5$ ([@thm-ch15-lps-ramanujan-margins], [@thm-ch15-lps-degree-four-eigenbasis]) |
| $V_3$ | $7$ | $\dfrac{139}{125}$ | $\dfrac{834}{125}$ | Recurrence $-\frac{6}{5}(-\frac{19}{25}) - (-\frac{1}{5}) = \frac{139}{125}$; all eigenvalues strictly satisfy $9\lambda^2 < 5$ |
| $V_4$ | $9$ | $-\dfrac{359}{625}$ | $-\dfrac{2154}{625}$ | Recurrence $-\frac{6}{5}(\frac{139}{125}) - (-\frac{19}{25}) = -\frac{359}{625}$; all eigenvalues strictly satisfy $9\lambda^2 < 5$ |
| $V_5$ | $11$ | $-\dfrac{1321}{3125}$ | $-\dfrac{7926}{3125}$ | Recurrence $-\frac{6}{5}(-\frac{359}{625}) - \frac{139}{125} = -\frac{1321}{3125}$; all eigenvalues strictly satisfy $9\lambda^2 < 5$ |
| $V_6$ | $13$ | $\dfrac{16901}{15625}$ | $\dfrac{101406}{15625}$ | Recurrence $-\frac{6}{5}(-\frac{1321}{3125}) - (-\frac{359}{625}) = \frac{16901}{15625}$; all eigenvalues strictly satisfy $9\lambda^2 < 5$ |

Even better, the zero-axiom kernel explicitly diagonalizes not only the integer shells $V_1$ and $V_2$, but all four low nonconstant symmetric-power shells $\mathrm{Sym}^d(\mathbb{C}^2)$ ($d = 1, 2, 3, 4$, covering spins $j = \frac{d}{2} \in \{\frac{1}{2}, 1, \frac{3}{2}, 2\}$ and dimensions $d + 1 \in \{2, 3, 4, 5\}$). The trick is remarkably clean: withhold the $\sqrt{5}$ normalization and let each generator $g = (w, x, y, z) \in S_5$ act via its Gaussian-integer defining matrix $M_g = \bigl(\begin{smallmatrix} w + ix & y + iz \\ -y + iz & w - ix \end{smallmatrix}\bigr)$ (trace $2$, determinant $5$) in the monomial basis $u^{d-r} v^r$; summing over all six conjugate-paired generators cancels every imaginary part to yield a pure integer matrix, while squaring turns $(\sqrt{5})^{2d}$ into the exact integer denominator $5^d$:

::: {.theorem #thm-ch15-lps-ramanujan-margins title="Low-Spin Symmetric-Power Integer Matrices and Strict Ramanujan Margins at Norm 5" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins"}
The cited D5 declarations record `strict_omega.axioms: []`. Let `shell : S5.Shell` range over the four nonconstant symmetric-power shells `degreeOne`, `degreeTwo`, `degreeThree`, and `degreeFour` (degrees $d = 1, 2, 3, 4$, spins $j = \frac{1}{2}, 1, \frac{3}{2}, 2$), and let `branch : Bool` index spectral branches (separating the two branches at $d = 4$). Then for every pair `(shell, branch)`, both statements hold.

**(1) Exact integer matrix match (`S5.MatrixMatches shell`).** In the monomial basis, every entry of the six-generator sum of unnormalized Gaussian-integer matrices $M_g$ ($g \in S_5$) on degree $d$ agrees as a Gaussian integer (zero imaginary part) with `S5.matrixEntry shell`, yielding $6 I_2$ ($d = 1$), $-2 I_3$ ($d = 2$), $-18 I_4$ ($d = 3$), and the symmetric $5 \times 5$ integer matrix

$$
M^{(4)} = \begin{pmatrix}
-10 & 0 & 0 & 0 & 64 \\
0 & -74 & 0 & 0 & 0 \\
0 & 0 & 54 & 0 & 0 \\
0 & 0 & 0 & -74 & 0 \\
64 & 0 & 0 & 0 & -10
\end{pmatrix}.
$$

**(2) Strict rational Ramanujan margin.** Writing $\lambda_{\mathrm{sc}} \in \{6, -2, -18\}$ for $d = 1, 2, 3$, and at $d = 4$ taking $\lambda_{\mathrm{sc}} = +54$ for `branch = false` and $\lambda_{\mathrm{sc}} = -74$ for `branch = true`, set $\mathrm{S5.squaredEigenvalue}(\mathrm{shell}, \mathrm{branch}) := \lambda_{\mathrm{sc}}^2 / 5^d$ (namely $\frac{36}{5}, \frac{4}{25}, \frac{324}{125}, \frac{2916}{625}, \frac{5476}{625}$). Then strict positivity holds in `Omega.IntRatio`:

$$
0 \;<\; 20 - \mathrm{S5.squaredEigenvalue}(\mathrm{shell}, \mathrm{branch}).
$$

:::

::: {.proof}
For the first conjunct, `S5.matrices_match` verifies all $2^2 + 3^2 + 4^2 + 5^2 = 54$ Gaussian-integer matrix entries across the four shells by case recursion and definitional reduction. For the second conjunct, `S5.margin_eq_difference` rewrites $20 - \lambda_{\mathrm{sc}}^2 / 5^d$ over the common denominator $5^d$ as $(20 \cdot 5^d - \lambda_{\mathrm{sc}}^2) / 5^d$, producing the five positive rational margins $\frac{64}{5}$, $\frac{496}{25}$, $\frac{2176}{125}$, $\frac{9584}{625}$, and $\frac{7024}{625}$, each certified strictly positive in `Omega.IntRatio.Lt` from its positive numerator and denominator. The full proof is checked by the Lean kernel.
:::

Notice the sharp geometric threshold revealed by [@thm-ch15-lps-ramanujan-margins]: on the first three shells ($j = \frac{1}{2}, 1, \frac{3}{2}$), the six-generator sum is already a scalar multiple of the identity ($6 I_2$, $-2 I_3$, $-18 I_4$), so every vector is an eigenvector; at degree $4$ (the five-dimensional spin-$2$ shell $V_2$, splitting under octahedral symmetry as $E \oplus T_2$, $5 = 2 + 3$), the outer monomials $u^4$ and $v^4$ couple via off-diagonal entries $64$. To prove inside the zero-axiom kernel that $+54$ (multiplicity $2$) and $-74$ (multiplicity $3$) exhaust all five dimensions with no hidden direction escaping, the library exhibits all five explicit integer eigenlines together with two division-free doubled basis changes:

::: {.theorem #thm-ch15-lps-degree-four-eigenbasis title="Degree-Four Five-Line Integer Eigenbasis and Doubled Basis-Change Theorem" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_degree_four_eigenbasis"}
The cited D5 declarations record `strict_omega.axioms: []`. Let `S5.degreeFourAction` denote multiplication by $M^{(4)}$ on $\mathbb{Z}^5$ (`S5.DegreeFourVector`). Then both statements hold.

**(1) Five exact integer eigenlines.** Each of the five constructors of `S5.DegreeFourLine` defines an exact eigenvector of $M^{(4)}$ — `outerSum` $= (1, 0, 0, 0, 1)$ and `middle` $= (0, 0, 1, 0, 0)$ on branch `false` (scaled eigenvalue $+54$); `outerDifference` $= (1, 0, 0, 0, -1)$, `firstInterior` $= (0, 1, 0, 0, 0)$, and `lastInterior` $= (0, 0, 0, 1, 0)$ on branch `true` (scaled eigenvalue $-74$):

$$
\mathrm{S5.degreeFourAction}(\mathrm{line}.\mathrm{vector})
= \mathrm{S5.scaledEigenvalue}(\mathrm{degreeFour}, \mathrm{line}.\mathrm{negativeBranch}) \cdot \mathrm{line}.\mathrm{vector}.
$$

**(2) Two-sided doubled basis-change identities.** Defining the integer linear maps $D(v) := (v_0 + v_4,\, 2v_1,\, 2v_2,\, 2v_3,\, v_0 - v_4)$ (`S5.doubledEigenCoordinates`) and $F(v) := (v_0 + v_4,\, v_1,\, v_2,\, v_3,\, v_0 - v_4)$ (`S5.fromEigenCoordinates`), every integer five-tuple $v = (v_0, v_1, v_2, v_3, v_4) \in \mathbb{Z}^5$ satisfies

$$
F\bigl(D(v)\bigr) = 2v
\qquad \text{and} \qquad
D\bigl(F(v)\bigr) = 2v.
$$

:::

::: {.proof}
Evaluating `S5.degreeFourAction` on the five constructors of `S5.DegreeFourLine` yields $-10 + 64 = +54$ on `outerSum`, $-10 - 64 = -74$ on `outerDifference`, and the diagonal entries $-74, +54, -74$ on the three interior axes, closing all five eigenline equalities by definitional reduction. For the basis-change compositions, slots $1, 2, 3$ equal $2v_1, 2v_2, 2v_3$ directly in both directions, while slots $0$ and $4$ close universally over $\mathbb{Z}$ via $(v_0 + v_4) + (v_0 - v_4) = 2v_0$ and $(v_0 + v_4) - (v_0 - v_4) = 2v_4$ using the integer polynomial prover. The full proof is checked by the Lean kernel.
:::

Each normalized lift acts on $\operatorname{Sym}^d$ as $5^{-d/2}$ times the matrix induced by $M_g$. Hence $\lambda_{\mathrm{sc}}^2/5^d$ in [@thm-ch15-lps-ramanujan-margins] is the squared eigenvalue of the spherical sum on each of these four shells: read it from the scalar matrices on the first three, and from the five eigenlines above on the fourth (`manual derivation`). On $V_2$ the unnormalized spherical eigenvalues are $54/25$ twice and $-74/25$ three times. Their sum $-114/25=6(-19/25)$ checks the trace calculation. For $V_3,\dots,V_6$, expand the six unscaled matrices on degree-$d$ monomials with $d=2\ell$ and sum to obtain $H_d$. The symmetric-power inner product in this basis has matrix $W_d=\operatorname{diag}_{r=0}^d(1/\binom dr)$. The spherical sum operator is $5^{-d/2}H_d$. For $d=6,8,10,12$, all leading principal minors of $20\cdot 5^dW_d-H_d^{\mathsf T}W_dH_d$ are positive by exact rational computation (`NUM`). Sylvester's criterion gives the strict bound on all four shells.

::: {.example #ex-ch15-hecke-window-conjugates title="Algebraic-Integer Conjugates Across a Spectral Window"}
An integer adjacency matrix has a monic integer characteristic polynomial. If one eigenvalue lies in the closed radius-$1/8$ window about $-2/5$, its algebraic conjugates must occur in the spectrum with the same multiplicity. The six roots of the reflected cubic factors $x^3-x^2-2x+1$ and $x^3+x^2-2x-1$ give an explicit test. With $y=x^2$, the three squared values $y_i$ are the roots of $y^3-5y^2+6y-1$. This cubic changes sign across each of $(19/100,1/5)$, $(3/2,8/5)$, and $(16/5,33/10)$. Only the first interval lies in the squared window $[121/1600,441/1600]$. The other two lie outside it in $[0,20]$.

Take $N=71644981210233326310635361499670402766$. Assign mass $1/N$ at each of $\pm6$ and mass $8/N$ at each of the six conjugate roots. The remaining mass can be placed at finitely many symmetric nodes in the Ramanujan band strictly outside both reflected closed windows, with the full measure matching the six-regular tree's root return moments through order $106$. At the same $N$, requiring both windows to be empty makes the moment conditions infeasible.

Write $t_j$ for the number of root return walks of length $2j$ on the tree. On the squared variable, subtract the prescribed atoms from the pushforward measure of total mass $N$. The residual moment functional is

$$
L(y^j)=Nt_j-2\cdot36^j-16\sum_{i=1}^3 y_i^j,\qquad 0\le j\le53.
$$

Newton's identities for the cubic give integer power sums. Put $a=121/1600$, $b=441/1600$, and $g=(y-a)(y-b)$. Let $w$ run over the eight square-free products of $y$, $20-y$, and $g$. For each $w$, take the largest square matrix $L(wy^{i+j})$ with $\deg(wy^{i+j})\le53$. Every leading principal minor is positive by exact arithmetic (NUM). With the correction for the six roots omitted, the matrix for $(20-y)g$ has negative determinant.

A polynomial nonnegative on $[0,a]\cup[b,20]$ is a sum of squares with these weights within the original degree bound. To see this, pair the odd-multiplicity roots in the gap and express each linear factor in a pair as a convex combination of $y-a$ and $y-b$. Exterior linear factors can be oriented as nonnegative linear combinations of $y$ and $20-y$. Even root multiplicities and positive quadratic factors supply squares. Strict positivity then places the normalized residual moment vector in the interior of the moment-curve hull, so finitely many nodes can be chosen in the two allowed interval interiors and reflected after taking square roots. The prescribed root in each window contributes exactly eight units of multiplicity. The remaining atoms still require algebraic integrality and integer multiplicities for an adjacency spectrum. Whether girth at least $108$ forces nine adjacency eigenvalues in the window remains open.
:::

::: {.example #ex-ch15-hecke-window-one-sided title="A One-Sided Tree Moment Certificate at Girth 167"}
For any finite six-regular graph of girth at least $167$, each of the open intervals $I=(11/40,111/250)$ and its reflection $-I$ contains at least $N/10^5$ adjacency eigenvalues, counted with multiplicity, where $N$ is the vertex count. Both intervals avoid the six conjugate roots in [@ex-ch15-hecke-window-conjugates]. The reflection symmetry used here comes from the six-regular tree of Chapter Fourteen.

Let $L$ be the tree root moment functional. The odd return counts vanish and $L(x^{2j})=t_j$, where $t_0=1$ and $t_k=\sum_{j=1}^k(6\cdot5^{j-1}/j)\binom{2j-2}{j-1}t_{k-j}$. Between its first and last steps, a first-return walk has a radial height profile given by a Dyck path of semilength $j-1$. The first outward step has $6$ choices and each later outward step has $5$.

Take $w(x)=(40x-11)(250x-111)$. Set $p_0=1$, $p_1=x$, $p_2=x^2-6$, and for $k\ge2$ set $p_{k+1}=xp_k-5p_{k-1}$. Acting on the unit vector at the tree root, these polynomials give the sphere indicators. Form $G_{ij}=L(wp_i p_j)$ for $0\le i,j\le82$. Exact rational elimination (NUM) gives $82$ positive pivots followed by a negative $83$rd pivot. Let $H$ be the leading square block of order $82$ and $h$ the vector in column $83$ formed by its first $82$ entries. Set $c=(-H^{-1}h,1)$. Then $s=\sum_i c_ip_i$ gives the degree-$166$ polynomial $F=ws^2$ with expectation $-E=c^{\mathsf T}Gc<0$.

On $I$, completing the square gives $-w\le2500(111/250-11/40)^2$. With $u=x/(2\sqrt5)$, the identity $p_k(x)=5^{k/2}(U_k(u)-U_{k-2}(u)/5)$ for $k\ge2$ and $|U_j(u)|\le(1-u^2)^{-1/2}\le21/20$ give $|p_k(x)|\le(63/50)5^{k/2}$. The bound also holds at $k=0,1$. Using $\sqrt5<9/4$ yields $-F\le M$, where

$$
B=\sum_i |c_i|5^{\lfloor i/2\rfloor}(9/4)^{i\bmod2},
\qquad M=2500(111/250-11/40)^2(63B/50)^2 .
$$

Exact rational comparison gives $E/M>1/10^5$. Cancelling immediate reversals reduces every closed walk of length at most $166$ to the empty walk, since a nonempty reduced closed walk would contain a cycle of length at most $166$. The spectral measure at each vertex therefore has the tree moments through order $166$. Since $F$ is nonnegative outside $I$, the spectral mass in $I$ is at least $E/M$ at each vertex. Apply the same argument to $F(-x)$ for the mass in $-I$. The odd tree moments vanish, so this polynomial also has expectation $-E$. Summing over the vertices gives the eigenvalue count. Distinct nonbacktracking paths of length at most $83$ from the same vertex have distinct endpoints. Thus $N\ge1+6(5^{83}-1)/4$, and each interval contains more than $10^{53}$ eigenvalues.
:::

The same six generators also give a finite test. Reduce $S_5$ modulo $13$ and use the projective matrix action to obtain the **$2184$-vertex bipartite Cayley graph $X^{5,13}$**.

::: {.example #ex-ch15-x513-certificate title="The 2184-Vertex Bipartite Ramanujan Cayley Graph $X^{5,13}$: Girth 8 and Exact Rational PSD Shift Certificate"}
In $\mathbb{F}_{13}$, take $i \equiv 5 \pmod{13}$ (since $5^2 = 25 \equiv -1 \pmod{13}$) and map each quaternion $(a, b, c, d)$ to $\bigl(\begin{smallmatrix} a + b i & c + d i \\ -c + d i & a - b i \end{smallmatrix}\bigr) \in \mathrm{PGL}_2(\mathbb{F}_{13})$, whose determinant equals the norm $a^2 + b^2 + c^2 + d^2 = 5$. The nonzero squares in $\mathbb{F}_{13}^\times$ are $\{1, 3, 4, 9, 10, 12\}$, which omit $5$, so the Legendre symbol is $\bigl(\frac{5}{13}\bigr) = -1$. Three exact properties of $X^{5,13} = \operatorname{Cay}(\mathrm{PGL}_2(\mathbb{F}_{13}), S_5)$ follow immediately (`by direct algebraic derivation` / `NUM`).

**Bipartite structure and vertex count.** Because $\det = 5$ is a quadratic non-residue modulo $13$, every generator in $S_5$ swaps the index-$2$ subgroup $\mathrm{PSL}_2(\mathbb{F}_{13})$ with its non-square coset, yielding a **$6$-regular bipartite graph** with total vertex count

$$
|\mathrm{PGL}_2(\mathbb{F}_{13})| = 13(13^2 - 1) = 13 \times 168 = 2184.
$$

Each bipartition class has $|\mathrm{PSL}_2(\mathbb{F}_{13})| = 1092$ vertices, and the adjacency matrix takes block form $A = \bigl(\begin{smallmatrix} 0 & B \\ B^\top & 0 \end{smallmatrix}\bigr)$, where $B \in \{0, 1\}^{1092 \times 1092}$ has every row sum and column sum equal to $6$.

**Elementary integer proof of exact girth $8$.** A simple cycle of length $2k$ corresponds to a nonempty reduced word of length $2k$ in $S_5$ whose quaternion product $(w, 13 x', 13 y', 13 z')$ has $w$ odd and $x', y', z'$ even and not all zero, giving $w^2 + 676(u^2 + v^2 + t^2) = 5^{2k}$ with $u^2 + v^2 + t^2 \ge 1$ (since $4 \cdot 13^2 = 676$):

- $k = 1, 2$: $5^2 = 25 < 676$ and $5^4 = 625 < 676$, ruling out $2$-cycles and $4$-cycles outright;
- $k = 3$: $5^6 = 125^2 = 15625$ requires $169 \mid (125 - w)(125 + w)$ with $0 < w < 125$. Since $\gcd(125 - w, 125 + w) \mid 250$ is coprime to $13$, we must have $169 \mid 125 + w$, whose unique solution $w = 169 - 125 = 44$ is **even** — contradicting that $w$ is odd! Thus $X^{5,13}$ has no $6$-cycles;
- $k = 4$: $5^8 = 625^2 = 390625$ admits the odd choice $w = 625 - 2 \cdot 169 = 287$, giving $625^2 - 287^2 = 338 \cdot 912 = 676 \cdot 456 = 676(16^2 + 14^2 + 2^2)$ and the explicit length-$8$ cycle witness $(287, 416, 364, 52)$ (norm exactly $390625 = 5^8$, not divisible by $5$). Hence the girth of $X^{5,13}$ is **exactly $8$**.

**Exact rational PSD shift certificate.** The eigenvalues of $A$ are $\pm\sigma_i$, where $\sigma_i^2$ are the eigenvalues of $C:=B^\top B$. The constant vector $\mathbf{1} \in \mathbb{Q}^{1092}$ carries the trivial eigenvalue $\sigma_0^2 = 6^2 = 36$, whereas the Ramanujan bound requires $\sigma_i^2 \le 4p = 20$ on $\mathbf{1}^\perp$. Form the symmetric rational shifted matrix

$$
M := 20 I_{1092} - B^\top B + \frac{17}{1092} J_{1092},
$$

where $J_{1092} = \mathbf{1}\mathbf{1}^\top$. On the trivial vector $\mathbf{1}$, since $J_{1092}\mathbf{1} = 1092\,\mathbf{1}$, the shift acts as

$$
M\mathbf{1} = \left(20 - 36 + \frac{17}{1092}\cdot 1092\right)\mathbf{1} = (20 - 36 + 17)\mathbf{1} = \mathbf{1};
$$

on the orthogonal complement $\mathbf{1}^\perp$, $J_{1092} v = 0$, so $M v = (20 - \sigma_i^2) v$ for a $C$-eigenvector $v$ with eigenvalue $\sigma_i^2$.

For the exact check, enumerate the $2184$ vertices by traversing the Cayley graph from the identity. This proves connectedness, so the eigenvalue $36$ of $C$ is simple. Solving for the first rational dependence among $e_0,Ce_0,C^2e_0,\dots$ gives a monic annihilator of degree $28$ for $e_0$. The left action of $\mathrm{PSL}_2(\mathbb F_{13})$ on the nonsquare side is transitive and commutes with $C$, so the polynomial annihilates every column. Removing the simple factor $t-36$ leaves a polynomial with zero roots in $[19,\infty)$ by an exact Sturm count. Thus the shift satisfies

$$
M = 20 I_{1092} - B^\top B + \frac{17}{1092} J_{1092} \;\succeq\; I_{1092}
$$

The $1091$ nontrivial squared singular values of $B$ all satisfy $\sigma_i^2<19$. The corresponding adjacency eigenvalues have magnitude less than $\sqrt{19}<2\sqrt5$.
:::

::: {.example #ex-ch15-hecke-window-order-176 title="Tree Moments Force an Eigenvalue Inside the Window"}
Every finite six-regular bipartite graph of girth at least $178$ has an adjacency eigenvalue in $(11/40,111/250)$ and one in its reflection. The girth-$167$ count in [@ex-ch15-hecke-window-one-sided] already contains this existence statement; what follows is a separate certificate in the squared variable for the bipartite case. Both intervals lie inside the radius-$1/8$ Hecke windows and avoid the six conjugate roots of [@ex-ch15-hecke-window-conjugates]. Indeed, the cubic $q(y)=y^3-5y^2+6y-1$ has opposite signs at the endpoints of $(12321/62500,441/1600)$, $(1,2)$, and $(3,4)$. These intervals account for all its roots.

Let $t_j$ count the length-$2j$ root returns on the six-regular tree and put $L(y^j)=t_j$. On the squared variable $y=x^2$, use the weight $w(y)=(1600y-121)(62500y-12321)$. The first $43$ leading principal minors of $[L(wy^{i+j})]_{0\le i,j\le43}$ are positive and the $44$th is negative (exact integer computation, NUM). To reproduce the calculation, start at $t_0=1$ and decompose at the first return to obtain, for $k\ge1$,

$$
t_k=\sum_{j=1}^k \frac{6\cdot 5^{j-1}}{j}\binom{2j-2}{j-1}t_{k-j}.
$$

Between its first and last steps, a first-return walk follows a Dyck path of semilength $j-1$. The first outward step has $6$ choices and each later outward step has $5$. Fraction-free elimination gives the minor signs. The negative minor gives a polynomial $s$ of degree $43$ with $L(ws^2)<0$. Thus the degree-$176$ polynomial $w(x^2)s(x^2)^2$ has a negative tree expectation and is nonnegative outside the two reflected open intervals.

Any graph walk of length at most $176$ that closes reduces to the empty walk by cancelling immediate reversals. A nonempty reduced closed walk would contain a cycle no longer than the walk. The lifts to the covering tree are therefore closed, and the normalized adjacency trace agrees with the tree moments to the required order. The negative expectation forces spectral mass in the union of the two intervals and bipartite symmetry gives an eigenvalue in each. The certificate uses only the matching moments and reflection symmetry.
:::

::: {.example #ex-ch15-hecke-window-moment-lifting title="Finite Tree Moments and a Hecke Spectral Window"}
The free group in Chapter 14 has three free generators. Its Cayley graph with these generators and their inverses as edge labels is a six-regular tree. Let $t_j$ count root return walks of length $2j$ on that tree. A six-regular bipartite graph of girth at least $108$ has the same normalized adjacency moments as the tree through order $106$. Consider the closed radius-$1/8$ window about the spherical shell eigenvalue $-2/5$. Those moments, together with the Ramanujan band and mass $1/N$ at each of $\pm6$, allow a window with mass only $8/N$.

Let $N_0=71644981210233326310635361499670402764$. For each of the first $6025$ even values of $N$ above $N_0$, a finite symmetric rational spectral measure has these properties. The two reflected windows carry exactly $8/N$ at each of $\pm2/5$. With those atoms fixed, the greatest compatible even count is $N_0+12050$. If both windows must be empty, the moments are compatible at $N_0$ and incompatible from $N_0+2$ onward.

To perform the exact check, take $z=25x^2$. Remove the trivial and window atoms from the pushforward measure of total mass $N$. The remaining moment functional is

$$
L_N(z^j)=N25^jt_j-2\cdot900^j-16\cdot4^j,\qquad 0\le j\le53.
$$

Put $g=(64z-121)(64z-441)$. For each of the eight square-free products $w$ of $z$, $500-z$, and $g$, take the largest square moment matrix $L_N(wz^{i+j})$ with degrees at most $53$. All eight matrices are positive definite at $N_0+2$ and $N_0+12050$. Pairing the odd-multiplicity real roots in the closed gap and absorbing square factors expresses polynomials nonnegative on $[0,121/64]\cup[441/64,500]$ as weighted sums of squares within the original degree bound. Strict positivity places the moment vector in the interior of the moment-curve hull. This permits a representation by rational square nodes in the two interval interiors and rational weights. The matrices are affine in $N$, which gives feasibility between the checked endpoints. At the next even count the matrix for $(500-z)g$ has negative determinant, and its quadratic form in a negative direction stays negative for all greater $N$.

This example concerns the moment constraints. A graph adjacency spectrum also requires algebraic-integer eigenvalues with integer multiplicities. The centers $\pm2/5$ are nonintegral rationals. Whether girth at least $108$ forces nine graph eigenvalues into this window remains open.

At girth at least $178$, moments of the same tree give a spectral count that grows with the number of vertices. Let $N$ be the number of vertices of a finite six-regular bipartite graph. Each of $(11/40,111/250)$ and its reflection contains at least $29N/10^6$ adjacency eigenvalues, counted with multiplicity. The cubic of [@ex-ch15-hecke-window-conjugates] changes sign across each of $(12321/62500,441/1600)$, $(1,2)$, and $(3,4)$. These intervals contain all the squared values of the six conjugates, so the two narrower windows avoid all six roots.

Set $a=121/1600$, $d=12321/62500$, $w(y)=(1600y-121)(62500y-12321)$, and $L(y^j)=t_j$. Define the tree sphere polynomials by $p_0=1$, $p_1=x$, $p_2=x^2-6$, and for $k\ge2$ set $p_{k+1}=xp_k-5p_{k-1}$. For the tree adjacency operator $A$, the vector $p_k(A)\delta_o$ is the indicator of the sphere at distance $k$ from the root $o$. Put $r_j(x^2)=p_{2j}(x)$ and form $G_{ij}=L(wr_i r_j)$ for $0\le i,j\le43$. Set $c_{43}=1$ and solve $(Gc)_i=0$ for $i<43$ to obtain $s=\sum_{j=0}^{43} c_jr_j$. Write $E=-L(ws^2)$ and $B=\sum_{j=0}^{43}|c_j|5^j$. Exact elimination gives $E/(2M)>29/10^6$ (NUM), where $M=10^8(d-a)^2(3B)^2/4$. To reproduce the entries of $G$, start at $t_0=1$ and decompose walks at their first return.

$$
t_k=\sum_{j=1}^{k}\frac{6\cdot5^{j-1}}{j}\binom{2j-2}{j-1}t_{k-j}
$$

The binomial coefficient counts Dyck paths between the first and last steps of the first-return walk.

The polynomial $F(x)=w(x^2)s(x^2)^2$ is nonnegative outside the two open intervals. Inside, $-w(x^2)\le10^8(d-a)^2/4$ and $|p_{2j}(x)|\le3\cdot5^j$. The latter bound follows from $p_k(x)=5^{k/2}(U_k(t)-U_{k-2}(t)/5)$ for $k\ge2$ and $t=x/(2\sqrt5)$, since the Chebyshev polynomials of the second kind satisfy $|U_k(t)|\le2$ for $|t|\le1/2$. Thus $-F\le M$. The girth makes the moments through degree $176$ agree with those of the tree, so the normalized adjacency expectation of $F$ is $-E$. The two windows together carry at least $E/M$ of the spectrum, and bipartite symmetry divides this mass equally. The radius-$88$ tree ball embeds in the graph, so $N\ge 1+6(5^{88}-1)/4$. Even at this vertex floor, each interval contains more than $10^{57}$ eigenvalues.

:::

::: {.example #ex-ch15-hecke-window-order-204 title="An Order-204 Moment Certificate Beyond the Prescribed Spectral Points"}
Take the same two reflected windows of radius $1/8$ as in [@ex-ch15-hecke-window-moment-lifting]. Set $y=x^2$, $a=121/1600$, and $b=441/1600$. The cubic $q(y)=y^3-5y^2+6y-1$ has one root in each of $(a,b)$, $(1,2)$, and $(3,4)$, as its endpoint signs show. Thus exactly one of the six roots of $q(x^2)$ lies in each window. Allow arbitrary nonnegative masses at all six points and ask whether the rest of the windows can be empty.

Put $w(y)=(1600y-121)(1600y-441)q(y)^2$ and $L(y^j)=t_j$. To compute $H=(L(wy^{i+j}))_{0\le i,j\le47}$, use the first-return counts

$$
f_j=6\cdot5^{j-1}\frac{1}{j}\binom{2j-2}{j-1},\qquad
t_0=1,\qquad t_k=\sum_{j=1}^{k} f_j t_{k-j}.
$$

Fraction-free integer elimination gives $47$ positive leading principal minors followed by a negative $48$th minor. Hence there is a rational polynomial $s$ of degree $47$ with $L(ws^2)<0$. Every nonzero polynomial $s$ of lower degree gives a positive value in this family. As a polynomial in $x$, $w(x^2)s(x^2)^2$ has degree $204$.

The polynomial is nonnegative everywhere outside the two open windows and vanishes at all six prescribed roots. A positive spectral measure matching the tree moments through order $204$ must therefore give positive mass to the open windows away from the prescribed roots. In particular, a six-regular bipartite graph of girth at least $206$ has an adjacency eigenvalue distinct from the prescribed roots in each open window. The normalized graph trace gives the required moments, and bipartite symmetry reflects an eigenvalue into the other window. The certificate allows any masses at the six roots and requires no Ramanujan bound.
:::

## 15.5 Volume V Synthesis and Interactive Workbench Exploration

Volume V moves from finite arithmetic to the six rational rotations represented by $S_5$, the three free generators of $F_3$ and their inverses. On the sphere these six spinors yield a rational test for spectral mixing. The frozen scalar and low-degree matrix identities, the higher finite-shell calculations, and the finite graph certificate each give exact information about a specific part of this picture.

::: {.example #ex-ch15-hecke-window-root-multiplicities title="Common Multiplicities of Six Conjugate Roots at a Fixed Count"}
Let $t_j$ count walks of length $2j$ from the root back to itself on Chapter 14's $6$-regular free tree. Fix $N=71644981210233326310635361499670402766$ and seek finite symmetric probability measures that match the root spectral moments through order $106$. Give $\pm6$ mass $1/N$ each and give each of the six roots of $x^6-5x^4+6x^2-1$ mass $m/N$. Put all remaining atoms in $[-2\sqrt5,2\sqrt5]$ outside the closed window $[-21/40,-11/40]$ and its reflection. Sign changes of the cubic $y^3-5y^2+6y-1$ bracket the three distinct squared roots in $(19/100,1/5)$, $(3/2,8/5)$, and $(16/5,33/10)$. Thus each window holds one prescribed root and has mass $m/N$.

For integers $m\ge0$, exact arithmetic gives the feasible range $1\le m\le1728487795565110806223610167725825077$. At this $N$, empty windows make the moment conditions infeasible. A single unit of mass $1/N$ at each conjugate root already restores feasibility.

Write $y=x^2$ and let $y_i$ denote the three distinct squared roots. After removing the prescribed atoms, the residual moments in units of $1/N$ are
$$
L_m(y^j)=Nt_j-2\cdot36^j-2m\sum_{i=1}^{3} y_i^j,\qquad 0\le j\le53.
$$
Set $a=121/1600$, $b=441/1600$, and $g=(y-a)(y-b)$. For each square-free product $w$ of $y$, $20-y$, and $g$, form the matrix $L_m(wy^{i+j})$, with the polynomial degree capped at $53$. Every leading principal minor has degree at most three in $m$ because each squared root supplies a rank-one correction. Interpolation at four points locates the candidate endpoints. Direct checks at the adjacent integers give eight positive definite matrices at both feasible endpoints. At $m=0$ the matrix for $(20-y)g$ has a negative direction. At the first integer beyond the upper endpoint, the matrix for $y$ has a negative direction. The matrices are affine in $m$, so positive definiteness holds throughout the stated interval and the two negative directions exclude every integer outside it.

A polynomial of degree at most $53$ nonnegative on $[0,a]\cup[b,20]$ is a sum of squares with these eight weights and the same degree cap. Pair the odd-multiplicity roots in the closed gap and express their linear factors as convex combinations of the endpoint factors. Express exterior factors using $y$ and $20-y$, and absorb the even-multiplicity roots into squares. Strict positivity of the eight forms then puts the normalized residual moment vector in the interior of the moment-curve hull by separation. This permits finitely many nodes that avoid the window endpoints and the prescribed roots. Taking both signs of each square root restores symmetry. Algebraic integrality and integer multiplicities for the residual atoms, and realization by a graph adjacency matrix, remain open.
:::

::: {.example #ex-ch15-hecke-window-unbounded-count title="Finite Tree Moments with Growing Multiplicity"}
A connected six-regular bipartite graph of girth at least $108$ has the same normalized adjacency moments as the root of the six-regular free tree through order $106$. Ask which finite symmetric probability measures have those moments. In the spectral variable $x$, put $I=[-21/40,-11/40]$, assign mass $1/N$ to each of $\pm6$ and assign mass $m/N$ to each of the six roots of $x^6-5x^4+6x^2-1$. Require the remaining atoms to lie in the Ramanujan band outside the closed windows $I$ and $-I$. The six roots are algebraic integers. Their squares are the three roots of $y^3-5y^2+6y-1$, lying in $(19/100,1/5)$, $(3/2,8/5)$ and $(16/5,33/10)$ respectively. Exactly one prescribed root lies in each window.

Put $N_*=71644981210233326310635361499670402766$. Every even $N\ge N_*$ admits such a finite measure with integer multiplicity parameter $m=8+\lfloor(N-N_*)/100\rfloor$. The mass in each window tends to $1/100$ as $N$ grows.

Write $y=x^2$, let $t_j$ count root return walks of length $2j$, and let $S_j$ be the sum of the $j$th powers of the three values $y_i$ solving the cubic above. After subtracting the prescribed atoms, the residual moments in units of $1/N$ are $L_{N,m}(y^j)=Nt_j-2\cdot36^j-2mS_j$ for $0\le j\le53$. Put $a=121/1600$, $b=441/1600$ and $g=(y-a)(y-b)$. For each of the eight square-free products $w$ of $y$, $20-y$ and $g$, test the matrix $[L_{N,m}(wy^{i+j})]_{0\le i,j\le d}$ at the largest $d$ with $2d+\deg w\le53$. All leading principal minors are positive at $(N_*,8)$ and $(N_*+98,8)$ (exact arithmetic, NUM). Increasing $N$ by $100$ and $m$ by $1$ adds the moment sequence $100t_j-2S_j$, whose eight matrices are also positive definite. By affinity the matrices are positive definite between the two starting counts. Every even $N\ge N_*$ arises from an even count in that interval by taking the stated steps.

Strict positivity supplies a finite measure. Factor a polynomial nonnegative on $[0,a]\cup[b,20]$ and pair the odd-multiplicity roots in the closed gap. Each paired product is a nonnegative combination of squared endpoint factors and $g$. The oriented exterior linear factors are nonnegative combinations of $y$ and $20-y$. Absorbing squares and positive real quadratic factors gives a sum of squares with the eight weights $w$ within the original degree bound. The normalized residual moment vector therefore lies inside the convex hull of the moment curve. Dense nodes in the two interval interiors, with the prescribed squared roots omitted, still represent that interior vector. Taking both signs of their square roots restores symmetry. Algebraic integrality and integer multiplicities for the residual atoms, and realization by graph adjacency spectra, remain open.
:::

::: {.example #ex-ch15-hecke-window-moment-108 title="Tree Moments through Order 108 with Six Prescribed Spectral Points"}
Take the interval $[-21/40,-11/40]$ and its reflection about zero. For even $N$, consider a finite symmetric probability measure whose moments through order $108$ match the root adjacency moments of the six-regular tree. Put mass $1/N$ at each of $\pm6$ and mass $m/N$ at each of the six roots of $x^6-5x^4+6x^2-1$, where $m$ is a nonnegative integer. All other atoms lie in $[-2\sqrt5,2\sqrt5]$ and avoid the two closed windows and the six prescribed roots. Each window contains exactly one prescribed root. The moment model admits these conditions with $m=\lfloor N/100\rfloor$ for every sufficiently large even $N$.

Set $y=x^2$ and $K=[0,a]\cup[b,20]$, where $a=121/1600$ and $b=441/1600$, and put $g(y)=(y-a)(y-b)$. Let $t_j$ count return walks of length $2j$ at the tree root, and let $S_j$ be the $j$th power sum of the three roots of $y^3-5y^2+6y-1$. The cubic changes sign across the endpoints of each of $(a,b)$, $(1,2)$, and $(3,4)$, placing exactly one squared root in the gap. Removing the prescribed atoms leaves moments $t_j-2\cdot36^j/N-2(m/N)S_j$. They converge to the functional $L(y^j)=t_j-S_j/50$ for $0\le j\le54$.

For each square-free product $w$ of $y$, $20-y$, and $g$, take the largest integer $d$ with $2d+\deg w\le54$. Exact rational arithmetic (NUM) gives positive leading principal minors in all eight matrices $[L(wy^{i+j})]_{0\le i,j\le d}$. To compute $t_j$, decompose a return walk at its first return to the root. There are $6\cdot5^{k-1}\binom{2k-2}{k-1}/k$ first returns of length $2k$. The power sums start from $(S_0,S_1,S_2)=(3,5,13)$ and satisfy $S_{j+3}=5S_{j+2}-6S_{j+1}+S_j$. With $m=0$, the matrix for $g$ using the tree moments has a negative pivot after the first $26$ positive pivots. Subtracting the contribution of $\pm6$ can only decrease the quadratic form along this negative direction, since $g(36)>0$.

With $m=\lfloor N/100\rfloor$, strict positive definiteness persists for sufficiently large $N$. Every nonzero polynomial of degree at most $54$ that is nonnegative on $K$ is a sum of weighted squares with the eight weights and the same degree cap. Pair the odd-multiplicity roots in the closed gap. The product of each such pair of factors is a nonnegative combination of $g$ and the squares of the two endpoint factors. The exterior linear factors are nonnegative combinations of $y$ and $20-y$, positive irreducible quadratics are sums of squares, and roots in the interior of the support have even multiplicity. The normalized residual vector therefore lies in the interior of the convex hull of the moment curve on $K$. Finitely many nodes in the two component interiors can represent it while avoiding the three prescribed squared roots. Splitting the mass of each node between its positive and negative square roots gives the desired measure. Algebraic integrality and integer multiplicities of the remaining spectral points, and realization by graph adjacency spectra, remain open.
:::

::: {.film src="the-norm-five-gap"}
**Six integer quaternions of norm 5, one squared rational inequality, and a spectral gap you can check with fractions (2 min 52 s).** Six cyan and magenta spinors $1\pm2i$, $1\pm2j$, $1\pm2k$ surround the amber point $q$, and the Ramanujan bound is squared into $20-\widehat\lambda^2\ge0$. The Satake pair $u_1,u_2$ slides along the unit circle as $\widehat\lambda$ moves and leaves it once $\widehat\lambda$ passes $2\sqrt5$, while the $2\times2$ Toeplitz determinant $(20-\widehat\lambda^2)/5$ changes sign (hand derivation); the green label is the general criterion [@thm-ch15-toeplitz-circle]. A boundary card separates the frozen results, the literature bound and the book's model reading (violet), and the open problems (red), following [@rem-ch15-rh-epistemology]. At $q=(2,1,3,-1)$ the six scalar parts $0,4,-4,8,4,0$ square to $112$ and give $\widehat T_5\chi_1(q)=-2/75=-\tfrac25\chi_1(q)$ (computed on screen); the green labels point to [@thm-ch15-hecke-t5-chi1-eigenvalue] and [@thm-ch15-hecke-t5-ramanujan-margin]. A bar chart shows the six exact values of $E_\ell(1/5)$ ([@thm-ch15-lps-hecke-trace-formula], [@thm-ch15-lps-hecke-traces]), and reading them as shell traces is marked as argued; the corner entries $64$ of the degree-four matrix light up in amber, with the five eigenlines and margins from [@thm-ch15-lps-ramanujan-margins] and [@thm-ch15-lps-degree-four-eigenbasis]. The last scene draws the tree-like radius-$3$ ball of $X^{5,13}$ and one amber $8$-cycle (computed on screen); the bound of $19$ on the squared singular values is the exact certificate of [@ex-ch15-x513-certificate].
:::

The canonical $S_5$ average satisfies the Ramanujan bound on mean-zero functions on $\mathrm{SO}(3)$ by the result of Lubotzky, Phillips, and Sarnak. The frozen matrices give separate finite information about the first few degrees on signed $S^3$. What happens if an observer uses rational right fractions in these three free generators and their inverses as instructions? [Chapter 16](ch16-omega-fractran-and-nonabelian-stack.md) takes this step by lifting Conway's scalar FRACTRAN into the non-Abelian spinor machine $\Omega\text{-FRACTRAN}$. This opens Volume VI. The interactive workbench below connects the norm-$5$ Hecke spectral gap with the spinor stack.

::: {.viz src="omega-math-workbench" preset="hecke-p5-and-omega-fractran" height="520"}
**Norm-5 Hecke spectral gap and $\Omega\text{-FRACTRAN}$ spinor-stack workbench card (`hecke-p5-and-omega-fractran`).** Adjust any nonzero integer test quaternion $\mathbf{q} = (w, x, y, z)$ (default `(2, 1, 3, -1)`) to watch the six norm-$5$ Hurwitz jumps $S_5$ verify the universal eigenvalue identity $(\widehat{T}_5 \chi_1)(\mathbf{q}) = -\frac{2}{5}\chi_1(\mathbf{q})$ and exact rational Ramanujan PSD margin $4\cdot 5 - (-\frac{2}{5})^2 = \frac{496}{25} > 0$ (contrasted with $\chi_2$, which splits across multiple ratios rather than remaining a single scalar eigenfunction of the six-jump sum), then toggle to the $\Omega\text{-FRACTRAN}$ divisibility gate to separate equal-norm opposite words `XY` and `YX`, bridging Volume V directly into Volume VI.
:::
