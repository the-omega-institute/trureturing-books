# H.2.3 Positive Transfer on the Intrinsic Arc Body

## A positive short-arc transfer through the conical ends {#ou-actual-guarded-intrinsic-epoch}

`ARGUED` Use the intrinsic metric of the rotational arc body
$$
g=b^2\,d\lambda^2+R(\lambda)^2g_{S^2},
\qquad
b=\frac1{\sqrt2},\quad
R(\lambda)=b\cos\lambda-\frac12,\quad |\lambda|<\frac{\pi}{4}.
$$
Complete the two ends with one point each and let $\mu$ be normalized Riemannian volume. If $r$ is inward meridian distance from an end, then $R=r/\sqrt2-r^2/2+O(r^3)$. Thus the metric and volume in each end chart are uniformly comparable to those in polar Euclidean coordinates. The completed volume of a sufficiently small ball of radius $h$ is comparable to $h^3$, with constants uniform over the body. [The induced metric](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks)

Fix $1/\sqrt2<c<1$. For regular points define one leg's symmetric weight by
$$
W_h(x,y)=(h^2-d_g(x,y)^2)_+\mathbf1_{\{N(x)\cdot N(y)>c\}},
\quad
d_h(x)=\int W_h(x,y)\,d\mu(y).
$$
Here $N$ is the Gauss normal. The ends have measure zero. Normalize each row to obtain the Markov operator $A_h$ and put $P_h=A_h^2$. The stationary measure is $d_h\,\mu/\int d_h\,d\mu$, and $A_h$ is self-adjoint in its Hilbert space by symmetry of the weight. Hence $\langle F,P_h F\rangle=\|A_h F\|^2\ge0$. Reversibility and conditional independence at the link cut then give ordinary reflection positivity for all position cylinders observed at the two-leg epochs.

Both legs have normal angle less than $\arccos c$, so their combined endpoint normal angle is less than $2\arccos c<\pi/2$. The diffuse volume gives zero probability to an unchanged endpoint. For sufficiently small $h$, each selected leg can be traversed by a minimizing induced geodesic in the regular part. To check this near one end, the guard forces the angular directions in $S^2$ to have separation bounded by a constant $\psi_0<\pi/2$. At inward distances $r,s>0$, the route through that end has length at least $r+s$. A competitor goes to the smaller radius and then along the angular sphere, with length at most $|r-s|+R(\min(r,s))\psi_0<r+s$, since $R(v)\le v/\sqrt2$. The two different ends are too far apart for a small step.

The row sums satisfy $d_h(x)\asymp h^5$ uniformly. The upper bound follows from the volume estimate. In an end chart with $r\ge h/2$, use the ball of radius $\varepsilon h$ about $x$, with a sufficiently small fixed $\varepsilon>0$. A path of that length stays at radius at least $r-\varepsilon h$, so the angular change is at most a constant times $\varepsilon h/r$. The Gauss guard therefore holds throughout that ball and $W_h$ is bounded below there by a positive multiple of $h^2$. When $r<h/2$, use a sector of fixed small angular opening at radii $h/8$ through $h/4$, centered at the initial angular direction. It has volume comparable to $h^3$, the guard holds there, and its distance from $x$ is at most $3h/4$ by using the completed end for the distance estimate. The compact regular region uses the smooth Gauss map. This proves the lower bound.

On every compact regular patch the additional Gauss guard is eventually one on the support of the weight. In normal coordinates the radial weight becomes $(h^2-|\xi|^2)_+$. Its normalized covariance is $h^2 I/7$ to leading order, from the ratio
$$
\frac{\int_0^1 t^4(1-t^2)\,dt}{3\int_0^1 t^2(1-t^2)\,dt}=\frac17.
$$
The zeroth-order curvature term cancels in the row normalization. Taylor expansion for a smooth test function gives $A_h F=F+(h^2/14)\Delta_gF+O(h^4)$, and squaring gives $P_h F=F+(h^2/7)\Delta_gF+O(h^4)$ on the compact patch. The physical time used for this diffusive epoch model is $h^2/7$ per observed two-leg transition.

## The Friedrichs limit of the guarded epochs {#ou-actual-guarded-friedrichs-limit}

`ARGUED` Keep the symmetric guarded weight $W_h$, one-leg transfer $A_h$, and squared transfer $P_h$ above. Put $Z_h=\int d_h\,d\mu$, $\rho_h=d_h/Z_h$, and $\tau_h=h^2/14$. The volume and row bounds make $\rho_h$ and its inverse uniformly bounded. At each regular point the normal-coordinate cap integral gives $d_h/h^5$ the same positive limit, since the Gauss guard is eventually inactive there. Dominated convergence gives the same limit for $Z_h/h^5$, so $\rho_h\to1$ almost everywhere.

Use the common Hilbert space $L^2(\mu)$ by identifying $f$ in the stationary space with $v=\sqrt{\rho_h}f$. The nonnegative one-leg difference operator has quadratic form
$$
\mathcal E_h(v)=
\frac{1}{2\tau_h Z_h}\iint W_h(x,y)|f(y)-f(x)|^2\,d\mu(y)d\mu(x).
$$
These forms converge to the Friedrichs energy $\int|\nabla_g v|^2\,d\mu$.

For the lower bound, suppose $v_h$ converges weakly and has bounded energies. The functions $f_h=v_h/\sqrt{\rho_h}$ have the same weak limit. This follows by testing against fixed functions and using strong convergence of the bounded density multipliers. In a compact regular chart write $y=\exp_x(h\xi)$ in a local orthonormal frame. The rescaled form there is the squared difference quotient integrated against the limiting normalized weight $(1-|\xi|^2)_+$ on the unit ball. The normal-coordinate Jacobian is $1+O(h^2)$. For a compactly supported smooth test $\varphi(x,\xi)$, change variables in the first term of the quotient with $x\mapsto\exp_x(h\sum_j \xi_j e_j(x))$. Its weak limit is the distributional derivative against the vector field $\sum_j\xi_j e_j(x)$, by the first-order Jacobian formula. Testing with the components of $\xi$ identifies every weak first derivative. Weak lower semicontinuity and exhaustion of the regular charts give the lower energy bound. The normalized covariance $I/7$ and the prefactor $h^2/(2\tau_h)=7$ give coefficient one for the limiting energy.

For recovery, take a smooth $f$ compactly supported away from the ends and use $v_h=\sqrt{\rho_h}f$. Taylor expansion attains its energy in the limit. Smooth functions of this kind are dense in the finite-energy space. First truncate a finite-energy function in value. Then multiply it by cutoffs that vanish within distance $\varepsilon$ of the ends and become one at $2\varepsilon$. Their extra squared gradient cost is $O(\varepsilon)$, from volume $O(\varepsilon^3)$ and squared gradient $O(\varepsilon^{-2})$. Smoothing in the regular part and a diagonal choice of approximants complete the recovery. The lower bound and recovery imply strong resolvent convergence of the one-leg difference operators to $-\Delta_F$, for example by the variational minimization of a resolvent quadratic form.

For the actual reflection reconstruction, use the positive part of $P_h$ and observation duration $2\tau_h$. The energy at one-leg difference spectral value $s$ is
$$
-\frac{\log((1-\tau_h s)^2)}{2\tau_h}.
$$
It converges uniformly to $s$ on every fixed bounded energy range. A continuous cutoff and strong resolvent convergence control the bounded-energy part of each fixed vector. The contraction or unitary norm bound controls the complementary tail, whose norm can be made arbitrarily small using the spectral projections of the limit. Zero modes of $P_h$ are quotiented in the reflection Hilbert space, and for a common-space unitary comparison they may be given the identity. Their difference energy is $1/\tau_h$. Thus the Euclidean powers and reconstructed real-time groups converge strongly to $\exp(t\Delta_F)$ and $\exp(it\Delta_F)$, respectively.

At either end, the radial measure is $R^2\,dr$ up to an overall constant. In angular degree $\ell$, multiplication by $R$ turns the radial operator into $-\partial_r^2+R''/R+\ell(\ell+1)/R^2$, with inverse-square coefficient $2\ell(\ell+1)$. For $\ell\ge1$ the endpoint is limit point. For $\ell=0$ the two zero-energy radial solutions are a constant and $\int dr/R^2$. Both are locally square-integrable in the original radial measure, but the second has infinite Dirichlet energy. The Friedrichs form picks the branch $Rf\to0$ at both ends. The two short-arc epochs therefore select the tip condition through their form limit.

## Accuracy of the prime-power clock on one positive mode {#ou-actual-positive-prime-power-clock}

`ARGUED` Use the intrinsic Friedrichs operator $H=-\Delta_F$ above and fix a mass $m>0$. Give the heat transfers $e^{-sH}$ a random duration with positive arithmetic rates. At integer mesh $N\ge2$, the jump $n/N$ for $2\le n\le N^2$ has rate

$$
\nu_N(n/N)=\frac{\Lambda(n)e^{-m^2n/N}(n/N)^{-3/2}}{2\sqrt{\pi}\,N}.
$$

The von Mangoldt weight $\Lambda(n)$ is positive only at prime powers. With the mass factor $e^{-tm}$, the finite compound Poisson clock gives the exponent

$$
\Phi_N(\lambda)=m+\sum_n\nu_N(n/N)(1-e^{-\lambda n/N})
$$

at energy $\lambda$. Thus $e^{-t\Phi_N(H)}$ is a positive average of heat transfers multiplied by the mass factor. Replacing the arithmetic measure by Lebesgue measure gives $\sqrt{m^2+\lambda}$. Indeed, for $f_\lambda(s)=e^{-m^2s}(1-e^{-\lambda s})s^{-3/2}$ the integral $\int_0^\infty f_\lambda(s)\,ds$ is $2\sqrt\pi(\sqrt{m^2+\lambda}-m)$. Differentiate in $\lambda$ and integrate back from zero.

### The error given by the critical line {#ou-actual-prime-power-critical-line-error}

Put $F_\lambda(z)=\int_0^\infty f_\lambda(s)s^{z-1}\,ds$. For $\operatorname{Re}z>1/2$,

$$
F_\lambda(z)=\Gamma(z-3/2)\big((m^2)^{3/2-z}-(m^2+\lambda)^{3/2-z}\big).
$$

Integrate the two terms separately for $\operatorname{Re}z>3/2$ and extend analytically. The singularity at $3/2$ is removable and the residue at $1/2$ is $\lambda$, from $f_\lambda(s)\sim\lambda s^{-1/2}$. Invert on $\operatorname{Re}z>1$ using the Dirichlet series for $-\zeta'/\zeta$. The infinite prime sum in the clock equals the inverse Mellin integral of $-F_\lambda(z)(\zeta'/\zeta)(z)N^{z-1}$ divided by $2\sqrt\pi$. Omitting $n>N^2$ makes an exponentially small error in $N$.

Alpöge's classical RH places each nontrivial zero at $\rho=1/2+i\gamma$. Shift the contour to any fixed $0<a<1/2$. The pole at $z=1$ gives the continuum limit. The pole at $1/2$ gives $-\lambda(\zeta'/\zeta)(1/2)$ and the zeros give terms $-F_\lambda(\rho)e^{i\gamma\log N}$, both multiplied by $N^{-1/2}/(2\sqrt\pi)$. Stirling's formula gives exponential decay of $F_\lambda$ in the vertical strip. Choose horizontal edges at heights a negative power of $\log |\operatorname{Im}z|$ away from the zeros and apply the local partial fraction bound for $\zeta'/\zeta$. The remaining vertical integral is $O(N^{a-1})$ and the zero sum converges absolutely with multiplicities. The error is $O(N^{-1/2})$ uniformly on bounded energy intervals, with a bounded oscillatory coefficient in $\log N$. This measures the clock's energy reading along the same spatial eigenmode. [Alpöge's classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

### A converse from one mode {#ou-actual-prime-power-one-mode-converse}

Fix any $\lambda>0$, for example the first positive radial eigenvalue of the arc body. If along integer meshes the error $\Phi_N(\lambda)-\sqrt{m^2+\lambda}$ is $O_\varepsilon(N^{-1/2+\varepsilon})$ for every $\varepsilon>0$, RH follows. For a real mesh use the infinite sum

$$
A(X)=X^{-1}\sum_{n\ge2}\Lambda(n)f_\lambda(n/X).
$$

Termwise differentiation gives the bracket $f_\lambda(s)+sf_\lambda'(s)$ multiplied by $-X^{-2}\Lambda(n)$. Use $\Lambda(n)\le\log n$, the $O(s^{-1/2})$ bound for $n\le X$, and exponential decay for $n>X$ to get $A'(X)=O(\log(2X)/X)$. The integer-mesh estimate thus extends to $A(X)-F_\lambda(1)$ on real meshes.

For $\operatorname{Re}z>1$, interchange the absolutely converging sum and integral and substitute $s=n/X$ to obtain

