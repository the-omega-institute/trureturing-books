# 30.13 The Cayley–Klein Folded-Resolution Space $\mathbb{F}_{64}$: Far-Field Error Inversion, the $\frac{1}{8}$ Throat Absorption Lock, and Foveal Attention Zoom {#sec-ch30-cayley-klein-folded-resolution-space-f64}

> *"Since linear space is a space whose error grows larger the farther out one goes, we can construct a space altogether that folds far-away errors onto the resolution of a fixed space."*

In [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md), the model chooses $L_{\max}=3$. At that depth the edge-sum rule gives $4^3=64$ convex spherical cells in the positive octant $\mathcal E_{1/8}$, with nominal scale $\varepsilon_{\mathrm{self}}=2^{-3}=\frac18$. [§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md) uses that grid and `Chair44`’s seven-solid, one-empty corner arrangement to construct the fundamental quantum spacetime prototile $\mathcal Q_\Omega$ (`64 = 56 + 8`). Yet a decisive spatial-representation puzzle immediately confronts any finite-hardware observer: **if the model fixes the resolution of one frame at a $64$-cell octant grid, how can an observer represent an unbounded three-dimensional rational universe $\mathbb{Q}^3$ spanning subatomic to cosmological scales without suffering the catastrophic far-field error explosion of flat Cartesian linear space $\mathbb{L}^3$?**

The epigraph pinpoints the exact geometric inversion: flat Cartesian space suffers growing error at large distances because it forces a single local tangent plane to stand in for a closed projective manifold; conversely, pairing radical-free rational Cayley stereographic projection with Klein antipodal octant folding converts the divergent tangent norm-loss $\mathcal{E} = r^2$ directly into the rational compression denominator $D = 1 + r^2$, folding unbounded far-field drift onto the fixed $\frac{1}{8}$ throat absorption bin of $\mathcal{E}_{1/8}$! Before deriving this structure, we state our **four-tier epistemic contract**: first, at the commit resolved by this edition's lockfile, $7$ pure `OmegaMath` declarations on the self-dual waist jet and cubic nilpotency, orthogonal half-step triad excess, `S5` generator norm and fidelity, Hurwitz modulo-$5$ rank-one splitting and opposite-pair vanishing, and post-halting `Fractran` stability satisfy `declarations[<gid>].axioms = []` and carry the blue **`LEAN ✓ · Axiom-free`** badge; second, $13$ general frozen declarations on projective circle closure, dual-chart denominators, 4D conformal inversion and special conformal recentering, isotropic Schwarzschild throat involution, integer dyadic depth, and single-chart decoder discontinuity carry green **`LEAN ✓`**; third, far-field lever-arm reversal, macro-micro co-landing, and binary-star foveal zoom audits are marked **`manual derivation` / `NUM`**; fourth, the unified Cayley–Klein folded-resolution space $\mathbb{F}_{64}$ is marked **`MODEL`**, while continuum Einstein dynamics and horizon unitarity remain red **`OPEN`**.

---

## 30.13.1 Three Linear Far-Field Divergences, Zero-Axiom Rational Jet Anchors, and the Three-Step Construction of $\mathbb{F}_{64}$ {#sec-ch30-13-1}

Across classical physics and numerical computing, flat three-dimensional Cartesian space $\mathbb{L}^3$ is routinely mistaken for a neutral background stage. Under homogeneous projective geometry, however, $\mathbb{L}^3$ is merely the **first-order affine tangent approximation** `[1 : u_x : u_y : u_z]` pinned at the observer's local origin `[1 : 0 : 0 : 0]` (`MODEL` + `manual derivation`). As radial distance $r = \lVert\mathbf{u}\rVert$ grows ($r \to \infty$), this unclosed tangent sheet suffers three simultaneous far-field divergences:

1. **Tangent norm-loss divergence**: The departure of the unnormalized tangent vector $(1, \mathbf{u})$ from unit three-sphere norm $1$, $\mathcal{E}_{\mathrm{norm}}(\mathbf{u}) := \lVert(1, \mathbf{u})\rVert^2 - 1 = \lVert\mathbf{u}\rVert^2 = r^2 \to \infty$, blows up quadratically with distance;

2. **Angular lever-arm amplification**: For two rays $\mathbf{u}_r = (r, 0, 0)$ and $\mathbf{v}_r = (r, \delta r, 0)$ separated by a fixed transverse slope $\delta \in \mathbb{Q}_{>0}$, their projective direction ratio $[1 : \delta : 0]$ is strictly $r$-invariant, yet flat Euclidean squared separation $\Delta_{\mathbb{L}}^2(\mathbf{u}_r, \mathbf{v}_r) := \lVert\mathbf{u}_r - \mathbf{v}_r\rVert^2 = \delta^2 r^2 \to \infty$ magnifies the same angular offset by $r^2$;

3. **Linear `IEEE 754` floating-point grid tearing**: Standard `IEEE 754` floating-point arithmetic (`Literature`) widens adjacent representable spacing as $\operatorname{ULP}(r) = 2^{\lfloor\log_2 r\rfloor}\epsilon_{\mathrm{mach}} \propto r\cdot\epsilon_{\mathrm{mach}}$, triggering catastrophic low-bit absorption $(10^{20} + 1) - 10^{20} = 0$ at astronomical distances before overflowing into non-algebraic `Inf`/`NaN` traps:

$$
\begin{aligned}
\mathcal{E}_{\mathrm{norm}}(\mathbf{u}) &\;:=\; \lVert(1, \mathbf{u})\rVert^2 - 1 \;=\; r^2 \;\xrightarrow{r \to \infty}\; \infty, \\
\Delta_{\mathbb{L}}^2(\mathbf{u}_r, \mathbf{v}_r) &\;:=\; \lVert(r, 0, 0) - (r, \delta r, 0)\rVert^2 \;=\; \delta^2 r^2 \;\xrightarrow{r \to \infty}\; \infty, \\
\operatorname{ULP}(r) &\;\propto\; r\,\epsilon_{\mathrm{mach}}, \qquad (10^{20} + 1) - 10^{20} \;\leadsto\; 0 \;\leadsto\; \mathrm{Inf}/\mathrm{NaN}.
\end{aligned} \tag{30.13.1}
$$

Inverting the triple divergence of (30.13.1) requires neither irrational square roots nor transcendental functions. We first assemble seven pure `OmegaMath` declarations whose lockfile axiom lists satisfy `declarations[<gid>].axioms = []` at the commit resolved by this edition's lockfile, each carrying the blue **`LEAN ✓ · Axiom-free`** badge:

