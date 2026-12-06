# 15.2 Phase Kickback and the Binary Gears of the QFT {#sec-qft-phase-gears}

Whereas Grover's algorithm rotates states in a real two-dimensional plane, the Quantum Fourier Transform (QFT) and phase estimation wind relative phases around equatorial circles like meshed binary gears (Figure 15, Panel II).

::: {.viz src="phase-gears" preset="basis" height="500"}
**A row of gears, each half as fast.** $Q = 8$ with the single cell $x = 5$: each cell along the rail turns the three violet gears by $\frac{1}{2}$, $\frac{1}{4}$ and $\frac{1}{8}$ of a turn, and at $5$ they rest at $\pi$, $\frac{\pi}{2}$ and $\frac{5\pi}{4}$; frequency $k = 7$ uses all three, and the one cyan arrow of the chain points at their sum, $\frac{3\pi}{4}$. The spectrum is flat, every bar $\frac{1}{8}$. The actual circuit's positive-exponent action is given by [@thm-qft-circuit-action]; these animated gears illustrate its label convention.
:::

At the algebraic foundation of phase kickback lies the conjugation law of discrete Weyl shift and clock operators on $\mathbb{Z}_M$ ($M \ge 1$). Write $\omega_M = \exp(2\pi i / M)$; on $M \times M$ complex matrices define:

- **The diagonal clock matrix** $Z = \operatorname{diag}(\omega_M^j)$;
- **The cyclic shift matrix** $X$, acting on column vectors by downward cyclic shift $(X\psi)_i = \psi_{i - 1}$;
- **The Weyl displacement operator** $D(e, f) = X^e Z^f$ ($e, f \in \mathbb{Z}_M$).

Conjugating $D(c, d)$ by $D(a, b)$ kicks back a symplectic root-of-unity phase:

::: {.lemma #lemma-phase-kickback-weyl title="Weyl Displacement Conjugation and Phase Kickback" lean="D5/S3/Quantum/Algebra/WeylDisplacementConjugation.displacement_conjugation"}
Let $M \ge 1$. For all $a, b, c, d \in \mathbb{Z}_M$,

$$
D(a, b)\,D(c, d)\,D(a, b)^* = \omega_M^{b c - a d}\,D(c, d),
$$

where $bc - ad$ is evaluated in $\mathbb{Z}_M$ before taking its representative in $\{0, \dots, M-1\}$.
:::

::: proof
Since $X$ and $Z$ are unitary, $D(a, b) D(a, b)^* = I_M$. Commuting $D(c, d)$ past $Z^b$ and $X^a$ via $Z^b X^c = \omega_M^{bc} X^c Z^b$ and $X^a Z^d = \omega_M^{-ad} Z^d X^a$ collects the net phase $\omega_M^{bc - ad}$ and cancels $D(a, b)D(a, b)^*$. The full proof is checked by the Lean kernel.
:::


::: {.figure src="ch15-weyl-area"}
**Conjugation leaves only a phase, set by the area the two displacements span.** Take $M = 8$. On the left is the lattice $\mathrm{ZMod}\,8 \times \mathrm{ZMod}\,8$, horizontally the number of shifts $a$, vertically the number of clock steps $b$; the two cyan arrows $(a, b) = (2, 1)$ and $(c, d) = (1, 3)$ span a magenta parallelogram of oriented area $ad - bc = 5$. On the right is a phase clock with $8$ positions; the amber hand rests on $\omega_8^{3}$, since $bc - ad = -5 \equiv 3 \pmod 8$ ([@lemma-phase-kickback-weyl]). Reading the exponent as minus the oriented area is only a geometric reading of the determinant $bc - ad$; the position of the hand is checked directly with $8 \times 8$ matrices.
:::
Keep three details of [@lemma-phase-kickback-weyl] in mind: $bc - ad$ is reduced in $\mathbb{Z}_M$ before taking its representative in $\{0, \dots, M-1\}$; the positive exponent matches $\omega_M = \exp(+2\pi i / M)$, shift action $(X\psi)_i = \psi_{i-1}$, and order $X^e Z^f$; and the lemma supplies finite Weyl phase kickback only, while multi-qubit QFT circuit action and native gate counts are proved separately below.

Turning the gears into a circuit equality requires fixing both instruction order and binary labels. We consider the standard recursive QFT circuit — each layer executing a leading Hadamard, its ordered controlled-phase prefix, and the embedded recursive tail, followed by the disjoint bit-reversal SWAP network — indexed in big-endian binary order (most significant bit first) over $0, \dots, 2^q - 1$.

::: {.theorem #thm-qft-circuit-action title="Exact action of the actual QFT circuit on every complex vector" lean="D5/S3/Quantum/FourierCircuit/Correctness.circuit_action"}
For every qubit width $q \in \mathbb{N}$ and every complex vector $v \in \mathbb{C}^{2^q}$ (under any ambient oracle interpretation), the big-endian execution matrix $U$ of the recursive QFT circuit satisfies the exact equality (including global phase, without requiring normalization of $v$ or $q > 0$):

$$
(U v)(k) = (\mathcal F_+(v))(k) = \frac{1}{\sqrt{2^q}} \sum_{x=0}^{2^q-1} e^{+2\pi i k x / 2^q}\, v(x) \qquad (0 \le k < 2^q).
$$
:::

::: proof
Induction on width computes the circuit entries before the terminal swaps (with bit-reversed output labels), and the terminal SWAP network undoes that reversal, yielding the positive Fourier kernel scaled by $1/\sqrt{2^q}$. The full proof is checked by the Lean kernel.
:::

Execution and resource accounting observe the same concrete circuit; write $\delta(g, e) = 1$ when event $e$ equals native gate $g$ and $0$ otherwise.

::: {.theorem #thm-qft-native-event-count title="Every native event count of the same QFT circuit" lean="D5/S3/Quantum/FourierCircuit/Primitives/QFT/Source/Resources.qftSource_circuit_event_count"}
For every width $q \in \mathbb{N}$ and every native event $e$, the native gate counts of the same $q$-qubit recursive QFT circuit satisfy

$$
\operatorname{count}(e) = q\,\delta(H, e) + \binom{q}{2}\delta(\operatorname{controlledPhase}, e) + \lfloor q/2\rfloor\,\delta(\operatorname{SWAP}, e).
$$

Thus it uses exactly $q$ Hadamards, $\binom{q}{2}$ controlled phases, and $\lfloor q/2\rfloor$ SWAPs, with zero occurrences of every other event (including oracle events); all counts vanish at $q = 0$.
:::

::: proof
Each layer contributes one Hadamard and its prefix of controlled phases, width induction sums $q$ and $\binom{q}{2}$, and the terminal bit reversal adds $\lfloor q/2\rfloor$ SWAPs. The full proof is checked by the Lean kernel.
:::

At $q = 3$, this gives $3 + 3 + 1 = 7$ ideal native gates; at $q = 0$, the transform is the identity with zero gates. These counts exclude input loading, full classical readout, discrete gate-set synthesis, and hardware costs; the three-qubit product formula below illustrates this big-endian, positive-exponent convention by hand. The recursive circuit correctness and event-count proofs are transplanted from QudeLeap Team's [Lean-QuantumAlg](https://github.com/QudeLeap/Lean-QuantumAlg/tree/971dc8be8a153a116b6d7cd748f984d545861b00) (Apache 2.0 license).
