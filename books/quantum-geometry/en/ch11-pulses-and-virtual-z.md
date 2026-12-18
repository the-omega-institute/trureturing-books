# Chapter 11 Quantum Gates in Hardware: Microwave Pulse Area and Zero-Duration Virtual Z Gates {#quantum-gates-in-hardware-microwave-pulse-area-and-zero-duration-virtual-z-gates}

> *"A quantum state is a direction, and a quantum gate turns that direction; perhaps a gate can be understood as a geometric structure with area."*

Across our first ten chapters, we stripped away matrix mystique and restored every single-qubit gate to a rigid rotation on the unit sphere $S^2$ — or, in the even Clifford algebra $\mathrm{Cl}^+_{3,0}$, a rotor $U(\theta) = \cos(\theta/2) - \hat{I}\sin(\theta/2)$ driven by an oriented bivector area. Yet when a theorist trained on blackboard symbols first steps into a superconducting transmon lab or an NMR facility, no chip labeled "unitary matrix multiplier" is anywhere in sight. Instead, racks of arbitrary waveform generators (AWGs), local oscillators (LOs), and IQ mixers send tens-of-nanoseconds microwave voltage envelopes $\Omega(t)\cos(\omega_d t + \varphi)$ down coaxial lines into a dilution refrigerator.

**In real hardware, the epigraph's intuition — that a quantum gate is a geometric structure with area — turns out to be literal in two complementary ways:**

1. To rotate a qubit state about an equatorial axis ($X$ or $Y$), engineers apply a microwave drive resonant with the qubit transition; in the standard rotating-frame and rotating-wave physical model, the Bloch rotation angle is governed by the **pulse area under the microwave envelope** (see [@rem-rwa-pulse-area-literature] and [@rem-pulses-literature] below)!
2. Conversely, to rotate around the vertical energy axis ($Z$), how many nanoseconds of additional analog microwave pulse are needed in ideal pulse scheduling? **Zero!** The energy splitting fixes the $Z$ axis and free-precession frequency, while the drive's phase reference fixes the equatorial zero azimuth. Control software simply updates a passive phase register and offsets the drive phases of subsequent equatorial pulses — the **virtual $Z$ gate** scheduling protocol in superconducting hardware (see [@rem-virtual-z-scheduling-literature] and [@rem-pulses-literature] below).

This chapter builds the bridge between exact formal dynamics and hardware pulse physics: from matrix exponentials on eigenlines and the stationarity of energy eigenstates, through rotating-frame carrier cancellation and resonant pulse area, to an explicit trace error bound for ordered three-pulse kernels and the trace-duality identity linking state evolution to Heisenberg effect pullback.

::: {.figure src="ch11-overview"}
**Figure 11.** The chapter at a glance: Panel I is the rotating frame that turns with the carrier, Panel II is the area under the envelope equalling the turning angle on the sphere, and Panel III is a virtual $Z$ that sends no pulse and only shifts the phase of the pulses after it. Panel I looks down on the equatorial plane: the grey $x'$ axis turns about $z$ by $\omega_0 t$ (violet curved arrow) and the amber state rides along it, still in the rotating frame; in Panel II the magenta area under the envelope and the magenta sector are both $\pi/2$; in Panel III the violet dashed line is the $X$ written in the circuit, the solid violet line the $-Y$ actually sent, and the amber curved arrow the phase shift $-\lambda$, costing $0\,\mathrm{ns}$. The area law and virtual-$Z$ scheduling are literature results, not formalized in this book ([@rem-rwa-pulse-area-literature], [@rem-virtual-z-scheduling-literature]).
:::

## 11.1 Rotating Frames and Carrier Removal {#sec-rotating-frame-calibration}

In a superconducting quantum processor, a qubit begins with a static energy-splitting Hamiltonian (setting $\hbar = 1$):

$$
H_0 = \frac{1}{2}\omega_0 Z = \frac{1}{2}\omega_0 \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},
$$

with a typical transition frequency $\omega_0 / (2\pi) \approx 5\,\mathrm{GHz}$. Under ideal free evolution without a microwave drive, a Bloch vector with a nonzero transverse component precesses around the vertical $Z$ axis five billion times per second (one full revolution every $0.2\,\mathrm{ns}$). Vectors on the $Z$ axis remain stationary, including the energy eigenstates at the poles and the maximally mixed state at the origin.

To see how energy eigenstates behave under matrix exponentiation, we start with the general algebraic lemma in the Lean module `EnergyEigenstateStationarity`: whenever $Av = \mu v$, the matrix exponential $\exp(A)$ acts on $v$ simply as scalar multiplication by $e^\mu$.

