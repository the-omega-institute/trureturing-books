# 30.7 The One-Eighth Spherical Minimal-Arc Information Atom, Three-Axis Isotropy, the Three-Dimensional Taiji Sphere Core Ring, and Rational Self-Similar Nesting {#sec-ch30-octant-information-atom-and-taiji-self-similar-sphere}

> *"So in essence, the minimal circular-arc body cleaved out of 1/8 of the minimal sphere is the most fundamental element of information, Auric—this minimal circular-arc body has three orthogonal dimensions and is isotropic."*
>
> *"What is the relationship between Taiji and the minimal circular-arc body? Once Taiji is lifted to three dimensions, the twin fish-eyes are actually a single line, while the central critical curve of the Taiji diagram is precisely the cross-section of those two fish-eye spheres—yielding an isotropic Taiji sphere whose 1/8 is an exact minimal circular-arc body. And one Taiji divides into two circles, which in turn divide into two Taijis—a self-similar nesting that must likewise hold on the minimal circular-arc body."*

Once [§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md) showed that information is never generated ex nihilo and that missing circular-arc gaps witness unresolved informational residuals—interlocking the symmetry breaking of the closed-shell isotropic canvas `Aurum` ($5d^{10},\; \Delta\tau = 0$) into the active observer focus `Auric` ($5d^8$) in [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md) with the 3D Clifford–Hopf *Taiji* manifold and *Bagua* spinor skeleton in [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)—the twin epigraphs drive circular-arc geometry down to its irreducible atomic root: **why is `1/8` of the minimal sphere the most fundamental irreducible element of information? In what exact sense is `Auric`'s bounded minimal circular-arc body three-dimensionally orthogonal and isotropic? When planar *Taiji* is lifted to a 3D sphere, why are the twin fish-eyes a single closed core line, why is the central S-critical curve the exact cross-section of two tangent inner spheres, and why is `1/8` of that 3D *Taiji* sphere an exact minimal circular-arc body? Finally, how does the self-similar nesting of "one *Taiji* dividing into two circles, and two circles into two *Taijis*" preserve rational directions and a rational total area share on the minimal circular-arc body? Are the individual shares rational too?**

Taking a flat Euclidean cube $[0, 1]^3$ as an information cell leaves extrinsic polyhedral crease deficits along every edge; by contrast, cleaving the compact unit sphere along three mutually orthogonal memory great circles carves out the **tri-rectangular spherical octant $\mathcal{E}_{1/8}$**, which simultaneously resolves the eightfold sign aliasing of squared Born overlaps and fuses extremal Gram volume, a $\pi$-free $\frac{1}{8}$ area share, a $+90^\circ$ parallel-transport holonomy gate, the $4 + 4 = 8$ 3D *Taiji* tennis-ball seam, and $(2^L, 4^L, 8^L)$ rational self-similar nesting into one decidable geometric nucleus.

Frozen declarations come from the `trureturing` commit resolved by this edition's lock file. Interpreting the tri-rectangular spherical octant $\mathcal{E}_{1/8}$ as the `Auric` minimal-arc information atom, the 3D *Taiji* core-ring and $4 + 4 = 8$ tennis-ball seam correspondence, and the finite-halting $(2^L, 4^L, 8^L)$ self-similar hierarchy is designated **`MODEL` (interpretive model)** ([@def-ch30-octant-atom-and-taiji-nesting-hierarchy]); six pure `OmegaMath` theorems with strictly empty transitive axiom closure (`axioms = []` and `strict_omega.axioms = []`, earning the blue **`LEAN ✓ · Axiom-free`** badge) are grouped in [@thm-ch30-octant-taiji-omega-axiom-free-anchors], paired with ten general frozen theorems covering orthogonal-complement projections, Gram nonnegativity, the $120^\circ$ six-beat spinor orbit, ternary heap absorption, orbital quadrupoles and Haar character annihilation, the Hopf ray kernel, and circle overlap–spread unity in [@thm-ch30-octant-taiji-isotropy-hopf-anchors] (green **`LEAN ✓`**); the `1 → 1/2 → 1/4 → 1/8` sign-disambiguation ledger, $\mathcal{E}_{1/8}$ Gram extremality and $+90^\circ$ Levi-Civita holonomy, Hurwitz triality conjugation by `r = (1,1,1,1)`, 3D *Taiji* core-ring $\Gamma_{\mathrm{eye}}$ and twin inner-sphere $\mathcal{O}_\pm$ slice equations, and the first-level excess identity and area results at all depths of the spherical quadtree have **`manual derivations`** ([@ex-ch30-octant-extremality-and-dyadic-midpoint-audit]); Girard–Euler–Gauss spherical geometry, the Rao–Čencov positive-octant Fisher–Rao metric, the Zhou Dunyi–Shao Yong–Leibniz *Taiji* binary lineage, and Clifford–Hopf fibrations are isolated in [@rem-ch30-octant-girard-fisher-rao-taiji-literature] (**`Literature` / `OPEN`**), while continuum 4D gravitational coupling, three-generation Standard Model fermion couplings, and AF-GUT threshold closure remain strictly **`OPEN`** ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-ch34-sm-generations-and-couplings], [@prob-ch39-af-gut-threshold-and-proton-stability]).

---

## 30.7.1 Three Orthogonal Memory Cuts (1 → 1/2 → 1/4 → 1/8) and the Tri-Rectangular Information Atom {#sec-ch30-7-1}

We first record six strictly zero-axiom `OmegaMath` theorems from the commit resolved by this edition's lock file (with `axioms = []` and `strict_omega.axioms = []`, each carrying the blue **`LEAN ✓ · Axiom-free`** badge) anchoring orthogonal triad excess, Hurwitz core norms, the self-dual midpoint rational 2-jet, finite simplicial loop exactness, and post-halting automaton stability:

::: {.theorem #thm-ch30-octant-taiji-omega-axiom-free-anchors title="Zero-Axiom Orthogonal-Triad Quarter Gram Excess, Hurwitz Core Doubled Norm Four, Midpoint Rational 2-Jet, Simplicial Loop Vanishing & Two-Cochain Exactness, and Post-Halting FRACTRAN Stability" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
Across the zero-axiom Bargmann–Gram, Hurwitz matrix and FRACTRAN automaton, second-order rational jet, and simplicial coboundary modules of `OmegaMath`, the following four groups of six axiom-free propositions hold:

1. **Orthogonal Half-Step Triad Quarter Gram Excess and Hurwitz Core Doubled Norm Four** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)): Under `Omega.IntRatio.Equivalent`, the canonical integral quaternions $\mathrm{Quad4.one} = (1,0,0,0)$, $p_{\mathrm{Half}} = (1,1,0,0)$, and $q_{\mathrm{Half}} = (1,0,1,0)$ satisfy $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$; and every projective core representative `u : Hurwitz.Core` satisfies `u.doubled.normSq = 2 * 2 = 4`;

2. **Self-Dual Midpoint Second-Order Rational Fidelity Jet** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)): Under `Omega.Jet2.Equivalent`, the fidelity 2-jet at `IntRatio.one` ($x_0 = 1$) satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$;

3. **Closed Vertex-Chain Loop Vanishing and Simplicial Two-Cochain Exactness with Explicit Basepoint** ([`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any vertex type $V$, `G : AddCommGroup A` obeying `laws : G.Laws`, and $0$-cochain $f : C^0(V, A)$, every closed chain `chain : VertexChain V base base` at `base : V` satisfies `chain.sum G (d0 G f) = G.zero`; and given an explicit base vertex `base : V`, every $2$-cochain $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$;

4. **Idempotent Post-Halting FRACTRAN Stability** ([`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): For every `prog : Fractran.Program` and `k, n : Nat`, whenever `Fractran.Halts prog (Fractran.run prog k n)` holds, every `extra : Nat` satisfies `Fractran.run prog (k + extra) n = Fractran.run prog k n`.
:::

::: proof
Clauses 1 and 2 reduce by finite integer cross-multiplication over `IntRatio` and `Jet2`, evaluating $2^2 + 0 + 0 + 0 = 4$ and $1^2 + (\pm 1)^2 + (\pm 1)^2 + (\pm 1)^2 = 4$ across all twelve finite constructors of `Hurwitz.Core`.

Clause 3 inducts structurally on finite directed chains to cancel interior relay vertices, specializes both endpoints to `base` for loop vanishing, and witnesses choice-free exactness via the explicit cone homotopy $e(x, y) := F(\mathrm{base}, x, y)$ paired with $d_1 H_2 + H_3 d_2 = \mathrm{id}$ and $d_2 d_1 = 0$ over `G.Laws`; Clause 4 inducts on `extra` from `step prog m = none`. The full proof is checked by the Lean kernel.
:::

Why is the irreducible atom of information neither an uncut whole sphere nor a hemisphere or quarter-lune, but specifically the **`1/8` tri-rectangular minimal circular-arc body $\mathcal{E}_{1/8}$**? Recall [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md) and [§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md): an uncut closed-shell sphere (`Aurum`) carries no boundary or directional landmark, while on the pure-imaginary homogeneous ternion sphere $[0 : x : y : z]$ ($N = x^2 + y^2 + z^2 > 0$), squared Born overlaps $(\kappa_1, \kappa_2, \kappa_3) := \bigl(\frac{x^2}{N}, \frac{y^2}{N}, \frac{z^2}{N}\bigr)$ give the same readings under coordinate sign flips on $S^2$. When all three coordinates are nonzero, there are eight distinct signed representatives. Zero coordinates contribute no sign choices. For example, $\pm\mathbf{e}_1$ gives two representatives before any cuts.

Following Card 1, cut the sphere along the mutually orthogonal great-circle planes $x = 0$, $y = 0$, and $z = 0$ in that order (corresponding to the orthogonal-complement projections $P_i + P_i^\perp = I$). Keep the nonnegative side at each cut, halving the spherical share step by step along `1 → 1/2 → 1/4 → (1/2)³ = 1/8` (`manual derivation` / `NUM`). The table counts signed representatives with three nonzero coordinates.

| Orthogonal great-circle cuts | Spherical domain and half-space constraints | Spherical area share | Remaining sign aliasing and probability-simplex map |
| --- | --- | --- | --- |
| $0$ cuts (uncut closed sphere) | Full unit sphere $S^2$ (boundaryless) | $(\frac{1}{2})^0 = \mathbf{1}$ | $2^3 = \mathbf{8}$-fold aliasing $(\pm x, \pm y, \pm z)$, zero directional anchor |
| $1$st cut (plane $x = 0$) | Hemisphere $x \ge 0$ (single circle) | $(\frac{1}{2})^1 = \mathbf{\frac{1}{2}}$ | $2^2 = \mathbf{4}$-fold aliasing $(+x, \pm y, \pm z)$ |
| $2$nd cut (plane $y = 0$) | $90^\circ$ spherical lune $x \ge 0, y \ge 0$ | $(\frac{1}{2})^2 = \mathbf{\frac{1}{4}}$ | $2^1 = \mathbf{2}$-fold aliasing $(+x, +y, \pm z)$, with signs $(+,+,+)$ and $(+,+,-)$ |
| **$3$rd cut (plane $z = 0$)** | **Tri-rectangular octant atom $\mathcal{E}_{1/8}$ ($x, y, z \ge 0$)** | **$(\frac{1}{2})^3 = \mathbf{\frac{1}{8}}$** | **$2^0 = \mathbf{1}$. Each sign orbit has a unique nonnegative representative $(\lvert x\rvert, \lvert y\rvert, \lvert z\rvert)$, and coordinatewise squaring maps it into the real probability simplex $\Delta_2(\mathbb{R})$.** |

With all three coordinates nonzero, two cuts leave two sign choices for the same reading. Three is the largest number of mutually orthogonal cut planes in this space. Hence the third cut isolates the positive-octant spherical simplex $\mathcal{E}_{1/8}$, mapping real unit amplitudes $(u_1, u_2, u_3) \in \mathcal{E}_{1/8} \subset S^2$ bijectively onto the 2-simplex via $(u_1, u_2, u_3) \mapsto (u_1^2, u_2^2, u_3^2)$ and reducing each signed rational ray fiber $[0 : \pm x : \pm y : \pm z]$ to a unique nonnegative ray projecting into the rational probability simplex:

$$
\mathcal{E}_{1/8} \;:=\; \bigl\{\mathbf{u} = (u_1, u_2, u_3) \in S^2 \;\big|\; u_1 \ge 0,\; u_2 \ge 0,\; u_3 \ge 0\bigr\}, \qquad \Delta_2(\mathbb{Q}) \;:=\; \bigl\{(\kappa_1, \kappa_2, \kappa_3) \in \mathbb{Q}_{\ge 0}^3 \;\big|\; \kappa_1 + \kappa_2 + \kappa_3 = 1\bigr\}.
$$

In information geometry, restricting the round spherical line element to $\mathcal{E}_{1/8}$ pulls back directly to the Fisher–Rao metric on three-outcome distributions, densely populated by radical-free primitive Euler four-square quadruples (such as $[0:1:2:2] \mapsto (\frac{1}{9}, \frac{4}{9}, \frac{4}{9})$ and $[0:2:3:6] \mapsto (\frac{4}{49}, \frac{9}{49}, \frac{36}{49})$):

$$
ds_{\mathcal{E}_{1/8}}^2 \;=\; du_1^2 + du_2^2 + du_3^2 \;=\; \frac{1}{4}\left(\frac{d\kappa_1^2}{\kappa_1} + \frac{d\kappa_2^2}{\kappa_2} + \frac{d\kappa_3^2}{\kappa_3}\right), \qquad \kappa_i = u_i^2.
$$

::: {.viz src="octant-taiji-sphere-nesting-sandbox" preset="three-cuts-to-one-eighth-octant" height="540"}
**Three Orthogonal Memory Great-Circle Cuts (`1 → 1/2 → 1/4 → 1/8`) and Genesis of the Tri-Rectangular Information Atom (`three-cuts-to-one-eighth-octant`).** Suspended with cyan ($x = 0, y = 0$) and magenta ($z = 0$) cut-plane rings at center stage, the sphere is cleaved across three orthogonal steps, halving the active share from full sphere `1` through hemisphere `1/2` and lune `1/4` down to the violet tri-rectangular octant minimal-arc atom $\mathcal{E}_{1/8}$ while pruning the eight signed copies of `(3, 4, 12)/13` from magenta aliased copies down to the single cyan positive-octant ray wired to the ink reading-simplex plate (resolving `8 → 4 → 2 → 1` sign aliasing). In the web figure, drag the playback slider to replay each cut (blue `LEAN ✓ · Axiom-free` anchors [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), and green `LEAN ✓` anchors [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)).
:::

Keeping the labels of two orthogonal lines in a common plane lets us ask how accurately noisy square readings determine their direction. Apply a transverse rotation, project back to the original plane and measure a pair of throat fidelities at each of two known settings. These four readings give a uniform bound on inversion error for all real directions. [Directional error from four labeled throat readings](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#ex-ch30-four-labelled-throat-readings)

Anchored at the three orthogonal pure-imaginary basis ternions $\mathbf{e}_1 = (0,1,0,0)$, $\mathbf{e}_2 = (0,0,1,0)$, $\mathbf{e}_3 = (0,0,0,1)$, the tri-rectangular octant atom $\mathcal{E}_{1/8}$ simultaneously attains three irreplaceable geometric extrema (`manual derivation` / `NUM` + `LEAN ✓`):

1. **Global maximum of three-ray Bargmann–Gram volume `detGram3(e₁, e₂, e₃) ≡ 1`**: By Hadamard's inequality and [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg), every nonzero ray triple obeys $0 \le \operatorname{detGram3}(a, b, c) \le 1$ (vanishing on coplanar great circles and equaling $\frac{1}{4}$ on the half-step triad $(\mathbf{1}, p_{1/2}, q_{1/2})$ by [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)), whereas mutually orthogonal $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ uniquely saturates $\operatorname{detGram3}(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3) = \det \mathbf{I}_3 \equiv 1$ with zero inter-channel cross-talk;

2. **$\pi$-free spherical area share $\frac{1}{8}$ and quarter-turn Girard spherical excess**: All three vertex angles of $\mathcal{E}_{1/8}$ equal an exact right angle ($\frac{1}{4}$ turn $= 90^\circ$), so turn-normalized Girard spherical excess ($1\text{ turn} = 2\pi\text{ rad} = 360^\circ$) and full-sphere area share cancel $\pi$ identically:

   $$
   \widehat{E}(\mathcal{E}_{1/8}) \;:=\; \left(\frac{1}{4} + \frac{1}{4} + \frac{1}{4}\right) - \frac{1}{2} \;=\; \frac{1}{4}\text{ turn}\;(90^\circ), \qquad \frac{\operatorname{Area}(\mathcal{E}_{1/8})}{\operatorname{Area}(S^2)} \;=\; \frac{\pi R^2 / 2}{4\pi R^2} \;\equiv\; \frac{1}{8};
   $$

3. **Levi-Civita parallel-transport $+90^\circ$ orthogonal mode-swap gate**: Starting with tangent vector $\mathbf{v}_0 = \mathbf{e}_2 \in T_{\mathbf{e}_1}S^2$ (where $(\mathbf{e}_2, \mathbf{e}_3)$ forms a right-handed basis around outward normal $\mathbf{n} = \mathbf{e}_1$), parallel transport counterclockwise around $\mathbf{e}_1 \to \mathbf{e}_2 \to \mathbf{e}_3 \to \mathbf{e}_1$ carries geodesic tangent $\mathbf{e}_2 \mapsto -\mathbf{e}_1$ along the $xy$-leg, holds plane normal $-\mathbf{e}_1 \mapsto -\mathbf{e}_1$ constant along the $yz$-leg, and carries reversed geodesic tangent $-\mathbf{e}_1 \mapsto +\mathbf{e}_3$ back along the $zx$-leg:

   $$
   \mathbf{e}_2 \;\xrightarrow{\;\mathbf{e}_1 \to \mathbf{e}_2\;}\; -\mathbf{e}_1 \;\xrightarrow{\;\mathbf{e}_2 \to \mathbf{e}_3\;}\; -\mathbf{e}_1 \;\xrightarrow{\;\mathbf{e}_3 \to \mathbf{e}_1\;}\; +\mathbf{e}_3, \qquad \mathbf{H}_{\partial\mathcal{E}_{1/8}}(\mathbf{e}_2, \mathbf{e}_3) \;=\; (\mathbf{e}_3, -\mathbf{e}_2),
   $$

   simultaneously sending $\mathbf{e}_3 \mapsto -\mathbf{e}_2$, so intrinsic octant curvature natively executes an exact $+90^\circ$ ($\frac{1}{4}$-turn) quantum mode-swap gate! We audit four benchmark spherical ray triples side by side:

| Spherical ray triple $(a, b, c)$ | Pairwise overlaps $\kappa_{ij}$ | Gram volume $\operatorname{detGram3}$ | Turn-normalized excess $\widehat{E}$ and holonomy |
| --- | --- | --- | --- |
| Coplanar great-circle arc $(\mathbf{e}_1, \mathbf{m}_{12}, \mathbf{e}_2)$ | $(\frac{1}{2}, \frac{1}{2}, 0)$ | $0$ (zero solid span) | $\widehat{E} = 0$, holonomy rotation $0^\circ$ |
| Orthogonal half-step lune $(\mathbf{1}, p_{1/2}, q_{1/2})$ | $(\frac{1}{2}, \frac{1}{2}, \frac{1}{4})$ | $\frac{1}{4} = 0.250000$ | Half-step excess quantum ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)) |
| Equilateral fish-eye core $(\mathbf{m}_{12}, \mathbf{m}_{23}, \mathbf{m}_{31})$ | $(\frac{1}{4}, \frac{1}{4}, \frac{1}{4})$ | $\frac{1}{2} = 0.500000$ | $\widehat{E} = 3\alpha - \frac{1}{2} \approx 0.087740$ turn ($\approx 31.59^\circ$) |
| **Tri-rectangular octant atom $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$** | **$(0, 0, 0)$** | **$1 = 1.000000$ (global max)** | **$\widehat{E} = \frac{1}{4}$ turn, exact $+90^\circ$ mode-swap gate** |

