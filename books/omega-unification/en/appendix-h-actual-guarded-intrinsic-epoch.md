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
