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
