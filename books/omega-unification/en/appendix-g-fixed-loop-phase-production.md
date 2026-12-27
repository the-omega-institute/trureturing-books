# Phase Production on Fixed Instruction Loops

How can the fixed $30^3$ instruction loop supply phase copies for the same arithmetic occurrence? This page proves two preparations and their source boundaries: conversion of a full horizontal carrier gives phase $2mJ$, whereas all-branch controlled projection writes the weight-one phase $mJ$ into a mixed probe. For the latter, radial loss is $O(m/M)$ and argument error is $O(m/M^2)$, giving a sufficient $O(\delta_\phi^{-2})$ controlled-call bound per copy at a fixed positive radius floor. [Finite Li Estimation and Phase Access](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score) proves composition with the mixed readout and original-law score. Physical realization and calibration costs of states, resets, references and joint operations remain `MODEL` inputs.

## Fixed instruction loops and referenced phase states

<a id="mirror-arc-qomega-route-fixed-loop-compiler"></a>

**What does the fixed loop supply, and what does finite compilation still require?** `ARGUED / MODEL` The word in [native fixed-time loops §G.3.2](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-native-clock-loops) consists of three individually executed addresses $30$. Its instruction arcs are not replaced by the constant arc joining the whole word's endpoints. Retain its $L=(1+i+j+k)/2$, $H_{30}(q)=LqL$ and connection $\alpha=\langle q^{-1}dq,i\rangle$. Put $v=(i+j+k)/\sqrt3$. Since $L=e^{\pi v/3}$ and $L^3=-1$, the vertices from $1$ are $1,L^2,L^4,1$; the three shortest directed arcs concatenate to

$$
q(s)=e^{sv},\quad 0\le s\le2\pi,\qquad
\alpha(q'(s))=\frac1{\sqrt3},\qquad J=\frac{2\pi}{\sqrt3}.
$$

Each leg has angular length $2\pi/3$ and endpoint overlap $-1/2$. The raw endpoint is still $1$, and the word acts identically on every input. The right fiber action is $q\mapsto qe^{i\phi}$, so the horizontal lift is $\widetilde q(s)=q(s)e^{-is/\sqrt3}$: its connection value is $1/\sqrt3-1/\sqrt3=0$. Retaining this lift through $N$ consecutive traversals of the base path gives

$$
h_N=e^{-iNJ},\qquad H_i(h_N)=h_Ni\bar h_N=i.
$$

These are four different objects: the connection integral $NJ$, the full horizontal carrier $h_N$, the constant terminal ray $i$, and parallel transport of tangent vectors. Round $S^3$ Levi-Civita transport around this complete great circle is the identity: the unit tangent along the circle returns to itself, and the two constant vectors perpendicular to its plane remain parallel. Tangent transport on the projected sphere belongs to another tangent bundle; its reading does not automatically supply an executable full quaternion. Repeatedly reading the numerical value $J$ supplies neither copies nor a phase gate.

**An existing fixed word converts the full carrier.** Given $h_N$, execute addresses $1\to30$. The preceding address formulas and $L^2=-\bar L$ give the full endpoint map

$$
\begin{aligned}
K(q)&=H_{30}(H_1(q))=qL^2=-q\bar L,\\
H_i(K(h_N))&=h_N(\bar L iL)\bar h_N
 =h_Nk\bar h_N\\
&=\cos(2NJ)k+\sin(2NJ)j.
\end{aligned}
$$

Thus, in the same $X=k,Y=j,Z=-i$ frame, the converted pure state is $\tau_{2NJ}$, rather than $\tau_{-NJ}$. The conversion uses two fixed endpoint actions, without a variable slope, reversed loop or arbitrary-angle control. One existing chiral right gate $q\mapsto q\bar L$ gives the same ray; we consistently charge two addresses below. This conversion must act on the full carrier: $h_N$ and $h_Ne^{i\chi}$ have the same input Hopf ray but output phases differing by $-2\chi$. For example, $1,i$ both have input ray $i$ and convert to $k,-k$, respectively. Consequently $K$ does not descend to a map depending only on the input Hopf ray; its four-dimensional formula does not automatically define a qubit channel. The allowed overall sign $h_N\mapsto-h_N$ leaves the output unchanged. Without a retained horizontal carrier, raw $30^{3N}$ followed by $K$ always gives $H_i(K(1))=k$, independently of $N$.

**Finite positive-index compilation with explicit constants.** Given a rational tolerance $0<\varepsilon\le1$ and target $e^{i\theta}$, suppose the selector supplies a rational number of turns $\widehat y$ with $2\pi d_{\mathbb T}(\widehat y,\theta/(2\pi))\le\varepsilon/4$, where $d_{\mathbb T}(x,y)=\min_{a\in\mathbb Z}|x-y-a|$. A finite computation produces a positive integer $N\le Q<672/\varepsilon$ such that

$$
d_{\rm ang}(2NJ,\theta)<\frac\varepsilon2,
\qquad |e^{2iNJ}-e^{i\theta}|<\frac\varepsilon2,
\qquad d_{\rm ang}(a,b)=2\pi d_{\mathbb T}(a/(2\pi),b/(2\pi)).
$$

Here is the complete construction. Starting from $(U_0,V_0)=(1,0)$, iterate

$$
U_{r+1}=7U_r+12V_r,\qquad V_{r+1}=4U_r+7V_r.
$$

Choose the first $U_r\ge48/\varepsilon$ and set $Q=U_r,P=2V_r$. The recurrence preserves $U_r^2-3V_r^2=1$, odd $U_r$ and even $V_r$, hence $\gcd(P,Q)=1$. For $r\ge1$, $1/2<V_r/U_r<1/\sqrt3$, so consecutive $U$ values have ratio below $7+4\sqrt3<14$. First crossing therefore gives $48/\varepsilon\le Q<672/\varepsilon$. Put $\beta=2/\sqrt3$. The strict estimate is

$$
0<\beta-\frac PQ
=\frac{2}{\sqrt3 Q(Q+\sqrt3 V_r)}<\frac1{Q^2}.
$$

The last inequality follows from $V_r>Q/2$. Round the rational $Q\widehat y$ to a nearest integer $k$, choosing the lower integer at every half-tie, and reduce $k$ modulo $Q$. Solve $PN\equiv k\pmod Q$ by the Euclidean algorithm, choosing $1\le N\le Q$; residue zero corresponds to $N=Q$. Then

$$
\begin{aligned}
d_{\mathbb T}(N\beta,\widehat y)
&\le N|\beta-P/Q|+\frac1{2Q}<\frac3{2Q},\\
d_{\rm ang}(2NJ,\theta)
&<\frac{3\pi}{Q}+\frac\varepsilon4
\le\left(\frac\pi{16}+\frac14\right)\varepsilon
<\frac\varepsilon2.
\end{aligned}
$$

Here $2NJ=2\pi N\beta$. Chord length is bounded by the shorter arc length, proving the second conclusion. All comparisons, rounding and modular inversion use finite rational or integer arithmetic. Each recurrence step multiplies $U$ by at least seven, so threshold search terminates too. This proves the $O(1/\varepsilon)$ loop count under the declared fixed-loop controls; density alone supplies no such bound. For comparison, if the $M+1$ candidate angles from at most $M$ loops cover the entire circle with angular radius $a<\pi$, interval length forces $M+1\ge\pi/a$. This is a full-circle covering lower bound; it is not a worst-case lower bound on the actual discrete RH phase support.

**Signed occurrences, ties and limits.** The selector receives the batch's retained original occurrence $o$, without redrawing it. Decode the target through the circle value

$$
z(\gamma)=\frac{\gamma^2-1/4+i\gamma}{\gamma^2+1/4},
$$

which has no branch jump. For nonzero $\gamma$ this is $e^{i\theta_o}$; a negative sign takes its conjugate, and multiplicity labels remain separate. Its speed along the real $\gamma$ axis is $|z'(\gamma)|=1/(\gamma^2+1/4)\le4$. A signed height certificate of error at most $\varepsilon/32$, followed by a rational-turn circle approximation of angular error at most $\varepsilon/8$, therefore supplies the compiler's $\varepsilon/4$ input certificate. Rounding acts only on the obtained rational $\widehat y$; no decision whether the true phase lies exactly on a grid boundary is required. At $\gamma=0$ the circle formula extends continuously to $-1$, represented by $\theta=\pi$; no actual nontrivial zero has this ordinate. As $|\gamma|\to\infty$, $z\to1$. A certificate $|\gamma|\ge8/\varepsilon$ permits target approximation zero since $|\theta|\le1/|\gamma|\le\varepsilon/8$. Every original occurrence still retains its mass and record.

The turn computation after a rational height proxy can also be made fully finite. Put $B=\lceil128/\varepsilon\rceil$ and approximate $\arctan x$ on $|x|\le1$ by $S_B(x)=\sum_{a=0}^B(-1)^a x^{2a+1}/(2a+1)$, whose alternating-series remainder is at most $1/(2B+3)$. Take rational $\widehat\pi=4S_B(1)>3$; the lower bound follows from $S_7(1)>3/4$ and increasing odd partial sums. For $|x|>1$ use $\arctan x=\operatorname{sgn}(x)\pi/2-\arctan(1/x)$, where $x=1/(2\widehat\gamma)$. Substitute $S_B$ and $\widehat\pi$, then multiply by two. The resulting rational angle $\widehat\theta$ has error at most $3\varepsilon/128$, and $|\widehat\pi-\pi|\le\varepsilon/64$. Thus $\widehat y=\widehat\theta/(2\widehat\pi)$ has angular error relative to the proxy target at most $\varepsilon/32+\varepsilon/48=5\varepsilon/96<\varepsilon/8$. We used $|\theta|\le\pi<4$ and $\widehat\pi>3$; a zero proxy instead gives $\widehat y=1/2$ directly. This is one explicit algorithm for the required rational-turn certificate, with no exact real comparison.

Compilation also covers the target $\theta=0$. Since $N\beta$ is never an integer for positive integer $N$, that target is not hit exactly. If zero loops are allowed, $N=0$ gives it exactly. Tolerance $\varepsilon=0$ is outside the finite compilation result; finite exact hits at other actual targets have not been established either. An occurrence label, RH and a formal real expression do not themselves supply a height certificate. Denote its acquisition cost by $C_{\rm occ}(o,\varepsilon)$; no uniform time or bit-complexity bound over unbounded heights has been supplied.

**Clocks, drift and cost.** Ideal compilation specifies $3N$ raw-path addresses and two conversion addresses per copy, totaling $3N+2<2016/\varepsilon+2$. A declared clock of $\tau$ per address gives $(3N+2)\tau$. This is the path-instruction schedule; any additional time for horizontal tracking, resets and certificates must be charged separately. If the raw round $S^3$ instruction arcs run at angular speed $w>0$, the loop portion takes $2\pi N/w$, with conversion time charged separately. The horizontal path has speed $|v-i/\sqrt3|=\sqrt{2/3}$ in the unit parameter, hence length $2\pi N\sqrt{2/3}$; speeds on different paths cannot silently be identified as one physical clock. The negative overlaps lie outside the positive-overlap domain of $-c\log\cos a$, so its small-arc estimates cannot price this fixed loop.

One explicit noise model adds a right fiber-angle error $\Delta_r$, with $|\Delta_r|\le\eta$, to the ideal horizontal terminal on each loop. Let the common reference's fiber-angle error be at most $\sigma_0$, and conversion and final-state calibration contribute complex Bloch-coordinate error at most $\kappa$. If these certificates hold for the emitted states, triangle inequalities and phase doubling give, per copy,

$$
|z_{\rm out}-e^{i\theta_o}|
\le E:=\min\left(2,\frac\varepsilon2+2Q\eta+2\sigma_0+\kappa\right).
$$

Coherent drift of one sign can accumulate as $N\eta$. Independent centered random errors obey a different bound: if each $\Delta_r$ has mean zero and variance at most $\sigma^2$, then $\mathbb E|\sum_r\Delta_r|\le\sigma\sqrt N$, giving mean coordinate error at most $\varepsilon/2+2\sigma\sqrt Q+2\sigma_0+\kappa$, capped at two. This conclusion requires the declared independence; noise in other directions needs a separate state certificate. For example, $\eta\le\varepsilon/(8Q)$ and $2\sigma_0+\kappa\le\varepsilon/4$ give the deterministic bound $E\le\varepsilon$. The required per-loop accuracy tightens as $Q$ grows. Calibration cost $C_{\rm cal}(\eta,\sigma_0,\kappa)$ and the horizontal device's cost are charged separately. No noise floor, optimality or physical speedup has been proved here.

**Composition with the full original-law consumer.** The remaining `MODEL` producer map is precisely

$$
(o,\varepsilon,\text{common reference},\text{fresh reset})
\longmapsto N(o,\varepsilon)
\longmapsto h_{N(o,\varepsilon)}
\mathrel{\mathop{\longmapsto}^{K}}\rho_{o,j,\ell}.
$$

The middle step must track the horizontal lift along the same base loop, preserve the full terminal carrier and reference, and retain fiber phase between loops. It cannot relabel the raw gate endpoint as the horizontal endpoint. Since $H_{30}(qe^{i\chi})$ generally differs from $H_{30}(q)e^{i\chi}$, applying the same addresses directly to the previous horizontal terminal does not ensure the same base loop. Each local copy reruns the whole process from the same calibrated initial fiber, uses the same original occurrence, and is delivered before the hidden rotor. Cloning or reusing an unknown state after readout is not part of this contract; a conversion that consumes the carrier requires fresh preparation. Conditional on the occurrence and any declared common calibration variable, resets must give a product state, or use the [joint-error certificate for correlated inputs](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-correlated-precision) instead. A ray, a measured integral or ordinary endpoint gates alone do not implement this middle producer map.

For $t\ge2$ and a nonempty active set, if every copy has the uniform certificate $E$ and the stated conditional product property, the [preparation-precision result](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-preparation-precision) gives directly

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac{L_n E}{2A},\qquad
X_{\rm p}\in\left\{c-\frac{T_n}{4A},c+\frac{T_n}{4A}\right\}.
$$

Each active harmonic $j$ uses $j$ fresh processes, hence at most $j(3Q+2)$ production addresses, in addition to the existing local readout and $t$ route probes. $C_{\rm occ}$, finite selection arithmetic, each reset, reference preservation, horizontal tracking and $C_{\rm cal}$ are distinct costs; address count cannot replace them. Both literal payoff endpoints still occur, and variance remains $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$. The finite-original-mass formula still contains $a_0m_R+\sum_j a_j\sum_{\mathcal O_R}p_oh_j(o)$. Thus first letting $R\to\infty$, then $E\to0$ at fixed $n,b,t,A$, the preceding omitted-moment bounds and bounded convergence give the ideal first and second moments. No tail deletion, postselection, operational reweighting or target-value coefficient enters. Empty active sets and $t=1$ retain the preceding constant or zero scores.

This full-carrier route still requires a horizontal-carrier device beyond the registered endpoint controls, with a preserved common reference and repeatable reset, whose output after the same fixed $K$ meets the two-coordinate and conditional product certificates; $C_{\rm cal}$ and its actual clock must also be charged. Finite compilation has settled how many ideal fixed loops approximate a decoded target. We next give a different, explicitly specified joint-operation model on the same base path that writes the loop phase directly into a probe. Its input is a controlled projector operation, rather than previously supplied unknown phase copies.

## All-branch controlled projector preparation on the same loop

<a id="mirror-arc-qomega-route-controlled-projector-copy"></a>

**Can a specified coherent model turn the loop phase into relative-phase copies with finitely many operations?** `ARGUED / MODEL` It can do so to a finite certified accuracy. Along the complete curve $q(s)=e^{sv}$, $0\le s\le2\pi$, supply a phase-fixed controlled projector dilation at each sample and retain every branch. With $M$ samples per loop and $m$ loops, the exact probe coordinate is computed below and approaches $e^{imJ}$ with an explicit finite error. Here $m$ denotes the loop count; harmonic order remains $j$. This probe reads the phase with weight one and does not pass through the old full-attitude converter $K$, so its phase is not doubled. Every added joint control, common reference, path sample and occurrence-precision certificate is an explicit `MODEL` input. The channel and error proofs are manual deductions, with no new Lean verification claim.

**Specify the systems on which the operations act.** The signal $S$, probe $C$ and each step's flag $E_a$ are ordinary complex qubits. A right-handed signal Pauli frame associates the quaternion axes $(i,j,k)$ with $(\sigma_x,\sigma_y,\sigma_z)$. Put

$$
\begin{aligned}
G&=(\sigma_x+\sigma_y+\sigma_z)/\sqrt3,\qquad R(s)=e^{-isG},\\
P_0&=|\psi_0\rangle\langle\psi_0|=(I+\sigma_x)/2,\\
|\psi(s)\rangle&=R(s)|\psi_0\rangle,\qquad
P(s)=R(s)P_0R(s)^\dagger.
\end{aligned}
$$

This is the same projected curve $H_i(q(s))$: its Bloch vector rotates through $2s$ about $v$ and has constant axial component $1/\sqrt3$. Thus $s=0$ to $2\pi$ includes **both** traversals of the projected circle, and $R(2\pi)=I$. Choose integers $M\ge1,m\ge0$, set $h=2\pi/M$, $N=mM$, and use in order $P_a=P(rh)$, where $r=1+((a-1)\bmod M)$, $1\le a\le N$, with $Q_a=I-P_a$. The sample family is independent of the occurrence; the occurrence selects only the loop count.

Each $E_a$ starts freshly in $|0\rangle$. The separately supplied known joint gates are

$$
\begin{aligned}
W_a&=P_a\otimes I_{E_a}+Q_a\otimes X_{E_a},\\
U_a&=\Pi_0\otimes I_{SE_a}+\Pi_1\otimes W_a,
\qquad \Pi_c=|c\rangle\langle c|_C.
\end{aligned}
$$

The relations $P_aQ_a=0$ and $X_{E_a}^2=I$ prove that both gates are unitary. Their specification fixes the branch phases of $W_a$ and its phase relative to the idle arm, rather than just the ordinary signal channel. The complete word is $U_N\cdots U_1$, with the earliest action on the right. For a history $e\in\{0,1\}^N$, put $A_{a,0}=P_a,A_{a,1}=Q_a$ and $K_e=A_{N,e_N}\cdots A_{1,e_1}$. The complete isometry on fresh flag inputs is

$$
\begin{aligned}
|0\rangle|\psi\rangle&\longmapsto|0\rangle|\psi\rangle|0^N\rangle,\\
|1\rangle|\psi\rangle&\longmapsto|1\rangle\sum_eK_e|\psi\rangle|e\rangle,
\qquad \sum_eK_e^\dagger K_e=I.
\end{aligned}
$$

For completeness, sum over the last flag first and successively use $P_a+Q_a=I$. At $N=0$, use empty products and the unique empty history. For an arbitrary input in control blocks, $\sigma=(\sigma_{cd})_{c,d=0}^1$, tracing all flags gives exactly

$$
\sigma\longmapsto
\begin{pmatrix}
\sigma_{00}&\sigma_{01}K^\dagger\\
K\sigma_{10}&\Lambda(\sigma_{11})
\end{pmatrix},\qquad
K=K_{0^N},\quad \Lambda(D)=\sum_eK_eDK_e^\dagger.
$$

This is a completely positive trace-preserving map, without conditioning on any flag result. Only the all-zero history interferes with the idle arm. Every other history remains in $\Lambda$ and retains its probability mass.

**Exact phase, mixedness and orientation.** Initialize $|+\rangle_C\langle+|\otimes P_0$. Since $G^2=I$ and $\langle\psi_0|G|\psi_0\rangle=1/\sqrt3$, each consecutive pair of lifts obeys

$$
\begin{aligned}
\langle\psi(s+h)|\psi(s)\rangle
&=f:=\cos h+i\sin h/\sqrt3,\\
KP_0&=f^NP_0,\qquad z_{m,M}=f^N,\\
\rho_C(m,M)&=\frac12
\begin{pmatrix}1&\overline{z_{m,M}}\\z_{m,M}&1\end{pmatrix},\\
\operatorname{Tr}(\rho_CX_C)+i\operatorname{Tr}(\rho_CY_C)&=z_{m,M}.
\end{aligned}
$$

Successive projector multiplication leaves these consecutive inner products, and each loop ends at $|\psi(2\pi)\rangle=|\psi_0\rangle$, proving the second line. The signal is also disturbed: consecutive Bloch axes have dot product $k_M=1-(4/3)\sin^2h$, and unread projection projects the Bloch vector onto the new axis at each step. Thus $\Lambda(P_0)=(I+k_M^N\sigma_x)/2$, taking the empty product $k_M^0=1$ at $N=0$. The four blocks of the joint $CS$ output are $P_0/2,\overline zP_0/2,zP_0/2,\Lambda(P_0)/2$. In the pure dilation retaining the flags, the active arm is

$$
z|\psi_0\rangle|0^N\rangle+
\sqrt{1-|z|^2}|F\rangle,
\qquad |F\rangle\perp\mathcal H_S\otimes|0^N\rangle.
$$

Define normalized $F$ only when its coefficient is nonzero. The other histories carry the visibility loss; normalizing a selected history would remove it incorrectly. For $m>0,M\ge3$, $|z|^2=[1-(2/3)\sin^2h]^N<1$. The probe eigenvalues are $(1\pm|z|)/2$, so the finite output is strictly mixed. At $m=0$ the probe is $|+\rangle$; $M=1,2$ sample only $P_0$ and give $z=1$, missing the intermediate geometry. The nontrivial pure phase state is obtained in the fine-sampling limit.

The oriented cap area for both traversals is $\Omega=4\pi(1-1/\sqrt3)$, so the spinor phase $-\Omega/2\equiv J\pmod{2\pi}$ agrees with $f^{mM}\to e^{imJ}$ at fixed $m$. The sign can also be checked directly: the quaternion $h_m=e^{-imJi}$ is represented here by $e^{imJ\sigma_x}$, acting on $\psi_0$ as $e^{imJ}$. Reversing chronological orientation conjugates $z$. The old $K$ converts a full attitude by conjugation and produces $2mJ$; here the relative coefficient between control arms is $mJ$. The fixed alignment from probe $X_C,Y_C$ to consumer $X,Y$ must be calibrated. Dephasing spent flags in their computational basis leaves this reduced output unchanged when they never interact again; dephasing $C$ erases the relative coefficient.

**A finite uniform error bound.** Let a sign variable $B\in\{\pm1\}$, used solely in the algebraic proof, have mean $1/\sqrt3$. Then $f=\mathbb Ee^{ihB}$ and $\operatorname{Var}B=2/3$. The inequality $|e^{ix}-1-ix|\le x^2/2$, applied after centering, gives $|f-e^{ih/\sqrt3}|\le h^2/3$. Telescoping factors of modulus at most one gives

$$
|z_{m,M}-e^{imJ}|
\le\min\left(2,\frac{4\pi^2m}{3M}\right),\qquad
D(\rho_C,\tau_{mJ})=\frac12|z_{m,M}-e^{imJ}|.
$$

The trace-distance equality follows from the difference's eigenvalues $\pm|z-e^{imJ}|/2$. The algebraic variable $B$ adds no apparatus noise assumption.

**Finite loop selection for the phase of weight one.** Given rational $0<\varepsilon\le1$, the occurrence reader supplies rational turns $\widehat y$ at circle distance at most $\varepsilon/32$ from $\theta_o/(2\pi)$. Starting at $(D_0,F_0)=(1,0)$, iterate

$$
D_{r+1}=2D_r+3F_r,\qquad F_{r+1}=D_r+2F_r.
$$

Take the first $D=D_r\ge8/\varepsilon$ and put $F=F_r$. The identity $D^2-3F^2=1$ gives $\gcd(D,F)=1$. For $r\ge1$, $1/2\le F/D<1/\sqrt3$ and $D_{r+1}/D_r<4$. Search therefore terminates, $8/\varepsilon\le D<32/\varepsilon$, and

$$
0<\frac1{\sqrt3}-\frac FD
=\frac1{\sqrt3 D(D+\sqrt3 F)}<\frac1{3D^2}.
$$

Round rational $D\widehat y$ to its nearest integer $k$, choosing the lower integer at every half-tie, solve $mF\equiv k\pmod D$, and take $0\le m<D$. Then

$$
\begin{aligned}
d_{\mathbb T}(m/\sqrt3,\widehat y)&<\frac1{3D}+\frac1{2D}=\frac5{6D},\\
d_{\rm ang}(mJ,\theta_o)&<\frac{5\pi}{3D}+\frac{\pi\varepsilon}{16}
\le\frac{13\pi\varepsilon}{48}<\varepsilon.
\end{aligned}
$$

All steps use finite integer or rational arithmetic, without deciding whether the true phase is exactly on a boundary. The preceding rational-turn algorithm run with tolerance $\varepsilon/2$ supplies this input: signed height error at most $\varepsilon/64$ gives total angular error at most $\varepsilon/8$, hence turn error below $\varepsilon/32$. Acquisition still costs $C_{\rm occ}(o,\varepsilon/64)$. The circle value $z(\gamma)$ preserves the sign; negative ordinates select conjugate targets and multiplicity labels remain separate. Its continuous target at $\gamma=0$ is $-1$, and its high-height limit is $1$, without a branch jump. Allowing $m=0$ hits the zero-angle target exactly; positive $m/\sqrt3$ is never an integer. Zero tolerance and finite exact hits at other targets are not proved here.

**Combining sampling, reset and phase-reference errors.** For a rational coordinate tolerance $0<E\le1$, put

$$
\varepsilon=E/3,\qquad B_E=\lceil96/E\rceil,\qquad
M=\left\lceil\frac{4(22/7)^2B_E}{E}\right\rceil.
$$

Every occurrence uses the same $M$ and sampled path, selecting only $m<B_E$. Since $\pi<22/7$, mesh error is below $E/3$ and selection error below $E/3$; each copy uses at most $N\le B_EM$ controlled calls. Let the joint signal/probe initialization have trace-distance error $d_0$, each independent fresh flag preparation or replacement have half-diamond error at most $r$, each controlled gate have operator-norm error at most $\nu$ relative to its specified phase, sample projectors obey $\|\widetilde P_a-P_a\|\le d_P$, and final reference alignment have error $d_f$. These certify the actual relevant systems; half-diamond norm means $\|\cdot\|_\diamond/2$ and includes arbitrary retained spectators.

The inequality $\|W_P-W_{\widetilde P}\|\le2d_P$, the bound of half-diamond distance of unitary conjugations by unitary operator distance, channel contraction and successive triangle inequalities give actual-to-ideal finite-circuit probe distance at most

$$
d=d_0+N(r+\nu+2d_P)+d_f,
\qquad
|z_{\rm out}-e^{i\theta_o}|
\le\min\left(2,\varepsilon+\frac{4\pi^2m}{3M}+2d\right).
$$

The $2d$ bound also covers errors leaving the equator: test the norm-one Pauli observable along the difference of the two transverse coordinates and use trace duality. Taking $d_0,d_f\le E/48$ and each of $r,\nu,2d_P$ at most $E/[24(B_EM+1)]$ gives $d\le E/6$ and total coordinate error at most $E$. A parameter error $|\Delta s|\le\xi$ gives $d_P\le\sqrt{2/3}\xi$, because $\|P'(s)\|=\sqrt{2/3}$. Systematic relative active-arm phase belongs in $\nu$, rather than being dismissed as a global phase. A quantum memory serving as reference requires the corresponding joint-channel error including the reference-return condition below in place of the relevant gate error. An ideal external classical frame is a separately specified model. Calibration of averaged marginals alone supplies neither certificate.

The deterministic bound needs no stepwise noise independence. Separately, in a model of independent mean-zero scalar active-arm phase errors, independent also of the process, per-step variance at most $\sigma^2$ gives $|\mathbb Ee^{i\Delta_a}-1|\le\sigma^2/2$. Product telescoping bounds the additional averaged coordinate error by $N\sigma^2/2$. This is neither a bound for arbitrary stochastic gate errors nor a noise floor.

**Actual resources and clocks.** The specified dilation needs $N=mM$ controlled operations, $N$ clean flag inputs, one fixed $P_0$ preparation and one $|+\rangle_C$ preparation per copy. The full unitary realization retains $N$ flags and two data qubits; tracing each spent flag immediately is equivalent. Reusing one flag requires its initial preparation and $N-1$ unconditional replacements; returning it clean adds one further replacement. A discarded bath may retain information, without unitary restoration of all environments. Any memory or bath used again belongs in the certificate. At $N=0$ no flag is needed. The sample table has $M$ entries with $\lceil\log_2M\rceil$ bits per index, and the control schedule can cycle. The full-gate conjugation decomposition uses at most $N$ fixed couplings and $2N$ signal rotations, all added model operations.

If a sequential clock assigns $\tau_U$ to each controlled operation and $\tau_E$ to each clean flag input, this portion costs $N(\tau_U+\tau_E)\le B_EM(\tau_U+\tau_E)$. Temporarily measuring each $C$ in elapsed time, the complete sequential account is

$$
\begin{aligned}
T_{\rm copy}={}&T_{\rm init}+N(\tau_U+\tau_E)
+C_{\rm occ}+C_{\rm select}\\
&+C_{\rm sample}+C_{\rm cal}+C_{\rm reference}+T_{\rm align}.
\end{aligned}
$$

Here $T_{\rm init}$ includes fresh signal/probe preparation or reset for each copy, $C_{\rm select}$ is finite selection arithmetic, and the other terms pay for certificates, sample calibration and the reference process. A separately executed native scaffold adds $3m$ addresses, costing $3m\tau$ at $\tau$ per address; under a separately declared raw-arc angular speed $w$, its loop portion is $2\pi m/w$. Neither raw-path clock prices the added couplings, nor can either be replaced by the positive logarithmic clock undefined on these negative-overlap arcs. The sufficient model call bounds are $m=O(E^{-1}),M=O(E^{-2}),N=O(E^{-3})$, with no optimality, physical speedup or uniform runtime over unbounded heights. No device-cost bounds for $C_{\rm cal}$, $C_{\rm sample}$, $C_{\rm reference}$ or $C_{\rm occ}$ attaining these accuracies are supplied.

**Composition with the same full original-law Li consumer.** Conditional on the same occurrence $o$, repeat the circuit $j$ times on product initial systems, environments with no feedback and fixed independent controls. Tracing each local environment gives exactly $\rho_C(m(o),M)^{\otimes j}$. This repeats a known preparation, rather than cloning an unknown state. A conditional product and coordinate certificate on every branch of a shared classical calibration variable also suffice. When a finite quantum reference is reused, a single-output marginal theorem cannot replace a joint return or reset certificate.

Under this premise, put $h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell}$. Keep $v_j=2^{1-j}$, $T_v=T_n$ and $w_j=|a_j|/(v_jT_n)$; telescoping gives $|h_j-C_j|\le\min(2,jE)$. Every signed analytic occurrence and multiplicity keeps $p_o=A/(b^2+\gamma_o^2)$, and the persistent mark is not redrawn within a batch. Use the returned even-subset sign to select one tangent, and share one independent octant rotor across the batch. Retain the $H_{\rm fin}$ detector, original labels, fair kernel ties, equal route priors and comparison with route truth after the guess. Then

