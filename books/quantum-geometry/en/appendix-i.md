# Appendix I Quantum Information Divergences, Reverse-Test Attainment, Subentropy, and Approximate Recovery Duality {#sec-appendix-i}

Across the main chapters of this monograph, several geometric threads already converged on the information ledger of irreversible quantum processes: [Chapter 4](ch04-decoherence.md) cast decoherence and quantum noise as contractions and pinchings that pull pure states on the spherical shell into truncated chords inside the ball; [Chapter 8](ch08-erasure-and-time-arrows.md) tracked the monotone dissipation of state distinguishability under erasure and coarse-graining; [Chapter 13](ch13-entanglement-and-chsh.md) separated the separable convex hull from quantum entanglement via correlation geometry; and [Chapter 14](ch14-cloning-codes-and-braids.md) together with [§14.3](ch14-s03-logical-recovery.md) constructed isometric logical recovery inside pairwise orthogonal syndrome subspaces. Once we press beyond those qualitative pictures toward sharp variational boundaries—**Can the convex divergence between two non-commuting positive normal functionals be achieved exactly by a concrete classical reverse test? How does a dual balance certificate certify the unique transport barycenter of positive-definite matrices? How much accessible information can a single measurement extract from a classical-quantum ensemble, and how tightly does it bound guessing error? How can a Kraus family supported only on a proper projector be completed into a trace-preserving quantum channel on the full space? And when a positive semidefinite bipartite operator lies outside the separable cone, how does conic projection produce an explicit separating witness without trial-and-error search?**—divergences, matrix transport geometry, subentropy bounds, channel completion, and conic residual witnesses must be audited side by side.

To keep our epistemic boundaries unmistakable, we state the scope contract of this appendix upfront. Sections I.1–I.5 establish five kernel-verified pillars in sequence: **extended-value attainment for general convex reverse tests** (I.1), **dual-certified Bures–Wasserstein barycenters on positive-definite matrices** (I.2), **conditional subentropy and guessing-probability bounds for finite classical-quantum ensembles** (I.3), **trace-preserving quantum-channel completion of projection-supported Kraus families** (I.4), and **the canonical Hilbert–Schmidt residual witness of the nearest separable cone point** (I.5). Conceptually, these five results trace a progression from variational attainment representations to positive-definite matrix transport, accessible ensemble information, constructive channel completion, and conic approximation obstructions. The phrase "approximate recovery duality" in the appendix title names the thematic direction juxtaposing **constructive channel completion** (I.4) against **dual certificates of conic non-attainability** (I.5); it **does not** claim that the theorems proven here establish a unified approximate-recovery master bound for arbitrary quantum channels, nor that I.4 and I.5 form primal and dual sides of a single recovery optimization problem. Section I.6 audits the carrier types, hypotheses, total-function guards, and non-claims of all five results in a single reference table. I.7 separately holds the proofs of three manual derivations used in Chapter 39; they are independent of these five results and of the topics named in the title. I.8 proves the statements of Chapter 39 about probabilities on the rays of $\mathbb{Q}^3$, I.9 those about the rays of $\mathbb{Q}^n$ with $n\ge4$, I.10 holds the proofs of two probe bounds stated in §38.26 of Chapter 38, I.11 proves the statements of §39.18 of Chapter 39 about the number of levels a survival probability needs, I.12 proves those of §39.3 of Chapter 39 about the number of pairwise uncorrelated settings in odd dimensions, I.13 proves the statements of Chapter 39 about the rays of $\mathbb{Q}(i)^n$, I.14 gives the constant in the onsite cost of §39.2 of Chapter 39, I.15 proves the two clock-interval numbers for complete pinching in §39.13 of Chapter 39, I.16 treats the maximum over real amplitudes of the sum of the two dual ledgers in §38.19 of Chapter 38, and I.17 proves the criterion of §38.46 of Chapter 38 for the number of compression layers of a partial-product triangle; all ten are likewise independent of these five results. The statement of §39.19 of Chapter 39 about the form of the weight on $\mathbb{Q}^3$ and on $\mathbb{Q}(i)^3$ when one ray has probability $1$ is proved on a page of its own, [I.20](appendix-i-s20-probability-one-on-rational-frames.md), which is likewise independent of these five results.

---

## I.1 Extended-Value Attainment for General Convex Reverse Tests {#sec-appendix-i-1}

