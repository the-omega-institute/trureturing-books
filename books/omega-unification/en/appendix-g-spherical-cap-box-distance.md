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

`MODEL` By [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the nontrivial zeros have real part $1/2$. Fix one positive zero ordinate $x$ and let another positive zero ordinate $y$ go to infinity. For each pair choose the preparation scale $\lambda/2=\sqrt{xy}$. The nominal Hopf angle is $\pi-4\arctan\sqrt{x/y}$. For fixed $\rho>0$, take $\nu=4\arctan\sqrt{x/y}/\rho$ and apply the two cap budgets above to obtain the joint limit. [Calibration from zero ordinate to Hopf angle](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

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

## How much separation survives projecting an endpoint cap? {#ou-fiber-cap-projection-distances}

Let the nominal endpoint Hopf directions lie in a plane, with the clean reports filling a cap of radius $\delta$ about each nominal direction. Suppose the nominal directions occupy an arc of width $L<\pi$, and the specified pairs have minimum half-angle $g>\delta$. The full directions have minimum Euclidean separation $2\sin(g-\delta)$. A planar axis perpendicular to the midpoint direction of the arc retains at least a fraction $\cos(L/2-g)$ of this separation. The midpoint of a chord with half-angle $\gamma$ is within $L/2-\gamma$ of the arc midpoint, and the shortened chord has length at least $2\sin(g-\delta)$. Sliding chords of equal half-angle along the arc gives the sharpness construction with minimum direction-covering radius $L/2-g$. [Sharp fraction of the full-direction separation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294536510)

At a fixed scale with nominal arc width at most $\pi/2$, divide the best scalar separation by the full-direction separation. This ratio is nondecreasing in $\delta$. The relative shortened length of pair $i$ is $\sin(\gamma_i-\delta)/\sin(g-\delta)$. It stays one for the shortest chords and increases for every other chord. The extreme directions among the shortest chords enclose an angle $w$ and fix a plateau at $\cos(w/2)$. The optimal ratio remains at that value once all other normalized projections along the bisector reach it. For the ten-zero catalogue at its full half-angle optimum $\lambda\approx103.9218409663$, the ratio is about $0.9976296363908173$ throughout the positive-separation regime. [Plateau threshold and ten-zero replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294672688)

### Two planar coordinates of one endpoint {#ou-fiber-cap-planar-coordinate-distance}

Take two nominal directions with half-angle $\gamma>\delta$ and unit chord direction $u$. Reading the two planar coordinates of the same endpoint projects each cap to the intersection of a unit disk and a supporting half-plane. The scalar support along $u$ bounds the distance from below, and the nearest cap points on the nominal short arc attain it. The planar Euclidean separation therefore equals the full-direction separation $D_0=2\sin(\gamma-\delta)$. For maximum absolute error on two fixed orthogonal coordinates, let $\beta\in[0,\pi/4]$ be the angle from $u$ to the nearest coordinate axis and put $t_0=\pi/2-\gamma$. The exact box distance is

$$
D_\infty=
\begin{cases}
D_0\cos\beta,&\beta\le t_0,\\
2\sin\gamma\cos(\beta+\delta),&\beta>t_0,\ \beta+\delta\le\pi/4,\\
\dfrac{D_0\sin\gamma}{\cos(\beta-t_0)+\sin(\beta-t_0)},&\beta>t_0,\ \beta+\delta>\pi/4 .
\end{cases}
$$

The first two branches use a coordinate direction in the dual support calculation, and the third uses a cap-center direction. A closed per-entry error radius guarantees separation exactly when $\epsilon<D_\infty/2$. For $\gamma\le\pi/4$, the first branch applies to every planar orthogonal frame. [Euclidean separation and the three box-distance branches](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294673170)

When every qualifying pair meets this half-angle bound, reduce its chord direction $\alpha_i$ to a direction circle of circumference $\pi/2$. A target box separation gives a closed arc of admissible frame directions according to that pair's full separation. A common frame attains the target exactly when all such arcs share a point. If the full separations all equal $D$ and the largest gap between consecutive directions is $G$, the optimal box distance is $D\cos((\pi/2-G)/2)$. [Covering the probe-frame directions](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294721255)

### Unequal cap radii and three-coordinate box error {#ou-fiber-cap-asymmetric-and-full-box}

Let the cap radii be $\delta_1,\delta_2$ and their nominal center angle $a>\delta_1+\delta_2$. The plane preserves the full Euclidean separation exactly when $a+|\delta_1-\delta_2|\le\pi$. Beyond that limit, the ratio of planar to full separation is $\sin((a+|\delta_1-\delta_2|)/2)$. The larger cap can have a closest planar point in the interior of its projected chord. For planar box distance, the support formula takes the maximum of the two coordinate separations and two normalized separations along the nominal directions. [Euclidean separation with unequal radii](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294779301) · [Box distance with unequal radii](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294820110)

For $0<a<\pi$, when does the positive planar box distance $D$ equal the full three-coordinate box distance? Take a planar dual direction $v$ with $\|v\|_1=1$ attaining $D$. Every closest planar pair $p,q$ attains both support values, since $D\le v\cdot(q-p)\le\|q-p\|_\infty=D$. Each support face is a point on the unit circle or a chord. A chord requires $v$ to be parallel to the associated nominal center, so there is at most one chord. If both faces are points on the unit circle, they already lie on the sphere. If one face is a chord $F$ and the other a point $q$ on the unit circle, the chord member of a closest planar pair lies on the segment $F\cap\{p:\|p-q\|_\infty\le D\}$. Lifting such a $p$ to the sphere gives an absolute normal-coordinate difference of $\sqrt{1-\|p\|_2^2}$. The two distances are equal exactly when at least one endpoint of that segment satisfies $\|p\|_2^2\ge1-D^2$, since squared norm can attain its maximum at an endpoint. [Equality of planar and full box distances](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294996851)

With equal radii and $\pi/2-\gamma<\beta<\pi/4$, set $\nu=\gamma-\delta$, $A=\cos\beta\cot\gamma$, and $B=\sin\beta$. As $\nu$ goes to zero, the minimum box distance of all three endpoint coordinates is

$$
2\nu\cos\beta-\frac{(B^2-A^2)\cos^2\beta}{A}\nu^2+O(\nu^3).
$$

The third coordinate keeps the difference in the normal components of the two nearest reports on the scale of the box distance. The two planar coordinates can therefore have a strictly smaller first-order box separation even when they preserve the exact Euclidean separation. [First-order comparison for three coordinates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294820656) · [Second-order correction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294853333)

For any two caps, to test whether the three-dimensional box distance is at most $b$, seek a report difference $d$ in $[-b,b]^3$. The midpoint $m$ of two unit reports satisfies $m\cdot d=0$ and $\|m\|^2=1-\|d\|^2/4$. For $0<\|d\|<2$, the cap conditions give admissible arcs on this midpoint circle. An intersection yields the reports $m\mp d/2$. The zero and antipodal differences can be checked directly in the midpoint conditions. The test can be evaluated exactly with real algebraic data. [Midpoint test for the full box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294937882)

## Choosing a frame and probe for one spherical report {#ou-fiber-antipodal-optimal-observation}

### Optimal three-coordinate frame for antipodal reports {#ou-fiber-antipodal-optimal-frame}

Take two caps with antipodal nominal directions $n,-n$ and radii $\alpha-t,\pi-\alpha-t$. Put $s=\sin\alpha$. With equal error units and $\sin t\le1/\sqrt3$, the box distance in a fixed frame divided by $2\sin t$ is $s/h_*(n,s)$. Here $h_*$ is the largest height among cube points satisfying $0\le n\cdot w\le s\|w\|_2$. [Exact fixed-frame distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

Fix a height $0\le h\le1$. If $M_n(h)$ is the largest squared length on the cube slice, then $R_n(h)=\sqrt{M_n(h)-2}$ is the largest absolute value of the free coordinate at a slice vertex. Minimizing over frames gives

$$
R_{\min}(h)=\min\{h,\ |\sqrt2h-1|,\ R_{\rm body}(h)\},
\qquad
R_{\rm body}(h)=
\begin{cases}
\sqrt3h,&h\le1/\sqrt3,\\
2-\sqrt3h,&h\ge1/\sqrt3.
\end{cases}
$$

The candidates are realized by a coordinate axis, a face diagonal, and a body diagonal. For the global lower bound, order the signed coordinates of $n$ as $a\ge b\ge c\ge0$. If a cube corner lies in the slice, $R_n(h)=1$. Otherwise count the corners above the slice. If there is one, the crossing edge parallel to the third coordinate gives $R_n(h)\ge2-\sqrt3h$. If there are two, the crossing edges give $(1-R_n(h))/\sqrt2\le h\le(1+R_n(h))/\sqrt2$. If there are three or four, a crossing edge parallel to the first coordinate gives $R_n(h)\ge h$. [Crossing edges and degenerate slices](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296531560)

Put $F(h)=h/\sqrt{2+R_{\min}(h)^2}$. The ratio of height to longest length is strictly increasing in each of the three frames, so $F$ is strictly increasing. Take $h_s$ to solve $F(h_s)=s$, or take $h_s=1$ if $s>F(1)$. Every frame has a cone-admissible box point at height $h_s$, and a symmetric frame has maximum height exactly $h_s$. The best box distance is therefore $2s\sin t/h_s$. As $s$ increases, optimal choices are a coordinate axis, a face diagonal, a body diagonal, and a coordinate axis again. The switches occur at $F(\sqrt2-1)$, $F(3/(\sqrt3+\sqrt2))$, and $F(1)$. Both adjacent frames attain the optimum at a switch. In the face-diagonal frame, comparing two feasible chord directions gives a formula over the full angular range. [Face-diagonal formula for all gaps](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296481758)

### Optimal probe tilt for the equal-clock Taiji paths {#ou-fiber-taiji-optimal-probe-tilt}

`MODEL` In Quantum Geometry §38.18, the inner S-divider and outer semicircle have equal length and equal clock readings at the same speed. By [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the Cayley factors have unit modulus. Take the section's Hopf connection. The two endpoint spinors differ by right multiplication by $-i$. Applying $\bar g_1$ then $\bar g_2$ on the right realizes this action because $g_2g_1=i$. The $i$ reading is identical and the $j$ readings are antipodal. Put $n=H_j(q)$ and $l=H_i(q)$. Tilting the same probe from $j$ toward $i$ by $\lambda\nu/2$ gives nominal directions $\pm n\cos(\lambda\nu/2)+l\sin(\lambda\nu/2)$. Keep the preparation radii fixed at $\alpha-\nu/2,\pi-\alpha-\nu/2$, with $0\le\lambda<1$. [Paths and the two-gate implementation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7264712398)

Let $C=\{p_0\in S^2:n\cdot p_0=\cos\alpha\}$ be the limiting contact circle and put $H(p_0)=\max\{n\cdot w:p_0\cdot w=0,\|w\|_\infty\le1\}$. The full box distance has linear coefficient

$$
\lim_{\nu\downarrow0}\frac{D_3(\nu,\lambda)}{\nu}
=\min_{p_0\in C}\frac{s-\lambda l\cdot p_0}{H(p_0)}.
$$

The cap constraints give this first-order height gap along $n$, and unit length forces the difference of nearby reports into the tangent plane. Opposite shifts of order $\nu$ along an optimal tangent direction followed by normalization attain the coefficient in the limit of vanishing cap slack. If only the two coordinates in the plane of $n,l$ are read, the coefficient is $(1-\lambda)s/\|n\|_1$. To approach it, shift a point in the interior of the projected contact chord along the coordinate signs of $n$, then let the starting point approach the chord endpoint. [Bounds at fixed angular budgets](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296639991)

For a solvable frame take $n=(a,b,0)$ and $l=(b,-a,0)$ with $a>b>0$ and $a^2+b^2=1$. If $0<\alpha<\pi/2$ and $\tan\alpha\le\min(b/a,(a-b)/\sqrt{1+(a+b)^2})$, the unique optimum of the full coefficient occurs at $\lambda_*=sb/(a\cos\alpha)$. Write $p_0=n\cos\alpha+s(xl+y e_3)$ with $x^2+y^2=1$. Eliminating the first tangent coordinate leaves the other two free in the unit box. Let $A=a\cos\alpha$, $B=sb$ and $u=|x|$. Minimizing over the sign of $x$ gives numerator $A-|B-A\lambda|u-B\lambda u^2$ and denominator $u+a\sqrt{1-u^2}$. Every minimizing $u$ is positive. The numerator increases strictly with $\lambda$ up to $B/A$ at each such $u$, then decreases strictly. The minimized coefficient follows the same monotonicity.

For $a=4/5,b=3/5,s=4/(5\sqrt{177})$, the optimum is $\lambda_*=3/\sqrt{4409}\approx0.04518$. Starting from zero tilt, the full three-coordinate coefficient increases and the planar coefficient decreases. The two comparisons use the same angular budgets. [Unique optimum and explicit example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296701999)

Under a common native word the measured probe is $\bar B jB$, where $B$ is the right Hurwitz factor. It ranges over signed coordinate axes, and the left adjoint preserves the equal-error box. The readings therefore coincide or are antipodal. If the calibration also makes $q$ a Hurwitz unit, the best native frame is axial. At $s=1/2$ its normalized coefficient is $\sqrt6/4$. A separately selected face-diagonal frame attains the global optimum $1/\sqrt2$. An intermediate tilt uses a separately calibrated probe direction. [Probe orbit under a common native word](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296867001)
