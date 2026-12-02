# Spherical-Cap Separation in a Coordinate Box

[Native Hopf readouts](appendix-a-hopf-fiber-clocks.md)

## When do two coordinates lose endpoint resolution? {#ou-fiber-cap-tangency-box}

An endpoint Hopf direction lies in a cap around its nominal direction. A closed per-coordinate error strictly less than half the clean box distance is necessary and sufficient to guarantee distinction. The two coordinates come from a common spherical report. The third coordinate can distinguish candidates whose planar reports agree within their error budgets. Caps near tangency let us calculate the order and size of this difference.

### Unequal radii near tangency {#ou-fiber-cap-unequal-tangency}

Fix the midpoint direction $m$ and tangent $u$ of a short arc. Take nominal directions $m\cos\alpha_1-u\sin\alpha_1$ and $m\cos\alpha_2+u\sin\alpha_2$ with $\alpha_i>0$ and $\alpha_1+\alpha_2<\pi$. Give the caps radii $\alpha_i-\nu/2$ and write $k_i=\cot\alpha_i$. For sufficiently small positive $\nu$, the planar box distance is

$$
D_{\rm p}(\nu)=\frac{2\sin(\nu/2)}
{\min_{\lambda\in[-k_1,k_2]}\|u+\lambda m\|_1}.
$$

At tangency, $[-k_1,k_2]$ is the range of slopes supporting both caps in the forward direction along $u$. Near tangency each direction in this interval still supports both short-arc endpoints. The planar dual maximum can be computed from the two coordinate axes and the two cap-center axes. The oriented candidates outside the interval have negative support gaps at tangency and remain negative nearby. The denominator is piecewise linear, so it attains its minimum at an endpoint or an interior breakpoint. [Planar support and tangency calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295259872)

Suppose $u$ has a unique largest absolute coordinate. Choose the sign of its axis $e$ so that $c=e\cdot u>0$. Put $s=e\cdot m$, $U=ck_1+s$, and $V=ck_2-s$. The full three-coordinate box distance is

$$
D_3(\nu)=c\nu+\frac{c^2}{2}\min\!\left(0,\frac{UV}{U+V}\right)\nu^2+O(\nu^3).
$$

If the axis slope $s/c$ is in the interval, the short-arc endpoints attain both the planar and full distances. For slopes outside the interval, the planar linear coefficient is strictly smaller than $c$. For the full quadratic term, let $z_1,z_2$ be the normal coordinates of an optimal pair. The quadratic term in the active planar displacement is $(Uz_1^2+Vz_2^2)/2$. Completing the square at fixed normal difference with $U+V>0$ gives $z_i=O(\nu)$. When $UV<0$, taking the magnitude of the normal difference within order $\nu^2$ of $c\nu$ attains the displayed coefficient. In the diagonal direction, the quadratic term is obtained from the maximum of the two active-coordinate terms. [Full quadratic term and diagonal case](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295259872)

### Lift threshold near a diagonal frame {#ou-fiber-cap-diagonal-lift}

Write $u=(c_1,c_2)$ and $m=(c_2,-c_1)$ with $c_1\ge c_2>0$. Put $d=c_1-c_2$, $t=\nu/2$, and $k=k_2\in(-1,1)$. Near the diagonal, the planar dual direction $u+km$ has two positive coordinates. A closest planar pair therefore differs by $D_{\rm p}$ in both coordinates. The first report is on the unit circle and the second is on the projected chord. Requiring the lifted second report to have an absolute normal coordinate at most $D_{\rm p}$ gives the exact equality criterion

$$
\frac{d(\sqrt{2-d^2}-kd)}{1+(1+k^2)d^2}
\le \frac{\sin t}{\cos t-k\sin t}.
$$

The derivative of the left side at $d=0$ is $\sqrt2$. The planar and full distances are thus equal locally exactly for $0\le d\le d_*(\nu)$, with $d_*(\nu)=\nu/(2\sqrt2)+3k\nu^2/(8\sqrt2)+O(\nu^3)$. Exchange the two radii on the other side of the diagonal. If $k_1\ge1$ on that side, the second coordinate axis supports both short-arc endpoints and equality holds throughout the local branch. [Exact lift near the diagonal](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295354220)

