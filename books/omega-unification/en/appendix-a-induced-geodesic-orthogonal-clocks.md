# Matched Clocks for Physical Geodesic Right Joins

The regular arc body admits two short routes that share endpoints, total induced length and the product of their leg overlaps, one with a single right join and one with two. The legs here minimize the induced body metric locally. [Matched inverse-Gauss arcs](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

## Matching the right joins and elapsed time {#ou-induced-geodesic-matched-orthogonal-clocks}

`ARGUED` Write the normal of the regular body as $(\sin\lambda,\cos\lambda\,\omega)$, where $\omega\in S^2$. Set $\ell=1/\sqrt 2$ and $R(\lambda)=\ell\cos\lambda-1/2$. The round normal metric is $d\lambda^2+\cos^2\lambda\,g_{S^2}$, and the actual metric pulled back by the inverse Gauss map is $\ell^2d\lambda^2+R(\lambda)^2g_{S^2}$. Take the acute angles $tA,tB,tC$ and $a_t,b_t$ of the cited equal-overlap construction, with $A,B,C>0$, $C$ largest and $(A+B+C)^2\le 2(A^2+B^2+C^2)$. The limiting pair angles are $a=\lim a_t/t$ and $b=\lim b_t/t$. Use the same normal endpoints, with the latitude axis mounted at angle $\vartheta$ as in that construction.

Retain all three-leg vertices. Its middle leg runs on the waist and is an induced geodesic. For each outer leg, reflection in the great circle of its two angular endpoints fixes the unique short physical geodesic. Its angular tangent line at the waist therefore agrees with that of the inverse-Gauss normal leg. Each line is perpendicular to the middle leg's tangent, and the meridian is orthogonal to the angular plane. The triple retains both exact right joins.

For the pair, put $P=\cos(tA)\cos(tB)\cos(tC)$ and $D=(N_3-PN_0)/\sqrt{1-P^2}$. Keep the intermediate normal $N'=\cos a_t N_0+\sin a_t W$ on the circle defined by $|W|=1$, $W\perp N_0$ and $W\cdot D=\cos b_t\sin a_t/\sqrt{1-P^2}$. Moving on this circle preserves the two leg overlaps exactly. Set $F=A\cos\vartheta+C\sin\vartheta$, $L^2=a^2+b^2$, and let $K$ be the latitude axis. At $t=0$ the two normal meridional velocity components approach $k_1=W\cdot K$ and $k_2=(F-a k_1)/b$. Both limiting directions have normal unit norm and are perpendicular, so their actual dot product is $(\ell^2-R(0)^2)k_1k_2$. The old mounting has $k_1=0$ and $k_2=F/b>0$. The equation $k_1=0$ cuts the circle transversely since the minimum squared norm of a solution of $W\cdot D=a/L$ and $W\cdot K=0$ is $a^2/(L^2-F^2)<1$ near the old length-matching root.

The dot product of the joining physical velocities, each divided by $t$, is analytic at $t=0$. This follows from analyticity of the short exponential map and its local inverse, since every endpoint difference is $t$ times an analytic function with nonzero leading vector. The preceding transverse derivative lets the implicit function theorem give an exact right join of the physical pair. The sum of its normal endpoint angles and the product of its overlaps stay matched to the triple. The physical lengths divided by $t$ are analytic as well, and their triple-minus-pair difference at $t=0$ is the weighted chord length difference $H(\vartheta)$ of the cited construction. Its simple zero gives a second implicit function step, making the total physical lengths equal for every sufficiently small $t>0$. At common subluminal constant speed these paths give equal elapsed and proper times in the ultrastatic metric.

In a common waist chart both Christoffel symbol arrays vanish at the base and are $O(t)$ on the short legs. The normal and physical geodesics with fixed endpoints have coordinate speeds $O(t)$ on a unit parameter interval. Thus their coordinate difference and its first derivative are $O(t^3)$, from integrating the $O(t^3)$ second derivatives. The physical right condition for the old pair has error $O(t^2)$ after scaling velocities by $1/t$. Transversality shifts the joining normal by $O(t^3)$. The mounting angle shifts by $O(t^2)$, since the normalized length difference changes by this order. The resulting short closed routes, each closed along its own common endpoint chord, admit a comparison homotopy of swept area $O(t^4)$. Parallel identification along the basepoint track and the curvature variation formula then give an $O(t^4)$ difference of their signed lifts. Therefore the relative signed lift still has distance of order $t^2$ from the central signs. Each closed lift $q=1+O(t^2)$ has normalized rotation trace $1-(4/3)|\Im q|^2$, so the trace gap retains its leading term $(ABC(A+B+C)/6)t^4$ with an $O(t^6)$ error.

### First arrival for one inverse gate and two forward gates {#ou-native-inverse-two-step-arrival}

`MODEL` Use a native bilateral letter of Quantum Geometry §38.18, $G(q)=u_aq\bar u_b$, and realize each edge by the minor round arc of the unit quaternion sphere. Use light speed one in the static-product clock. Both factors have real part $1/2$, so $u_a^3=u_b^3=-1$ and $G^3=I$. One inverse and two forward gates therefore have a common signed endpoint. Independent conjugation reduces the factors to $e^{i\pi/3}$. The action then fixes the real $1,i$ plane and rotates the $j,k$ plane by $2\pi/3$.

`ARGUED` If the squared mass in the fixed plane is $z$, each of the three pairwise overlaps in $(q,Gq,G^2q)$ is $c=(3z-1)/2$. For a nonfixed input the two routes have positive lengths $\ell$ and $2\ell$, with $\ell=\arccos c$. At $z=1/3$ all three states are orthogonal. At a common constant moving speed both coordinate and proper times double along the longer route. At an acute overlap $0<c<1$, the endpoint log clock agrees and the sum of the individual edge log clocks doubles.

Allow separate schedules with speed in $[0,V]$, $0<V<1$, including waiting at the start, and fix the common first arrival time $T$. A route of length $L$ is feasible for $T\ge L/V$. Its exact range of terminal proper times is
$$
\left[T-d_V L,\sqrt{T^2-L^2}\right],\qquad
d_V=\frac{1-\sqrt{1-V^2}}{V}.
$$
Jensen's inequality for $\sqrt{1-v^2}$ gives the upper endpoint at constant speed. Its chord on $[0,V]$ gives the lower endpoint by waiting at the start, then traveling at $V$. Interpolating the speed functions preserves total length and the cap, and they stay positive on a final interval. The proper time therefore covers the whole displayed range with first arrival at $T$.

The two ranges meet precisely when $T-d_V\ell\le\sqrt{T^2-4\ell^2}$, giving the sharp common coordinate and proper arrival threshold
$$
T\ge\frac{4+d_V^2}{2d_V}\ell .
$$
The right-hand side exceeds $2\ell/V$ and tends to $5\ell/2$ as $V$ increases to one. To attain equality of the clocks, move along the longer route at $2\ell/T$. On the short route put $b=(T-\sqrt{T^2-4\ell^2})/\ell$ and $v=2b/(1+b^2)$. Wait at the start for $T-\ell/v$, then travel at $v$. The threshold ensures $0<b\le d_V$ and $v\le V$. Since $b\ge2\ell/T$ and $v\ge b$, this wait is nonnegative. Both first arrivals occur at $T$ and both proper times equal $\sqrt{T^2-4\ell^2}$. In an induced-body experiment the same timing calculation uses the two lengths in the induced spatial metric.

`CERT` For the seed $q=1$ the overlap is $1-h/2$, where $h$ is the number of differing address signs. The replay checks all native letters, several rational preparations and the algebraic threshold.

~~~sh
python3 books/omega-unification/replay/native-inverse-two-step-clock-certificate.py
~~~

### Timing a native orthogonal triple with a fixed Hamiltonian {#ou-native-autonomous-orthogonal-clock}

`MODEL` Give the complexified quaternion state space a calibrated time-independent Hermitian Hamiltonian. Let $W>0$ bound its spectral diameter, and let $t$ denote laboratory time in $U(t)=e^{-itH/\hbar}$. For the native order-three letter above choose $q$ so that $q,Gq,G^2q$ are mutually orthogonal. Each minimum below ranges over Hamiltonians satisfying the same bandwidth cap. Choose a time-independent generator separately for each task and, when switching is allowed, separately for each leg. A generator for which $q$ is an eigenvector leaves its ray fixed. One example of the native triple is $q=1$, $u_a=(1+i+j+k)/2$ and $u_b=(1-i-j+k)/2$, for which the successive signed states are $1,j,-i,1$. An endpoint transfer only specifies $q\mapsto G^2q$. Specifying the inverse gate also prescribes its action on the other inputs.

`ARGUED` One orthogonal transfer requires $t\ge\pi\hbar/W$. Center the occupied energies at the middle of their range. For $Wt/\hbar<\pi$ all centered spectral phases have positive real part, so their weighted sum cannot vanish. In the plane of $q,G^2q$, the Hamiltonian $i(W/2)(|G^2q\rangle\langle q|-|q\rangle\langle G^2q|)$ attains the bound, including the endpoint sign. For a single Hamiltonian producing three pairwise orthogonal states at $0,t,2t$, the stronger sharp bound is $t\ge4\pi\hbar/(3W)$. To see this, let $x$ be the centered energy times $t/\hbar$, sampled with the input state's spectral weights. Orthogonality gives $\mathbb E e^{-ix}=\mathbb E e^{-2ix}=0$, hence $\mathbb E\cos x=0$ and $\mathbb E\cos^2x=1/2$. If $Wt/\hbar\le4\pi/3$, put $a=\cos(Wt/(2\hbar))$. Then $a\le\cos x\le1$ gives
$$
0\le\mathbb E[(\cos x-a)(1-\cos x)]=-1/2-a .
$$
Thus $a\le-1/2$. At equality the occupied phases are $0,\pm2\pi/3$ after centering, with total weight $1/3$ each by the first complex moment. Conversely these weights give both cancellations. This characterizes saturation, including degenerate energy eigenspaces. A test for each of the two consecutive overlaps measures the same first moment. Testing the overlap of the initial and final states also checks the second moment.

Implementing the inverse gate on this input's three-dimensional cyclic subspace therefore takes at least $4\pi\hbar/(3W)$, since repeating the same evolution samples the orthogonal triple in reverse order. The cyclic shift and its inverse have eigenvalues $1,e^{2\pi i/3},e^{-2\pi i/3}$. Assign energy $0$ to phase $1$, $-W/2$ to phase $e^{2\pi i/3}$, and $W/2$ to phase $e^{-2\pi i/3}$. The remaining fixed direction also has zero energy. Exponentiation realizes each entire gate at the bound. Two identical forward steps reach the same endpoint in a minimum total time of $8\pi\hbar/(3W)$. The shortest endpoint-only transfer, whole inverse gate and repeated forward gate thus take $1,4/3,8/3$ in units of $\pi\hbar/W$. For two separately controlled orthogonal transfers through the same middle state, the single-transfer bound is attainable on each leg, giving $2\pi\hbar/W$ in total. These minima constrain gate actions and sampled states. For a guided material route, specify the spatial trajectory between samples and synchronize the drive to its coordinate time. The carried clock then integrates proper time along that worldline. [Geodesic clocks and the speed schedule](#ou-native-inverse-two-step-arrival) · [N. Margolus and L. B. Levitin, *The maximum speed of dynamical evolution* (1998), §2.2, Eq. (13), orthogonal cycles at fixed mean energy](https://arxiv.org/abs/quant-ph/9710043) · [Derivation and calibration sources](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355749443)

### Common first arrival with a bound on speed change {#ou-native-inverse-two-step-speed-change}

`ARGUED / CERT` Keep the round short-arc lengths $\ell,2\ell$ with $\ell>0$ and the flat static-product proper-time rate $\sqrt{1-v^2}$. On both routes require $0\le v\le V$ with $0<V<1$ and $|v(t)-v(t')|\le A|t-t'|$ for $A>0$. The bound controls the scalar coordinate speed. Write $d(v)=1-\sqrt{1-v^2}$, $I(s)=\int_0^s d(v)\,dv$ and $s=\min(V,\sqrt{2A\ell})$. With free endpoint speeds the exact earliest common first arrival at equal elapsed proper time is

$$
k=\left(\ell-\frac{s^2}{2A}\right)\frac{d(s)}s+\frac{I(s)}{A},\qquad
T_A=\frac{4\ell^2+k^2}{2k}.
$$

The short route maximizes its proper-time deficit by waiting at the start, ramping from zero to $s$ at slope $A$, and holding at $s$ through arrival when there is distance left. Increasing rearrangement preserves elapsed deficit, length and the speed-change bound. Crossing any two attained speed levels requires time at least their difference divided by $A$, so the increasing quantile function is still $A$-Lipschitz. Against the proposed schedule, the difference of any increasing speed crosses at most once from positive to negative. Before the ramp the proposed speed is zero, within the ramp its derivative is $A$, and any final plateau is at $V$. The convexity of $d$ bounds the deficit difference on both sides by the speed difference times $d'$ evaluated at the crossing speed. The integral of the speed difference is zero, proving maximality. The ramp and plateau together fit once $T\ge\ell/s+s/(2A)$.

The long route minimizes its deficit at constant speed and gives $T-\sqrt{T^2-4\ell^2}$. The short constant speed has smaller deficit. Interpolate between that short constant schedule and its maximizing schedule to obtain exactly the long deficit whenever it is at most $k$. Solving gives $T\ge T_A$. There is room for the ramp at the threshold since $k\le\ell s$ implies $T_A\ge2\ell/s$. Below the ramp footprint, either the long route exceeds the speed cap or $s<V$ and $T<\sqrt{2\ell/A}$. In the latter case every short schedule satisfies $\max v\le\ell/T+AT/2<2\ell/T$ by integrating its Lipschitz lower bound from a peak. Since $d(v)/v$ is increasing, its deficit is less than half the minimum long-route deficit. These schedules first reach the common endpoint at the end of their assigned time.

With both endpoints at rest, let $K$ denote the short maximal deficit, given by the same $k$ formula with $A/2$ in place of $A$. Each attained speed interval is now crossed twice, so the increasing rearrangement has slope bound $A/2$. The bound is attained by waiting, ramping up, holding if needed, and ramping down to rest precisely at arrival. For a length $L$, the rest schedule minimizing the deficit at a given time is $\min(C,At,A(T-t))$. Its plateau speed satisfies $T=L/C+C/A$ and $C\le\min(V,\sqrt{AL})$. Use the tangent of $d$ at $C$ to compare any competitor with this schedule. On the endpoint ramps both speeds are at most $C$, and the ramp bounds the competitor from above. On the plateau the tangent inequality is immediate. Integrating proves the minimum is

$$
D_L(C)=L d(C)/C-[Cd(C)-2I(C)]/A.
$$

The rest-to-rest threshold is $2\ell/C_*+C_*/A$, where $D_{2\ell}(C_*)=K$. The function $D_L$ is strictly increasing below its maximal feasible plateau speed, since its derivative is $(Cd'(C)-d(C))(L/C^2-1/A)$. Its value tends to zero as $C$ tends to zero. At the minimum feasible long-route time it equals the largest deficit for length $2\ell$, greater than $K$. If the long route must also stop at its join, its two lengths are both $\ell$. The minimal deficit as a function of time is strictly convex, with derivative $d(C)-Cd'(C)$ increasing in time. The optimal allocation is equal time in both legs. The sharp threshold in that case is $2(\ell/C_*+C_*/A)$ with $D_\ell(C_*)=K/2$.

### Recovering the arc length and slew from the first-arrival clocks {#ou-native-slew-two-clock-inverse}

`ARGUED` In the free-endpoint comparison above, record the earliest common matched first-arrival time $T$ and the supremum $G$ of the absolute proper-time difference over its entire history. With the speed cap $V$ fixed, the two readings determine the arc length $\ell$ and scalar slew bound $A$. Write $x=A\ell$, $s=\min(V,\sqrt{2x})$, $u=2\ell/T$, and $J(u)=ud(u)-I(u)$. At the threshold the long speed is uniquely constant by strict Jensen. Equality in the short one-crossing argument fixes its speed distribution to the waiting atom, the full ramp on $[0,s]$, and the cap plateau if present. A passage across the whole ramp exhausts its occupation time and saturates the Lipschitz bound. The descending orientation leaves a final stationary interval, so first arrival selects the rising orientation.

The history difference increases until the short speed first reaches $u$ and decreases to zero afterward. Its exact maximum is $G=d(u)(T-\ell/s-s/(2A))+J(u)/A$. The measured ratio $R=G/T$ is a function of $x$ alone. When $s=\sqrt{2x}$, put $m=I(s)/s^2$. Then $u=2m/(1+m^2)$ and $R=d(u)(1-u/s)+uJ(u)/s^2$. The positive power series of $d(v)/v^2$ gives $I(s)/s^3\le I(1)=1-\pi/4<1/4$, so $u<s/2$. Also $m$ increases strictly, since $s d(s)>2I(s)$. The partial $s$ derivative of $R$ is $u[d(u)-2J(u)/s]/s^2>0$. Writing $r=u/s$, the partial $u$ derivative is at least $d'(u)(1-r)^2+J(u)/s^2>0$ by $d(u)\le ud'(u)$. Consequently $R$ strictly increases in the uncapped regime.

With $s=V$, define $e=d(V)/V$ and $E=(V/2)d(V)-I(V)$. The threshold obeys $2d(u)/u=e-E/x$, and

$$
 R=d(u)(1-u/(2V))+\frac{uF(u)}{2x},\qquad F(u)=J(u)-(V/2)d(u).
$$

The bound $u\le 4e/(4+e^2)$ and the identity $V=2e/(1+e^2)$ give $u/V<4/5$. Using $d(u)\le ud'(u)/2$ and $2x\ge V^2$ gives $R_u\ge(2/5)d'(u)$. Indeed the coefficient lower bound is $1-3r/4+u(u-3V/4)/(2x)$ with $r=u/V$. For $r\le3/4$ it is at least $1-3r/2+r^2$ and for $r\ge3/4$ it is at least $1-3r/4$. The log slope $v d'(v)/d(v)$ is at most $8/3$ for $v\le u$. Thus $I(u)\ge3u d(u)/11$, yielding $F(u)\le(9/110)Vd(u)$. Since $d(u)/d(V)\le(u/V)^2$ and $E\ge Vd(V)/6$, this gives $F(u)<2E/5$. Differentiating the threshold equation now yields

$$
 \frac{dR}{dx}=\frac{u}{2x^2}\left[\frac{EuR_u}{ud'(u)-d(u)}-F(u)\right]>0.
$$

The two formulas agree at $x=V^2/2$. Inverting $R$ thus gives $x$ throughout the admissible image. Put $\kappa=k/\ell$ from the threshold formula and recover $\ell=2\kappa T/(4+\kappa^2)$ and $A=x/\ell$.

For $x\downarrow0$, the substitutions $I(s)\sim s^3/6$ and $u\sim s/3$ give $T\sim3\sqrt{2\ell/A}$ and $G\sim(20\sqrt2/81)\sqrt A\,\ell^{3/2}$. The product $TG\sim(40/27)\ell^2$ eliminates the unknown slew at leading order. By the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), each nontrivial zeta zero at positive height has the form $\rho=1/2+i\gamma$. With the route calibrated by $\ell=\arctan(1/(2\gamma))$, the product satisfies $TG\sim(10/27)\gamma^{-2}$ as $\gamma\to\infty$. Along large heights with fixed positive $A$, the joint inverse amplifies additive time and history-gap errors by respective powers $\gamma^{3/2}$ and $\gamma^{5/2}$. This follows by differentiating the analytic expansions after extracting their leading powers, which give $d\log\ell=(d\log T+d\log G)/2+O(x)(|d\log T|+|d\log G|)$ and $d\log\gamma/d\log\ell\to-1$.

### A rate-of-change cap at a fixed arrival time {#ou-induced-geodesic-symmetric-speed-band}

The [two rational approximants](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-rational-swapped-closure) in §H.2.3 can match proper time by varying speed over a common coordinate duration $T$. `ARGUED` In the same ultrastatic model, let $v_l$ be the long route's constant speed and $v_s$ be the short route's mean speed, with $0<v_s\le v_l<c$. Confine the latter to $[v_s-a,v_s+a]\subset(0,c)$ with $a>0$. Suppose the endpoints have free speeds and the short route's speed is $A$-Lipschitz in coordinate time, with $A>0$. Put $b=\min(a,AT/2)$ and $f(v)=\sqrt{1-v^2/c^2}$. The least average proper-time rate on the short route is

$$
m_A=\frac1{AT}\int_{v_s-b}^{v_s+b} f(v)\,dv+
\left(\frac12-\frac b{AT}\right)\bigl(f(v_s-b)+f(v_s+b)\bigr).
$$

An attaining schedule rises from $v_s-b$ to $v_s+b$ at slope $A$ and spends half of the remaining time at each endpoint speed. To see why it is optimal, first rearrange any admissible schedule by increasing speed. Crossing any two speeds in its range takes at least their difference divided by $A$, so the increasing quantile remains $A$-Lipschitz. The attaining schedule minus this quantile is nonpositive on its lower plateau, nonnegative on its upper plateau, and nondecreasing over the ramp. If the schedules differ, compare the derivatives of $f$ at their crossing speed. Both speeds lie below that value before the crossing and above it afterwards. By concavity, the difference in their $f$ values on either side is at most the derivative at the crossing times their speed difference. Integration makes this bound zero because the means agree.

Jensen's inequality makes the constant speed $v_s$ the maximizer. Convex combinations of the minimizing and maximizing schedules keep both the cap and the mean, so exact clock matching is possible precisely when $f(v_l)\ge m_A$. With $a>0$ fixed and $\Delta=v_l-v_s$ approaching zero from above, the least required acceleration $A_{\min}$ satisfies

$$
A_{\min}T=\sqrt{24v_s(1-v_s^2/c^2)\Delta}+O(\Delta^{3/2}).
$$

In this limit the ramp fills the time window. Integrating over its uniform speed interval gives $m_A=f(v_s)+f''(v_s)(AT)^2/24+O((AT)^4)$. Equating it to $f(v_l)$ yields the expansion. The cap here governs the change in speed along a route. Vector acceleration on bends or at right-angle joins also depends on how the direction of travel changes.

### Turn duration under a proper-acceleration cap {#ou-induced-geodesic-vector-acceleration}

`ARGUED` In an ultrastatic product with unit light speed, write $E$ for the spatial unit tangent, $\kappa$ for geodesic curvature, and $\dot v$ for the speed derivative with respect to coordinate time. Covariantly differentiating the four-velocity $\Gamma(\partial_t+vE)$ with respect to proper time gives
$$
a_{\rm prop}^2=\Gamma^6\dot v^2+\Gamma^4v^4\kappa^2.
$$
The temporal and spatial tangential components combine into the first term. The spatial normal component has magnitude $\Gamma^2v^2\kappa$. Suppose $a_{\rm prop}\le a_*$ with $a_*>0$ and a speed of at least $v_->0$, with $\Gamma_-=(1-v_-^2)^{-1/2}$. When parallel-transported back along the path to the start, the tangent moves on the unit tangent sphere at speed $v\kappa$. The angle $\theta$ between the initial and transported final tangents thus bounds the coordinate duration $\Delta t$ by
$$
\Delta t\ \ge\ \frac{\theta\Gamma_-^2v_-}{a_*}.
$$
A planar circular arc of radius $\Gamma_-^2v_-^2/a_*$ traveled at speed $v_-$ attains equality for angles up to $\pi$. On the [spherical fillet](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words), put $b=a_*R\sin\delta$. The acceleration cap and the speed floor require $v_-^2\le v^2\le b/(1+b)$. Such a constant speed exists exactly when $b\ge\Gamma_-^2v_-^2$. As the cut angle $\delta$ tends to zero, the cap alone gives a speed ceiling asymptotic to $\sqrt{a_*R\delta}$. With a fixed positive speed floor, sufficiently small cuts admit no traversal.

## Proper time from two oriented Hopf axes {#ou-two-axis-proper-time}

`ARGUED` Two calibrated nonparallel oriented body axes $m,n$ determine the spatial rotation of a spinor from their Hopf vectors. Form the frame $m,(n-cm)/\sqrt{1-c^2},(m\times n)/\sqrt{1-c^2}$ with $c=m\cdot n$. The two vectors determine the rotated frame by the same formulas. Given a continuous record and known signed starting spinor, lifting this rotation path recovers the signed trajectory.

For body velocity $\xi=\bar q\dot q$, the stacked report derivative has squared norm $4\xi^{\mathsf T}(2I-mm^{\mathsf T}-nn^{\mathsf T})\xi$. Its weakest singular value is $2\sqrt{\mu}$, with $\mu=1-|c|$, and orthogonal axes maximize it. At a fixed calibrated attitude, the sharp derivative inversion factor is $1/(2\sqrt\mu)$. For two spinors $p,q$, put $d=\min(|p-q|,|p+q|)$. Their stacked chord $E$ is at least $2\sqrt\mu\,d\sqrt{1-d^2/4}$, also sharply. With the same signed start and a uniform report discrepancy $\epsilon<2\sqrt\mu$, their signed trajectories stay on the near branch and $\|p-q\|_\infty\le\rho=\sqrt{2-2\sqrt{1-\epsilon^2/(4\mu)}}$. [Two-axis derivation and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302297755)

### Finite readings and signed lift choices {#ou-two-axis-sampled-proper-time}

`ARGUED` Let $R_j$ be the exact rotations at sample times $T_j$ in the static product spacetime, with speed cap $0<v<1$. The known signed start and any prescribed signed end must project to the corresponding samples. Put $\Delta_j=T_j-T_{j-1}$. A candidate signed sequence of sample lifts, with consecutive spherical distances $d_j$, is feasible exactly when $d_j\le v\Delta_j$ for every $j$. Its exact proper-time interval is

$$
\left[\sqrt{1-v^2}\sum_j\Delta_j,\ \sum_j\sqrt{\Delta_j^2-d_j^2}\right].
$$

Shortest arcs at constant speeds attain the upper endpoint. Append finite retracings and reparametrize at constant speed on each interval to reach the other values. With no prescribed terminal sign, choose the nearer lift on each edge, at distance $a_j=\theta_j/2$ for the principal relative rotation angle $\theta_j$. If any nearer lift violates the speed cap, the samples are infeasible. When all nearer lifts are feasible, the opposite terminal sign requires an odd number of alternate choices at distances $b_j=\pi-a_j$. That sign is feasible exactly when at least one edge satisfies $b_j\le v\Delta_j$. Its maximum proper time is the near-sequence maximum less the smallest penalty $\sqrt{\Delta_j^2-a_j^2}-\sqrt{\Delta_j^2-b_j^2}$ among those edges. With fixed total duration and all samples equal to one signed spinor, the interval between stationary motion and speed-cap retracings keeps its full width at any finite sample count. [Exact finite-sample interval and review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302432737)

### Sampling with bounded velocity variation {#ou-two-axis-finite-stability}

`ARGUED` Suppose the trajectories have the same signed endpoints, speed at most $v$ and the sum of their ambient velocity variations at most $B_q$. Let their stacked discrepancies at sample times be at most $\epsilon<2\sqrt\mu$, and let $\Delta$ be the largest sample gap. The signs agree at the samples when $2v\Delta<\pi-4\arcsin(\rho/2)$, since an opposite sign requires more relative travel across an interval. Comparison with the nearer sample gives uniform signed chord at most $\rho+v\Delta$. The Hessian of $\sqrt{1-|u|^2}$ on the velocity ball has norm at most $(1-v^2)^{-3/2}$. Interpolating the velocities and integrating by parts with matched endpoints gives

$$
|\tau(p)-\tau(q)|\le\frac{(\rho+v\Delta)B_q}{2(1-v^2)^{3/2}}.
$$

For two trajectories compatible with the same noisy readings of error at most $\eta$, use $\epsilon=2\eta$. Even with exact samples, retracing in one gap at a fixed speed $w\in(0,v]$ loses $\Delta(1-\sqrt{1-w^2})$ in proper time relative to rest and costs at most $4w+w^2\Delta$ in velocity variation. For any fixed positive variation budget, a sufficiently small fixed $w$ attains first order in the gap size. [Finite-sampling stability and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302568438)

The sign bound is sharp at fixed tolerance if the experiment is long enough. Put $\alpha=2\arcsin(\rho/2)$ and let $e$ be a weakest body axis for the two reports. Opposite geodesics $e^{ex}$ and $e^{-ex}$ have report gap $2\sqrt\mu|\sin 2x|$. A single gap can run at speed $v$ from $x=\alpha/2$ to $x=(\pi-\alpha)/2$ in time $(\pi-2\alpha)/(2v)$, reaching the other signed branch with optical discrepancy $\epsilon$ at both sampled endpoints. Reversing this passage and joining both ends to $x=0$ gives common signed endpoints. The minimal laboratory duration for such an opposite-sign sample to occur is $(\pi-\alpha)/v$, since the relative spherical distance must rise to at least $\pi-\alpha$ and return at speed at most $2v$. [Sharp sign and duration thresholds](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302691210)


Once the pointer readings agree, one can still compare the clock rates on each side of a turn. Suppose the two routes are observations of one piecewise smooth timelike worldline. At a join where the first observer's unit four-velocity is continuous and the second observer makes a right turn at positive speed, how fast can the source clock run? Allow both observations to be smooth Lorentzian submersions with spacelike fibers, even when space and time coordinates mix. Write $a_-,a_+$ for the first observer's proper time per unit source proper time just before and after the turn. Splitting the unit source tangent into horizontal and vertical components gives $a_\pm\ge1$. In the hyperboloid of future unit tangents, the distance of each source velocity from its normalized horizontal projection is $\operatorname{arcosh}a_\pm$. The two projections on the first side coincide. On the second side projection contracts hyperbolic distance, so the observed rapidity jump $\chi$ satisfies $\chi\le\operatorname{arcosh}a_-+\operatorname{arcosh}a_+$.

At least one of the two rates reaches $\cosh(\chi/2)$. For a right turn at speed $\beta$ in units of light speed in the same inertial frame, $\cosh\chi=(1-\beta^2)^{-1}$. At $\beta=3/5$ the sharp factor is $\sqrt{41/32}$. A flat source attains it by hiding the difference of the two four-velocities from the first observer. By one-sided continuity, the first observer accumulates strictly more proper time than the source over the journey. The two observed clocks can still have equal totals. Bringing the second observer smoothly to rest at the turn gives $\chi=0$ and removes this constraint. [Sharp clock-rate bound at an unmatched spacetime turn](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7354016492)

Requiring the two observed clocks to agree separately before and after the corner puts a limit on the visible speed. Denote the one-sided rates of observed proper time per unit source proper time by $a_-,a_+$ for the smooth observer and $b_-,b_+$ for the turning observer. Allow $1/K\le a_i/b_i\le K$ on each side, with $K\ge1$, and put $S=\sinh(\chi/2)$. A finite-rate local source exists exactly for $S<K$. The smallest possible maximum of the four rates is $\max\{\sqrt{1+S^2},(1-S^2/K^2)^{-1/2}\}$. Project each source four-velocity orthogonally onto the two observation spaces. The vertical remainders are spacelike. Comparing their inner products across the corner gives $S^2\le\max_i(a_i^2-1)/b_i^2$. Equal rates on both sides attain the bound with two different spacelike projection normals.

For exact clock synchronization set $K=1$. A right-angle turn at constant speed in one static frame requires $\beta<\sqrt{2/3}$. At $\beta=3/5$ the two observed clocks must run at least $\sqrt{32/23}$ times as fast as the source clock on one side. A flat five-dimensional spacetime attains this value at the event. The ratio concerns the instantaneous rates on either side of the corner. Rates along two routes can vary even when the totals agree. [Sharp synchronization bound, equality geometry and computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356907131)
## Measuring angular circulation with actual geodesic legs {#ou-induced-geodesic-angular-circulation}

`MODEL / ARGUED` Use the regular boundary metric $f(u(x))^2(dx^2+g_{S^2})$, where $dx=du/f(u)$, and a scalar clock increment $dF+\beta$ with $\beta$ an angular one-form independent of $x$. The clock has no extra reading at a turn. Each leg is now a geodesic of the induced metric, with increasing $x$ and angular speed $|dn/dx|\le M$. For any $M>1$, one-join and two-join routes can detect $d\beta$ on an arbitrarily small angular triangle. This uses the same circulation integral as the constant-angular-speed comparison. [Angular clocks on meridian sections](appendix-a-meridian-clock-tomography.md#ou-forward-clock-hemisphere-kernel)

For a leg whose angular direction follows a great circle, the positive magnitude of its Clairaut constant is $p$. Its angular speed is $m_p(x)=p/\sqrt{f(u(x))^2-p^2}$. To give a leg starting at $x_i$ initial speed $s_i$, take $p=f(u(x_i))s_i/\sqrt{1+s_i^2}$. A sufficiently small positive angular length fixes its end by integrating $m_p$ in $x$. Choose a shrinking isosceles spherical triangle with base angle $\theta$ tending to $\theta_0$, where $1<(\cos\theta_0)^{-1/2}<M$. Start the first leg at speed $(\cos\theta_0)^{-1/2}$. At each base vertex, if the incoming speed is $m_{\rm in}$, set the outgoing initial speed to $1/(m_{\rm in}\cos\theta)$. The actual tangent inner product then vanishes. All three speeds approach $(\cos\theta_0)^{-1/2}$ uniformly as the triangle shrinks, so the legs fit the cap and stay in the regular chart. The angular loop returns to its starting point at the end of a positive $x$ span $D$.

For the one-join route, follow one great circle out and back over the same span $[x_0,x_0+D]$. At a proposed join $y$, give both legs the Clairaut magnitude $p_y=f(u(y))/\sqrt2$. Their angular velocities at $y$ are opposite unit vectors and the join is right. The two unsigned angular lengths are $\int_{x_0}^y m_{p_y}(x)\,dx$ and $\int_y^{x_0+D}m_{p_y}(x)\,dx$. For small $D$ they are continuous in $y$. Their difference changes sign between the two span endpoints, so some interior join gives equal angular lengths. Its two speeds approach one uniformly as $D$ tends to zero. The out-and-back angular integral cancels. The two readings differ by $\int_{\triangle}d\beta$, which after division by the oriented area recovers the curvature density as the triangle shrinks.

At $M=1$, a right join forces both angular speeds at the join to equal one, so both Clairaut magnitudes equal $f(u(y))/\sqrt2$. The cap would require $f(u(x))\ge f(u(y))$ on both sides of $y$. The regular arc body has $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$, with a single strict maximum and no local minimum. Thus no two forward geodesic legs of positive widths can make a right join at this cap. [Geodesic construction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349248557)

### Available geodesic span near the unit angular speed cap {#ou-induced-geodesic-angular-cap-scale}

`ARGUED` Write $F(x)=f(u(x))$ and take $1<M\le2$. In the isosceles angular triangle, let the two equal sides have angular length $r$ and the vertex angle be $\pi-2\alpha$, with $\alpha=\tfrac14\arccos(M^{-2})$. For small $r$ the base angle satisfies $\theta<2\alpha$. The target angular speed is $s=(\cos\theta)^{-1/2}\le M^{1/4}$, since $\cos(2\alpha)=\sqrt{(1+M^{-2})/2}\ge M^{-1/2}$. On an actual geodesic leg,

$$
(\log m_p)'=-(1+m_p^2)(\log F)'.
$$

Start at speed $s$. The right-join rule $m_+=1/(m_-\cos\theta)$ reverses the sign of the logarithmic error relative to $s$. Across the three legs this error can grow by at most a constant times $\int|(\log F)'|\,dx$. To see this, estimate first in the speed interval $[1/2,3]$. The angular perimeter is at most $4r$, so its horizontal span is at most $8r$ while the speeds stay in this interval. If the total logarithmic radius drift over that span is at most a sufficiently small constant times $\log M$, the same estimate keeps every speed strictly between $1/2$ and $M$. The three prescribed sides are therefore attainable. The out-and-back reference has unit speed at its right join and obeys the same drift bound. At a fixed start away from the waist, take $r$ to be a sufficiently small constant times $M-1$. At the waist $(\log F)'$ vanishes and the drift is $O(r^2)$, so $r$ can be a small constant times $\sqrt{M-1}$.

Both scales are necessary in this triangle family. Orthogonality and the speed cap force both angular speeds at each join to be at least $1/M$. On each leg the conserved $p$ satisfies $p/F=m/\sqrt{1+m^2}$. If $F$ increases, the radius ratio from an incoming leg's start to its join is at most $M$. If $F$ decreases, the ratio from the join to the outgoing leg's end is at most $M$. In a fixed monotone neighborhood away from the waist, $|(\log F)'|$ is bounded away from zero. The relevant leg has horizontal span $O(\log M)$. Use the first leg in the increasing case and the last in the decreasing case. Both have angular length $r$ and horizontal span at least $r/M$. For a start at the waist, $-(\log F)'(x)\asymp x$. The first join is at horizontal distance at least $r/M$ and the outgoing base leg has span comparable to $r$. Its logarithmic radius drop is at least a constant times $r^2$, giving $r^2=O(\log M)$.

The angular area is still comparable to $r^2\sqrt{M-1}$. If the curvature density has Lipschitz constant $L$ and the reading difference has error at most $\delta$, the balancing radius fits for $\delta\lesssim L(M-1)^{7/2}$ away from the waist and $\delta\lesssim L(M-1)^2$ at the waist. In these ranges one comparison still gives error $O(L^{2/3}(\delta/\sqrt{M-1})^{1/3})$. [Sufficient span and drift](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351037063) · [Necessary span](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351119775)

### How does the span limit affect one circulation reading? {#ou-induced-geodesic-angular-noise-regimes}

`ARGUED` Put $\epsilon=M-1$. The available radius scale $R$ in this family of isosceles geodesic triangles is $\epsilon$ for a start away from the waist and $\sqrt\epsilon$ for a start at the waist. At a fixed radius $r$, the angular projection is the same as for the constant-angular-speed construction. The two indistinguishable curvature pairs therefore give lower bounds of order $Lr$ and $\min(L,\delta/[r^2\sqrt\epsilon])$. Here $L$ bounds the Lipschitz constant of the spherical curvature density and $\delta$ bounds the error in one reading difference. [Two lower bounds for a fixed angular triangle](appendix-a-meridian-clock-tomography.md#ou-forward-clock-angular-join-noise-lower)

When the radius is chosen before taking one reading, the best worst-case pointwise error in this family is of order

$$
\min\!\left\{L,\max\!\left[
L^{2/3}\left(\frac{\delta}{\sqrt\epsilon}\right)^{1/3},
\frac{\delta}{R^2\sqrt\epsilon}
\right]\right\}.
$$

When the balancing radius $(\delta/[L\sqrt\epsilon])^{1/3}$ is available, use it and divide the reading by area. When it exceeds the available scale, use a radius comparable to $R$. The noise term then dominates and its lower bound applies to every smaller admissible radius. In the saturated range, zero mean on the sphere and the Lipschitz bound give $|k(P)|\le\pi L$, so returning zero attains the stated order. The two noise thresholds are $L\epsilon^{7/2}$ and $L\epsilon^{5/2}$ away from the waist, and $L\epsilon^2$ and $L\epsilon^{3/2}$ at the waist. [Available span and single-reading accuracy](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351354220)

### Rates along routes with the same arrival reading {#ou-induced-geodesic-endpoint-rate}

`MODEL / ARGUED` For the actual geodesic routes above, write $m_\triangle(x)$ and $m_{\rm ref}(x)$ for the angular speeds of the triangle and reference routes. As the triangle shrinks, these speeds converge uniformly to $s_0>1$ and $1$, respectively. On sufficiently short routes, $m_\triangle>m_{\rm ref}$ at each common $x$. Both routes have the same causal-coordinate increment $\int dU=U(u(x_0+D))-U(u(x_0))$, with $U=(1+\sqrt2\sin(\sqrt2u))/2$. The rate per unit actual arclength is

$$
\frac{dU}{ds}=\frac{\cos(\sqrt2u)}{\sqrt{1+m^2}}.
$$

The reference route therefore accrues more per unit arclength at the same $x$. Carried clocks can also agree on arrival in a prescribed static metric. Start with $g=-c^2dt^2+g_B$ and give both routes the same sufficiently slow forward schedule $x(t)$, so they depart and arrive together. Their spatial speeds while moving are $\dot x f(u)\sqrt{1+m^2}$. The triangle route moves faster and accrues less proper time over the trip.

Choose a point in the interior of a triangle leg that the reference route misses. The triangle edges use distinct great circles, and the reference route stays on one great circle. Take a smooth nonnegative function $\chi$ supported near this point, with support disjoint from the entire reference route and positive on an open subarc of the triangle route. Use the static metric $g_\lambda=-c^2(1+\lambda\chi)^2dt^2+g_B$, with $\lambda\ge0$. The reference reading is fixed. The triangle reading increases continuously, strictly and without bound as $\lambda$ grows, since the triangle crosses a subarc on which $\chi>0$. Exactly one positive $\lambda$ equalizes the arrival readings. The proper-time rates still differ before either clock reaches the region where the lapse changes. Both clocks are guided along the prescribed routes and schedule. [Endpoint integral and static clock construction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350196988)

### How large a static calibration makes the arrival proper times agree? {#ou-induced-geodesic-lapse-calibration}

`ARGUED` Fix the two routes, their common coordinate schedule $0\le t\le T$, and the local bump $\chi$. Write $\nu_\triangle(t)$ and $\nu_{\rm ref}(t)$ for the spatial speeds in units of $c$. Set $q=\sup_t\nu_\triangle(t)<1$ and $J=\int_0^T \chi(\Gamma_\triangle(t))\,dt>0$. At unit lapse the reference clock leads by

$$
\Delta_0=\int_0^T
\frac{\nu_\triangle^2-\nu_{\rm ref}^2}
{\sqrt{1-\nu_{\rm ref}^2}+\sqrt{1-\nu_\triangle^2}}\,dt.
$$

Write $\chi_\triangle=\chi\circ\Gamma_\triangle$. Differentiating the triangle clock's proper time gives
$$
\tau_\triangle'(\lambda)=\int_0^T
\frac{\chi_\triangle(1+\lambda\chi_\triangle)}
{\sqrt{(1+\lambda\chi_\triangle)^2-\nu_\triangle^2}}\,dt .
$$

For $\lambda\ge0$, the factor multiplying $\chi_\triangle$ lies between $1$ and $1/\sqrt{1-q^2}$. Integrating from zero to the parameter $\lambda_*$ that aligns the two clocks gives
$$
\frac{\sqrt{1-q^2}\,\Delta_0}{J}
\le \lambda_*\le \frac{\Delta_0}{J}.
$$

Take the common linear schedule $\dot x=D/T$ and hold $x_0,T,c$ fixed as the triangle shrinks. The two angular speeds converge uniformly to $s_0>1$ and $1$, respectively. Then $q\to0$ and $\Delta_0/D^2\to f(u(x_0))^2(s_0^2-1)/(2c^2T)$. If the bump scales with the route so that $J/T\to\bar\chi>0$, then
$$
\frac{\lambda_*}{D^2}\longrightarrow
\frac{f(u(x_0))^2(s_0^2-1)}{2c^2T^2\bar\chi}.
$$

The required lapse amplitude therefore shrinks with the square of the common span. Its coefficient is set by the route speeds and the time spent in the bump. [Finite-span bound and scaling derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350431817)

## Endpoint residual and clock range for two local right angles {#ou-two-local-right-turn-clock}

`ARGUED` Take the three short arc lengths in $0<a_j<\pi/2$. Suppose a three-leg route has right angles at its two adjacent turns. Write $s_j=\cos a_j$ and let $u=q_0-s_1q_1$, $w=q_3-s_3q_2$. The two right angles give $q_0\cdot q_2=s_1s_2$ and $q_1\cdot q_3=s_2s_3$. Thus $u,w$ lie in $\operatorname{span}(q_1,q_2)^\perp$, and the endpoint residual is

$$
q_0\cdot q_3-s_1s_2s_3=u\cdot w.
$$

After replacing the first two legs by their direct arc, the unnormalized tangents at $q_2$ pointing toward $q_0$ and $q_3$ also have inner product $u\cdot w$. The remaining turn is therefore right exactly when $u\perp w$. For $q_0\cdot q_3>0$, use the clock $T(x)=-K\log\cos x$ with $K>0$. The sum of the three leg readings minus the direct reading is

$$
K\log(1+\eta\cos\theta),\qquad
\eta=\frac{\tan a_1\tan a_3}{\cos a_2},
$$

where $\theta$ is the angle between $u$ and $w$, and the clocks agree at $\cos\theta=0$. For fixed leg lengths the middle two vertices have a two-dimensional orthogonal complement, so every $\theta$ can be realized. If $\eta<1$, the exact range of the time difference is $[K\log(1-\eta),K\log(1+\eta)]$. If $\eta\ge1$, the exact range with positive endpoint inner product is $(-\infty,K\log(1+\eta)]$. [A native rotor phase witness](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300944226)

### The two one-corner coarsenings and their transported frames {#ou-two-coarsenings-clock-and-frame}

[The two one-corner coarsenings and their transported frames](appendix-a-two-coarsenings-clock-and-frame.md)

## Equal arrival readings with reflected lapse profiles {#ou-induced-geodesic-reflected-lapse}

`ARGUED` Take $X=1$, $M=Y=1/10$ in the normal-coordinate construction. Write $\Gamma_1=A\to K\to D$ for the route with one right join and $\Gamma_2=A\to B\to C\to D$ for the route with two. At every sufficiently small scale they share endpoints and total induced length $L$. On each route the product of the positive leg overlaps equals $N_A\cdot N_D$, where $N$ is the Gauss normal. Each leg minimizes the spatial metric $g_B$ in a strongly convex neighborhood. [Equal travel time along intrinsic geodesics](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

In the rescaled waist coordinates (meridian, $X$-axis, $Y$-axis), the limiting forward leg vectors of $\Gamma_2$ are $(0,-1,0)$, $(M,0,0)$ and $(0,0,Y)$. Their sum is the total chord $d=(M,-1,Y)$. The leg vectors of $\Gamma_1$ are $d-(0,q)$ and $(0,q)$, where $q=(q_X,q_Y)$ is angular and $x=|q|$. The first leg has meridian component $M$, so the departure tangents are noncollinear. Orthogonality gives $|q|^2=(-1,Y)\cdot q$. Choose the branch through $q=(0,Y)$ at $x=Y$. It extends across the interval below since the line $(-1,Y)\cdot q=x^2$ cuts the circle $|q|=x$ transversely for $0<x<|(-1,Y)|$. The limiting length match requires
$$
x+\sqrt{1.02-x^2}=6/5,\qquad x=|q|\in[1/10,1/2].
$$
Squaring gives $(x-3/5)^2=15/100$, with the unique root $x=(6-\sqrt{15})/10$ in this interval. A nonzero $q$ parallel to the $Y$-axis would have $q_Y=Y=1/10$, whereas $x>1/10$. The exact matches on this branch approach that root, since every limit point of their length parameters solves the same equation. Thus the arrival tangents are noncollinear in the limit as well.

**Can one projection apparatus cover the entire journey?** Synchronize the one-join and two-join waist routes at constant unit arclength speed in the tangent-space limit. The three legs of the two-join route have lengths $1,1/10,1/10$ and run in an angular direction, the meridian direction and a second angular direction. The one-join route starts with a leg of length $a=(6+\sqrt{15})/10<1$, then follows an angular leg to the common endpoint. Over the arclength interval $(1,1.1)$, one observer moves along the meridian and the other moves in an angular direction. Suppose each observation slice is an isometrically embedded Euclidean three-space and their cross-projection preserves the meridian and angular subspaces. The two observed unit velocities then give orthogonal ambient directions. The common source velocity has component one along both, so its magnitude is at least $\sqrt2$. A single curve in the product space tracks both routes and attains this lower bound in the interior of every leg.

At least six ambient dimensions are necessary. During the last leg of the one-join route, the two-join route takes all three of its independent velocity directions. If the two slices intersect in a line, the meridian and angular registration allows a common line to be chosen purely meridional or purely angular. The three velocities would have to give the same component on it. A meridian line reads zero on the two angular legs and unit absolute value on the meridian leg. A common angular line would have to be perpendicular to both independent angular directions. With unrestricted cross-projection, five dimensions suffice and the optimum peak speed is $\sqrt{5/3}$. These statements concern the entire constant-speed limiting polygons. For the short physical waist routes, the Riemannian product of the body with itself also projects exactly onto both routes. If the two observers share coordinate time with the source, its extra spatial speed enters its proper-time rate. [Full-route common projections, sharp speeds and clock conditions](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353742141)

If the spacetime projections can mix time and space, how fast must the observed clocks run relative to the source clock to remain synchronized on every leg? In a flat tangent space with one time dimension, take two fixed linear semi-Riemannian submersions with spacelike kernels. Each instrument uses the same linear map on every leg, so its vertical velocities can be compared in a single kernel. Use observed proper time as the common parameter. Both observers have speed $0<\beta<1$ in their respective static frames. Set $C=(1-\beta^2)^{-1}$. The last leg of the single-turn route overlaps each of the three independent directions of the other route for a positive interval. In these intervals the first instrument reads a constant four-velocity. The corresponding three vertical parts of the source velocity have pairwise squared distance at least $2(C-1)$, since the second instrument projects each difference onto the difference of the corresponding observed four-velocities. The variance identity about the centroid gives at least one squared norm of $r^2=2(C-1)/3$ or more.

A six-dimensional spacetime attains the bound. The two instruments share a timelike axis and one unused spatial axis, and each has its own spatial plane. Center an equilateral triangle of circumradius $r$ at the origin of each plane. Use two vertices in one plane and three in the other as spatial components, all with time component $\sqrt{1+r^2}$. These vectors reproduce the inner products within each observed set. Combining the two spatial components gives a source velocity on every leg. The smallest peak observed-to-source clock ratio is $1/\sqrt{1-r^2}$, and a timelike traversal requires $\beta<\sqrt{3/5}$. At $\beta=3/5$ the full four intervals require a ratio of $\sqrt{8/5}$. The second instrument resolves two independent velocity differences in the kernel of the first, so six is also the minimum spacetime dimension here. [Projection construction, sharp bound and measurement error](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7357142217)

Does the six-dimensional construction extend to the curved waist when the observation maps must also project freely falling paths to freely falling paths with the same affine parameter? Take the same spatial speed $\beta$ in both ultrastatic waist spacetimes and require their observed clocks to agree throughout. Give the source one time direction and let each observation map $\pi_i$ be a semi-Riemannian submersion. Preserving free fall in this sense gives $\nabla d\pi_i=0$, since testing accelerations on an open cone of timelike velocities at each point determines the full symmetric bilinear tensor by polarization. The horizontal lift of each instrument's three-dimensional spatial distribution is then parallel. At waist radius $f>0$, the two radial-angular sectional curvatures are $q=2+1/f$ and the angular curvature is $q^2/2$. The three nonzero curvature rotations span all infinitesimal rotations on this spatial block and vanish on its orthogonal complement. A second parallel spatial block with a nonzero component in the first must therefore contain that entire three-dimensional rotation space. The blocks coincide or are orthogonal. At a genuine corner in one observation with a smooth velocity in the other, coincident blocks would transmit the same spatial velocity jump to both instruments. The actual pair requires orthogonal blocks.

Including time, the source needs at least seven dimensions. Even if the parallel time axes of the instruments differ, resolve the source velocity along their hyperbolic midpoint and its orthogonal complement, using common observed proper time as parameter. Its time component is at most $\Gamma=(1-\beta^2)^{-1/2}$, while its components in the two orthogonal spatial blocks each have length $\Gamma\beta$. A timelike source thus requires $\beta<1/\sqrt2$. Put one shared static time axis over the spatial product of the two curved waists. Both coordinate projections preserve free fall, and the sharp observed-to-source clock ratio along the full route is $\sqrt{(1-\beta^2)/(1-2\beta^2)}$. At $\beta=3/5$ it equals $4/\sqrt7$. Both projected paths retain their actual corners, and the initial and final events lie on the diagonal of the two observation spaces. [Curved-waist proof, construction and calculation](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7357359123)

`MODEL / ARGUED` Now calibrate the angle between the two spaces at a single event using the shared null cone, allowing the cross block to vary across instruments. Imposing the preceding free-fall condition along the routes would give orthogonal spatial blocks and hence $C=0$. Retain the common time in the seven-dimensional source and fix an orthonormal spatial frame for each instrument. Let $C$ be the cross Gram matrix of the two horizontally lifted spatial frames. The inverse spatial metric of the source is $S=\left(\begin{smallmatrix}I&C\\C^\mathsf T&I\end{smallmatrix}\right)$, with $\|C\|_{\mathrm{op}}<1$. The three singular values of $C$ are the cosines of the principal angles. Set the two spatial coordinate velocities to the native sign directions $s/\sqrt3,t/\sqrt3$. Adjust the common time component until the source velocity is null, and denote the square of the required component by $q_{st}$. Both instruments run at the same rate on each launch. The time component required across different settings carries the angle information.

Multiplying by $s_it_j$ and summing over all sign pairs eliminates both diagonal blocks. Writing $J=(S^{-1})_{xy}$ gives $J=(3/128)\sum_{s,t}q_{st}\,st^\mathsf T$. The cross Gram matrix follows from $C=-2J(I+\sqrt{I+4J^\mathsf TJ})^{-1}$. Combine the errors in the sixty-four squared time components in the Euclidean norm. The Frobenius error of the cross block is at most $3/16$ of this input error. Opposite tilts in one entry approaching zero force this constant. For exact reconstruction of $J$ by fixed linear combinations, fourteen sign settings are sufficient and necessary. Choose three unoriented body diagonals on each side and read the nine pairings. Reverse the right sign in five cells connecting all rows and columns and measure again. These five pairs determine every baseline. Using the nonlinear relation between the cross block and the two diagonal blocks, install the left triples $\{(1,1,1),(1,1,-1),(1,-1,1)\}$ and the four right sign triples with $t_1t_2t_3=1$. These twelve oriented settings uniquely determine the cross block. [Principal angles, error gain and the fourteen-reading minimum](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7359106693)

Twelve fixed settings are the minimum for recovery over the full domain. To see why eleven fall short, write the unknown state as $P=2S^{-1}-I_6$ and set $\eta=\operatorname{diag}(I_3,-I_3)$. A legal state is symmetric and positive definite and satisfies $P\eta P=\eta$. For a difference $E$ of two states, the change in squared time on launch $w=(s,t)$ is $w^\mathsf TEw/6$. An ambiguity therefore requires a nonzero matrix $E$ invisible to all eleven launches that can actually be realized as a state difference. Realizability holds exactly when $\eta E$ is diagonalizable over the complex numbers with spectrum on the imaginary axis. [Spectral criterion and construction of the two states](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7360382336)

Reversing both directions preserves the squared time, leaving thirty-two distinct native settings. Independent cube symmetries on the two sides and exchange of the instruments group all eleven-setting choices into 60,919 classes. For every class, integer certificates give two tilts with identical readings on every launch. The last group of certificates checks the eleven measurement equations in the original six coordinates and verifies realizability by finding six distinct purely imaginary eigenvalues. Together with the construction using three left directions and four right directions, this establishes the minimum of twelve even for nonlinear decoding. Both frames are known, and every direction is selected before the first launch. [Global lower bound and reproducible direction certificates](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7360512445)

Two observation records can be very close even when the angles between the two spaces differ appreciably. Keep the three left and four right directions above, and let $\delta$ be the Euclidean distance between the twelve squared-time readings. Order the principal-angle cosines as $r_1\ge r_2\ge r_3$. The cosine $r_1$ of the smallest angle changes by at most $15\delta/16$. Each of the other two cosines can differ by $1/\sqrt2$ while every squared-time difference tends to zero. Both frame Gram matrices stay positive definite. The two spaces acquire a common direction in the limit. [Explicit frames and individual reading errors](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7361067567)

To see which measures of shape tolerate this uncertainty, picture the parallelotope spanned by the six frame vectors. Its six-dimensional volume vanishes when the spaces acquire a common direction, while the two transverse angles can still vary. A quantity $F(r_1,r_2,r_3)$ continuous on the closed domain of ordered cosines admits uniformly stable recovery from the twelve readings exactly when $F(1,x,y)$ is constant on $1\ge x\ge y\ge0$. In the interior, a bound on the tilt gives a stable inverse. Near the boundary, different transverse angles can produce arbitrarily close readings. The squared volume $D=\det S=\prod_{i=1}^3(1-r_i^2)$ satisfies the criterion, and its change between records is at most $3\sqrt3\,\delta/2$. [Boundary equivalence, construction and volume bound](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7361150451)

Suppose the instrument must recover all nine oriented pairings between frames. Retain its twelve settings and add any two predetermined directions. Two states can agree exactly on both new clocks while the original twelve readings approach one another and the matrix distance tends to $1/\sqrt2$. Three additional readings suffice. At one original left direction, reverse three distinct original right directions and take the three paired differences in squared time. These resolve three independent components of $J$ along that left direction. Subtracting the common bias from the original readings then recovers $C$ stably on the entire domain. [Lower bound for additional settings and a fifteen-clock decoder](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7360973461)

With the three extra readings at the left direction $(1,1,1)$, the fixed linear decoder amplifies Euclidean error in the squared times by at most $\sqrt{99}/8$, measured in the Frobenius norm of $J$. The product of the decoding matrix and its transpose has largest eigenvalue $99/64$, with equality along its corresponding direction. The singular-value map from $J$ to $C$ is $1$-Lipschitz in Frobenius norm, so the same error bound applies to $C$. The sharp constant for differences between two legal null-cone records remains open. [Exact spectrum and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7361886591)

Prior bounds on the tilt can reduce the number of readings. One fixed set of ten directions distinguishes every pair of tilts in the closed ball $\|C\|_{\mathrm{op}}\le 0.36094$. A set of eleven extends the guaranteed radius to $(\sqrt{15}-2)/\sqrt{11}$. Both bounds come from a quadratic estimate on differences of matrices that give identical readings. Among all native directions, exactly one symmetry class for each number of settings optimizes this estimate. Outside the guaranteed ball, the same eleven settings can give identical readings for two tilts with different principal angles. One specified extra direction gives squared times differing by exactly $1/12$. [Direction sets, recovery radii and an exact ambiguity](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7359874993)

At the five-dimensional minimum speed, a unit input in one of the two curvature subspaces produces a cross-reading of at least $0.494585$ in the other on the opposite slice, when maximized over input direction and the two ways of crossing. Increasing the speed can reduce this maximum towards $0.069704$. At an allowance $\delta$ above its exact infimum, the least peak speed grows as $0.609118/\sqrt{\delta}$ as $\delta$ tends to zero. [Calibration and source speed for the five-dimensional observer](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353726361)

On each limiting polygon the forward leg vectors are mutually orthogonal. Every such vector $b$ therefore has $d\cdot b=|b|^2>0$. Parametrize each short geodesic at constant speed on $[0,1]$. Smooth dependence on its endpoints gives uniform convergence of its rescaled coordinate velocity to $b$. For sufficiently small scale the endpoint tangent lines remain distinct on the two routes, and projection onto $d$ increases strictly along every leg. In particular each route visits $A$ and $D$ only once.

Fix one such pair and parametrize both routes by arclength $s$ from $A$. In normal coordinates at $A$ the two departing geodesics follow distinct rays. The two incoming branches traced back from $D$ likewise follow distinct rays there. At either end the remaining legs are compact and miss that endpoint. Hence for all sufficiently small $s_0\in(0,L/2)$, $P=\Gamma_1(s_0)$ lies inside leg $AK$ and $Q=\Gamma_2(L-s_0)$ inside leg $CD$. Each center misses the opposite route and the other legs of its own route. Choose equal-radius closed normal balls about $P,Q$. Take $r<L/2-s_0$ and smaller than each center’s distance to the excluded compact sets, its injectivity radius, half the center separation and its arclength distances to both ends of its leg. The balls are disjoint, and each meets just the interior of its selected leg.

`MODEL` Prescribe the static metric $g=-c^2n^2dt^2+g_B$ and guide the clocks along these spatial legs with instantaneous turns. Set $\beta(u)=\exp[-u/(1-u)]$ for $0\le u<1$ and $\beta(u)=0$ for $u\ge1$. It has $\beta(0)=1$ and is flat at $1$. With $d_B$ the induced distance, put
$$
b_P(z)=\beta\!\left(d_B(z,P)^2/r^2\right),\qquad
b_Q(z)=\beta\!\left(d_B(z,Q)^2/r^2\right),\qquad
n=1+\varepsilon(b_P+b_Q),\quad \varepsilon>0.
$$
Squared distance is smooth in each normal ball, and flatness gives a smooth extension by zero for each bump. [Static lapse and carried clocks](appendix-a-arc-body-transport.md#ou-clairaut-static-lapse-proper-time)

`ARGUED` Each subarc of a minimizing leg realizes the distance between its ends. Thus the distance to its bump center along the leg is exactly the absolute arclength difference. For $n_i=n\circ\Gamma_i$ the ball exclusions give, on the whole interval,
$$
n_1(s)=1+\varepsilon\beta\!\left((s-s_0)^2/r^2\right),\qquad n_2(s)=n_1(L-s).
$$
Start both clocks at zero at $(0,A)$. For a shared integrable slowness $p=dt/ds>0$ with $n_i p>1/c$ along both routes, their common arrival event and carried readings are
$$
(T,D),\qquad T=\int_0^L p(s)\,ds,\qquad
\tau_i(s)=\int_0^s\sqrt{n_i(u)^2p(u)^2-c^{-2}}\,du.
$$
If $p(s)=p(L-s)$, substitution $u\mapsto L-u$ gives $\tau_1(L)=\tau_2(L)$. This includes every common constant coordinate speed $v=ds/dt\in(0,c)$, with $p=1/v$ and $T=L/v$. Near $s_0$ the first clock ticks faster at the shared coordinate speed, since $d\tau_i/dt=\sqrt{n_i^2-(1/(cp))^2}$ increases with $n_i$. Only the first clock encounters a bump before $L/2$, so $\tau_1(L/2)>\tau_2(L/2)$ at the common coordinate time $T/2$.

The fixed-start normal clock has its own endpoint identity. We have $N_A\cdot N(z)>0$ along both short routes by continuity near the waist basepoint. With $\Phi_A(z)=-\log(N_A\cdot N(z))$, both signed integrals $\int_{\Gamma_i}d\Phi_A$ equal $-\log(N_A\cdot N_D)$ for every traversal schedule. The causal coordinate likewise gives the signed increment $\int_{\Gamma_i}dU=U(D)-U(A)$. [Causal coordinate](appendix-a-arc-body-transport.md#ou-arc-body-path-integral-clock) · [Fixed-start clock on the positive-overlap region](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`MODEL / ARGUED` If the schedule allows stops and instantaneous speed changes, insert a stationary wait of coordinate duration $w>0$ at arclength $s_0$ on each route, then resume the same symmetric moving schedule. The moving contributions still agree. During the wait $d\tau_i=n_i(s_0)\,dt$, with $n_1(s_0)=1+\varepsilon$ and $n_2(s_0)=1$. At their common arrival $(T+w,D)$ the first clock leads by exactly $\varepsilon w$.

**If the whole diagram expands or contracts with space, do matching clocks also scale with the drawing?** `MODEL` Use initial arclength as the planar coordinates on the product of the central great circles in the evolving double waist. The common scale $A(\tau)$ starts at one. In a single small coordinate patch draw an upper semicircle of radius $R$ and a Taiji S made of two tangent semicircles of radius $R/2$. Keep both guide tracks fixed in the comoving coordinates. Each has initial length $L=\pi R$. At the same constant local speed $0<v<1$ relative to the Gaussian observers, cumulative coordinate arclength $s=v\int_0^\tau dt/A(t)$ determines the time. The two onboard clocks agree at every corresponding arclength and reunite at the same event.

`ARGUED / CERT` Changing the size of the entire drawing lets the clock record the evolution of space. Put $\Gamma_v=(1-v^2)^{-1/2}$ and $z=L/v$, and denote the onboard time by $T(L)$. If each run starts from the same initial data, $\Gamma_v T(L)=F(z)$, where $F(0)=0$ and $F'=A(F)$. Take the time-reflection-symmetric local evolution of the double waist, so $A(-\tau)=A(\tau)$. Write $u=A''(0)$ and $W=A^{(4)}(0)$. The time for one large drawing minus the sum for two separately restarted small drawings satisfies $\Gamma_v[T(2L)-2T(L)]=uz^3+(4u^2+W)z^5/4+O(z^7)$. The clocks can therefore agree on the two routes at every size while recording a measurable discrepancy when the size doubles. The condition $u=0$ picks out a unique positive coupling in the double-waist field equations, $c_0=(500-335\sqrt2)/292$. There $W=(28208+33684\sqrt2)/5329>0$. Set $L=2(1/\sqrt2-1/2)\arctan(1/(2\gamma))$ using the same positive zero ordinate $\gamma$. The clock discrepancy decays as $\gamma^{-3}$ at ordinary couplings and as $\gamma^{-5}$ at the exceptional coupling.

A measurement at one size can also distinguish the curves. Parallel transport the future unit normal $N_0=\partial_\tau|_0$ of the initial Gaussian slice along each route with the spacetime Levi-Civita connection. The receiving station measures its time component along the future Gaussian unit normal $N_f=\partial_\tau|_f$ at arrival. Write $t=s/L$ for the fraction of the path covered and $n(t)$ for the unit coordinate tangent. When $u\ne0$, the transported spatial component has leading term $-uL^2\int_0^1t\,n(t)\,dt/v$. For the outer semicircle and the S the integrals are $(1/\pi,-2/\pi^2)$ and $(1/\pi,0)$. Normalizing the unit timelike vectors gives a larger station component for the outer arc by $2u^2L^4/(\pi^4v^2)+O(L^6)$. At $c_0$ the corresponding moment has weight $t^3$ and the station component still has a positive eighth-order gap. This measurement retains the parallel-transported time direction. The onboard clocks measure the equal elapsed times obtained above. [Tangent integrals on the original Taiji arcs, double-waist clocks and calculation](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368301077)

### Smooth traversal under an acceleration bound {#ou-induced-geodesic-smooth-traversal}

`ARGUED` To bring both clocks smoothly to rest at every turn, collect $0,L,s_0,L-s_0$, every right-join arclength of either route, and their reflections about $L/2$. Sort the distinct values as $0=a_0<\cdots<a_m=L$. Set $h_j=a_{j+1}-a_j$ and $t_j=Ta_j/L$. Fix a smooth symmetric bump $\rho$ supported on $[0,1]$, positive on $(0,1)$ and of integral one. Its integral $\sigma(u)=\int_0^u\rho(v)\,dv$ increases strictly from zero to one, has all positive-order derivatives zero at both ends, and satisfies $\sigma(1-u)=1-\sigma(u)$. On $[t_j,t_{j+1}]$ use the same arclength on both routes,
$$
s(t)=a_j+h_j\,\sigma\!\left(\frac{t-t_j}{Th_j/L}\right),\qquad x_i(t)=\Gamma_i(s(t)).
$$
Reflected intervals have equal durations, so $s(T-t)=L-s(t)$ and $\dot s(T-t)=\dot s(t)$. Each geodesic leg is smooth up to its ends. By the chain rule every time derivative of positive order of $x_i$ in a local chart vanishes on approach to a partition time from either side. Thus both spatial paths are $C^\infty$ through every right turn.

On each open interval $\Gamma_i$ is a unit-speed $g_B$-geodesic, so the spatial covariant acceleration of $x_i$ in coordinate time is $\nabla^{g_B}_t\dot x_i=\ddot s\,\Gamma_i'(s)$. It vanishes at partition times. On the full traversal,
$$
\|\dot s\|_\infty\le\frac{L\|\sigma'\|_\infty}{T},\qquad
\|\nabla^{g_B}_t\dot x_i\|_{g_B}=|\ddot s|\le\frac{L^2\|\sigma''\|_\infty}{T^2\min_j h_j}.
$$
The finite partition has $\min_j h_j>0$. Given any cap $a_{\max}>0$, choose $T$ large enough that the speed bound is below $c$ and the acceleration bound is at most $a_{\max}$. Both worldlines are then timelike since $n_i\ge1$.

In coordinate time the carried reading is $\tau_i(t)=\int_0^t\sqrt{n_i(s(v))^2-\dot s(v)^2/c^2}\,dv$, valid also at rest. Since $n_2(s(t))=n_1(s(T-t))$ and the speed is symmetric, $\dot\tau_2(t)=\dot\tau_1(T-t)$ and $\tau_1(T)=\tau_2(T)$. At $s=s_0$ the clocks are at rest and tick at $1+\varepsilon$ and $1$, respectively. At $T/2$ both reach $s=L/2$. Since $s_0+r<L/2$, only the first clock has crossed a lapse bump, so $\tau_1(T/2)>\tau_2(T/2)$.

For the common wait, hold $s=s_0$ for $w>0$ and shift the rest of the schedule by $w$. All derivatives of positive order already vanish there, so the insertion is smooth and respects the cap. Time translation preserves the moving integrals. The wait adds $(1+\varepsilon)w$ and $w$, respectively, giving the first clock a lead of exactly $\varepsilon w$ at $(T+w,D)$.

### Minimum travel time for prescribed stops {#ou-induced-geodesic-stop-budget}

`ARGUED` Add every sample site, the reference site and their reflections about $L/2$ to the stop partition above. Both routes use the same arclength function $s(t)$, moving forward and coming to rest at each stop. Fix a speed cap $0<V<c$ and a cap $A=a_{\max}>0$ on spatial covariant acceleration in coordinate time. Consider a segment of length $h=h_j$ and duration $d$, with time measured from its start. On a unit-speed geodesic leg, $v=\dot s$ satisfies $|\dot v|=\|\nabla^{g_B}_t\dot x_i\|_{g_B}\le A$. Integrating from rest at each end gives $v(t)\le e_d(t)=\min\{V,At,A(d-t)\}$. The speed envelope has a plateau if it reaches $V$ before the midpoint. Its area gives

$$
h\le \int_0^d e_d(t)\,dt=
\begin{cases}
Ad^2/4, & d\le 2V/A,\\
Vd-V^2/A, & d>2V/A.
\end{cases}
$$

The area increases strictly with $d$ and equals $V^2/A$ at $d=2V/A$. Inverting gives $d\ge D(h)$, where

$$
D(h)=
\begin{cases}
2\sqrt{h/A}, & h\le V^2/A,\\
h/V+V/A, & h>V^2/A.
\end{cases}
$$

At $d=D(h)$ the envelope speed covers exactly $h$. Summing gives the bound $T_m\ge\sum_j D(h_j)$ on total moving time. To approach it with smooth motion flat at every stop, extend $e_d$ by zero. Its zero endpoint values keep the extension $A$-Lipschitz. For $\lambda>1$ put $q(t)=e_d(t/\lambda)/\lambda$. Its integral is still $h$, its speed is bounded by $V/\lambda$ and its Lipschitz constant by $A/\lambda^2$. For $\eta>0$ convolve $q$ with a smooth, even, nonnegative bump of integral one supported on $[-\eta,\eta]$, then shift right by $\eta$. This weighted average of translates preserves nonnegativity, the integral and both bounds. The smooth speed is supported on $[0,\lambda d+2\eta]$ and vanishes with all its derivatives at both ends.

Integrating each speed and joining the segments gives smooth spatial paths through every stop on both routes. Use the same $\lambda,\eta$ and bump on reflected segments. Their equal lengths give identical speed profiles symmetric about their time midpoints, so $s(T_m-t)=L-s(t)$. For the reflected lapse profiles above, the two clocks consequently accumulate equal proper time during motion. There are finitely many segments, so letting $\lambda\downarrow1$ and $\eta\downarrow0$ shows that the bound is the infimum. Equality on an interval of positive length would force the continuous speed to equal the envelope everywhere. The envelope has a corner at the midpoint or at the ends of its plateau. Every smooth schedule therefore takes strictly more than $\sum_j D(h_j)$. Any prescribed longer duration is attained by stretching a shorter smooth schedule in time.

If the maximum stop spacing is $\ell=\max_j h_j\le V^2/A$, then $\sqrt{h_j}\ge h_j/\sqrt{\ell}$ and $\sum_j h_j=L$ give

$$
T_m\ge \frac{2L}{\sqrt{A\ell}}.
$$

For a uniform sample partition of spacing $\Delta=L/N\le V^2/A$, the infimum is exactly $2L/\sqrt{A\Delta}$. A fixed number of extra stops can accommodate joins and their reflections. Splitting a segment of length $h$ at distance $u$ adds $D(u)+D(h-u)-D(h)\le D(u)\le D(\Delta)$ to the infimum. Smooth schedules thus attain the same asymptotic order. This spacing estimate assumes a shared master schedule with stops prescribed at every sample site.

### Measuring a local rate difference by moving one wait {#ou-induced-geodesic-dwell-contrast}

`ARGUED` Fix one such smooth master schedule of duration $T_m$. Choose any sample stop $s_j$ and a reference stop $s_{\mathrm{ref}}$ whose lapse is known or common to both routes. In two runs insert the same wait of coordinate duration $w>0$, first at $s_{\mathrm{ref}}$ and then at $s_j$. Both runs start at $(0,A)$ and end at $(T_m+w,D)$. Flatness at the stops makes each insertion smooth and preserves the speed and acceleration caps.

Since $n_i\ge1$ and $v\le V<c$, the carried clock rate $\sqrt{n_i(s(t))^2-v(t)^2/c^2}$ is positive. It depends only on position and speed, so translating a moving segment in coordinate time preserves its contribution on each route. At rest the rate is the local lapse. The two arrival readings on route $i$ therefore differ by

$$
\tau_i^{(j)}-\tau_i^{(\mathrm{ref})}
=w\bigl(n_i(s_j)-n_i(s_{\mathrm{ref}})\bigr).
$$

If each arrival reading has absolute error at most $\epsilon$, subtracting and dividing by $w$ gives the local rate difference with error at most $2\epsilon/w$. Adding a known reference lapse estimates $n_i(s_j)$. If the reference lapse is common and unknown, subtracting the two routes' local rate differences cancels it and gives $n_1(s_j)-n_2(s_j)$. With absolute error at most $\epsilon$ in each of the four raw readings, this rate difference between routes has error at most $4\epsilon/w$. If the coordinate arrival time is prescribed as $T_*$, a wait of length $w$ is feasible on this stop partition exactly when $T_*-w>\sum_j D(h_j)$.

### Proper acceleration of the guided clocks {#ou-induced-geodesic-proper-acceleration}

`ARGUED` The preceding cap bounds spatial covariant acceleration in coordinate time. An accelerometer carried by a clock measures the proper acceleration $|A_4|_g=\sqrt{g(A_4,A_4)}$ in the static spacetime metric $g=-c^2n^2dt^2+g_B$. On either route, let $X:[0,1]\to B$ be the smooth master traversal, flat at every stop, and stretch it to $x(t)=X(t/T)$. With $v=dx/dt$ and $\lambda=d\tau/dt=\sqrt{n^2-|v|_B^2/c^2}$, the four-velocity is $u=(\partial_t+v)/\lambda$ and the four-acceleration is $A_4=\nabla^g_u u$. Since $\Gamma^i_{tt}=c^2n\,\partial^i n$ and $\Gamma^i_{tj}=0$, its spatial component is

$$
a_{B4}=\lambda^{-2}\bigl(\nabla^B_t v+c^2n\,\operatorname{grad}_B n\bigr)
-\dot\lambda\,\lambda^{-3}v.
$$

Stretching time gives $v=O(T^{-1})$ and $\nabla^B_t v=O(T^{-2})$, including at the smooth joins. Hence $\lambda=n+O(T^{-2})$. Differentiating $\lambda^2$ gives $\lambda\dot\lambda=n\,dn(v)-\langle v,\nabla^B_t v\rangle_B/c^2$, so $\dot\lambda=O(T^{-1})$. Substitution gives $a_{B4}=c^2\operatorname{grad}_B\log n+O(T^{-2})$ uniformly on both compact trajectories.

Orthogonality $g(u,A_4)=0$ gives $c^2n^2 A_4^t=\langle v,a_{B4}\rangle_B$, hence

$$
|A_4|_g^2=|a_{B4}|_B^2-\frac{\langle v,a_{B4}\rangle_B^2}{c^2n^2}.
$$

Cauchy–Schwarz gives $(\lambda/n)|a_{B4}|_B\le |A_4|_g\le |a_{B4}|_B$. Since $\lambda/n=1+O(T^{-2})$, the reverse triangle inequality gives $|A_4|_g=c^2|\operatorname{grad}_B\log n|_B+O(T^{-2})$, uniformly even where the gradient vanishes.

With the reflected bumps fixed, the peak proper acceleration over the two stretched traversals therefore tends to $c^2\sup_{\Gamma_1\cup\Gamma_2}|\operatorname{grad}_B\log n|_B$. This limit is positive because $n$ falls from $1+\varepsilon$ to $1$ along the first route. Since $n=1+\varepsilon(b_P+b_Q)\ge1$, we have $|\operatorname{grad}_B\log n|_B\le\varepsilon|\operatorname{grad}_B(b_P+b_Q)|_B$. Given a cap $a_*>0$, first choose $\varepsilon>0$ small enough that the limit is at most $a_*/2$, then take $T$ large enough that both traversals are timelike and satisfy $|A_4|_g\le a_*$ throughout.

Reflection gives $\lambda_2(t)=\lambda_1(T-t)$ and thus $\tau_1(T)=\tau_2(T)$. During a wait of coordinate duration $w>0$ at $s_0$, the first clock rests at the radial bump center $P$ and the second outside both supports. At both sites $\operatorname{grad}_B n=0$, so $A_4=0$ throughout the wait. Flatness at the stop makes the insertion smooth, and time translation preserves the acceleration on the remaining legs. Their respective rates during the wait are $1+\varepsilon$ and $1$, so the first still leads by exactly $\varepsilon w$ at arrival.

### Sharp first-order peak proper acceleration {#ou-induced-geodesic-sharp-acceleration}

`ARGUED` Fix the equal-length routes $\Gamma_1,\Gamma_2$ and the reflected stop partition above. Both clocks must stop at $0,L$, at both center arclengths $s_0,L-s_0$, and at every join of either route and its reflection. Take $r$ small enough that each bump window is separated from all other stops. At either center $s_c$, put $u=(s-s_c)/r$. Restricting the same spatial bumps $b_P,b_Q$ to the selected legs gives the lapse $N=1+\varepsilon b(u)$, with $\varepsilon>0$ and

$$
b(u)=
\begin{cases}
\exp[-u^2/(1-u^2)], & |u|<1,\\
0, & |u|\ge1.
\end{cases}
$$

Throughout this window the companion has lapse $1$. Let $g_*=\inf_{T,s} g_{\mathrm{peak}}$, where $g_{\mathrm{peak}}$ is the maximum proper acceleration magnitude over both clocks and the whole trip. The infimum ranges over common smooth forward timelike guided schedules with the prescribed stops, $s(0)=0$, $s(T)=L$, and $s(T-t)=L-s(t)$, with $T$ free. For this bump and these stops, as $\varepsilon\downarrow0$, uniformly for all sufficiently small $r$,

$$
\frac{r g_*}{c^2}=\frac{K}{2}\,\varepsilon+O(\varepsilon^2),
\qquad K=\max_u|b'(u)|=|b'(3^{-1/4})|.
$$

Orient each leg by increasing $s$. Radiality makes the spatial lapse gradient tangent to the minimizing leg, so the signed longitudinal proper acceleration $\alpha_N$ has magnitude equal to the norm of the four-acceleration. Set $v=\dot s\ge0$, $q=(v/c)^2$, and $\tanh\eta=v/(cN)$. In the static orthonormal frame $e_0=(cN)^{-1}\partial_t$, $e_s=\Gamma_i'(s)$, the four-velocity is $c(\cosh\eta\,e_0+\sinh\eta\,e_s)$. The frame is parallel along $e_s$, and $\nabla_{e_0}e_0=(\log N)'e_s$, $\nabla_{e_0}e_s=(\log N)'e_0$, with primes on $N,q$ denoting arclength derivatives. Thus

$$
\alpha_N=c\,\frac{d\eta}{d\tau}+c^2\cosh\eta\,(\log N)',
\qquad \frac{ds}{d\tau}=c\sinh\eta.
$$

Where $v>0$, differentiate $E_N=N\cosh\eta=N(1-q/N^2)^{-1/2}$ with respect to $s$ to obtain

$$
\frac{\alpha_N}{c^2}=\frac{E_N'}{N}
=\left(1-\frac{q}{N^2}\right)^{-3/2}
\left[\frac{q'}{2N^2}+\left(1-\frac{2q}{N^2}\right)(\log N)'\right].
$$

For $0<u<1$, $(\log|b'|)'=(1-3u^4)/(u(1-u^2)^2)$. The sign change and evenness of $|b'|$ give its maxima at $|u|=3^{-1/4}$.

For the lower bound put $a=r g_{\mathrm{peak}}/c^2$. If $a>K\varepsilon$ the bound already holds. Otherwise the flat companion has $\gamma=E_1=(1-q)^{-1/2}$ and $\dot\gamma=v\alpha_1/c^2$, also at rest. Integrating from the required center rest in either direction gives $0\le\gamma-1\le a|u|$. Thus $q=O(\varepsilon)$ throughout the window, and the flat acceleration formula gives $|rq'|\le 2a$ wherever $v>0$. At a maximizer of $|b'|$, subtract the two exact accelerations where $v>0$. The coefficients of $rq'$ differ by $O(\varepsilon)$, and $r(\log N)'=\varepsilon b'(u)/(1+\varepsilon b(u))$, so uniformly

$$
\frac{r}{c^2}(\alpha_N-\alpha_1)=\varepsilon b'(u)+O(\varepsilon^2).
$$

If $v=0$ there, the smooth nonnegative $v$ has $\dot v=0$, giving $\alpha_1=0$ and $\alpha_N=c^2(\log N)'$ directly. At least one magnitude is half the absolute difference or larger, hence $a\ge K\varepsilon/2-O(\varepsilon^2)$.

For the upper bound prescribe $q=\varepsilon F(u)$ in each window. Take $F=1-b$ for $|u|\ge\delta$, with $\delta>0$ small and fixed. For $0<x=|u|<\delta$ use a smooth cutoff $0\le\chi\le1$ equal to zero on $[0,1/2]$ and one on $[1,\infty)$, and put $F(0)=0$ and

$$
F(u)=\chi(x/\delta)(1-b(x))
       +(1-\chi(x/\delta))x^2\log^4(e\delta/x).
$$

Here $1-b(x)=O(x^2)$ and $b'(x)=O(x)$. Writing $y=x/\delta$, the logarithmic term is $\delta^2 H(y)$, where $H(y)=y^2\log^4(e/y)$ has bounded derivative on $(0,1]$. Thus $|F'(u)|=O(\delta)$ on the inner interval, including the cutoff derivative. Near the center, integrating $dt=ds/(c\sqrt q)$ gives on either side of the stopping time $t_0$

$$
x=e\delta\exp\!\left(-\frac{r}{c\sqrt{\varepsilon}\,|t-t_0|}\right).
$$

The clock reaches the center in finite time, and $s(t)-s_c$ vanishes there to every order. Since $F,b$ and their first derivatives are bounded, the exact formula gives uniformly on the window

$$
\frac{r\alpha_1}{c^2}=\frac{\varepsilon}{2}F'(u)+O(\varepsilon^2),
\qquad
\frac{r\alpha_N}{c^2}=\varepsilon\left(\frac{F'(u)}{2}+b'(u)\right)+O(\varepsilon^2).
$$

For $|u|\ge\delta$ the linear terms are $-\varepsilon b'/2$ and $+\varepsilon b'/2$. For $|u|<\delta$ both are $O(\varepsilon\delta)$, so fix $\delta$ small enough that each has magnitude at most $K\varepsilon/2$. These bounds extend to the stop by continuity.

Outside the windows use $q=\varepsilon$. Around each other stop $s_j$ take disjoint neighborhoods of fixed radius $h$, clear of the windows, using one side at the endpoints. For $0<x=|s-s_j|/h<1$, replace $q/\varepsilon$ by $(1-\chi(x))x^2\log^4(e/x)+\chi(x)$ and set it to zero at the stop. The same time integral makes $s(t)-s_j$ flat at each stop. Thus the legs join smoothly in $\Gamma_i(s(t))$. Both lapses are $1$ here, and the bounded profile derivative gives $|\alpha_1|=O(c^2\varepsilon/h)$ for either clock. With $h$ fixed, this is below $c^2K\varepsilon/(2r)$ for all sufficiently small $r$. The profiles are bounded, hence timelike for small $\varepsilon$. This yields the matching upper bound with an $O(\varepsilon^2)$ error in $r g_*/c^2$ independent of $r$.

The reflected profiles give $q(s)=q(L-s)$, so integrating $dt=ds/(c\sqrt q)$ gives $s(T-t)=L-s(t)$. Equal endpoint waits allow any longer duration. Since $n_2(s)=n_1(L-s)$, the proper-time rates $\sqrt{n_i(s(t))^2-q(s(t))}$ are time reverses and the arrival readings agree. Inserting a single common wait of coordinate duration $w$ at $s_0$ then gives the first clock a lead of exactly $\varepsilon w$. The two local rates during the wait are $1+\varepsilon$ and $1$, and both spatial lapse gradients vanish there, so both proper accelerations are zero.

## Common arcs and the information in a short first leg {#ou-induced-geodesic-short-leg-clock}

A nonconstant acute normal arc and its inverse-Gauss image are geodesics of both metrics only for a waist arc or a pure meridian. For an oblique normal arc at normal unit speed, angular momentum $c=\cos^2\lambda\,\varphi'$ is constant. With $u=\cos\lambda$, the squared physical Clairaut constant would be

$$
\frac{c^2(\ell u-1/2)^4}{\ell^2u^4+(-\ell u+1/4)c^2}.
$$

When $u$ varies and $c\ne0$, constancy would give a polynomial identity with a nonzero cubic coefficient on only one side. Constant normal latitude is the waist, since $(\sin\lambda)''=-\sin\lambda$ along a round great circle. Zero angular momentum is a pure meridian. These two special types also solve the physical geodesic equations.

Fix a waist start. For a short endpoint let $z=\lambda^2$ and $w=\varphi^2$, where $\varphi$ is the angular distance. The squared physical geodesic length is analytic and even separately in $\lambda,\varphi$, by the two metric reflections, so it is an analytic $f(z,w)$ with linear part $\ell^2z+R(0)^2w$. The endpoint normal overlap is $g(z)g(w)$ with $g(s)=\cos\sqrt{s}$. Holding that overlap fixed implicitly determines $w$ with $\partial_z w=-1$ at the waist origin. Therefore the derivative of squared physical length with respect to $z$ at fixed overlap starts at $\ell^2-R(0)^2>0$ and remains positive locally. The short length and overlap together determine the absolute endpoint latitude. If the readings match those of a horizontal leg, local geodesic uniqueness and waist reflection put the matching leg on the waist too. This supports horizontal seam tests for induced geodesics. Fully oblique rational exits also depend on the actual meridional slopes at the seam. [Exact rational clocks of normal-minor-arc words](appendix-a-rational-arc-clock-classification.md#ou-rational-ordered-clock-classification)

For a prescribed oblique exit clock, the two short readings determine the absolute latitude $\lambda>0$ and angular distance $\varphi>0$. Let $C=\cos\lambda\cos\varphi$ and $\rho=\cos\lambda\sin\varphi$. Identify the horizontal waist plane with a rational orthonormal coordinate plane. Write $v_j$ for a rational vector along the forward horizontal tangent of arrival $j$, and $\sigma_j$ for its signed meridional speed divided by horizontal speed in the actual metric. The fixed exit clock gives a slope magnitude $\tau>0$ by rotation and waist reflection of the unique short geodesic. Define $V_j=|v_j|^2$, $d_j=-\tau\sigma_j\sqrt{V_j}\rho$ and $D_j=V_j\rho^2-d_j^2$. The exit with latitude sign $\epsilon_j$ needs a horizontal endpoint projection $w_j$ with $|w_j|=\rho$ and $v_j\cdot w_j=\epsilon_j d_j$. In the rational orthogonal basis $v_j,Jv_j$, with $J$ a quarter turn, the other dot product must square to $D_j$. Thus the exit exists in the double rational carrier exactly when $C,\sin\lambda,\cos\lambda,d_j$ are rational and $D_j$ is a rational square, including zero. In that case $(\epsilon_j d_j v_j\pm\sqrt{D_j}\,Jv_j)/V_j$ lists the possible projections. The guard congruence can be tested on these endpoint candidates. Over the reals the right join criterion reduces to $|\sigma_j|\tau\le1$.

For example, take two short waist arrivals from double-rational normals with the same positive latitude and angular displacement $2\arctan q$, on orthogonal angular azimuths, with a small positive $q\in G\mathbb Z_{(G)}$. Their lengths and endpoint overlaps agree. A positive-latitude departure to that latitude and angular distance has initial derivative $d\lambda/d\varphi>1$. Indeed the geodesic in angular coordinates satisfies $\lambda''=RR'/\ell^2+2(R'/R)(\lambda')^2<0$ through its positive latitudes. Its physical slope is $\ell/R(0)$ times that derivative. Attempting to reuse this oblique clock for a right exit therefore gives $|\sigma_j|\tau>1$. A different, horizontal clock admits distinct menus of exits for these two arrivals. A horizontal leg along the second azimuth is right for the first arrival alone.

**Can a local isometry exchange the two equal-time routes?** In the [reflection-symmetric family of equal-time waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time) with $X=1,M=Y=1/10$, let $v_2$ be the outgoing unit tangent to $AB$ on the two-join route and $v_1$ that to $AK$ on the one-join route at their common starting point. Write $z$ for the unit meridian direction at the waist. The meridional and purely angular sectional curvatures are $K_m=4+2\sqrt2$ and $K_a=12+8\sqrt2$. For a unit tangent $v$, one has $\operatorname{Ric}(v,v)=K_m+K_a-(K_a-K_m)\langle v,z\rangle^2$. The meridian is a simple Ricci eigenline, so every local isometry fixing the starting point preserves it. The leg $AB$ follows a waist great circle, while the absolute meridional component of $AK$ tends to $M/a$, where $a=(6+\sqrt{15})/10$. The difference of the two directional Ricci readings therefore tends to $(K_a-K_m)(M/a)^2\simeq0.169122$. At all sufficiently small scales an observer transformation preserving the physical metric cannot exchange even the marked outgoing legs, although the endpoints and total clock times agree.

A single section containing the meridian can give $K_m$ for either leg. Launch a pencil of nearby geodesics with two orthogonal initial transverse directions about each outgoing leg to remove this dependence on the chosen section. Take two transverse Jacobi fields with zero initial values and orthonormal initial derivatives. At arclength $t$, the infinitesimal area they span, divided by $t^2$, is $1-\operatorname{Ric}(v,v)t^2/6+O(t^3)$. This measures the obstruction to local isometry from within the first legs. The proved classical RH places positive-ordinate zeros at $1/2+i\gamma$, so the Cayley calibration gives a body scale of order $1/\gamma$. At the same fixed fraction of that scale on both legs, the normalized area difference decays as the inverse square of the ordinate. [Waist isotropy, transverse probe tolerances and the Jacobi area calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353047496)

**Can both first legs be orthogonal projections of one velocity?** Let $J_s,J_d$ embed the three-dimensional waist tangent space isometrically into a common Euclidean space. Require $J_s^*J_d$ to preserve the meridian line and angular plane distinguished by Ricci curvature. A common velocity $w$ then gives the unit observed velocities $v_s=J_s^*w$ and $v_d=J_d^*w$. The two-join tangent $v_d$ is purely angular, while the one-join tangent $v_s$ has a meridional component of magnitude $h$. Write $w$ as $J_dv_d+x$, with the residual $x$ orthogonal to the entire two-join slice. This residual must supply the meridional component in the one-join slice, so $\|w\|^2\ge1+h^2$. Equality is attainable. Make the meridian axes orthogonal and arrange that the projection of $J_dv_d$ onto the angular plane of the one-join slice equals the angular component of $v_s$. The two three-dimensional slices can share an angular line, so five ambient dimensions suffice.

In the shrinking waist family above, $h=M/a$ in the limit. When both projections travel at unit speed, the minimum source speed for one mirror is about $1.005116$. If a single pair of slices must handle either mirror, with a separately prepared source velocity for each setting, the minimum rises to $1.026934$. In an ultrastatic ambient spacetime with a shared coordinate time, write $v>0$ for the projected speed, $c_0$ for the speed of light, and $Bv$ for the minimum source speed for the chosen setup. A timelike source exists exactly when $Bv<c_0$, with the worst-case $B$ when the installation serves both mirrors. Since $B>1$, the maximum source proper-time rate $\sqrt{1-(Bv/c_0)^2}$ is strictly below the rate $\sqrt{1-(v/c_0)^2}$ of either observed route. [Common projections, minimum speeds and ambient dimensions](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353280658)

**Can a different observer carry the same time axis along both routes?** `MODEL / ARGUED` On the two central great circles of the evolving double waist, construct two tracks of initial total length $L$ and hold the local speed at $v$. One track runs horizontally and then vertically for $L/2$ each. The other splits its horizontal leg in the ratio $\alpha:1-\alpha$ before and after the vertical leg. Both have the same length, and their clocks show the same proper time at a common arrival event. Let $P,Q$ be their spacetime parallel transports from the initial to the final tangent plane. For a future unit time direction $V$ to give the same final vector on both routes requires $Q^{-1}PV=V$. In the plane spanned by time and the two angular directions, represent a time axis by a positive definite symmetric two-by-two matrix of determinant one. The spin matrix $G$ of relative transport acts by $V\mapsto GVG^{\mathsf T}$. Its half-trace $H=\operatorname{tr}(G)/2$ provides a test. For $|H|<1$ there is a unique future unit time axis in this plane that works. For $|H|>1$ every timelike input distinguishes the transports. At the boundary the identity fixes every time axis, while a nonidentity parabolic transformation fixes only a null direction.

In the specified double-waist field let $z=L/v$. The central spatial scale $A$ has an initial second time derivative $u=A''(0)$ that varies linearly with the matter coupling. At the unique coupling $\lambda_0$ where it vanishes, $W_0=A^{(4)}(0)>0$. For any fixed admissible coupling and split $\alpha=1/2$, all sufficiently short tracks give $H>1$. Retuning the coupling at each size produces an open interval of width proportional to $z^6$ in which exactly one in-plane time axis agrees. Other spatial directions still detect a rotation. The interval is displaced from $\lambda_0$ by a term of second order. If a positive zero ordinate $\gamma$ sets $L=2r\arctan(1/(2\gamma))$ with fixed waist radius $r$, the required coupling resolution scales as $\gamma^{-6}$.

Repeat the experiment at $\alpha=1/4$. Allow each split its own observer and use the same matter coupling for both. Let $\ell_\alpha$ be the infimum, over future unit inputs, of the relative rapidity between the two transported outputs. It vanishes for elliptic and parabolic transport and equals $2\operatorname{arcosh}|H|$ for hyperbolic transport. The centers of the agreement intervals for these two splits separate at second order. Over a compact interval of admissible couplings containing the exceptional coupling in its interior and sharing a smooth local development, the sharp lower bound is $\inf_\lambda\max(\ell_{1/2},\ell_{1/4})=13\sqrt2\,v W_0 z^4/5120+o(z^4)$. At least one experiment therefore distinguishes one right turn from two even when the observer velocities can be chosen independently. [Lorentz matrices, fixed time axes and the sharp two-split bound](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368884908)

One experiment uses just a single pair of polygonal routes. Keep half the arclength horizontal and half vertical, and split the horizontal part equally between the start and end of the two-turn route. Draw a size $X$ and scale the drawing to $z=hX$ with a common time scale $h$. Hold the coupling fixed across a batch, allowing each size its most favorable timelike input. Write $s$ for the largest size and $m_j=\mathbb E X^j$. The preparation from positive zero ordinates, counted with multiplicity, uses $X=a^2/(a^2+\gamma^2)$ with $a=15/2$ and weights proportional to size. Average the least relative rapidity at each size, then tune the coupling for the entire batch. The minimum is

$$
\frac{5\sqrt2}{192}vW_0(s^2m_2-m_4)h^4+O(h^6).
$$

Indeed, setting $u=-5W_0h^2 k/24$ leaves the average $\mathbb E[X^2|X^2-k|]$ in the fourth-order term. Its minimizer is the median of the squared sizes after weighting each once more by $X^2$. The largest size carries about $81\%$ of that weight in the full law, so its square is the median. Every smaller positive size still contributes to the rapidity gap. A positive three-mode oscillator can match the full law through its fifth moment, but its largest size is smaller. Even when the coupling is optimized separately for each preparation, their mean rapidities differ by $(C+O(h^2))vW_0h^4$, where $C=(5\sqrt2/192)m_2(s_{\mathrm{full}}^2-s_{\mathrm{three}}^2)\approx2.02949\times10^{-7}$ and the two sizes are the maxima for the full and three-mode preparations, respectively. The clocks agree on both routes while their transported directions give a measurement of the preparation. [Mean relative rapidity, optimal coupling and prime moments](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7369447395)

## The interior overlap clock and the signed transport correction {#ou-physical-leg-interior-clock}

`ARGUED` In the short angular section at the waist, use coordinates $(\lambda,\varphi)$ and the two metrics above. Compare the physical minimizing leg $P$ and the inverse-Gauss normal minor leg $Q$ from $(0,0)$ to $(tU,tV)$, with $U,V>0$ fixed. Use the same fraction $u$ of physical arclength on both paths. Their endpoint overlaps agree. The interior readings use $\tau(\lambda,\varphi)=-\log(\cos\lambda\cos\varphi)$, based at departure.

For the metric $d^2 d\lambda^2+f(\lambda)^2 d\varphi^2$, put $a=-f(0)f''(0)/d^2$ and $b_1=-f''(0)/f(0)$. In the parameter of constant speed for that metric, the short geodesic is

$$
tu(U,V)+t^3(u-u^3)(aUV^2/6,-b_1U^2V/3)+O(t^5).
$$

The two geodesic equations give second derivatives $-a t^3 UV^2 u$ and $2b_1t^3U^2V u$ to cubic order. Integrating with the two fixed endpoints gives the displayed coefficients. The maps from endpoints to short geodesics are analytic, and joint sign reversal of the two coordinates makes the expansion odd in $t$. Put $r=R(0)$ and $\eta=r/\ell$. The coefficient pair $(a,b_1)$ is $(1,1)$ for $Q$ and $(\eta,\eta^{-1})$ for $P$.

To compare at equal fractions of physical arclength, project their cubic difference onto the complement of $(U,V)$ for the physical waist metric $\operatorname{diag}(\ell^2,r^2)$. Indeed reparametrization alters only the cubic component along the leading chord. The physical constant speeds squared differ by $O(t^6)$ by stationarity of energy at the minimizing geodesic and $O(t^3)$ closeness in position and velocity. Their speed equation therefore sets the physical longitudinal component of the cubic velocity difference to zero. With $D=\ell^2U^2+r^2V^2$ and $\Delta=(1-\eta)UV(V^2/6-U^2/(3\eta))$, the projected cubic coefficient is $(\Delta/D)(-r^2V,\ell^2U)$. Consequently

$$
\tau_P(u)-\tau_Q(u)= t^4(u^2-u^4)(\ell^2-r^2)UV\,\Delta/D+O(t^6).
$$

The leading term follows from the quadratic part $(\lambda^2+\varphi^2)/2$ of the scalar clock. Equal absolute physical arclength has the same leading difference, since $|L_P-L_Q|=O(t^5)$ and the derivative of the clock in $u$ is $O(t^2)$. In an interior interval away from the ends, differentiation in physical arclength gives a leading difference of order $t^3(2u-4u^3)(\ell^2-r^2)UV\Delta/D^{3/2}$. These are endpoint-normal overlap clocks along a leg. The tangent half-angle quadratic clocks on the zero–π S arc use their own Brownian arclength preparation.

Both normal images remain in a round $S^2$ in the fixed ambient angular section. The ambient perpendicular direction is parallel, and the active tangent plane transports by the round sphere connection because the physical and normal tangent hyperplanes agree. The oriented area of $P$ followed by the reversed $Q$ is $\mathcal A=\int_P\sin\lambda\,d\varphi-\int_Q\sin\lambda\,d\varphi$. In the continuous signed lift the relative angle is $\mathcal A/2$ in the positive curvature orientation. At fixed normalized azimuth $u$, the cubic latitude difference is $-t^3(u-u^3)\Delta/V$. Thus $\mathcal A=-t^4\Delta/4+O(t^6)$. The interior clock difference has leading term $-4(u^2-u^4)(\ell^2-r^2)UV\mathcal A/D$. The endpoint magnitudes and registered angular plane supply the calibration.

An exact angle can also be computed. With endpoint $(\Lambda,\Phi)$ and physical angular momentum $p$, solve $\Phi=\ell\int_0^\Lambda p/[R(x)\sqrt{R(x)^2-p^2}]\,dx$ for its unique positive short-arc value. Substitution of $dR=-\ell\sin\lambda\,d\lambda$ gives the first area integral as $\arccos(p/r)-\arccos(p/R(\Lambda))$. For $Q$, the plane equation is $\tan\lambda=k\sin\varphi$, $k=\tan\Lambda/\sin\Phi$. Substituting $\cos\varphi$ gives its area integral as $\arcsin(k/\sqrt{1+k^2})-\arcsin(k\cos\Phi/\sqrt{1+k^2})$. These expressions determine the signed correction when the latitude sign and the oriented angular section are registered.

`MODEL / ARGUED` Suppose this interior overlap is used as a calibrated right phase on a retained critical-line ordinate. At a fixed interior fraction with nonzero geometric coefficient, the phase delay has size $\delta\asymp t^4$. For a centered full Poisson ordinate law let $\Pr(|\Gamma|>T)\sim K\log(T)/T$. The signed phase comparison at unequal exposure has a real multiplier $\mathbb E\cos(\delta\Gamma)$. Its deficit is asymptotic to $(\pi K/2)\delta\log(1/\delta)$. With cutoff $|\Gamma|\le T$ and $T\to\infty$, the deficit is asymptotic to $(K/2)\delta^2T\log T$ when $\delta T\to0$, and to

$$
K\delta\log(1/\delta)\int_0^c\frac{1-\cos y}{y^2}\,dy
$$

when $\delta T\to c>0$. In the latter formula $c=\infty$ gives the full coefficient. The tail count gives the scaled measure $K y^{-2}\,dy$ away from zero. Near zero use $1-\cos y\le y^2/2$ and the truncated second moment $\mathbb E[\Gamma^2;|\Gamma|\le T]\sim K T\log T$, which follows by tail integration with endpoint subtraction. Large $y$ is bounded by the scaled tail. At a fixed cutoff the delay instead gives a deficit of order $t^8$. These readings need the signed marked phase on the same registered exposure. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Testing equal-time route readings at Riemann zero scales {#ou-waist-analytic-zero-sampling}

`MODEL / ARGUED` Suppose two equal-time routes give the same chosen reading whenever the scale is set by a zero. Does equality follow at every nearby scale? Fix one mirror in the [one- and two-join waist construction](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time). The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) puts every nontrivial zero on the critical line. At a positive ordinate $\gamma$, use the endpoint normal overlap $w(\eta)=\gamma/\sqrt{\gamma^2+1/4}$ to set the waist scale $\eta$. The waist expansion gives $1-w(\eta)=c\eta^2+O(\eta^3)$ with $c>0$. The positive matched scales therefore tend to zero as the ordinates tend to infinity.

Fix an analytic transport law, preparation and scalar readout. The waist metric is analytic, as is the short geodesic logarithm in a common convex neighborhood. Dividing each of the five two-join constraints by the square of the scale gives an analytic extension with invertible Jacobian at the waist. The one-join constraints meet transversely at each mirror, and the remaining length equation has a nonzero derivative at the selected root $x=(6-\sqrt{15})/10$. Thus the vertices and the edge transports on a fixed mirror extend analytically to scale zero. If two such readings agree exactly at infinitely many distinct zero scales, the one-variable identity theorem applied to their difference gives equality in a neighborhood of zero. If their difference has leading term $a_m\eta^m$ with $a_m\ne0$, its magnitude at sufficiently small scales is at least $|a_m|\eta^m/2$. Experimental separation requires the difference to exceed the sum of the two error bounds.

Within the common convex neighborhood of the chosen route family, smooth auxiliary connections can agree at every matched scale for sufficiently high zeros and differ everywhere between neighboring distinct zeros in that range. Extending the comparison to the finitely many lower ordinates requires a separate check that the corresponding waist routes exist. Invert the overlap to get $t=w/(2\sqrt{1-w^2})$ and use the real completed Riemann function $f=\Xi(t)=\xi(1/2+it)$. In disjoint angular windows on the two legs of the short route, install phases $(+f,-f)$ or $(+f,+f)$, with identity transport on the long route and the common return. Smooth profiles of unit integral along each leg realize the scale-dependent integrals in a single fixed device. The completed function and all its derivatives decay exponentially at real infinity, while $t$ has only a simple pole at the waist, so both devices extend smoothly by zero there. With initial direction $i$ the two routes still give the same Hopf direction. Using the long route as a signed spinor reference gives a fidelity difference of $\sin^2 f$ between the devices. At sufficiently small scales this vanishes precisely at the matched zeros, and an ordinate of multiplicity $m$ gives a zero of multiplicity $2m$ in the fidelity difference. The conclusion concerns the chosen observable and the regularity of its transport. [Analytic branch, smooth connections and critical-line interval checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7345337308)

`MODEL / ARGUED` **What preparation can the two Taiji clocks test when the zero labels are erased?** On the product of the central great circles of the evolving double waist, let the outer semicircle and the S of equal length expand with the same scale $A(\tau)$. Set $A(0)=1$ and let each traveler maintain the same speed $0<v<1$ relative to the Gaussian observers. Convert onboard time $T$ to $y=T/\sqrt{1-v^2}$. Write $z=L/v$, where $L$ is the initial total arclength. Both routes give $y=F(z)$ with $F'=A(F)$ and $F(0)=0$. Restart from the same initial data with a drawing twice as large to pair the shorter run's clock reading $y$ with the longer run's reading. Varying the size continuously traces $D(y)=F(2F^{-1}(y))$. Write $H=F^{-1}$. Successive halvings give $D^{-n}(y)=F(2^{-n}H(y))$. Since $F'(0)=1$, the limit $H(y)=\lim_{n\to\infty}2^nD^{-n}(y)$ recovers the time coordinate and hence $A(y)=1/H'(y)$. The clock curve shared by the routes determines the local expansion history at the waist.

This clock can test a specific spectral preparation. Take $a=15/2$. The frozen classical RH theorem puts all nontrivial zeros at real part $1/2$. For each positive ordinate $\gamma$, counted with multiplicity, set $b_\gamma=a^2/(a^2+\gamma^2)$. Sample it with probability $b_\gamma/\sum_{\nu>0}b_\nu$ and, with a known time scale $h$, set $z=hb_\gamma$. The dimensionless clock reading $X=H(y)/h$ recovers the sampled $b_\gamma$. Write $\xi$ for the completed Riemann function. Its paired product gives $R(x)=(\xi'/\xi)(1/2+\sqrt x)/(2\sqrt x)=\sum_{\gamma>0}(x+\gamma^2)^{-1}$. For $t\ge0$, simplifying the denominator at each zero before summation yields $\mathbb E[(1+tX)^{-1}]=R(a^2(1+t))/R(a^2)$. At $t=3$, for example, this requires only the logarithmic derivatives of $\xi$ at $8$ and $31/2$. The 198 prime powers up to $1024$, with the tail bounded, predict a mean of $0.86071850574357531392$ with absolute error below $4.4\times10^{-21}$. One mean tests one feature of the preparation. Varying $t$ in a neighborhood of zero gives every moment of the probability law on its compact interval. Applying the prediction to an experiment requires a specified relation between the sampled ordinate and the size of the guide track.

The same clocks can measure the sign of the acceleration at the center. Write $u=A''(0)$, $W=A^{(4)}(0)$ and $M_j=\sum_{\gamma>0}b_\gamma^j$. Suppose the central scale is smooth and even. Restart from identical field data at each size and use the same zero within each pair of runs. Averaging over fresh preparations gives
$$
\mathbb E[F(2hX)-2F(hX)]=u h^3 M_4/M_1+(4u^2+W)h^5 M_6/(4M_1)+O(h^7).
$$
Expanding $F'=A(F)$ at the origin gives the cubic and quintic coefficients. The positive spectral weights give the cubic term the same sign as $u$. The same finite set of prime powers gives $M_4/M_1\approx0.00212897057312$ and $M_6/M_1\approx0.000095530234$.

With finite timing precision, take a sample of clock readings at scale $h/2^n$, multiply each by $2^n/h$, and clip the result to $[0,1]$. If $|F(z)-z|\le Cz^3$ and the absolute timing error in each $y$ is at most $\delta$, the resulting value differs from $b_\gamma$ by at most $Ch^2 4^{-n}+2^n\delta/h$. Each halving cuts the geometric approximation term by a factor of four and doubles the instrument error term. The spectral average also carries finite sampling error. [Clock inversion, the prime-power certificate, and a finite-sample error bound](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368606338)

How small an acceleration can the zero-calibrated arc resolve at the waist point? Label positions on one side of the waist along a fixed short arc by the positive angle $s$, so its length is $r_0s$. Track the component $F(s)$ of projected acceleration along a registered unit normal. Fix the acceleration unit $M>0$. Suppose $F(Rz)/M$ is holomorphic on the unit disk, bounded in modulus by one, and real on the real axis. Set the analytic radius to $R=1/20$ and take readings at $s=\arctan(1/(2\gamma))$ for the first two positive zero ordinates. Write $a=s_1/R$ for the farther normalized position and $b=s_2/R$ for the nearer one. Each reading has absolute error at most $\delta M$. The errors may be correlated.

With both readings exact, the sharp worst-case recovery error at the origin is $Mab=0.33633717M$. Successively dividing out the disk factors $(z-c)/(1-cz)$ for the two zeros gives the bound. Their product attains it. With noise, put $d=(a-b)/(1-ab)$. When $\delta\ge d/(1+\sqrt{1-d^2})=0.18013318\ldots$ and $\delta\le1$, the nearer node alone attains the sharp two-reading bound $M(b+\delta)/(1+b\delta)$. Testing the one-node extremal function at the other nodes determines when this conclusion extends to a whole catalogue. At $\delta=0.10$, for any finite selection starting at or above the eleventh positive ordinate, the node nearest the waist achieves the worst-case precision of the entire selection. Starting at the tenth ordinate, pairing it with the four-thousandth strictly improves on using the latter alone.

How strongly linear estimation amplifies reading errors also depends on the noise allowance. For the first two positive ordinates at $\delta=0.10$, one optimal pair of linear weights in far-to-near order is $(-0.30629118,1.05311751)$, with worst-case data-error gain $1.35940869$. At $\delta=0.20$ one can use $(0,0.64521852)$, reducing the gain to $0.64521852$. Even with exact instrument readings, this estimator can then incur a bias of $0.48787624M$ on the allowed acceleration curves. A local submersion metric realizes the extremal curves. Take the squared length of one fiber direction to be $1+2wF(s)$, with $w=0$ along the arc and gradient equal to the measured unit normal. A null launch with that vertical direction reads $F(s)$. [Sharp two-node error, acceleration model and zero enclosures](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7358555104)

If the instrument can register the same oriented normal on both sides of the waist, conjugate zeros can mark the positions $s=\pm Ra$. Divide both acceleration reports by $M$ and take their mean to read the even part of $f(z)=F(Rz)/M$ at $z=a$. Taking the half-difference and dividing by $a$ reads the odd part divided by $z$ at the same point. Write the even part as $g(z^2)$ and the odd part as $zh(z^2)$. Both functions have modulus at most one on the unit disk. The waist acceleration is given in normalized units by $g(0)$, and its normalized gradient is $h(0)$. Each report samples at $a^2$. The mean has absolute error at most $\delta$, while the gradient report has absolute error at most $\delta/a$.

When $\delta<a$, the least worst-case error for recovering $h(0)$ is $(a^2+\delta/a)/(1+\delta a)$. If $a\le\delta$, the curves $f(z)=\pm z$ can produce the same pair of zero reports, and the gradient error radius reaches one. At $\delta=0.10$, the third positive zero and its conjugate give the most precise pair among the actual ordinates, with normalized error $0.39420132$. The fourth gives $0.39916761$, and the error is one from the thirtieth onward. For a gradient per unit physical arc length, multiply these errors by $M/(Rr_0)$. When the same two readings are used to recover the central value, the sharp error is $(a^2+\delta)/(1+\delta a^2)$, which decreases as the samples approach the waist. [Parity decomposition, optimal sample position and zero enclosures](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7358974699)

The growth of the derivatives determines when sampling identifies the reading. Let $L(n)=\log(e+n)$ and suppose the reading difference $R$ obeys $|R^{(n)}|\le C A^n n!L(n)^{\alpha n}$ throughout a fixed neighborhood containing the waist point. For $0\le\alpha\le1$, exact agreement at infinitely many distinct zero scales determines the difference throughout a neighborhood of the waist. The sampled roots accumulate there, so repeated applications of Rolle's theorem make every derivative vanish at the waist. Consecutive ratios of the equivalent derivative weights $W_n=\prod_{k=1}^{n} k L(k)^\alpha$ give the divergent series $\sum 1/(n L(n)^\alpha)$. The Denjoy–Carleman quasianalyticity criterion therefore makes these derivatives determine $R$ uniquely. For $0<\alpha\le1$ this also covers nonanalytic readings in the class.

For every $\alpha>1$, the two angular windows above can satisfy the same derivative budget and still yield agreement at every zero scale. Set $f(\eta)=\lambda\exp[-\exp(\eta^{-b})]\,\Xi(t(\eta))$ with $\lambda\ne0$. Choose the derivative-weight exponent $1<\beta<\alpha$ for the angular cutoffs, then choose its exponent so that $\beta+1/b\le\alpha$. The growth bound for the entire completed function on complex disks of radius proportional to $\eta^{1+b}$ gives the angle law derivative-weight exponent $1+1/b$. Installing the windows on the actual legs also requires derivatives of angular coordinates as the legs shrink toward the waist. The resulting spatial one-form coefficients have weight exponent at most $\beta+1/b$. The envelope is positive at every positive scale, so a coherent reading can still distinguish the routes between successive zeros. Decreasing $|\lambda|$ places the fidelity difference on the whole interval within any prescribed positive error band. This gives separate tests of uniqueness from exact samples and of the absolute precision the instrument needs. [Derivative estimates, fixed angular windows and readout precision](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351165483)

**Can one measurement at each zero scale detect weak torsion?** On the reflection-symmetric two-join branch above, register the first two tangent directions as oriented coordinates $i,j$ and put $k=i\times j$. Take a metric connection $\widetilde\nabla_XY=\nabla_XY+\tau X\times Y$ with the same geodesics. After transporting the third tangent back along the traversed path to the first junction, its representative in the common real spinor frame is $w=i\sin A+k\cos A$, where $A=\int_{BC}\tau\,ds$. Levi–Civita transport returns this tangent to $k$, and the material rotates it about the second leg. For a fixed continuous material, write $\tau_0$ for its coefficient at the waist point and $c=\lim_{\gamma\to\infty}\gamma|BC|>0$ for the scale factor of the physical leg. Then $\gamma A\to c\tau_0$. Address $10$ prepares the normal reference $k$ from the identity seed. A normalized squared-overlap measurement misses with probability $\sin^2 A$.

Even when $\tau_0\ne0$, a single independent trial at each positive zero counted with multiplicity can yield no misses over an entire sufficiently high tail, since $\sum_\gamma\gamma^{-2}<\infty$. Both criteria below assume a fixed material with $\tau_0\ne0$ and $m_\gamma$ independent trials at each zero. An ideal normal detector produces infinitely many misses almost surely precisely when $\sum_\gamma m_\gamma/\gamma^2=\infty$. With a known strictly positive dark-count background and known nonzero gain, the infinite observation laws for this material and the zero material are mutually singular precisely when $\sum_\gamma m_\gamma/\gamma^4=\infty$, assuming the background probability lies strictly below one. Address $42$ instead prepares $h=(1+i+j+k)/2$, giving squared overlap $(1+\sin(2A))/4$. Its response is first order in the small rotation. With a calibrated, nondegenerate background, the first repetition criterion then suffices to recover both the magnitude and the sign of $\tau_0$. Each trial requires a fresh target preparation. Multiplicity weights the spectral sum, and duplicating a recorded outcome adds no information. [Physical waist scale, sharp repetition criteria and native-gate calculations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352380991)

**If the dark count drifts between batches.** Read addresses $42$ and $3$ on two copies of the same prepared tangent within a batch. Both references have squared overlap $1/4$ at zero rotation. If the detector applies the same unknown additive background and known nonzero gain $\kappa$ to both readings, the expected click difference is $\kappa\sin(2A)/2$. The common background cancels exactly. Weight each independent pair’s click difference by $1/\gamma$ and divide the sum by $\kappa\sum_\gamma m_\gamma/\gamma^2$. When that spectral sum diverges and $m_\gamma$ counts reading pairs, the estimator converges almost surely to $c\tau_0$. A native reference $q$ prepared from the identity seed has zero-angle slope $2q_iq_k$ in $\{0,\pm1/2\}$. The absolute slope difference between two references is at most $1$, and these addresses attain it. With one reference per batch and an unknown background free to vary in an open interval, the background can absorb the material’s shift in click probability at sufficiently high zero scales. [Paired addresses and the strong law for repeated trials](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352380991)

### High zero cutoffs with an unknown mounting {#ou-waist-high-zero-unmounted}

In the [closed equal-time waist experiment](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-prime-frame), suppose the mount is fixed before each packet of calls. The mounting may differ between the one- and two-join alternatives. At waist scale $\eta$, write the returned rotation angle as $\theta_j=h_j\eta^2+o(\eta^2)$ for route $j$. For the [actual principal angles](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-principal-angle) at $X=1$, $M=Y=1/10$, the constants are $h_1\simeq2.436433$ and $h_2\simeq1.215137$. The rotation axis is unknown. Use the coherent forward interface of that experiment with the route conjugated by a hidden left native rotation on each call. On each call sample uniformly from the multiset of positive zero ordinates through cutoff $T$, independently of earlier calls, and use that draw to address the three primes $2,3,5$. Each prime has an independent circular offset with density $1+\cos(2\pi v)$. The analyzer phases and any independent sign flips are selected before the fresh draw. The discriminator receives the resulting averaged channel, with no zero, gate label, or controller record.

The minimum number of forward calls for any fixed worst-case route-conditional error bound in $(0,1/2)$, uniformly over the allowed mountings, is of order

$$
\frac1{\eta^2/\log T+\eta^4}
$$

as $\eta\downarrow0$ and $T\to\infty$. At the actual Cayley scales $\eta=\Theta(\gamma_\ast^{-1})$, taking $T=\gamma_\ast^\alpha$ for fixed $\alpha>0$ gives order $\gamma_\ast^2\log\gamma_\ast$. The scale-setting zero $\gamma_\ast$ and the fresh draws have separate roles.

To obtain the prime-address mean, put $a_T=T/(2\pi N(T))$ and $e_T=\log^2(3T)/N(T)$, with $N(T)$ counting the positive zeros with multiplicity. The frozen classical RH [@thm-ou-ch03-imported-rh] allows the [Landau power sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) to be divided by $\sqrt x$ for each fixed frequency ratio $x>1$. For analyzer phase $\phi_p$, the conditional sign mean at ordinate $\gamma$ is $(2/\pi)\cos(\gamma\log p+\phi_p)$. Thus $\phi_p=\pi$ gives a singleton mean $m_p=(2/\pi)a_T\log p/\sqrt p+O(e_T)$. A product of distinct signs uses rational frequency ratios $\prod p^{\pm1}$ of at least two primes. Unique factorization excludes an integer prime power even after inversion, so its mean is $O(e_T)$ uniformly in the phases. The same bound holds after independent sign flips. The native rotation matrix for $(1+s_1i+s_2j+s_3k)/2$ has off-diagonal entries that are half a signed linear sign plus half a product of two signs. In particular its mean has norm $O(a_T)$ since $e_T=o(a_T)$.

For a packet using coordinate $i$, retain the positive mean of its designated prime and make the other two signs independently fair by private flips. Further attenuate the designated sign by an independent flip so its mean is $m=\min(m_2,m_3,m_5)$. Use the actual finite means for this calibration. The budget counts forward calls after the common private setup. The rotation mean is now exactly $m[e_i]_\times/2$, where $[e_i]_\times n=e_i\times n$. Choose $i$ uniformly after mounting and keep it fixed for the packet. Run the channel on one half of a Bell state for the integer nearest $4z/(m h_1\eta^2)$ calls, with $z=\pi/3$. The other half stays idle. A single averaged call is within $O(\eta^4)$ in diamond norm of the unitary channel generated by the mean rotation vector $\theta_j m[e_i]_\times n/2$, where $n$ is the actual unit axis in the mount. Indeed the first-order generator is linear in the rotated axis and the unitary expansion has a remainder uniform in unit axes. Telescoping over the packet costs $O(\eta^2/m)$. Up to this error and an $o(1)$ error uniform in the mount, the Bell loss is

$$
\sin^2\!\left(z(h_j/h_1)\sqrt{1-n_i^2}\right).
$$

For $0\le d\le\pi/2$, $s\mapsto\sin^2(d\sqrt s)$ is concave on $[0,1]$. The chord bound and Jensen's inequality give the exact minimum $2\sin^2(d)/3$ and maximum $\sin^2(d\sqrt{2/3})$ for the average over the three axes. A coordinate-axis mounting and a mounting with all $n_i^2=1/3$, respectively, attain the bounds. Hence the gap between the worst one-join and best two-join limiting means is $2\sin^2(z)/3-\sin^2(z\sqrt{2/3}\,h_2/h_1)$, about $0.329$. Fixed repetition gives any fixed confidence once $m\ge C\eta^2$ for a sufficiently large constant $C$. For $m<C\eta^2$ use a fresh Bell state each call. Its loss probability is exactly $\sin^2(\theta_j/2)=h_j^2\eta^4/4+o(\eta^4)$ for every native rotation. The mean gap and variance are of order $\eta^4$. A threshold on $O(\eta^{-4})$ independent trials therefore gives any fixed error bound. Mounting before the packet setting matters because the rotation can otherwise align with that setting's omitted axis.

For the converse, the norm bound on the native mean and the uniform expansion show that every allowed averaged call is within $O(a_T\eta^2+\eta^4)$ of the identity channel in diamond norm. This bound is uniform in the antecedent settings, mount and route. Replacing calls one at a time with identity bounds the trace-distance advantage of any adaptive strategy with arbitrary quantum memory and a fixed call budget. A constant advantage needs $\Omega((a_T\eta^2+\eta^4)^{-1})$ calls. Together the two packet regimes give the claimed order.

#### The exact two-setting boundary with a common mount {#ou-waist-high-zero-two-settings}

Keep one mount across both settings, with the setting labels retained. Allow the two alternatives to choose their mounts independently. A setting of any unit direction $e$ can use a common smaller gain $m'=\min_p m_p/\sqrt3$. Privately choose the singleton program for coordinate $i$ with probability $m'|e_i|/m_{p_i}$, reversing its retained sign when $e_i<0$. With the remaining probability make all signs fair. The probabilities sum to at most one, and the exact rotation mean is $m'[e]_\times/2$. For two native coordinate axes the preceding calibration already gives the larger common gain $m$.

Let $e,f$ be the two unit settings, $c=|e\cdot f|<1$, and $u$ the unit route axis. In the coherent regime $\eta^2/m'\to0$, the limiting Bell loss at a setting $a\in\{e,f\}$ is $\sin^2(z h_j\sqrt{1-(u\cdot a)^2}/h_1)$ with the common packet calibration above. For $0<z\le\pi/2$ this is an increasing function of the underlying squared response $h_j^2(1-(u\cdot a)^2)$. The exact distance in maximum norm between the two sets of labeled squared responses is

$$
\max\{0,\,h_1^2(1-c)/2-h_2^2\}.
$$

Indeed the sum of the two squared axis projections is at most $1+c$, the top eigenvalue of $ee^{\mathsf T}+ff^{\mathsf T}$. Some response for the first route is therefore at least $h_1^2(1-c)/2$. Both responses of the second are at most $h_2^2$. Orient the settings so their dot product is nonnegative. The normalized bisector makes the two first-route responses equal to the lower endpoint, and a unit normal to the two settings makes both second-route responses equal to the upper endpoint. This attains the distance when it is positive. As the first route axis moves from the bisector to the common normal along their great circle, its two responses remain equal and fill the diagonal from the lower endpoint to $h_1^2$. Thus the record sets intersect when $h_2^2\ge h_1^2(1-c)/2$.

Applying the increasing Bell loss function to both coordinates gives the sharp limiting probability gap $\max\{0,\sin^2(z\sqrt{(1-c)/2})-\sin^2(z h_2/h_1)\}$. An adversarial error bound per probability must be strictly less than half this gap to guarantee separation of the two limiting record sets. The midpoint of the two attaining records is ambiguous at equality. For the actual route constants and two orthogonal settings at $z=\pi/3$, the gap is about $0.20629$. For finite packets subtract the two route-specific probability approximation bounds from the limiting gap before taking half. At sufficiently small $\eta$ in the coherent regime this uses two settings and $\Theta(\eta^{-2}\log T)$ calls at fixed confidence.

With signed vector readout, the [two-axis recovery calculation](#ou-two-axis-proper-time) applies to the same two settings. They observe the two components of $A(v)=(e\times v,f\times v)$ for $v=h_j u$. Up to the common known factor, these are the rotation vectors of the coherent limits. The operator $A^{\mathsf T}A=2I-ee^{\mathsf T}-ff^{\mathsf T}$ has eigenvalues $1-c,1+c,2$. The exact Euclidean separation of the two vector record sets is $(h_1-h_2)\sqrt{1-c}$: the smallest singular value and the reverse triangle inequality give the lower bound, and parallel alternatives along a smallest-singular direction attain it. This readout uses signed process tomography of each repeated channel, with a common angle scale below $\pi$ so the rotation logarithm is unique. One fixed singleton setting can lose the entire leading generator when the mount puts the rotation axis along that setting. At this mount the native average is within $O(\eta^4)$ of the identity in diamond norm, so the scalar and vector versions both need $\Omega(\eta^{-4})$ calls in the worst case with that single setting.

#### How much can the mount drift between the two settings? {#ou-waist-high-zero-mount-drift}

Use the two labeled Bell settings with the same gains and packet calibration. Use one fixed mount for all repetitions of each setting. The second mount may differ from the first by a rotation of angle at most $\delta$. In each route the measured axis may then move from a line $[u]$ to a line $[v]$ with $d([u],[v])\le\delta$, where $d([a],[b])=\arccos|a\cdot b|$. Conversely every such pair of lines is realizable by rotating the mount through their smaller angle. The two routes may choose different pairs of mounts. Write $\alpha=d([e],[f])$, $r=(\alpha-\delta)_+/2$, and $x_+=\max(x,0)$.

The two sets of labeled squared responses have exact maximum-norm distance $(h_1^2\sin^2 r-h_2^2)_+$. To see the lower bound, the projective triangle inequality gives
$$
d([e],[u])+d([f],[v])\ \ge\ \alpha-\delta .
$$
At least one first-route squared response is therefore at least $h_1^2\sin^2 r$. Both second-route coordinates are at most $h_2^2$.

Orient $e,f$ to have nonnegative dot product and move each along the shorter great-circle arc toward the other by $r$, arriving at $u_0,v_0$. Their mutual angle is $\min(\alpha,\delta)$ and their responses both equal the lower endpoint. A common unit normal $k$ to $e,f$ on the second route gives both upper endpoints. The two first-route axes can also move to that common normal by taking $u_t=\cos t\,u_0+\sin t\,k$, $v_t=\cos t\,v_0+\sin t\,k$ for $0\le t\le\pi/2$. Their dot product is $\cos^2t\cos(\min(\alpha,\delta))+\sin^2t$, so the drift cap continues to hold. Both first-route responses increase together from $h_1^2\sin^2r$ to $h_1^2$. Thus the two records collide whenever $h_2^2\ge h_1^2\sin^2r$. This also handles $\delta\ge\alpha$, with $u_0=e$ and $v_0=f$.

For $0<z\le\pi/2$, the calibrated Bell transformation is increasing in the squared response. It gives exact limiting probability gap
$$
g_\delta=\bigl[\sin^2(z\sin r)-\sin^2(z h_2/h_1)\bigr]_+ .
$$
The strict per-reading noise allowance is half the positive gap. For finite packets first subtract the route-specific uniform approximation allowances from $g_\delta$. When that residual is positive, both settings can be sampled with a fixed number of repetitions at fixed confidence, keeping each packet's setting and mount fixed. A positive limiting gap occurs exactly when $\delta<\alpha-2\arcsin(h_2/h_1)$. For the actual waist coefficients and two orthogonal settings, the critical cap is about $30.1672^\circ$. For instance, at $\delta=15^\circ$ and $z=\pi/3$, the limiting probability gap is about $0.10539$.

#### Three orthogonal settings in chronological order {#ou-waist-high-zero-three-setting-drift}

Use three labeled orthogonal settings $e_1,e_2,e_3$ in that order, with the same static mount on repetitions of each setting and at most $\delta$ axis-line drift between consecutive settings. The first and third mounts have no further constraint. Normalize the two angle magnitudes to $1$ and $k=h_2/h_1\in(0,1)$. In the same coherent limit, the two scalar Bell record sets first intersect at

$$
\delta_3(k)=
\begin{cases}
\arccos(k/\sqrt2)-\arcsin k, & 0<k\le 1/\sqrt5,\\
\arctan((\sqrt{2-k^2}-k)/(2k)), & 1/\sqrt5< k<1 .
\end{cases}
$$

The common monotone Bell transformation lets us work in normalized squared responses $x_i$, so a collision has $0\le x_i\le k^2$. For a route of magnitude $h$ the setting-axis distances are $\rho_i=\arcsin(\sqrt{x_i}/h)$. The middle mount has $|n_2|=\cos\rho_2$. To reach each endpoint under the drift cap, its distance to the endpoint's setting axis must differ from $\rho_i$ by at most $\delta$. This condition follows from the triangle inequality and is sufficient by moving along a great circle to the required distance. Thus the possible values of $n_1^2$ and $n_3^2$ each form an interval. Their sum must be $\sin^2\rho_2$.

Set $G(x)=\cos^2(\min(\pi/2,\arcsin\sqrt x+\delta))$ and $F(x)=\cos^2((\arcsin\sqrt x-\delta)_+)$. The two interval tests together reduce to
$$
G(x_1)+G(x_3)\le x_2\le k^2\bigl(F(x_1/k^2)+F(x_3/k^2)\bigr),\qquad x_2\le k^2 .
$$
The left inequality for the smaller route is weaker since $G$ decreases and its prefactor is $k^2$. The right inequality for the larger route is weaker since $F$ decreases. Expanding the cosines shows that $G$ is convex and $F$ concave. On their nonconstant pieces the nonlinear terms are respectively $-\sin(2\delta)\sqrt{x(1-x)}$ and $+\sin(2\delta)\sqrt{x(1-x)}$. At each interior join with a constant piece the derivative is zero. Averaging $x_1,x_3$ therefore preserves feasibility. Write their common square root as $s$.

Let $\beta=\arccos(k/\sqrt2)$. The lower test requires $\arcsin s+\delta\ge\beta$. For $k\le1/\sqrt5$ this forces $\delta\ge\beta-\arcsin k\ge\pi/4$. At equality the record $x_1=x_2=x_3=k^2$ passes both tests, since $F(1)=\sin^2\delta\ge1/2$.

For $k>1/\sqrt5$ write $t=\arctan((\sqrt{2-k^2}-k)/(2k))<\pi/4$. Put $s_\ast=\sin(\beta-t)=k\sin(t+\pi/4)$; the equality follows by multiplying out $\tan t$. At $\delta=t$ and $s=s_\ast$ the two bounds on $x_2$ equal $k^2$, giving a collision. For $\delta\le t$ the lower test forces $s\ge s_\ast$. Then $\arcsin(s/k)\ge t+\pi/4>\delta$, and comparing the two bounds on $x_2$ requires
$$
\frac{\sqrt{1-s^2}-\sqrt{k^2-s^2}}{2s}\le\tan\delta .
$$
The function on the left is increasing for $s\ge k/\sqrt{1+k^2}$, by differentiating it as a function of $1/s^2$. In fact $s_\ast\ge k/\sqrt{1+k^2}$, since $\tan t\ge (1-k)/(1+k)$. After clearing denominators and squaring the latter comparison, the numerator difference is $2(1-k)(k^3-k^2+3k+1)>0$. At $s_\ast$ the left side equals $\tan t$, excluding any earlier collision.

For the actual waist pair, $\delta_3\simeq39.58078^\circ$. Below this cap the compact limiting record sets have positive separation. At the cap the interval construction gives explicit coincident limiting records.

For noisy reports, the [probability interval test](appendix-a-waist-bell-error.md#ou-waist-bell-box) gives the sharp limiting error allowance and an explicit finite-packet correction.

#### Exact risk for a single native coordinate setting {#ou-waist-high-zero-single-risk}

For a fixed budget of $n$ forward calls, give the two routes equal prior probabilities and take the worst pair of allowed mountings. Restrict the experiment to the calibrated singleton setting on one native coordinate, with private fresh signs and no controller record. Put $p_j=\sin^2(\theta_j/2)$. The minimum worst-mount mean error, even with adaptive operations and quantum memory, is

$$
\frac12\left(1-\operatorname{TV}(\operatorname{Bin}(n,p_1),\operatorname{Bin}(n,p_2))\right).
$$

Here $\operatorname{TV}$ is half the sum of absolute mass differences. For example use the first coordinate $e_1$ as the setting and mount both route axes along it. Conditional on either retained sign $s_1$, the other two signs are independent and fair. The four images of $e_1$ under the native rotations are $e_2,-e_2,e_3,-e_3$, each once. The channel on this mount is exactly $(1-p_j)\operatorname{id}+p_j\Psi$, where $\Psi$ applies the Pauli operation on axis $e_2$ or $e_3$ with equal probability. Average the two signs of each axis in the unitary expansion to cancel its linear commutator term. Thus an independent Bernoulli flag with mean $p_j$ can drive every call through operations common to both routes. The flag record is sufficient to simulate the output of any adaptive policy on the blind mount. The count of flags is sufficient for the two Bernoulli laws, so data processing gives the binomial lower bound. Conversely, use a fresh Bell state at each call and record loss. Its probability is exactly $p_j$ for every axis and every native conjugation. The likelihood test on the loss count attains the bound at every mount.

If $n\eta^4\to\lambda<\infty$, then the two binomial laws converge in total variation to $\operatorname{Pois}(\lambda h_j^2/4)$. The binomial-to-Poisson total variation error is at most $2np_j^2$, and $np_j\to\lambda h_j^2/4$. The limit of the exact risk follows and equals the [uniform tetrahedral frame benchmark](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-frame-memory). In particular, the single fixed setting and its blind mount give a finite-budget meaning to the $\eta^{-4}$ branch of the call order.

## Exact algebraic transport of a short physical leg {#ou-oblique-geodesic-transcendence}

`ARGUED` Work in a sufficiently short convex chart at the regular waist. Take a physical minimizing geodesic with algebraic endpoint normals in algebraic oriented frames. Assume its angular projection is nonconstant. If the leg leaves the waist, its conserved angular momentum $p$ is transcendental. Its full signed transport has algebraic coefficients precisely when the endpoint latitudes satisfy $\lambda_1=-\lambda_0$. The waist and pure meridians have algebraic transport for algebraic endpoints. A qualifying oblique leg departing the waist has a nonalgebraic tangent ray there.

Put $b=1/\sqrt2$, $A=b-1/2$ and $B=b+1/2$. Choose azimuth increasing along the physical leg, with total change $\Phi>0$. The angular section is fixed by reflection and uniqueness. If $p$ were algebraic, $x=\tan(\lambda/2)$ would express the azimuth as an integral on the elliptic curve

$$
E:\quad y^2=(A-Bx^2)^2-p^2(1+x^2)^2,\qquad
\omega=i\,d\varphi=\frac{2ibp(1+x^2)\,dx}{(A-Bx^2)y}.
$$

The physical sheet uses $y=(1+x^2)R(\lambda)b\,d\lambda/ds$, with $s$ physical arclength. The formula extends through a latitude turn because $dx/y$ is regular at a branch point. Since the leg leaves the waist, $0<p<A$. The four roots of the quartic are distinct, with squared values $(A-p)/(B+p)$ and $(A+p)/(B-p)$. At infinity the differential is regular. Its four simple poles form the two sheets over $x=\pm\sqrt{A/B}$, at which $y=\pm ip(1+x^2)$. Substitution in the residue formula gives residues $\pm b/\sqrt{AB}=\pm\sqrt2$. The algebraic endpoint normals make both endpoints on $E$ algebraic and give an algebraic number $e^{i\Phi}$.

Let $D$ be the reduced modulus of these four poles and $J_D$ the generalized Jacobian of $E$ with that modulus. It is an extension of the ordinary elliptic Jacobian by a rank-three torus. The algebraic based Abel map pulls an invariant algebraic differential $\alpha$ on $J_D$ back to $\omega$. In the analytic presentation of $J_D$ as the dual space of forms modulo integration periods, the torus periods are generated by the small loops around the punctures, with one sum relation. Each period is $2\pi i$ times a torus cocharacter, and evaluating $\alpha$ on it gives $2\pi i$ times the corresponding residue. Hence on integral torus cocharacters the values of $\alpha$ are in $\sqrt2\mathbb Z$. The Abel path logarithm $u$ has algebraic exponential and $\alpha(u)=i\Phi$. [Generalized Jacobians and their periods](https://arxiv.org/pdf/1805.10104#page=53)

Apply Wüstholz's analytic subgroup theorem in its logarithm formulation to $(u,i\Phi)$ in the Lie algebra of $J_D\times\mathbb G_m$. This vector has algebraic exponential and lies in the algebraic hyperplane $\alpha(v)-w=0$. A connected algebraic subgroup $H$ contains the vector in its complexified Lie algebra, which lies in that hyperplane. Its projection to the last multiplicative factor is nontrivial because $i\Phi\ne0$. The quotient of $H$ by its torus is an abelian variety, which has no nonconstant map to $\mathbb G_m$. Thus this projection is nontrivial on the torus of $H$. An integral cocharacter of this torus has a nonzero integer last coordinate. The hyperplane condition puts that integer in $\sqrt2\mathbb Z$, a contradiction. This proves transcendence of $p$. At a waist endpoint the physical meridional-to-horizontal slope has magnitude $\sqrt{R(0)^2-p^2}/p$. An algebraic slope would give algebraic $p^2$. [Analytic subgroup theorem](https://arxiv.org/pdf/1805.10104#page=59) · [Original theorem](https://doi.org/10.2307/1971515)

In particular, two mixed legs with algebraic endpoint normals cannot make an actual right join at the waist when their physical lengths and their positive endpoint-normal overlaps match. These two readings determine absolute latitude and angular distance in the short chart, so the two physical slopes have the same magnitude $\sigma$. The dot product of the two normalized horizontal azimuth directions is algebraic. Rightness would make it equal to $\pm\sigma^2$, which is transcendental. For small rational $q>0$ take absolute latitude $2\arctan(q/10)$ and angular distance $2\arctan q$. The resulting $\sigma$ tends to $b/[10R(0)]<1$. Such a prescribed clock admits right joins with real azimuths and excludes them with algebraic azimuths.

The normal-minor leg has algebraic signed transport, from the algebraic minimal rotation between its two endpoint normals. Its angular section has an algebraic perpendicular axis. Let $A_P=\int_P\sin\lambda\,d\varphi$ and $R_j=R(\lambda_j)$. The actual correction relative to the normal-minor leg has signed half-angle given by half their area-integral difference. The two endpoint expressions $\arccos(p/R_j)$ for $A_P$ enter with equal or opposite signs depending on the latitude turns. At a turn $p=R(\lambda)$ and the arccosine term is zero. A turn at either endpoint would contradict transcendence of $p$. If $c=\cos A_P$, squaring the product of the two square roots in the cosine formula gives

$$
p^2=\frac{(R_0R_1)^2(1-c^2)}{R_0^2+R_1^2-2R_0R_1c}.
$$

If $R_0\ne R_1$, the positive denominator makes algebraicity of the transport correction impossible. Equal nonzero endpoint latitudes give a latitude turn, so the magnitude of $A_P$ is $2\arccos(p/R_0)>0$ and the same inverse applies. For sufficiently short lengths the latitude stays on its initial side in this last case. The unit-speed equation has the form $\lambda''=-a(s)\lambda$ with $0\le a\le K$ locally. Two zeros would contradict the Dirichlet Poincaré inequality on an interval shorter than $\pi/\sqrt K$. Strict acceleration toward the waist then gives the unique turn. For opposite endpoint latitudes, the isometry $(\lambda,\varphi)\mapsto(-\lambda,\Phi-\varphi)$ exchanges the vertices. Uniqueness gives antisymmetry of latitude in azimuth for both the physical and the normal-minor leg, so both area integrals vanish and their signed transports agree exactly.

Any finite product of algebraic bilateral quaternion gates has algebraic full-frame coefficients in algebraic frames. Its signed lift is algebraic as well, since the spin covering has finite algebraic fibres. Therefore the oblique waist-departure case prevents exact one-leg reproduction by such gates even for double-rational endpoints. A mixed leg arriving at the waist can be followed by one or two algebraic waist geodesics with actual right joins by using successive perpendicular angular directions. Their algebraic factors preserve the obstruction to the full route transport when there is just one nonalgebraic factor. Products of several oblique corrections can have other cancellation conditions.

The cancellation case also gives an exact rational signed family. At opposite latitudes $-\lambda,+\lambda$ with angular separation $\Phi$, the normal-minor signed denominator squared is $2+2\langle N_0,N_1\rangle=4\cos^2\lambda\cos^2(\Phi/2)$. Choose $\lambda=2\arctan a$ and $\Phi=4\arctan q$ for small positive rational $a,q$. Both endpoint normals and their registered body rays are rational, and the positive denominator and the signed step are rational. The actual oblique leg shares this exact signed step even with its transcendental momentum. The earlier Clairaut obstruction separates the two geometric trajectories.

## Single-axis registration and proper-time sampling

### One Hopf direction on the regular spindle {#ou-actual-body-one-axis-meridian}

`ARGUED` In the three-dimensional spindle the registered unit spinor has positive scalar representative $q=a+bi+cj$. Keep only the observed Hopf direction $H_i(q)=qi\bar q$. It has coordinates $(1-2c^2,2bc,-2ac)$ in $i,j,k$. For $c\ne0$ the first coordinate gives $|c|$, the last gives its sign, and the two transverse coordinates recover $a,b$. The regular meridian $c=0$ has the single common report $i$.

Put $(a,b)=\sqrt{1-c^2}(\cos\phi,\sin\phi)$. The round carrier has line element $dc^2/(1-c^2)+(1-c^2)d\phi^2$, and the observed direction has line element $4dc^2/(1-c^2)+4c^2(1-c^2)d\phi^2$. Thus the singular values are $2$ and $2|c|$ relative to the round carrier. On a compact regular registration patch the body and carrier metrics are uniformly equivalent, so inverse conditioning grows as $1/|c|$ near the meridian.

The finite same-sign bound has the same sharp gain. For $|c|,|c'|\ge c_*>0$, put $\lambda=\arcsin|c|$, $r=\cos\lambda$ and $u=(\cos\phi,\sin\phi)$, with primed variables for the other spinor. The squared spinor chord is
$$
4\sin^2((\lambda-\lambda')/2)+rr'|u-u'|^2,
$$
and for $cc'>0$ the squared report chord is
$$
4\sin^2(\lambda-\lambda')+4|cc'|rr'|u-u'|^2.
$$
The radial chord quotient is $2\cos((\lambda-\lambda')/2)\ge2c_*$, and the angular quotient is $2\sqrt{|cc'|}\ge2c_*$. Varying $\phi$ at fixed $|c|=c_*$ attains the bound. On a patch with $a\ge a_*>0$, opposite signs at the same cutoff differ in the last reported coordinate by at least $4a_*c_*$.

In the static product clock with the registered body metric, the paths $q(t)=e^{i\phi_0}$ and $q(t)=e^{i(\phi_0+\eta\sin^2(\pi t/L))}$ share signed endpoints and every timed $H_i$ report. On a regular meridian compactly inside $0<\phi<\pi/2$, body speed is $|\dot\phi|/\sqrt2$. The first path has proper time $L$, and the second has strictly smaller proper time with a fixed subluminal margin for small $\eta>0$. For nonzero fixed $c$ replace each spinor by $\sqrt{1-c^2}q+cj$. Their report chords are $2|c|$ times their spinor chords, while their body proper-time gap converges to the same positive gap as $c\to0$. This gives poor uniform conditioning on regular patches that permit arbitrarily small transverse separation. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304482613)

Which one-axis report collapses depends on the analyzer. For a unit imaginary axis $n$ put $Jq=qn$, $e=-Jn_0$ with $n_0=k$ normal to the selected carrier, and $c_n(q)=\langle q,e\rangle$. The right phase circle $q\cos t+Jq\sin t$ meets the carrier only at an antipodal pair when $c_n\ne0$. Otherwise the circle lies in the carrier. The smaller singular value is $2|c_n|$ because it is twice the normal component of the fiber tangent. The same finite secant bound follows from $|H_n(q)-H_n(q')|^2=4(1-\langle q,q'\rangle^2-\langle Jq,q'\rangle^2)$ by splitting the carrier into $e$ and its perpendicular two-plane. For $n=k$, $e=1$ and $c_k=a>0$, so a single perpendicular analyzer suffices on the selected spindle. Its inverse gain is at most $1/(2a_*)$ on a patch with $a\ge a_*>0$. An analyzer with a nonzero in-plane component has regular zeroes of $c_n$ and a collapsed fiber. [General-axis gain](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304578529)

### Fourth-order sampling in the actual body metric {#ou-actual-body-intrinsic-proper-time}

`ARGUED` Use the static product $dt^2-g$ with the actual body metric $g$ on a compact regular patch and impose a fixed speed cap $v<1$. Two oriented nonparallel Hopf readings recover the spinor ray at each timed sample. The regular registration turns these rays into positions in the body metric. The perpendicular calibrated direction also supplies these positions on the selected three-dimensional spindle. Assume a bounded $C^{3,1}$ path norm in local charts, with gaps short enough to fit in common convex normal charts. For a gap of duration $\ell$ and endpoint distance $d$, set $\tau_{\mathrm{geo}}=(\ell^2-d^2)^{1/2}$. At the gap midpoint let $V$ be the velocity and $A$ its covariant acceleration. Then the geodesic estimate has the leading discrepancy
$$
\tau_{\mathrm{geo}}-\tau_{\mathrm{gap}}
=\frac{\ell^3}{24}\left(
\frac{\|A\|_g^2}{\sqrt{1-\|V\|_g^2}}+
\frac{\langle V,A\rangle_g^2}{(1-\|V\|_g^2)^{3/2}}
\right)+O(\ell^5).
$$

To see why this uses intrinsic acceleration, take normal coordinates $y$ at the path midpoint. For bounded coordinate vectors $z$, the difference between metric and Euclidean squared lengths is bounded by $C|y\wedge z|^2$. The Gauss lemma annihilates the radial component, and the metric is Euclidean to second order at the chart origin. The true path is $y(t)=tV+O(\ell^2)$ with velocity $V+O(\ell)$, so the correction to its lapse integral is $O(\ell^5)$. The straight coordinate chord and the constant-speed minimizing geodesic have the same position and velocity estimates. Comparing their energies bounds $d^2/\ell^2-|\overline{y'}|^2$ by $O(\ell^4)$, since the straight chord minimizes Euclidean energy. Taylor expansion of $\sqrt{1-|y'|^2}$ about its mean velocity gives the stated coefficient. The centered covariance contributes $\ell^3 A\otimes A/12$, and the leading terms of odd order in the midpoint coordinate integrate to zero.

Compute a correction using only retained samples on a mesh with gaps between fixed positive multiples of a common spacing $H$. In the normal chart at the first sample of each gap, use the chord velocity for $V$ and the midpoint second derivative of the cubic through the gap endpoints and their immediate neighbors for $A$. At either end of the full mesh use the nearest three samples and their interpolating quadratic. The metric there is Euclidean up to $O(H^2)$. In that chart the true midpoint differs from half a chord by $O(H^2)$, and the connection vanishes on the radial velocity along the chord. The interior coefficient error is therefore $O(H^2)$, and the two end coefficient errors are $O(H)$. Subtract these sampled coefficients with the indicated $\ell^3/24$ weights and sum to obtain absolute error $O(H^4)$.

Reflection of the whole sampled path is an isometry of the actual metric. Each normal-coordinate stencil transforms by the differential of the same isometry at its basepoint, so both the geodesic estimates and the sampled corrections are exactly reflection invariant. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304391236)

## The least prime-power shell for two consecutive waist turns {#ou-prime-power-waist-turns}

`ARGUED` Fix an odd prime $p$ and the registered Cartesian frame of the actual waist sphere. Its induced metric is the round metric of radius $(\sqrt2-1)/2$, and reflection makes this sphere totally geodesic in the body. Consider successive shortest legs of angles strictly between zero and $\pi/2$. Among the shells of directions with coordinate denominators dividing $p^k$, the least $k$ admitting two consecutive right turns is exactly two. [Round waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

To see the lower bound, put $N=p^2$ and write three consecutive directions as $A/p,B/p,C/p$ with $|A|^2=|B|^2=|C|^2=N$ and integer vectors. Set $U=A\cdot B$ and $V=B\cdot C$. The two tangent projections at the joint are proportional to $A-UB/N$ and $C-VB/N$. A right turn means $N(A\cdot C)=UV$. The acute nonzero leg conditions give $0<U,V<N$. Thus $U=pu$ and $V=pv$ with $1\le u,v<p$. By computing the squared volume after perpendicular projection off $B$,
$$
\det[A,B,C]^2=p^2(p^2-u^2)(p^2-v^2).
$$
The determinant has $p$-adic valuation exactly one. If $B$ were nonzero modulo $p$, it would be isotropic over $\mathbb F_p$, with the isotropic residues of $A,C$ perpendicular to it. Any isotropic vector in $B^\perp$ is a multiple of $B$. An independent such vector would span a two-dimensional totally isotropic space contained in its one-dimensional orthogonal complement. Subtracting suitable multiples of the column $B$ from $A,C$ would therefore make both columns divisible by $p$, a contradiction. Hence $B$ is a signed coordinate axis multiplied by $p$. Conversely, at an axis a right turn is exactly perpendicularity of the projected integer coordinate pairs. Two consecutive right turns on this shell would give consecutive signed coordinate-axis directions, with dot product in $\{-1,0,1\}$. Such a leg cannot be acute and nonzero. This also excludes smaller denominators dividing $p$.

For existence on the next shell, write $p=a^2+b^2+d^2+e^2$ by the four-square theorem, assigning terms so both pairs $(a,b)$ and $(d,e)$ have a nonzero entry. Conjugation of $i$ by $(a+bi+dj+ek)/\sqrt p$ gives a rational direction $C$ whose first coordinate is $(2(a^2+b^2)-p)/p$. After an overall sign choose $c=C\cdot B\in(0,1)$ for $B=(1,0,0)$. The numerator of $c$ is nonzero modulo $p$. Let $A$ have first coordinate $c$ and take its other two coordinates from those of $C$ by a quarter turn. Set
$$
D=cC+B\times C.
$$
Then $D$ is a unit direction and $B\cdot A=B\cdot C=C\cdot D=c$. The turn at $B$ is right by the transverse quarter turn. At $C$ the two tangent projections are proportional to $B-cC$ and $B\times C$, which are perpendicular. Thus $A\to B\to C\to D$ gives two right turns, with all three angles $\arccos c$ and identical physical leg times at a common constant speed. The first coordinate of $D$ is $c^2$, so its reduced denominator is exactly $p^2$. The four coordinates sets are on the same arithmetic shell after clearing to denominator $p^2$.

For $p=5$, take $A=(3,-4,0)/5$, $B=(1,0,0)$, $C=(3,0,4)/5$ and $D=(9,-20,12)/25$. The dot and right-turn relations are exact integer equalities after clearing denominators.

### A denominator obstruction to matching a one-turn route {#ou-prime-power-waist-clock-obstruction}

The equal-angle two-turn route admits a real, equal-length, equal-endpoint one-turn comparison only for one choice of the relative turn signs. For a rational one-turn comparison its common adjacent cosine $c$ must have a reduced denominator with at least two distinct odd prime divisors, each congruent to $1$ or $3$ modulo $8$. In particular the equal-angle construction above has no all-rational one-turn match, even allowing an unrestricted denominator for the one-turn joint.

To prove this, write $A=cB\pm(B\times C)$ and $D=cC\pm(B\times C)$. Their endpoint cosine is $H=c^3\pm(1-c^2)$. A one-turn comparison with acute angles $P,Q$ must satisfy $P+Q=3\arccos c$ and $\cos P\cos Q=H$. Thus $c>1/2$ and, with $K=4c^3-3c$, one must have $H\le(1+K)/2$. The plus sign is impossible because $(1+K)/2-H=(c-1)(2c^2+4c+1)/2<0$. In the minus case, $H>0$ implies $c>3/4$. Conversely, when $H=c^3+c^2-1>0$ the real comparison exists. The upper bound is strict by $(1+K)/2-H=(1-c)(3-2c^2)/2>0$. If the total angle is at most $\pi/2$, the infimum of the product over acute legs with that total is $K$, and $H-K=(1-c)(3c-1)(c+1)>0$. For total angle above $\pi/2$ the infimum is zero. A spherical right triangle with the resulting leg angles can be mounted between the same endpoints.

If both leg cosines are rational, their squared sum and difference give two rational squares:
$$
\begin{aligned}
(\cos P+\cos Q)^2&=[(1+c)(2c-1)]^2[1-2(1-c)^2],\\
(\cos P-\cos Q)^2&=[(1-c)(2c+1)]^2[3-2c^2].
\end{aligned}
$$
Indeed $\cos(P-Q)=2H-K$. Write $c=u/D$ in lowest terms. There must be integer squares $m^2=D^2-2(D-u)^2$ and $n^2=3D^2-2u^2$. An even $D$ gives $m^2\equiv2\pmod 4$, impossible. For odd $D$, $m,n$ are odd and positive, and $r=(n+m)/2$ and $s=(n-m)/2$ give $rs=D(D-u)$. Put $x=1-c\in(0,1/4)$. Then $m/D=\sqrt{1-2x^2}\ge1-2x^2$ and $n/D=\sqrt{1+4x-2x^2}>1+x$, so $D<r<2D$ and $0<s<D$. For an odd prime divisor $p$ of $D$, the congruence $m^2\equiv-2u^2\pmod p$ implies the stated residue condition. Moreover $p$ cannot divide both $r,s$, which would force $p\mid m$. If $D=p^k$, all $k$ factors of $p$ must divide one of $r,s$, contradicting their strict ranges.

The same two square equations constrain composite denominators. Put $h=D-u$. Then $r,s$ are coprime. A common odd prime would divide both $m,n$ and hence $Dh$, although $m^2=D^2-2h^2$ is nonzero modulo any such prime by $\gcd(D,h)=1$. They cannot both be even since $m,n$ are odd and $r+s=n$. With $m<D$, $n<D+2h$ one has $0<r-D<h$, and $rs=Dh$ gives $0<s<h$. Therefore $D$ factors as the coprime product $\gcd(D,r)\gcd(D,s)$, with both factors strictly between one and $h$. Each divides $r-D$ or $s$, respectively. In particular $h^2>D$ and every full prime-power divisor of $D$ is smaller than $h<D/4$. This also excludes $D=3p^k$ for primes $p\ne3$.

For a rational $c$ in the real admissible interval the exact all-rational criterion is that $1-c^2$ be a sum of two rational squares and both displayed square factors be rational squares. Necessity of the carrier condition follows by taking the rational orthogonal reflection that moves the middle vertex to $e_1$. Conversely choose $C=(c,y,z)$ from the carrier condition and construct the three-leg route with the minus sign. The two other squares give rational acute leg cosines $a=\cos P$, $b=\cos Q$. A rational one-turn joint is
$$
X=\frac{(a-Hb)A+(b-Ha)D+(H-K)(A\times D)}{1-H^2}.
$$
The first two terms give the desired endpoint dot products. The Gram determinant is $(1-a^2)(1-b^2)=(H-K)^2$, so the perpendicular component makes $X$ unit. With $1-c=2t/(1+2t^2)$ the simultaneous square test becomes $y^2=4t^4+16t^3-4t^2+8t+1$. The remaining carrier requirement is that $t(2t^2-t+1)$ be a sum of two rational squares. For $t=A'/B'>0$ in lowest terms this means that $A'$, $B'$, and $2A'^2-A'B'+B'^2$ are each sums of two integer squares, since the three factors have no shared odd prime. In particular $A'\not\equiv2B'\pmod7$. Otherwise the identity $4(2A'^2-A'B'+B'^2)=(2B'-A')^2+7A'^2$ would force an odd valuation at seven.

The exact integer replay checks the two-turn construction and the single-shell classification for seven primes.

~~~sh
python3 books/omega-unification/replay/prime-power-waist-turns.py
~~~

## Reflection classes under the meridian ternary comparison {#ou-actual-body-meridian-heap-classes}

`ARGUED` On a fixed regular meridian let $q(\theta)=e^{i\theta}$ and apply the Omega ternary comparison $[x,y,z]=xy^{-1}z$. Center the three angles at the waist, writing $u,v,w$, and assume $|u|+|v|+|w|<\pi/4$ so every compared output stays in the regular meridian. The output coordinate is $u-v+w$. A common reflection of all three inputs negates that output. Separate input reflection classes determine a unique output class precisely when at most one of $u,v,w$ is nonzero. Indeed requiring $(s_1u-s_2v+s_3w)^2$ to be constant over the eight sign patterns forces its three distinct pair-sign coefficients $-2uv,2uw,-2vw$ to vanish.

The simultaneous-reflection-invariant squares and pair products do determine the output through
$$
(u-v+w)^2=u^2+v^2+w^2-2uv+2uw-2vw.
$$
A fixed finite spectral height space can recover the odd Hopf height products from disk measurements. For the angular products use $u=-\arcsin Z/2$ for height $Z$, and multiply the recovered $Z_iZ_j/4$ by the two even factors $\arcsin(Z_i)/Z_i$ and $\arcsin(Z_j)/Z_j$ with their limiting values at zero. On a compact regular band these factors are Lipschitz in the corresponding squared heights. Thus a linear kernel error gives a linear error in the squared ternary output, with square-root resolution for its absolute angle at the waist. [Meridian reflection and correlations](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306998908)

For positive input magnitudes $a,b,c$, the four candidate output magnitudes are $a+b+c$, $|a+b-c|$, $|a-b+c|$ and $|-a+b+c|$. The latter three squared differences are $4a(b-c)$, $4b(a-c)$ and $4c(a-b)$. There are four distinct classes when the magnitudes are pairwise distinct, three when exactly two agree and two when all agree. The minimum squared separation also includes the gaps to the largest value, namely $4a(b+c)$, $4b(a+c)$ and $4c(a+b)$. An error below half the minimum gap preserves the nearest label. [Class count and separation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7307074622)

The common reflection formula used the one-meridian carrier. In the full-imaginary-spindle analogue, the ordinary rays $2+i$, $1+i$, $1+j$ give ternary output $3-i+3j-k$. Its reflection is proportional to $11-3i+9j-3k$. Reflecting the inputs first gives the output $3+i+3j+k$. The two output directions are distinct even in the reflection quotient, since actual reflection preserves the oriented imaginary direction. [Exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306998908)

## Exact rational waist corrections at the sharp geometric tolerance {#ou-rational-waist-sharp-equalization}

`ARGUED` Take two rational vertex paths on the actual round waist with the same endpoints and equal angular length $S<\pi$. Each leg is acute and each interior join is right. Use the same rational short closing arc to register their signed based returns. Suppose the relative spin is $W=\cos\theta+u\sin\theta$, with $0\le\theta<\pi/2$ and positively registered scalar part. Then the exact smallest maximum principal rotation angle needed in two rational correcting returns that equalize the signed outputs is $\theta$. The correcting returns can have identical physical lengths and adjacent-overlap clocks. [Actual waist and its right turns](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

To see the arithmetic, at a rational corner $B$ the neighboring tangent projections are $A-(A\cdot B)B$ and $C-(C\cdot B)B$. The second is a rational multiple of the cross product of $B$ with the first, because these are nonzero rational vectors along the same line. Their lengths are the corresponding positive sines. Hence along each path all sines have rational ratios. All half-angle tangents are rational multiples of a common $r$ with $r^2\in\mathbb Q$. In the factors $1+i\tan(\theta_j/2)$ the product has rational real part because every even power of $r$ is rational. Multiplying that real part by $\prod_j\cos(\theta_j/2)$ gives $\cos(S/2)$.

Each unnormalized leg spin $1+\overline{N_{j+1}}N_j$ has norm squared $(2\cos(\theta_j/2))^2$. Thus its path norm product times a nonzero rational square equals $\cos^2(S/2)$. The two path products are in the same rational square class, and the common closing factor preserves this equality. For rational closed numerators $A_0,B_0$, the denominator $\sqrt{N(A_0)N(B_0)}$ in $W=\bar A_0 B_0/\sqrt{N(A_0)N(B_0)}$ is rational. The meridian vector is parallel along the totally geodesic waist, and in the registered tangent coordinates it is rational. Both returns fix it, so $u$ can be chosen as a signed rational unit meridian. It follows that $\tan(\theta/2)=\sin\theta/(1+\cos\theta)$ is rational.

For $\theta>0$ choose positive rationals $a,b<1$ with $ab=\tan(\theta/2)$. In mounted unit normal coordinates $1,j,k$ take $U=c_a+s_a j$, $V=c_b+s_b k$ with $c_a=(1-a^2)/(1+a^2)$ and $s_a=2a/(1+a^2)$, and the corresponding $b$ formulas. Choose the orientation so $jk=u$. These are rational waist vertices and all overlaps are positive. The triangle $1\to U\to V\to1$ has unnormalized spin $2[(1+c_a)(1+c_b)+s_a s_b u]$. Its signed unit spin is $h=\exp(u\theta/2)$ because the axial to scalar ratio is $ab$. The reverse triangle gives $h^{-1}$ with precisely the same length and adjacent clock. Prepending them gives adjusted relative spin $h^{-1}Wh^{-1}=1$. At the same constant physical speed the adjusted paths retain the common coordinate and proper times. When $\theta=0$ the corrections can be empty.

The initial relative tangent rotation has principal angle $2\theta$. Two corrections of angle at most $r$ can decrease it by at most $2r$ by the triangle inequality for the invariant distance on $\mathrm{SO}(3)$. Thus the exact rational construction attains the lower bound. The published matched waist example with half-angle tangents $(1/18,1/21,11/24)$ and $(1/3,3/14)$ gives $W=(220+21u)/221$ in one mounting. The replay checks exact equal angular lengths and rational equality after corrections with $a=1/4$, $b=4/21$.

At total angle $S=\pi$ the cosine condition has a genuine obstruction even with common rational endpoints. For a rational unit vertex $A$ and rational perpendicular tangent $V$ of squared norm $d$, a half-angle tangent $a\sqrt d$ gives next vertex $B=cA+kV$, where $c=(1-da^2)/(1+da^2)$ and $k=2a/(1+da^2)$. The forward tangent at $B$ of squared norm $d$ is $cV-dkA$. Use either signed cross product with $B$ to turn right. Starting at $(1,0,0)$, take $(d,V,a_1,a_2,a_3)=(2,(0,1,1),1/4,1/2,1/2)$ and $(5,(0,1,2),1/5,2/5,1/5)$, choosing the negative then positive cross signs. All legs are acute. Each total is $\pi$ because $d(a_1a_2+a_1a_3+a_2a_3)=1$ and the half-angle product is positive imaginary. The final normals are $(-41,64,28)/81$ and $(-41,68,16)/81$. The rational rotation about the starting axis with cosine $60/61$ and sine $11/61$ aligns them. Subdivide their common minor return into rational positive-overlap legs. The two forward norm products are $2(32/9)^2$ and $5(20/9)^2$, and the common return changes them by the same factor. Their signed or tangent outputs cannot be equalized by rational corrections of equal norm square class. This boundary example uses two right turns in each route.

~~~sh
python3 books/omega-unification/replay/rational-waist-sharp-equalization.py
~~~

### Finite prime tests leave arbitrarily short equal-angle candidates {#ou-waist-finite-norm-tests}

`ARGUED` In the equal-angle waist problem, fix any finite set $\mathcal S$ of primes congruent to $3\bmod4$. There are arbitrarily small positive rational parameters $t=A'/B'$ satisfying both rational-square conditions and the real acute condition, for which $A',B'$, and $2A'^2-A'B'+B'^2$ all have even valuation at every prime of $\mathcal S$. Here $c=1-2t/(1+2t^2)$. The result treats any prescribed finite set of the norm tests in the rational carrier criterion. [Prime-power exclusion and rational carrier criterion](#ou-prime-power-waist-turns)

The quartic $y^2=4t^4+16t^3-4t^2+8t+1$ is parametrized by the elliptic curve
$$
 E:\quad W^2=U^3-4U^2+12U,\qquad
 t=\frac{W+2U}{U(U-2)},\qquad
 y=(2U-2)t^2-1-4t
$$
on the open set of the displayed denominators. Substitution of the last two expressions verifies the quartic identity using the cubic for $W^2$. The point $P=(6,12)$ has infinite order. Indeed $2P=(1,3)$ and $4P=(121/36,-1243/216)$. Under $X=9U-12,\ Y=27W$, the short integral model is $Y^2=X^3+540X+8208$, and the $X$-coordinate of $4P$ is $73/4$. The Nagell–Lutz integrality condition excludes torsion at that point. At $P_0=-P=(6,-12)$, the rational function $t$ has a simple zero. The curve derivative $dW/dU$ there is $-3$, and differentiating $t$ gives $dt/dU=-1/24$.

For each $p\in\mathcal S$, take a sufficiently small open subgroup of $E(\mathbb Q_p)$ on which the elliptic logarithm $\log_p$ is an analytic additive coordinate. These neighborhoods exist at identity for an elliptic curve over $\mathbb Q_p$, including primes of bad reduction. Normalize the logarithm by the invariant differential $dU/(2W)$. At $P_0$ this gives $dU/d\log_p=2W=-24$, so the translated simple zero satisfies
$$
 t(P_0+Z)=\log_p Z+O((\log_p Z)^2).
$$
After shrinking the subgroup, the leading term controls the valuation for every nonzero $Z$ in it. Choose a common nonzero multiple $Q_0$ of $P$ in all these subgroups, using their finite indices in the respective compact groups $E(\mathbb Q_p)$. For a positive integer $M$, replacing $Q_0$ by $MQ_0$ adds $v_p(M)$ to the valuation of $t(P_0+Q_0)$ at every $p\in\mathcal S$. Taking a product of powers of these primes therefore gives a multiple $Q$ for which each valuation is positive and even. In fact any sufficiently large valuations at these finitely many primes can be chosen independently.

Take $K=\prod_{p\in\mathcal S}p$. In the sequence $P_0+(1+jK)Q$, the logarithm is multiplied by a unit at each selected prime, so its valuation is preserved. The real elliptic group is a circle, since $U^2-4U+12>0$ for real $U$ and the cubic has only one real root. A non-torsion point on this circle generates a dense subgroup, so this progression visits the real arc near $P_0$ on which $t$ is positive and as small as desired. The denominator remains defined there, and $c^3+c^2>1$ for these small parameters. For positive even $v_p(t)$, the reduced denominator $B'$ is a unit and $2A'^2-A'B'+B'^2\equiv B'^2\bmod p$. This proves the local claims for all three norm factors at once. The full rational carrier requires the even-valuation conditions at every prime congruent to $3\bmod4$.

#### The elliptic candidates form one explicit sequence {#ou-waist-elliptic-generator}

The rational group of $E$ is generated by $P=(6,12)$ and the two-torsion point $T_2=(0,0)$. For the rank, use the companion curve $E':W^2=U(U^2+8U-32)$ in the standard two-isogeny descent. On $E$ the possible square classes of $U$ are $1,2,3,6$, since $U>0$ away from $T_2$ and its squarefree class divides $12$. The torsion class $3$ and the class $6$ of $P$ generate all four. On $E'$ the possible classes are $1,-1,2,-2$, including $-2$ from torsion. Class $2$ would give a primitive solution of $N^2=2M^4+8M^2e^2-16e^4$. If exactly one of $M,e$ is divisible by three, this is impossible modulo three. If both are units, the ratio $M^2/e^2$ modulo nine is $1,4$, or $7$. In all three cases the right side divided by $e^4$ is $3\bmod9$, also impossible for a square. Class $-1$ is then excluded by the subgroup property. The descent rank formula $2^{\operatorname{rank} E}=|\alpha(E)||\alpha(E')|/4$ gives rank one.

The absence of a larger rational generator follows from a height bound. For $U=a/b$ in lowest terms use $H=\max(a,b)$, including projective coordinates $[1:0]$ at infinity. Duplication gives homogeneous coordinates
$$
 F=(a^2-12b^2)^2,\qquad G=4ab(a^2-4ab+12b^2).
$$
A common odd prime outside three would force $a/b\equiv6$ and $a^2/b^2\equiv12$, so it would divide $24$. At three the common valuation is at most two. At two it is at most six, by separating odd $a$ and $a=2k$, where odd $k$ gives $k^2-3b^2\equiv6\bmod8$. Thus $\gcd(F,G)\le576$. On the real curve $a,b\ge0$, and
$$
 H^4/4\le\max(F,G)\le169H^4 .
$$
When $b\ge a$ the lower bound follows from $F$. When $a\ge b$, put $r=b/a$. For $r<1/5$, use $(1-12r^2)^2\ge1/4$. For $r\ge1/5$, use $1-4r+12r^2\ge2/3$ in $G$. Hence with $h=\log H$ and $h_\infty$ twice the usual canonical height,
$$
 h-\frac{\log2304}{3}\le h_\infty\le h+\frac{\log169}{3}.
$$
This follows by applying the duplication bounds to $4^{-n}h(2^n Q)$ and summing the geometric series.

The $U$-height of $4P$ is $121$. If a generator had index at least two in $P$ modulo torsion, its $h_\infty$ would be at most $(\log121+\log169/3)/64$. Its naive height would then be below $\log15$. The same naive bound applies to torsion. Enumerating $H\le14$ gives only $U=0,1,2,6,12$, with $|W|=0,3,4,12,36$, respectively. These points and the identity are $T_2$, the signs of $2P,P+T_2,P,2P+T_2$, and the identity. This proves both the torsion order and the primitivity of $P$.

The replay then examines every $nP$ and $nP+T_2$ with $|n|\le240$, combining the symmetry $t\mapsto1/(2t)$ which leaves $c$ fixed. The exceptional points in the rational coordinate map lead to poles, $t=0$, or $t=1/2$, outside the real admissible interval. There are $42$ distinct real-admissible parameters on the smaller branch. Each has an odd valuation at a prime $p\equiv3\bmod4$, $p<20000$, in at least one of the three integer norm factors. The full search beyond $|n|=240$ remains open.

~~~sh
python3 books/omega-unification/replay/waist-finite-norm-tests.py
~~~

The same sequence can be checked through $|n|=5000$ without forming its large rational coordinates. Translation by $T_2$ gives $U'=12/U,\ W'=-12W/U^2$. Substituting in the formula for $t$ yields $t(Z+T_2)=1/(2t(Z))$, so this translation preserves the cosine and its carrier criterion. We test both signs of $W(nP)$.

For good odd primes, evaluate the elliptic division polynomials at $P$ modulo $p^2$ or $p^3$. If $X,Y,Z$ are the resulting projective multiple coordinates with $U=X/Z^2,\ W=Y/Z^3$, the two representatives of $t$ are $(Y+2XZ)Z$ and $X(X-2Z^2)$. Finite known valuations suffice to reject an odd valuation of $t$, or of $2A'^2-A'B'+B'^2$ after cancelling the common power of $p$. An inconclusive residue stays in the search. The primes $p\equiv3\bmod4$ below $5000$, together with the real acute criterion checked by Arb, leave $21$ index-and-sign pairs in the added interval. Repeating modulo $p^3$ up to $p<200000$ leaves $(1186,+),(1187,-),(3098,+),(3099,-)$.

For each of those four, evaluate the rational group law about $P$ with certified $2$-adic precision. The odd unit part of $t$ is $3\bmod4$ in every case. A nonzero sum of two rational squares has odd unit part $1\bmod4$, as follows by scaling both squares to integral $2$-adic values with at least one unit and reducing modulo four or eight. A ratio of two such sums is again a norm. The four remaining parameters therefore violate the carrier condition on $A'$ and $B'$. This finishes the bounded exclusion through $|n|=5000$.

~~~sh
python3 books/omega-unification/replay/waist-modular-generator-sieve.py
~~~

The prescribed finite tests may include the $2$-adic norms of both $t$ and $2t^2-t+1$. Include a deep $2$-adic logarithm subgroup when choosing $Q_0$, deep enough that $t(P_0+Z)/\log_2 Z\equiv1\bmod4$ and $v_2(t)>2$. After the odd-prime parity adjustments, multiply by an odd integer coprime to $\mathcal S$ with the residue modulo four that makes the odd unit of $\log_2 Q$ equal to $1$. The Chinese remainder theorem permits that choice. Take $K=4\prod_{p\in\mathcal S}p$ in the real progression. The odd unit of $t$ stays $1\bmod4$, and $2t^2-t+1\equiv1\bmod4$, so both are norms from $\mathbb Q_2(i)$. The $2$-adic norm criterion follows from the unit calculation above and the fact that every $1\bmod4$ unit is a sum of two $2$-adic squares. For a $1\bmod8$ unit take a square root, and for a $5\bmod8$ unit subtract $4$ first.

## One and two right joins on the same actual boundary {#ou-body-two-right-joins}

`ARGUED` For four successive unit normals $N_A,N_B,N_C,N_D$, let $a,b,c$ be their three consecutive acute overlaps. If the two local normal joins are right, then $N_A\cdot N_C=ab$ and $N_B\cdot N_D=bc$. Write $N_A=aN_B+\sqrt{1-a^2}P$ and $N_D=cN_C+\sqrt{1-c^2}Q$. The local equalities make $P,Q$ unit vectors orthogonal to the middle plane $\operatorname{span}\{N_B,N_C\}$. Hence
$$
N_A\cdot N_D=abc+\sqrt{(1-a^2)(1-c^2)}\,P\cdot Q.
$$
The logarithmic normal clock adds on the whole three-leg route precisely when $P\perp Q$. The middle plane has a two-dimensional orthogonal complement for the normal sphere of the three-dimensional boundary. A two-dimensional meridian–angular section has only one complementary dimension, so two local joins there cannot satisfy this whole-route equality at nonzero leg angles.

Every triple $0<a,b,c<1$ with the full product law can be realized on the regular actual body. Choose the middle meridional normal arc from latitude $-\beta/2$ to $\beta/2$, where $\beta=\arccos b$, with fixed imaginary direction $i$. Take $P=j$ and $Q=k$. The other two legs are angular at $B,C$, so both actual joins are also orthogonal by the Gauss scales. Their first coordinates have magnitude at most $\sin(\beta/2)<1/\sqrt2$. All three legs and the acute shortcuts stay in the belt. The shortcuts that cross the waist have endpoint first coordinates of opposite signs, and the two sine interpolation coefficients on each acute arc belong to $[0,1]$. [Regular normal belt and actual right-join criterion](appendix-a-arc-body-transport.md#ou-body-normal-right-join)

Replace the first two legs by the inverse-Gauss shortcut from $A$ to $C$. The join at $C$ remains right for the actual metric because the final tangent is angular and the two normal tangents are perpendicular. Thus the two routes have the same actual endpoints, one or two right joins respectively, and common endpoint clock $\tau=-\log(abc)$. Their relative tangent fidelity loss is
$$
\delta_1=\frac{(1-a)(1-b)}{2(1+ab)}.
$$
Indeed they share the last transport from $C$ to $D$, leaving the first right triangle for the comparison. [Cosine products and ordered frames on round spinor routes](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

Compare the twice-folded route with the direct arc from $A$ to $D$. In the common tangent frame at $C$, its loop is a product of the two triangle loops $C\to A\to B\to C$ and $C\to D\to A\to C$. Their axes are the unit normals to the two triangle planes in the ambient four-space. The first axis is $\pm Q$. The second is perpendicular to $Q$, since its plane contains $Q$ through $N_D=cN_C+\sqrt{1-c^2}Q$. Thus the scalar part of the product of the two unit rotors is the product of their scalar parts. The Gram formula gives the corresponding fidelity
$$
1-\delta_3=\frac{(1+a)(1+b)(1+c)}{4(1+abc)}.
$$

At fixed clock, strict convexity of $x\mapsto\log(1+e^{-x})$ minimizes the numerator when $a=b=c=e^{-\tau/3}$. Thus the sharp loss is $1-\cosh^3(\tau/6)/\cosh(\tau/2)=\tau^2/12+O(\tau^4)$. For one join with product $w=abc$, minimizing the sum of the two overlaps gives the sharp loss $(1-\sqrt w)^2/[2(1+w)]=\tau^2/16+O(\tau^4)$. Under the Cayley calibration $w_\gamma=\gamma/\sqrt{\gamma^2+1/4}$ their leading losses are $1/(768\gamma^4)$ and $1/(1024\gamma^4)$, respectively. Comparing the matched one- and two-join routes directly at the balanced three-leg split gives the loss $\delta_1=1/(2304\gamma^4)+O(\gamma^{-6})$.

**Subdividing one transport at a shared midpoint.** For three successive frames $R_0,R_1,R_2$ on the same path, using the same $R_1$ in both pieces gives $(R_2R_1^{-1})(R_1R_0^{-1})=R_2R_0^{-1}$. An instrument that records only the rotation frequencies of the two pieces and draws independently from each table instead measures their group convolution. Three prime clocks give a way to detect the difference in the rotation data.

`MODEL / ARGUED` Take $p_i=7,11,13$ and sample the initial phases uniformly on the three-torus. Over a height increment $h$, clock $i$ advances by $h\log p_i$. Encode the three cosine signs $s_i$ by the unit quaternion $(1+s_1i+s_2j+s_3k)/2$, whose conjugation action gives the right frame. Put $0<h\le\pi/\log13$, $c_i=\log p_i/\pi$ and $S=\sum c_i$. Clock $i$ flips with probability $c_i h$, independently across clocks. Write $\mu_h$ for the relative rotation law and $H_x,H_y,H_z$ for the coordinate half-turns. The gate table gives the contrast $L_z(\mu)=\mu(I)+\mu(H_z)-\mu(H_x)-\mu(H_y)$ the value $L_z(\mu_h)=(1-c_3h)(1-(S-c_3)h)$. Its four coefficients form a character on the Klein group. The other eight rotations are uniform within each of the two nonidentity cosets. When their convolution contributes to the Klein group, its uniform component has zero contrast. Consequently $L_z(\mu_{h/2}*\mu_{h/2})=L_z(\mu_{h/2})^2$. [Right gates and the bit-flip table](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370743766)

The contrasts differ throughout the stated range. When both full-step factors are positive, apply $1-x<(1-x/2)^2$ to each. When the second factor is nonpositive or the first vanishes, the full-step product is nonpositive and both half-step factors are positive since $77<13^2$. At $h=1/4$ the two laws have total variation distance about $0.0280781$. `CERT` A separate finite experiment takes three consecutive zero ordinates per route and uses $380$ starting indices per window, beginning at indices $270$ and $714$ respectively. The shared midpoint cancels on every route in both windows. Independently recombining all $380^2$ pairs of half-steps from each window gives total variation distances $6141/36100$ and $25521/144400$ from the respective pathwise laws. [Interval calculation and both zero windows](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370945331)

How many labels can retain these midpoint correlations? Read both relative rotations outwards from the midpoint. Inverting the left reading restores its forward orientation. Let $J$ be the $12\times12$ joint probability table. Allow a random label $Z$ such that the two readings are independent conditional on $Z$ and their mixture reproduces the full table. Each label contributes one nonnegative rank-one table. Conversely, normalizing each nonzero term in such a factorization supplies the probability of a label and its two conditional laws. The least label count is therefore the nonnegative rank of $J$.

`MODEL / ARGUED / CERT` In the uniform initial-phase model above, $h$ is the **full** height increment, with two half-steps of length $h/2$. Set $a,b,c=h\log p/(2\pi)$ for $p=7,11,13$ in that order. The middle of the three half-turn columns is a convex combination of the other two, so eleven labels suffice. For $0<h\le\pi/\log13$, decomposition by Klein-group characters gives ordinary rank eleven except at $h_*=\pi(1/\log11+1/\log13-1/\log7)$. Away from this point the lower bound is also eleven. At $h_*$ the ordinary rank drops to nine and the nonnegative rank is ten. In each of the two four-element orbits of third-turns, four rectangles with complementary row and column supports are needed to cover the positive off-diagonal entries under a putative nine-term decomposition. Rank nine forces balance conditions on both sets of factors. The resulting supports cannot realize the distinct entries of the three half-turn rows in the identity column. Extending the eight rectangles and adding two terms for the outer block gives a construction. On substituting $a=bc/(b+c-2bc)$, all $144$ entries agree identically. [Block determinants and ordinary rank](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371063061) · [Nine-term obstruction and ten-term construction](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371321920)

`CERT` In the two zero windows above, take $380$ equally weighted starting indices and read three frames at $n,n+k,n+2k$. For $k=1,11,25$, all six integer count tables have nonzero determinants. For example, the two determinants at $k=1$ are $74\,007\,386$ and $8\,974\,718\,352$. Each of these six empirical laws needs twelve labels, attained by storing one of the two rotations. [Integer certificates for both windows](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371145962)

### Matching the actual lengths at one constant travel speed {#ou-body-equal-speed-one-two-joins}

`ARGUED` There are also one- and two-join routes with the same actual arclength. Let $r_0=(\sqrt2-1)/2$ be the waist width. Use the three-leg construction above with normal leg angles $\epsilon/r_0,\sqrt2\epsilon/10,\epsilon/(10r_0)$. The actual lengths divided by $\epsilon$ tend to $1,1/10,1/10$. The inverse-Gauss metric near the waist is $d\lambda^2/2+r(\lambda)^2d\omega^2$, where $r(\lambda)=(\sqrt2\cos\lambda-1)/2$ and $d\omega^2$ is the metric of the angular unit sphere. This gives the three limits by evaluating the differential on meridional and angular normal tangents.

For fixed endpoints $N_A,N_D$, construct a one-join route with angular final leg at its intermediate normal $N_K$. Let $w=N_A\cdot N_D$, let $M_D$ be the unit normal-sphere meridian toward increasing latitude at $N_D$, and put $f=\sqrt{1-N_{D,0}^2}$ and $\ell=N_{D,0}/f$. For a unit angular tangent $E$ at $N_D$, write $p=N_A\cdot E$ and $C_*=w-\ell N_A\cdot M_D$. In the small-angle regime $C_*>0$. For $p>0$ set
$$
z=\frac{p}{\sqrt{C_*^2+\ell^2p^2}},\qquad
\theta=\arctan z,\qquad
V=\ell zM_D+\sqrt{1-\ell^2z^2}\,E,\qquad
N_K=\cos\theta\,N_D+\sin\theta\,V.
$$
Then $N_{K,0}\cos\theta=N_{D,0}$ and $N_A\cdot V=w\tan\theta$. The first identity makes the tangent toward $D$ angular at $K$. The second gives $(N_A\cdot N_K)(N_K\cdot N_D)=w$. Hence the normal join and the actual join are both right, and the endpoint clock is the same as on the three-leg route.

Write $M=1/10$ for the first-order actual meridional displacement divided by $\epsilon$, and $U=\sqrt{101}/10$ for its angular counterpart. In the angular plane at $N_D$ choose the direction $E$ continuously so its projection onto the angular part of $N_A$ is $x/U$ of the maximum, with $1/10\le x\le1/2$. Then the right route has limiting actual lengths, divided by $\epsilon$, of $x$ and $\sqrt{M^2+U^2-x^2}$. Indeed $\theta=p+O(\epsilon^2)$, and the differential of inverse Gauss at the waist sends its angular displacement to actual length $x\epsilon+O(\epsilon^2)$. The other leg has the remaining orthogonal angular component and the meridional component. The expansions are uniform across this closed interval of $x$. The limiting two-leg sum at $x=1/10$ is $(1+\sqrt{101})/10<6/5$, and at $x=1/2$ is $(5+\sqrt{77})/10>6/5$. For sufficiently small $\epsilon>0$ the exact lengths retain these strict inequalities. Continuity in $x$ gives a one-join route with exactly the three-leg arclength.

In the static product spacetime with light speed one, traverse both routes at the same constant arclength speed $0<v_0<1$. Their coordinate and proper durations agree since their actual lengths agree. Their normal endpoint clocks agree as well. The antisymmetric transverse analyzer from the round normal sphere can be used in their common ambient tangent frame. It vanishes on the one-join route, while its magnitude on the three-leg route is $|\det(N_A,N_B,N_C,N_D)|/(2\sin d)>0$, where $d=\arccos w$. The three residual normal directions give a nonzero determinant. The clock and duration equalities therefore leave a measurable difference of actual transport. [Transverse triangle and three-leg analyzer](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

If the positive classical RH zero has ordinate $\gamma$, the Cayley overlap $w_\gamma$ can be imposed exactly for all sufficiently large $\gamma$. The product of the three leg cosines decreases continuously from one on a small positive interval. Choosing the unique $\epsilon$ at $w=w_\gamma$ gives the scale of order $\gamma^{-1}$ and the transverse analyzer of order $\gamma^{-2}$. This uses the zero ordinate as the input to the specified calibration. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### A near-waist threshold for equal travel times {#ou-body-equal-speed-threshold}

`ARGUED` In the three-leg construction let the normal angles be $X\epsilon/r_0,\sqrt2M\epsilon,Y\epsilon/r_0$, where $M,X,Y>0$. The three actual lengths divided by $\epsilon$ tend to $X,M,Y$. For a competing one-join route using two shortest normal arcs, an actual right join and a normal right join require one angular tangent at the join. If the route has the same actual length, its intermediate point and both arcs stay within $O(\epsilon)$ of the waist. In the tangent-plane limit, write $U=\sqrt{X^2+Y^2}$ for the overall angular displacement in actual length units. The angular leg has length $x\in[0,U]$, and the right condition fixes the other leg length to $\sqrt{M^2+U^2-x^2}$. This follows by resolving the angular displacement into its two orthogonal components.

The largest one-join length in this limit is $\sqrt{2(M^2+U^2)}$ for $M\le U$, and $M+U$ for $M>U$. In the first case, subtracting $(M+X+Y)^2$ from the square of the maximum gives $(M-X-Y)^2-4XY$. Thus the ideal one-join lengths straddle the three-leg length when $M<(\sqrt X-\sqrt Y)^2$. The explicit angular family above and continuity then give an actual match for every sufficiently small $\epsilon>0$. When $M>(\sqrt X-\sqrt Y)^2$, the tangent maximum is strictly smaller than the three-leg length. The first-order inverse-Gauss length expansion is uniform for corners within $O(\epsilon)$, so an actual match is impossible for all sufficiently small $\epsilon>0$. This includes $M>U$, because $M+U<M+X+Y$.

At the critical triple $X=4,Y=M=1$, the tangent maximum and the three-leg sum both equal $6$. The next term gives a match even at this boundary. Use local normal coordinates $(u,y)=(N_0,(N_2,N_3))$ near the waist normal $i$. The quadratic part of the inverse-Gauss metric, evaluated on velocity $(\dot u,\dot y)$, is
$$
g_2=\tfrac12u^2\dot u^2-\tfrac{r_0}{2}u^2|\dot y|^2
    +2r_0^2u(y\cdot\dot y)\dot u+r_0^2(y\cdot\dot y)^2 .
$$
Indeed $\lambda=\arcsin u$, the component of the unit angular direction in the $j,k$ plane is $y/\sqrt{1-u^2}$, and the radius is $(\sqrt{2(1-u^2)}-1)/2$. Let $g_0$ be the constant metric part. For two endpoint coordinates $\epsilon z_i+\epsilon^3 z_{i,3}+O(\epsilon^5)$, write $d=z_2-z_1$, $d_3=z_{2,3}-z_{1,3}$. The coefficient of $\epsilon^3$ in the actual length is
$$
\frac{g_0(d,d_3)+\tfrac12\int_0^1g_2(z_1+td;d,d)\,dt}{\sqrt{g_0(d,d)}}.
$$
The sine interpolation moves the local normal coordinates by a cubic correction to their straight interpolation. Its velocity contributes only the displayed endpoint term because the leading velocity is constant.

For the alternative one-join route use the preceding exact corner formula with $E=((12+2\sqrt2)/17)j+((-3+8\sqrt2)/17)E_k$, where $E_k=(0,-N_{D,3}/f,0,N_{D,1}/f)$. This is angular at $N_D$ and gives $x=3$ in the tangent limit. Expanding the four endpoints and that corner to third order in the length formula gives the cubic coefficients $-5(1+\sqrt2)/4$ for the three-leg sum and $1037/36+223\sqrt2/12$ for the one-join sum. The latter exceeds the former by $541/18+119\sqrt2/6$. An angular setting below the tangent maximum yields a smaller actual length for small $\epsilon$. Continuity gives an exact match at this critical triple as well.

### Rational normal registration while matching lengths {#ou-body-rational-corner-registration}

`ARGUED` The corner family has a rational projective formula. Take rational lifts $A=(a_0,a)$ and $D=(d_0,d)$ of the endpoint normals, with imaginary vectors $a,d$. Choose a nonzero rational angular vector $e$ with $d\cdot e=0$. Put $B=a\cdot d$, $P=a\cdot e$, $T=e\cdot e$, $U_d=d\cdot d$, and $H=B^2T+P^2U_d$. In the small-angle matching region take $B,P>0$. A lift of the angular-final-leg corner is
$$
K=(d_0H,\ B^2T d+B P U_d e).
$$
In fact $A\cdot K=H(A\cdot D)$ and $K\cdot K=H(K\cdot D)$. These identities give $(A\cdot K)(K\cdot D)=(A\cdot D)(K\cdot K)$ and $d_0(K\cdot K)=K_0(K\cdot D)$. After normalization the first is the exact normal right-join and clock equality. The second makes the final leg angular at the corner, so the actual right join survives inverse Gauss.

The same formula applies with a real angular vector and agrees with the preceding positive small-angle corner. Since the strict length bracket is open, the three-leg construction can first use rational unit normals by choosing rational sine–cosine pairs for the outer angles and half the central angle. The actual length match then has some real angular direction with positive $P$. In a rational basis of $d^\perp$, approximate its slope by rational fractions of denominator $q$. A continued-fraction subsequence gives slope error $O(q^{-2})$ when the slope is irrational. The formula for $K$ is homogeneous of degree two in $e$. Clearing the fixed endpoint denominators yields an integer lift of height $O(q^2)$ on the subsequence. Smoothness of the short actual arclengths gives mismatch $O(q^{-2})$, while every rational normal corner preserves the two right-join conditions and the common normal clock exactly.
