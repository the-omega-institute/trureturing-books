# Appendix A Replay Repository Architecture, Core Scripts, and Certificate Index

This appendix indexes the upstream research and computational-replay archive [`experiments/ch39-omega-research/`](https://github.com/the-omega-institute/trureturing-experiments/tree/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research) inside [`the-omega-institute/trureturing-experiments`](https://github.com/the-omega-institute/trureturing-experiments) at the pinned monograph snapshot `ba0ac9539cdb641744054bf3a0398494f4cba1c8`.

The five sections below document the top-level archive layout, supporting data artifacts, and ten core thematic dossiers; walk through the algebraic identities and theorems of the standalone Lean 4 integer-compression file `replay/ShellProjection.lean`; catalog 34 representative Python / `python-flint` (Arb) / SymPy replay scripts across Chapters 1–15 with permanent links; specify the local dependency stack, audit discipline, and exact verification commands; and derive the edge-bundle counts at the critical chord length. For live build-generated statistics of `trureturing@dev` frozen declarations cited in this monograph, see [Appendix B §B.4](appendix-b.md#sec-ou-appb-live-stats).

## A.1 Upstream Research and Replay Repository Architecture {#sec-ou-appa-repo-layout}

At pinned commit `ba0ac9539cdb641744054bf3a0398494f4cba1c8`, `experiments/ch39-omega-research/` comprises the master overview, a self-contained offline replay archive, and the complete `replay/` certificate tree. Beyond its 1,668 Python scripts and 60 Markdown dossiers and notes, `replay/` holds 46 JSON reference-interval tables (such as `ch39-minimum-tick-finite-inputs.json`, storing 288-bit reference enclosures), 4 tab-separated zero and spectral tables (`.tsv`), 2 C++ high-speed enumerators (`.cpp`), 1 standalone Lean 4 file (`ShellProjection.lean`), 2 plain-text tables, and the 2-file `ch39-smdr/` reference directory:

| Repository Path (Snapshot `ba0ac953...`) | Size & File Composition | Primary Role |
| :--- | :--- | :--- |
| [`README.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/README.md) | 2,070-line master research index (Chinese original) | Four-question status map, milestone summaries, winding ladder, memory-rank staircase, and script entry points |
| [`ch39-omega-math-replay.zip`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/ch39-omega-math-replay.zip) | ~7.8 MB offline archive | Bundles all replay scripts, reference interval tables, and thematic dossiers for offline verification |
| [`replay/`](https://github.com/the-omega-institute/trureturing-experiments/tree/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay) | **1,785 files** total (1,668 `.py`, 60 `.md`, 46 `.json`, 4 `.tsv`, 2 `.cpp`, 2 `.txt`, 1 `.lean`, plus the 2-file `ch39-smdr/`) | Complete suite of exact rational proofs, Arb ball certificates, counterexamples, and standalone Lean 4 compression checks |

Within `replay/`, sixty Markdown files—the master replay record (18,051 lines, **1,135 sections**: 913 level-2 and 222 level-3 subsections), **9 specialized thematic dossiers**, and 50 single-topic replay notes—preserve the section-by-section written proofs and replay instructions (links below resolve directly to the canonical files at the pinned commit):

| No. | Upstream Dossier (Permanent Snapshot Link) | Length | Core Scope & Mapped Chapters in `OMEGA//UNIFY` |
| :---: | :--- | :---: | :--- |
| 0 | [Master Omega Replay Dossier (`Omega Replay Notes`)](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/%CE%A9%E5%A4%8D%E7%AE%97%E8%AF%B4%E6%98%8E.md) | 18,051 lines / 1,135 sections | Full running ledger: 19-point shell spectrum, dual clocks, three-window filters, winding ladder, 624 channels, and memory rank (across [Ch 1–15](ch01-behrend-shell-and-frequencies.md)) |
| 1 | [Early Dual-Clock Replay Guide](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/%E5%A4%8D%E7%AE%97%E8%AF%B4%E6%98%8E.md) | 621 lines | Ordered execution guide for early dual-clock certificates, package versions, and assertion conventions ([Ch 1–3](ch01-behrend-shell-and-frequencies.md)) |
| 2 | [Chapter 39 Open Issues & Research Milestones](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%85%AC%E5%BC%80%E8%AE%AE%E9%A2%98%E4%B8%8E%E7%A0%94%E7%A9%B6%E6%88%90%E6%9E%9C.md) | 812 lines | Consolidated tracker of public research issues, closed certificates, and remaining open frontiers ([Ch 15](ch15-unified-verdict-and-open-roadmap.md)) |
| 3 | [Dual Quaternion Clocks & Minimal Circular Arcs](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E5%85%83%E6%95%B0%E5%8F%8C%E6%97%B6%E9%92%9F%E4%B8%8E%E6%9E%81%E5%B0%8F%E5%9C%86%E5%BC%A7.md) | 259 lines | Three-anchor unit-quaternion comparison, commutator trace $1 - 2E$, and shell geometric readouts ([Ch 2](ch02-quaternion-clocks-and-haar-zeros.md)) |
| 4 | [Riemann Zeros & Standard Model Gauge Group Integration](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E9%9B%B6%E7%82%B9%E4%B8%8E%E6%A0%87%E5%87%86%E6%A8%A1%E5%9E%8B%E8%A7%84%E8%8C%83%E7%BE%A4%E7%A7%AF%E5%88%86.md) | 118 lines | Shortest-arc third angle $v = \theta_{12}\gamma$ and maximum-density $1/(2\pi)$ zero-driven Haar integration ([Ch 2](ch02-quaternion-clocks-and-haar-zeros.md)) |
| 5 | [Gauge Kinetic Spectral Traces & Threshold Conditions](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E8%A7%84%E8%8C%83%E5%8A%A8%E8%83%BD%E8%B0%B1%E8%BF%B9%E4%B8%8E%E9%98%88%E5%80%BC.md) | 413 lines | Single positive heat-kernel trace balancing, $r \le 189$ no-go proof, $r = 400$ two-loop witness, and $3.9Q$ UV wall ([Ch 5–6](ch05-kinetic-trace-and-uv-ceilings.md)) |
| 6 | [Dual Clocks on a Three-Generation Chiral Torus](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%8F%8C%E6%97%B6%E9%92%9F%E7%9A%84%E4%B8%89%E4%BB%A3%E6%89%8B%E5%BE%81%E7%8E%AF%E9%9D%A2.md) | 4,190 lines | 4D lattice dual-clock chiral generations, 54-mode matrix Higgs flavor reconstruction, and spectral thresholds ([Ch 7–8](ch07-chiral-three-generations.md)) |
| 7 | [Three-Generation Cyclic Symmetry & Proton Selection Rules](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E4%B8%89%E4%BB%A3%E8%BD%AE%E6%8D%A2%E4%B8%8E%E8%B4%A8%E5%AD%90%E9%80%89%E6%8B%A9%E5%AE%9A%E5%88%99.md) | 38 lines | Cyclic-breaking bound $\|[T,X]\|_{\mathrm{HS}} > 0.0414$, 36-monomial $QQQL$ operator, and $\mathbb{Z}_3$ baryon triality ([Ch 8–9](ch08-flavor-hierarchy-and-ckm.md)) |
| 8 | [Four-Dimensional Deficit Angles & Shell Spectral Weights](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E7%BB%B4%E8%A7%92%E4%BA%8F%E4%B8%8E%E7%90%83%E5%A3%B3%E8%B0%B1%E6%9D%83%E9%87%8D.md) | 55 lines | Equilateral 4D simplicial deficit angles, conditional ensemble coupling cancellation, and Gaussian shell determinants ([Ch 10–11](ch10-regge-gravity-and-spin2.md)) |
| 9 | [Three Tests of the Shared Arithmetic Clock](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%85%B1%E5%90%8C%E7%AE%97%E6%9C%AF%E9%92%9F%E7%9A%84%E4%B8%89%E9%A1%B9%E6%A3%80%E9%AA%8C.md) | 109 lines | Held-out 35-bit seventh-time code `32071996606`, three-band spectral concentration, and neutral stiffness response ([Ch 12](ch12-shared-arithmetic-clock.md)) |

## A.2 ShellProjection.lean: Exact Integer Compression on the Squared-Radius-17 Nine-Point Shell {#sec-ou-appa-shell-projection}

Alongside the Python and Arb suite, the repository includes a standalone Lean 4 verification file [`replay/ShellProjection.lean`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean) (59 lines, importing only Lean `Init`, with `maxRecDepth 80000` and `maxHeartbeats 4000000`). Using neither `Mathlib` nor any real-number or classical axioms, every construction operates in pure integer arithmetic on the quaternion structure `H := (w, x, y, z : Int)`.

Fixing the pure-imaginary reference axis $b = \mathrm{axis} = (0, 0, 1, 4)$ (with $b^2 = -17$), each rank-2 orthogonal projector $P_p = \frac{1}{2}(I + \frac{1}{17} L_p R_b)$ at a radius-$\sqrt{17}$ shell site $p$ clears all denominators upon multiplication by $34$, yielding the integer operator

$$
P_p^{\mathbb{Z}}(v) = 17 v + (p v) b, \qquad v \in \mathbb{Z}^4.
$$

The file enumerates all nine pure-imaginary integer sites of `shell`—the six coordinate permutations of $(0, 1, 4)$ plus the three permutations of $(2, 2, 3)$—and checks three exact integer identities exhaustively over the four standard basis vectors `basis` via `checkAll`:

$$
P_p^{\mathbb{Z}}\!\left(P_q^{\mathbb{Z}}\!\left(P_p^{\mathbb{Z}}(v)\right)\right) = 34(17 + p \cdot q)\,P_p^{\mathbb{Z}}(v),
$$

$$
P_p^{\mathbb{Z}}\!\left(P_q^{\mathbb{Z}}\!\left(P_r^{\mathbb{Z}}(z)\right)\right) = 34(1105 z + 7 z b), \qquad \sum_{\mathrm{cyc}} u_p u_q u_r(x) - \sum_{\mathrm{cyc}} u_p u_r u_q(x) = 714\,x b,
$$

where $p = (0,3,2,2)$, $q = (0,2,3,2)$, $r = (0,2,2,3)$, $z = P_p^{\mathbb{Z}}(v)$, and $u_a(x) = a x b$. All three theorems close in one step by kernel reduction `rfl`, audited by `#print axioms` for zero classical axiom dependence:

| Theorem & Source Line | Proof Kernel | Exact Integer Algebraic Statement |
| :--- | :---: | :--- |
| [`shell_compressions`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean#L42) | `rfl` (`Init` only) | Across all $9 \times 9 = 81$ shell pairs $(p, q)$ and all four basis vectors $v$, verifies the exact three-step compression identity $P_p^{\mathbb{Z}} P_q^{\mathbb{Z}} P_p^{\mathbb{Z}}(v) = 34(17 + p \cdot q)\,P_p^{\mathbb{Z}}(v)$ |
| [`inner_oriented_triangle`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean#L43) | `rfl` (`Init` only) | On the inner triple $p, q, r$ with $z = P_p^{\mathbb{Z}}(v)$, verifies that the oriented cycle equals $34(1105 z + 7 z b)$, isolating the exact oriented area factor $7 b$ without rounding |
| [`oriented_axis_from_shell`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean#L58) | `rfl` (`Init` only) | Verifies that the forward minus reverse cyclic triple composition on $(p, q, r)$ equals $714\,x b$ on every basis vector, recovering the oriented axis directly from shell commutators |

Keep the archival boundary clear: the file `ShellProjection.lean` lives in the upstream replay repository as a standalone Tier-4 (`NUM`) certificate (see [Appendix B §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger)), and the file itself is not counted in the live `trureturing@dev` totals of §B.4. Its first two identities are the instance $s = 17$, $N(p) = N(b) = 17$ of [@thm-ou-ch01-shell-compression-triangle]; that theorem holds for every integer $s$ and all pure imaginary integer quaternions with $s^2 = N(p)\,N(b)$, is frozen in the D5 library of `the-omega-institute/trureturing`, and is counted in §B.4. The third item, `oriented_axis_from_shell`, is the instance $N(b) = 17$, $p \cdot (q r) = 7$ of [@thm-ou-ch01-oriented-axis]; that theorem holds for all pure imaginary integer quaternions with no norm condition, and it is likewise frozen and counted in §B.4.

## A.3 Chapter-by-Chapter Index of Core Replay Scripts and Certificates {#sec-ou-appa-script-index}

The table below selects 34 representative certificates from the 1,668 Python files in `replay/`, ordered across Volumes I–V. Every link points to a verified source file at commit `ba0ac9539cdb641744054bf3a0398494f4cba1c8` and pairs directly with the proof dossiers indexed in §A.1:

| Chapters | Script Filename (Permanent Snapshot Link) | Engine | Core Mathematical Claim or Obstruction Certified |
| :---: | :--- | :---: | :--- |
| [Ch 1–2](ch01-behrend-shell-and-frequencies.md) | [`ch39-zero-haar-clocks.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-zero-haar-clocks.py) | `stdlib` / Arb | Independent original Behrend arcs and exact $1/(2\pi)$ density of the arithmetic $\mathrm{SU}(2)$ torus sampler |
| [Ch 2](ch02-quaternion-clocks-and-haar-zeros.md) | [`ch39-shell-standard-model-haar.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shell-standard-model-haar.py) | `python-flint` | 22 independent shell angles, two Abelian holonomies, and two Haar color matrices for Standard Model integration |
| [Ch 2–3](ch02-quaternion-clocks-and-haar-zeros.md) | [`ch39-short-arc-born-weights.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-short-arc-born-weights.py) | `stdlib` / Arb | Maximum inverse-square spectral modulation achievable by two-step open and three-step closed coherent arc transport |
| [Ch 3](ch03-riemann-zeros-fejer-and-landau.md) | [`ch39-native-hypercharge-filter.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-native-hypercharge-filter.py) | `stdlib` | Exact sparse hypercharge phase-filter profiles of the twelve-return generator on the chiral ledger |
| [Ch 3](ch03-riemann-zeros-fejer-and-landau.md) | [`ch39-heldout-schur-threshold.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-heldout-schur-threshold.py) | `Fraction` | Exact rational comparison of the ninth held-out time node against the central $266.6444299$ Schur pivot threshold |
| [Ch 4](ch04-gauge-crossings-and-monotone-barriers.md) | [`ch39-gauge-diffusion-wilson.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-gauge-diffusion-wilson.py) | `Fraction` | Exact tensor-product Wilson diffusion checks and unified gauge coupling trace ratios |
| [Ch 4–5](ch04-gauge-crossings-and-monotone-barriers.md) | [`ch39-ten-two-loop-crossing.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-ten-two-loop-crossing.py) | `python-flint` | Arb enclosure certifying exact gauge crossing from a single triangle stiffness across partial two-loop decoupling |
| [Ch 5](ch05-kinetic-trace-and-uv-ceilings.md) | [`ch39-shell-renormalizable-radial-pair.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shell-renormalizable-radial-pair.py) | `stdlib` / Arb | Two renormalizable potentials sharing tree masses and one-loop thresholds while giving $0$ vs. $12/5$ two-loop amplitudes |
| [Ch 5–6](ch05-kinetic-trace-and-uv-ceilings.md) | [`ch39-spin-balanced-rge.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-spin-balanced-rge.py) | `Fraction` / Arb | Two-loop gauge and one-loop light Yukawa RGE crossing for spin-balanced isospectral towers |
| [Ch 6](ch06-higgs-portals-and-electroweak-scale.md) | [`ch39-five-singlet-floor.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-five-singlet-floor.py) | `python-flint` | Schur determinant positivity proving the rank-five neutral singlet floor ($d \le 4$ excluded) for two-loop crossing |
| [Ch 6](ch06-higgs-portals-and-electroweak-scale.md) | [`ch39-dense-heat-portal.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-dense-heat-portal.py) | `python-flint` | Common heat-kernel portal in the zero-35 window with full-tower tree-level stability bounds |
| [Ch 7–8](ch07-chiral-three-generations.md) | [`ch39-joint-zero-light-subspaces.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-zero-light-subspaces.py) | `stdlib` | Gauge- and permutation-invariant lower bounds ($> 31.06\%$) on five-charge light-subspace overlap at the joint witness |
| [Ch 9](ch09-proton-stability-and-baryon-triality.md) | [`ch39-baryon-triality-operator-floor.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-baryon-triality-operator-floor.py) | `stdlib` | Exact Grassmann monomial expansion proving the leading baryon-triality-allowed $\Delta B \neq 0$ floor (dim 15 / 18) |
| [Ch 9, 13](ch09-proton-stability-and-baryon-triality.md) | [`ch39-fixed-vacuum-proton-currents.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-proton-currents.py) | `stdlib` / Arb | Dimension-6 light baryon current Wilson lower bound ($\ge 0.03143984$) and orthogonal vs. parallel extensions at 105 windings |
| [Ch 10](ch10-regge-gravity-and-spin2.md) | [`ch39-regge-move-readout.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-move-readout.py) | `stdlib` | Exact simplex face counts, deficit angles, and hinge orders for finite 4D Regge moves |
| [Ch 10–11](ch10-regge-gravity-and-spin2.md) | [`ch39-regge-shell-determinant.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-shell-determinant.py) | `python-flint` | Comparison of shell-induced Gaussian scalar determinants across equal-volume, equal-curvature 4-spheres |
| [Ch 10–11](ch10-regge-gravity-and-spin2.md) | [`ch39-regge-equal-orders.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-equal-orders.py) | `stdlib` / Arb | Explicit pair of 4-spheres with identical hinge-order histograms yet strictly distinct scalar weights |
| [Ch 12](ch12-shared-arithmetic-clock.md) | [`ch39-shared-clock-checks.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shared-clock-checks.py) | `Fraction` / Arb | Shared clock 35-bit seventh-time code `32071996606`, three-band weights, and neutral stiffness response |
| [Ch 12](ch12-shared-arithmetic-clock.md) | [`ch39-six-time-height-bands.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-six-time-height-bands.py) | `stdlib` / Arb | Bernstein polynomial certificates forcing $>99.931\%$ spectral probability into the three height bands $B$ |
| [Ch 12](ch12-shared-arithmetic-clock.md) | [`ch39-seventh-time-zero-dictionary.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-seventh-time-zero-dictionary.py) | `stdlib` / Arb | Sharp inner and outer bounds on the seventh reading over the 23-zero dictionary and all three-window supports |
| [Ch 13](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-fixed-vacuum-numbered-zero.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-numbered-zero.py) | `stdlib` / Arb | Verification of 105-winding energy gap and $\sim 1\text{ ppm}$ flavor errors on zero #2,306,888,100,085 and two peers |
| [Ch 13](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-fixed-vacuum-weight-dimension.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-weight-dimension.py) | `python-flint` | Full 100-dimensional positive weight freedom at 105 windings and conditioning of 100-zero inversion |
| [Ch 13](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-monotone-winding-action.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-monotone-winding-action.py) | `stdlib` / Arb | Prefix-average decomposition proving the all-order $>1/4$ monotone exclusion and $>13/19200$ cone separation |
| [Ch 13](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-monotone-finite-flavor-code.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-monotone-finite-flavor-code.py) | `stdlib` / Arb | 10-bit reference flavor code (`1011`) global monotone exclusion threshold and 9-bit (`505`) counterexample |
| [Ch 13](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-joint-vacuum-scale-window.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-vacuum-scale-window.py) | `stdlib` / Arb | Joint-witness calibration of even center multiplier $k = 32$, chord denominator $d = 724$, and $k/d^2$ compensation |
| [Ch 13](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-near-vacuum-weight-resolution.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-near-vacuum-weight-resolution.py) | `stdlib` / Arb | Near-vacuum ill-conditioning bound: $2\times 10^{-9}$ weight shift yielding $< 1.690 \times 10^{-75}$ action difference |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-independent-integer-gain.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-independent-integer-gain.py) | `Fraction` | Independent recovery of the integer port gain $624$ (within $\pm 0.09$) from boson, Dirac, and outer-square thresholds |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-intrinsic-shell-comparisons.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-intrinsic-shell-comparisons.py) | `Fraction` | Construction of 624 internal channels from signed nearest-chord comparisons and 3-step return probabilities $10/13, 85/208$ |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-local-shell-return.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-local-shell-return.py) | `stdlib` | Trapping of 216 integer-shell channels on isolated edges and minimal 9-step return on the denominator-three sphere |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-refined-mass-obstruction.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-refined-mass-obstruction.py) | `Fraction` | Trace-convexity obstruction when relay edges enter shared mass propagation (all six readouts shift by $> 3.163\times 10^{-5}$) |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-local-memory-rank.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-local-memory-rank.py) | `stdlib` / Arb | Auxiliary-state lower bounds across old-shell counterterm squared-chord cutoffs $D = 56, 1152, 1376, 1568$ |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-three-clock-symmetric-cutoff.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-clock-symmetric-cutoff.py) | `stdlib` | Full-parameter polynomial exclusion proving $D = 392$ is the sharp cutoff for $C_3$-symmetric 24-state completions |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-three-clock-nine-cycle.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-clock-nine-cycle.py) | `stdlib` / Arb | Explicit quadratic-algebraic nine-cycle construction achieving the minimal 24-state symmetric rank at $D = 392$ |
| [Ch 14](ch14-624-channels-and-memory-rank.md) | [`ch39-three-clock-minimal-memory.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-clock-minimal-memory.py) | `python-flint` (`fmpq_mat`) | Exact rational-matrix realizations of the 38-state frozen-block and 19-state rank-19-modified minimal memory bounds |

::: {.remark #rem-ou-appa-heat-window-signed-error title="Explicit Signed Errors for Nearly Full Heat-Trace Calibration Windows"}
**Hand derivation (ARGUED).** In the positive real-weight finite-mass-cap model of Chapter 5, the first heat trace is $A=S(u_0)>0$ and the normalized thermal probability is $e^{-u_0y}\,\mathrm d\rho/A$. Let $b=e^{-hY}$, $L=1-b$, and $z=(e^{-hy}-b)/L$, where $h,Y>0$. The first two readings determine $A$ and $d=Ez$. Set $d=2/3+\varepsilon$, $0<\varepsilon<1/3$, $a=1-d$, and $B=1+a$. The third reading determines $E[z(1-z)]=at$, with $t=2/3+\varepsilon s$, $0\le s\le1$, in the calibrated interval. For the probe $p(z)=z^2(1-z)^3$, compare its maximum expectation with that on the mean-preserving distribution supported on $\{t,1\}$.

Take the nonnegative root $k(B+3k/2)=a\varepsilon s$, and let $w=2/3+k$ and $Q(z)=z^2-(1+w)z+3w^2/2$. The calibrated moments give $EQ=0$. From $Q(0)>0$, $Q(d)\le0$, and $Q(1)\ge0$, the two roots lie in $[0,1]$ and bracket $d$. Their mean-preserving distribution retains all three readings. Adding the nonnegative remainder $(z+2w-1)Q(z)^2$ to $p$ gives a quadratic polynomial, so the distribution on the roots attains the maximum. Evaluating the expected remainder on the $\{t,1\}$ distribution gives the contrast

$$
G(s)=\frac{a\varepsilon^3}{4}s^2(1-s)N(s),\qquad
N(s)=4(B+2k+\varepsilon s)\left(\frac{1+3k/2}{B+3k/2}\right)^2.
$$

$G$ is strictly log-concave on the open interval because $1-s$, $B+2k+\varepsilon s$, $k$, and $1+3k/2$ are positive concave factors (use the root equation to express $s/(B+3k/2)$ as $k/(a\varepsilon)$). For a calibration window of width $1-q$, the unique optimal center $c$ equalizes the gains at its endpoints. Denote the worst-case gain by $W$. Let $N_i=N(i)$, $n=N/N_0$, $r=1/n(1)$, $D=n'(0)$, and $H=N_0(D-1-2r)$. Coefficient multiplication in the first-order truncated Taylor ring defines

$$
\hat c=(1+q)/2-q^2r-q^3H/N_1,\qquad \hat g=N_0+qH.
$$

For all $0<q\le1/32$ and $0<\varepsilon<1/3$, the following explicit uniform error bounds hold:

$$
-12q^4\le c-\hat c\le0,\qquad
0\le\frac{4W}{a\varepsilon^3q^2}-\hat g\le30q^2.
$$

To prove the bounds, factor $n=UV^2$ with $U=(B+2k+\varepsilon s)/B$ and $V=(1+3k/2)/(1+3k/(2B))$. The root equation gives $0\le k,k'\le1/36$ and $-1/432\le k''\le0$. Since $a/B\le1/4$, we have $1\le U\le25/18$, $\varepsilon/B\le U'\le\min(7/18,3\varepsilon/(2B))$, $-1/216\le U''\le0$, and $1\le V\le97/96$, $0\le V'\le\min(1/96,\varepsilon/(8B))$, $-1/576\le V''\le0$. The product rule gives

$$
1\le n\le3/2,\quad 0\le n'\le\min(1/2,2(n(1)-1)),\quad -1/4\le n''\le D.
$$

Here $n'\ge\varepsilon/B$, $n'\le2\varepsilon/B$, and $n''\le n'/24\le D$. Write $c=(1+q)/2-q^2R$, let $s=q-q^2R$, $v=1-q^2R$, and $P=(1-qR)^2(1-q+q^2R)$. The equal-endpoint condition becomes $Rv^2n(v)=Pn(s)$. Left minus right is negative at $R=0$ and at least $1-(5/2)q^2-(1-q+q^2)(1+q/2)>0$ at $R=r$, so $0<R<r\le1$. Also $Rv^2n(v)=Pn(s)\ge(1-q)^3$ yields $R>1/2$.

Let $E_L=R[n(1)-v^2n(v)]$ and $E_R=Pn(s)-[1+q(D-1-2R)]$. Then $0\le E_L\le(4n(1)-2)R^2q^2\le2q^2$. Expand

$$
P=1-q(1+2R)+q^2(3R+R^2)-3q^3R^2+q^4R^3.
$$

By $n''\le D$, we have $n(s)\le1+Dq+Dq^2/2$. Since $P\le1-q/2$, it follows that $E_R\le(3R+R^2)q^2$. Using $n''\ge-1/4$ instead gives $n(s)\ge1+Dq-DRq^2-q^2/8$, hence $E_R/q^2\ge(3/2)R+(1-3q)R^2-5/8>0$. The balanced equation now gives

$$
\begin{aligned}
0&\le r-R\le qr(1+2r-D),\\
R-r-qH/N_1&=r[E_L+E_R+2q(r-R)],\\
\frac{4W}{a\varepsilon^3q^2}-\hat g&=N_0[E_R+2q(r-R)].
\end{aligned}
$$

Using $r\le1$ gives the center bound. The gain error is at most $N_0r(5+5r-2D)q^2\le30q^2$ since $n(1)\ge1+\varepsilon/B$, $B+\varepsilon=4/3$, and $N_0=4/B$. Both constants are sharp uniformly. At the extended boundary $\varepsilon=0$, $N=3$, and successive coefficient matching in the balanced equation gives $R=1-3q+12q^2+O(q^3)$ and $4W/(a\varepsilon^3q^2)=3-9q+30q^2+O(q^3)$ (the latter is the normalized extension). The root equation and coefficients extend continuously to the closed parameter interval, and the derivative of the balanced equation with respect to $R$ is positive at $q=0$. Positive $\varepsilon$ and positive $q$ can therefore approach both error constants arbitrarily closely.

The absolute half-width in the third heat trace is $AL^2a\varepsilon(1-q)/2$. For the linear combination of the first six equally spaced heat traces with coefficients given by $(x-b)^2(1-x)^3$, $x=e^{-hy}$, the guaranteed contrast is $AL^5W$. The first-order approximation gives a lower bound and underestimates this contrast by at most $(15/2)AL^5a\varepsilon^3q^4$. [Chapter 5](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s01)
:::

## A.4 Local Reproduction Environment, Audit Discipline, and Verification Commands {#sec-ou-appa-reproducibility}

Scripts fall into two dependency tiers: purely integer, rational, and combinatorial certificates require only the **Python 3 standard library**, whereas rigorous real/complex ball enclosures (Arb) and exact rational-matrix linear algebra (FLINT `fmpq_mat`) require **`python-flint 0.9.0`**. Selected polyhedral finite-element checks and trial-function fits additionally invoke **`NumPy 2.x`** (with final inequalities independently certified by `python-flint`), octahedral chiral operator matrices use **`SymPy 1.14`**, and `ShellProjection.lean` replays under **Lean `v4.35.0`**.

To guarantee drift-free cross-platform reproduction, every replay run follows five audit rules:

1. **Snapshot or archive parity**: obtain identical scripts and JSON reference tables either from pinned commit `ba0ac9539cdb641744054bf3a0398494f4cba1c8` or from the bundled `ch39-omega-math-replay.zip` archive;
2. **Search separated from certification**: whenever `NumPy` discovers candidate optima or trial vectors, all final inequalities and sign tests are independently enclosed via directed-rounding `python-flint` ball arithmetic rather than trusting raw floats;
3. **Fail-fast assertions**: every certificate embeds explicit `assert` checks that abort immediately with a non-zero exit status if any interval enclosure, inertia count, or exact fraction identity fails;
4. **Explicit axiom printing**: replaying `ShellProjection.lean` prints three `#print axioms` diagnostics confirming zero classical axioms beyond Lean `Init`;
5. **Immutable archival baseline**: commit `ba0ac9539cdb641744054bf3a0398494f4cba1c8` in `the-omega-institute/trureturing-experiments` serves as the immutable baseline for all first-edition `NUM` certificates, tracked separately from `trureturing@dev` frozen declarations.

To check out the pinned snapshot locally and execute representative certificates:

```sh
# 1. Fetch the pinned organization experiment snapshot
git clone https://github.com/the-omega-institute/trureturing-experiments.git
cd trureturing-experiments
git checkout ba0ac9539cdb641744054bf3a0398494f4cba1c8

# 2. Install Python interval and symbolic verification dependencies
python3 -m pip install "python-flint==0.9.0" "numpy>=2,<3" "sympy==1.14.*"

# 3. Run zero-dependency standard-library exact certificates (fail-fast assertions)
cd experiments/ch39-omega-research/replay
python3 ch39-native-hypercharge-filter.py
python3 ch39-heldout-schur-threshold.py
python3 ch39-baryon-triality-operator-floor.py

# 4. Run python-flint (Arb / fmpq_mat) rigorous interval and rational-matrix certificates
python3 ch39-shared-clock-checks.py
python3 ch39-fixed-vacuum-weight-dimension.py
python3 ch39-three-clock-minimal-memory.py

# 5. Replay the standalone Lean 4 integer compression certificate on the squared-radius-17 nine-point shell
lean +leanprover/lean4:v4.35.0 ShellProjection.lean
```

## A.5 Counting Edge Bundles at the Critical Chord Length {#sec-ou-appa-clock-bundle-count}

Use the critical-chord model in §2.1 with $D=724$. Choose vertex phases to preserve as many original edge transports as possible. [Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1)

First absorb the long-edge clock shift $\beta$ at the three inner sites to make all six uneditable long-edge labels zero, then contract those edges to obtain thirteen components. Take zero additional phase at each component as the baseline. This gauge leaves $93$ identically zero labels, $36$ labels of the form $\pm\beta$, and $6$ of the form $\pm\delta$. Between the three main components, a nonzero label can at most tie the zero label's multiplicity, even when angle labels coincide, except when both residual angles are half turns. When $\beta\ne0$, only three of the remaining component pairs can each save one change. Each has its own two-edge path whose labels strictly favor zero on both edges. These paths share no edges. A relative phase that saves one edge costs at least one changed edge on the corresponding path, so the count cannot improve.

At the double half turn, every label is $0$ or $\pi$. If the ten singleton components do not all share a phase, the complete graph of zero labels among them loses at least nine edges. Each of the three pairs of main components has six parallel edges, two labeled $0$ and four labeled $\pi$. The three bundles therefore require at least six changes in total, and each of the nine main-to-singleton bundles with two zero labels and the eighteen with one zero label costs at least one. The total is at least $42$. If the ten singletons agree, take their common phase as zero. A main component with phase $0$, $\pi$, or any other angle costs $10$, $12$, or $22$ changes to the singletons, respectively. Any other angle brings the total to at least $48$. If $r$ of the three main components have phase $\pi$, the total is $30+2r+12-2r(3-r)$, with minimum $40$ at $r=1$.

For the controlled glossary, six-tier epistemic evidence stratification, full visual media map, and live build-generated `trureturing@dev` verification statistics, proceed to [Appendix B](appendix-b.md).
