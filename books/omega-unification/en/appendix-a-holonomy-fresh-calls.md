# Fresh Calls for Equal-Time Holonomy Readout

`MODEL / ARGUED` [G.12's population readout](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout) transfers the curvature separation of actual equal-time routes into the TFT cubic channel. Here we determine the number of fresh ordinary calls needed to distinguish the same pair. The budget has order $\Theta(a_T^{-6}\eta^{-4})$, with an exact asymptotic constant when the two alternatives are calibrated. The proof uses an exact common simulator for the actual channels under the existing population separation condition $e_T=o(a_T^3\eta^2)$.

## Continuous spin transport and both endpoint registrations {#ou-body-holonomy-spin-timing}

`MODEL` First specify an ideal realization of one complete forward composite. Retain G.12's ultrastatic spacetime, actual routes and Pauli orientation: $\sigma_a=iU(e_a)$ for $e_a=i,j,k$, with the prefactor $i$ the complex unit. Thus $\sigma(u)\sigma(v)=(u\cdot v)I_2+i\sigma(u\times v)$. Choose a smooth oriented orthonormal frame $E_a$ on the strongly convex neighborhood containing both routes and the common return. The initial registration remains the radial parallel transport of the waist frame. For a piecewise smooth path $\gamma(t)$ define

$$
\Omega_{ab}(t)=\langle E_a,\nabla_{\dot\gamma}E_b\rangle,
\qquad \Omega(t)r=\omega(t)\times r.
$$

`ARGUED` Vector parallel transport obeys $\dot r+\Omega r=0$. Its continuous spin lift, with $V_\gamma(0)=I_2$, obeys the local covariant equation

$$
\left(\frac d{dt}-\frac i2\sigma(\omega(t))\right)\psi=0,
\qquad \dot V_\gamma=\frac i2\sigma(\omega(t))V_\gamma.
$$

Indeed, $[i\sigma(\omega)/2,\sigma(r)]=-\sigma(\omega\times r)$, so $V_\gamma\sigma(r)V_\gamma^\dagger$ lifts exactly this vector equation. Continue the same $V_\gamma$ continuously across every join. The velocity may jump, but the smooth frame connection has piecewise bounded coefficients along the path and supplies no impulsive spin rotation. During a stationary wait its coefficient is zero. The spin interface is stipulated to follow spatial Levi–Civita transport; this is not a dynamical law derived for an actual accelerated spin device.

Let $R_A,R_D\in SO(3)$ give the registered endpoint frames at $A,D$ in $E$ components, and choose lifts $Q_A,Q_D$ satisfying $Q_x\sigma(r)Q_x^\dagger=\sigma(R_xr)$. If $P_j^E$ is vector transport along path $j:A\to D$ in $E$, the registered vector and spin transports are

$$
\widehat P_j=R_D^{\mathsf T}P_j^E R_A,
\qquad \widehat S_j=Q_D^\dagger V_jQ_A,
\qquad \widehat S_j\sigma(r)\widehat S_j^\dagger=\sigma(\widehat P_jr).
$$

Register the common direct path $0:A\to D$ in the same way. Following route $j$ out and path $0$ back gives $G_j=\widehat P_0^{-1}\widehat P_j$ and $S_j=\widehat S_0^\dagger\widehat S_j=Q_A^\dagger V_0^\dagger V_jQ_A$, exactly G.12's convention on the common starting tangent space. Both endpoint registrations identify fixed bases and add no spin pulse at $D$. One forward $S_j$ includes the outward path and this single common return. The factor $V_0^\dagger$ comes from actual reverse travel and requires no call to the unknown $S_j^{-1}$. The registered right subsystem stays at $A$ and is stipulated to undergo identity evolution while the left carrier travels.

## An exact inverse middle slot and a common native gate slot {#ou-body-holonomy-native-timing}

`ARGUED` [Chapter 15's native phase law](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) already constructs the inverse middle slot at finite cutoff. Write $\phi$ for the six phases and $\mu_{T,\phi}$ for their bilateral label law, with $s_p(\phi_p)=\operatorname{sgn}_+\cos(\gamma\log p+2\pi u_p+\phi_p)$. Keep the same sampled zero and offsets and add $\pi$ to all six phases. All six signs reverse outside the probability-zero cosine ties, and $u_s=(1+s_1i+s_2j+s_3k)/2$ satisfies $u_{-s}=\bar u_s$. Hence, for every admissible finite $T$, the native projective process group has the exact law

$$
\mu_{T,\phi+\pi\mathbf1}(g)=\mu_{T,\phi}(g^{-1})=\mu_{T,\phi}^{\vee}(g).
$$

This is an exact probability law independent of the Landau asymptotic. One may sample the middle slot $Y$ and privately synthesize its inverse, or directly generate inverse labels by the common phase shift. Either construction keeps the middle slot independent of $X,Z$. The original right phases $\pi/2$ also shift to $3\pi/2$ in the inverse slot.

`MODEL / ARGUED` A common duration additionally requires a control prescription. For each native bilateral label $(s,t)\in\{\pm1\}^3\times\{\pm1\}^3$, use [D.6's bilateral Choi encoding](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout) and stipulate the constant Hamiltonian

$$
H_{s,t}=\frac{\hbar\pi}{3\delta_{\rm nat}}
\left(\sigma(n_s)\otimes I_2-I_2\otimes\overline{\sigma(n_t)}\right),
\qquad n_s=s/\sqrt3,
$$

for one common stationary slot $\delta_{\rm nat}>0$. The two terms commute and $U(u_s)=\exp[-i\pi\sigma(n_s)/3]$, so

$$
e^{-i\delta_{\rm nat}H_{s,t}/\hbar}
=U(u_s)\otimes\overline{U(u_t)}.
$$

On encoded states this implements exactly $q\mapsto u_s q\bar u_t$. The same slot also serves every native Hurwitz pair $(a,b)$: write unit representatives $a=\cos\theta_a+n_a\sin\theta_a$ and $b=\cos\theta_b+n_b\sin\theta_b$ with unit imaginary axes, choosing an arbitrary axis for a central representative. Then use $H_{a,b}=\hbar[\theta_a\sigma(n_a)\otimes I_2-\theta_b I_2\otimes\overline{\sigma(n_b)}]/\delta_{\rm nat}$, whose exponential is $U(a)\otimes\overline{U(b)}$. Representative signs cancel in the process channel. The inverse label uses $H_{-s,-t}=-H_{s,t}$ for the same $\delta_{\rm nat}$. Thus each of $Z,Y^{-1},X$ takes the same duration, independent of label and route. These Hamiltonian controls, switching and stationary storage are ideal interface prescriptions. The exponential calculation verifies their action within the model and does not establish a hardware interface.

### Selecting physical loop orientations with primes {#ou-body-holonomy-prime-frame}

`MODEL / ARGUED` A positive zero can set the scale of a loop or address a native gate. Draw separately for these two roles. Use the [actual equal-time waist routes with one and two right turns](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time), closing each traversal along the same short direct geodesic. At each call the controller draws a fresh zero and uses it at primes two, three and five to select a native left rotation $R_s$. Implement this rotation and its inverse in the registered tangent frame to conjugate the loop channel while retaining probe coherence. Draws are independent across calls, and the controller keeps each draw and gate label private. The discriminator can access only the resampled average forward channel on each call. Register the first axis to the waist meridian. Use the circular-offset model from Chapter 15. The offsets at the different primes are independent of one another and of the zero, and each has density $1+\cos(2\pi u)$ and independently add a random half turn to the analyzer phase at three and at five, making both signs conditionally fair. Write $\mu=E(2^{i\gamma})$ and tune the analyzer phase at two to give sign mean $m=2|\mu|/\pi$. The native rotation formula gives $E R_s=m[e_1]_\times/2$. When $\mu=0$, any analyzer phase at two suffices.

The two full loop transports have different principal angles. With this gate distribution only the rotation components perpendicular to the meridian enter the leading mean. Write $\eta$ for the waist-route scale and $x$ for the limiting last-leg length of the one-turn path. The leading mean rotation magnitudes are $m\eta^2 K_m M x/4$ and $m\eta^2 K_m M\sqrt{X^2+Y^2}/4$, respectively. The two possible latitudinal mirror choices give the same coefficients. At each call the mean channel differs by $O(\eta^4)$ from the unitary channel generated by its mean generator. When $m/\eta^2\to\infty$, act repeatedly on half of the same Bell pair until the second route accumulates an angle approaching $\pi$. The first route still has a substantial return probability. For smaller bias, fresh Bell loss counts retain the original angle information. With the gate labels hidden, the optimal call count at fixed confidence is $\Theta(1/(m\eta^2+\eta^4))$. Each averaged call is within $O(m\eta^2+\eta^4)$ of the identity in diamond norm, so replacing the calls one at a time gives the lower bound. If the labels are announced before each call, the discriminator can undo each conjugation and coherently accumulate the bare transport. Even when $m=0$, $O(\eta^{-2})$ calls suffice. Uniform sampling of the first 11 positive zeros gives $m\simeq0.205568$. For uniform sampling with multiplicity up to height $H$, the frozen classical RH theorem in Chapter 3 [@thm-ou-ch03-imported-rh] gives $\rho=1/2+i\gamma$, so $2^\rho=\sqrt2\,2^{i\gamma}$. The sharp-cutoff Landau sum in Appendix C.1 and zero counting then give $m\asymp1/\log H$. [The Landau sum with a sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) With geometric zero height $\Gamma$ and $H=\Gamma^\alpha$ for fixed $\alpha>0$, the call count is $\Theta(\Gamma^2\log\Gamma)$. [Finite-zero sign bias and coherent readout](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338405476)

All three individual signs can also be fair while two primes remain correlated. Use the five positive weights that cancel the first two phase moments at prime two, and draw one common zero for two and three at each call. The offsets at the primes are still drawn independently. Use one fair coin for the common half-turn flip at two and three and another for the flip at five. The coins are independent of each other, the zero and the offsets. Write $Z_p=p^{i\gamma}$ and set the analyzer orientations at two and three independently. The largest sign correlation is $\kappa=2(|E Z_2 Z_3|+|E Z_2\bar Z_3|)/\pi^2\simeq0.20667538$. The phases of the two terms depend on the sum and difference of the analyzer angles, so both can align. Independent station draws at two and three make both terms vanish through the zero mean at prime two.

The mean native left rotation is $\kappa(e_1e_2^\mathsf{T}+e_2e_1^\mathsf{T})/2$. Register the first two axes to the meridional and first latitudinal directions, respectively. The coefficient of $\eta^2$ in the leading mean rotation angle is about $0.251774,0.251765$ for the two mirror choices of the one-turn route, respectively, and about $0.120511$ for the two-turn route. Repeat the loop until the second route accumulates a mean angle approaching $\pi$, with $k\eta^2\simeq26.068951$. In the small-scale limit the Bell return probabilities differ by more than $0.980$ for either mirror choice. This readout uses coherent physical conjugation at each call, a common zero for the two primes and registration of the native axes to the actual meridional and latitudinal directions. [Five-station pairing, mirror branches and interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338236286)

An instrument need not be aligned to the body's meridian. After mounting it, choose one of the three prime pairs uniformly for a packet of repeated loops. Hold the pair and mounting fixed within the packet. Use the same independent-offset and phase-flip rules, with a fresh common zero for each call. Tuning the two analyzer phases for each pair gives sign correlations $\kappa_{23},\kappa_{25},\kappa_{35}$ of about $0.206675,0.070990,0.176091$. Write $H_1,H_2$ for the magnitudes of the geometric rotation coefficients, $n$ for the unit rotation axis in the unknown mounting, and $z=1.29$. For pair $a,b$, use the nearest whole number of calls to $4z/(\kappa_{ab}H_1\eta^2)$. If its plane omits axis $i$, route $j$ has limiting Bell loss $\sin^2((zH_j/H_1)\sqrt{1-n_i^2})$. The three plane projections have squared lengths that sum to two on a unit vector. For $0<d\le\pi/2$, the function $s\mapsto\sin^2(d\sqrt s)$ is concave on the unit interval. Therefore the mean loss for one turn is at least $2\sin^2(z)/3$. For two turns it is at most $\sin^2(\sqrt{2/3}\,zH_2/H_1)$. The limiting gap exceeds $0.36$ even with independent unknown mountings for the two routes. Mounting before drawing the pair is essential. If the mounting can respond to the draw, it can always point the rotation along the omitted axis. [All three prime pairs, sharp orientation bounds and interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338817238) [Unknown mounting at high cutoffs](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-unmounted)

## Coordinate and carrier time for one full forward composite {#ou-body-holonomy-full-forward-time}

`MODEL` Generate each call's three zeros, all offsets and native labels before the timed block, privately to the controller. Slots are independent, and the geometric route choice is independent of these draws. After fixing registrations, phases and calibration data, timing begins with probe preparation and ends with completion of the final readout. Prescribe preparation and readout at rest at $A$ with common deterministic durations $t_{\rm p},t_{\rm r}\ge0$, independent of route, labels and readout outcome; zero duration is an allowed ideal limit. After preparation, apply $Z$ at $A$, carry the left subsystem along route $j$ to $D$ and back to $A$ along the common direct path, then apply $Y^{-1},X$ at $A$ and read out. The right subsystem is idle during travel, and both subsystems are stationary during the three native operations.

`ARGUED` Let $\ell(\eta)$ be the common outward length and $\ell_0(\eta)$ the common return length. Use common outward speed $0<V<c$ and common return speed $0<V_0<c$. Ideal instantaneous turns, starts and stops take zero time and supply no spin pulse under the continuous transport prescription above. For either route $j=1,2$, the total coordinate time and the moving carrier's accumulated proper time are exactly

$$
\begin{aligned}
t_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}
+\frac{\ell(\eta)}V+\frac{\ell_0(\eta)}{V_0}+t_{\rm r},\\
\tau_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}
+\frac{\ell(\eta)}V\sqrt{1-V^2/c^2}
+\frac{\ell_0(\eta)}{V_0}\sqrt{1-V_0^2/c^2}+t_{\rm r}.
\end{aligned}
$$

Integrate $d\tau=dt\sqrt{1-|\dot\gamma|_{g_B}^2/c^2}$ on each segment; at rest $d\tau=dt$. The common return is counted once, and $S_j$ adds no separate call duration. The right clock at $A$ accumulates $t_{\rm full}^{(j)}$. If $V_0=V$, the travel terms combine using total length $\ell+\ell_0$. Common lengths, outward and return speeds, three fixed native slots, and common preparation and readout durations therefore realize equal full forward times.

The observer receives only the composite channel and its prescribed readout, without labels, sampling records, control fields or route trajectories. Private sampling and calibration before timing are excluded from these totals; including them requires a further common schedule. The equalities apply to one call at a fixed setting and to repeated blocks with the same predetermined call count. The budget below permits adaptive stopping. Different stopping counts and a policy's own processing time receive no equality guarantee from this schedule.

## A gyroscope realization with smooth stops on the actual geodesic loops {#ou-body-holonomy-stopped-fermi-walker}

`MODEL / ARGUED` G.12's actual loops themselves can carry a torque-free classical gyroscope with exactly the original spatial transport. Accelerate and brake longitudinally on each actual geodesic leg, stop smoothly at every change of direction, and compare directions in the common spatial rest frames. Retain the ultrastatic metric $g=-c^2dt^2+g_B$ and assume that the guiding force exerts no torque on the gyroscope. The argument combines the [common stop profile](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-smooth-traversal) with the [rest-vector calculation for rounded round-sphere loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words), while retaining G.12's original geodesic legs, vertices and common direct return.

### Exact transport at arbitrary longitudinal speed

Take a unit-speed spatial geodesic $\gamma(s)$ with tangent $T$. Put $e_0=c^{-1}\partial_t$, $v=ds/dt\in[0,c)$, $\chi=\operatorname{artanh}(v/c)$ and $\Gamma=\cosh\chi$, and denote the four-velocity and four-acceleration by $u$ and $a=\nabla_u u$. For any spatially parallel vector $w=w_\perp+qT$, the coefficient $q=\langle w,T\rangle$ is constant. Its rotation-free boost is the gyroscope four-vector

$$
u=c(\cosh\chi\,e_0+\sinh\chi\,T),\qquad
\mathcal S=w_\perp+q(\sinh\chi\,e_0+\cosh\chi\,T).
$$

The fields $e_0,T,w_\perp$ are parallel along this spacetime leg. With a dot denoting a proper-time derivative, this gives

$$
\begin{aligned}
a&=c\dot\chi(\sinh\chi\,e_0+\cosh\chi\,T),\\
\nabla_u\mathcal S&=q\dot\chi\,u/c
=\frac{g(a,\mathcal S)}{c^2}u,\qquad g(u,\mathcal S)=0.
\end{aligned}
$$

This is the torque-free Fermi–Walker equation, with convention $g(u,u)=-c^2$; see [Klein–Collas, Section 2, equation (1)](https://arxiv.org/html/0712.3838#S0.E1). Uniqueness for this linear transport equation gives the converse: removing the displayed boost from the Fermi–Walker solution for any initial rest vector yields exactly the spatial Levi–Civita parallel vector. No constant-speed or low-speed approximation enters; every smooth subluminal longitudinal profile is allowed.

At every leg endpoint let $v$ and all its time derivatives vanish. Although the spatial polygon changes tangent, its time-parametrized path is $C^\infty$. The boost is the identity at the join and the four-acceleration is zero. The same $\mathcal S$ therefore continues through the stop without a rotation pulse or an imposed alignment of the incoming and outgoing tangents. During a stationary wait $a=0$ and its direction stays fixed. Apply uniqueness leg by leg: outward travel gives $P_j$, and actual reverse travel on the common direct geodesic gives $P_0^{-1}$. The full round trip acts on classical rest vectors by exactly $G_j=P_0^{-1}P_j$. This includes the turnaround at $D$ and the final stop at $A$, with no extra turnaround rotation.

### Finite proper acceleration and common complete times

Fix a speed cap $0<V_*<c$ and a proper-acceleration cap $0<A_*<\infty$, both independent of scale $\eta$. Write $L_\eta=\ell(\eta)+\ell_0(\eta)$ for the complete spatial length. On the common outward arclength axis take the union of both routes' internal vertices and add $A,D$, then append the common return. This gives at most $m\le5$ positive intervals $h_k$ with $\sum_k h_k=L_\eta$. At each listed arclength both carriers stop, even if one route has no vertex there. No uniform relative separation between distinct stops is assumed.

Use the stop construction with $\rho(z)=C_\rho\exp[-1/(z(1-z))]$ for $0<z<1$ and zero elsewhere, choosing $C_\rho>0$ to normalize its integral to one. Put $\sigma(z)=\int_0^z\rho(y)\,dy$, $K_1=\|\sigma'\|_\infty$, $K_2=\|\sigma''\|_\infty$ and $\Gamma_*=(1-V_*^2/c^2)^{-1/2}$. For an interval of length $h_k$ choose the common duration

$$
d_k=\max\left\{\frac{K_1h_k}{V_*},
\sqrt{\frac{\Gamma_*^3K_2h_k}{A_*}}\right\},\qquad
s(t)=a_k+h_k\sigma\!\left(\frac{t-t_k}{d_k}\right).
$$

Here $a_k,t_k$ are the interval's starting accumulated arclength and time. Thus $v\le K_1h_k/d_k\le V_*$ and $|dv/dt|\le K_2h_k/d_k^2$. On an ultrastatic geodesic leg the four-acceleration formula above gives exactly $|a|_g=\Gamma^3|dv/dt|\le A_*$, also at the stops. Both loops use the same $s(t)$, hence the same speed at every coordinate time, including the complete common return. If common stationary waits of total duration $W\ge0$ are inserted, define

$$
\begin{aligned}
T_{\rm mov}&=\sum_kd_k,\qquad
\tau_{\rm mov}=\int_0^{T_{\rm mov}}\sqrt{1-v(t)^2/c^2}\,dt,\\
t_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}+T_{\rm mov}+W+t_{\rm r},\\
\tau_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}+\tau_{\rm mov}+W+t_{\rm r}.
\end{aligned}
$$

