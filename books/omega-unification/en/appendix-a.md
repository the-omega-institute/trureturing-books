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

### Phase anchors and shared-Higgs certificates at seven zeros {#sec-ou-appa-seven-zero-higgs}

| Audit Axis | Exact Statement or Construction | Quantitative Outcome & Scope | Epistemic Tier |
| :--- | :--- | :--- | :--- |
| Covariant phase anchor, exact CP & Takagi criteria | $u_{q,j}=E_{q,j}e_{x_0}/\sqrt{(E_{q,j})_{x_0x_0}}$ at $x_0=(1,5,29)$; $J=\det[H_u,H_d]/(2i\Delta_u\Delta_d)$; Takagi cubic discriminant | Site-gauge-invariant vertex coordinates; strictly real two-character $c=(1,1,0)/\sqrt{2}$ gives $J<0$ on all $7$ zeros (raw & two-step); two-sector Takagi counterexample $S_0+2S_1$ (`9,3,3`) vs. splitting witness (`disc = 592`) | ARGUED / NUM |
| Seven-zero shared-coefficient quark witnesses & gate hierarchy | Tier A (unbroken shell, multi-character $h$ + quadratic/pole filters + spectral gate $G_n$) vs. Tier B ($2$-/$3$-spoke asymmetric seed) | Two-step quadratic RMS `0.01493` (all $10$ observables $<5.3\%$, $J\in(2.925,3.238)\times 10^{-5}$); raw quadratic RMS `0.02422` ($<9\%$); exact projection zeroes $HH=LH=HL=0$, the mixed-block norm $\lVert Q_LYP_R\rVert_{\mathrm{op}}$ is about $12.316$ for $n=1$, and about $4.412$ and $314.532$ for the quadratic and pole filters at $n=4$. The verified bounds for all three heavy-touching blocks are $4.14\times10^{-5}$ at $n=45$ and $2.394\times10^{-8}$ at $n=64$ | ARGUED / NUM / OPEN |
| Shared-Higgs charged leptons & seesaw PMNS | Exact same raw quark $h$ + shared quartic $Y_e$ + constant neutral-frame sterile $B$ (or exact $B(\gamma)=N^{-1}S_*N^{-T}$) | Charged leptons $<4\%$ vs. pole ratios ($<7.74\%$ vs. $1\,\mathrm{TeV}$ centers); constant $B$ ($M_R$ masses $1.61\times 10^{10}, 8.95\times 10^{11}, 9.38\times 10^{13}\,\mathrm{GeV}$, $\|Y_\nu\|_{\mathrm{op}}\approx 0.231$, bare sterile trace $1.85\times 10^{27}\,\mathrm{GeV}^2$) hits all $7$ independent active neutrino observables $<15\%$ ($J_{\mathrm{PMNS}}\in(-0.03404,-0.03152)$) across all $7$ zeros | ARGUED / NUM / OPEN |

1. **Single-Site Gauge-Covariant Phase Anchor, Exact Signed CP Criterion, and Takagi Splitting Dichotomy (ARGUED / NUM).** On the unbroken $\mathbb{Z}_3$-symmetric shell ($P_q = W_q P W_q^\dagger$), anchoring one simple light eigenline $E_{q,j}$ per character at $x_0 = (1,5,29)$ by

$$
u_{q,j} \;=\; \frac{E_{q,j}e_{x_0}}{\sqrt{(E_{q,j})_{x_0x_0}}}
$$

transforms covariantly as $u'_{q,j} = e^{-iq\alpha_{x_0}}D_q u_{q,j}$ under arbitrary site rephasings $D_q = \operatorname{diag}(e^{iq\alpha_x})$ whenever $(E_{q,j})_{x_0x_0} > 0$ (verified uniformly across all seven zeros, with Higgs anchor minima $(0.24518, 0.37253, 0.38900)$ on the raw cut and $(0.01627, 0.01466, 0.00350)$ on the two-step cut; the pole $(17,17,17)$ cannot anchor characters $1,2$). With $h = \sum_{k=0}^2 c_k u_{3,k}$ ($\sum|c_k|^2 = 1$), $h_f \in \{\bar h, h, h, \bar h\}$ for $(u,d,e,\nu)$, and $q_L = q_R + q_H$, the scalar anchor factors cancel identically in the light vertex coordinates $(Y_f^{\mathrm{light}})_{ab} = (D_L)_{aa} c^f_{\sigma_f(a-b)}\Omega^{(f)}_{ab;\sigma_f(a-b)} (D_R)_{bb}$, making all masses and mixing observables strictly gauge-invariant (with nonvanishing site-local character comparison $v = \mathbf{1}_{\{x_0\}}$ and $|\langle h, Ph\rangle| < 1$ whenever at least two $c_k \ne 0$). For simple ordered squared masses with $\Delta_f = \prod_{i<j}(y_{f,j}^2 - y_{f,i}^2)$ and $H_f = Y_f^{\mathrm{light}}(Y_f^{\mathrm{light}})^\dagger$, the signed Jarlskog invariant satisfies the exact real-polynomial identity

$$
J_{\mathrm{CKM}} \;=\; \frac{\det[H_u, H_d]}{2i\,\Delta_u \Delta_d}.
$$

Already at the strictly real two-character mixture $c = (1,1,0)/\sqrt{2}$ with unit responses, complex shell overlaps produce strictly negative $J_{\mathrm{CKM}}$ across all seven zeros: $J \in [-8.62, -4.54]\times 10^{-3}$ (raw) and $J \in [-5.40, -4.40]\times 10^{-2}$ (two-step), proving that complex Higgs coefficients are not required for CP violation. In the symmetric Majorana sector ($t = \operatorname{tr}(SS^\dagger)$, $s = \tfrac12(t^2 - \operatorname{tr}((SS^\dagger)^2))$, $d = |\det S|^2$), three distinct Takagi masses occur if and only if $t^2 s^2 - 4s^3 - 4t^3 d - 27d^2 + 18tsd > 0$ (plus $d > 0$ for positivity); two characters do not automatically force splitting (with zero-based matrix units, $S_0=E_{00}+E_{12}+E_{21}$ and $S_1=E_{22}+E_{01}+E_{10}$ give squared Takagi masses $9,3,3$ for $S_0+2S_1$), whereas $S = \left(\begin{smallmatrix}2&1&0\\1&0&1\\0&1&0\end{smallmatrix}\right)$ in sectors $0,1$ has squared-mass polynomial $X^3 - 8X^2 + 12X - 4$ (discriminant $592$). Cyclic relabeling of the indices covers the other character pairs. For each pair the discriminant is therefore a nonzero real polynomial on the full space of allowed complex symmetric matrices, so splitting holds on a dense open subset. For fixed response matrices with freely varying complex coefficients, this generic conclusion requires the restricted discriminant to be nonzero as a polynomial.