### Nominal directions close to antipodal {#ou-fiber-cap-antipodal-limit}

Let $n,l$ be orthogonal planar unit vectors and fix $\alpha\in(0,\pi)$, with $s=\sin\alpha$ and $c=\cos\alpha$. The second nominal direction makes angle $\rho\nu$ with $-n$ toward $l$. Use radii $\alpha-\nu/2$ and $\pi-\alpha-(\rho+1/2)\nu$, leaving an angular gap of $\nu$. On the limiting contact circle $C=\{p_0\in S^2:n\cdot p_0=c\}$ put $H(p_0)=\max\{n\cdot w:p_0\cdot w=0,\ \|w\|_\infty\le1\}$. Then

$$
\begin{aligned}
\lim_{\nu\downarrow0}\frac{D_3(\nu)}{\nu}
&=\min_{p_0\in C}\frac{s+\rho(s-l\cdot p_0)}{H(p_0)},\\
\lim_{\nu\downarrow0}\frac{D_{\rm p}(\nu)}{\nu}
&=\frac{s}{\|n\|_1}.
\end{aligned}
$$

The cap height constraints impose the first-order gap $s+\rho(s-l\cdot p_0)$ along $n$. Unit length constrains the report difference to the tangent plane at the chosen contact point. In an optimal tangent direction, invert height along the great circle to find two points on the cap boundaries and attain the full coefficient. With planar coordinates one can start inside the contact chord, using the omitted normal coordinate to satisfy unit length. [Joint limiting argument](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295421244)

For $n=e_1,l=e_2$ and $0<s<|c|/\sqrt2$, the full coefficient is $|c|(\sqrt{\rho^2+4\rho+2}-\rho)/2$. It increases continuously from $|c|/\sqrt2$ at exact antipodality to $|c|$, while the planar coefficient stays at $s$. At exact antipodality, the planar box distance equals the full distance for sufficiently small positive $\nu$ exactly when $s\ge\|n\|_1/\sqrt3$. One can check the feasible spherical midpoint heights for a displacement at a corner of the three-coordinate box. Taking $\nu$ to zero first and then $s$ to zero, the ratio of full to planar linear coefficients can be arbitrarily large. [Antipodal coefficients and exact equality threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295354220)