Both formulas are exactly the same for $j=1,2$, and $T_{\rm mov}/\Gamma_*\le\tau_{\rm mov}\le T_{\rm mov}$. The right subsystem stays at $A$ and its clock reads $t_{\rm full}^{(j)}$. This supplies a smooth replacement for the preceding instantaneous-start schedule, preserving the three positive-duration native slots, private presampling and observation of only the composite channel.

The order of the movement time has matching bounds. For any schedule satisfying these caps and starting and ending the complete round trip at rest, the longitudinal speed obeys $|dv/dt|\le A_*$. Integration from both ends gives $v(t)\le\min\{V_*,A_*t,A_*(T_{\rm mov}-t)\}$, hence $L_\eta\le A_*T_{\rm mov}^2/4$ and $L_\eta\le V_*T_{\rm mov}$. For the constructed schedule, $\max(a,b)\le a+b$ and Cauchy–Schwarz give

$$
\max\left\{\frac{L_\eta}{V_*},2\sqrt{\frac{L_\eta}{A_*}}\right\}
\le T_{\rm mov}
\le\frac{K_1L_\eta}{V_*}
+\sqrt{\frac{\Gamma_*^3K_2mL_\eta}{A_*}}.
$$

G.12 gives $\ell(\eta)/\eta\to6/5$, and the common return in the strongly convex neighborhood has $\ell_0(\eta)=O(\eta)$, so $L_\eta=\Theta(\eta)$. At sufficiently small positive scales, with the stated fixed positive caps and finitely many stops, both this schedule and the infimum of feasible movement times therefore have order $\Theta(\sqrt\eta)$. This asserts neither an optimal constant nor smooth attainment of the infimum. Finite acceleration and endpoint rests exclude an $O(\eta)$ movement time: imposing $T_{\rm mov}\le C\eta$ would require $A_*\ge4L_\eta/(C^2\eta^2)=\Omega(\eta^{-1})$. With $W=0$ and fixed preparation, readout and native slots, the complete call tends to $t_{\rm p}+3\delta_{\rm nat}+t_{\rm r}$, rather than zero.

### Common observation geometry and the quantum interface condition

Both carriers leave the same $A$ and reunite there at rest at the same event, using the same radially registered spatial frame; they also stop together at $D$. The original vertices, actual geodesics and positive normal overlaps are unchanged. G.12's outward normal clock $-\log(N_A\cdot N_D)$ and curvature separation therefore apply unchanged. This is an outward endpoint geometry clock: its signed integral cancels along the return and cannot replace the positive round-trip proper time above. For G.12's preparation and analyzer axes $v,w$, the classical reading remains $\langle w,G_jv\rangle$, without observing the controller's route record.

For a coherent two-dimensional internal spin space, one must additionally stipulate that propagation in the common rest Pauli frames follows the local equation of the [continuous spatial spin lift](#ou-body-holonomy-spin-timing), up to a scalar phase. Transport and stationary storage must introduce no decoherence, extra nonscalar rotation or residual entanglement with motion, and the right subsystem must undergo identity evolution. This condition gives the channel $\operatorname{Ad}(S_j)\otimes\operatorname{id}_R$ on arbitrary inputs and ancillas, with $S_j=\widehat S_0^\dagger\widehat S_j$; its overall sign and scalar phase cancel in that channel. The original $Z,S_j,Y^{-1},X$ construction, cubic population readout and fresh-call argument then apply exactly, still using one forward $S_j$ per call. Equality of classical gyroscope directions alone does not imply this coherent quantum interface or calibrate relative scalar phases in a path-superposition experiment. The result is an exact classical realization on the actual stopped geodesic loops and conditional reuse under the stated interface. Rounded round-sphere results retain their own curves and speed prescription; a physical qubit device requires independent dynamical justification.

## Path order at equal clocks and full return {#ou-body-holonomy-path-order}

`ARGUED / MODEL` Two actual waist loops generate paths with identical endpoints, complete clock profiles and signed $\operatorname{Spin}(3)$ returns at a shared base. Among iterated integrals of fixed spatial one-forms, the first separating degree is two for $AB,BA$ and three for $ABBA,BAAB$.

### Actual geometry, common schedule and signed return

Use the regular metric from the [totally geodesic waist and parallel meridian direction](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls).

$$
g_B=du^2+f(u)^2g_{S^2},\quad |u|<\frac{\pi}{4\sqrt2},\qquad
f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2}>0,\qquad
r=f(0)=\frac{\sqrt2-1}{2}.
$$

Reflection $u\mapsto-u$ makes the waist sphere $u=0$ totally geodesic, and $f'(0)=0$ makes $e_0=\partial_u$ parallel along it. Choose orthonormal unit vectors $v_0,v_1,v_2$ in the direction sphere and fix $0<\epsilon<\pi/4$. At the common registered base $P=(0,v_0)$, let $A$ follow the short waist geodesics through

$$
v_0,\quad q=\cos\epsilon\,v_0+\sin\epsilon\,v_1,
\quad z=\cos\epsilon\,v_0+\sin\epsilon\,v_2,\quad v_0.
$$

Set $Jv_0=v_0,Jv_1=-v_1,Jv_2=-v_2$ and $B=JA$, with orientation and leg order pushed forward by $J$. Letters here denote actual body paths. Read each word in chronological order from left to right. The triangles meet only at $P$ and lie in a small convex cap where $v_0\cdot v>0$. Their normal leg angles are $(\epsilon,b,\epsilon)$, where $b=\arccos(\cos^2\epsilon)<\pi/2$, and their actual leg lengths are $h=(r\epsilon,rb,r\epsilon)$. These are actual spatial geodesics, and the unit outward normal on the waist is $N=(0,v)$. The waist sphere has intrinsic curvature $r^{-2}$. Orient it so that $A$ has positive transport angle $\Omega$; Gauss–Bonnet gives $\Omega=r^{-2}\operatorname{Area}(A)$. Since $J$ preserves orientation and fixes $P$, both returns fix $e_0$ and rotate the same registered tangent plane through the same angle $\Omega$.

The lift's sign also needs fixing. Choose a spin frame adapted to the meridian direction on the same regular coordinate neighborhood, continuously shrink both loops to the constant path as $\epsilon\downarrow0$, and lift from $+1$. Along the waist the connection preserves the parallel $e_0$, so the lifts lie in the same axial $\operatorname{Spin}(2)$ subgroup. Their projections agree and both start continuously at $+1$; hence exactly

$$
G_A=G_B=G_0,\qquad S_A=S_B=S_0,
\qquad G_W=G_0^m,\quad S_W=S_0^m\quad(|W|=m).
\tag{PO1}
$$

All terminal maps are expressed in the shared reference frame at $P$.

`MODEL / ARGUED` Use the same smooth-stop schedule on each letter's three legs. On leg $k$ take $s_k(t)=h_k\sigma((t-t_k)/d_k)$ with the same $\sigma,K_1,K_2,V_*,A_*,\Gamma_*$ defined there, and set

$$
d_k=\max\{K_1h_k/V_*,\sqrt{\Gamma_*^3K_2h_k/A_*}\},
\qquad D=\sum_{k=1}^3d_k.
$$

Stop smoothly at every vertex and letter junction, with speed and all its derivatives zero. The time-parametrized path is smooth and its spatial image piecewise regular. The schedule obeys the speed and proper-acceleration caps. The torque-free gyroscope's rest-frame map is exactly (PO1). [Smooth-stop schedule and gyroscope transport](#ou-body-holonomy-stopped-fermi-walker) In the ultrastatic model $-c^2dt^2+g_B$, any two positive words of length $m$ have the same speed $v(t)$ at every common time $0\le t\le mD$. Their complete reference and moving-clock profiles are therefore

$$
t_{\rm ref}(t)=t,\qquad
\tau(t)=\int_0^t\sqrt{1-v(a)^2/c^2}\,da.
\tag{PO2}
$$

Normal clocks also agree pointwise in time. List all legs chronologically; let $k$ be the current leg, $\theta_k(t)$ its traversed normal angle, and $\theta_j\in\{\epsilon,b\}$ the completed leg angles. The per-leg reset clock and fixed-base potential are

$$
C_{\rm leg}(t)=\sum_{j<k}-\log\cos\theta_j
-\log\cos\theta_k(t),\qquad
U_P(t)=-\log\bigl(N_P\cdot N_{\gamma_W(t)}\bigr).
\tag{PO3}
$$

$J$ preserves arc length, the normal overlap with each leg's start, and $N_P$. Equal-length words run at the same progress within their current blocks at each time, so both profiles in (PO3) agree. Every overlap is positive. Each completed letter adds $-4\log\cos\epsilon>0$ to $C_{\rm leg}$ and resets $U_P$ to zero.

### Normalized order integrals and a four-dimensional recorder

Inside one leg of $A$, choose a small tubular neighborhood disjoint from $B$, a forward coordinate $\xi$ along the leg, and a nonnegative smooth cutoff $\chi$ with $\int_A\chi\,d\xi>0$. Extend $\widetilde\alpha=\chi\,d\xi$ by zero to the spatial neighborhood. Choose $\widetilde\beta$ likewise on a private leg segment of $B$. Fix once and for all

$$
\alpha=\frac{\widetilde\alpha}{\int_A\widetilde\alpha},\qquad
\beta=\frac{\widetilde\beta}{\int_B\widetilde\beta},\qquad
\int_A(\alpha,\beta)=(1,0),\quad
\int_B(\alpha,\beta)=(0,1).
$$

The same dimensionless calibration applies to every candidate word. For fixed smooth spatial one-forms $\omega_1,\ldots,\omega_d$ define

$$
I_{i_1\cdots i_k}(\gamma)=
\int_{0<t_1<\cdots<t_k<T}
\omega_{i_1}(\dot\gamma(t_1))\cdots
\omega_{i_k}(\dot\gamma(t_k))\,dt_1\cdots dt_k,
\qquad I_\varnothing=1.
\tag{PO4}
$$

Assemble these coefficients into the noncommutative word series $\mathcal S_\omega(\gamma)$. Splitting the integration simplex gives Chen's concatenation identity $\mathcal S(\gamma\delta)=\mathcal S(\gamma)\mathcal S(\delta)$. For the fixed $(\alpha,\beta)$, write $X,Y$ for the formal letters. The other form vanishes on each entire block, so single-variable integration gives $\mathcal S(A)=e^X,\mathcal S(B)=e^Y$, with coefficient $1/k!$ for a letter repeated $k$ times. Thus $I_{\alpha\beta}(AB)=1$ and $I_{\alpha\beta}(BA)=0$, although all the specified clocks and full returns agree. Degree-one integrals of any fixed forms simply add, so they cannot distinguish $AB/BA$.

The words $ABBA$ and $BAAB$ agree through degree two for every fixed family of spatial one-forms. For any such finite family, write the two block series as $1+a+a_2+\cdots$ and $1+b+b_2+\cdots$, with subscripts indicating homogeneous degree. Both $ABBA$ and $BAAB$ have degree-one part $2(a+b)$ and degree-two part

$$
2(a_2+b_2)+a\otimes a+b\otimes b
+2(a\otimes b+b\otimes a).
\tag{PO5}
$$

