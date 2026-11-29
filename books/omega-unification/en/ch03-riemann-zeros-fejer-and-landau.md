# Chapter 3 The Riemann Zero Spectrum: Fejér Collisions, Landau Contours, and Candidate Zero Windows {#sec-ou-ch03}

[Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md) closed with an alluring arithmetic engine: driven by the $22$ rationally independent frequencies of the 19-point Behrend shell, unweighted averages along a density-$1/(2\pi)$ subsequence of positive Riemann zeros reproduce exact Haar integrals on the full Standard Model gauge group. Any seasoned analytic number theorist or physicist immediately asks the hard follow-up: **asymptotic equidistribution as $T \to \infty$ is one thing; quantitative phase cancellation at finite cutoff $T$, fourth-order collision moments, and the behavior of concrete finite zero windows are quite another.**

This final chapter of Volume I lays out the analytic number-theoretic bedrock of the monograph, placing **formally verified global theorems** right beside **certified finite-window computations**. We proceed in four steps:

1. State the exact **external formalized status** of the classical Riemann Hypothesis (RH) and Dirichlet GRH, establish the Lean-verified Fejér critical-gap and Cayley unit-circle criteria, and use theta lifting to connect an arithmetic kernel to a spectral inner product, then identify the quadratic prime remainder retained by classical specialization;
2. Walk through the frozen Lean 4 analytic chain linking harmonic pair-moment ratios, reciprocal-time and periodic phase deficits, unconditional Landau left/right vertical contour bounds, and the Gaussian hard-band collision limit $1/\sqrt{\pi}$, and identify the cutoff endpoint term for a fixed arc mode;
3. Zoom into two concrete finite zero landmarks—the 19-zero neighborhood of zero #11431 in $[10000, 12999]$ (midpoint isolation, $94.62\%$ diagonal Fejér weight, $23.657\% / 23.670\%$ maximal extra-pair share, finite observation radii $111521$ and $111532$) and the first triple-window hits #8236 and #8359;
4. Draw the honest boundary separating global harmonic average bounds from single-zero clock selection.

## 3.1 RH and Dirichlet GRH: External Formalized Status, Fejér–Cayley Criteria, and Theta Lifting {#sec-ou-3-1}

