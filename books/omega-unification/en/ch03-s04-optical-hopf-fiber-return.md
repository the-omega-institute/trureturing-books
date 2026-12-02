# Optical returns of the Hopf fiber

<a id="ou-c7-spherical-optical-clock-budget"></a>

**On the spinor sphere, does the small-arc limit depend on which clock sets the budget?** `MODEL` Use a great two-sphere of radius $R$ in the spinor three-sphere, labeling positions by unit coordinates $(X,Y,Z)$. Put the corner $B$ at the north pole and the endpoints at $A=(\sin a,0,\cos a)$ and $C=(0,\sin a,\cos a)$ with $0<a<\pi/2$. The two legs of angular length $a$ meet orthogonally at $B$. The direct side has angular length $d=\arccos(\cos^2 a)$. For the native clock $T(s)=-K\log\cos s$ one has $T(d)=2T(a)$. The direct route and the two-leg route agree exactly, and a full triangular circuit costs $4T(a)$.

Give the light probe the [stationary metric](ch03-s04-radar-clock-inversion.md#ou-c7-stationary-light-reciprocity) with $N=1$ and $\beta=\xi R^2(X\,dY-Y\,dX)/(1+Z)$, where $\xi$ has units of time per area. In colatitude $\theta$ and longitude $\varphi$ the form is $\xi R^2(1-\cos\theta)d\varphi$. Choose $c|\xi|R\tan(a/2)<1$ so the entire triangle meets the optical time-coordinate condition. The oriented circuit $B,A,C,B$ has unit-sphere area equal to its spherical excess
$$
E(a)=2\arctan\bigl(\tan^2(a/2)\bigr).
$$
Parallel transport of a spatial tangent vector around the circuit turns it through angle of magnitude $E(a)$. The exterior derivative $d\beta$ is $\xi$ times physical area form, so the counterpropagating guided pulses have return difference $\Delta\tau=2\xi R^2 E(a)$ and mean duration $T_{\rm opt}=R(2a+d)/c$.

`ARGUED` With a fixed native clock budget $C_0>0$, one can complete $n=\lfloor C_0/[4T(a)]\rfloor$ laps. Using $E(a)\sim a^2/2$, $4T(a)\sim2Ka^2$ and $d\sim\sqrt2 a$ gives
$$
n\Delta\tau\longrightarrow\frac{C_0\xi R^2}{2K},\qquad
nT_{\rm opt}\sim\frac{C_0 R(2+\sqrt2)}{2Kc\,a}.
$$
A fixed mean optical time budget allows only $O(1/a)$ laps, making the cumulative time difference tend to zero. Both limits use the same spinor triangle. The first charges each lap to the logarithmic arc clock. The second uses the stationary launch clock to measure how long the light actually takes to return.

<a id="ou-c7-hopf-optical-fiber-return"></a>

**When the Hopf direction returns to its starting point, has the spinor returned too?** Section 38.18 projects a spinor onto a spherical direction. Draw the preceding triangle on the base of the Hopf fibration. For $z=(z_1,z_2)\in S^3\subset\mathbb C^2$, use $\pi(z)=(2\Re(\bar z_1z_2),2\Im(\bar z_1z_2),|z_1|^2-|z_2|^2)$ with fibre action $z\mapsto e^{i\chi}z$. Define the one-form $\eta=\Im(\bar z_1dz_1+\bar z_2dz_2)$. Near the north pole write $z=e^{i\chi}(\cos(\theta/2),e^{i\varphi}\sin(\theta/2))$. Then

$$
\eta=d\chi+\tfrac12(1-\cos\theta)d\varphi,\qquad
d\eta=\tfrac12\pi^*\omega ,
$$

where $\omega$ is the outward area form of the unit sphere. Its total area is $4\pi$. For $\xi\ne0$ a smooth global one-form $\beta$ on the base cannot satisfy $d\beta=\xi R^2\omega$, since an exact two-form integrates to zero over a closed surface. On the spinor three-sphere, $2\xi R^2\eta$ is globally smooth.

`MODEL` Give guided light on the spinor space the spatial metric $h=R^2\pi^*g_{S^2}+L^2\eta^2$ and shift $\beta=2\xi R^2\eta$, where $g_{S^2}$ is the unit base metric and $L>2c|\xi|R^2$. The probe spacetime has metric $-c^2(dt-\beta)^2+h$. Horizontally lift the positively oriented triangular loop $B,A,C,B$ on the base, imposing $\eta=0$. Integration and Stokes' theorem give a final phase of $-E/2$ relative to the starting spinor, modulo $2\pi$, where $E$ is the spherical excess above. Complete the guide by travelling monotonically along the fibre through $\Phi_m=E/2+2\pi m$, with $m\in\mathbb Z$. This returns to the same signed spinor. Send two pulses simultaneously in opposite directions along this complete guide. The source clock registers each pulse on completion of its assigned itinerary, including every prescribed fibre turn. A pulse that crosses the source earlier continues along its guide. Let $\Delta\tau_m$ be the forward completion time minus the reverse completion time, and $\bar T_m$ their mean. Then

$$
\Delta\tau_m=4\xi R^2\Phi_m,\qquad
\bar T_m=\frac{R(2a+d)+L|\Phi_m|}{c}.
$$

Increasing the winding number $m$ by one changes the completion-time difference by $8\pi\xi R^2$ and leaves the projected guide unchanged. The mean uses the specified horizontal lift and fibre segment.

`ARGUED` Tag this time difference with a pair of zero ordinates $\pm\gamma$, $\gamma>0$, from the zero spectrum of $\zeta$. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) fixes the real part of these zeros at $1/2$. Let the gain $g$ convert this time difference to the spectral variable. The positive-height phase $e^{ig\gamma\Delta\tau_m}$ is identical for every winding precisely when $4g\gamma\xi R^2\in\mathbb Z$. For $\xi\ne0$, choosing $g=(4\gamma|\xi|R^2)^{-1}$ gives $e^{i\,\operatorname{sgn}(\xi)E/2}$. The equal-weight average of the phases at the two ordinates is $\cos(E/2)$. For $\tan(a/2)=1/2$ the instrument reads $4/\sqrt{17}$ for every $m$, although the source clock resolves the windings. The numerical prediction uses the specified coupling and gain calibration.

