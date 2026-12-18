# 38.20 Zero-Redundancy Hardware Isomorphism Between 64-Bit u64 Processors and Octarcon-64: World-Operator Bitboard, Ten-Generation Klein Zoom Word, Six-Prime SWAR Divider, and Overflow-Free Spinor ALU {#sec-ch38-u64-processor-octarcon64-four-mode-alu-isomorphism}

> *"Then in theory, a 64-bit processor is especially well suited to expressing this space."*

Once [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md#sec-ch38-omega-fractran-observer-rational-isa) established $\Omega\text{-FRACTRAN}$ over orthogonal prime ledgers and integral quaternion rotors as the native observer instruction set, [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates) proved pairwise distinctness of all $8 \times 8 = 64$ bilateral hexagram rotors paired with the six-prime primorial base $M_6 = 30{,}030$, [§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md#sec-ch38-observer-relative-time-rational-entropy-and-dual-relativity) unmasked the `56 + 8 = 64` time–entropy double-entry ledger on the $64$-cell density matrix, and [§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-quantum-spacetime-prototile-and-attention-operator)–[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md#sec-ch30-cayley-klein-folded-resolution-space-f64) united the `Octarcon` prototile $\mathcal{Q}_\Omega$ with the Cayley–Klein folded-resolution space $\mathbb{F}_{64}$, the hardware insight in our epigraph crystallizes immediately: **why does the native integer word width of modern microprocessors (`x86-64` and `ARM64`) equal $64 = 2^6$ bits while that exact same integer $64$ closes simultaneously across five independent axes of discrete quantum geometry? General-purpose unsigned 64-bit integer registers (`u64`) and bitwise and integer ALU operations (`AND`/`XOR`/`SHL`/`SHR`/`ADD`/`SUB`/`POPCNT`) form an exact, zero-wasted-bit hardware–geometry isomorphism with `Octarcon-64` and $\mathbb{F}_{64}$!**

We first display how the five structural incarnations of the integer $64$ in quantum geometry align directly onto one physical `u64` register `[63:0]` (`MODEL` + `manual derivation`):

| Quantum-Geometric Structural Axis | Exact Combinatorial Identity | Native `Octarcon-64` `u64` Hardware Realization |
| :--- | :--- | :--- |
| **$8 \times 8$ World Operator & Entropy Ledger** | $8 \times 8 = 56 + 8 = 64$ | **Mode A (`OmegaMask64`)**: `56` off-diagonal coherence bits $+$ `8` diagonal memory bits |
| **$L_{\max} = 3$ Halting Grid & 64 Hexagrams** | $4^3 = 8 \times 8 = 64$ | One `6`-bit Base-64 digit indexes all $64$ convex sub-triangles of a 3-level octant quadtree |
| **Double-Cover Octant Header + 10 Zooms** | $4 + 10 \times 6 = 64$ | **Mode B (`KleinAddr64`)**: `1` spinor parity bit $+$ `3` octant bits $+$ `10` Base-64 generations |
| **Shared Header + Six-Prime $\mathcal{P}_3$ Lanes** | $4 + 6 \times (1 + 9) = 64$ | **Mode C (`PrimeSWAR64`)**: `4`-bit header $+$ six borrow-guarded lanes for `{2,3,5,7,11,13}` |
| **Homogeneous Spinor `[w : x : y : z]`** | $4 \times 16 = 64$ | **Mode D (`Spinor64`)**: four signed `i16` spinor lanes accumulating overflow-free in `i64` |

Enforcing our four-tier epistemic contract upfront, we stratify every claim transparently: First, at the commit resolved by this edition's lockfile, eight strictly zero-axiom `OmegaMath` declarations (`declarations[<gid>].axioms = []`, carrying the blue **`LEAN ✓ · Axiom-free`** badge) are assembled in [@thm-ch38-u64-octarcon-omega-axiom-free-anchors], paired with thirteen verified declarations covering Pauli–Weyl star involutions, pinching Hilbert–Schmidt Pythagoras and discarded coherence mass, finite-record pinching idempotence, circle double-cover $360^\circ$ sheet-flipping lift, integer quarter-depth $4^{N+1}$ soundness, single-chart decoder discontinuity, the free commutative monoid on primes, signed prime-ledger bijection, physical divider correctness, FRACTRAN positivity preservation, ternary unit-quaternion isomorphism, and division-free antipodal Cayley closure in [@thm-ch38-u64-bitboard-swar-spinor-anchors] (carrying the green **`LEAN ✓`** badge); Second, `IEEE Std 754` binary floating-point specifications, Fisher & Dietz (1998) SIMD Within A Register (`SWAR`), Knuth (2011) and Warren (2012) branchless population counts and $\Delta$-swap bit-matrix transposition, Conway (1987) FRACTRAN, and Gustafson & Yonemoto (2017) `Posit` arithmetic reside in [@rem-ch38-u64-octarcon-epistemic-boundary] (**`Literature`**); Third, the $2^{53}-2$ invalid `NaN` count of `IEEE 754 binary64`, far-field precision-swallowing thresholds, and bit-exact hex test vectors of `Octarcon-64` are audited in [@ex-ch38-u64-bitboard-klein-primeswar-spinor-audit] (**`manual derivation` / `NUM`**); Fourth, the four-mode `Octarcon-64` native `u64` register and ALU architecture is formalized in [@def-ch38-octarcon64-four-mode-u64-isa] (**`MODEL`**), while continuum 4D gravitational dynamics ([@prob-ch34-gravity-dynamics-and-coupling]), horizon unitarity ([@prob-appendix-d-time-horizon]), and large-scale hardware throughput benchmarks ([@prob-ch39-tft-scale-and-seams]) remain red **`OPEN`**.

---

## 38.20.1 IEEE 754 f64 Silicon Waste Versus Octarcon-64 Native u64 Utilization and Zero-Axiom Anchors {#sec-ch38-20-1}

Although modern general-purpose microprocessors already possess native $64$-bit integer datapaths, conventional scientific computing routinely forces physical coordinates into `IEEE 754 binary64` (`f64`) double-precision floating-point words (bit `[63]` sign $s$ $+$ bits `[62:52]` `11`-bit biased exponent $e \in [0, 2047]$ $+$ bits `[51:0]` `52`-bit fraction $f \in [0, 2^{52}-1]$, `Literature` + `manual derivation`). Examined under projective geometry and transistor state efficiency, this flat-tangent floating-point encoding pays three severe penalties inside every $64$-bit word:

1. **Over Nine Quadrillion Bit Patterns Wasted on Invalid `NaN` States**: Auditing all $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$ bit patterns of `f64` exhaustively: $e = f = 0$ consumes `2` signed zeros (including duplicate `-0.0 = 0x8000000000000000`), $e = 0, f \neq 0$ consumes $2(2^{52}-1)$ subnormals, and $1 \le e \le 2046$ consumes $4092 \times 2^{52}$ finite normals; when the `11`-bit exponent equals all-ones `e = 0x7FF` ($2047$), $f = 0$ consumes `2` signed infinities `±Inf` (`0x7FF0000000000000` and `0xFFF0000000000000`), whereas all $2^{52}-1 = 4{,}503{,}599{,}627{,}370{,}495$ nonzero fractions across both signs $s \in \{0, 1\}$ burn $2(2^{52}-1) = 2^{53}-2 = 9{,}007{,}199{,}254{,}740{,}990 \approx 9.01 \times 10^{15}$ valid transistor bit states on non-algebraic `qNaN`/`sNaN` traps ($2^{53}+1 = 9{,}007{,}199{,}254{,}740{,}993$ redundant/trap states including `±Inf` and `-0.0`);

2. **Linear Far-Field Grid Tearing and Sub-Unit Swallowing**: Across normal floats $r \in [2^k, 2^{k+1})$ ($-1022 \le k \le 1023$), adjacent representable spacing widens linearly as $\operatorname{ULP}(r) = 2^{\lfloor\log_2 r\rfloor - 52} = 2^{k-52} \propto r$ ([§30.13.1](ch30-s13-cayley-klein-folded-resolution-space-f64.md#sec-ch30-13-1)). At $k = 36$ ($r = 2^{36} = 68{,}719{,}476{,}736$), `36` integer bits leave $52 - 36 = 16$ fraction bits below unity so `(2^36 + 1.0) - 2^36 = 1.0` still survives; once $k \ge 53$ ($r \ge 2^{53} = 9{,}007{,}199{,}254{,}740{,}992$, $\operatorname{ULP}(r) \ge 2$), round-to-nearest-even collapses `2^k + 1.0` back to `2^k`, forcing `(2^k + 1.0) - 2^k = 0.0` identically for every $53 \le k \le 1023$;

3. **Order Dependence of Floating-Point Addition**: Floating-point addition $\oplus$ violates associativity $(a \oplus b) \oplus c \neq a \oplus (b \oplus c)$—for instance, $\bigl((-2^{53}) \oplus 2^{53}\bigr) \oplus 1.0 = 1.0 \neq 0.0 = (-2^{53}) \oplus \bigl(2^{53} \oplus 1.0\bigr)$—so the order of a parallel reduction can change its result:

$$
\begin{aligned}
2^{64} &\;=\; \underbrace{2}_{\pm 0.0} \;+\; \underbrace{\bigl(2^{53}-2\bigr)}_{\text{subnormals}} \;+\; \underbrace{4092 \cdot 2^{52}}_{\text{finite normals}} \;+\; \underbrace{2}_{\pm\mathrm{Inf}} \;+\; \underbrace{\bigl(2^{53}-2\bigr)}_{\text{wasted }\mathrm{NaN}\text{s}}, \\
N_{\mathrm{NaN}} &\;=\; 2\bigl(2^{52} - 1\bigr) \;=\; 2^{53} - 2 \;=\; 9{,}007{,}199{,}254{,}740{,}990 \;\approx\; 9.01 \times 10^{15}, \\
\operatorname{ULP}(r) &\;=\; 2^{\lfloor\log_2 r\rfloor - 52} \;\propto\; r, \qquad (2^{36} + 1.0) - 2^{36} = 1.0 \quad\text{vs.}\quad (2^k + 1.0) - 2^k = 0.0 \;\; (k \ge 53), \\
\bigl((-2^{53}) \oplus 2^{53}\bigr) \oplus 1.0 &\;=\; 1.0 \;\neq\; 0.0 \;=\; (-2^{53}) \oplus \bigl(2^{53} \oplus 1.0\bigr).
\end{aligned} \tag{38.20.1}
$$

Restoring that same $64$-bit hardware register to a native unsigned integer word `u64` expressing `RFOG Octarcon-64` ([§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md), [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)) reverses all four silicon bottlenecks at once:

| Hardware Dimension | Flat Floating-Point `IEEE 754 f64` (`1 + 11 + 52`) | `RFOG Octarcon-64` Native Integer Word (`native u64`) |
| :--- | :--- | :--- |
| **State-Space Utilization & Traps** | Wastes $2^{53}-2 \approx 9.01\times 10^{15}$ `NaN`s, `2` `±Inf`, and `1` `-0.0` | **Zero-waste encoding**: bitboard & Klein zoom utilize all $2^{64}$ bit states; throat `[0:x:y:z]` closes without division by zero or `NaN`/`Inf` traps |
| **Far-Field Resolution & Addressing** | $\operatorname{ULP}(r) = 2^{\lfloor\log_2 r\rfloor - 52} \propto r$ linear tearing; swallows `+1` at $r \ge 2^{53}$ | **$\mathbb{F}_{64}$ folded damping + 10-generation zoom**: far-field drift damps as $r^{-2}$ into the $\frac{1}{8}$ throat bin; the zoom address spans $8\times 64^{10} = 2^{63}$ patches |
| **Associativity & Radical-Free Closure** | $(a\oplus b)\oplus c \neq a\oplus(b\oplus c)$; $\sqrt{2},\pi,\ln$ incur irreversible rounding drift | **Exact associative integer closure**: $\mathbb{F}_2^{64}$ and $\mathbb{Z}/2^{64}\mathbb{Z}$ are strictly associative; `QSqrt2.bell^2 = 8`; `i16×i16→i64` never overflows |
| **Arithmetic Operations** | Floating-point operations round according to the selected rounding mode | The model uses mask, shift, population count and integer arithmetic |

Before unpacking the four native `u64` operating modes, we establish at the commit resolved by this edition's lockfile the eight strictly zero-axiom `OmegaMath` theorems (`declarations[<gid>].axioms = []`, each carrying the blue **`LEAN ✓ · Axiom-free`** badge) anchoring orthogonal-triad quarter excess, quadratic Bell square eight, the self-dual waist 2-jet and cubic nilpotency, Hurwitz core norms, and priority-ordered FRACTRAN step equivalence, determinism, and post-halting stability:

::: {.theorem #thm-ch38-u64-octarcon-omega-axiom-free-anchors title="Zero-Axiom Orthogonal-Triad Quarter Excess & Quadratic Bell Square Eight, Self-Dual 2-Jet & Cubic Nilpotency, Hurwitz Core Norm, and FRACTRAN Step Equivalence, Determinism & Post-Halting Stability" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
Across the zero-axiom Bargmann–Gram geometry, quadratic extension, second-order rational jet calculus, Hurwitz lattice, and deterministic FRACTRAN automaton modules of `OmegaMath`, the following four groups of eight axiom-free propositions (`axioms = []`) hold:

1. **Orthogonal Half-Step Triad Quarter Gram Excess and Quadratic Bell Square Eight** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)): Under `IntRatio.Equivalent`, the reference integral quaternion triad $\mathbf{1} = (1,0,0,0)$, $p_{\mathrm{Half}} = (1,1,0,0)$, and $q_{\mathrm{Half}} = (1,0,1,0)$ satisfies $\operatorname{detGram3}(\mathbf{1}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$; under `QSqrt2.scalarRing.eqv`, the canonical Bell element `QSqrt2.bell` satisfies $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$;

2. **Self-Dual Waist Second-Order Rational Fidelity Jet and First-Order Cubic Nilpotency** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): Under `Jet2.Equivalent`, the second-order fidelity jet at `IntRatio.one` ($x_0 = 1$) satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$, and the first-order generator `Jet2.var` satisfies $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$ ($\eta^3 \equiv 0$);

3. **Hurwitz Twelve-Node Projective Core Doubled Integer Norm Four** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)): For every projective core representative `u : Hurwitz.Core` ($4$ axial unit representatives plus $8$ octant body-diagonal spinor representatives), its doubled integer coordinates satisfy `u.doubled.normSq = 2 * 2 = 4`;

