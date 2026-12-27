# Sharp Errors of the Actual Theta Clock

## Sharp observed errors of the compensated theta clock {#ou-actual-theta-clock-sharp-errors}

Fix $m>0$. Let $H$ be the nonnegative intrinsic Friedrichs operator on the compact minimal arc body, let $\Omega=(m^2+H)^{1/2}$, and let $E_X=B_X(H)$ be the compensated positive theta clock, including its positive integer-mesh implementation. Put
$$
 \kappa=\frac{\xi(-1/2)(\zeta'/\zeta)(-1/2)}{4\sqrt\pi\,\xi(1)}>0,\qquad
 a=\sqrt{m^2+\lambda},\qquad b=B_X(\lambda).
$$
For $0\le\lambda\le M X$, the theta contour calculation gives
$$
 b-a=\kappa\lambda(\lambda+2m^2)X^{-3/2}
    +O_m\big((1+\lambda)^{9/4}X^{-7/4}\big)+O_{m,M}(X^{-3/2}).
$$
The Mellin transform of the summand is $\Gamma(z-3/2)[(m^2)^{3/2-z}-(m^2+\lambda)^{3/2-z}]$. Its bracket on $\operatorname{Re}z=-3/4$ is bounded by $O_m((1+\lambda)^{9/4})$, while the theta multiplier times the logarithmic derivative has exponential vertical decay. The residue at $-1/2$ gives the displayed polynomial. For the integer clock, the untruncated summand and its first two derivatives multiplied by the corresponding powers of the argument are bounded by $C_m s^{-3/2}e^{-m^2s/2}$. Differentiating the mesh sum twice gives $O_m(Y^{-3/2})$, and differentiating the heat drift gives $O(\lambda Y^{-5/2})$. Positive adjacent-integer interpolation and averaging therefore cost $O_m(X^{-3/2}+\lambda X^{-5/2})$. Truncation of the theta shifts and prime powers contributes smaller terms. In particular $b\ge a/2$ for $\lambda\le b_0X$ with a fixed sufficiently small $b_0>0$. Both $a$ and $b$ increase with $\lambda$. [Compensated theta exponent and residue](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-theta-clock)

The intrinsic spectrum supplies energies near each large target $\lambda_0$ with error $O(\sqrt{\lambda_0})$. On a regular interior radial interval the conjugated radial operator is $-\partial_r^2+V(r)$ with $V$ smooth. For a smooth compactly supported bump $\psi$ of norm one, the residual of $\psi(r)e^{ikr}$ at energy $k^2$ has norm $O(k+1)$. The spectral theorem then gives a spectral value within that distance. This applies for every large $k$ and supplies the spectral values used in the limits below.

### Bounded real time

For every $T>0$,
$$
 \lim_{X\to\infty} X^{3/8}\sup_{0\le t\le T}
 \left\|E_X^{-1}\sin(tE_X)-\Omega^{-1}\sin(t\Omega)\right\|
 =2(\kappa T/2)^{1/4}\frac{\sin z_*}{z_*^{1/4}},
 \qquad z_*\cot z_*=\frac14,\quad 0<z_*<\frac\pi2.
$$
On $\lambda=cX^{3/4}$ with $c$ in a compact positive interval, $b-a=\kappa c^2+O(X^{-1/16})$ uniformly. The difference of scalar propagator values is
$$
 \frac{2}{a}\cos\!\left(\frac{t(a+b)}2\right)\sin\!\left(\frac{t(b-a)}2\right)
 +\left(\frac1b-\frac1a\right)\sin(tb).
$$
The last term after scaling tends uniformly to zero. For $\lambda\le\epsilon X^{3/4}$ the derivative of $\sin(tv)/v$ and the contour bound give scaled error at most $C_T\epsilon^{3/2}+o(1)$. For $\lambda\ge M X^{3/4}$ monotonicity at the cutoff bounds the scaled error by $(2+o(1))/\sqrt M$. Thus an upper bound for the limit is the maximum of $2c^{-1/2}|\sin(t\kappa c^2/2)|$. Substituting $z=t\kappa c^2/2$ gives the factor $2(\kappa T/2)^{1/4}$ times $\max_{z>0}|\sin z|/z^{1/4}$. The maximum is unique in the first half-wave. On $(0,\pi/2)$, $z\cot z$ decreases strictly from one to zero, and beyond $\pi/2$ the envelope is at most $(\pi/2)^{-1/4}$, strictly below the interior maximum.

For the lower bound take an actual spectral value at $\lambda=(2z_*/(\kappa T))^{1/2}X^{3/4}+O(X^{3/8})$. Choose $t$ as the largest multiple of $2\pi/(a+b)$ at most $T$. Then $t\to T$ and the cosine has absolute value one. This gives the same limit at every sufficiently large mesh.

### One fixed input observed over the whole time interval

Define $\mathcal A_X f(t)=[E_X^{-1}\sin(tE_X)-\Omega^{-1}\sin(t\Omega)]f$ as an operator from the body Hilbert space to its $L^2$ space in time on $[0,T]$. The spectral theorem and integration give its squared norm as the supremum of the time-integrated squared scalar difference over $\lambda\in\sigma(H)$. Then
$$
 \lim_{X\to\infty}X^{3/4}\|\mathcal A_X\|^2
 =\kappa^{1/2}T^{3/2}\max_{z>0}\frac{1-\sin z/z}{\sqrt z}.
$$
On a compact $c=\lambda/X^{3/4}$ band the square of the fast cosine in the scalar formula averages to $1/2$. Indeed the oscillatory part has frequency $a+b$ and its slow squared-sine amplitude and first derivative are uniformly bounded, so integration by parts gives an $O((a+b)^{-1})$ error. The limiting integral is $2c^{-1}\int_0^T\sin^2(t\kappa c^2/2)\,dt$. Substitute $z=T\kappa c^2$. The preceding uniform-in-time estimates control the two energy tails, and a radial spectral value near a maximizing $cX^{3/4}$ gives the lower bound.

The maximizer lies uniquely in $(\pi,2\pi)$ and satisfies $3\sin z=z(1+2\cos z)$. The derivative numerator $3\sin z-z(1+2\cos z)$ decreases strictly there. On $(0,\pi)$ its derivative is $2\sin(z/2)[2z\cos(z/2)-\sin(z/2)]$, which changes once from positive to negative since $\tan(z/2)/z$ increases strictly. The numerator has endpoint values zero and $\pi$, so it is positive inside. For $z\ge2\pi$, the envelope $(1+1/(2\pi))/\sqrt{2\pi}$ is below the value at $\pi$.

### Euclidean time near zero

Let $w(t)\,dt=e^{t/2}K(t)\,dt/\xi(1)$ be the positive theta shift law. The energy at $\lambda=Xy$ has the scaled limit
$$
 Q(y)=\frac{1}{2\sqrt\pi}\int_{\mathbb R}
 \left[e^{t/2}\sum_{n\ge2}\frac{\Lambda(n)}{n^{3/2}}
                 (1-e^{-ny e^{-t}})
       +(\zeta'/\zeta)(1/2)\,y e^{-t/2}\right]w(t)\,dt .
$$
Indeed the mass term tends to zero after division by $\sqrt X$, and the rate in the prime sum acquires a factor $e^{-m^2 n/(Xe^t)}$ tending to one. The absolutely summable prime weights and the double-exponential theta shifts give uniform convergence on compact $y$ intervals. The integer interpolation error after scaling tends to zero there. Put $g_s(v)=e^{-sv}/(2v)$. Uniformly for $s\ge0$,
$$
 \sqrt X\,\big\|g_{s/\sqrt X}(E_X)-g_{s/\sqrt X}(\Omega)\big\|
 \ \longrightarrow\
 D(s)=\sup_{y>0}|g_s(Q(y))-g_s(\sqrt y)|.
$$
For $\epsilon\le y\le M$, use $|g_s'(v)|\le1/(2v^2)$ and the uniform compact convergence of both scaled energies. The radial spectral estimate makes $\lambda/X$ dense on this interval up to $O(X^{-1/2})$. The family of limiting scalar differences is equicontinuous in $y$ uniformly in $s$, by the same derivative bound. For $\lambda\le\epsilon X$ use the contour bound and $b\ge a/2$. The scaled error is $O(\epsilon+\epsilon^{5/4})+o(1)$. For $\lambda\ge M X$ monotonicity gives $O(1/Q(M)+M^{-1/2})+o(1)$, with $Q(M)\gg M$ by the positive drift. The limiting profile has the same bounds at its ends. This proves the uniform limit. The scalar difference decreases in absolute value as $s$ increases, since $e^{-sv}$ decreases in $v$. In particular $D(0)>0$ and gives the exact constant for the supremum over all Euclidean times.

A relative estimate also holds between the time scales $X^{-1/2}$ and a fixed positive time. Let $\tau_X\to0$ and $\sqrt X\,\tau_X\to\infty$. Then
$$
 \lim_{X\to\infty}X^{3/2}\tau_X^2
   \big\|g_{\tau_X}(E_X)-g_{\tau_X}(\Omega)\big\|
 =\frac{\kappa}{2}r_*^2(1+r_*)e^{-r_*},
 \qquad r_*=1+\sqrt3 .
$$
On $\lambda=(r/\tau_X)^2$ with $r$ in a compact positive interval, the contour remainder is smaller than the leading energy error by $O((\lambda/X)^{1/4})+o(1)$. Thus $b-a\sim\kappa\lambda^2 X^{-3/2}$ and $b/a\to1$ uniformly there. The mean value theorem gives the normalized scalar limit $\kappa r^2(1+r)e^{-r}/2$. The radial residual applies at frequency $r/\tau_X$ and yields spectral values attaining this profile. In the band $\lambda\le b_0X$, writing $u=\tau_X\sqrt{1+\lambda}$ bounds the normalized error by $C u^2(1+u)e^{-c u}$. Above $b_0X$ the bound is $O(X\tau_X^2 e^{-c\sqrt X\,\tau_X})$. This controls both tails. The derivative of $r^2(1+r)e^{-r}$ has its unique positive zero at $r_*$, so the displayed value is the maximum.

### Input regularity and spatial resolution

Write $\mathcal D_X(t)=E_X^{-1}\sin(tE_X)-\Omega^{-1}\sin(t\Omega)$ and apply the input weight $\Omega^{-2s}$ for a fixed $s\ge0$. For $0\le s<3/2$, put $\alpha=(1+2s)/4$. Then
$$
 \lim_{X\to\infty}X^{3/8+3s/4}\sup_{0\le t\le T}
          \|\mathcal D_X(t)\Omega^{-2s}\|
 =2(\kappa T/2)^\alpha\max_{z>0}\frac{|\sin z|}{z^\alpha}.
$$
In the main energy band the extra weight multiplies the scalar profile by $c^{-s}$ after scaling. The scaled contributions from $c\le\epsilon$ and $c\ge M$ are at most $O(\epsilon^{3/2-s})+o(1)$ and $O(M^{-1/2-s})+o(1)$, by the same contour and monotonicity estimates. Choosing the spectral value at the optimizing $c$ and adjusting time as above gives equality. The unique maximum solves $z\cot z=\alpha$ in $(0,\pi/2)$.

For $s\ge3/2$, the rate is $X^{-3/2}$, with the limiting constant
$$
 \lim_{X\to\infty}X^{3/2}\sup_{0\le t\le T}
          \|\mathcal D_X(t)\Omega^{-2s}\|
 =\kappa\sup_{\substack{\lambda\in\sigma(H)\\0\le t\le T}}
  \lambda(\lambda+2m^2)\,a^{-2s}
     \left|\frac{\partial}{\partial a}\frac{\sin(ta)}a\right|.
$$
The exact residue gives this limit uniformly on bounded energy intervals. On such intervals the mesh interpolation error is $O(X^{-2}\log X)$: the first two summand derivatives multiplied by the corresponding powers of the argument are now $O(s_0^{-1/2}e^{-m^2s_0/2})$ in their argument $s_0$, giving a second mesh derivative of order $Y^{-2}\log(2Y)$ by summation. The drift term is smaller. Along any escaping sequence $\lambda\to\infty$ with $\lambda/X\to0$, the contour remainder is relatively $o(1)$ and $b/a\to1$. The mean value estimate bounds the scaled weighted error by $(\kappa T+o(1))a^{3-2s}$. When $\lambda$ is bounded below by a positive multiple of $X$, monotonicity of $B_X$ and the inverse energy amplitudes give $O(X^{1-s})$. At the boundary $s=3/2$, the right-hand supremum already includes the accumulation value $\kappa T$. Indeed take spectral values tending to infinity and choose $t$ to be the largest multiple of $\pi/a$ at most $T$.

In particular a smooth unit input supported on spatial scale $h$ in a fixed regular chart, obtained by rescaling a fixed smooth bump, has $\|\Omega^3f_h\|=O(h^{-3})$. Applying $(m^2+H)^2$ in the chart gives the bound $O(h^{-4})$, and spectral interpolation gives the claimed third-order bound. The propagated error against any unit output probe is therefore $O_T(X^{-3/2}h^{-3})$. For a continuum signal with a verified gap of order $h^2$, this error is smaller than the gap if $hX^{3/10}\to\infty$.

## Local signed transport readout with the positive theta clock {#ou-actual-theta-clock-local-transport}

Take the actual equal-clock routes with one and two right joins and their common registered target frame. Let $L$ be the nonnegative intrinsic connection Friedrichs operator. In a regular target chart choose a fixed nonconstant smooth bump supported in the unit ball. Scale it to radius $h$ and normalize it to unit $L^2$ norm. Multiplying each vector of the target fiber by this bump in the same orthonormal frame gives an isometry $J_h$. Use the original compensated theta exponents $B_X$ at meshes $X$ and $2X$. Suppose $h\to0$ and $h\sqrt X\to\infty$. Let $t=ch$ for a fixed $c>0$ and define
$$
 A_{X,h}=J_h^*\big[e^{-tB_{2X}(L)}-e^{-tB_X(L)}\big]J_h.
$$
There are positive constants $C_1,C_2$ such that for all sufficiently large $X$,
$$
 C_1 X^{-3/2}h^{-3} I\preceq A_{X,h}\preceq C_2 X^{-3/2}h^{-3} I .
$$
[The registered two-scale polarization and actual right joins](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-transport)

For a unit vector $v$ of the target fiber, write $\nu_{h,v}$ for the spectral measure of $L$ on $J_hv$. The first moment is at least $c_0h^{-2}$ and the second moment is at most $C_0h^{-4}$, with constants uniform in $v$. For the first bound, the connection energy has leading term from differentiating the rescaled bump, while derivatives of the frame and variation of the metric have lower order. For the second bound apply the second-order connection operator to the bump. The smooth sections have compact support in the regular chart and are in its Friedrichs operator domain. With $q=h^2\lambda$, these estimates imply $\int q\,d\nu\ge c_0$ and $\int q^2\,d\nu\le C_0$. The portion $q<c_0/2$ contributes at most $c_0/2$ to the first moment. Cauchy–Schwarz then gives mass at least $c_0^2/(4C_0)$ on $q\ge c_0/2$. The second moment bounds the mass above a large fixed $q$ by $C_0/q^2$. Thus there is a uniform positive mass in a fixed interval $a\le h^2\lambda\le b$ with $a>0$.

In that interval $\lambda\to\infty$ and $\lambda/X\to0$. The exact residue and the finite-mesh remainder of the [theta clock estimate](#ou-actual-theta-clock-sharp-errors) give
$$
 B_X(\lambda)-B_{2X}(\lambda)
 =\big(\kappa(1-2^{-3/2})+o(1)\big)\lambda^2 X^{-3/2}.
$$
The two energies are comparable to $\sqrt{\lambda}$ there. Applying the mean value theorem to the exponentials gives a positive lower bound of order $t\lambda^2X^{-3/2}\asymp X^{-3/2}h^{-3}$ on this spectral interval.

There is no cancellation of comparable size in the remaining spectrum. Fix a sufficiently large $\Lambda$ and a sufficiently small $b_0>0$. The residue dominates both remainders on $\Lambda\le\lambda\le b_0X$, so the transfer difference is nonnegative there. Below $\Lambda$ its absolute value is $O(tX^{-3/2})$. Above $b_0X$, monotonicity bounds both transfers by $e^{-c_1 h\sqrt X}$ for some $c_1>0$. Both latter estimates are $o(X^{-3/2}h^{-3})$. For the upper bound, on $\lambda\le b_0X$ both energies are at least a fixed positive multiple of $\sqrt{1+\lambda}$, and the difference of transfers is bounded by
$$
 C t X^{-3/2}(1+\lambda)^2 e^{-c_2t\sqrt{1+\lambda}},
$$
whose supremum is $O(X^{-3/2}t^{-3})$. These estimates prove the matrix bounds by integration against $\nu_{h,v}$.

For a registered route return $R_i$ use the two squared half-time readouts at each mesh, with preparations $J_h(a+R_i b)$ and $J_h(a-R_i b)$. Their polarized difference, followed by the comparison of the two meshes, is the entry $a^T A_{X,h}R_i b$. The identity route in the same preparation reads $A_{X,h}$, so calibration recovers $R_i$ from the finite-scale matrices. If the errors of the formed calibration and route matrices are at most $\eta<\sigma_{\min}(A_{X,h})$, then the error of the recovered return is at most $2\eta/(\sigma_{\min}(A_{X,h})-\eta)$.

For the small actual one-join and two-join family at path scale $h$, the common closing chord gives a rotation gap of order $h^2$. Thus the raw difference of the two calibrated preparations has matrix norm of order $X^{-3/2}h^{-1}$. In particular errors $o(X^{-3/2}h^{-1})$ preserve the order-$h^2$ distinction after calibration. The preparation can use a registered tangent frame or a coherent signed spin frame, with its corresponding connection operator. [Actual closed-frame separation](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-frame-orbits)

### Recovering the rotation from the route matrix {#ou-actual-theta-clock-polar-return}

Write $A=A_{X,h}$ and $B_i=AR_i$ for the polarized matrix of either actual equal-clock route. When $A$ is positive definite, the full matrix for one route determines its registered return directly. In the left polar decomposition,
$$
 (B_i B_i^*)^{1/2}=A,\qquad (B_i B_i^*)^{-1/2}B_i=R_i .
$$
This uses the same clock and polarizations as above and dispenses with the separate identity exposure. Use a common orthonormal frame for the two route matrices. A common change of frame conjugates the recovered returns and preserves their operator norm gap. Signed spin returns use the full coherent signed spin frame, in which the two lifts give opposite matrices.

For an operator norm error at most $\eta<a=\lambda_{\min}(A)$, let $\widetilde B=H\widetilde R$ be the left polar decomposition of the reported matrix. Then $\lambda_{\min}(H)\ge a-\eta$. Set $U=\widetilde R R_i^*$ and $E=(\widetilde B-B_i)R_i^*=HU-A$. Subtracting $UE^*$ from $E$ gives
$$
 H(U-I)+(U-I)A=E-UE^*,\qquad
 \|\widetilde R-R_i\|\le\frac{2\eta}{2a-\eta}.
$$
Indeed, the solution for $U-I$ is the integral of $e^{-sH}(E-UE^*)e^{-sA}$ over $s\ge0$. The two exponential norms give the denominator. The result applies at every scale where the measured response is positive definite. In the regime $h\sqrt X\to\infty$, the preceding lower bound on $a$ yields an error $o(h^2)$ for $\eta=o(X^{-3/2}h^{-1})$, preserving the closed-frame gap of the actual paths.

For equality testing of tangent returns, two independent input directions already suffice when the two routes share $A$. Let $P:\mathbb R^2\to\mathbb R^3$ be any isometry onto their input plane. Any difference of two proper rotations in three dimensions has singular values $d,d,0$ with $d=\|R_1-R_2\|$, by writing the difference as $R_1(I-R_1^*R_2)$. The input plane meets the plane perpendicular to the relative rotation axis in at least one dimension. Thus $\|(R_1-R_2)P\|=d$, so
$$
 a d\le\|(B_1-B_2)P\|\le\|A\|d .
$$
With additive error at most $\eta$ on each reported restriction, the differential readout changes by at most $2\eta$. When $ad>4\eta$, the resulting range is disjoint from that of equal returns. A one-dimensional input can miss a relative rotation fixing that input. In the four-real-dimensional model of a coherent left-quaternion return, multiplication by the difference of the two unit quaternions scales every input norm by the quaternion distance. In that model a single nonzero coherent input suffices for the same comparison under a common positive response.

In oriented three-dimensional frames, a separate scalar model $B=gR$, $R\in SO(3)$, also needs only the full route matrix. For any real $g\ne0$,
$$
 g=\sqrt[3]{\det B},\qquad R=\operatorname{sgn}(\det B)(BB^*)^{-1/2}B .
$$
If $\|\widetilde B-B\|\le\eta<|g|$, every matrix on the segment to $\widetilde B$ is invertible. Its determinant sign is therefore constant, and the same polar estimate with $a=|g|$ bounds the error after correcting the sign. At a gain node $B=0$ every rotation gives the same data. In the four-real-dimensional coherent spin representation, an unknown signed scalar gives identical matrices for $(g,R)$ and $(-g,-R)$. The positive response of the two-mesh protocol removes that ambiguity.

#### Two input directions with unequal positive responses

Suppose the two tangent matrices are $B_i=A_iR_i$ in the same registered orthonormal frame, with $R_i\in SO(3)$, $aI\preceq A_i\preceq bI$ for $0<a\le b$, and $\|A_1-A_2\|\le\delta$. For a two-dimensional isometry $P$ and a prescribed rotation gap $d=\|R_1-R_2\|$, the smallest possible $\|(B_1-B_2)P\|$ over this response class is
$$
 \left[\min_{0\le t\le w}\left\{d(a+t)-c\min\bigl(\delta,2\sqrt{t(w-t)}\bigr)\right\}\right]_+,
 \qquad w=b-a,\qquad c=\sqrt{1-d^2/4},
$$
where $[z]_+=\max(0,z)$. This gives a sharp bound from the two spectral bounds and the drift bound alone. Applying it to a pair of separate graph responses requires bounds on those actual matrices.

For $0<d<2$, choose a unit input $v$ in the observed plane perpendicular to the relative rotation axis. Write $\xi=R_1v$, $\zeta=R_2v$, and use the orthogonal unit vectors $n=(\xi-\zeta)/d$ and $m=(\xi+\zeta)/(2c)$. The component of $B_1v-B_2v$ along $n$ is
$$
 d\,n^*\tfrac12(A_1+A_2)n+c\,n^*(A_1-A_2)m.
$$
Put $t_i=n^*A_i n-a$. The positive operator $(A_i-aI)(bI-A_i)$ implies $|n^*A_i m|^2\le t_i(w-t_i)$ by looking at its quadratic form on $n$ and separating the component of $A_i n$ parallel to $n$. Concavity of $\sqrt{t(w-t)}$ bounds the difference of the cross entries by $2\sqrt{t(w-t)}$ with $t=(t_1+t_2)/2$. Its magnitude is also bounded by $\delta$. The component bound gives the stated minimum after taking its positive part.

To attain the minimum for any fixed input plane, choose the relative axis in that plane and let $v$ be the other orthonormal input. Set both responses to $a$ on the common image of the axis. On $\operatorname{span}(n,m)$ use the same diagonal entries $a+t,b-t$ and cross entries $-q/2,+q/2$ respectively. Here $q=\min(\delta,2\sqrt{t(w-t)})$, reduced to $d(a+t)/c$ if the displayed component would be negative. The two spectral bounds follow from the determinants of the lower and upper shifted blocks, and the response difference has norm $q$. The two inputs give a zero difference along the axis and the stated difference along $n$ on $v$. At $d=0$ equal responses attain zero. At $d=2$ take $\zeta=-\xi$ in the lower bound and use $A_1=A_2=aI$ for equality.

The expression inside the positive part is $d(a+b)/2-w$ if $\delta\ge wc$. Otherwise it is
$$
 d\left(a+\frac{w-\sqrt{w^2-\delta^2}}{2}\right)-c\delta .
$$
In the branch without the drift cap, the minimizing $t$ is $w(1-d/2)/2$, where $2\sqrt{t(w-t)}=wc$. If the cap is smaller, the first intersection with the cap minimizes the objective. Before that intersection the uncapped objective decreases, and from the intersection onward the linear objective with the cap is a lower bound and increases. In particular unrestricted response drift can hide any prescribed gap $d\le 2(b-a)/(a+b)$ in two columns. With full route matrices, each left polar factor still recovers its own return for all positive responses in this class.

If the observed plane is instead fixed perpendicular to the relative axis, its sharp lower bound is $ad$ even with response drift. In transverse output coordinates the two rotations on that plane have matrices $cI\pm(d/2)J$, where $J$ is a planar quarter turn. The transverse projection of the readout difference is $d S J+cD$, with $S$ the symmetric compression of $(A_1+A_2)/2$ and $D$ that of $A_1-A_2$. Pairing with $J$ by the trace kills the symmetric $D$ term and gives $d\operatorname{tr} S\ge2ad$. The magnitude of the trace pairing is at most twice the operator norm. The responses $A_i=aI$ attain the bound.

### The leading calibration constant

Let $\phi$ denote the unit-norm Euclidean bump in orthonormal normal coordinates, and use the unitary Fourier transform. The matrix bound has the exact limit
$$
 X^{3/2}h^3 A_{X,h}\longrightarrow C_\phi(c)I,\qquad
 C_\phi(c)=c\kappa(1-2^{-3/2})
     \int_{\mathbb R^3}|\xi|^4e^{-c|\xi|}|\widehat\phi(\xi)|^2\,d\xi>0 .
$$
To see this, regard $q=h^2\lambda$ as the spectral variable. The scaled transfer difference converges uniformly for $q\ge0$ to
$$
 F(q)=c\kappa(1-2^{-3/2})q^2e^{-c\sqrt q}.
$$
The residue gives convergence on compact positive $q$ intervals, and the preceding upper estimates after scaling give $C(q+h^2)^2 e^{-c_3\sqrt{q+h^2}}$ on $\lambda\le b_0X$. The part above $b_0X$ is $O((h\sqrt X)^3 e^{-c_1h\sqrt X})$. These bounds control the two tails and give uniform convergence.

The local spectral limit follows from resolvents. For an input supported in a fixed Euclidean ball, let $U_h$ rescale the ball about the target point and include the volume Jacobian to make the map isometric. In the local frame, for every compactly supported smooth input $u$,
$$
 \|(\alpha+h^2L)U_hu-U_h(\alpha-\Delta_{\mathbb R^3})u\|_2\longrightarrow0
 \qquad(\alpha>0).
$$
The principal coefficients converge with their derivatives on the fixed ball to the Euclidean coefficients, and the rescaled lower-order terms vanish. For $f=\phi v$, approximate $(\alpha-\Delta_{\mathbb R^3})^{-1}f$ in $H^2$ by compactly supported smooth functions. The isometry of $U_h$ on each fixed support and the resolvent bound $1/\alpha$ give convergence of the matrix elements of $(\alpha+h^2L)^{-1}$ between $U_h\phi v$ and $U_h\phi w$ to their Euclidean counterparts. The linear span of the functions $(\alpha+q)^{-1}$ is dense in $C_0([0,\infty))$. Its uniform closure is an algebra by partial fractions and limits in $\alpha$, and the functions separate points and vanish nowhere simultaneously. This extends the matrix convergence to $F$. The normalized chart bump of $J_h$ differs by $o(1)$ in norm from the density-corrected bump, so it gives the same limit. Fourier transformation yields the displayed constant for every pair of fibre vectors, hence in matrix norm. The integral is strictly positive because $\phi$ is nonzero and the multiplier is positive away from the zero frequency.

The resulting raw route gap satisfies $\|A_{X,h}(R_1-R_2)\|/[X^{-3/2}h^{-3}\|R_1-R_2\|]\to C_\phi(c)$. This limit is uniform in the direction of the route difference.

### Readout at the arithmetic mesh scale

The same positive protocol also works at $h\sqrt X\to r\in(0,\infty)$. For total time $t=ch$ the local spectral limit now gives $A_{X,h}\to a_{r,c}I$, where
$$
 a_{r,c}=\int_{\mathbb R^3}
 \left[
 e^{-c\sqrt2\,r Q(|\xi|^2/(2r^2))}
 -e^{-cr Q(|\xi|^2/r^2)}
 \right]|\widehat\phi(\xi)|^2\,d\xi .
$$
At fixed $q=h^2\lambda>0$, apply the compact convergence of $B_X(Xy)/\sqrt X$ at $y=q/r^2$. The drift lower bound makes the exponentials uniformly small at large $q$. At small $q$, monotonicity and $Q(y)\to0$ put both transfers near one. The convergence of the multiplier is therefore uniform, so the preceding resolvent proof applies.

Choose a nonnegative nonzero bump $\phi$. For each $r>0$, there is a sufficiently large fixed $c$ with $a_{r,c}>0$. In fact the small-$y$ contour bound gives $Q(y)=\sqrt y+\kappa y^2+O(y^{9/4})$. With $\eta=c\xi$, expand both exponentials at fixed $\eta$ to obtain
$$
 \lim_{c\to\infty} c^6 a_{r,c}
 =\kappa(1-2^{-3/2})r^{-3}|\widehat\phi(0)|^2
       \int_{\mathbb R^3}|\eta|^4e^{-|\eta|}\,d\eta>0 .
$$
On $|\xi|^2\le\delta r^2$, the mean value bound on the transfer difference is $C c r^{-3}|\xi|^4 e^{-c_0 c|\xi|}$. After substitution this bounds the scaled integrand by an integrable function. On $|\xi|^2>\delta r^2$, monotonicity of $Q$ gives an exponentially small contribution in $c$. The estimates can be made uniform on compact positive $r$ intervals. Thus at $h\asymp X^{-1/2}$, choosing such a time makes the calibration uniformly invertible and leaves a raw route gap of order $h^2\asymp X^{-1}$ for the same actual pair.

### Joint refinement of the short-arc graph

The local spectral limit also holds on finite samples of the guarded arc walk with a quantitative sufficient refinement. Let $\delta$ be the short-arc step and partition the completed body into positive-volume cells of diameter at most $\epsilon$, with a regular representative $x_i$ and mass $\mu_i$ in each cell. Use the actual symmetric weights $W_\delta(x_i,x_j)$ and the actual inverse-edge transports $U_{x_i x_j}$. Include the diagonal weight with identity transport. Put
$$
 d_i=\sum_j\mu_jW_\delta(x_i,x_j),\qquad
 A_{\delta,\epsilon} f(x_i)=d_i^{-1}\sum_j\mu_jW_\delta(x_i,x_j)U_{x_i x_j}f(x_j),
 \qquad L_{\delta,\epsilon}=14\delta^{-2}(I-A_{\delta,\epsilon}).
$$
The stationary inner product can use weights $\mu_i d_i/(c_\mu\delta^5)$, where $c_\mu$ is the leading local row constant for the chosen volume measure. Symmetry and inverse-edge transport make $A_{\delta,\epsilon}$ a self-adjoint contraction and $L_{\delta,\epsilon}$ nonnegative. Suppose
$$
 \frac{\delta}{h}\to0,\qquad \frac{\epsilon h}{\delta^2}\to0.
$$
These conditions imply $\epsilon/\delta\to0$ and $\epsilon/h\to0$. All nonzero rows acting on a rescaled compactly supported input lie in a compact regular chart for small $h$. There the Gauss guard is inactive and the local row sums are $c_\mu\delta^5(1+O(\delta^2+\epsilon/\delta))$. This follows from the normal volume expansion and the Lipschitz bound $O(\delta)$ for the cap weight on the $\delta$ ball.

Let $f_h=U_hu$ for smooth compactly supported $u$ in the Euclidean coordinates of the local resolvent proof. Evaluate $f_h$ at the representatives. Its $j$-th chart derivatives have sup norm $O_u(h^{-3/2-j})$ on the local support. In the exact integral walk the Taylor expansion of the row has covariance $\delta^2I/7$ in normal coordinates. The odd linear term averages to zero to leading order. The transport and smooth coordinate changes contribute only first- and zeroth-order terms after dividing by $\delta^2$. The cubic remainder before that division is $O_u(\delta^3h^{-9/2})$ pointwise. Multiplying by $h^2$, then using the $O(h^3)$ support volume and the smooth principal coefficients, gives a discrete norm bound $O_u(h+\delta/h)$ for the difference between the integral generator at the representatives and $U_h(-\Delta_{\mathbb R^3})u$.

For the sampling error, compare the numerator of $I-A$ using the integrand
$$
 W_\delta(x_i,y)\,[f_h(x_i)-U_{x_i y}f_h(y)].
$$
Its Lipschitz constant on the cap and neighboring cells is $O_u(\delta^2 h^{-5/2})$. In fact the bracket is $O_u(\delta h^{-5/2})$ there, and the weight has sup norm $O(\delta^2)$ and Lipschitz constant $O(\delta)$. The total volume of cells meeting the cap is $O(\delta^3)$ because $\epsilon=o(\delta)$. The numerator error is $O_u(\epsilon\delta^5h^{-5/2})$. The relative row normalization error is $O(\epsilon/\delta)$, multiplied by a row defect bounded by $O_u(\delta h^{-5/2})$. Thus the normalized pointwise error for $I-A$ is $O_u(\epsilon h^{-5/2})$. Its discrete norm has an extra factor $O(h^{3/2})$, since the mass of local rows is $O(h^3)$. With the generator scaling this costs $O_u(\epsilon h/\delta^2)$.

Consequently the sampled version of the local resolvent comparison has error $O_u(h+\delta/h+\epsilon h/\delta^2)$ on each compact test function. Discrete inner products of those test functions converge to their Euclidean inner products by the row-sum limit and $\epsilon/h\to0$. Resolvent contraction, compact approximation in $H^2$, and uniform approximation by scalar resolvents give the same local spectral limit. Normalizing the sampled bump gives the required isometry on the finite-dimensional target fiber. The arithmetic multiplier convergence is uniform on the whole spectral half-line, so it applies with these graph generators in both scale regimes above. In particular the exact local prefactor and the positive mesh-scale calibration hold along this joint graph refinement.

### A shorter readout time below the arithmetic mesh scale

Suppose $h\sqrt X\to0$. Keep the same path comparison and choose the total observation time $t=c\sqrt X\,h^2$ with fixed $c>0$. Use the decomposition $B_X(\lambda)=m+d_X\lambda/\sqrt X+R_X(\lambda)$. The positive mesh average gives $d_X\to d=(\zeta'/\zeta)(1/2)\xi(1/2)/(2\sqrt\pi\,\xi(1))>0$ by the theta moment of the heat drift. The prime sum is bounded uniformly in $\lambda$ by $C\sqrt X$, using $1-e^{-n\lambda/N}\le1$ and the theta moment of the mesh factor $\sqrt N$. Thus $0\le R_X(\lambda)\le C\sqrt X$. For $q=h^2\lambda$ this gives
$$
 tB_X(\lambda)=cd_Xq+O(Xh^2)+mt,\qquad
 tB_{2X}(\lambda)=cd_{2X}q/\sqrt2+O(Xh^2)+mt .
$$
The same bound holds for every $\lambda\ge0$. Because $Xh^2\to0$ and $t\to0$, the transfer multipliers converge uniformly on compact $q$ sets. The positive drift bounds their tails by a fixed decreasing exponential in $q$, so convergence is uniform on the full half-line. The local resolvent proof gives
$$
 A_{X,h}\longrightarrow
 \left(\int_{\mathbb R^3}
   \big[e^{-cd|\xi|^2/\sqrt2}-e^{-cd|\xi|^2}\big]
   |\widehat\phi(\xi)|^2\,d\xi\right)I .
$$
The coefficient is positive for every nonzero unit bump. The same conclusion holds for the jointly refined finite samples. In this observation window the raw gap is again of order $h^2$ and the calibration is uniformly invertible.

### The fixed observation time below the arithmetic mesh {#ou-actual-theta-clock-fixed-submesh}

Set $r=h\sqrt X\to0$ and keep $t=ch$ with $c>0$ fixed. Use the same regular-chart injection $J_h$ for the common target frame of the actual one-join and two-join routes. Let $\phi$ be the real Euclidean profile of unit $L^2$ norm in orthonormal coordinates. For the continuum connection Friedrichs operator $L$, the compressed two-scale transfer satisfies
$$
 r^{-3/2}A_{X,h}\longrightarrow
 C_{\phi,c}I,\qquad
 C_{\phi,c}=\left|\int_{\mathbb R^3}\phi(z)\,dz\right|^2
 (4\pi cd)^{-3/2}(2^{3/4}-1).
$$
Here $d>0$ is the limiting heat drift in the shorter observation window. In particular a nonnegative, nonzero profile has $C_{\phi,c}>0$. For that preparation,
$$
 \frac{\|A_{X,h}(R_1-R_2)\|}{r^{3/2}\|R_1-R_2\|}\longrightarrow C_{\phi,c}.
$$
The actual rotation difference is of order $h^2$, so the raw readout gap is of order $h^2r^{3/2}$. A profile of zero integral has vanishing coefficient at this order. [Actual closed-frame separation](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-frame-orbits)

Write $B_Y(\lambda)=m+d_Y\lambda/\sqrt Y+R_Y(\lambda)$ as in the shorter-time calculation, with $d_Y\to d$ and $0\le R_Y(\lambda)\le C\sqrt Y$. For $Y=X,2X$ put $s_Y=td_Y/\sqrt Y$. Scalar functional calculus gives
$$
 0\preceq e^{-s_Y L}-e^{tm}e^{-t B_Y(L)}
 \preceq C' r\, e^{-s_Y L}.
$$
This follows from $1-e^{-tR_Y(\lambda)}\le tR_Y(\lambda)$. Compression therefore bounds the replacement error by $C'r$ times the norm of the compressed heat transfer.

To evaluate that norm and its leading matrix, extend the metric and connection in a fixed regular neighborhood of the target to a smooth compact manifold. The two cosine-wave matrix elements on the bump agree for $|u|<D$ with a fixed $D>0$, by local uniqueness and finite propagation for the wave equation. The bump supports stay a fixed distance from the edge of the shared neighborhood. The Gaussian cosine representation of $e^{-sL}$ and the cosine operator-norm bound of one now make the difference of the compressed heat transfers $O(e^{-D^2/(C s)})$. For both $s=s_Y$ we have $s\asymp h^2/r=r/X$, and this error is $o(r^{3/2})$.

The smooth short-time heat parametrix on the compact extension is uniform for $x,y$ in the two bump supports. In an orthonormal frame its leading term is $(4\pi s)^{-3/2}I(1+o(1))$ in matrix norm, since the squared distance divided by $s$ is $O(h^2/s)=O(r)$ and the parallel transport tends to the identity. The kernel here uses Riemannian volume. If the Hilbert space uses volume multiplied by a constant, the kernel has its inverse factor and the normalized injection has the inverse square root factor. Integrating the kernel against both normalized chart bumps in coordinates gives
$$
 J_h^*e^{-s_Y L}J_h
 =h^3(4\pi s_Y)^{-3/2}
 \left(\left|\int_{\mathbb R^3}\phi(z)\,dz\right|^2 I+o(1)\right).
$$
The error follows by integrating a uniform kernel remainder against the absolute values of the two profiles. In particular each compressed heat transfer has norm $O(r^{3/2})$. The bound from functional calculus then makes the prime-power remainder $O(r^{5/2})$. The common mass factor is $e^{-tm}=1+o(1)$. Finally $s_X=cd_Xh^2/r$ and $s_{2X}=cd_{2X}h^2/(\sqrt2 r)$, which give the displayed coefficient by subtracting the two heat terms.

#### Relative accuracy on the sampled short-arc graph {#ou-actual-theta-clock-fixed-submesh-graph}

On a compact regular patch the radial cap gives a second-order consistency bound for the same finite graph weights, transports and stationary inner product. The fixed-time coefficient also holds for its normalized bump injection if
$$
 \left(\frac{\delta}{h}\right)^2+\frac{\epsilon h}{\delta^2}=o(r^{3/2}).
$$
The proof compares the two short heat evolutions at times $s_Y\asymp h^2/r$ before reinstating the arithmetic multiplier.

Let $\widetilde L$ be the smooth compact extension used for the continuum calculation. For a unit fiber vector $v$ set $f=J_hv$ and $u_s=\chi e^{-s\widetilde L}f$, where the cutoff $\chi$ is one near the target and is supported inside the agreement chart. Write $S$ for evaluation at the representatives. Rows acting nontrivially on $Su_s$ lie strictly inside the regular chart once $\delta$ and $\epsilon$ are small. The Taylor and cell estimates for the same graph give the following bound on each such row:
$$
 \big|[L_{\delta,\epsilon}Su_s-S(Lu_s)]_i\big|
 \le C\delta^2\|u_s\|_{C^4(B(x_i,C\delta))}
       +C\frac{\epsilon}{\delta^2}\|u_s\|_{C^1(B(x_i,C\delta))}.
$$
For the first term, use a parallel frame along a short physical geodesic. The established first-order connection term gives the edge matrix $U(a,a+z)=I+C(a)z^2+O(z^3)$ in this frame. Orthogonality makes $C(a)^*=-C(a)$. Reversing the edge and expanding from $a+z$ gives both $C(a)^*$ and $C(a+z)=C(a)+O(z)$ as the quadratic coefficient, so $C(a)=0$. Thus the edge transport agrees with geodesic parallel transport through second order. Write $y=\exp_x(v)$ in normal coordinates about the row center. The guard is inactive, so the cap is exactly radial in $v$. Expand $f(x)-U_{xy}f(y)$ through cubic degree in a synchronous frame. Its quadratic part is $-\nabla^2_{v,v}f(x)/2$, by the second-order transport agreement. The volume density has no linear part and has expansion $1+J_2(v)+O(|v|^3)$, where $J_2$ is quadratic. All degree-one and degree-three terms, including the product of the linear term with $J_2$, integrate to zero over the radial cap. The normalized quadratic integral is $-\delta^2\sum_i\nabla^2_{e_i,e_i}f(x)/14$ up to $O(\delta^4\|f\|_{C^4})$, using covariance $\delta^2I/7$ and the relative $O(\delta^2)$ volume correction to the row mass. The generator scaling yields the stated second-order row error. [Actual short-arc transport](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-connection-transfer)

In the cell estimate the transported difference is bounded by $C\delta\|u_s\|_{C^1}$ and its derivative by $C\|u_s\|_{C^1}$. Together with the cap-weight bounds these give the second term after row normalization and generator scaling. The cutoff equation adds $S[L,\chi]e^{-s\widetilde L}f$, bounded in the sampled norm by $O(e^{-c_0/s})$ because the cutoff derivatives and the bump support are a fixed distance apart.

For $0\le s\le\max_Y s_Y$ put $a_s=h+\sqrt s$. For each $0\le j\le4$, derivatives of $u_s$ in the chart satisfy the bound
$$
 |\nabla^j u_s(x)|\le C_j h^{3/2}a_s^{-3-j}
      e^{-c_1{\rm dist}(x,p)^2/a_s^2},
$$
where $p$ here denotes the target point. For $s\ge h^2$ apply the derivative Gaussian bound for the smooth heat kernel to the input of $L^1$ norm $O(h^{3/2})$. For $s<h^2$ within distance $2h$ of the input center, use the uniform short-time $C^j$ bound $O(h^{-3/2-j})$ from the heat equation with smooth coefficients. Outside distance $2h$, the derivative Gaussian estimate has distance to the input support comparable to the distance to the center. Part of its exponential absorbs the factor $(h/\sqrt{s})^{3+j}$, giving the same bound. Derivatives of the fixed cutoff satisfy it as well.

Since $\delta=o(h)$ and $\epsilon=o(\delta)$, taking the row-local supremum enlarges only the constant and weakens the Gaussian exponent by a fixed factor. On the regular chart the stationary row weights are bounded by a constant times cell volumes. Replacing each representative by any point of its cell in the Gaussian bound and integrating gives a sampled norm of at most $C_j h^{3/2}a_s^{-3/2-j}$ for each derivative envelope. For $j=1,4$,
$$
 \int_0^{s_Y} h^{3/2}(h+\sqrt s)^{-3/2-j}\,ds
 \ \ll\ h^{2-j}.
$$
This follows by $s=h^2u^2$ and integrability of $u(1+u)^{-3/2-j}$. Lower derivatives in each row norm obey the upper envelope of its highest derivative since $a_s$ is small. Duhamel's formula for the contractive sampled heat operator now gives
$$
 \big\|e^{-s_Y L_{\delta,\epsilon}}Sf-Su_{s_Y}\big\|_{\delta,\epsilon}
 \ll \left(\frac{\delta}{h}\right)^2+\frac{\epsilon h}{\delta^2}
      + e^{-c_2/s_Y}=o(r^{3/2}).
$$

The sampled normalization differs from one by $O(\delta^2+\epsilon/\delta+\epsilon/h)$, using the row weights and cell quadrature on the bump squared. At time $s_Y$, the heat derivative bound gives $O(h^{-3/2}r^{3/2})$ for the sup norm of $u_{s_Y}$ and $O(h^{-5/2}r^{3/2})$ for its first derivative on the bump. The product with an input bump has sup norm $O(h^{-3}r^{3/2})$, first derivative $O(h^{-4}r^{3/2})$ and support volume $O(h^3)$. Therefore the row-weight and quadrature error in its inner product is $O(r^{3/2}(\delta^2+\epsilon/\delta+\epsilon/h))$. This is $o(r^{3/2})$, as is the normalization error relative to the terminal matrix. The cutoff equals one on this support, so the matrix is the compact-extension heat matrix. Consequently each sampled heat term has the same leading constant as the continuum. The operator order bound for replacing the heat term by the arithmetic transfer holds for the nonnegative graph operator too, and its compressed error is $O(r^{5/2})$. Subtraction gives the same $C_{\phi,c}$ and the same order of raw route separation.

For prescribed cell diameter bound $\epsilon$, balancing the two refinement terms gives $\delta=(\epsilon h^3)^{1/4}$. The condition $\epsilon/h=o(r^3)$ is sufficient with this choice.

If the cells in the regular chart are coordinate-convex, choose their representatives to be their coordinate centroids for the physical volume measure. Use these cells on the cutoff support and in a fixed regular buffer around it. Their first coordinate moments about the representative vanish. This improves the cell error for the same cap weights and edge transports.

For a cell wholly inside the cap, the centroid rule bounds the numerator error by its volume times $C\epsilon^2(\delta\|f\|_{C^1}+\delta^2\|f\|_{C^2})$, with both derivative norms local to the row. Indeed the cap weight has size $O(\delta^2)$, first derivatives $O(\delta)$ and second derivatives $O(1)$. The transported difference has size $O(\delta\|f\|_{C^1})$, first derivatives $O(\|f\|_{C^1})$ and second derivatives $O(\|f\|_{C^2})$. These are bounds in one fixed smooth coordinate chart. The cells crossing the cap boundary lie in a shell of volume $O(\delta^2\epsilon)$. There continuity of the cap weight and the Lipschitz bound $O(\delta^2\|f\|_{C^1})$ for its product with the transported difference give total error $O(\epsilon^2\delta^4\|f\|_{C^1})$. This is bounded by the same estimate summed over the interior volume $O(\delta^3)$. The denominator estimate uses the same argument for the cap weight alone, giving $O(\epsilon^2\delta^3)$. Its relative error is $O(\epsilon^2/\delta^2)$ and multiplies the row defect $O(\delta\|f\|_{C^1})$.

After scaling the row, the cell error is bounded by
$$
 C\frac{\epsilon^2}{\delta^3}\|f\|_{C^1}
 + C\frac{\epsilon^2}{\delta^2}\|f\|_{C^2}.
$$
The sampled heat envelopes applied to $j=1,2$ show that the two time integrals of these terms are $O(\epsilon^2 h/\delta^3)$ and $O(\epsilon^2/\delta^2)$. The latter is smaller since $\delta=o(h)$. The preceding terminal pairing estimate still applies. Thus the same fixed-time readout coefficient follows under
$$
 \left(\frac{\delta}{h}\right)^2+\frac{\epsilon^2h}{\delta^3}=o(r^{3/2}).
$$
Taking $\delta/h\asymp(\epsilon/h)^{2/5}$ makes $\epsilon/h=o(r^{15/8})$ sufficient for these cells.

## The same prime-window calibration on the signed zeros {#ou-actual-full-prime-signed-zero-transport}

Put $x_0=\log 2$, $d=\log(3/2)$, and take $0<b\le d/4$. Write $G_v$ for the normalized Gaussian of variance $v$, $P_v$ for the full bilateral prime-power window, and $R_v=-2\sum_{\gamma>0}m_\gamma e^{-v\gamma^2/2}\cos(\gamma\,\cdot)$ for the signed zero residual. The frozen RH theorem supplies the real zero ordinates. Define the centered linear combination and peak scale by
$$
 D_b f=f(x_0)-\tfrac12[f(x_0+b)+f(x_0-b)],\qquad
 A_v=\frac{\log 2}{\sqrt{4\pi v}},\qquad g=1-e^{-b^2/(2v)}.
$$
Uniformly in this range of $b$, as $v\downarrow0$,
$$
 \frac{D_b P_v}{A_v g}=1+O(e^{-c/v}),\qquad
 \frac{D_b R_v}{A_v g}=1+O\big(\sqrt v\,(v+b^2)\big)+O(e^{-c/v}).
$$
Both statements apply at the same prime center. [Full prime window and signed residual](ch03-s04-s04-prime-frequency-clock-filters.md)

The positive atom at $x_0$ gives $A_vg$ exactly. Every other prime-power atom and mirror is separated by at least $3d/4$ from the interval of the centered difference. Their combined second derivative there is $O(v^{-M}e^{-c_1/v})$ for a fixed $M$. Indeed the bilateral measure has mass $O((1+s)e^{s/2})$ in $[-s,s]$, by bounding $\Lambda(n)$ by $\log n$ and summing $n^{-1/2}$. Gaussian derivatives are a polynomial times the Gaussian, so summing on unit intervals in the logarithmic address proves the bound. The centered difference costs at most $b^2/2$ times the supremum of the second derivative. The ratio $b^2/g$ is at most $C(v+b^2)$ by the elementary bound $1-e^{-u}\asymp\min(u,1)$.

Write $B_v=P_v-R_v$ in the explicit formula. The pole part $2e^{v/8}\cosh(t/2)$ has a bounded second derivative on the interval of interest. For the gamma part, use the angular Fourier convention and the digamma difference
$$
 \operatorname{Re}\psi(1/4+iu/2)-\psi(1/4)
 =2\int_0^\infty \frac{e^{-s/2}}{1-e^{-2s}}\,[1-\cos(us)]\,ds .
$$
Its Gaussian-smoothed inverse transform is a multiple of $G_v(t)$ plus the weighted integral of $2G_v(t)-G_v(t-s)-G_v(t+s)$. To bound its first two derivatives on the peak interval, split the weight smoothly at a fixed distance smaller than half the distance of that interval from zero. The small-$s$ integrand has a second difference of order $s^2$ times Gaussian derivatives evaluated away from zero. This part and the multiple of $G_v$ are bounded uniformly as $v\downarrow0$. In the large-$s$ part the cut weight is smooth with bounded derivatives and integrable. Move derivatives of the translated Gaussians onto that weight. This gives a uniform second derivative bound for the full background. Thus $|D_b B_v|\ll b^2$, which after normalization gives the stated transfer error. [Angular explicit formula convention](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

The signed-zero calibration remains effective with an actual finite height cutoff. For a fixed $\varepsilon>0$ let
$$
 H(v)=v^{-1/2}\sqrt{2(1+\varepsilon)\log\log(1/v)}
$$
for sufficiently small $v$, and let $R_{v,H}$ sum the positive ordinates through $H$, with their multiplicities. Then $D_b R_{v,H}/(A_vg)\to1$ uniformly in $0<b\le d/4$. Indeed $|1-\cos(b\gamma)|\le C\min(1,b^2/v)(1+v\gamma^2)$ and the first factor is comparable to $g$. For every fixed $0<\theta<1$ the unit-interval zero count bounds the relative tail by
$$
 C_\theta\sqrt v\,e^{-(1-\theta)vH^2/2}
     \sum_{\gamma>0}m_\gamma(1+v\gamma^2)e^{-\theta v\gamma^2/2}
 \ \ll_\theta\ \log(2+1/v)e^{-(1-\theta)vH^2/2}.
$$
To bound the sum, group ordinates in unit intervals with count $O(\log(2+t))$, then rescale $t$ by $\sqrt v$. Choose $\theta$ so that $(1-\theta)(1+\varepsilon)>1$.

For the actual registered one-join and two-join paths, use their common elapsed time $T_h$ and common closing chord. Let $R_i$ now denote the tangent rotation of path $i$. Prepare a unit input axis $u$ and analyze the terminal spin along a unit axis $a$. The binary spin measurement has positive-outcome probability $(1+a^\mathsf{T}R_i u)/2$. Use the outcome to select the probe delay after arrival. For a positive result add delay $b$. For a negative result choose the added delays $0,2b$ with equal probability. Center the observer at $T_h+b+x_0$. The delay mean is $b$ in either outcome, and all added delays are nonnegative. Subtract the expectation for analyzer $-a$ from that for $a$. For each of the three kernels $P_v,R_v,R_{v,H}$ the result is exactly $(D_b f)a^\mathsf{T}R_i u$. This is a registered spin measurement followed by a specified delay probe. [Registered actual route and closed-frame comparison](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-frame-orbits)

The matrix of these signed contrasts is a common scalar times $R_i$. The identity preparation calibrates that scalar. For the actual small equal-clock pair, $\|R_1-R_2\|\asymp h^2$. Hence all three matrices have a raw route gap of order $A_vg h^2$, and at $v\asymp h^2$ and $b\asymp h$ this is of order $h$. Before identity calibration the raw prime and full zero gains differ relatively by $O(h^3)$ at those scales. The specified finite-zero truncation gives a relative $o(1)$ error.

### High-order calibration using positive delay laws

For an integer $m\ge1$, let $L_b=I-(T_b+T_{-b})/2$, where $T_a f(x)=f(x+a)$. Use $(L_b^m f)(x_0)$ as the signed calibration. Assume $0<mb\le d/4$. The contribution of the positive prime-two atom is $A_v g_m$ with
$$
 g_m=\mathbb E\!\left[(1-\cos((b/\sqrt v)Z))^m\right],
 \qquad Z\sim N(0,1).
$$
This follows from the Fourier transform of the Gaussian. Jensen's inequality gives $g_m\ge(1-e^{-b^2/(2v)})^m$. For the upper bound use $1-\cos x\le\min(2,x^2/2)$ and the finite Gaussian moment $\mathbb E Z^{2m}$. Thus $g_m\asymp_m\min(1,(b^2/v)^m)$.

Each $L_b$ is minus half a centered second difference. Iterating the integral formula for that difference bounds its $m$th power by $2^{-m}b^{2m}$ times the supremum of the $2m$th derivative on the enlarged interval. The preceding gamma decomposition yields a uniform derivative bound to this order, since its small-$s$ term gains $s^2$ with Gaussian derivatives away from zero. The off-peak Gaussians still give an exponentially small bound. Consequently
$$
 \frac{(L_b^m P_v)(x_0)}{A_vg_m}=1+O_m(e^{-c_m/v}),\qquad
 \frac{(L_b^m R_v)(x_0)}{A_vg_m}
 =1+O_m\big(\sqrt v\,(v+b^2)^m\big)+O_m(e^{-c_m/v}).
$$
In the zero sum $L_b^m$ multiplies each cosine by $(1-\cos(b\gamma))^m$. Use the earlier cutoff argument with $1+v\gamma^2$ replaced by $(1+v\gamma^2)^m$. Its weighted zero count is still $O_m(v^{-1/2}\log(2+1/v))$ for a fixed Gaussian factor in the tail bound. Thus the same $H(v)$ is sufficient. At the matched scale $b\asymp\sqrt v$, the full-zero gain differs relatively from $A_vg_m$ by $O_m(v^{m+1/2})$. In this regime the cosine multiplier is bounded by $2^m$ and $g_m$ is bounded below. For $vH^2\ge1$ and $vH\le1$, the unit-interval zero count gives the sharper relative tail
$$
 O_m\!\left(\frac{\log(2+H)}{\sqrt v\,H}e^{-vH^2/2}\right).
$$
Indeed, group ordinates in intervals starting at $H+j$, $j\ge0$. After factoring out $e^{-vH^2/2}$, bound each weight by $e^{-vHj}$ and use $\log(2+H+j)\le\log(2+H)+j/(2+H)$. The resulting two geometric sums give $O(\log(2+H)/(vH))$ before multiplication by $\sqrt v$. Write $\ell=\log(1/v)$. One can take $H=v^{-1/2}\sqrt{2\log\ell}$ for relative $o(1)$ error. To use the isolated peak as a direct calibration with relative $o(v)$ error for each path, take $H=v^{-1/2}\sqrt{2\ell+(1+\varepsilon)\log\ell}$ for fixed $\varepsilon>0$. The relative truncation error is then $O_m(v\ell^{-\varepsilon/2})$, and the full-zero gain error is also $o(v)$.

The delays can still be nonnegative and drawn from positive probability laws. Let $J$ be binomial with parameters $(2m,1/2)$. After a positive analyzer outcome draw $J$ conditional on $J-m$ even. After a negative outcome draw it conditional on $J-m$ odd. Use the added delay $Jb$ and center $T_h+mb+x_0$. Reflection $J\mapsto2m-J$ preserves each conditional law, so both means are $mb$. The coefficients of $L_b^m$ at displacements $kb$ are $(-1)^k2^{-m}\binom{2m}{m+k}$. Each parity has half the binomial mass, so subtracting the two opposite-analyzer readings gives
$$
 2^{1-m}(L_b^m f)(x_0)\,a^\mathsf{T}R_i u .
$$
For fixed $m$, $b\asymp h$ and $v\asymp h^2$, the original signed route gap is still of order $h$ in the raw units. The full-zero and full-prime gain mismatch relative to the prime peak improves to $O_m(h^{2m+1})$. Every coefficient arises from the displayed positive conditional delay laws.

### Signed cutoff at the prime-two peak {#ou-actual-signed-zero-landau-cutoff}

At the matched scale $b=\beta\sqrt v$, take $\beta$ in a fixed compact subinterval of $(0,\infty)$ and let $m$ be fixed. Put $R=H\sqrt v$ and
$$
 G_m(R,\beta)=\mathbb E\!\left[(1-\cos(\beta Z))^m{\mathbf{1}}_{\{|Z|\le R\}}\right],
 \qquad Z\sim N(0,1).
$$
The finite-height signed-zero calibration, with multiplicities and the inclusive upper endpoint, satisfies
$$
 \frac{(L_b^m R_{v,H})(\log 2)}{A_v}
   =G_m(R,\beta)+O_m\!\big(\sqrt v\log(2+1/v)\big),
$$
uniformly in $H\ge0$. The constants below may depend on the compact range of $\beta$. In particular, if $H\sqrt v$ converges to any positive finite value, the calibration stays bounded below in units of $A_v$. With the finite-height identity preparation, the signed raw gap of the original two routes is still of order $h$ when $v\asymp h^2$.

Combining the critical-line location from [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) with the fixed-frequency Landau formula at $2$ gives
$$
 S(t)=\sum_{0<\gamma\le t}m_\gamma\cos(\gamma\log 2)
     =-a t+E(t),
 \qquad a=\frac{\log 2}{2\pi\sqrt2},\qquad E(t)=O(\log(2+t)).
$$
[Landau's fixed-frequency formula, equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1) · [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Use $W(t)=e^{-vt^2/2}(1-\cos(bt))^m$. The finite zero gain is $-2\int_{(0,H]} W\,dS$. Partial summation gives $2a\int_0^HW(t)\,dt$ plus an error bounded by
$$
 2|E(H)W(H)|+2\int_0^H |E(t)W'(t)|\,dt .
$$
After $u=t\sqrt v$ and division by $A_v$, the main term has coefficient $\sqrt{2/\pi}$ on the positive half-line. The scaled weight is bounded by $C_m e^{-u^2/2}$ and its derivative by $C_m(1+u)e^{-u^2/2}$. The endpoint and integral bounds give the uniform error.

If $H\to\infty$ and $R\to0$, a sharper relative estimate follows on the same interval:
$$
 \frac{(L_b^m R_{v,H})(\log 2)}{A_v}
 =\frac{\sqrt{2/\pi}\,\beta^{2m}R^{2m+1}}{2^m(2m+1)}
 \left[1+O_m\!\left(R^2+\frac{\log(2+H)}{H}\right)\right].
$$
On $[0,H]$ the weight is $2^{-m}(bt)^{2m}(1+O_m(R^2))$. Its derivative is bounded by $C_m b^{2m}(t^{2m-1}+vt^{2m+1})$, so the relative Landau error is $O_m(\log(2+H)/H)$. The finite calibration remains positive. Its raw route gap is of order $hR^{2m+1}$ in the matched geometry.

For $R\ge1$, partial summation on $(H,\infty)$ instead gives the peak-normalized difference between the full-zero and finite-zero gains as
$$
 \sqrt{\frac2\pi}\int_R^\infty e^{-u^2/2}(1-\cos(\beta u))^m\,du
  +O_m\!\left(\sqrt v\,\log(2+H)e^{-R^2/2}\right).
$$
Indeed for $u\ge R$ the logarithm in the Landau remainder is bounded by $\log(2+H)+(u^2-R^2)/(2R^2)$. Substitute $(u^2-R^2)/2$ in the derivative integral. The main term is $O_m(e^{-R^2/2}/R)$. Thus $H\sqrt v\to\infty$ suffices to recover the full gain to relative $o(1)$, and with $\ell=\log(1/v)$ the choice $R^2=2\ell-(1-\varepsilon)\log\ell$ gives relative $o(v)$ for fixed $\varepsilon>0$. The full prime and zero gain difference is already $o(v)$ relative to $A_v$.

One can lower the second cutoff further by tuning the delay. Choose $\beta$ with $\beta R\in2\pi\mathbb Z$ and within $O(R^{-1})$ of any prescribed positive limiting value. Near the endpoint the cosine defect is bounded above by $C_m(u-R)^{2m}$, and $e^{-u^2/2}\le e^{-R^2/2}e^{-R(u-R)}$. The main term is then $O_m(e^{-R^2/2}R^{-(2m+1)})$. Hence the tuned choice
$$
 R^2=2\ell-(2m+1-\varepsilon)\log\ell
$$
gives relative $o(v)$ at any fixed $\varepsilon>0$. The Landau remainder is smaller in this range.

The coefficient $2m+1$ is sharp at the indicated logarithmic order when the delay stays in a compact matched range. On $[R,R+1/R]$ the Gaussian is bounded below by a constant times $e^{-R^2/2}$. The phase interval has length comparable to $1/R$. At least a fixed fraction of it lies a distance comparable to $1/R$ or greater from $2\pi\mathbb Z$. This gives a lower bound of order $e^{-R^2/2}R^{-(2m+1)}$ for the main tail uniformly in $\beta$. When $R^2=2\ell-\alpha\log\ell+O(1)$, the error in the Landau tail is smaller than that lower bound. For $\alpha\ge2m+1$, the finite gain therefore cannot approximate the full prime gain to relative $o(v)$ along that height scale.

At the transition $R^2=2\ell+O(\log\ell)$, the leading tail constant can also be minimized. Fix a limiting $\beta_*>0$ and let $d_R\in[-\pi,\pi]$ be the phase of $\beta R$ modulo $2\pi$. Put $c_R=-Rd_R/\beta$. If $c_R\to c$ and $\beta\to\beta_*$, substituting $z=R(u-R)$ gives the main integral above, before its factor $\sqrt{2/\pi}$, asymptotic to
$$
 \frac{\beta_*^{2m}}{2^m}e^{-R^2/2}R^{-(2m+1)}
 J_m(c),\qquad
 J_m(c)=\int_0^\infty (z-c)^{2m}e^{-z}\,dz.
$$
Dominated convergence uses the bound by $e^{-z}$ times a fixed polynomial in $z$ for bounded $c_R$. If $|c_R|\to\infty$, the integral divided by $e^{-R^2/2}R^{-(2m+1)}$ diverges. On $0\le z\le1$, the distance to the nearest $2\pi$ multiple is at least $|d_R|-\beta/R$, which is larger than the phase scale $R^{-1}$ by an unbounded factor.

The strictly convex polynomial $J_m$ has a unique minimizer $c_m>0$ with $\int_0^\infty (z-c_m)^{2m-1}e^{-z}\,dz=0$. Integration by parts gives $J_m(c_m)=c_m^{2m}$. The choice $\beta=2\pi k/(R+c_m/R)$ with $k$ rounded to make $\beta\to\beta_*$ attains this constant. For $m=1$ this puts the nearest phase zero at $R+1/R$. The Landau remainder is smaller than the common tail scale in this range, so the same minimum applies to the signed finite-height loss.

### Where does the omitted zero sum change sign? {#ou-gaussian-arithmetic-tail-nodes}

Fix $X>1$ and retain the positive ordinates through height $H\ge1$, including the endpoint. Under the [frozen critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis), the omitted part of the Gaussian residual at center $\log X+y/H$ is
$$
D(y)=-2\operatorname{Re}\sum_{\gamma>H}m_\gamma e^{-(w\gamma)^2/2}e^{i\gamma(\log X+y/H)}.
$$
Here $w$ is the Gaussian standard deviation and $m_\gamma$ is analytic multiplicity. Write $L=wH\ge1$, $a_X=\Lambda(X)/(\pi\sqrt X)$, and $\eta=wL\log(2+H)$, extending $\Lambda$ by zero away from prime powers.

If $X$ is a prime power, let $L\to\infty$ and $\eta\to0$. In any fixed scan with endpoints away from the roots of $\cos y$, there is exactly one zero near each $y_0=(k+1/2)\pi$ in the scan. These are all the zeros in that scan and their positions satisfy
$$
y=y_0(1-L^{-2}+3L^{-4})+O(L^{-6}+\eta).
$$
The first positive zero is asymptotically $\pi/(2H)$ from $\log X$. The estimate resolves both shifts when $\eta=o(L^{-4})$. At a fixed scale outside the prime powers, the omitted part and its first $y$ derivative are $O(e^{-L^2/2}\log(2+H))$ on bounded scans.

`ARGUED` The inclusive complex Landau sum through $t$ is $-a_Xt/2+E(t)$, with $E(t)=O_X(\log(2+t))$. For $W(t)=e^{-(wt)^2/2+iyt/H}$, Stieltjes integration by parts on $(H,\infty)$ gives the lower boundary term $-E(H)W(H)$ and the integral term $-\int_H^\infty E(t)W'(t)\,dt$. Use $(it/H)W$ for the first $y$ derivative. Setting $z=t/H$ and $r=L^2(z^2-1)/2$ gives $z\le1+r$ and $\log(2+t)\le\log(2+H)+r$. The derivative weights are bounded by $(2+Y+r)e^{-r}$ after taking out $e^{-L^2/2}$, for $|y|\le Y$. This bounds both errors by $O_{X,Y}(e^{-L^2/2}\log(2+H))$. [Fixed-base Landau remainder, equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

In the main integral put $u=wL(t-H)$ and $p=L^{-2}$. After taking out $e^{-L^2/2+iy}/(wL)$ the integrand is $e^{-u}\exp[p(-u^2/2+iyu)]$. Expanding through $p^2$ and using $\int_0^\infty u^j e^{-u}\,du=j!$ gives
$$
e^{L^2/2}wL\,D(y)=a_X\operatorname{Re}\{e^{iy}[1+(iy-1)p+(3-3iy-y^2)p^2]\}+O_{X,Y}(p^3+\eta).
$$
The nonpositive real part of the exponent controls the Taylor remainder in $C^1$ by integrable polynomial moments. After division by $a_X>0$, the profile tends to $\cos y$ in $C^1$. Strict monotonicity near each simple zero and separation from zero elsewhere give the exact count. Substitution of $y_0(1-p+3p^2)$ cancels the terms of orders $p$ and $p^2$, and the derivative bound controls the residual displacement. Multiplying the already smoothed residual by $e^{-(\log X+y/H)/2}$ preserves its zeros.

For a growing scan $|y|\le BL^2$ with fixed $B$, keep $\beta=py$ in the phase and put $z=1-i\beta$. The normalized tail is
$$
a_X\operatorname{Re}\{e^{iy}(z^{-1}-p z^{-3}+3p^2 z^{-5})\}+O_{X,B}(p^3+\eta)
$$
in $C^1$. In the Stieltjes bound the phase derivative enters as $|y|/L^2\le B$. In the main integral, expand only $e^{-pu^2/2}$ and integrate $u^j e^{-zu}$ to obtain $j!z^{-j-1}$. The leading amplitude is $a_X/\sqrt{1+\beta^2}$ with phase $y+\arctan\beta$. At a prime power it stays bounded away from zero, and the phase is strictly increasing. As $L\to\infty$ and $\eta\to0$, the $C^1$ error gives a single zero near each interior half-odd multiple of $\pi$ in that phase, away from the scan endpoints. The phase shift tends to a nonzero limit when $\beta$ does.

If the apparatus can read the center and both offsets $\pm\pi/H$ in log coordinates, use weights $1/2$ at the center and $1/4$ at each offset. These are the [three timed weights](ch03-s02-real-part-weights-and-phase-cancellation.md#sec-ou-timed-readings-and-triangular-sweep) scaled to place a double zero at the cutoff. The spectral factor is $f(z)=(1+\cos(\pi z))/2$ for $z=\gamma/H$. Among symmetric probability laws on $[-\pi,\pi]$ in detuning units, this is the unique law with a double zero at $z=1$. For a law $\mu$, the derivative of its cosine transform at $1$ is $-\int s\sin s\,d\mu(s)$. Its vanishing confines the support to $0,\pm\pi$, and the zero of the transform fixes the weights. In particular the half-width $\pi$ is minimal.

The same integration gives the filtered, normalized tail $a_X(\pi^2/2)p^2\cos y+O_{X,Y}(p^3+\eta p^2)$ in $C^1$. The Stieltjes boundary term vanishes. In the integral, $0\le f(z)\le(\pi^2/4)p^2r^2$ and $|f'(z)|\le(\pi^2/2)pr$, with $dz/dr=p/z$, so the Landau error gains $p^2$. In the main term, $f(1+pu)=(\pi^2/4)p^2u^2+O(p^4u^4)$ and the second exponential moment is $2$. The averaging has norm one on uniform errors in residual units. For readings in density units, remove the factors $e^{-S_i/2}$ at the three log centers $S_i$ before averaging, then restore the factor at the central $S$. The exact error norm in density units is $(1+\cosh(\pi/(2H)))/2$.

For a double zero of the full complex characteristic function, symmetry is forced at the minimum span. Translating the support interval to its midpoint preserves both complex zero conditions. On $[-\pi,\pi]$ the real derivative again confines the support to $0,\pm\pi$. The imaginary derivative is $-\pi$ times the difference between the two endpoint masses, so they must be equal. Thus the minimal log-scale span is $2\pi/H$, and the middle read is the center when the offsets are taken in chronological order.

#### The Gaussian remainder at higher cancellation orders {#ou-gaussian-binomial-cutoff-tail}

The [positive-weight sampling theorem](appendix-a.md#sec-ou-appa-midpoint-cancellation) gives the exact clock span needed to impose a zero of order $m\ge1$ at the cutoff frequency $H$. Place the readouts at log-clock offsets $(j-m/2)\pi/H$ with weights $2^{-m}\binom mj$, $0\le j\le m$. Their span is $m\pi/H$, and they give the unique minimum-span probability law up to translation. The centered frequency factor is $f_m(z)=\cos^m(\pi z/2)$, where $z=\gamma/H$.

The improvement for the actual Gaussian arithmetic tail has a sharp leading coefficient. With the notation above, for fixed $m,X,Y$ the normalized filtered remainder on $|y|\le Y$ is
$$
(-1)^m a_X m!(\pi/2)^m p^m\cos y
    +O_{m,X,Y}(p^{m+1}+\eta p^m)
$$
in $C^1$. At a fixed prime power and the central readout $y=0$, the magnitude relative to the unfiltered tail is asymptotic to $m!(\pi/2)^mL^{-2m}$ as $L\to\infty$ and $\eta\to0$.

`ARGUED` In the Landau calculation the boundary term vanishes and the integral gains $p^m$. Indeed, $z-1\le pr$ and $dz/dr=p/z$ in the earlier derivative integral. The bounds $|f_m(z)|\le(\pi/2)^m(pr)^m$ and $|f_m'(z)|\le m(\pi/2)^m(pr)^{m-1}$ leave only integrable polynomial factors times $e^{-r}$ after extracting $p^m$. In the main integral $z=1+pu$. The factor $f_m(1+pu)$ has leading term $(-\pi pu/2)^m$ with remainder $O_m(p^{m+2}u^{m+2})$. The other exponential contributes a relative order-$p$ moment error in $C^1$, and $\int_0^\infty e^{-u}u^m\,du=m!$. This gives the coefficient and the stated error.

The positive weights have error norm one in signed residual units. For errors in density units, use the same pointwise removal and central restoration of the density factors as for the three-read filter. The resulting error norm is exactly $\cosh^m(\pi/(4H))$ by the binomial formula.

### How well does the Gaussian phase register resolve a delay? {#ou-gaussian-phase-clock-resolution}

Suppose the detector supplies the frequency-labeled complex phases of the actual positive zero ordinates, up to a common phase. Keep analytic multiplicity and use an inclusive height cutoff $H$ that retains at least one positive zero. Let the Gaussian width be $w=1/R$ with $R>1$ and $H\ge R$. At delay $S$, the unit vector has components $\sqrt{p_\gamma}e^{i\gamma S}$, with $p_\gamma$ proportional to $e^{-\gamma^2/(2R^2)}$ over the retained copies. For a delay difference $\tau$ let $M(\tau)=\sum_\gamma p_\gamma e^{i\gamma\tau}$. The distance after minimizing over the unknown common phase is $d(\tau)=\sqrt{2(1-|M(\tau)|)}$.

For every fixed $\varepsilon>0$ and all sufficiently large $R$, this distance is comparable to $\min(1,R|\tau|)$ uniformly in $H\ge R$ and
$$
|\tau|\le 2\log R-(2+\varepsilon)\log\log R.
$$
For small $y=R\tau$ a sharper formula is $d(y/R)^2=y^2v_{H/R}+O(y^2/\log R+y^4)$, where $v_b$ is the variance of the probability density proportional to $e^{-u^2/2}$ on $[0,b]$. Its limit as $b\to\infty$ is $1-2/\pi$. In the entire stated delay range, if $R|\tau|\to\infty$, the distance tends to $\sqrt2$.

`ARGUED` Apply the inclusive uniform Landau bound from the frozen critical-line input to the unweighted positive sum through height $V$. The bound is a constant times $V+e^{|\tau|/2}(1+|\tau|)^2+\log V/|\tau|$. Stieltjes integration against $W(V)=e^{-V^2/(2R^2)}$ combines the endpoint weight $W(H)$ and the integral against $-W'$. The linear, constant and logarithmic terms then give bounds of orders $R$, $e^{|\tau|/2}(1+|\tau|)^2$ and $\log R/|\tau|$, respectively. For the last bound use $V=Ru$ and $\log(2+Ru)\le\log(2+R)+\log(1+u)$. Both the Gaussian boundary and the resulting integral are bounded uniformly in $H/R$. The total weight is at least $e^{-1/2}N(R)$, of order $R\log R$. This gives
$$
|M(\tau)|\ll \frac1{\log R}
 +\frac{e^{|\tau|/2}(1+|\tau|)^2}{R\log R}
 +\frac1{R|\tau|}\qquad(\tau\ne0).
$$
[Uniform Landau estimate and its RH input](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-3)

For bounded $y=R\tau$ use the inclusive zero count
$N(V)=V[\log(V/(2\pi))-1]/(2\pi)+O(\log^2(2+V))$. After the substitution $V=Ru$, the leading measure is $(R\log R)/(2\pi)$ times ordinary length, with an integrable correction proportional to $R\log(u/(2\pi))$. Integration by parts against the Gaussian times each fixed moment, or times $e^{iyu}$ and its first derivative, bounds the contribution of the count error by $O(\log^2 R)$. This holds uniformly in $b\ge1$. After normalization the characteristic function and moments converge to those of the truncated half-normal law with error $O(1/\log R)$ on bounded scans. For independent heights $U,V$ from the normalized scaled distribution, $|M(y/R)|^2=\mathbb{E}\cos(y(U-V))$. The fourth-moment bound gives the local variance formula, with $v_b$ bounded below uniformly by the masses on $[0,1/4]$ and $[3/4,1]$.

At a bounded nonzero $y$, the limiting characteristic function has modulus strictly below one because the density is positive on an interval. This separation is uniform on compact sets away from $y=0$ and across $b\ge1$, including the limit of infinite $b$. For $|y|$ larger than a fixed constant, use the uniform Landau bound above. The local variance estimate and these two ranges yield the claimed two-sided resolution.

If one reported vector is within Euclidean error $\xi$ of either candidate up to a common phase, its two compatible delays differ by at most $2\xi/(cR)$ for $\xi<c/2$, provided their difference lies in the stated delay range. Here $c$ is the lower constant in the two-sided bound. This follows from the triangle inequality after aligning the two phases with that report.

At the full positive phase register there is no nonzero alias up to a common phase. Otherwise the unweighted phase sum at that fixed nonzero delay would have modulus $N(V)$ for all $V$, although the Landau bound gives $O(V+\log V)$. These conclusions apply once the readout implements the specified delay law with frequency labels and complex phases.

### Moving the window within the prime-two peak {#ou-actual-signed-zero-moving-window}

Move the common window center from $\log2$ to $\log2+\alpha\sqrt v$ while keeping the same positive delay protocol. At $b=\beta\sqrt v$, the finite-zero gain in units of $A_v$ becomes
$$
 \mathbb E\!\left[(1-\cos(\beta Z))^m\cos(\alpha Z)
                      {\mathbf{1}}_{\{|Z|\le R\}}\right]
       +O_m\!\big(\sqrt v\log(2+1/v)\big).
$$
The error and its first $\alpha$ derivative have this bound uniformly for $\alpha,\beta$ in compact ranges and $H\ge0$. Use the complex Landau sum at $\log2$ and include $e^{i\alpha t\sqrt v}$ in the partial summation weight. Differentiating in $\alpha$ introduces one factor $u=t\sqrt v$ and preserves the scaled derivative bounds after multiplication by a fixed Gaussian-integrable polynomial.

The full prime and full zero limiting gain is
$$
 F_m(\alpha,\beta)
 =\mathbb E[(1-\cos(\beta Z))^m\cos(\alpha Z)]
 =L_\beta^m e^{-\alpha^2/2}.
$$
For every fixed $\beta>0$ it has exactly $2m$ real zeros, all simple. To see the upper bound, multiply the translated Gaussian combination by $e^{\alpha^2/2}$. The result is a sum of $2m+1$ exponentials with distinct real exponents and nonzero coefficients. Dividing by the first exponential, differentiating and applying Rolle's theorem inductively gives at most $2m$ zeros counted with multiplicity. For the lower bound the shift operator is self-adjoint under Lebesgue integration and annihilates every polynomial of degree below $2m$ after taking its $m$th power. Therefore $\int_{\mathbb R}\alpha^jF_m(\alpha,\beta)\,d\alpha=0$ for $j<2m$. If there were fewer than $2m$ sign changes, the polynomial formed from their locations, with its overall sign chosen appropriately, would have a nonzero integral against $F_m$. This contradicts those moments. Symmetry places $m$ zeros on either side of the center. For $m=1$ the positive zero is $\beta^{-1}\operatorname{arcosh}(e^{\beta^2/2})$.

The off-peak Gaussian and smooth explicit-formula background estimates also hold in the first $\alpha$ derivative. Thus on compact intervals the full prime gain has exponentially small errors in the displayed profile, and the full zero gain has $O_m(v^{m+1/2})$ errors. Near each limiting node the full prime and full zero gains each have a nearby simple node, with displacement bounded by their respective errors. On compact intervals away from the nodes their raw signed route gap still has order $h$ in the matched geometry. The geometry uses the same registered rotations when the window passes through a node.

The two nearby nodes differ at leading order. Let $B_v=P_v-R_v$. On a fixed interval about $\log2$ the gamma split above gives $B_v\to B_0$ with all fixed derivatives, where
$$
 B_0(t)=2\cosh(t/2)-\frac{e^{-t/2}}{1-e^{-2t}}.
$$
In the smoothed gamma term the cut part near frequency zero is exponentially small on this interval, as are the reflected Gaussian and the Gaussian centered at zero. The remaining integral is the Gaussian convolution of a smooth cutoff of the displayed density. [Explicit-formula background density](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)

Consequently the normalized prime gain minus the full-zero gain equals $K_m(\beta)v^{m+1/2}+o(v^{m+1/2})$ uniformly on compact $\alpha$ intervals, with
$$
 K_m(\beta)=\frac{2\sqrt\pi}{\log 2}\left(-\frac{\beta^2}{2}\right)^m
                    B_0^{(2m)}(\log 2).
$$
The iterated centered difference formula gives this limit by integrating the derivative over the shrinking delay support. Expanding the density into exponentials gives
$$
 B_0^{(2m)}(\log 2)
  =\frac{2^{-2m}}{\sqrt2}\left[3-\sum_{k\ge0}(4k+1)^{2m}4^{-k}\right]<0.
$$
The terms $k=0,1$ already exceed $3$ for $m\ge1$. At a simple limiting node $\alpha_*$, the difference $\alpha_{\rm zero}-\alpha_{\rm prime}$ is therefore asymptotic to $K_m(\beta)v^{m+1/2}/\partial_\alpha F_m(\alpha_*,\beta)$. At the exact prime node the full-zero gain has sign $(-1)^m$ and magnitude of order $v^m$ before normalization. In the common registered frame its raw path gap there is of order $h^{2m+2}$ when $v\asymp h^2$.

A finite height can preserve the sign at the full-prime node. The moving phase in the Landau remainder has bounded derivative in the scaled variable for bounded $\alpha$. It gives the same tail error bound as at the center. The main tail with $\cos(\alpha u)$ is bounded by the unmodulated tail. Choose $\beta R\in2\pi\mathbb Z$ with $\beta$ tending to a fixed positive value and set $R^2=(2m+1)\ell-(2m+1-\varepsilon)\log\ell$ for fixed $\varepsilon>0$. The prime-node loss from truncating the zero sum is then $o(v^{m+1/2})$ in units of $A_v$. The finite-zero readout retains the sign $(-1)^m$ of the full-zero gain and the raw gap of order $h^{2m+2}$ at that node.

For comparison at fixed $0<R<\infty$, the limiting truncated profile has infinitely many sign changes as a function of $\alpha$. Write it as $\sqrt{2/\pi}\int_0^R w(u)\cos(\alpha u)\,du$ with $w(u)=e^{-u^2/2}(1-\cos(\beta u))^m$. Let $j=0$ when $\beta R\notin2\pi\mathbb Z$ and $j=2m$ when $\beta R\in2\pi\mathbb Z$. Then $w^{(j)}(R)>0$ and all lower derivatives there vanish for $j=2m$. Since $w$ is even at zero, integration by parts gives the leading term $\sqrt{2/\pi}(-1)^{j/2}w^{(j)}(R)\sin(\alpha R)/\alpha^{j+1}$, with error $O(\alpha^{-j-2})$. Thus an abrupt height cutoff changes the limiting calibration nodes.

Two delays are sufficient to keep a common live calibration on any compact interval of moving centers at fixed $0<R<\infty$. Fix the first scaled delay $\beta_1>0$. The union of the full and truncated limiting gain zeros for this delay is finite on the interval, since each profile is entire in $\alpha$ and positive at $\alpha=0$. At any such $\alpha$, neither gain is identically zero as a function of $\beta$. For the full profile, let $\beta\to\infty$ in the finite combination of translated Gaussians. Only the nonzero central coefficient remains. For the truncated profile, the coefficients of $(1-\cos z)^m$ at every even order $2k\ge2m$ are nonzero. Substitute $z=iy$. The coefficients of $(\cosh y-1)^m$ at even orders $2k\ge2m$ are strictly positive. An identically zero truncated gain would therefore force $\int_0^R u^{2k}e^{-u^2/2}\cos(\alpha u)\,du=0$ for every $k\ge m$. Polynomial approximation in $u^2$ applied to the measure with density $u^{2m}e^{-u^2/2}$ then forces $\cos(\alpha u)=0$ on $(0,R)$, a contradiction.

Choose a second $\beta_2$ arbitrarily close to $\beta_1$ outside the discrete exceptional sets for both profiles at the finitely many nodes. At each center at least one of these two delays has both limiting gains nonzero. By compactness, the larger over the two delays of the smaller absolute gain has a positive uniform minimum. The actual full-prime, full-zero and finite-zero gains inherit the common live delay for small $v$, by their uniform convergence. The two identity preparations can use the same center and the same registered path frames.
