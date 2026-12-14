# Chapter 18 Dirac Spinors and Gauge Fields: Why Fermions Detour Through the Sphere and Why Force Is Area Curvature {#dirac-spinors-and-gauge-fields-why-fermions-detour-through-the-sphere-and-why-force-is-area-curvature}

> *"Then area and line, wave and particle, are all aspects of a field."*

In the [previous chapter](ch17-lorentz-geometry.md), we saw how vanishing on the null cone locks the spacetime quadratic form up to a scalar factor $t^2 - \norm{w}^2$ ([@prop-null-cone-rigidity]), while hyperbolic rotors preserve the squared interval $t^2 - x^2$ in the two-dimensional spacetime plane (in natural units $c = 1$). Now we turn to matter and interactions moving across that relativistic stage and confront two questions that go to the heart of modern field theory:

1. **Why can a massive free Dirac fermion not decouple into independent left- and right-chiral Weyl modes like a massless chiral fermion, and how does the off-diagonal mass term $m$ couple left- and right-chiral components into massive Dirac energy eigenstates (producing chiral oscillations when initialized in a definite-chirality state or Zitterbewegung when positive- and negative-energy components are superposed)?**
2. **Why is a gauge interaction — electromagnetic or Yang–Mills — geometrically neither Newtonian action at a distance nor an isolated phase on an unanchored open edge, but an invariant phase captured by closed plaquette loops (and root-to-anchor transport between fixed reference vertices) that no allowed gauge transformation can erase?**

The opening epigraph points to the common geometric thread linking both questions: when one-dimensional idempotent lines (particles) and two-dimensional bivector phase rotations (waves and areas) are placed on a network, chiral spinor coupling and gauge curvature emerge as two facets of a field. Following our three-tier epistemological contract, this chapter begins with the Lean-verified two-dimensional anticommuting Weyl pair ([@lemma-qubit-clifford-pair]) and the algebraic covariant commutator identity ([@prop-covariant-commutator]), and recovers constant connection parameters from three rectangle readings ([@thm-constant-su2-three-rectangle-inverse]). It then proves the exact spanning-tree phase transport theorem ([@thm-tree-phase-transport]) and anchored loop-phase classification theorem ([@cor-anchored-phase-classification]) for abelian $U(1)$ (`Circle`) gauge fields on named graphs, while keeping four-dimensional Dirac Zitterbewegung and continuum non-abelian gauge theory within explicitly demarcated literature remarks.

::: {.figure src="ch18-overview"}
**Figure 18.** A map of the chapter. Panel I: the two components of the two-component chiral model $H = pZ + mX$, the blue upper component $Z = +1$ and the orange, striped lower component $Z = -1$, each carry only their diagonal term $\pm p$, and the mass $m$ is the only link between them. Panel II: on a $3 \times 3$ lattice the cyan spanning tree is the three rows and the left column, the other $4 = m + 1 - n$ vertical edges are chords, and the magenta chord closes, through the tree, the magenta fundamental loop. Panel III: the single square of the worked example under the violet gauge $g = (1, i, -1, -i)$; the phase pointers at the edge midpoints read $(i, i, i, -1)$, and the magenta loop phase at the centre is still $i$ ([@cor-anchored-phase-classification]).
:::

## 18.1 Chiral decomposition and explicit anticommutation {#sec-chiral-factorization}

Begin with the algebraic puzzle Paul Dirac faced in 1928. A relativistic particle of rest mass $m$ and momentum $p$ obeys the quadratic dispersion relation $E^2 = p^2 + m^2$. Quantum time evolution, however, is first-order in time: to build a linear first-order Hamiltonian $H = p\alpha + m\beta$ free of the square root $\sqrt{p^2 + m^2}$, the square of the linear operator $p\alpha + m\beta$ must reproduce the sum of squares $p^2 + m^2$ identically:

$$
(p\alpha + m\beta)^2 = p^2 \alpha^2 + pm(\alpha\beta + \beta\alpha) + m^2 \beta^2 \stackrel{!}{=} (p^2 + m^2)I.
$$

If $\alpha$ and $\beta$ were ordinary commuting numbers, the cross term $2pm\alpha\beta$ could never vanish for nonzero $p$ and $m$. To keep $\alpha^2 = I$ and $\beta^2 = I$ while annihilating $\alpha\beta + \beta\alpha = 0$, $\alpha$ and $\beta$ must **anticommute**: $\alpha\beta = -\beta\alpha$.

In finite-dimensional complex matrix algebra, the smallest faithful carrier of an anticommuting self-adjoint involution pair is the $2\times 2$ qubit matrix algebra $\operatorname{QubitMatrix} = M_2(\mathbb{C})$ equipped with $\operatorname{qubitX}$ and $\operatorname{qubitZ}$ from [Chapter 1](ch01-measurement.md). Keep three dimensions distinct: the spinor state carrier $\mathbb{C}^2$ has **complex dimension $2$** (and **real dimension $4$**); the rotation Lie algebra $\mathfrak{su}(2) \simeq \mathbb{R}^3$ spanned by traceless skew-Hermitian Pauli generators has **real dimension $3$**; and the full $2\times 2$ matrix algebra $\operatorname{QubitMatrix} = M_2(\mathbb{C})$ has **complex dimension $4$** and **real dimension $8$** (isomorphic as a real algebra to the $8$-dimensional Clifford algebra $\mathrm{Cl}_{3,0}(\mathbb{R})$).

::: {.lemma #lemma-qubit-clifford-pair title="A two-dimensional anticommuting pair" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star"}
In the $2\times 2$ complex matrix algebra $\operatorname{QubitMatrix} = M_2(\mathbb{C})$ (of complex dimension $4$, acting on the two-dimensional complex Hilbert space $\mathbb{C}^2$), define the fixed matrices

$$
\operatorname{qubitX} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \operatorname{qubitZ} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.
$$

Writing $\operatorname{star}(A) = A^*$ for the conjugate transpose and $1 = I_2$ for the $2\times 2$ identity matrix, all five identities hold simultaneously:

$$
\begin{aligned}
\operatorname{qubitZ} \cdot \operatorname{qubitX} &= -(\operatorname{qubitX} \cdot \operatorname{qubitZ}), \qquad
\operatorname{star}(\operatorname{qubitX}) = \operatorname{qubitX}, \qquad
\operatorname{star}(\operatorname{qubitZ}) = \operatorname{qubitZ}, \\
\operatorname{qubitX}^2 &= 1, \qquad
\operatorname{qubitZ}^2 = 1.
\end{aligned}
$$
:::

::: proof
Direct matrix multiplication over `Fin 2 × Fin 2` gives $\operatorname{qubitZ}\cdot\operatorname{qubitX} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ and $\operatorname{qubitX}\cdot\operatorname{qubitZ} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = -\operatorname{qubitZ}\cdot\operatorname{qubitX}$. Because the fixed matrices $\operatorname{qubitX}$ and $\operatorname{qubitZ}$ have real entries symmetric across the main diagonal with unit row norms, self-adjointness and $\operatorname{qubitX}^2 = \operatorname{qubitZ}^2 = 1$ follow entrywise. The full proof is checked by the Lean kernel.
:::

Note the precise scope of [@lemma-qubit-clifford-pair] in this chapter: it is the finite-dimensional two-component algebraic starting point for Dirac-type linearization of $p^2 + m^2$, not a formalization of the four-dimensional continuum Dirac partial differential equation. Using this pair, we can immediately work out an explicit two-component chiral coupling example by hand.

::: {.example #ex-chiral-two-by-two title="Explicit Spectrum of the Two-By-Two Chiral Hamiltonian H = 3Z + 4X"}
In natural units ($\hbar = c = 1$), consider the two-component chiral Hamiltonian $H = pZ + mX$ (with $Z = \operatorname{qubitZ}$ and $X = \operatorname{qubitX}$) at momentum $p = 3$ and mass coupling $m = 4$:

$$
H = 3Z + 4X = \begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}.
$$

Without solving a characteristic polynomial, apply the five identities of [@lemma-qubit-clifford-pair] directly to compute $H^2$:

$$
H^2 = 3^2 Z^2 + 3\cdot 4(ZX + XZ) + 4^2 X^2 = 9I + 12(0) + 16I = 25I.
$$

Thus $E^2 = 25$, giving energy eigenvalues $E = \pm 5$ (the Pythagorean triple $3^2 + 4^2 = 5^2$).

Inspect the structure of $H = \begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}$: at $m = 0$, $H = 3Z = \operatorname{diag}(3, -3)$ is diagonal and the two chiral eigenstates of $Z$ propagate independently without coupling; turning on $m = 4$ introduces the off-diagonal operator $mX$ that linearly couples the two chiral components (with coupling angular frequency scale $m/\hbar$). Keep **operator coupling** distinct from **mandatory state oscillation**: an energy eigenstate of $H = 3Z + 4X$ — such as $\frac{1}{\sqrt{5}}(2, 1)^\top$ for $E = +5$ or $\frac{1}{\sqrt{5}}(1, -2)^\top$ for $E = -5$ — is a stationary coherent superposition of both chiral components that evolves purely by the phase factor $e^{\mp 5it}$, keeping its chiral probabilities ($4/5$ and $1/5$) constant in time; coherent oscillations between the two chiral populations occur when the state is initialized in a definite-chirality basis vector (such as $(1, 0)^\top$, which superposes the $E = +5$ and $E = -5$ eigenstates). Here we treat $H$ strictly as an exact $2\times 2$ Hermitian matrix model: we do not assign an unconditional stochastic reflection rate to measurements, nor do we conflate this two-dimensional pedagogical matrix with full four-dimensional Dirac dynamics.
:::