Following the six-tier epistemic honesty contract of the [Prelude](README.md#rem-ou-epistemic-contract), before invoking any theorem with a `RiemannHypothesis` hypothesis we state its external verification dossier (`EXT-LEAN`) cleanly:

- The Lean community maintains the primary repository for the formalization of classical RH and Dirichlet GRH. [leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis)
- **Authority and joint certification:** On 2026-11-20, Levent Alpöge released a Lean 4 (`v4.33.1`, $175{,}187$ modules) formal proof covering the classical Riemann Hypothesis (RH) and Dirichlet GRH for all Dirichlet $L$-functions over $\mathbb{Q}$. On 2026-11-21, the Lean FRO and the Mathlib Initiative issued a [joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) confirming via both `comparator` and `con-leche --compare` that the proved theorem matches Mathlib's `RiemannHypothesis` verbatim.
- **Independent kernel replays and axiom closure:** Our organization's reproducible build and verification mirror [`the-omega-institute/riemann-hypothesis`](https://github.com/the-omega-institute/riemann-hypothesis) confirms via static scan and axiom audit that the entire codebase contains zero `sorry`, zero `admit`, and zero custom axioms, with terminal axiom closure strictly $\{\mathrm{propext}, \mathrm{Classical.choice}, \mathrm{Quot.sound}\}$, independently replayed across `leanchecker`, `lean4lean`, `nanoda`, and `con-leche`.
- **Strict scope discipline in this book:** Because this external proof is not yet frozen inside `the-omega-institute/trureturing@dev`, **RH and Dirichlet GRH do not wear this book's green `lean=` badge**. Furthermore, their scope ends strictly at $\zeta(s)$ and Dirichlet $L$-functions over $\mathbb{Q}$: the Extended Riemann Hypothesis (ERH) for general Dedekind zeta functions, Grand RH for automorphic $L$-functions, simplicity of zeros, Montgomery GUE pair correlation, a Hilbert–Pólya operator, and every physical unification claim remain `OPEN` or `MODEL`.

Inside `trureturing@dev` itself, the following Lean 4 frozen theorem reformulates `RiemannHypothesis` into two sharp geometric-analytic equivalences: on the real axis, an eventual quadratic-logarithmic Fejér gap below the first Li-mass envelope $M\sqrt{x}$; in the complex plane, exact unit-circle locking of the Cayley transform on $\operatorname{Re} s = \frac{1}{2}$.

The operator criterion below promotes the pointwise critical-line condition to an infinite-dimensional operator identity, but both its Hilbert space and its diagonal operator take the complete zero data as input; the theorem itself constructs neither these data nor the additional exhaustiveness proof. An independent Hilbert–Pólya route still requires an arithmetic or geometric construction that does not presuppose the zero locations, together with spectral identification and unitarity. The external RH proof does not supply that construction.

::: {.theorem #thm-ou-ch03-fejer-gap title="Mangoldt Fejér Critical Gap and Cayley Critical-Line Criterion" lean="D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtFejerGap.rh_iff_eventually_fejer_gap D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion D5/S3/Midline/Cayley/ZeroHilbertCayleyUnitarity.cayley_unitarity_defect_formula_on_zero_hilbert_space"}
1. **Eventual Fejér gap equivalence** ([`rh_iff_eventually_fejer_gap`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtFejerGap.rh_iff_eventually_fejer_gap)): let $M := \mathrm{firstLiMass} = 2 + \gamma_{\mathrm{EM}} - \ln(4\pi)$ and let $U(x)$ denote the integrated Mangoldt remainder. Then `RiemannHypothesis` holds if and only if for every real $c < \frac{1}{48}$, eventually as $x \to \infty$,

   $$
   U(x) \;\le\; M\sqrt{x} - c\,(\log x)^2.
   $$

2. **Cayley unit-circle critical-line criterion** ([`cayley_critical_line_zeta_criterion`](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion)): for every complex number $s \in \mathbb{C}$,

   $$
   \bigl|\mathrm{cayleyCoefficient}(s)\bigr| = 1 \;\Longleftrightarrow\; \operatorname{Re} s = \frac{1}{2};
   $$

   moreover, `RiemannHypothesis` holds if and only if every nontrivial zero $\rho \in \mathbb{C}$ of $\zeta$ (meaning $\zeta(\rho) = 0$, $\rho \neq 1$, and $\rho \neq -2(n + 1)$ for all $n \in \mathbb{N}$) has vanishing logarithmic radial defect:

   $$
   \mathrm{logarithmicRadialDefect}(\rho) = 0.
   $$

3. **Unitarity on the zero Hilbert space** ([`cayley_unitarity_defect_formula_on_zero_hilbert_space`](lean:D5/S3/Midline/Cayley/ZeroHilbertCayleyUnitarity.cayley_unitarity_defect_formula_on_zero_hilbert_space)): supply the library's `ZeroData` $Z$, with distinct zeros $\rho_n$ and positive analytic multiplicities $m_n$, and additionally assume that every nontrivial zero quantified over in part 2 equals some $\rho_n$. Let $I_Z=\{(n,k)\in\mathbb N^2:k<m_n\}$, $H_Z=\ell^2(I_Z;\mathbb C)$, and let $e_{n,k}$ be the standard unit vectors. The coefficients $c_n=(\rho_n-1)/\rho_n$ define a bounded diagonal operator $C_Z$ on $H_Z$, with

   $$
   \begin{aligned}
   C_Ze_{n,k}&=c_ne_{n,k},\\
   (C_Z^*C_Z-I)e_{n,k}
     &=(|c_n|^2-1)e_{n,k}
      =\frac{1-2\operatorname{Re}\rho_n}{|\rho_n|^2}e_{n,k}.
   \end{aligned}
   $$

   Classical RH, $|c_n|=1$ for every $n$, $C_Z^*C_Z=I$, unitarity of $C_Z$, and $\|C_Ze_{n,k}\|=\|e_{n,k}\|$ for every $(n,k)\in I_Z$ are equivalent.

:::

::: proof
For part 1, in the forward direction under RH, nonnegativity of the discrete Fejér kernel $\sum_{j,k=0}^{N-1} \cos((j-k)\theta) = |\sum_{j=0}^{N-1} e^{ij\theta}|^2 \ge 0$ combines $N^2$ midpoint bounds at steps $b_{jk} y e^{-y/2}$ (with $y = \log x$ and $b_{jk} = |j-k|/(2N)$). Normalizing by $y^2 e^{-y/2}$ averages the spectral-deficit minus arithmetic-midpoint contributions to $C_N = \frac{1 - N^{-2}}{48} \to \frac{1}{48}$; choosing finite $N$ with $c < C_N$ produces the eventual bound. Conversely, applying the hypothesis at $c = 1/128$ forces $M\sqrt{x} - U(x) \to +\infty$, which recovers RH via the critical-gap criterion. For part 2, the Cayley Möbius map $(s - 1)/s$ carries the finite critical line $\operatorname{Re} s = 1/2$ bijectively onto the punctured unit circle $S^1 \setminus \{1\}$, so vanishing of the logarithmic radial defect on all nontrivial zeros is equivalent to $\operatorname{Re}\rho = 1/2$.

For part 3, continuity and nonvanishing of $\zeta$ near $0$ give a uniform positive lower bound for all $|\rho_n|$, hence bounded Cayley coefficients. Coordinatewise conjugation gives the adjoint and the defect formula. When all $|c_n|=1$, the conjugate coefficients also give a two-sided inverse, so isometry here does imply unitarity. Conversely, testing any multiplicity coordinate for each zero recovers the critical-line condition; the additional exhaustiveness hypothesis then covers the full domain of RH. The full proof is checked by the Lean kernel.
:::

### 3.1.1 Theta Lifting: From an Arithmetic Kernel to a Spectral Inner Product {#sec-ou-3-1-1-rallis-bridge}

The Fejér and Cayley criteria describe conditions on the zeros; an arithmetic proof also needs to connect constructible forms to norms that can be estimated. Theta lifting supplies a concrete mechanism: integrating a Weil-representation theta kernel against an automorphic form on a source space produces a form on a target space. The Rallis doubling formula expresses the inner product of two lifts as a matrix-coefficient integral on the source group. The Weil representation here and the Weil quadratic form of the explicit formula are different objects; their shared name does not transfer positivity between them.

::: {.theorem #thm-ou-ch03-rallis-bridge title="Rallis Doubling Inner-Product Formula" lean="D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula"}
Let $E$ carry the cited library's field, CM-type, and Weil-data structures, let $n,m$ be finite index types, and let $S=\operatorname{Space}(E,n,s)$ and $T=\operatorname{Space}(E,m,t)$ be the corresponding spaces. Take automorphic characters $a,b$, Schwartz data $f,f'$, and automorphic forms $y,y'$ on the source space. Assume $2|n|<|m|$, that $f$ satisfies the library's clean condition `IsClean`, and that $y,y'$ belong to `S.rapidFunctions`, the rapidly decreasing automorphic forms. Write $R(g)$ for right translation, $\omega_{1,b}$ for the corresponding Weil representation, and $\langle\cdot,\cdot\rangle_S$, $\langle\cdot,\cdot\rangle_T$ for the library's Petersson inner products. Then

$$
k(g)=\langle f',\omega_{1,b}(g,1)f\rangle\,\langle y',R(g)y\rangle_S
$$

is integrable on $U(S)(\mathbb A)$, and the theta lifts with parameters $a,b$ satisfy

$$
\langle\theta_{f'}y',\theta_fy\rangle_T
=\operatorname{vol}([U(T)])\int_{U(S)(\mathbb A)}k(g)\,dg.
$$

The pairing in the first factor is the library's `dataInner`; $[U(T)]$ is the target group's automorphic quotient, with the quotient measure used for the Petersson inner product; $f'$ need not be clean.
:::

::: proof
Double the two theta kernels and apply the Siegel–Weil formula. The clean condition removes boundary orbits, leaving graph orbits indexed by rational isometries of the source space; unfolding these orbits gives the matrix-coefficient integral. The strict rank inequality and rapid-decay hypotheses ensure integrability. The full proof is checked by the Lean kernel.
:::

Taking $f'=f$ and $y'=y$ makes the left side the squared norm of the lifted form (manual substitution, `ARGUED`). The identity alone does not ensure a nonzero lift: the choice of data must make its right side both computable and capable of detecting every nonzero source form. [Section 2 of the `grh-compact` guide](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md#2-folders-and-reading-order), for the edition of about $76\,000$ lines, identifies three arithmetic inputs: short forms, enough forms, and integral forms being long. The next result supplies one mechanism used in the last of these.

::: {.theorem #thm-ou-ch03-rallis-sharp-control title="Injectivity and the Gram Formula for Theta Lifts with Sharp Data" lean="D5/S3/Zeros/GRH/Lib/Weil/CompactLift/RallisFormula.rallis_inner_product_euler"}
Retain the field and space structures above, and assume $2|n|<|m|$. Fix archimedean Fock data $v$, source and target type kernels $e,e'$, and the library's edge condition

$$
K:\operatorname{IsEdge}(\operatorname{realPairWeil}(\gamma,\gamma'),e,e',v).
$$

There exists $A\in\mathbb C\setminus\{0\}$ such that, for all automorphic characters $a,b$ with compatible weights `a.HasWeight γ ψ`, `b.HasWeight γ' ψ'`, and finite data $F$, level subgroup $J$, set of places $S_0$, and mass $c$ satisfying `IsSharp b S₀ F J c`, let

$$
L=\operatorname{formLift}(\operatorname{pairThetaKer}(S,T,a,b),e,e',\operatorname{integrated}(v,F)).
$$

For every $y\in S.\operatorname{Form}(e)$ satisfying `HasLevel y J`, we have $Ly=0\Rightarrow y=0$; for every $y'\in S.\operatorname{Form}(e)$, also

$$
\sum_{\eta} A c\,\operatorname{cosetTerm}(|m|,b,S_0^c,y',y,\eta)
=\langle Ly',Ly\rangle_T.
$$

The sum has the library's `HasSum` meaning and is indexed by $G_f(E,n)/\operatorname{localLevel}(n,S_0^c)$. The `IsSharp` condition includes $\langle F,F\rangle\ne0$, the finite-part and vacuum conditions, and cleanliness of every $\operatorname{integrated}(v,F)$. For $g\in\operatorname{localLevel}(n,S_0^c)$, its matrix coefficient equals $\operatorname{dataInner}(F,F)$ on $J\cap K_f$ and zero elsewhere, with $c=\operatorname{dataInner}(F,F)/\operatorname{stdLevelIndex}(J)$. The constant $A$ is chosen before $a,b,F,J,c$; it is not separately normalized to $1$ here.
:::

::: proof
Insert the finite-place matrix coefficient of the sharp datum into the doubling formula to obtain the coset sum. If the lift vanishes, the formula first forces convolution of the archimedean matrix coefficient with the source form to vanish. The edge condition makes that convolution a nonzero scalar on the specified type, so the source form vanishes too. The full proof is checked by the Lean kernel.
:::

**Which norm control does this supply?** The following is a manual derivation (`ARGUED`), with $y$ still a $J$-invariant source form as above. Write $g_\eta=\operatorname{cosetRep}(\eta)$ and $\rho_\eta=\operatorname{vacuumCoeff}(|m|,b,g_\eta)$; the coset term is $\rho_\eta\langle y',R(g_\eta)y\rangle_S$. If we additionally know $B_\rho=\sum_\eta|\rho_\eta|<\infty$, unitarity of right translation and Cauchy–Schwarz give

$$
\|Ly\|_T^2\le |Ac|B_\rho\,\|y\|_S^2.
$$

The extra absolute-summability condition is retained: convergence of a particular matrix-coefficient sum above does not by itself justify omitting it. Conversely, fix all the data and a nonzero finite-dimensional subspace $W\subset\{y:\operatorname{HasLevel}(y,J)\}$. In an orthonormal basis $u_1,\ldots,u_d$ of $W$, the Gram matrix $G_{ij}=\langle Lu_i,Lu_j\rangle_T$ is positive definite: for $z\ne0$, $z^*Gz=\|L\sum_i z_i u_i\|_T^2>0$, where injectivity gives the strict inequality. Hence

$$
\lambda_{\min}(G)\|y\|_S^2
\le\|Ly\|_T^2\le\lambda_{\max}(G)\|y\|_S^2
\qquad(y\in W),\qquad\lambda_{\min}(G)>0.
$$

This gives a positive lower bound on fixed $W$, with no uniform constant as the level, rank, or twist varies. The [compact Schur example in Appendix B](appendix-b.md#ex-ou-appb-schur-norm-budget) already shows that finite energy alone does not control the required response norm; likewise, injectivity for each set of data does not establish a uniform inverse bound on the image.

Passing from norm estimates to zero exclusion also requires preventing an auxiliary twist from cancelling the target zero. [Appendix B.2.3](appendix-b.md#sec-ou-appb-twist-noncancellation) gives the prime-remainder residue formula, zero-free twist selection, and one-sided Landau lemma, explaining why a modulus-$1$ remainder for classical $\zeta$ can still use a modulus-$8$ class to select the auxiliary prime. A strict power saving in the bad-prime count ensures that suitable auxiliary primes remain; the selection fixes the distance from the critical line and the height first, without an effective least-prime bound.

**The analytic endgame and the arithmetic modulus.** The fixed-modulus prime-number-theorem route discussed by Brox appears in the readable edition's [`OneSidedBound.lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/OneSidedBound.lean): fix the auxiliary prime and modulus first, then finish the reduction using decay of the prime remainders at the secondary scale. This and changing the small-prime conditions of the theta construction are separate simplifications. Rubinstein's *An outline of the shortened proof of the Riemann Hypothesis* (v1.5, 27 November 2026, Section 6) reports recompilation with $1680$ replacing $18480$. Relating that report to the compact version cited here requires checking the following interface, which remains in use.

::: {.theorem #thm-ou-ch03-small-prime-splitting title="Small-Prime Splitting Guaranteed by the Auxiliary Modulus" lean="D5/S3/Zeros/GRH/New/Data/Different.Parameters.chiK_eq_one_of_dvd D5/S3/Zeros/GRH/New/Data/Different.Parameters.thirteen_le_of_chiK_ne_one"}
Let $N_0,d$ be natural numbers satisfying $18480\mid N_0$, $d$ prime, $N_0\mid2(d+1)$, and $N_0\nmid d+1$. Set $K=\mathbb Q(\sqrt{-d})$, let $\chi_d$ be its quadratic character, and put $N_1=N_0\,3^{\lfloor\log_3 s\rfloor+5}2^s$ for $s\in\mathbb N$ (with the logarithm term taken as $0$ at $s=0$). For every prime $p$,

$$
\begin{aligned}
p\mid N_1&\ \Longrightarrow\ \chi_d(p)=1,\\
\chi_d(p)\ne1&\ \Longrightarrow\ p\ge13.
\end{aligned}
$$
:::

::: proof
The parameter conditions give $d\equiv7\pmod8$ and ensure that every prime dividing $N_1$ divides $(d+1)/4$. Quadratic reciprocity gives the first implication. The primes below $13$ are exactly $2,3,5,7,11$, all dividing $18480$, so the second implication follows from the first. The full proof is checked by the Lean kernel.
:::

Replacing only $18480$ by $1680$ in these hypotheses makes the second implication false. Here is a manual derivation (`ARGUED`): $839$ is prime, $2(839+1)=1680$, and $839+1=840$, so $N_0=1680,d=839$ satisfies the modified congruence conditions. Yet at $p=11$, quadratic reciprocity gives

$$
\chi_{839}(11)
=\left(\frac{11}{839}\right)
=\left(\frac{-839}{11}\right)
=\left(\frac{8}{11}\right)=-1,
$$

since the nonzero squares modulo $11$ are $1,3,4,5,9$. This is a counterexample to retaining the conclusion after deleting the factor $11$, not to the original theorem. The compact edition's [`thetaProducts_normal_form`](lean:D5/S3/Zeros/GRH/New/Curve/ThetaProducts.thetaProducts_normal_form), [`Data.exists_isFrobPacking`](lean:D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_isFrobPacking), and [`IsMarked.hasType_markOperator`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Columns/MarkedPrimeType.lean#L22) actually invoke this lower bound of $13$. The first two links cite frozen declarations in this library; the last is external source evidence (`EXT-LEAN`).

One sufficient choice to exclude this counterexample separates the geometric modulus from the modulus used to select $d$: retain $N_0=1680$ and require $d\equiv9239\pmod{18480}$. A manual congruence calculation gives $d\equiv839\pmod{1680}$ and $d\equiv-1\pmod{11}$, so $11$ splits in $K$. [Appendix B.2.3](appendix-b.md#sec-ou-appb-twist-noncancellation) applies the zero-free twist selection theorem to this unit class and checks the Euler factor at $11$: the same auxiliary prime supplies both the splitting repair and noncancellation for all characters modulo $1680$ on a prescribed half-strip. This manual combination still requires versions of the six-copy coefficient bound [@thm-ou-appb-frobenius-depth] and its twelve-copy jet consumer under the new parameters, as well as a one-sided remainder bound at the intended error modulus; neither a tenfold code reduction nor a verified replacement proof follows from $\varphi(18480)=3840$ and $\varphi(1680)=384$ alone.

In the compact proof, [`Data.auxLift_injective_and_hasSum_inner`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean) applies this mechanism to auxiliary adjoint lifts, retaining a constant independent of twists, an explicit level factor, and a Hecke sum. The [proof outline in `New/Main.lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean) explains how volumes of lift chains, twist ratios, and the product formula for heights subsequently establish the covolume lower bound for integral forms being long. Comparing it with the upper bound from short and sufficiently numerous forms leads to the prime-error estimate and the analytic reduction to Dirichlet GRH. These describe uses in the external source (`EXT-LEAN`), rather than further conclusions of the theorem box above. The [triangle-chain formula in Appendix B](appendix-b.md#sec-ou-appb-theta-chain-volume) supplies the interface from first-arrow Gram identities to the whole chain's determinant; converting total-volume control to a uniform lower bound in the weakest direction also requires quantitative control of the operator norm and dimension.

A short chain makes the arithmetic inputs to that volume lower bound explicit. [The determinant height bound in Appendix B](appendix-b.md#thm-ou-appb-volume-height) combines Gram bounds at every complex conjugate with integrality at finite primes, then multiplies the resulting height bound by one for the inverse volume ratio and applies the product formula to the constant family $1$, yielding Theorem C. The jet uses one normalizing factor chosen before all primes and local embeddings; inverse Hecke value ratios and comparison forms then carry its bounds into the height estimate. Its $F(p)$, factorial and denominator costs survive specialization to the trivial target character. This separates two simplification tasks: Brox's fixed-modulus prime-number-theorem reduction (November 26, 2026) and Rubinstein's v1.5 outline (November 27) suggest ways to simplify the analytic endgame; the arithmetic height inputs in the roughly $76\,000$-line compact edition must still be retained or replaced by proof.

**Why must auxiliary twists survive taking powers?** The lift chain successively uses $\vartheta^j$, so a local character must not become trivial at an intermediate step and lose a ramified place. First consider two operations that preserve the same modulus.

::: {.theorem #thm-ou-ch03-tame-support-stability title="Tame-character operations at a fixed modulus" lean="D5/S3/Zeros/GRH/Lib/ClassField/HeckeCharacter/LevelModulus.IsTameFor.inv D5/S3/Zeros/GRH/Lib/ClassField/HeckeCharacter/LevelModulus.IsTameFor.mul"}
Let $E$ be a field with the library's `CMType` structure, $\mathfrak m$ a modulus, $\nu,\mu$ automorphic characters of $U(1)$, $e,d:\operatorname{InfinitePlace}(E)\to\mathbb Z$ weights, and $\chi$ a multiplicative character of the residue ring. Assume $\operatorname{IsTameFor}(\mathfrak m,\nu,e,\chi)$: the place set of $\mathfrak m$ is nonempty, the tame part of $\nu$ is nontrivial exactly there, and $\chi$ is the product of the corresponding residue characters. Then

$$
\operatorname{IsTameFor}(\mathfrak m,\nu^{-1},-e,\chi^{-1}).
$$

If also $\mu.\operatorname{HasWeight}(d,1)$, so that the tame part of $\mu$ is trivial everywhere, then $\operatorname{IsTameFor}(\mathfrak m,\nu\mu,e+d,\chi)$.
:::

::: proof
Inversion preserves each local character's nontriviality; multiplying by a character with tame part $1$ preserves the original tame part. The weights and residue characters change by the respective operations. The full proof is checked by the Lean kernel.
:::

Powers require a check of local orders. The [compact edition's `MFoldTwist`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/LValueRatio.lean#L25) requires $\psi_w^j\ne1$ for every $w\in Q$ and $1\le j\le m$; only then can `powTwist` retain the same $Q$. The following is a hand derivation (`ARGUED`): if $\psi_w$ has finite order $r_w$, this condition is exactly $r_w>m$ at every place, since $\psi_w^j=1$ precisely when $r_w\mid j$. For example, $3$ generates $\mathbb F_7^\times$, and $\psi(3^a)=e^{2\pi ia/3}$ defines an order-three Dirichlet character of conductor $7$. Its cube is the principal character modulo $7$, with minimal conductor $1$; hence for $m\ge3$ it cannot serve as such a multiple twist on the original ramification set. This illustrates the local-order condition and is not a counterexample to the full `Data`. The trivial twist has $Q=\varnothing$, making the condition vacuous, and is always allowed.

Retaining ramified places still requires a separate congruence budget. [`IsFitFamily`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Selmer/FitTwists.lean#L250) also requires each $\iota$'s level norm to be prime to $\ell$. For each lift index $j$, one prime budget $\gamma_{j,\ell}$ must work for all $\iota$, with $\sum_{\ell\in T}\gamma_{j,\ell}\le B_0=\operatorname{budget}/(mk)$ for every finite set of primes $T$, and simultaneously control `DenominatorLe` for the lift image and the rank-one special-value lines. This condition bounds determinants of projected pairings of tested integral forms by $\exp(\dim Z\cdot\operatorname{rank}W\cdot\gamma_{j,\ell})$; it is not a norm bound without a dimension factor. In addition, for each ramified pair and both signs $s=\pm1$, the inverse special-value ratio must have height at most $x^{999}$. [`exists_isFitFamily`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Selmer/FitTwistsExist.lean#L20) selects a family satisfying these conditions under the full data. These denominator, height, and existence statements are external source evidence here (`EXT-LEAN`) and do not inherit the theorem's badge. Both classical $\zeta$ specialization and extensions to more general Hecke functions must check these inputs separately.

In `CharacterLiftNorm.lean` above, `LValueData.inner_trivialLift_self_eq_L` expresses the squared norm of a lift from $U(1)$ through a CM-field Hecke $L$-value at an integer $k>1$ and explicit factors, under the specified character and even-target-rank conditions. Such special-value identities do not locate every zero of general Hecke $L$-functions. Theta lifts thus supply a concrete mechanism for Gram positivity and arithmetic volume control, while constructing no self-adjoint operator with the Riemann zeros as its spectrum and supplying no independent human-readable RH proof on their own. General Dedekind, Hecke, and Artin GRH and simplicity of zeros each require further arguments.

**The boundary between Hecke special values and Hecke GRH.** [@thm-ou-ch03-rallis-bridge] supplies the lift inner-product mechanism; [`LValueData.inner_trivialLift_self_eq_L`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean#L191) in the same compact-edition module applies it to a lift from $U(1)$. The following is the concrete interface in that external source (`EXT-LEAN`), without an additional theorem-box badge. The target has rank $2k$, with $k>1$; the [data definition](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/AlgebraicPartDefs.lean#L91) requires $\mu$ to have weight $-(a_\tau+k)$ at each infinite place $\tau$, where $a_\tau=\operatorname{jetDeg}(\tau)\ge0$, with finite ramification confined to the specified places. Let $\Xi$ be the library's lift normalized by the level index, $h_X$ the hook factor, $d_X$ the weight representation's dimension, and $M_X,Q_X$ the index sets of chosen and twist places. Then

$$
\begin{aligned}
\langle\Xi,\Xi\rangle&=C_X A_Xh_Xd_X L^S(k,\mu^{-1})B_X^{2k-1},\\
A_X&=\prod_{i\in M_X}(Nw_i-1),\\
B_X&=\prod_{i\in Q_X}Nw_i,\qquad C_X\ne0.
\end{aligned}
$$

$C_X$ retains the source's quotient volumes and Euler-product normalization; $L^S$ omits the Euler factors at the specified places and their conjugates, and its underlying Hecke character is $x\mapsto\mu(x/\bar x)^{-1}$. The integer $k$ uses the library's unitary normalization. In particular, a constant source form $1$ does not make the kernel character $\mu$ trivial; a finite-order auxiliary twist also leaves its nonzero archimedean weights intact.

Finite-order characters themselves expose a different boundary. The following is a manual derivation (`ARGUED`). Let $E$ be a CM field of degree $2g$ and $\psi$ any finite-order Hecke character. At each complex infinite place, $\mathbb C^\times$ is connected, so its continuous finite image is trivial. Thus

$$
L_\infty(s,\psi)=\Gamma_{\mathbb C}(s)^g,\qquad
\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s).
$$

An integer $j$ is critical in Deligne's sense only when both $L_\infty(s,\psi)$ and the dual factor $L_\infty(1-s,\psi^{-1})$ have no pole at $s=j$. Since $\Gamma$ has poles precisely at the nonpositive integers, these conditions require $j\ge1$ and $j\le0$, respectively. No integer satisfies both. Finite-order CM Hecke characters have no critical integers; increasing the finite conductor, multiplying by a finite-order character, or removing finitely many Euler factors leaves this archimedean obstruction intact. This allows $L(j,\psi)$ to be nonzero by an absolutely convergent Euler product for integers $j>1$, and does not refute its GRH. Consequently, replacing the character of nonzero weight in the lift formula directly by finite-order $\psi$ does not preserve its hypotheses. Approaching a finite-order character through special values of varying-weight characters would additionally require proofs controlling limits, periods, and denominators. The existing special-value and volume mechanism serves the Dirichlet-GRH endgame of the roughly $76\,000$-line compact proof; it supplies no general Hecke critical-strip zero control, no self-adjoint operator with the Riemann zeros as its spectrum, and no independent human-readable RH proof on its own. General Dedekind, Hecke, and Artin GRH and simplicity of zeros each require further arguments.

### 3.1.2 Classical $\zeta$ specialization retains a quadratic prime weight {#sec-ou-3-1-2-prime-error}

Choosing the trivial target character of modulus $q=1$ specifies which $L$ function is to be shown nonvanishing. [The compact proof's `New.grh`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L171) still raises it to the auxiliary modulus $N_0=18480q=18480$. Setting the separate modulus $M=1$ in the error function removes the residue-class filter; it leaves the quadratic character of the auxiliary prime $d$ in place.

::: {.theorem #thm-ou-ch03-quadratic-prime-error title="Quadratically weighted finite sum and the modulus-one constant" lean="D5/S3/Zeros/GRH/New/Endgame/PrimeError.primeError_eq_sum D5/S3/Zeros/GRH/New/Endgame/PrimeError.re_logDerivMean_one"}
Let $d$ be prime, $M\ge1$ an integer, $\chi_d=\operatorname{chiK}(d)$ the library's integer-valued quadratic character, and $\Lambda$ the von Mangoldt function. Write

$$
\begin{aligned}
\lambda_{d,M}(n)&=\mathbf1_{n\equiv1\pmod M}\Lambda(n)(1-\chi_d(n)),\\
R_{d,M}(x)&=\operatorname{primeError}(d,M,x),\\
\kappa_{d,M}&=\operatorname{Re}\operatorname{logDerivMean}(d,M,1),\qquad
\ell_d=\operatorname{chowlaSelbergConst}(d).
\end{aligned}
$$

For every natural number $A$ and real $0<z\le A$,

$$
R_{d,M}(z)=\frac1A\sum_{n=1}^{A}\lambda_{d,M}(n)
\left(\frac A n-\frac A z\right)_+
-\frac{\log z}{\varphi(M)}-\kappa_{d,M},
$$

where $u_+=\max(u,0)$. Also, $\kappa_{d,1}=-1-\ell_d$.
:::

::: proof
For the first identity, expand the two finite sums in the definition. The positive-part kernel vanishes for $n>z$, so the upper limit can be extended to $A$. The second identity uses the unique character of modulus one and the library's regularization identity for the principal-character $L$ function at $1$. The complete proof is checked by the Lean kernel.
:::

The following substitution is a manual derivation (`ARGUED`). With $M=1$, for $x>0$ it gives

$$
R_{d,1}(x)=\sum_{1\le n\le x}\Lambda(n)(1-\chi_d(n))
\left(\frac1n-\frac1x\right)-\log x+1+\ell_d.
$$

The prime-power sum and quadratic weight thus survive removal of the congruence filter. For the odd prime $d$ used here, $\chi_d(n)=(n/d)$, and [unfolding the constant's definition](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Lib/General/NumberTheory/QuadField.lean#L32) gives $\ell_d=\gamma_{\mathrm{EM}}-\operatorname{Re}(L'(1,\chi_d)/L(1,\chi_d))$, where $\gamma_{\mathrm{EM}}$ is Euler's constant. For the actual parameters $d\equiv7\pmod8$, in $K=\mathbb Q(\sqrt{-d})$ a split prime $p\ne d$ has weight $0$, while an inert prime has weight $2\log p$; the ramified prime $p=d$ has weight $\log d$. This is not the ordinary Chebyshev remainder.

The distinction enters the connection between arithmetic volumes and the analytic endgame directly. [`Data.remainder_eq`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/ShortAndEnough.lean#L84) gives the following identity for admissible data, with external formalized source code as its evidence (`EXT-LEAN`). Write $a=D.a$, $h=\#D.\mathrm{thick}$, and $t=\#D.\mathrm{tops}$. Then

$$
\operatorname{rem}(D)=a\left[h\bigl(R_{d,N_0}(x)-R_{d,N_0}(x_1)\bigr)
+tR_{d,1}(x_1)\right].
$$

The volume bounds control precisely this combination. In Brox's [fixed-modulus prime-number-theorem endgame](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/OneSidedBound.lean#L91), error control for fixed $d,N_0$ must still cover both twisted remainders; making the target character trivial does not turn them into untwisted prime counts. Analytic simplification and removal of auxiliary arithmetic require separate checks. We now return to the zero phase sums used in this book: their quantitative cancellation still requires its own analytic estimates.

## 3.2 Harmonic Pair-Moment Ratios, Reciprocal-Time Deficits, and Landau Vertical Bounds {#sec-ou-3-2}

Turning from prime remainders to the zero ordinates themselves: to measure quantitatively how far a finite zero phase sum $Z_T(t) = \sum_{0 < \gamma \le T} w_\gamma e^{i\gamma t}$ stays bounded away from complete re-phasing ($|Z_T(t)| = 1$), we weight all positive ordinates $0 < \gamma \le T$ by their critical-line harmonic mass (counting analytic multiplicity $m_\gamma$):

$$
a_\gamma := \frac{m_\gamma \gamma}{\frac{1}{4} + \gamma^2}, \qquad W(T) := \sum_{0 < \gamma \le T} a_\gamma, \qquad w_\gamma := \frac{a_\gamma}{W(T)},
$$

and form the pair difference moments $P_k(T) := \sum_{\gamma, \gamma'} w_\gamma w_{\gamma'} (\gamma - \gamma')^k$. Under RH, the following frozen theorem first controls the quartic-to-quadratic moment ratio and immediately extracts a quantitative phase deficit throughout the reciprocal-time annulus:

::: {.theorem #thm-ou-ch03-harmonic-pair-ratio title="Harmonic Pair-Moment Ratio and Reciprocal-Time Phase Deficit" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_pair_ratio D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_reciprocal_time_deficit"}
Assume `RiemannHypothesis`, and retain the normalized harmonic weights $w_\gamma$, pair moments $P_2(T), P_4(T)$, and normalized complex score $Z_T(t) := \sum_{0 < \gamma \le T} w_\gamma e^{i\gamma t}$ over $0 < \gamma \le T$. Then:

1. **Quartic-to-quadratic pair-moment ratio** ([`harmonic_pair_ratio`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_pair_ratio)): eventually as $T \to \infty$, the weights are nonnegative and sum to $1$, $P_2(T) > 0$, and

   $$
   \frac{P_4(T)}{P_2(T)^2} \;\le\; 4096\,\log T.
   $$

2. **Reciprocal-time phase deficit** ([`harmonic_reciprocal_time_deficit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_reciprocal_time_deficit)): there exists $L > 1$ such that for all real $T \ge L$ and all $t$ with $\frac{1}{T} \le |t| \le \frac{1}{L}$,

   $$
   1 - |Z_T(t)| \;\ge\; \frac{\log(|t|^{-1})}{524288\,(\log T)^2}.
   $$

:::

::: proof
Set $c = 1/(2\pi)$. For part 1, the Riemann–von Mangoldt counting asymptotic ensures at least $cT\log T / 8$ zeros (with multiplicity) in $(3T/4, T]$ for large $T$, where $a_\gamma \ge m_\gamma/(2T)$. Combining $W(T) \le c(\log T)^2$ with $W(T/2) \ge c(\log T)^2 / 16$ shows that the lower block $(0, T/2]$ and upper block $(3T/4, T]$ carry normalized weights at least $1/16$ and $1/(16\log T)$, separated by at least $T/4$. Keeping only cross-block pairs yields $P_2(T) \ge T^2 / (4096\log T) > 0$, while $0 < \gamma \le T$ trivially gives $P_4(T) \le T^2 P_2(T)$, hence $P_4(T)/P_2(T)^2 \le 4096\log T$. For part 2, put $X := 1/|t| \in [L, T]$. Since $X^2 t^2 = 1$, the quartic remainder bound gives $1 - |Z_X(t)| \ge 1/(32768\log X)$ on the truncated sum; splitting $Z_T(t)$ at height $X$ and applying the triangle inequality gives $W(T)(1 - |Z_T(t)|) \ge W(X)(1 - |Z_X(t)|)$, and substituting the bounds on $W(X)$ and $W(T)$ yields the stated deficit. The full proof is checked by the Lean kernel.
:::

To extend phase cancellation past intermediate times $b/\log T$ all the way to logarithmic times $|t| \le \log T$, one must bound the sides of the finite Landau rectangular contour for $-\zeta'(s)/\zeta(s)$. The next frozen theorem holds **unconditionally** (without assuming RH), locking down both vertical edges with explicit constants:

::: {.theorem #thm-ou-ch03-landau-vertical title="Explicit Bounds on the Left and Right Vertical Edges of the Finite Landau Contour" lean="D5/S3/Weil/ZetaExplicit/LandauLeftVertical.norm_left_vertical_integral D5/S3/Weil/ZetaExplicit/LandauRightVertical.norm_right_vertical_integral"}
Unconditionally (without assuming RH):

1. **Left vertical edge at $\operatorname{Re} s = -\frac{1}{4}$** ([`norm_left_vertical_integral`](lean:D5/S3/Weil/ZetaExplicit/LandauLeftVertical.norm_left_vertical_integral)): for all real $x > 1$ and $V \ge 1$, setting $s = -\frac{1}{4} + i u$,

   $$
   \left|\int_1^V x^s \frac{-\zeta'(s)}{\zeta(s)}\,du\right| \;\le\; x^{-1/4}\left(80(V - 1) + \frac{20(1 + \log V)}{\log x}\right).
   $$

2. **Right vertical edge at $\operatorname{Re} s = 1 + \frac{1}{\log(3x)}$** ([`norm_right_vertical_integral`](lean:D5/S3/Weil/ZetaExplicit/LandauRightVertical.norm_right_vertical_integral)): for all real $x > 1$ and $V > 1$, setting $c := 1 + \frac{1}{\log(3x)}$ and $s = c + i u$,

   $$
   \left|\int_1^V x^s \frac{-\zeta'(s)}{\zeta(s)}\,du\right| \;\le\; 400\Bigl(V\log(2x) + x\bigl(\log(2x)\bigr)^2\Bigr).
   $$

:::

::: proof
For part 1, the functional equation of $\zeta$ decomposes $-\zeta'(s)/\zeta(s) = \log(\frac{3}{4} + iu) + r(u)$, where digamma recurrence, Binet bounds, and the absolutely convergent series on the reflected line $\operatorname{Re}(1 - s) = \frac{5}{4}$ imply $|r(u)| \le 80$. Factoring out $x^{-1/4}$, the remainder integrates to at most $80(V - 1)$, while integrating the logarithm by parts against the antiderivative $e^{iu\log x}/(i\log x)$ using $|\frac{d}{du}\log(\frac{3}{4} + iu)| \le 1/u$ yields $\frac{20(1 + \log V)}{\log x}$. For part 2, integrating the von Mangoldt Dirichlet series term by term on $\operatorname{Re} s = c > 1$, the integer nearest to $x$ is bounded by the interval length (with $\Lambda(1) = 0$ if nearest to $1$), remaining integers in $[x/2, 2x]$ obey $|\log x - \log n| \ge |x - n|/(2x)$ and sum to two harmonic tails, integers outside $[x/2, 2x]$ satisfy $|\log x - \log n| \ge 1/2$, and $x^c \le 3x$ closes the estimate. The full proof is checked by the Lean kernel.
:::

The [Weyl average in §2.3](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) uses the zero sum at a fixed nonzero angular frequency $\lambda$. Write $S_\lambda(T)=\sum_{0<\gamma\le T}e^{i\lambda\gamma}$, counting analytic multiplicity and including the upper endpoint.

To see how the count affects the phase sum, let $N(t)$ count the zeros with the same endpoint convention and set $L(t)=\frac{t}{2\pi}(\log\frac{t}{2\pi}-1)+\frac78$ and $Q(t)=N(t)-L(t)$. The Riemann–von Mangoldt formula gives $Q(t)=S(t+0)+O(1/t)$, where $S(t+0)$ is the right limit of its argument term. Littlewood's integral bound gives $\int_1^T Q(t)\,dt=O(\log T)$. [Brent, Platt, and Trudgian, *Accurate Estimation of Sums over Zeros of the Riemann Zeta-Function* (2021), §2, Lemma 2 and Eq. (12)](https://doi.org/10.1090/mcom/3652)

Integrating $dN=dL+dQ$ by parts separates the endpoint from the contribution accumulated at frequency $\lambda$ (direct derivation, `ARGUED`).

$$
\begin{aligned}
S_\lambda(T)-\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}
  &=e^{i\lambda T}Q(T)-i\lambda\int_1^T e^{i\lambda t}Q(t)\,dt\\
  &\quad+O_\lambda(1).
\end{aligned}
$$

Suppose the left side is $o_\lambda(\log T)$ at all real heights. Subtracting the cutoffs at $T$ and $T+u$ and undoing the phase by partial summation yields $Q(T+u)=Q(T)+o_{\lambda,H}(\log T)$ uniformly for $0\le u\le H$, for each fixed $H$. The integral bound controls the average over $[T,T+H]$. Letting $H$ grow after taking the limit in $T$ gives $Q(T)=o(\log T)$. The endpoint asymptotic thus holds exactly when both $Q(T)$ and $\int_1^T e^{i\lambda t}Q(t)\,dt$ are $o(\log T)$.

A synthetic spectrum at $\lambda=1$ shows the limit of the unmodulated integral bound. For $t\ge32$, give the spectrum the count $\lfloor L(t)+1/2+\cos(t)/(10t)\rfloor$. The zero-mean sawtooth from rounding has bounded integrals against both $1$ and $e^{it}$ because the phase derivatives of its nonzero harmonics are monotone and bounded away from zero. The remaining term $\cos(t)/(10t)$ has a bounded unmodulated integral and contributes $\frac1{20}\log T+O(1)$ against $e^{it}$. This example uses only the counting inputs. For the actual $\zeta$ zeros, the integral with the phase still needs control.

Suppose $\Lambda(e^{|\lambda|})=0$, where $\Lambda$ is the von Mangoldt function. Under RH, as $T\to\infty$ through all real heights, a direct derivation gives (`ARGUED`)

$$
S_\lambda(T)=\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}
  +O_\lambda\!\left(\frac{\log T}{\log\log T}\right).
$$

The algebraic arc phases ensure $\Lambda(e^{|\lambda|})=0$ for every nonzero integer mode of the shell. [§2.3](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)

To retain the real-part weight of each zero, fix $X=e^\lambda>1$ with $\Lambda(X)=0$. The following criterion characterizes the endpoint asymptotic over all real heights (direct derivation, `ARGUED`).

$$
\sum_{0<\gamma\le T}X^{\rho-1/2}
=\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}+o_X(\log T)
\quad\Longleftrightarrow\quad
\text{the Lindelöf hypothesis holds}.
$$

The sum counts analytic multiplicities and includes the upper endpoint. Write $\delta_\rho=\operatorname{Re}\rho-1/2$. Backlund's local zero-count criterion is equivalent to $\sum_{|\gamma-T|\le1}\delta_\rho^2=o(\log T)$. Reflection across the critical line pairs the two sides, and the window of radius $1$ contains $O(\log T)$ zeros. This allows us to split the sum at a fixed distance from the line and then send that distance to zero. The Lindelöf hypothesis also gives $S(T)=o(\log T)$ for the argument term in the counting formula. [Titchmarsh, 2nd ed., Theorems 13.5 and 13.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf)

For sufficiency, use the smoothed window described below, first holding the bandwidth $B$ fixed. The unconditional explicit formula samples at $\gamma-i\delta_\rho$. When moving the window values back to the real axis, reflection at each ordinate cancels the linear term in $\delta_\rho$. A decaying kernel centered at each endpoint weights the quadratic error, which is $o_{X,B}(\log T)$ by the bound on local squared displacement. On the real axis, restoring the sharp window costs $O_X(\log T/B)+o_{X,B}(\log T)$, with the second term coming from $S$. Take $T$ to infinity first, then let $B$ grow. [Carneiro and Milinovich, Lemma 4](https://arxiv.org/pdf/2403.17803v1#page=5)

Necessity follows from a positive difference. Set $P_a(u)=a/(\pi(a^2+u^2))$, with $a>1/2$ and $a^2-1/4\ge4/\lambda^2$. The sharp asymptotic gives $\sum_{\gamma>0}e^{\lambda\delta_\rho}P_a(\gamma-T)=\log(T/(2\pi))/(2\pi)+o_X(\log T)$ by partial summation. The logarithmic derivative of the Hadamard product for $\xi$ at $1/2+a+iT$ gives $\sum_\rho\operatorname{Re}P_a(\gamma-T-i\delta_\rho)=\log(T/(2\pi))/(2\pi)+O_a(1)$. Negative ordinates contribute $O_a(\log T/T)$. Pairing the reflected zeros replaces the weights in the first sum by $\cosh(\lambda\delta_\rho)$, and

$$
\cosh(\lambda\delta)P_a(u)-\operatorname{Re}P_a(u-i\delta)
\ \ge\ \frac{\lambda^2}{4}\delta^2P_a(u)
\qquad (u\in\mathbb R,\ |\delta|\le1/2).
$$

Indeed, $\operatorname{Re}P_a(u-i\delta)/P_a(u)\le1+\delta^2/(a^2-1/4)$ and $\cosh(\lambda\delta)\ge1+\lambda^2\delta^2/2$. The difference between the sums is $o_X(\log T)$, forcing the squared displacement in the window of radius $1$ to be $o(\log T)$ as well. [Titchmarsh, 2nd ed., Eq. (2.12.5)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [NIST DLMF, Eq. 5.11.2](https://dlmf.nist.gov/5.11.E2)

The RH estimate above also gives a quantitative error term.

Convolve the indicator of $(0,T]$ with the nonnegative unit-mass kernel $K_B(u)=\frac{3B}{8\pi}\bigl(\frac{\sin(Bu/4)}{Bu/4}\bigr)^4$, then multiply by $e^{i\lambda u}$. The kernel has angular Fourier support $[-B,B]$, so the prime-power terms in the Guinand–Weil explicit formula sample signed logarithmic frequencies $\pm\log n$ within $B$ of $\lambda$. Each term contains $\int_0^T e^{i(\lambda\mp\log n)v}\,dv$, which is bounded uniformly in $T$ because the fixed frequency is a positive distance from the prime-power frequencies. Summing the prime-power terms costs $O_\lambda((1+B)e^{B/2})$. The kernel's decay along the two horizontal lines through $\pm i/2$ bounds the pole terms by $O_\lambda(e^{B/2})$. [Carneiro, Chandee, and Milinovich, Lemma 5](https://arxiv.org/pdf/1309.1526#page=6)

Translating the window by $u$ affects only the zeros within $|u|$ of its two endpoints. When $|u|\le T/2$, the zero-count remainder under RH bounds their combined number by $O(|u|\log T+\log T/\log\log T)$, with endpoints included. For larger $|u|$ the global count gives $O(|u|\log(2+|u|))$. Averaging against $K_B$, whose first absolute moment is $O(1/B)$ and whose tails decay as $|u|^{-4}$, recovers the sharp cutoff at a cost of $O(\log T/B+\log T/\log\log T)$. [Carneiro, Chandee, and Milinovich, Section 1 and Theorem 1](https://arxiv.org/pdf/1503.00955)

Restoring the sharp cutoff in the integral against the gamma density $\bigl(\operatorname{Re}(\Gamma^\prime/\Gamma)(1/4+it/2)-\log\pi\bigr)/(2\pi)$ costs $O(\log T/B)$. For $t\ge 1$ this density is $\log(t/(2\pi))/(2\pi)+O(t^{-2})$. Integration by parts gives the displayed endpoint term with an $O_\lambda(1)$ error, since the remaining oscillatory integral $\int_1^T e^{i\lambda t}\,dt/t$ is bounded. Taking $B=\log\log T$ gives the stated remainder. Thus $|S_\lambda(T)|/\log T$ converges to $1/(2\pi|\lambda|)$ for the fixed mode. [NIST DLMF, Eq. 5.11.2](https://dlmf.nist.gov/5.11.E2)

Reflection across the critical line gives a direct way to compare the weighted and unweighted sums. Fix $X=e^\lambda>1$ with $\Lambda(X)=0$, write $\rho=\beta+i\gamma$ and $\delta_\rho=\beta-1/2$, and let $W_\lambda(T)=\sum_{0<\gamma\le T}X^{\rho-1/2}$. Pairing $\delta_\rho$ with $-\delta_\rho$ at the same ordinate, with multiplicity, gives

$$
C_\lambda(T)=W_\lambda(T)-S_\lambda(T)
=\sum_{0<\gamma\le T}\bigl(\cosh(\lambda\delta_\rho)-1\bigr)e^{i\lambda\gamma}.
$$

The classical Landau formula gives $W_\lambda(T)=O_\lambda(\log T)$ here. An upper bound of the same order for the unweighted sum is therefore equivalent to $C_\lambda(T)=O_\lambda(\log T)$. Selberg's density estimate gives $\sum_{0<\gamma\le T}\delta_\rho^2=O(T/\log T)$. Since the hyperbolic cosine difference is at most a constant times $\delta_\rho^2$, summing absolute values gives an upper bound of order $T/\log T$. A sharper estimate requires cancellation at this frequency among the phases of the off-line zeros. [Gonek, Eq. (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1) · [Ford and Zaharescu, §3, Lemma 2 and Eq. (3.8)](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf#page=9)

A synthetic spectrum attains the $T/\log T$ scale under these inputs (`ARGUED`). Take $\lambda=1$ and shift the equally spaced ordinates slightly within each $2\pi$ period so that the unweighted phase sum is biased toward the negative real axis. Place each pair at the same ordinate with reflected real parts, choosing displacements of size $O(1/\log T)$ that depend on phase so the weighted sum follows the exact increment of the smooth endpoint term over each period. This spectrum has bounded count remainder, satisfies a Selberg-type density bound, and its weighted sum follows the endpoint term with $O(1)$ error at every height, while $C_1(T)\sim T/(4\pi\log T)$. [Construction and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239117179)

An off-line second moment can accumulate even when smoothed sums match the explicit formula uniformly to $O_{J,B}(U^{-3})$ across a fixed prime-power-free band. Choose a compact band $J$ around $\lambda$ that avoids every $\pm\log(p^m)$ and contains the Fourier support of the smoothed window $h(z)=e^{i\nu z}(K_B*\mathbf 1_{(U,V]})(z)$, with $B$ fixed. The following construction is a hand derivation (`ARGUED`). A single synthetic spectrum reproduces the gamma density integral and both pole terms for all these windows, with error $O_{J,B}(U^{-3})$ uniformly over the admissible $\nu$ and $U\le V\le 2U$. Place one reflected pair off the line at the end of each phase period. For test functions in the band, sampling a reflected pair at complex ordinates is equivalent to integrating against a band-limited kernel on the real axis. Let $g$ be the density after subtracting the compensating kernels, and set $G(t)=\int_0^t g(x)\,dx$. Choose a sufficiently large $A$ such that $G(A)=K$ is a positive integer. Place $K$ on-line points in $(0,A)$, place the higher points at integer levels of $G(t)+1/2$, and reflect all these points to negative heights. The count of positive on-line points at high $t$ is then $\lfloor G(t)+1/2\rfloor$, and the whole spectrum satisfies the integrated count bound $\int_1^T(N(t)-L(t))\,dt=O(\log T)$. The spectrum also retains a bounded counting remainder, a Selberg-type density bound, and the leading endpoint term for the weighted hard cutoff. [Synthetic spectrum and uniform discretization error](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240279673) · [Low-height normalization and integrated count bound](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240573705) · [Explicit formula for the actual $\zeta$ zeros, Carneiro and Milinovich, Lemma 4](https://arxiv.org/pdf/2403.17803v1#page=5)

The off-line second moment in the right-closed window accumulates because all period endpoints have phase $1$. With displacements of size $4\log\log\gamma/\log\gamma$, a hand derivation (`ARGUED`) gives

$$
\sum_{\substack{U<\gamma\le 2U\\ \delta_\rho>0}}\delta_\rho^2e^{i\lambda\gamma}
\sim\frac{8\lambda}{\pi}\frac{U(\log\log U)^2}{(\log U)^2}
\quad\text{(synthetic spectrum)}.
$$

Under the Riemann hypothesis used in §3.1, the off-line second moment of the actual $\zeta$ zeros is identically zero. For an explicit-formula argument independent of that hypothesis, take $\nu=\lambda$. The unit-interval count and the kernel's decay at the endpoints bound the difference between the smoothed second moment and the right-closed cutoff by $O(\log U)$. After subtracting the gamma density integral, the unweighted smoothed phase sum at the real ordinates equals $-\lambda^2$ times the right-closed second moment up to $O_{\lambda,B}(U/(\log U)^3+\log U)$. The error includes the two pole contributions. To obtain a second-moment bound of $O_\lambda(U/(\log U)^2)$ from this identity, one still needs to bound the unweighted phase sum after subtracting the gamma integral. [Construction, endpoint bound, and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240279673)

A horizontal integral locates the part of the strip where phase cancellation matters. Write $L=\log T$ and $c=1/2+a$ with $0\le a\le 1/2$. Approximate $J_c(t)=\int_c^\infty\log|\zeta(\sigma+it)|\,d\sigma$ by the prime-power polynomial $P_{x,c}(t)=\operatorname{Re}\sum_{2\le n\le x^3}\Lambda_x(n)n^{-c-it}/(\log n)^2$, where $\Lambda_x$ is Selberg's quadratic cutoff weight. For fixed nonresonant $\lambda$, a direct calculation for large $T$ and $2\le x\le L^{2/3}$ gives the remainder (`ARGUED`).

$$
\int_3^T e^{i\lambda t}\bigl(J_c(t)-P_{x,c}(t)\bigr)\,dt
=\frac{2\pi}{\lambda^2}
  \sum_{\substack{3<\gamma\le T\\ \beta>c}}
  \bigl(\cosh(\lambda(\beta-c))-1\bigr)e^{i\lambda\gamma}
  +O_\lambda(L).
$$

Horizontal integration makes the jump of $\log\zeta$ along the slit to the left of a zero proportional to $\beta-\sigma$. Shifting the contour for each of the two exponential phases and combining them to recover the real part gives the hyperbolic cosine weight. A local logarithmic derivative estimate bounds the horizontal edges by $O_\lambda(L)$. The top edge is taken by a right limit. Nonresonance keeps the modulated integral of the prime-power polynomial within the same bound. [Korolev, cutoff weights before Lemma 4](https://www.mathnet.ru/links/2bb06e5a975dd807fe74eae4c1f9fd1f/im2766_eng.pdf#page=9) · [Contour calculation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239342305)

A stronger zero-density estimate near the critical line controls the integral on a single vertical line once it lies far enough to the right. Set $L_U=\log U$, take $0\le a\le1/2$ and $U\le V\le2U$, and count zeros with multiplicity in the right-closed window. Write $N_+(u,T)$ for the number of zeros with $0<\gamma\le T$ and $\delta_\rho>u$. For each fixed $0<\theta<4/7$, one has $N_+(u,T)\ll_\theta T^{1-2\theta u}\log T$ uniformly for $0\le u\le1/2$. Using height $3U$ covers even the upper endpoint of the window. [Baluyot, *On the Zeros of Riemann’s Zeta-function* (2017), Theorem 1.2.1 and §3.6](https://hdl.handle.net/1802/32855)

Express the excess of each offset over the threshold as an integral of indicators, then take absolute values. This gives the hand-derived bound (`ARGUED`)

$$
\begin{aligned}
\left|\sum_{\substack{U<\gamma\le V\\\delta_\rho>a}}
(\delta_\rho-a)e^{i\lambda\gamma}\right|
&\le \int_a^{1/2} N_+(u,3U)\,du \\
&\ll_\theta U e^{-2\theta a L_U}.
\end{aligned}
$$

On the line with real part $1/2+a$, the slit weight is $\sinh(\lambda(\delta_\rho-a))/\lambda$ for $\delta_\rho>a$. It is bounded by $\cosh(\lambda/2)$ times the linear weight, so the same bound applies to the modulated log-modulus integral, with an additional $O_\lambda(L_U)$ from the horizontal edges. At $a=b\log L_U/L_U$, every fixed $b>7/8$ allows a choice with $2\theta b>1$, giving $o(U/L_U)$. At $b=2$ the first moment is $O_\varepsilon(U/L_U^{16/7-\varepsilon})$, without assuming RH or using phase cancellation between zeros. [Single-line slit calculation and density integral](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240931083)

At the threshold $b=7/8$, the fixed-exponent bounds yield $O_\varepsilon(U/L_U^{1-\varepsilon})$. A synthetic spectrum shows the limit of these inputs (manual derivation). In each period, two off-line groups have opposite phases and differ in size by one point. Their offsets sit just above $a$ and are chosen to give the groups equal quadratic weights. This spectrum satisfies the full family of density bounds above with constants growing at most as $(4/7-\theta)^{-1}$, yet its right-closed first moment can be of order $U\log L_U/L_U$. An $O(U/L_U)$ estimate at this line for the actual zeta zeros without RH requires an additional input. [Threshold construction and reproducible check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7241173664)

The mollified second moment reduces the first moment at the critical threshold to the growth of a spectral constant (conditional derivation, `ARGUED`). Let $K_{\mathrm{DI}}(r)\ge1$ be the uniform constant in Baluyot’s Lemma 3.1.6 for coefficients of modulus at most 1 and exponent allowance $r>0$. Suppose some fixed $K>0$ gives $\log K_{\mathrm{DI}}(r)\le\exp(K/r)$ for all sufficiently small $r$. Choose a sufficiently large fixed $c_0$ and set $h=c_0/\log L_U$, $y=U^{4/7-h}$, and $r=h/256$. Tracking the costs of the dyadic blocks and smoothing endpoints with these parameters gives a residual error of $o(1/L_U)$ in the normalized mollified second moment, with main-term error $O(y^{-2a})=O(e^{7c_0/4}/L_U)$. Littlewood’s lemma then gives $\sum_{U<\gamma\le2U}(\delta_\rho-a)_+=O(U/L_U)$, directly controlling the first moment on every right-closed subwindow. [Baluyot, §§3.4–3.6 and Lemma 3.2.1](https://hdl.handle.net/1802/32855) · [Conditional reduction](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7241441718)

The errors on the two integration lines admit a direct comparison. Take $\eta=4r$, $\delta=h/8$, and $\Delta=U^{1-\delta}$, and write $\sigma=1/2+a$. On $z=xe^{\pm i/U}$, the kernel's angular distance from the branch boundaries is bounded below by $x\sin(1/U)/|z-1|$. After integrating over the imaginary part, a Gaussian absolute moment bounds the double absolute integral of $G_j$ with weight $1+|s|$ on the line of real part $c$ by $O(\eta^{-2}U^{-c+\delta(c+d)})$, where $d=c-2\sigma+5/2$. Moving from $c=2\sigma+\eta$ to $c-1$ increases the kernel bound by a factor of $U^{1-2\delta}$ and decreases the block bound by a factor of $U$, for a net saving of $U^{-2\delta}$. On the right line, large and small blocks retain exponent margins of at least $h/4$ and $h$, respectively, enough to absorb the varying constants. [Baluyot, Lemma 3.1.4 and (3.4.30)–(3.4.61)](https://hdl.handle.net/1802/32855) · [Angular bound and reproducible check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243432306)

For the contour residue, set $v=\Delta\log z/2$ and combine the real shift and frequency into $\xi=(1-\sigma+iu)/\Delta$, where $u$ is the center of the Gaussian in height. The normalized integral's even moments give the exponential coefficients of *Omega Math* §8.1, and symmetry cancels the odd moments. For rational real and imaginary parts, jet convolution checks the separation of magnitude and phase. The analytic integral gives the modulus $e^{((1-\sigma)^2-u^2)/\Delta^2}$. For $U/2\le u\le4U$, this decay dominates the polynomial factors in the residue. The two branches in the main term also combine, with a factor of $\sin(\pi a)$ canceling the $1/a$ growth of the absolute moment. Removing the smoothing requires enlarging the interval of Gaussian centers by a relative width of only $2\Delta L_U/U$. Taking right limits at both heights in Littlewood's lemma includes the multiplicity at $2U$ and excludes the multiplicity at $U$. [Baluyot, Lemmas 3.1.8 and 3.2.1 and §§3.5–3.6](https://hdl.handle.net/1802/32855) · [Derivation of the residue, main term, and endpoint bounds](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243432306)

The incomplete Kloosterman sum uses only the case of Deshouillers and Iwaniec’s Theorem 12 in which the modulus factor is fixed at $1$. After Poisson completion, two integrations by parts suffice on the high-frequency blocks. The resulting constant is controlled by the complete-sum bound in Theorem 11 and a divisor bound. At the cusp $\infty$, the ordinary spectral large sieve used in Theorem 11 admits a fixed cutoff supported away from stationary points. A finite-jet recurrence bounds the derivatives from repeated integration by parts, giving $\log B_2(\rho)\le\exp(C/\rho)$ for the constant in Theorem 2. Each induction step in Theorem 7 saves a power of $10\epsilon^2$ in the level scale, transferring this growth bound to the level-averaged exceptional spectrum. [Deshouillers and Iwaniec, §§5, 8.3, and 9.2](https://doi.org/10.1007/BF01390728) · [Poisson completion](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7241812505) · [Level-averaged induction](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242050047) · [Large-sieve constants and jet certificate](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242312088)

The fixed-level estimate can use the same large-sieve constant (manual derivation). For sufficiently small $Y=8\pi N/q$, take the logarithmic derivative weight $-x\partial_x\Phi(x/Y)$ supported in $(Y,2Y)$. The Kloosterman arguments are at most $Y$, so the geometric side vanishes. Integration by parts transfers the derivative to the spectral kernel, removing its logarithmic growth near real spectral parameter zero while retaining a positive lower bound of order $Y^{-2v}$ at exceptional parameters $\kappa=-iv$ with $0<v\le1/4$. The resulting constant in Theorem 5 satisfies $K_5(\eta)\ll B_2(\eta/2)$. The Fricke involution transfers the estimate to the cusp $1$ used in Theorem 11 when the modulus factor is fixed at $1$. [Deshouillers and Iwaniec, §8.1](https://doi.org/10.1007/BF01390728) · [Fixed-level derivation and reproducible check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242491319)

In the complete sums, interval cutoffs in each variable separate the two families of smooth weights. The coefficients in the level-averaged sieve remain indicators of intervals. On the regular spectrum, the finite-jet product rule controls the inverse fourth power decay in spectral frequency obtained by applying the Bessel differential operator twice. For the exceptional spectrum, let $X$ be the reciprocal scale of the Bessel argument, $N$ the scale of the differences, and $R$ the scale of the levels. The low-spectrum factor $1+\max(0,\log X)$ in (9.5) can be absorbed by the spare exponent. Taking $1+R/N$ as the parameter in the weight split preserves the exceptional term of Theorem 11 even when $N$ exceeds $R$. This gives $\log K_{11}(r)\le\exp(C_*/r)$, and Poisson completion passes the bound to Theorem 12 with modulus factor fixed at $1$ (manual derivation). [Deshouillers and Iwaniec, §§9.1–9.2](https://doi.org/10.1007/BF01390728) · [Weight separation, spectral tail, and reproducible check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242687670)

The square expansion carries this spectral estimate into Baluyot’s Lemma 3.1.6. In a product of two inner summands, the difference of $\ell_1/a_1$ and $\ell_2/a_2$ has numerator $n=\ell_1a_2-\ell_2a_1$ over the product $q=a_1a_2$. For a modulus $v$ coprime to $qb$, the phase is $e(n\overline{qb}/v)$, where $b$ is the second outer index. The Cauchy product from §8.1 of OMEGA Mathematics gives the weights of all differences for each $(a_1,a_2)$ by multiplying two coefficient rows after conjugating the second row and reversing its exponents. Repeated differences are counted on a lattice with step $(a_1,a_2)/\gcd(a_1,a_2)$. The zero difference is counted separately, and fixed-shape smooth weights require derivative bounds of fixed order. Applying Theorem 12 to the nonzero differences and taking the square root gives the following bound by hand.

$$
K_{\mathrm{DI}}(r)\ll r^{-1/2}
\left(1+D_2(r/8)^{1/4}K_{12}^{(s=1)}(r/8)^{1/2}\right),
\qquad D_2(\eta)=\sup_{m\ge1}\tau(m)m^{-\eta}.
$$

If the spectral constant with fixed modulus factor has the growth bound above, Baluyot’s constant has the same growth bound up to the choice of the constant in the exponent. Applying it at $b=7/8$ calls for a check of the mollified second moment and the height endpoint errors along the same parameter path. [Deshouillers–Iwaniec, 1984, Lemma 1, pp. 310–311](https://doi.org/10.4064/aa-43-3-305-312) · [Baluyot, Lemma 3.1.6, p. 103](https://hdl.handle.net/1802/32855) · [Constant transfer and reproducible calculations](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243166212)

The mollified mean square near the critical line also admits a Fourier decomposition (hand derivation, `ARGUED`). Take $\sigma=1/2+1/\log U$, use the mollifier length parameter $y=U^\theta$, and average over height with a Gaussian of unit mass and width $\Delta=U^{1-\delta}$. Multiply the mean square by $e^{it\log(p/q)}$ for coprime $p>q>1$. Let $A=hm$ and $B=kn$ be the combined mollifier and $\zeta$ indices in the two columns. The direct and dual sums both carry the phase $t\log(pB/(qA))$, so exact cancellation of the phase occurs at $qA=pB$. Remove these pairs from both sums. For fixed $0<\theta<1/2$, $0<\delta<1/3$, and any $\varepsilon>0$, integration over Gaussian centers in $[U,V]$ then leaves an off-diagonal remainder of $O(U^{1/2+\theta+\varepsilon})$, uniformly for $U\le V\le2U$.

The two smooth cutoffs restrict comparable $A,B$ to the scale $U^{1/2+\theta+\varepsilon}$. Use the Cauchy product from §8.1 of *Omega Math*, placing the two columns at degrees $qA$ and $p(C-B)$ for an integer cutoff $C$. The degree $pC+r$ coefficient counts pairs with difference $r=qA-pB$. Each $A$ can match at most one $B$, so summing with weight $1/|r|$ incurs a single harmonic factor. This reciprocal comes from integration by parts. The Gaussian contributions at the two ends of the center window bound the total variation of its weight by $2$. At an individual center, if $\theta+\delta<1/2$, the smallest nonzero frequency gap times $\Delta$ still grows as a positive power of $U$, which permits repeated integration by parts. For example, with $p/q=3/2$ and $\theta=\delta=1/4$, the center-window estimate applies, and the exact ratio supplies a positive leading term of order $U/\log U$ over the full window. The original arc frequencies require bounds on the distance from a transcendental number to rational ratios. [Baluyot, (1.2.6)–(1.2.7) and (3.3.9)–(3.3.12)](https://hdl.handle.net/1802/32855) · [Derivation for the two sums and lattice-count check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243713386)

Returning to the formula integrated over the real part, at $a=0$ reflection at the same ordinate recovers $C_\lambda(T)$ from the zero sum up to normalization and a bounded contribution from the lowest heights. Increasing $a$ replaces the weight of each zero on the right by $\cosh(\lambda(\delta_\rho-a)_+)-1$, where $v_+=\max(v,0)$. Integrating the derivative of that weight against Selberg's density estimate bounds the remainder on the right by $O_\lambda((T/L)e^{-aL/4}+L)$. Setting $a=1/L$ reduces the constant in the density estimate, and a synthetic spectrum can attain order $T/L$ in both the narrow strip and the region farther right. At $a=8\log L/L$, the bound on the right drops to $O_\lambda(T/L^3+L)$. At this width, the same-frequency integral over the strip is determined by a quadratic moment of the offsets. Write $D_\lambda(u,T)=\sum_{0<\gamma\le T,\,\delta_\rho>u}e^{i\lambda\gamma}$, counting multiplicities and including the upper endpoint in height. Subtract the two contour formulas for the horizontal integrals and expand $\cosh(\lambda d)-1=\lambda^2 d^2/2+O_\lambda(d^4)$. This gives the following hand-derived relation (`ARGUED`).

$$
\int_3^T e^{i\lambda t}\int_{1/2}^{1/2+a}\log|\zeta(\sigma+it)|\,d\sigma\,dt
=\pi\sum_{\substack{0<\gamma\le T\\\delta_\rho>0}}\delta_\rho^2 e^{i\lambda\gamma}
+O_\lambda(T/L^3+L),
\qquad a=8\log L/L.
$$

The same Selberg density estimate gives $\sum_{\delta_\rho>0,\,0<\gamma\le T}\delta_\rho^4=O(T/L^3)$. The integral of a fixed prime-power polynomial at this frequency is $O_\lambda(1)$. [Simonič, equation (3), citing Selberg's density estimate](https://arxiv.org/pdf/1910.08274v2#page=1)

The quadratic moment equals $2\int_0^{1/2}uD_\lambda(u,T)\,du$. A uniform bound $D_\lambda(u,T)=O_\lambda(T)$ on $0<u\le a$ then gives $O_\lambda(T(\log L)^2/L^2)$. A synthetic spectrum attains this iterated-logarithm factor. Place just one off-line pair at the end of each phase period, with offsets $\pm 4\log\log t/\log t$ at the period endpoint $t$. These offsets and counts satisfy the density bound. By moving two points on the critical line slightly, one can exactly cancel the pair's contribution to the weighted sum in excess of its unit weights. The construction preserves both the smooth count and the leading term of the weighted endpoint formula at the given frequency, each up to $O_\lambda(1)$, while its quadratic moment is $(8\lambda/\pi+o(1))T(\log L)^2/L^2$. Bounding the strip integral for the actual $\zeta$ by $O_\lambda(T/L^2)$ requires the same bound for its quadratic moment. [Construction, endpoint argument, and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240157206)

At $a=1/\log U$, an unconditional estimate is available for the short mollified second moment at the clock difference $\lambda=\theta_{804}-\theta_{724}$ (hand derivation, `ARGUED`). Fix $0<\theta<1/2$ and $0<\delta<1/3$, and let $M$ be Baluyot’s mollifier with length parameter $U^\theta$. Average $e^{i\lambda t}|\zeta(1/2+a+it)M(1/2+a+it)|^2$ with a unit-mass Gaussian of width $\Delta=U^{1-\delta}$. Integrating that average over centers in $[U,V]$ gives $O(Ue^{-c\log U/\log\log U})$, uniformly for $U\le V\le2U$, with $c>0$ depending only on the fixed parameters. The same bound holds for a sharp interval in height. If $\theta+\delta<1/2$, the normalized average at each center is $O(e^{-c'\log U/\log\log U})$ for some $c'>0$. [Baluyot’s mollifier and smoothing weight, (1.2.6)–(1.2.7) and (3.3.5)](https://hdl.handle.net/1802/32855) · [The clock angles](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)

Both sums in the approximate functional equation have frequency gap $\lambda-\log(A/B)$, where $A=hm$ and $B=kn$ are the combined indices. The smooth truncation bounds comparable $A,B$ by $C\ll_\varepsilon U^{1/2+\theta+\varepsilon}$. For $X=e^\lambda$, choose the last convergent $p/q$ with $q\le2C$. The Euler–Wallis unit determinant from §13.3 of *Omega Mathematics* gives $|X-p/q|<1/(2qC)$. Thus $qA-pB=r\ne0$ implies $|A-XB|\ge |r|/(2q)$. Each $r$ confines $B$ to one residue class modulo $q$. Integration by parts and summation over the differences bound their window contribution by $O_\varepsilon(C^{1+\varepsilon}\log(2C))$. At a single center, two integrations by parts and summation over dyadic blocks of $B$ give $O_\varepsilon(C^{1+\varepsilon}\log(2C)/\Delta)$. The convergents also give frequency gaps of order at most $q^{-2}$ infinitely often, so a termwise lower bound on the full integer grid cannot supply the power saving needed for the single-center argument. [Finite recurrence in §13.3 of *Omega Mathematics*](https://github.com/the-omega-institute/trureturing-books/blob/d1913b2e462ab53900a8c07113c36f47fbcdc533/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

The remaining points are $(A,B)=(p\ell,q\ell)$. Their total divisor weight $\sum_\ell\tau(p\ell)\tau(q\ell)/(\sqrt{pq}\,\ell)$ is $O(q^{-1/2}(1+\log C)^4)$. For $C=10^{12}$, the strip $|A-XB|<1/(2q)$ contains only $(904311948389,855338904489)$ in $1\le A,B\le C$. Rational interval arithmetic places its absolute frequency gap in $(2.62109,2.62110)\times10^{-25}$. Apply Waldschmidt’s linear-form bound to $-i\log(e^{i\lambda})-\log(p/q)$, using the algebraic base $e^{i\lambda}$ and the branch $\log(e^{i\lambda})=i\lambda$. Together with the convergent error bound, this yields $\log q\gg_\lambda\log C/\log\log C$. The total weight of these points therefore decays faster than every fixed inverse power of the logarithm. Transferring the second-moment bound to the first moment of the offsets still requires control of the phase-weighted logarithmic linearization error and of the log modulus of the mollifier itself. [Waldschmidt, Theorem 1.1, pp. 466–467](https://doi.org/10.1017/S1446788700021443) · [Derivation and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243880151)

A Fourier transform in the amplitude plane gives a way to probe small values beyond the second moment. Let $Z(t)=\zeta(1/2+1/\log U+it)M(1/2+1/\log U+it)$, using Baluyot's original weights with length parameter $U^{1/4}$. Write $H(t)=|Z(t)|^2$ and $E_0=\int_U^V e^{i\lambda t}e^{-6H(t)}\,dt$. This is the zeroth-order reading at damping parameter $3/2$ with amplitude variable $H/(1/4)$. Apply the exponential Cauchy product from §8.1 of *Omega Mathematics* to the two factors $\exp(i r\sqrt{H}\,e^{\pm i\varphi}/2)$. The normalized circular average keeps only terms of equal degree in the two factors, yielding the order-zero Bessel function $J_0(r\sqrt H)$. Its absolute value is at most $1$, and it depends only on the amplitude. The second moment supplies the quadratic term at $r=0$. Write $\Phi(r;U,V)=\int_U^V e^{i\lambda t}J_0(r\sqrt{H(t)})\,dt$. The two-coordinate Gaussian Fourier formula in polar coordinates gives (direct derivation, `ARGUED`)

$$
E_0=\int_0^\infty \frac r{12}e^{-r^2/24}\Phi(r;U,V)\,dr,\qquad
\left|E_0-\int_0^R\frac r{12}e^{-r^2/24}\Phi(r;U,V)\,dr\right|
\le (V-U)e^{-R^2/24}.
$$

Taking $R=\sqrt{24\log\log U}$ makes the target equivalent to bounding the truncated integral, with its phase retained, by $O_\lambda(U/\log U)$ uniformly for $U\le V\le2U$. The coefficient $24$ in the squared radius is sharp at leading order for general amplitudes. For each $R\ge1$, modulate a signed measure of bounded total variation in the amplitude plane so that its Fourier transform is supported in $R<|\xi|<R+4/R$. Place its positive and negative parts on two arcs of opposite phase to construct a periodic amplitude. Over whole periods, the twisted second moment and all $\Phi$ with $0\le r\le R$ vanish, and the unweighted second moment divided by the window length stays bounded. When $U$ is an integer multiple of the phase period $2\pi/\lambda$, we have $E_0(U,2U)\ge cU R^{-4}e^{-R^2/24}$ for some $c>0$ independent of $R,U$. Thus for any fixed $0<\epsilon<24$, cancellation confined to radii with $1\le R^2\le(24-\epsilon)\log\log U$ still allows $E_0$ to exceed the target order. The truncated integral for the actual mollified signal remains to be estimated. [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [*Omega Mathematics* §8.1](https://github.com/the-omega-institute/trureturing-books/blob/4260ecd591e0a1d63ac0fc2eaf2a6ec961c857c0/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [Counterexample and replication](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244935701)

The integral at a fixed real part measures the first moment of the offsets. Fix the nonresonant frequency $\lambda>0$ as above. For sufficiently large $U$, set $L_U=\log U$, take $0\le a\le 1/2$, count zeros with multiplicity, and write $M_a(U,V)=\sum_{U<\gamma\le V}(\delta_\rho-a)_+e^{i\lambda\gamma}$. The same slit calculation (`ARGUED`) gives, uniformly for $U\le V\le 2U$,

$$
\int_U^V e^{i\lambda t}\log|\zeta(1/2+a+it)|\,dt
=2\pi M_a(U,V)+O_\lambda(U/L_U^2+L_U).
$$

At a fixed real part, each slit contributes the weight $\sinh(\lambda(\delta_\rho-a)_+)/\lambda$. Selberg's density estimate bounds the third absolute moment of the offsets and hence the linearization error. The logarithmic Euler series on the right edge contains only prime-power frequencies, so nonresonance bounds its integral uniformly. The horizontal edges cost $O_\lambda(L_U)$, with right limits at both heights recovering $(U,V]$. Thus the $O_\lambda(U/L_U)$ target at $a=1/L_U$ is equivalent to a first-moment estimate of the same order. Given the uniform threshold bound $|D_\lambda(u,V)-D_\lambda(u,U)|\ll_\lambda U$, splitting the layer integral at $u=4\log L_U/L_U$ yields $O_\lambda(U\log L_U/L_U)$. [Slit calculation and density estimate](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240412364)

At the height scale, large weights can accumulate in the fourth-moment strip even if one groups equal combined indices before taking absolute values (hand derivation, `ARGUED`). Use the actual two-clock gap above and set $y=U^{1/4}$, $\sigma=1/2+1/\log U$, and $I=[U/64,U/32)$. Write Baluyot's original mollifier as $M(s)=\sum_h b_h h^{-s}$. The Cauchy multiplication in §8.1 of *Omega Mathematics* adds prime exponents and gives the coefficients $B(h)=\sum_{uv=h}b_ub_v$ of $M^2$. In each branch of the Hughes–Young approximate functional equation, restrict $m,n$ to $I$ and group by $(A,B)=(hm,kn)$. Every factorization of a fixed pair $(A,B)$ has the same frequency $\lambda-\log(A/B)$, while the smooth weight varies with $mn=AB/(hk)$. [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young, Proposition 2.1 and (38)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [§8.1 of *Omega Mathematics*](https://github.com/the-omega-institute/trureturing-books/blob/811235aaaf1ceb66cd91cfa864b5ac4cd21d4a25/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#def-ch08-dfinite-jets)

In the strip $|\lambda-\log(A/B)|\le1/U$, integrate over $[U,3U/2]$ and divide by $U$. If $A,B\in I$, only $h=k=1$ can occur. If $U/32<A<3U/64$ and $U/33\le B\le2U/65$, any contributing pair requires $h=2,k=1$. The original weights give $B(1)=1$ and $B(2)=2b_2=-2+O(1/\log U)$. Both branches have uniformly positive smooth weights at these points, and the cosine of the phase is positive throughout the window. Counting small divisor witnesses inside $|A-XB|\le1/128$ with the Euler–Wallis convergents gives a real part at least a constant times $(\log U/\log\log U)^2$ in the first box, and at most a negative constant times that quantity in the second. At $U=2^{20}$, a rational interval calculation finds $696$ and $16$ contributing pairs, respectively, within the full $1/U$ strip in the two boxes. Taking absolute values after grouping by the combined indices therefore cannot yield $O_\lambda(1/\log U)$. A signed estimate for the full strip requires control of cancellation between distinct pairs of combined indices. [Derivation and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245818471)

In the adjacent height slice $U/32\le B<U/16$, the negative terms occupy a short interval starting at $B/U=1/(16X)$. Take $U=Q^2$ along the convergent denominators of $X$, retaining the original phase, the same frequency band, $m,n\in I$, and all common divisors. Let $H_Q(v)$ be the two branches in this slice integrated over $[U,vU]$ and divided by $U$. Set $I_{hk}=[1/32,1/16]\cap[k/64,k/32]\cap[h/(64X),h/(32X)]$. For $h=1,2,3,4$, the convolution coefficients $B(h)$ tend to $c_h=1,-2,-2,1$, respectively, with $c_4$ coming from $2\cdot2$. Let $F$ be the centered Gaussian distribution function of variance $2$. Uniformly for $1\le v\le2$, the calculation gives (hand derivation, `ARGUED`)

$$
\frac{H_Q(v)}{L_U^2}\longrightarrow
4e^{-2}\sqrt X\sum_{\lvert I_{hk}\rvert>0}\frac{c_hc_k}{hk}
\int_{I_{hk}}\int_1^v F\!\left(\log\frac{t^2hk}{4\pi^2Xs^2}\right)\frac{\sin t}{t}\,dt\,ds .
$$

Here $s=B/U$ and $t$ is the height divided by $U$. After the unit-determinant change of basis from *Omega Mathematics* §13.3, the small-divisor conditions $hd\mid A$ and $ke\mid B$ define a sublattice of index $hkde$. Counting along shortest-vector rows, averaging the errors, and pairing small divisors with their complementary factors gives a full divisor-weight density of $1/(hk)$ in $(s,z)$ coordinates after division by $UL_U^2$, where $z=A-XB$. The branches share the Gaussian kernel, and integrating the retained phase $e^{-itz/(Xs)}$ over $|z|\le Xs$ gives $2Xs\sin(t)/t$. [*Omega Mathematics*, §13.3](https://github.com/the-omega-institute/trureturing-books/blob/ec3a1ebc4dfbfbaa1a7710bdb7e8899e05a93403/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [Hughes–Young, Proposition 2.1 and equations (40)–(41)](https://arxiv.org/pdf/0709.2345v2#page=6)

The six nonempty blocks have $h\in\{2,3,4\}$ and $k\in\{2,3\}$. Both negative blocks occupy $[1/(16X),1/16]$, and their absolute coefficients sum to $5/12$. Since $1<X<18/17$, this interval has length less than $1/288$, while the $(2,2)$ block has coefficient $1$ and length greater than $8/288$. Throughout the window, $1/2<F<1$ and $\sin(t)/t>0$. The $(2,2)$ term alone outweighs both negative terms, so the adjacent slice has a strictly positive leading coefficient for each $1<v\le2$. Doubling $(A,B)$ maps the two $(h,1)$ blocks from the lower slice to the $(2h,2)$ blocks in the adjacent slice, preserving $m,n$ and the frequency gap. At $Q=1013$, the adjacent slice contains $1127$ distinct pairs of combined indices with $1569$ decompositions (`CERT`). [Derivation and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247587952)

Varying the upper endpoint also tests for cancellation when one restricts the lower slice to coprime pairs. Take $U=Q^2$ along the convergents $P/Q$ of $X$ and keep $B<U/32$, $\gcd(A,B)=1$, and the same frequency band of width $1/U$ on either side of its center. Only $k=1$ and $h=1,2$ can occur. Write $S_Q(v)$ for the complete contribution of the two branches on this slice, with the original phase and the integral over $[U,vU]$ divided by $U$. For any closed interval $J\subset(1,2)$ with nonempty interior, one obtains (hand derivation, `ARGUED`)

$$
\liminf_{Q\to\infty}\sup_{v\in J}
\frac{|\operatorname{Re}S_Q(v)|}{L_U^2}>0.
$$

The unit determinant from *Omega Mathematics* §13.3 makes the two consecutive convergent vectors $(P,Q),(P',Q')$ an integer basis. The frequency band gives $QA-PB=O(Q)$, placing the strip inside a box of side $O(Q)$ in this basis. The product $AB$ becomes a binary form of discriminant $1$. Coprimality gives $d_2(m)d_2(n)\le d_2(AB)$. The divisor sum bound for binary forms then bounds the full integer weight of each block by $O(UL_U^2)$, Assigning point mass $d_2(m)d_2(n)/(\sqrt{AB}L_U^2)$ therefore gives a bounded total mass in each block. The normalized window contribution of the large-divisor tail in the negative block is also $O(L_U^2)$. [*Omega Mathematics*, §13.3](https://github.com/the-omega-institute/trureturing-books/blob/9b4393911ffdf26d7dab20b553e83380323d70c6/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [de la Bretèche–Browning, Theorem 1](https://doi.org/10.4064/aa125-3-6)

Set $r=mn/U^2$ and $w=U(\lambda-\log(A/B))$. At normalized time $t$, the common limiting kernel for the two branches contains $F(\log(t^2/(4\pi^2r)))\cos(tw)$, where $F$ is the centered Gaussian distribution function of variance $2$. Counting small divisors row by row shows that every weak limit of the positive block has positive mass at $r\le 1/2500$. The negative block is supported on $r\ge 1/2250$. If the window readings tend to zero along a subsequence throughout an interval of endpoints, take weak limits of the measures for the two blocks and differentiate with respect to the endpoint. Analyticity then forces the limiting reading to vanish at every $t>0$. As $t$ approaches zero, the Gaussian left tail decays more slowly at smaller $r$, and $\cos(tw)$ approaches $1$ uniformly. The positive block therefore dominates in this part of the analytic continuation. At $Q=1013$, the 23 positive-block pairs with $1/60\le B/U\le1/56$ have full integer weight 1096 and all satisfy $2500mn<U^2$ (`CERT`). Cancellation at the single endpoint $v=3/2$ and contributions outside the slice require separate estimates. [Derivation and integer calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247009707)

Including every common divisor still leaves a positive leading term in the slice $B<U/32$ (hand derivation, `ARGUED`). Take $U=Q^2$ along the actual clock difference's convergent denominators and retain the original mollifier weights, the two kernels, $m,n\in I$, $B<U/32$, and the frequency tolerance $|\lambda-\log(A/B)|\le1/U$. These restrictions permit $k=1$ and $h\in\{1,2\}$. Let $T_Q(v)$ be the resulting phase-weighted integral $U^{-1}\int_U^{vU}(\cdots)\,dt$ over all common divisors. In coordinates $s=B/U,\ z=A-XB$, the unit-determinant change of basis places the strip in an integer disk of radius $O(Q)$. It preserves the common divisor $g$, so the reduced primitive vector lies in a disk of radius $O(Q/g)$. The reduced columns are coprime. The divisor estimate for the binary form then bounds the integer weight by $O(UL_U^2d_2(g)^2/g^2)$ for $g\le Q^{1/2}$. For larger $g$, a pointwise estimate suffices. After division by $L_U^2$, the termwise absolute window mass from $g>G$ is $O((1+\log(2G))^3/G+Q^{-3/8}/L_U^2)$, uniformly in $G\ge1$ and $1\le v\le2$. [The unit determinant in *Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/4bcaf61536bde359e352567e7f464ee4d108de8f/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [de la Bretèche–Browning, Theorem 1](https://doi.org/10.4064/aa125-3-6)

To compute the density directly in the full slice, each pair of small-divisor conditions $hd\mid A,\ e\mid B$ defines a sublattice of index $hde$ in the integer basis. Counting in rows parallel to a shortest vector and using the same binary-form bound to control the frequency of short vectors gives a total counting error of $O(UL_U)$. Pairing small divisors with their complementary factors gives full divisor densities $1$ and $1/2$ in the two blocks, normalized by $UL_U^2\,ds\,dz$. Integration of the original phase over $|z|\le Xs$ gives $2Xs\sin t/t$, with $t$ denoting time divided by $U$. Multiplication by the limiting mollifier coefficients $1$ and $-2$ yields

$$
\frac{T_Q(v)}{L_U^2}\longrightarrow 4e^{-2}\sqrt X\,(J_1(v)-J_2(v)),\qquad
J_h(v)=\int_{I_h}\int_1^v
F\!\left(\log\frac{t^2h}{4\pi^2Xs^2}\right)\frac{\sin t}{t}\,dt\,ds ,
$$

where $I_1=[1/64,1/(32X)]$ and $I_2=[1/(32X),1/32]$. The bounds $1<X<18/17$ and $1/2<F<1$, together with $\sin t/t>0$ throughout the window, give $J_2(v)<J_1(v)/4$ for $v>1$. Thus this slice has a positive leading term of order $(\log U)^2$ at every fixed endpoint $1<v\le2$ after summing over all common multiples. At $Q=1013$, the full integer weights are $86864$ and $7956$ (`CERT`). Cancellation across the full strip still depends on the signed terms with $B\ge U/32$. [Density, original weights, and integer calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247451150)

The full weights of the two signs can be compared on the coprime slice (manual derivation, `ARGUED`). Let $Q$ run through the convergent denominators of $X=e^\lambda$ and set $U=Q^2$, $L_U=\log U$. Impose $B<U/32$ and $\gcd(A,B)=1$, and take all four Hughes–Young shifts equal to $1/L_U$ with $G(z)=e^{z^2}$. Only $k=1,h=1,2$ occur on this slice. The Euler–Wallis determinant in *Omega Mathematics* §13.3 expresses $(A,B)$ as an integer combination of adjacent convergent vectors. In the resulting coefficient plane the strip lies in a disk of radius $O(Q)$. For each pair of small divisors $d\mid m,e\mid n$, the divisibility conditions define a rank-two sublattice. Its point count differs from the area main term by $O(Q/\ell)$, where $\ell$ is the length of its shortest nonzero vector. If this vector is longer than the disk radius, the intersection has no lattice points and the area term satisfies the same bound. [*Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/f37bda103b6df440e9c136fb976279818059f076/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

The two entries of a short vector restrict the divisor pairs it can witness. Their product is a binary form of discriminant $1$. Dividing each vector by its common factor and applying the divisor-sum bound for binary forms controls the average of $Q/\ell$. Even after coprimality inclusion–exclusion, the total counting error is $o(UL_U^2)$. This gives the full divisor weights in both columns. In the $(s,z)=(B/U,A-XB)$ plane, normalization by $UL_U^2$ gives limiting densities $\mathfrak S$ in the positive block and $2\mathfrak S/7$ in the negative block, where $\mathfrak S=\prod_p(1-1/p)^2(1+2/p-1/p^2)$. After pairing each small divisor with its complementary factor, the region $de\le\lfloor QL_U/(\log L_U)^2\rfloor$ and its complement each carry half the corresponding density. For $Q=1013$, the negative block has $23$ pairs with total integer weight $1244$, of which $44$ lies in the complement (`CERT`). [de la Bretèche–Browning, Theorem 1](https://doi.org/10.4064/aa125-3-6) · [Summed error and integer calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247150829)

Set $s_0=1/(32X)$, $I_1=[1/64,s_0]$, and $I_2=[s_0,1/32]$, and let $F$ be the Gaussian cumulative distribution function with mean zero and variance $2$. The two branches share the limiting kernel $F(\log(t^2h/(4\pi^2 Xs^2)))$ at scaled time $t\in[1,v]$. Integrating the original phase over $|z|\le Xs$ gives $2Xs\sin(t)/t$. Let $J_h(v)$ be the integral of the Gaussian kernel times $\sin(t)/t$ over $s\in I_h$, $t\in[1,v]$. The full slice, with both branches integrated over $[U,vU]$ and divided by $U$, then has main term

$$
4e^{-2}\sqrt X\,\mathfrak S\bigl(J_1(v)-4J_2(v)/7\bigr)L_U^2 .
$$

The remainder is $o(L_U^2)$ uniformly for $1\le v\le2$. Since $1/2<F<1$, $\sin(t)/t>0$, and the negative block's $s$ interval is less than one eighth as long as the positive block's, the factor in parentheses is strictly positive at each fixed $1<v\le2$, including $v=3/2$. Transferring this scale to the fixed-radius readout requires estimates for the fourth moment outside the slice and for higher terms. [Hughes–Young, Proposition 2.1 and equations (40)–(41)](https://arxiv.org/pdf/0709.2345v2#page=6) · [Derivation of the main term and fixed-window result](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247150829)

Using a mollifier to estimate the first offset moment requires control of small values in the phase-weighted log modulus. A fixed range of depths can be treated separately. Fix the two-clock difference $\lambda=\theta_{804}-\theta_{724}$ and $a=1/L_U$, and set $H(t)=|\zeta(1/2+a+it)M(1/2+a+it)|^2$, using Baluyot's original weights with length parameter $y=U^{1/4}$. For $U\le V\le 2U$, integrate $e^{i\lambda t}\mathbf1_{H(t)<e^{-2s}/4}$ first over depths $0\le s\le 1$ and then over height. If $H_c$ is $H$ clipped to $[A,B]=[e^{-2}/4,1/4]$, the resulting signed integral $I$ equals $\int_U^V e^{i\lambda t}\tfrac12\log(B/H_c)\,dt$. This also covers $H=0$, which contributes the full unit of depth. [Baluyot, p. 17, equations (1.2.6)–(1.2.7)](https://urresearch.rochester.edu/fileDownloadForInstitutionalItem.action?itemFileId=183460&itemId=33320#page=26)

Write $H_c=(A+B)/2+(B-A)\cos u/2$ with $u\in[0,\pi]$. Taking $\cos u$ as the first-step inner product of the unit quaternion orbit in *Omega Mathematics* §5.4 gives $T_n(\cos u)=\cos(nu)$ as its $n$th reading. Set $C_n=\int_U^V e^{i\lambda t}\cos(nu(t))\,dt$ and $W=\int_U^V e^{i\lambda t}\,dt$. With $q_0=(1-e^{-1})/(1+e^{-1})$, we have $H_c/B=|1+q_0e^{iu}|^2/(1+q_0)^2$. The logarithmic series and $|C_n|\le V-U$ give the following direct derivation (`ARGUED`). [Chebyshev formula in *Omega Mathematics* §5.4](https://github.com/the-omega-institute/trureturing-books/blob/ff56d868871dc26a32772455db67e22b8358a81d/books/omega-math/en/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

$$
\begin{aligned}
I &= \log(1+q_0)W-\sum_{n=1}^{N}(-1)^{n+1}\frac{q_0^n}{n}C_n+R_N,\\
|R_N| &\le \frac{(V-U)q_0^{N+1}}{(N+1)(1-q_0)}.
\end{aligned}
$$

With $N=\lceil\log L_U/|\log q_0|\rceil$, the $W$ term and the tail are already $O_\lambda(U/L_U)$, leaving the finite weighted sum to estimate. The clipping threshold explains why this step needs new readings. Take $\phi=\lambda t/m$ and $H=B(1+\cos\phi/2)$ for even $m\ge6$. This model crosses the upper threshold $B$ only. The raw powers $H^j$ with $j<m$ have no $m$th harmonic, so their phase-weighted integrals vanish over whole periods. The derivative of the clipped logarithm has a jump of size $1/4$ at $\phi=\pi/2$. Integration by parts gives $I/(V-U)=-\cos(m\pi/2)/(4\pi m^2)+O(m^{-3})$ over whole periods. Choosing the smallest even $m>N$ with $m\ge6$ gives a normalized error of order $N^{-2}$. The finite weighted sum for the actual $\zeta M$ still requires an estimate. [Integration by parts and numerical checks](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244339442)

At $a=1/L_U$, adding a phase to the mollified second moment gives a different arithmetic reading (direct derivation, `ARGUED`). Use Baluyot's mollifier with $y=U^\theta$ and $0<\theta<4/7$. At frequency $\log(p/q)$ for coprime $p>q>1$, the total indices $m,n$ on the two sides resonate exactly when $qm=pn$. For mollifier indices $h,k$, the weight is determined by $\gcd(qh,pk)$. The Cauchy convolution from *Omega Mathematics* §8.1 records the four ways each prime can occur in $h,k$. A prime divisor on each side cancels one Mellin pole, leaving a convolution integral shared by the direct and dual terms. When $p,q$ are powers of distinct primes, this integral is a cross-correlation of positive kernels and is strictly positive.

For $p/q=3/2$ and $\theta=1/2$, use Gaussian width $\Delta=U^{1-\delta}$ for fixed $0<\delta<1/3$. Integrating over height centers in $[U,2U]$ gives an exact-resonance contribution of $cU/L_U+O(U/L_U^2)$, with $c\approx0.09277$ (`NUM`). This gives the rational-frequency leading term to subtract from the full second moment. For the primitive-arc modes, $e^\lambda$ is transcendental, leaving the off-diagonal error to be estimated. Passing from the second moment to the log-modulus integral above also requires control of the phase-weighted logarithmic error and the log modulus of the mollifier itself. [Baluyot, (1.2.6)–(1.2.7), (3.3.6)–(3.3.12), and §3.5](https://hdl.handle.net/1802/32855) · [Residue calculation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243570123) · [Transcendence for primitive-arc frequencies](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)

The rational-frequency example shows how the arithmetic weights of single-index pairs can determine the size of a twisted second moment. A nonlinear function of the amplitude can pair more indices. Take $Z(t)=\zeta(1/2+1/\log U+it)M(1/2+1/\log U+it)$ with Baluyot's original mollifier at length parameter $U^{1/4}$. Apply the exponential jet product from §8.1 of *Omega Mathematics* in the normalized circle average and write $\Phi_Z(r;U,V)=\int_U^V e^{i\lambda t}J_0(r|Z(t)|)\,dt$. The $r^2$ coefficient in the Bessel expansion measures the twisted second moment. The $r^4$ coefficient measures the twisted fourth moment. For a Dirichlet polynomial, its frequencies involve ratios of products of two indices. Separating single-index ratios cannot by itself bound $\int_1^2(r/12)e^{-r^2/24}|\Phi_Z(r;U,V)|\,dr$ by $O_\lambda(U/\log U)$. [*Omega Mathematics* §8.1](https://github.com/the-omega-institute/trureturing-books/blob/a6eb7b490095b784755b2272a6c63ddcf63d053a/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855)

Take convergents $p/q$ of $e^\lambda$, set $U=q^2/8$ and $b=1/32$, and consider the four-term Dirichlet polynomial $P(t)=b\sum_{n\in\{1,2,q,2p\}}n^{-it}$ (hand derivation, `ARGUED`). As $q$ grows, single-index log ratios stay a fixed positive distance from $\lambda$. The twisted second moment of $P$ is consequently $O_\lambda(1)$ for every right endpoint. In $|P|^4$, the product ratio $(2p\cdot1)/(2\cdot q)$ occurs four times. The adjacent-convergent bracket from the Euler–Wallis determinant gives $|\lambda-\log(p/q)|<1/q^2$, so the real part of this phase is at least $31/32$ on $[U,2U]$. The remaining log ratios stay a fixed positive distance from $\lambda$. Since $|P|\le1/8$, the Bessel series from the sixth-degree term onward contributes an error of at most one ninth of the coefficient of the near-resonant fourth-degree term, before applying its phase. For sufficiently large $q$ and every $1\le r\le2$, this gives

$$
\operatorname{Re}\Phi_P(r;U,2U)\ge \frac{r^4b^4}{32}U.
$$

Thus even with a largest index of order $\sqrt U$ and a uniformly bounded amplitude, the weighted absolute integral over these radii can be of order $U$. In this example the coefficients at the large indices are fixed at $b$. A product expansion for the actual fixed-radius reading of $\zeta M$ still requires control of the near-resonant fourth moment with its arithmetic weights, the higher terms, and the amplitude tail. [Four-term construction, numerical check, and sufficient condition](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245068745)

The actual mollified fourth moment also has near-resonant products at $m,n\asymp U$. Use the actual clock difference, $\sigma=1/2+1/\log U$, and Baluyot's original mollifier with length parameter $y=U^{1/4}$ (hand derivation, `ARGUED`). The Cauchy product in *Omega Mathematics* §8.1, with prime exponents as degrees, gives the product coefficients of $M^2$ and the divisor coefficients $d_2(m)$ of $\zeta^2$. In the Hughes–Young approximate functional equation, take all four shifts equal to $1/\log U$ and set $G(z)=e^{z^2}$. Both the direct and dual sums have frequency gap $\lambda-\log(hm/(kn))$, where $h,k$ index $M^2$. Keep only $h=k=1$, whose coefficient is $1$, and restrict to $U/64\le n\le U/32$ and $|m-Xn|\le1/128$. Stirling's formula gives a lower bound of $1/4$ for each smooth weight on this strip for sufficiently large $U$. The extra dual factor stays bounded above and away from zero. The absolute frequency gap is at most $1/(2U)$, so the real part of each term integrated on $[U,2U]$ and divided by $U$ is at least a constant times $d_2(m)d_2(n)/U$. [Baluyot, equations (1.2.6)–(1.2.7)](https://urresearch.rochester.edu/fileDownloadForInstitutionalItem.action?itemFileId=183460&itemId=33320#page=26) · [Hughes–Young, Proposition 2.1 and equations (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [*Omega Mathematics*, §8.1](https://github.com/the-omega-institute/trureturing-books/blob/f0c5841b0d89ea10c21981931ff14cbc4a498e83/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#def-ch08-dfinite-jets)

Use the Euler–Wallis determinant as above and choose the last convergent $p/q$ with $q\le\sqrt U$. To count pairs with $d\mid n$ and $e\mid m$, write $n=dj$ and split the orbit of $Xdj/e$ modulo one into blocks of the period of the rational step $pd/(qe)$. For $1\le d,e\le\lfloor q^{1/4}\rfloor$, the strip contains at least a constant times $U/(de)$ pairs meeting these divisibility conditions. Sum over $d,e$ and apply the logarithmic linear-form bound above to get $\log q\gg_\lambda\log U/\log\log U$. Thus in the band $|\lambda-\log(hm/(kn))|\le1/U$, summing the absolute values of the individual $(h,k,m,n)$ window integrals gives normalized mass $\gg_\lambda(\log U/\log\log U)^2$ in each sum. At $U=2^{20}$, a rational interval check gives $256$ pairs in the stated $h=k=1$ strip, with total divisor weight $1347$ when restricted to $d,e\le5$. [Strip count, analytic weights, and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245385715)

If both total indices $A=hm,B=kn$ are at most $U^{1-\delta}$ for fixed $0<\delta<1$, the normalized termwise absolute mass in the same band is $O_{\lambda,\delta,J}((\log U)^{-J})$ in each sum for every fixed $J>0$. This uses the divisor weight bound $d_4(A)d_4(B)/\sqrt{AB}$ and the decomposition by the integer difference $qA-pB$, now using the last convergent with $q\le2\lfloor U^{1-\delta}\rfloor$. A normalized $O_\lambda(1/\log U)$ bound at the height scale still calls for an estimate of the signed fourth moment, in particular the strip sum with the arithmetic weights grouped by $A,B$ and the complex phase retained. [Bounds for small indices and derivation for both sums](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245385715)

In the actual mollified fourth moment, the frequency strip can contain several common multiples of a single reduced ratio. Set $a=1/L_U$, $\sigma=1/2+a$, and $y=U^{1/4}$. Fix the truncation allowance in Baluyot's original mollifier and multiply each of the direct and dual Hughes–Young branches by $|M|^4$, and restrict to $m,n\in I=[U/64,U/32)$ and $|\lambda-\log(A/B)|\le1/U$, where $A=hm$, $B=kn$ and $h,k$ are indices of $M^2$ with Baluyot's original weights. The reduced-denominator formula in *Omega Mathematics* §13.3 gives $(A,B)=(gp,gq)$ with $g=\gcd(A,B)$. All common multiples share the frequency mismatch $\lambda-\log(p/q)$. For every fixed $J>0$, in each branch the sum of the absolute values of the individual window integrals, divided by $U$, is $O(L_U^{-J})$ over $q\le U/L_U^{174+3J}$. The estimate is uniform for $U\le V\le2U$ and includes every common multiple in the original truncation (hand derivation, `ARGUED`). [Baluyot, printed p. 17, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young, Proposition 2.1 and (37)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [*Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/b3517680495c854f2cb34aa68953c449ae39c07f/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den)

The original coefficients have absolute value at most $1$, and the smooth kernels of both branches are uniformly bounded on $I\times I$. Write $d_k$ for the ordered $k$-factor divisor function. Convolution bounds the normalized absolute weight at $(A,B)$ by $C d_4(A)d_4(B)/\sqrt{AB}$. Summing over common multiples with $d_4(gp)\le d_4(g)d_4(p)$, $d_4(g)^2\le d_{16}(g)$, and the polynomial upper bound on $g$ gives at most $C L_U^{16}d_4(p)d_4(q)/q$ per reduced ratio. For $Q\le q<2Q$, distinct reduced ratios are separated by at least $1/(4Q^2)$, so the strip contains $O_\lambda(1+Q^2/U)$ of them. If $Q=o(U)$, fixing either coordinate confines the other to an interval of length $O_\lambda(Q/U)$. Each column therefore has distinct entries. The bound $d_4^3\le d_{64}$ and 63 harmonic sums give a third moment of $O(Q(1+\log Q)^{63})$ in each column. Hölder's inequality gives $O(L_U^{58}[Q^{-1/3}+(Q/U)^{1/3}])$ for the absolute weight of the block. [Derivation and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246075767)

In the large-denominator part of the strip, first consider the primitive points with $B<U/32$, so $\gcd(A,B)=1$. Write $X=e^\lambda$. Since $1.057<X<1.058$, the only mollifier indices for sufficiently large $U$ are $k=1$ and $h=1$ or $2$. In each column retain the small-divisor weight $\tau_D(n)=\sum_{d\mid n,\ d\le D}1$. Set $D=\lfloor R^{1/32}\rfloor$, where $R$ is the smaller of the last convergent denominator of $X$ at most $\sqrt U$ and the least reduced denominator in $|p/q-X|\le16/U$. Use the former alone if the strip is empty. Waldschmidt's logarithmic-form estimate gives $\log D\gg_\lambda L_U/\log L_U$. The Euler–Wallis determinant in *Omega Math* §13.3 makes the convergent numerator and denominator coprime, so the rational slope gives a uniform grid of residues in each period. Applying this grid to rectangles in $s=B/U$, $z=A-XB$ and using Möbius inversion to select primitive points gives the small-divisor density (hand derivation, `ARGUED`). [*Omega Math* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/b80edf515419f45a57e0d93656267a5fd2f15545/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

For coprime moduli $hd,e$, the conditions $hd\mid A$ and $e\mid B$ give primitive points with density $(hde\,\zeta(2))^{-1}\prod_{p\mid hde}p/(p+1)$ in the scaled strip. Moduli with a common factor give density zero. After summing over $d,e\le D$, the leading density for $h=2$ carries the factor $1/h$ and a further factor $4/7$ because the numerator is forced to be even. Write $c_h$ for the coefficients of $M^2$ with Baluyot's original mollifier. Then $c_1=1$ and $c_2\to-2$. The frequency strip becomes $|z|\le Xs$ in the limit. Integrating the phase over $z$ gives $2Xs\sin t/t$, with $t$ denoting height divided by $U$. The two Hughes–Young terms share the limiting kernel $F(x)=\tfrac12\operatorname{erfc}(-x/2)$. After normalization by $U^{-1}$, the divisor-truncated sum divided by $(\log D)^2$ thus tends to a positive constant times $J_1-(4/7)J_2$, where

$$
J_h=\int_{I_h}\int_1^{V/U}
F\!\left(\log\frac{t^2 h}{4\pi^2 Xs^2}\right)\frac{\sin t}{t}\,dt\,ds,\qquad
I_1=[1/64,1/(32X)],\quad I_2=[1/(32X),1/32].
$$

For fixed $1<V/U\le2$, we have $\sin t/t>0$ and $1/2<F<1$, so $J_2/J_1\le4(X-1)/(2-X)<1/4$. The first negative mollifier coefficient leaves a positive small-divisor leading term. To reach $O(1/L_U)$ for the full divisor weight on the same primitive strip, the signed sum of terms with a divisor above $D$ in at least one column must cancel this term of order $(\log D)^2$. That correlation remains to be estimated. [Hughes–Young, Proposition 2.1 and equations (40)–(41)](https://arxiv.org/pdf/0709.2345v2#page=6) · [Phase-weighted density and integer calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246538413)

Waldschmidt's lower bound for linear forms in logarithms forces $\log q\gg_\lambda L_U/\log L_U$ for ratios in the strip. Summing the block bounds over dyadic scales up to $U/L_U^{174+3J}$ gives the stated saving. At $U=2^{20}$, the ratio $1071/1013$ has 14 common multiples in $I	imes I$, all with both product indices above $1024$. At the same height, the strip with $2^{14}\le q<2^{15}$ contains 492 reduced ratios, with 492 distinct numerators and 492 distinct denominators (`CERT`). For $J=1$, the signed fourth-moment estimate on this height block reduces to the correlation sum over $q>U/L_U^{177}$, where cancellation among the original mollifier coefficients remains to be controlled. [Waldschmidt, Theorem 1.1](https://doi.org/10.1017/S1446788700021443) · [Integer calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246075767)

Repeated ratios in the fourth moment at the same primitive-arc frequency can also be controlled collectively (hand derivation, `ARGUED`). Set $a=1/\log U$, $\sigma=1/2+a$, and $y=U^{1/4}$. Write Baluyot's original mollifier as $M(s)=\sum_j b_j j^{-s}$ and fix its truncation exponent allowance. Restrict both Hughes–Young branches to $m,n\in I=[U/64,U/32)$, with combined indices $(A,B)=(hm,kn)$, where $h,k$ come from $M^2$. In the strip $|\lambda-\log(A/B)|\le1/U$, apply the reduced-denominator formula in §13.3 of *Omega Mathematics* to write $(A,B)=(gp,gq)$ with $g=\gcd(A,B)$. All multiples of $p/q$ have the same frequency gap. For every fixed $0<\delta<1$ and $J>0$, the termwise absolute window mass from $q\le U^{1-\delta}$ in each branch, divided by $U$, is $O_{\lambda,\delta,J}((\log U)^{-J})$, uniformly for $U\le V\le2U$. [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young, Proposition 2.1 and (38)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [§13.3 of *Omega Mathematics*](https://github.com/the-omega-institute/trureturing-books/blob/23030afea595ec400b01411b89dea01d23639d21/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den)

The original weights satisfy $|b_j|\le1$. Write $d_k(N)$ for the number of ordered factorizations of $N$ into $k$ factors. The uniform kernel bounds on $I\times I$ and convolution in each column give a majorant $C d_4(A)d_4(B)/\sqrt{AB}$ for the normalized absolute weight. Summing over the common factor $g$, use $d_4(pg)\le d_4(p)d_4(g)$, $d_4(g)^2\le d_{16}(g)$, and the polynomial upper bound on $g$. Each reduced ratio thus has absolute weight $O_\eta((\log U)^{16}q^{-1+\eta})$. The nonzero cross-determinant of distinct reduced fractions bounds their spacing, so the strip contains $O_\lambda(1+Q^2/U)$ ratios with denominators in $[Q,2Q)$. Waldschmidt's bound also forces $\log q\gg_\lambda\log U/\log\log U$. Taking $\eta=\delta/2$ and summing over dyadic intervals yields the arbitrary logarithmic saving. For example, at $U=2^{20}$, the sole reduced ratio in the strip with $q\le1024$ is $1071/1013$. It has $14$ multiples in $I\times I$ with total two-column divisor weight $5768$ (rational interval certificate, `CERT`). Both combined indices of all $14$ pairs exceed $1024$. The signed strip estimate of the fourth moment can therefore focus on $q>U^{1-\delta}$, where the shifted-divisor correlations remain to be controlled. [Derivation and reproducible check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245950527)

Opposite-sign contributions persist in the fourth-moment expansion with the actual mollifier even when the product ratios are reduced fractions (hand derivation, `ARGUED`). Write $L=\log U$, $a=1/L$, and $X=e^\lambda$. Use the four equal shifts $a$ and $G(z)=e^{z^2}$ in the Hughes–Young approximate functional equation, with Baluyot's original weights as above. Restrict both branches to $m,n\in I=[U/64,U/32)$, write $h,k$ for the indices of the squared mollifier, and set $A=hm,B=kn$. Within the strip $|\lambda-\log(A/B)|\le1/U$, $\gcd(A,B)=1$, each branch still has two blocks with opposite real signs. Normalize the window by $U^{-1}\int_U^{3U/2}$. In the positive block take $B\in[U/64,U/48]$ and $|A-XB|\le1/128$, so only $(h,k)=(1,1)$ is possible. In the negative block take $B\in[U/33,2U/65]$, $|A-XB|\le1/128$, and $2\mid A$, so only $(h,k)=(2,1)$ is possible. The corresponding mollifier coefficients are $1$ and $2b_2<0$, with $|b_2|\gg1$. The original Mellin kernels are uniformly positive in both blocks, and $\cos((\lambda-\log(A/B))t)\ge\cos(3/2)>0$. Thus the absolute normalized real part at each lattice point is at least a constant times $d_2(A/h)d_2(B)/U$, where $d_2$ is the divisor function. [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young, Proposition 2.1 and (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6)

The coprimality condition $\gcd(A,B)=1$ leaves large divisor weights in both blocks. The reduced-denominator formula of *Omega Mathematics* §13.3 gives $q=B/\gcd(A,B)$, and the unit determinant supplies the coprime periods of the continued-fraction grids. To count points with $d\mid B,he\mid A$, write $J_U$ for the corresponding interval for $B$. First count with convergent grids, then remove common factors by Möbius inversion. With $\kappa=1/128$, the main term in the count of coprime points for small divisors $d,e\le K$ is

$$
2\kappa |J_U|\sum_{g\ge1}
\frac{\mu(g)}{\operatorname{lcm}(d,g)\operatorname{lcm}(he,g)}.
$$

When $\gcd(d,he)=1$, the series in the main term is $(dhe)^{-1}\prod_{p\mid dhe}(1-1/p)\prod_{p\nmid dhe}(1-1/p^2)$. Otherwise it is zero. A lower bound for a linear form in logarithms of the algebraic numbers defining the actual frequency gives $q\ge\exp(c_\lambda L/\log L)$ in the strip. Combining this with the integer cross-product spacing of distinct reduced fractions permits a choice of $K$ with $\log K\gg L/\log L$ for which the sum of all small-divisor counting errors is $o(U)$. Summing the main terms gives a divisor-weight lower bound of $\gg U(L/\log L)^2$ in each block. Thus even in the coprime layer ($q=B\ge U/64$, beyond every fixed cutoff $U/L^C$ with $C>0$ for sufficiently large $U$), each branch has two opposite-sign blocks whose absolute normalized real parts are each $\gg_\lambda(L/\log L)^2$. At $U=2^{20}$ the two narrow strips contain $54$ and $2$ coprime points, with integer divisor weights $3364$ and $36$ (rational interval computation). Bounding the signed sum over the entire coprime strip still requires cancellation across total indices. [*Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/802355fa8a55c45c768fb095fc7f9962a6c15603/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den) · [Waldschmidt, Theorem 1.1](https://doi.org/10.1017/S1446788700021443) · [Coprime counts, analytic weight lower bound, and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246224084)

In the coprime part of the remaining strip, the direct and dual terms can share a common kernel (hand derivation, `ARGUED`). Fix the actual clock difference $\lambda$ and set $L=\log U$ and $a=1/L$. Keep Baluyot's original weights and take four equal shifts $a$ and $G(z)=e^{z^2}$ in the Hughes–Young formula. Restrict $m,n$ to $[U/64,U/32)$ and write $A=hm$ and $B=kn$, where $h,k$ index the squared mollifier. Retain only pairs with $\gcd(A,B)=1$ and $|\lambda-\log(A/B)|\le1/U$. On $U\le t\le2U$, the variable $x=\log((t/2\pi)^2/(mn))$ lies between $3$ and $7$. After factoring out the shared $(t/2\pi)^{-2a}$, Stirling's approximation gives the common Gaussian cumulative kernel $F(x)=\pi^{-1/2}\int_{-x/2}^\infty e^{-v^2}\,dv$. The two remaining exponential factors are $e^{ax}$ and $e^{-ax}$, so their sum gives $2F(x)\cosh(ax)$ with a kernel error of $O(U^{-1})$. The formal exponential jets in §8.1 of *Omega Mathematics* give the even coefficients. The real evaluation and the remainder are estimated separately. [*Omega Mathematics* §8.1](https://github.com/the-omega-institute/trureturing-books/blob/4fa3aac7335d639b9cfe49982154925f972ca26b/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [Hughes–Young, Proposition 2.1 and (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6)

At fixed total-index scale $B\le CU$ with $C\ge1/48$, replacing $\cosh(ax)$ by $1+(ax)^2/2$ gives error $O_{\lambda,C}(1/L)$. Integrate with $U^{-1}\int_U^V$ and combine all decompositions giving the same $(A,B)$ before summing the absolute errors over pairs. The bound is uniform for $U\le V\le2U$. Here $h,k$ are bounded. For fixed $h,k$, each row and column contains a bounded number of near-resonant points. Cauchy–Schwarz and the divisor square sum bound the normalized absolute weight by $O_{\lambda,C}(L^3)$. The remainder is $O(L^{-4})$. Keeping only the constant term $1$ instead gives absolute error at least a constant times $(\log L)^{-2}$ at $V=3U/2$. On $U/64\le B\le U/48$ and $|A-e^\lambda B|\le1/128$, the only decomposition has $h=k=1$ and the real part of the phase is positive. The normalized divisor weight of the coprime points is at least a constant times $(L/\log L)^2$, and $\cosh(ax)-1$ is uniformly bounded below by a constant times $L^{-2}$. [Coprime block count](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246224084)

On a fixed height slice, we can also determine the sign after summing every factorization. For the actual two-clock gap, take $X=e^\lambda$ and let $U=Q^2$ along its convergent denominators. Keep the original phase, every common divisor, both branches, $m,n\in I$, and the $1/U$ frequency band. Restrict $B$ to $U/16\le B<U/8$. Write $H_Q(v)$ for the contribution of this slice over $[U,vU]$ divided by $U$. Set $s=B/U$, $z=A-XB$, and $I_{hk}=[1/16,1/8]\cap[k/64,k/32]\cap[h/(64X),h/(32X)]$. In the unit-determinant integer basis of *Omega Mathematics* §13.3, the conditions $hd\mid A$ and $ke\mid B$ define a sublattice of index $hkde$. Counting in rows parallel to a shortest vector, averaging the errors using the divisor sum bound for binary forms, and pairing small divisors with their complementary factors gives the full divisor-weight density $ds\,dz/(hk)$ after normalization by $UL_U^2$. The branches share the Gaussian kernel, and integrating the phase over $|z|\le Xs$ gives $2Xs\sin(t)/t$. Uniformly for $1\le v\le2$, this yields (hand derivation, `ARGUED`)

$$
\frac{H_Q(v)}{L_U^2}\longrightarrow
4e^{-2}\sqrt X\sum_{h=3}^{8}\sum_{k=3}^{7}\frac{c_hc_k}{hk}
\int_{I_{hk}}\int_1^v F\!\left(\log\frac{t^2hk}{4\pi^2Xs^2}\right)\frac{\sin t}{t}\,dt\,ds .
$$

Here $t$ is the height divided by $U$, and $c_h=(\mu*\mu)(h)$ is the fixed-index limit from the original mollifier. The coefficients $c_3,\ldots,c_8$ are $-2,1,-2,4,-2,0$. Bracketing the interval endpoints with $1057/1000<X<529/500$ shows that the positive coefficients times their interval lengths sum to more than $3/50$. The corresponding absolute sum for the negative coefficients is less than $49/1000$. Since $mn/U^2\le 1/1024$, throughout the window $F>19/20$. The limit is therefore at least $(4e^{-2}\sqrt X/125)\int_1^v\sin(t)/t\,dt$ and is strictly positive for every $v>1$. At $Q=1013$, rational enumeration gives $3509$ distinct pairs of combined indices and $6087$ geometrically admissible factorizations (`CERT`, including factorizations with zero coefficient). Estimating the full fourth moment still requires bounds for higher slices, the other scales of $m,n$, and terms outside the frequency band. [Derivation and rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247723451)

With the restriction $B\le CU$ removed, the exponential decay of Baluyot's weights bounds the normalized absolute weight of the entire strip by $O_\lambda(U^{1/2}L^4)$. Keeping terms through degree $2\lceil L/\log L\rceil$ then gives a kernel replacement error of $O_\lambda(U^{-1/2}L^4)$. This reduces the two kernels to finitely many signed arithmetic sums weighted by even powers. The signed near-resonant sum over the entire coprime strip remains to be estimated. [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Truncation bounds and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246377558)

Opposite-sign contributions persist in the fourth-moment expansion with the actual mollifier even when the product ratios are reduced fractions (hand derivation, `ARGUED`). Write $L=\log U$, $a=1/L$, and $X=e^\lambda$. Use the four equal shifts $a$ and $G(z)=e^{z^2}$ in the Hughes–Young approximate functional equation, with Baluyot's original weights as above. Restrict both branches to $m,n\in I=[U/64,U/32)$, write $h,k$ for the indices of the squared mollifier, and set $A=hm,B=kn$. Within the strip $|\lambda-\log(A/B)|\le1/U$, $\gcd(A,B)=1$, each branch still has two blocks with opposite real signs. Normalize the window by $U^{-1}\int_U^{3U/2}$. In the positive block take $B\in[U/64,U/48]$ and $|A-XB|\le1/128$, so only $(h,k)=(1,1)$ is possible. In the negative block take $B\in[U/33,2U/65]$, $|A-XB|\le1/128$, and $2\mid A$, so only $(h,k)=(2,1)$ is possible. The corresponding mollifier coefficients are $1$ and $2b_2<0$, with $|b_2|\gg1$. The original Mellin kernels are uniformly positive in both blocks, and $\cos((\lambda-\log(A/B))t)\ge\cos(3/2)>0$. Thus the absolute normalized real part at each lattice point is at least a constant times $d_2(A/h)d_2(B)/U$, where $d_2$ is the divisor function. [Baluyot, (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young, Proposition 2.1 and (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6)

The coprimality condition $\gcd(A,B)=1$ leaves large divisor weights in both blocks. The reduced-denominator formula of *Omega Mathematics* §13.3 gives $q=B/\gcd(A,B)$, and the unit determinant supplies the coprime periods of the continued-fraction grids. To count points with $d\mid B,he\mid A$, write $J_U$ for the corresponding interval for $B$. First count with convergent grids, then remove common factors by Möbius inversion. With $\kappa=1/128$, the main term in the count of coprime points for small divisors $d,e\le K$ is

$$
2\kappa |J_U|\sum_{g\ge1}
\frac{\mu(g)}{\operatorname{lcm}(d,g)\operatorname{lcm}(he,g)}.
$$

When $\gcd(d,he)=1$, the series in the main term is $(dhe)^{-1}\prod_{p\mid dhe}(1-1/p)\prod_{p\nmid dhe}(1-1/p^2)$. Otherwise it is zero. A lower bound for a linear form in logarithms of the algebraic numbers defining the actual frequency gives $q\ge\exp(c_\lambda L/\log L)$ in the strip. Combining this with the integer cross-product spacing of distinct reduced fractions permits a choice of $K$ with $\log K\gg L/\log L$ for which the sum of all small-divisor counting errors is $o(U)$. Summing the main terms gives a divisor-weight lower bound of $\gg U(L/\log L)^2$ in each block. Thus even in the coprime layer ($q=B\ge U/64$, beyond every fixed cutoff $U/L^C$ with $C>0$ for sufficiently large $U$), each branch has two opposite-sign blocks whose absolute normalized real parts are each $\gg_\lambda(L/\log L)^2$. At $U=2^{20}$ the two narrow strips contain $54$ and $2$ coprime points, with integer divisor weights $3364$ and $36$ (rational interval computation). Bounding the signed sum over the entire coprime strip still requires cancellation across total indices. [*Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/802355fa8a55c45c768fb095fc7f9962a6c15603/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den) · [Waldschmidt, Theorem 1.1](https://doi.org/10.1017/S1446788700021443) · [Coprime counts, analytic weight lower bound, and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246224084)

Restricting the remaining strip to coprime pairs with $B<U/32$ locates the cancellation problem by the product of the two divisors. Here $X=e^\lambda$ lies between $1.057$ and $1.058$, so only $k=1$ and $h=1,2$ occur for sufficiently large $U$. Pair each divisor $d$ of $m$ with $m/d$, and do the same for $n$. Each pair $d\mid m,\ e\mid n$ with $d\le\sqrt m,\ e\le\sqrt n$ then has weight four, with corrections for repeated divisors at squares. Fixing either index leaves a bounded number of choices for the other, so the normalized square correction is $O_\epsilon(U^{-1/2+\epsilon})$.

Take $U=Q^2$ along the convergent denominators $Q$ of $X$. Fix $0<\kappa<1/2$ and $1<v=V/U\le2$, and let $S_{\le}$ be the phased contribution of the two branches from $de\le U^\kappa$, with the factor of four. The Euler–Wallis unit determinant turns the rational orbit for each pair of moduli into a uniform grid. For the last partial period, counting just the grid hits in the strip gives a modulus-uniform error of $O(\sqrt U)$. Along these heights the error still permits summation over $de\le U^\kappa$ and Möbius inversion for coprimality. The harmonic sum $\sum_{de\le U^\kappa}1/(de)$ has leading term $\kappa^2 L_U^2/2$. With $s=B/U$, both branches share the leading Mellin kernel $F(x)=\tfrac12\operatorname{erfc}(-x/2)$, and the phase integral across the strip produces $\sin t/t$. Thus $S_{\le}/L_U^2$ tends to $2\kappa^2\mathcal C(v)>0$ (hand derivation, `ARGUED`), where

$$
\begin{aligned}
\mathcal C(v)&=4e^{-2}\sqrt X
  \prod_p\frac{(p-1)^2(p^2+2p-1)}{p^4}
  \left(J_1(v)-\frac47J_2(v)\right),\\
J_h(v)&=\int_{\mathcal I_h}\int_1^v
 F\!\left(\log\frac{t^2h}{4\pi^2 Xs^2}\right)\frac{\sin t}{t}\,dt\,ds,\\
\mathcal I_1&=[1/64,1/(32X)],\qquad \mathcal I_2=[1/(32X),1/32].
\end{aligned}
$$

The sign change in the second block comes from the coefficient $B(2)\to-2$ of $M^2$. The factor $4/7$ adjusts the density for the prime $2$ already being fixed in the numerator column. The bounds $1/2<F<1$ and $\sin t/t>0$ give $J_2/J_1\le4(X-1)/(2-X)<1/4$. If the full normalized sum on this coprime slice is $O(1/L_U)$, the signed contribution from $de>U^\kappa$ must cancel the positive leading term on the $L_U^2$ scale. At $Q=1013$ with the cutoff $\lfloor U^{1/4}\rfloor=31$, the two integer weights before multiplication by four are $2539$ and $141$ (`CERT`). The remaining divisor correlation is thus confined to products above any fixed power just below the square-root scale. Cancellation in the full strip and the fixed-radius readout still require further control. [Euler–Wallis determinant in *Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/da6d71273c76ad16969810f4dc907a4c55af2105/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [Lattice density, the two kernels, and integer replay](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246712078)

On the coprime slice with $B<U/32$, the product of a divisor pair gives a further scale for splitting the signed sum. This slice permits only $k=1$ and $h=1,2$. Take $U=Q^2$, where $P/Q$ is a convergent of $X=e^\lambda$. Pair each divisor of $m$ or $n$ with its complementary factor. Each pair with $d\le\sqrt m$ and $e\le\sqrt n$ then counts four times, with a correction for repeated square-root divisors. The unit determinant from §13.3 of *Omega Mathematics* lets us arrange the lattice points in rows of constant integer difference $QA-PB$. When the divisibility moduli in both columns contain a common factor $g$, the number of rows and the arithmetic progression within each row give a uniform box-counting error of $O(1+Q/g)$. The factor $1/g$ adds only a harmonic sum to the coprimality inclusion-exclusion error. [Euler–Wallis determinant in *Omega Mathematics*, §13.3](https://github.com/the-omega-institute/trureturing-books/blob/a73eeb26b3a3725c796f85251f91682e829951f1/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

Set $T=\lfloor QL_U/(\log L_U)^2\rfloor$ and retain $de\le T$ with the original mollifier coefficients and phases in both branches. Let $S_{\le T}$ be this contribution on the fixed window $[U,vU]$, normalized by $U$, with $1<v\le2$. Counting by rows, bounding the inclusion-exclusion tail by divisor moments, and using the harmonic main term $\tfrac12(\log T)^2$ give the following hand derivation (`ARGUED`).

$$
\frac{S_{\le T}}{L_U^2}\longrightarrow
2e^{-2}\sqrt X\,\mathfrak S\bigl(J_1(v)-\tfrac47 J_2(v)\bigr)>0,\qquad
\mathfrak S=\prod_p\frac{(p-1)^2(p^2+2p-1)}{p^4}.
$$

With $s=B/U$, $J_h$ integrates the common Gaussian Mellin kernel $\tfrac12\operatorname{erfc}(-\tfrac12\log(t^2h/(4\pi^2 Xs^2)))$ against the strip phase factor $\sin t/t$. The time variable $t$ runs from $1$ to $v$, and the two blocks use $s\in[1/64,1/(32X)]$ and $s\in[1/(32X),1/32]$, respectively. The second block takes its sign from $B(2)\to-2$, with $4/7$ coming from the coprimality density correction at $2$ in the numerator column. The two lengths and the kernel bounds give $J_2/J_1<1/4$. If the full normalized sum on the coprime slice is $o(L_U^2)$, the remaining products $de>T$ must cancel this positive main term on the $L_U^2$ scale. For $Q=1013$, the range $Q<de\le2Q$ contains $267$ and $13$ unit-weight divisor pairs in the two blocks (`CERT`). The fourth moment outside this slice and the fixed-radius readout require further estimates. [Row count, mollifier weights, and integer check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246855322)

At $a=1/L_U$, take $M$ to be the Baluyot mollifier with length parameter $U^{1/4}$ and set $Z(t)=\zeta(1/2+a+it)M(1/2+a+it)$. Estimating the first moment through $Z$ requires passing from the modulated mean square to the log modulus at the same frequency. Taking a logarithm can create a component at that frequency even when the amplitude stays well away from zero (hand derivation, `ARGUED`). Set $\lambda=\theta_{804}-\theta_{724}$. In a periodic model, take the squared amplitude $H_K(t)=1-g(\lambda t)$, with $g(\phi)=(\cos 2\phi+\cos((2K+1)\phi))/8$ and a fixed integer $K\ge1$. These two harmonics are the Chebyshev readings $T_j(\cos\phi)$ from §5.4 of *Omega Mathematics*. The squared amplitude lies in $[3/4,5/4]$ and has period mean $1$. Combining frequencies $2$ and $2K+1$ to obtain the fundamental takes at least $K+1$ factors, so the first $K$ positive integer powers of $H_K$ all have zero coefficient there. The logarithmic series produces a contribution starting with $g^{K+1}$. The contributions at that frequency all have the same sign, so the integral of $e^{i\lambda t}\tfrac12(\log H_K-H_K+1)$ over $[U,2U]$ has a nonzero leading term proportional to $U$. [Chebyshev closed form in §5.4 of *Omega Mathematics*](https://github.com/the-omega-institute/trureturing-books/blob/bf8b92778338ee67bd16929fecca9a70090cd4c9/books/omega-math/en/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence) · [Periodic construction and exact calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244028521)

For the actual $Z$, the logarithmic singularities at isolated zeros are integrable. Floor $\log|Z|$ at $\log(1/2)$. The original integral minus the floored integral is exactly

$$
-\int_0^\infty\left(\int_U^V e^{i\lambda t}\mathbf1_{\{|Z(t)|<e^{-s}/2\}}\,dt\right)ds .
$$

The inner integral reads the phase on a small-value set. If it is $O((U/L_U)(1+s)^{-1-\eta})$ for some fixed $\eta>0$, uniformly in $U\le V\le2U$, the tail contributes $O(U/L_U)$. The periodic model shows that the linearization error for the floored logarithm needs a separate estimate even when the small-value contribution vanishes. To recover the first moment of the offsets above, one must also bound the mollifier's own log modulus at the same frequency. [Lower-tail identity and sufficient bounds for the floored term](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244028521)

Removing small reduced denominators still leaves multiples with small common factors. Fix $\gcd(A,B)=2$ and $B<U/32$, and take $U=Q^2$ along the convergent denominators $Q$ of $X=e^\lambda$. In the same frequency strip with $m,n\in[U/64,U/32)$, only $k=1$ and $h=1,2$ occur. Writing $(A,B)=2(A_0,B_0)$ preserves the frequency mismatch and reduces the counting area by a factor of four. The Euler–Wallis determinant in §13.3 of *Omega Mathematics* allows us to use consecutive convergents as an integer basis for $(A_0,B_0)$, preserving coprimality and expressing divisibility as congruences. The two small-divisor lattices come from $(m,n)=(2A_0,2B_0)$ and $(A_0,2B_0)$, respectively. Averaging the counting errors by the shortest vector of each lattice lets us keep the full divisor weights (hand derivation, `ARGUED`). [*Omega Mathematics* §13.3](https://github.com/the-omega-institute/trureturing-books/blob/cc7adb06b/books/omega-math/en/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [Lattice count and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247319635)

Write $\mathfrak S=\prod_p(1-1/p)^2(1+2/p-1/p^2)$ for the coprime divisor density. In reduced coordinates the odd-prime factors agree. At $2$, the smaller valuation of the two columns must be zero. Summing the divisor weights over these valuations gives factors of $20/7$ and $12/7$ relative to the coprime baseline for the positive and negative blocks, respectively. Including the area factor gives densities of $5\mathfrak S/7$ and $3\mathfrak S/7$ in the original coordinates $(s,z)=(B/U,A-XB)$ after normalization by $U L_U^2$. At $Q=1013$, for example, the two blocks contain $105$ and $17$ pairs with integer divisor weight sums of $15592$ and $1504$, respectively (rational interval calculation, `CERT`). [Local densities and integer calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247319635)

Set $I_1=[1/64,1/(32X)]$ and $I_2=[1/(32X),1/32]$. Let $J_h$ be the integral of the common kernel $F(\log(t^2 h/(4\pi^2Xs^2)))$ times $\sin(t)/t$ over $s\in I_h$ and dimensionless time $1\le t\le3/2$. The factor $\sin(t)/t$ comes from integrating the original phase over the symmetric strip $|z|\le Xs$. With $B(1)=1$ and $B(2)\to-2$, the sum of the two branches integrated over the window and divided by $U$ has leading term

$$
4e^{-2}\sqrt X\,\mathfrak S\left(\frac57 J_1-\frac67 J_2\right)L_U^2,
$$

with error $o(L_U^2)$. The actual clock difference gives $|I_2|/|I_1|<1/8$, and $1/2<F<1$ gives $J_2/J_1<1/4$. The leading term is strictly positive. The full strip still requires the signed contributions from the other common factors and from $B\ge U/32$. [Fixed-window derivation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247319635)

The first moment can be of order $U\log L_U/L_U$ even when the quadratic moment is small in every right-closed window (synthetic spectrum, `ARGUED`). Set $P=2\pi/\lambda$, $t_j=jP$, and $d_j=4\log\log t_j/\log t_j$. Start at an index beyond which $d_j<1/2$, so the two points with offsets $\pm d_j$ at each endpoint lie inside the critical strip. At $t_j-P/2$, where the phase is opposite, place two pairs with offsets $\pm d_j/\sqrt{2}$. The quadratic moment of a full period vanishes exactly. Its first moment is $(1-\sqrt{2})d_j+a$ whenever both positive offsets exceed $a$. Only the incomplete periods contribute to the quadratic moment in a dyadic window, while $M_{1/L_U}(U,2U)\sim-4(\sqrt{2}-1)U\log L_U/(P L_U)$. Bandlimited compensation for these off-line points also preserves the smooth count, Selberg-type density, the weighted sharp-cutoff leading term at the chosen frequency, and the smoothed explicit-formula readings in a fixed band free of prime-power frequencies. [Construction and numerical checks](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240412364)

The next target can be tested directly by parameterizing the threshold as $a_\kappa=\kappa\log L_U/L_U$. For each fixed $0<\kappa<2\sqrt{2}$ and all sufficiently large $U$, both right-side offsets in the dyadic window exceed $a_\kappa$, and one complete period contributes
$$
(d_j-a_\kappa)-2(d_j/\sqrt{2}-a_\kappa)
=\bigl[\kappa-4(\sqrt{2}-1)+o(1)\bigr]\frac{\log L_U}{L_U}.
$$
At $\kappa=2$ this gives
$$
M_{a_2}(U,2U)=\frac{2-4(\sqrt{2}-1)+o(1)}{P}\frac{U\log L_U}{L_U},
\qquad 2-4(\sqrt{2}-1)=0.3431457505\ldots.
$$
The complete-period quadratic moment remains $d_j^2-2(d_j/\sqrt{2})^2=0$, so only the two boundary periods can contribute to a right-closed dyadic window, with total size $O((\log L_U/L_U)^2)$. Thus the counting, Selberg-type density with exponent $1/4$, sampling in a fixed band free of prime-power frequencies, and weighted endpoint compensation still allow a first moment of order $U\log\log U/\log U$ at $a_2$. For the actual zeta zeros, Jutila’s density bound with exponent $3/4$ gives $|M_a(U,V)|\ll U\exp(-3aL_U/4)$ by integrating the absolute zero count above $a$. This already gives $O(U/L_U^{3/2})$ at $a_2$. At $a=1/L_U$, the same argument gives $O(U)$. [Zero density, Theorem 2.4](https://arxiv.org/pdf/1404.3080#page=5) · [Parametric derivation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240636139) · [Right-closed windows inside the critical strip and the density integral](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240967665)

A smooth amplitude statistic provides a first test when passing from the mollified second moment to small-value estimates. Use the actual two-clock difference $\lambda=\theta_{804}-\theta_{724}$, Baluyot's original weights with length parameter $U^{1/4}$, and $a=1/L_U$. Set $H(t)=|\zeta(1/2+a+it)M(1/2+a+it)|^2$, $B=1/4$, and $Y=H/B$. The jet at the positive damping parameter $s_0=3/2$ uses the integrals

$$
F(s)=\int_U^V e^{i\lambda t}e^{-sY(t)}\,dt,\qquad
E_k=\int_U^V e^{i\lambda t}e^{-s_0Y(t)}\frac{(s_0Y(t))^k}{k!}\,dt .
$$

The target is $L_1=F(1)$. The change of variables $s=s_0(1+z)/(1-z)$ maps the unit disk to $\operatorname{Re}s>0$, so $F(s(z))$ has modulus at most $V-U$ throughout the disk. Using the inverse and exponential series from §8.1 of *OMEGA Math*, expand $e^{-s_0Y}\exp(-2s_0Yz/(1-z))$ coefficient by coefficient. The constant coefficient is $f_0=E_0$, and for $n\ge1$ the coefficient is $f_n=\sum_{k=1}^{n}(-2)^k\binom{n-1}{k-1}E_k$. Taking quadratic means on circles gives $\sum_{n\ge0}|f_n|^2\le(V-U)^2$. At $z=-1/5$, which corresponds to $s=1$, Cauchy–Schwarz gives the following hand-derived bound (`ARGUED`).

$$
\left|L_1-\sum_{n=0}^N f_n(-1/5)^n\right|
\le \frac{V-U}{\sqrt{1-1/25}}\,5^{-(N+1)} .
$$

Collecting the finite sum by $E_k$ gives weights with total absolute value at most $1+\sum_{n=1}^{N}5^{-n}2\cdot3^{n-1}\le2$. With $N=\lceil\log L_U/\log 5\rceil$, a uniform $O_\lambda(U/L_U)$ bound for $E_0,\ldots,E_N$ at every right endpoint would therefore give the same bound for $L_1$. The reduction applies to any finite, nonnegative measurable amplitude, including zeros and unbounded amplitudes. The estimates at positive damping for the actual signal remain open. [*OMEGA Math*, §8.1](https://github.com/the-omega-institute/trureturing-books/blob/97e8dfe150f1f03a9f18d0ac883ee9f80b3f9cbb/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [Error rate, counterexample, and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244794799)

For the mollifier approach at $a=1/L_U$, one can first isolate a fixed interval of logarithmic small values. Set $\lambda=\theta_{804}-\theta_{724}$ and $Z(t)=\zeta(1/2+a+it)M(1/2+a+it)$, using Baluyot's original mollifier with length parameter $U^{1/4}$. Clip $H=|Z|^2$ to $[A,B]=[e^{-2}/4,1/4]$ to obtain $H_c$. With $c=(A+B)/2$, $d=(B-A)/2$, and $x=(H_c-c)/d$, the value $x$ serves as the first-step inner product of the unit quaternion orbit in §5.4 of *OMEGA Math*. Its step-$n$ reading is $T_n(x)=\cos(n\arccos x)$. For $U\le V\le2U$, put $C_n=\int_U^V e^{i\lambda t}T_n(x(t))\,dt$, $W=\int_U^V e^{i\lambda t}\,dt$, and $D(s)=\int_U^V e^{i\lambda t}\mathbf1_{H(t)<Be^{-2s}}\,dt$. [Baluyot, equations (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [*OMEGA Math*, §5.4](https://github.com/the-omega-institute/trureturing-books/blob/97637c65aa6a7a9e8ff8ed3941c3e12621e06af3/books/omega-math/en/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

The first clipped reading $C_1$ can be estimated from Laplace moments of the original signal. Set $q=e^{-H/B}$ and use $2q-1=\cos v$ as the first-step inner product of a unit quaternion orbit. Its step-$n$ reading $T_n(2q-1)$ is a degree-$n$ polynomial in $q$ and takes values in $[-1,1]$ even for unbounded $H$. Express the clipped coordinate as an even function $F(v)$. It is constant where $q\notin[e^{-1},e^{-A/B}]$, so its varying part stays away from the log singularity at $q=0$.

Assume that on $[U,2U]$ the time spent within $\varepsilon$ of either clipping level is at most $KU\varepsilon$ for fixed $K$. Convolve $F$ with an even, normalized Jackson kernel $J$ of degree at most $N$. A centered second difference with step $s$ is $O(s^2)$ away from a corner. Across a corner it is $O(|s|)$, but for small enough $|s|$ the change in $q=(1+\cos v)/2$ is at most $|s|/2$, putting $H$ within $eB|s|$ of a clipping level. After integration in height, the difference is still $O_K(U s^2)$. The second moment of the kernel gives the following estimate (hand derivation, `ARGUED`).

$$
C_1=\sum_{j=0}^N b_{Nj}L_j
       +O_K\!\left(\frac{U}{(N+1)^2}\right),\qquad
L_j=\int_U^V e^{i\lambda t}e^{-jH(t)/B}\,dt .
$$

Here $b_{Nj}$ is the coefficient of $q^j$ in $\sum_{n=0}^N a_n\widehat J(n)T_n(2q-1)$, where $a_n$ are the cosine coefficients of $F$ and $L_0=W$. With $N=\lceil\sqrt{L_U}\rceil$, it suffices to bound the signed weighted sum by $O_\lambda(U/L_U)$. An unbounded periodic signal attains the error order. Set $q=e^{-1}(1+\cos(\lambda t/m))$, where $m$ is the smallest even integer greater than $N$. The signal satisfies the same time bound. Over whole periods, $L_0,\ldots,L_N$ all vanish. The derivative jump at the upper clipping level gives $C_1/(V-U)=B(-1)^{m/2}/(\pi d m^2)+O(m^{-3})$. The time bound near the clipping levels and the same-frequency Laplace estimates for the actual mollified signal remain open. [Explicit weights, derivation, and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244655409)

Under the change of variables $Be^{-2s}=c+d\cos u$, $D(s)$ becomes the phase integral over $\arccos x>u$. Its odd extension has sine coefficient $2(W-C_n)/(\pi n)$ at frequency $n$. Each point contributes a threshold step of total variation at most $4$. Convolution with the normalized fourth-power Jackson kernel through degree $N$ has first absolute moment $O(1/N)$. Orthogonality of the retained sine modes then gives the following hand-derived bound (`ARGUED`).

$$
\int_0^1 |D(s)|\,ds
\ll \frac{V-U}{N}
+\left(\sum_{n=1}^N\frac{|C_n-W|^2}{n^2}\right)^{1/2},\qquad N\ge1.
$$

The model $H=c+d\cos(\lambda t/(N+1))$ attains the order of the truncation error. Over whole periods, $W$ and the first $N$ values of $C_n$ vanish, while $D(s)=-(V-U)\sin((N+1)u)/(\pi(N+1))$ has an absolute integral of order $(V-U)/(N+1)$. With $N=\lceil L_U\rceil$, a uniform $O(U/L_U)$ bound for the square root of the weighted sum for the actual $Z$ would therefore control this part of the small-value integral. That same-frequency estimate remains open. [Derivation and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244202454)

The first clipped reading $C_1$ can be approximated by finitely many moments of the raw squared modulus if the squared modulus is bounded and the time spent near either clipping level decreases linearly with the width of the neighborhood. Assume $0\le H\le2B$ and that, on $[U,2U]$, the time for which $H$ lies within $\varepsilon$ of $\{A,B\}$ is at most $KU\varepsilon$, with $K$ fixed. Write $H=B(1+\cos v)$ and set $R_n=\int_U^V e^{i\lambda t}T_n(H(t)/B-1)\,dt$. The first-step inner product in §5.4 of *OMEGA Math* is now the raw coordinate $\cos v$, so the step-$n$ inner product is a degree-$n$ polynomial of the raw squared modulus. The clipped coordinate above gives the target $C_1$.

Apply the same even Jackson kernel to the clipping function in $v$. Away from a corner, its centered second difference with step $s$ is $O(s^2)$. When the difference straddles a corner, it can be $O(|s|)$. In this case $H$ lies within $B|s|$ of a clipping level, so the integrated difference is still $O(U s^2)$. The kernel's second moment is $O((N+1)^{-2})$, and the clipping function's $n$th cosine coefficient is $O(n^{-2})$. The resulting estimate holds uniformly for $U\le V\le2U$ (hand derivation, `ARGUED`).

$$
|C_1|\ll \frac{(1+K)U}{(N+1)^2}+|W|+\sum_{n=1}^N\frac{|R_n|}{n^2},
\qquad N\ge1.
$$

Taking $N=\lceil\sqrt{L_U}\rceil$ makes an $O_\lambda(U/L_U)$ bound for the weighted sum of raw readings sufficient. Let $H=B(1+\cos(\lambda t/m)/2)$, where $m$ is the smallest even integer greater than $N$. Over whole periods the model satisfies the time bound, and $W$ and the first $N$ raw readings all vanish. Clipping at the upper level $B$ gives $C_1/(V-U)=B(-1)^{m/2}/(2\pi d(m^2-1))$ by direct integration, attaining the quadratic error order. For the actual $\zeta M$, the same-frequency second moment supplies information about $R_1$ alone. Applying the criterion still requires bounds for the part where $H$ exceeds the fixed interval, the time near the two clipping levels, and the higher raw readings. [Derivation and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244477073)

For the actual zeta zeros, retaining the real-part weights recovers the endpoint term on average over heights without using RH. Let $S(t)$ be the argument term in the Riemann–von Mangoldt formula. Away from zero ordinates, $N(t)=1+\vartheta(t)/\pi+S(t)$, with $\vartheta$ the Riemann–Siegel theta function. Subtract the smooth endpoint term from the weighted sum

$$
R_X(t)=\sum_{0<\gamma\le t} X^{\rho-1/2}
       -\frac{e^{it\lambda}}{2\pi i\lambda}\log\frac{t}{2\pi}.
$$

A direct derivation (`ARGUED`) gives

$$
\frac1U\int_U^{2U}\bigl|e^{-it\lambda}R_X(t)-S(t)\bigr|^2\,dt=O_X(1),
\qquad
\frac1U\int_U^{2U}|R_X(t)|^2\,dt\sim\frac{\log\log U}{2\pi^2}.
$$

Here the bandwidth is fixed at $B=1$. The unconditional Guinand–Weil formula samples at the complex ordinates $\gamma-i(\beta-1/2)$. When the sharp window is restored, the reflected zeros $\beta+i\gamma$ and $1-\beta+i\gamma$ at the same height cancel the linear terms in the complex shift. The remaining endpoint errors are weighted by $(\beta-1/2)^2$. Selberg's zero-density bound gives $\sum_{0<\gamma\le U}(\beta-1/2)^2=O(U/\log U)$. Localizing these weights with a kernel that decays cubically away from the endpoints gives a height average of $O(1/\log U)$ and a pointwise bound of $O(\log U)$ for the moving endpoint. Their product bounds the mean square. The lower-endpoint error is uniformly bounded. [Carneiro and Milinovich, *On Littlewood's Estimate for the Modulus of the Zeta Function on the Critical Line* (2024), Lemma 4](https://arxiv.org/pdf/2403.17803v1#page=5) · [Simonič, *Explicit Zero Density Estimate for the Riemann Zeta-Function Near the Critical Line* (2019), Eq. (3)](https://arxiv.org/pdf/1910.08274v2)

On the real axis, integration by parts against the zero-counting formula isolates the upper-endpoint term $e^{it\lambda}S(t)$. The remaining terms consist of bounded terms and a convolution of $S_1(t)=\int_0^t S(u)\,du$ against a finite measure. The measure has an atom at zero and a density that decays cubically. Selberg's mean-square bound for $S_1$ controls the convolution, and his second moment for $S$ supplies the asymptotic constant. Thus for fixed $\varepsilon>0$, the fraction of heights in $[U,2U]$ with error greater than $\varepsilon\log t$ is at most $O_X(\varepsilon^{-2}\log\log U/(\log U)^2)$. A bound at every height requires further control of the error at those exceptional heights.  [Selberg (1946), Theorems 6 and 7, as stated by Chirre and Quesada-Herrera in *The Second Moment of $S_n(t)$ on the Riemann Hypothesis* (2021), Eqs. (1.4)–(1.5)](https://arxiv.org/pdf/2006.08503v2#page=2)

The same $S_1$ gives a horizontal integral for the error from dropping the real-part weights. Set $J(t)=\int_{1/2}^{\infty}\log|\zeta(\sigma+it)|\,d\sigma$. At the fixed nonresonant frequency above, a direct derivation (`ARGUED`) gives the following formula with the upper endpoint included.

$$
\sum_{0<\gamma\le T}\bigl(e^{\lambda\delta_\rho}-1\bigr)e^{i\lambda\gamma}
=\frac{\lambda^2}{\pi}\int_3^T e^{i\lambda t}J(t)\,dt+O_\lambda(\log T).
$$

Reflection at each ordinate turns the left side into twice a weighted count to the right of the critical line, with weight $g(x)=\cosh(\lambda x)-1$ for $x=\beta-1/2>0$. Extend $g$ by zero for $x\le0$. Both $g$ and $g'$ vanish at zero, so the critical line contributes no boundary distribution. Test the distributional Laplacian of $\log|\zeta|$ against $e^{i\lambda t}g(x)$. The bulk coefficient follows from $g''-\lambda^2g=\lambda^2$ for $x>0$. At the right edge $\sigma=2$, both the boundary term and the tail of $J$ for $\sigma\ge2$ have absolutely convergent Euler series. Nonresonance bounds their phase integrals uniformly. The local estimate for the logarithmic derivative bounds the horizontal boundary terms by $O_\lambda(\log T)$. Taking the right-hand limit in height includes the full multiplicities at that height. [Titchmarsh, *The Theory of the Riemann Zeta-Function*, second edition, §9.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [Boundary calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239241148)

The Cauchy–Riemann equations give $J(t)/\pi=S_1(t)+\mathrm{const}$. Bounding the weight correction by $O_\lambda(\log T)$ is therefore equivalent to bounding $\int_3^T e^{i\lambda t}S_1(t)\,dt$ on that scale. This requires cancellation across the height interval.

Averaging over a fixed compact frequency interval $I\subset\mathbb R$ gives a quantitative bound on this cancellation. For $U\ge3$, a hand derivation (`ARGUED`) yields

$$
\int_I\max_{0\le T\le U}|C_\lambda(T)|^2\,d\lambda
\ll_I \frac{U}{(\log U)^2}.
$$

Group the ordinates into unit intervals and let $B_j$ be the sum of $\delta_\rho^2$ in group $j$. Each group contains $O(\log U)$ zeros. Integrating Selberg's density estimate gives $\sum_{\gamma\le U}\delta_\rho^4\ll U/(\log U)^3$, so $\sum_j B_j^2\ll U/(\log U)^2$. Expanding the phase within each group and the hyperbolic cosine weight in power series gives Fourier polynomials with the group index as the integer frequency and coefficients bounded by $B_j$ times summable factors. The Carleson–Hunt maximal inequality bounds all partial sums over complete groups. The group containing the cutoff is bounded by its own mass and includes any ordinates at the upper endpoint. [Simonič, Eqs. (1) and (3)](https://arxiv.org/pdf/1910.08274v2#page=1) · [Oberlin et al., Theorem 1.1](https://arxiv.org/pdf/0910.1555#page=2) · [Derivation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239462563)

The frequencies in $I$ for which the modulus of the correction exceeds $A>0$ at some $T\le U$ therefore form a set of measure $O_I(U/(A^2(\log U)^2))$. Applying Borel–Cantelli at dyadic heights gives $C_\lambda(T)=O_{\lambda,\varepsilon}(\sqrt T/(\log T)^{1/2-\varepsilon})$ for each $\varepsilon>0$ and almost every $\lambda$, along all real heights. The prescribed shell modes form a countable set and still require estimates at individual frequencies.

The phase boundary for a fixed-frequency estimate is explicit in the same synthetic spectrum. Take $\gamma_k=2\pi k$, $m_k=\lfloor\log(2\pi k)\rfloor$, and $\delta_k=2/\log(2\pi k)$, with $m_k$ reflected zeros at each ordinate. Set $u=1/\log T$ and $T=2\pi N$. Every $\gamma_k\le T$ then has $\delta_k>u$, so

$$
D_\lambda(u,T)=\sum_{k=16}^{N}m_k e^{2\pi i\lambda k}.
$$

For $\lambda\notin\mathbb Z$, the geometric partial sums have modulus at most $2/|1-e^{2\pi i\lambda}|$. Abel summation against the monotone sequence $m_k$ therefore gives $D_\lambda(u,T)=O_\lambda(\log T)$. For $\lambda\in\mathbb Z$, the phase is exactly resonant and

$$
D_\lambda(u,T)=\sum_{k=16}^{N}\lfloor\log(2\pi k)\rfloor
=\frac{T}{2\pi}\log T+O(T).
$$

The model still has only $O(\log T)$ zeros in each unit-height interval. Moreover, $\mathbf 1_{\{\delta_k>v\}}\le e^{1/2}(2\pi k)^{-v/4}$, so for $0\le v\le1/2$ its off-line count is $O(T^{1-v/4}\log T)$ and has the Selberg-type density order used above. Thus the counting, reflection, and density inputs permit both logarithmic phase sums at noninteger frequencies and $T\log T$ resonance at integer frequencies. They cannot by themselves imply the prescribed-frequency bound $O_\lambda(T)$. For the actual zeta problem with $\lambda=\log X$ and $\Lambda(X)=0$, additional arithmetic information on the ordinates is still required. [Phase boundary derivation and computation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239588238)

At a fixed frequency, smooth weights can cancel phases that a sharp threshold retains. Write $D_\lambda(u,T)=\sum_{0<\gamma\le T,\ \beta>1/2+u}e^{i\lambda\gamma}$. The lattice above shows how resonance occurs. The sharp threshold can still retain a phase sum of order $T\log T$ even when $W_\lambda(T)$ and $S_\lambda(T)$ both follow the same smooth endpoint term to within $O_\lambda(1)$.

For any fixed $\lambda>0$, construct a second reflected spectrum (hand derivation, `ARGUED`). In each period of length $2\pi/\lambda$, distribute zeros in groups of four on an equally spaced grid, using the smooth Riemann–von Mangoldt main term to set the count. At each grid point with phase in $(0,\pi/2]$, assign one pair the offsets $\pm b$. At its opposite phase, assign two pairs the offsets $\pm a$. Choose $a,b$ so that $\cosh(\lambda b)-1=2(\cosh(\lambda a)-1)$. The two groups then cancel exactly in $C_\lambda$. Moving one critical-line zero slightly to the left of each period's right endpoint supplies the smooth endpoint increment for the unweighted sum. The counting error is $O_\lambda(1)$, the off-line count satisfies the same Selberg-type bound, and $C_\lambda(T)=O_\lambda(1/\log T)$.

If $t_+$ denotes a period's right endpoint, take $b=6/(5\log t_+)$. Then $a<0.9/\log t_+$ in all sufficiently high periods. At $u=1/\log T$, the larger offsets enter the sum from every complete period, while the smaller offsets can enter only from periods with $t_+<T^{0.9}$. Summing the grid phases in the first quadrant gives

$$
D_\lambda(1/\log T,T)=\frac{1+i}{16\pi^2}\,T\log T+O_\lambda(T).
$$

For the actual zeta spectrum, one can study the smooth bulk integral directly to bound the weight correction at a specified frequency. A sharp-threshold bound also needs control of how the phase depends on the size of the offset. The collision estimate in the next section requires control of ordinate sums across a frequency band that grows with height. [Reflected construction, endpoint derivation, and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240037839)

## 3.3 Periodic Phase Deficits, Landau Window Transfer, and the $1/\sqrt{\pi}$ Collision Limit {#sec-ou-3-3}

We now weld the reciprocal-time, periodic-phase, and logarithmic-time regimes into a single quantitative engine. In `trureturing@dev`, the following three-part frozen theorem establishes a $1/(4096\log T)$ deficit across $16\pi/T \le |t| \le b/\log T$ using opposing phase arcs, transfers any uniform Landau ordinate-sum envelope to a $1/(32\log T)$ deficit across $b/\log T \le |t| \le \log T$, and concludes the exact **Gaussian hard-band collision limit $1/\sqrt{\pi}$**:

::: {.theorem #thm-ou-ch03-harmonic-collision-limit title="Periodic Phase Deficit, Landau Logarithmic Transfer, and the Harmonic Zeta Collision Limit" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHPeriodicPhaseCoverage.harmonic_periodic_phase_deficit D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLandauWindowTransfer.harmonic_landau_window_deficit D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLogarithmicCollisionLimit.harmonic_zeta_collision_limit"}
Assume `RiemannHypothesis`, and keep the notation $a_\gamma, W(T), w_\gamma, P_2(T)$, and $Z_T(t)$ from [@thm-ou-ch03-harmonic-pair-ratio].

1. **Periodic opposing-arc phase deficit** ([`harmonic_periodic_phase_deficit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHPeriodicPhaseCoverage.harmonic_periodic_phase_deficit)): there exist constants $L > 1$ and $b > 0$ such that for all $T \ge L$ and all $t$ with $\frac{16\pi}{T} \le |t| \le \frac{b}{\log T}$,

   $$
   1 - |Z_T(t)| \;\ge\; \frac{1}{4096\,\log T}.
   $$

2. **Logarithmic-time transfer from a uniform Landau envelope** ([`harmonic_landau_window_deficit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLandauWindowTransfer.harmonic_landau_window_deficit)): fix $b > 0$ and $C > 0$, and assume the uniform Landau ordinate-sum envelope

   $$
   \left|\sum_{0 < \gamma \le V} m_\gamma e^{i\gamma t}\right| \;\le\; C\left(V + e^{|t|/2}(1 + |t|)^2 + e^{|t|/2}(1 + \log V) + \frac{\log V}{|t|}\right) \qquad (V > 1,\; t \neq 0).
   $$

   Then there exists $L > 1$ such that for all $T \ge L$ and all $t$ with $\frac{b}{\log T} \le |t| \le \log T$,

   $$
   1 - |Z_T(t)| \;\ge\; \frac{1}{32\,\log T}.
   $$

3. **Gaussian hard-band collision limit** ([`harmonic_zeta_collision_limit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLogarithmicCollisionLimit.harmonic_zeta_collision_limit)): assuming the same uniform Landau envelope for some $C > 0$, let $T_n \to \infty$ and $\eta_n$ be eventually positive with variance scale $s_n := \sqrt{n P_2(T_n)/2}$. If $(\log T_n)^2 / n \to 0$, $\eta_n / s_n \to 0$, and $\eta_n \log T_n \to \infty$, then the weighted hard-band collision sum $E_n(\eta_n)$ over ordered occupation-vector pairs whose frequency differences have absolute value at most $\eta_n$ satisfies

   $$
   \frac{s_n\,E_n(\eta_n)}{\eta_n\,W(T_n)^{2n}} \;\longrightarrow\; \frac{1}{\sqrt{\pi}}.
   $$

:::

::: proof
In part 1, setting period $H := 2\pi/|t|$ packs at least $T/(8H)$ full periods into $[T/2, T]$. Picking disjoint half-open intervals of width $H/16$ anchored at phases $0$ and $\pi$ in each period, the unconditional short-window counting lower bound guarantees at least $\log T / (4096\pi)$ harmonic weight in each opposing family; projecting the raw complex score onto its own unit direction and selecting the family whose real projection is at most $1/2$ yields $1 - |Z_T(t)| \ge 1/(4096\log T)$. In part 2, evaluating the Landau envelope at $V = T$ and $V = 3T/4$ across $b/\log T \le |t| \le \log T$ bounds the difference sum by $2C(7 + 1/b)T$, eventually below half the counting lower bound $T\log T / (16\pi)$ on $(3T/4, T]$; triangle inequality and $a_\gamma \ge m_\gamma/(2T)$ transfer this to $1/(32\log T)$. In part 3, [@thm-ou-ch03-harmonic-pair-ratio] secures the central moving-window Gaussian principal term $1/(2\sqrt{\pi})$ on $|t| \le 1/T_n$; the three deficit regimes stitch together across $1/T_n \le |t| \le \log T_n$ to give $|Z_{T_n}(t)|^{2n} \le \exp(-2cn/\log T_n)$, crushing polynomial prefactors; relative Fejér truncation (using $\eta_n \log T_n \to \infty$) transfers the limit to the whole real line, and two-sided secant comparison across fixed multiples of $\eta_n$ extracts the hard-band constant $1/\sqrt{\pi}$. The full proof is checked by the Lean kernel.
:::

Notice how cleanly the upstream pieces fit (`ARGUED / EXT-LEAN`): inside `trureturing@dev`, combining [@thm-ou-ch03-landau-vertical] with the horizontal top-edge bound already establishes the inclusive uniform Landau envelope (`actual_cutoff_landau_envelope`) under RH, automatically discharging the Landau hypothesis required in parts 2 and 3 of [@thm-ou-ch03-harmonic-collision-limit], while Alpöge's external proof (`EXT-LEAN`) discharges `RiemannHypothesis`. The global analytic highway from the critical line to the Gaussian harmonic collision limit is therefore fully paved.

## 3.4 Finite Candidate Zero Windows: Zero #11431 and the Triple-Window Hits #8236 and #8359 {#sec-ou-3-4}

Now shift the microscope from $T \to \infty$ asymptotics down to the **concrete finite zero windows** actually sampled by the 19-point Behrend shell across Volumes II through V. Two landmarks stand out—the 19-zero window centered on **zero #11431**, and the earliest triple-window survivors **zeros #8236 and #8359**. Certified $160$-bit Arb ball arithmetic (`CERT`) makes both their strengths and their exact limits transparent.

### 3.4.1 Zero #11431 in $[10000, 12999]$: Midpoint Isolation, Fejér Weights, and Observation Radii

Zero #11431 serves as a recurring testbed for two-loop gauge crossings and two-step mass operators in Volume II. Placing it inside the symmetric 19-zero window #11422–#11440 reveals four certified quantitative benchmarks (`CERT`; replay scripts [`ch39-zero-midpoint-fejer.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-zero-midpoint-fejer.py), [`ch39-midpoint-weight-bound.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-midpoint-weight-bound.py), [`ch39-finite-fejer-observation.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-finite-fejer-observation.py), and [`ch39-harmonic-local-observation.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-harmonic-local-observation.py)):

1. **Unique isolation among 3,000 centers ($35.60\times$ sharper than runner-up):** For each center index $n$, define the 9-neighbor midpoint deviation $E_n := \min_{1 \le i, j \le 9} |\gamma_{n - i} + \gamma_{n + j} - 2\gamma_n|$. Across all $3{,}000$ centers $n \in [10000, 12999]$ ($243{,}000$ triples checked at $160$-bit precision), **zero #11431 ranks uniquely first** both raw and normalized by the local mean spacing: it sits almost dead center between #11427 and #11436, with deviation

   $$
   \Delta = |\gamma_{11427} + \gamma_{11436} - 2\gamma_{11431}| \in (1.6812114283,\; 1.6812114285)\times 10^{-6},
   $$

   which is **$35.60\times$ sharper** (strictly in $(35.59, 35.60)$) than the runner-up #11628! Yet we refuse to mystify this local sharpness: because the Riemann–von Mangoldt formula implies $\gamma_N / N \to 0$, telescoping $E_n \le \gamma_{n+1} - \gamma_{n-1}$ proves that higher up the critical line, centers with absolute deviation strictly smaller than $E_{11431}$ have natural density $1$ (`ARGUED`).

   How accurately must the heights be known to preserve this finite ranking? Let $a=E_{11431}$ and $b=E_{11628}$ be the two smallest unnormalized deviations, and let each input height move independently by at most $r$. The center enters the midpoint deviation twice and each neighbor once, so each candidate deviation changes by at most $4r$. Taking the minimum preserves that bound. Zero $11431$ therefore remains the unique winner whenever $a+4r<b-4r$.

   The first radius at which a tie is possible is exactly $r_*=(b-a)/8\approx 7.270309445\times10^{-6}$. At $r=r_*$, shift the heights with indices $11427,11431,11436$ by $(-r,+r,-r)$ and those with indices $11625,11628,11630$ by the opposite amounts. Keep all other heights fixed. Both signed deviations start negative, so their magnitudes become $a+4r$ and $b-4r$. Interval arithmetic puts each of the other $80$ initial deviations at the winning center above $b+10^{-3}$. Thus its minimizing pair of neighbors stays the same all the way to the tie. Every adjacent gap in the input window exceeds $0.074$, so the shifts preserve the ordering of the heights. [Finite-window interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/2616#issuecomment-7244274770)

   If the deviation is divided by the local mean spacing $(\gamma_{n+9}-\gamma_{n-9})/18$, errors in the two window endpoints also affect the score. The same two centers are the first to tie, now at a radius of approximately $7.293113168\times10^{-6}$. The two windows are disjoint and all four endpoints lie outside their respective midpoint triples. This allows the first span to shrink and the second to grow at the same time as the two raw deviations move toward one another. [Interval calculation for the normalized ranking](https://github.com/the-omega-institute/trureturing-books/issues/2621#issuecomment-7244313307)

2. **Occupation-diagonal dominance ($94.62\%$):** Assigning equal weights $1/19$ on #11422–#11440 at resolution $\eta = 0.01$, the self-paired occupation diagonal contributes exactly $B = (19 + 4\cdot 171)/19^4 = 703/130321$ out of the total quartic Fejér moment in $(0.00570094240512, 0.00570094240513)$—precisely **$94.62\%$** ($94.6224672\%$).
3. **Maximal extra-pair share in the isolated collision band ($23.657\%$ / $23.670\%$):** The second-smallest distinct pair gap in the window is $\Delta_2 \in (0.0023277388, 0.0023277390)$. Throughout $\Delta < \eta \le \Delta_2$, the sole extra off-diagonal collision is $\gamma_{11427} + \gamma_{11436} \approx 2\gamma_{11431}$. Optimizing jointly over nonnegative probability weights across the 19 zeros and the allowed resolutions gives a maximum extra-pair share of **$23.657017\%$** for the triangular kernel (attained at $\eta = \Delta_2$, where the second pair sits at the kernel's zero; at fixed $\eta$ the sharp ceiling is $4q/(8 + 2\sqrt{6} + 4q)$ with $q = 1 - \Delta/\eta$) and $4/(12 + 2\sqrt{6}) \approx \mathbf{23.670068\%}$ for the closed-band indicator. The indicator uses $\Delta \le \eta < \Delta_2$ to keep the second pair outside the band. With equal weights on all 19 zeros, the closed-band share is $4/707 \approx 0.565771\%$.
4. **First finite observation radii ($111521$ and $111532$)**. Integrate the quartic phase reading $\bigl|\sum_j p_j e^{it\gamma_j}\bigr|^4$ against the Fejér kernel $K_\eta(t)=(1-\cos(\eta t))/(\pi\eta t^2)$ on $[-T,T]$ to obtain $I_\eta(T)$. The integrand is nonnegative, so $I_\eta(T)$ is nondecreasing in $T$. Once it exceeds the full-line occupation diagonal $B$, the full-line integral exceeds $B$ as well, certifying an extra collision. At $\eta=1/1000$ the equal-weight baseline is $B=703/19^4$. Ball arithmetic gives the signed margins

   $$
   \begin{aligned}
   I_\eta(111520)-B &\in (-1.864,-1.863)\times10^{-11},\\
   I_\eta(111521)-B &\in (2.960,2.961)\times10^{-10}.
   \end{aligned}
   $$

   An absolute integration error of at most $1.8\times10^{-11}$ in each reading still certifies $111521$ as the first integer radius above the threshold. To reproduce the margins, expand the fourth power and evaluate the cosine integral at each frequency difference $d$ as $\bigl(F_T(d+\eta)+F_T(d-\eta)-2F_T(d)\bigr)/(\pi\eta)$, where $F_T(a)=a\operatorname{Si}(aT)-(1-\cos(aT))/T$ comes from integrating $(1-\cos(at))/t^2$ by parts.

   Write $C_{\eta,T}(d)$ for this finite cosine integral. At $T=111521$, the two directions of the isolated midpoint pair together contribute $4C_{\eta,T}(\Delta)/19^4$. Subtracting just these terms leaves a margin relative to $B$ in $(-3.05165,-3.05163)\times10^{-5}$, so the reading falls below the threshold. The other off-diagonal pairs have zero full-line coefficients. At this finite radius their terms sum to about $1.5192\times10^{-9}$, exceeding the positive margin above.

   Let $J_\eta(T)$ be the integral retaining just the occupation diagonal and the isolated midpoint pair. At $\eta=10^{-3}$ its first integer radius strictly above $B$ is $111526$. Increasing the bandwidth to $10^{-3}+10^{-9}$ takes the full reading at $T=111520$ through $B$ exactly once, at $\eta_*\in(0.0010000006020,0.0010000006021)$. Within this interval the full reading first strictly exceeds $B$ at $111521$ for $\eta\le\eta_*$ and at $111520$ for $\eta>\eta_*$. The first radius for $J_\eta$ stays at $111526$. [Interval certificate for increasing bandwidth](https://github.com/the-omega-institute/trureturing-books/issues/1996#issuecomment-7239325689)

   When the bandwidth decreases from $10^{-3}$ to $0.000999990$, $J_\eta(111526)$ reaches $B$ first, at $\eta_J\in(0.000999994536,0.000999994537)$. The full reading $I_\eta(111521)$ reaches $B$ at $\eta_I\in(0.000999990430,0.000999990431)$. Within this interval the first integer radius strictly above $B$ for $J_\eta$ rises to $111527$ at $\eta\le\eta_J$, and for $I_\eta$ it rises to $111522$ at $\eta\le\eta_I$. Between the switches ($\eta_I<\eta\le\eta_J$), the first radii are six units apart. The increasing and decreasing bandwidth intervals both lie inside the isolated collision band for the full-line integral. Ball arithmetic uses $F_T'(a)=\operatorname{Si}(aT)$ to bound the bandwidth derivatives at neighboring integer radii and verify the margin signs on either side of each critical bandwidth. [Interval certificate and replay for decreasing bandwidth](https://github.com/the-omega-institute/trureturing-books/issues/1996#issuecomment-7240859714)

   For local harmonic weights, normalize $\gamma_j/(1/4+\gamma_j^2)$ over the nineteen zeros and use the corresponding occupation diagonal as the threshold. At $\eta=10^{-3}$ the full reading first strictly exceeds it at $111532$, and the reading with just the diagonal and midpoint pair first does so at $111535$. As the bandwidth decreases to $0.000999992750$, the full reading switches first, reversing the equal-weight order. The full reading reaches the threshold at $\eta_I^{\mathrm{harm}}\in(0.000999997267,0.000999997268)$ and the midpoint reading at $\eta_J^{\mathrm{harm}}\in(0.000999992819,0.000999992820)$. The first radius for the full reading rises to $111533$ when $\eta\le\eta_I^{\mathrm{harm}}$. The first radius for the midpoint reading rises to $111536$ when $\eta\le\eta_J^{\mathrm{harm}}$. Between the switches ($\eta_J^{\mathrm{harm}}<\eta\le\eta_I^{\mathrm{harm}}$), the first radii are two units apart and the full-line collision pair is still the same. [Interval certificate and replay for local harmonic weights](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241230555)

   Interpolate from equal weights to the local harmonic weights $q_j$ by setting $p_j(\lambda)=(1-\lambda)/19+\lambda q_j$, with the corresponding occupation diagonal $B(\lambda)$ as the threshold. As the bandwidth falls from $10^{-3}$, the switch order first reverses at $\lambda_*\in(0.0698340625,0.06983421875)$. For $0\le\lambda<\lambda_*$, the midpoint reading $J_\eta$ switches first. At $\lambda=\lambda_*$ it equals the threshold at the starting bandwidth and radius $111526$. The first radius strictly above the threshold then starts at $111527$, and the full reading $I_\eta$ switches first. [Interval certificate for the first reversal](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241398183)

   With the starting radius of $J_\eta$ still at $111527$, the starting radius of $I_\eta$ rises to $111522$ at $\alpha\in(0.12207199,0.12207204)$, and $I_\eta$ still switches first. At $\beta\in(0.1341334765625,0.134133515625)$, $I_{10^{-3}}(111522)$ falls to $B(\beta)$ and its starting radius rises to $111523$. The midpoint reading then switches first again. [Interval certificate for the jumps in the full reading](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241612699)

   The starting radius of $I_\eta$ then stays at $111523$. The midpoint reading still switches first as its own starting radius rises to $111528$ and then to $111529$. At $\lambda=\chi\in(0.4121722900,0.4121722925)$, $J_{10^{-3}}(111529)$ falls to $B(\chi)$, so the midpoint reading starts at $111530$ and the full reading switches first. This order persists until the next jump in the full reading's starting radius. Let $\lambda_d\in(0.418858349609375,0.4188583740234375)$ be the boundary where $I_{10^{-3}}(111523)=B(\lambda_d)$. From $\lambda_d$ through $\lambda=0.420$, the full reading starts at $111524$ and the midpoint reading still starts at $111530$, so the midpoint reading switches first again. Interval arithmetic strictly separates the two critical bandwidths throughout the comparison, and the same pair remains isolated in the full-line integral. [Interval certificate for the jumps in the midpoint reading](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241765575) [Interval certificate for the full reading's jump to $111524$](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241915865)

   The generic relative truncation bound gives sufficient radii of $11{,}330{,}943$ for equal weights and $11{,}331{,}843$ for local harmonic weights.

   For the same nineteen-zero window (`CERT`), mix the weights as $p_j(\lambda)=(1-\lambda)/19+\lambda q_j$, where $q_j$ are the local harmonic weights normalized over the window. Throughout $0.420\le\lambda\le0.526$, the full reading $I_\eta$ at the initial bandwidth $\eta_0=10^{-3}$ first exceeds the threshold at integer radius $111524$. On the same parameter interval, the midpoint reading $J_\eta$ satisfies $J_{\eta_0}(111530)=B(\lambda)$ at a unique parameter $\lambda_e\in(0.5257718489,0.5257718490)$, where $B(\lambda)$ is the occupation diagonal for the mixed weights. The reading must strictly exceed $B(\lambda)$, so at equality the midpoint starting radius has already risen to $111531$. For $0.420\le\lambda<\lambda_e$, the midpoint reading starts at $111530$ and switches first as the bandwidth narrows. For $\lambda_e\le\lambda\le0.526$, the midpoint reading starts at $111531$ and the full reading switches first.

   Ball arithmetic gives the following bounds throughout the rectangle $0.420\le\lambda\le0.526$ and $0.000999990\le\eta\le0.001$.

   $$
   \begin{aligned}
   I_\eta(111524)-J_\eta(111530) &> 2.26\times10^{-11},\\
   J_\eta(111531)-I_\eta(111524) &> 2.52\times10^{-10}.
   \end{aligned}
   $$

   At their respective starting radii, both readings increase strictly with bandwidth and each reaches the threshold exactly once within the strip. At the midpoint crossing on the first branch and the full crossing on the second, the other reading still exceeds the threshold by more than the corresponding bound above. Since the bandwidth derivatives are below $0.031$, the mean value theorem implies that for $\lambda<\lambda_e$ the critical bandwidths differ by more than $7.2\times10^{-10}$, and for $\lambda\ge\lambda_e$ they differ by more than $8.1\times10^{-9}$. The same pair remains isolated on the full line throughout the strip. [Interval certificate and replay for the reversal](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242089738)

   Interpolate between the two weightings by setting $p_j(\lambda)=(1-\lambda)/19+\lambda q_j$, where $q_j$ is the local harmonic weight above, and use the corresponding occupation diagonal $B(\lambda)$ as the threshold. For $0.526\le\lambda\le0.540$, the midpoint reading at bandwidth $0.001$ starts at radius $111531$. At $\lambda_{f,1}\in(0.53540606039,0.53540606046)$, the full reading $I_{0.001}(111524)$ falls to $B(\lambda_{f,1})$. From that parameter onward its first integer radius strictly above threshold is $111525$. For $0.000999990\le\eta\le0.001$, the midpoint reading at its starting radius exceeds the full reading at its own starting radius by at least $2.52\times10^{-10}$ before the jump and $2.01\times10^{-10}$ at and after the jump. The full reading therefore switches first throughout this parameter interval as bandwidth narrows. [Interval certificate and replay for both sides of the jump](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242272636)

   The actual first radius changes in steps as the weights vary. In the linear mixture of equal and local harmonic weights, write $\lambda$ for the harmonic fraction and use the mixed occupation diagonal $B(\lambda)$ as the strict threshold. For $0.540\le\lambda\le0.566$, at bandwidth $0.001$ the midpoint reading first clears the threshold at $111531$. The full reading first clears it at $111525$ until $\lambda_*\in(0.55593372523,0.55593372536)$, where it equals the threshold at that radius. From that parameter onward, the first radius rises to $111526$. For each fixed $\lambda$, hold each radius at the value where its reading first clears the threshold at bandwidth $0.001$. Across the bandwidth interval $[0.000999990,0.001]$, the midpoint reading exceeds the full reading by at least $2.01\times10^{-10}$ before the jump. Starting at the jump, the full reading instead exceeds the midpoint reading by at least $6.25\times10^{-11}$. As bandwidth narrows, the full reading therefore switches first below the boundary, and the midpoint reading switches first at the boundary and above. The full-line integral still contains just the isolated midpoint collision. [Interval certificate and replay](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242667431)

   A jump in the midpoint reading’s first radius can also reverse the switch order. For $0.566\le\lambda\le0.642$, at bandwidth $0.001$ the full reading first clears the threshold at $111526$. The midpoint reading starts at $111531$ until $\lambda_m\in(0.63911641335,0.63911641345)$, when the reading at that radius equals $B(\lambda_m)$. From that parameter onward its first radius is $111532$. As bandwidth decreases from $0.001$ to $0.000999990$, the midpoint reading switches first below the boundary, and the full reading switches first at the boundary and above. [Interval certificate and replay](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242959720)

   For $0.642\le\lambda\le0.825$, the two starting radii jump in turn, with two of the jumps reversing the switch order. Start at bandwidth $0.001$. At $\lambda_{f,2}\in(0.66508179867,0.66508179874)$ the full reading equals the threshold at its old radius, so the first radius strictly above threshold rises from $111526$ to $111527$. At $\lambda_{m,2}\in(0.75220692664,0.75220692680)$ the midpoint reading's first radius rises from $111532$ to $111533$ by the same mechanism. As bandwidth falls to $0.000999988$, the full reading switches first for $\lambda<\lambda_{f,2}$, the midpoint reading switches first for $\lambda_{f,2}\le\lambda<\lambda_{m,2}$, and the full reading switches first again for $\lambda\ge\lambda_{m,2}$. The next full-reading jump is from $111527$ to $111528$ at $\lambda_g\in(0.80358518791,0.80358518798)$, while the midpoint reading starts at $111533$ throughout $0.780\le\lambda\le0.825$. In this parameter interval and the same bandwidth strip, the midpoint reading at its starting radius exceeds the full reading at its starting radius by at least $5.59\times10^{-11}$ on both sides of the jump, so the full reading continues to switch first. The full-line integral has the same isolated midpoint collision throughout. For $\lambda_{f,2}\le\lambda\le0.670$, the full reading stays above threshold if bandwidth falls only to $0.000999990$. [Full-reading jump certificate](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243098112) · [Midpoint-reading jump certificate](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243264090) · [Certificate of persistent full-first order](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243430726)

::: {.example #ex-ou-ch03-fejer-11431 title="Three-Line Derivation of the Sharp 23.670% Isolated-Band Ceiling"}
Inside the isolated band $\Delta < \eta \le \Delta_2$, write $x, y, z \ge 0$ for the probability weights on zeros #11427, #11436, and #11431, and set $q := 1 - \Delta/\eta \in (0, 1]$. The extra collision contributes $4q x y z^2$, while the occupation diagonal $D = \sum_i p_i^4 + 4\sum_{i < j} p_i^2 p_j^2$ only increases when any of the other sixteen weights is nonzero. For $x, y > 0$, putting $t := z^2 / (xy)$ and using $x^2 + y^2 \ge 2xy$ yields

$$
D \;\ge\; x^4 + y^4 + z^4 + 4(x^2 y^2 + x^2 z^2 + y^2 z^2) \;\ge\; (xy)^2\bigl(6 + 8t + t^2\bigr).
$$

By AM–GM ($t + 6/t \ge 2\sqrt{6}$), the signal-to-diagonal ratio is sharply capped:

$$
\frac{4q x y z^2}{D} \;\le\; \frac{4q}{8 + t + 6/t} \;\le\; \frac{4q}{8 + 2\sqrt{6}} \quad \Longrightarrow \quad \frac{\text{extra share}}{\text{total quartic moment}} \;\le\; \frac{4q}{8 + 2\sqrt{6} + 4q}.
$$

Equality holds uniquely at $x = y \approx 0.280498$ and $z = 6^{1/4}x \approx 0.439003$, with the remaining sixteen weights zero. The closed-band indicator sets $q=1$ for $\Delta \le \eta < \Delta_2$. The largest share for the triangular kernel occurs at $\eta=\Delta_2$, where $q$ is largest and the second gap falls at the kernel's zero. With equal weights $x=y=z=1/19$, the closed-band excess is $4/19^4$ and the occupation diagonal is $703/19^4$, so the excess contributes $4/707$ of the total.
:::

### 3.4.2 How Zeros #8236 and #8359 Enter the Three-Window Physical Filter

Passing from single-window statistics to the **three-window physical filter** shared across [Volume II](ch04-gauge-crossings-and-monotone-barriers.md)–[Volume IV](ch10-regge-gravity-and-spin2.md)—demanding simultaneously (i) three light modes in every one of the five Standard Model gauge charges, (ii) two-loop sharp-threshold strong coupling $0.117 < \alpha_s(M_Z) < 0.119$, and (iii) four-layer one-loop curvature within $0.2\%$ of target—an exhaustive index-by-index scan produces a crisp empirical ledger (`CERT / MODEL`; replay scripts [`ch39-first-three-mode-observables.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-first-three-mode-observables.py) and [`ch39-neutral-site-variance-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-neutral-site-variance-gap.py)):

| Light/Heavy Spectral Cut | Scan Range | 5-Charge 3-Mode Hits | Strong-Coupling Hits | Curvature Hits | First Triple-Window Hit | First-Hit Readings ($\alpha_s$ / Curvature Ratio) |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| Fixed cut $9$ | $\#1\text{–}\#8192$ | $67$ | $22$ | $2$ ($\#6514, \#8035$) | None ($0$) | — |
| Fixed cut $9$ | $\#1\text{–}\#8359$ | $69$ | $23$ | $3$ | **$\#8359$** ($\gamma \approx 8462.07$) | $(0.1184112, 0.1184213)$ / $0.99935102$ |
| Site-variance min-cut $T = 9 + (1 - \delta)^2$ | $\#1\text{–}\#8359$ | — | — | — | **$\#8236$** ($\gamma \approx 8354.92$) | $(0.1183058, 0.1183120)$ / $1.00093826$ |

Notice how cleanly the cut geometry shifts the entry point: under the fixed cut $9$, the strong-coupling and curvature windows remain disjoint throughout the first $8{,}192$ zeros, and **zero #8359** is the very first triple survivor (yet transferring the calibrated flavor tensor to #8359 yields a held-out $|V_{ub}| \approx 0.00287268$, undershooting reference by $23.026\%$). Replacing the ad hoc number $9$ by the intrinsic **site-variance / minimum-cut threshold** $T = 9 + (1 - \delta)^2$—the minimum squared boundary-edge weight across all nontrivial bipartitions of the 19-point shell—lets **zero #8236** enter first (its third ordered charge-$6$ two-step mass sits in $(9.2060725, 9.2060740)$, cleanly between $9$ and $T$, whereas its third single-step eigenvalue is $\approx 8.6634$), making #8236 and #8359 the complete pair of triple-window hits up to #8359 (similarly, higher up, zero #148341 keeps only two charge-$6$ light modes at cut $9$ yet clears all three windows under $T$).

### 3.4.3 Quantitative Two-Dimensional Discrepancy Bounds, Sparse Replacement, and Late-Block Witness $\#10^{12}+4576$ {#sec-ou-3-4-3}

To quantify exactly how far finite unweighted Fourier data can—and cannot—bridge global averages to individual physical window hits, we record four sharp finite-sample results (tracking issue `#2646`):

1. **Two-dimensional Vaaler discrepancy bounds and exact bandwidth threshold (`ARGUED`):** For an open rectangle $W = I_1 \times I_2 \subset \mathbb{T}^2$ of side lengths $\ell_1, \ell_2 \in (0, 1)$, tensor products of Vaaler one-dimensional majorants and minorants at bandwidth $H \ge 1$ ($r = 1/(H+1)$) bound any empirical measure $\nu$ whose nonzero Fourier modes $|k|_\infty \le H$ satisfy $|\widehat{\nu}(k)| \le \epsilon_H$ by

   $$
   c_- - A^- \epsilon_H \;\le\; \nu(W) \;\le\; c_+ + A^+ \epsilon_H,
   \qquad
   c_+ = \ell_1\ell_2 + r(\ell_1 + \ell_2) + r^2,
   \qquad
   c_- = \ell_1\ell_2 - r(\ell_1 + \ell_2) - 3r^2,
   $$

   with explicit rational $L^1$-coefficient bounds $A^\pm$. Conversely, the exact minimum bandwidth $H_{\min}(I_1 \times I_2)$ at which exact Fourier vanishing ($\epsilon_H = 0$) forces $\nu(W) > 0$ lies between $L = \lfloor 1/\min(\ell_1, \ell_2)\rfloor$ and the first integer with $c_- > 0$. At $H = 1$, writing $A = \cos(\pi\ell_1)$ and $B = \cos(\pi\ell_2)$, zero-hit zero-mode probability measures exist **if and only if** $2A + 2B - 3AB \ge 1$ (e.g., at $A = B = 1/3$, weights $(3/8, 3/8, 1/4)$ on $(A, 1), (1, B), (0, 0)$ give exact mode cancellation with zero hits, whereas at $\ell_1 = \ell_2 = 2/3$ the minorant $XY - (X + Y)/5$ forces $\nu(W) \ge 1/20$). For the two area-matched rectangular controls of widths $(1/64, 64A)$ matching [Chapter 13](ch13-winding-ladder-and-joint-vacuum.md)'s density ceilings ($A = 0.000229124$ and $0.00012050834$), $H_{\min}$ is bracketed in $[68, 198]$ and $[129, 281]$.
2. **Sparse-replacement obstruction (`ARGUED`):** Replacing an indexed subset of total weight $\eta$ in any finite weighted ensemble (keeping weights fixed) shifts every bounded complex test $|f| \le 1$—and hence **every** Fourier mode at all bandwidths simultaneously—by at most $2\eta$ (or $\eta$ for $0 \le f \le 1$), and shifts every bounded $r$-sample kernel (including Fejér pair and quartic collision kernels) by at most $2[1 - (1 - \eta)^r]$. Thus global unweighted Fourier bounds can certify aggregate density in a fixed geometric window once $H \ge H_{\min}$ and $\epsilon_H$ is small, yet cannot distinguish individual sparse replacements of weight $\eta \ll 1$.
3. **Certified Odlyzko Fourier boxes, dyadic outer covers, and late-block witness $\#10^{12}+4576$ (`CERT / MODEL`):** Across Odlyzko's first $10{,}000$ zeros and the $10{,}000$-zero block after $10^{12}$, independent ball enclosures give $\epsilon_4 \in (0.0023347, 0.0023348)$ and $\epsilon_8 \in (0.0498350, 0.0498352)$ (early), and $\epsilon_4 \in (0.0099501, 0.0099504)$ and $\epsilon_8 \in (0.0148891, 0.0148895)$ (late). Combining the published Chapter 13 angular apertures with uniform interval inertia produces dyadic outer covers of area $13{,}681/134{,}217{,}728 < 0.000101932$ (fixed cut $9$, aperture $0.215915$) and $63{,}347/536{,}870{,}912 < 0.000117993$ (site-variance min-cut, aperture $0.256255$; note these areas rank the two outer enclosures only, driven by the narrower fixed-cut aperture). Intersecting these covers with the late block isolates a **new triple-window witness** at Odlyzko index **$\#10^{12}+4576$** ($\gamma \approx 267{,}653{,}396{,}823.5718604654$, independently sign-checked via Hardy's $Z$-function at both source endpoints):

   | Named Zero | Two-Loop $\alpha_s(M_Z)$ Enclosure | Four-Layer Curvature Ratio Enclosure | Charge-$6$ 3rd Two-Step Mass | Chiral Cuts Passed |
   | :--- | :---: | :---: | :---: | :---: |
   | $\#8236$ | $(0.11830598,\; 0.11831182)$ | $(1.00093822,\; 1.00093829)$ | $(9.2060725,\; 9.2060740)$ | Min-cut |
   | $\#8359$ | $(0.11841329,\; 0.11841914)$ | $(0.99935099,\; 0.99935105)$ | $\approx 7.41601$ | Both |
   | **$\#10^{12}+4576$** | **$(0.11844299,\; 0.11844885)$** | **$(1.00111736,\; 1.00111749)$** | **$\approx 7.40112$** | **Both** |

   Here Brouwer's theorem certifies the existence of a two-loop crossing inside each displayed interval box under the stated model prescription.

::: {.figure src="ch03-zero-window-landscape"}
**Midpoint isolation at zero #11431 alongside the three harmonic phase-deficit windows.** Left: across centers $10{,}000\text{–}12{,}999$ (with $9$ neighbors per side), zero #11431 (amber baseline $1\times$) improves on runner-up #11628 by about $35.60\times$ in absolute midpoint error; the two horizontal bars below compare the equal-weight Fejér diagonal share ($94.62\%$ at $\eta = 0.01$, cyan) with the maximum extra-pair share under free reweighting in the isolated collision band ($23.66\%$, violet). Right: illustrative log-$|t|$ scale showing the three Lean-frozen harmonic phase-deficit windows of [@thm-ou-ch03-harmonic-pair-ratio] and [@thm-ou-ch03-harmonic-collision-limit] under RH—the short reciprocal window $1/T \le |t| \le 1/L$ (cyan), the periodic window $16\pi/T \le |t| \le b/\log T$ (violet), and the long window $b/\log T \le |t| \le \log T$ (cyan, assuming an additional Landau bound).
:::

## 3.5 The Honest Gap Between Global Bounds and Single-Zero Selection {#sec-ou-3-5}

Closing Volume I, we draw the boundary line with complete candor—separating what is already welded shut by the Lean kernel and Arb intervals from the real gap still standing open (`OPEN`):

- **Welded foundations:** (1) the integer anatomy, $22$ rationally independent frequencies, projective ternion heap, and minimal rational Gram dimension $21$ of the 19-point Behrend shell; (2) dual quaternion inverse spectral uniqueness, three-probe global injectivity, optimal density-$1/(2\pi)$ zero-driven Standard Model Haar integration, and the $D = 0$ finite Wilson diffusion test; (3) anchored on externally verified RH (`EXT-LEAN`), the Lean-frozen Fejér critical gap, harmonic pair-moment ratio, reciprocal and periodic phase deficits, unconditional Landau vertical contour bounds, and Gaussian collision limit $1/\sqrt{\pi}$; and (4) certified high-precision finite-window analyses of zeros #11431, #8236, #8359, and late-block witness $\#10^{12}+4576$, together with quantitative Vaaler discrepancy bounds for specified torus sets and [Appendix C.3](appendix-c.md#sec-ou-appc-shrinking-windows)'s shrinking-window asymptotics.
- **The open comparison gap (`OPEN`):** First, while sufficiently small unweighted pointwise Fourier errors already yield finite aggregate density bounds on specified geometric windows (§3.4.3), [@thm-ou-ch03-harmonic-pair-ratio] through [@thm-ou-ch03-harmonic-collision-limit] constrain *global harmonic averages* over $0 < \gamma \le T$, and sparse replacements of total weight $\eta$ perturb all Fourier modes by at most $2\eta$; no comparison theorem yet isolates a *single* named vacuum zero or derives a dynamical weight law from global phase-sum bounds. Second, zero #11431's local midpoint isolation depends on the chosen search range and neighbor radius, while zeros #8236, #8359, and $\#10^{12}+4576$ still rely on externally specified field tables, mass units, and spectral cuts. Which physical action selects the weights and picks the vacuum?

::: {.film src="zero-windows"}
**The global average bounds are welded shut by Lean; selecting a single zero is still the open gap (2 min 45 s).** The opening marks RH and Dirichlet GRH as a violet external formalized fact (`EXT-LEAN`) without the green badge, and Grand RH and the other questions beyond its scope as red `OPEN`. The cyan critical line $\operatorname{Re} s = \frac{1}{2}$ is folded onto the unit circle by $(s-1)/s$: the amber point stays on the circle, the magenta off-line point ($\operatorname{Re} s = 0.85$) lands inside, and the $|w|$ readouts are computed on screen; the green tags are the Cayley criterion and the Fejér critical gap of [@thm-ou-ch03-fejer-gap], and the Fejér kernel curve $|\sum_{j<6} e^{ij\theta}|^2 \ge 0$ below is a computed sketch of the proof idea. A chain of harmonically weighted phase arrows on schematic ordinates lines up to length $1$ at $t = 0$ and then spreads out; the three time windows on a log-$|t|$ axis (positions schematic) and the pair-moment ratio carry the green tags of [@thm-ou-ch03-harmonic-pair-ratio] and [@thm-ou-ch03-harmonic-collision-limit]. The two cyan vertical edges of the Landau rectangle are the unconditional [@thm-ou-ch03-landau-vertical], and the dashed violet top edge marks that assembling the envelope from the edges is argued only; a schematic Gaussian marks the collision limit $1/\sqrt{\pi} = 0.5641895835\ldots$. In the window of zero #11431, the midpoint arc, the $35.60\times$ error bar, the $94.62\%$ diagonal share, the $23.657017\%$ extra-pair ceiling, and the observation radii $111521$ / $111532$ are ball-arithmetic certificates (cyan `NUM`), with the closed form $4/(12+2\sqrt{6})$ recomputed on screen; the triple-window hits #8359 and #8236 rest on chosen inputs marked violet `MODEL`; the red broken bridge between global averages and a single zero is the open problem.
:::

Armed with this exact arithmetic toolkit—and with zero illusions about what remains unproved—we close Volume I and enter [Volume II: Question 1](ch04-gauge-crossings-and-monotone-barriers.md), putting the 19-point magnetic shell directly under the furnace of Standard Model gauge unification in [Chapter 4](ch04-gauge-crossings-and-monotone-barriers.md).