In finite-dimensional classical probability, an $f$-divergence $D_f(p \| q) = \sum_x q(x)\,f\bigl(p(x)/q(x)\bigr)$ measures the convex curvature cost paid whenever $p$ departs from proportionality to $q$. When passing to non-commuting operators—and especially to general von Neumann algebras—one canonical variational route lifts classical likelihood ratios via a **reverse test**: one searches over measurable spaces $(X, \mu)$, $\mu$-almost-everywhere nonnegative integrable densities $(p, q)$, and positive, mass-preserving, order-normal classical-to-quantum preparation maps $\Gamma$ satisfying $\Gamma(p) = \rho$ and $\Gamma(q) = \sigma$, evaluating the classical perspective cost on the input side (the infimum over all reverse tests is Matsumoto's maximal $f$-divergence; for $f(x) = x\ln x$ it is the Belavkin–Staszewski relative entropy, in general strictly larger than the Umegaki relative entropy when $\rho, \sigma$ do not commute). The central analytical question is whether the infimum over all such reverse tests across a given universe level remains merely an unattained limiting infimum, or whether—for every function $f$ convex on the open positive half-line $(0, \infty)$—that extended-real infimum is **attained exactly** on the compact posterior interval $[0, 1]$ by a regular finite Borel measure and a contractive normal positive $L^1$ preparation.

Before stating the general $W^*$-algebraic theorem, let us work through this posterior reparameterization by hand on the simplest commutative two-point von Neumann algebra $M \cong \mathbb{C} \oplus \mathbb{C}$ acting diagonally on $H = \mathbb{C}^2$. Take the two positive normal functionals given by the diagonal weights

$$
\rho = \left(\frac{1}{3},\, \frac{2}{3}\right), \qquad \sigma = \left(\frac{2}{3},\, \frac{1}{3}\right), \qquad \rho + \sigma = (1,\, 1).
$$

Under the sum functional $\rho + \sigma$, each minimal coordinate projection carries unit mass $1$ (total mass $(\rho + \sigma)(1) = 2$), while the **posterior coordinate** $t = \frac{d\rho}{d(\rho + \sigma)} \in [0, 1]$ takes the values $t_1 = 1/3$ and $t_2 = 2/3$, with complementary density $1 - t$ taking $2/3$ and $1/3$. Consequently, the scalar Riesz measure on $[0, 1]$ is the two-atom measure $\nu = \delta_{1/3} + \delta_{2/3}$: integrating the constant $1$ recovers total mass $1 + 1 = 2$, while integrating the coordinate functions $t$ and $1 - t$ against the two minimal states prepares $\rho$ and $\sigma$ exactly. Now choose the relative-entropy generator $f(x) = x \ln x$ on $(0, \infty)$, which satisfies $f(1) = 0$, right derivative $f'_+(1) = 1$, and second-derivative curvature measure $d\kappa_f(s) = s^{-1}\,ds$ on $(0, \infty)$. To avoid undefined ratios or logarithms on singular supports where $p = 0$ or $q = 0$, the closed perspective cost writes the divergence as the affine tangent at $x = 1$ plus a two-sided positive-hinge curvature integral: when $p/q \le 1$ (as at the first point $p_1 = 1/3,\, q_1 = 2/3$), only the $(0, 1]$ hinge contributes, giving

$$
(p_1 - q_1) + \int_{p_1/q_1}^{1} \frac{s q_1 - p_1}{s}\,ds = (p_1 - q_1) + (q_1 - p_1) + p_1 \ln\frac{p_1}{q_1} = -\frac{1}{3}\ln 2;
$$

when $p/q > 1$ (as at the second point $p_2 = 2/3,\, q_2 = 1/3$), only the $(1, \infty)$ hinge contributes, giving

$$
(p_2 - q_2) + \int_{1}^{p_2/q_2} \frac{p_2 - s q_2}{s}\,ds = (p_2 - q_2) + p_2 \ln\frac{p_2}{q_2} - (p_2 - q_2) = \frac{2}{3}\ln 2.
$$

Summing the two atoms gives $-\frac{1}{3}\ln 2 + \frac{2}{3}\ln 2 = \frac{1}{3}\ln 2$. Because coarse-graining any classical preparation onto its posterior ratio $t \in [0, 1]$ can never increase the closed perspective cost by convexity, this two-atom posterior moment family achieves the exact extended-real infimum $\frac{1}{3}\ln 2 > -\infty$.

We now spell out the exact analytical objects appearing in the theorem:

1. **Order-Normal Functionals on a Concrete von Neumann Algebra**: Let $H$ be a complete complex Hilbert space, let $M$ be a concrete von Neumann algebra on $H$ (viewed as a unital $C^*$-subalgebra), and write $M^*$ for its strong continuous dual. A continuous linear functional $\varphi \in M^*$ is **order-normal** if for every nonempty upward-directed subset $s \subseteq M$ of positive elements ($\forall x \in s,\; 0 \le x$) with least upper bound $a$ and every $\varepsilon > 0$, there exists $b \in s$ such that $\|\varphi(a - x)\| < \varepsilon$ whenever $x \in s$ satisfies $b \le x$. The theorem assumes $\rho, \sigma \in M^*$ are positive on positive operators ($\rho(a) \ge 0$ and $\sigma(a) \ge 0$ for all $a \ge 0$) and that their sum $\rho + \sigma$ is order-normal.
2. **Positive-Ray Convex Generators and Extended-Real Closed Perspective Cost**: Let $f : \mathbb{R} \to \mathbb{R}$ be convex on the open positive ray $(0, \infty)$ (values of $f$ on $(-\infty, 0]$ never enter the construction). Its right derivative $f'_+(x)$ is monotone and right-continuous on $(0, \infty)$, generating a Borel curvature measure $\kappa_f$ on $(0, \infty)$. For any $u, v \in \mathbb{R}$, the nonnegative extended-real hinge remainder (valued in $[0, +\infty]$) is

   $$
   R_f(u, v) := \int_{(0, 1]} (t v - u)_+\,d\kappa_f(t) + \int_{(1, \infty)} (u - t v)_+\,d\kappa_f(t),
   $$

   where $(r)_+ := \max(r, 0)$ truncates nonpositive reals to $0$. Given a measure $\nu$ on a measurable space $\alpha$ and real functions $p, q : \alpha \to \mathbb{R}$, the **closed perspective cost**, valued in $[-\infty, +\infty]$, is defined by

   $$
   C_f(\nu; p, q) := \int_\alpha \bigl(f(1)\,q(x) + f'_+(1)\,(p(x) - q(x))\bigr)\,d\nu(x) + \int_\alpha R_f(p(x), q(x))\,d\nu(x).
   $$

   Because this formula combines a real Bochner integral with a $[0, +\infty]$-valued Lebesgue hinge integral, it requires no division by zero or logarithm of nonpositive arguments at boundary points, and it legitimately takes the value $+\infty$ whenever the curvature integral diverges.
3. **Posterior Moment Families and Normal $L^1$ Reverse Tests**: Write $\operatorname{id}(t) = t$ for the posterior coordinate on $[0, 1]$. A compatible posterior moment family $F \in \mathcal{F}(\rho, \sigma)$ is a $\mathbb{C}$-linear map $F : C([0, 1], \mathbb{C}) \to M^*$ sending pointwise nonnegative continuous functions to positive functionals and obeying the boundary moment identities $F(1) = \rho + \sigma$ and $F(\operatorname{id}) = \rho$ (whence $F(1 - \operatorname{id}) = \sigma$). Applying the Riesz–Markov–Kakutani representation theorem to $u \mapsto \operatorname{Re}\bigl(F(u)(1)\bigr)$ on $C([0, 1], \mathbb{R})$ produces a scalar Borel measure $\nu_F$ on $[0, 1]$, with family cost

   $$
   C_f(F) := C_f\bigl(\nu_F;\, t \mapsto t,\, t \mapsto 1 - t\bigr).
   $$

   On a measurable space $(X, \mu)$, a **normal $L^1$ preparation** is a $\mathbb{C}$-linear map $\Gamma_0 : L^1(\mu; \mathbb{C}) \to M^*$ preserving positivity for $\mu$-a.e. nonnegative functions, satisfying $\Gamma_0(h)(1) = \int_X h\,d\mu$, and outputting order-normal functionals. A **normal $L^1$ reverse test** pairs a normal $L^1$ preparation with measurable, $\mu$-integrable, $\mu$-a.e. nonnegative real functions $p, q : X \to \mathbb{R}$ satisfying $\Gamma_0(p) = \rho$ and $\Gamma_0(q) = \sigma$. Collecting $C_f(\mu; p, q)$ over all $\sigma$-finite measurable spaces $(X, \mu)$ in a fixed universe level and all normal $L^1$ reverse tests preparing $(\rho, \sigma)$ yields the set of attainable costs $\mathcal{A}_f(\rho, \sigma) \subseteq [-\infty, +\infty]$.

::: {.theorem #thm-appi-reverse-test-attainment lean="D5/S3/Quantum/Divergence/GeneralConvexReverseTestAttainment.original_reverse_test_extended_attainment" title="Extended-Value Attainment for General Convex Reverse Tests"}
Let $H$ be a complete complex Hilbert space, let $M$ be a concrete von Neumann algebra on $H$, and let $\rho, \sigma \in M^*$ be positive functionals whose sum $\rho + \sigma$ is order-normal. Then for every $f : \mathbb{R} \to \mathbb{R}$ convex on $(0, \infty)$, there exists a posterior moment family $F \in \mathcal{F}(\rho, \sigma)$ satisfying all of the following:

1. **Attainment of the Extended-Real Infimum by Family Cost**:

   $$
   C_f(F) = \inf \mathcal{A}_f(\rho, \sigma);
   $$

2. **Exclusion of $-\infty$ and Zero-State Normalization**: $\inf \mathcal{A}_f(\rho, \sigma) > -\infty$, and if both $\rho = 0$ and $\sigma = 0$, then $\inf \mathcal{A}_f(\rho, \sigma) = 0$;
3. **Regularity and Finiteness of the Scalar Measure**: $\nu_F$ is a regular finite Borel measure on $[0, 1]$ (whose universe-lifted copy $\mu_F$ in the candidate universe remains finite);
4. **Attaining Normal $L^1$ Reverse Test**: On $([0, 1], \mu_F)$, there exists a normal $L^1$ reverse test preparing $(\rho, \sigma)$ with densities $p(t) = t$ and $q(t) = 1 - t$ such that

   $$
   C_f(\mu_F; p, q) = \inf \mathcal{A}_f(\rho, \sigma);
   $$

5. **Contractive Normal Positive $L^1$ Preparation Extension**: There exists a bounded $\mathbb{C}$-linear operator

   $$
   \Gamma : L^1\bigl([0, 1], \nu_F; \mathbb{C}\bigr) \longrightarrow M^*
   $$

   extending $F$ via $\Gamma([g]_{L^1}) = F(g)$ for every $g \in C([0, 1], \mathbb{C})$, such that every output $\Gamma(h)$ is order-normal and obeys $(\Gamma h)(1) = \int_0^1 h(t)\,d\nu_F(t)$, $\nu_F$-a.e. nonnegativity $h \ge 0$ implies $\Gamma(h) \ge 0$, the operator norm obeys $\|\Gamma\| \le 1$, and

   $$
   \Gamma([\operatorname{id}]_{L^1}) = \rho, \qquad \Gamma([1 - \operatorname{id}]_{L^1}) = \sigma.
   $$

:::

::: proof
The argument combines a variational lower-bound reduction with a concrete $W^*$-algebraic realization. First, given any candidate $\sigma$-finite normal $L^1$ reverse test on $(X, \mu)$ preparing $(\rho, \sigma)$, normalizing by total source mass $m(x) = p(x)_+ + q(x)_+$ and pushing forward along the posterior ratio $p/(p+q) \in [0, 1]$ compresses the test onto $[0, 1]$; by the positive-hinge curvature representation of $f$ on $(0, \infty)$ and Jensen monotonicity, this posterior reduction never increases the closed perspective cost, while integrability of the affine baseline and nonnegativity of the curvature remainder rule out $-\infty$ (with zero functionals yielding cost $0$). Second, on the concrete von Neumann algebra $M$, order normality of $\rho + \sigma$ together with maximal hockey-stick / Radon–Nikodym spectral families constructs a compatible moment family $F \in \mathcal{F}(\rho, \sigma)$, from which Riesz representation extracts the regular finite Borel measure $\nu_F$ on $[0, 1]$. Because $C([0, 1], \mathbb{C})$ is dense in $L^1(\nu_F; \mathbb{C})$ and positive decomposition bounds the dual norm by the $L^1(\nu_F)$ norm ($\|F(g)\| \le \|g\|_{L^1(\nu_F)}$), $F$ extends uniquely by continuity to a norm-contractive ($\|\Gamma\| \le 1$), positive, mass-preserving, order-normal operator $\Gamma$ sending $[\operatorname{id}]_{L^1}$ and $[1 - \operatorname{id}]_{L^1}$ to $\rho$ and $\sigma$. Lifting $\nu_F$ to the candidate universe embeds this canonical test into $\mathcal{A}_f(\rho, \sigma)$ and achieves the exact extended-real infimum. The full proof is checked by the Lean kernel.
:::

Three scope guardrails govern [@thm-appi-reverse-test-attainment]. First, extended-value attainment means the infimum in $[-\infty, +\infty]$ is achieved by an actual reverse test and cannot be $-\infty$; it **does not** assert that the minimal divergence is finite—when $\rho$ fails appropriate domination by $\sigma$, both the infimum and $C_f(F)$ can equal $+\infty$. Second, $\nu_F$ is a regular finite Borel measure on $[0, 1]$, **not** necessarily a finite sum of discrete atoms on infinite-dimensional algebras. Third, the theorem is non-constructive and supplies no numerical solver.

---

## I.2 Dual Certificate for a Bures–Wasserstein Barycenter {#sec-appendix-i-2}

Whereas Section I.1 compared two positive functionals longitudinally along scalar posterior ratios, fusing a finite collection of strictly positive-definite matrices $A_1, \dots, A_n$ under strictly positive weights $w_1, \dots, w_n$ calls for the Riemannian transport geometry of the **Bures–Wasserstein distance**. Taking a naive arithmetic average $\sum_j w_j A_j$ ignores non-commuting eigenframe rotations and inflates volume; the transport barycenter instead minimizes the weighted squared distance $\sum_j w_j\,d_{\mathrm{BW}}(X, A_j)^2$ over the positive-definite cone. Because the matrix fixed-point equation is nonlinear, what one wants in verification is a clean algebraic **dual balance certificate**: given a candidate positive-definite matrix $W$ and positive-definite transport maps $T_j$, two matrix identities alone should certify global optimality and strict uniqueness.

Let us verify this mechanism by hand in the scalar case $m = 1,\, n = 2$. Take $A_1 = [1]$, $A_2 = [9]$, and equal weights $w_1 = w_2 = 1/2$. For positive scalars $x, a > 0$, the matrix square root reduces to $\sqrt{x}$, so the Bures–Wasserstein distance becomes the Euclidean distance between square roots:

$$
d_{\mathrm{BW}}(x, a) = \sqrt{x + a - 2\sqrt{x a}} = \lvert\sqrt{x} - \sqrt{a}\rvert.
$$

Inspect the candidate barycenter $W = [4] > 0$ paired with the positive-definite transport scalars $T_1 = [1/2] > 0$ and $T_2 = [3/2] > 0$. Both dual certificate equations hold on sight:

$$
T_1 W T_1 = \frac{1}{2}\cdot 4 \cdot \frac{1}{2} = 1 = A_1, \qquad T_2 W T_2 = \frac{3}{2}\cdot 4 \cdot \frac{3}{2} = 9 = A_2, \qquad w_1 T_1 + w_2 T_2 = \frac{1}{2}\cdot\frac{1}{2} + \frac{1}{2}\cdot\frac{3}{2} = 1.
$$

Now expand the weighted squared-distance objective at an arbitrary positive scalar $x > 0$:

$$
\frac{1}{2}\bigl(\sqrt{x} - 1\bigr)^2 + \frac{1}{2}\bigl(\sqrt{x} - 3\bigr)^2 = \bigl(\sqrt{x} - 2\bigr)^2 + 1 \ge 1,
$$

which achieves its strict unique minimum $1$ on $(0, \infty)$ if and only if $\sqrt{x} = 2$, i.e., $x = 4 = W$. Notice that the arithmetic mean $X_{\mathrm{arith}} = \frac{1 + 9}{2} = 5$ incurs a strictly larger cost $(\sqrt{5} - 2)^2 + 1 = 10 - 4\sqrt{5} \approx 1.0557 > 1$; the balance identity $\sum_j w_j T_j = 1$ cancels the first-order variation in square-root coordinates and locks the minimum onto $W = 4$.

On $m \times m$ complex matrices $M_m(\mathbb{C})$ ($m \in \mathbb{N}$), the objects are defined as follows:

1. **Spectral Power and Bures–Wasserstein Distance**: For $X \in M_m(\mathbb{C})$ and $p \in \mathbb{R}$, the spectral power $X^p$ is defined via continuous functional calculus (with $X^{1/2}$ for $p = 1/2$). For $A, B \in M_m(\mathbb{C})$, the **Bures–Wasserstein distance** is the real-valued function

   $$
   d_{\mathrm{BW}}(A, B) := \sqrt{\operatorname{Re}\operatorname{Tr}(A + B) - 2\,\operatorname{Re}\operatorname{Tr}\!\left(\bigl(A^{1/2} B A^{1/2}\bigr)^{1/2}\right)},
   $$

   where the real square root takes the nonnegative square root on positive-definite inputs (its total-function zero convention on negative reals is never triggered inside the positive-definite cone).
2. **Formal Barycenter Selector**: Given weights $w_1, \dots, w_n \in \mathbb{R}$ and matrices $A_1, \dots, A_n \in M_m(\mathbb{C})$, the barycenter selector $\operatorname{Bary}_{\mathrm{BW}}(w, A)$ uses Hilbert choice to pick a strictly positive-definite matrix $X \succ 0$ satisfying

   $$
   \sum_{j=1}^{n} w_j\,d_{\mathrm{BW}}(X, A_j)^2 \le \sum_{j=1}^{n} w_j\,d_{\mathrm{BW}}(Y, A_j)^2
   $$

   for every strictly positive-definite $Y \succ 0$. Once existence and uniqueness of a positive-definite minimizer are established, this total selector is pinned uniquely to that minimizer.

::: {.theorem #thm-appi-bures-dual-barycenter lean="D5/S3/Quantum/Matrix/BuresWassersteinTransport.finite_barycenter_of_dual" title="Dual Certificate for a Bures–Wasserstein Barycenter"}
Let $m, n \in \mathbb{N}$, and let weights $w_1, \dots, w_n \in \mathbb{R}$ satisfy $w_j > 0$ for all $j$ and $\sum_{j=1}^n w_j = 1$ (which forces $n \ge 1$). Let $A_1, \dots, A_n, T_1, \dots, T_n, W \in M_m(\mathbb{C})$ satisfy the following strict positive-definiteness and dual transport-balance hypotheses:

1. For every $j = 1, \dots, n$, $A_j \succ 0$ and $T_j \succ 0$, together with $W \succ 0$;
2. **Transport Identities**: For every $j = 1, \dots, n$, $T_j W T_j = A_j$;
3. **Weighted Balance Identity**: $\sum_{j=1}^n w_j T_j = I_m$.

Then all three conclusions hold:

1. **Global Optimality Over the Positive-Definite Cone**: For every strictly positive-definite $X \succ 0$,

   $$
   \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(W, A_j)^2 \le \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(X, A_j)^2;
   $$

2. **Strict Uniqueness Over the Positive-Definite Cone**: For every strictly positive-definite $X \succ 0$,

   $$
   \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(X, A_j)^2 \le \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(W, A_j)^2 \iff X = W;
   $$

3. **Identification of the Barycenter Selector**: $\operatorname{Bary}_{\mathrm{BW}}(w, A) = W$.
:::

::: proof
Under strict positive-definiteness, substituting $A_j = T_j W T_j$ into the fidelity root at $W$ yields $\bigl(W^{1/2} A_j W^{1/2}\bigr)^{1/2} = \bigl((W^{1/2} T_j W^{1/2})^2\bigr)^{1/2} = W^{1/2} T_j W^{1/2}$, whose real trace equals $\operatorname{Re}\operatorname{Tr}(W T_j)$. For any strictly positive-definite competitor $X \succ 0$, the operator fidelity-transport bound and Young equality rigidity, gauged against the positive-definite operator $T_j$, upper-bound the cross-term via $2\,\operatorname{Re}\operatorname{Tr}\bigl((X^{1/2} A_j X^{1/2})^{1/2}\bigr) \le \operatorname{Re}\operatorname{Tr}(X T_j + T_j^{-1} A_j) = \operatorname{Re}\operatorname{Tr}(X T_j + W T_j)$. Summing over $j$ with strictly positive weights $w_j > 0$ and applying $\sum_j w_j T_j = I_m$ together with $\sum_j w_j = 1$ cancels $\sum_j w_j\,\operatorname{Re}\operatorname{Tr}(X T_j) = \operatorname{Re}\operatorname{Tr}(X)$ against $\operatorname{Re}\operatorname{Tr}(X)$ in the squared Bures–Wasserstein expansion, establishing $\sum_j w_j\,d_{\mathrm{BW}}(W, A_j)^2 \le \sum_j w_j\,d_{\mathrm{BW}}(X, A_j)^2$. Whenever the reverse inequality holds, positivity $w_j > 0$ forces equality for every $j$, and operator Young rigidity forces $X = W$. Because $W \succ 0$ uniquely minimizes the objective over the positive-definite cone, the barycenter selector $\operatorname{Bary}_{\mathrm{BW}}(w, A)$ equals $W$. The full proof is checked by the Lean kernel.
:::

Note the exact scope of [@thm-appi-bures-dual-barycenter]: it certifies optimality and uniqueness **given** a positive-definite dual witness $(W, T)$. It neither constructs an existence algorithm without a certificate nor extends unconditional uniqueness to singular positive semidefinite boundary matrices.

---

## I.3 Conditional Subentropy and Guessing-Probability Bounds {#sec-appendix-i-3}

Sections I.1 and I.2 analyzed divergences and transport centers between quantum states. Suppose now that a sender draws a classical label $x \in X$ from a finite prior $p(x)$ and prepares a quantum state $\rho_x$ on a finite-dimensional system $B$, while a receiver performs a single positive operator-valued measure (POVM) to guess $x$. Whereas von Neumann entropy governs asymptotic multi-copy coding rates (the Holevo direction), the Jozsa–Robb–Wootters **subentropy** $Q(\rho)$ captures a single-copy accessible-information lower benchmark. Here we show that the **conditional subentropy** of the classical-quantum record state relative to the marginal mixture sandwiches the single-shot guessing error $1 - p_{\mathrm{guess}}$ and its logarithmic upper bound $-\ln p_{\mathrm{guess}}$.

Let us test two opposite two-label single-qubit ensembles ($X = \{0, 1\},\, p(0) = p(1) = 1/2,\, |B| = 2$) by hand, seeing along the way why subentropy must be defined as a determinant integral rather than by a naive divided-difference sum. For a matrix $A$, the subentropy kernel is $k_A(t) = \frac{t}{1+t} - \frac{1}{\operatorname{Re}\det(I + t^{-1} A)}$ ($t > 0$) and $Q(A) = \int_0^\infty k_A(t)\,dt$:

- For any rank-one pure state such as $|0\rangle\langle 0| = \operatorname{diag}(1, 0)$, $\det(I + t^{-1}\operatorname{diag}(1, 0)) = 1 + t^{-1} = \frac{1+t}{t}$, whose reciprocal equals $\frac{t}{1+t}$ identically, so $k_A(t) \equiv 0$ and $Q(|0\rangle\langle 0|) = 0$.
- For a doubly degenerate spectrum such as $\operatorname{diag}(1/2, 1/2)$, $\lambda_1 = \lambda_2 = 1/2$: the familiar distinct-eigenvalue formula $-\sum_i \bigl(\prod_{j \neq i}\frac{\lambda_i}{\lambda_i - \lambda_j}\bigr)\lambda_i\ln\lambda_i$ divides by zero, whereas the determinant integral remains completely smooth:

  $$
  k_{\operatorname{diag}(1/2, 1/2)}(t) = \frac{t}{1 + t} - \frac{1}{(1 + \frac{1}{2t})^2} = \frac{t}{1 + t} - \frac{4 t^2}{(2t + 1)^2}.
  $$

  Differentiating directly verifies $\frac{d}{dt}\!\left[\ln\frac{2t + 1}{t + 1} + \frac{1}{2(2t + 1)}\right] = \frac{2}{2t + 1} - \frac{1}{t + 1} - \frac{1}{(2t + 1)^2} = \frac{t}{1 + t} - \frac{4 t^2}{(2t + 1)^2}$, so integrating from $0$ to $\infty$ yields

  $$
  Q\bigl(\operatorname{diag}(1/2, 1/2)\bigr) = \left[\ln\frac{2t + 1}{t + 1} + \frac{1}{2(2t + 1)}\right]_{0}^{\infty} = \ln 2 - \frac{1}{2} \approx 0.1931.
  $$

Now evaluate the two extreme ensembles:

1. **Equal-Prior Orthogonal Pure States** $\rho_0 = |0\rangle\langle 0|$, $\rho_1 = |1\rangle\langle 1|$: The classical-quantum record state $\rho_{XB} = \frac{1}{2}|0\rangle\langle 0|\otimes |0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1|\otimes |1\rangle\langle 1|$ has nonzero eigenvalues $(1/2, 1/2)$ (zero eigenvalues contribute factor $1$ to $\det(I + t^{-1}A)$), giving $Q(\rho_{XB}) = \ln 2 - \frac{1}{2}$; the marginal mixture $\bar{\rho}_B = \operatorname{diag}(1/2, 1/2)$ likewise has $Q(\bar{\rho}_B) = \ln 2 - \frac{1}{2}$. Subtracting gives conditional subentropy $Q(X \mid B)_{\mathrm{sub}} = 0$. Meanwhile, the projective measurement $M_0 = |0\rangle\langle 0|,\, M_1 = |1\rangle\langle 1|$ achieves $p_{\mathrm{guess}} = 1$, tightening the chain to $0 \le 0 \le 0$.
2. **Equal-Prior Identical Pure States** $\rho_0 = \rho_1 = |0\rangle\langle 0|$: The record state $\rho_{XB} = \operatorname{diag}(1/2, 1/2) \otimes |0\rangle\langle 0|$ still has nonzero spectrum $(1/2, 1/2)$, so $Q(\rho_{XB}) = \ln 2 - \frac{1}{2}$; yet the marginal mixture $\bar{\rho}_B = |0\rangle\langle 0|$ is pure with $Q(\bar{\rho}_B) = 0$, giving conditional subentropy $Q(X \mid B)_{\mathrm{sub}} = \ln 2 - \frac{1}{2} \approx 0.1931$. Every POVM obeying $M_0 + M_1 = I_2$ has success probability $\frac{1}{2}\operatorname{Re}\operatorname{Tr}((M_0 + M_1)|0\rangle\langle 0|) = \frac{1}{2}$, so $p_{\mathrm{guess}} = 1/2$ and the bound reads

   $$
   \ln 2 - \frac{1}{2} \approx 0.1931 \;\le\; 1 - \frac{1}{2} = \frac{1}{2} \;\le\; -\ln\frac{1}{2} = \ln 2 \approx 0.6931.
   $$

For finite index sets $X, B$, the analytical objects are defined as follows:

1. **Finite Density States and Classical-Quantum Record States**: On the finite-dimensional matrix $C^*$-algebra $M_B(\mathbb{C})$, let $\mathcal{D}(B) := \{\rho \in M_B(\mathbb{C}) \mid \rho \succeq 0 \land \operatorname{Tr}(\rho) = 1\}$ denote the set of density states. Given $p : X \to \mathbb{R}$ with $p(x) \ge 0$ for all $x$ and $\sum_{x \in X} p(x) = 1$ (forcing $X$ nonempty) and $\rho : X \to \mathcal{D}(B)$ (unit trace forcing $B$ nonempty), the marginal mixture is $\bar{\rho}_B := \sum_{x \in X} p(x)\,\rho_x \in \mathcal{D}(B)$, and the classical-quantum record state built from orthogonal pointer states $|x\rangle\langle x|$ is

   $$
   \rho_{XB} := \sum_{x \in X} p(x)\,\bigl(|x\rangle\langle x| \otimes \rho_x\bigr) \in \mathcal{D}(X \times B).
   $$

2. **Matrix Subentropy and Conditional Subentropy**: For any finite complex matrix $A$,

   $$
   k_A(t) := \frac{t}{1 + t} - \Bigl(\operatorname{Re}\det\bigl(I + t^{-1} A\bigr)\Bigr)^{-1}, \qquad Q(A) := \int_{0}^{\infty} k_A(t)\,dt,
   $$

   and the classical-quantum **conditional subentropy** is

   $$
   Q(X \mid B)_{\mathrm{sub}} := Q(\rho_{XB}) - Q(\bar{\rho}_B).
   $$

3. **POVM Success Probability and Optimal Guessing Probability**: For an operator family $M = \{M_x\}_{x \in X} \subseteq M_B(\mathbb{C})$, define

   $$
   P_{\mathrm{succ}}(p, \rho; M) := \sum_{x \in X} p(x)\,\operatorname{Re}\operatorname{Tr}(M_x \rho_x),
   $$

   and set $p_{\mathrm{guess}}(p, \rho) := \sup_M P_{\mathrm{succ}}(p, \rho; M)$ over all valid POVMs ($M_x \succeq 0$ for every $x$ and $\sum_{x \in X} M_x = I_B$). Assigning $I_B$ to a label with positive prior weight and $0$ elsewhere certifies a strictly positive lower bound, while completeness $\sum_x M_x = I_B$ caps every success probability at $1$; thus $0 < p_{\mathrm{guess}}(p, \rho) \le 1$, ensuring $\ln p_{\mathrm{guess}}(p, \rho)$ evaluates the genuine positive-argument natural logarithm rather than a nonpositive total-function fallback.

::: {.theorem #thm-appi-subentropy-guessing lean="D5/S3/Quantum/Subentropy/POVMGram.cq_conditional_subentropy_guessing" title="Conditional Subentropy and Guessing-Probability Bounds"}
Let $X, B$ be finite index sets, let $p : X \to \mathbb{R}$ satisfy $p(x) \ge 0$ for all $x \in X$ and $\sum_{x \in X} p(x) = 1$, and let $\rho : X \to \mathcal{D}(B)$ be a finite ensemble of density states. Then

$$
Q(X \mid B)_{\mathrm{sub}} \;\le\; 1 - p_{\mathrm{guess}}(p, \rho) \;\le\; -\ln p_{\mathrm{guess}}(p, \rho).
$$

:::

::: proof
Take any valid POVM $M$ satisfying $M_x \succeq 0$ for all $x$ and $\sum_{x \in X} M_x = I_B$. Using the classical-quantum POVM Gram representation and diagonal pinching-gap estimates, one expresses the difference of determinant-kernel integrals between $\rho_{XB}$ and $\bar{\rho}_B$ across $t \in (0, \infty)$ and separates the diagonal guessing weight from the off-block remainder, proving $Q(X \mid B)_{\mathrm{sub}} \le 1 - P_{\mathrm{succ}}(p, \rho; M)$ for every valid POVM $M$. Because the set of valid POVM success probabilities is nonempty (putting $I_B$ on a positive-prior label witnesses positivity) and bounded above by $\sum_x p(x) = 1$, passing to the supremum $p_{\mathrm{guess}}(p, \rho)$ yields the first inequality together with $0 < p_{\mathrm{guess}}(p, \rho) \le 1$. Applying the elementary tangent bound $\ln u \le u - 1$ (equivalently $1 - u \le -\ln u$) at $u = p_{\mathrm{guess}}(p, \rho) > 0$ gives the second inequality. The full proof is checked by the Lean kernel.
:::

Keep in mind that [@thm-appi-subentropy-guessing] bounds the integral-defined **conditional subentropy**—it must never be conflated with von Neumann conditional entropy $S(X \mid B)$ (for identical pure states, $S(X \mid B) = \ln 2 \approx 0.6931$ strictly exceeds $\ln 2 - 1/2 \approx 0.1931$), nor read as asserting general tripartite strong subadditivity for subentropy.

---

## I.4 Quantum-Channel Completion of a Projection-Supported Kraus Family {#sec-appendix-i-4}

Recall the error-correction recovery setting of [Chapter 14 §14.3](ch14-s03-logical-recovery.md): when recovery operators $K_i$ are tailored to pairwise orthogonal correctable subspaces, their completeness sum $\sum_i K_i^\dagger K_i = P$ equals a self-adjoint idempotent projector ($P^\dagger = P$, $P^2 = P$). Whenever $P \neq I$, however, the map $X \mapsto \sum_i K_i X K_i^\dagger$ is only a trace-nonincreasing completely positive subchannel on the full input space—any weight leaking into the orthogonal complement $I - P$ is lost from the trace. To embed a projection-supported Kraus family inside a valid quantum circuit, one completes it into a trace-preserving quantum channel (CPTP map) on the entire space by choosing a reference output label $v \in b$ and resetting all residual trace on $I - P$ onto $|v\rangle\langle v|$.

Check this reset completion by hand on $2 \times 2$ matrices (index sets $a = b = \{0, 1\}$): take $P = \operatorname{diag}(1, 0) = |0\rangle\langle 0|$, a single Kraus operator $K_0 = P$ satisfying $K_0^\dagger K_0 = P$, and reset index $v = 0$ (matrix unit $E_{0,0} = |0\rangle\langle 0| = \operatorname{diag}(1, 0)$). For any complex matrix $X = \begin{pmatrix} x_{00} & x_{01} \\ x_{10} & x_{11} \end{pmatrix}$, the projected Kraus branch retains $P X P = \operatorname{diag}(x_{00}, 0)$, while $(I_2 - P) X = \begin{pmatrix} 0 & 0 \\ x_{10} & x_{11} \end{pmatrix}$ has complex trace $\operatorname{Tr}\bigl((I_2 - P) X\bigr) = x_{11}$. Adding the reset term produces

$$
\Phi(X) = P X P + \operatorname{Tr}\bigl((I_2 - P) X\bigr)\,E_{0,0} = \begin{pmatrix} x_{00} + x_{11} & 0 \\ 0 & 0 \end{pmatrix} = (\operatorname{Tr} X)\,|0\rangle\langle 0|,
$$

preserving complex trace $\operatorname{Tr}(\Phi(X)) = x_{00} + x_{11} = \operatorname{Tr}(X)$ identically for all $X \in M_2(\mathbb{C})$. On the diagonal density state $X = \operatorname{diag}(1/3, 2/3)$, the supported branch contributes $\operatorname{diag}(1/3, 0)$ and the leaked weight $2/3$ on $|1\rangle\langle 1|$ resets onto $|0\rangle\langle 0|$, outputting $\operatorname{diag}(1, 0)$.

For finite index sets $a, b$, a finite-dimensional **quantum channel** $\Phi : M_a(\mathbb{C}) \to M_b(\mathbb{C})$ is a linear map that is both completely positive and strictly trace-preserving across all complex matrices ($\operatorname{Tr}(\Phi(X)) = \operatorname{Tr}(X)$ for every $X \in M_a(\mathbb{C})$).

::: {.theorem #thm-appi-kraus-channel-completion lean="D5/S3/Quantum/Recovery/KrausCompletion.complete_quantum_channel" title="Quantum-Channel Completion of a Projection-Supported Kraus Family"}
Let $a, b, s$ be finite index sets. Given a Kraus family $\{K_i\}_{i \in s} \subseteq M_{b \times a}(\mathbb{C})$, a projector $P \in M_a(\mathbb{C})$, and an explicit output index $v \in b$, suppose $P^\dagger = P$, $P^2 = P$, and

$$
\sum_{i \in s} K_i^\dagger K_i = P.
$$

Then there exists a completely positive, trace-preserving quantum channel $\Phi : M_a(\mathbb{C}) \to M_b(\mathbb{C})$ such that for every matrix $X \in M_a(\mathbb{C})$,

$$
\Phi(X) = \sum_{i \in s} K_i X K_i^\dagger + \operatorname{Tr}\bigl((I - P) X\bigr)\,E_{v,v},
$$

where $E_{v,v} = |v\rangle\langle v| \in M_b(\mathbb{C})$ is the rank-one matrix unit at $(v, v)$.

:::

::: proof
Because $P^\dagger = P$ and $P^2 = P$, the complementary matrix $Q := I - P$ also satisfies $Q^\dagger = Q$ and $Q^2 = Q$. Using the given output index $v \in b$, adjoin for each input basis index $u \in a$ the rank-one reset operator $L_u := E_{v, u} Q \in M_{b \times a}(\mathbb{C})$, forming an extended Kraus family indexed by the disjoint union $s \sqcup a$ ($K_i$ on $s$ and $L_u$ on $a$). On any $X \in M_a(\mathbb{C})$, summing the reset operators gives $\sum_{u \in a} L_u X L_u^\dagger = \sum_{u \in a} E_{v,u} (Q X Q^\dagger) E_{u,v} = \operatorname{Tr}(Q X Q^\dagger)\,E_{v,v}$; cyclicity of the trace together with $Q^\dagger Q = Q^2 = Q = I - P$ yields $\operatorname{Tr}(Q X Q^\dagger) = \operatorname{Tr}((I - P) X)$, matching the stated formula. Meanwhile, completeness of the augmented Kraus family holds identically:

$$
\sum_{i \in s} K_i^\dagger K_i + \sum_{u \in a} L_u^\dagger L_u = P + \sum_{u \in a} Q^\dagger E_{u,v} E_{v,u} Q = P + Q^\dagger I_a Q = P + Q^2 = P + (I - P) = I_a.
$$

By the finite-dimensional Kraus channel construction, this identity-normalized Kraus family yields a completely positive, trace-preserving quantum channel $\Phi : M_a(\mathbb{C}) \to M_b(\mathbb{C})$. The full proof is checked by the Lean kernel.
:::

Two subtleties deserve emphasis. First, $\operatorname{Tr}((I - P) X)$ is a complex scalar for arbitrary $X \in M_a(\mathbb{C})$, acquiring a statistical interpretation as leaked probability mass only when $X$ is a density state, while the explicit parameter $v \in b$ witnesses that the output index set $b$ is nonempty. Second, sending the entire complement $I - P$ onto $|v\rangle\langle v|$ achieves **CPTP channel completion**, not noise inversion—all structure carried by $X$ outside $P$ is erased into the fixed reset state.

---

## I.5 Canonical Residual Witness of the Nearest Separable Cone Point {#sec-appendix-i-5}

Where Section I.4 constructively completed a supported subchannel into a valid CPTP map, the complementary question asks how to certify when a composite positive semidefinite operator $R$ **cannot** be synthesized inside a given convex resource cone—specifically, the **unnormalized separable cone**—and how to read off its exact approximation deficit. In finite-dimensional Hilbert–Schmidt geometry, **Moreau's conic orthogonal decomposition** gives an exact answer without heuristic search over hyperplanes: projecting $R$ onto the closed separable cone yields a unique nearest cone point $P$, an orthogonal residual $r = R - P$ ($\langle P, r\rangle = 0$), and a canonical negated residual $W = P - R = -r$ that is automatically **Hermitian and block-positive**, pairs nonnegatively with every separable operator, and evaluates on $R$ itself to $-\|R - P\|_{\mathrm{HS}}^2 < 0$ whenever $R$ is entangled.

Let us compute this decomposition explicitly on the two-qubit maximally entangled projector ($m = n = 2$), highlighting a crucial geometric lesson: **even when $R$ has unit trace, its Hilbert–Schmidt nearest point $P$ in the unnormalized separable cone need not have trace $1$!** Let $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ and $R = |\Phi^+\rangle\langle\Phi^+|$ ($\operatorname{Tr}(R) = 1$, $R^2 = R$). Inspect the candidate cone point, residual, and witness:

$$
P = \frac{1}{2} R + \frac{1}{4} I_4, \qquad r = R - P = \frac{1}{2} R - \frac{1}{4} I_4, \qquad W = P - R = -r = \frac{1}{4} I_4 - \frac{1}{2} R.
$$

Verify all four conic properties step by step (this explicit calculation serves as a pedagogical walkthrough of the theorem's clauses rather than a separate frozen declaration):

1. **Separable-Cone Membership of $P$ (with $\operatorname{Tr}(P) = 3/2 \neq 1$)**: Expanding $R = \frac{1}{4}(I \otimes I + X \otimes X - Y \otimes Y + Z \otimes Z)$ gives $P = \frac{3}{8} I \otimes I + \frac{1}{8}(X \otimes X - Y \otimes Y + Z \otimes Z)$. Summing six rank-one product projectors—aligned along $X$ and $Z$, anti-aligned along $Y$—yields

   $$
   \bigl(|++\rangle\langle ++| + |--\rangle\langle --|\bigr) + \bigl(|00\rangle\langle 00| + |11\rangle\langle 11|\bigr) + \bigl(|+i,-i\rangle\langle +i,-i| + |-i,+i\rangle\langle -i,+i|\bigr) = \frac{3}{2} I \otimes I + \frac{1}{2}(X \otimes X - Y \otimes Y + Z \otimes Z) = 4 P.
   $$

   Dividing by $4$ expresses $P$ as $1/4$ times a sum of six positive semidefinite Kronecker products, proving $P$ lies in the separable cone! Notice that $\operatorname{Tr}(P) = \frac{1}{2}\cdot 1 + \frac{1}{4}\cdot 4 = \frac{3}{2} > 1$: relaxing unit-trace normalization distinguishes nearest **cone** approximation from nearest normalized-state approximation.
2. **Residual Orthogonality $\operatorname{Tr}(P r) = 0$**: Since $R^2 = R$ and $\operatorname{Tr}(R) = 1$, $P r = \bigl(\frac{1}{2}R + \frac{1}{4}I_4\bigr)\bigl(\frac{1}{2}R - \frac{1}{4}I_4\bigr) = \frac{1}{4}R - \frac{1}{16}I_4$, which has trace $\frac{1}{4}\cdot 1 - \frac{1}{16}\cdot 4 = 0$.
3. **Block Positivity of $W$**: For any product vector $a \otimes b \in \mathbb{C}^2 \otimes \mathbb{C}^2$, Cauchy–Schwarz gives $\lvert\langle \Phi^+ \mid a \otimes b\rangle\rvert^2 = \frac{1}{2}\lvert a_0 b_0 + a_1 b_1\rvert^2 \le \frac{1}{2}\|a\|^2\|b\|^2$, whence

   $$
   \langle a \otimes b \mid W \mid a \otimes b\rangle = \frac{1}{4}\|a\|^2\|b\|^2 - \frac{1}{2}\lvert\langle \Phi^+ \mid a \otimes b\rangle\rvert^2 \ge 0,
   $$

   so $\operatorname{Re}\operatorname{Tr}(S^\dagger W) \ge 0$ (and $\operatorname{Re}\operatorname{Tr}(S^\dagger r) \le 0$) for every $S$ in the separable cone.
4. **Variational Optimality and Strict Negative Witness Pairing**: For every $Q$ in the separable cone, $\|R - Q\|_{\mathrm{HS}}^2 = \|r + (P - Q)\|_{\mathrm{HS}}^2 = \|r\|_{\mathrm{HS}}^2 + \|P - Q\|_{\mathrm{HS}}^2 - 2\,\operatorname{Re}\operatorname{Tr}(Q^\dagger r) \ge \|r\|_{\mathrm{HS}}^2$, confirming $P$ is the unique nearest separable cone point; meanwhile $\|r\|_{\mathrm{HS}}^2 = \operatorname{Tr}\bigl(\frac{1}{4}R - \frac{1}{4}R + \frac{1}{16}I_4\bigr) = \frac{1}{4}$ and

   $$
   \operatorname{Tr}(R W) = \operatorname{Tr}\!\left(R\Bigl(\frac{1}{4}I_4 - \frac{1}{2}R\Bigr)\right) = \frac{1}{4} - \frac{1}{2} = -\frac{1}{4} = -\|r\|_{\mathrm{HS}}^2 < 0,
   $$

   certifying that $R$ lies outside the separable cone and reading off the exact squared Hilbert–Schmidt distance $1/4$.

For arbitrary natural dimensions $m, n \in \mathbb{N}$ (including $m = 0$ or $n = 0$), the objects are defined as follows:

1. **Composite Matrix Space and Real Hilbert–Schmidt Pairing**: Write $M_{m,n}(\mathbb{C}) := M_m(\mathbb{C}) \otimes M_n(\mathbb{C}) \cong M_{mn}(\mathbb{C})$ for the bipartite complex matrix space, equipped with the real Hilbert–Schmidt inner product and squared coordinate distance

   $$
   \langle S, W\rangle_{\mathrm{HS}} := \operatorname{Re}\operatorname{Tr}(S^\dagger W), \qquad \|R - P\|_{\mathrm{HS}}^2 := \langle R - P, R - P\rangle_{\mathrm{HS}} = \sum_{i,j} \lvert (R - P)_{ij}\rvert^2.
   $$

   Notice that this uses the entrywise Euclidean (Hilbert–Schmidt) norm squared rather than the operator spectral norm.
2. **Unnormalized Separable Cone, Block Positivity, and Metric Projection**: A matrix $W \in M_{m,n}(\mathbb{C})$ belongs to the **unnormalized separable cone** $\mathcal{S}_{m,n}$ iff there exist $k \in \mathbb{N}$ (allowing $k = 0$ for the zero matrix) and positive semidefinite matrices $A_1, \dots, A_k \in M_m(\mathbb{C})$, $B_1, \dots, B_k \in M_n(\mathbb{C})$ such that $W = \sum_{i=1}^{k} A_i \otimes B_i$ (no unit-trace constraint is imposed). A matrix $W$ is **block-positive** iff for all $a \in \mathbb{C}^m$ and $b \in \mathbb{C}^n$,

   $$
   0 \le \operatorname{Re}\bigl\langle a \otimes b,\, W(a \otimes b)\bigr\rangle.
   $$

   Because $\mathcal{S}_{m,n}$ forms a closed convex cone under the real Hilbert–Schmidt inner product, every $R \in M_{m,n}(\mathbb{C})$ admits a unique nearest point $\Pi_{\mathcal{S}}(R) \in \mathcal{S}_{m,n}$ minimizing $\|R - Q\|_{\mathrm{HS}}^2$ over $Q \in \mathcal{S}_{m,n}$.

::: {.theorem #thm-appi-separable-residual-witness lean="D5/S3/Resource/SeparableConeResidualWitness.separable_cone_residual_witness" title="Canonical Residual Witness of the Nearest Separable Cone Point"}
Let $m, n \in \mathbb{N}$ and let $R \in M_{m,n}(\mathbb{C})$ be positive semidefinite ($R \succeq 0$). Set $P := \Pi_{\mathcal{S}}(R)$, $r := R - P$, and $W := P - R$. Then all of the following hold:

1. **Separable Decomposition and Hermitian Block Positivity**: $P \in \mathcal{S}_{m,n}$, $R = P + r$, $W$ is Hermitian ($W^\dagger = W$), and $W$ is block-positive;
2. **Residual Orthogonality and Polar Cone Inequalities**: $\langle P, r\rangle_{\mathrm{HS}} = 0$, and for every $S \in \mathcal{S}_{m,n}$,

   $$
   \langle S, r\rangle_{\mathrm{HS}} \le 0 \quad \text{and} \quad 0 \le \langle S, W\rangle_{\mathrm{HS}};
   $$

3. **Dual Residual-Norm Identities**:

   $$
   \langle R, W\rangle_{\mathrm{HS}} = -\langle r, r\rangle_{\mathrm{HS}} = -\|r\|_{\mathrm{HS}}^2;
   $$

4. **Strict Negative Separation Certificate**: If $R \notin \mathcal{S}_{m,n}$, then $\langle R, W\rangle_{\mathrm{HS}} < 0$.
:::

::: proof
Equipping $M_{m,n}(\mathbb{C})$ with the real inner product $\langle S, W\rangle_{\mathrm{HS}} = \operatorname{Re}\operatorname{Tr}(S^\dagger W)$ identifies it isometrically with a finite-dimensional real Euclidean space, inside which the unnormalized separable cone $\mathcal{S}_{m,n}$ is a closed convex cone (closedness follows from Carathéodory bounds on compact unit-trace slices lifted to the cone). Applying Moreau's conic orthogonal decomposition and residual-witness theorem to $R$ produces the unique nearest cone point $P = \Pi_{\mathcal{S}}(R)$ satisfying $R = P + r$, $\langle P, r\rangle_{\mathrm{HS}} = 0$, and $\langle S, r\rangle_{\mathrm{HS}} \le 0$—equivalently $\langle S, W\rangle_{\mathrm{HS}} \ge 0$ for $W = -r$—for every $S \in \mathcal{S}_{m,n}$. Evaluating $\langle S, W\rangle_{\mathrm{HS}} \ge 0$ on rank-one positive semidefinite product generators $S = |a\rangle\langle a| \otimes |b\rangle\langle b|$ yields block positivity of $W$. Because $R$ is positive semidefinite and hence Hermitian ($R^\dagger = R$), and conjugate transposition preserves both $\mathcal{S}_{m,n}$ and Hilbert–Schmidt distance, uniqueness of the nearest cone point forces $P^\dagger = P$, whence $W = P - R$ is Hermitian. Expanding $\langle P + r, -r\rangle_{\mathrm{HS}}$ with $\langle P, r\rangle_{\mathrm{HS}} = 0$ gives $-\langle r, r\rangle_{\mathrm{HS}} = -\|r\|_{\mathrm{HS}}^2$. Finally, if $R \notin \mathcal{S}_{m,n}$, membership $P \in \mathcal{S}_{m,n}$ forces $r = R - P \neq 0$, so $\|r\|_{\mathrm{HS}}^2 > 0$ and $\langle R, W\rangle_{\mathrm{HS}} < 0$. The full proof is checked by the Lean kernel.
:::

Reading [@thm-appi-kraus-channel-completion] alongside [@thm-appi-separable-residual-witness], keep their roles cleanly separated: Section I.4 provides a **constructive CPTP completion** for projection-supported Kraus families, whereas Section I.5 provides a **canonical conic separation certificate** via Hilbert–Schmidt projection onto the unnormalized separable cone. Together they illustrate constructive realizability versus dual non-attainability witnesses, without turning $\Pi_{\mathcal{S}}$ into a tractable numerical algorithm or claiming a unified primal–dual approximate-recovery theorem for general quantum channels.

---

## I.6 Scope Audit of Domains, Carrier Types, and Epistemic Boundaries Across I.1–I.5 {#sec-appendix-i-6}

To make cross-section auditing immediate, the table below summarizes the exact carrier types, hypotheses, total-function guards, verified conclusions, and excluded extrapolations for all five theorems in this appendix:

| Section & Anchor | Carrier & Dimension Scope | Key Hypotheses & Total-Function / Normalization Guards | Kernel-Verified Conclusion | Excluded Extrapolations & Scope Limits |
| :--- | :--- | :--- | :--- | :--- |
| **I.1** [@thm-appi-reverse-test-attainment] | Concrete von Neumann algebra $M$ on a complete complex Hilbert space $H$ (including infinite dimensions) and candidate measure spaces | $\rho, \sigma \ge 0$, $\rho + \sigma$ order-normal, $f$ convex on $(0, \infty)$; closed perspective cost uses positive-hinge integrals in $[-\infty, +\infty]$ to avoid division by zero or nonpositive logarithms | Compatible moment family $F$, regular finite measure on $[0,1]$, contractive normal positive $L^1$ map $\Gamma$, and normal $L^1$ reverse test attaining $\inf \mathcal{A}_f(\rho, \sigma) > -\infty$ | Infimum may equal $+\infty$ (only $-\infty$ is excluded); does not guarantee finite-atom support in infinite dimensions or supply a solver |
| **I.2** [@thm-appi-bures-dual-barycenter] | Finite complex matrices $M_m(\mathbb{C})$, $m, n \in \mathbb{N}$ ($\sum_j w_j = 1 \implies n \ge 1$) | $\forall j,\; w_j > 0$, $\sum_j w_j = 1$; $A_j, T_j, W$ and competitors $X$ strictly positive definite; explicit dual certificate $T_j W T_j = A_j$ and $\sum_j w_j T_j = I_m$ | $W$ uniquely minimizes weighted $d_{\mathrm{BW}}^2$ over all positive-definite matrices and fixes the barycenter selector to $W$ | Does not prove certificate-free existence algorithms or unconditional uniqueness on singular positive semidefinite boundaries |
| **I.3** [@thm-appi-subentropy-guessing] | Finite index sets $X, B$ and finite-dimensional density states (normalization forces $X, B$ nonempty) | $p \ge 0$, $\sum_x p(x) = 1$, $\rho_x \in \mathcal{D}(B)$; determinant integral on $(0,\infty)$ handles repeated eigenvalues smoothly; $0 < p_{\mathrm{guess}} \le 1$ validates the natural logarithm | $Q(X \mid B)_{\mathrm{sub}} \le 1 - p_{\mathrm{guess}} \le -\ln p_{\mathrm{guess}}$ | Must not replace subentropy with von Neumann conditional entropy or claim general tripartite strong subadditivity |
| **I.4** [@thm-appi-kraus-channel-completion] | Finite matrix spaces $M_a(\mathbb{C}) \to M_b(\mathbb{C})$ with finite $a, b, s$ | $P^\dagger = P$, $P^2 = P$, $\sum_{i \in s} K_i^\dagger K_i = P$, explicit reset index $v \in b$; $\operatorname{Tr}((I-P)X)$ is complex in general and a probability weight only on density states | Resetting residual trace on $I - P$ onto $E_{v,v}$ yields a trace-preserving completely positive quantum channel on all matrices | Reset completion enforces CPTP validity only; it neither inverts noise on $I - P$ nor preserves information outside $P$ |
| **I.5** [@thm-appi-separable-residual-witness] | Finite bipartite matrices $M_{m,n}(\mathbb{C})$, $m, n \in \mathbb{N}$ (zero dimension permitted) | $R \succeq 0$; distance uses real Hilbert–Schmidt coordinate norm, pairing is $\operatorname{Re}\operatorname{Tr}(S^\dagger W)$; $\mathcal{S}_{m,n}$ allows $k = 0$ and **imposes no unit-trace constraint** | Nearest cone point $P$ yields Hermitian block-positive witness $W = P - R$ with $\langle S, W\rangle_{\mathrm{HS}} \ge 0$ on all separable $S$ and $\langle R, W\rangle_{\mathrm{HS}} = -\|R - P\|_{\mathrm{HS}}^2$ ($< 0$ if non-separable) | $P$ is the nearest unnormalized cone point (not nearest normalized state); metric projection is non-algorithmic; not a general channel recovery theorem or optimization dual to I.4 |

## I.7 Proofs of Three Constructions: Pure Initial States with a Prescribed Entropy Curve, a Dilation Schedule with a Round Limit, and Gate Networks {#sec-appendix-i-7}

This section completes the constructions behind three manual derivations in Chapter 39. They have no frozen Lean declaration and are not among the five results audited in I.6.

### I.7.1 A Pure Initial State with a Prescribed Entropy Curve (`manual derivation`) {#sec-appendix-i-7-1}

In the bitwise lift of Regime B in [§39.18.3](ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.md#sec-ch39-48-3), site `42` is empty, the other `63` qubits are in a globally pure state, each burst emits three of them, and $S_k$ is the von Neumann entropy of the exterior after burst $k$, in bits. Every real sequence with $S_0=S_{21}=0$, $S_k\ge 0$ and $\lvert S_k-S_{k-1}\rvert\le 3$ is realized by some pure initial state. The proof is as follows.

Interpolating linearly inside each burst, it suffices to treat qubits emitted one at a time and sequences $s_0=0,s_1,\dots,s_{63}=0$ with steps of at most $1$. Let $\sigma_\lambda=\operatorname{diag}(1-\tfrac{\lambda}{2},\tfrac{\lambda}{2})$; its entropy increases strictly from $0$ to $1$ on $\lambda\in[0,1]$. For $s=n+f$ ($n$ an integer, $0\le f<1$) let $p(s)$ be the product of $n$ uniform two-point distributions and the $\sigma_\lambda$ of entropy $f$. First, if $\lvert s-t\rvert\le 1$ there is a pure state of three systems $E'BR'$, with $B$ one qubit, in which $E'$ and $R'$ have non-zero spectra $p(s)$ and $p(t)$. By symmetry let $s\le t$; letting $E'$ and $R'$ share $n$ further Bell pairs reduces to $0\le s<1$, and we let $\sigma_\lambda$ have entropy $s$. If $t\le 1$, take $\sigma_{\lambda'}$ of entropy $t$ with $1-\lambda'=(1-\mu)(1-\lambda)$, put $\sqrt{1-\mu/2}\,\lvert0\rangle+\sqrt{\mu/2}\,\lvert1\rangle$ on $B$ and $\sigma_\lambda$ on $R'$, apply a controlled-NOT from $B$ to $R'$ and purify with $E'$: the spectrum of $BR'$ is unchanged and the reduced state of $R'$ is $(1-\tfrac{\mu}{2})\sigma_\lambda+\tfrac{\mu}{2}X\sigma_\lambda X=\sigma_{\lambda'}$. If $t=1+g$, then $0\le g\le s$; take $\sigma_{\lambda'}$ of entropy $g$, apply $\cos\theta+i\sin\theta\,\mathrm{SWAP}$ to the state $\sigma_{\lambda'}\otimes\tfrac12 I$ of $E'B$ and purify with $R'$: the spectrum of $R'$ is $p(t)$, and the reduced state of $E'$ is $\cos^2\theta\,\sigma_{\lambda'}+\sin^2\theta\,\tfrac12 I$, which equals $\sigma_\lambda$ for a suitable $\theta$. Finally, glue one qubit at a time: if the state built so far has Schmidt spectrum $p(s_j)$ between the first $j$ qubits and an auxiliary space, send the Schmidt vectors of the auxiliary space isometrically to the matching vectors on the $BR'$ side of the three-system state; earlier cuts are unchanged and the new cut has spectrum $p(s_{j+1})$. Since $s_{63}=0$, the auxiliary space ends in a pure state and can be dropped.

If a Haar-random unitary is first applied to the pure state of these `63` qubits, put $a=2^{\min(3k,63-3k)}$ and $b=2^{63}/a$. The average of two copies of a Haar-random pure state is the normalized projection $(I+\mathrm{SWAP})/(ab(ab+1))$ onto the symmetric subspace (it commutes with every $U\otimes U$, and the symmetric subspace is irreducible); pairing it under the trace with the operator that swaps only the two exteriors gives the mean purity of the exterior state, $(ab^2+a^2b)/(ab(ab+1))=(a+b)/(ab+1)<(1+a/b)/a$. Since entropy is at least minus the logarithm of purity and $-\log_2$ is convex, the mean entropy falls short of the bound $\min(3k,63-3k)$ by less than $\log_2(1+a/b)\le\log_2\tfrac98<0.17$ bit (`manual derivation`). The exact mean was conjectured by D. N. Page (*Phys. Rev. Lett.* 71, 1291, 1993) and proved by S. K. Foong and S. Kanno (*Phys. Rev. Lett.* 72, 1148, 1994); an evaporation model that exchanges hole and radiation qubits one by one, with an assumed highly scrambled initial state, is given by K. Osuga and D. N. Page (*Phys. Rev. D* 97, 066023, 2018) (`literature results, not formalized in this book`).

### I.7.2 A Dilation Schedule with a Round Limit (`manual derivation`) {#sec-appendix-i-7-2}

Start from one cell of $\mathbb{Z}^3$. For a rational rotation $R$ with common denominator $q$ (so that $qR$ is an integer matrix), one step adds the set $\{0,\pm qRe_1,\pm qRe_2,\pm qRe_3\}$ to the occupied set and lasts $q$ ticks. Some order of such steps makes the convex hull of the occupied set, divided by the total number of ticks, tend to the ball of radius $\rho=3\sqrt2\arccos(1/3)/(2\pi)$; this is used in [§39.16.4](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#sec-ch39-46-4). The proof is as follows.

Let $O=\operatorname{conv}\{\pm e_i\}$ and $h_{RO}(v)=\max_i\lvert(R^{-1}v)_i\rvert$; its average over $R\in\mathrm{SO}(3)$ is $\rho\lvert v\rvert$ with $\rho=3\sqrt2\arccos(1/3)/(2\pi)$ (the spherical region of each cube face gives $\int u_3\,d\Omega=\sqrt2\arccos(1/3)$; add the six faces and divide by $4\pi$). Since $\mathrm{SO}(3,\mathbb{Q})$ is dense, for every $\sigma\ge1$ there is a finite set $F_\sigma\subset\mathrm{SO}(3,\mathbb{Q})$ over which the average of $h_{RO}$ differs from $\rho$ by less than $1/\sigma$ everywhere on the unit sphere. Let $Q_\sigma$ be a common multiple of the denominators in $F_\sigma$; one round gives each $R\in F_\sigma$ a time of $Q_\sigma$ ticks, $c_\sigma=\lvert F_\sigma\rvert Q_\sigma$ in all, and stage $\sigma$ repeats this round until the total time is at least $(\sigma+1)c_{\sigma+1}$. The share of the unfinished round tends to $0$ at all times, and so does the weighted mean of the errors of the finished rounds; hence the support function of the hull divided by the time tends uniformly to $\rho$.

### I.7.3 Gate Networks on the Torus and the Plane (`manual derivation`) {#sec-appendix-i-7-3}

The example taken in [§39.19.3](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md#sec-ch39-49-3) is this: each axis gate of box $(c,j)$ takes the same-axis current bits of the left neighbor $(c-1,j)$ and the upper neighbor $(c,j-1)$ as $a$ and $b$, its output is written into the box's own current bit, all other bits are kept, and all boxes are updated together. We prove the three claims made there about it.

Only the $x$ axis is used. Let bits `4` and `5` of $h$, the three outer past bits, and the current bits of the $y$ and $z$ axes all be $0$. The $y$ and $z$ gates are always evaluated at $a=b=0$, where they return bit `4` and the outer $p_y$, both $0$, so the current bits of these two axes stay $0$; the $x$-axis current bits evolve by themselves under the gate words $g_{x,4}$, which are never rewritten. Gate word $10$ moves the left neighbor's signal one box right, $12$ moves the upper neighbor's signal one box down, and unused boxes get gate word $0$. Let signal $k$ of $m$ signals ($0\le k<m$) start at $(3k,-3k)$. One operation takes six beats, translates every signal by $(3,3)$, and does one of two things to signals $k$ and $k+1$ (values $a$ and $b$), while every other signal goes down, down, down, right, right, right; coordinates below are relative to $(3k,-3k)$. Exchange: in two beats $a$ moves right to $(2,0)$ and $b$ moves down to $(3,-1)$; in the third beat $(2,1),(3,0),(4,-1)$ with gate words $12,6,10$ give $a,\,a\oplus b,\,b$; in the fourth, $(3,1),(4,0)$ with gate word $6$ give $b,\,a$; in two more beats $b$ reaches $(3,3)$ and $a$ reaches $(6,0)$. Gate: $a$ goes down, down, down, right, right, right to $(3,3)$, a second copy of it moves right to $(2,0)$, and $b$ moves down to $(3,-1)$; in the third beat $(3,0)$ with an arbitrary gate word $g$ gives $\gamma_4(g,a,b)$, which then moves right to $(6,0)$. Checking box by box, no box is used twice.

Finite torus. Copying ($10$), constants ($0,15$), NAND ($7$), and adjacent exchanges compose to any Boolean circuit, so a map $F:\mathbb{B}^m\to\mathbb{B}^m$ given by a circuit (work bits counted in $m$ and overwritten by constants before use) is a sequence of $R$ operations with $R$ polynomial in the circuit size; add operations that change no value until $R\ge 2m$, translate operation $r$ by $(3r,3r)$, and place everything on the torus of side $N=3R$. The boxes used satisfy $-3\le c-j\le 6m-6$, a width less than $N$, so going once around the torus produces no overlap except that the end meets the beginning, and the result is a closed band of $2N$ layers, each reading only the layer before it. Load each layer with the contents computed along the band from an input $u$, set all other current bits to $0$, and call this state $X(u)$. After $2N$ beats it becomes $X(F(u))$; hence $X(u)$ reaches a fixed point if and only if $u$ does under iteration of $F$, and with the inner words and past bits prescribed as above the network has a fixed point if and only if $F$ has one ($x$-axis pixels never read the $y$ or $z$ axes, and the $x$ bit of an unused box can only be $0$). For a given deterministic polynomial-space machine, let $F$ fix accepting configurations and, on all others, make one step (staying put after a rejecting halt) and flip an extra bit; the initial configuration then reaches a fixed point if and only if the machine accepts. In the other direction, the state has polynomially many bits, so simulating beat by beat with a counter decides the question; the first problem is $\mathrm{PSPACE}$-complete. For a Boolean circuit $\varphi$ let $F(y,s)=(y,\,s\oplus\neg\varphi(y))$; it has a fixed point if and only if $\varphi$ is satisfiable, and in the other direction one guesses the current bits and checks them, so the second problem is $\mathrm{NP}$-complete. A fixed point is a state that no single box changes when it updates alone, so it does not depend on the update order.

Infinite plane. Take $m\ge3$ and repeat the layout doubly periodically by $(3m,-3m)$ and $(3R,3R)$, with $m$ signals to a block and adjacent exchanges allowed across block borders; still no box is used twice. Each block stores one cell of a one-dimensional cellular automaton: make two copies of the cell state; exchanging one copy, bit by bit, with each of the other $m-1$ signals on its right moves each bit $m-1$ places right and every other signal one place left, hence by exactly one block relative to the others; the other copy is moved one block to the left in the same way, and since both copies have equally many bits the one-place shifts cancel; gates inside a block then compute any local rule of radius one, after which the work bits are set to zero and the order of the signals is restored. The automaton makes one step every $6R$ beats while all signals are translated by $(3R,3R)$. Encode the quiescent state as all zeros; the doubly periodic state $X_0$ computed along the bands from the all-quiescent pattern is a fixed point. Replacing only the contents of the antidiagonal $c+j=0$ by those of a finite pattern is a finite change of $X_0$. The new value of antidiagonal $d$ depends only on antidiagonal $d-1$, so the change advances by one antidiagonal per beat and undergoes the evolution of the automaton on the way, while all other antidiagonals stay equal to $X_0$. If the pattern ever becomes entirely quiescent, the state returns to $X_0$; if it never does, some box still changes at arbitrarily late times and no fixed point is ever reached. Let the automaton simulate a universal Turing machine that, after halting, erases the tape it has used and lets its head vanish; deciding whether a fixed point is reached is then deciding halting, so there is no algorithm.

That reachability is $\mathrm{PSPACE}$-complete and existence of a fixed point $\mathrm{NP}$-complete for finite Boolean networks are results of a known type: for the former see C. L. Barrett, H. B. Hunt III, M. V. Marathe, S. S. Ravi, D. J. Rosenkrantz, and R. E. Stearns (*J. Comput. System Sci.* 72, 1317–1345, 2006), and for both T. Chatain, S. Haar, J. Kolčák, and L. Paulevé (arXiv:1808.10240v2, Propositions 6 and 7); that a monotone map of a complete lattice has a least fixed point is a theorem of A. Tarski (*Pacific J. Math.* 5, 285–309, 1955, Theorem 1) (`literature result, not formalized in this book`). What is added here is only that the gate words and bit order of that page suffice to realize the circuits needed.

## I.8 Probabilities on Rational Rays That Do Not Have the Born Form {#sec-appendix-i-8}

This section proves the statements of [§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md) about $\mathbb{Q}^3$ (`manual derivation`). A frame is a set of three pairwise orthogonal rational rays; a real function whose sum is the same on every frame is called a frame function.

Let $q\equiv3\pmod 4$ be a prime and $\lVert v\rVert^2=q^km$ with $q\nmid m$. Put $h_q(v)=0$ when $k$ is even, and let $h_q(v)$ be the Legendre symbol $(m/q)$ when $k$ is odd; multiplying $v$ by a rational number only multiplies $\lVert v\rVert^2$ by a square, so $h_q$ is a function of the ray. It sums to $0$ on every frame. The product of the three squared norms is the square of a determinant, so $k$ is odd for none of them or for exactly two. In the second case let $a,b$ be the unit parts of those two and $c$ that of the third; over the $q$-adic numbers $x^2+y^2+z^2$ is equivalent to $q(aX^2+bY^2)+cZ^2$. If $(a/q)=(b/q)$, then, since $-1$ is not a square modulo $q$, $aX^2+bY^2$ has only the trivial zero modulo $q$, so a primitive zero would satisfy $q\mid Z$ and then $q\mid X,Y$, a contradiction; yet $x^2+y^2+z^2$ does have a nonzero zero at every odd prime $q$. Hence $(a/q)=-(b/q)$. For $q=3$, $f=(1+h_3)/3$ is the example in the text.

Measure the distance between rays by angle. A frame function $f$ that is continuous at one ray $p$ must be $v^{\mathsf T}\rho v/\lVert v\rVert^2$ with $\rho$ a real symmetric matrix, so a frame function not of this form is discontinuous everywhere. Let $p$ be any real direction, suppose that $f$ oscillates by at most $\varepsilon$ on the rational rays in some neighbourhood of $p$, and let $x\perp p$ be a real direction. Fix two rational rays $p_1,p_2$ close to $p$ with $x,p_1,p_2$ linearly independent. For rational rays $x',x''$ close enough to $x$, the plane through $x'$ and $p_1$ and the plane through $x''$ and $p_2$ are rational and meet in a rational ray $y$; as $x',x''\to x$ the two planes tend to two planes that meet only in $x$, so $y$ is near $x$ as well. In the first plane $x'$ and $y$ have perpendicular rational rays $u'$ and $u$, both near $p$, and the normal of the plane completes both pairs to frames; so $f(x')+f(u')=f(y)+f(u)$ and $\lvert f(x')-f(y)\rvert\le\varepsilon$. The same holds for $x''$, so $f$ oscillates by at most $2\varepsilon$ near $x$. Every direction is perpendicular to some direction in $p^\perp$, so $f$ oscillates by at most $4\varepsilon$ near every direction. Letting $\varepsilon\to0$, $f$ extends continuously to the real rays; rational rotations are dense in $\mathrm{SO}(3)$, so the extension is again a frame function, and every continuous frame function on real three-dimensional space is a quadratic form (A. M. Gleason, *J. Math. Mech.* 6, 885–893, 1957, Theorem 2.3, where nonnegativity is not assumed; the estimate of the oscillation above adapts Lemmas 2.6 and 2.7 of that paper to rational rays; `literature result, not formalized in this book`).

## I.9 Additive Assignments on the Rays of $\mathbb{Q}^n$ (`manual derivation`) {#sec-appendix-i-9}

Give $\mathbb{Q}^n$ its standard inner product and write $N(v)=v\cdot v$, called the norm of $v$ (the squared length); the norm of a ray is that of its primitive integer vector. A ray is $\mathbb{Q}v$ with $v\ne0$, and a frame is a set of $n$ pairwise orthogonal rays. Let $f$ be a real-valued function on rays whose sum over every frame is the same number $w$; nothing is assumed about positivity, boundedness, or continuity. Claim: for $n\ge4$ there is a unique real symmetric matrix $A$ with $f(\mathbb{Q}v)=v^{\mathsf T}Av/v^{\mathsf T}v$, and $\operatorname{Tr}A=w$. Put $F(v)=N(v)f(\mathbb{Q}v)$ and $F(0)=0$, so that $F(\lambda v)=\lambda^2F(v)$ for $\lambda\in\mathbb{Q}$; we must show that $F$ is a quadratic form. The composite of $f$ with a similarity satisfies the same hypothesis.

**Step 1: a finite identity ($n=4$).** The following `31` frames carry coefficients $y$ whose sum is $0$.

- $y=3/2$: $(0,0,0,1)\;(0,1,-1,0)\;(1,1,1,0)\;(2,-1,-1,0)$.
- $y=1$: $(0,0,0,1)\;(1,-1,0,0)\;(1,1,-2,0)\;(1,1,1,0)$; $(0,0,1,-1)\;(1,-1,0,0)\;(1,1,-1,-1)\;(1,1,1,1)$; $(0,1,-1,-2)\;(1,1,1,0)\;(2,-2,0,-1)\;(2,1,-3,2)$; $(0,1,-1,-1)\;(1,-1,0,-1)\;(1,0,-1,1)\;(1,1,1,0)$; $(0,2,-1,-1)\;(1,2,6,-2)\;(2,1,0,2)\;(4,-2,-1,-3)$; $(1,-3,-3,-1)\;(1,-1,2,-2)\;(2,2,-1,-1)\;(3,-1,1,3)$; $(1,-1,-3,-2)\;(1,2,-3,4)\;(3,-2,1,1)\;(3,4,1,-2)$.
- $y=1/2$: $(0,0,1,0)\;(0,1,0,-3)\;(0,3,0,1)\;(1,0,0,0)$; $(0,1,-2,-2)\;(2,-4,-3,1)\;(2,0,1,-1)\;(3,4,-2,4)$; $(0,1,-1,-6)\;(0,3,-3,1)\;(1,1,1,0)\;(2,-1,-1,0)$; $(0,2,-2,-1)\;(1,-1,0,-2)\;(1,1,1,0)\;(3,-1,-2,2)$; $(0,2,-1,-2)\;(1,-3,2,-4)\;(1,-1,-2,0)\;(6,2,2,1)$; $(1,-1,-6,0)\;(1,1,0,-2)\;(1,1,0,1)\;(3,-3,1,0)$; $(1,-1,0,-1)\;(1,1,-1,0)\;(2,-3,-1,5)\;(3,2,5,1)$.
- $y=-1/2$: $(0,0,0,1)\;(1,-1,-6,0)\;(1,1,0,0)\;(3,-3,1,0)$; $(0,0,1,0)\;(1,-1,0,-2)\;(1,-1,0,1)\;(1,1,0,0)$; $(0,1,-2,-2)\;(1,-2,-1,0)\;(1,2,-3,4)\;(6,2,2,-1)$; $(0,1,-1,-6)\;(0,1,1,0)\;(0,3,-3,1)\;(1,0,0,0)$; $(0,1,-1,0)\;(0,1,1,0)\;(1,0,0,-3)\;(3,0,0,1)$; $(0,2,-2,-1)\;(2,-1,-1,0)\;(2,1,3,-4)\;(3,4,2,4)$; $(0,2,-1,-2)\;(1,-1,-2,0)\;(1,1,0,1)\;(3,-1,2,-2)$; $(0,2,-1,-1)\;(1,1,1,1)\;(3,-1,-3,1)\;(3,-1,2,-4)$; $(0,2,-1,-1)\;(2,-3,-1,-5)\;(2,0,-1,1)\;(3,2,5,-1)$; $(1,-3,-3,-1)\;(1,1,-1,1)\;(1,1,0,-2)\;(4,-2,3,1)$.
- $y=-1$: $(0,0,1,-1)\;(0,1,-1,-1)\;(2,2,1,1)\;(3,-2,-1,-1)$; $(0,1,-1,-2)\;(1,2,6,-2)\;(2,-2,0,-1)\;(4,3,-1,2)$; $(0,1,-1,-1)\;(1,2,0,2)\;(2,-1,-1,0)\;(2,1,3,-2)$; $(1,-3,-1,-3)\;(1,1,-2,0)\;(1,1,1,-1)\;(4,-2,1,3)$; $(1,-1,-3,-2)\;(1,-1,0,1)\;(1,-1,2,-2)\;(1,1,0,0)$.
- $y=-2$: $(0,0,0,1)\;(0,0,1,0)\;(1,-1,0,0)\;(1,1,0,0)$.

Average the weighted sum over the `8` symmetries generated by $x_1\leftrightarrow x_2$, $x_3\to-x_3$, and $x_4\to-x_4$. All other rays cancel, leaving

$$
3f(1,1,1,0)+3f(1,1,-1,0)-4f(1,1,0,0)-2f(0,0,1,0)=0,
$$

that is, $F(a+b)+F(a-b)=2F(a)+2F(b)$ at $a=(1,1,0,0)$, $b=(0,0,1,0)$. Composing with signed permutations gives its images.

**Step 2: rays of norm at most $6$.** Let $T$ be the `16` rays whose primitive integer vectors have norm $1$ or $2$, and $S$ the `88` rays with norm $1,2,3,4$, or $6$. The frames $e_i+e_j,e_i-e_j,e_k,e_l$ and the coordinate frame give $F(e_i+e_j)+F(e_i-e_j)=2F(e_i)+2F(e_j)$, so a unique quadratic form equals $F$ on $T$, and its trace is $w$. Subtract it: we may assume $F=0$ on $T$ and $w=0$. Norm $3$: by Step 1, $F$ changes sign whenever one coordinate of $(\pm1,\pm1,\pm1,0)$ changes sign; changing all three gives the same ray but three sign changes of $F$, so $F=0$. Norm $4$: the frame $(1,1,1,1),(1,1,-1,-1),(1,-1,0,0),(0,0,1,-1)$ and its images show that $F$ changes sign whenever two coordinates change sign together; changing coordinates $3,4$ and then $2,3$ is the same as changing $2,4$ once, so $F=0$. Norm $6$: use the frame $(2,1,1,0),(0,1,-1,0),(1,-1,-1,0),e_4$ and its images. Hence $F$ equals on $S$ a quadratic form, which is determined by its values on $T$.

**Step 3: translates.** Regard $\mathbb{Q}^4$ as the algebra $H$ of rational quaternions, with $N(x)=x\bar x$. The maps $L_ax=ax$ and $R_ax=xa$ are similarities; let $\Gamma$ be the group they generate. For $g\in\Gamma$, Step 2 applied to $f\circ g$ gives a unique quadratic form $Q_g$ that equals $F$ on the rays $gS$. Let $K=\{k\in\Gamma: Q_{gk}=Q_g\ \text{for all}\ g\in\Gamma\}$, which is a group. If $kT\subset S$ then $k\in K$, because $Q_{gk}$ and $Q_g$ both equal $F$ on $gkT$. Let $\mathcal{O}$ be the ring of Hurwitz integers. Each of its `24` units $u$ satisfies $uT\subset S$: $ut$ has norm $1$ or $2$, an element of $\mathcal{O}$ of norm $1$ spans a ray of primitive norm $1$ or $4$, and an element of norm $2$ has integer coordinates. The same holds for $u$ of norm $3$ with integer coordinates, because $ut$ is then an integer vector of norm $3$ or $6$. Every element of $\mathcal{O}$ of norm $3$ is a unit times such a $u$ (an $x$ with half-odd coordinates is $2y+\omega$ with $y$ an integer vector and $\omega$ a unit, and $\bar\omega x=1+2\bar\omega y$ has integer coordinates), and since $\mathcal{O}$ is a principal ideal ring, an element of norm $3^m$ is a product of $m$ elements of norm $3$. With $R=\mathcal{O}[1/3]$ we therefore have $L_u\in K$ for every invertible $u\in R^\times$, and $u=L_u1$ gives

$$
F(gu)=Q_g(gu)\qquad(g\in\Gamma,\ u\in R^\times).
$$

**Step 4: $L_c\in K$ whenever $N(c)=1$.** The case $c=-1$ is clear, since rays do not change. Otherwise let $d\in\mathcal{O}$ be a positive integer multiple of $1+c$; from $c(1+\bar c)=1+c$ we get $c=d\bar d^{-1}$. Put $m=N(d)$, $k(x)=\bar dx\bar d$, and $k_0(x)=dx\bar d$. Then $L_c=k_0k^{-1}$, so it suffices that $k,k_0\in K$. Let $h$ be either of them, let $R^1$ be the group of norm-one elements of $R$, and let $X=\{x\in R^1: h(x)/m\in R\}$; the norm of $h(x)/m$ is always $1$. For $x\in X$, apply the last formula to the pairs $(g,h(x)/m)$ and $(gh,x)$: $Q_g(gh(x))=F(gh(x))=Q_{gh}(gh(x))$. The quadratic form $q=(Q_{gh}-Q_g)\circ gh$ thus vanishes on $X$, and we must show $q=0$.

Since $H$ splits at $3$, its norm-one group is noncompact there, and strong approximation applies with the set of places $\{\infty,3\}$: $R^1$ is dense in $\prod_{p\ne3}\mathcal{O}_p^1$. (Over the reals the group is compact, and with $\{\infty\}$ alone the theorem fails.) For $p\ne3$ let $X_p=\{x\in\mathcal{O}_p^1: h(x)/m\in\mathcal{O}_p\}$, an open set, equal to $\mathcal{O}_p^1$ when $p\nmid m$. Every $X_p$ is nonempty. For $k_0$ we have $k_0(x)/m=dxd^{-1}$; take $x=1$. For $k$ and $p=2$, $\mathcal{O}_2$ contains every element of norm $1$ of the division algebra $H_2$. For $k$ and $p\ge5$, $\mathcal{O}_p\cong M_2(\mathbb{Z}_p)$ with the determinant as norm; write $\bar d=k_1\operatorname{diag}(p^r,p^s)k_2$ with $k_i\in\mathrm{GL}_2(\mathbb{Z}_p)$ and take $x=k_2^{-1}zk_1^{-1}$, where $z$ is antidiagonal with entries that are $p$-adic units chosen so that $\det x=1$. Then $\bar dx\bar d=p^{r+s}k_1zk_2$, while $m$ is $p^{r+s}$ times a unit. So $X$ is dense in the nonempty open set $\prod_{p\ne3}X_p$, and for a prime $p\nmid6m$ it is dense in $\mathrm{SL}_2(\mathbb{Z}_p)$. If some nonzero real quadratic form vanished on $X$, then, the points of $X$ having rational coordinates, so would some nonzero quadratic form $q'$ with rational coefficients, and $q'$ would vanish on $\mathrm{SL}_2(\mathbb{Z}_p)$. When $\det y\in1+p\mathbb{Z}_p$ we have $\det y=s^2$ and $q'(y)=s^2q'(y/s)=0$; such $y$ fill a nonempty open subset of $\mathbb{Q}_p^4$, so $q'=0$, a contradiction. Hence $q=0$ and $h\in K$.

**Step 5: one quadratic form.** We have $F(v)=Q_{L_v}(v)$. If $N(v')=N(v)$, then $v'=cv$ with $N(c)=1$ and $L_{v'}=L_vL_{v^{-1}cv}$, so $Q_{L_{v'}}=Q_{L_v}$ by Step 4. For every norm $b$ there is therefore a quadratic form $P_b$ with $F=P_b$ on the vectors of norm $b$. The four members of the frame $v,iv,jv,kv$ have equal norms, which gives $\operatorname{Tr}P_b=w$. The claim fails for $n=3$ (a counterexample is in [Appendix I.8](#sec-appendix-i-8)), and this is also why that counterexample does not carry over: in dimension four every ray lies in a frame of equal norms, so an $f$ that depends only on the norm is the constant $w/4$, whereas in dimension three a frame of equal norms requires that norm to be a square. Let $b_1,\dots,b_4$ be the norms of the members $v_1,\dots,v_4$ of one frame. Since $\mathrm{SO}_4(\mathbb{Q})$ is dense in $\mathrm{SO}_4(\mathbb{R})$, $\sum_iP_{b_i}(u_i)=w$ for all real orthonormal bases of the same orientation. Comparing $(u_1,u_2,u_3,u_4)$ with $(u_2,-u_1,u_3,u_4)$ shows that $E=P_{b_1}-P_{b_2}$ takes equal values on any two orthogonal unit vectors, so it is constant on the unit sphere; its trace is zero, so $E=0$. Given $b>0$, choose $N(x,y,z,t)=b$ by the four-square theorem, with $(x,y)\ne0$ without loss of generality. This vector is orthogonal to $(-y,x,0,0)$, and $(x,y,0,0)$ is orthogonal to $e_3$, so $P_b=P_{x^2+y^2}=P_1$. Thus $F=P_1$, which proves the case $n=4$.

**Step 6: $n\ge5$.** Assume the claim in dimension $n-1$. If $N(u)=1$, then $u^\perp$ is isometric to $\mathbb{Q}^{n-1}$ by Witt's theorem and $f$ satisfies the hypothesis on $u^\perp$, so $F|_{u^\perp}$ is a quadratic form. The forms on the $e_k^\perp$ agree on intersections, and the coefficient of $x_ix_j$ can be read at any $k\ne i,j$, so there is a quadratic form $Q$ on $\mathbb{Q}^n$ equal to $F$ on every $e_k^\perp$. If $N(u)=1$ and $u\ne\pm e_k$, then $(F-Q)|_{u^\perp}$ vanishes on $u^\perp\cap e_k^\perp$ for $k=1,\dots,n$. At most two of these hyperplanes of $u^\perp$ coincide (only when $u$ lies in the plane of two coordinate axes), so at least four are distinct, whereas a nonzero quadratic form vanishes on at most two hyperplanes; hence $F=Q$ on $u^\perp$. Given $v\ne0$, the space $v^\perp$ is positive definite of dimension at least $4$ and represents $1$ over every $\mathbb{Q}_p$ and over $\mathbb{R}$, hence over $\mathbb{Q}$ by the Hasse–Minkowski theorem: there is $u\perp v$ with $N(u)=1$. So $F(v)=Q(v)$, which completes the proof.

If in addition $f$ takes values in $[0,1]$ and $w=1$, then $A$ is positive semidefinite with trace $1$, because rational directions are dense; if moreover $f(\mathbb{Q}\psi)=1$, then $A$ is the orthogonal projection onto $\psi$ and $f(\mathbb{Q}v)=(v\cdot\psi)^2/(N(v)N(\psi))$.

Known theorems used: strong approximation for quaternion algebras is Theorem 28.5.3 of J. Voight, *Quaternion Algebras*, Graduate Texts in Mathematics 288, Springer, 2021; Witt's cancellation theorem (Theorem 4), the fact that nondegenerate $p$-adic quadratic forms in at least four variables represent every nonzero number (corollary to Theorem 6), and the Hasse–Minkowski theorem (Theorem 8 and Corollary 1) are in J.-P. Serre, *A Course in Arithmetic*, Graduate Texts in Mathematics 7, Springer, 1973, Chapter IV (`Literature result, not formalized in this book`).

## I.10 Proofs of Two Probe Bounds in §38.26 {#sec-appendix-i-10}

This section proves the two manual derivations in the paragraph before the open-problem box of [§38.26.4](ch38-s26-hitchhikers-guide-to-klein64-and-dont-panic.md#sec-ch38-26-4). The notation is the one used there: the unknown divisor is a positive integer $d$, a probe $a$ is a natural number of our choice, and its reading is $a \bmod d$. The lower bound in I.10.1 has a frozen Lean declaration, cited there; the rest has none.

### I.10.1 Probes Fixed in Advance (`manual derivation`) {#sec-appendix-i-10-1}

Probes $a_1,\dots,a_k$ separate all $d \le N$ when $d \mapsto (a_1 \bmod d,\dots,a_k \bmod d)$ is injective on $\{1,\dots,N\}$. Two facts first. Writing $a = qd + s$ with $0 \le s < d$, the residue $a \bmod 2d$ is $s$ for even $q$ and $s+d$ for odd $q$, so $a \bmod d = a \bmod 2d$ exactly when $\lfloor a/d \rfloor$ is even. For $d < e$ put $g = \gcd(d,e)$, $d = gu$, $e = gv$, and write $a = te + s$ with $0 \le s < e$; then $a \bmod d = a \bmod e$ exactly when $s < d$ and $u \mid t$. In particular a probe in $[d,e)$ always separates $d$ from $e$.

Lower bound: if $k \ge 0$ and $N \ge 27^{2^{k+1}}$, then for any $k$ probes at most $N$ there is a positive integer $d$ with $2d \le N$ such that $d$ and $2d$ give the same readings, so the probes do not separate all $d \le N$. Equivalently, $k$ probes at most $N$ that separate all $d \le N$ satisfy $N < 27^{2^{k+1}}$, which for $N \ge 2$ means $k > \log_2 \log_{27} N - 1$ ([`fixed_probe_collision`](lean:D5/S3/Arith/DiophantineApproximation/FixedProbeCollision.fixed_probe_collision)). For $k = 0$ there are no probes and $d = 1$ works; from here on let $k \ge 1$. Let $\theta_i = a_i/N \in [0,1]$, ordered so that $\theta_1 \ge \dots \ge \theta_k$, and put $\theta_{k+1} = 0$. Let $s$ be the least $j \in \{0,\dots,k\}$ with $\theta_{j+1} \le \theta_1 \cdots \theta_j/(3 \cdot 9^j)$ (the empty product is $1$; $j = k$ always qualifies); then $\theta_1,\dots,\theta_s > 0$. For $0 \le j \le s$ put $R_j = 9^j/(\theta_1 \cdots \theta_j)$. Then $R_0 = 1$, and by the choice of $s$ we have $\theta_{j+1} > 1/(3R_j)$ for $j < s$, that is, $R_{j+1} = 9R_j/\theta_{j+1} < 27R_j^2$, so induction gives $R_j \le 27^{2^j-1}$. If $s = 0$, every $\theta_i \le \tfrac13$; take $z = 1$. Otherwise let $M_i = \lceil 8/\theta_i \rceil \le 9/\theta_i$ for $i \le s$, and divide $[0,1)^s$ into $Q = M_1 \cdots M_s \le R_s$ boxes of side $1/M_i$ in coordinate $i$. Of the $Q+1$ points given by $q = 0,1,\dots,Q$, whose coordinate $i$ is the fractional part of $q\theta_i$, two lie in the same box; the difference of their values of $q$ gives some $1 \le q \le Q$ for which every $q\theta_i$, $i \le s$, is within $1/M_i \le \theta_i/8$ of an integer. Take $z = q + \tfrac14$. For $i \le s$, $\theta_i z$ minus some integer lies in $[\theta_i/8, 3\theta_i/8]$. For $i > s$, $\theta_i \le \theta_{s+1} \le 1/(3R_s)$ and $R_s \ge 9$ give $0 \le \theta_i z \le (R_s + \tfrac14)/(3R_s) \le \tfrac13 + \tfrac{1}{108} < \tfrac38$. So every $\theta_i z$ has fractional part at most $\tfrac38$, and $1 \le z \le Z := 27^{2^k-1} + \tfrac14$, while $32Z^2 < 33 \cdot 27^{2^{k+1}-2} < 27^{2^{k+1}} \le N$. Let $d = \lfloor N/(2z) \rfloor \ge 1$ and $z' = N/(2d)$. Then $z \le z' < z/(1 - 2z/N) \le z + 4z^2/N$, so $\theta_i z'$ exceeds $\theta_i z$ by at most $4Z^2/N < \tfrac18$, and its fractional part therefore remains below $\tfrac12$. As $a_i/d = 2\theta_i z'$, every $\lfloor a_i/d \rfloor$ is even, and $d$ and $2d \le N$ give the same readings. Hence, for every $N \ge 2$, with probes at most $N$ the number needed exceeds $\log_2 \ln N - 3$ (this weaker corollary is not part of the declaration, `manual derivation`): if $N < 27^4$, then $\ln N < 16$ and the right-hand side is below $1$; if $N \ge 27^4$, take the largest $k$ with $27^{2^{k+1}} \le N$, so that $N < 27^{2^{k+2}}$ and the number needed is at least $k+1 > \log_2 \ln N - 1 - \log_2 \ln 27$, where $\log_2 \ln 27 < 1.73$.

Upper bound: if $N \ge 496$, $B \ge N-1$ and $\rho = 32/31$, then $N-1$, the numbers $\lfloor N\rho^{-j} \rfloor$ for $j = 1,\dots,90$, and $\lceil 5.61\ln N \rceil$ suitably chosen probes from $[\lceil N/2 \rceil, N-1]$ separate all $d \le N$, at most $5.61\ln N + 92$ probes in all. First take a pair $d < e$ with $d > N/16$. If $u \ge 16$: for $e = N$ we have $N-1 \in [d,e)$, and otherwise $t = \lfloor (N-1)/e \rfloor$ lies between $1$ and $15$ and is not divisible by $u$, so the probe $N-1$ separates the pair. If $u \le 15$: $e/d \ge 16/15 > \rho^2$, and the interval $[d\rho, d\rho^2)$ contains exactly one number $N\rho^{-j}$; from $d\rho^2 \le \tfrac{15}{16}\rho^2 N < N$ and $d\rho > N\rho/16$ we get $1 \le j \le 86$, and $d \ge 32$ gives $d\rho - 1 \ge d$, so $\lfloor N\rho^{-j} \rfloor$ lies in $[d,e)$. Now take a pair with $d \le N/16$. For $a$ uniform in $[\lceil N/2 \rceil, N-1]$, at most $d\bigl((N/2 + d)/(ue) + 1\bigr) = (N/2 + d)/v + d \le \tfrac{11N}{32}$ values satisfy $s < d$ and $u \mid t$ (here $v \ge 2$), while the interval contains at least $(N-1)/2$ integers, so a collision has probability at most $\tfrac{11N}{16(N-1)} < 0.7$. There are fewer than $N^2/16$ such pairs, so after $k$ independent such probes the expected number of pairs not yet separated is below $\tfrac{N^2}{16} 0.7^k$, which is less than $1$ for $k \ge 5.61\ln N$; some choice therefore separates all of them.

### I.10.2 The Constant of the Digit Cost (`manual derivation`) {#sec-appendix-i-10-2}

Let $d$ have no prior bound, let each question depend on the earlier answers, and let the cost $C(d)$ of a strategy at $d$ be the total number of binary digits of all probes asked until $d$ is identified. We prove that every strategy has $\limsup_{d \to \infty} C(d)/\log_2 d \ge 5$, and that some strategy has limit superior $3 + 2\sqrt{2}$.

Upper bound: take $\rho = 1 + 1/\sqrt{2}$, $\ell_j = \lceil \rho^j \rceil$ (strictly increasing) and $A_j = 2^{\ell_j} - 1$, and ask $A_1, A_2, \dots$ until a reading $r$ first falls below $A_k$; then $A_k - r$ is a positive multiple of $d$, and asking $A_k - r - 1$ returns $d - 1$. At that point $d > A_{k-1}$, so $\log_2 d \ge \ell_{k-1}$, while the cost is at most $\ell_1 + \dots + \ell_k + \ell_k$. Their ratio tends to $\rho^2/(\rho - 1) + \rho$ as $k \to \infty$; this is the minimum of that expression over $\rho > 1$ (attained where $2\rho^2 - 4\rho + 1 = 0$) and equals $3 + 2\sqrt{2}$. The value is reached: for $k \ge 3$ and $d = 2^{\ell_{k-1}}$, probe $k$ is the first whose reading falls below it and the last probe $2^{\ell_k} - d - 1$ has exactly $\ell_k$ digits, so the cost is exactly $\ell_1 + \dots + \ell_k + \ell_k$ while $\log_2 d = \ell_{k-1}$.

Lower bound: suppose some strategy and some $c < 5$ satisfy $C(d) < c\log_2 d$ for all large $d$. Follow the path on which every reading equals its probe (the path taken while $d$ exceeds every probe asked so far), and let $m_1 < m_2 < \cdots$ be the probes on it that exceed all earlier ones. The sequence is infinite, since otherwise the infinitely many $d$ above all of them would share their readings. Let $m_i$ have $b_i$ digits and put $S_i = b_1 + \dots + b_i$. Take $d = m_i + 1$. Then $\log_2 d \le b_i$, and every probe asked before $M = m_{i+1}$ is at most $m_i$ and reads itself, so $d$ follows the path up to $M$ and $C(d) \ge S_{i+1}$. If $M \ge 2d$, let $n = M - (M \bmod d)$, a multiple of $d$ with $n \ge 2d$. Every probe at most $m_i$ reads itself under both $n$ and $d$, and $n \le M < 2n$ gives $M \bmod n = M - n = M \bmod d$, so up to $M$ the two give identical readings. Later probes below $d$ still read themselves under both, so a probe of at least $d$ must be asked, and $C(d) \ge S_{i+1} + b_i$. If $M < 2d$, then $M \le 2m_i + 1$ and $b_{i+1} \le b_i + 1$. Hence for all large $i$ we have $S_{i+1} \le c(S_i - S_{i-1})$; in the first case also $S_{i+1} \le (c-1)(S_i - S_{i-1})$, and in the second $S_{i+1} - S_i \le S_i - S_{i-1} + 1$. With $x_i = S_i/S_{i-1}$, the first inequality and $x_{i+1} > 1$ give $x_i > c/(c-1)$, so $S_i$ grows at least geometrically and $\sum_i 1/S_i < \infty$. In the first case $x_{i+1} \le (c-1)(1 - 1/x_i) \le x_i - \delta$ with $\delta = 2\sqrt{c-1} - (c-1) > 0$ because $c - 1 < 4$; in the second $x_{i+1} \le 2 - 1/x_i + 1/S_i \le x_i + 1/S_i$. If the first case occurs infinitely often, the increments of the second case have a finite sum and $x_i$ eventually falls below $1$. If it occurs only finitely often, then $y_i = x_i - 1$ is eventually bounded and satisfies $y_i > 1/(c-1)$ and $y_{i+1} \le y_i/(1 + y_i) + 1/S_i \le y_i - \eta + 1/S_i$ for a fixed $\eta > 0$, so $y_i$ also eventually becomes negative. Both contradict $x_i > 1$, so the limit superior is at least $5$.

## I.11 How Many Levels a Survival Probability with a Fixed Decay Ratio Needs (`manual derivation`) {#sec-appendix-i-11}

This section proves the statements in Regime C of [§39.18.3](ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.md#sec-ch39-48-3) that concern the probability alone. Let $0<x<1$ and $r=\sqrt{x}$. We say that $n$ levels keep the law through tick $T$ if there are a unitary $U$ on $\mathbb{C}^n$ and a unit vector $\psi$ such that $a_t=\langle\psi,U^t\psi\rangle$ satisfies $\lvert a_t\rvert^2=x^t$ for $t=1,\dots,T$; here $x$ is the $\lvert c\rvert^2$ of the main text. The sentences below that carry a Lean link have frozen Lean declarations; the other statements have none. Let $p_1,\dots,p_n$ be the weights of $\psi$ on the eigendirections of $U$ (they add up to $1$ and may be zero) and $e^{i\theta_1},\dots,e^{i\theta_n}$ the eigenvalues, so that $a_t=\sum_kp_ke^{it\theta_k}$.

**When $T$ levels suffice.** Let $M_T$ be the matrix of order $T+1$ with $1$ on the diagonal and $-r^{\lvert i-j\rvert}$ elsewhere. Then $T$ levels can keep the law through tick $T$ if and only if $M_T$ is not positive definite. If $M_T$ is positive definite, the Gram matrix $A$ of $\psi,U\psi,\dots,U^T\psi$ satisfies $v^*Av\ge\lvert v\rvert^{\mathsf T}M_T\lvert v\rvert>0$ for every $v\ne0$ (with $\lvert v\rvert$ the vector of absolute values), so these $T+1$ vectors are linearly independent and at least $T+1$ levels are needed ([`levels_of_comparisonMatrix_posDef`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.levels_of_comparisonMatrix_posDef)). If $M_T$ is not positive definite, take $a_t=r^te^{i\pi\tau}$ for $1\le t\le T$ and let $\tau$ run from $0$ to $1$. The corresponding Toeplitz matrix runs from the positive definite matrix $(r^{\lvert i-j\rvert})$ to $M_T$. When it first becomes singular it is still positive semidefinite, hence the Gram matrix of $T+1$ vectors that span at most $T$ dimensions; sending the $i$-th vector to the next one preserves inner products and extends to a unitary on that span. For $r\le\frac13$ the absolute values of the off-diagonal entries in each row of $M_T$ add up to less than $\frac{2r}{1-r}\le1$, so $M_T$ is positive definite for every $T$ and $T+1$ levels are needed. For $r>\frac13$ the sum of all entries of $M_T$, divided by $T+1$, tends to $1-\frac{2r}{1-r}<0$, so $T$ levels suffice once $T$ is large. Thus $M_T$ is positive definite for every $T$ if and only if $x\le\frac19$ ([`comparisonMatrix_posDef_iff`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.comparisonMatrix_posDef_iff)). Since the largest eigenvalue of the off-diagonal part grows strictly with $r$, positive definiteness is lost once, at the smallest positive root of $\det M_T=0$. Hence for $T=2,3,4$ the condition for $T$ levels to suffice is $x\ge\frac13$, $9x^3+5x^2+3x\ge1$, and $x\ge\frac{\sqrt{13}-2}{9}$ respectively.

**How long $n$ levels can keep the law.** Necessarily $\bigl(\sum_kp_k^2\bigr)\bigl(1+T\frac{1-x}{1+x}\bigr)\le1$, and hence $T\le(n-1)\frac{1+x}{1-x}$ ([`horizon_bound`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.horizon_bound)). The matrix $K=(x^{\lvert i-j\rvert})_{0\le i,j\le T}$ has entries $\lvert a_{j-i}\rvert^2=\sum_{k,l}p_kp_le^{i(j-i)(\theta_k-\theta_l)}$. The terms with $k=l$ add up to $s\mathbf{1}\mathbf{1}^{\mathsf T}$ with $s=\sum_kp_k^2\ge\frac1n$, and the sum of the others is positive semidefinite. So $K-s\mathbf{1}\mathbf{1}^{\mathsf T}$ is positive semidefinite and $s\,\mathbf{1}^{\mathsf T}K^{-1}\mathbf{1}\le1$. The first and last components of $K^{-1}\mathbf{1}$ are $\frac1{1+x}$ and the others are $\frac{1-x}{1+x}$, so $n\ge\frac1s\ge\mathbf{1}^{\mathsf T}K^{-1}\mathbf{1}=1+T\frac{1-x}{1+x}$.

**Two levels cannot keep the law through tick `3`.** With phase difference $\theta$, the first two ticks give $4\cos^2\frac\theta2=1+x$, and tick `3` would require $(4\cos^2\frac\theta2-1)^2=1+x+x^2$, that is, $x^2=1+x+x^2$, which is impossible ([`horizon_of_few_levels`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.horizon_of_few_levels)).

**Equations for three levels.** For $\{i,j,k\}=\{1,2,3\}$ put $y_k=\cos(\theta_i-\theta_j)$ and $q_k=\frac{4p_ip_j}{1-x}\sin^2\frac{\theta_i-\theta_j}{2}$. Taking second differences in $t$ of $1-\lvert a_t\rvert^2=\sum_{i<j}4p_ip_j\sin^2\frac{t(\theta_i-\theta_j)}{2}$ shows that the law holds through tick $T$ if and only if $q_1+q_2+q_3=1$ and $\sum_kq_k\cos\bigl(t(\theta_i-\theta_j)\bigr)=-\frac{(1-x)x^{t-1}}{2}$ for $1\le t\le T-1$. In other words, the moments $m_t=\sum_kq_ky_k^t$ with $t\le T-1$ have the prescribed values

$$
m_1=\frac{x-1}{2},\quad m_2=\frac{x^2-x+2}{4},\quad m_3=\frac{x^3-x^2+3x-3}{8},\quad m_4=\frac{x^4-x^3+4x^2-4x+6}{16}.
$$

Let $e=y_1+y_2+y_3$, $e_2=y_1y_2+y_2y_3+y_3y_1$ and $e_3=y_1y_2y_3$. The three phase differences add up to zero, which means $1-e^2+2e_2+2e_3=0$, and for $T\ge4$ we also have $m_3-em_2+e_2m_1-e_3=0$. These two equations give

$$
e_3=\frac{2(x-1)e^2-2(x^2-x+2)e+x^3-x^2+x-1}{4(1+x)},\qquad e_2=\frac{e^2-1}{2}-e_3.
$$

**Three levels cannot keep the law through tick `5`.** In that case $m_4-em_3+e_2m_2-e_3m_1=0$ as well. Substituting the formulas above turns this into $4e^2+(6-2x)e+x^2-x+2=0$, whose discriminant is $4(1+x)(1-3x)$, so $x\le\frac13$. The bound above with $n=3$ and $T=5$ gives $x\ge\frac37$, a contradiction ([`horizon_of_few_levels`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.horizon_of_few_levels)).

**Three levels can keep the law through tick `4` if and only if $x\ge\frac12$.** Since two levels fail, all three weights are positive, the three eigenvalues are distinct, and $y_k<1$. If $y_1=y_2=u$, then $y_3=2u^2-1$, and $(y-u)(y-y_3)$ and its product with $y$ both take the value zero on the moments; this gives two equations in $u$ whose resultant is $\frac{x^2(1+x)^4}{64}\ne0$. So $y_1,y_2,y_3$ are distinct and $q_k=\dfrac{m_2-(y_i+y_j)m_1+y_iy_j}{(y_k-y_i)(y_k-y_j)}$. With $A_k=4p_ip_j=\frac{2(1-x)q_k}{1-y_k}$, the condition $p_1+p_2+p_3=1$ is equivalent to $(A_1A_2+A_2A_3+A_3A_1)^2=4A_1A_2A_3$. This is symmetric in $y_1,y_2,y_3$; substituting $e_2,e_3$ and removing nonzero factors turns it into $F(e,x)=0$, where $F$ has degree six in $e$ and its leading coefficient $64x(x^3-2x^2+2)$ is positive on $(0,1)$. Conversely, if a real root of $F$ gives distinct $y_k\in[-1,1)$ and positive $q_k$, the condition that the phase differences add up to zero supplies three phases, and the weights $p_k=\frac12\sqrt{A_iA_j/A_k}$ then give three levels that keep the law through tick `4`. The following facts come from exact elimination and isolation of real roots by computer algebra. Let $D$ be the discriminant of the cubic with roots $y_1,y_2,y_3$. The resultant of $F$ and $D$ in $e$ has no zero for $0<x<1$, so $D$ does not change sign along a real root of $F$. The discriminant of $F$ in $e$ has exactly three zeros in $(0,1)$, approximately $0.27269$ and $0.46565$, and exactly $\frac12$. At $x=\frac1{10},\frac3{10},\frac{12}{25}$ the polynomial $F$ has `6`, `4` and `2` real roots, and at each of the first two zeros it has one real double root; $D<0$ at all of these, and every other real root continues in $x$ to one of the three sample points. So for $x<\frac12$ the numbers $y_1,y_2,y_3$ cannot all be real, and three levels do not suffice.

At $x=\frac12$, $F$ has the double root $e=-\frac14$, for which $y_1,y_2,y_3$ are the roots of $32y^3+8y^2-16y-1=0$ and the weights are about $0.3817,0.4742,0.1441$; these three levels do keep the law through tick `4`. At $x=\frac35$ the simple root $e\approx-0.62871$ of $F$ gives distinct $y_k\in(-1,1)$ and positive $q_k$. This root continues as $x$ varies over $(\frac12,1)$. The $y_k$ stay real and distinct because $D>0$. If some $y_k$ were the first to reach $1$, the other two would be equal because the phase differences add up to zero, a contradiction. Being distinct, at most one $y_k$ can equal $-1$; the other two then satisfy $\lvert y_i\rvert,\lvert y_j\rvert<1$, and $(1-y_i^2)(1-y_k^2)=(y_j-y_iy_k)^2$ keeps the third from crossing $-1$. If some $q_k$ were the first to reach $0$, the relation between the $A_k$ would make another $q$ vanish too, so $m_2=m_1^2$, that is, $1+x=0$, which is impossible. So three levels suffice for every $x\ge\frac12$, which completes the proof.

**The number of levels saved is bounded.** Suppose exactly $n\le T$ levels are needed, let $k=T+1-n$ be the number saved compared with $T+1$, and let $f(\theta)=\sum_{\lvert t\rvert\le T}a_te^{-it\theta}=1+2\operatorname{Re}\sum_{t=1}^Ta_te^{-it\theta}$ (with $a_{-t}=\overline{a_t}$). Then $f$ changes sign at least $2k$ times on the circle. This step is the orthogonality argument for the Sturm–Hurwitz theorem (stated in G. Katriel, [arXiv:math/0308159](https://arxiv.org/abs/math/0308159), 2003, Theorem 1, which counts zeros). Put $Q(z)=\prod_{j=1}^n(z-e^{i\theta_j})$. For a trigonometric polynomial $g$ of degree at most $k-1$, the degree of $\lvert Q\rvert^2g$ is at most $T$, and up to that degree $f\frac{d\theta}{2\pi}$ has the same moments as the spectral measure of $\psi$, so $\int\lvert Q\rvert^2gf\,\frac{d\theta}{2\pi}=\sum_jp_j\lvert Q(e^{i\theta_j})\rvert^2g(\theta_j)=0$. The number of sign changes on a circle is even. If $f$ changed sign only $2m\le2k-2$ times, at $s_1,\dots,s_{2m}$, then $g=\prod_i\sin\frac{\theta-s_i}2$ (with $g=1$ for $m=0$) would be a trigonometric polynomial of degree $m$, and $gf$ would keep one sign without vanishing identically, so the integral above would not be zero, a contradiction. On the other hand, the number of zeros of $f$ has a bound that does not depend on $T$. Let $s=x^{1/4}$ and $L=\frac14\log\frac1x$. In the strip $\lvert\operatorname{Im}\theta\rvert\le L$ we have $\lvert f\rvert\le\frac{1+s}{1-s}$, and since $f$ has mean $1$ there is a real $\theta_0$ with $f(\theta_0)\ge1$. The map $\tanh\frac{\pi(\theta-\theta_0)}{4L}$ takes the strip to the unit disc and $\theta_0$ to its center, and it takes the real zeros at distance at most $\pi$ from $\theta_0$ to points of modulus at most $\tanh\frac{\pi^2}{4L}$. Dividing out the Blaschke factors of these zeros and applying the maximum principle gives, for $Z$ zeros in one period, $1\le\frac{1+s}{1-s}\bigl(\tanh\frac{\pi^2}{4L}\bigr)^Z$. With $\log\coth u\ge2e^{-2u}$ this yields

$$
k\le\frac Z2\le\frac14e^{2\pi^2/\log(1/x)}\log\frac{1+x^{1/4}}{1-x^{1/4}}.
$$

So for fixed $x$ and growing $T$ the number of levels needed differs from $T$ by a bounded amount, and its ratio to $T$ tends to $1$; the linear lower bound above only shows that this ratio is at least $\frac{1-x}{1+x}$.

**The exact value for $x\le\frac18$.** Here, for every $T$, $T+1$ levels are needed if $M_T$ is positive definite, and exactly $T$ otherwise. Because positive definiteness is lost only once as $r$ grows, for $T\le10$ only $x=\frac18$ has to be checked; multiplying row $i$ and column $i$ of $M_T$ by $r^i$ ($0\le i\le T$) makes its entries rational, and exact elimination shows that for $T\le10$ the first case always holds, while at $x=\frac18$ the second holds from $T=11$ on. By the preceding paragraph and the criterion for $T$ levels above, it is enough to show that $f$ changes sign at most twice, so that at most one level is saved. All the upper bounds below with coefficients $r^t$ increase with $r$ and with $T$, so it suffices to estimate them for $r=\frac1{2\sqrt2}$ and all $t\ge1$. If $f$ changed sign four times or more, there would be $\alpha<\gamma<\beta$ with $w=\beta-\alpha\le\pi$ and $f(\alpha)<0$, $f(\gamma)>0$, $f(\beta)<0$ (take the shorter arc between two points with negative values). If $w\ge0.56$, put $\delta=\frac w2$; then $f(\alpha)+f(\beta)\ge2-4\sum_tr^t\lvert\cos t\delta\rvert$. For $\delta$ between $0.28$ and $\frac\pi6$ the sum is at most $r\cos\delta+r^2\cos2\delta+r^3\cos3\delta+\frac{r^4}{1-r}$, which decreases and is below $0.4994$ at $0.28$; for $\delta\ge\frac\pi6$ it is at most $\frac{\sqrt3}2r+r^2+r^3+\frac{r^4}{1-r}<0.4996$. In both cases $f(\alpha)+f(\beta)>0$, a contradiction. If $w\le0.56$, put $a=\gamma-\alpha$, $b=\beta-\gamma$ and consider

$$
\Lambda=\frac{2\bigl(bf(\alpha)+af(\beta)\bigr)}{abw}-\left(\frac2{ab}-9\right)f(\gamma).
$$

Since $ab\le\frac{w^2}4$, the bracket is positive, so $\Lambda<0$. But a second divided difference is a weighted mean of the second derivative, and therefore $\Lambda\ge9-2\sum_tr^t\lvert9-t^2E_t\rvert$, where $E_t$ is the mean of $e^{it\xi}$ and $\xi$ has the triangular density on $[-a,b]$ with its peak at $0$. This distribution satisfies $\lvert\mathbb E\xi\rvert\le\mathbb E\lvert\xi\rvert\le\frac w3$ and $\mathbb E\xi^2\le\frac{w^2}6$. Estimating real and imaginary parts gives $\lvert9-E_1\rvert\le\sqrt{(8+\frac{w^2}{12})^2+(\frac w3)^2}$ and $\lvert9-4E_2\rvert\le\sqrt{(5+\frac{4w^2}3)^2+(\frac{8w}3)^2}$; using $9\lvert1-E_3\rvert\le27\cdot\frac w3$ for $t=3$ and $\lvert9-t^2E_t\rvert\le t^2-9+9t\cdot\frac w3$ for $t\ge4$, we get $\sum_tr^t\lvert9-t^2E_t\rvert<2.839+0.703+0.223+0.488<\frac92$, so $\Lambda>0$, a contradiction.

**No bound on the number saved holds for all $x$ at once.** For every $k\ge1$, once $x$ is close enough to $1$, $k+1$ levels keep the law through tick $2k$, which saves at least $k$. Let $\varepsilon=1-x$, give one level phase $0$ and weight $1-\varepsilon\sum_j\delta_j$, and give the other $k$ levels phases $\theta_j$ and weights $\varepsilon\delta_j$. Extended to $\varepsilon=0$, the equations $\frac{1-\lvert a_t\rvert^2}\varepsilon=\frac{1-x^t}\varepsilon$ become $\sum_j2\delta_j(1-\cos t\theta_j)=t$ for $1\le t\le2k$. They have the solution $\theta_j=\frac{(2j-1)\pi}{2k}$, $2\delta_j(1-\cos\theta_j)=\frac1k$, because $\frac{1-\cos t\theta}{1-\cos\theta}=t+2\sum_{s<t}(t-s)\cos s\theta$ and $\sum_j\cos s\theta_j=0$ for $1\le s<2k$. The Jacobian matrix in $\delta_j,\theta_j$ is invertible there: if $b_1,\dots,b_{2k}$ is a left null vector, the trigonometric polynomial $\sum_tb_t(1-\cos t\theta)$, of degree at most $2k$, has double zeros at $0$ and at $\pm\theta_j$, which makes $4k+2$ zeros, so it vanishes identically. By the implicit function theorem there are solutions with positive weights for all sufficiently small $\varepsilon$.

For $x>\frac18$, spans beyond tick `4` have no result as tidy as the one for three levels (`NUM`, interval computation in double precision): four levels keep the law through tick `5` if and only if $x$ is at least a number close to $0.35953$; at $x=\frac12$ and $x=\frac35$ four levels keep it through tick `6`, but at $x=0.55$ they do not, so a slower decay can need more levels. The least number of levels that keep the law through tick `6` is `7` by the criterion above for $x$ below about $0.14537$ (the smallest positive root of $\det M_6=0$) and `6` from there to about $0.30427$; above that it is `5`, except that it is `4` between about $0.46876$ and $0.53653$ and above about $0.58940$ (`NUM`, search from random starting points in double precision, continued in $x$, without interval verification). For $x>\frac18$ the least number of levels for general $T$ is not determined in this book. Two levels can already be saved at $x=\frac{31}{100},\frac14,\frac{23}{100}$, where $5$, $7$ and $9$ levels respectively keep the law through ticks `6`, `8` and `10` (computer-assisted proof; interval arithmetic verifies that the solutions exist). So the infimum of those $x$ at which two levels can be saved for some $T$ lies between $\frac18$ and $\frac{23}{100}$.

## I.12 Pairwise Uncorrelated Repeatable Settings in Odd Dimensions (`manual derivation`) {#sec-appendix-i-12}

This section proves the statements of [§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md) about $H=I$. In I.12.1, the linear independence of the $A_i$, the inequality that counts the settings, the general upper bound in odd dimensions and the case of exactly $d^2-1$ settings have a frozen Lean declaration; the other statements have none. In complex dimension $d$, a setting consists of a Hermitian matrix $A$ with $-I\le A\le I$, whose effects are $(I\pm A)/2$, and the states $\sigma^\pm$ after the outcomes $\pm$. Certain immediate repetition means $\operatorname{Tr}(\sigma^\pm A)=\pm1$. The condition $H=I$ means that $\operatorname{Tr}(\sigma_i^\pm A_j)=0$ for any two different settings $i,j$. Let $r(d)$ be the largest number of settings in such a family. Conversely, an instrument that measures and then prepares $\sigma_i^\pm$ realizes any such family, and with the initial state $(\sigma_1^++\sigma_1^-)/2$ the first outcome of every setting is unbiased.

Put $T_i=\sigma_i^++\sigma_i^-$ and $D_i=(\sigma_i^+-\sigma_i^-)/2$. Let $S$ be the real span of all $T_i$, $m=\dim S$, and $n$ the number of settings. Orthogonality below refers to the inner product $\operatorname{Tr}(XY)$.

### I.12.1 The Count, Dimension Three and the Upper Bound in Odd Dimensions {#sec-appendix-i-12-1}

**Basic relations.** The state $\sigma_i^\pm$ is supported on the $\pm1$ eigenspace of $A_i$. So $A_i$ commutes with $T_i$, $A_i^2=I$ on the support of $T_i$, $D_i=\frac12T_iA_i$, and the nonzero eigenvalues of $T_i$ split into two groups that each add up to $1$. From $\operatorname{Tr}(D_iA_j)=\delta_{ij}$ and $\operatorname{Tr}(T_iA_j)=0$ we obtain the following.

1. The $A_i$ are linearly independent and lie in $S^\perp$, so $n\le d^2-m$. In the case of equality they form a basis of $S^\perp$.
2. If $A_j=\pm A_i$ on the support of $T_i$, then $i=j$. If $T_i=T_j=T$ and $i\ne j$, then $\operatorname{Tr}(TA_iA_j)=0$.
3. Let $d\ge3$ and $m=2$. Every $T_i$ has trace $2$, so all of them lie on one line $T(s)=T_0+sK$ with $\operatorname{Tr}K=0$ and $K\ne0$, and $\operatorname{Tr}(A_iK)=0$. If $T_i=T(s_i)$ is invertible and has the eigenvalue $1$, that eigenvalue is simple and forms a group alone. With $u$ its unit eigenvector, $A_i=\pm(2uu^\dagger-I)$, hence $\langle u,Ku\rangle=0$, and the eigenvalue branch through $1$ has derivative zero at $s_i$.
4. If there is a singular $T(s'')$ between two positive semidefinite matrices $T(s)$ and $T(s')$, a kernel vector $e$ of $T(s'')$ is annihilated by both of them, so $T(s)e=0$ for every $s$. The same holds with $I-T$ in place of $T$.

**The general upper bound in odd dimensions.** For odd $d\ge3$ we have $r(d)\le d^2-2$. If $m\ge2$ this is item 1. If $m=1$, all $T_i$ equal one matrix $T$. It cannot be $\frac2dI$, because a group of eigenvalues adding up to $1$ would require $d/2$ to be an integer. So $T$ has at least two different eigenvalues, and the Hermitian matrices commuting with it form a space of dimension at most $(d-1)^2+1$. Orthogonality to $T$ removes one more dimension, so $n\le(d-1)^2\le d^2-2$. This bound, and the linear independence and the inequality $n\le d^2-m$ of item 1, are checked by the Lean kernel ([`uncorrelated_settings_card`](lean:D5/S3/Quantum/Instruments/UncorrelatedRepeatableSettings.uncorrelated_settings_card), `LEAN ✓`; the declaration uses the complex span of the $T_i$, whose complex dimension is $m$ because the $T_i$ are Hermitian). The same declaration shows what $d^2-1$ settings mean in any dimension: if a nonempty family has exactly $d^2-1$ settings, then $d$ is even, and $\sigma_i^\pm=(I\pm A_i)/d$ and $A_i^2=I$ for every $i$.

**Dimension three: $r(3)=6$.** For every $d$, the matrices $A=\zeta E_{kl}+\bar\zeta E_{lk}$ with $k<l$ and $\zeta\in\{1,i\}$, together with $\sigma^\pm=(E_{kk}+E_{ll}\pm A)/2$, give $d^2-d$ pairwise uncorrelated settings, six in dimension three. We show that six is an upper bound. If $m\ge3$, item 1 gives $n\le6$, so let $m\le2$. When three eigenvalues split into two groups with sum $1$, one of them equals $1$. The spectrum of $T_i$ is therefore $(1,1,0)$ or $(1,x,1-x)$ with $0<x<1$. At most three settings share a $T$ of the first kind, because the restrictions of the $A_i$ to the support plane are pairwise orthogonal traceless matrices. For a $T$ of the second kind the simple eigenvalue $1$ forms a group alone, $A$ is unique up to sign, and item 2 allows only one setting. So $m=1$ gives $n\le3$. If $m=2$, there are at least two different points $s_i$, and the cubic polynomial $\det(T(s)-I)$ has at least a double zero at each of them: for the spectrum $(1,1,0)$ the kernel of $T-I$ is two-dimensional, and in the other case we use item 3. Hence it vanishes identically. Since $T_i\le I$, item 4 gives a unit vector $u$ with $T(s)=uu^\dagger+\tau(s)$, where $\tau(s)$ acts on $u^\perp$ and has trace $1$. A setting with spectrum $(1,x,1-x)$ has $A=\pm(2uu^\dagger-I)$. A setting with spectrum $(1,1,0)$ has $\tau=vv^\dagger$. With a unit vector $w\perp u,v$ we have $A=x(uu^\dagger-vv^\dagger)+(y\,uv^\dagger+\bar y\,vu^\dagger)+z\,ww^\dagger$. Take another point $T_j=uu^\dagger+\tau_j$ and put $t=\langle v,\tau_jv\rangle<1$. Then $\operatorname{Tr}(T_jA)=0$ reads $(x+z)(1-t)=0$, so $z=-x$ and $A=x(2uu^\dagger-I)+(y\,uv^\dagger+\bar y\,vu^\dagger)$. All $A_i$ thus lie in the five-dimensional space spanned by $2uu^\dagger-I$ and the matrices $uv^\dagger+vu^\dagger$ with $v\perp u$, and $n\le5$.

### I.12.2 A Family of $d^2-\frac{d+3}2$ Settings for Every Odd $d\ge3$ {#sec-appendix-i-12-2}

For every odd $d\ge3$ we have $r(d)\ge d^2-\frac{d+3}2$. For $d=3,5,7,9,11$ the right-hand side is $6,21,44,75,114$. Dimension three is covered by the six settings of the previous subsection. From now on let $d=2q+1$ with $q\ge2$, and label the standard basis by $0,\pm1,\dots,\pm q$. Fix an order $(k,l)$ for each pair of indices and write $L_{kl}(\zeta)=\zeta E_{kl}+\bar\zeta E_{lk}$ for $\lvert\zeta\rvert=1$. Every $T$ below is diagonal, with diagonal entries $T_k$, and satisfies condition $(\ast)$: the difference $T_j-T_{-j}$ is the same for all $j=1,\dots,q$.

**The $q-1$ diagonal settings.** Give $X=\{x\in\mathbb R^q:\sum_kx_k=0\}$ the maximum norm. In its unit ball choose $x^{(1)},\dots,x^{(q-1)}$ whose determinant in $X$ has the largest absolute value. Define linear functionals $\varphi_i$ on $X$ by $\varphi_i(x^{(j)})=\delta_{ij}$. Replacing $x^{(i)}$ by any $x$ in the unit ball multiplies the determinant by $\varphi_i(x)$, so $\lvert\varphi_i(x)\rvert\le1$ and $\varphi_i$ has norm $1$ (the argument of Auerbach's lemma). By the Hahn–Banach theorem it extends to $\mathbb R^q$ with the same norm, that is, $\varphi_i(x)=\sum_k\varepsilon_k\tau_kx_k$ with $\varepsilon_k=\pm1$, $\tau_k\ge0$ and $\sum_k\tau_k=1$. Since $\varphi_i(x^{(i)})=1$, we have $x^{(i)}_k=\varepsilon_k$ wherever $\tau_k>0$. Therefore

$$
A=\sum_{k=1}^qx^{(i)}_k(E_{kk}-E_{-k,-k}),\qquad T=\sum_{k=1}^q\tau_k(E_{kk}+E_{-k,-k})
$$

give a setting with $\sigma^\pm=T(I\pm A)/2$. For two different ones $\operatorname{Tr}(T_iA_j)=0$ and $\operatorname{Tr}(T_iA_iA_j)=2\varphi_i(x^{(j)})=0$. For every diagonal $T$ with $(\ast)$ we have $\operatorname{Tr}(TA)=\sum_k(T_k-T_{-k})x^{(i)}_k=0$, because $\sum_kx^{(i)}_k=0$.

**Settings with zero diagonal.** Take pairwise disjoint index pairs $e$, each with a phase $\zeta_e$ and a weight $t_e>0$, such that $\sum_et_e=1$. Let $A=\sum_eL_e(\zeta_e)$, and let $T$ have the entry $t_e$ at both indices of $e$ and zero at all other indices. Then $A^2$ is the projection onto the support of $T$, $A$ commutes with $T$, $\operatorname{Tr}T=2$ and $\operatorname{Tr}(TA)=0$, so $\sigma^\pm=T(I\pm A)/2$ gives a setting. If $T$ satisfies $(\ast)$, it is uncorrelated with the diagonal settings above: both traces $\operatorname{Tr}(T_iA_j)$ vanish, and so does the trace of a diagonal matrix times a matrix with zero diagonal. Two settings with zero diagonal are uncorrelated if and only if, for the weights $t_e$ of each of them,

$$
\sum_et_e\operatorname{Re}(\zeta_e\bar\zeta'_e)=0,
$$

where the sum runs over the pairs that both settings use. Without a common pair the condition holds automatically. We now construct $d(d-1)$ such settings, pairwise uncorrelated and all with $(\ast)$. Two kinds of blocks occur repeatedly. A single block $\{e\}$ has $t_e=1$ and the phases $1,i$, which gives two settings. A double block $\{e,e'\}$ with $e\cap e'=\varnothing$ has both weights $\frac12$ and the phases $(\zeta,\pm\zeta)$ with $\zeta\in\{1,i\}$, which gives four settings. The settings within a block are pairwise uncorrelated.

**The case $q=2$.** Take the single blocks of $\{1,-1\},\{2,-2\},\{1,2\},\{-1,-2\}$, which are $8$ settings. Next take the four combinations $(1,\{-1,2\},1)$, $(-2,\{-1,2\},i)$, $(-1,\{1,-2\},1)$, $(2,\{1,-2\},i)$ of an index $x$, a pair $p$ and a phase $\eta$. For each combination and each cube root of unity $\zeta$, use weight $\frac23$ and phase $\zeta$ on $\{0,x\}$, and weight $\frac13$ and phase $\eta$ on $p$. These are $12$ settings. For the same combination and different $\zeta$ the sum above is $\frac23\cdot(-\frac12)+\frac13=0$. For different combinations with the same $p$ the phases are $1$ and $i$. The differences $T_j-T_{-j}$ are $\frac13,-\frac13,-\frac13,\frac13$ in this order, the same for $j=1,2$. The total is $20=d(d-1)$.

**Odd $q\ge3$.** Let $h=\frac{q+1}2$. For each $c$ modulo $q$, pair up those $a\ne b$ in $\{1,\dots,q\}$ with $a+b\equiv c\pmod q$, and pair the one $a\ge1$ with $2a\equiv c$ with $0$. This gives $q$ perfect matchings of $\{0,1,\dots,q\}$ with $h$ pairs each, and every pair of indices belongs to exactly one of them.

- For each matching $\{e_1,\dots,e_h\}$ give every pair the weight $\frac1h$ and give $e_l$ the phase $c'e^{2\pi irl/h}$, with $r=0,\dots,h-1$ and $c'\in\{1,i\}$. Among these $2h$ settings the sum vanishes for different $r$, and for equal $r$ and different $c'$ the phases differ by a factor $\pm i$, so they are pairwise uncorrelated. Then replace every index $j$ by $-j$ and repeat. The difference $T_j-T_{-j}$ is $\frac1h$ and $-\frac1h$ respectively. This gives $2q(q+1)$ settings.
- For $1\le j<k\le q$ take the double block $\{\{-j,k\},\{j,-k\}\}$, in total $2q(q-1)$ settings, and for each $j$ the single block $\{j,-j\}$, in total $2q$ settings. All of them have $T_j=T_{-j}$.

Different groups have no common pair. The total is $4q^2+2q=d(d-1)$.

**Even $q\ge4$.** Let $h=\frac q2$, $N=h+2$, $t=\frac1N$ and $\omega=e^{2\pi i/N}$. First choose for every $j\in\{1,\dots,q\}$ an index $k(j)\ne j$ and a perfect matching $M_j$ of the other $q-2$ indices, such that no two of the $M_j$ share a pair and the $q$ pairs $\{j,k(j)\}$ are different. This can be done as follows, with indices modulo $q$ and $i=0,\dots,h-1$. For $j=i$ let $k(j)=i+h$ and let $M_j$ consist of all pairs with sum $2i$. For $j=i+h$ let $k(j)=i+h+1$ and let $M_j$ consist of all pairs with sum $2i+1$ except $\{j,k(j)\}$. The pairs with sum $2i$ miss exactly $i$ and $i+h$, the pairs with a given odd sum cover all indices, all the sums used are different, and the pairs $\{j,k(j)\}$ have difference $h$ or $1$ with $h\ge2$. So all requirements hold. For $s=\pm1$ put

$$
P_j^s=\bigl\{\{-sj,\,s\,k(j)\}\bigr\}\cup\bigl\{\{sl,sl'\}:\{l,l'\}\in M_j\bigr\}.
$$

The set $P_j^s$ has $h$ disjoint pairs. They cover $-sj$ and all $sl$ with $l\ne j$, and $P_j^+\cup P_j^-$ covers every $\pm l$ exactly once. Number the pairs of $P_j^+$, and separately those of $P_j^-$, by the $h$ elements $f$ of $\mathbb Z_N\setminus\{1,-1\}$.

- For every $j$, $s$ and $r\in\mathbb Z_N$ use weight $2t$ and phase $\omega^r$ on $\{0,sj\}$, and weight $t$ and phase $\omega^{fr}$ on the pair number $f$ of $P_j^s$. The weights add up to $2t+ht=1$, and every $T_l-T_{-l}$ equals $st$. For $r\ne r'$ the sum is $2t\operatorname{Re}\omega^{r-r'}+t\sum_f\operatorname{Re}\omega^{f(r-r')}=t\operatorname{Re}\sum_{f\in\mathbb Z_N}\omega^{f(r-r')}=0$. There are $2N$ settings for each $j$.
- For every $j$ use weight $\frac1{2h}$ on all $2h$ pairs of $P_j^+\cup P_j^-$, so that $T_l=T_{-l}$. Give the pair number $f$ the phase $iw_f$ in $P_j^+$ and $iw'_f$ in $P_j^-$, where all $w_f,w'_f$ have modulus $1$, $w_{-f}=\bar w_f$ and $w'_{-f}=\bar w'_f$. Then $\sum_f\omega^{fr}\bar w_f$ equals its own conjugate and is real, so $\operatorname{Re}\sum_f\omega^{fr}\overline{iw_f}=0$, and similarly for $w'$. These settings are therefore uncorrelated with those of the previous item. We choose $2h$ such families $(w,w')$. Let $\Gamma$ be $\mathbb Z_{2h}$ for odd $h$ and $\mathbb Z_2\times\mathbb Z_h$ for even $h$. On the two sides together, $f=-f$ holds for $2$ numbers if $h$ is odd and for $4$ if $h$ is even, which is exactly the number of real characters of $\Gamma$. The remaining numbers form pairs $\{f,-f\}$, as many as there are conjugate pairs $\{\chi,\bar\chi\}$ of nonreal characters. So the $2h$ characters of $\Gamma$ can be assigned one to one to the $2h$ numbers on the two sides in such a way that the character at $-f$ is the conjugate of the one at $f$. For $\gamma\in\Gamma$ let $w_f,w'_f$ be the values at $\gamma$ of the assigned characters. For $\gamma\ne\gamma'$ the sum is $\frac1{2h}\sum_\chi\chi(\gamma-\gamma')=0$. There are $2h$ settings for each $j$.
- For each $j$ the first two items use the $2h+2$ pairs $\{0,\pm j\}$ and $P_j^\pm$ and give $2N+2h=2(2h+2)$ settings, and different $j$ use different pairs. The remaining pairs that neither contain $0$ nor have the form $\{l,-l\}$ are exchanged in twos by $l\mapsto-l$. Take the double block of each such $\{e,-e\}$, and the single block $\{l,-l\}$ for every $l$. All of these have $T_l=T_{-l}$.

There are on average two settings for each pair, so the total is again $d(d-1)$.

**The total.** In all three cases we obtain $d(d-1)+(q-1)=d^2-\frac{d+3}2$ pairwise uncorrelated settings. The $T_i$ span the space of all diagonal matrices with $(\ast)$, of dimension $q+2$: the single blocks $\{j,-j\}$ give $E_{jj}+E_{-j,-j}$, the sum of a setting with positive difference and one with negative difference then gives $E_{00}$, and finally we obtain $\sum_j(E_{jj}-E_{-j,-j})$. By item 1 the family therefore attains $d^2-m$ and no setting can be added to it. A family with more settings must have $m<q+2$. This completes the proof.

### I.12.3 At Most Twenty-Two Settings in Dimension Five {#sec-appendix-i-12-3}

The previous subsection gives $r(5)\ge21$. Let $d=5$ and suppose that there are $n=23$ settings. Then $m\le2$ by item 1. We derive a contradiction.

**Settings with the same $T$.** Number the five eigenvalues of $T$ with multiplicity, zeros included. Let $\kappa$ be the number of index pairs with sum $1$. For any such pair, let $e$ be the number of equalities between its two eigenvalues and the other three. Let $N$ be an upper bound for the number of settings with this $T$.

| Type | Spectrum | $\kappa$ | $e$ | $N$ |
| :--- | :--- | :--- | :--- | :--- |
| A | $(\frac12,\frac12,\frac12,\frac12,0)$ | $6$ | $4$ | $15$ |
| B | $(a,a,b,b,0)$, $a+b=1$, $a\ne b$, $a,b>0$ | $4$ | $2$ | $6$ |
| C | $(1,1,0,0,0)$ | $6$ | $3$ | $3$ |
| D | $(a,b,b,g,h)$, $a+b=1$, $0<a<\frac12<b$, $g+h=a$, $g,h>0$ | $2$ | $1$ | $4$ |
| E | $(\frac12,\frac12,\frac12,g,h)$, $g+h=\frac12$, $g,h>0$ | $3$ | $2$ | $3$ |
| F | all others | varies | varies | $1$ |

The reasons are as follows. If the eigenvalue $1$ occurs twice, we have type C, and the $A$ are pairwise orthogonal traceless matrices on the support plane, at most three. If $1$ occurs exactly once, it forms a group alone, $A$ is unique up to sign on the support, and item 2 allows one setting. Without the eigenvalue $1$, each group has at least two nonzero eigenvalues. In rank four both groups have two. If all four equal $\frac12$, we have type A, and the $A$ restrict to pairwise orthogonal traceless matrices on $\mathbb C^4$, at most $15$. In type B each group contains one $a$ and one $b$, so $A$ is traceless on each of the two two-dimensional eigenspaces, which allows at most $3+3$ settings. Otherwise the grouping is unique and $A$ is unique up to sign. In rank five one group is a pair $\{a,b\}$ with sum $1$, and the other three eigenvalues are positive with sum $1$. A second index pair with sum $1$ cannot be disjoint from this pair, since the fifth eigenvalue would be zero. So it repeats $a$ or $b$, and for the same reason not both are repeated. Without a repetition $A$ is unique up to sign. If $a=b=\frac12$ is repeated, we have type E. Up to sign, $A$ is $I-2Q$ on the three-dimensional eigenspace and $-I$ on the rest, with $Q$ a projection of rank one. For two settings $\frac12\operatorname{Tr}(TAA')=\pm\operatorname{Tr}(QQ')$, which vanishes only if $Q\perp Q'$, so there are at most three. If $a\ne b$ and $b$ has multiplicity $1+k$ with $k\ge1$, then up to sign $A$ is $1$ on the eigenvector of $a$, $2P-I$ on the eigenspace of $b$ and $-I$ on the rest, with $P$ a projection of rank one, and $\frac12\operatorname{Tr}(TAA')=\pm\bigl(1-2b(1-\operatorname{Tr}PP')\bigr)$. This can vanish only if $b\ge\frac12$. The other three positive numbers contain $b$ exactly $k$ times and add up to $1$, so $k=1$ and $b>\frac12$, which is type D. The Bloch vectors of the projections $P$ then have pairwise inner products $-\frac ab<0$, and $\mathbb R^3$ contains at most four such vectors.

Moreover, if a point of type D has four settings, the inner products of the four Bloch vectors $\mathbf m_i$ are equal and negative, so $\sum_i\mathbf m_i=0$ and they span $\mathbb R^3$. Let $m=2$ and let $K_a,K_b,K_c$ be the diagonal blocks of $K$ on the eigenvector of $a$, on the eigenspace of $b$ and on the rest. Then $\operatorname{Tr}(A_iK)=0$ reads $K_a+\operatorname{Tr}\bigl((\mathbf m_i\cdot\boldsymbol\sigma)K_b\bigr)-\operatorname{Tr}K_c=0$. Summing over $i$ gives $K_a=\operatorname{Tr}K_c$, so $\operatorname{Tr}\bigl((\mathbf m_i\cdot\boldsymbol\sigma)K_b\bigr)=0$ for every $i$ and $K_b$ is a scalar matrix. The two eigenvalue branches with value $b$ have equal first derivatives at this point.

**Singular points.** If $m=1$, the table gives $n\le15$. From now on $m=2$ and $n=23$, and the $A_i$ form a basis of $S^\perp$. Choose the five eigenvalue branches of $T(s)$ along the line as real analytic functions $\lambda_1,\dots,\lambda_5$. If three of the points $T_i$ were singular, or if there were a singular point strictly between two of them, all $T(s)$ would have a common kernel vector by item 4, all $D_i$ would be traceless matrices on $\mathbb C^4$, and $n\le15$. So at most two of the points $T_i$ are singular, and no eigenvalue branch vanishes identically. Suppose a point of type A has $15$ settings. Their $D_i$ span all traceless Hermitian matrices on the support $\mathbb C^4$. Every other $A_j$ then compresses to a scalar matrix on $\mathbb C^4$, and since it is orthogonal to $T$, the compression is zero. Such an $A_j$ has rank at most two and has the eigenvalues $\pm1$, so $T_j$ is of type C. Only one other singular point is left, and $n\le15+3$. We may therefore assume that each point of type A has at most $14$ settings.

**No invertible $T_i$ has the eigenvalue $1$.** Suppose one does. By item 3 the convex function $\lambda_{\max}(T(s))$ has the value $1$ and derivative zero there, so it is at least $1$ everywhere. Since $T_i\le I$, every $T_i$ has the eigenvalue $1$. There are at most two singular points, with at most three settings each. An invertible point has one setting. If there were two invertible points, then $\lambda_{\max}\le1$ between them, hence $\lambda_{\max}=1$ there, and item 4 gives a common eigenvector $u$. Both settings would be $\pm(2uu^\dagger-I)$, against item 2. So $n\le7$, a contradiction. It follows that $\kappa\ge1$ for every $T_i$.

**Two eigenvalue branches add up to $1$ identically.** Let $G(s)=\prod_{i<j}(\lambda_i+\lambda_j-1)$, a polynomial of degree at most $10$. If $G\not\equiv0$, its order of vanishing at $s_i$ is at least the $\kappa$ of that point, so the values of $\kappa$ add up to at most $10$. In the table $N\le2\kappa$ except for type A, where $14=2\kappa+2$, and type A occurs at most once. Hence $n\le22$, a contradiction. So $G\equiv0$, and we may assume $\lambda_1+\lambda_2\equiv1$, hence $\lambda_3+\lambda_4+\lambda_5\equiv1$. Two disjoint pairs cannot both have this property, since the fifth branch would vanish identically. The pair of roots with sum $1$ is therefore unique as a set and invariant under the Galois group of the characteristic polynomial, so $f(\lambda)=(\lambda-\lambda_1)(\lambda-\lambda_2)$ and $g(\lambda)=(\lambda-\lambda_3)(\lambda-\lambda_4)(\lambda-\lambda_5)$ have real polynomials in $s$ as coefficients. Let $R(s)=\prod_{i\le2<j}(\lambda_i-\lambda_j)$, of degree at most $6$.

**Case one: $R\not\equiv0$.** Let $R$ have $\rho\le6$ real zeros counted with multiplicity, and let $\rho_i$ be its order at $s_i$. At $s_i$ the indices $\{1,2\}$ form a pair with sum $1$, so $\rho_i\ge e$. At a point of type D with four settings, one of the two branches with value $b$ belongs to this pair and the other does not, and their first derivatives agree, so $\rho_i\ge2$. Consider first the invertible points of type F with only one index pair of sum $1$. There $\rho_i=0$ and there is one setting, $A_i=\pm(2P(s_i)-I)$, where $P(s)$ is the spectral projection for the first two branches. Choose polynomials $\alpha,\beta$ with $\alpha f+\beta g=R$. Then $P(s)=\beta(T(s))g(T(s))/R(s)$ is rational and bounded on the real axis. After cancellation its denominator $\delta$ contains only nonreal zeros of $R$ and has degree at most $6-\rho$, and the numerator has no larger degree. So the matrices $\delta(s)(2P(s)-I)$ lie in a space of dimension at most $7-\rho$, and by linear independence there are at most $7-\rho$ such settings. Let $n_i$ be the number of settings at $s_i$. Summing over the remaining points, $n\le7+\sum_i(n_i-\rho_i)$ with $\sum_i\rho_i\le6$. For type A, $n_i-\rho_i\le10$ and $\rho_i\ge4$. For a singular point of type F, $n_i-\rho_i\le1$. For all other points $n_i-\rho_i\le2\rho_i$: the least $\rho_i$ and the largest difference are $2$ and $4$ for type B, $3$ and $0$ for type C, $2$ and $1$ for type E, and for type D either $1$ and $2$ or, with four settings, $2$ and $2$; an invertible point of type F with at least two index pairs of sum $1$ has $\rho_i\ge1$ and difference at most $0$. Type A occurs at most once and there are at most two singular points. With a point of type A, $\sum_i(n_i-\rho_i)\le10+2\cdot2+1=15$; without one it is at most $2\cdot6+2=14$. So $n\le22$, a contradiction.

**Case two: $R\equiv0$.** We may assume $\lambda_1\equiv\lambda_3=:\ell$. Then $\lambda_2\equiv1-\ell$ and $\lambda_4+\lambda_5\equiv1-\ell$. Neither $\lambda_4$ nor $\lambda_5$ is identically $\lambda_2$, since the other would vanish identically. If $\ell$ were not a rational function of $s$, its conjugate $\lambda_2\ne\ell$ would also be a root of $g$, which is impossible for the same reason. So $\ell$ is a real polynomial of degree at most $1$, and $M(s)=T(s)-\ell(s)I$ is a singular pencil of Hermitian matrices. We use the Kronecker canonical form of Hermitian pencils (F. De Terán, A. Dmytryshyn & F. M. Dopico, *SIAM J. Matrix Anal. Appl.* **45**(1), 260–283, 2024, DOI [10.1137/22M1523297](https://doi.org/10.1137/22M1523297), Theorem 2.1, literature result). Under congruence by a constant invertible matrix, $M$ becomes a direct sum of $c$ singular blocks of orders $2\epsilon+1$, where the $\epsilon$ are the minimal indices and $c$ is the nullity of $M(s)$ for generic $s$, and a regular part of order $5-c-2\sum\epsilon$. A singular block has rank $2\epsilon$ at every $s$, so the rank drops of $M(s)$ at finite points add up to at most the order of the regular part. A block with minimal index zero gives a constant kernel vector, and one with index $1$ gives a kernel vector of the form $w_0+sw_1$. If a constant subspace $V$ reduces $T(s)$ for every $s$, all coupling blocks between $V$ and $V^\perp$ are orthogonal to every $T(s)$ and hence lie in $S^\perp$. The coupling blocks of the $A_i$ must therefore span the whole coupling space, which has real dimension $2\dim V\dim V^\perp$. Since $A_i$ commutes with $T_i$, it couples only equal eigenvalues of $T_i$.

- **$\ell\not\equiv\frac12$ and $\ell\not\equiv\lambda_4,\lambda_5$.** Here $c=2$ and $\sum\epsilon\le1$. If both indices are zero, $V=\ker M$ is a constant space of dimension two and the coupling space has dimension $12$. Coupling occurs only at points where the rank drops, and the total drop is at most $3$. At such a point $\ell$ has multiplicity at least three. So the point is of type A, with drop $2$ and coupling of dimension at most $2\cdot2\cdot2=8$, or of type C, E or F, with drop at least $1$ and at most three settings. The total is at most $8+3=11$. If the indices are $0$ and $1$, the regular part has order one. Take $V=\mathbb Ce$ with $e$ the constant kernel vector and $w_0,w_1\in V^\perp$. The coupling space has dimension $8$. The vector $A_ie$ lies in $\ker M(s_i)$. Except at one point at most, $\ker M(s)$ is spanned by $e$ and $w_0+sw_1$, and the exceptional point adds at most one vector. So the components of the $A_ie$ in $V^\perp$ lie in a subspace of complex dimension at most three and do not span $V^\perp$, which has dimension four.
- **$\ell\not\equiv\frac12$ and $\ell\equiv\lambda_4$ (or $\lambda_5$).** The spectrum is $(\ell,\ell,\ell,1-\ell,1-2\ell)$. The function $\ell$ is not constant, since otherwise the spectrum would not change while $\lVert T(s)\rVert\to\infty$. So $c=3$, and the rank of $M$ drops exactly at the two points $\ell=\frac12$ and $\ell=\frac13$. The order of the regular part is $2-2\sum\epsilon\ge2$, so all indices are zero, $V=\ker M$ is a constant space of dimension three and the coupling space has dimension $12$. The point with $\ell=\frac12$ is of type A, with coupling of dimension at most $6$. At $\ell=\frac13$ the spectrum is $(\frac13,\frac13,\frac13,\frac13,\frac23)$, with at most one setting. The total is at most $7$.
- **$\ell\equiv\frac12$.** The spectrum is $(\frac12,\frac12,\frac12,\lambda_4,\lambda_5)$ with $\lambda_4+\lambda_5\equiv\frac12$, $c=3$, $\sum\epsilon\le1$, and every $T_i$ is of type A or E. If the indices are $0,0,1$, the regular part has order zero, and $\ker M(s)$ is always spanned by two constant vectors and $w_0+sw_1$. Let $V$ be the plane of the two constant vectors, with $w_0,w_1\in V^\perp$. The coupling space has dimension $12$, but only the coupling of $V$ with $w_0,w_1$ is reached, of dimension at most $8$. If all indices are zero, $V=\ker M$ is a constant space of dimension three, $T(s)=\frac12I_V\oplus\tau(s)$ with $\operatorname{Tr}\tau=\frac12$, and the coupling space again has dimension $12$. Coupling occurs only at points of type A, with dimension at most $6$ at each. So both singular points are of type A, with $\tau=\frac12w_1w_1^\dagger$ and $\frac12w_2w_2^\dagger$ for unit vectors $w_1,w_2$ that are not collinear. For a setting at the first point, the block of $A$ on $V^\perp$ is $h\,w_1w_1^\dagger+z\,v_1v_1^\dagger$ with $v_1\perp w_1$. Let $A_V$ be its block on $V$. Orthogonality to $T$ at the first point gives $\operatorname{Tr}A_V+h=0$, and at the second point $\operatorname{Tr}A_V+hc+z(1-c)=0$ with $c=\lvert\langle w_1,w_2\rangle\rvert^2<1$, so $z=h$. The second point is treated in the same way. At a point of type E the block of $A$ on $V^\perp$ is a scalar matrix $hI$ and there is no coupling, and orthogonality to $T$ again gives $\operatorname{Tr}A_V=-h$. So all $A_i$ lie in the sum of the coupling space and $\{B\oplus(-\operatorname{Tr}B)I_{V^\perp}\}$, of dimension at most $12+9=21<23$.

Every case ends in a contradiction, so $r(5)\le22$. The argument does not decide whether $22$ settings can be realized.

## I.13 Additive Assignments on the Rays of $\mathbb{Q}(i)^n$ (`manual derivation`) {#sec-appendix-i-13}

Write $K=\mathbb{Q}(i)$, $\langle u,v\rangle=\sum_k\bar u_kv_k$, and $N(v)=\langle v,v\rangle$, the norm of $v$ (the squared length); for $z\in K$ also write $N(z)=\lvert z\rvert^2$. A ray is $Kv$ with $v\in K^n$, $v\ne0$, and a frame is a set of $n$ pairwise orthogonal rays. Let $f$ be a real-valued function on rays whose sum over every frame is $w$; nothing is assumed about positivity, boundedness, or continuity. Claim: for $n\ge4$ there is a unique complex Hermitian matrix $A$ with $f(Kv)=v^*Av/v^*v$, and $\operatorname{Tr}A=w$ (the entries of $A$ are complex numbers in general, and all lie in $K$ if and only if $f$ takes only rational values); for $n=1$ there is only one ray and the same holds with $A=(w)$; for $n=2,3$ there are functions $f$ not of this form. For $n=2$ every ray lies in exactly one frame, and within each frame any two values with sum $w$ can be assigned; for example, let $f(1,0)=1$, $f(0,1)=0$, and let $f$ equal $1/2$ on all other rays: if $f$ were $v^*Av/v^*v$, its values at $(1,0),(0,1),(1,1),(1,i)$ would give $A=\operatorname{diag}(1,0)$, which has the value $1/5$ at $(1,2)$. We first give the example for $n=3$ and then prove the case $n\ge4$.

**The example for $n=3$.** Represent every ray by $v\in\mathbb{Z}[i]^3$ whose coordinates are not all divisible by $3$. The number $3$ is prime in $\mathbb{Z}[i]$, and $\mathbb{Z}[i]/3$ is the field with nine elements. Let $e=(1,1,1)$. If $v\equiv\lambda e\pmod3$, then $3\mid N(v)$; put $f(v)=2/3$, $0$, or $1/3$ according to whether $N(v)/3\equiv\lvert\lambda\rvert^2$, $-\lvert\lambda\rvert^2$, or $0\pmod3$. If $v$ is not proportional to $e$ modulo $3$, put $f(v)=1/3$. Multiplying $v$ by a Gaussian integer $\mu$ prime to $3$ changes $\lambda$ to $\mu\lambda$ and multiplies both $N(v)/3$ and $\lvert\lambda\rvert^2$ by $\lvert\mu\rvert^2$, so $f$ is a function of the ray. Choosing $\mu\lambda\equiv1\pmod3$ turns the rule into the following one (`manual derivation`): if some nonzero multiple $w$ of $v$, with multiplier in $K$, has Gaussian integer coordinates all congruent to $1$ modulo $3$, the value is $2/3$ or $0$ according to whether $N(w)\equiv3$ or $6\pmod9$, and in all other cases it is $1/3$. For $f$ written in this way, the Lean kernel has checked that it takes only the values $0,1/3,2/3$, is a function of the ray, sums to $1$ over every frame, and that no complex $3\times3$ matrix $A$ gives $f(v)=v^*Av/v^*v$ at all seven nonzero vectors with coordinates $0$ and $1$ ([`rayWeight_frame_function_not_quadratic`](lean:D5/S3/QuantumContext/GaussianRationalFrameFunction.rayWeight_frame_function_not_quadratic), `LEAN ✓`). The next two paragraphs give the reasons for the sum and for the absence of a matrix.

Its sum over every frame $v_1,v_2,v_3$ is $1$. This is clear if all three values are $1/3$. Otherwise let $f(v_1)\ne1/3$; after multiplying $v_1$ by a suitable Gaussian integer we may assume $v_1\equiv e\pmod3$ and $N(v_1)=3\nu$ with $3\nmid\nu$. Modulo $3$, the vectors $v_2,v_3$ lie in the orthogonal complement of $e$, a plane over the field with nine elements that contains $e$; on it the Hermitian form has rank $1$ and kernel spanned by $e$. Since $v_2$ and $v_3$ are orthogonal, at least one of them is proportional to $e$ modulo $3$. Let $v_j$ ($j=2$ or $3$) be such a vector; after multiplication by a Gaussian integer we may write $v_j=v_1+3y$ with $y\in\mathbb{Z}[i]^3$. Then $\langle v_1,v_j\rangle=0$ gives $\langle v_1,y\rangle=-\nu$, hence $N(v_j)=3\nu+6\operatorname{Re}\langle v_1,y\rangle+9N(y)\equiv-3\nu\pmod9$: one of $f(v_1)$ and $f(v_j)$ is $2/3$ and the other is $0$. If both $v_2$ and $v_3$ were proportional to $e$, the same computation for the pair $v_2,v_3$ would require the last two of the residues $\nu,-\nu,-\nu$ to be opposite as well, which is impossible; so the remaining ray has value $1/3$ and the sum is $1$. For example, $(1,1,1),(1,1,-2),(1,-1,0)$ have values $2/3,0,1/3$.

Since $f$ equals $1/3$ at $e_j$, $e_j+e_k$, and $e_j+ie_k$, writing it as $v^*Av/v^*v$ would force $A=I/3$, contradicting $f(1,1,1)=2/3$. It is discontinuous at every ray: $f(v)$ depends only on $v$ modulo $9$, and for any nonzero $x\in\mathbb{Z}[i]^3$ the rays of $(1,1,1)+9Mx$, $(1,1,-2)+9Mx$, and $(1,0,0)+9Mx$ all tend to the ray of $x$ as $M\to\infty$, while $f$ stays at $2/3$, $0$, and $1/3$. The rule used in the main text on $\mathbb{Q}^3$, which looks only at the norm, does not carry over. Multiplying $v$ by $1+i$ doubles the norm, and under that rule this exchanges $2/3$ and $0$, so the rule does not define a function of the ray. Even if every ray is represented by a vector with coprime coordinates, the sum need not be $1$: $(1,i,2i),(1,2+i,-1-i),(4+i,-1-2i,1-i)$ are pairwise orthogonal with norms $6,8,24$, and that rule would give $0,1/3,0$, whose sum is not $1$; this is why the comparison here is with $\lvert\lambda\rvert^2$. Since $f$ never takes the value $1$, it says nothing about the case $n=3$ when some $\psi$ is also required to have probability $1$; for that case see [I.20.2](appendix-i-s20-probability-one-on-rational-frames.md#sec-appendix-i-20-2).

More generally, let $q\equiv3\pmod4$ be a prime, let $p\in\mathbb{Z}[i]^3$ be not divisible by $q$ but with $q\mid N(p)$, and let $g$ be a real-valued odd function on the residues modulo $q$ that is not identically zero. For representatives $v$ whose coordinates are not all divisible by $q$, put $f(v)=\frac{1}{3}+g\bigl(\lvert\lambda\rvert^{-2}N(v)/q\bigr)$ if $v\equiv\lambda p\pmod q$ and $f(v)=\frac{1}{3}$ otherwise. The same argument, with $q$ in place of $3$, shows that $f$ sums to $1$ over every frame. It is not of the form above, because $f$ equals $1/3$ at all vectors of norm $1$ or $2$, whereas $N(p+qy)/q\equiv N(p)/q+2\operatorname{Re}\langle p,y\rangle\pmod q$ takes every value modulo $q$.

**$n\ge4$, Step 1: real planes.** Put $F(v)=N(v)f(Kv)$ and $F(0)=0$, so that $F(\lambda v)=\lvert\lambda\rvert^2F(v)$ for $\lambda\in K$. Let $\mathcal{S}$ be the set of nonzero squares of $\mathbb{Q}_2$, that is, the union of the sets $4^k(1+8\mathbb{Z}_2)$ with $k\in\mathbb{Z}$. Limits that concern $\mathcal{S}$ are $2$-adic; $\mathcal{S}$ and its complement in $\mathbb{Q}_2^\times$ are both open. If $v_1,v_2\in K^n$ are linearly independent over $K$ and $\langle v_1,v_2\rangle\in\mathbb{Q}$, call $P=\mathbb{Q}v_1+\mathbb{Q}v_2$ a real plane (any two of its vectors have a rational inner product) and put $d(P)=N(v_1)N(v_2)-\langle v_1,v_2\rangle^2>0$; a change of basis only multiplies $d(P)$ by a rational square. Claim: if $-d(P)\notin\mathcal{S}$, then $F|_P$ is a quadratic form. Take an orthogonal basis $u_1,u_2$ of $P$ with norms $\alpha,\beta$. By the four-square theorem there is a rational quaternion $w_1$ with $N(w_1)=\alpha$. Since $-d(P)$ and $-\alpha\beta$ differ only by a rational square factor, $-\alpha\beta\notin\mathcal{S}$; hence $\alpha\beta$ is a sum of three rational squares, and so is $\beta/\alpha=\alpha\beta/\alpha^2$. So there is a purely imaginary rational quaternion $y$ with $N(y)=\beta/\alpha$; then $w_2=w_1y$ has norm $\beta$ and is orthogonal to $w_1$, because $\bar w_1w_2=\alpha y$ has zero real part. Thus $w_1,w_2\in\mathbb{Q}^4\subseteq\mathbb{Q}^n\subset K^n$. If $u,v\in K^n$ satisfy $N(u)=N(v)$ and $u\ne v$, put $r=u-v$; then $\langle r,u\rangle\ne0$ by the Cauchy–Schwarz inequality, and $x\mapsto x-r\langle r,x\rangle/\langle r,u\rangle$ is a unitary map that takes $u$ to $v$ and fixes the vectors orthogonal to $r$. Use it first to take $u_1$ to $w_1$, and then to take the image of $u_2$ to $w_2$; both of these vectors are orthogonal to $w_1$, so $w_1$ stays fixed (a step between equal vectors is omitted). This gives a unitary map $g$ with $gu_1=w_1$ and $gu_2=w_2$. Frames of $\mathbb{Q}^n$ are frames of $K^n$, so by I.9 the function $F\circ g^{-1}$ is a quadratic form on $\mathbb{Q}^n$, and hence $F$ is one on $P\subset g^{-1}\mathbb{Q}^n$.

**Step 2: additivity inside a complex plane.** Let $\Pi\subset K^n$ be a two-dimensional $K$-subspace with orthogonal basis $e_1,e_2$ of norms $a,b$. Put $U=\{z\in K^\times:-abN(z)\notin\mathcal{S}\}$ and

$$
c(z)=F(e_1+ze_2)-F(e_1)-N(z)F(e_2).
$$

Multiplication by nonzero rational numbers preserves $U$; since $-ab$ and $-2ab$ are not both in $\mathcal{S}$, at least one of $1$ and $1+i$ is in $U$. For $z\in U$ the real plane $\mathbb{Q}e_1+\mathbb{Q}ze_2$ satisfies the condition of Step 1, so $c(yz)=yc(z)$ for $y\in\mathbb{Q}$.

Let $z,t\in U$ and $s\in K$, and put $T=s+2^{-4j}t$ and $Z=z+T$. Claim: for all sufficiently large $j$, $T,Z\in U$ and $c(Z)=c(z)+c(T)$. As $j\to\infty$, both $N(T)/N(2^{-4j}t)$ and $N(Z)/N(T)$ tend to $1$, so $T,Z\in U$. If $T\in\mathbb{Q}z$, the equation follows from the previous paragraph. Otherwise $\operatorname{Im}(\bar zT)\ne0$; put $y=2^{5j}$ and

$$
x=\frac{a-by^2N(Z)}{by\,(N(T)-N(z))},\qquad u_1=e_1+xze_2,\quad u_2=e_1-xTe_2,\quad u_3=e_1+yZe_2.
$$

The $2$-adic valuation of $N(T)$ is $-8j$ plus a constant, so that of $y^2N(Z)$ is $2j$ plus a constant and that of $x$ is $3j$ plus a constant; in particular $x$ is defined and nonzero, and the valuation of $N(x^2\bar zT)$ is $4j$ plus a constant. Direct expansion gives

$$
\operatorname{Im}\bigl(\langle u_1,u_2\rangle\langle u_2,u_3\rangle\langle u_3,u_1\rangle\bigr)=ab\,x^2\operatorname{Im}(\bar zT)\bigl(bxy(N(T)-N(z))-a+by^2N(Z)\bigr)=0,
$$

and the imaginary parts of the three inner products are nonzero multiples of $\operatorname{Im}(\bar zT)$, so none of them vanishes. Hence $u_1$, $u_2'=u_2/\langle u_1,u_2\rangle$, and $u_3'=u_3/\langle u_1,u_3\rangle$ have rational inner products with one another. The vectors $u_1,u_2'$ are linearly independent over $K$, and the coefficients expressing $u_3'$ through them solve a rational linear system, so all three lie in the real plane $P=\mathbb{Q}u_1+\mathbb{Q}u_2'$. Here $d(P)=abx^2N(Z)/N(a-bx^2\bar zT)$, where $N(1-\frac{b}{a}x^2\bar zT)\to1$ and $N(Z)$ eventually differs from $N(t)$ by a factor in $\mathcal{S}$; so $-d(P)\notin\mathcal{S}$ and $F|_P$ is a quadratic form. Since $z$ and $T$ are linearly independent over $\mathbb{Q}$, we may take the $\mathbb{Q}$-linear function $\ell:K\to\mathbb{R}$ with $\ell(z)=c(z)$ and $\ell(T)=c(T)$. It has the form $\ell(\zeta)=\operatorname{Re}(\gamma\zeta)$ with $\gamma\in\mathbb{C}$, so

$$
H(\xi e_1+\eta e_2)=\lvert\xi\rvert^2F(e_1)+\lvert\eta\rvert^2F(e_2)+\operatorname{Re}(\gamma\bar\xi\eta)
$$

is a Hermitian form on $\Pi$, and $H(e_1+\zeta e_2)=F(e_1+\zeta e_2)$ for $\zeta\in\mathbb{Q}z\cup\mathbb{Q}T$. The line of $P$ perpendicular to $u_1$ consists of multiples of $e_1-\frac{a}{bxN(z)}ze_2$. Together with the lines of $u_1$ and $u_2'$ it makes three distinct lines of $P$, because $\langle u_1,u_2\rangle\ne0$, and the quadratic form $(F-H)|_P$ vanishes on all three, so it is zero. Thus $c(yZ)=\ell(yZ)$, and dividing by $y$ proves the claim.

It follows that $c(z+z')=c(z)+c(z')$ whenever $z,z',z+z'\in U$: with $T=2^{-4j}t$ and $j$ large, computing in two ways gives $c(z+z')+c(T)=c(z+z'+T)=c(z)+c(z'+T)=c(z)+c(z')+c(T)$. Take $t\in U$; then $t'=(1+8i)t\in U$, because $N(1+8i)=65\in\mathcal{S}$, and $t,t'$ are linearly independent over $\mathbb{Q}$. Writing any $z\in U$ as $\alpha t+\beta t'$ with $\alpha,\beta\in\mathbb{Q}$, we get $c(z)=\alpha c(t)+\beta c(t')$. So there is a Hermitian form $H$ on $\Pi$ that equals $F$ at $e_1$, at $e_2$, and at every $e_1+ze_2$ with $z\in U$.

**Step 3: change of basis.** This $H$ is determined by the ray $Ke_1$, and we write $H_{e_1}$: the difference of two such forms vanishes at $e_1+2^kte_2$ for $t\in U$ and $k\in\mathbb{Z}$, and expanding it as a polynomial in $2^k$ shows that it is zero. Exchanging $e_1$ and $e_2$ does not change the conditions, so $H_{e_1}=H_{e_2}$. For two vectors $e,u\in\Pi$ that are not orthogonal, put

$$
\kappa(e,u)=1-\frac{N(e)N(u)}{\lvert\langle e,u\rangle\rvert^2}\le0,
$$

which depends only on the two rays, is symmetric, and vanishes only when the rays coincide. Since $\kappa(e_1,e_1+ze_2)=-bN(z)/a$, we have $F(u)=H_e(u)$ whenever $\kappa(e,u)\notin\mathcal{S}$. In that case also $H_e=H_u$: let $e_1=e$, assume that the two rays are different, and put $x_k=e_1+2^kte_2$ for $t\in U$, so that $F(x_k)=H_e(x_k)$. As $k\to\infty$, $\kappa(u,x_k)\to\kappa(u,e)$, which is nonzero and not in $\mathcal{S}$, so $F(x_k)=H_u(x_k)$ for large $k$. As before, $H_e-H_u$ vanishes as a polynomial in $2^k$, and $U$ contains two values of $t$ that are linearly independent over $\mathbb{Q}$, so $H_e=H_u$.

We must show that $H_e=H_u$ for any two rays of $\Pi$. Let $e=e_1$ and $u=e_1+ze_2$ with $z\ne0$, and suppose $\kappa=\kappa(e,u)=-bN(z)/a\in\mathcal{S}$. Put

$$
s=\frac{4\kappa-(1-\kappa)(1+i)}{4\kappa},\qquad x=e_1+zse_2 .
$$

Since $\kappa<0$, we have $1-\kappa\bar s=(1-\kappa)(5-i)/4\ne0$ and $\langle u,x\rangle=a(1-\kappa s)\ne0$. Direct computation gives

$$
\kappa(u,x)=\frac{1}{13\kappa}\notin\mathcal{S},\qquad \kappa(e,x)=\frac{13\kappa^2-6\kappa+1}{8\kappa},
$$

so $H_u=H_x$ and $x$ may replace $u$. The valuation of $\kappa\in\mathcal{S}$ is even. If it is not zero, then $\kappa(e,x)$ differs from $2$ or from $26$ (for positive or negative valuation) by a factor in $\mathcal{S}$, so it is not in $\mathcal{S}$ and $H_x=H_e$. If it is zero, write $\kappa=1-\delta$, where $\delta$ has valuation $m\ge3$; then

$$
1-\kappa(e,x)=\frac{12\delta-13\delta^2}{8\kappa}
$$

has valuation $m-1$. If $m=3$, then $\kappa(e,x)\equiv5\pmod8$ is not in $\mathcal{S}$; if $m>3$, repeat with $x$ in place of $u$, and after $m-3$ repetitions the case $m=3$ is reached. Hence $H_e=H_u$; for $u$ orthogonal to $e$ this was shown above. So $F(u)=H_u(u)=H_e(u)$ for every $u\in\Pi$, and $F|_\Pi$ is a Hermitian form.

**Step 4: assembly.** Any two vectors $u,v$ of $K^n$ lie in some two-dimensional subspace $\Pi$, on which $F$ is a Hermitian form, so $F(u+v)+F(u-v)=2F(u)+2F(v)$ holds everywhere, and $B(u,v)=\frac{1}{4}\bigl(F(u+v)-F(u-v)\bigr)$ is a symmetric $\mathbb{Q}$-bilinear function with $B(v,v)=F(v)$. From $F(iv)=F(v)$ we get $B(iu,iv)=B(u,v)$, so $h(u,v)=B(u,v)-iB(u,iv)$ is a Hermitian form with $h(v,v)=F(v)$. If $A$ is the matrix of $h$ in the standard basis, then $F(v)=v^*Av$; the coordinate frame gives $\operatorname{Tr}A=w$, and $A$ is determined by the values of $F$ at $e_j$, $e_j+e_k$, and $e_j+ie_k$. If these values are rational, the entries of $A$ lie in $K$; if the entries of $A$ lie in $K$, then $v^*Av\in K\cap\mathbb{R}=\mathbb{Q}$ and $f$ takes only rational values. Conversely, every complex Hermitian matrix $A$ gives such an $f$, with sum $\operatorname{Tr}A$ over every frame. This completes the proof.

If in addition $f$ takes values in $[0,1]$ and $w=1$, then $A$ is positive semidefinite with trace $1$, because the rays of $K^n$ are dense among the complex rays; if moreover $f(K\psi)=1$, then $A$ is the orthogonal projection onto $\psi$ and $f(Kv)=\lvert\langle\psi,v\rangle\rvert^2/(N(v)N(\psi))$. The hypothesis $n\ge4$ enters only in Step 1: for $n=3$ the corresponding statement on $\mathbb{Q}^3$ fails.

Facts used: a positive rational number $m$ is a sum of three rational squares if and only if $-m$ is not a square in $\mathbb{Q}_2$; see J.-P. Serre, *A Course in Arithmetic*, Graduate Texts in Mathematics 7, Springer, 1973, Lemma A in the appendix to Chapter IV; the four-square theorem is Corollary 1 of the same appendix (`Literature result, not formalized in this book`).

## I.14 The Constant in the Onsite Cost of §39.2 (`manual derivation`) {#sec-appendix-i-14}

[§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md) states that, with the $B$–$C$ bond amplitude fixed and only symmetric time averages over $[-t,t]$ allowed, the least peak onsite strength is asymptotic to $C/t^2$. This section gives a formula for $C$ and proves that the error is $O(1)$.

We keep the notation of that section and measure time in units of the inverse hopping amplitude. $H$ is the magnetic hopping matrix on the nine shell sites, $P_1,\dots,P_6$ are its level projections, and $X_{BC}$ is the part of $H$ on the $B$–$C$ bond. The isometry $E:\mathbb C^4\to\mathbb C^9$ sends the first three basis vectors to the unit kets of the sources $A,B,C$ (possibly with phases) and the fourth to a unit dark vector $d$ whose support avoids the sources. A frame means four pairwise orthogonal rank-one projections $\Pi_1,\dots,\Pi_4$ on $\mathbb C^4$, held fixed here. For a symmetric probability measure $\mu$ on $[-t,t]$, write $\mathcal A_\mu(X)=\int e^{iuH}Xe^{-iuH}\,d\mu(u)$ and $m_2=\int u^2\,d\mu(u)$. The cost $V(t)$ is the infimum of $\max_j\lvert v_j\rvert$ over $\mu$, onsite potentials $v\in\mathbb R^9$ and six real level shifts $\lambda_a$, subject to $E^*\bigl(\mathcal A_\mu(\operatorname{diag}v+X_{BC})+\sum_a\lambda_aP_a\bigr)E=\sum_k\kappa_k\Pi_k$ with four distinct $\kappa_k$, so that positive spectral readouts can be prescribed freely.

Put $\mathcal L=\operatorname{span}_{\mathbb R}\{E^*P_aE,\Pi_k\}$, let $\mathcal D$ be the space of real diagonal $4\times4$ matrices, $T_1w=\frac12E^*[H,[H,\operatorname{diag}w]]E$, and let $W_0$ be the space of $w\in\mathbb R^9$ with $w_A=w_B=w_C=\sum_j\lvert d_j\rvert^2w_j$ (the first three subscripts denote the source sites).

**Claim.** Assume (a) $E^*X_{BC}E\notin\mathcal L+\mathcal D$; (b) $\mathcal L+\mathcal D+T_1(W_0)$ is the space of all Hermitian $4\times4$ matrices; (c) $\mathcal L\cap\mathcal D=\mathbb RI$ and $\mathcal L$ has dimension nine. Set

$$
C=\min\bigl\{\max_j\lvert w_j\rvert:\ w\in W_0,\ E^*X_{BC}E-T_1w\in\mathcal L+\mathcal D\bigr\}.
$$

Then $C>0$. For a feasible $w$, write $E^*X_{BC}E-T_1w$ as an element of $\mathcal L$ plus an element of $\mathcal D$. The coefficients of the first on the four $\Pi_k$ are determined by $w$ up to a common shift, and we call them the limiting spectral values. If some optimal $w$ gives distinct limiting spectral values, then $V(t)=C/t^2+O(1)$ as $t\to0$, and equal weights at $\pm t$ already achieve this accuracy.

**Lower bound.** From $\lvert\cos s-1+s^2/2\rvert\le s^4/24$ and $\int u^4\,d\mu\le t^2m_2$,

$$
\mathcal A_\mu(X)=X-\tfrac{m_2}{2}[H,[H,X]]+O(t^2m_2)\lVert X\rVert.
$$

By (b) the feasible set $\mathcal F$ of the linear program is a nonempty affine subspace, so the minimum is attained; by (a) $0\notin\mathcal F$, so $C>0$. The matrix $E^*\operatorname{diag}(w)E$ is always real diagonal, with entries $w_A,w_B,w_C,\sum_j\lvert d_j\rvert^2w_j$, and by (c) it lies in $\mathcal L$ exactly when $w\in W_0$. If $m_2=0$, matching would require $E^*X_{BC}E\in\mathcal L+\mathcal D$, contrary to (a). Let $m_2>0$, let $v$ be feasible and put $w=m_2v$. Multiplying the matching condition by $m_2$ gives, modulo $\mathcal L$,

$$
E^*\operatorname{diag}(w)E+m_2\bigl(E^*X_{BC}E-T_1w\bigr)=O(t^2m_2)(1+\lVert w\rVert).
$$

Hence the first term is $O(m_2)(1+\lVert w\rVert)$ modulo $\mathcal L$, and $w=w_0+O(m_2)(1+\lVert w\rVert)$ with $w_0\in W_0$. Working modulo $\mathcal L+\mathcal D$ and dividing by $m_2$ gives $E^*X_{BC}E-T_1w_0=O(t^2)(1+\lVert w\rVert)$. By (b), $T_1$ maps $W_0$ onto the quotient, so $w$ lies within $O(t^2)(1+\lVert w\rVert)$ of $\mathcal F$. Therefore $\max_j\lvert w_j\rvert\ge C-O(t^2)$, with a constant independent of $\mu$. It follows that $\max_j\lvert v_j\rvert\ge(C-O(t^2))/m_2\ge C/t^2-O(1)$, because $m_2\le t^2$, with equality only for equal weights at $\pm t$.

**Upper bound.** Take equal weights at $\pm t$, so that $m_2=t^2$. Let $w^*$ be the optimal solution in the claim and set $w=w^*+w'+t^2r$ with $w'\in W_0$ and $r\in\mathbb R^9$. After division by $t^2$, the equation above is linear in $(w',r)$, and its coefficients are an $O(t^2)$ perturbation of the map $(w',r)\mapsto E^*\operatorname{diag}(r)E-T_1w'$. By (b) this map is onto the Hermitian matrices modulo $\mathcal L$, so for small $t$ there is a solution with $w'=O(t^2)$ and $r$ bounded, and the peak is $C/t^2+O(1)$. Since $\mathcal L$ has dimension nine, $\sum_aE^*P_aE=\sum_k\Pi_k$ is the only linear relation among the $E^*P_aE$ and the $\Pi_k$. The $\kappa_k$ are therefore unique up to a common shift, converge to the limiting spectral values, and stay distinct for small $t$. This completes the proof.

**Values (`NUM`).** All eight frames of §39.2 satisfy (a)–(c), and the smallest gap between limiting spectral values lies between $4.4\times10^{-6}$ and $2.6\times10^{-5}$. One frame has $C\approx1.1778$; the other seven have $C$ between $0.9053$ and $0.9641$. The constant belongs to the chosen frame and is not determined by the zero and the energy scale: for zero $242$ and the central values at $100\,\mathrm{TeV}$, one of the eight frames gives $1.1778$, while another positive-definite extension matching the same central values exactly gives $0.9076$. The leading term is accurate only at very short times. At $t=0.1$ the optimal peak for samples at $\pm t$, multiplied by $t^2$, is still between $2.7$ and $2.9$. At $t=0.005$ it is within $1\%$ of $C$ in seven frames and still about $10\%$ away in the frame with $C\approx1.1778$.

## I.15 Clock Intervals for Complete Pinching (computer-assisted proof) {#sec-appendix-i-15}

This section proves the two numbers for complete pinching in [§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) of Chapter 39. The square roots of the eight radiative levels are $r\in\{120,348,664,705,740,777,961,1015\}$, the shape energy is $e\in(0,1)$, the interval is $t=s/\sqrt b>0$, and level $r$ has phase $t\sqrt{r^2+e}$. A normalized packet gives an absolutely continuous probability law $\nu$ on $(0,1)$. Tracing out shape multiplies each off-diagonal entry by the average of its relative phase factor over $\nu$. Complete pinching means that all $28$ averages vanish. Claims:

1. For $0<t\le414\,000$ no $\nu$ pinches completely. The $15$ coherences among the last six levels already cannot vanish together.
2. For every $t\ge415\,000$ a smooth normalized packet pinches completely, with at most $57$ subpackets of disjoint support.
3. The achievable $t$ form an open set. There is therefore no shortest interval. The infimum lies strictly between $414\,000$ and $415\,000$ and is not itself achievable.

**Change of variables.** Put $x=te\in(0,t)$, $u=1/t$, and $\varphi_r(x,u)=x/(r+\sqrt{r^2+xu})$, so that $t\sqrt{r^2+e}=tr+\varphi_r$. The constants $tr$ only multiply the averages by numbers of modulus one and do not affect whether they vanish. For $r<R$ write $\theta_{rR}=\varphi_r-\varphi_R$. By direct differentiation, each partial derivative of $\varphi_r$ below has a fixed sign and a modulus decreasing in $r$, hence

$$
\lvert\partial_x\theta_{rR}\rvert\le\tfrac12\Bigl(\tfrac1r-\tfrac1R\Bigr),\quad \lvert\partial_x^2\theta_{rR}\rvert\le\frac{u}{4r^3},\quad \lvert\partial_u\theta_{rR}\rvert\le\frac{x^2}{8r^3},\quad \lvert\partial_u^2\theta_{rR}\rvert\le\frac{x^3}{8r^5}.
$$

**The impossible side.** Take $T=414\,000$ and

$$
P(x,u)=10^{-6}\sum_{r<R}\bigl(a_{rR}\cos\theta_{rR}+b_{rR}\sin\theta_{rR}\bigr),
$$

with the following coefficients; those not listed are zero.

| $(r,R)$ | $a$ | $b$ | $(r,R)$ | $a$ | $b$ |
| :--- | ---: | ---: | :--- | ---: | ---: |
| $(664,705)$ | $70540$ | $-26537$ | $(705,1015)$ | $525$ | $599$ |
| $(664,740)$ | $8361$ | $2589$ | $(740,777)$ | $-1000000$ | $-396294$ |
| $(664,777)$ | $-2752$ | $-2210$ | $(740,961)$ | $-6827$ | $-6324$ |
| $(664,961)$ | $239$ | $407$ | $(740,1015)$ | $4790$ | $939$ |
| $(664,1015)$ | $-95$ | $-50$ | $(777,961)$ | $-3307$ | $-1285$ |
| $(705,740)$ | $776291$ | $603320$ | $(777,1015)$ | $9295$ | $-1723$ |
| $(705,777)$ | $8330$ | $14103$ | $(961,1015)$ | $135379$ | $-83533$ |
| $(705,961)$ | $-682$ | $-4130$ |  |  |  |

Divide $[0,T]$ into ten thousand equal pieces, enclose $P$ and $\partial_xP$ at each midpoint by interval arithmetic, and expand to first order. The second-order remainder is controlled by $\lvert\partial_x^2P\rvert\le10^{-6}\sum_{r<R}\sqrt{a_{rR}^2+b_{rR}^2}\,\bigl(\tfrac14(\tfrac1r-\tfrac1R)^2+\tfrac1{4Tr^3}\bigr)<3.6\times10^{-9}$. The result is $P(x,1/T)\ge8.30\times10^{-5}$ for all $0\le x\le T$. For $0<t\le T$ and $0<x<t$ the bound on $\partial_u\theta_{rR}$ gives

$$
\lvert P(x,1/t)-P(x,1/T)\rvert\le C\,\frac{t(T-t)}{T}\le\frac{CT}{4}<7.85\times10^{-5},\qquad C=10^{-6}\sum_{r<R}\frac{\sqrt{a_{rR}^2+b_{rR}^2}}{8r^3}.
$$

Hence $P(x,1/t)>0$ for all $0<x<t$, and its average over any $\nu$ is positive. Since $P$ has no constant term, complete pinching would make this average zero, a contradiction.

**The possible side.** Take $T=415\,000$ and the $57$ points $x_n=1000k_n$, where the $k_n$ are

$$
\begin{gathered}
0.1,\ 57,\ 58,\ 81,\ 82,\ 106,\ 107,\ 108,\ 130,\ 131,\ 132,\ 133,\ 136,\ 138,\ 147,\\
148,\ 151,\ 152,\ 154,\ 174,\ 179,\ 180,\ 183,\ 185,\ 192,\ 196,\ 197,\ 199,\ 204,\ 210,\\
213,\ 218,\ 219,\ 222,\ 223,\ 234,\ 236,\ 243,\ 261,\ 262,\ 263,\ 266,\ 269,\ 277,\ 283,\\
284,\ 285,\ 307,\ 308,\ 309,\ 310,\ 332,\ 333,\ 334,\ 357,\ 358,\ 414.9.
\end{gathered}
$$

For $0\le u\le1/T$ let $M(u)$ be the $57\times57$ matrix whose columns hold, at these points, the $28$ values $\cos\theta_{rR}$, the $28$ values $\sin\theta_{rR}$, and the constant $1$. Solve $M(u)w=(0,\ldots,0,1)^\top$. Divide $uT\in[0,1]$ into $100$ equal pieces. At each midpoint $u_c$, enclose $M(u_c)$ and $M^{\prime}(u_c)$ by interval arithmetic, take an approximate inverse $B$ of $M(u_c)$, and expand $w$ to first order. With $\delta=1/(200T)$, the first-order expansion of $M(u)$ has remainder at most $\tfrac{\delta^2}2\bigl(\tfrac{x^4}{64r^6}+\tfrac{x^3}{8r^5}\bigr)$ at the point $x$ and the level pair $(r,R)$. On every piece the absolute row sums of $I-BM(u)$ are below $0.01$, so $M(u)$ is invertible, and the error of $w$ is controlled by the residual $(0,\ldots,0,1)^\top-M(u)\tilde w$, where $\tilde w$ is the first-order approximation. It follows that every weight exceeds $0.0023$. For any $t\ge T$ put $u=1/t$. The energies $e_n=x_n/t$ all lie in $(0,1)$, and zero coherence lies in the interior of the simplex spanned by the $57$ phase vectors. Now replace each point by a sufficiently narrow smooth normalized subpacket, with disjoint supports. The averaged vectors can be made as close to the original ones as desired, so zero stays in the interior of the new simplex. Its barycentric coordinates are the weights of the subpackets.

**Openness and the infimum (`manual derivation`).** Write $z_j=\exp(it\sqrt{r_j^2+e})$. First, the functions $z_i/z_j$ with $i\ne j$ and the constant $1$ are linearly independent. Suppose $\sum_{i\ne j}a_{ij}z_i/z_j$ is constant and continue it analytically in $e$. A loop around $-r_j^2$ turns $z_j$ into $z_j^{-1}$ and leaves the others unchanged. Taking one difference at each of the branch points of $i$ and $j$ leaves only this pair and gives $a_{ij}=-a_{ji}$. One difference at $i$ alone then gives $\sum_{j\ne i}a_{ij}\cos(t\sqrt{r_j^2+e})=0$. Let $e\to-\infty$, take out the common factor $\tfrac12\exp(t\sqrt{\lvert e\rvert})$ and expand in powers of $\lvert e\rvert^{-1/2}$. The coefficient of order $k$ is a polynomial of degree $k$ in $r_j^2$, so order by order $\sum_{j\ne i}a_{ij}r_j^{2k}=0$ for $k\ge0$. This is a Vandermonde system, so $a_{ij}=0$. Now let $\nu$ pinch completely at the interval $t$. If zero were not in the interior of the convex hull of the phase curve, some nonzero real linear functional would take no positive value on the curve. Its average over $\nu$ is zero, so it would vanish on a set of positive measure. It is real analytic in $e$, so it would vanish identically, contradicting linear independence. Hence finitely many points of the curve already have zero in the interior of their convex hull. This persists under small changes of $t$, so nearby $t$ are achievable. The lower bound on $P$ at $T=414\,000$ is strictly positive, so by continuity slightly larger $t$ are also impossible and the infimum exceeds $414\,000$. The achievable set is open around $415\,000$, so the infimum is below $415\,000$.

Both finite computations depend on programs that implement interval arithmetic correctly; they are not a formal verification. Each side was computed with two different remainder estimates, and the results agree. With longer coefficients and more point sets, not listed here, the same method moves the two numbers to $414\,763.88$ and $414\,763.89$ (computer-assisted proof). The exact infimum, and whether every interval above it is achievable, remain unknown.

## I.16 The Maximum Sum of the Two Dual Ledgers over Real Amplitudes {#sec-appendix-i-16}

This section treats the maximum over real amplitudes of the sum of the two ledgers in [§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md#sec-ch38-19-3) of Chapter 38. Let $d = 2^n$, index the coordinates by $\mathbb{F}_2^n$, and let $H$ be the normalized Walsh matrix with entries $2^{-n/2}(-1)^{i\cdot j}$. For $x \in \mathbb{R}^d$ put $s = \sum_i x_i^2$ and $F = \sum_i x_i^4 + \sum_j (Hx)_j^4$. For a real unit vector $x$ at $\eta = 1$ the two readings are $S_1 = 1 - \sum_i x_i^4$ and $S_2 = 1 - \sum_j (Hx)_j^4$, so $S_1 + S_2 = 2 - F$. Call four distinct points of $\mathbb{F}_2^n$ with $i + j + k + l = 0$ a plane, and let $E$ be the sum over all planes of the product of the four coordinates. Expanding $\sum_j (Hx)_j^4$ gives $dF = 3s^2 + (d - 2)\sum_i x_i^4 + 24E$.

**The maximum for three bits (`manual derivation`).** Take $n = 3$. Every point $i$ lies on seven planes. Let $L_i$ be the sum over these planes of the product of the other three coordinates, and for $a \ne 0$ let $M_{i,a}$ be the contribution of the three planes that also contain $i + a$. Put

$$
T_i = \alpha x_i^3 + \beta x_i \sum_{a \ne 0} x_{i+a}^2 + L_i, \qquad U_{i,a} = x_i x_{i+a}^2 + (\sqrt{2} - 1) M_{i,a}, \qquad \alpha = \frac{9 + 4\sqrt{2}}{14}, \quad \beta = \frac{4\sqrt{2} - 5}{14}.
$$

Also put $\bar U_i = \frac{1}{7}\sum_{a \ne 0} U_{i,a}$. Then the following polynomial identity holds:

$$
s\left(8F - \frac{36 - 12\sqrt{2}}{7}\, s^2\right) = \frac{108 - 48\sqrt{2}}{7} \sum_i T_i^2 + (8\sqrt{2} - 4) \sum_i \sum_{a \ne 0} (U_{i,a} - \bar U_i)^2 .
$$

Checking it means comparing five coefficients. Both sides are unchanged when the indices undergo an invertible affine map and when $x_i$ is replaced by $(-1)^{u\cdot i}x_i$, so only monomials whose indices sum to zero occur. The eight points of $\mathbb{F}_2^3$ sum to zero and two distinct points do not, so six distinct points do not either. Affine maps carry any three distinct points to any other three, any plane with a marked point to any other, and any plane with a point outside it to any other. Hence there are only the five types of monomial in the table, where $\{i,j,k,l\}$ is a plane, $m$ lies outside it, and different letters denote different points.

| Monomial | Left side | $\sum_i T_i^2$ | $\sum_i\sum_{a \ne 0}(U_{i,a} - \bar U_i)^2$ |
| --- | --- | --- | --- |
| $x_i^6$ | $\frac{27 + 12\sqrt{2}}{7}$ | $\alpha^2$ | $0$ |
| $x_i^4x_j^2$ | $\frac{36\sqrt{2} - 3}{7}$ | $2\alpha\beta + \beta^2$ | $\frac{6}{7}$ |
| $x_i^2x_j^2x_k^2$ | $\frac{72\sqrt{2} - 90}{7}$ | $1 + 6\beta^2$ | $\frac{30 - 24\sqrt{2}}{7}$ |
| $x_i^3x_jx_kx_l$ | $24$ | $2\alpha + 6\beta$ | $\frac{24\sqrt{2} - 24}{7}$ |
| $x_m^2x_ix_jx_kx_l$ | $24$ | $6 + 8\beta$ | $-\frac{12}{7}$ |

Substituting row by row gives the identity. Both coefficients on the right are positive, so unit vectors satisfy $F \ge \frac{9 - 3\sqrt{2}}{14}$, that is, $S_1 + S_2 \le \frac{19 + 3\sqrt{2}}{14}$. The vector $\psi = (1 - 2\sqrt{2}, 1, \dots, 1)$ satisfies $H\psi = -\psi$, and direct computation gives $8F(\psi) = \frac{36 - 12\sqrt{2}}{7}\lVert\psi\rVert^4$, so its normalization attains equality.

**A family of five-bit states (`manual derivation`).** Take $n = 5$, write the coordinates as $(a, b, j, k, l) \in \mathbb{F}_2^5$, let $t$ be any real number, and put

$$
x = \begin{cases}
(-1)^{bj}, & a = 0,\\
\sqrt{2}\,(-1)^{kj + l}, & a = 1,\ b = 0,\\
\sqrt{2}\,(-1)^{k}\cos t, & a = b = 1,\ j = 0,\\
\sqrt{2}\,(-1)^{k}\sin t, & a = b = 1,\ j = 1.
\end{cases}
$$

Then $\lVert x \rVert^2 = 16 + 16 + 8 = 40$ and $\sum_i x_i^4 = 64 - 32\cos^2 t\sin^2 t$. The unnormalized Walsh sums $\sqrt{32}\,Hx$ fall into three groups: $8$ of them are $\pm 8$, $16$ are $\pm 4\sqrt{2}$, and the other $8$ consist of four equal to $\pm 4\sqrt{2}(\cos t + \sin t)$ and four equal to $\pm 4\sqrt{2}(\cos t - \sin t)$. So $\sum_j (Hx)_j^4 = 56 + 32\cos^2 t\sin^2 t$. The two sums always add up to $120$. After normalization $F = \frac{120}{1600} = \frac{3}{40}$, hence $S_1 + S_2 = \frac{77}{40}$ for every $t$.

**An upper bound for five bits (`NUM`).** Every real unit vector satisfies $S_1 + S_2 < 1.9250625$. The basis is a sum-of-squares certificate. Put $G = 32F - 2.398\,s^2$, and let $\sigma$ be a certain sum of squares of quintic forms. Averaged over all invertible affine maps of the indices, $\sigma G$ equals the average of a sum of squares of forms of degree seven, plus a positive multiple of $s^7$, plus a remainder whose absolute value is smaller than that multiple. Since $G$ itself is unchanged by these maps, $G > 0$. The coefficients were computed in exact integers, and two independently written programs gave the same result. The certificate consists of several hundred thousand integers and is not listed here, so this item does not count as a proof given in the book. Whether the maximum is exactly $\frac{77}{40}$ remains unknown.

**Odd $n$ in general.** Let $D_n$ be the minimum of $2^nF$ over real unit vectors. It equals $2^n$ times the difference between $2$ and the largest sum of readings.

1. For odd $n$, $D_n > 2$, so the sum never reaches $2 - \frac{2}{2^n}$ (`manual derivation`). The Cauchy–Schwarz inequality gives $2^n\sum_i x_i^4 \ge 1$ and $2^n\sum_j (Hx)_j^4 \ge 1$. The unit sphere is compact, so the minimum is attained. If $D_n = 2$, a minimizing vector has equal weights in both bases, so the square of a sum of $2^n$ signs $\pm 1$ equals $2^n$. For odd $n$ the number $2^n$ is not a square, a contradiction.
2. $D_{n+2} \le D_n$ (`manual derivation`). Take the tensor product of a vector attaining $D_n$ with $\frac{1}{2}(1, 1, 1, -1)$. The latter has equal weights in both bases, so the values of $2^n\sum_i x_i^4$ and $2^n\sum_j (Hx)_j^4$ do not change.
3. As $n$ tends to infinity through the odd numbers, $D_n \to 2$ (`manual derivation`, using the literature result below). For $f : \mathbb{F}_2^n \to \{\pm 1\}$ take $x = 2^{-n/2}f$ and write $\hat f = Hf$. The mean of $\hat f_j^2$ is $1$, so $2^nF = 1 + 2^{-n}\sum_j \hat f_j^4 \le 1 + \max_j \hat f_j^2$. Schmidt proved that $\min_f \max_j \lvert \hat f_j \rvert \to 1$ ([Schmidt 2019, Theorem 1](https://doi.org/10.1016/j.jcta.2018.12.005), *Asymptotically optimal Boolean functions*, *J. Combin. Theory Ser. A* 164, 50–59; Literature result, not formalized in this book), so $D_n \to 2$.

By Item 2 and the five-bit states, for odd $n \ge 5$ the largest sum of readings is at least $2 - \frac{12}{5\cdot 2^n}$ (`manual derivation`). For $n = 7$ this lower bound is $1.98125$, while a numerical search finds real vectors above $1.98257$ (`NUM`), so the tensor-product construction is not optimal. The exact maximum for odd $n \ge 7$ remains unknown.

## I.17 The Least Number of Layers for Compressing the Partial-Product Triangle Bit by Bit (`manual derivation`) {#sec-appendix-i-17}

This section proves the layer count for compression bit by bit stated in [§38.46.3](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md#sec-ch38-46-3). The partial products of an $n \times n$ multiplier have $1, 2, \ldots, n, \ldots, 2, 1$ bits in successive columns. A layer applies full adders (three bits of a column become one bit there and one in the next column) and half adders (two bits of a column become one bit there and one in the next column) to bits present when the layer starts. The adders use disjoint bits, a column may use several adders and both kinds, and the remaining bits pass on unchanged. At the end every column must have at most two bits. Let $d_0 = 2$, $d_{j+1} = \lfloor 3d_j/2 \rfloor$ and

$$
M_T = \max_{0 \le k \le T}\ \sum_{j=T-k}^{T-1} \sigma_j, \qquad \sigma_j = \begin{cases} 1, & d_j \text{ odd},\\ -1, & d_j \text{ even}, \end{cases}
$$

where the sum is $0$ for $k = 0$. The claim is that $T$ layers can bring every column to at most two bits if and only if $n \le d_T + \lfloor M_T/2 \rfloor$.

**Column lemma.** Let a column start with $h$ bits and receive $I_t$ carries after layer $t$ ($1 \le t \le T$), and put $R = h + \sum_t I_t - 2$. If it uses $o_t$ adders in layer $t$, it sends $o_t$ carries to the next column. For $R \le 0$ do nothing. For $R > 0$ insert $A_0 \in \{0, 1\}$ bits that are always $0$, chosen so that $R + A_0$ is even, and then use as many full adders as possible in every layer; a full adder that takes the zero bit is a half adder. If the column has any feasible strategy, this one is feasible, and for every $t$ at once it makes $o_t + \cdots + o_T$ least among all feasible strategies.

Proof. The case $R \le 0$ is clear. Let $R > 0$ and let a feasible strategy use $F$ full and $A$ half adders, so that it removes $2F + A \ge R$ bits. Write $F + A = \lceil R/2 \rceil + \delta$. Then $\delta \ge 0$ and $A \le A_0 + 2\delta$. Giving each half adder a zero bit turns the strategy into one that starts from $h + A$ bits and uses full adders only. When a strategy with full adders only starts from $y$ bits and has used $N_t$ adders in the first $t$ layers, there are $y + I_1 + \cdots + I_{t-1} - 2N_{t-1}$ bits at the start of layer $t$, hence

$$
N_t \le \left\lfloor \frac{y + I_1 + \cdots + I_{t-1} + N_{t-1}}{3} \right\rfloor .
$$

Equality holds when every layer uses as many as possible; call the count $G_t(y)$ in that case. By induction on $t$ we get $N_t \le G_t(y)$, $G_t$ is nondecreasing in $y$, and $G_t(y + 2\delta) \le G_t(y) + \delta$, because the numerator grows by at most $3\delta$. So the feasible strategy above satisfies $N_t \le G_t(h + A_0) + \delta$. Starting from $h + A_0$ bits and using as many as possible leaves $2\lceil R/2 \rceil + 2 - 2G_T(h + A_0)$ bits at the end. This number is even, and a column in which a full adder has been used keeps at least one bit, so it is at least $2$, that is $G_T(h + A_0) \le \lceil R/2 \rceil$. For $t = T$ the inequality $\lceil R/2 \rceil + \delta = N_T \le G_T(h + A_0) + \delta$ forces equality, so exactly $2$ bits remain and the strategy is feasible. Finally $o_t + \cdots + o_T = \lceil R/2 \rceil + \delta - N_{t-1} \ge \lceil R/2 \rceil - G_{t-1}(h + A_0)$, and the right-hand side is the value of this strategy. This proves the lemma.

**Deciding column by column.** Suppose the carries $(I_t)$ received by a column are replaced by $(I_t')$ with $I_t' + \cdots + I_T' \le I_t + \cdots + I_T$ for every $t$. Pair the two sets of carries one by one, counting from the latest arrival. A new bit never arrives later than its partner, and missing bits are read as $0$. A bit that arrives early can wait. A full adder that lacks one bit becomes a half adder, and an adder left with fewer than two bits is dropped and sends one carry less. So a strategy that was feasible for the old carries still gives a feasible one, and none of the tail sums of its outgoing carries increases. By induction from low to high weight, using the strategy of the lemma in every column keeps all tail sums of carries at or below those of any feasible schedule, and if it fails in some column, every schedule fails. The comparison covers all schedules, not only those that proceed greedily column by column.

**Reduction to an integer recursion.** For $n \le d_T$ compression by rows already suffices. Let $n = d_T + e$ with $e \ge 1$. Go through the columns from low to high weight up to the first one that cannot be reduced. A column that can be reduced and has $R > 0$ sends $\lceil R/2 \rceil$ carries in all, which gives the following column by column. On the rising side a column of height $k \ge 2$ sends $k - 2$, with $R = 2k - 5$ for $k \ge 3$. The first column after the highest one sends $n - 2$, with $R = 2n - 5$. Each later column of height $k$ sends $k - 1$, with $R = 2k - 2$. In the first two cases $R$ is odd and one zero bit is inserted; in the third it is even. It is therefore enough to study the process that starts from the heights $1, 2, 4, 5, \ldots, n + 1, n, n - 2, n - 3, \ldots, 1$ and uses as many full adders as possible in every layer: the triangle can be reduced if and only if this process ends with at most $2$ bits in every column.

The column of height $1$ never changes. With $j$ layers left, write the heights of the other columns as $d_j - g_z$, $g_z = 2K_z - K_{z-1} - 1$, starting at $j = T$. A rising column of original height $k \ge 2$ gets $K = d_T + 1 - k$, and the columns after the highest one get $1 - e, 2 - e, \ldots, d_T - 1$ in order; to the left of the column of height $2$ the same value $d_T - 1$ is continued. Substitution gives the starting heights above. Let $p \in \{0, 1\}$ be the parity of $d_j$ and $d_j = 2m + p$, so that $d_{j+1} = 3m + p$. In the layer that takes $j + 1$ layers left to $j$ layers left, column $z$ uses $c_z = \lfloor (3m + p - g_z)/3 \rfloor = m - \lceil (g_z - p)/3 \rceil$ full adders. Its height loses $2c_z$ and gains $c_{z-1}$, and it has the same form again with $K_z$ replaced by

$$
K_z' = K_z - \left\lceil \frac{g_z - p}{3} \right\rceil = \left\lfloor \frac{K_z + K_{z-1} + 1 + p}{3} \right\rfloor .
$$

The column of height $2$ neither receives nor sends carries. Its $K$ always equals $d_j - 1$, and $\lfloor (2(d_{j+1} - 1) + 1 + p)/3 \rfloor = d_j - 1$, which agrees with the recursion when the same constant is continued to the left. Three facts follow from the recursion by induction. The values of $K$ in adjacent columns differ by at most $1$. Along the columns $K$ is first nonincreasing and then nondecreasing. Always $K \le d_j - 1$.

**Odd terms shorten, even terms lengthen.** The columns with $K_z \le 0$ form one block, which has $2e$ columns at the start. Adjacent values differ by at most $1$, so the columns at the two ends of the block have the value $0$ and the columns next to it have the value $1$. The condition $K_z' \le 0$ says $K_z + K_{z-1} \le 1 - p$. For $p = 0$ the left end stays and the right end moves one column to the right. For $p = 1$ the left end moves one column to the right and the right end stays. So every even $d_j$ adds $1$ to the length and every odd $d_j$ takes $1$ away. Once the length is $0$, every column has $K \ge 1$, the recursion preserves this, and the block never returns. At the start the right end is $d_T - 1$ columns away from the top column, and it moves at most $T \le d_T - 2$ columns ($d_0 = 2$ and each term exceeds the one before it by at least $1$), so the whole block stays inside the triangle. The terms $d_j$ occur in the order $j = T - 1, T - 2, \ldots, 0$. Hence the length reaches $0$ within $T$ layers if and only if $M_T \ge 2e$, that is $n \le d_T + \lfloor M_T/2 \rfloor$.

If it reaches $0$, then $1 \le K \le d_0 - 1 = 1$ in every column at the end, and every column has height $2$ (counting the inserted zeros). The top column has $R = 0$ and sends no carry, so the triangle is reduced. If it does not reach $0$, look at the column at the left end of the block at the end. It has $K_z = 0$ and $K_{z-1} = 1$, so its height is $2 - (0 - 1 - 1) = 4$ and the reduction fails. This completes the proof.

**Consequences.** Since $T \le d_T$, we have $\lfloor M_T/2 \rfloor \le \lfloor d_T/2 \rfloor$, that is $d_T + \lfloor M_T/2 \rfloor \le d_{T+1}$. So compression bit by bit saves at most one layer over compression by rows, and $n = d_j + 1$ saves a layer if and only if $M_j \ge 2$. Computing $M_{T+1} = \max(0, M_T + \sigma_T)$ term by term, for $3 \le n \le 2000$ a layer is saved only at $n = 20, 29, 43, 95, 212, 317, 475, 1067$, each of the form $d_j + 1$. This is not so in general. The first $T$ with $M_T \ge 4$ is $T = 32$, where $M_{32} = 4$ and $d_{32} = 699\,913$, so both $n = 699\,914$ and $n = 699\,915$ need only $32$ layers where rows need $33$. The latter is the smallest case not of the form $d_j + 1$.

A layer is saved for infinitely many $n$ if and only if $d_j \equiv 1 \pmod 4$ infinitely often. Modulo $4$, $d_j = 4q + 1$ gives the odd term $d_{j+1} = 6q + 1$, and $d_j = 4q + 3$ gives the even term $d_{j+1} = 6q + 4$, so the condition says that two adjacent terms are both odd. Each such pair produces some $M_T \ge 2$. Conversely, suppose that from some term on no two adjacent terms are odd. Then two adjacent even terms occur infinitely often. Otherwise the parities would eventually alternate, and some $d_i < d_{i+2}$ would have the same parities from there on. But the first $k$ parities determine the starting term modulo $2^k$ (for $d_j = 2m + p$ we have $d_{j+1} = 3m + p$, so the value of $d_{j+1}$ modulo $2^{k-1}$ and $p$ fix $m$ modulo $2^{k-1}$; use induction on $k$), so these two terms would be congruent modulo every power of $2$, a contradiction. Every odd term is followed by an even one, and each additional even term lowers $M_T$ by another $1$ (or leaves it at $0$). So $M_T$ eventually drops to $0$ and never exceeds $1$ afterwards. The same argument shows that the parity sequence is not eventually periodic (`manual derivation`): if it had period $P$ from the term $d_i$ on, then $d_i$ and $d_{i+P}$ would have the same parities from there on and so be congruent modulo every power of $2$, contradicting $d_i < d_{i+P}$. So if the condition fails, the parity sequence from some term on has no two adjacent odd terms and yet is not eventually periodic. Whether the sequence $2, 3, 4, 6, 9, \ldots$ satisfies the condition is still not decided here. Two programs that share no code computed the terms in exact integer arithmetic, and both found that exactly $74\,975$ indices $j$ with $0 \le j \le 300\,000$ have $d_j \equiv 1 \pmod 4$, and that consecutive ones differ by at most $56$; this is only a computation over a finite range.