::: {.figure src="ch18-chiral-levels"}
**The mass pushes the two chiral levels $\pm 3$ apart to $\pm 5$.** Left column, $m = 0$: the bar at $E = +3$ is all blue (upper component, $Z = +1$) and the bar at $E = -3$ all striped orange (lower component, $Z = -1$). Right column, $m = 4$: the bars are pushed to $E = \pm 5$; the $+5$ bar is $4/5$ blue and $1/5$ striped orange, and the $-5$ bar the other way round. Each energy eigenstate is now a fixed-ratio mixture of the two chiral components.
:::

The $4/5$ and $1/5$ of the $+5$ bar do not change in time; started in the pure upper component $(1, 0)^\top$, the upper population swings back and forth instead.

::: {.figure src="ch18-chiral-precession"}
**Started in the pure upper component, the upper population swings back and forth; started in an energy eigenstate, it stands still.** Left, the $x$–$z$ section of the Bloch sphere: the violet axis points along $(4, 0, 3)/5$, the direction of $H = 3Z + 4X$, and the violet dot at its tip is the eigenstate of $E = +5$; the amber arrow is the pure upper component $(1, 0)^\top$, and the circle it sweeps about the violet axis is seen edge-on as a dashed amber segment, whose cyan shadow on the $z$ axis runs from $P = 1$ to $P = 9/25$. Right: the cyan curve is the upper population started from $(1, 0)^\top$, swinging between $1$ and $9/25$; the flat violet line starts from the eigenstate $\tfrac{1}{\sqrt{5}}(2, 1)^\top$ and stays at $4/5$ ([@ex-chiral-two-by-two]). The curves are computed point by point from the $2\times 2$ matrix.
:::

