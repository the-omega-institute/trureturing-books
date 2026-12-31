# 31.9 The Minimal Circular-Arc Spacetime Body and the Riemann Critical-Line Equatorial Spectral Law: 0 · 1/2 · 1 Isomorphism, m-Step Theta-Lift Seesaw Balance, and Off-Line Breaking {#sec-ch31-minimal-arc-body-and-riemann-equatorial-seesaw}

> *"The minimal circular-arc body ($\mathcal{B}_\Omega$) is the geometric cavity carrying causal evolution, while the Riemann Hypothesis ($\operatorname{Re}(\rho) \equiv \frac{1}{2}$) is the equatorial self-dual spectral conservation law ensuring that this cavity closes without corner creases under discrete prime weaving rather than degenerating into a flat polyhedron."*

From the corner-free primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$ carved by the conjugate double-arc loop `0 ⇉ 1/2 ⇉ 1` in [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md), across the arithmetic edifice built step by step in [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)–[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) from prime-arc path integrals, Adelic error reclamation, Riemann's 1854 + 1859 spectral polishing, and prime-register / zero-eigenmode duality to primorial cascade bootstrap and the finite register cap, the crowning question of Chapter 31 strikes straight at the deepest joint uniting geometry and number theory: **what exact structural isomorphism and variational seesaw law bind the causal spacetime cavity $\mathcal{B}_\Omega$ to the Riemann critical-line law pinning every nontrivial zero to $\operatorname{Re}(\rho) = \frac{1}{2}$?**

Before unfolding the mathematics, we state **the terminological boundary and four-tier epistemological contract** up front: First, **"minimal circular-arc body" ($\mathcal{B}_\Omega$)** is not a pre-existing classical textbook term; it is the elementary causal spacetime cell defined within `OmegaMath` ([§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)) by joining past pole `0` and future pole `1` along conjugate minimal circular arcs, and synthesizing its equatorial waist geometry with critical-line spectral conservation and $\theta$-lift seesaw balance is designated **`MODEL` (interpretive model, [@def-ch31-arc-body-riemann-seesaw-duality])**. Second, by contrast, the **Riemann Hypothesis** ($\operatorname{Re}(\rho) = \frac{1}{2}$) is a central theorem of classical number theory—for which mathematician Levent Alpöge released on November 20, 2026 a `175,187`-module Lean 4 formalization of both the classical Riemann Hypothesis (RH) and the Dirichlet Generalized Riemann Hypothesis (Dirichlet GRH) (`alpo.ge/remark.pdf`, independently replayed by `lean4lean`, `nanoda`, and `con-leche`), and whose ~`76,000`-line compact edition (`lsernau/grh-lean` `grh-compact`, following the same Stepanov / $\theta$-lift covolume method) has been imported and frozen in our pinned `trureturing@dev` lockfile under `D5/S3/Zeros/GRH` ([`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re); see [§22.4](ch22-s04-critical-line-and-rh.md) [@conj-riemann-hypothesis] and [@rem-ch31-alpoge-landau-seesaw-literature] below). Third, eight pure `OmegaMath` theorems with strictly empty transitive axiom closure (`axioms = []`) anchoring orthogonal dual-arc volume excess, the `1/2` equatorial rational 2-jet, compact prime-rotor Hecke traces, and finite simplicial loop exactness are assembled in [@thm-ch31-arc-rh-omega-axiom-free-anchors] (blue **`LEAN ✓ · Axiom-free`** badge), paired with ten general frozen theorems anchoring completed-$\xi$ reflection and endpoints, Cayley unit-circle midline unitarity, the unconditional integrated explicit formula and RH square-root threshold, the rational Adelic product formula, power-sum Toeplitz circle positivity, and classical RH alongside Dirichlet GRH in [@thm-ch31-arc-rh-critical-adelic-explicit-anchors] (green **`LEAN ✓`** badge). Fourth, the AM–GM square-root seesaw minimum, ramp-kernel smoothing integral, and exact $X = 64$ seesaw and counterfactual off-line tearing audits carry **`manual derivation` / `NUM`** ([@ex-ch31-seesaw-ramp-and-offline-tear-audit]), whereas Hilbert–Pólya self-adjoint operators and unrestricted GUE number variance ([@prob-ch31-hilbert-polya-and-full-gue-duality]), independent elementary Schur–Hermite–Biehler modifiers ([@prob-ch34-schur-hb-kernel-positivity-bridge]), multiplicative-tree shift-entanglement area laws ([@prob-ch34-arithmetic-pivot-area-law]), zero simplicity, general number-field `ERH` / higher-rank `Grand RH`, and continuum 4D spin-$2$ gravitational dynamics ([@prob-ch34-gravity-dynamics-and-coupling]) are not implied by this proof and remain strictly red **`OPEN`**.

---

## 31.9.1 The 0 · 1/2 · 1 Topological Isomorphism: The Critical Line as the Equatorial Waist Ring of the Minimal Circular-Arc Body {#sec-ch31-9-1}

We begin by recording the eight strictly zero-axiom theorems (`axioms = []` at the pinned `trureturing@dev` commit) anchoring orthogonal dual-arc volume excess, the `1/2` equatorial rational 2-jet, compact quaternion prime-rotor lattices, and finite simplicial coboundary exactness, each carrying the blue **`LEAN ✓ · Axiom-free`** badge:

::: {.theorem #thm-ch31-arc-rh-omega-axiom-free-anchors title="Zero-Axiom Orthogonal-Triad Quarter Volume Excess, Self-Dual Equatorial Rational 2-Jet & Cubic Nilpotency, Hurwitz Core & p = 5 Rotor Six-Degree Hecke Traces, and Simplicial Loop & Two-Cochain Exactness" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
Across the zero-axiom Bargmann–Gram, second-order rational jet, Hurwitz and Chebyshev–Hecke prime-rotor, and simplicial coboundary modules of `OmegaMath`, the following four groups of eight axiom-free propositions hold:

1. **Orthogonal Dual-Arc Triad Quarter Volume Excess** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)): The canonical integral quaternion triad $\mathbf{1} = (1,0,0,0)$, $p_{1/2} = (1,1,0,0)$, and $q_{1/2} = (1,0,1,0)$ satisfies $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$ under `IntRatio.Equivalent`;

2. **Self-Dual Equatorial Second-Order Rational Fidelity Jet and Infinitesimal Cubic Nilpotency** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): Under `Jet2.Equivalent`, the fidelity jet at `IntRatio.one` ($x_0 = 1$) satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$, and the first-order generator `Jet2.var` satisfies `(Jet2.var · Jet2.var) · Jet2.var ≈ Jet2.zero`;

3. **Hurwitz Twelve-Core Doubled Norm Four and $p = 5$ Rotor Norm & Six-Degree Hecke Trace Table** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five), [`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)): Every Hurwitz core lattice unit `u : Hurwitz.Core` satisfies `u.doubled.normSq = 4`; every $p = 5$ generator `g : S5.Generator` satisfies `g.coordinates.normSq = 5` and ray fidelity `g.coordinates.kappa = 1/5`; and the recursive rational Hecke trace table `S5.traceTable` (`a(n)/5^n` with $a_0=1, a_1=-1, a_{n+2}=-6a_{n+1}-25a_n$) across degrees $n = 1\dots 6$ equals $-\frac{1}{5}, -\frac{19}{25}, +\frac{139}{125}, -\frac{359}{625}, -\frac{1321}{3125}, +\frac{16901}{15625}$;