::: {.theorem #thm-ch30-f64-omega-axiom-free-anchors title="Self-Dual Waist Second-Order Jet & Cubic Nilpotency, Orthogonal Half-Step Quarter Excess, Norm-5 Prime-Rotor Uniform Fidelity, Hurwitz Modulo-5 Rank-One Splitting & Opposite-Pair Vanishing, and Post-Halting Fractran Stability" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
At the commit resolved by this edition's lockfile, all seven `OmegaMath` declarations above have empty axiom lists (`axioms = []`) and establish four exact algebraic guarantees:

1. **Second-order overlap jet at the self-dual waist $t = 1$ and strict cubic nilpotency** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): In the second-order rational jet ring `Jet2` ($\mathbb{Q}[\varepsilon]/(\varepsilon^3)$), the overlap jet at `IntRatio.one` ($t = 1$) and the cube of the infinitesimal generator `Jet2.var` satisfy:

   $$
   \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\varepsilon \cdot \varepsilon) \cdot \varepsilon \;\approx\; 0;
   $$

2. **Orthogonal half-step triad quarter excess and uniform norm-$5$ prime-rotor fidelity** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)): The polar reference `Quad4.one` and orthogonal half-step rays `pHalf`, `qHalf` satisfy $\operatorname{detGram3}(\mathrm{Quad4.one}, \mathrm{pHalf}, \mathrm{qHalf}) \approx \frac{1}{4}$; and every generator $g : \mathrm{S5.Generator}$ ($(1, \pm 2, 0, 0)$, $(1, 0, \pm 2, 0)$, $(1, 0, 0, \pm 2)$) satisfies $g.\mathrm{coordinates}.\mathrm{normSq} = 5$ and $g.\mathrm{coordinates}.\kappa = \frac{1}{5}$;

3. **Hurwitz modulo-$5$ rank-one outer splitting and opposite-pair zero-product criterion** ([`mod_five_rank_one`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one), [`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)): For all `g, h : Hurwitz.Generator` with residue factor tuple `f := g.factors`, its modulo-$5$ image in $M_2(\mathbb{F}_5)$ satisfies:

   $$
   \operatorname{split5}(g.\mathrm{coordinates}) = \operatorname{outer}(f.u, f.v, f.s, f.t), \quad \operatorname{split5}(g.\mathrm{coordinates}).\mathrm{isZero} = \mathrm{false}, \quad \bigl(\operatorname{split5}(g.\mathrm{coordinates})\cdot\operatorname{split5}(h.\mathrm{coordinates})\bigr).\mathrm{isZero} = g.\mathrm{isOpposite}(h);
   $$

4. **Post-halting idempotent stability of scalar `Fractran`** ([`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): For every `prog : Fractran.Program` and `k, n, extra : Omega.Nat`, halting `Fractran.Halts prog (Fractran.run prog k n)` implies `Fractran.run prog (k.add extra) n = Fractran.run prog k n`.
:::

::: proof
Clause 1 evaluates the degree-$2$ reciprocal jet of $1/(1+t^2) = 1/(2 + 2\varepsilon + \varepsilon^2)$ at $t = 1 + \varepsilon$ and checks that all three components of `(Jet2.var.mul Jet2.var).mul Jet2.var` vanish; Clause 2 expands the $3\times 3$ Gram determinant on `(1,0,0,0)`, `(1,1,0,0)`, `(1,0,1,0)` by integer cross-multiplication and reduces $1^2 + (\pm 2)^2 = 5$ across all six `S5.Generator` constructors.

Clause 3 reduces `Hurwitz.split5` across all six generators against `Matrix5.outer` and exhausts all $6\times 6 = 36$ modulo-$5$ products; Clause 4 inducts on `extra` via `run prog (k + extra) n = run prog extra (run prog k n)` where `advance` acts as the identity once halted. The full proof is checked by the Lean kernel.
:::

Standing on the zero-axiom rational bedrock of [@thm-ch30-f64-omega-axiom-free-anchors], instead of fighting $r^2 \to \infty$ with ever-wider exponent fields, we construct the Cayley–Klein folded-resolution space $\mathbb{F}_{64}$ in **three exact rational steps** (`MODEL` + `manual derivation`):

1. **Step 1: Radical-free Cayley stereographic folding $\Phi : \mathbb{Q}^3 \to S^3(\mathbb{Q})$ (turning divergent norm-loss into a compression denominator)**. For any rational input $\mathbf{u} = (u_x, u_y, u_z) \in \mathbb{Q}^3$, write its tangent norm-loss as $\mathcal{E}(\mathbf{u}) := \lVert\mathbf{u}\rVert^2 = u_x^2 + u_y^2 + u_z^2 \in \mathbb{Q}_{\ge 0}$. Using the polynomial identity $(1 - \mathcal{E})^2 + 4\mathcal{E} \equiv (1 + \mathcal{E})^2$, define the rational stereographic folding map:

$$
\Phi(\mathbf{u}) \;:=\; \left(\frac{1 - \mathcal{E}(\mathbf{u})}{1 + \mathcal{E}(\mathbf{u})},\; \frac{2\mathbf{u}}{1 + \mathcal{E}(\mathbf{u})}\right) \;=\; (w, x, y, z) \;\in\; S^3(\mathbb{Q}), \qquad \lVert\Phi(\mathbf{u})\rVert^2 \;=\; \frac{(1 - \mathcal{E})^2 + 4\mathcal{E}}{(1 + \mathcal{E})^2} \;\equiv\; 1. \tag{30.13.2}
$$

What exploded in (30.13.1) as $\mathcal{E} = r^2$ is now captured inside the rational denominator $D(\mathbf{u}) := 1 + r^2 \ge 1$: the origin $\mathbf{u} = \mathbf{0}$ maps to $(1, 0, 0, 0)$; the self-dual waist sphere $r = 1$ ($\kappa^* = \frac{1}{2}$ with maximal first-order jet sensitivity $\lvert -\frac{1}{2}\rvert = \frac{1}{2}$ in [@thm-ch30-f64-omega-axiom-free-anchors] Clause 1) maps to the equator $w = 0$; and as $r \to \infty$, $\Phi(\mathbf{u})$ converges smoothly to the antipodal throat pole $(-1, 0, 0, 0)$.

2. **Step 2. Read the waist flag before folding the coordinates.** Take the representative $\mathbf q=\Phi(\mathbf u)=(w,x,y,z)$ from (30.13.2). Record $\sigma_{\mathrm{waist}}(\mathbf u)=\mathbf 1_{[w<0]}$ (`beyondWaist`), which is $1$ for $\lVert\mathbf u\rVert^2>1$ and $0$ at the waist. Then take $\Pi_{\mathcal E}(\mathbf q)=(\lvert w\rvert,\lvert x\rvert,\lvert y\rvert,\lvert z\rvert)$ for the positive orthant reading of [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). Away from the coordinate hyperplanes, the $16$ open orthants of $S^3$ form $8$ pairs under the projective identification $\mathbf q\sim-\mathbf q$ of [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The absolute values agree across each pair of antipodes, but the flags differ whenever $w\ne0$. For example, $(1/2,0,0)$ and $(-2,0,0)$ map to $(3/5,4/5,0,0)$ and its antipode. The projective point alone cannot determine the original flag.

$$
\mathcal{F}_{\mathrm{oct}}(\mathbf{u}) \;:=\; \bigl(\Pi_{\mathcal{E}}(\Phi(\mathbf{u})),\; \sigma_{\mathrm{waist}}(\mathbf{u})\bigr) \;=\; \bigl((\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert),\; \mathbf{1}_{[\lVert\mathbf{u}\rVert^2 > 1]}\bigr) \;\in\; \mathcal{E}_{1/8} \times \mathbb{Z}_2. \tag{30.13.3}
$$

Before quantization, two inputs have the same $\mathcal F_{\mathrm{oct}}$ reading exactly when their three coordinates agree in absolute value. The flag and $\lvert w\rvert$ recover $w$. Since $1+w=2/(1+\lVert\mathbf u\rVert^2)>0$, dividing $(\lvert x\rvert,\lvert y\rvert,\lvert z\rvert)$ by $1+w$ recovers the absolute values of the input coordinates. The converse follows by substitution in (30.13.2). With $k$ nonzero coordinates, $2^k$ inputs share the reading.

For $\mathbf u\ne\mathbf 0$, stereographic inversion satisfies $\Phi(\mathbf{u} / \lVert\mathbf{u}\rVert^2) = (-w, x, y, z)$. Every exterior macro-vector and its interior micro-reciprocal land on the exact same $\mathcal{E}_{1/8}$ site! For instance, $\mathbf{u}_{\mathrm{macro}} = (8, 0, 0)$ and $\mathbf{u}_{\mathrm{micro}} = (\frac{1}{8}, 0, 0)$ co-land on the **exact same octant site**, separated cleanly by their $1$-bit waist polarity:

$$
\Phi(8, 0, 0) = \Bigl(-\frac{63}{65},\; \frac{16}{65},\; 0,\; 0\Bigr)\;(\sigma_{\mathrm{waist}} = 1), \qquad \Phi\Bigl(\frac{1}{8}, 0, 0\Bigr) = \Bigl(+\frac{63}{65},\; \frac{16}{65},\; 0,\; 0\Bigr)\;(\sigma_{\mathrm{waist}} = 0) \quad\Longrightarrow\quad \Pi_{\mathcal{E}} = \Bigl(\frac{63}{65},\; \frac{16}{65},\; 0,\; 0\Bigr).
$$

3. **Step 3. Measure the chord between signed representatives and quantize the absolute values separately.** Pulling back one-quarter of the $S^3$ squared chord distance along $\Phi$ and expanding $(1+A)(1+B) - [(1-A)(1-B) + 4\langle\mathbf{u},\mathbf{v}\rangle] \equiv 2(A + B - 2\langle\mathbf{u},\mathbf{v}\rangle) = 2\lVert\mathbf{u}-\mathbf{v}\rVert^2$ ($A := \lVert\mathbf{u}\rVert^2, B := \lVert\mathbf{v}\rVert^2$) gives (30.13.4). The folded readings alone cannot determine this quantity. For example, $\mathbf u=(1/2,0,0)$ and $\mathbf v=(-1/2,0,0)$ have identical readings, yet $d_{\mathbb F}^2(\mathbf u,\mathbf v)=16/25$ whereas $d_{\mathbb F}^2(\mathbf u,\mathbf u)=0$. Quantizing $\mathcal{E}_{1/8}$ at the model’s chosen nominal scale $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$ ([§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)) sets $\mathrm{quantizeOctant}_8(a_0,a_1,a_2,a_3) := \bigl(\min(7,\lfloor 8a_0\rfloor),\dots,\min(7,\lfloor 8a_3\rfloor)\bigr)$:

$$
\begin{aligned}
d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) &\;:=\; \frac{1}{4}\bigl\lVert\Phi(\mathbf{u}) - \Phi(\mathbf{v})\bigr\rVert^2 \;=\; \frac{1 - \langle\Phi(\mathbf{u}), \Phi(\mathbf{v})\rangle}{2} \;=\; \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\bigl(1 + \lVert\mathbf{u}\rVert^2\bigr)\bigl(1 + \lVert\mathbf{v}\rVert^2\bigr)} \;\in\; \mathbb{Q} \cap [0, 1], \\
d_{\mathbb{F}}^2(\mathbf{u}_r, \mathbf{v}_r) &\;=\; \frac{\delta^2 r^2}{(1 + r^2)\bigl(1 + (1 + \delta^2)r^2\bigr)} \;\underset{r \to \infty}{\sim}\; \frac{\delta^2}{1 + \delta^2}\,r^{-2} \;\longrightarrow\; 0 \quad \Bigl(<\; \varepsilon_{\mathrm{self}} = \frac{1}{8}\Bigr).
\end{aligned} \tag{30.13.4}
$$

