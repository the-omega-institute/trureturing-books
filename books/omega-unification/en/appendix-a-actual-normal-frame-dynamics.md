# G.12 Actual Normal Time and Coherent Frame Dynamics

## A positive diffusive limit of the rational waist clock {#ou-waist-log-diffusion}

`MODEL` Use the actual reflection-fixed waist of the revolved arc boundary with two transverse directions. A point is the ray $q(\varphi)=[1+v(\varphi)]$, where $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$, and its body arclength coordinate is $s=f_0\varphi$, with $f_0=(\sqrt2-1)/2$. The normalized spinor is $(1+v)/\sqrt2$. For rational $\varepsilon>0$, conjugate projectively by the rational quaternion $1+\varepsilon k$ or its inverse, each with probability one half. This is a tunable rational connector on the waist and preserves its rational rays. The angular increment is $\pm\delta$ with $\delta=2\arctan\varepsilon$. Its normalized signed endpoint overlap is $(1+\cos\delta)/2=1/(1+\varepsilon^2)$, so the exact logarithmic step clock and the body arc length are $\tau=\log(1+\varepsilon^2),\qquad \ell=f_0\delta.$

Use independent such instructions every $\tau$ units, initially with uniform direction measure. The step transfer $P_\varepsilon=(T_\delta+T_{-\delta})/2$ is symmetric stochastic and its square gives exact link reflection positivity at two-instruction block epochs of duration $2\tau$. The actual reflection fixes every waist point. For the Fourier mode $e^{im\varphi}$ the one-step multiplier is $\cos(m\delta)$. At each elapsed time $u\ge0$ the even-block transfer with $2\lfloor u/(2\tau)\rfloor$ steps converges on this mode to $e^{-2m^2u}$, since $\delta^2/\tau\to4$. Finite Fourier polynomials are dense in the uniform $L^2$ space, so contractivity extends the convergence strongly to the whole space. The limiting Markov generator is $2\partial_\varphi^2=2f_0^2\partial_s^2$, the Brownian diffusion of this clock on the actual circular waist.

A finite rational preparation approximates the same stationary law. Choose $\varepsilon_n=1/n$ and any number $M_n$ of successive rationally rotated points with $M_n\delta_n\to2\pi$, sampled uniformly. These empirical measures converge to uniform direction measure by the angular Riemann sums. The subsequent independent steps have finite rational support at every finite step count and dyadic probabilities. The circular path convergence to the diffusion follows from the bounded-increment invariance principle on the lifted real angle. The variance per elapsed time is $\delta_n^2/\tau_n\to4$, and the independent symmetric increments give the fourth-moment bound $3j^2\delta_n^4$ for a sum of $j$ increments. For piecewise linear angular interpolation this supplies tightness, together with $\delta_n\to0$, and the finite-dimensional characteristic functions are the products of the cosine multipliers. The limiting stationary diffusion has reversible Markov transitions, hence the full position future algebra has site reflection pairing $\|\mathbb E[F\mid X_0]\|^2$. The corresponding Hamiltonian is $-2\partial_\varphi^2$.

For each finite step, interpolation along the actual waist over its logarithmic time has speed $f_0\delta/\tau\sim 2f_0/\varepsilon$, which diverges in the diffusion limit. If instead the step clock is chosen to give a fixed finite arclength rate $w$, its duration is $f_0\delta/w$ and the variance per elapsed time tends to zero. The independent symmetric walk then has a constant-position continuous limit. The nontrivial diffusion has quadratic variation and fails local absolute continuity, consistently with the full-position reflection criterion.

**A joint marked positive model and the RH cosine readout.** Keep the full signed multiplicity-weighted Poisson occurrence law, aggregated to the absolute ordinate probabilities $p_\lambda$. Use a persistent mark $\lambda$ and fixed gain $\kappa>0$. On the two equal-overlap directions the common tilt $e^{-\kappa\lambda\tau}$ cancels in the normalized local transfer. A specified reversible refresh rule instead takes the local step with this probability and refreshes to uniform waist measure otherwise. Writing $\Pi$ for the uniform projection, the conditional transfer is

$$
P_{\varepsilon,\lambda}=e^{-\kappa\lambda\tau}P_\varepsilon+(1-e^{-\kappa\lambda\tau})\Pi.
$$

This is symmetric stochastic and has even-block link positivity. Its nonconstant Fourier multiplier at one instruction is $e^{-\kappa\lambda\tau}\cos(m\delta)$, so the elapsed limit of the even powers is $e^{-u(2m^2+\kappa\lambda)}$ for $m\ne0$. Conditional constants have multiplier one. Bounded convergence over the full probability law of the persistent mark gives the corresponding strongly continuous semigroup on $L^2(p_\lambda\times\text{uniform})$. It is the stationary waist diffusion with uniform refresh events of rate $\kappa\lambda$, conditional on the mark. Both the mark and the position future algebra have site reflection positivity by the conditional squared norm. The nonnegative Hamiltonian has diagonal energies $2m^2+\kappa\lambda$ on each nonconstant mode and zero on conditional constants, with its square-summable energy domain. Its real-time continuation is unitary.

For the unit-norm mode $F_m(\lambda,\varphi)=e^{im\varphi}$, $m\ne0$, the real-time coefficient is $\langle F_m,e^{-itH}F_m\rangle=e^{-i2m^2t}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}$. Removing the known geometric phase gives

$$
\operatorname{Re}\left(e^{i2m^2t}\langle F_m,e^{-itH}F_m\rangle\right)=\sum_\lambda p_\lambda\cos(\kappa\lambda t).
$$

This is the exact full signed Poisson zero cosine readout used in the prime smoothing chapter, with the imported RH theorem providing the actual critical-line zero input. The proposed refresh mechanism makes explicit how a persistent zero ordinate enters the positive Euclidean generator. The waist metric and rational log-overlap clock determine its geometric part. The refresh law and its gain are dynamical inputs of this model, with the physical coupling selection still to be derived.

An exactly stationary finite rational preparation is available at instruction epochs. For $N\ge5$ set $\delta_N=2\pi/N$ and choose rational unit directions with increasing arguments $\varphi_j$ satisfying $|\varphi_j-j\delta_N|\le\min(\delta_N^4,\delta_N/10)$, with $\varphi_0=0$, $\varphi_N=2\pi$. Rational stereographic points are dense, so these choices are finite. Each edge angle $\Delta_j=\varphi_{j+1}-\varphi_j$ has rational half-angle parameter $t_j=\det(v_j,v_{j+1})/(1+v_j\cdot v_{j+1})$. Conjugation by $1+t_j k$ gives that exact rational edge, with inverse in the other direction. Its clock $\tau_j=-2\log\cos(\Delta_j/2)$ differs from the nominal $\tau_N=-2\log\cos(\delta_N/2)$ by $O(\delta_N^5)$, since $\Delta_j=\delta_N+O(\delta_N^4)$ and the derivative is $\tan(\Delta_j/2)=O(\delta_N)$. The nearest-neighbor transfer with probabilities $1/2$ is exactly stationary reversible on the finite cycle. Even blocking is exactly positive. On every word of nominal elapsed length at most $T$, the difference of accumulated actual edge times from nominal times is $O_T(\delta_N^3)$, since $\tau_N\asymp\delta_N^2$. The nominal symmetric walk converges by the bounded-increment Brownian invariance principle and $\delta_N^2/\tau_N\to4$. The angular embedding errors are uniform, and the deterministic time substitution vanishes, giving the same stationary Brownian limit under true accumulated edge clocks.

Stationarity at physical elapsed time for the pure local interpolation uses the length-biased stationary edge law, choosing the directed edge with probability proportional to its duration and age uniform on that edge. Because $\tau_j/\tau_N=1+O(\delta_N^3)$, its edge law tends to the uniform epoch law in total variation, and its position differs from the corresponding vertex by at most $O(\delta_N)$. This gives the same stationary limit. At each finite mesh the pure local interpolated path is nonconstant and locally absolutely continuous, so its full position polynomial reflection form at a physical cut violates the preceding criterion. The exact epoch positivity and the full position positivity of the Brownian limit are distinct properties. Constant angular-step finite rational cycles themselves cannot have large order. If a rational planar unit rotation has finite order $m$, then $2\cos\delta$ solves a monic integer equation $T_m(X)-2=0$ from the recurrence $T_0=2,T_1=X,T_{m+1}=XT_m-T_{m-1}$. Thus it lies in $\{-2,-1,0,1,2\}$, and rational sine excludes $\pm1$. The possible orders are $1,2,4$. The varying rational connectors above permit arbitrary resolution with exact epoch stationarity.

For each retained mark $\lambda$ replace its exact refresh probability by a rational probability within $\tau_N^2$ uniformly on the finite retained mark set, and use uniform reset on the finite cycle. The exact rational transfer is symmetric and stochastic. Coupling the step-choice uniforms makes the probability of any discrepant refresh within time $T$ at most $O_T(\tau_N)$. Taking finite normalized rational mark preparations converging to the true law yields convergence of bounded cylinder expectations by truncation and dominated convergence. Neighbor events retain their actual edge duration while refresh events are assigned the nominal duration as a separate dynamical rule. Fixed-mark refresh events converge to the Poisson process of rate $\kappa\lambda$, and time substitution does not alter fixed-time limits since a bounded shrinking interval has vanishing jump probability.

Moreover the common all-mode spectral law characterizes this refresh mechanism among rotation-equivariant symmetric Markov semigroups. If the nonconstant Fourier energies are $2m^2+\kappa\lambda$ for all $m\ne0$, equality on all characters implies that its semigroup is the heat semigroup times $e^{-\kappa\lambda u}I+(1-e^{-\kappa\lambda u})\Pi$. For a finite symmetric angular jump measure $\nu$ of total mass $M$, this common shift requires $\int(1-\cos m\theta)d\nu=\kappa\lambda$ for all nonzero $m$, so Fourier uniqueness gives $\nu=\kappa\lambda\,\text{Haar}+(M-\kappa\lambda)\delta_0$. Nonnegativity requires $M\ge\kappa\lambda$, and the atom at zero causes no change. In contrast, a first-mode readout alone also arises by adding antipodal jumps at rate $\kappa\lambda/2$, which shift only odd modes, or by replacing the conditional Brownian coefficient by $2+\kappa\lambda$, which shifts mode $m$ by $m^2\kappa\lambda$. These reversible positive models satisfy the same first-mode RH cosine with distinct higher-mode predictions.

## Which normal great circles remain geodesics on the body? {#ou-body-normal-geodesic-class}

