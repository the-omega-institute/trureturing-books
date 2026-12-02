# Choosing complementary calibration settings

The instrument reports the optimal box separation of the native Hopf probes. The first and second preparation centers have independent axial shift budgets $2v$ and $2u$, and $e$ bounds the common shift. Put $P=u+v$, $d=v-u$, $Q_+=e+2v$, and $Q_-=e+2u$. In the strict central balance branch, $\mathscr B(P,Q)$ is the optimal separation with the two minimizing center angles $Q$ and $\pi+Q-2P$ in the diagonal lab. The balanced preparations at $\pi/4$ and $3\pi/4$ yield $\mathscr B(P,Q_+)$ and $\mathscr B(P,Q_-)$, respectively. A central geodesic gap lies in $0<t_g<t_*$, and a central balance gap in $t_*<t_b\le\pi/4$. [Complementary preparation-angle inversion](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## Minimum number of scalar settings and smallest limiting gain {#ou-native-complementary-design}

`ARGUED` Two exact scalar settings from this calibrated family cannot locally identify all three budgets, even when a deterministic rule chooses the second setting from the first report. Inside an open sector of positive budgets, the first report is continuous and locally analytic after choosing its branch. If this report is constant on an open set, its level set contains a disk. Otherwise a regular level has a two-dimensional disk by the implicit function theorem. On any small circle in the disk the second chosen setting is fixed and its report is continuous. A nonconstant continuous real function on that circle takes every intermediate value on both arcs between a minimum and a maximum. Thus two distinct budget triples share both reports. The two complementary balanced records and one geodesic record attain the minimum count.

The largest limiting noise coefficient is $L_e$ in the strict-branch complementary protocol. For a balanced gap $t_b$, set $h=\sin(\pi/4-t_b)$, $B=\sqrt{(1-h)/2}$, $K=\sqrt{1-h^2}$, $r=\sqrt2$, and $\kappa=1+1/r$. Write $a=\sqrt{1+B^2+rh}-rB$, $S=1-B^2-a^2$, and $D_0=(K+2B^2-1+\kappa S)/r$. The axial derivative and the derivative in the combined budget $P$ are

$$
c_b=\frac{-H'(D_0-S)-L'D_0}{L'-H'},\qquad
p_b=-\frac{a}{r}\bigl[4B-2\kappa(B+a\,a_B)\bigr],
$$

where $L'=r(B-a)$, $H'=-r(B+a)-2a$, and $a_B=-(ra+B)/(rB+a)$. For the $P$ derivative set $u=P$ and $v=e=0$, so $Q=0$. The cap equation $b\cos P+a_+(b)\sin P=B$ gives $b_P=-a$ at zero, with the first cap and the azimuth fixed.

Put $z_g=1/(2\cos t_g)$. Since $p_b<0<c_b$, $L_e=(1-p_b/c_b)z_g+1/c_b$ exceeds the other rows. It is also the limiting coefficient when the three budgets are scored jointly by their largest absolute error. Each coordinate midpoint gives an upper bound and the $e$ coordinate supplies the lower bound.

Partition $0\le h\le996/4096$ into 996 equal cells. Exact rational interval arithmetic with outward 192-bit square-root endpoints bounds the derivatives of the displayed expressions on every cell. It gives $c_b'>0.46$, $p_b<-0.167$, and $\partial_h L_e<-0.11$. The derivative in $h$ is affine in $z_g$, so evaluate only $z_g=1/2$ and $z_g=1/(2\cos t_*)$. Obtain $y=\tan(t_*/2)$ as the positive root of $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$, and use $h_*=(1-y^2-2y)/[\sqrt2(1+y^2)]<996/4096$.

The largest gain increases strictly with each gap. Its infimum lies in $(3.34141,3.34142)$ and is approached by $t_g\downarrow0$ and $t_b\downarrow t_*$ from the balanced side. Each gain uses the small-budget limit for a fixed design. The strict geodesic and balanced conditions continue to restrict the budgets as the two gaps approach their respective endpoints.

## When does antipodal cap separation obey an exact sine law? {#frame-test-antipodal-exact-box}

Take antipodal nominal directions $n,-n$ on the unit sphere and cap radii $\alpha-t,\pi-\alpha-t$, where $0<t\le\min(\alpha,\pi-\alpha)$. The angular gap is $2t$. Write $s=\sin\alpha$. In a fixed three-coordinate frame let $\sigma_i>0$ be the coordinate error units, giving the norm $\|x\|_{\infty,\sigma}=\max_i|x_i|/\sigma_i$. Define $B_\sigma=\prod_i[-\sigma_i,\sigma_i]$ and $S=\|\sigma\|_2$, and put

$$
h_*=\max\{n\cdot w:w\in B_\sigma,\ 0\le n\cdot w\le s\|w\|_2\}.
$$

### Sharp uniform threshold {#frame-test-antipodal-sine-sharp}

When $\sin t\le\min_i\sigma_i/S$, the full box distance is exactly $D=2s\sin t/h_*$. The threshold includes equality. Above it some admissible radius allocation and nominal direction violate the formula. For equal coordinate error units the threshold is $1/\sqrt3$.

Exchange the candidates if needed so that $\alpha\le\pi/2$. Write the two unit reports' difference as $2\sin\ell\,v$, with a unit direction $v$ of height $n\cdot v=\sin\beta>0$ and $\beta,\ell\in[0,\pi/2]$. The midpoint lies in $v^\perp$ and has length $\cos\ell$. Its attainable height interval meets the interval imposed by the caps exactly when $\sin\beta\sin\ell\ge s\sin t$ and $|\beta-\ell|\le\alpha-t$. If $\sin\beta\le s$, rescaling $v$ into $B_\sigma$ gives the box lower bound. If $\sin\beta>s$, rotate by $\delta=\beta-\alpha$ to reach height $s$. With $a=\min_i\sigma_i/S$, the ratio of box norms after and before rotation is at most $\cos\delta+\sqrt{a^{-2}-1}\sin\delta$ for $\delta\le\arccos a$. For larger rotations the bound $1/a$ follows from $\|v\|_{\infty,\sigma}\ge1/S$. Feasibility requires $\ell\ge t+\delta$. When $\sin t\le a$, the sine ratio $\sin(t+\delta)/\sin t$ dominates the corresponding box norm gain.

If $h_*<\sum_i|n_i|\sigma_i$, the cone constraint is tight at a maximizing box point. Its unit direction attains the distance with $\ell=t$. If the height reaches $\sum_i|n_i|\sigma_i$, use a highest box corner. Its unit height $r$ lies between $\sin t$ and $s$, so $\sin\ell=s\sin t/r$ attains the distance. Sharpness follows from a nominal axis near a box corner. The narrowest error coordinate gives first-order box norm gain $\sqrt{a^{-2}-1}$ under rotation. When $\cot t$ is smaller, a feasible difference whose direction has height just above $s$ improves on the cone formula. [Sharp weighted threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296135853) · [Equal-weight threshold and counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

### Midpoint test for a finite angular gap {#frame-test-antipodal-midpoint-box}

Write the cap conditions as $n\cdot p\ge A$ and $n\cdot q\le B$, with $-1\le B<A\le1$. To test whether the box distance is at most $\tau>0$, take $p-q=\tau w$ and put $h=n\cdot w$, $R=\|w\|_2^2$. Only box slices with $h\ge(A-B)/\tau$ need consideration. If $R\le4/\tau^2$, the midpoint is perpendicular to $w$ and has squared length $1-\tau^2R/4$. Its largest attainable height in direction $n$ is

$$
P=\sqrt{(1-\tau^2R/4)(1-h^2/R)}.
$$

The cap constraints impose a midpoint height interval centered at $(A+B)/2$ with half-width $(\tau h-A+B)/2$. A pair of sphere reports exists exactly when the intervals meet. At fixed $h$, the squared lengths on the box slice fill a closed interval. After capping its upper endpoint at $4/\tau^2$, $P$ is largest at the allowed squared length closest to $2h/\tau$. The maximum squared length occurs at a box-slice vertex. The minimum uses coordinates $w_i=\operatorname{sgn}(n_i)\min(\sigma_i,\mu|n_i|)$ with $\mu\ge0$ determined by the height equation. For real algebraic data, squaring the positive height threshold leaves a polynomial sign test of degree at most four on each branch. [Exact midpoint test and maximum-length counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295662701)

### Axis and body-diagonal frames {#frame-test-antipodal-frame-comparison}

For equal error units, exchange the candidates if needed to take $\alpha\le\pi/2$. Aligning the nominal axis with a coordinate axis gives full box distance $2\sin t\max(s,\cos\alpha/\sqrt2)$ over the entire angular range. For body-diagonal alignment define $\mu(s)=\sqrt{(1-3s^2)/2}$ for $s\le1/3$ and $\mu(s)=s/\sqrt3+\sqrt{1-s^2}/\sqrt6$ for $s\ge1/3$. When $s\le1/3$ the distance is $2\sin t\,\mu(s)$. When $s\ge1/3$ it is the smaller of $2\sin t\,\mu(s)$ and $2\cos(\alpha-t)/\sqrt3$. Log concavity along the allowed difference directions reduces this comparison to the direction of height $s$ and the nominal axis. [Full angular ranges for both frames](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296041567)

At $s=1/2$ the body-diagonal frame increases the distance divided by $2\sin t$ from $\sqrt6/4$ to $(3\sqrt2+2\sqrt3)/12$, about $4.88\%$. The angular budgets coincide. The change comes from the box defined by the coordinate error units. [Crossover between frame coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295654466)

## A detector with common gain and bias {#ou-native-complementary-affine-detector}

`ARGUED` Allow every separation report to have the same unknown multiplicative gain $a>0$. Use two strict geodesic gaps $0<t_1<t_2<t_*$ and the complementary balance pair at $t_b$. With $W=\max(Q_+,Q_-)-P$, the measured values are $g_j=2a\sin(t_j-P)\cos W$ for $j=1,2$, and $b_\pm=a\mathscr B(P,Q_\pm)$. The ratio $g_1/g_2=\sin(t_1-P)/\sin(t_2-P)$ strictly decreases with $P$. Its derivative is $-\sin(t_2-t_1)/\sin^2(t_2-P)$.

With $P$ known, the smaller balanced report uses $M=\max(Q_+,Q_-)$ since $\mathscr B$ decreases in its second coordinate. The ratio $g_2/\min(b_+,b_-)$ is $2\sin(t_2-P)\cos(M-P)/\mathscr B(P,M)$. Its $M$ derivative at zero budgets is $2\sin t_2\,c_b/\mathscr B(0,0)^2>0$, so it determines $M$ for small budgets. Divide $g_2$ by $2\sin(t_2-P)\cos(M-P)$ to recover $a$. Then invert each labeled balance report divided by $a$ to recover $Q_+,Q_-$. The same decoder applies at $u=v$. For fixed gaps and gains in a compact positive interval, the denominators and monotonicity derivatives are bounded away from zero, giving a locally Lipschitz inverse.

An additional common additive bias is read by a fifth setting at $t=0$. The nominal balls have a common axial point. Choosing zero independent shifts and then applying any permitted common shift gives a feasible coincident pair. The clean separation is zero, so this setting reads the bias. Subtract that report from the four nonzero-gap reports and apply the gain decoder. A componentwise error of at most $\xi$ in the raw reports gives at most $2\xi$ in each corrected report. The null error cancels from the difference of the two balanced reports.

The same noisy zero-gap reading enters all four corrected reports. Its effect is included in the sharp local error coefficients by taking the absolute row sums in the raw coordinates. At the nominal gain $a_0$, write $B_0=\mathscr B(0,0)$, $s_j=\sin t_j$, $c_j=\cos t_j$, and $\Delta=\sin(t_2-t_1)$. For raw increments $z_0,z_1,z_2,z_+,z_-$ write $\widehat z_i=z_i-z_0$. The inverse linearization is

$$
\begin{aligned}
\Delta b&=z_0,\\
\Delta P&=\frac{s_1\widehat z_2-s_2\widehat z_1}{2a_0\Delta},&
\Delta a&=\frac{c_1\widehat z_2-c_2\widehat z_1}{2\Delta},\\
\Delta d&=\frac{z_--z_+}{2a_0c_b},\\
\Delta e&=(p_b/c_b-1)\Delta P+
\frac{B_0}{a_0c_b}\Delta a-\frac{\widehat z_++\widehat z_-}{2a_0c_b},\\
\Delta u&=(\Delta P-\Delta d)/2,&\Delta v&=(\Delta P+\Delta d)/2.
\end{aligned}
$$

In particular the raw error coefficients for $P,a,d$ are $s_2/(a_0\Delta)$, $c_1/\Delta$, and $1/(a_0c_b)$. If $R_1,R_2$ are the coefficients of $z_1,z_2$ in the $e$ row, its coefficient is $|R_1|+|R_2|+1/(a_0c_b)+|1/(a_0c_b)-R_1-R_2|$. The last term is the contribution of $z_0$. The forward and inverse remainders have relative Lipschitz size $O(\rho)$ in a parameter neighborhood of radius $\rho$. The compatible-range midpoint and opposite raw coordinate perturbations in the interior therefore give the matching minimax limit. This uses the same double-limit convention as the calibrated three-record comparison.
