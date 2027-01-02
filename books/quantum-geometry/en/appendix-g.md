# Appendix G Beyond the Stabilizer Polytope: Majorana Codes, Clifford Magic, and Steering {#sec-appendix-g}

Across the main chapters of this book, five converging geometric threads have mapped out the algebraic skeleton of finite-dimensional quantum structures: [Chapter 10](ch10-gram-geometry-and-order.md) analyzed commutation order, compatible Gram geometry, and doily contextuality parity; [Chapter 13](ch13-entanglement-and-chsh.md) showed how the two-qubit cosine arc breaks the classical polygonal Bell (CHSH) bound and shapes remote conditional states into a steering ellipsoid; [Chapter 14](ch14-cloning-codes-and-braids.md) and [Section 14.2](ch14-s02-pauli-syndromes.md) established generalized Pauli-word syndromes and symplectic orthogonality for stabilizer codes; [Chapter 16](ch16-qsvt-walks-and-compilation.md) and [Section 16.3](ch16-s08-finite-gate-polytopes.md) traced how finite discrete gate sets carve polyhedral approximations on the three-sphere; and [Appendix B](appendix-b.md) compiled the graded blade identities, XOR multiplication table, and binary symplectic phase-space dictionary of the Clifford algebra $\mathrm{Cl}_{3,0}(\mathbb{R})$.

Once we step **beyond the boundary of the stabilizer polytope and local hidden-state models**, five concrete finite-dimensional reachability questions immediately arise:

1. **Distance obstructions for small Majorana stabilizer codes**: Under binary self-orthogonality, inclusion of the all-ones total-parity vector, and positive logical dimension ($2 \dim c < n$), can $n \le 14$ Majorana modes ever host a binary code of distance at least $4$?
2. **Multiplicative tensor law for discrete phase-space magic on the equator**: When two single-qubit density states both lie on the equatorial plane of the Bloch ball ($Z$-component equal to $0$), does their two-qubit discrete Wigner $\ell^1$ distance obey an exact compositional formula?
3. **Limits of single-factor factorization for non-equatorial tensor deficits**: Once the second qubit leaves the equator and enters the strictly positive Bloch octant, can the gap (deficit) between the multiplicative baseline and the true two-qubit Wigner distance still factor universally as $\operatorname{COne}(\rho)\, f(\sigma)$?
4. **Pointwise positivity test for odd-prime Clifford third moments**: In odd-prime qudit dimensions, must the third-moment trace $\kappa$ of a normalized state against every stochastic Lagrangian subspace operator stay inside the pointwise interval $0 \le \kappa \le 1$, as the pointwise clause of Conjecture 2 of Zhu, Mao, and Yi (2024) asserts?
5. **Sharp ellipsoid-centre radius for three-setting Pauli steering**: In a two-qubit state, at what exact Euclidean norm $t = \|\vec{c}_B\|$ of Bob's conditional steering-ellipsoid centre does every violation $F_3 > 1$ of the three-orthonormal-setting steering bound vanish?