::: {.remark #rem-dirac-zitterbewegung-literature title="Four-Dimensional Dirac Equation and Zitterbewegung Frequencies (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** In $(1 + 3)$-dimensional Minkowski spacetime, linearizing $E^2 - p_x^2 - p_y^2 - p_z^2 = m^2$ requires four mutually anticommuting operators, realized by $4\times 4$ Dirac gamma matrices satisfying the Clifford algebra relations

$$
\gamma^\mu \gamma^\nu + \gamma^\nu \gamma^\mu = 2\eta^{\mu\nu} I_4 \qquad (\mu, \nu \in \{0, 1, 2, 3\}),
$$

where the mass term $m$ couples left-handed and right-handed two-component Weyl spinors.

In the physics literature, three distinct quantities must be kept carefully separate:

1. **The chiral coupling frequency $\omega_{\mathrm{couple}} = mc^2/\hbar$**, which sets the matrix element coupling left- and right-handed chiral components in the Dirac Hamiltonian;
2. **The rest-scale free-Dirac Zitterbewegung angular frequency $\omega_{\mathrm{Z}} = 2mc^2/\hbar$**, which arises from interference between positive-energy ($+mc^2$) and negative-energy ($-mc^2$) components separated by the energy gap $2mc^2$;
3. **The per-step reversal amplitude in Feynman's $1+1$-dimensional checkerboard path integral**, where each lattice step carries a complex amplitude weight $i\varepsilon mc^2/\hbar$ rather than a classical Markov reflection probability.

See R. P. Feynman & A. R. Hibbs, *Quantum Mechanics and Path Integrals* (McGraw–Hill, 1965); and D. Hestenes, *Space-Time Algebra* (Gordon and Breach, 1966).
:::

## 18.2 Plaquette transport and commutators {#sec-curvature-plaquette}

Now take the next geometric step: when a quantum state carrying an internal phase moves from one site to a neighboring site, how do we compare phases across the step?

In gauge theory, comparing states across separated points requires a **parallel transport operator** $U$. In any associative ring $B$, suppose transporting past an observable or field element $f$ intertwines $f$ with a shifted element $\mathit{translated}$ via semiconjugacy ([`SemiconjBy`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula)): $U f = \mathit{translated} \cdot U$. What is the commutator $U f - f U$ measuring the discrepancy between acting with $f$ before transport versus after transport?

The Lean module `CovariantCommutator` shows that in any ring whatsoever, this commutator factors into the shift difference $(\mathit{translated} - f)$ multiplied on the right by the transporter $U$.

::: {.proposition #prop-covariant-commutator title="Covariant commutator factorization" lean="D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula"}
Let $B$ be any type equipped with a ring structure (`Ring B`, without assuming commutativity, a topology, or a norm), and let $U, f, \mathit{translated} \in B$. If $\operatorname{SemiconjBy}\;U\;f\;\mathit{translated}$ holds (that is, $U \cdot f = \mathit{translated} \cdot U$), then

$$
U \cdot f - f \cdot U = (\mathit{translated} - f) \cdot U.
$$
:::

::: proof
By the semiconjugacy hypothesis `hcov : SemiconjBy U f translated`, we have $U \cdot f = \mathit{translated} \cdot U$. Right distributivity of multiplication over subtraction (`sub_mul`) in `Ring B` gives

$$
(\mathit{translated} - f) \cdot U = \mathit{translated} \cdot U - f \cdot U = U \cdot f - f \cdot U.
$$

The full proof is checked by the Lean kernel.
:::

Notice the generality and restraint of [@prop-covariant-commutator]: `translated` is an abstract ring element satisfying $Uf = \mathit{translated}\,U$, and must not be automatically interpreted as a differentiable spacetime translation operator unless additional continuum structure is supplied. When two transport steps along distinct directions are composed around the four edges of an elementary square (a **plaquette**), the failure of transport to commute around the closed boundary measures gauge curvature.

::: {.remark #rem-gauge-holonomy-literature title="Covariant Derivative Commutators, Non-Abelian Holonomy, and the Aharonov–Bohm Effect (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** In continuum differential geometry and Yang–Mills gauge theory, writing the covariant derivative in the mathematical connection convention $D_\mu = \partial_\mu + A_\mu$ expresses the curvature two-form components directly as the commutator

$$
F_{\mu\nu} = [D_\mu, D_\nu] = \partial_\mu A_\nu - \partial_\nu A_\mu + [A_\mu, A_\nu].
$$

When written in terms of the physical electromagnetic or gauge potential $D_\mu = \partial_\mu - \frac{iq}{\hbar} A^{\mathrm{phys}}_\mu$, the commutator becomes $[D_\mu, D_\nu] = -\frac{iq}{\hbar} F^{\mathrm{phys}}_{\mu\nu}$ (in the abelian $U(1)$ case $[A_\mu, A_\nu] = 0$, and the line integral around a closed loop yields the magnetic flux phase shift $\Delta\varphi = q\Phi_B/\hbar$ of the Aharonov–Bohm effect). In continuum lattice-gauge approximations, integrating a smooth gauge potential counter-clockwise around an oriented elementary plaquette spanned by small displacements $\Delta x^\mu$ and $\Delta x^\nu$ (with fixed indices $\mu, \nu$ not summed) yields the small-plaquette asymptotic expansion
$$
U_\square = \exp\left(\frac{iq}{\hbar} F^{\mathrm{phys}}_{\mu\nu}\Delta x^\mu \Delta x^\nu\right) + O\bigl(\norm{\Delta x}^3\bigr) \qquad (\text{continuum small-plaquette approximation}).
$$

For a non-abelian gauge group, closed-loop holonomy transforms by basepoint conjugation $U_\square \mapsto g_0 U_\square g_0^{-1}$, so only its **conjugacy class** or Wilson loop trace $\Tr U_\square$ is gauge-invariant. The continuum small-plaquette expansion above belongs to differential-geometric approximation theory, whereas the frozen Lean theorems in the next two sections ([@thm-tree-phase-transport] and [@cor-anchored-phase-classification]) apply strictly to exact discrete abelian unit-circle phases $\operatorname{Circle} = U(1)$ on named graphs without any continuum limit, and must not be promoted into continuum non-abelian Yang–Mills theorems. See Y. Aharonov & D. Bohm, *Phys. Rev.* **115**, 485 (1959), DOI: [10.1103/PhysRev.115.485](https://doi.org/10.1103/PhysRev.115.485); and K. G. Wilson, *Phys. Rev. D* **10**, 2445 (1974), DOI: [10.1103/PhysRevD.10.2445](https://doi.org/10.1103/PhysRevD.10.2445).
:::

::: {.remark #rem-actual-small-loop-cubic-remainder title="A cubic remainder for actual small-loop transport (Manual application, not formalized in this book)"}
**Manual application, not formalized in this book.** The preceding plaquette approximation admits a uniform error bound in a precise local matrix model. We solve the parallel transport equation on each edge of the same connection and then compute the closed product; the four edge transports are not freely assigned lattice data. Authors and reviewers are responsible for the derivation below. This complete inference has no corresponding Lean kernel proof or axiom-closure verification here; generic transport existence, Taylor bounds, and exponential tail estimates do not by themselves formalize their combined application to this loop.

Let $n\geq1$, let $\Omega\subset\mathbb{R}^4$ be open, and let $A=\sum_{k=0}^3 A_k\,dx^k$ be a smooth matrix-valued one-form with skew-Hermitian coefficients $A_k(y)\in M_n(\mathbb{C})$, so $A_k(y)^*=-A_k(y)$. Fix $x\in\Omega$ and distinct coordinate directions $\mu,\nu$. Use $D_k=\partial_k+A_k$ and write

$$
F=F_{\mu\nu}(x)
=\bigl(\partial_\mu A_\nu-\partial_\nu A_\mu+[A_\mu,A_\nu]\bigr)(x).
$$

All matrices carry the operator norm $\|\cdot\|_{\mathrm{op}}$ induced by the standard Hermitian inner product on $\mathbb{C}^n$; $\exp Z=\sum_{m=0}^{\infty}Z^m/m!$ is the ordinary matrix power-series exponential. Every constant below is chosen from this fixed local model before choosing the side lengths $s,t$. The conclusion is that there exist $C\geq0$ and $\delta>0$ such that, for all $s,t\geq0$ with $s+t<\delta$, the positive rectangle

$$
x\longrightarrow x+s e_\mu
\longrightarrow x+s e_\mu+t e_\nu
\longrightarrow x+t e_\nu\longrightarrow x
$$

lies in $\Omega$, and each edge has a unique actual parallel transport solution, initially $I$ on the first edge and inheriting the preceding terminal matrix on every subsequent edge. Its final value $H$ satisfies

$$
\|H-\exp(-stF)\|_{\mathrm{op}}\leq C(s+t)^3.
$$

**A common neighborhood and actual edge solutions.** Choose $R>0$ with $\overline B(x,2R)\subset\Omega$, then fix $0<\delta\leq\min(R,1)$. For $y\in\overline B(x,R)$, $|h|\leq\delta$, and $0\leq u\leq1$, every signed coordinate edge $y+uh e_k$ remains in the larger closed ball. Smoothness and compactness give common constants $M_0,M_1,M_2\geq0$, chosen to bound all coefficients on that ball:

$$
\|A_k\|_{\mathrm{op}}\leq M_0,\qquad
\|DA_k\|\leq M_1,\qquad
\|D^2A_k\|\leq M_2.
$$

The last two norms use Euclidean input norms and the matrix operator norm on the output. For $\gamma(u)=y+uh e_k$, set $K_h(u)=-hA_k(y+uh e_k)$ and recursively define

$$
\begin{aligned}
T_0(u)&=I,\\
T_m(u)&=\int_0^u K_h(v)T_{m-1}(v)\,dv\quad(m\geq1),\\
W_k(y,h;u)&=\sum_{m=0}^{\infty}T_m(u),\qquad
U_k(y,h)=W_k(y,h;1).
\end{aligned}
$$

Iterated integration gives $\|T_m(u)\|_{\mathrm{op}}\leq(M_0|h|u)^m/m!$, so the series converges uniformly. Substituting the series into the integral equation and integrating term by term gives $W_k(u)=I+\int_0^u K_h(v)W_k(v)\,dv$. The integrand is continuous, hence $W_k$ is $C^1$ and $W_k'=K_hW_k$. For any inherited initial matrix $P$, the function $V(u)=W_k(y,h;u)P$ therefore actually solves

$$
V'(u)=-A(\gamma(u))[\gamma'(u)]V(u),\qquad V(0)=P.
$$

For two solutions with the same initial value, iterating the integral equation for their difference $Z$ gives $\|Z(u)\|_{\mathrm{op}}\leq\sup_{[0,1]}\|Z\|_{\mathrm{op}}(M_0|h|u)^m/m!$. Letting $m\to\infty$ proves uniqueness. This is the usual Dyson construction and linear ODE uniqueness argument: existence of the actual transport has been constructed, rather than assumed. In particular, $W_k=U_k=I$ when $h=0$.

**A uniform second-order expansion for signed edges.** Temporarily write $f(u)=A_k(y+uh e_k)$, $c=A_k(y)$, and $d=\partial_kA_k(y)$. Taylor's integral remainder for the first integral term gives

$$
\left\|-h\int_0^1 f(u)\,du+hc+\frac{h^2}{2}d\right\|_{\mathrm{op}}
\leq\frac{M_2}{6}|h|^3.
$$

The second Dyson term is $h^2\int_0^1\int_0^u f(u)f(v)\,dv\,du$. The identity

$$
f(u)f(v)-c^2=(f(u)-c)f(v)+c(f(v)-c)
$$

preserves multiplication order. Together with $\|f(u)-c\|_{\mathrm{op}}\leq M_1|h|u$, it bounds the difference from $h^2c^2/2$ by

$$
M_0M_1|h|^3\int_0^1\int_0^u(u+v)\,dv\,du
=\frac{M_0M_1}{2}|h|^3.
$$

The tail of order at least three satisfies

$$
\left\|\sum_{m\geq3}T_m(1)\right\|_{\mathrm{op}}
\leq\sum_{m\geq3}\frac{(M_0|h|)^m}{m!}
\leq\frac{e^{M_0\delta}M_0^3}{6}|h|^3.
$$

Adding these bounds and taking $K=M_2/6+M_0M_1/2+e^{M_0\delta}M_0^3/6$ yields, uniformly for all the specified $y,k$ and positive, negative, or zero $h$,

$$
\left\|U_k(y,h)-I+hc-\frac{h^2}{2}(c^2-d)\right\|_{\mathrm{op}}
\leq K|h|^3.
$$

**The four actual edge expansions and their order.** Write $a=A_\mu(x)$, $b=A_\nu(x)$, $a_\ell=(\partial_\ell A_\mu)(x)$, and $b_\ell=(\partial_\ell A_\nu)(x)$. In positive path order, take

$$
\begin{aligned}
U_1&=U_\mu(x,s),&
U_2&=U_\nu(x+s e_\mu,t),\\
U_3&=U_\mu(x+s e_\mu+t e_\nu,-s),&
U_4&=U_\nu(x+t e_\nu,-t).
\end{aligned}
$$

Set $\rho=s+t<\delta$. All these basepoints lie in the smaller closed ball. To move each edge expansion to the common basepoint $x$, use, for the required displacements $z$ with $\|z\|\leq\rho$,

$$
\begin{aligned}
\|A_k(x+z)-A_k(x)-DA_k(x)z\|_{\mathrm{op}}
&\leq\tfrac12M_2\rho^2,\\
\|A_k(x+z)^2-A_k(x)^2\|_{\mathrm{op}}
&\leq2M_0M_1\rho,\\
\|\partial_kA_k(x+z)-\partial_kA_k(x)\|_{\mathrm{op}}
&\leq M_2\rho.
\end{aligned}
$$

The first error is multiplied by $|h|$, and the other two by $h^2/2$; each contribution is bounded by a fixed constant times $\rho^3$. Thus the common choice $K'=K+M_0M_1+M_2$ gives

$$
\begin{aligned}
U_1&=I-sa+\tfrac12s^2(a^2-a_\mu)+R_1,\\
U_2&=I-tb-stb_\mu+\tfrac12t^2(b^2-b_\nu)+R_2,\\
U_3&=I+sa+\tfrac12s^2(a^2+a_\mu)+sta_\nu+R_3,\\
U_4&=I+tb+\tfrac12t^2(b^2+b_\nu)+R_4,\\
\|R_j\|_{\mathrm{op}}&\leq K'\rho^3\quad(j=1,2,3,4).
\end{aligned}
$$

The third edge runs left from the upper-right corner and the fourth runs down; their positive signs follow automatically from signed $h$. Let $W_j(u)$ denote the corresponding identity-initialized solution on edge $j$. The solutions with inherited initial matrices are successively $W_1$, $W_2U_1$, $W_3U_2U_1$, and $W_4U_3U_2U_1$, so the actual terminal product is indeed $H=U_4U_3U_2U_1$.

**A bounded product remainder, beyond order notation.** Write $U_j=P_j+R_j$, where $P_j=I+L_j+Q_j$ is the displayed polynomial of degrees one and two. Choose a common constant $B\geq1$ bounding all $\|U_j\|_{\mathrm{op}}$ and $\|P_j\|_{\mathrm{op}}$: the Dyson bound gives $e^{M_0\delta}$ for the former, while fixed coefficients and $\rho\leq1$ bound the latter. With empty products interpreted as $I$, telescoping gives

$$
H-P_4P_3P_2P_1
=\sum_{j=1}^4 U_4\cdots U_{j+1}R_jP_{j-1}\cdots P_1,
$$

whose norm is at most $4B^3K'\rho^3$. The linear terms in the polynomial product cancel, and its quadratic terms are explicitly

$$
\begin{aligned}
\sum_j Q_j&=s^2a^2+t^2b^2+st(a_\nu-b_\mu),\\
\sum_{i>j}L_iL_j&=-s^2a^2-t^2b^2+st(ba-ab),\\
\sum_j Q_j+\sum_{i>j}L_iL_j&=-stF.
\end{aligned}
$$

The remaining polynomial is a finite sum $\sum_{3\leq p+q\leq8}s^pt^q C_{pq}$ over nonnegative integers $p,q$, with coefficient matrices determined solely by the fixed $a,b,a_\ell,b_\ell$. Choose $C_{\mathrm{pol}}=\sum\|C_{pq}\|_{\mathrm{op}}$. Since $s^pt^q\leq\rho^{p+q}\leq\rho^3$, this remainder has norm at most $C_{\mathrm{pol}}\rho^3$. Consequently,

$$
\|H-I+stF\|_{\mathrm{op}}\leq C_0\rho^3,
\qquad C_0=4B^3K'+C_{\mathrm{pol}}.
$$

Finally, the ordinary matrix exponential tail gives

$$
\begin{aligned}
\|\exp(-stF)-I+stF\|_{\mathrm{op}}
&\leq\tfrac12e^{st\|F\|_{\mathrm{op}}}(st\|F\|_{\mathrm{op}})^2\\
&\leq\tfrac12e^{\delta^2\|F\|_{\mathrm{op}}}\|F\|_{\mathrm{op}}^2\rho^4.
\end{aligned}
$$

Take $C=C_0+e^{\delta^2\|F\|_{\mathrm{op}}}\|F\|_{\mathrm{op}}^2/2$. The triangle inequality and $\rho\leq1$ absorb the quartic term into the cubic bound, proving the stated conclusion. None of $R,\delta,M_0,M_1,M_2,K,K',B,C_{\mathrm{pol}},C$ is reselected as $s,t$ vary. Zero side lengths are included: zero-edge transport is $I$. For any edge, the time-reversed solution $W_k(y,h;1-u)$ and $W_k(y+h e_k,-h;u)U_k(y,h)$ satisfy the same reversed-edge ODE and both equal $U_k(y,h)$ at $u=0$. Uniqueness at $u=1$ gives

$$
U_k(y+h e_k,-h)U_k(y,h)=I.
$$

Thus when $s=0$ or $t=0$, the forward and reverse edges cancel exactly, giving $H=I$, and the estimate still holds.

**Literature and scope.** Theorem 8 of R. L. Karp, F. Mansouri, and J. S. Rno, `hep-th/9903221v1` (DOI: [10.48550/arXiv.hep-th/9903221](https://doi.org/10.48550/arXiv.hep-th/9903221)), gives an ordered curvature surface-integral relation, rather than the literal uniform cubic bound stated here. Its Eq. (48) gives $-F$ under $(A_1,A_0)=(-A_\mu,-A_\nu)$; the indices and path ordering in Eqs. (49)–(50) must be read with the paper's conventions, whereas the ODE and edge order above fix our sign directly. Equation (1.1) of [arXiv:2004.04700v2](https://arxiv.org/abs/2004.04700v2) (DOI: [10.1088/1361-6382/abb874](https://doi.org/10.1088/1361-6382/abb874)) gives only a square-loop $o(\varepsilon^2)$ asymptotic, not this uniform cubic estimate in two side lengths. The quantitative bound here is the manual application written out above; neither these papers nor generic estimates supply formal verification of this inference. In the physical-potential convention, $-stF=(iq/\hbar)stF^{\mathrm{phys}}_{\mu\nu}(x)$, consistent with the phase and orientation in the preceding remark. The scope remains actual parallel transport of one smooth skew-Hermitian matrix connection in a fixed neighborhood. The constants are local; the argument supplies no global uniform bound, physical verification, or continuum limit for an arbitrary lattice model.
:::

**Recovering connection parameters from finite rectangles.** The small-loop estimate explains how curvature enters transport. With constant $\mathfrak{su}(2)$ connection coefficients in two coordinate directions, three finite loops also recover some of the connection parameters. In the transport equation above, take the coefficients to be $-\alpha u$ and $-\beta v$, where $\alpha,\beta\ge0$ and $u,v$ are unit pure quaternions. For positive side lengths $s,t$, the accumulated angles are $a=s\alpha$ and $b=t\beta$. The angle bounds below apply to these accumulated angles. The positive-edge transports are $A=\cos a+u\sin a$ and $B=\cos b+v\sin b$. The transport equation above gives $B^{-1}A^{-1}BA$ for the positively oriented loop. Subtract its normalized trace from one, or equivalently subtract the scalar part of the unit quaternion from one. Denote the readings for the full rectangle and the two rectangles with one side halved by $R,P,Q$, with $P$ corresponding to the first side.

::: {.theorem #thm-constant-su2-three-rectangle-inverse title="Three rectangle readings recover the parameters" lean="D5/S3/Quantum/Gauge/ConstantSU2Plaquette.inverse_readings D5/S3/Quantum/Gauge/ConstantSU2Plaquette.positive_image"}
If $0<a,b<\pi$ and $\kappa=1-(u\cdot v)^2>0$, then the three readings are positive and

$$
x=\frac{R}{2P}-1=\cos a,\qquad y=\frac{R}{2Q}-1=\cos b,\qquad
\kappa=\frac{R}{D(x,y)},\qquad D(x,y)=2(1-x^2)(1-y^2).
$$

A positive triple is realizable on this branch exactly when $x,y\in(-1,1)$ and $R\le D(x,y)$. The angles $\arccos x,\arccos y$ attain it.
:::

::: {.proof #pf-constant-su2-three-rectangle-inverse}
A unit quaternion $U$ has $1-\operatorname{Re}U=\|U-1\|^2/2$. Multiplying the group commutator minus one by unit factors preserves its norm and gives the difference $BA-AB$. For pure axes, $uv-vu=2u\times v$ and $\|u\times v\|^2=1-(u\cdot v)^2$. Hence $R=2\kappa\sin^2a\sin^2b$. The formulas for $P$ and $Q$ replace the appropriate angle by its half. The half-angle identity gives the two cosines, followed by $\kappa=R/D(x,y)$. For a positive triple satisfying the stated inequalities, take $a=\arccos x$, $b=\arccos y$ and unit axes with dot product $\sqrt{1-\kappa}$. The forward formulas give all three readings.

The full proof is checked by the Lean kernel.
:::

On this angle branch, the known side lengths give the coefficient magnitudes $\alpha=a/s$ and $\beta=b/t$. The readings also determine the squared dot product of the axes.

::: {.theorem #thm-constant-su2-rectangle-omission title="Zero readings and incomplete readouts on the short-angle branch" lean="D5/S3/Quantum/Gauge/ConstantSU2Plaquette.blind_iff D5/S3/Quantum/Gauge/ConstantSU2Plaquette.short_image D5/S3/Quantum/Gauge/ConstantSU2Plaquette.omission_fibers"}
For $0\le a,b\le\pi/2$, all three readings vanish exactly when $a=0$, $b=0$ or the axes are collinear. The short-angle image consists of the zero triple and the positive triples satisfying the preceding image conditions with $x,y\ge0$. Now consider a positive short-angle triple with $0<x,y<1$ and $R<D(x,y)$. Each omitted reading can vary throughout a small open interval while the other two stay fixed. All three perturbations are realizable and every nonzero change gives a different recovered $(x,y,\kappa)$.
:::

::: {.proof #pf-constant-su2-rectangle-omission}
On $[0,\pi/2]$, the sine vanishes only at zero, and the product formula for $R$ forces one zero angle or $\kappa=0$. Each such case also zeros $P$ and $Q$. The strict image inequalities persist under small perturbations by continuity, and substituting the recovered parameters into the forward formula recovers the three perturbed readings.

The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-constant-su2-rectangle-stability title="Stability of the three-reading inverse" lean="D5/S3/Quantum/Gauge/ConstantSU2Plaquette.inverse_stable"}
For two positive short-angle triples with full readings $R,R'$ and $\max(R,R')\ge\rho>0$, let $\varepsilon$ be their maximum absolute difference between corresponding readings. The two cosines differ by at most $10\varepsilon/\rho$, and the two $\kappa$ values differ by at most $(1/\rho+40/\rho^2)\varepsilon$.
:::

::: {.proof #pf-constant-su2-rectangle-stability}
Choose the order so $R\ge\rho$. Subtract $2P(1+x)=R$ and $2P'(1+x')=R'$ to obtain $2P(x-x')=(R-R')-2(1+x')(P-P')$. Since $P\ge\rho/4$, the first cosine bound follows, and the formula for $Q$ gives the second. On $[0,1]^2$ the absolute partial derivatives of $D$ sum to at most $4$, which bounds $|D-D'|$ by $40\varepsilon/\rho$. Finally $D(\kappa-\kappa')=R-R'-\kappa'(D-D')$, with $D\ge R\ge\rho$ and $0<\kappa'\le1$.

The full proof is checked by the Lean kernel.
:::

The next section uses $U(1)$ edge phases as the direct inputs of a graph model.

## 18.3 Phase transport on a selected spanning tree {#sec-tree-gauge-transport}

Let us now analyze abelian $U(1)$ gauge fields on an arbitrary graph completely, without a single continuum approximation.

Let $V$ be any vertex type and $E$ any named directed edge type (in this section, **no finiteness assumption is required on $V$ or $E$**), with source and target maps $s, t : E \to V$. Each directed edge $e \in E$ carries a phase $u(e) \in \operatorname{Circle} = \{z \in \mathbb{C} \mid |z| = 1\}$. Under a vertex gauge transformation $g : V \to \operatorname{Circle}$, edge phases transform via

$$
\operatorname{gauge}(s, t, g, u)(e) = g\bigl(t(e)\bigr) \cdot u(e) \cdot g\bigl(s(e)\bigr)^{-1}.
$$

::: {.viz src="lattice-gauge-loop" preset="twist" height="500"}
**Twist one corner, and the phases on its two edges run through every value.** On a single square only corner 1 turns, a full circle (the amber gauge hand): the hands on $e_0$ and $e_1$ turn opposite ways, each passing $1, i, -1, -i$, and the faint arcs are the angles they have swept; the magenta loop phase at the centre stays at $i$, with no arc on its dial.
:::

For a single open edge with distinct, unanchored endpoints, $g$ can rotate the phase at each endpoint independently, so the edge phase is not gauge-invariant by itself. To synchronize phases across the graph, we select a **named spanning tree** (`NamedSpanningTree`) $T \subseteq E$ and a reference root vertex $r \in V$:

- Every tree edge $e \in T$ is non-loop ($\forall e \in T,\; s(e) \neq t(e)$);
- The undirected endpoint map $e \mapsto \{s(e), t(e)\}$ is injective on $T$ (no parallel tree edges);
- The simple support graph $\operatorname{treeSupport}(s, t, T)$ is a connected acyclic tree (`IsTree`), while non-tree edges $e \notin T$ outside $T$ may freely include parallel edges and self-loops.

In $\operatorname{treeSupport}(s, t, T)$, every vertex $a \in V$ is connected to the root $r$ by a unique simple tree path $\operatorname{rootPath}(ht, r, a)$. Multiplying the edge phases along this unique tree path (multiplying by $u(e)$ along forward steps and $u(e)^{-1}$ along reverse steps) defines the **root-to-vertex tree phase** `rootPhase` $\operatorname{rootPhase}(ht, r, u, a) \in \operatorname{Circle}$. Our next theorem establishes all six fundamental properties of tree phase transport.

::: {.figure src="ch18-root-path"}
**The tree phase multiplies along the one tree path.** Cyan is the spanning tree $T$; the grey dashed edges are the chords outside it, among them a self-loop and an edge parallel to a tree edge. The thick cyan path from the root $r$ to $a$ runs through $e_1$, $e_2$, $e_3$: walking with an edge's arrow multiplies by $u(e)$, walking against it ($e_2$) by $u(e)^{-1}$, so $\operatorname{rootPhase}(a) = u(e_1)\,u(e_2)^{-1}\,u(e_3)$.
:::

::: {.theorem #thm-tree-phase-transport title="Selected-tree phase transport" lean="D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport"}
Let $V$ and $E$ be arbitrary types, $s, t : E \to V$ source and target maps, $T \subseteq E$ a selected subset of edges, $ht : \operatorname{NamedSpanningTree}\;s\;t\;T$ a named spanning tree, and $r \in V$ a root vertex. For edge phase fields valued in $\operatorname{Circle} = U(1)$, all six properties hold simultaneously:

1. **Root normalization**: For all $u : E \to \operatorname{Circle}$, $\operatorname{rootPhase}\;ht\;r\;u\;r = 1$;
2. **Tree-edge reconstruction**: For all $e \in T$ and all $u : E \to \operatorname{Circle}$,

$$
\operatorname{rootPhase}\;ht\;r\;u\;\bigl(t(e)\bigr) = u(e) \cdot \operatorname{rootPhase}\;ht\;r\;u\;\bigl(s(e)\bigr);
$$

3. **Endpoint gauge covariance**: For all vertex gauges $g : V \to \operatorname{Circle}$, all edge fields $u : E \to \operatorname{Circle}$, and all vertices $a \in V$,

$$
\operatorname{rootPhase}\;ht\;r\;(\operatorname{gauge}\;s\;t\;g\;u)\;a = g(a) \cdot \operatorname{rootPhase}\;ht\;r\;u\;a \cdot g(r)^{-1};
$$

4. **Continuity**: For all $a \in V$, the evaluation map $u \mapsto \operatorname{rootPhase}\;ht\;r\;u\;a$ is continuous with respect to the product topology;
5. **Pointwise multiplicativity**: For all $u, w : E \to \operatorname{Circle}$ and all $a \in V$,

$$
\operatorname{rootPhase}\;ht\;r\;(u \cdot w)\;a = \operatorname{rootPhase}\;ht\;r\;u\;a \cdot \operatorname{rootPhase}\;ht\;r\;w\;a;
$$

6. **Trivial field preservation**: For all $a \in V$, $\operatorname{rootPhase}\;ht\;r\;1\;a = 1$.
:::

::: proof
In $\operatorname{treeSupport}(s, t, T)$, the unique simple path from $r$ to $r$ is the empty walk `.nil`, giving transport product $1$ (property 1). For any tree edge $e \in T$, appending $e$ to the tree path from $r$ to $s(e)$ shares the same reduced tree path as $\operatorname{rootPath}(ht, r, t(e))$, cancelling backtracking steps to yield $\operatorname{rootPhase}(t(e)) = u(e)\operatorname{rootPhase}(s(e))$ (property 2). Inducting along any walk shows that intermediate gauge factors $g(v)^{-1}g(v) = 1$ telescope at every internal vertex, leaving only the endpoint factors $g(a)$ and $g(r)^{-1}$ (property 3). Because each fixed tree path has finite length and $\operatorname{Circle}$ is a compact abelian topological group, continuity, multiplicativity, and preservation of the identity field $1$ (properties 4–6) follow by induction along the walk. The full proof is checked by the Lean kernel.
:::

Working the commutator of 18.2 and the tree transport above by hand on one small map shows exactly what the next section pursues: the phases on tree branches can be renamed away, while the turn that comes back around a loop cannot.

::: {.film src="force-is-curvature"}
**What a loop leaves behind (2 min 30 s).** The film opens with an amber arrow carried around a city block, turning only on the two streets signed $+30^\circ$ and $+60^\circ$, and a violet "dial on the wall of the universe" that gets struck out; this opening and the exchange-rate story that follows are labelled as pictures. Two houses and the swap $U = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ act on the field $f = \operatorname{diag}(2, 5)$: reading then stepping and stepping then reading differ by the amber $\begin{pmatrix} 0 & 3 \\ -3 & 0 \end{pmatrix}$, which is $(f' - f)U$ with $f' = \operatorname{diag}(5, 2)$ ([@prop-covariant-commutator]). On a map of five towns and six roads, each road's dial is a unit complex number; when the blue rename pointer turns town 2, the three roads touching it re-quote together. With capital $r$ and the four cyan tree roads, the root phases are $1, i, i, -i, i$; the three rules (the capital gets $1$, each tree road adds its own turn, a rename touches only the two ends) appear in the green frame (properties 1–3 of [@thm-tree-phase-transport]), and the telescoping of the towns in between follows in an amber frame. After renaming each town by its inverse root phase, the cyan tree roads all read $1$ and the two magenta dashed roads outside the tree keep $i$ and $-1$: the magenta square, read along $e_5$ (the magenta loop arrow), gives $i$, and the outer loop gives $-1$. Under further arbitrary renames every dial turns, while the magenta readout, recomputed from the current dials, keeps both loop products at $i$ and $-1$, a step that follows directly from property 3. All numbers in the film are computed on screen; "curvature" for the turn around the smallest loops and "holonomy" for bigger ones are the physics names, and matching it with a field strength, as well as continuum gauge fields that do not commute, are literature results not formalized in this book.
:::

## 18.4 Loop phases and anchored gauge equivalence {#sec-gauge-loop-coordinates}

Look closely at property 3 of [@thm-tree-phase-transport]: under a gauge transformation $g$, the tree transport phase to vertex $a$ transforms as $g(a)\cdot\operatorname{rootPhase}(u, a)\cdot g(r)^{-1}$. Two immediate invariants jump out:

- For every **non-tree chord edge** $e \notin T$, traversing the unique tree path from $r$ to $s(e)$, crossing $e$ itself, and returning along the tree from $t(e)$ to $r$ forms a **fundamental closed loop** whose phase $\operatorname{rootPhase}(u, s(e))\,u(e)\,\operatorname{rootPhase}(u, t(e))^{-1}$ cancels both $g(s(e))$ and $g(t(e))$ identically.

::: {.viz src="lattice-gauge-loop" preset="chord" height="500"}
**The fundamental loop of a chord ignores gauge transformations.** On two squares, the cyan spanning tree is the top and bottom rows and the leftmost column; the fundamental loop of the right-hand chord is the whole rectangle inside the dashed magenta line. Every corner except the root turns: every hand on an edge moves, and the faint arcs are the angles they sweep; yet the magenta hands of both squares and of the outer loop stay put, with no arc on their dials (property 3 of [@thm-tree-phase-transport]).
:::

- Moreover, if we fix a set of **reference anchor vertices** $R \subseteq V$ containing the root $r \in R$ and restrict gauge transformations to the **anchored gauge subgroup**

$$
\operatorname{anchoredGroup}(R) = \bigl\{\, g : V \to \operatorname{Circle} \;\big|\; \forall a \in R,\; g(a) = 1 \,\bigr\},
$$

then for every non-root anchor $a \in R \setminus \{r\}$, the root-to-anchor tree phase $\operatorname{rootPhase}(u, a)$ also becomes strictly invariant because $g(a) = g(r) = 1$!

::: {.viz src="lattice-gauge-loop" preset="anchor" height="500"}
**The tree-path phase between two anchors cannot be twisted.** On four squares, the root $r$ and the top-right corner $a$ are both locked squares and every other corner turns freely: each edge along the tree path $r \to a$ (the cyan band) moves (the faint arcs are the angles swept), yet the path phase shown by the cyan hand on the right stays put, with no arc on its dial.
:::

When $V$ and $E$ are finite (`[Fintype V] [Fintype E]`), [`AnchoredPhaseClassification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) packages these two families of invariants into the product coordinate space

$$
\operatorname{Coordinates}(T, R, r) = \bigl(\{e : E \mid e \notin T\} \to \operatorname{Circle}\bigr) \times \bigl(\{x : V \mid x \in R \land x \neq r\} \to \operatorname{Circle}\bigr),
$$

defines the continuous multiplicative coordinate homomorphism $\chi = \operatorname{coordinateHom}(ht, R, r)$ and its canonical section $\sigma = \operatorname{phaseSection}(s, t, T, R, r)$, and establishes the complete topological-group classification of anchored abelian gauge fields.

::: {.corollary #cor-anchored-phase-classification title="Anchored phase classification" lean="D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification"}
Let $V$ and $E$ be finite types (`[Fintype V] [Fintype E]`), $s, t : E \to V$, $T \subseteq E$, $ht : \operatorname{NamedSpanningTree}\;s\;t\;T$, $R \subseteq V$ an anchor set, and $r \in V$ with $r \in R$. Set $\chi = \operatorname{coordinateHom}\;ht\;R\;r$, $\sigma = \operatorname{phaseSection}\;s\;t\;T\;R\;r$, $N = \operatorname{range}(\operatorname{coboundary}\;s\;t\;R)$, and define the cardinalities $c = |\{e : E \mid e \notin T\}|$, $a = |\{x : V \mid x \in R \land x \neq r\}|$, $n = |V|$, $m = |E|$, and $k = |R|$. Then all of the following hold:

1. **Gauge invariance and exact orbit characterization**: For all $g \in \operatorname{anchoredGroup}(R)$ and $u : E \to \operatorname{Circle}$, $\chi(\operatorname{gauge}\;s\;t\;g\;u) = \chi(u)$; and for all $u, w : E \to \operatorname{Circle}$,

$$
\chi(u) = \chi(w) \iff \exists g \in \operatorname{anchoredGroup}(R),\; \operatorname{gauge}\;s\;t\;g\;u = w;
$$

2. **Continuous multiplicative section and kernel identity**: $\operatorname{RightInverse}\;\sigma\;\chi$ ($\chi \circ \sigma = \mathrm{id}$), $\sigma$ is continuous, and $\sigma(z \cdot z') = \sigma(z) \cdot \sigma(z')$ for all $z, z' \in \operatorname{Coordinates}(T, R, r)$; furthermore $\ker(\chi) = N$, and in the quotient group $(E \to \operatorname{Circle}) / N$,

$$
[u]_N = [w]_N \iff \exists g \in \operatorname{anchoredGroup}(R),\; \operatorname{gauge}\;s\;t\;g\;u = w;
$$

3. **Quotient topological-group isomorphism and separation**: There exists a topological-group isomorphism $q : ((E \to \operatorname{Circle}) / N) \simeq_{\mathrm{t}*} \operatorname{Coordinates}(T, R, r)$ satisfying $q([u]_N) = \chi(u)$ for all $u$ and $q^{-1}(z) = [\sigma(z)]_N$ for all $z$; the quotient $(E \to \operatorname{Circle}) / N$ is a `CompactSpace`, `T2Space` (Hausdorff), and `IsTopologicalGroup`, and $N$ is closed (`IsClosed`);
4. **Combinatorial dimension identities and torus isomorphism**:

$$
\begin{aligned}
|T| + 1 &= n, \qquad c + |T| = m, \qquad a + 1 = k, \qquad c + a + n = m + k, \\
c + a &= m + k - n, \qquad c = m + 1 - n, \qquad c + a = c + k - 1,
\end{aligned}
$$

and $\operatorname{Nonempty}\bigl(\operatorname{Coordinates}(T, R, r) \simeq_{\mathrm{t}*} (\operatorname{Fin}(m + k - n) \to \operatorname{Circle})\bigr)$.
:::

::: proof
By endpoint gauge covariance in [@thm-tree-phase-transport], the vertex gauge factors at $s(e)$ and $t(e)$ cancel in every fundamental chord loop $e \notin T$, while $g(a) = g(r) = 1$ at every anchor $a \in R$, so function extensionality (`Prod.ext` and `funext`) establishes $\chi(\operatorname{gauge}\;s\;t\;g\;u) = \chi(u)$; conversely, if $\chi(u) = \chi(w)$, defining the root-referenced vertex potential ratio $g(v) = \operatorname{rootPhase}(w, v)\cdot\operatorname{rootPhase}(u, v)^{-1}$ gives $g \in \operatorname{anchoredGroup}(R)$ (by root normalization and equality of non-root anchor coordinates) and satisfies $\operatorname{gauge}\;s\;t\;g\;u = w$ edge-by-edge (`funext e`, using property 2 `hedge` on tree edges and chord coordinate equality outside $T$). For the canonical section $\sigma(z) = \operatorname{gauge}(s, t, \operatorname{sectionPotential}(z), \operatorname{sectionLoops}(z))$, because `sectionLoops` is identically $1$ on $T$, its tree transport `rootPhase` is identically $1$, so endpoint gauge covariance gives $\operatorname{rootPhase}(\sigma(z), v) = \operatorname{sectionPotential}(z, v)$, proving $\chi(\sigma(z)) = z$ (`RightInverse`) and $\ker(\chi) = N$ (claims 1–2). Because $\chi$ and $\sigma$ are continuous homomorphisms between compact Hausdorff abelian topological groups with $\chi \circ \sigma = \mathrm{id}$, the quotient homomorphism $q$ is a homeomorphic group isomorphism (claim 3). Finally, a spanning tree on $n$ vertices has $|T| = n - 1$ edges, leaving $c = m - |T| = m + 1 - n$ non-tree chords and $a = k - 1$ non-root anchors, so the coordinate torus has dimension $c + a = m + k - n$ (claim 4). The full proof is checked by the Lean kernel.
:::

::: {.viz src="lattice-gauge-loop" preset="two" height="500"}
**Multiply the loop phases of two neighbouring squares and you get the outer loop.** On two squares only the shared middle edge turns (amber): the magenta hand of the left square turns by $+150^\circ$, the right square by $-150^\circ$ (the faint magenta arcs), and the magenta hand of the outer loop does not move and has no arc. The shared edge is walked in opposite directions in the two squares and cancels in the product, so only $c = m + 1 - n = 7 + 1 - 6 = 2$ of the three loops are independent (claim 4 of [@cor-anchored-phase-classification]).
:::

**Which phase products suffice?** Let $p,q$ be the two plaquette phases in turns, so the phase of the outer boundary is $p+q$ modulo $1$. If the two readings are $p$ and $p+q$, subtracting recovers $q$. If the readings are $p+q$ and $p-q$, the pair $(p+\tfrac12,q+\tfrac12)$ gives precisely the same readings. In fact these are the only two possibilities for a given pair of readings. The difference of two solutions must satisfy $2\Delta p=2\Delta q=0$ and $\Delta p=\Delta q$ in $\mathbb R/\mathbb Z$. By [@cor-anchored-phase-classification], both possibilities correspond to actual gauge classes with only the root anchored.

To see what happens to errors, write $\mathbb T=\mathbb R/\mathbb Z$, with each phase measured in turns. Set $d_{\mathbb T}(x,y)=\min_{k\in\mathbb Z}|x-y-k|$ for any real lifts of $x,y$, and use the maximum of these distances on tuples. An integer matrix $A$ acts by sums in $\mathbb T$ because changing a lift by a full turn changes each output lift by an integer.

::: {.theorem #thm-integer-phase-readout-stability title="Sharp Inverse Error for Integer Phase Readout" lean="D5/S3/Geometry/AngularReadouts/IntegerPhaseReadoutStability.sharp_inverse_bound"}
For an arbitrary finite index set and integer square matrices $A,B$ with $BA=I$, the least nonnegative constant in $d_\infty(x,x')\le C\,d_\infty(Ax,Ax')$ is $C=\max_i\sum_j|B_{ij}|$, with $C=0$ in zero dimensions. When the index set is nonempty, every reference tuple $y$ and every $0<t\le 1/(2\max(1,C))$ admit an $x$ with $d_\infty(Ax,Ay)=t$ and $d_\infty(x,y)=Ct$.
:::

::: proof
Choose each observed difference in $[-\tfrac12,\tfrac12]$. Multiplication by $B$ gives a lift of the underlying phase difference. Reduction modulo one can only decrease its distance to zero, so the row sums give the upper bound. Choose a row that attains the maximum. Give the observed differences the signs in that row and scale them by $t$. The identity $BA=I$ also gives $AB=I$, so applying $B$ realizes those differences. Translate the witness to the prescribed reference tuple. The observed differences and their inverse images then stay within half a turn in every coordinate. In the selected row, all terms add with the same sign, attaining the bound. The full proof is checked by the Lean kernel.
:::

For $(p,p+q)$ the inverse sends $(u,v)$ to $(u,v-u)$. Its second row has absolute sum $2$. With observed errors $(-\varepsilon,\varepsilon)$ and $0<\varepsilon<\tfrac14$, the recovered error in $q$ is exactly $2\varepsilon$. This example also explains why the metric is on phase coordinates of the gauge class. The coordinate section realizes an error between classes without having to pick a norm on gauge-dependent edge phases.

> Phase along an unanchored tree branch can be ironed flat by local gauge choices; the fundamental closed-loop phases and the root-to-anchor tree phases between fixed reference vertices are the exact invariants that no anchored gauge transformation can erase.

### Redundant readings of one loop phase

Suppose a loop phase $x\in\mathbb T$ is observed as two winding phases $px$ and $qx$, where $p,q$ are positive and coprime. The difference between any two input phases reduces to the difference from zero by translation. Write $\|x\|_{\mathbb T}=d_{\mathbb T}(x,0)$ and use the larger of the observed phase distances.

::: {.theorem #thm-two-integer-phase-readouts title="Sharp Recovery from Two Coprime Phase Readings" lean="D5/S3/Geometry/AngularReadouts/RedundantIntegerPhaseReadout.coprime_pair_sharp_inverse_factor"}
The least recovery factor is the smallest $C=|u|+|v|$ over integer coefficients with $pu+qv=1$. The input $x=[C/(p+q)]$ has distance $C/(p+q)$ from zero, and both observed distances are $1/(p+q)$.
:::

::: proof
Any Bézout row gives $x=u(px)+v(qx)$, so the circle triangle inequality gives the upper bound. Shift a Bézout pair by multiples of $(q,-p)$ until its difference $s=u-v$ lies in $[-(p+q)/2,(p+q)/2]$. The two coefficients have opposite signs or one is zero because the multipliers are positive and their weighted sum is one. Thus $|s|=|u|+|v|$. The identities $ps=1-(p+q)v$ and $qs=(p+q)u-1$ send $[s/(p+q)]$ to opposite phases at distance $1/(p+q)$ from zero. The centered lift has distance $|s|/(p+q)$, which forces its row cost to be minimal. Taking the negative of the phase preserves the distances.
:::

**Three consecutive odd windings.** With $m\ge1$ an integer, let the windings be $2m-1,2m+1,2m+3$. For a phase difference $z\in\mathbb T$, write $D_m(z)$ for the largest of the three observed phase distances from zero.

::: {.theorem #thm-three-integer-phase-readouts title="Sharp recovery from three consecutive odd windings" lean="D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.sharp_inverse_factor D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.extremal_phase_readings D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.phase_eq_iff_of_two_le D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.unit_winding_phase_eq_iff"}
The least constant in $\|z\|_{\mathbb T}\le C D_m(z)$ is $C=m$. At $z=[m/(2m+1)]$ the observed distances are $1/(2m+1),0,1/(2m+1)$. For $m\ge2$, equality occurs precisely at $0$ and $\pm[m/(2m+1)]$. For $m=1$, equality holds at the radii $\|z\|_{\mathbb T}\in\{0,\tfrac14\}\cup[\tfrac13,\tfrac12]$.
:::

::: {.proof #pf-three-integer-phase-readouts}
Use a nonnegative representative $r\in[0,\tfrac12]$ after negating the phase if needed. If $m\ge2$, $0<r<\tfrac12$, and $D_m(z)\le r/m$, the nearest integers to the three lifted readings form an arithmetic progression. Their integer second difference has absolute value at most $4D_m(z)<1$. Their common difference lies between $2r-2D_m(z)$ and $2r+2D_m(z)$. This interval is contained in $(0,2)$, so the difference is $1$. The maximum error is now the absolute error at the center plus $1-2r$. Thus $r\ge m/(2m+1)$, and the center error is at least $(2m+1)r-m$. Together these force $r=m/(2m+1)$, which gives the stated witness by substitution. At $r=\tfrac12$ all three readings have distance $\tfrac12$. When $m=1$, the first reading is $r$ and the other two lie within $r$ of integers precisely at the stated radii. The full proof is checked by the Lean kernel.
:::

A fixed integer row recovers the phase by combining its three readings modulo one. Its cost is the sum of the absolute coefficients, which bounds the factor by the circle triangle inequality.

::: {.theorem #thm-consecutive-odd-winding-integer-row-cost title="Minimum cost of a fixed integer reconstruction" lean="D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.minimum_integer_row_cost D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.odd_minimizing_row D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.even_minimizing_rows"}
Among rows with $(2m-1)u+(2m+1)v+(2m+3)w=1$, the least cost is $2\lfloor m/2\rfloor+1$. For $m=2h+1$ the only minimizing row is $(h+1,0,-h)$. For $m=2h>0$ the minimizing rows are $(h,1,-h)$, $(h+1,-1,1-h)$ and $(-h-1,0,h)$.
:::

::: {.proof #pf-consecutive-odd-winding-integer-row-cost}
Set $S=u+v+w$ and $T=w-u$. The row equation reads $(2m+1)S+2T=1$, so $S$ and the cost are odd. For a row of cost at most $m+1$, the bound $|T|\le m+1$ gives only $(S,T)=(1,-m)$ and $(-1,m+1)$. Both require cost at least $m$. For odd $m$, cost $m$ forces the first pair and $v=0$, yielding the displayed row. For even $m$, the cost is at least $m+1$. With the first pair, $|v|\le1$ and $v$ is odd because $u+w$ is even. The two choices $v=1,-1$ give the first two rows. With the second pair, the bound on $|T|$ is saturated, so $v=0$ and the third row follows. Each displayed row has the stated cost and satisfies the row equation. The full proof is checked by the Lean kernel.
:::

At $m=2$ the winding triple is $(3,5,7)$. The optimal factor on the image is $2$, although each fixed integer reconstruction has cost at least $3$. The same one-unit gap occurs for all even $m$.

::: {.viz src="lattice-gauge-loop" preset="tree" height="500"}
**Iron the spanning tree flat: tree edges become 1 and only loop phases are left on the chords.** On four squares, the rail turns every corner by the inverse of its tree transport phase: all 8 cyan tree edges turn to $1$, and the 4 chords keep the phases of their fundamental loops — a chord in the middle column equals the square to its left, a chord in the right column the product of the two squares in its row. This is exactly the shape of the section $\sigma$ ([@cor-anchored-phase-classification]).
:::

Let us verify [@cor-anchored-phase-classification] by hand on a four-vertex plaquette loop.

::: {.example #ex-plaquette-phase title="Gauge Transformation and Coordinate Counting on a Four-Vertex Plaquette Loop"}
Consider the directed four-vertex cycle $0 \xrightarrow{e_0} 1 \xrightarrow{e_1} 2 \xrightarrow{e_2} 3 \xrightarrow{e_3} 0$ with vertex set $V = \{0, 1, 2, 3\}$ and edge set $E = \{e_0, e_1, e_2, e_3\}$.

1. **Initial edge field and plaquette holonomy**: Take $u = (u(e_0), u(e_1), u(e_2), u(e_3)) = (1, 1, 1, i) \in \operatorname{Circle}^4$. Multiplying around the closed loop gives the plaquette phase

$$
U_\square = u(e_0)u(e_1)u(e_2)u(e_3) = 1 \cdot 1 \cdot 1 \cdot i = i.
$$

2. **Anchored vertex gauge transformation**: Fix the single anchor $R = \{0\}$ with root $r = 0$, and apply the vertex gauge transformation $g = (1, i, -1, -i) \in \operatorname{anchoredGroup}(R)$. Evaluating $u'(e) = g(t(e))u(e)g(s(e))^{-1}$ on each edge gives

$$
\begin{aligned}
u'(e_0) &= i \cdot 1 \cdot 1^{-1} = i, \qquad &u'(e_1) &= (-1) \cdot 1 \cdot i^{-1} = i, \\
u'(e_2) &= (-i) \cdot 1 \cdot (-1)^{-1} = i, \qquad &u'(e_3) &= 1 \cdot i \cdot (-i)^{-1} = -1.
\end{aligned}
$$

Thus $u' = (i, i, i, -1)$ redistributes phase across all four edges, yet the closed-loop product remains unchanged: $u'(e_0)u'(e_1)u'(e_2)u'(e_3) = i \cdot i \cdot i \cdot (-1) = i = U_\square$.

3. **Tree coordinate classification and dimension count**: Choose the first three edges $T = \{e_0, e_1, e_2\}$ as the spanning tree, leaving the single non-tree chord $e_3 \notin T$. Here $n = 4$, $m = 4$, $k = 1$, $|T| = 3$, $c = m + 1 - n = 1$, and $a = k - 1 = 0$, so the number of independent gauge-invariant phase coordinates in [@cor-anchored-phase-classification] is

$$
c + a = m + k - n = 4 + 1 - 4 = 1.
$$

At the chord $e_3$ ($3 \to 0$), $\operatorname{rootPhase}(u, 3) = 1$ and $\operatorname{rootPhase}(u', 3) = i^3 = -i$, so $\chi(u)(e_3) = 1 \cdot i \cdot 1^{-1} = i$ and $\chi(u')(e_3) = (-i) \cdot (-1) \cdot 1^{-1} = i$, confirming $\chi(u) = \chi(u')$ exactly.
:::

::: {.viz src="lattice-gauge-loop" preset="plaquette" height="500"}
**The four edges of the example: the phase spreads out, the loop is still $i$.** The edge phases start at $(1, 1, 1, i)$ and the violet hands turn the gauge from $1$ to $g = (1, i, -1, -i)$; at the end of the rail the four edges read $(i, i, i, -1)$, and the faint arcs are the angles their hands swept; the magenta loop phase at the centre is $i$ throughout, with no arc on its dial.
:::

From two-by-two anticommuting chiral matrices ([@lemma-qubit-clifford-pair]) to anchored phase classification on graphs ([@cor-anchored-phase-classification]), we see how unanchored local gauge redundancy is absorbed along free spanning-tree branches, while the complete gauge-invariant content resides in the $c = m + 1 - n$ fundamental closed-loop phases across non-tree chords together with the $a = k - 1$ root-to-anchor tree phases between fixed reference vertices (reducing purely to closed-loop holonomies in the single-anchor case $k = 1, a = 0$). What happens when many local quantum degrees of freedom are wired into a tensor network and we ask how much entanglement rank can flow across a bottleneck cut? Let us turn to [Chapter 19](ch19-tensor-networks-and-holography.md).

::: {.viz src="lattice-gauge-loop" height="560"}
**The lattice gauge lab.** Switch between 1, 2 and 4 squares, drag a hand on an edge to change its phase, drag the violet hand at a corner to make a gauge transformation, or lock the far corner $a$ as a second anchor: the readouts keep track of $c = m + 1 - n$, $a = k - 1$ and the number of invariant phases $c + a = m + k - n$, while the magenta loop phases move only when an edge phase itself is changed.
:::