Comparing (30.13.1) and (30.13.4) at fixed nonzero $\delta$, the numerator grows as $r^2$ and the denominator as $r^4$. For $r\ge16$, we have $\lvert w\rvert\ge255/257$. Each remaining coordinate has magnitude at most $2r/(1+r^2)\le32/257<1/8$. Every direction therefore lands in bin `(7, 0, 0, 0)`. This calculation uses exact arithmetic. A fixed-width implementation still needs to check the range of intermediate values.

---

## 30.13.2 Projective Antipodal Closure, Conformal Inversion Chord Law, Dynamic Foveal Zoom, and Prime-Rotor Winding Vernier {#sec-ch30-13-2}

Two questions arise. Which readings are covered by the dual-chart denominator bound and by the discontinuity result on a rational circle? When two distant points share bin `(7, 0, 0, 0)`, what information must we retain to resolve them after recentering? We first list thirteen general frozen declarations at the commit resolved by this edition's lockfile, each carrying the green **`LEAN ✓`** badge.

::: {.theorem #thm-ch30-f64-cayley-conformal-inversion-anchors title="Division-Free Projective Circle Antipodal Closure, Dual-Chart MRP Half-Bound & Ball Containment, 4D Conformal Inversion Chord Law & Special Conformal Recentering, Isotropic Schwarzschild Throat Involution, Integer Quarter-Depth Soundness, and Single-Chart Decoder Discontinuity" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_sum_one,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_involutive,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
Across the frozen projective circle closure, dual-chart Modified Rodrigues Parameter (MRP), four-dimensional Lorentz conformal group, ADM isotropic Schwarzschild geometry, arithmetic-horizon quarter-depth, and wrapped-gyroscope calibration-shell modules, the following five groups of thirteen theorems hold:

1. **Rational circle unit norm, overlap–spread complementarity, division-free antipodal closure at `[p:0]`, and projective scale invariance** ([`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)): For integers $(p, q)$ obeying `Nonzero p q` and any $k \neq 0$, under `IntRatio.Equivalent` ($\approx$):

   $$
   \operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1, \quad \kappa(p,q) + \operatorname{spread}(p,q) \approx 1, \quad \kappa(kp,kq) \approx \kappa(p,q),
   $$

   and at the projective throat slot $[p:0]$ ($p \neq 0$) evaluation closes without division by zero at $\kappa(p,0) \approx 0$, $\operatorname{spread}(p,0) \approx 1$, $\operatorname{cayleyX}(p,0) \approx -1$, and $\operatorname{cayleyY}(p,0) \approx 0$;

2. **Dual-chart singularity-free MRP denominator unity, constructive half-bound disjunction, and closed unit-ball containment** ([`dual_chart_denom_sum_one`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_sum_one), [`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half), [`dual_chart_ball_containment`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment)): Every pair `u, v : RatVec3` satisfies $\operatorname{denomPlus}(\mathbf{u},\mathbf{v}) + \operatorname{denomMinus}(\mathbf{u},\mathbf{v}) \approx 1$, constructive disjunction $\frac{1}{2} \le \operatorname{denomPlus}(\mathbf{u},\mathbf{v}) \lor \frac{1}{2} \le \operatorname{denomMinus}(\mathbf{u},\mathbf{v})$ under `IntRatio.Le`, and $\langle\operatorname{output}(\mathbf{u},\mathbf{v}), \operatorname{output}(\mathbf{u},\mathbf{v})\rangle \le 1$;

3. **4D conformal inversion involutivity, exact chordal difference identity, and special conformal recentering** ([`conformalInv_involutive`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_involutive), [`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq), [`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula)): On `V4` with quadratic form $\eta := \mathrm{minkowskiNormSq}$, conformal inversion $I(x) := x / \eta(x)$ satisfies for $\eta(x) \neq 0,\, \eta(y) \neq 0,\, \operatorname{sctDenom}(b, x) \neq 0$:

   $$
   I(I(x)) = x, \qquad \eta\bigl(I(x)\bigr) = \eta(x)^{-1}, \qquad \eta\bigl(I(x) - I(y)\bigr) = \frac{\eta(x - y)}{\eta(x)\,\eta(y)}, \qquad K_b(x) := \operatorname{sct}(b, x) = I\bigl(I(x) + b\bigr);
   $$

4. **Isotropic Schwarzschild throat area lower bound and exterior–interior inversion isometry** ([`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)): For $M > 0$ and $r > 0$ with $\psi_M(r) = 1 + \frac{M}{2r}$, $R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2$, and $I_M(r) = \frac{M^2}{4r}$, one has $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r)$, $\psi_M(I_M(r))^4(I_M'(r))^2 = \psi_M(r)^4$, $I_M(I_M(r)) = r$, $(I_M(r) < \frac{M}{2} \iff \frac{M}{2} < r)$, and $R_{\mathrm{areal}}(M, r) \ge 2M$ (with equality iff $r = \frac{M}{2}$);

5. **Integer dyadic quarter-depth soundness and universal discontinuity of single-chart real shell decoders** ([`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound), [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)): For `c, d, p, q, N : Nat` with $0 < d$, $0 < p$, and $\operatorname{quarterDepth}(c, d, p, q) \le N$, the integer bound $c\cdot q < (d\cdot p)\cdot 4^{N+1}$ holds; and on any rational circle shell $N \in \mathbb{Q}_{>0}$, although a real right-inverse decoder exists ($\exists f : \mathbb{R} \to \mathbb{R},\, \mathrm{Decodes}\;N\;f$), **every** single-chart decoder $f$ fails shell continuity at every rational point $(a, b) \in \mathbb{Q}^2$ with $a^2 + b^2 = N$ ($\neg\,\mathrm{ContinuousWithinAt}\;f\;(\mathrm{shellReadings}\;N)\;(\mathrm{measured}\;N\;a\;b)$).
:::

::: proof
Clauses 1 and 2 follow from homogeneous polynomial identity $(p^2 - q^2)^2 + (2pq)^2 = (p^2 + q^2)^2$, direct evaluation at $q = 0$, signed case splitting on $w_p$, and the nonnegative stereographic slack $2\lvert w_p\rvert(r_p + \lvert w_p\rvert) \ge 0$; Clauses 3 and 4 expand $\eta(x/\eta(x) - y/\eta(y)) = \frac{\eta(y) - 2\langle x,y\rangle_\eta + \eta(x)}{\eta(x)\eta(y)}$, compose $I \circ I$, and complete the square $\bigl(\sqrt{r} - \frac{M}{2\sqrt{r}}\bigr)^2 \ge 0$.

Clause 5 inducts on the recursion fuel of `quarterDepth` to establish $4^{N+1}$ and exploits winding-branch jumps across dense rational circle points to show every single-valued right inverse tears at least one one-sided limit. The full proof is checked by the Lean kernel.
:::

Clause 5 of [@thm-ch30-f64-cayley-conformal-inversion-anchors] (`inverse_discontinuous`) concerns exact decoders that recover `horizontal` from the calibrated reading `measured` on a rational circle. Clause 2 guarantees that at least one of the two normalized denominators of a rotor product is at least $1/2$. Neither result gives a continuous inverse for the folded reading. The role of the waist flag follows directly from (30.13.2). We now examine input recentering and rotor iteration (`MODEL` and `manual derivation`).

1. **Foveal attention recentering.** Retain or reobserve the inputs, choose a focus $\mathbf u_{\mathrm{focus}}\in\mathbb Q^3$, translate by $\mathbf u'=\mathbf u-\mathbf u_{\mathrm{focus}}$, and recompute $\Phi(\mathbf u')$ and the bins. A function of the old bin alone cannot separate two points that shared it. The four-dimensional special conformal map $K_b$ in Clause 3 and the inverse throat frame $\mathbf U_{\mathrm{throat}}^{-1}$ of [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) serve as comparisons here. Input translation preserves the difference vector and changes the denominator in (30.13.4).