This appendix answers all five questions through explicit finite-dimensional hand calculations paired with five frozen Lean 4 kernel-verified theorems (verification boundaries in [Appendix C](appendix-c.md)). All five come from the published literature: question 1 from M. B. Hastings (*Quantum Inf. Comput.* **17**, 2017); question 2 is Conjecture 5.6 in S. Dutta and Tushar, *A Phase-Space Geometric Measure of Magic in Qubit Systems*, and question 3 tests the factorization clause of their Conjecture 5.5 in the strictly positive octant ([arXiv:2603.20792v4](https://arxiv.org/abs/2603.20792v4)); question 4 is the pointwise clause of Conjecture 2 in H. Zhu, C. Mao, and C. Yi, *Third moments of qudit Clifford orbits and 3-designs based on magic orbits* ([arXiv:2410.13575v1](https://arxiv.org/abs/2410.13575v1)); question 5 comes from A. F. Ducuara, C. E. Susa, and P. Skrzypczyk (*Phys. Rev. A* **110**, 022435, 2024). At the outset, we state an explicit epistemic boundary: the unifying mathematical thread across Sections G.1–G.5 is **where finite algebraic and polyhedral characterizations close cleanly and where naive extrapolations break down on explicit counterexamples**; this book **does not claim** that binary Hamming code weight, single- and two-qubit Wigner $\ell^1$ distances, odd-prime Clifford third moments, and the three-setting steering parameter are mutually equivalent resource measures.

Sections G.7–G.17 add manually derived technical proofs (two lists in G.15 and the classification for $N=3$ in G.17 are computer-assisted proofs; [G.16](appendix-g-s16-three-setting-shortfall.md) and [G.17](appendix-g-s17-stabilizer-product-families.md) are on their own pages): G.7, G.8, G.10, and G.16 serve [Section 39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md), G.9 serves [Section 39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md), G.11 serves [Section 38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-sixth-moments), G.12 serves [Section 39.17](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md), G.13 serves [Section 39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md), and G.14, G.15, and G.17 serve [Section 39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md). They are not among the five Lean theorems above.

---

## G.1 Low-Weight Logical Operators for Majorana Codes up to Fourteen Modes {#sec-appendix-g-1}

Recalling the real Clifford generator conventions of [Appendix B](appendix-b.md) (as motivating physical background), let $n$ Majorana operators $\gamma_0, \dots, \gamma_{n-1}$ satisfy $\gamma_i^2 = I$ and $\gamma_i \gamma_j = -\gamma_j \gamma_i$ for $i \neq j$. A binary indicator vector $x : \operatorname{Fin} n \to \operatorname{ZMod} 2$ marks which Majorana modes appear in a monomial product; whenever two indicator vectors both have even Hamming weight, their Majorana monomials commute if and only if they overlap on an even number of modes—that is, their standard coordinate dot product over $\operatorname{ZMod} 2$ vanishes. When a binary check subspace $c$ is self-orthogonal, contains the all-ones total-fermion-parity vector $\mathbf{1} = (1, \dots, 1)$, and leaves at least one logical degree of freedom ($2 \dim_{\mathbb{F}_2} c < n$), any vector $v \in c^\perp \setminus c$ represents a nontrivial logical operator commuting with every stabilizer check without belonging to the stabilizer itself. Achieving code distance at least $4$ requires that no vector in $c^\perp \setminus c$ have Hamming weight strictly below $4$.

Before stating the general fourteen-mode theorem, we work out the smallest nontrivial instance $n = 4$ by hand. In $(\operatorname{Fin} 4 \to \operatorname{ZMod} 2)$, take the one-dimensional subspace $c = \operatorname{span}_{\operatorname{ZMod} 2}\{\mathbf{1}\}$ with $\mathbf{1} = (1, 1, 1, 1)$:

1. **Self-orthogonality and parity check**: Over $\operatorname{ZMod} 2$, $\mathbf{1} \cdot \mathbf{1} = 1 + 1 + 1 + 1 = 4 \equiv 0 \pmod{2}$, and pairings with the zero vector vanish trivially, so $c$ is self-orthogonal and contains $\mathbf{1}$; moreover $\dim_{\operatorname{ZMod} 2} c = 1$ satisfies $2 \times 1 = 2 < 4 = n$.
2. **Explicit low-weight logical operator**: Inspect $v = (1, 1, 0, 0)$. Its dot product with the generator $\mathbf{1}$ is $\mathbf{1} \cdot v = 1 + 1 + 0 + 0 = 2 \equiv 0 \pmod{2}$, placing $v \in c^\perp$, whereas $c = \{(0,0,0,0), (1,1,1,1)\}$ gives $v \notin c$. Its Hamming weight is $\operatorname{wt}(v) = 2 < 4$, immediately ruling out distance $4$.

To state the general bound up to $n \le 14$, we align with the exact formal definitions in `BinaryCharacterCodeDuality` and `MajoranaFourteenModeDistanceFour`:

- Over any commutative semiring $K$ and finite index type $I$ (`[Fintype I]`), `standardCoordinatePairing K I` is the coordinatewise dot-product bilinear form $\sum_{i \in I} x_i y_i$, and `characterOrthogonalComplement K space` is the submodule orthogonal to `space` under that pairing (for $K = \operatorname{ZMod} 2$, $\{v \mid \forall x \in c,\, x \cdot v = 0\}$);
- A binary submodule $c : \operatorname{Submodule} (\operatorname{ZMod} 2) (\iota \to \operatorname{ZMod} 2)$ satisfies `IsSelfOrthogonal c` when $x \cdot y = 0$ for all $x \in c$ and $y \in c$;
- The Hamming weight of $v$ is counted by `hammingNorm v`.

::: {.theorem #thm-appg-majorana-fourteen-bound title="Low-Weight Logical Operators for Majorana Codes up to Fourteen Modes" lean="D5/S3/Quantum/Codes/MajoranaFourteenModeDistanceFour.result"}
For every natural number $n \le 14$ and every binary submodule $c : \operatorname{Submodule} (\operatorname{ZMod} 2) (\operatorname{Fin} n \to \operatorname{ZMod} 2)$, if `IsSelfOrthogonal c` holds, $(\text{fun } \_ \Rightarrow 1) \in c$, and

$$
2 \cdot \operatorname{finrank}_{\operatorname{ZMod} 2}(c) < n,
$$

then there exists $v \in \operatorname{characterOrthogonalComplement} (\operatorname{ZMod} 2)\, c$ such that $v \notin c$ and $\operatorname{hammingNorm}(v) < 4$.
:::

::: proof
Assume $n \le 14$ and let $c$ satisfy self-orthogonality, $(\text{fun } \_ \Rightarrow 1) \in c$, and $2 \cdot \operatorname{finrank}_{\operatorname{ZMod} 2}(c) < n$. Because $(\text{fun } \_ \Rightarrow 1) \in c$ is orthogonal to itself over $\operatorname{ZMod} 2$, $n$ must be even, and every vector in the orthogonal complement has even Hamming weight; together with $2 \dim c < n$, this rules out $n = 0$ as well as the self-dual boundary $\dim c = n / 2$, restricting $(n, \dim c)$ to a finite table of even mode counts $n \in \{4, 6, 8, 10, 12, 14\}$. Assuming for contradiction that every element of $c^\perp \setminus c$ has Hamming weight at least $4$, the Lean development combines coordinate-duality rank identities, weight-distribution constraints, and puncturing/shortening reductions across the remaining cases up to $n = 14$ to force a contradiction, establishing some $v \in c^\perp \setminus c$ with $\operatorname{hammingNorm}(v) < 4$. The full proof is checked by the Lean kernel.
:::

Two strict scope boundaries govern [@thm-appg-majorana-fourteen-bound]:

1. **An impossibility bound, never a distance-$4$ code construction**: This theorem **excludes** minimum logical weight $\ge 4$ across the entire stated family for $n \le 14$ (indeed, since $(\text{fun } \_ \Rightarrow 1) \in c$ forces every $v \in c^\perp \setminus c$ to be nonzero of even weight, $\operatorname{hammingNorm}(v) < 4$ implies weight $2$); it must never be misread as constructing a fourteen-mode distance-$4$ Majorana code. As a manual and literature benchmark outside this frozen theorem, at the very next even mode count $n = 16$, the first-order Reed–Muller code $RM(1, 4) \subset \mathbb{F}_2^{16}$ has dimension $5$ ($2 \times 5 = 10 < 16$), contains $\mathbf{1}$, has doubly-even weights in $\{0, 8, 16\}$ (hence is self-orthogonal), and has dual $RM(2, 4)$ of minimum nonzero weight $4$—explaining why the cutoff $n \le 14$ is algebraically sharp.
2. **Finite binary algebra versus physical fault tolerance**: The hypothesis $2 \cdot \operatorname{finrank}_{\operatorname{ZMod} 2}(c) < n$ may not be dropped (at $n = 4$ the self-dual code $c = \operatorname{span}\{1100, 0011\}$ has $2 \dim c = 4$ and $c^\perp \setminus c = \varnothing$), and neither may self-orthogonality (at $n = 12$ let $c$ be spanned by the all-ones vector and the four coordinate functions of twelve distinct points of $\mathbb{F}_2^4$, so $\dim c = 5$; no one, two, or three distinct columns of the form $(1, p)$ sum to zero, so $c^\perp$ has no vector of weight $1, 2, 3$). The hypothesis $(\text{fun } \_ \Rightarrow 1) \in c$, by contrast, is redundant: the conclusion holds for every $n \le 15$ and every self-orthogonal $c$ with $2 \dim c < n$, and $RM(1, 4)$ in the previous item breaks it at $n = 16$. The proof is as follows (`manual derivation`). Suppose every vector of $c^\perp \setminus c$ has weight at least $4$, and write $\mathbf{1}$ for the all-ones vector, which always lies in $c^\perp$. If $n$ is even and $\mathbf{1} \notin c$, adjoining $\mathbf{1}$ to $c$ adds no element to $c^\perp \setminus c$; when the dimension inequality survives, the theorem applies directly. Otherwise $\dim c = n/2 - 1$; pick $a \in c^\perp$ of odd weight, and then $\{(x, 0)\} \cup \{(x + a + \mathbf{1}, 1)\}$ ($x \in c$) is a self-orthogonal code of length $n + 1$ and dimension $n/2$ satisfying the same supposition, which reduces the problem to odd length. If $n$ is odd, enlarge $c$ to a self-orthogonal code of dimension $(n-1)/2$ (again adding no element to $c^\perp \setminus c$); now $c^\perp \setminus c = \mathbf{1} + c$ has only odd weights, hence weights at least $5$, so the weights of $c$ are at most $n - 5$. The MacWilliams identities have no nonnegative solution for $n \le 13$, and for $n = 15$ leave only $1, 70, 15, 42$ codewords of weights $0, 6, 8, 10$; but the codewords of weight divisible by $4$ in a self-orthogonal code form a subgroup of index at most $2$, so there would have to be $64$ or $128$ of them, not $16$, a contradiction. Moreover, this is a theorem of finite binary linear coding theory and does not by itself supply continuous-time fermionic Hamiltonian dynamics or hardware fault-tolerance thresholds.

---

## G.2 Equatorial-State Tensor Rules for Wigner Distance {#sec-appendix-g-2}

Whereas stabilizer codes carve invariant subspaces, [Chapter 16, Section 16.3](ch16-s08-finite-gate-polytopes.md) showed that universal gate synthesis requires non-Clifford gates such as $T$ to break out of the Clifford polytope, because Clifford unitaries alone cannot generate non-stabilizer "magic." On one and two qubits, how can we measure the exact $\ell^1$ distance in discrete phase space from a quantum state to the stabilizer convex hull?

We follow verbatim the definitions in `FiniteDimensional`, `PauliMatrix`, `BinaryStabilizerLocalInequivalence`, `DensitySpan`, `WignerDistanceMinimum`, and `QubitWignerDistanceTensorRules`:

- **Single- and two-qubit matrices and density states**: Write `QubitMatrix := Matrix (Fin 2) (Fin 2) ℂ` and `TwoQubitMatrix := Matrix (Fin 2 × Fin 2) (Fin 2 × Fin 2) ℂ`. For any finite dimension $d$, `IsDensity A` is `A.PosSemidef ∧ Matrix.trace A = 1`. The map `pauliMatrix` sends $\mathrm{I} \mapsto I_2$, $\mathrm{X} \mapsto \bigl(\begin{smallmatrix} 0 & 1 \\ 1 & 0 \end{smallmatrix}\bigr)$, $\mathrm{Z} \mapsto \bigl(\begin{smallmatrix} 1 & 0 \\ 0 & -1 \end{smallmatrix}\bigr)$, and $\mathrm{Y} \mapsto i X Z = \bigl(\begin{smallmatrix} 0 & -i \\ i & 0 \end{smallmatrix}\bigr)$, with Bloch readouts $\operatorname{bloch}(\rho, p) = \operatorname{Re}\operatorname{Tr}(\rho \cdot \operatorname{pauliMatrix}(p))$.
- **Discrete phase-point kernels and Wigner quasiprobabilities**: Set `PhasePoint := Fin 2 × Fin 2`. At each phase point $a = (a_1, a_2) \in \{0, 1\}^2$, the single-qubit kernel `phasePoint a` is

  $$
  A_{(a_1, a_2)} = \frac{1}{2}\Bigl(I_2 + (-1)^{a_2} X + (-1)^{a_1 + a_2} Y + (-1)^{a_1} Z\Bigr),
  $$

  and the two-qubit product kernel is `phasePointTwo (a, b) := phasePoint a ⊗ₖ phasePoint b`. On any finite index type $\iota$ of cardinality $|\iota|$, `Wigner A ρ a := (ρ * A a).trace.re / Fintype.card ι`; specializing to $|\iota| = 2$ and $|\iota| = 4$ gives `WignerOne ρ : PhasePoint → ℝ` and `WignerTwo ρ : PhasePoint × PhasePoint → ℝ`.
- **Stabilizer polytope `Wfree` and $\ell^1$ distances `COne`, `CTwo`**: Let `pauliSet = {c • pauliMatrix p | c ∈ {1, -1, i, -i}}` and `pauliTwo = {c • (pauliMatrix p ⊗ₖ pauliMatrix q) | c ∈ {1, -1, i, -i}}`. The set `Stab P` collects all rank-one projectors $\psi\psi^\dagger$ of unit vectors $\psi$ uniquely stabilized (one-dimensional $+1$ joint eigenspace) by an abelian subgroup $S \le \operatorname{U}(\iota)$ of cardinality $|\iota|$ contained in $P$; its Wigner polytope is `Wfree A P := convexHull ℝ (Wigner A '' Stab P)`. Measuring distances in the $\ell^1$-normed space `WithLp 1`, we define

  $$
  \begin{aligned}
  \operatorname{COne}(\rho) &:= \operatorname{infDist}_{\ell^1}\bigl(\operatorname{WignerOne}(\rho),\; \operatorname{Wfree}(\operatorname{phasePoint}, \operatorname{pauliSet})\bigr), \\
  \operatorname{CTwo}(\tilde{\rho}) &:= \operatorname{infDist}_{\ell^1}\bigl(\operatorname{WignerTwo}(\tilde{\rho}),\; \operatorname{Wfree}(\operatorname{phasePointTwo}, \operatorname{pauliTwo})\bigr).
  \end{aligned}
  $$

Let us compute every number explicitly on the equatorial pure state $\rho_A$ with rational Bloch vector $(3/5, 4/5, 0)$:

$$
\rho_A = \frac{1}{2}\left(I_2 + \frac{3}{5}X + \frac{4}{5}Y\right) = \begin{pmatrix} \frac{1}{2} & \frac{3}{10} - \frac{2}{5}i \\[4pt] \frac{3}{10} + \frac{2}{5}i & \frac{1}{2} \end{pmatrix}.
$$

Using $W_1(\rho)(a_1, a_2) = \frac{1}{4}\bigl(1 + (-1)^{a_2} x + (-1)^{a_1 + a_2} y + (-1)^{a_1} z\bigr)$ in the phase-point order $(0,0), (0,1), (1,0), (1,1)$, the four Wigner weights are

$$
\operatorname{WignerOne}(\rho_A) = \left(\frac{1 + 3/5 + 4/5}{4},\; \frac{1 - 3/5 - 4/5}{4},\; \frac{1 + 3/5 - 4/5}{4},\; \frac{1 - 3/5 + 4/5}{4}\right) = \left(\frac{3}{5},\; -\frac{1}{10},\; \frac{1}{5},\; \frac{3}{10}\right).
$$

Now inspect the single-qubit stabilizer vertices: `Stab pauliSet` consists of the six axial projectors $\lvert\pm X\rangle\langle\pm X\rvert, \lvert\pm Y\rangle\langle\pm Y\rvert, \lvert\pm Z\rangle\langle\pm Z\rvert$, whose `WignerOne` vectors each have two entries equal to $\frac{1}{2}$ and two entries equal to $0$ (for example, $\lvert +X\rangle\langle +X\rvert \mapsto (\frac{1}{2}, 0, \frac{1}{2}, 0)$ and $\lvert +Y\rangle\langle +Y\rvert \mapsto (\frac{1}{2}, 0, 0, \frac{1}{2})$). Every convex combination $q \in \operatorname{Wfree}(\operatorname{phasePoint}, \operatorname{pauliSet})$ therefore satisfies $0 \le q_a \le \frac{1}{2}$ at all four phase points $a$, giving an immediate $\ell^1$ lower bound:

$$
\|\operatorname{WignerOne}(\rho_A) - q\|_1 \;\ge\; \left|\frac{3}{5} - q_{(0,0)}\right| + \left|-\frac{1}{10} - q_{(0,1)}\right| \;\ge\; \left(\frac{3}{5} - \frac{1}{2}\right) + \left(0 - \left(-\frac{1}{10}\right)\right) = \frac{1}{10} + \frac{1}{10} = \frac{1}{5}.
$$

Conversely, the stabilizer-edge mixture $q_* = \frac{2}{5} W_1(\lvert +X\rangle\langle +X\rvert) + \frac{3}{5} W_1(\lvert +Y\rangle\langle +Y\rvert) = (\frac{1}{2}, 0, \frac{1}{5}, \frac{3}{10}) \in \operatorname{Wfree}$ attains $\|\operatorname{WignerOne}(\rho_A) - q_*\|_1 = \frac{1}{10} + \frac{1}{10} + 0 + 0 = \frac{1}{5}$, proving $\operatorname{COne}(\rho_A) = \frac{1}{5}$. For the two-qubit product $\rho_A \otimes \rho_A$, the theorem below bypasses any brute-force search over the $60$-vertex two-qubit stabilizer polytope in $\mathbb{R}^{16}$ and yields directly:

$$
\operatorname{CTwo}(\rho_A \otimes \rho_A) = \frac{1}{5} + \frac{1}{5} + \frac{1}{5}\times\frac{1}{5} = \frac{11}{25}, \qquad \text{equivalently}\quad 1 + \operatorname{CTwo}(\rho_A \otimes \rho_A) = \bigl(1 + \operatorname{COne}(\rho_A)\bigr)^2 = \frac{36}{25}.
$$

::: {.theorem #thm-appg-wigner-equatorial-tensor title="Equatorial-State Tensor Rules for Wigner Distance" lean="D5/S3/Quantum/Magic/QubitWignerDistanceTensorRules.resultEquatorial"}
For any single-qubit matrices $\rho, \sigma : \operatorname{QubitMatrix}$ satisfying `IsDensity ρ`, `IsDensity σ`, and vanishing $Z$-Bloch components

$$
\operatorname{bloch}(\rho, \mathrm{Z}) = 0, \qquad \operatorname{bloch}(\sigma, \mathrm{Z}) = 0,
$$

the two-qubit Wigner $\ell^1$ distance of their Kronecker product satisfies

$$
\operatorname{CTwo}(\rho \otimes_k \sigma) = \operatorname{COne}(\rho) + \operatorname{COne}(\sigma) + \operatorname{COne}(\rho) \cdot \operatorname{COne}(\sigma).
$$

:::

::: proof
Let $\rho$ and $\sigma$ be single-qubit density matrices with $\operatorname{bloch}(\rho, \mathrm{Z}) = \operatorname{bloch}(\sigma, \mathrm{Z}) = 0$. For the upper bound, any pair of single-qubit free distributions $p, q \in \operatorname{Wfree}$ has tensor product $(a, b) \mapsto p_a q_b$ inside the convex hull of product stabilizer states, hence inside `Wfree phasePointTwo pauliTwo`; decomposing $w_\rho \otimes w_\sigma - p \otimes q = (w_\rho - p) \otimes q + w_\rho \otimes (w_\sigma - q)$ and using $\|q\|_1 = 1$ together with $\|w_\rho\|_1 \le 1 + \operatorname{COne}(\rho)$ yields $\operatorname{CTwo}(\rho \otimes_k \sigma) \le \operatorname{COne}(\rho) + \operatorname{COne}(\sigma) + \operatorname{COne}(\rho)\operatorname{COne}(\sigma)$. For the matching lower bound on the equator, the module uses nearest-edge projections from `WignerSimplexNearestEdge` to construct dual sign vectors $\eta_\rho, \eta_\sigma \in \{-1, +1\}^4$ certifying $\operatorname{COne}(\rho)$ and $\operatorname{COne}(\sigma)$, and verifies that their Kronecker sign functional $\eta_\rho \otimes \eta_\sigma$ has pairing at most $1$ against every pure stabilizer state in `Stab pauliTwo` (both product and entangled). The full proof is checked by the Lean kernel.
:::

Two precision guardrails apply to [@thm-appg-wigner-equatorial-tensor]:

1. **Covers mixed as well as pure equatorial states, but not arbitrary non-equatorial states**: The theorem assumes only `IsDensity ρ`, `IsDensity σ`, and $\operatorname{bloch}(\rho, \mathrm{Z}) = \operatorname{bloch}(\sigma, \mathrm{Z}) = 0$—**no purity hypothesis is imposed**, so every mixed state in the equatorial disk $x^2 + y^2 < 1, z = 0$ (including interior stabilizer mixtures with $|x| + |y| \le 1$ and $\operatorname{COne} = 0$) is covered. Off the equator the identity fails in general, and its exact range is as follows (`manual derivation`): for any two density states it holds if and only if $\operatorname{COne}(\rho) = 0$, or $\operatorname{COne}(\sigma) = 0$, or the Bloch components of both states satisfy $xyz \le 0$. The reason is as follows. The free polytope is exactly $\{q : \sum_a q_a = 1,\ 0 \le q_a \le \frac{1}{2}\}$: a vertex of the latter has at least three coordinates equal to $0$ or $\frac{1}{2}$, and the sum $1$ forces the same for the fourth, so its vertices are exactly the six stabilizer vectors listed above. Put $s = \lvert x\rvert + \lvert y\rvert + \lvert z\rvert$ and $\delta = \frac{1}{4}(s - 1)$. If $s \le 1$, all four phase-point weights lie in $[0, \frac{1}{2}]$ and the distance is zero. If $s > 1$, one weight equals $\frac{1}{2} + \delta$ (when $xyz > 0$) or $-\delta$ (when $xyz \le 0$); any two weights sum to some $\frac{1}{2}(1 \pm r)$ with $r$ a Bloch component, which lies in $[0, 1]$, so at most one of the other three leaves $[0, \frac{1}{2}]$, on the opposite side, by $\delta$ minus half the absolute value of some Bloch component. Both distributions sum to $1$, so the distance is at least $2\delta$; moving the weights that are out of range to the boundary and letting the remaining ones share the difference in one direction attains $2\delta$. Hence $\operatorname{COne} = \max\{0, \frac{1}{2}(\lvert x\rvert + \lvert y\rvert + \lvert z\rvert - 1)\}$. When one value is zero, taking the marginal over that factor gives the identity. When both are positive and $xyz \le 0$, each state has a phase-point weight equal to $-\frac{1}{2}\operatorname{COne}$; the tensor product of the sign vectors that are $-1$ there and $+1$ elsewhere pairs to at most $1$ with every pure stabilizer state (a product state gives a product of two numbers in $[0, 1]$, an entangled one at most $\frac{1}{4}(1 + 3)$), which gives the lower bound. If one state has $xyz > 0$, its difference from any nearest free distribution $q$ is positive at a single phase point, where it equals $\delta$, and sums to $-\delta$ over the other three; at most one of these three has a negative weight, of absolute value below $\delta$, which cannot supply all of $-\delta$ if $q$ vanishes there, so the difference is negative at some $j$ with $q_j > 0$, and in $(w_\rho - p) \otimes q + w_\rho \otimes (w_\sigma - q)$ (after exchanging the factors if necessary) terms of opposite sign cancel at a common point and the upper bound becomes strictly smaller. The next section gives concrete values for this last case.
2. **Functional-specific definition**: `COne` and `CTwo` denote the $\ell^1$ infimum distances to `Wfree` for the exact `phasePoint` sign convention $(-1)^{a_2}, (-1)^{a_1 + a_2}, (-1)^{a_1}$ and `IsDensity` inputs; they are neither matrix trace distances nor claimed to be unconditionally monotone under arbitrary quantum channels.

---

## G.3 Refutation of a Single-Factor Wigner Deficit Formula {#sec-appendix-g-3}

Because pairs of equatorial states satisfy $1 + \operatorname{CTwo}(\rho \otimes_k \sigma) = (1 + \operatorname{COne}(\rho))(1 + \operatorname{COne}(\sigma))$, it is tempting to conjecture a separated correction law when one state leaves the equator: if $\rho$ remains an equatorial magic state ($\operatorname{bloch}(\rho, \mathrm{Z}) = 0$ and $\operatorname{COne}(\rho) > 0$) while $\sigma$ enters the strictly positive Bloch octant $\operatorname{bloch}(\sigma, \mathrm{X})\operatorname{bloch}(\sigma, \mathrm{Y})\operatorname{bloch}(\sigma, \mathrm{Z}) > 0$, does the **tensor deficit** factor linearly in $\operatorname{COne}(\rho)$ as $\operatorname{deficit}(\rho, \sigma) = \operatorname{COne}(\rho)\, f(\sigma)$ for some universal function $f$ of $\sigma$ alone?

In `QubitWignerDeficitFactorRefutation`, the deficit functional `deficit` and the candidate factorization statement `claim` are defined explicitly as

$$
\operatorname{deficit}(\rho, \sigma) := \bigl(1 + \operatorname{COne}(\rho)\bigr)\bigl(1 + \operatorname{COne}(\sigma)\bigr) - 1 - \operatorname{CTwo}(\rho \otimes_k \sigma),
$$

with `claim` asserting the existence of a single map $f : \operatorname{QubitMatrix} \to \mathbb{R}$ such that $\operatorname{deficit}(\rho, \sigma) = \operatorname{COne}(\rho) \cdot f(\sigma)$ for all $\rho, \sigma : \operatorname{QubitMatrix}$ satisfying `IsDensity ρ`, $\operatorname{bloch}(\rho, \mathrm{Z}) = 0$, $0 < \operatorname{COne}(\rho)$, `IsDensity σ`, and $0 < \operatorname{bloch}(\sigma, \mathrm{X})\cdot\operatorname{bloch}(\sigma, \mathrm{Y})\cdot\operatorname{bloch}(\sigma, \mathrm{Z})$.

To see concretely why this single-factor ansatz fails, we evaluate the three rational $2\times 2$ witness matrices constructed in the source module:

1. **First equatorial pure state `rhoA`**: Again taking $\rho_A = \bigl(\begin{smallmatrix} 1/2 & 3/10 - 2i/5 \\ 3/10 + 2i/5 & 1/2 \end{smallmatrix}\bigr)$ with Bloch vector $(\frac{3}{5}, \frac{4}{5}, 0)$, Section G.2 established $\operatorname{WignerOne}(\rho_A) = (\frac{3}{5}, -\frac{1}{10}, \frac{1}{5}, \frac{3}{10})$ and $\operatorname{COne}(\rho_A) = \frac{1}{5} > 0$.
2. **Second equatorial pure state `rhoB`**: Built from the $(5, 12, 13)$ Pythagorean triple,

   $$
   \rho_B = \begin{pmatrix} \frac{1}{2} & \frac{5}{26} - \frac{6}{13}i \\[4pt] \frac{5}{26} + \frac{6}{13}i & \frac{1}{2} \end{pmatrix}, \qquad \text{Bloch vector } \left(\frac{5}{13},\; \frac{12}{13},\; 0\right).
   $$

   Its four phase-point weights are $\operatorname{WignerOne}(\rho_B) = (\frac{15}{26}, -\frac{1}{13}, \frac{3}{26}, \frac{5}{13})$. Because every $q \in \operatorname{Wfree}$ obeys $q_{(0,0)} \le \frac{1}{2}$ and $q_{(0,1)} \ge 0$, we have $\|W_1(\rho_B) - q\|_1 \ge (\frac{15}{26} - \frac{13}{26}) + \frac{2}{26} = \frac{2}{13}$, matched by the edge mixture $\frac{3}{13} W_1(\lvert +X\rangle\langle +X\rvert) + \frac{10}{13} W_1(\lvert +Y\rangle\langle +Y\rvert) = (\frac{1}{2}, 0, \frac{3}{26}, \frac{5}{13})$, so $\operatorname{COne}(\rho_B) = \frac{2}{13} > 0$.
3. **Positive-octant non-equatorial pure state `sigma`**: Built from the quadruple $1^2 + 4^2 + 8^2 = 9^2$,

   $$
   \sigma = \begin{pmatrix} \frac{17}{18} & \frac{1}{18} - \frac{2}{9}i \\[4pt] \frac{1}{18} + \frac{2}{9}i & \frac{1}{18} \end{pmatrix}, \qquad \text{Bloch vector } \left(\frac{1}{9},\; \frac{4}{9},\; \frac{8}{9}\right).
   $$

   Here $\operatorname{Tr}(\sigma) = 1$ and $\det(\sigma) = \frac{17}{324} - (\frac{1}{324} + \frac{16}{324}) = 0$, confirming `IsDensity sigma`, while $\frac{1}{9}\times\frac{4}{9}\times\frac{8}{9} = \frac{32}{729} > 0$ places $\sigma$ strictly inside the positive octant. Its Wigner vector is $\operatorname{WignerOne}(\sigma) = (\frac{11}{18}, \frac{1}{3}, -\frac{1}{18}, \frac{1}{9})$; since $\sum_a q_a = 1$ and $q_{(0,0)} \le \frac{1}{2}$ force $\|W_1(\sigma) - q\|_1 \ge 2(\frac{11}{18} - \frac{1}{2}) = \frac{2}{9}$, attained at $\frac{2}{9} W_1(\lvert +Y\rangle\langle +Y\rvert) + \frac{7}{9} W_1(\lvert +Z\rangle\langle +Z\rvert) = (\frac{9}{18}, \frac{7}{18}, 0, \frac{2}{18})$, we have $\operatorname{COne}(\sigma) = \frac{2}{9}$.

Geometrically, along the first-quadrant equatorial arc, $\operatorname{COne}(\rho) = \frac{x + y - 1}{2}$ depends **only on the sum $x + y$ and is completely blind to the transverse difference $x - y$**. In two qubits, however, `Stab pauliTwo` contains not only $36$ nonnegative product stabilizer vertices, but also even-permutation entangled stabilizer vertices such as $\lvert\Phi^+\rangle\langle\Phi^+\rvert = \frac{1}{4}(II + XX - YY + ZZ)$, whose $16$-point Wigner distribution takes $+\frac{1}{8}$ twelve times and **$-\frac{1}{8}$ four times**. For the $\sigma$ above, however, the failure neither needs entangled vertices nor comes from the difference $x - y$: mixtures of product stabilizer states that correlate the two factors are already optimal. For instance, a nearest free distribution to $\rho_A \otimes_k \sigma$ takes $\lvert +X, +Y\rangle, \lvert +X, +Z\rangle, \lvert +Y, +Y\rangle, \lvert +Y, +Z\rangle$ with weights $\frac{4}{45}, \frac{1}{3}, \frac{8}{45}, \frac{2}{5}$, at distance $\frac{7}{18}$, below the value $\frac{7}{15}$ of the product rule. For every equatorial $\rho$ with $x, y \ge 0$ and $x + y \ge 1$, $\operatorname{deficit}(\rho, \sigma) = \min\{\frac{5}{18}(x + y - 1), \frac{1}{18}(x + y)\}$ (a finite check in exact rational arithmetic: two fixed dual vectors with entries $\pm 1$, tested on all $60$ vertices, bound $\operatorname{CTwo}$ from below; explicit convex combinations for the same distance function at the six points $(x, y) = (1, 0), (0, 1), (1, \frac{1}{4}), (\frac{1}{4}, 1), (1, \frac{1}{2}), (\frac{1}{2}, 1)$, together with convexity, give the same bound from above). The deficit too sees only $x + y$, but for $x + y \ge \frac{5}{4}$ it is proportional to $x + y$ rather than to $x + y - 1$, so $\operatorname{deficit}/\operatorname{COne}$ is $\frac{7}{18}$ at $\rho_A$ and $\frac{17}{36}$ at $\rho_B$. Because $\operatorname{COne}(\rho_A) = \frac{1}{5} > 0$ and $\operatorname{COne}(\rho_B) = \frac{2}{13} > 0$ are strictly positive (never invoking division-by-zero total extensions), any universal function $f$ satisfying `claim` would require

$$
\frac{\operatorname{deficit}(\rho_A, \sigma)}{\operatorname{COne}(\rho_A)} = f(\sigma) = \frac{\operatorname{deficit}(\rho_B, \sigma)}{\operatorname{COne}(\rho_B)},
$$

which the formal proof refutes directly.

::: {.theorem #thm-appg-wigner-deficit-nonfactorization title="Refutation of a Single-Factor Wigner Deficit Formula" lean="D5/S3/Quantum/Magic/QubitWignerDeficitFactorRefutation.result"}
Define $\operatorname{deficit}(\rho, \sigma) := (1 + \operatorname{COne}(\rho))(1 + \operatorname{COne}(\sigma)) - 1 - \operatorname{CTwo}(\rho \otimes_k \sigma)$. There does not exist a function $f : \operatorname{QubitMatrix} \to \mathbb{R}$ such that for all single-qubit matrices $\rho, \sigma : \operatorname{QubitMatrix}$ satisfying `IsDensity ρ`, $\operatorname{bloch}(\rho, \mathrm{Z}) = 0$, $0 < \operatorname{COne}(\rho)$, `IsDensity σ`, and

$$
0 < \operatorname{bloch}(\sigma, \mathrm{X}) \cdot \operatorname{bloch}(\sigma, \mathrm{Y}) \cdot \operatorname{bloch}(\sigma, \mathrm{Z}),
$$

the identity $\operatorname{deficit}(\rho, \sigma) = \operatorname{COne}(\rho) \cdot f(\sigma)$ holds (that is, `¬ claim` holds).
:::

::: proof
Suppose for contradiction that such a function $f : \operatorname{QubitMatrix} \to \mathbb{R}$ existed. Instantiating `claim` on the explicit rational $2\times 2$ witness matrices `rhoA`, `rhoB`, and `sigma`, the proof first checks `IsDensity rhoA`, `IsDensity rhoB`, `IsDensity sigma`, $\operatorname{bloch}(\rho_A, \mathrm{Z}) = \operatorname{bloch}(\rho_B, \mathrm{Z}) = 0$, $\operatorname{COne}(\rho_A) = 1/5 > 0$, $\operatorname{COne}(\rho_B) = 2/13 > 0$, and $\operatorname{bloch}(\sigma, \mathrm{X})\operatorname{bloch}(\sigma, \mathrm{Y})\operatorname{bloch}(\sigma, \mathrm{Z}) > 0$. Eliminating $f(\sigma)$ between $(\rho_A, \sigma)$ and $(\rho_B, \sigma)$ forces $\operatorname{deficit}(\rho_A, \sigma) / \operatorname{COne}(\rho_A) = \operatorname{deficit}(\rho_B, \sigma) / \operatorname{COne}(\rho_B)$. By exhibiting primal rational convex combinations in `Wfree phasePointTwo pauliTwo` (upper-bounding $\operatorname{CTwo}$) paired with dual $\ell^\infty$ separating hyperplanes on the $16$-point two-qubit phase space (lower-bounding $\operatorname{CTwo}$), the module proves that the two normalized deficits are strictly unequal, a contradiction. The full proof is checked by the Lean kernel.
:::

Respect the exact quantifier structure: `¬ claim` refutes the existence of a **single universal factor $f(\sigma)$ valid across all admissible pairs $(\rho, \sigma)$** ($\neg\exists f\,\forall \rho, \sigma$). It does **not** assert that the deficit fails to factor at a fixed pair (where the trivial ratio $\operatorname{deficit}(\rho, \sigma)/\operatorname{COne}(\rho)$ always works when $\operatorname{COne}(\rho) > 0$), nor does it invalidate [@thm-appg-wigner-equatorial-tensor] or rule out genuinely bivariate tensor bounds.

---

## G.4 Negative Clifford Third-Moment Expectation in Dimension Eleven {#sec-appendix-g-4}

For qubits ($d = 2$), discrete phase-point distributions of entangled stabilizer states already exhibit negative entries; in odd prime dimensions $d \ge 3$ (such as $d = 3, 5, 7, 11$), by contrast, Gross's theorem (literature context, not re-locked here) ensures that pure stabilizer states have nonnegative discrete Wigner functions. That nonnegativity can easily tempt a positivity conjecture—the pointwise clause of Conjecture 2 of Zhu, Mao, and Yi (2024)—in Clifford Schur–Weyl duality: for the **stochastic Lagrangian subspace operators** $R(d, n, T)$ spanning the third-moment commutant of the $n$-qudit Clifford group, must the expectation trace $\kappa(d, n, \Psi, T) = \operatorname{Tr}(R(d, n, T)\cdot\operatorname{stateCube}(\Psi))$ satisfy the pointwise bound $0 \le \kappa \le 1$ across all odd primes $d$, all mode counts $n$, all normalized states $\Psi$, and all stochastic Lagrangian subspaces $T$?

We record the exact definitions in `CliffordThirdMomentNegativity`:

- **Stochastic Lagrangian subspaces `IsStochasticLagrangian`**: For $d \in \mathbb{N}$ and a $\operatorname{ZMod} d$-submodule $T \subseteq (\operatorname{Fin} 3 \to \operatorname{ZMod} d) \times (\operatorname{Fin} 3 \to \operatorname{ZMod} d)$, `IsStochasticLagrangian d T` requires three conditions:
  1. Quadratic isotropy: for every $p = (p_1, p_2) \in T$, $\sum_{k \in \operatorname{Fin} 3} p_1(k)^2 - \sum_{k \in \operatorname{Fin} 3} p_2(k)^2 = 0 \in \operatorname{ZMod} d$;
  2. Lagrangian dimension: $\operatorname{finrank}_{\operatorname{ZMod} d}(T) = 3$;
  3. Stochastic diagonal vector: $(\mathbf{1}, \mathbf{1}) = (\text{fun } \_ \Rightarrow 1,\, \text{fun } \_ \Rightarrow 1) \in T$.
- **Subspace indicator matrix `R d n T`**: Indexed by three-copy $n$-qudit words $(\operatorname{Fin} 3 \to \operatorname{Fin} n \to \operatorname{ZMod} d)$, the complex matrix $R(d, n, T)$ has entries

  $$
  R(d, n, T)_{X, Y} := \prod_{j \in \operatorname{Fin} n} \begin{cases} 1, & \text{if } \bigl((k \mapsto X_{k, j}),\, (k \mapsto Y_{k, j})\bigr) \in T, \\ 0, & \text{otherwise.} \end{cases}
  $$

- **Three-copy state cube `stateCube` and third-moment trace `kappa`**: For $\Psi : (\operatorname{Fin} n \to \operatorname{ZMod} d) \to \mathbb{C}$, set $(\operatorname{stateCube} \Psi)_{X, Y} := \prod_{k \in \operatorname{Fin} 3} \Psi(X_k)\,\overline{\Psi(Y_k)}$ and, under `[NeZero d]`,

  $$
  \kappa(d, n, \Psi, T) := \operatorname{Tr}\bigl(R(d, n, T) \cdot \operatorname{stateCube}(\Psi)\bigr) \in \mathbb{C}.
  $$

- **The refuted universal pointwise bound `claim`**: Under the complex partial order `ComplexOrder`—where $z \le w$ in $\mathbb{C}$ means $\operatorname{Re}(z) \le \operatorname{Re}(w) \land \operatorname{Im}(z) = \operatorname{Im}(w)$, so $0 \le \kappa \le 1$ **simultaneously requires $\operatorname{Im}(\kappa) = 0$ and $0 \le \operatorname{Re}(\kappa) \le 1$**—`claim` asserts that for every prime $d \neq 2$, every $n \in \mathbb{N}$, every $\Psi$ with $\sum_x \|\Psi(x)\|^2 = 1$, and every $T$ satisfying `IsStochasticLagrangian d T`, one has $0 \le \kappa(d, n, \Psi, T) \land \kappa(d, n, \Psi, T) \le 1$.

The source module constructs an explicit counterexample at prime dimension $d = 11$ and mode count $n = 1$, whose hypotheses can be verified directly by hand:

1. **Mod-$11$ stochastic orthogonal matrix $O$ and graph subspace $T$**: Inspect the symmetric circulant matrix over $\operatorname{ZMod} 11$:

   $$
   O = \begin{pmatrix} 7 & 8 & 8 \\ 8 & 7 & 8 \\ 8 & 8 & 7 \end{pmatrix} \in M_3(\operatorname{ZMod} 11).
   $$

   Computing modulo $11$:
   - Row sum: $7 + 8 + 8 = 23 = 2 \times 11 + 1 \equiv 1 \pmod{11}$, so $O\mathbf{1} = \mathbf{1}$;
   - Diagonal dot product: $7^2 + 8^2 + 8^2 = 49 + 64 + 64 = 177 = 16 \times 11 + 1 \equiv 1 \pmod{11}$;
   - Off-diagonal dot product: $7 \times 8 + 8 \times 7 + 8 \times 8 = 56 + 56 + 64 = 176 = 16 \times 11 \equiv 0 \pmod{11}$.

   Hence $O^{\mathsf{T}} O = I_3$ in $M_3(\operatorname{ZMod} 11)$! Defining the graph submodule $T = \{(O y, y) \mid y \in (\operatorname{ZMod} 11)^3\}$ (`LinearMap.range graphMap`), projection onto the second factor gives $\operatorname{finrank}_{\operatorname{ZMod} 11}(T) = 3$; every $(O y, y) \in T$ satisfies $y^{\mathsf{T}}(O^{\mathsf{T}} O - I_3)y = 0 \in \operatorname{ZMod} 11$; and $y = \mathbf{1}$ yields $(\mathbf{1}, \mathbf{1}) \in T$. Thus `IsStochasticLagrangian 11 T` holds! Moreover, since $O^{\mathsf{T}} = O$ and $O^2 = I_3$, $R(11, 1, T)$ is a real symmetric permutation matrix, forcing $\operatorname{Im}(\kappa) = 0$.
2. **Gaussian-integer witness state `psi` and negative rational value**: Take the $11$-tuple of Gaussian integers $v : \operatorname{ZMod} 11 \to \mathbb{Z}[i]$ given by

   $$
   (-2,\; 0,\; -2i,\; 1 - 2i,\; -1 - i,\; 1 + 2i,\; -1 - 2i,\; -2,\; -2i,\; 2 - i,\; 1 - i),
   $$

   whose squared moduli sum to

   $$
   \sum_{a = 0}^{10} |v(a)|^2 = 4 + 0 + 4 + 5 + 2 + 5 + 5 + 4 + 4 + 5 + 2 = 40.
   $$

   Setting $\psi(x) = v(x_0) / \sqrt{40}$ gives $\sum_x \|\psi(x)\|^2 = 40 / 40 = 1$. In the third-moment trace, the normalization factor produces denominator $(\sqrt{40})^6 = 40^3 = 64000$, while summing $\prod_{k=0}^2 v(y_k)\overline{v((Oy)_k)}$ over all $11^3 = 1331$ triples $y \in (\operatorname{ZMod} 11)^3$ yields $-1196$:

   $$
   \kappa(11, 1, \psi, T) = -\frac{1196}{64000} = -\frac{299}{16000} < 0,
   $$

   violating $0 \le \kappa$ in `ComplexOrder`!

::: {.theorem #thm-appg-clifford-third-moment-negative title="Negative Clifford Third-Moment Expectation in Dimension Eleven" lean="D5/S3/Quantum/Magic/CliffordThirdMomentNegativity.result"}
Under `ComplexOrder`, it is not the case that for every prime $d \neq 2$, every natural number $n$, every normalized state $\Psi : (\operatorname{Fin} n \to \operatorname{ZMod} d) \to \mathbb{C}$ satisfying $\sum_x \|\Psi(x)\|^2 = 1$, and every submodule $T$ satisfying `IsStochasticLagrangian d T`, one has

$$
0 \le \kappa(d, n, \Psi, T) \;\land\; \kappa(d, n, \Psi, T) \le 1
$$

(that is, `¬ claim` holds).
:::

::: proof
Assume `claim` holds universally, and instantiate it at prime $d = 11$ (`Nat.Prime 11` and $11 \neq 2$), $n = 1$, the graph submodule $T = \operatorname{range}(\operatorname{graphMap})$ of the mod-$11$ orthogonal stochastic matrix $O = \left(\begin{smallmatrix} 7 & 8 & 8 \\ 8 & 7 & 8 \\ 8 & 8 & 7 \end{smallmatrix}\right)$, and the Gaussian-integer witness state $\psi$ normalized by $\sqrt{40}$. After verifying $O^{\mathsf{T}} O = I_3$, $O\mathbf{1} = \mathbf{1}$, and $\operatorname{finrank}_{\operatorname{ZMod} 11}(T) = 3$ to establish `IsStochasticLagrangian 11 T`, together with $\sum_x \|\psi(x)\|^2 = 1$, the Lean proof evaluates the finite matrix trace $\kappa(11, 1, \psi, T)$ to the exact negative scalar $-1196 / 64000$, contradicting $0 \le \kappa$ in `ComplexOrder`. The full proof is checked by the Lean kernel.
:::

Three strict caveats govern [@thm-appg-clifford-third-moment-negative]:

1. **Preserve `ComplexOrder` faithfully**: Because `kappa` has codomain $\mathbb{C}$, the inequality $0 \le \kappa \le 1$ is typed in `ComplexOrder` (constraining both real and imaginary parts) and must not be silently rewritten as an inequality on `.re` alone.
2. **Existence counterexample at $d = 11$, not a minimal-dimension claim**: The theorem refutes universal odd-prime pointwise nonnegativity via a concrete $d = 11, n = 1$ witness; it **does not claim** that $d = 11$ is the smallest odd prime admitting $\kappa < 0$, nor that $\kappa$ is negative in every dimension.
3. **Distinct from Wigner negativity and from aggregated bounds**: Negativity of a single three-copy Lagrangian moment $\kappa(11, 1, \psi, T)$ is distinct from single-copy discrete Wigner negativity, and refuting the pointwise bound $0 \le \kappa \le 1$ does not refute aggregated magic monotones summed or averaged across all stochastic Lagrangian subspaces.

---

## G.5 Sharp Ellipsoid-Centre Threshold for Three-Setting Steering {#sec-appendix-g-5}

Having examined binary parity codes, phase-space $\ell^1$ polytopes, and third-moment Clifford commutants, we return to the two-qubit correlation geometry of [Chapter 13](ch13-entanglement-and-chsh.md) to locate a sharp threshold for **Einstein–Podolsky–Rosen (EPR) quantum steering**—the operational hierarchy sitting strictly between entanglement and Bell nonlocality.

When Alice and Bob share a two-qubit density matrix $\rho$, projective measurements on Alice's qubit steer Bob's conditional state across a three-dimensional **steering ellipsoid** $\mathcal{E}_{B|A}$ inside Bob's Bloch ball. When the ellipsoid centre $\vec{c}_B$ sits near the origin ($t = \|\vec{c}_B\|$ small) and the ellipsoid has large semi-axes, Bob can measure along three mutually orthogonal spin axes and certify correlations impossible for any local hidden-state (LHS) model; when $\vec{c}_B$ is pushed toward the boundary sphere ($t \to 1$), spherical positivity squeezes the ellipsoid until three-setting steering collapses. **At what exact centre norm $t = \|\vec{c}_B\|$ does three-setting steering $F_3 > 1$ become impossible?**

We align with every formal definition in `SteeringEllipsoidFullyEntangledFraction`, `PauliThreeWeightBayesianInverseUniqueness`, and `SteeringEllipsoidFThreeThreshold`:

- **Local Bloch vectors and correlation matrix**: Let `TwoQubit := Matrix (Fin 2 × Fin 2) (Fin 2 × Fin 2) ℂ`, let `pauli : Fin 3 → Matrix (Fin 2) (Fin 2) ℂ` list $(X, Y, Z)$, and write $\operatorname{vlen}(v) := \sqrt{\sum_{i \in \operatorname{Fin} 3} v_i^2}$. For $\rho : \operatorname{TwoQubit}$, define

  $$
  \begin{aligned}
  \operatorname{blochA}(\rho)_i &:= \operatorname{Re}\operatorname{Tr}\bigl(\rho \cdot (\operatorname{pauli}_i \otimes_k I_2)\bigr), \\
  \operatorname{blochB}(\rho)_j &:= \operatorname{Re}\operatorname{Tr}\bigl(\rho \cdot (I_2 \otimes_k \operatorname{pauli}_j)\bigr), \\
  \operatorname{corr}(\rho)_{i, j} &:= \operatorname{Re}\operatorname{Tr}\bigl(\rho \cdot (\operatorname{pauli}_i \otimes_k \operatorname{pauli}_j)\bigr).
  \end{aligned}
  $$

- **Ellipsoid centre `centreB` with explicit pure-marginal branch**: Rather than letting a pure Alice marginal ($\operatorname{vlen}(\operatorname{blochA}(\rho)) = 1$) fall into Lean's total division-by-zero convention $x / 0 = 0$, `centreB ρ : Fin 3 → ℝ` branches explicitly:

  $$
  \operatorname{centreB}(\rho) := \begin{cases}
  \operatorname{blochB}(\rho), & \text{if } \operatorname{vlen}(\operatorname{blochA}(\rho)) = 1, \\[6pt]
  \displaystyle j \mapsto \frac{\operatorname{blochB}(\rho)_j - \sum_{i \in \operatorname{Fin} 3} \operatorname{corr}(\rho)_{i, j}\,\operatorname{blochA}(\rho)_i}{1 - \operatorname{vlen}(\operatorname{blochA}(\rho))^2}, & \text{if } \operatorname{vlen}(\operatorname{blochA}(\rho)) \neq 1.
  \end{cases}
  $$

- **Three-setting value set `fThreeValues` and supremum `fThree`**: Writing $\operatorname{spin}(r) := r_0 X + r_1 Y + r_2 Z$ for $r : \operatorname{Fin} 3 \to \mathbb{R}$, define

  $$
  \operatorname{fThreeValues}(\rho) := \left\{\, r \in \mathbb{R} \;\middle|\; \begin{aligned}
  &\exists \alpha, \beta : \operatorname{Fin} 3 \to \operatorname{Fin} 3 \to \mathbb{R}, \\
  &(\forall i,\, \operatorname{vlen}(\alpha_i) = 1) \;\land\; (\forall i, j,\, \beta_i \cdot \beta_j = \delta_{i j}) \;\land \\
  &r = \frac{\left\|\sum_{i \in \operatorname{Fin} 3} \operatorname{Tr}\bigl(\rho \cdot (\operatorname{spin}(\alpha_i) \otimes_k \operatorname{spin}(\beta_i))\bigr)\right\|}{\sqrt{3}}
  \end{aligned} \,\right\},
  $$

  and set $\operatorname{fThree}(\rho) := \operatorname{sSup}(\operatorname{fThreeValues}(\rho))$ (note that Alice's three settings $\alpha_i$ need only be unit vectors, whereas Bob's $\beta_i$ form an orthonormal triad; $\operatorname{fThree}(\rho) > 1$ witnesses three-setting steering).

Three hand calculations anchor the formula before the theorem box:

1. **Maximally entangled Bell state $\rho_{\Phi^+} = \lvert\Phi^+\rangle\langle\Phi^+\rvert = \frac{1}{4}(II + XX - YY + ZZ)$**: Here $\operatorname{blochA} = \operatorname{blochB} = (0, 0, 0)$, so the second branch gives $\operatorname{centreB}(\rho_{\Phi^+}) = (0, 0, 0)$ and $t = 0$. Since $\operatorname{corr}(\rho_{\Phi^+}) = \operatorname{diag}(1, -1, 1)$, choosing $\beta = (e_1, e_2, e_3)$ and $\alpha = (e_1, -e_2, e_3)$ gives $r = |1 + 1 + 1|/\sqrt{3} = \sqrt{3}$, saturating $\max(\sqrt{3(1 - 0)}, 1) = \sqrt{3}$ and confirming $\operatorname{fThree}(\rho_{\Phi^+}) = \sqrt{3} > 1$.
2. **Pure product state $\rho_{00} = \lvert 00\rangle\langle 00\rvert$ (exercising the `vlen = 1` branch and the `, 1` floor)**: Here $\operatorname{blochA}(\rho_{00}) = (0, 0, 1)$ has norm $1$, triggering the first branch $\operatorname{centreB}(\rho_{00}) = \operatorname{blochB}(\rho_{00}) = (0, 0, 1)$ ($t = 1$). Although $\sqrt{3(1 - 1)} = 0$, choosing all three of Alice's unit vectors equal to $\alpha_i = (0, 0, 1)$ and tilting Bob's orthonormal triad symmetrically so each $\beta_i$ has $Z$-component $1/\sqrt{3}$ achieves $r = \frac{1}{\sqrt{3}}(\frac{1}{\sqrt{3}} + \frac{1}{\sqrt{3}} + \frac{1}{\sqrt{3}}) = 1$—showing why the universal upper bound must be $\max(\sqrt{3(1 - t)}, 1)$.
3. **Critical threshold $t = \frac{2}{3}$ versus the maximally mixed state $\rho_{\mathrm{mix}} = \frac{1}{4} I_4$**: Equating the two branches gives

   $$
   \sqrt{3(1 - t)} = 1 \;\Longleftrightarrow\; 3(1 - t) = 1 \;\Longleftrightarrow\; t = \frac{2}{3}.
   $$

   Whenever $t \ge \frac{2}{3}$, $\max(\sqrt{3(1 - t)}, 1) = 1$, ruling out $\operatorname{fThree}(\rho) > 1$ for every two-qubit density state. Conversely, $\rho_{\mathrm{mix}} = \frac{1}{4} I_4$ has $t = 0 < \frac{2}{3}$ yet $\operatorname{fThree}(\rho_{\mathrm{mix}}) = 0 \le 1$: thus $t < \frac{2}{3}$ characterizes **which centre lengths admit a steering-violating state**, never claiming that every state with $t < \frac{2}{3}$ violates!

::: {.theorem #thm-appg-steering-fthree-threshold title="Sharp Ellipsoid-Centre Threshold for Three-Setting Steering" lean="D5/S3/Quantum/Contextuality/SteeringEllipsoidFThreeThreshold.result"}
The two-qubit three-setting steering parameter $\operatorname{fThree}$ and ellipsoid-centre norm $\operatorname{vlen}(\operatorname{centreB}(\rho))$ satisfy both of the following:

1. **Universal ellipsoid-centre upper bound**: For every two-qubit matrix $\rho : \operatorname{TwoQubit}$, if $\rho.\operatorname{PosSemidef}$ and $\operatorname{Tr}(\rho) = 1$, then

   $$
   \operatorname{fThree}(\rho) \le \max\!\left(\sqrt{3\bigl(1 - \operatorname{vlen}(\operatorname{centreB}(\rho))\bigr)},\; 1\right).
   $$

2. **Pointwise sharpness below $2/3$**: For every real number $t \in \mathbb{R}$, if $0 \le t < \frac{2}{3}$, then there exists a two-qubit matrix $\rho : \operatorname{TwoQubit}$ such that

   $$
   \rho.\operatorname{PosSemidef} \;\land\; \operatorname{Tr}(\rho) = 1 \;\land\; \operatorname{vlen}\bigl(\operatorname{centreB}(\rho)\bigr) = t \;\land\; 1 < \operatorname{fThree}(\rho).
   $$

:::

::: proof
The proof establishes the universal upper bound and the sharpness witness in turn. First, for any positive-semidefinite trace-one matrix $\rho$, `fThreeValues ρ` is shown to be nonempty and bounded above so that the conditional real supremum `sSup` is well-behaved. When $\operatorname{vlen}(\operatorname{blochA}(\rho)) = 1$, pure-marginal factorization reduces the correlation tensor to product form, and Cauchy–Schwarz across Bob's orthonormal triad gives $\operatorname{fThree}(\rho) \le 1 \le \max(\dots, 1)$; when $\operatorname{vlen}(\operatorname{blochA}(\rho)) < 1$, the spin-flip purity identity `flip_purity_identity` together with the ellipsoid-radius bounds `bob_radius_le` and `delta_le_centre` from `SteeringEllipsoidCHSH` bound every three-setting sum above by $\max(\sqrt{3(1 - \operatorname{vlen}(\operatorname{centreB}(\rho)))}, 1)$. Second, for any $0 \le t < 2/3$, instantiating the explicit witness family `tightState` (with `tight_psd`, unit trace, and `tight_centre`) and evaluating `tight_readouts` on a symmetric orthonormal triad achieves $\sqrt{3(1 - t)} > \sqrt{3(1 - 2/3)} = 1$, proving $1 < \operatorname{fThree}(\rho)$. The full proof is checked by the Lean kernel.
:::

Total-function and physical boundaries remain explicit: `sSup` and `Real.sqrt` (which evaluates to `0` on negative inputs in Lean) carry operational steering meaning only under `PosSemidef` and `trace ρ = 1`; furthermore, $F_3 > 1$ tests the three-orthonormal-setting linear steering inequality on Bob and **does not** equate to all-setting one-way steering or full Bell nonlocality.

---

## G.6 Synthesis and Epistemic Scope Audit Table {#sec-appendix-g-6}

Taken together, Sections G.1–G.5 chart both sides of the finite-dimensional frontier outside the stabilizer polytope and local hidden-state models: alongside two exact positive laws—the **multiplicative equatorial Wigner tensor rule** ([@thm-appg-wigner-equatorial-tensor]) and the **sharp $t = 2/3$ ellipsoid-centre threshold for three-setting steering** ([@thm-appg-steering-fthree-threshold])—stand three exact obstructions and counterexamples that cut off plausible over-generalizations: **low-weight logical operators in binary self-orthogonal parity codes up to $14$ modes** ([@thm-appg-majorana-fourteen-bound]), **non-factorization of the off-equator two-qubit Wigner tensor deficit** ([@thm-appg-wigner-deficit-nonfactorization]), and **negative Clifford third-moment expectation at odd prime dimension $d = 11$** ([@thm-appg-clifford-third-moment-negative]).

The table below audits the exact hypotheses, verified conclusions, and non-negotiable epistemic boundaries of all five kernel-verified theorems in this appendix (reiterating that the five quantities live in distinct algebraic settings—binary linear codes, one- and two-qubit discrete Wigner convex geometry, odd-prime three-copy Clifford representation theory, and two-qubit steering ellipsoids—with **no claim** of mutual equivalence):

| Section & Theorem | Frozen Lean Declaration (`LEAN ✓`) | Role | Exact Hypotheses & Domain | Kernel-Verified Conclusion | Epistemic Boundary (Never Overclaim) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| G.1 [@thm-appg-majorana-fourteen-bound] | [`MajoranaFourteenModeDistanceFour.result`](lean:D5/S3/Quantum/Codes/MajoranaFourteenModeDistanceFour.result) | Obstruction bound | $n \le 14$, binary $c \subseteq \mathbb{F}_2^n$ self-orthogonal, $\mathbf{1} \in c$, $2\dim c < n$ | Exists $v \in c^\perp \setminus c$ with $\operatorname{hammingNorm}(v) < 4$ | Rules out distance $\ge 4$ in this family (never claims to construct a distance-$4$ code); finite binary algebra only |
| G.2 [@thm-appg-wigner-equatorial-tensor] | [`QubitWignerDistanceTensorRules.resultEquatorial`](lean:D5/S3/Quantum/Magic/QubitWignerDistanceTensorRules.resultEquatorial) | Positive tensor law | Qubit `IsDensity ρ`, `IsDensity σ`, and $\operatorname{bloch}(\rho,\mathrm{Z}) = \operatorname{bloch}(\sigma,\mathrm{Z}) = 0$ | $\operatorname{CTwo}(\rho \otimes_k \sigma) = \operatorname{COne}(\rho) + \operatorname{COne}(\sigma) + \operatorname{COne}(\rho)\operatorname{COne}(\sigma)$ | Covers pure and mixed equatorial states alike (do not add purity), but never extrapolates unconditionally off the equator (exact range in G.2) or to other metrics |
| G.3 [@thm-appg-wigner-deficit-nonfactorization] | [`QubitWignerDeficitFactorRefutation.result`](lean:D5/S3/Quantum/Magic/QubitWignerDeficitFactorRefutation.result) | Refutation (`¬ claim`) | Equatorial `IsDensity ρ` ($\operatorname{COne}(\rho) > 0$) and positive-octant `IsDensity σ` ($xyz > 0$) | No single function $f$ satisfies $\operatorname{deficit}(\rho,\sigma) = \operatorname{COne}(\rho)f(\sigma)$ universally | Refutes universal single-factor factorization only, not fixed-pair ratios or general bivariate bounds |
| G.4 [@thm-appg-clifford-third-moment-negative] | [`CliffordThirdMomentNegativity.result`](lean:D5/S3/Quantum/Magic/CliffordThirdMomentNegativity.result) | Refutation (`¬ claim`) | Odd prime $d \neq 2$, unit state $\Psi$, `IsStochasticLagrangian d T` ($d=11, n=1$ witness) | Refutes universal pointwise $0 \le \kappa \le 1$ in `ComplexOrder` ($\kappa = -1196/64000 < 0$) | Keep `ComplexOrder` on $\mathbb{C}$; $d=11$ is an existence witness (not claimed minimal); distinct from Wigner negativity and summed bounds |
| G.5 [@thm-appg-steering-fthree-threshold] | [`SteeringEllipsoidFThreeThreshold.result`](lean:D5/S3/Quantum/Contextuality/SteeringEllipsoidFThreeThreshold.result) | Upper bound + sharp threshold | Two-qubit PSD trace-$1$ $\rho$; `centreB` includes explicit `vlen(blochA)=1` branch | $\operatorname{fThree}(\rho) \le \max(\sqrt{3(1-t)}, 1)$, and $\forall\, 0 \le t < 2/3$, $\exists \rho$ with $t$ and $\operatorname{fThree} > 1$ | Never claim every state with $t < 2/3$ violates (e.g., $\frac{1}{4}I_4$ has $t=0, F_3=0$), nor equate $F_3 > 1$ to all nonlocality |

---

## G.7 Chained Minima on Finite Direction Sets and Rays Reachable by Height-Bounded Steps {#sec-appendix-g-7}

This section proves three results of [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md): the exact minimum of the chained quantity $I_n^{(1)}$ for a fixed number of settings on each side, the reachable rays in the plane with their height bound and step exponents when only the height of each single step is limited, and the reachable rays on $\mathbb{QP}^3$ with their step law.

**The chained minimum (`manual derivation`).** Let the available polarization directions in one plane form a finite set $D$ closed under passing to the orthogonal direction. Identify directions that differ by $90^\circ$, which leaves $N$ points on a circle of length $\pi/2$. Choose $k$ of them, write $g_1,\dots,g_k$ for the gaps between neighbors, so $\sum_jg_j=\pi/2$, and let $V(k)$ be the least value of $\sum_j\sin^2g_j$ over all choices. A chain with $n$ settings on each side is a list of $2n$ directions $x_0,\dots,x_{2n-1}$ in $D$, repetitions allowed, with $I_n^{(1)}=\sum_{i=1}^{2n-1}\sin^2(x_i-x_{i-1})+\cos^2(x_{2n-1}-x_0)$; the last term is the passed fraction of the closing pair. The claim is that the minimum of $I_n^{(1)}$ is exactly $V(\min(2n,N))$, that $V(1)=1$, that $V(2)=1$ when $N\ge2$, and that $V(2)>V(3)>\cdots>V(N)$ from there on (the minimum and the strict decrease are [`minimal_chained_sum`](lean:D5/S3/Quantum/Contextuality/ChainedDirectionMinimum.minimal_chained_sum), `LEAN ✓`; the values $V(1)$ and $V(2)$ are derived by hand).

Replace the closing term by a step to $x_0+\pi/2$. The chain becomes a path of $2n$ steps from $x_0$, each turning by $\lvert\delta_i\rvert\le\pi/2$ at cost $\sin^2\delta_i$. Lift it to the real line, reflecting if necessary so that it ends at or beyond $x_0+\pi/2$. Among the stops made before $x_0+\pi/2$ is first reached or passed, list those in $[x_0,x_0+\pi/2)$ as $x_0=t_0<\cdots<t_{r-1}$ and put $t_r=x_0+\pi/2$. Then $r\le\min(2n,N)$. The step that first reaches or passes $t_j$ starts no higher than $t_{j-1}$, so it covers all of $[t_{j-1},t_j]$.

For $x,y\ge0$ with $x+y\le\pi/2$ we have $\sin^2(x+y)-\sin^2x-\sin^2y=2\sin x\sin y\cos(x+y)\ge0$, so a step costs at least the sum of $\sin^2$ over the intervals it covers. Backward steps, and steps that cover no new interval, have nonnegative cost. Hence the total cost is at least $V(r)$. The same identity shows that inserting a point into a gap shorter than $\pi/2$ strictly lowers the sum, so $V(r)\ge V(\min(2n,N))$. Conversely, stopping at the points of an optimal choice in order and staying put for the remaining steps attains this value.

When the minimum is attained and $\min(2n,N)\ge3$, the nonzero steps can only run through one optimal set of points in a single direction, because a step that covers two intervals at no extra cost must turn by $\pi/2$ and would cost $1$ on its own.

**Height-bounded steps (`manual derivation`).** A ray $[P:Q]$ is given by coprime integers $P,Q$ and corresponds to the Gaussian integer $P+Qi$. Composition is multiplication followed by removal of common factors. Each step is a ray $[s:t]$ of height at most $M$ with $M\ge2$, that is, $s,t$ are coprime with absolute values at most $M$. Put $c_M=M^2+(M-1)^2$, let $\mathcal P(M)$ be the set of odd primes of the form $a^2+b^2$ with $1\le b<a\le M$, and let $r$ be its size. The claim has two parts. With no limit on the number of steps, the reachable reduced rays are exactly those for which every odd prime factor of $P^2+Q^2$ lies in $\mathcal P(M)$, and they form the group $\mathbb Z/4\times\mathbb Z^r$. A reduced ray composed of $n$ steps satisfies $P^2+Q^2\le c_M^n$, and for every $n$ the $n$-fold composite of $[M:M-1]$ with itself attains equality.

Let $s,t$ be coprime with absolute values at most $M$, and let an odd prime $p$ divide $s^2+t^2$. Then $p=a^2+b^2$ with $a>b$. If $s^2+t^2=p$, uniqueness of the representation gives $a\le M$; otherwise $M^2\ge(s^2+t^2)/2\ge p>a^2$. After composition $P^2+Q^2$ divides the product of the values $s^2+t^2$ of the steps, which proves necessity.

Conversely, $P+Qi$ with $P,Q$ coprime factors into a unit, at most one $1+i$ and factors $a\pm bi$, each of which is a step. Because $(a+bi)(a-bi)=p$, conjugate factors are inverse to each other, and $(1+i)^4=-4$. By unique factorization the reachable rays therefore form the group $\mathbb Z/4\times\mathbb Z^r$: $[1:1]$ generates $\mathbb Z/4$, and each $p\in\mathcal P(M)$ contributes one generator of infinite order.

The height bound is proved as follows. A reduced step $[s:t]$ has $s^2+t^2=2$ if $\lvert s\rvert=\lvert t\rvert$ and $s^2+t^2\le c_M$ otherwise. The number $M+(M-1)i$ is reduced with odd norm $c_M$. Odd rational primes are squarefree in the Gaussian integers, so a rational prime that divides its $n$th power divides the number itself. The $n$th power is therefore still reduced, and equality holds.

**The exact step exponents in the plane (`manual derivation`; two steps cite a `literature result`).** Keep the notation above, put $\kappa=Q^2/(P^2+Q^2)$, and let $S(\varepsilon)$ be the least number of steps that produces $0<\kappa\le\varepsilon$. Write the primes in $\mathcal P(M)$ as $a_j^2+b_j^2$ with $a_j>b_j\ge1$ and $1\le j\le r$, and put $x_j=\frac4\pi\arg(a_j+b_ji)$. For an integer vector $e\in\mathbb Z^r$ write $\lvert e\rvert=\max_j\lvert e_j\rvert$, and let $\lVert y\rVert$ be the distance from $y$ to the nearest integer. Let $\omega$ be the supremum of the $w$ for which $\lVert e\cdot x\rVert\le\lvert e\rvert^{-w}$ has infinitely many solutions $e\ne0$. Let $\hat\omega$ be the supremum of the $w$ such that for every sufficiently large $H$ some $e$ with $0<\lvert e\rvert\le H$ satisfies $\lVert e\cdot x\rVert\le H^{-w}$. The pigeonhole principle gives $r\le\hat\omega\le\omega$, and the theorem of Baker and Wüstholz cited in [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md) (`literature result`) gives $\omega<\infty$. The claim is that, as $\varepsilon\to0$, the lower limit of $\ln S(\varepsilon)/\ln(1/\varepsilon)$ is $1/(2\omega)$ and its upper limit is $1/(2\hat\omega)$.

First, $e\cdot x$ is not an integer when $e\ne0$. Otherwise let $z$ be the product of the $(a_j+b_ji)^{e_j}$ with $e_j>0$ and the $(a_j-b_ji)^{-e_j}$ with $e_j<0$. Its argument is an integer multiple of $\pi/4$, so $z^4$ is real and $z^4=\bar z^4$. But no prime factor of $z$ is an associate of a prime factor of $\bar z$, which contradicts unique factorization. Next consider the angle of a ray. In a reduced $P+Qi$ at most one of $a_j+b_ji$ and $a_j-b_ji$ occurs; let $e_j$ be its exponent with the corresponding sign. Modulo $\pi$ the angle is $\frac\pi4(k+e\cdot x)$ with $k$ an integer. Under composition the vectors $e$ add, and removing common factors does not change the sum. A step has $s^2+t^2\le2M^2$ with all odd prime factors at least $5$, so a composite of $n$ steps satisfies $\sum_j\lvert e_j\rvert\le cn$ with $c=\log_5(2M^2)$. If $e=0$, then $\kappa$ is $0$, $\frac12$ or $1$; if $e\ne0$, then $\kappa\ge\sin^2(\frac\pi4\lVert e\cdot x\rVert)$. Conversely, given $e\ne0$, take $\sum_j\lvert e_j\rvert$ steps $[a_j:\pm b_j]$ and one further step among $[1:0]$, $[1:1]$, $[0:1]$, $[1:-1]$ to adjust $k$. This attains $\kappa=\sin^2(\frac\pi4\lVert e\cdot x\rVert)>0$.

Hence, as $\varepsilon\to0$, $S(\varepsilon)$ and the least $\lvert e\rvert$ among the nonzero $e$ with $\sin^2(\frac\pi4\lVert e\cdot x\rVert)\le\varepsilon$ differ by at most a factor depending only on $M$. If $w<\omega$, take the infinitely many $e$ with $\lVert e\cdot x\rVert\le\lvert e\rvert^{-w}$ and $\varepsilon=\sin^2(\frac\pi4\lvert e\rvert^{-w})$; the lower limit is at most $1/(2w)$. If $w>\omega$, then $\lVert e\cdot x\rVert>\lvert e\rvert^{-w}$ with finitely many exceptions, and the lower limit is at least $1/(2w)$. If $w<\hat\omega$, take $H=\varepsilon^{-1/(2w)}$ for small $\varepsilon$; the upper limit is at most $1/(2w)$. If $w>\hat\omega$, there are arbitrarily large $H$ with $\lVert e\cdot x\rVert>H^{-w}$ whenever $0<\lvert e\rvert\le H$; taking $\varepsilon=\sin^2(\frac\pi4H^{-w})$, the upper limit is at least $1/(2w)$. This proves the claim.

Therefore $S(\varepsilon)=\varepsilon^{-1/(2r)+o(1)}$ if and only if $\omega=r$. This is also the only case in which the two limits coincide: $1,x_1,\dots,x_r$ are linearly independent over the rationals (the $a_j+b_ji$ are Gaussian primes whose norms are distinct primes congruent to $1$ modulo $4$, so [`linearIndependent_arg_prime_div_pi_iff`](lean:D5/S3/Arith/DiophantineApproximation/GaussianArgumentIndependence.linearIndependent_arg_prime_div_pi_iff), `LEAN ✓`, gives the independence of $1$ and the $\frac1\pi\arg(a_j+b_ji)=\frac{x_j}4$; the factor $4$ changes nothing), and $\hat\omega>r$ then implies $\omega>\hat\omega$ (A. Marnat and N. Moshchevitin, *Mathematika* **66**, 818–854, 2020, Theorem 1, [10.1112/mtk.12045](https://doi.org/10.1112/mtk.12045), `literature result`). The equality $\omega=r$ holds for almost every $x\in\mathbb R^r$ and is not settled here for the present $x$. For $M=2$ we have $r=1$ and $x=\frac4\pi\arctan\frac12$. Let $q_k$ be the denominators of its convergents. For $0<q<q_{k+1}$ we have $\lVert qx\rVert\ge\lVert q_kx\rVert>1/(2q_{k+1})$, so $\hat\omega=1$ and the upper limit is always $\frac12$. The lower limit is $1/(2(\mu-1))$, where $\mu$ is the irrationality exponent of $x$.

**Height-bounded composition on $\mathbb{QP}^3$ (`manual derivation`; three steps cite a `literature result`).** A ray $[w:x:y:z]$ is represented, up to sign, by the integer quaternion $q=w+xi+yj+zk$ with coprime coordinates. Write $N(q)=w^2+x^2+y^2+z^2$; the height is the largest absolute value of a coordinate. Composition is quaternion multiplication followed by removal of the greatest common divisor of the coordinates. This is the multiplication of the group of rational quaternions modulo nonzero rationals, so composition is associative, a finite composite does not depend on the bracketing, and $[\bar q]$ is the inverse of $[q]$. Let $M\ge1$. A step is a ray of height at most $M$, $G_M$ is the set of finite composites of steps, and $\mathcal S_M$ is the set of prime factors of the norms of steps. We prove that a ray $[q]$ lies in $G_M$ if and only if every prime factor of $N(q)$ lies in $\mathcal S_M$. We also prove that $\mathcal S_M$ consists of the primes up to $M^2$ together with the primes $p$ with $M^2<p\le4M^2$ for which $p$, $2p$ or $3p$ is a sum of four squares of integers of absolute value at most $M$.

If $q_1\cdots q_n=c\,q$ with $q$ having coprime coordinates and $c$ an integer, then $c^2N(q)=\prod_kN(q_k)$, which gives necessity. The conjugate of a step is a step, so $G_M$ is a group. By Lagrange's four-square theorem (J. Voight, *Quaternion Algebras*, Springer GTM **288**, 2021, Theorem 11.4.3, [10.1007/978-3-030-56694-4](https://doi.org/10.1007/978-3-030-56694-4), `literature result`), a prime $p\le M^2$ is a sum of four squares. Each square is at most $M^2$, and the square of a common factor of the coordinates divides $p$, so that factor is $1$. This is a step of norm $p$. If $p>M^2$ divides the norm $n$ of a step, then $n\le4M^2<4p$, so $n\in\{p,2p,3p\}$. Conversely, let $p\ge5$ and let $p$, $2p$ or $3p$ be a sum of four squares of integers of absolute value at most $M$. This number has no square factor greater than $1$, so the four integers are coprime and give a step, and $p\in\mathcal S_M$. The primes $2=1^2+1^2$ and $3=1^2+1^2+1^2$ always lie in $\mathcal S_M$. Hence every $p\in\mathcal S_M$ with $p\ge5$ has a step whose norm is exactly $p$, $2p$ or $3p$.

Let $p$ be an odd prime. Modulo $p$, $a^2$ and $-1-b^2$ each take $(p+1)/2$ values, so there are integers $a,b$ with $a^2+b^2\equiv-1\pmod p$. Put $\varphi(i)=\begin{pmatrix}a&b\\b&-a\end{pmatrix}$, $\varphi(j)=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ and $\varphi(k)=\varphi(i)\varphi(j)$. These satisfy $\varphi(i)^2=\varphi(j)^2=-1$ and $\varphi(i)\varphi(j)=-\varphi(j)\varphi(i)$, and together with the identity matrix they are linearly independent. So $\varphi$ is a ring isomorphism from integer quaternions modulo $p$ to $2\times2$ matrices over $\mathbb F_p$, with $\det\varphi(q)\equiv N(q)$, and $\varphi(\bar q)$ is the adjugate of $\varphi(q)$. When $q$ has coprime coordinates and $p\mid N(q)$, the matrix $\varphi(q)$ is nonzero with determinant zero, so it has rank one; write $\ell(q)\in\mathbb P^1(\mathbb F_p)$ for its image. For a rank-one matrix $X$ the adjugate is nonzero and $\operatorname{adj}(X)X=0$, so its kernel is exactly the image of $X$. Hence if $s$ also has coprime coordinates, $p\mid N(s)$ and $\ell(s)=\ell(q)$, then every coordinate of $\bar sq$ is divisible by $p$. Let $q'$ be $\bar sq$ with its common factor removed. Then $[q]=[s][q']$ and $N(q')=N(s)N(q)/c^2$ with $p\mid c$. When $N(s)$ contains exactly one factor $p$, the exponent of $p$ in $N(q')$ is smaller than in $N(q)$, and the exponents of the primes not dividing $N(s)$ do not increase.

Squares modulo $8$ take only the values $0$, $1$ and $4$, and a sum of four squares divisible by $8$ has all four numbers even. So $N(q)$ is not divisible by $8$ when the coordinates are coprime. The rays whose norm is a power of $2$ are therefore the twenty-four rays of norm $1$, $2$ or $4$, all of height one.

The sixteen rays of height one and norm $3$ cover all four points of $\mathbb P^1(\mathbb F_3)$; for example $1+i+j$, $1-i+j$, $1+i-j$ and $1+i+k$ give one point each. Let $N(q)=2^a3^b$ with $b\ge1$, and take one of them, $s$, with $\ell(s)=\ell(q)$. Then $[q]=[s][q']$, where $N(q')$ has no prime factors other than $2$ and $3$ and a smaller exponent of $3$. After at most $b$ such steps a ray whose norm is a power of $2$ remains. So every ray whose $N(q)$ has no prime factors other than $2$ and $3$ lies in $G_1$.

Let $R=\mathbb Z[1/3]$ and $O=R+Ri+Rj+Rk$. The Hamilton quaternion algebra is ramified only at $2$ and $\infty$ (Voight, proof of Theorem 14.3.8, `literature result`). It is unramified at $3$, so strong approximation applies: for every prime $p\ge5$, the elements of $O$ of norm one reduce modulo $p$ onto all of $\mathrm{SL}_2(\mathbb F_p)$ (Voight, Corollary 28.5.14, `literature result`). Such an element is $3^{-e}q$ with $q$ having coprime coordinates and $N(q)=3^{2e}$, so $[q]\in G_1$, and $\varphi(q)$ differs from the matrix of the element by a nonzero constant. The group $\mathrm{SL}_2(\mathbb F_p)$ acts transitively on $\mathbb P^1(\mathbb F_p)$. So for any two points of $\mathbb P^1(\mathbb F_p)$ there is $[k]\in G_1$ such that $\varphi(k)$ sends the first point to the second.

Suppose every prime factor of $N(q)$ lies in $\mathcal S_M$ and some prime $p\ge5$ divides $N(q)$. Take a step $s$ of norm $pm$ with $m\in\{1,2,3\}$, take $[k]\in G_1$ with $\varphi(k)\ell(s)=\ell(q)$, and let $t$ be $ks$ with its common factor removed. Since $\varphi(k)$ is invertible and $\varphi(s)\ne0$, the removed factor is prime to $p$. So $N(t)$ contains exactly one factor $p$, its other prime factors are only $2$ and $3$, and $\ell(t)=\ell(q)$. Then $[q]=[k][s][q']$, the prime factors of $N(q')$ still lie in $\mathcal S_M$, and the sum of the exponents of its prime factors of size at least $5$ is smaller than for $N(q)$. Repeating, the ray that finally remains has a norm whose only prime factors are $2$ and $3$, and it lies in $G_1\subseteq G_M$. Hence $[q]\in G_M$.

**The step law on $\mathbb{QP}^3$ (`manual derivation`; three steps cite a `literature result`).** For $q=w+xi+yj+zk$ put $\kappa(q)=(x^2+y^2+z^2)/N(q)$. We prove that a nonzero $\kappa$ of a composite of $n$ steps is at least $(4M^2)^{-n}$, and that for every even $n\ge2$ there are $n$ steps of height one whose composite satisfies $0<\kappa<2\cdot3^{-n/2}$. The first claim follows from $\kappa(q)\ge1/N(q)$ and $N(q)\le\prod_kN(q_k)\le(4M^2)^n$.

Now the second claim. Let $n=2m$ and $w=3^m-1$, so $3^n-w^2=2\cdot3^m-1$. Modulo $8$, $3^m$ is $1$ or $3$, so $2\cdot3^m-1$ is $1$ or $5$, and by the three-square theorem (Voight, Theorem 14.3.8, `literature result`) it equals some $x^2+y^2+z^2$. Put $q=w+xi+yj+zk$, so $N(q)=3^n$. The square of a common factor of the coordinates divides $3^n$, and $w$ is not divisible by $3$, so the coordinates are coprime, and $\kappa(q)=(2\cdot3^m-1)/3^{2m}<2\cdot3^{-m}$. By the argument above for norms $2^a3^b$, $[q]$ is a composite of at most $n$ steps of height one and norm $3$ and one ray of norm $1$. That ray can be merged into the last step, whose height stays one. If fewer than $n$ steps are used, add copies of $[1:0:0:0]$.

Finally the rate. Let $\kappa_{\min}(n)$ be the least nonzero $\kappa$ of a composite of $n$ steps of height at most $M$. Since $[1:0:0:0]$ is a step, $\kappa_{\min}$ does not increase with $n$, and by the previous claim $\kappa_{\min}(n)\le\kappa_{\min}(2\lfloor n/2\rfloor)<2\sqrt3\cdot3^{-n/2}$ for $M=1$ and $n\ge2$. Conversely, let $[q]$ be a composite of $n$ steps $q_k$ of height one, with $q=w+xi+yj+zk$ having coprime coordinates and $\kappa(q)>0$. From $c^2N(q)=\prod_kN(q_k)$ and $N(q_k)\in\{1,2,3,4\}$ we get $N=N(q)=2^a3^b$, where $b$ is at most the number of steps of norm $3$. Since $8$ does not divide $N$, $a\le2$, and if $a\ge1$ some step has even norm, so $b\le n-1$. Hence $N\le\frac43\cdot3^n$. Now $\kappa>0$ means $\lvert w\rvert<\sqrt N$, and $\kappa=(\sqrt N-\lvert w\rvert)(\sqrt N+\lvert w\rvert)/N\ge(\sqrt N-\lvert w\rvert)/\sqrt N$. If $N$ is a square, $\sqrt N-\lvert w\rvert\ge1$. Otherwise $N=dQ^2$ with $d\in\{2,3,6\}$ and $Q=2^{\lfloor a/2\rfloor}3^{\lfloor b/2\rfloor}$. Then $\xi=\lvert w\rvert/Q$ is a rational number whose denominator in lowest terms has no prime factors other than $2$ and $3$, $0\le\xi<\sqrt d$, and its height $H(\xi)$, the larger absolute value of its numerator and denominator in lowest terms, is less than $3Q$. A special case of Ridout's theorem (D. Ridout, *Mathematika* **4**, 125–131, 1957, [10.1112/S0025579300001182](https://doi.org/10.1112/S0025579300001182), `literature result`) says: given an algebraic number $\alpha$, a finite set $S$ of primes and $\delta>0$, only finitely many rational numbers $\xi$ whose denominator in lowest terms has all its prime factors in $S$ satisfy $\lvert\alpha-\xi\rvert<H(\xi)^{-1-\delta}$. Take $\alpha=\sqrt d$ and $S=\{2,3\}$. Since $\sqrt d$ is irrational, the finitely many exceptions also lie at positive distance from it, so there is $c_\delta>0$ with $\lvert\sqrt d-\xi\rvert\ge c_\delta H(\xi)^{-1-\delta}$ for all such $\xi$ and all three values of $d$. Hence $\sqrt N-\lvert w\rvert=Q\lvert\sqrt d-\xi\rvert\ge c_\delta3^{-1-\delta}Q^{-\delta}\ge c_\delta3^{-1-\delta}N^{-\delta/2}$ and $\kappa\ge c_\delta3^{-1-\delta}N^{-(1+\delta)/2}$; with $N\le\frac43\cdot3^n$ this gives $\kappa_{\min}(n)\ge c'_\delta3^{-(1+\delta)n/2}$. As $\delta$ is arbitrary, $\frac1n\ln\kappa_{\min}(n)\to-\frac12\ln3$. The proof of Ridout's theorem shows that the exceptions are finite in number but gives no bound on their size, so it gives no way to compute $c_\delta$. The composites of $n$ steps of height one are exactly the rays with $N=2^a3^b$, $a\le2$ and $b\le n$, with $b\le n-1$ when $a\ge1$: the removal argument above takes off one step of norm $3$ for each factor $3$ and leaves a ray of norm $1$, $2$ or $4$; a ray of norm $2$ or $4$ is one more step, and a ray of norm $1$ merges into the last step. Call $w$ admissible for $N$ if $0\le w<\sqrt N$ and $N-w^2=x^2+y^2+z^2$ with $\gcd(w,x,y,z)=1$. Then there is a fixed $K>0$ with $\kappa_{\min}(n)\ge K\cdot3^{-n/2}$ for all $n$ if and only if $\sqrt N-\lfloor\sqrt N\rfloor$ has a positive lower bound $c$ on the non-square $N=2^a3^b$, $a\le2$, for which $\lfloor\sqrt N\rfloor$ is admissible. If it has, then a composite with $\kappa>0$ has either $\lvert w\rvert\le\sqrt N-1$, or $\lvert w\rvert=\lfloor\sqrt N\rfloor$ admissible and $\sqrt N-\lvert w\rvert\ge c$, and $N\le4\cdot3^{n-1}$ gives $\kappa\ge\min(1,c)/\sqrt N\ge\frac{\sqrt3}2\min(1,c)\,3^{-n/2}$. Conversely, if $c_j=\sqrt{N_j}-\lfloor\sqrt{N_j}\rfloor\to0$ along such $N_j=2^{a_j}3^{b_j}$, the admissible representation gives a composite with $\kappa\le2c_j/\sqrt{N_j}$ of $n_j$ steps, where $n_j=b_j$ if $a_j=0$ and $n_j=b_j+1$ otherwise; since $N_j\ge\frac23\cdot3^{n_j}$, $\kappa_{\min}(n_j)\le\sqrt6\,c_j\,3^{-n_j/2}$.

For $M\ge2$, a quaternion whose four coordinates are all $\pm M$ has the common factor $M$, so a ray of height at most $M$ with coprime coordinates has norm at most $P_M=3M^2+(M-1)^2=4M^2-2M+1$, attained by $[M:M:M:M-1]$. Hence $N(q)\le P_M^n$, the prime factors of $N(q)$ lie in $\mathcal S_M$, $d$ takes only finitely many squarefree values, and the same argument gives $\kappa_{\min}(n)\ge c_{M,\delta}P_M^{-(1+\delta)n/2}$. This norm bound is attained: $q_0=M+Mi+Mj+(M-1)k$ has odd norm $P_M\equiv1\pmod M$. For a prime $p$ dividing $P_M$, $\varphi(q_0)$ has rank one and trace $2M\not\equiv0\pmod p$, and a rank-one matrix satisfies $X^2=(\operatorname{tr}X)X$, so $\varphi(q_0)^n\ne0$; thus $q_0^n$ has coprime coordinates and norm $P_M^n$. So for $M\ge2$ the largest norm of a composite of $n$ steps, after common factors are removed, is exactly $P_M^n$ ([`isGreatest_normSq_reduced_product`](lean:D5/S3/Geometry/Rotations/BoundedHeightQuaternionNorm.isGreatest_normSq_reduced_product)). In general, for $n\ge2$ the power $q^n$ of an integer quaternion $q$ has coprime coordinates if and only if $q$ has coprime coordinates and $2\operatorname{Re}q$ is coprime to $N(q)$ ([`primitive_pow_iff`](lean:D5/S3/Geometry/Rotations/BoundedHeightQuaternionNorm.primitive_pow_iff)); for $q_0$ this says that $2M$ is coprime to $P_M=2M(2M-1)+1$. In the other direction, let $Q=Q_M$ be the largest odd number such that every integer quaternion of norm $Q$ with coprime coordinates is a step. The largest odd number not exceeding $(M+1)^2$ has this property: a coordinate $c$ has $c^2\le(M+1)^2$, and $\lvert c\rvert=M+1$ would force the other coordinates to vanish, so the coordinates would not be coprime. Every odd number with the property is the norm of a step, hence at most $P_M$; so $Q_M$ exists and is found by a finite check. For example $Q_3=23$: since $23-4^2=7$ is not a sum of three squares and $5^2>23$, all coordinates have absolute value at most $3$, while the larger odd numbers up to $P_3=31$, namely $25$, $27$, $29$ and $31$, have coprime representations containing a coordinate $4$ or $5$. For a highest prime power $p^e$ dividing $Q$, lift $a^2+b^2\equiv-1$ to modulus $p^e$ (Hensel's lemma; the derivative $2a$ or $2b$ is invertible). Then $\varphi$ is a ring isomorphism from integer quaternions modulo $p^e$ to $2\times2$ matrices over $\mathbb Z/p^e$, with $\det\varphi(q)\equiv N(q)$ and $\varphi(\bar q)$ the adjugate. When $q$ has coprime coordinates and $p^e\mid N(q)$, $\varphi(q)$ is nonzero modulo $p$ and has determinant zero modulo $p^e$, so its image is a free line $\ell_{p^e}(q)\in\mathbb P^1(\mathbb Z/p^e)$, one of $p^{e-1}(p+1)$ points, and the adjugate maps this line to zero. So if $s$ and $s'$ have norm $Q$ and the same point at every $p^e$, every coordinate of $\bar ss'$ is divisible by $Q$, $s'=su$ with $u$ of norm one, and each tuple of points carries at most four rays. By Jacobi's four-square theorem (M. D. Hirschhorn, *Proc. Amer. Math. Soc.* **101**, 436–438, 1987, [10.1090/S0002-9939-1987-0908644-9](https://doi.org/10.1090/S0002-9939-1987-0908644-9), `literature result`) there are $8\sigma(r)$ integer quaternions of odd norm $r$, with $\sigma$ the sum of divisors. By Möbius inversion there are $8\sum_{d^2\mid Q}\mu(d)\sigma(Q/d^2)=8\prod p^{e-1}(p+1)$ quaternions of norm $Q$ with coprime coordinates, that is $4\prod p^{e-1}(p+1)$ rays, so every tuple of points occurs. If $t$ has coprime coordinates and $N(t)=Q^j$, take $s$ with the same points as $t$; as before $t'=\bar st/Q$ is an integer quaternion with coprime coordinates and norm $Q^{j-1}$, and $t=st'$. After $j$ removals the remaining unit merges into the last step. Take $n=2m$ and $w=Q^m-1$. Then $Q^n-w^2=2Q^m-1$ is $1$ or $5$ modulo $8$, so by the three-square theorem it equals some $x^2+y^2+z^2$. Since $Q$ is prime to $w$, $q=w+xi+yj+zk$ has coprime coordinates, and $\kappa(q)=(2Q^m-1)/Q^{2m}<2Q^{-m}$. For $M=1$, $Q_1=3$ and this is the previous claim.

---

## G.8 The CHSH Value Set of Rational Measurement Directions {#sec-appendix-g-rational-chsh}

This section proves a result of [§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2): which rational numbers occur as CHSH readings when each of the four measurement directions ranges over the rational points of the unit sphere in three dimensions, and how far they stay from $2\sqrt2$.

**The value set.** For the seed $\lvert00\rangle+\lvert11\rangle$ and rational measurement directions, the only arithmetic restriction on readings with $\lvert s\rvert<2\sqrt2$ comes from the prime $2$: as $a_i,b_j$ range over the unit vectors in $\mathbb{Q}^3$, $s=a_0\cdot b_0+a_0\cdot b_1+a_1\cdot b_0-a_1\cdot b_1$ takes exactly the rational values with $s^2<8$ and odd denominator in lowest terms (`manual derivation`). The seed has correlations $a_xb_x-a_yb_y+a_zb_z$, which become a dot product when $b_y$ is replaced by $-b_y$. The singlet has $-a\cdot b$ and the same set of readings.

**Necessity.** Write a rational unit vector as $A/m$ with $A$ a primitive integer vector and $A\cdot A=m^2$. Squares are $0$ or $1$ modulo $4$, so exactly one coordinate of $A$ is odd and $m$ is odd (Godsil and Zaks, *Colouring the sphere*, proof of Lemma 1.2, [arXiv:1201.0486](https://arxiv.org/abs/1201.0486) ). Hence $s$ has an odd denominator. From $\lvert b_0+b_1\rvert^2+\lvert b_0-b_1\rvert^2=4$ we get $\lvert s\rvert\le\lvert b_0+b_1\rvert+\lvert b_0-b_1\rvert\le2\sqrt2$, and $8$ is not the square of a rational number, so $s^2<8$. If the four directions are coplanar, take a primitive integer vector $n$ orthogonal to all of them. Modulo $2$, $A/m$ equals the basis vector at its odd coordinate, so $n\cdot A=0$ makes the coordinate of $n$ at that position even. Some coordinate of $n$ is odd, so the four odd coordinates occupy at most two positions. Modulo $2$, each of $a_0+a_1$ and $b_0+b_1$ is then zero or the sum of those two basis vectors, $s\equiv(a_0+a_1)\cdot(b_0+b_1)\equiv0$, and the numerator is even.

**Sufficiency.** Let $s=p/q$ be in lowest terms with $q$ odd and $p^2<8q^2$. If $p$ is even, take $k=0$ and $e=1$. If $p$ is odd, take $m=2n^2+1$, $k=1/m$ and $e=(2n^2+2n\mathrm{i})/m$, with $n$ large enough that $8-4k^2-s^2>0$. In both cases $\lvert e\rvert^2+k^2=1$. In the first case $8-s^2=(2/q)^2\bigl(2q^2-(p/2)^2\bigr)$, and the positive integer in the bracket is $1$, $2$ or $6$ modulo $8$. In the second, $(qm)^2(8-4k^2-s^2)=8q^2m^2-p^2m^2-4q^2$ is $3$ modulo $8$. Neither has the form $4^a(8b+7)$, so each [is a sum of three rational squares](lean:D5/S3/QuadraticForms/LegendreThreeSquares.rational_ternary_iff), and $8-4k^2-s^2=v_1^2+v_2^2+v_3^2$ with rational $v_i$. In the quaternions put $v=v_1\mathrm{i}+v_2\mathrm{j}+v_3\mathrm{k}$ and $G=e+\mathrm{j}$, so that $\lvert G\rvert^2=2-k^2$, and group the four coordinates of $G(s+v)/\lvert G\rvert^2$, in order, into two complex numbers $x$ and $y$. Norms multiply, so $\lvert x\rvert^2+\lvert y\rvert^2=4$. The inner product with $G$ is $s$, that is, $\operatorname{Re}(\bar e x)+\operatorname{Re}y=s$. Let $b_0=(1,0,0)$ and $b_1=\bigl(\tfrac14(\lvert x\rvert^2-\lvert y\rvert^2),\tfrac12\operatorname{Re}(xy),\tfrac12\operatorname{Im}(xy)\bigr)$. Identify $\mathbb{C}\times\mathbb{R}$ with $\mathbb{R}^3$. Then $\lvert b_1\rvert=1$, $\lvert b_0+b_1\rvert=\lvert x\rvert$ and $\lvert b_0-b_1\rvert=\lvert y\rvert$. Two rational vectors of equal length are equal or are exchanged by the reflection along their difference, which is rational. Apply the map taking $(x,0)$ to $b_0+b_1$ to $(e,k)$ to obtain $a_0$, and the map taking $(y,0)$ to $b_0-b_1$ to $(1,0,0)$ to obtain $a_1$. All four directions are rational unit vectors and the reading is $s$.

**The deficit.** For an attained reading $s=p/q$ in lowest terms, $8-s^2=(8q^2-p^2)/q^2$. For odd $p$ the numerator is $7$ modulo $8$, hence at least $7$. For $p=2j$ it is $4(2q^2-j^2)\ge4$, with equality when $j^2-2q^2=-1$. The positive solutions are given by $j+q\sqrt2=(1+\sqrt2)^{2r+1}$: $r=0$ is $s=\pm2$, and $r\ge1$ is the Pell ladder of [§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2).

---

## G.9 The Isometry Criterion for the Pinching Circle and the Equality Case of the CHSH Purity Bound {#sec-appendix-g-circle-law}

This section proves two results of [§39.13.1](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-1): which linear maps obey the circle law of pinching on all states, and which two-qubit states attain the CHSH purity bound. Everything is a `manual derivation` except where a literature result is cited and for the Lean declaration cited in the next paragraph.

**The circle law is an isometry condition.** Let $\mathcal L$ be a real-linear map of the space of Hermitian matrices of order $d$, with inner product $\operatorname{Tr}(XY)$. Put $\mathcal L_\eta=(1-\eta)\,\mathrm{id}+\eta\mathcal L$, $A=2\mathcal L-\mathrm{id}$ and $S_{\mathrm{lin}}(X)=1-\operatorname{Tr}X^2$. The circle law is the identity $S_{\mathrm{lin}}(\mathcal L_\eta(X))-S_{\mathrm{lin}}(X)=\eta(2-\eta)\,(S_{\mathrm{lin}}(\mathcal L(X))-S_{\mathrm{lin}}(X))$. Substitute $\mathcal L=\tfrac12(\mathrm{id}+A)$ and $\mathcal L_\eta=(1-\tfrac\eta2)\,\mathrm{id}+\tfrac\eta2A$ and expand. The coefficients of $\operatorname{Tr}(XA(X))$ on the two sides agree, and the left side minus the right side is exactly $\tfrac12\eta(1-\eta)(\lVert A(X)\rVert^2-\lVert X\rVert^2)$. If $A$ is a Hilbert–Schmidt isometry, the law therefore holds for every Hermitian matrix and every real $\eta$. Conversely, suppose that it holds for all states of rank at most $2$ at some single $\eta\ne0,1$, and put $B(X,Y)=\operatorname{Tr}(A(X)A(Y))-\operatorname{Tr}(XY)$. Then $B(\rho,\rho)=0$ for every such state $\rho$. Taking pure states $p,q$ and $(p+q)/2$ gives $B(p,q)=0$. Pure states span the Hermitian matrices, so $B=0$ and $A$ is an isometry. The formula for the difference and both directions are checked by the Lean kernel ([`circle_law_iff_reflection_isometry`](lean:D5/S3/QuantumChannels/CircleLawIsometry.circle_law_iff_reflection_isometry), `LEAN ✓`).

**Trace-preserving solutions.** If $\mathcal L$ preserves the trace, the adjoint satisfies $A^*(I)=I$, and the isometry property gives $A(I)=AA^*(I)=I$. The trace-preserving solutions are therefore exactly $\mathcal L=\tfrac12(\mathrm{id}+A)$, where $A$ fixes $I$ and acts on traceless Hermitian matrices as an arbitrary orthogonal transformation $R\in O(d^2-1)$. All of them are unital.

**Qubits.** For $d=2$, $R\in O(3)$ acts on Bloch vectors. If $\det R=1$, then $\mathcal L(\rho)=\tfrac12(\rho+U\rho U^*)$ with $U$ unitary, which is always completely positive. If $\det R=-1$, then $-R$ is the rotation of some $V\in\mathrm{SU}(2)$ and $\mathcal L(\rho)=\tfrac12(\rho+V(\operatorname{Tr}(\rho)I-\rho)V^*)$. This is a special case of $\mathcal L(\rho)=\tfrac12\bigl(\rho+V(\tfrac2d\operatorname{Tr}(\rho)I-\rho)V^*\bigr)$ with $V$ unitary in any dimension. Put $\Omega=\sum_ie_i\otimes e_i$ and $v=(I\otimes V)\Omega$. Twice the Choi matrix is $\tfrac2dI+\Omega\Omega^*-vv^*$. Both vectors have squared norm $d$ and their inner product is $\operatorname{Tr}V$, so $\Omega\Omega^*-vv^*$ has rank at most $2$, trace zero, and non-zero eigenvalues $\pm\sqrt{d^2-\lvert\operatorname{Tr}V\rvert^2}$. By Choi's criterion (M.-D. Choi, *Linear Algebra Appl.* **10**, 285–290, 1975, [DOI](https://doi.org/10.1016/0024-3795%2875%2990075-0), `literature result`), $\mathcal L$ is completely positive if and only if $\lvert\operatorname{Tr}V\rvert^2\ge d^2-4/d^2$. For $d=2$ this reads $\lvert\operatorname{Tr}V\rvert^2\ge3$, that is, the Bloch rotation angle of $V$ is at most $60^\circ$. The trace-preserving qubit channels that obey the circle law on all states are exactly the first family together with the members of the second that satisfy this angle condition.

**Higher dimensions.** Let $d\ge2$ and $J(\mathcal L)=\sum_{i,j}E_{ij}\otimes\mathcal L(E_{ij})$. The matrix $J(\mathcal L)-I/d$ is Hermitian and traceless of order $d^2$, and its Hilbert–Schmidt norm is $\tfrac12\lVert\mathrm{id}+R\rVert_{\mathrm{HS}}$. The least eigenvalue of a traceless Hermitian matrix $D$ of order $n$ is at least $-\sqrt{(n-1)/n}\,\lVert D\rVert_{\mathrm{HS}}$. Hence $\mathcal L$ is completely positive whenever $\lVert\mathrm{id}+R\rVert_{\mathrm{HS}}\le2/\sqrt{d^2-1}$. This condition is only sufficient. It shows that near complete depolarization ($R=-\mathrm{id}$) the solutions contain a non-empty open subset of $O(d^2-1)$, of dimension $(d^2-1)(d^2-2)/2$. For $d\ge3$ this exceeds $d^2-1$, so finitely many smooth families, each parametrized by one unitary matrix, cannot exhaust it. Complete positivity of $A$ itself is far more restrictive: then $J(A)\ge0$, $\operatorname{Tr}J(A)=d$ and $\operatorname{Tr}J(A)^2=d^2$ force $J(A)$ to have rank one, so $A(X)=UXU^*$. If $A$ is only required to be positive, it sends pure states to pure states and preserves $\operatorname{Tr}(pq)$, and Wigner's theorem (Gy. P. Gehér, *Phys. Lett. A* **378**, 2054–2057, 2014, [DOI](https://doi.org/10.1016/j.physleta.2014.05.039), `literature result`) gives $A(X)=UXU^*$ or $UX^{\mathsf T}U^*$.

**Testing pure states only.** Let $\mathcal L$ preserve the trace. The circle law on pure states, at some $\eta\ne0,1$, says that $B(p,p)=0$ for every pure state $p$. If $\mathcal L$ is also unital and $d\le3$, the law then holds for all states: here $B(I,\cdot)=0$, so the spectral projections $p_1,\dots,p_d$ of any state satisfy $\sum_{j\ne i}B(p_i,p_j)=0$, and for $d\le3$ this makes every $B(p_i,p_j)$ zero. Neither condition can be dropped. For a fixed unit vector $u$, the channel $\rho\mapsto\tfrac12(\rho+\operatorname{Tr}(\rho)uu^*)$ obeys the law on pure states and violates it on every mixed state (for $\eta\ne0,1$). For $d\ge4$, let $A(I)=I$. For traceless Hermitian $X$, let $A(X)=-X$, except that the block $X_b=\begin{pmatrix}a&b\\c&e\end{pmatrix}$ in rows $3,4$ and columns $1,2$ is replaced by $-(\cos\theta\,X_b+\sin\theta\,K(X_b))$ with $K(X_b)=\begin{pmatrix}\bar e&-\bar c\\-\bar b&\bar a\end{pmatrix}$, and the conjugate block changes accordingly. Since $K^2=\mathrm{id}$, $K$ preserves the norm, and $\operatorname{Re}\operatorname{Tr}(X_b^*K(X_b))=2\operatorname{Re}\det X_b$, we get $\lVert A(X)\rVert^2-\lVert X\rVert^2=4\sin2\theta\,\operatorname{Re}\det X_b$. The $2\times2$ minors of a rank-one matrix vanish, so pure states obey the law. For $0<\theta<\pi/2$ the state $\tfrac12(vv^*+ww^*)$ with $v=(e_1+e_3)/\sqrt2$ and $w=(e_2+e_4)/\sqrt2$ has $\det X_b=1/16$ and violates it. The difference between $\mathcal L=\tfrac12(\mathrm{id}+A)$ and complete depolarization has Hilbert–Schmidt norm $2\sqrt2\sin(\theta/2)$; when this is at most $1/d$, $\mathcal L$ is a unital channel.

**The CHSH purity bound.** Let $\rho$ be a two-qubit state, $\mathbf r,\mathbf s$ the Bloch vectors of its two sides, $T_{ij}=\operatorname{Tr}\rho(\sigma_i\otimes\sigma_j)$, and $\langle\mathcal C\rangle_{\max}$ the largest CHSH reading over all spin-measurement directions. The claim is that $\langle\mathcal C\rangle^2\le8\operatorname{Tr}\rho^2$, and that some choice of directions attains equality if and only if a local unitary carries $\rho$ to $D_\eta(\lvert\Phi^+\rangle\langle\Phi^+\rvert)=(1-\eta)\lvert\Phi^+\rangle\langle\Phi^+\rvert+\eta\operatorname{diag}(\tfrac12,0,0,\tfrac12)$ with $\eta\in[0,1]$, where $\eta$ is uniquely determined by $\rho$. The inequality itself is due to Santos (E. Santos, [arXiv:quant-ph/0301171v5](https://arxiv.org/abs/quant-ph/0301171v5), 2004, Theorem 1, Eq. (11), `literature result`), and the deficit formula below also yields it.

Choose local bases in which $T=\operatorname{diag}(t_1,t_2,t_3)$ with $|t_3|$ smallest and arbitrary signs. The [Horodecki criterion of §13.2](ch13-s02-bell-states.md) gives $\langle\mathcal C\rangle_{\max}^2=4(t_1^2+t_2^2)$. The purity satisfies $4\operatorname{Tr}\rho^2=1+|\mathbf r|^2+|\mathbf s|^2+t_1^2+t_2^2+t_3^2$. The weights $p_\beta=\langle\beta\rvert\rho\lvert\beta\rangle$ of the state on the four Bell states in these bases involve only the $t_i$: $4p_{\Psi^\mp}=1-t_3\mp(t_1+t_2)$ and $4p_{\Phi^\pm}=1+t_3\pm(t_1-t_2)$. Hence $16(p_{\Psi^-}p_{\Psi^+}+p_{\Phi^-}p_{\Phi^+})=2(1+t_3^2-t_1^2-t_2^2)$, and therefore

$$
8\operatorname{Tr}\rho^2-\langle\mathcal C\rangle_{\max}^2=2(|\mathbf r|^2+|\mathbf s|^2)+16\,(p_{\Psi^-}p_{\Psi^+}+p_{\Phi^-}p_{\Phi^+})\ge0 .
$$

If some choice of directions attains equality, so does $\langle\mathcal C\rangle_{\max}$, and every term on the right vanishes. Then $\mathbf r=\mathbf s=0$ and $T$ is diagonal, so the state is diagonal in the Bell basis, and at most two weights are nonzero. The triples $(t_1,t_2,t_3)$ of the four Bell states are the vertices of a regular tetrahedron. A half-turn about a coordinate axis on one side flips the signs of two entries, and permuting the axes cyclically on both sides permutes the three entries cyclically. These local rotations generate the rotation group of the tetrahedron, which carries any two vertices, in order, to any other two. The Bell state with the larger weight can thus be carried to $\Phi^+$ and the other one to $\Phi^-$, and $D_\eta(\lvert\Phi^+\rangle\langle\Phi^+\rvert)$ is precisely their mixture with weights $1-\eta/2$ and $\eta/2$.

Conversely, this mixture has $T=\operatorname{diag}(1-\eta,-(1-\eta),1)$ and $\mathbf r=\mathbf s=0$, so $\langle\mathcal C\rangle_{\max}^2=4\bigl(1+(1-\eta)^2\bigr)=8\operatorname{Tr}\rho^2$. Local unitaries preserve the singular values $1,1-\eta,1-\eta$ of $T$, so $\eta$ is unique.

## G.10 The Pell Staircase of CHSH Maxima under a Bound on Pairwise Relative Height {#sec-appendix-g-pell-staircase}

This section proves the maximum stated in Reading 2 of [§39.12.3](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-3) (`manual derivation`).

**Statement.** An angle $\theta\in[0,\pi]$ has height at most $M$ if $\tan(\theta/2)=t/s$ with coprime integers $s,t\ge0$ and $\max(s,t)\le M$; here $s=0$ means $\theta=\pi$. Its ray is $(s,t)$, also written $[s:t]$. Put $P_0=0$, $P_1=1$, $P_{k+1}=2P_k+P_{k-1}$ and $H_k=P_k+P_{k-1}$. Let $a_0,a_1,b_0,b_1$ be unit vectors in a real inner-product space of dimension at least $2$, let $\theta_{ij}$ be the angle between $a_i$ and $b_j$, and put $S=a_0\cdot b_0+a_0\cdot b_1+a_1\cdot b_0-a_1\cdot b_1$. Only the four angles $\theta_{ij}$ are required to have height at most $M$. If $M\ge3$ and $H_k\le M<H_{k+1}$, then

$$
\lvert S\rvert\le S^*:=\frac{2H_{2k-1}}{P_{2k-1}},\qquad 8-(S^*)^2=\frac{4}{P_{2k-1}^2}.
$$

The value $S=S^*$ occurs exactly when two of the angles $\theta_{00},\theta_{01},\theta_{10},\pi-\theta_{11}$ have ray $(P_k,P_{k-1})$, the other two have ray $(H_k,H_{k-1})$, and $\theta_{11}=\theta_{00}+\theta_{01}+\theta_{10}$. The four vectors are then coplanar, and there are six such tables of angles. The value $-S^*$ occurs exactly for the six complementary tables. For $M=1$ the maximum of $\lvert S\rvert$ is $2$. For $M=2$ it is $12/5$ in dimension at least $3$ and $2$ in the plane.

**Step 1: one inequality carries the geometry.** Let $x,y,z$ be unit vectors, $\alpha$ the angle between $x$ and $y$, and $\beta$ the angle between $y$ and $z$. Write $x=\cos\alpha\,y+\sin\alpha\,x'$ and $z=\cos\beta\,y+\sin\beta\,z'$ with unit vectors $x',z'$ orthogonal to $y$. Then $x\cdot z\ge\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$, so the angle between $x$ and $z$ is at most $\alpha+\beta$ (trivially so if $\alpha+\beta>\pi$). If $\alpha,\beta>0$, $\alpha+\beta<\pi$ and equality holds, then $x'=-z'$ and $x,y,z$ lie in one plane.

Put $\theta_1,\theta_2,\theta_3=\theta_{00},\theta_{01},\theta_{10}$ and $\theta_4=\pi-\theta_{11}$. Taking the supplement interchanges $s$ and $t$, so $\theta_4$ also has height at most $M$. Going from $a_1$ through $b_0$ and $a_0$ to $b_1$ gives $\theta_{11}\le\theta_{10}+\theta_{00}+\theta_{01}$, that is, $\sum_i\theta_i\ge\pi$. This necessary condition holds in every dimension, and the upper bound below uses nothing else about the geometry. It therefore covers all configurations, coplanar or not. With $u_i=\theta_i-\frac\pi4\in[-\frac\pi4,\frac{3\pi}4]$ and $G(u)=1-\cos u+\sin u-u$,

$$
S=\sum_{i=1}^4\cos\bigl(\tfrac\pi4+u_i\bigr),\qquad \sum_iu_i\ge0,\qquad \sqrt2\,(2\sqrt2-S)=\sum_i(1-\cos u_i+\sin u_i)=\sum_iu_i+\sum_iG(u_i).
$$

Conversely, if $\sum_iu_i=0$, place $a_1,b_0,a_0,b_1$ on a circle at the angles $0$, $\theta_3$, $\theta_3+\theta_1$, $\theta_3+\theta_1+\theta_2=\pi-\theta_4$. This realizes the four angles in a plane. If $\sum_iu_i=0$ and all $\theta_i$ lie in $(0,\pi)$, both triangle inequalities used are equalities with sums below $\pi$. So $a_1,b_0,a_0$ are coplanar, and $a_1,a_0,b_1$ are coplanar. Since $a_0$ and $a_1$ are linearly independent, all four vectors lie in one plane. Finally, replacing $a_0,a_1$ by $-a_0,-a_1$ turns every angle into its supplement and $S$ into $-S$, so it suffices to bound $S$ from above.

**Step 2: the two Pell rays.** Let $k\ge2$, $p=P_k$, $q=P_{k-1}$, $r=q/p$, $e_1=(p,q)$ and $e_2=(p+q,p-q)$. The recurrence gives $e_2=(H_k,H_{k-1})$, $P_{k+1}=2p+q$ and $H_{k+1}=3p+q$. Also $r=\frac12$ for $k=2$, $r=\frac25$ for $k=3$, and $r$ becomes $1/(2+r)$ when $k$ increases by one. Hence $r\in[\frac25,\frac12]$ always, and $r\in[\frac25,\frac5{12}]$ for $k\ge3$. Three identities are needed.

- $p^2-2pq-q^2=(-1)^{k-1}$, because the form changes sign under $(p,q)\mapsto(2p+q,p)$ and equals $1$ at $(1,0)$.
- $P_{2k-1}=p^2+q^2$. This is the upper left entry of $A^{k-1}A^{k-1}=A^{2k-2}$ for $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$, whose powers are $A^n=\begin{pmatrix}P_{n+1}&P_n\\P_n&P_{n-1}\end{pmatrix}$ for $n\ge1$.
- $H_n^2-2P_n^2=(-1)^n$, because $(p+q)^2-2p^2=-(p^2-2pq-q^2)$.

For a ray $(s,t)$ with $u=2\arctan(t/s)-\frac\pi4$ we have $\sin u=-(s^2-2st-t^2)/(\sqrt2\,(s^2+t^2))$. Define $\delta\in(0,\frac\pi4)$ by $\sin\delta=1/(\sqrt2\,P_{2k-1})$. The angle of $e_1$ is below $\frac\pi2$, since $q<p$, so the first two identities give $u(e_1)=(-1)^k\delta$. From $(p+iq)\bigl((p+q)+i(p-q)\bigr)=(1+i)(p^2+q^2)$, the half-angles of $e_1$ and $e_2$ add up to $\frac\pi4$, so $u(e_2)=-u(e_1)$. The third identity gives $\cos\delta=H_{2k-1}/(\sqrt2\,P_{2k-1})$. Therefore the choice $e_1,e_1,e_2,e_2$ has $\sum_iu_i=0$ and $S=2\sqrt2\cos\delta=S^*$. All its coordinates are at most $H_k\le M$, so $S^*$ is attained in a plane. The third identity also gives $8-(S^*)^2=4(2P_{2k-1}^2-H_{2k-1}^2)/P_{2k-1}^2=4/P_{2k-1}^2$.

By Step 1, $S\ge S^*$ is equivalent to

$$
C:=\sum_iu_i+\sum_iG(u_i)\le B:=4(1-\cos\delta).
$$

It remains to show that $C\le B$ and $\sum_iu_i\ge0$ force the choice $e_1,e_1,e_2,e_2$. For $k=2$ we have $\sin\delta=1/(5\sqrt2)$, and for $k\ge3$ we have $\sin\delta\le1/(29\sqrt2)$. With $\sin x\ge x-x^3/6$ this gives $\delta<0.1419$ for all $k\ge2$, $\delta<0.0244$ for $k\ge3$, and $\sin\delta>0.9966\,\delta$. Moreover $B\le2\delta^2<0.0403$.

**Step 3: which rays lie near $45^\circ$.** No ray has $u=0$, because $\tan\frac\pi8=\sqrt2-1$ is irrational. Say that a ray has type A if its $u$ has the sign of $u(e_1)$, and type B otherwise. Put $w=e_1+e_2=(P_{k+1},P_k)$. All rays considered have height at most $M<H_{k+1}$.

*The only such ray strictly between $e_1$ and $e_2$ is $w$, and it is available only if $M\ge P_{k+1}$.* The determinant of $e_1,e_2$ is $p(p-q)-q(p+q)=\pm1$, so they form a basis of $\mathbb Z^2$, and a ray strictly between them is $xe_1+ye_2$ with integers $x,y\ge1$. If $(x,y)\ne(1,1)$, its first coordinate is at least $2p+(p+q)=H_{k+1}>M$, so its height exceeds $M$.

*The ray $w$ has type B, and $g=\lvert u(w)\rvert/\delta$ satisfies $\frac16<g<\frac15$.* Step 2 for $k+1$ gives $u(w)=(-1)^{k+1}\gamma$ with $\sin\gamma=1/(\sqrt2\,P_{2k+1})$. Put $\varrho=P_{2k-1}/P_{2k+1}$. From $P_{2k+1}=6P_{2k-1}-P_{2k-3}$ and $P_1=1$, $P_3=5$, induction gives $5P_{2k-3}\le P_{2k-1}\le6P_{2k-3}$, hence $\frac6{35}\le\varrho\le\frac5{29}$. Since $\sin x/x$ decreases, $g\le\sin\gamma/\sin\delta=\varrho<\frac15$. Also $g\ge\sin\gamma/\delta=\varrho\sin\delta/\delta>0.9966\cdot\frac6{35}>\frac16$.

So every type B ray other than $w$ has $\lvert u\rvert\ge\delta$, with equality only for $e_2$, and every type A ray other than $e_1$ has $\lvert u\rvert>\delta$.

*Every type A ray $z=(s,t)\ne e_1$ has $\lvert u(z)\rvert\ge1.8\,\delta$.* Suppose not. The half-angles $\varphi_1$ of $e_1$ and $\varphi$ of $z$ differ by $d=\frac12(\lvert u(z)\rvert-\delta)\in(0,0.4\,\delta)$. Since the determinant of $e_1,z$ is a nonzero integer, $\sin d\ge1/(\lvert e_1\rvert\lvert z\rvert)$. Because $\varphi\le\varphi_1+d$ and $\tan\varphi_1=r\le\frac12$,

$$
\frac{\lvert z\rvert}{\lvert e_1\rvert}=\frac sp\cdot\frac{\cos\varphi_1}{\cos\varphi}\le\frac{s/p}{\cos d-\frac12\sin d},\qquad\text{so}\qquad \sin d\ge\sqrt2\,\sin\delta\cdot\frac ps\,\bigl(\cos d-\tfrac12\sin d\bigr),
$$

where $\lvert e_1\rvert^2=P_{2k-1}=1/(\sqrt2\sin\delta)$ was used. For $k=2$ we have $s\le6=3p$ and $d<0.0568$, so $\sin d\ge\frac{\sqrt2}3\cdot0.969\cdot0.9966\,\delta>0.45\,\delta$. For $k\ge3$ we have $s<H_{k+1}=(3+r)p\le\frac{41}{12}p$ and $d<0.0098$, so $\sin d\ge\frac{12\sqrt2}{41}\cdot0.995\cdot0.9966\,\delta>0.41\,\delta$. Both contradict $\sin d<d<0.4\,\delta$.

**Step 4: the ray $w$ is not used.** Then $\lvert u_i\rvert\ge\delta$ for all $i$. Put

$$
c(u)=1-\cos u+\sin u-\frac{\sin\delta}\delta\,u-(1-\cos\delta),
$$

so that $c(\pm\delta)=0$. On $[-\frac\pi4,\frac\pi4]$ we have $c''=\cos u-\sin u\ge0$, with equality only at $\frac\pi4$. So $c$ is strictly convex there, and $c>0$ for $\delta<\lvert u\rvert\le\frac\pi4$. On $[\frac\pi4,\frac{3\pi}4]$ the function $c$ is concave, $c(\frac\pi4)>0$, and $c(\frac{3\pi}4)>1+\sqrt2-\frac{3\pi}4-\frac B4>0.058-0.011>0$, so $c>0$ there too. Hence

$$
C=\sum_ic(u_i)+\frac{\sin\delta}\delta\sum_iu_i+B\ge B,
$$

with equality only if every $u_i=\pm\delta$ and $\sum_iu_i=0$, that is, for two rays $e_1$ and two rays $e_2$.

**Step 5: the ray $w$ is used $m\ge1$ times.** We show $C>B$. Suppose $C\le B$. Since $G'(u)=\sin u+\cos u-1$ is negative on $[-\frac\pi4,0)$, positive on $(0,\frac\pi2)$ and negative on $(\frac\pi2,\frac{3\pi}4]$, $G\ge0$ grows with $\lvert u\rvert$ on each side of $0$ up to $\frac\pi2$. On $[\frac\pi2,\frac{3\pi}4]$ it is at least $G(\frac{3\pi}4)=1+\sqrt2-\frac{3\pi}4>0.058>B$. Therefore $0\le\sum_iu_i\le B\le2\delta^2$, $\sum_iG(u_i)\le B\le2\delta^2$, and all $u_i<\frac\pi2$. Taylor bounds for sine and cosine give

$$
G(-v)\ge\tfrac{v^2}{2}\ \ (0\le v\le\tfrac\pi4),\qquad G(v)\ge\tfrac{v^2}{2}\left(1-\tfrac{v}{3}-\tfrac{v^2}{12}\right)\ \ (0\le v\le\tfrac\pi2).
$$

With $\delta<0.1419$, a ray with $\lvert u\rvert\ge\kappa\delta$ of either type therefore has $G(u)$ at least $0.475\,\delta^2$, $0.588\,\delta^2$, $1.062\,\delta^2$, $1.473\,\delta^2$ for $\kappa=1$, $1.116$, $1.516$, $1.8$ respectively.

Put $x_i=\lvert u_i\rvert/\delta$ for type B and $x_i=-\lvert u_i\rvert/\delta$ for type A. Then $\lvert\sum_ix_i\rvert\le2\delta<0.284$. By Step 3 each $x_i$ equals $g\in(\frac16,\frac15)$ (the ray $w$), or is at least $1$ (another type B ray), or equals $-1$ (the ray $e_1$), or is at most $-1.8$.

- $m=4$: the sum is $4g>0.66$, impossible.
- $m=3$: the fourth term is at least $1$ or at most $-1$, so the sum is above $1$ or below $-0.4$, impossible.
- $m=2$: if the other two terms have the same sign, the sum is above $2$ or below $-1.6$, impossible. So they are $y\ge1$ and $x\le-1$. If $x=-1$, the sum is at least $2g>0.33$, impossible. So $x\le-1.8$ and $y\ge1.8-0.4-0.284=1.116$. Then $\sum_iG(u_i)\ge(1.473+0.588)\delta^2>2\delta^2$, a contradiction.
- $m=1$ and none or all of the other three rays of type A: the sum is above $3$ or below $-2.8$, impossible.
- $m=1$ and at least one of the other three has $x\le-1.8$: then $\sum_iG(u_i)\ge(1.473+2\cdot0.475)\delta^2>2\delta^2$, a contradiction.
- $m=1$ and exactly one of the other three is $e_1$, the remaining two of type B: the sum is at least $g-1+2>1$, impossible.
- $m=1$ and exactly two of the other three are $e_1$, the last of type B with value $y$: then $y\ge2-0.2-0.284=1.516$, so $\sum_iG(u_i)\ge(2\cdot0.475+1.062)\delta^2=2.012\,\delta^2>2\delta^2$, a contradiction.

So $S\ge S^*$ only for the choice $e_1,e_1,e_2,e_2$ with $\sum_iu_i=0$. By Step 1 the vectors are coplanar and $\theta_{11}=\theta_{00}+\theta_{01}+\theta_{10}$. The two rays $e_1$ can be placed in $\binom{4}{2}=6$ ways.

**Step 6: the size of the deficit.** Since $H_k\le M<H_{k+1}$,

$$
\frac{29}{289}\le\frac{1+r^2}{(3+r)^2}<\frac{P_{2k-1}}{M^2}\le\frac{1+r^2}{(1+r)^2}\le\frac{29}{49},
$$

because on $[\frac25,\frac12]$ the left fraction increases with $r$ and the right one decreases. Hence $(98/29)^2M^{-4}\le8-(S^*)^2<(578/29)^2M^{-4}$. The lower bound is attained at $M=7$.

**Step 7: $M=1$ and $M=2$.** For $M=1$ all cosines are $0$ or $\pm1$, so $S$ is an integer. Since $\sum_iu_i\ge0$ and $G\ge0$, Step 1 gives $S\le2\sqrt2$, so $S\le2$, and equal vectors attain $2$.

For $M=2$ we have $\theta_i\in\{0,\alpha,\frac\pi2,\pi-\alpha,\pi\}$ with $\cos\alpha=\frac35$ and $\frac\pi4<\alpha<\frac\pi3$. If no $\theta_i$ is $0$, then $S\le\frac{12}5$, with equality only if all four equal $\alpha$. If exactly one is $0$, then $3\alpha<\pi$ forces another to be at least $\frac\pi2$, so $S\le1+0+\frac65=\frac{11}5$. If exactly two are $0$, the other two add up to at least $\pi$, their cosines add up to at most $0$, and $S\le2$. If three are $0$, the fourth is $\pi$ and $S=2$. The vectors $a_0=(1,0,0)$, $a_1=(0,1,0)$, $b_0=\frac15(3,3,\sqrt7)$ and $b_1=\frac15(3,-3,\sqrt7)$ attain $\frac{12}5$.

In the plane, going once around $a_0,b_0,a_1,b_1,a_0$ shows that $\pm\theta_{00}\pm\theta_{10}\pm\theta_{11}\pm\theta_{01}$ is a multiple of $2\pi$ for some choice of signs. By the previous paragraph $S>2$ leaves, up to order, only $(\theta_i)=(\alpha,\alpha,\alpha,\alpha)$ and $(0,\frac\pi2,\alpha,\alpha)$. As $\theta_{11}=\pi-\theta_4$, the signed sum is $j\alpha$ plus an odd multiple of $\pi$ in the first case and $j\alpha$ plus an odd multiple of $\frac\pi2$ in the second, with an integer $j$. For $j=0$ this is not a multiple of $2\pi$. For $j\ne0$, $j\alpha$ would be a multiple of $\frac\pi2$, so $(3+4i)^{4\lvert j\rvert}=5^{4\lvert j\rvert}$. But $(3+4i)^2=-7+24i\equiv3+4i\pmod{5}$, so every positive power of $3+4i$ is congruent to $3+4i$ and is not divisible by $5$, a contradiction. So the planar maximum is $2$. The example of equal vectors attains it.

---

## G.11 Rational Projective Six-Designs: At Least Thirteen Lines under Coordinate Sign Symmetry {#sec-appendix-g-rational-six-designs}

This section proves three results of [Section 38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-sixth-moments) (`manual derivation`) and lists all real eleven-line designs with coordinate sign symmetry. It also shows that eleven rational directions never suffice (computer-assisted proof). A design consists of unit directions $x_i\in\mathbb R^3$ and weights $w_i>0$ with $\sum_iw_if(x_i)=\mathbb E f(x)$ for every homogeneous sextic polynomial $f$, where $x$ on the right is uniform on $S^2$.

**A criterion for eleven lines.** Let $K(z)=5z(7z^2-3)/2$. Unit directions $x_1,\dots,x_{11}$ carry a positive-weight design if and only if there are real numbers $\beta_i$ with $K(x_i\cdot x_j)=-\beta_i\beta_j$ for all $i\ne j$. The weights are then unique, $w_i=1/(10+\beta_i^2)$.

The proof uses the ten-dimensional space spanned on $S^2$ by the homogeneous cubic polynomials. Its reproducing kernel is $K(x\cdot y)$, with $K(1)=10$. Take an orthonormal basis $Y_1,\dots,Y_{10}$ and put $B=(\sqrt{w_i}\,Y_k(x_i))$, $G=B^{\mathsf T}B$, so that $G_{ij}=\sqrt{w_iw_j}\,K(x_i\cdot x_j)$. Products of two cubic forms span all sextic forms, so the design condition is exactly $BB^{\mathsf T}=I_{10}$.

If it holds, $G$ is an orthogonal projection of rank ten on an eleven-dimensional space, so $G=I_{11}-vv^{\mathsf T}$ with $\lvert v\rvert=1$. Put $\beta_i=v_i/\sqrt{w_i}$ and compare diagonal and off-diagonal entries. Conversely, define $w_i=1/(10+\beta_i^2)$ and $v_i=\beta_i\sqrt{w_i}$ from the $\beta_i$. Then $G=I_{11}-vv^{\mathsf T}$. The rank of $G$ is at most ten, so $\lvert v\rvert=1$, $G$ is a projection of rank ten, and $BB^{\mathsf T}=I_{10}$. If the same lines had two weight vectors, moving along the line through them until a weight first vanishes would give a design with at most ten lines, contradicting the lower bound in Section 38.18. For the same reason eleven lines that satisfy the criterion are pairwise distinct.

**Rational supports with coordinate sign symmetry.** Suppose the support of a positive-weight design is invariant under sign changes of the individual coordinates and every line has a rational direction vector. Then it contains at least thirteen lines. The thirteen-line design of Section 38.18 attains the bound. The group $T$ contains the half-turns about the coordinate axes, which act on lines as coordinate sign changes, so a $T$-invariant support has the symmetry required here.

**Reduction to cubature on a triangle.** Averaging the weights over the sign group changes neither the support nor the target moments. Record the line $\pm x$ by the point $p=(x_1^2,x_2^2,x_3^2)$ of the triangle $p_i\ge0$, $p_1+p_2+p_3=1$. The orbit of an interior point, a point inside an edge, or a vertex contains $4$, $2$ or $1$ lines. Write $I,E,V$ for the numbers of such points, so the number of lines is $4I+2E+V$. Sextic monomials with an odd exponent vanish on both sides, and the others are exactly the cubic monomials in $p$. The design condition is therefore that a positive cubature be exact on cubic forms in $p$, with target moments

$$
\mathbb E\,p_i^3=\frac17,\qquad \mathbb E\,p_i^2p_j=\frac1{35},\qquad \mathbb E\,p_1p_2p_3=\frac1{105}.
$$

For a rational direction, $p$ is proportional to some $(a^2,b^2,c^2)$ with $a,b,c$ rational, so the ratio of two nonzero coordinates of $p$ is always a rational square. Assume from now on that there are at most twelve lines. The form $p_1p_2p_3$ vanishes on the boundary while its moment is positive, so $1\le I\le3$.

**$I=1$.** Let $p$ be the interior point. Its weight must be $1/(105p_1p_2p_3)$. Write $\{i,j,k\}=\{1,2,3\}$. After the interior point is subtracted, only points on the edge $p_k=0$ can supply the moment of $p_i^2p_j$, which must equal

$$
A_{ij}=\frac{3p_k-p_i}{105\,p_k}.
$$

If there is no point inside this edge, then $A_{ij}=A_{ji}=0$ and $p_i=p_j=3p_k$, but the ratio $3$ is not a rational square. So every edge has a point inside it. Since $2E+V\le8$, either each edge has one point and $V\le2$, or the edges have $2,1,1$ points and $V=0$. In both cases some vertex is absent from the support while each of its two edges contains exactly one point. Let it be the vertex $p_1=1$. The only point inside the edge $p_k=0$ contributes $A_{1j}^2/A_{j1}$ to the moment of $p_1^3$, so

$$
0=\frac17-\frac{p_1^2}{105\,p_2p_3}-\frac{A_{12}^2}{A_{21}}-\frac{A_{13}^2}{A_{31}}
=\frac{4\,\bigl(2p_1^2-3p_1(p_2+p_3)+9p_2^2-24p_2p_3+9p_3^2\bigr)}{105\,(p_2-3p_3)(3p_2-p_3)}.
$$

Substituting $p\propto(a^2,b^2,c^2)$, with $a,b,c$ positive integers without a common factor, gives

$$
2a^4-3a^2(b^2+c^2)+9b^4-24b^2c^2+9c^4=0.
$$

Modulo $3$ this gives $3\mid a$. Modulo $9$ it then gives $3\mid b^2c^2$, and by symmetry we may take $3\mid b$. Modulo $27$ it then gives $9c^4\equiv0$, so $3\mid c$, contradicting the absence of a common factor.

**A linear functional.** For $I\ge2$ take a nonzero linear form $\ell=xp_1+yp_2+zp_3$ that vanishes at two interior points, and put $F(C)=105\,\mathbb E[\ell C]$ for quadratic forms $C$. If $C$ vanishes at all the other nodes, then $\ell C$ vanishes at every node and $F(C)=0$. Hence $F$ is a linear combination of evaluations at the other nodes. Its values are

$$
\begin{aligned}
F(p_1^2)&=15x+3y+3z, & F(p_2^2)&=3x+15y+3z, & F(p_3^2)&=3x+3y+15z,\\
F(p_1p_2)&=3x+3y+z, & F(p_1p_3)&=3x+y+3z, & F(p_2p_3)&=x+3y+3z.
\end{aligned}
$$

The coefficient determinant of the last three is $-28$, so they cannot all vanish.

**$I=2$.** Now $2E+V\le4$ and the other nodes lie on the boundary. Every product $p_ip_j$ with $i\ne j$ vanishes at the vertices, so $E\ge1$.

- All points inside edges lie on one edge, say $p_3=0$. From $F(p_1p_3)=F(p_2p_3)=0$ we get $y=x$ and $z=-4x/3$, with $x\ne0$. Take $x=1$. Then $F(p_1^2)=F(p_2^2)=14$, $F(p_1p_2)=14/3$ and $F(p_3^2)=-14$. The last value is nonzero, so the vertex $p_3=1$ is in the support. Hence $E=1$, and at least one of the vertices $p_1=1$ and $p_2=1$ is absent. Let the edge point be $(r,1-r,0)$ with coefficient $\alpha$. If $p_1=1$ is absent, then $\alpha r^2=14$ and $\alpha r(1-r)=14/3$, so $r/(1-r)=3$. If $p_2=1$ is absent, then $(1-r)/r=3$ in the same way. But $3$ is not a rational square.
- $E=2$ with the two points on different edges, and $V=0$. Let the points be $(0,q_2,q_3)$ and $(r_1,0,r_3)$ with coefficients $\alpha,\beta$. Put $d=x-y$ and $e=x+y$. From $F(p_1p_2)=0$ we get $z=-3e$, and the remaining equations are $\beta r_1^2=6d$, $\alpha q_2^2=-6d$, $\beta r_1r_3=d-7e$, $\alpha q_2q_3=-d-7e$ and $\alpha q_3^2+\beta r_3^2=-42e$. If $d=0$, then $\alpha=\beta=0$, so $e=0$ and $\ell=0$, a contradiction. If $d\ne0$, the first four equations give $\alpha q_3^2+\beta r_3^2=-14e/3$. Comparison with the last gives $e=0$, and then $r_1/r_3=q_2/q_3=6$. But $6$ is not a rational square.

**$I=3$.** Now $E=V=0$. Let $(u,v,w)$ be the third interior point, so $F$ is $\kappa$ times evaluation there. The nonzero determinant gives $\kappa\ne0$, and we rescale $\ell$ so that $\kappa=1$. Put $\sigma=3(x+y+z)$. Then $u^2=\sigma+12x$ and $vw=\sigma-2x$, and similarly for the other coordinates. Hence

$$
u^2+6vw=v^2+6uw=w^2+6uv=7\sigma=3(uv+vw+wu).
$$

The last equality comes from $uv+vw+wu=3\sigma-2(x+y+z)=7\sigma/3$. Subtracting in pairs gives $(u-v)(u+v-6w)=0$ and its cyclic versions. If all three numbers are equal, then $7u^2=9u^2$. If exactly two are equal, say $u=v\ne w$, then $w=5u$ and $31u^2=33u^2$. If all three are distinct, then $v+w=6u$ and $u+w=6v$, and subtraction gives $u=v$. Each case contradicts $u,v,w>0$. This completes the proof.

**Rationality cannot be dropped.** Give the lines $e_1$ and $e_2$ weight $1/10$ each, $e_3$ weight $2/27$, and each of the eight lines $(\sqrt3,0,\pm2)$, $(0,\sqrt3,\pm2)$ and $(\sqrt3,\pm\sqrt3,\pm1)$ weight $49/540$. This is a real eleven-line design invariant under coordinate sign changes. It comes from Reznick's identity (`literature result, not formalized in this book`)

$$
\begin{aligned}
540(X^2+Y^2+Z^2)^3={}&378X^6+378Y^6+280Z^6+\sum_{\pm}(\sqrt3X\pm2Z)^6\\
&+\sum_{\pm}(\sqrt3Y\pm2Z)^6+\sum_{\pm,\pm}(\sqrt3X\pm\sqrt3Y\pm Z)^6.
\end{aligned}
$$

The argument above depends on the coordinate sign symmetry. Under the following two rational symmetries, eleven rational directions still do not suffice (`manual derivation`). **First, arbitrary rational orthogonal axes.** Let $n_1,n_2,n_3$ be mutually orthogonal nonzero rational vectors, let the support be invariant under the three reflections in the planes $n_i^\perp$, and write $c_i=\lvert n_i\rvert^2$. With $p_i=(a\cdot n_i)^2/(c_i\lvert a\rvert^2)$ the reduction to quadrature on the triangle goes through unchanged, except that a rational direction now gives a point $p$ proportional to some $(c_1A^2,c_2B^2,c_3C^2)$ with rational $A,B,C$. Let $4I+2E+V=11$. As before $I\ge1$, so $I=1$ or $2$. If $I=2$, then $E=V=1$. Let the edge point lie on $p_3=0$; the argument above puts the vertex $p_3=1$ in the support, so the vertices $p_1=1$ and $p_2=1$ are both absent, and then $\alpha r^2=\alpha(1-r)^2=14$ while $\alpha r(1-r)=14/3$, a contradiction. If $I=1$ and some edge contains no point, then $p_i=p_j=3p_k$. Otherwise each edge contains one point and $V=1$; let the absent vertices be $p_1=1$ and $p_2=1$. The difference of the bracketed expressions in the two absent-vertex equations is $(p_2-p_1)\bigl(7(p_1+p_2)-21p_3\bigr)$. If the second factor vanishes, substituting back gives $p\propto(x,3-x,1)$ with $7x^2-21x+9=0$, and both roots violate the condition $\max p<3\min p$ needed for points inside the edges; if $p_1=p_2$, then $8p_1^2-27p_1p_3+9p_3^2=0$, and the admissible root gives $p\propto(3,3,8)$. In both cases $c_i/c_k$ and $c_j/c_k$ lie in the same class $d\,\mathbb Q^{\times2}$ with $d=3$ or $6$. The $n_i$ form an orthogonal basis of $\mathbb Q^3$, so $\langle c_1,c_2,c_3\rangle\cong\langle1,1,1\rangle$ and the discriminant $c_1c_2c_3$ is a rational square. This forces $c_k$ to be a rational square, hence $\langle d,d,1\rangle\cong\langle1,1,1\rangle$. Witt cancellation gives $\langle d,d\rangle\cong\langle1,1\rangle$, so $d$ would be a sum of two rational squares, which neither $3$ nor $6$ is. Twelve lines do not suffice under this symmetry either; the proof, which allows any orthogonal frame, is given below after the list of real eleven-line designs. **Second, a rational rotation of order four.** Let a rational orthogonal matrix $R$ be a rotation of order four, let the support be invariant under $R$, and let there be at most twelve lines. Its axis has a rational unit direction, so after a rational reflection we may assume $R(x,y,z)=(-y,x,z)$. For a unit direction put $t=z^2$, $s=1-t$, $x+iy=\sqrt s\,e^{i\varphi}$ and $\zeta=e^{4i\varphi}$. The orbits of lines are the axis (one line), two lines in the plane $z=0$, and four lines otherwise (a ring). Averaging the weights over the group generated by $R$ preserves the support and the target moments. After this only the sextic terms $w^j\bar w^kz^\ell$ with $w=x+iy$ and $j-k=0,\pm4$ remain: the four terms with $j=k$ require $\sum Wt^m=1/(2m+1)$ for $0\le m\le3$, and $w^4z^2$ and $w^4\lvert w\rvert^2$ require $\sum Wts^2\zeta=\sum Ws^3\zeta=0$. Here the sums run over orbits and $W$ is the total weight of an orbit. Without rings the first conditions at $m=1$ and $m=2$ require the weight of the axis to be both $1/3$ and $1/5$, a contradiction; with one ring $\sum Wts^2\zeta\ne0$. With two rings $\zeta_2=-\zeta_1$ and the two values $W_it_is_i^2$ are equal, while $\sum Wts^2=1/3-2/5+1/7=8/105$, so both equal $4/105$. With $u_i=1/s_i$, the condition $\sum Wts=2/15$ gives $u_1+u_2=7/2$. Without the axis, $\sum Wt=1/3$ gives $u_1^2+u_2^2=35/4$ and $u_i=(7\pm\sqrt{21})/4$. One of these is less than $1$, contradicting $s_i<1$, so there is not even a real solution. With the axis there is at most one orbit in the plane, and its total weight is $\lvert W_1s_1^3-W_2s_2^3\rvert$, and the condition that the total weight is one becomes $36P^2-188P+245=0$ with $P=u_1u_2$. The root $P=5/2$ makes some $t_i=0$, so $P=49/18$ and $t_1=4/7$. A rational direction on this ring satisfies $3z^2=4(x^2+y^2)$, so $3$ would be a sum of two rational squares, a contradiction. Three rings already contain twelve lines, so there are no other orbits. In this case the vectors $(W_rt_rs_r^2)$ and $(W_rs_r^3)$ are not proportional, since otherwise the three $t_r$ would be equal, contradicting $\sum Wt^2\ne(\sum Wt)^2$; so the three $\zeta_r$ differ only by signs, and exactly one has the opposite sign to the other two. Let it be the third. Then exactly half of $\sum Ws^2=8/15$ and of $\sum Ws^3=16/35$ comes from it, so $s_3=6/7$ and $W_3=49/135$, and the other two $s_r$ are the roots of $77s^2-90s+18=0$, whose discriminant $2556=36\cdot71$ is not a square. With eleven lines the axis must be present and with twelve it must be absent, so under a rotation of order four neither eleven nor twelve lines suffice. Moreover, under a rotation of order three about any axis there is not even a real eleven-line design, because the orbits of lines are the axis alone or triples, and $11$ is neither $3k$ nor $3k+1$.

**What if the frame of the symmetry is an arbitrary orthogonal frame?** The arguments above need the axes of the sign symmetry to be rational directions. In an arbitrary frame, can a rational eleven-line design appear? A complete list of the real eleven-line designs with this symmetry gives the answer.

::: {.remark #rem-ch38-sign-symmetric-eleven-line-designs title="Eleven-line designs with coordinate sign symmetry, and a closed curve of designs through them (manual derivation)"}
**Manual derivation.** Let $R$ be the eleven-line design above. For a complex number $\zeta$ of modulus $1$ keep the seven lines of $R$ outside the plane $x_1=0$ with their weights. Replace the four lines in this plane by the lines $(0,\cos\theta,\sin\theta)$ for which $z=e^{2i\theta}$ is a root of

$$
z^4+\tfrac27\zeta z^3-\tfrac27z-\zeta=0,
$$

each with weight $4/(47-7\cos6\theta)$. Write $\mathcal D_\zeta$ for the resulting weighted lines.

1. The equation has four distinct roots, all of modulus $1$. Every $\mathcal D_\zeta$ is an eleven-line design, and $\mathcal D_1=R$. For $\zeta,\eta$ of modulus $1$ a rotation carries $\mathcal D_\zeta$ to $\mathcal D_\eta$ if and only if $\operatorname{Re}(\zeta^3)=\operatorname{Re}(\eta^3)$.
2. Up to a permutation of the coordinates, exactly three eleven-line designs have a support that is invariant under sign changes of the individual coordinates: $R$, $\mathcal D_{-1}$, and the image of $R$ under the rotation through $45^\circ$ about $e_3$. So up to rotation there are exactly two, $R$ and $\mathcal D_{-1}$.
3. No rotation makes all eleven lines of any $\mathcal D_\zeta$ rational. So an eleven-line design whose directions are all rational has coordinate sign symmetry in no orthogonal frame.
:::

The design $\mathcal D_{-1}$ can be worked out by hand. With $t=z+z^{-1}=2\cos2\theta$ the equation becomes $t^2-\frac27t-2=0$, so $t=(1\pm3\sqrt{11})/7$. The four lines in the plane are $(0,\sqrt s,\pm\sqrt{1-s})$ with $s=\cos^2\theta=\frac12+\frac t4$. The two with $s=(15+3\sqrt{11})/28$ have weight $\frac4{45}-\frac{4\sqrt{11}}{1485}$ each, and the two with $s=(15-3\sqrt{11})/28$ have weight $\frac4{45}+\frac{4\sqrt{11}}{1485}$ each. The four weights add up to $\frac{16}{45}$, the same as the weights $\frac1{10}+\frac2{27}+2\cdot\frac{49}{540}$ that they replace.

The exchange takes place in one plane. The sextic moments of weighted lines in a plane are determined by the four numbers $\sum wz^m$ with $m=0,1,2,3$, and the four lines of $R$ give $\frac{16}{45}\,(1,0,0,\frac27)$. For each prescribed line of the plane exactly one set of four weighted lines contains it and has the same moments, and on its four lines $z(z^3-\frac27)/(1-\frac27z^3)$ takes one and the same value $\zeta$. Item 2 returns to the triangle above. For $4I+2E+V=11$ the functional $F$ excludes $I=2$, and up to permutation the only interior point must be $\frac17(3,3,1)$ or $\frac1{14}(3,3,8)$.

Item 3 needs only three lines, which every $\mathcal D_\zeta$ contains: $a=(\sqrt3,\sqrt3,1)$, $b=(\sqrt3,\sqrt3,-1)$ and $c=(\sqrt3,-\sqrt3,1)$. Suppose that a rotation turns $\lambda a,\mu b,\nu c$ into nonzero rational vectors. Then $\lambda\mu$ is rational because $a\cdot b=5$, and $\lambda\mu\nu$ is rational because $\det(a,b,c)=-12$. So $\nu$ is rational, and $\lvert c\rvert^2=7$ is a sum of three rational squares. Clearing denominators gives $7d^2=k^2+l^2+m^2$ with four integers without a common factor, which is impossible modulo $8$. [Full proof and recomputation](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch38-structure-theorems/eleven-line-sixth-moment-designs.md)

**Twelve rational lines with the reflections of an orthogonal frame (`manual derivation`).** Let the support of a positive-weight design consist of at most twelve lines with rational directions, and let it be invariant under the three reflections in the planes orthogonal to three mutually orthogonal axes. This is impossible, and the thirteen-line design of Section 38.18 shows that thirteen lines suffice. The axes need not be assumed rational. As before $1\le I\le3$. The orbit of an interior point consists of four rational lines, any three of them linearly independent, and the half-turn about an axis permutes them. So it is $\mu M$ with a rational matrix $M$. Orthogonality makes $\mu^2$ rational and determinant one makes $\mu^3$ rational, so $\mu$ is rational and the axis has a rational direction. We can therefore use the rational $n_i$, $c_i=\lvert n_i\rvert^2$ and $p$ introduced above. The ratio of two nonzero coordinates $p_i,p_j$ always lies in $c_ic_j\mathbb Q^{\times2}$. The $n_i$ form an orthogonal basis of $\mathbb Q^3$, so $\langle c_1,c_2,c_3\rangle\cong\langle1,1,1\rangle$ and $c_1c_2c_3$ is a rational square. If $c_i$ and $c_j$ both lie in $dc_k\mathbb Q^{\times2}$, the Witt cancellation above makes $d$ a sum of two rational squares, so $d\ne3,6$. The exclusion of $I=3$ above does not use rationality. Let $I=2$. If all points inside edges lie on $p_3=0$, the argument above puts the vertex $p_3=1$ in the support. Since $2E+V\le4$, we get $E=1$, and at least one of the vertices $p_1=1$ and $p_2=1$ is absent. If both are absent, then $\alpha r^2=\alpha(1-r)^2=14$ and $\alpha r(1-r)=14/3$, a contradiction. If only $p_1=1$ is absent, then $r/(1-r)=3$, and both interior points have $p_3=\frac37$ because $\ell\propto3p_1+3p_2-4p_3$. Write them as $\frac17(2+e,2-e,3)$. The moments of $p_1^2p_3$, $p_1p_2p_3$ and $p_2^2p_3$ give these two points total weight $\frac{49}{90}$ and give $e$ and $e^2$ the weighted means $0$ and $2$. If $m$ is the weighted mean of $e^3$, the edge point must supply $\frac{14+m}{630}$ to the moment of $p_1^2p_2$ and $\frac{14-m}{630}$ to that of $p_1p_2^2$. The ratio $3$ gives $m=7$. So the two values of $e$ have product $-2$ and sum $\frac72$. They are $4$ and $-\frac12$, contradicting $\lvert e\rvert<2$. The case in which only $p_2=1$ is absent is symmetric. If there are points inside two edges, then $r_1/r_3=q_2/q_3=6$ as above, so $c_1$ and $c_2$ lie in $6c_3\mathbb Q^{\times2}$, which is excluded. Let $I=1$. If some edge contains no point, then $p_i=p_j=3p_k$, so $c_i$ and $c_j$ lie in $3c_k\mathbb Q^{\times2}$, which is also excluded. So every edge has a point inside it, and as before some vertex, say $p_1=1$, is absent while each of its two edges contains exactly one point. Let $p\propto(x,y,z)$. The absent-vertex equation is $2x^2-3x(y+z)+9y^2-24yz+9z^2=0$. The point inside the edge $p_3=0$ has coordinate ratio $A_{12}/A_{21}=(3z-x)/(3z-y)$, which lies in $c_1c_2\mathbb Q^{\times2}$ just as $x/y$ does. So $xy(3z-x)(3z-y)$ is a nonzero rational square, and in the same way so is $xz(3y-x)(3y-z)$. Scale $x,y,z$ to integers without a common factor. The equation gives $3\mid x$ modulo $3$ and then $3\mid yz$ modulo $9$. By symmetry let $3\mid y$, so $3\nmid z$. Now work in the field $\mathbb Q_3$ of $3$-adic numbers, divide by $z$ and write $x=3x'$, $y=3y'$, $z=1$. The equation becomes $2x'^2-3x'y'-x'+9y'^2-8y'+1=0$, so $y'\equiv x'^2+x'-1\pmod3$. Up to a common factor and squares, $(c_1,c_2,c_3)$ is $(x,y,z)$, and since $c_1c_2c_3$ is a square, each $c_i$ is up to squares the product of the other two, which gives $(3y',3x',x'y')$. If $3\nmid x'$, then $y'\equiv x'\equiv\varepsilon$ with $\varepsilon=\pm1$, and the form is $\langle3\varepsilon,3\varepsilon,1\rangle$. It has no nontrivial zero over $\mathbb Q_3$, because a nonzero sum of two squares has even $3$-adic valuation there. But $\langle1,1,1\rangle$ has one, because $-2$ is a square in $\mathbb Q_3$, a contradiction. If $3\mid x'$, then $y'\equiv-1$. The first square is $81x'y'(1-x')(1-y')$ with $y'(1-x')(1-y')\equiv1\pmod3$, so $x'$ is a square in $\mathbb Q_3$. Its valuation is even, hence at least $2$. The second square is $9x'(3y'-x')(9y'-1)$, and the valuations of its factors add up to an odd number, a contradiction. This completes the proof. Rationality cannot be dropped here either, since Reznick's eleven-line design above has this symmetry.

**The rotational symmetry of twelve rational lines (`manual derivation`).** Let the support of a positive-weight design consist of exactly twelve lines with rational directions. At most one rotation other than the identity preserves this set of lines, and it is a half-turn. If the support consists of $a$ pairs of lines exchanged by it, $e$ lines in the plane orthogonal to the axis and $z\in\{0,1\}$ times the axis itself, then $(a,e,z)$ is $(5,2,0)$, $(4,4,0)$ or $(4,3,1)$.

**Preparation.** The support contains four lines of which any three are linearly independent. Otherwise all lines but at most one lie in one plane, and a product $q$ of two linear forms vanishes on the support, whereas $q^2\lvert x\rvert^2$ has a positive mean. So, as in the argument for the axes in the previous paragraph, every rotation that preserves the support is a rational matrix. The rotations permute finitely many lines, hence have finite order, and the order is $1,2,3,4$ or $6$. Let $R$ be one of them, and average the weights over the group generated by $R$, which changes neither the support nor the target moments. Let $E$ be the part of the space of cubic forms that is invariant under $R$ or, when $R$ is a half-turn, possibly the part that changes sign. The product of two forms in $E$ is an $R$-invariant sextic form. Hence the values of an orthonormal basis of $E$ on the orbits, multiplied by the square roots of the total orbit weights, form a matrix with orthonormal rows. So if there are only $N$ orbits on which $E$ is not identically zero, then $\dim E\le N$. In the case of equality the matrix is orthogonal and its columns are orthonormal too. This means that the reproducing kernel of $E$ vanishes between different orbits, and on one orbit it equals the reciprocal of the total weight.

**No rotation of order three.** Let $R$ have order three. An orbit is the axis or a set of three lines, and $12$ is not of the form $3k+1$, so the support consists of four orbits of three lines. Let $\nu$ be a rational vector on the axis and $p\ne0$ a rational vector orthogonal to it. Then $p\times Rp$ is a rational multiple of $\nu$ of length $\frac{\sqrt3}2\lvert p\rvert^2$, so $\lvert\nu\rvert^2\in3\mathbb Q^{\times2}$. By Witt's theorem a rational orthogonal map takes the axis to $(1,1,1)$, and $R$ becomes the cyclic shift of the coordinates or its inverse. Let $\omega$ be a primitive cube root of unity. For a direction $x=(x_1,x_2,x_3)$ put $s=x_1+x_2+x_3$, $\eta=x_1+\omega x_2+\bar\omega x_3$ and $b=\eta\bar\eta$. Then $3\lvert x\rvert^2=s^2+2b$, and $R$ preserves $s$ and $\eta^3$. The invariant cubic forms are spanned by $s^3$, $sb$, $\operatorname{Re}\eta^3$ and $\operatorname{Im}\eta^3$. Their dimension is exactly four, so the kernel vanishes between different orbits. Expanding $\frac13\sum_rK(R^rx\cdot y)$ turns this into

$$
ss'\bigl(2s^2s'^2-3s^2b'-3s'^2b+15bb'\bigr)+7\operatorname{Re}(\eta^3\bar\eta'^3)=0 .
$$

The kernel on a single orbit gives its total weight $W=(s^2+2b)^3/(5F)$ with $F=2s^6-6s^4b+15s^2b^2+7b^3$. The squared cosine of the angle between $x$ and the axis is $s^2/(s^2+2b)$. Its square and its cube have means $\frac15$ and $\frac17$, so the sums over the four orbits are $\sum s^6/F=\frac57$ and $\sum s^4b/F=\frac17$.

Now scale each $x$ to a primitive $2$-adic integer vector and compute in $\mathbb Q_2(\omega)$. Since $3$ is invertible, $s$ and $\eta$ are not both divisible by $2$. Since $2$ remains prime in $\mathbb Z_2[\omega]$, an even $b$ means $2\mid\eta$ and $4\mid b$. So the orbits fall into three classes: class A with $s$ odd and $b$ even, class B with $s$ and $b$ both odd, and class C with $s$ even and $b$ odd.

- There is at most one orbit of class A. For two of them the first term of the relation is $2$ modulo $4$, while the second is divisible by $32$.
- One orbit of class B and two of class C cannot occur together. For one orbit of class B and one of class C, and for two of class C, the first term is divisible by $4$. Write $\eta_i^3\bar\eta_j^3=\rho_{ij}+h_{ij}\sqrt{-3}$ for the three orbits. Then $4\mid\rho_{ij}$ and $h_{ij}\in\mathbb Z_2$, and $\rho_{ij}^2+3h_{ij}^2=(b_ib_j)^3$ is odd, so $h_{ij}$ is odd. Comparing real parts in $(\eta_1^3\bar\eta_2^3)(\eta_2^3\bar\eta_3^3)=b_2^3\,\eta_1^3\bar\eta_3^3$ gives $\rho_{12}\rho_{23}-3h_{12}h_{23}=b_2^3\rho_{13}$. The left side is odd and the right side is even, a contradiction.
- There are exactly two orbits of class B and exactly two of class C. At $\tau=-1$ the polynomial $7\tau^3+15\tau^2-6\tau+2$ has the value $16$ and the derivative $-15$, so by Hensel's lemma it has a root $\tau\in\mathbb Z_2$ with $\tau\equiv-1\pmod8$. Hence $F=(b-\tau s^2)U$ with $U=7b^2+(15+7\tau)bs^2-\frac2\tau s^4$, where $15+7\tau\equiv0$ and $-\frac2\tau\equiv2\pmod8$. The two sums above give $\sum s^4/U=(1-5\tau)/7\equiv2\pmod8$. In class B, $U\equiv1\pmod8$ and the term is $1$ modulo $8$. In class C, $U$ is odd and $16\mid s^4$, so the term is $0$ modulo $8$. In class A, $U\equiv2\pmod4$ and the term is half an odd number. So the number of orbits of class A is even, and by the first item it is zero. The number of class B is $2$ modulo $8$, so it is two, and the remaining two orbits are of class C.

The third item contradicts the second. A rotation of order six has a square of order three, so order six is excluded as well.

**Orbit types of a half-turn.** Let $R$ be a half-turn with unit axis vector $n$. The cubic forms that change sign have dimension six and vanish on the axis. The invariant ones have dimension four and vanish on the plane $n^\perp$. Hence $a+e\ge6$ and $a+z\ge4$, and together with $2a+e+z=12$ only $(6,0,0)$, $(5,1,1)$, $(5,2,0)$, $(4,4,0)$, $(4,3,1)$ and $(3,5,1)$ remain. For unit vectors $x_i$ on the lines of the support put $t_i=(x_i\cdot n)^2$ and $s_i=1-t_i$, and let $\varphi_i$ be the angle of the projection to $n^\perp$.

**Excluding $(6,0,0)$ and $(5,1,1)$.** Here $a+e=6$, and the kernel of the part that changes sign vanishes between the six orbits. For two different orbits this means that their projections are perpendicular or that $u_iu_j+7s_is_j\cos2(\varphi_i-\varphi_j)=0$ with $u_i=1-7t_i$. The second relation says that the nonzero vectors $h_i=(u_i,\sqrt7s_i\cos2\varphi_i,\sqrt7s_i\sin2\varphi_i)$ in $\mathbb R^3$ are orthogonal, so at most three orbits have pairwise non-perpendicular projections. Put each direction of a projection together with the perpendicular direction into one group, with $a_k$ and $b_k$ orbits on its two sides. From $\sum_k\max(a_k,b_k)\le3$ and $\sum_k(a_k+b_k)=6$ we get $a_k=b_k$ and $\sum_ka_k=3$. With one group, three mutually orthogonal vectors $h_i$ would lie in a two-dimensional subspace, which is impossible. With three groups, replacing the orbit on one side of a group by the orbit on the other side again gives three mutually orthogonal vectors. So the vectors $h$ of these two orbits are parallel with opposite directions, and $1/s_k+1/s_k'=\frac73$. Put $r_k=6/s_k-7$ and $r_k'=6/s_k'-7$, so that $r_k'=-r_k$. Since $s_k,s_k'\le1$, this gives $\lvert r_k\rvert\le1$. But the squares of the three first components after normalization add up to $1=\sum_kr_k^2/(r_k^2+7)\le\frac38$, a contradiction. With two groups, let the first have two orbits on each side. The two vectors $h$ of one side span a plane containing $(1,0,0)$, so both orbits of the second group have $u=0$, that is $t=\frac17$, and their projections make an angle of $45^\circ$ with those of the first. A line in the plane $n^\perp$, if there is one, has $t=0$ and belongs to the first group. So the support is invariant under the three reflections in $n^\perp$ and in the planes orthogonal to the two directions of the first group, which the result on orthogonal frames above excludes.

**Excluding $(3,5,1)$.** Here $a+z=4$, and the kernel of the invariant part vanishes between the axis and the three pairs. The axis and a pair give $7t_i=3$, and two pairs give $\cos2(\varphi_i-\varphi_j)=-\frac12$. Take a rational vector $\nu$ on the axis, put $N=\lvert\nu\rvert^2$, and write the rational directions as $p_i+\lambda_i\nu$ with $p_i\perp\nu$. The projections $p_i,p_j$ make an angle of $60^\circ$ or $120^\circ$, so $\lvert p_i\rvert\lvert p_j\rvert=2\lvert p_i\cdot p_j\rvert$ is rational. Since $p_i\times p_j$ is a rational multiple of $\nu$ of length $\frac{\sqrt3}2\lvert p_i\rvert\lvert p_j\rvert$, we get $N\in3\mathbb Q^{\times2}$. From $t_i/s_i=\frac34$ it follows that $\lvert p_i\rvert^2=\frac43\lambda_i^2N$ is a rational square. So the sum of three rational squares $\lvert p_i+\lambda_i\nu\rvert^2=\frac74\lvert p_i\rvert^2$ equals $7$ times a nonzero square, a contradiction modulo $8$.

**Conclusion.** Orders four, three and six are excluded, so every rotation other than the identity is a half-turn. If there are two, their product is a half-turn as well, so their axes are perpendicular and the support is invariant under the three reflections of an orthogonal frame, which is also excluded. This completes the proof.

**Eleven rational directions do not suffice; twelve is undecided.** With or without symmetry, eleven rational directions cannot carry a positive-weight design (a computer-assisted proof, not a formal verification). The obstruction is at the prime $2$, so the same holds for directions over any real field that embeds in the field $\mathbb Q_2$ of $2$-adic numbers; the $\sqrt3$ in Reznick's design does not lie in $\mathbb Q_2$. Let $a_i$ be direction vectors, $n_i=\lvert a_i\rvert^2$, $m_{ij}=a_i\cdot a_j$ and $\Phi_{ij}=m_{ij}(7m_{ij}^2-3n_in_j)$. By the criterion at the start of this section $\Phi_{ij}=-\frac25\gamma_i\gamma_j$ for $i\ne j$, with $\gamma_i=\beta_in_i^{3/2}$, so any four different lines satisfy $\Phi_{ij}\Phi_{lk}=\Phi_{ik}\Phi_{lj}$. No eleven different lines over $\mathbb Q_2$ satisfy all these equations. Scale each $a_i$ to a primitive $2$-adic integer vector. On such vectors $x^2+y^2+z^2$ is not divisible by $4$, so reflections preserve the set of these vectors, and some reflection takes any one of them to any other of equal norm. Up to a permutation of the coordinates, one line can therefore be put in one of seven standard positions: $(1,0,0)$, $(1,2,0)$, $(1,1,1)$, $(1,1,0)$, $(1,1,2)$, $(1,3,0)$, $(1,3,2)$. Modulo $2$ the lines fall into seven classes, each with a coordinate chart $\mathbb Z_2^2$. In the charts $\Phi_{ij}\Phi_{lk}-\Phi_{ik}\Phi_{lj}$ is a polynomial with integer coefficients that vanishes when lines $i,l$ of one class coincide, and likewise for lines $j,k$. It is therefore divisible by the common power of $2$ in its coefficients, and also by the powers of $2$ that measure the distances within these two pairs. After these factors are removed, its value modulo $2^r$ depends only on the points and on the directions of these pairs modulo $2^r$. Digits of a direction that are not yet fixed are left arbitrary, so lines arbitrarily close to each other are covered, and what remains is a finite search digit by digit. With $r\le4$ it shows that no class contains six of the lines (one class is subdivided modulo $4$; $107$ searches in all), and that eleven lines with at most five in each class do not exist ($1675$ distributions up to coordinate permutations, $2195$ searches). Two programs that share no code, both built on this reduction, complete all cases; the programs are not in the book repository. So the least number of rational directions is twelve or thirteen. Whether twelve can carry a positive-weight design is undecided in general. The search above does not carry over to twelve lines. There the $\gamma_i$ in $\Phi_{ij}=-\frac25\gamma_i\cdot\gamma_j$ are vectors in a plane. The corresponding necessary condition is only that the $3\times3$ minors of $\Phi$ with disjoint row and column indices vanish; the argument no longer gives $\Phi_{ij}\Phi_{lk}=\Phi_{ik}\Phi_{lj}$, and this relation fails on real twelve-line designs found numerically (`NUM`). By the result on rotational symmetry above, if such a design exists, at most one rotation other than the identity preserves it, and that rotation is a half-turn. Two cases remain undecided (`OPEN`): no rotational symmetry, and a single half-turn with $(a,e,z)$ equal to $(5,2,0)$, $(4,4,0)$ or $(4,3,1)$. For eleven lines, part of the restriction needs no computer: a rational eleven-line design, if there were one, would have at most one rotational symmetry other than the identity, and that one would be a half-turn (`manual derivation`). Rotations that preserve it are rational matrices, so their orders can only be $1,2,3,4,6$ (see the proof cited above). Orders three and four were excluded earlier, and a rotation of order six has a square of order three, so it is excluded too. The product of two different half-turns would again have to be a half-turn, so their axes would be perpendicular, and together they would give coordinate sign symmetry in some frame, contradicting item 3. There are $2017$ lines with integer coordinates of absolute value at most $8$, and no eleven of them carry a design (`NUM`, exact finite search).

**The design $R$ is not isolated.** The closed curve $\mathcal D_\zeta$ is one-dimensional. Near $R$, the positive-weight real eleven-line designs with numbered lines form a smooth two-dimensional family modulo rotations (`manual derivation`). Numerical work of Elzenaar and Waldron (2025, Section 6.1) had already indicated infinitely many eleven-line designs. Up to rotation, every design close enough to $R$ that has four coplanar lines lies on $\mathcal D_\zeta$ or on the closed curve obtained by exchanging the first two coordinates. Every one with a nontrivial rotational symmetry lies on one of these two curves or on one of two further smooth curves (`manual derivation`, see the proof linked above). All other designs near $R$ have neither four coplanar lines nor a nontrivial rotational symmetry, and the symmetry arguments above say nothing about them. But eleven rational directions never suffice (see the previous paragraph), so this family contains no design whose eleven directions are all rational.

Why do four coplanar lines occur only on these two curves? Four lines that are not coplanar stay so under small moves, so the first question is which planes contain four lines of $R$. Only $x_1=0$ and $x_2=0$ do, and this can be checked by hand. Divide the first two coordinates by $\sqrt3$. Coplanar lines stay coplanar, and the eleven lines become $(1,0,0)$, $(0,1,0)$, $(0,0,1)$, $(1,0,\pm2)$, $(0,1,\pm2)$ and $(1,\pm1,\pm1)$. The planes through $(0,0,1)$ are checked one by one. Every other plane has the form $x_3=px_1+qx_2$. It contains exactly one line for each of the conditions $p\in\{0,\pm2\}$, $q\in\{0,\pm2\}$, $p+q=\pm1$, $p-q=\pm1$ that holds, and no other line. If the first two hold, $p\pm q$ are both even and the last two fail. So such a plane contains at most three lines. For each of $x_1=0$ and $x_2=0$, the condition that the four lines stay coplanar cuts a single smooth curve out of the two-dimensional family near $R$, and this is the part near $R$ of the corresponding closed curve (see the proof linked above).

Here is the proof for the two-dimensional family. Give the $i$-th line a direction vector $a_i\in\mathbb R^3$ and a coefficient $\lambda_i>0$, and write the design condition as $\sum_i\lambda_i(a_i\cdot y)^6=\lvert y\rvert^6$, with weights $\lambda_i\lvert a_i\rvert^6/7$. These are $28$ equations in $44$ unknowns. The image of the differential of the left side in $(a_i,\lambda_i)$ is spanned by all $(a_i\cdot y)^6$ and $(a_i\cdot y)^5(b\cdot y)$ with $b\in\mathbb R^3$. Every linear functional on sextic forms is given by a sextic form $\Phi$. It sends $(a\cdot y)^6$ to $\Phi(a)$ and $(a\cdot y)^5(b\cdot y)$ to $b\cdot\nabla\Phi(a)/6$. It therefore suffices to show that $\Phi=0$ whenever $\Phi$ and $\nabla\Phi$ vanish on all eleven lines.

The eleven lines are invariant under coordinate sign changes, so each part of $\Phi$ of fixed parity in the individual variables satisfies the same conditions, and the parts can be treated separately. Put $p_i=x_i^2$. The eight lines other than the coordinate axes give the points $P=(3,0,4)$, $P'=(0,3,4)$ and $D=(3,3,1)$.

- $\Phi=x_1x_2\,g(p)$ with $g$ a quadratic form. Both $g$ and $\nabla g$ vanish at $D$. At $e_1$, $e_2$ and $P$ exactly one of $x_1,x_2$ is zero, so $\nabla\Phi=0$ gives $g=0$ there. Hence $g$ vanishes identically on the lines $De_1$, $De_2$ and $DP$. These three lines are distinct, so $g=0$.
- $\Phi=x_1x_3\,g(p)$. Restricted to $p_2=0$, $g$ has a double zero at $P$ and also vanishes at $e_1$ and $e_3$, so it vanishes identically there and $g=p_2\ell$ with $\ell$ a linear form. At $D$ this gives $\nabla\ell=0$, so $\ell=0$. Exchanging the first two coordinates gives the case $x_2x_3\,g(p)$.
- $\Phi=h(p)$ with $h$ a cubic form. Restricted to $p_2=0$, $h$ has a double zero at $P$ and also vanishes at $e_1$ and $e_3$, so it vanishes identically there. In the same way $h$ vanishes identically on $p_1=0$. Hence $h=p_1p_2\ell$, and the conditions at $D$ give $\ell=0$.

The differential is therefore surjective. By the implicit function theorem the nearby solutions form a smooth manifold of dimension $44-28=16$, and the weights stay positive. The rescalings $(a_i,\lambda_i)\mapsto(ta_i,t^{-6}\lambda_i)$ of the individual lines account for $11$ dimensions and rotations for $3$. Their tangent vectors are linearly independent together, because the $\lambda_i$ components first force the rescaling part to vanish, and since the $a_i$ span $\mathbb R^3$ the infinitesimal rotation then vanishes too. The rotation group is compact, and the only rotation that preserves each of the eleven lines is the identity. Dividing out both leaves a smooth family of dimension $16-14=2$. This completes the proof.

References: Reznick, B. 1992. “Sums of Even Powers of Real Linear Forms.” *Memoirs of the American Mathematical Society* 96 (463). [doi:10.1090/memo/0463](https://doi.org/10.1090/memo/0463). The identity and weights are quoted from Cheng, Z., and D. Yu. 2026. “Positive Cubature on $S^2$: Low-Degree Rigidity and Uniform Bounds.” Equations (4.1) and (4.2) and Proposition 4.3, [arXiv:2609.40210](https://arxiv.org/abs/2609.40210). Elzenaar, A., and S. Waldron. 2025. “Putatively Optimal Projective Spherical Designs with Little Apparent Symmetry.” *Journal of Combinatorial Designs* 33: 222–234. [doi:10.1002/jcd.21979](https://doi.org/10.1002/jcd.21979). Section numbers refer to version 1 of [arXiv:2405.19353](https://arxiv.org/abs/2405.19353), whose Section 6.2 also gives exact coefficients for the design of Section 38.18 with a pole and two rings.

## G.12 Fidelity Thresholds for Certifying Volume-Law Entanglement {#sec-appendix-g-fidelity-thresholds}

This section proves the two fidelity thresholds used in [Section 39.17](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md) (`manual derivation`). Logarithms are to base $2$. Split $N$ qubits into $A$ with $aN$ qubits and $B$ with $(1-a)N$, where $0<a<1$ and $aN$ is an integer, and put $m=\min(a,1-a)$. The pure target $\Psi$ satisfies $S(\Psi_A)\ge c_0N$ with $c_0>0$, so $c_0\le m$. The actual state $\rho$ satisfies $\langle\Psi\rvert\rho\lvert\Psi\rangle\ge1-\varepsilon$ with $0\le\varepsilon<1$. Fix $a,c_0,\varepsilon$. An entanglement quantity is said to have a guaranteed linear lower bound if there are $\kappa>0$ and $N_0$ such that, for $N\ge N_0$, it is at least $\kappa N$ for all such $\Psi$ and $\rho$.

**Result.** The coherent information $I_c(A\rangle B)=S(\rho_B)-S(\rho_{AB})$ has a guaranteed linear lower bound if and only if $\varepsilon<c_0/(a+m)$. The two-way distillable entanglement $E_D$ has one if and only if $\varepsilon<c_0/m$, and the same holds for the entanglement of formation $E_F$. Since $a+m\le1$ and $m\le1/2$, for every cut $\varepsilon<c_0$ suffices for the first and $\varepsilon<2c_0$ for the second. For $a=1/2$ these two numbers are the exact thresholds.

**Grouping the Schmidt coefficients.** Write $\Psi=\sum_i\sqrt{\lambda_i}\,\lvert ii\rangle$ with at most $2^{mN}$ nonzero terms, and let $N\ge2$. Put $i$ into group $s$, $0\le s<2N^3$, if $2^{-(s+1)/N^2}<\lambda_i\le2^{-s/N^2}$. The remaining indices, with $\lambda_i\le2^{-2N}$, form the tail group. For a nonempty group let $P_s$ be the sum of its $\lambda_i$, let $\Psi_s=P_s^{-1/2}\sum_{i\in s}\sqrt{\lambda_i}\,\lvert ii\rangle$, and let $y_s=\log(P_s/\max_{i\in s}\lambda_i)$, except that $y_s=0$ for the tail group. Then $0\le y_s\le mN$. Within group $s$ the entropy of $\lambda_i/P_s$ is at most $y_s+N^{-2}$, the tail group has total weight at most $2^{-3N/2}$, and there are at most $2N^3+1$ groups. Hence

$$
\bar y:=\sum_sP_sy_s\ \ge\ S(\Psi_A)-3\log N-2 .
$$

Let $p_s=\langle\Psi_s\rvert\rho\lvert\Psi_s\rangle$, so that $\sum_sp_s\le1$. From $\lvert\langle\Psi_s\rvert\rho\lvert\Psi_t\rangle\rvert\le\sqrt{p_sp_t}$ we get

$$
\sqrt{1-\varepsilon}\ \le\ \sum_s\sqrt{P_sp_s}.\qquad(1)
$$

**Lower bound for the coherent information.** If $T>0$ and $\operatorname{Tr}_AT\le I_B$, then $I_c(A\rangle B)\ge\operatorname{Tr}\rho\log T$. By continuity we may assume $\rho_B>0$. With $K=\log(I\otimes\rho_B)+\log T$, the Gibbs variational principle gives $I_c-\operatorname{Tr}\rho\log T=-S(\rho)-\operatorname{Tr}\rho K\ge-\log\operatorname{Tr}2^K$, and the Golden–Thompson inequality gives $\operatorname{Tr}2^K\le\operatorname{Tr}(I\otimes\rho_B)T\le1$. Now take

$$
T=\tfrac12\Bigl(\sum_s2^{y_s}\lvert\Psi_s\rangle\langle\Psi_s\rvert+2^{-aN}\bigl(I-\sum_s\lvert\Psi_s\rangle\langle\Psi_s\rvert\bigr)\Bigr).
$$

The operator $2^{y_s}\operatorname{Tr}_A\lvert\Psi_s\rangle\langle\Psi_s\rvert$ is diagonal with entries at most $1$, and different groups have orthogonal supports. The partial trace of the second term is also at most $I_B$. So $\operatorname{Tr}_AT\le I_B$, and therefore

$$
I_c(A\rangle B)\ \ge\ \sum_sp_s(y_s+aN)-aN-1 .
$$

Applying the Cauchy–Schwarz inequality to (1) gives $1-\varepsilon\le h\sum_sp_s(y_s+aN)$ with $h=\sum_sP_s/(y_s+aN)$. On $[0,mN]$ the function $1/(y+aN)$ lies below its chord, so $h\le\bigl((a+m)N-\bar y\bigr)/\bigl(a(a+m)N^2\bigr)$. Inserting $\bar y\ge c_0N-O(\log N)$ yields

$$
I_c(A\rangle B)\ \ge\ \frac{a\,\bigl(c_0-(a+m)\varepsilon\bigr)}{a+m-c_0}\,N-O(\log N).
$$

**The threshold for the coherent information cannot be raised.** Put $q=c_0/m$ and $w=a+m-c_0$. Take $\Psi=\sqrt{1-q}\,\lvert00\rangle+\sqrt q\,\lvert\Phi\rangle$, where $\Phi$ is a maximally entangled state of dimension $2^{mN}-1$ orthogonal to $\lvert00\rangle$ on both sides; for $q=1$ let $\Phi$ have the full dimension $2^{mN}$. For large $N$ we have $S(\Psi_A)\ge c_0N$. Let

$$
\rho=\lvert\varphi\rangle\langle\varphi\rvert+\mu\,2^{-N}I,\quad
\varphi=\sqrt{p_0}\,\lvert00\rangle+\sqrt{p_1}\,\lvert\Phi\rangle,\quad
p_0=\frac{(1-q)(a+m)}w,\quad p_1=\frac{qa^2}{(a+m)w},\quad \mu=\frac{mp_1}a .
$$

A direct computation gives $p_0+p_1+\mu=1$ and $\langle\Psi\rvert\rho\lvert\Psi\rangle\ge\bigl(\sqrt{(1-q)p_0}+\sqrt{qp_1}\bigr)^2=1-c_0/(a+m)$. The upper bound on the entropy of a mixture gives $S(\rho_B)\le2+p_1mN+\mu(1-a)N$, and concavity gives $S(\rho_{AB})\ge\mu N$, so $I_c\le2+(p_1m-\mu a)N=2$. At $\varepsilon=c_0/(a+m)$ there is no longer a linear lower bound. For larger $\varepsilon$, mix in $2^{-N}I$ with a further weight $t>0$ that keeps the fidelity at least $1-\varepsilon$. Since $I_c$ is convex in the state and equals $-aN$ on $2^{-N}I$, we get $I_c\le2-taN$, which tends to minus infinity linearly in $N$.

**Lower bound for the distillable entanglement.** Both sides measure the group label and compare, discarding disagreements and the tail group. Let $w_s$ be the probability that both obtain $s$, $\sigma_s$ the remaining state, $D_s$ the size of the group, $\Phi_s$ the maximally entangled state on it, and $f_s=\langle\Phi_s\rvert\sigma_s\lvert\Phi_s\rangle$. Coefficients within a group have ratio below $2^{1/N^2}$, so $\lvert\langle\Phi_s\vert\Psi_s\rangle\rvert^2\ge2^{-1/(2N^2)}$, the two states are within trace distance $0.6/N$, and $w_sf_s\ge p_s-0.6\,w_s/N$. Moreover $\log D_s\ge y_s$.

Discard the groups with $D_s<N^2$, which contribute at most $2\log N$ to $\sum_sp_sy_s$. For the others, both sides apply a shared random $U\otimes\bar U$. This turns $\sigma_s$ into $\alpha\Phi_s+(1-\alpha)D_s^{-2}I$ with the same $f_s$, and $\alpha\ge f_s-1/(D_s^2-1)$. If $\alpha<0$, then $f_s<D_s^{-2}$ and discarding the group loses only $O(1)$. If $\alpha\ge0$, divide the basis vectors into $N$ blocks of $d=\lfloor D_s/N\rfloor$ each. Both sides measure the block label and compare, discarding disagreements and leftover vectors. Each block label retains a maximally entangled state of weight $\alpha d/D_s$ and noise of weight $(1-\alpha)d^2/D_s^2$, so the weighted sum of the coherent informations of the blocks is at least

$$
\alpha\frac{Nd}{D_s}\log d-(1-\alpha)\frac{Nd^2}{D_s^2}\log d-1\ \ge\ f_s\log D_s-O(\log N).
$$

Here we used $Nd/D_s\ge1-N/D_s$, $Nd^2/D_s^2\le1/N$ and $D_s\ge N^2$. Comparing block labels reduces the weight of the noise to about $1/N$ at a cost of only $O(\log N)$. Applying the hashing inequality $E_D\ge I_c$ (Devetak and Winter 2005, `Literature result, not formalized in this book`) to the state that carries the group and block labels gives

$$
E_D(\rho)\ \ge\ \sum_sp_sy_s-O(\log N).
$$

Let $\bar q=\bar y/(mN)$ and $r=\sum_sp_sy_s/(mN)$. Split every term of (1) in the proportions $y_s/(mN)$ and $1-y_s/(mN)$ and apply the Cauchy–Schwarz inequality to each part. This gives $\sqrt{1-\varepsilon}\le\sqrt{\bar qr}+\sqrt{(1-\bar q)(1-r)}$. Hence, when $\bar q>\varepsilon$,

$$
r\ \ge\ \Bigl(\sqrt{\bar q(1-\varepsilon)}-\sqrt{(1-\bar q)\varepsilon}\Bigr)^2 .
$$

The right-hand side is positive and non-decreasing in $\bar q$. If $\varepsilon<c_0/m$, fix $q'$ with $\varepsilon<q'<c_0/m$. For large $N$ we have $\bar q\ge q'$, so $r$ has a positive lower bound independent of $N$ and $E_D$ has a linear lower bound. Since $E_F\ge E_D$, so does $E_F$.

**The threshold for the distillable entanglement cannot be raised.** If $\varepsilon\ge c_0/m$, then $q<1$ because $\varepsilon<1$. For the target $\Psi$ above, the product state $\lvert00\rangle$ has fidelity $1-q\ge1-\varepsilon$, while $E_D=E_F=0$. This completes the proof.

When the target is maximally entangled ($c_0=m$), the problem reduces to isotropic states. Bounds on their entanglement of formation are given in Rains 1999, Lemma 1, and the exact value in Terhal and Vollbrecht 2000, Theorem 1 (`Literature result, not formalized in this book`).

References: Devetak, I., and A. Winter. 2005. “Distillation of Secret Key and Entanglement from Quantum States.” *Proceedings of the Royal Society A* 461: 207–235. [doi:10.1098/rspa.2004.1372](https://doi.org/10.1098/rspa.2004.1372); used here are Theorems 10 and 15 of [arXiv:quant-ph/0306078](https://arxiv.org/abs/quant-ph/0306078). Rains, E. M. 1999. “Rigorous Treatment of Distillable Entanglement.” *Physical Review A* 60: 173–178. [doi:10.1103/PhysRevA.60.173](https://doi.org/10.1103/PhysRevA.60.173). Terhal, B. M., and K. G. H. Vollbrecht. 2000. “Entanglement of Formation for Isotropic States.” *Physical Review Letters* 85: 2625–2628. [doi:10.1103/PhysRevLett.85.2625](https://doi.org/10.1103/PhysRevLett.85.2625).

## G.13 The Center of Scale Inversion and the Circle-Mode Weights It Selects {#sec-appendix-g-scale-inversion}

This section proves the statements of [Section 39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md) on the center of inversion (`manual derivation`). Let $w_n=w_{-n}\in\mathbb C$ with $\sum_n\lvert w_n\rvert e^{-\pi tn^2}<\infty$ for every $t>0$. Write $\Theta_w(t)=\sum_nw_ne^{-\pi tn^2}$, take $\lambda>0$ and $\varepsilon=\pm1$, and consider the condition

$$
\Theta_w(t)=\varepsilon(\lambda t)^{-1/2}\,\Theta_w\!\left(\frac1{\lambda^2t}\right)\qquad(t>0).
$$

Evenness cannot be dropped, because $\Theta_w$ vanishes identically for an odd sequence.

**Classification.** If $\lambda$ is not an integer, then $w=0$. If $\lambda=N$ is a positive integer, the condition holds if and only if $w$ has period $N$ and

$$
w_j=\frac{\varepsilon}{\sqrt N}\sum_{k\bmod N}w_k\cos\frac{2\pi jk}N\qquad(j\in\mathbb Z).
$$

The complex dimension of the solution space is $\lfloor N/4\rfloor+1$ for $\varepsilon=1$ and $\lfloor(N+2)/4\rfloor$ for $\varepsilon=-1$.

**Shifting by one period.** Put

$$
U(t,x)=\frac{\varepsilon}{\sqrt{\lambda t}}\sum_nw_ne^{-\pi(x-n/\lambda)^2/t},\qquad
V(t,x)=\sum_nw_ne^{-\pi tn^2}\cos(2\pi nx).
$$

On any compact set with $\operatorname{Re}t>0$ and $x\in\mathbb C$, the $n$-th term of either series is at most $C\lvert w_n\rvert e^{-\pi\delta n^2}$, where $C,\delta>0$ depend only on the compact set and $\lambda$. Both functions are therefore holomorphic, may be differentiated term by term, and satisfy $\partial_x^2u=4\pi\partial_tu$. The condition says $U(t,0)=V(t,0)$. Successive $t$-derivatives make all even spatial derivatives at $x=0$ equal, the odd ones vanish because $w$ is even, and both functions are entire in $x$, so $U=V$. Since $V$ has period one in $x$, $U(t,x+1)=U(t,x)$.

Multiply both sides by $\varepsilon\sqrt{\lambda t}$ and let $t\downarrow0$. For $t\le1$ each term is at most its absolute value at $t=1$, so the limit may be taken term by term. The left side keeps only the term with $n=\lambda(x+1)$, the right side only the term with $n=\lambda x$. Take $x=j/\lambda$, so that the right side is $w_j$. If $\lambda$ is not an integer, neither is $j+\lambda$, the left side is zero, and every $w_j=0$. If $\lambda=N$, the result is $w_{j+N}=w_j$.

**The criterion for periodic weights.** Let $w$ be even with period $N$ and write $\widehat w_m=\sum_{k\bmod N}w_k\cos(2\pi mk/N)$. Poisson summation over each residue class modulo $N$ gives

$$
\Theta_w(t)=\frac1{N\sqrt t}\sum_m\widehat w_m\,e^{-\pi m^2/(N^2t)}.
$$

With $s=1/(N^2t)$ the condition becomes $\sum_mc_me^{-\pi m^2s}=0$ for all $s>0$, where $c_m=N^{-1/2}\widehat w_m-\varepsilon w_m$ is a bounded even sequence. If $c$ is not zero, take a nonzero $c_m$ with $\lvert m\rvert$ least, multiply by $e^{\pi m^2s}$ and let $s\to\infty$ to reach a contradiction. The condition is therefore equivalent to $c_m=0$ for all $m$, which is the equation in the classification.

**Dimensions.** The even sequences of period $N$ form a space of dimension $\lfloor N/2\rfloor+1$. On it the map $F:w\mapsto N^{-1/2}\widehat w$ satisfies $F^2=1$, and its trace is $N^{-1/2}\operatorname{Re}\sum_{j\bmod N}e^{2\pi ij^2/N}$. By the values of the Gauss sum this trace is $1,1,0,0$ for $N\equiv0,1,2,3\pmod4$ respectively. The sum and the difference of the dimensions of the two eigenspaces are thus known, which gives the stated formulas.

**Calibrating the zero mode.** Let $\delta_n$ be $1$ for $N\mid n$ and $0$ otherwise. Since $F\delta=N^{-1/2}\cdot1$ and $F1=N^{1/2}\delta$, the sequence $\delta+\varepsilon N^{-1/2}\cdot1$ is an eigenvector for $\varepsilon$. Except for $N=1$, $\varepsilon=-1$, it is nonzero at $0$, and after calibration $w_0=1$ every weight with $N\nmid n$ equals $\varepsilon/(\sqrt N+\varepsilon)$. The calibrated solutions form an affine space of dimension one less than the eigenspace. For $\varepsilon=1$ the solution is unique if and only if $N\le3$. For $\varepsilon=-1$ there is no solution at $N=1$, and the solution is unique if and only if $2\le N\le5$. For $\varepsilon=1$ and $N\ge4$ the particular solution above is strictly positive and stays so under small perturbations along real eigenvectors, so restricting to nonnegative weights does not restore uniqueness.

**Consequences.** If $w\ge0$ and $w\ne0$, then $\lvert w_j\rvert\le N^{-1/2}\sum_{k\bmod N}w_k=\varepsilon w_0$, hence $\varepsilon=1$ and every $w_j\le w_0$. For $\lambda=1$ the solutions with $\varepsilon=1$ are exactly the constant sequences, and $\varepsilon=-1$ leaves only zero. Nonzero weights that tend to zero satisfy the condition for no $\lambda$, because solutions are periodic. Finally, if $w\ne0$ satisfies $\Theta_w(t)=\kappa t^{-1/2}\Theta_w(c/t)$ with $c>0$, applying the relation twice gives $\kappa^2=c^{1/2}$, so such an inversion always has the form above with $\lambda=c^{-1/2}$ and $\varepsilon=\pm1$.

---

## G.14 Ray Calibration with Errors: Failure Probabilities and Record Errors {#sec-appendix-g-ray-calibration}

This section proves the three finite-precision results in [@rem-ch39-luders-ray-calibration]: how well three rays, and how well two rays, control a two-dimensional block, and how the error accumulates in record probabilities. Everything is a `manual derivation` except where a literature result is cited.

**Conventions.** Suppose the effect of an outcome is exactly a projection whose range $H_P\subseteq H$ has dimension two. Let $e_1,e_2$ be an orthonormal basis of $H_P$ and $e_\pm=(e_1\pm e_2)/\sqrt2$. On $H_P$ the branch is given by an isometry $V:H_P\to H\otimes E$ through $\Phi(\rho)=\operatorname{Tr}_E V\rho V^\dagger$, and the output may leave $H_P$. The failure probability of a unit vector $v\in H_P$ is

$$
D(v)=1-\langle v|\Phi(|v\rangle\langle v|)|v\rangle=\bigl\|\bigl((I-|v\rangle\langle v|)\otimes I\bigr)Vv\bigr\|^2 .
$$

Throughout, $0\le\delta\le1$ and $s=\sqrt\delta$.

**Three rays: $D(v)\le9\delta$.** If $D(e_1),D(e_2),D(e_+)\le\delta$, then $D(v)\le9\delta$ for every unit vector $v$ in the block. Write $Ve_j=e_1\otimes V_{1j}+e_2\otimes V_{2j}+l_j$ with $l_j\in H_P^\perp\otimes E$, and put $g=(V_{21}-V_{12}+V_{22}-V_{11})/2$. The component of $Ve_+$ along $e_-$ is $-g$, so the three tests give $\|V_{21}\|^2+\|l_1\|^2\le\delta$, $\|V_{12}\|^2+\|l_2\|^2\le\delta$ and $\|g\|^2\le\delta$. For $v=\alpha e_1+\beta e_2$, the component of $Vv$ along the orthogonal direction $-\bar\beta e_1+\bar\alpha e_2$ in the block is

$$
f=\alpha(\alpha-\beta)V_{21}+\beta(\alpha-\beta)V_{12}+2\alpha\beta\,g ,
$$

and the part outside the block is $\alpha l_1+\beta l_2$. The sum of the squares of their norms is $D(v)$. The triangle inequality for the plane vector $(\|f\|,\|\alpha l_1+\beta l_2\|)$ gives

$$
\sqrt{D(v)}\le s\bigl[(|\alpha|+|\beta|)\max(1,|\alpha-\beta|)+2|\alpha\beta|\bigr].
$$

If $|\alpha-\beta|\ge1$, then $|\alpha-\beta|\le|\alpha|+|\beta|$ bounds the bracket by $1+4|\alpha\beta|\le3$. Otherwise it is at most $\sqrt2+1<3$. In both cases $D(v)\le9\delta$.

The constant $9$ cannot be lowered. Let $\delta=\sin^2\theta\le1/4$, let $\sigma_1,\sigma_2,\sigma_3$ be the Pauli matrices, and take

$$
K_0=\cos\theta\,|e_+\rangle\langle e_+|+\cos3\theta\,|e_-\rangle\langle e_-|,\qquad
K_1=\sin\theta\cos2\theta\,\sigma_2+2\mathrm{i}\sin\theta\cos^2\theta\,\sigma_3 .
$$

Direct multiplication gives $K_0^\dagger K_0+K_1^\dagger K_1=I$ and $D(e_1)=D(e_2)=D(e_+)=\delta$, while $D(e_-)=\sin^23\theta=\delta(3-4\delta)^2$. Its ratio to $9\delta$ tends to $1$ as $\delta\to0$.

**Pauli coordinates.** From here on write $Vv=v\otimes k+\sum_j\sigma_jv\otimes\kappa_j+Lv$ with $k,\kappa_j\in E$, where $L$ is the part outside the block. Put $T=\sum_j\|\kappa_j\|^2$ and $L^\dagger L=\ell_0I+\sum_j\ell_j\sigma_j$. Positivity gives $|\ell|\le\ell_0$. For a real unit vector $r$, let $v_r$ be the state with Bloch vector $r$, let $(m,n,r)$ be a right-handed orthonormal frame, and put $N=m+\mathrm{i}n$. For $u\in\mathbb C^3$ write $u\cdot\kappa=\sum_ju_j\kappa_j$. Expanding $Vv_r$ and $V^\dagger V=I$ gives

$$
\begin{aligned}
D(v_r)&=\|N\cdot\kappa\|^2+\ell_0+\ell\cdot r,\\
D(v_r)+D(v_{-r})&=2\bigl(T+\ell_0-\|r\cdot\kappa\|^2\bigr),\\
\|k\|^2+T+\ell_0&=1,\qquad 2\operatorname{Re}\langle k,\kappa_j\rangle=-w_j-\ell_j,
\end{aligned}
$$

where $w_1=-2\operatorname{Im}\langle\kappa_2,\kappa_3\rangle$ and $w_2,w_3$ follow by cyclic permutation of the indices. In particular, $D(e_1)=\|\kappa_1+\mathrm{i}\kappa_2\|^2+\ell_0+\ell_3$, $D(e_2)=\|\kappa_1-\mathrm{i}\kappa_2\|^2+\ell_0-\ell_3$ and $D(e_+)=\|\kappa_2+\mathrm{i}\kappa_3\|^2+\ell_0+\ell_1$.

**Four rays: $D(v)\le4\delta$.** If $e_-$ is tested as well, then

$$
D(v_r)+D(v_{-r})\le2(T+\ell_0)\le D(e_1)+D(e_2)+D(e_+)+D(e_-)\le4\delta .
$$

The constant $4$ cannot be lowered either. The operators $K_0=(1-\delta)I-\delta\sigma_2$ and $K_1=\sqrt{\delta(1-\delta)}\,(\sigma_1+\mathrm{i}\sigma_3)$ have failure probability $\delta$ on all four rays and $4\delta(1-\delta)$ on $(e_1+\mathrm{i}e_2)/\sqrt2$. A related published result is Lemma 5 of van Dam et al.: if a single-qubit channel moves each state of two antipodal pairs $\pm u,\pm v$ of pure states, with $u\perp v$ as Bloch vectors, by at most $\varepsilon$ in trace norm, then its superoperator-norm distance from the identity is at most $241\varepsilon$ (`literature result, not formalized in this book`).

**Two rays: an error $\delta$ grows to order $\sqrt\delta$.** Assume only $D(e_1),D(e_+)\le\delta$ and put $Y=\bigl(s+\sqrt{4s+3\delta}\bigr)/2$. Then

$$
D(e_2)\le(2Y+s)^2+(3+2\sqrt2)\delta,\qquad
D(v)\le\bigl((1+\sqrt2)Y+2s\bigr)^2+(4+2\sqrt2)\delta .
$$

As $\delta\to0$, $Y^2=\sqrt\delta\,(1+o(1))$, so the leading terms of the two bounds are $4\sqrt\delta$ and $(1+\sqrt2)^2\sqrt\delta$. For the proof put $g_1=\kappa_1+\mathrm{i}\kappa_2$ and $g_2=\kappa_2+\mathrm{i}\kappa_3$. Both have norm at most $s$, and $\kappa_1=g_1-\mathrm{i}\kappa_2$, $\kappa_3=\mathrm{i}\kappa_2-\mathrm{i}g_2$. Adding the constraints $2\operatorname{Re}\langle k,\kappa_j\rangle=-w_j-\ell_j$ for $j=1,3$ and substituting gives

$$
2\|\kappa_2\|^2=\operatorname{Re}\langle k,g_1-\mathrm{i}g_2\rangle+\operatorname{Re}\langle\kappa_2,g_2\rangle-\operatorname{Im}\langle g_1,\kappa_2\rangle+\tfrac12(\ell_1+\ell_3).
$$

The tests give $\ell_1,\ell_3\le\delta$. Hence $\|\kappa_2\|^2\le s+s\|\kappa_2\|+\delta/2$, that is, $\|\kappa_2\|\le Y$. For every $r$,

$$
N\cdot\kappa=N_1g_1-\mathrm{i}N_3g_2+(-\mathrm{i}N_1+N_2+\mathrm{i}N_3)\kappa_2,\qquad
|-\mathrm{i}N_1+N_2+\mathrm{i}N_3|^2=2(1-r_1)(1-r_3)\le(1+\sqrt2)^2,
$$

and $|N_1|,|N_3|\le1$, so the part inside the block has norm at most $(1+\sqrt2)Y+2s$. For $e_2$ this part is $g_1-2\mathrm{i}\kappa_2$, of norm at most $2Y+s$. For the part outside the block, $\|Le_1\|\le s$ and $\|L(e_1+e_2)\|\le\sqrt2s$ give $\|Le_2\|\le(1+\sqrt2)s$, and therefore $\|Lv\|^2\le\|Le_1\|^2+\|Le_2\|^2\le(4+2\sqrt2)\delta$.

Both leading terms are attained. Let $\delta\le1/2$ and $K=\bigl(\sqrt{4+\delta}-3s\bigr)/2$, so that $K^2+3Ks+2s^2=1$. Take

$$
K_0=KI+s(\sigma_1+\sigma_3),\qquad K_1=\sqrt{Ks}\,(-\mathrm{i}\sigma_1+\sigma_2+\mathrm{i}\sigma_3).
$$

Direct multiplication gives $K_0^\dagger K_0+K_1^\dagger K_1=I$, $D(e_1)=D(e_+)=\delta$ and $D(e_2)=4K\sqrt\delta+\delta$. On $\cos\frac{3\pi}8e_1-\sin\frac{3\pi}8e_2$ one finds $D=(1+\sqrt2)^2K\sqrt\delta$, and $K\to1$.

**The trace distance of one update.** Suppose the three rays $e_1,e_2,e_+$ have failure probability at most $\delta$. For a unit vector $v$ in the block, let $\tau$ be half the trace norm of $\Phi(|v\rangle\langle v|)-|v\rangle\langle v|$. Then

$$
\tau\le3\sqrt\delta,\qquad \tau\le\sqrt{3\delta}+18\delta .
$$

For the first bound, project $Vv$ onto $v\otimes E$ and normalize. The resulting pure state is at trace distance $\sqrt{D(v)}$ from $Vv$, and the partial trace over $E$ does not increase trace distance. (If $D(v)=1$ the bound is trivial.) For the second, put $M=\Phi(|v\rangle\langle v|)-|v\rangle\langle v|$. It has trace zero, $\langle v|M|v\rangle=-D$, and it is positive semidefinite on $v^\perp$, so it has at most one negative eigenvalue. With $o$ the part of $Mv$ in $v^\perp$,

$$
\tau=-\lambda_{\min}(M)\le\tfrac D2+\sqrt{\tfrac{D^2}4+\|o\|^2}\le D+\|o\| .
$$

Write $Vv=v\otimes A+R$ with $R\in v^\perp\otimes E$, $\|R\|^2=D$, $A=k+a$ and $a=r\cdot\kappa$. Then $o$ is obtained by pairing the $E$ component of $R$ with $A$. The estimate has three steps.

1. $D(e_1)+D(e_2)\le2\delta$ says that $\|\kappa_1\|^2+\|\kappa_2\|^2+\ell_0\le\delta$. Since $\|\kappa_2+\mathrm{i}\kappa_3\|\le s$, we have $\|\kappa_3\|\le\|\kappa_2\|+s$, and so $T+\ell_0\le\delta+(2s)^2=5\delta$.
2. The contribution of $a$ to $\|o\|$ is at most $\|a\|\sqrt D$. From $D\le2(T-\|a\|^2+\ell_0)\le2(5\delta-\|a\|^2)$ we get $\|a\|\sqrt D\le\sqrt{25/2}\,\delta<3.54\,\delta$.
3. For the contribution of $k$, write $\langle k,\kappa_j\rangle=\rho_j+\mathrm{i}t_j$, let $L_k$ be the operator obtained by pairing the $E$ component of $L$ with $k$, and put $L_k^\dagger L_k=\lambda_0I+\sum_j\lambda_j\sigma_j$ with $|\lambda|\le\lambda_0$. For every unit vector $u$ the Cauchy–Schwarz inequality gives $|w\cdot u|\le T$, so $|\rho|\le(|w|+|\ell|)/2\le(T+\ell_0)/2\le5\delta/2$. Since $\|k\|\le1$, pairing with $k$ does not increase the failure amplitudes in the tests. Hence $t_1^2+t_2^2+\lambda_0\le\delta$ and $t_2^2+t_3^2+\lambda_0+\lambda_1\le\bigl(s+\tfrac52\delta\bigr)^2$. Adding these and using $|\lambda\cdot r-\lambda_1|\le2\lambda_0$ and $\lambda_0\le\delta$ gives

$$
|t|^2-(t\cdot r)^2+\lambda_0+\lambda\cdot r\le2\delta+\bigl(s+\tfrac52\delta\bigr)^2\le\bigl(\sqrt{3\delta}+\tfrac52\delta\bigr)^2 .
$$

The left side is the squared norm of the contribution of $k$ without its $\rho$ part, and the $\rho$ part is at most $5\delta/2$. So the contribution of $k$ is at most $\sqrt{3\delta}+5\delta$.

Altogether $\tau\le9\delta+3.54\,\delta+\sqrt{3\delta}+5\delta<\sqrt{3\delta}+18\delta$.

The coefficient $\sqrt3$ cannot be lowered. Take a unit vector $e_3\in H$ orthogonal to the block, $H_s=s\bigl(|e_+\rangle\langle e_-|+|e_-\rangle\langle e_+|\bigr)-\mathrm{i}\sqrt2\,s\bigl(|e_3\rangle\langle e_-|-|e_-\rangle\langle e_3|\bigr)$, and the unitary update $e^{\mathrm{i}H_s}$. If $\lambda,\lambda'$ are independent with the spectral distribution of $H_s$ in the state $v$, then $|\langle v|e^{\mathrm{i}H_s}|v\rangle|^2=\mathbb E\cos(\lambda-\lambda')\ge1-\operatorname{Var}_v(H_s)$. The variance of $H_s$ is $\delta$ in each of $e_1,e_2,e_+$, so all three tests pass. On the other hand $H_se_-$ is orthogonal to $e_-$ and $H_s^2e_-=3\delta e_-$, so $e_-$ moves by trace distance $\sin\sqrt{3\delta}$ when $\sqrt{3\delta}\le\pi/2$.

**Records of $n$ measurements.** Let the actual and the ideal Lüders instruments use the same initial state and the same projective effects. Suppose every outcome block has dimension at most two, every two-dimensional block satisfies the three-ray condition above, and the basis state of every one-dimensional block fails with probability at most $\delta$. Then the probabilities of any event in the record of $n$ measurements differ by at most

$$
(n-1)\min\bigl(3\sqrt\delta,\ \sqrt{3\delta}+18\delta\bigr).
$$

To prove this, replace the actual updates by ideal ones one at a time. Given the earlier record, the state is first projected onto a block and is a mixture of pure states of that block. By joint convexity, replacing this one update changes the state by a trace distance of at most the one-update bound above ($\sqrt\delta$ for a one-dimensional block). The remaining steps are identical and do not increase trace distance, and the probabilities of a record event differ by at most the trace distance. The update after the last measurement never enters the record, so $n-1$ replacements suffice. For $\delta=10^{-5}$ and $n=3$ the bound equals $0.01131\ldots$.

Linear growth in $n$ does occur. On one two-dimensional block take the update $U=e^{\mathrm{i}s(\sigma_1+\sigma_3)}$, whose generator has variance $\delta$ on all three rays. Start in $(e_1+\mathrm{i}e_2)/\sqrt2$, repeat the same measurement $n-1$ times, and use the projection that best distinguishes the two final states as the last measurement. The probabilities differ by exactly $\sin\bigl((n-1)\sqrt{2\delta}\bigr)$ as long as $(n-1)\sqrt{2\delta}\le\pi/2$. For fixed $n\ge2$ and $\delta\to0$, the best coefficient per update is $\sqrt2+(\sqrt3-\sqrt2)/(n-1)$ when the measurements may differ and $\dim H\ge3$, and it is $\sqrt2$ if the first $n-1$ measurements have the same projections and $n\ge3$, or if $\dim H=2$, as proved next.

**The sharp coefficient per update.** Let $\Delta_n(\delta)$ be the supremum of the difference between the probabilities of a record event under the conditions of the preceding bound, over all initial states, all choices of the $n$ measurements and all admissible updates, for fixed $H$ with $\dim H\ge3$. For $n\ge2$ and $L_n=\sqrt3+(n-2)\sqrt2$,

$$
\sin\bigl(L_n\sqrt\delta\bigr)\le\Delta_n(\delta)\le L_n\sqrt\delta+100(n-1)^2\delta ,
$$

where the lower bound holds if $L_n\sqrt\delta\le\pi/2$. For fixed $n$ and $\delta\to0$ the best coefficient per update is therefore $L_n/(n-1)=\sqrt2+(\sqrt3-\sqrt2)/(n-1)$. If the first $n-1$ measurements have the same projections and $n\ge3$, or if $\dim H=2$, the leading term is $(n-1)\sqrt{2\delta}$ instead. In these two cases the example above attains it. In the general case start in $e_-$ and take $e^{\mathrm{i}H_s}$ as the first update. It turns $e_-$ by the angle $\sqrt{3\delta}$ towards $\mathrm{i}u$, where $u=H_se_-/\sqrt{3\delta}$. Let measurements $2$ to $n-1$ have the block spanned by $e_-$ and $u$, with update $e^{\mathrm{i}G}$, $G=\sqrt{2\delta}\,\bigl(|u\rangle\langle e_-|+|e_-\rangle\langle u|\bigr)$. In a suitable orthonormal basis of this block $G=s(\sigma_1+\sigma_3)$, so the three tests pass, and each update continues the same turn by $\sqrt{2\delta}$. The ideal state stays $e_-$, and a last measurement that best distinguishes the two final states gives the lower bound.

*Upper bound, one update.* We may assume $\delta\le1/100$ and $3(n-1)^2s'^2\le1$ with $s'=s+5\delta$, since otherwise $100(n-1)^2\delta\ge1$. On a two-dimensional block let $W$ be obtained by pairing the $E$ component of $V$ with $k/\|k\|$. Steps 1 and 3 above give $W=I+X+Q$ and $\Phi(\rho)=W\rho W^\dagger+R(\rho)$. Here $X=\mathrm{i}\,t\cdot\sigma+L'$ with $t\in\mathbb R^3$ and $L'$ the part outside the block, $\|Q\|\le9\delta$, and $R$ is completely positive with $\operatorname{Tr}R(\rho)\le15\delta\operatorname{Tr}\rho$. Dropping $Q$ changes the failure amplitudes in the tests by at most $5\delta$. So in units of $s'$, with $(L')^\dagger L'=\lambda_0I+\sum_j\lambda_j\sigma_j$, we have $t_1^2+t_2^2+\lambda_0\le1$ and $t_2^2+t_3^2+\lambda_0+\lambda_1\le1$, hence $|t|^2\le2-2\lambda_0-\lambda_1$ and $\|X\|^2\le|t|^2+2\lambda_0\le3$. For a unit vector $v$ of the block let $z$ and $\ell$ be the norms of the parts of $Xv$ orthogonal to $v$ inside and outside the block, and $S=z^2+\ell^2$. Since $z\le|t|$, $\ell^2\le2\lambda_0$ and $|\lambda_1|\le\lambda_0\le1$, we get $S\le2-\lambda_1\le3$ and $z^2\le2+\lambda_1$, so $S+z^2\le4$ and $z\le\sqrt2$. A one-dimensional block has $z=0$ and $S\le1$.

*Upper bound, several updates.* By convexity the initial state may be taken pure. For a record $a$ let $v_a$ be the unnormalized ideal vector and $d_a$ the first-order error, with $d=0$ at the start and $d_{ab}=P_bd_a+XP_bv_a$. For $v_a\ne0$ let $y_as'\|v_a\|$ be the norm of $d_a$ without its component along $\mathrm{i}v_a$. If $y$ is this number for $P_bd_a$ relative to $P_bv_a$, the update in block $b$ turns it into at most $\bigl(y^2+2yz+S\bigr)^{1/2}$. Let $\varphi(x)=\sqrt x$ for $x\ge3$ and $\varphi(x)=\frac{\sqrt3}2+\frac x{2\sqrt3}$ for $x<3$. This function is increasing and concave, and $\varphi(x)\ge\sqrt x$. Then $\varphi(y^2+2yz+S)\le\varphi(y^2)+\sqrt2$. Indeed $S+2\sqrt2z\le S+z^2+2\le6$. For $y\ge\sqrt2$ this and $z\le\sqrt2$ give $y^2+2yz+S\le(y+\sqrt2)^2$. For $y<\sqrt2$, interpolating between $S\le3$ and $S+2\sqrt2z\le6$ gives $y^2+2yz+S\le M=y^2+\frac3{\sqrt2}y+3$, and $\sqrt M\le\frac{M+8}{4\sqrt2}\le\sqrt2+\frac{\sqrt3}2+\frac{y^2}{2\sqrt3}$. The last difference decreases on $[0,\sqrt2]$ and equals $\frac{5\sqrt3}6-\sqrt2>0$ at the right end. The projections $P_b$ do not increase the sum of squared errors, so by concavity $\sum_a\|v_a\|^2\varphi(y_a^2)$ grows by at most $\sqrt2$ per update. After the first update it is at most $\varphi(3)=\sqrt3$, and at the end at most $L_n$. Half the trace norm of $\sum_a\bigl(|v_a\rangle\langle d_a|+|d_a\rangle\langle v_a|\bigr)$ is therefore at most $L_ns'\le L_ns+9(n-1)\delta$. Since $\sum_a\|d_a\|^2\le3k^2s'^2\le1$ after $k$ updates, replacing the actual states by $|v_a+d_a\rangle\langle v_a+d_a|$ costs at most $(132+27k)\delta$ in trace norm at update $k+1$, and half the trace norm of $\sum_a|d_a\rangle\langle d_a|$ is at most $\frac{27}8(n-1)^2\delta$. All remainders together stay below $100(n-1)^2\delta$. If the first $n-1$ measurements have the same projections, the next one removes the part of $d_a$ outside the block, so $y$ grows by at most $z\le\sqrt2$ in every update before the last. For $n\ge3$ the last update then starts from at most $(n-2)\sqrt2\ge\sqrt2$ and ends at most at $(n-1)\sqrt2$. If $\dim H=2$, then $S=z^2\le2$ on a two-dimensional block, and every update turns $y$ into at most $y+\sqrt2$.

Reference: van Dam, W., F. Magniez, M. Mosca, and M. Santha. 2007. “Self-Testing of Universal and Fault-Tolerant Sets of Quantum Gates.” *SIAM Journal on Computing* 37 (2): 611–629. [doi:10.1137/S0097539702404377](https://doi.org/10.1137/S0097539702404377). The number and constant of Lemma 5 follow the preprint [arXiv:quant-ph/9904108](https://arxiv.org/abs/quant-ph/9904108).

---

## G.15 When a Round-Trip Closed Set Is Finite {#sec-appendix-g-round-trip-finiteness}

This section proves the statements made in [Section 39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md) after [@rem-ch39-round-trip-root-systems-or-spheres], with the definitions used there. Overlap means the real inner product $(x,y)=\operatorname{Re}\langle x,y\rangle$. By Item 1 of that remark, a linked set $S$ of states generates one of two things: the whole unit sphere of its real span, or a finite irreducible root system in that span (roots of unit length). The types of root systems come from Coxeter's 1934 paper cited there (its Theorem 9; `literature result, not formalized in this book`): in rank $4$ there are only $A_4,B_4,D_4,F_4,H_4$, with $20,32,24,48,120$ unit roots in this order; in rank at least $5$ there are only $A_n,B_n,D_n$ and $E_6,E_7,E_8$. Two lists, and the numbers quoted from G.17 at the end, are marked as computer-assisted proofs. Everything else is a `manual derivation`; nothing in this section is formally verified.

**The criterion.** Let $S$ be a set of unit vectors in a finite-dimensional real inner product space, with overlap matrix $G$. Then $S$ generates a finite set if and only if $S$ is finite, every $2G_{xy}$ is an algebraic integer, and every Galois conjugate $\sigma(G)$ of $G$ is a real positive semidefinite matrix.

Sufficiency. Every embedding $\sigma$ of the number field $K=\mathbb Q(G_{xy})$ is real. Put $M=\sum_{x\in S}\mathcal O_Kx$ and $B(u,v)=\sum_\sigma2\sigma\bigl((u,v)\bigr)$. For $u,v\in M$ we have $2(u,v)\in\mathcal O_K$, so $B(u,v)=\operatorname{Tr}_{K/\mathbb Q}2(u,v)$ is an integer; since each $\sigma(G)$ is positive semidefinite, $B(u,u)\ge2(u,u)$, so $B$ is positive definite. $M$ is a finitely generated torsion-free abelian group, hence $(M,B)$ is a lattice. All unit vectors in $M$ satisfy $B(u,u)=2[K:\mathbb Q]$, so there are only finitely many of them, and the set they form is closed under $u\mapsto-u$ and all $s_x$ and contains $S$.

Necessity. Let the generated set $A$ be finite. The map $s_ys_x$ turns the plane of $x$ and $y$ by twice their angle and permutes $A$, so the angle is a rational multiple of $\pi$, and $2G_{xy}$ is a real algebraic integer in a cyclotomic field, whose conjugates are real as well. Different linked pieces are orthogonal and do not affect each other, so let $S$ be linked. The group generated by the $s_x$ with $x\in S$, acting on the span of $S$, permutes $A$ faithfully and is finite; in a basis taken from $S$, its matrices and the inner product have coefficients in $K$. Applying $\sigma$ gives a finite group on a space $V^\sigma$, generated by the reflections in the $x^\sigma$, which preserves the nondegenerate symmetric form $\sigma(\cdot,\cdot)$. For each $x$, an invariant subspace $U$ either contains $x^\sigma$ or is orthogonal to it, and two states with nonzero overlap are in the same case, so $U=V^\sigma$ or $U=0$. A linear map that commutes with the group preserves the line of $x^\sigma$ and acts on it as a multiple $c$; its eigenspace for $c$ is invariant and nonzero, so the map is $c$. Hence the invariant symmetric form is unique up to a factor, and averaging over the group gives a positive definite one; since $\sigma\bigl((x,x)\bigr)=1$, the form $\sigma(\cdot,\cdot)$ is positive definite.

Neither condition can be dropped. Two states with overlap $\frac14$ violate the first. For three states at angles $72^\circ,45^\circ,90^\circ$ the first holds, but $\sqrt5\mapsto-\sqrt5$ turns $\det G$ into $\frac{1-\sqrt5}8<0$, and the whole sphere is generated.

**Products of stabilizer states.** Represent the one-qubit stabilizer states (the six ends of the three coordinate axes of the Bloch sphere) by the vectors $\lvert0\rangle$, $\lvert1\rangle$ and $\frac1{\sqrt2}(\lvert0\rangle+i^b\lvert1\rangle)$, and let every state in $S$ be a product of $N$ of these six vectors, times a power of $\omega=e^{i\pi/4}$. The complex overlap in each factor is $0$, $1$, or $\frac1{\sqrt2}$ times a power of $\omega$, so a real overlap is $0$ or $\pm2^{-k/2}$, and twice it is an algebraic integer exactly when $k\le2$. The map $\sqrt2\mapsto-\sqrt2$, $i\mapsto i$ commutes with complex conjugation and turns $G$ into the overlap matrix of another set of unit vectors, so the second condition holds automatically. Hence $S$ generates a finite set if and only if no two of its states satisfy $0<\lvert(u,v)\rvert<\frac12$.

For $N=2$ everything can be listed. Put the $288$ vectors $\omega^ka\otimes b$ into a $3\times3$ grid according to the axes of their two factors, and let $g$ be the parity of $k$ plus the number of factors on the $Z$ axis. The overlap of two vectors is forbidden exactly when their cells share neither row nor column and their values of $g$ differ. The maximal finite families therefore correspond to two sets of cells $F_0,F_1$ (holding all vectors with $g=0$ and $g=1$ respectively), each of which consists of exactly the cells that share a row or a column with every cell of the other. There are $44$ such pairs $(F_0,F_1)$: one set empty and the other all nine cells, $2$ pairs; one set a single cell and the other its whole row and column, $18$; both sets the same row or the same column, $6$; the two sets being the two diagonals of a $2\times2$ subgrid, $18$. Indeed, if two cells of one set share neither row nor column, the other set lies in the opposite diagonal of the $2\times2$ subgrid they span; if no two cells of a set are so placed, the set is empty, a single cell, or inside one row or column. Reflecting each family until it closes, in exact integer arithmetic, generates $240,128,96,96$ vectors in this order, of type $E_8$, $B_8$, $F_4+F_4$, $F_4+F_4$ (computer-assisted proof).

**Lemma.** Let $L_1,L_2$ be linked, let $L_1$ not lie in a single ray (complex line), and let the real span $W$ of $L_2$ have dimension $m\ge3$. Then the set generated by all products $x\otimes y$ is not a finite root system of type $A_n$, $B_n$ or $D_n$.

Suppose it is, and write the roots as $\pm e_i$ and $\frac1{\sqrt2}(\pm e_i\pm e_j)$. A linked set of roots that uses the coordinate set $I$ spans $\mathbb R^I$, or the hyperplane of $\mathbb R^I$ orthogonal to some $u\in\{\pm1\}^I$, because a vector orthogonal to all of them has equal absolute values at the two coordinates of each $\frac1{\sqrt2}(\pm e_i\pm e_j)$ and is zero at the coordinate of each $\pm e_i$. By linkedness there are $x,x'\in L_1$ on different rays with $p=(x,x')\ne0$. Let $I,I'$ be the coordinate sets of $x\otimes W$ and $x'\otimes W$. Since $(x\otimes y,x'\otimes y)=p\lVert y\rVert^2$, no nonzero vector of $x'\otimes W$ is orthogonal to $x\otimes W$, and in particular none has all its coordinates outside $I$. If $x'\otimes W=\mathbb R^{I'}$, then $I'\subseteq I$ and $\lvert I'\rvert=m$; if it is a hyperplane, then $\lvert I'\rvert=m+1$ and $I'\setminus I$ has at most one element. So $\lvert I\cap I'\rvert\ge m$, and the two subspaces meet in dimension at least $m-2\ge1$. This gives $x\otimes y=x'\otimes y'\ne0$, which puts $x'$ on the ray of $x$, a contradiction.

**Three or more factors.** Let the set of states in each factor be linked, and let at least three of these sets not lie in a single ray. Then all products generate the whole unit sphere of their real span. Proof: changing one factor at a time shows that the products are linked, so it is enough to fix the other factors and show that the products $L_1\otimes L_2\otimes L_3$ of these three sets already generate an infinite set. Each of them contains two states that are linearly independent over the complex numbers. If one of them has a real span of dimension at least $3$, the real span of the products has dimension at least $2\cdot2\cdot3=12$, a finite set could only be of type $A_n$, $B_n$ or $D_n$, and the lemma, applied to this set and the products of the other two, gives a contradiction. If all three span real planes, the products span $8$ dimensions, and the lemma, applied to one set and the products of the other two (which span $4$ dimensions), leaves only $E_8$; all overlaps lie in $\{0,\pm\frac12,\pm1\}$, so each set generates six vectors $60^\circ$ apart. Let $t_k<1$ be the absolute value of the complex overlap of an orthonormal basis of the $k$th plane. Fix the third factor and take two vectors $60^\circ$ apart in each of the first two: the overlap is $\frac14\pm\frac34t_1t_2$, and both signs occur, so $t_1t_2=\frac13$; the same holds for the other two pairs. Vectors $60^\circ$ apart in all three factors then have overlap $\frac18-\frac18(\varepsilon_1\varepsilon_2+\varepsilon_1\varepsilon_3+\varepsilon_2\varepsilon_3)=\pm\frac14$ with $\varepsilon_k=\pm1$, a contradiction.

**Factors of higher dimension.** Let $d_1,d_2\ge2$, not both $2$, and let $L_1,L_2$ be linked and span $\mathbb C^{d_1},\mathbb C^{d_2}$ over the reals. The real span of the products has dimension $2d_1d_2\ge12$, so a finite set could only be of type $A_n$, $B_n$ or $D_n$, which the lemma excludes. Hence all of $S^{2d_1d_2-1}$ is generated.

**The remaining finite cases for two factors.** Let $L_1,L_2$ be linked, neither inside a single ray, with real spans of dimensions $m_1,m_2$. A factor inside a ray contributes only phases, which can be moved into another factor.

If $m_1=m_2=2$, the products span $4$ dimensions. The two sets generate vectors at multiples of $\pi/r_1$ and $\pi/r_2$ with $r_k\in\{3,4,5\}$, because $\cos\frac\pi{r_k}$ is itself one of the overlaps listed below; put $t=t_1t_2<1$. For neighboring vectors, both values $\cos\frac\pi{r_1}\cos\frac\pi{r_2}\pm t\sin\frac\pi{r_1}\sin\frac\pi{r_2}$ must be overlaps in a root system of rank $4$, that is, lie among $0,\pm\frac12,\pm\frac1{\sqrt2},\pm\frac{\sqrt5\pm1}4,\pm1$. Solving gives exactly seven finite cases: for $(r_1,r_2)=(3,3)$, $t=\frac13$ ($D_4$) or $\frac{\sqrt5}3$ ($H_4$); for $(3,4)$, $t=\frac1{\sqrt3}$ ($F_4$); for $(3,5)$, $t^2=\frac13\pm\frac{2\sqrt5}{15}$ ($H_4$); for $(4,4)$, $t=0$ ($F_4$); for $(5,5)$, $t=\frac1{\sqrt5}$ ($H_4$). Finiteness follows from the criterion, applied to the four products of two neighboring vectors in each factor, which already generate everything. Where $\sqrt5$ occurs in an overlap the type is $H_4$; in the other three cases it is read off from the number of vectors, $24,48,48$, counted by reflecting.

If some $m_k\ge3$, the products span at least $2\max(m_1,m_2)\ge6$ dimensions, and the lemma leaves only $E_6,E_7,E_8$; then $m_1,m_2\le4$, and the two sets generate root systems of type $A_2,A_3,A_4$ or $D_4$. Write $q=\operatorname{Im}\langle x,x'\rangle$ and $Q=\operatorname{Im}\langle y,y'\rangle$ for the imaginary parts. If both pairs of roots have overlap $\pm\frac12$, then $\frac14\pm qQ$ lie in $\{0,\pm\frac12,\pm1\}$, so $\lvert qQ\rvert$ is $\frac14$ or $\frac34$; if it were always $\frac34$, both sets would lie in rays. Hence $q=\lambda n$ and $Q=n'/(4\lambda)$, where $n,n'$ are integer-valued skew forms on the root lattices with values $\pm1,\pm3$ on pairs of roots with overlap $\pm\frac12$ (where $\pm1$ must occur) and $0,\pm2,\pm4$ on orthogonal pairs. On $A_2,A_3,A_4,D_4$ there are $2,38,752,444$ such forms. Enumerating all pairs of forms in integer arithmetic, and keeping those for which all overlaps lie in $\{0,\pm\frac12,\pm1\}$ and the overlap matrix is positive semidefinite of rank at least $2\max(m_1,m_2)$, leaves exactly six combinations of types: $(A_2,A_3)$ gives $E_6$, $(A_3,A_3)$ gives $E_7$, and $(A_2,A_4)$, $(A_2,D_4)$, $(A_3,D_4)$, $(D_4,D_4)$ give $E_8$. Let $\mu,\nu$ be the largest absolute values of the eigenvalues of $n,n'$ relative to the real inner products. The matrix is positive semidefinite exactly when $\mu\nu\le4$, and then $\lambda=1/\mu$ realizes both sets by complex vectors. If some $m_k=2$, the rank condition forces $\mu\nu<4$, and a slightly smaller $\lambda$ keeps both sets off a single ray; so all six occur (computer-assisted proof).

**Two states per factor, one pair not linked.** Let the two states $a_1,b_1$ of the first factor satisfy $\operatorname{Re}\langle a_1,b_1\rangle=0$ and $a_1\ne\pm b_1$ ($\langle a_1,b_1\rangle$ may be a nonzero imaginary number), and let the second factor carry any two states $a_2,b_2$. Since $s_{x\otimes y}(x'\otimes y)=s_x(x')\otimes y$, closing one factor at a time shows that the four products generate the same set as all products of $H_1$ and $H_2$, where $H_1=\{\pm a_1,\pm b_1\}$ and $H_2$ are the sets generated by the two pairs. If $a_2=\pm b_2$, this gives four vectors; if the angle between $a_2$ and $b_2$ is not a rational multiple of $\pi$, $H_2$ is already a whole circle. Otherwise write the angle as $\pi p/q$ in lowest terms, with $q\ge2$; then $H_2$ consists of the $2q$ unit vectors in the real plane of $a_2,b_2$ whose angles from $a_2$ are multiples of $\pi/q$. Put $t_1=\lvert\langle a_1,b_1\rangle\rvert$, let $t_2$ be the absolute value of the complex overlap of an orthonormal basis of that plane, and put $t=t_1t_2$; the overlaps of the products are $\pm\cos\frac{m\pi}q$ (states of the first factor equal or opposite) and $\pm t\sin\frac{m\pi}q$ (different). The generated set is finite exactly in these cases: $t=0$, which gives two orthogonal copies of $H_2$; $t=1$, where the products lie in one real plane and generate $2\operatorname{lcm}(2,q)$ vectors; $q=2$ with $\arccos t$ a rational multiple of $\pi$; $q=3$ with $t=\frac1{\sqrt3}$ ($D_4$), $\sqrt{\frac23}$ ($F_4$) or $\frac{\sqrt5\pm1}{2\sqrt3}$ ($H_4$); $q=4$ with $t=\frac1{\sqrt2}$ ($F_4$); and $q=5$ with $t\sin\frac\pi5=\frac{\sqrt5-1}4$ or $\frac12$ ($H_4$). For $q=2$ and $0<t<1$ the four products are two mutually orthogonal pairs, each with overlap $\pm t$. For $q\ge3$ and $0<t<1$ the products are linked and span $4$ dimensions, so a finite set can only be a root system of rank $4$, and $\cos\frac\pi q$ and every $t\sin\frac{m\pi}q$ are among the rank-$4$ overlaps above. The first gives $q\le5$; for $q=4,5$ both $t\sin\frac\pi q$ and $t\sin\frac{2\pi}q$ must be among these values, and their ratio is $2\cos\frac\pi q$. This leaves only the listed $t$; every other $t$ generates all of $S^3$. Conversely, the four products of $a_1,b_1$ with two neighboring vectors of $H_2$ already generate everything; with $c=\cos\frac\pi q$ and $\kappa=t\sin\frac\pi q$, their overlap matrix has the eigenvalues $1\pm\sqrt{c^2+\kappa^2}$, each twice. In the seven listed cases $2c$ and $2\kappa$ are algebraic integers, and $c^2+\kappa^2$ is $\frac12$, $\frac34$ or $\frac{5\pm\sqrt5}8$, which is less than $1$ together with its conjugate, so the criterion holds. The types are recognized as follows. Where $\sqrt5$ occurs in an overlap, the type is $H_4$. For $(q,t)=(3,\frac1{\sqrt3})$, twice the overlap matrix of the four products has integer entries and determinant $4$, and all generated vectors are integer combinations of the four products, so the type is $D_4$ (for $A_4$ the determinant is $5$). In the other two cases an overlap $\pm\frac1{\sqrt2}$ occurs, while each of the four products has overlap $\pm\frac12$ with another; in $B_4$ the roots that have an overlap $\pm\frac12$ are all of the form $\frac1{\sqrt2}(\pm e_i\pm e_j)$ and never have overlap $\pm\frac1{\sqrt2}$ with each other, so the type is $F_4$. In the other cases where the set of states in a factor is not linked (more factors, or more states), its products can still be decided piece by piece with the criterion; no list is given here. For products of stabilizer states the maximal finite families are listed above when $N=2$. When $N=3$ there are exactly $68175693$ of them, with $16$ to $288$ vectors each, and exactly $54$ are linked, all of type $B_{16}$ (computer-assisted proof, see [G.17](appendix-g-s17-stabilizer-product-families.md)). For every $N\ge2$ there are at least $\frac13\cdot78^{2^{N-2}}$ maximal finite families, among them $2\cdot3^N$ linked ones of type $B_{2^{N+1}}$; the logarithm of the number of maximal finite families has order $2^N\log N$, up to a factor of order at most $\log\log N$ (`manual derivation`, also in G.17). For stabilizer states with $N\ge4$, and for partial products of other states, there is no list of the maximal finite families (`OPEN`).