`MODEL` Use classical RH as the critical-line input. Fix one positive zero ordinate $x$ and let another positive zero ordinate $y$ go to infinity. For each pair choose the preparation scale $\lambda/2=\sqrt{xy}$. The nominal Hopf angle is $\pi-4\arctan\sqrt{x/y}$. For fixed $\rho>0$, take $\nu=4\arctan\sqrt{x/y}/\rho$ and apply the two cap budgets above to obtain the joint limit. [Calibration from zero ordinate to Hopf angle](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

## When does antipodal cap separation obey an exact sine law? {#ou-fiber-antipodal-exact-box}

Take antipodal nominal directions $n,-n$ on the unit sphere and cap radii $\alpha-t,\pi-\alpha-t$, where $0<t\le\min(\alpha,\pi-\alpha)$. The angular gap is $2t$. Write $s=\sin\alpha$. In a fixed three-coordinate frame let $\sigma_i>0$ be the coordinate error units, giving the norm $\|x\|_{\infty,\sigma}=\max_i|x_i|/\sigma_i$. Define $B_\sigma=\prod_i[-\sigma_i,\sigma_i]$ and $S=\|\sigma\|_2$, and put

$$
h_*=\max\{n\cdot w:w\in B_\sigma,\ 0\le n\cdot w\le s\|w\|_2\}.
$$

### Sharp uniform threshold {#ou-fiber-antipodal-sine-sharp}

When $\sin t\le\min_i\sigma_i/S$, the full box distance is exactly $D=2s\sin t/h_*$. The threshold includes equality. Above it some admissible radius allocation and nominal direction violate the formula. For equal coordinate error units the threshold is $1/\sqrt3$.

Exchange the candidates if needed so that $\alpha\le\pi/2$. Write the two unit reports' difference as $2\sin\ell\,v$, with a unit direction $v$ of height $n\cdot v=\sin\beta>0$ and $\beta,\ell\in[0,\pi/2]$. The midpoint lies in $v^\perp$ and has length $\cos\ell$. Its attainable height interval meets the interval imposed by the caps exactly when $\sin\beta\sin\ell\ge s\sin t$ and $|\beta-\ell|\le\alpha-t$. If $\sin\beta\le s$, rescaling $v$ into $B_\sigma$ gives the box lower bound. If $\sin\beta>s$, rotate by $\delta=\beta-\alpha$ to reach height $s$. With $a=\min_i\sigma_i/S$, the ratio of box norms after and before rotation is at most $\cos\delta+\sqrt{a^{-2}-1}\sin\delta$ for $\delta\le\arccos a$. For larger rotations the bound $1/a$ follows from $\|v\|_{\infty,\sigma}\ge1/S$. Feasibility requires $\ell\ge t+\delta$. When $\sin t\le a$, the sine ratio $\sin(t+\delta)/\sin t$ dominates the corresponding box norm gain.

If $h_*<\sum_i|n_i|\sigma_i$, the cone constraint is tight at a maximizing box point. Its unit direction attains the distance with $\ell=t$. If the height reaches $\sum_i|n_i|\sigma_i$, use a highest box corner. Its unit height $r$ lies between $\sin t$ and $s$, so $\sin\ell=s\sin t/r$ attains the distance. Sharpness follows from a nominal axis near a box corner. The narrowest error coordinate gives first-order box norm gain $\sqrt{a^{-2}-1}$ under rotation. When $\cot t$ is smaller, a feasible difference whose direction has height just above $s$ improves on the cone formula. [Sharp weighted threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296135853) · [Equal-weight threshold and counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

### Midpoint test for a finite angular gap {#ou-fiber-antipodal-midpoint-box}

Write the cap conditions as $n\cdot p\ge A$ and $n\cdot q\le B$, with $-1\le B<A\le1$. To test whether the box distance is at most $\tau>0$, take $p-q=\tau w$ and put $h=n\cdot w$, $R=\|w\|_2^2$. Only box slices with $h\ge(A-B)/\tau$ need consideration. If $R\le4/\tau^2$, the midpoint is perpendicular to $w$ and has squared length $1-\tau^2R/4$. Its largest attainable height in direction $n$ is

$$
P=\sqrt{(1-\tau^2R/4)(1-h^2/R)}.
$$

The cap constraints impose a midpoint height interval centered at $(A+B)/2$ with half-width $(\tau h-A+B)/2$. A pair of sphere reports exists exactly when the intervals meet. At fixed $h$, the squared lengths on the box slice fill a closed interval. After capping its upper endpoint at $4/\tau^2$, $P$ is largest at the allowed squared length closest to $2h/\tau$. The maximum squared length occurs at a box-slice vertex. The minimum uses coordinates $w_i=\operatorname{sgn}(n_i)\min(\sigma_i,\mu|n_i|)$ with $\mu\ge0$ determined by the height equation. For real algebraic data, squaring the positive height threshold leaves a polynomial sign test of degree at most four on each branch. [Exact midpoint test and maximum-length counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295662701)

### Axis and body-diagonal frames {#ou-fiber-antipodal-frame-comparison}

For equal error units, exchange the candidates if needed to take $\alpha\le\pi/2$. Aligning the nominal axis with a coordinate axis gives full box distance $2\sin t\max(s,\cos\alpha/\sqrt2)$ over the entire angular range. For body-diagonal alignment define $\mu(s)=\sqrt{(1-3s^2)/2}$ for $s\le1/3$ and $\mu(s)=s/\sqrt3+\sqrt{1-s^2}/\sqrt6$ for $s\ge1/3$. When $s\le1/3$ the distance is $2\sin t\,\mu(s)$. When $s\ge1/3$ it is the smaller of $2\sin t\,\mu(s)$ and $2\cos(\alpha-t)/\sqrt3$. Log concavity along the allowed difference directions reduces this comparison to the direction of height $s$ and the nominal axis. [Full angular ranges for both frames](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296041567)

At $s=1/2$ the body-diagonal frame increases the distance divided by $2\sin t$ from $\sqrt6/4$ to $(3\sqrt2+2\sqrt3)/12$, about $4.88\%$. The angular budgets coincide. The change comes from the box defined by the coordinate error units. [Crossover between frame coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295654466)