4. **Priority-Ordered FRACTRAN Step Equivalence, Single-Beat Determinism, and Post-Halting Idempotent Stability** ([`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): For every finite program `prog : Fractran.Program` and `n, m, m₁, m₂, k, extra : Nat`, `(Fractran.step prog n = .some m) ↔ Fractran.Step prog n m`; whenever `Fractran.Step prog n m₁` and `Fractran.Step prog n m₂`, one has `m₁ = m₂`; and once `Fractran.Halts prog (Fractran.run prog k n)` holds, `Fractran.run prog (k + extra) n = Fractran.run prog k n`.
:::

::: proof
Clauses 1 and 2 reduce by finite integer cross-multiplication under `IntRatio.Equivalent`, `QSqrt2.scalarRing.eqv`, and `Jet2.Equivalent`, verifying the $3\times 3$ Gram excess $\frac{1}{4}$ over norm product $1\cdot 2\cdot 2 = 4$, $(2\sqrt{2})^2 \approx 8$, $(1 + (1+\eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$, and $\eta^3 \equiv 0$.

Clauses 3 and 4 evaluate $2^2 + 0 + 0 + 0 = 4$ and $1^2 + (\pm 1)^2 + (\pm 1)^2 + (\pm 1)^2 = 4$ across all twelve `Hurwitz.Core` constructors, induct structurally on `prog` under first-divisible-rule priority to eliminate branch ambiguity, and induct on `extra : Nat` once halted. The full proof is checked by the Lean kernel.
:::

---

## 38.20.2 Four Zero-Waste Native Modes of a Single u64 Register (Mode A–Mode D) {#sec-ch38-20-2}

To anchor single-qubit XOR–Pauli involutions, diagonal pinching bitmasks, double-cover sheet parity and single-chart discontinuity, dyadic quarter-depth bounds, six-prime parallel divisibility, and division-free homogeneous spinor closure, we assemble thirteen kernel-verified theorems at the commit resolved by this edition's lockfile (each carrying the green **`LEAN ✓`** badge):

::: {.theorem #thm-ch38-u64-bitboard-swar-spinor-anchors title="Pauli–Weyl Involutions & Pinching Pythagoras/Idempotence, Double-Cover Lift & Quarter-Depth/Single-Chart Discontinuity, Prime Ledgers, Physical Divider & FRACTRAN Positivity, and Unit-Quaternion Isomorphism & Antipodal Cayley Closure" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous,D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes,D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure"}
Within the frozen declaration set pinned at the commit resolved by this edition's lockfile, the following four groups of thirteen propositions hold:

1. **Qubit Pauli–Weyl Star Identities, Pinching Hilbert–Schmidt Pythagoras, Discarded Coherence Mass, and Finite-Record Pinching Idempotence** ([`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)): In $\mathrm{QubitMatrix} = M_2(\mathbb{C})$, $\operatorname{qubitX}$ and $\operatorname{qubitZ}$ satisfy $\operatorname{qubitZ}\cdot\operatorname{qubitX} = -(\operatorname{qubitX}\cdot\operatorname{qubitZ})$, $\operatorname{star}(\operatorname{qubitX}) = \operatorname{qubitX}$, $\operatorname{star}(\operatorname{qubitZ}) = \operatorname{qubitZ}$, and $\operatorname{qubitX}^2 = \operatorname{qubitZ}^2 = 1$; every $\rho \in \mathrm{QubitMatrix}$ obeys $\langle\rho,\rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho),\operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho),\rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}$ with $\langle\rho - \operatorname{pinching}(\rho),\rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} = \lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$; and over finite index types $n, \kappa$, any projector family $P : \kappa \to M_n(\mathbb{C})$ obeying `IsRecordMeasurement P` satisfies $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$;