$$
d_{\mathbb{F},\,\mathbf{u}_{\mathrm{focus}}}^2(\mathbf{u}, \mathbf{v}) \;:=\; d_{\mathbb{F}}^2(\mathbf{u} - \mathbf{u}_{\mathrm{focus}},\, \mathbf{v} - \mathbf{u}_{\mathrm{focus}}) \;=\; \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\bigl(1 + \lVert\mathbf{u} - \mathbf{u}_{\mathrm{focus}}\rVert^2\bigr)\bigl(1 + \lVert\mathbf{v} - \mathbf{u}_{\mathrm{focus}}\rVert^2\bigr)}. \tag{30.13.5}
$$

Consider a distant unit-separated binary star $\mathbf{a} = (1000, 0, 0)$ and $\mathbf{b} = (1001, 0, 0)$: while unattended ($\mathbf{u}_{\mathrm{focus}} = \mathbf{0}$), both stars co-occupy the throat bin `(7, 0, 0, 0)` with $d_{\mathbb{F}}^2(\mathbf{a}, \mathbf{b}) = \frac{1}{1{,}000{,}001 \times 1{,}002{,}002} \approx 9.98 \times 10^{-13} \ll \frac{1}{8}$; the instant attention locks onto $\mathbf{u}_{\mathrm{focus}} = \mathbf{a}$, star $\mathbf{a}' = \mathbf{0}$ seats at the origin bin `(7, 0, 0, 0)` (`beyondWaist = false`), companion $\mathbf{b}' = (1, 0, 0)$ snaps onto the `[1:1]` self-dual equatorial waist ($\kappa^* = \frac{1}{2}$, bin `(0, 7, 0, 0)`) at $d_{\mathbb{F}}^2(\mathbf{0}, (1, 0, 0)) = \frac{1}{2} > \frac{1}{8}$, and the old origin $\mathbf{0}$ recedes to $(-1000, 0, 0)$ into the opposite throat bin `(7, 0, 0, 0)` (`beyondWaist = true`)! Three analogies help illustrate the model: the biological **retinal fovea** (packing high-acuity cones into the central $\sim 2^\circ$ macula while pooling peripheral rods and saccading to recenter), J. L. Gustafson's 2017 projective tapered floating-point **`Posit`** format (`Literature`, concentrating bit density near $\pm 1$ with single-point `NaR` infinity closure, generalized by $\mathbb{F}_{64}$ to 3D `Octarcon` octant polarity and dynamic foveal translation), and celestial holography / Schwarzschild throat inversion $I_M(r) = \frac{M^2}{4r}$ across $r = \frac{M}{2}$.