<a id="ou-c7-hopf-optimal-return-cut"></a>

**Does closing the spinor after each lap give the same clock difference as closing it only at the end?** Keep the triangle and light probe above. Let the guide move along the fibre while its projection advances. Write $\ell=R(2a+d)$ for the physical length of one lap on the base sphere and require a spinor return after $n\ge1$ laps. In the northern section extending across the triangular disk every closed lift satisfies $\oint\eta=\Phi_{n,m}=nE/2+2\pi m$. The integer counts fibre winding relative to that section, with the projected route fixed throughout.

`ARGUED` Let $v$ be forward speed along the prescribed base route, measured at radius $R$, and set $w=\eta(\dot z)$. The spinor guide has length $\int\sqrt{v^2+L^2w^2}\,du$. The triangle inequality for the integral of the plane vector $(v,Lw)$ gives the least mean return time for counterpropagating light at fixed $m$, together with the return-time difference
$$
\bar T^{\min}_{n,m}=\frac{\sqrt{(n\ell)^2+L^2\Phi_{n,m}^2}}{c},\qquad
\Delta\tau_{n,m}=4\xi R^2\Phi_{n,m}.
$$
Setting $w=\Phi_{n,m}v/(n\ell)$ attains the bound. Start with a horizontal lift and add fibre phase in proportion to the base arclength already traversed. The resulting lift closes exactly.

If the guide may choose its winding, the earliest mean return has $|\Phi_{n,m}|=\operatorname{dist}(nE/2,2\pi\mathbb Z)\le\pi$. At a midpoint two windings attain the same mean with opposite signed gaps. Closing at the end of every lap picks $m=0$ each time to minimize its mean. For $\tan(a/2)=1/2$, the phase per lap is $\alpha=E/2=\arctan(1/4)$. At thirteen laps $13\alpha$ exceeds $\pi$. Per-lap closure accumulates $4\xi R^2(13\alpha)$, while a guide with minimum mean time and only a terminal closure gives $4\xi R^2(13\alpha-2\pi)$. Both records have the same thirteen projected laps and the same final spinor. The imposed closures change the guide and its return-time difference.

A purely horizontal guide at this angle never returns exactly to its starting spinor after a positive finite number of laps. If $\alpha/\pi$ were rational, $e^{2i\alpha}=(15+8i)/17$ would be a root of unity. Its sum with its conjugate, $30/17$, would be a rational algebraic integer and hence an integer, a contradiction. Density of irrational rotations still allows the fibre phase to come arbitrarily close to its starting value. Finally consider the shrinking triangles above. At fixed native budget $C_0$ and $n=\lfloor C_0/[4T(a)]\rfloor$, the accumulated $nE/2$ tends to $C_0/(8K)$. Away from the ties $(2\mathbb Z+1)\pi$, the limiting return-time difference for the fastest terminal closure is $4\xi R^2$ times the representative of this limit modulo $2\pi$ in $(-\pi,\pi)$. At a positive tie budget the sign is also determined. Write $t=\tan^2(a/2)$, so that $T(a)=2K\operatorname{artanh}t$ and $E/2=\arctan t$. Since $0<\arctan t<\operatorname{artanh}t$, we have $nE/2<C_0/(8K)$. Approaching an odd multiple of $\pi$ from below makes the residual of the fastest guide tend to $+\pi$.

<a id="ou-c7-hopf-winding-heat-sum"></a>