`ARGUED` Pull a regular unit-normal great-circle arc back by the body Gauss map. Its inverse Gauss image is an intrinsic geodesic precisely for meridians and the waist equator. To see this, write $N=(\sin\lambda,\cos\lambda\,v)$ and $r(\lambda)=(\sqrt2\cos\lambda-1)/2$. The imaginary directions of a great circle stay in a fixed plane, so a nonmeridional arc lies in a meridian–angular section. The normal and actual sectional metrics are $d\lambda^2+\cos^2\lambda\,d\varphi^2$ and $d\lambda^2/2+r(\lambda)^2d\varphi^2$, respectively. [Actual normal rotor and regular belt](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

Parametrize by unit normal speed and denote the normal Clairaut constant by $p=\cos^2\lambda\,\varphi'$. Put $z=\cos\lambda$. The squared body speed along the inverse arc is $v_B^2=\frac12+\frac{p^2(1-2\sqrt2 z)}{4z^4}.$
The square of its body Clairaut reading is
$$
\left(r^2\frac{d\varphi}{d\ell_B}\right)^2
=\frac{p^2(\sqrt2 z-1)^4}{16[z^4/2+p^2(1-2\sqrt2 z)/4]}.
$$
If $p\ne0$ and $z$ varies, this expression cannot be constant on an interval. Its numerator has nonzero cubic and quadratic terms in $z$, and the denominator has neither. A normal great circle with constant latitude is at the waist, since its first coordinate along normal arclength satisfies the unit-circle harmonic equation. When $p=0$ the direction is fixed and the pulled-back path is meridional. Both the meridian and the waist equator satisfy the actual geodesic equations.

For a normal arc starting angularly at latitude $\lambda$, the initial body geodesic curvature, taken positive toward increasing latitude, is $k_g=-\frac{\sin\lambda}{2r(\lambda)^2}.$
At that point the normal latitude acceleration is $-\tan\lambda$, and the conversion from normal to actual speed is $r(\lambda)/\cos\lambda$. The body geodesic equation would give latitude acceleration $2r'(\lambda)/r(\lambda)$ in actual arclength. Subtracting this from the converted acceleration and multiplying by the length $1/\sqrt2$ of the latitude coordinate vector yields the displayed curvature. The classification and curvature concern the regular metric. Prescribed inverse-Gauss arcs still realize the exact normal rotors and normal-clock comparisons.

## One and two right joins on the actual boundary {#ou-actual-boundary-joined-clock-calibration}

`ARGUED` From the same starting point, one route runs obliquely to the midpoint of a waist arc and turns back. The other follows a meridian to the waist, traverses the arc and returns along a second meridian. Use the totally geodesic great-circle section of the actual boundary metric $g_B=du^2+f(u)^2g_{S^2}$, with width $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$. At departure and arrival use the same frame convention $e_1=\partial_u,\ e_2=f^{-1}\partial_\varphi,\ e_3=k$, where $k$ is perpendicular to the great-circle plane and parallel along the section. Put $r=f(0),\ p=r/\sqrt2$. For $0<a\le1/100$ we have $f(-a)>1/5>p$. Define the azimuth on the first leg and the two endpoints by

$$
\Phi(u)=\int_{-a}^{u}\frac{p\,dt}{f(t)\sqrt{f(t)^2-p^2}},\qquad
b=2\Phi(0),\qquad A=(-a,0),\quad B=(-a,b).
$$

**Where the routes turn.** Route $\Gamma_1$ follows $\varphi=\Phi(u)$ to $C=(0,b/2)$ and returns to $B$ at $u=-a$ along $\varphi=b-\Phi(u)$. In arclength the first leg satisfies $\dot u=\sqrt{1-p^2/f^2},\ f^2\dot\varphi=p$, giving the meridian geodesic equation $\ddot u=ff'\dot\varphi^2$ and conserved angular momentum. Reversing this geodesic and applying the azimuthal isometry $\varphi\mapsto b-\varphi$ gives the second leg. The incoming and outgoing unit tangents at $C$ are $(e_1+e_2)/\sqrt2$ and $(-e_1+e_2)/\sqrt2$, with zero inner product. Route $\Gamma_2$ follows $A,(0,0),(0,b),B$ in order. Both meridians are geodesics, and the waist great circle is geodesic because $f'(0)=0$. The two joins turn $e_1$ into $e_2$ and $e_2$ into $-e_1$. This route passes straight through $C$. Every leg lies in the regular band, and each complete route can be shortened locally at a corner. [Frame and connection on the actual boundary](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

The lengths are $L_1=2\int_{-a}^0 f(u)\,du/\sqrt{f(u)^2-p^2}$ and $L_2=2a+rb$. On the first leg of $\Gamma_1$, both $du$ and $d\varphi$ are positive, so $ds=\sqrt{du^2+f^2d\varphi^2}<du+r\,d\varphi$. Integrating and including the reflected leg gives $L_1<L_2$.

**Calibrating the two clocks.** In the static product spacetime $-c^2dt^2+g_B$, $t$ is external time and the body's longitudinal coordinate is spatial. Allow instantaneous turns and waiting at rest. Start both clocks at $A$ and set $\ell=L_1/c,\ h=L_2/L_1$. Travel along $\Gamma_1$ at $4c/5$, pausing at $C$ for $W=\ell(h^2-1)$. Traverse $\Gamma_2$ at constant speed $ch/(h^2+1/4)$. The first arrivals at $B$ and the accumulated proper times agree:

$$
T=5\ell/4+W=\ell(h^2+1/4),\qquad
\tau=3\ell/4+W=\sqrt{T^2-(L_2/c)^2}=\ell(h^2-1/4).
$$

With both routes at constant speed and no waiting, a common arrival would give different proper times $\sqrt{T^2-(L_i/c)^2}$. The calibrated routes agree on their endpoints, arrival event, total proper time and AXIOM-Ω outputs computed from the same endpoint inputs, such as the endpoint heap translation. The constant-speed Taiji S-divider has its own arclength calibration. [Constant-speed S-arc calibration](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration)

Set $t=\sqrt2\,a$ and $x=b/2$. The endpoint normals give $N_A\cdot N_C=N_C\cdot N_B=\cos t\cos x$ and $N_A\cdot N_B=\sin^2 t+\cos^2 t\cos(2x)$, so $N_A\cdot N_B-(N_A\cdot N_C)(N_C\cdot N_B)=\sin^2 t-\cos^2 t\sin^2 x.$
For $0<a\le1/100$, the bounds $1/5<f(u)\le r$ give $1/r\le\Phi'(u)<6$, hence $4a<x<6a\le0.06$. Thus $\sin x>x/2>2a>\tan t$, making the difference strictly negative. All three overlaps are positive, so taking negative logarithms gives $\tau_N(A,B)>\tau_N(A,C)+\tau_N(C,B)$. [Definition of the normal overlap clock](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

**Carrying the same probe along both routes.** A parallel vector turns through $d\theta=-f'(u)d\varphi$ in the section frame. Transport composes continuously at a corner and acts as the identity during the wait. Each leg of $\Gamma_2$ has $d\varphi=0$ or $f'=0$, giving $P_2=I$. The two legs of $\Gamma_1$ contribute equally, so in the common endpoint frames $P_1=\operatorname{diag}(R(-J),1)$, where $R(J)e_1=\cos J\,e_1+\sin J\,e_2$. Differentiating $\arccos(p/f)$ gives

$$
J=2\int_{-a}^0 f'(u)\Phi'(u)\,du=\pi/2-2\arccos(p/f(a)),\qquad
\sin J=r^2/f(a)^2-1.
$$

Choose the unique depth satisfying $f(a)=100r/\sqrt{10001}$. The width decreases strictly on the positive half-band, and $r-f(1/100)>1/80000>r-100r/\sqrt{10001}$ by $1-\cos x\ge x^2/4$ for $0\le x\le1$. Thus $0<a<1/100$ and $J=\arcsin(1/10000)$. Starting at $A$, traverse $\Gamma_2$ and return along reversed $\Gamma_1$. The comparison is $H=P_1^{-1}P_2=\operatorname{diag}(R(+J),1)$. Prepare the unit width gradient $X=\nabla f/|\nabla f|=e_1$ and read along $e_2$. This gives $\langle e_2,HX\rangle=+1/10000$, while retracing either route gives zero. The physical past–future reflection $(u,\varphi)\mapsto(-u,\varphi)$ takes $A$ to $(a,0)$. In the natural frame there the angle is $-J$ and the gradient is $-e_1$, preserving the reading $+1/10000$ along $e_2$.

**Reading this rotation at the 64 gate addresses.** Align $(e_1,e_2,e_3)$ at $A$ with the gate cube axes $(i,j,k)$ in order. Use the lift $\cos(J/2)+k\sin(J/2)$ of $H$ as the seed, with $1$ as the control. Write $d=\cos J,\ s=\sin J$. For every source and target pair of directed unit body diagonals $v=-u_b,\ w=u_a$, record $w\cdot Hv$ before erasing the labels. If the coordinatewise sign products agree in the first two coordinates, the cosine term contributes $\pm2d/3$. If they differ, the sine term contributes $\pm2s/3$. The third coordinate contributes $\pm1/3$. Thus each of the eight values $(\pm2d\pm1)/3,\ (\pm2s\pm1)/3$ occurs eight times. At the identity the scores $1,1/3,-1/3,-1$ have multiplicities $8,24,24,8$. [Anonymous turn spectrum](appendix-a-hopf-fiber-clocks.md#ou-anonymous-gate-turn-spectrum)

Matching the two spectra in sorted order gives maximum entrywise difference $2s/3$, while the means of the largest eight differ by $2(1-d)/3$. With the same closed deterministic error bound for either seed, the complete cosine spectrum guarantees discrimination exactly when the per-entry radius is below $s/3=1/30000$. For a report of the mean alone the radius must be below $(1-d)/3$. At each threshold the midpoint of the two exact reports is compatible with both seeds. Fix an angular tolerance $\delta=1/10$ radian. Self-matches turn by at most $J$, and all other turns are at least $\arccos(1/3)-J$. Both seeds pass precisely the eight labels $u_a=-u_b$, giving exactly equal acceptance under any shared address distribution.

For actual nontrivial zeros, the frozen theorem [@thm-ou-ch03-imported-rh] gives $\operatorname{Re}\rho=1/2$, supplying the classical RH input to the fixed-depth six-prime estimate. Fix the seed and tolerance before sampling positive zero ordinates through height $Z$ with analytic multiplicity. At depth one each fixed label has weight $(1+O(1/\log Z))/64$. This weight enters only the address sampling. The complete spectrum uses every address at a common seed, whereas a single zero selects one address. Executing these routes with native gates would also require endpoint preparations and gate instructions with spatial trajectories and timings for each leg. There is an exact obstruction in the original ambient coordinates. Here $e_2(A)=j$ and the $j$ component of $Hj$ is the irrational $\cos J=\sqrt{99999999}/10000$. Every finite word in the native bilateral gates maps $j$ to rational coordinates because its quaternion factors have half-integer entries. [Six-prime law for fixed gate words](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

## Counting turns on waist routes of equal length {#ou-waist-turn-count-by-transport}

Can transport distinguish two routes even when both their endpoints and their lengths agree? The fixed sphere of the boundary reflection $u\mapsto-u$ is totally geodesic and has radius $r_0=f(0)=(\sqrt2-1)/2$. Write its points as unit directions and multiply arc angles by $r_0$ for physical lengths. For small $b>0$, put $c=\cos b$, $s=\sin b$ and take three successive great-circle legs through $A=ci+sk$, $B=i$, $C=\cos(5b)i+\sin(5b)j$, and $D=cC+\sigma sk$ with $\sigma=\pm1$. The angles are $b,5b,b$, with a right turn at each join. The endpoint cosine is $H=A\cdot D=c^2\cos(5b)+\sigma s^2$. A route with just one right turn between these same endpoints has leg angles $p,q$ satisfying $p+q=7b$ and $\cos(p-q)=2H-\cos(7b)$. For small $b$, $\cos(7b)<H<(1+\cos(7b))/2$, giving positive $p,q<\pi/2$ with $\cos p\cos q=H$. A spherical right triangle with those legs has the required endpoint separation, and a rotation puts its ordered endpoints at $A,D$. Both routes have length $7br_0$ and endpoint-normal clock $-\log H$. In the static product spacetime, traversal at the same constant speed gives equal elapsed coordinate and proper times.

For a separate one-turn route with two obtuse legs, take primes $p_0<q_0$ and a positive zero ordinate $\gamma>\log q_0$. Calibrate $P=\pi-2\arctan(\log p_0/\gamma)$ and $Q=\pi-2\arctan(\log q_0/\gamma)$. The total angular length is $L=P+Q$ and the endpoint angle is $\eta=\arccos(\cos P\cos Q)$. At this fixed $L$ the local amplification per unit of central-angle error is $\sin\eta/\sin(P-Q)$. Per unit of endpoint inner-product error it is $1/\sin(P-Q)$. At the 256th positive zero, $p_0=2$ and $q_0=3$ give a central-angle amplification of about $3.20372$. [Angular and inner-product sensitivity with a worked example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334526376) [Inverse and error bounds for two obtuse legs](ch03-s04-s02-four-leg-orthogonal-routes.md#thm-ou-obtuse-clock-inverse).

Carry the unit departure tangent parallel along each traversed leg and take its inner product with the unit arrival tangent. On the one-turn route, orthogonality at the join gives zero. On the three-leg route the transported vector reaches $B$ as $-k$ and stays fixed until $C$, where the last leg starts in direction $\sigma k$. The resulting scalar is $-\sigma$. Even its magnitude distinguishes the routes with an additive closed error of radius less than $1/2$. If each right turn changes by at most $\epsilon$ in the waist tangent plane and the legs remain geodesic, the one-turn magnitude is at most $\sin\epsilon$ and the two-turn magnitude at least $\cos(2\epsilon)$ for $0\le\epsilon\le\pi/4$. These bounds follow by adding signed turns in a parallel frame. They separate for $\epsilon<\pi/6$.

**A shutter driven by zero ordinates (MODEL / ARGUED).** Take two turns with legs $(\epsilon,2w,\epsilon)$ and outer legs on the same side, where $\epsilon=\arctan(1/5)$, $w=\arctan((1+\sqrt2)/5)$, and $P=\epsilon+w$. The endpoint inner product is $\cos^2 P$, so the right turn with legs $(P,P)$ matches both endpoints and the duration at the same constant speed. Register the quaternion axis $i$ normal to the endpoint plane. For the instantaneous radial normal $q$, use $U=(1+i+j+k)/2$ and $V=(1-i-j+k)/2$ and take the smaller of the squared scalar and vector norms of $Uq\bar V$ as the memory share. The critical-line theorem [@thm-ou-ch03-imported-rh] gives real part $1/2$ for every nontrivial zero. Set $Y=10^{12}$. Use every zero occurrence in $Y<\gamma\le2Y$ with equal weight, exposing the two-turn route at phase $s=\gamma/Y-1$ and the one-turn route at $\phi(s)$. The strictly increasing shutter $\phi$ fixes the endpoints, with drift at most $0.28$ and Lipschitz constant at most $0.07Y$. The count places a trigger within $7/(2Y)$ of the interior crossing $\phi(s)=1/2$, so that exposure has actual phase within $0.245$ of midrun. Great-circle interpolation with $K=(1+\cos^2 P)/2$ gives a one-turn share of at least $\sin^2(0.51P)/(2K)$ and a two-turn maximum of at most $1/(26K)$. Even with additive error $0.001$ per exposure on each route, the reported maxima differ by more than $0.015$. The full share histograms therefore distinguish the routes after the exposure labels are erased. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Zero-count estimate](https://doi.org/10.1016/j.jnt.2021.06.032) · [Calculation and shutter bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349223361)

A common initial pointer gives a second experiment. Start both paths with the same unit vector in the waist tangent plane and compare its two transported directions at the common endpoint. Close each path by the same direct geodesic. By Gauss–Bonnet its signed spherical area, divided by $r_0^2$, is the extra rotation of the pointer. More generally, let a path with two right turns have positive leg angles $A_1,B_1,C_1$ with sum $L<\pi$. Suppose a one-turn path exists with the same endpoints and total length. Write $E_1,E_2$ for the magnitudes of their extra rotations, in order of increasing turn count. Then $E_1>E_2$. To see the strict sign, let $D$ be the endpoint angle and put $F(E)=\cos(D/2)[\cos(E/2)-\sin(E/2)]$. The two-leg spin product gives $F(E_1)=\cos(L/2)$. In the three-leg product the corresponding excess $F(E_2)-\cos(L/2)$ is either $2\cos(B_1/2)\sin(A_1/2)\sin(C_1/2)$ or $\sin(B_1/2)[\sin((A_1+C_1)/2)-|\sin((A_1-C_1)/2)|]$. Both are positive, and $F$ decreases on the range of these rotations. Reflecting the one-turn path gives pointer separations $E_1-E_2$ and $E_1+E_2$. In the example above, the smaller angle is $b^2+O(b^4)$ for $\sigma=+1$ and $5b^2+O(b^4)$ for $\sigma=-1$. [Spin products](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7313026427) · [Independent spherical-area calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7313113855)

Using half the angle of each leg, the same comparison can be stated in terms of two real spin coordinates. Write $\Phi(x,y)=2\arctan(y/x)$ and $S=(\cos p\cos q,\sin p\sin q)$. For two turns of the same sign use $\sigma=+1$ and $T=(\cos b\cos(a-c),\sin b|\sin(a+c)|)$. For opposite signs use $\sigma=-1$ and $T=(\cos b\cos(a+c),\sin b|\sin(a-c)|)$.

::: {.theorem #thm-ou-waist-spin-angle-order title="Equal-radius spins and route angles" lean="D5/S3/Geometry/WrappedGyroscope/WaistSpinGap.equal_radius_angle_order D5/S3/Geometry/WrappedGyroscope/WaistSpinGap.waist_spin_strict"}
Let $s=(x,y)$ and $t=(u,v)$ satisfy $x,u>0$, $y,v\ge0$, and $x^2+y^2=u^2+v^2$. Then $\Phi(t)<\Phi(s)$ exactly when $x-y<u-v$. For $S,T$ above, suppose $a,b,c>0$, $p,q<\pi/2$, $p+q=a+b+c$, and $\cos(2p)\cos(2q)=\cos(2a)\cos(2b)\cos(2c)+\sigma\sin(2a)\sin(2c)$. Then $\Phi(T)<\Phi(S)$.
:::

::: proof
On a common circle in the first quadrant, a smaller component difference gives a larger slope. The endpoint identity gives equal radii for the two spins. The length constraint and the sine and cosine addition formulas order the component differences. The full proof is checked by the Lean kernel.
:::

Can two routes that share a leg match both total length and endpoint with rational controls? Let $a,b,c$ be the half-angle tangents of the three legs, in order. Write $C(x)=(1-x^2)/(1+x^2)$, $S(x)=2x/(1+x^2)$ and use $\sigma=+1$ for like turn signs, $\sigma=-1$ for opposite signs. Abbreviate $C(a),S(a)$ to $C_a,S_a$ and use the same convention for $b,c$. The three-leg endpoint cosine is $T=C_a C_b C_c+\sigma S_a S_c$. The two-leg route of the same length has cosine $U=C_a(C_bC_c-S_bS_c)$ if it retains the first outer leg, or $V=C_b(C_aC_c-S_aS_c)$ if it retains the middle leg.

::: {.theorem #thm-ou-cayley-shared-leg-gap title="Endpoint cosine gaps with one shared leg" lean="D5/S3/Geometry/WrappedGyroscope/CayleySharedLegGap.shared_leg_criterion D5/S3/Geometry/WrappedGyroscope/CayleySharedLegGap.equal_setting_gap"}
Let $a,b,c\in\mathbb Q$ satisfy $0<a\le1$, $b>0$ and $c\ne0$. Then $U-T=-S_c(C_aS_b+\sigma S_a)$ and $V-T=-(C_b+\sigma)S_aS_c\ne0$. The equality $U=T$ holds exactly when $\sigma=-1$ and $S_a=C_aS_b$. Such a match yields a right triangle of positive rational side lengths and area one. The equal-setting identity has a wider algebraic domain. For any $p\in\mathbb Q$, take $a=b=c=p^{-1}$ and $\sigma=-1$, with $0^{-1}=0$, and let $g(p)=U-T$. Then $g(p)=8p^2/(p^2+1)^3$, and for any $q\in\mathbb Q$ with $q^2\ge p^2$ we have $\frac{8}{q^2+1}\le 8-q^4g(q)\le\frac{24}{p^2+1}$.
:::

::: proof
Expand both endpoint differences. At an outer-leg match, $t=S_b>0$, $X=1/C_a$ and $Y=|C_b|$ satisfy $X^2=1+t^2$ and $Y^2=1-t^2$. The rational legs $(X+Y)/t,(X-Y)/t$ and hypotenuse $2/t$ give the required triangle. For the equal setting, put $s=q^2/(1+q^2)$. The deficit is $8-q^4g(q)=8(1+s+s^2)/(q^2+1)$ with $0\le s\le1$. The full proof is checked by the Lean kernel.
:::

Fermat's right-triangle theorem excludes the rational triangle and hence an exact outer-leg match with rational controls. At $p=5$ the endpoint cosines differ by $25/2197$. As $|p|$ grows, $p^4g(p)$ tends to $8$. [Fermat's rational right-triangle theorem](https://kconrad.math.uconn.edu/blurbs/ugradnumthy/congnumber.pdf)

Randomized inputs also calibrate the relative spin. Fourth moments on prime shells give the terminal line fidelity, while signed order differences constrain the orientation of the common input. [Prime-shell calibration and native readings](appendix-g-waist-spin-calibration.md) derives the resolution bounds for both measurements.

For an example that can be checked with fractions throughout, take three legs whose half-angle tangents are $(1/18,1/21,11/24)$, with the outer legs on the same side. Match them with two legs whose half-angle tangents are $(1/3,3/14)$. Both paths have total half-angle tangent $23/39$ and endpoint inner product $748/1025$. Start both with the unit pointer $j$ in the $i,j,k$ coordinates above. The two mirror choices for the one-turn join give squared chord distances $17056900/1895470369$ and $1764/48841$ from the pointer carried along three legs. Take the second corner, for which the two angular pointers have inner product $c=1-(1764/48841)/2=47959/48841$. [Rational vertices and leg-by-leg transport](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314121004) · [Independent check by the enclosed spherical area](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314184348)

`MODEL / ARGUED` **Meridional shares after a common continuation.** Start instead with $(m+j)/\sqrt2$, where $m$ is the unit direction of increasing signed meridian arclength $r$. On the waist $f'(0)=0$, so both routes preserve the meridional component and report its square, $1/2$, at the join. This reading can be taken on a separate run with the same preparation so the full pointer remains available for continuation. Calibrate a single direction $a$ from the unit angular component arriving along the one-turn route. From the join both routes follow a meridian to $r=-\arcsin(3/5)/\sqrt2$, travel through angular distance $5\pi/12$ on the latitude along the great circle set by $a$, and return to the waist along a meridian. [Arc-body connection](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

At this latitude $f'(r)=3/5$, giving a parallel transport angle of $-\pi/4$ in the $(m,a)$ plane. A common final meridional memory line then reads $(x_m+x_a)^2/2$, where $x_m,x_a$ are the components in the shared frame at the join. With $x_m=1/\sqrt2$ on both routes and $x_a=1/\sqrt2,c/\sqrt2$ respectively, the final shares are $1$ and $(48400/48841)^2$. Both routes still arrive together when traversed at the same constant intrinsic speed, including the common continuation. In static product spacetime, a common subluminal speed gives equal proper times as well. `NUM` Keep the same latitude and angular travel, and turn the shared azimuth from the bisector of the two angular pointers toward their difference by about $60.05006^\circ$. The gap for these fixed pointers rises from about $0.01797707$ at the one-turn azimuth to about $0.12325192$, the maximum at this travel distance. For a common isometric continuation $T$, use the meridional line at the join as the first line and pull the final meridional line back by $T^{-1}$ to obtain the second. Their angle in the latitude example is $\pi/4$. Preparing $(m+a)/\sqrt2$ and $(m-a)/\sqrt2$ at the join attains the bound. Both shares start at $1/2$, and the final shares are $1$ and $0$. [Azimuth calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333204833) · [Continuation derivation and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329961579)

::: {.theorem #thm-ou-equal-share-continuation title="Largest separation of equal shares after a common continuation" lean="D5/S3/Geometry/ProjectionRange/EqualShareContinuation.equal_share_gap"}
In real Euclidean three-space, the share of a unit pointer on a line is the squared norm of its orthogonal projection. Let two lines make an unoriented angle $\beta\in[0,\pi/2]$. Among all pairs of unit pointers with equal shares on the first line, the absolute difference of their shares on the second has an attained maximum. It equals $\sin(2\beta)$ for $0\le\beta\le\pi/4$ and $1$ for $\pi/4\le\beta\le\pi/2$. Every equal-share pair retains equal shares exactly when $\beta=0$.
:::

::: proof
Let $m,n$ be unit directions along the first and second lines. Changing the sign of a pointer preserves both shares, so arrange $m\cdot x=m\cdot y$. Parallel pointers have zero gap. Otherwise normalize $x-y$ and $x+y$ to get orthogonal unit vectors $q,p$ with $q\perp m$. Since $\|x-y\|\|x+y\|\le2$, the final gap is at most $2t\sqrt{1-t^2}$ with $t=|n\cdot q|\le\sin\beta$. This expression increases up to $t=1/\sqrt2$ and decreases thereafter. To attain the bound, choose a unit $q\perp m$ with $n\cdot q=\min(\sin\beta,1/\sqrt2)$, take $p$ along the projection of $n$ onto $q^\perp$, and set $x=(p+q)/\sqrt2$, $y=(p-q)/\sqrt2$. Their first shares agree and their final gap is the stated maximum. The full proof is checked by the Lean kernel.
:::

`MODEL / ARGUED` If the two true initial shares differ by at most $e\in[0,1]$, put $k=\cos(2\beta)$. For $e<k$ the attained maximum final gap is $ek+\sqrt{1-e^2}\sin(2\beta)$. The maximum equals $1$ exactly when $e\ge k$. [Sharp bound with initial tolerance](lean:D5/S3/Geometry/ProjectionRange/ProjectionToleranceEnvelope.tolerance_envelope) When both instruments report the same value and each has absolute error at most $\delta$, take $e=\min(1,2\delta)$. Conversely, two true shares within $2\delta$ admit their midpoint as a common report. For $\cos\beta=12/13$, $\sin\beta=5/13$ and $\delta=7/50$, the maximum final gap rises from $120/169$ under exact equality to $3713/4225$. [Error model and rational example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333112356) Return to the one-turn and two-turn arrivals from the initial pointer $(m+j)/\sqrt2$. At the join take $a$ along the unit angular direction of the one-turn arrival and choose a unit vector $b$ perpendicular to $m$ and $a$. Read both pointers in the common orthonormal frame $(m,a,b)$. Their $a$ components are $1/\sqrt2$ and $c/\sqrt2$, respectively. By classical RH, a zero $\rho=1/2+i\gamma$ gives the Cayley phase $z_\gamma=1-1/\rho$ on the unit circle. Use the same calibration on both routes, square the component along the row $(\Re z_\gamma,\Im z_\gamma,0)$, and average with equal weights on the first conjugate pair. The opposite ordinates cancel the cross term. The one-turn mean minus the two-turn mean is $(1-c^2)(\Im z_{\gamma_1})^2/2$. `NUM` Propagating the enclosure of the first positive ordinate gives a difference between $0.00008934780$ and $0.00008934783$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Cayley criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [Enclosure of the first positive ordinate](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [Spectral readout calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329961579)

Return to the waist and use the one-turn route and the same initial angular pointer as the reference. Observe both mirror realizations of the two-turn route. Compare the terminal unit angular component from each mirror with that from the reference route, and take the smaller of the two angles. For the geometry above, the two one-turn references give raw angle pairs of about $(0.09489745,0.19033241)$ radians and the same pair in reverse order. With either reference fixed, the inverse uses the smaller value $\delta\approx0.09489745$. The earlier single comparison of the fixed three-leg route with the second-corner reference gives the larger angle, whose cosine $47959/48841$ enters the continuation readout. How much of the two-turn route does the smaller angle determine? Fix the positive angular lengths $P,Q$ of the one-turn reference, their sum $L=P+Q<\pi$, and the endpoint cosine $H=\cos P\cos Q$. With a common initial pointer, observe the smaller mirror gap $\delta=E_1-E_2$, where $E_1=2\arctan(\tan(P/2)\tan(Q/2))$. Put $c=\cos(L/2)$, $f=\sqrt{(1+H)/2}$, $x=f\cos((E_1-\delta)/2)$ and $y=f\sin((E_1-\delta)/2)$. Write $A,B,C$ for the three angular lengths and $\sigma=+1$ for outer legs on the same side, $\sigma=-1$ for opposite sides. Their spin product gives $\cos(B-L/2)=c+2g$, with $g=y$ on the same side and $g=x-c$ on opposite sides. For each sign there are at most two roots $0<B<L$. Compute $d=2\arccos(x/\cos(B/2))$ for the same-side roots and $d=2\arcsin(y/\sin(B/2))$ for the opposite-side roots. Keep real values with $0\le d<L-B$. The two outer lengths are $(L-B\pm d)/2$, in either order. Substitution in the spin coordinates realizes each retained solution. [Four branches and their feasibility conditions](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317908150)

For $\tan(P/2)=1/3$, $\tan(Q/2)=1/8$ and $\delta=E_1/500$, the increasing middle lengths are $B=0.24791204,0.24874327,0.64346783,0.64429906$ radians to eight decimal places, with signs $+,-,-,+$. An additional latitude resolves the ambiguity. Place the four angular itineraries on the same regular latitude with slope $0<t=f'(u)<1/\sqrt2$. Register the angular and meridian frames, using waist transport $U(0)$ as the reference for $U(0)^{-1}U(t)$. In the quaternion lift continuous from the identity, record the scalar part $W$ and the magnitude $Z$ of the vector component along the starting meridian. Multiplying the leg rotations gives $W=\cos(tB/2)\cos(t(A-\sigma C)/2)$ and $Z=\sin(tB/2)|\sin(t(A+\sigma C)/2)|$. Whenever the four roots are distinct and $0<\delta<E_1$, they satisfy $W_4>W_1>W_2=W_3$ and $Z_3>Z_2$. At $t=1/2$ in this example the three strict gaps are about $4.8182,2.8720,4.7816$ times $10^{-7}$, respectively. The readings determine the middle length while preserving the exchange of the two outer lengths and the mirror choice. [Comparison for all regular slopes in this range](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318134443) · [Spatial rotation matrix check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318636254)

At the endpoint $\delta=E_1$, the two-turn route has the same waist transport as the direct minor great-circle arc. To calibrate the reference by zero height, take a positive zero ordinate $\gamma$ from [@thm-ou-ch03-imported-rh], take primes $p,q$, set $a=\log p$, $b=\log q$, $P=2\arctan(a/\gamma)$ and $Q=2\arctan(b/\gamma)$, and require $\gamma^2>ab$. The outer legs must then be equal and on opposite sides. The middle-length equation $f=\cos(B/2)\cos((L-B)/2)$ has a solution exactly when $2\sqrt2\,|a-b|(\gamma-ab/\gamma)+(a-b)^2-4ab\ge0$. Strict inequality gives complementary roots $B$ and $L-B$. They have the same $W$ and both have $Z=0$. Measuring the acute bearing of the relative rotation axis from the direct arc's rotation axis gives distinct readings. At the 256th positive zero for $(p,q)=(2,3)$ and $t=1/2$, the bearing gap is about $1.7865754\times10^{-7}$ radians. [Prime-calibrated zero-spin criterion](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317995071) · [Strict comparison of endpoint bearings](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318239629)

On the round waist, choose the same outer-leg angular length in the two routes. For a prime $p\ge5$, take $A=2\arctan(1/p)$ and $B=\arcsin(\tan A)$. Compare the single right turn with legs $(A,A+B)$ to two opposite right turns with legs $(A,B,A)$. The half-angle tangent of $A$ is rational, and $B$ is calibrated by the real relation $\sin B=\tan A$. The two start-to-end central angles have the same cosine. With the starting point fixed, rotate one whole route about its radial axis to align the two endpoints. This also moves its short arc. Both angular itineraries total $2A+B$, so the same constant speed gives equal travel times. With equal outer legs, the two-turn route has the direct arc's waist transport. The one-turn route carries the pointer through an additional angle $E_p=2\arctan[\tan(A/2)\tan((A+B)/2)]=4p^{-2}+O(p^{-4})$.

Represent an arriving tangent pointer by a unit pure quaternion $u$ and use 64 equally weighted bilateral gates to read $F_{ab}(u)=\operatorname{Re}(A_a u\overline{B_b})^2$, where $A_a=(1+a_1 i+a_2j+a_3k)/2$, and likewise for $B_b$, with each sign equal to $\pm1$. Without the address, either route gives success probability $1/4$ on a single binary click. Keeping the label permits a comparison of the two conditional success probabilities at each gate. Put $M=uu^{\mathsf T}-vv^{\mathsf T}$. The gate-averaged squared difference is $K=(\|M\|_F^2+\sum_i M_{ii}^2)/16$, so $\sin^2(E_p)/8\le K\le\sin^2(E_p)/4$. Choose a tangent plane spanned by two gate-coordinate axes and measure both pointer angles $\theta,\theta+E_p$ from the first axis toward the second. Then $K_p=\sin^2(E_p)[1+\sin^2(2\theta+E_p)]/8$. With the same registered angle at every prime, partial summation using the prime number theorem $\sum_{p\le x}\log p=x+o(x)$ gives $X^3\sum_{X<p\le2X}(\log p)K_p\to7(1+\sin^2(2\theta))/12$. Estimating this squared difference requires repeated clicks for the address-conditioned probabilities. [Waist transport, the 64-gate identity and the prime window](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320436559)

If a single gate address can be retained, how large must the largest probability difference be? Write $x,y,z$ for the diagonal entries of a real symmetric trace-free matrix $M$, and $a=M_{12},b=M_{13},c=M_{23}$ for its remaining independent entries. The addresses define eight different linear forms in the entries of $M$. Their values can coincide for a given $M$. The forms are $0,x,y,z$ and $(a+b+c)/2,(a-b-c)/2,(-a+b-c)/2,(-a-b+c)/2$. Each row occurs at eight addresses. Let $P$ be the greatest absolute reading, $K$ the mean of the eight squared readings, $D=x^2+y^2+z^2$, and $H=\lVert M\rVert_F^2$.

::: {.theorem #thm-ou-eight-waist-readout-peak title="Energy and peak of the eight readouts" lean="D5/S3/Geometry/WrappedGyroscope/EightRowWaistFrame.readout_energy_peak D5/S3/Geometry/WrappedGyroscope/EightRowWaistFrame.block_extremizer"}
For each such $M$, $K=(H+D)/16$ and $H\le10P^2$. Equality in the latter bound holds exactly when the diagonal entries are a permutation of $(P,0,-P)$ and $(|a|,|b|,|c|)$ is a permutation of $(2P,0,0)$. For any real $t$, the matrix with upper-left block $\bigl(\begin{smallmatrix}t&2t\\2t&-t\end{smallmatrix}\bigr)$ and all other entries zero has $H=10t^2$ and $P=|t|$. Every real symmetric trace-free matrix of energy $10t^2$ has $P\ge|t|$.
:::

::: proof
Adding the squares of the four signed sums cancels the mixed terms. The diagonal entries sum to zero, which gives $D\le2P^2$. The four signed readings give $|a|+|b|+|c|\le2P$, hence $H=D+2(a^2+b^2+c^2)\le10P^2$. Equality in both steps gives the stated permutations. Substitution in the displayed block attains the bound. The full proof is checked by the Lean kernel.
:::

With an unknown mounting, let eight addresses each return one exact signed real reading of the same probe and pointer. Together they recover the two vectors up to simultaneous sign. Let $n,P$ be unit pure quaternions and put $M=nP^\mathsf T$. Label the eight unit gate rotors $(1\pm i\pm j\pm k)/2$ from $0$ to $7$ in the sign order $(+,+,+),(+,+,-),\ldots,(-,-,-)$. Address $(a,b)$ reports $\langle n,h_aP\bar h_b\rangle$. [Physical preparation for the joint reading](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325631799)

::: {.theorem #thm-ou-hopf-joint-unknown-probe title="Eight joint readings for an unknown probe and pointer" lean="D5/S3/Geometry/UnitQuaternions/HopfBilinearEight.joint_readout_law"}
Use addresses $(0,3),(2,7),(5,0),(5,2),(6,1),(6,6),(7,5),(7,6)$. Two unit-vector pairs give identical readings exactly when their outer products agree, equivalently when the pairs coincide up to simultaneous sign. On real $3\times3$ matrices the joint kernel is spanned by the matrix with rows $(-1,1,1),(1,1,-1),(1,0,1)$ and determinant $-4$. More generally, any $m$ real bilinear scalar readings separate all unit outer products exactly when the kernel of the corresponding linear map on matrices contains only one singular matrix, zero. For $m<8$, two distinct unit outer products always give the same readings.
:::

::: proof
Equal readings place the difference of the outer products in the kernel. The difference of two rank-one matrices has rank at most two, whereas every nonzero matrix in this kernel is invertible. Equality of the outer products leaves a common sign choice for their unit factors. The converse criterion uses the fact that each nonzero singular real three-by-three matrix is proportional to a difference of two unit outer products. With fewer than eight readings the kernel contains a two-dimensional plane. On its unit circle the determinant has opposite values at antipodal points, so it vanishes at a nonzero matrix. The full proof is checked by the Lean kernel.
:::

The clock that sums the three leg readings gives a smaller signal. Put $P=c^2\cos(5b)$. Its excess over the endpoint clock is $\log(H/P)=\log(1+\sigma\tan^2 b/\cos(5b))=\sigma b^2+O(b^4)$. Thus the scalar from the carried tangent retains a unit separation even as the clock discrepancy tends to zero. [Route construction and finite-height calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311543372)

**Rounding the routes on one sampling grid.** Sample the two paths every $h$ units of angular length. Replace each right corner by a small-circle arc tangent to the incoming and outgoing great circles, trimming an angular distance $d$ along each leg at the two corners of the double-turn path. Choose the single-turn cutoff to keep the two total lengths equal. It is $2d+O(d^3)$. A continuous clock still gives the same time at the same speed. A discrete clock sums $-\log(n\cdot m)$ for consecutive sampled directions $n,m$. Both grids start at the common initial point and include the terminal point. Their straight-arc baselines cancel, including a possible last fractional step. As $d$ tends to zero with $\lambda=h/d>0$ fixed, the double-minus-single reading divided by $h^2$ depends only on the phases of the three corner centers in the grid.

In the tangent plane in mesh units, extend a quarter-circle of radius $r/\lambda$ by its two tangent rays. For center phase $q$, write $E_r(q)$ for the sum of $(1-|\Delta x|^2)/2$ over affected mesh cells, where $\Delta x$ is a cell's plane displacement. The double-turn corners have $r=1$ and the single-turn corner $r=2$. The three losses give the clock difference $E_2(q_3)-E_1(q_1)-E_1(q_2)$. For $0<\lambda\le2.958$ this is strictly negative at every phase. At $\lambda=2.959$ the triple $(0,0,58/125)$ gives a positive value and $(1/2,1/2,0)$ a negative one. The infimum of the ratios admitting a positive accumulation value therefore lies in $[2.958,2.959]$. [Plane limit and phase certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315780331)

One fixed spherical pair can realize all the phases. Denote its angular legs by $A,B,C$ and $P,Q$, respectively, with common sum $L$. Set $v=(A/L,(A+B)/L,P/L)=(1/7+\sqrt2/10^4,6/7+\sqrt3/10^4,23/40+\sqrt5/10^4)$. With the outer legs on the same side, the endpoint equation $\cos A\cos B\cos C+\sin A\sin C=\cos P\cos Q$ has a root in $0.30<L<0.35$. Rotate the single-turn path to superpose its endpoints on those of the other path. For a positive zero ordinate $\gamma$, use $h=2\pi L/(c\gamma)$ and $d=h/\lambda$ with $c>0$ fixed. The three phases equal $c\gamma v/(2\pi)$ plus a constant vector and an $O(\gamma^{-2})$ error. The independent sign changes of the square roots show that $k\cdot v\ne0$ for every nonzero integer vector $k$. The critical-line theorem [@thm-ou-ch03-imported-rh], Landau's fixed-frequency formula and Weyl's criterion give uniform distribution on the three-torus for ordinates in $(T,2T]$ counted with analytic multiplicity. Both signs are therefore attained on this pair at $\lambda=2.959$.

How often is the clock difference positive? Partition each reflection-folded phase interval into equal bins. The endpoint values and a second-derivative bound enclose $E_r$ throughout each bin. The volumes of boxes certifying positivity and of boxes still admitting it bound the lower and upper limiting proportions, respectively. At $\lambda=2.959$ these bounds are $356038/4096^3$ and $383625/4096^3$, about five to six ordinates per million. At $\lambda=8$ they are $88549195/1024^3$ and $89407092/1024^3$, about $8.25\%$ to $8.33\%$. Direct spherical evaluation with $c=\log2/v_1$ gives $7/123$ positive differences in $(200,400]$ and $35/472$ in $(600,1200]$ at this latter ratio. Both windows contain only negative differences at $\lambda=2.958$. [Zero-height sampling construction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315854785) · [Phase volumes and spherical dot products](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316010469)

At these two ratios the positive fraction has a limit. Fold $q$ into $[0,1/2]$ and put $a=\pi/(4\lambda)$. Beyond $a$ one cell contains the entire unit fillet, so its loss is a nonconstant quadratic. Between zero and $a$ the loss is analytic, and its endpoint values differ by more than $0.074$ at $\lambda=2.959$ and by more than $0.042$ at $\lambda=8$. Each level set has zero length. Conditioning on the other two uniform phases shows that the limiting clock difference assigns zero probability to coincidence. The boxed bounds therefore enclose the ordinary limiting fraction in each case. [Analytic branches and endpoint values](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316103582)

A second sampling grid can remove this sign ambiguity. Use full steps of length $h$ on both grids, shifted by $h/2$, and average the two clock readings. At each fixed $\lambda>0$ the limiting double-minus-single reading is strictly negative for all starting phases. In the sharp-corner limit the loss is the periodic function $S(q)=q(1-q)$ on $[0,1]$. For $N$ phase settings with nonnegative weights of sum one, the smallest possible worst double-minus-single difference is $-1/6+5/(12N^2)$. If the averaged loss ranges from $m$ to $M$, the worst difference is $M-2m$, since the single corner and the two other corners may take their phases independently. For equal spacings and equal weights the grid points give $m=N^{-1}\sum_{k=0}^{N-1} S(k/N)=1/6-1/(6N^2)$. At the gap midpoints $M=m+1/(4N^2)$. Thus this grid attains the bound, with $M-2m=-1/16$ for two settings. To see the bound, the weighted sum of translates of $S$ is a parabola of second derivative $-2$ in each phase gap. Its integral over a gap exceeds that of its endpoint interpolation by the cube of the gap length divided by six. The midpoint of the largest gap gives the complementary lower bound on its oscillation. Both bounds are attained exactly by equal gaps and equal jumps of the derivative. [All-ratio sign for two grids](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316253223) · [Optimal coarse phase settings](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316299799)

## Equal travel time along intrinsic geodesics {#ou-body-intrinsic-equal-time}

`ARGUED` There are actual one- and two-join routes with equal intrinsic arclength, common endpoints and the full normal-clock product, using the body's own short geodesics. Work in actual Riemannian normal coordinates near the waist, with the meridian as first axis. Let $r_0=(\sqrt2-1)/2$. The squared normal differential at the waist is $G=\operatorname{diag}(2,r_0^{-2},r_0^{-2})$, using the meridian and angular Gauss scales. Write $N_i$ for the Gauss normal at the vertex whose actual coordinate is $\epsilon x_i$. [Gauss scales at an actual right join](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

For a join centered at $j$, divide both the inner product of the two actual geodesic logarithms at $j$ and the normal defect $N_i\cdot N_k-(N_i\cdot N_j)(N_j\cdot N_k)$ by $\epsilon^2$. Denote the quotients by $B_{ijk},G_{ijk}$. They extend smoothly through $\epsilon=0$, because each projected normal difference and each geodesic logarithm vanishes to first order. Their limiting forms are the inner products of $x_i-x_j$ and $x_k-x_j$ in the actual waist metric and in $G$, respectively.

Put $x_B=0$, $x_A=u$, $x_C=v$, $x_D=v+r$. To impose two actual and two normal right joins, set $B_{ABC},G_{ABC},B_{BCD},G_{BCD}$ to zero. Set the endpoint normal defect to zero as well, using
$$
J=\frac{N_A\cdot N_D-(N_A\cdot N_B)(N_B\cdot N_C)(N_C\cdot N_D)}{\epsilon^2}.
$$
Subtracting $G_{ABC}+G_{BCD}$ from $J$ leaves limiting form $u^{\mathsf T}Gr$. Use $u=(u_0,X,0)$, $v=(M,v_1,v_2)$, $r=(r_m,r_1,Y)$ with $M,X,Y>0$. At the reference with all five variables zero, the first two linearized equations are $Mu_0+Xv_1$ and $2Mu_0+r_0^{-2}Xv_1$. The next two are $-Mr_m-Yv_2$ and $-2Mr_m-r_0^{-2}Yv_2$. The last is $r_0^{-2}Xr_1$. The two pairs are invertible because the Gauss scales differ, and the last coefficient is nonzero. The implicit function theorem supplies actual vertices with all five defects zero for sufficiently small $\epsilon>0$. Their three intrinsic leg lengths divided by $\epsilon$ tend to $X,M,Y$.

Keep the actual endpoints of this family fixed at each scale. In the tangent limit let the final leg of a one-join route have angular vector $q$ with $|q|=x$. Orthogonality requires $|q|^2=d_{\rm ang}\cdot q$, where $d_{\rm ang}$ is the angular part of $x_D-x_A$. The length sum tends, after division by $\epsilon$, to $x+\sqrt{M^2+X^2+Y^2-x^2}$. For $X=1$ and $M=Y=1/10$, take the continuous angular family $1/10\le x\le1/2$. With $G_a=r_0^{-2}$, the difference $G_{AKD}-G_a B_{AKD}$ has a nonzero derivative in the meridian coordinate of the corner, since the first leg has meridian component of magnitude $M$. The derivative of $B_{AKD}$ within the angular plane is normal to the circle $|q|^2=d_{\rm ang}\cdot q$ and is nonzero throughout this interval. The implicit function theorem gives a continuous exact family with both right-join conditions at small positive scale. At the two interval endpoints its limiting length sums are $(1+\sqrt{101})/10$ and $(5+\sqrt{77})/10$, on opposite sides of $6/5$. Continuity gives the exact actual length match. All arcs are the unique short geodesics in a strongly convex regular neighborhood.

Consequently both routes share the endpoint normal clock, their coordinate time at a common constant actual speed, and their proper time in the static product spacetime. [Compare the directions, principal angles and Bell return probabilities of the closed-loop transports.](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-principal-angle)

The endpoint normal overlap along the constructed three-leg family decreases from one with a strictly negative quadratic term. The smooth expansion gives a strictly decreasing overlap for sufficiently small positive scale. Choosing the prescribed Cayley overlap $w_\gamma=\gamma/\sqrt{\gamma^2+1/4}$ at a sufficiently high positive zero makes the scale of order $\gamma^{-1}$ and the transport separation of order $\gamma^{-2}$. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Reading actual equal-time transport through the TFT cubic channel {#ou-body-holonomy-ternary-readout}

`MODEL / ARGUED` The equal-time family above supplies the actual geometry, and [Chapter 15's cubic prime bias](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) supplies the arithmetic input. Left-multiplying the third slot $Z$ by one registered actual transport $S$ gives $XY^{-1}(SZ)$, in which known preparation and analyzer axes read any prescribed matrix coefficient of the unknown transport. The interface supplies an ideal registered spin lift $S$ of a fixed unknown $G\in SO(3)$ on the left qubit; each composite uses one forward $S$ call and requires no $S^{-1}$. The middle slot $Y^{-1}$ can be synthesized exactly by a common native phase shift of $\pi$; the controls and timing are specified in the [ideal forward schedule](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-spin-timing). Here $G$ acts at the common starting tangent space and is independent of the zero and offset draws in the three slots. Register the oriented actual tangent frame with the left Pauli frame. Using the [Choi encoding's $U(q)$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout), set $\sigma_1=iU(i)$, $\sigma_2=iU(j)$ and $\sigma_3=iU(k)$, where the prefactor $i$ is the complex unit. Write $\sigma(v)=\sum_jv_j\sigma_j$. Then

$$
\sigma(u)\sigma(v)=(u\cdot v)I_2+i\sigma(u\times v),\qquad
S\sigma(v)S^\dagger=\sigma(Gv).
$$

The lift's overall sign cancels in its unitary channel. A general $G$ left-translates the third slot's native $A_4$ support into the coset $GA_4$, so the formulas below are computed on two-qubit operator space. The probability law on the native $144$ labels retains its original scope.

**A uniform cubic channel formula.** Use the cited section's independent sampling, frozen classical RH input and fixed-frequency Landau estimate. Take a cutoff $T$ retaining at least one positive zero, let $N(T)$ count multiplicity, and put

$$
a_T=\frac{T}{2\pi N(T)},\qquad e_T=\frac{\log^2(3T)}{N(T)},\qquad
\ell_p=-\frac{2\log p}{\pi\sqrt p},\qquad \mathcal P_L=(2,3,5),\quad \mathcal P_R=(7,11,13).
$$

Each slot independently draws one zero occurrence uniformly from $0<\gamma\le T$ and independent circle offsets of density $1+\cos(2\pi u_p)$ for the six primes. Its signs are $s_p=\operatorname{sgn}_+\cos(\gamma\log p+2\pi u_p+\phi_p)$, with ties positive and one shared $\gamma$ within the slot. Prescribe the left vectors $x,y,z$ in the three slots, with each coordinate satisfying $|c_p|\le|\ell_p|$. Known phases $\phi_p=\arccos(c_p/\ell_p)$ realize these coefficients, and all three right phases are $\pi/2$ before inversion of the middle label. The cited fixed-frequency estimate gives

$$
\Pr_T(s)=2^{-6}\left(1+a_T\sum_{p\in\mathcal P_L}c_p s_p\right)+R_T(s),\qquad
\sum_s|R_T(s)|\le C e_T.
$$

Write $\mathcal D(A)=\operatorname{Tr}(A)I_2/2$ and define the linear map $\mathcal K_v(I_2)=0$, $\mathcal K_v(\sigma(r))=\sigma(v\times r)/2$. The native left rotation is $\rho_s r=-r/2+s(s\cdot r)/2+(s\times r)/2$. Averaging over the eight signs gives zero, and weighting by $(v\cdot s)/8$ gives $[v]_\times/2$. The uniform right average is also $\mathcal D$, so the slot means are

$$
\overline\Phi_X=\mathcal D\otimes\mathcal D+a_T\mathcal K_x\otimes\mathcal D+O(e_T),\qquad
\overline\Phi_{Y^{-1}}=\mathcal D\otimes\mathcal D+a_T\mathcal K_y^\dagger\otimes\mathcal D+O(e_T).
$$

Here $\dagger$ is the Hilbert–Schmidt adjoint, whose middle Bloch block is $[y]_\times^{\mathsf T}/2$, with $[v]_\times r=v\times r$. Put $\mathcal C_S(A)=SAS^\dagger$ and replace the third slot by $(\mathcal C_S\otimes\operatorname{id}_R)\circ\Phi_Z$. Since $\mathcal C_S\mathcal D=\mathcal D$, its mean is $\mathcal D\otimes\mathcal D+a_T\mathcal K'_z\otimes\mathcal D+O(e_T)$, where $\mathcal K'_z=\mathcal C_S\mathcal K_z$ has Bloch block $G[z]_\times/2$. It vanishes on the identity and has trace-zero output, so $\mathcal D\mathcal K'_z=\mathcal K'_z\mathcal D=0$. Compose as $XY^{-1}(SZ)$: apply $Z,S,Y^{-1},X$ in that order, with $S$ acting on the left subsystem alone. Independence makes the mean equal the composition of the means. Together with the two-sided annihilation identities for $\mathcal K_v$ and its adjoint, this cancels the linear and quadratic terms, giving

$$
\begin{aligned}
\overline\Phi_{T,G}&=\mathcal D\otimes\mathcal D
+a_T^3(\mathscr L_{R_G}\otimes\mathcal D)+\mathcal E_{T,G},\\
R_G&=\frac{[x]_\times[y]_\times^{\mathsf T}G[z]_\times}{8},\qquad
\mathscr L_R(I_2)=0,\quad\mathscr L_R(\sigma(r))=\sigma(Rr),\\
\| (\mathcal E_{T,G}\otimes\operatorname{id}_A)(\omega)\|_1&\le C e_T.
\end{aligned}
$$

The last bound is uniform over every $G$, every finite-dimensional ancilla $A$ and every input state $\omega$. Each slot remainder is a finite signed sum of unitary channels with total absolute weight $O(e_T)$. Post-composition by a unitary channel preserves this bound. Replacing the slots one at a time and using the bounded norms of the remaining finite signed sums gives the stated estimate, with a constant independent of $G$ and ancillary dimension. The Haar-phase baseline in every slot is exactly $\mathcal D\otimes\mathcal D$, unchanged after $S$ and composition. For comparison, conjugating the third slot as $SZS^{-1}$ gives block $R_GG^{\mathsf T}$, since $[Gz]_\times=G[z]_\times G^{\mathsf T}$. The blocks differ by the input-coordinate rotation $G^{\mathsf T}$; the forward construction does not call that rotation.

**One matrix coefficient and a two-setting skew analyzer.** Given known unit vectors $v,w$, choose known unit vectors $y_0\perp w$ and $z_0\perp v$, and put $m=v\times z_0$. Fix $0<\lambda\le\min_{p\in\mathcal P_L}|\ell_p|$ and program $x=\lambda w,\qquad y=\lambda y_0,\qquad z=\lambda z_0.$

Prepare $(I_2+\sigma(m))/2$ on the left, with Bloch vector $+m$, take any state on the right, and measure $\sigma(y_0)\otimes I_2$. Let $M_{v,w}(G)$ be its expectation relative to its zero Haar-phase baseline. The identities $[w]_\times[y_0]_\times^{\mathsf T}=-y_0w^{\mathsf T}$ and $z_0\times(v\times z_0)=v$ give $R_Gm=-\lambda^3y_0\langle w,Gv\rangle/8$. Thus

$$
M_{v,w}(G)=-\frac{\lambda^3}{8}a_T^3\langle w,Gv\rangle+O(e_T),\qquad
-\frac{8M_{v,w}(G)}{\lambda^3a_T^3}
=\langle w,Gv\rangle+O(e_T/a_T^3).
$$

Choosing $v,w$ among the registered coordinate axes reads a prescribed matrix entry. Exchange $v,w$ and choose known $y_0,z_0$ by the same rule for the second setting. The half difference of the two readings is

$$
\begin{aligned}
S_{v,w}(G)&=\frac{M_{v,w}(G)-M_{w,v}(G)}2
=-\frac{\lambda^3}{8}a_T^3 A_{v,w}(G)+O(e_T),\\
A_{v,w}(G)&=\left\langle w,\frac{G-G^{\mathsf T}}2v\right\rangle.
\end{aligned}
$$

For orthogonal unit $v,w$, $A_{v,w}$ is the signed axial component of skew transport along $n=v\times w$. Reversing the loop replaces $G$ by $G^{\mathsf T}$ and reverses this component's sign. All phases, preparations and analyzer axes depend on known registration and $v,w$, without requiring the unknown entries of $G$.

**Application to actual one- and two-join routes.** Use scale $\eta=\epsilon$ in the preceding family, with $X=1$ and $M=Y=1/10$. From the common starting point $A$ to the common endpoint $D$, write $P_1,P_2$ for actual tangent parallel transport along the two routes and $P_0$ for transport along the common short direct geodesic. Set $G_j=P_0^{-1}P_j$. Register the starting frame by radial parallel transport of the waist frame. Each loop follows its route outward and the direct geodesic back. The two routes have common actual length $\ell(\eta)$, with $\ell(\eta)/\eta\to6/5$, and full normal clock $-\log(N_A\cdot N_D)$. In the ultrastatic product $-c^2dt^2+g_B$, traverse them at a common constant actual speed $0<V<c$, with ideal instantaneous joins. Their times are exactly equal:

$$
\Delta t=\ell(\eta)/V,\qquad
\Delta\tau=\frac{\ell(\eta)}V\sqrt{1-V^2/c^2}.
$$

The common return is counted once alongside three stationary native operations, preparation and readout in the [full forward timing formula](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-full-forward-time). The [Fermi–Walker realization with smooth stops](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-stopped-fermi-walker) preserves exactly the same classical $G_j$ and equal complete times under finite speed and proper-acceleration caps; quantum channel reuse additionally requires the stated coherent spin interface. With the known curvature operator $L$ and $d=(M,-X,Y)$ above, we have $L=\operatorname{diag}(K_a,K_m,K_m)$ in the oriented orthonormal waist frame. Choose $n=L^{-1}d/\|L^{-1}d\|$ and known orthogonal unit $v,w$ with $v\times w=n$. The preceding oriented-area expansion then gives

$$
A_{v,w}(G_1)=o(\eta^2),\qquad
|A_{v,w}(G_2)|=\frac{XMY}{2\|L^{-1}d\|}\eta^2+o(\eta^2).
$$

This uses the magnitude established by the geometric derivation, with the sign set by the loop orientation convention. Let the three-slot arithmetic cutoff $T\to\infty$ while $\eta\downarrow0$, subject to $e_T=o(a_T^3\eta^2)$. It follows that

$$
|S_{v,w}(G_2)-S_{v,w}(G_1)|
=\frac{\lambda^3XMY}{16\|L^{-1}d\|}a_T^3\eta^2
+o(a_T^3\eta^2).
$$

Zero counting gives $e_T/a_T^3\asymp(\log T)^4/T$, so it suffices that $T\eta^2/(\log T)^4\to\infty$. If the preceding Cayley overlap sets $\eta=\Theta(\gamma_\ast^{-1})$ at a geometric zero $\gamma_\ast$, then $T=\gamma_\ast^{2+\nu}$ works for every fixed $\nu>0$. The geometric zero is separate from the independently drawn zeros and offsets in the three slots. For sufficiently small scales, the two-setting population readings therefore distinguish the actual equal-clock routes. The result gives one forward transport access inside each TFT arithmetic composite; subsequent ordinary readout calls and total elapsed time have separate accounting. Directly preparing Bloch vector $v$, applying $S$ and measuring $\sigma(w)$ also gives $\langle w,Gv\rangle$, so this bridge establishes no physical speedup. Ideal controls for continuous registered spin transport and common native slots give a complete equal-time schedule within the model; physical realization and resource costs remain to be determined.

### How many fresh calls distinguish the equal-time routes? {#ou-body-holonomy-fresh-call-budget}

Independently redraw the already constructed three-slot composite under the same hidden route. The population separation condition above suffices for an exact adaptive discrimination lower bound. With the two alternatives calibrated, the minimum fixed-confidence budget has order $a_T^{-6}\eta^{-4}$ and an exact asymptotic constant. The fixed geometric analyzer attains the same order. [Theorem and complete proof](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-call-theorem)

A separate observation interface adds just one disclosed total phase-parity sign and gives the same forward cubic channel without an additive Landau remainder on an exactly calibrated weighted $\ell^1$ domain. Its actual route separation at fixed feasible $T$, fresh-call converse and full equal-time controls appear in the [exact finite-height flagged readout](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-finite-phase-parity).

### How far apart can clock-rate distributions be when the speed sweep has measurement error? {#ou-clairaut-speed-noise}

[Read the derivation](appendix-a-clock-rate-inversion.md#ou-lapse-speed-noise)

### How accurately does a fixed subcritical speed window determine the clock-rate distribution? {#ou-clairaut-speed-log-stability}

[Read the derivation](appendix-a-clock-rate-inversion.md#ou-lapse-speed-log-stability)

### How many speeds determine a distribution on at most $r$ clock rates? {#ou-clairaut-finite-speed-sparse-rates}

[Read the derivation](appendix-a-clock-rate-inversion.md#ou-lapse-finite-speed-sparse-rates)

### How accurately do finitely many speeds resolve nearly coincident clock rates? {#ou-clairaut-sparse-speed-noise}

[Read the derivation](appendix-a-clock-rate-inversion.md#ou-lapse-sparse-speed-noise)

### How much of the order along a route can a fixed number of arrival readings resolve? {#ou-clairaut-finite-budget-order}

[Read the derivation](appendix-a-clock-rate-inversion.md#ou-lapse-finite-budget-order)

## Calibrating normal-clock thresholds from a rational height certificate {#ou-certified-cayley-clock-thresholds}

`MODEL / ARGUED` The [actual-zero calibration](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details) uses the Cayley half-angle for the normal angle spacing. If the instrument has only a rational height interval $[A,B]$ with $0<A\le B$, the frozen classical RH [@thm-ou-ch03-imported-rh] gives $h(\gamma)=\arctan(1/(2\gamma))$. Let $e\ge0$ bound the discrepancy between readings of $G$, and let $p\ge0$ be an integer. Multiply a normalized discrepancy by the common $\nu T$ first. Then $p=\lfloor 2e/h(\gamma)\rfloor$ holds at every compatible height precisely when $\frac{p h(A)}2\le e<\frac{(p+1)h(B)}2 .$
Since $h$ decreases, the lower constraint is strongest at $A$ and the upper constraint at $B$. Thus a common tolerance exists exactly when $p[h(A)-h(B)]<h(B)$.

Put $x_A=1/(2A)$ and $x_B=1/(2B)$. Integrating $1-t^2\le(1+t^2)^{-1}\le1$ gives $x-x^3/3\le\arctan x\le x$. A sufficient interval with rational endpoints is therefore $\frac{p x_A}{2}\le e<\frac{p+1}{2}\left(x_B-\frac{x_B^3}{3}\right).$
For fixed $p>0$ and bounded $B-A$, its width is $1/(4A)+O(A^{-2})$. Rounding the lower endpoint upwards on a sufficiently fine binary grid gives an admissible tolerance. Any positive $m/2^d$ in the exact interval satisfies $2^{-d}\le e=O(A^{-1})$. The minimum number of denominator bits is therefore $\log_2 A+O(1)$. For $p=0$, one may take $e=0$.

Use the first positive zero enclosure $[14.134724,14.134726]$ and $p=2$. Rational inequalities place $3/64$ inside the sufficient interval. Also $x_A-x_A^3/3>1/32$ and $3x_B/2<1/16$, so the exact interval lies between $1/32$ and $1/16$. A denominator dividing $32$ yields no admissible value. [The positive-zero certificate](appendix-a-transfer-spectrum.md#sec-ou-appa-blind-plane-gram)

For a rational reference angular speed $\nu>0$, set $t_0(z)=0$ and $t_{k+1}(z)=(t_k(z)+z)/(1-z t_k(z))$. For a nonnegative integer $k$ with $k h(A)<\pi/2$, tangent addition gives $t_k(z)=\tan(k\arctan z)$. The model's $k$-th speed threshold $\nu\tan(kh(\gamma))$ therefore lies between the rational values $\nu t_k(x_B)$ and $\nu t_k(x_A)$. The rational condition $k x_A<1$ suffices to keep the recurrence denominators positive.

`ARGUED` How much can uncertainty in a shared angular threshold change the cumulative discrepancy when duration and endpoint overlap agree? Let the routes each have $n\ge2$ positive acute leg angles, with equal sums and equal cosine products. Put $F=G_B-G_A$. Away from the leg angles, $F'$ is the number of entries of $B$ above the threshold minus the number for $A$. Equal sums exclude a difference of $n$. A difference of $n-1$ requires counts $(n,1)$ or $(n-1,0)$. In the first case all but the largest angle of $A$ lie below every angle of $B$, so every proper prefix sum in decreasing order is larger for $A$. In the second case the largest $n-1$ angles of $B$ exceed every angle of $A$, so the proper prefix sums are larger for $B$. Either case contradicts the equal cosine products by strict concavity of $\log\cos t$ at fixed sum. Swapping the routes handles negative slopes. Thus $F$ is $(n-2)$-Lipschitz. For $n=2$, $F$ is identically zero.

The slope is attainable for every $n\ge3$. Take positive $\theta,\eta$ and sufficiently small $0<\epsilon<\theta$, and put $\mu=\theta+\eta$. The first list has $n-2$ copies of $\theta-\epsilon$ and two of $\theta+[n\eta+(n-2)\epsilon]/2$. The second has $n-1$ copies of $\mu-u$ and one $\mu+(n-1)u$, with $0\le u\le\eta$. Both means are $\mu$. The first sum of squared deviations from the mean is $n(n-2)(\eta+\epsilon)^2/2$. The second increases from zero to the strictly larger $n(n-1)\eta^2$. Scale all angles by a small positive $s$. Since $\log\cos(sx)=-s^2x^2/2+O(s^4)$, the two sums of log cosines have opposite order at $u=0,\eta$. Continuity gives an interior $u$ with equal cosine products. Near the threshold $s\theta$, exactly two angles of the first list and all angles of the second lie above it. The prefix-product construction aligns the endpoints in a common regular inverse Gauss chart.

With height confined to $[A,B]$, moving the shared $k$-th angular threshold from $kh(B)$ to $kh(A)$ changes the cumulative discrepancy by at most $(n-2)k[h(A)-h(B)]$. This estimate compares the two routes at the same threshold.

## Inverting and calibrating four anchored normal clocks {#ou-four-anchor-normal-clock-calibration}

[Actual right joins and their endpoint normal clock](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`ARGUED` One anchored normal clock gives the projection of the final normal along one direction. To recover the full normal, take the reference normal $e_0=i$ at the reflection waist, with tangent frame $e_1=1,e_2=j,e_3=k$. For the four sign triples with $\epsilon_1\epsilon_2\epsilon_3=1$, orient the native Hurwitz anchors as $a_\epsilon=(e_0+\sum_{j=1}^3\epsilon_j e_j)/2$. Each anchor lies in the regular belt. Any two distinct triples differ in exactly two signs, so the four anchors form an orthonormal basis. In their common positive region $q_i=a_i\cdot N>0$, the four endpoint readings $\tau_i=-\log q_i$ recover $N=\sum_i e^{-\tau_i}a_i$. Read two final normals this way to obtain their inner product $\sum_i e^{-\tau_i-\tau_i'}$. Applying a common native bilateral rotation to the anchors and final states preserves the inner products. Omitting one anchor permits a reflection across the span of the other three with identical readings at the two distinct belt normals $e_0$ and $e_0-a_k$, where $a_k$ is the omitted anchor. With the sign of the missing coordinate known in advance, its magnitude follows from the three coordinates and the unit norm.

Decode noisy clock values $s_i$ as $\widehat N(s)=\sum_i a_i e^{-s_i}/\sqrt{\sum_i e^{-2s_i}}$ to cancel a common additive offset. Set $p_i=e^{-2s_i}/\sum_j e^{-2s_j}$. The squared rate of chordal displacement for a perturbation $w$ is the variance of $w_i$ under the weights $p_i$. The variance is at most one quarter of the squared range, and the range is at most $\sqrt2\|w\|_2$. Thus $\|\widehat N(s)-\widehat N(s')\|_2\le \|s-s'\|_2/\sqrt2 .$
The derivative approaches equality when two anchor weights tend to $1/2,1/2$, the others tend to zero, and the perturbation points along $(1,-1,0,0)/\sqrt2$. At the balanced waist reference point, the chordal rate is exactly $\|w\|_2/2$ for every zero-sum perturbation. For two final normals whose anchor overlaps are all at least $\eta>0$, the reverse bound is $\|\tau-\tau'\|_2\le\|N-N'\|_2/\eta$. The slope of each clock has magnitude $1/q_i$, which diverges at the boundary of its positive region.

`MODEL` The [frozen classical Riemann hypothesis](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) puts each nontrivial zero on the line $1/2+i\mathbb R$. Write the selected zero as $1/2+i\gamma$. At a calibrated $\gamma>0$, read $z_i=e^{i\gamma\tau_i}$. If each pair of candidate clock values lies in one known interval of length at most $\pi/\gamma$, then $\|N-N'\|_2\le\pi\|z-z'\|_2/(2\sqrt2\,\gamma)$. With cosine readings $y_i=\cos(\gamma\tau_i)$, the bound is $\|N-N'\|_2\le\|y-y'\|_2/(\sqrt2\,\gamma\sigma)$ on intervals where $|\sin(\gamma\tau)|\ge\sigma>0$. If $\gamma\log2\in\pi\mathbb Z$, swapping $q_1=e^t/2$ and $q_2=e^{-t}/2$ and using two equal coordinates to complete the unit norm gives distinct final normals arbitrarily close to the reference point with identical cosine readings at all four anchors. [Four-anchor reconstruction, sharp stability and phase derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7322001732)

`MODEL` A single anchor can use the full positive zero spectrum with a clock offset $u=\tau-\log2$ from the reference. Use the first Li weights $w_\gamma=m_\gamma/[W(\gamma^2+1/4)]$, where $m_\gamma$ is the multiplicity and $W=1+\gamma_{\rm E}/2-\log(4\pi)/2$ is the normalizer. The instrument reads the signed sine average $S(u)=\sum_{\gamma>0}w_\gamma\sin(\gamma u)$. With all four $|u_i|\le1/H$, retain the original weights at $\gamma\le H$ for a finite calibration. Write $S_H$ for the retained sum and add the tail integral from the smooth zero density to the calibration curve.
$$
F_H(u)=S_H(u)+\frac1{2\pi W}\int_H^\infty\frac{\sin(tu)}{t^2}\log\frac{t}{2\pi}\,dt .
$$

`ARGUED` Partial summation against the $O(\log t)$ error in the Riemann–von Mangoldt count gives a calibration error $R_H=\sup_{|u|\le1/H}|S(u)-F_H(u)|=O(\log H/H^2)$. The finite sum has slope at least $\cos(1)\sum_{\gamma\le H}w_\gamma\gamma$, of order $\log^2H$. Split the derivative of the tail at dimensionless phase $1$. The lower phases give a nonnegative contribution, and integration by parts at higher phases gives an increment slope bound $m_H\ge c\log^2H$ throughout the window for some $c>0$ and sufficiently large $H$. Project each reading onto the calibrated range and invert to obtain the clock values. The chordal error of four-anchor reconstruction is at most $(\|e\|_2+2R_H)/(\sqrt2\,m_H)$, where $e$ is the vector of four measurement errors. In the absence of measurement noise, the systematic error with the tail correction is $O(1/(H^2\log H))$. At $H=65536$, the explicit counting bound gives $Wm_H>0.18$ and $WR_H<9.5\cdot10^{-9}$, so the model has a noise-free chordal error below $8\cdot10^{-8}$. [Rational certificate at height 65536](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322859624)

`ARGUED` If the four nonlinear readings share an unknown additive offset, solve for it when recovering the clocks. Let the continuous calibration $F$ have increment slope at least $m>0$ in the clock window, and extend it linearly with slope $m$ at both ends. Given readings $y$, solve $\sum_i\exp[-2F^{-1}(y_i-\beta)]=4$ for the unique real $\beta$, then set $q_i=\exp[-F^{-1}(y_i-\beta)]/2$. The left side increases strictly from zero to infinity as $\beta$ varies. A common shift in the four readings shifts the root by the same amount and preserves the reconstructed normal.

For two sets of readings, let $d_i=y_i'-y_i$ and $r=(\max_i d_i-\min_i d_i)/m$. The unit norms ensure that the largest clock difference is nonnegative and the smallest is nonpositive. Applying the slope bound at these two coordinates gives a clock difference range at most $r$. If the anchor coordinate ratios run from $A$ to $B$, then $B/A\le e^r$. The unit norms and $(q'_i/q_i-A)(q'_i/q_i-B)\le0$ give
$$
N\cdot N'\ge\operatorname{sech}(r/2),\qquad
\|N-N'\|_2\le\sqrt{2(1-\operatorname{sech}(r/2))}\le r/2 .
$$
With linear calibration, the first chordal bound is attained on the reflection waist. Take anchor coordinates proportional to $(v,v,1,1)$ and $(1,1,v,v)$, where $v=e^{r/2}$, and choose anchors of opposite first meridian coordinate within each equal pair. For the tail-corrected calibration, $r$ is at most the range of the four measurement errors plus $2R_H$, divided by $m_H$. At $H=65536$, if the four measurement errors are the same constant, the chordal error is below $5.3\cdot10^{-8}$. [Common-offset inversion and sharp bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323787381)

`MODEL / ARGUED` When the final normal is known to lie on the reflection waist, an effective linear calibration $y_i=a u_i+b$ can reveal the shared positive gain $a$ and offset $b$. The four anchors above have first meridian normal coordinate $\pm1/2$, with two of each sign. Group the anchors by this sign. The waist condition $N\cdot1=0$ equates the two sums of anchor coordinates. Set $\lambda=1/a$. The unit norm gives $q_i=e^{-\lambda y_i}/Z$, where $Z=(\sum_j e^{-2\lambda y_j})^{1/2}$. Write the two groups of readings as $p\pm r$ and $s\pm t$, with $r,t\ge0$. The waist condition becomes
$$
p-s=\frac{\log\cosh(\lambda r)-\log\cosh(\lambda t)}{\lambda}
=\int_t^r\tanh(\lambda v)\,dv .
$$
For $r\ne t$, the right side varies strictly monotonically between zero and $r-t$. A unique positive gain exists precisely when $p-s$ lies strictly between those limits. If $r=t$ and $p=s$, every positive gain is compatible, and four equal readings still fix the balanced normal. All other cases have no compatible solution. Once the gain is known, $b=a\log(2/Z)$. For example, the groups $(0,-\log4)$ and $(-\log2,-\log3)$ have unique gain one, with homogeneous anchor coordinates $(1,4,2,3)$.

For two compatible data sets whose inverse gains are at most $\Lambda$, the absolute inverse-gain difference is bounded by the range of the four reading errors divided by $\tfrac12|r^2-t^2|\operatorname{sech}^2(\Lambda\max(r,t))$, for $r\ne t$ in the reference data. The denominator comes from differentiating the integral. Within each group, its scaled log-sum-exp varies between the smaller and larger reading errors, so a common offset cancels in the bound. [Gain identifiability, degeneracies and normal error](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324357184)

`ARGUED` For a final normal slightly off the reflection waist, let $P_\pm$ be the two sums of anchor coordinates, $P=P_++P_-$, and $h=(P_+-P_-)/2=N\cdot1$. At the true inverse gain $\lambda$, write the preceding integral as $\Psi_y(\lambda)$ and its left side as $D=p-s$. The ratio of the exponential sums gives the exact residual $D-\Psi_y(\lambda)=-\frac{2}{\lambda}\operatorname{artanh}(2h/P).$
With noiseless readings, $r\ne t$, and an existing waist fit, the inverse-gain bias has sign $-\operatorname{sgn}(h)\operatorname{sgn}(r-t)$. The unit norm gives $P\ge\sqrt{2-4h^2}$. For $|h|<1/2$, using this lower bound for $P$ bounds the absolute residual in terms of $h$ alone. That bound is attained on the closure of the positive anchor domain.

If the readings also have errors $e$, set $E=\operatorname{osc}e+(2/\lambda)\operatorname{artanh}(2|h|/P)$ with $\operatorname{osc}e=\max_i e_i-\min_i e_i$. On the calibration interval $0<\ell<\lambda<\Lambda$, use the preceding slope bound $\kappa=\tfrac12|r^2-t^2|\operatorname{sech}^2(\Lambda\max(r,t))>0$. If $E<\kappa\min(\lambda-\ell,\Lambda-\lambda)$, the waist fit has a unique root and $|\widehat\lambda-\lambda|\le E/\kappa$. Near degeneracy, the fit error can remain fixed as $h\to0$. Let $r\downarrow t$ and use two distinct fixed inverse gains to define the true normalized normal and the waist equation respectively. The ratio of the two group sums tends to one, with the inverse gains still a fixed distance apart. [Off-waist residual, noise bound and degeneracy example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324748842)

`ARGUED` The full first Li sine readings can fail to satisfy the linear fit even when the true normal lies on the reflection waist. For small $d>0$, let $a_d=\sqrt{1-2d^2}/2$ and take the two groups of anchor coordinates to be $(a_d+d,a_d-d)$ and $(a_d,a_d)$. Their total sum of squares is one and the group sums agree. The clock values are $u_\pm=\pm2d+3d^2+O(d^3)$ and $u_0=d^2+O(d^4)$.

Fix the preceding cutoff height $H$ and put $C=1/(4\pi W)$. The smooth tail integral gives $F_H'(u)=C\log^2(1/u)+O_H(\log(1/u))$. The difference between the full spectrum $S$ and $F_H$ is $O_H(u)$ near zero. For an increment of length $\delta=O(d^2)$ starting near $2d$, partial summation against the counting remainder bounds the difference of the two increments by $O_H(d^2+d^3\log^2(1/d))$. Oddness then gives leading means $3C d^2\log^2(1/d)$ in the first group and $4C d^2\log^2(1/d)$ in the second for either calibration. Thus $p-s<0$ for sufficiently small $d>0$, with half-widths $r>t=0$. The linear waist equation has no positive gain in this case. [Short increments for the full spectrum and smooth tail](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325156568)

Inverting the truncated $S_H$ at a true clock offset $x/H$ gives the leading bias $2J(x)/(H\log H)$, with $J(x)=\int_1^\infty\sin(xv)v^{-2}\,dv$ and $|x|<1$. Choose anchor coordinates proportional to $(e^{s/H},e^{-s/H},1,1)$ for a sufficiently small fixed $s>0$. The opposite clock biases yield a chordal reconstruction error of order $1/(H\log H)$. The frozen classical Riemann hypothesis identifies the first Li denominator as $\rho(1-\rho)=\gamma^2+1/4$. The tail estimate uses the explicit positive zero count. [Counting remainder, uniform inverse bound and an example attaining the truncation error order](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322504963)

## Rational normal transport and the accrued geometric diffusion clock {#ou-actual-normal-frame-diffusion}

`MODEL` Use the regular body band $[-L,L]\times S^{d-1}$ with $0<L<\pi/(4\sqrt2)$ and actual boundary dimension $d=2,3$. Its metric is $du^2+f(u)^2g_S$, where $f=(\sqrt2\cos(\sqrt2u)-1)/2$. Write $m=d-1$, $p(u)=f(u)^m$. In dimension three an oriented frame is an ambient $F\in SO(4)$ with $F e_0=N(u,v)$, so the other columns form an oriented tangent frame. The normal is $N=(\sin(\sqrt2u),\cos(\sqrt2u)v)$ and the covariance law of the exact normal rotor is $C(SP,SN)=SC(P,N)S^T$ under $S=\operatorname{diag}(-1,1,1,1)$.

Take $2n$ radial cell centers $u_j=-L+(j+1/2)h$, $h=L/n$. Approximate them by rational chord vertices of error $O(h^5)$ once per reflection pair, using the exact reflection of the chord slope for the opposite vertex. Use positive masses approximating $w_j=hp(u_j)$ and radial conductances approximating $c_{j+1/2}=p(u_j+h/2)/h$ by positive rationals within relative $O(h^4)$, identically under reflection. There are no radial edges beyond the reflecting cuts. In dimension three retain the angular unit sphere. Set $X_i(v)=e_i\times v$, $i=1,2,3$, and choose the six rotations by $\pm\delta$ about these axes, where $\delta=2\arctan t$, $t$ is rational positive and comparable to $h$. Each of these moves has rational coordinates and a positive rational rate approximating $1/(f(u_j)^2\delta^2)$ to relative $O(h^4)$. The radial rates are $c_{j+1/2}/w_j$ in the corresponding rows. The angular rotations preserve spherical Haar measure and have inverse partners. In dimension two the angular circle uses a single pair of rotations and the same radial weights with $m=1$. Alternatively it uses the finite rational azimuthal cycle with nominal spacing comparable to $h$.

Lift every move $x\to y$ by $F\mapsto C(N_y,N_x)F$. The inverse edge is its exact inverse and the rates are independent of the entering frame. Each rotation bijects the registered oriented tangent-frame fibers and preserves their uniform Haar measures. Together with the radial detailed balance, this gives an exact stationary reversible law, proportional to $w_j$ times spherical Haar times conditional frame Haar. From rational angular preparations all finite words have rational points and rational rotor matrices. An ordinary reflected orientation convention uses $(x,F)\mapsto(Rx,SFJ)$ with $J=\operatorname{diag}(1,-1,1,1)$, preserving determinant one and the prescribed normal column. The rotor equivariance makes this a symmetry of the lifted generator. The quotient process therefore has positive actual-reflected future cylinder pairings, equal to the squared present conditional norm. For a rational elapsed epoch $\Delta$ with $\Delta\,\sup_x(-G_{xx})\le1/2$, the self-adjoint stochastic transfer $I+\Delta G$ is nonnegative by the reversible energy estimate. Even powers are also nonnegative.

The normal rotor agrees with true metric transport along a smooth coordinate curve through second order. If $P=N(t+s)$, write $A=N'N^T-N(N')^T$. Taylor expansion for three bounded derivatives gives $B=PN^T-NP^T=sA+s^2 A'/2+O(s^3)$, $1+N\cdot P=2+O(s^2)$, $B^2=s^2 A^2+O(s^3)$. Thus $C(P,N)=I+sA+\frac{s^2}{2}(A'+A^2)+O(s^3),$
which is precisely the second-order expansion of the solution of $Q'=AQ$ giving actual parallel transport. Use the smooth radial gauge $W=C(N(0,v),N(u,v))F$. Its normal column is $(0,v)$ and radial edges leave $W$ unchanged exactly, since their normals move on one meridian great circle. The remaining variable lies in the compact smooth space $\{(v,W):W\in SO(4),We_0=(0,v)\}$. Let $H_i(u)$ be the horizontal lift of $X_i$ in this gauge. A pair of angular graph steps acts on a smooth test as the time $\pm\delta$ flow of $H_i(u)$ up to uniform error $O(\delta^3)$. The paired angular difference therefore tends uniformly to $f^{-2}\sum_i H_i(u)^2$. The identities $\sum_i X_i\otimes X_i=I-vv^T$ and $\sum_i\nabla^S_{X_i}X_i=0$ follow by expanding the cross products: the projected derivative of $e_i\times(e_i\times v)$ is $v_i e_i-v_i^2v$. Its sum is zero. Hence the base angular operator is $\Delta_S$. In dimension two the corresponding lifted angular field in the oriented frame angle $\psi$ is $\partial_\varphi-f'\partial_\psi$.

The centered radial flux difference gives $\partial_u^2+(p'/p)\partial_u+O(h^2)$ on smooth tests. For a Neumann test $q$ at the lower cut $b=-L$, the only inward difference is $[q(b+3h/2)-q(b+h/2)]/h^2=q''(b)+(13/24)h q'''(b)+O(h^2)$. Multiplication by $p(b+h)/p(b+h/2)=1+(h/2)(p'/p)(b)+O(h^2)$ and subtraction of the target value at $b+h/2$ leaves $(h/24)q'''(b)+O(h^2)$. The upper row follows by inward reflection. Relative $O(h^4)$ rate errors and $O(h^5)$ vertex errors preserve consistency. The limiting horizontal generator is

$$
\mathcal L_H=\partial_u^2+m(f'/f)\partial_u+f^{-2}\sum_i H_i(u)^2
$$

in the radial gauge, with Neumann tests at the radial cuts. Its base projection is the actual Laplace–Beltrami generator.

For path convergence embed the compact gauge carrier by $(\sin(\pi u/(2L)),v,W)$ and use its coordinate functions as smooth Neumann tests. Their drifts are bounded by consistency and their martingale bracket rates by bounded vertex degree, rates $O(h^{-2})$ and jumps $O(h)$. For bounded stopping times, an increment of length at most $\eta$ has second moment $O(\eta+\eta^2)$ after stopping. This gives tightness by the Aldous criterion, and vanishing jumps imply continuous limits. Uniform generator consistency passes the martingale identity to each smooth Neumann test. The reflected limit is the unique solution of the radial Skorokhod equation with drift $m f'/f$ and diffusion coefficient $\sqrt2$, together with the Stratonovich angular/frame equation driven by independent Brownian motions through the smooth fields $\sqrt2 H_i(u)/f(u)$. The radial and angular Brownian cross variations are zero. The smooth angular fields are tangent to the compact gauge carrier. Lipschitz radial drift and inward reflecting regulators give pathwise uniqueness by the squared-difference inequality, and the angular equation has smooth bounded coefficients on the compact carrier. To see that the Neumann martingale problem enforces the stated reflection, tests $\epsilon^2\chi((u+L)/\epsilon)$ with $\chi'(0)=0$, $\chi''(0)=1$ give zero boundary occupation in the limit. Approximating a radial test with inward derivative one at a cut by tapering this derivative to zero over width $\epsilon$ then yields a nondecreasing regulator supported on that cut. The martingale brackets follow from product tests and give the displayed Brownian covariance. This identifies the unique reflected continuous stochastic parallel transport. The graph invariant laws converge to the actual volume measure $p(u)du\,d\sigma$ with Haar frames, and time reversal and reflection symmetry pass to the stationary limits.

The graph now supplies a true accrued clock without assigning a new elapsed duration to each step. Use the exact normal edge duration $\tau_N(x,y)=-\log(N_x\cdot N_y)$ and count $C_n(t)=\sum_{s\le t}\tau_N(X_{s-},X_s)$ along the original auxiliary metric-time jump graph. Self-loops with zero duration may be omitted. Define $a_n(x)=\sum_y G_n(x,y)\tau_N(x,y)$. The compensated clock is a martingale with bracket rate $O(h^2)$ since the clocks are $O(h^2)$ and rates $O(h^{-2})$. Its supremum on bounded auxiliary intervals tends to zero in $L^2$. The local normal expansion $2\tau_N=\|N_y-N_x\|^2+O(h^4)$ gives $a(u)=\|dN\|_g^2=2+\frac{m(2f+1)^2}{2f^2}.$

Each interior radial move contributes $1+O(h)$ to $a_n$ and the paired angular moves contribute $m(2f+1)^2/(2f^2)+O(h)$. Thus $a_n=a+O(h)$ in interior rows and differs by a bounded amount in the two outer rows. For all starting laws, the expected auxiliary time in the outer two rows up to $T$ is $O(h(1+T))$. In fact the bounded radial test $b(u)=(L^2-u^2)/(2L)$ has inward derivative one at both cuts. Its single inward difference at either outer row is $h+O(h^2)$ and the inward rate is at least a positive constant times $h^{-2}$. The interior centered rows are bounded below. Hence $G_n b\ge c h^{-1}1_{\rm outer}-C$, and Dynkin's identity gives the occupation bound. It follows that $C_n$ converges jointly with the lifted paths to the strictly increasing continuous clock $C(t)=\int_0^t a(U_s)ds$ on every compact interval. The inverse monotone clocks converge locally and so do the reparametrized continuous limiting paths. Interpolating each finite edge along its actual inverse-Gauss arc with its prescribed duration changes the lifted state by at most $O(h)$.

The actual normal-time lifted generator is consequently $a(u)^{-1}\mathcal L_H$ and its base is $a^{-1}\Delta_g$. The stationary normal-time law has density proportional to $a(u)p(u)$ with the same Haar frame fibers. At the finite stage the stationary directed edge flux of the reversible auxiliary graph is $\mu_n(dx)G_n(x,dy)$; biasing it by $\tau_N(x,y)$ and starting at uniform age in the edge gives the stationary reversible elapsed-time suspension. Its edge-source law has density proportional to $a_n$ relative to $\mu_n$, and its age displacement tends uniformly to zero. The mass of the boundary rows is $O(h)$ and the interior densities converge to $a$. This proves the stated stationary normal-time limit. Since $a$ is even, the actual reflected quotient remains reversible and site-reflection-positive. Positivity at physical cuts of a finite locally absolutely continuous interpolant is subject to the full-position criterion above.

The local normalization is also necessary for isotropic small-jump laws timed by the same exact normal edge clock. With tangent displacements $\xi_e$ and positive weights $w_e$, the second-order tensor per expected elapsed time is $T=\sum_e w_e\xi_e\xi_e^T/(2\sum_e w_e\tau_e)$. The uniform normal expansion forces $\operatorname{Tr}((dN)^*dN\,T)\to1$ as the largest displacement tends to zero, because the higher-order errors are negligible relative to the positive quadratic denominator on the regular band. If $T=c I$ is isotropic, $c=1/a(u)$. Thus the exact scalar normal clock itself determines a width-dependent time scale. A constant global conversion cannot yield the isotropic metric diffusion coefficient on the entire varying-width body. The actual rotor path record and this derived clock give a common geometric domain for the spectral model below.

### Completing the actual normal-time base process at both tips {#ou-global-normal-time-base}

`MODEL / ARGUED` Does the base diffusion on regular bands extend to the entire actual arc body? The original accrued normal clock determines the answer: interior paths cannot reach a tip in finite time, and the continuous Feller limit started at a tip is constant. We first take the preceding fixed-band continuum limit, then exhaust the bands in that same actual normal clock.

Put $I=[-u_*,u_*]$, $u_*=\pi/(4\sqrt2)$, and normalize spherical measure $\sigma$ to one. The actual compact body is

$$
\begin{aligned}
q(u,v)&=\left(\frac{1+\sqrt2\sin(\sqrt2u)}2,f(u)v\right),\\
K&=q(I\times S^2),\qquad p_\pm=q(\pm u_*,v).
\end{aligned}
$$

The map $q$ collapses each endpoint sphere to its own point and is injective in the interior. Its compact-to-Hausdorff quotient therefore gives the cone-tip topology. Use the Euclidean distance of this embedding throughout. In dimension three $\Delta_g=\partial_u^2+2(f'/f)\partial_u+f^{-2}\Delta_S$ and the original clock is $a=2+(2f+1)^2/f^2$; cancelling its tip divergence with $D=af^2=6f^2+4f+1$ gives the interior operator $\mathcal L=D^{-1}[\partial_u(f^2\partial_u)+\Delta_S]$.

**Global statement.** There is a unique conservative continuous-path Feller Markov family $Q_x$ on $K$ solving the local interior martingale problem for $\mathcal L$; it is strong Markov. Both tips are inaccessible from the interior and absorbing as starting states. Uniqueness is within this class of continuous conservative Feller families, rather than arbitrary formal operator or $L^2$ extensions. For every $0\le T<\infty$, every sequence $0<\ell_n<u_*$ tending to $u_*$, and every sequence of probabilities $\eta_n$ supported on $q([-\ell_n,\ell_n]\times S^2)$ and converging weakly on $K$ to $\eta$, the original Neumann reflected-band path laws converge to $Q_\eta$ in $C([0,T],K)$ with the uniform metric induced by the displayed embedding. This includes cut-supported or angularly singular preparations and arbitrary initial mass approaching either tip.

The limiting stationary band law and all global invariant probabilities are, respectively,

$$
\begin{aligned}
\mu&=q_\#(Z^{-1}D\,du\,d\sigma),\qquad Z=\frac{\pi-1/2}{\sqrt2},\\
\rho&=c\mu+c_-\delta_{p_-}+c_+\delta_{p_+},\quad c,c_-,c_+\ge0,\quad c+c_-+c_+=1.
\end{aligned}
$$

Every such $\rho$ is reversible. The atomless-at-tips law $\mu$ is unique among invariant probabilities assigning zero mass to the tips. Actual spatial reflection $Rq(u,v)=q(-u,v)$ commutes with the semigroup, and $\rho$ is spatially reflection-invariant exactly when $c_-=c_+$. Ordinary stationary time reversal and time reversal composed with spatial reflection have the different observation-algebra scopes specified below.

**Construction and endpoints.** On $I$, $f\ge0$ has exactly two simple zeros, $f'(\pm u_*)=\mp1/\sqrt2$, and $1\le D\le7/2-\sqrt2$. Set $b=2ff'/D$, $s=\sqrt2f/\sqrt D$. With independent one- and three-dimensional Brownian motions $B,W$, solve

$$
\begin{aligned}
dU_t&=b(U_t)dt+s(U_t)dB_t,\\
dV_t&=\sqrt{2/D(U_t)}(I_3-V_tV_t^{\mathsf T})dW_t-2V_tD(U_t)^{-1}dt.
\end{aligned}
$$

The radial coefficients are smooth and zero at the endpoints. Indeed the trigonometric extension satisfies $D=6(f+1/3)^2+1/3>0$. Smoothly cutting off the angular coefficients outside a neighborhood of the unit sphere gives bounded Lipschitz coefficients for the whole system. Initial states have finite second moments, so global Lipschitz SDE existence, pathwise uniqueness and squared-supremum stability apply; see [Shalizi, Section 19.4, Theorem 259 and the following multidimensional version, pp. 151–153](https://www.stat.cmu.edu/~cshalizi/754/notes/lecture-19.pdf). Explicitly, successive Picard differences satisfy $A_{n+1}(t)\le C\int_0^t A_n(r)dr$ for their expected squared suprema; the factorial bound makes their square roots summable. The same estimate and Gronwall give uniqueness and continuous dependence. For $r=|V|^2$, Ito's formula gives noise $2\sqrt{2/D}(1-r)V\cdot dW$ and drift $2(r-1)(r-3)/D$; local uniqueness implies $r\equiv1$. The radial endpoints are constant solutions, so continuity and uniqueness keep $U$ in $I$. Zero cross brackets and spherical projection give the interior generator $\mathcal L$.

Project to $X=q(U,V)$. At an endpoint this is the same constant tip path regardless of the auxiliary $V$. Transitions are therefore constant on every collapsed fiber and descend to a Markov family on $K$. The auxiliary spherical variable supplies no observable tip direction or tangent frame.

For an interior start put $r_+=u_*-U$. The ratios $b/r_+$ and $s/r_+$ are bounded through that endpoint, so

$$
d\log r_+=\left(-\frac b{r_+}-\frac{s^2}{2r_+^2}\right)dt-\frac s{r_+}dB.
$$

Stop at $r_+=\epsilon$ or time $T$. The drift has absolute value at most $CT$ and the martingale bracket at most $CT$. The martingale maximal inequality bounds the probability of reaching $\epsilon$ by $CT/(|\log(\epsilon/r_+(0))|-CT)^2$ whenever $|\log(\epsilon/r_+(0))|>CT$. For fixed $T$ this condition holds for all sufficiently small $\epsilon$, and the bound tends to zero as $\epsilon\downarrow0$. The same calculation for $r_-=u_*+U$ gives the corresponding bound whenever $|\log(\epsilon/r_-(0))|>CT$. For fixed $T$ this condition likewise holds for all sufficiently small $\epsilon$, and the bound tends to zero, excluding finite-time access to either tip. Synchronous coupling with a constant endpoint solution also gives $\mathbb E\sup_{t\le T}|U_t\mp u_*|^2\le C_T|U_0\mp u_*|^2$. Since $|q(u,v)-p_\pm|\le C|u\mp u_*|$ uniformly in $v$, any interior starts approaching a tip converge on the entire path space to its constant path.

Interior inverse coordinates are continuous. SDE stability there, together with the angularly uniform tip estimate, proves weak continuity of $x\mapsto Q_x$ on each stated path space. Bounded coefficients and Lipschitz $q$ also give $\sup_x\mathbb E_x\sup_{s\le t}|X_s-x|^2\le C(t+t^2)$. Uniform continuity of every function in $C(K)$ then gives strong continuity of the semigroup. The paths are conservative and continuous, so this is a Feller family. For its usual right-continuous augmented natural filtration, approximate a stopping time from above by dyadic times. Continuity of paths and of $P_th$ passes the discrete Markov identity to the limit and proves the strong Markov property; see also [Shalizi, Theorem 194, pp. 105–106](https://www.stat.cmu.edu/~cshalizi/754/notes/lecture-14.pdf).

Any other continuous conservative completion has the same laws stopped inside each compact interior band, by local smooth SDE uniqueness. The stopped logarithmic estimate applies to its local martingale problem and excludes finite-time loss from the interior; exhaustion identifies its interior laws. Feller continuity then forces $P_th(p_\pm)=\lim_{x\to p_\pm}P_th(x)=h(p_\pm)$, deriving absorption. In one-dimensional terminology, radial scale density is $f^{-2}$ and speed density is $D$. At distance $r$ from either endpoint, $f^2\sim r^2/2$, $D\sim1$, and absolute scale diverges as $2/r$. The entrance-test integrand is endpoint-side speed mass times $f^{-2}$, asymptotic to $2/r$, whose integral also diverges. Thus these are natural boundaries of the open radial law. There is neither exit from the interior nor entrance from a tip; adjoining them to the compact body gives the absorbing Feller values just proved.

**Uniform reflected-band approximation.** The original band process solves the same equations with inward radial regulators $dK^- -dK^+$, increasing only at $U^\ell=-\ell,+\ell$, respectively. The interval reflection map exists uniquely, preserves continuous inputs and is Lipschitz in uniform norm: [Kruk–Lehoczky–Ramanan–Shreve, *An explicit formula for the Skorokhod map on [0,a]* (2007), Definition 1.2, Theorem 1.4 and Corollary 1.6, pp. 5–7](https://arxiv.org/pdf/0710.2977). Translate $[0,2\ell]$ to $[-\ell,\ell]$. The initial state lies in the interval, the driver is continuous and $b,s$ are Lipschitz. Picard iteration through this map and the preceding integral estimate give the unique reflected SDE. Neumann tests remove the regulators, identifying the original band law even at cut starts.

Couple the band and global solutions with identical $(u,v),B,W$. Write $\delta=u_*-\ell$, $Z_t=U_t^\ell-U_t$, $\psi(z)=(|z|-\delta)_+^2$. At the upper cut $Z\ge-\delta$, giving $-\psi'(Z)dK^+\le0$; at the lower cut $Z\le\delta$, giving $\psi'(Z)dK^-\le0$. The derivative $\psi'$ is continuous and absolutely continuous, so generalized Ito's formula has no local-time term; smooth convex approximation gives the same formula. Lipschitz coefficients and $|Z|^2\le2\psi(Z)+2\delta^2$ bound the drift by $C(\psi+\delta^2)$ and the martingale $M$ by $d\langle M\rangle\le C\psi(\psi+\delta^2)dt$. The martingale maximal and Young inequalities consequently give

$$
\begin{aligned}
\mathbb E\sup_{r\le t}\psi(Z_r)&\le\tfrac12\mathbb E\sup_{r\le t}\psi(Z_r)\\
&\quad+C_T\int_0^t\left(\mathbb E\sup_{r\le s}\psi(Z_r)+\delta^2\right)ds,\\
\mathbb E\sup_{t\le T}|U_t^\ell-U_t|^2&\le C_T\delta^2.
\end{aligned}
$$

The second inequality follows by absorbing the first term, Gronwall and $Z_0=0$. Joint Lipschitz stability of the angular equation on its compact carrier gives $\mathbb E\sup_{t\le T}|V_t^\ell-V_t|^2\le C_T\delta^2$. Lipschitz $q$ gives the same squared-path-distance bound on the actual body, with a constant independent of $\ell$ and every band initial state. This coupling first compares the band law from arbitrary $\eta_n$ with $Q_{\eta_n}$. For each bounded continuous path test $F$, the established path-law continuity gives $x\mapsto Q_xF\in C(K)$, so $Q_{\eta_n}\Rightarrow Q_\eta$. No angular lifts need converge: the tip estimate uniformly erases that coordinate. This proves the claimed path limit for all initial laws.

**Stationary laws and exhaustiveness.** The exact band density is $D\,du\,d\sigma/\int_{-\ell}^{\ell}D$. Continuous positive bounded $D$ and dominated convergence give the limit $\mu$, with no endpoint atoms. Expanding $D=3\cos^2x-\sqrt2\cos x+1/2$ with $x=\sqrt2u$ and integrating over $[-\pi/4,\pi/4]$ gives $Z=(\pi-1/2)/\sqrt2$. Apply the all-start path convergence with stationary band initial laws. Stationarity and symmetric two-time expectations pass to the limit against continuous tests, proving invariance and reversibility of $\mu$. Absorbing tip point masses and their convex mixtures with $\mu$ are also invariant and reversible.

Conversely the interior and the two tips exchange no mass. An invariant probability's interior restriction remains an invariant finite measure; if nonzero, normalize it to $\rho_0$. Write $\rho_U$ for its radial marginal and $\nu=D^{-1}\rho_U$. Stationarity on compactly supported radial tests gives $\int(f^2\phi')'d\nu=0$, or $(f^2\nu')'=0$ in distributions. Hence $f^2\nu'=C$, and integration gives $\nu=(A+CS(u))du$, $S'=f^{-2}$. Since $S$ tends to negative and positive infinity at the two endpoints, nonnegativity forces $C=0$. Normalization yields $\rho_U=Z^{-1}Ddu$.

For a spherical harmonic $Y$ with $-\Delta_SY=\lambda Y$, $\lambda>0$, and bounded compactly supported $g$, independence of the angular Brownian motion gives

$$
P_t(gY)(u,v)=Y(v)\,\mathbb E_u\left[g(U_t)\exp\left(-\lambda\int_0^tD(U_s)^{-1}ds\right)\right].
$$

Conditional on the radial path, the angular process is spherical Brownian motion with generator $\Delta_S$ on the displayed clock, so its harmonic eigen-equation proves this identity. Its absolute value is at most $\|g\|_\infty\|Y\|_\infty e^{-\lambda t/\max D}$. Integrate under $\rho_0$, use invariance and let $t\to\infty$ to eliminate every nonconstant harmonic moment. Spherical harmonic polynomials are dense in $C(S^2)$ and compactly supported radial tests exhaust the interior. Therefore $\rho_0=Z^{-1}Ddu\,d\sigma$, proving the complete invariant-probability classification. This identifies invariant laws without asserting global mixing or rates.

**Reflection and positivity.** The functions $f,D,s$ are even and $b$ odd. Replacing $(U,B)$ by $(-U,-B)$ while keeping $(V,W)$ preserves the equations and interchanges the band regulators. Thus $R$ commutes with the global semigroup and exchanges the two tips, giving the equal-tip-weight criterion. In a two-sided stationary version under any reversible invariant $\rho$, take a bounded future cylinder $F$ and put $G(x)=\mathbb E[F\mid X_0=x]$. Conditional independence of past and future given $X_0$ and time reversibility give the ordinary time-reflection pairing $\int|G|^2d\rho$. When $\rho$ is also $R$-invariant, time reflection composed with $R$ gives $\int\overline{G(Rx)}G(x)d\rho$. On the future algebra generated by $R$-invariant state observations, equivalently the future cylinder algebra of $K/R$, semigroup commutation makes $G\circ R=G$, so this is again the conditional squared norm. It cannot extend to the full position algebra: $F=u(X_0)$ is continuous even at the cone tips and has twisted pairing $-\int u^2d\mu<0$ under $\mu$.

This completes one constructed actual normal-time base process. The density and two-time separation arguments on fixed regular bands retain that scope: global tip starts have atoms and constant paths, so global all-start density or separation does not follow. The limits here are sequential: fixed-band continuum base diffusion, then band exhaustion in the same clock. They do not address a joint microscopic mesh/tip limit or tip frames. Finite $A_{70}$ native arcs, the smooth elliptic signed-$S^3$ registration obstruction and this degenerate clock have distinct generators and observation contracts. This base process selects neither physical preparation, RH energy coupling nor first/second orthogonal physical equivalence; frozen RH retains its original arithmetic role.

## RH energy on the actual reflected normal-time frame process {#ou-marked-normal-frame-rh}

`MODEL` Keep the accumulated normal-time horizontal diffusion on the preceding fixed regular band. Let $a(u)=\|dN\|_g^2$, $p=f^m$, and use the stationary frame law $\mu_e$ with base density proportional to $a p$ and conditional Haar frames. Its positive self-adjoint Hamiltonian is $H_0=-a^{-1}\mathcal L_H$. Let $\Pi$ denote conditional Haar averaging in the tangent-frame fibers. Horizontal transport maps the entering frame to the final frame by an isometry, with transition of the base independent of the entering frame. It preserves conditional Haar and gives $\Pi e^{-tH_0}=e^{-tH_0}\Pi$, which also holds directly in the exact rational rotor transitions. The physical reflected frame involution commutes with both operators.

Use the actual absolute Poisson ordinate law $p_\lambda$ from the full signed occurrence law and the imported RH theorem. Conditional on a persistent mark $\lambda$ and fixed gain $\kappa>0$, add a frame-Haar refresh at rate $\kappa\lambda$ per unit of the accumulated normal time, leaving the actual base path intact. The transition is exactly

$$
P_{\lambda,t}=e^{-tH_0}\big[e^{-\kappa\lambda t}I+(1-e^{-\kappa\lambda t})\Pi\big].
$$

The commutation and projection identities make this a strongly continuous symmetric Markov semigroup preserving $\mu_e$. Equivalently it follows actual stochastic parallel transport between independent Poisson frame-reset events. The direct integral over the mark law has nonnegative Hamiltonian $H_\lambda=H_0+\kappa\lambda(I-\Pi)$ and preserves the actual reflection quotient. Thus its stationary future quotient observations have site reflection pairings given by squared conditional norms.

A particular reflected geometric mode supplies an exact readout. Let $E_u$ be the unit meridian field and $h_f=f'/f$. On the frame observable $F_g(x,F)=\langle g(u)E_u(x),F e_j\rangle$, with $e_j$ a tangent column, the actual horizontal generator is evaluation of the rough connection Laplacian. In an orthonormal warped-product frame choose the spherical angular fields $E_i$ with vanishing spherical connection at the given point. Then $\nabla_{E_u}E_u=\nabla_{E_u}E_i=0$, $\nabla_{E_i}E_u=h_f E_i$ and the meridian part of $\nabla_{E_i}E_i$ is $-h_f E_u$. For $gE_u$, each angular second covariant derivative with the direction correction contributes $(h_f g'-h_f^2g)E_u$, and the radial one gives $g''E_u$. Therefore

$$
H_0 F_g
=\left\langle a^{-1}(-g''-m h_f g'+m h_f^2 g)E_u,F e_j\right\rangle.
$$

The equation and reflecting boundary data for a geometric eigenmode are

$$
-(p g')'+m p h_f^2 g=E a p g,\qquad g'(\pm L)=0 .
$$

The weighted minimization with unit mass $\int a p g^2=1$ has a minimizer by compact $H^1$ embedding, since the weights are smooth and bounded above and below on the band. Its Rayleigh value $E$ is positive, since zero form forces $g$ constant and $h_f g=0$, hence $g=0$. The lowest eigenfunction is positive and even: replacing by the absolute value preserves the form, ODE uniqueness excludes zeros of a nonnegative solution, and the Neumann initial-value uniqueness gives simplicity. Reflection of the radial coefficients then gives evenness. Choose $e_j$ flipped by the orientation convention $J$. The physical reflection sends $E_u$ to minus the reflected meridian field and also flips the carried column of $S F J$, giving an even observable. For a directly reflected individual vector instead, an odd eigenfunction gives the same evenness. Normalize $F_g$ to norm one using the conditional tangent-column Haar covariance $I/d$. Its fiber mean is zero and $H_0F_g=E F_g$.

For the positive Laplace observation $L_{\rm RH}(s)=\sum_\lambda p_\lambda e^{-s\lambda}$, the equilibrium amplitude of this mode is $e^{-Et}L_{\rm RH}(\kappa t)$. The reconstructed unitary amplitude is

$$
\left\langle F_g,e^{-itH}F_g\right\rangle
=e^{-iEt}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}.
$$

Removing the determined geometric phase and taking the real part gives the exact book's full signed zero cosine $\sum_\lambda p_\lambda\cos(\kappa\lambda t)$. The mode and its eigenvalue use actual body geometry, stochastic normal transport and the accumulated clock. The chosen spectral input is the full critical-line zero law. The additional refresh rule is a physical dynamical condition whose precise selection can be tested as follows.

For a fixed mark, let a bounded nonnegative even local intensity $r_\lambda(u)$ replace the uniform rate in normal elapsed time. On the fiber-mean-zero sector the new Hamiltonian is $H_0+r_\lambda$. For the normalized eigenmode let $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$. If $\nu$ is its positive spectral probability measure, then at every $t>0$ $M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.$

Equality at just one positive $t$ forces the spectral measure to be a point, by strict injectivity of the exponential on finite nonnegative energies. Hence $F_g$ is an eigenvector of $H_0+r_\lambda$, which implies $(r_\lambda-c)F_g=0$ for a constant $c$. Haar evaluation gives conditional $|F_g|^2$ mean proportional to $g^2/d$, strictly positive across the band, so the rate is spatially constant almost everywhere. The two mark-conditional tests $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$ and $M_\lambda(2t)=M_\lambda(t)^2$ at a single $t>0$ thus characterize precisely the intensity $r_\lambda=\kappa\lambda$. Conversely constant rate gives both tests. This one/two elapsed-time equality genuinely distinguishes rates per actual normal elapsed time. A constant rate per auxiliary metric Brownian time becomes proportional to $1/a(u)$ in normal time and fails the second test. More locally, for the original mode with $H_0F_g=EF_g$, define $d\eta=|F_g|^2d\mu_e$. Because $F_g$ is in the domain of the boundedly perturbed Hamiltonian, the spectral second moment is finite, and Taylor expansion by dominated convergence gives $M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2).$

Here the variance follows from $\|(H_0+r_\lambda)F_g\|^2-(\langle F_g,(H_0+r_\lambda)F_g\rangle)^2=\operatorname{Var}_\eta(r_\lambda)$. Equal initial slopes alone leave this variance unmeasured.

There is also a one/two application criterion for the isolated refresh operation itself. Suppose the covariant refresh on a compact frame rotation group is right convolution $R_\nu b=\int U_g b\,d\nu(g)$ by a probability. This is a contraction on Haar $L^2$. If $R_\nu^2=R_\nu$, a contractive projection in a Hilbert space is orthogonal: for range vector $y$ and kernel vector $z$, contractivity gives $\|y\|\le\|y+cz\|$ for every scalar $c$, forcing orthogonality. For a range vector $b$, $\int\|b-U_g b\|^2d\nu(g)=2(\|b\|^2-\operatorname{Re}\langle b,R_\nu b\rangle)=0$. Strong continuity gives invariance under every supported translation and the closed subgroup $G_\nu$ generated by the support. Conversely every $G_\nu$-invariant vector is in the range. Hence $R_\nu$ is projection by Haar averaging on $G_\nu$, and testing continuous functions at identity identifies the measures. If its support generates the entire compact frame group, the idempotent refresh is exactly full Haar. The argument applies to finite group carriers as well. Thus the full isolated one/two refresh equality and generating support, together with the mode's one/two normal-time test, are explicit conditions selecting the marked positive dynamics.

## A positive path Gram from the actual normal clock and the RH spectrum {#ou-normal-path-rh-gram}

`MODEL` Consider actual normal-clock routes $\gamma_i$ with a common registered start and end. Let $t_i\ge0$ be the sum of their acute normal edge log clocks and $T_i$ their actual tangent isometries obtained from the metric connection. Use common calibrated tangent frames of dimension $d$. The centered full signed Poisson occurrence law of width $b>0$ assigns each signed zero ordinate $\gamma$ probability $A/(b^2+\gamma^2)$, where $A=b/Z_b(0)$ and multiplicity is included. Let $\Gamma$ denote this signed mark, $\Lambda=|\Gamma|$, $C(s)=\mathbb E e^{i\Gamma s}=\mathbb E\cos(\Gamma s)$ and $L(s)=\mathbb E e^{-s\Lambda}$. For a common positive gain $\kappa$ define

$$
K_{ij}=C(\kappa(t_j-t_i))\,\frac{\operatorname{tr}(T_i^*T_j)}{d},
\qquad
K^E_{ij}=L(\kappa(t_i+t_j))\,\frac{\operatorname{tr}(T_i^*T_j)}{d}.
$$

Both are positive semidefinite. Their exact features in the complexified Hilbert–Schmidt matrix space with squared norm $\operatorname{tr}(M^*M)/d$ are $e^{i\kappa\Gamma t_i}T_i$ and $e^{-\kappa\Lambda t_i}T_i$, integrated against the corresponding full mark laws. For a uniformly prepared common unit tangent $V$, the inner products of the transported vectors, with the same sampled mark in both observations, yield these Grams because $\mathbb E VV^T=I/d$. Composition of a marked path multiplies the elapsed factors and ordered tangent matrices. The actual simultaneous reflection carries the input and output calibrations by the same ambient isometry and preserves each normal time, leaving both kernels invariant.

For the rational actual direct/folded right join with overlaps $24/25$, $23/41$, and $552/1025$, the clocks agree at $t=\log(1025/552)$. The relative tangent rotation has cosine $1559/1577$ and in dimension three the invariant trace reading is $1565/1577$. Hence the two real-time feature distance squares are determined by the Gram entry $K_{DF}=1565/1577$, giving $\|\Phi_D-\Phi_F\|^2=24/1577$. The Euclidean feature distance square is $L(2\kappa t)\,24/1577>0$. In the rotated plane the fixed unit probe separation is $6/\sqrt{1577}$. The scalar elapsed equivalence and path-dependent frame distinction therefore coexist in an explicitly positive spectral algebra.

`ARGUED` **Self-calibration with separately unknown gains.** The same geometric witness also compares effective route delays without prior knowledge of either fixed detector amplitude. More generally, fix registered tangent isometries $T_1,T_2$ with calibrated geometric factor $r=\operatorname{tr}(T_1^*T_2)/d$ satisfying $0<r\le1$. The route clocks $t_i>0$ are known; positive clock gains $\kappa_i$ and detector amplitudes $a_i$ are separately unknown, with no equality assumed. Put $s_i=\kappa_i t_i$. The absolute marks $\Lambda_1,\Lambda_2$ have the same nondegenerate probability marginal $\mu$ on finite positive real numbers, with arbitrary coupling; here $L(u)=\int e^{-u\lambda}d\mu(\lambda)$. Specify instrument outputs $Z_i=a_i e^{-s_i\Lambda_i}T_i$, with $\kappa_i,a_i,T_i$ fixed across records and no added noise or offset. Use the uncentered population second-moment reading

$$
\rho=\frac{\mathbb E\operatorname{tr}(Z_1^*Z_2)/d}
{\sqrt{\mathbb E\|Z_1\|_{\rm HS}^2\,\mathbb E\|Z_2\|_{\rm HS}^2}}
=r\,\frac{\mathbb E e^{-s_1\Lambda_1-s_2\Lambda_2}}
{\sqrt{L(2s_1)L(2s_2)}},
\qquad \|M\|_{\rm HS}^2=\operatorname{tr}(M^*M)/d .
$$

Then exactly

$$
0<\rho\le r,\qquad
\rho=r\quad\Longleftrightarrow\quad
s_1=s_2\ \text{and}\ \Lambda_1=\Lambda_2\ \text{almost surely}.
$$

To prove this, the two positive exponential variables have finite nonzero second moments, so normalization cancels $a_1,a_2$ and Cauchy–Schwarz gives the bound. Equality holds exactly when $e^{-s_1\Lambda_1}=c e^{-s_2\Lambda_2}$ almost surely for some $c>0$. Taking logarithms gives $s_1\Lambda_1=s_2\Lambda_2-\log c$. Let $Q(p)$ be the common marginal quantile for $0<p<1$. Positive affine transformations preserve quantiles, so $s_1Q(p)=s_2Q(p)-\log c$ for every $p$. A nondegenerate finite mark has two different finite quantiles; subtracting yields $s_1=s_2$, then $c=1$ and $\Lambda_1=\Lambda_2$ almost surely. Substitution proves the converse. No first or second moment of the marks is required.

For the rational direct/folded witness, insert $r=1565/1577$ and the common $t=\log(1025/552)>0$. Saturation at this one population reading certifies both $\kappa_D=\kappa_F$ and persistence of the absolute mark across routes. In general it certifies $\kappa_1t_1=\kappa_2t_2$, or relative gain $\kappa_1/\kappa_2=t_2/t_1$; the saturation value alone determines neither the common absolute gain nor the detector amplitudes. The witness transports remain different at saturation because $r<1$. This supplements [the equal scalar clock example in G.2](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) with a normalized cross second moment of positive exponential outputs.

The common nondegenerate marginal is essential to the equivalence. If both marks are the same constant $\lambda_0>0$, then $\rho=r$ for any positive $s_1,s_2$. Allowing different marginals also permits saturation with $s_1\ne s_2$ by setting $\Lambda_2=(s_1/s_2)\Lambda_1$. At $r=0$ the reading is always zero, hence its exclusion. The saturation criterion uses exact population readings. The critical-line input is [the imported RH](lean:D5/S3/Zeros/GRH.riemannHypothesis): it makes the frequencies of the book's full zero occurrence law real; zero counting supplies normalization and nondegeneracy. The equivalence itself applies to any $\mu$ as above. Positive exponential response, fixed detector amplitudes, common marginals and registered transport are separate instrument assumptions, which RH does not imply; the test does not identify zero signs.

`ARGUED` **Sharp ceiling and near-saturation stability.** Retain exactly the preceding population model, with fixed positive gains and amplitudes, registered isometries and arbitrary coupling of the common nondegenerate absolute-mark marginal. For fixed $s_1,s_2>0$ put $K=\sqrt{L(2s_1)L(2s_2)}>0$ and $C=L(s_1+s_2)/K$. Then

$$
1-\frac{\rho}{r}
=(1-C)+\frac{L(s_1+s_2)-\mathbb E e^{-s_1\Lambda_1-s_2\Lambda_2}}{K},
\qquad
\max_{\text{couplings of }\mu}\frac{\rho}{r}=C\le1.
$$

Both summands are nonnegative. Log-convexity of $L$ gives the first. The second is the [unequal-delay directed gap](#ou-rh-mark-persistence-stability), with the following quantitative proof. Write $F(u)=\mathbb P(\Lambda_i\le u)$ and $H(u,v)=\mathbb P(\Lambda_1\le u,\Lambda_2\le v)$. The identity $e^{-sx}=\int_x^\infty s e^{-su}du$ and Tonelli give

$$
L(s_1+s_2)-\mathbb E e^{-s_1\Lambda_1-s_2\Lambda_2}
=\int_0^\infty\!\int_0^\infty
s_1s_2e^{-s_1u-s_2v}\big[\min(F(u),F(v))-H(u,v)\big]du\,dv.
$$

The bracket is nonnegative since $H(u,v)\le\min(F(u),F(v))$. For every finite $M>0$, integrating the bracket without its weight over $[0,M]^2$ gives half the expected square of the clipped mark difference. Indeed, put $A_i=(M-\Lambda_i)_+=\int_0^M\mathbf1_{\{\Lambda_i\le u\}}du$. The integral is $\mathbb E A_1^2-\mathbb E A_1A_2=\tfrac12\mathbb E(A_1-A_2)^2$ by equal marginals. Since $A_i=M-\min(\Lambda_i,M)$, it follows that

$$
C-\frac{\rho}{r}
\ge\frac{s_1s_2e^{-(s_1+s_2)M}}{2K}
\mathbb E\big[(\min(\Lambda_1,M)-\min(\Lambda_2,M))^2\big].
$$

A common mark attains $C$. Conversely, equality $\rho/r=C$ makes the clipped marks equal almost surely for every positive integer $M$. Intersecting these countably many full-probability events and using finiteness of both marks gives $\Lambda_1=\Lambda_2$ almost surely. Thus this ceiling has exactly the persistent couplings as its equality case.

For uniform control assume $0<a\le s_i\le b<\infty$. Let $h=\log L$ and $d\mu_u(\lambda)=e^{-u\lambda}d\mu(\lambda)/L(u)$. Exponential domination on every compact positive $u$-interval justifies differentiation without raw mark moments and gives $h''(u)=\operatorname{Var}_{\mu_u}(\Lambda)$. This variance is continuous and strictly positive because $\mu_u$ and the nondegenerate $\mu$ have the same null sets. Hence $m=\min_{u\in[2a,2b]}h''(u)>0$. Applying the midpoint convexity inequality to $h(u)-mu^2/2$ yields $C\le\exp\!\left[-\frac m2(s_1-s_2)^2\right].$

With $\delta=1-\rho/r\in[0,1)$, the two nonnegative deficit terms therefore imply

$$
|s_1-s_2|\le\sqrt{\frac{-2\log(1-\delta)}m},
\qquad
\mathbb E\big[(\min(\Lambda_1,M)-\min(\Lambda_2,M))^2\big]
\le\frac{2e^{2bM}}{a^2}\,\delta.
$$

The second bound uses $C-\rho/r\le\delta$, $K\le1$ and $s_1s_2\ge a^2$. For equal registered route clocks $t>0$, dividing the first bound by $t$ bounds $|\kappa_1-\kappa_2|$. At $s_1=s_2=c$, the coupling term is $G(c)/L(2c)$ from [the calibrated equal-clock stability result](#ou-rh-mark-persistence-stability). The present estimate also allows unknown unequal gains and separates their ceiling loss from the coupling loss. These are population inequalities under the preceding instrument hypotheses and require no tail moments. A finite-sample conclusion would require a distinct sampling model.

Two different mechanisms can give the same positive deficit. Fix $c>0$. Persistent marks at $s_1=c+d$, $s_2=c-d$ have reading $C(d)<1$ for $0<d<c$, with $C(d)\to1$ as $d\downarrow0$ by continuity and strict log-convexity. At matched delays $c$, a mixture with weight $\theta\in[0,1]$ on the diagonal coupling and weight $1-\theta$ on independent marks has reading $\rho/r=\theta+(1-\theta)L(c)^2/L(2c)$. Nondegeneracy gives $L(c)^2/L(2c)<1$, so every sufficiently small $d>0$ admits a mixture with exactly the same reading $C(d)$. The detector amplitudes cancel in both realizations.

The compact delay range matters. As $s_1=s_2\downarrow0$, bounded convergence gives $\rho/r\to1$ for every fixed coupling, including independent marks with positive clipped mismatch. For the full absolute RH law, the smallest ordinate $\lambda_0$ has mass $p_0>0$, and bounded convergence gives $e^{\lambda_0u}L(u)\to p_0$ as $u\to\infty$. Persistent marks with $s_2=ks_1$ for fixed $k>0$, $k\ne1$, then satisfy $\rho/r\to1$ as $s_1\to\infty$ despite $|s_1-s_2|\to\infty$.

`ARGUED` **One reference shift per route distinguishes the mechanisms.** Retain the preceding population model and additionally assume that $L$ is known and an additive delay $d>0$, independently calibrated in effective units, can be applied to each route, keeping its detector amplitude, mark marginal and geometry fixed. Each shifted trial multiplies the original response by $e^{-d\Lambda_i}$ using that trial's retained mark. Individual samples need not be shared across experimental settings, but the preparation must be reproducible. A commanded route-time shift under unknown gain requires a different calibration. The three baseline readings are the two squared norms and their cross moment, and two added scalar squared norms give

$$
Q_i(d)=\mathbb E\|e^{-d\Lambda_i}Z_i\|_{\rm HS}^2=a_i^2L(2s_i+2d),\qquad
\frac{Q_i(d)}{Q_i(0)}=R_d(s_i),\qquad
R_d(s)=\frac{L(2s+2d)}{L(2s)}.
$$

By the continuous strictly positive second derivative of $h=\log L$ established above, for every $s>0$ we have

$$
\frac{d}{ds}\log R_d(s)
=2\int_{2s}^{2s+2d}h''(u)du>0.
$$

Thus each ratio uniquely determines $s_i$ within its range, recovering $\kappa_i=s_i/t_i$ and $a_i=\sqrt{Q_i(0)/L(2s_i)}$. The sharp ceiling then gives the exact persistence test

$$
\frac{\rho}{r}=C(s_1,s_2)
=\frac{L(s_1+s_2)}{\sqrt{L(2s_1)L(2s_2)}}
\quad\Longleftrightarrow\quad
\Lambda_1=\Lambda_2\ \text{almost surely},
$$

whether or not $s_1=s_2$. If $0<a\le s,\widehat s\le b<\infty$, put $m_d=\min_{u\in[2a,2b+2d]}h''(u)>0$. The derivative above is at least $4dm_d$, so $|\log R_d(\widehat s)-\log R_d(s)|\le\eta$ implies $|\widehat s-s|\le\eta/(4dm_d)$.

Two added readings are minimal within this experiment family. Fix $c>0$. Nondegeneracy gives $J=L(c)^2/L(2c)\in(0,1)$. Model A uses persistent marks with $s_1=c$ and $s_2=c+e$. For sufficiently small $e>0$, continuity and strict log-convexity give $J<C(c,c+e)<1$. Model B has both delays equal to $c$ and mixes the diagonal coupling with independent marks, with diagonal weight $\theta=(C(c,c+e)-J)/(1-J)\in(0,1)$. Its normalized reading is also $C(c,c+e)$. The positive independent component and nondegenerate marginal make its marks nonpersistent. For any common positive baseline squared norms $q_i$, choose $a_i=\sqrt{q_i/L(2s_i)}$ in each model. Both squared norms and the baseline cross moment $rC(c,c+e)\sqrt{q_1q_2}$ then agree. Route 1 also gives the same $Q_1(x)=q_1L(2c+2x)/L(2c)$ in both models for every added effective delay $x>0$, so even arbitrarily many extra norm readings on that route cannot suffice. Swapping route labels gives the route 2 obstruction. Since the $q_i$ are arbitrary and $C$ is symmetric, the same obstruction holds when the route for the sole added measurement is chosen after the baseline readings. The minimum counts population marginal squared norms in this experiment family.

`ARGUED` **A fixed commanded duration multiplier for the full RH marginal.** For the known full absolute Poisson ordinate law, one fixed integer multiplier replaces the independently calibrated additive effective delay. Retain the preceding positive-response population model and assume that a command multiplies route duration by $k$ while preserving the unknown gain, detector amplitude, registered geometry and full mark marginal. Each retimed trial retains its own single mark throughout and has response $Z_i^{(k)}=a_i e^{-ks_i\Lambda_i}T_i$. Each setting uses the same repeatable preparation and can draw its own samples. There is an integer $k>1$ depending only on this known marginal, independently of either unknown $s_i>0$, such that

$$
R_k^{\rm mult}(s)=\frac{L(2ks)}{L(2s)}
\quad\text{is continuous and strictly decreasing on }(0,\infty)\text{ onto }(0,1),
\qquad
\frac{\mathbb E\|Z_i^{(k)}\|_{\rm HS}^2}
{\mathbb E\|Z_i\|_{\rm HS}^2}=R_k^{\rm mult}(s_i).
$$

Here is an existence criterion for such a $k$. The frozen [RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies real ordinates. Count every signed ordinate $\gamma$ with its analytic multiplicity, using the fixed width $b>0$ and normalization $A=b/Z_b(0)$ of this section, so each occurrence has weight $A/(b^2+\gamma^2)$ and $\Lambda=|\gamma|\ge\lambda_0>0$. Here $\lambda_0$ is the smallest absolute ordinate used above. Write $N(x)=\#\{\gamma\mid0<|\gamma|\le x\}$. Riemann–von Mangoldt gives $N(x)\lesssim x\log(2+x)$ and $N(2R)-N(R)\sim R\log R/\pi$. For the tilted law $d\mu_t(\lambda)=e^{-t\lambda}d\mu(\lambda)/L(t)$ put $m(t)=\mathbb E_t\Lambda$ and $f(t)=tm(t)$. Exponential domination at positive $t$ justifies differentiation, giving $m'(t)=-\operatorname{Var}_t\Lambda$ and $f'(t)=m(t)-t\operatorname{Var}_t\Lambda.$

A sufficiently large dyadic shell $R<|\gamma|\le2R$ has asymptotically $R\log R/\pi$ occurrences, each contributing $A|\gamma|/(b^2+\gamma^2)\gtrsim1/R$ to the untilted weighted first moment. Its total contribution is therefore $\gtrsim\log R$. For $2R\le1/t$ the exponential factor is at least $e^{-1}$. Summing these disjoint dyadic shells gives $\gtrsim\log^2(1/t)$, and division by $L(t)\le1$ preserves this lower bound. For the second moment, $\gamma^2/(b^2+\gamma^2)\le1$ and $L(t)\to1$. Stieltjes partial summation therefore gives, as $t\downarrow0$,

$$
\mathbb E_t\Lambda\gtrsim\log^2(1/t),
\qquad
t\mathbb E_t\Lambda^2
\lesssim t\sum_\gamma e^{-t|\gamma|}
=t^2\int_0^\infty e^{-tx}N(x)dx
=O(\log(1/t)).
$$

Consequently $f'(t)>0$ on some $(0,B]$ with $0<B<1$. Also $0\le t\Lambda e^{-t\Lambda}\le1/e$ tends pointwise to zero, so bounded convergence and $L(t)\to1$ give $f(t)\to0$. Choose $0<\epsilon<B$ with $f(\epsilon)<\lambda_0B$, then an integer $k>\max(1,m(\epsilon)/\lambda_0)$. If $0<t\le\epsilon$ and $kt\le B$, local strict increase gives $f(kt)>f(t)$. If $0<t\le\epsilon$ and $kt>B$, then $f(kt)\ge\lambda_0kt>\lambda_0B>f(\epsilon)\ge f(t)$. If $t\ge\epsilon$, then $m(t)\le m(\epsilon)<k\lambda_0$, so again $f(kt)\ge k\lambda_0t>tm(t)=f(t)$. Thus $f(kt)>f(t)$ for every $t>0$. Hence

$$
\frac{d}{ds}\log R_k^{\rm mult}(s)
=\frac{f(2s)-f(2ks)}s<0,
\qquad
R_k^{\rm mult}(s)
=\mathbb E_{2s}e^{-2(k-1)s\Lambda}
\le e^{-2(k-1)s\lambda_0}.
$$

Dominated convergence gives $R_k^{\rm mult}(s)\to1$ as $s\downarrow0$, and the upper bound makes the ratio tend to zero as $s\to\infty$. This proves strict decrease and the stated range. The two route-local ratios each cancel the fixed amplitude, so inversion on $(0,1)$ recovers $s_i$ and then $\kappa_i$ and $a_i$ as above. With the baseline cross moment, the preceding sharp ceiling still gives $\rho/r=C(s_1,s_2)$ if and only if $\Lambda_1=\Lambda_2$ almost surely. The preceding one-route lower bound also remains valid by taking the controlled route delay to be $c$ in both alternatives, since every commanded factor $\ell>1$ gives the same mean $q_1L(2\ell c)/L(2c)$ on that route. The route swap and choice after baseline readings still apply, so two additional population mean squared norms are minimal in this experiment family. The instrument assumption is that the command sends $s_i$ exactly to $ks_i$ with the same registered model. The choice of $k$ is existential and all readings and inverses here are at exact population level.

These kernels also connect directly to the prime smoothing in the book. Let $P_v(s)$ be the Gaussian-variance-$v$ smoothing of the two-sided prime-power weights at $\pm\log n$, and subtract its pole and gamma contributions under the convention in the composable smoothing windows, obtaining the residual $R_v(s)=-\sum_\gamma e^{-v\gamma^2/2}\cos(s\gamma)$. By the imported RH the frequencies are real. Since $(b^2+\gamma^2)^{-1}=\frac12\int_0^\infty e^{-v(b^2+\gamma^2)/2}dv$, absolute summability of the Poisson law permits integration of this combined residual and gives

$$
C(s)=-\frac{A}{2}\int_0^\infty e^{-b^2 v/2}R_v(s)\,dv .
$$

Set $s=\kappa(t_j-t_i)$ in the path Gram. This is an exact link to the same prime-power heat smoothing after the stated background removal, with the geometric transport factor unchanged. The integral is applied to the combined residual, whose absolute control follows from the zero sum and the Poisson normalization.

Both path Grams have exactly the same nullspace. For a coefficient vector $z$, group coincident elapsed times into distinct values $s$, and put $M_s=\sum_{i:t_i=s}z_i T_i$. If the real-time feature combination has squared norm zero, every positive-weight actual zero occurrence obeys $\sum_s e^{i\kappa\gamma s}M_s=0$. For different times, apply the fixed-number Landau formula at $x=\exp(\kappa|s-r|)>1$. By critical-line RH, $\sum_{0<\gamma\le Q}e^{i\kappa\gamma(s-r)}=O_x(Q)$. The positive occurrence count is asymptotic to $Q\log Q/(2\pi)$. Expanding the squared norm and averaging over these occurrences, each distinct-time cross term tends to zero, whereas the diagonal terms give $\sum_s\|M_s\|^2$. Thus every $M_s=0$. For the Euclidean feature combination, divide the equation $\sum_s e^{-\kappa\lambda s}M_s=0$ by its least-time factor and let the unbounded actual ordinate tend to infinity. This forces the least-time coefficient to vanish, and induction gives all $M_s=0$. The converse for each Gram is immediate. Their ranks are consequently the sums, over distinct clock groups, of the complex dimensions of the spans of their transport matrices. In particular the full cosine satisfies $|C(\ell)|<1$ at every nonzero real lag, since equality would force all signed phases to coincide, contradicting the fixed-number Landau mean.

A finite occurrence-height certificate uses $N_+(Q)$ and any upper bound $D_Q$ for the largest modulus of a distinct-time phase sum divided by $N_+(Q)$, for example from [the sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). If there are $j$ distinct clocks, the unweighted positive-ordinate Gram has diagonal one and off-diagonal modulus at most $D_Q$. Using the off-diagonal row-sum estimate gives

$$
z^*Kz\ \ge\ \frac{A N_+(Q)}{b^2+Q^2}\,[1-(j-1)D_Q]\sum_s\|M_s\|_{\rm HS}^2
$$

when the bracket is positive, where the Hilbert–Schmidt norms use the divided-by-$d$ squares. The inequality retains only the positive signed occurrences up to $Q$. The fixed-number estimates ensure that for every fixed distinct-time set some finite $Q$ makes the bracket positive. A separately verified least nonzero singular value of the transport-column map in each group gives the corresponding coefficient-space bound. This keeps timing separation and frame-calibration conditioning quantitative.

If the full signed zero law is truncated and renormalized, with omitted probability $\epsilon_Q$, every entry of either Gram changes by at most $2\epsilon_Q$, because the integrands have modulus at most one. Both truncated matrices remain positive semidefinite as finite feature sums. The weighted tail is $O(\log Q/Q)$ for fixed Poisson width by zero counting and partial summation. For the equal-clock direct/folded real-time example the spectral factor is exactly one on every retained zero, so normalized spectral truncation makes no change to the value $1565/1577$. The route-to-preparation map, shared calibration, and carried mark specify which of these spectral and geometric comparisons is measured.

There is a sharp leading uniform real-time separation coefficient in the original occurrence law. For $j\ge2$ distinct effective times $b_i=\kappa t_i$ of span at most a fixed $B$, let $\delta=\min_{i\ne k}|b_i-b_k|\downarrow0$, and keep $j,B$ fixed. Define $\beta(u)=(\sin(u/2)/(u/2))^2$ and $\tau(x)=(1-|x|)_+$. Then $\beta(u)=\int_{-1}^1\tau(x)e^{iux}dx$ and $0\le\beta\le1$, $u^2\beta(u)\le4$. For the unnormalized smooth zero sum $Q_H(\nu)=\sum_\gamma\beta(\gamma/H)\cos(\nu\gamma)$, the original Poisson feature Gram on distinct times obeys the positive-form inequality

$$
[C(b_i-b_k)]\succeq\frac{A}{b^2+4H^2}[Q_H(b_i-b_k)].
$$

Indeed each occurrence has weight at least $A\beta(\gamma/H)/(b^2+4H^2)$ by the displayed scalar bound. This also applies to Hilbert-valued grouped coefficients.

The even explicit formula gives an exact local prime dictionary. For $H>1/\log2$ and $\nu>1/H$ take the test $h(t)=\beta(t/H)\cos(\nu t)$. With Fourier transform $\hat h(v)=\int h(t)e^{-ivt}dt$ one has $\hat h(v)=\pi H[\tau(H(v-\nu))+\tau(H(v+\nu))]$. The test is entire and quadratically decreasing on each fixed horizontal strip, and $\hat h(0)=0$. Inserting the integral representation of the real digamma term in the explicit formula, the constant part vanishes. Its oscillatory part is $-(2\pi)^{-1}\int_0^\infty e^{-u/4}\hat h(u/2)/(1-e^{-u})\,du$. The absolute interchange is controlled by $\int |h(t)|(1+\log(2+|t|))dt<\infty$, using $1-\cos(ut/2)\le\min(2,u^2t^2/8)$ near $u=0$. Substitution in the remaining integral yields the exact formula

$$
Q_H(\nu)=2\beta(i/(2H))\cosh(\nu/2)
-\int_{-1}^1\tau(v)\frac{e^{-(\nu+v/H)/2}}{1-e^{-2(\nu+v/H)}}\,dv
-H\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\tau(H(\log n-\nu)).
$$

On the diagonal the prime term vanishes for the indicated $H$. Stirling's formula gives the archimedean weight $\operatorname{Re}\psi(1/4+it/2)-\log\pi=\log(|t|/(2\pi))+O(t^{-2})$ at infinity, with integrable difference near zero as well. Using $\int\beta=2\pi$ in the scaled logarithmic integral gives $Q_H(0)=H\log H+O(H)$. Choose $H=(1+\eta)/\delta$ with $\eta=(\log(1/\delta))^{-1/2}$. Every off-diagonal positive lag has $\nu-1/H\ge\eta/H$, so the pole contribution is bounded on the fixed horizon, the digamma integral is $O_B(H/\eta)$, and the prime sum is $O_B(H)$ because only $n\le e^{B+1}$ contribute. The off-diagonal operator norm is $o(H\log H)$ at fixed $j,B$. Hence

$$
\lambda_{\min}[C(b_i-b_k)]\ge (A/4-o(1))\,\delta\log(1/\delta).
$$

The coefficient $A/4$ is sharp as a constant valid for every fixed finite $j$. Take equally spaced effective times and the book's cusp $C(t)=1-(A/2)|t|\log(1/|t|)+o(|t|\log(1/|t|))$. For $u_0=u_j=0$, $u_k=(-1)^k$ for $1\le k<j$, let $z_k=u_k-u_{k-1}$. This vector sums to zero, has squared norm $4j-6$, and $-\sum_{k,l}\bar z_k|k-l|z_l=2(j-1)$ by summing the cuts between successive indices. Its Rayleigh leading coefficient is $A(j-1)/(4j-6)$, tending to $A/4$ as $j$ increases. Such equally spaced positive clock differences can be realized by repeating a shrinking rational acute normal arc and its reverse at a fixed ordinary waist point. Each backtrack has identity coherent transport and exact rational-overlap total delay, so the same sharpness example exists on the actual path carrier. The bound concerns grouped transport norm, with a separate finite singular-value factor for coefficient-space conditioning as above.

For a fixed nonzero lag $\nu$, as $H$ grows the last sum contains exactly its prime-power resonance if $e^\nu$ is a prime power, and otherwise vanishes once the window isolates the lag. For actual rational normal clocks $e^{\nu}=X^{p/q}$ with reduced positive rational $X>1$ and reduced rational gain $p/q>0$. This is a prime-power integer exactly when $X$ is an integer power of a single prime whose exponent is divisible by $q$. This follows by integer prime valuations after raising to power $q$. Thus the exact multiplicative clocks carry an arithmetic resonance dictionary for the smooth observed Gram. This is the same full RH occurrence law on the specified path features.

### A coherent reference with an uncertain relative clock {#ou-coherent-rank-unknown-relative-clock}

`MODEL / ARGUED / CERT` The [direct and folded boundary routes](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport) give the analyzer scores $0$ and $\sin J$, respectively. Use the four positive ordinates within $10^{-6}$ of $14.134725,21.022040,25.010858,30.424876$ from the [zero enclosures](appendix-a-transfer-spectrum.md), on the critical line by [@thm-ou-ch03-imported-rh]. Put $a_i=\gamma_i/64$ with cyclic indices. Each stage has a uniform marginal distribution on $\{\pm a_i\}$. For the eight signed lines $D_i=a_{i+1}-a_i$, $S_i=a_{i+1}+a_i$, choose one ordered cell from $(-a_i,a_{i+1})$, $(a_i,a_{i+1})$, respectively, or its transpose. Put mass $1/16$ on each chosen cell and its simultaneous sign reversal. As an additional preparation rule, an analyzer score below $1/400000$ selects all forward cells, while a score above it reverses $D_1,S_2,S_3,S_4$. The bounds on $J$ for these boundary routes put the direct and folded returns on opposite sides of this threshold.

For a probability law $P$ let $U_P(\sigma,h)=\sum_{x+y=\sigma}P(x,y)e^{ih(y-x)/2}$. Both preparations have the same labelled powers $|U_P(\sigma,h)|^2$ at $0$ and $0<h\le0.01$. In $L^2(P)$ take the constants as the memory line. Each normalized stage indicator projects squared norm $1/8$ onto this line, yet the Gram ranks of the centered indicators are $11$ and $13$. Among all simultaneously sign-symmetric laws with these exact powers and uniform marginals there are eighteen feasible preparations. In the bipartite graph of the two labelled stages, each connected component contributes one relation between the indicator families. With sixteen vertices and $c$ components, removing the constant leaves rank $15-c$. Ten preparations have rank 11 and eight have rank 13.

Mix each coefficient coherently at equal gain with the reference $i e^{i\sigma\tau}U_Q(\sigma,h)$, using conjugate quadrature on the opposite line. Allow each explanation of the report to fit its own relative clock $|\tau|\le2$. Give $Q$ the signed-line masses $(0.56503,0.68893,1.31107,0.68893,0.74604,0,0,0)/8$ in the order $(D_1,\ldots,D_4,S_1,\ldots,S_4)$, equal masses on the opposite lines and equal splits between transposes. The mixed powers on the listed lines are $|(U_P+i e^{i\sigma\tau}U_Q)/2|^2$. For the specified pair $S_1$ has the same preparation phase, so its reading constrains the difference between the fitted clocks. For this rational reference and every $0<h\le0.01$, errors below $0.000448h$ in maximum absolute mixed power suffice to identify the rank. Optimizing over all simultaneously sign-symmetric references with the specified support and uniform marginals, the limiting optimal error radius divided by $h$ lies in $(0.000449099,0.000449102)$ and is attained in the limit by a reference supported on the four difference lines and $S_1$ alone, with both signs. Its optimal masses depend on the four realized ordinates. These bounds concern coherent addition of population coefficients with stable gain and quadrature and exact original powers. [Clock minimization, rank enumeration and rational interval bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7309232036)

## Persistent zero marks selected by the actual scalar route equality {#ou-normal-mark-persistence}

`ARGUED` Use an actual normal-clock additive two-leg join with positive times $t_1,t_2$. There is an ordinary rational chart witness with exactly equal leg times. At $A,B$ choose direction $i$ and angular spinor coordinates

$$
(x_A,y_A)=(20013224,10642257)/22666865,\quad
(x_B,y_B)=(3904,2697)/4745.
$$

At $C$ take $(x_C,y_C)=(231,160)/281$ and direction $(287,24,24)/289$. Let $a=4745/4777$, $s=552/4777$, so $a^2+s^2=1$. The cleared normals $n_X=(-h_X,M_X v_X)$ have squared norm two. Exact rational arithmetic gives $N_A\cdot N_B=N_B\cdot N_C=a$ and $N_A\cdot N_C=a^2$. The difference $n_C-a n_B=(0,0,s,s)$ is pure angular at $B$, and the other leg is meridional. All three endpoint $|h_X|<1/2$, so normalizing positive chord combinations on the acute great-circle arcs keeps their first unit-normal coordinate below $1/2$ in absolute value, within the regular belt. The inverse-Gauss routes are actual body paths meeting in a metric right angle. Their two exact leg times are $t=\log(4777/4745)$ and the direct time is $2t$.

Use the actual full absolute zero-ordinate Poisson law $\mu$ for the marginal of each of two leg preparations $\Lambda_1,\Lambda_2$ and the direct preparation $\Lambda$. Allow any coupling of the two leg marks. Fix $\kappa>0$, put $b=\kappa t_1$, $c=\kappa t_2$ and write $L(d)=\mathbb E e^{-d\Lambda}$. The positive direct amplitude is $L(b+c)$, while the folded amplitude is $\mathbb E e^{-b\Lambda_1-c\Lambda_2}$. Let $w=b/(b+c)$ and $h(z)=e^{-(b+c)z}$. The unchanged marginal laws give their difference exactly as

$$
D=L(b+c)-\mathbb E e^{-b\Lambda_1-c\Lambda_2}
=\mathbb E[w h(\Lambda_1)+(1-w)h(\Lambda_2)-h(w\Lambda_1+(1-w)\Lambda_2)].
$$

Strict convexity gives $D\ge0$, with equality exactly when $\Lambda_1=\Lambda_2$ almost surely. On the equal-leg witness this also reads $D=\frac12\mathbb E(e^{-b\Lambda_1}-e^{-b\Lambda_2})^2$. Independent nondegenerate marginal draws give a strictly positive deficit. The positive scalar once/twice equivalence at a single additive join therefore identifies persistence of the absolute ordinate in this calibrated instrument. For any positive $M,d$, on the event $\Lambda_i\le M$ the convexity bound $h''\ge(b+c)^2 e^{-(b+c)M}$ gives a Jensen gap at least $(bc/2)e^{-(b+c)M}(\Lambda_1-\Lambda_2)^2$. It follows that

$$
\Pr(|\Lambda_1-\Lambda_2|\ge d)\le
2\mu((M,\infty))+\frac{2D e^{(b+c)M}}{bc d^2}.
$$

The actual Poisson tail is $O(\log M/M)$ at fixed width. This provides a finite precision test without a minimum spacing assumption on the zeros. Conversely a persistent mark gives multiplicative scalar amplitude at every additive normal-clock join.

With the absolute persistence established, write the signed spectral marks $\Gamma_i=S_i\Lambda$, $S_i\in\{-1,+1\}$. On the equal-leg witness take $b=\kappa t$. The folded cosine minus the direct cosine equals

$$
D_R=\mathbb E[\cos(b\Gamma_1+b\Gamma_2)-\cos(2b\Lambda)]
=2\mathbb E[1_{S_1\ne S_2}\sin^2(b\Lambda)].
$$

The cosine equality forces signed persistence at one gain for which every support ordinate satisfies $b\lambda\notin\pi\mathbb Z$. The excluded gains form a countable set. Two calibrated gains with irrational ratio and the same coupled preparation also suffice, since no positive ordinate can resonate at both. Agreement of the real-time scalar phases then holds on each record at arbitrary additive joins. A resonant atom can carry opposite signs without changing this one cosine. The positive Euclidean test and the signed dephased comparison establish separate aspects of the calibrated mark coupling.

Full isolated reset equality can also be tested by three exact population expectations of a single rational pair score. For oriented frames in $SO(3)$ use $s(g,h)=(1+\operatorname{tr}(g^Th))/4\in[0,1]$ and $k_\eta=(1-\eta)s/(1-\eta s)$ for rational $0<\eta<1$. The score is invariant under common orthogonal registrations and rational on rational rotations. For a one-reset law $\nu$ and its two-reset convolution $\nu*\nu$, take independent pairs $X,X'\sim\nu$, $Y,Y'\sim\nu*\nu$, and form

$$
D_\eta=\mathbb E k_\eta(X,X')+\mathbb E k_\eta(Y,Y')-2\mathbb E k_\eta(X,Y).
$$

Put $v(g)=(1,\operatorname{vec}g)/2$, a real unit vector with $v(g)\cdot v(h)=s(g,h)$. Uniform geometric expansion expresses $D_\eta$ as $(1-\eta)\sum_{r\ge1}\eta^{r-1}\|\int v(g)^{\otimes r}\,d(\nu-\nu*\nu)(g)\|^2$. Therefore it is nonnegative, and zero forces equality of all coordinate polynomial moments. These polynomials separate points on the compact group, so Stone–Weierstrass gives equality of the two measures. The converse follows directly. With generating support the idempotent reset is full Haar by the preceding contractive projection proof. On the coherent signed unit-quaternion group the same argument uses $s=(1+g\cdot h)/2$ and $v(g)=(1,g)/\sqrt2$, retaining the central sign. The pair score is a full-population criterion. A finite number of polynomial moments alone cannot identify Haar idempotence, since a positive Haar density perturbation $1+\epsilon\chi_l$ at an unmeasured irreducible degree leaves the lower polynomial moments unchanged while its convolution multiplier is nonidempotent. The rational score tests all degrees through its convergent expansion.

Together with the conditional two-time normal-elapsed mode test, these give exact observable conditions selecting the carried mark, isolated Haar refresh and marked rate within the stated actual body frame dynamics. The path's actual noncommuting tangent transport remains an observable of the same registered experiment.

### How much low-frequency mismatch can one equal split conceal? {#ou-equal-split-low-frequency-certificate}

Use the oriented comparison of a direct arc with its right-angle replacement. On each trial jointly draw the direct frequency $G$ and leg frequencies $H,K$ with the same marginal on the positive zero ordinates $a_i$, ordered with multiplicity. The first five heights are distinct and strictly below the sixth. Use two equal leg times and an independent common log-clock reading uniform on $[0,1/100]$. With a common calibrated phase reference, the mean binary rejection is $W=\mathbb E r(G,H,K)$, where $m=(H+K)/2$ and $r=(1-\operatorname{sinc}((G-m)/100))/2$. Let $E$ mean that at least one height belongs to the first five and the three heights do not all agree. [Two-split comparison and clock calibration](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-shared-frequency-right-corner)

`CERT` **The probability of $E$ is at most $123440W$.** To compute the bound, assign a value $v$ to each of the first sixteen heights and zero to the rest. The three identical marginals give $\mathbb E[v(G)-(v(H)+v(K))/2]=0$. It is therefore enough to verify the pointwise inequality
$$1_E+v(G)-(v(H)+v(K))/2\le 123440\,r(G,H,K).$$
The certificate lists the sixteen rational values. They are nonnegative and at least two on each of the first five heights. If $G\ge a_{17}$ and $E$ occurs, one leg is among the first five and contributes at least one after averaging. This bounds the left side by zero for every triple with $G\ge a_{17}$. If $G\le a_{16}$ and a leg is at or above $a_{65}$, then $m-G\ge(a_{65}+a_1)/2-a_{16}$. The global lower bound on $1-\operatorname{sinc}$ gives a ratio below $3187$ for this tail. For the remaining triples, direct interval arithmetic bounds every positive numerator divided by $r$ below $123440$.

`ARGUED / CERT` Even for the specified inverse-square RH marginal, any coefficient valid for every coupling is greater than $104977$. A finite witness uses 97 triples with positive integer masses and interchanges the two leg roles with equal probability. At each height, twice the outgoing direct mass equals the sum of the two leg masses. This gives the same marginal $\nu$ in all three roles and a ratio $\Pr(E)/W$ between $104977.40$ and $104977.42$. For the reference marginal with weights $w_i$, each of the finitely many witness heights has positive probability. Choose $0<\eta\le\min_{i:\nu_i>0} w_i/\nu_i$, assign the witness mass $\eta$, and fill the remaining marginal at each index with the diagonal triple $(a_i,a_i,a_i)$. This keeps the ratio exactly. The sharp coefficient lies between the two certified bounds. [Rational potential, circulation and interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f342c6e8f6087edc6c8d8e12f63b07d9147b7feb/experiments/ch39-omega-research/replay/ch39-half-time-five-frequency-bound.py)

For example, with 37 million independent trials in this model, observing zero rejections gives the one-sided 95% upper confidence limit $1-0.05^{1/37000000}$ for $W$. Multiplying this limit by $123440$ bounds the mismatch probability below one percent. This calculation assumes the calibrated rejection instrument and counts differences of heights. Distinct ordinal labels at the same height give the same phase.

### Which allowed split best detects a mismatch involving the first five heights? {#ou-optimal-split-low-frequency-certificate}

Keep the same time window, frequencies, event $E$ and oriented readout. Fix a minimum leg fraction $0<a\le1/3$. Choose the first leg fraction $s$ by any law on $[a,1-a]$, independently of the three frequencies and the uniform log-clock reading. Write $r(d)=(1-\operatorname{sinc}(d/100))/2$ for the rejection probability at frequency contrast $d$, and $D=a_5-a_4$ for the gap between the fifth and fourth positive heights. **Choosing $a$ and $1-a$ with equal probabilities minimizes the worst-case multiplier of $W$ in the bound on $\Pr(E)$. Its sharp value is $2/(r(aD)+r((1-a)D))$.** At $a=1/4$ this gives $60943.39\ldots$, and at $a=1/3$ it gives $68561.02\ldots$. The formula allows arbitrary dependence among the three frequencies. Sharpness also holds with their common inverse-square RH marginal.

`ARGUED` A single joint preparation bounds what every split law can achieve. Choose the direct height equally between $a_4,a_5$. Independently give the legs one of each in random order. Every role has the same marginal, $E$ always occurs, and at a fixed split the mean rejection is $T(s)=(r(sD)+r((1-s)D))/2$. This is symmetric and strictly convex on $[0,1]$. Indeed $r(d)$ averages $(1-\cos(Ud))/2$ for $0\le U\le 1/100$, and $D/100<\pi/2$ makes its second derivative positive over these contrasts. Therefore the design average on the allowed interval is at most $T(a)$. Scaling the preparation and filling its remaining marginal with diagonal triples preserves the ratio for the RH weights.

The maximizing design for the worst-case rejection is unique. Strict convexity forces any optimal design to use only the two endpoints. To test their weights, choose $G=K$ uniformly from the two heights and $H$ as the other height. This common-marginal law yields $r(sD)$ at each setting. Exchanging the leg roles yields $r((1-s)D)$. Unequal endpoint probabilities make the smaller of the two design averages strictly below $T(a)$ since $r$ increases strictly on $[0,D]$. Diagonal filling applies to both preparations.

`CERT` For the fair endpoint split, the conditional mean at $(g,h,k)$ is $(r(A)+r(B))/2$, with $A=g-ah-(1-a)k$ and $B=g-(1-a)h-ak$. If $E$ occurs and some height is at least $a_9$, the spread $b=\max(g,h,k)-\min(g,h,k)$ is at least $a_9-a_5$. Inverting the two contrasts gives $b\le 3(|A|+|B|)$ for $a\le1/3$. The clipped-square sinc bound then gives a mean at least $(19/480)\min(2(b/600)^2,1)>0.00004994$, above $T(0)$. For the remaining heights through $a_8$, all contrasts divided by $100$ have absolute value below $\pi/2$. Each triple's conditional mean is convex and symmetric in the split and decreases weakly over $[0,1/3]$. Divide this interval into six equal parts. For each of the 263 other triples with unordered legs and event $E$, its conditional mean at each right endpoint exceeds $T$ at the corresponding left endpoint. The smallest certified margin exceeds $0.00000265$. The triples $(a_4,a_4,a_5)$ and $(a_5,a_4,a_5)$ and their leg swaps give equality throughout. Thus the stated split attains the bound pointwise on the whole spectrum. [Ordered heights, interval endpoints and sharpness witness](https://github.com/the-omega-institute/trureturing-experiments/blob/115bcc72f0091f1f320a3634c74f2504a85700a2/experiments/ch39-omega-research/replay/ch39-sharp-two-split-design.py)

### Can a comparison of three branches test a shared frequency across all four sectors? {#ou-four-sector-shared-frequency-test}

`MODEL` Suppose a preparation supplies one positive zero height in each of $n\ge3$ registers on the same trial. The joint law may couple them arbitrarily. Choose three distinct registers to serve as direct branch, first leg and second leg. Both the assignment and the first leg fraction $s\in[a,1-a]$, $0<a\le1/2$, must be independent of the heights. Independently draw a common log-clock reading $U$ uniformly on $[0,1/100]$ and use the calibrated oriented comparator. Thus the mean rejection at heights $g,h,k$ and split $s$ is $r(g-sh-(1-s)k)$ with $r(d)=(1-\operatorname{sinc}(d/100))/2$. Let $E_n$ mean that some register is at one of the first five heights and at least two registers have different heights. [Shared-frequency measurement](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-shared-frequency-right-corner)

`ARGUED` Draw the ordered triple of registers uniformly without replacement and use $s=a$. Among all admissible joint designs for register choice and split, the **sharp smallest coefficient** in $\Pr(E_n)\le C\,W$, with $W$ the mean rejection, is
$$C=\frac{n}{r(D)+r(aD)+r((1-a)D)},\qquad D=a_5-a_4.$$
Here $a_j$ is the $j$-th positive zero ordinate. Of the five gaps $a_{j+1}-a_j$ for $1\le j\le5$, the smallest is $D$. For a worst-case preparation, put a single $a_5$ in a uniformly chosen register and $a_4$ in every other register. Whatever the design, the exceptional register has probability $1/n$ of occupying each of the three selected roles, conditional on the settings. The expected rejection at a given split is $[r(D)+r(sD)+r((1-s)D)]/n$. It is convex and symmetric on $[0,1]$ and thus bounded above by its value at $a$. All registers have the same marginal, so scaling this witness and filling the remaining mass with common diagonal heights realizes the same ratio with the fixed positive RH inverse-square marginal.

For the upper bound, fix any configuration in $E_n$ and let $b$ be its largest height minus its smallest. When $b/100\le\pi/2$, the averaged cosine makes $r$ convex throughout $[-b,b]$. Let $m$ registers realize the minimum $x$, and let $y$ be the average of the other heights. Then $y-x\ge D$. Conditional on which of the three selected positions have minimum height, each other position has mean $y$. Jensen's inequality bounds the conditional rejection below by that for $m$ copies of $x$ and $n-m$ copies of $y$. In this two-height population the probability that a specified role is the odd one of the three is $m(n-m)/(n(n-1))\ge1/n$. Rejection on the three possible odd roles has contrasts of magnitudes $y-x$, $a(y-x)$ and $(1-a)(y-x)$. The function $r$ increases on $[0,b]$, giving the required lower bound $1/C$. If $b/100>\pi/2$, one closed half of the height range contains at least half the registers. Choose one fixed opposite extreme as the direct branch and put a register from this half on the leg of weight $1-a$. This event has probability at least $1/(2n)$, and the absolute contrast is at least $b/4$. The sinc bound gives $nW$ conditional on the configuration at least $(19/480)(\pi/8)^2$. This exceeds the sum of the three witness terms since $D<3$ and $r(d)\le(d/100)^2/12$. [First gaps, four-register enumeration and constants](https://github.com/the-omega-institute/trureturing-experiments/blob/e55bf1b30c9e0c7f284e3540817fe46675df71a9/experiments/ch39-omega-research/replay/ch39-four-frequency-roles.py)

For $n=4$, imposing a minimum quarter of the time on each leg gives $C=46879.97\ldots$. Equal legs with the direct register chosen uniformly give $C=50786.53\ldots$. In the shared-clock model of Chapter 12, this trial would require access to the four registers before sector-specific selection, with time, phase reference and settings jointly calibrated. Its resolvent readings, including flavor averages under $d\nu=\eta\,dp/\mathbb E_p\eta$, specify marginal expectations. The comparison above uses access to the joint preparation on a single trial. [Chapter 12 arithmetic clock and flavor reweighting](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

## An actual signed central transfer at equal-clock block epochs {#ou-actual-central-transfer}

`ARGUED` Use the two rational waist routes of the [coherent loop experiment](appendix-a-actual-body-transport.md#ou-waist-central-refinement), with common normal-clock duration $\tau=2\log(625/63)$. Their endpoint positions, scalar elapsed times and terminal projected tangent frame agree. Let the carried coherent central state be $\sigma\in\{-1,1\}$. A path of central sign $\chi$ updates it by $\sigma\mapsto\chi\sigma$. Conditional on a persistent absolute ordinate $\Lambda$ of the full critical-zero Poisson occurrence law, specify the probability of the negative loop by $p_\Lambda=\tfrac12(1-e^{-\kappa\Lambda\tau}),\qquad \kappa>0.$

This is the unique negative-loop probability giving the calibrated one-block signed amplitude $e^{-\kappa\Lambda\tau}$. Independently choose the loops at successive blocks conditional on the same $\Lambda$. With the initial central state fair, its conditional transfer matrix has diagonal $1-p_\Lambda$ and off-diagonal $p_\Lambda$, with eigenvalues $1,e^{-\kappa\Lambda\tau}$. It is symmetric, stochastic and positive. Conditioning on the shared cut state gives a squared conditional norm for site reflection forms, and its positive matrix gives the link form. Integrating over the persistent mark preserves positivity. The signed correlation at block epochs is

$$
\mathbb E[\sigma_0\sigma_n]=\mathbb E e^{-\kappa n\tau\Lambda}=L_{\mathrm{RH}}(\kappa n\tau).
$$

The nonnegative spectral logarithm of this transfer has energy $\kappa\Lambda$ on the sign mode. Its reconstructed unitary cosine gives the full signed RH cosine law at all real spectral times. At unbounded heights the direct-integral logarithm is generally unbounded. The calibrated selection law, persistent mark, common signed reference and block epochs specify this physical preparation. Positivity above concerns its block-cut observation algebra. Actual positions inside the prescribed routes require an additional reversible bridge law and cut positivity tests.

For the Regge shared-cut sector experiment choose the calibrated relative sign $Q_n=S_1(z_n)\operatorname{sgn}T_n$ equal to the carried central state $\sigma_n$ by a common signed reference at the chosen seam winding. At each block draw a fresh fair sign $s$, sample the native midpoint in sector $S_1(z_n)=s$, and sample the local Regge slice from the prescribed shared-cut law in sector $\sigma_n s$. Thus $\operatorname{sgn}T_n=\sigma_n s$ and $Q_n=\sigma_n$ in every draw. Conditional on the full central path and $\Lambda$, these joint observations are independent across blocks. Use the same conditional kernel on the two reflected sides of a given cut sector. Integrating the blocks then gives a squared modulus for a site cut and a quadratic form of the positive transfer matrix above for a link cut. Positive averaging over the mark and cut sectors preserves block-cut positivity. Its relative seam correlation is exactly $L_{\mathrm{RH}}(\kappa n\tau)$. In fixed curved sectors $T_n=t_*S_1(z_n)Q_n$, $t_*=(31+3/\sqrt{10})/32$, so the calibrated trace product $\mathbb E[(S_1(z_0)T_0)(S_1(z_n)T_n)]$ is $t_*^2 L_{\mathrm{RH}}(\kappa n\tau)$. The uncalibrated trace product has mean zero for $n\ge1$ with the specified fresh balanced native signs.

A matched Wilson matrix comparison of two sectors differing by the prescribed flat center twist and using the same underlying curved links gives $H_sH_{\mathrm{ref}}^{-1}=\chi I$ on the selected winding under this registration. Both matrices require the same based spin frame. The actual negative waist loop is contractible in the regular band, and a flat relative central character gives $+1$ on contractible loops. Global identification with that character is therefore obstructed. The finite selected signed experiment specifies a curvature-sensitive geometric bit that can be registered to the relative Regge seam. At every block the center-only transfer preserves all even representations of the Spin fiber and multiplies odd ones by $e^{-\kappa\Lambda\tau}$. A full Haar refresh at the same odd eigenvalue also changes nonconstant even modes, and an adjoint matrix coefficient detects this difference.

## A reflection-even coherent Spin mode with an exact RH energy shift {#ou-coherent-spin-rh-mode}

`ARGUED` On the compact regular reflected three-dimensional body band write $\rho=\sqrt2u$, $N=\sin\rho+v\cos\rho$, $f(u)=(\sqrt2\cos\rho-1)/2$ and $a=2+2\cos^2\rho/f^2$ for the normal time speed. Set $S_v=\exp[(\pi/2-\rho)v/2]$, so $S_v^2=N$. Every signed registered frame pair has the unique global form $(A,B)=(S_vq,\bar qS_v)$, $q\in\operatorname{Spin}(3)$. The orientation-corrected spatial reflection acts on the signed pair by $(A,B)\mapsto(\bar B i,i\bar A)$, an exact involution, and on this gauge by $(u,v,q)\mapsto(-u,v,-vqi).$

The normal-plane rotor differential equation $dA=(dN\bar N/2)A$ gives $dq=b(v\times dv)q$, $b=(1-\sin\rho)/2$. Let $X_i=e_i\times v$ and $Y_i=e_i-v_i v$ for the three unit coordinate directions. The horizontal fields are $H_i=(X_i,bY_iq)$. The identities $\sum_i X_i(Y_i)=0$, $\sum_iY_i^2=-2$, $vY_i=-X_i$, $\sum_i X_i^2(v)=-2v$ and $\sum_iX_iY_i=2v$ (the last sum uses quaternion multiplication) give

$$
\sum_iH_i^2 q=-2b^2 q,\qquad
\sum_iH_i^2(vq)=-2(1-b)^2vq.
$$

For the reversible normal-clock horizontal diffusion with reflecting radial boundary, the two orthogonal radial sectors have Hamiltonians in $L^2(af^2\,du)$

$$
H_-=-\frac{1}{af^2}\partial_u(f^2\partial_u)+\frac{2b^2}{af^2},\qquad
H_+=-\frac{1}{af^2}\partial_u(f^2\partial_u)+\frac{2(1-b)^2}{af^2}.
$$

Their positive ground states $g_-,g_+$ with Neumann conditions have the same strictly positive energy $E$ since the two operators are interchanged by $u\mapsto-u$. Existence follows from compactness of the regular interval form embedding, and positivity from the scalar ODE. Select $g_+(u)=g_-(-u)$. The quaternion-valued observable $F_{\mathrm{spin}}=g_-q-g_+vqi$
is reflection-even, odd under $q\mapsto-q$ and has Haar fiber mean zero. It is an exact eigenmode of energy $E$ and has positive squared norm. The orthogonality of its two sectors follows from Haar averaging $\bar qvq$ to zero. Its pointwise signed separation has a precise scope. For $u>0$ the Wronskian $W=f^2(g_-'g_+-g_-g_+')$ satisfies $W'=-2\sin\rho\,g_-g_+<0$ and $W(L)=0$ at the positive radial boundary. Thus $(g_-/g_+)'=W/(f^2g_+^2)>0$, and the ratio is one at zero. The two terms have different norms off the waist. On the waist the observable vanishes exactly at $q^{-1}vq=-i$, where reflection itself identifies the two signed states. Every reflection-even state observation aliases that pair.

The specified persistent absolute-ordinate law $\Lambda$ and conditionally uniform signed Haar refresh at rate $\kappa\Lambda$ add $\kappa\Lambda$ to this mode energy, since the Haar projection kills the mode and commutes with the horizontal diffusion. The conditional Euclidean scalar is $e^{-(E+\kappa\Lambda)t}$. Its reconstructed real-time unitary scalar with the geometric phase removed gives the full RH cosine law. The statement uses the reversible actual normal-time diffusion and independently specified mark-rate calibration.

There is an exact quantitative rate test on this same coherent mode. Normalize $F_{\mathrm{spin}}$ and consider a bounded nonnegative even radial refresh rate $r\in H^1$. On its two reducing radial sectors set $K=H-E\ge0$ and write $d\eta$ for the normalized radial weight $af^2(g_-^2+g_+^2)du$. Since $KF_{\mathrm{spin}}=rF_{\mathrm{spin}}$, testing the ground state ODE with $r^2g_\pm$ gives shifted spectral moments $S_1=\int r\,d\eta$, $S_2=\int r^2d\eta$ and $S_3=\int [r^3+|r'|^2/a]d\eta.$

Let $M(t)$ be the unshifted normalized mode amplitude and $\Delta=M(2t)-M(t)^2$. In terms of independent samples $X,Y$ of the shifted mode spectral law, $e^{2Et}\Delta=\frac12\mathbb E(e^{-tX}-e^{-tY})^2$. Comparing the integral slope $\int_Y^X e^{-ts}ds$ with $X-Y$ gives

$$
0\le \operatorname{Var}_{\eta}(r)-e^{2Et}\Delta/t^2
\le t(S_3-S_1S_2)\le tS_3.
$$

The middle error divided by $t$ tends to $S_3-S_1S_2$ as $t\downarrow0$ by dominated convergence. For $R>0$, splitting at $\max(X,Y)\le R$ also gives $\operatorname{Var}_\eta(r)\le e^{2t(E+R)}\Delta/t^2+S_3/R$. The exact equality $\Delta=0$ at any positive time forces a point spectral law and a constant rate. These moment estimates hold conditional on a recorded mark or with an explicit finite moment budget. The full untruncated Poisson height mixture has divergent higher moments even for a spatially constant rate proportional to height.

## Exact signed recovery at finite shot counts {#ou-rank-five-rational-native-counts}

Fix a signed frame and use the four rank-five references $1,i,j,k$. At each reference take $K$ independent Bernoulli trials conditional on one retained signed endpoint $g$. The success probabilities are $(1+g_\ell)/2$. The count law gives the integrals of all polynomials of separate degree at most $K$ in the four coordinates. This follows from the tensor Bernstein basis, whose basis functions are the conditional count probabilities.

**Exact ambiguity with rational endpoints.** Fix $x\in[0,1)$ and set $N=4K+1$. In the $(1,i)$ coordinate circle, start with uniform root laws on the cyclic groups of order $N$ and $2N$. Their Fourier coefficients at orders $1$ through $2K$ vanish. Perturb the nodes onto the rational unit circle and retain the same moments by solving for weights. The moment matrix has full row rank because a trigonometric polynomial of degree $2K$ with at least $4K+1$ distinct zeros vanishes identically. Keep the weights outside a full minor fixed. The remaining weights still solve a rational linear system and stay positive by continuity. Averaging with inversion preserves the moments. The two rational root laws $R,S$ can therefore approximate their respective uniform cyclic laws arbitrarily well.

The squares of $\sqrt{x}\,\delta_1+(1-\sqrt{x})R$ and $\sqrt{x}\,\delta_1+(1-\sqrt{x})S$ have the same Fourier coefficients $x$ at orders $1$ through $2K$. Their full signed convolution operators are positive by symmetry of their roots. The four-reference count probabilities on the circle have Fourier degree at most $2K$, so all count probabilities agree exactly. Both outputs have signed fundamental mean $x$. The ideal square laws place a common atom of weight $x$ at the identity and give weight $1-x$ to the respective uniform cyclic laws. Their chord Wasserstein distance is $(1-x)\sin(\pi/(2N))$, obtained by matching the common nodes and moving the remaining mass to the nearest node. The same bound up to a factor of two survives sufficiently small perturbations, because convolution squaring is two-Lipschitz in chord Wasserstein distance. Thus restricting the signed endpoints to rational coordinates preserves ambiguity of order $(1-x)/K$. In the RH preparation $x$ is the calibrated persistent mark readout. The argument about finite counts is valid for every $x$ in its stated range.

**Reachability by the 64 letters.** The eight positive real-part Hurwitz half units form a conjugation-closed set $O$. The chapter's Hamming strata give $OO=H\setminus\{-1\}$. Hence two bilateral letters realize every signed action modulo simultaneous sign except the antipodal action. Three suffice for that action. A positive half unit cubed gives $-1$. Choosing two positive halves whose product is still a positive half, followed by the conjugate of that product, gives $1$ on the other side. Thus all 288 actions are available from the stated 64 letters.

**Recovery on a known native orbit.** For the 24 Hurwitz units $H$ and a known seed $q$, the direct orbit is $F(q)=\{aqb^{-1}:a,b\in H\}$. For each reference $e\in\{1,i,j,k\}$, the corresponding coordinate is $\Re(e^{-1}aqb^{-1})=\Re(b^{-1}e^{-1}aq)$. It runs through at most $24$ values. Lagrange interpolation separately in each coordinate gives exact recovery of any law on this addressed orbit with $K=23$. The stronger finite rank calculation uses all monomials of separate degree at most $K$. For the $288$ distinct endpoints of the rational seed $(2,5,10,20)/23$, at $K=4$ the integer numerator evaluation matrix has full row rank modulo $65521$. The same minor, as a polynomial in the seed coordinates, gives full rank on an open dense set. The dimension bound $4^4<288$ at $K=3$ proves that four shots per reference are necessary for recovery of arbitrary laws on a generic direct orbit. At $q=1$, the corresponding ranks at $K=1,2$ are $16,24$, so two shots per reference suffice and one is insufficient. These counts concern the direct endpoint observation.

**Recovery on the inverse-product support.** The full support of $g h^{-1}$ with $g,h\in F(q)$ is a union of bilateral orbits through $qaq^{-1}$ for $a\in H$ up to the overall sign of a. Generically it has $24+11\cdot288=3192$ points. The identity gives the 24 central-orbit points, while three pure axes and eight positive-scalar half quaternions give the eleven other orbits. Their bilateral stabilizers and mutual intersections are generically trivial: a fixed bilateral isometry preserving each conjugate point would fix the pure space, and a coincidence between two nonparallel axes fails upon varying conjugation within the stabilizer of one axis. For the remaining antiparallel half axes, a coincidence for every conjugation would force an orientation-preserving rotation of the pure space to be its negative identity.

For $(2,5,10,20)/23$ at $K=9$ the integer evaluation matrix on that support has rank 3192 modulo 65521, and its full minor again yields generic recovery. At $K=8$ the support is preserved by every coordinate sign flip, using inversion and even sign flips. Its component that changes sign under any single flip has at least 181 dimensions generically, since the explicit seed has 181 different squared coordinate tuples with all coordinates nonzero. In that component the observable polynomials are $g_0g_1g_2g_3P(g_0^2,g_1^2,g_2^2,g_3^2)$ with each degree of $P$ at most three. The sphere relation in the squared coordinates leaves dimension at most $4^4-3^4=175$, since its multiples by monomials of separate degree at most two vanish. Thus nine shots per reference are necessary and sufficient generically for all laws on this full support. The minimum over the narrower class of probability-square laws may differ.

**Inversion-symmetric outcomes.** For laws invariant under $g\mapsto g^{-1}$, the generic 3192-point support has 1597 inversion classes, including the two self-inverse endpoints. At $K=7$, inversion-even monomials have dimension $8^4/2$ before quotienting by the sphere equation. Its multiples by even monomials of separate degree at most five remove $6^4/2$ dimensions, giving rank at most 1400. For the same rational seed, at $K=8$ the integer evaluation on inversion classes has rank 1597 modulo 65521. Thus eight is the exact generic minimum in this symmetric class. In a genuine positive autocorrelation $UV^{-1}$ with $U,V$ independently sampled from one native law, the Jacobian at root weights proportional to $1+(i^3\bmod101)$ on the lexicographically ordered numerators gives local output dimension at least 276. A common fundamental mean leaves local dimension 275, while the $K=4$ inversion-even readout has affine dimension at most 272. This yields five as a lower bound in the genuine calibrated autocorrelation class, with eight as its upper bound.

The rank computations enumerate the signed Hurwitz units as the eight coordinate vectors of both signs and the sixteen half-coordinate sign vectors. Multiply their numerators, scaled by two, on both sides of $(2,5,10,20)$ and deduplicate the results. For the inverse-product support, multiply every resulting numerator by each conjugate numerator and deduplicate again. The evaluation columns are all monomials with exponents from $0$ through $K$ in each coordinate. Gaussian elimination modulo the prime 65521 suffices, since normalization rescales each column by a nonzero number over the reals. In the symmetric case keep inversion-even columns and one row per inversion pair. For the Jacobian, the column at a root numerator sums the weights of all partner roots whose product with its conjugate lies in the indexed inversion class. Subtract one fixed column from each other column to impose zero total change in root mass. This matrix has modular rank 276.

## Actual microscopic normal loops generate two different signed-frame limits {#ou-actual-microloop-spin-limits}

`MODEL` On a compact regular normal band, retain the actual normal clock $-\log(N\cdot P)$ and the coherent signed frame. For a local oriented tangent plane at $N$, use the actual normal triangle

$$
N\to P=cN+s u\to Q=cN+s v\to N,\qquad c=\frac{1-r^2}{1+r^2},\quad s=\frac{2r}{1+r^2},
$$

where $u,v$ are orthogonal unit tangents. All its shortest normal arcs lie in a slightly larger regular band for sufficiently small $r$. The inverse Gauss map supplies the corresponding actual body paths. In the quaternion gauge that sends $N$ to $1$, the chronological left rotor numerator is $(1+\bar Q)(1+Q\bar P)(1+P)=2[(1+c)^2+s^2 uv].$

Its positive unit normalization is $\exp(uv\,\phi_r)$ with $\phi_r=\arctan(r^2)$. Reversal gives the exact inverse signed factor. Divide each of the three normal great-circle legs into $M$ equal-angle subarcs. Normal-geodesic transport preserves the full signed rotor under subdivision, while its measured elapsed clock becomes

$$
\tau(r,M)=M[-2\log\cos(\alpha_r/M)-\log\cos(\beta_r/M)],\quad
\alpha_r=2\arctan r,\quad\beta_r=\arccos(c^2).
$$

In particular $\tau=(8r^2/M)(1+O(r^2)+O(r^2/M^2))$.

**Continuous signed fiber diffusion.** Use a persistent finite absolute zero mark $\lambda>0$ and a gain $\kappa>0$. At each loop choose one of the three coordinate planes in the current oriented frame and either direction, with probability $1/6$ each. For a diffusivity $D>0$ choose $M=\max(1,\lceil48D/r^2\rceil)$, so $\phi_r^2/(6\tau)\to D$. If $X_j$ are the vector fields of right translation by the unit imaginary quaternions, the transition of any smooth test divided by its loop time satisfies

$$
\frac{T_r-I}{\tau} f=\frac{\phi_r^2}{6\tau}\sum_{j=1}^3 X_j^2 f+O(\phi_r^4/\tau).
$$

The embedded quaternion increments have drift and second moment $O(\tau)$ and maximum size $O(\phi_r)$. The stopped-increment second moment is bounded by $C(u+\tau+(u+\tau)^2)$ on intervals of duration $u$. Martingale tightness and the unique compact smooth diffusion with generator $D\sum X_j^2$ give continuous path convergence. At $D=\kappa\lambda/3$ the fundamental signed representation has energy $\kappa\lambda$ because $\sum X_j^2 q=-3q$. Higher irreducibles of degree $m$ have energy $D m(m+2)$.

These paths have exact rational approximations. Choose the horizontal grid and loop vertices in the same rational normal norm class. In the rational-unit chart take $N=(z,\rho v)$, with rational $z$ and $\rho>0$ satisfying $z^2+\rho^2=1$, and rational unit direction $v$. Its actual projective body ray is $[(\rho-z)+(\rho+z)v]$. The sign of $z$ can vary across the band. Dense rational circle and sphere coordinates permit a perturbation of every subdivision vertex by at most $r^8$, retaining the exact rational root. Adjacent coherent signed factors and the log clock are uniformly Lipschitz on the acute compact carrier, so the loop factor and clock errors are $O(Mr^8)=o(\tau)$. Exact reversals give inverse signed factors. Over $O(\tau^{-1})$ loops the cumulative error vanishes. The rational tangent matrices and integer quaternion numerators with positive normalization tags specify the action even on real frame coordinates.

For a moving base, replace the horizontal grid's nominal radial centers by symmetric rational circle pairs within $O(h^5)$ of the original centers, and use the same rational angular rotations. Its mass and conductance approximations have the preceding horizontal limit. Each lifted edge test or clock perturbation changes its generator or drift by $O(h^3)$ since rates are $O(h^{-2})$. The number of horizontal departures in bounded recorded time is $O_{\mathbb P}(1+h^{-2})$: at each departure a radial move of clock at least $c h^2$ has probability bounded below. A compatible signed lift converges by the continuous double-cover path-lifting property. The two rational normal charts $\mathbb Q^4$ and $(\mathbb Q/\sqrt2)^4$ are both dense, but a nonzero vector in one cannot be moved into the other by a rational matrix. Chart compatibility is required at each finite rational edge.

Allocate fraction $\alpha\in(0,1)$ of elapsed time to the horizontal diffusion. After a horizontal edge of recorded duration $\sigma_j$, append $\lfloor(1-\alpha)\sigma_j/(\alpha\tau)\rfloor$ vertical loops with $D=\kappa\lambda/[3(1-\alpha)]$ and $\tau=o(h^2)$. The accumulated rounding-clock loss is $o_{\mathbb P}(1)$ by the departure bound. The vertical choices use the current oriented frame, so their ideal right actions commute with the horizontal left transports and the independent vertical walk. Actual spin and clock errors vanish by the preceding telescoping estimate, and intra-loop displacement is $O(r)$. The time allocation converges uniformly on bounded intervals, giving the actual full continuous position/frame limit with generator

$$
\alpha\mathcal L_H^N+\frac{\kappa\lambda}{3}\Delta_{\mathrm{Spin}(3)}.
$$

**A signed Haar jump from actual closed paths.** At each small rational $r$ use the lazy two-triangle word law with mass $1/2$ on the triangle followed by its inverse, and mass $1/12$ on each pair of same-axis same-orientation triangles for the six oriented coordinate choices. The six noncentral increments are $\exp(\pm2\phi_r e_j)$. For small nonzero rational $r$, twice the cosine of $2\phi_r$ is rational strictly between one and two. A finite-order angle would make it a rational algebraic integer, so the rotations generate dense axis circles, hence all of $\mathrm{Spin}(3)$. On any nontrivial irreducible representation the lazy symmetric average has spectrum in $[0,1)$ since a unit eigenvalue would imply a vector invariant under all generators. Consequently sufficiently long finite convolution words tend weakly to signed Haar, by Peter–Weyl. Each sample has the same number of original acute normal arcs.

Choose increasingly well-mixed words and subdivide every constituent normal arc enough that the entire word's recorded clock tends to zero. Round vertices in the compatible rational chart with total spin and clock errors tending to zero. The actual excursion stays $O(r)$. At each fixed finite $\lambda$, insert these independent actual bursts at the next horizontal vertex after arrivals of an independent Poisson process of intensity $\kappa\lambda$ in horizontal time. Keep all arrivals and their order. On bounded time intervals the count is finite almost surely. The added clock and the snap-to-vertex error tend to zero, and the conditional endpoint laws tend to Haar in the compact group metric. The completed-burst path converges in the Skorokhod $J_1$ topology after each burst is represented by its completion jump. The continuously interpolated physical frame has the same deterministic finite-dimensional limits and convergent indexed burst pre/post states and times. The limit has generator

$$
\mathcal L_H^N+\kappa\lambda(\Pi_{\mathrm{Haar}}-I).
$$

The two limits are reversible for the normal-time stationary base law and conditional signed Haar. They give nonnegative ordinary chronological reflection pairings in the stationary limit. For the fundamental signed mode their additional energy is $\kappa\lambda$. The full persistent RH occurrence law then gives the exact Euclidean factor $\mathbb E e^{-\kappa\Lambda t}$ and its reconstructed real-time cosine after removing geometric energy. The Brownian and jump modes have different higher representation energies. The specified mark-dependent variance and burst intensity are preparation laws. The actual normal metric and logarithmic overlap clock determine the geometric transport of every implemented path. Both constructions use diverging physical path variation as resolution increases. For example, at fixed finite mark the Brownian loops have length of order $r$ per loop, elapsed time of order $r^4$, and total elementary count of order $r^{-6}$ over a fixed positive vertical time. A finite fixed physical arclength rate cannot implement this same vertical limit.

## Stability of measured one-step and two-step clock agreement {#ou-rh-mark-persistence-stability}

Let $\Lambda_1,\Lambda_2$ have the same full RH height occurrence law $\mu$, with any coupling. The measured one-step and two-step gap at positive logged calibration $c$ is
\[
G(c)=\mathbb E e^{-2c\Lambda_1}-\mathbb E e^{-c(\Lambda_1+\Lambda_2)}
=\tfrac12\mathbb E(e^{-c\Lambda_1}-e^{-c\Lambda_2})^2.
\]
Exact agreement forces $\Lambda_1=\Lambda_2$ almost surely. To measure approximate agreement in rate rather than in exponential coordinates, use $D=\mathbb E\min(1,|\Lambda_1-\Lambda_2|)$. The full Poisson-weighted law has $\mu(\Lambda>R)\asymp \log R/R$. The Riemann–von Mangoldt count with multiplicities also gives mass at least a constant times $\log R/R^2$ to every interval of a sufficiently large fixed length within $[R,2R]$.

At one fixed $c>0$, $G(c)\le\epsilon$ implies $D=O(\log\log(1/\epsilon)/\log(1/\epsilon))$. On both rates at most $R$ apply the inverse exponential, with Lipschitz constant $e^{cR}/c$, and use Cauchy–Schwarz. The remaining mass is bounded by $2\mu(\Lambda>R)$. Take $R=\log(1/\epsilon)/(4c)$. For sharpness exchange equal masses of order $\log R/R$ between $[R,2R]$ and $[3R,4R]$ and leave the remaining mass on the diagonal. The scalar gap is at most the exchanged mass times $e^{-2cR}$, while the exchanged rates are more than one unit apart.

When all calibrated gaps for the same latent coupling are bounded by $\epsilon$, finitely many dyadic calibrations already give the sharper estimate
\[
D=O\big(\epsilon^{1/3}\log^{2/3}(1/\epsilon)\big).
\]
For $h\le\min(\Lambda_1,\Lambda_2)<2h$, the clipped rate difference is at most $C h|e^{-\Lambda_1/h}-e^{-\Lambda_2/h}|$. Use Cauchy–Schwarz with the mass of this dyadic range and $G(1/h)$, then sum the resulting $O(\sqrt{\epsilon h\log(2h)})$ over $h\le R$. The remainder is $O(\log R/R)$. Balance at $R\asymp(\log(1/\epsilon)/\epsilon)^{1/3}$. For the matching lower, partition $[R,2R]$ into cells of fixed length and exchange equal masses between two fixed-width separated intervals within each. The total exchanged mass is of order $\log R/R$. The two rates differ by at most a fixed constant, so uniformly for all $c>0$ the exponential difference is at most $Cce^{-cR}\le C/R$. Hence the clock gaps are $O(\log R/R^3)$, and the clipped rate discrepancy attains the stated order.

Unequal logged leg calibrations $c,d>0$ also enforce exact persistence for any coupling of the same marginals. Put $X_i=e^{-c\Lambda_i}$ and $\Phi(x)=x^{1+d/c}/(1+d/c)$. The directed gap $\mathbb E e^{-(c+d)\Lambda_1}-\mathbb E e^{-c\Lambda_1-d\Lambda_2}$ equals the expected strictly convex divergence $\Phi(X_1)-\Phi(X_2)-\Phi'(X_2)(X_1-X_2)$. The dyadic estimates carry over to any fixed positive ratio $d/c$ by integrating the exponential derivatives over the first unit of rate difference. The bounded-distance swaps above have directed gaps $O(\log R/R^3)$ uniformly over both positive calibrations, so measuring all such pairs at the same accuracy preserves the sharp order.

### One averaged calibration and fixed calibration laws {#ou-rh-mark-weighted-calibrations}

`ARGUED` Use the equal-marginal coupling model above. The frozen RH theorem [@thm-ou-ch03-imported-rh] places the zeros on the critical line. The mass lower bound for fixed-width height windows used in the exchange argument also uses the Riemann–von Mangoldt count. The sharp rate estimate can use one weighted average of the measured gaps. Take dyadic heights $h_j=2^j h_0$ with a fixed $h_0\ge2$ below the first height, and write $R=h_J$. The band where the smaller rate is in $[h_j,2h_j)$ contributes at most $C a_j\sqrt{G(1/h_j)}$ to $D$, with $a_j=\sqrt{h_j\log(2h_j)}$. Here and below both clocks use the same random calibration, drawn independently of the latent rate pair.

Choose weights $w_j=a_j/\sum_{i=0}^J a_i$ for $0\le j\le J$, and measure $\bar G_R=\sum_{j=0}^Jw_jG(1/h_j)$. Weighted Cauchy–Schwarz and the tail estimate yield

$$
D\lesssim\sqrt{R\log(2R)\,\bar G_R}+\frac{\log(2R)}{R}.
$$

In the band estimate the squared coefficient $\sum_j a_j^2/w_j$ is minimized at these weights, with value $(\sum_j a_j)^2=O(R\log(2R))$. For $\bar G_R\le\epsilon$, choosing $R$ comparable to $(\log(1/\epsilon)/\epsilon)^{1/3}$ gives $D=O(\epsilon^{1/3}\log^{2/3}(1/\epsilon))$. The bounded-distance swaps above give the matching lower order uniformly over every probability mixture of positive calibrations.

A continuous design uses density proportional to $c^{-3/2}$ on $[1/(2R),1/h_0]$. The calibration interval $[1/(2h_j),1/h_j]$ has mass comparable to $\sqrt{h_j/R}$. On its corresponding rate band the exponential gap is bounded below by a constant times $\min(1,|\Lambda_1-\Lambda_2|)/h_j$. Applying Cauchy–Schwarz on each band costs a squared coefficient of order $h_j\log(2h_j)/\sqrt{h_j/R}$. These squared coefficients sum to $O(R\log(2R))$ and the calibration intervals are disjoint except for endpoints, giving the same estimate.

For a fixed law independent of $\epsilon$, let $H$ be positive and nondecreasing on $[1,\infty)$, with $H(2u)\le B H(u)$ for a constant $B$. Write $Q=\log(1/\epsilon)$. A fixed calibration law can guarantee $D=O\!\left(\epsilon^{1/3}Q^{2/3}H(Q)^{1/3}\right)$
whenever its averaged gap is at most $\epsilon$ if and only if $\sum_{j\ge1}1/H(j)<\infty$. For the upper bound use the fixed weights $w_j\propto1/H(j+1)$. The squared coefficients through $R$ sum to $O(R\log(2R)H(\log(2R)))$. For $R$ of order $(Q/(\epsilon H(Q)))^{1/3}$, the doubling condition gives $\log R\sim Q/3$ and $H(\log R)\asymp H(Q)$. Both the square-root term and the tail are then $O(Q/R)$.

For any fixed law $\nu$, the same swaps at $R=2^j$ give $D_R\gtrsim\log R/R$ and $\bar G_\nu\lesssim(\log R)R^{-3}I_j$, where $I_j=\int (2^jc)^2e^{-2\,2^jc}\,d\nu(c)$. The sum of $I_j$ is finite by the geometric estimate for $2^j c\le1$ and exponential decay above one, uniformly in $c>0$. If the reciprocal series diverges, some subsequence satisfies $I_jH(j)\to0$. Set $\epsilon_j=C(\log R)R^{-3}I_j$ from the swap bound. For $b=\log R$, $a=-\log I_j$, and $Q_j=\log(1/\epsilon_j)$, the cubed ratio of $D_R$ to the proposed bound is at least a constant times $b^2e^a/(Q_j^2H(Q_j))$. When $a\le b$, we have $Q_j\asymp j$ and the ratio diverges by $I_jH(j)\to0$. When $a>b$, we have $Q_j=O(a)$ and the doubling bound gives at most polynomial denominator growth. The ratio again diverges. For $H(u)=u(\log u)^\gamma$ at large $u$, the criterion gives the iterated logarithm factor $[\log\log(1/\epsilon)]^{\gamma/3}$ exactly for $\gamma>1$.

### Clock calibration with a bounded height label {#ou-rh-mark-cayley-calibration-cutoff}

`ARGUED` The following optimal cutoff order is a manual derivation. The frozen classical RH theorem [@thm-ou-ch03-imported-rh] gives the position of the zeros on the critical line. The Riemann–von Mangoldt count, with an $O(\log T)$ remainder, guarantees a zero in every sufficiently high window of a suitable fixed width. The coupling model draws the calibration height independently of the latent pair.

Use the normalized logarithmic clock of a unit rotor for the calibration and its inversion below. At critical-line height $\gamma>0$, the projective principal angle is $\alpha_\gamma=2\arctan(1/(2\gamma))$ and the rotor overlap is $\cos(\alpha_\gamma/2)$, so $c_\gamma=-\log\cos(\alpha_\gamma/2)=\tfrac12\log(1+1/(4\gamma^2)).$

For the actual waist using endpoint conjugation the overlap is $\cos^2(\alpha_\gamma/2)$, which multiplies the unit-rotor calibration by two.

The continuous height giving $1/h$ is $\gamma_\ast(h)=[2\sqrt{e^{2/h}-1}]^{-1}\sim\sqrt{h/8}$. The zero count with multiplicity puts an ordinate in every sufficiently large interval $[T,T+A]$ for some fixed $A$. The main term changes by $(A/(2\pi))\log T+O_A(1)$, larger than the difference of the counting remainders for sufficiently large $A$. Since $c'_\gamma=-1/[\gamma(4\gamma^2+1)]$, choosing the first ordinate at or above $\gamma_\ast(h)$ gives $c_\gamma=1/h+O(h^{-3/2})$. Thus for large $h$ the allowed calibration lies in $[1/(2h),1/h]$. On the rate band $[h,2h)$ the exponential gap obeys the same clipped-distance lower bound as in the dyadic proof. Initial bands can use a fixed positive calibration with an enlarged constant.

Write $R_\ast=(\log(1/\epsilon)/\epsilon)^{1/3}$. The accuracy-dependent weights therefore attain the sharp discrepancy order with largest calibration label $O(R_\ast^{1/2})$. The fixed-weight construction also carries over. Take a finite cutoff that retains at least one positive zero ordinate. Let $a$ be the exact smallest retained unit-rotor calibration and put $U=aR_\ast$. When $U$ stays bounded the optimal discrepancy has the original order $\log R_\ast/R_\ast$. When $U$ is large it has order $\frac{a}{\log U}\log\!\left(\frac{\log U}{a}\right).$

For the lower bound at large $U$, exchange masses at rate scale $R=2(\log U)/a$. All allowed $c$ have $c\ge a$, and the gap estimate from the exchange is at most $C(\log R)R^{-3}(aR)^2e^{-2aR}$ because the kernel decreases for $aR\ge1$. This is $O(\epsilon/(U\log U))$ and the discrepancy is of order $\log R/R$.

For the upper bound set $R=(\log U)/(2a)$ and put half the calibration mass at $a$. With the other half use the optimized dyadic weights through the last band with lower endpoint $h\le1/a$. The highest permitted ordinate is at least $\gamma_\ast(h)$, so choosing the first ordinate at or above $\gamma_\ast(h)$ stays within the cutoff. The low bands contribute $O(\sqrt{\epsilon\log(2/a)/a})$. When the smaller rate $u$ is in $[1/a,R]$, the exponential gap at $a$ is at least a constant times $a e^{-aR}\min(1,v-u)$ for $v\ge u$. The mass of this band is $O(a\log(2/a))$. Cauchy–Schwarz gives contribution $O(e^{aR}\sqrt{\epsilon\log(2/a)/a})=O(\log R_\ast/R_\ast)$. The tail is $O(\log R/R)$, which gives the upper order. The necessary height scale for a uniform sharp estimate is consequently $R_\ast^{1/2}$ up to fixed factors.