2. **Prime-rotor winding vernier.** On a flat torus, integer translations identify $1000.25$ with $0.25$. For comparison with the modulo-$5$ calculations in [@thm-ch30-f64-omega-axiom-free-anchors] Clauses 2–3, consider the positive powers of the single rotor $\mathbf r_5=(3,4,0,0)/5$. In the complex plane of the first two components, $(3+4i)^2=-7+24i\equiv3+4i\pmod 5$. By induction neither coefficient of $(3+4i)^k$ is divisible by $5$. Even after taking absolute values, the reduced denominator $5^k$ distinguishes all $k\ge1$ in exact rational arithmetic. Quantization leaves at most $8^4$ bins, so even with the flag we cannot distinguish all step counts. The arrows in (30.13.6) show just the absolute values.

$$
\mathbf{r}_5^1 = \frac{(3,4,0,0)}{5} \mapsto \Bigl(\frac{3}{5},\frac{4}{5},0,0\Bigr),\quad \mathbf{r}_5^2 = \frac{(-7,24,0,0)}{25} \mapsto \Bigl(\frac{7}{25},\frac{24}{25},0,0\Bigr),\quad \mathbf{r}_5^3 = \frac{(-117,44,0,0)}{125} \mapsto \Bigl(\frac{117}{125},\frac{44}{125},0,0\Bigr) \in \mathcal{E}_{1/8}. \tag{30.13.6}
$$

The five defining spatial-representation properties of flat Cartesian `IEEE 754` space, flat toroidal wrapping, and $\mathbb{F}_{64}$ align side by side below:

| Spatial Representation Axis | Flat Cartesian Space $\mathbb{L}^3$ (`IEEE 754`) | Flat Torus Quotient $\mathbb{T}^3$ ($\mathbf{x} \bmod 1$) | Cayley–Klein Folded Space $\mathbb{F}_{64}$ (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Carrier & infinity topology** | Unbounded affine tangent sheet; overflows to `±Inf`/`NaN` | Periodic quotient cube; lacks an infinity pole | Fixed octant + polarity $\mathcal{E}_{1/8} \times \mathbb{Z}_2$; `[p:0] -> (-1,0)` |
| **Far-field angular error ($r \to \infty$)** | Lever-arm blowup $\Delta_{\mathbb{L}}^2 = \delta^2 r^2 \to \infty$, $\operatorname{ULP} \propto r\epsilon_{\mathrm{mach}}$ | Uniform local spacing, but erases global scale $r$ | Jacobian-damped $d_{\mathbb{F}}^2 \sim \frac{\delta^2}{1+\delta^2}r^{-2} \to 0$; $\frac{1}{8}$ throat lock |
| **Macro–micro distinguishability** | Finite exponent bits underflow to $0$ or overflow | **Catastrophic periodic aliasing** $\mathbf{x} + \mathbf{n} \equiv \mathbf{x}$ ($\mathbf{n}\in\mathbb{Z}^3$) | For $r>0$ and $r\ne1$, the flag distinguishes $\mathbf u$ from $\mathbf u/r^2$ |
| **Single-chart continuity & seams** | Single affine chart diverges at projective horizon | Sawtooth discontinuity across every wall $x_i \in \mathbb{Z}$ | One normalized product denominator is at least $1/2$. Folding still loses directional signs |
| **Dynamic attention recentering** | Demands global bit reallocation or origin rescaling | Shift alters phase without focusing local resolution | Translation sends the focus to the origin and points a unit distance away to the waist |

---

## 30.13.3 Formal Definition, Exact Rational Audit Ledger, Four-Tier Epistemic Closure, and Baton Pass to Chapter 31 {#sec-ch30-13-3}

We now record the formal five-tuple definition of $\mathbb{F}_{64}$, verify all five rational benchmarks, and seal the four-tier epistemic ledger:

::: {.definition #def-ch30-cayley-klein-folded-resolution-space title="Cayley–Klein Folded-Resolution Space F_64: Rational Stereographic Folding, Octant Polarity Duality, Jacobian-Damped Chord Metric, and Foveal Zoom (MODEL)"}
Over the model’s chosen $L_{\max} = 3$ ($4^3 = 64$-cell, nominal scale $\varepsilon_{\mathrm{self}} = \frac{1}{8}$) hardware of the fundamental quantum spacetime prototile $\mathcal{Q}_\Omega$, the **Cayley–Klein folded-resolution space** is the five-tuple $\mathbb{F}_{64} := \bigl(\mathbb{Q}^3,\, \Phi,\, \mathcal{E}_{1/8} \times \mathbb{Z}_2,\, d_{\mathbb{F}}^2,\, \mathrm{quantizeOctant}_8\bigr)$ (designated **`MODEL`**):

1. **Unbounded rational tangent input domain $\mathbb{Q}^3$**: Carries arbitrary three-dimensional rational displacements $\mathbf{u} = (u_x, u_y, u_z) \in \mathbb{Q}^3$ relative to the current observer focus together with the tangent norm-loss functional $\mathcal{E}(\mathbf{u}) := \lVert\mathbf{u}\rVert^2 \in \mathbb{Q}_{\ge 0}$;

2. **Radical-free Cayley stereographic map $\Phi$.** Equation (30.13.2) maps $\mathbb Q^3$ bijectively onto $S^3(\mathbb Q)\setminus\{(-1,0,0,0)\}$. Every image point has unit norm. Substitution of $\mathbf u=(x,y,z)/(1+w)$ for a sphere point with $w\ne-1$ verifies the inverse using $x^2+y^2+z^2=1-w^2$. Extending along a coordinate axis to infinity adds the missing pole via the homogeneous circle parameter $[p:0]$ with $p\ne0$.

3. **Orthant reading and waist flag $\mathcal E_{1/8}\times\mathbb Z_2$.** Read $\mathbf 1_{[w<0]}$ from the first component of $\Phi(\mathbf u)$ and pair it with the four absolute values as in (30.13.3). The projective point determines the absolute values. On the full sphere the two representatives give the same flag only on the equator $w=0$, where both give $0$. For finite inputs the polar class $[1:0:0:0]$ also determines the flag, since its only available representative is $\Phi(\mathbf 0)=(1,0,0,0)$ and the flag is $0$.

4. **Squared half-chord length $d_{\mathbb F}^2$.** For two signed representatives, compute $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) := \frac{1}{4}\lVert\Phi(\mathbf{u}) - \Phi(\mathbf{v})\rVert^2 = \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2)} \in \mathbb{Q} \cap [0, 1]$.