$$
\begin{aligned}
X_{\rm p}&=c+\frac{T_n\operatorname{sgn}(a_J)}{2A}(U-1/2)
\in\{c-T_n/(4A),c+T_n/(4A)\},\\
\mathbb E[X_{\rm p}\mid o]&=\frac{g_t}{2A}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right),\\
\left|\mathbb EX_{\rm p}/g_t-\lambda_n\right|&\le\frac{L_nE}{2A}.
\end{aligned}
$$

Each $j$ needs at most $jB_EM$ added controlled calls, plus the original consumer's $j$ local measurements, $j-1$ selector bits and $t$ route probes. Both payoff endpoints still occur, with variance $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$ and equality in the upper bound precisely when the mean is $c$. The finite-original-mass formula is still

$$
\mathbb E[X_{\rm p}\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+
\sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).
$$

With $B_{\rm score}=c+T_n/(4A)$, omitted first and second moments are at most $B_{\rm score}\epsilon_R$ and $B_{\rm score}^2\epsilon_R$. First let $R\to\infty$; then at fixed $n,b,t,A$ let $E\to0$. The preceding bounded-convergence argument gives the ideal first and second moments. There is no operational cutoff, postselection, reweighting or coefficient using the unknown answer. At $n=1,b=1/2$ use constant $g_t/(2A)$ without a producer; at $t=1$ use zero score without dividing by $g_1$, and omit other zero coefficients according to the original active set. If the actual outputs instead have only a correlated joint certificate, use the preceding $\Gamma_j$ bound; marginal accuracy cannot be substituted into the product conclusion.

## Separate radius and argument certificates at a fixed floor

<a id="mirror-arc-qomega-route-radius-argument-certificate"></a>

**Must the mixed probe approach a pure state to have an accurately prescribed phase?** It need not. Keep the proved all-branch coordinate $z=f^{mM}$, and put $a=1/\sqrt3$, $h=2\pi/M$. For $m\ge0,M\ge8$, an explicit real argument lift $\Phi$ satisfies

$$
\begin{aligned}
r=|z|&=[1-(2/3)\sin^2h]^{mM/2}>0,\\
0\le1-r&\le\frac{4\pi^2m}{3M},\\
0\le\Phi-mJ&\le\frac{8\pi^3m}{3\sqrt3 M^2},\qquad z=re^{i\Phi}.
\end{aligned}
$$

This radial bound and the existing complex-coordinate certificate both remain valid; the argument bound has one higher power of mesh accuracy. On $0\le u\le h\le\pi/4$, the positive real part makes $\alpha(u)=\arctan(a\tan u)$ a continuous argument with $\alpha(0)=0$, and

$$
0\le\alpha'(u)-a
=\frac{(2a/3)\sin^2u}{1-(2/3)\sin^2u}
\le a\sin^2u\le au^2.
$$

The denominator is at least $2/3$. Integration gives $0\le\alpha(h)-ah\le ah^3/3$; taking $\Phi=mM\alpha(h)$ proves the argument bound. Circle projection only decreases distance, so the bound remains valid across the principal-argument cut. For the radius, at $m>0$ put $s=mM/2\ge1$, $x=(2/3)\sin^2h<1$. The identity

$$
(1-x)^s-(1-sx)=s\int_0^x[1-(1-u)^{s-1}]\,du\ge0
$$

gives $1-r\le sx\le mMh^2/3$. At $m=0$, $r=1,\Phi=0$, proving both bounds as well.

Write this equatorial output as $\rho(r,\phi)=(I+r\cos\phi\,X_C+r\sin\phi\,Y_C)/2$; after phase-reference alignment it is the same state in the consumer frame $X,Y$.

**One common mesh for every original occurrence.** Fix rational $0<\delta_\phi\le1$, $0<r_*<1$ and $0<\eta\le1-r_*$. One may take $\eta=1-r_*$. For a prescribed real floor, a certified rational upper floor below one suffices as the design floor. Define the rational design parameters

$$
\begin{aligned}
p_c&=22/7,\quad R_c=4p_c^2/3,\quad C_c=8p_c^3/3,\\
\sigma&=\delta_\phi/2,\quad B_\phi=\lceil64/\delta_\phi\rceil,\\
M_\phi&=\lceil R_cB_\phi/\eta\rceil,\qquad Q_\phi=B_\phi M_\phi.
\end{aligned}
$$

Only the producer receives a rational turn certificate $d_{\mathbb T}(\widehat y,\theta_o/(2\pi))\le\delta_\phi/64=\sigma/32$. Apply the preceding weight-one Pell selector with tolerance $\sigma$, taking the first $D\ge8/\sigma$; the proved bound is $D<32/\sigma=64/\delta_\phi$. Round $D\widehat y$ to the nearest integer $k$, **choosing the lower integer at every half-tie**, solve $mF\equiv k\pmod D$, and take $0\le m<D$. Then $m<B_\phi$, and

$$
d_{\rm ang}(mJ,\theta_o)
<\frac{5\pi}{3D}+\frac{\pi\sigma}{16}
\le\frac{13\pi\sigma}{48}<\sigma.
$$

The lower-integer rule obeys $k(x+Dq)=k(x)+Dq$, $q\in\mathbb Z$, including negative half-integers. Changing the turn representative therefore leaves the residue selection unchanged. Rounding compares rational estimates, without deciding equality of the true phase to a boundary.

Since $M_\phi>8$, the separate certificates and $\pi<p_c$ give

$$
\begin{aligned}
1-r&\le R_cm/M_\phi<R_cB_\phi/M_\phi\le\eta,\\
0\le\Phi-mJ&\le C_cm/M_\phi^2
<\frac{C_c\eta^2}{R_c^2B_\phi}
=\frac{3\eta^2}{2p_cB_\phi}
\le\frac{3\delta_\phi}{128p_c}<\delta_\phi/2.
\end{aligned}
$$

Thus every original occurrence has $r>r_*$ and $d_{\rm ang}(\arg z,\theta_o)<\delta_\phi$. This uses the finite bound $m<B_\phi$, without treating an accuracy-dependent integer as fixed before taking a limit. Also $B_\phi\le65/\delta_\phi$ and $M_\phi<R_cB_\phi/\eta+1$, so the actual call count per copy, $P=mM_\phi$, satisfies

$$
P<Q_\phi\le(4225R_c/\eta+65)\delta_\phi^{-2}.
$$

At fixed $r_*$ this is a sufficient quadratic call bound. Its constant contains $(1-r_*)^{-1}$; if $1-r_*$ also shrinks proportionally to $\delta_\phi$, the budget can again be cubic. The original cubic budget in coordinate error $E$ still gives the stronger near-pure coordinate certificate. This compares sufficient bounds, without optimality or a necessity claim on the actual RH support.

**A finite occurrence reader attains the required precision.** Run the rational-turn algorithm in this page's full-carrier section with its tolerance $\varepsilon=\delta_\phi/4$. Signed-height error at most $\delta_\phi/128$ contributes angular error at most $\delta_\phi/32$ by the circle speed bound four; finite rational-turn arithmetic adds at most $\varepsilon/8=\delta_\phi/32$. The total is at most $\delta_\phi/16$ radians, less than $\delta_\phi/64$ turns, supplying the selector certificate. Its acquisition still costs $C_{\rm occ}(o,\delta_\phi/128)$, without a uniform time bound at unbounded heights. Negative ordinates select conjugate targets and multiplicity labels remain separate; the circle value tends to $-1$ as $\gamma\to0$ and to $1$ as $|\gamma|\to\infty$. Zero and the identified points $\pm\pi$ use circle distance throughout.

Each copy still uses $P$ controlled operations and $P$ clean flag inputs, with the common $M_\phi$-entry sample table. Reset, reference return, frame alignment, accuracy certificates and clocks retain the preceding actual contracts. Fresh product systems and environments without feedback make repeated outputs conditional tensor powers of the same $\rho(r_o,\phi_o)$; reused quantum memory needs the next section's joint return certificate. The [mixed readout, full-law score and total resource account](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score) then give a finite RMS guarantee. At $m=0$, calls vanish and $z=1$; alias meshes $M=1,2$ and meshes $3\le M<8$ are outside this argument certificate. Floor $r_*=1$ excludes nonempty nonalias outputs, $r_*=0$ cannot ensure phase access, and zero angular tolerance is outside this finite construction.

## Source boundary for joint operations and reset

<a id="mirror-arc-qomega-route-coherent-source-boundary"></a>