This identity holds for arbitrary fixed forms and retains the within-block degree-two integrals. For the chosen local forms the series are $e^Xe^{2Y}e^X$ and $e^Ye^{2X}e^Y$, giving exactly

$$
I_{\alpha\beta\alpha}(ABBA)=2,\qquad
I_{\alpha\beta\alpha}(BAAB)=0.
\tag{PO6}
$$

`MODEL / ARGUED` Let $E_{ij}$ denote the $4\times4$ matrix units and put $M_\alpha=E_{12}+E_{34}$ and $M_\beta=E_{23}$. The mathematical recorder has $H(0)=I_4$ and the right-multiplication equation

$$
dH=H(M_\alpha\alpha+M_\beta\beta),\qquad
H_{14}(T)=I_{\alpha\beta\alpha}(\gamma).
$$

All products of four generator matrices vanish, and the only nonzero triple product is $M_\alpha M_\beta M_\alpha=E_{14}$, so there is no higher-order remainder. Multiply the block outputs $I_4+M_\alpha,I_4+M_\beta$ in chronological order to obtain

$$
H_{ABBA}=\begin{pmatrix}1&2&2&2\\0&1&2&2\\0&0&1&2\\0&0&0&1\end{pmatrix},\qquad
H_{BAAB}=\begin{pmatrix}1&2&2&0\\0&1&2&2\\0&0&1&2\\0&0&0&1\end{pmatrix}.
\tag{PO7}
$$

The recorder samples $\alpha,\beta$ along the route. A cyclic shift of two letters exchanges $ABBA$ and $BAAB$ when the start can be reset at $P$. Equation (PO7) uses a fixed start event, initial state and spatial registration.

### No fixed truncation degree suffices at unbounded word length

Take the positive Thue–Morse words $U_0=A,V_0=B$ and recursively $U_{n+1}=U_nV_n,V_{n+1}=V_nU_n$. Write $[w]F$ for the coefficient of word $w$ in series $F$, and $[a,b]=ab-ba$ for the commutator. For each $n\ge1$ both words have length $2^n$, and every fixed finite family of spatial one-forms has identical iterated integrals through degree $n$. For the chosen $(\alpha,\beta)$, the first separating degree is exactly $n+1$, with

$$
[X^nY]\bigl(\mathcal S(U_n)-\mathcal S(V_n)\bigr)
=(-1)^{n-1}2^{(n-1)(n-2)/2}\ne0.
\tag{PO8}
$$

Here is a proof retaining the within-block integrals. Write $P_n=\mathcal S(U_n),Q_n=\mathcal S(V_n),D_n=P_n-Q_n$. Concatenation gives

$$
D_{n+1}=P_nQ_n-Q_nP_n=D_nQ_n-Q_nD_n.
$$

$D_1$ has no degree-one part and degree-two part $[a,b]$. If $D_n$ has degree at least $n+1$, the formula raises the degree again: constant terms cancel and the remaining products have degree at least $n+2$. This proves the common lower degrees for any fixed family. For the local forms, $(Q_n)_1=2^{n-1}(X+Y)$. With $d_n=(D_n)_{n+1}$,

$$
d_1=[X,Y],\qquad d_{n+1}=2^{n-1}[d_n,X+Y].
$$

Each word contains $2^{n-1}$ copies of $A$, so all pure $X$ coefficients agree. If $c_n=[X^nY]d_n$, the pure $X^{n+1}$ term from right multiplication vanishes, and left multiplication contributes only $-2^{n-1}c_n$. Starting from $c_1=1$ proves (PO8), including equality at every lower degree and a nonzero difference at this degree. Thus for any fixed $k$, choosing $n\ge\max(1,k)$ gives distinct actual paths matching endpoints, (PO1)–(PO3), and all fixed-form integrals through degree $k$. The paths stay in the same cap. Their lengths and durations are $2^n$ times the single-block values. This also gives an obstruction for recorders whose generator products vanish beyond degree $k$.

### Equivalence scope, sources and the TFT interface

Orientation-preserving reparametrization preserves (PO4) by change of variables. Stationary intervals contribute zero. For a fixed sequence $i_1,\ldots,i_k$, use the $(1,k+1)$ entry of transport for the connection $\sum_{j=1}^k E_{j,j+1}\omega_{i_j}$. The sole product contributing to that entry uses the $k$ consecutive matrix units in order. Under a smooth homotopy with differential of rank at most one, the connection pulled back to the homotopy rectangle has zero curvature. Flat transport on the rectangle and constant endpoint tracks give the same entry along both paths. Thus (PO6) and (PO8) separate their respective pairs even up to endpoint-fixed thin homotopy.