Switching which quark sector splits between two positive-mass backgrounds imposes a further constraint on the Higgs characters. Fix the light spaces on the unbroken shell and the Yukawa response to each character, and vary the Higgs coefficients. Suppose the backgrounds preserve the same isolated left line and the paired right line in each sector, and both splittings select the same left-plane circle. If the two backgrounds use only two characters between them, a direct calculation shows that both right circles coincide with aligned labels. The two coefficient vectors must be independent, so each paired line is also preserved by both single-character responses. If both responses act with nonzero amplitude on that line, its support closes under the three-cycle. Each response is then a scalar multiple of a unitary, and the two mass bases share the same left-to-right pairing. If one response vanishes on the isolated line, the line lies on a single character axis and the positive doublet occurs only in a pure-character background. Since the sectors share the isolated left line, switching the split sector in this case forces one quark to lose its isolated-line mass in the other pure-character background. [Section 9.2](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv) [Two-character exclusion and three-character construction](https://github.com/the-omega-institute/trureturing-books/issues/3115#issuecomment-7251304614)

When the weights may vary freely within the selection rule, three characters suffice to realize exactly one coincident right circle. Take axis $0$ as the isolated line and put $D=\operatorname{diag}(4,1,1)$. Write $(c_0,c_-,c_+)$ for the coefficients of characters $(0,-1,1)$ and set $b=c_-/\sqrt{3}$ and $c=c_+/\sqrt{5}$. With zero-based matrix units $E_{ij}$, take

$$
Y_d=c_0D+bE_{12}-cE_{21},\qquad
Y_u=\overline{c_0}D+\sigma\left(\tfrac32\overline{c}E_{12}-\tfrac12\overline{b}E_{21}\right),\qquad \sigma=\pm1.
$$

Use the normalized backgrounds $(1,\sqrt{3},\sqrt{5})/3$ and $(1,\sigma\,3\sqrt{3}/2,\sigma\,\sqrt{5}/2)/3$. The first splits only the up sector and the second only the down sector, with the same left squared-mass matrix on the split plane. The projector overlaps $(\kappa_u,\kappa_d)$ of the right labels are $(49/50,1)$ for $\sigma=1$ and $(1/50,0)$ for $\sigma=-1$. The down-sector circles coincide with aligned labels in the first example and reversed labels in the second. The up-sector circles differ in both. This gives the minimum number of characters under the selection rule. Whether the spectral overlaps and filters on the 19-site shell realize these weights remains open.

The left-handed mass bases leave the left-to-right pairing undetermined. Consider one quark sector in two backgrounds whose Yukawa matrices $Y_1,Y_2$ share the same left and right generation spaces and preserve a common isolated line in each space. On the complementary plane, let one matrix have distinct singular values $p,q>0$ and the other have the repeated value $c>0$. Use a left eigenline of the split matrix as a common label and transport it to the right through both polar decompositions, giving rank-one projectors $P_1,P_2$. Changing the pairing on the doublet plane can preserve both left and right squared-mass matrices for each background while changing the overlap $\kappa=\operatorname{tr}(P_1P_2)$. When the right circles coincide, $\kappa=1$ gives aligned labels and $\kappa=0$ gives reversed labels. These impose different weight constraints on the common flavor singlets. [Section 9.2](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv) [Four-phase test for the cubic moment](https://github.com/the-omega-institute/trureturing-books/issues/3115#issuecomment-7251304308)

Suppose the two maps can be combined as $Y(z)=Y_1+zY_2$ in a common frame. At $z=1,i,-1,-i$, take the power sums of the squared-mass spectra and average them with equal weights. Direct expansion gives first and second moments independent of $\kappa$, while the third satisfies

$$
M_3=M_3^{\parallel}-3c^2(p^2-q^2)^2(1-\kappa).
$$

The aligned reference $M_3^{\parallel}$ uses the same singular values. Each aligned axis with singular values $a,b$ contributes $(a^2+b^2)^3+6a^2b^2(a^2+b^2)$, summed over all three axes. The four phases cancel every nonconstant harmonic in the cubic expansion and leave a trace of the two right-line projectors. Together with the original singular values, the full three-dimensional mixed spectra thus recover $\kappa$. The moment gap between aligned and reversed labels shrinks quadratically in the squared-mass gap $|p^2-q^2|$. A dynamical construction would need to show how the shared shell action produces the coherent combination and gives access to its spectrum.

2. **Simultaneous Seven-Zero Multi-Character Quark Witnesses and Heavy–Heavy vs. Mixed-Block Spectral Gates (ARGUED / NUM / OPEN).** Using exact Euler–Maclaurin and Stirling enclosures isolating all seven Odlyzko ordinates to radius $10^{-20}$ inside their $\pm 3\times 10^{-9}$ boxes, a single shared coefficient array on the unbroken shell simultaneously reproduces all six $1\,\mathrm{TeV}$ quark Yukawas, three CKM moduli, and signed $J_{\mathrm{CKM}}$ across all seven benchmark zeros:

| Model (shared across all $7$ zeros) | $7$-Zero RMS (ungated / $n=64$) | Max Rel. Error / Signed $J_{\mathrm{CKM}}$ | Ungated $HH$ Max | $n=4$ ($HH$ / $HL$ Mixed) | $n=64$ ($HH$ / Max Mixed $LH,HL$) |
| :--- | :---: | :--- | ---: | :---: | :---: |
| Tier A raw quadratics ($\lambda<9$) | `0.02422` / `0.02420` | $<8.61\%$; $J\in(2.866, 3.001)\times 10^{-5}$ | `15.031` | `0.0163` / `0.0151` | $6.10\times 10^{-21}$ / $3.82\times 10^{-12}$ |
| Tier A two-step quadratics ($|\lambda(\lambda-c)|<9$) | `0.01493` / `0.01493` | $<5.22\%$; $J\in(2.925, 3.238)\times 10^{-5}$ | `132.26` | `0.00338` / **`4.412`** | $5.02\times 10^{-52}$ / $1.27\times 10^{-10}$ |
| Tier A two-step poles ($r_{a,b,\ell}$) | `0.03884` / `0.03884` | $J\in(2.854, 3.013)\times 10^{-5}$ | `4220.1` | `1.420` / **`314.53`** | $2.11\times 10^{-49}$ / $2.39\times 10^{-8}$ |
| Tier B two / three spokes (neutral pole seed) | `0.5923` / `0.5883` | $|J|\le 4.76\times 10^{-6}$ (neg) / $+4.27\times 10^{-7}$ (pos) | `0.237` / `0.227` | `0.0110` / `0.0079` | $\le 1.23\times 10^{-16}$ / $\le 7.61\times 10^{-10}$ |

Because spectral vertices lie outside the fixed transport dictionary of Sections 8.2 and 8.4.3 ($\ker B \not\subseteq \ker A$ once an exact projector is added), exact projection $Y^{\mathrm{proj}} = P_L Y P_R$ preserves the ungated light RMS while making **all three** heavy-touching blocks ($HH = Q_L Y Q_R$, $LH = P_L Y Q_R$, $HL = Q_L Y P_R$) vanish identically. For finite rational gates $G_n(x) = [1 + (x/9.15)^{2n}]^{-1}$ (raw) and $[1 + (x(x-15)/9)^{2n}]^{-1}$ (two-step), the independent audit exposes a crucial distinction matching Section 8.2.2: although $n=1$ (two-step quadratics, $HH < 0.693$) and $n=4$ (two-step poles, $HH < 1.420$) already push the **heavy–heavy** norm below $\sqrt{4\pi} \simeq 3.545$, their **mixed** block $Q_L Y P_R$ still reaches $12.316$ ($n=1$), $4.412$ ($n=4$ quadratics), and $314.532$ ($n=4$ poles), violating full-vertex perturbativity; by contrast, $n=45$ and $n=64$ suppress all three blocks simultaneously ($\le 4.14\times 10^{-5}$ at $n=45$ and $\le 2.394\times 10^{-8}$ at $n=64$), confining the full-vertex norm to the light block ($\le 0.8763$). On the Chapter 7 raw gap $[8.685, 9.6]$, $n=45$ ($HH < 3.40$, per-gate light change $< 0.92\%$) and a Hoeffding binomial polynomial gate of degree $13{,}400$ ($HH < 3.35$) already certify torus-wide heavy–heavy control, while Tier B asymmetric spoke stress tests confirm that multi-character Higgs condensation dramatically outperforms explicit spoke breaking with a neutral seed.

3. **One Shared Higgs Across Quarks, Charged Leptons, and Seesaw Neutrinos (ARGUED / NUM / OPEN).** Reusing the **exact same raw-band quark Higgs** $h$ and anchor across all seven zeros, a single shared right-handed quartic filter on $Y_e$ (with exact light projectors zeroing all Dirac heavy and mixed blocks) reproduces all three charged-lepton Yukawas within **$3.56\%$** of their pole-mass ratios across all seven zeros (and within $7.74\%$ of the $1\,\mathrm{TeV}$ Table 2 running centers). Taking unit light responses in the projected Dirac neutrino matrix $N = Y_\nu^{\mathrm{light}}$ (two-step neutral cut, $\sigma_{\min}(N) \in (0.00191, 0.00216)$, perturbative $\|Y_\nu\|_{\mathrm{op}} \in (0.23060, 0.23062)$) and one constant invertible symmetric sterile matrix $B = -10^9 v^2 M_R^{-1}$ fixed in the neutral character frames yields physical sterile Takagi masses $(1.6052\times 10^{10},\, 8.9496\times 10^{11},\, 9.3792\times 10^{13})\,\mathrm{GeV}$ ($\kappa_2 \approx 5843$) and bare sterile quartic trace $4\operatorname{Tr}(M_R^\dagger M_R N^\dagger N) \in (1.8473, 1.8480)\times 10^{27}\,\mathrm{GeV}^2$, while keeping all seven independent active neutrino observables ($m_1, \Delta m^2_{21}, \Delta m^2_{31}, s_{12}^2, s_{23}^2, s_{13}^2, J_{\mathrm{PMNS}} \in (-0.03404, -0.03152)$, as well as $m_2, m_3$) within **$14.21\%$** of the NuFit 6.0 benchmarks across all seven zeros. Allowing an explicit connection-dependent sterile response $B(\gamma) = N^{-1} S_* N^{-T}$ (anchored via the nonvanishing character-0 charged-lepton left coordinate $\ge 0.1220$) reproduces the reference active spectrum and PMNS matrix identically on every tested connection. Deriving the multi-character Higgs ray, response coefficients, and sterile texture from the microscopic shell partition function—along with general-filter optimality, transfer to untested zeros, and full Higgs-potential renormalization—remains open (OPEN).

[Return to the chapter](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-multicharacter-covariant-flavor)

### Four-point certificates for near-minimizing cutoff measures {#sec-ou-appa-cutoff-contact}

The four-point certificate also constrains measures whose total variation approaches the infimum. **Hand derivation.** Keep the five moments fixed. Write $\mu_*$ for the closed-interval minimizer, $T_0$ for its total variation, $S$ for the four contact points, and $F_0$ for the dual function. Let $\varepsilon=\|\mu\|_{\mathrm{TV}}-T_0$ and $d(x)=\operatorname{dist}(x,S)$. If the interior contacts have nonzero quadratic curvature and the endpoint gaps grow linearly inward, Taylor expansion near the contacts and strict separation on the rest of the compact interval give $1-|F_0(x)|\ge\kappa d(x)^2$ for some $\kappa>0$. The two measures have the same five moments, so $\int F_0\,d\mu=T_0$ and
$$
\kappa\int d(x)^2\,d|\mu|(x)\le\varepsilon,
\qquad
\int d(x)\,d|\mu|(x)\le\sqrt{(T_0+\varepsilon)\varepsilon/\kappa}.
$$
**Interval calculation.** With zero bare term, no hidden fields, and $c=10^{-122}$, one may take $\kappa=1$ for #11661, $\kappa=59/50$ for #11934, and $\kappa=13/10$ for #12207 throughout $x=Q^2/M_P^2\in[0,1]$. The certificates bound the first derivative near each endpoint and the signed second derivative near each interior contact. On the remaining monotone intervals they bound the dual gap using the endpoints of smaller intervals. Thus at most $\varepsilon/(\kappa r^2)$ of the total variation lies at distance at least $r>0$ from every contact. [Quadratic gap replay for both spectra](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362) [Quadratic gap and stability calculation for the third spectrum](https://github.com/the-omega-institute/trureturing-books/issues/2787#issuecomment-7245496040)

The normalization moment fixes the total signed mass, so the effect of moving weights between contacts can be estimated using differences of the test function at neighboring contacts. Write $s_0<s_1<s_2<s_3$ for the contacts, $v(x)$ for the five moments of a single cutoff, $A=[v(s_j)]_{j=0}^3$, and $R$ for a selection of four moment rows that includes normalization and makes $RA$ invertible. Set $B=(RA)^{-1}R$. The normalization row of $RA\,Bv(x)=Rv(x)$ gives $\sum_j(Bv(x))_j=1$ at every $x$. For a test function with $\|f\|_\infty\le1$ and $\operatorname{Lip}(f)\le1$, reduce $f(x)$ by the interpolant $\sum_j(Bv(x))_j f(s_j)$. The difference vanishes at the contacts, and the integral of the subtracted term is fixed by the five moments. Discrete summation by parts expresses that term as the constant $f(s_0)$ plus the adjacent function differences weighted by the cumulative weights $q_k(x)=\sum_{j=k}^3(Bv(x))_j$. Integrating the derivatives from the nearest contact bounds the bounded-Lipschitz distance by

$$
d_{\mathrm{BL}}(\mu,\mu_*)\le(1+L)\sqrt{(T_0+\varepsilon)\varepsilon/\kappa},
\qquad
L=\sup_{0<x<1}\sum_{k=1}^3(s_k-s_{k-1})|q_k'(x)|.
$$

For each spectrum, use the normalization, logarithmic, quadratic, and pressure rows to form its own left inverse. Arb intervals bound the cumulative weight derivatives throughout the cutoff interval. For #11661, $L<3.6$ and $T_0<316388$. For #11934, $L<3.177$ and $T_0<328913$. For #12207, $L<3.472$ and $T_0<315974$. When $0\le\varepsilon\le1$, the bounded-Lipschitz distances are at most $2600\sqrt{\varepsilon}$, $2210\sqrt{\varepsilon}$, and $2205\sqrt{\varepsilon}$, respectively. [Stability replay for both spectra](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362) [Quadratic gap and stability calculation for the third spectrum](https://github.com/the-omega-institute/trureturing-books/issues/2787#issuecomment-7245496040)

[Return to the chapter](ch11-induced-gravity-and-dark-energy.md#sec-ch11-uv-cliff-gram)

### A.3.1 Flavor weights for a single coincident right circle at dimension eighteen {#sec-ou-appa-ch09-flavor-weights}

Use the fixed Yukawa backgrounds of Section 9.2 with a common left circle and coincident circles in just one right-hand sector. Call that sector $f$, and call the other $a$. The latter generates an independent $SU(2)$. Write $m=n_{e^c}$. The field counts satisfy $0\le m\le3$, $n_Q+n_u+n_d=9$, and $n_Q+2n_u=9+m$, where $n_Q$ counts $Q^\dagger$. The lepton flavor torus requires one antilepton on each flavor line. For a given $m$, assigning field species to the three lines gives the factor $\binom3m$. [Field content and flavor weights in Section 9.2](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

Let $x_1,x_2,x_3$ label anticolor, and let $W,S,T$ be torus variables for weak isospin, undotted spin and dotted spin. For $i\in\{Q,f,a\}$, use $b_i$ for field degree, $z_i$ for plane flavor weight, and $h$ for total occupation of the three old simple lines. At each color $x_j$, the physical one-particle monomials for $Q^\dagger$ are $v=x_jW^{\pm1}T^{\pm1}$ with independent signs. Both right-hand species use $v=x_jS^{\pm1}$. For each $v$ of species $i$, include the exterior-algebra factor

$$
(1+b_i h v)(1+b_i v z_i)(1+b_i v z_i^{-1}).
$$

The three linear factors each account for one fermion slot on one flavor line. Multiply by the lepton factor $\binom3m(W+W^{-1})^{3-m}(T+T^{-1})^{3-m}(S+S^{-1})^m$. Extract the coefficient of $b_Q^{n_Q}b_f^{n_f}b_a^{n_a}h^3$ to obtain a Laurent polynomial $F$ in the remaining variables.

With $\rho=(2,1,0)$, extract the color singlets using the signed sum of coefficients

$$
\sum_{\sigma\in S_3}\operatorname{sgn}(\sigma)
\left[x^{(3,3,3)+\rho-\sigma\rho}\right]F.
$$

The auxiliary $U(3)$ color representation has degree nine, so a trivial restriction to $SU(3)$ can arise only from $\det^3$. Multiplying the character of highest weight $\lambda$ by the Weyl denominator gives an alternating sum with exponents $\sigma(\lambda+\rho)-\rho$. Since $(3,3,3)+\rho$ is strictly decreasing, the extracted coefficient selects $\lambda=(3,3,3)$. For each of $W,S,T,z_a$, subtract the weight-two coefficient from the weight-zero coefficient. Among irreducible $SU(2)$ weight strings, this difference is one for the trivial representation and zero for the others. Finally, let $c_w$ be the coefficient of $z_Q^w z_f^{-w}$. Exchanging the positive and negative flavor axes on both planes gives $c_{-w}=c_w$. The dimension for equal orientations is $c_0+2\sum_{w>0}c_w$. For opposite orientations it is $c_0$.

To compute the entries, initialize the coefficient table by $A_0(0)=1$ and zero elsewhere. For each linear slot factor $1+y^\nu$, use the previous table to set $A_{k+1}(\alpha)=A_k(\alpha)+A_k(\alpha-\nu)$. Use binomial convolution for the three powers in the lepton factor, with zero outside the coefficient table. Apply the alternating color sum, the four weight differences and the coefficient extraction in $z_Q,z_f$ to obtain the table below. A second calculation combines the two plane slots of $a$ as $1+b_avX+b_a^2v^2$ with $X=z_a+z_a^{-1}$. The normalized Haar moments in §11.2 of *OMEGA Mathematics* use $X=2w_0$, where $w_0$ is the real coordinate of a unit quaternion. The odd moments vanish and the mean of $X^{2k}$ is $\binom{2k}{k}/(k+1)$. This equals $[z_a^0]X^{2k}-[z_a^2]X^{2k}$. The exterior-algebra count and its projections are derived here. The rational moment recurrence is a frozen result in *OMEGA Mathematics*.

Each entry lists $c_0,c_1,\ldots$ in order. Higher weights beyond the listed entries are zero. For an occupation check at $(1,4,4,0)$, place $(1,1,4)$ antiquarks on the old left plane, the old coincident right plane and the other old right plane, respectively. Marking plane degree for each species in the same recurrence gives $c_1=c_{-1}=32$ and $c_0=0$.

| $(n_Q,n_u,n_d,m)$ | Up-type coincidence | Down-type coincidence |
| --- | --- | --- |
| $(9,0,0,0)$ | 3486 | 3486 |
| $(7,1,1,0)$ | 2076, 3108 | 2076, 3108 |
| $(5,2,2,0)$ | 4414, 2747, 1048 | 4414, 2747, 1048 |
| $(3,3,3,0)$ | 2625, 1538, 650, 30 | 2625, 1538, 650, 30 |
| $(1,4,4,0)$ | 252, 324 | 252, 324 |
| $(8,1,0,1)$ | 3132, 3132 | 3132 |
| $(6,2,1,1)$ | 6882, 4122, 2061 | 3786, 4122 |
| $(4,3,2,1)$ | 6249, 4581, 1635, 237 | 5610, 3936, 1215 |
| $(2,4,3,1)$ | 2502, 1752, 546 | 2136, 1164, 438 |
| $(0,5,4,1)$ | 408 | 339 |
| $(7,2,0,2)$ | 2760, 2070, 690 | 1725 |
| $(5,3,1,2)$ | 3945, 2628, 1299, 231 | 1971, 2202 |
| $(3,4,2,2)$ | 2787, 2058, 744, 96 | 2130, 1164, 438 |
| $(1,5,3,2)$ | 657, 738 | 450, 444 |
| $(6,3,0,3)$ | 685, 436, 218, 25 | 358 |
| $(4,4,1,3)$ | 604, 588, 196, 62 | 252, 322 |
| $(2,5,2,3)$ | 481, 296, 119 | 294, 150, 39 |
| $(0,6,3,3)$ | 378 | 250 |

### Lower bound on the cost of four preselected bubble readings {#sec-ou-appa-bubble-four-point}

Use the two-layer bubble readout from Section 6.1. At each witness mass $a$, put $q=z(1-z)$. The columns $L,M,H$ have the form $K(P)=\int_0^1\log(m+kz+Pq)\,dz$, with $(m,k)=(a,0),(a,2-2a),(2-a,0)$, respectively. The shared offset absorbs the momentum-independent kernel constants. The normalized cofactor weights $w$ annihilate $1,L,M$, have signs $s=(-1,1,-1,1)$, and satisfy $\|w\|_1=w\cdot s=1$. Thus the equal-amplitude interpolation equations $E=H-c_0-c_1L-c_2M=sd$ give $d=wH$. The ratio $M'/L'$ increases strictly, so the nuisance columns are invertible at three distinct points. The derivative of any such residual has at most two distinct positive zeros. Consequently $wH$ is nonzero and has the sign of the positive reference amplitude in the table throughout the ordered domain. With at most three distinct samples the nuisance columns can interpolate the heavy column, and the heavy squared modulus is unidentifiable. [Spectral comparison and zero bound](https://github.com/the-omega-institute/trureturing-books/issues/2649#issuecomment-7244637549)

The sharp amplification at four nodes is $1/d$. The estimate $wY/d$ attains the upper bound. Small perturbations on either side of a strictly positive vector of squared moduli along the residual direction can yield identical responses with admissible pointwise error, which gives the matching lower bound. The mean-value theorem gives slopes of signs positive, negative, positive between consecutive nodes, exhausting the two derivative zeros. Moving the two outside nodes to the window endpoints can only increase their signed residuals. Averaging the same residual with the new alternating weights shows that the new amplitude is at least the old one. This move applies at both witness masses. [Readout model in Section 6.1](ch06-higgs-portals-and-electroweak-scale.md#sec-ou-ch06-s01)

| $a$ | First reference node $u_B$ | Second reference node $v_B$ |
| ---: | ---: | ---: |
| $0.001$ | $1.355549$ | $2.33667$ |
| $0.99$ | $1.419312$ | $2.411461$ |

Write $E$ and $D$ for the residual and amplitude of the reference layout $(1,u_B,v_B,3)$ and set $t=D/(1+99/20000)$. Define $x=(L(P)-L(1))/(L(3)-L(1))$ and $W=M(1)+x[M(3)-M(1)]-M(P)$. The strict convexity of $M$ as a function of $L$ gives $W>0$ for $1<P<3$. Adjust the endpoint values from $\pm D$ to $\pm t$ using $E_t=E+(t-D)(2x-1)$. Every heavy-column residual with endpoint values $-t,t$ has the form $E_t+kW$, since fixing those values leaves one fitting degree of freedom. Set $N^+=E_t-t$, $N^-=-E_t-t$, $U=N^+/W$, and $V=N^-/W$. At the actual amplitude $d$ of $(1,u,v,3)$, replacing $t$ by $d$ lets the same $k$ attain the prescribed values at both interior nodes, so $U_d(u)+V_d(v)=0$. This sum has slope $-2[(1-x(u))/W(u)+x(v)/W(v)]<0$ as a function of the threshold. Thus $d\ge t$ is equivalent to $U(u)+V(v)\ge0$. A layout that meets the tolerance $99/20000$ at both masses must satisfy both inequalities because each mass's optimal amplitude is at least its own $D$.

Every upper level set of $U$ is an interval. For level $b$, let $J=E_t-bW$. Then $U(P)\ge b$ is equivalent to $J(P)\ge t$, with $J(1)=-t$ and $J(3)=t$. If three increasing interior points lie inside, outside, and inside the level set, the mean-value theorem gives slopes of signs positive, negative, positive in the three successive gaps starting from the left endpoint. This forces two derivative zeros. From the last interior point to the right endpoint, Rolle's theorem gives another zero if the values coincide. Otherwise a negative slope in that gap forces a third zero. Reflect $P\mapsto4-P$ and use $-E_t-bW$ for the same property of $V$. If both ends of a closed subinterval have values strictly below a common interior test value, every value outside the subinterval is bounded by the value at its nearer end. A larger outside value would violate the interval property of an upper level set.

Use $[1.2,1.55]$ for $U$ and $[2.1,2.65]$ for $V$, testing the corresponding reference nodes $u_B,v_B$ at each mass. Subscripts $1,2$ denote the table rows. The interval computation gives $U_1+30U_2<-32/10^6$ and $V_1+30V_2<31/10^6$ throughout $1<P<3$. Their sum is negative, which rules out meeting the two mass tolerances simultaneously. Thus each fixed four-point layout incurs a relative cost strictly above $99/20000$ at one or both witness masses. The infimum over layouts of the full-window worst cost is at least $99/20000$.

**Rational interval replay.** Apply Cramer's rule at the reference nodes with matrix columns $(1,L,M,s)$. Set $B=\sqrt{(P+k)^2+4Pm}$, $\xi=2m/(P+k+B)$, and $\zeta=\xi+k/P$. The log argument factors as $P(z+\xi)(1+\zeta-z)$, so the kernel is $\log P+I(\xi)+I(\zeta)$ with $I(y)=(1+y)\log(1+y)-y\log y-1$. Treat all inputs as exact rationals. Round interval arithmetic and square roots outward to the $10^{-42}$ grid. For a logarithm use monotonicity at the input endpoints, then scale each by a power of two to $y\in[1,2]$. With $z=(y-1)/(y+1)$, sum $2\sum_{j=0}^{47}z^{2j+1}/(2j+1)$ and add the remainder interval $[0,2/(97\cdot3^{97}(1-1/9))]$. Apply the same formula to $\log 2$.

Check that the two boundary values are below the corresponding interior test at each mass, and check $L(3)-L(1)>1/5$, $0<M(3)-M(1)<L(3)-L(1)$, $0<D<10^{-3}$, and $1+|c_1|+|c_2|<4$ for each row. On each of the two closed intervals, form the numerator
$$
G=N_1 W_2+30N_2 W_1-b W_1W_2,
$$
using $N=N^+$ and $b=-32/10^6$ for the first interval, and $N=N^-$ and $b=31/10^6$ for the second. Form the products at the coefficient level before enclosing the sign. For a panel of center $p$ and half-width $h$, set the momentum variable to $p+X$ and truncate at $X^7$. Multiply by Cauchy convolution. For division solve the product identity coefficient by coefficient, for a square root use the squared identity, and for the positive-order log coefficients integrate the quotient of the derivative jet and the original jet.

On the complex disk $|P-p|\le p/2$, each kernel's difference from its value at $P=1$ has magnitude below $\log3+1<3$. Integrate the derivative along the real segment from $1$ to $p$ and then along the straight segment to $P$, using $\Re(m+kz+Pq)\ge(\Re P)q$. Hence $|x|<15$, $|W|<6$, and $|N^\pm|<15$, giving $|G|<4000$. Evaluate the polynomial by interval Horner on $X\in[-h,h]$ and add the upper bound from the Cauchy tail $4000(2h/p)^8/(1-2h/p)$. Accept a closed panel if the resulting upper endpoint is negative. Otherwise bisect and repeat. The two checks accept 22 and 20 closed panels, with largest upper endpoints times $10^{42}$ equal to $-1367661072824568946678206024891$ and $-1221963436527227817140390235702$, respectively. Composite Simpson integration in the original Feynman parameter gives combined values of about $-3.41555\times10^{-5}$ and $2.85725\times10^{-5}$ at $P=1.3878$ and $2.3744$, respectively. The rational enclosure supplies the whole-window claim.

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

### A.4.1 Closed Mass Windows and Twist Checks for the Rough Wilson Kernel {#sec-ou-appa-rough-bloch-replay}

The A, B, and C reference fields in §7.3.1 are the entries of `fields` in the pinned script. The function `field` constructs the four basic links. The table gives each representation-specific closed mass window and its full-box index with periodic boundary conditions. Each mass rectangle pairs windows for the two representations of the same reference field. The two indices give the corresponding weighted center charge.

| Reference field | Conjugate fundamental $\bar{\mathbf{5}}$ | Exterior square $\mathbf{10}$ |
| :--- | :--- | :--- |
| A | $[3.4540,3.5000]$ gives $0$ | $[3.4540,3.4740]$ gives $-1$, $[3.4745,3.4818]$ gives $-2$, $[3.4823,3.5000]$ gives $-3$ |
| B | $[3.4540,3.4700]$ gives $1$ | $[3.4740,3.4745]$ gives $10$, $[3.4818,3.4823]$ gives $11$ |
| C | $[3.4700,3.5000]$ gives $5$ | $[3.4740,3.4823]$ gives $3$ |

Save the code below as `ch07-closed-box-replay.py` alongside the two pinned source files and run it with Python 3 and `python-flint 0.8.0`. It uses `fields`, `stencil`, and `positive_roots` to count roots at two cuts in each fiber. The magnitude of a cut is half the width of the mass subinterval plus the link perturbation budget, so a successful test covers the entire closed subinterval. The program also checks the finer-grid witness for A in the conjugate fundamental and the two full-box endpoints at the central mass. [`ch39-uniform-center-obstruction.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-uniform-center-obstruction.py) · [`ch39-rough-overlap-index.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py)

```python
from itertools import product
from pathlib import Path
from runpy import run_path

from flint import acb, arb, arb_poly, ctx

model = run_path(str(Path(__file__).with_name("ch39-uniform-center-obstruction.py")))
base = model["base"]
ctx.prec = 320
model["check_cover"]()
m0 = arb(139) / 40
coordinates = list(product(range(0, 10, 2), repeat=4))
phase = [acb(0, arb.pi() * k / 5).exp() for k in range(10)]


def fiber(values):
    zero, forward = base["stencil"](values)
    phased = [[coefficient * z for z in phase] for coefficient in forward]

    def at(momentum):
        powers = (*momentum, -sum(momentum) % 10)
        terms = [row[k] for row, k in zip(phased, powers)]
        hopping = sum(terms[1:], terms[0])
        return zero + hopping + base["adjoint"](hopping)

    return at, zero * (arb(40) / 61)


def index_with_gap(matrix, cut):
    polynomial = arb_poly([c.real for c in matrix.charpoly().coeffs()])
    try:
        above = base["positive_roots"](polynomial, cut)
        below = base["positive_roots"](polynomial, -cut)
    except AssertionError:
        return None
    if above == below:
        return matrix.nrows() // 2 - above
    return None


def cover(matrix, chirality, low, high, gap, depth=0):
    middle = (low + high) / 2
    index = index_with_gap(matrix - chirality * (middle - m0),
                           gap + (high - low) / 2)
    if index is not None:
        return index
    assert depth < 30, (low, high, gap)
    left = cover(matrix, chirality, low, middle, gap, depth + 1)
    assert left == cover(matrix, chirality, middle, high, gap, depth + 1)
    return left


for name, (rows, exponents, fundamental, exterior) in model["fields"].items():
    transport = base["field"](rows, exponents)
    for represent, windows, factor in (
        (lambda u: u.conjugate(), fundamental, 8),
        (base["wedge"], exterior, 16),
    ):
        at, chirality = fiber([represent(u) for u in transport])
        matrices = [at(momentum) for momentum in coordinates]
        for low, high, expected in windows:
            lo, hi = arb(low) / 10000, arb(high) / 10000
            indices = [cover(h, chirality, lo, hi, arb(factor) / 2**20) for h in matrices]
            assert sum(indices) == expected
            if name == "A" and factor == 8:
                assert set(indices) == {0}
                assert cover(at((0, 2, 9, 2)), chirality, lo, hi, arb(0)) == -1
            print(name, factor, low, high, expected, flush=True)
        if name == "A" and factor == 8:
            for shift, denominator, expected in ((0, 250, 0), (1, 200, -1)):
                indices = [index_with_gap(at((p[0] + shift, *p[1:])), arb(1) / denominator)
                           for p in coordinates]
                assert all(index is not None for index in indices)
                assert sum(indices) == expected
                print("twist", shift, denominator, expected, flush=True)
```

## A.5 Counting Edge Bundles at the Critical Chord Length {#sec-ou-appa-clock-bundle-count}

Use the critical-chord model in §2.1 with $D=724$. Choose vertex phases to preserve as many original edge transports as possible. [Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1)

First absorb the long-edge clock shift $\beta$ at the three inner sites to make all six uneditable long-edge labels zero, then contract those edges to obtain thirteen components. Take zero additional phase at each component as the baseline. This gauge leaves $93$ identically zero labels, $36$ labels of the form $\pm\beta$, and $6$ of the form $\pm\delta$. Between the three main components, a nonzero label can at most tie the zero label's multiplicity, even when angle labels coincide, except when both residual angles are half turns. When $\beta\ne0$, only three of the remaining component pairs can each save one change. Each has its own two-edge path whose labels strictly favor zero on both edges. These paths share no edges. A relative phase that saves one edge costs at least one changed edge on the corresponding path, so the count cannot improve.

At the double half turn, every label is $0$ or $\pi$. If the ten singleton components do not all share a phase, the complete graph of zero labels among them loses at least nine edges. Each of the three pairs of main components has six parallel edges, two labeled $0$ and four labeled $\pi$. The three bundles therefore require at least six changes in total, and each of the nine main-to-singleton bundles with two zero labels and the eighteen with one zero label costs at least one. The total is at least $42$. If the ten singletons agree, take their common phase as zero. A main component with phase $0$, $\pi$, or any other angle costs $10$, $12$, or $22$ changes to the singletons, respectively. Any other angle brings the total to at least $48$. If $r$ of the three main components have phase $\pi$, the total is $30+2r+12-2r(3-r)$, with minimum $40$ at $r=1$.

For the controlled glossary, six-tier epistemic evidence stratification, full visual media map, and live build-generated `trureturing@dev` verification statistics, proceed to [Appendix B](appendix-b.md).

## A.6 Four checks on the dynamical flavor witnesses {#sec-ou-appa-dynamical-flavor-checks}

Stress-testing the multi-character flavor witnesses of Section 8.4.5 against dynamical Higgs condensation, out-of-sample zeros, tree-level Strong CP, and minimal full-vertex perturbativity establishes four sharp boundaries (tracking issue `#2705`):

1. **Exact Global $\mathbb{Z}_3$-Breaking Spectral Quartic vs. Four-Operator Saddle/Rank Obstruction (ARGUED / NUM / OPEN).** On the three-character light Higgs subspace, site-gauge and $\mathbb{Z}_3$ invariance span a $12$-real-dimensional bidegree-$(2, 2)$ quartic space (note that covariant edge differences use $u_{xy}^3$; the opposite link orientation violates site-gauge invariance, shifting a two-site fourth power from $0$ to $16$). Writing $c = U^\dagger h$, $t = \|h\|^2$, $P_{\mathrm{L}} = UU^\dagger$, $\ell = \sum_k \lambda_{3,k}|v_k|^2$, $E = h^\dagger(L_3 - \ell I)h$, and $z_k = c_k/v_k$ for any prescribed three-character unit target $v$ ($v_0 v_1 v_2 \ne 0$), the homogeneous site-gauge- and $\mathbb{Z}_3$-invariant link-dependent spectral quartic

   $$
   Q(h) \;=\; t^2 - tE + E^2 + t\|(I - P_{\mathrm{L}})h\|^2 + \sum_{k=0}^2 \bigl(|c_k|^2 - |v_k|^2 t\bigr)^2 + |z_0^2 - z_1 z_2|^2 + |z_1^2 - z_0 z_2|^2
   $$

   with $\mu = \ell + 2$ satisfies $Q(h) + h^\dagger(L_3 - \mu I)h + 1 \ge 0$ globally on $\mathbb{C}^{19}$ and vanishes **precisely** on the three cyclic phase orbits $e^{i\beta} P^j U v$ ($j = 0, 1, 2$), giving one gauge zero and **all $37$ transverse real Hessian eigenvalues strictly positive** ($2I_{32}$ on the heavy block plus $5$ strictly positive light eigenvalues) and $J_{\mathrm{CKM}} > 2.8\times 10^{-5}$ across all $21$ fitted Tier A rays. Conversely, restricting to the four-operator local quartic family ($Q_{\mathrm{site}}$, covariant $Q_{\mathrm{edge}}$, $Q_{\mathrm{bond}}$, and either $Q_{\mathrm{Lap}}$ variant; full-shell coercivity holds for $\alpha_1 > 144\alpha_2^- + 9\alpha_3^- + C\alpha_4^-$ with $C = 36^2$ or $36^4$), directed $5\times 5$ stationarity minors ($> 4.299\times 10^{-6}$ in all $42$ instances) **exclude every one of the $21$ exact fitted rays** as full-shell stationary points, and even in the three-dimensional light projection the unique stationary solution is always a **saddle** (minimum second variation $\le -7.365$ in angular-plus-radial coordinates). Nevertheless (`PROVED / CERT`, `#3226`), with the directed coordinate cycle $P(x_1, x_2, x_3) = (x_2, x_3, x_1)$ (matching Chapter 8) and the squared Laplacian density $Q_{\mathrm{Lap}} = \sum_i |(L_3 h)_i|^4$ (note that $(h^\dagger L_3 h)^2$ is phase-independent on independent triples), the explicit rational parameter point $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 0, 3, -10^{-500}, 10^{1000})$ at the numbered `#11661` background has **exact three cyclically related global minimum common-phase orbits**: each strictly breaks $\mathbb{Z}_3$, carries $37$ positive transverse real Hessian eigenvalues, and yields $J_{\mathrm{CKM}} \in (9.42094,\, 9.42095)\times 10^{-9}$ under the frozen unit-ray $G_3$ readout; separately, $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 1, 0, 0, 10000)$ ($\alpha_4 = 0$, valid for both $Q_{\mathrm{Lap}}$ variants) forces global $\mathbb{Z}_3$ breaking in the raw light subspace. At `#11661`, the coercive point $(1, 0.0004, 25, 0.000001722580783, 1000000)$ in the same four-operator family has a strict full-shell local minimum modulo common phase with $37$ positive transverse Hessian directions and $J_{\mathrm{CKM}} \in (3.07999,\, 3.08002)\times 10^{-5}$ under the frozen $G_3$ unit-ray readout (`CERT`, `#3315`); its ten-observable RMS lies in $(0.99611170,\, 0.99611175)$ (and a finite-scale witness at $(1, 0.0004, 15, 0.00004, 120)$ similarly gives a broken strict local minimum with $J_{\mathrm{CKM}} \in (8.70073,\, 8.70075)\times 10^{-6}$). The full phase diagram, simultaneous physical fit, and common microscopic tensor remain `OPEN`.
2. **Blind Out-of-Sample Transfer on Flagship `#2,306,888,100,085` vs. $24\times 24$ Clock-Torus Localization (ARGUED / NUM / OPEN).** Freezing the exact Section 8.4.5 coefficients with zero refitting and testing across $13$ unseen numbered zeros (including `#8359`, `#11366`, `#11431`, `#11870`, `#50000`, `#100000`, and flagship `#2,306,888,100,085`, independently Hardy-$Z$ sign-checked at both source endpoints) shows that all three quark witnesses pass blind at **both `#8359` and the flagship `#2,306,888,100,085`**:

   | Blind Zero | Raw Quad (RMS / Max Rel.) | Two-Step Quad (RMS / Max Rel.) | Two-Step Pole (RMS / Max Rel.) | Shared-Higgs Leptons & Active PMNS |
   | :--- | :---: | :---: | :---: | :--- |
   | **`#8359`** | `0.0246` / `6.13%` | `0.0162` / `4.90%` | `0.0352` / `9.52%` | Charged $<2.97\%$; active $<13.37\%$ |
   | **`#2,306,888,100,085`** | **`0.0137` / `4.13%`** | **`0.0117` / `3.72%`** | **`0.0282` / `7.00%`** | Active $<11.59\%$; $y_e$ `5.24%` low |
   | `#11366` / `#11431` | `1.3098` / `1.2713` RMS | Undefined (lost $(1,1,1)$) | Undefined (lost $(1,1,1)$) | Defined (`y_e` off at `#11366`) |

   Across a $24\times 24$ ($576$-point) clock torus grid, raw quadratics remain defined everywhere (`576/576`, `3/576` passing `RMS < 0.05` and `<10%`, including $(0, \pi/12)$ outside the Chapter 13 angular corridors with separation $\pi/12 > 0.256255$, while an open neighborhood of $(11\pi/6, \pi/2)$ fails with `RMS ≈ 0.6097` and $J \approx -7.318\times 10^{-6}$), whereas the two-step cut loses the required $(1,1,1)$ character multiplicities on `555/576` grid points (`21/576` defined), confirming sharp torus localization (analytic clock drift controlled by $\partial E = -R(\partial C_q)E - E(\partial C_q)R$ with $\|\partial C_q\| \le |q|\sqrt{2}$). For the separately frozen $G_3$ refit on the hard-star torus, three disjoint rectangles and a necessary top-mass test give accepted-area brackets $(0.0075,\, 11.246986)\,\mathrm{rad}^2$ for RMS $< 0.05$ and maximum relative error $< 0.10$, and $(0.002352,\, 2.024650)\,\mathrm{rad}^2$ when both thresholds are $0.017$ (`CERT`, `#3315`). Both predicates use signed $J$; divide by $4\pi^2$ for probability Haar measure (sharp areas remain `OPEN`).
3. **Site-Gauge-Invariant Light Strong-CP Diagnostic and Algebraic Zero-Phase Compatibility (ARGUED / NUM / OPEN).** Because $(q_L - q_R)_u + (q_L - q_R)_d = (1 - 4) + (1 - (-2)) = 0$, the product $\det Y_u^{\mathrm{light}} \det Y_d^{\mathrm{light}}$ is strictly site-gauge invariant (and its phase is unchanged by any positive finite spectral gate $G_n$). Across all $21$ frozen Tier A instances, however, the principal light phase $\arg(\det Y_u^{\mathrm{light}}\det Y_d^{\mathrm{light}})$ is **$O(1)$ nonzero** (near $\pm\pi$ raw, near $-2.58\,\mathrm{rad}$ two-step quadratic, and near $+1.0\,\mathrm{rad}$ two-step poles), with the zero-phase locus having measure zero in Higgs coordinate space. Algebraically, exact zero light determinant phase is compatible with all seven-zero masses, CKM moduli, and signed $J$ either via the covariant character-$0$ right unitary $1 + (\bar d/|d| - 1)E_{-2,0}$ on $Y_d$ (fixing an additional Yukawa phase at fixed bare angle) or by replacing the complex down block per background with a single Nelson–Barr heavy pair (using Section 8.4.3's exact universal formula, $\rho \in [0.956, 0.985]$). Deriving a common microscopic CP-conserving action and full colored threshold calculation remains open (OPEN).
4. **Exact Minimal Full-Vertex Gate Exponents $n_{\min}^{\mathrm{full}} = (16, 5, 17)$ and Degree-Six Joint Refit (ARGUED / NUM / OPEN).** Requiring simultaneously seven-zero `RMS < 0.05` and full $19\times 19$ vertex norm $\|Y_f\|_{\mathrm{op}} < \sqrt{4\pi}$ (which automatically bounds $HH, LH, HL$) on the frozen Tier A coefficients fixes the exact minimal rational gate exponents at **$n_{\min}^{\mathrm{full}} = 16$** (raw quadratics; $n = 15$ fails RMS at `0.05750`), **$5$** (two-step quadratics; $n = 4$ fails full norm at `4.494`), and **$17$** (two-step poles; $n = 16$ fails full norm at `3.705`). In light–heavy blocks $Y = \left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)$, the exact positive-sum bare heavy-trace diagnostic $3(\operatorname{Tr}[(Y^\dagger Y)^2] - \operatorname{Tr}[(A^\dagger A)^2]) = 3(2\|AC^\dagger\|_F^2 + \|C^\dagger C\|_F^2 + 2\|A^\dagger B + C^\dagger D\|_F^2 + \|B^\dagger B + D^\dagger D\|_F^2)$ still reaches coefficients `245.66` (two-step quad, $n = 5$) and `131.02` (two-step pole, $n = 17$) before collapsing to $\le 7.09\times 10^{-9}$ at $n = 45$ and $\le 2.38\times 10^{-15}$ at $n = 64$ (note that these minimal exponents enforce RMS and perturbativity only, not a full one-loop effective potential matching). Finally, **jointly refitting** the raw quadratic numerators and Higgs ray directly with the low-degree gate $G_3$ (denominator degree $6$, numerator degree $2$) yields an explicit seven-zero witness attaining **RMS `0.008133`**, **all $10$ observables within `2.551%`** ($J \in [3.0047, 3.1549]\times 10^{-5}$), full $19\times 19$ operator norm **`< 0.878445`** on the seven-zero finite background (`NUM`: `5/576` passing on the clock grid; sampled max `0.8791`), and exact rational Sturm-certified global continuum torus bounds $\|Y_u\|_{\mathrm{op}} < 54.471$, $\|Y_d\|_{\mathrm{op}} < 0.61439$. A depth-$16$ adaptive dyadic cover with zero unresolved cells gives hard-star continuum norm bounds $(0.87909627,\, 0.87952)$ for up and $(0.01935854,\, 0.0193675)$ for down (`CERT`, `#3315`). The brackets extend to $(0.87908127,\, 0.879535)$ and $(0.01935829,\, 0.01936775)$ uniformly for $0 \le \delta \le 4.48\times 10^{-9}$, and for the whole cap every maximizer lies within wrapped coordinate distance $0.075$ of $(0, 0)$ for up or $(4.895794,\, 1.394839)$ for down (exact maximizing phases remain `OPEN`).

## A.7 Five-charge overlap bounds for shared transport trees {#sec-ou-appa-shared-tree-overlap}

How much overlap can one three-dimensional readout guarantee when all five charges use the same tree, but the tree can change? At the positive zero numbered $2\,306\,888\,100\,085$, root the shell’s spanning trees at the pole $p=14$. Let $P_q$ project onto the modes with two-step mass below $9$, and let $J_q(T)$ be diagonal with the charge-$q$ phases transported from the pole along $T$. For a rank-three orthogonal projection $F$ in the pole frame, the reading is $\operatorname{tr}(FJ_q(T)^*P_qJ_q(T))$. Under site rephasing by a diagonal matrix $D$, path factors telescope to $J'_q=D^qJ_qD_{pp}^{-q}$. Since $P'_q=D^qP_qD^{-q}$, the phases cancel in $J_q^*P_qJ_q$. Let $V_d$ be the maximum over $F$ of the minimum reading over the five charges and all trees of height at most $d$.

For charge $-3$, the replay checks a family of trees of height at most three with ten fixed-path sites and nine leaves. Each leaf can take one of three phases $1,u,v$. The positive weights $\operatorname{Im}(\bar u v),-\operatorname{Im}v,\operatorname{Im}u$ give mean phase zero after normalization, since $\operatorname{Im}(\bar u v)-u\operatorname{Im}v+v\operatorname{Im}u=0$. With independent choices at the leaves, $\mathbb E[\bar z_i z_j]=\overline{\mathbb E[z_i]}\,\mathbb E[z_j]=0$ for distinct leaves. Entries between leaves and fixed-path sites also vanish on averaging. The fixed-path block is positive semidefinite with trace below $0.004403$. The diagonals at $(11,12,18)$ exceed $0.39719$, while the other leaf diagonals lie below $0.301$. The worst reading is at most the average. In the average matrix’s eigenbasis, each unit of projection weight outside its top three directions lowers the reading from their eigenvalue sum by at least the gap between the third and fourth eigenvalues. Equality therefore requires the projection onto those three sites. Its reading is independent of the tree, and the charge-by-charge intervals put $-3$ lowest, so it attains the bound.

For trees of height at most two, replace $e_{11}$ in that projection by $(e_{11}+t e_p)/\sqrt{1+t^2}$ with $t=1/3000$. If $z$ is the charge-$q$ phase at site $11$, the reading changes by
$$
\frac{2t\operatorname{Re}(\bar z(P_q)_{11,p})+t^2((P_q)_{p,p}-(P_q)_{11,11})}{1+t^2}.
$$
Only the direct path and thirteen two-edge paths to that site enter the calculation. The interval checks over those paths and all five charges give
$$
1.19159305727<V_d<1.19159305728<1.19159310210<V_2\qquad(d\ge3).
$$
Applying the bound to a physical readout requires a mechanism that determines which transport paths it can use. [Tree phase checks and interval spectral replay](https://github.com/the-omega-institute/trureturing-books/issues/3321#issuecomment-7250901477)