**Which source operations suffice, and which joint information remains unspecified?** `ARGUED / MODEL` The [read/write contract in *Quantum Geometry*](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/en/ch34-s21-perception-action-holonomy.md#sec-ch34-21-1) supplies unread pinching, WRITE selected by stored classical records, apparatus steering and common frame changes. Its reset example explicitly supplies $\mathcal R_0(A)=\operatorname{Tr}(A)|0\rangle\langle0|$. Each mathematical contract has a definite role, but selection by classical records has not specified coherent control's off-diagonal blocks.

At one step $P$, the literal dilation requires the fresh-flag isometry $|0\rangle\psi\mapsto|0\rangle\psi|0\rangle$, $|1\rangle\psi\mapsto|1\rangle(P\psi|0\rangle+Q\psi|1\rangle)$. However, provided spent environments never feed back, the producer needs only a weaker retained $CS$ channel. Put $B_P=\Pi_1\otimes Q$ and $A_P=I-B_P$. Then

$$
\begin{aligned}
\Phi_P(\sigma)&=A_P\sigma A_P+B_P\sigma B_P,\\
\Phi_P\!\begin{pmatrix}D_{00}&D_{01}\\D_{10}&D_{11}\end{pmatrix}
&=\begin{pmatrix}
D_{00}&D_{01}P\\PD_{10}&PD_{11}P+QD_{11}Q
\end{pmatrix}.
\end{aligned}
$$

The complementary projectors $A_P,B_P$ have ranks three and one. This is **joint two-outcome pinching**: coherence within the three-dimensional complement must survive, rather than splitting that complement into three classical outcomes. The formula follows by tracing $E$ in the fresh-flag dilation. Each later step acts only on current $CS$ and a new flag and therefore commutes with tracing every old flag. Induction gives the same retained $CS$ output for the entire finite word, including correlations with any retained spectator. A genuine joint READ of $\{A_P,B_P\}$ therefore suffices. An unrestricted Toffoli on arbitrary flag inputs outside the fresh $|0\rangle_E$ domain is unnecessary, as is retaining a full dilation in an apparatus satisfying this reduced contract.

One identity covers the whole path family and both traversals:

$$
U_{P(s)}=(I_C\otimes R(s)\otimes I_E)U_{P_0}
(I_C\otimes R(s)^\dagger\otimes I_E).
$$

The channel $\Phi_{P(s)}$ has the corresponding conjugacy identity. In the $P_0,Q_0$ basis, $U_{P_0}$ flips $E$ exactly when $C=1,S\in Q_0$, identifying the literal model's fixed coupling. Multiplying $R(s)$ and its inverse by matched scalar phases cancels those phases exactly, leaving $P(s)$ and both joint formulas unchanged. The separate datum is the **active arm's phase relative to the idle arm**.

To prove source non-implication, even additionally granting every ordinary $SE$ unitary channel permits replacing $W_P$ by $e^{i\chi}W_P$ without changing that channel or either classical branch. Its controlled extension instead has $01$ block $e^{-i\chi}D_{01}P$ and the conjugate factor in the $10$ block. These are valid completely positive trace-preserving extensions. On the actual first-step input $|+\rangle\langle+|\otimes P_0$,

$$
p(s)=\operatorname{Tr}(P(s)P_0)
=1-\frac23\sin^2s\ge\frac13.
$$

The choices $\chi=0,\pi$ give probe marginal distance $p(s)$ and retained $CS$ distance $\|P_0P(s)\|_1=\sqrt{p(s)}$. The latter follows by diagonalizing the difference through the singular values of its off-diagonal block $P_0P(s)$. Thus the ambiguity affects a reached input. In any nonempty finite word, step phases multiply $z$ by $e^{i\sum_a\chi_a}$; inserting $\pi$ at one step reverses nonzero $z$. Dephasing the control gives another extension with the same classical branches. These examples show that the restricted source contracts do not determine the joint coherent action; they do not contradict the model explicitly granting $U_P$. A separate grant of arbitrary joint channels on composite systems, or of this joint READ, itself supplies the additional model capability.

The [native bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) act on quaternions as $q\mapsto aq\bar b$, with six-bit classical addresses; the source has not bound them to independent $C,S,E$ tensor ports. A single ray is not automatically a suitable carrier for every gate: take $G(q)=Lq\bar L$. Then $H_i(1)=H_i(i)=i$, but $G(1)=1,G(i)=j$ and the output readings are $i,-i$. The source also includes paired references and joint singlet readout, so no assumption that all operations are local is licensed, nor does finite endpoint closure rule out path holonomy. The conclusion is that the carrier and coherent extension have not been source-instantiated, rather than physical nonimplementability.

**What does the source's local reset already prove?** Once $E$ is identified as the local port of $\mathcal R_0$, expand any spectator state as $\omega_{AE}=\sum_{a,b}\omega_{ab}\otimes|a\rangle\langle b|$. Then

$$
(\operatorname{id}_A\otimes\mathcal R_0)(\omega_{AE})
=\operatorname{Tr}_E(\omega_{AE})\otimes|0\rangle\langle0|.
$$

Thus replacement exactly decouples even entangled inputs, and half-diamond error $r$ automatically bounds correlated-input error by $r$. No additional axiom of spectator decoupling after this reset is needed. It neither restores a different already-correlated reference $R$ nor certifies absence of feedback from a reused bath.

The finite mixed output illustrates why returning a reference marginal is insufficient. Write its spectral decomposition as $\rho=\lambda_+\rho_++\lambda_-\rho_-$, with orthogonal pure eigenstates and $\lambda_\pm=(1\pm|z|)/2$. A reference can retain one bit drawn with these weights and emit the same selected eigenstate on each call. Both its own marginal and every emitted marginal are correct, but two outputs have state $\lambda_+\rho_+^{\otimes2}+\lambda_-\rho_-^{\otimes2}$. For $O=\rho_+-\rho_-$, the joint $O\otimes O$ mean is one, whereas the product output gives $|z|^2<1$. Exact pure marginals force a product in the limiting boundary case, where this witness does not apply.

For a concrete repeated-use realization, one sufficient joint certificate is

$$
\frac12\left\|\widehat{\mathcal G}_a\circ\mathcal I_\eta
-\mathcal I_\eta\circ\mathcal G_a\right\|_\diamond\le e_a,
\qquad \mathcal I_\eta(D)=D\otimes\eta_R.
$$

Here $R$ lists all reused memory, $\mathcal G_a$ is the ideal retained channel with required replacements, and actual $\widehat{\mathcal G}_a$ includes the corresponding reference action. This certifies both correct coherent action and reference decoupling from arbitrary spectators. Contraction and successive triangle inequalities bound the whole finite word and then $j$ preparation runs by initial error plus $\sum_a e_a$, including reset and preparation steps. Full diamond-domain control is sufficient; a proved invariant containing all reached joint inputs permits the same certificate on that domain and its spectator correlations alone. A discarded bath never used again need not return to its initial state; reused memory must be included.

The finite phase-copy map and original-law consumer are therefore composed within the explicit coherent model on the same loop. Native tensor encoding, a phase-fixed joint coupling or joint READ, and a reusable reference process with actual costs remain uninstantiated. The next useful source task is to check **one actually proposed native joint port** for $D_{01}P,PD_{10}$, coherence in the rank-three complement and the reference-return certificate over the finite horizon, together with its costs. That evidence would decide whether the existing producer applies to the port. In the absence of new port or process evidence, this source analysis ends at the precise boundary above; assuming the same controlled interface again cannot establish an endogenous physical source or a unified theory.

## Coherent overlap phases from endpoint reflections {#ou-actual-balanced-coherent-overlap-reflections}

`MODEL / ARGUED` On the balanced routes let $u,v$ be the signed unit Gauss normals of a leg of elapsed length $h$, including a partial leg at the shutter. The quaternion AXIOM-Ω reading is $(1+u\cdot v)/2$. Its deficit in clock units is $1-u\cdot v=O(h^2)$ on the regular patch, and $-\log(u\cdot v)=1-u\cdot v+O(h^4)$. The sum of these replacement errors is $O(L^4)$ at every prefix and at the terminal. [Balanced prefix and terminal comparison](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

Assume reversible coherent preparation of the endpoint normals by shutter and leg, controlled reflections $R_u=I-2|u\rangle\langle u|$, $R_v=I-2|v\rangle\langle v|$, and a retained signed ordinate $\Gamma$ supplying ancilla rotations $e^{-it\Gamma Z_{\rm P}/2}$ at programmed signed exposures $t$. Use the same draw and calibrated timing on both path arms. Normal preparations are erased by their inverses. A common schedule can pad an absent leg with $v=u$ and count the same legs on both arms. The result below counts reflection and drive invocations in this interface. A physical realization must supply these coherent controls and their common timing.

### The reflection sequence

Put $\phi=2\arccos(u\cdot v)$. On the normal plane $W=R_vR_u$ has eigenphases $\pm\phi$. Selecting $W$ on ancilla zero and $W^{-1}$ on ancilla one gives $e^{i\alpha Z_{\rm P}}$ for either signed eigenphase $\alpha=\pm\phi$. Conjugation on the ancilla gives $A=e^{i\alpha X}$ and $B_b=e^{i\alpha(\cos b\, X+\sin b\,Y)}$. Conjugate $A$ by $e^{-ibZ_{\rm P}/2}$ to obtain $B_b$. For $K(\alpha,b)=AB_bA^{-1}B_b^{-1}$, define $S(\alpha,b)=K(\alpha,b)K(-\alpha,b)$. The commutator of $iX$ and $i(\cos b\,X+\sin b\,Y)$ is $-2i\sin b\,Z_{\rm P}$. Taylor expansion therefore gives
$$
S(\alpha,b)=E(\alpha,b)+O(\phi^4),\qquad E(\alpha,b)=e^{-4i\phi^2\sin b\,Z_{\rm P}}.
$$
The cubic terms cancel in the product. The estimate holds with its first two derivatives in $b$ because the Taylor coefficients and their derivatives are uniformly bounded on one period. It acts with the same leading phase on both eigenspaces. If $u=v$ every controlled reflection product here is the identity.

To weight a sine by $w\in[-2,2]$, take $\xi=\arcsin(w/2)$ and define
$$
P_w(b)=S(\alpha,b-\pi/2+\xi)S(\alpha,b-\pi/2-\xi)^\dagger,\qquad
D_w(b)=e^{-4i\phi^2 w\sin b\,Z_{\rm P}}.
$$
The two corresponding $E$ factors have product $D_w$, by sine subtraction. The difference $P_w-D_w$ and its $b$ derivative vanish at $\xi=0$. Their $\xi$ derivatives are $O(\phi^4)$ by the two differentiated estimates above. Thus the difference has $C^1$ norm $O(|w|\phi^4)$. Use the centered unitary $P_w(b)P_w(0)^\dagger$. Its error from $D_w(b)$ vanishes at $b=0$, has uniform norm and derivative $O(|w|\phi^4)$, and is bounded by $O(|w|\phi^4\min(1,|b|))$. Larger weights are split into pieces of magnitude at most two. A sequence with $\sum_jw_j\sin b_j=-\kappa\Gamma/32$ writes the phase $e^{i\Gamma\kappa(1-u\cdot v)}$ to leading order on ancilla zero, since $1-\cos(\phi/2)=\phi^2/8+O(\phi^4)$. These are vector-norm error estimates after preparing a carrier in the normal plane and then applying the inverse preparation.

### Choosing the drive rotations

For a fixed finite signed catalogue use the distinct positive heights $\gamma_1,\dots,\gamma_J$ and choose $a>0$ with $a\gamma_j<\pi/2$. The matrix $\sin(k a\gamma_j)$ for $1\le k\le J$ is invertible. Dividing its rows by $\sin(a\gamma_j)$ gives the first $J$ Chebyshev polynomials of the second kind evaluated at distinct $\cos(a\gamma_j)$. Hence a fixed sine sum with $b_k=k a\Gamma$ realizes $-\kappa\Gamma/32$ on both signs. The weights depend on the catalogue, while the drive sees the retained mark only through its linear rotations. The number of calls is fixed in $L$, and the vector error per leg is $O(h^4)$.

For a continuum or a growing catalogue in $|\Gamma|\le T$, with $T\ge1$, put $a=\pi/(4T)$ and truncate the Taylor series of $\arcsin x$ at odd degree $n=O(\log(1/L))$. Apply it at $x=\sin(a\Gamma)$ and multiply by $-\kappa/(32a)$. The positive Taylor coefficients sum to $\pi/2$. On $|x|\le1/\sqrt2$ the tail is bounded by $O(|x|(1/\sqrt2)^{n+1})$. Choose the degree so the error is $O(|\Gamma|L^2)$. Each odd power of sine has sum of absolute sine coefficients at most one by its exponential expansion. The resulting weights satisfy $\sum_k|w_k|=O(T)$ and use only $1\le k\le n$. Splitting the weights requires $O(T+n)$ sequences. Since $\min(1,|b_k|)\le ka|\Gamma|$, the centered error summed over the weights is $O(|\Gamma|nh^4)$. Including polynomial truncation, the vector error per leg is $O(|\Gamma|(nh^4+h^2 L^2))$. The schedule uses $O(T+n)$ invocations each of the endpoint reflections and the signed drive. With a fixed positive displacement cap, harmonic $k$ takes at most $O(k)$ segments on the retained band. In the exponential expansion of $\sin^{2r+1}$, the sum of absolute coefficients weighted by frequency magnitude is the mean absolute displacement of a symmetric walk of $2r+1$ steps, at most $\sqrt{2r+1}$. The $\arcsin$ coefficients are $O((r+1)^{-3/2})$ by the central binomial bound, so $\sum_k k|w_k|=O(T\log(n+1))$. Rounding the number of pieces up contributes $O(n^2)$ segments. The total drive segment count is $O(T\log(n+1)+n^2)$, and the same weighted estimate sharpens the centered vector error to $O(|\Gamma|h^4\log(n+1))$.

### Comparing the balanced routes

Write the phases for all completed legs and the current partial leg with the same mark. Use a calibrated lag computed from the reference route's replacement clock to compensate its prefix against its terminal. This lag is independent of the route being tested and is supplied by the same linear signed drive. The replacement clocks differ from the reset clocks by $O(L^4)$ and leave the reference phase canceled. At the shutter after the join band the other route has lag of magnitude $D+O(L^4)$, where $D=\Theta(L^3)$. Combining the at most three leg estimates and the calibrated lag, the comparison differs from the ideal phase comparison in joint output vector norm by $O(|\Gamma|L^4\log(1/L))$ on the growing band. The fixed catalogue gives $O(L^4)$ with its fixed weights.

For a bounded law and a block of $m$ calls with the same mark, the vector errors add by telescoping the unitaries on the ideal clean inputs. Taking the dark projection and its square-integrable norm bounds the change in the square root of the dark probability by the same accumulated vector error. For $mTD$ bounded by a small constant the ideal signal amplitude is of order $mD$ for a fixed bounded law of positive second moment. The vector error is $o(mD)$, so the null probability is $o(m^2D^2)$ and the other probability remains of order $m^2D^2$. The fresh and reused comparison orders of the terminal test follow by counting dark outcomes with a threshold between the two conditional means.

For fresh full Poisson draws, take $T=\Lambda/D$ for a sufficiently large fixed $\Lambda$. On $|\Gamma|\le1/(2D)$ the vector error is $o(|\Gamma|D)$, and the dark probability on the nonreference route is bounded below by a positive constant times $\Gamma^2D^2$. The truncated second moment yields an average lower bound of order $D\log(1/D)$. On the reference route the vector-error square averaged through $T$ is $O(L^8\log^2(1/L)\,T\log T)=o(D\log(1/D))$. Outside $T$ any valid drive behavior contributes at most the Poisson tail $O(D\log(1/D)/\Lambda)$ per shot. One can use this experiment with a drive defined on the full spectrum, or use the conditioned spectrum through $T$ and omit the tail term. The conditional dark-rate gap is of order $D\log(1/D)$ and both dark probabilities are of this order or smaller. Counting fresh comparisons therefore suffices at order $1/[D\log(1/D)]$. This comparison count excludes the internal reflection and drive invocations.

### Phase estimation at the Poisson cutoff

The endpoint reflection circuit also admits a construction with $O(L^{-2})$ reflection calls per comparison when $T$ is of order $D^{-1}$. Supply the same reversible normal preparations and controlled $W$. The fixed ancilla operations now include a Fourier transform and reversible finite-precision arithmetic. Let $m$ be the length of a sine window and choose a power of two $Q$ with $m+1\le Q<2(m+1)$. Prepare coefficients $c_k=\sqrt{2/(m+1)}\sin(\pi(k+1)/(m+1))$ for $0\le k<m$ on the $Q$-point register. Controlled powers of $W$ give coefficients $c_ke^{ik\alpha}$ on its eigenphase $\alpha$. Apply the inverse Fourier transform and denote its possible phase estimates by $\theta_j=2\pi j/Q$.

For the resulting probabilities, $\mathbb E[e^{i(\theta_j-\alpha)}]=\sum_{k=0}^{m-2}c_kc_{k+1}=\cos(\pi/(m+1))$. The Fourier sum selects index differences equal to one modulo $Q$, and the support excludes every other difference in that class. The final equality follows from the adjacent-coordinate recurrence for the sine vector. Since squared circular distance is at most $\pi^2/4$ times squared chord distance, the root mean square circular error is $O(m^{-1})$ uniformly in $\alpha$.

Fix $C$ with $|\alpha|\le CL$ for the relevant normal pairs and put $f(\theta)=1-\cos(\min\{d(\theta,0),CL\}/2)$, using circular distance $d$. The function is $O(L)$-Lipschitz and has the value $1-u\cdot v$ at both true eigenphases. Reversibly compute a nonnegative dyadic approximation to $f(\theta_j)$ with error at most $\eta$. Its register needs $O(1+\log(L^2/\eta))$ bits when $\eta<L^2$. Use each bit as a phase qubit for the corresponding fixed dyadic signed exposure, then erase the arithmetic and reverse the phase-estimation circuit. A marked $Z_{\rm P}$ rotation on a delay bit gives the phase for a one relative to a zero. Its common scalar cancels because both path arms run the same list of exposures, including zeroed delay bits on an inactive arm.

By unitarity the final joint vector error is bounded by the root mean square phase error before uncomputation. Thus it is $O(|\Gamma|(L/m+\eta))$ in either eigenphase sector and hence for the prepared normal. The phase-estimation powers and their inverses use $O(m)$ reflection calls. The dyadic exposures sum to $O(L^2)$. With a fixed displacement limit on the retained band, splitting these exposures uses $O(TL^2+1+\log(L^2/\eta))$ physical drive segments. Any known calibration lag of order $L^2$ can use the same exposure model.

Choose $m$ a sufficiently large constant times $L^{-2}$ and $\eta$ a sufficiently small constant times $L^3$. This gives comparison vector error at most $\zeta|\Gamma|D$ on the retained band for any prescribed fixed $\zeta>0$ and all sufficiently small $L$. The quartic replacement of the logarithmic clock is included. At $T=\Lambda/D$, the reference dark probability in the band is at most $O(\zeta^2\Lambda D\log(1/D))$. The nonreference sub-band $|\Gamma|\le 1/(2D)$ still gives a leading lower bound of order $D\log(1/D)$ when $\zeta$ is small. First choose $\Lambda$ large enough if an unconditioned drive is used, then choose $\zeta$ small enough compared with this fixed $\Lambda$. The same count test uses $O(L^{-3}/\log(1/L))$ fresh comparisons, for a total of $O(L^{-5}/\log(1/L))$ reflection calls. A conditioned source through $T$ uses the same estimates with the tail omitted.

For the uniform single-leg reflection-oracle problem there is a matching lower order at this cutoff. Keep $u$ fixed and let the second normal vary in a fixed real plane at angle $\theta$ of order $L$. At a common mark $|\Gamma|\asymp T$ choose two angles separated by order $(TL)^{-1}$ so that $\Gamma\kappa(1-\cos\theta)$ changes by a fixed nonzero angle less than $\pi$. For $T\asymp L^{-3}$ both angles remain in the short-leg band. Each controlled reflection changes in operator norm by at most twice the angle separation. The planar rotation that prepares the endpoint changes in norm by at most the angle separation, if that oracle and its inverse are also supplied. With endpoint access through these oracles, the hybrid argument requires $\Omega(TL)=\Omega(L^{-2})$ queries to reproduce both controlled phases within a sufficiently small fixed error. This lower bound concerns uniform synthesis at the top of the band.

## Reusing the last-join overlap in fresh-mark comparisons {#ou-actual-balanced-last-join-reuse}

`MODEL / ARGUED` Keep the two balanced routes and the shutter $s_0=1/2+ML$ after the join band. Let $E$ be their common terminal unit Gauss normal, $J_i$ the unit Gauss normal at the last join on route $i$, and $P_i$ the normal at the shutter. Put $a_i=1-J_i\cdot E$. The elapsed length from the last join to this shutter is $O(L^2)$. The completed legs cancel within each terminal-minus-prefix clock, so
$$
C_i(L)-C_i(s_0L)=-\log(J_i\cdot E)+\log(J_i\cdot P_i)=a_i+O(L^4).
$$
The first replacement error is $O(L^4)$ since $1-J_i\cdot E=O(L^2)$. The second logarithm is $O(L^4)$ since $1-J_i\cdot P_i=\|J_i-P_i\|^2/2=O(L^4)$. Equality of the exact terminal clocks gives $\kappa[C_2(s_0L)-C_3(s_0L)]=\kappa(a_3-a_2)+O(L^4)$. [Balanced routes and terminal reference](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

The coefficient can also be recovered directly from the two last-join normals. With $p$ the common start and $e_1,e_3$ the two limiting outer directions, the initial length discrepancy is $cL^2/2+O(L^3)$ and the initial direction discrepancy is $cLe_3+O(L^2)$. The middle length is $O(L^3)$. In physical normal coordinates this gives
$$
J_2-J_3=\frac{cL^2}{2}\,dN_p(e_1+e_3)+O(L^3),\qquad
E-J_3=\frac L2\,dN_p(e_3)+O(L^2).
$$
Smoothness of the normal map preserves the displayed leading differences. Since $a_i=\|E-J_i\|^2/2$, subtraction gives $a_3-a_2=cK_tL^3/4+O(L^4)$. Here $dN_p^{\mathsf T}dN_p(e_1+e_3)=K_t(e_1+e_3)$ for the balanced mounting. The normal displacement is $\Theta(L^2)$ while this projection into the clock is cubic. [Prefix expansion](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

### One geometric estimate for the whole experiment

Assume the tested geometry is fixed across the experiment. Supply the common terminal normal, the calibrated reference $a_3$, and endpoint access to the tested last-join normal through the coherent preparation and reflection interface. Write $D=|\kappa(C_2(s_0L)-C_3(s_0L))|$. The sine-window phase estimator applied once to the two normal reflections gives an estimate of $a_i$ with root mean square error $O(L/m+\eta)$ from $O(m)$ endpoint calls and rounding precision $\eta$. Choose $m$ a sufficiently large constant times $L^{-2}$ and $\eta$ a sufficiently small multiple of $D$. At arbitrarily high fixed probability the error multiplied by $\kappa$ is below any prescribed fixed positive fraction of $D$. The common terminal and reference calibration can also be obtained to this precision before drawing any marks. [Reflection phase estimation](#ou-actual-balanced-coherent-overlap-reflections)

Compute the signed lag $e=\kappa(a_3-\widehat a_i)$ and clip it to $[-KD,KD]$ with a fixed sufficiently large $K$. Quantize it at spacing comparable to a small fixed multiple of $D$. This uses a fixed number of signed binary digits for a fixed target error. The estimate may be stored as a classical number or retained in a quantum register whose basis labels encode it. Each new phase comparison uses a fresh independent signed mark and applies the marked drive diagonally on the stored register. For a quantum register, orthogonal label blocks give a mixture of product bit laws with the original label probabilities as mixture weights. On each label the readouts are independent with one common lag. Measurement outcomes can correlate with the retained register.

For a good label the reference lag has modulus at most $\epsilon D$, and the other lag has modulus between $(1-\epsilon)D$ and $KD$ for sufficiently small $L$. The constant $\epsilon>0$ can be made arbitrarily small with fixed confidence. Condition the Poisson law on $|\Gamma|\le T=\Lambda/D$ for fixed $\Lambda>0$. The dark probability is $\mathbb E\sin^2(\Gamma e/2)$. On the reference it is $O(\epsilon^2\Lambda D\log(1/D))$ by the truncated second moment. For the other route the sub-band $|\Gamma|\le\min(T,1/(2KD))$ gives a lower bound of order $D\log(1/D)$, and the Poisson tail and moment estimates give the same upper order. Taking $\epsilon$ sufficiently small yields separated conditional dark probabilities. A threshold on the count over $O(1/[D\log(1/D)])$ fresh comparisons gives any fixed target error after including the initial estimate's failure probability. In the unconditioned model the same conclusion holds if the drive has a valid response on the whole spectrum. Take $\Lambda$ sufficiently large to absorb an arbitrary contribution from beyond the cutoff, and then choose $\epsilon$.

The geometric estimate costs $O(L^{-2})$ endpoint calls for the whole experiment. Only the fresh drives and dark readouts repeat. With the conditioned source, each comparison uses $O(1)$ signed-drive segments under a fixed positive displacement cap, since the sum of the absolute binary delays is $O(D)$ and $TD=\Lambda$. If the delay label is measured directly, separation of the good labels alone also decides the pair. The marked count implements the specified spectral readout.

For the actual pair in the model with counted endpoint oracles, the geometric cost is sharp. Choose preparation extensions related by the minimal planar rotation taking $J_3$ to $J_2$. Both the controlled preparation differences and the controlled reflection differences are $O(\|J_2-J_3\|)=O(L^2)$. The common normal, calibration and signed spectral law are identical in both hypotheses. When the counted last-join oracles are the sole route-dependent inputs, a unitary hybrid bounds output distance by $O(qL^2)$ after $q$ oracle calls, so fixed decision error below one half requires $\Omega(L^{-2})$ such calls.

### Normal copies and native analyzer settings

In a copy model give independent copies of the real last-join ququart and allow the 64 bilateral gates as endpoint selectors before the fixed scalar projector. The common terminal normal can be known or supplied in the same form. Write a unit normal as $q=\sum_{j=0}^3q_j e_j$. Use the four coordinate analyzers and the eight half-unit analyzers $h_\sigma=(e_0+\sigma_1 e_1+\sigma_2 e_2+\sigma_3 e_3)/2$. These are all Hurwitz units. For any such analyzer $r$, pure left multiplication by $\bar r$ moves it to the scalar axis. The required positive half-units and imaginary axes, and their conjugates, are products of two scalar-$1/2$ Hurwitz units. The two right factors can be chosen inverse to each other. The scalar axis itself uses the identity. This uses calibrated endpoint actions on the ququart.

The axis probabilities are $q_i^2$. With $\sigma_0=1$, write $p_\sigma=|\langle h_\sigma,q\rangle|^2$. The six distinct nonconstant cube characters $\sigma_i\sigma_j$ give $q_iq_j=2\mathbb E_\sigma[\sigma_i\sigma_j p_\sigma]$ for $i<j$. Estimating the twelve probabilities to a small multiple of $L^2$ at fixed confidence takes $O(L^{-4})$ copies. It estimates $qq^\mathsf T$ in operator norm to the same order. The unit eigengap bounds the recovered ray's error by a constant times the matrix error. Choose the two signs with positive mutual terminal alignment. Then computing $\|\widehat E-\widehat J_i\|^2/2$ changes the clock by at most $O(L)$ times the ray errors plus their squares. This gives the required small multiple of $D$ at the same fixed confidence. All copies are taken before the marked phase comparisons.

In the last-join copy model $\langle J_2,J_3\rangle=1-\Theta(L^4)$. The trace distance of $q$ pure copies is $\sqrt{1-|\langle J_2,J_3\rangle|^{2q}}$. Thus fixed decision error below one half requires $\Omega(L^{-4})$ copies even with a joint measurement and the common terminal and mark inputs. The native analyzer construction meets this bound for the two calibrated alternatives.

### Recovering the last join from fixed shutters

The last-join normal can be supplied by a schedule chosen independently of the route. Read the signed normal at $0,L/8,L/4,3L/4,7L/8,L$, with Euclidean error at most $\delta$. Let $F(t)$ be the normal curve obtained by continuing the first outer geodesic and $B(t)$ the curve obtained by continuing the last outer geodesic in physical time. They extend across the middle window with uniformly bounded third derivatives in a common regular patch. The first three readings lie on $F$ and the last three lie on $B$. The limiting velocities at $t_0=L/2$ are $dN_p(e_1)$ and $dN_p(e_3)$.

Extrapolate quadratically from the first three readings and independently from the last three, in reverse order. At $t_0$ the value coefficients are $(3,-8,6)$ in either order. The derivative coefficients are $(20,-48,28)/L$ in the forward order and their negatives in the reverse order. These rules are exact on quadratic polynomials in time. Taylor's formula and the measurement errors give value errors $O(L^3+\delta)$ and derivative errors $O(L^2+\delta/L)$. Use hats for these estimates and set $\widehat g=\widehat F'(t_0)-\widehat B'(t_0)$. Its norm is bounded below for $\delta=O(L^2)$, since $dN_p(e_1-e_3)\ne0$.

The true last join time $t_i$ satisfies $t_i-t_0=O(L^2)$. At that time $B(t_i)=J_i$ and $F(t_i)-B(t_i)=O(L^3)$. For the two-leg route the latter difference vanishes. For the three-leg route both the middle leg and the extra continuation time of the first leg are $O(L^3)$. With $g=F'(t_0)-B'(t_0)$, Taylor expansion yields
$$
F(t_0)-B(t_0)+g(t_i-t_0)=O(L^3).
$$
Choose $\widehat t=t_0-\widehat g\cdot(\widehat F(t_0)-\widehat B(t_0))/\|\widehat g\|^2$. The substitution error is $O((L^2+\delta/L)L^2+L^3+\delta)=O(L^3+\delta)$. Thus $\widehat t-t_i=O(L^3+\delta)$. Normalize $\widehat B(t_0)+\widehat B'(t_0)(\widehat t-t_0)$ to obtain the join ray with Euclidean error $O(L^3+\delta)$. With the terminal normal measured to the same tolerance, the squared chord gives $a_i$ to error $O(L^4+L\delta+\delta^2)$. A sufficiently small multiple of $L^2$ for $\delta$ therefore keeps the same fresh-mark comparison order.

The native analyzer tomography obtains this tolerance at all six shutters for $O(L^{-4})$ independent normal copies at fixed confidence. The common signed convention can be fixed by choosing all nearby rays with positive inner product with the initial normal. In the reflection model, a test direction $r$ with known reflection gives $|\langle q,r\rangle|^2=(1+\cos\alpha)/2$ on the normal plane of the product, where $\alpha$ is either product eigenphase. Both signs give the same overlap, including the limiting phases at zero or $\pi$. With the carrier prepared in the unknown normal state, the sine-window estimator estimates this Lipschitz function uniformly with root mean square error $O(1/m)$. Using it for the same fixed tomography settings costs $O(L^{-2})$ controlled endpoint calls for the entire schedule.

These orders are sharp even with freely chosen synchronous shutter times if the route-dependent inputs are only the respective normal oracles or copies. Corresponding outer positions differ uniformly by $O(L^2)$ from the $O(L)$ directional shifts and $O(L^2)$ shifts of their leg times. The whole join band has width $O(L^2)$ and hence the same distance bound, which transfers to the normals. The planar preparation extensions then give the $O(qL^2)$ query hybrid as before. For fresh copies the overlap at every common choice of time is at least $1-CL^4$. For adaptive classical choices with quantum memory, take the square-root fidelity of the two record-and-memory states after each measurement used to choose a shutter. Appending the normal copy multiplies the fidelity in each classical record block by at least $1-CL^4$, and subsequent processing cannot decrease fidelity. After $q$ copies it is at least $(1-CL^4)^q$. The fidelity bound on trace distance requires $q=\Omega(L^{-4})$ for fixed decision error below one half.

### Independent affine sampling clocks on the outer legs

Suppose the apparatus provides three equally spaced normal readings on each outer leg, with the two actual sampling steps unknown and bounded between fixed positive multiples of $L$. Supply the terminal normal separately if needed. Use each triplet's own sample index $0,1,2$ as its coordinate. Assume a fixed interval $[-M,M]$ containing these indices and the respective true join indices $s_*,t_*$. The two normal curves $F(s),B(t)$ in these coordinates have third derivatives $O(L^3)$ on the interval. Their quadratic extrapolants therefore have uniform value error $O(L^3+\delta)$ for normal noise at most $\delta$.

The derivative matrix of $G(s,t)=F(s)-B(t)$ differs uniformly by $O(L^2)$ from the matrix with columns $h_F dN_p(e_1)$ and $-h_B dN_p(e_3)$, where $h_F,h_B$ are the two actual steps. The constant matrix has least singular value bounded below by a positive multiple of $L$. Integrating the difference of the derivative matrices along a line in the parameter box gives $\|G(s,t)-G(s',t')\|\ge c_0 L\|(s,t)-(s',t')\|$ there for small $L$. The required slopes and origins belong to the proof and need no numerical estimates.

The true first and last joins obey $\|G(s_*,t_*)\|=O(L^3)$ by the middle-leg length. Minimize $\|\widehat F(s)-\widehat B(t)\|$ over the parameter box. At a minimizer the true residual is $O(L^3+\delta)$, by comparison with $(s_*,t_*)$. The two indices are each accurate to $O((L^3+\delta)/L)$. Evaluating and normalizing $\widehat B$ at the fitted index recovers the last join normal to $O(L^3+\delta)$. The terminal deficit again has error $O(L^4+L\delta+\delta^2)$. Equal spacing within each triplet and the stated bounds on shutter placement suffice for this result, with independent unknown clock offsets and gains on the two legs.

## Exact coherent readout of the calibrated routes {#ou-actual-balanced-exact-route-readout}

`MODEL / ARGUED` At the post-join shutter the last-join normal lines have acute angle $\delta=\arccos|J_2\cdot J_3|=\Theta(L^2)$. Let $R_j=I-2|J_j\rangle\langle J_j|$. Assume one query supplies the controlled $R_j$ on the tested route. The calibration supplies $J_3$, $\delta$, and the signed lag $d=\kappa[C_2(s_0L)-C_3(s_0L)]$ for the specified pair. Known controls and the calibrated $R_3$ are free in the geometric query count. In this interface the exact worst-case query number for route classification is
$$
n=\left\lceil\frac{\pi}{4\delta}\right\rceil.
$$
The classification needs a reference line and an angle. The off branch of the controlled query supplies an invariant component even without a calibrated rotation plane. [Last-join displacement](#ou-actual-balanced-last-join-reuse)

Write $W_j=R_jR_3$. Then $W_3=I$, while $W_2$ is a planar rotation through an angle of magnitude $2\delta$. Take $b=\cos(2n\delta)\le0$ and $p=(1-b)^{-1}$. Prepare
$$
|v\rangle=(\sqrt{1-p}|0\rangle+\sqrt p|1\rangle)\otimes|J_3\rangle.
$$
Use $n$ queries to apply $W_j^n$ on the on branch. The route-three output is $|v\rangle$. Its overlap with the route-two output is $1-p+p\langle J_3,W_2^nJ_3\rangle=1-p+pb=0$. The inequality for $b$ holds because the first multiple $2n\delta$ to enter $[\pi/2,\pi]$ lies in that interval for $2\delta\le\pi/2$. For $2\delta\in[\pi/2,\pi]$ a single query suffices. The two-outcome projector onto $v$ and its complement therefore classifies the pair exactly.

For optimality, dilate all common operations and retain the measurement registers. A worst-case bound of $q$ calls allows early termination and adaptive choices via branches with the query switched off. For the two pure expanded states write their projective angle as $\arccos|\langle x,y\rangle|$. The unitary for a single call on route three relative to that on route two has eigenvalues among $1,e^{2i\delta},e^{-2i\delta}$, including any auxiliary or skipped-call sectors. When $\delta<\pi/4$, the real part of its expectation is at least $\cos(2\delta)>0$ in every unit state. Thus changing a single call moves a state by projective angle at most $2\delta$. The triangle inequality, with the common operations acting isometrically, bounds the final angle by $2q\delta$. Perfect discrimination requires orthogonal expanded states, so $2q\delta\ge\pi/2$. For $\delta\ge\pi/4$, zero calls leave identical output states and the displayed formula gives one. At $\delta=0$ the two reflection oracles coincide.

### Reversible use of the route bit

Assume a coherent route register controls the tested reflection without disturbing the route or attaching an extra route-dependent phase, and that the inverse query is available. On the two orthogonal outputs, the common unitary $P_v\otimes I+(I-P_v)\otimes X$ computes the route bit into a clean qubit, with value one on route two. Use the bit to program $d$ on the comparison arm with the same signed mark $\Gamma$, producing $e^{i\Gamma d}$ on that arm for route two and the identity for route three. Reverse the bit computation and then the reflection sequence. The probe and route bit return to their initial states, including when the route is superposed. Forward decoding costs $n$ tested reflections, and cleanup costs $n$ more. The same bit can control an entire sequence of marks and comparisons before cleanup if the route and the lag table are fixed.

The registered signed displacement echo can use $z=\Gamma d/4$ for the nonzero lag. With a fixed chart displacement cap $z_{\max}>0$, one echo then covers $|\Gamma|\le 4z_{\max}/|d|$. This uses the cubic calibrated lag $|d|=\Theta(L^3)$ as input. A retained signed Poisson band of height $\Lambda/|d|$ with fixed $0<\Lambda\le4z_{\max}$ therefore allows fresh-mark dark readouts of order $|d|\log(1/|d|)$ per comparison, by the truncated second moment and a sufficiently small fixed sub-band. The marked synthesis requires the controlled last-join reflection, the calibrated pair, and the same-mark signed displacement drive. Implementation of the tested reflection by the fixed bilateral gate table remains open. [Signed echo and retained-band cost](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

### Accuracy of the calibration

Let $\widehat J_3$ be a reference line within projective angle $\eta$ of $J_3$, and let $0<\widehat\delta\le\pi/2$ be the angle used in the algorithm. Put $\widehat n=\lceil\pi/(4\widehat\delta)\rceil$ and choose $p$ from $\widehat\delta$. First keep $J_3$ exact and use this weight and query count. Route three still decodes with certainty. The route-two amplitude in the wrong probe projector is at most $2\widehat n|\delta-\widehat\delta|$, by the Lipschitz bound for cosine. The norm error of the coherently decoded bit is at most $\sqrt2$ times this amplitude. Next replace $J_3$ by $\widehat J_3$ in the probe, known reflection, and analyzer. The projector difference is $\sin\eta$, so the controlled-reflection replacement contributes at most $2\widehat n\sin\eta$ by a unitary hybrid. The probe and bit flip change by $O(\eta)$. These give a uniform norm error $O(\widehat n(|\delta-\widehat\delta|+\eta))$ on arbitrary route superpositions, also with entangled auxiliaries.

Write $\sigma$ for the maximum wrong-bit amplitude over the two routes. The estimates above give
$$
\sigma\le \min(1,2\widehat n|\delta-\widehat\delta|+2\widehat n\sin\eta+2\sin(\eta/2)+2\sin\eta).
$$
The whole program can be applied, and the bit and probe cleared, with coherent norm error at most $2\sigma$ from decoding. Indeed, subtract the ideal program on the correct bit before undoing the decoder. The difference vanishes on the correct bit and has norm at most twice the wrong-bit amplitude, even if each bit block contains many operations and entangled auxiliaries. For a fixed classical route the transcript is a mixture of the complete correct-bit and wrong-bit laws. Its total variation error from decoding is at most $\sigma^2$, charged once to the entire transcript.

A signed lag error adds at most $\min(2,|\widehat d-d|\sum_j|\Gamma_j|)$ in coherent norm by telescoping the marked gates. For independent dark readouts one can use a better bound at the comparison budget of interest. Put $D=|d|$, take cutoff $T=\Lambda/D$ for fixed $\Lambda>0$, and assume $|\widehat d-d|\le rD$ with $0\le r\le1$. The dark probability $p_T(x)=\mathbb E[\sin^2(\Gamma x/2)\mid |\Gamma|\le T]$ satisfies $|p_T'(x)|\le |x|\mathbb E[\Gamma^2\mid|\Gamma|\le T]/2$. In the interval joining $d$ and $\widehat d$ the magnitude of $x$ is at most $2D$. The spectral second moment is $O(T\log T)$, giving $|p_T(\widehat d)-p_T(d)|=O_\Lambda(rD\log(1/D))$. Using a common uniform variable per readout couples $O(1/[D\log(1/D)])$ dark bits with total variation error $O_\Lambda(r)$. Including decoding gives $\sigma^2+O_\Lambda(r)$ for the whole fixed-geometry experiment. [Retained spectral moments](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

## Last-join reflections and the literal bilateral gates {#ou-actual-balanced-native-reflector}

`MODEL / ARGUED` Work on the four-mode carrier with the signed real quaternion endpoint matrices. The 64 letters are $x\mapsto ax\bar b$ with Hurwitz units $a,b$. Every word preserves orientation. For a real unit line $J$ let $P_J=|J\rangle\langle J|$ and $R_J=I-2P_J$. The distance in operator norm from any literal endpoint word to $R_J$ is exactly $2$. The relative orthogonal map has determinant $-1$, hence contains the eigenvalue $-1$. [Literal gates and their twelve probe lines](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

Suppose the carrier additionally has the signed scalar-line reflection $R_1(x)=-\bar x$. Let $H$ denote the 24 Hurwitz units. Quaternion conjugation swaps the two factors of $x\mapsto ax\bar b$. Every enlarged word therefore has the form $ax\bar b$ or $-a\bar x b$, with $a,b\in H$. The first form is orientation preserving. Conjugating the second form by left multiplication by $a$ reduces it to $x\mapsto-\bar x c$, where $c=\bar a b\in H$. Write $c=\cos\alpha+u\sin\alpha$ with $u$ an imaginary unit and $0\le\alpha\le\pi$. On $\operatorname{span}(1,u)$ the map is a two-dimensional reflection. On its orthogonal complement it is right multiplication by $c$, which rotates through an angle of magnitude $\alpha$. The real parts of Hurwitz units give $\alpha\in\{0,\pi/3,\pi/2,2\pi/3,\pi\}$.

When $\alpha=0$ the word is $R_a$. If $\alpha\ne0$, the second singular value of the word minus $I$ is $2\sin(\alpha/2)\ge1$. A rank-one perturbation of $I$ cannot reduce the resulting distance below that second singular value. Indeed, the kernel of $P_J$ intersects the span of the first two right singular vectors nontrivially. Thus every word at distance less than $1$ from a rank-one reflection is itself one of the twelve Hurwitz-line reflections. Each of the twelve occurs because the literal words generate the bilateral Hurwitz group and $R_a=L_aR_1L_a^{-1}$.

Two distinct Hurwitz lines meet at angle at least $\pi/3$. For the balanced routes let $0<\delta=\arccos|J_2\cdot J_3|$ and suppose $\sin\delta\le\sqrt3/4$. If two enlarged endpoint words approximate $R_{J_2},R_{J_3}$ within maximum error $e<\sin\delta$, both words are Hurwitz-line reflections. If they coincide, $2e<2\sin\delta=\|R_{J_2}-R_{J_3}\|$ contradicts the triangle inequality. If they differ, their distance is at least $\sqrt3$, whereas the triangle inequality gives at most $2e+2\sin\delta<\sqrt3$. Therefore $e\ge\sin\delta$. This precludes both exact compilation and error $o(L^2)$ in the fixed-frame single-carrier endpoint model, even with the scalar-line reflection. [Balanced last-join separation](#ou-actual-balanced-last-join-reuse)

### Coherent access that supplies the required reflection

On the same four-mode carrier supply a reversible route preparation $A_i|1\rangle=|J_i\rangle$, with $A_i^\dagger$ available and the route preserved coherently. Conjugating a controlled $R_1$ by an unconditional $A_i^\dagger$ before and $A_i$ after implements the controlled $R_{J_i}$ with one forward and one inverse preparation. Equal preparation phases cancel in each branch. Alternatively, grant the fixed-phase flag flip $P_{J_i}\otimes I+(I-P_{J_i})\otimes X$ with the same control. A flag initialized in $|{-}\rangle$ returns to itself and the active arm receives $-R_{J_i}$. A phase $-1$ on that control branch gives $R_{J_i}$. This needs the coherent extension on the full flag space and a phase convention common to the idle and active arms. The existing fixed-loop calculation supplies a similar dilation for a two-mode signal as a model input. Its unread pinching erases the off-diagonal blocks between $P$ and $I-P$, and its reset is a replacement channel. Those channel specifications alone leave the four-mode flag operation undetermined. [Source contract for joint readout and reset](#mirror-arc-qomega-route-coherent-source-boundary)

Finite normal copies have a different exact limitation. Suppose a common deterministic processor and $k$ copies of the tested ray implement $R_{J_i}$ on arbitrary signal input. Dilate the processor. Purity of every required signal output and linearity make the final environment vector $|e_i\rangle$ independent of the signal. Preservation of inner products between the two programmed input spaces forces
$$
\langle J_2,J_3\rangle^k I=\langle e_2,e_3\rangle R_{J_2}^\dagger R_{J_3}.
$$
For the distinct acute pair the left side is a nonzero scalar and the relative reflection on the right is nonscalar. Hence no finite number of raw normal copies supplies this deterministic exact oracle, even with arbitrary common processing. This limitation concerns exact action on arbitrary signal input. The separately specified copy experiment can still distinguish the two routes with fixed error by measuring enough copies.

### Exact programming with a success flag

For two known calibrated lines and $k\ge1$ copies of the tested line, a common processor can nevertheless implement one exact reflection with a success flag. The successful operation is valid on arbitrary signal inputs and entangled auxiliaries. The copy state may be consumed, and no condition is imposed on the signal after failure. Put $c=\cos^k\delta$, $\theta=2\delta$, and let $s_*$ be the largest success probability that is the same under both routes and on every input. The formula also holds for the controlled reflections.
$$
s_*=
\begin{cases}
1-c,&\theta\ge\pi/2,\\
1-c\sin\theta,&\theta<\pi/2,\quad c(\cos\theta+\sin\theta)\le1,\\
\dfrac{1-c^2}{2(1-c\cos\theta)},&\theta<\pi/2,\quad c(\cos\theta+\sin\theta)>1 .
\end{cases}
$$
In particular, for fixed $k$ and $\delta\to0$ the success probability is $k/(k+4)+O_k(\delta^2)$. A success-conditioned query can therefore have positive probability even for one copy in the small-angle limit. This processor requires a calibrated pair and arbitrary common joint processing of signal and program. The failure branch is unconstrained, so this single-call result gives no reusable controlled-reflection oracle for the route classifier.

To prove the formula, let $U_i$ be the intended reflection or its controlled lift and put $V=U_2^\dagger U_3$. Dilate a proposed processor to a common isometry with orthogonal success and failure flags. As in the deterministic case, the accepted output has a signal-independent environment $e_i$. Write $z=\langle e_2,e_3\rangle$. The failure branch has an isometry $F_i$ for each route, since the success probability $s$ is input independent. Preservation of the cross-inner-product matrix gives
$$
cI=szV+(1-s)F_2^\dagger F_3.
$$
For $0<s<1$ this is feasible exactly when some $|z|\le1$ satisfies $\|cI-szV\|\le1-s$. For sufficiency, choose the environment pair with overlap $z$ and set $K=(cI-szV)/(1-s)$. The isometries $F_2=(I,0)^{\mathsf T}$ and $F_3=(K,\sqrt{I-K^\dagger K})^{\mathsf T}$ have cross product $K$. The two output maps then have the input Gram matrix on the joint span of all signals with the two program states. They define a common isometry on that span, which extends using spare environment dimensions.

The spectrum of $V$ consists of $1,e^{i\theta},e^{-i\theta}$ up to multiplicity. When $\theta\ge\pi/2$, their convex hull contains zero. For each complex $w$, the largest distance $|c-w\lambda|$ over these eigenvalues is at least $c$, by a convex combination sending their weighted sum to zero. Taking $w=0$ attains $c$. When $\theta<\pi/2$, at fixed $r=|w|$ the smaller of the real parts of $we^{i\theta}$ and $we^{-i\theta}$ is at most $r\cos\theta$. Taking $w=r$ attains the bound and also places the eigenvalue $1$ no farther from $c$. Over $0\le r\le s$, the minimum norm is therefore attained at $r=\min(s,c\cos\theta)$. If $1-c\sin\theta\ge c\cos\theta$, the minimum norm $c\sin\theta$ at this radius gives the second case. Otherwise the last feasible $s$ lies below $c\cos\theta$, and squaring $\sqrt{c^2+s^2-2cs\cos\theta}\le1-s$ gives the third case. The small-angle expansion follows from $1-c^2=k\delta^2+O_k(\delta^4)$ and $2(1-c\cos(2\delta))=(k+4)\delta^2+O_k(\delta^4)$.

### Restoring the signal after failure

Require the complete failure branch, including any recovery, to return the input signal channel exactly. For the distinct acute pair the largest common success probability is now $1-c=1-\cos^k\delta$. Every exact successful implementation in this model with $s>0$ leaves orthogonal route records in its dilating environment.

To see this, the isometry of an exact identity channel has the form $F_i|x\rangle=|x\rangle|f_i\rangle$ with $f_i$ independent of $x$. The cross-inner-product identity becomes
$$
cI=szV+(1-s)\langle f_2,f_3\rangle I.
$$
Since $V$ is nonscalar, $z=0$, hence $c\le1-s$. At equality, map the two program states to $\sqrt{1-c}|1\rangle|i\rangle+\sqrt c|0\rangle|f\rangle$, with orthogonal success records $|i\rangle$ and common failure state $|f\rangle$. These vectors have the input overlap $c$, so their map extends isometrically. Apply the calibrated $U_i$ controlled by the success record. The signal is untouched on failure. If the successful operation must also preserve the off-diagonal block between the coherent route labels, its branch environments must agree up to the prescribed phase. The orthogonal-record constraint then forces zero success probability. For fixed $k$ the classical-route success probability is $k\delta^2/2+O_k(\delta^4)$.

For fixed $k$, constant success probability and exact success action require conditional failure error of order $\delta$. Measure the failure error by the maximum of the two half-diamond distances to the identity. For the lower bound suppose one call has exact success probability $s\ge s_0>0$ on every input and conditional failure error at most $\epsilon$. Use fresh programs and feed the successful calls into the exact classifier with $n=\lceil\pi/(4\delta)\rceil$ queries. The classifier works with ordinary reflection queries when the calibrated rotation plane and an invariant orthogonal direction are supplied. Use at most $m=\lceil4n/s_0\rceil$ attempts, and compare this protocol with one in which all failures are replaced by identity channels. The success probability is input independent, so in the ideal protocol the chance of fewer than $n$ successes is at most $e^{-9n/8}$ by the binomial lower tail. Once there are $n$ successes it classifies exactly. The real and ideal outcomes on each route differ in total variation by at most $m\epsilon$, by a hybrid over the flagged channels. The real protocol starts with at most $km$ copies, whose two program states have trace distance $\sqrt{1-\cos^{2km}\delta}\le\sqrt{km}\sin\delta=O(\sqrt\delta)$. Contractivity therefore gives
$$
1-2e^{-9n/8}-2m\epsilon\le\sqrt{1-\cos^{2km}\delta}.
$$
In particular $\epsilon=\Omega(\delta)$. [Exact query classifier](#ou-actual-balanced-exact-route-readout)

For the matching upper order choose any fixed $0<s<k/(k+4)$ and use the contraction construction with $z=1$, which is feasible for all sufficiently small $\delta$. The failed conditional channels have Kraus operators $I$ on route two and $K,\sqrt{I-K^\dagger K}$ on route three. Here $K=(cI-sV)/(1-s)$ satisfies $K-I=O(\delta)$ and $I-K^\dagger K=O(\delta^2)$ in operator norm, since $V$ is unitary and $c=1-O(\delta^2)$. For arbitrary input and auxiliary, the $K$ term differs from the identity by at most $(1+\|K\|)\|K-I\|$ in trace norm on unit-norm trace-class input. The second Kraus term contributes at most $\|I-K^\dagger K\|$. The conditional failure error is therefore $O(\delta)$.

## A shared native seed at three shutters {#ou-native-three-shutter-midpoint}

`MODEL / ARGUED` Let $x$ be a signed unit quaternion and let $G$ be the endpoint group of the 64 literal bilateral gates, of order $288$. For three outputs of words from one common seed, register the frame by one common isometry and absorb the first word into the seed. The three outputs are $x,Ax,Bx$ in that frame with $A,B\in G$. They satisfy the sharp inequality
$$
\left\|Ax-\frac{x+Bx}{2}\right\|
 \ \ge\ \frac{3-2\sqrt2}{2}\,\|Bx-x\|.
$$
The inequality applies to signed outputs and to rays oriented toward a common local arc. The central sign $-I$ belongs to $G$, so choosing the signs still leaves one orbit. A common isometry preserves the two norms. [Native bilateral group](appendix-a-actual-body-transport.md)

For any fixed finite group of isometries the ratio has a positive minimum on pairs with nonzero chord. Indeed, $H=2A-I-B$ has kernel $\operatorname{Fix}A\cap\operatorname{Fix}B$. If $Hx=0$, equality of the three norms in $Ax=(x+Bx)/2$ forces $Bx=x=Ax$. Passing to the orthogonal complement of the kernel bounds $\|(B-I)x\|$ by a finite multiple of $\|Hx\|$, and only finitely many pairs occur.

`CERT` For the bilateral group, use the doubled integer matrices $N_A=2A$ and $N_B=2B$, and put $P=2N_A-2I-N_B$ and $Q=N_B-2I$. For all $288^2$ ordered pairs the matrix $P^\mathsf TP-(17-12\sqrt2)Q^\mathsf TQ$ is positive semidefinite. In the exact check, form the matrices from the $24$ Hurwitz units modulo simultaneous signs and evaluate the coefficients of the characteristic determinant $\det(tI+P^\mathsf TP-(17-12\sqrt2)Q^\mathsf TQ)$ by sums of principal minors in $\mathbb Z[\sqrt2]$. Their nonnegativity excludes a positive root and hence excludes a negative eigenvalue of the symmetric matrix. For sharpness use $A$ with doubled left and right units $((1,1,1,1),(1,-1,-1,-1))$, and $B$ with $((1,1,1,-1),(0,0,-2,0))$. The matrix kills $(3-\sqrt2,-3-6\sqrt2,5+3\sqrt2,7)$, and $Q$ does not. Dividing the matrix inequality by the respective endpoint and midpoint scalings gives the displayed constant.

### Consequences for samples of the actual arc

On a regular outer leg take three equally spaced physical shutters separated by order $L$ with node normals $n_0,n_1,n_2$. Smoothness gives $\|n_1-(n_0+n_2)/2\|=O(L^2)$, and the nonzero Gauss derivative gives $\|n_2-n_0\|\ge dL$ for some $d>0$. If each signed native output has error at most $\varepsilon$, the midpoint error is at most $O(L^2)+2\varepsilon$ and the chord is at least $dL-2\varepsilon$. Thus the maximum pure output error is $\Omega(L)$ even when the common seed and common registration vary with $L$. The six fixed shutters in the balanced last-join estimator include such a triple on each outer leg and use $O(L^2)$ precision. [Fixed shutters for the balanced comparison](#ou-actual-balanced-last-join-reuse)

If each reported state is a classical mixture of rays from the same orbit, trace-distance error at most $\eta$ from each pure target implies that for each shutter some orbit ray has squared target overlap at least $1-\eta$. Orienting that ray toward the target gives vector error at most $\sqrt{2\eta}$. The pure bound therefore forces a worst-shutter trace error $\Omega(L^2)$. This order is attainable for a single triplet with freely chosen common registration. Align a native half-turn to fix $n_1$ and reverse its unit tangent $v$. From a seed $\cos(s)n_1+\sin(s)v$ and its half-turn use the two orbit endpoints, with $s$ equal to the shutter step times the speed of the normal at the midpoint. They approximate $n_2,n_0$ to $O(L^2)$. Their equally weighted mixture at the middle shutter has trace distance $\sin^2s$ from its target. This attainment uses control of the common registration and seed.

### A coherent preparation from calibrated normal coordinates

A normal supplied as classical coordinate data admits a reversible preparation using coherent selection of native words. Given a common unit seed $q$ and target unit normal $n$, write $a=n\bar q=\sum_{k=0}^3a_ke_k$ and set $U_a=L_a$ for left multiplication. Each signed coordinate multiplier $L_{\pm e_k}$ is a native endpoint. Prepare a selector ancilla with amplitudes $\sqrt{p_{\pm,k}}$, starting with probabilities $p_{\pm,k}=\max(0,\pm a_k)/2$. Because $\sum_k|a_k|\le2$, distribute the remaining mass equally between $+1$ and $-1$. The selected operations then have weighted sum $U_a/2$. Apply the selector and undo the ancilla preparation to obtain a joint unitary $W$ with zero-ancilla block $M=U_a/2$.

Let $P_0$ project onto zero ancilla and $R=I-2P_0$. The zero-ancilla block of $-WRW^\dagger RW$ is $3M-4MM^\dagger M=U_a$. Hence this joint unitary returns the ancilla to zero on every carrier input and sends the seed to $n$. Conjugating the fixed seed reflection by it gives the reflection about $n$ on the initialized subspace. The construction uses three controlled word selectors or their inverses, coherent ancillary rotations, two ancilla reflections, and a common phase convention for the signed operations. The overall minus sign is part of the phase convention when the preparation is controlled.

If the programmed probabilities have total absolute error at most $\delta$, the block $\widetilde M$ still equals left multiplication by a real quaternion and differs from $M$ in norm by at most $\delta$. Write $\widetilde M=sV$ with $V$ a unit quaternion multiplier and $s=1/2+O(\delta)$. The amplified block is $(3s-4s^3)V$, with scalar $1-O(\delta^2)$ and $V=U_a+O(\delta)$. The leaked vector norm is therefore $O(\delta)$ and the initialized joint output differs from the ideal by $O(\delta)$. Dyadic probability precision $O(L^2)$ can supply the small multiple of $L^2$ demanded by the normal sample reconstruction when calibrated target coordinates are supplied. The target coordinates and coherent controls are inputs to this preparation.

## Normal rays of mixed native orbit samples {#ou-native-mixed-shutter-eigenray}

`MODEL / ARGUED` With a freely chosen common registration and a movable common seed, mixtures of four native endpoints can recover any prescribed normal ray in a small patch. Fix a unit central normal $p$. Carry the scalar axis to $p$ by the shared registration. On its tangent space the four native conjugations by $1,i,j,k$ form the diagonal half-turn group. The orbit of the unit diagonal tangent has vertices $v_1,\dots,v_4$ of a regular tetrahedron. From a single seed the four endpoints are $x_j=\cos r\,p+\sin r\,v_j$.

Let $n$ be any target in the cap of angular radius $\theta_{\max}=O(L)$ about $p$. Take $r$ with $\tan r=3\tan\theta_{\max}$. The tangent tetrahedron contains the ball of radius $1/3$. Hence the tangent slope $z=[n-(p\cdot n)p]/[(p\cdot n)\tan r]$ has barycentric weights $b_j\ge0$ with $\sum_j b_j=1$. Then $\sum_j b_j x_j=\cos r\,n/(p\cdot n)$. All $x_j\cdot n>0$ for small $L$. Set
$$
w_j=\frac{b_j/(x_j\cdot n)}{\sum_k b_k/(x_k\cdot n)},\qquad
\rho_n=\sum_j w_j x_jx_j^\mathsf T.
$$
Now $\rho_n n$ is exactly a positive multiple of $n$, with eigenvalue $\lambda=\sum_j w_j(x_j\cdot n)^2\ge\cos^2(r+\theta_{\max})=1-O(L^2)$. The remaining eigenvalues sum to $1-\lambda$. Thus $n$ is the unique largest-eigenvalue ray, and the trace distance to $nn^\mathsf T$ is $1-\lambda$. The same seed and registration work for all targets in the cap. The weights require the calibrated target ray.

A change in the weights by total absolute error $\delta$ changes the density in operator norm by at most $\delta$. Since the eigenvalue gap is bounded below, the recovered ray changes by $O(\delta)$. The coordinate and half-unit analyzer probabilities recover every real symmetric density matrix by the same diagonal and cube-character identities used for pure normals. Estimating the matrix to a fixed small multiple of $L^2$ takes $O(L^{-4})$ copies, and the inferred ray has the precision required by the balanced clock reconstruction. These mixtures provide a principal-ray readout. Preparing that ray as a pure state uses the coherent interface described separately. [Native midpoint bound and coherent preparation](#ou-native-three-shutter-midpoint) · [Normal analyzer settings](#ou-actual-balanced-last-join-reuse)

### Fixed registration at a free orbit point

Fix the registration and let the limiting normal $p$ have trivial projective stabilizer in the native endpoint group. For a triplet of nearby pure targets tending to $p$ whose first and last rays are separated by $\Theta(L)$, mixtures from one common seed have trace error at least of order $L$. To prove this, suppose their maximum trace error is $\eta=o(L)$. The pure projector test produces one orbit ray at distance $O(\sqrt\eta+L)$ from $p$. The orbit group is finite and the other distinct orbit rays of $p$ are positively separated from $p$. Thus this is the only nearby orbit ray for all sufficiently small $L$. Each mixture can place only $O(\eta)$ weight on the remote rays, by the same projector test and their uniform squared-overlap deficit. Each mixed report is within $O(\eta)$ of the one nearby orbit projector in trace distance. The triangle inequality contradicts the separation of the first and last targets. This obstruction is invariant under the chosen fixed registration.

### Which fixed registrations give quadratic trace error

Suppose a finite set of target normals has expansions $n_j=p+Ld_j+O(L^2)$ with $d_j\perp p$. Let $H_p$ be the registered projective stabilizer of $p$, represented by the signed native operators fixing $p$. Mixtures from one common moving seed attain trace error $O(L^2)$ at all these targets exactly when there is a vector $z\perp p$ such that every $d_j$ lies in $\operatorname{conv}(H_p z)$.

For necessity, the pure projector test gives a native orbit ray within $O(L)$ of $p$. Choose its positive representative as the seed and write it as $p+Lz_L+O(L^2)$ with bounded $z_L$ in the tangent space. The nonstabilizer rays remain a fixed distance from the targets and have total weight $O(L^2)$ in each report. With $P_\perp=I-pp^\mathsf T$, the tangent block $P_\perp\rho_j p/L$ equals a convex average of the $h z_L$, up to $O(L)$, and tends to $d_j$. Taking a subsequence of the seeds and finite weight lists proves necessity. Conversely, if $d_j$ is the average of $hz$ with some probability list, choose the common seed $(p+Lz)/\|p+Lz\|$ and use that list at shutter $j$. Expanding the projectors to first order gives $pp^\mathsf T+L(pd_j^\mathsf T+d_jp^\mathsf T)+O(L^2)$, as required.

The stabilizer acts on $p^\perp$ as the intersection of two tetrahedral rotation groups. If it contains the Klein four group, the two sets of coordinate half-turn axes coincide. The relative mounting then normalizes the octahedral rotation group and its tetrahedral subgroup, so the two tetrahedral groups coincide. The possible stabilizer orders are $1,2,3,12$.

For the six balanced shutters the slope set contains zero and spans the two Gauss directions of the outer legs. An order-two stabilizer gives at most a segment and fails. For order three, all orbit points have the same projection onto the fixed tangent axis, which must vanish because zero is a target slope. The criterion therefore requires the fixed axis to be orthogonal to both leading directions, and this suffices by scaling the regular triangular orbit to enclose all the slopes. The full tetrahedral stabilizer permits any finite set of slopes. The criterion determines the error order under this preparation model.

## Sharp remote orbit weights at an order-three mounting {#ou-native-c3-sharp-remote-weight}

`MODEL / ARGUED` Fix a registered native endpoint group $G$ and a starting Gauss normal $p$ with projective stabilizer of order three. Use the signed stabilizer $H$ fixing $p$, its fixed unit tangent axis $\xi$, and the rotating plane $E=\{p,\xi\}^{\perp}$. Normalized orientation toward $p$ is used for nearby target rays. The local constituents are the $H$ orbit of a single common moving seed. The remote weight of a report is its total projector weight on words outside the projective stabilizer. Let the finitely many targets, including the first shutter $p$, satisfy $n_j=p+Ld_j+O(L^2)$ with $d_j\in E$ and $f_j=\lim_{L\to0}\xi\cdot n_j/L^2$. Put $\Delta f=\max_j f_j-\min_j f_j$. [Fixed-registration convex orbit criterion](#ou-native-mixed-shutter-eigenray)

For a limiting seed $q=a p+e$ with $e\in E$, $\|q\|=1$ and $a>0$, define
$$
m_g(q)=\frac{(p\cdot gq)(\xi\cdot gq)}{a^2},\qquad
W(q)=\max_{g\in G}m_g(q)-\min_{g\in G}m_g(q).
$$
Among families with maximum principal-ray vector error $o(L^2)$, the sharp coefficient of the maximum remote weight is
$$
\frac{\Delta f}{\displaystyle\max_{q\in K}W(q)},\qquad
K=\{ap+e:\ e\in E,\ \|ap+e\|=1,\ a\ge 1/\sqrt3\}.
$$
Here the coefficient is the infimum of the upper limits of maximum remote weight divided by $L^2$. There is a matching lower limit for every family and an exact principal-ray preparation that attains the stated coefficient. If the reported states also have trace distance $O(L^2)$ from the pure targets, the sharp coefficient is $\Delta f/W(p)$.

For the lower bound it suffices to examine a subsequence with maximum remote weight $O(L^2)$. Write the seed as $q_L=a_Lp+b_L\xi+e_L$, changing its overall sign if needed. The local density has support dimension at most three, so the largest eigenvalue of every report is at least $(1-O(L^2))/3$. Its Rayleigh quotient at the reported principal ray $\widehat n_j=p+O(L)$ is $a_L^2+O(L)$, since the local rays all have the same $p$ component. Thus $a_L$ stays bounded below. The vector $\xi-(b_L/a_L)p$ annihilates the local subspace. Contracting the exact principal-ray eigenvector equation with that vector at the first shutter gives $b_L/a_L=O(L^2)$. Take a subsequence with seed limit $q\in K$ and $B=\lim b_L/(a_LL^2)$. The same equation at each shutter gives
$$
f_j-B=\sum_{g\notin\{\pm h:h\in H\}}\frac{w_{j,g}}{L^2}m_g(q)+o(1).
$$
The eigenvalue converges to $a^2$, explaining the denominator. Thus if the maximum scaled weight tends to $m$, all $f_j$ lie in $[B-mM_-,B+mM_+]$, where $M_+=\max_g m_g(q)$ and $M_-=-\min_g m_g(q)$. The interval must cover $\Delta f$. In the trace-accurate model the Rayleigh quotient at $p$ tends to one, forcing $a\to1$.

For attainment fix a seed limit with $W(q)>0$. The group average of the projectors on its orbit is $I/4$, since the left coordinate multipliers alone send each real unit seed to an orthonormal basis. Thus both $M_+,M_->0$. Choose $B=(M_- \max_j f_j+M_+\min_j f_j)/(M_++M_-)$. Set the local axial slope to $BL^2$. For $1/\sqrt3<a<1$ the local triangle has fixed positive inradius about its axial center. At $a=1$ use local circumradius $K_0L$ with sufficiently large fixed $K_0$ to contain the projected target slopes with margin. At the lower endpoint use $a_L^2=1/3+\sqrt L$ so the limiting seed is unchanged. For each target choose a remote extremizer with the sign of the axial slope discrepancy. Orient its ray to have positive $p$ component. A convex combination of its slope and a point in the local triangle gives the target slope, using $O(L^2)$ remote slope weight. If the convex slope weights are $c_g$, use projector weights proportional to $c_g/[(p\cdot gq_L)(n_j\cdot gq_L)]$. This makes $n_j$ an exact eigenray. The local weights tend to equal weights when $a<1$, and the limiting eigenvalues there are $a^2,(1-a^2)/2,(1-a^2)/2,0$. At the lower endpoint the positive gap is of order $\sqrt L$, while the perturbation from the tilted equal local orbit has norm $O(L)$. At $a=1$ the state tends to the pure target. In all cases $n_j$ is uniquely principal. The normalization of the projector weights tends to $1/a^2$, giving the required coefficient $(f_j-B)/m_g(q)$ at a nonzero discrepancy and zero leading weight otherwise. Maximizing $W$ proves attainment. At $a=1$ the exact eigenray and the local radius $O(L)$ give trace distance $O(L^2)$.

### Evaluation from the native group

The unrestricted maximum is explicit in terms of the $288$ known matrices. Set $q=(p+x)/\sqrt{1+\|x\|^2}$ with $x\in E$, $\|x\|\le\sqrt2$. The width is the largest difference between two quadratics $(p\cdot g(p+x))(\xi\cdot g(p+x))$ on that disk. Thus one can maximize each ordered difference on the disk and take the largest of the finitely many maxima. For the trace-accurate width alone there is a smaller formula. Independent octahedral normalizer changes of the left and right coordinates reduce the fixed axis to $d=(i+j+k)/\sqrt3$ and $p=e^{dt}$, $\xi=pd$. This is possible because the two aligned order-three axes are both body diagonals. The native endpoint group is preserved by the normalizer transformations. Write $\mu_k$ for the $k$th roots of unity. The complex projections $z=p\cdot gp+\mathrm i\,\xi\cdot gp$ run over
$$
\mu_6\ \cup\ \frac{\mathrm i}{\sqrt3}\mu_6\
 \cup\ \frac13\mu_6(1+2e^{-2\mathrm it}\mu_3).
$$
Indeed, with $\mathbb H=\mathbb C_d+\mathbb C_d j_d$, $j_d$ a perpendicular imaginary unit, write the left and right factors as $\alpha+\beta j_d$ and $\gamma+\delta j_d$. The projection is $\alpha\bar\gamma+e^{-2\mathrm it}\beta\bar\delta$ in complex coordinates. The six Hurwitz units in $\mathbb C_d$ give the aligned terms, and the other three left cosets have representatives $i,j,k$. These have identical first component $\mathrm i/\sqrt3$ and second components of modulus $\sqrt{2/3}$ at phases spaced by $2\pi/3$. The three displayed sets follow. The width $W(p)$ is the range of $\operatorname{Im}(z^2)/2$ on these projections.

There is a strict distinction between the two accuracy requirements. Always $W(p)\le1$. In the diagonal-axis frame take $q=(1/\sqrt2+(i-j)/2)p$ with $a^2=1/2$. The left half-unit words $(-1+i-j\pm k)/2$ have moments $\mp(3+2\sqrt2)/(4\sqrt3)$. This gives $W(q)\ge(3+2\sqrt2)/(2\sqrt3)>1$ with a positive limiting eigengap. Hence a preparation that preserves the principal ray alone can use a smaller leading remote weight.

### The axial range of the actual balanced routes

Take the fixed order-three axis perpendicular to the two leading outer Gauss directions. Use the balanced mount with meridian $U$, limiting directions $e_1,e_3$ and physical normal to their plane $n_*=e_1\times e_3$. Write $(dN)^\mathsf T\xi=\alpha_* n_*$, where $\alpha_*\ne0$. Put $b=1/\sqrt2$, $R=b\cos\lambda-1/2$, $x=U\cdot e_1=-U\cdot e_3$, $a_s=\min(s,1/2)$ and $d_s=(s-1/2)_+$. The physical normal coordinate of either route at time $sL$ is $L(a_se_1+d_se_3)+O(L^2)$, and its component along $n_*$ is $O(L^3)$. The mounting rotation and the first-order directional changes of the outer legs lie in the outer plane. The middle leg and the corrections from normal-coordinate transport are $O(L^3)$. These bounds also apply through the join band of width $O(L^2)$. Therefore both routes have the same axial second-order profile.

In the latitude chart, subtracting the physical Christoffel symbols from the round Gauss symbols gives the meridional component $b^2\sin\lambda\,\|Y\|^2/R^2$ of the pulled-back Gauss acceleration for a physical vector $r=XU+Y$. Its angular component is $\sin\lambda\,XY/(bR\cos\lambda)$. Contracting with $\alpha_* n_*$ for $r$ in the outer plane uses $n_*\cdot Y=-X(n_*\cdot U)$. Taylor expansion of the Gauss map on normal coordinates now gives
$$
\lim_{L\to0}\frac{\xi\cdot N_i(sL)}{L^2}
=A_0[a_s^2+d_s^2-\chi(a_s-d_s)^2],\qquad
A_0=\frac{\alpha_*(n_*\cdot U)\sin\lambda\, b^2}{2R^2},
\quad
\chi=x^2\left(1+\frac{R}{b^3\cos\lambda}\right).
$$
Since $0<x^2<1/2$ and $0<R<b^3\cos\lambda$, one has $0<\chi<1$. The bracket increases from zero to $1/2$. The six shutters therefore have $\Delta f=|\alpha_*(n_*\cdot U)\sin\lambda|/(8R^2)$, the same for both routes. The local order-three curvature obstruction and the sharp quadratic remote-weight order follow because this quantity is positive. [Balanced branch and its Gauss normals](appendix-g-calibrated-path-noise.md#ou-actual-balanced-one-two-match)

The required fixed registration occurs on the regular body off the waist. In the native frame let $p=i e^{d\pi/12}$ and $\xi=pd$. This has an order-three stabilizer because it transports the diagonal axis to $i d\bar i$. It does not have the full tetrahedral stabilizer. After removing the native left factor $i$, its conjugation rotates by $\pi/6$ about a body diagonal, which is outside the octahedral normalizer. The scalar coordinate of $p$ is $-\sin(\pi/12)/\sqrt3$, inside the regular belt and away from the waist. The meridional component of $\xi$ on the normal sphere has magnitude $\cos(\pi/12)/\sqrt{3-\sin^2(\pi/12)}$, strictly between zero and one. Hence $(dN)^\mathsf T\xi$ has both nonzero meridional and angular components. Its direction can be taken as the physical normal $n_*$ to the outer plane. Within that plane choose the bisector $h$ perpendicular to $U$ and the other bisector $k$ perpendicular to $h$. Then both $U\cdot n_*$ and $U\cdot k$ are nonzero, as required for the balanced construction. The mixtures throughout this section use calibrated target normals to set their weights.

### A common remote mixture for the two routes

The two balanced traces admit the same remote projector weights at each shutter at their optimal leading cost. The traces differ by $O(L^2)$ in norm, and their axial slopes differ by $O(L^3)$ by the uniform second-order expansion. Use the same seed, bias and two extremal remote words in the two exact constructions. The remote slope weights are the positive and negative parts of the axial mismatch divided by the corresponding remote slope differences. The denominators stay bounded away from zero. Hence the remote slope weights of the two routes differ by $O(L^3)$, including at sign changes. The local barycentric weights differ by $O(L)$ because the local triangle has radius at least a fixed multiple of $L$ and the slope difference is $O(L^2)$. In converting slopes to projectors, the weight denominators change by $O(L^2)$ and the final positive normalizer changes by $O(L)$. Each remote slope weight is $O(L^2)$, so the two remote projector weights differ by $O(L^3)$ as well.

Use the exact reference remote weights on both routes, rescaling the other route's local weights to keep their total mass complementary. This changes its density by $O(L^3)$ in operator norm. For a fixed seed limit with $a^2>1/3$, the eigengap is bounded below and its principal ray changes by $O(L^3)$. For a seed limiting to the boundary, the regularization $a_L^2=1/3+\sqrt L$ gives a gap of order $\sqrt L$ and a ray change of $O(L^{5/2})$. Both are $o(L^2)$. In the six-shutter join reconstruction the error in the clock is thus $o(L^3)$. The common remote weights retain the sharp leading coefficient. The local probabilities continue to use the calibrated route normals.

The common schedule can be set directly from the calibrated profile. Let $x_\pm$ be the oriented extremal orbit rays of the actual seed $q_L$ and let $\omega_\pm(L)=(p\cdot x_\pm)(\xi\cdot x_\pm)/a_L^2$. The signs satisfy $\omega_+>0>\omega_-$. At shutter $s$, give the two remote rays weights $L^2[\pm(f(s)-B)]_+/|\omega_\pm(L)|$. The exact conversion normalizer for either route is $1/a_L^2+O(L)$, so these weights approximate either exact remote mixture to $O(L^3)$. The formula uses the finite-$L$ seed even when the seed approaches the boundary of $K$.

## Resolving the direction of an inverse pair with one native analyzer {#ou-native-c3-directional-intensity}

Set $q_\pm=A\pm(\sqrt3/2)r y$ for the two nontrivial inverse words in the common order-three orbit. Here $y$ is a unit vector, $A\perp y$, and $\|A\|^2=1-3r^2/4$, with $0\le r\le1$. The seed and registration specify $A$ and $y$, and the tested input is an unknown choice of $q_+$ or $q_-$. The signed self-overlap with the common seed is the same for both words. A registered scalar intensity at a known analyzer line $z$ gives the probabilities $|z\cdot q_\pm|^2$, whose difference is $2\sqrt3r(z\cdot A)(z\cdot y)$. [The native scalar analyzer lines](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

The twelve analyzer lines are the coordinate axes and the lines with four coordinates of equal absolute value. The average over these lines of $(z\cdot A)^2(z\cdot y)^2$ equals $\|A\|^2/24$. To see it, use the eight signed axes and sixteen signed half-coordinate vectors. The axes contribute $\sum_j A_j^2y_j^2/12$. On the half-coordinate vectors, averaging independent signs gives their weighted contribution
$$
\frac{\|A\|^2\|y\|^2+2(A\cdot y)^2-2\sum_j A_j^2y_j^2}{24}.
$$
The diagonal terms cancel against the axial contribution. Thus at least one analyzer has probability gap at least $r\|A\|/\sqrt2$. The chosen analyzer is fixed before the tested word is known. A literal bilateral letter followed by the registered scalar intensity implements it.

For $r>0$ sufficiently small, a fixed target decision error below one half requires $\Theta(r^{-2})$ independent copies of the tested state in this calibrated two-input problem. Repeated use of the chosen analyzer followed by a midpoint threshold gives the upper bound by concentration of independent Bernoulli outcomes. For the lower bound, $q_+\cdot q_-=1-3r^2/2$, so the trace distance between $n$ pure copies of the two inputs is $\sqrt{1-|1-3r^2/2|^{2n}}\le\sqrt{3n}\,r$ for small $r$. This bounds every collective measurement. The result supplies the directional input for this inverse label test. It assumes that the registered ray can be freely sampled from independent copies of the same tested input.

## Sampling the calibrated local gate weights from actual normal copies {#ou-native-c3-directional-feedforward}

`MODEL / ARGUED` On the actual balanced paths, use a fixed compatible order-three mounting, a common seed whose local orbit has radius of order $L$, and the common remote schedule at the calibrated shutters. This result assumes independent copies of the actual registered normal at the selected shutter, conditional on either path and the retained signed mark. Both candidate normal profiles, the common seed and their required gate weights are calibrated. The selector acts on copies of the unknown actual input. It preserves the signed mark and uses independent ancillary randomness. In this model $O(L^{-2})$ normal copies suffice per shutter to sample the required local word distribution exactly. The mixed output has the calibrated principal normal to $o(L^2)$ and trace error $O(L^2)$. The copy order is necessary at a shutter where the two normals separate by order $L^2$, for a common remote schedule and a localized seed. [Common remote schedule](#ou-native-c3-sharp-remote-weight) · [Native scalar analyzer directions](#ou-native-c3-directional-intensity)

Let $n_i$ be the two calibrated unit normals at a shutter, and put $\delta=\|n_2-n_3\|=O(L^2)$. When $\delta>0$, set $A=(n_2+n_3)/2$ and $y=(n_2-n_3)/\delta$. The vectors $A,y$ are orthogonal and $\|A\|=1-O(L^4)$. The twelve-line fourth moment gives an analyzer $z$ with $|(z\cdot A)(z\cdot y)|\ge\|A\|/\sqrt{24}$. On a copy of $n_i$ its click probability is $p_i=(z\cdot n_i)^2$. Thus $|p_2-p_3|\ge c_0\delta$ for a fixed $c_0>0$. Both $p_i$ lie in a fixed compact subinterval of $(0,1)$ because the product bound keeps both projections bounded away from zero and $A\perp y$. The analyzer is chosen from the calibrated pair before receiving the tested copies.

At the shutter write $\boldsymbol w_i$ for the conditional distribution on the three local words after imposing the common remote schedule. These conditional weights can be taken at least $\eta>0$ in each coordinate, with
$$
\|\boldsymbol w_2-\boldsymbol w_3\|_\infty\le K\delta/L.
$$
Indeed, enlarge the common local triangular orbit to a sufficiently large fixed multiple of the target cap radius. Its three projected slope points then contain the corrected local slopes in a fixed interior fraction of the triangle. In the exact preparation for each route the signed axial discrepancy selects one of two calibrated remote extremizers. The resulting remote slope weights are Lipschitz in the target normal with a bounded constant, since their axial denominators are bounded away from zero and taking a positive part is Lipschitz. Removing the remote slope contribution changes the local slope difference by $O(\delta)$. The inverse barycentric map for the triangle has derivative $O(L^{-1})$. Multiplying its barycentric weights by the reciprocal target overlaps and normalizing has bounded derivative and preserves a positive lower bound on the local weights. The common remote schedule uses these conditional local weights and changes each exact full mixture by $O(L^3)$ in operator norm. Its eigengap stays bounded below, giving an $o(L^2)$ principal-ray error.

Apply the chosen analyzer to $m=\lceil C L^{-2}\rceil$ independent copies with a sufficiently large fixed $C$. Let the binary outcome be one when the number of clicks is at least the integer nearest $m(p_2+p_3)/2$. Write $a_i$ for the probability of this outcome on route $i$. If the count threshold is $k$, the derivative of its probability at parameter $p$ is
$$
m\Pr\{\operatorname{Bin}(m-1,p)=k-1\}.
$$
For every $p$ between $p_2$ and $p_3$, this point lies within a bounded number of standard deviations of the mean. In fact $\sqrt m\,|p_2-p_3|=O(L)$ for the chosen fixed $C$. The Stirling estimates for the binomial mass on the fixed compact probability interval give a lower bound $c_1/\sqrt m$ at that point. Consequently $|a_2-a_3|\ge c_2\sqrt m\,\delta$ with a fixed $c_2>0$.

Put $\boldsymbol v=(\boldsymbol w_2-\boldsymbol w_3)/(a_2-a_3)$. After the binary result zero sample the word from $\boldsymbol w_3-a_3\boldsymbol v$. After result one sample from $\boldsymbol w_3+(1-a_3)\boldsymbol v$. Choosing $C$ large ensures $\|\boldsymbol v\|_\infty\le\eta/2$, so both lists are probabilities because their entries are nonnegative and sum to one. Their mixture under route $i$ is exactly $\boldsymbol w_i$. If $\delta=0$, use the common local distribution directly. Combining this operation with the common remote draw implements the prescribed weight list under either route, conditional on the same retained mark. This supplies an explicit measurement and randomized control for the principal-ray mixture. The copies are the directional input from the actual path.

For the lower bound choose a shutter in the interior of the first leg, for example the one at arclength $L/4$. The first directional change is $cLe_3+O(L^2)$, so the two normals differ by $(cL^2/4)dN(e_3)+O(L^3)$ with $c\ne0$. For the same remote schedule and localized seed, the difference of output densities has norm at most $C_3L\|\boldsymbol w_2-\boldsymbol w_3\|_1$. To obtain this bound subtract one fixed local projector from every local projector in the difference, using the zero sum of the weight differences. The local projector diameter is $O(L)$. The uniform eigengap and the required $o(L^2)$ ray error therefore force total variation $\Omega(L)$ between the two word distributions. A selector with $m$ independent normal copies and route-independent auxiliary inputs has output total variation at most $\sqrt{1-|\langle n_2,n_3\rangle|^{2m}}\le\sqrt m\,\delta$. It follows that $m=\Omega(L^{-2})$ for this classical gate selection. [Balanced first-leg expansion](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

The construction also gives a precision bound. If the conditional copies are independent and each analyzer probability differs from its calibrated value by at most $\varepsilon$, monotone coupling sandwiches the threshold probability between the two binomial tails with parameters $p_i\pm\varepsilon$. On the compact probability interval the tail derivative is $O(\sqrt m)$ by the uniform upper bound on a binomial point mass. Hence the local word law changes by $O(\varepsilon/L)$ in total variation. If the two local output distributions are implemented with total variation error at most $\eta_{\rm loc}$ and the common remote draw with total variation error at most $\eta_{\rm rem}$, the final density changes by $O(\varepsilon+L\eta_{\rm loc}+\eta_{\rm rem})$ in operator norm. Here the local projector diameter is $O(L)$ and the remote projector diameter is bounded. The fixed eigengap transfers the same bound to the principal ray.

### Repeated analyzer access and the reset port

The threshold argument uses a condition on the analyzer records. Independent pure copies are one way to obtain it. If the conditional probability of each click given the retained mark, the route and the entire earlier record is within $\varepsilon$ of $p_i$, the same binomial sandwich holds. Realize the next click by thresholding a fresh uniform variable at that conditional probability. Thresholding the same variable at $p_i-\varepsilon$ and $p_i+\varepsilon$ gives the lower and upper comparison sequences. The precision bound therefore holds under this conditional probability contract as well.

One implementation of the exact contract is a fresh readout register at each call and a route-dependent replay from the common start to the calibrated shutter, with the retained mark on a separate unchanged register. The replay must act only on the fresh readout and fresh or decoupled environment. The source replacement reset supplies the uncorrelated blank state, since the map on a spectator and the reset register is $\omega\mapsto\operatorname{Tr}_{E}(\omega)\otimes|0\rangle\langle0|_E$. The additional operation required is the route-preserving replay into that register. The native guarded kernel proves conditional independence for the elapsed durations through its conjugacy-invariant duration histogram. The analyzer probability depends on the current ray and needs the separate replay or conditional probability contract. For example, drawing one Bernoulli bit with parameter $p_i$ and returning that bit at every call gives the correct individual probabilities but output total variation only $|p_2-p_3|=O(L^2)$, below the $\Omega(L)$ required gate-distribution separation. [Source reset and reference return](#mirror-arc-qomega-route-coherent-source-boundary) · [Conditional native duration law](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)

If only one unknown normal is supplied and the apparatus never accesses the actual path again, a route-independent channel cannot produce the required distribution. Contractivity bounds the output total variation by $\delta=O(L^2)$ regardless of how often the register is read. A quantitative bound also applies to an attempted preparation of $m$ independent normal copies from $k$ copies. Write $s=|\langle n_2,n_3\rangle|$ and let the maximum trace distance to the ideal $m$-copy output on either route be $e$. The triangle inequality and contractivity give
$$
2e\ge\sqrt{1-s^{2m}}-\sqrt{1-s^{2k}}.
$$
At an informative shutter with $\delta\asymp L^2$ and $m\asymp L^{-2}$, joint trace error $o(L)$ requires $k=\Omega(L^{-2})$.

### Coherent endpoint reflection queries

The endpoint-reflection interface gives a second construction. Supply $R_i=I-2|n_i\rangle\langle n_i|$ as one coherent query to the actual shutter normal and supply the known reference $R_3$ and a preparation of $n_3$. Hold the signed mark in a spectator register. Let $\theta=\arccos\langle n_2,n_3\rangle$. The word $W_i=R_iR_3$ acts as identity on route three and rotates through $2\theta$ in the calibrated normal plane on route two. Starting from $n_3$, use $m=\lceil C/L\rceil$ repetitions for a sufficiently large fixed $C$. The two possible output vectors are known in calibration and their distance is $2|\sin(m\theta)|\asymp m\delta$, because $\theta=O(L^2)$. The twelve native analyzer lines give a click probability gap at least a positive constant times $m\delta$. With this click as the binary observation, use the same two probability lists as above. A sufficiently large $C$ gives exact sampling of the two target distributions with $O(L^{-1})$ coherent queries per shutter. Apply the unknown reflection unconditionally to the normal register. [Endpoint-reflection interface](#ou-actual-balanced-coherent-overlap-reflections)

At the informative shutter, the distance between the two reflection matrices is $2\sin\theta=O(L^2)$. A unitary hybrid, also valid after dilating shared measurements and auxiliary operations, bounds the effect of $m$ queries on the output word distribution by $O(mL^2)$. Reproducing the required $\Omega(L)$ separation thus needs $\Omega(L^{-1})$ queries when the reflection is the only route-dependent input. If the error of each implemented reflection is at most $\varepsilon$ in operator norm, the resulting probability error is $O(\varepsilon/L)$ and the local-orbit diameter again reduces the induced principal-ray error to $O(\varepsilon)$.

### An aligned Hopf observation of the actual path

Use the order-three fixed tangent $\xi=pd$, with $d=\bar p\,\xi$ a unit imaginary quaternion, and observe only the Bloch direction $H_d(n_i)=n_i d\bar n_i$. For the actual balanced shutters the common axial expansion gives $\xi\cdot(n_2-n_3)=O(L^3)$ uniformly. Write $\rho_i$ for the pure qubit state with that Bloch direction, $s=\langle n_2,n_3\rangle$, and $f=\langle n_3d,n_2\rangle$. Decomposing $\bar n_3 n_2$ into the plane $\operatorname{span}(1,d)$ and its orthogonal complement gives
$$
\operatorname{Tr}(\rho_2\rho_3)=\frac{1+H_d(n_2)\cdot H_d(n_3)}{2}=s^2+f^2 .
$$
Since $n_3-p=O(L)$ and $\delta=\|n_2-n_3\|=O(L^2)$, we have $|f|=O(L^3+L\delta)=O(L^3)$. The qubit trace distance $t=\sqrt{1-s^2-f^2}$ therefore satisfies $\delta\le C(t+L^3)$ and $t\le\delta$. [Common axial profile](#ou-native-c3-sharp-remote-weight)

If the calibrated $t$ is below $L^3$, use the common reference local weights. The local-orbit diameter and the bound on conditional weight differences give $O(L^3)$ error in the principal ray. Otherwise $t$ is comparable to $\delta$. Choose a Pauli axis whose projection of the Bloch difference has absolute value at least $2t/\sqrt3$. The Bloch midpoint is perpendicular to the difference, so its projection on this axis is at most $\sqrt{2/3}$ in magnitude. The candidate click probabilities are thus uniformly separated from zero and one for small $L$. With $O(L^{-2})$ independent copies of this one Hopf qubit, the same threshold and affine sampling rule realize the calibrated local word weights exactly in this case. The combined protocol gives $O(L^3)$ principal-ray error on the calibrated shutters. At the informative first-leg shutter, $t\asymp L^2$ and the copy lower bound applies directly to the Hopf qubit. The preparation uses one aligned oriented Hopf direction from the actual path and the same per-shot conditional click guarantees.

### The body-normal heap and endpoint-copy access

The registered heap gives the normal numerator $n(q)=[-s+b,q,1]$ for a unit endpoint $q=(a,b)$ with $s=|b|$. Its first slot depends on the endpoint. In the real-ray or Choi encoding, take the regular endpoints $q_A=(4/5,3/5,0,0)$ and $q_B=(4/5,9/25,12/25,0)$. Their dot product is $107/125$. The normal rays have representatives $(-1,7,0,0)$ and $(-5,21,28,0)$ with normalized dot product $76/125$. Their squared trace distance is $9849/15625$, higher than the endpoint value $4176/15625$. Contractivity rules out a fixed deterministic channel that maps one unknown endpoint copy to its normal on the full chart. [Registered Gauss normal](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

The required number of endpoint copies also grows near the collapsed tip. For $0<s<1/\sqrt2$ and a unit imaginary $v$, use endpoints $\sqrt{1-s^2}\pm sv$. Their dot product is $1-2s^2$, so $k$ copies have trace distance at most $2s\sqrt{k}$. The same heap formula gives normal representatives proportional to $\exp(\pm(3\pi/4-\arcsin s)v)$. Their dot product is $-2s\sqrt{1-s^2}$ and their trace distance is $1-2s^2$. A channel producing either normal with trace-distance error at most $e$ therefore needs $2s\sqrt{k}\ge1-2s^2-2e$. For fixed $e<1/2$ this gives $k=\Omega(s^{-2})$ as $s\to0$. The bound concerns copy-only access to an unknown endpoint over this chart. A repeatable shutter instrument supplies a different input.

### A forward qubit process for the shutter normal

There is a process realization when the shutter supplies an ordinary qubit unitary channel with matrix $U(n_i)$ in the common quaternion frame. One call on half of a fresh Bell state gives the encoded normal $J(n_i)$, and a fixed input polarized along $d$ gives the single Hopf qubit above. If the channel acts on the probe independently of retained history for each conditioned route and mark, fresh inputs satisfy the analyzer record contract. The source Choi comparison gives the required encoding and the same twelve scalar analyzer settings. [Choi and native analyzer realization](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)

When that channel acts coherently on every reachable probe and reference state, it also gives the coherent query rate without an inverse of the tested unitary. Use $U(n_3)^\dagger$ followed by the tested $U(n_i)$ on the first half of a Bell state, repeating the pair $m=\lceil C/L\rceil$ times. The output is $J((n_i\bar n_3)^m)$. The two quaternion representatives differ by $2|\sin(m\theta/2)|\asymp m\delta$ with $\theta=\arccos s=O(L^2)$. Thus one calibrated native analyzer and the two probability lists again give the exact local weights. The unknown actuator is used only in the forward direction, and its overall spinor sign disappears in the measured intensity. Each call has half-diamond distance at most $\|U(n_2)-U(n_3)\|=\delta$ between the two hypotheses. Hybrid replacement gives the matching $\Omega(L^{-1})$ bound from the required output variation at the informative shutter. This gives a sufficient probe process to look for at the actual body shutter.

### Exact copy counts using the shutter endpoint

Supply independent copies of the actual encoded endpoint $J(q_i)$ at a chosen common shutter, conditional on the route and retained mark. Here $q_i$ is the normalized spinor in the regular body chart. The controller knows the two candidate rays and the two target conditional gate-word laws $\boldsymbol w_2,\boldsymbol w_3$. For an arbitrary calibrated joint measurement set
$$
c=|\langle J(q_2),J(q_3)\rangle|,\qquad F_w=\sum_j\sqrt{w_{2j}w_{3j}}.
$$
For $0<c,F_w<1$, the exact minimum number of copies at this shutter is $\lceil\log(F_w)/\log(c)\rceil$. If the laws agree, use their common law directly.

Indeed the square-root fidelity of the two $m$-copy states is $c^m$, and the fidelity of the classical outputs is $F_w$. Fidelity can only increase under a common measurement. Conversely let $c^m\le F_w$ and use phases of the two input vectors for which their inner product is $c^m$. For each word $j$ prescribe the matrix entries of a positive effect on their span in this ordered input basis as
$$
B_j=
\begin{pmatrix}
w_{2j} & (c^m/F_w)\sqrt{w_{2j}w_{3j}}\\
(c^m/F_w)\sqrt{w_{2j}w_{3j}} & w_{3j}
\end{pmatrix}.
$$
These matrices are positive semidefinite. Their sum is the input Gram matrix, which is the matrix of the identity effect in this basis. The resulting measurement gives the prescribed diagonal probabilities. It extends to the rest of the carrier by assigning the orthogonal complement to any word. The measurement uses the calibrated pair and leaves the signed mark as a spectator. [Endpoint Choi encoding](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)

For adaptive use of copies, let $c_*>0$ be a lower bound on the absolute overlap of the two endpoint rays at every allowed common shutter. Let $Q$ be the number of copies, with the next request and its shutter chosen by a classical record. Compare the two record-and-memory states at each request. On a classical history $h$, appending the fresh copy multiplies that block's subnormalized square-root fidelity by the corresponding overlap $c_h\ge c_*$. The sum of the fidelities of currently requesting blocks is at most $\sqrt{\Pr_2(Q\ge j)\Pr_3(Q\ge j)}$ at request $j$, by bounding each block by the geometric mean of its two trace masses and applying Cauchy–Schwarz. Between requests the common operations can only increase fidelity. With $m$ allowed copies the total remaining fidelity is at least $c_*^m$. For almost-sure termination, first impose a finite execution horizon and append a timeout outcome. Summing the possible fidelity losses and taking the limit gives
$$
1-F_w\ \le\ (1-c_*)\sum_{j\ge1}\sqrt{\Pr_2(Q\ge j)\Pr_3(Q\ge j)}
\ \le\ (1-c_*)\sqrt{\mathbb E_2 Q\,\mathbb E_3 Q}.
$$
This bound allows quantum memory between the classically announced requests.

On the actual balanced branch, the first directions differ by $c_0Le_3+O(L^2)$ with $c_0\ne0$. At the common arclength fraction $1/4$, the endpoint displacement in body normal coordinates is $c_0L^2e_3/4+O(L^3)$. The regular spinor chart is locally bi-Lipschitz and the Choi overlap equals the spinor overlap, so $1-c\asymp L^4$. The two trajectories stay within $O(L^2)$ at every common shutter, giving $1-c_*=O(L^4)$ there. The positive weight margin and the required total-variation separation of order $L$ give $1-F_w=\frac12\sum_j(\sqrt{w_{2j}}-\sqrt{w_{3j}})^2\asymp L^2$. Thus the endpoint measurement uses $\Theta(L^{-2})$ copies at the informative shutter, and every adaptive copy protocol needs $\max_i\mathbb E_i Q=\Omega(L^{-2})$ for the same exact output laws. The same construction applies to normal copies by replacing the two input rays. Using the raw endpoints requires a repeatable shutter preparation and a joint readout of their copies. [Balanced first-leg displacement](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

The twelve native squared-overlap analyzers give the same asymptotic copy order from $J(q_i)$ using separate measurements. Apply the fourth-moment bound above to $q_2,q_3$ in place of $n_2,n_3$. At this shutter, the resulting Bernoulli gap is of order $L^2$, and the binomial threshold and two-list rule achieve exact word probabilities. The joint effects $B_j$ give the exact optimum with arbitrary calibrated measurements. For a fixed initial spinor $q_0$, preparations confined to endpoint words of the original 64 gates have rays in the finite orbit $[Gq_0]$. For small positive $L$, the two shutter rays tend to $[q_0]$ along nonconstant first legs, so both lie outside the orbit. A classical mixture of orbit preparations has rank one only when all its positive-weight terms share a ray. Thus the same fixed seed, literal words and their classical mixtures cannot supply these exact fresh endpoint states. [Acute native orbits](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

## Selecting the local native weights from a marked prefix phase {#ou-actual-balanced-spectral-word-selection}

`MODEL / ARGUED` Use the calibrated localized order-three preparation with common remote weights and conditional local lists $\boldsymbol w_2,\boldsymbol w_3$. The calibrated output densities have a uniform positive principal eigengap. The entries of the two lists have a common positive lower bound and $\|\boldsymbol w_2-\boldsymbol w_3\|_\infty=O(L)$. At a fixed interior arclength fraction such as $1/4$, the required output word distributions have total variation $\Omega(L)$ for $o(L^2)$ principal-ray error. At the same shutter the calibrated lag $d_s=\kappa(C_2(sL)-C_3(sL))$ has order $L^3$, since there the leading coefficient is $\kappa c b s^2$ with $bc\ne0$. For the construction take any such shutter with $D_s=|d_s|\asymp L^3$. The source terminal-reference interface supplies one relative phase gate with factor $1$ on route three and $e^{i\Gamma d_s}$ on route two. All calls use the same retained mark. Its magnitude $\gamma=|\Gamma|$ is available for calibration in a band $\gamma_1\le\gamma\le T=O(L^{-2})$. This section counts comparisons to the actual path and separately identifies the reference operation. [Calibrated local selection](#ou-native-c3-directional-feedforward) · [Prefix and terminal phase interface](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

When the sign is available, set $a=\gamma D_s$ and use $m\asymp\max\{1,L/a\}$ calls on one balanced qubit. Choose $m$ so that $K L\le ma\le K L+a$ with a sufficiently large fixed $K$. The phase is small uniformly on the stated band. A calibrated quadrature measurement has click probability $1/2$ on route three and a signed difference of magnitude $|\sin(ma)|/2$ on route two. This is at least a fixed multiple of $K L$. Apply the two probability lists of the directional feedforward construction to this click. They give the desired weights exactly conditional on each mark, since the click gap dominates the desired $O(L)$ weight gap. The result uses $\Theta(\max\{1,L/(\gamma D_s)\})$ actual path comparisons at an informative shutter. For the lower bound allow adaptive shutters with $|d_s|\le D_{\max}=O(L^3)$. At fixed mark a unitary hybrid bounds the total variation of any output by $O(m\gamma D_{\max})$. The required $\Omega(L)$ word separation and the need for at least one path invocation give the stated order.

If only the magnitude is available and the sole phase query is the actual path comparison, the two signs are averaged conditionally on $\gamma$. In this model the optimal order at an informative shutter is $\Theta(\max\{1,\sqrt L/(\gamma D_s)\})$. To attain it, choose $m$ so that $K\sqrt L\le ma\le K\sqrt L+a$. The dark probability is zero on route three and $\sin^2(ma/2)$ on route two for either sign. It is at least a fixed multiple of $K^2 L$, and the same two-list construction applies with these two dark probabilities. For the lower bound, dilate common operations and measurements and pad early stopping with disabled queries. The second derivative of the block channel in the spectral parameter has diamond norm $O(m^2 D_{\max}^2)$ by the product rule. Averaging the two signs cancels its first derivative at zero. The output total variation is bounded by $O((m\gamma D_{\max})^2)$, which must reach order $L$. The two constructions preserve the comparison label and the common remote sampling.

The registered zero–$\pi$ S signed-displacement echo supplies the sign calibration when it can act as a separate reference with the same retained mark. Choose the reference lag $\pi/(2\gamma)$, giving relative factors $e^{\pm i\pi/2}$. On a balanced qubit the two resulting states are orthogonal, so a Pauli $Y$ measurement reads the sign exactly. For chart displacement cap $z_{\max}>0$, split the lag among $r\ge\pi/(8z_{\max})$ identical echoes. Every absolute displacement is then $\pi/(8r)$, independent of the height. This is a constant reference-echo count over the entire band. Apply the signed quadrature construction after this reference reading. The time-dependent phase difference still comes from the actual prefix and terminal arms. [Registered coordinate drive](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-registered-spectral-axis-drive) · [Four-segment displacement echo](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

Under the normalized Poisson band as $T\to\infty$, $\mathbb E_T[\gamma^{-1}]$ has a strictly positive finite limit, since the spectrum has a positive first height. At the informative shutters the average comparison orders are therefore $L^{-2}$ with sign calibration and $L^{-5/2}$ in the magnitude-only comparison interface. The conditional estimates also specify the costs of the individual heights in this average. The terminal-reference compensation has lag $O(L^2)$, so it uses a bounded number of chart-capped echoes per comparison throughout this band. A positive computable height can be enclosed within a fixed multiplicative factor to choose $m$ with the same bounds. The ideal output probabilities use the calibrated conditional click laws.

### Calibrating the mark without a separate height label

Supply the same-mark reference echo, with signed phase $\Gamma\tau$ on a balanced qubit and independently prepared reference probes conditional on the mark and past. Assume only the band $\gamma_1\le|\Gamma|\le T$ is known. Choose a constant $b\in(0,\pi/4)$ so that $b/4$ fits the displacement chart, and take $\tau_0=b/T$. Every elementary echo of this exposure remains in the chart. A string of $2^j$ such echoes puts phase $2^j\theta$ on a probe, where $\theta=\Gamma\tau_0$.

For each $j=0,\ldots,J$, estimate the cosine and sine of $2^j\theta$ by Pauli $X,Y$ measurements on fresh probes to a fixed accuracy that yields an angular estimate within $h<\pi/8$ modulo $2\pi$. Start with the angle in the interval around zero, since $|\theta|\le b$. At step $j>0$ choose the lift of the new measured angle closest to $2^j$ times the previous estimate of $\theta$. If the previous estimate has error at most $h/2^{j-1}$, the true lift of the new angle is within $3h$ of this prediction, strictly closer than any other lift. Dividing by $2^j$ gives error at most $h/2^j$. Choose $J$ with $2^J$ of order $T/(\varepsilon\gamma_1)$ so that the resulting signed estimate $\widehat\Gamma$ has absolute error at most $\varepsilon\gamma_1$. For $0<\varepsilon<1/2$, this implies the right sign and relative error at most $\varepsilon$.

At scale $j$ use $O(1+\log(1/\eta)+J-j)$ reference probes per quadrature, making the failure probability at that scale at most $\eta 2^{-(J-j+1)}$ by concentration for bounded independent outcomes. Summing the errors gives failure probability at most $\eta$ uniformly at each retained mark. Summing the geometric costs in the opposite order gives
$$
N_{\rm ref}=O\!\left(\frac{T}{\varepsilon\gamma_1}[1+\log(1/\eta)]\right)
$$
elementary chart-capped echoes. Interruption or a flagged inconsistent calibration may be handled by using a clipped estimate with magnitude between $\gamma_1$ and $T$. For $T\ge2\gamma_1$ and sufficiently small $\varepsilon$, the continuous-band calibration problem requires $\Omega(T/(\varepsilon\gamma_1))$ calls for uniform relative accuracy and fixed failure probability below one half. Use two positive heights near $\gamma_1$ whose accuracy intervals are disjoint. Their separation is of order $\varepsilon\gamma_1$, and a hybrid with per-call exposure at most $b/T$ bounds output total variation by $O(N_{\rm ref}\varepsilon\gamma_1/T)$.

Use $\widehat\Gamma$ to choose the signed quadrature comparison count and both probability lists, clipping its magnitude within the band. On the good calibration event the phase error is at most $mD_s|\widehat\Gamma-\Gamma|=O(\varepsilon L)$. The two weight lists differ by a bounded vector, so the total variation error in the resulting local distribution is $O(\varepsilon L+\eta)$ conditional on every actual mark. The local projector diameter is $O(L)$ and the common remote weights stay calibrated. Thus the resulting principal-ray error is $O(L^3+\varepsilon L^2+L\eta)$. Setting $\eta=L^2$ and $\varepsilon\to0$ gives $o(L^2)$ error with $O(L^{-2})$ actual path comparisons and the separate reference-echo budget above. This calibration uses the signed reference phase, with no separation requirement on consecutive zero heights.

### Exact calibration on a registered finite height list

Suppose the distinct signed phase values in a finite retained band are registered as $x_1<\cdots<x_K$ with $K\ge2$, and the device supplies calibrated equatorial qubit measurements. Multiplicities at identical signed values share the same phase and may share the calibration outcome. With two remaining candidates $x_a<x_b$, use reference exposure $\tau=\pi/(x_b-x_a)$ on a balanced probe. Their two output states are orthogonal because $(x_b-x_a)\tau=\pi$. Measure in their calibrated basis and eliminate the candidate orthogonal to the outcome. If the actual value is one of that pair, the other is eliminated with certainty. If it is outside the pair, either elimination is valid. Iterating retains the actual value and identifies it after at most $K-1$ binary observations.

Choose the two extreme remaining candidates each time. If the minimum positive spacing is $\Delta$, then at $k$ remaining candidates their width is at least $(k-1)\Delta$. Split every reference exposure into elementary echoes of absolute exposure at most $b/T$ so each fits the chart. The total count is bounded by
$$
O\!\left(K+\frac{T}{\Delta}\sum_{k=1}^{K-1}\frac1k\right).
$$
Any exact calibration using these capped echoes needs $\Omega(T/\Delta)$ calls in the worst case. Apply a hybrid to a pair at separation $\Delta$, since one capped echo changes its phase by at most $b\Delta/T$. With the identified value, the signed quadrature word selector gives the exact conditional weights. The list and the calibrated basis are inputs to this finite experiment. The multiscale calibration above needs only the band endpoints and a target relative precision.

A finite-depth controller with finitely many outcomes and fixed programmed exposures cannot realize two distinct fixed word laws exactly throughout a continuous interval of hidden heights using only these phase ports. For each word the difference of its two output probabilities is real analytic in $\Gamma$. Expanding along classical histories expresses each probability as a finite sum of products of phase matrix entries and their conjugates, with the intervening control matrices fixed on each history. At $\Gamma=0$ all the route-dependent phase factors coincide. An exact nonzero constant difference on an interval would extend to $\Gamma=0$ by real analyticity. This gives the exactness boundary for the band-only calibration model.

### Sampling by the first dark result

The same-mark reference can also sample the local word weights directly. Supply a fresh probe for an actual path comparison and a reference probe on which one echo writes the calibrated phase $\Gamma d_s$ of route two. At the chosen shutter $D_s=|d_s|\asymp L^3$. Conditional on the retained mark, use fresh preparations with the stated response on every trial. A randomized number of coherent calls on either probe gives a dark probability bounded below on the entire band.

In detail, draw $m$ uniformly from $1,\ldots,M$, with $M=\lceil 4\pi/(\gamma_1D_s)\rceil$, and use $m$ coherent calls before measuring the dark port. The reference dark probability is
$$
q(\Gamma)=\frac1M\sum_{m=1}^M\sin^2(m\Gamma d_s/2)
=\frac12-\frac12\operatorname{Re}\frac1M\sum_{m=1}^M e^{im\Gamma d_s}.
$$
For $0<|x|=|\Gamma d_s|\le\pi$, the geometric sum divided by $M$ has modulus at most $1/(M|\sin(x/2)|)\le\pi/(M|x|)\le1/4$. The band $T=O(L^{-2})$ lies in this range for sufficiently small $L$. Thus $q(\Gamma)\ge3/8$ uniformly. At each trial select the actual or reference probe by a fair private coin, draw the length independently, and continue after a bright result. The first dark result comes from the actual probe with probability zero on route three and $1/2$ on route two. On route two both probes have the same dark probability conditional on every mark. Every trial has a conditional chance at least $3/16$ of termination.

Activate this loop with private probability $\lambda=K_0 L$ for a sufficiently large fixed $K_0$. If the loop is inactive or the first dark result comes from the reference, emit a word from $\boldsymbol w_3$. After the first actual dark result emit from $\boldsymbol w_3+2(\boldsymbol w_2-\boldsymbol w_3)/\lambda$. The second list has nonnegative entries summing to one by the positive weight margin and the $O(L)$ separation. The probability of using that list is zero or $\lambda/2$ on the two routes, so the emitted law is exactly the required one conditional on each signed mark. Each reference call at lag $d_s$ fits the displacement chart throughout the band. The expected actual comparison count and the expected reference count per emitted word are both $O(\lambda M)=O(L^{-2})$, because the number of active trials has a geometric tail. The loop terminates almost surely.

If a finite worst-case count is required, cap the active loop at $k$ trials and use $\boldsymbol w_3$ on timeout. On route three the word law stays fixed. On route two its difference from the target law is $(1-q(\Gamma))^k(\boldsymbol w_3-\boldsymbol w_2)$. The principal ray changes by $O(L^2(13/16)^k)$, using the local orbit diameter $O(L)$ and the uniform principal eigengap. The worst-case count is at most $kM$ and the expected count is still $O(L^{-2})$. This control uses a categorical outcome and the common calibrated route-two reference throughout.

The loop also works with history-dependent probe responses. At any surviving history and fixed signed mark, let $a_i$ and $r_i$ be the actual and reference dark probabilities on route $i$, averaged over the freshly drawn length. Assume $r_i\ge q_0>0$ on both routes, $a_3\le\varepsilon$, and $|a_2-r_2|\le\varepsilon$. These bounds hold at every surviving history. Each trial terminates with conditional probability at least $q_0/2$, so the active loop uses at most $2/q_0$ trials in expectation. If $p_i$ is the probability that the first dark result is actual, then $p_3\le\varepsilon/q_0$. On route two, the difference between the probabilities of an actual and a reference win is the sum of the conditional differences $(a_2-r_2)/2$ weighted by the probability of reaching each trial and history. Hence $|p_2-1/2|\le\varepsilon/(2q_0)$. The same two probability lists give a local word-law error $O(L\varepsilon/q_0)$ and a principal-ray error $O(L^2\varepsilon/q_0)$. In particular exact matching of the conditional dark rates on route two, and a vanishing actual dark rate on route three, suffice for exact sampling even when the reference response changes with the history. For a fixed positive $q_0$, an $o(1)$ mismatch suffices for $o(L^2)$ ray error. The correspondence between the two probes must hold after conditioning on earlier bright outcomes.

For the residual latency model, keep the reference probe ideal and suppose a length-$m$ actual probe acquires an additional phase of absolute value at most $m\gamma\ell$ at every surviving history. Here $\ell$ is the residual lag per call, in clock units. Set $\alpha=\ell/D_s$. The function $u\mapsto\sin^2(u/2)$ is $1/2$-Lipschitz and is at most $u^2/4$. Since $m\le M=O(1/D_s)$, the route-two rate mismatch is $O(\min(1,\alpha\gamma))$ and the route-three false-dark rate is $O(\min(1,\alpha^2\gamma^2))$. This allows history-dependent residuals within the phase bound. Both routes retain the original expected query order. For uniform $o(L^2)$ principal-ray error over the band it suffices that $\alpha T=o(1)$.

The mean conditional ray error under the signed Poisson band needs only $\alpha=o(1)$. Its magnitude tail satisfies $\Pr_T(\gamma>h)=O(\log(h)/h)$ for large $h$, uniformly in $T\ge\gamma_1$, since conditioning retains at least the first height's mass. For $0<\alpha<1/2$, integrate this bound against $\alpha\,dh$ and $2\alpha^2h\,dh$ up to $1/\alpha$. The resulting induced errors on routes two and three, respectively, are $O(L^2\alpha[1+\log^2(1/\alpha)])$ and $O(L^2\alpha[1+\log(1/\alpha)])$. These estimates are in addition to the calibrated preparation error. [Residual lag and the Poisson tail](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

There is a matching mean comparison order at the lowest retained heights for protocols that decide whether to invoke a query from a classical history. First impose a finite execution horizon, including the common operations, and record timeout. Take the hybrid with the first $j$ actual comparisons from route three and subsequent comparisons from route two. When comparing the $(j-1)$-st and $j$-th hybrids, the prefix up to the decision to invoke comparison $j$ is shared and follows route three. The trace-distance change is bounded by a constant times $\gamma D_{\max}$ times the probability on route three that the query is invoked. The earlier classical record is block diagonal, so the inactive histories contribute zero. Summing yields an output total variation bound $O(\gamma D_{\max}\mathbb E_3 Q)$, with $Q$ the actual comparison count. Letting the truncation grow gives the same inequality for almost-sure termination. At $\gamma=\gamma_1$ the required $\Omega(L)$ separation gives $\mathbb E_3 Q=\Omega(L^{-2})$. The Poisson average inherits the lower bound from the positive mass at the first height. The exact protocol attains this order in mean while allowing unbounded comparison depth.

## Fresh normal copies and heralded marked readout {#ou-actual-balanced-heralded-marked-copies}

`MODEL / ARGUED` Keep the calibrated last-join lines at angle $\delta$ and signed prefix gap $d$, and put $D=|d|$. Each trial consumes $k\ge1$ fresh copies of the tested normal, with positive program overlap $c=\cos^k\delta$. The common processor can be driven by the same signed mark $\Gamma$ that sets the requested phase. It can announce success or failure. On success it must apply the exact phase gate $U_3=I$ or $U_2=\operatorname{diag}(1,e^{i\Gamma d})$ to an arbitrary comparison signal. Its success probability at a fixed mark is common to both routes and all inputs. Count a dark event only when this operation succeeds and a test of the comparison signal and any untouched auxiliary accepts with zero probability on route three. Charge every trial including failures. This model grants arbitrary calibrated joint processing and a signed mark input for its controls.

Let $\varepsilon=(1-c^2)^{1/2}$ and $x=|\sin(\Gamma d/2)|$. For each mark the maximum per-trial dark probability satisfies the pointwise bounds
$$
\frac14\min(x^2,\varepsilon^2)\le p_{\mathrm{dark}}^*(\Gamma)\le \min(x^2,\varepsilon^2).
$$
Indeed, even a signal entangled with an auxiliary has overlap of magnitude at least $\sqrt{1-x^2}$ with its reference after the successful phase gate, by the convex chord joining the two eigenvalues. Hence an effect rejecting the reference has probability at most $x^2$ on the other conditional signal. Also the complete dark event is an effect on the program, with all other inputs fixed. Its zero probability on the reference program bounds its other probability by one minus the squared program overlap, namely $\varepsilon^2$. Both upper bounds include the success flag.

For a constructive lower bound use the joint-program isometry criterion of [exact programming with a success flag](#ou-actual-balanced-native-reflector). Center the two relative eigenvalues by a scalar phase, so they are $e^{\pm i\theta}$ with $0\le\theta\le\pi/2$ and $\sin\theta=x$. Choose coincident success environment rays with the corresponding scalar overlap phase, and take
$$
s=\frac{1-c^2}{2(1-c\cos\theta)}.
$$
At this $s$ the norm of $cI-sV$ for the centered spectrum equals $1-s$. The criterion therefore produces an exact accepted gate. A balanced signal and a reference dark projector attain conditional dark probability $x^2$. Since $1-c\cos\theta\le\varepsilon^2+x^2$, we have $s x^2\ge\varepsilon^2x^2/[2(\varepsilon^2+x^2)]$. A mark with $x=0$ has zero dark probability and can use the common identity channel.

For the full signed Poisson law on the critical-line ordinates, with weights proportional to $(1/4+\gamma^2)^{-1}$, suppose $H=\varepsilon/D\to\infty$. The optimum charged dark probability is
$$
\Theta\!\left(D\varepsilon\log(\varepsilon/D)\right).
$$
For the upper bound, split at $|\Gamma|=H$ and bound the contribution inside by $O(D^2\mathbb E[\Gamma^2;|\Gamma|\le H])$ and outside by $O(\varepsilon^2\Pr(|\Gamma|>H))$. The zero count gives $O(H\log H)$ and $O(\log H/H)$ respectively. For the lower bound, the band $H/2\le|\Gamma|\le H$ has probability of order $\log H/H$ by the Riemann–von Mangoldt count and the Poisson weights. Throughout it, $|\Gamma d|/2$ lies between $\varepsilon/4$ and $\varepsilon/2$, so the pointwise lower bound is of order $\varepsilon^2$. This lower bound already works by preparing the exact phase gate only on that band and charging all draws. The distribution is the original spectral law in this calculation. The success flag can depend on the mark, and its conditional retained law need not equal that original law.

The pointwise optimum in this revealed-mark program model is $x^2s_*$, where, for $q_0=\sqrt{1-x^2}$,
$$
s_*=\begin{cases}1-cx,&c(q_0+x)\le1,\\
(1-c^2)/(2(1-cq_0)),&c(q_0+x)>1.
\end{cases}
$$
Indeed the success-flag contraction minimizes the worst distance from the two centered eigenvalues scaled by a complex number of modulus at most $s$ to $c$. A real nonnegative multiplier attains the minimum, at radius $\min(s,cq_0)$. If $s$ reaches $cq_0$, the minimum distance is $cx$. Otherwise squaring the contraction inequality gives the second branch. The balanced input attains the conditional dark factor $x^2$.

If $\varepsilon\to0$ and $H=\varepsilon/D\to\infty$, the full-law charged probability is asymptotic to $D\varepsilon\log H/(8Z)$. For a retained cutoff $T/H\to\tau\in(0,\infty)$, its constant after division by $D\varepsilon\log H$ is $\arctan(\tau/2)/(4\pi Z)$. For fixed $y=\gamma/H>0$, the second branch applies and $x^2s_*/\varepsilon^2\to y^2/(4+y^2)$ uniformly on compact positive intervals. The rescaled ordinate law multiplied by $H/\log H$ converges there to $dy/(2\pi Z y^2)$. The truncated second moment and the tail bound make the small-$y$ and large-$y$ contributions vanish as the integration window expands. Integrating $1/(4+y^2)$ gives both constants. The pre-trial conditioned law has the same leading constants, since the retained mass tends to one.

Independent trials give any fixed target dark-event error with $\Theta(1/[D\varepsilon\log(\varepsilon/D)])$ charged trials. A union bound also gives the necessary order for a protocol using only these one-sided dark events and at most that many charged fresh trials. On the actual balanced routes with $\delta=\Theta(L^2)$ and $D=\Theta(L^3)$, fixing $k$ gives $\Theta(L^{-5}/\log(1/L))$ charged trials. The band realizing the bound has height of order $L^{-1}$ for fixed $k$. This evaluates the exact phase-programming interface with a new normal program on each trial. The earlier reusable controlled-reflection test and direct normal-copy discrimination have different input contracts. [Retained spectral moments](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

With total normal copies as the budget, one copy per trial achieves the optimal order in this dark-event model. Indeed, $1-\cos^{2k}\delta\le k\sin^2\delta$, so the pointwise upper bound for $k$ copies is at most $k\min(x^2,\sin^2\delta)$. The one-copy pointwise lower bound attains this linear cost bound per copy within a factor of four. Summing the upper bound over charged trials also covers choosing the fresh program size from earlier records when the current mark has yet to be drawn. The optimal total normal-copy order is consequently $\Theta(L^{-5}/\log(1/L))$.

If every failure must restore the comparison signal exactly, the pointwise optimum is instead $(1-c)x^2$. At every mark with $x\ne0$ the relative gate is nonscalar, so the restored-failure inner-product identity forces success probability at most $1-c$. Unambiguous discrimination of the two programs, followed by the calibrated phase on success, attains it with the balanced signal. At $x=0$ the dark probability vanishes. Averaging under the full signed Poisson law gives optimal charged dark probability $(1-c)(1-F(D))/2=\Theta((1-c)D\log(1/D))$, where $F$ is the characteristic function of the signed law. On the balanced pair the optimal total normal-copy budget is $\Theta(L^{-7}/\log(1/L))$. The lower bound follows from $1-\cos^k\delta\le k(1-\cos\delta)$, and one copy attains this per-copy bound. Successful exact restoration protocols retain an orthogonal record of the route in the environment at every nontrivial mark. [Restored-failure programming](#ou-actual-balanced-native-reflector) · [Poisson small-lag asymptotic](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

### Exact programming with one forward echo and a hidden mark

Keep two calibrated pure program states of overlap $c\in(0,1)$. They may encode $k$ fresh copies of the normal or of the regular raw shutter endpoint. Let $z=e^{i\Gamma d}$ and $D(z)=\operatorname{diag}(1,z)$. Give the processor one forward call to the same-mark reference echo $D(z)$ as its only access to $z$. All other controls are fixed independently of the mark. On success the processor must implement $I$ or $D(z)$ on an arbitrary comparison signal according to the program, with the same success probability on both routes and on every input at that mark. If the promise contains at least three distinct values of $z$, the optimal success probability is $1-c$ at every promised value. This includes any continuous arc and applies to a retained finite band with three distinct phases. [Registered same-mark echo](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

To prove the upper bound, dilate the common circuit and take the part of its isometry carrying the success flag. Deferred outcomes and a query on $|0\rangle$ in the idle branch allow every entry of this success map to be an environment vector polynomial of degree at most one in $z$. For program two, the two off-diagonal signal entries must vanish and the diagonal entries satisfy $S_{11}(z)=zS_{00}(z)$, since the accepted channel is the specified unitary times its success probability. These are vector polynomial identities of degree at most two, so three distinct values force the identities on the whole circle. In particular $S_{00}$ is constant and the route-two success probability is constant. For program three, the off-diagonal entries vanish and the diagonal entries are equal by the same argument. Its success probability is a real trigonometric polynomial of degree at most one. Agreement with the constant route-two value at three distinct phases forces the entire polynomial to be that constant.

The circuit with the formal slot $D(z)$ therefore gives the same exact accepted operations at $z=-1$. On input $|+\rangle$ these two accepted states are orthogonal. In the overall isometry their success branches have zero cross inner product. The overlap $c$ of the inputs equals the overlap of the failed branches, whose norms are both $\sqrt{1-s}$. Hence $s\le1-c$. This uses the mathematical extension of the slot to the whole circle. The physical chart only has to supply the promised phases. For equality, unambiguously discriminate the two calibrated programs with equal success $1-c$. On conclusive outcome two send the signal through the echo. On conclusive outcome three leave the signal unchanged and send a dummy $|0\rangle$ through the echo. On failure the signal has had no interaction with the program. The accepted instrument retains a conclusive route record.

A balanced signal followed by a dark-port test gives the optimal charged dark probability $(1-c)\sin^2(\Gamma d/2)$. The chord bound for the two eigenvalues gives the same upper bound for any input and any one-sided dark test, even with an untouched auxiliary. A signed Poisson band $|\Gamma|\le\Lambda/|d|$, with fixed small $\Lambda>0$ inside the echo chart, gives charged dark probability of order $(1-c)|d|\log(1/|d|)$ by the truncated second moment. At the balanced shutter, fixed $k$ gives $1-c=\Theta(L^4)$ and $|d|=\Theta(L^3)$, so fixed-error dark detection takes $\Theta(L^{-7}/\log(1/L))$ charged trials. The bound $1-\cos^k\delta\le k(1-\cos\delta)$ gives the same optimal order in total copies using one copy per trial.

### Finitely many forward echoes

With at most $r$ forward calls to the same slot, the vector polynomials have degree at most $r$. If there are at least $2r+1$ distinct promised phases, the exact accepted gate identities extend to the circle and both success probabilities equal the same function $s(x)$ at $z=e^{ix}$. The route-two success environment polynomial has degree at most $r-1$, and $s(x)$ has trigonometric degree at most $r-1$. Hence $s(\pi)\le1-c$. In particular a success probability that is constant on the promise still has optimum $1-c$.

For $r\ge2$ there is also a quantitative restriction near zero phase. The cross-inner-product identity on the entire signal gives $cI=h(x)D(e^{ix})+K(x)$ with $\|K(x)\|\le1-s(x)$. The two diagonal entries bound $\|K(x)\|$ below by half the distance between $c$ and $ce^{-ix}$, or $c|\sin(x/2)|$. Put $f(x)=1-s(x)$ and average it with $f(-x)$. This even trigonometric polynomial has degree at most $r-1$, takes values in $[0,1]$, and dominates $c|\sin(x/2)|$. Bernstein's inequality bounds its second derivative in absolute value by $(r-1)^2$. For $t=c/[\pi(r-1)^2]$, the lower bound $ct/\pi$ and the upper bound $f(0)+(r-1)^2t^2/2$ give $1-s(0)\ge c^2/[2\pi^2(r-1)^2]$. This constrains finite-depth contracts that allow the success flag to reweight the mark.

### Attaining the small-phase success order

Let $\ell_2,\ell_3$ be the dual linear functionals to the two calibrated program vectors on their span. Choose a polynomial $a(z)$ of degree at most $r-1$. On signal components $0$ and $1$, prescribe the success rows $a(z)(\ell_3+\ell_2)$ and $a(z)(\ell_3+z\ell_2)$, respectively. They send the two programs to the same scalar $a(z)$ on success, with the required phase on the signal. The squared norm of the second row is
$$
|a(z)|^2\frac{2(1-c\cos x)}{1-c^2}
=|a(z)|^2\left(\frac{2}{1+c}+\frac{c|1-z|^2}{1-c^2}\right),\qquad z=e^{ix}.
$$
The first squared norm is $2|a(z)|^2/(1+c)$ and is at most the second. These formulas follow by inversion of the input Gram matrix. If both norms are at most one, complete each row to a row of unit norm on the circle by adding a column. Its squared modulus is the nonnegative trigonometric polynomial one minus the squared row norm, so scalar Fejér–Riesz factorization gives a polynomial column of degree at most $r$.

For implementation, write the resulting row as $w(z)=\sum_{j=0}^{d}w_j z^j$. Its constant norm gives $w_0 w_d^\dagger=0$. For $d>0$, take $P$ to project onto the span of $w_d^\dagger$ and right multiply the row by $I-P+z^{-1}P$. The lowest negative and highest positive coefficients vanish, reducing the degree by one. Repetition factors the row as a constant unit row times at most $r$ factors $I-P+zP$. Each such factor uses one forward echo, with a clean qubit computing membership in the fixed projection, taking the echo and uncomputing membership. Use the signal label as a coherent control on the fixed projections and on the final constant unitary. For both signal labels use the same success projector onto the chosen output row coordinate. The signal stays coherent on success and the flag can reweight the mark. The failure branch can disturb the signal.

For two calls and $c>1/3$, take $a(z)=\sqrt{c(1-c)/(1+c)}(1+z)$. Its row norms are at most one because $(1-cu)(1+u)$ on $-1\le u\le1$ has maximum $(1+c)^2/(4c)$ at $u=(1-c)/(2c)$. Thus $s(0)=4c(1-c)/(1+c)>1-c$, with the strict improvement also on a neighborhood of zero.

For general $r\ge2$, put $q_r(z)=r^{-1}\sum_{j=0}^{r-1}z^j$ and $a(z)=Aq_r(z)$, where $A^{-2}=2/(1+c)+4c/[r^2(1-c^2)]$. The bounds $|q_r(z)|\le1$ and $|(1-z)q_r(z)|\le2/r$ give contraction. For $|x|\le1/r$, the real part of $q_r(e^{ix})$ is at least $\cos 1$, so $s(x)=\Theta(\min(1,r^2(1-c)))$ uniformly there. This is the optimal order. For the upper bound, on input $|+\rangle$ count a dark event only on success. The event has zero probability on program three, so positivity bounds its probability on program two by $1-c^2$. Hence $s(x)\sin^2(x/2)\le1-c^2$ on the entire analytically extended circle. If $S=\max_x s(x)$, Bernstein's first derivative bound gives $|s'|\le(r-1)S$. Within $1/[2(r-1)]$ of a maximizer there is a point at circle distance at least $1/[2(r-1)]$ from zero, and there $s\ge S/2$. Substituting gives $S=O(\min(1,r^2(1-c)))$. For $r=1$ the one-echo formula gives the same order.

### Route coherence and algebraic controls

If a coherent route register is supplied, require the successful processor to preserve the off-diagonal block with the prescribed relative phase. Its success environments for the two programs must then coincide. For one forward call under the same promise of three phases, the constant success bound becomes $(1-c)/2$. At $z=-1$ the overlap identity is $cI=sD(-1)+K$ and $\|K\|=c+s\le1-s$. The constant choice $a(z)=\sqrt{(1-c)/2}$ in the two success rows above attains it with one forward call. The multiple-call polynomial construction also uses a common successful environment.

More generally, for $r$ forward calls the route-coherent success functions are exactly the nonnegative trigonometric polynomials of degree at most $r-1$ satisfying
$$
s(x)\le\frac{1-c^2}{2(1-c\cos x)}.
$$
Necessity follows from the common success environment in the cross-inner-product identity and the norm inequality $|c-se^{ix}|\le1-s$. Sufficiency follows by taking a Fejér–Riesz factor $a$ of $s$ and implementing the two success rows above. In particular the exact route-coherent optimum at zero with two calls is $(1+c)/2$ for $c\le1/3$ and $4c(1-c)/(1+c)$ for $c\ge1/3$. To see this, average with the reflected phase to make $s$ even. As an affine function of $u=\cos x$, its value is determined by $S=s(0)$ and $s(\pi)\ge0$. For fixed $S$ it is pointwise smallest at $s(\pi)=0$, giving $S(1+u)/2$. Maximize $S$ under the displayed bound using the maximum of $(1-cu)(1+u)$.

There is an arithmetic restriction on exact synthesis in a fixed computational frame. Take the two programs as $|0\rangle$ and $c|0\rangle+\sqrt{1-c^2}|1\rangle$, suppose all fixed gate, flag and ancilla amplitudes are algebraic in that frame, and keep the promise of $2r+1$ distinct phases. If the success probability is positive at any promised phase, that polynomial is nonzero. Choose an algebraic unit phase $z_0\ne1$ at which it is positive. Such phases include a dense set with rational coordinates. The accepted map is then algebraic as a function of the program. Consider the environment vector of the signal's $11$ entry minus $z_0$ times its $00$ entry. As a linear function $E$ of the program it has $E(|0\rangle)\ne0$ and $E(c|0\rangle+\sqrt{1-c^2}|1\rangle)=0$. A nonzero coordinate of $E(|0\rangle)$ therefore gives $c/\sqrt{1-c^2}$ as a ratio of algebraic numbers. In this frame exact positive-success synthesis with these controls requires algebraic $c$. This conclusion uses the stated encoding of the pair and includes literal bilateral word controls with algebraic auxiliary preparation and readout.

### Charged dark probability under the signed Poisson law

Put $e=1-c$ and $R=\min(r,e^{-1/2})$. Assume $DR\to0$ with $D=|d|$, and retain $|\Gamma|\le\Lambda/D$ with a fixed small positive chart constant $\Lambda$. Use the same exact accepted-operation promise on this band. When the depth bound is set by $r\le e^{-1/2}$, assume the band has at least $2r+1$ distinct phases so the polynomial bound applies. The optimum charged dark probability per fresh trial is
$$
\Theta\bigl(eDR\log(1/(DR))\bigr).
$$
Indeed $s(x)\le C\min(1,r^2e)$ and $s(x)\sin^2(x/2)\le 1-c^2$ give the pointwise upper bound $C'e\min(1,R^2D^2\Gamma^2)$. Splitting at $|\Gamma|=1/(DR)$ and using the Poisson tail and truncated second moment yields the stated upper order. For the lower bound use $r_0=\lfloor R\rfloor\ge1$ calls and the polynomial construction, or the one-echo optimum when $r_0=1$. A sub-band between two fixed positive multiples of $1/(Dr_0)$ lies inside the chart and the success window. On this sub-band the success rate is bounded below by a constant times $r_0^2e$, and the conditional dark probability is of order $r_0^{-2}$. The band mass is of order $Dr_0\log(1/(Dr_0))$. Thus the query depth needed to reach the revealed-mark dark probability order is $r\asymp e^{-1/2}$ on the balanced branch, where $e=\Theta(L^4)$ and $D=\Theta(L^3)$ for a fixed number of program copies.

The distinct-phase condition holds at the relevant depths on the balanced branch. The zero count is of order $T\log T$ with multiplicity, and the unit-interval count bounds the multiplicity of any height up to $T$ by $O(\log T)$. Thus there are $\Omega(T)$ distinct positive heights. In the chosen chart they give distinct phases, and $T=\Theta(L^{-3})$ supplies more than $2r+1$ of them for $r=O(L^{-2})$.