4. **Finite Dual-Arc Closed-Loop Vanishing and Choice-Free Simplicial Two-Cochain Exactness** ([`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any `G : AddCommGroup A` obeying `laws : G.Laws`, every $0$-cochain $f : C^0(V, A)$, vertex $\mathrm{base} \in V$, and closed loop $\mathrm{chain} : \operatorname{VertexChain}(V, \mathrm{base}, \mathrm{base})$ satisfy $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$; and every $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$.
:::

::: proof
Clauses 1 and 2 reduce directly to exact integer cross-multiplication under `IntRatio.Equivalent` and `Jet2.Equivalent`, evaluating the $3 \times 3$ Gram determinant over squared-norm product $1 \cdot 2 \cdot 2 = 4$ to $\frac{1}{4}$ and verifying $(1 + (1 + \eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ alongside $\eta^3 \equiv 0$ by finite rational inversion.

Clause 3 checks squared norms $4$ and $1^2 + (\pm 2)^2 = 5$ across the finite constructors of `Hurwitz.Core` and `S5.Generator` together with the six-degree Chebyshev–Hecke trace recurrence; Clause 4 inducts structurally on finite vertex chains to cancel interior vertices at `first = last = base`, and witnesses two-cochain exactness without choice via the explicit vertex-cone homotopy $e(x, y) := F(\mathrm{base}, x, y)$ and $d_1 H_2 + H_3 d_2 = \mathrm{id}$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch31-hurwitz-prime-metacommutation title="Metacommutation of Hurwitz prime rotors"}
**Literature result, not formalized in this book.** Let $P,Q$ be Hurwitz prime rotors of distinct prime norms $p,q$. Swapping the order of the norms rewrites $PQ$ as $Q'P'$, with norms $q,p$. A unit and its inverse may be inserted between the two factors. For fixed $Q$, the map $P\mapsto P'$ permutes the classes modulo left multiplication by units. For odd $p$, there are $p+1$ classes and the permutation has sign equal to the Legendre symbol $\left(\frac{q}{p}\right)$. See [H. Cohn and A. Kumar, *Metacommutation of Hurwitz Primes* (2015), Theorem 1.1](https://doi.org/10.1090/S0002-9939-2014-12358-6).

The six primes in [§30.11.2](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-2) give $25$ ordered pairs with $p\in\{3,5,7,11,13\}$, $q\in\{2,3,5,7,11,13\}$, and $q\ne p$. For each pair, enumerate the Hurwitz integers of norm $q$ and compute the permutation of projective norm-zero directions over $\mathbb F_p$ under $v\mapsto Q^{-1}vQ$. All $4{,}344$ permutations have the sign given by the quadratic character (finite computation, using Theorem 3.1 of the same paper). The calculation takes the register primes and the Hurwitz integers as inputs. The subdivision rule, model inputs, and the occurrence of the six smallest primes at depth three require their own arguments.

**The sign reads the norm (manual derivation).** Take a Hurwitz integer $Q$ with $p\nmid N(Q)$. In the split matrix algebra modulo $p$, its reduction $A$ is invertible and has determinant $N(Q)\bmod p$. Label each prime rotor of norm $p$ up to left units by the kernel line of its reduction. Right multiplication by $A$ sends a kernel line $\ell$ to $A^{-1}\ell$. This extends the metacommutation permutation to every norm coprime to $p$. [Cohn and Kumar, §§2–3](https://arxiv.org/html/1307.0443#S3)

Elementary shears generate the matrices of determinant one. A nonidentity shear fixes one point on the projective line and cycles the other $p$ points, giving an even permutation. This leaves the diagonal matrices $\operatorname{diag}(a,1)$ to check. Such a matrix fixes $0$ and $\infty$ and multiplies each nonzero coordinate by $a$. A primitive root $a$ gives a cycle of length $p-1$, whose sign is negative. By multiplicativity the permutation has sign $\chi_p(N(Q))$, where $\chi_p(n)=\left(\frac{n}{p}\right)$. Taking the inverse preserves the sign. This reading is a quadratic character of the register, depending only on the norm's square class.

**Summing by norm (manual derivation).** Sum the signs at each norm and divide by the multiplicity of $24$ units. Set $\chi_p(n)=0$ for norms divisible by $p$. The norm-sphere count in [§23.5](ch23-s05-quaternion-diophantine-skeleton.md) gives the coefficient $\chi_p(n)\sigma_{\mathrm{odd}}(n)$. Expand the odd-divisor sum with $n=dm$ to obtain, for $\operatorname{Re}s>2$,
$$
\sum_{n\ge1}\frac{\chi_p(n)\sigma_{\mathrm{odd}}(n)}{n^s}
=\bigl(1-\chi_p(2)2^{1-s}\bigr)L(s,\chi_p)L(s-1,\chi_p).
$$

The zeros of the first $L$-factor in $0<\operatorname{Re}s<1$ have real part $1/2$. The zeros of the second in $1<\operatorname{Re}s<2$ shift to real part $3/2$. This uses the Dirichlet statement in [@conj-riemann-hypothesis] for the quadratic character $\chi_p$. Quadratic reciprocity identifies its field as $\mathbb Q(\sqrt{(-1)^{(p-1)/2}p})$.

**Counting fixed lines (manual derivation).** Fix an odd prime $p$. For $p\nmid n$, set
$$
F_p(n)=\frac1{24}\sum_{N(Q)=n}\#\{\ell:A^{-1}\ell=\ell\}.
$$
Each $Q$ acts on kernel lines through the same matrix $A$ modulo $p$, so sum over the lines first. Write $\mathcal O$ for the Hurwitz order. The preimage in $\mathcal O$ of the matrices that preserve $\ell$ is an Eichler order $R_\ell$ of level $p$ in the quaternion algebra of discriminant $2$. Fix one reference line and call its stabilizer order $R$. The Hurwitz order has one one-sided ideal class, so right $R$-ideal classes correspond to $\mathcal O^\times$-orbits in $\mathbb P^1(\mathbb F_p)$, with left orders $R_\ell$. To see this, first extend an ideal to $\mathcal O$ and normalize by a principal generator. The remaining local choice is at $p$ and is specified by a line in $\mathbb P^1(\mathbb F_p)$. Changing the generator acts on that line by $\mathcal O^\times$. Its orbit has size $24/|R_\ell^\times|$. Thus $F_p(n)$ sums $\#\{Q\in R_\ell:N(Q)=n\}/|R_\ell^\times|$ over the orbit representatives. This is the trace of the Brandt matrix. [Voight, Definition 41.2.4 and Lemma 41.2.7](https://doi.org/10.1007/978-3-030-56694-4_41)

**From the Brandt trace to weight-two coefficients (literature result, not formalized in this book).** For $\gcd(n,2p)=1$, Pizer's Theorems 4 and 5 give the trace as $\sigma_{\mathrm{odd}}(n)$ on the constant subspace plus the Hecke trace on the $2$-new weight-two cusp space of level $2p$. The weight-two cusp spaces of levels $1$ and $2$ vanish, so only normalized newforms of exact level $2p$ contribute. For even norms write $n=2^r m$ with $m$ odd. The local ideal of norm $2^r$ is unique, so the eigenvalue on the constant subspace at $2$ is $1$. In the cuspidal part, invariance under the local maximal order's units gives an unramified character $\mu\circ\operatorname{nrd}$. The double coset of norm $2$ acts by $\mu(2)$. The local Jacquet–Langlands correspondence sends it to $\mathrm{St}\otimes\mu$, with $a_f(2)=\mu(2)$ in weight two. Multiplying by the eigenvalue for $m$ gives $a_f(n)$. Hence
$$
 F_p(n)=\sigma_{\mathrm{odd}}(n)+\sum_f a_f(n),\qquad p\nmid n .
$$
The sum runs over the normalized eigenforms in the new subspace, with each conjugate eigenform included. The frozen theorem cited above applies to quadratic Dirichlet factors. The critical-line problem for these weight-two cusp-form $L$-functions remains open. [Pizer, Theorems 4 and 5](https://doi.org/10.2969/jmsj/02840689) · [Martin, Theorem 1.1 and §2.2](https://kimballmartin.github.io/papers/basis-prob.pdf) · [Dieulefait and Soto, Lemma 4.3](https://doi.org/10.4171/rmi/990)

For a finite check, take $p\in\{3,5,7,11,13\}$ and $n\le120$ with $p\nmid n$. Scalar matrices fix all $p+1$ lines. For nonscalar matrices, the quadratic character of the characteristic discriminant determines the fixed-line count. The cusp terms come from elliptic-curve point counts for one newform of level $14$ and two of level $26$. The new subspaces for the other three levels vanish. Both counts agree for all $500$ pairs $(p,n)$, including even norms. In the order of the primes above, $F_p(1)$ counts $1,1,2,1,3$ unit orbits.
:::

Now place side by side the dual-arc meridian locus of the primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$ over $u \in [0, 1]$ ([§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)) and the analytic reflection structure of completed $\xi(s) = \operatorname{xiReading}(s)$ across the critical strip $\operatorname{Re}(s) \in [0, 1]$ (`MODEL` + `manual derivation` + `LEAN ✓`):

$$
\begin{aligned}
\left(u - \frac{1}{2}\right)^2 + \left(\lvert w\rvert + \frac{1}{2}\right)^2 &= \frac{1}{2} \qquad (u \in [0, 1]), \\
w_+\!\left(\frac{1}{2} + x\right) &= \frac{\sqrt{2} - 1}{2} - \frac{\sqrt{2}}{2}\,x^2 - \mathcal{O}(x^4),
\end{aligned}
$$

$$
\begin{aligned}
\operatorname{xiReading}(1 - s) &= \operatorname{xiReading}(s), \qquad \operatorname{xiReading}(0) = \operatorname{xiReading}(1) = \frac{1}{2}, \\
\left\lVert\frac{\rho - 1}{\rho}\right\rVert = 1 &\Longleftrightarrow \operatorname{Re}(\rho) = \frac{1}{2}.
\end{aligned}
$$

On the geometric side, take the filled meridional section $|w|\le h(u)$, where $h(u)=\sqrt{1/2-(u-1/2)^2}-1/2$. The axial readout $(u,w)\mapsto u$ collapses the transverse interval $[-h(u),h(u)]$ to one point. An estimate of $w$ from $u$ alone has worst-case error at least $h(u)$, since the two endpoints are $2h(u)$ apart. The estimate $0$ attains that bound. The projection is nonexpansive in the Euclidean norm. The transverse reconstruction error reaches its maximum $(\sqrt2-1)/2$ at the equator.

On the arithmetic side the axial readout is $\rho\mapsto\operatorname{Re}\rho$. For $s=1/2+\delta+it\ne0$, the signed deviation of the squared Cayley modulus from the unit circle is

$$
\left|\frac{s-1}{s}\right|^2-1
=-\frac{2\delta}{(1/2+\delta)^2+t^2}.
$$

At fixed nonzero $\delta$, the magnitude decays as $|t|^{-2}$ as $|t|$ grows. By [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), every nontrivial zero has $\delta=0$ in this axial coordinate. The three anchors compare the axial intervals and their reflections. To record the zero heights as well, choose a coordinate chart on the outer circle of each transverse section of the revolved body. For $0<u<1$ and $t\in\mathbb R$, set

$$
q(t)=1-\frac{1}{1/2+it},
\qquad
E(u,t)=(u,h(u)q(t)).
$$

The phase $q(t)$ runs through the unit circle with $1$ removed. Given $E(u,t)=(u,w)$, take $q=w/h(u)$ and recover the height from $t=\operatorname{Im}(1/(1-q))$. Transporting each zero through this chart preserves its multiplicity. The reflection $u+it\mapsto1-u+it$ keeps $q$ and takes the axial position to $1-u$. Classical RH thus places the transported points on the equator $u=1/2$, where the normalized azimuth $q$ equals the Cayley image of the zero. An off-axis point can also be recovered from $(u,w)$. Retaining only $q$ discards $u$.

**Height ambiguity after phase normalization (hand derivation).** For a strip input $s=1/2+\delta+i\gamma$, where $|\delta|\le1/2$ and $\gamma>1$, the normalized value of $z=(s-1)/s$ has the phase of $\gamma^2-1/4+\delta^2+i\gamma$. Let $\gamma'>0$ be the unique solution of

$$
\gamma'-\frac1{4\gamma'}=\gamma-\frac1{4\gamma}+\frac{\delta^2}{\gamma}.
$$

The left side is strictly increasing from minus infinity to infinity. The left and right sides are the phase cotangents, real part over imaginary part, of $q(\gamma')$ and $z$ respectively. The phase of $z$ has cotangent $\gamma-1/(4\gamma)+\delta^2/\gamma$. The normalized value of $q(\gamma')$ has the phase of $\gamma'^2-1/4+i\gamma'$, with cotangent $\gamma'-1/(4\gamma')$. Both imaginary parts are positive, so $z/|z|=q(\gamma')$ exactly. Subtracting gives $(\gamma'-\gamma)\bigl(1+1/(4\gamma\gamma')\bigr)=\delta^2/\gamma$, that is, $\gamma'-\gamma=\delta^2/(\gamma+1/(4\gamma'))$. Thus the normalized reading admits an equatorial explanation at a shifted continuous height. The two signs of $\delta$ give the same normalized reading at each fixed height. If $\gamma$ is known independently, write $\theta_\delta(\gamma)=\arctan\!\bigl(\gamma/(\gamma^2-1/4+\delta^2)\bigr)$. The arctangent subtraction formula and $(\gamma^2-1/4)^2+\gamma^2=(\gamma^2+1/4)^2$ give the exact phase decrease $\theta_0(\gamma)-\theta_\delta(\gamma)=\arctan\!\bigl(\gamma\delta^2/((\gamma^2+1/4)^2+(\gamma^2-1/4)\delta^2)\bigr)=\delta^2/\gamma^3+O(\delta^2/\gamma^5)$. The unnormalized squared modulus above changes at first order in $\delta$. For a half-angle rotor driven by the normalized phase, equality of phase gives equality of the entire terminal angular distribution for every gate depth. Using a zero catalogue constrains the admissible heights in addition to the phase equation. A [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/equator-reading-identities.py) checks these identities.

**Fourth-weighted Cayley moments and the two-point criterion (hand derivation).** The height phase $q(t)$ lies on the unit circle by construction. To test radial deviation, retain the Cayley value $z_\rho=1-1/\rho$ of each actual zero. Sum all nontrivial zeros with multiplicity to form the fourth-weighted moments
$$
m_n=\sum_\rho\frac{z_\rho^n}{\rho^2(1-\rho)^2},\qquad n\in\mathbb Z.
$$
The absolute weight decays as $|t|^{-4}$ with height. The zero count gives absolute convergence at each fixed lag. Reflection $\rho\mapsto1-\rho$ and complex conjugation give $m_{-n}=m_n\in\mathbb R$. Expanding the five terms at each zero gives $m_n=-(\lambda_{n+2}-4\lambda_{n+1}+6\lambda_n-4\lambda_{n-1}+\lambda_{n-2})$ for $n\ge2$, where the derivative-defined Li coefficients are given by the real zero sum $\sum_\rho(1-\operatorname{Re}z_\rho^j)$, with $\lambda_0=0$. The finite sums use a common symmetric cutoff $|\operatorname{Im}\rho|\le T$, counting multiplicities and including both endpoints before taking the limit. [Li coefficients as a zero sum](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Weil/ZeroData/CanonicalLiZeroSum.lean#L472)

By [@conj-riemann-hypothesis], each zero lies on the critical line. The weight is $(t^2+1/4)^{-2}$, so these are moments of a positive measure on the unit circle, $|m_n|\le m_0$, and the absolute truncation error is $O(\log T/T^3)$ uniformly in the lag. For $T\ge5$, use $|\rho^2(1-\rho)^2|^{-1}\le|t|^{-4}$ and the two-sided inverse-fourth-power tail bound with $A=128$ and $L=\log(T+4)$. For an unconditional bound, multiply that tail budget by $(1+1/T)^{|n|}$. Both $z_\rho$ and $z_\rho^{-1}$ have modulus at most $1+1/T$ on the omitted tail. [Inverse-fourth-power tail bound](https://github.com/the-omega-institute/trureturing/blob/de12310548effea808b5e987554faf4e90747a1c/D5/S3/Weil/BurnolGram/ExplicitWeilFourthMomentTail.lean#L199) The converse tests the radial information through boundedness. If an off-line zero exists, reflection gives a maximal Cayley modulus $R>1$. Since $z_\rho\to1$, the outermost modulus has only finitely many distinct phases and is separated from the remaining moduli. Divide $m_n$ by $R^n$. Each outer phase determines one zero. Combine its repeated occurrences by multiplying its weight by the analytic multiplicity. The Cesàro mean of the squared modulus of the finite outer sum tends to the positive sum of squared combined weights, and the remaining terms tend to zero. Hence $\limsup |m_n|^{1/n}=R$ and the two-point Toeplitz determinant $m_0^2-|m_n|^2$ is negative at arbitrarily large lags. Nonnegativity of all these determinants is thus equivalent to RH. Using $q(t)$ in the same test would put every radial input on the unit circle in advance.

**Finite-lag noise test (hand derivation).** Let the observed moments $a_0,\ldots,a_L$ give $T(a)_{ij}=a_{|i-j|}$. Each lag allows a correction of at most $\eta$, shared by all matrix entries on that lag. For $v\in\mathbb R^{L+1}$ put $c_k(v)=\sum_{i=0}^{L-k}v_iv_{i+k}$. A positive semidefinite correction exists exactly when every $v$ satisfies
$$
v^{\mathsf T}T(a)v+\eta\left[c_0(v)+2\sum_{k=1}^L |c_k(v)|\right]\ge0 .
$$
Separating the error box from the positive semidefinite cone gives the criterion for positive semidefinite test matrices $Y$. The criterion depends on $Y$ only through its diagonal sums, which are the coefficients of a nonnegative cosine polynomial. Real Fejér–Riesz factorization writes that polynomial as the autocorrelation of a real vector $v$, so $Y$ may be replaced by $vv^{\mathsf T}$ with the same error budget. All two-point tests can pass while the full record excludes a correction. For $(1,3/4,-3/4)$, the vector $v=(1,-1,1)$ gives a lower bound of $\eta=1/6$, since $v^{\mathsf T}T(a)v=-3/2$ and the budget coefficient in brackets is $9$. The correction $(1/6,-1/6,1/6)$ attains it, and the corrected matrix is $\tfrac74(I-vv^{\mathsf T}/3)$. Section 2 of the [proof note](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md) gives the full argument.

At fixed positive budget $\eta$, add a synthetic quartet related by conjugation and reflection to a positive background of bounded mass. Put one point at $1/2-\delta+it$ with fixed $0<\delta<1/2$ and weight each point by $[\rho(1-\rho)]^{-r}$ for a fixed integer $r\ge1$. The first maximum lag for which no correction exists is $(2r/\delta)t^2\log t+O(t^2)$ (hand derivation). Below the lower estimate the noise can cancel the entire quartet lag by lag. For the upper estimate, choose two lags about $\pi t/2$ apart. At least one retains an outer contribution that exceeds the combined background and noise budget. The fourth Li difference has $r=2$. By [@conj-riemann-hypothesis], the truncation tail of the actual positive spectrum can be included in the observation budget. Section 4 of the [proof note](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md) gives the full proof. A [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.py) checks the expansions it uses, $\log R=\delta/t^2+O(t^{-4})$, $\arg z=1/t+O(t^{-3})$ and $|w|=t^{-2r}(1+O(t^{-2}))$, numerically at several heights.

**Errors in the original Li coefficients (hand derivation).** If the instrument measures $\lambda_j$ before taking centered differences, let $D_r$ map the original coefficients to the moments. Keep $\lambda_0=0$ exact and fold negative indices back using $\lambda_{-j}=\lambda_j$. For a raw error $\|e\|_\infty\le\eta$, the correction budget for a witness $v$ is $\eta\|D_r^{\mathsf T}d(v)\|_1$, where $d(v)=(c_0(v),2c_1(v),\ldots,2c_L(v))$. Substituting this budget into the inequality above gives the exact positive semidefinite repair criterion. Contributions from overlapping differences are added at each original coordinate before taking its absolute value. For example, with fourth differences and $L=1$, the witness $v=(1,1)$ has original coefficient weights $(2,4,-2)$. The moment record $(5/8,-7/8)$ requires a raw correction radius of exactly $1/16$, attained by the correction $(1,1,-1)/16$.

For the same original readings and a common symmetric cutoff, adjacent orders satisfy
$$
T_L(m^{(r+1)})=G^{\mathsf T}T_{L+1}(m^{(r)})G,
$$
where the columns of $G$ are $e_j-e_{j+1}$. Thus at the same maximum original coefficient index, with the same admissible raw corrections and cutoffs at both orders, rejection of positive semidefinite repair at the higher order implies rejection at the lower order. Increasing the difference order can reduce the spectral tail while restricting the lower-order matrix test to the range of $G$. Zero by zero, $-(z-1)^2/z=2-z-1/z=1/(\rho(1-\rho))$, so $m^{(r+1)}_n=2m^{(r)}_n-m^{(r)}_{n+1}-m^{(r)}_{n-1}$, which is the entry of $G^{\mathsf T}T_{L+1}(m^{(r)})G$. Pascal's rule for the binomial coefficients gives the same identity for noisy raw coefficients with the even extension, and $G^{\mathsf T}XG$ preserves positive semidefiniteness, which gives the implication (hand derivation, Section 3 of the [proof note](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md)).

Two synthetic quartets with the same off-line displacement and heights $t,t+b$ can have nearly opposite growing contributions. Fix $\delta$, a positive per-lag error budget, and an upper bound on the background mass. Allow $0\le b\le B$ for fixed $B>0$. With fourth weights, the worst-case first unrepairable lag is
$$
\frac{t^2}{\delta}\left(4\log t+\log\log t\right)+O(t^2).
$$
Choosing $b\sim\pi\delta/(4\log t)$ puts the two growing terms in opposition at the target lag. At $xt^2$ lags earlier their combined signal is at most $O(xe^{-\delta x})+o(1)$, so a sufficiently early prefix can all be repaired within budget. Conversely, searching two short windows separated by order $t^2$ yields a carrier peak that retains at least order $1/\log t$ of the growing amplitude. If $b$ has a fixed positive lower bound, the retained fraction is bounded below by a positive constant, and the additional $\log\log t$ term drops out. (Hand derivation. This is the case $P=1+z$, $m=1$ of the next paragraph; see Section 5 of the [proof note](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md).)

For equally spaced heights, encode the multiplicities by a fixed nonzero polynomial $P(z)=\sum_j c_jz^j$, with $c_j$ quartets at height $t+jb$. **Hand derivation.** With the same displacement, error budget and background mass bound, allow $0\le b\le B$ for fixed $B>0$. The worst-case first unrepairable lag is
$$
\frac{t^2}{\delta}\left(4\log t+m\log\log t\right)+O(t^2),
$$
where $m$ is the largest multiplicity of a root of $P$ on the unit circle. Set $m=0$ if there are no such roots. The remainder is uniform in the allowed spacings and backgrounds.

Let $\Delta$ be the change in the phase of the outer Cayley factor from height $t$ to $t+b$. At the critical scale the growing contribution has a complex amplitude with factor $P(e^{in\Delta})$. For $m>0$, tuning $b$ to hit a root of multiplicity $m$ at the target lag brings the residual within budget throughout a sufficiently early prefix. For $m=0$, boundedness of $P$ on the unit circle suffices for the prefix. If the zero-lag mass must be preserved exactly, replace the cluster by uniform circle measure of the same mass. For the upper bound, very small phase steps keep the amplitude near $P(1)>0$. For the other spacings, one of two short windows separated by order $t^2$ yields a carrier peak away from all the roots and retains at least order $(\log t)^{-m}$ of the amplitude. Thus $1+z+z^2$ has the same single $\log\log t$ term as the two-quartet example, while $(1+z+z^2)^2$ has twice that term. These off-line clusters quantify the cost of finite-lag detection. For the actual zero spectrum, [@conj-riemann-hypothesis] gives the critical-line location used above to obtain the positive circle measure and the tail bound uniform in lag. Section 5 of the [proof note](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md) gives the full proof, and a [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.py) checks the phase step $\Delta=-(b/t^2)(1+O(1/t))$ and the unit-circle root multiplicities of these polynomials.

The Euclidean chord on a fixed section measures the sensitivity of this readout. Write $D(t)=t^2+1/4$. Putting the two reciprocal terms in the difference of the phases over a common denominator gives

$$
\bigl\lVert E(u,t)-E(u,t')\bigr\rVert
=\frac{h(u)|t-t'|}{\sqrt{D(t)D(t')}}.
$$

For $|t|,|t'|\le T$ and $T>0$, the ratio of chord length to height difference lies between $h(u)/(T^2+1/4)$ and $4h(u)$. The two bounds are approached as the heights coalesce near $T$ and near $0$, respectively. Reconstruction becomes more sensitive near the tips or as the height range grows. This chart gives one way to transport a given set of zeros. Selecting the spectral points from observables on the arc body itself still requires a dynamical or measurement definition.

On the equator, fix a height window $[T,2T]$ with $T>0$ and use the normalized reading $q(t)$. For a given height separation $d\in[0,T]$, the denominator in the chord formula grows with the two positive heights. The smallest reading chord is therefore attained at $2T-d,2T$. Write this strictly increasing chord length as

$$
G_T(d)=\frac{d}{\sqrt{D(2T)D(2T-d)}} .
$$

If the complex reading has Euclidean error at most $\eta$, the readings of any two feasible true heights are at distance at most $2\eta$. The midpoint of the greatest and least feasible heights has worst absolute error at most $\tfrac12G_T^{-1}(\min(2\eta,G_T(T)))$. The midpoint of the two extremal readings can arise from either true height under that same noise budget, so the bound is optimal. At fixed $T$ and small $\eta$, the leading error is $(4T^2+1/4)\eta$. When the true height belongs to a finite catalogue, take half the largest height difference within the catalogue whose readings are at distance at most $2\eta$. The estimate can still be any real height. (Hand derivation.)

Extend the planar central inversion of the Taiji S-arc to the two transverse coordinates of this chart as $(u,w)\mapsto(1-u,-w)$. The spectral reflection $(u,t)\mapsto(1-u,t)$ preserves $w=h(u)q(t)$, so the two readings differ by $2h(u)$. At the equator, even when the comparison permits any other height in the same positive band, the minimum distance between the two sets of readings is $h(1/2)\sqrt{4-C_T^2}$, where $C_T=|q(T)-q(2T)|$. Indeed, $|q(t)+q(t')|^2=4-|q(t)-q(t')|^2$, and the monotone Cayley argument gives its largest chord at the band endpoints. With a common Euclidean noise budget, the two sets can yield a shared observation exactly when the budget reaches half their minimum distance. [Central inversion of the Taiji S-arc](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2) (Hand derivation.)

If the transverse readout records only the antipodal class $[q]=\{q,-q\}$, the two reflections agree. On the full compactified height axis, each class pairs $t$ with $-1/(4t)$, with zero paired with infinity. On a prescribed positive band $[T,2T]$, each class has at most one representative in the band. The identity $4D(T)D(2T)-9T^2=(4T^2-1/2)^2$ bounds the ordinary band chord by $2/3$. Thus the quotient chord $\min(|q(t)-q(t')|,|q(t)+q(t')|)$ equals the ordinary chord throughout the band. When noisy readings can be arbitrary antipodal classes in the complex plane, two clean readings can still share an observation exactly when their quotient chord is at most $2\eta$. The optimal worst-case height error on the band therefore retains the formula above. (Hand derivation; a [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/equator-reading-identities.py) checks the chord identities above.)

If $\arg q(t)=2\arctan(1/(2t))$ is also assigned as the trihedron step $\epsilon$, compare the two rotations of [§29.5.1](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1): the great-circle rotation $X$ that carries $A$ directly to $C$, and the product $Y$ of the two steps along the walls. Both act on $\mathbb R^4$ by quaternion conjugation, as $\hat X=1\oplus X$ and $\hat Y=1\oplus Y$, and fix the real axis, which we call the time line. Stack $\hat X-I$ over $\hat Y-I$ as an $8\times4$ matrix. Its kernel is exactly the time line, and its least nonzero singular value is the time-line singular value $\Gamma$. A rotation by $\theta$ about the axis $n$ satisfies $(R-I)^{\mathsf T}(R-I)=2(1-\cos\theta)(I-nn^{\mathsf T})$, so $\Gamma^2$ is the smaller root of $x^2-(\alpha+\beta)x+\alpha\beta\sin^2\psi=0$. Here $\alpha=2\sin^2\epsilon$, $\beta=4(1-\cos^4(\epsilon/2))$, and $\psi$ is the angle between the two axes, with $\sin^2\psi=2\sin^2(\epsilon/2)/\bigl((1+\cos^2\epsilon)(1+\cos^2(\epsilon/2))\bigr)$. Hence $\Gamma\sim\epsilon^2/(2\sqrt2)$. Since $\epsilon\sim1/t$, the time-line singular value is asymptotic to $1/(2\sqrt2\,t^2)$ as $t$ grows (hand derivation; see the [proof note](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/time-line-singular-value.md) and [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/time-line-singular-value.py)). The height error comes from the complex reading, while the time-line error comes from two rotation matrices in a shared calibrated frame. Both finite estimates are independent of AXIOM-Ω. RH puts the Cayley images of the actual zeros on the unit circle used here. The step assignment and common frame are model conditions.

Across the **`0 · 1/2 · 1` three-anchor symmetry spine**, causal cavity geometry and critical-strip spectral theory align along three exact structural correspondences:

1. **Two-Pole Symmetric Closure (`0` and `1`)**: In $\mathcal{B}_\Omega$, $u = 0$ is the past launch pole where conjugate arcs $(\Gamma_+, \Gamma_-)$ part with orthogonal Gram excess $\frac{1}{4}$ ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)), and $u = 1$ is the future re-closure pole where the loop cancels identically ([`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)); in the completed Riemann spectrum, $s = 0$ and $s = 1$ are the left and right boundary poles of the critical strip $0 \le \operatorname{Re}(s) \le 1$, where the pole-cleared reading [`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta) locks symmetrically to $\operatorname{xiReading}(0) = \operatorname{xiReading}(1) = \frac{1}{2}$ ([`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values) in Clause 1 of [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]).

