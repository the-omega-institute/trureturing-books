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