$$
\int_0^\infty A(X)X^{-z}\,dX=-F_\lambda(z)\frac{\zeta'(z)}{\zeta(z)}.
$$

The integral near zero is entire in $z$. Above $X=1$, subtract $F_\lambda(1)$ inside the integral. The assumed rate makes the remaining integral holomorphic for $\operatorname{Re}z>1/2$. Restoring $F_\lambda(1)/(z-1)$ gives the original expression, with a possible pole only at $z=1$ in this half-plane. At a nontrivial zero $\rho$ to the right of the critical line the two powers in $F_\lambda(\rho)$ have different moduli and the Gamma factor is nonzero. The right-hand side would have a pole there. The functional equation excludes zeros on the other side of the critical line. At any fixed positive observation time, the mode reading $e^{-t\Phi_N(\lambda)}$ gives the same criterion, since $-\log(y)/t$ has a bounded derivative near its positive limiting value.

## Positive theta scale averaging of the prime-power clock {#ou-actual-positive-theta-clock}

`ARGUED` At mesh $X$, evaluate the clock exponents at meshes $Xe^t$ and take a positive weighted average. This adds the jump rates of the meshes with positive weights. For a bounded law of $t$ reweighted by $e^{t/2}$, the error at critical-line frequency $\gamma$ is multiplied, up to a common normalization, by the original law's characteristic function $\chi(\gamma)$. Take $t$ to be the sum of independent fair choices of $0$ or $\pi/\gamma_j$. The average cancels any prescribed finite set of frequencies $\gamma_j$. For $\operatorname{Re}z>1/2$, each Mellin factor $1+e^{(z-1/2)\pi/\gamma_j}$ remains nonzero. This finite cancellation preserves the preceding one-mode RH criterion.

A fixed bounded interval of log meshes cannot remove every frequency. Center the interval of length $L$ at zero. The entire characteristic function obeys $\chi(0)=1$ and $\log|\chi(z)|\le L|\operatorname{Im}z|/2$. If it vanishes at $D(R)$ distinct positive frequencies through height $R$, Jensen's formula on the circle of radius $eR$ gives $2D(R)\le LeR/\pi$, counting their negative partners as well. Applying the cited zero-counting estimate with the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives a remainder of order $O(\log R/\log\log R)$ that bounds each zero's multiplicity. Together with the main term $R\log R/(2\pi)$ it gives $D(R)\gg R\log\log R$ for the distinct positive ordinates. Fixed $L$ therefore leaves a nonzero leading Fourier coefficient. Its survival rules out an $o(N^{-1/2})$ error along the full integer sequence at a fixed positive energy. [Carneiro, Chandee and Milinovich, *A note on the zeros of zeta and $L$-functions*, Theorem 1](https://arxiv.org/pdf/1503.00955)

The positive even Jacobi theta density from Chapter 3 supplies full cancellation on an unbounded log-mesh interval. Write $K$ for its unnormalized even kernel, in the convention $\int_{\mathbb R}K(t)e^{(z-1/2)t}dt=\xi(z)$. Concretely $K=Q''-Q/4$ with $Q(t)=e^{t/2}\sum_{n\ge1}e^{-\pi n^2e^{2t}}$. Theta inversion makes $K$ even. For $t\ge0$ its termwise coefficients are $4b^2-6b$, where $b=\pi n^2e^{2t}\ge\pi$. This gives positivity and doubly exponential decay at both ends. Two integrations by parts and $x=e^{2t}$ prove the displayed formula for $\operatorname{Re}z>1$, and the integral extends to the whole plane. [Positive theta shift in Chapter 3](ch03-s04-s11-composable-smoothing-windows.md#ou-fejer-exponential-clock-stability) · [Frozen Fourier identity](lean:D5/S3/Analytic/Fourier/XiThetaTransform.source_theta_fourier_eq_xi)

Average the clock exponents at meshes $Xe^t$ with probability density $e^{t/2}K(t)/\xi(1)$. Substituting $Y=Xe^t$ gives the Mellin multiplier $\xi(z)/\xi(1)$. It cancels every pole of $-\zeta'/\zeta$ at a nontrivial zero. Decay in vertical strips follows directly from Stirling's formula and the identity

$$
\xi(z)\frac{\zeta'(z)}{\zeta(z)}
=\frac{z(z-1)}2\pi^{-z/2}\Gamma(z/2)\zeta'(z).
$$

The pole at $z=1$ still gives the continuum limit. Put $C=(\zeta'/\zeta)(1/2)>0$. The equation $\xi'(1/2)=0$ gives $C=(\log\pi-\psi(1/4))/2$, where $\psi$ is the digamma function. Add the positive heat drift $C\lambda/(2\sqrt{\pi Y})$ at each mesh $Y$. Its average cancels the residue at $z=1/2$. The cancellation uses the zeros of $\xi$, wherever they lie in the critical strip. Move the contour further to $\operatorname{Re}z=-3/4$. The coefficient of $s^{1/2}$ in $f_\lambda(s)$ is $-\lambda(m^2+\lambda/2)$, giving the residue of $F_\lambda$ at $-1/2$. The compensated exponent exceeds the continuum limit by

$$
\frac{\lambda(m^2+\lambda/2)\xi(-1/2)(\zeta'/\zeta)(-1/2)}{2\sqrt\pi\,\xi(1)}X^{-3/2}+O(X^{-7/4})
$$

on bounded energy intervals. At fixed $\lambda>0$ the coefficient is positive. Here $\xi(-1/2)=\xi(3/2)>0$, and the functional equation gives $(\zeta'/\zeta)(-1/2)=\log(2\pi)-\pi/2-\psi(3/2)-(\zeta'/\zeta)(3/2)>0$. For the first three terms use $\log(2\pi)>7/4$, $\pi/2<11/7$ and $\psi(3/2)=2-\gamma_{\rm E}-2\log2<1/6$. The Mangoldt series makes the last term positive.

For a finite integer implementation, truncate the shifts to $|t|\le L_X$ with $L_X=\log\log X+O(1)$. The doubly exponential tails make the error of renormalizing smaller than any prescribed inverse power. Interpolate positively between the two integers bracketing each retained $Y=Xe^t$, keeping mean mesh $Y$. The infinite prime sum has second derivative $O(\log(2Y)/Y^2)$ by the same differentiated-sum bounds as before, split at $n=Y$. The average interpolation error is $O(X^{-2}\log(2X))$ since the theta shift has all exponential moments. The smallest mesh has order $Xe^{-L_X}$. Truncating the prime powers at the square of each integer mesh therefore costs less than the indicated power error. The finite positive average of integer-mesh clocks preserves the coefficient and the remainder.

## Scalar and tangent frames in one positive transfer {#ou-actual-positive-connection-transfer}

`ARGUED` Keep the symmetric short-arc weight $W_h(x,y)$, row mass $d_h(x)$, and stationary measure above. Let $U_{xy}:T_yM\to T_xM$ be the tangent restriction of the minor normal-plane rotation, with $U_{yx}=U_{xy}^*$ on the reverse edge. When the entire minor normal arc lies in the Gauss image, this transports the tangent frame along its inverse path exactly. Sufficiently short links in every regular compact set meet this condition. Near a conical end one can also prescribe a path of meridian pieces and subdivided latitude normal arcs, and use the ordered product of its transports. [Normal transport on the actual arc body](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

Near one tip, let $r$ be the smaller meridian distance of the two endpoints to that tip, and let $\Theta$ be their angular separation. The warped radius is comparable to $r$ there. A linking path that enters radius $r/2$ has length at least $r/2$. Otherwise its angular variation gives a lower bound $c r\Theta$. Hence $r\Theta$ is controlled by endpoint distance. Join along a meridian to the smaller endpoint latitude, then subdivide its angular arc into pieces of size $\delta\le c'r$. Each minor normal arc has axial displacement $O(\delta^2)$, stays in the Gauss image and pulls back to length $O(r\delta)$. Rational angular points are available on the same rational latitude. Use this path when an endpoint's axial distance to the Gauss image boundary is of order $\sqrt h$ or smaller. On the remaining links the axial displacement is $O(d+d^2/r^2)=O(d)$, where $d\le h$ is the intrinsic endpoint distance. Every marked path then has length $O(d)$, and the local transport on regular compact sets keeps its original formula.

For a finite-mesh experiment with physical lengths, select the meridian and subdivided latitude prescription when either endpoint has axial deficit $1-|n_0|\le\eta_h$, where $n=\sqrt2N$ is the cleared normal and $\sqrt h\le\eta_h\le2\sqrt h$. One may choose $\eta_h$ rational and compare these deficits exactly at rational sites. For small $h$, selected pairs lie in the same tip collar. In a collar put $r_*=\min(r_x,r_y)$ and let $\Theta$ be the shorter angular separation. A meridian joins the larger radius to $r_*$ in length $|r_x-r_y|$. A competitor reaching radius $r_*/2$ pays at least $r_*/2$, while any shorter competitor staying above that radius pays at least a constant times $r_*\Theta$, since $R(r)\asymp r$ in the collar. Hence $|r_x-r_y|+r_*\Theta\le C d_g(x,y)$. Subdivide the latitude into pieces of angular size $\delta\le c r_*$. On the minor normal arc over one such piece the axial coordinate and its derivative in a unit-interval parameter vary by $O(\delta^2)$, by normalizing the straight chord of the two normals. The derivative of the angular direction is $O(\delta)$. The inverse Gauss chart puts the path at radius comparable to $r_*$ and gives piece length $O(\delta^2+r_*\delta)$. Summing gives the uniform length bound for selected paths. For an unselected pair in a collar, $r_*\gtrsim\sqrt h$ because the axial deficit is comparable to $r_*$ there. Put $d=d_g(x,y)\le h$. The angular bound gives $\Theta\lesssim d/r_*$. In the normalized straight chord of its two normals, the axial coordinate varies by $O(d+\Theta^2)$ and has derivative of that order, by expanding the normalization factor. Since $d+\Theta^2=O(d)$, the margin of order $r_*$ keeps the whole arc in the belt. The inverse path has length $O(d+\Theta^2+r_*\Theta)=O(d)$. Away from the collars the smooth inverse Gauss chart gives the same bound. Thus every marked edge has length at most $C d_g(x,y)$. The selector is eventually inactive on each regular compact set, preserving the form limit below. Rational angles at the common latitude keep the replacement rotors rational.

The one-leg vector transfer is

$$
(A_h^\nabla f)(x)=d_h(x)^{-1}\int W_h(x,y)U_{xy}f(y)\,d\mu(y).
$$

Reverse-edge adjoints and symmetric weights give self-adjointness. Convexity of squared norm and row normalization give contractivity. The two-leg transfer $(A_h^\nabla)^2$ is therefore positive. A scalar fiber with $U_{xy}=1$ recovers the scalar transfer above.

In the fixed $L^2$ space write $v=\sqrt{\rho_h} f$ with $\rho_h=d_h/\int d_h\,d\mu$. Put $\tau_h=h^2/14$. The one-leg generator has form

$$
\frac{1}{2\tau_h\int d_h\,d\mu}\iint W_h(x,y)|f(x)-U_{xy}f(y)|^2\,d\mu(y)d\mu(x).
$$

In a regular orthonormal frame take $y=\exp_x(h\xi)$. The first-order short-arc matrix gives $U_{xy}f(y)=f(x)+h\nabla_\xi f(x)+O(h^2)$. Apply the weak difference quotient argument componentwise, pulling back the displacements against smooth tests and adding the connection term in the weak limit. The local covariance is still $I/7$, so the form limit is $\int|\nabla v|^2d\mu$. For recovery, truncate the fiber norm and then cut away the $\varepsilon$ neighborhoods of the tips. Their volume is $O(\varepsilon^3)$ and the added energy of a bounded section is $O(\varepsilon)$. Smooth approximation on the regular body then gives the Friedrichs form of the tangent connection Laplacian $K=\nabla^*\nabla$. The logarithm of the squared transfer uses the same bounded-band scalar limit as above.

### Reflection with an oriented return record {#ou-actual-positive-connection-reflection}

At each site of a finite arc graph attach an oriented frame $F\in SO(3)$. Keep the original scalar transition probabilities for $i\to j$ and update the frame by $U_{ji}F$. Haar invariance in each fiber and the stationary scalar weights make the one-leg process $B$ reversible. Site functions give the scalar sector. For a fixed unit vector $a$, the frame function $F\mapsto f_i\cdot Fa$ embeds the tangent sector. Its squared norm is $\sum_i\mu_i|f_i|^2/3$ and its conditional mean is the action of $A_h^\nabla$. One positive prime-power clock, built from powers of $B^2$ with positive weights, acts on both sectors.

Reflection replaces each edge by its inverse and inverts the ordered product of a closed word. Put the reflection cut between two two-leg observations. The conditional score at the first state of the positive half is $u$ and its reflected pairing is $\|Bu\|^2$. Each half may retain its own sequence of frames in order. Two paths with equal endpoints and time can therefore agree in the scalar sector and give different oriented return readings in the retained frame record.

### Detecting different returns after positive clock averaging {#ou-actual-clock-bridge-variance}

`ARGUED` Work on a finite reversible graph with the same scalar transitions and tangent rotors. Let $S=\sum_n a_n A^n$ and $V=\sum_n a_n(A^\nabla)^n$, where $a_n\ge0$ and $\sum_n a_n\le1$. This includes jump-clock killing. If $S_{xy}>0$, give a path from $x$ to $y$ the weight $a_n$ times its $n$ scalar transition probabilities and divide by $S_{xy}$. Write $U$ for its ordered map from the fiber at $y$ to the fiber at $x$, and $M_{xy}=\mathbb E[U\mid x,y]$. Then $V_{xy}=S_{xy}M_{xy}$. Reversibility and edge adjoints give $M_{yx}=M_{xy}^*$ because reversal multiplies every path weight by the same ratio of stationary masses.

At a root $x$ the difference between three copies of the scalar return and the sum over three orthonormal tangent probes is measured by
$$
\begin{aligned}
D_x&=3(S^2)_{xx}-\operatorname{tr}((V^2)_{xx})\\
&=\sum_y S_{xy}S_{yx}\bigl(3-\|M_{xy}\|_F^2\bigr)
=\frac12\sum_y S_{xy}S_{yx}\,\mathbb E\!\left[\|U-U'\|_F^2\mid x,y\right].
\end{aligned}
$$
The copies $U,U'$ are independent under the same conditioned path law. The last equality follows by expanding the squared difference and using $\|U\|_F^2=3$. Terms with zero scalar weight are omitted. In particular two paths at the same endpoints contribute at least the product of their conditional probabilities times their squared distance, before multiplication by $S_{xy}S_{yx}$. All other contributions are nonnegative. Changing the coordinate frames at the endpoints acts on both $U$ and $U'$ by the same orthogonal multipliers. It leaves this squared distance unchanged. Composing both paths with a common return likewise preserves the distance.

Suppose the graph is connected, there is a positive identity hold at $x$, and positive $a_n$ occur at arbitrarily long lengths. Then $D_x=0$ exactly when every based closed transport at $x$ is the identity. An identity route and any finite based route can both be padded by the hold to a supported length and therefore have positive probability. The $y=x$ term forces their maps to agree. In the other direction, any two paths between fixed endpoints yield a based closed comparison by adding a path from the root and the reverse path back. Trivial closed transport forces each such comparison to vanish, so every conditional variance is zero. The same calculation in the real four-dimensional unit-quaternion representation of $\operatorname{Spin}(3)$ uses $4$ in place of $3$ and detects opposite central signs.

The equal-duration one- and two-right-join paths furnish a direct witness. Close them with the same return and register their unit lifts $q_2=w+v_2$, $q_3=w+v_3$ at the base. Their imaginary norms are equal. For the endpoint axis $k$, $v_2\cdot k=0$ and $|v_3\cdot k|=a$ with $a^2=1/95626$. The skew part of the difference of their tangent rotations is $2w[v_2-v_3]_\times$, where $[b]_\times u=b\times u$. The symmetric and skew parts are orthogonal for the Frobenius norm. Since $\|[b]_\times\|_F^2=2|b|^2$, their squared distance is at least $8w^2a^2>0$. In a marked transfer that assigns positive weights to each of these two actual paths and its reverse, those two marks give this lower bound times their unconditioned weight product in $D_x$. Both paths carry the same duration even if the record conditions on that time. [Matched orthogonal return paths and their quaternion data](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

For a finite rational graph, take the two based triangles with cleared normals $(1,7,0,0)/5$, $(-1,7,0,0)/5$, $(1,0,7,0)/5$, and $(1,0,0,7)/5$. Keep each normal arc in the regular belt and subdivide it into four acute edges in its original plane. For an arc from $n$ to $p$, both of squared norm two, let $c_0=n\cdot p/2$ and $u=p-c_0n$. The five vertices are
$$
n(t)=\frac{(1-bt^2)n+2tu}{1+bt^2},\qquad
b=1-c_0^2,\qquad t=\frac{j}{4(1+c_0)},\quad j=0,\ldots,4.
$$
The endpoint is $p$, and subdivision preserves the exact product because rotations in the same plane add their angles. Using the shared edge only once gives 19 vertices. Take $A=I-K_0/228$ and $A^\nabla=I-K/228$, with uniform site mass and unit edge conductance. Every non-hold step has probability $1/12$. The two 24-edge routes in opposite orders have the same original clock record and trace. Their two rotations have cosine $c=49/51$, sine $s=20/(51\sqrt2)$ and perpendicular axes. Multiplying the two plane rotations gives
$$
\|LR-RL\|_F^2=4s^2(1-c)^2+2s^4=\frac{83200}{6765201}.
$$
Their two unconditioned weights in the same $x$-to-$x$ record are at least $a_{24}12^{-24}$ each. Thus $D_x\ge(a_{24}12^{-24})^2\,83200/6765201$.

For the prime-power clock at time $t>0$, the function $e^{-t\Phi_N(K)}$ is such a mixture of powers of $A^\nabla$. Each heat time $s>0$ has coefficients $e^{-228s}(228s)^n/n!$ by exponentiating $K=228(I-A^\nabla)$. The positive prime time law gives positive mass to $s>0$ whenever it has a nonzero jump rate. For the limiting exponent $\sqrt{m^2+\lambda}$, the same mixing law at time $t$ has density $t e^{-t^2/(4s)-m^2s}/(2\sqrt\pi\,s^{3/2})$ for $s>0$, by the Gaussian Laplace integral. Its $a_{24}$ is strictly positive. On this fixed finite graph the scalar and tangent matrices have bounded spectra. The RH square-root rate and the compensated theta estimate give errors $O(N^{-1/2})$ and $O(N^{-3/2})$ for $D_x$ relative to the strictly positive limit. For this step, apply spectral calculus to the first transfers and use contractivity when taking their squares. Arithmetic smoothing preserves the distinction measured by the paired registered return. [Raw prime-power clock](#ou-actual-prime-power-critical-line-error) · [Positive theta compensation](#ou-actual-positive-theta-clock)

### An explicit continuum separation from the arc-body curvature {#ou-actual-tangent-curvature-clock-gap}

For the regular warped metric $dr^2+R^2g_{S^2}$, $R''=-2R-1$, $(R')^2=1/2-2R-2R^2$, and $R\le(\sqrt2-1)/2$. The radial and tangential sectional curvatures are
$$
-\frac{R''}{R}=2+\frac1R,\qquad
\frac{1-(R')^2}{R^2}=2+\frac2R+\frac1{2R^2}.
$$
Thus $\operatorname{Ric}\ge (8+4\sqrt2)g$. For a smooth compactly supported one-form $\alpha$, write $\nabla\alpha=B+C$ with $B$ symmetric and $C$ skew. Pointwise, $|d\alpha|^2=2|C|^2$ and $|\delta\alpha|^2=(\operatorname{tr} B)^2\le3|B|^2$. The integrated Weitzenböck identity gives
$$
(8+4\sqrt2)\|\alpha\|_2^2
\le \|d\alpha\|_2^2+\|\delta\alpha\|_2^2-\|\nabla\alpha\|_2^2
\le 2\|\nabla\alpha\|_2^2 .
$$
Closure of the compactly supported form extends the bound to the full tangent Friedrichs domain. Therefore $K\ge 4+2\sqrt2$. The scalar Friedrichs operator $H$ retains its constant mode. The $O(\varepsilon)$ tip cutoff energy above puts this mode in the scalar form domain.

Use normalized volume and prepare three unit sections from any measurable orthonormal frame, with common scalar input $1$. Let $S=e^{-t\Phi(H)}$ and $V=e^{-t\Phi(K)}$ for an increasing clock exponent $\Phi$. Then
$$
3\|S1\|_2^2-\sum_{j=1}^3\|V e_j\|_2^2
\ \ge\
3\bigl(e^{-2t\Phi(0)}-e^{-2t\Phi(4+2\sqrt2)}\bigr).
$$
The bound applies to the raw prime-power clock, the compensated clock and the limiting relativistic clock. Its positivity uses a strictly increasing exponent and comes from the intrinsic curvature with the same clock applied to both sectors.

## Two prime-clock scales on the same arc-body graph {#ou-actual-paired-theta-scale}

`ARGUED` Let $\Phi_X(E)$ be the positive theta-compensated prime-power exponent at integer scale $X$, with mass $m>0$, and put $Q(E)=\sqrt{m^2+E}$. Write $c(E)$ for the positive residue coefficient in the preceding theta calculation. For any fixed $t>0$, put $F_X(E)=e^{-t\Phi_X(E)}$, $T(E)=e^{-tQ(E)}$, and $C(E)=-t c(E)e^{-tQ(E)}$. Use the same registered graph, edge transport, preparation, and observation window at the two arithmetic scales $X$ and $2X$.

On $\Re z=-3/4$, the powers in the Mellin bracket have real exponent $9/4$ and the vertical integrand decays exponentially. After removing the explicit residue this bounds the remainder by $O_m((1+E)^{9/4}X^{-7/4})$. For the finite positive integer implementation, differentiating $f_E(s)=s^{-3/2}e^{-m^2s}(1-e^{-Es})$ gives $|s^j f_E^{(j)}(s)|\le C_m E s^{-1/2}e^{-m^2s/2}$ for $0\le j\le2$. In the prime sum $Y^{-1}\sum_{n\ge2}\Lambda(n)f_E(n/Y)$ the second derivative is bounded by $C_m E Y^{-3}\sum_n (n/Y)^{-1/2}e^{-m^2 n/(2Y)}\log n=O_m(EY^{-2}\log(2Y))$. The drift contributes $O_m(EY^{-5/2})$. Averaging the mesh interpolation bounds against the theta shift law incurs $O_m(EX^{-2}\log(2X))$, absorbed by the same Mellin remainder. Discarding the theta tails and the prime powers beyond the squared meshes costs less than any inverse power for $E\le bX$ with fixed $b$. Thus on this band

$$
\Phi_X(E)-Q(E)=X^{-3/2}c(E)+O_m((1+E)^{9/4}X^{-7/4}).
$$

Take $b>0$ sufficiently small. Dividing the energy bound by $Q$ gives $\Phi_X\ge Q/2$ on $E\le bX$ for all sufficiently large $X$. A second-order Taylor bound there uses at most $t^2e^{-tQ(E)/2}$ times the squared energy error. The exponential absorbs each polynomial in $E$. For $E>bX$, monotonicity gives $\Phi_X(E)\ge\Phi_X(bX)\ge Q(bX)/2$, so all the rescaled terms on this tail are exponentially small. This gives

$$
\sup_{E\ge0}\big|X^{3/2}(F_X(E)-T(E))-C(E)\big|=O_{m,t}(X^{-1/4}).
$$

Thus $X^{3/2}(F_X-F_{2X})/(1-2^{-3/2})\to C$ uniformly on $[0,\infty)$. This estimate applies in operator norm to every nonnegative self-adjoint graph generator, with the same error bound. The two transfers share exactly the term $T$ of that graph before subtraction.

Let the spatial graphs converge in the common-space strong resolvent sense to the scalar or tangent Friedrichs generator $L$ of the arc body. Let the registered inputs $u_h$ converge in norm to $u$ and the uniformly bounded self-adjoint window operators $M_h$ converge strongly to $M$. For an indicator window one may take its average on each cell. The cell averages converge strongly as multiplication operators by approximation of bounded measurable functions in measure by continuous functions. Use $q_{X,h}=\langle F_X(L_h)u_h,M_h F_X(L_h)u_h\rangle$. For every joint refinement $h=h_X\to0$,

$$
\frac{X^{3/2}(q_{X,h}-q_{2X,h})}{1-2^{-3/2}}
\longrightarrow 2\operatorname{Re}\langle T(L)u,M C(L)u\rangle.
$$

Indeed the normalized transfer difference converges in norm on the indicated inputs to $C(L)u$, by uniform spectral approximation and strong resolvent convergence for the continuous function $C$ vanishing at infinity. The two unscaled transfers converge on the same inputs to $T(L)u$. For the quadratic difference, pair the normalized vector difference with $M_h$ applied to the sum of the two vectors and take the real part. This proves the same formula term by term for any fixed signed sum of scalar and tangent readings. The positive-time restriction supplies the uniform spectral bound even for inputs with no finite energy moment.

For an explicit sign, use the full window, the scalar constant $1$, and three registered unit tangent sections $u_j=N i_j$ in the Gauss quaternion gauge. Take the signed reading $3q^H(1)-\sum_j q^K(u_j)$, where $H$ is the scalar generator and $K$ the tangent generator. The scalar constant has zero energy and $c(0)=0$. The limiting coefficient is

$$
2t\sum_j\langle u_j,c(K)e^{-2tQ(K)}u_j\rangle>0.
$$

The curvature comparison puts the spectrum of $K$ strictly above zero, and the scalar multiplier in this integral is strictly positive at every positive energy. Thus any convergent family of registered graphs preserves a positive two-scale signed signal eventually, with no relation between its spatial refinement rate and $X$.

The 19-vertex graph above gives a fixed finite witness. Use $L_h=K$ on its tangent sector and $L_h=K_0$ on its scalar sector. Let $\mathcal E$ be the tangent edge energy with unit conductances and $v$ the tangent value at the common root. The two simple length-12 loops have perpendicular rotation axes with cosine $49/51$. Their two squared displacements sum to at least $(4/51)|v|^2$ and at most $24\mathcal E$, by telescoping each 12-edge product and applying Cauchy–Schwarz. Every vertex is within six edges of the root on one of the loops. Thus $\|u\|\le(\sqrt{306}+\sqrt6)\sqrt{\mathcal E}<20\sqrt{\mathcal E}$ for the uniform site masses. The degrees are at most three, so $\mathcal E\le 114\|u\|^2$. The graph tangent spectrum lies in $[1/400,114]$. Since each of the three unit frame inputs has squared norm one, the two-scale coefficient on this graph is at least $6t c(1/400)e^{-2tQ(114)}>0$.

### Rational realization using the original path edges {#ou-actual-paired-theta-rational}

On one rational reversible graph, write $B=(I+A)/2$ for its lazy transfer and $L_h=(I-B)/\Delta$, with positive rational epoch $\Delta$. For each heat duration $s>0$ in the finite prime-power clock choose a positive rational $s'$, let $N=\lceil s'/\Delta\rceil$, and put $a=s'/(N\Delta)\le1$. The rational probability polynomial

$$
P_{s,K}(B)=\left(\frac{\sum_{j=0}^K a^j B^j/j!}{\sum_{j=0}^K a^j/j!}\right)^N
$$

obeys $\|P_{s,K}(B)-e^{-sL_h}\|\le |\log(s'/s)|/e+Na^{K+1}/(K+1)!$. The exponential of $-s'L_h$ is the $N$th power of the Poisson average of $B^j$ of mean $a$. The conditional averages over $j\le K$ and $j>K$ both have spectral values in $[0,1]$. Conditioning on $j\le K$ thus costs at most the deleted probability, bounded by $a^{K+1}/(K+1)!$ via the Poisson factorial moment. Telescope the $N$ factors. Differentiation in log duration gives $\sup_{E\ge0}sE e^{-sE}=1/e$, yielding the time approximation term. Each factor draws a finite rational count and follows that many original lazy steps with their ordered edge transports. The factor uses $K+1$ weights even when $N$ is large.

Choose rational nonnegative drift $D'$ and rational positive rates $\nu_j'$ for the corresponding heat durations $s_j$. The generator

$$
G_0=\frac{D'}{\Delta}(I-B)+\sum_j\nu_j'(I-P_{s_j,K_j}(B))
$$

approximates $\Phi_X(L_h)-mI$ to any prescribed operator norm accuracy. The bound combines the heat average errors weighted by their rates, the total rate error, and $|D-D'|/\Delta$. The drift acts as an exact single lazy step in the generator. For $r=D'/\Delta+\sum_j\nu_j'>0$, write $G_0=r(I-B_0)$, where $B_0$ is the corresponding convex combination of $B$ and $P_{s_j,K_j}(B)$. It is rational, positive and preserves the scalar constant. The same Poisson polynomial with base $B_0$ and epoch $1/r$ approximates $e^{-tG_0}$ with any prescribed error. The scalar and tangent updates use the same choices of original paths.

Multiplying by a common positive rational approximation to $e^{-tm}$ keeps the scalar constant readings exactly equal across the two clock scales. All operators in the generator approximation are functions of $B$, so the exponential error from approximating the generator is at most $t\|G_0-(\Phi_X(L_h)-mI)\|$. Take the generator, outer Poisson and mass-factor errors at most $X^{-2}$ for each scale. These bounds are $o(X^{-3/2})$ on the entire graph, independently of its maximum energy. The rational transfers realize the same normalized two-scale coefficient on the original spatial edges.

## Recovering registered transport from the two-scale coefficient {#ou-actual-paired-theta-transport}

`ARGUED` Take the actual paths with one and two right joins at equal geometric clock, and keep common source and target frames. Let $R_i$ carry a source vector to the target fiber along route $i$. Use the same injection $J$ from that target fiber into the prepared fields of a connection operator $L$ for each route, for example a fixed envelope in a registered target chart. To read the signed transport component for input $b$ and analyzer $a$, use the two full-window squared norms of $F_X(L)J(a+R_i b)$ and $F_X(L)J(a-R_i b)$, and divide their difference by four. Polarization gives $\langle Ja,F_X(L)^2 J R_i b\rangle$ in the real Hilbert space. [Matched physical right joins](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks)

The normalized difference of these readings at scales $X$ and $2X$ tends to $-a^T B_t R_i b$, with

$$
B_t=J^*\big[2t c(L)e^{-2tQ(L)}\big]J.
$$

The time-$2t$ version of the preceding transfer expansion gives this formula, also under common strong resolvent refinement with converging basis preparations. The scalar multiplier vanishes at zero and is positive at every positive energy. Hence $B_t$ is positive definite exactly when $J^{-1}(\ker L)=\{0\}$. The tangent curvature comparison gives this condition for the actual body. On a connected signed spin graph it holds if some loop has coherent holonomy $q\ne1$. The kernel of the edge energy consists of parallel sections, and a nontrivial left quaternion multiplication fixes only zero. The matrix of all readings is $-B_tR_i$, so equality of readings in a complete common frame is equivalent to equality of registered transport. A signed spin frame distinguishes opposite central signs. A tangent frame distinguishes proper rotations and identifies the opposite lifts of each rotation.

At finite $X$, the same polarization gives the two-scale route matrix $-A_{X,h}R_i$, where $A_{X,h}=J^*[F_{2X}(L_h)^2-F_X(L_h)^2]J$. Applying the identity in the same preparation gives the calibration matrix $-A_{X,h}$. In a common convergent graph family with fixed nondegenerate limit, $X^{3/2}A_{X,h}/(1-2^{-3/2})$ tends to $B_t$. In particular $A_{X,h}$ is eventually invertible, and dividing by the measured calibration matrix recovers $R_i$ exactly from exact data at the finite scales. If the route and calibration errors in operator norm are each at most $\eta<\sigma_{\min}(A_{X,h})$, the error in the recovered rotation is at most $2\eta/(\sigma_{\min}(A_{X,h})-\eta)$. This follows by subtracting the exact matrix product before multiplying by the perturbed inverse. Thus the positive-time arithmetic expansion sets the scale of the noise amplification.

With all output components observed, two nonparallel tangent inputs suffice, since a proper rotation fixing both inputs also fixes their cross product. One input can lie on the axis of a relative rotation. For signed spin, any one nonzero quaternion input suffices since multiplication by it is invertible. In the actual small equal-clock pair the tangent transport discrepancy is of order $\varepsilon^2$ at path scale $\varepsilon$. At fixed graph, the normalized finite-$X$ discrepancy has error $O(X^{-1/4})\|R_1-R_2\|$, since a single compressed clock factor multiplies the route matrix difference. The raw signed gap is therefore of order $X^{-3/2}\varepsilon^2$ for exact registered paths and a sufficiently fine common graph whose compression is nondegenerate.

### What an independent change of frame can remove {#ou-actual-paired-theta-frame-orbits}

Close the two physical routes along the same short return chord. Changing the frame at the closed base conjugates its return. For two rotations of angles $\vartheta_1,\vartheta_2\in[0,\pi]$, the minimum Frobenius distance between their conjugates is $2\sqrt2\sin(|\vartheta_1-\vartheta_2|/2)$. To obtain it, write their quaternion lifts as $\cos(\vartheta_i/2)+u_i\sin(\vartheta_i/2)$ with unit imaginary axes $u_i$. The absolute real part of the relative lift is maximized by aligning the axes, since both cosine and sine factors are nonnegative. This yields the distance from the trace formula for a relative rotation.

For the actual small one-join and two-join pair, the common closure gives $\vartheta_i=O(\varepsilon^2)$ and a normalized trace gap with leading term $ABC(A+B+C)\varepsilon^4/6$. The identity $1-\operatorname{tr}R/3=(4/3)\sin^2(\vartheta/2)$ turns that gap into $|\sin(\vartheta_1/2)-\sin(\vartheta_2/2)|\asymp\varepsilon^2$, by factoring the difference of squares and using the upper bound $O(\varepsilon^2)$ on the sum. Even independently rotated closed frames leave a discrepancy of order $\varepsilon^2$. The invariant $\|R-I\|_F=2\sqrt2\sin(\vartheta/2)$ reads it directly from the calibrated matrix and is 1-Lipschitz in Frobenius norm. For open routes with independently chosen frames at both ends, the independent left and right rotation actions are transitive, which makes the common closing path part of this observation protocol.

After identity calibration one can read the angle with a scalar isotropic probe. Pick independent uniform unit tangent vectors $a,b$ and measure $|a^T(R-I)b|$. The two nonzero singular values of $R-I$ equal $2\sin(\vartheta/2)$. For any fixed vector $y$, the mean of $|a^Ty|$ is $|y|/2$. With $u$ the rotation axis, $u^Tb$ is uniform on $[-1,1]$, so the mean of $\sqrt{1-(u^Tb)^2}$ is $\pi/4$. Hence the mean absolute reading is $(\pi/4)\sin(\vartheta/2)$. This gives an order-$\varepsilon^2$ scalar gap without an external frame across trials. Each trial uses the same local preparation for its return and identity reading. Any fixed conjugation-invariant $C^2$ scalar has zero derivative at the identity because the rotation action on its tangent Lie algebra has no invariant linear functional. Its gap on the same small loops is at most order $\varepsilon^4$. The trace realizes that order.

### A native Hopf readout on a rational signed arc graph {#ou-actual-paired-theta-native-spin}

Let $m_0=(0,1,1,0)$, $m_1=(0,1,-1,0)$, $m_2=(1,0,0,1)$ and $m_3=(1,0,0,-1)$ be orthogonal cleared normal vectors of squared length two. Put $a=24/25$, $b=7/25$, $c=a^2-b^2=527/625$, and $s=2ab=336/625$. Use the four cyclic cleared vertices

$$
m_0,\quad cm_0+sm_1,\quad c^2m_0+csm_1+csm_2+s^2m_3,\quad cm_0+sm_2.
$$

The second quadrilateral swaps $m_2,m_3$. Each adjacent unit-normal dot is $c$, and the real coordinate of each cleared normal has absolute value at most $\max(s,cs+s^2)<a$. Normalizing a positive chord between adjacent unit normals divides by at least $a$. All minor arcs thus remain in the regular normal belt and pull back to actual paths. Reflection in the $k$ coordinate exchanges the two quadrilaterals. Their corresponding physical edge lengths agree, and both orders of visiting the two loops have equal overlap clocks edge by edge and equal elapsed time at common speed. This finite construction uses squares on the normal sphere and inverse Gauss paths on the body. The physical right-join paths in the preceding argument use induced geodesics. [Actual bilateral edge transport](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

In the registering gauge $X=NY$, the edge from cleared $n$ to $p$ transports signed spin by left multiplication by $\overline{2+\bar n p}/(4a)$. Indeed, writing $u=(1+\bar N P)/\sqrt{2+2c}$, the tangent action is $Y\mapsto u^{-1}Yu$ and the continuous spin path starts at identity. All edge factors are rational unit quaternions. Their chronological products give the two returns

$$
q_L=(385823,16464,-56448,-16464)/390625,\qquad
q_R=(385823,56448,-16464,16464)/390625.
$$

The ordered returns $q_Lq_R$ and $q_Rq_L$ are conjugate by $q_L$, so their rotation angles are exactly equal. Their registered directions can be compared in one common root frame. The resulting distinction depends on that registration.

The graph has six vertices, with unit edge conductances and uniform mass. For a root spinor $v$, the four-edge left loop gives $|1-q_L|^2|v|^2=(9604/390625)|v|^2\le4\mathcal E$, where $\mathcal E$ is the total edge energy. Each site is within two edges of the root. Telescoping along those paths gives $\|u\|\le(625/49+\sqrt2)\sqrt{\mathcal E}<15\sqrt{\mathcal E}$. The maximum degree is three, so the spin connection spectrum is in $[1/225,36]$.

Let $J$ insert a spinor isometrically at the root. The spin operator and $J$ intertwine simultaneous right multiplication by unit quaternions. Hence $J^*F_X(L)J$ commutes with every right multiplication. On a single quaternion line this makes it left multiplication by its value on $1$. Self-adjointness makes that value a real scalar $\alpha_X$. By the transfer expansion,

$$
\alpha_X=\alpha_\infty-t\beta X^{-3/2}+O(X^{-7/4}),\qquad
\alpha_\infty=\langle J1,e^{-tQ(L)}J1\rangle,\quad
\beta=\langle J1,c(L)e^{-tQ(L)}J1\rangle>0.
$$

Prepare $q_Lq_R$ and $q_Rq_L$ with the same native address 55, whose left and right factors are $(1-i-j+k)/2$ and $(1-i+j-k)/2$. The two gate overlaps are both $20906042669546915181697/23283064365386962890625$. The $k$-coordinate of $H_i(z)=z i\bar z$ differs at their normalized outputs by $d_H=1717373006626987809792/23283064365386962890625$. These fractions follow by multiplying the displayed quaternions and taking dot products. After clock transfer take the Hopf coordinate of the coherent root amplitude. The coordinate gap is $\alpha_X^2 d_H$. Its normalized $X$ minus $2X$ difference tends to $-2t\alpha_\infty\beta d_H$, of magnitude at least $2t c(1/225)e^{-2tQ(36)}d_H$. The rational Poisson realization preserves the right-multiplication symmetry and the coefficient. The two routes and two arithmetic scales all use the same address and same Hopf coordinate.

For a stochastic implementation, sample two independent copies of the rational clock path from the root with the same prepared spinor. Write $V,V'$ for their returned signed spinors, using zero for a killed path or a different endpoint. Reversibility gives the compressed transfer as their common mean. The $k$-coordinate of $(V i\bar V'+V'i\bar V)/2$ has expectation equal to the $k$-coordinate of $H_i(\mathbb E V)$ by independence. This implements the same coherent quadratic readout using the original path samples.

### A finite positive clock at scales 16 and 32 {#ou-actual-paired-theta-finite-clock}

`ARGUED` Change the spin gauge along a spanning tree so the shared edge has identity action and the return of each length-three alternative carries its original loop spinor. Write $D(z)=(2-z)^2-1$, $A(z)=(3-z)D(z)-2(2-z)$ and $q_L+q_R=w+v$ with $v$ imaginary. Eliminate the two interior vertices on each length-three branch of $L/6-zI$. Their inverse has diagonal $(2-z)/D(z)$ and off-diagonal $1/D(z)$. The two endpoint diagonal blocks after elimination are $A(z)/D(z)$, and the off-diagonal blocks are left multiplication by $-(D(z)+q_L+q_R)/D(z)$ and its quaternion conjugate. The root diagonal of the resolvent is therefore

$$
\frac{D(z)A(z)}{P(z)},\qquad P(z)=A(z)^2-(D(z)+w)^2-|v|^2.
$$

At a simple real root $z_j$ of $P$, the spectral energy is $E_j=6z_j$ and its root mass is $\omega_j=-D(z_j)A(z_j)/P'(z_j)$. Exact real root isolation finds six simple roots and positive masses. The least energy is between $0.01173378162099$ and $0.01173378162100$. This reduces the root amplitude to $\alpha_X=\sum_j\omega_j e^{-t\Phi_X(E_j)}$.

For a concrete positive quadrature take $m=1$, $t=1/4$, and integrate in the mesh variable $Y$ on $[X/8,8X]$. The unnormalized shift weight is $e^{u/2}K(u)\,dY/Y$ with $u=\log(Y/X)$. Use the first eight terms of the positive theta series for $K(|u|)$ and two composite Simpson panels on each unit mesh interval. At each quadrature node split the weight between its adjacent integers by the linear interpolation weights, then normalize. Keep the prescribed positive drift and the prime-power cutoff at the square of each integer mesh. Evaluating the six terms by interval arithmetic gives the unnormalized two-scale gap

$$
-0.00164835643733661<d_H(\alpha_{16}^{2}-\alpha_{32}^{2})<-0.00164835643733649.
$$

For this enclosure one may sum only $n\le32N$ at mesh $N$. For $2\le N\le256$, the omitted jump rate is less than $e^{-32}$ by $\log n\le\sqrt{n}$ and $(1-e^{-1/N})^{-1}\le N+1$. This interval applies to the specified finite positive quadrature. It also implies a strict finite rational path gap after rationalizing the transfers with error at most $10^{-8}$ each in operator norm.

## Four vertices suffice for an equal-clock signed order comparison {#ou-actual-theta-minimal-spin-carrier}

`ARGUED` Work in the class of connected simple arc graphs with one prescribed minor normal arc per adjacent pair and the reversed lift on its reverse. Gauge the edges of a spanning tree to identity. Every based closed transport is then a word in the $E-V+1$ chord labels, where $E$ counts unoriented edges and $V$ counts vertices. With at most one chord all closed transports commute. A noncommuting order comparison thus requires $E-V+1\ge2$. Simplicity forces $V\ge4$, and then $E\ge5$.

Reuse the orthogonal cleared basis $m_0,m_1,m_2,m_3$ of the six-vertex graph. Put $c=119/169$, $s=120/169$, $d=3713/4225$ and take

$$
n_0=m_0,\quad n_1=cm_0+sm_1,\quad
n_2=cm_0+s(4273m_1+364m_2+3640m_3)/5625,
$$

with $n_3$ the reflection of $n_2$ in the $k$ coordinate. The identity $4273^2+364^2+3640^2=5625^2$ gives squared norm two. Let $L$ and $R$ be the triangles $0120$ and $0130$, with the common edge counted once. The normal dot list is $(c,d,c)$ on both triangles, since $c^2+s^2(4273/5625)=d$. The positive half-angle cosines are $12/13$ and $63/65$. The real coordinate of each cleared normal has absolute value at most $2464/4875<12/13$, so each minor arc is contained in the regular normal belt. Reflection matches the physical lengths of corresponding inverse Gauss arcs. The two orders therefore agree in both chronological overlap and physical elapsed time at common speed.

Each signed edge quaternion follows from $\overline{2+\bar n p}/(4a_e)$ with the rational half-angle cosine $a_e$ of that edge. Chronological multiplication gives

$$
q_L=(403,40,-4,0)/405,\qquad q_R=(403,4,-40,0)/405,
$$

which do not commute. In the convention that the right factor acts first, $q_Lq_R$ and $q_Rq_L$ have integer numerators $(162089,17732,-17732,\mp1584)$ at denominator $164025$. Address 55 gives the same input–output overlap $8652806699/8968066875$ for both. Its Hopf $k$-coordinate gap in that order is $-114110656/2989355625$. The common frame makes the coordinate comparison well defined. These two returns have equal conjugacy class, since $q_L^{-1}(q_Lq_R)q_L=q_Rq_L$.

In the signed quaternion model of AXIOM-Ω, the ternary operation is $[x,y,z]=xy^{-1}z$ and the reading kernel is $\kappa(x,y)=(1+x\cdot y)/2$, with feature vector $(1,x)/\sqrt2$. Associativity and cancellation follow by quaternion multiplication, and simultaneous left or right multiplication by a unit is an isometry. Here $[q_L,1,q_R]\ne[q_R,1,q_L]$ and the kernel between the two outputs is $1-(176/18225)^2$. The scalar clocks and conjugacy class agree while the registered Ω comparison has a strict deficit.

Use the vertex Laplacian $L_{\rm arc}=6\Delta$ with uniform masses. Its smallest signed-spin energy is positive since a parallel section is fixed at the root by $q_L\ne1$ and hence vanishes. The scalar root compression of the signed spin clock follows from right-multiplication symmetry as above. Its resolvent uses $D=2-z$, $A=(3-z)D-2$ and $P=A^2-(D+w)^2-|v|^2$ with $w+v=q_L+q_R$. The one interior vertex on each length-two branch gives the stated $D$ in the elimination. The primitive polynomial is

$$
2025 z^4-20250 z^3+64800 z^2-64840 z+112.
$$

The root masses are $-D(z_j)A(z_j)/P'(z_j)$ and the corresponding energies are $6z_j$. At $m=1$, $t=1/4$, the same finite positive Simpson quadrature at $X=16,32$ gives the signed Hopf gap in $(0.00090749841190838,0.00090749841190847)$. It also has a nonzero limiting first two-scale coefficient, since its Hopf direction gap and positive spectral residue are both nonzero. This graph attains the vertex and edge minima with rational signed edge quaternions throughout.

## A positive prime clock tuned to a critical-line ordinate {#ou-actual-positive-rh-resonance}

`ARGUED` Fix $m>0$, $0<\varepsilon<1$ and a trial frequency $\gamma>0$. At every prime-power jump of duration $s=n/N$ multiply the raw rate by $1+\varepsilon\cos(\gamma\log s)$. This keeps all retained rates positive. Use the same mass and spatial graph at both arithmetic scales. The continuum exponent $q_\gamma(E)$ is $m$ plus the preceding heat integral weighted by this cosine factor. In particular it lies between $m+(1-\varepsilon)(q(E)-m)$ and $m+(1+\varepsilon)(q(E)-m)$, with $q(E)=\sqrt{m^2+E}$.

The Mellin bracket is
$$
F_{E,\gamma}(z)=F_E(z)+\frac{\varepsilon}{2}\big[F_E(z+i\gamma)+F_E(z-i\gamma)\big].
$$
Using the critical-line theorem, shift the raw contour to $\Re z=1/4$. The pole at one gives the continuum term. The pole of $F_E$ at $1/2$ has residue $E$. The translated poles at $z=1/2\pm i\gamma$ meet poles of $-\zeta'/\zeta$ exactly when the trial frequency is a zero ordinate. Let $M_\gamma$ be the zero multiplicity there, or zero for a frequency with no zero. The double-pole coefficient in $-F_{E,\gamma}(z)(\zeta'/\zeta)(z)/(2\sqrt\pi)$ is $-\varepsilon M_\gamma E/(4\sqrt\pi)$ at each conjugate pole. The real exponent term from the pair is
$$
-\frac{\varepsilon M_\gamma E}{2\sqrt\pi}\frac{\log N}{\sqrt N}\cos(\gamma\log N).
$$
[Formal critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis)

The remaining residues, including the constant terms at the double poles, contribute $O_{m,\gamma,\varepsilon}(N^{-1/2}(1+E)\log(2+E))$. The bounds use the finite parts of the shifted Gamma factors and absolute convergence of the other zero terms. The horizontal contour can use heights a distance $\gg1/\log T$ from the zeros by the zero count. On the new vertical line the Mellin bracket is bounded by $(1+E)^{5/4}$ times the shifted Gamma factors, so the integral is $O_{m,\gamma,\varepsilon}(N^{-3/4}(1+E)^{5/4})$. Truncating at $n=N^2$ costs exponentially little for $m>0$.

For positive $t$, let $T_{N,\gamma}(t,E)=e^{-t\Phi_{N,\gamma}(E)}$. The modulated exponent is bounded below by $m+(1-\varepsilon)(\Phi_N(E)-m)$ for the raw unmodulated exponent $\Phi_N$. On $E\le bN$ for small fixed $b>0$, the raw Mellin bound gives $\Phi_N\ge q/2$. Hence the derivative bounds for the exponential carry an exponentially decreasing energy factor throughout the Taylor segment between $q_\gamma$ and $\Phi_{N,\gamma}$. The square of the exponent error contributes $O_{m,t,\gamma,\varepsilon}(N^{-1}\log^2N)$ after that factor absorbs the powers of $E$. Above $bN$ monotonicity gives exponential suppression of the transfers. Thus the expansion holds uniformly over all $E\ge0$:
$$
T_{N,\gamma}(t,E)=e^{-tq_\gamma(E)}
+\frac{\log N}{\sqrt N}\cos(\gamma\log N)k_\gamma(t,E)+O_{m,t,\gamma,\varepsilon}(N^{-1/2}),
\qquad
k_\gamma(t,E)=\frac{t\varepsilon M_\gamma E}{2\sqrt\pi}e^{-tq_\gamma(E)}.
$$

Choose $N_j$ as the nearest positive integer to $\exp(2\pi j/\gamma)$. Comparing $N_j$ and $2N_j$ on one nonnegative self-adjoint graph generator $L$ gives
$$
\frac{\sqrt{N_j}}{\log N_j}\big[T_{N_j,\gamma}(t,L)-T_{2N_j,\gamma}(t,L)\big]
\longrightarrow \big[1-2^{-1/2}\cos(\gamma\log 2)\big]k_\gamma(t,L).
$$
The first phase approaches one and the second approaches $\cos(\gamma\log2)$. The convergence has operator error $O(1/\log N_j)$ uniformly over $L$. The limiting coefficient is zero for a frequency with no critical-line zero. At an actual ordinate it is positive at every $E>0$, with zero only at zero, and its prefactor contains no Gamma attenuation. Compression to the registered preparation is positive definite exactly when the prepared subspace has trivial intersection with $\ker L$. The identity calibration reads the full input-polarized transport at that ordinate, including the signed spin lift in a signed representation. The same estimate allows common strong resolvent refinement at any rate. The finite positive rates and path transfers can be rationalized with operator errors $o(\log N/\sqrt N)$.

### Detuning and a finite signed check {#ou-actual-rh-resonance-detuning}

Let $\gamma_0$ be an isolated actual ordinate and set $\gamma=\gamma_0+\delta$. In an isolating disk on the critical line, remove the simple pole from each factor before multiplying. The remaining simple residues are bounded uniformly for small $\delta$ by $C(1+E)\log(2+E)$. The singular product has two poles with denominator $(z-1/2-i\gamma_0)(z-1/2-i\gamma)$. Summing their residues and the conjugates replaces the oscillatory factor above by
$$
\operatorname{sinc}(\delta\log N/2)\cos\big((\gamma+\gamma_0)\log N/2\big),
\qquad \operatorname{sinc}(x)=\sin(x)/x.
$$
This follows from the divided difference of $N^{z-1}$ at the two poles and extends continuously at $\delta=0$. Two phase sequences separated by $\pi/2$ recover the sinc envelope, up to the nonzero complex scale-difference factor of modulus $|1-B^{-1/2}e^{i\gamma_0\log B}|$ for ratio $B>1$. The frequency resolution has order $1/\log N$.

On the four-vertex signed graph choose $m=1$, $t=1/4$ and rational tuning $\gamma=14.13472514173469$. The Hardy $Z$ function changes sign between this value and $14.13472514173470$. Interval evaluation of its derivative gives strict positivity throughout that interval, so it contains a simple critical-line zero. Use both positive weights $1\pm\frac12\cos(\gamma\log s)$ and write $\alpha_{N,\pm}$ for their scalar root compressions. The scaled contrast
$$
\frac{\sqrt N}{\log N}\big[(\alpha_{N,+}-\alpha_{2N,+})-(\alpha_{N,-}-\alpha_{2N,-})\big]
$$
is enclosed in $(0.26308246065887,0.26308246065891)$ at $N=35$, $(0.34946945643551,0.34946945643556)$ at $N=207$, and $(0.39022121706215,0.39022121706222)$ at $N=1222$. This check uses the four graph energies and root masses from the quartic. In the prime sums, replacing $n\le N^2$ by $n\le\min(N^2,32N)$ costs less than $2e^{-32}$ in each retained exponent at these meshes, since $\log n\le\sqrt n$ and $1/(1-e^{-1/N})\le N+1$. The intervals include that tail.

### Crossed positive transfers cancel the unmodulated drift exactly {#ou-actual-rh-resonance-crossed}

Write $\Phi_{N,\pm}=\Phi_N\pm\varepsilon\Psi_N$, where $\Phi_N$ is the unmodulated exponent and $\Psi_N$ is the signed cosine part of the jump sum. At fixed $t>0$, concatenate the positive experiments $(N,+),(2N,-)$ and compare to $(N,-),(2N,+)$. The graph and total observation time $2t$ are common. With $S_N=\Phi_N+\Phi_{2N}$ and $D_N=\varepsilon(\Psi_N-\Psi_{2N})$, the scalar difference is exactly
$$
e^{-t(S_N+D_N)}-e^{-t(S_N-D_N)}=-2e^{-tS_N}\sinh(tD_N).
$$
The unmodulated exponent occurs as a shared damping factor. At phase-aligned scales the normalized multiplier converges to
$$
\frac{t\varepsilon M_\gamma E}{\sqrt\pi}e^{-2tq(E)}
[1-2^{-1/2}\cos(\gamma\log2)].
$$
At the same four-vertex settings, the crossed difference at the root, including the same normalization, is enclosed in $(0.13284409178549,0.13284409178551)$ at $N=35$, $(0.13053346376326,0.13053346376328)$ at $N=207$, and $(0.12510277136495,0.12510277136498)$ at $N=1222$. Each product is composed on the full graph before root compression.

The interval replay uses SymPy, mpmath and python-flint. Run it from the experiment repository root.

~~~sh
python3 experiments/ch39-omega-research/replay/rational-spin-resonant-clock.py
~~~

## Directed word clusters and a prime clock on the same native generator {#ou-original-prime-directed-clusters}

Can the prime clock act on the original 64-address process while retaining every actual instruction? It can: one outer-clock event records an entire directed instruction word, including empty words and closed returns. Its state transfer is exactly the subordinated transfer of the original generator. A common rescaling of all prime rates also matches the original micro-event intensity and complete Palm word law. Several instructions then occur at one outer time, and recovering native time requires a change of cut preparation. We give the construction and its calibrated resonance coefficient below.

The following deductions are `ARGUED` within the declared `MODEL`. Keep the [native companion's](appendix-h-native-uniform-reflection-certificate.md#ou-native-marked-companion) known complete finite ray orbit $O$, every legal address, finite positive overlap weights, and finite gain. Write $d=|O|$, $\pi(x)=1/d$, with native durations $0<\delta\le\tau_b(x)=-\log u_b(x)\le L$. Give each signed zero occurrence, including every multiplicity copy, its own label $\xi\in\Xi$ with original probability

$$
\rho_\xi=\frac{a_0}{Z_{a_0}(u_0)[a_0^2+(u_0-\gamma_\xi)^2]},
\qquad \sum_\xi\rho_\xi=1.
$$

Draw $\xi$ once and retain it throughout the record. Keep the original $K_\xi=K_{\kappa|\gamma_\xi|}$, stationary two-sided addressed skeleton $Q_\xi$, and mean duration $m_\xi=\mathbb E_{Q_\xi}\tau_0\in[\delta,L]$. Set $P_\xi(x,y)=\sum_{b:g_bx=y}K_\xi(x,b)$ and retain the same Hamiltonian

$$
r_\xi=m_\xi^{-1},\qquad H_\xi=r_\xi(I-P_\xi),
\qquad 0\le H_\xi\le E_*I,\quad E_*=2/\delta.
$$

Inverse-address balance makes $P_\xi$ self-adjoint, and Markov contractivity gives the spectral bound. The original legal graph is connected, so each $H_\xi$ has exactly the constants as its kernel. Denote the separate fixed trial frequency by $\theta>0$, independently of all $\gamma_\xi$. The proved [classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the critical-line input to the arithmetic estimate; it does not select the clock of the probability model below.

### Atomic probability, empty clusters, and the original generator {#ou-original-prime-cluster-law}

Fix $N\ge2$, $m>0$, $0<\varepsilon<1$, and use the preceding positive prime rates

$$
v_N(s)=\frac{\Lambda(n)e^{-m^2s}s^{-3/2}}{2\sqrt\pi N}
[1+\varepsilon\cos(\theta\log s)],\quad s=n/N,\quad 2\le n\le N^2,
$$

writing

$$
V_N=\sum_s v_N(s)>0,\quad
\psi_N(E)=\sum_s v_N(s)(1-e^{-sE}),\quad
a_N=\sum_s s v_N(s)>0.
$$

Conditional on $\xi$, outer clusters arrive at a stationary two-sided Poisson set of rate $V_N$. At each arrival choose $s$ with probability $v_N(s)/V_N$, then independently choose $k\sim\operatorname{Poisson}(r_\xi s)$ and follow $k$ original $K_\xi$ instructions from the current ray. The record is $(s,k,w)$, where

$$
w=(x_0,b_1,x_1,\tau_1,\ldots,b_k,x_k,\tau_k),
\qquad x_j=g_{b_j}x_{j-1},\quad \tau_j=\tau_{b_j}(x_{j-1}).
$$

For $k=0$, $w=(x_0)$ is a visible cluster too; nonempty returns with $x_k=x_0$ are retained. Given the starting point, the atom $(s,k,w)$ has probability

$$
\frac{v_N(s)}{V_N}e^{-r_\xi s}\frac{(r_\xi s)^k}{k!}
\prod_{j=1}^k K_\xi(x_{j-1},b_j).
$$

Summing over legal words gives one for the product sum; summing next over $k$ gives one, and finally summing over $s$ still gives one. This is therefore an actual probability construction. A uniform initial state $\pi$, independent word lengths, and stationary Markov concatenation define the stationary two-sided cluster law $\mathcal P_{N,\xi}$ and its mixture $\mathcal P_N=\sum_\xi\rho_\xi\mathcal P_{N,\xi}$. It observes every intermediate ray, literal address, address multiplicity, native duration, and outer cluster time; $s$ is the outer clock's operational-time jump size. Internal operational offsets are unrecorded and cannot be inferred from the ordered word.

For every $k\ge0$ put

$$
\alpha_{\xi,k}=\sum_s v_N(s)e^{-r_\xi s}\frac{(r_\xi s)^k}{k!},
\qquad c_\xi=\sum_{k\ge1}\alpha_{\xi,k}=\psi_N(r_\xi)>0.
$$

Empty clusters have rate $\alpha_{\xi,0}=V_N-c_\xi$. After summing over words, the state generator is

$$
\begin{aligned}
\sum_{k\ge0}\alpha_{\xi,k}(P_\xi^k-I)
&=\sum_s v_N(s)\{e^{-r_\xi s}e^{r_\xi sP_\xi}-I\}\\
&=-\psi_N(H_\xi).
\end{aligned}
$$

This directly connects the visible words to the specified generator. Clusters whose state endpoints coincide remain visible records. The conservative transfer satisfies $e^{-t\psi_N(H_\xi)}1=1$; the original mass term instead gives $e^{-t(m+\psi_N(H_\xi))}1=e^{-tm}$, an independent scalar killing factor. The latter is not a normalized path probability. Below we use the conservative probability, with the common mass factor available separately for readouts.

### Directed closed words and reflection of the entire marked future {#ou-original-prime-cluster-rp}

Ordinary reflection sends outer time $t$ to $-t$, reverses the state with left limits, and replaces the whole word by

$$
w^\dagger=(x_k,b_k^\dagger,x_{k-1},\tau_k,\ldots,
b_1^\dagger,x_0,\tau_1).
$$

It fixes $s,k,\xi$, including the zero's sign and multiplicity copy. The inverse of $b=(\alpha,\beta)$ is $b^\dagger=(-\alpha,-\beta)$. With later factors multiplying on the left, reflection inverts the ordered gate product $g_{b_k}\cdots g_{b_1}$.

Endpoints or an unoriented whole-word pair lose actual information. Take any legal $(x,b)$. Since $g_b$ is orthogonal and $g_b^3=I$, all three steps of $x\to g_bx\to g_b^2x\to x$ have the same strictly acute overlap. Both $bbb$ and its reverse $b^\dagger b^\dagger b^\dagger$ are legal, have the same durations and endpoints, and are distinct literal records. The unoriented pair $\{w,w^\dagger\}$ identifies them; the directed word retains their order. Both gate products here are identity, so even the full gate product cannot replace the word. These products are native actions; identifying the actual arc-body connection still requires a map.

Let $\mathscr F_+$ be the $\sigma$-algebra generated by static $\xi$, states at $t\ge0$, and the outer times and complete $(s,k,w)$ of all clusters in $(0,\infty)$. It includes cluster counts in arbitrary bounded windows, internal addresses, their joint functions, and closure to the entire future. No spanning-cut gap, past age, pending-word register, or pending-edge register is additionally supplied. Almost surely a deterministic cut is not a cluster time.

Multiplying inverse-address balance along the edges gives

$$
\pi(x_0)\prod_{j=1}^kK_\xi(x_{j-1},b_j)
=\pi(x_k)\prod_{j=k}^1K_\xi(x_j,b_j^\dagger).
$$

The product on the right runs through $j=k,k-1,\ldots,1$. Multiplication by the common $v_N(s)e^{-r_\xi s}(r_\xi s)^k/k!$ preserves equality, including the empty word. A finite-window Poisson density is $e^{-V_Nt}$ times the cluster rates; reflection preserves it, proving complete marked-path reversibility. Given $B=(\xi,Z(0))$, the Poisson half-lines are independent, as are the two halves of the addressed Markov skeleton. The displayed balance identifies the reflected negative-half conditional law with the positive-half law. Thus for future $L^2$ functions $F,G$,

$$
\mathbb E_{\mathcal P_N}[\overline{F\circ\Theta_N}G]
=\sum_\xi\rho_\xi\sum_x\pi(x)
\overline{\mathbb E[F\mid B=(\xi,x)]}\mathbb E[G\mid B=(\xi,x)].
$$

Prove this first for finite marked cylinders, then approximate in $L^2$ by conditional expectations on increasing finite windows and readings. Conditional expectation is contractive, so the identity extends to the full future. Taking $F=G$ proves ordinary OS positivity for the complete marked algebra; its nullspace consists exactly of functions with zero boundary conditional mean. The proof survives a common positive scalar rescaling of all cluster rates. It uses the native companion's [Poissonization and marked balance](appendix-h-native-uniform-reflection-certificate.md#ou-native-marked-companion-rp), with a separate marked proof beyond state spectral positivity.

### Three intensities, Palm laws, and common rate calibration {#ou-original-prime-cluster-palm}

At a time cut, $(\xi,Z(0))$ still has law $\rho_\xi\pi(x)$. Distinguish three counts: all clusters, nonempty clusters, and micro-events counted individually in internal order with their multiplicities. Their uncalibrated intensities are respectively

$$
V_N,\qquad C_N=\sum_\xi\rho_\xi c_\xi,\qquad
I_N=a_NJ,\quad J=\sum_\xi\rho_\xi r_\xi\in[1/L,1/\delta].
$$

Since $\sum_{k\ge1}k\alpha_{\xi,k}=r_\xi a_N$, size-biasing a cluster by $k$ and choosing a uniform rank among its $k$ micro-events gives precisely the micro-event Palm law. The all-cluster Palm occurrence law is $\rho_\xi$; the nonempty-cluster law is $\rho_\xi c_\xi/C_N$; the micro-event law is

$$
\widehat\rho_\xi=\frac{\rho_\xi r_\xi}{J},\qquad
\Pr_\xi^{\rm micro}(k,j)=\frac{\alpha_{\xi,k}}{r_\xi a_N},
\quad k\ge1,\quad 1\le j\le k.
$$

The last probabilities sum to one over $(k,j)$; if $s$ is read too, replace the numerator by its corresponding summand in $\alpha$. Cutting at the selected rank and flattening all two-sided words gives exactly $Q_\xi$ as the entire addressed skeleton law: cluster sizes and $s$ are chosen independently of the skeleton, $\pi$ is invariant under every power of $P_\xi$, and $Q_\xi$ is invariant under every integer shift. The independent random shift selecting a rank therefore preserves every finite two-sided word probability. A monotone-class argument extends this to the entire skeleton. This retains parallel addresses and all durations, beyond one-edge marginal matching.

Now select **common scalar calibration of the pure prime rates**: divide every $v_N(s)$ by the same $a_N$. Outer jump sizes and relative prime rates are preserved, as are $H_\xi$, $K_\xi$, and native-duration annotations. The three intensities become $V_N/a_N$, $C_N/a_N$, and $J$; the three normalized Palm laws are unchanged, and the state Hamiltonian becomes $\psi_N(H_\xi)/a_N$. This exactly matches the absolute micro-event intensity and complete normalized micro-Palm word law of the original $P_O^{\mathrm{comp}}$. If candidates may only multiply all rates by a common $q>0$, their micro-intensity is $qa_NJ$, which equals $J$ exactly when $q=1/a_N$. Uniqueness is confined to this scalar class.

For finite $N$, $V_N<\infty$ and $c_\xi\le r_\xi a_N\le a_N/\delta$. Hence the full prior has neither cluster explosion nor infinite expected micro-event count. There are infinitely many micro-events in both directions conditionally, since $c_\xi\ge\psi_N(1/L)>0$. These bounds require no ordinate moment, cutoff, or uniform positive spectral gap.

### Exact native source-law recovery with a visible independent phase {#ou-original-prime-cluster-recovery}

Write $\mathcal P_N^{\rm cal}$ for the calibrated law. Add an independent static $U_*\sim\operatorname{Unif}(0,1)$, fixed by ordinary reflection. The boundary becomes $(\xi,Z(0),U_*)$, so the conditional square proof still applies. Flatten the words on both sides of the cut, let $e_0$ be the first micro-event after the cut with $x_0=Z(0)$, and index $e_n=(x_n,b_n,x_{n+1},\tau_n)$ to obtain $Q_\xi$. The outer waiting gap spanning the cut has not become a new native event. Change preparation to

$$
d\nu_N=W\,d\mathcal P_N^{\rm cal}\,du,
\qquad W=\frac{\tau_0}{m_\xi},\qquad
\delta/L\le W\le L/\delta,\quad \mathbb E[W\mid\xi]=1.
$$

Every source has conditional mean duration $m_\xi$, so this is a normalized probability preserving $\rho_\xi\pi(x)$. Define native epochs by

$$
S_0=-U_*\tau_0,\qquad S_{n+1}-S_n=\tau_n\quad(n\in\mathbb Z).
$$

The decoder $\mathcal R_N$ holds $x_n$ on $[S_n,S_{n+1})$ and reports the complete $b_n,\tau_n$ at its right endpoint. The bound $\tau_n\ge\delta$ makes epoch sums diverge in both directions. Successively selecting the unique containing interval is measurable, defining the complete bilateral record. For every bounded measurable functional $G$ of that record, independent phase and the substitution $a=u\tau_0$ give

$$
\begin{aligned}
\mathbb E_{\nu_N}[G\circ\mathcal R_N]
&=\sum_\xi\frac{\rho_\xi}{m_\xi}
\mathbb E_{Q_\xi}\left[\tau_0\int_0^1G(\Phi_{u\tau_0}\omega)\,du\right]\\
&=\sum_\xi\frac{\rho_\xi}{m_\xi}
\mathbb E_{Q_\xi}\int_0^{\tau_0}G(\Phi_a\omega)\,da
=P_O^{\mathrm{comp}}(G).
\end{aligned}
$$

This is the [original occupation formula](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations), hence an identity of full source laws. Nonnegative functions use Tonelli; bounded $G$ is dominated using bounded density, $\delta\le m_\xi\le L$, and $\sum\rho_\xi=1$, retaining every signed multiplicity occurrence. We have $W=1$ almost surely exactly when all legal durations coincide, since each legal address has positive probability at every finite label.

The seed, $x_0$, and the complete directed positive-half words suffice to recover the whole native future. A native window $[0,t]$ needs at most $\lfloor t/\delta\rfloor+2$ future micro-events, covered by at most that many nonempty clusters. At each label the nonempty-cluster rate is $c_\xi/a_N>0$, so the required outer waiting time is finite with no deterministic upper bound. Restrict the readout to $[0,H]$ in outer time. Its missing-event probability tends to zero as $H\to\infty$; bounded $W$ gives $L^2$ approximation for bounded cylinders, and conditional expectations then extend to the entire future $L^2$ space. This is inclusion of entire future algebras rather than a correspondence of fixed windows.

Recovery uses $\nu_N$, whereas marked positivity was proved for $\mathcal P_N^{\rm cal}du$. After reflection the next micro-event is the previous event's inverse, so $W\circ\Theta_N=\tau_{-1}/m_\xi$. The first native residual is $U_*\tau_0$ under $\Theta\mathcal R_N$, and $(1-U_*)\tau_{-1}$ under $\mathcal R_N\Theta_N$. Given the edges, these agree at just one seed value, hence differ almost surely, even for constant duration $\tau_n=\ell$ with $W=1$. Changing seed reflection to $U_*\mapsto1-U_*$ would give the visible static future function $U_*-1/2$ reflection pairing $-1/12$, destroying positivity on the full algebra.

For every $s>0,r_\xi>0$, the probability of $k\ge2$ is positive. These micro-events share one outer time but must map to distinct native epochs; no strictly increasing time homeomorphism can implement that event-by-event map. With internal operational offsets unrecorded, there is no selected operational-path recovery or clock cocycle with the same origin. The construction recovers word records and their probability exactly, with the outer-clock, preparation, and reflection contracts specified separately.

### Calibrated resonance and the zero-energy boundary {#ou-original-prime-cluster-resonance}

Fix $\theta,m,\varepsilon$ and define the positive continuum measure and moments

$$
v(ds)=\frac{e^{-m^2s}s^{-3/2}}{2\sqrt\pi}
[1+\varepsilon\cos(\theta\log s)]\,ds,\qquad
\psi(E)=\int(1-e^{-Es})v(ds),\quad a=\int s\,v(ds),\quad b=\int s^2v(ds).
$$

Then $0<a,b<\infty$ and $a\in[(1-\varepsilon)/(2m),(1+\varepsilon)/(2m)]$. Let $M_\theta$ be the actual zero multiplicity, zero at a frequency with no zero, and put

$$
A_\theta=\frac{\varepsilon M_\theta}{2\sqrt\pi},\qquad
u_N=\frac{\log N}{\sqrt N}\cos(\theta\log N),\qquad
G(E)=aE-\psi(E),\quad G_N(E)=Ea_N-\psi_N(E).
$$

The preceding Mellin residue argument gives $\psi_N(E)=\psi(E)-A_\theta Eu_N+O(EN^{-1/2})$ on the fixed band $[0,E_*]$. To obtain $a_N$, apply that calculation directly to the first-moment kernel $e^{-m^2s}s^{-1/2}$, whose Mellin transform is

$$
D(z)=\Gamma(z-1/2)(m^2)^{1/2-z}.
$$

Its residue at $1/2$ is one. The modulated conjugate poles each give double-pole coefficient $-\varepsilon M_\theta/(4\sqrt\pi)$, yielding

$$
a_N=a-A_\theta u_N+O(N^{-1/2}).
$$

This does not differentiate an uncontrolled big-$O$ remainder. For the remainder, use the [original Mellin contour](#ou-actual-prime-power-critical-line-error): shift to $\Re z=1/4$, sum the other zero residues absolutely using Gamma decay and zero counting, bound the new vertical integral by $O(N^{-3/4})$, and control the cutoff tail exponentially using $m>0$. Constants at a fixed frequency may depend on that frequency.

To retain the calibrated bound through $E=0$, subtracting two unweighted remainders is insufficient. Use the identity

$$
Es-1+e^{-Es}=E^2s^2\int_0^1(1-u)e^{-uEs}\,du.
$$

The unmodulated kernel for $G_N$ is $e^{-m^2s}(Es-1+e^{-Es})s^{-3/2}$, with Mellin transform

$$
ED(z)-F_E(z)
=E^2\Gamma(z+1/2)\int_0^1(1-u)(m^2+uE)^{-z-1/2}\,du.
$$

It has no kernel pole at $1/2$ or, after modulation, at $1/2\pm i\theta$. Multiplication by $-\zeta'/\zeta$ therefore leaves only simple zero poles and no resonant double-pole term. The displayed formula is bounded by $E^2$ times a uniform Gamma decay bound for $E\in[0,E_*]$. On the same contour the continuum term is $G(E)$, the remaining residues are $O(E^2N^{-1/2})$, the new vertical line is $O(E^2N^{-3/4})$, and the cutoff tail also has a factor $E^2$. Consequently

$$
G_N(E)=G(E)+O(E^2N^{-1/2})\qquad(0\le E\le E_*).
$$

Since $a_N\to a>0$, its reciprocal has a uniform expansion for sufficiently large $N$. Use $\psi_N/a_N=E-G_N/a_N$ and $u_N^2=O(N^{-1/2})$ to obtain

$$
\frac{\psi_N(E)}{a_N}
=\frac{\psi(E)}a-\frac{A_\theta G(E)}{a^2}u_N
+O(E^2N^{-1/2}).
$$

For fixed $t\ge0$, the compact band and $G(E)=O(E^2)$ control the exponential Taylor remainder. The two resulting readouts are

$$
\begin{aligned}
e^{-t\psi_N(E)}
&=e^{-t\psi(E)}+tA_\theta E e^{-t\psi(E)}u_N+O(EN^{-1/2}),\\
U_N(t,E):=e^{-t\psi_N(E)/a_N}
&=e^{-t\psi(E)/a}+k(t,E)u_N+O(E^2N^{-1/2}),\\
k(t,E)&=\frac{tA_\theta G(E)}{a^2}e^{-t\psi(E)/a}.
\end{aligned}
$$

Intensity calibration thus changes the coefficient. At $E=0$ both readouts equal one exactly for every $N$. We have $G(E)>0$ exactly when $E>0$, since $Es-1+e^{-Es}>0$ for $Es>0$ and $v$ is positive. Moreover,

$$
G(E)=\tfrac12 bE^2+O(E^3),\qquad
\frac{E^2}{2}\int s^2e^{-E_*s}v(ds)\le G(E)\le\frac{bE^2}{2}.
$$

The finite third moment justifies the Taylor remainder. At an actual zero and $t>0$, $k(t,E)$ is therefore comparable to $E^2$ on the entire compact band. If the multiplicity or $t$ is zero, the coefficient is zero.

Let $N_j$ be the integer nearest $e^{2\pi j/\theta}$. Taking the difference and multiplying by $\sqrt{N_j}/\log N_j$ gives

$$
\frac{\sqrt{N_j}}{\log N_j}
[U_{N_j}(t,E)-U_{2N_j}(t,E)]
=B_\theta k(t,E)+O(E^2/\log N_j),\qquad
B_\theta=1-2^{-1/2}\cos(\theta\log2)>0.
$$

Integer rounding changes the phase by $O(1/N_j)$, and $\log(2N_j)=\log N_j+\log2$ gives the stated error. The uncalibrated readout has the same $B_\theta$ but coefficient $tA_\theta E e^{-t\psi(E)}$. The uncalibrated crossed or scan calibration formulas above have not been imported here; each different phase needs its own first-moment normalization.

All bounds depend only on fixed $m,\theta,\varepsilon,t,E_*$, not on $\xi$, its ordinate, or positive weights. Finite-dimensional spectral calculus for self-adjoint $H_\xi$ bounds operator errors by the supremum over the energy band. The same bound holds on $\bigoplus_\xi\ell^2(O,\rho_\xi\pi)$. Probability readouts use dominated convergence when summed against $\rho$, and nonnegative quantities use Tonelli, retaining all signed multiplicity occurrences. At an actual zero and $t>0$, the coefficient operator's kernel consists exactly of componentwise constants, including every static function of $\xi$. If conditional gaps tend to zero, there is no uniform detection floor on all contrasts and no uniformly bounded inverse calibration.

### Why intensity matching has not selected a physical clock {#ou-original-prime-cluster-clock-choice}

Outside the common scalar class there is another mean-one convention. Since $a_N\to a$, we have $\sup_{N\ge2}a_N<\infty$. Choose fixed $0<\eta<1/\sup_Na_N$ and add positive operational drift $d_N=1-\eta a_N$. Its conservative exponent is

$$
f_N^{\rm drift}(E)=d_NE+\eta\psi_N(E)=E-\eta G_N(E),
\qquad (f_N^{\rm drift})'(0)=1.
$$

The drift supplies single instructions at rate $d_Nr_\xi$ and the clusters supply micro-intensity $\eta a_Nr_\xi$, totaling $r_\xi$ with Palm skeleton still $Q_\xi$. Yet $G_N=G+O(E^2N^{-1/2})$, so this clock's enhanced $\log N/\sqrt N$ resonance cancels completely. Intensity matching alone selects neither a unique clock nor a unique resonant coefficient. The selected common rescaling of pure prime rates preserves the original arithmetic jump sizes and relative-rate convention and makes its resonance quantitative.

Thus the same native $H_\xi$ now supports complete directed word records, ordinary marked positivity, exact micro-Palm calibration, and full source-law recovery. Recovering native time uses a different preparation; seed reflection and simultaneous micro-events specify the changed reflection and clock contracts. Physical selection of this clock, weights, and gain, and a map from native gate actions to the actual arc-body connection, remain concrete gaps in the unification objective. The finite scan and actual closed-path comparisons below retain their own declared graphs, phases, and calibrations.

## Locating critical-line ordinates with a finite positive clock scan {#ou-actual-rh-resonance-scan}

`ARGUED` Fix a compact interval $I\subset(0,V]$, a mass $m>0$, time $t>0$, modulation $0<\varepsilon<1$, and a fixed finite nonnegative signed graph generator $L$ with spectrum in $[0,E_*]$. Use the frozen classical RH theorem to place the nontrivial zeta poles of $-\zeta'/\zeta$ on $\Re z=1/2$. Let $d\in(0,1/4]$ be a certified radius such that each trial $\nu\in I$ is within $d$ of at most one signed ordinate, and any such ordinate lies in $I$. The unmodulated trial $0$ has no ordinate within $d$. Let $M_*$ bound the multiplicities in $I$ and $\sigma$ bound the separation of distinct ordinates there from below. Isolation data can supply these bounds without entering the scan as trial frequencies. [Frozen critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis)

For $H=\log N$ form the crossed products at meshes $N,2N$ with positive weights $1\pm\varepsilon\cos(\nu\log s+\phi)$. Set $C_N$ equal to $\sqrt N/H$ times the phase-$0$ difference plus $i$ times the phase-$\pi/2$ difference. Both products use the same spatial generator and total observation time. Write $G(E)=t\varepsilon E e^{-2t\sqrt{m^2+E}}/\sqrt\pi$, $S(x)=\int_0^1 e^{ixv}\,dv$, and $b(\nu)=1-2^{-1/2+i\nu}$. If an ordinate $\gamma$ of multiplicity $M$ lies within $d$ of the trial, the multiplier is
$$
C_N(\nu,E)=G(E)M e^{i\gamma H} b(\gamma) S((\nu-\gamma)H)+R_N,\qquad |R_N|\le C/H .
$$
At trials with no ordinate within $d$, the leading term is zero and the same bound holds. An explicit $C$ is given below. Compress to a unit root preparation with $g_*=\langle G(L)\rangle>0$. The demodulated reading $Z_N=e^{-i\nu H}\langle C_N\rangle/(g_*b(\nu))$ obeys
$$
\left|Z_N-M e^{-i(\nu-\gamma)H/2}\operatorname{sinc}((\nu-\gamma)H/2)\right|\le C_0/H,
\qquad
C_0=\frac{C/g_*+\sqrt 2 M_* \log 2}{1-1/\sqrt2}.
$$
Here $\operatorname{sinc}x=\sin(x)/x$ with value one at zero. The extra term uses $|(\nu-\gamma)S((\nu-\gamma)H)|\le2/H$ and $|b'|\le \log 2/\sqrt2$. A raw absolute measurement error $c_{\rm meas}/\sqrt N$ per real contrast increases $C_0$ by $\sqrt2 c_{\rm meas}/[g_*(1-1/\sqrt2)]$.

Use a grid containing the endpoints with spacing at most $1/H$. Keep $|Z_N|\ge1/2$ and group consecutive retained trials with gaps at most $H^{-1/2}$. Put $W=6M_*$, $a=\operatorname{sinc}(1/2)$, and $\Delta=\operatorname{sinc}(1/4)-a$. Take
$$
H>\max\left\{\frac{1}{2d},\,4W^2,\,\frac{4}{\sigma^2},\,8 C_0,\,\frac{4 C_0}{\Delta},\,\frac{4}{a}(1+M_*/a)C_0\right\}.
$$
Omit the separation term if there is at most one ordinate. The bound $|S(x)|\le 2/|x|$ confines retained trials to windows of radius $W/H$. The nearest trial to every ordinate has magnitude at least $\operatorname{sinc}(1/4)-C_0/H$. The window widths and their mutual distances therefore give exactly one group per ordinate. In each group take a maximizer $\nu$. Since the largest magnitude over $|x|\ge1$ of $\operatorname{sinc}(x/2)$ is $a$, the gap $\Delta$ gives $|(\nu-\gamma)H|<1$. Hence
$$
\widehat\gamma=\nu+2\arg Z_N/H,\quad
|\widehat\gamma-\gamma|\le 4C_0/(aH^2),\quad
\widehat M=\operatorname{round}\frac{|Z_N|}{\operatorname{sinc}((\nu-\widehat\gamma)H/2)}=M.
$$
The phase error is at most $2C_0/(aH)$ since the main magnitude is at least $a$ and its phase lies in $(-1/2,1/2)$. The derivative of $x\mapsto\operatorname{sinc}(x/2)$ has modulus at most $1/4$ by its cosine integral. Consequently the denominator in the multiplicity estimator is at least $a/2$, and the error before rounding is at most $(2/a)(1+M_*/a)C_0/H<1/2$. The grid uses $O_I(H)$ trials. Each trial uses eight positive elementary transfers.

### A uniform remainder constant {#ou-actual-rh-resonance-scan-constant}

Let $J_N(\nu,E)$ denote $(2\sqrt\pi N)^{-1}$ times the sum up to $N^2$ of $\Lambda(n)g_E(n/N)e^{-i\nu\log(n/N)}$, where $g_E(s)=e^{-m^2s}(1-e^{-Es})s^{-3/2}$. Its Mellin factor is
$$
F_E(z)=\frac{K_E(z)}{z-1/2},\qquad K_E(z)=\Gamma(z+1/2)\int_0^E(m^2+u)^{1/2-z}\,du .
$$
For $w=z-1/2$ the centered Hadamard product gives $\xi'/\xi(z)=\sum_{\gamma>0}M_\gamma(1/(w-i\gamma)+1/(w+i\gamma))$. The functional equation and order one fix the exponential factor after pairing. The alternating eta series gives $\xi(1/2)\ne0$. Evaluating at $z=1$ and using the Laurent expansion gives $\sum_{\gamma>0}M_\gamma/(\gamma^2+1/4)=1+\gamma_{\rm Euler}/2-\log(4\pi)/2<3/125$. Thus use $A=3/125$ for the paired zero mass weighted by $(1+\gamma^2)^{-1}$.

Put $U=1+V$, $\kappa=\pi/4$, $\ell=\max(|\log m^2|,|\log(m^2+E_*)|)$ and set
$$
\begin{aligned}
B_d&=20U+10AU^2/d,\\
P_d&=E_*[B_d+4\sqrt2 AU^2(1+4/(e^2\kappa^2))/d+M_*(2+\ell)],\\
K_*&=E_*\Gamma(3/4)(\cos\kappa)^{-3/4}\max(1,(m^2+E_*)^{1/4}),\\
J_*&=2U^2/\kappa+4U/\kappa^2+4/\kappa^3,\\
A_0&=[P_d+4K_*(40A+20)J_* /(2\pi)+1/m^2]/(2\sqrt\pi).
\end{aligned}
$$
Shift the Mellin line from $2$ to $1/4$. The pole at one gives $F_E(1-i\nu)/(2\sqrt\pi)$. With $\rho=1/2+i\gamma$ and $z_\nu=1/2+i\nu$, the product of the two singular factors $-ME/[(z-\rho)(z-z_\nu)]$ contributes
$$
-\frac{EM}{2\sqrt{\pi N}}e^{i\gamma H}H S((\nu-\gamma)H).
$$
At equality the same expression follows from the double pole. The remaining residues sum in modulus to at most $P_d/(2\sqrt{\pi N})$. To see this, regularize $-\zeta'/\zeta$ at $z_\nu$ by deleting the selected pole when present. Pair the ordinates. For $\gamma'\le2U$ each remaining reciprocal denominator is at most $1/d$ in modulus and $1+\gamma'^2\le5U^2$. For $\gamma'>2U$ the paired term has modulus at most $16U/(1+\gamma'^2)$. The rational terms in the completed zeta derivative and its digamma term cost at most $20U$. The bound $|\psi(a+iy)|\le1+(1+|y|)(1/a+1)$ for $0<a\le1$ follows by isolating the $n=0$ term in its reciprocal series and summing $\sum_{n\ge1}1/(n(n+1))$. This proves the bound $B_d$.

Rotating Euler's Gamma integral by $\pm\kappa$ gives $|K_E(1/2+iv)|\le\sqrt2 E e^{-\kappa|v|}$. At other ordinates use $|\gamma'-\nu|\ge d$ and $1+\gamma'^2\le 2U^2(1+(\gamma'-\nu)^2)$. The resulting other residues cost the second term of $P_d$, using $(1+x^2)e^{-\kappa|x|}\le1+4/(e^2\kappa^2)$. On the half line $|\partial_v K_E(1/2+iv)|\le E(2+\ell)$ by differentiating the Gamma integral, which gives the third term after removing $K_E(1/2)=E$. On the shifted line the same zero split with denominator distance $1/4$ bounds $|\zeta'/\zeta(1/4+iv)|$ by $(40A+20)(1+|v|)^2$. The rotated integral bounds $|K_E(1/4+iv)|$ by $K_*e^{-\kappa|v|}$, and the integral of $(U+|v|)^2e^{-\kappa|v|}$ is $J_*$. The horizontal integrals vanish along heights at distance $\gg (1+|v|)^{-2}$ from the zeros. Such heights exist by the weighted zero mass bound on each unit band, and the Gamma factors decay exponentially there. The cutoff error after $N^2$ is at most $e^{-m^2N}/(2\sqrt\pi m^2\sqrt N)$ by $\Lambda(n)\le\log n\le\sqrt n$ and a geometric sum. Thus the remainder of $J_N$ after the continuum and displayed resonance is at most $A_0/\sqrt N$. This also applies to $\nu=0$ with the resonance absent.

Write the positive products as $e^{-t(S_N\pm D_\phi)}$ with $S_N=2m+J_N(0)+J_{2N}(0)$ and $D_0+iD_{\pi/2}=\varepsilon(J_N(\nu)-J_{2N}(\nu))$. Set
$$
\begin{aligned}
C_S&=(1+1/\sqrt2)A_0,\quad c=\varepsilon C_S,\quad
D_*=\frac{\varepsilon E_*M_*(1+\sqrt2)}{2\sqrt\pi}+\frac{c}{\log2},\\
Q&=\frac{\varepsilon E_*M_*\log2}{2\sqrt{2\pi}},\\
C&=e^{-2tm}\left[2t(c+Q)+\sqrt2\left(\frac{4t^2 C_S D_*}{e}+\frac{9t^3 D_*^3}{e^3}\right)\right].
\end{aligned}
$$
In fact $|S_N-2\sqrt{m^2+E}|\le C_S/\sqrt N$ and $|D_\phi|\le D_*H/\sqrt N$. After subtracting $-2t e^{-tS_N}D_\phi$, the odd Taylor remainder is at most $(t^3/3)e^{-2tm}|D_\phi|^3$, since both positive exponents are at least $2m$. Replacing the common damping by its continuum value costs at most $2t^2e^{-2tm}C_S|D_\phi|/\sqrt N$. Combine the two real errors and use $\sup_{H\ge0}H e^{-H/2}=2/e$ and $\sup_{H\ge0}H^3e^{-H}=27/e^3$. The two arithmetic remainders cost $c/H$ after scaling. The integral identity $HS(\delta H)=\int_0^H e^{i\delta u}du$ bounds the change from $H+\log2$ to $H$ by $\log2$, giving the scaled cost $Q/H$. These bounds give the stated constant.

On a prepared eigenspace of known energy $E>0$, the two log transfers differ by exactly $-2tD_\phi$. This readout uses $t\varepsilon E/\sqrt\pi$ for calibration and the smaller raw constant $2t(c+Q)$. A product is bounded below by $\exp[-t(2\sqrt{m^2+E}+C_S/\sqrt N+D_*H/\sqrt N)]$. If the absolute transfer error is below half this lower bound, its log error is at most twice the absolute error divided by the lower bound. The explicit mesh threshold may be large. The finite tuned values in the preceding section record individual probes.

### An interval check at meshes 35 and 70 {#ou-actual-rh-resonance-scan-finite}

On the actual four-vertex graph take $m=1$, $t=1/4$, $\varepsilon=1/2$ and $N=35$. Arb gives zero positive ordinates below $14$ and one below $15$. Using all prime powers through each squared mesh and 1024 closed frequency cells, the replay encloses the difference between the complex root response and the first-ordinate template, extended across $[14,15]$, by $0.074573$ in modulus. On the whole interval $|Z_{35}|>0.6657$, so the threshold $1/2$ retains the entire interval. The derivative of $\Im Z_{35}$ lies between $-1.027$ and $-0.1249$. Its unique crossing is in $(14.1247859813,14.1247859815)$. The certified first ordinate lies higher by $(0.0099391602,0.0099391605)$. The phase crossing supplies a finite candidate with a measured center bias.

Run the interval replay with SymPy and python-flint from the experiment repository root.

~~~sh
python3 experiments/ch39-omega-research/replay/rh-resonant-scan-finite-arb.py
~~~

## Equal-clock continuations recover the composable transport class {#ou-actual-composable-transport}

`ARGUED` Fix a speed law on regular actual arc-body routes and a tangent or signed spin registration. The record of a deterministic route is $(x,y,\tau,U)$, where $x,y$ are endpoints, $\tau$ is elapsed time and $U$ is registered parallel transport. Equality of these records is preserved under concatenation, which adds elapsed times and multiplies transports in chronological order. A calibrated scalar reference exposure supplies the elapsed time, and the common positive prime-clock comparison with identity calibration supplies the registered transport. Thus these observations identify the corresponding path quotient. The signed version retains the central sign.

The standalone conjugacy class does not determine readings under composition. On the four-vertex arc graph let $a=q_Lq_R$ and $b=q_Rq_L$. The two closed paths have the same clocks and same conjugacy class. Append the same physical reverse of the path producing $a$ to both. The new returns are $1$ and $a^{-1}b$, and the two chronological clock records still agree. The exact signed scalar deficit and normalized tangent trace deficit are
$$
1-\operatorname{Re}(a^{-1}b)=\frac{61952}{332150625},\qquad
1-\frac{\operatorname{tr}\operatorname{Ad}_{a^{-1}b}}3
=\frac{164603811958784}{330972113063671875}.
$$
These follow from $\operatorname{Re}(a^{-1}b)=a\cdot b$ and the unit quaternion trace formula. The trace needs no common external frame after the physical continuation.

The same reversal argument applies to any routes from $x$ to $y$ with equal elapsed time. A signed trace after every admissible common continuation to $x$ determines the signed transport, because the reverse of one route gives the identity against the relative return. A unit quaternion has real part one only at identity. For the tangent trace the corresponding observation determines the projected proper rotation. In the closed Spin(3) group, any continuous group quotient identifying the four-vertex returns $a,b$ must identify the noncentral element $a^{-1}b$ with identity. A proper closed normal subgroup of Spin(3) is central, since its Lie algebra is an ideal of the simple Lie algebra and a discrete normal subgroup of a connected group is central. Hence such a quotient erases the whole closed transport factor. The elapsed-time factor is additive.

### Four fixed scalar continuations with the same clocks {#ou-actual-equal-clock-trace-basis}

Use four appended controls with signed returns $q_L^{19}$, $q_R^{19}$, $q_L^{10}q_R^9$ and $q_R^9q_L^{10}$. Each control consists of 19 forward triangles. Reflection gives matching physical lengths and normal overlaps at every leg position, so the four complete chronological clocks coincide at common speed.

For an unknown signed return $q$, observe $\operatorname{Re}(C_iq)$ for these four controls. This is a linear map on the four quaternion coordinates with rows given by the conjugates of $C_i$. Its row Gram matrix has entries $C_i\cdot C_j$. The four exact rational pivots of this Gram matrix minus $(13/25)^2I$ are positive. The least singular value of the reading map therefore exceeds $13/25$, so the Euclidean reconstruction gain is below $25/13$. Fewer than four scalar linear readings cannot separate the full signed unit sphere, since opposite unit vectors in their common kernel have the same readings.

The crossed resonant clock supplies these signed scalar reports on the four-vertex graph. Its root compression commutes with all right unit multiplications and is self-adjoint, hence is a real scalar $\beta_N$. The finite interval replay at $N=35$ gives $0.0798<\beta_{35}<0.0799$ before normalization, using the rational tuning above. To observe $\operatorname{Re}(C_iq)$, prepare the actual composed return $C_iq$ and use the real coordinate of the crossed root output. If the four raw reports have vector error $e$ and the common identity calibration has error $e_0$ with $|e_0|<\beta_N$, the reconstructed signed quaternion has error at most $(25\|e\|/13+|e_0|)/(\beta_N-|e_0|)$. This follows by applying the fixed trace inverse to the raw vector and dividing by the perturbed scalar calibration.

The exact rational products and positive Gram pivots are checked by the following replay.

~~~sh
python3 experiments/ch39-omega-research/replay/rational-spin-context.py
~~~

### Six equal-clock traces determine tangent transport {#ou-actual-six-tangent-traces}

`ARGUED` Use the actual four inverse-Gauss vertices with unit normals $N_i/\sqrt{50}$, where $N_i$ are $(1,7,0,0)$, $(-1,7,0,0)$, $(1,0,7,0)$, and $(1,0,0,7)$. Write $L=0120$ and $R=0130$. Reflection exchanging the third and fourth coordinates fixes the common edge and maps $L$ to $R$. It preserves each corresponding physical leg duration at common constant speed and each corresponding normal overlap. Thus the six words
$$
LLLL,\quad LLRR,\quad LRRR,\quad RLRL,\quad RRLL,\quad RRLR
$$
have identical ordered physical and normal clock data. [Actual inverse-Gauss loops and bilateral rotation](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

For a leg $i\to j$ use the positive normalization of $50+\overline{N_j}N_i$. In the closed based tangent coordinate $X=(N_0/\sqrt{50})Y$, the ambient bilateral product $X\mapsto AXB$ becomes $Y\mapsto B^{-1}YB$, since the base normal is fixed. Thus later factors multiply on the left in the lift. The unnormalized leg products for $L,R$ are $9800 A,9800 B$ with $A=(50,0,7,1)$ and $B=(50,0,-1,7)$. Both have norm squared $2550$. The integer word products $D_i$ using $A,B$ therefore give unit lifts $D_i/2550^2$.

For a registered based unit return $q$, appending the $i$th control gives normalized tangent trace $[4(c_i\cdot q)^2-1]/3$, with $c_i=\overline{D_i}/2550^2$. The trace identity follows from the rotation of the imaginary quaternion space by conjugation. Exact rational calculation shows every four-row set spans. Every pair of complementary triples has normal lines with nonzero mutual inner product. The replay checks the fifteen four-row determinants and ten complementary cofactor-normal dot products modulo $101$. Conjugating all rows is a common orthogonal transformation, so those tests can use the $D_i$ directly.

If $q,r$ have the same six traces, set $u=q-r$, $v=q+r$. Then $u\cdot v=0$ and $(c_i\cdot u)(c_i\cdot v)=0$ for each row. If both vectors are nonzero, assign every row to one of the vectors to which it is perpendicular. Each side has at most three rows by the four-row spanning property, so the two groups have three rows each. The two vectors then lie on complementary normal lines, which have nonzero mutual inner product. It follows that $r=\pm q$. This is precisely equality of registered tangent transport. For open paths with common endpoints, apply the same test after a shared closure.

Six is minimal for fixed scalar continuation traces on the full unit-quaternion carrier modulo sign. Given at most five rows, split them into groups of sizes at most two and three. Choose nonzero $v$ perpendicular to the three-row group and nonzero $u$ perpendicular to $v$ and to the other group. The two vectors $(v+u)/\sqrt{|u|^2+|v|^2}$ and $(v-u)/\sqrt{|u|^2+|v|^2}$ give equal squared measurements and represent different rays.

The same certificate gives a uniform separation bound. For orthogonal unit vectors $u_0,v_0$, write $b=\max_i|(c_i\cdot u_0)(c_i\cdot v_0)|$. Assign each row to a factor of magnitude at most $\sqrt b$. The replay bounds all three-row and four-row smallest nonzero singular values from below by $s_3=1/173$ and $s_4=1/700$. It bounds all complementary unit normal dot magnitudes from below by $c=3/100$. If a group has at least four rows then $s_4\le 2\sqrt b$. In a $3+3$ partition each assigned vector is within Euclidean distance $\sqrt{6b}/s_3$ of a choice of unit normal, by projecting onto the normal line and choosing its closest sign. Since $u_0,v_0$ are perpendicular, $c\le2\sqrt{6b}/s_3$. Thus $b\ge\min(s_4^2/4,c^2s_3^2/24)>1/900000000$. Applying this to the normalized difference and sum of $q,r$ gives
$$
\max_i\big|\operatorname{tr}(U_iU_q)/3-\operatorname{tr}(U_iU_r)/3\big|
\ \ge\ \frac{\min(\|q-r\|,\|q+r\|)}{500000000}.
$$
Here $\|q-r\|\|q+r\|\ge\sqrt2\min(\|q-r\|,\|q+r\|)$ and the trace factor is $4/3$. The bound includes coincident rays by continuity.

Twelve forward triangles per control give a stronger bound with the same six scalar readings. In chronological order take $(RRRRRRRLRRRR,RRRRLLLLLLLL,LRRRRRLLLLLR,LLRLLLLLRRLR,RRRRRRRRRRLL,LLLLLRRLRRRL)$. The rational Gram tests improve $s_3$ to $7/50$, $s_4$ to $1/25$ and $c$ to $13/20$. In the same formula the output gap is at least the projective chord divided by $1600$.

For integer quaternions $X,Y\ne0$, the same observations give a direct ray test. Their equalities take the form $(D_i\cdot X)^2N(Y)=(D_i\cdot Y)^2N(X)$, using conjugated rows in the observation convention and squared norm $N$. Pick a row with $\beta=D_i\cdot X\ne0$ and let $\alpha=D_i\cdot Y$. Then $\alpha^2N(X)=\beta^2N(Y)$ and $\alpha\ne0$. The integer vectors $\alpha X-\beta Y$ and $\alpha X+\beta Y$ are orthogonal. Each row evaluates to zero on one of them by the same difference-of-squares identity. The complementary row proof implies one vector vanishes, giving integer ray multipliers. The converse follows by quadratic scaling.

~~~sh
python3 experiments/ch39-omega-research/replay/rational-six-tangent-traces.py
~~~

## Exact aggregate clocks for rational marked closures {#ou-actual-rational-swapped-closure}

`ARGUED` In the actual induced-geodesic pair let $\varepsilon$ be its small path scale and $U_1,U_2$ its common-frame transports. The relative matrix has form $U_1^{-1}U_2=I+\varepsilon^2A+O(\varepsilon^3)$, with $A\ne0$ for the matched shape $(1,1,4)$. In the normal chart, the leading three-leg polygon is built from orthogonal chords $u,v,z$ with these lengths. Its oriented area vector is $(u\times v+u\times z+v\times z)/2$, with projection $ABC/(2\sqrt{A^2+B^2+C^2})=\sqrt2/3$ along the common chord $u+v+z$. The area of the closed two-leg path is perpendicular to this chord. The Gauss normal connection coincides with ambient tangential projection, so these area vectors are the second-order transport generators. [Matched induced-geodesic paths](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks)

Sample every smooth physical leg at arclength steps at most $\delta=\varepsilon^2$, keeping all joins. Replace each segment by the inverse Gauss path of the minor arc between its sampled normals. In the regular neighborhood their transport difference is $O(\delta^2)$ per segment by the parallel-transport equation. The length difference is also $O(\delta^2)$. In regular coordinates the two curves have the same endpoints and their unit-interval derivatives differ by $O(\delta^2)$ by bounded Christoffel symbols and bounded derivatives of the Gauss map. Perturb the sampled vertices by $O(\eta)$ with $\eta=\varepsilon^4$ to rational registered cleared normals, sharing the rational endpoint choices. The acute rotor formula and normalized chord curves are uniformly Lipschitz in the endpoint normals, including in their first parameter derivatives. This gives an extra $O(\eta)$ error in length and transport per segment. The common endpoint registrations can be continued to the nearby rational normals along the same short normal connector. Summing over $O(\varepsilon/\delta)$ segments gives errors $O(\varepsilon^3)$ in both length and transport.

Call the new spatial transports $V_1,V_2$ and lengths $L_1,L_2$. Walk route 2 forward followed by route 1 backward, or route 1 forward followed by route 2 backward. Their exact length is $L_1+L_2$ in both orders. A common constant subluminal speed therefore gives the same coordinate and proper elapsed time. Their aggregate products of positive normal overlaps are equal because edge reversal preserves overlap and the two paths use the same edge multiset. The transports are $W=V_1^{-1}V_2$ and $W^{-1}$, giving
$$
W-W^{-1}=2\varepsilon^2A+O(\varepsilon^3).
$$
The chronological overlap lists follow the order of the two blocks. The construction realizes the relative information of the two intrinsic geodesics through rational marked paths. The tangent matrices are rational, and the coherent signed lift can keep its exact algebraic half-angle factors.

There is an explicit rational check of the chord-projected component. In the cleared normal basis of the four-vertex graph, use stereographic normals
$$
n(x)=\frac{(1-|x|^2/4)m_0+\sum_j x_jm_j}{1+|x|^2/4}.
$$
For the three-leg path take vertices with coordinates $0,\varepsilon(1,0,0),\varepsilon(1,1,0),\varepsilon(1,1,4)$. For the two-leg path take $0,\varepsilon(2,-1,2),\varepsilon(1,1,4)$. The signed chord projection matches the leading component above since the two-leg oriented area is perpendicular to the chord. Probe the swapped difference with the unit input $(1,-1,0)/\sqrt2$ and analyzer $(2,2,-1)/3$. After multiplying the scalar reading by $\sqrt2/\varepsilon^2$, the limit is $4/3$. Exact rational rotor evaluations at $\varepsilon=1/20,1/40,1/80,1/160$ verify belt admissibility and place each scaled reading within $10\varepsilon$ of $4/3$.

Adjusting the speeds on the two forward approximants can match both coordinate time and proper time. Fix $0<v_0<c$ and use the common coordinate time $T=L_0/v_0$, where $L_0$ is the original common continuum length. Write $v_s=L_s/T$ and $v_l=L_l/T$ for the mean speeds, and travel at constant $v_l$ on the longer route. Give the shorter route a symmetric speed interval $[v_s-a,v_s+a]\subset(0,c)$ and keep its mean speed at $v_s$. Put $f(v)=\sqrt{1-v^2/c^2}$. With piecewise constant speeds, the attainable proper time divided by $T$ fills exactly the interval

$$
\left[\frac{f(v_s-a)+f(v_s+a)}{2},\,f(v_s)\right].
$$

The chord of the concave function $f$ gives the lower bound, attained by spending half the time at each endpoint speed. Constant speed attains the upper bound. Decreasing the two deviations from the mean continuously sweeps the interval. For $v_l>v_s$ sufficiently close to $v_s$, the lower endpoint decreases strictly with $a$. Equating it to $f(v_l)$ gives the minimum amplitude

$$
a_{\min}^2=\frac{(c^2-v_l^2)(v_l^2-v_s^2)}{c^2-v_l^2+v_s^2}.
$$

Squaring the equation $f(v_s-a)+f(v_s+a)=2f(v_l)$ twice gives this expression. Equal mean speeds permit constant speed on both routes. For smooth speed profiles, $a_{\min}$ is the infimum. At any slightly larger admissible amplitude a smooth, mean-preserving approximation of the two constant segments puts the average proper-time rate below the target. Continuously reducing the amplitude then reaches the exact target.

Here $v_l-v_s=O(\varepsilon^2)$, so $a_{\min}=O(\varepsilon)$. For instance, the profile $v_s+a\cos(2\pi t/T)$ has average proper-time rate $f(v_s)+a^2 f''(v_s)/4+O(a^4)$. It also needs an amplitude of order at most $\varepsilon$, with ratio to $a_{\min}$ tending to $\sqrt2$ as the positive speed gap goes to zero. The tangential acceleration of this smooth profile is $O(1)$. Spatial transport follows the geometry of each route.

The rational arc readouts can be reproduced by the following replay.

~~~sh
python3 experiments/ch39-omega-research/replay/rational-swapped-arc-replay.py
~~~
