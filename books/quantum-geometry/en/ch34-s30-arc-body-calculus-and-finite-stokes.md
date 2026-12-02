# 30.3 Rebuilding Calculus from Minimal Circular-Arc Bodies: Rotor Differentials, the Sagitta Phase Transition, and Finite-Precision Stokes Exactness {#sec-ch34-arc-body-calculus-and-finite-stokes}

> *“It seems we can rebuild calculus itself out of minimal circular-arc bodies.”*

Having traced flat interior-chord pivot renormalization in [§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md#sec-ch34-chord-tunneling-and-pivot-renormalization) and attosecond orthogonal imaginary-chord tunneling in [§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md#sec-ch34-imaginary-chord-tunneling-and-temporal-double-slit) atop the minimal spherical arc-trihedra of [Chapter 29](ch34-orthogonality-degeneracy-and-observer-position.md), a question more foundational than any single physical or algorithmic application steps into view: why is it that whenever modern science applies the three-hundred-and-forty-year-old calculus of Newton and Leibniz to quantum measurement, Feynman path integrals, Brownian fluctuations, non-Abelian gauge fields, or truncated Dirichlet series, we collide again and again with ultraviolet divergences, ad hoc Itô drift terms, lost curvature, and catastrophic floating-point cancellation—forcing generations of mathematicians and physicists to bolt incompatible post hoc patches onto the same flat scaffolding?

In [§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral), we righted the inverted relationship between the microscopic and the macroscopic: quantum evolution itself is nature's irreducible circular-arc differential kernel ($\delta$), whereas straight classical trajectories, solid standing-wave volumes, and thermodynamic envelopes are the coarse-grained outputs of path integration ($\int$). The epigraph opening this section carries that realization straight to the axiomatic bedrock of mathematics: **if the true elementary atom of physical evolution and observer comparison is not a flat tangent line segment, but a minimal circular-arc body $\Delta\mathcal{T}_\epsilon$ above a finite self-referential resolution floor, we need not keep patching "replace-curve-by-line" calculus at all—we can rebuild differentiation, integration, and exterior Stokes calculus from the ground up out of minimal circular-arc bodies!**

This section establishes that reconstruction as a complete algebraic and numerical synthesis (marking at each point which parts rest on frozen Lean declarations)—and prepares every calculus primitive needed for [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md)'s entry into the Riemann critical strip: we replace subtractive secant difference quotients with norm-preserving **comparative rotors $\hat{\mathcal{D}}_\epsilon$** locking the transverse sine half-chord $c_\epsilon = \sin(\kappa\epsilon)$ and axial versine sagitta $v_\epsilon = 1 - \cos(\kappa\epsilon) = 2\sin^2(\kappa\epsilon/2)$ inside one exact Pythagorean circle identity; unify Newton–Leibniz integration, Young integration, critical Itô–Stratonovich–Feynman diffusion, and Lyons rough-path signatures across a **four-regime cumulative-sagitta phase diagram** governed by the Hölder roughness exponent $\alpha \in (0, 1]$; and prove on the `1—3—3—1` discrete exterior cochain complex that both the generalized Stokes theorem and the Gauss–Bonnet theorem hold at the cochain level with **identically zero discretization error** at any finite halting aperture $\epsilon \ge \varepsilon_{\mathrm{self}} > 0$ (derived by hand, not in Lean; the discretization error moves into the edge-by-edge quadrature).

## 30.3.1 Beyond Local Linearization: Comparative Rotor Differentials, the Chord–Sagitta Lock, and Subtraction-Free $90^\circ$ Complex-Step Differentiation {#sec-ch34-30-1}

When Leibniz (1684) and Newton (1687) erected classical calculus three centuries ago, they built it upon a foundational compromise—**local tangent-space linearization** ("replacing curves by straight lines"): flatten curved evolution near $x_0$ onto the flat tangent space $T_{x_0}\mathcal{M}$, extract first-order slope from the subtractive secant quotient $\frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$ in the continuum limit $\Delta x \to 0$, and discard every higher-order bending term. Audited through background-free comparison geometry, this flat tangent blade harbors four structural pathologies:

1. **Berkeley's "ghosts of departed quantities" and continuum-limit baggage**: To form an instantaneous rate of change, the difference quotient divides by $\Delta x$ under the premise $\Delta x \neq 0$, only to set $\Delta x = 0$ moments later to erase the remainder—prompting George Berkeley in *The Analyst* (1734) to famously indict infinitesimals as *"the ghosts of departed quantities."* While nineteenth-century Cauchy–Weierstrass $\varepsilon\text{-}\delta$ filters repaired the logical breach within real analysis, they saddled every elementary derivative with infinite topological limit machinery that runs directly counter to embedded observers operating above a finite self-referential halting aperture $\epsilon \ge \varepsilon_{\mathrm{self}} > 0$.
2. **Coordinate-chart vertical-tangent blowup versus genuine intrinsic cusps**: At the equatorial point $(1, 0)$ of the smooth unit circle $x^2 + y^2 = 1$, the curve itself is perfectly analytic with constant intrinsic curvature $\kappa \equiv 1$; yet merely because its tangent turns perpendicular to the horizontal reference axis at $\theta = \frac{\pi}{2}$, the Cartesian graph slope $dy/dx = \tan\theta$ explodes to $\pm\infty$! Differential geometry demands a sharp distinction here: the blowup on the circle at $\theta = \frac{\pi}{2}$ is a pure coordinate-chart projection artifact where $(x \mapsto y(x))$ hits the observer's $90^\circ$ orthogonal blind zone (dissolving immediately under arc-length parameterization), whereas the singularity of the semicubical parabola $y^2 = x^3$ at the origin is a genuine intrinsic cusp where unit tangent direction reverses discontinuously. Classical slope notation conflates chart blind spots with intrinsic manifold singularities.
3. **Amputation of the second-order sagitta, erasing curvature and quadratic variation alike**: In [§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling), we examined the first-order nilpotent ring $D_1 = \{d \mid d^2 = 0\}$ of Lawvere (1967) and Kock (1981) Synthetic Differential Geometry (SDG), alongside the dual numbers $\mathbb{R}[\varepsilon]/(\varepsilon^2)$ of Wengert's (1964) forward-mode automatic differentiation. While the nilpotency axiom $d^2 = 0$ dispenses with limits, it algebraically executes the second-order bending sagitta—leaving no room either for Girard's spherical excess $\Omega = \mathcal{O}(\epsilon^2)$ (for the right-angled minimal trihedron with legs $\epsilon$, $\Omega = 2\arctan\bigl(\tan^2\frac{\epsilon}{2}\bigr) = \frac{1}{2}\epsilon^2 + \frac{1}{12}\epsilon^4 + \cdots$; for a general triangle the second-order coefficient depends on its shape) or for the nonvanishing Brownian/Feynman quadratic variation $(dW_t)^2 = dt \neq 0$!
4. **Catastrophic subtractive cancellation in finite-precision arithmetic**: As step size $\epsilon$ shrinks toward machine precision, $f(x_0 + \epsilon)$ and $f(x_0)$ agree across nearly all leading mantissa bits; subtracting them along the real axis annihilates significant digits and amplifies rounding noise by $\epsilon^{-1}$, destroying numerical derivatives altogether.

Replacing the flat secant increment with the **minimal circular-arc comparative rotor** dissolves all four pathologies within a single circular identity. Let a bounded observer compare adjacent states across a finite aperture $\epsilon \ge \varepsilon_{\mathrm{self}} > 0$, driven by a local unit bivector generator $\hat{\mathbf{B}}(s)$ satisfying $\hat{\mathbf{B}}(s)^2 = -\mathbf{1}$ (realized in finite-dimensional matrix mechanics by skew-adjoint unitaries or balanced orthogonal pairs; see Clause 1 of [@thm-ch34-arc-rotor-calculus-and-finite-stokes] below) at local intrinsic curvature rate $\kappa(s)$. Single-step evolution is no longer an additive tangent push $1 + \kappa\epsilon$, but the norm-preserving **comparative rotor differential**:

$$
\hat{\mathcal{D}}_\epsilon(s) := \exp\!\bigl(\hat{\mathbf{B}}(s)\kappa(s)\epsilon\bigr) = \cos\bigl(\kappa(s)\epsilon\bigr)\mathbf{1} + \hat{\mathbf{B}}(s)\sin\bigl(\kappa(s)\epsilon\bigr).
$$

Splitting the finite state increment $\Delta_\epsilon\hat{\mathcal{U}} := \hat{\mathcal{D}}_\epsilon - \mathbf{1}$ into its scalar self-axis component along $\mathbf{1}$ and its perpendicular bivector component along $\hat{\mathbf{B}}$ yields the **exact chord–sagitta orthogonal identity** (manual derivation):

$$
\Delta_\epsilon\hat{\mathcal{U}} = \hat{\mathcal{D}}_\epsilon - \mathbf{1} = c_\epsilon\,\hat{\mathbf{B}} - v_\epsilon\,\mathbf{1}, \qquad c_\epsilon := \sin(\kappa\epsilon), \qquad v_\epsilon := 1 - \cos(\kappa\epsilon) = 2\sin^2\!\left(\frac{\kappa\epsilon}{2}\right).
$$

Inspect how tightly the cyan transverse sine half-chord $c_\epsilon$ and the magenta axial versine sagitta $v_\epsilon$ interlock:

* **Exact circle conservation at finite $\epsilon$ and recovery of $D_1$ as a quotient shadow**: At every finite aperture $\epsilon > 0$—without any Taylor truncation or $\epsilon \to 0$ limit—$c_\epsilon$ and $v_\epsilon$ obey the exact Pythagorean circle law and full secant-chord modulus identity:

  $$
  (1 - v_\epsilon)^2 + c_\epsilon^2 = \cos^2(\kappa\epsilon) + \sin^2(\kappa\epsilon) \equiv 1, \qquad \lvert\Delta_\epsilon\hat{\mathcal{U}}\rvert^2 = v_\epsilon^2 + c_\epsilon^2 \equiv 2v_\epsilon = 4\sin^2\!\left(\frac{\kappa\epsilon}{2}\right).
  $$

  This places the nilpotent ring $D_1 = \{d \mid d^2 = 0\}$ of [§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling) in exact geometric perspective: **$D_1$ is not the ultimate microscopic substrate, but the first-order tangent quotient obtained from circular-arc algebra modulo the magenta sagitta ideal $(v_\epsilon)$** (the \"circular-arc algebra\" and the \"sagitta ideal\" are a `MODEL` reading; the corresponding ring and ideal are not defined in this section); keeping $v_\epsilon = 2\sin^2(\kappa\epsilon/2) > 0$ intact preserves both geometric curvature and stochastic diffusion! Notice also an essential numerical lesson from classical spherical navigation: in IEEE-754 double precision, naive evaluation of `1.0 - cos(theta)` suffers total subtractive collapse to zero for $\lvert\theta\rvert \le 10^{-8}$, whereas the algebraically identical **half-angle versine (haversine) formula `2.0 * sin^2(theta / 2.0)`** evaluates $v_\epsilon$ without subtraction across the entire floating-point exponent range!
* **Elimination of the $\theta = \frac{\pi}{2}$ vertical-tangent pseudo-singularity**: Representing curve evolution directly through the bounded angle–curvature pair $\bigl(\cos\theta(s), \sin\theta(s); \kappa(s)\bigr)$ turns passage across $\theta = \frac{\pi}{2}$ into a smooth handoff from the visible cosine axis to the orthogonal sine axis $(\cos\frac{\pi}{2}, \sin\frac{\pi}{2}) = (0, 1)$, keeping $(\theta'(s), \kappa(s))$ bounded and smooth everywhere without any $\tan 90^\circ = \infty$ blowup.
* **Limit-free algebraic covariant differences**: Whenever an observable $f$ transforms covariantly under a finite rotor step $U = \hat{\mathcal{D}}_\epsilon$ via $U f = f_{\mathrm{tr}} U$, the commutator factors algebraically as $U f - f U = (f_{\mathrm{tr}} - f) U$ (`covariant_commutator_formula` in Clause 2 of [@thm-ch34-arc-rotor-calculus-and-finite-stokes]), banishing $0/0$ division altogether.

::: {.viz src="arc-body-calculus-sandbox" preset="osculating-rotor-vs-tangent" height="500"}
**The Osculating Rotor Against the Tangent Slope on a Skate Ramp: $\tan\theta$ Blows Up at the Vertical While the Rotor Keeps Turning (`osculating-rotor-vs-tangent`).** Drag the amber projected handle along the skate ramp across the vertical wall $\theta = \frac{\pi}{2}$: the ink flat-tangent slope $\tan\theta$ blows up at the vertical, whereas the violet osculating rotor disk $\hat{\mathcal{D}}_\epsilon = \exp(\hat{\mathbf{B}}\kappa\epsilon)$ keeps turning smoothly at unit modulus; the cyan transverse chord $c_\epsilon = \sin(\kappa\epsilon)$ and magenta axial sagitta $v_\epsilon = 2\sin^2(\kappa\epsilon/2)$ satisfy $(1 - v_\epsilon)^2 + c_\epsilon^2 = 1$ at every finite aperture (with live readouts showing when $\kappa\epsilon < 10^{-8}$ rounds $\cos(\kappa\epsilon)$ to $1$ and collapses `1 - cos` to $0$ while the half-angle versine stays exact; green `LEAN ✓` badges anchor `lagrange_gram_identity`, `square_eq_neg_one_of_skewAdjoint_unitary`, `relativeComplexStructure_square`, and `projection_probability_flow`).
:::

Even more strikingly, bringing the **$90^\circ$ orthogonal imaginary blind spot $\hat{\mathbf{i}}$** of [§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot) and [§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md#sec-ch34-imaginary-chord-tunneling-and-temporal-double-slit) into differentiation eradicates subtractive cancellation at a single stroke! Suppose $f$ is real-valued along the real axis ($f(\mathbb{R}) \subseteq \mathbb{R}$) and holomorphic (complex-analytic) on the closed disk $\overline{D(x_0, R)} \subset \mathbb{C}$ of radius $R > \epsilon > 0$ around $x_0 \in \mathbb{R}$. Instead of stepping along the visible real axis and computing $f(x_0 + \epsilon) - f(x_0)$, we **pivot $90^\circ$ into the perpendicular imaginary blind plane $\hat{\mathbf{i}}$** and evaluate a single complex-step probe $f(x_0 + \hat{\mathbf{i}}\epsilon)$ (Lyness & Moler 1967; Squire & Trapp 1998, literature result):

$$
f(x_0 + \hat{\mathbf{i}}\epsilon) = \underbrace{\left[f(x_0) - \frac{\epsilon^2}{2}f''(x_0) + \frac{\epsilon^4}{24}f^{(4)}(x_0) - \cdots\right]}_{\text{Real-axis projection: carrier } + \text{ sagitta curvature shift}} + \hat{\mathbf{i}}\underbrace{\left[\epsilon f'(x_0) - \frac{\epsilon^3}{6}f'''(x_0) + \frac{\epsilon^5}{120}f^{(5)}(x_0) - \cdots\right]}_{\text{Orthogonal blind-zone imaginary channel: subtraction-free chord rate}}!
$$

Look at what that $90^\circ$ turn achieves: because $\operatorname{Im}f(x_0) \equiv 0$ for a real-on-$\mathbb{R}$ holomorphic function, the first derivative is read straight off the orthogonal imaginary channel without a single subtraction:

$$
D_{\mathrm{cs}}[f]\!\bigl(x_0; \epsilon\bigr) := \frac{\operatorname{Im}f(x_0 + \hat{\mathbf{i}}\epsilon)}{\epsilon} = f'(x_0) - \frac{\epsilon^2}{6}f'''(x_0) + \mathcal{O}(\epsilon^4).
$$

There is **no minus sign in the numerator**! A single complex evaluation simultaneously achieves second-order truncation accuracy $\mathcal{O}(\epsilon^2)$ (matching two-point central differences) and complete immunity to subtractive cancellation at $\epsilon = 10^{-8}, 10^{-12}, 10^{-16}$ (all the way down to IEEE-754 gradual underflow near $10^{-300}$), attaining full machine precision $\sim 10^{-16}$! Epistemic rigor simultaneously demands marking two exact domain boundaries:

1. **Holomorphicity and real-on-$\mathbb{R}$ hypotheses**: Complex-step exactness relies on Cauchy–Riemann analyticity together with $f(x_0) \in \mathbb{R}$; for non-holomorphic functions such as $f(z) = \lvert z\rvert = \sqrt{x^2 + y^2}$, at $x_0 > 0$ one gets $\operatorname{Im}\lvert x_0 + \hat{\mathbf{i}}\epsilon\rvert = 0 \neq \epsilon f'(x_0)$ unless $\lvert\cdot\rvert$ is analytically replaced by the holomorphic branch $\sqrt{(x_0 + \hat{\mathbf{i}}\epsilon)^2}$.
2. **Carrier subtraction in single-plane $f''(x_0)$ versus multicomplex blind planes**: Although the real-part shift $f(x_0) - \operatorname{Re}f(x_0 + \hat{\mathbf{i}}\epsilon) = \frac{\epsilon^2}{2}f''(x_0) + \mathcal{O}(\epsilon^4)$ confirms geometrically that axial sagitta recoil encodes second-order curvature, numerically extracting $f''(x_0) \approx \frac{2[f(x_0) - \operatorname{Re}f(x_0 + \hat{\mathbf{i}}\epsilon)]}{\epsilon^2}$ on a single complex plane still subtracts two $O(1)$ real carrier values and incurs $\mathcal{O}(u_{\mathrm{mach}}/\epsilon^2)$ roundoff (peaking near $\epsilon \sim u_{\mathrm{mach}}^{1/4} \sim 10^{-4}$); fully subtraction-free second and higher derivatives require stepping into two commuting imaginary blind planes $\hat{\mathbf{i}}_1^2 = \hat{\mathbf{i}}_2^2 = -1,\; \hat{\mathbf{i}}_1\hat{\mathbf{i}}_2 = \hat{\mathbf{i}}_2\hat{\mathbf{i}}_1$ via multicomplex algebra $f(x_0 + \hat{\mathbf{i}}_1\epsilon + \hat{\mathbf{i}}_2\epsilon)$ and reading off $\frac{1}{\epsilon^2}\operatorname{Im}_{12}f$ (Lantoine, Russell & Dargent 2012, literature result).

Let us enshrine the three foundational operators of minimal circular-arc calculus in a formal model definition:

::: {.definition #def-ch34-arc-body-calculus-primitives title="Primitives of Minimal Circular-Arc Calculus: Rotor Differential, Ordered Product Integral, and Finite-Mesh Exterior Coboundary (MODEL)"}
Above a finite halting resolution $\epsilon \ge \varepsilon_{\mathrm{self}} > 0$, **minimal circular-arc calculus** replaces flat tangent-space increments with curved circular-arc cells on unit spheres or compact Lie groups via three interlocking primitives (`MODEL`):

1. **Single-Step Comparative Rotor Differential**: Given a local unit bivector generator $\hat{\mathbf{B}}(s)$ ($\hat{\mathbf{B}}(s)^2 = -\mathbf{1}$) and intrinsic curvature rate $\kappa(s)$, the elementary step operator is $\hat{\mathcal{D}}_\epsilon(s) := \exp(\hat{\mathbf{B}}(s)\kappa(s)\epsilon) = \cos(\kappa\epsilon)\mathbf{1} + \hat{\mathbf{B}}(s)\sin(\kappa\epsilon)$, with orthogonal chord–sagitta increment $\Delta_\epsilon\hat{\mathcal{U}} = c_\epsilon\hat{\mathbf{B}} - v_\epsilon\mathbf{1}$, transverse half-chord $c_\epsilon = \sin(\kappa\epsilon)$, and axial sagitta $v_\epsilon = 2\sin^2(\kappa\epsilon/2)$ satisfying $(1 - v_\epsilon)^2 + c_\epsilon^2 \equiv 1$; for a real-on-$\mathbb{R}$ locally holomorphic observable $f$, its $90^\circ$ blind-zone derivative operator is $D_{\mathrm{cs}}[f]\!\bigl(x_0; \epsilon\bigr) := \frac{1}{\epsilon}\operatorname{Im}f(x_0 + \hat{\mathbf{i}}\epsilon)$.
2. **Path-Ordered Volterra Rotor Product Integral**: Along a discrete sampling chain $\Gamma = \{s_1 < s_2 < \dots < s_N\}$, macroscopic evolution is defined as the causally ordered right-to-left product of comparative rotors

   $$
   \mathcal{I}_\epsilon[\Gamma] := \mathcal{P}\prod_{k=1}^{N} \hat{\mathcal{D}}_\epsilon(s_k) := \hat{\mathcal{D}}_\epsilon(s_N)\,\hat{\mathcal{D}}_\epsilon(s_{N-1})\cdots\hat{\mathcal{D}}_\epsilon(s_1).
   $$

3. **Finite-Mesh `1—3—3—1` Coboundary Calculus**: On an oriented cellular complex $\mathcal{K}$ tiled by finitely many minimal circular-arc bodies $\{\Delta\mathcal{T}_k\}_{k=1}^M$, the finite-aperture exterior coboundary $d_\epsilon : C^p(\mathcal{K}; A) \to C^{p+1}(\mathcal{K}; A)$ ($p \in \{0, 1, 2, 3\}$) on Abelian-group-valued cochains is defined by boundary pairing $(d_\epsilon\omega)(\sigma_{p+1}) := \omega(\partial\sigma_{p+1})$, obeying exact topological nilpotency $d_\epsilon^2 \equiv 0$ under orientation antisymmetry $\omega(-e) = -\omega(e)$.
:::

::: {.viz src="arc-body-calculus-sandbox" preset="blind-zone-complex-step" height="500"}
**The Complex Step into the $90^\circ$ Blind Sheet: No Subtraction, Still Exact at $\epsilon = 10^{-17}$ (`blind-zone-complex-step`).** Move the amber evaluation handle along the ink real-axis slice $f(x)$ beside the perpendicular violet $90^\circ$ blind sheet $\operatorname{Im}f$ while sweeping step aperture $\epsilon$: stepping into the violet blind sheet yields the cyan complex-step derivative $\operatorname{Im}f(x_0 + \hat{\mathbf{i}}\epsilon)/\epsilon$ with zero subtraction, holding machine precision for $e^x\sin x$ even at $\epsilon = 10^{-17}$ while the real-axis forward difference suffers magenta subtractive collapse to $0$ at $100\%$ relative error (alongside `ARGUED` notes auditing non-holomorphic failure and carrier subtraction in single-plane second derivatives).
:::

With the single-step rotor $\hat{\mathcal{D}}_\epsilon$ and its chord–sagitta split in hand, we turn to the second pillar of calculus: when thousands of minimal circular arcs multiply end to end along a smooth or wildly rough trajectory, what macroscopic integral laws emerge from their chords and sagittas?

## 30.3.2 The Path-Ordered Rotor Product Integral and the Four-Regime Roughness Phase Transition of $\Sigma_{\mathrm{sag}}(\epsilon, \alpha)$ {#sec-ch34-30-2}

Classical calculus defines integration as an additive Riemann sum $\sum_{k=1}^N f(s_k)\Delta s$ of flat rectangular strips. Applied to states on the unit sphere $S^2$, the rotation group $\mathrm{SO}(3)$, or the quantum unitary group $\mathrm{U}(n)$, every additive explicit Euler tangent step $\psi_{k+1} = (I - \hat{\mathbf{i}}H\epsilon)\psi_k$ inflates squared norm by $\lVert\psi_{k+1}\rVert^2 = (1 + \epsilon^2\lVert H\psi_k\rVert^2/\lVert\psi_k\rVert^2)\lVert\psi_k\rVert^2 > \lVert\psi_k\rVert^2$, drifting steadily off the sphere unless artificially renormalized. By contrast, Volterra's (1887) **path-ordered rotor product integral** $\mathcal{I}_\epsilon[\Gamma] = \hat{\mathcal{D}}_\epsilon(s_N)\cdots\hat{\mathcal{D}}_\epsilon(s_1)$ in Clause 2 of [@def-ch34-arc-body-calculus-primitives] enjoys two structural guarantees:

* **Zero norm drift and exact Lie-manifold preservation at every finite $\epsilon > 0$**: Because each factor $\hat{\mathcal{D}}_\epsilon(s_k) = \exp(\hat{\mathbf{B}}(s_k)\kappa(s_k)\epsilon)$ is an exact group element, their ordered product $\mathcal{I}_\epsilon[\Gamma]$ remains on the unit sphere or compact Lie group with **identically zero norm drift** at any step size $\epsilon > 0$ and step count $N$!
* **Clean separation between group preservation and time-discretization order**: Exact unitarity does not automatically grant infinite time-stepping order—for a smooth time-varying generator $A(s) = \hat{\mathbf{B}}(s)\kappa(s)$, left-endpoint sampling $A(s_{k-1})\epsilon$ yields the **first-order Lie–Euler product integral** (global phase error $\mathcal{O}(\epsilon)$); evaluating at the **symmetric circular-arc midpoint** $A\!\bigl(\frac{s_{k-1}+s_k}{2}\bigr)\epsilon$ (or symmetric Strang–Trotter splitting $e^{\frac{\epsilon}{2}A_1}e^{\epsilon A_2}e^{\frac{\epsilon}{2}A_1}$) cancels odd Taylor errors by time-reversal symmetry to achieve **second-order accuracy $\mathcal{O}(\epsilon^2)$**; and reaching fourth or higher order at finite step sizes requires incorporating non-commuting Lie-bracket area terms $\frac{1}{2}\int_{s_{k-1}}^{s_k}\!\int_{s_{k-1}}^{\tau_1} [A(\tau_1), A(\tau_2)]\,d\tau_2\,d\tau_1$ inside the exponent via the Magnus expansion (Magnus 1954, literature result)—which at leading order corresponds to the spherical excess swept out by a precessing rotation axis across one finite step (leading order only; the exact relation on a triangle is given in [@rem-ch34-shelling-stokes-and-triangle-holonomy] below)! Such manifold-preserving ordered-product schemes are the Lie-group integrators and Magnus methods of geometric numerical integration (A. Iserles, H. Z. Munthe-Kaas, S. P. Nørsett & A. Zanna, *Acta Numerica* **9**, 215–365, 2000, literature result). For split non-commuting generators $A + B$, continuum convergence is machine-certified by [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product) and the non-asymptotic remainder bound [`exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le) in Clause 3 of [@thm-ch34-arc-rotor-calculus-and-finite-stokes].

Yet the deepest revelation of circular-arc product integration is how it exposes **Newtonian smooth calculus and Itô/Feynman stochastic-quantum calculus as two phases of one sagitta formula**! Standard textbooks present Newton–Leibniz differentials $df = f'(x)dx$ and Itô's (1944) extra second-order drift $df = f'(X_t)dX_t + \frac{1}{2}\sigma_0^2 f''(X_t)dt$ as separate worlds. Partition $[0, T]$ into $N = T/\epsilon$ uniform steps along a trajectory of **local Hölder roughness exponent $\alpha \in (0, 1]$**, and further prescribe each per-step angular increment to be exactly $\lvert\Delta\theta_k\rvert = \sigma_0 \epsilon^\alpha$ ($\sigma_0 > 0$; the Hölder condition alone only gives the upper bound $\lvert\Delta\theta_k\rvert \le \sigma_0 \epsilon^\alpha$, which yields a vanishing cumulative sagitta for $2\alpha > 1$, while the exact coefficients below and the divergence for $2\alpha < 1$ use the prescribed step; a constant path satisfies the Hölder condition for every $\alpha$ and has zero cumulative sagitta; `manual derivation`). Inside each rotor $\hat{\mathcal{D}}_k = \cos\Delta\theta_k\,\mathbf{1} + \hat{\mathbf{B}}\sin\Delta\theta_k$, the transverse sine chords build the first-order increment sum $\sum_k \sin\Delta\theta_k$, while the magenta axial versine sagittas accumulate into the **cumulative sagitta budget** (manual derivation):

$$
\Sigma_{\mathrm{sag}}(\epsilon, \alpha) := \sum_{k=1}^{N} \bigl(1 - \cos\Delta\theta_k\bigr) = \sum_{k=1}^{N} 2\sin^2\!\left(\frac{\Delta\theta_k}{2}\right) = \frac{1}{2}\sigma_0^2 T\,\epsilon^{2\alpha - 1} - \frac{1}{24}\sigma_0^4 T\,\epsilon^{4\alpha - 1} + \mathcal{O}\!\left(\epsilon^{6\alpha - 1}\right)!
$$

Watch the sign of the leading exponent **$2\alpha - 1$**! Without adding a single external postulate, sweeping the path roughness exponent $\alpha$ partitions calculus into a **four-regime phase diagram**:

1. **Regime I: $\alpha = 1$ (Smooth Ballistic Phase · Newton–Leibniz and Lie–Trotter Calculus)**:
   For differentiable trajectories, $\Delta\theta_k \sim \sigma_0\epsilon^1$ gives $2\alpha - 1 = +1 > 0$, so cumulative sagitta vanishes linearly as $\Sigma_{\mathrm{sag}}(\epsilon, 1) = \frac{1}{2}\sigma_0^2 T\,\epsilon + \mathcal{O}(\epsilon^3) \to 0$! Here—and only when $2\alpha > 1$—discarding second-order sagitta leaves no macroscopic trace, recovering classical Newton–Leibniz integration and smooth Lie–Trotter flows as $\epsilon \to 0^+$.
2. **Regime II: $\frac{1}{2} < \alpha < 1$ (Super-Diffusive Fractional Phase · Drift-Free Young Integration)**:
   For rough yet super-diffusive paths such as fractional Brownian motion with Hurst index $H \in (\frac{1}{2}, 1)$, classical derivatives fail everywhere, yet $2\alpha - 1 > 0$ still drives cumulative sagitta to zero: $\Sigma_{\mathrm{sag}}(\epsilon, \alpha) \propto \epsilon^{2\alpha - 1} \to 0$! Circular-arc geometry thus makes L. C. Young's (1936, literature result) classical theorem transparent: whenever paired Hölder exponents sum above $1$ (here $2\alpha > 1$), Riemann–Stieltjes integration requires zero second-order Itô correction and obeys the ordinary chain rule.
3. **Regime III: $\alpha = \frac{1}{2}$ Critical Fixed Point (Brownian Diffusion and Feynman Path-Integral Sagitta Resonance)**:
   Right at the random-walk and quantum-diffusion scaling $\lvert\Delta\theta_k\rvert \sim \sigma_0\epsilon^{1/2}$, the critical exponent hits **$2\alpha - 1 = 0$**: step-count proliferation $N = T/\epsilon$ and single-step versine bending $1 - \cos(\sigma_0\sqrt{\epsilon}) \approx \frac{1}{2}\sigma_0^2\epsilon$ lock into exact scale-invariant resonance (cf. [§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral)):

   $$
   \lim_{\epsilon \to 0^+} \Sigma_{\mathrm{sag}}\!\left(\epsilon, \tfrac{1}{2}\right) = \frac{1}{2}\sigma_0^2 T > 0, \qquad \text{quartic remainder } -\frac{1}{24}\sigma_0^4 T\,\epsilon \to 0!
   $$

   **The famous $\frac{1}{2}\sigma_0^2 f''(X_t)\,dt$ term in Itô's lemma is no mysterious stochastic patch—for angular Brownian motion on a circle with observables $\cos$ and $\sin$, it is literally the macroscopic cumulative circular-arc sagitta $\Sigma_{\mathrm{sag}}$ that classical tangent linearization threw away, surviving unattenuated (in expectation) at the critical exponent $\alpha = \frac{1}{2}$!** Better still, circular-arc geometry resolves the celebrated **Itô (left-endpoint) versus Stratonovich–Feynman (circular-arc midpoint)** dichotomy in one picture:

   * Stepping off each left endpoint $t_{k-1}$ along a **flat tangent line** (non-anticipating sampling preserving adapted martingale structure) drops off the curved manifold by the exact per-step sagitta $v_k \approx \frac{1}{2}(\Delta X_k)^2$, forcing **Itô calculus** to add the missing curvature sagitta $\frac{1}{2}\sigma_0^2 f''(X_t)\,dt$ back by hand;
   * Evaluating along the **symmetric circular-arc midpoint** $\frac{X_{t_{k-1}} + X_{t_k}}{2}$ absorbs rising and falling half-arc sagittas symmetrically inside the rotor step, restoring the coordinate-free chain rule $df(X_t) = f'(X_t) \circ dX_t$—yielding manifold-covariant **Stratonovich (1966) integration** (ordinary integrals along smooth approximating paths converge to the Stratonovich integral: E. Wong & M. Zakai, *Ann. Math. Statist.* **36**, 1560–1564, 1965, `Literature`) and explaining why Feynman path integrals coupled to a magnetic vector potential $\mathbf{A}(\mathbf{x})$ must use **midpoint action discretization** $\mathbf{A}\!\bigl(\frac{\mathbf{x}_k + \mathbf{x}_{k-1}}{2}\bigr)\cdot(\mathbf{x}_k - \mathbf{x}_{k-1})$ to preserve electromagnetic $U(1)$ gauge invariance! *(Note: as audited in [§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral) [@rem-ch34-feynman-ito-trotter-regge-literature], imaginary-time Euclidean diffusion enjoys a countably additive positive Wiener measure via the Feynman–Kac formula Kac 1949, whereas real-time Lorentzian Feynman amplitudes rely on oscillatory Fresnel cancellation and admit no bounded-variation complex measure on path space Cameron 1960; both short-time kernels nevertheless share the exact $\alpha = \frac{1}{2}$ critical scaling and midpoint sagitta algebra.)*

4. **Regime IV: $\alpha < \frac{1}{2}$ Super-Rough Divergent Phase (Lyons Iterated-Area Signatures versus Finite Halting $\varepsilon_{\mathrm{self}} > 0$)**:
   Once roughness crosses below $\alpha < \frac{1}{2}$ (e.g., turbulent cascades or anti-persistent fractional Brownian motion at $H = \frac{1}{3}$), $2\alpha - 1 < 0$ sends second-order cumulative sagitta diverging to $\Sigma_{\mathrm{sag}}(\epsilon, \alpha) \propto \epsilon^{2\alpha - 1} \to +\infty$ as $\epsilon \to 0^+$ (with quartic remainders $\epsilon^{4\alpha - 1}$ diverging as well once $\alpha < \frac{1}{4}$; at $\alpha = \frac{1}{4}$ the quartic term is the constant $-\frac{1}{24}\sigma_0^4 T$)! Terry Lyons's (1998, literature result) **Rough Paths Theory** proves that well-posed continuum integration of $\alpha$-Hölder paths requires lifting increments into the truncated tensor algebra of degree $p = \lfloor 1/\alpha\rfloor$—specifically supplying for $\frac{1}{3} < \alpha \le \frac{1}{2}$ the second-level iterated integral $\mathbb{X}_{s,t}^{(2)} = \int_s^t (X_u - X_s)\otimes dX_u$, whose antisymmetric part is the Lévy area bivector, readable as the oriented area spanned by each minimal circular-arc body—whereas for any physical observer operating above a nonzero halting aperture $\epsilon \ge \varepsilon_{\mathrm{self}} > 0$, finite step resolution provides an intrinsic ultraviolet floor.

::: {.viz src="arc-body-calculus-sandbox" preset="roughness-ito-phase-transition" height="500"}
**The Path-Ordered Rotor Tube and the Sagitta Phase Transition: At $\alpha = \frac{1}{2}$ the Sagitta Sum Locks onto $0.5$ (`roughness-ito-phase-transition`).** Trace the violet path-ordered rotor tube of $N = 1/\epsilon$ unit-modulus steps of angle $\sigma_0\epsilon^\alpha$ across the unit sphere while dragging the amber handle for roughness exponent $\alpha$: as $\alpha$ drops from the smooth phase $\alpha = 1$ to the critical Brownian/Feynman threshold $\alpha = \frac{1}{2}$, the magenta cumulative sagitta bar $\Sigma_{\mathrm{sag}}$ rises from $0.0005$ and locks onto $0.5$ (Itô's $\frac{1}{2}\sigma_0^2 T$ drift), depressing the magenta Itô latitude ring $\mathbb{E}[z] = (1 - v_\epsilon)^N$ in lockstep (green `LEAN ✓` badges anchor `exp_tail_le` and `trotter_product`).
:::

The expansion above gives only the leading terms. The frozen library has a non-asymptotic version: two-sided bounds that hold for every finite $N$, and the three limit regimes that follow from them.

::: {.lemma #lem-ch34-accumulated-sagitta-bounds title="Two-Sided Bounds on the Accumulated Sagitta at Every Finite Step Count" lean="D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_bounds"}
Let $\sigma,T,\alpha$ be real numbers and $N$ a natural number. Write $\theta_N=\sigma\,(T/N)^{\alpha}$ for the step angle and $\Sigma_N=N\,(1-\cos\theta_N)$ for the accumulated sagitta. Then

$$
N\left(\frac{\theta_N^2}{2}-\frac{\theta_N^4}{24}\right)\ \le\ \Sigma_N\ \le\ N\,\frac{\theta_N^2}{2}.
$$

Division and real powers follow Lean's total-function conventions here: $T/N=0$ when $N=0$, and real powers of a negative base are those defined in Mathlib. The inequality carries no sign or size condition on $\sigma,T,\alpha$.
:::

::: proof
Both sides come from the pointwise cosine bounds $\frac{x^2}{2}-\frac{x^4}{24}\le1-\cos x\le\frac{x^2}{2}$, valid for every real $x$, taken at $x=\theta_N$ and multiplied by $N\ge0$. The upper bound is $\cos x\ge1-\frac{x^2}{2}$. For the lower bound, write $1-\cos x=2\sin^2\frac x2$ and use $\lvert y-\sin y\rvert\le\frac{\lvert y\rvert^3}{6}$ at $y=\frac x2$: expanding $\sin^2y=\bigl(y-(y-\sin y)\bigr)^2$ and discarding the square of the difference gives $\sin^2y\ge y^2-\frac{y^4}{3}$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch34-accumulated-sagitta-phases title="The Three Limit Regimes of the Accumulated Sagitta: $\alpha$ Above, At and Below $\frac{1}{2}$" lean="D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases"}
Let $\sigma,T,\alpha$ be real numbers with $T>0$, and let $\theta_N$ and $\Sigma_N$ be as in [@lem-ch34-accumulated-sagitta-bounds]. As $N\to\infty$:

1. if $\alpha>\frac12$, then $\Sigma_N\to0$;
2. if $\alpha=\frac12$, then $\Sigma_N\to\frac{\sigma^2T}{2}$;
3. if $\sigma\neq0$ and $0<\alpha<\frac12$, then $\Sigma_N\to+\infty$.
:::

::: proof
For positive $N$ one has $N\theta_N^2=c\,N^{1-2\alpha}$ and $\theta_N^2=c\,N^{-2\alpha}$ with $c=\sigma^2T^{2\alpha}$. When $\alpha>\frac12$, the upper bound of [@lem-ch34-accumulated-sagitta-bounds] tends to $0$ while $\Sigma_N\ge0$. When $\alpha=\frac12$, the upper bound is the constant $\frac{\sigma^2T}{2}$ and the lower bound is $\frac{\sigma^2T}{2}-\frac{(\sigma^2T)^2}{24N}$, and the two squeeze the limit. When $0<\alpha<\frac12$, $\theta_N^2\to0$, so from some step on it is at most $6$, and from then on the lower bound is at least $\frac c4N^{1-2\alpha}$; $\sigma\neq0$ makes $c>0$, hence the divergence. The full proof is checked by the Lean kernel.
:::

With $\epsilon=T/N$ and $\sigma=\sigma_0$, $\Sigma_N$ is the $\Sigma_{\mathrm{sag}}(\epsilon,\alpha)$ above: Regimes I and II correspond to item 1, Regime III to item 2, and Regime IV to item 3. The theorem does not cover $\alpha\le0$: for $\alpha=0$ and $\sigma=2\pi$ every step is a full turn and $\Sigma_N\equiv0$, so the condition $\alpha>0$ in item 3 cannot be dropped (manual derivation). Nor does the theorem concern paths with unequal steps or random signs; the statements above about the Itô correction and rough-path theory keep their own labels as literature results.

The film below walks through the same ledger by hand, from a single turn to the three limits.

::: {.film src="sagitta-calculus"}
**Turns, not differences: the sagitta adds up (2 min 25 s).** A point turned by $\theta$ on a circle moves sideways by the cyan $\sin\theta$ and drops by the magenta $1-\cos\theta$; in the bow picture the cyan string is the chord $2\sin\theta$ and the magenta arrow from string to bow is the sagitta, and the two parts land back on the circle, $\cos^2\theta+\sin^2\theta=1$. For $\theta=0.1$ the drop is $0.0049958\approx\theta^2/2$. A hundred equal steps fill two jars of drops: steps of $0.01$ give $0.005$, steps of $0.1$ give $0.4995835$. The magenta curve $1-\cos\theta$ sits in the green band between $\theta^2/2-\theta^4/24$ and $\theta^2/2$, and the hundred-step total is pinned between $0.4995833$ and $0.5$ ([@lem-ch34-accumulated-sagitta-bounds]); on logarithmic axes the totals for $\alpha=1, \frac34, \frac12, \frac13$ fall, level off at $\frac12$, or climb, the three regimes of [@thm-ch34-accumulated-sagitta-phases]. A full turn per step with $\alpha=0$ shows why $\alpha>0$ cannot be dropped. The bow and the jars are pictures; reading the limit $\frac12$ as the Itô correction is a literature result, and the arc-body calculus is the chapter's model; every number in the film is computed on screen, and the accumulated sagittas take $\sigma=T=1$.
:::

The equal-step theorem is only the first ledger; the remark that follows lets the steps and the partitions vary.

::: {.remark #rem-ch34-heap-recurrence-and-sagitta-sums title="The Heap Recurrence, the Exact One-Step Split, and Sagitta Sums over Arbitrary Partitions (Manual Derivation and Literature)"}
**The heap recurrence.** For a sequence in $S^3(1)$ the following are equivalent: $x_{n+1} = [x_n, x_{n-1}, x_n]$; $x_n = g^n x_0$ ($g = x_1\bar{x}_0$); the linear form $x_{n+1} = 2c\,x_n - x_{n-1}$ ($c = \langle x_0, x_1\rangle$). Then $x_n = U_{n-1}(c)\,x_1 - U_{n-2}(c)\,x_0$ ($U_k$ the Chebyshev polynomials of the second kind), i.e. the samples at integer times of the constant-speed great-circle geodesic, and $x_{n+1} - 2x_n + x_{n-1} = -2v\,x_n$ ($v = 1 - c$): the discrete acceleration is normal, of size twice the sagitta. These are classical in substance (O. Loos, *Symmetric Spaces I*, Benjamin, 1969; J. C. Mason & D. C. Handscomb, *Chebyshev Polynomials*, 2003, `Literature`). For a $C^4$ curve $x(t)$ the residual of the recurrence is

$$
x(t + h) - \bigl[x(t), x(t - h), x(t)\bigr] \;=\; h^2\,\nabla_t\dot{x}(t) - \frac{h^3}{2}\,\frac{d}{dt}\lvert\dot{x}\rvert^2(t)\,x(t) + \mathcal{O}(h^4),
$$

with $\nabla_t\dot{x} = \ddot{x} + \lvert\dot{x}\rvert^2 x$ the covariant acceleration; the residual vanishes for all small $h$ if and only if $x$ is a constant-speed geodesic (`manual derivation`).

**The exact one-step split (`manual derivation`).** For $x, y \in S^3(1)$,

$$
y - x \;=\; \operatorname{Im}(y\bar{x})\,x \;-\; v(x, y)\,x, \qquad \operatorname{Im}(y\bar{x})\,x = P_x(y - x), \qquad \lvert\operatorname{Im}(y\bar{x})\rvert = \sin d(x, y),
$$

where $P_x$ is the orthogonal projection onto $T_x S^3$ and $v(x, y) = 1 - \cos d(x, y) = \frac{1}{2}\lVert y - x\rVert^2$: every step is exactly a tangential rotation plus a radial sagitta.

**Sagitta sums over arbitrary partitions (the deterministic part is a reformulation of H. Föllmer's pathwise quadratic variation, *Séminaire de Probabilités XV*, 1981; `Literature` + `manual derivation`).** For a continuous path on $[0, T]$ and a partition $\pi$, with $d_k = d(x_k, x_{k+1})$ and $v_k = v(x_k, x_{k+1})$, one has $\sum_k v_k \le \frac{1}{2}\max_k d_k\sum_k d_k$, so the sagitta sum of a rectifiable path tends to $0$ as the mesh is refined; if the path has quadratic variation $[x]$ along a sequence of partitions, then $\sum_k v_k f(x_k) \to \frac{1}{2}\int_0^T f(x_t)\,d[x]_t$ for continuous $f$; and for Brownian motion on $S^3$ (generator $\frac{1}{2}\Delta$) and any sequence of deterministic partitions with mesh tending to zero, in probability,

$$
\sum_k v_k \;\to\; \frac{3}{2}\,T, \qquad \sum_k v_k\,x_k \;\to\; \frac{3}{2}\int_0^T x_t\,dt,
$$

the latter being the Itô drift; for the fluctuations, along dyadic partitions $2^{n/2}\bigl(\sum_k v_k - \frac{3}{2}T\bigr)$ converges in law to $N\bigl(0, \frac{3}{2}T^2\bigr)$ (J. Jacod & P. Protter, *Discretization of Processes*, Springer, 2012, `Literature`). This extends the equal-step case of [@thm-ch34-accumulated-sagitta-phases] to arbitrary partitions and general paths; the constant $\frac{1}{2}\sigma_0^2 T$ on the circle above is the one-dimensional case $d[x]_t = \sigma_0^2\,dt$.
:::

Recast the Cayley ratio $w=(s-1)/s$ of [§22.4](ch22-s04-critical-line-and-rh.md#sec-ch22-4) in the language of this section: it is a rotor. For a point $\rho=\tfrac12+i\gamma$ on the critical line ($\gamma>0$), $u_\rho:=1-\tfrac1\rho$ lies on the unit circle; its chord $\Delta_\rho=u_\rho-1=-\tfrac1\rho$ has length $1/\lvert\rho\rvert$, its sagitta is $v_\rho=\operatorname{Re}\tfrac1\rho=\tfrac{2}{1+4\gamma^2}$, and the two obey the exact chord–sagitta identity of §30.3.1, $\lvert\Delta_\rho\rvert^2=2v_\rho$ (manual derivation). Sum $1-u_\rho^{\,n}$ over all nontrivial zeros of $\zeta$, counted with multiplicity and whether or not they lie on the critical line, and the resulting number has a name in analytic number theory: the Li coefficient (literature result; see [@rem-ch34-li-criterion-sagitta-literature] below). For a zero on the critical line the real part of the term, $1-\operatorname{Re}u_\rho^{\,n}$, is exactly the sagitta of the $n$-th power of the rotor $u_\rho$; the frozen theorem [@conj-riemann-hypothesis] shows that every nontrivial zero lies on the line. The pinned repository freezes the Li coefficients in their derivative definition, together with the following facts.

::: {.proposition #prop-ch34-li-sagitta-frozen title="Chord–Sagitta Identities for Cayley Nodes, the Derivative-Defined Li Coefficients, and Their Two Relations to `RiemannHypothesis`" lean="D5/S3/Weil/FiniteSpectralCayleyIdentity.cayleyNode_normSq D5/S3/Weil/FiniteSpectralCayleyIdentity.cayleyNode_one_sub_normSq D5/S3/Weil/FiniteSpectralCayleyIdentity.finiteLiCoefficient_eq_diagonalHilbertSchmidtDefect D5/S3/Zeros/Endpoints/CanonicalLiLocalExpansion.canonical_li_one D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum D5/S3/Weil/Probability/CanonicalLiNonnegativeConverse.canonical_li_nonnegative_implies_rh D5/S3/Weil/Probability/CanonicalLiDiskEquivalence.rh_iff_canonical_li_disk_summable D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.zetaZeroData_representation_iff"}
Let $\xi$ be the $\operatorname{xiReading}$ of [@def-xi-reading], let `RiemannHypothesis` be Mathlib's proposition (spelled out in item 2 of [@thm-cayley-critical-line-criterion]), and let $\gamma_{\mathrm{EM}}$ be the Euler–Mascheroni constant.

1. **Cayley nodes.** For real $\gamma$ put $x(\gamma)=\dfrac{1}{4\gamma^2+1}$ and $c(\gamma)=\bigl(1-2x(\gamma)\bigr)+2\sqrt{x(\gamma)\bigl(1-x(\gamma)\bigr)}\;i$. Then $\lvert c(\gamma)\rvert^2=1$ and $\lvert1-c(\gamma)\rvert^2=4x(\gamma)$; moreover, for every finite index set $J$, every $\gamma:J\to\mathbb{R}$ and every natural number $n$,

   $$
   \sum_{j\in J}2\bigl(1-\operatorname{Re}c(\gamma_j)^n\bigr)=\sum_{j\in J}\bigl\lvert1-c(\gamma_j)^n\bigr\rvert^2 .
   $$

2. **Li coefficients.** Put $\lambda_0=0$ and, for each natural number $n$, $\lambda_{n+1}=\operatorname{Re}\left[\dfrac{1}{n!}\,\left.\dfrac{d^{\,n+1}}{ds^{\,n+1}}\bigl(s^n\operatorname{Log}\xi(s)\bigr)\right|_{s=1}\right]$, where $\operatorname{Log}$ is the principal branch of the complex logarithm. Then $\lambda_1=1+\dfrac{\gamma_{\mathrm{EM}}}{2}-\ln\bigl(2\sqrt\pi\bigr)$.
3. **The same number on the zero side.** Let $\rho_0,\rho_1,\dots$ be the enumeration of the nontrivial zeros provided unconditionally by the pinned repository (its order is fixed by the axiom of choice; the zeros are pairwise distinct, and each zeta zero in the critical strip occurs exactly once), and let $m_k$ be the analytic multiplicity of $\rho_k$. Then the series $\sum_k\dfrac{m_k}{\rho_k(1-\rho_k)}$ converges to the same sum in every order of summation (Lean's `HasSum`), with sum $2+\gamma_{\mathrm{EM}}-2\ln\bigl(2\sqrt\pi\bigr)$.
4. **Nonnegativity implies `RiemannHypothesis`.** If $\lambda_n\ge0$ for every natural number $n\ge1$, then `RiemannHypothesis` holds.
5. **Disk-summability criterion.** `RiemannHypothesis` holds if and only if, for every real $0\le r<1$, the series $\sum_{n\ge0}\lvert\lambda_{n+1}\rvert\,r^n$ converges.
:::

::: proof
Item 1 adds the squares of the real and imaginary parts of $c(\gamma)$, using $\bigl(\sqrt{x(1-x)}\bigr)^2=x(1-x)$ for $0<x\le1$; the summed identity expands $\lvert1-w\rvert^2=1-2\operatorname{Re}w+\lvert w\rvert^2$ term by term and inserts $\lvert c^n\rvert=1$. Item 2: for $n=0$ the definition reduces to the real part of $\xi'(1)/\xi(1)$, whose closed form is a frozen result of the same repository and uses Mathlib's asymptotics of zeta near $s=1$. Item 3 evaluates the partial-fraction expansion of $\xi'/\xi$ over the zeros at $s=1$, then uses the reflection $\xi'/\xi(0)=-\xi'/\xi(1)$ and the closed form of item 2. Item 4: $\lambda_{n+1}$ is the Taylor coefficient at $z=0$ of $(1-z)^{-2}\,(\xi'/\xi)\bigl(\tfrac{1}{1-z}\bigr)$; a power series with nonnegative coefficients has a singularity at its radius of convergence on the positive real axis, whereas this function is analytic at every point of the real segment $0\le z<1$, because the zeros of $\xi$ lie in the critical strip and $\tfrac{1}{1-z}\ge1$ is not one of them; hence the radius is at least $1$ and the sum $L(z)$ of the series is analytic in the unit disk; $\varphi(z)=\xi\bigl(\tfrac1{1-z}\bigr)$ satisfies $\varphi'=L\varphi$ near the origin, and by analytic continuation throughout the disk; if $\varphi$ vanished at a point of the disk, all its derivatives would vanish there and $\varphi$ would be identically zero, contradicting $\varphi(0)=\tfrac12$; so $\xi\bigl(\tfrac1{1-z}\bigr)$ has no zero in the unit disk, that is, $\xi$ has no zero with $\operatorname{Re}s>\tfrac12$, and the right-half-strip reduction yields `RiemannHypothesis`. The forward direction of item 5 derives analyticity of that function in the unit disk from `RiemannHypothesis`; the converse repeats the last step of item 4. The full proof is checked by the Lean kernel.
:::

The node $c(\gamma)$ of item 1 is the zero rotor: for $\gamma\ge0$, $c(\gamma)=u_\rho=1-\tfrac{1}{1/2+i\gamma}$; for $\gamma<0$, $c(\gamma)=c(-\gamma)=\overline{u_\rho}$ (the square root in the definition is nonnegative); in both cases $x(\gamma)=\tfrac12v_\rho$ (manual derivation). So the summed identity of item 1 says that twice the total sagitta of the $n$-th powers equals the total squared chord of the $n$-th powers. It is the chord–sagitta identity applied to $u^n$; it holds for any family of **real** $\gamma_j$ and says nothing about where the zeros of $\zeta$ lie. The sum in item 3 is exactly twice the closed form of item 2, hence $\lambda_1=\sum_k m_k\cdot\tfrac{1}{2\rho_k(1-\rho_k)}$ (manual derivation). Item 4 gives a sufficient condition for `RiemannHypothesis` and item 5 an equivalent form of it; these results alone do not establish either premise (all $\lambda_n\ge0$ or summability for every $r<1$). The frozen theorem [@conj-riemann-hypothesis] proves classical RH.

::: {.remark #rem-ch34-li-criterion-sagitta-literature title="Li's Criterion Read Through the Sagitta (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** By the Hadamard product, the $\lambda_n$ of item 2 of [@prop-ch34-li-sagitta-frozen] equals $\sum_\rho\bigl[1-(1-\tfrac1\rho)^n\bigr]$, summed over all nontrivial zeros with multiplicity, truncated symmetrically at $\lvert\operatorname{Im}\rho\rvert\le H$ and then letting $H\to\infty$ (X.-J. Li, *J. Number Theory* **65**, 325–333, 1997). The functional equation pairs $\rho$ with $1-\rho$, and their rotors are reciprocal: $u_{1-\rho}=u_\rho^{-1}$. Put $v_\rho:=1-\tfrac12\bigl(u_\rho+u_\rho^{-1}\bigr)=\dfrac{1}{2\rho(1-\rho)}$; on the critical line this is the $\operatorname{Re}\tfrac1\rho$ used above, and off the line it is a complex number. Such a pair contributes $2\bigl[1-T_n(1-v_\rho)\bigr]$, with $T_n$ the Chebyshev polynomial of the first kind, so that

$$
\lambda_n=\sum_\rho\bigl[1-T_n(1-v_\rho)\bigr]
$$

(manual derivation resting on the literature result above). The right-hand side converges absolutely, so the truncation limit can be dropped: $1-T_n(1-v)$ is a polynomial in $v$ with no constant term, and the summability in item 3 of [@prop-ch34-li-sagitta-frozen] gives $\sum_k m_k\lvert v_{\rho_k}\rvert<\infty$ (manual derivation). At a zero $\rho=\tfrac12+i\gamma$ on the critical line, $v_\rho=\tfrac{2}{1+4\gamma^2}$ is a real number in $(0,2)$; writing $1-v_\rho=\cos\theta_\rho$, the bracket equals $1-\cos n\theta_\rho\ge0$. At a zero $\rho=\beta+i\gamma$ off the line $v_\rho$ is not real, because $\operatorname{Im}\rho(1-\rho)=\gamma(1-2\beta)$ and $\zeta$ has no real zero in $(0,1)$ ([@prop-zeta-real-axis-sign]), so $\gamma\ne0$.

**Li's criterion** (Li 1997; E. Bombieri & J. C. Lagarias, *J. Number Theory* **77**, 274–287, 1999): [@conj-riemann-hypothesis] holds if and only if $\lambda_n\ge0$ for all $n\ge1$. That the conjecture implies nonnegativity is the termwise nonnegativity of the formula above; it depends on the zero-sum representation and is not frozen in the pinned repository. That nonnegativity implies the conjecture is item 4 of [@prop-ch34-li-sagitta-frozen]. Li's criterion is an equivalent restatement of the Riemann hypothesis, not a proof: it trades "the zeros lie on a line" for "infinitely many inequalities"; the criterion needs all of them, and checking finitely many is neither a proof of the conjecture nor progress toward one.
:::

::: {.example #ex-ch34-zero-rotor-sagitta-numbers title="Chord and Sagitta of the First Zero, the First Four Li Coefficients, and a Hypothetical Off-Line Quartet"}
The zero ordinates in this example are numerical values (literature result, not formalized in this book); the other numbers were computed with 30 digits of precision and rounded as shown.

**The first zero.** $\gamma_1=14.134725$: turning angle $\theta_1=2\arctan\tfrac{1}{2\gamma_1}=0.0707183$, sagitta $v_1=\tfrac{2}{1+4\gamma_1^2}=0.00249949$, chord $\tfrac{1}{\lvert\rho_1\rvert}=0.0707035$; and $1/\lvert\rho_1\rvert^2=0.00499899=2v_1$.

**The first four Li coefficients**, computed directly from the definition in item 2 of [@prop-ch34-li-sagitta-frozen]:

| $n$ | $\lambda_n$ | $\lambda_n/(n^2\lambda_1)$ |
| :---: | :---: | :---: |
| $1$ | $0.0230957$ | $1$ |
| $2$ | $0.0923457$ | $0.999598$ |
| $3$ | $0.2076389$ | $0.998930$ |
| $4$ | $0.3687905$ | $0.997995$ |

$\lambda_1$ agrees with the closed form $1+\tfrac{\gamma_{\mathrm{EM}}}{2}-\ln(2\sqrt\pi)$ of item 2. The third column sits just below $1$. For a rotor on the unit circle, $1-\cos n\theta\le n^2(1-\cos\theta)$ (manual derivation from $\lvert\sin nx\rvert\le n\lvert\sin x\rvert$); combining the the frozen theorem [@conj-riemann-hypothesis] with the zero-sum formula of [@rem-ch34-li-criterion-sagitta-literature] therefore yields $0<\lambda_n\le n^2\lambda_1$ for every $n\ge1$ (as shown in [@rem-ch34-li-curvature-wiener-and-sign-changes] below, $\lambda_n$ actually grows only like $\frac{n}{2}\ln n$, so $\lambda_n/(n^2\lambda_1)\to0$). Checking that these four entries are positive is only a finite numerical fact and does not by itself establish the statement for all $n$.

**A hypothetical off-line quartet.** Take $\tfrac{7}{10}\pm5i$ and $\tfrac{3}{10}\pm5i$ (these are not zeros of zeta). The four points are closed under $s\mapsto1-s$ and under conjugation, yet $\operatorname{Re}\sum\bigl[1-(1-\tfrac1\rho)^{n}\bigr]$ first turns negative at $n=31$, where it equals $-0.0943$; negativity at $n=31$ is frozen as [`li_positivity_distinguishes_the_off_line_toy_spectrum`](lean:D5/S3/Zeros/ToySpectrum/OffLineToySpectrum.li_positivity_distinguishes_the_off_line_toy_spectrum). A different choice can delay the sign change considerably: move the fake quartet to $\tfrac12\pm0.1\pm14i$; on its own, its sum first turns negative at $n=88$; combined with the first $80$ pairs of actual zeros into one finite family, the nonnegative on-line contributions postpone the first negative value to $n=8446$ (where the sum is $-0.858$). This is a numerical fact about this one finite family, not a statement about the $\lambda_n$ of zeta and not a general rule. Still, as soon as a finite family has a rotor outside the closed unit disk, a negative value must eventually occur ([@rem-ch34-finite-rotor-li-criterion]).
:::

Both hypothetical quartets in the example are closed under $s\mapsto1-s$ and under conjugation, and both contain rotors that leave the unit circle; on its own or joined to finitely many on-line pairs, each makes $\operatorname{Re}\sum\bigl[1-(1-\tfrac1\rho)^{n}\bigr]$ negative sooner or later. For finitely many rotors this has an exact formulation. It says nothing about the zeros of $\zeta$: there are infinitely many of them, which is exactly where the difficulty lies, and a conclusion about a finite truncation of the zeros does not transfer to $\lambda_n$.

::: {.remark #rem-ch34-finite-rotor-li-criterion title="Li's Criterion for a Finite Family of Rotors (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** Let $u_1,\dots,u_m$ be complex numbers (zeros and repetitions allowed), and for $n\ge1$ put $\Lambda_n=\operatorname{Re}\sum_j\bigl(1-u_j^{\,n}\bigr)$. The following are equivalent:

1. $\lvert u_j\rvert\le1$ for every $j$;
2. $\Lambda_n\ge0$ for every $n\ge1$;
3. for every $\varepsilon>0$ there is a constant $C$ with $\Lambda_n\ge-C\,e^{\varepsilon n}$ for every $n\ge1$.

This is the finite case of Theorem 1 of E. Bombieri and J. C. Lagarias (*J. Number Theory* **77**, 274–287, 1999). Their sum is $\sum_\rho\operatorname{Re}\bigl[1-(1-\tfrac1\rho)^{-n}\bigr]$; with $u=\rho/(\rho-1)$, the condition $\lvert u\rvert\le1$ is exactly $\operatorname{Re}\rho\le\tfrac12$. This $u$ is the reciprocal of the zero rotor $u_\rho=1-\tfrac1\rho$ of this section, so the half-plane points the other way from the one above (manual derivation). Entries $u_j=1$ contribute nothing to $\Lambda_n$ and can be dropped first. No symmetry is needed. If the moduli pair off as reciprocals (for each $j$ there is a $j'$ with $\lvert u_{j'}\rvert\,\lvert u_j\rvert=1$, as when the family is closed under $u\mapsto u^{-1}$), item 1 applied to $u_j$ and to $u_{j'}$ gives $\lvert u_j\rvert=1$: item 2 holds exactly when all the rotors lie on the unit circle (manual derivation).

Item 1 implies item 2 term by term, $1-\operatorname{Re}u_j^{\,n}\ge1-\lvert u_j\rvert^n\ge0$, and item 2 trivially implies item 3. The converse rests on a recurrence (manual derivation). Write each nonzero $u_j$ as $\lvert u_j\rvert e^{i\phi_j}$, let $g=(e^{i\phi_j})_j$, and for a given positive integer $L$ let $h=g^L$. By item 1 of [@thm-torus-power-orbit-closure], a point lies in the closure of $\{h^k:k\ge0\}$ exactly when it satisfies every integer relation $\prod_jh_j^{k_j}=1$ that $h$ satisfies; $h^{-1}$ obviously does, since $\prod_jh_j^{-k_j}=\bigl(\prod_jh_j^{k_j}\bigr)^{-1}$. So $h^{-1}$ lies in that closure: for every neighbourhood $U$ of $1$ there is $k\ge0$ with $h^k\in h^{-1}U$, that is, $g^n\in U$ with $n=L(k+1)\ge L$. Since $L$ is arbitrary, for every $\varepsilon>0$ there are infinitely many $n$ with $\cos n\phi_j>1-\varepsilon$ for all $j$ at once. For such $n$,

$$
\operatorname{Re}\sum_ju_j^{\,n}=\sum_j\lvert u_j\rvert^n\cos n\phi_j\ \ge\ (1-\varepsilon)\sum_j\lvert u_j\rvert^n .
$$

If some $\lvert u_j\rvert=r>1$, taking $\varepsilon=\tfrac12$ gives infinitely many $n$ with $\Lambda_n=m-\operatorname{Re}\sum_ju_j^{\,n}\le m-\tfrac12r^n$; choosing $\varepsilon'>0$ with $e^{\varepsilon'}<r$, this contradicts item 3 (manual derivation). In the language of sagittas: the accumulated sagittas of finitely many rotors are nonnegative at every power exactly when no rotor leaves the closed unit disk.

Two cautions (manual derivation). First, looking at only some of the powers may not reveal it. The four points $2e^{\pm2\pi i/3}$, $\tfrac12e^{\pm2\pi i/3}$ are closed under $u\mapsto u^{-1}$ and under conjugation, and two of them lie outside the circle. With $\omega=e^{2\pi i/3}$ one has $\Lambda_n=4-\bigl(2^n+2^{-n}\bigr)\bigl(\omega^n+\omega^{-n}\bigr)$, where $\omega^n+\omega^{-n}$ is $2$ if $3\mid n$ and $-1$ otherwise. Since $3$ never divides $2^k$, $\Lambda_{2^k}=4+2^{2^k}+2^{-2^k}>0$ for every $k\ge0$, while $\Lambda_3=-\tfrac{49}{4}$. Positive accumulated sagittas at the repeated-squaring powers $n=2^k$ alone do not rule out rotors outside the circle; this example uses the phase $\tfrac{2\pi}{3}$, which resonates with doubling. Checking along an arithmetic progression $n=d,2d,3d,\dots$ does suffice: apply the equivalence to the $u_j^{\,d}$. Second, for infinitely many rotors the argument needs the Bombieri–Lagarias convergence condition; for the zeros of zeta, "all $\lambda_n\ge0$ implies [@conj-riemann-hypothesis]" is a separate theorem (item 4 of [@prop-ch34-li-sagitta-frozen]), and the converse follows from the Li criterion cited above.
:::

There is one setting in which "every accumulated sagitta is nonnegative" is a theorem rather than an open problem: elliptic curves over finite fields.

::: {.remark #rem-ch34-finite-field-li-sums title="Li Sums of an Elliptic Curve over a Finite Field (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** Let $E$ be an elliptic curve over the finite field $\mathbb{F}_q$, let $N_n$ be its number of points over $\mathbb{F}_{q^n}$ (the point at infinity included), $a=q+1-N_1$, and let $\alpha,\beta$ be the roots of $x^2-ax+q$; then $N_n=q^n+1-\alpha^n-\beta^n$ (see [@rem-ch29-hasse-gauss-literature] and the literature cited there). Put $u=\alpha/\sqrt q$; since $\alpha\beta=q$, $\beta/\sqrt q=u^{-1}$, and the accumulated sagitta of the two rotors $u,u^{-1}$ is

$$
\Lambda_n=2-\frac{\alpha^n+\beta^n}{q^{n/2}},\qquad N_n=\bigl(q^{n/2}-1\bigr)^2+q^{n/2}\,\Lambda_n
$$

(manual derivation). The two rotors have reciprocal moduli, so by [@rem-ch34-finite-rotor-li-criterion], "$N_n\ge\bigl(q^{n/2}-1\bigr)^2$ for every $n$" is equivalent to $\lvert u\rvert=1$, that is, to $\lvert a\rvert\le2\sqrt q$ (manual derivation). The latter is Hasse's theorem (H. Hasse, 1936), so here every Li sum is nonnegative, and in fact $0\le\Lambda_n\le4$. For example, $y^2=x^3+x+1$ over $\mathbb{F}_7$ has $a=3$ and $N_1,N_2,N_3=5,55,380$, in agreement with the formula (numerical check). The positivity has an independent source here: the degree of an isogeny is a positive definite quadratic form; it is not deduced from accumulated sagittas. No such source coming from the degree of an isogeny is known over number fields (for the external proof for $\zeta$ and Dirichlet $L$-functions via chains of theta lifts on definite unitary groups and Bost's slope inequality, see [@conj-riemann-hypothesis]).
:::

Back to zeta itself. The classical zero-free argument also rests on the positivity of an accumulated co-sagitta, but it uses only three powers, and this inequality is frozen.

::: {.proposition #prop-ch34-three-four-one-cosagitta title="The 3-4-1 Inequality: $\zeta(1+x)^3\,\zeta(1+x+iy)^4\,\zeta(1+x+2iy)$ Has Modulus at Least 1" lean="D5/S3/Weil/ZetaPntBounds/ZetaBoundsLower.norm_zeta_product_ge_one"}
Let $\zeta$ denote Mathlib's `riemannZeta`. For every real $x>0$ and every real $y$,

$$
\left\lvert\zeta(1+x)^3\,\zeta(1+x+iy)^4\,\zeta(1+x+2iy)\right\rvert\ \ge\ 1 .
$$
:::

::: proof
All three arguments have real part $1+x>1$, where the Euler product converges absolutely. The logarithm of the modulus of the left-hand side is the sum over primes $p$ and $k\ge1$ of $\tfrac1k\,p^{-k(1+x)}\bigl(3+4\cos\phi+\cos2\phi\bigr)$ with $\phi=ky\ln p$. Writing $v=1-\cos\phi$ for the sagitta of the prime-power rotor $p^{-iky}$,

$$
3+4\cos\phi+\cos2\phi=2(1+\cos\phi)^2=2(2-v)^2\ \ge\ 0 ,
$$

so the logarithm is nonnegative and the modulus is at least $1$. In Lean the statement rewrites `riemannZeta` as the $L$-series of the trivial Dirichlet character modulo $1$ and calls Mathlib's inequality of the same shape for Dirichlet $L$-series; Mathlib's proof expands $-\log(1-w)$ for the three Euler factors as Taylor series, and the $n$-th term is $2a^n\bigl(\operatorname{Re}z^n+1\bigr)^2/n$ with $a=p^{-(1+x)}$ and $z=p^{-iy}$, which is the squared co-sagitta above, term by term. The full proof is checked by the Lean kernel.
:::

It follows that $\zeta(1+iy)\neq0$ for $y\ne0$: if zeta vanished at $1+iy$, then as $x\to0^+$ the factor $\zeta(1+x)^3$ would grow like $x^{-3}$, the factor $\zeta(1+x+iy)^4$ would tend to zero at least like $x^4$, and $\zeta(1+x+2iy)$ would stay bounded (since $1+2iy\ne1$), so the product would tend to $0$, contradicting the proposition (manual derivation). The same conclusion can be read directly from [@prop-xi-zeros-strip-zeros]; the argument above is the classical one of Hadamard and de la Vallée Poussin (1896) (literature result). It uses only three powers; the zero-free regions obtained from it and from its classical refinements all shrink towards the line $\operatorname{Re}s=1$ at large height and do not by themselves yield any zero-free strip of the form $\operatorname{Re}s>1-\varepsilon$ with fixed $\varepsilon>0$ (literature result; for the external proof excluding all zeros in $\operatorname{Re}s>\tfrac12$, see [@conj-riemann-hypothesis]). At the other end, nonnegativity of the accumulated sagittas at every power ([@rem-ch34-li-criterion-sagitta-literature]) is equivalent to RH ([@conj-riemann-hypothesis]).

Li's criterion looks at a single number at each power. Putting the chords of all the powers into one comparison table gives a family of Toeplitz matrices; the pinned repository freezes the following facts about them.

::: {.proposition #prop-ch34-li-curvature-toeplitz title="Toeplitz Matrices of the Li Curvature: Geometric-Polynomial Energy, Positivity of Circle Moments, the All-Ones Readout, an Eigenvalue Bound for Negative Li Values, and Hermite's Real-Root Criterion" lean="D5/S3/Weil/TestFunctions/LiCurvatureCriterion.geometric_energy_second_difference D5/S3/Weil/TestFunctions/LiCurvatureCriterion.circle_moment_toeplitz_posSemidef D5/S3/Weil/TestFunctions/LiCurvatureFiniteReconstruction.recurrence_eq_toeplitz_ones_quadratic D5/S3/Weil/TestFunctions/LiCurvatureFiniteReconstruction.negative_recurrence_bounds_smallest_eigenvalue D5/S3/Zeros/Endpoints/CanonicalLiLocalExpansion.canonical_li_one_pos D5/S3/Weil/Probability/CanonicalLiCurvatureZeroFree.canonical_curvature_posSemidef_implies_rh D5/S3/Constants/NewtonHankelRealRootCriterion.newtonHankel_posSemidef_iff_roots_real"}
Let $\lambda_n$ be the Li coefficients of item 2 of [@prop-ch34-li-sagitta-frozen]. For a complex sequence $c:\mathbb{Z}\to\mathbb{C}$ and a positive integer $N$, let $T_N(c)$ be the $N\times N$ complex matrix with $(j,k)$ entry $c_{j-k}$ ($0\le j,k<N$).

1. **Energy of the geometric polynomial.** For $z$ on the unit circle put $G_n(z)=\sum_{j=0}^{n-1}z^j$ ($G_0=0$). Then for every $n\ge1$,
   $$
   \lvert G_{n+1}(z)\rvert^2-2\lvert G_n(z)\rvert^2+\lvert G_{n-1}(z)\rvert^2=2\operatorname{Re}z^n .
   $$
2. **Toeplitz positivity of circle moments.** Let $\mu$ be a finite Borel measure on the unit circle and $c_k=\int z^{-k}\,d\mu(z)$ ($k\in\mathbb{Z}$). Then $T_N(c)$ is positive semidefinite for every $N\ge1$.
3. **The all-ones readout.** Let a real sequence $(x_n)_{n\ge0}$, a real number $L\ge0$ and a complex sequence $c$ satisfy $x_0=0$, $x_1=L$, $c_0=1$, $c_{-k}=\overline{c_k}$ for every $k$, and $x_{n+1}-2x_n+x_{n-1}=2L\operatorname{Re}c_n$ for every $n\ge1$. Then for every $n\ge1$,
   $$
   x_n=L\cdot\operatorname{Re}\sum_{j=0}^{n-1}\sum_{k=0}^{n-1}c_{j-k},
   $$
   that is, $x_n$ is $L$ times the real part of the quadratic form of $T_n(c)$ at the all-ones vector.
4. **A negative readout forces a negative eigenvalue.** Under the hypotheses of item 3, assume also $L>0$, $n\ge1$ and $x_n<0$. Then $T_n(c)$ is Hermitian, its least eigenvalue is at most $\dfrac{x_n}{nL}$, and $\dfrac{x_n}{nL}<0$.
5. **Toeplitz positivity of the Li curvature implies `RiemannHypothesis`.** $\lambda_1>0$. Put $c^{\mathrm{Li}}_0=1$ and, for $k\ne0$,
   $$
   c^{\mathrm{Li}}_k=\frac{\lambda_{\lvert k\rvert+1}-2\lambda_{\lvert k\rvert}+\lambda_{\lvert k\rvert-1}}{2\lambda_1}.
   $$
   If $T_N(c^{\mathrm{Li}})$ is positive semidefinite for every $N\ge1$, then `RiemannHypothesis` holds.
6. **Hermite's real-root criterion.** Let $r_1,\dots,r_d$ be complex numbers (repetitions allowed) whose set of values is closed under complex conjugation. Let $H$ be the $d\times d$ real matrix with $(i,j)$ entry $\tfrac1d\operatorname{Re}\sum_{k=1}^{d}r_k^{\,i+j}$ ($0\le i,j<d$). Then $H$ is positive semidefinite if and only if every $r_k$ is real.
:::

::: proof
Item 1: $G_{n+1}=G_n+z^n$, so $\lvert G_{n+1}\rvert^2-\lvert G_n\rvert^2=1+2\operatorname{Re}\bigl(z^n\overline{G_n}\bigr)$; for $\lvert z\rvert=1$ one has $z^n\overline{G_n}=z+z^2+\dots+z^n$, and two consecutive values differ by exactly $z^n$. Item 2: the quadratic form of $T_N(c)$ at a coefficient vector $a$ equals $\int\bigl\lvert\sum_ja_jz^j\bigr\rvert^2d\mu$, which is nonnegative. Item 3: the second-difference recurrence determines the whole sequence from $x_0,x_1$; the sequence $L\bigl(n+2\sum_{k=1}^{n-1}(n-k)\operatorname{Re}c_k\bigr)$ has the same initial values and second differences, and it is exactly $L$ times the quadratic form at the all-ones vector. Item 4: the all-ones vector has squared norm $n$, its Rayleigh quotient is $x_n/(nL)$, and the least eigenvalue is the infimum of the Rayleigh quotient. Item 5: $\lambda_1>0$ comes from numerical bounds on the closed form in item 2 of [@prop-ch34-li-sagitta-frozen]; the $2\times2$ principal submatrix of $T_{n+1}(c^{\mathrm{Li}})$ at indices $0$ and $n$ gives $\lvert c^{\mathrm{Li}}_n\rvert\le1$, i.e. second differences of absolute value at most $2\lambda_1$; summing twice gives $\lvert\lambda_n\rvert\le\lambda_1n^2$; hence $\sum_n\lvert\lambda_{n+1}\rvert r^n$ converges for every $0\le r<1$, and the disk-summability criterion of item 5 of [@prop-ch34-li-sagitta-frozen] gives `RiemannHypothesis`. Item 6: the quadratic form of $H$ at a real coefficient vector $a$ equals $\tfrac1d\sum_k\operatorname{Re}P(r_k)^2$ with $P(z)=\sum_ia_iz^i$; when every $r_k$ is real each term is a square; if some $r$ is not real, a real interpolating polynomial with $P(r)=i$, $P(\overline r)=-i$ and $P=0$ at the other values makes the form negative. The full proof is checked by the Lean kernel.
:::

Item 1 can be read through the chord–sagitta identity of §30.3.1. For a rotor $u$ on the unit circle, $1-u^n=(1-u)\,G_n(u)$, and the chord–sagitta identity $\lvert1-w\rvert^2=2\bigl(1-\operatorname{Re}w\bigr)$ gives $1-\operatorname{Re}u^n=\bigl(1-\operatorname{Re}u\bigr)\lvert G_n(u)\rvert^2$: the factor $\lvert G_n(u)\rvert^2$ is how much the sagitta of the $n$-th power exceeds that of the first, and it is at most $n^2$; item 1 says that its second difference is $2\cos n\theta$ (manual derivation, $u=e^{i\theta}$). Item 3 holds for any sequence satisfying its hypotheses. Take $x_n=\lambda_n$, $L=\lambda_1$, $c=c^{\mathrm{Li}}$: $c^{\mathrm{Li}}$ is a real even sequence with $c^{\mathrm{Li}}_0=1$, the recurrence is the definition of $c^{\mathrm{Li}}$, and $\lambda_1>0$ by item 5. Hence, unconditionally,

$$
\lambda_n=\lambda_1\sum_{j=0}^{n-1}\sum_{k=0}^{n-1}c^{\mathrm{Li}}_{j-k}\qquad(n\ge1)
$$

(manual derivation). Li's criterion tests $T_n(c^{\mathrm{Li}})$ only at the all-ones vector; Toeplitz positivity asks for nonnegativity at every vector, so the premise of item 5 implies that of item 4 of [@prop-ch34-li-sagitta-frozen] (every $\lambda_n\ge0$). Item 4 says the converse thing: a single $\lambda_n<0$ already gives $T_n(c^{\mathrm{Li}})$ a negative eigenvalue at most $\lambda_n/(n\lambda_1)$ (manual derivation, a special case of item 4).

The other direction needs the zeros. By [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), every nontrivial zero lies on the critical line. In the zero-sum representation of [@rem-ch34-li-criterion-sagitta-literature] (literature result), the second difference of $1-\cos n\theta$ is $2(1-\cos\theta)\cos n\theta$, so $\lambda_{n+1}-2\lambda_n+\lambda_{n-1}=\sum_\rho2v_\rho\cos n\theta_\rho$ and $\lambda_1=\sum_\rho v_\rho$, and

$$
c^{\mathrm{Li}}_k=\sum_\rho\frac{v_\rho}{\lambda_1}\cos k\theta_\rho
$$

is the sequence of circle moments of the probability measure $\sum_\rho\frac{v_\rho}{\lambda_1}\delta_{u_\rho}$, in which each zero rotor is weighted by its own sagitta. By item 2 every $T_N(c^{\mathrm{Li}})$ is then positive semidefinite (a derivation from the proved Riemann Hypothesis and the literature result above). Together, the Riemann hypothesis is equivalent to "every $T_N(c^{\mathrm{Li}})$ is positive semidefinite": "positive semidefinite implies the conjecture" is item 5; "the conjecture implies positive semidefinite" rests on the zero-sum representation and is not frozen in the pinned repository. The pinned repository also has a conditional equivalence for arbitrary sequences, [`li_curvature_criterion_without_herglotz`](lean:D5/S3/Weil/Probability/LiCurvatureProbabilityCompletion.li_curvature_criterion_without_herglotz); it lists as explicit hypotheses the full Li criterion (including the direction "the conjecture implies nonnegativity", which is not frozen), the second-difference recurrence, and "if the conjecture holds, then $c$ is the moment sequence of a probability measure on the unit circle". The representation theorem on the circle (a sequence with $c_0=1$ and every $T_N$ positive semidefinite is exactly the moment sequence of a unique probability measure on the unit circle) is frozen as [`circle_herglotz_iff`](lean:D5/S3/Weil/Probability/CircleHerglotzCompletion.circle_herglotz_iff) and is no longer a hypothesis. The explicit hypotheses are not proved in the repository for $\lambda_n$. This is one more equivalent reformulation; classical RH is proved by the frozen theorem [@conj-riemann-hypothesis]. A different equivalent reformulation is due to M. Suzuki, *Li coefficients as norms of functions in a model space*, [arXiv:2301.05779](https://arxiv.org/abs/2301.05779) (2023): the Riemann hypothesis holds if and only if every $\lambda_n$ is the norm of a certain concrete function (literature result).

Item 6 can also be read in terms of rotors. The Cayley coordinate $w=i\,\dfrac{1+u}{1-u}$ of a rotor $u$ sends the unit circle (with $u=1$ removed) to the real line and the map $u\mapsto1/\overline u$ to complex conjugation; for the zero rotor $u_\rho=1-\tfrac1\rho$ one gets $w_\rho=i(2\rho-1)$, which is real exactly when $\operatorname{Re}\rho=\tfrac12$, and $\overline{w_\rho}=w_{1-\overline\rho}$. So for any finite list of points closed under $\rho\mapsto1-\overline\rho$, item 6 says: the matrix $H$ built from $r_k=i(2\rho_k-1)$ is positive semidefinite if and only if all the points lie on the critical line (manual derivation, by substitution into item 6).

::: {.remark #rem-ch34-finite-toeplitz-inertia title="Toeplitz Inertia of a Finite Rotor Family: The Number of Negative Eigenvalues Equals the Number of Rotor Pairs off the Unit Circle (Manual derivation)"}
**Manual derivation.** Let $u_1,\dots,u_m$ be nonzero complex numbers (repetitions allowed), closed as a multiset under $u\mapsto1/\overline u$. For $k\in\mathbb{Z}$ put $p_k=\sum_ju_j^{\,k}$ and write $T_N=T_N(p)$. Denote the distinct values by $z_1,\dots,z_d$; $e$ of them lie on the unit circle, and the rest pair off as $\{z,1/\overline z\}$ into $\kappa$ pairs, so $d=e+2\kappa$. Then

1. $T_N$ is Hermitian;
2. for $N\ge d$, $T_N$ has exactly $e+\kappa$ positive and $\kappa$ negative eigenvalues, and the eigenvalue $0$ with multiplicity $N-d$; for $N<d$ it has at most $\kappa$ negative eigenvalues;
3. consequently all the rotors lie on the unit circle if and only if $T_d$ is positive semidefinite, if and only if every $T_N$ is.

If the numbers are also closed under complex conjugation, put $\Lambda_n=\sum_j\bigl(1-u_j^{\,n}\bigr)$ ($n\ge0$, now real) and assume $\Lambda_1>0$; build the curvature $c_k$ from $\Lambda$ by the formula of item 5 of [@prop-ch34-li-curvature-toeplitz]. Then $T_N(c)$ has the same inertia, except that $d$ and $e$ do not count the value $1$.

**Proof.** Let $\mu_i$ be the multiplicity of $z_i$. The map $u\mapsto1/\overline u$ induces an involution $\tau$ on the values: $z_{\tau(i)}=1/\overline{z_i}$ and $\mu_{\tau(i)}=\mu_i$; $\tau(i)=i$ exactly when $\lvert z_i\rvert=1$. Since $z^{-k}=\overline{\bigl(1/\overline z\bigr)^k}$,

$$
p_{j-k}=\sum_i\mu_i\,z_i^{\,j}\,\overline{z_{\tau(i)}^{\,k}} ,
$$

so $T_N=AMA^{*}$, where $A$ is the $N\times d$ matrix whose $i$-th column is $\bigl(z_i^{\,j}\bigr)_{0\le j<N}$, $M$ is the $d\times d$ matrix with $M_{i,\tau(i)}=\mu_i$ and all other entries zero, and $A^{*}$ is the conjugate transpose. $M$ is Hermitian, which gives item 1. A fixed point of $\tau$ gives a diagonal entry $\mu_i>0$; each $2$-cycle gives a block whose two off-diagonal entries are $\mu_i$, with eigenvalues $\pm\mu_i$. So $M$ has exactly $e+\kappa$ positive and $\kappa$ negative eigenvalues and no zero eigenvalue. For $N\ge d$, the first $d$ rows of $A$ form a Vandermonde matrix with distinct nodes, which is invertible, so $A^{*}:\mathbb{C}^N\to\mathbb{C}^d$ is onto and $\ker T_N=\ker A^{*}$ has dimension $N-d$. If $M$ is negative definite on a subspace $V$, choose $W\subset\mathbb{C}^N$ mapped bijectively onto $V$ by $A^{*}$; then $T_N$ is negative definite on $W$. Conversely, if $T_N$ is negative definite on $W'$, then $A^{*}$ is injective on $W'$ (otherwise some nonzero $x$ would have $x^{*}T_Nx=0$), and $M$ is negative definite on $A^{*}W'$. The positive direction is the same. This gives item 2 for $N\ge d$; for $N<d$ only the second half of the argument survives, which gives the inequality. Item 3 follows from item 2.

The curvature version: $\Lambda_{k+1}-2\Lambda_k+\Lambda_{k-1}=\sum_j2v_ju_j^{\,k}$ with $v(u)=1-\tfrac12\bigl(u+u^{-1}\bigr)=-\dfrac{(u-1)^2}{2u}$; closure under conjugation makes $p_1$ real, so $\sum_jv_j=m-p_1=\Lambda_1$. Hence $c_k=\sum_jw_ju_j^{\,k}$ for every $k\in\mathbb{Z}$, with $w_j=v_j/\Lambda_1$, and $v\bigl(1/\overline u\bigr)=\overline{v(u)}$. The same factorization gives $T_N(c)=AM_wA^{*}$ with $\bigl(M_w\bigr)_{i,\tau(i)}=\mu_iw(z_i)$. The weight $w$ vanishes only at $z=1$, and those columns can be removed; at $z\ne1$ on the unit circle, $v=1-\operatorname{Re}z>0$ and $\Lambda_1>0$ make $w>0$; a pair of values off the circle gives two off-diagonal entries $\mu w(z)$ and $\mu\overline{w(z)}$, with eigenvalues $\pm\mu\lvert w(z)\rvert\ne0$. The rest is as above. $\square$

**Remarks (manual derivation).** First, closure under $u\mapsto1/\overline u$ must hold with multiplicities; closure of the set of values is not enough: for the multiset $\{2,\tfrac12,\tfrac12\}$ one has $p_{-1}=\tfrac92\ne p_1=3$, and $T_2$ is not Hermitian. Second, $\Lambda_1>0$ cannot be dropped: when $\Lambda_1<0$ the values on the circle other than $1$ give negative eigenvalues. Third, $d$ is finite here; for the zeros of $\zeta$, $d$ is infinite, and no step above carries over. Fourth, this is the same mechanism as Hermite's classical theorem: for the Hankel quadratic form built from the Newton power sums of the roots of a polynomial, the positive and negative indices of inertia count the distinct real roots plus the pairs of conjugate roots, and the pairs of conjugate roots (the classical result of Hermite and Sylvester; a systematic account is M. G. Krein and M. A. Naimark, *Linear and Multilinear Algebra* **10**, 265–308, 1981, Russian original 1936; literature result); the Cayley coordinate replaces the unit circle by the real line. The pinned repository freezes the part "positive semidefinite if and only if all roots are real" (item 6 of [@prop-ch34-li-curvature-toeplitz]) and the unit-circle form of item 3 above ([@prop-ch34-finite-toeplitz-circle-criterion]), both without the count of inertia. We did not find the unit-circle form above stated verbatim in a source, and we claim no novelty.

**Relation to the Li sums.** By item 3 of [@prop-ch34-li-curvature-toeplitz], $\Lambda_n=\Lambda_1\sum_{j,k<n}c_{j-k}$: the Li sum of a finite family is exactly the reading of the curvature Toeplitz matrix at the all-ones vector. The Li sums test one vector at each size; the Toeplitz matrices test every vector and see everything at size $d$.

**Curves over finite fields (literature result and manual derivation).** Let $C$ be a smooth projective curve of genus $g$ over $\mathbb{F}_q$, let $N_n=\#C(\mathbb{F}_{q^n})$, and let $\alpha_1,\dots,\alpha_{2g}$ be the reciprocal roots of its $L$-polynomial; then $N_n=q^n+1-\sum_i\alpha_i^{\,n}$, and the multiset of reciprocal roots is closed under $\alpha\mapsto q/\alpha$ and under complex conjugation (A. Weil, 1948; literature result). Put $u_i=\alpha_i/\sqrt q$; these are closed under $u\mapsto1/\overline u$, and

$$
p_k=\frac{q^k+1-N_k}{q^{k/2}}\ (k\ge1),\qquad p_0=2g,\qquad N_n=q^n+1-q^{n/2}\bigl(2g-\Lambda_n\bigr)
$$

(manual derivation). There are at most $2g$ distinct values, so by item 2 above (with $N=2g\ge d$), "every $\lvert\alpha_i\rvert=\sqrt q$" is equivalent to the positive semidefiniteness of the $2g\times2g$ matrix $\bigl(p_{\lvert j-k\rvert}\bigr)$ built from $N_1,\dots,N_{2g-1}$ (manual derivation). The former is Weil's theorem (A. Weil, 1948; literature result), so this matrix is positive semidefinite for every curve. This is only a finite reformulation of Weil's theorem: the positivity comes from Weil's proof, not from the table.
:::

The part of item 3 above that reads "when the size is at least the number of distinct values, positive semidefinite if and only if all on the unit circle" is frozen in the pinned repository, in the following form; the count of inertia (item 2) and Hermiticity (item 1) remain manual derivations.

::: {.proposition #prop-ch34-finite-toeplitz-circle-criterion title="The Unit-Circle Criterion for a Finite Rotor Family" lean="D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.powerSum_toeplitz_posSemidef_of_norm_eq_one"}
Let $u_1,\dots,u_m$ be complex numbers (repetitions allowed), put $p_k=\sum_ju_j^{\,k}$ for $k\in\mathbb{Z}$, and for $N\ge1$ let $T_N=\bigl(p_{j-k}\bigr)_{0\le j,k<N}$. Here "positive semidefinite" means Hermitian with $x^{*}T_Nx\ge0$ for every $x\in\mathbb{C}^N$.

1. Suppose every $u_j\ne0$, there is a permutation $\sigma$ of the indices with $u_{\sigma(j)}=1/\overline{u_j}$ for every $j$, and the number of distinct values among $u_1,\dots,u_m$ is at most $N$. Then $T_N$ is positive semidefinite if and only if $\lvert u_j\rvert=1$ for every $j$.
2. If $\lvert u_j\rvert=1$ for every $j$, then $T_N$ is positive semidefinite for every $N\ge1$.
:::

::: proof
The existence of the permutation $\sigma$ is the same thing as closure of the multiset under $u\mapsto1/\overline u$, so the hypotheses of item 1 are those of [@rem-ch34-finite-toeplitz-inertia].

Item 2: when the moduli are $1$, $u_j^{-k}=\overline{u_j^{\,k}}$, so $p_{j-k}=\sum_iu_i^{\,j}\,\overline{u_i^{\,k}}$ and $T_N$ is a sum of $m$ positive semidefinite matrices of rank one. In Lean it is read as the moment matrix of a finitely supported measure on the unit circle, and the frozen [`circle_moment_toeplitz_posSemidef`](lean:D5/S3/Weil/TestFunctions/LiCurvatureCriterion.circle_moment_toeplitz_posSemidef) applies directly.

The "if" direction of item 1 is item 2. For "only if", take the entries of $x$ as the coefficients of a polynomial $P(w)=\sum_{b<N}x_bw^b$; then

$$
x^{*}T_Nx=\sum_j\overline{P\bigl(\overline{u_j}\bigr)}\;P\bigl(\overline{u_{\sigma(j)}}\bigr).
$$

If some value $z$ is off the unit circle, then $1/\overline z\ne z$. There are at most $N$ distinct values, so Lagrange interpolation gives a $P$ of degree less than $N$ that equals $1$ at $\overline z$, equals $-1$ at $1/z$, and vanishes at the conjugates of the other values. In the sum only the terms with $u_j=z$ and with $u_j=1/\overline z$ are nonzero, and each equals $-1$; hence $x^{*}T_Nx<0$ and $T_N$ is not positive semidefinite. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch34-toeplitz-versus-li-numbers title="Toeplitz Tests Against Li Sums: A Hypothetical Quartet, a Hybrid Finite Family, Zeta Itself, and a Genus-2 Curve"}
The numbers below were computed at 60 to 200 digits and rounded to the digits shown; the zero ordinates are numerical results (literature result, not formalized in this book).

**The hypothetical quartet $\tfrac{7}{10}\pm5i$, $\tfrac{3}{10}\pm5i$.** Here $d=4$ and $\kappa=2$. The curvature Toeplitz matrix $T_2(c)$ is positive semidefinite (least eigenvalue $0.0195853$); $T_3(c)$ already has one negative eigenvalue ($-1.68372\times10^{-6}$); $T_4(c)$ has exactly two (the least is $-1.01327\times10^{-5}$), in agreement with [@rem-ch34-finite-toeplitz-inertia]. The Li sum first turns negative only at $n=31$ ([@ex-ch34-zero-rotor-sagitta-numbers]); at $n=31$ the least eigenvalue of $T_{31}(c)$ is $-0.0798386$, at most $\Lambda_{31}/(31\Lambda_1)=-0.0385956$ (item 4 of [@prop-ch34-li-curvature-toeplitz]). With $r_k=i(2\rho_k-1)=\mp10\pm0.4i$ as in item 6 of [@prop-ch34-li-curvature-toeplitz], the $4\times4$ matrix $H$ has the two negative eigenvalues $-0.657744$ and $-0.00646136$.

**A hybrid finite family.** The off-line quartet $\tfrac12\pm0.1\pm14i$ together with the first $80$ pairs of actual zeros (in [@ex-ch34-zero-rotor-sagitta-numbers] its Li sum first turns negative at $n=8446$). The least eigenvalue of the curvature Toeplitz matrix is $1.36621\times10^{-21}$ for $N=7$ and $-1.10111\times10^{-26}$ for $N=8$. The results at 60 and at 120 digits agree in the digits shown; equivalently, $T_7(c)$ is positive definite while $\det T_8(c)=-2.86314\times10^{-83}<0$. So $T_8(c)$ already detects the off-line rotors; the price is a negative eigenvalue of order $10^{-26}$, whose sign can only be resolved if the curvatures $c_k$ are known with error far below $10^{-27}$. A late sign change has been traded for a tiny eigenvalue; there is no free test.

**Zeta itself.** Compute $\lambda_1,\dots,\lambda_{41}$ from the definition in item 2 of [@prop-ch34-li-sagitta-frozen] (by two independent methods: a Cauchy integral of $\operatorname{Log}\xi\bigl(\tfrac1{1-z}\bigr)$ over $\lvert z\rvert=\tfrac12$, and the Taylor series of $\log\xi$ at $s=1$ assembled from Stieltjes constants and polygamma values; they agree far beyond the digits shown), and form $c^{\mathrm{Li}}$: $c^{\mathrm{Li}}_1=0.999196807$, $c^{\mathrm{Li}}_2=0.996790337$. The least eigenvalue of $T_N(c^{\mathrm{Li}})$ is $8.03193\times10^{-4}$ for $N=2$, $2.24401\times10^{-10}$ for $N=4$, $3.72999\times10^{-25}$ for $N=8$ and $5.24343\times10^{-74}$ for $N=20$, all positive. This is a numerical fact for $N\le20$, consistent with the premise of item 5 of [@prop-ch34-li-curvature-toeplitz]; it is not a statement about all $N$, and it gives no new information about where the zeros lie.

**A genus-2 curve.** For $y^2=x^5+2x+1$ over $\mathbb{F}_3$: $N_1,N_2,N_3,N_4=7,15,19,83$ (by counting points), the $L$-polynomial is $1+3T+7T^2+9T^3+9T^4$, and the $N_3,N_4$ it predicts agree with the count. The $4\times4$ matrix $\bigl(p_{\lvert j-k\rvert}\bigr)$, built from $N_1,N_2,N_3$ only, has eigenvalues $0.185386$, $2.26672$, $5.73328$, $7.81461$, all positive. For contrast, a polynomial of the shape $1+15T^2+25T^4$ ($q=5$) gives the rotors $\pm i\varphi$, $\pm i\varphi^{-1}$ with $\varphi=\tfrac{1+\sqrt5}{2}$; then $p_1=p_3=0$ and $p_2=-6$, the eigenvalues of the matrix are exactly $10,10,-2,-2$, the two negative eigenvalues correspond to the two pairs of rotors off the unit circle, and the Li sum first turns negative at $n=4$ ($\Lambda_4=-10$). By Weil's theorem no curve has this $L$-polynomial (manual derivation).
:::

::: {.remark #rem-ch34-li-curvature-wiener-and-sign-changes title="Exact Consequences for Li Coefficients and Curvature Toeplitz Spectra: Strict Positive Definiteness, Linear-Logarithmic Growth, Wiener Mean-Square Non-Decay, and Infinitely Many Sign Changes (Manual derivation, literature result, and 70-digit numerical check)"}
**Sources.** Combining [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) with the symmetrically truncated Hadamard zero-sum representation $\lambda_n = \lim_{H\to\infty}\sum_{\lvert\operatorname{Im}\rho\rvert \le H} \bigl[1 - (1 - 1/\rho)^n\bigr]$ of [@rem-ch34-li-criterion-sagitta-literature] (rewritten in paired absolutely convergent form as $\sum_\rho [1 - T_n(1 - v_\rho)]$; X.-J. Li, *The positivity of a sequence of numbers and the Riemann hypothesis*, *J. Number Theory* **65**, 325–333, 1997, Theorem 1, [10.1006/jnth.1997.2137](https://doi.org/10.1006/jnth.1997.2137); E. Bombieri & J. C. Lagarias, *Complements to Li's criterion for the Riemann hypothesis*, *J. Number Theory* **77**, 274–287, 1999, §1 and Theorem 1, [10.1006/jnth.1999.2392](https://doi.org/10.1006/jnth.1999.2392)), this remark derives four exact structural consequences for $\lambda_n$ and the Li curvature sequence $c^{\mathrm{Li}}_k$. Write the distinct critical-line nontrivial zeros of $\zeta$ as $\rho = \tfrac12 + i\gamma$ ($\gamma \in \mathbb{R} \setminus \{0\}$, paired under $\pm\gamma$) with analytic multiplicity $m_\rho \ge 1$, zero rotor $u_\rho := 1 - \tfrac{1}{\rho} = e^{i\theta_\rho} \in S^1 \setminus \{1, -1\}$ (since $\tfrac{1}{\rho} \neq 0$, $\zeta(\tfrac12) \neq 0$ by [@prop-zeta-real-axis-sign], and $\rho \mapsto u_\rho$ is injective), sagitta $v_\rho := \tfrac{2}{1 + 4\gamma^2} \in (0, 2)$, and normalized atomic weight $w_\rho := \tfrac{m_\rho v_\rho}{\lambda_1} > 0$. By items 2 and 3 of [@prop-ch34-li-sagitta-frozen], $\sum_{\rho\;\text{distinct}} w_\rho = 1$, so $\mu_{\mathrm{Li}} := \sum_{\rho\;\text{distinct}} w_\rho\,\delta_{u_\rho}$ is a **purely atomic Borel probability measure** on $S^1$ with Fourier–Stieltjes moments $c^{\mathrm{Li}}_k = \int_{S^1} z^{-k}\,d\mu_{\mathrm{Li}}(z) = \sum_{\rho\;\text{distinct}} w_\rho \cos(k\theta_\rho) = \sum_{\rho\;\text{distinct}} w_\rho u_\rho^k$ ($k \in \mathbb{Z}$).

1. **Strict positive definiteness of every $T_N(c^{\mathrm{Li}})$ and strict positivity $\lambda_n > 0$ (manual derivation, using the classical infinitude of $\zeta$-zeros)**: For every $N \ge 1$ and $a = (a_0, \dots, a_{N-1})^\top \in \mathbb{C}^N$, setting $P_a(z) := \sum_{j=0}^{N-1} a_j z^j$ yields $a^* T_N(c^{\mathrm{Li}}) a = \sum_{\rho\;\text{distinct}} w_\rho \lvert P_a(u_\rho)\rvert^2 \ge 0$. Because $\zeta$ has infinitely many distinct nontrivial zeros (literature result) and $\rho \mapsto u_\rho$ is injective, $\operatorname{supp}(\mu_{\mathrm{Li}})$ is infinite; a polynomial $P_a$ of degree $< N$ vanishing at every $u_\rho$ must therefore satisfy $a = 0$. Hence **$T_N(c^{\mathrm{Li}}) \succ 0$ is strictly positive definite for every $N \ge 1$**, and evaluating at $a = \mathbf{1}_n$ yields **$\lambda_n > 0$ strictly for every $n \ge 1$** (even as $\lambda_{\min}(T_N(c^{\mathrm{Li}}))$ collapses super-exponentially to $0$ as $N \to \infty$; see [@rem-ch34-li-toeplitz-superexponential-collapse]).

2. **Linear-logarithmic growth versus the quadratic upper bound $\lambda_n \le n^2\lambda_1$ (literature result)**: While the unit-circle sagitta bound gives $0 < \lambda_n \le n^2\lambda_1$, by J. C. Lagarias (*Li coefficients for automorphic $L$-functions*, *Ann. Inst. Fourier* **57**(5), 1689–1740, 2007, [10.5802/aif.2311](https://doi.org/10.5802/aif.2311), §1 and Theorem 1.1 specialized to $\zeta(s)$ of degree $N = 1$, literature result), the proved Riemann Hypothesis then gives Li coefficients that grow only linearly-logarithmically:
   $$
   \lambda_n \;=\; \frac{n}{2}\ln n + \frac{\gamma_{\mathrm{EM}} - 1 - \ln(2\pi)}{2}\,n + O\!\bigl(\sqrt{n}\ln n\bigr) \qquad (n \to \infty),
   $$
   with linear coefficient $\frac{\gamma_{\mathrm{EM}} - 1 - \ln(2\pi)}{2} \approx -1.1303307008$, so $\lambda_n / (n^2\lambda_1) \sim \frac{\ln n}{2\lambda_1 n} \to 0$.

3. **Zero Cesàro mean, multiplicity-sensitive Wiener mean-square non-decay, and infinitely many sign changes of $c^{\mathrm{Li}}_k$ (manual derivation)**: Although $T_N(c^{\mathrm{Li}}) \succ 0$ and $\lambda_n > 0$ for all $N, n \ge 1$, the Li curvature sequence $c^{\mathrm{Li}}_k$ neither decays to $0$ nor stays nonnegative—precisely:
   $$
   \begin{aligned}
   \lim_{N\to\infty}\frac{1}{N}\sum_{k=0}^{N-1} c^{\mathrm{Li}}_k &= 0,\\
   W_{\mathrm{Li}} &:= \lim_{N\to\infty}\frac{1}{N}\sum_{k=0}^{N-1} \bigl(c^{\mathrm{Li}}_k\bigr)^2 \;=\; \sum_{\rho\;\text{distinct}} \left(\frac{m_\rho v_\rho}{\lambda_1}\right)^2 \;>\; 0,
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   \limsup_{k\to\infty} c^{\mathrm{Li}}_k &= 1,\\
   \liminf_{k\to\infty} c^{\mathrm{Li}}_k &\le -W_{\mathrm{Li}} \;<\; 0.
   \end{aligned}
   $$
   Consequently, $c^{\mathrm{Li}}_k$ takes **strictly negative values infinitely often** (the discrete second difference $\lambda_{k+1} - 2\lambda_k + \lambda_{k-1} = 2\lambda_1 c^{\mathrm{Li}}_k$ is negative infinitely often, so $(\lambda_n)$ is not globally convex). Moreover, just like Burnol's constant in [@rem-ch34-burnol-nbb-mollifier-literature], the Wiener limit $W_{\mathrm{Li}}$ carries squared multiplicities $m_\rho^2$: indexing positive zero ordinates with multiplicity and writing $a_j := v_j / \lambda_1$, one always has $W_{\mathrm{Li}} \ge 2\sum_{j=1}^\infty a_j^2$, with equality if and only if every nontrivial zero of $\zeta$ is simple.

   **Proof.** (a) For each distinct zero $\rho$, $u_\rho \in S^1 \setminus \{1\}$ implies $\bigl\lvert\frac{1}{N}\sum_{k=0}^{N-1} u_\rho^k\bigr\rvert \le \frac{2}{N\lvert 1 - u_\rho\rvert} \to 0$ with uniform bound $1$; since $\sum_{\rho\;\text{distinct}} w_\rho = 1 < \infty$, finite-tail splitting (dominated convergence) yields $\lim_{N\to\infty}\frac{1}{N}\sum_{k=0}^{N-1} c^{\mathrm{Li}}_k = 0$. (b) Since $c^{\mathrm{Li}}_k \in \mathbb{R}$, squaring and averaging gives $\frac{1}{N}\sum_{k=0}^{N-1} (c^{\mathrm{Li}}_k)^2 = \sum_{\rho\;\text{distinct}} w_\rho^2 + \sum_{\rho \neq \rho'} w_\rho w_{\rho'}\bigl(\frac{1}{N}\sum_{k=0}^{N-1} (u_\rho u_{\rho'}^{-1})^k\bigr)$; injectivity of $\rho \mapsto u_\rho$ implies $u_\rho u_{\rho'}^{-1} \in S^1 \setminus \{1\}$ for $\rho \neq \rho'$, so every off-diagonal average tends to $0$ while bounded by $1$, and dominated convergence over $\sum_{\rho,\rho'} w_\rho w_{\rho'} = 1 < \infty$ yields $W_{\mathrm{Li}} = \sum_{\rho\;\text{distinct}} w_\rho^2 > 0$ (an elementary proof of Wiener's lemma for purely atomic circle measures). (c) Given $\varepsilon \in (0, 1)$, choose a finite set $F$ of distinct zeros with $\sum_{\rho \notin F} w_\rho < \varepsilon / 4$; by item 1 of [@thm-torus-power-orbit-closure] (as in the recurrence step of [@rem-ch34-finite-rotor-li-criterion]), infinitely many $k \ge 1$ satisfy $\cos(k\theta_\rho) > 1 - \varepsilon / 4$ for all $\rho \in F$, giving $c^{\mathrm{Li}}_k > (1 - \varepsilon/4)^2 - \varepsilon/4 > 1 - \varepsilon$; together with $c^{\mathrm{Li}}_k \le 1$, this proves $\limsup_{k\to\infty} c^{\mathrm{Li}}_k = 1$. (d) Set $m := \liminf_{k\to\infty} c^{\mathrm{Li}}_k$ and pick any $\delta > -m$. Then there exists $K$ such that $-\delta \le c^{\mathrm{Li}}_k \le 1$ for all $k \ge K$, whence $(c^{\mathrm{Li}}_k + \delta)(1 - c^{\mathrm{Li}}_k) \ge 0$, i.e., $(c^{\mathrm{Li}}_k)^2 \le (1 - \delta) c^{\mathrm{Li}}_k + \delta$. Averaging over $0 \le k < N$ and letting $N \to \infty$ (the first $K$ terms vanish and the Cesàro mean tends to $0$) gives $W_{\mathrm{Li}} \le \delta$; letting $\delta \searrow -m$ establishes $\liminf_{k\to\infty} c^{\mathrm{Li}}_k \le -W_{\mathrm{Li}} < 0$. $\square$

4. **70-digit verification, first negative curvature index $k_* = 118$, and certified Wiener enclosure (`NUM`)**: Computing $\lambda_1, \dots, \lambda_{100}$ and $c^{\mathrm{Li}}_1, \dots, c^{\mathrm{Li}}_{99}$ by two independent 70-digit methods—the Stieltjes/polygamma Taylor expansion and Cauchy contour integration on $\lvert z\rvert = \tfrac12$—gives maximum absolute discrepancies of $1.27\times 10^{-39}$ (at $n = 100$) and $2.79\times 10^{-38}$ (at $k = 99$). The table below compares $\lambda_n$ against Lagarias's main term $M_n := \frac{n}{2}\ln n + \frac{\gamma_{\mathrm{EM}} - 1 - \ln(2\pi)}{2}n$ and the quadratic ratio $\lambda_n / (n^2\lambda_1)$ (rounded to six decimals):

   | $n$ | $\lambda_n$ | Main term $M_n$ | Difference $\lambda_n - M_n$ | Ratio $\lambda_n / (n^2\lambda_1)$ |
   | :---: | :---: | :---: | :---: | :---: |
   | **$1$** | $0.023096$ | $-1.130331$ | $+1.153426$ | $1.000000$ |
   | **$10$** | $2.279339$ | $+0.209618$ | $+2.069721$ | $0.986910$ |
   | **$20$** | $8.769277$ | $+7.350709$ | $+1.418568$ | $0.949232$ |
   | **$40$** | $30.477375$ | $+28.564361$ | $+1.913014$ | $0.824758$ |
   | **$60$** | $57.133100$ | $+55.010495$ | $+2.122605$ | $0.687154$ |
   | **$80$** | $85.961721$ | $+84.854609$ | $+1.107112$ | $0.581559$ |
   | **$100$** | $118.603775$ | $+117.225439$ | $+1.378336$ | $0.513532$ |

   - **First negative curvature index**: Arb interval arithmetic certifies term by term that $c^{\mathrm{Li}}_k > 0$ for every $1 \le k \le 117$ (with local minimum $c^{\mathrm{Li}}_{56} \approx +0.087586$ on $1 \le k \le 99$, a rebound to $c^{\mathrm{Li}}_{80} \approx +0.221951$, and $c^{\mathrm{Li}}_{117} \approx +0.00433299 > 0$) and certifies that **the first sign change occurs at $k_* = 118$**, where $c^{\mathrm{Li}}_{118} \approx -0.00586785 < 0$, witnessing the first loss of discrete convexity of $(\lambda_n)$ at $n = 118$.
   - **Certified Wiener enclosure and Cesàro convergence**: The first zero pair ($\gamma_1 \approx 14.134725$) alone supplies $2a_1^2 \approx 0.02342458$ (over two-thirds of the simple-zero baseline sum); summing the first $1{,}000$ positive zero ordinates (Arb-certified intervals agreeing with `mpmath.zetazero` to $5.0\times 10^{-65}$) gives $2\sum_{j=1}^{1000} a_j^2 \approx 0.0347766320$. Because $a_j$ is nonincreasing and $2\sum_{j=1}^\infty a_j = 1$, the omitted tail obeys $2\sum_{j > 1000} a_j^2 \le a_{1000}\bigl(1 - 2\sum_{j=1}^{1000} a_j\bigr) < 3.35\times 10^{-7}$, certifying the multiplicity-counted sum inside
     $$
     2\sum_{j=1}^{\infty} \left(\frac{v_j}{\lambda_1}\right)^2 \;\in\; \bigl[\,0.0347766320,\; 0.0347769668\,\bigr]
     $$
     (giving $W_{\mathrm{Li}} \ge 2\sum_{j=1}^\infty a_j^2 \ge 0.0347766320$ and $\liminf_{k\to\infty} c^{\mathrm{Li}}_k \le -0.0347766320$ without assuming zero simplicity; exact equality $W_{\mathrm{Li}} = 2\sum_{j=1}^\infty a_j^2$ holds if and only if all nontrivial zeros are simple, and in particular zero simplicity implies $W_{\mathrm{Li}} \in [0.0347766320,\; 0.0347769668]$). As a consistency check, the Cesàro mean and mean square evolve from $(0.907776,\, 0.830813) \to (0.588295,\, 0.437957) \to (0.379936,\, 0.235461)$ at $N = 20, 50, 100$ (exact Li coefficients) to $(0.071121,\, 0.062603) \to (0.005747,\, 0.040972)$ at $N = 500, 2000$ ($1{,}000$-zero cosine sum), tracking toward the mean limit $0$ and the simple-zero baseline $2\sum_{j=1}^\infty a_j^2 \approx 0.034777$.
:::

In [@ex-ch34-toeplitz-versus-li-numbers] the off-line rotors all sit very close to the unit circle, and the Li sums take a long time to turn negative. For a single pair of rotors the waiting time can be estimated exactly.

::: {.remark #rem-ch34-off-circle-pair-detection title="When a Pair of Rotors off the Unit Circle Makes the Li Sum Negative (Manual derivation)"}
**Manual derivation.** Let $\eta>0$ and $\phi$ be real, and take the four rotors $e^{\pm\eta\pm i\phi}$ (closed under conjugation and under $u\mapsto1/\overline u$; the rotors of a zero quartet $\rho,\overline\rho,1-\rho,1-\overline\rho$ have exactly this shape). Their Li sum is

$$
\Lambda_n=4\bigl(1-\cosh(n\eta)\cos(n\phi)\bigr).
$$

Let $n_*$ be the least positive integer with $\Lambda_n<0$.

1. **Upper bound.** $n_*\le7\left\lceil\dfrac1\eta\right\rceil$.
2. **The order cannot be improved.** Let $x_*$ be the root of $\cosh x\cos2x=1$ in $\bigl(\tfrac{3\pi}4,\pi\bigr)$, $x_*=2.4428863005\ldots$. If $\phi=2\eta$ and $0<\eta\le\pi-x_*$, then $n_*=\left\lfloor\dfrac{x_*}{\eta}\right\rfloor+1$.
3. **In zero coordinates.** For $\rho=\beta+i\gamma$, $\lvert u_\rho\rvert^2=1+\dfrac{1-2\beta}{\lvert\rho\rvert^2}$, so $\eta=\tfrac12\left\lvert\ln\left(1+\dfrac{1-2\beta}{\lvert\rho\rvert^2}\right)\right\rvert$, approximately $\dfrac{\lvert1-2\beta\rvert}{2\lvert\rho\rvert^2}$.

**Proof.** Item 1: let $L=\lceil1/\eta\rceil$. By Dirichlet's approximation theorem there is $1\le k\le7$ such that $kL\phi$ lies within $\tfrac{2\pi}{8}$ of $2\pi\mathbb{Z}$. For $n=kL$ we get $\cos n\phi\ge\cos\tfrac\pi4=\tfrac1{\sqrt2}$, while $n\eta\ge1$ gives $\cosh(n\eta)\ge\cosh1>1.543>\sqrt2$, so the product exceeds $1$. Item 2: let $f(x)=\cosh x\cos2x$. On $\bigl(0,\tfrac\pi4\bigr)$ the derivative of $\ln f$ is $\tanh x-2\tan2x<0$ (since $\tanh x<x<4x\le2\tan2x$) and $\ln f(0)=0$, so $f<1$; on $\bigl[\tfrac\pi4,\tfrac{3\pi}4\bigr]$, $\cos2x\le0$; on $\bigl(\tfrac{3\pi}4,\pi\bigr]$ both factors are positive and strictly increasing, so $f$ is strictly increasing and equals $1$ at $x_*$. Hence, within $(0,\pi]$, $f(x)>1$ holds exactly for $x\in(x_*,\pi]$. Now $\Lambda_n<0$ means $f(n\eta)>1$; the least $n$ with $n\eta>x_*$ is $\lfloor x_*/\eta\rfloor+1$, and then $n\eta\le x_*+\eta\le\pi$. Item 3: $\lvert u_\rho\rvert^2=\dfrac{(\beta-1)^2+\gamma^2}{\beta^2+\gamma^2}$. $\square$

Numerical check: item 1 holds for $20000$ random pairs $(\eta,\phi)$; for $\eta=0.1,0.03,0.01,0.003,0.001$ item 2 gives $n_*=25,82,245,815,2443$, in agreement with direct computation. For the hypothetical quartet $\tfrac7{10}\pm5i$, $\tfrac3{10}\pm5i$, $\eta=0.0079084$, the bound of item 1 is $889$ and the actual $n_*$ is $31$; for $\tfrac12\pm0.1\pm14i$ the bound is $13741$ and the actual $n_*$ is $88$. Item 1 holds for a single quartet only; in a finite family the nonnegative contributions of the other rotors can postpone the sign change much further (the $8446$ of [@ex-ch34-zero-rotor-sagitta-numbers]), and for a general finite family the same pigeonhole argument gives a bound that grows exponentially with the number of distinct phases. The closer an off-line quartet is to the critical line and the higher it sits, the smaller $\eta$ and the larger the bound of item 1; this is a statement about a single quartet, not about $\lambda_n$.
:::

The finite-field paragraph above says that the positive semidefiniteness of the Toeplitz matrices of a curve comes from Weil's theorem. For one concrete family of curves the pinned repository freezes Weil's inequality itself, in the following form.

::: {.proposition #prop-ch34-fermat-weil-bound-frozen title="Weil's Bound for Fermat Curves (Proof by Jacobi Sums)" lean="D5/S3/CharacterSums/Fermat/CharacterPointCount.projective_weil_bound"}
Let $F$ be a finite field, $q=\lvert F\rvert$, and let the integer $d\ge2$ divide $q-1$. Let $N$ be the number of points $[x:y:z]$ of the projective plane $\mathbb{P}^2(F)$ with $x^d+y^d=z^d$. Then

$$
\lvert N-(q+1)\rvert\le(d-1)(d-2)\sqrt q .
$$
:::

::: proof
Choose a complex multiplicative character $\chi$ of $F$ of exact order $d$ (it exists because $d\mid q-1$). The point count equals $q+1$ plus a sum of $(d-1)(d-2)$ Jacobi sums $J(\chi^i,\chi^j)$ with $1\le i,j<d$ and $i+j\ne d$. For each of them $\chi^i$, $\chi^j$ and $\chi^{i+j}$ are nontrivial, so $\lvert J(\chi^i,\chi^j)\rvert=\sqrt q$ ([`norm_jacobiSum`](lean:D5/S3/CharacterSums/Fermat/CharacterPointCount.norm_jacobiSum)), and the triangle inequality gives the bound. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch34-weil-toeplitz-hodge-index title="Where Toeplitz Positivity Comes From over Finite Fields: A Compression of the Intersection Form on C×C (Literature result and manual derivation)"}
**Literature result, not formalized in this book**, together with a manual derivation. Let $C$ be a smooth, projective, geometrically irreducible curve of genus $g$ over $\mathbb{F}_q$, $S=\overline C\times\overline C$ ($\overline C$ the base change to an algebraic closure), $F$ the $q$-Frobenius, $\Gamma_n\subset S$ the graph of $F^n$, $\Gamma_0=\Delta$ the diagonal, $f_1=\{x_0\}\times\overline C$, $f_2=\overline C\times\{y_0\}$. Literature facts used: (a) the Hodge index theorem for surfaces holds in every characteristic: if $H$ is ample and $D\cdot H=0$, then $D^2\le0$, with equality if and only if $D$ is numerically equivalent to zero (A. Grothendieck, *J. reine angew. Math.* **200**, 208–215, 1958, DOI [10.1515/crll.1958.200.208](https://doi.org/10.1515/crll.1958.200.208); R. Hartshorne, *Algebraic Geometry*, Theorem V.1.9); (b) $\Gamma_n\cdot\Delta=N_n$ ($n\ge1$), $\Delta^2=2-2g$, $\Gamma_n\cdot f_1=1$, $\Gamma_n\cdot f_2=q^n$, $f_1^2=f_2^2=0$, $f_1\cdot f_2=1$ (compare Hartshorne, Exercises V.1.9–1.10); (c) Weil's proof uses the Castelnuovo–Severi inequality (A. Weil, *Sur les courbes algébriques et les variétés qui s'en déduisent*, Hermann, 1948; A. Mattuck, J. Tate, *Abh. Math. Sem. Univ. Hamburg* **22**, 295–299, 1958, DOI [10.1007/BF02941959](https://doi.org/10.1007/BF02941959)).

**Manual derivation.** Write $p_0=2g$ and $p_m=\dfrac{q^m+1-N_m}{q^{m/2}}$ ($m\ge1$), the power sums of the last paragraph of [@rem-ch34-finite-toeplitz-inertia].

1. $\Gamma_j\cdot\Gamma_k=q^{\min(j,k)}N_{\lvert j-k\rvert}$, with the convention $N_0=2-2g$.
2. Let $\gamma_n=\Gamma_n-q^nf_1-f_2$. Then $\gamma_n\cdot f_1=\gamma_n\cdot f_2=0$ and $\gamma_j\cdot\gamma_k=-q^{(j+k)/2}p_{\lvert j-k\rvert}$.
3. Hence $e_j=q^{-j/2}\gamma_j$ satisfies $e_j\cdot e_k=-p_{\lvert j-k\rvert}$: for every $N$, the Toeplitz matrix $\bigl(p_{\lvert j-k\rvert}\bigr)_{0\le j,k<N}$ is exactly minus the Gram matrix of the intersection form on $e_0,\dots,e_{N-1}$.
4. Therefore $\bigl(p_{\lvert j-k\rvert}\bigr)_{0\le j,k<N}$ is positive semidefinite for every $N$.

**Proof.** Item 1: let $j\ge k$ and let $\varphi=F^k\times1$, a finite morphism of degree $q^k$. In local coordinates $\Gamma_m$ is given by $y=x^{q^m}$, and its pullback $y=x^{q^{m+k}}$ is reduced, so $\varphi^{*}\Gamma_{j-k}=\Gamma_j$ and $\varphi^{*}\Delta=\Gamma_k$; the projection formula gives $\Gamma_j\cdot\Gamma_k=q^k\,(\Gamma_{j-k}\cdot\Delta)$, and (b) finishes. Item 2: by (b), $\gamma_n\cdot f_1=1-1=0$ and $\gamma_n\cdot f_2=q^n-q^n=0$; hence $\gamma_j\cdot\gamma_k=\Gamma_j\cdot\gamma_k=\Gamma_j\cdot\Gamma_k-q^k-q^j$, and item 1 together with $q^{m/2}p_m=q^m+1-N_m$ (for $m=0$, $N_0-2=-2g$) gives the formula. Item 3 follows by dividing by $q^{(j+k)/2}$. Item 4: $f_1+f_2$ is ample and every $e_j$ is orthogonal to it, so by (a) the intersection form is negative semidefinite on the real span of the $e_j$. $\square$

So the chain is: the intersection form is negative semidefinite on the orthogonal complement of $f_1+f_2$ (Hodge index) $\Rightarrow$ every $\bigl(p_{\lvert j-k\rvert}\bigr)_{j,k<N}$ is positive semidefinite $\Rightarrow$ every $\lvert\alpha_i\rvert=\sqrt q$ $\Rightarrow$ $\lvert N_n-q^n-1\rvert\le2gq^{n/2}$. The second step takes $N=2g$ and uses the closure of $u_i=\alpha_i/\sqrt q$ under $u\mapsto1/\overline u$ from the finite-field paragraph above (literature result) together with item 1 of [@prop-ch34-finite-toeplitz-circle-criterion]. The $2\times2$ principal submatrix on the indices $\{0,n\}$ is $\begin{pmatrix}2g&p_n\\p_n&2g\end{pmatrix}$; its positive semidefiniteness is exactly $\lvert N_n-q^n-1\rvert\le2gq^{n/2}$, and the divisor classes involved (the diagonal, $\Gamma_n$ and the two fibres) are the ones used in the proofs of Weil, Mattuck–Tate and Grothendieck. This has the same shape as the proof of item 5 of [@prop-ch34-li-curvature-toeplitz], which also uses only the $2\times2$ principal submatrix on the indices $0$ and $n$. By the equality case of (a), null vectors of the Gram matrix give numerical relations among the $e_j$; for example, on an elliptic curve $e_2-p_1e_1+e_0$ is numerically zero, a shadow of $F^2-aF+q=0$. We did not find this Toeplitz form stated verbatim in the literature, and we claim no novelty.

**Example (point counts and exact arithmetic, manual derivation).** The elliptic curve $y^2=x^3+x+1$ over $\mathbb{F}_5$: $N_1,N_2,N_3=9,27,108$, $a=q+1-N_1=-3$, $p_1=-3/\sqrt5$, $p_2=-\tfrac15$. The principal submatrix $\begin{pmatrix}2&-3/\sqrt5\\-3/\sqrt5&2\end{pmatrix}$ on the indices $\{0,1\}$ has determinant $4-\tfrac95=\tfrac{11}5>0$: this is Hasse's bound $\lvert a\rvert\le2\sqrt5$ in $2\times2$ form. The Gram matrix of $e_0,e_1,e_2$ has the eigenvalues $-\tfrac{19}5$, $-\tfrac{11}5$ and $0$ exactly, and the null vector is $(1,-p_1,1)$.

**Relation to [@prop-ch34-fermat-weil-bound-frozen] (manual derivation, using literature results).** Let $d\ge3$ with $d\mid q-1$; then the characteristic of $\mathbb{F}_q$ does not divide $d$, and the plane curve $x^d+y^d=z^d$ is smooth of genus $g=\tfrac{(d-1)(d-2)}2$ (literature result). Since $d\mid q^n-1$, the proposition applies to every $\mathbb{F}_{q^n}$ and gives $\lvert p_n\rvert\le2g$ ($n\ge1$). By the rationality of the zeta function (F. K. Schmidt, *Math. Z.* **33**, 1–32, 1931; literature result), $\sum_{n\ge1}p_nz^n=\sum_i\dfrac{u_iz}{1-u_iz}$; the coefficients on the left are bounded, so the right-hand side has no pole in $\lvert z\rvert<1$ and $\lvert u_i\rvert\le1$; closure under $u\mapsto1/\overline u$ gives $\lvert u_i\rvert=1$, and item 2 of [@prop-ch34-finite-toeplitz-circle-criterion] makes every $\bigl(p_{\lvert j-k\rvert}\bigr)_{j,k<N}$ positive semidefinite. This route goes through Jacobi sums, not through the Hodge index theorem, and covers only this family of curves.

**What is missing for $\zeta$ (literature result and commentary).** For $\zeta$ no surface is known that plays the role of $\overline C\times\overline C$: no lattice with an intersection form is known in which $-T_N(c^{\mathrm{Li}})$ is the Gram matrix of some family of classes, and there is no corresponding Hodge index theorem (the frozen theorem [@conj-riemann-hypothesis] does not construct a surface analogue of $\overline C\times\overline C$, proceeding instead via chains of theta lifts on definite unitary groups and Bost's slope inequality). Weil proved that the Riemann hypothesis is equivalent to the positivity of a quadratic functional built from the explicit formula (A. Weil, *Sur les « formules explicites » de la théorie des nombres premiers*, Comm. Sém. Math. Univ. Lund, 1952; literature result); this is another equivalent reformulation, and classical RH is proved by the frozen theorem [@conj-riemann-hypothesis]. The finite-field argument above only shows where positivity comes from in that setting; it does not provide a route for $\zeta$.
:::

Each of the statements above either concerns finite families or is an equivalent reformulation for zeta; none of them decides whether all the zeros of zeta lie on the critical line, and classical RH is proved by the frozen theorem [@conj-riemann-hypothesis].

With single-step rotor derivatives and one-dimensional product integrals unified, we arrive at the architectural crown of calculus: exterior differentiation and the generalized Stokes theorem on curved manifolds.

### Integral-operator limit of the high Li–Cayley tail {#sec-ch34-li-cayley-tail-operator}

**Hand derivation of the tail kernel.** By the frozen declaration [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), each nontrivial zero is $\rho=1/2+i\gamma$, so $1-1/\rho$ lies on the unit circle. Count positive ordinates $\gamma$ with multiplicity and put $a(\gamma)=2\arctan(1/(2\gamma))$. Fix an integer $r\ge1$ and a cutoff ratio $\Lambda>0$. For $0\le j,k<n$, form the matrix

$$
M_{n,\Lambda}^{(r)}[j,k]
=2\sum_{\gamma>\Lambda n}(\gamma^2+1/4)^{-r}\cos((j-k)a(\gamma)).
$$

The $r=1$ weight is proportional to the Li curvature weight of [@prop-ch34-li-curvature-toeplitz]. The matrix is positive semidefinite because every positive ordinate contributes the sum of two real rank-one matrices. Embed $n^{2r-2}M_{n,\Lambda}^{(r)}/\log n$ in $L^2[0,1]$ using the orthonormal vectors $\sqrt n\,1_{[j/n,(j+1)/n)}$, with zero action on their orthogonal complement. In trace norm the resulting operator equals

$$
\mathcal K_{r,\Lambda}+\frac{1}{\log n}\mathcal L_{r,\Lambda}
+O_{r,\Lambda}(n^{-1}),
$$

where, for $h=x-y$, the two kernels are

$$
K(h)=\frac{1}{\pi}\int_0^{1/\Lambda}v^{2r-2}\cos(hv)\,dv,\qquad
L(h)=\frac{1}{\pi}\int_0^{1/\Lambda}v^{2r-2}
\log\!\frac{1}{2\pi v}\cos(hv)\,dv.
$$

The factor $n$ from the two grid basis functions makes the step-kernel normalization $n^{2r-1}/\log n$. Write the step kernel at height $t$ using the two rank-one projectors for the unit functions $x\mapsto e^{\mathrm{i}\lfloor nx\rfloor a(t)}$ and its conjugate. For unit functions $u,v$, the trace norm of their projector difference is at most $2\|u-v\|_2$, by splitting the difference into two rank-one terms. Hence the derivative of the weighted projector sum has trace norm $O_r(t^{-2r-1}+nt^{-2r-2})$.

The classical Riemann–von Mangoldt formula gives the positive zero count with multiplicity $N(t)=\frac{t}{2\pi}(\log(t/(2\pi))-1)+O(\log t)$. Stieltjes integration by parts against its error term gives a trace-norm bound of $O_{r,\Lambda}(n^{-2r}\log n)$ before normalization. The boundary term uses $N(\Lambda n)$ for the strict cutoff. Under the smooth counting density, replace the weight by $t^{-2r}$ and the two functions by $e^{\pm\mathrm{i}nx/t}$. The error in each exponent is $O(t^{-1}+nt^{-3})$ uniformly in $x$. The same projector estimate therefore gives a normalized error $O_{r,\Lambda}(1/n)$. The substitution $v=n/t$ gives the two displayed kernels.

The leading operator has trace $\Lambda^{1-2r}/[\pi(2r-1)]$ by integrating the positive sine and cosine features. At $r=1$ its kernel is $\sin(h/\Lambda)/(\pi h)$, with the diagonal value obtained by continuity. This is the standard time and band restriction kernel on the unit interval. For every fixed eigenvalue index the operator norm estimate gives convergence of the scaled matrix eigenvalue to the corresponding eigenvalue of the leading operator.

**Eigenvalues in the small-band limit.** Normalize $\mathcal K_{r,\Lambda}$ by its trace and recenter its time interval at zero. Put $b=1/\Lambda$ and give $u\in[-1,1]$ the law $d\mu_r(u)=(2r-1)|u|^{2r-2}\,du/2$. The trace-one operator is $F_b^*F_b$, where $F_b$ takes the Fourier integral of a time function against $e^{-\mathrm{i}bux}$. Let $h_j^{\rm time}$ and $h_j^{\rm freq}$ be the squared norms of the monic degree-$j$ orthogonal polynomials for Lebesgue measure on $[-1/2,1/2]$ and for $\mu_r$. For each fixed $j\ge0$, its $(j+1)$-st largest eigenvalue is

$$
\frac{h_j^{\rm time}h_j^{\rm freq}}{(j!)^2}\,
b^{2j}\bigl(1+O_{r,j}(b^2)\bigr),\qquad
h_j^{\rm time}=\frac{1}{(2j+1)\binom{2j}{j}^2}.
$$

Expand the Fourier operator into the rank-one terms $(-\mathrm{i}b)^m\,|u^m\rangle\langle x^m|/m!$. The norm of its $k$-th exterior power is the product of its largest $k$ singular values. The unique lowest-order term uses degrees $0,\ldots,k-1$. Its two wedge norms are the square roots of the corresponding moment Gram determinants. The only term one order higher replaces $k-1$ by $k$. Time and frequency reflection place that term in the opposite parity block on both sides, so it does not change the leading norm at relative order $b$. All further terms are bounded by absolute convergence of the rank-one series. Taking consecutive exterior-power ratios gives the displayed law.

The frequency moments of even order $2m$ are $(2r-1)/(2r-1+2m)$ and the odd moments vanish. Thus the second eigenvalue is $C_rb^2+O_r(b^4)$ with $C_r=(2r-1)/(12(2r+1))$, and the third starts with $(2r-1)b^4/[180(2r+3)(2r+1)^2]$. The top eigenvalue is $1-C_rb^2+O_r(b^4)$. To see its coefficient directly, expand the normalized kernel through order $b^2$ and take its constant-vector quadratic form. The normalized second moment of $(x-y)$ on the unit square is $1/6$, and the constant eigenvalue is isolated by a unit gap at $b=0$.

**A growing cutoff with relative errors at each eigenvalue.** Now cut the actual tail at $T$ with $n,T\to\infty$ and $b=n/T\to0$. Set $p=2r-1$ and $L=\log(T/(2\pi))$. Use the uniform time measure at $x_j=(j-(n-1)/2)/n$. Use the tail probability measure $\nu_T$ at $u=\pm T a(\gamma)$, with weights proportional to $(\gamma^2+1/4)^{-r}$ for $\gamma>T$. The actual tail matrix divided by its trace is exactly $F_b^*F_b$ for these two measures. In the time basis $\sqrt n\,1_{\{x_j\}}$, its entries are $n^{-1}\int e^{\mathrm{i}b(x_j-x_k)u}\,d\nu_T(u)$.

For fixed integer $m\ge0$, the same counting estimate gives the unnormalized $2m$-th frequency moment

$$
\frac{T^{-p}}{\pi}
\left(\frac{L}{p+2m}+\frac{1}{(p+2m)^2}\right)
+O_{r,m}(T^{-p-1}\log T).
$$

Dividing by the $m=0$ expression gives $p/(p+2m)$ plus its negative $p$ derivative divided by $L$, with error $O_{r,m}(L^{-2}+T^{-1})$. The norm of each fixed-degree monic orthogonal polynomial depends smoothly on the moments through a ratio of two positive Gram determinants. Its frequency factor is therefore $h_j(p)-h'_j(p)/L+O_{r,j}(L^{-2}+T^{-1})$. The limiting norm is

$$
h_j(p)=\frac{p}{p+2j}\binom{j+p/2-1}{\lfloor j/2\rfloor}^{-2}.
$$

Indeed for $j=2k+e$, $e\in\{0,1\}$, the monic polynomial is $u^eQ_k(u^2)$. After the substitution $v=u^2$ its norm uses the weight $(p/2)v^{p/2+e-1}$ on $[0,1]$. The shifted Jacobi norms give the formula.

The exterior-power estimate is uniform for these time and frequency measures, since the supports stay bounded and each fixed-order limiting Gram determinant is positive. The midpoint time moments differ from the continuous ones by $O_j(n^{-2})$. Thus the actual $(j+1)$-st trace-normalized eigenvalue is

$$
\frac{h_j^{\rm time}h_j(p)}{(j!)^2} b^{2j}
\left[
1-\frac{h_j'(p)}{Lh_j(p)}
+O_{r,j}\!\left(b^2+n^{-2}+L^{-2}+T^{-1}\right)
\right].
$$

For the second eigenvalue one can keep the exact midpoint time factor $(1-n^{-2})/12$. Its relative logarithmic correction is $-2/[p(p+2)L]$. The estimate is relative to the individual eigenvalue even when its magnitude is below the absolute kernel error of the fixed-ratio limit.

**Exact midpoint factors and the next Li–Cayley bandwidth term.** For a fixed eigenvalue index $j\ge0$, take $n,T\to\infty$ and $b=n/T\to0$. Put $p=2r-1$ and $L=\log(T/(2\pi))$. The squared norm $h_j^{(n)}$ of the monic degree-$j$ polynomial for the uniform time midpoint law is exact for $j<n$:

$$
h_j^{(n)}
=\frac{(j!)^4}{(2j)!(2j+1)!}
\prod_{\ell=1}^j\left(1-\frac{\ell^2}{n^2}\right).
$$

To see this, use integer nodes $x=0,\ldots,n-1$ before scaling. Set $Q_j(x)=(x)_{\downarrow j}(x-n)_{\downarrow j}$, where the subscript denotes the falling factorial. The polynomial $P_j=j!\Delta^j Q_j/(2j)!$ is monic. Summation by parts transfers the $j$ forward differences to $j$ backward differences of a test polynomial. The boundary terms vanish because $Q_j$ vanishes at $0,\ldots,j-1$ and $n,\ldots,n+j-1$. This proves orthogonality to all lower degrees. On testing against $P_j$, the backward difference is $j!$. The weight sum is

$$
\sum_{y=j}^{n-1}(-1)^jQ_j(y)
=(j!)^2\sum_{y=j}^{n-1}\binom{y}{j}\binom{n+j-1-y}{j}
=(j!)^2\binom{n+j}{2j+1}.
$$

Multiplying the resulting norm on integer nodes by $n^{-2j-1}$ accounts for the scale of the monic polynomial and the probability weights. Expanding the binomial gives the product above.

For either even time or even frequency law, let $S_k$ be the sum of the first $k$ monic recurrence coefficients $h_\ell/h_{\ell-1}$. Use the midpoint time law and the limiting frequency law $(p/2)|u|^{p-1}\,du$ to form

$$
\begin{aligned}
S_k^x(n)
&=\left(1-\frac{1}{4n^2}\right)\frac{k(k+1)}{8(2k+1)}
-\frac{k(k+1)(2k+1)}{96n^2},\\
S_k^u(p)&=\frac{m(k+p/2-m)}{k+p/2},
\qquad m=\left\lfloor\frac{k+1}{2}\right\rfloor,\qquad
A_k=S_k^x(n)S_k^u(p).
\end{aligned}
$$

The first sum follows from the product for $h_\ell^{(n)}$, whose consecutive ratio is $(1-\ell^2/n^2)\ell^2/[4(4\ell^2-1)]$. The second follows by taking the coefficient of $u^{k-1}$ in the monic degree-$(k+1)$ polynomial, using the shifted Jacobi polynomial in $u^2$. In either recurrence this coefficient is $-S_k$. Set

$$
C_0=0,\qquad C_1=A_1/2,\qquad
C_k=\frac{A_k}{k(k+1)}+\frac{A_{k-1}}{(k-1)k}\quad(k\ge2).
$$

Then the $(j+1)$-st eigenvalue of the actual trace-normalized matrix is

$$
\lambda_j
=\frac{b^{2j}h_j^{(n)}h_j(p)}{(j!)^2}
\left[
1-\frac{h'_j(p)}{Lh_j(p)}-2(C_{j+1}-C_j)b^2
+O_{r,j}\left(b^4+\frac{b^2}{L}+L^{-2}+T^{-1}\right)
\right].
$$

Here $h_j(p)$ is the limiting frequency norm from the growing-cutoff expansion. For the bandwidth correction, expand the $k$-th exterior power of the Fourier operator. The set of degrees $0,\ldots,k-1$ gives the lowest-order rank-one term. The term one order higher lies in the opposite reflection block. At two orders higher, replace degree $k-1$ by $k+1$, or the two degrees $k-2,k-1$ by $k-1,k$. Their projections onto the leading wedge direction have coefficients $S_k$ and $-S_{k-1}$ on each side. The factorial ratios are $1/[k(k+1)]$ and $1/[(k-1)k]$, and the common relative Fourier phase is $-1$. Only the first replacement occurs for $k=1$.

After dividing the leading block by its lowest power of $b$, its top singular value has a simple positive limit and a relative correction $-C_k b^2$. Reflection leaves the next error in this block of order $b^4$. Bounded support gives a uniform bound for the series remainder, and the fixed-degree moment Gram determinants are bounded away from zero for large $n,T$. The other block has order $b$ after the same division. The consecutive squared singular-value product ratio therefore contributes $-2(C_{j+1}-C_j)b^2$. The actual frequency recurrence sums differ from the limiting ones by $O_{r,j}(L^{-1})$, which contributes the mixed error $O_{r,j}(b^2/L)$. The factor $h_j^{(n)}$ and the time recurrence sums retain the finite midpoint dependence exactly.

**The smooth counting law and relative error.** All corrections from the smooth zero-counting density can be kept together. Set $\eta=(L+1/p)^{-1}$, let $d\mu_p=(p/2)|u|^{p-1}\,du$ on $[-1,1]$, and replace the actual frequency law $\nu_T$ by the probability law

$$
d\bar\nu_T=\frac{L-\log|u|}{L+1/p}\,d\mu_p
=d\mu_p-\eta\,\partial_p(d\mu_p).
$$

The density is positive for $L>0$ and has total mass one because $\int-\log|u|\,d\mu_p=1/p$. For any nonnegative integer $d$, the moment difference between the two laws is $O_r(T^{-1})$ uniformly in $d$. For even $d$, the unnormalized zero-counting test is $f(t)=(t^2+1/4)^{-r}[Ta(t)]^d$. This is decreasing and at most $t^{-2r}$. Strict-tail Stieltjes integration by parts bounds the error by a constant times $f(T)\log T+\int_T^\infty(-f')\log t\,dt$. A further integration by parts gives the uniform bound $O_r(T^{-2r}\log T)$. In the smooth integral put $y=T/t$. The bound $0\le y^d-[Ta(t)]^d=O(dy^d/t^2)$ and the weight error $O_r(t^{-2r-2})$ together contribute $O_r(T^{-2r-1}\log T)$ because $(1+d)/(2r+d+1)$ is bounded. Changing variables to $y$ gives the displayed law after division by the total mass, of order $T^{1-2r}\log T$. Odd moments vanish.

Let $K_{\sigma,b}=F_{\sigma,b}^*F_{\sigma,b}$ denote the trace-one midpoint matrix with frequency law $\sigma$. For fixed $k$, the exterior power $\bigwedge^k K_{\sigma,b}$ is a double series in increasing degree sets $\alpha,\beta$ from the two Fourier expansions. Each term is a bounded time rank-one operator times the frequency determinant $\det(\int u^{\alpha_i+\beta_\ell}\,d\sigma)_{i,\ell=1}^k$ and a coefficient of magnitude $b^{|\alpha|+|\beta|}/(\alpha!\beta!)$. Here $|\alpha|$ is the sum of the degrees and $\alpha!$ is the product of their factorials. The determinant difference between the two laws is $O_{r,k}(T^{-1})$ by expanding the determinant and telescoping each product. The first power of $b$ is $b^{k(k-1)}$, and division by that power leaves an absolutely summable series for $0<b\le1$. Thus the exterior-power difference in trace norm is $O_{r,k}(b^{k(k-1)}T^{-1})$.

For sufficiently small $b$, the largest eigenvalue of the effective exterior power is bounded below by a positive constant times $b^{k(k-1)}$. Its lowest term is rank one and proportional to the two moment Gram determinants, which stay positive for fixed $k$ and large $n,T$. The largest exterior-power eigenvalue is the product of the first $k$ eigenvalues. Taking consecutive product ratios therefore gives, for every fixed $j$,

$$
\lambda_j(K_{\nu_T,b})
=\lambda_j(K_{\bar\nu_T,b})\bigl(1+O_{r,j}(T^{-1})\bigr).
$$

The relative estimate holds even when $b$ tends to zero rapidly. Let $P_j(p)$ be the monic degree-$j$ orthogonal polynomial under $\mu_p$. Differentiating its orthogonality shows that the first change of the monic polynomial under $d\mu_p-\eta\,\partial_p(d\mu_p)$ is $-\eta\partial_pP_j$. Substitution in the norm gives the frequency factor

$$
h_j(p)-\eta h_j'(p)-\eta^2\|\partial_pP_j\|_{\mu_p}^2
+O_{r,j}(\eta^3+T^{-1}).
$$

The quadratic coefficient is zero for $j=0,1$ and strictly negative for $j\ge2$, since the coefficient $-S^u_{j-1}$ of $u^{j-2}$ has a nonzero $p$ derivative. Put $D_j=C_{j+1}-C_j$ and $G_j=h_j'/h_j$. In the eigenvalue divided by its leading factor $b^{2j}h_j^{(n)}h_j(p)/(j!)^2$, the $\eta b^2$ coefficient is $2(\partial_pD_j+G_jD_j)$. This follows by changing the frequency moments by $-\eta$ times their $p$ derivatives in the bandwidth term and multiplying by the frequency norm. With the displayed quadratic term retained, the relative remainder is $O_{r,j}(\eta^3+\eta^2b^2+b^4+T^{-1})$.

## 30.3.3 Zero-Error Finite-Mesh Stokes Exactness on `1—3—3—1`, a Three-Line Gauss–Bonnet Proof, and Non-Abelian Surface Whiskering {#sec-ch34-30-3}

Conventional numerical analysis teaches a deeply ingrained habit of thought: *"Continuum calculus is exact, whereas partitioning a curved surface into a finite mesh makes the discretized Stokes's theorem $\int_{\partial\Sigma}\omega = \int_\Sigma d\omega$ carry an $\mathcal{O}(h^2)$ error that disappears only in the infinite-refinement limit $h \to 0, M \to \infty$."*

Viewed inside the **`1—3—3—1` Clifford–cochain complex** of [§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling) and [§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field), one can see exactly where that error goes: **the Fundamental Theorem of Calculus and the generalized Stokes theorem are not analytic approximations granted by $\epsilon \to 0$, but pure combinatorial topological identities of cellular gluing—once differential forms are formulated natively as cochains on minimal circular-arc bodies, finite-mesh Stokes holds with identically zero discretization error at any coarse halting aperture (even on an $M = 4$ octant mesh of an entire hemisphere!)** This is the standard fact about Whitney cochains and discrete exterior calculus; the error has not vanished but has moved into integrating the continuous $1$-form exactly along each edge to obtain the cochain (the octant example below does precisely this, edge by edge, analytically).

Working across Pascal's palindromic grade ladder $\binom{3}{0} : \binom{3}{1} : \binom{3}{2} : \binom{3}{3} = 1 : 3 : 3 : 1$ on a cellular complex $\mathcal{K}$ (Hirani 2003; Desbrun et al. 2005 Discrete Exterior Calculus, literature result), let us cleanly separate **unordered Abelian cancellation** from **basepoint-anchored non-Abelian surface holonomy**:

### 30.3.3.1 Abelian Cochains and Spherical Excess: Unordered Shared-Dart Cancellation, Zero-Error Stokes, and Three-Line Gauss–Bonnet {#1-abelian-cochains-and-spherical-excess-unordered-shared-dart-cancellation-zero-error-stokes-and-three-line-gaussbonnet}

Tile a compact oriented surface patch $\Sigma$ seamlessly with $M \ge 1$ minimal circular-arc bodies (spherical triangles bounded by great-circle arcs) $\{\Delta\mathcal{T}_k\}_{k=1}^M$, and assign to each oriented dart $e_{AB}$ an Abelian-group-valued $1$-cochain circulation $\Phi_\epsilon(e_{AB}) \in A$ obeying orientation reversal $\Phi_\epsilon(e_{BA}) = -\Phi_\epsilon(e_{AB})$. Defining the $2$-cochain curvature flux on each cell by $(d_\epsilon\Phi_\epsilon)(\Delta\mathcal{T}_k) := \sum_{e \subset \partial\Delta\mathcal{T}_k} \Phi_\epsilon(e)$ (whose single-cell oriented spherical-triangle phase excess in projective pure-state geometry is locked by the three-point Bargmann Bloch trace theorem [`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch); cf. [§29.7](ch34-s06-berry-sectors-and-path-integrals.md#sec-ch34-berry-sector-volume-and-path-integral)) and summing across all $M$ cells, every shared interior arc $e_{\mathrm{int}}$ is traversed once as $e_{AB}$ and once as its opposite dart $e_{BA}$ by the two incident faces (mirroring the opposite-dart boundary operator `R.boundary` in Clause 4 of [@thm-ch34-arc-rotor-calculus-and-finite-stokes], whose frozen form is over $\mathbb{Z}/2$; the real-coefficient version here is derived by hand):

$$
\Phi_\epsilon(e_{AB}) + \Phi_\epsilon(e_{BA}) = 0 \quad \Longrightarrow \quad \sum_{k=1}^{M} (d_\epsilon\Phi_\epsilon)(\Delta\mathcal{T}_k) \equiv \sum_{e \subset \partial\Sigma} \Phi_\epsilon(e)!
$$

No $\mathcal{O}(\epsilon^2)$ truncation remainder exists on either side, and summation order is completely immaterial! Ascending one grade further to a tetrahedral 3-cell $\Delta^3 = [v_0, v_1, v_2, v_3]$, each of its six edges appears twice with opposite orientations across the four boundary faces, locking in **exact finite-aperture nilpotency** (Clause 5 `tetra_defects_incidence_repair_and_exactness` of [@thm-ch34-arc-rotor-calculus-and-finite-stokes]):

$$
(d_\epsilon^2 \omega)(\Delta^3) = \omega(\partial^2\Delta^3) \equiv 0 \quad \Longleftrightarrow \quad \partial^2\Delta^3 = 0.
$$

Better still, apply this coordinate-free gluing to any compact oriented triangulated surface $\Sigma$ tiled by $F = M$ constant-curvature spherical triangles $\Delta\mathcal{T}_k$ bounded by great-circle geodesic arcs (edge geodesic curvature $\kappa_g \equiv 0$), having $E = E_{\mathrm{int}} + E_\partial$ edges and $V = V_{\mathrm{int}} + V_\partial$ vertices (with $V_\partial = E_\partial$ around closed boundary loops). What takes pages of Christoffel symbols in classical differential geometry—the **Gauss–Bonnet theorem**—collapses on a finite circular-arc mesh into a **limit-free, three-line combinatorial identity** (manual derivation taking Girard's formula for a single spherical triangle (A. Girard 1629, `Literature`) as input; cf. Regge 1961):

* **Line 1 (Half-edge incidence double counting)**: Across $F$ triangles there are $3F$ half-edges, covering every interior edge twice and every boundary edge once, so $3F = 2E_{\mathrm{int}} + E_\partial$;
* **Line 2 (Vertex regrouping of Girard spherical excess)**: Summing Girard's excess $\Omega(\Delta\mathcal{T}_k) = (\alpha_{k,1} + \alpha_{k,2} + \alpha_{k,3}) - \pi$ over all $F$ faces and regrouping angles at interior vertices ($2\pi$ per $v \in V_{\mathrm{int}}$) and boundary vertices ($\pi - \theta_{\mathrm{ext}}(v)$ per $v \in V_\partial$, where $\theta_{\mathrm{ext}}(v)$ is the discrete exterior turning angle) gives

  $$
  \sum_{k=1}^{F} \Omega(\Delta\mathcal{T}_k) = 2\pi V_{\mathrm{int}} + \sum_{v \in V_\partial}\bigl(\pi - \theta_{\mathrm{ext}}(v)\bigr) - \pi F = \bigl(2V_{\mathrm{int}} + V_\partial - F\bigr)\pi - \sum_{v \in V_\partial}\theta_{\mathrm{ext}}(v);
  $$

* **Line 3 (Substitution into $\chi(\Sigma) = V - E + F$)**: Substituting $V_{\mathrm{int}} = V - E_\partial$ and $-F = 2F - 3F = 2F - (2E_{\mathrm{int}} + E_\partial)$ reduces the integer prefactor identically to $2(V - E_\partial) + E_\partial + 2F - 2E_{\mathrm{int}} - E_\partial = 2(V - E + F) = 2\chi(\Sigma)$, yielding the **exact finite-mesh Gauss–Bonnet identity**:

  $$
  \sum_{k=1}^{F} \Omega(\Delta\mathcal{T}_k) + \sum_{v \in V_\partial} \theta_{\mathrm{ext}}(v) \equiv 2\pi\chi(\Sigma)!
  $$

::: {.viz src="arc-body-calculus-sandbox" preset="finite-mesh-stokes-cancellation" height="500"}
**Finite-Mesh Stokes on a Hemisphere: Interior Arcs Cancel in Pairs, Exact Already at $M = 4$ (`finite-mesh-stokes-cancellation`).** Partition the upper unit hemisphere into $M$ spherical circular-arc triangles under the North-Pole-regular sagitta connection while dragging the amber mesh handle: opposite ink fluxes $\pm\Phi$ along every shared interior arc cancel pairwise, leaving the cyan outer rim circulation around $\partial\Sigma$ identically equal to the sum $2\pi$ of the magenta Girard spherical excesses $\Omega(\Delta\mathcal{T}_k)$—with zero discretization error already on the coarsest $M = 4$ octant mesh (audited to ten decimals in [@ex-ch34-coarse-octant-stokes-exactness] below).
:::

### 30.3.3.2 Non-Abelian Rotors and Gauge Surface Holonomy: Spanning-Tree Whiskering and Planar Shelling Order {#2-non-abelian-rotors-and-gauge-surface-holonomy-spanning-tree-whiskering-and-planar-shelling-order}

What if the directed edges carry **non-Abelian parallel transports** $\hat{U}_e \in G$ in $\mathrm{Spin}(3) \cong \mathrm{SU}(2)$ or Yang–Mills $\mathrm{SU}(3)$ ($\hat{U}_{e^{-1}} = \hat{U}_e^{-1}$) rather than commuting Abelian phases? Can we still multiply unanchored plaquette loops $\hat{W}_k = \hat{U}_{e_{k,3}}\hat{U}_{e_{k,2}}\hat{U}_{e_{k,1}} \in G_{v_k}$ in arbitrary order? **No!** Because matrix multiplication is non-commutative ($\hat{U}_1 \hat{U}_2 \neq \hat{U}_2 \hat{U}_1$), loops based at distinct vertices live in distinct fibers, and intervening group factors block naive cancellation of shared interior darts!

Achieving **zero-error non-Abelian 2D Stokes exactness** on a finite mesh requires two topological ingredients (the Wilson-loop and "lasso" plaquette construction of lattice gauge theory, K. G. Wilson, *Phys. Rev. D* **10**, 2445, 1974; Schlesinger 1928; Broda 1992; Schreiber & Waldorf 2009, literature result—whose Abelian `Circle` skeleton is machine-checked in [`selected_tree_transport`](lean:D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport) and [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) in [§34.9](ch34-s21-perception-action-holonomy.md#sec-ch34-perception-action-holonomy)):

1. **Spanning-Tree Basepoint Whiskering**: Choose a global reference root $r \in V$ and a system of root paths (such as unique tree transports $\hat{P}_{r \to v_k}$ along a spanning tree $T$), conjugating every minimal circular-arc face loop back into the common root fiber $G_r$ as a whiskered lasso:

   $$
   \widetilde{W}_k^{(r)} := \hat{P}_{r \to v_k}^{-1}\,\hat{W}_k\,\hat{P}_{r \to v_k} \in G_r;
   $$

2. **Planar Shelling Order**: On a simply connected disk mesh $\Sigma \cong D^2$, ordering the product along a planar shelling sequence (so each newly adjoined face meets the union of previous faces along a single connected interior edge chain) aligns adjacent whiskered tails $\hat{P}_{r \to A}^{-1}\,\hat{U}_{BA}\,\hat{U}_{AB}\,\hat{P}_{r \to A} = \mathbf{1}$ side by side for telescopic cancellation, delivering the exact finite-mesh non-Abelian surface Stokes identity at any $M \ge 1$:

   $$
   \mathcal{P}_{\mathrm{shell}}\prod_{k=1}^{M} \widetilde{W}_k^{(r)} \equiv \hat{W}_{\partial\Sigma}^{(r)}!
   $$

::: {.remark #rem-ch34-shelling-stokes-and-triangle-holonomy title="The Finite Stokes Identity along a Shelling (the Finite Form of the Classical Lasso Decomposition), the Spin Holonomy of Minimal-Arc Triangles, and Rational Vertices (Manual Derivation and Literature)"}
**The finite Stokes identity along a shelling.** Let $K$ be a finite planar complex whose underlying space is a closed disk, each closed face a closed disk bounded by an edge cycle, all boundaries oriented counterclockwise. A shelling is an enumeration $f_1, \dots, f_N$ of the faces such that each $D_{j-1} := f_1 \cup \dots \cup f_{j-1}$ is a closed disk and $f_j \cap D_{j-1}$ is a single edge path $\alpha_j$ with at least one edge and different from $\partial f_j$; let $a_j$ be the initial vertex of $\alpha_j$ for the counterclockwise orientation of $\partial D_{j-1}$. For every $\mathrm{SU}(2)$-valued cochain $U$ ($U_{pq} = U_{qp}^{-1}$, path holonomies composing as $\operatorname{hol}(\gamma * \gamma') = \operatorname{hol}(\gamma')\operatorname{hol}(\gamma)$) and every vertex $p$ of $\partial K$, there are edge paths $\tau_j$ from $p$ to $a_j$ in the $1$-skeleton with

$$
\operatorname{hol}(\partial K) \;=\; L_1 L_2 \cdots L_N, \qquad L_j := \operatorname{hol}(\tau_j)^{-1}\,F_j\,\operatorname{hol}(\tau_j), \qquad F_j := \operatorname{hol}(\partial f_j)\ \text{(at } a_j\text{)}.
$$

Each face contributes exactly one factor, in shelling order from left to right; the identity is exact for every cochain and involves no limit. It is the exact finite form of the classical lasso decomposition (I. Ya. Aref'eva, *Theor. Math. Phys.* **43**, 353–356, 1980; N. E. Bralić, *Phys. Rev. D* **22**, 3090–3103, 1980; T. Lévy, *Mem. Amer. Math. Soc.* **166**, no. 790, 2003, and *Astérisque* **329**, 2010; for a product-integral formulation see R. L. Karp, F. Mansouri & J. S. Rno, *J. Math. Phys.* **40**, 6033–6043, 1999, `Literature`). Every triangulation of a disk is shellable (G. Danaraj & V. Klee, *Ann. Discrete Math.* **2**, 33–52, 1978, `Literature`), so the identity applies to every triangulated disk; a general polygonal complex needs a shelling order first. The proof is an induction along the shelling using the cutting lemma: cutting a closed path $\alpha * \beta$ along an edge path $\delta$ gives $\operatorname{hol}(\alpha * \beta) = \operatorname{hol}(\bar{\delta} * \beta)\,\operatorname{hol}(\alpha * \delta)$, with base point at an end of the cut. The "telescoping whiskered tails" above are the cancellations in each step of this induction, with base points and order chosen by the rule just stated (`manual derivation`).

**Spin holonomy of minimal-arc triangles (`manual derivation`).** For pairwise non-antipodal $x, y, z \in S^3(1)$, let $h_{yx} := (y\bar{x})^{1/2}$ be the half-displacement (the square root with positive real part) and $a := h_{xz}h_{zy}h_{yx}$. Then

$$
\operatorname{Re} a \;=\; \frac{\kappa_{xy} + \kappa_{yz} + \kappa_{zx} - 1}{2\sqrt{\kappa_{xy}\,\kappa_{yz}\,\kappa_{zx}}} \;=\; \cos\frac{E}{2},
$$

the second equality holding when $x, y, z$ are linearly independent, with $E$ the spherical excess (area) of the geodesic triangle in the great 2-sphere through them, and $\tan\frac{E}{2} = \lVert x \wedge y \wedge z\rVert / (1 + c_{xy} + c_{yz} + c_{zx})$. For small triangles $y = \exp(Y)x$, $z = \exp(Z)x$ ($\lvert Y\rvert, \lvert Z\rvert \le r$), $a = \exp\bigl(\frac{1}{8}[Y, Z] + \mathcal{O}(r^4)\bigr)$: the Lie-bracket term is the leading order of the excess. The formula is the $\mathrm{SU}(2)$ form of the Bargmann–Pancharatnam three-point invariant (J. Samuel & R. Bhandari, *Phys. Rev. Lett.* **60**, 2339–2342, 1988; N. Mukunda & R. Simon, *Ann. Physics* **228**, 205–268, 1993, `Literature`).

**Holonomy of a disk in a great 2-sphere (`Literature` + `manual derivation`).** Let $\Sigma = S^3 \cap \nu^\perp$ be a great 2-sphere and $R \subset \Sigma$ a closed disk whose boundary is a piecewise $C^1$ Jordan curve $\gamma$, traversed with $R$ on its left and based at $x_0$, with $A$ the area of $R$. Then the spinor holonomy of minimal-arc transport is

$$
U_\gamma \;=\; \exp\Bigl(\frac{A}{2}\,\nu\bar{x}_0\Bigr) \;=\; \cos\frac{A}{2} + \sin\frac{A}{2}\,\nu\bar{x}_0,
$$

with the opposite sign in the exponent for the opposite orientation; in particular $\operatorname{Re}U_\gamma = \cos\frac{A}{2}$, with no convexity hypothesis. This is the Gauss–Bonnet holonomy lifted to spinors, i.e. the half-solid-angle law (`Literature`). Mechanism: $n(x) = \nu\bar{x}$ is imaginary and its covariant derivative $Dn = \langle\nu, dx\rangle$ vanishes along $\Sigma$, so $n$ is parallel on $\Sigma$ (`manual derivation`); the curvature therefore takes values along $n$, the holonomy is abelian, and Green's theorem gives half the area. The triangle formula $\operatorname{Re}a = \cos\frac{E}{2}$ above is a special case. Writing $\Theta(U) := 2\arccos\operatorname{Re}U \in [0, 2\pi]$ for the spin angle: for area $A \le 2\pi$, $\Theta(U_\gamma) = A$, whereas the rotation angle of $\operatorname{Ad}(U_\gamma)$ as a rotation of three-space equals $A$ only for $A \le \pi$.

**The equality case (`manual derivation`; the non-abelian Stokes formula and the Plateau results are `Literature`).** For a parametrised surface $F\colon [0, 1]^2 \to S^3$, the spinor holonomy of the boundary is the endpoint of a path whose velocity is the integral of the curvature transported back to the base point along comb paths (the comb formula, i.e. the continuum non-abelian Stokes theorem in comb order; cf. Aref'eva 1980 and Karp–Mansouri–Rno 1999 cited above), so the spin angle is at most the area of the surface. If $F$ is $C^3$, of rank $2$ on a dense set, and its spin angle equals its area, then the image of $F$ lies in a great 2-sphere. The rank condition is needed: the tripod loop, running out and back along three minimal arcs whose directions span the tangent space, has $U_\gamma = 1$ and a filling of area zero, yet lies in no great 2-sphere. For smooth Jordan curves the remaining question (whether spin angle equal to the infimum of filling areas forces the curve into a great 2-sphere) reduces to the regularity of area-minimising disks: if Morrey's solution of the Plateau problem in Riemannian manifolds (C. B. Morrey, Jr., *Ann. of Math.* **49**, 807–851, 1948), with the results on the absence of interior branch points and on boundary regularity, provides a $C^3$ minimising filling of rank $2$ on a dense set, the equality case above applies; these results are cited from the account of B. White ([arXiv:1308.3325](https://arxiv.org/abs/1308.3325)) and have not been checked in the originals, so this consequence is conditional.

**Rational vertices (`manual derivation`; Cayley parametrization: A. Cayley, *J. Reine Angew. Math.* **32**, 119–123, 1846, and O. Rodrigues 1840, `Literature`).** The Cayley chart $\operatorname{Cay}(r) = (1 + r)(1 - r)^{-1}$ ($r \in \operatorname{Im}\mathbb{H}$) maps $\mathbb{Q}^3$ bijectively onto $S^3(\mathbb{Q}) \setminus \{-1\}$. When all vertices lie in $S^3(\mathbb{Q})$, the heap operations, $\kappa$, the sagittas, the recurrence above and its Chebyshev coefficients are rational; Levi-Civita transport along every minimal arc (in the right trivialization) is $\operatorname{Ad}(1 + x_q\bar{x}_p) \in \mathrm{SO}(3, \mathbb{Q})$, and so is the holonomy of every closed polygon of minimal arcs; $\cos E$ of every triangle is rational, while the half-displacements and $E$ itself are in general irrational ($E = \frac{\pi}{2}$ for $x = 1$, $y = i$, $z = j$).
:::

### 30.3.3.3 The Honest Two-Layer Formalization Architecture in Lean 4 {#3-the-honest-two-layer-formalization-architecture-in-lean-4}

Placed inside the `trureturing` formalization architecture, circular-arc calculus sidesteps vast swaths of real-analysis boilerplate precisely because it separates calculus into **two honest, non-overlapping formal layers**:

* **Layer 1 (Filter-Free Constructive Algebra and Finite Combinatorics at $\epsilon > 0$)**: The negative square $R^2 = -I_n$ of skew-adjoint unitaries, ring-theoretic covariant commutator factorization $Uf - fU = (f_{\mathrm{tr}} - f)U$, opposite-dart spherical boundary exactness `R.boundary` over $\mathbb{Z}/2$, and `[Fintype V] [AddCommGroup A]` complete-simplex cochain repair with $d^2 = 0$ are pure matrix, ring, and `Finset` double-counting identities—verified in the Lean 4 kernel with **zero Cauchy-sequence completions, zero `Filter.Tendsto` topological limits, and zero measurability hypotheses**! The comparative rotor $\exp(\hat{\mathbf{B}}\kappa\epsilon)$ itself, the ordered product integral, Stokes on real-coefficient spherical meshes, the three-line Gauss–Bonnet proof, and non-Abelian shelling are derived by hand and are not among them.
* **Layer 2 (Explicit Normed-Algebra Bridges for Continuum Convergence $\epsilon \to 0^+$)**: Whenever a theorem genuinely asserts convergence to a continuum differential equation or operator semigroup—such as `HasDerivAt` for Born probability flow, the explicit norm-exponential tail bound $\frac{r^n}{n!}e^r$, or `Filter.Tendsto` for the Lie–Trotter product—normed-algebra filter analysis is invoked transparently where it belongs. Finite conservation laws need no limit rescue; continuum limits make no ungrounded claims.

## 30.3.4 Ten-Theorem Lean 4 Checklist, Dual Numerical Benchmarks, Ten-Decimal Coarse-Octant Stokes Audit, and Calculus Bridge to the Critical Strip {#sec-ch34-30-4}

We now assemble **ten frozen theorems** from the `trureturing` Lean 4 kernel spanning orthogonal bivector area deficit, endogenous complex-structure rotor generators, limit-free covariant commutators, continuous-time commutator probability flow, non-asymptotic exponential Taylor remainders, Lie–Trotter product convergence, spherical rotation boundary exactness and Jordan side separation, and general Abelian-group tetrahedral two-cochain repair:

::: {.theorem #thm-ch34-arc-rotor-calculus-and-finite-stokes title="Ten Verified Declarations Used in This Section: Matrix Complex Structures, Trotter Product, Planar Rotation-System Boundary Exactness, Discrete Jordan Curves, and Others" lean="D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity,D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary,D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square,D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula,D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow,D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le,D5/S3/Quantum/Analysis/TrotterProduct.trotter_product,D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact,D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides,D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness"}
Under the pinned frozen declarations, the following five groups of properties hold:

1. **Lagrange–Gram identity and the negative square of skew-adjoint unitaries and relative complex structures**: For any finite index set $s : \mathrm{Finset}\;\iota$ and real vectors $u, v : \iota \to \mathbb{R}$,

   $$
   \left(\sum_{i \in s} u_i^2\right)\left(\sum_{i \in s} v_i^2\right) - \left(\sum_{i \in s} u_i v_i\right)^2 = \frac{1}{2}\sum_{i \in s}\sum_{j \in s} (u_i v_j - u_j v_i)^2;
   $$

   for any finite-dimensional complex matrix $R \in M_n(\mathbb{C})$ that is skew-adjoint ($R^\dagger = -R$) and right-unitary ($R R^\dagger = I_n$), $R^2 = -I_n$; and for any balanced orthogonal pair $A, B \in M_n(\mathbb{C})$ satisfying $A B^\dagger + B A^\dagger = 0$, $A A^\dagger = \frac{1}{2}I_n$, and $B^\dagger B = \frac{1}{2}I_n$, the endogenous relative complex structure $J_{A,B} := 2 A B^\dagger$ satisfies $J_{A,B}^2 = -I_n$.
2. **Limit-free covariant commutator factorization and Born projection-probability commutator flow**: In any ring $B$, if $U, f, f_{\mathrm{tr}} \in B$ satisfy the semiconjugacy relation $U f = f_{\mathrm{tr}} U$ (`SemiconjBy U f translated`), then without any limit operation

   $$
   U f - f U = (f_{\mathrm{tr}} - f)\,U;
   $$

   on $M_n(\mathbb{C})$, for any Hermitian generator $H$ ($H^\dagger = H$), orthogonal star-projection $P$ ($P^2 = P = P^\dagger$), and density state $\rho$, the evolved Born probability $p(t) = \operatorname{Re}\operatorname{Tr}(\rho(t)P)$ under $\rho(t) = e^{-iHt}\rho e^{iHt}$ satisfies $(p(t) : \mathbb{C}) = \operatorname{Tr}(\rho(t)P)$, admits at every $t \in \mathbb{R}$ the exact derivative (`HasDerivAt`)

   $$
   p'(t) = \operatorname{Re}\!\bigl(i\operatorname{Tr}\bigl(\rho(t)(HP - PH)\bigr)\bigr), \qquad \bigl(p'(t) : \mathbb{C}\bigr) = i\operatorname{Tr}\bigl(\rho(t)(HP - PH)\bigr),
   $$

   and whenever $HP - PH = 0$, remains strictly constant $p(t) = p(0)$ for all $t \in \mathbb{R}$.
3. **Non-asymptotic norm-exponential Taylor tail bound and Lie–Trotter product convergence**: In any complete normed $\mathbb{K}$-algebra $A$ ($\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$, `[NormOneClass A]`), for all $z \in A$, $r \ge 0$ with $\lVert z\rVert \le r$, and $n \in \mathbb{N}$,

   $$
   \left\lVert \exp(z) - \sum_{k=0}^{n-1} \frac{1}{k!} z^k \right\rVert \le \frac{r^n}{n!} e^r;
   $$

   and in any complete normed $\mathbb{R}$-algebra $\mathbb{A}$ (`[NormOneClass 𝔸]`), for all $A, B \in \mathbb{A}$, the discrete interleaved exponential product converges (`Filter.Tendsto` along `Filter.atTop`):

   $$
   \lim_{n \to \infty} \left(\exp\!\bigl(n^{-1}A\bigr)\,\exp\!\bigl(n^{-1}B\bigr)\right)^n = \exp(A + B).
   $$

4. **Spherical rotation-system face-boundary exactness and Jordan cycle disk separation**: Let $G = (V, E)$ be a finite connected graph with `Nonempty G.Dart` equipped with a rotation system $R$ satisfying $\lvert V\rvert - \lvert E\rvert + \lvert R.\mathrm{Face}\rvert = 2$ in $\mathbb{Z}$. Over $\mathbb{Z}/2\mathbb{Z}$ (`ZMod 2`), the opposite-dart boundary map $(R.\mathrm{boundary}\;x)(e) = x(R.\mathrm{face}(d)) + x(R.\mathrm{face}(d.\mathrm{symm}))$ satisfies $R.\mathrm{boundary}\;x = 0 \iff \exists c,\; x \equiv c$ and $\operatorname{im}(R.\mathrm{boundary}) = \mathrm{simpleCycleSpace}(G)$; furthermore, for every simple cycle walk $p$ on $G$, there exist a two-sided face indicator $x : R.\mathrm{Face} \to \mathbb{Z}/2\mathbb{Z}$ and a cross-edge-free vertex partition $V \setminus C(p) = I \sqcup J$ such that $R.\mathrm{boundary}\;x = \mathbf{1}_{E(p)}$, opposite darts along $p$ and $p.\mathrm{reverse}$ separate the $x = 1$ and $x = 0$ sides, each side subgraph obeys the integer disk Euler identities $\lvert C(p) \cup S\rvert - \lvert E_S\rvert + \lvert F_b\rvert = 1$ and $\lvert S\rvert - \lvert E_S^\circ\rvert + \lvert F_b\rvert = 1$, and any perfect matching on $G[V \setminus C(p)]$ restricts to $I$ and $J$ forcing $\lvert I\rvert, \lvert J\rvert$ even.
5. **General Abelian-group simplicial two-cochain repair and exactness criterion ($d^2 = 0$)**: On any finite nonempty vertex type $V$ and arbitrary additive commutative group $A$ (`[AddCommGroup A]`), for any $F : V \to V \to V \to A$, root-anchored face-repair defects satisfy $\sum_{r \in V} \mathrm{faceErrors}(F, r) = \mathrm{tetraDefects}(F)$, $\exists r \in V,\; \lvert V\rvert\cdot\mathrm{faceErrors}(F, r) \le \mathrm{tetraDefects}(F)$, and $\forall\,\mathrm{edge},\; \mathrm{tetraDefects}(F) \le 4\lvert V\rvert\cdot\mathrm{edgeErrors}(F, \mathrm{edge})$; in particular, tetrahedral 3-coboundaries vanish identically

   $$
   \forall r, i, j, k \in V,\qquad F(i,j,k) - F(r,j,k) + F(r,i,k) - F(r,i,j) = 0
   $$

   if and only if there exists a 1-cochain potential $\mathrm{edge} : V \to V \to A$ satisfying the exact coboundary decomposition $F(i,j,k) = \mathrm{edge}(j,k) - \mathrm{edge}(i,k) + \mathrm{edge}(i,j)$ for all $i, j, k \in V$.
:::

::: proof
In Clause 1, [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity) expands the symmetrized double sum over `Finset ι`; [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary) substitutes $R^\dagger = -R$ into $R R^\dagger = I_n$ to obtain $-R^2 = I_n \implies R^2 = -I_n$; and [`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square) rewrites $(2AB^\dagger)(2AB^\dagger) = -4 B A^\dagger A B^\dagger$ via $A B^\dagger = -B A^\dagger$ and contracts $B^\dagger B = \frac{1}{2}I_n$ and $A A^\dagger = \frac{1}{2}I_n$ to $-I_n$ (cf. [§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)). In Clause 2, [`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula) expands $(f_{\mathrm{tr}} - f)U = f_{\mathrm{tr}}U - fU$ and applies `SemiconjBy`; [`projection_probability_flow`](lean:D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow) differentiates the matrix-exponential sandwich via the Leibniz rule and cyclicity of trace. In Clause 3, [`exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le) re-indexes the power-series tail and bounds it by $\frac{r^n}{n!}e^r$, while [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product) telescopes the single-step $\mathcal{O}(n^{-2})$ discrepancy between $\exp(n^{-1}A)\exp(n^{-1}B)$ and $\exp(n^{-1}(A+B))$ across $n$ factors. In Clause 4, [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact) and [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides) combine dart involution `d.symm`, graph connectivity, and the spherical Euler count $\lvert V\rvert - \lvert E\rvert + \lvert F\rvert = 2$ to establish $\mathbb{Z}/2\mathbb{Z}$ cycle exactness and discrete Jordan disk separation (cf. [§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling)). In Clause 5, [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness) works over an arbitrary `AddCommGroup A` without division or limits, constructing the cone potential $\mathrm{edge}_r(i,j) := F(r,i,j)$ at a chosen root $r \in V$ so vanishing 3-coboundaries yield $F(i,j,k) = F(r,j,k) - F(r,i,k) + F(r,i,j)$ directly while the converse cancels pairwise. The complete proof is checked by the Lean kernel.
:::

::: {.viz src="arc-body-calculus-sandbox" preset="coboundary-d2-zero-closed-shell" height="500"}
**A Closed Minimal-Arc Shell: $\operatorname{curl}\,\operatorname{grad} = 0$, $\operatorname{div}\,\operatorname{curl} = 0$, and the Boundary of a Boundary Is Empty (`coboundary-d2-zero-closed-shell`).** Inspect the violet closed minimal-arc shells of the tetrahedron, octahedron, and their subdivisions ($V - E + F = 2$, with the amber handle switching shell subdivision and probe vertex): opposite ink face circulations $\pm A$ cancel across every shared edge because a closed shell has empty boundary ($\partial^2 = \emptyset$), while live `NUM` checks verify $\operatorname{curl}\,\operatorname{grad} = 0$, $\operatorname{div}\,\operatorname{curl} = 0$, the $\mathbb{F}_2$ incidence rank, and identical vanishing of all $V^4$ tetrahedral 3-coboundaries (green `LEAN ✓` badges anchor `face_cycle_exact` and `tetra_defects_incidence_repair_and_exactness`).
:::

Let us now put §30.3.1–§30.3.3 through two self-contained, digit-by-digit quantitative benchmarks:

::: {.example #ex-ch34-complex-step-and-ito-sagitta-benchmark title="Squire–Trapp $90^\circ$ Complex-Step IEEE-754 Duel and Four-Regime Cumulative Sagitta $\Sigma_{\mathrm{sag}}(\epsilon, \alpha)$ Benchmark (Numerical and Exact Series Audit)"}
We audit subtraction-free differentiation (§30.3.1) and the four-regime roughness phase diagram (§30.3.2) through two independent computations:

1. **Classical secant cancellation collapse versus $90^\circ$ blind-zone complex-step machine precision in IEEE-754 `binary64`**:
   Evaluate the classic benchmark function of Squire & Trapp (1998) at $x_0 = \frac{\pi}{4}$:

   $$
   f_{\mathrm{ST}}(x) := \frac{e^x}{\cos^3 x + \sin^3 x}, \qquad x_0 = \frac{\pi}{4}.
   $$

   Setting $u = x - \frac{\pi}{4}$ and multiplying $\cos^3(\frac{\pi}{4}+u) + \sin^3(\frac{\pi}{4}+u) = \frac{1}{\sqrt{2}}\cos u\,(2 - \cos 2u) = \frac{1}{\sqrt{2}}\bigl(1 + \frac{3}{2}u^2 - \frac{13}{8}u^4 + \mathcal{O}(u^6)\bigr)$ into $e^{\pi/4 + u}$ yields the exact local Taylor expansion (manual derivation):

   $$
   f_{\mathrm{ST}}\!\left(\frac{\pi}{4} + u\right) = f_0\left(1 + u - u^2 - \frac{4}{3}u^3 + \frac{19}{6}u^4 + \mathcal{O}(u^5)\right), \qquad f_0 := \sqrt{2}\,e^{\pi/4} \approx 3.1017663938360515.
   $$

   Hence the exact mathematical derivative is $f'_{\mathrm{ST}}(\frac{\pi}{4}) = f_0 = 3.101766393836051495\dots \approx 3.1017663938360515$ (note that the `binary64` float expression `Math.SQRT2 * Math.exp(Math.PI / 4)` rounds by half an ulp to `3.1017663938360513`; meanwhile $f''_{\mathrm{ST}}(\frac{\pi}{4}) = -2f_0$ and $f'''_{\mathrm{ST}}(\frac{\pi}{4}) = -8f_0$). Substituting $u = \hat{\mathbf{i}}\epsilon$ ($\hat{\mathbf{i}}^2 = -1$) splits the complex-step probe cleanly into $f_{\mathrm{ST}}(\frac{\pi}{4} + \hat{\mathbf{i}}\epsilon) = f_0\bigl[(1 + \epsilon^2 + \frac{19}{6}\epsilon^4 + \cdots) + \hat{\mathbf{i}}(\epsilon + \frac{4}{3}\epsilon^3 + \cdots)\bigr]$! Evaluating $f_{\mathrm{ST}}$ uniformly via explicit cubic products `c = cos(z), s = sin(z), exp(z) / (c*c*c + s*s*s)` (using `cos(z)**3 + sin(z)**3` shifts the last bit by $\approx 1\,\mathrm{ulp}$, lowering complex-step error to $2.86\times 10^{-16}$), compare relative errors $\lvert D(\epsilon) - f_0\rvert / f_0$ in IEEE-754 `binary64` ($u_{\mathrm{mach}} = 2^{-52} \approx 2.2204\times 10^{-16}$) across five apertures $\epsilon \in \{10^{-2}, 10^{-4}, 10^{-8}, 10^{-12}, 10^{-16}\}$:

| Aperture $\epsilon$ | 1. Forward Secant $\frac{f(x_0+\epsilon)-f(x_0)}{\epsilon}$ | 2. Central Secant $\frac{f(x_0+\epsilon)-f(x_0-\epsilon)}{2\epsilon}$ | 3. $90^\circ$ Complex Step $\frac{\operatorname{Im}f(x_0+\hat{\mathbf{i}}\epsilon)}{\epsilon}$ | Error-Regime Diagnosis |
| :---: | :---: | :---: | :---: | :--- |
| **$10^{-2}$** | $1.013 \times 10^{-2}$ | $1.333 \times 10^{-4}$ | $1.333 \times 10^{-4}$ | Truncation-dominated: single complex probe matches central-difference $\frac{4}{3}\epsilon^2$ order |
| **$10^{-4}$** | $1.000 \times 10^{-4}$ | $1.333 \times 10^{-8}$ | $1.333 \times 10^{-8}$ | Near central-difference optimum; single-plane real-part $f''(x_0)$ also bottoms at $5.90\times 10^{-8}$ |
| **$10^{-8}$** | $1.61 \times 10^{-8}$ | $2.32 \times 10^{-8}$ | **$5.73 \times 10^{-16}$ ($< 6.0 \times 10^{-16}$)** | Secant differences hit $\sim u_{\mathrm{mach}}/\epsilon$ cancellation floor; **complex step reaches machine epsilon** |
| **$10^{-12}$** | $6.34 \times 10^{-5}$ | $7.97 \times 10^{-5}$ | **$4.30 \times 10^{-16}$ ($< 6.0 \times 10^{-16}$)** | Secant differences lose $11\text{–}12$ digits; subtraction-free complex step holds full accuracy |
| **$10^{-16}$** | **$1.863 \times 10^{0}$ ($186.3\%$)** | **$1.863 \times 10^{0}$ ($186.3\%$)** | **$< 6.0 \times 10^{-16}$ ($2.86\text{–}4.30 \times 10^{-16}$)** | Both secant differences suffer discrete step jump $2^{-50} \approx 8.8818\times 10^{-16}$ (spurious slope $8.8818$), hitting **$186.3\%$** error (and for $g(x)=e^x\sin x$ at $x_0=1$, `fl(1+1e-16)==1` gives $0$ with **$100\%$** error); **complex step stays exact** |

2. **Four-regime Hölder cumulative sagitta table $\Sigma_{\mathrm{sag}}(\epsilon, \alpha) = N \cdot 2\sin^2(\frac{1}{2}\epsilon^\alpha)$**:
   Fixing $T = 1,\; \sigma_0 = 1$ across step counts $N = 1/\epsilon \in \{10^1, 10^2, 10^4, 10^6\}$ and evaluating via the cancellation-free half-angle haversine formula `2 * sin^2(epsilon^alpha / 2)` across $\alpha \in \{1,\; \frac{3}{4},\; \frac{1}{2},\; \frac{1}{3}\}$:

| Step Count $N = 1/\epsilon$ (Aperture $\epsilon$) | Regime I: $\alpha = 1$ (Smooth Newton) | Regime II: $\alpha = \frac{3}{4}$ (Drift-Free Young) | Regime III: $\alpha = \frac{1}{2}$ (Brownian/Feynman Critical) | Regime IV: $\alpha = \frac{1}{3}$ (Super-Rough Lyons) |
| :---: | :---: | :---: | :---: | :---: |
| **$10^1$ ($\epsilon = 10^{-1}$)** | $0.04995835$ | $0.15769766$ | $0.49584720$ | $1.05801575$ |
| **$10^2$ ($\epsilon = 10^{-2}$)** | $0.00499996$ | $0.04999583$ | $0.49958347$ | $2.31183148$ |
| **$10^4$ ($\epsilon = 10^{-4}$)** | $0.00005000$ | $0.00500000$ | $0.49999583$ | $10.77023959$ |
| **$10^6$ ($\epsilon = 10^{-6}$)** | $0.00000050$ | $0.00050000$ | **$0.49999996$** | **$49.99958333$** |
| **Continuum Limit $\epsilon \to 0^+$** | **$0$** ($\propto \epsilon^1$ decay) | **$0$** ($\propto \epsilon^{1/2}$ decay) | **$\frac{1}{2} = 0.50000000$** (Itô/Feynman constant!) | **$+\infty$** ($\propto \epsilon^{-1/3}$ blowup; needs area signature) |

   Read across the four columns: in both $\alpha = 1$ and $\alpha = \frac{3}{4}$, cumulative sagitta bows out under refinement; right at the critical Brownian/Feynman ridge $\alpha = \frac{1}{2}$, $\Sigma_{\mathrm{sag}}$ locks onto the nonzero constant $\frac{1}{2} = 0.50000000$, reproducing Itô's $\frac{1}{2}\sigma_0^2 T$ drift verbatim (for angular Brownian motion on a circle); and at $\alpha = \frac{1}{3}$, second-order sagitta surges to $49.99958333$ by $N = 10^6$, necessitating step-$3$ rough-path signatures or finite halting at $\varepsilon_{\mathrm{self}} > 0$.
:::

Next, we verify zero-error surface Stokes and Gauss–Bonnet on the coarsest imaginable curved mesh—tiling the entire upper unit hemisphere into just **$M = 4$ right-angled $90^\circ$ spherical octants** (with each edge integrated exactly and analytically):

::: {.example #ex-ch34-coarse-octant-stokes-exactness title="Ten-Decimal Zero-Error Stokes and Gauss–Bonnet Audit on the $M = 4$ Coarse Octant Hemisphere Mesh (Exact Geometric Benchmark)"}
Tile the upper unit hemisphere $S^2_+ = \{(x, y, z) \in S^2 \mid z \ge 0\}$ with $M = 4$ tri-rectangular spherical octants $\Delta\mathcal{T}_1 = [N, E_1, E_2]$, $\Delta\mathcal{T}_2 = [N, E_2, E_3]$, $\Delta\mathcal{T}_3 = [N, E_3, E_4]$, and $\Delta\mathcal{T}_4 = [N, E_4, E_1]$ around the North Pole $N = (0, 0, 1)$ and equatorial vertices $E_1 = (1, 0, 0)$, $E_2 = (0, 1, 0)$, $E_3 = (-1, 0, 0)$, $E_4 = (0, -1, 0)$. Here $V = 5$, $E = 8$ ($4$ interior meridians $+$ $4$ boundary equatorial quadrants), $F = M = 4$, and disk Euler characteristic $\chi(S^2_+) = 5 - 8 + 4 = 1$.

Equip $S^2_+$ with the everywhere-$C^\infty$ **North-Pole-regular sagitta connection $1$-form** (free of any Dirac-string singularity at $N$!) twisted by an asymmetric smooth gauge potential $g(x, y, z) := 0.3x + 0.7y - 0.5z$:

$$
\mathcal{A}_+^{(g)} := (1 - \cos\theta)\,d\phi + dg = \frac{x\,dy - y\,dx}{1 + z} + dg, \qquad \mathcal{F} = d\mathcal{A}_+^{(g)} = \sin\theta\,d\theta\wedge d\phi = d\Omega.
$$

Evaluating $g$ at the five vertices gives $g(N) = -0.5$, $g(E_1) = +0.3$, $g(E_2) = +0.7$, $g(E_3) = -0.3$, and $g(E_4) = -0.7$. Integrating the exact $1$-cochain $\Phi(e) := \int_e \mathcal{A}_+^{(g)}$ edge by edge to ten decimal places:

1. **Asymmetric interior meridian dart pairs cancelling identically to $0.0000000000$**:
   Along each meridian $\overrightarrow{N E_k}$, azimuth $\phi$ is constant ($d\phi \equiv 0$), so $(1 - \cos\theta)d\phi$ vanishes while $dg$ produces four distinct nonzero interior fluxes that cancel pairwise across opposite darts:

   * Meridian $1$ ($\overrightarrow{N E_1}$ in $\Delta\mathcal{T}_1$ vs. $\overrightarrow{E_1 N}$ in $\Delta\mathcal{T}_4$): $\Phi(\overrightarrow{N E_1}) = 0.3 - (-0.5) = +0.8000000000$, $\Phi(\overrightarrow{E_1 N}) = -0.8000000000$, sum $= \mathbf{0.0000000000}$;
   * Meridian $2$ ($\overrightarrow{N E_2}$ in $\Delta\mathcal{T}_2$ vs. $\overrightarrow{E_2 N}$ in $\Delta\mathcal{T}_1$): $\Phi(\overrightarrow{N E_2}) = 0.7 - (-0.5) = +1.2000000000$, $\Phi(\overrightarrow{E_2 N}) = -1.2000000000$, sum $= \mathbf{0.0000000000}$;
   * Meridian $3$ ($\overrightarrow{N E_3}$ in $\Delta\mathcal{T}_3$ vs. $\overrightarrow{E_3 N}$ in $\Delta\mathcal{T}_2$): $\Phi(\overrightarrow{N E_3}) = -0.3 - (-0.5) = +0.2000000000$, $\Phi(\overrightarrow{E_3 N}) = -0.2000000000$, sum $= \mathbf{0.0000000000}$;
   * Meridian $4$ ($\overrightarrow{N E_4}$ in $\Delta\mathcal{T}_4$ vs. $\overrightarrow{E_4 N}$ in $\Delta\mathcal{T}_3$): $\Phi(\overrightarrow{N E_4}) = -0.7 - (-0.5) = -0.2000000000$, $\Phi(\overrightarrow{E_4 N}) = +0.2000000000$, sum $= \mathbf{0.0000000000}$.

2. **Cell-by-cell and global closure across the four equatorial boundary quadrants and octant excesses**:
   Along the equator $\theta \equiv \frac{\pi}{2}$, $1 - \cos\frac{\pi}{2} = 1$, so each quadrant contributes $\frac{\pi}{2} \approx 1.5707963268$ plus its endpoint gauge difference:

| Octant Cell $\Delta\mathcal{T}_k$ | Left Meridian $\Phi(\overrightarrow{N E_k})$ | Equatorial Edge $\Phi(\overrightarrow{E_k E_{k+1}})$ | Return Meridian $\Phi(\overrightarrow{E_{k+1} N})$ | Coboundary $(d_\epsilon\Phi)(\Delta\mathcal{T}_k)$ | Girard Excess $\Omega(\Delta\mathcal{T}_k)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$\Delta\mathcal{T}_1 = [N,E_1,E_2]$** | $+0.8000000000$ | $1.9707963268$ ($\frac{\pi}{2}+0.4$) | $-1.2000000000$ | **$1.5707963268$** | **$1.5707963268$** ($\frac{\pi}{2}$) |
| **$\Delta\mathcal{T}_2 = [N,E_2,E_3]$** | $+1.2000000000$ | $0.5707963268$ ($\frac{\pi}{2}-1.0$) | $-0.2000000000$ | **$1.5707963268$** | **$1.5707963268$** ($\frac{\pi}{2}$) |
| **$\Delta\mathcal{T}_3 = [N,E_3,E_4]$** | $+0.2000000000$ | $1.1707963268$ ($\frac{\pi}{2}-0.4$) | $+0.2000000000$ | **$1.5707963268$** | **$1.5707963268$** ($\frac{\pi}{2}$) |
| **$\Delta\mathcal{T}_4 = [N,E_4,E_1]$** | $-0.2000000000$ | $2.5707963268$ ($\frac{\pi}{2}+1.0$) | $-0.8000000000$ | **$1.5707963268$** | **$1.5707963268$** ($\frac{\pi}{2}$) |
| **Mesh Total ($M = 4$)** | Interior sum $0.0000000000$ | **Boundary circulation $6.2831853072$** | (Paired with Col. 1 to $0$) | **Total flux $6.2831853072$** | **$2\pi = 6.2831853072$** |

   Checking finite-mesh Gauss–Bonnet at $M = 4$: because the equator is a smooth closed great circle, the two octant angles meeting at each equatorial vertex $E_k$ sum to $\frac{\pi}{2} + \frac{\pi}{2} = \pi$, giving exterior turning angle $\theta_{\mathrm{ext}}(E_k) = \pi - \pi = 0.0000000000$ and $\sum_{k=1}^4 \Omega(\Delta\mathcal{T}_k) + \sum_{k=1}^4 \theta_{\mathrm{ext}}(E_k) = 2\pi + 0 = 2\pi\chi(S^2_+) = \mathbf{6.2831853072}$ with discretization error **`0.0000000000`**! *(Contrast flat piecewise-linear secant triangles $[N, E_k, E_{k+1}] \subset \mathbb{R}^3$ of edge length $\sqrt{2}$ and area $\frac{\sqrt{3}}{2} \approx 0.8660254038$: four flat triangles yield $2\sqrt{3} \approx 3.4641016151$, losing **$44.87\%$** of the hemisphere's true curvature area!)*
:::

On a finite mesh, the move from rough paths to rough surfaces begins with the conditions for typed pasting and the obstruction that can persist on a closed shell.

The sequence `1—3—3—1` gives the graded dimensions of the book's exterior algebra in dimension three. The tetrahedron $[0123]$ has $(4,6,4,1)$ cells by dimension. Path gains multiply from left to right in traversal order, and reversing an edge inverts its gain.

::: {.theorem #thm-ch34-crossed-module-surface-pasting title="Typed Crossed-Module Pasting, Peiffer Interchange, and the Central Tetrahedral Obstruction" lean="D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.result D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.CrossedModule.ker_le_center D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.Face.fake_flat_iff D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.Face.interchange D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.Tetrahedron.obstruction_mem_ker D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.Tetrahedron.obstruction_mem_center D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.Tetrahedron.obstruction_eq_one_iff D5/S3/HomologicalAlgebra/CrossedModuleSurfacePasting.q8_tetrahedron_nontrivial"}
Let $(\mu:H\to G,\triangleright)$ be a crossed module. Thus $\mu$ is a group homomorphism, $G$ acts on $H$ by group automorphisms, and

$$
\begin{aligned}
\mu(g\triangleright h)&=g\mu(h)g^{-1},\\
\mu(h)\triangleright k&=hkh^{-1}.
\end{aligned}
$$

Then $\ker\mu\subseteq Z(H)$. For $p,q\in G$ and a label $h\in H$, the boundary condition $\mu(h)p=q$ for a face $h:p\Rightarrow q$ is equivalent to facewise fake flatness, $\mu(h)=qp^{-1}$. The identity face on $p$ has label $1$. Write $v(h,k)$ for vertical pasting, first $h$ and then $k$. For $h:p\Rightarrow q$ and $k:q\Rightarrow r$, its label is $kh$ and its type is $p\Rightarrow r$. Write $m(h,k)$ for horizontal pasting. For $h:p\Rightarrow q$ and $k:p'\Rightarrow q'$, its label is $h(p\triangleright k)$ and its type is $pp'\Rightarrow qq'$. With typed faces $h':q\Rightarrow r$ and $k':q'\Rightarrow r'$, the resulting typed faces satisfy Peiffer interchange

$$
v\bigl(m(h,k),m(h',k')\bigr)=m\bigl(v(h,h'),v(k,k')\bigr).
$$

On the oriented tetrahedron $[0123]$, give the six edges gains $g_{ij}\in G$ for $i<j$ and the four faces typed labels $h_{ijk}:g_{ik}\Rightarrow g_{ij}g_{jk}$ for $i<j<k$. The two pastes from $g_{03}$ to $g_{01}(g_{12}g_{23})$ have labels

$$
\begin{aligned}
A&=(g_{01}\triangleright h_{123})h_{013},\\
B&=h_{012}h_{023}.
\end{aligned}
$$

Their ratio $\Omega=AB^{-1}$ belongs to $\ker\mu\subseteq Z(H)$, and $\Omega=1$ if and only if $A=B$.

In the nonabelian quaternion group $Q_8$, take generators $a,x$ with $a^4=1$, $x^2=a^2$ and $ax=xa^{-1}$. Take the projection $\mu:Q_8\to V_4$ sending $a^i$ and $xa^i$ to $(0,i\bmod 2)$ and $(1,i\bmod 2)$ respectively, with $V_4$ acting by conjugation by lifts. Set $g_{01}=\mu(a)$ and $g_{12}=\mu(x)$, with identity gains on the other four edges. Give the faces labels $h_{012}=xa$, $h_{013}=a$, $h_{023}=1$ and $h_{123}=x$. All four faces are typed, and $\Omega=a^2=-1\ne1$. Thus facewise fake flatness can leave a nontrivial obstruction on a quaternion shell.
:::

::: {.proof #pf-ch34-crossed-module-surface-pasting}
If $h\in\ker\mu$, the Peiffer identity gives $k=hkh^{-1}$, so $h$ commutes with every $k\in H$. Right multiplication by $p^{-1}$ gives the fake-flatness equation, and right multiplication by $p$ recovers the boundary condition. Vertical pasting applies the two face boundary equations in succession. For horizontal pasting, equivariance gives $\mu(h(p\triangleright k))pp'=\mu(h)p\mu(k)p'=qq'$.

Use $q=\mu(h)p$ and the Peiffer identity to rewrite $(q\triangleright k')h$ as $h(p\triangleright k')$. Since $p$ acts by an automorphism, the horizontal-first paste has label $(h'h)(p\triangleright(k'k))$, the label of the vertical-first paste. The endpoints also agree, so the typed faces are equal.

The first tetrahedral paste applies face $013$ and then uses edge $01$ to whisker face $123$ on the left. The second applies face $023$ and then uses edge $23$ to whisker face $012$ on the right. Associativity identifies the targets. Cancelling the common source $g_{03}$ in the boundary equations gives $\mu(A)=\mu(B)$, so $AB^{-1}$ belongs to the central kernel. Right multiplication by $B$ turns $AB^{-1}=1$ into $A=B$, and substitution gives the converse.

In the quaternion example the projection has central kernel $\{1,a^2\}$, so conjugation descends to the quotient. The face labels give $A=(axa^{-1})a=xa^3$ and $B=xa$, so $AB^{-1}=a^2\ne1$. The full proof is checked by the Lean kernel.
:::

**A trivial shell on the same edge gains (`manual derivation`).** Replace the label $xa$ on face $012$ with $xa^3$. The exponents agree modulo $2$, so the labels have the same image and all four boundary equations still hold. The six edge gains and $A$ retain their values, while $B=xa^3=A$, so $\Omega=1$.

**Fixed pasting diagrams and the additive case (`manual derivation`).** Associativity, the action law and Peiffer interchange preserve the value of expressions related by reassociation, identity insertion and interchange in a fixed typed diagram. Under subdivision, the prescribed coarse label must agree with the composite of the fine labels. For $G=1$ and $H=\mathbb Z$, set $h_{123}=1$ and the other face labels to $0$. Every face is typed and $\Omega=1\ne0$ in additive notation. For linear cochains, the two orders of deleting vertices give opposite signs for each codimension-two face, so $d_\epsilon^2\equiv0$.

**External basepoint whiskering and the annulus (`manual derivation`).** Whiskering from the same external basepoint along $p,p'$ gives $p'\triangleright h=(p'p^{-1})\triangleright(p\triangleright h)$. Equivariance makes $\mu(H)$ normal, and the Peiffer identity makes its action on the central kernel trivial. The action on the kernel therefore factors through $G/\mu(H)$. On a triangulated annulus take a flat $G=\mathbb{Z}/2$-valued $1$-cocycle with nontrivial holonomy around the generator. Take $\mu$ trivial and let $G$ act by negation on $H=\mathbb Z$. Attach a triangulated sphere with trivial edge gains at one annulus vertex and give one face label $1$ and the others $0$. The two complementary routes to the attachment vertex each extend to a spanning tree, and their relative loop reverses the sign of the sphere's shell label. Transport is independent of the route precisely when the relative holonomy fixes the transported label.

**Conversion from column transport to crossed-module gains (`manual derivation`).** The chapter's column transport `hol` composes from right to left. Taking inverses gives the left-to-right edge gain $g_{uv}=\hat U_{uv}^{-1}$ and path gain $p=\hat P_{r\to v}^{-1}$. A column frame change $T_{uv}^s=s_vT_{uv}s_u^{-1}$ gives $g_{uv}^s=s_ug_{uv}s_v^{-1}$ and the face label based at $u$ becomes $h^s=s_u\triangleright h$. For a positive loop with $\mu(h)=\hat W^{-1}$, equivariance gives $\mu(p\triangleright h)=\hat P^{-1}\hat W^{-1}\hat P=(\hat P^{-1}\hat W\hat P)^{-1}$, the inverse of the whiskered column holonomy above.

**The fake-flatness expansion for Lie groups (`manual derivation`).** In the smooth setting, take $\mu:H\to G$ to be a smooth Lie group homomorphism. In a trivialization, column transport for $D=d+A$ solves $\dot T=-A(\dot\gamma)T$, giving the left-to-right path gain $T^{-1}$. Write the positive boundary of an infinitesimal rectangle traversed along $X,Y,-X,-Y$ as $qp^{-1}$. In the product of the edge gains, the shifts of basepoint give the derivative term $dA$, and the order of multiplication gives the commutator $A\wedge A$. The expansion is $1+F_A(X,Y)\Delta S+o(\Delta S)$, with $F_A=dA+A\wedge A$. With the face orientation giving $1-B(X,Y)\Delta S+o(\Delta S)$, compare first-order area terms in $qp^{-1}=\mu(h)$ to get $F_A+\mu_*B=0$.

**Literature.** Chevyrev, Diehl, Ebrahimi-Fard and Tapia give a crossed-module Magnus expansion and establish multiplicative sewing and continuous extension in the Young–Hölder regime. For a supplied finite-level $\rho$-rough surface, Lee proves an extension theorem and constructs surface holonomy for continuous, translation-invariant, fake-flat $2$-connections in a crossed module of Banach algebras. Bischoff and Lee show that the signature determines a piecewise linear surface up to translation and thin homotopy. [A multiplicative surface signature through its Magnus expansion, arXiv:2406.16856v2, Thm. 6.11 and §6.5](https://arxiv.org/abs/2406.16856v2) · [The Surface Signature and Rough Surfaces, arXiv:2406.16857v2, Def. 3.6 and Thms. 5.18, 5.40, 5.45](https://arxiv.org/abs/2406.16857v2) · [Thin homotopy and the signature of piecewise linear surfaces, arXiv:2506.16657v1, Thms. 1.1, 1.2, 4.12](https://arxiv.org/abs/2506.16657v1)

Chandra, Chevyrev, Hairer and Shen construct a local renormalized stochastic Yang–Mills–Higgs flow in three dimensions and a Markov process on gauge orbits up to possible explosion. With the Higgs mass counterterm fixed, Chevyrev and Shen prove uniqueness of the Yang–Mills mass counterterm yielding gauge-covariant limiting solutions and analyze the short-time behavior of regularized Wilson loops. [Chandra et al., Stochastic quantisation of Yang–Mills–Higgs in 3D, *Invent. Math.* (2024), Thm. 1.9 and §7](https://doi.org/10.1007/s00222-024-01264-2) · [Uniqueness of gauge covariant renormalisation of stochastic 3D Yang-Mills-Higgs, arXiv:2503.03060v2, Thm. 1.6](https://arxiv.org/abs/2503.03060v2)

::: {.problem #prob-ch34-rough-nonabelian-surface-calculus title="Rigorous Construction of Super-Rough ($\alpha < \frac{1}{2}$) Non-Abelian 2D Surface Holonomy and Discrete Gauge Renormalization Limits (Open Frontier Problem)"}
Algebraic crossed-module pasting, the thin-homotopy characterization of piecewise linear surface signatures, and rough surface holonomy for continuous $2$-connections in the Young regime or with a supplied compatible enhancement are established. Two questions remain open.

1. **Gauge-covariant rough-surface enhancement.** For rough gauge data $(A,B)$ of regularity $\alpha<\frac12$, construct or rule out a gauge-covariant enhancement that respects pasting, allows nonzero fake curvature and retains surface information beyond edge holonomy. Strict crossed-module typing imposes facewise fake flatness. When the anchoring path changes, the construction must specify how the relative holonomy acts on the transported face label.
2. **Renormalized continuum Wilson surfaces.** Determine the ultraviolet counterterms for Wilson surfaces on finite arc meshes and prove convergence of the renormalized surface observable in the three- or four-dimensional continuum as the mesh aperture $\epsilon\to0^+$. The known three-dimensional stochastic flow and Wilson-loop estimates supply tools for path observables.
:::

::: {.remark #rem-ch34-arc-calculus-literature title="Literature Lineage and Five-Tier Epistemological Audit for Minimal Circular-Arc Calculus (Literature result, not formalized in this book)"}
**Literature result, not formalized in this book.** Every theorem, benchmark, and synthesis model in this section is partitioned across five epistemological tiers:

1. **Machine-checked Lean 4 kernel anchors**: All ten frozen `trureturing` declarations in [@thm-ch34-arc-rotor-calculus-and-finite-stokes]—`lagrange_gram_identity`, `square_eq_neg_one_of_skewAdjoint_unitary`, `relativeComplexStructure_square`, `covariant_commutator_formula`, `projection_probability_flow`, `exp_tail_le`, `trotter_product`, `face_cycle_exact`, `cycle_face_sides`, and `tetra_defects_incidence_repair_and_exactness` (alongside inline spanning-tree holonomy theorems `selected_tree_transport` and `anchored_phase_classification`, and the three-point Bargmann trace `triple_bargmann_bloch`)—are verified without axiom gaps at the pinned commit. Note the exact coefficient types: `face_cycle_exact` and `cycle_face_sides` operate over $\mathbb{Z}/2\mathbb{Z}$ (`ZMod 2`) on spherical rotation systems, whereas oriented Stokes coboundary repair and $d^2 = 0$ exactness over an arbitrary `AddCommGroup A` are proved in `tetra_defects_incidence_repair_and_exactness`.
2. **Foundational calculus, complex-step differentiation, product integration, rough paths, and discrete exterior calculus literature (not formalized in this book)**: Classical tangent linearization and its critique trace to G. W. Leibniz (*Nova Methodus*, 1684), I. Newton (*Principia*, 1687), and G. Berkeley (*The Analyst*, 1734); nilpotent synthetic differential geometry traces to F. W. Lawvere (1967 Chicago lectures) and A. Kock (*Synthetic Differential Geometry*, Cambridge Univ. Press, 1981), and dual-number forward automatic differentiation to R. E. Wengert (*Commun. ACM* **7**(8), 463–464, 1964). Complex-step differentiation originates in J. N. Lyness & C. B. Moler (*SIAM J. Numer. Anal.* **4**(2), 202–210, 1967), was formulated in its modern subtraction-free $O(\epsilon^2)$ form by W. Squire & G. Trapp (*SIAM Rev.* **40**(1), 110–112, 1998), and was extended to multicomplex higher derivatives by G. Lantoine, R. P. Russell & T. Dargent (*ACM Trans. Math. Softw.* **38**(3), Art. 16, 2012). Multiplicative product integration and Lie-group expansions trace to V. Volterra (1887; cf. J. D. Dollard & C. N. Friedman, *Product Integration*, 1979), H. F. Trotter (*Proc. Amer. Math. Soc.* **10**, 545–551, 1959), and W. Magnus (*Commun. Pure Appl. Math.* **7**, 649–673, 1954). The four roughness regimes trace to L. C. Young (*Acta Math.* **67**, 251–282, 1936), K. Itô (*Proc. Imp. Acad. Tokyo* **20**, 519–524, 1944), R. L. Stratonovich (*SIAM J. Control* **4**, 362–371, 1966), R. P. Feynman (*Rev. Mod. Phys.* **20**, 367–387, 1948), M. Kac (1949), R. H. Cameron (1960), and T. J. Lyons (*Rev. Mat. Iberoam.* **14**(2), 215–310, 1998). Discrete curvature and exterior cochain calculus trace to A. Girard (1629), T. Regge (*Nuovo Cimento* **19**, 558–571, 1961), A. N. Hirani (PhD thesis, Caltech, 2003), and M. Desbrun, A. N. Hirani, M. Leok & J. E. Marsden ([arXiv:math/0508341](https://arxiv.org/abs/math/0508341), 2005), with the Whitney map between cochains and continuous forms in H. Whitney (*Geometric Integration Theory*, Princeton Univ. Press, 1957); Lie-group integrators and Magnus methods are surveyed by A. Iserles, H. Z. Munthe-Kaas, S. P. Nørsett & A. Zanna (*Acta Numerica* **9**, 215–365, 2000); Wilson loops in lattice gauge theory go back to K. G. Wilson (*Phys. Rev. D* **10**, 2445, 1974); non-Abelian surface Stokes and whiskered $2$-group holonomy trace to L. Schlesinger (*Math. Ann.* **99**, 413–434, 1928), B. Broda (1992), and U. Schreiber & K. Waldorf (*J. Homotopy Relat. Struct.* **4**, 187–244, 2009).
3. **Exact algebraic identities and `binary64` / ten-decimal benchmarks (`manual derivation` / `NUM`)**: The chord–sagitta identity $(1-v_\epsilon)^2 + c_\epsilon^2 \equiv 1$, cancellation-free half-angle versine evaluation $v_\epsilon = 2\sin^2(\kappa\epsilon/2)$, the four-regime expansion of $\Sigma_{\mathrm{sag}}(\epsilon, \alpha)$, the three-line combinatorial Gauss–Bonnet proof, and all Taylor coefficients, IEEE-754 relative-error benchmarks, and $M = 4$ octant flux tables in [@ex-ch34-complex-step-and-ito-sagitta-benchmark] and [@ex-ch34-coarse-octant-stokes-exactness] are exact algebraic derivations or reproducible numerical evaluations (`NUM`).
4. **Unified circular-arc calculus reconstruction (`MODEL`)**: Rebuilding differentiation, product integration, and finite-mesh exterior calculus out of comparative rotors above $\epsilon \ge \varepsilon_{\mathrm{self}} > 0$ ([@def-ch34-arc-body-calculus-primitives]), identifying $D_1$ as the mod-$v_\epsilon$ quotient shadow, and interpreting Itô drift and Feynman kinetic phases as $\alpha = \frac{1}{2}$ sagitta resonance constitute this monograph's unified geometric synthesis (`MODEL`).
5. **Open problems in mathematical physics (`OPEN`).** Crossed-module face pasting ([@thm-ch34-crossed-module-surface-pasting]), the thin-homotopy characterization of piecewise linear surface signatures, and rough surface holonomy in the Young regime or with a supplied compatible enhancement are established. The remaining questions are gauge-covariant enhancement retaining independent surface data for $\alpha<\frac12$ and convergence of renormalized Wilson surfaces in the three- and four-dimensional continuum ([@prob-ch34-rough-nonabelian-surface-calculus], [Appendix C](appendix-c.md#sec-appendix-c-open-register), and bridges `H8`/`H9` in [Appendix E](appendix-e.md)).
:::

Setting the three historical frameworks side by side reveals at a glance how minimal circular-arc calculus dissolves three centuries of ad hoc patches:

| Core Dimension | 1. Classical Flat-Tangent Calculus (Newton–Leibniz · "Line for Curve") | 2. Stochastic & Path-Integral Patchwork (Itô / Stratonovich / Feynman) | 3. Minimal Circular-Arc Calculus (This Book · "Arc as Atom, Rotor for Difference") |
| :--- | :--- | :--- | :--- |
| **Elementary Atom & Aperture** | Flat tangent segment $(dx, dy)$ requiring continuum limit $dx \to 0$ | Flat increment $+$ bolted-on quadratic-variation rule $(dW_t)^2 = dt$ | **Finite-aperture ($\epsilon \ge \varepsilon_{\mathrm{self}} > 0$) rotor $\hat{\mathcal{D}}_\epsilon = \exp(\hat{\mathbf{B}}\kappa\epsilon)$** |
| **Fate of Sagitta $v_\epsilon$** | Discarded as $o(dx)$ (or killed axiomatically by $d^2 = 0$ in $D_1$) | Patched in ad hoc only at the Brownian exponent $\alpha = \frac{1}{2}$ | **Preserved via $(1-v_\epsilon)^2+c_\epsilon^2 \equiv 1$; $2\alpha - 1$ governs all four regimes** |
| **Behavior Across $\theta = \frac{\pi}{2}$** | Cartesian slope $\tan 90^\circ \to \pm\infty$ suffers chart blowup | Coordinate SDEs still require chart patches and Christoffel drifts | **Bounded angle–curvature pair $(\cos\theta, \sin\theta; \kappa)$ glides smoothly past $90^\circ$** |
| **Floating-Point Differentiation** | Real subtraction suffers catastrophic cancellation ($>100\%$ error at $10^{-16}$) | Monte Carlo finite-difference variance blows up as $\mathcal{O}(\epsilon^{-1})$ | **$90^\circ$ blind-zone complex step $\frac{1}{\epsilon}\operatorname{Im}f(x_0+\hat{\mathbf{i}}\epsilon)$ hits machine precision** |
| **Manifold & Unitary Integration** | Explicit Euler drifts off spheres and violates unitarity every step | Itô leaves manifolds; Stratonovich preserves chain rule in the limit | **Ordered rotor product has zero norm drift at all $\epsilon > 0$ (1st-order left, 2nd-order arc-midpoint, higher via Magnus)** |
| **Finite-Mesh Stokes & Formalization** | Incurs $\mathcal{O}(h^2)$ mesh error; formalization bogged down in Cauchy filters | Stochastic Green–Stokes restricted by adaptedness and integrability | **Abelian dart pairing & non-Abelian tree shelling have zero error at any $M \ge 1$ at the cochain level (error moved into edge quadrature); filter-free finite core** |

With comparative rotor differentials, the four-regime cumulative-sagitta phase transition, and `1—3—3—1` zero-error finite-mesh Stokes calculus all forged in place, before entering [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) to confront the **Riemann Hypothesis**, we turn this circular-arc lens in [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope) directly onto **causal spacetime intervals**: when time itself admits dual circular-arc closure into the corner-free primordial spacetime body $\mathcal{B}_\Omega$, what two-step flat-tangent distortion hides inside relativity's sharp-creased causal diamond $\diamondsuit$?

Explore all five progressive circular-arc calculus experiment cards in the full interactive laboratory below, proceed to [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope) to complete Chapter 30's deconstruction of the elementary spacetime cell, and then carry these primitives into [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md)—witnessing across [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md#sec-ch34-riemann-path-integral-and-prime-arcs)–[§31.6](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md#sec-ch39-riemann-1854-1859-spectral-manifold-polishing) how prime minimal arc-trihedra, the **second-order sagitta phase transition and Hermite–Biehler radial monotonicity lock**, and prime Adelic closure unite on Riemann's 1854 + 1859 critical-line spectral manifold!

::: {.viz src="arc-body-calculus-sandbox" height="640"}
**Full Interactive Laboratory for Minimal Circular-Arc Calculus: Rotors for Differences, the Sagitta Phase Transition, and Finite-Precision Stokes (`arc-body-calculus-sandbox`).** Toggle between the "Geometric Rotor Primitives" and "Calculus & Physics Operators" lenses and step freely across all five progressive experiment cards—"Osculating Rotor vs. Tangent Slope," "$90^\circ$ Blind-Sheet Complex Step," "Path-Ordered Rotor Tube & Sagitta Phase Transition," "Hemisphere Finite-Mesh Stokes," and "Closed Minimal-Arc Shell $d^2 = 0$" (cyan renders transverse chords $c_\epsilon = \sin(\kappa\epsilon)$, complex-step derivatives $\operatorname{Im}f(x_0 + \hat{\mathbf{i}}\epsilon)/\epsilon$, and the surviving outer rim $\partial\Sigma$; magenta highlights axial sagittas $v_\epsilon = 2\sin^2(\kappa\epsilon/2)$, forward-difference subtractive collapse, cumulative sagitta $\Sigma_{\mathrm{sag}}$ with Itô latitude $(1 - v_\epsilon)^N$, and Girard spherical excesses $\Omega(\Delta\mathcal{T}_k)$; violet renders osculating rotor disks $\hat{\mathcal{D}}_\epsilon$, the $90^\circ$ blind sheet $\operatorname{Im}f$, the path-ordered rotor tube, and closed minimal-arc shells; ink renders flat slopes $\tan\theta$, real-axis slices $f(x)$, and cancelling interior arcs $\pm\Phi$; amber strictly marks active controls and the projected stage handle; red is strictly reserved for `OPEN` problem markers inside the theory drawer; and green `LEAN ✓` badges mark instances of the eight `trureturing` frozen theorems wired on this page).
:::
