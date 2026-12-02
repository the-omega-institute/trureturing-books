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

A fixed bounded interval of log meshes cannot remove every frequency. Center the interval of length $L$ at zero. The entire characteristic function obeys $\chi(0)=1$ and $\log|\chi(z)|\le L|\operatorname{Im}z|/2$. If it vanishes at $D(R)$ distinct positive frequencies through height $R$, Jensen's formula on the circle of radius $eR$ gives $2D(R)\le LeR/\pi$, counting their negative partners as well. Under RH the zero-counting remainder $O(\log R/\log\log R)$ bounds each zero's multiplicity. Together with the main term $R\log R/(2\pi)$ it gives $D(R)\gg R\log\log R$ for the distinct positive ordinates. Fixed $L$ therefore leaves a nonzero leading Fourier coefficient. Its survival rules out an $o(N^{-1/2})$ error along the full integer sequence at a fixed positive energy. [Carneiro, Chandee and Milinovich, *A note on the zeros of zeta and $L$-functions*, Theorem 1](https://arxiv.org/pdf/1503.00955)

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