For Chen concatenation and the signature background for bounded-variation paths, see Hambly–Lyons, *Uniqueness for the signature of a path of bounded variation and the reduced path group*, *Annals of Mathematics* **171** (2010), 109–167, [DOI:10.4007/annals.2010.171.109](https://doi.org/10.4007/annals.2010.171.109). The related $k$-binomial Thue–Morse separation is due to Ochsenschläger; see Lejeune–Leroy–Rigo, [arXiv:1812.07330, Lemma 30](https://arxiv.org/abs/1812.07330), *JCTA* **176** (2020), 105284, [DOI:10.1016/j.jcta.2020.105284](https://doi.org/10.1016/j.jcta.2020.105284). That lemma concerns scattered subsequences. Formula (PO8) includes within-block integrals with factorial denominators.

Compared with the [address-55 loops with identical per-leg clocks](appendix-g-s-arc-common-native-readout.md#ou-actual-rational-loop-order-address) and the [minimal four-vertex, five-edge graph with noncommuting returns](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-theta-minimal-spin-carrier), the return matrices themselves agree here. The [coherent central transfer](appendix-a-actual-normal-frame-dynamics.md#ou-actual-central-transfer) retains a sign missed by the projected frame; this construction matches that sign too. The [finite Stokes test for directed transfer](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-right-bend-redshift-potential) reads a one-form's loop period; (PO5) further matches degrees one and two for every fixed one-form family.

In the later [exact flagged TFT identity (FP3)](#ou-body-holonomy-finite-phase-parity), under the original coherent spin interface, retaining the same arithmetic base law, calibration, slot targets and registered frame makes words of equal length share $G=G_0^m$ and hence the entire $\Theta_G$, including its action with arbitrary auxiliary systems. Its $R_G=[x]_\times[y]_\times^{\mathsf T}G[z]_\times/8$ depends on the path through $G$. Even the [seven global linear means](#ou-body-holonomy-seven-linear-global), which recover the full matrix with its signed gain, cannot separate these histories; (PO7) adds a record of the route. The frozen classical critical-line theorem [@thm-ou-ch03-imported-rh] supplies $\operatorname{Re}\rho=1/2$ for the arithmetic law. Equations (PO1)–(PO8) use the actual metric, waist symmetry and the specified schedule. [Common RH arithmetic investigation](https://github.com/the-omega-institute/trureturing-books/issues/3967)

The [three-mark readout](#ou-body-holonomy-path-fed-parity) uses these local forms to set the three slots, turning (PO6) into an exact finite experiment with only total parity disclosed. The [first visible order and optimal native slots](appendix-a-ordered-mark-native-optimum.md) give the full mark law, an optimal central rank, and exact adaptive risk for the entire PO8 family. The [fixed marker and two-dimensional trace](appendix-a-ordered-mark-native-optimum.md#ou-ordered-free-cut-trace) further separate free thin-homotopy classes under free cuts, reversal, and ambient isometries, and determine the first different degree of the mark law after forgetting the cut.

### Reading the transport law with the same two clocks {#ou-body-holonomy-torsion-clocks}

`MODEL / ARGUED` Use the [actual geodesic waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time) with $X=1,\;M=Y=1/10$. Close both by the same short return. Write $K_a,K_m$ for the angular and meridional sectional curvatures at the waist, and $x\simeq0.212702$ for the limiting length coefficient of the last leg of the one-turn path. Do the clocks and paths determine how the probe transports a direction? Keep the same metric and let an ideal pointer follow $\nabla^\tau_XY=\nabla_XY+\tau X\times Y$, where $\nabla$ is the Levi–Civita connection and $\tau$ is constant. The cross-product operator is skew-adjoint and $X\times X=0$, so the affinely parametrized geodesics and both route times agree with the original ones. The commutator of the added terms subtracts $u=\tau^2$ from both waist sectional curvatures. The leading principal angles for one and two turns therefore agree precisely when $A(K_a-u)^2=B(K_m-u)^2$, where $S=X^2+Y^2$, $A=(X^2-x^2)(x^2-Y^2)$ and $B=M^2(S-x^2)$. The positive roots are $u\simeq17.56476149,42.31624477$. The leading squared-angle difference changes sign across each. By continuity of transport, for every sufficiently small prescribed scale and chosen mirror branch one can tune a constant near each root to make the two actual loop angles exactly equal. Independently orienting the two frames then matches the two rotations. For a fixed constant at either root, the next coefficient of the squared-angle difference is proportional to $\tau(K_m-\tau^2)^2M^3XY/6$ and is nonzero. Exact matching thus requires adjusting the constant as the calibrated scale changes. A small triangle tangent to the angular plane at the waist gives limiting rotation per unit area of about $5.748947,19.002536$ at the two roots, respectively. The original Levi–Civita pointer gives $23.313708$. This supplies a separate measurement that distinguishes the three transport laws. [The two torsion roots, finite-scale quantifiers and the curvature test](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339357289)

When both pointers are read in the same frame, the rotation axis is observable as well. Let the probe coefficient vary in space. Write $g=\nabla\tau(o)$, $L=\operatorname{diag}(K_a,K_m,K_m)$, and let $v=A_1-A_2$ be the difference of the limiting oriented areas. The gradient contributes an extra curvature term, so the full leading discrepancy is $(L-uI)v+g\times v$. Resolving along and perpendicular to $v$ gives the matching conditions $u=(v\cdot Lv)/\|v\|^2$ and $g=-v\times Lv/\|v\|^2+\lambda v$. This matches all three components for one chosen mirror. At each sufficiently small prescribed scale one can also tune the value and two transverse derivatives in normal coordinates to make the two actual returned rotations identical. The limiting discrepancy has invertible derivative in these three parameters. The scaled small-loop expansion is uniform on a compact parameter ball, so the exact discrepancy still has a zero at small scales. The other mirror tests the same transport law independently. The two mirrors require different values of $u$, about $15.530092,21.436049$. For any fixed smooth metric connection sharing these affinely parametrized geodesics, at least one mirror retains a leading discrepancy coefficient of magnitude at least $0.30388$. This two-mirror test uses a common physical frame and reads the actual rotation axes. [Spatial torsion, full rotations and the two-mirror bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339459289)

## The fixed pair and the call-budget theorem {#ou-body-holonomy-call-theorem}

Use G.12's actual one- and two-join routes and their common direct return, with $X=1$ and $M=Y=1/10$. At each scale $\eta$ fix the two registered alternatives $G_1,G_2$. Choose known orthogonal unit vectors $v,w$ with $n=v\times w=L^{-1}d/\|L^{-1}d\|$. Fix an admissible $\lambda>0$ and set $y_0=v,z_0=w$ in the forward composite $XY^{-1}(S_jZ)$: use left slot coefficients $x=\lambda w$, $y=\lambda v$, $z=\lambda w$, keeping all right phases at $\pi/2$ before inversion of the middle label. These phases are common to both alternatives. Put

$$
c_T=\frac{\lambda^3a_T^3}{8},\qquad b_j=w\times G_j^{\mathsf T}w,\qquad
\Delta_T=c_T\|b_2-b_1\|,\qquad u=\frac{b_2-b_1}{\|b_2-b_1\|}.
$$

Each call independently redraws the zeros and offsets in the three slots and applies one already constructed composite. The hidden route $j\in\{1,2\}$ stays the same across calls. Each composite is constructed in the order $Z,S_j,Y^{-1},X$, using one forward spin call. The phase-shift construction above supplies $Y^{-1}$ exactly, and the observer's interface remains the composite channel. In a registered basis $e_i$, $(G_j^{\mathsf T}w)_i=\langle w,G_je_i\rangle$, so forward coefficient readouts calibrate $b_j$ without inverse transport calls. A budget $n$ allows arbitrary ancillas, entanglement across calls, adaptive operations and stopping rules using at most $n$ calls. Calibrating the alternative parameters and identifying the hidden route are separate experiments. The sharp constant below treats calibration as supplied data, with its cost outside the call budget.

**Theorem (manual derivation within the model).** As $T\to\infty$ and $\eta\downarrow0$ with $e_T=o(a_T^3\eta^2)$, one has $\Delta_T=\Theta(a_T^3\eta^2)$. The actual channel pair has an exact common simulator whose independent hidden signs have means $\mp\Delta_T/(2s_T)$, where $s_T\to1$. It gives a finite-sample upper bound on the success probability of every allowed policy.

With $b_1,b_2$ calibrated, let $p_n$ denote optimal equal-prior success and $\Phi_{\rm N}$ the standard normal distribution function. Then

$$
p_n\longrightarrow
\begin{cases}
1/2,&n\Delta_T^2\to0,\\
\Phi_{\rm N}(\sqrt\tau/2),&n\Delta_T^2\to\tau\in(0,\infty),\\
1,&n\Delta_T^2\to\infty.
\end{cases}
$$

For fixed $0<\delta<1/2$, the minimum budget giving equal-prior average error at most $\delta$ satisfies

$$
n_{\min}(T,\eta,\delta)\sim
\frac{4[\Phi_{\rm N}^{-1}(1-\delta)]^2}{\Delta_T^2}.
$$

The fixed geometric input axis $n$ and output analyzer $v$ already attain the same budget order without calibrating $u$. The optimal constant is attained with input axis $u$ and the pair's mean midpoint known to $o(\Delta_T)$. Here $\Delta_T$ is the forward construction's gap, with no numerical identification with the conjugated-third-slot norm gap. All conclusions use the ideal registered transport and full forward schedule specified above. The budget counts ordinary calls to independently redrawn composites, each constructed with one forward spin access. It does not count full physical elapsed time or compare resources with direct route or raw spin observations.

### Principal angles of the actual equal-time loops {#ou-body-holonomy-principal-angle}

`ARGUED` Close the [actual equal-time routes with one and two right-angle joins](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time) along the same short direct geodesic. The actual sectional curvatures give the difference in transport. At the waist these are $K_m=\sqrt2/r_0$ in meridian planes and $K_a=1/r_0^2$ in the angular plane. Via the Hodge star the curvature operator on oriented areas becomes a positive self-adjoint operator $L$ on axis vectors. Use the unit analyzer axis along $L^{-1}d$, where $d=(M,-X,Y)$ is the linearized endpoint direction. The antisymmetric part of the holonomy of a short geodesic polygon, returned along the direct geodesic, is to leading order $\epsilon^2L$ applied to the oriented area vector of the limiting polygon. This follows by integrating the linear connection in normal coordinates and using its curvature at the waist. The leading analyzer therefore contracts this area vector with $d$. A one-join triangle has zero such contraction. The twice-folded polygon has magnitude $XMY/2$ for the contraction, from the scalar triple product of its independent leg directions. Thus the one-join signal is $o(\epsilon^2)$ and the two-join signal has magnitude $\epsilon^2XMY/(2\|L^{-1}d\|)+o(\epsilon^2)$.

Let $P_j$ denote the outbound transport and $R$ the common return transport. Under frame changes $H_A,H_D$ at the start and end, the two maps become $H_DP_jH_A^{-1}$ and $H_ARH_D^{-1}$. Thus the product $RP_j$ is conjugated by the starting frame change, preserving its principal angle and trace. For the open outbound path alone, an unrestricted change of the final frame can represent its rotation by any prescribed rotation.

Can the two routes still be distinguished when each instrument may rotate its own observation frame? Close both routes along the same short direct geodesic and let their principal rotation angles be $\theta_1,\theta_2$. Under independent frame rotations, the smallest possible relative angle of the two transports is exactly $|\theta_1-\theta_2|$. The triangle inequality gives the lower bound, and aligning the oriented axes attains it. Both runs use the same physical return path.

Write $S=X^2+Y^2$. The limiting last leg of the one-turn path is the latitudinal vector $q$, with $|q|=x$ and $d\cdot q=x^2$. Its triangle has oriented area vector $d\times q/2$. The limiting legs of the two-turn path are $(0,-X,0),(M,0,0),(0,0,Y)$ in order. Half the sum of the three ordered pairwise cross products gives the second area vector. Write $\theta_j=c_j\epsilon^2+o(\epsilon^2)$. Applying the curvature operator above to the two area vectors and taking norms gives

$$
4c_1^2=K_a^2x^2(S-x^2)+K_m^2M^2x^2,\qquad 4c_2^2=K_a^2X^2Y^2+K_m^2M^2S.
$$

The interval used for length matching admits a unique limiting last-leg length $x\simeq0.212702$. With $X=1$ and $M=Y=1/10$ as above, the coefficients are $c_1\simeq2.436433$ and $c_2\simeq1.215137$. Even after each instrument chooses its best orientation, the principal angles differ by $1.221296\ldots\,\epsilon^2+o(\epsilon^2)$. If an ideal spin interface applies the lifted loop to half of a Bell pair, the probability of returning to the initial state is $(1+\operatorname{tr}G_j)/4$, where $G_j$ is the loop rotation for path $j$. The two-turn return probability exceeds the one-turn value by $1.114912\ldots\,\epsilon^4+o(\epsilon^4)$. Each instrument can also measure the return overlaps of three orthogonal pointers in its own frame and sum them to obtain the same trace. [Area calculation, principal angles and probability coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337408588)

### How long is the physical frame retained? {#ou-body-holonomy-frame-memory}

An interface that can apply the lifted loop directly and coherently uses a different number of calls depending on how long its physical frame persists. Give the [actual equal-time routes with one and two turns](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time) equal prior probabilities. With one unknown orientation fixed throughout a run, apply the loop to half of a Bell pair $k$ times and measure its return probability $\cos^2(k\theta_j/2)$. Take the integer nearest to $\pi/(c_2\eta^2)$ for $k$. The one-turn return probability is close to one and the two-turn value tends to zero. One readout has limiting error about $0.0000317$. An adaptive strategy must also handle aligned axes under the two alternatives. Their channel distance per call is then at most $|\theta_1-\theta_2|/2$ in half diamond norm. Replacing one call at a time gives the matching lower bound of order $\eta^{-2}$ calls.

Suppose instead that the orientation of the physical interface is independently drawn from the uniform distribution on the full tetrahedral rotation group at each call, with the label hidden. One Bell measurement reports a nonidentity error with probability $p_j=\sin^2(\theta_j/2)$, shared equally among the three nonidentity Pauli labels. Even an observer given every error label needs only the loss count, and a fresh Bell pair at each call reads the labels exactly. Two binomial distributions therefore determine the optimal error of any adaptive strategy with $n$ calls. For $n\eta^4\to s$ they approach Poisson laws of means $sc_j^2/4$. The limiting error reaches five percent at $s\simeq7.093519$. Uniform sampling of all twelve orientations requires the corresponding physical conjugations. A single native instruction from the 64 addresses gives only eight one-third turns on the left, so equal probabilities for the three error labels require a separate check. [Frame persistence and the number of transport calls](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337846935)

Suppose the hidden physical frame persists for $B$ calls and is then independently reset. The minimum number of forward calls for a fixed error probability is $\Theta(\max\{\eta^{-2},1/(B\eta^4)\})$. Each new block has zero conditional mean axis, block boundaries are known, and the final block may end early. After $m$ coherent traversals, a freshly prepared Bell pair fails to return with probability $\sin^2(m\theta_j/2)$. Choose $m=\min(B,\lfloor\eta^{-2}\rfloor)$. The Bhattacharyya coefficient of the two Bernoulli laws is $\cos(m|\theta_1-\theta_2|/2)$, so repeating complete packets attains the stated order. For the converse, vary the angle continuously from zero in an adaptive block of $k$ calls. Averaging over the hidden axis cancels the first derivative. Even with arbitrary auxiliary memory, the second derivative of the output has trace norm at most $k^2$, since each call has first and second derivatives of diamond norm at most one. Adding these bounds over blocks and bounding the effect of replacing calls individually gives the matching lower bound. At the scale selected by Cayley overlap, the number of calls has order $\max(\gamma^2,\gamma^4/B)$. [Proof and call counts for blockwise physical reorientation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337802088)

### Can one spatial coupling match both mirrors? {#ou-body-holonomy-one-spatial-coupling}

`MODEL / ARGUED` Can all three routes agree in both clock readings and returned rotations for one fixed material while the waist scale changes? Use both mirrors of the one-turn route and the two-turn route in the [actual equal-clock waist family](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time). Write $\eta$ for the waist scale and let the pointer follow the metric connection $\nabla_XY+\tau X\times Y$. Along one geodesic leg, its unit tangent is parallel in the Levi–Civita frame. The added transport is exactly a rotation about that tangent through the negative line integral of the scalar coupling. Use the four legs of the one-turn mirrors and the middle and last legs of the two-turn route as six controls. Give each integral the form $\eta^2|v_i|a_i(\eta)$, where $v_i$ is the limiting leg vector. The two relative rotation logarithms divided by $\eta^2$ have an invertible six-dimensional derivative with respect to the controls at zero scale. The implicit function theorem supplies six smooth functions of scale giving exact equality.

The middle leg starts at the waist point and follows a radial geodesic whose length $l(\eta)$ has positive derivative there. To realize its prescribed integral $s(\eta)$, use the radial density $(s\circ l^{-1})'(r)$ in a narrow cone about that leg. Subtract its contribution to the adjacent last leg from the last leg's target. Each of the other five legs crosses its own angular window, away from the other routes. In that window the observation radius and one angular coordinate recover the route scale and position along the leg. A smooth density supported there can give the required remaining integral for each scale. All six densities are a radial factor times smooth functions of radius and direction, so their sum is locally Lipschitz and smooth away from the waist point. This one fixed coefficient matches both mirrors exactly for every sufficiently small waist scale, hence at the calibration at every sufficiently high positive-ordinate zero. A coefficient differentiable at the waist would have a single affine approximation and would retain the two-mirror obstruction. The antiderivative and the angular windows specify a model of the pointer coupling. [Exact leg integrals, angular coordinates and the regularity threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340753345)

At one prescribed scale $\eta$, how rapidly must the probe coupling vary to match both mirrors in the same frame? Use the [actual equal-clock waist paths](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time) and the metric connection $\nabla^\tau_XY=\nabla_XY+\tau X\times Y$. Let $E_\eta$ be the larger of the two relative rotation angles and let $H_\eta$ bound the covariant Hessian of the scalar $\tau$ on the ball of radius $3\eta$ around the waist point. Assume bounded values and gradients. A single affine jet leaves at least $0.30388\eta^2+o(\eta^2)$ in one mirror. Replacing the field by its affine approximation changes its value by at most $9\eta^2H_\eta/2$ along either route. The change in relative rotation is bounded by the integral of the change in angular generator over two paths of length at most $2\eta$ each. Thus $E_\eta+18\eta^3H_\eta\ge(0.30388-o(1))\eta^2$.

The order is attained. Put six smooth bumps on separate portions of the four legs of the two one-turn paths and the middle and last legs of the two-turn path. Scale each support by $\eta$ and its amplitude by $\eta$. The six leading components of the two relative rotation vectors then form an invertible affine function of the six amplitudes. On a ball around its zero the exact scaled rotations converge uniformly to this affine function. Their mapping degree gives simultaneous exact matching at every sufficiently small prescribed scale with bounded amplitudes. These fields have $H_\eta=O(1/\eta)$. If each material may be prepared for its own geometric zero height $\gamma$, the least Hessian budget has order $\Theta(\gamma)$ for bounded value and gradient, with sufficiently large admissible bounds. [Six spatial controls and the resolution bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341130746)

Two additional calibration triangles retain a signed reading even when all three route rotations agree. At the same waist point, form one small right triangle in an angular tangent plane and one in a meridional plane. Choose positively oriented orthonormal axes $p,q$ in each plane, set $n=p\times q$, and let $A$ be the area of the short geodesic triangle. For its rotation $G$ with near-identity logarithm vector $h$, the measured half-difference is $(q\cdot Gp-p\cdot Gq)/2=(n\cdot h)\sin(|h|)/|h|$. For any scalar coupling continuous at the waist, the ratio of this reading to area tends to $K(P)-\tau(o)^2$. To see why, freeze the coupling at the waist value. The leading effect of its variation is an integral of in-plane tangent vectors. In the registered normal component only higher-order terms survive, and their ratio to area tends to zero for these fixed-shape triangles. The two normalized readings therefore differ by $K_a-K_m=8+6\sqrt2$. This comparison requires each instrument to register its plane normal and handedness. The trace alone reads the magnitude of the rotation and can include a larger in-plane component. [Signed normal measurement, continuity estimate and numerical transport](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341328176)

How close must the mounted normal be when it can tip by an angle $\delta$? Write $[v]_\times=(G-G^T)/2$ and resolve $v=Nn+v_T$ along the true normal and in its plane. A tilted analyzer can mix up to $\sin\delta\,\|v_T\|$ of the in-plane signal into the reading. Let $w(\eta)$ bound the variation of the coupling from its waist value near the triangle. The first-order perturbation accumulates along the three edges, so the in-plane component divided by area is $O(\eta+w(\eta)/\eta)$. For each fixed continuous material, $\delta=O(\eta)$ suffices. For a class with a common Hölder constant and exponent $0<\alpha<1$, the sharp requirement for convergence is $\delta=o(\eta^{1-\alpha})$. For example, in a local in-plane coordinate $y$, a coupling that grows as $(\max(y,0))^\alpha$ has a leading in-plane component of magnitude $\eta^{1+\alpha}/(1+\alpha)$. A tip proportional to the borderline scale leaves a finite bias. With a common Lipschitz bound it suffices that the tip tend to zero. Each instrument also needs raw angular error $o(\eta^2)$ and vanishing relative area error. [Normal mounting tolerances and finite measurement intervals](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342191346)

## The rank-one difference from actual geometry {#ou-body-holonomy-call-scale}

**Proof.** The connection coefficients in actual Riemannian normal coordinates are $O(\eta)$ and each loop has length $O(\eta)$. Integrating along the loop gives $G_j-I=O(\eta^2)$. Orthogonality gives

$$
G_j+G_j^{\mathsf T}-2I=-(G_j-I)^{\mathsf T}(G_j-I)=O(\eta^4).
$$

Thus $\langle w,G_jv\rangle=A_{v,w}(G_j)+O(\eta^4)$. Since $(v\times w)\cdot(w\times G_j^{\mathsf T}w)=-v\cdot G_j^{\mathsf T}w$, G.12's curvature expansion gives the known constant $k=XMY/(2\|L^{-1}d\|)>0$ and

$$
\begin{aligned}
n\cdot(b_2-b_1)&=-\langle w,(G_2-G_1)v\rangle,\\
|n\cdot(b_2-b_1)|&=k\eta^2+o(\eta^2),\qquad
\|b_2-b_1\|=O(\eta^2).
\end{aligned}
$$

This supplies the norm lower bound and the order of $\Delta_T$. The identities $[w]_\times[v]_\times^{\mathsf T}=-vw^{\mathsf T}$ and $-w^{\mathsf T}G_j[w]_\times=b_j^{\mathsf T}$ give $R_{G_j}=\lambda^3vb_j^{\mathsf T}/8$. Write $\Phi_j=\overline\Phi_{T,G_j}$ for the actual two-qubit mean channels and $\mathcal D_4=\mathcal D\otimes\mathcal D$. G.12's uniform formula becomes

$$
\Phi_j=\mathcal D_4+c_T(\mathscr L_{v b_j^{\mathsf T}}\otimes\mathcal D)+\mathcal E_j,
\qquad
\sup_{A,\omega}\|(\mathcal E_j\otimes\operatorname{id}_A)(\omega)\|_1\le Ce_T.
$$

Here $\mathscr L_R(I_2)=0$ and $\mathscr L_R(\sigma(r))=\sigma(Rr)$, and the supremum is over finite-dimensional ancillas and input states. The required condition is therefore $e_T=o(\Delta_T)$.

## An exact common simulator for the actual channels {#ou-body-holonomy-call-simulator}

Set $\mathcal M=(\Phi_1+\Phi_2)/2$ and $\mathcal B=(\Phi_2-\Phi_1)/\Delta_T$. For the four-dimensional input define the normalized Choi matrix $J(\mathcal F)=(\mathcal F\otimes\operatorname{id})(|\Omega_4\rangle\langle\Omega_4|)$, where $|\Omega_4\rangle=\frac12\sum_{r=1}^4|r\rangle|r\rangle$, with output first. Then $J(\mathcal D_4)=I_{16}/16$. The leading difference acts on an arbitrary input operator $Z$ as

$$
(\mathscr L_{v u^{\mathsf T}}\otimes\mathcal D)(Z)
=\frac{\sigma(v)\otimes I_R}{4}
\operatorname{Tr}[(\sigma(u)\otimes I_R)Z].
$$

Apply the uniform remainder bound to the maximally entangled state and use operator norm bounded by trace norm. This gives

$$
\begin{aligned}
J(\mathcal B)&=\frac{(\sigma(v)\otimes I_R)\otimes(\sigma(u)\otimes I_R)^{\mathsf T}}{16}
+O(e_T/\Delta_T),\\
\|J(\mathcal B)\|_{\rm op}&=1/16+o(1),\qquad
J(\mathcal M)=I_{16}/16+o(1).
\end{aligned}
$$

The tensor factors in the first matrix are Hermitian unitaries. For sufficiently small scales define

$$
s_T=\min\left(1,\frac{\lambda_{\min}(J(\mathcal M))}{\|J(\mathcal B)\|_{\rm op}}\right)>0,
\qquad \mathcal Q_\pm=\mathcal M\pm s_T\mathcal B.
$$

It follows that $s_T\to1$ and $J(\mathcal Q_\pm)\ge0$. The map $\mathcal M$ is trace preserving and $\mathcal B$ has zero output trace, so both $\mathcal Q_\pm$ are completely positive trace-preserving channels. Put $q_T=\Delta_T/(2s_T)<1$, $h_1=-1$, $h_2=1$. The following identities are exact,

$$
\Phi_j=\frac{1+h_jq_T}{2}\mathcal Q_+
+\frac{1-h_jq_T}{2}\mathcal Q_-.
$$

Substitute this simulation into each call of any policy. Conditional on the $n$ independent signs, all later quantum operations, measurement records and the final state are produced by the same channel independent of $j$. Pad a stopped policy with unused signs. Trace-distance contraction and binary discrimination give

$$
p_n\le\frac12\left[1+\operatorname{TV}\left(\operatorname{Bin}\left(n,\frac{1-q_T}{2}\right),
\operatorname{Bin}\left(n,\frac{1+q_T}{2}\right)\right)\right].
$$

Conditional on the positive-sign count, the sequence is uniform under both alternatives, giving the binomial expression. This bound is exact for every finite $(T,\eta,n)$ satisfying the displayed positivity conditions, with no requirement that $ne_T\to0$ at any budget $n$. The finite-sample conclusion is an upper bound. Recovering the simulator sign from one actual call would require an additional seizing property. Common simulation and adaptive data processing use the environment-parametrized channel method of [Wilde, Berta, Hirche and Kaur, §VII.2, equations (239)–(249) and Figure 4](https://arxiv.org/html/1808.01498#S7.SS2).

## Calibrated readout and the normal limit {#ou-body-holonomy-call-power}

On every call prepare $(I_2+\sigma(u))/2$ on the left and any fixed state on the right, then measure $\sigma(v)\otimes I_R$. The actual independent output signs have means

$$
m_j=c_T b_j\cdot u+O(e_T)\to0,\qquad
m_2-m_1=\Delta_T+O(e_T)=\Delta_T(1+o(1)).
$$

The optimal count test for binomial parameters $(1+m_j)/2$ therefore gives a lower bound on $p_n$. Calibrated $b_j$ predict the midpoint $c_T(b_1+b_2)\cdot u/2$ to error $O(e_T)=o(\Delta_T)$. Using that midpoint as the sample-mean threshold attains the limits below.

To handle both bounds, consider a general pair of sign laws with means $m\pm d/2$, where $m\to0$, $d\to0$ and $d>0$. For one sign $b\in\{-1,1\}$ the log likelihood ratio is

$$
\log\frac{1+(m+d/2)b}{1+(m-d/2)b}
=\frac{d(b-m)}{1-m^2}+O(d^3).
$$

The remainder is uniform for $|m|\le1/2$ and sufficiently small $d$. If $nd^2\to\tau\in(0,\infty)$, then $nd^3\to0$. The central limit theorem for independent bounded signs gives limits $N(-\tau/2,\tau)$ and $N(\tau/2,\tau)$ for the total log likelihood ratio. Both conditional errors at threshold zero tend to $1-\Phi_{\rm N}(\sqrt\tau/2)$. The same argument gives this limit for the midpoint threshold, since an $o(d)$ midpoint error vanishes after standardization. This applies [Chapter 15's Bernoulli proof for repeated ordinary calls](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) with a moving midpoint.

If $nd^2\to0$, the single-sign $\chi^2$ divergence is $d^2/[1-(m-d/2)^2]$, and the product divergence is $(1+\chi^2)^n-1\to0$. Hence optimal success tends to $1/2$, including bounded $n$. The simulator signs have mean gap $2q_T=\Delta_T/s_T\sim\Delta_T$, and the actual readout has mean gap $\Delta_T(1+o(1))$. The two binomial bounds give the zero and finite positive $n\Delta_T^2$ limits.

If $n\Delta_T^2\to\infty$, fix any $A>0$ and use only the first $\lfloor A/\Delta_T^2\rfloor$ actual readouts. Their success tends to $\Phi_{\rm N}(\sqrt A/2)$. Let $A\to\infty$ to obtain success tending to one. Finally put $C_\delta=4[\Phi_{\rm N}^{-1}(1-\delta)]^2$ and apply the finite positive limit at budgets $\lfloor(C_\delta\pm\varepsilon)/\Delta_T^2\rfloor$, where $0<\varepsilon<C_\delta$. The smaller budget cannot reach the target, and fixed readout reaches it at the larger budget. Monotonicity of optimal success in the budget and $\varepsilon\downarrow0$ give the stated minimum-budget asymptotic.

For $\delta\ge1/2$, zero calls suffice. For $\delta=0$, at every finite scale where the simulator exists with $q_T<1$, every finite sign sequence has positive probability under both alternatives. Their total variation is strictly below one, so no finite budget suffices. The normal curve and constant describe the joint asymptotic limit. The two binomial bounds give finite-sample guarantees.

## The fixed geometric analyzer attains the same order {#ou-body-holonomy-call-fixed-axis}

Use the known input axis $n=v\times w$ and keep the output measurement along $v$. Put $g_T=c_Tk\eta^2=\Theta(\Delta_T)$. The transverse projection proved above and the one-join estimate $A_{v,w}(G_1)=o(\eta^2)$ give actual means

$$
\mu_1=-c_T\langle w,G_1v\rangle+O(e_T)=o(g_T),\qquad
|\mu_2|=g_T+o(g_T).
$$

Choose the two-join route when the absolute sample mean exceeds $g_T/2$, and the one-join route otherwise. At sufficiently small scales $|\mu_1|\le g_T/4$ and $|\mu_2|\ge3g_T/4$. Hoeffding's sign bound makes either conditional error at most $2\exp(-ng_T^2/32)$, so $O(\Delta_T^{-2})$ calls suffice for fixed $\delta>0$. The common simulator gives the universal $\Omega(\Delta_T^{-2})$ lower bound. This test uses the known geometric magnitude without calibrating the pair's midpoint or $u$.

The step specific to this readout is the Choi-positive exact common simulator for G.12's actual equal-time channels, which yields the adaptive converse under the population separation condition. Environment-parametrized simulation, the Bernoulli normal limit and Chapter 15's budget bracketing supply the established methods. With zero counting giving $a_T\asymp1/\log T$, the call order is $(\log T)^6\eta^{-4}$. The ideal schedule above supplies a time per composite; the call theorem does not assign physical costs to calibration, private label generation or adaptive processing.

## One total phase flag gives an exact finite-height cubic readout {#ou-body-holonomy-finite-phase-parity}

**MODEL / ARGUED** Adding one disclosed total parity sign to the same forward experiment selects the cubic term exactly at fixed feasible cutoff $T$, removing the additive Landau readout remainder. The controller keeps the zeros, offsets, native labels, phase toggles and individual slot signs private. We specify this separate observation interface and prove its calibration domain, operator identity and fresh-call converse. The preceding fixed-phase interface without a flag retains its original meaning and budget conditions.

**Finite calibration and a bounded randomized sign.** Retain $N(T)>0$, $a_T$ and the six-prime order. Each slot first draws a zero and six independent offsets as in G.12, with all base draws independent across the three slots. Set the base left phases to $0$ and the right phases to $\pi/2$, and write $b_p$ for the six base signs. The finite catalogue gives the exact left marginals

$$
m_p(T)=\mathbb E_T b_p
=\frac{2}{\pi N(T)}\sum_{0<\gamma\le T}
\cos(\gamma\log p),\qquad p\in\mathcal P_L,
$$

where the sum counts analytic multiplicity. Independently draw six fair toggles $\varepsilon_p\in\{\pm1\}$, adding $\pi$ to a phase when $\varepsilon_p=-1$. The implemented gate signs are $s_p=\varepsilon_pb_p$; cosine ties still have probability zero. For a target left vector $c$, set

$$
\theta_p=\frac{a_Tc_p}{m_p(T)},\qquad
h_c(\varepsilon)=\sum_{p\in\mathcal P_L}\theta_p\varepsilon_p,
\qquad
\Pr(F_\tau=f\mid\text{all base draws},\varepsilon)
=\frac{1+fh_c(\varepsilon)}2 .
$$

Implement the last draw with a private uniform random number independent of all base draws and toggles, using independent random numbers across slots. Here $F_\tau$ is slot $\tau$'s private sign. This linear selector is feasible if and only if

$$
c_p=0\ \text{if }m_p(T)=0,\qquad
\sum_{p:m_p(T)\ne0}\frac{a_T|c_p|}{|m_p(T)|}\le1.
\tag{FP1}
$$

At a zero coordinate set $\theta_p=0$ without division. Indeed, $\max_\varepsilon|h_c(\varepsilon)|=\sum_p|\theta_p|$, so (FP1) puts every conditional probability in $[0,1]$, including its equality boundary. For the zero target use an independent fair sign. This weighted $\ell^1$ domain is exact for the stated selector; G.12's coordinatewise box constraint alone does not imply (FP1).

**Exact selection of one or several singleton characters.** For a subset $A$ of the six coordinates, Walsh orthogonality of the toggles gives

$$
\mathbb E_\varepsilon\!\left[
h_c(\varepsilon)\prod_{p\in A}\varepsilon_p\right]
=
\begin{cases}
\theta_p,&A=\{p\},\ p\in\mathcal P_L,\\
0,&\text{otherwise}.
\end{cases}
$$

Alternatively fix all base draws: a specified $s$ arises only from $\varepsilon_p=s_pb_p$. Integrating the private random number and the base draws therefore gives the exact joint law of the complete bilateral label and slot sign,

$$
\Pr(s,F_\tau=f)=2^{-7}\left(1+f a_T
\sum_{p\in\mathcal P_L}c_ps_p\right).
\tag{FP2}
$$

This step requires no independence among the six base signs in one slot and retains their shared zero. It holds with one nonzero selected coordinate or several. In particular $F_\tau$ is fair, and ignoring it leaves all six gate signs uniform. Retain the bilateral action $U(u_s)\otimes\overline{U(u_t)}$ and $\sigma_a=iU(e_a)$, where $s,t$ are the left and right sign triples, and put $\mathcal D(A)=\operatorname{Tr}(A)I_2/2$. The uniform average is $\mathcal D_4=\mathcal D\otimes\mathcal D$, and the sign-weighted average is $a_T\mathcal K_c\otimes\mathcal D$, where $\mathcal K_c(I_2)=0$ and $\mathcal K_c(\sigma(r))=\sigma(c\times r)/2$. The right conjugation convention is unchanged.

For the middle slot first generate $(Y,F_Y)$ with target $y$, then add $\pi$ to all six implemented phases to realize $Y^{-1}$. Since $u_{-s}=\bar u_s$, this realizes the [exact inverse middle law](#ou-body-holonomy-native-timing) on the same draw. Relative to the inverse label $s'=-s$, the linear term in (FP2) becomes $-f a_Ty\cdot s'_L$; $F_Y$ is still defined using the toggles before inversion. Thus its sign-weighted mean is $a_T\mathcal K_y^\dagger\otimes\mathcal D$, with Bloch block $[y]_\times^{\mathsf T}/2=-[y]_\times/2$, without another sign change of $F_Y$. The three right phases must also be inverted.

**The complete operator identity conditioned only on total parity.** Let the slot targets $x,y,z$ each satisfy (FP1), and retain the order $Z,S,Y^{-1},X$. Disclose only
$F=F_XF_YF_Z$. Independence makes the unweighted composite mean $\mathcal D_4$ and the $F$-weighted mean the ordered composition of the three sign-weighted slot means. Using $\mathcal C_S\mathcal D=\mathcal D$ gives the exact flagged channel on every input operator $A$,

$$
\begin{aligned}
\Theta_G(A)&=\frac12\sum_{f=\pm1}|f\rangle\langle f|\otimes
\left[\mathcal D_4(A)+f a_T^3
(\mathscr L_{R_G}\otimes\mathcal D)(A)\right],\\
R_G&=\frac{[x]_\times[y]_\times^{\mathsf T}G[z]_\times}{8},
\qquad \mathscr L_R(I_2)=0,\quad
\mathscr L_R(\sigma(r))=\sigma(Rr).
\end{aligned}
\tag{FP3}
$$

Since $\mathbf1_{\{F=f\}}=(1+fF)/2$, each block has trace $\operatorname{Tr}(A)/2$. Thus $F$ is fair for every input, and the bracket is the channel conditional on $F=f$. The identity also tensors with any ancillary system. It has no additive remainder and takes no limit in $T$; discarding $F$ leaves exactly $\mathcal D_4$. Correlation between the total sign and the readout carries the signal, while individual slot signs and all toggles remain private.

The frozen classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line input for the actual zeros; the [fixed-frequency Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) then gives
$m_p(T)=a_T\ell_p+O(e_T)$. Hence all three left calibration coordinates are nonzero at sufficiently high cutoff, with $|m_p(T)|\asymp a_T\asymp1/\log T$. For example, fixing $0<\lambda<\min_{p\in\mathcal P_L}|\ell_p|/\sqrt3$ makes $c=\lambda q$ feasible for every unit direction $q$ at sufficiently high $T$, since $\sum_p|q_p|\le\sqrt3$. A particular finite $T$ still requires calibration by (FP1), using the actual $m_p(T)$ rather than its asymptotic main term. Arithmetic estimates provide nonvanishing and scale; the cancellations in (FP2)–(FP3) are finite probability algebra. Chapter 15's [shared-ordinate obstruction across three slots](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) and [Walsh compression of native addresses](appendix-a-native-frame-return-tests.md#ou-native-prime-walsh-compression) change slot dependence or record address characters, respectively. Here the base slots remain independent; the addition is exact selection by controlled phases with only one recorded total sign.

### Three local path marks drive the three-slot readout {#ou-body-holonomy-path-fed-parity}

`ARGUED / MODEL` Feeding the third-order integral in (PO6) into the slot coefficients of (FP3) recovers the earliest separating fixed-spatial-form degree on the equal-clock, equal-full-spin-return pair $ABBA/BAAB$. Use a commonly calibrated private local sensor and a two-qubit spin register stationary at $P$. The sensor stores three chronological marks along the path. After return they set $Z,Y^{-1},X$ in order, with only total parity and the final quantum output disclosed.

**Common sampling and the ordered moment.** Choose $\alpha,\beta$ in (PO4) as $J$-mirrored forms, nonnegative along their respective paths. For any positive word $W$ of length $m$, put $a_W(t)=\alpha(\dot\gamma_W(t))$ and $b_W(t)=\beta(\dot\gamma_W(t))$. The common block schedule makes $a_W+b_W$ the same function for every word, with integral $m$. Draw three independent times from the common density $\rho(t)=(a_W(t)+b_W(t))/m$ and sort them as $t_1<t_2<t_3$. The density is continuous, so ties have probability zero. Mark $A$ where $a_W>0$ and $B$ where $b_W>0$, assigning zero-density points arbitrarily. For the ordered marks $L_1,L_2,L_3$, set $r_1=\mathbf1_{L_1=A}$, $r_2=\mathbf1_{L_2=B}$ and $r_3=\mathbf1_{L_3=A}$. Then

$$
q_W=\mathbb E(r_1r_2r_3)
=\frac{6}{m^3}I_{\alpha\beta\alpha}(\gamma_W),
\qquad q_{ABBA}=\frac3{16},\quad q_{BAAB}=0.
\tag{PF1}
$$

The sorted density is $6\prod_i\rho(t_i)$. Multiplication by the three mark indicators replaces its numerator by $a_W(t_1)b_W(t_2)a_W(t_3)$, proving (PF1) from (PO4). In $ABBA$ the first and last $A$ contribute $1$ each and the middle two $B$ blocks contribute $2$, giving the value $2$ in (PO6). Both paths use the same sensor, normalization, time density and starting event.

**Conditional slots and the complete channel.** Fix a left prime $p$ and its registered axis $e$, and write $\mu=m_p(T)$, using the same finite base law and calibration for both paths. In slot $i$ set

$$
\Pr(F_i=f\mid\varepsilon,L_1,L_2,L_3)
=\frac{1+f\operatorname{sgn}(\mu)r_i\varepsilon_p}{2},
\qquad \operatorname{sgn}(0)=0.
\tag{PF2}
$$

This is the singleton target $c_i=|\mu|r_i e/a_T$ in (FP1). When $\mu\ne0,r_i=1$, it lies exactly on the feasibility boundary, with conditional probabilities $0$ or $1$. Use a private fair sign when $r_i=0$ or $\mu=0$. Draw the base zero, offsets, toggles and auxiliary randomness independently across slots and independently of the route, times and input. Conditional on the marks, this gives the independent slot laws of (FP3). Define $F_2$ before inverting all six middle phases. The register has identity evolution during the route and executes the three native slots after return, each for the common positive duration $\delta_{\rm nat}$.

By (FP2), each sign-weighted slot has Bloch block $|\mu|r_i[e]_\times/2$, transposed in the middle slot. Since $[e]_\times[e]_\times^{\mathsf T}[e]_\times=[e]_\times$, the channel conditional on the marks and total parity $F=F_1F_2F_3=f$ is

$$
\mathcal C_{r,f}(A)=\mathcal D_4(A)
+f\frac{|\mu|^3r_1r_2r_3}{8}
(\mathscr L_{[e]_\times}\otimes\mathcal D)(A).
\tag{PF3}
$$

Apply slot independence conditional on the marks and then average (PF1). The complete output on arbitrary inputs and ancillary systems is

$$
\begin{aligned}
\Upsilon_W(A)&=\frac12\sum_{f=\pm1}|f\rangle\langle f|\otimes
\left[\mathcal D_4(A)+f d_W
(\mathscr L_{[e]_\times}\otimes\mathcal D)(A)\right],\\
d_W&=\frac{|\mu|^3q_W}{8}
=\frac{3|\mu|^3}{4m^3}I_{\alpha\beta\alpha}(\gamma_W),\\
d_{ABBA}&=d=\frac{3|m_p(T)|^3}{128},\qquad d_{BAAB}=0.
\end{aligned}
\tag{PF4}
$$

Total parity is fair for every input, and discarding it gives $\mathcal D_4$. The joint law of the three times is independent of the path. The returns and complete clock profiles agree separately by (PO1)–(PO3), and (FP2) also makes native labels uniform conditional on the marks. The register's total proper and reference times are both $t_{\rm p}+mD+3\delta_{\rm nat}+t_{\rm r}$, and the carrier's proper time is $t_{\rm p}+\int_0^{mD}\sqrt{1-v(t)^2/c^2}\,dt+3\delta_{\rm nat}+t_{\rm r}$. These times are independent of marks and native labels. The model places private sensing, buffering and setting within this common schedule, and supplies the observer with total parity and the final output. Equal predetermined call counts preserve equal total times.

**An exactly accessible ternary experiment.** Choose unit axes $a,b$ with $e\times a=b$, and let the known channel $Q$ rotate Bloch vectors through $\pi/2$ about $e$. On the left register the $f=+1$ conditional channel is $Q\circ\Psi_d$, where $\Psi_d$ has Bloch matrix $\operatorname{diag}(d,d,0)$ in $(a,b,e)$. This is the Pauli mixture with probabilities $1/4+d/2,1/4-d/2,1/4,1/4$ for $I,\sigma(e),\sigma(a),\sigma(b)$, respectively. For $f=-1$ add output conjugation by $\sigma(e)$. Thus drawing a sign from the distribution (PF5)

$$
P_d(+)=\frac14+\frac d2,\qquad
P_d(-)=\frac14-\frac d2,\qquad P_d(0)=\frac12
$$

exactly simulates (PF4) by path-independent processing. The signs $+,-$ select the first two Pauli operations, and $0$ selects fairly between the other two. Generate a fair flag, apply its conjugation and then $Q$, and depolarize the right subsystem. Here $0\le d\le3/(16\pi^3)<1/2$, since $|m_p(T)|\le2/\pi$, so every probability is valid. Conversely, prepare a Bell state of the left register and an auxiliary qubit on each call, undo the flag conjugation and $Q$, measure in the Bell basis, and merge the two outcomes for $\sigma(a),\sigma(b)$ into $0$. This extracts (PF5) exactly. The right register may start in $I_2/2$. This preparation and readout make the ternary variable accessible.

**Optimal risk at every finite call count.** Redraw the three times and all arithmetic randomness independently on every call, retaining the same unknown path. The simulator turns any policy with at most $n$ calls, arbitrary ancillas, entanglement, adaptation and stopping into common processing of $P_d^{\otimes n}$ or $P_0^{\otimes n}$. Pad a stopped policy with unused samples. The Bell experiment extracts every ternary sample, attaining the data-processing bound. The optimal equal-prior average error is exactly

$$
\begin{aligned}
R_n^*&=\frac{1-\operatorname{TV}(P_d^{\otimes n},P_0^{\otimes n})}{2}\\
&=\frac12\sum_{k_++k_-+k_0=n}
\frac{n!}{k_+!k_-!k_0!}\,4^{-(k_++k_-)}2^{-k_0}
\min\{1,(1+2d)^{k_+}(1-2d)^{k_-}\}.
\end{aligned}
\tag{PF6}
$$

In particular, $R_0^*=1/2$ and $R_1^*=1/2-d/4$. Scoring the ternary variable as $+1,-1,0$ gives means $d,0$. A sample-mean threshold at $d/2$ and Hoeffding give $R_n\le\exp(-nd^2/8)$. Also $\chi^2(P_d\Vert P_0)=2d^2$, so $\operatorname{TV}\le\tfrac12\sqrt{(1+2d^2)^n-1}$. For fixed $0<\delta<1/2$, this requires $n\ge\log(1+4(1-2\delta)^2)/\log(1+2d^2)$, and the Hoeffding bound gives the sufficient budget $n\ge8\log(1/\delta)/d^2$. Thus the required budget is $\Theta(d^{-2})$ as $d\downarrow0$. At $d=0$ every budget has risk $1/2$. At $d>0$ the two laws have common support at every finite budget, and their optimal error tends to zero with the call count. For $\delta\ge1/2$, zero calls suffice.

**A finite arithmetic origin and the cutoff scale.** The [positive-ordinate certificate](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) gives the first two simple zeros and exhausts the positive zeros below $285$, hence $N(15)=1$. Using the [first-zero interval](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) $14.134725139<\gamma_1<14.134725145$ and $p=2$ gives $m_2(15)=(2/\pi)\cos(\gamma_1\log2)\approx-0.59292196$ and $d\approx0.00488544$, rounded to the displayed digits. Frozen classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line input. The [fixed-frequency Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) and [zero counting and normalization](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) give $m_p(T)=a_T\ell_p+O(e_T)$, where $\ell_p=-2\log p/(\pi\sqrt p)\ne0$, $e_T=o(a_T)$ and $a_T\sim1/\log T$. For a fixed prime and path pair, $d\sim3|\ell_p|^3a_T^3/128$, giving call order $(\log T)^6$ at fixed target error. A coordinate with $m_p(T)=0$ gives the baseline channel.

This deduction composes the explicit ordered moment of the [path-order result](https://github.com/the-omega-institute/trureturing-books/pull/5786) with the [three-slot flagged identity](https://github.com/the-omega-institute/trureturing-books/pull/5674). The [seven-mean terminal tomography](https://github.com/the-omega-institute/trureturing-books/pull/5756) reads the shared terminal rotation. The present slot coefficients receive local path marks. Exact simulation and extraction use the environment-parametrized channel method of Wilde, Berta, Hirche and Kaur, *Amortized Channel Divergence for Asymptotic Quantum Channel Discrimination*, [Section VII.2, equations (239)–(249)](https://arxiv.org/html/1808.01498#S7.SS2), [DOI 10.1007/s11005-020-01297-7](https://doi.org/10.1007/s11005-020-01297-7). The TFT working manuscript [*Ordered Rotor Attention on Lifted Affine Triples*, Sections 3–4](https://github.com/the-omega-institute/ternion-field-transformer/blob/abf01150ec56e2dd57547e9f79a4cd697df868dc/paper/main.tex#L103) studies ordered rotor updates in supervised learning. The quantum register, private sensor, storage and common schedule here are explicit `MODEL` assumptions, with (PF1)–(PF6) giving their mathematical consequences. [Common research question](https://github.com/the-omega-institute/trureturing-books/issues/3967)

### One registered identity reference calibrates all nine entries {#ou-body-holonomy-single-reference}

**MODEL / ARGUED** All entries of the registered rotation $G$ can be read without supplying the controller with the three exact singleton means. Each slot uses one left coordinate's private phase toggle as its slot sign. Choosing three distinct coordinates across the slots makes every setting share one unknown product. A separate experiment with a known registered identity action cancels that product at the population level. The finite-sample guarantee below accounts for estimating both means.

**A controller without unknown parameters.** Write $(p_1,p_2,p_3)=(2,3,5)$, $m_a=m_{p_a}(T)$, and let $e_1,e_2,e_3$ be G.12's registered left axes. Retain the base phases and sampling law above. In a slot selecting coordinate $a$, set $F_\tau=\varepsilon_{p_a}$ directly. Then

$$
\Pr(s,F_\tau=f)=2^{-7}(1+f m_a s_{p_a}).
$$

This is the same toggle integration as (FP2): conditional on the base signs, $F_\tau=s_{p_a}b_{p_a}$, and averaging leaves just $m_a$. The rule remains defined at $m_a=0$. More generally, a supplied $|t|\le1$ allows $\Pr(F_\tau=f\mid\varepsilon)=(1+ft\varepsilon_{p_a})/2$, giving coefficient $tm_a$. Here $t=1$, including the valid probability boundary. The controller needs just coordinates, toggles and these bounded probabilities. The middle slot still inverts all six phases after defining $F_Y$. All base draws, toggles, native labels and individual slot signs stay private; only $F_XF_YF_Z$ is disclosed.

Let $X,Y,Z$ select distinct coordinates $a,b,c$, respectively. Independence and the three weighted slot means in (FP3) give the signal Bloch block

$$
\kappa_T[e_a]_\times[e_b]_\times^{\mathsf T}G[e_c]_\times,
\qquad \kappa_T=\frac{m_1m_2m_3}{8}.
\tag{FR1}
$$

The singleton vectors here describe the actual means; they are not programming inputs. The three slots, reference group, all probe settings and repeated calls must use the same base zero distribution, cutoff, offset law and base phases, with fresh independent draws across slots and calls. Matching cutoffs alone does not ensure matching distributions. The six base signs within a slot may still share their zero. This common law makes the product invariant under coordinate permutations between slots.

**Nine valid settings and one reference.** To read $G_{ad}=e_a^{\mathsf T}Ge_d$, choose $c\ne a,d$ and let $b$ be the remaining coordinate; when $a=d$, choose either $c\ne a$. Put $r=e_d\times e_c$, prepare left state $(I_2+\sigma(r))/2$ and right state $I_2/2$, and measure $\sigma(-e_b)\otimes I_2$, with outcome $B\in\{\pm1\}$. The table supplies fixed choices for every entry. Its slot column lists $X,Y,Z$; execution remains $Z,S,Y^{-1},X$.

| Entry | Slot coordinates $(a,b,c)$ | Left probe $r$ | Analyzer axis |
| :--- | :--- | :--- | :--- |
| $G_{11}$ | $(1,3,2)$ | $e_3$ | $-e_3$ |
| $G_{12}$ | $(1,2,3)$ | $e_1$ | $-e_2$ |
| $G_{13}$ | $(1,3,2)$ | $-e_1$ | $-e_3$ |
| $G_{21}$ | $(2,1,3)$ | $-e_2$ | $-e_1$ |
| $G_{22}$ | $(2,1,3)$ | $e_1$ | $-e_1$ |
| $G_{23}$ | $(2,3,1)$ | $e_2$ | $-e_3$ |
| $G_{31}$ | $(3,1,2)$ | $e_3$ | $-e_1$ |
| $G_{32}$ | $(3,2,1)$ | $-e_3$ | $-e_2$ |
| $G_{33}$ | $(3,2,1)$ | $e_2$ | $-e_2$ |

Since $[e_a]_\times[e_b]_\times^{\mathsf T}=-e_be_a^{\mathsf T}$ and $e_c\times(e_d\times e_c)=e_d$, the parity score has exact mean

$$
\mu_{ad}(G)=\mathbb E(FB)=\kappa_TG_{ad}.
$$

The additional trusted operation replaces $S$ by a known identity action $S_0=I$ in the same registered coordinates. This is the native Hurwitz pair $(1,1)$, realized by $H_{1,1}=0$ in the earlier [native control prescription](#ou-body-holonomy-native-timing). Run this reference with the table's $G_{11}$ setting, giving $\mu_0=\kappa_T$. Thus a target group and the reference group under the matched law give

$$
G_{ad}=\frac{\mu_{ad}(G)}{\mu_0}\qquad(\mu_0\ne0).
\tag{FR2}
$$

The same reference setting serves all nine groups. Its registered action, the probe directions and the analyzer axes are known. The reference is a separate calibration experiment; target groups retain one forward transport and the existing equal-time route prescription. Preparation, native slots and readout obey the common setting-duration assumptions above. The reference may run at rest at the starting point; it need not share the route trials' proper time.

If any $m_a=0$, all nine settings and the reference in (FR1) reduce to $\mathcal D_4$ with a fair independent flag and cannot identify $G$. Unknown gain changes between settings or slots also fall outside (FR2). For sufficiently high actual zero cutoffs, the RH and Landau inputs above give $m_a=a_T\ell_{p_a}+O(e_T)$, where every $\ell_{p_a}\ne0$ and $e_T=o(a_T)$. Hence $|\kappa_T|\asymp a_T^3\asymp(\log T)^{-3}$. This establishes nonvanishing and the sample scale; a particular finite cutoff still needs the denominator check below.

**A confidence guarantee using the measured reference.** Fix $n\ge1$ and $0<\delta<1$ before sampling. Use exactly $n$ independent fresh calls in each of the reference and nine target groups, totaling $10n$. Denote the ten sample means of $FB$ by $\widehat\mu_0,\widehat\mu_{ad}$ and put

$$
r_n=\sqrt{\frac{2\log(20/\delta)}n},\qquad
L=|\widehat\mu_0|-r_n.
$$

For each group of $\{\pm1\}$ scores, Hoeffding's inequality bounds a deviation exceeding $r_n$ by $2e^{-nr_n^2/2}$. A union bound over ten groups gives failure probability at most $\delta$. Thus with probability at least $1-\delta$, all ten deviations are at most $r_n$. On this event, whenever $L>0$, we have $|\kappa_T|\ge L$, and entrywise clipping to $[-1,1]$ gives

$$
\widehat G_{ad}=\operatorname{clip}_{[-1,1]}
\frac{\widehat\mu_{ad}}{\widehat\mu_0},\qquad
\max_{a,d}|\widehat G_{ad}-G_{ad}|
\le\frac{2r_n}{|\widehat\mu_0|}\le\frac{2r_n}{L}.
\tag{FR3}
$$

Indeed, the numerator $\widehat\mu_{ad}-G_{ad}\widehat\mu_0$ has absolute value at most $r_n+|G_{ad}|r_n\le2r_n$, and clipping cannot increase its distance from the true entry. If $L\le0$, this guarantee supplies no ratio precision. Its probability statement uses a predetermined sample count. For $0<\epsilon\le1$, the sufficient condition

$$
n\ge\frac{32}{|\kappa_T|^2\epsilon^2}\log\frac{20}{\delta}
$$

ensures $L\ge|\kappa_T|/2$ and error at most $\epsilon$ in (FR3) on the same event. This is a sufficient constant. Each group therefore has scale $O((\log T)^6\epsilon^{-2}\log(1/\delta))$: cancellation in the population ratio retains an inverse-square gain cost in sampling.

**Drift, geometric separation and calibration scope.** Suppose the reference's true gain is $\kappa_0\ne0$ and target gains satisfy a supplied absolute bound $|\kappa_{ad}-\kappa_0|\le d$. The same proof replaces the numerator bound in (FR3) by $2r_n+d$. The population ratio has systematic error at most $d/|\kappa_0|$. Without matching or a bound, the reference cannot eliminate unknown drift. The earlier [signed readings and carrier calibration in a finite zero window](appendix-a.md#sec-ou-appa-finite-sine-mask) already exhibits common preparation, a signed reference and carrier mismatch. Here that calibration principle is applied to G.12's actual flagged transport; it does not infer an unspecified spectrum from the reference. [Earlier calibration example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278372190)

For the actual pair $G_1,G_2$, a common nonzero gain preserves each linear contrast: $\mu_{ad}(G_2)-\mu_{ad}(G_1)=\kappa_T(G_2-G_1)_{ad}$. Put $n_0=v\times w$. The preceding geometry gives $|n_0\cdot(b_2-b_1)|=|w^{\mathsf T}(G_2-G_1)v|=k\eta^2+o(\eta^2)$. To estimate all eighteen entries with a shared reference, retain $n$ calls per group, replace $20$ by $38$ in $r_n$, and use $19n$ calls in total. Entrywise error $E$ bounds the paired contrast error by $6E$ for any unit $v,w$, since each matrix error has operator norm at most $3E$. A sufficiently small $E=O(\eta^2)$ resolves the geometric gap with sufficient per-group budget $O(|\kappa_T|^{-2}\eta^{-4}\log(1/\delta))$; recovering its leading coefficient requires $E=o(\eta^2)$. The drift error $d/|\kappa_0|$ must likewise be at most a sufficiently small constant times $\eta^2$; preserving the leading coefficient requires $o(\eta^2)$. This guarantee does not inherit the optimal constant below for supplied pair calibration.

The reference supplies an independent measurement of the gain, not the three separate $m_a$. Compared with supplying their exact values, it adds reference samples and denominator uncertainty. In the exact all-entry population model $M=\kappa_TG$ with $G\in SO(3)$, the determinant promise already gives $\det M=\kappa_T^3$ and the signed gain $\kappa_T=\sqrt[3]{\det M}$. The identity reference provides independent calibration rather than first establishing identifiability in that complete population model. These are written deductions within the specified interface.

### Four fixed scalars recover the rotation and signed gain {#ou-body-holonomy-four-scalar-inverse}

**MODEL / ARGUED** Full rotation recovery near the identity can dispense with the separate identity reference. Retain the four fixed settings $G_{11},G_{21},G_{31},G_{32}$ in the table above, with one population mean per setting. The common base law, independent slots and fresh calls, and definition of the middle sign before inversion of all six phases remain required. Write

$$
y=(a,b,c,d)=\kappa(G_{11},G_{21},G_{31},G_{32}),\qquad
\kappa=\kappa_T=m_1m_2m_3/8\ne0,
\qquad \mathcal U=\{G\in SO(3):G_{11}>0,\ G_{33}>0\}.
\tag{FS1}
$$

This is a local inverse for [#5709's common-gain settings](https://github.com/the-omega-institute/trureturing-books/pull/5709): the unit length of the first column determines the gain magnitude, and the two positive signs select the gain sign and remaining rotation branch. The data estimate the gain; the controller neither receives its value nor recovers the three $m_a$ separately.

**Exact image and recovery in both directions.** First treat the nonzero gain as an independent parameter in any specified set $K\subset\mathbb R\setminus\{0\}$. The map (FS1) is a bijection from $\mathcal U\times K$ onto exactly

$$
\mathcal Y_K=\{(a,b,c,d):a\ne0,\ d^2<a^2+b^2,
\ \operatorname{sgn}(a)\sqrt{a^2+b^2+c^2}\in K\}.
$$

The physical mean model requires $|\kappa|\le1/8$; a fixed base law further restricts $K$ to the singleton $\{\kappa_T\}$. The larger algebraic image does not assert that every gain is realized by an actual finite zero catalogue. For any $y$ in the image, define

$$
\begin{aligned}
h&=\sqrt{a^2+b^2+c^2},&\quad \kappa&=\operatorname{sgn}(a)h,\\
u&=(u_1,u_2,u_3)=(a,b,c)/\kappa,& t&=d/\kappa,\\
D&=1-u_3^2,& q&=\sqrt{1-u_3^2-t^2}>0,\\
v&=\left(\frac{-u_1u_3t-u_2q}{D},
\frac{-u_2u_3t+u_1q}{D},t\right),& G&=(u,\ v,\ u\times v).
\end{aligned}
\tag{FS2}
$$

The three vectors in the final parentheses are matrix columns. The inequality $d^2<a^2+b^2$ gives $q>0$ and $D>0$, while $u_1=|a|/h>0$. Substitution gives $u\cdot v=0$, $\|u\|=\|v\|=1$, and $(u\times v)_3=q$, so the recovered $G\in\mathcal U$ reproduces all four means $y$. Conversely, the first column of any $G\in\mathcal U$ gives $h=|\kappa|$, and the sign of $a$ gives the signed gain. Its second column $v$ satisfies $v_3=t$, $u\cdot v=0$ and $u_1v_2-u_2v_1=G_{33}>0$; orthonormality also gives $G_{33}^2=1-u_3^2-t^2$. These two linear equations uniquely give (FS2), and orientation fixes the third column. This proves both directions with the square-root sign specified. All formulas are smooth on the stated open domain.

The two positive signs supply branch information. With $H_1=\operatorname{diag}(-1,-1,1)$, the pairs $(G,\kappa)$ and $(GH_1,-\kappa)$ give the same four means but opposite $G_{11}$. The other rotation branch is obtained by replacing $q$ by $-q$ in (FS2): it preserves the first column and $v_3$, and has $G_{33}<0$. At $q=0$ the branches meet and inverse derivatives can diverge. At $\kappa=0$ all means vanish and the rotation cannot be recovered.

**A confidence certificate from the measured first-column norm.** Fix $n\ge1$ and $0<\delta<1$ before sampling. Use $n$ independent fresh calls in each of the four groups, totaling $4n$; every score is still $FB\in\{\pm1\}$. Let $\widehat y$ be the four sample means and set

$$
r=\sqrt{\frac{2\log(8/\delta)}n},\qquad
\widehat h=\sqrt{\widehat a^2+\widehat b^2+\widehat c^2},\qquad
L=\widehat h-\sqrt3r.
$$

Hoeffding's inequality bounds each group's failure probability by $2e^{-nr^2/2}$. A union bound gives the simultaneous event $\|\widehat y-y\|_\infty\le r$ with probability at least $1-\delta$. Assume the true rotation lies in the explicit small neighborhood $\|G-I\|_F\le1/4$. Accept the plug-in estimate $\widehat\kappa,\widehat G$ from (FS2) only when

$$
|\widehat a|>r,\qquad L>0,\qquad
\widehat u_3^2+\widehat t^2\le1/4
\tag{FS3}
$$

where hatted variables use the same formulas. With probability at least $1-\delta$, every accepted output satisfies simultaneously

$$
\begin{aligned}
|\widehat\kappa-\kappa|&\le\sqrt3r,&
|\kappa|&\ge L,\\
\operatorname{sgn}\widehat\kappa&=\operatorname{sgn}\kappa,&
\|\widehat G-G\|_F&\le\frac{60r}{\widehat h},\qquad
\frac{|\widehat\kappa-\kappa|}{|\kappa|}\le\frac{\sqrt3r}{L}.
\end{aligned}
\tag{FS4}
$$

This is a simultaneous guarantee at the predetermined sample count, not a probability renormalized conditional on acceptance. Failure of (FS3) supplies no precision certificate.

The constant can be checked step by step. Put $E=r/\widehat h$. The condition $|\widehat a|>r$ certifies the sign. Normalizing the first column gives $\|\widehat u-u\|\le2\sqrt3E\le4E$, and division gives $|\widehat t-t|\le(1+\sqrt3)E\le3E$. Both true and estimated $(u_3,t)$ lie in the disk of radius $1/2$. Thus $D,\widehat D\ge3/4$ and $q,\widehat q\ge\sqrt3/2$. The square root has gradient norm at most $1/\sqrt3$ there, giving $|\widehat q-q|\le5E$. Write $p=(u_1,u_2)$, $Jp=(-u_2,u_1)$ and $N=qJp-u_3tp$. The bounds $\|p\|\le1$ and $|u_3t|\le1/8$ give $\|\widehat N-N\|\le13E$ and $|\widehat D-D|\le4E$. Since $N/D$ is the horizontal part of a unit second column, its error is at most $(4/3)(13+4)E$. Adding the vertical error gives $\|\widehat v-v\|\le26E$. The cross-product error is at most the sum of the two column errors, so the Frobenius error is at most $2(4+26)E=60E$.

If $r\le|\kappa|/128$, the same simultaneous event guarantees acceptance in (FS3): $G_{11}\ge3/4$, $\widehat h\ge|\kappa|/2$, and
$\| (\widehat u_3,\widehat t)\|\le\sqrt2/4+14/128<1/2$. Hence $\|\widehat G-G\|_F\le120r/|\kappa|$. For a target error $0<\epsilon\le1$, a sufficient rule is $r\le|\kappa|\min(1/128,\epsilon/120)$; the usable certificate remains the observed quantities (FS3)–(FS4). This gives sufficient budget $O(|\kappa|^{-2}\epsilon^{-2}\log(1/\delta))$. The frozen RH and fixed-frequency Landau inputs enter only through the previously established $|\kappa_T|\asymp(\log T)^{-3}$, giving sufficient budget $O((\log T)^6\epsilon^{-2}\log(1/\delta))$ along high-cutoff families. At the identity, writing $G=I+[\omega]_\times+O(\|\omega\|^2)$ gives first-order changes $(d\kappa,\kappa\omega_3,-\kappa\omega_2,\kappa\omega_1)$ in the four means. Thus inverse gain $1/|\kappa|$ for rotation recovery already appears in the differential.

**In what sense is four minimal?** On a rotation neighborhood containing the identity and an independent open interval $J$ of nonzero gains, any fixed $k$ continuous scalar population means that permit exact joint recovery must give an injective map. Local rotation coordinates times $J$ form an open subset of $\mathbb R^4$. If $k<4$, pad the output with zeros in $\mathbb R^4$. This would be a continuous injection from that open set into $\mathbb R^4$. Invariance of domain requires its image to be open, contradicting its containment in a proper linear subspace. [Hatcher, *Algebraic Topology*, §2.B, Theorem 2B.3, p. 172](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf#page=181). Together with (FS2), four is exactly sufficient in this open parameter model with independent gain.

A fixed arithmetic catalogue supplies one number $\kappa_T$, not automatically an open interval; testing a known route pair is also not four-dimensional reconstruction. The lower bound does not cover adaptive settings, correlated observations across calls, or the information in a full vector or joint distribution; a three-dimensional vector is not one scalar. The adjacent [fixed angular probes](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-five-fixed-angular-probes) recover rotations up to inversion using different observation functions; [frame calibration with two native probes](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration) has its own report and drift assumptions. Here the useful reduction is full local rotation recovery from four preselected population means in the common-gain parity interface; the minimum counts in those other observation models retain their scopes.

The actual G.12 family already satisfies $G_j-I=O(\eta^2)$, so sufficiently small $\eta$ places it inside the stated small neighborhood and positive branch. This gives no guarantee for all rotations. A fixed feasible finite $T$ still requires $m_1m_2m_3\ne0$, identical cutoffs cannot replace the common base law, and the multi-coordinate selector domain (FP1) retains its meaning. Each call still has one forward route transport; the four settings vary the selected singleton coordinates of the slots, the registered probes and the analyzer axes as prescribed in the table above. The [complete forward schedule](#ou-body-holonomy-full-forward-time), inverse-middle-slot Hamiltonian and [spin conditions for smooth stops](#ou-body-holonomy-stopped-fermi-walker) remain as specified. Equal predetermined call counts preserve the two routes' equal total clocks. No separate reference transport is needed, and this deduction assigns no hardware calibration or physical cost.

### Global recovery from seven fixed linear means {#ou-body-holonomy-seven-linear-global}

**MODEL / ARGUED; derived by hand, not formalized in this book.** Removing the local positive-branch promise changes the question: for $M=gG$, $G\in SO(3)$ and an independent unknown $g\in\mathbb R\setminus\{0\}$, how many fixed homogeneous linear scalars $L_i(M)$ permit global recovery of $(g,G)$? The answer is seven. We classify all differences, construct a two-dimensional kernel avoiding them, and prove that a three-dimensional kernel cannot do so. The count concerns reported scalar population means; primitive settings and finite-sample costs have separate counts.

**Complete classification of differences.** Put $\mathcal S=\{gG:g\ne0,\ G\in SO(3)\}$, with singular values ordered as $s_1\ge s_2\ge s_3\ge0$. Then

$$
(\mathcal S-\mathcal S)\setminus\{0\}
=\{A\ne0:s_1(A)=s_2(A)\ \text{or}\ s_2(A)=s_3(A)\}.
\tag{GL1}
$$

For necessity, write $A=gR-hS$ and $Q=R^{\mathsf T}S\in SO(3)$. On its rotation axis and perpendicular plane, $(gI-hQ)^{\mathsf T}(gI-hQ)$ has eigenvalues $(g-h)^2$ and $g^2+h^2-2gh\cos\theta$, the latter twice. Thus two singular values agree. The gains $g,h$ may have opposite signs, in which case the repeated pair may be the smaller one.

Conversely, if $A\ne0$ has repeated singular value $b\ge0$, an oriented singular value decomposition gives

$$
A=U\operatorname{diag}(b,b,a)V^{\mathsf T},\qquad U,V\in SO(3),\quad a\in\mathbb R.
$$

To obtain it, move the repeated pair to the first two positions and absorb the determinant signs of the two orthogonal factors of an ordinary singular value decomposition into the third diagonal entry. Thus $|a|$ is the remaining singular value, including at deficient rank. Set $H=\operatorname{diag}(-1,-1,1)\in SO(3)$. If $a\ne\pm b$, then

$$
\operatorname{diag}(b,b,a)=gI-hH,
\qquad g=(a+b)/2,\quad h=(b-a)/2,
$$

Both gains are nonzero, and multiplication by $U,V^{\mathsf T}$ gives a difference of two signed scaled proper rotations. This includes rank one, $b=0,a\ne0$, and rank two, $a=0,b>0$. A rank-two matrix with unequal nonzero singular values is outside the difference set. In the remaining cases $a=\pm b$, necessarily $b>0$: the diagonal matrix is $bI$ or $-bH$, respectively. Each is some $sR$, which equals $2sR-sR$. Nonzero matrices with all three singular values equal therefore belong as well. This proves both directions of (GL1).

**Seven forms that can be measured as means.** Define

$$
\begin{aligned}
L(M)&=(M_{13},M_{23},M_{31},M_{32},M_{33},L_6,L_7),\\
L_6&=(M_{11}-2M_{22})/3,\qquad
L_7=(M_{21}+2M_{12})/3.
\end{aligned}
\tag{GL2}
$$

Its kernel is exactly the two-plane

$$
K=\left\{\begin{pmatrix}2a&-b&0\\2b&a&0\\0&0&0\end{pmatrix}:a,b\in\mathbb R\right\}.
\tag{GL3}
$$

For $r=\sqrt{a^2+b^2}$, the first two columns are orthogonal with lengths $2r,r$. Every nonzero kernel element therefore has strictly distinct singular values $2r,r,0$. By (GL1), $L$ is injective on $\mathcal S$. Once $M$ is recovered, $g=\sqrt[3]{\det M}$ is the real cube root and $G=M/g$, without a positive-branch promise.

**Why six fixed homogeneous linear scalars cannot suffice.** If a linear map $\mathbb R^{3\times3}\to\mathbb R^k$ is injective on $\mathcal S$, every nonzero matrix in its kernel must have three distinct singular values. Suppose the kernel contains a three-dimensional subspace $W$. Over $P(W)\simeq\mathbb{RP}^2$, let $\lambda$ be the tautological line bundle. The three everywhere distinct eigenvalues of $A^{\mathsf T}A$ have continuous spectral projections after normalization, giving eigenline bundles $V_1,V_2,V_3$ splitting the trivial rank-three bundle; rescaling a representative $A$ does not change these lines. The first two singular values are everywhere positive, so $U_i=A(V_i)$ for $i=1,2$ are also continuous line bundles. Set $U_3=(U_1\oplus U_2)^\perp$ to obtain another splitting of the trivial rank-three bundle. These definitions remain valid when $s_3=0$.

The literature inputs are [Hatcher, *Vector Bundles & K-Theory*, Theorem 3.1 (naturality, the Whitney product formula and $w_1$ of the tautological line), Proposition 3.10 (classification of real line bundles by $w_1$, with tensor product corresponding to addition)](https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf), and [*Algebraic Topology*, Theorem 3.19](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf):

$$
H^*(\mathbb{RP}^2;\mathbb F_2)=\mathbb F_2[x]/(x^3),\qquad w_1(\lambda)=x.
$$

Here is their precise use. In any splitting of a trivial rank-three bundle into three real lines, write their first classes as $a_ix$ with $a_i\in\{0,1\}$. The product formula requires

$$
\prod_{i=1}^3(1+a_ix)=1,
\qquad \sum_i a_i=0,\qquad\sum_{i<j}a_ia_j=0.
$$

The degree-one coefficient permits zero or two ones; the degree-two coefficient excludes two. Hence all three $a_i$ vanish. Applied separately to the $V_i$ and $U_i$ splittings, this makes all their first classes zero. But evaluation $A\otimes v\mapsto Av$ gives a bundle isomorphism $\lambda\otimes V_1\simeq U_1$, since the largest singular value never vanishes. Consequently $w_1(U_1)=x+w_1(V_1)=x\ne0$, a contradiction. All bundles lie over the compact CW space $\mathbb{RP}^2$, satisfying the cited hypotheses. Thus the kernel has dimension at most two, and rank-nullity gives $k\ge9-2=7$. Construction (GL2) attains this bound.

**Global stability and the zero-gain boundary.** Use Frobenius norm on matrices and Euclidean norm on outputs. For any allowed $M,N$, the stated normalization satisfies the sharp inequality

$$
\frac{1}{3\sqrt2}\|M-N\|_F
\le\|L(M)-L(N)\|_2\le\|M-N\|_F.
\tag{GL4}
$$

To derive the constant, let $\mathcal C$ be the repeated-singular-value set including zero. For any $A,B$, ordered singular values obey

$$
\sum_i(s_i(A)-s_i(B))^2\le\|A-B\|_F^2.
$$

Expand both sides and apply the trace inequality $\operatorname{Tr}(A^{\mathsf T}B)\le\sum_i s_i(A)s_i(B)$, obtained from singular value decompositions: absolute products of the cross-coefficients of two orthogonal matrices form a nonnegative matrix with row and column sums at most one by Cauchy–Schwarz; rearrangement then bounds the weighted sum. For $B$ in (GL3), the nearest repeated ordered triple averages an adjacent pair. Hence $\operatorname{dist}(B,\mathcal C)=r/\sqrt2=\|B\|_F/\sqrt{10}$. The displayed inequality gives the lower bound; matching singular vectors and replacing $(2r,r,0)$ by $(3r/2,3r/2,0)$ attains it.

Put $A=M-N\in\mathcal C$ and $B=P_KA$, the orthogonal projection onto $K$. For every real $t$,

$$
\|A-tB\|_F^2\ge\frac{t^2}{10}\|B\|_F^2.
$$

Taking $t=10/9$ and using $\langle A,B\rangle=\|B\|_F^2$ gives $\|B\|_F^2\le(9/10)\|A\|_F^2$. Thus $\|P_{K^\perp}A\|_F\ge\|A\|_F/\sqrt{10}$. The seven orthonormal coordinates of $K^\perp$ are the first five entries and $3L_6/\sqrt5,3L_7/\sqrt5$. Therefore

$$
\|L(A)\|_2\ge\frac{\sqrt5}{3}\|P_{K^\perp}A\|_F
\ge\frac{\|A\|_F}{3\sqrt2}.
$$

Every coordinate scale is at most one, also proving the upper bound in (GL4). The legal difference $A=\operatorname{diag}(1,1,0)=\tfrac12I-\tfrac12H$ has only its sixth output nonzero, equal to $-1/3$. Thus the lower constant cannot be improved.

While (GL4) controls matrix recovery uniformly, rotation recovery requires gains bounded away from zero. For example, let two candidates $M=gG,N=hR$ satisfy $|g|,|h|\ge g_0>0$ and $e=\|M-N\|_F<g_0$. The segment joining them is invertible, since its operator perturbation from $M$ is smaller than $|g|$. Their determinants therefore have the same sign and $gh>0$. The identity

$$
e^2=3(g-h)^2+gh\|G-R\|_F^2
$$

gives $|g-h|\le e/\sqrt3$ and $\|G-R\|_F\le e/g_0$. If the observed vector has error at most $\epsilon$, any feasible fit whose residual is no larger than the true parameter's residual satisfies $e\le6\sqrt2\epsilon$ by (GL4). If only the true gain satisfies $|g|\ge g_0$, the condition $e<g_0/2$ still first ensures equal signs; the same identity then gives $|h|\ge g_0/2$ and $\|G-R\|_F\le\sqrt2e/g_0$. This states stability without prescribing another controller or optimization algorithm. As $g\to0$, the means for different rotations all approach zero, precluding a uniform rotation error bound across zero gain.

**Bounded scores from the existing primitive settings.** Under the common base law and independent fresh calls, each entry score $S_{ad}=FB\in\{\pm1\}$ in the table above has mean $M_{ad}=\kappa_TG_{ad}$. The first five groups use their corresponding settings directly. Before each call in group six, independently select setting $11$ with probability $1/3$ and report $S_{11}$, or setting $22$ with probability $2/3$ and report $-S_{22}$. Group seven selects $21$ with probability $1/3$ or $12$ with probability $2/3$, reporting the unchanged score in either case. Conditional expectation gives exactly (GL2); every reported score remains in $\{\pm1\}$. The mixture selection may remain private. Apart from the seven group identities and final scores, native labels, phase toggles and individual slot signs remain hidden. This does not require first estimating and subtracting nine entry means, or knowing $\kappa_T$ to program the probabilities.

Thus seven counts scalar means in this fixed homogeneous linear model, while this implementation's primitive menu still uses nine entry settings. Each call retains one forward transport, definition of the middle sign before inversion of all six phases, the common preparation/gate/readout durations and the coherent spin interface. Equal predetermined call counts preserve the actual routes' equal clocks. With a predetermined $n$ calls per group, Hoeffding and a union bound over seven groups bound the output error by $\sqrt{14\log(14/\delta)/n}$ with probability at least $1-\delta$. Together with (GL4), this gives a sufficient rotation-accuracy budget $O(|\kappa_T|^{-2}\epsilon^{-2}\log(1/\delta))$ for fixed group count and gains away from zero. The actual RH/Landau inputs still supply only $\kappa_T\ne0$ and its high-cutoff scale $|\kappa_T|\asymp(\log T)^{-3}$. Identical cutoffs cannot replace a common base law, and a fixed arithmetic catalogue does not automatically realize an arbitrary independent gain.

**Comparison with established rotation representations.** With the gain sign known, six linear entries from the first two columns suffice: their lengths give $|g|$, the sign gives $g$, and a cross product completes the normalized rotation. They also suffice for a known nonzero gain. With both signs allowed, $(g,G)$ and $(-g,G\operatorname{diag}(-1,-1,1))$ have the same first two columns, so these six entries fail injectivity. The six-dimensional representation of [Zhou et al., *On the Continuity of Rotation Representations in Neural Networks*, Section 4.2, Cases 3–4](https://arxiv.org/html/1812.07035#S4.SS2) uses two columns and orthogonalization; its five-dimensional reduction also uses a nonlinear projection. These do not supply five or six homogeneous linear means on the full signed-gain domain. The present result connects the [nine-entry common-gain interface](#ou-body-holonomy-single-reference) to the [local four-mean branch](#ou-body-holonomy-four-scalar-inverse). Seven is a lower bound for this global fixed linear population model, without imposing a hardware-setting, adaptive-experiment, general nonlinear-observation or universal physical-interface lower bound.

### Actual separation and call budgets for calibrated directions {#ou-body-holonomy-calibrated-parity-budget}

**Actual rank-one separation at fixed feasible $T$.** Take $v,w,n=v\times w$ and $G_j$ from the preceding actual equal-time routes. Fix $T$ and $\lambda>0$ such that $x=z=\lambda w$ and $y=\lambda v$ satisfy (FP1), and retain

$$
c_T=\lambda^3a_T^3/8,\qquad
b_j=w\times G_j^{\mathsf T}w,\qquad
\Delta_T=c_T\|b_2-b_1\|,\qquad
u=(b_2-b_1)/\|b_2-b_1\|.
$$

Since $[w]_\times[v]_\times^{\mathsf T}=-vw^{\mathsf T}$, the conditional channel in (FP3) is exactly
$\mathcal D_4+f c_T(\mathscr L_{v b_j^{\mathsf T}}\otimes\mathcal D)$. The [rank-one separation from actual geometry](#ou-body-holonomy-call-scale) gives $G_j-I=O(\eta^2)$ and
$|n\cdot(b_2-b_1)|=k\eta^2+o(\eta^2)$, where $k=XMY/(2\|L^{-1}d\|)>0$. Thus $\Delta_T=\Theta(c_T\eta^2)>0$ at this fixed feasible $T$. The two-setting skew readout also has the exact asymptotic relation

$$
|S^{F}_{v,w}(G_2)-S^{F}_{v,w}(G_1)|
=c_T k\eta^2+o(c_T\eta^2),
$$

where $S^{F}$ replaces the original means by means of flag times measurement sign. The condition $e_T=o(a_T^3\eta^2)$ is no longer needed; the geometric $o(\eta^2)$ remains.

**An adaptive converse and sharp constant for fresh flagged calls.** Construct a common simulator anew for this interface. Put $\bar b=(b_1+b_2)/2$, $r_0=c_T\bar b$, $r_\perp=r_0-(r_0\cdot u)u$, and set

$$
s_*=\sqrt{1-\|r_\perp\|^2}-|r_0\cdot u|.
$$

At fixed feasible $T$ and sufficiently small positive $\eta$, we have $s_*>0$, $s_*\to1$ and $q_*=\Delta_T/(2s_*)<1$. Replace the conditional blocks in (FP3) by
$\mathcal D_4+f(\mathscr L_{v(r_0\pm s_*u)^{\mathsf T}}\otimes\mathcal D)$ to define two flagged channels $\Xi_\pm$ independent of the unknown $j$. Their vectors satisfy $\|r_0\pm s_*u\|\le1$: after expanding squares the larger value is $\|r_\perp\|^2+(|r_0\cdot u|+s_*)^2=1$. For any vector $r$ the conditional block has normalized Choi matrix

$$
\frac1{16}\left[I_{16}
+f(\sigma(v)\otimes I_R)\otimes
(\sigma(r)\otimes I_R)^{\mathsf T}\right],
$$

with eigenvalues $(1\pm\|r\|)/16$. Thus $\Xi_\pm$ are completely positive and trace preserving, and exactly satisfy

$$
\Theta_{G_j}=\frac{1+h_jq_*}{2}\Xi_+
+\frac{1-h_jq_*}{2}\Xi_-,
\qquad h_1=-1,\quad h_2=1.
\tag{FP4}
$$

Draw simulator signs independently across calls. The preceding [common-simulation and data-processing argument](#ou-body-holonomy-call-simulator) gives the finite-sample bound for arbitrary ancillas, entanglement, adaptation and stopping with at most $n$ calls,

$$
p_n^{F}\le\frac12\left[1+\operatorname{TV}\left(
\operatorname{Bin}\!\left(n,\frac{1-q_*}{2}\right),
\operatorname{Bin}\!\left(n,\frac{1+q_*}{2}\right)\right)\right].
$$

Directly prepare left Bloch vector $u$, measure $\sigma(v)\otimes I_R$ with result $B$, and score $FB$. Each fresh score is exactly a Bernoulli sign of mean $m_j=c_Tb_j\cdot u$, with $m_j\to0$ and $m_2-m_1=\Delta_T$. The rank-one part of the difference map is
$(\sigma(v)\otimes I_R)\operatorname{Tr}[(\sigma(u)\otimes I_R)A]/4$. Measure the input's $\sigma(u)$ and prepare the matching or opposite eigenstate of $\sigma(v)$, replacing the right state by $I_R/2$. These give two completely positive trace-preserving channels whose half-difference is the rank-one map, so its diamond norm is at most one. Input $+u$ attains one, and the trace norms of the two orthogonal fair-flag blocks add. Thus the difference of the flagged channels has diamond norm exactly $\Delta_T$, and optimal one-call equal-prior success is $1/2+\Delta_T/4$.

The simulator signs have mean gap $\Delta_T/s_*\sim\Delta_T$, the direct scores have mean gap $\Delta_T$, and both midpoints tend to zero. These verify the independent bounded-sign, vanishing-midpoint and vanishing-gap hypotheses of the [existing normal-limit proof](#ou-body-holonomy-call-power). At fixed feasible $T$ as $\eta\downarrow0$, optimal success $p_n^{F}$ has the same three limits: $1/2,\Phi_{\rm N}(\sqrt\tau/2),1$ when $n\Delta_T^2$ tends to $0,\tau\in(0,\infty),\infty$, respectively. With the pair calibrated and the readout midpoint known to $o(\Delta_T)$, for $0<\delta<1/2$,

$$
n_{\min}^{F}(T,\eta,\delta)\sim
\frac{4[\Phi_{\rm N}^{-1}(1-\delta)]^2}{\Delta_T^2}.
\tag{FP5}
$$

This gives $\Theta(\eta^{-4})$ at fixed $T$, or $\Theta(a_T^{-6}\eta^{-4})$ along uniformly feasible cutoff families with fixed $\lambda$. The constant in (FP5) uses the actual $\|b_2-b_1\|$, without identifying its limiting coefficient with the axial lower bound $k$. Scores with the fixed geometric input $n$ have means $-c_T\langle w,G_jv\rangle$, so the [fixed-analyzer proof](#ou-body-holonomy-call-fixed-axis) still bounds each conditional error by $2\exp[-n(c_Tk\eta^2)^2/32]$ at sufficiently small scale and attains the same budget order. For $\delta\ge1/2$, zero calls suffice; when $q_*<1$, every finite simulator-sign sequence has positive probability under both alternatives, so no finite budget gives $\delta=0$.

**Full equal-time scheduling and scope.** Before the [full forward schedule](#ou-body-holonomy-full-forward-time) starts, the controller generates the base draws, all phase toggles, private random numbers, slot signs and total sign. Each of the three native gates still occupies $\delta_{\rm nat}$, including the inverse middle slot. Process and disclose the final total sign within the common readout slot; if an additional fixed stationary duration $t_F\ge0$ is needed, add $t_F$ to both routes' complete coordinate and proper times. Its duration is independent of route, labels, toggles, signs and measurement outcome. The [smooth-stop schedule on the actual geodesics](#ou-body-holonomy-stopped-fermi-walker) also applies unchanged: its classical gyroscope reading remains $\langle w,G_jv\rangle$, with the original speed and proper-acceleration caps and coherent spin interface conditions. Complete clocks agree exactly at a common fixed call count; elapsed time after adaptive stopping still needs separate accounting.

These error rates and converses concern flagged channels that redraw all private randomness on each call while retaining the same unknown route, with exact finite calibration and pair calibration supplied as data. They coexist with the preceding budgets for the unflagged interface under its original separation condition. Repeated use of one retained composite, unidentified calibration and actual hardware are outside (FP4)–(FP5); these call counts still supply no resource comparison with direct geometric or raw spin observations.