::: {.viz src="octant-taiji-sphere-nesting-sandbox" preset="octant-extremality-holonomy-and-triality" height="540"}
**Extremal Octant Gram Volume (`detGram3 = 1`), Quarter-Turn Spherical Excess, and `+90°` Parallel-Transport Holonomy (`octant-extremality-holonomy-and-triality`).** Bounded by three cyan $90^\circ$ great-circle arcs between $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$, the violet octant atom $\mathcal{E}_{1/8}$ carries a magenta parallel-transported tangent vector from the cyan dashed reference vector $\mathbf{e}_2$ at $\mathbf{e}_1$ through $-\mathbf{e}_1$ back to $\mathbf{e}_1$ as $+\mathbf{e}_3$, revealing the $+90^\circ$ holonomy rotation alongside the violet `[0:1:1:1]` triality orbit. In the web figure, drag the playback slider to replay all three transport legs (blue `LEAN ✓ · Axiom-free` badges anchor [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) and [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)).
:::

### Recovering the cuts from spherical areas {#sec-ch30-octant-area-inverse}

The experiment gives the area of the positive octant formed by three orthogonal cuts. Can the cell areas recover the cuts when the planes are tilted? Take any three oriented unit normals $n_1,n_2,n_3$ to planes through the centre. Label a point $x$ by the signs $\sigma_i=\pm1$ of $n_i\cdot x$. Let $A_\sigma$ be the area of the sign cell on the unit sphere divided by $4\pi$. Boundaries have zero area, as do empty cells. The antipodal map gives $A_\sigma=A_{-\sigma}$.

Merge the four cells where signs $i$ and $j$ differ. The third cut drops out, leaving two opposite spherical lunes. Each opens by the angle $\theta_{ij}$ between the two normals and occupies $\theta_{ij}/(2\pi)$ of the sphere. The same ratio holds at the endpoints, when the two great circles coincide. Thus

$$
D_{ij}=\sum_{\sigma_i\ne\sigma_j} A_\sigma,\qquad
\theta_{ij}=\pi D_{ij},\qquad
g_{ij}=n_i\cdot n_j=\cos(\pi D_{ij}).
$$

The diagonal entries are $1$, so the labeled areas give the entire Gram matrix. Equal Gram matrices make the correspondence between the normals an isometry of their spans, which extends to a common $\mathrm{O}(3)$ transformation. Common rotations and reflections preserve the areas, so a full-rank triple and its mirror image give the same readings.

The Gram matrix also gives each area directly. Let $S_i=\operatorname{sgn}(n_i\cdot X)$ for a uniformly sampled point $X$ on the sphere. The indicator of cell $\sigma$ is $\prod_i(1+\sigma_i S_i)/8$. Antipodal symmetry cancels the odd terms. The mean of $S_i S_j$ is $1-2D_{ij}=(2/\pi)\arcsin g_{ij}$, giving

$$
A_\sigma=\frac18+\frac{1}{4\pi}\sum_{i<j}\sigma_i\sigma_j\arcsin g_{ij}.
$$

All eight shares equal $1/8$ exactly when the normals are pairwise orthogonal. If $\delta=\max_\sigma |A_\sigma-1/8|$, each $D_{ij}$ sums four entries, so $|\theta_{ij}-\pi/2|\le 4\pi\delta$. Equality is attained by tilting just one pair away from a right angle while keeping the third normal perpendicular to both.

Which area data can occur? Write $q_0=A_{+++}$ and let $q_i$ be the share of the cell with just sign $i$ negative. Each antipodal partner has the same share, so $\sum_k q_k=1/2$. The recovered angles are $\theta_{ij}=2\pi(q_i+q_j)$. Factoring the Gram determinant as $(1-g_{12}^2)(1-g_{13}^2)-(g_{23}-g_{12}g_{13})^2$ and using the cosine difference identity gives

$$
 \det G=4\sin h\prod_{i<j}\sin(h-\theta_{ij})
       =4\prod_{k=0}^3\sin(2\pi q_k),\qquad
 h=(\theta_{12}+\theta_{13}+\theta_{23})/2.
$$

Conversely, any four positive $q_k$ with sum $1/2$ give angles strictly between $0$ and $\pi$ and a positive determinant. The unit-diagonal Gram matrix is then positive definite. Three independent unit normals realize it, and the cell formula recovers the prescribed shares.

Suppose only the four antipodal pair areas are given, with the pairs written as $[\sigma]=\{\sigma,-\sigma\}$. Sign flips send $[+++]$ to any pair. Coordinate permutations fix $[+++]$ and freely permute the other three pairs, represented by the sign strings with one minus. Thus the $2^3\cdot3!$ signed permutations realize all $24$ permutations of the four pairs. The kernel consists of the identity and simultaneous reversal of all three signs. Equal area multisets can therefore be aligned by a signed permutation and then inverted as labeled data. The unlabeled areas determine the cuts up to a common orthogonal transformation, reordering the cuts, and reversing their normals.

Normalize $(2,0,-1),(0,1,1),(0,0,1)$ to obtain the three normals. In the order $12,13,23$, their inner products are $-1/\sqrt{10},-1/\sqrt5,1/\sqrt2$, with arcsines $-a,-b,\pi/4$, where $a=\arctan(1/3)$ and $b=\arctan(1/2)$. The tangent addition rule gives $\tan(a+b)=1$ with $a+b\in(0,\pi/2)$, so $a+b=\pi/4$. Substitution gives

$$
(A_{+++},A_{-++},A_{+-+},A_{++-})
=\left(\frac18,\frac14,\frac18-\frac{b}{2\pi},\frac18-\frac{a}{2\pi}\right).
$$

Exactly $+++$ and $---$ have share $1/8$. The three angular corrections cancel for this pair even though every inner product between distinct normals is nonzero.

The cuts in this example have integer normals. How restrictive is it to require all four representative cell shares to be rational? Take three planes through the center with linearly independent integer normals $v_i$ of arbitrary length. A rational normal gives an integer normal in the same direction after clearing denominators. Set $n_i=v_i/\lVert v_i\rVert$. In the area simplex $q_k>0$, $\sum_k q_k=1/2$, exactly eight rational area types are attainable (manual derivation). The table lists the sorted values of $48q_k$. The signed permutations above realize every ordering of each row. For total shares of antipodal pairs, divide the last column by $24$.

| $(g_{12}^2,g_{13}^2,g_{23}^2)$ | $v_1$ | $v_2$ | $v_3$ | Sorted $48q_k$ |
| -------------------------- | ------------ | ------------ | ------------ | ---------------- |
| $(0,0,0)$ | $(1,0,0)$ | $(0,1,0)$ | $(0,0,1)$ | $(6,6,6,6)$ |
| $(1/4,0,0)$ | $(1,1,0)$ | $(1,0,1)$ | $(1,-1,-1)$ | $(4,4,8,8)$ |
| $(1/2,0,0)$ | $(1,0,0)$ | $(1,1,0)$ | $(0,0,1)$ | $(3,3,9,9)$ |
| $(3/4,0,0)$ | $(1,1,0)$ | $(1,2,-1)$ | $(-1,1,1)$ | $(2,2,10,10)$ |
| $(1/4,1/4,0)$ | $(1,0,1)$ | $(1,1,0)$ | $(1,-1,0)$ | $(2,6,6,10)$ |
| $(1/4,1/2,0)$ | $(1,0,1)$ | $(1,1,0)$ | $(0,0,1)$ | $(1,5,7,11)$ |
| $(1/4,1/4,1/4)$ | $(1,1,0)$ | $(1,0,1)$ | $(0,1,1)$ | $(4,4,4,12)$ |
| $(1/4,1/2,1/2)$ | $(1,1,0)$ | $(1,0,1)$ | $(1,0,0)$ | $(2,4,4,14)$ |

By the inverse equation $\theta_{ij}/\pi=2(q_i+q_j)$ and the cell area formula, all four $q_k$ are rational if and only if all three $\theta_{ij}/\pi$ are rational. Put $r_{ij}=g_{ij}^2$. Then

$$
r_{ij}=\frac{(v_i\cdot v_j)^2}{(v_i\cdot v_i)(v_j\cdot v_j)}\in\mathbb Q.
$$