2. **Circle Double-Cover $360^\circ$ Sheet-Flipping Lift, Integer Quarter-Depth Soundness, and Universal Discontinuity of Single-Chart Decoders** ([`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound), [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)): The squaring double cover $z \mapsto z^2$ on `Circle` admits no continuous global section, uniquely lifts every `basePath : C(I, Circle)` from any compatible initial point, and sends the canonical lift of `fullTurn` from $+1$ to $-1$; for `c, d, p, q, N : Nat` with $0 < d$, $0 < p$, and $\operatorname{quarterDepth}(c, d, p, q) \le N$, the integer bound $c\cdot q < (d\cdot p)\cdot 4^{N+1}$ holds; and for any rational circle shell $N \in \mathbb{Q}_{>0}$, although $\exists f : \mathbb{R} \to \mathbb{R},\, \mathrm{Decodes}\;N\;f$, every single-chart decoder $f$ fails shell continuity at every rational point $(a, b) \in \mathbb{Q}^2$ with $a^2 + b^2 = N$;

3. **Free Commutative Prime Monoid, Signed Prime-Ledger Bijection, Physical Quotient-Remainder Machine Correctness, and FRACTRAN Positivity** ([`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes), [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct), [`fractran_positive`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive)): Multiplicative $\mathbb{N}_+$ is isomorphic to the free commutative monoid on `Nat.Primes` with $\mathrm{factorization}(mn, p) = \mathrm{factorization}(m, p) + \mathrm{factorization}(n, p)$; `primeExponentEquivPositiveRational : (Nat.Primes →₀ Int) ≃+ Additive NNRatˣ` is a group isomorphism; for any word width $w \in \mathbb{N}$ and $m, d \in \mathbb{N}$ with $m < 2^w$ and $0 < d < 2^w$, the physical divider machine halts at `divDoneCfg` in $\mathrm{divPositiveRunTime}(w) = 2(w+1) + 3 + w(6(w+1)+10) + 1$ steps outputting $(w+1)$-bit $d$, remainder `m % d`, and $w$-bit quotient `m / d`; and for every `prog : Fractran.Program`, $k \in \mathbb{N}$, and $0 < n$, one has $0 < \operatorname{Fractran.run}(\mathrm{prog}, k, n)$;

