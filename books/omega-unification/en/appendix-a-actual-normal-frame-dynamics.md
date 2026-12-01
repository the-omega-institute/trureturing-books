# G.12 Actual Normal Time and Coherent Frame Dynamics

## A positive diffusive limit of the rational waist clock {#ou-waist-log-diffusion}

`MODEL` Use the actual reflection-fixed waist of the revolved arc boundary with two transverse directions. A point is the ray $q(\varphi)=[1+v(\varphi)]$, where $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$, and its body arclength coordinate is $s=f_0\varphi$, with $f_0=(\sqrt2-1)/2$. The normalized spinor is $(1+v)/\sqrt2$. For rational $\varepsilon>0$, conjugate projectively by the rational quaternion $1+\varepsilon k$ or its inverse, each with probability one half. This is a tunable rational connector on the waist and preserves its rational rays. The angular increment is $\pm\delta$ with $\delta=2\arctan\varepsilon$. Its normalized signed endpoint overlap is $(1+\cos\delta)/2=1/(1+\varepsilon^2)$, so the exact logarithmic step clock and the body arc length are

$$
\tau=\log(1+\varepsilon^2),\qquad \ell=f_0\delta.
$$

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

`ARGUED` Pull a regular unit-normal great-circle arc back by the body Gauss map. Its inverse Gauss image is an intrinsic geodesic precisely for meridians and the waist equator. To see this, write $N=(\sin\lambda,\cos\lambda\,v)$ and $r(\lambda)=(\sqrt2\cos\lambda-1)/2$. The imaginary directions of a great circle stay in a fixed plane, so a nonmeridional arc lies in a meridian–angular section. The normal and actual sectional metrics are $d\lambda^2+\cos^2\lambda\,d\varphi^2$ and $d\lambda^2/2+r(\lambda)^2d\varphi^2$, respectively. [Actual normal rotor and regular belt](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor)

Parametrize by unit normal speed and denote the normal Clairaut constant by $p=\cos^2\lambda\,\varphi'$. Put $z=\cos\lambda$. The squared body speed along the inverse arc is
$$
v_B^2=\frac12+\frac{p^2(1-2\sqrt2 z)}{4z^4}.
$$
The square of its body Clairaut reading is
$$
\left(r^2\frac{d\varphi}{d\ell_B}\right)^2
=\frac{p^2(\sqrt2 z-1)^4}{16[z^4/2+p^2(1-2\sqrt2 z)/4]}.
$$
If $p\ne0$ and $z$ varies, this expression cannot be constant on an interval. Its numerator has nonzero cubic and quadratic terms in $z$, and the denominator has neither. A normal great circle with constant latitude is at the waist, since its first coordinate along normal arclength satisfies the unit-circle harmonic equation. When $p=0$ the direction is fixed and the pulled-back path is meridional. Both the meridian and the waist equator satisfy the actual geodesic equations.

For a normal arc starting angularly at latitude $\lambda$, the initial body geodesic curvature, taken positive toward increasing latitude, is
$$
k_g=-\frac{\sin\lambda}{2r(\lambda)^2}.
$$
At that point the normal latitude acceleration is $-\tan\lambda$, and the conversion from normal to actual speed is $r(\lambda)/\cos\lambda$. The body geodesic equation would give latitude acceleration $2r'(\lambda)/r(\lambda)$ in actual arclength. Subtracting this from the converted acceleration and multiplying by the length $1/\sqrt2$ of the latitude coordinate vector yields the displayed curvature. The classification and curvature concern the regular metric. Prescribed inverse-Gauss arcs still realize the exact normal rotors and normal-clock comparisons.

## Equal travel time along intrinsic geodesics {#ou-body-intrinsic-equal-time}

`ARGUED` There are actual one- and two-join routes with equal intrinsic arclength, common endpoints and the full normal-clock product, using the body's own short geodesics. Work in actual Riemannian normal coordinates near the waist, with the meridian as first axis. Let $r_0=(\sqrt2-1)/2$. The squared normal differential at the waist is $G=\operatorname{diag}(2,r_0^{-2},r_0^{-2})$, using the meridian and angular Gauss scales. Write $N_i$ for the Gauss normal at the vertex whose actual coordinate is $\epsilon x_i$. [Gauss scales at an actual right join](appendix-a-arc-body-transport.md#ou-body-normal-right-join)

For a join centered at $j$, divide both the inner product of the two actual geodesic logarithms at $j$ and the normal defect $N_i\cdot N_k-(N_i\cdot N_j)(N_j\cdot N_k)$ by $\epsilon^2$. Denote the quotients by $B_{ijk},G_{ijk}$. They extend smoothly through $\epsilon=0$, because each projected normal difference and each geodesic logarithm vanishes to first order. Their limiting forms are the inner products of $x_i-x_j$ and $x_k-x_j$ in the actual waist metric and in $G$, respectively.

Put $x_B=0$, $x_A=u$, $x_C=v$, $x_D=v+r$. To impose two actual and two normal right joins, set $B_{ABC},G_{ABC},B_{BCD},G_{BCD}$ to zero. Set the endpoint normal defect to zero as well, using
$$
J=\frac{N_A\cdot N_D-(N_A\cdot N_B)(N_B\cdot N_C)(N_C\cdot N_D)}{\epsilon^2}.
$$
Subtracting $G_{ABC}+G_{BCD}$ from $J$ leaves limiting form $u^{\mathsf T}Gr$. Use $u=(u_0,X,0)$, $v=(M,v_1,v_2)$, $r=(r_m,r_1,Y)$ with $M,X,Y>0$. At the reference with all five variables zero, the first two linearized equations are $Mu_0+Xv_1$ and $2Mu_0+r_0^{-2}Xv_1$. The next two are $-Mr_m-Yv_2$ and $-2Mr_m-r_0^{-2}Yv_2$. The last is $r_0^{-2}Xr_1$. The two pairs are invertible because the Gauss scales differ, and the last coefficient is nonzero. The implicit function theorem supplies actual vertices with all five defects zero for sufficiently small $\epsilon>0$. Their three intrinsic leg lengths divided by $\epsilon$ tend to $X,M,Y$.

Keep the actual endpoints of this family fixed at each scale. In the tangent limit let the final leg of a one-join route have angular vector $q$ with $|q|=x$. Orthogonality requires $|q|^2=d_{\rm ang}\cdot q$, where $d_{\rm ang}$ is the angular part of $x_D-x_A$. The length sum tends, after division by $\epsilon$, to $x+\sqrt{M^2+X^2+Y^2-x^2}$. For $X=1$ and $M=Y=1/10$, take the continuous angular family $1/10\le x\le1/2$. With $G_a=r_0^{-2}$, the difference $G_{AKD}-G_a B_{AKD}$ has a nonzero derivative in the meridian coordinate of the corner, since the first leg has meridian component of magnitude $M$. The derivative of $B_{AKD}$ within the angular plane is normal to the circle $|q|^2=d_{\rm ang}\cdot q$ and is nonzero throughout this interval. The implicit function theorem gives a continuous exact family with both right-join conditions at small positive scale. At the two interval endpoints its limiting length sums are $(1+\sqrt{101})/10$ and $(5+\sqrt{77})/10$, on opposite sides of $6/5$. Continuity gives the exact actual length match. All arcs are the unique short geodesics in a strongly convex regular neighborhood.

Consequently both routes share the endpoint normal clock, their coordinate time at a common constant actual speed, and their proper time in the static product spacetime. The remaining transport difference can be measured by calibrating the analyzer with the actual sectional curvatures. At the waist these are $K_m=\sqrt2/r_0$ in meridian planes and $K_a=1/r_0^2$ in the angular plane. Via the Hodge star the curvature operator on oriented areas becomes a positive self-adjoint operator $L$ on axis vectors. Use the unit analyzer axis along $L^{-1}d$, where $d=(M,-X,Y)$ is the linearized endpoint direction. The antisymmetric part of the holonomy of a short geodesic polygon, returned along the direct geodesic, is to leading order $\epsilon^2L$ applied to the oriented area vector of the limiting polygon. This follows by integrating the linear connection in normal coordinates and using its curvature at the waist. The leading analyzer therefore contracts this area vector with $d$. A one-join triangle has zero such contraction. The twice-folded polygon has magnitude $XMY/2$ for the contraction, from the scalar triple product of its independent leg directions. Thus the one-join signal is $o(\epsilon^2)$ and the two-join signal has magnitude $\epsilon^2XMY/(2\|L^{-1}d\|)+o(\epsilon^2)$.