::: {.lemma #lemma-exponential-on-eigenline title="Action of the Matrix Exponential on an Eigenvector" lean="D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.exp_mulVec_of_eigenvector"}
Let $A \in M_n(\mathbb{C})$ be a finite-dimensional complex matrix, $v \in \mathbb{C}^n$, and $\mu \in \mathbb{C}$. If $A v = \mu v$, then $\exp(A)\,v = e^\mu v$.
:::

::: proof
Induction gives $A^k v = \mu^k v$, and passing the continuous linear map $M \mapsto Mv$ through the power series $\exp(A) = \sum_{k=0}^\infty \frac{1}{k!}A^k$ yields the claim. The full proof is checked by the Lean kernel.
:::

Notice that [@lemma-exponential-on-eigenline] assumes neither Hermiticity of $A$ nor normalization of $v$ ($v = 0$ is allowed). Specializing to a Hermitian matrix $H = H^*$, a unit eigenvector $v^* v = 1$ with real eigenvalue $E \in \mathbb{R}$, and real time $t \in \mathbb{R}$ ($\hbar = 1$), the propagator $U = \exp((-it)H)$ multiplies $v$ by $e^{-itE}$. On the rank-one density matrix $\rho = v v^*$ ([`pureDensityState`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.pureDensityState)), the conjugate phases $e^{-itE} e^{+itE} = 1$ cancel identically, leaving the eigenstate stationary!

::: {.theorem #thm-hermitian-eigenstate-stationary title="Unitarity and Stationarity of Energy Eigenstate Density Matrices" lean="D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary"}
Let $H \in M_n(\mathbb{C})$ be finite-dimensional and Hermitian, $v \in \mathbb{C}^n$ a unit vector ($v^* v = 1$), and $E, t \in \mathbb{R}$ satisfy $H v = E v$. Setting $U = \exp(-itH)$ and $\rho = v v^*$, $U$ is unitary and $U \rho U^* = \rho$.
:::

::: proof
Since $(-it)H$ is skew-Hermitian, $U = \exp(-itH)$ is unitary; [@lemma-exponential-on-eigenline] gives $Uv = e^{-itE}v$, whence $U\rho U^* = (Uv)(Uv)^* = |e^{-itE}|^2 v v^* = \rho$. The full proof is checked by the Lean kernel.
:::

[@thm-hermitian-eigenstate-stationary] provides the stationary eigenstate anchor motivating the **rotating frame** in hardware control (Panel I of Figure 11; the standard continuous-time rotating-frame Hamiltonian reduction is recorded in [@rem-rotating-frame-carrier-literature]).

::: {.remark #rem-rotating-frame-carrier-literature title="Rotating-Frame Transformation and Carrier Cancellation (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** In the continuous-time Schrödinger model (see [@rem-pulses-literature]), under $H_0 = \frac{1}{2}\omega_0 Z$ the basis states $\lvert 0\rangle$ and $\lvert 1\rangle$ are stationary rays with eigenvalues $\pm\omega_0/2$ while equatorial states precess at angular frequency $\omega_0$. Defining the rotating-frame state via

$$
V(t) = e^{+i\omega_0 t Z / 2}, \qquad \lvert\psi_{\mathrm{rot}}(t)\rangle = V(t)\lvert\psi_{\mathrm{lab}}(t)\rangle,
$$

substituting $i\partial_t \lvert\psi_{\mathrm{lab}}\rangle = H_{\mathrm{lab}}(t)\lvert\psi_{\mathrm{lab}}\rangle$ yields the effective rotating-frame Hamiltonian

$$
H_{\mathrm{rot}}(t) = V(t) H_{\mathrm{lab}}(t) V(t)^* + i\dot{V}(t) V(t)^* = V(t) H_{\mathrm{lab}}(t) V(t)^* - \frac{1}{2}\omega_0 Z,
$$

where the frame term $-\frac{1}{2}\omega_0 Z = -H_0$ cancels the $5\,\mathrm{GHz}$ carrier Hamiltonian $H_0$ identically.
:::

::: {.viz src="pulse-area-virtual-z" preset="carrier" height="500"}
**In the lab frame the equator spins and the poles stay.** With no drive, the amber state leaves $\lvert +\rangle$ and goes round the violet $z$ axis once every $0.2\,\mathrm{ns}$, while the two white dots at the north and south poles do not move: they are the energy eigenstates of [@thm-hermitian-eigenstate-stationary]. The dashed line on the left is the carrier reference $\cos\omega_0 t$, which also runs through two cycles in $0.4\,\mathrm{ns}$.
:::

## 11.2 Resonant Drives and Pulse Area {#sec-resonant-pulse-area}

With the background carrier removed, the standard reduction of a resonant transverse microwave drive under the rotating-wave approximation (RWA) to a fixed-axis pulse-area integral is recorded below (Panel II of Figure 11; [@rem-rwa-pulse-area-literature]).

::: {.remark #rem-rwa-pulse-area-literature title="Resonant Microwave Drive and the RWA Pulse-Area Law (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** In an isolated two-level model (for modeling premises and citations, see [@rem-pulses-literature]), apply a resonant transverse microwave drive ($\omega_d = \omega_0$) with real envelope $\Omega(t)$ and phase $\varphi$:

$$
H_{\mathrm{drive}}^{\mathrm{lab}}(t) = \Omega(t)\cos(\omega_0 t + \varphi)\,X.
$$

Conjugating by $V(t) = e^{+i\omega_0 t Z/2}$ via $V(t) X V(t)^* = \cos(\omega_0 t) X - \sin(\omega_0 t) Y$ and expanding product-to-sum identities splits the drive into a counter-rotating term oscillating at $2\omega_0 / (2\pi) \approx 10\,\mathrm{GHz}$ and a co-rotating term fixed at azimuth $\varphi$ on the equator. Under resonance ($\omega_d = \omega_0$), two-level isolation, and the **rotating-wave approximation (RWA)**, dropping the rapid $2\omega_0$ oscillation gives the effective rotating-frame Hamiltonian:

$$
H_{\mathrm{rot}}(t) = \frac{1}{2}\Omega(t)\bigl(\cos\varphi\, X + \sin\varphi\, Y\bigr).
$$

(Writing $I(t) = \Omega(t)\cos\varphi$ and $Q(t) = \Omega(t)\sin\varphi$ alongside a general detuning $\Delta(t) = \omega_0 - \omega_d$, the linear combination $\frac{1}{2}(I\sigma_x + Q\sigma_y + \Delta\sigma_z)$ expands entrywise in $M_2(\mathbb{C})$ as $\frac{1}{2}\begin{pmatrix} \Delta & I - iQ \\ I + iQ & -\Delta \end{pmatrix}$, whose diagonal vanishes at exact resonance $\Delta = 0$.)

Whenever the drive phase $\varphi$ is held constant over $t \in [0, T]$, the generator $H_{\mathrm{rot}}(t)$ points along the **same fixed equatorial axis** $\vv{n}_\varphi = (\cos\varphi, \sin\varphi, 0)$ at every instant, so $[H_{\mathrm{rot}}(t_1), H_{\mathrm{rot}}(t_2)] = 0$ for all $t_1, t_2 \in [0, T]$. No Dyson time-ordering series is needed, and the propagator integrates directly to

$$
U_{\mathrm{rot}}(T) = \exp\Bigl(-i\int_0^T H_{\mathrm{rot}}(t)\,dt\Bigr) = \exp\Bigl(-\frac{i}{2}\theta\bigl(\cos\varphi\, X + \sin\varphi\, Y\bigr)\Bigr) = R_\varphi(\theta), \qquad \theta = \int_0^T \Omega(t)\,dt,
$$

so in this idealized fixed-axis RWA model the Bloch rotation angle $\theta$ equals the **integrated pulse area** under the envelope (an area of $\pi/2$ executes a quarter-turn, and an area of $\pi$ executes a half-turn bit flip).
:::

::: {.figure src="ch11-lab-spiral"}
**One quarter-turn: a spiral in the lab frame, a single meridian arc in the rotating frame.** Left: the amber path leaves the north pole and winds round the violet $z$ axis, turn after turn, down to the equator. Right: during the same pulse the amber state only runs down a meridian from the north pole to $-y$, about the violet $X$ axis. Schematic: the $25\,\mathrm{ns}$ pulse holds $125$ carrier cycles, of which the picture draws $6$. The rotating frame and the area law are literature results, not formalized in this book ([@rem-rwa-pulse-area-literature]).
:::

This effective hardware picture echoes the epigraph's geometric intuition: a quantum state is a spherical direction, while a resonant control pulse acts in the time domain through an envelope of definite integrated area ([@rem-rwa-pulse-area-literature]).

::: {.viz src="pulse-area-virtual-z" preset="quarter" height="500"}
**Area $\pi/2$, a quarter turn.** A square pulse of $10\,\mathrm{MHz}$ for $25\,\mathrm{ns}$: the magenta area on the left is $\pi/2$; on the right the amber state leaves the north pole and turns about the violet $X$ axis through a magenta sector of the same size, stopping on the equator with $P(0) = 1/2$. The area law is a literature result ([@rem-rwa-pulse-area-literature]), not formalized in this book.
:::

### 11.2.1 Cancellation of the Fast Term: From the Actual Path to Integral Action {#sec-rwa-integral-action}

The area law describes the fixed-axis average model exactly; to bound its spectral-norm distance from the actual laboratory propagator, we apply the integral-action method of Burgarth, Facchi, Gramegna, and Yuasa ([arXiv:2111.08961v2](https://arxiv.org/abs/2111.08961v2), Lemma 1 and §3.3.1), extended here to exact resonance with arbitrary fixed phase $\varphi$ (a mathematical application of a literature method, **not an additional Lean-verified entry in this book**).

Set $\hbar = 1$, exact resonance $\omega = \omega_0 = \omega_d > 0$, and a $C^1$ real envelope $\Omega$ on $[0, T]$ with $|\Omega(s)| \le M$. By the nonautonomous Dyson–Phillips construction in `D5/S3/Quantum/Analysis/NonautonomousDysonPhillips.lean` of the [pinned source repository](trureturing:), the time-dependent laboratory generator $H_{\mathrm{lab}}(s) = \frac{\omega}{2}Z + \Omega(s)\cos(\omega s + \varphi)X$ generates a unique unitary mild propagator $U_{\mathrm{lab}}$. Passing to the rotating frame $U_2(t) = e^{i\omega t Z/2} U_{\mathrm{lab}}(t)$ splits its generator into the average plus counter-rotating terms $H_2(s) = H_1(s) + \Delta(s)$, where the average path is precisely the pulse-area exponential $U_1(t) = \exp\bigl[-\frac{i}{2}\bigl(\int_0^t \Omega(s)\,ds\bigr)(\cos\varphi\,X + \sin\varphi\,Y)\bigr]$.

The key mechanism is integrating the fast primitive $P(t) := \int_0^t \Delta(s)\,ds$ by parts: although the instantaneous amplitude $\norm{\Delta(s)} = |\Omega(s)|/2$ does not shrink with $\omega$, its primitive is controlled in spectral norm at $O(1/\omega)$ by the endpoints and total envelope variation:

$$
\norm{P(t)} = \frac{1}{2}\left|\int_0^t \Omega(s)e^{i(2\omega s + \varphi)}\,ds\right| \le \frac{2M + \int_0^T |\Omega'(s)|\,ds}{4\omega} =: K_T.
$$

Substituting into the reusable integral-action bound $\norm{U_2(t) - U_1(t)} \le \norm{P(t)} + \int_0^t \norm{P(s)}(\norm{H_1(s)} + \norm{H_2(s)})\,ds$ with $\norm{H_1(s)} + \norm{H_2(s)} \le \frac{3}{2}|\Omega(s)|$ gives, for **every** $t \in [0, T]$, the uniform spectral-norm estimate (equally bounding $\norm{U_{\mathrm{lab}}(t) - V(t)^* U_1(t)}$):

$$
\norm{U_2(t) - U_1(t)} \le \frac{2M + \int_0^T |\Omega'(s)|\,ds}{4\omega}\left(1 + \frac{3}{2}\int_0^T |\Omega(s)|\,ds\right).
$$

**Cancellation occurs under integration:** raising the carrier frequency $\omega$ with the envelope and finite window fixed suppresses the RWA error as $O(1/\omega)$, though equal pulse areas alone do not determine the actual laboratory propagator. In dimensionless time units, choosing $T = 1$ and $\Omega(s) = 1 + s$ ($M = 2$, $\int_0^1 |\Omega'| = 1$, $\int_0^1 |\Omega| = 3/2$) yields the uniform bound $\frac{5}{4\omega}(1 + \frac{9}{4}) = \frac{65}{16\omega}$ for all $t \in [0, 1]$ and any fixed $\varphi$ (in physical units, angular frequencies rather than Hz must be used, making the bound dimensionless).

Scope boundary: this comparison assumes an isolated, exactly resonant two-level system with a $C^1$ envelope (excluding switching-jump square pulses, phase modulation, detuning, and higher-level leakage); it estimates the spectral-norm distance between unitary propagators, distinct from the Frobenius-norm real-trace bound for `pulse0` below and from experimental gate infidelity.

## 11.3 Ordered Pulses and an Error Bound {#sec-ordered-pulse-control}

When three distinct generators $A, B, C$ are applied sequentially in finite steps $t > 0$ rather than along a single commuting axis, higher-order noncommuting corrections appear.

::: {.viz src="pulse-area-virtual-z" preset="order" height="500"}
**The same two pulses, swapped, end elsewhere.** Two square pulses of area $\pi/2$, first about $X$, then about $Y$: the north pole goes to $-y$; the white dashed path, $Y$ first and then $X$, goes to $+x$. This is only a numerical picture of two noncommuting turns, not the kernel bound of [@prop-ordered-pulse-error] below.
:::

The north pole is only one possible input to this order comparison. The two pulse axes themselves can also be varied while holding the two pulse areas fixed. The following theorem gives the largest separation and the input directions that attain it.

::: {.theorem #thm-two-pulse-order-geometry title="Sharp Bloch-Sphere Separation for Two Pulse Orders" lean="D5/S3/Quantum/Dynamics/TwoPulseOrder.order_geometry"}
Let $\vv{u},\vv{v}$ be unit axes and $\alpha,\beta$ the two rotation angles. Write the Hamilton quaternion lifts as $A=\cos(\alpha/2)+\vv{u}\sin(\alpha/2)$ and $B=\cos(\beta/2)+\vv{v}\sin(\beta/2)$. Set $P=BA$, $Q=AB$ and $C=\overline P Q$. Put $\vv{w}=\operatorname{Im}C$ and
$$
t=\sin^2(\alpha/2)\sin^2(\beta/2)\bigl(1-(\vv{u}\cdot\vv{v})^2\bigr).
$$
For every unit Bloch input $\vv{x}$, the squared distance between the two outputs is
$$
D(\vv{x})^2=4\bigl(\norm{\vv{w}}^2-(\vv{w}\cdot\vv{x})^2\bigr).
$$
The maximum is $16t(1-t)$, attained exactly at $\vv{w}\cdot\vv{x}=0$. If $\vv{w}\ne 0$, zero distance occurs exactly at the two unit inputs parallel to $\vv{w}$. Every input gives zero distance when $t=0$ or $t=1$. The corresponding relative lifts are $1$ and $-1$.
:::

::: proof
The ordered outputs are $P\vv{x}\overline P$ and $Q\vv{x}\overline Q$. Multiplying their difference on the left by $\overline P$ and on the right by $Q$ preserves the norm and gives $C\vv{x}-\vv{x}C$. This commutator is the pure quaternion $2\vv{w}\times\vv{x}$. The squared norm of $Q-P$ is $4t$, which gives $\operatorname{Re}C=1-2t$ and $\norm{\vv{w}}^2=4t(1-t)$. The full proof is checked by the Lean kernel.
:::

For the two perpendicular quarter-turns pictured above, $\vv{w}=(-\vv{e}_1+\vv{e}_2+\vv{e}_3)/2$. The north-pole outputs are separated by $\sqrt2$. The input $(\vv{e}_1+\vv{e}_2)/\sqrt2$ is perpendicular to $\vv{w}$ and gives the maximum separation $\sqrt3$. Two half-turns about perpendicular axes give $C=-1$, so their two ordered lifts induce the same Bloch rotation. The scalar phase and probe dependence also appear in equations (19)–(28) and Appendix A of Aslanbaş, Alkan and Karpat's analysis of switch concurrence. [Aslanbaş–Alkan–Karpat](https://arxiv.org/abs/2609.00168v1)

::: {.theorem #thm-two-pulse-fixed-area-optimum title="Optimal Axis and Input at Fixed Pulse Areas" lean="D5/S3/Quantum/Dynamics/TwoPulseOrder.fixed_area_optimum"}
Fix $\alpha,\beta$ and the first unit axis $\vv{u}$. Set $\lambda=\sin^2(\alpha/2)\sin^2(\beta/2)$ and $m=\min(\lambda,1/2)$. As the second unit axis varies, $t$ ranges over $[0,\lambda]$. The maximum squared separation over both the second axis and the unit input is $16m(1-m)$.

If $\lambda=0$, every axis and input pair attains the maximum. If $0<\lambda\le 1/2$, the maximizing second axes are perpendicular to $\vv{u}$. If $\lambda>1/2$, they satisfy $(\vv{u}\cdot\vv{v})^2=1-1/(2\lambda)$. In the two positive branches, the input must also be perpendicular to the relative vector $\vv{w}$ for that axis pair.
:::

::: proof
Given a unit vector perpendicular to $\vv{u}$, a normalized linear combination with $\vv{u}$ realizes any dot product in $[-1,1]$. Thus every $t$ in $[0,\lambda]$ occurs. The maximum over inputs for each axis pair is $16t(1-t)$ by [@thm-two-pulse-order-geometry]. This quadratic increases up to $t=1/2$ and decreases afterward, giving $t=m$ and the stated equality conditions. The full proof is checked by the Lean kernel.
:::

### Repeating the two orders

Repeat $A$ then $B$ for $n$ rounds, and compare with repeating $B$ then $A$ for the same number of rounds. The two lifts are $P^n$ and $Q^n$. Their single-round lifts have the same real part
$$
a=\cos(\alpha/2)\cos(\beta/2)-(\vv{u}\cdot\vv{v})\sin(\alpha/2)\sin(\beta/2).
$$

::: {.theorem #thm-repeated-two-pulse-geometry title="Sharp Bloch Separation at Every Pulse Horizon" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.repeated_order_geometry D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.repeated_order_phase"}
If $a=\pm 1$, then $P=Q=a$ and the two output maps agree every round. If $-1<a<1$, set $\theta=\arccos a$ and $\gamma=t/(1-a^2)$. The maximum squared chord over unit inputs after $n$ rounds is
$$
F_n=16\tau_n(1-\tau_n),\qquad \tau_n=\gamma\sin^2(n\theta),\qquad 0\le\gamma\le1.
$$
It is attained by any unit input perpendicular to the imaginary part of $\overline{P^n}Q^n$.
:::

::: proof
The imaginary parts of $P$ and $Q$ have equal norm $\sin\theta$, and $4t=\norm{Q-P}^2$. Thus $\gamma$ is the square of half the chord between their normalized imaginary directions. The power formula in each quaternion plane multiplies its imaginary part by $\sin(n\theta)/\sin\theta$. This gives $\norm{Q^n-P^n}^2=4\tau_n$. The relative lift then has real part $1-2\tau_n$. The commutator calculation in [@thm-two-pulse-order-geometry] gives the sharp chord formula.
:::

::: {.theorem #thm-repeated-two-pulse-horizons title="Agreement and the Range Across Repetition Counts" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.phase_amplitude_eq_one_iff D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.rational_agreement_horizons D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.rational_maximal_chord_range D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.irrational_agreement_iff D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.irrational_maximal_chord_closure D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.irrational_maximal_chord_attainment"}
The outputs coincide for every input after $n$ rounds exactly when $\tau_n\in\{0,1\}$. If $\gamma=0$, this holds for every $n$, so the first positive coincidence occurs at one round. When $0<\gamma<1$, it holds exactly when $n\theta$ is an integer multiple of $\pi$. At $\gamma=1$ it holds when $n\theta$ is an integer multiple of $\pi/2$. At unit amplitude the imaginary directions of the two single-round lifts are opposite. For the pulse lifts this occurs exactly when both pulses are half-turns and the two axes are nonparallel.

If $\theta/\pi=p/q$ in lowest terms, the exact values of $F_n$ are obtained by substituting $\gamma\sin^2(j\pi/q)$ for $\tau_n$ with $j=0,\ldots,q-1$. Multiplication by $p$ permutes these residues. For $\gamma>0$, the first positive coincidence occurs at $q$ when $\gamma<1$ and at $q/\gcd(q,2)$ when $\gamma=1$.

If $\theta/\pi$ is irrational, the phases are dense modulo $\pi$. Continuity gives the whole interval $[0,16m(1-m)]$ as the closure of the squared chord maxima, with $m=\min(\gamma,1/2)$. When $\gamma>0$, every positive round count gives a nonzero maximum. For $0<\gamma\le1/2$ the upper endpoint would require $\sin^2(n\theta)=1$, which would make $\theta/\pi$ rational. For $1/2<\gamma<1$ the upper endpoint occurs precisely at $\sin^2(n\theta)=1/(2\gamma)$, at most once. When $\gamma=1$, the equality would force $n\theta$ to be an odd multiple of $\pi/4$, so the endpoint is unattained.
:::

::: proof
The half-turn condition follows from the geometry. The sum of the imaginary parts is twice
$$
\cos(\beta/2)\sin(\alpha/2)\vv{u}+\cos(\alpha/2)\sin(\beta/2)\vv{v}.
$$
At $\gamma=1$ both sine factors are nonzero and the axes are linearly independent, so both cosine factors must vanish.

The chord formula vanishes at $\tau_n=0$ or $1$. For positive amplitude, the first root is a multiple of $\pi$ in the phase $n\theta$. The second root occurs at unit amplitude and an odd multiple of $\pi/2$. For a reduced rational phase the rotation visits the entire denominator grid. For an irrational phase the continuous function $\sin^2$ sends the dense orbit to a dense subset of $[0,1]$. The parabola $16\tau(1-\tau)$ has its unique maximum on $[0,\gamma]$ at $m$. At positive amplitude an endpoint equality at two distinct counts would force their sum or difference times $\theta$ to be a multiple of $\pi$.
:::

The chapter’s perpendicular quarter-turns give $a=1/2$ and $\gamma=1/3$. Their largest squared chords repeat as $0,3,3$, beginning with zero rounds. For a shorter coincidence relative to the denominator, take pulse areas $\alpha=\beta=\pi$ and axes with $\vv{u}\cdot\vv{v}=-1/\sqrt2$. Then $\theta=\pi/4$ and $\gamma=1$. One round gives squared separation $4$ at a maximizing probe. After two rounds the lifts are opposite and the outputs agree at every probe.

When the repetition count is unknown, the probe can still be chosen in advance. Write $P=a+\vv{p}$ and $Q=a+\vv{q}$, where $\vv{p},\vv{q}$ are their imaginary parts. Equality at each round imposes an orthogonality condition through the origin. Taken together, these conditions determine when one probe is optimal at every round.

::: {.theorem #thm-repeated-two-pulse-common-probe title="Two Rounds Determine the Common Optimal Probes" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.common_probe_iff D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.common_probe_classification"}
A unit pure probe attains the maximum chord at every repetition count exactly when it does so after both one and two rounds. Equivalently, it is perpendicular to both $a(\vv{q}-\vv{p})$ and $\vv{p}\times\vv{q}$.

If $\vv{p}=\vv{q}$, or if $a=0$ and $\vv{p}=-\vv{q}$, every unit probe qualifies. In the remaining cases with $a=0$ or $\vv{p}\times\vv{q}=0$, the probes form the great circle perpendicular to the first-round normal, and the first round suffices. If both $a$ and $\vv{p}\times\vv{q}$ are nonzero, the only probes are the two opposite directions along $\vv{p}+\vv{q}$. Each single round admits additional probes.
:::

::: {.proof #pf-repeated-two-pulse-common-probe}
Write the two lift powers as $c_n+s_n\vv{p}$ and $c_n+s_n\vv{q}$. The imaginary part of their relative lift is $c_ns_n(\vv{q}-\vv{p})-s_n^2(\vv{p}\times\vv{q})$. Subtracting $4a^2$ times the first-round normal from the second gives $-2a(\vv{q}-\vv{p})$. The first-round normal then recovers the cross-product condition. The imaginary parts have equal length, so their sum is perpendicular to both their difference and their cross product. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-repeated-two-pulse-universal-rounds title="The Unique Pair of Rounds That Works for Every Pulse Pair" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.universally_certifying_pair_iff"}
Choose two nonnegative integer repetition counts $m<n$. The implication from optimality at both chosen counts to optimality at every count holds for all pulse pairs and unit pure probes if and only if $m=1$ and $n=2$.
:::

::: {.proof #pf-repeated-two-pulse-universal-rounds}
When $a$ and $\vv{p}\times\vv{q}$ are nonzero, the [two-round criterion](lean:D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.pair_certifies_iff) gives both constraints exactly when the imaginary parts of $P^m$, $P^n$ and $P^{n-m}$ are all nonzero. For any $n\ge3$, orthogonal axes with equal pulse areas can give $a=\cos(\pi/n)$ while keeping the constraints independent. Then $P^n=-1$ and every probe is optimal at round $n$. Every probe is also optimal at round zero. The full proof is checked by the Lean kernel.
:::

For this section’s perpendicular quarter-turns, the two common probes can therefore be chosen in advance. Their directions are $\pm(\vv{e}_1+\vv{e}_2)/\sqrt{2}$.

In the Lean module `OrderedThreePulseTrace`, for a finite decidable index type $I$, a complex matrix $X \in M_I(\mathbb{C})$, and real parameter $s \in \mathbb{R}$, define the integrated kernel

$$
\operatorname{pulse0}(X, s) = \int_0^1 \exp\bigl(s r i X\bigr)\,X\,dr.
$$

The next frozen proposition gives the exact $s = 0$ and $s \neq 0$ formulas for `pulse0` together with an explicit $(5/4)L^5 t^2$ bound on the real trace deviation of three ordered kernels when $A, B, C \in M_I(\mathbb{R})$ are real symmetric matrices with **Frobenius** norms at most $L \ge 0$.

::: {.proposition #prop-ordered-pulse-error title="Closed Form and Real-Trace Error Bound for Three Ordered Pulse Kernels" lean="D5/S3/Quantum/Dynamics/OrderedThreePulseTrace.ordered_three_pulse_real_trace_bound"}
Let $I$ be a finite index set, $A, B, C \in M_I(\mathbb{R})$ real symmetric matrices with Frobenius norms $\norm{A}_F, \norm{B}_F, \norm{C}_F \le L$ ($L \ge 0$), and $A_{\mathbb{C}}, B_{\mathbb{C}}, C_{\mathbb{C}} \in M_I(\mathbb{C})$ their complexifications. Then for every $t > 0$:

1. For all $X \in M_I(\mathbb{C})$, $\operatorname{pulse0}(X, 0) = X$;
2. For all $X \in M_I(\mathbb{C})$ and $s \neq 0$, $\operatorname{pulse0}(X, s) = (si)^{-1}(\exp(siX) - I)$;
3. The real part of the ordered three-kernel trace satisfies
   $$
   \Bigl|\operatorname{Re}\Tr\bigl(\operatorname{pulse0}(A_{\mathbb{C}}, t)\,\operatorname{pulse0}(B_{\mathbb{C}}, t)\,\operatorname{pulse0}(C_{\mathbb{C}}, t)\bigr) - \Tr(A B C)\Bigr|
   \le \frac{5}{4}\,L^5\,t^2.
   $$
:::

::: proof
Claims 1 and 2 follow directly from integrating over $[0, 1]$ and the fundamental theorem of calculus. For claim 3, expanding each factor as $X_{\mathbb{C}} + \frac{it}{2}X_{\mathbb{C}}^2 + R_2$ makes the first-order terms $i\frac{t}{2}(\Tr(A^2BC)+\Tr(AB^2C)+\Tr(ABC^2))$ purely imaginary because $A, B, C$ are real symmetric, so $\operatorname{Re}\Tr(\cdots)$ cancels them identically; bounding the $O(t^2)$ remainder via $\norm{X}_{\mathrm{op}} \le \norm{X}_F \le L$ gives $\frac{5}{4}L^5 t^2$. The full proof is checked by the Lean kernel.
:::

Notice the geometric reason why the trace error scales as $O(t^2)$ rather than $O(t)$: for real symmetric generators $A, B, C$, the first-order drift is purely imaginary, so taking the real part $\operatorname{Re}\Tr(\cdots)$ projects out the $O(t)$ term orthogonally! Keep the mathematical contract of [@prop-ordered-pulse-error] clear: `pulse0` is an integrated exponential-times-matrix kernel (where `NormedSpace.exp` uses the local L2 operator norm while the hypotheses bound Frobenius norms), not a unitary propagator, microwave envelope, or hardware gate fidelity.

::: {.figure src="ch11-trace-order"}
**The first-order drift is all imaginary; the real deviation starts at second order.** On log-log axes, the magenta line is the imaginary part of the trace of the three ordered pulse kernels, growing like $t$ for small $t$, with slope tending to $1$ as $t \to 0$; the cyan line is the deviation of the real part from $\Tr(ABC)$, growing like $t^2$ for small $t$, with slope tending to $2$ as $t \to 0$; the dashed green line is the bound $\frac{5}{4}L^5 t^2$ of [@prop-ordered-pulse-error], and the cyan line stays below it. The matrices are three real symmetric $2\times 2$ matrices of Frobenius norm $1$ ($L = 1$); the two curves are numerical results.
:::

## 11.4 Virtual Z and Phase-Reference Updates {#sec-virtual-z-phase-reference}

In contrast to equatorial rotations implemented via nonzero-duration microwave envelopes ([@rem-rwa-pulse-area-literature]), superconducting hardware executes **virtual $Z$ gates** with zero additional analog pulse duration via axial conjugation and a software phase register (Panel III of Figure 11; the conjugation identities and sign conventions are recorded in [@rem-virtual-z-scheduling-literature]).

::: {.viz src="pulse-area-virtual-z" preset="vz" height="500"}
**A virtual $Z$: $0\,\mathrm{ns}$, a phase shift, the same readout.** From $\lvert +\rangle$ the circuit is $Z(90^\circ)$ and then $X(\pi/2)$. The violet mark on the left is $0\,\mathrm{ns}$ wide and the pulse goes out at $\varphi - \lambda = -90^\circ$ ($-Y$): the solid path turns about $-Y$ to the north pole; the white dashed path takes the circuit literally, turning about the vertical axis to $+y$ and then about $X$ to the north pole. Both end at the north pole with the same cyan shadow, $P(0) = 1$ ([@rem-virtual-z-scheduling-literature], a literature result not formalized in this book).
:::

::: {.remark #rem-virtual-z-scheduling-literature title="Single-Qubit Axial Conjugation Identity and Passive Virtual-Z Phase-Register Scheduling (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** For an axial rotation $R_z(\lambda) = \exp(-i\lambda Z/2) = \operatorname{diag}(e^{-i\lambda/2}, e^{+i\lambda/2})$ and an equatorial drive gate $R_\varphi(\theta) = \exp\bigl[-\frac{i}{2}\theta(\cos\varphi\, X + \sin\varphi\, Y)\bigr]$, the relations $R_z(\lambda) X R_z(-\lambda) = \cos\lambda\, X + \sin\lambda\, Y$ and $R_z(\lambda) Y R_z(-\lambda) = -\sin\lambda\, X + \cos\lambda\, Y$ yield both the axial conjugation identity and the right-commutation identity (for hardware scheduling citations, see [@rem-pulses-literature]):

$$
R_z(\lambda)\,R_\varphi(\theta)\,R_z(-\lambda) = R_{\varphi + \lambda}(\theta) \quad\Longleftrightarrow\quad R_\varphi(\theta)\,R_z(\lambda) = R_z(\lambda)\,R_{\varphi - \lambda}(\theta).
$$

To implement virtual $Z$ gates without sign ambiguity, control software distinguishes the **passive frame offset** from the **physical drive phase replacement**:

1. **Conjugation identity and the passive frame register $\phi_{\mathrm{frame}}$**: The conjugation identity $R_z(\lambda) R_\varphi(\theta) R_z(-\lambda) = R_{\varphi + \lambda}(\theta)$ shows that rotating the reference frame actively by $+\lambda$ around $Z$ carries an axis at azimuth $\varphi$ to azimuth $\varphi + \lambda$ (for instance, at $\lambda = \pi/2$ and $\varphi = 0$, conjugating $R_0(\theta) = R_x(\theta)$ yields $R_{\pi/2}(\theta) = R_y(\theta)$). In control software, each virtual $R_z(\lambda)$ instruction increments a **passive frame phase register** by
   $$
   \phi_{\mathrm{frame}} \longmapsto \phi_{\mathrm{frame}} + \lambda.
   $$
2. **Commuting a preceding $R_z(\lambda)$ to final $Z$ readout uses $\varphi_{\mathrm{phys}} = \varphi - \phi_{\mathrm{frame}}$**: When an active gate $R_z(\lambda)$ precedes a subsequent equatorial pulse $R_\varphi(\theta)$ in a circuit (acting first on the ket from the right), omitting the physical $Z$ pulse and pushing $R_z(\lambda)$ to the left past $R_\varphi(\theta)$ toward a final $Z$-basis measurement uses the right-commutation identity $R_\varphi(\theta)\,R_z(\lambda) = R_z(\lambda)\,R_{\varphi - \lambda}(\theta)$. Under the fixed physical drive convention $R_\varphi(\theta) = \exp\bigl[-\frac{i}{2}\theta(\cos\varphi\, X + \sin\varphi\, Y)\bigr]$, incrementing $\phi_{\mathrm{frame}} \mapsto \phi_{\mathrm{frame}} + \lambda$ maps a logical gate angle $\varphi$ to the **physical microwave drive phase**
   $$
   \varphi_{\mathrm{phys}} = \varphi - \phi_{\mathrm{frame}} \qquad (\text{a single-step shift }\varphi \longmapsto \varphi - \lambda),
   $$
   while rotating subsequent equatorial readout axes by the same relative shift; the accumulated $R_z(\phi_{\mathrm{frame}})$ pushed to the end of the circuit leaves final $Z$-basis projectors $\lvert b\rangle\langle b\rvert$ ($b \in \{0, 1\}$) invariant (compare [@thm-hermitian-eigenstate-stationary]), realizing **zero additional analog pulse duration** ($\Delta t_{\mathrm{analog}} = 0$) in ideal pulse scheduling.
3. **Observable sign check on $\lvert +\rangle$**: Preparing $\lvert +\rangle = (\lvert 0\rangle + \lvert 1\rangle)/\sqrt{2}$, applying $R_z(\pi/2)$ followed by $R_x(\pi/2) = R_0(\pi/2)$, and measuring in the $Z$ basis gives
   $$
   R_x(\pi/2)\,R_z(\pi/2)\lvert +\rangle = R_z(\pi/2)\,R_{-\pi/2}(\pi/2)\lvert +\rangle = e^{-i\pi/4}\lvert 0\rangle,
   $$
   with outcome probability $P(0) = 1$: omitting $R_z(\pi/2)$ and setting $\varphi_{\mathrm{phys}} = -\pi/2$ ($-Y$ pulse) rotates $\lvert +\rangle$ to $\lvert 0\rangle$ ($P(0) = 1$), whereas $+\pi/2$ ($+Y$ pulse) would rotate $\lvert +\rangle$ to $\lvert 1\rangle$ ($P(0) = 0$).
:::

Keep the angles and axes of both resonant pulses fixed, and compare the two orderings in a common Bloch frame. At each candidate slot, choose one ideal axial rotation $Z$ once for all inputs. The worst error is the maximum squared output chord over unit Bloch inputs.

::: {.theorem #thm-virtual-z-pulse-order title="Error removable by virtual Z after reversing two pulses" lean="D5/S3/Quantum/Dynamics/PulseControl/VirtualZCorrection.virtualZ_correction"}
Let $u,v$ be unit equatorial axes and $n$ the north-pole unit axis. Write the two unit pulse quaternions as $A=c_a+s_a u$ and $B=c_b+s_b v$, using their half-angle cosines and sines. The target word is $P=BA$ and the reversed word is $Q=AB$. Set
$$
a_\pm=c_a c_b\pm s_a s_b(u\cdot v),\qquad
z=-s_a s_b(u\times v)\cdot n.
$$
The original worst squared error is $16z^2(1-z^2)$. Optimizing the axial rotation in either $ZAB$ or $ABZ$ gives a minimum of $16z^2(1-z^2-a_-^2)$. Optimizing in $AZB$ gives $16z^2(1-z^2-a_+^2)$.

For any fixed corrected word $R$, let $D=P^*R$. The squared output chord at unit input $x$ is
$$
4\bigl(1-\operatorname{Re}(D)^2-(\operatorname{Im}(D)\cdot x)^2\bigr).
$$
The maximum occurs exactly at inputs perpendicular to $\operatorname{Im}(D)$. If that vector vanishes, every input attains the maximum.

Two equal axial rotations, one at each end, always correct the reversed word. If $z^2$ is zero or one, the original words already give the same channel. When $0<z^2<1$, one insertion suffices if both pulses are half-turns modulo $2\pi$. Every other case with $0<z^2<1$ needs two insertions.
:::

For phase selection, move the target and the correction into one relative quaternion. Project it onto the plane spanned by $1$ and $n$. The length of this projection is the largest absolute scalar overlap with an axial unit quaternion. To find a maximizing input, use $D=P^*R$ in the common input frame. For exact correction at both ends, normalize $a_-+zn$ to obtain $W$. Then $WQW=P$. If the quantity to normalize vanishes, take $W=1$.

For two quarter-turns about axes separated by $60^\circ$, reversing their order gives a worst squared error of $39/16$. With one virtual $Z$, the minimum is $9/4$ in either end slot and $3/4$ in the middle.

::: {.viz src="pulse-area-virtual-z" preset="sign" height="500"}
**Shift the phase the wrong way and you land on the opposite pole.** The same circuit, but the pulse goes out at $\varphi + \lambda = +90^\circ$ ($+Y$): the solid path turns about $+Y$ to the south pole, $P(0) = 0$, while the white dashed path, what the circuit means, still ends at the north pole.
:::

At the operator-algebraic level, pushing a state forward by $t$ discrete channel steps (Schrödinger picture) versus pulling the measurement effect back by $t$ adjoint iterates (Heisenberg picture) is certified by the trace-duality identity below. The phase-reference update above is its unitary-conjugation special case; an arbitrary channel's pullback need not be realizable by a phase register.

::: {.figure src="ch11-two-pictures"}
**Push the state, or pull the readout back: the same angle, the same reading.** Left: the amber state turns about the violet axis to a new place while the readout direction (the north pole) stays put. Right: the amber state stays and the grey readout direction turns back by the same angle. The cyan arcs on both sides are the same angle $\alpha$, so the chance of reading $\lvert 0\rangle$ is the same. This is the special case of [@cor-frame-pullback-readout] for a single unitary turn.
:::

::: {.corollary #cor-frame-pullback-readout title="Observer Pullback Trace Identity Across Discrete Channel Iterations" lean="D5/S3/Quantum/Dynamics/ObserverPullbackTraceIdentity.observer_pullback_trace_identity"}
Let $\Phi$ be a finite-dimensional $d$-level quantum channel (CPTP) and $\Phi^*$ a completely positive map satisfying trace duality

$$
\Tr\bigl(\Phi(X)\,E\bigr) = \Tr\bigl(X\,\Phi^*(E)\bigr) \qquad \forall X, E \in M_d(\mathbb{C}).
$$

Then for every discrete step count $t \in \mathbb{N}$, density state $\rho$, and effect matrix $E \in M_d(\mathbb{C})$,

$$
\Tr\bigl(\Phi^{[t]}(\rho)\,E\bigr) = \Tr\bigl(\rho\,(\Phi^*)^{[t]}(E)\bigr).
$$
:::

::: proof
By induction on $t \in \mathbb{N}$: $t = 0$ is immediate, and each inductive step uses trace duality once to move the outer $\Phi$ onto $\Phi^*$ before applying the induction hypothesis. The full proof is checked by the Lean kernel.
:::

Note that $t \in \mathbb{N}$ in [@cor-frame-pullback-readout] counts discrete channel steps rather than physical seconds, and the result certifies readout equivalence under explicit trace duality (of which unitary frame conjugation is a special case); it makes no formal claim about analog pulse duration, drive calibration, or gate error rates.

The film below walks through the chapter's arc step by step, from the pulse area to the push-or-pull duality.

::: {.film src="virtual-z"}
**The gate that takes no time (2 min 30 s).** A sideways turn costs a magenta pulse of about $25\,\mathrm{ns}$, a turn about the vertical axis costs $0\,\mathrm{ns}$. In the rotating frame the amber state turns about the violet $X$ axis by the magenta area under the envelope: $10\,\mathrm{MHz}$ for $25\,\mathrm{ns}$ or $20\,\mathrm{MHz}$ for $12.5\,\mathrm{ns}$ gives $\pi/2$; the area law is a literature result ([@rem-rwa-pulse-area-literature]). For three real symmetric matrices about different axes, each of Frobenius norm $1$, a two-column ledger shows the imaginary part of the trace of the three pulse kernels at $t = 0.4, 0.2, 0.1$ (about halving) and its real deviation from $\Tr(ABC)$ (falling to about a quarter each time) under the green bound $\frac{5}{4}L^5t^2$ ([@prop-ordered-pulse-error]); this trace does not depend on the order of the three. Between two $X(\pi/2)$ pulses, skipping a $60^\circ$ $Z$ turn and firing the second pulse at phase $-60^\circ$ puts the amber state and the white dashed literal end on the same cyan latitude $z = -1/2$, $60^\circ$ apart, so $P(0) = 1/4$ both ways; the phase rule $\varphi_{\mathrm{phys}} = \varphi - \lambda$ is a literature result ([@rem-virtual-z-scheduling-literature]). Pushing the state by $60^\circ$ steps or pulling the readout direction back gives $1, 0.75, 0.25, 0$ on both sides, the special case of [@cor-frame-pullback-readout] for a unitary step. The tap and jug, the map and hiker, and the photo are analogies; the derived numbers are computed on screen, while $25\,\mathrm{ns}$ and $10\,\mathrm{MHz}$ are typical values from the literature.
:::

Let us compare the three elementary single-qubit rotations in superconducting hardware and check all four numerical aspects — $5\,\mathrm{GHz}$ carrier removal, a $25\,\mathrm{ns}$ quarter-turn pulse, a virtual-$Z$ phase shift, and the dimensionless `pulse0` trace bound — in a single concrete example.

::: {.example #ex-five-ghz-pi-over-two title="A 25 ns Quarter-Turn on a 5 GHz Carrier and a Virtual Z (With Literature Context, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** The hardware comparison, RWA pulse-area law, and virtual-$Z$ scheduling in Steps 1–3 belong to the engineering literature (see [@rem-pulses-literature]), whereas Step 4 instantiates this chapter's kernel-verified dimensionless bound [@prop-ordered-pulse-error].

Compare the three elementary single-qubit rotations in hardware:

- **$R_x(\theta)$ and $R_y(\theta)$**: resonant microwave pulses at $\varphi = 0$ (in-phase channel $I$) or $\varphi = \pi/2$ (quadrature channel $Q$, leading $I$ by a quarter cycle under our convention), with rotation angle $\theta = \int_0^T \Omega(t)\,dt$ over a typical analog duration $T \approx 10\text{–}40\,\mathrm{ns}$;
- **$R_z(\lambda)$ (virtual $Z$ gate)**: software update $\phi_{\mathrm{frame}} \mapsto \phi_{\mathrm{frame}} + \lambda$ with subsequent equatorial phases shifted to $\varphi_{\mathrm{phys}} = \varphi - \phi_{\mathrm{frame}}$ ([@rem-virtual-z-scheduling-literature]), adding **$0\,\mathrm{ns}$** of analog pulse duration in ideal scheduling.

Check the four concrete numbers:

1. **$5\,\mathrm{GHz}$ carrier removal**: with $\omega_0 = 2\pi \times 5\,\mathrm{GHz}$ (carrier period $T_0 = 0.2\,\mathrm{ns}$), $V(t) = e^{+i\omega_0 t Z/2}$ cancels $H_0 = \frac{1}{2}\omega_0 Z$ identically.
2. **$25\,\mathrm{ns}$ resonant quarter-turn**: a rectangular pulse with $\Omega = 2\pi \times 10\,\mathrm{MHz}$ and $T = 25\,\mathrm{ns}$ holds $25/0.2 = 125$ carrier cycles and integrates to
   $$
   \theta = \Omega T = 2\pi \times 10^7 \times 25 \times 10^{-9} = \frac{\pi}{2}, \qquad P(1 \mid 0) = \sin^2\Bigl(\frac{\pi}{4}\Bigr) = \frac{1}{2}.
   $$
   Any smooth envelope (such as a Gaussian) with the same integral executes the same fixed-axis quarter-turn within this approximation.
3. **Virtual-$Z$ sign check**: by the right-commutation identity $R_\varphi(\theta)R_z(\lambda) = R_z(\lambda)R_{\varphi-\lambda}(\theta)$ of [@rem-virtual-z-scheduling-literature], applying $R_z(\pi/2)$ then $R_x(\pi/2)$ to $\lvert +\rangle$ is equivalent to omitting the physical $Z$ pulse and firing $\varphi_{\mathrm{phys}} = -\pi/2$ ($-Y$), yielding $P(0) = 1$ in either picture (consistent with [@cor-frame-pullback-readout]).
4. **Dimensionless `pulse0` bound check**: instantiating [@prop-ordered-pulse-error] with $L = 1$ and $t = 0.1$ gives
   $$
   \frac{5}{4}L^5 t^2 = 1.25 \times 1^5 \times (0.1)^2 = 0.0125,
   $$
   bounding the real-trace deviation of three `pulse0` kernels (not a hardware gate infidelity).
:::

::: {.viz src="pulse-area-virtual-z" preset="gauss" height="500"}
**Another shape, the same area, the same end point.** The Gaussian envelope also has area $\pi/2$: tall in the middle and low at the ends, so the amber state moves slowly, then fast, then slowly, while the white dashed square pulse moves evenly; at $25\,\mathrm{ns}$ both stop at the same point (Step 2 of [@ex-five-ghz-pi-over-two]).
:::

::: {.remark #rem-pulses-literature title="Rabi Pulse Area and Virtual Z Gates (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** The literature sources and scope conditions for this chapter's hardware-control models are:

1. **Virtual $Z$ gates and scheduling** (D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow, & J. M. Gambetta, *Efficient Z gates for quantum computing*, Phys. Rev. A **96**, 022330, 2017, DOI [10.1103/PhysRevA.96.022330](https://doi.org/10.1103/PhysRevA.96.022330); single-qubit rotation conventions in M. A. Nielsen & I. L. Chuang, 2010, §4.2): zero additional analog pulse duration is an ideal scheduling convention, not zero classical digital latency or $0\%$ total physical error (real devices remain subject to phase-register quantization, mixer offsets, and decoherence).
2. **Assumptions behind the pulse-area law**: $\theta = \int_0^T \Omega(t)\,dt$ requires resonance ($\omega_d = \omega_0$), a fixed phase during the pulse, an isolated two-level model (neglecting leakage to $\lvert 2\rangle$ and DRAG corrections), and the rotating-wave approximation ($\Omega \ll \omega_0$). Time-dependent phase $\varphi(t)$ or detuning $\Delta(t) \neq 0$ generally makes generators noncommuting and requires time ordering (fixed phase with constant envelope and constant detuning still commutes about a tilted axis, but no longer obeys the resonant equatorial area law).
:::

::: {.viz src="pulse-area-virtual-z" preset="detune" height="500"}
**Detuned, the area no longer decides.** The same Gaussian envelope of area $\pi/2$, with the drive $5\,\mathrm{MHz}$ off: the violet axis tilts out of the equator and sways with the envelope. The dashed violet trail is where its tip has been: it comes closest to the equator, $12^\circ$ off it, at the envelope's peak, and when the pulse ends the envelope is back at zero and the faint axis is vertical again. The amber state misses the end of the white dashed (undetuned) path; the short white arc between the two marks the miss, about $26^\circ$. The page cuts the pulse into a thousand or more slices and multiplies them in time order: a numerical illustration.
:::

If a $Z$ gate can be executed simply by shifting the observer's phase reference, can we go one step further and perform **all** quantum computation by shifting the observer's measurement axes across an entangled resource state? Let us enter [Chapter 12](ch12-measurement-computation-and-gradients.md).

::: {.viz src="pulse-area-virtual-z" height="560"}
The full lab for pulse area and the virtual $Z$: drag the top and the right end of the envelope to change its area and length, change the drive phase, the detuning and the angle of the virtual $Z$, add a second pulse and swap the two, or switch between the lab and the rotating frame. The green boxes cite only the theorems this chapter verifies in Lean; the area law and virtual-$Z$ scheduling are literature results, not formalized in this book.
:::