4. **Rank-Five Complete Ternary Unit-Quaternion Isomorphism and Division-Free Antipodal Cayley Closure at `[p:0]`** ([`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)): Every noncommutative, chain-connected, zero-touching, `HasFeatureRank 5`, `ReadingComplete` ternary comparison structure $M$ admits for any $o \in M$ a bijection $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ with $u(o) = 1$ preserving `tri` and `kappa`; and for every nonzero integer $p \neq 0$, evaluation at $(p, 0)$ closes without division by zero under `IntRatio.Equivalent` at $\kappa(p,0) \approx 0$, $\operatorname{spread}(p,0) \approx 1$, $\operatorname{cayleyX}(p,0) \approx -1$, and $\operatorname{cayleyY}(p,0) \approx 0$.
:::

::: proof
Group 1 exhausts `Fin 2` matrix entries for `qubitX` and `qubitZ`, combines Hilbert–Schmidt orthogonality of diagonal and off-diagonal blocks, and applies $P_\kappa P_{\kappa'} = \delta_{\kappa\kappa'}P_\kappa$; Group 2 lifts paths via $\operatorname{Circle.exp}(\pi t)$, inducts on `quarterDepth` fuel, and exhibits winding-branch tears across dense rational shell points.

Group 3 invokes unique prime factorization between finitely supported integer functions and `NNRatˣ`, Euclidean long-division invariants, and induction over positive fraction steps; Group 4 applies rank-five closed subgroup surjectivity and direct integer evaluation at $q = 0$. The full proof is checked by the Lean kernel.
:::

Built upon these kernel-verified foundations, one and the same $64$-bit general-purpose integer register `w : u64` (bits `[63:0]`) expresses all core operations of `Octarcon-64` and $\mathbb{F}_{64}$ across four zero-waste native bit-field modes without touching floating-point silicon (`MODEL` + `manual derivation`):

1. **Mode A (`OmegaMask64`: `8 × 8 = 64 bits` World-Operator Bitboard)**: Map row-column indices $(i, j) \in \{0,\dots,7\}^2$ of the $8 \times 8 = 64$-cell world operator / projective density matrix ([§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md), [§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md), [§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)) bijectively to bit index $b = 8i + j \in \{0,\dots,63\}$ (with bitwise XOR–Pauli blade action anchored by [`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star) in [Forge and Sanctuary](ch25-rewriting-and-xor.md)). The diagonal $i = j$ occupies the stride-$9$ bit positions $\{0, 9, 18, 27, 36, 45, 54, 63\}$, forming the gravitational memory-core mask `GR_DIAG_MASK = 0x8040201008040201` (`POPCNT = 8`, exact share $\frac{8}{64} = \frac{1}{8}$), while its bitwise complement `QM_COH_MASK = ~GR_DIAG_MASK = 0x7FBFDFEFF7FBFDFE` (`POPCNT = 56`, exact share $\frac{56}{64} = \frac{7}{8}$) spans all $56$ off-diagonal quantum coherence bridges. Full $\eta = 1$ attention collapse uses the mask operation `w_pinch = w & 0x8040201008040201` (hardware-idempotent `(w & M) & M == w & M`, mirroring [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)); active coherence/entropy support counting uses `popcnt64(w & QM_COH_MASK)`; and $8 \times 8$ bit-matrix transposition `transpose64(w)` (checking $W^\top = W$) executes in-register with zero branches and zero memory loads via three $\Delta$-swap stages (shifts `7, 14, 28` swapping index bits $i_0\leftrightarrow j_0,\; i_1\leftrightarrow j_1,\; i_2\leftrightarrow j_2$, `Literature` + `manual derivation`):

$$
\begin{aligned}
\mathtt{GR\_DIAG\_MASK} &\;=\; \sum_{i=0}^{7} 2^{9i} \;=\; \mathtt{0x8040201008040201}, \qquad \mathtt{QM\_COH\_MASK} \;=\; \mathtt{0x7FBFDFEFF7FBFDFE}, \\
w_{\mathrm{pinch}} &\;=\; w \mathbin{\&} \mathtt{GR\_DIAG\_MASK}, \qquad c_{\mathrm{coh}}(w) \;=\; \operatorname{popcnt64}(w \mathbin{\&} \mathtt{QM\_COH\_MASK}), \\
t_k &\;=\; \bigl(w_{k-1} \oplus (w_{k-1} \gg s_k)\bigr) \mathbin{\&} M_k, \qquad w_k \;=\; w_{k-1} \oplus t_k \oplus (t_k \ll s_k) \quad (k = 1, 2, 3),
\end{aligned} \tag{38.20.2}
$$

with $(s_1, M_1) = (7, \mathtt{0x00AA00AA00AA00AA})$, $(s_2, M_2) = (14, \mathtt{0x0000CCCC0000CCCC})$, and $(s_3, M_3) = (28, \mathtt{0x00000000F0F0F0F0})$.