5. **Fixed $\frac{1}{8}$-octant quantizer $\mathrm{quantizeOctant}_8$ and dynamic zoom interface**: Quantizes each nonnegative octant coordinate at aperture $\varepsilon_{\mathrm{self}} = \frac{1}{8}$ via $\mathrm{quantizeOctant}_8(a_0,a_1,a_2,a_3) := \bigl(\min(7,\lfloor 8a_0\rfloor),\dots,\min(7,\lfloor 8a_3\rfloor)\bigr) \in \{0,\dots,7\}^4$, coupled with foveal recentering $\mathbf{u} \mapsto \mathbf{u} - \mathbf{u}_{\mathrm{focus}}$ and the $p = 5$ prime-rotor vernier $\mathbf{r}_5 = \frac{1}{5}[3:4:0:0]$. Recentering uses the original input, and the vernier retains its exact denominator. Compare the left multiplication $\overline a p$ on unit quaternions in [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md).
:::

The five components of $\mathbb{F}_{64}$, their rational invariants, kernel anchors, and fixed-hardware roles are summarized below:

| $\mathbb{F}_{64}$ Component | Exact Rational Map & Invariant | Related theorems (scope as above) | Fixed-Hardware Role (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Tangent domain $\mathbb{Q}^3$** | $\mathbf{u} \in \mathbb{Q}^3$, norm-loss $\mathcal{E}(\mathbf{u}) = \lVert\mathbf{u}\rVert^2$ | [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) | Supplies unbounded rational offsets around current focus |
| **Cayley folding $\Phi$** | $\bigl(\frac{1-\mathcal{E}}{1+\mathcal{E}}, \frac{2\mathbf{u}}{1+\mathcal{E}}\bigr)$, $\lVert\Phi(\mathbf{u})\rVert^2 \equiv 1$ | [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) | Turns $r^2$ blowup into $1+r^2$ denominator; closes throat |
| **Klein pair $\mathcal{E}_{1/8}\times\mathbb{Z}_2$** | $(\lvert w\rvert,\lvert x\rvert,\lvert y\rvert,\lvert z\rvert)$ + `beyondWaist` bit | [`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half), [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) | The flag distinguishes the two sides of the waist. Spatial signs remain unknown |
| **Squared half-chord length $d_{\mathbb{F}}^2$** | $\frac{\lVert\mathbf{u}-\mathbf{v}\rVert^2}{(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2)} \in \mathbb{Q}\cap [0,1]$ | [`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq), [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry) | Inverts angular lever-arm divergence at $O(r^{-2})$ |
| **$\frac{1}{8}$ bins & zoom vernier** | $\min(7,\lfloor 8a_i\rfloor)$, $\mathbf{u}-\mathbf{u}_{\mathrm{focus}}$, $\mathbf{r}_5 = \frac{1}{5}[3:4:0:0]$ | [`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula), [`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero) | Absorbs far field in `(7,0,0,0)`; waist zoom & $5^k$ vernier |

We now verify all five quantitative benchmarks of the folded-resolution space $\mathbb{F}_{64}$ by exact rational arithmetic (`manual derivation` / `NUM`):

::: {.example #ex-ch30-f64-far-field-damping-and-foveal-zoom-audit title="Quantitative Audit: Dual-Path Chord Identity on Asymmetric Test Point, Lever-Arm Reversal, Macro r = 8 vs. Micro 1/8 Co-Landing, Throat Absorption, and Binary-Star Foveal Zoom"}
We audit all five benchmark witnesses of the folded-resolution space $\mathbb{F}_{64}$ ([@def-ch30-cayley-klein-folded-resolution-space]) in exact reduced fractions (`manual derivation` / `NUM`):

1. **Unit-sphere norm lock and exact dual-path chord agreement on $\mathbf{u}_{\mathrm{test}} = (\frac{3}{2}, -\frac{4}{3}, 5)$**: Evaluating $\mathcal{E}(\mathbf{u}_{\mathrm{test}}) = \frac{9}{4} + \frac{16}{9} + 25 = \frac{81 + 64 + 900}{36} = \frac{1045}{36}$ and $1 + \mathcal{E} = \frac{1081}{36}$, then comparing against $\mathbf{v}_0 = (4, 0, 0)$ ($\Phi(\mathbf{v}_0) = (-\frac{15}{17}, \frac{8}{17}, 0, 0)$) confirms exact equality between the 4D chord definition and the rational closed form:

   $$
   \begin{aligned}
   \Phi(\mathbf{u}_{\mathrm{test}}) &= \Bigl(-\frac{1009}{1081},\; \frac{108}{1081},\; -\frac{96}{1081},\; \frac{360}{1081}\Bigr), \qquad \lVert\Phi(\mathbf{u}_{\mathrm{test}})\rVert^2 = \frac{1{,}018{,}081 + 11{,}664 + 9{,}216 + 129{,}600}{1081^2} = \frac{1{,}168{,}561}{1{,}168{,}561} = 1, \\
   \frac{1}{4}\bigl\lVert\Phi(\mathbf{u}_{\mathrm{test}}) - \Phi(4,0,0)\bigr\rVert^2 &= \frac{1}{2}\Bigl(1 - \frac{15{,}135 + 864}{1081 \times 17}\Bigr) = \frac{2378}{2 \times 18{,}377} = \mathbf{\frac{1189}{18{,}377}} = \frac{1189 / 36}{(1081 / 36) \times 17} = \frac{\lVert\mathbf{u}_{\mathrm{test}} - (4,0,0)\rVert^2}{\bigl(1 + \lVert\mathbf{u}_{\mathrm{test}}\rVert^2\bigr)(1 + 16)}.
   \end{aligned}
   $$

2. **Far-field angular lever reversal at $\delta = \frac{1}{2}$ across $r \in \{1, 4, 16\}$**: On $\mathbf{u}_r = (r, 0, 0)$ and $\mathbf{v}_r = (r, \frac{r}{2}, 0)$, flat squared distance explodes whereas the folded chord metric contracts strictly monotonically below $\frac{1}{8}$:

   $$
   \Delta_{\mathbb{L}}^2(r) = \frac{r^2}{4} \in \Bigl\{\mathbf{\frac{1}{4}},\; \mathbf{4},\; \mathbf{64}\Bigr\} \quad\text{vs.}\quad d_{\mathbb{F}}^2(r) = \frac{r^2}{(1+r^2)(4+5r^2)} \in \Bigl\{\mathbf{\frac{1}{18}},\; \mathbf{\frac{4}{357}},\; \mathbf{\frac{64}{82{,}497}}\Bigr\}, \qquad d_{\mathbb{F}}^2(16) < d_{\mathbb{F}}^2(4) < d_{\mathbb{F}}^2(1) < \frac{1}{8}.
   $$

3. **Exact octant co-landing of macro $r = 8$ and micro $r = \frac{1}{8}$**: $\mathbf{u}_{\mathrm{macro}} = (8, 0, 0)$ gives $\Phi = (-\frac{63}{65}, \frac{16}{65}, 0, 0)$ (`beyondWaist = true`) and $\mathbf{u}_{\mathrm{micro}} = (\frac{1}{8}, 0, 0)$ gives $\Phi = (+\frac{63}{65}, \frac{16}{65}, 0, 0)$ (`beyondWaist = false`), co-landing on $\bigl(\mathbf{\frac{63}{65}}, \mathbf{\frac{16}{65}}, \mathbf{0}, \mathbf{0}\bigr) \in \mathcal{E}_{1/8}$ (both quantizing to bin `(7, 1, 0, 0)`).

4. **Far-field drift absorption (`farA = (16, 0, 0)` vs. `farB = (1000, 0, 0)`)**: Since $\lfloor 8\cdot\frac{255}{257}\rfloor = 7, \lfloor 8\cdot\frac{32}{257}\rfloor = 0$ and $\lfloor 8\cdot\frac{999{,}999}{1{,}000{,}001}\rfloor = 7, \lfloor 8\cdot\frac{2000}{1{,}000{,}001}\rfloor = 0$, both land in throat bin **`(7, 0, 0, 0)`** with chord distance locked strictly inside $\frac{1}{8}$:

   $$
   \Delta_{\mathbb{L}}^2\bigl((16,0,0), (1000,0,0)\bigr) = 984^2 = \mathbf{968{,}256} \quad\text{vs.}\quad d_{\mathbb{F}}^2\bigl((16,0,0), (1000,0,0)\bigr) = \frac{968{,}256}{257 \times 1{,}000{,}001} = \mathbf{\frac{968{,}256}{257{,}000{,}257}} < \frac{1}{8}.
   $$

5. **Foveal recentering on a distant binary star (`star1 = (1000, 0, 0)`, `star2 = (1001, 0, 0)`)**: Pre-focus, both stars share throat bin **`(7, 0, 0, 0)`**; shifting $\mathbf{u}_{\mathrm{focus}} = (1000, 0, 0)$ maps them to $\mathbf{0}$ (bin `(7, 0, 0, 0)`) and $(1, 0, 0)$ (equatorial waist bin `(0, 7, 0, 0)`), increasing the squared half-chord length by over five hundred billionfold:

   $$
   d_{\mathbb{F}}^2\bigl((1000,0,0), (1001,0,0)\bigr) = \frac{1}{1{,}000{,}001 \times 1{,}002{,}002} = \mathbf{\frac{1}{1{,}002{,}003{,}002{,}002}} \ll \frac{1}{8} \quad\xrightarrow{\;\mathbf{u}_{\mathrm{focus}} = (1000,0,0)\;}\quad d_{\mathbb{F}}^2\bigl(\mathbf{0}, (1,0,0)\bigr) = \mathbf{\frac{1}{2}} > \frac{1}{8}.
   $$

| Benchmark Scenario | Input Pair $(\mathbf{u}, \mathbf{v})$ | Flat Squared Gap $\Delta_{\mathbb{L}}^2$ | Folded Chord Metric $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v})$ | $\frac{1}{8}$-Bin & Polarity Audit |
| :--- | :---: | :---: | :---: | :--- |
| **Dual-path chord check** | $(\frac{3}{2},-\frac{4}{3},5)$ vs. $(4,0,0)$ | $\frac{1189}{36}$ | $\mathbf{\frac{1189}{18{,}377}}$ | Exact match between 4D chord & closed form |
| **Angular lever reversal** | $(r,0,0)$ vs. $(r,\frac{r}{2},0)$, $r=1,4,16$ | $\frac{1}{4} \to 4 \to 64$ | $\mathbf{\frac{1}{18} \to \frac{4}{357} \to \frac{64}{82{,}497}}$ | Strictly $< \frac{1}{8}$ and monotonically damped |
| **Macro–micro co-landing** | $(8,0,0)$ vs. $(\frac{1}{8},0,0)$ | $\frac{3969}{64}$ | $\frac{3969}{4225}$ | Co-land on $(\frac{63}{65},\frac{16}{65},0,0)$, `beyondWaist`: `true`/`false` |
| **Far-field throat lock** | $(16,0,0)$ vs. $(1000,0,0)$ | $968{,}256$ | $\mathbf{\frac{968{,}256}{257{,}000{,}257}} < \frac{1}{8}$ | Both absorbed into throat bin **`(7, 0, 0, 0)`** |
| **Binary-star foveal zoom** | $(1000,0,0), (1001,0,0)$ pre/post focus | $1 \to 1$ | $\mathbf{\frac{1}{1{,}002{,}003{,}002{,}002} \to \frac{1}{2}}$ | After recentering, the primary is at the origin and its companion at the waist |
:::