**If several return routes meet at one cut, which time differences survive their sum?** On the Hopf base loop above, set $\delta=nE/2$. The closed lifts have fibre integrals $\phi_m=\delta+2\pi m$. Use the [spinor optical probe](#ou-c7-hopf-optical-fiber-return) with $\beta=2\xi R^2\eta$ and $L>2c|\xi|R^2$, so the source-clock gap is $4\xi R^2\phi_m$. Draw one winding in each trial, then send light along its guide of least mean return time. `MODEL` For $u>0$, give winding $m$ normalized weight proportional to $\exp(-\phi_m^2/(4u))$. These are the conditional weights of a real Gaussian of variance $2u$ given its value $\delta$ modulo $2\pi$, as in the heat kernel on a circle. The route-selection rule is an adjustable part of the preparation.

Read the delay with one positive zero height $\gamma$ and gain $g$, and set $b=4g\gamma\xi R^2$. Reference phases a quarter period apart give the two quadratures of the mean complex phase
$$
F(b)=\frac{\sum_m e^{-\phi_m^2/(4u)} e^{ib\phi_m}}{\sum_m e^{-\phi_m^2/(4u)}}
=\frac{\sum_{k\in\mathbb Z}e^{-u(k-b)^2}e^{ik\delta}}
        {\sum_{k\in\mathbb Z}e^{-uk^2}e^{ik\delta}} .
$$
`ARGUED` The second expression follows by Poisson summation of the shifted Gaussian. Every winding has positive weight, so $|F(b)|=1$ precisely for $b\in\mathbb Z$, when $F(b)=e^{ib\delta}$. At $\delta=\pi$ and $b=1/2$, every individual guide gives $+i$ or $-i$. Negation pairs all $\phi_m$ at equal weights, giving $F=0$ for every $u>0$. A balanced cosine readout over both zero heights already vanishes on each guide. The sine quadrature at a signed height distinguishes an individual guide from the full mixture.

The cut angle admits an exact preparation. For any integer $n\ge5$ take $a=2\arctan\sqrt{\tan(\pi/n)}$. Then $nE/2=\pi$ and $a\sim2\sqrt{\pi/n}$ as $n$ increases. Since $0<E/2<\pi/4$, five is the minimum number of laps attaining this cut angle. Keeping the three specified base segments per lap gives native clock cost $4nT(a)\to8\pi K$. This budget counts the base laps. The optical mean time of the actual guide in class $m$ is $\sqrt{(n\ell)^2+L^2\phi_m^2}/c$. At fixed $u$, the finite moment $\mathbb E\phi_m^2$ is independent of $n$. Applying $\sqrt{x^2+y^2}\le x+y^2/(2x)$ shows that the ensemble mean time is asymptotic to $n\ell/c\sim2R(2+\sqrt2)\sqrt{\pi n}/c$. This preparation selects a guide with a positive probability and then averages its phase. Feynman's real-time path integral assigns action-dependent amplitudes to histories. Using it to model such an experiment requires a choice of those amplitudes and a coherent recombination protocol. [Feynman's path amplitudes](https://doi.org/10.1103/RevModPhys.20.367)

<a id="ou-c7-compact-rational-path-integral"></a>

**When do equal-budget arcs define a path integral?** `MODEL` In the [rational-clock budget experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), first select two allowed paths at $\nu=0,1/2$, give them one common arrival tick and take rational clock readings $q_0=1,\ q_1=3/5$. Send equal path amplitudes, prescribe action phase $\theta q_j$ on path $j$ and recombine coherently. The bright-port probability is
$$
P_+(\theta)=\tfrac12[1+\cos(2\theta/5)].
$$
At $\theta=0$ this port fires with certainty, while at $\theta=5\pi/2$ it is dark. Both runs use identical routes, ticks and rational allocations. The specified action phase and recombination readout determine the difference. A continuum path model also requires path weights or a limiting construction. [Feynman's path amplitudes](https://doi.org/10.1103/RevModPhys.20.367)

`ARGUED` The short-time behavior is explicit on a compact circle of circumference $2\pi$. With heat generator $\partial_x^2$, its diagonal heat kernel satisfies
$$
K_t(0,0)=\frac1{2\pi}\sum_{n\in\mathbb Z}e^{-tn^2}
=\frac1{\sqrt{4\pi t}}\sum_{k\in\mathbb Z}e^{-\pi^2 k^2/t}
\sim (4\pi t)^{-1/2}\quad(t\downarrow0).
$$
The first expression expands in circular Fourier modes and the second follows by Poisson summation. At each $t>0$ the midpoint integral $\int K_t(x,z)K_t(z,y)\,dz=K_{2t}(x,y)$ ranges over the entire circle. Recording a particular intermediate point defines a different experiment. Compactness bounds the position range, while the integer frequencies $n$ are unbounded. In this free model the real-time kernel at $s$ is the distributional limit of $K_{\varepsilon+is}$ as $\varepsilon\downarrow0$. At $s=2\pi$, for example, every Fourier multiplier equals one and the kernel is the periodic Dirac delta. [Circle winding and heat-kernel preparations](#ou-c7-hopf-winding-heat-sum)