The endpoint normal overlap along the constructed three-leg family decreases from one with a strictly negative quadratic term. The smooth expansion gives a strictly decreasing overlap for sufficiently small positive scale. Choosing the prescribed Cayley overlap $w_\gamma=\gamma/\sqrt{\gamma^2+1/4}$ at a sufficiently high positive zero makes the scale of order $\gamma^{-1}$ and the transport separation of order $\gamma^{-2}$. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Transverse separation with a meridian middle leg {#ou-body-equal-time-transverse-maximum}

`ARGUED` In the intrinsic equal-length family use first-order leg lengths $X,Y$ in the two angular directions and $M$ in the meridian direction. By symmetry exchange the angular directions so $0<Y<X$. Every strict choice $M<(\sqrt X-\sqrt Y)^2$ gives an actual match at sufficiently small scale, using the same one-join implicit-function construction. In the tangent limit its maximum length is $\sqrt{2(M^2+X^2+Y^2)}$, which exceeds $M+X+Y$ precisely in the stated strict range. Its minimum, approached with a vanishing angular leg, is smaller than $M+X+Y$.

Put $R=r_0$, $s=\sqrt{Y/X}$, $m=M/X$ and $k=2R^2$. The endpoint clock and leading transverse separation use the same scale. The clock is asymptotic to $\epsilon^2[M^2+(X^2+Y^2)/(2R^2)]$. The inverse-curvature analyzer has denominator $2\|L^{-1}d\|$, with $\|L^{-1}d\|^2=R^4M^2+R^2(X^2+Y^2)/2$. Using the fixed Cayley calibration $\tau\sim1/(8\gamma^2)$, the coefficient of $\gamma^{-2}$ in the separation is therefore
$$
C(s,m)=\frac{\sqrt2\,R\,m s^2}{8(1+s^4+km^2)^{3/2}} .
$$
It increases strictly with $m$ for $0<m<(1-s)^2$, since $1+s^4>2km^2$ there. The supremum over the meridian component is approached at $m=(1-s)^2$.

On this limiting boundary the derivative in $s$ has the sign of
$$
P(s)=1-2s+(s-2)s^4+k(1+s)(1-s)^4 .
$$
The polynomial is strictly decreasing on $[0,1]$. The derivative of $(s-2)s^4$ is $s^3(5s-8)$, and the derivative of $(1+s)(1-s)^4$ is $-(1-s)^3(3+5s)$. Thus the unique root gives the sharp supremum. Exact rational substitution with outward square-root bounds gives $0.46822469<s_*<0.46822470$ and $0.00209484<C(s_*,(1-s_*)^2)<0.00209486$. The optimizing angular ratio is $Y/X=s_*^2$ and the limiting meridian ratio is $M/X=(1-s_*)^2$. Each coefficient uses a fixed strict design whose length-matching family is taken to small scale.

### A waist-equator construction with tilted outer legs {#ou-body-tilted-intrinsic-equal-time}

`ARGUED` The middle leg can lie on the waist equator. Take its endpoints $N_B,N_C$ on an equatorial great circle of the normal sphere and choose a unit imaginary vector $e$ perpendicular to their two-plane. Let $e_0$ be the unit real direction and choose orthogonal residuals
$$
P=\cos\theta\,e_0+\sin\theta\,e,\qquad
Q=-\sin\theta\,e_0+\cos\theta\,e.
$$
Use consecutive normal angles $A\epsilon,B\epsilon,C\epsilon$ and take $N_A=\cos(A\epsilon)N_B+\sin(A\epsilon)P$ and $N_D=\cos(C\epsilon)N_C+\sin(C\epsilon)Q$. For positive fixed $A,B,C$, all four vertices are regular at sufficiently small scale. The two outer intrinsic short geodesics lie in the meridian–angular sections with underlying imaginary planes $\operatorname{span}\{N_B,e\}$ and $\operatorname{span}\{N_C,e\}$. Each section is the fixed locus of reflection in that plane and is totally geodesic. Its tangent at the join is perpendicular to the middle equatorial geodesic. Thus both actual joins are right. The two local normal joins are right too, and $P\perp Q$ gives the full endpoint cosine product.

In the actual tangent-plane limit put $R=r_0$ and let $M,U$ be the magnitudes of the net meridian and angular displacements divided by $\epsilon$. Then
$$
\begin{aligned}
M&=|A\cos\theta+C\sin\theta|/\sqrt2,\
U&=R\sqrt{B^2+(C\cos\theta-A\sin\theta)^2},\
T&=\sqrt{A^2\cos^2\theta/2+R^2A^2\sin^2\theta}
   +RB+\sqrt{C^2\sin^2\theta/2+R^2C^2\cos^2\theta}.
\end{aligned}
$$
Here $T$ is the limiting three-leg intrinsic length sum divided by $\epsilon$. Choose $A=1$, $B=97/100$, $C=8/5$, $\cos\theta=12/13$, and $\sin\theta=5/13$. Direct bounds give $M>U>0$ and $\sqrt{M^2+U^2}<T<M+U$. The one-join family with angular leg length between zero and $U$ gives two interior settings whose limiting lengths bracket $T$. Its two right conditions lift by the same implicit function argument since the meridian displacement is nonzero, so it supplies an intrinsic right join with exactly the three-leg length at each sufficiently small scale. The common endpoint clock and common travel speed then give equal coordinate and proper durations.

The absolute determinant of the three first-order legs in the physical waist frame is $ABCR^2/\sqrt2$. The endpoint clock obeys $\tau\sim\epsilon^2(A^2+B^2+C^2)/2$, and the inverse-curvature analyzer has $\|L^{-1}d\|^2=R^4M^2+R^2U^2/2$. Thus at the same Cayley calibration the two-join separation has leading coefficient
$$
\frac{ABCR^2}{8\sqrt2(A^2+B^2+C^2)\sqrt{R^4M^2+R^2U^2/2}}
$$
on the $\gamma^{-2}$ scale. For the stated rational-angle choice it lies in $(0.02031667,0.02031669)$. This exceeds the meridian-middle-leg optimum within that family.

This coefficient simplifies to $ABC/[8(A^2+B^2+C^2)^{3/2}]$, since $2M^2+U^2/R^2=A^2+B^2+C^2$. The same formula holds for any fixed near-waist three-leg design with a full normal cosine product and the curvature-calibrated analyzer. In a positively curved hypersurface, write $S$ for the shape operator in a principal orthonormal frame. The Gauss curvature operator on axes is $L=(\det S)S^{-1}$. Applying $S$ to the three physical leg vectors gives their leading normal vectors, which are mutually orthogonal by the full product law. Their determinant gains $\det S$, while $\|L^{-1}d\|=\|Sd\|/\det S$. The two factors cancel. Hence $1/(24\sqrt3)$ is a universal coefficient bound at fixed clock, by arithmetic–geometric mean. The equality condition requires three equal normal leg angles, together with feasibility of the actual equal-length comparison.

Equal normal leg angles fail the leading actual length test. In a fully multiplicative three-leg route the three leading normal legs are mutually orthogonal. Orthogonality also in the actual metric at both joins forces either a pure meridian middle leg or a pure angular middle leg. Indeed a nonzero meridian component in the middle forces both outer legs into the angular plane, whose two orthogonal directions then force the middle to be meridional. With equal normal angles and meridian middle leg, the angular actual lengths are equal, and the strict failure follows from the preceding threshold.

For an angular middle leg and equal unit normal lengths, let $h=1/\sqrt2$ and $t=\sin(2\theta)$. The three-leg actual length and the two displacement magnitudes in the tangent limit become
$$
T(t)=R+\sqrt{h^2+R^2+\sqrt{4h^2R^2+(h^2-R^2)^2t^2}},\qquad
M(t)=h\sqrt{1+t},\qquad U(t)=R\sqrt{2-t}.
$$
For $0\le t\le1$ we have $M>U$. The largest one-join length is $M+U$. Split $[0,1]$ into 128 equal cells and bound $T$ from below at each left endpoint. Bound $M$ from above at the right endpoint and $U$ at the left endpoint. Outward rational square-root bounds give $T-(M+U)>0.03$ on every cell. For a negative $t$ with $M>U$, the upper length $M(t)+U(t)$ is at most $M(-t)+U(-t)$, by the difference-of-square-roots formula and $h>R$. When $M\le U$ the upper length is at most $2\sqrt3 R<h+2R\le T$. This exhausts all orientations. The feasible limiting designs, with the sum of squared normal lengths fixed, form a closed subset of the compact set of lengths and orthogonal orientations. It excludes equal normal lengths, so its optimal leading coefficient is strictly below $1/(24\sqrt3)$.

### An enclosure for the best waist design {#ou-body-intrinsic-waist-global-enclosure}

`ARGUED` For the curvature-calibrated analyzer, the supremum of the leading Cayley coefficient over the fully multiplicative near-waist equal-time designs lies in $(0.02032502,0.02032510)$. The strict feasible lower bound uses the angular middle leg. Normalize the shorter outer normal length to one, and call the longer one $c\ge1$ and the middle one $b>0$. Put $x=\cos\theta$, $s=\sin\theta$ with $x,s\ge0$, and write $h=1/\sqrt2$, $R=h-1/2$, and $e=R/h$. Up to reflections and exchanging outer legs, the two meridian sign choices give the same three-leg length
$$
T=h\sqrt{x^2+e^2s^2}+Rb+ch\sqrt{s^2+e^2x^2},
$$
with displacement magnitudes
$$
(M,U)=
\begin{cases}
\bigl(h(x+cs),R\sqrt{b^2+(cx-s)^2}\bigr),\quad &\text{aligned},\\
\bigl(h|x-cs|,R\sqrt{b^2+(cx+s)^2}\bigr),\quad &\text{opposite}.
\end{cases}
$$
The maximal competing one-join length in the tangent limit is $M+U$ for $M\ge U$ and $\sqrt{2(M^2+U^2)}$ for $M\le U$. The lower end of its range is $\sqrt{M^2+U^2}$. These length conditions follow from the common-angle calculation above, and a strict bracket lifts to the intrinsic geodesic configurations.

The coefficient to enclose is $bc/[8(1+b^2+c^2)^{3/2}]$. Outside $1\le c\le2$ and $1/2\le b\le2$, maximizing analytically over the other length gives the upper bound $(2/5)/(12\sqrt3)$. Within this box the aligned case has $M>U$ because $x+cs\ge1$ and $U\le\sqrt8R<h$. Write $D=\sqrt{x^2+e^2s^2}+c\sqrt{s^2+e^2x^2}-x-cs$. The feasibility inequality has the equivalent upper cap
$$
b\le\frac{e(cx-s)^2}{2D}-\frac{D}{2e}.
$$
Indeed $D>0$ and squaring $D+eb\le e\sqrt{b^2+(cx-s)^2}$ gives the cap. Rationalizing the two differences in $D$ gives $D\ge e^2/2$. For fixed $c$, the coefficient increases in $b$ until $\sqrt{(1+c^2)/2}$, so the minimum of that value, the cap and the upper box edge is enough to bound this case.

Bisect the longest interval in the $c,s$ box for the aligned case and in the $c,s,b$ box for the opposite case. Discard cells above the length limit or below the target coefficient. Use exact dyadic interval arithmetic with outward square roots. In cells where the aligned cap controls, a centered estimate uses the first partial derivatives in $c,s$. The replay verifies the upper bound with 8,637 aligned cells and 5,131 opposite cells. The meridian middle leg already has a smaller bound.

For the lower witness take $c=8063/5000$, $b=98583/100000$, and $\tan(\theta/2)=201/1000$ with aligned signs. The replay verifies $M>U$ and $\sqrt{M^2+U^2}<T<M+U$ with outward bounds. Its coefficient exceeds $0.02032502$. Run `python3 books/omega-unification/replay/intrinsic-waist-design.py` from the repository root to reproduce the bounds.

### The unique maximizing waist shape {#ou-body-intrinsic-waist-maximizing-shape}

`ARGUED` Up to the reflections, exchange and scale used above, the unique maximizing limiting shape has aligned meridian signs and saturates $T=M+U$. Its normalized parameters satisfy
$$
\begin{aligned}
1.612565231464&<c_*<1.612565231467,\\
0.386359355248&<s_*<0.386359355251,\\
0.98579857042&<b_*<0.98579857045 .
\end{aligned}
$$
The optimal coefficient lies in $(0.02032509493820270,0.02032509493820285)$.

To localize the optimum, rerun the upper-bound search against the strict feasible lower bound $0.02032502$. In the aligned search keep the rectangle $[1.605,1.620]\times[0.380,0.394]$ in $(c,s)$. The replay excludes every aligned cell outside it and every opposite-sign cell. Inside the rectangle, the length cap $b_{\max}(c,s)$ lies strictly between $1/2$ and $\min(2,\sqrt{(1+c^2)/2})$. Hence the coefficient is still strictly increasing in $b$ when it reaches the cap. Write $F(c,s)$ for the coefficient evaluated there.

Outward interval differentiation on a $24\times24$ subdivision bounds the negative Hessian of $F$ below by $0.0056 I$. The replay takes the rational center $q=(1.612565231465483,0.386359355249521)$ and radius $r=2\times10^{-12}$. The ball lies inside the rectangle, and $2\|\nabla F(q)\|<0.0056r$. Strong concavity then gives $F(q+v)<F(q)$ for $\|v\|=r$, so the ball contains an interior stationary point. Strict concavity makes it the unique maximizer on the whole rectangle. The same curvature bound places it within $\|\nabla F(q)\|/0.0056$ of $q$ and bounds the increase in coefficient by $\|\nabla F(q)\|^2/(2\cdot0.0056)$.

At the cap, $M,U>0$ and $\sqrt{M^2+U^2}<M+U$. With all other parameters held fixed, a sufficiently small reduction of $b_*$ gives $\sqrt{M^2+U^2}<T<M+U$. The resulting strict designs lift to intrinsic equal-time geodesic comparisons and their coefficients approach the boundary value. Thus the stationary point gives the supremum for the intrinsic families as well as the unique maximizing shape of the closed limiting problem.

### The finite-scale length cap for the optimal tilt {#ou-body-intrinsic-waist-finite-cap}

`ARGUED` Fix the normalized tilt $c_*,s_*$ and use the exact tilted three-leg vertices above with normal angles $\epsilon,b\epsilon,c_*\epsilon$. For sufficiently small positive $\epsilon$, the local equal-length threshold is
$$
b_\epsilon=b_*-\nu\epsilon^2+O(\epsilon^4),\qquad
0.65338161<\nu<0.65338162 .
$$
Here $b_*$ is the tangent length cap from the unique maximizing shape. At $b=b_\epsilon$ a one-join route matches the three-leg length. Nearby lower values admit strict brackets, and nearby upper values give no matching intrinsic one-join route.

Write $c=c_*$, $s=s_*$, $x=\sqrt{1-s^2}$, $a=x$, $d=cs$, $A=s$, $D=cx$, and $k=\sqrt{b^2+(D-A)^2}$. The endpoint latitudes are $a\epsilon+O(\epsilon^3)$ and $-d\epsilon+O(\epsilon^3)$. Their imaginary unit directions subtend $k\epsilon+\ell_3\epsilon^3+O(\epsilon^5)$, where
$$
\ell_3=\frac{(D-A)(c^3xs^2-sx^2)/3-b^2(A^2+AD+D^2)/6}{k}.
$$
Indeed the two outer azimuths along their angular sections are $\arctan(s\tan\epsilon)$ and $\arctan(x\tan(c\epsilon))$. The cosine of their resulting angular displacement equals the cosine of the difference of these azimuths plus their cosine product times $\cos(b\epsilon)-1$. Expanding the endpoint latitudes $\arcsin(x\sin\epsilon)$ and $-\arcsin(s\sin(c\epsilon))$ gives the meridional length coefficient $m_3=-h(xs^2+s x^2c^3)/6$.

Since $M>U$, the two tangent maximizers have a whole angular leg and a meridian leg, in either order. The scaled corner of any candidate of comparable length stays bounded. Any sequence of corners approaching the tangent maximum must therefore approach one of these two maximizers. Near each maximizer, the implicit function theorem for the two right-join equations leaves a smooth curve of scaled corners. The free coordinate is the component perpendicular to the angular great circle of the endpoints. The derivative of the angular-law equation in the in-plane angular corner coordinate is nonzero because $k>0$. The meridional equation is independent because the two metrics have distinct meridional-to-angular ratios and $a+d>0$. Reflection across the section makes the length even in the free coordinate. At zero scale its length has a strictly negative second derivative there, since the length is increasing as the angular leg approaches $U$ and the angular leg has a strict quadratic maximum at $U$. Thus each local maximum stays in the section for small positive scale.

Consider the branch with final angular leg in the tangent limit. Use longitude zero for the left endpoint. Write the latitude of the corner as the final latitude plus $v\epsilon^3$ and its longitude as $w\epsilon^3$, to cubic order. The actual and normal latitude Christoffel symbols in the angular direction are $R\lambda/h+O(\lambda^3)$ and $\lambda+O(\lambda^3)$, respectively. The cubic corner corrections satisfy
$$
h^2(a+d)\left(-v-\frac{R}{h}\frac{dk^2}{2}\right)-R^2kw=0,
\qquad
(a+d)\left(-v-\frac{dk^2}{2}\right)-kw=0 .
$$
These follow by taking the two inner products of geodesic logarithms at the corner to order $\epsilon^4$. In particular $v=-Rdk^2/[2(h+R)]$ and $w=-h(a+d)dk/[2(h+R)]$. The first leg's cubic contribution is $m_3-hv$. The second contributes $R(\ell_3-w)-hd^2k/2$, using the expansion of the angular radius $h\cos\lambda-1/2$. Reversing the route exchanges the endpoint magnitudes $a$ and $d$. The cubic coefficient on branch $t\in\{a,d\}$ is therefore
$$
J_3(t)=m_3+R\ell_3-\frac{ht^2k}{2}
       +\frac{hRt k(k+a+d)}{2(h+R)}.
$$

For the three-leg route the middle leg is an exact waist geodesic, with zero cubic term. For an outer normal angular parameter $z$, the latitude and azimuth are $\arcsin(p\sin z)$ and $\arctan(q\tan z)$ with $p^2+q^2=1$. Expanding the speed in the actual metric gives the cubic length coefficient $p^2q^2(2R^2-Rh-h^2)/(6\sqrt{h^2p^2+R^2q^2})$. It is also the cubic coefficient of the intrinsic distance. In local latitude and longitude coordinates the metric has no linear term at the waist. The two paths agree to first order, and the cross term from a cubic change of path with fixed endpoints integrates to zero against the constant leading velocity. Summing the outer contributions gives
$$
T_3=\frac{x^2s^2(2R^2-Rh-h^2)}6
\left(\frac1{\sqrt{h^2x^2+R^2s^2}}+
\frac{c^3}{\sqrt{h^2s^2+R^2x^2}}\right).
$$

At $b=b_*$ the replay encloses $J_3(a)-T_3$ in $(-0.179629,-0.179627)$ and $J_3(d)-T_3$ in $(-0.045054,-0.045053)$. Both branches are shorter than the three-leg route, and the $d$ branch has the larger length. Reflection of latitude and signed longitude under $\epsilon\mapsto-\epsilon$ makes the scaled lengths even analytic functions. The length gap divided by $\epsilon$ has leading derivative $R(b_*/k-1)<0$ in $b$. The implicit function theorem now gives the displayed threshold with $\nu=(T_3-J_3(d))/[R(1-b_*/k)]$. An interior angular setting with smaller tangent length stays below the three-leg sum. Together with the smooth local maximum, this gives the stated bracketing and the exact match at the threshold. At a large RH zero the same result applies after Cayley calibration, since the positive scale still satisfies $\epsilon^2\sim1/[4(1+b_*^2+c_*^2)\gamma^2]$.

### The next Cayley term in the normal transport readout {#ou-body-intrinsic-waist-cayley-correction}

`ARGUED` For the angular-middle equal-time designs above, the maximum normal-sphere transverse readout at the Cayley overlap of a large positive RH ordinate satisfies
$$
\chi_{\max}(\gamma)=C_*\gamma^{-2}-B_*\gamma^{-4}+O(\gamma^{-6}),
\qquad
0.00291316702<B_*<0.00291316703 .
$$
The leading coefficient $C_*$ agrees with the curvature-calibrated leading coefficient. Here the measured transport is the exact spherical transport of the vertex normals. The vertices and travel times still arise from the intrinsic body geodesics. [Spherical transverse analyzer](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

Set $S=1+b_*^2+c_*^2$ and $P=1+b_*^4+c_*^4$. At $c_*,s_*$ the finite-scale length cap gives $b=b_*-\nu\epsilon^2+O(\epsilon^4)$, and the clock is
$$
-\log(\cos\epsilon\cos(b\epsilon)\cos(c_*\epsilon))
=\tfrac12 S\epsilon^2+(P/12-b_*\nu)\epsilon^4+O(\epsilon^6).
$$
The Cayley overlap gives clock $\gamma^{-2}/8-\gamma^{-4}/64+O(\gamma^{-6})$. The determinant of the four normals has absolute value $\sin\epsilon\sin(b\epsilon)\sin(c_*\epsilon)$, and the angular endpoint separation has sine $1/\sqrt{4\gamma^2+1}$. Dividing that determinant by twice this sine and substituting the clock gives
$$
C_*=\frac{b_*c_*}{8S^{3/2}},\qquad
B_*=C_*\left(\frac5{48}+\frac{P}{16S^2}
          +\frac{\nu(S-3b_*^2)}{4b_*S^2}\right).
$$
The last term accounts for the intrinsic equal-time constraint. Its contribution to $B_*$ lies in $(0.00026691279,0.00026691281)$ by the same interval replay.

To see why reoptimizing the shape leaves these two coefficients intact, normalize the three normal angles by their Euclidean norm. These ratios and the angular orientation belong to a compact set, allowing vanishing leg ratios at its boundary. The exact product clock sends the norm to zero uniformly, and the normalized readout converges uniformly to the leading coefficient. Any sequence of intrinsic matches with nonzero limiting coefficients has a tangent match after passing to a subsequence. Indeed the scaled corner stays bounded and the exact right-join and length equations reduce to their tangent equations. Thus the unique limiting optimum forces every maximizing sequence to approach $(c_*,s_*,b_*)$. Nearby, the same implicit functions give a smooth finite length cap at fixed $\gamma^{-2}$, with the same longer branch. The exact readout increases in $b$ up to the cap by continuity of its strict leading derivative. On the cap the scaled readout is a smooth perturbation of $F(c,s)$ with parameter $\gamma^{-2}$. Its critical point moves by $O(\gamma^{-2})$ by the invertible Hessian of $F$, and strict concavity persists locally. Because the first derivatives of $F$ vanish at $(c_*,s_*)$, this displacement changes the scaled readout only by $O(\gamma^{-4})$.

The one-join normal transport readout vanishes exactly. With additive error bounded by $\eta$ on each of two readings, deterministic separation therefore holds exactly when $\eta<\chi_{\max}(\gamma)/2$ for the maximizing pair. At equality the readings can coincide at their midpoint.

### Actual and normal transport separate at the next order {#ou-body-intrinsic-waist-actual-quartic}

`ARGUED` Use the exact finite-scale equal-time pair at the fixed tilt $c_*,s_*$ and the Cayley overlap of a large positive RH ordinate. At the waist vertex $B$, register the unit analyzer along the inverse-curvature axis of the limiting endpoint displacement. In the meridian and two angular coordinates this axis is
$$
u=\frac{(-x-c_*s_*,\ b_*,\ c_*x-s_*)}{\sqrt{1+b_*^2+c_*^2}},\qquad x=\sqrt{1-s_*^2}.
$$
Carry that axis and the oriented transverse frame from $B$ to $A$ along the intrinsic edge. Compare the two transported frames after returning along the same direct geodesic from $D$ to $A$. Their absolute antisymmetric readout difference satisfies
$$
\Delta_{\mathrm{body}}(\gamma)=C_*\gamma^{-2}-B_{\mathrm{body}}\gamma^{-4}+O(\gamma^{-6}),
\qquad 0.0013631012<B_{\mathrm{body}}<0.0013631017 .
$$
In this registration the one-join loop itself has a nonzero quartic readout with signed coefficient in $(0.0026087133,0.0026087136)$. The corresponding normal loop has zero transverse readout. The leading separation agrees in the two instruments, and at order $\gamma^{-4}$ the normal instrument has a larger loss by a coefficient in $(0.0015500653,0.0015500660)$.

For the calculation, represent an actual tangent by its meridian coordinate $m$ and its angular vector $v$ in the unit-sphere tangent at the registered angular direction $n$. Both components use physical orthonormal lengths. For an edge with angular endpoints $n_0,n_1$, the angular great circle gives a totally geodesic meridian section. The perpendicular angular direction is parallel along that section. Its two in-plane frame vectors have connection rotation angle $\phi=\int\sin\lambda\,dr$, where $r$ is signed angular arclength along the unit great circle. Let $p_0,p_1$ be the initial and final angular headings, consistently oriented with $r$, and $H$ be the ordinary spherical short-arc transfer. The actual edge sends
$$
(m,v)\longmapsto
\bigl(m\cos\phi-(v\cdot p_0)\sin\phi,\
      Hv+p_1[m\sin\phi+(v\cdot p_0)(\cos\phi-1)]\bigr).
$$
For example, with $\xi=n_0\times n_1$ the spherical transfer is $Hv=v+\xi\times v+\xi\times(\xi\times v)/(1+n_0\cdot n_1)$. These expressions identify all transfers in a common ambient angular space.

Write the endpoint latitudes as $\lambda_i=\epsilon l_i+\epsilon^3 j_i+O(\epsilon^5)$ and signed angular displacement as $k\epsilon+k_3\epsilon^3+O(\epsilon^5)$. Put $\bar l=(l_0+l_1)/2$ and $\bar j=(j_0+j_1)/2$. The coefficient of $\epsilon^2$ in $\phi$ is $k\bar l$ and the coefficient of $\epsilon^4$ is
$$
k\bar j+k_3\bar l+\frac{R}{12h}k^3\bar l
  +\frac{h}{6R}k(l_1-l_0)^2\bar l
  -\frac{k}{24}(l_0^3+l_0^2l_1+l_0l_1^2+l_1^3).
$$
To obtain it, parameterize the short geodesic affinely on $[0,1]$ with leading latitude $l(t)=l_0+(l_1-l_0)t$ and leading angular velocity $k$. The cubic corrections with zero endpoint values have second derivatives $-Rk^2l(t)/h$ in latitude and $2hk(l_1-l_0)l(t)/R$ in angular arclength, by the geodesic equation. Integrating $\sin\lambda\,dr$ gives the formula. It includes the edge from $A$ to the one-join corner, whose angular displacement starts at cubic order.

The replay inserts the cubic endpoint and corner expansions, including $b=b_*-\nu\epsilon^2+O(\epsilon^4)$, and composes the edge transfers through degree four. It reads the antisymmetric part in the registered waist frame and substitutes the Cayley clock expansion. Simultaneous reversal of latitude and both angular coordinates fixes the waist vertex and acts there as minus the identity. It conjugates the loops at opposite signs of $\epsilon$, so the registered matrices are even in $\epsilon$. This gives the stated remainder after clock substitution. Run `python3 books/omega-unification/replay/intrinsic-waist-holonomy.py` from the repository root to reproduce the interval bounds.

### Sharp loss under a common analyzer axis error {#ou-body-intrinsic-waist-analyzer-cone}

`ARGUED` On the same intrinsic equal-time pair, let $V(\gamma)$ be the antisymmetric rotation vector of the difference between the one-join and two-join loops in the waist frame. The calibrated signed gap is $u\cdot V(\gamma)>0$ for sufficiently large $\gamma$. Suppose both route readings use one common unit axis within an angle $\alpha\in[0,\pi/2]$ of $u$. The smallest possible absolute gap is exactly
$$
\max\bigl(0,(u\cdot V)\cos\alpha-\|V-(u\cdot V)u\|\sin\alpha\bigr).
$$
Indeed the adverse transverse component of the axis points opposite the transverse part of $V$. As the tilt varies from zero to $\alpha$, the signed gap varies continuously from $u\cdot V$ down to the displayed value before truncation. With additive error at most $\eta$ on each report, certain separation holds exactly when twice $\eta$ is smaller than this gap.

Write $a=x$, $d=c_*s_*$, $A=s_*$, $D=c_*x$, and $S=1+b_*^2+c_*^2$. In the meridian and two angular waist directions the vector term is
$$
V(\gamma)=\gamma^{-2}W+O(\gamma^{-4}),\qquad
W=-\frac{(b_*(D+A),\ aA+2dA-dD,\ 2b_*d)}{8S}.
$$
For the two-join loop the leading oriented area is half the sum of the crosses of the consecutive vertex positions $C,D$ and $D,A$, taking $B$ as origin. For the one-join loop the tangent corner is $(-hd,0,RA)$, and its triangle area is half the cross of the corner and endpoint displacements from $A$. Applying the waist curvature operator and the scale $\epsilon^2\sim\gamma^{-2}/(4S)$ to their difference gives $W$. Its projection onto $u$ is $C_*$, and the interval replay gives
$$
0.05718985109<P_\perp<0.05718985112,\qquad
P_\perp=\|W-C_*u\| .
$$

At the critical calibration scale $\alpha=\kappa\gamma^{-2}$ with fixed $\kappa\ge0$, the guaranteed gap is
$$
C_*\gamma^{-2}-(B_{\mathrm{body}}+\kappa P_\perp)\gamma^{-4}+O(\gamma^{-6}).
$$
Relative to the ideal normal readout, the actual readout retains its fourth-order advantage exactly when $\kappa<(B_*-B_{\mathrm{body}})/P_\perp$ at this order. The crossover is in $(0.02710385,0.02710387)$. This quantifies the resolution lost when the common linear readout axis is perturbed.

### The obstruction to tilted joins away from the waist {#ou-body-intrinsic-nonwaist-obstruction}

`ARGUED` Consider shrinking intrinsic three-leg routes converging to a regular latitude $\lambda_0$ of the body. Require both joins to be right in the actual and round normal metrics, and require the endpoint normal overlap to be the full product of the three consecutive overlaps. If the leading middle leg is angular and both leading outer legs have nonzero meridional components, then $\lambda_0=0$. A strictly feasible tangent length bracket alone can occur away from the waist, so it is necessary to retain both right-join equations beyond their tangent limits.

The actual and normal metrics have the forms $a_i^2d\lambda^2+r_i(\lambda)^2g_{S^2}$, with $(a_1,r_1)=(h,h\cos\lambda-1/2)$ and $(a_2,r_2)=(1,\cos\lambda)$. At the first join vertex $B$, use angular geodesic coordinates on the unit sphere and write $(\delta_A,y_A)$ and $(\delta_C,y_C)$ for the latitude and angular increments toward $A,C$. Use a scale $\epsilon$ with $\delta_A/\epsilon$ tending to a nonzero limit, $\delta_C=o(\epsilon)$ and $|y_C|/\epsilon$ tending to a positive limit. Both right conditions imply $y_A\cdot y_C=o(\epsilon^2)$.

Let $k_i=a_i^2/r_i^2$ and $\Gamma_i=-r_i r_i'/a_i^2$. For the logarithm of a geodesic with coordinate increment $(\delta,y)$, the latitude component is $\delta+\Gamma_i|y|^2/2+O(\epsilon^3)$ and the angular component is $y+(r_i'/r_i)\delta y+O(\epsilon^3)$. Divide each right-join inner product by $r_i^2$ and subtract the normal equation from the actual one. The common leading angular dot product cancels. Its correction is $o(\epsilon^3)$ by the leading right angle. Since $\delta_C=o(\epsilon)$, the remaining relation is
$$
0=(k_1-k_2)\delta_A\delta_C
  +\tfrac12(k_1\Gamma_1-k_2\Gamma_2)\delta_A|y_C|^2+o(\epsilon^3).
$$
Dividing by $\delta_A$, and using $k_1>k_2$, yields
$$
\delta_C=-\frac{\sin\lambda_0}{2(h/r_1(\lambda_0)+\sec\lambda_0)}|y_C|^2+o(\epsilon^2).
$$
At the other join $C$ the same computation applies with the nonzero meridional outer leg toward $D$ and the middle step toward $B$. The angular length $|y_C|$ is the same in either direction. The latitude increment changes sign, while the coefficient on the right has the same limit. Adding the two equations forces $\sin\lambda_0=0$, so the limiting regular latitude is the waist.

For an explicit tangent comparison, take $\cos\lambda_0=4/5$, $\sin\lambda_0=3/5$, and three equal leading normal lengths with $x=24/25$, $s=7/25$. Replace the waist angular metric scale by $R_{\mathrm{eff}}=r_1(\lambda_0)/\cos\lambda_0$. The same tangent formulas give $M>U>0$ and $\sqrt{M^2+U^2}<T<M+U$, with upper margin in $(0.00168,0.00169)$. The replay verifies this bracket. The nonzero cubic obstruction shows why these tangent lengths do not lift to simultaneous right joins at that latitude.

At every fixed nonzero regular latitude the leading design must therefore have one pure meridional leg and two pure angular legs if its transverse coefficient is nonzero. If the middle leg has a meridional component, the difference of the two tangent inner products makes both outer legs angular. Their mutual normal orthogonality then makes the middle leg purely meridional. If the middle leg is angular, the obstruction gives a purely angular outer leg, so normal orthogonality makes the remaining leg purely meridional. For the positive angular lengths $X>Y$ and meridional length $M$, the tangent length inequality still gives $M\le(\sqrt X-\sqrt Y)^2$, irrespective of order. Put $s=\sqrt{Y/X}$, $m=M/X$ and $e_{\mathrm{eff}}=R_{\mathrm{eff}}/h$. The curvature-calibrated leading coefficient is
$$
\frac{e_{\mathrm{eff}}m s^2}{8(1+s^4+e_{\mathrm{eff}}^2m^2)^{3/2}}.
$$
It increases in $e_{\mathrm{eff}}$ throughout the allowed range since $1+s^4>2e_{\mathrm{eff}}^2m^2$. The waist maximizes $e_{\mathrm{eff}}$. Thus the pure-leg coefficient at nonzero regular latitude is at most the meridian-middle waist bound $0.00209486$. The larger tilted optimum over families approaching a regular point can occur only at the waist.

### The middle leg lies exactly on the waist {#ou-body-intrinsic-waist-middle-rigid}

`ARGUED` For a shrinking tilted family satisfying the two pairs of right joins above, both vertices of its angular middle leg have latitude zero at every sufficiently small scale. Here both leading outer legs have nonzero meridional components, and the middle angular length is nonzero at leading order. Full normal orthogonality then gives nonzero leading angular components for both outer legs as well.

Write the middle endpoint latitudes as $\lambda_B,\lambda_C$, their difference as $\Delta=\lambda_C-\lambda_B$, and their angular separation as $\beta$. The previous obstruction gives $\lambda_B,\lambda_C\to0$. The leading angular direction of the middle leg gives $\Delta=o(\beta)$. In each of the two metrics, the angular projection of the short geodesic follows the same angular great circle by reflection symmetry and conservation of angular momentum. Let $t$ run from zero to one along this circle at constant angular coordinate speed. The geodesic latitude graph satisfies
$$
\lambda_{tt}=\beta^2\frac{r_i r_i'}{a_i^2}
               +2\frac{r_i'}{r_i}\lambda_t^2.
$$
Put $L=|\lambda_B|+|\lambda_C|$ and $d_1=R/h$, $d_2=1$, which are the negatives of the derivatives at zero of $r_i r_i'/a_i^2$. The two endpoint derivatives of the graph obey
$$
\begin{aligned}
P_i^B&=\Delta+\beta^2d_i(\lambda_B/2+\Delta/6)+o(\beta^2L),\\
P_i^C&=\Delta-\beta^2d_i(\lambda_B/2+\Delta/3)+o(\beta^2L).
\end{aligned}
$$
For the remainder, the graph boundary problem depends analytically on $\beta^2,\lambda_B,\lambda_C$ near zero by shooting, since at zero the derivative of terminal latitude with respect to initial slope is one. It is odd under simultaneous reversal of both endpoint latitudes. At $\beta=0$ integration gives $\lambda_t$ proportional to $r_i(\lambda)^2$, and $r_i'/r_i=O(L)$ along this solution, giving $\Delta+O(L\Delta^2)$ at both endpoints. The linearization in the endpoint latitudes solves $\lambda_{tt}+\beta^2d_i\lambda=0$. Its endpoint derivatives give the displayed coefficients with remainder $O(\beta^4L)$. The nonlinear terms that also vanish at $\beta=0$ are $O(\beta^2 L^3)$ by oddness and analyticity. These bounds give the stated remainders even when the endpoint latitudes are much smaller than the angular scale.

At each join, divide the actual and normal geodesic inner products by their angular speed products and their respective squared angular radii. The common angular cosine cancels. The two remaining equations are $K_B P_1^B=P_2^B$ and $K_C P_1^C=P_2^C$. Each $K_j$ is the ratio of the squared meridional-to-angular metric factors times the ratio of the actual and normal outer latitude slopes per unit angular displacement at that join. The outer slopes have the same nonzero first-order ratio in the latitude and angular coordinates, so both $K_j$ tend to $h^2/R^2$. The reversal of the middle direction at $C$ contributes the same sign to both metrics.

If $L>0$ along a sequence of shrinking routes, the first equality and $K_B-1>0$ give $\Delta=O(\beta^2L)$. Divide the two equalities by $K_B-1$ and $K_C-1$ respectively, and subtract to remove $\Delta$. Both coefficients $(K_jd_1-1)/(K_j-1)$ tend to $(h/R+1)^{-1}>0$. The result forces $\lambda_B=o(L)$ and hence $\lambda_C=o(L)$, a contradiction. This proves exact waist registration of the middle leg. There the two normal outer residuals in the complement of the middle plane recover the tilted construction above.

### The sharp leading value at each regular latitude {#ou-body-intrinsic-regular-latitude-optimum}

`ARGUED` At a fixed nonzero regular latitude $\lambda_0$, the pure-leg upper bound above is sharp. Take a meridional middle leg and positive transverse angular lengths $X,Y$. In actual normal coordinates the Gauss differential squared at the base point has diagonal $(h^{-2},R_{\mathrm{eff}}^{-2},R_{\mathrm{eff}}^{-2})$. These scales are distinct throughout the regular band. The five-constraint construction for two actual and two normal right joins therefore has the same invertible Jacobian blocks as at the waist, with this local angular scale. It supplies the exact three-leg route with prescribed leading pure legs and full normal overlap product. The one-join corner construction also uses only the two different scales and the nonzero leading meridian displacement. Thus every strict tangent bracket for $M<(\sqrt X-\sqrt Y)^2$ lifts at this latitude.

For $e=R_{\mathrm{eff}}/h$, let $s_e$ be the unique root in $(0,1)$ of
$$
1-2s+(s-2)s^4+e^2(1+s)(1-s)^4=0.
$$
Differentiating the pure-leg coefficient on the limiting length cap gives this polynomial as its derivative sign. As in the waist meridian case, its derivative is strictly negative, and its values at zero and one have opposite signs. The sharp leading value is the coefficient at $s=s_e$ and $m=(1-s_e)^2$, approached by strict designs. It decreases strictly as $|\lambda_0|$ increases because the coefficient increases strictly with $e$ and $R_{\mathrm{eff}}=h-1/(2\cos\lambda_0)$ decreases. The limit as nonzero latitudes tend to zero is the meridian-middle waist value in $(0.00209484,0.00209486)$. At zero latitude the tilted branch is feasible and gives the larger value in $(0.02032509493820270,0.02032509493820285)$. These are limits of families approaching regular points.

### The optimal tilt shifts at finite Cayley scale {#ou-body-intrinsic-waist-optimal-tilt-shift}

`ARGUED` Write $z=\gamma^{-2}$ and maximize the exact normal transverse readout at fixed $z$ in the angular-middle intrinsic equal-time family. The maximizing tilt has
$$
\begin{aligned}
c(z)&=c_*+u_c z+O(z^2),& 0.0107754515&<u_c<0.0107754520,\\
s(z)&=s_*+u_s z+O(z^2),& -0.0179171483&<u_s<-0.0179171479 .
\end{aligned}
$$
Thus the longer outer normal leg grows relative to the shorter one, and the angular tilt decreases.

Near the limiting maximizer let $F(c,s)$ denote the leading coefficient on the tangent length cap, and $B(c,s)$ the normal readout's quartic loss on the corresponding finite-scale cap. The longer one-join branch has the same order throughout this neighborhood, so the formulas for the cubic length gap, the retreat and the quartic loss all extend smoothly in $c,s$. The scaled exact readout is $F(c,s)-z B(c,s)+O(z^2)$ there. The first derivative of its stationarity equation in $z$ gives
$$
\begin{pmatrix}u_c\\u_s\end{pmatrix}
=\bigl[\nabla^2 F(c_*,s_*)\bigr]^{-1}\nabla B(c_*,s_*).
$$
The replay evaluates the right side by interval differentiation and the two-dimensional inverse formula. The Hessian is negative definite, so the adjustment increases the optimized readout relative to keeping the limiting tilt fixed. The contribution from this adjustment first appears at order $z^3$, with coefficient $-\nabla B^{\mathsf T}(\nabla^2 F)^{-1}\nabla B/2>0$. The replay bounds the positive coefficient in $(0.0000235,0.0000237)$. This contribution is defined relative to the fixed-tilt readout at the same finite-scale cap.

### Gate resolution for the fourth-order transport comparison {#ou-body-intrinsic-waist-quartic-gates}

`ARGUED` Register the four loops for the actual and normal-sphere comparison in the tangent space at the waist normal $i$. For each instrument first carry the frame into the indicated measurement basis, and then use the same two coordinate directions in that register. Choose signs so the calibrated separation is positive. The difference of actual and normal separation is $\Delta B\gamma^{-4}+O(\gamma^{-6})$, with $\Delta B=B_*-B_{\mathrm{body}}>0$. This comparison uses only tangent rotations at a common normal. [One rational connector and exact waist stabilizers](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

If a compiled loop differs from its target by at most $\delta$ in operator norm, its antisymmetric coordinate readout differs by at most $\delta$. The total error for the four-loop subtraction is at most $4\delta$. Thus taking $\delta\le10^{-4}\gamma^{-4}$ preserves the sign of the fourth-order comparison for large $\gamma$. The waist stabilizer construction compiles each target rotation using the normalized factor pair $(ib\bar i,b)$ for a target unit quaternion $b$. Replacing $b$ by an approximant within $\varepsilon$ changes the action by at most $2\varepsilon$, since both factors are unit quaternions and the left factor is obtained by isometric conjugation. The one-sided generating set consists of the Hurwitz units and the coordinate-axis copies of $g^2$ and their inverses. Each generator has constant implementation cost by the pure-factor identities.

The one-sided generating set is finite, inverse-closed, algebraic and dense in $SU(2)$. Bourgain–Gamburd therefore gives an $L^2$ spectral gap for its lazy averaging operator $T$ on Haar probability. Write $\rho<1$ for the norm on functions of mean zero. For a target $b$, let $E$ and $F$ be the bi-invariant balls of radius $\varepsilon/2$ about the identity and $b$. Their common measure satisfies $\mu\asymp\varepsilon^3$. Then
$$
\langle \mathbf 1_F,T^N\mathbf 1_E\rangle
\ge\mu^2-\rho^N\mu(1-\mu)>0
$$
for $N=O(\log(1/\varepsilon))$. Some word of length at most $N$ takes a point of $E$ into $F$. Its distance from $b$ is less than $\varepsilon$ by the bi-invariant triangle inequality. Choosing $\varepsilon$ to be a sufficiently small constant times $\gamma^{-4}$ gives logarithmic bilateral word length with exact waist registration, and a polynomial bound on the product of step denominators. Multiplying a rational probe's integer lift by that product makes every prescribed prefix integral. [Bourgain–Gamburd spectral gap theorem](https://arxiv.org/abs/1108.6264)

For a lower bound on this prescribed compilation, let $n$ and $m$ be the respective maxima of native and connector letter counts among the four words. Every matrix entry in the waist register has denominator dividing $D=4^n25^m$. Their nonzero antisymmetric scalar difference must then have magnitude at least $1/(2D)$. Any compilation guaranteeing a relative error of at most one half on the true fourth-order difference therefore satisfies
$$
4^n25^m=\Omega(\gamma^4),\qquad
\sum_{j=1}^4 \text{length}(W_j)\ge\frac{4\log\gamma}{\log25}+O(1).
$$
If the frame is also implemented by a common rational word with denominator bound $D_f$, the same proof uses $D_f^2D$, since the frame acts on both sides of each measured matrix. The native alphabet alone has a finite normalized action. A sequence of its loop rotations converging to the identity must eventually equal the identity, so it cannot approximate these shrinking nonzero holonomies through quartic accuracy.

The required register size has an analogous bound. Use the two fixed coordinate probes with one common integer amplitude $H$. Each exact integer output coordinate is divided by $H$ in its normalized report. The antisymmetric difference of four such reports therefore lies in $(2H)^{-1}\mathbb Z$. Relative accuracy on the nonzero fourth-order signal requires $H=\Omega(\gamma^4)$, so the squared integer norm is $\Omega(\gamma^8)$. A common multiple of the four word denominator products makes both coordinate probes integral at every prescribed prefix and gives a polynomial upper bound in $\gamma$.

### The obstruction persists on approaching a geometric tip {#ou-body-intrinsic-tip-tilt-obstruction}

`ARGUED` Near either geometric tip write $t>0$ for the normal latitude measured inward from that tip. The actual metric is $h^2dt^2+r(t)^2g_{S^2}$ with $r(t)=(\cos t+\sin t-1)/2$. The round normal metric is $dt^2+\rho(t)^2g_{S^2}$ with $\rho(t)=\cos(\pi/4-t)$. Consider shrinking intrinsic routes whose vertices tend to this tip and whose normal angles tend to zero. Suppose both joins are exactly right for the actual and normal geodesics and the latter have the full normal overlap product. A nondegenerate tilted leading shape with angular middle leg and nonzero meridional components on both outer legs is impossible, even when the scale of the distance to the tip is smaller than the route's normal-angle scale.

First consider an outer leg whose change in $t$ is bounded below by a constant times the normal-angle scale $\epsilon$, with angular extent $\alpha=O(\epsilon)$. On its actual geodesic the angular momentum $J=r^2\dot\theta$ is constant at unit physical speed, using the unit-sphere angular arclength $\theta$ in the oriented section. Thus
$$
\left|\frac{d\theta}{dr}\right|=
\frac{hJ}{r'(t)r\sqrt{r^2-J^2}}.
$$
The projected angular sweep can be taken along the shortest spherical arc. At a fixed radial path, replacing the sweep by that arc with its speed scaled down decreases the length if the original sweep was longer. Here $r'(t)$ stays between two positive constants. If it turned radially, the accumulated change in angle would be bounded below by a constant times $\arccos(J/r_{\max})$. In particular the difference of endpoint radii would be $O(r_{\max}\alpha^2)$, which contradicts its lower bound of order $\epsilon$. Hence the leg is monotone. Integrating the simpler lower bound proportional to $J/r^2$ gives $J\le C\alpha r_A r_B/|t_A-t_B|$ for endpoints $A,B$. Consequently $J/r_j=o(1)$ at either endpoint $j$, and the actual endpoint latitude slope per unit angle has magnitude at least a fixed multiple of $(r_B/r_A)|t_A-t_B|/\alpha$ at $B$. This follows by inverting the Clairaut formula and using $r_B^2-J^2\sim r_B^2$. The normal slope at $B$ is $O(|t_A-t_B|/\alpha)$ by the smooth normal metric. For a tilted leading shape both outer angular extents are nonzero at leading order, since their leading normal legs are mutually orthogonal.

Let $\beta$ be the angular extent of the middle leg $BC$ and $\Delta=t_C-t_B$ with $\Delta=o(\beta)$. Use normalized angular parameter on $[0,1]$ and write $P_B,P_C$ for the actual endpoint derivatives of the middle latitude graph. The corresponding normal endpoint derivatives are $O(|\Delta|+\beta^2)$. This follows from the smooth normal graph equation and bounded coefficients near the tip. At each join cancel the common angular cosine after dividing the actual and normal orthogonality equations by the angular speed products and the squared angular radii. The outer slope estimate and the squared radial-to-angular metric ratios then give
$$
|P_B|\le C r_B r_A (|\Delta|+\beta^2),\qquad
|P_C|\le C r_C r_D (|\Delta|+\beta^2).
$$
If the actual middle passes through the tip, the local geodesic condition fails. Indeed, for two equal radii taken close enough to the tip, a connecting angular arc at that radius is shorter than going through the tip whenever its angular extent is small. The two directions of such a passage would be the endpoint angular directions, since the incident geodesics with $J=0$ are radial. The angular graph therefore stays at $t>0$ and satisfies
$$
t_{ss}=\beta^2\frac{r r'}{h^2}
       +2\frac{r'}r t_s^2>0 .
$$
Here $s$ is the normalized angular parameter. The shortest actual legs stay in the tip neighborhood because their lengths tend to zero.

Put $r_* =\max(r_B,r_C)$ and $r_o=\max(r_A,r_D)$. Convexity bounds $|\Delta|$ by $\max(|P_B|,|P_C|)$. The latter two estimates give $|\Delta|=O(r_*r_o\beta^2)$ and the same bound for the entire graph's latitude change from its endpoints. Thus $r$ along the graph is comparable to $r_*$. Integrating the positive term in the graph equation then gives $P_C-P_B\ge c\beta^2 r_*$ for a fixed $c>0$. The endpoint estimates bound that difference by $O(r_*r_o\beta^2)$, a contradiction since $r_o\to0$.

If the leading middle leg has a nonzero meridional component, the above Clairaut estimate makes its actual tangent asymptotically radial. Any outer leg with its own leading meridional component has the same property at its join. This contradicts actual orthogonality, so both leading outer legs are purely angular, and normal orthogonality then makes the middle leg purely meridional. The estimate includes an exactly radial leg with zero angular momentum. If the leading middle leg is angular, the preceding contradiction forces at least one purely angular outer leg. Normal orthogonality makes the other one purely meridional. Therefore every nondegenerate leading normal shape at a geometric tip has one meridional and two angular legs. The next section determines the sharp leading normal readout for a singular equal-length family.

### Equal-time designs approaching a geometric tip {#ou-body-intrinsic-tip-equal-time}

`ARGUED` The singular tip limit has intrinsic equal-time designs whose three consecutive normal angles are asymptotically equal. Their leading spherical transverse readout attains the universal Cayley coefficient $1/(24\sqrt3)$. This separates the singular limit from the regular waist maximum. All the vertices have positive distance from the tip at each positive scale.

Use the inward normal latitude $t$ and the two radii of the preceding section. Set $\rho_0=\rho(0)=1/\sqrt2$ and choose a unit angular reference $n_0$. Use scaled coordinates $t=\epsilon T$, $n=\exp_{n_0}(\epsilon y/\rho_0)$, with $y$ in the two-dimensional angular tangent plane. The round normal metric divided by $\epsilon^2$ tends smoothly to Euclidean metric in $(T,y)$. The actual metric divided by $\epsilon^2$ has exact form
$$
h^2dT^2+\frac{r(\epsilon T)^2}{\rho_0^2} g_\epsilon(y),
$$
where $g_\epsilon(y)$ is the angular normal-coordinate metric on $dy$. It tends to the Euclidean angular metric as $\epsilon\to0$. The actual metric degenerates in the angular directions, but the short-geodesic endpoint and tangent equations extend smoothly on compact sets with $T>0$. Indeed $r(\epsilon T)=\epsilon T/2+O(\epsilon^2)$ there. In the Christoffel symbols, the logarithmic derivative in $T$ tends to $1/T$, the radial Christoffel coefficients on angular velocities are $O(\epsilon^2)$, and the angular-coordinate symbols tend to zero. The limiting affine geodesic equations are $T''=0$ and $y''+2(T'/T)y'=0$. For any two vertices with positive $T$, their solution has $T$ affine and angular velocity proportional to $T^{-2}$. Shooting to its terminal point has invertible velocity derivative, by the nonzero angular weight $\int_0^1T^{-2}ds$ and the independent radial equation. Thus the scaled actual logarithms are smooth for the endpoint pairs used below. For small positive scale these are the unique minimizing geodesics for the endpoint pairs used below. A radial path followed by a short angular step gives length at most $h\epsilon|T_1-T_0|+O(\epsilon^2)$. Since the actual length is at least $h\epsilon$ times the total variation of $T$, any minimizer stays within $O(\epsilon)$ of the interval between the endpoint latitudes in scaled coordinates. In particular it stays away from the tip on this scale. A minimizing path exists in a compact regular neighborhood by this same bound. At a fixed radial trace the angular path can be shortened to the shortest spherical arc, with instantaneous angular speed reduced in the same proportion. On an affine parametrization in $[0,1]$, angular momentum and the positive compact bounds on $T$ give uniformly bounded scaled angular velocity from its bounded scaled angular arc length. The radial equation then gives scaled radial acceleration $O(\epsilon^2)$, so the radial velocity converges to its limiting affine value. The angular velocity converges to the unique weighted interpolation from the limiting angular equation. All minimizing initial velocities are therefore in the same local shooting branch, where uniqueness follows from its invertible derivative.

Fix the first middle vertex at $B=(1/4,0,0)$. For the two-join route take reference vertices $A=(1/4,1,0)$, $C=(5/4,0,0)$ and $D=(5/4,0,1)$. As before, vary the meridional coordinates of $A,D$, the two angular coordinates of $C$ and the first angular component of $D-C$. Divide both actual geodesic inner products and all normal overlap defects by $\epsilon^2$. The two limiting actual inner products retain only the radial products, so their transverse derivatives with respect to the $A,D$ meridional variations are $h^2,-h^2$. The normal join equations retain the angular terms, giving independent derivatives in the two angular coordinates of $C$. Subtract the two normal join equations from the full product defect. The remaining limiting condition is the normal inner product of the two outer leg vectors, with derivative one in the first angular component of $D-C$. These five derivatives give an invertible Jacobian. The implicit function theorem gives exact two-join routes with full normal overlap product. Actual orthogonality at both joins further forces the outer radial displacements to be $O(\epsilon^2)$ in the scaled coordinates, since the angular terms of the divided inner products are of this order and the middle radial displacement tends to one. The actual endpoint radial slopes of a geodesic differ from its scaled endpoint radial displacement by $O(\epsilon^2)$ by the radial equation.

For the competing once-joined route, take the final angular displacement vector in the tangent limit to have length $v$ and satisfy $|q|^2=d_{\rm ang}\cdot q$, where $q$ is that vector and $d_{\rm ang}$ is the angular part of $D-A$. In this design $|d_{\rm ang}|=\sqrt2$. Choose a smooth branch of these vectors for $1\le v\le7/5$. The leading meridian displacement of the first leg is one. The divided actual equation therefore solves for the corner latitude near that of $D$. The normal equation has nonzero derivative normal to the angular circle condition. Thus both equations lift uniformly along the branch. The final leg's scaled radial displacement is $O(\epsilon^2)$ by the same actual orthogonality and radial equation.

An angular leg with scaled angular length tending to $w$ and latitude tending to $T$ has physical length $\epsilon^2 Tw/(2\rho_0)+O(\epsilon^3)$ on these smooth parameter branches. A leg with a nonzero limiting meridional displacement has length $h\epsilon$ times the absolute scaled radial displacement, with error $O(\epsilon^3)$. These statements follow by evaluating the smooth scaled geodesic velocities in the metric. The leading radial contributions of the two routes differ by only $O(\epsilon^3)$ because their endpoints coincide and their angular legs have scaled radial displacements of order $\epsilon^2$. Their respective angular contributions, after removing the common factor $\epsilon^2/(2\rho_0)$, tend to $3/2$ and $(5/4)v$. Since $5/4<3/2<7/4$, continuity in $v$ yields exact equal actual lengths at every sufficiently small positive scale. Traveling at the same constant physical speed gives equal coordinate and proper durations in the stated static spacetime.

The normal angles of the three-leg route are all $\epsilon+O(\epsilon^2)$. The full product clock is $3\epsilon^2/2+O(\epsilon^3)$ and is smoothly increasing for small positive $\epsilon$. Impose the Cayley overlap at any sufficiently large positive RH ordinate. The determinant formula for the normal transverse readout gives the leading coefficient $1/(24\sqrt3)$ on the $\gamma^{-2}$ scale. The normalized product bound by arithmetic and geometric means applies to the leading normal readout of every vanishing-angle family. The construction therefore reaches the sharp leading value for this readout over families converging to the singular tips.

### The same tip designs have distinct actual transport readings {#ou-body-intrinsic-tip-actual-readout}

`ARGUED` The exact equal-time construction above has two choices of once-joined route, corresponding to the two angular corner locations for a given final angular length. Use the endpoint normal displacement as the common oriented transverse axis, registered in the actual tangent space at $A$. The leading coefficients of the signed actual separation on the two choices are
$$
C_{\pm}=\frac{1/2\ \pm\ (6\sqrt{14}/25)((5/16)\log 5-3/4)}{12\sqrt3}.
$$
They are approximately $0.01338245$ and $0.03473007$. Both choices have normal-sphere short-arc separation with leading coefficient $1/(24\sqrt3)$. The two exact lengths, normal endpoint clock and constant-speed travel times agree on each pair.

The actual tangent space at a regular body point is the orthogonal complement of its Gauss normal in the ambient four-space. The tangent space of the normal sphere at that normal is the same subspace. Both Levi–Civita connections project the ambient derivative to this space. Consequently actual transport is round normal transport along the Gauss image of the actual geodesic. Its normal image has the angular velocity weighted by $T^{-2}$ in the scaled limit. The short normal geodesic between the same vertices instead has affine scaled latitude and affine angular position. [Actual connection as ambient tangential projection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

In the Euclidean limiting normal coordinates $(T,y)$, an edge with limiting latitude change from $a$ to $b$ and angular displacement $p$ has mixed area determined by $\int T\,dy$. The actual limit gives $\mu(a,b)p$ with
$$
\mu(a,b)=\frac{\int_0^1[a+(b-a)t]^{-1}dt}{\int_0^1[a+(b-a)t]^{-2}dt}
        =\frac{ab}{b-a}\log(b/a).
$$
The straight normal chord gives $(a+b)p/2$. For a closed scaled polygon its oriented area vector is one half the integral of the cross product of position and differential. Hence replacing a straight chord by this weighted curve adds the mixed area vector $(0,-p_2,p_1)(\mu(a,b)-(a+b)/2)$. The angular path is along its angular chord, so the angular area is unchanged. Curvature of the unit normal sphere identifies this area with the leading antisymmetric holonomy vector multiplied by $\epsilon^2$.

For the twice-joined route above the two angular legs stay at constant limiting latitude, and the meridian leg has $p=0$. Its leading area is therefore the straight polygon area. Orient so the displacement $d=(1,-1,1)$ dotted with that area is $1/2$. The once-joined triangle made of straight chords has zero dot product with $d$. Its actual first leg changes latitude from $1/4$ to $5/4$ and has $p=(-1,1)-q$, where $q$ is the final angular leg. Its second leg has constant limiting latitude. The actual return chord is common to the two loops and its contribution cancels. Thus the dot product of the actual difference with $d$ is
$$
\frac12+\bigl((5/16)\log 5-3/4\bigr)(q_1+q_2).
$$
The length match gives $|q|\to6/5$, and the right-join relation gives $(-1,1)\cdot q=|q|^2$. Therefore $q_1+q_2\to\pm6\sqrt{14}/25$. The analyzer divides by $\|d\|=\sqrt3$ and the Cayley clock gives $\epsilon^2\sim\gamma^{-2}/12$, yielding the two coefficients. For each sign the exact length match can be chosen smoothly, since the first nonvanishing divided length difference has nonzero derivative in the final angular leg length. The remainder is $O(\gamma^{-3})$ in each calibrated actual separation.

### Sharp actual transport in the meridian-middle tip family {#ou-body-intrinsic-tip-actual-sharp}

`ARGUED` In the tip scaling above allow any fixed positive limiting latitudes $a<b$. Start the first angular leg at the lower latitude, follow it by the meridian leg, and complete the route with the other angular leg at the higher latitude. Write $X,Y>0$ for the two scaled angular lengths in the normal metric, $M=b-a$ for the scaled meridian length, and $U=\sqrt{X^2+Y^2}$. The sharp supremum of the leading actual transverse coefficient within this family is $1/(12\sqrt3)$, with the analyzer registered on the endpoint normal direction.

The limiting vertices are $(a,X,0),(a,0,0),(b,0,0),(b,0,Y)$. The same two shooting constructions apply, since $M,X,Y$ are positive and the normal angular metric remains nondegenerate. If the one-join comparison has its angular leg last, its limiting angular length $v$ must satisfy
$$
v=Y+(a/b)X,\qquad v\le U
$$
by the second-order actual length condition. When $v<U$ the two signs of the angular corner lift and the exact equal-length equation has a simple root in the angular length parameter. If the one-join comparison has its angular leg first, the required normalized length is $X+(b/a)Y$, with the same upper bound $U$. These are the two possible leading arrangements for a nondegenerate one-join comparison. In the degenerate actual tangent metric one of the two scaled meridian displacements must vanish by actual orthogonality. The normal condition then fixes the angular circle, and the actual length check forces a positive limiting angular length on this leg.

Let $d=(M,-X,Y)$, and put $D=(a+b)/2-\mu(a,b)$. The triangle dot product with $d$ has magnitude at most $D v\sqrt{U^2-v^2}$ for either arrangement. Indeed the normal mixed-area correction is carried by the leg with nonzero meridian displacement. If $q$ is the angular leg's vector, the in-plane determinant with $(-X,Y)$ has absolute value $v\sqrt{U^2-v^2}$ since $|q|^2=(-X,Y)\cdot q$. The twice-joined polygon contributes $MXY/2$ in magnitude. The bounds $0<D<M/2$ follow by comparison of the weighted mean $\mu(a,b)$ with the midpoint and the lower endpoint. The former uses the strictly decreasing weight $T^{-2}$ against the increasing latitude $T$.

Write $S=M^2+U^2$. Dividing the dot product by $\|d\|=\sqrt S$ for the unit analyzer and using the Cayley scale $\epsilon^2\sim\gamma^{-2}/(4S)$ bounds the possible leading coefficient by
$$
\frac{MXY/2+Dv\sqrt{U^2-v^2}}{4S^{3/2}}
\le \frac{MU^2}{8S^{3/2}}
\le \frac1{12\sqrt3}.
$$
Here $XY\le U^2/2$, $v\sqrt{U^2-v^2}\le U^2/2$, and the last inequality maximizes at $M^2=U^2/2$. To approach equality choose $X=Y=M=1$ and send $a\downarrow0$ with $b=a+1$, after taking the short-route limit for each fixed $a$. The last-angular branch stays strictly feasible for small enough $a$. Its matching $v$ tends to one, and $D$ tends to $1/2$. The angular sign with constructive addition attains the bound in the iterated limit. The same upper bound holds for other permutations of the three pure leading legs in this scaling. The fixed positive latitude limits keep the endpoint equations in the same shooting charts. The leading radial leg of the twice-joined route has zero angular displacement, while the two angular legs have constant limiting latitude. Its mixed area therefore agrees with that of the straight normal polygon. The scalar triple product has the same magnitude $MXY/2$ in every order. In the once-joined route the leading meridian displacement lies entirely in one leg by actual orthogonality. The other leg's angular displacement, with length $v$, still obeys the same normal circle condition. Thus $v\le U$ and the area estimate above applies without the length formula for an angular leg in a specified position. Every matching corner stays at a positive limiting latitude. Indeed the common leading length is $h\epsilon M$, so its scaled radial variation must tend to the endpoint latitude difference. All normal legs in the comparison are acute, and the endpoint overlap is their product. Their normal angles are therefore bounded by the endpoint normal angle. The corner's scaled angular coordinates stay bounded as well. The bound and the preceding construction prove sharpness over all these fixed positive latitude limits. The next section treats the remaining radial scales and vanishing leading legs.

### The actual tip bound is uniform across radial scales {#ou-body-intrinsic-tip-actual-uniform}

`ARGUED` The sharp leading actual coefficient $1/(12\sqrt3)$ also bounds the full class of shrinking tip routes considered here, including vanishing leading legs. Both joins of the three-leg route and the single join of the competing route are right in the actual and normal metrics, all legs have acute positive normal angles, and the normal overlap product holds along both routes. Use actual minimizing geodesic legs and one endpoint-normal transverse analyzer. The upper bound concerns the magnitude of the difference between the two actual loops with a common return. The fixed-positive-latitude construction gives sharpness.

Take a sequence of shrinking routes and use the Euclidean norm $\epsilon$ of the three consecutive normal angles for scale. Every competing normal angle is at most the common endpoint normal angle, since the two positive overlaps multiply to the endpoint overlap and each is at most one. Thus all angular directions lie within $O(\epsilon)$ of one another. After translation to the first endpoint and division by $\epsilon$, use the limiting normal coordinates with one latitude and two physical normal angular coordinates. The three leading normal leg vectors are mutually orthogonal by expansion of the normal product conditions. Their squared lengths sum to one. The competing limiting leg vectors are orthogonal as well, and their sum is the same endpoint displacement. All these statements hold after passing to a subsequence. The unshifted latitudes divided by $\epsilon$ may diverge or tend to zero.

There is at most one leading leg with nonzero radial displacement in each route. For adjacent legs the monotone Clairaut estimate from the tip obstruction makes two such legs asymptotically radial at the common endpoint, contradicting exact actual orthogonality. This covers the once-joined route and any adjacent pair in the longer route. If the two outer legs have nonzero leading radial displacement but the middle leg has zero leading radial displacement, the two-endpoint argument from the tip obstruction still applies. In that argument the normal middle slope bound is $O(|\Delta|+\beta^2)$, so no lower bound on the middle angular length relative to $\epsilon$ is needed. If an outer leg is exactly radial, its actual right join directly forces the middle's radial derivative to vanish at that end. This is the same endpoint bound with zero left side. If the middle angular amplitude is exactly zero, its radial tangent gives the contradiction at a join directly. The convex graph bounds otherwise give the same contradiction even if the middle angle is of smaller order than $\epsilon$.

We next control the Gauss image of every leg. A minimizing geodesic may be taken with its angular projection on the shortest spherical arc, by the comparison at fixed radial trace. It cannot pass through the tip, because the angular sweep is small. If it turns radially, the same Clairaut estimate bounds the difference between either endpoint radius and the turning radius by $O(r_{\min}\epsilon^2)$, with $r_{\min}$ the turning radius. Indeed the angular sweep from the turn to radius $r_j$ dominates a constant times $\arccos(r_{\min}/r_j)$. This also holds for each side of any turn, and convexity in angular coordinates allows at most one. In all cases the radial coordinate remains between the endpoints up to $o(\epsilon)$ and has total variation $O(\epsilon)$. A leg with zero leading radial displacement therefore has the same mixed area to leading order as a straight chord. For a leg with radial displacement magnitude $M\epsilon+o(\epsilon)$, the correction to its mixed area in scaled coordinates is a rotation of the angular displacement in its two angular coordinates, multiplied by a signed scalar of magnitude at most $M/2+o(1)$. This follows by taking the angularly weighted mean latitude and comparing it with the midpoint. There is no need to evaluate that mean. The corresponding leading pure angular area agrees with the chord's, since the small angular projection follows a great circle. Curvature gives the leading antisymmetric transport from these areas, with an $o(\epsilon^2)$ remainder, since each Gauss image has normal length $O(\epsilon)$ and lies in an $O(\epsilon)$ normal-coordinate ball.

Write $d$ for the common leading normal endpoint displacement, $M$ for its meridional magnitude, and $U$ for the magnitude of its two angular components. If $M=0$, every leg has zero leading radial displacement. The leading area is then purely angular and its axial vector has zero dot product with $d$. Suppose $M>0$. If both other legs in the three-leg route are nonzero, they are angular and orthogonal. The radial leg is purely meridional by its normal orthogonality to both. Call their angular lengths $X,Y$, so $X^2+Y^2=U^2$. The three-leg loop's straight area dotted with $d$ has magnitude $MXY/2$, and its mixed area correction is zero. For the once-joined comparison, the two angular components form an orthogonal split, because one leg is purely angular to leading order and the two normal legs are orthogonal. The determinant of those angular components is at most $U^2/2$. Its straight triangle area has zero contraction with $d$ and its possible mixed correction has magnitude at most $MU^2/4$ after contraction. Thus the magnitude of the contracted difference is at most $MU^2/2$.

If at least one of the other three-leg vectors vanishes, its straight polygon contraction is zero. Its polar-moving leg can also carry an angular component. That component is perpendicular to the remaining purely angular leg by normal orthogonality, so the angular determinant is again at most $U^2/2$. Its contracted mixed correction is at most $MU^2/4$, as is the competing one-join correction. This gives the same bound in the degenerate case. The common actual return cancels in the difference.

Since $M^2+U^2=1$, the unit analyzer divides by $\|d\|=1$ and Cayley calibration gives $\epsilon^2\sim\gamma^{-2}/4$. Therefore every subsequential limiting leading coefficient is at most $MU^2/8\le1/(12\sqrt3)$. The previous iterated family reaches this bound as a supremum. Equivalently one may choose the positive limiting latitude of the lower endpoint from a sequence tending to zero, using each value only at large enough zero ordinates that its finite-scale readout approximates the corresponding limiting coefficient.

Together with the regular-point analysis this gives the global leading supremum for the specified intrinsic equal-time comparison and endpoint-normal analyzer. Every shrinking sequence has a subsequence whose normals converge either to a regular point or to one of the tips in the closed normal belt. At a regular point the inverse-curvature axis is the endpoint normal differential applied to the physical displacement, up to its positive scalar factor. Its leading coefficient is at most the waist value found above. The singular-tip value $1/(12\sqrt3)$ exceeds it and is approached by the explicit equal-time construction.

### An exact finite-scale maximum for the normal readout {#ou-body-intrinsic-tip-finite-normal-max}

`ARGUED` The tip construction can make all three consecutive normal angles exactly equal while preserving intrinsic equal travel times. For fixed endpoint normal overlap $w\in(0,1)$ sufficiently close to one, the maximum exact spherical transverse separation is
$$
\chi_{\max}(w)=\frac{(1-w^{2/3})^{3/2}}{2\sqrt{1-w^2}}.
$$
The comparison uses one and two actual right joins, with the round normal right conditions and full normal overlap product, in the same static constant-speed experiment as above.

In the tip shooting construction allow the three leading leg lengths to vary near one. At zero scale they are independent coordinates $X,M,Y$ of the reference vertices $(1/4,X,0),(1/4,0,0),(1/4+M,0,0),(1/4+M,0,Y)$. Keep the previous five adjustment variables. Add three equations prescribing each of the three normal overlaps to be $\cos\epsilon$. For a leg with endpoints $N_i,N_j$ the added defect is $2(\cos\epsilon-N_i\cdot N_j)/\epsilon^2$. It extends smoothly, and its limiting value is the squared length of the corresponding scaled normal leg minus one. The limiting Jacobian in the three length coordinates is $2I$. The original five limiting defects vanish for all three reference lengths, so their derivatives in these new coordinates vanish. The combined Jacobian is block triangular with invertible diagonal blocks. This gives exact normal angles $\epsilon$ on all three legs and leaves the reference shapes and second-order length bracket intact. The competing one-join lengths therefore still straddle the three-leg length, producing the exact match. Choosing $\epsilon=\arccos(w^{1/3})$ realizes the desired overlap.

To prove optimality, write $t_i>0$ for minus the logarithm of each consecutive positive normal overlap. Their sum is $-\log w$. The determinant in the exact transverse formula has magnitude $\prod_i(1-e^{-2t_i})^{1/2}$. The function $t\mapsto\log(1-e^{-2t})$ has strictly negative second derivative, so the determinant is maximized exactly at equal $t_i$. The one-join normal readout is zero and the endpoint denominator is fixed. The equal-angle tip design realizes the resulting upper bound.

At Cayley overlap $w=\gamma/\sqrt{\gamma^2+1/4}$ from a large positive RH ordinate, the exact maximum gives
$$
\chi_{\max}(w)=\frac{1}{24\sqrt3}\gamma^{-2}
-\frac{1}{192\sqrt3}\gamma^{-4}+O(\gamma^{-6}).
$$
If each of the two readings has additive error of magnitude at most $\eta$, deterministic separation for the optimal design holds exactly when $2\eta<\chi_{\max}(w)$. The two reports can coincide at equality.

A once-joined route with prescribed endpoints and actual arclength can have two corners. [G.12.1 Equal-Time Tip Corners and Joint Readouts](appendix-a-tip-joint-clock-and-transport.md) derives the radial ratio inverse, finite-angle threshold, transport difference and retiming bound.

## Rational normal transport and the accrued geometric diffusion clock {#ou-actual-normal-frame-diffusion}

`MODEL` Use the regular body band $[-L,L]\times S^{d-1}$ with $0<L<\pi/(4\sqrt2)$ and actual boundary dimension $d=2,3$. Its metric is $du^2+f(u)^2g_S$, where $f=(\sqrt2\cos(\sqrt2u)-1)/2$. Write $m=d-1$, $p(u)=f(u)^m$. In dimension three an oriented frame is an ambient $F\in SO(4)$ with $F e_0=N(u,v)$, so the other columns form an oriented tangent frame. The normal is $N=(\sin(\sqrt2u),\cos(\sqrt2u)v)$ and the covariance law of the exact normal rotor is $C(SP,SN)=SC(P,N)S^T$ under $S=\operatorname{diag}(-1,1,1,1)$.

Take $2n$ radial cell centers $u_j=-L+(j+1/2)h$, $h=L/n$. Approximate them by rational chord vertices of error $O(h^5)$ once per reflection pair, using the exact reflection of the chord slope for the opposite vertex. Use positive masses approximating $w_j=hp(u_j)$ and radial conductances approximating $c_{j+1/2}=p(u_j+h/2)/h$ by positive rationals within relative $O(h^4)$, identically under reflection. There are no radial edges beyond the reflecting cuts. In dimension three retain the angular unit sphere. Set $X_i(v)=e_i\times v$, $i=1,2,3$, and choose the six rotations by $\pm\delta$ about these axes, where $\delta=2\arctan t$, $t$ is rational positive and comparable to $h$. Each of these moves has rational coordinates and a positive rational rate approximating $1/(f(u_j)^2\delta^2)$ to relative $O(h^4)$. The radial rates are $c_{j+1/2}/w_j$ in the corresponding rows. The angular rotations preserve spherical Haar measure and have inverse partners. In dimension two the angular circle uses a single pair of rotations and the same radial weights with $m=1$. Alternatively it uses the finite rational azimuthal cycle with nominal spacing comparable to $h$.

Lift every move $x\to y$ by $F\mapsto C(N_y,N_x)F$. The inverse edge is its exact inverse and the rates are independent of the entering frame. Each rotation bijects the registered oriented tangent-frame fibers and preserves their uniform Haar measures. Together with the radial detailed balance, this gives an exact stationary reversible law, proportional to $w_j$ times spherical Haar times conditional frame Haar. From rational angular preparations all finite words have rational points and rational rotor matrices. An ordinary reflected orientation convention uses $(x,F)\mapsto(Rx,SFJ)$ with $J=\operatorname{diag}(1,-1,1,1)$, preserving determinant one and the prescribed normal column. The rotor equivariance makes this a symmetry of the lifted generator. The quotient process therefore has positive actual-reflected future cylinder pairings, equal to the squared present conditional norm. For a rational elapsed epoch $\Delta$ with $\Delta\,\sup_x(-G_{xx})\le1/2$, the self-adjoint stochastic transfer $I+\Delta G$ is nonnegative by the reversible energy estimate. Even powers are also nonnegative.

The normal rotor agrees with true metric transport along a smooth coordinate curve through second order. If $P=N(t+s)$, write $A=N'N^T-N(N')^T$. Taylor expansion for three bounded derivatives gives $B=PN^T-NP^T=sA+s^2 A'/2+O(s^3)$, $1+N\cdot P=2+O(s^2)$, $B^2=s^2 A^2+O(s^3)$. Thus

$$
C(P,N)=I+sA+\frac{s^2}{2}(A'+A^2)+O(s^3),
$$

which is precisely the second-order expansion of the solution of $Q'=AQ$ giving actual parallel transport. Use the smooth radial gauge $W=C(N(0,v),N(u,v))F$. Its normal column is $(0,v)$ and radial edges leave $W$ unchanged exactly, since their normals move on one meridian great circle. The remaining variable lies in the compact smooth space $\{(v,W):W\in SO(4),We_0=(0,v)\}$. Let $H_i(u)$ be the horizontal lift of $X_i$ in this gauge. A pair of angular graph steps acts on a smooth test as the time $\pm\delta$ flow of $H_i(u)$ up to uniform error $O(\delta^3)$. The paired angular difference therefore tends uniformly to $f^{-2}\sum_i H_i(u)^2$. The identities $\sum_i X_i\otimes X_i=I-vv^T$ and $\sum_i\nabla^S_{X_i}X_i=0$ follow by expanding the cross products: the projected derivative of $e_i\times(e_i\times v)$ is $v_i e_i-v_i^2v$. Its sum is zero. Hence the base angular operator is $\Delta_S$. In dimension two the corresponding lifted angular field in the oriented frame angle $\psi$ is $\partial_\varphi-f'\partial_\psi$.

The centered radial flux difference gives $\partial_u^2+(p'/p)\partial_u+O(h^2)$ on smooth tests. For a Neumann test $q$ at the lower cut $b=-L$, the only inward difference is $[q(b+3h/2)-q(b+h/2)]/h^2=q''(b)+(13/24)h q'''(b)+O(h^2)$. Multiplication by $p(b+h)/p(b+h/2)=1+(h/2)(p'/p)(b)+O(h^2)$ and subtraction of the target value at $b+h/2$ leaves $(h/24)q'''(b)+O(h^2)$. The upper row follows by inward reflection. Relative $O(h^4)$ rate errors and $O(h^5)$ vertex errors preserve consistency. The limiting horizontal generator is

$$
\mathcal L_H=\partial_u^2+m(f'/f)\partial_u+f^{-2}\sum_i H_i(u)^2
$$

in the radial gauge, with Neumann tests at the radial cuts. Its base projection is the actual Laplace–Beltrami generator.

For path convergence embed the compact gauge carrier by $(\sin(\pi u/(2L)),v,W)$ and use its coordinate functions as smooth Neumann tests. Their drifts are bounded by consistency and their martingale bracket rates by bounded vertex degree, rates $O(h^{-2})$ and jumps $O(h)$. For bounded stopping times, an increment of length at most $\eta$ has second moment $O(\eta+\eta^2)$ after stopping. This gives tightness by the Aldous criterion, and vanishing jumps imply continuous limits. Uniform generator consistency passes the martingale identity to each smooth Neumann test. The reflected limit is the unique solution of the radial Skorokhod equation with drift $m f'/f$ and diffusion coefficient $\sqrt2$, together with the Stratonovich angular/frame equation driven by independent Brownian motions through the smooth fields $\sqrt2 H_i(u)/f(u)$. The radial and angular Brownian cross variations are zero. The smooth angular fields are tangent to the compact gauge carrier. Lipschitz radial drift and inward reflecting regulators give pathwise uniqueness by the squared-difference inequality, and the angular equation has smooth bounded coefficients on the compact carrier. To see that the Neumann martingale problem enforces the stated reflection, tests $\epsilon^2\chi((u+L)/\epsilon)$ with $\chi'(0)=0$, $\chi''(0)=1$ give zero boundary occupation in the limit. Approximating a radial test with inward derivative one at a cut by tapering this derivative to zero over width $\epsilon$ then yields a nondecreasing regulator supported on that cut. The martingale brackets follow from product tests and give the displayed Brownian covariance. This identifies the unique reflected continuous stochastic parallel transport. The graph invariant laws converge to the actual volume measure $p(u)du\,d\sigma$ with Haar frames, and time reversal and reflection symmetry pass to the stationary limits.

The graph now supplies a true accrued clock without assigning a new elapsed duration to each step. Use the exact normal edge duration $\tau_N(x,y)=-\log(N_x\cdot N_y)$ and count $C_n(t)=\sum_{s\le t}\tau_N(X_{s-},X_s)$ along the original auxiliary metric-time jump graph. Self-loops with zero duration may be omitted. Define $a_n(x)=\sum_y G_n(x,y)\tau_N(x,y)$. The compensated clock is a martingale with bracket rate $O(h^2)$ since the clocks are $O(h^2)$ and rates $O(h^{-2})$. Its supremum on bounded auxiliary intervals tends to zero in $L^2$. The local normal expansion $2\tau_N=\|N_y-N_x\|^2+O(h^4)$ gives

$$
a(u)=\|dN\|_g^2=2+\frac{m(2f+1)^2}{2f^2}.
$$

Each interior radial move contributes $1+O(h)$ to $a_n$ and the paired angular moves contribute $m(2f+1)^2/(2f^2)+O(h)$. Thus $a_n=a+O(h)$ in interior rows and differs by a bounded amount in the two outer rows. For all starting laws, the expected auxiliary time in the outer two rows up to $T$ is $O(h(1+T))$. In fact the bounded radial test $b(u)=(L^2-u^2)/(2L)$ has inward derivative one at both cuts. Its single inward difference at either outer row is $h+O(h^2)$ and the inward rate is at least a positive constant times $h^{-2}$. The interior centered rows are bounded below. Hence $G_n b\ge c h^{-1}1_{\rm outer}-C$, and Dynkin's identity gives the occupation bound. It follows that $C_n$ converges jointly with the lifted paths to the strictly increasing continuous clock $C(t)=\int_0^t a(U_s)ds$ on every compact interval. The inverse monotone clocks converge locally and so do the reparametrized continuous limiting paths. Interpolating each finite edge along its actual inverse-Gauss arc with its prescribed duration changes the lifted state by at most $O(h)$.

The actual normal-time lifted generator is consequently $a(u)^{-1}\mathcal L_H$ and its base is $a^{-1}\Delta_g$. The stationary normal-time law has density proportional to $a(u)p(u)$ with the same Haar frame fibers. At the finite stage the stationary directed edge flux of the reversible auxiliary graph is $\mu_n(dx)G_n(x,dy)$; biasing it by $\tau_N(x,y)$ and starting at uniform age in the edge gives the stationary reversible elapsed-time suspension. Its edge-source law has density proportional to $a_n$ relative to $\mu_n$, and its age displacement tends uniformly to zero. The mass of the boundary rows is $O(h)$ and the interior densities converge to $a$. This proves the stated stationary normal-time limit. Since $a$ is even, the actual reflected quotient remains reversible and site-reflection-positive. Positivity at physical cuts of a finite locally absolutely continuous interpolant is subject to the full-position criterion above.

The local normalization is also necessary for isotropic small-jump laws timed by the same exact normal edge clock. With tangent displacements $\xi_e$ and positive weights $w_e$, the second-order tensor per expected elapsed time is $T=\sum_e w_e\xi_e\xi_e^T/(2\sum_e w_e\tau_e)$. The uniform normal expansion forces $\operatorname{Tr}((dN)^*dN\,T)\to1$ as the largest displacement tends to zero, because the higher-order errors are negligible relative to the positive quadratic denominator on the regular band. If $T=c I$ is isotropic, $c=1/a(u)$. Thus the exact scalar normal clock itself determines a width-dependent time scale. A constant global conversion cannot yield the isotropic metric diffusion coefficient on the entire varying-width body. The actual rotor path record and this derived clock give a common geometric domain for the spectral model below.

## RH energy on the actual reflected normal-time frame process {#ou-marked-normal-frame-rh}

`MODEL` Keep the accumulated normal-time horizontal diffusion of the preceding construction. Let $a(u)=\|dN\|_g^2$, $p=f^m$, and use the stationary frame law $\mu_e$ with base density proportional to $a p$ and conditional Haar frames. Its positive self-adjoint Hamiltonian is $H_0=-a^{-1}\mathcal L_H$. Let $\Pi$ denote conditional Haar averaging in the tangent-frame fibers. Horizontal transport maps the entering frame to the final frame by an isometry, with transition of the base independent of the entering frame. It preserves conditional Haar and gives $\Pi e^{-tH_0}=e^{-tH_0}\Pi$, which also holds directly in the exact rational rotor transitions. The physical reflected frame involution commutes with both operators.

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

For a fixed mark, let a bounded nonnegative even local intensity $r_\lambda(u)$ replace the uniform rate in normal elapsed time. On the fiber-mean-zero sector the new Hamiltonian is $H_0+r_\lambda$. For the normalized eigenmode let $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$. If $\nu$ is its positive spectral probability measure, then at every $t>0$

$$
M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.
$$

Equality at just one positive $t$ forces the spectral measure to be a point, by strict injectivity of the exponential on finite nonnegative energies. Hence $F_g$ is an eigenvector of $H_0+r_\lambda$, which implies $(r_\lambda-c)F_g=0$ for a constant $c$. Haar evaluation gives conditional $|F_g|^2$ mean proportional to $g^2/d$, strictly positive across the band, so the rate is spatially constant almost everywhere. The two mark-conditional tests $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$ and $M_\lambda(2t)=M_\lambda(t)^2$ at a single $t>0$ thus characterize precisely the intensity $r_\lambda=\kappa\lambda$. Conversely constant rate gives both tests. This one/two elapsed-time equality genuinely distinguishes rates per actual normal elapsed time. A constant rate per auxiliary metric Brownian time becomes proportional to $1/a(u)$ in normal time and fails the second test. More locally, for the original mode with $H_0F_g=EF_g$, define $d\eta=|F_g|^2d\mu_e$. Because $F_g$ is in the domain of the boundedly perturbed Hamiltonian, the spectral second moment is finite, and Taylor expansion by dominated convergence gives

$$
M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2).
$$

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

## An actual signed central transfer at equal-clock block epochs {#ou-actual-central-transfer}

`ARGUED` Use the two rational waist routes of the [coherent loop experiment](appendix-a-hopf-fiber-clocks.md#ou-waist-central-refinement), with common prescribed elapsed normal-clock duration $\tau>0$. Their endpoint positions, scalar elapsed times and terminal projected tangent frame agree. Let the carried coherent central state be $\sigma\in\{-1,1\}$. A path of central sign $\chi$ updates it by $\sigma\mapsto\chi\sigma$. Conditional on a persistent absolute ordinate $\Lambda$ of the full critical-zero Poisson occurrence law, specify the probability of the negative loop by

$$
p_\Lambda=\tfrac12(1-e^{-\kappa\Lambda\tau}),\qquad \kappa>0.
$$

This is the unique negative-loop probability giving the calibrated one-block signed amplitude $e^{-\kappa\Lambda\tau}$. Independently choose the loops at successive blocks conditional on the same $\Lambda$. With the initial central state fair, its conditional transfer matrix has diagonal $1-p_\Lambda$ and off-diagonal $p_\Lambda$, with eigenvalues $1,e^{-\kappa\Lambda\tau}$. It is symmetric, stochastic and positive. Conditioning on the shared cut state gives a squared conditional norm for site reflection forms, and its positive matrix gives the link form. Integrating over the persistent mark preserves positivity. The signed correlation at block epochs is

$$
\mathbb E[\sigma_0\sigma_n]=\mathbb E e^{-\kappa n\tau\Lambda}=L_{\mathrm{RH}}(\kappa n\tau).
$$

The nonnegative spectral logarithm of this transfer has energy $\kappa\Lambda$ on the sign mode. Its reconstructed unitary cosine gives the full signed RH cosine law at all real spectral times. At unbounded heights the direct-integral logarithm is generally unbounded. The calibrated selection law, persistent mark, common signed reference and block epochs specify this physical preparation. Positivity above concerns its block-cut observation algebra. Actual positions inside the prescribed routes require an additional reversible bridge law and cut positivity tests.

For the Regge shared-cut sector experiment choose the calibrated relative sign $Q_n=S_1(z_n)\operatorname{sgn}T_n$ equal to the carried central state $\sigma_n$ by a common signed reference at the chosen seam winding. Use fresh conditionally independent native midpoints and Regge local slice emissions given $(\sigma_n,\Lambda)$, with the native signed sectors uniform. The local slice law retains the earlier Regge cut positivity and the repeated block forms are then positive by conditional integration. Its relative seam correlation is exactly $L_{\mathrm{RH}}(\kappa n\tau)$. In fixed curved sectors $T_n=t_*S_1(z_n)Q_n$, $t_*=(31+3/\sqrt{10})/32$, so the calibrated trace product $\mathbb E[(S_1(z_0)T_0)(S_1(z_n)T_n)]$ is $t_*^2 L_{\mathrm{RH}}(\kappa n\tau)$. The uncalibrated trace product has mean zero for $n\ge1$ with the specified fresh balanced native signs.

A matched Wilson matrix comparison of two sectors differing by the prescribed flat center twist and using the same underlying curved links gives $H_sH_{\mathrm{ref}}^{-1}=\chi I$ on the selected winding under this registration. Both matrices require the same based spin frame. The actual negative waist loop is contractible in the regular band, and a flat relative central character gives $+1$ on contractible loops. Global identification with that character is therefore obstructed. The finite selected signed experiment specifies a curvature-sensitive geometric bit that can be registered to the relative Regge seam. At every block the center-only transfer preserves all even representations of the Spin fiber and multiplies odd ones by $e^{-\kappa\Lambda\tau}$. A full Haar refresh at the same odd eigenvalue also changes nonconstant even modes, and an adjoint matrix coefficient detects this difference.

## A reflection-even coherent Spin mode with an exact RH energy shift {#ou-coherent-spin-rh-mode}

`ARGUED` On the compact regular reflected three-dimensional body band write $\rho=\sqrt2u$, $N=\sin\rho+v\cos\rho$, $f(u)=(\sqrt2\cos\rho-1)/2$ and $a=2+2\cos^2\rho/f^2$ for the normal time speed. Set $S_v=\exp[(\pi/2-\rho)v/2]$, so $S_v^2=N$. Every signed registered frame pair has the unique global form $(A,B)=(S_vq,\bar qS_v)$, $q\in\operatorname{Spin}(3)$. The orientation-corrected spatial reflection acts on the signed pair by $(A,B)\mapsto(\bar B i,i\bar A)$, an exact involution, and on this gauge by

$$
(u,v,q)\mapsto(-u,v,-vqi).
$$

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

Their positive ground states $g_-,g_+$ with Neumann conditions have the same strictly positive energy $E$ since the two operators are interchanged by $u\mapsto-u$. Existence follows from compactness of the regular interval form embedding, and positivity from the scalar ODE. Select $g_+(u)=g_-(-u)$. The quaternion-valued observable

$$
F_{\mathrm{spin}}=g_-q-g_+vqi
$$

is reflection-even, odd under $q\mapsto-q$ and has Haar fiber mean zero. It is an exact eigenmode of energy $E$ and has positive squared norm. The orthogonality of its two sectors follows from Haar averaging $\bar qvq$ to zero. Its pointwise signed separation has a precise scope. For $u>0$ the Wronskian $W=f^2(g_-'g_+-g_-g_+')$ satisfies $W'=-2\sin\rho\,g_-g_+<0$ and $W(L)=0$ at the positive radial boundary. Thus $(g_-/g_+)'=W/(f^2g_+^2)>0$, and the ratio is one at zero. The two terms have different norms off the waist. On the waist the observable vanishes exactly at $q^{-1}vq=-i$, where reflection itself identifies the two signed states. Every reflection-even state observation aliases that pair.

The specified persistent absolute-ordinate law $\Lambda$ and conditionally uniform signed Haar refresh at rate $\kappa\Lambda$ add $\kappa\Lambda$ to this mode energy, since the Haar projection kills the mode and commutes with the horizontal diffusion. The conditional Euclidean scalar is $e^{-(E+\kappa\Lambda)t}$. Its reconstructed real-time unitary scalar with the geometric phase removed gives the full RH cosine law. The statement uses the reversible actual normal-time diffusion and independently specified mark-rate calibration.

There is an exact quantitative rate test on this same coherent mode. Normalize $F_{\mathrm{spin}}$ and consider a bounded nonnegative even radial refresh rate $r\in H^1$. On its two reducing radial sectors set $K=H-E\ge0$ and write $d\eta$ for the normalized radial weight $af^2(g_-^2+g_+^2)du$. Since $KF_{\mathrm{spin}}=rF_{\mathrm{spin}}$, testing the ground state ODE with $r^2g_\pm$ gives shifted spectral moments $S_1=\int r\,d\eta$, $S_2=\int r^2d\eta$ and

$$
S_3=\int [r^3+|r'|^2/a]d\eta.
$$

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

where $u,v$ are orthogonal unit tangents. All its shortest normal arcs lie in a slightly larger regular band for sufficiently small $r$. The inverse Gauss map supplies the corresponding actual body paths. In the quaternion gauge that sends $N$ to $1$, the chronological left rotor numerator is

$$
(1+\bar Q)(1+Q\bar P)(1+P)=2[(1+c)^2+s^2 uv].
$$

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
