# Appendix I Automorphic Theta Lifts, Hecke Eigenvalue Spectra, and CM Weil Positivity Certificates {#sec-ou-appi}

This appendix collects the automorphic-spectrum and arithmetic-positivity studies built around the [Chapter 3 §3.1.1 Rallis bridge](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). Unlike ordinary nonnegative Hilbert-space norms, automorphic theta lifts combine complex spectral volumes from Petersson and Rallis mixed inner products with integrality at finite primes, turning volume ratios into arithmetic heights; meanwhile, spherical Hecke eigenvalue polynomials and complex-multiplication (CM) explicit formulas map out the exact reach of norm descent to Dirichlet GRH and the short-window boundaries of Weil positivity. [The Cayley experiment and film in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md) introduce the critical-line criterion on the zero-spectrum side.

In mathematical and theoretical physics, these certificates connect directly to **quantum-chaos trace formulas (Selberg/Gutzwiller/Weil prime-orbit duality), Hecke–Ramanujan spectral gaps for automorphic and modular spectra (central to 2D conformal field theory and 3D gravity partition functions), and Gram/Schur positivity methods for spectral inversion**. They anchor the automorphic flank of Pillar 10 in the [Known-Physics Atlas](appendix-b-known-physics-atlas.md) and pair with [Chapter 12](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/ch12-algebraic-extensions-and-schur-positivity.md) and [Chapter 15](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/ch15-rational-hecke-ramanujan-spectrum.md) of *OMEGA Math*.

## Certified Baseline and Open Frontiers: Snapshot of 29 November 2026 {#sec-ou-appi-sota}

These dossiers use the [`grh-compact` rewriting](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/README.md) of Levent Alpöge's proof as their comparison point. The fixed snapshot of 25 November 2026 contains $794$ Lean files under `src/` and $112{,}827$ physical lines; excluding blank lines and comments gives $76{,}149$ code lines. This counts project source, excluding the Mathlib dependency. A compression claim must account for replacement proofs and their dependencies against this compact baseline, rather than comparing only with the original $175{,}187$-module release.