2. **Equatorial Self-Dual Waist Ring (`1/2`)**: In $\mathcal{B}_\Omega$, the unique fixed plane of Cayley past–future reflection $u \leftrightarrow 1 - u$ is the present equator $u = \frac{1}{2}$, where the spindle attains its widest phase-space girth $w_{\max} = \frac{\sqrt{2} - 1}{2} \approx 0.20710678$ with corner-free zero slope $\frac{dw_+}{du}\big|_{u=1/2} = 0$ and midpoint rational 2-jet $\kappa^* = \frac{1}{2}$ ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)); in the completed Riemann spectrum, the fixed ridge of functional reflection $s \leftrightarrow 1 - s$ ([`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection)) composed with conjugation is the critical line $\operatorname{Re}(\rho) = \frac{1}{2}$, characterized as the unit-modulus locus $\lVert(\rho - 1)/\rho\rVert = 1$ by [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line) (mapping $\operatorname{Re}(\rho) = \frac{1}{2}$ bijectively onto the punctured unit circle $S^1 \setminus \{1\}$)—making the physical meaning of the Riemann Hypothesis transparent in our `MODEL`: **$100\%$ of the global prime-bus dark standing-wave eigenmodes ([§31.7](ch31-s07-prime-register-riemann-zero-duality-and-dual-uniformity.md)) are pinned onto the widest, self-dual, corner-free equatorial waist ring $u = \frac{1}{2}$ of the minimal circular-arc body!**

3. **Cavity Tearing Under Counterfactual Off-Line Breaking ($\delta > 0$)**: Were a counterfactual off-line zero quartet $\rho_\pm = \frac{1}{2} \pm \delta + \hat{\mathbf{i}}\gamma$ ($\delta > 0$) to exist, forward scale expansion $X^{\frac{1}{2}+\delta}$ and conjugate return contraction $X^{\frac{1}{2}-\delta}$ would immediately break equal-modulus unitarity while their Cayley rotor images $u_+ := \operatorname{cayleyRatio}(\rho_-) = \frac{-1/2 - \delta + \hat{\mathbf{i}}\gamma}{1/2 - \delta + \hat{\mathbf{i}}\gamma}$ and $u_- := \operatorname{cayleyRatio}(\rho_+) = \frac{-1/2 + \delta + \hat{\mathbf{i}}\gamma}{1/2 + \delta + \hat{\mathbf{i}}\gamma} = \frac{1}{\overline{u_+}}$ split off the unit circle:

   $$
   X^{\frac{1}{2}+\delta} \;>\; X^{\frac{1}{2}} \;>\; X^{\frac{1}{2}-\delta} \quad (X > 1), \qquad \lVert u_+\rVert \;>\; 1 \;>\; \lVert u_-\rVert,
   $$

   violating power-sum Toeplitz circle positivity ([`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one))—geometrically causing one flank of $\mathcal{B}_\Omega$ to bulge and its conjugate flank to pinch so the causal cavity tears open at pole `1` (`MODEL`)!

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="equatorial-waist-standing-wave-modes" height="520"}
**`0 · 1/2 · 1` Minimal Circular-Arc Equatorial Waist Ring and Critical-Line Standing-Wave Eigenmodes (`equatorial-waist-standing-wave-modes`).** Along the ink axial baseline joining past pole `0` to future pole `1` ($\xi(0) = \xi(1) = 1/2$), the violet minimal circular-arc spacetime body $\mathcal{B}_\Omega$ and its conjugate arcs $\Gamma_+, \Gamma_-$ inside the mother sphere open smoothly at the self-dual equator `u = 1/2` ($\operatorname{Re}(\rho) = 1/2$) to host the zero-slope waist ($w_+'(1/2) = 0$) and first six cyan critical-line standing-wave modes; drag the amber handle across $\gamma_1 \dots \gamma_6$ to audit unit Cayley norms and loop closure (see [@thm-ch31-arc-rh-omega-axiom-free-anchors], [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]).
:::

### 31.9.1.1 Can two contrasts identify height when the leg length is unknown? {#sec-ch31-9-unknown-leg-scale}

`ARGUED` Keep the calibration $\ell=2\arctan(1/(2t))$ and allow the comparison point on the regular boundary to be unknown. Fix an angular ray and let $s$ be signed meridional arclength, with $s=0$ at the waist corresponding to $u=1/2$ in the axial projection above. The frozen classical RH theorem fixes the real part of every nontrivial zeta zero at $1/2$. [Frozen statement in §22.4](ch22-s04-critical-line-and-rh.md#conj-riemann-hypothesis) The probe location $s$ and the real part of the zero are separate inputs here. The metric is $ds^2+f(s)^2g_{S^2}$, where $f=(\sqrt2\cos(\sqrt2s)-1)/2>0$. From the comparison vertex draw orthogonal legs of length $\ell$. Let $A_+,A_-$ be the squared intrinsic diagonals for the positive and negative meridional legs paired with the same angular leg. Let $B$ be the squared diagonal for two orthogonal angular legs. Put $J=(A_++A_-)/2-B$ and $D=A_+-A_-$. The past–future reflection preserves $J$ and reverses $D$.

**Derivation.** The meridional and purely angular sectional curvatures are $K_m=2+1/f$ and $K_t=(2+1/f)^2/2$. Write $G=K_t-K_m$. Integration of the Jacobi metric expansion along the normal-coordinate chord between the outer endpoints gives the quartic term $-K\ell^4/3$ of the squared diagonal. The fifth-order term comes from the curvature derivative in the sum direction, giving $-\ell^5K_m'(s)/6$ for the difference of the meridional readings. Angular reflection cancels the odd powers in $J$ and the even powers in $D$. Thus $J=\ell^4[G/3+O_{C^2}(\ell^2)]$ and $D=\ell^5[-K_m'/6+O_{C^2}(\ell^2)]$ on a compact regular band, with the remainder norms taken in $s$.

Fix a sufficiently small even reading $J=j>0$. Scaling by $j^{1/4}$, the implicit function theorem gives the unique short-leg branch $\ell=j^{1/4}[(3/G)^{1/4}+O_{C^2}(\sqrt j)]$. On the positive half of the band the other reading satisfies

$$
\frac{-D}{j^{5/4}}=6^{1/4}\,\frac{\sqrt{f(1/2-2f-2f^2)}}{(1+2f)^{5/4}}+O_{C^2}(\sqrt j).
$$

The sign of the logarithmic derivative of the limiting reading with respect to $f$ is the sign of $1-11f-8f^2-4f^3$. This polynomial has one positive root $f_*\approx0.085381$, giving a nondegenerate maximum at $s_*\approx0.421100$. If the fixed regular band contains $s_*$ in its interior, the maximum persists for all sufficiently small positive $j$. Two distinct positive $s$ on its two sides can give exactly the same $J,D$. At fixed $J$, the length $\ell$ decreases strictly on the positive half-band, since $\partial_\ell J>0$ and the even function $J$ has $\partial_s^2J>0$. The two states also have different continuous heights $t=1/[2\tan(\ell/2)]$.

The two heights can also be specified in advance. Fix locations on either side of $s_*$ and extend $\Psi(s,\xi)=J(s,\sqrt{\xi})/\xi^2$ smoothly to $\xi=0$. Both $\Psi$ and $\partial_s\Psi$ have positive lower bounds on a compact positive band containing these locations. For sufficiently small $\ell_1>\ell_2$, let $r=\ell_1/\ell_2$ and $\xi=\ell_2^2$. If $r-1$ is below a fixed threshold, for each $s_1$ moving near the fold there is a unique $s_2>s_1$ with $\Psi(s_2,\xi)=r^4\Psi(s_1,r^2\xi)$. The derivative of the right-hand side with respect to $r$ is positive and uniformly bounded, so $s_2-s_1=O(r-1)$ even for $r$ arbitrarily close to $1$. Along the common $J$ slice, the second normalized reading increases between the two locations on the left of the fold and decreases on the right. Moving $s_1$ between the fixed locations gives equality of $D$ by continuity. The comparison uses the sign of the slice derivative and allows arbitrarily small positive differences in the leg-length ratio.

By the Riemann–von Mangoldt formula, for each fixed $\delta>0$ and sufficiently large $T$ the two disjoint windows $[T,(1+\delta)T]$ and $[(1+2\delta)T,(1+3\delta)T]$ each contain a positive ordinate of a nontrivial zeta zero. Fix one ordinate $\gamma_1,\gamma_2$ in each window first. Concavity of arctangent gives $1<\ell(\gamma_1)/\ell(\gamma_2)\le\gamma_2/\gamma_1\le1+3\delta$. Choose a fixed $\delta$ small enough to meet the ratio condition. By the critical-line theorem [@conj-riemann-hypothesis], both zeros have real part $1/2$. The calibration therefore gives an exact collision between their distinct ordinates. The two zeros are fixed while the boundary comparison locations vary.

Keeping the purely angular squared diagonal $B$ removes this ambiguity. The expansion $B=2\ell^2-K_t\ell^4/3+O_{C^2}(\ell^6)$ gives the short-leg branch for each $s$. On that branch at fixed $B$, the ratio is $J/B^2=G/12+O_{C^2}(B)$. Since $G=1/f+1/(2f^2)$ has positive second meridional derivative, this even function increases strictly on the positive half-band. Thus $B,J$ determine $|s|,\ell$, and the calibration then recovers height. The oriented $D$ also determines the meridional sign when it is retained.

For the minimax estimates, the leg length and its calibrated height vary continuously. Fix a compact regular band $|s|\le U$ and restrict the leg length to $\tau\le\ell\le2\tau$. If the reports of $B,J,|D|$ each allow absolute error $\eta$, the minimax error for $|s|$ is of order $\min\{U,\sqrt{\eta/\tau^4},\eta/\tau^5\}$, and that for $t$ is of order $\min\{\tau^{-1},\eta/\tau^3\}$. The constants are independent of sufficiently small $\tau$ and all $\eta\ge0$.

In the $B$ coordinate the short-leg branch extends to $B\in[\tau^2,10\tau^2]$ with $\ell\asymp\tau$. For any two parameter settings compatible with one report, each pair of true readings differs by at most $2\eta$. First compare the two locations at the same $B$. Correcting the change in $B$ introduces at most $O(\tau^2\eta)$ in $J$ and $O(\tau^3\eta)$ in $|D|$. The two secant bounds at fixed $B$ give $\big||s_1|^2-|s_2|^2\big|\lesssim\eta/\tau^4$ and $\big||s_1|-|s_2|\big|\lesssim\eta/\tau^5$. The implicit inverse has $|\partial_B\ell|\lesssim\tau^{-1}$ and $|\partial_s\ell|\lesssim\tau^3|s|$, so the leg lengths differ by at most $O(\eta/\tau)$. The height bound follows from $|dt/d\ell|\asymp\tau^{-2}$. The midpoint of the compatible extremes estimates each target. For the lower bounds, pair the waist with a nearby point sharing $B=B(0,3\tau/2)$ and pair nearby leg lengths at a fixed location. Separation by a sufficiently small constant times the stated bounds lets the two settings share their midpoint report.

### Two reports and the height resolution of one diagonal {#sec-ch31-9-minimal-clock-report}

Let $A_{\max}=\max(A_+,A_-)$. The two reports $B,A_{\max}$ suffice to recover the reflection class and the leg length with the same error orders as the three-report scheme. On the short-leg branch at fixed $B=b$, $A_{\max}-B=J+|D|/2$. Both components increase on the positive half-band. For $0\le s_1\le s_2$ the increment of the combined contrast is therefore comparable to $b^2(s_2^2-s_1^2)+b^{5/2}(s_2-s_1)$. Its derivative with respect to $b$ is $O(b)$, so correcting for a change in $B$ gives the same bounds as for three reports. The same pairs at fixed $B$ near the waist and at fixed location with nearby leg lengths give the lower bounds. The count is of reports. Taking the maximum requires both raw candidates or a prior orientation calibration that selects the longer diagonal. To recover both continuous coordinates from a single real continuous report, take a small circle in the interior of the parameter plane. Some antipodal pair on that circle has the same report.

Suppose the instrument reports $\sqrt B,\sqrt{A_{\max}}$ with absolute length error at most $\varepsilon$ per report. Every true diagonal length in the scale window is comparable to $\tau$. The difference of squared readings equals the length difference times the sum of the two true lengths. Comparing pairs of settings that can share a report thus replaces the squared-reading error scale by $\eta\asymp\tau\varepsilon$ in both bounds. The minimax error for $|s|$ is $\asymp\min\{U,\sqrt{\varepsilon/\tau^3},\varepsilon/\tau^4\}$, and that for spectral height is $\asymp\min\{\tau^{-1},\varepsilon/\tau^2\}$. The two waist error rates cross at $\varepsilon\asymp\tau^5$.

With the fixed label $A_+$, the function $A_+-B=J+D/2$ at fixed $B=b$ is strictly convex. Its derivative is negative at the waist and positive at a fixed point farther into the half-band. The unique minimum is at $s_b=\sqrt b\,K_m''(0)/(2^{5/2}G''(0))+O(b^{3/2})$, obtained by expanding the derivatives of the even $J$ and odd $D$ at the waist. There are equal readings on the two sides of the minimum. At fixed $B$ the leg length increases strictly with $s>0$ because $B_\ell>0$ and $B_s=-K_t'(s)\ell^4/3+O(\ell^6s)<0$. The two locations consequently give different calibrated heights.

With $B=b$ fixed, the largest exact height ambiguity can also be computed. Let $\ell_0=\ell(0,b)$ and $H=K_m''(0)$. As a common reading rises from the minimum to the waist value, the left position decreases and the right position increases. The farthest pair is the waist and its matching point on the other branch. Dividing the change of $J+D/2$ from its waist value by $s$ and expanding gives $s_2=\ell_0 H/(2G''(0))+O(\ell_0^3)$. The implicit branch at fixed $b$ gives $\ell(s,b)-\ell_0=K_t''(0)\ell_0^3s^2/24+O(\ell_0^3s^4+\ell_0^5s^2)$. Since $dt/d\ell=-\ell^{-2}+O(1)$, the largest height difference is $K_t''(0)H^2\ell_0^3/[96G''(0)^2]+O(\ell_0^5)$.

The report $B$ alone can still distinguish prescribed heights that are far enough apart. For the regular band $|s|\le U$ and fixed $\ell$ its range is exactly $[B(U,\ell),B(0,\ell)]$. Fix the greater height $t_2$ and let $t_*$ be the height of the short-leg root of $B(U,\ell(t_*))=B(0,\ell(t_2))$. For $t_1<t_2$ an exact common report is possible precisely when $t_2-t_1\le t_2-t_*$, where

$$
t_2-t_*=\frac{K_t(U)-K_t(0)}{12t_2}+O(t_2^{-3}).
$$

Substitution in the equation for $B$ gives $\ell(t_*)-\ell(t_2)=[K_t(U)-K_t(0)]\ell(t_2)^3/12+O(\ell(t_2)^5)$. The derivative $t'(\ell)=-(t^2+1/4)$ gives the height threshold. With absolute error at most $\eta$ in each report, the exact common-report condition is $B(U,\ell(t_1))-B(0,\ell(t_2))\le2\eta$.

---

### Finite radial witnesses and the least Toeplitz eigenvalue {#sec-ch31-9-cayley-toeplitz-resolution}

`ARGUED` Suppose a Cayley spectrum as above has maximal modulus $R>1$ at $k$ distinct nodes $Re^{i\theta_j}$ with aggregate weights $\alpha_j$. Let the other moduli be at most $r<R$ and their absolute weights sum to at most $M$. The radial gap exists because the nodes tend to $1$ at large height. Put $A^2=\sum_j|\alpha_j|^2$ and, for $k\ge2$, $d=\min_{i\ne j}|1-e^{i(\theta_i-\theta_j)}|$. Take $L=\max(1,\lceil4(k-1)/d\rceil)$, or $L=1$ for a singleton. In every block of $L$ consecutive lags starting at $K\ge0$, some $n$ satisfies

$$
|m_n|\ge R^n\left(A/\sqrt2-M(r/R)^K\right).
$$

The averaged Gram matrix of the outer phase exponentials has diagonal one and off-diagonal magnitudes at most $2/(Ld)$ by geometric summation. Its least eigenvalue is at least $1/2$ by the row-sum bound. At least one exponential sum therefore has magnitude at least $A/\sqrt2$. The rest of the spectrum contributes at most $MR^n(r/R)^K$. In particular, if $M(r/R)^K\le A/(2\sqrt2)$ and $R^KA/(2\sqrt2)>|m_0|+4\eta$, then one lag no later than $K+L-1$ certifies failure of the true two-point test for every reported entry error bounded by $\eta$. The observed certificate compares $|\widehat m_n|-\widehat m_0$ to $2\eta$. If the true gap exceeds just $2\eta$, every perturbed two-point inequality still fails, although this observed certificate may need a larger margin.

By the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), each nontrivial zero has the form $\rho=1/2+i\gamma$. Let $\mu_n$ be the least eigenvalue of $(m_{j-k})_{0\le j,k<n}$. The node measure has positive weights and infinitely many distinct nodes, so each $\mu_n>0$. The ordinary zero count gives the upper bound