::: {.remark #rem-ch30-f64-epistemic-boundary title="Literature Lineage and Four-Tier Epistemic Audit for the Folded-Resolution Space F_64 (Literature / OPEN)"}
Every mathematical claim and architectural synthesis in this section is partitioned across four strict epistemic tiers:

1. **Machine-checked Lean 4 kernel anchors (at the commit resolved by this edition's lockfile)**: The $7$ pure `OmegaMath` declarations in [@thm-ch30-f64-omega-axiom-free-anchors] satisfy `declarations[<gid>].axioms = []` (blue **`LEAN ✓ · Axiom-free`** badge); the $13$ general frozen declarations in [@thm-ch30-f64-cayley-conformal-inversion-anchors] (with `[propext]` recorded on the projective-circle, dual-chart MRP, and quarter-depth declarations, and `{propext, Classical.choice, Quot.sound}` bounding the conformal-inversion, Schwarzschild-throat, and calibration-shell declarations) carry green **`LEAN ✓`**;

2. **Rational orthogonal parametrization, stereographic compactification, and tapered-precision literature (`Literature`, not formalized beyond the declarations above)**: Rational parametrization of orthogonal matrices is due to A. Cayley (*J. Reine Angew. Math.* **32**, 119–123, 1846); stereographic and one-point compactification follow B. Riemann (1854) and P. Alexandroff (*Math. Ann.* **92**, 294–301, 1924); projective antipodal geometry follows F. Klein (1872); binary floating-point arithmetic follows IEEE Std 754-1985 / 754-2019; and projective real-circle tapered-precision `Posit` (`Unum Type III`) arithmetic is due to J. L. Gustafson & I. Yonemoto (*Supercomput. Front. Innov.* **4**(2), 71–86, 2017);

3. **Exact rational arithmetic and finite algebraic audits (`manual derivation` / `NUM`)**: The polynomial chord identity, the $O(r^{-2})$ angular lever damping in (30.13.4), and the exact reduced-fraction audits in [@ex-ch30-f64-far-field-damping-and-foveal-zoom-audit] ($\frac{1189}{18{,}377}$ dual-path agreement, $\frac{1}{18} > \frac{4}{357} > \frac{64}{82{,}497}$ lever reversal, $(\frac{63}{65}, \frac{16}{65}, 0, 0)$ co-landing, $\frac{968{,}256}{257{,}000{,}257} < \frac{1}{8}$ shared `(7,0,0,0)` throat absorption, and post-focus $d_{\mathbb{F}}^2 = \frac{1}{2}$) follow by exact finite rational arithmetic;

4. **Unified model synthesis and two unclosed open frontiers (`MODEL` / `OPEN`)**: The five-tuple folded-resolution space $\mathbb{F}_{64}$ ([@def-ch30-cayley-klein-folded-resolution-space]) together with its foveal recentering zoom and prime-rotor vernier belongs to **`MODEL`**, while deriving continuum $3+1$D dynamical spin-$2$ Einstein field equations and matter couplings from the discrete folded grid ([@prob-ch34-gravity-dynamics-and-coupling]) and establishing finite-observer horizon unitarity across black-hole and cosmological horizons ([@prob-appendix-d-time-horizon]) remain strictly red **`OPEN`**.
:::

Across thirteen sections—from interior-chord tunneling in [§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md) and minimal circular-arc calculus in [§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md), through the dual-arc spacetime body $\mathcal{B}_\Omega$, the octant atom $\mathcal{E}_{1/8}$, the *Taiji* Klein throat, `Spectre`/`Chair44` strongly aperiodic monotiles, co-origin $\theta^*$ temporal gravity, the chosen three-layer cutoff $L_{\max}=3$, and the fundamental quantum spacetime prototile $\mathcal{Q}_\Omega$ (`64 = 56 + 8`)—Chapter 30 now seals its spatial closure inside $\mathbb{F}_{64}$, folding unbounded far-field error onto fixed $64$-cell resolution while aligning the self-dual equatorial waist $r = 1 \iff \kappa^* = 1 - \kappa^* = \frac{1}{2}$ and contiguous prime register directly with the arithmetic critical line of Chapter 31:

$$
\begin{aligned}
\text{Chapter 30 (folded prototile }\mathcal{Q}_\Omega / \mathbb{F}_{64}\text{)}\quad &r = 1 \;\Longleftrightarrow\; w = 0 \;\Longleftrightarrow\; \kappa^* = 1 - \kappa^* = \tfrac{1}{2}, \qquad \mathcal{P}_3 = \{2,3,5,7,11,13\}, \\
\text{Chapter 31 (critical-line balance)}\quad &\lvert\rho - 1\rvert^2 - \lvert\rho\rvert^2 = 1 - 2\operatorname{Re}(\rho), \qquad \Bigl\lvert\frac{\rho - 1}{\rho}\Bigr\rvert = 1 \;\Longleftrightarrow\; \operatorname{Re}(\rho) = \tfrac{1}{2}.
\end{aligned}
$$

Following this exact geometric relay—from the spatial stereographic waist $r = 1$ ($\kappa^* = \frac{1}{2}$) to the Möbius unit circle $\bigl\lvert\frac{\rho - 1}{\rho}\bigr\rvert = 1$ ($\operatorname{Re}(\rho) = \frac{1}{2}$)—let us carry this Klein-folded, prime-rotor-driven quantum prototile into **[Chapter 31 Minimal Circular-Arc Calculus Enters the Riemann Hypothesis](ch31-arc-calculus-and-riemann-hypothesis.md)**, from prime-arc path integrals in [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md) to three generations of positivity in [§31.10](ch31-s10-positivity-three-generations-and-asymmetric-grh-closure.md)!

::: {.viz src="cayley-klein-folded-resolution-f64-sandbox" height="620"}
Complete laboratory (`OMEGA//F64-FOLD`): inside the shared three-column dark laboratory shell, the one-eighth unit-ball 3D stage unites five progressive experiment cards (`flat-far-field-divergence-vs-cayley-folding`, `klein-octant-macro-micro-colanding`, `throat-one-eighth-absorption-lock`, `foveal-binary-star-recentering-zoom`, `prime-rotor-five-winding-vernier`) and three toggleable layers (`1/8 bins: cubic grid and |w| shells`, `Flat ruler L³ (magenta)`, `Fold paths: flat point → folded point`); the dual-lens toggle switches in place between `Exact Rational Fold & Lean Kernel Lens (LEAN ✓ / NUM)` and `Fixed 64-Cell Hardware & Foveal Attention Lens (MODEL)`; cyan renders folded points, chords, and `1/8` quantization bins, violet renders the throat bin `(7, 0, 0, 0)` and the far side of the waist `r = 1`, magenta renders the far-field squared distance $\delta^2 r^2$ growing like $r^2$ along the flat ruler `L³`, amber is reserved for the active preset, rail, and `#stageHandle`, and red is confined to the two `OPEN` boundaries in `#basis` and `#drawerEvidence` ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).
:::