Certification concerns theorem statements. [Chapter 3's frozen theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) cites [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), [`LFunction_ne_zero_of_half_lt_re`](lean:D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re), and [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) at the book's pinned `trureturing@dev` commit [{commit}](trureturing:). They establish classical RH and the Dirichlet family for every modulus, including imprimitive characters: right-half-plane nonvanishing excludes the principal-character pole at $s=1$, and the critical-line conclusion quantifies zeros in the open strip $0<\operatorname{Re}s<1$. Green `LEAN ✓` applies to the exact conclusions of those frozen declarations. Their axiom closure is `propext`, `Classical.choice`, and `Quot.sound`; these are not axiom-free results.

The [compact guide](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md#2-folders-and-reading-order) organizes the proof around three inputs: short forms, enough forms, and integral forms being long. Brox's fixed-modulus prime-number-theorem route (26 November) simplifies the analytic endgame; Rubinstein's v1.5 outline (27 November, §6) reports recompilation replacing $18480$ by $1680$. [Chapter 3's interface comparison](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) distinguishes these tasks and retains the $d=839,p=11$ obstruction to a literal substitution. Outlines and external recompilation reports provide sources; they do not automatically change the pinned parameters, frozen signatures, or axiom audit used here.

**Citation card.** The public SOTA baseline is the 25 November `grh-compact` snapshot: it is the compact source to beat, not the older 175,187-module release. The three green anchors are [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), [Dirichlet right-half-plane nonvanishing](lean:D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re), and [Dirichlet critical-line zeros](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re). Each link names a frozen theorem GID on the pinned `trureturing@dev` revision; `LEAN ✓` applies only to that exact declaration and its stated quantifiers. Brox's fixed-modulus route and Rubinstein's $18480\to1680$ report are simplification directions; they are not a replacement frozen proof, and the $d=839,p=11$ splitting obstruction still has to be discharged. General Dedekind/Hecke/Artin GRH, zero simplicity and pair correlation, an independent spectral construction, and a complete independent human-readable proof remain `OPEN`.

| Object | Existing conclusion | Outstanding obligation |
| --- | --- | --- |
| Classical $\zeta$ and all Dirichlet $L$-functions | RH and Dirichlet GRH in the frozen GIDs above, `LEAN ✓` | Preserve the nontrivial-zero, open-strip, and principal-character pole qualifications when using them. |
| Dedekind $\zeta_K$ | [Every finite abelian $K/\mathbb Q$](appendix-i-cyclic-hecke-cutouts.md) follows by the full primitive Dirichlet factorization, a written deduction (`ARGUED`) | General number-field ERH remains `OPEN`; cyclic over an arbitrary base is broader than abelian over $\mathbb Q$. |
| General Hecke, Artin, and higher-rank automorphic $L$-functions | [I.2's norm descent and cubic-resolvent example](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke) identify unreduced factors | New zero control for irreducible dihedral factors and more general non-abelian and higher-rank families, `OPEN`. |
| Zeta-zero simplicity, full pair correlation, and an independent spectral construction | The critical-line theorem permits positive analytic multiplicities | Prove $m(\rho)=1$, full pair correlation, or an arithmetic operator with spectral identification that does not assume zero locations; each remains `OPEN`. |
| An independent complete human-readable proof | Reading guides and an outline from A/B/C to the endgame exist | Independently supply and check all arithmetic inputs A/B/C; an outline and Lean kernel acceptance meet different obligations, `OPEN`. |

The simplicity distinction has a direct calculation (`ARGUED`). Locally write $f(s)=(s-\rho)^m g(s)$, with $m\ge1$ and $g$ holomorphic, $g(\rho)\ne0$. Then $f'/f=m/(s-\rho)+g'/g$. The logarithmic derivative has a simple pole for every $m$; its residue records the multiplicity. Excluding poles off the critical line therefore does not force simple zeros on it. Similarly, the [finite-support CM certificates in I.3–I.6](#sec-ou-appi-index) cover their specified test domains. Weil positivity for arbitrary support still requires proof and cannot inherit the Dirichlet-GRH badge.

## Finite Wick Pairings at a Shared Vacuum: Counting Repeated Modes {#sec-ou-appi-finite-wick}

`ARGUED` **Manual derivation, not compiled in Lean.** Connecting a prime grid to a bosonic spectral model begins with a finite question: what do the square-root occupation factors count when the same mode can occur twice at once? The calculation below uses neither RH, GRH nor the prime number theorem; it compares two explicitly defined finite matrices.

Take a nonempty finite mode set $i=1,\ldots,q$, energies $0<t_i\le1$, masses $a_i>0$, and put

$$
\nu=\sum_{i=1}^q a_i\delta_{t_i},\qquad
M=\sum_{i=1}^q a_i,\qquad d=\max_{1\le i\le q}a_i.
$$

Each arm has nonzero occupation vectors $\mathbf n\in\mathbb N^q$ satisfying $\sum_i n_it_i\le1$; the two arms share a single vacuum $\Omega$. A path can pass between arms only through the vacuum. On an allowed particle-addition edge, the real symmetric matrix $B$ has weight

$$
B_{\mathbf n,\mathbf n+\mathbf e_i}
=\sqrt{a_i(n_i+1)}.
$$

A vacuum edge uses the same formula with $\mathbf n=0$, once in each arm; the matrix diagonal is zero. The positive minimum energy makes the vertex set finite. Restricting each $n_i$ to $0$ or $1$ gives a principal submatrix $H$, the hard-core model. Define the moments at the root by

$$
\beta_k=\langle\Omega,B^k\Omega\rangle,\qquad
\eta_k=\langle\Omega,H^k\Omega\rangle.
$$

### Pairings, Energy and the Arm Choice for Each Excursion {#sec-ou-appi-wick-pairings}

Given a perfect pairing $\pi$ of $\{1,\ldots,2m\}$, orient each pair $j=(u_j,v_j)$ with $u_j<v_j$: the first position creates a particle and the second annihilates it. Write

$$
\begin{aligned}
O_r(\pi)&=\{j:u_j\le r<v_j\},\qquad 0\le r\le2m,\\
P_\pi&=\left\{\mathbf t\in[0,1]^m:
\sum_{j\in O_r(\pi)}t_j\le1\text{ for every }r\right\}.
\end{aligned}
$$

Let $e(\pi)$ count excursions of $|O_r(\pi)|$ from zero to its first return to zero. The exact formula is

$$
\beta_{2m}=\sum_{\pi}2^{e(\pi)}
\int_{[0,1]^m}\mathbf1_{P_\pi}(\mathbf t)
\,d\nu(t_1)\cdots d\nu(t_m),\qquad m\ge1.
$$

To check repeated-mode multiplicities, expand the occupation paths returning from vacuum to vacuum. For a fixed mode $i$, each occupation level is crossed upward and downward equally often. The product of all creation and annihilation factors therefore equals the product of that mode's occupation counts just before annihilation, multiplied by $a_i$ raised to the number of creations. Each occupation count is exactly the number of choices of an active particle of that mode to annihilate. Label particles by their creation positions and pair each annihilation with the chosen label. This gives the formula term by term; repeated modes are already counted, with no additional factorial multiplier or divisor.

Every nonempty excursion stays in one arm; returning to the vacuum permits a fresh arm choice. There are exactly $2^{e(\pi)}$ choices. The total energy at each step is the sum of the active particles' energies, so the complete cutoff is precisely $P_\pi$. The binary arm choice belongs to an entire excursion, not to each edge.

### Hard-Core Occupancy Excludes Only Simultaneously Active Repeated Labels {#sec-ou-appi-wick-collisions}

Expand the integral as a finite sum over mode labels $i_1,\ldots,i_m$. The formula for $\eta_{2m}$ is the same sum, with the additional condition

$$
i_j\ne i_k\quad\text{whenever }j\ne k
\text{ and }[u_j,v_j)\cap[u_k,v_k)\ne\varnothing.
$$

At each annihilation in a hard-core path, there is a unique active creation label of the same mode. Particles with disjoint lifetimes may reuse a mode; requiring all pair labels to be globally distinct would remove valid paths. Both matrices are bipartite by particle-number parity, so all odd root moments vanish, while $\beta_0=\eta_0=1$ and $\beta_2=\eta_2=2M$.

For $m\ge2$, every discrepancy lies on a diagonal where at least two labels agree. For two fixed labels, dropping the energy constraints bounds their contribution by

$$
\sum_i a_i^2 M^{m-2}\le dM^{m-1}.
$$

There are $(2m-1)!!$ perfect pairings, at most $\binom m2$ pairs of labels, and $2^{e(\pi)}\le2^m$. All terms are nonnegative, so a union bound gives

$$
0\le\beta_{2m}-\eta_{2m}
\le2^m(2m-1)!!\binom m2\,dM^{m-1}.
$$

This includes every path with four, six or more occurrences of the same mode. At fourth order, a direct calculation gives the sharper identities

$$
\begin{aligned}
\beta_4&=4M^2+4\sum_{i,j}a_ia_j\mathbf1_{\{t_i+t_j\le1\}},\\
\beta_4-\eta_4&=4\sum_i a_i^2\mathbf1_{\{2t_i\le1\}}.
\end{aligned}
$$

Of the three pairings, $(12)(34)$ has two excursions and contributes $4M^2$; $(13)(24)$ and $(14)(23)$ each have one excursion and require room for two particles at once. For a single mode of mass $a$, the hard-core fourth moment is always $4a^2$; the bosonic fourth moment is $8a^2$ when $t\le1/2$ and $4a^2$ when $t>1/2$. Equality at the energy boundary retains the double-occupation paths.

### What Does This Finite Calculation Supply for the Prime Grid? {#sec-ou-appi-wick-native-boundary}

Let $X\ge2$, $L=\log X$, use every prime $p\le X$ as a mode, and set

$$
t_p=\frac{\log p}{L},\qquad
a_p=\frac{(\log p)^2}{pL^2}.
$$

Hard-core occupations are exactly squarefree prime sets with product at most $X$. Thus $H$ is precisely the two-arm squarefree graph with one shared root: an edge $n\leftrightarrow np$ satisfies $p\nmid n$, $np\le X$, and has weight $\log p/(\sqrt p\,L)$. The largest mode mass satisfies

$$
d_L\le\frac{4}{\exp(2)L^2},
$$

because $v^2\exp(-v)$ has maximum $4/\exp(2)$ on $v\ge0$. Once a separate arithmetic estimate supplies a uniform bound for $M_L$, the collision estimate makes the difference of every fixed root moment tend to zero. It does not by itself give convergence of infinite-dimensional operator norms or identify the entire spectrum.

Reaching the full Weil form still requires exact localization of native smooth test functions, arithmetic control of every prime power and opposite-arm edge, spectral and operator-norm comparisons for the continuum field, and Gamma/pole estimates on the same test domain. These are separate interfaces; this section has not compiled them as Lean theorems. Finite pairing is not an independent RH proof, does not extend to general Dedekind/Hecke/Artin GRH, and does not establish zero simplicity. It explains one checkable combinatorial mechanism in the direct arithmetic spectral route, with a scope distinct from the frozen baseline above.

## I.0 Thematic Directory and Evidence Boundaries {#sec-ou-appi-index}

The studies progress from **local inert-prime bounds and common prefactors (I.1, I.1.1) $\to$ Hecke special values, central characters, and the GRH norm-descent frontier (I.2–I.2.5) $\to$ CM explicit formulas, Weil localization, and multilevel Schur certificates (I.3–I.6)**:

| Section | Entry | Core Scope | Role in Mathematical Physics & Arithmetic Spectra |
| :---: | :--- | :--- | :--- |
| **I.1** | [Local Coefficient Bounds at Inert Primes](appendix-b-inert-theta-coefficients.md) | Integrality and magnitude bounds for local theta-lift coefficients at inert primes | Non-Archimedean local-factor constraints on automorphic volume ratios |
| **I.1.1** | [Common prefactors and absolute scales in theta chains](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor) | Original seesaw common factors, denominator clearance, absolute scales and the lifted composite of one row | Connects local coefficients to one family's volume bounds under original Good, free-level and effective-input conditions |
| **I.2** | [Hecke Special Values, Norm Descent, and the GRH Frontier](appendix-b-hecke-frontier.md) | Mixed Rallis inner-product formulas, split-place Hecke polynomial orthogonality, Cayley zero-phase gains, and the boundary between finite-order norm descent to Dirichlet GRH and unreduced characters | Automorphic Hecke spectral separation, Rallis inner products, and the reach of proved Dirichlet GRH |
| **I.2.1** | [Chosen-Level Central Characters and Hecke Projections](appendix-b-hecke-central-characters.md) | Central-character decomposition and Hecke eigenspace projections at selected principal levels | Central-symmetry sector reduction and Hecke spectral projectors |
| **I.2.3** | [Cyclic Class Fields and the Finite-Order Hecke Zero Boundary](appendix-i-cyclic-hecke-cutouts.md) | Full local factors, cyclic cutouts, nonnegative zero orders, the abelian-over-$\mathbb Q$ case, and the three-function $A_5$ reduction | The coupled Hecke/Dedekind frontier and off-line Artin divisor confinement; on-line poles remain a separate gap |
| **I.2.4** | [Positive Hecke Factors for a Degree-Twenty Subfield of an A5 Extension](appendix-i-a5-positive-factors.md) | Single-input zero-location reduction and the conductor and gamma-factor comparison | Arithmetic and analytic cost of the Hecke inputs |
| **I.2.5** | [A5 Artin Orders and Exact Pick and Schur Tests](appendix-i-a5-orders-and-pick-tests.md) | Local Artin order bounds, exact pole tests, and finite-precision obstructions | What selected Hecke inputs and sampled kernels can certify |
| **I.3** | [CM Prime Errors, Explicit Formulas, and Weil Positivity](appendix-b-cm-arithmetic-tests.md) | Prime error terms, explicit-formula checks, and Weil quadratic-form positivity tests for CM $L$-functions | Prime-zero explicit formulas and spectral positivity (quantum-chaos trace duality) |
| **I.4** | [CM Weil Localization and Short-Window Obstructions](appendix-b-cm-localization.md) | Sign obstructions and resolution lower bounds for CM Weil positivity inside short spectral windows | Localization barriers for band-limited test functions in spectral positivity |
| **I.5** | [CM Cell Schur Certificates and Inverse Bounds](appendix-b-cm-schur-inverses.md) | Schur-complement positivity certificates and certified inverse operator-norm bounds on CM Gram matrices | Gram–Schur positivity certificates and linear-inversion conditioning |
| **I.6** | [CM Multilevel Elimination and Signed Gamma Comparison](appendix-b-cm-multilevel-schur.md) | Multilevel block Schur elimination and signed Gamma-factor comparison bounds | Multiscale block elimination and Archimedean Gamma-factor weight calibration |

From the local integrality in I.1, [I.1.1](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor) explains how one normalization serves every twist while retaining vacuum, jet and restriction scales. It gives a conditional handwritten derivation and states the remaining primitive-program, same-family-certificate and physical-correspondence obligations.

For the six-tier epistemic ledger and live declaration statistics governing these automorphic interfaces, return to [Chapter 3 §3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) and [Appendix B](appendix-b.md); for direct Riemann zero-window counting constants and prime smoothing without theta lifts, see [Appendix C](appendix-c.md).