$$
\log\mu_n\le-2n\log n+2n\log\log n+O(n).
$$

For the upper bound put $H=\lfloor n/\log n\rfloor$. Annihilate all distinct conjugate pairs through height $H$ with a polynomial $P$ of degree $n-1$, and put its remaining order at $z=1$. The positive-ordinate count with multiplicity guarantees the degree budget. There is no central ordinate, since the positive alternating Dirichlet eta sum at $1/2$ equals $(1-\sqrt2)\zeta(1/2)$. For a conjugate pair at height $\gamma$ the two Cayley distances multiply to at most $1/(\gamma^2+1/4)$ on the tail, and to $4\gamma^2/(\gamma^2+1/4)$ at $z=-1$. Each zero factor at $1$ costs at most $(2H)^{-1}$ in the normalized ratio $|P(z_\rho)/P(-1)|$. Hence the squared ratio is at most $(2H)^{-2(n-1)}\exp(4\sum_{\gamma\le H}\log(H/\gamma))$, summing distinct positive ordinates. The exponent is $O(H\log H)=O(n)$ by partial summation. The total tail weight is $O(\log H/H^3)$ and $|P(-1)|^2\le n\|\operatorname{coeff}(P)\|_2^2$. This gives the upper Rayleigh bound.

For the lower bound use [the band-limited Montgomery formula (1.5)](https://arxiv.org/abs/1406.5462). Applying its asymptotic with the critical-line theorem above to the fixed nonnegative test $f(u)=(\sin(\pi u/2)/(\pi u/2))^2$ gives only $O(V\log V)$ ordered pairs of ordinates through $2V$ separated by at most $h=2\pi/\log(2V)$. The test has Fourier support $[-1/2,1/2]$ and is at least $4/\pi^2$ on $[-1,1]$. The Montgomery weight is bounded below on these pairs. Both the pair sum and the zero count retain multiplicity, including pairs of equal ordinates.

Partition $(V,2V]$ into successive bins of width $h$, with a possibly shorter last bin. For bin counts $b_j$, the ordinary zero count gives $\sum_j b_j\asymp V\log V$, while the pair bound gives $\sum_j b_j^2=O(V\log V)$. By Cauchy–Schwarz there are $\gg V\log V$ occupied bins. Keep one ordinate per occupied bin in the more frequent parity class. The selected ordinates are distinct and spaced at least $h$ apart. Taking $V=Cn/\log n$ with sufficiently large fixed $C$ supplies $n$ ordered Cayley nodes with distances at least $c|i-j|\log n/n^2$ and weights at least $cn^{-4}$. The $j$-th Lagrange coefficient norm is at most $2^{n-1}(n^2/(c\log n))^{n-1}/((j-1)!(n-j)!)$, which is bounded by $(C'n/\log n)^{n-1}$. Interpolation gives $\mu_n\ge cn^{-5}(C'n/\log n)^{-2(n-1)}$. Thus

$$
\log\mu_n=-2n\log n+2n\log\log n+O(n).
$$

Let $\eta_n$ be the least uniform lag-error budget that permits a real symmetric Toeplitz perturbation to make the block singular or indefinite. Its operator norm is at most $n\eta$, hence $\eta_n\ge\mu_n/n$. For the upper bound use $e_k=-\eta(-1)^k$, which changes the quadratic form of the same trial polynomial by exactly $-\eta|P(-1)|^2$. Dividing the unperturbed quadratic form by $|P(-1)|^2$ and using the earlier tail bound gives the same logarithmic upper estimate as for $\mu_n$. Consequently $\log\eta_n=-2n\log n+2n\log\log n+O(n)$. The lower bound uses the band-limited Montgomery pair correlation formula above.

### Noise confined to the final Cayley lag {#sec-ch31-9-cayley-final-lag}

`ARGUED` Using the same critical-line location, let $T_n=(m_{j-k})_{0\le j,k<n}$, with $n\ge2$. Suppose the first $n-1$ lags are exact and only the final real lag may change by $\delta$. Set $A=(T_n^{-1})_{00}=(T_n^{-1})_{n-1,n-1}$ and $B=(T_n^{-1})_{0,n-1}$. The two inverse diagonal entries agree because reversal commutes with $T_n$. Its inverse is positive definite, so $A>|B|$.

The corner update is $\delta(e_0e_{n-1}^{\mathsf T}+e_{n-1}e_0^{\mathsf T})$. Congruence by $T_n^{-1/2}$ takes the unperturbed block to the identity. The update with unit coefficient has eigenvalues $A+B$ and $B-A$ on $T_n^{-1/2}(e_0+e_{n-1})$ and $T_n^{-1/2}(e_0-e_{n-1})$, respectively. It is zero on their orthogonal complement. Thus strict positive definiteness holds exactly for
$$
-\frac1{A+B}<\delta<\frac1{A-B}.
$$
Either endpoint gives one zero eigenvalue. Their kernels in the original coordinates are respectively reversal-even and reversal-odd, spanned by $T_n^{-1}(e_0+e_{n-1})$ and $T_n^{-1}(e_0-e_{n-1})$. The least absolute error that can destroy positive definiteness is $b_n=(A+|B|)^{-1}$.

The unit corner update has operator norm one, giving $b_n\ge\mu_n$. For the reverse bound, the monic trial polynomial in the preceding subsection has constant and leading coefficients of absolute value one. A corner update of proper sign therefore reduces its quadratic form by $2|\delta|$. If $Q(P)$ is the unperturbed quadratic form, this gives $b_n\le Q(P)/2$. Every root is on the unit circle, so $|P(-1)|^2\le4^{n-1}$. Applying the earlier bound to $Q(P)/|P(-1)|^2$ now gives
$$
\log b_n=-2n\log n+2n\log\log n+O(n).
$$
Thus the same first two logarithmic terms govern the error budget even when all preceding lags are exact. The statement concerns an error in the reported final lag.

### The exact weighted Cayley lag-error budget {#sec-ch31-9-cayley-weighted-lag-budget}

`ARGUED` Using the same critical-line location, use the fourth-weight Cayley moments. Every node $z_\rho=(\rho-1)/\rho$ lies in the open right half-plane. Indeed, at $s=1/2+it$ with $|t|\le1/2$, the alternating Dirichlet eta series gives $\eta_{\rm Dir}(s)/s=\sum_{k\ge1}\int_{2k-1}^{2k}x^{-3/2}e^{-it\log x}\,dx$. The cosine is nonnegative through $x=e^\pi$, the real contribution from $[1,2]$ exceeds $(7/4)(1-1/\sqrt2)>1/2$, and the absolute tail is at most $2e^{-\pi/2}<1/2$. Thus no critical-line zero has $|t|\le1/2$. On the critical line $\operatorname{Re}z_\rho=1-1/[2(t^2+1/4)]$, positive for every zero ordinate.

Let $T_n=(m_{j-k})_{0\le j,k<n}$ and $D=\operatorname{diag}(1,-1,\ldots,(-1)^{n-1})$. Put $S=DT_nD$. For the real monic orthogonal polynomials of the positive conjugation-symmetric node measure, a root $a$ of $P_j=(z-a)Q$ satisfies $a=\int z|Q|^2\,d\mu/\int|Q|^2\,d\mu$ by orthogonality to $Q$. It has positive real part. Each real root and each conjugate pair then contributes a factor with strict alternating coefficient signs. If $C$ lists the normalized orthogonal polynomial coefficients in ascending order, $CT_nC^\top=I$ and $T_n^{-1}=C^\top C$. Nonzero products contributing to entry $(i,k)$ have sign $(-1)^{i+k}$ and the last row contributes at every entry. Hence $S^{-1}$ is strictly positive entrywise.

Allow real lag errors $|e_k|\le\eta w_k$ with given weights $w_k\ge0$, and put $W_{ij}=w_{|i-j|}$, with $W\ne0$. The exact budget for first loss of strict positive definiteness is

$$
\eta_*=\rho(S^{-1}W)^{-1}
=\lambda_{\max}(S^{-1/2}WS^{-1/2})^{-1}.
$$

After conjugation by $D$, the error matrix $F$ satisfies $|S^{-1}F|\le\eta S^{-1}W$ entrywise. Comparison of powers bounds its spectral radius by $\eta\rho(S^{-1}W)$. Below $\eta_*$, $S+tF$ is nonsingular for $0\le t\le1$ and remains positive definite. At $\eta_*$, choose $e_k=-\eta_*(-1)^kw_k$, giving $F=-\eta_*W$. The nonnegative matrix $S^{-1}W$ has positive Perron eigenvalue, so $S-\eta_*W$ is singular and positive semidefinite. Uniform weights give the alternating rank-one error and $\eta_n=1/K_n(-1,-1)$, where $K_n$ is the reproducing kernel for degrees below $n$. Sparse weights cover any prescribed set of noisy lags.

For the discrete Cayley measure, multiplication by $z-1$ is compact on $L^2(\mu)$ since the nodes accumulate only at $1$. For orthonormal polynomials $\varphi_j$ with positive leading coefficients, the real Verblunsky parameters satisfy $\sqrt{1-\alpha_j^2}=\langle(z-1)\varphi_j,\varphi_{j+1}\rangle\to0$. Here compactness sends the orthonormal sequence to zero in norm. Alternating coefficients give $\operatorname{sgn}\alpha_j=(-1)^j$. The Szegő recurrence at $-1$ gives

$$
\frac{|\varphi_{j+1}(-1)|^2}{|\varphi_j(-1)|^2}
=\frac{1+|\alpha_j|}{1-|\alpha_j|}\longrightarrow\infty.
$$

Consequently the last term dominates the sum $K_n(-1,-1)=\sum_{j<n}|\varphi_j(-1)|^2$. The exact uniform budgets satisfy $\eta_n\sim|\varphi_{n-1}(-1)|^{-2}$ and $\eta_{n+1}/\eta_n\to0$.

### Two-lag resolution of a reflected Cayley quartet {#sec-ch31-9-two-lag-quartet-resolution}

Take a synthetic conjugation- and reflection-invariant quartet generated by $\rho=1/2+\alpha+i\gamma$ with $0<|\alpha|<1/2$ and $\gamma>0$. Write $z=(\rho-1)/\rho=e^{u+i\theta}$. The reflection at the same height has Cayley coordinate $e^{-u+i\theta}$. Use equal weights or the fourth weights $w=[\rho(1-\rho)]^{-2}=W+iZ$. The reflected weight is $\bar w$. The frozen theorem [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) places every actual nontrivial zero on the critical line. Equal weights give a positive unit-circle moment measure at each symmetric finite cutoff. The full zero multiset gives finite moments with the fourth weights, since the weights are $O(\gamma^{-4})$ and the zero count through height $T$ is $O(T\log T)$. [Critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

When $W>0$, put $\tau=Z/W$, $a=m_1/m_0$, $b=m_2/m_0$, $x=\cos\theta$, $y=\sin\theta$, $C=\cosh u$, and $S=\sinh u$. The quartet gives $a=Cx-\tau Sy$ and $b=(C^2+S^2)(x^2-y^2)-4\tau SCxy$. The real order-two Toeplitz block is PSD exactly when $2a^2-1\le b\le1$. The terms linear in the imaginary weight cancel from its lower-face defect:
$$
g=2a^2-1-b=2(1+\tau^2)S^2y^2.
$$
For $W<0$ the diagonal is negative. For $W=0$, the nonzero first moment $-4ZSy$ and zero diagonal also give indefiniteness. Projecting the nodes to unit phase merges the reflected points. When $W>0$ the projected fourth weights combine to equal positive mass $2W$ at each conjugate phase, and the normalized phase moments are PSD.

Put $B=\gamma^2+1/4+\alpha^2$, $P=B^2-\alpha^2$. Directly $S=-\alpha/\sqrt P$, $y=\gamma/\sqrt P$, and $g=2(1+\tau^2)\alpha^2\gamma^2/P^2$. Fourth weights have $W>0$ for $\gamma\ge2$ and $\tau=2k/(1-k^2)$ with $k=2\alpha\gamma/(\gamma^2+1/4-\alpha^2)$. Both conventions give $g=2\alpha^2\gamma^{-6}(1+O(\gamma^{-2}))$ uniformly on $0<|\alpha|<1/2$.

For $\gamma\ge2$, $0<g<a<1$. The unweighted $a$ is $B(B-1/2)/P$ and its weighted correction is $0\le\tau\alpha\gamma/P\le4/(3P)$, below the gap $(B/2-\alpha^2)/P$ to one. Also $P\ge\gamma^4$ and $|\tau|\le4/3$. In the $\ell^\infty$ metric on $(a,b)$, the exact distance to the PSD region is the smaller nonnegative root of $(4a+1)\epsilon-2\epsilon^2=g$. Indeed the first feasible corner of the error square is $(a-\epsilon,b+\epsilon)$ since $g<a$ and $b+g<1$. The leading distance is $(2/5)\alpha^2\gamma^{-6}$.

Measure optical distance by the maximum of the two Euclidean chords. In the Clifford–Hopf chart, encode the raw pair as $p=1+ai+bj$ and use its normalized conjugates of $i,j$. The chart retains both coordinates because the inverse divides their signed transverse components by $2/(1+a^2+b^2)$. The differential in direction $(v,w)$ has maximum chord speed $2\sqrt{\max(v^2,w^2)+(bv-aw)^2}/(1+a^2+b^2)$. At $(a,b)=(1,1)$ the gradient of the lower PSD boundary is $(-4,1)$. Its dual norm for this chord metric is $3\sqrt{10}/2$, by applying Cauchy–Schwarz to $-3v-(v-w)$, with equality in direction $(-3,-2)$. This direction also keeps the upper PSD face inactive. Smoothness and the bounded inverse on a neighborhood of $(1,1)$ give optical distance $2g/(3\sqrt{10})(1+O(\gamma^{-2}))$, since the closest comparison is at parameter displacement $O(g)$. The two directed channels thus resolve the raw two-moment defect down to order $\alpha^2\gamma^{-6}$ in this encoded model. The original unit-phase projection merges the quartet before the chart. The algebra and exact rational examples can be replayed by `experiments/quantum-geometry/replay/two-lag-cayley-quartet-resolution.py`. [Clifford–Hopf readout](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)

### Entrywise lag errors and the least Cayley eigenvalue {#sec-ch31-9-cayley-lag-eigenvalue-ratio}

`ARGUED` Using the same critical-line location, write $\mu_n$ for the least eigenvalue of $T_n$ and $\eta_n=1/K_n(-1,-1)$ for its uniform real-lag budget. Then

$$
\frac{\mu_n}{\eta_n}\sim\sqrt{\pi n}.
$$

The degree-$m$ monic orthogonal polynomial $P_m$ is the characteristic polynomial of multiplication by $z$ compressed to degrees below $m$. In the monomial basis the operator shifts each monomial up by one and sends the final monomial to $z^m-P_m$. Taking the real part of the trace gives $\sum_{P_m(a)=0}(1-\operatorname{Re}a)=\sum_{j<m}\langle(1-\operatorname{Re}z)\varphi_j,\varphi_j\rangle$. On the Cayley nodes $\sum_\ell (1-\operatorname{Re}z_\ell)=\frac12\sum_\ell|1-z_\ell|^2<\infty$ by zero counting, so Bessel's inequality bounds this trace uniformly. The roots are in the convex hull of the support and satisfy $1-|a|^2\le2(1-\operatorname{Re}a)$.

Normalize the absolute coefficient sequence of $P_m$ to sum to one. It is the convolution of the degree-zero and degree-one weights of $(x+a)/(1+a)$ for each real root, and of the three weights of $(x^2+2\operatorname{Re}a\,x+|a|^2)/(1+2\operatorname{Re}a+|a|^2)$ for each conjugate pair. Regard the factors as independent integer-valued variables. Their variances at $a=1$ are $1/4$ and $1/2$, respectively. Their deviations are bounded by a constant times $1-\operatorname{Re}a$. Hence total variance $V_m=m/4+O(1)$. The probabilities at both zero and one are bounded below for every factor by compact right-half-plane support.

If $\chi_r$ is each factor's characteristic function, the product of the $|\chi_r(t)|^2$ is bounded by $e^{-cm t^2}$ on $[-\pi,\pi]$ and has logarithm $-V_m t^2+O(m t^4)$ on a fixed neighborhood of zero. Parseval's identity gives the squared norm of the normalized coefficient sequence as $(2\pi)^{-1}\int_{-\pi}^{\pi}\prod_r|\chi_r(t)|^2dt\sim1/\sqrt{\pi m}$. Since the normalization is $|P_m(-1)|$, we obtain

$$
\|\operatorname{coeff}\varphi_m\|_2^2\sim\frac{|\varphi_m(-1)|^2}{\sqrt{\pi m}}.
$$

The ratios of successive squared evaluations tend to infinity by the preceding Szegő argument. The squared coefficient norms have the same property. The kernel is asymptotic to its last squared evaluation, and $\lambda_{\max}(T_n^{-1})$ is between the last squared coefficient norm and the sum of all squared coefficient norms, which are asymptotically equal. Dividing $K_n(-1,-1)$ by $\lambda_{\max}(T_n^{-1})$ gives the ratio above.

### Which Cayley heights reach a signed bilateral endpoint? {#sec-ch31-9-native-cayley-single-endpoint}

Fix an imaginary unit direction $u=(u_1,u_2,u_3)$ and set $h=\cos\alpha+\sin\alpha\,u$. Ask whether $h=q^{-1}Lq\overline R$ for some unit starting quaternion $q$ and Hurwitz units $L,R$. For fixed $R=r_0+\mathbf r$, the real part of $hR$ is $r_0\cos\alpha-(u\cdot\mathbf r)\sin\alpha$. The possible real parts of a left unit are $0,\pm1/2,\pm1$. Each such value determines an entire conjugacy sphere, including the point spheres at $\pm1$.

The polar angles of these five spheres are separated by at least $\pi/6$. The polar angle changes by at most $\alpha$ between $R$ and $hR$, since it is spherical distance from $1$. For $0<\alpha<\pi/6$, a match must therefore use the scalar part of $R$ itself, so $u\cdot\mathbf r=-r_0\tan(\alpha/2)$. The axial right units give the conditions $u_i=0$, and the half-integral right units give $|\epsilon\cdot u|=\tan(\alpha/2)$ for a sign triple $\epsilon\in\{-1,1\}^3$. The scalar units give only the pole in this range. [Bilateral rotor catalogue](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

For a model height $\gamma>0$ set $\alpha_\gamma=2\arctan(1/(2\gamma))$. For an actual nontrivial zero with positive ordinate $\gamma$, take the frozen classical RH declaration [@conj-riemann-hypothesis] as input to obtain $\rho=1/2+i\gamma$, so $\alpha_\gamma=\arg((\rho-1)/\rho)$. For $\gamma>(2+\sqrt3)/2$, a fixed axis off the coordinate planes matches exactly at a model height $\gamma=1/(2|\epsilon\cdot u|)$ with $0<|\epsilon\cdot u|<2-\sqrt3$. At most two distinct values qualify. Indeed, if $a\ge b\ge c>0$ are the absolute coordinates, the four absolute signed sums are $a+b+c$, $a+b-c$, $a-b+c$ and $|a-b-c|$. The first two are at least $a\ge1/\sqrt3$. Both remaining values can qualify, as for $(12,10,1)/\sqrt{245}$. The two values there are geometric heights $\sqrt{245}/6$ and $\sqrt{245}/2$.

Any two distinct heights in this range can be matched geometrically when the axis is allowed to depend on them. Let the reciprocals of twice their heights be $0<d<e<2-\sqrt3$. Set $c=(e-d)/2$, $A=(e+d)/2$ and $a,b=(\sqrt{2-2c^2-A^2}\pm A)/2$. Since $\sqrt{2-2c^2-A^2}>1>A+2c$, these are ordered positive coordinates of a unit vector. Their signed sums $a-b+c$ and $a-b-c$ are $e$ and $d$. With classical RH as input, this construction also applies to two supplied distinct actual zero ordinates, with a starting quaternion chosen independently for each target. A fixed axis has a match at an actual ordinate precisely when that ordinate passes the geometric equality.

For a fixed right factor and target scalar $t$, minimizing chordal distance aligns the imaginary directions of the two unit quaternions. The resulting distance is

$$
2\left|\sin\!\left(\frac{\arccos(\operatorname{Re}(hR))-\arccos t}{2}\right)\right|.
$$

When $0<\alpha<\pi/12$, the nearest scalar latitude is that of $R$ for each right factor. The minimum over the right factors is zero for an axis with a zero coordinate. When every coordinate is nonzero and some signed sum vanishes, the minimum is $\alpha^2/(2\sqrt3)+O(\alpha^4)$. This follows from the half-integral right factor whose absolute scalar part changes from $1/2$ to $(\cos\alpha)/2$. If all coordinates and signed sums are nonzero, the distance is $C(u)\alpha+O(\alpha^2)$, where $C(u)$ is the smaller of $\min_i|u_i|$ and $\min_\epsilon|\epsilon\cdot u|/\sqrt3$. These terms come from the axial and half-integral scalar latitudes, respectively. The directions $(1,2,3)/\sqrt{14}$ and $(1,2,4)/\sqrt{21}$ give the quadratic case and the linear coefficient $1/\sqrt{63}$.

Substituting $\alpha_\gamma$ gives distance of order $\gamma^{-2}$ in the quadratic case and $\gamma^{-1}$ in the linear case at the actual ordinates, using the critical-line location given by [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis). This is the chordal readout of one signed endpoint with freely chosen starting quaternion. A prescribed gate word, Hopf lift or clock fixes additional data.

## 31.9.2 Why Pinned at 1/2? Three Seesaw Balances Along the Circular-Arc Chain in the 2026 Formalized Proof Architecture {#sec-ch31-9-2}

As the symmetric quartic counterexample in [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md) proved, functional symmetry $\xi(s) = \xi(1 - s)$ alone cannot prevent zeros from drifting off the critical line. To anchor our analysis of the critical-line locking mechanism on machine-checked ground, we first record the ten general frozen theorems (green **`LEAN ✓`**) covering completed-$\xi$ reflection and endpoints, Cayley midline and Toeplitz positive-semidefiniteness criteria, the integrated explicit formula and RH power threshold, the rational Adelic product formula, and classical RH alongside Dirichlet GRH:

::: {.theorem #thm-ch31-arc-rh-critical-adelic-explicit-anchors title="Completed ξ Reflection & Endpoints, Cayley Midline & Power-Sum Toeplitz Circle Criteria, Unconditional Integrated Explicit Formula & RH Square-Root Threshold, Rational Adelic Product Formula, and RH & Dirichlet GRH" lean="D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta D5/S3/Zeros/CompletedZeta.xi_reading_reflection D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_eq_zero_re"}
Across completed Riemann $\xi$ analysis, Cayley midline geometry, integrated explicit formulas, rational Adelic embeddings, Toeplitz positive semidefiniteness, and Dirichlet $L$-function zeros, the following five groups of ten frozen propositions hold:

1. **Completed $\xi$ Identity, Entire Reflection Symmetry, and Polar Endpoint Values** ([`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values)): For every $s \in \mathbb{C}$ with $s \neq 0$ and $s \neq 1$, $\operatorname{xiReading}(s) = \frac{1}{2}s(s - 1)\operatorname{completedZetaReading}(s)$; for all $s \in \mathbb{C}$, $\operatorname{xiReading}(1 - s) = \operatorname{xiReading}(s)$; and at the polar endpoints, $\operatorname{xiReading}(0) = \frac{1}{2}$ and $\operatorname{xiReading}(1) = \frac{1}{2}$;

2. **Cayley Unit-Circle Critical-Line Criterion and Finite Power-Sum Toeplitz Circle Lock** ([`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)): For every $s \in \mathbb{C}$, $\operatorname{cayleyRatio}(s) = \frac{s - 1}{s}$ (taking value $0$ at $s = 0$ under Lean's total division) satisfies $\lVert\operatorname{cayleyRatio}(s)\rVert = 1 \iff \operatorname{Re}(s) = \frac{1}{2}$; and for any finite nonzero family $u : \operatorname{Fin}\,m \to \mathbb{C}$ invariant under inverse conjugation $u(\sigma(j)) = (\overline{u(j)})^{-1}$ for some permutation $\sigma$ of $\operatorname{Fin}\,m$ and any $N \in \mathbb{N}$ with $\lvert\operatorname{range}(u)\rvert \le N + 1$, the power-sum Toeplitz matrix $[p_{j-k}]_{0 \le j,k \le N}$ ($p_n = \sum_j u_j^n$) is positive semidefinite if and only if $\lVert u(j)\rVert = 1$ for every $j$;

3. **Unconditional Integrated Explicit Formula and Square-Root Threshold from the Riemann Hypothesis** ([`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)): Unconditionally for every real $y > 0$, the integrated zero sum $\operatorname{actualH}(y) = \sum_\rho \frac{e^{y\rho}}{\rho(1 - \rho)}$ over all nontrivial zeros with multiplicity equals $U(e^y) - \ln(2\pi) + \operatorname{trivialT}(y)$; and with Mathlib's `hRH : RiemannHypothesis` supplied by the frozen [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) (which states that every zero of `riemannZeta` outside $-2(n+1)$ and $1$ has real part $\frac{1}{2}$), every real $\theta \in \mathbb{R}$ satisfies $\lim_{x \to +\infty} U(x)/x^\theta = 0 \iff \frac{1}{2} < \theta$;

4. **Rational Adelic Finite-Product Formula** ([`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)): For every nonzero rational $x \in \mathbb{Q} \setminus \{0\}$, the product of its real absolute value $\lvert x\rvert$ and the finitely supported product $\prod^{\mathrm{fin}}_{p : \mathrm{Nat.Primes}} \operatorname{padicNorm}(p, x)$ over all primes equals $1$;

5. **The Riemann Hypothesis and Dirichlet GRH** ([`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)): Every complex zero $\rho$ of $\zeta$ outside $\{1, -2, -4, \ldots\}$ has real part $\frac{1}{2}$ (`RiemannHypothesis`), and for every positive modulus $q \ge 1$ and Dirichlet character $\chi \bmod q$, every zero of $L(\rho, \chi)$ in the open strip $0 < \operatorname{Re}(\rho) < 1$ also has real part $\frac{1}{2}$ (`DirichletLZerosOnLine`).
:::

::: proof
Clause 1 follows from the pole-cleared `completedRiemannZeta₀` decomposition, symmetry $\Lambda_0(1 - s) = \Lambda_0(s)$, and vanishing of $s(s - 1)$ at $\{0, 1\}$; Clause 2 combines $\lvert s - 1\rvert^2 - \lvert s\rvert^2 = 1 - 2\operatorname{Re}(s)$ with Lagrange interpolation test vectors against unit-circle rank-one outer products.

Clause 3 equates Laplace transforms along $\operatorname{Re}(s) = 2$ and applies $L^1$ Fourier inversion in `WholeFormula`, and uses `hRH` in `RHPowerThreshold` to establish the $\frac{1}{2} < \theta$ threshold; Clause 4 cancels prime factorizations between $\lvert x\rvert$ and `finprod padicNorm`; Clause 5 combines the $\theta$-lift covolume one-sided weighted prime-error bound with the real-residue sign condition of the polar Landau lemma and noncancellation under a suitable quadratic twist to rule out zeros on $\operatorname{Re}(s) > \frac{1}{2}$ (excluding $s = 1$ for the principal character), applies the functional equation on the left half-strip, and specializes to modulus $1$. The full proof is checked by the Lean kernel.
:::

Now examine the November 2026 Lean 4 proof architecture of Levent Alpöge and its modular `D5/S3/Zeros/GRH` realization (~$76{,}000$-line `lsernau/grh-lean` compact edition and companion guide *Symmetry on the Critical Line*): why are all nontrivial zeros locked at $\sigma = \frac{1}{2}$ rather than $\frac{3}{5}$ or $\frac{4}{7}$? Three interlocking mathematical engines drive the proof, and each one exhibits a transparent structural counterpart inside the circular-arc geometry of `OmegaMath` (`manual derivation` / `MODEL`):

### 31.9.2.1 Landau One-Sided Positivity and the Corner-Free Ramp Smoothing Kernel {#sec-ch31-9-2-1}

Truncating von Mangoldt's sum with a discontinuous flat step $\psi(x) = \sum_{n \le x} \Lambda(n)$ produces the Mellin kernel $\frac{1}{s}$, whose slow $\mathcal{O}(\lvert t\rvert^{-1})$ vertical decay unleashes boundary Gibbs–Turán pseudo-zero spikes ([§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)). Replacing the hard step $\mathbf{1}_{u \ge 1}$ by the continuous **piecewise-linear ramp smoothing kernel** $k_{\mathrm{ramp}}(u) := (u - 1)_+ = \max(u - 1, 0)$ gives the integrated sum $\psi_1(x) = \sum_{n \le x}\Lambda(n)\bigl(\frac{x}{n} - 1\bigr)$. Here $\Lambda(p^j)=\log p$ for primes $p$ and $j\ge1$, and $\Lambda$ vanishes otherwise. Subtracting the main term gives $U(x)=\psi_1(x)-x\log x+(1+\gamma)x$, where $\gamma$ is Euler's constant. The ramp kernel has quadratic vertical Mellin decay. The frozen [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies `hRH` for the second formula.

$$
\begin{aligned}
\int_1^\infty (u - 1)\,u^{-s}\,\frac{du}{u} &= \frac{1}{s - 1} - \frac{1}{s} = \frac{1}{s(s - 1)} \qquad (\operatorname{Re}(s) > 1), \\
\lim_{x \to +\infty}\frac{U(x)}{x^\theta} = 0 &\Longleftrightarrow \theta > \frac{1}{2},
\end{aligned}
$$

The denominator in the first formula corresponds to the zero weight $1/(\rho(1-\rho))$ in the integrated explicit formula. The second formula gives $x^\beta-U(x)\ge0$ for each $\beta=\tfrac12+\varepsilon$ with $\varepsilon>0$, for all sufficiently large $x$ with the threshold allowed to depend on $\varepsilon$. With $v=\log x$, division by $e^v$ writes the same bound as $e^{-v}U(e^v)\le e^{(\beta-1)v}$. [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)

The frozen GRH proof uses a quadratic-twist remainder. Take a prime $d\equiv7\pmod8$ and a positive integer $M$ with $(M,d)=1$. Write $\chi_d(n)=(n/d)$. Set $w(n)=\Lambda(n)(1-\chi_d(n))$ on $n\equiv1\pmod M$ and zero elsewhere. With $C_{d,M}=\operatorname{Re}\operatorname{logDerivMean}(d,M,1)$, the ramp-scale twisted remainder at $x>0$ is $A_{d,M}(x)=R_w(x)-x\log x/\varphi(M)-xC_{d,M}$, where $R_w(x)=\sum_n w(n)(x/n-1)_+$. The frozen lemma gives an `IsPolar` representation with residue function $r$ for $E(v)=e^{-v}A_{d,M}(e^v)=\operatorname{primeError}(d,M,e^v)$. [`primeError_eq_sum`](lean:D5/S3/Zeros/GRH/New/Endgame/PrimeError.primeError_eq_sum), [`isPolar_primeError`](lean:D5/S3/Zeros/GRH/New/Endgame/PrimeError.isPolar_primeError)

For $\beta>0$, the polar Landau lemma requires the eventual bound $E(v)\le e^{(\beta-1)v}$ and $\operatorname{Re}r(x)\ge0$ at every real $x>\beta$. At ramp scale the bound is equivalent to eventual nonnegativity of $x^\beta-A_{d,M}(x)$. The lemma gives $r(\rho)=0$ for $\operatorname{Re}\rho>\beta$. The residue contains differences of zero multiplicities between the original functions and their twists, so excluding a target zero also requires choosing a twist that leaves its multiplicity visible in the residue. [`IsPolar.landau`](lean:D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau), [`exists_entireL_quadTwist_ne_zero`](lean:D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero)

Geometrically (`MODEL`), smoothing away the step discontinuity mirrors how $\mathcal{B}_\Omega$'s second-order circular-arc waist ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)) eliminates the spurious $90^\circ$ midpoint crease $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$ of the flat causal diamond $\diamondsuit$ ([§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md))!

Octant addresses give an explicit model for the nonnegative-coefficient hypothesis. Assign each word $w$ of length $L$ the weight $D(w)^{-t}$, where $t\ge0$ and $D(w)$ is the lattice index of its three primitive columns. Put the total weight of level $L$ at the integer $n=4^L$ and set the other coefficients to zero. Three corner branches preserve the index and one central branch doubles it, giving $a_{4^L}=(3+2^{-t})^L$. In its half-plane of convergence the Dirichlet series is $1/[1-(3+2^{-t})4^{-s}]$, with a simple pole at its real abscissa of convergence $\log_4(3+2^{-t})$. This address model has nonnegative coefficients and an integral lattice-volume bound, with an abscissa strictly above $1/2$. For the actual prime remainder the one-sided estimate above supplies a further input. (Hand derivation. By [§30.7.3](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-3), $\binom{L}{k}3^{L-k}$ addresses choose the central cell $k$ times and have lattice index $2^k$. The binomial theorem gives $\sum_k\binom{L}{k}3^{L-k}2^{-kt}=(3+2^{-t})^L$, and $3+2^{-t}>2$ puts the abscissa above $1/2$.)

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="landau-ramp-smoothing-vs-diamond-crease" height="520"}
**Landau One-Sided Ramp Smoothing Kernel Versus Flat Step Cutoff and the $90^\circ$ Diamond Crease (`landau-ramp-smoothing-vs-diamond-crease`).** Contrasts the translucent magenta circumscribing causal diamond $\diamondsuit$ carrying its magenta $90^\circ$ midpoint crease ring ($\Delta w' = -2$) against the smooth violet spindle $\mathcal{B}_\Omega$ with its cyan zero-slope waist ($\Delta w' = 0$), alongside the right-hand kernel plate pairing the dashed magenta step $1[t \ge 1]$, cyan continuous ramp $(t - 1)_+$, and ink interpolated kernel; dragging the amber handle from $\lambda = 0$ to $\lambda = 1$ shrinks both the crease jump $-2(1-\lambda)$ and the $t = 1$ magenta spike $1 - \lambda$ to zero (see [@thm-ch31-arc-rh-omega-axiom-free-anchors], [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]).
:::

### 31.9.2.2 Automorphic Gram Determinant Upper Bound and Adelic Product-Formula Floor {#sec-ch31-9-2-2}

The covolume bound in the arithmetic $\theta$-lift argument concerns nondegenerate auxiliary data under its stated hypotheses. For modulus one, the construction of `HypsAlt` uses $\theta$-lifts, Galois representations, the covolume bound, and local matching. The Euclidean Gram calculation gives a concrete comparison. [@rem-ch31-alpoge-landau-seesaw-literature] [Arithmetic inputs in Appendix M.1](ch34-s28-s03-s01-sampling-windows.md#sec-ch34-s28-s03-s01-sampling-windows)

Take three nonzero integer quaternions $a,b,c$ with the usual Euclidean inner product on $\mathbb R^4$. Write $(v_1,v_2,v_3)=(a,b,c)$ and $G=[\langle v_i,v_j\rangle]$. Before normalization the Gram determinant is the integer $N=\det G$. Set $P=\lVert a\rVert^2\lVert b\rVert^2\lVert c\rVert^2>0$. Dividing row and column $i$ of $G$ by $\lVert v_i\rVert$ gives the Gram matrix of the unit vectors. Its determinant is $\operatorname{detGram3}(a,b,c)=N/P$, the squared volume of their parallelotope. Since $x^{\mathsf T}Gx=\lVert\sum_i x_i v_i\rVert^2$, $G$ is positive semidefinite and $N>0$ exactly when $a,b,c$ are linearly independent. Hadamard's inequality gives $N\le P$.

For a nonzero rational determinant $q$, assume its reduced denominator divides a positive integer $D$. Then $Dq$ is a nonzero integer with $\operatorname{padicNorm}(p,Dq)\le 1$ for every prime $p$. The product formula applied to $Dq$ gives $\lvert Dq\rvert=\left(\prod_p^{\mathrm{fin}}\operatorname{padicNorm}(p,Dq)\right)^{-1}\ge 1$, hence $\lvert q\rvert\ge 1/D$. For $N>0$, the integer bound $N\ge1$ gives the floor $1/P$ after dividing by $P$. [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)

$$
\begin{aligned}
0\le N/P &\le 1,\\
1/P\le N/P &\le 1 \qquad (N>0).
\end{aligned}
$$

For $(\mathbf{1},p_{1/2},q_{1/2})$ the squared norms are $1,2,2$ and $N=1$, so the normalized determinant attains the floor $1/P=1/4$. The frozen orthogonal-triad result expresses the same equality under `IntRatio.Equivalent`. [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)

For $(\mathbf{1},p_{1/2},p_{1/2}^{2})$, the third vector is $2(p_{1/2}-\mathbf{1})$, so the triple is linearly dependent. Here $P=8$ and $N/P=0$. The positive floor requires $N>0$.

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="gram-covolume-adelic-product-floor" height="520"}
**Gram Covolume Hadamard Upper Bound and Adelic Product-Formula Integer Floor (`gram-covolume-adelic-product-floor`).** The three cyan unit vectors span a violet parallelotope whose squared volume is the normalized Gram determinant $N/P$. Here $N=\det G$ is computed from the original integer quaternions $a,b,c$, and $P=\lVert a\rVert^2\lVert b\rVert^2\lVert c\rVert^2$ uses their squared norms. The dashed cube marks Hadamard's upper bound $1$. The cyan floor $1/P$ bounds $N/P$ from below when $N$ is a positive integer. Drag the amber handle across the five triples. At `(1, pHalf, qHalf)`, $N=1$ and $P=4$, so $N/P=1/4$ meets the floor. At the fifth station, collinear doubling gives $N=0$, $P=8$, and $N/P=0$, with $1/8$ shown as a reference (see [@thm-ch31-arc-rh-omega-axiom-free-anchors], [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]).
:::

### 31.9.2.3 Square-Root Least-Action Seesaw Balance of the m-Step Theta-Lift Chain {#sec-ch31-9-2-3}

**How does the square-root exponent arise in the seesaw cost model?** Control of automorphic inner products in the 2026 proof architecture involves Kudla's **seesaw duality identity**, $\theta$-lifts, and definite compact groups and positive-definite integral lattices (`Literature`, preceding subsection). `OmegaMath`'s compact spherical Hurwitz and Ramanujan prime-rotor lattices ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five), [`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)) provide a geometric comparison. At scale $x>0$ we define two opposing toy costs for an $m$-step relay (`MODEL`):

- **Endpoint entry error $\mathcal{E}_{\mathrm{end}}(m):=\frac{x}{m}$** mimics decreasing entry residuals at the poles `0` and `1` as the relay is refined.
- **Mid-chain denominator curvature tax $\mathcal{E}_{\mathrm{mid}}(m):=m$** mimics increasing intermediate cost as steps are added, by analogy with rational Adelic denominator complexity.

Summing the two model costs gives an exact square-completion (AM–GM) identity (`manual derivation`) with a unique global minimum over positive real $m$:

$$
\mathcal{E}_{\mathrm{total}}(m; x) \;=\; \frac{x}{m} + m \;=\; \left(\sqrt{\frac{x}{m}} - \sqrt{m}\right)^2 + 2\sqrt{x} \;\ge\; 2\,x^{\mathbf{1/2}},
$$

$$
\frac{x}{m}=m \quad \Longleftrightarrow \quad m=m_*=\sqrt{x} \quad \Longrightarrow \quad \mathcal{E}_{\mathrm{total}}(m_*;x)=2\sqrt{x}.
$$

If $m$ is restricted to positive integers, the difference between consecutive costs is $\mathcal E_{\mathrm{total}}(m+1;x)-\mathcal E_{\mathrm{total}}(m;x)=1-x/[m(m+1)]$. This difference is strictly increasing in $m$, so two consecutive steps $m,m+1$ are tied for the minimum exactly when $x=m(m+1)$ for an integer $m\ge1$. For example, at $x=2$ the total cost is $3$ at both $m=1$ and $m=2$.

In minimal circular-arc geometry (`MODEL`), Jensen convexity minimizes cumulative sagitta across an $m$-arc chain joining `0` and `1` at equal step angles. With too few steps ($m\ll\sqrt{x}$) the model entry cost dominates, and with too many ($m\gg\sqrt{x}$) the model denominator cost dominates. The continuous model balances the costs `1 : 1` at $m_*=\sqrt{x}$. The exponent in the actual RH proof comes from an arithmetic one-sided estimate. Under the applicable hypotheses for the modulus-one argument in Appendix M.1, including the `TopG` family and the modulus-one host, fix the loss exponents $e_D=2,e_L=0$. For each sufficiently small $\varepsilon>0$, the scale constraint $m\le x^{1/2+\varepsilon/2}$ and bounds on group sizes, character weights and errors give $U(x)\le x^{1/2+9\varepsilon}$ throughout arbitrarily late windows $[Y,Y^{3/2}]$. Taking sufficiently small $\varepsilon>0$ and applying the one-sided window criterion yields RH. The minimum of $x/m+m$ gives the square-root scale of the toy model. [Arithmetic one-sided estimate and hypotheses in Appendix M.1](ch34-s28-s03-s01-sampling-windows.md#sec-ch34-s28-s03-s01-sampling-windows)

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="theta-lift-m-step-seesaw-sqrt-balance" height="520"}
**$m$-Step $\theta$-Lift Chain Seesaw Cost Model (MODEL) and the $x^{1/2}$ Square-Root Saddle (`theta-lift-m-step-seesaw-sqrt-balance`).** At benchmark scale $X = 64$, the violet spindle $\mathcal{B}_\Omega$ carries two magenta polar entry flares $X/m$, $m$ violet middle rungs, and the cyan total-error chain above the ink seesaw beam carrying $X/m$ and $m$, paired on the right-hand plate with the decaying magenta curve $X/m$, rising violet line $m$, and cyan sum envelope; at the unique square-root saddle $m_* = \sqrt{X} = 8$ (`8 + 8 = 16 = 2√64`) the chain lies flush on the spindle and the beam stands level, while dragging the right-end amber handle away from $m_*$ tilts the beam across under- and over-segmented regimes (see [@thm-ch31-arc-rh-omega-axiom-free-anchors]).
:::

### Which finite Li readings retain radial displacement? {#sec-ch31-9-li-radial-projection}

The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $\operatorname{Re}\rho=1/2$ for each nontrivial zeta zero, so its Cayley rotor $z=1-1/\rho$ lies on the unit circle. To compare the finite readings of [the Li–sagitta model](ch34-s30-arc-body-calculus-and-finite-stokes.md#prop-ch34-li-sagitta-frozen), use synthetic quartets at phases $\pm\theta_j$ and radial logarithms $\pm\eta_j$. Radial projection sends both radii to one and retains every occurrence. One quartet contributes $4-4\cos(n\theta_j)\cosh(n\eta_j)$ to the $n$th Li sum. Its difference from the projected sum is $-4\cos(n\theta_j)(\cosh(n\eta_j)-1)$.

Take $K$ quartets with $\theta_j=(2j+1)\pi/(2K)$ for $0\le j<K$ and a common radial displacement $\eta>0$. The $2K$ unit phases are the roots of $z^{2K}=-1$. Their $n$th power sum vanishes unless $n=2Km$, where it is $2K(-1)^m$. Consequently the first $2K-1$ Li readings agree exactly with the unit-phase projection. The first differing reading is $2K$, and the first negative reading is $4K$.

The first difference cannot be delayed further for $K$ quartets. The original and projected monic root polynomials have degree $4K$, constant coefficient one and reciprocal coefficients, since the quartets are closed under inversion. Newton identities recover the first $2K$ coefficients from the first $2K$ power sums. Reciprocity supplies the rest. Equality of those Li readings would make the multisets coincide.

**Detecting off-circle rotors with a finite matrix (by hand).** For $K$ quartets counted with multiplicity, set $m_n=(4K)^{-1}\sum_z z^n$. The finite Li readings give $m_n=1-\Lambda_n/(4K)$, with $m_0=1$ and $m_{-n}=m_n\in\mathbb R$. Set $x=(z+z^{-1})/2$ and identify conjugate values of $x$, leaving $r\le K$ classes. Then $T=(m_{j-i})_{0\le i,j\le 2r}$ is positive semidefinite exactly when all rotors lie on the unit circle.

For a real-coefficient polynomial $f(z)=\sum_{j=0}^{2r}c_jz^j$, the matrix gives

$$
c^{\mathsf T}Tc=\frac1{4K}\sum_z f(z)f(z^{-1}).
$$

When every rotor lies on the unit circle, this averages squared absolute values. If any $x$ is nonreal, take $f(z)=z^rP(x)$ with $P$ real and of degree at most $r$. Requiring $\operatorname{Re}P(x)=0$ at the $r$ representatives leaves a nonzero solution. If it vanished at all representatives, conjugation would give more than $r$ roots. Thus at least one value of $P(x)$ is nonzero and purely imaginary. Each quartet contributes $\operatorname{Re}(P(x)^2)/K$, and the sum is strictly negative.

If all representatives are real and some $x_*\notin[-1,1]$, take a polynomial $Q$ of degree $r-1$ vanishing at the other representatives and set $f(z)=z^r(z-z^{-1})Q(x)$. Each term is $-4(x^2-1)Q(x)^2$, with a negative contribution at $x_*$ and zero elsewhere. In the remaining case all $x$ lie in $[-1,1]$, so the two roots of $z^2-2xz+1=0$ lie on the unit circle.

The common-displacement example above gives $T_{2K-1}=I$. Adding lag $2K$ makes the quadratic form on the unit vector $(e_0+e_{2K})/\sqrt2$ equal to $1-\cosh(2K\eta)$, attaining the uniform $2K$ bound. In this example matrix positivity fails at lag $2K$, while the first negative scalar Li reading occurs at $4K$.

When the actual phase differs from its calibrated value $\theta_j$ by $\Delta_j$, the same vector gives

$$
1+m_{2K}=1-\frac1K\sum_j\cos(2K\Delta_j)\cosh(2K\eta_j).
$$

Suppose the phase errors independently satisfy $|2K\Delta_j|\le q_j\le\pi/2$ and the model admits every preparation in those intervals. The largest quadratic form occurs at the edges of the intervals and replaces each cosine by $\cos q_j$. If the last moment is measured within $\varepsilon$, a recorded form below $-\varepsilon$ certifies negativity. At small offsets the leading term is $2K\sum_j(\Delta_j^2-\eta_j^2)$. Phase drift and radial displacement compete at the same order.

The inverse map is $\rho=1/(1-z)$. For $z=e^\eta e^{i\theta}$ the half-plane offset and height are

$$
\operatorname{Re}\rho-\tfrac12=-\frac{\sinh\eta}{2(\cosh\eta-\cos\theta)},\qquad
\operatorname{Im}\rho=\frac{\sin\theta}{2(\cosh\eta-\cos\theta)}.
$$

The points lie in the open strip if $\cos\theta<e^{-|\eta|}$. Taking $\eta=\alpha(\pi/(2K))^2$ with fixed $0<\alpha<1/2$ gives this condition. At the smallest phase the offset magnitude tends to $\alpha$ and the height is asymptotic to $2K/\pi$. The exact equality of the early finite readings therefore persists at a fixed nonzero limiting offset in this synthetic comparison.

With the same phases calibrated in advance and separate small displacements $\eta_j$, only $K$ specified readings are needed to recover the squared displacements $u_j=\eta_j^2$. Use frequencies $\nu_0=2K$ and $\nu_i=i$ for $1\le i<K$. Let $U$ be the orthogonal cosine matrix with row zero constant $1/\sqrt K$ and entries $\sqrt{2/K}\cos(i\theta_j)$ in the other rows. Since $\cos(2K\theta_j)=-1$, the $2K$th Li residual supplies the constant row. After dividing each residual by $-2\nu_i^2$, applying the row normalization and reversing the sign of the constant row, the data are

$$
F_i(u)=\sum_j U_{ij}\frac{2(\cosh(\nu_i\sqrt{u_j})-1)}{\nu_i^2}.
$$

The leading term in $U^{\mathsf T}F(u)$ is $u$. The term of degree $m\ge2$ is $2U^{\mathsf T}\operatorname{diag}(\nu_i^{2m-2})Uu^{\circ m}/(2m)!$. Thus on $0\le u_j\le M$ the Euclidean Lipschitz constant of the remainder $R(u)=U^{\mathsf T}F(u)-u$ is at most $\sinh z/z-1$ for $z=2K\sqrt M$. At $z\le1$ this gives the lower Lipschitz bound $2-\sinh1$ on the normalized data map. For an open-strip comparison, choose the upper bounds of the closed estimation box so that $\cos\theta_j<e^{-\eta_j}$ holds throughout.

If the calibrated unit baseline is known and each raw Li reading has error at most $\varepsilon$, normalization gives a Euclidean error bound

$$
\varepsilon\left[\frac1{64K^5}+\frac1{2K}\sum_{n=1}^{K-1}\frac1{n^4}\right]^{1/2}.
$$

For normalized data $y$, iterate $v\mapsto\Pi(U^{\mathsf T}y-R(v))$, where $\Pi$ projects onto the admitted box. Projection is nonexpansive and the map is a contraction. Its squared-displacement error is bounded by the normalized data error divided by $2-\sinh1$. Taking square roots gives coordinatewise radial error bounds. Fewer than $K$ continuous real readings cannot identify arbitrary displacements on an open $K$-dimensional box by invariance of domain. A common radial displacement is exactly invisible to the first $K-1$ selected frequencies, which explains the role of the $2K$th one.

---

## 31.9.3 Fourfold Duality Table, Epistemological Boundaries, and Off-Line Tearing Quantitative Audit {#sec-ch31-9-3}

We consolidate the minimal circular-arc equatorial spectral seesaw model, the four-row duality and counterfactual failure table, the frozen theorems and the scope of the classical literature, and the exact rational quantitative audit:

::: {.definition #def-ch31-arc-body-riemann-seesaw-duality title="Minimal Circular-Arc Spacetime Body and Riemann Equatorial Spectral Seesaw Model (MODEL)"}
On the ternion sphere $\mathbb{T}_3 \cong S^3(1)$ and primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$, define the **Equatorial Self-Dual Spectral Conservation and Seesaw Model** (`MODEL`) $\mathfrak{S}_{\mathrm{ARC\text{-}RH}} = \bigl(\mathcal{B}_\Omega,\; \{0, \frac{1}{2}, 1\},\; k_{\mathrm{ramp}},\; \det\mathbf{G},\; \mathcal{E}_{\mathrm{total}}(m; x)\bigr)$:

1. **`0 · 1/2 · 1` Cavity–Strip Three-Anchor Map**: Pairs the past launch pole $u = 0$, corner-free maximal-waist equator $u = \frac{1}{2}$ ($\Delta w_+'(\frac{1}{2}) = 0$), and future re-closure pole $u = 1$ of $\mathcal{B}_\Omega$ with the polar endpoints $\{0, 1\}$ ($\xi(0) = \xi(1) = \frac{1}{2}$) and unit-circle Cayley critical line $\operatorname{Re}(\rho) = \frac{1}{2}$ ($\lVert(\rho - 1)/\rho\rVert = 1$) of $\xi(s)$;

2. **Ramp De-Creasing and Gram–Adelic Non-Degeneracy**: Pairs the continuous ramp kernel $k_{\mathrm{ramp}}(u) = (u - 1)_+$ (Mellin kernel $\frac{1}{s(s-1)}$) with $\mathcal{B}_\Omega$'s elimination of the $90^\circ$ flat-diamond crease, and pairs the nondegenerate Gram volume bound $\det\mathbf{G} \ge \mathcal{F}_{\mathrm{Adelic}}(D) > 0$ with Adelic product conservation and positive dual-arc Gram volume;

3. **$m$-Step Square-Root Cost Model**: At scale $x>0$ the toy total cost $\mathcal{E}_{\mathrm{total}}(m;x):=\frac{x}{m}+m\ge2\sqrt{x}$ has its unique equal-cost minimum over positive reals at $m_*=\sqrt{x}$. Integer steps can tie at $x=m(m+1)$. The square-root scale is a model comparison with $\sigma=\frac12$. The actual RH exponent comes from the arithmetic one-sided estimate cited above. Counterfactual off-line ($\delta>0$) cavity tearing at pole `1` is represented by $X^{1/2+\delta}-X^{1/2-\delta}>0$ for $X>1$.
:::

The table below synthesizes $\mathcal{B}_\Omega$ geometry, Riemann critical-line and 2026 proof-architecture mechanisms, and counterfactual off-line breakdown across four structural axes (`MODEL`):

| Duality & Audit Axis | Minimal Circular-Arc Body $\mathcal{B}_\Omega$ (`OmegaMath` Cell) | Riemann Law $\operatorname{Re}(\rho) \equiv \frac{1}{2}$ & 2026 Proof Architecture | Counterfactual Breakdown (Hypothetical Off-Line $\delta > 0$) |
| :--- | :--- | :--- | :--- |
| **1. Causal & Symmetry Skeleton** | `0 ⇉ 1/2 ⇉ 1` conjugate arcs ($Q = \frac{1}{2}$), past–future self-dual mirror at $u = \frac{1}{2}$ | $\xi(s) = \xi(1 - s)$, $\xi(0) = \xi(1) = \frac{1}{2}$, nontrivial zeros locked on $\sigma = \frac{1}{2}$ | Forward/reverse modulus split $X^{1/2+\delta} \neq X^{1/2-\delta}$ tears dual arcs open at pole `1` |
| **2. Volume & Non-Degeneracy Lock** | Mother-axiom PSD $\det\mathbf{G}_n \ge 0$ and orthogonal-triad excess $\operatorname{detGram3} = \frac{1}{4} > 0$ | Automorphic Gram Hadamard upper bound paired with integrality / product-formula floor $N\ge1$ for nondegenerate data | Power-sum Toeplitz kernel develops $\lambda_{\min} < 0$; arc volume collapses into flat slivers |
| **3. Optimal Step Count & `1/2` Model Scale** | Jensen convexity minimizes cumulative sagitta of an $m$-arc chain at equal step angles | Seesaw toy cost (`MODEL`) $\frac{x}{m}+m$ attains $2\sqrt{x}$ at the positive real minimizer $m_*=\sqrt{x}$. The actual RH exponent follows from the arithmetic one-sided estimate in Appendix M.1 | Polar tangent blowup ($m \ll \sqrt{x}$) or mid-chain prime-denominator explosion ($m \gg \sqrt{x}$) |
| **4. Isotropic Spectral Polishing** | Hurwitz / LPS prime rotors (`hurwitz_core_unit`, `lps_hecke_traces`) weave a crease-free spindle | Dirichlet GRH enforces uniform $O(X^{-1/2}\ln(qX))$ square-root cancellation across all coprime residue classes $\pi(X; q, a)/X$ | Directional prime clumping and residual $90^\circ$ flat causal-diamond creases erupt |

::: {.remark #rem-ch31-alpoge-landau-seesaw-literature title="Frozen RH and Dirichlet GRH, Analytic & Automorphic Literature, and Open Frontiers (Literature / OPEN)"}
Enforcing our epistemological contract, we partition frozen theorems, classical literature, and open problems explicitly:

1. **Classical Analytic, Determinant, and Automorphic Seesaw Literature (`Literature`, not formalized in our lockfile beyond [@thm-ch31-arc-rh-omega-axiom-free-anchors]–[@thm-ch31-arc-rh-critical-adelic-explicit-anchors])**: The completed $\xi(s)$ functional equation and critical-line conjecture originate in B. Riemann (1859); the one-sided real-axis singularity lemma for Dirichlet series with nonnegative coefficients is due to E. Landau (*Math. Ann.* **61**, 527–550, 1905); the positive-definite Gram determinant norm-product bound is due to J. Hadamard (*Bull. Sci. Math.* **17**, 240–246, 1893); seesaw dual reductive pairs for $\theta$-lifts originate in S. S. Kudla (*Progr. Math.* **46**, 244–268, 1984); and compact quaternion Ramanujan prime-rotor graphs originate in A. Lubotzky, R. Phillips & P. Sarnak (*Combinatorica* **8**, 261–277, 1988).

2. **November 2026 Lean 4 Formalization Provenance, Lockfile Import, and Companion Guide (`LEAN ✓` + `Literature`)**: Classical `RiemannHypothesis` and `DirichletLZerosOnLine` for all positive moduli were established by Levent Alpöge's `175,187`-module Lean 4 formalization released on November 20, 2026 (technical overview at [`alpo.ge/remark.pdf`](https://alpo.ge/remark.pdf), vetted by the November 21, 2026 joint Lean and Mathlib statement and independently replayed by `lean4lean`, `nanoda`, and `con-leche`; see [§22.4](ch22-s04-critical-line-and-rh.md) [@conj-riemann-hypothesis]); the ~$76{,}000$-line compact edition ([`lsernau/grh-lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md)) following the same Stepanov / $\theta$-lift covolume method has been imported and frozen in `trureturing@dev` under `D5/S3/Zeros/GRH` (exporting [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) on `{propext, Classical.choice, Quot.sound}`, green `LEAN ✓`; for the companion architecture guide see *Symmetry on the Critical Line: How the Riemann Hypothesis Is Proved*, [`rh.trureturing.org`](https://rh.trureturing.org/riemann-hypothesis/en/)). Supplying frozen [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) for `hRH` in Clause 3 of [@thm-ch31-arc-rh-critical-adelic-explicit-anchors] ([`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)) to obtain $\lim_{x\to\infty} U(x)/x^\theta = 0 \iff \theta > \frac{1}{2}$ unconditionally is a one-step `manual derivation`.

3. **Still-Open Mathematical and Physical Frontiers (Red `OPEN`)**: This formalized proof **does not imply** Hilbert–Pólya self-adjoint operator realization or unrestricted-support GUE number variance ([@prob-ch31-hilbert-polya-and-full-gue-duality]), an independent elementary Schur–Hermite–Biehler modifier construction without invoking $\theta$-lifts ([@prob-ch34-schur-hb-kernel-positivity-bridge]), the multiplicative-tree shift-entanglement area law ([@prob-ch34-arithmetic-pivot-area-law]), simplicity of nontrivial zeros, `ERH` for general Dedekind $\zeta_K$ or `Grand RH` for higher-rank automorphic $L$-functions, or continuum 4D spin-$2$ gravitational emergence ([@prob-ch34-gravity-dynamics-and-coupling]).
:::

::: {.example #ex-ch31-seesaw-ramp-and-offline-tear-audit title="Quantitative Audit: Seven-Rung Rational Seesaw Table at X = 64, Ramp Smoothing Integral, and Off-Line Spindle-Tearing Ledger"}
We verify the three quantitative benchmarks of this section in exact rational and double-precision arithmetic (`manual derivation` / `NUM`):

1. **Exact Rational Seesaw Balance Across $m \in \{1, 2, 4, 8, 16, 32, 64\}$ at Scale $X = 64$**:

   | Steps $m$ | Entry Error $\mathcal{E}_{\mathrm{end}}(m) = \frac{64}{m}$ | Denominator Tax $\mathcal{E}_{\mathrm{mid}}(m) = m$ | Total Budget $\mathcal{E}_{\mathrm{total}}(m) = \frac{64}{m} + m$ | Imbalance $\bigl\lvert\frac{64}{m} - m\bigr\rvert$ | Circular-Arc Chain Regime |
   | :---: | ---: | ---: | ---: | ---: | :--- |
   | $1$ | $64$ | $1$ | $65$ | $63$ | Single-chord kink: polar tangent entry error dominates |
   | $2$ | $32$ | $2$ | $34$ | $30$ | Under-segmented: polar tension outweighs denominator tax |
   | $4$ | $16$ | $4$ | $20$ | $12$ | Sub-saddle flank: entry error still leads $4 : 1$ |
   | **$8$** | **$8$** | **$8$** | **$16 = 2\sqrt{64}$** | **$0$** | **Equatorial square-root saddle $m_* = \sqrt{64} = 8$: exact `8 = 8` handshake** |
   | $16$ | $4$ | $16$ | $20$ | $12$ | Super-saddle flank: denominator tax overtakes $4 : 1$ |
   | $32$ | $2$ | $32$ | $34$ | $30$ | Over-segmented: prime-denominator tax erodes smoothing |
   | $64$ | $1$ | $64$ | $65$ | $63$ | Hyper-fragmented: denominator tax mirrors $m = 1$ blowup |

2. **Exact Ramp-Kernel Smoothing Integral and Off-Line Tearing Audit at $X = 64,\; \gamma_1 \approx 14.13472514$ Across $\delta \in \{0, \frac{1}{6}, \frac{1}{3}\}$**:
   Integrating the continuous ramp kernel $(X/t - 1)_+$ yields the exact closed form (contrasted against the discontinuous unit jump $\Delta = 1$ at $t = X$):

   $$
   \begin{aligned}
   \int_1^X \left(\frac{X}{t} - 1\right)\frac{dt}{t} &= X - 1 - \ln X, \\
   X = 64 \;\Longrightarrow\; 63 - 6\ln 2 &\approx \mathbf{58.841117}, \qquad X = 1 + \eta \;\Longrightarrow\; \frac{1}{2}\eta^2 - \mathcal{O}(\eta^3).
   \end{aligned}
   $$

   At $X = 64 = 2^6$ and first zero ordinate $\gamma_1 \approx 14.13472514$, forward/reverse amplitudes and Cayley moduli split across $\delta \in \{0, \frac{1}{6}, \frac{1}{3}\}$ as follows:

   | Offset $\delta$ | Symmetric Abscissas $(\frac{1}{2}+\delta,\; \frac{1}{2}-\delta)$ | Forward $64^{\frac{1}{2}+\delta}$ | Reverse $64^{\frac{1}{2}-\delta}$ | Ratio & Pole-`1` Tear $\Delta A$ | Cayley Moduli $(\lVert u_+\rVert,\; \lVert u_-\rVert)$ |
   | :---: | :---: | :---: | :---: | :---: | :---: |
   | **$0$ (Proven)** | $(\frac{1}{2},\; \frac{1}{2})$ | **$8$** | **$8$** | **$1 : 1$, zero tear $\Delta A = \mathbf{0}$** | **$(1.0000,\; 1.0000)$ (on unit circle)** |
   | $\frac{1}{6}$ (Counterfactual) | $(\frac{2}{3},\; \frac{1}{3})$ | $16$ | $4$ | $4 : 1$, pole tear $\Delta A = \mathbf{12}$ | $(1.0008,\; 0.9992)$ ($\mathbf{T}_N$ fails PSD) |
   | $\frac{1}{3}$ (Counterfactual) | $(\frac{5}{6},\; \frac{1}{6})$ | $32$ | $2$ | $16 : 1$, pole tear $\Delta A = \mathbf{30}$ | $(1.0017,\; 0.9983)$ (cavity ruptures) |
:::

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="counterfactual-offline-delta-spindle-tear" height="520"}
**Counterfactual Off-Line Offset $\delta > 0$ Split Cayley Images and Spindle Pole Tearing (`counterfactual-offline-delta-spindle-tear`).** Parked at counterfactual station $\delta = 1/6$ ($X = 64$, `16 − 4 = 12`), the left Cayley dial splits a magenta outer bead $\lVert u_+\rVert \approx 1.0008 > 1$ and violet inner bead $\lVert u_-\rVert \approx 0.9992 < 1$ off the cyan unit circle (driving the $96 \times 96$ Toeplitz least eigenvalue strictly negative, $\lambda_{\min} \approx -0.1303 < 0$), while on the right the magenta forward half-spindle swells to $X^{1/2+\delta} = 16$ and the violet conjugate half-spindle shrinks to $X^{1/2-\delta} = 4$ against the dashed cyan $\delta = 0$ ghost spindle (`8 = 8`), ripping open a gap $\Delta = 12$ at pole `1`; drag the amber handle back to $\delta = 0$ to restore corner-free closure or out to $\delta = 1/3$ to widen the tear to $\Delta = 30$ (see [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]).
:::

---

**In the geometric model, the smooth waist of $\mathcal{B}_\Omega$ serves as a drumhead, and the ordinates $\gamma_n$ of critical-line zeros label its imagined overtones. The circular arcs determine the waist, while the arithmetic theorem cited in this section determines the real parts of the zeros.**

In the full 3D interactive laboratory `OMEGA//ARC-RH` below, toggle freely between dual lenses and tour all five progressive experiment cards—from `0 · 1/2 · 1` equatorial standing-wave modes, Landau ramp smoothing, and the Adelic Gram covolume floor for nondegenerate data to the $m$-step $\theta$-lift seesaw cost model’s square-root saddle (`X = 64, m* = 8, 8 + 8 = 16`) and counterfactual off-line $\delta > 0$ spindle tearing—bringing together the geometric–arithmetic backbone of the first nine sections of Chapter 31 from prime minimal circular-arc path integrals, arithmetic pivot tunneling, the Hermite–Biehler monotonicity lock, Adelic error-axis closure, the holographic solenoid, Riemann's 1854 + 1859 spectral polishing, prime-register / zero-eigenmode dual uniformity, and primorial cascade bootstrap with its finite register cap to the equatorial spectral conservation law of $\mathcal{B}_\Omega$!

Next, in the chapter's crowning finale [§31.10, *Three Generations of Riemann Positivity, the 2026 Four-Step Asymmetric Closure Chain, and the Output Reversal of Weil–Li Positivity*](ch31-s10-positivity-three-generations-and-asymmetric-grh-closure.md), we dissect why symmetric inner-product positivity stalled on $\mathbb{Q}$ for over seven decades and watch the four-step asymmetric chain in `D5/S3/Zeros/GRH` reverse Weil–Li positivity from an input assumption into an output corollary, before opening [Chapter 32, *Inexpressible Ternions and the Three-Dimensional Concept-Field Cap*](ch32-inexpressible-ternions-and-three-dimensional-field.md)!

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" height="620"}
**Full Interactive Laboratory for the Minimal Circular-Arc Spacetime Body $\mathcal{B}_\Omega$ and Riemann Equatorial Seesaw Balance (`minimal-arc-body-riemann-seesaw-sandbox`, `OMEGA//ARC-RH`).** Toggle between dual lenses across all five experiment cards: violet renders the 3D minimal circular-arc body $\mathcal{B}_\Omega$, Gram parallelotope, $m$ middle seesaw rungs, and the off-line inner bead $u_-$ and shrunk branch $X^{1/2-\delta}$; cyan renders the `u = 1/2` zero standing waves, Cayley unit circle, continuous ramp $(t - 1)_+$, unit vectors and integer floor (a reference plane for degenerate or interpolated frames), total-error chain $2\sqrt{X}$, and $\delta = 0$ ghost spindle; magenta marks the circumscribing causal diamond $\diamondsuit$ and its $90^\circ$ crease, step jump, polar flares $X/m$, and the off-line outer bead $u_+$, swollen branch $X^{1/2+\delta}$, and pole tear $\Delta$; ink renders axial baselines, interpolated kernels, the Hadamard unit cube, and the seesaw beam; amber is strictly reserved for active controls and the stage handle; red is strictly reserved for `OPEN` badges in the evidence panel and theory drawer; and blue `LEAN ✓ · Axiom-free` plus green `LEAN ✓` badges anchor all eighteen frozen kernel theorems of this section.
:::