2. **Mode B (`KleinAddr64`: `4 bits` Topology Header + `10 × 6 bits` Throat Generations `= 64 bits`)**: By [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) and [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), no closed rational shell admits a continuous single-chart real decoder without an explicit parity/chart header. `KleinAddr64` assigns bits `[63:60]` (`HEADER4_MASK = 0xF000000000000000`) to the topology header: bit `[63]` (`0x8000000000000000`) tracks Klein $360^\circ / 720^\circ$ Möbius spinor sheet parity $\chi_{\mathrm{spin}} \in \{0, 1\}$, while `[62:60]` encodes the spherical octant sign $(\operatorname{sgn} x, \operatorname{sgn} y, \operatorname{sgn} z) \in \{0,\dots,7\}$; the lower sixty bits `[59:0]` (`PAYLOAD60_MASK = 0x0FFFFFFFFFFFFFFF`) pack **$10$ Base-64 throat generations** $g_0, \dots, g_9 \in \{0,\dots,63\}$ ($6$ bits per generation = $L_{\max} = 3$ quadtree levels: 2-bit `00` selects the inverted central fish-eye cell $\det\mathbf{G}_3 = \frac{1}{2}$, whereas `01, 10, 11` select the three corner cells $\det\mathbf{G}_3 = \frac{1}{4}$, [§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)). One `u64` word thus addresses $8 \times 64^{10} = 2^{63} \approx 9.22 \times 10^{18}$ strictly convex patches per spinor sheet ($2 \times 2^{63} = 2^{64}$ spinor-tagged states, solid-angle dynamic range $4^{30} = 2^{60} \approx 1.15 \times 10^{18}$ across $> 18$ orders of magnitude)! Executing an `L = 3 ↦ L' = 0` Klein throat zoom `aluKleinZoomStep(w, leaf6)` flips bit `63` while left-shifting `[59:0]` by `6` bits, and counting central fish-eye `00` visits $n_0(w)$ across all $30$ quadtree levels (giving the fish-eye scaling factor $4^{n_0(w)}$ and fixing the integer ceiling $4^{n_0(w)+1}$ at $N = n_0(w)$ in [`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)) uses a loop-free word expression:

$$
\begin{aligned}
\operatorname{aluKleinZoomStep}(w, \ell_6) &\;:=\; \bigl((w \oplus \mathtt{0x8000000000000000}) \mathbin{\&} \mathtt{0xF000000000000000}\bigr) \\
&\qquad\mathbin{\big|} \bigl(((w \ll 6) \mathbin{\vert} (\ell_6 \mathbin{\&} \mathtt{0x3F})) \mathbin{\&} \mathtt{0x0FFFFFFFFFFFFFFF}\bigr), \\
n_0(w) &\;=\; 30 \;-\; \operatorname{popcnt64}\!\Bigl(\bigl((p \mathbin{\vert} (p \gg 1)) \mathbin{\&} \mathtt{0x0555555555555555}\bigr)\Bigr) \qquad (p := w \mathbin{\&} \mathtt{0x0FFFFFFFFFFFFFFF}).
\end{aligned} \tag{38.20.3}
$$

3. **Mode C (`PrimeSWAR64`: `4 bits` Header + `6 × 10 bits` Six-Prime SWAR Channels `= 64 bits`)**: Retaining `[63:60]` as the shared `4`-bit topology header, `PrimeSWAR64` partitions `[59:0]` into **$6$ parallel `10`-bit SWAR lanes** for the $L_{\max} = 3$ gap-free prime basis $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$ (primorial $M_6 = 30{,}030$, anchored by [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes) and [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)). Lane $m \in \{0,\dots,5\}$ (`[10m+9 : 10m]`) stores an unsigned `9`-bit exponent $e_m \in [0, 511]$ in `[10m+8 : 10m]` (`PRIME_VALUE_MASK = 0x07FDFF7FDFF7FDFF`) topped by a **`1`-bit borrow guard** at bit `10m+9` (`9, 19, 29, 39, 49, 59` via `PRIME_GUARD_MASK = 0x0802008020080200`), encoding exact smooth states up to $30{,}030^{511} = (2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13)^{511} > 10^{2288}$ (**nearly $2{,}300$ decimal digits** inside one `u64`!). Testing exact FRACTRAN divisibility $B \mid N \iff \forall m,\, e_m \ge d_m$ for $Q = A/B$ bypasses hardware integer division completely (interfacing [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct), [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff), and [`fractran_positive`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive)): setting the guard bits raises each lane to $512 + e_m \in [512, 1023]$ so subtracting $d_m \in [0, 511]$ yields $512 + e_m - d_m \in [1, 1023] > 0$—**inter-lane borrow crosstalk is algebraically impossible**, and all six guard bits remain `1` iff all six prime powers divide $N$:

$$
\begin{aligned}
\mathtt{diff} &\;:=\; \bigl((\mathtt{state} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF}) \mathbin{\vert} \mathtt{0x0802008020080200}\bigr) \;-\; (\mathtt{denom} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF}), \\
\mathtt{hit} &\;\Longleftrightarrow\; (\mathtt{diff} \mathbin{\&} \mathtt{0x0802008020080200}) \;==\; \mathtt{0x0802008020080200}, \\
\mathtt{state}' &\;=\; \begin{cases} (\mathtt{state} \mathbin{\&} \mathtt{0xF000000000000000}) \mathbin{\vert} \bigl((\mathtt{diff} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF}) + (\mathtt{numer} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF})\bigr), & \mathtt{hit} = \mathrm{true}, \\ \mathtt{state}, & \mathtt{hit} = \mathrm{false} \end{cases}
\end{aligned} \tag{38.20.4}
$$

(under lane headroom $e_m - d_m + a_m \le 511$, bitwise AND of the sum with `0x0802008020080200` vanishes identically).

4. **Mode D (`Spinor64`: `4 × i16 = 64 bits` Overflow-Free Homogeneous Spinor Word)**: Pack a homogeneous integer spinor $[w : x : y : z] \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$ (anchored by [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv) and [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)) as four signed two's-complement `i16` lanes (`[63:48] w`, `[47:32] x`, `[31:16] y`, `[15:0] z` in $[-32768, 32767]$). Because every `i16 × i16` product has magnitude $\le (-32768)^2 = 2^{30} = 1{,}073{,}741{,}824$, every four-term integer bilinear component of $\langle a, p\rangle$, $\lVert a\rVert^2$, and [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)'s division-free foveal spinor connection $p \ominus_{\mathcal{Q}} a := \overline{a}\cdot p$ retains **`30` unused magnitude bits (`[62:33]`, nearly a $2^{31}$ safety factor below $2^{63}-1$)** inside a signed `64`-bit accumulator (scalar `i64` multiply-accumulate or `i16 → i64` widening SIMD such as ARM SVE `SDOT Zda.D, Zn.H, Zm.H`), guaranteeing $100\%$ overflow-free evaluation:

$$
\begin{aligned}
\mathtt{Spinor64}(w, x, y, z) &\;=\; [w_{16} : x_{16} : y_{16} : z_{16}], \qquad (\overline{a}\cdot p)_w \;=\; a_w p_w + a_x p_x + a_y p_y + a_z p_z, \\
(\overline{a}\cdot p)_x &\;=\; a_w p_x - a_x p_w - a_y p_z + a_z p_y, \qquad (\overline{a}\cdot p)_y \;=\; a_w p_y + a_x p_z - a_y p_w - a_z p_x, \\
(\overline{a}\cdot p)_z &\;=\; a_w p_z - a_x p_y + a_y p_x - a_z p_w, \qquad \Bigl\lvert \sum_{k=1}^{4} \pm u_k v_{\pi(k)} \Bigr\rvert \;\le\; 4 \times 2^{30} \;=\; 2^{32} \;\ll\; 2^{63} - 1.
\end{aligned} \tag{38.20.5}
$$

All four modes use 64-bit integer words. The Klein address and prime ledger have different payload fields and share the `[63:60]` spinor and octant header. Measured latency depends on the processor and the generated instructions.

We summarize the exact `[63:0]` bit-field map, hex masks, word operations and encoded invariants across all four native `u64` modes:

| Register Mode & Tag | Upper Bit Slice | Lower Payload Slice | Core Hexadecimal Masks | Word Operations | Encoded Geometric & Physical Invariants |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Mode A: `OmegaMask64`** | `[63:56]` row $7$ (bit `63` is $\rho_{77}$) | `[55:0]` rows $6\dots 0$ ($8\times 8$ bitboard) | Diag `0x8040201008040201`; Coh `0x7FBFDFEFF7FBFDFE` | Mask, population count and three delta swaps | `64 = 56 + 8` world-operator bitboard, idempotent pinching and involutive transposition |
| **Mode B: `KleinAddr64`** | `[63]` spin parity; `[62:60]` octant | `[59:0]` $10 \times 6$-bit generations $g_0\dots g_9$ | Header `0xF000000000000000`; Even `0x0555555555555555` | Header toggle, payload shift and masked population count | $8\times 64^{10} = 2^{63}$ convex patches, $720^\circ$ return & factor $4^{n_0}$ |
| **Mode C: `PrimeSWAR64`** | `[63:60]` shared topology header | `[59:0]` $6 \times (1\text{ guard} + 9\text{ exp})$ | Guard `0x0802008020080200`; Val `0x07FDFF7FDFF7FDFF` | Guarded subtraction, comparison and conditional addition | $\mathcal{P}_3 = \{2\dots 13\}$ borrow-free parallel division up to $30{,}030^{511} > 10^{2288}$ |
| **Mode D: `Spinor64`** | `[63:48] w`, `[47:32] x` (`2×i16`) | `[31:16] y`, `[15:0] z` (`2×i16`) | Per-lane `0xFFFF` (sign-extended to `i64`) | Four signed lane products per output component | Homogeneous $[w:x:y:z]$ division-free $\overline{a}\cdot p$ with sum $\le 2^{32} \ll 2^{63}-1$ |

---

## 38.20.3 Formal Architecture Definition, Bit-Exact Octarcon-64 Audit, Epistemic Closure, and Section Handoff {#sec-ch38-20-3}

We formalize the four-mode `Octarcon-64` `u64` architecture as an explicit model definition and audit every hexadecimal test vector bit by bit against `IEEE 754 f64`:

::: {.definition #def-ch38-octarcon64-four-mode-u64-isa title="Octarcon-64 Four-Mode Zero-Redundancy Native u64 Register and ALU Architecture (MODEL)"}
Under the mother axiom $\mathrm{AXIOM}\text{-}\Omega$, folded-resolution space $\mathbb{F}_{64}$, and infinity-free rational mathematics $\mathbf{Math}_\Omega$, define the **`Octarcon-64` four-mode native `u64` hardware architecture** (designated **`MODEL`**) on the single-word bitvector carrier $\mathbb{W}_{64} := \{0, 1\}^{64} \cong \mathbb{Z}/2^{64}\mathbb{Z}$ as the float-free four-view ALU system $\mathfrak{H}_{64} = (\mathbb{W}_{64}, \mathsf{Mode}_A, \mathsf{Mode}_B, \mathsf{Mode}_C, \mathsf{Mode}_D)$:

1. **World-Operator Bitboard View $\mathsf{Mode}_A$ (`OmegaMask64`)**: Encodes $8 \times 8$ operator supports into $\mathbb{W}_{64}$ via $(i, j) \mapsto 8i + j$, executing idempotent mask pinching, `POPCNT` coherence/memory support counting, and three-step $\Delta$-swap transposition under $(\mathtt{GR\_DIAG\_MASK}, \mathtt{QM\_COH\_MASK})$ (Eq. 38.20.2);

2. **Ten-Generation Klein Throat Address View $\mathsf{Mode}_B$ (`KleinAddr64`)**: Assigns `[63]` to double-cover spinor sheet parity, `[62:60]` to octant sign, and `[59:0]` to ten Base-64 spherical quadtree generations, executing branchless `L = 3 ↦ L' = 0` throat zoom and $30$-level fish-eye counting $n_0(w)$ (Eq. 38.20.3);

3. **Six-Prime Parallel Divider View $\mathsf{Mode}_C$ (`PrimeSWAR64`)**: Packs six `1 + 9`-bit guard-plus-exponent lanes for $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$ inside `[59:0]`, deciding simultaneous six-prime divisibility and advancing rational FRACTRAN steps via one `u64` subtraction and guard-mask comparison (Eq. 38.20.4);

4. **Overflow-Free Homogeneous Spinor View $\mathsf{Mode}_D$ (`Spinor64`)**: Packs homogeneous integer spinors $[w : x : y : z]$ as `4 × i16` two's-complement lanes, evaluating inner products and foveal transport $\overline{a}\cdot p$ in `i64` accumulators without division by zero and with strict bound $4 \times 2^{30} = 2^{32} \ll 2^{63}-1$ (Eq. 38.20.5);

5. **Header-Coherent Four-Word Prototile Frame**: Four native `u64` words $(w_{\mathrm{mask}}, w_{\mathrm{klein}}, w_{\mathrm{prime}}, w_{\mathrm{spinor}}) \in \mathbb{W}_{64}^4$ (`32` bytes total, exactly half of one `64`-byte CPU cache line) encapsulate an `Octarcon-64` cell's operator support, ten-generation Klein address, six-prime smooth ledger, and homogeneous spinor attitude with zero floats, locking $w_{\mathrm{klein}} \mathbin{\&} \mathtt{HEADER4\_MASK} = w_{\mathrm{prime}} \mathbin{\&} \mathtt{HEADER4\_MASK}$.
:::

::: {.example #ex-ch38-u64-bitboard-klein-primeswar-spinor-audit title="Quantitative Audit: Bit-Exact Hexadecimal Test Vectors of Octarcon-64 Versus IEEE 754 f64 Swallowing"}
We verify in exact hexadecimal and binary integer arithmetic all four `Octarcon-64` test vectors alongside the `IEEE 754 f64` precision-collapse threshold (`manual derivation` / `NUM`):

1. **Mode A (`OmegaMask64` Orthogonal Mask Partition and $\Delta$-Swap Bit-Transpose Audit)**:
   - Orthogonal partition: `0x8040201008040201 | 0x7FBFDFEFF7FBFDFE = 0xFFFFFFFFFFFFFFFF`, `0x8040201008040201 & 0x7FBFDFEFF7FBFDFE = 0x0000000000000000`, with `popcnt64(GR_DIAG_MASK) = 8` and `popcnt64(QM_COH_MASK) = 56` ($8 + 56 = 64$);
   - Three-step branchless transpose: `transpose64(GR_DIAG_MASK) = GR_DIAG_MASK`; on upper-right corner cell $(i = 0, j = 7) \mapsto b = 7$ (`w_0 = 1ULL << 7`), the three shift-mask stages land directly on transposed corner $(i' = 7, j' = 0) \mapsto b' = 56$:

$$
\begin{aligned}
w_0 &\;=\; \mathtt{0x0000000000000080} \;\xrightarrow{(s_1=7,\, M_1)}\; w_1 \;=\; \mathtt{0x0000000000004000} \\
&\;\xrightarrow{(s_2=14,\, M_2)}\; w_2 \;=\; \mathtt{0x0000000010000000} \;\xrightarrow{(s_3=28,\, M_3)}\; w_3 \;=\; \mathtt{0x0100000000000000}.
\end{aligned} \tag{38.20.6}
$$

2. **Mode B (`KleinAddr64` Fish-Eye Bit Reduction and Two-Beat $360^\circ / 720^\circ$ Klein Zoom Audit)**:
   - Set `kWord0 = (3ULL << 60) | (0ULL << 54) | (24ULL << 48) | 0x0000555555555555 = 0x3018555555555555`: octant `3`, spinor parity `kWord0 >> 63 = 0`, `gen0 = 0 = 00_00_00_2` (`3` central fish-eyes `00`), `gen1 = 24 = 01_10_00_2` (`1` fish-eye `00`), and `gen2..gen9 = 21 = 01_01_01_2` (`0` fish-eyes);
   - Loop-free fish-eye count: payload `p = 0x0018555555555555` maps under `(p | (p >> 1)) & 0x0555555555555555` to `0x0014555555555555` with `popcnt64 = 0 + 2 + 24 = 26`, yielding $n_0(\mathtt{kWord0}) = 30 - 26 = 4$ ($4^4 = 256$);
   - Two consecutive Klein throat zooms (appending `21 = 0x15`): Beat 1 flips spinor parity `0 → 1` ($360^\circ$ sheet flip) and promotes `gen1 = 24`; Beat 2 restores spinor parity `1 → 0` ($720^\circ$ double-throat spinor return):

$$
\begin{aligned}
\mathtt{kWord0} &\;=\; \mathtt{0x3018555555555555} \quad (\chi_{\mathrm{spin}} = 0,\; g_0 = 0,\; g_1 = 24,\; n_0 = 30 - 26 = 4), \\
\mathtt{kWord1} &\;=\; \operatorname{aluKleinZoomStep}(\mathtt{kWord0}, 21) \;=\; \mathtt{0xB615555555555555} \quad (\chi_{\mathrm{spin}} = 1,\; g_0' = 24), \\
\mathtt{kWord2} &\;=\; \operatorname{aluKleinZoomStep}(\mathtt{kWord1}, 21) \;=\; \mathtt{0x3555555555555555} \quad (\chi_{\mathrm{spin}} = 0,\; 720^\circ\text{ return}).
\end{aligned} \tag{38.20.7}
$$

3. **Mode C (`PrimeSWAR64` Borrow-Isolated Six-Prime Division and Idempotent Halt Audit)**:
   - Prepare header `5` and initial integer $N_0 = 12 = 2^2 \cdot 3^1$ (`pState0 = 0x5000000000000402`) under fraction $Q = \frac{65}{6} = \frac{5^1 \cdot 13^1}{2^1 \cdot 3^1}$ (`pNumer = (1ULL << 50) | (1ULL << 20) = 0x0004000000100000`, `pDenom = (1ULL << 10) | 1ULL = 0x0000000000000401`);
   - Beat `1`: guarded subtraction yields `0x0802008020080201` with all six guard bits equal to `1` (`hit1 = true`), adding `pNumer` and restoring header `5` to reach `pState1 = 0x5004000000100001` ($N_1 = 12 \times \frac{65}{6} = 130 = 2^1 \cdot 5^1 \cdot 13^1$);
   - Beat `2`: testing `pDenom` on `pState1`, lane $1$ ($p_2 = 3$) has exponent $0 < 1$ ($3 \nmid 130$), so $(512 + 0) - 1 = 511$ clears guard bit `19` alone without borrowing from lane $2$, halting idempotently at `pState2 = pState1`:

$$
\begin{aligned}
\mathtt{diff}_1 &\;=\; \mathtt{0x0802008020080602} - \mathtt{0x0000000000000401} \;=\; \mathtt{0x0802008020080201} \implies \mathtt{hit}_1 = \mathrm{true}, \\
\mathtt{diff}_2 &\;=\; \mathtt{0x0806008020180201} - \mathtt{0x0000000000000401} \;=\; \mathtt{0x080600802017FE00}, \\
\mathtt{diff}_2 &\mathbin{\&} \mathtt{0x0802008020080200} \;=\; \mathtt{0x0802008020000200} \;\neq\; \mathtt{PRIME\_GUARD\_MASK} \implies \mathtt{hit}_2 = \mathrm{false}.
\end{aligned} \tag{38.20.8}
$$

4. **Mode D (`Spinor64` Overflow-Free Throat Transport) Versus `IEEE 754 f64` Swallowing Table**: For focus spinor $a = (2, 1, -2, 3)$ (`0x00020001FFFE0003`, $\lVert a\rVert^2 = 18$) and equatorial throat spinor $p = (0, 1, 2, -1)$ (`0x000000010002FFFF`, $w = 0$, $\lVert p\rVert^2 = 6$), `i64` evaluation via Eq. (38.20.5) yields exact throat transport and Euler four-square norm multiplicativity:

$$
\begin{aligned}
\overline{a}\cdot p &\;=\; (2, -1, 2, -3)\cdot(0, 1, 2, -1) \;=\; (-6, +6, 0, -6) \;\longleftrightarrow\; \mathtt{0xFFFA00060000FFFA}, \\
\lVert\overline{a}\cdot p\rVert^2 &\;=\; (-6)^2 + 6^2 + 0^2 + (-6)^2 \;=\; 108 \;=\; 18 \times 6 \;=\; \lVert a\rVert^2\lVert p\rVert^2, \qquad \kappa(a, p) \;=\; \frac{36}{108} \;=\; \frac{1}{3},
\end{aligned} \tag{38.20.9}
$$

with four-term magnitude sum $\le 10 \ll 2^{32} \ll 2^{63}-1$. All audited vectors and the `f64` swallowing contrast are summarized below:

| Audited Mode & Case | Input `u64` Word / Float Expression | Hardware Output Word / Value | Verified Exact Algebraic Invariants |
| :--- | :--- | :--- | :--- |
| **`OmegaMask64` transpose** | `w_0 = 0x0000000000000080` (bit `7`) | `w_3 = 0x0100000000000000` (bit `56`) | `7 → 14 → 28 → 56`; `GR_DIAG_MASK` fixed, `8 + 56 = 64` |
| **`KleinAddr64` Beat 1** | `kWord0 = 0x3018555555555555` | `n0 = 4`; `kWord1 = 0xB615555555555555` | `popcnt = 26` ($30-26=4$); spin bit `0 → 1`, `gen0' = 24` |
| **`KleinAddr64` Beat 2** | `kWord1 = 0xB615555555555555` | `kWord2 = 0x3555555555555555` | `kWord2 >> 63 = 0` ($720^\circ$ double-throat spinor return) |
| **`PrimeSWAR64` 2-beat** | `pState0 = 0x5000000000000402`, $Q = \frac{65}{6}$ | Beat 1 `0x5004000000100001`; Beat 2 halt | $12 \to 130 = 2\cdot 5\cdot 13$; guard bit `19` blocks $3 \nmid 130$ |
| **`Spinor64` transport** | `sA = 0x00020001FFFE0003`, `sP = 0x000000010002FFFF` | `(-6, +6, 0, -6)` (`0xFFFA00060000FFFA`) | $\lVert\overline{a}\cdot p\rVert^2 = 108 = 18\times 6$, $\kappa = \frac{1}{3}$, zero divide, zero overflow |
| **`IEEE 754 f64` contrast** | `(2^k + 1.0) - 2^k` ($k = 36$ vs. $k \ge 53$) | $k = 36 \mapsto \mathbf{1.0}$; all $k \ge 53 \mapsto \mathbf{0.0}$ | `16` fraction bits left at $k=36$; `+1` swallowed for $r \ge 2^{53}$ |
:::

::: {.remark #rem-ch38-u64-octarcon-epistemic-boundary title="Four-Tier Epistemic Audit: Twenty-One Verified Declarations, SWAR & Bit-Algorithm Literature, and Three Open Boundaries (Literature / OPEN)"}
**Strictly stratified four-tier evidence boundary.** Kernel-verified theorems, computer-architecture and bit-algorithm literature, bit-exact integer calculations, and hardware model synthesis remain strictly separated:

1. **Tier 1 — Lean 4 Kernel-Verified Anchors (`8` Blue `LEAN ✓ · Axiom-free` $+$ `13` Green `LEAN ✓`)**: At the commit resolved by this edition's lockfile, all eight pure `OmegaMath` declarations in [@thm-ch38-u64-octarcon-omega-axiom-free-anchors] record `declarations[<gid>].axioms = []`, certifying quarter triad excess $\frac{1}{4}$, quadratic Bell square $8$, the self-dual waist 2-jet and cubic nilpotency, Hurwitz core norm $4$, and FRACTRAN step equivalence, determinism, and post-halting stability; the thirteen declarations in [@thm-ch38-u64-bitboard-swar-spinor-anchors] certify Pauli–Weyl star involutions, pinching Pythagoras and discarded coherence mass, finite-record pinching idempotence, double-cover $360^\circ$ sheet flip, integer quarter-depth $4^{N+1}$, single-chart decoder discontinuity, the free commutative prime monoid, signed prime-ledger bijection, physical divider correctness, FRACTRAN positivity (placed in the green group because its official lockfile record carries `propext`, preserving strict `axioms = []` purity of the blue group), ternary unit-quaternion isomorphism, and antipodal Cayley closure;

2. **Tier 2 — Floating-Point Standards and In-Register Bit-Algorithm Literature (`Literature`, Not Formalized Here)**: Binary double-precision floating-point encoding and rounding rules follow `IEEE Std 754-1985` and `IEEE Std 754-2019`; borrow-guarded SIMD Within A Register (`SWAR`) subword parallelism follows R. J. Fisher & H. G. Dietz (*Languages and Compilers for Parallel Computing*, LNCS **1656**, 290–305, 1998); branchless population counting `POPCNT`, bitboard masks, and three-step $\Delta$-swap $8 \times 8$ bit-matrix transposition follow D. E. Knuth (*The Art of Computer Programming*, Vol. 4A: *Combinatorial Algorithms, Part 1*, §7.1.3, Addison-Wesley, 2011) and H. S. Warren Jr. (*Hacker's Delight*, 2nd ed., §5-1 & §7-3, Addison-Wesley, 2012); FRACTRAN originates with J. H. Conway (1987), and `Posit` tapered-accuracy arithmetic follows J. L. Gustafson & I. T. Yonemoto (*Supercomput. Front. Innov.* **4**(2), 71–86, 2017);

3. **Tier 3 — Bit-Exact Integer and Hexadecimal Audits (`manual derivation` / `NUM`)**: The $2(2^{52}-1) = 2^{53}-2$ `NaN` count and $2^{64}$ state partition, the $30{,}030^{511} > 10^{2288}$ smooth state-space bound, and all hexadecimal traces in [@ex-ch38-u64-bitboard-klein-primeswar-spinor-audit] are truncation-free integer calculations;

4. **Tier 4 — Hardware Isomorphism Synthesis and Explicit Open Frontiers (`MODEL` / `OPEN`)**: The four-mode `Octarcon-64` native `u64` architecture $\mathfrak{H}_{64}$ ([@def-ch38-octarcon64-four-mode-u64-isa]) carries **`MODEL`** status, whereas deriving continuum 4D Einsteinian dynamics ([@prob-ch34-gravity-dynamics-and-coupling]), black-hole horizon evaporation unitarity ([@prob-appendix-d-time-horizon]), and end-to-end throughput benchmarks on large-scale sequence workloads across general-purpose CPUs and accelerators ([@prob-ch39-tft-scale-and-seams]) remains strictly red **`OPEN`**.
:::

---

**The 64-bit integer silicon forged for modern computing never needed to squander nine quadrillion transistor states on flat-tangent floating-point `NaN` traps—stripped of continuum real-axis approximations, a single native `u64` word awakens simultaneously as a `56 + 8 = 64` world-operator bitboard, a ten-generation Klein throat zoom address, a borrow-free six-prime SWAR divider, and an overflow-free homogeneous spinor word!**

With this hardware–geometry closure, Chapter 38 (*The Observer Is the Ontological Universe*) reaches its **twentieth** ascending step—from substrate-free global `p ≡ *p`, Indra's Net, *Maya* projection, Zhuangzi's butterfly, Red Chamber awakening, divine play, historical ruin attractors, omniscient deadlock, memory-window spacetime Schur splitting, the port-free observer pentad, non-Abelian $\Omega\text{-FRACTRAN}$, the legless sphere on the static canvas, constant-rate Cayley dilation, trivalent `AURIC` focus, 3D True *Taiji* $64$-hexagram rotors, and the observer-relative time–entropy–energy ledger up to the four-mode `u64` `Octarcon-64` ALU isomorphism—handing the baton directly to Chapter 38's crowning twenty-first step **[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)**, where $\psi = \psi(\psi)$, $f(x) = x$, $\cos\theta = \theta$, `Quine`, and full compiler bootstrapping converge inside Lawvere's diagonal prism to unveil "quantum totality $\div$ defining constraint $=$ folded quotient $+$ manifest remainder" right before ascending **[Chapter 39, *The Grand Unified Mother Axiom (AXIOM-Ω)*](ch39-axiom-omega-grand-unification.md)**!

::: {.viz src="octarcon64-u64-hardware-alu-sandbox" height="620"}
Complete laboratory (`OMEGA//ALU-64`): rendering one `64`-bit hardware register simultaneously as a `64`-cell sphere and a clickable `8 × 8` bit array (`Bit 63 → Bit 0`), five progressive experiment cards (`omegamask64-world-operator-bitboard`, `kleinaddr64-ten-generation-throat-zoom`, `primeswar64-six-prime-single-cycle-alu`, `spinor64-overflow-free-vs-ieee754-f64`, `four-mode-u64-silicon-isomorphism-atlas`) step across modes `A / B / C / D`; the dual-lens toggle switches in place between `Exact Integer Bit Algebra & Lean Kernel Lens (LEAN ✓ / NUM)` and `Octarcon Silicon Hardware Reading Lens (MODEL)`; violet renders the `8` diagonal bits, octant header, guard bits, and `w` lane, cyan renders the `56` coherence bits, odd `6`-bit generations, prime-exponent lanes `2 / 5 / 11`, and `x, z` lanes, dim ink renders even `6`-bit generations, prime-exponent lanes `3 / 7 / 13` with the `[63:60]` step counter, and the `y` lane, magenta renders the parity bit and cleared / asymmetric bits, neutral ink renders axes and plates, amber is reserved for the active ALU cycle, clicked bit, and `#stageHandle`, and red is confined to the three `OPEN` boundaries in `#basis` and `#drawerEvidence` ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon], [@prob-ch38-unrelativized-p-vs-np-and-independence]).
:::