If $\theta_{ij}/\pi$ is rational, $z=e^{2\mathrm{i}\theta_{ij}}$ is a root of unity, so $z+z^{-1}=4r_{ij}-2$ is a rational algebraic integer between $-2$ and $2$. It must be one of the five integers in that interval. Independence rules out $r_{ij}=1$, leaving $0,1/4,1/2,3/4$. The corresponding values of $\arcsin(g_{ij})/\pi$ are $0,\pm1/6,\pm1/4,\pm1/3$, respectively, so these squared inner products also suffice for rational angles.

Write $(a,b,c)=(r_{12},r_{13},r_{23})$ and $P=g_{12}g_{13}g_{23}$. Each $\lVert v_i\rVert$ occurs twice in the denominator of $P$, so $P$ is rational. Independence requires

$$
\det G=1-a-b-c+2P>0,\qquad P^2=abc.
$$

With at most one nonzero entry, all four patterns satisfy the determinant condition. With exactly two, their sum must be less than $1$, leaving $(1/4,1/4)$ and $(1/4,1/2)$. With three, $abc$ is a rational square. Among the factors $1/4,1/2,3/4$, only $1/2$ has an odd exponent of $2$ and only $3/4$ has an odd exponent of $3$, so each of those two factors must occur an even number of times. The triples are $(1/4,1/4,1/4)$, $(1/4,1/2,1/2)$, and $(1/4,3/4,3/4)$. The first two give determinants $1/2$ and $1/4$ when $P>0$, and nonpositive determinants when $P<0$. The third gives a determinant of at most zero.

With one or two nonzero inner products, keep a normal common to those pairs fixed and orient the others to make the nonzero products positive. With all three nonzero, make $g_{12},g_{13}>0$. Then $P>0$ makes $g_{23}>0$ as well. Reordering the normals puts the squared inner products in the order shown. The integer normals in the table are independent and have the indicated nonnegative inner products. To compute the last column, the cell formula gives $48A_\sigma$ as $6$ plus three signed corrections. Their magnitudes are $0,2,3,4$ for the four respective values of $r_{ij}$, and their signs are $\sigma_i\sigma_j$.

Among these eight rational-area spectra, only the regular octant admits three rational unit normals in a common orthogonal frame. The same holds for three rational unit vertices of any one cell in such a frame.

For rational unit normals, only $r_{ij}=0$ and $1/4$ among the candidates above are rational squares. Suppose $g_{ij}=\pm1/2$. If $n_i\ne\mathbf e_1$, reflect across the plane with normal $n_i-\mathbf e_1$ to send $n_i$ to $\mathbf e_1$ while preserving rational coordinates. The last two coordinates of $n_j$ would then have squares summing to $3/4$. Clearing denominators and common factors gives a primitive solution to $X^2+Y^2=3Z^2$. Reduction modulo $3$ forces $X$ and $Y$ to be divisible by $3$, which in turn forces $Z$ to be divisible by $3$. Thus all normals are orthogonal.

All cells use the same three dual basis directions up to sign, so rational unit vertices of one cell suffice for all eight. For any cell's unit vertices $u_1,u_2,u_3$, let $D=|\det[u_1,u_2,u_3]|>0$ and $S=1+u_1\cdot u_2+u_2\cdot u_3+u_3\cdot u_1$. The lab uses the Van Oosterom–Strackee solid angle formula

$$
E=4\pi A_\sigma=2\operatorname{atan2}(D,S),\qquad
z=e^{\mathrm{i}E}=\frac{(S+\mathrm{i}D)^2}{S^2+D^2}.
$$

Since $D,S,A_\sigma$ are rational, $z$ is a root of unity in $\mathbb Q(\mathrm{i})$. Its trace $z+z^{-1}$ is a rational algebraic integer in $[-2,2]$. The values $\pm1$ would give imaginary part $\pm\sqrt3/2$, so $z$ is one of $\pm1,\pm\mathrm{i}$. The four representative cells thus have positive areas of at least $\pi/2$ each, summing to $2\pi$. Each must have area $\pi/2$. Conversely, the coordinate planes and their octants' signed coordinate unit vertices realize both conditions.

The second row uses integer normals $(1,1,0),(1,0,1),(1,-1,-1)$ and gives shares $1/12,1/12,1/6,1/6$. The first two unit normals have dot product $1/2$. The corresponding unit vertices of $+++$ point along $(1,2,-1),(1,-1,2)$ and have dot product $-1/2$. Common orthogonal changes preserve these dot products, so the two-square obstruction applies to both unit realizations. The lab's quadtree adds two integer ray representatives and divides by the greatest common divisor of the components. It scales each representative to unit length when computing the solid angle.

Even if just one cell share $A_\sigma$ is known to be rational, $48A_\sigma\in\mathbb Z$. Set

$$
\begin{aligned}
z_{ij}&=e^{2\mathrm{i}\arcsin g_{ij}}
       =1-2r_{ij}+2\mathrm{i}\,g_{ij}\sqrt{1-r_{ij}},\\
e^{8\pi\mathrm{i} A_\sigma}&=-\prod_{i<j} z_{ij}^{\,\sigma_i\sigma_j}.
\end{aligned}
$$

Each $z_{ij}$ has modulus one, and both its real part and the square of its imaginary part are rational. It is therefore $\pm1$ or lies in an imaginary quadratic field. Group the nonreal factors, with their exponents, by their fields $K_j$, and call the product in each group $w_j$. After dropping the factors $\pm1$, $W=\prod_j w_j$ is still a root of unity. Let $H$ be the Galois group over $\mathbb Q$ of the compositum of these fields. For $\tau\in H$, let $\chi_j(\tau)$ be $1$ if $\tau$ fixes $K_j$ and $-1$ if it acts on $K_j$ by complex conjugation. Since each $w_j$ has modulus one, $\tau(w_j)=w_j^{\chi_j(\tau)}$.

Distinct fields give distinct quadratic characters. The product of two distinct characters sums to zero over $H$, since multiplication by an element where that product equals $-1$ negates the sum. Each character squares to $1$. Consequently,

$$
\prod_{\tau\in H}\tau(W)^{\chi_j(\tau)}=w_j^{|H|}.
$$

The left side is a root of unity, so each $w_j$ is a root of unity. Its trace $w_j+w_j^{-1}$ is an integer from $-2$ to $2$, giving orders $1,2,3,4$, or $6$. Thus the order of $e^{8\pi\mathrm{i} A_\sigma}$ divides $12$, giving $48A_\sigma\in\mathbb Z$. The row $(1/4,1/2,0)$ attains $A_\sigma=1/48$, so $48$ is the least common denominator for all rational cell shares.

For linearly independent normals, each cell is a spherical triangle whose excess in turns is $\widehat E_\sigma=2A_\sigma$, as in the experiment. With the sphere oriented by its outward normal, positive boundary traversal gives a parallel-transport angle of $+4\pi A_\sigma\bmod 2\pi$. Reversing the traversal changes the sign. If the vertices are ordered by the cut opposite each one, their directions are the dual basis vectors multiplied by $\sigma_i$, so the traversal has orientation sign $\sigma_1\sigma_2\sigma_3\,\operatorname{sgn}\det[n_1,n_2,n_3]$. The areas thus give each excess, with the handedness of the triple fixing the sign for the indexed traversal. With all eight boundaries traversed positively, the signed excesses sum to $4\pi$, or zero modulo $2\pi$.

The same formula applies to the first midpoint subdivision below, using the inward wall normals of each child. The central cell has the three coordinate permutations of $(-1,1,1)/\sqrt3$ as inward normals, with all three inner products equal to $-1/3$. The corner cell at $\mathbf e_1$ has inward normals $\mathbf e_2,\mathbf e_3,(1,-1,-1)/\sqrt3$, with inner products $0,-1/\sqrt3,-1/\sqrt3$. Their shared wall has opposite inward normals in the two cells. See the quantitative audit below [@ex-ch30-octant-extremality-and-dyadic-midpoint-audit].

---

## 30.7.2 Three-Axis Isotropy (I₃), r = [1:1:1:1] Triality, and the Three-Dimensional Isotropic Taiji Sphere (4 + 4 = 8) {#sec-ch30-7-2}

We next assemble ten general frozen theorems from the commit resolved by this edition's lock file (each carrying the green **`LEAN ✓`** badge) governing orthogonal-complement projections, three-ray Gram nonnegativity, the $120^\circ$ six-beat spinor orbit, ternary heap boundary absorption, closed-shell versus deleted-orbital quadrupoles, spherical Haar even-character annihilation, the Hopf ray kernel, and circle overlap–spread unity:

::: {.theorem #thm-ch30-octant-taiji-isotropy-hopf-anchors title="Sixfold Orthogonal-Complement Projections & Gram Nonnegativity, 120-Degree Six-Beat Orbit & Heap Absorption, Closed-Shell Versus 5d8 Quadrupoles & Haar Annihilation, and Hopf Ray Kernel & Circle Unity" lean="D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one"}
Across the frozen Hilbert orthogonal-projection, Bargmann–Gram, ternary-heap, orbital-harmonic, spherical Haar, and unit-quaternion Hopf-kernel modules, the following four groups of ten theorems hold:

1. **Sixfold Orthogonal-Complement Projection Identities and Three-Ray Gram Nonnegativity** ([`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)): Every closed subspace $M$ of a complete inner-product space $E$ obeys $P_{M^\perp} = I - P_M$, $P_M^2 = P_M$, $P_{M^\perp}^2 = P_{M^\perp}$, $P_M P_{M^\perp} = P_{M^\perp} P_M = 0$, and $P_M + P_{M^\perp} = I$; and every nonzero triple `a, b, c : Quad4` satisfies $0 \le \operatorname{detGram3}(a, b, c)$;

2. **Body-Diagonal $120^\circ$ Six-Beat Spinor Orbit and Ternary Heap Boundary Absorption** ([`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), [`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption), [`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption)): The Pythagorean body-diagonal spinor satisfies `PythSpinor.SixBeatOrbit`; and for all nonzero integral quaternions $x, z$, `RayEquiv` satisfies $\operatorname{triad}(x, x, z) \sim z$ and $\operatorname{triad}(x, z, z) \sim x$;

3. **Closed-Shell Zero Quadrupole, Deleted-$5d^8$ Traceless Quadrupole, and Spherical Haar Character Annihilation** ([`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole), [`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole), [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation)): Under `IntRatio.Equivalent`, every `a : Orbitals.Axis` satisfies `fullShell a ≈ 0` and `closedShell a ≈ 0`, while `deletedShell` satisfies `deletedShell .x ≈ -4/7`, `deletedShell .y ≈ -4/7`, `deletedShell .z ≈ +8/7`, and zero trace sum `0`; and for every $r \in \mathbb{N}$, $\operatorname{haarKappaPoly}(\operatorname{evenCharPoly}(r)) \approx \operatorname{zeroDelta}(r)$;

4. **Unit-Quaternion Hopf Ray-Kernel Identity and Projective Circle Overlap–Spread Unity** ([`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)): For all $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, $\operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr)$; and every integer pair $(p, q)$ obeying $\operatorname{Nonzero}(p, q)$ satisfies $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$ under `IntRatio.Equivalent`.
:::

::: proof
Clause 1 follows from Hilbert orthogonal decomposition $E = M \oplus M^\perp$ and exterior `Quad4` Gram identities; Clause 2 checks the six-step spinor power loop and cancels positive integer norms $x\bar{x} = \lVert x\rVert^2 > 0$ and $z\bar{z} = \lVert z\rVert^2 > 0$ under `RayEquiv`.

Clause 3 sums the denominator-$7$ real $d$-orbital quadrupole components and cancels every $r \ge 1$ even Chebyshev polynomial against recursive spherical Haar moments; Clause 4 expands the real inner product of $\operatorname{hopf}(x) = x\mathbf{i}x^*$ and verifies $p^2 + q^2 = p^2 + q^2$ in `IntRatio`. The full proof is checked by the Lean kernel.
:::

Building on both theorem groups, we formalize the unified geometric architecture linking `Auric`'s octant atom, the 3D isotropic *Taiji* sphere, and rational self-similar nesting:

::: {.definition #def-ch30-octant-atom-and-taiji-nesting-hierarchy title="Auric Octant Information Atom, Three-Dimensional Taiji Core Ring, and Finite-Halting Self-Similar Nesting Hierarchy (MODEL)"}
Under infinity-free rational mathematics $\mathbf{Math}_\Omega$ and mother axiom $\mathrm{AXIOM}\text{-}\Omega$, the **octant–*Taiji*–nesting hierarchy** $\mathfrak{T}_{1/8}$ (designated **`MODEL`**) comprises three structural laws:

1. **Tri-rectangular `Auric` octant information atom $\mathcal{E}_{1/8}$ and egalitarian axis triality**: Carved by three orthogonal memory cuts, $\mathcal{E}_{1/8}$ carries frame completeness $\sum_{i=1}^3 \mathbf{e}_i\mathbf{e}_i^\top = \mathbf{I}_3$ while integer Hurwitz rotor $r = (1, 1, 1, 1)$ cyclically permutes `[Time e₁, Space e₂, Phase e₃]` without privilege;

2. **Three-dimensional isotropic *Taiji* sphere, closed fish-eye core ring $\Gamma_{\mathrm{eye}}$, and $4 + 4 = 8$ tennis-ball seam**: Inside the unit ball $B^3(1) = \{x^2 + y^2 + z^2 \le 1\}$, the 1D closed core ring $\Gamma_{\mathrm{eye}}$ and twin radius-$\frac{1}{2}$ tangent inner spheres $\mathcal{O}_\pm$ are given by:

   $$
   \Gamma_{\mathrm{eye}} \;:=\; \left\{(x, y, z) \in \mathbb{R}^3 \;\middle|\; x^2 + z^2 = \frac{1}{4},\; y = 0\right\}, \qquad \mathcal{O}_\pm \;:=\; \left\{(x, y, z) \in \mathbb{R}^3 \;\middle|\; \left(x \mp \frac{1}{2}\right)^2 + y^2 + z^2 = \frac{1}{4}\right\},
   $$

   while the eight signed octants $\mathcal{E}_{\boldsymbol{\sigma}}$ ($\boldsymbol{\sigma} \in \{+,-\}^3$) partition via $\mathcal{Y}_+ \sqcup \mathcal{Y}_-$ into two congruent $4$-octant *Yang*/*Yin* ribbons ($\frac{4}{8} + \frac{4}{8} \equiv 1$) so a single $\mathcal{E}_{1/8}$ is literally $\frac{1}{8}$ of the 3D *Taiji* sphere;

3. **Threefold rational self-similar nesting ($2^L, 4^L, 8^L$) with finite self-referential halting**: Longitudinal $2^L$ spindle bisection, spherical $4^L$ primitive-sum quadtrees on $\mathcal{E}_{1/8}$, and cubical octrees with $8^L$ balls inscribed in their subcubes define three recursions. The model selects the finite cutoff depth $L_{\max} = \lfloor \log_2 M_\Omega \rfloor$ set by $\varepsilon_{\mathrm{self}} = 1 / M_\Omega \in \mathbb{Q}_{>0}$. This is the greatest integer depth for which the normalized sub-ball radius satisfies $2^{-L}\ge \varepsilon_{\mathrm{self}}$.
:::

We now dissect the first epigraph's core claim—**"Auric—this minimal circular-arc body has three orthogonal dimensions and is isotropic"**—across three exact symmetry layers reconciling a bounded cell with full spherical isotropy (`manual derivation` / `NUM` + `LEAN ✓` + `MODEL`):

1. **Frame resolution $\sum_{i=1}^3 \mathbf{e}_i\mathbf{e}_i^\top \equiv \mathbf{I}_3$ and uniform sectional curvature $K \equiv 1$**: At every interior point of $\mathcal{E}_{1/8}$, Gaussian curvature equals the rotational invariant $K \equiv 1$ (so the Fisher–Rao metric $ds^2 = \sum_{i=1}^3 du_i^2 = \frac{1}{4}\sum_{i=1}^3 \frac{d\kappa_i^2}{\kappa_i}$ treats all three channels identically), and the three rank-$1$ orthogonal projectors sum to the isotropic identity $\mathbf{I}_3$ (lifting [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one) to three axes). For example, on the rational ray $[0 : 3 : -4 : 12]$ (and its $\mathcal{E}_{1/8}$ representative $[0 : 3 : 4 : 12]$ with norm square $3^2 + 4^2 + 12^2 = 169 = 13^2$), the three directional shares sum identically to unity:

   $$
   \sum_{i=1}^3 \mathbf{e}_i \mathbf{e}_i^\top \;\equiv\; \mathbf{I}_3, \qquad \kappa_1 + \kappa_2 + \kappa_3 \;=\; \frac{9}{169} + \frac{16}{169} + \frac{144}{169} \;=\; \frac{169}{169} \;=\; 1;
   $$

2. **Symmetric barycenter `[0:1:1:1]` ($\kappa_i = 1/3$) and integer Hurwitz triality rotor `r = (1,1,1,1)`**: At the balanced center ray $[0 : 1 : 1 : 1]$, all three shares coincide at $\kappa_1 = \kappa_2 = \kappa_3 = \frac{1}{3}$; conjugating by the doubled integer Hurwitz core spinor $r = (1, 1, 1, 1)$ ($\lVert r\rVert^2 = 4$ by [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), overlap $\kappa(\mathbf{1}, r) = \frac{1}{4}$) cycles `[Time e₁, Space e₂, Phase e₃]` without square roots:

   $$
   r\,\mathbf{e}_1\,\bar{r} \;=\; 4\mathbf{e}_2 \;\sim\; \mathbf{e}_2 \quad (\mathbf{e}_1 \mapsto \mathbf{e}_2 \mapsto \mathbf{e}_3 \mapsto \mathbf{e}_1), \qquad r^3 \;=\; (-8, 0, 0, 0) \;\sim\; [1 : 0 : 0 : 0], \qquad r^6 \;=\; (64, 0, 0, 0),
   $$

   closing in period $3$ ($120^\circ$ three-beat triality) on projective rays and period $6$ on spinor double covers ([`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)). The cycle treats the three axis labels Time, Space, and Phase alike.

   **Reweighting on the octant edges (`MODEL`).** Carry the same probe $\sqrt p\,e_1+\sqrt q\,e_2$ from $e_1$ to $e_3$ on the unit sphere, carrying the radial component with the endpoint and parallel-transporting the tangent component along the great circles. The direct route and the route through $e_2$ give squared coordinates $(0,q,p)$ and $(q,0,p)$. At a common scale $s>0$, use the same probabilities to draw a positive zeta ordinate $\gamma$. Set $d=(\gamma^2-s^2)/(\gamma^2+s^2)$, $p=(1+d)/2$, and $q=1-p$. Classical RH puts the Cayley image with real part $d$ on the unit circle. Independently mount each probe in one of the three cyclic permutations with equal probability. [Frozen classical RH theorem](ch22-s04-critical-line-and-rh.md#conj-riemann-hypothesis)

   The squared coordinates give $t=\sum_{i<j}\kappa_i\kappa_j=pq$. Matching the spherical fourth moments requires $\mathbb E[t]=1/5$, since the mean product of two distinct squared coordinates is $\mathbb E[t]/3$ and the spherical value is $1/15$. Swapping the first two axes reverses the orientation statistic $D=(\kappa_1-\kappa_2)(\kappa_2-\kappa_3)(\kappa_3-\kappa_1)$. The two routes give $td$ and $-td$. Imposing $\mathbb E[td]=\mathbb E[t^2d]=0$ cancels the mean differences in $D$ and $tD$.

   At $s=24$, among four-site preparations on the first eight positive zeros that satisfy these three moment conditions, the smallest local reweighting speed is about $3.92050$, attained at zeros $1,2,4,8$. The speed measures total variation in the probabilities per unit $\log(s/24)$. Mix that law with the calibrated law on zeros $1,3,4,8$ in the ratio $1:9$. Then hold the weight on zero $3$ fixed while adjusting the other four to maintain calibration as the scale changes. The local speed is about $3.78807$, a reduction of more than $3\%$.

   The route means of $t^2D$ still differ by about $0.00004295$, a reading of amplitude degree fourteen. Independently randomizing the coordinate signs uniformly makes every lower-degree amplitude moment agree between the routes. The final radial and complementary shares are $(p,q)$ on every record, and $\kappa_1\kappa_2\kappa_3$ is always zero on both routes. Its spherical mean is $1/105$. [Worked calculation and interval bounds](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357685827)

   `ARGUED` Use the octant direction to calibrate the six-bit two-sided gate from the previous section. Hold the gates and reader fixed and prepare $q=(a,bn)/N$, where $n$ is a unit vector, $N=\sqrt{a^2+b^2}$ and $a\ge4b>0$. Measure signed spinors by Euclidean chord length and projective spinors by the shorter chord over the two signs. Put $M=\max_i|n_i|$ and $S=\sum_i|n_i|$. For either reader the least distance between two distinct addresses among the 64 is
   $$
   d(n)=\frac bN\min\!\left(2\sqrt{1-M^2},\sqrt{3-S^2}\right).
   $$
   Collisions occur on the coordinate axes and body diagonals. Every other direction makes a single known wiring sufficient to read the entire count table, including both empty addresses in the [finite zero sample of the preceding section](ch30-s06-information-generability-and-missing-arc-gaps.md#sec-ch30-6-3). To maximize the noise margin, normalize $(1,\varphi^{-1},0)$ with $\varphi=(1+\sqrt5)/2$, allowing any signs and coordinate permutation. The minimum chord is then $(b/N)\sqrt{2(1-1/\sqrt5)}$. Nearest-neighbor decoding works for Euclidean error strictly below half this chord.

   The quaternion gate products give the two terms directly. Write $T_w$ for the gate at address $w$. Compare $T_w(q)$ with $\varepsilon T_v(q)$ for each $\varepsilon=\pm1$ and take the shorter projective chord. If $T_w(1)\ne\varepsilon T_v(1)$, the triangle inequality gives a lower bound $(a-2b)/N\ge2b/N$ for that sign. When the scalar images agree for the chosen sign, division of the squared chord by $(b/N)^2$ gives one of exactly seven forms. Three are $4(1-n_i^2)$ and four are $3-(\pm n_1\pm n_2\pm n_3)^2$, with signs taken up to simultaneous reversal. Each occurs. Sort the absolute coordinates as $x\ge y\ge z$. For fixed $x\ge1/\sqrt2$, setting $z=0$ maximizes the second term. Write $x=\cos\alpha,\;y=\sin\alpha$. The two terms cross at $\tan^2\alpha+\tan\alpha=1$. For $x\le1/\sqrt2$, one has $S\ge\sqrt2$, bounding the second term by one. Both physical endpoints $(a,b)=(745,144),(756,65)$ satisfy the hypothesis. [Gate-pair certificate on the octant and both endpoint checks](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368228882)

3. **Bounded single cell ($C_{3v} \cong S_3$) versus $8$-octant seamless sphere ($\mathrm{SO}(3)$)**: Strictly respecting boundary geometry, a single bounded octant $\mathcal{E}_{1/8}$ retains three orthogonal walls $\{x=0, y=0, z=0\}$, so its global stabilizer is the order-$6$ discrete axis-permutation group $C_{3v} \cong S_3$ rather than continuous $\mathrm{SO}(3)$—matching the active observer window `Auric` ($5d^8$, carrying single-frame traceless quadrupole $(-\frac{4}{7}, -\frac{4}{7}, +\frac{8}{7})$ by [`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole)); gluing all $2^3 = 8$ signed octants $\mathcal{E}_{\boldsymbol{\sigma}}$ across their twelve shared quarter-circle arcs cancels every interior wall in opposite pairs via [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), restoring full continuous $\mathrm{SO}(3)$ spherical isotropy (matching closed-shell vanishing [`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole) and spherical Haar annihilation [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation))!

::: {.viz src="octant-taiji-sphere-nesting-sandbox" preset="eight-octant-assembly-and-taiji-seam" height="540"}
**Eight-Octant Assembly, Pairwise Interior Wall Cancellation, and the `4 + 4 = 8` Three-Dimensional Taiji Tennis-Ball Seam (`eight-octant-assembly-and-taiji-seam`).** Four cyan *Yang* octants $\mathcal{Y}_+$ and four magenta *Yin* octants $\mathcal{Y}_-$ fold from an exploded layout into a seamless isotropic sphere, canceling their shared ink interior quarter-arcs and walls in opposite pairs while leaving the continuous violet $540^\circ$ 3D tennis-ball S-seam swapped congruently under $R_z(180^\circ)$. In the web figure, drag the playback slider to inspect assembly and cancellation (blue `LEAN ✓ · Axiom-free` anchors [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), and green `LEAN ✓` anchors [`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption) and [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation)).
:::

**Testing isotropy with squared readings (`MODEL` / `manual derivation`).** Assembly supplies the geometric reference of a uniform sphere. Parallel-transport the tangent components and carry the radial component along $e_1\to e_3$ or $e_1\to e_2\to e_3$. The relative final rotation is a quarter turn about $e_3$. Take $U$ uniform on $[0,1]$, $r=U^2$, $q=1-r$, and the direct final probe $(\sqrt q\cos K,\sqrt q\sin K,\pm\sqrt r)$ with an independent fair axial sign. If the conditional longitude law is quarter-turn invariant, the squared readings $(X,Y,r)$ have the same distribution on both routes, while paired signed probes have chord distance $\sqrt{2q}$.

<a id="ou-octant-coincidence-memory"></a>

**A memory-axis reading at a coincidence null (MODEL / ARGUED).** Prepare two probes with a common $U$ and longitudes $\theta_1,\theta_2$. Conditional on the preparation, draw one coordinate label independently on each arm using the three squared terminal components as probabilities. Let $B$ indicate that the labels agree. A spherical reference with the same shared $U$ and independent uniform longitudes gives conditional coincidence probability $r^2+q^2/2$, with mean $7/15$. Draw one further label independently from the same preparation and let $D$ indicate a hit on the memory axis $e_3$. The conditional hit probability is $r$, so the reference gives $\Pr(B=D=1)=19/105$.

Use the critical-line conclusion of classical RH. Order the positive zero ordinates up to $H$ with multiplicity and choose position $j$ uniformly among the $N$ positions. Both arms share that $\gamma$ and one $U$ drawn uniformly in $[(j-1)/N,j/N]$. Set the two direct longitudes to $\delta+\Theta+\gamma\log2$ and $\delta+\Theta+\gamma c/H$, where $\delta$ is a fixed mounting angle and the independent setting $\Theta$ is $0$ or $\pi/4$ with equal probability. The broken route swaps the transverse labels. The cross-arm dot product of the squared components contains the term $\sigma q^2\cos(2\theta_1)\cos(2\theta_2)/2$, with $\sigma=1$ for two direct arcs and $\sigma=-1$ for one direct and one broken arc. Averaging the two settings cancels the sum phase and leaves $\sigma q^2\cos(2\gamma(\log2-c/H))/4$. The extra memory hit weights this term by $r$. [Classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Put $L=\log(H/(2\pi))-1$. Partial summation over the rank bins using the zero count and sharp-cutoff Landau estimate gives the leading normalized coincidence profile $F(c)=\int_0^1(1-t^2)^2\cos(2ct)\,dt$. The memory-weighted deviation instead uses $K(c)=\int_0^1 t^2(1-t^2)^2\cos(2ct)\,dt$. The first positive root $c_0$ of $F$ is simple, with $K(c_0)=3F'(c_0)/(2c_0)<0$. Uniform first-derivative estimates on compact intervals and the rank correction give the first positive detuning at which the actual coincidence probability returns exactly to $7/15$. For sufficiently large $H$ it is $c_H=c_0+b/L+O(L^{-2})$, where $c_0\approx2.8817295984$ and $b\approx-1.7288051232$. At this same detuning, the probability that both bits equal one differs from $19/105$ by $\sigma d/L+O(L^{-2})$, with $d=-(\log2)K(c_0)/8\approx0.003596247810$. These are probabilities under the preparation law. Estimating them from finitely many independent repetitions introduces sampling error. [Rank-bin estimate, first root and numerical bounds for the joint probability](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7362642089)

Write $p=XY$. A uniform longitude independent of latitude gives $\mathbb E(p,rp,r^2p,p^2)=(1/15,1/105,1/315,1/105)$. For example, take eight equally spaced longitudes starting at zero, separated by $\pi/4$. Then $p$ is equally likely to be $0$ or $q^2/4$. Rotate the entire longitude preparation by $\pi/8$ and $p=q^2/8$ everywhere. Both preparations preserve the spherical latitude distribution and match the first three mixed moments, while $\mathbb E p^2$ equals $4/315$ and $2/315$, respectively.

In an arithmetic-clock model each block independently selects $\Gamma$ uniformly from the first three positive zero ordinates, independently of $U$. The frozen classical Riemann hypothesis supplies the unit phase $e^{i\Gamma\log k}$. With zero calibration phase, take independent uniform dither $V$ modulo $\pi$ and a fixed mount angle $\alpha$, and set $\theta=V+K+\alpha+\Gamma\log k$, adding $\pi/2$ on the broken route. Conditional on these latent variables, port draws and binary tags are mutually independent. The port probabilities are $r,q(1+\cos2\theta)/2,q(1-\cos2\theta)/2$, and each tag $L_i=\pm1$ has conditional mean $\cos4V$. With a single tag any number of port draws retains only the constant and fourth longitude harmonics. The two longitude preparations above, both independent of $U,\Gamma$, therefore have identical complete single-tag count laws.

With two tags sharing $V$, four port draws suffice to read the eighth longitude harmonic. Read $(2L_1L_2-1)(-1)^{N_-}$ if none uses the axial port, and zero otherwise, with $N_-$ counting negative transverse outcomes. Averaging over $V$ gives score mean $\mathbb E[q^4\cos(8K+8\alpha+8\Gamma\log k)]/16$. At $k=1,\alpha=0$ the two preparations give $8/315$ and $-8/315$. For general preparations shared across settings, use $k=1,3,9$ and $\alpha=0,\pi/16$ to recover the three ordinate contributions to the eighth harmonic. The complex readings form a Vandermonde system with distinct nodes $e^{8i\gamma_s\log 3}$. Three port draws have angular frequencies at most six, so adding any number of tags still leaves the eighth harmonic invisible. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Moment criterion, count-law equivalence and replay](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7372663514)

**An eighth harmonic erased across a growing grid (MODEL / manual derivation).** Keep the same routes and spherical latitude law, and give the independent longitude $K$ density $1+\tfrac12\cos(8K)$ relative to uniform longitude. The fourth longitude harmonic vanishes and $\mathbb E[q^4e^{8iK}]=32/315$. Now draw $\Gamma$ uniformly from the positive zero ordinates through $T$, including the endpoint and counting multiplicity. Draw the launch, clock record and uniform dither mutually independently. Use $\theta=V+K+\alpha+\Gamma\log 2+\delta/4$ on the direct route and add $\pi/2$ on the broken route. At each retained setting $j=0,\ldots,\lfloor\exp((\log T)^{1/3})\rfloor$, choose $a$ uniformly from $0,\pi/4$, independently of the other draws. Conditional on the latent variables, draw four ports as above and independently draw two signs of mean $\cos(4V+2\pi j\Gamma/T-a)$. Keep $a$ if both signs are positive and use one common mark otherwise. The port report keeps the total number of transverse hits and the smaller of the two transverse counts.

Averaging over $V$ pairs longitude order $4h$ with the clock factor $\mathbb E[e^{ih(4\Gamma\log 2-2\pi j\Gamma/T+\delta)}]$ for $h=1,2$. At $\delta=0$ and $j=0$, the prime power $2^8$ gives the eighth-order factor a nonzero Landau main term, so the two offset marks make the eighth moment visible for sufficiently large $T$. For this grid and sufficiently large $T$, one height-dependent law supported on $0,\pm 1.045/\sqrt{\log T}$, with equal probabilities at the two nonzero errors at each height, makes both factors exactly zero at every setting. With the same law for both routes and for the round-area reference, all folded report probabilities then agree with round area at every setting. The prepared eighth moment remains $32/315$. [Shared centered-error construction and replay](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389436394)

Following this $8$-octant assembly, the second epigraph's geometric intuition of **lifting the planar *Taiji* diagram into a three-dimensional sphere** leads to the following constructions (`manual derivation` / `NUM` + `MODEL`):

1. **"The twin fish-eyes are actually a single line" — planar slice of one closed 1D core ring $\Gamma_{\mathrm{eye}}$**: The planar *Yang*/*Yin* fish-eye centers $(\pm\frac{1}{2}, 0, 0)$ in the equatorial slice $\Pi = \{z = 0\}$ are never two isolated 0D dust points inside $B^3(1)$, but the exact $0$-sphere intersection $S^0 = \Gamma_{\mathrm{eye}} \cap \{z = 0\} = \{(\pm\frac{1}{2}, 0, 0)\}$ where **one continuous radius-$\frac{1}{2}$ closed meridian core circle $\Gamma_{\mathrm{eye}} : x^2 + z^2 = \frac{1}{4},\; y = 0$** pierces $z = 0$ (and upon lifting further to the four-dimensional spinor sphere $\mathbb{T}_3 \cong S^3$, the *Yang* and *Yin* core circles form the Hopf link of [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) via [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf));

2. **"The central critical curve is precisely the cross-section of those two fish-eye spheres" — $z = 0$ slice of tangent inner spheres $\mathcal{O}_\pm$**: Centered on the two punctures $(\pm\frac{1}{2}, 0, 0)$ sit two radius-$\frac{1}{2}$ inner spheres $\mathcal{O}_\pm : (x \mp \frac{1}{2})^2 + y^2 + z^2 = \frac{1}{4}$, mutually tangent at the origin $(0, 0, 0)$ along common tangent plane $x = 0$ (matching the `1/2` 2-jet anchor [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)) and internally tangent to $S^2(1)$ at $(\pm 1, 0, 0)$; slicing the upper half of $\mathcal{O}_-$ ($x \in [-1, 0],\; y \ge 0$) and lower half of $\mathcal{O}_+$ ($x \in [0, 1],\; y \le 0$) along $z = 0$ yields the exact corner-free $C^1$ **central *Taiji* S-divider**!

3. **"An isotropic *Taiji* sphere whose $1/8$ is an exact minimal circular-arc body" — `4 + 4 = 8` ribbons and the $540^\circ$ tennis-ball seam**: Grouping the $8$ signed octants into *Yang* ribbon $\mathcal{Y}_+ = \{(-,+,+),\,(+,+,+),\,(+,+,-),\,(+,-,-)\}$ and *Yin* ribbon $\mathcal{Y}_- = \{(+,-,+),\,(-,-,+),\,(-,-,-),\,(-,+,-)\}$, the orientation-preserving half-turn $R_z(180^\circ) : (x, y, z) \mapsto (-x, -y, +z)$ maps $\mathcal{Y}_+$ congruently onto $\mathcal{Y}_-$ ($\frac{4}{8} + \frac{4}{8} = \frac{1}{2} + \frac{1}{2} \equiv 1$, making $\mathcal{E}_{1/8}$ literally **$\frac{1}{8}$** of the 3D *Taiji* sphere!). Canceling the $3 + 3 = 6$ shared interior quarter-arcs inside $\mathcal{Y}_+$ and $\mathcal{Y}_-$ via `[x, c, c] ~ x` ([`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption), [`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)) and [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) leaves **$6$ outer quarter-arcs** visiting all six octahedral vertices along a closed $6 \times 90^\circ = 540^\circ$ 3D tennis-ball S-seam:

   $$
   -\mathbf{e}_1 \;\longrightarrow\; +\mathbf{e}_3 \;\longrightarrow\; +\mathbf{e}_1 \;\longrightarrow\; -\mathbf{e}_2 \;\longrightarrow\; -\mathbf{e}_3 \;\longrightarrow\; +\mathbf{e}_2 \;\longrightarrow\; -\mathbf{e}_1 \qquad \left(6 \times 90^\circ = 540^\circ,\; \frac{4}{8} + \frac{4}{8} \equiv 1\right).
   $$

We summarize the quantitative geometry across the single octant atom, four-octant *Taiji* ribbons, full 3D *Taiji* sphere, and closed fish-eye core ring:

| 3D *Taiji* structural tier | Octant count and symmetry group | Interior cancellation and outer arc length | Area share / dimension and `z = 0` cross-section |
| --- | --- | --- | --- |
| Single atom $\mathcal{E}_{1/8}$ (`Auric` window) | $1$ octant, discrete group $C_{3v} \cong S_3$ | $0$ interior arcs, $3$ outer arcs ($270^\circ$) | Spherical share $\frac{1}{8}$, excess $\frac{1}{4}$ turn |
| *Yang* $\mathcal{Y}_+$ / *Yin* $\mathcal{Y}_-$ ribbon | $4$ octants each, $P_4$ four-cell strip | $3$ interior arcs canceled, $6$ seam arcs ($540^\circ$) | Share $\frac{4}{8} = \frac{1}{2}$ each, planar *Yang*/*Yin* lobes |
| Full 3D *Taiji* sphere $\mathcal{Y}_+ \sqcup \mathcal{Y}_-$ | $8$ octants, $R_z(180^\circ)$ involution + $\mathrm{SO}(3)$ | All $12$ octahedral edges closed ($0$ boundary) | Share $\frac{8}{8} = 1$, crease-free spherical isotropy |
| Core ring $\Gamma_{\mathrm{eye}}$ & spheres $\mathcal{O}_\pm$ | $S^1$ meridian core + tangent inner spheres | $\mathcal{O}_+$ and $\mathcal{O}_-$ kiss at $(0,0,0)$ along $x=0$ | $\Gamma_{\mathrm{eye}} \cap \{z=0\} = \{(\pm\frac{1}{2},0,0)\}$, $\mathcal{O}_\pm$ slice to S-arc |

::: {.viz src="octant-taiji-sphere-nesting-sandbox" preset="fisheye-core-ring-and-inner-spheres-slice" height="540"}
**Three-Dimensional Taiji Closed Fish-Eye Core Ring $\Gamma_{\mathrm{eye}}$, Tangent Inner Spheres $\mathcal{O}_\pm$, and `z = 0` Planar Taiji Cross-Section (`fisheye-core-ring-and-inner-spheres-slice`).** Inside the translucent violet outer sphere sit the 1D violet closed core ring $\Gamma_{\mathrm{eye}}$ ($x^2 + z^2 = 1/4,\; y = 0$) and the tangent cyan and magenta inner fish-eye spheres $\mathcal{O}_\pm$; when the slicing plane descends to `z = 0`, $\Gamma_{\mathrm{eye}}$ pierces the cyan and magenta fish-eye points $(\pm 1/2, 0, 0)$ while $\mathcal{O}_\pm$ trace the violet corner-free *Taiji* S-critical curve. In the web figure, drag the playback slider to sweep between the rational slice-height stops (blue `LEAN ✓ · Axiom-free` anchors [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), and green `LEAN ✓` anchors [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)).
:::

---

## 30.7.3 Threefold Rational Self-Similar Nesting ($2^L$, $4^L$, $8^L$), Rationality of Spherical Area Shares, and Epistemic Audit {#sec-ch30-7-3}

The epigraph concludes: **"And one *Taiji* divides into two circles, which in turn divide into two *Taijis*—a self-similar nesting that must likewise hold on the minimal circular-arc body."** Projected onto $\mathcal{B}_\Omega$ and the spherical atom $\mathcal{E}_{1/8}$, this recursive cascade is explored on a 1D causal chord, a 2D spherical octant face, and a 3D cubical octree as **$2^L$, $4^L$, and $8^L$ rational self-similar nesting**.

`ARGUED` A rational ray can be normalized to unit length. Requiring all three direction cosines of the unit vector to remain rational gives a sequence of finite calibration problems for the six-bit gate. Write the direction in lowest terms as $(x,y,z)/H$, with $x\ge y\ge z\ge0$ and $x^2+y^2+z^2=H^2$. In units of $(b/N)^2$ the minimum squared address chord is $\min\{4(H^2-x^2),3H^2-(x+y+z)^2\}/H^2$. Among directions whose reduced denominator is at most a given cap, $(45,28,0)/53$ holds the record $3098/2809$ for every cap from 53 through 2984. At 2985 the direction $(2540,1568,1)/2985$ improves the record to $393380/356409$, strictly above every planar axis within this cap. At 3545 the optimum returns to a plane and at 4211 it moves back inside the octant. These finite records can be checked by enumerating the integer sphere equation at each denominator and using both terms of the displayed minimum to discard points unable to improve the record. Planar rational axes still approach the real optimum. For fractions $P/Q$ tending to $\tan(\alpha_*/2)$, use the axis $(Q^2-P^2,2PQ,0)/(Q^2+P^2)$. [Exact denominator records and pruning certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368283011)

The spherical quadtree preserves rational vertex rays. Which rational area fractions can whole cells cover? Start with the central cell and three corners of the first split.

::: {.example #ex-ch30-octant-extremality-and-dyadic-midpoint-audit title="Quantitative Audit: Longitudinal $2^L$ Homothety, Area Shares in the Spherical $4^L$ Primitive-Sum Quadtree, and $8^L$ Horizon Halting"}
Rational arithmetic and spherical geometry give a comparison of the three recursions.

1. **Longitudinal $2^L$ spindle and *Taiji* S-arc dyadic splitting ($1\to 2\to 4\to 2^L$)**: Across master span $[0, 1]$, recursive midpoint cleavage of $\mathcal{B}_\Omega^{[0, 1]}$ to depth $L \ge 0$ scales each child cavity $\mathcal{B}_\Omega^{[k/2^L, (k+1)/2^L]}$ and its semicircular S-arc homothetically by $2^{-L}$, conserving total arc length without $\pi$ while telescoping interior vertex potentials via [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop):

   $$
   \mathcal{B}_\Omega^{[0, 1]} \;\longrightarrow\; \bigoplus_{k=0}^{2^L - 1} \mathcal{B}_\Omega^{[k/2^L,\, (k+1)/2^L]}, \qquad \sum_{k=0}^{2^L - 1} \frac{L_{\mathrm{arc}}^{(L, k)}}{L_{\mathrm{arc}}^{(0)}} \;=\; 2^L \cdot 2^{-L} \;\equiv\; 1;
   $$

2. **The spherical $4^L$ primitive-sum quadtree on $\mathcal{E}_{1/8}$ (manual derivation).** At each edge, Card 5 adds the primitive integer representatives $a,b$ of the endpoints and divides $a+b$ by the greatest common divisor of its coordinates. It normalizes lengths only to read directions and measure geometry on the sphere. The sum bisects the arc exactly when the two representatives have equal norms. The root basis vectors have equal lengths, so the first split gives the midpoints represented by $\mathbf{m}_{12}=(0,1,1,0)$, $\mathbf{m}_{23}=(0,0,1,1)$, and $\mathbf{m}_{31}=(0,1,0,1)$. They bound a central cell with $60^\circ$ sides, surrounded by three congruent right-angled corners. The Gram determinants for the two types of first-level cells are

   $$
   \operatorname{detGram3}(\mathbf{m}_{12}, \mathbf{m}_{23}, \mathbf{m}_{31}) \;=\; \frac{1}{2^3}\det\!\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix} \;=\; \frac{4}{8} \;=\; \frac{1}{2}, \qquad \operatorname{detGram3}(\mathbf{e}_1, \mathbf{m}_{12}, \mathbf{m}_{31}) \;=\; \frac{1}{1\cdot 2\cdot 2}\det\!\begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix} \;=\; \frac{1}{4},
   $$

   The corner Gram value agrees with that of the orthogonal half-step triple in [@thm-ch30-octant-taiji-omega-axiom-free-anchors]. The central interior angle in turns is $\alpha=\arccos(1/3)/(2\pi)$. At each split point, exchanging the parent edge's endpoints by a coordinate permutation exchanges the two corner angles. Together with the central angle they make half a turn, so each corner angle there is $(1/2-\alpha)/2$. The first-level excesses therefore add up to

   $$
   \widehat E_{\mathrm{center}}+3\widehat E_{\mathrm{corner}}
   =(3\alpha-\tfrac12)+3(\tfrac14-\alpha)
   =\tfrac14.
   $$

   Write $A=\widehat E/2$ for the fraction of the full sphere. If $\alpha$ were rational, $z=e^{2\pi\mathrm{i}\alpha}$ would be a root of unity, making its trace $z+z^{-1}=2/3$ a rational algebraic integer and hence an integer. Thus $\alpha$ is irrational. Selecting $n$ central cells and $k$ corners gives a coefficient of $3n-k$ on $\alpha$ in the total excess. With $n\in\{0,1\}$ and $0\le k\le3$, that coefficient vanishes only for the empty or full selection.

   To measure the cells, project each ray $v$ from the center onto $x+y+z=1$ by $p(v)=v/s(v)$, where $s(v)=v_1+v_2+v_3$. Short great-circle arcs project to line segments. The split point $p(a+b)$ is the weighted average of $p(a)$ and $p(b)$ with weights $s(a),s(b)>0$. It lies strictly inside its edge, and cells sharing an edge choose the same point. Joining the three split points gives four nondegenerate triangles with disjoint interiors. Projecting back to the sphere gives a nested partition at every finite depth.

   Reduce integer vectors coordinatewise modulo $2$ and write $h=(1,1,1)$. The root's three vertices and their three pairwise sums avoid $0$ and $h$. Given this property in a parent, first consider the children before reduction. For the corner $(a,a+b,a+c)$ the edge sums are $b,c,b+c$ modulo $2$, and cyclic permutation gives the other two corners. The center $(a+b,b+c,c+a)$ has the same three edge sums modulo $2$ as the parent. Thus the child vertices and edge sums also avoid $0$ and $h$.

   The root has absolute determinant $1$. If the parent's absolute determinant is a power of $2$, the coordinate gcd of each edge sum divides that power, since, for example, $\det[a,a+b,c]=\det[a,b,c]$. The sum also has an odd coordinate, so it is already primitive. Before reduction a corner preserves the absolute determinant, and the central triple has determinant twice $\det[a,b,c]$. Both the determinant and residue properties therefore pass to every child.

   Take any address at depth $L$ and let $k$ count its central choices. Starting at the root, each corner preserves the lattice index $D=|\det[a,b,c]|$ and each center doubles it, so $D=2^k$. Choose the $k$ central steps and one of three corners at each remaining step. This gives exactly $\binom{L}{k}3^{L-k}$ addresses of that index. Among the $64$ addresses at depth three, the indices $1,2,4,8$ have multiplicities $27,27,9,1$, respectively. Each address selects a spherical cell whose area also depends on the angles between its vertex rays. [Lattice indices and address counts](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7370039151)

   The same weighted averages work on any plane $\ell(v)=1$ for a linear functional $\ell$ positive on the starting vertex rays. Because the edge sums are primitive, the weights $\ell(v)$ add directly. Starting from three equal weights, after $j$ splits the ratio of the greatest to the least weight in any cell is at most $j+1$. A corner keeps a weight $u$ and the other two weights are at most $u+M$, where $M$ is the parent's greatest weight, so the ratio increases by at most $1$. The center cannot increase the ratio because $(v+w)/(u+v)\le w/u$ for $u\le v\le w$. On each child edge both endpoints give weight at least $1/(j+2)$ to a common parent vertex, either the retained corner or the shared endpoint of the two parent edges that were split. Removing that common weight leaves two rescaled convex combinations of parent vertices. Every child edge, and hence the child diameter, is at most $(j+1)/(j+2)$ times the parent diameter.

   The three root weights on $x+y+z=1$ equal $1$, so the projected diameter at depth $L$ is at most $\sqrt2/(L+1)$. Repeatedly keeping $\mathbf e_1$ gives rays $\mathbf e_1,L\mathbf e_1+\mathbf e_2,L\mathbf e_1+\mathbf e_3$, and the last two attain the bound. At depth $L$, the largest projected cell area is $1/(L+1)^2$ times the root's projected area, attained by the same branch. On $x+y+z=1$, triangle area is proportional to the absolute determinant of its three projected vertices. For parent weights $u,v,w$, the corner retaining $u$ has area ratio $vw/((u+v)(u+w))$ and the center has ratio $2uvw/((u+v)(v+w)(w+u))\le 1/4$. Both are at most $((j+1)/(j+2))^2$. Multiplying over the levels proves the bound, and the two projected sides from the retained pole are each $1/(L+1)$ times their original lengths.

   To obtain the exact spherical diameter, start the projection afresh on each first-level cell. At the corner at $\mathbf e_i$ use $x_i=1$, and at the center use $x+y+z=2$. Each plane already contains its three first-level representatives, so their weights agree. In each plane the diameter starts at $\sqrt2$, and the dot product of any two representatives, including a vector with itself, is at least $1$. Thus for any two projected points $P,Q$ in a depth-$L$ cell with $L\ge1$, the contraction gives $\lVert P-Q\rVert\le\sqrt2/L$ and convexity gives $P\cdot Q\ge1$. The arithmetic-geometric mean inequality gives

   $$
   \lVert P\rVert\lVert Q\rVert
   \le P\cdot Q+\tfrac12\lVert P-Q\rVert^2.
   $$

   The cosine of their spherical distance is therefore at least $L^2/(L^2+1)$. The last two rays of the repeated pole corner attain equality. The maximum spherical diameter is exactly $\arccos(L^2/(L^2+1))$ radians, which also gives the root diameter $\pi/2$ at $L=0$. As the depth increases, the diameter is asymptotic to $\sqrt2/L$.

   The primitive lengths also distinguish the all-center branch (manual derivation). Label the corners retaining columns $1,2,3$ by $0,1,2$, and label the center $3$. The four ordered children of $(a,b,c)$ are $(a,a+b,a+c)$, $(a+b,b,b+c)$, $(a+c,b+c,c)$, and $(b+c,c+a,a+b)$. A center step multiplies the column matrix on the right by $C=J-I$, where every entry of $J$ is $1$. At every depth $n\ge0$, the three squared primitive column norms share a positive rational square class exactly at address $3^n$, the branch that always takes the center. Two positive rationals share a square class if their ratio is a rational square.

   Fix a nonzero combination $u$ of the final columns with nonnegative coefficients, and let $P_u$ denote orthogonal projection onto $u^\perp$. Child columns are nonnegative combinations of parent columns, so the columns $v_i$ of every ancestor give a nonnegative expansion of $u$. Dividing the coefficients by their sum gives $0=\sum_i\lambda_iP_u v_i$, with $\lambda_i\ge0$ and $\sum_i\lambda_i=1$. If $D_u$ is the projected parent diameter, then $\lVert P_u v_i\rVert\le D_u$ because $P_u v_i$ is the weighted average of the differences $P_u(v_i-v_j)$. The corner $(a,a+b,a+c)$ has projected edge differences $P_u b,P_u c,P_u(b-c)$ up to sign, all of length at most $D_u$. Relabeling covers the other corners. A center replaces $v_i$ by $\sum_jv_j-v_i$, reversing each indexed difference and preserving the diameter. The root differences have length $\sqrt2$ and projection cannot lengthen them, so the projected diameter is at most $\sqrt2$ along the entire chain.

   For a final edge with columns $x,y$, set $F(x,y)=\lVert x\rVert\lVert y\rVert-x\cdot y$. The columns are linearly independent, so strict Cauchy–Schwarz gives $F>0$. The norm is differentiable along the segment from $y$ to $x$, which avoids the origin. By the mean-value theorem there is a point $u=(1-t)y+tx$, with $0<t<1$, such that $(x-y)\cdot u/\lVert u\rVert=\lVert x\rVert-\lVert y\rVert$. Thus $2F=\lVert x-y\rVert^2-(\lVert x\rVert-\lVert y\rVert)^2=\lVert P_u(x-y)\rVert^2\le2$.

   If the address contains a corner step, call the parent columns at the last such step $a,b,c$, with $a$ retained. Mark the column pairs of $(a,a+b)$ and $(a,a+c)$. Each subsequent center reverses the differences in those same slots, so the two final edges have differences $\pm b$ and $\pm c$, respectively. Take the mean-value direction $u$ on the first edge. With no subsequent center, the endpoint $a+b$ gives $u$ a positive coefficient on $b$. With one center, any two columns of $C$ have a sum that is positive in every entry. With two or more centers, $C^2=J+I$ is entrywise positive, and multiplication by $C$ preserves positivity. Thus with a center suffix, $u$ uses all three corner columns with positive coefficients, including $a+b$, and its coefficient on the parent column $b$ is again positive. After normalization $\lambda_b>0$, so $\lVert P_u b\rVert\le(1-\lambda_b)\sqrt2<\sqrt2$ because $P_u(b-b)=0$. Applying the same argument to $c$ gives $F<1$ on both marked edges.

   The squared norms $A,B$ on an edge share a square class exactly when $AB$ is a rational square, since $AB=(A/B)B^2$. If $\sqrt{AB}$ is rational, its square is an integer and its reduced denominator is $1$. The dot product is also integral, making $F$ a positive integer. Thus any address containing a corner has at least two edges joining different square classes. On the all-center branch, $C^n$ commutes with every coordinate permutation, so its columns are coordinate permutations of one another and have equal norms. The column differences equal the root differences up to sign, hence $2F=2$ on every edge. This includes the root at $n=0$.

   For example, $000$ has columns $(1,0,0),(3,1,0),(3,0,1)$, squared norms $1,10,10$, and determinant $1$. The two edges at the retained column have $F=\sqrt{10}-3<1$, and the third has $F=10-9=1$. Since $C^3=3J-I$, the columns at $333$ are $(2,3,3),(3,2,3),(3,3,2)$, with determinant $d=8$. Their squared norms are all $22$ and the pairwise dots are $21$, so each edge has $F=1$.

   The four updates enumerate $5\,461$ cells from the root through depth $6$. With $A_x=x\cdot x,\ A_y=y\cdot y,\ p=x\cdot y$, the integer check gives $p^2<A_x A_y\le(p+1)^2$ on every edge and a strict upper bound on both marked edges. Testing $A_x A_y$ for a perfect square on each edge gives exactly one cell per depth that passes on all three edges. For a single frame (manual derivation), follow every word in $\{0,1,2,3\}^3$ from the root using the ordered splits in Card 5 of the lab below. Write $A_1,A_2,A_3$ for the squared column norms. For a positive integer $A=p^v u$ with $p\nmid u$, use the signature $(v\bmod 2,\left(\frac{u}{p}\right))$ at an odd prime, with the Legendre symbol as its second entry. At $p=2$ use $(v\bmod 2,u\bmod 8)$ with $u$ odd. The three squared norms share a square class in $\mathbb Q_p$ exactly when their signatures agree. Testing $p=2,3,5,7$ separately leaves $10,7,10,1$ words, respectively. At $p=7$ only $333$ survives, with all three squared norms equal to $22$.

   For any fixed finite prime set $S$, take $n$ to be any positive common multiple of $12$ and the odd primes in $S$. Keeping the first column $n$ times yields $(1,0,0),(n,1,0),(n,0,1)$ after $n/3$ complete frames. The last two squared norms are $n^2+1$, which is $1$ modulo $8$ and every selected odd prime, so it is a square in each selected $\mathbb Q_p$. Since $n^2<n^2+1<(n+1)^2$, the fixed sieve accepts cells whose squared norms occupy two rational square classes at arbitrarily large whole-frame depths. For any given word, testing $A_1A_2$ and $A_1A_3$ for integer squares decides the question. With a prescribed depth bound, a finite sieve can use one prime at which a nonsquare product has odd valuation for each rejected word. These norm products normalize the three dot products that determine the based qubit Berry eigenphase $e^{-\mathrm i E/2}$ for a positively oriented single-cell boundary of area $E$ starting at its first ray, while measuring the phase requires implementing the loop and comparing with a phase reference. [§30.10.1](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#sec-ch30-10-1)

   **The largest spherical area at each depth.** Write $E=4\pi A$ for a cell's area on the unit sphere and $d=\lvert\det[a,b,c]\rvert$ for the absolute determinant of its integer vertex representatives. Multiplying the numerator and denominator of the solid-angle formula by the three norms gives $E=2\arctan(d/S)$ with the denominator below. [Solid-angle formula](#sec-ch30-octant-area-inverse)

   $$
   S=\lVert a\rVert\lVert b\rVert\lVert c\rVert
      +(a\cdot b)\lVert c\rVert+(b\cdot c)\lVert a\rVert+(c\cdot a)\lVert b\rVert>0.
   $$

   From depth $4$ onward, exactly the three corners that repeatedly retain a coordinate pole attain the maximum. At $\mathbf e_1$ the representatives are $(1,0,0),(L,1,0),(L,0,1)$. These give $d=1$ and $S=(\sqrt{L^2+1}+L)^2$, so the maximum area is

   $$
   E_{\max}(L)=2\arctan\!\left(\frac{1}{(\sqrt{L^2+1}+L)^2}\right)
      \sim \frac{1}{2L^2}.
   $$

   The table gives one representative of the maximum at each of the first four depths. Coordinate permutations give all ties. At depth three the winning cells retain a vertex of the first-level center twice in succession and are slightly larger than the pole corners at that depth.

   | Depth $L$ | Vertex representatives | Maximizers | Maximum $\tan(E/2)$ |
   | ---: | --- | ---: | ---: |
   | 0 | $(1,0,0),(0,1,0),(0,0,1)$ | 1 | $1$ |
   | 1 | $(1,1,0),(1,0,1),(0,1,1)$ | 1 | $2/(5\sqrt2)$ |
   | 2 | $(2,1,1),(1,2,1),(1,1,2)$ | 1 | $4/(21\sqrt6)$ |
   | 3 | $(0,1,1),(1,2,3),(1,3,2)$ | 3 | $2/(27\sqrt2+10\sqrt{14})$ |

   To bound the area of deeper cells, take the plane $\ell(v)=1$ through the three integer representatives of a starting cell. Let $h$ be the distance of this plane from the origin and $m$ the minimum norm in the triangle. The three starting weights are $1$, so the projected area contracts by the formula above on this plane. The starting triangle has area $d/(2h)$ by the volume formula for its tetrahedron with the origin. The differential of radial projection $v\mapsto v/\lVert v\rVert$ projects tangent vectors orthogonally onto $v^\perp$ and divides them by $\lVert v\rVert$. These steps multiply areas by $h/\lVert v\rVert$ and $1/\lVert v\rVert^2$, giving density $h/\lVert v\rVert^3$. Thus after $s$ further splits each descendant has area at most $d/[2m^3(s+1)^2]$.

   Four classes of depth-two cells accompany the three pole corners. The linear condition in the right column holds throughout the projected triangle. Cauchy–Schwarz gives $d/(2m^3)\le 1/\sqrt8$ in each class.

   | Vertex representatives | $d$ | Condition on the projected triangle |
   | --- | ---: | --- |
   | $(2,1,0),(1,1,0),(2,1,1)$ | 1 | $x+y\ge2$ |
   | $(2,1,1),(2,0,1),(2,1,0)$ | 2 | $x\ge2$ |
   | $(0,1,1),(1,1,2),(1,2,1)$ | 2 | $y+z\ge2$ |
   | $(2,1,1),(1,2,1),(1,1,2)$ | 4 | $x+y+z=4$ |

   Their depth-$L$ descendants therefore have area at most $1/[\sqrt8(L-1)^2]$. If a cell first leaves the branch at $\mathbf e_1$ after retaining that pole for $k$ levels, with $2\le k\le L-1$, the three departing children come from splitting $(1,0,0),(k,1,0),(k,0,1)$. All vertices of these children satisfy $x\ge k$, and each child has $d\le2$. Their depth-$L$ descendants have area at most $1/[k^3(L-k)^2]$. The logarithm of this denominator is concave in $k$, so its minimum occurs at an endpoint. For $L\ge7$, both endpoint values $8(L-2)^2$ and $(L-1)^3$ exceed $\sqrt8(L-1)^2$.

   Projecting the depth-$L$ pole corner onto $x=1$ gives a right triangle with legs of length $1/L$ and $\lVert v\rVert\le\sqrt{1+L^{-2}}$ throughout. The same density gives spherical area at least $1/[2L^2(1+L^{-2})^{3/2}]$. This strictly exceeds the competing upper bound because $\sqrt2(1-1/L)^2>(1+L^{-2})^{3/2}$ at $L=7$ (squaring gives $2\cdot6^4\cdot49>50^3$). The left side increases with $L$ and the right side decreases.

   Depths $0$ through $6$ can be checked with integers. Starting from the root, generate three corners and a central cell using the three edge sums at each split. With $T=2^{16}$, use $r=\lfloor\sqrt{T^2\,v\cdot v}\rfloor$ to enclose each norm between $r/T$ and $(r+1)/T$. All dot products are nonnegative, so substituting the endpoints gives bounds $S^-$ and $S^+$ for $S$. At each depth take the representative in the table or the corresponding pole corner, with data $d_*,S_*^+$. Check that each other cell is a coordinate permutation of the representative or satisfies the strict comparison $dS_*^+<d_* S^-$, multiplying by $T^3$ to compare integers. The counts passing the strict comparison in depth order are $0,3,15,61,253,1021,4093$. Every remaining cell is a coordinate permutation of the representative.

   **Unions of whole cells at finite depth.** For any finite selection, replace the coarser cells by their descendants at the deepest selected level and take the union. Cells at that level have disjoint interiors. At every level the $4^L$ cells together cover $1/8$ of the sphere and have total excess $1/4$ turn. We will show that if the union covers a rational fraction $A$ of the sphere, then $8A$ is an integer. Since each cell has positive area, this leaves exactly the empty union ($A=0$) and the entire octant ($A=1/8$).

   Let $\theta$ be the interior angle at $a$ in the triangle $(a,b,c)$. On the tangent plane the map $v\mapsto a\times v$ rotates both edge tangents through a right angle and scales them by the same factor. The resulting directions are along $a\times b$ and $a\times c$. Their dot product and cross-product length give the numerators of the cosine and sine. Using $(a\times b)\times(a\times c)=\det[a,b,c]\,a$, set $P=(a\times b)\cdot(a\times c)$ and $Q=\lVert a\rVert\lvert\det[a,b,c]\rvert$. Then

   $$
   e^{2\mathrm{i}\theta}=\frac{P+\mathrm{i}Q}{P-\mathrm{i}Q},
   \qquad P^2+Q^2=\lVert a\times b\rVert^2\lVert a\times c\rVert^2.
   $$

   Write $\lVert a\rVert^2=mr^2$ with $m$ a positive squarefree integer and $r$ an integer. The phase $e^{2\mathrm{i}\theta}$ belongs to the imaginary quadratic field $K_m=\mathbb Q(\sqrt{-m})$. Each selected triangle's excess is its angle sum minus $\pi$, and the boundaries have zero area. Thus the product of all the corner phases is $Z=e^{8\pi\mathrm{i}A}$. Group the factors by $m$ and call each product $W_m$. Let $H$ be the Galois group over $\mathbb Q$ of the compositum of these fields. Write $\chi_m(\tau)=1$ if $\tau$ fixes $K_m$ and $-1$ if it acts on $K_m$ by complex conjugation. Since $W_m$ has modulus one, $\tau(W_m)=W_m^{\chi_m(\tau)}$. It follows that

   $$
   \prod_{\tau\in H}\tau(Z)^{\chi_m(\tau)}=W_m^{|H|}.
   $$

   The exponents of the other groups cancel in pairs. Distinct quadratic fields give distinct characters, and the product of distinct characters takes the values $1$ and $-1$ equally often on $H$. For rational $A$ the left side is a root of unity, so each $W_m$ is a root of unity of order $1,2,3,4$, or $6$. Roots of order $4$ generate $K_1$, and roots of order $3$ or $6$ generate $K_3$. The argument also applies to a finite union of nondegenerate convex spherical triangles with rational vertex rays, minor great-circle edges and disjoint interiors. In that setting the order of $Z$ divides $12$, so any rational fraction satisfies $48A\in\mathbb Z$. [Quadratic character projection and root-of-unity criterion](#sec-ch30-octant-area-inverse)

   In this quadtree every vertex avoids $0$ and $h$ modulo $2$, so it has one or two odd coordinates and $\lVert a\rVert^2\equiv1$ or $2\pmod4$. Since $3r^2$ is $0$ or $3$ modulo $4$, no corner phase has $m=3$. On any edge $ab$, the span of $a,b$ modulo $2$ is $\{0,a,b,a+b\}$ and omits $h$. Thus $(a\times b)\cdot h\equiv1\pmod2$. The squared length of the edge normal has the same parity as its coordinate sum, so it is odd.

   For $m=1$, $P,Q$ are integers and $P^2+Q^2$ is odd. In the Gaussian integers modulo $2$, $(P+\mathrm{i}Q)(P-\mathrm{i}Q)=1$, so the denominator is invertible. The numerator and denominator agree there, so each corner ratio and hence $W_1$ reduces to $1$. This excludes $\pm\mathrm{i}$, which reduce to $\mathrm{i}$. For rational $A$, all group products therefore lie in $\{1,-1\}$, so $Z=\pm1$ and $8A\in\mathbb Z$. In particular, half the octant has sphere fraction $1/16$ and cannot be assembled from finitely many whole cells.

   Three triangles with individually irrational area fractions can attain the general denominator $48$. The six coordinate orders divide the octant into equal parts, so $x\ge y\ge z\ge0$ covers $1/48$ of the sphere. Its vertex rays are $(1,0,0),(1,1,0),(1,1,1)$. Join the interior ray $(3,2,1)$ to these vertices. The three triangles have rational vertex rays and sphere fractions strictly between $0$ and $1/48$. By the denominator bound each fraction is irrational, while the three sum to $1/48$.

   **Prescribing a latitude cut.** Write $\mu$ for area as a fraction of the full sphere. For $0<t<1$, take the relatively open set $W_t=\{z<t\}$ in the octant. In height $z$ and longitude $\phi\in[0,\pi/2]$, the unit sphere has area element $dz\,d\phi$, so $\mu(W_t)=t/8$. At depth $L$, take the union of closed cells whose maximum height is below $t$ to form $I_L$. Take the union of closed cells whose minimum height is below $t$ to form $O_L$. Then $I_L\subseteq W_t\subseteq O_L$. Once the angular diameter is smaller than a point's latitude gap below the cut, every cell containing it lies wholly below the cut. Thus $W_t=\bigcup_{L\ge0} I_L$. Taking $t=8A$ gives every fraction $0<A<1/8$. The empty union and the root cell give the two endpoints.

   Write $\beta=\arcsin t$ for the cut's latitude and use the maximum angular diameter $\delta_L=\arccos(L^2/(L^2+1))$ derived above. Latitude is $\pi/2$ minus spherical distance to the north pole, so latitudes within one cell differ by at most $\delta_L$. Every cell selected for the outer union and omitted from the inner union has a minimum latitude below $\beta$ and a maximum at least $\beta$. The entire cell lies within $\delta_L$ of the cut in latitude. The area formula gives

   $$
   0\le \mu(O_L)-\mu(I_L)
   \le \frac{\sin(\min(\pi/2,\beta+\delta_L))-\sin(\max(0,\beta-\delta_L))}{8}
   \le \frac{\sin(\min(\pi/2,2\delta_L))}{8}.
   $$

   On $[0,\pi/2]$, the increase in sine over an interval of fixed length decreases as the interval moves up. At $\beta=\min(\delta_L,\pi/4)$, the last bound equals the area fraction of the latitude strip. This gives the largest strip area over all cut latitudes and lets us choose the depth for a given area tolerance.

   The minimum height occurs at a vertex because normalizing a convex combination of unit vertices can only increase its nonnegative height. To find the maximum, check the vertices and candidates along the edges. The north pole is the only possible interior maximum. Both its horizontal coordinates vanish, so it can occur in a cell only as a vertex. For each edge $ab$, set $n=a\times b$ and form $q=(n\cdot n)\mathbf e_3-(n\cdot\mathbf e_3)n$. This is the projection of the pole onto the great-circle plane, scaled by $n\cdot n$. Height along the circle is the dot product with the projection. If $q\ne0$ and is a nonnegative linear combination of $a,b$, also check the height of $q/\lVert q\rVert$. For rational $t$, every height comparison can be made by squaring and cross-multiplying integers. At $t=1/2$, level two gives $7$ inner cells and $12$ outer cells for a target fraction of $1/16$. By the rationality criterion above, every rational fraction strictly between the endpoints lies strictly between its finite bounds at every level, with the gap tending to zero as depth increases.

   **Exponential approximation for a prescribed area.** Let $A\in[0,1/8]$ be the target fraction of the full sphere. Start at the root $C_0$ and keep the central cell $C_j$ at each split for further subdivision. Write $M_j=\mu(C_j)$ and let $q_j$ be the area fraction of each of the three corners from the $j$th split. Then $M_{j-1}=M_j+3q_j$.

   Along this sequence, the three primitive vertex vectors of each parent have equal coordinate sums. On the plane $x+y+z=1$, the splits therefore use edge midpoints and the projections stay equilateral, centered at $b=(1,1,1)/3$. Each planar corner is a reflection of the central triangle across their shared edge. Since $b$ lies inside the central triangle, reflection moves interior points farther from $b$ and lowers the spherical area density $h/\lVert p\rVert^3$, where $h=1/\sqrt3$ is the distance from the origin to the plane and $p$ is a point on the plane. Thus $q_j<M_j$. The central triangle's planar area decreases by a factor of four per split, the root's planar area is $\sqrt3/2$, and the density is at most $3$. Hence

   $$
   M_L\le \frac{3\sqrt3}{8\pi}\,4^{-L}.
   $$

   At each level, add whole corners as long as the total area fraction stays at most $A$. Suppose the remaining fraction is in $[0,M_{j-1}]$ at the start of level $j$. If all three corners fit, the fraction left is at most $M_{j-1}-3q_j=M_j$. If the next corner does not fit, the fraction left is less than $q_j<M_j$. Induction gives a union $U_L$ of at most $3L$ whole cells with $0\le A-\mu(U_L)\le M_L$, after splitting $L$ parents and making at most $3L$ area comparisons. Adding the last central cell gives an upper bound, with exactly $M_L$ between the two area fractions. Both bounds can be expressed using descendants at depth $L$, so the largest gap between consecutive subset sums of the depth-$L$ cell areas is at most $M_L$.

   Interval arithmetic also works with a comparison tolerance $\eta>0$. Enclose $A$ and each $q_j$ in intervals of width at most $\eta/2$ and $\eta/(6L)$, respectively, for $L\ge1$. Add a corner only if the upper bound on the proposed total is at most the lower bound on $A$. A declined corner leaves a deficit less than $q_j+\eta$ because the intervals in the comparison have total width at most $\eta$. Adding all three corners still subtracts exactly $3q_j$. The resulting union from below has error at most $M_L+\eta$. Taking $\eta=\varepsilon/2$ and making the bound above for $M_L$ at most $\varepsilon/2$ gives both the number of splits and the number of whole cells as $O(\log(1/\varepsilon))$.

3. **Cubical $8^L$ octree with inscribed balls ($1\to 8\to 64\to 8^L$) and self-referential halting**: At integer depth $L$, Card 5 recursively splits the cube $[-R,R]^3$ circumscribed about the root ball of radius $R>0$ ($R=1$ in the lab) along each subcube's three midplanes, giving $8^L$ subcubes, each with an inscribed *Taiji* ball of radius $R2^{-L}$. The ratio of the sum of their volumes to the root ball's volume is $8^L(2^{-L})^3=1$. At the first level the eight centers $(\pm R/2,\pm R/2,\pm R/2)$ lie at distance $\sqrt{3}R/2>R/2$ from the origin, leaving it uncovered, and each ball extends to distance $(\sqrt{3}+1)R/2>R$. Thus equality of the summed volumes does not give a partition of the root ball.

   | Nesting depth $L$ | Longitudinal $2^L$ spindles | Quadtree $4^L$ cells on $\mathcal{E}_{1/8}$ | $8^L$ balls in cubical octree | Exact rational invariants and model cutoff |
   | --- | --- | --- | --- | --- |
   | $L = 0$ | $1$ | $1$ (parent $\operatorname{detGram3} = 1$) | $1$ (root ball inscribed in cube) | Total excess $\frac{1}{4}$ turn, spherical share $\frac{1}{8}$ |
   | $L = 1$ | $2$ | $4 = 1_{\mathrm{core}} + 3_{\mathrm{corner}}$ | $8$ (one inscribed ball per subcube) | Core $\operatorname{detGram3}=\frac{1}{2}$, corner $\frac{1}{4}$, $(3\alpha-\frac{1}{2})+3(\frac{1}{4}-\alpha)\equiv\frac{1}{4}$ |
   | $L = 2$ | $4$ | $16$ | $64$ ($8\times 8$ hexagram branching) | Arc ratio $4\cdot 2^{-2}\equiv 1$, summed ball volume ratio $64\cdot 8^{-2}\equiv 1$ |
   | $L = 3$ | $8$ | $64$ | $512$ | Arc ratio $8\cdot 2^{-3}\equiv 1$, homogeneous integer vertices preserved |
   | $L = L_{\max}$ | $2^{L_{\max}}$ | $4^{L_{\max}}$ | $8^{L_{\max}}$ | Model cutoff |
:::

The spherical quadtree is defined at every finite depth. The model cutoff selects a range to display or count. Card 5 displays the four levels $L=0,1,2,3$. At $L=3$ the sub-ball radius equals the card's resolution threshold of $1/8$, and the stage shows "$L_{\max}=3$ · halt" in all three modes. The card also illustrates a three-step FRACTRAN counter with the program $[2/3]$. Each step multiplies by $2/3$ when the result is an integer, giving $27\to18\to12\to8$. Since $3$ does not divide $8$, the program halts. Any further requested steps leave the state at $8$ by post-halting stability ([`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)). [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) compares this model cutoff with the prime gaps at depth four and the Klein throat reset.

At depth $L = 2$, a single octant $\mathcal{E}_{1/8}$ splits into $4^2 = 16$ spherical sub-triangles, and the circumscribed cube splits into $8^2 = 64$ subcubes, each with an inscribed ball—matching the $8 \times 8 = 64$ bilateral $\mathrm{SO}(4, \mathbb{Q})$ hexagram operators of [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md). With the six-prime register $M_6 = 30{,}030$ ($\varepsilon_{\mathrm{self}} = \frac{1}{30{,}030}$), the model selects the cutoff $L_{\max} = \lfloor \log_2 30{,}030 \rfloor = 14$. Here $2^{-14}>1/30{,}030>2^{-15}$, so depth $15$ is the first at or below the threshold.

::: {.viz src="octant-taiji-sphere-nesting-sandbox" preset="dyadic-quadtree-octree-self-similar-nesting" height="540"}
**Threefold Rational Self-Similar Nesting ($2^L$, $4^L$, $8^L$) and Finite-Horizon Idempotent Halting (`dyadic-quadtree-octree-self-similar-nesting`).** The card labels its default mode "midpoint quadtree." At an integer stop on the full lab's wide stage, the Taiji (MODEL) lens says that "every cell splits again at the midpoints of its edges." The rule actually adds primitive integer representatives. On the edge from $\mathbf e_1=(1,0,0)$ to the ray $(1,1,0)$, the level-two split is along $(2,1,0)$, at angle $\arctan(1/2)$ from $\mathbf e_1$. The equal-arc midpoint is at $\pi/8$. At the first split the endpoint representatives have equal lengths, so the splits are true midpoints. They give one cyan center cell with Gram determinant $1/2$ and three violet right-angled corners with Gram determinant $1/4$. The web figure's playback slider replays the default quadtree and its transitions. "Open full screen" under the web figure opens Card 5 in the full lab. In PDF or EPUB, use the address under "Interactive version" and select the fifth card. In the full lab, use the depth buttons to select an integer stop. In "Taiji sub-balls" mode, the stage draws the outer cube edges and vertical subdivision marks. At integer stops, each subcube has an inscribed ball. At rail depth $1.5$, the animated balls have radius $3/8$, and adjacent centers from the same parent are $1/4$ apart, so the balls overlap. The other mode shows the longitudinal $2^L$ spindle chain. Related frozen declarations are [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), and [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable).
:::

We synthesize all four structural pillars and formal anchors of this section in a compact reference ledger:

| Structural pillar | Core rational identity and geometric benchmark | Formal anchors and epistemic grade |
| --- | --- | --- |
| **Three cuts to $\mathcal{E}_{1/8}$** | `1 → 1/2 → 1/4 → 1/8` resolves $8$-fold sign aliasing; $\operatorname{detGram3}=1$, $\widehat{E}=\frac{1}{4}$ turn, $+90^\circ$ gate | [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) (`LEAN ✓` + `NUM`) |
| **Three-axis isotropy** | $\sum \mathbf{e}_i\mathbf{e}_i^\top \equiv \mathbf{I}_3$, $K \equiv 1$; `r=(1,1,1,1)` cycles axes; single $C_{3v}$ cell glues $8$ cells to $\mathrm{SO}(3)$ | [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), [`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole), [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation) (`LEAN ✓` + `MODEL`) |
| **3D *Taiji* sphere `4+4=8`** | Core ring $\Gamma_{\mathrm{eye}} \cap \{z=0\} = \{(\pm\frac{1}{2},0,0)\}$; $\mathcal{O}_\pm$ slice to S-arc; $6$ outer arcs trace $540^\circ$ seam | [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) (`LEAN ✓` + `NUM` + `MODEL`) |
| **Nesting & halting** | $2^L\cdot 2^{-L}\equiv 1$. The $4^L$ spherical cells cover $1/8$ of the sphere. Every nonempty proper finite union of whole cells covers an irrational fraction of the sphere. The summed volume ratio for the balls in the cubical octree is $1$, and the model cutoff is $L_{\max}$. | [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) (`LEAN ✓ · Axiom-free` + `manual derivation` + `MODEL`) |

We conclude by sealing all kernel anchors, historical literature lineages, and open physical boundaries inside a four-tier epistemic audit box:

::: {.remark #rem-ch30-octant-girard-fisher-rao-taiji-literature title="Literature Lineage and Epistemic Audit for the Tri-Rectangular Octant, Fisher–Rao Geometry, Taiji Binary Lineage, and Hopf Fibrations (Literature / OPEN)"}
Every claim in this section is partitioned across four explicit epistemic tiers:

1. **Lean 4 kernel verification (commit resolved by this edition's lock file)**: The $6$ strictly zero-axiom theorems of [@thm-ch30-octant-taiji-omega-axiom-free-anchors] (`axioms = []`, blue **`LEAN ✓ · Axiom-free`**) together with the $10$ general frozen theorems of [@thm-ch30-octant-taiji-isotropy-hopf-anchors] (green **`LEAN ✓`**) certify orthogonal triad quarter excess, Hurwitz core norms, the midpoint rational 2-jet, simplicial 2-cochain exactness with explicit `base : V`, post-halting FRACTRAN stability, orthogonal-complement projections, the $120^\circ$ six-beat orbit, orbital quadrupoles with Haar annihilation, and the Hopf ray kernel;

2. **Classical mathematical, information-geometric, and *Taiji* literature (`Literature`, not formalized here)**: Spherical excess and tri-rectangular octant trigonometry originate with A. Girard (*Invention nouvelle en l'algèbre*, 1629) and L. Euler (*Acta Acad. Sci. Imp. Petrop.*, 1781, pub. 1784), while intrinsic curvature and parallel-transport holonomy stem from C. F. Gauss (*Disquisitiones generales circa superficies curvas*, 1827); the square-root isometric embedding $u_i = \sqrt{p_i} \in \mathcal{E}_{1/8}$ of the probability simplex and Markov-monotone uniqueness of the Fisher–Rao spherical metric are due to C. R. Rao (*Bull. Calcutta Math. Soc.* **37**, 81–91, 1945) and N. N. Čencov (*Statistical Decision Rules and Optimal Inference*, Nauka 1972 / AMS 1982); classical *Taiji* dyadic splitting and *Bagua* binary ordering trace to Zhou Dunyi (*Taijitu Shuo*, 11th c.), Shao Yong (*Huangji Jingshi*, 11th c.), and G. W. Leibniz (*Explication de l'Arithmétique Binaire*, *Mém. Acad. Roy. Sci.*, 1703, pub. 1705); and three-sphere Clifford decomposition plus linked Hopf fibers stem from W. K. Clifford (*Proc. Lond. Math. Soc.* **4**, 381–395, 1873) and H. Hopf (*Math. Ann.* **104**, 637–665, 1931);

3. **Exact rational algebra and closed-form benchmarks (`manual derivation` / `NUM`)**: The `8 → 4 → 2 → 1` sign-aliasing table, $\operatorname{detGram3}(\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_3) \equiv 1$, Levi-Civita $+90^\circ$ holonomy gate, $r = (1,1,1,1)$ axis triality, core ring $\Gamma_{\mathrm{eye}}$ and tangent spheres $\mathcal{O}_\pm$ with the $540^\circ$ tennis-ball seam are verified by elementary rational arithmetic and spherical geometry. The spherical quadtree's area shares are established by manual derivation in [@ex-ch30-octant-extremality-and-dyadic-midpoint-audit].

4. **Unified model and open boundaries (`MODEL` / `OPEN`)**: The octant–*Taiji*–nesting hierarchy $\mathfrak{T}_{1/8}$ ([@def-ch30-octant-atom-and-taiji-nesting-hierarchy]) is a cross-domain **`MODEL`**; continuum 4D gravitational dynamics and coupling emergence ([@prob-ch34-gravity-dynamics-and-coupling]), Standard Model three-generation chiral fermion masses and mixing couplings ([@prob-ch34-sm-generations-and-couplings]), and AF-GUT renormalization threshold closure and proton stability ([@prob-ch39-af-gut-threshold-and-proton-stability]) remain strictly **`OPEN`**.
:::

The three orthogonal cuts give the root cell its $+90^\circ$ holonomy. Under spherical subdivision, its area is recovered exactly by adding the areas of children with integer vertex rays.

Yet notice one subtle Euclidean crutch in our picture. Drawing "one *Taiji* dividing into two circles, and two circles into two *Taijis*" using the balls inscribed in successive subdivisions of the cube $[-1,1]^3$ still borrows an extrinsic Euclidean container that separates "inside" from "outside"! Stepping next into [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md), we enforce antipodal projective identification so diving "inward" through the fish-eye core throat flows continuously back out as the "outer" envelope without reversal—peeling away that Euclidean container to unveil the non-orientable **Möbius–Klein projective *Taiji* topology and throat reflux**. To slice, assemble, and nest the sphere, open the full lab using the link below the figure.

::: {.viz src="octant-taiji-sphere-nesting-sandbox" height="620"}
**Full Interactive Laboratory for the One-Eighth Minimal-Arc Information Atom, Three-Axis Isotropy, Three-Dimensional Taiji Core Ring, and Rational Self-Similar Nesting (`octant-taiji-sphere-nesting-sandbox`).** The full three-column dark laboratory integrates dual-lens switching and five progressive experiment cards (left rail `#rail`), the central 3D geometry stage `#stage`, the comparative quantitative strip plot `.strip` and bottom playback rail `footer.rail`, and the right-rail `#evidence` theory drawer, parameter panel `#ctlPanel`, and four-tier epistemic basis boxes `#basis` (violet renders the tri-rectangular octant minimal-arc atom $\mathcal{E}_{1/8}$, the outer 3D *Taiji* shell, the $540^\circ$ tennis-ball S-seam, the closed fish-eye core ring $\Gamma_{\mathrm{eye}}$, the `[0:1:1:1]` triality orbit, and quadtree cells with an even number of inversions; cyan marks cut-plane rings $x=0, y=0$, the positive-octant ray, the dashed transport reference vector $\mathbf{e}_2$, the *Yang* four-octant ribbon $\mathcal{Y}_+$, inner *Yang* sphere $\mathcal{O}_+$, quadtree cells with an odd number of inversions, and even longitudinal sub-spindles; magenta marks cut-plane ring $z=0$, aliased sign copies, the parallel-transported tangent vector (reaching $+\mathbf{e}_3$), the *Yin* four-octant ribbon $\mathcal{Y}_-$, inner *Yin* sphere $\mathcal{O}_-$, and odd sub-spindles; amber is strictly reserved for active controls and draggable 3D stage handles; ink renders the reading-simplex plate, pairwise-canceling interior walls, and horizon marker `Lmax = 3`; red is strictly reserved for the three `OPEN` problem badges inside the basis rail and theory drawer; and the evidence panel displays blue `LEAN ✓ · Axiom-free` badges on six entries and green `LEAN ✓` badges on ten). In the quadtree, taking a center child reverses the color, and taking a corner child keeps the parent's color. Card 5's octree mode draws the outer cube edges and vertical subdivision marks. The balls are inscribed in their subcubes at integer stops and can overlap during playback between stops. The source links for these entries point to the commit resolved by this edition's lock file.
:::
