# Recovering Clock Rates from Arrival Proper Time

These inversions use the static lapse model on the minimal arc body.

## At which constant speed do clocks on mirror routes agree when they reunite? {#ou-lapse-single-speed-reunion}

`ARGUED` Set two carried clocks to zero at the same departure event. On the following smooth mirror routes both geometric clocks agree at every arclength, yet the carried clocks record equal arrival proper times at exactly one common constant speed. In the regular meridian–azimuth section of the minimal arc body, put $\lambda=\sqrt2\,u$, where $u$ is signed meridian arclength from the waist. The section has radius $f=\cos\lambda/\sqrt2-1/2$ and induced metric $g_B=\tfrac12\,d\lambda^2+f^2d\varphi^2$. Fix $0<b\le\pi/12$ and guide the clocks from $A=(-b,0)$ to $B=(b,0)$ along

$$
\varphi_\pm(\lambda)=\pm b(1-\lambda^2/b^2),\qquad -b\le\lambda\le b.
$$

Both routes have $ds=\rho\,d\lambda$ with $\rho=\sqrt{1/2+4f^2\lambda^2/b^2}$. Thus at matched arclength $s$ they share the latitude $\lambda$ and causal coordinate $U=1/2+\sin\lambda/\sqrt2$. The unit normal $N=(\sin\lambda,\cos\lambda\cos\varphi,\cos\lambda\sin\varphi)$ gives the fixed-start overlap

$$
q=N_A\cdot N=-\sin b\sin\lambda+\cos b\cos\lambda\cos\varphi
\ge\cos^3 b-\sin^2 b>0.
$$

Since $q$ is even in $\varphi$, the fixed-start normal potential $\Phi_A=-\log q$ also agrees pointwise. From $A$ to every $s$, the two routes therefore give identical readings for each of $\int dU$ and $\int d\Phi_A$. [Fixed-start normal potential and carried clocks](appendix-a-arc-body-transport.md#ou-clairaut-static-lapse-proper-time)

Use the spatial coordinate $W_y=f\sin\varphi$ to prescribe one static lapse $n=1/h$ near both routes, with $h=1+(U-1/2)(1/2+W_y)$. Along the routes $|W_y|\le f\le f(0)<1/4$, so $|h-1|<R_b=3\sin b/(4\sqrt2)<3/16$. By continuity $h>0$ on a neighborhood. In the metric $g=-c^2n^2dt^2+g_B$, a common constant speed $v=ds/dt>0$ brings both clocks to $B$ at coordinate time $L/v$, where $L$ is their common length. Put $x=(v/c)^2$. Timelikeness requires $xh^2<1$ along both routes, and $v\,d\tau/ds=f_x(h)=\sqrt{1-xh^2}/h$.

For $0<\lambda<b$ write $Y=f\sin\varphi_+$ and $r_\pm=(\sin\lambda/\sqrt2)(1/2\pm Y)$. Since $0<Y<1/4$, we have $0<r_-<r_+<R_b$. Both $Y$ and $\rho$ are even in latitude, so the restrictions $h_\pm$ satisfy $h_\pm(\lambda)=1+r_\pm$ and $h_\pm(-\lambda)=1-r_\pm$. Pairing the two latitudes gives the arrival difference

$$
\begin{aligned}
S_x(r)&=f_x(1+r)+f_x(1-r),\\
D(x)&=v(\tau_+(B)-\tau_-(B))
=\int_0^b [S_x(r_+)-S_x(r_-)]\,\rho\,d\lambda .
\end{aligned}
$$

We have $\partial_x f_x=-Q_x/2$ with $Q_x(h)=h/\sqrt{1-xh^2}$. For $x>0$, strict convexity follows from $Q_x''(h)=3xh/(1-xh^2)^{5/2}>0$, so $Q_x(1+r)+Q_x(1-r)$ strictly increases with $r>0$. Differentiating the smooth integrand on the compact routes gives $D'(x)<0$ throughout the common timelike interval.

Since $f_x'(h)=-1/[h^2\sqrt{1-xh^2}]$, comparing the squares of the two positive denominators shows that for $r>0$, $\partial_r S_x$ has the sign of $T(r)-x$, where

$$
T(r)=\frac{(1+r)^4-(1-r)^4}{(1+r)^6-(1-r)^6}
=\frac{2(1+r^2)}{3+10r^2+3r^4}.
$$

$T$ decreases strictly from $2/3$ since $1/T=\tfrac32(1+r^2)+2r^2/(1+r^2)$ increases strictly. On every $[r_-,r_+]$ with $0<\lambda<b$, $S_x$ thus increases strictly at $x=T(R_b)$ and decreases strictly at $x=2/3$. Hence $D(T(R_b))>0>D(2/3)$. Both test values are timelike since $(2/3)(1+3/16)^2<1$. Continuity and strict monotonicity give exactly one $x_*\in(T(R_b),2/3)$ at which the reunion proper times agree. As $b\to0$, $R_b\to0$ gives $v_*/c=\sqrt{x_*}\to\sqrt{2/3}$.

At every common timelike speed, $h_+<h_-$ for $-b<\lambda<0$ and $h_+>h_-$ for $0<\lambda<b$. Since $f_x'<0$, the accumulated reading difference increases strictly up to the waist and decreases strictly thereafter. At $v_*$ it starts at zero and returns to zero at $B$, so the plus clock leads at every $0<s<L$, with its largest lead at the waist. This calculation assumes the prescribed static lapse and guided motion. A physical realization would require dynamics for the lapse source and the guiding forces.

The equal-time speed and the waist lead have different size dependences. Let $t=|\lambda|/b$, $f_0=1/\sqrt{2}-1/2$ and
$$
I_j=\int_0^1t^j(1-t^2)\sqrt{\tfrac12+4f_0^2t^2}\,dt.
$$
Uniformly for $0\le t\le1$, $r_+^2-r_-^2=f_0b^3t^2(1-t^2)+O(b^5)$, and $r_+^2+r_-^2=b^2t^2/4+O(b^4)$. The even Taylor expansion of $S_x$ has quadratic coefficient $\partial_h^2 f_x(1)=(2-3x)/(1-x)^{3/2}$ and quartic coefficient $\partial_h^4 f_x(1)/12$. At $x=2/3$ the first coefficient has derivative $-9\sqrt3$ in $x$, and the second is $-7\sqrt3$. The root bracket gives $x_*-2/3=O(b^2)$. Substituting in $D(x_*)=0$ gives
$$
x_*=\frac23-\frac{7 I_4}{36 I_2}b^2+O(b^4).
$$
On the first half, $h_--h_+=\sqrt2 f_0b^2t(1-t^2)+O(b^4)$. At $x_*$, the derivative $\partial_h f_x(1)=-\sqrt3+O(b^2)$ and the second derivative at $1$ is $O(b^2)$. Thus integrating the first-half rate difference and dividing by $v_*$ gives the waist lead $(3f_0/c)I_1 b^3+O(b^5/c)$. The arrival difference is exactly zero at that speed.

## Which speed changes distinguish clock rates at the same arrival time? {#ou-lapse-common-schedule-rigidity}

`ARGUED` Match two equal-length routes with common endpoints by arclength $s\in[0,L]$. They can pass through the same clock rates in reverse order, so their total proper times can agree at every common constant speed. Now fix the arrival time and let both clocks follow the same speed schedule at the same arclength. If the local rates differ anywhere, a constant baseline and two small, opposite speed changes there suffice to detect the difference while keeping the arrival time fixed.

In the prescribed static metric, write $N_1(s),N_2(s)\in[m,M]$ for the continuous lapse profiles on the two routes, with $m>0$. Set $p=dt/ds$ and choose a constant baseline $p_0>1/(cm)$. For a shared schedule $p(s)$, the coordinate arrival time and the two proper times are
$$
T(p)=\int_0^L p(s)\,ds,\qquad
\tau_i(p)=\int_0^L F(N_i(s),p(s))\,ds,\qquad
F(N,p)=\sqrt{N^2p^2-c^{-2}}.
$$
Identical profiles give equal proper times for every shared schedule. If the profiles differ, exchange the labels if necessary and take an open arclength interval $I$ where $N_1>N_2$. The interval can avoid the corners of the two piecewise smooth routes. Take a nonzero smooth function $\eta$ supported inside $I$ with integral zero, for example the difference of two bumps of equal area. Scaling $\eta$ down keeps the three schedules $p_0,p_0+\eta,p_0-\eta$ timelike and within any given positive longitudinal acceleration cap (the absolute coordinate speed derivative is $|p'|/p^3$) and within an open slowness band containing $p_0$. All three give $T=Lp_0$.

At fixed $p$, the second slowness derivative of the proper-time density increases strictly with $N$. Direct differentiation gives
$$
F_{pp}(N,p)=-\frac{c^{-2}N^2}{(N^2p^2-c^{-2})^{3/2}},
\qquad
\frac{\partial F_{pp}}{\partial N}
=\frac{c^{-2}N(N^2p^2+2c^{-2})}{(N^2p^2-c^{-2})^{5/2}}>0.
$$
Thus $p\mapsto F(N_1(s),p)-F(N_2(s),p)$ is strictly convex on $I$. Write $D(p)=\tau_1(p)-\tau_2(p)$. Add the two perturbed readings, subtract twice the baseline, and integrate along arclength to get
$$
D(p_0+\eta)+D(p_0-\eta)-2D(p_0)>0.
$$
The contributions outside $I$ cancel, and those inside are strictly positive wherever $\eta\ne0$. If the constant baseline already gives $D(p_0)=0$, at least one of the two speed changes therefore reveals a difference. The two profiles being compared determine the choice of $I$. The fixed-budget problem below addresses how to locate differences in an unknown profile.

Equality of proper time under every such small shared speed change at the same arrival time holds exactly when the lapses agree pointwise in arclength. Under every schedule, $\int dU$ gives $U(B)-U(A)$ on both routes. When both routes stay in the positive-overlap domain of the starting normal, $\int d\Phi_A$ likewise gives $\Phi_A(B)-\Phi_A(A)$ on both routes. [Fixed-start normal potential and carried clocks](appendix-a-arc-body-transport.md#ou-clairaut-static-lapse-proper-time)

## How large a gap can four common schedules produce at the same arrival time? {#ou-lapse-four-schedule-gap}

`ARGUED` Three common schedules suffice to distinguish a given pair of distinct clock-rate profiles at the same coordinate arrival time. To bound the gap in proper time, introduce a short delay where the profiles differ most. Repeat that delay at a second slowness, making up the time on the same stretch in both runs. Comparing the two responses cancels the contribution from that stretch for any lapse there.

Let $N_1,N_2$ be the lapse profiles along two routes of common length $L$, with arclength $s\in[0,L]$ and $0<m\le N_i\le M$. Fix $m<M$, a compact slowness interval $[p_-,p_+]$ with $mp_->1/c$, and $p_0=T/L\in(p_-,p_+)$. A common schedule prescribes the same Lipschitz slowness $p=dt/ds$ on both routes. Require $p_-\le p\le p_+$, $\int_0^L p\,ds=T$ and $|p'|\le A p^3$ almost everywhere, with fixed $A>0$. The arrival reading and the profile gap are

$$
\tau_N(p)=\int_0^L F(N(s),p(s))\,ds,\qquad
F(n,p)=\sqrt{n^2p^2-c^{-2}},\qquad
\Delta=\|N_1-N_2\|_\infty .
$$

Take $\Delta>0$. Interchange the profiles and reflect $s\mapsto L-s$ as needed so that $g=N_1-N_2$ takes the value $\Delta$ at some $x\in[0,L/2]$. A schedule constructed in the reflected coordinate pulls back by the same reflection. Within the first half of the route, at least one direction from $x$ has length $L/4$ available. If $\operatorname{Lip}(N_i)\le K$ for fixed $K>0$, take $I$ from $x$ in that direction for a distance $r=\min\{L/8,\Delta/(4K)\}$. Then $g\ge\Delta-2Kr\ge\Delta/2$ on $I$.

If instead $\operatorname{Lip}(N_i')\le S$ for fixed $S>0$, put $H=2S$ and $R=\min\{L/4,\sqrt{\Delta/H}\}$. Measure $t$ from $x$ in the chosen direction and write $f(t)$ for $g$ there. The chord $\ell$ joining $f(0)=\Delta$ to $f(R)\ge-\Delta$ satisfies $\ell(t)\ge\Delta-2\Delta t/R$. Since $f(t)\pm Ht^2/2$ are respectively convex and concave, $|f(t)-\ell(t)|\le Ht(R-t)/2$. For $0\le t\le R/8$ the two losses are at most $\Delta/4$ and $\Delta/16$. Thus the initial segment $I$ of length $r=R/8$ has $g\ge\Delta/2$, even when the maximum occurs at a route endpoint.

Take $b$ piecewise linear, with vertices $(s/L,b(s))$ given by

$$
(0,1),\quad (1/2,1),\quad (5/8,0),\quad (3/4,0),\quad (1,-9/2).
$$

Its positive and negative areas both have magnitude $9L/16$, and $\operatorname{Lip}(b)=18/L$. Choose a compensation interval $J$ of length $r$ in $[5L/8,3L/4]$. For $E=I,J$, let $u_E$ be the tent that vanishes off $E$, rises with slope $1$ to height $r/2$ and falls with slope $-1$. Each tent has area $r^2/4$. Set

$$
d=\kappa(u_I-u_J),\qquad
p_{ij}=p_0+i h b+j d,\qquad i,j\in\{0,1\}.
$$

Both perturbations have zero integral, so all four runs have coordinate duration $T$. With $\rho=\min\{p_0-p_-,p_+-p_0\}$, fix $h,\kappa>0$ small enough that

$$
\frac{9h}{2}+\frac{\kappa L}{16}\le\rho,\qquad
\frac{18h}{L}+\kappa\le A p_-^3 .
$$

Since $r\le L/8$ and the tents have disjoint supports, these inequalities give the slowness and acceleration bounds for every placement.

Write $D_{ij}=\tau_{N_1}(p_{ij})-\tau_{N_2}(p_{ij})$ and $Q=D_{11}-D_{10}-D_{01}+D_{00}$. Outside $I\cup J$ the integrand of $Q$ vanishes because $d=0$. On $J$ it vanishes because $b=0$, so each profile contributes the same response to $d$ at both baselines. On $I$ the two slowness increments are $h$ and $\kappa u_I(s)$. On the compact rectangle $[m,M]\times[p_-,p_+]$ the derivative

$$
F_{npp}(n,p)=
\frac{c^{-2}n(n^2p^2+2c^{-2})}{(n^2p^2-c^{-2})^{5/2}}
$$

has a strictly positive minimum $\mu$. Integrating this derivative over the lapse interval and both slowness increments gives

$$
\begin{aligned}
Q&=\int_I\int_0^h\int_0^{\kappa u_I(s)}\int_{N_2(s)}^{N_1(s)}
 F_{npp}(n,p_0+y+z)\,dn\,dz\,dy\,ds\\
 &\ge \mu h\kappa\,\frac{\Delta}{2}\int_I u_I(s)\,ds
 =\frac{\mu h\kappa\Delta r^2}{8},\\
\max_{i,j}|D_{ij}|&\ge \frac{Q}{4}\ge\frac{\mu h\kappa\Delta r^2}{32}.
\end{aligned}
$$

For small $\Delta$ this guarantees a gap of at least a fixed multiple of $\Delta^3$ under the Lipschitz bound, or $\Delta^2$ under the Lipschitz derivative bound. The placement of $I$ uses the given pair. The parameters $h,\kappa$ depend only on the fixed control bounds and $L$.

To see why both powers are sharp, fix $n_*\in(m,M)$ and a smooth bump $\beta$ supported in $(0,1)$ with $0\le\beta\le1$ and $\max\beta=1$. Put $z(s)=\delta\beta((s-a)/w)$ with $[a,a+2w]\subset(0,L)$. For small $\delta>0$ the profiles $N_1(s)=n_*+z(s)$ and $N_2(s)=n_*+z(s-w)$ lie in $[m,M]$. Moving the bump by one width preserves the arclength distribution and puts its peak on the other profile's constant part, so $\Delta=\delta$. Write $G(z,p)=F(n_*+z,p)-F(n_*,p)$. The common background cancels. Translating the second bump integral back by $w$ gives

$$
\tau_{N_1}(p)-\tau_{N_2}(p)
=\int_a^{a+w}\bigl[G(z(s),p(s))-G(z(s),p(s+w))\bigr]\,ds .
$$

For $0\le z\le\delta$, integration in $n$ gives $|G_p(z,p)|\le\delta\max|F_{np}|$ on the fixed rectangle. Every admissible schedule has $|p(s+w)-p(s)|\le A p_+^3 w$, so the absolute reading gap is at most $A p_+^3\max|F_{np}|\,\delta w^2$. Taking $w=\delta\|\beta'\|_\infty/K$ enforces $\operatorname{Lip}(N_i)\le K$ and gives $O(\delta^3)$. Taking $w=(\delta\|\beta''\|_\infty/S)^{1/2}$ enforces $\operatorname{Lip}(N_i')\le S$ and gives $O(\delta^2)$. Thus each class contains pairs for which every common schedule obeys the matching upper bound.

## Which clock rates do speed changes symmetric about the midpoint determine? {#ou-lapse-symmetric-pair-inverse}

`ARGUED` The preceding schedules could probe one short stretch on its own. Now write $R(s)=L-s$ and require the same slowness at $s$ and $R(s)$ on each run. Let $N_i:[0,L]\to[m,M]$ be continuous, with $0<m<M$. Keep the compact timelike band $[p_-,p_+]$ with $mp_->1/c$, the baseline $p_0=T/L\in(p_-,p_+)$ and the longitudinal acceleration cap $A>0$. A smooth common schedule $p$ takes values in the band and satisfies $p=p\circ R$, $\int_0^L p\,ds=T$ and $|p'|\le A p^3$. The arrival proper times $\tau_{N_i}(p)=\int_0^L F(N_i(s),p(s))\,ds$ agree for all such schedules sufficiently close to $p_0$ in $C^1$ if and only if the paired rates at every $s\in[0,L]$ satisfy the multiset identity

$$
\{N_1(s),N_1(R(s))\}=\{N_2(s),N_2(R(s))\}.
$$

For sufficiency, fold the integral at the midpoint. Each pair of positions contributes two terms of $F(n,p)=\sqrt{n^2p^2-c^{-2}}$ at the same slowness, so exchanging the two rates just exchanges the summands.

Conversely, suppose all these readings agree. In any open interval $I$ inside $(0,L/2)$ take two smooth bumps of equal area with disjoint compact supports in $I$. Let $\eta$ be their difference, extended by zero, and put $p_\varepsilon=p_0+\varepsilon(\eta+\eta\circ R)$. The perturbation is symmetric with integral zero. For each fixed $\eta$, shrinking $|\varepsilon|$ keeps the slowness in the band and gives $\|p_\varepsilon'\|_\infty\le A p_-^3$. The interval can be arbitrarily small. On each half the delay is made up within the same interval as the bumps, so the test requires no stretch of known lapse.

Write $q_k(n)=\partial_p^k F(n,p_0)$ and $d_k(s)=q_k(N_1(s))-q_k(N_2(s))$. The first four slowness derivatives of $F$ are continuous and bounded on the compact timelike rectangle, so we may differentiate the reading gap under the integral. Taking its second and fourth derivatives at $\varepsilon=0$ and pairing the two halves gives

$$
0=\int_0^{L/2}\bigl[d_k(s)+d_k(R(s))\bigr]\eta(s)^k\,ds,
\qquad k=2,4.
$$

If the continuous bracket were nonzero anywhere in the open first half, we could choose $I$ where it has strict sign. Both powers are even, so $\eta^k$ is nonnegative and positive on an open subinterval, contradicting the zero integral. Both brackets vanish on $(0,L/2)$. Continuity includes $0$ and $L/2$, and reflection covers the rest of $[0,L]$.

How do these two derivative sums determine a pair of rates? Set $a=c^{-2}$ and $D=n^2p_0^2-a$, so $t=\sqrt{a/D}>0$ decreases strictly with $n$. Write $x(t)=t+t^3$ and $y(t)=4t+13t^3+14t^5+5t^7$. Differentiating the square root and substituting $D=a/t^2$ gives

$$
\begin{aligned}
-F_{pp}(n,p_0)&=\frac{an^2}{D^{3/2}}=\frac{\sqrt a}{p_0^2}\,x(t),\\
-F_{pppp}(n,p_0)&=\frac{3an^4(4n^2p_0^2+a)}{D^{7/2}}
=\frac{3\sqrt a}{p_0^4}\,y(t).
\end{aligned}
$$

Since $x'(t)>0$, write $H(x(t))=y(t)$. With $z=t^2$, the slope and its derivative with respect to $z$ are

$$
\begin{aligned}
H'(x(t))=\frac{y'(t)}{x'(t)}&=\frac{4+39z+70z^2+35z^3}{1+3z},\\
\frac{d}{dz}\left(\frac{4+39z+70z^2+35z^3}{1+3z}\right)
&=\frac{27+140z+315z^2+210z^3}{(1+3z)^2}>0.
\end{aligned}
$$

Both $z$ and $x$ increase strictly with $t$, so $H$ is strictly convex. The second derivative identity fixes the sum $S$ of the two $x$ values at a reflected pair. The fourth fixes $H(u)+H(S-u)$, where $u\ge S/2$ is the larger value. On the allowed interval the derivative is $H'(u)-H'(S-u)>0$ for $u>S/2$, so this sum is strictly increasing for $u\ge S/2$ and determines $u$ even when the rates coincide. Strict monotonicity of $n\mapsto x(t(n))$ recovers the unordered rates. The calculation applies throughout any such timelike band.

Reflecting the whole profile exchanges the rates at every pair of positions. Swaps can also be made locally. Take nonnegative smooth bumps $b_1,b_2$ of height $1$ with disjoint compact supports in $(0,L/2)$. Write $b_j^R=b_j\circ R$ and $h=(M-m)/5$, and take

$$
\begin{aligned}
N_1&=m+h(b_1+2b_1^R+3b_2+4b_2^R),\\
N_2&=m+h(2b_1+b_1^R+3b_2+4b_2^R).
\end{aligned}
$$

Either bump pair can be swapped independently while preserving every multiset. Here the first swap changes the profile. The second pair still rises $3h$ above background at the peak of $b_2$, where reflecting the whole profile would give $4h$.

On the domain of $U$, the integral $\int dU$ depends only on the endpoints and equals $U(B)-U(A)$ on both routes. If both routes stay in the positive-overlap domain of the starting normal, $\int d\Phi_A$ likewise equals $\Phi_A(B)-\Phi_A(A)$. The identification uses exact readings for the whole family of symmetric perturbations.

## How accurately do noisy symmetric runs recover a pair of clock rates near the midpoint? {#ou-lapse-symmetric-pair-noise}

`ARGUED` Let $D=L/2$ and sort $\{N(y),N(L-y)\}$ as $n_1(y)\le n_2(y)$ for $0\le y\le D$. Both branches are $K$-Lipschitz, being the minimum and maximum of two $K$-Lipschitz functions, and $n_1(D)=n_2(D)=N(D)$. Sorting matches the two rates with multiplicity and minimizes the maximum matching error. On each component of $\{n_1<n_2\}$ either assignment to the two route halves gives the same data. Continuity permits the assignment to switch only where the rates meet.

Keep the preceding timelike band, $p_0=T/L$ in its interior, $\int_0^L p\,ds=T$ and $|p'|\le A p^3$ with $A>0$. Fix $K>0$ and a target $y_*=D-x$. Each of $q$ smooth symmetric schedules gives one reading $\tau_N(p_j)+e_j$, $|e_j|\le\varepsilon$. Let $\mathcal R_q(x,\varepsilon)$ be the infimum over schedules and estimators of the worst maximum coordinate error at $y_*$ over $m\le N\le M$, $\operatorname{Lip}(N)\le K$ and all such errors. For $q\ge6$ (already $q\ge4$ at $x=0$) and $0<\varepsilon\le\varepsilon_0$, the pointwise minimax error satisfies

$$
\mathcal R_q(x,\varepsilon)\asymp
\max\!\left\{\varepsilon^{1/3},\,\min\{Kx,\varepsilon^{1/4}\}\right\}.
$$

The constants and small-noise threshold are uniform in $x\in[0,D]$ and $q$. The schedules may be chosen afresh for each $x,\varepsilon$ before any readings. A fixed list supplied independently of that choice could, for example, repeat $p_0$ and provide only one integral.

**Inverting two sums.** Put $f=F_p$, $\Delta_h f(n,p)=f(n,p+h)-f(n,p)$ and, at $p=p_0$, take $u=-\Delta_h f/h$, $v=\Delta_h^2 f/h^2$. Smoothness on the compact timelike rectangle gives convergence in $C^2([m,M])$ as $h\downarrow0$. With $t=c^{-1}/F(n,p_0)$ and $z=t^2$, differentiation gives

$$
\begin{aligned}
u&\longrightarrow -F_{pp}=\frac{X(t)}{c p_0^2}, & X(t)&=t+t^3,\\
v&\longrightarrow F_{ppp}=\frac{3Y(t)}{c p_0^3}, & Y(t)&=t+2t^3+t^5,\\
\frac{d}{dz}\!\left(\frac{Y'(t)}{X'(t)}\right)
&=\frac{3+10z+15z^2}{(1+3z)^2}>0 .
\end{aligned}
$$

Since $|t'(n)|$ is bounded away from zero and $2t/X'(t)>0$ on this compact interval, $d^2Y/dX^2$ has a positive minimum. Thus for all sufficiently small fixed $h>0$, $|u'|$ is bounded away from zero and $H=v\circ u^{-1}$ satisfies $H''\ge\lambda>0$.

Write the two $u$ values as $\mu\pm d$, $d\ge0$. If two pairs differ by at most $E$ in each of $\sum u,\sum v$, their means differ by at most $E/2$. Extend $H$ beyond each endpoint by its quadratic Taylor polynomial. On the bounded range of comparisons, $S(\mu,d)=H(\mu+d)+H(\mu-d)$ is Lipschitz in $\mu$, and $S_d\ge2\lambda d$. Comparing at a common mean and integrating in $d$ gives $|d^2-\tilde d^2|\le CE$. Applying the Lipschitz inverse of $u$ in sorted order gives coordinate error $O(E+\sqrt E)$.

**Measuring the sums.** Take a length-$r$ cell $I$ containing the target in one closed half of $[0,D]$. Choose a smooth $b$ equal to one on that half and zero on an interior interval $J$ of the other half, constant near both endpoints. Subtract a bump on a separate interval of the other half to make $\int_0^D b=0$. Choose a smooth unit-integral bump $\beta$ supported inside $J$. In the interior of $I$ scale a fixed nonnegative smooth bump to height $\kappa r$ and width proportional to $r$, giving $\eta$ of mass $W\asymp r^2$. Extend each of the following schedules by reflection across $D$.

$$
p_j^\pm=p_0+jhb\pm(\eta-W\beta),\qquad j=0,1,2.
$$

Both perturbations have zero integral. The two choices of half use reflected copies of the same shapes for $b,\beta$. Since $\|\eta'\|_\infty=O(\kappa)$, fixed small $h,\kappa>0$ keep all schedules in the band with $\|p'\|_\infty\le A p_-^3$. Their constant values near $D$ give smooth reflections even for a cell ending there.

Denote the raw readings by $Y_j^\pm$ and the average with weight $\eta/W$ by $\langle\cdot\rangle$. Since $\tau_N(p)=\int_0^D\sum_i F(n_i(y),p(y))\,dy$, Taylor expansion in slowness gives

$$
Z_j=\frac{Y_j^+-Y_j^-}{2W}
=B+\left\langle\sum_{i=1}^2 f(n_i,p_0+jh)\right\rangle
+O(r^2+\varepsilon/W).
$$

Here $B$ is the contribution from $J$, identical for every $j$ since $b=0$ there. On $I$ each branch contributes $2\eta f+O(\eta^3)$ to the raw difference integrand, and $|e_j^+-e_j^-|/(2W)\le\varepsilon/W$. Thus $-(Z_1-Z_0)/h$ and $(Z_2-2Z_1+Z_0)/h^2$ estimate $\langle\sum u\rangle,\langle\sum v\rangle$ within $E=C(r^2+\varepsilon/r^2)$.

Set $\bar n_i=\langle n_i\rangle$. For $g=u,v$, Taylor expansion about $\bar n_i$ cancels the linear term, so $|\langle g(n_i)\rangle-g(\bar n_i)|\le \|g''\|_\infty(Kr)^2/2$. Fit a sorted pair in $[m,M]$ minimizing the maximum absolute sum residual. The sorted means are feasible, so the fitted sums differ from theirs by $O(E)$. The inverse bound and $|\bar n_i-n_i(y_*)|\le Kr$ give error $O(\varepsilon^{1/4})$ with $r\asymp\varepsilon^{1/4}$.

Alternatively, place $I$ against $D$ and use only $j=0,1$. Both rates there are within $Kr$ of $N(D)$, so $-(Z_1-Z_0)/h$ estimates $2u(N(D))$ to $O(r+r^2+\varepsilon/r^2)$. Clip to the range of $2u$ and invert. With $r\asymp\varepsilon^{1/3}$, duplicating the fold estimate incurs error $O(\varepsilon^{1/3})+Kx$ at the target. Choosing the design in advance gives $O(\min\{\varepsilon^{1/4},\varepsilon^{1/3}+Kx\})$, which implies the displayed upper bound. Extra runs may use $p_0$.

**Indistinguishable profiles.** Measure $y$ from the folded endpoint nearest the target, now at $t\le D/2$. For small $\delta>0$ put $w=2\delta/K\le D/8$, $z_1(y)=\delta(1-|y-t|/w)_+$, $a=\max(0,t-w)$, $b=t+w$ and $\ell=b-a$. On $[b,b+\ell]$ set $z_2(y)=z_1(a+|2(y-b)-\ell|)$ and set it to zero elsewhere. This traverses $[a,b]$ backward and forward at twice the speed, preserving its value distribution even for a truncated tent. Both joins have value $z_1(b)=0$, both functions are $K$-Lipschitz, and $b+\ell\le t+3w<D$. At the target $z_1(t)-z_2(t)=\delta$.

Fix $n_*\in(m,M)$. For $i=1,2$ assign the two route halves the folded pair $(n_*+z_i,n_*+z_i)$. A second comparison uses $(n_*-z_i,n_*+z_i)$ when $3w<x$. All supports are within $3w$ of the target, so the second pair agrees at the fold as well. Unfolding gives $K$-Lipschitz profiles in range. Let $G(z,p)$ be the sum of the two kernel values less $2F(n_*,p)$. Taylor expansion of $F_p$ in $n$ bounds $|G_p|$ by $C\delta$ in the first comparison and $C\delta^2$ in the second, where the linear terms cancel. At constant $p(b)$ the integrals of $G$ agree by the equal distributions. On their supports $|p(y)-p(b)|\le A p_+^3\ell$, hence the raw reading gaps are $O(\delta w^2)=O(\delta^3)$ and $O(\delta^2 w^2)=O(\delta^4)$ respectively, for every admissible symmetric schedule.

Choose $\delta$ a sufficiently small fixed multiple of $\varepsilon^{1/3}$ in the first comparison and of $\min\{Kx,\varepsilon^{1/4}\}$ in the second for $x>0$. Each raw reading gap is at most $2\varepsilon$. Even given all schedules, the midpoint of the two exact readings at each schedule is common admissible data. The target pairs are $\delta$ apart, so one incurs error at least $\delta/2$ in each comparison. Taking the larger lower bound proves the rate. If $K=0$, the profile is constant and the rate is $\Theta(\varepsilon)$. The positive lower and finite upper bounds on $F_n$ give a Lipschitz baseline inverse and common data for constants a small multiple of $\varepsilon$ apart.

For constant-speed sweeps, we next ask how measurement error limits recovery of the clock-rate distribution.

## How far apart can clock-rate distributions be when the speed sweep has measurement error? {#ou-lapse-speed-noise}

`ARGUED` Fix the two equal-length Clairaut routes $\Gamma_1,\Gamma_2$ of G.10. Let $s$ denote arclength in the actual spatial metric $g_B$ and $L$ their common length. In the static metric $g=-c^2n^2dt^2+g_B$, $c$ is the speed of light and $n$ is a smooth lapse shared by the routes. Fix clock-rate bounds $0<m<M$ and require $m\le n\le M$. Along route $i$, the measure $\mu_i=(n\circ\Gamma_i)_*ds$ assigns to each set $E$ of clock rates the length of the route on which the rate lies in $E$. On each run, hold the coordinate speed $v=ds/dt$ constant and let $\tau_i(v)$ be the total proper time on the carried clock at arrival. Substituting $dt=ds/v$ gives the scan reading

$$
v\tau_i(v)=\int_{[m,M]}\sqrt{\lambda^2-z}\,d\mu_i(\lambda),
\qquad z=(v/c)^2,\quad 0<v<cm.
$$

Fix a common arclength interval of length $B>0$ inside the regular band where the angular tracks are disjoint. Fix a speed cap $0<v_*<cm$ and put $q=(v_*/(cm))^2<1$. [Constant-speed sweeps and clock-rate distributions in G.10](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

For an integer $K\ge0$, take $\lambda_j=m+j\Delta$ for $0\le j\le K+2$, with $\Delta=(M-m)/(K+2)$. The row of ones and the rows $(\lambda_j^{1-2k})_j$ for $0\le k\le K$ give $K+2$ rows and $K+3$ columns, hence a nonzero real null vector $d$. The first row balances its positive and negative parts. Scale $d=d^+-d^-$ so that $\sum_j d_j^+=\sum_j d_j^-=1$.

Put $A=B/4$. Give plateau $j$ lengths $b_j+A d_j^+$ and $b_j+A d_j^-$ on the respective routes. The common lengths $b_j>0$ and two common end collars at rate $m$ together occupy $B/4$. Ascend from $m$ to $M$ in steps of arclength $B/[4(K+2)]$ each, then return from $M$ to $m$ over $B/4$. Each profile thus occupies exactly $B$.

Rescale the same smooth monotone shape $\theta:[0,1]\to[0,1]$, rising from $0$ to $1$ with flat ends, for every transition. Each rise has height $\Delta$ and the single return has height $M-m$, so both have absolute arclength derivative at most $4(M-m)\|\theta'\|_\infty/B$. Use the smooth extension of G.10. Write $h_i(s)$ for the two clock-rate profiles and set both equal to $m$ outside the chosen interval. In the regular band, arclength on both routes is the same smooth function $s(u)$ of the meridian coordinate $u$. Let $\omega$ denote angular position and take the fixed angular cutoffs $0\le\chi_i\le1$ with disjoint supports, each equal to $1$ on its own track. Set $n_K=m+\sum_{i=1}^2\chi_i(\omega)[h_i(s(u))-m]$ there and $n_K=m$ outside the band. This gives one smooth field $m\le n_K\le M$ shared by both routes for each $K$. Since $s(u)$ and the cutoffs have bounded derivatives on the fixed regular band, $\|\nabla_{g_B}n_K\|_\infty$ is bounded independently of $K$.

The transitions, common plateau lengths and collars cancel from the difference, giving $\mu_1-\mu_2=A\sum_j d_j\delta_{\lambda_j}$. Compare the probability measures $\mu_i/L$ in the Wasserstein distance $W_1$ with cost $|\lambda-\lambda'|$. Distance to the set $\{\lambda_j:d_j>0\}$ is $1$-Lipschitz. It vanishes on the positive part of the difference and is at least $\Delta$ on the negative part. The absolute difference of its integrals therefore gives $W_1(\mu_1/L,\mu_2/L)\ge A\Delta/L$.

The moment rows cancel the integrated Taylor terms for $0\le k\le K$. Write $R_K(\lambda,z)$ for the remaining tail of $\lambda\sqrt{1-z/\lambda^2}$. All nonconstant coefficients of $\sqrt{1-x}$ are negative, and letting $x\uparrow1$ shows that their magnitudes sum to $1$. Thus for every $0<v\le v_*$,

$$
0\le -R_K(\lambda,z)\le\lambda(z/\lambda^2)^{K+1}\le m q^{K+1}.
$$

The positive and negative parts each have mass $A$, so both tail integrals lie in $[-Amq^{K+1},0]$. Hence the scan discrepancy satisfies $D_K=\sup_{0<v\le v_*}|v\tau_1(v)-v\tau_2(v)|\le Amq^{K+1}$.

At absolute error radius $Amq^{K+1}/2$, the pointwise midpoint of the scans is compatible with both distributions. By the triangle inequality, any reconstruction from this midpoint has $W_1$ error at least $A\Delta/(2L)$ for one of them.

The distribution gap has a lower bound proportional to $1/(K+2)$, while the upper bound on $D_K^\alpha$ decays exponentially for every $\alpha>0$. Even with the common spatial gradient bound, no finite $C$ gives a uniform Hölder estimate $W_1(\mu_1/L,\mu_2/L)\le C D_K^\alpha$ on this class, including the Lipschitz case $\alpha=1$.

## How accurately does a fixed subcritical speed window determine the clock-rate distribution? {#ou-lapse-speed-log-stability}

`ARGUED` Traverse each route of length $L$ at constant coordinate speed $v$ in the static metric above. For $P_i=\mu_i/L$, the probability $P_i(E)$ is the fraction of arclength spent at rates in $E$. Fix $0<m<M$ and a window $I=[z_0,z_1]$ with $0\le z_0<z_1<m^2$. Dividing the arrival readings throughout the window by the route length gives

$$
s_i(z)=\frac{v\tau_i(v)}{L}=\int_{[m,M]}\sqrt{\lambda^2-z}\,dP_i(\lambda),
\qquad z=(v/c)^2,\qquad \delta=\sup_{z\in I}|s_1(z)-s_2(z)|.
$$

If the window includes zero, $s_i(0)$ is the limit from positive speeds. Take $C_0=2M$. For all sufficiently small $\delta>0$, a constant $C$ depending only on the lapse bounds and the window gives

$$
W_1(P_1,P_2)\le \frac{C}{\log(C_0/\delta)}.
$$

At $\delta=0$ the distributions coincide. The estimate holds for any two probability measures on $[m,M]$. Reversing a lapse profile preserves the fraction of arclength spent at every rate and hence every arrival reading. The two clocks can still accumulate different proper times partway along the routes. [Equal rate distributions in G.10](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

First put $t=z-z_0$ and push both measures forward by $\lambda'=\sqrt{\lambda^2-z_0}$. The kernel becomes $\sqrt{(\lambda')^2-t}$ on $[0,z_1-z_0]$, with lapse bounds $\sqrt{m^2-z_0}$ and $\sqrt{M^2-z_0}$. The return map $r\mapsto\sqrt{r^2+z_0}$ has derivative at most one, so taking any coupling back to the original rates can only decrease its cost. In the proof let $m,M,z_1$ denote the translated bounds and window width, keeping the original $C_0$. Write $\eta=\delta/C_0$.

**From the real interval to a complex disk.** Set $F=s_1-s_2$, $R=m^2/2$ and $b=\min(z_1,m^2/16)>0$. On $|z|<m^2$ the square-root branch positive at zero has a power series that converges uniformly in $\lambda$ on each compact subdisk. Thus $F$ is analytic, with $|F(z)|\le2\sqrt{M^2+R}$ on $|z|\le R$. Interpolate $F$ by the Lagrange polynomial $p_N$ at $x_j=jb/N$ for $0\le j\le N$, $N\ge1$. For $|z|\le b$ each numerator factor in the cardinal polynomial $\ell_j$ has magnitude at most $2b$, and its denominator has magnitude $(b/N)^N j!(N-j)!$. Since $N!\ge(N/e)^N$,

$$
\sum_{j=0}^N|\ell_j(z)|\le (2N)^N\sum_{j=0}^N\frac{1}{j!(N-j)!}
=\frac{(4N)^N}{N!}\le(4e)^N,\qquad |p_N(z)|\le\delta(4e)^N.
$$

The contour formula for the interpolation remainder gives

$$
F(z)-p_N(z)=\frac{1}{2\pi i}\oint_{|\zeta|=R}
\frac{F(\zeta)}{\zeta-z}\prod_{j=0}^N\frac{z-x_j}{\zeta-x_j}\,d\zeta .
$$

Each numerator factor has magnitude at most $2b$, each denominator factor has magnitude at least $R-b$, and $|\zeta-z|\ge R-b$. The remainder is therefore bounded by $C\rho^{N+1}$ with $\rho=2b/(R-b)\le2/7$. Take $N=\lfloor\log(1/\eta)/(2\log(4e))\rfloor$. The interpolant is bounded by $C_0\eta^{1/2}$. With $\gamma=\min\{1/2,\log(1/\rho)/(2\log(4e))\}>0$ this gives $\sup_{|z|\le b}|F(z)|\le C\eta^\gamma$, a constant times $\delta^\gamma$.

**From Taylor coefficients to transport distance.** Put $x=\lambda^{-2}$, $J=[M^{-2},m^{-2}]$ and $\nu=(\lambda\mapsto\lambda^{-2})_*(\lambda\,d(P_1-P_2))$. The coefficient of $z^k$ in $F$ is $(-1)^k\binom{1/2}{k}\int_J x^k\,d\nu$. The binomial magnitudes start at $1$, with first ratio $1/2$ and subsequent ratios $(k-1/2)/(k+1)\ge1/4$ for $k\ge1$. The $k$th magnitude is thus at least $4^{-k}$. Cauchy's estimate at radius $b$ gives

$$
\left|\int_J x^k\,d\nu\right|\le C\eta^\gamma(4/b)^k,\qquad k\ge0.
$$

Take a $1$-Lipschitz test $h$ and subtract a constant so that $h(m)=0$. Then $g(x)=\sqrt{x}\,h(x^{-1/2})$ satisfies $\int h\,d(P_1-P_2)=\int_J g\,d\nu$. Both the sup norm and the Lipschitz constant of $g$ are bounded independently of $h$, since $|h|\le M-m$ and $\sqrt{x}$ and $x^{-1/2}$ have bounded derivatives on $J$. Let $u:J\to[-1,1]$ be the increasing affine bijection and write $u(x)=\cos\theta$. Convolving the resulting even periodic function with the normalized even Jackson kernel of degree at most $K$ gives a cosine polynomial, hence a polynomial $p$ in $x$. The convolution error is bounded by the Lipschitz constant in $\theta$ times the first absolute moment of the kernel, giving $\|g-p\|_{\infty,J}\le C/K$. [First absolute moment of the Jackson kernel in §3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

Write $p(x)=\sum_{j=0}^K p_jx^j=\sum_{k=0}^K a_k T_k(u(x))$. Cosine orthogonality gives $|a_k|\le2\|p\|_{\infty,J}\le C$. With $t=\max(1,4/b)$, use the weighted monomial norm $\|p\|_t=\sum_j|p_j|t^j$. Convolution of coefficients gives $\|pq\|_t\le\|p\|_t\|q\|_t$. Put $D=\|u\|_t$ and $A=2D+1>1$. Starting from $T_0=1,T_1=u$, the recurrence $T_{k+1}=2uT_k-T_{k-1}$ gives $\|T_k(u)\|_t\le A^k$ by induction, since $2D+A^{-1}\le A$. Summing the geometric series bounds $\sum_j|p_j|t^j$ by $CA^K$.

Use $\|\nu\|_{\rm TV}\le2M$ to bound the integral of $g-p$, and the moment estimates to bound the integral of $p$. Taking the supremum over $h$ in the dual formula for $W_1$ gives

$$
W_1(P_1,P_2)\le C/K+C\eta^\gamma A^K.
$$

Taking $K=\lfloor\gamma\log(1/\eta)/(2\log A)\rfloor$ bounds the second term by $C\eta^{\gamma/2}$ and yields the stated logarithmic estimate. If $\delta=0$, the analytic function $F$ vanishes on the interval, so all its Taylor coefficients vanish. Every polynomial then integrates to zero against $\nu$, and letting $K\to\infty$ gives $W_1=0$.

Return to the original lapse bounds and window. Suppose the raw readings $v\tau(v)$ have deterministic error at most $\varepsilon$ throughout the window. Divide the data by $L$. Probability measures on $[m,M]$ form a weakly compact set, and joint continuity of the kernel on the compact rectangle of rates and scan parameters makes weak convergence imply uniform convergence of scans. Some probability measure therefore has a scan nearest to the data in sup norm. The true scan is within $\varepsilon/L$ of the data, so the nearest scan and the true scan differ by $\delta\le2\varepsilon/L$.

Take $v_*=c\sqrt{z_1}$ and $q=z_1/m^2<1$ in the smooth route examples above. Restricting their scans to $[z_0,z_1]$ keeps the raw discrepancy at most $C_1q^{k+1}$ and the distribution gap at least $c_1/(k+2)$. Choose the least nonnegative $k$ with $C_1q^{k+1}\le2\varepsilon$. The pointwise mean of the two scans is compatible with both distributions, so the recovery error for one of them is at least $c_1/[2(k+2)]$. As $\varepsilon$ tends to zero, $k$ grows proportionally to $\log(C_1/(2\varepsilon))$. Thus for fixed lapse bounds, route length and a fixed subcritical window of positive width, the optimal worst-case $W_1$ error for deterministic continuum readings has reciprocal-logarithmic order. [Lower-bound examples for the speed sweep](#ou-lapse-speed-noise)

## How many speeds determine a distribution on at most $r$ clock rates? {#ou-lapse-finite-speed-sparse-rates}

`ARGUED` Fix an integer $r\ge1$, lapse bounds $0<m<M$ and a known route length $L>0$. Let the arclength distribution $\mu$ have total mass $L$, with $P=\mu/L$ supported on at most $r$ unknown rates in $[m,M]$. At any $2r-1$ distinct constant coordinate speeds $0<v_j<cm$, the exact Clairaut arrival readings $v_j\tau(v_j)$ determine the support and weights of $P$. The length supplies the normalization $\int 1\,dP=1$, and each speed supplies one equation

$$
\frac{v_j\tau(v_j)}{L}=\int_{[m,M]}\sqrt{\lambda^2-z_j}\,dP(\lambda),\qquad z_j=(v_j/c)^2.
$$

Set $x=\lambda^2$, $f_0=1$ and $f_j(x)=\sqrt{x-z_j}$. On $x>\max_j z_j$, form the Wronskian of each prefix with functions in columns. Expand along the constant column. Factor the nonzero falling factorial $a_\ell=\prod_{h=0}^{\ell-1}(1/2-h)$ from derivative row $\ell$ and $(x-z_j)^{-1/2}$ from column $j$. With $t_j=(x-z_j)^{-1}$ the remaining entries are $t_j^{\ell-1}$, giving

$$
W(f_0,\ldots,f_k)=
\left(\prod_{\ell=1}^k a_\ell\right)\left(\prod_{j=1}^k(x-z_j)^{-1/2}\right)
\prod_{1\le i<j\le k}(t_j-t_i)\ne0 .
$$

Here $W(f_0)=1$, and the Vandermonde product is nonzero because the $z_j$ are distinct. By the Rolle argument of Chapter 10, a nontrivial combination of the first $s$ functions has at most $s-1$ distinct zeros. At each step divide the functions by the first and differentiate. Division preserves nonvanishing of the leading Wronskians, and expansion along the normalized constant column gives the corresponding Wronskians of the derivatives of the remaining functions. Rolle's theorem then gives the zero count by induction. [Finite mixtures in §10.2.2](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)

Suppose two candidates give the same readings. Push their difference forward by $\lambda\mapsto x$. A nonzero difference has $s\le2r$ support nodes $x_i$. The first $s$ equations, including the mass row, have an invertible matrix $(f_j(x_i))_{0\le j<s,\,1\le i\le s}$. A row dependence would give a nontrivial combination vanishing at all $s$ nodes. Hence every weight of the difference is zero, a contradiction.

For sharpness, fix any $2r-2$ distinct positive subcritical speeds and any levels $m<\lambda_1<\cdots<\lambda_{2r}<M$. Evaluate the mass row and all probe rows at $x_i=\lambda_i^2$. Let $D_i$ be the determinant after deleting column $i$. Each $D_i$ evaluates the same continuous determinant on an increasing $(2r-1)$-tuple. The zero count makes this determinant nonzero throughout the connected domain of ordered tuples, so all $D_i$ have the same sign. Cofactor expansion gives a null vector $d_i=(-1)^iD_i$ with alternating signs and $r$ nodes of each sign. The mass row balances its positive and negative parts. Normalizing each part on the corresponding rates $\lambda_i$ gives two probabilities with disjoint $r$-point supports and identical readings. For $r=1$ only the mass row remains, which any two distinct point masses satisfy.

One smooth lapse field realizes these plateau distributions on the disjoint tracks of G.10. Both profiles start at $m$, visit all $\lambda_i$ in order and return to $m$, using identical smooth transitions of fixed arclength with all derivatives zero at the ends. Reserve the same total plateau length $A>0$ on each track and allocate it in proportion to its weights, allowing zero length at unused levels. Translating a transition in arclength preserves its distribution. Set the lapse to $m$ on the rest of each route. The angular cutoffs of G.10 extend both profiles to one field, with full arclength distributions $\mu_i=\beta+A P_i$ for the common background $\beta$ from transitions and the rest of the route. Subtracting the known contribution of $\beta$ from each reading and dividing by $A$ gives the finite-support problem above. A nonconstant continuous transition traverses an interval of rates and spends positive arclength in every open subinterval. The probe count concerns exact readings. The preceding logarithmic error bound concerns noisy readings across a continuous speed window. [Shared lapse construction in G.10](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

## How accurately do finitely many speeds resolve nearly coincident clock rates? {#ou-lapse-sparse-speed-noise}

`ARGUED` Fix lapse bounds $0<m<M$, an integer $r\ge1$ and $n=2r-1$ distinct constant coordinate speeds $0<v_i<cm$. Let $P,Q$ be probability laws on $[m,M]$, each supported on at most $r$ rates. With the known route length $L>0$, write the normalized proper-time readings and their largest discrepancy as

$$
S_i(P)=\frac{v_i\tau_P(v_i)}{L}=\int\sqrt{\lambda^2-z_i}\,dP(\lambda),
\qquad z_i=(v_i/c)^2,\qquad \delta=\max_{1\le i\le n}|S_i(P)-S_i(Q)|.
$$

Then $W_1(P,Q)\le C\delta^{1/n}$. The constant depends only on $m,M,r$ and the fixed $z_i$. The bound holds for arbitrarily close rates and arbitrarily small weights. If each normalized reading has deterministic error at most $\varepsilon$, the optimal worst-case $W_1$ recovery error is $\Theta(\varepsilon^{1/n})$ as $\varepsilon\downarrow0$.

**An upper bound through collisions.** Set $I=[m^2,M^2]$ and push $P-Q$ forward by $x=\lambda^2$ to obtain $\nu$. Equal masses allow us to set $u(m)=0$ for each $1$-Lipschitz test function $u$ in the dual formula for $W_1$. Extend $g(x)=u(\sqrt{x})$ from $I$ to the real line by its endpoint values. Then $\|g\|_\infty\le M-m$ and $\operatorname{Lip}(g)\le1/(2m)$. Choose a smooth nonnegative function $\rho$ supported on $[-1,1]$ with integral one. Put $g_\eta=g*\rho_\eta$, where $\rho_\eta(t)=\eta^{-1}\rho(t/\eta)$ and $0<\eta\le1$. The convolution averages values within distance $\eta$, so $\|g-g_\eta\|_\infty\le C\eta$. For $k\ge1$, the identity $\int\rho_\eta^{(k)}=0$ lets us replace $g(x-t)$ by $g(x-t)-g(x)$ in the derivative integral. The Lipschitz bound gives $\|g_\eta^{(k)}\|_\infty\le C_k\eta^{1-k}$.

If $\nu\ne0$, order its $s\le 2r$ support nodes as $x_1<\cdots<x_s$. Use the first $s$ functions from the preceding subsection, $f_0=1$ and $f_j(x)=\sqrt{x-z_j}$, to interpolate $g_\eta$ at these nodes by $p=\sum_{j=0}^{s-1}a_j f_j$. In terms of successive divided differences the equations are

$$
D_{kj}=[x_1,\ldots,x_{k+1}]f_j,\qquad
b_k=[x_1,\ldots,x_{k+1}]g_\eta,\qquad Da=b
\quad(0\le k,j<s).
$$

The divided difference of order $k$ of a function $F$ is the integral of $F^{(k)}(\sum_{\ell=1}^{k+1}t_\ell x_\ell)$ over the standard barycentric simplex, with measure of total mass $1/k!$. Hence $D$ extends continuously to every weakly increasing tuple in $I$, including repeated nodes. For $F=\sum_j a_j f_j$, the entries of $Da$ are the Newton coefficients of its interpolating polynomial. By the Newton form of Hermite interpolation, they all vanish exactly when $F,F',\ldots,F^{(d-1)}$ vanish at each node occurring $d$ times.

Every leading Wronskian is nonzero by the preceding calculation. At each step of the induction, dividing by the nowhere-zero first function preserves zero multiplicities, and the derivatives of the remaining normalized functions again have nonzero leading Wronskians. If a combination has $s$ zeros counted with multiplicity, the derivative after normalization retains at least $d-1$ zeros at each $d$-fold zero and has a zero between consecutive distinct zeros by Rolle's theorem. If this derivative vanishes identically, the normalized combination is constant and a single zero makes it identically zero. Induction down to one nowhere-zero function bounds the number of zeros of a nontrivial combination of the first $s$ functions by $s-1$, counting multiplicity. Thus $D$ is invertible on the entire compact set of weakly increasing tuples. Its inverse is uniformly bounded there, and we can take the largest bound over the finitely many $s\le2r$.

The value $b_0$ is uniformly bounded, and $|b_k|\le\|g_\eta^{(k)}\|_\infty/k!$ for $k\ge1$. Hence $\max_j|a_j|\le C\eta^{-(n-1)}$. The interpolant agrees with $g_\eta$ on the support of $\nu$. The mass term integrates to zero, and each remaining $\int f_j\,d\nu$ has magnitude at most $\delta$. Therefore

$$
\left|\int u\,d(P-Q)\right|
\le 2\|g-g_\eta\|_\infty+\left|\int p\,d\nu\right|
\le C\bigl(\eta+\delta\,\eta^{-(n-1)}\bigr).
$$

Take the supremum over $u$. For $0<\delta\le1$ choose $\eta=\delta^{1/n}$, and for $\delta=0$ let $\eta\downarrow0$. For $\delta>1$ use $W_1\le M-m$. When $r=1$, the coefficient bound is independent of $\eta$ and a single reading gives a Lipschitz estimate.

**A pair attaining the error rate.** Fix $\lambda_0=(m+M)/2$ and take $h>0$ small enough that $\lambda_j=\lambda_0+jh$ lies in $[m,M]$ for $0\le j\le n$. Place signed weights $(-1)^j\binom nj/2^{n-1}$ at $\lambda_j$ and call the positive and negative parts $P_+,P_-$. The even and odd binomial coefficients each sum to $2^{n-1}$, so both laws are probabilities with exactly $r$ atoms. Every coupling moves mass by at least $h$, giving $W_1(P_+,P_-)\ge h$. Write $K_i(\lambda)=\sqrt{\lambda^2-z_i}$. Up to sign, the discrepancy at speed $v_i$ is $2^{1-n}$ times the $n$th forward difference of $K_i$. Iterating the fundamental theorem of calculus gives

$$
|\Delta_h^n K_i(\lambda_0)|=
\left|\int_{[0,h]^n} K_i^{(n)}(\lambda_0+t_1+\cdots+t_n)\,dt_1\cdots dt_n\right|
\le h^n\|K_i^{(n)}\|_{\infty,[m,M]} .
$$

Since every fixed $z_i<m^2$, a fixed $B>0$ bounds the largest discrepancy by $Bh^n$. For sufficiently small $\varepsilon>0$ choose $h=(2\varepsilon/B)^{1/n}$. The midpoint of the two reading vectors lies within $\varepsilon$ of each in sup norm. By the triangle inequality, any estimate from this observation has $W_1$ error at least $h/2$ for one of the two laws. Conversely, the $r$ rates and their weights range over the compact product of $[m,M]^r$ and the probability simplex, allowing coincident rates and zero weights. The readings depend continuously on these parameters, so some law in the class minimizes the sup-norm distance to the observation. Its readings are within $2\varepsilon$ of the true readings, giving recovery error at most $C(2\varepsilon)^{1/n}$.

In the smooth route model $\mu=\beta+AP$, both bounds concern the plateau law $P$. Subtract the known background contribution $\int K_i\,d\beta$ from each raw reading $v_i\tau(v_i)$ and divide by the total plateau arclength $A$. For each lower-bound pair, both profiles visit every $\lambda_j$ with the same transitions, remaining background and total plateau length. Their individual plateau lengths follow $P_+$ and $P_-$. For unrestricted rate laws observed over a whole subcritical window of positive width, the optimal error has reciprocal-logarithmic order. [Error bound for a continuous speed window](#ou-lapse-speed-log-stability)

## How much of the order along a route can a fixed number of arrival readings resolve? {#ou-lapse-finite-budget-order}

`ARGUED` A constant-speed sweep gives the arclength spent in any given range of clock rates. To locate those rates in the prescribed static metric $g=-c^2n^2dt^2+g_B$, repeat the journey along a route labeled by arclength $s\in[0,L]$, setting the carried clock to zero at each departure.
Fix a closed interval $J\subset(0,L)$ of length $B>0$ in the smooth band where the two tracks are disjoint. The route profile $N(s)=n(\Gamma(s))$ satisfies $0<m\le N\le M$, $m<M$ and $\operatorname{Lip}(N)\le K$ for $K>0$, with known background value $m$ outside $J$.
Choose $q\ge1$ slownesses $p_j=dt/ds>1/(cm)$ in advance, independently of $N$, with the same coordinate duration $\int_0^L p_j\,ds=T$. Each run gives the exact arrival reading $\tau_N(p)=\int_0^L F(N(s),p(s))\,ds$, where $F(n,p)=\sqrt{n^2p^2-c^{-2}}$. [Speed control along a route in G.10](appendix-a-arc-body-transport.md#ou-clairaut-ordered-lapse)

**Identical readings with peaks at different positions.** Divide $J$ into $q+1$ cells of width $\ell=B/(q+1)$ with centers $s_i$. Fix a smooth bump $\beta$ supported in $[-1/8,1/8]$ with $0\le\beta\le1$ and $\beta(0)=1$. Write $D=\|\beta'\|_\infty$. For $x\in\partial[-1,1]^{q+1}$ set

$$
A=\min\{M-m,K\ell/D\},\qquad
N_x(s)=m+A\sum_{i=1}^{q+1}\beta\!\left((s-s_i)/\ell-x_i/4\right).
$$

Each peak translates within its cell, staying at least $\ell/8$ from either edge. Thus $N_x$ is smooth with absolute arclength slope at most $AD/\ell\le K$. Translation preserves the arclength distribution of rates in each cell, so every admissible constant speed gives the same reading for all $x$.
Write $Y(x)=(\tau_{N_x}(p_j))_{j=1}^q$. Each integrand is continuous in $x$ and bounded by the integrable function $Mp_j$, so $Y$ is continuous. Radial projection identifies the cube boundary with $S^q$ and preserves antipodes. By the Borsuk–Ulam theorem, every continuous map $S^q\to\mathbb R^q$ agrees at some pair of antipodes. Hence $Y(x)=Y(-x)$ for some $x$. [K. Borsuk, *Drei Sätze über die n-dimensionale euklidische Sphäre* (1933), pp. 177–190](https://doi.org/10.4064/fm-20-1-177-190)

For this $x$, some $|x_i|=1$. At $s_i-\ell/4$ and $s_i+\ell/4$ one profile takes the values $m,m+A$ and the other takes them in reverse order. Thus $\|N_x-N_{-x}\|_{\infty,J}=A$. Even with all constant-speed readings supplied, the triangle inequality gives uniform error at least $A/2$ on one of the two profiles for any estimate from the common data.
To realize the pair in one smooth static field, use the shared arclength coordinate $s(u)$ in the band of G.10. Multiply $N_x-m$ and $N_{-x}-m$ by the respective smooth angular cutoffs and add both to the background $m$. The cutoffs have disjoint supports and each equals one on its own track.

**A fixed menu of speed schedules.** Fix a menu of $H\ge1$ admissible slowness schedules. A controller can choose its next entry from earlier readings and reuse an entry. The construction above with $H+1$ cells gives two profiles with the same entire constant-speed sweep and the same reading at every menu entry. Starting from that common data, any deterministic controller therefore selects the same entries and receives the same readings on both profiles, one run at a time. Even an unlimited number of runs leaves worst-case uniform error at least $\tfrac12\min\{M-m,KB/[D(H+1)]\}$. For example, take $H=64$ if each of the 64 hexagram addresses is assigned one fixed schedule in advance. If the controller can synthesize new slowness functions from its readings, the number of available schedules depends on the synthesis rule.

**Basis readings for closed gate words.** `ARGUED` Let the $d$ successive beats traverse fixed arclength intervals $I_0,\ldots,I_{d-1}$ partitioning the route. Assume the instrument uses a prescribed slowness $p_{j,a}(s)$ on $I_j$ whenever the true address at beat $j$ is $a$. All templates are fixed before any readings. For each admitted word $w$, the pieces $p_{j,w_j}$ must join to a Lipschitz schedule $p_w>1/(cm)$ with $\int_0^L p_w\,ds=T$ and $|p_w'|/p_w^3\le a_{\max}$ almost everywhere for the specified acceleration cap.

Each of the 64 divisor addresses of $30030$ selects a left and a right trigram rotor from $\{(1\pm i\pm j\pm k)/2\}$. Each beat multiplies both accumulated factors on the left. Their final values $g,h$ act by $x\mapsto gx\bar h$. A word closes if it fixes every spinor. Testing $x=1$ forces $g=h$, and fixing every $x$ then forces this common unit into the centre. Thus closure is exactly $(g,h)=(1,1)$ or $(-1,-1)$. The word count and rank below are independent of RH. Sampling words at actual zeta zeros uses Chapter 3's sharp-cutoff law and its RH input. [Native gate words and their endpoint maps](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-native-gate-endpoint-observation)

For a fixed catalog $W$ of admitted closing words, add the proper times along the segments to obtain
$$
C_{w,(j,a)}=\mathbf 1_{\{w_j=a\}},\qquad
u_{j,a}(N)=\int_{I_j}F(N(s),p_{j,a}(s))\,ds,\qquad
\bigl(\tau_N(p_w)\bigr)_{w\in W}=C u(N).
$$
If $r=\operatorname{rank}_{\mathbb Q}C$, the readings on $r$ words whose rows form a basis determine all readings by the same row combinations. The 64 columns at each position sum to the all-ones column. Equating each later sum to the first gives $d-1$ independent relations, so $r\le64d-(d-1)=63d+1$.

At depth three take the full catalog, assuming all closing schedules are admissible. Number the trigrams $0,\ldots,7$ by their sign triples in lexicographic order with $-1<+1$. In doubled coordinates $Q_i=2u_i=(1,\sigma_1,\sigma_2,\sigma_3)$ for rotor $u_i$, set $X\star Y=\operatorname{Ham}(X,Y)/2$ using the integer Hamilton product. Enumerate $(i,j,k)\in\{0,\ldots,7\}^3$ in lexicographic order. Append the triple to $E_s$ if $Q_k\star(Q_j\star Q_i)=(2s,0,0,0)$ for $s=\pm1$. With $\chi(i)=\sigma_1\sigma_2\sigma_3$, the enumeration gives $|E_+|=24$, $|E_-|=8$ and $\chi(i)=\chi(j)=\chi(k)$ on both lists. Pairing left and right triples from the same list gives $24^2+8^2=640$ closing words.

Each address has one of four colors $(\chi(i_{\rm left}),\chi(i_{\rm right}))$. In a closing word all three addresses have the same color. The sum of the columns of a given color at any position is therefore the indicator of the words of that color. Equating its three sums gives two independent relations. The four colors partition the columns, so all eight relations are independent and $r\le192-8=184$.

For the reverse bound, visit $s=+1,-1$ in that order and the ordered pairs $(L,R)\in E_s^2$ in lexicographic order. Start each row $v$ at zero and set $v_{64j+8L_j+R_j}=1$ for $j=0,1,2$. Keep a table of normalized rows $P_h$ over $\mathbb F_{101}$, initially empty. While $v\ne0$, take the smallest $h$ with $v_h\ne0$. If $P_h$ exists, replace $v$ by $v-v_hP_h$ and repeat. Otherwise store $P_h=v/v_h$, record the original row at $h$ and proceed to the next pair. This gives $64,60,60$ pivots in the three position blocks. The minor on the recorded original rows and pivot columns, both ordered by $h$, has determinant $13\bmod 101$. Its integer determinant is nonzero, proving $r=184$ over $\mathbb Q$.

Apply the moving-bump construction above to the $r$ basis words, using $r+1$ cells and writing $b=\beta$, $D=\|b'\|_\infty$. Borsuk–Ulam gives two antipodal profiles with equal basis readings, hence equal readings on every word in $W$. Translating the bumps preserves their entire common constant-speed sweep. The two profiles differ in sup norm by $\min\{M-m,KB/[(r+1)D]\}$. By the triangle inequality, any estimate from the common data misses one profile by at least half this distance. For the 640 words, $r+1=185$ gives a worst-case lower bound of $\tfrac12\min\{M-m,KB/(185D)\}$. A controller choosing adaptively from this catalog receives the same reading after each common choice, so its entire history agrees on the pair.

**Rank of the full closing catalog at every depth.** `ARGUED` Assume the fixed templates above admit every closing word of length $d$. For the full catalog, the rational rank $r_d$ in the basis-reading bound is

$$
(r_1,r_2,r_3,r_4,r_5)=(0,64,184,251,316),\qquad r_d=63d+1\quad(d\ge6).
$$

Every trigram rotor has real part $1/2$, so no single beat closes. In two beats the second rotor on each side must be the inverse of the first, since its negative inverse has real part $-1/2$. There is one row per first address, and the first block of these $64$ rows is the identity matrix. The three-beat rank was computed above.

For four beats, take $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ and $t=(1+i+j+k)/2$ in the group $H$ of $24$ Hurwitz units. Conjugation by $t$ cycles $i,j,k$. The elements of $tQ_8=\{\pm t,\pm ti,\pm tj,\pm tk\}$ with positive real part have sign triples $(+,+,+),(+,-,-),(-,+,-),(-,-,+)$, precisely the trigrams of color $\chi=+1$. Their inverses give the four trigrams of color $\chi=-1$ in $t^{-1}Q_8$. These cosets and $Q_8$ exhaust $H$, so $Q_8$ is normal and the colors represent $+1,-1$ in $H/Q_8\simeq C_3$. On each side of a closing word the four colors sum to a multiple of $3$. Among $-4,-2,0,2,4$ only zero qualifies, so each color occurs twice. Weighting each column by its left or right $\chi$ gives two column relations. Varying either color alone within one block proves independence modulo the block-sum relations. Thus $r_4\le256-3-2=251$, while block sums alone give $r_5\le320-4=316$.

To reproduce the lower bounds, number the sign triples for the following computations in lexicographic order with $+1$ first. Using the doubled-coordinate product above, store each triple $(a,b,c)$ in $E(u_cu_bu_a)$ in lexicographic order. Visit prefixes of $d-3$ addresses in lexicographic order, with address $8i_L+i_R$. For prefix products $g,h$, take $s=+1,-1$ in order and append the left and right triples from each $E(sg^{-1})\times E(sh^{-1})$ in lexicographic pair order. Set columns $64j+8L_j+R_j$ to one and use the preceding smallest-pivot reduction modulo $101$. Depth four reaches rank $251$ at row $77\,113$ and depth five reaches rank $316$ at row $3\,276\,001$. Ordering the recorded original rows and pivot columns by pivot index gives minor determinants $1,92$ respectively modulo $101$, proving the matching rational lower bounds.

For $d\ge6$, visit all pairs of triples $(L,R)$ in lexicographic order and group them by endpoint in $G=(H\times H)/\langle(-1,-1)\rangle$. Every $E(g)$ is nonempty, so three beats reach all $24$ signed units on each side and all $288$ bilateral endpoints. Subtract the first incidence row in each group from each later row in that group. The resulting matrix has $192$ columns. The same reduction gives $63,63,63$ pivots by block and a minor determinant of $36$ modulo $101$. Each difference sums to zero within each block, so the rational rank is exactly $189$ and the three block indicators span the kernel.

Read cyclically from any beat. Let $x,y,z$ be the products in $G$ of the first three beats, the next three and the fixed remainder. A cyclic shift conjugates the total product, so closure requires $zyx=1$. The second triple can realize $y=z^{-1}x^{-1}$, giving any two first triples with endpoint $x$ the same completion. Subtracting their closing-row equations puts the restriction of any global kernel vector to the first triple in the difference matrix's kernel. As the starting beat varies, this shows that the $64$ entries at each position share a value $c_j$. Evaluating on any closing word gives $\sum_j c_j=0$, and every such choice of constants lies in the kernel. Its dimension is $d-1$, giving the stated rank from $64d$ columns.

**Locating the rates with the same clock.** For $q\ge3$, divide $J$ into $k=\lfloor(q-1)/2\rfloor$ cells of width $\ell'=B/k$ with midpoints $z_i$. Make one baseline run at $p_0=T/L$ and two runs per cell at $p_0\pm d_i$. Take $r=\ell'/2$ and set $d_i(s)=\kappa r\psi((s-z_i)/r)$, where $\psi$ is smooth and compactly supported in $(-1,1)$ with $\int\psi=0$ and $\int\psi^2=1$.
The zero mean gives the same coordinate arrival $T$ for all $1+2k\le q$ runs. Fix $p_*\in(1/(cm),p_0)$ and a longitudinal coordinate acceleration cap $a_{\max}>0$. Choose $\kappa>0$ with $\kappa B\|\psi\|_\infty/2\le p_0-p_*$ and $\kappa\|\psi'\|_\infty\le a_{\max}p_*^3$. Then all slownesses lie in $[p_*,2p_0-p_*]$ and $|dv/dt|=|p'|/p^3\le a_{\max}$. The same $p_*,\kappa,\psi$ work at every budget.

Let $\Delta_i=2\tau_N(p_0)-\tau_N(p_0+d_i)-\tau_N(p_0-d_i)$ and $I_i=[z_i-r,z_i+r]$. Replacing the actual lapse on $I_i$ by a constant $n$ gives a calibration $H_i(n)$ computable in advance. Two applications of the fundamental theorem of calculus in the slowness variable give the exact identities

$$
\begin{aligned}
W_i(n,s)&=d_i(s)^2\int_{-1}^{1}(1-|t|)\,[-F_{pp}(n,p_0+t d_i(s))]\,dt,\\
H_i(n)&=\int_{I_i}W_i(n,s)\,ds,\qquad \Delta_i=\int_{I_i}W_i(N(s),s)\,ds .
\end{aligned}
$$

Here $-F_{pp}(n,p)=c^{-2}/[n(p^2-c^{-2}/n^2)^{3/2}]$ is positive and its denominator increases strictly with $n$. Indeed $\partial_n(-F_{pp})=-c^{-2}n(n^2p^2+2c^{-2})/(n^2p^2-c^{-2})^{5/2}$ has a strictly negative maximum on the compact timelike range. The triangular weight is nonnegative and $d_i$ is nonzero on an open interval, so $H_i$ is continuous and strictly decreasing. Thus $H_i(\max_{I_i}N)\le\Delta_i\le H_i(\min_{I_i}N)$, and $H_i^{-1}(\Delta_i)$ lies within the cell's actual lapse range.

At each $s\in J$ take $\widehat N(s)$ to be the estimate at the nearest midpoint. Every point in that cell is within $\ell'$ of $s$, giving $\|\widehat N-N\|_{\infty,J}\le\min\{M-m,KB/k\}$. Together with the $A/2$ lower bound, this gives optimal worst-case uniform error $\Theta(\min\{M-m,KB/q\})$ for $q\ge3$ predetermined exact readings, with comparison constants independent of $q$.

## How precisely can noisy arrival readings locate clock rates along the route? {#ou-lapse-noisy-budget-order}

`ARGUED` Slow down on a short stretch of the route and make up the coordinate time on a stretch where the clock rate is known. Reverse the two speed changes on a second run. The difference between the arrival readings then measures the clock rate on the first stretch. Shortening that stretch improves localization, but the acceleration cap also makes the difference less sensitive to the clock rate.

Keep the route of length $L$ and the closed interval $J$ of length $B>0$. The profile $N$ takes values in $[m,M]$ with $0<m<M$, satisfies $\operatorname{Lip}(N)\le K$ for $K>0$, and equals $m$ outside $J$. Fix a reference point $y$ and a radius $\rho>0$ with $[y-\rho,y+\rho]\subset(0,L)\setminus J$. Restrict slowness to a fixed interval $[p_-,p_+]$, so coordinate speed $v=1/p$ lies in $[1/p_+,1/p_-]$. Assume $p_-<p_0=T/L<p_+$ and $mp_->\sqrt{2}/c$. Each slowness $p$ is absolutely continuous, gives the same coordinate duration $\int_0^L p\,ds=T$, and obeys the fixed longitudinal acceleration bound $|dv/dt|=|p'|/p^3\le A$ almost everywhere, with $A>0$.

Choose $q\ge3$ controls in advance. Observation $j$ is $\tau_N(p_j)+e_j$, where $|e_j|\le\varepsilon$. Let $R(q,\varepsilon)$ be the infimum, over these choices and all estimators from the readings, of the worst uniform error on $J$ over admissible profiles and errors. With the model parameters fixed, for every $q\ge3$ and all sufficiently small $\varepsilon\ge0$,

$$
R(q,\varepsilon)\asymp\max\{q^{-1},\varepsilon^{1/3}\},
\qquad R(q,\varepsilon)\le M-m .
$$

The comparison constants and the noise threshold may depend on the route, the reference interval, the lapse and slowness bands, and $p_0,c,K,A$. They are uniform in $q,\varepsilon$.

**Calibrating a pair of readings against the known background.** Choose a smooth nonnegative function $\psi$ compactly supported in $(-1,1)$ with $P=\int_{-1}^1\psi(u)\,du>0$. For $0<r\le\rho$ write $I_z=[z-r,z+r]$. Choose a center $x$ with $I_x\subset J$, so $I_x$ and $I_y$ are disjoint. Set

$$
d_z(s)=\kappa r\psi((s-z)/r),\qquad
p^{\pm}(s)=p_0\pm(d_x(s)-d_y(s)).
$$

Both bumps have integral $\kappa r^2P$, so both runs arrive at $T$. Fix $\kappa>0$ with $\kappa\rho\|\psi\|_\infty\le\min\{p_0-p_-,p_+-p_0\}$ and $\kappa\|\psi'\|_\infty\le A p_-^3$. Disjoint supports then give the required slowness and acceleration bounds for every such $x,r$.

Write $G(n,d)=F(n,p_0+d)-F(n,p_0-d)$, where $F(n,p)=\sqrt{n^2p^2-c^{-2}}$ is the kernel of the arrival reading $\tau_N(p)=\int_0^L F(N(s),p(s))\,ds$. A constant lapse $n$ on the target interval gives the calibration $H_r(n)=\int_{I_x}G(n,d_x(s))\,ds$. Translation preserves this integral, so the reference interval contributes the known term $-H_r(m)$ to the raw difference. Correcting the difference by $H_r(m)$ gives

$$
\Delta_x=\tau_N(p^+)-\tau_N(p^-)+H_r(m)
=\int_{I_x}G(N(s),d_x(s))\,ds .
$$

On the compact rectangle $[m,M]\times[p_-,p_+]$ the mixed derivative satisfies

$$
F_{np}(n,p)=\frac{np(n^2p^2-2c^{-2})}{(n^2p^2-c^{-2})^{3/2}},
\qquad 0<\lambda\le F_{np}(n,p)\le\Lambda .
$$

The positive lower bound follows from $mp_->\sqrt{2}/c$. For $d=d_x(s)\ge0$ we have $\partial_n G(n,d)=\int_{p_0-d}^{p_0+d}F_{np}(n,p)\,dp\ge2\lambda d$, giving $H_r'(n)\ge 2\lambda\kappa P r^2$. Pointwise monotonicity yields $H_r(\min_{I_x}N)\le\Delta_x\le H_r(\max_{I_x}N)$, so the exact inverse lies in the local range of the lapse.

Each raw reading has error at most $\varepsilon$, so the observed difference after background correction is within $2\varepsilon$ of $\Delta_x$. Clip this observation to $[H_r(m),H_r(M)]$ and apply $H_r^{-1}$ to obtain $\widehat n_x$. Clipping can only reduce the distance to the exact datum, and the lapse on $I_x$ differs from $N(x)$ by at most $Kr$. Hence

$$
|\widehat n_x-N(x)|\le Kr+\frac{\varepsilon}{\lambda\kappa P r^2}.
$$

For $\varepsilon>0$, fix $b>0$ and take $r=b\varepsilon^{1/3}$. Take the noise small enough that $r\le\min\{\rho,B/4\}$. Divide $J$ into $k=\min\{\lfloor q/2\rfloor,\lfloor B/(2r)\rfloor\}$ equal cells and use one pair of controls at each midpoint. Each cell contains its $I_x$, with $1\le k$ and $2k\le q$. Any remaining runs may use the baseline $p_0$. Extending each estimate to the points of $J$ nearest its midpoint adds at most $KB/(2k)$ to the error. Since $B/k\le C\max\{B/q,r\}$, this gives the stated upper bound. All estimates lie in $[m,M]$, so their uniform error is at most $M-m$. For $\varepsilon=0$, the preceding exact construction gives the same order after reducing its modulation amplitude to fit the fixed slowness band.

**Moving one peak to the next interval.** Take two adjacent intervals of length $r$ in $J$ with disjoint interiors, the first starting at $s_0$. Fix a smooth nonnegative function $\beta$ compactly supported in $(0,1)$ with maximum one. Set $h(s)=a\beta((s-s_0)/r)$, where $a=\alpha r$ and $\alpha>0$ is fixed with $\alpha\|\beta'\|_\infty\le K$. For small enough $r$, we have $a\le M-m$. The admissible profiles $N_1(s)=m+h(s)$ and $N_2(s)=m+h(s-r)$ have identical arclength distributions of rates, while $\|N_1-N_2\|_{\infty,J}=a$.

For any admissible control $p$, subtract the common background reading $\tau_m(p)$ from each integral. Write $D(h,p)=F(m+h,p)-F(m,p)$ and pair the two contributions by translation to get

$$
\tau_{N_1}(p)-\tau_{N_2}(p)
=\int_{s_0}^{s_0+r}
\bigl[D(h(s),p(s))-D(h(s),p(s+r))\bigr]\,ds .
$$

The mixed derivative bound gives $|\partial_p D(h,p)|\le\Lambda h$. The acceleration cap gives $|p'|\le A p_+^3$, so the slownesses at the paired points differ by at most $A p_+^3 r$. Integrating over the interval of length $r$ gives $|\tau_{N_1}(p)-\tau_{N_2}(p)|\le\Lambda A p_+^3 a r^2=C r^3$ for every control, with $C=\Lambda A p_+^3\alpha$ independent of the number of readings.

For sufficiently small $\varepsilon>0$ take $r=(2\varepsilon/C)^{1/3}$. The coordinatewise midpoint of the exact reading vectors lies within $\varepsilon$ of each vector in every coordinate. An estimate from this common observation has uniform error at least $a/2$ on one profile. Zero errors are also admissible. For each predeclared set of controls in this band, the preceding Borsuk–Ulam construction gives two profiles with identical readings and yields a lower bound of order $\min\{M-m,KB/q\}$. The larger of the two lower bounds matches the upper bound.

## Can feedback from earlier readings improve localization? {#ou-lapse-adaptive-budget-order}

`ARGUED` Keep the lapse range, slowness band and acceleration cap from the previous section. The $j$th control may depend on the first $j-1$ raw readings and must still give the same coordinate arrival. If each deterministic rule selecting a slowness function from the history is continuous into $L^1([0,L])$, the optimal worst-case uniform error with feedback remains $\Theta(\max\{q^{-1},\varepsilon^{1/3}\})$.

For exact readings, bounded partial derivatives on the compact timelike range give

$$
|\tau_N(p)-\tau_{\widetilde N}(\widetilde p)|
\le C\bigl(L\|N-\widetilde N\|_\infty+\|p-\widetilde p\|_1\bigr).
$$

The first reading is continuous in the profile. Whenever the preceding $j-1$ readings are continuous, so are the selected slowness and the $j$th reading. Thus the full vector of $q$ readings is continuous on the boundary of the cube of bump translations used above. The Borsuk–Ulam antipodes give the same reading history and profile separation $\Omega(q^{-1})$. The shared history also selects the same controls.

The noise lower bound allows any deterministic selection rule. In the construction that translates a bump between adjacent intervals, the two exact readings differ by at most $Cr^3$ for every admissible control. If $Cr^3\le2\varepsilon$, report their midpoint at each step. The two profiles have the same history, so the next control is shared and each error stays within the allowed bound. The resulting common transcript gives the uniform error lower bound $\Omega(\varepsilon^{1/3})$. The preassigned controls already attain the matching upper bound and are constant functions of the history.

### An exact-data lower bound for arbitrary deterministic feedback {#ou-lapse-unrestricted-adaptive-lower}

`ARGUED` Even if the control rule can jump as the reading history varies, $q\ge1$ exact readings can leave two different peak positions indistinguishable. Set $n=2^q$ and divide $J$ into $n$ cells of width $\ell=B/n$ with centers $s_i$. Use the bump $\beta$ and $D=\|\beta'\|_\infty$ from the fixed-control construction, now taking parameters in the whole closed cube $X=[-1,1]^n$. Set

$$
a_n=\min\{M-m,KB/(Dn)\},\qquad
N_x(s)=m+a_n\sum_{i=1}^n\beta\!\left((s-s_i)/\ell-x_i/4\right).
$$

Each peak stays in its cell and its absolute slope is at most $a_nD/\ell\le K$. Translation preserves the arclength distribution of rates in each cell, so all profiles agree on the entire constant-speed sweep. If $x_i=-1$ and $z_i=1$, at $s_i-\ell/4$ the two profiles take the values $m+a_n$ and $m$, respectively. Both range in $[m,m+a_n]$, so $\|N_x-N_z\|_{\infty,J}=a_n$.

Fix any deterministic rule. The parameters giving a particular history of exact readings form its fiber $H$. The empty history has fiber $X$. On each $H$ the rule selects a single slowness $p$. Translation makes $N_x$ continuous in $x$ in the uniform norm, so the preceding reading estimate makes the next reading $f(x)=\tau_{N_x}(p)$ continuous on $H$. Fixing its value $t$ gives the next history fiber $f^{-1}(t)$. Starting from $X$ and taking these closed subsets successively shows that every history fiber is compact.

Suppose every terminal fiber misses at least one face of each opposite pair of $X$. By induction on the number $k$ of readings left, we show that $H$ has a finite relatively open cover whose members each miss at least one face of every pair and whose multiplicity is at most $2^k$ (the maximum number of members containing a point). For $k=0$ use $H$ itself. For $k>0$ fix $t\in f(H)$ and take the inductive cover of the compact fiber $f^{-1}(t)$, of multiplicity at most $d=2^{k-1}$. Cover the fiber by relative open balls whose closures each lie in an assigned cover member. Take a finite subcover and unite the closures assigned to each member to obtain a closed cover shrinking the original one.

Thicken the nonempty closed sets to open neighborhoods of a common radius in $H$. For small enough radius they still miss their chosen faces, and every intersection of $d+1$ neighborhoods stays empty. Otherwise points in a forbidden intersection at radii tending to zero have a subsequence converging to a point common to a closed set and its missed face, or to the same $d+1$ closed sets. There are only finitely many such intersections, including those with faces. Write $U_t$ for the union of the neighborhoods. The compact set $f(H\setminus U_t)$ misses $t$, so $t$ has an open interval neighborhood $V_t$ satisfying $f^{-1}(V_t)\subset U_t$.

Cover the real line by open intervals centered at $jh$ of radius $2h/3$, for $j\in\mathbb Z$. Choose $2h$ smaller than a Lebesgue number of the cover $\{V_t\}$ on the compact set $f(H)$. Only finitely many grid intervals meet $f(H)$, the part of each in $f(H)$ lies in an assigned $V_t$, and each real number belongs to at most two grid intervals. Intersect the preimage of each grid interval with the individual neighborhoods making up its assigned $U_t$. These sets cover $H$, preserve the missed faces and have multiplicity at most $2d=2^k$.

At the empty history this gives multiplicity at most $2^q=n$, contradicting the Lebesgue cube covering lemma. To see why, assign each cover member a vertex lying on every face that member meets. Each coordinate has at most one prescribed sign, so such a vertex exists. Weight each member $E$ by the distance from $x$ to $X\setminus E$ and divide by the sum of these distances, which is positive everywhere. Use this continuous partition of unity to average the assigned vertices. The resulting continuous map $g:X\to X$ sends each face into itself. For any $y\in(-1,1)^n$, clamp each coordinate of $x+y-g(x)$ to $[-1,1]$. By Brouwer's fixed point theorem this continuous self-map has a fixed point $x$. A boundary coordinate $x_i=\pm1$ would give $g_i(x)=x_i$, so after clamping that coordinate would equal $y_i$ instead. Thus the fixed point is interior, clamping is inactive there, and $g(x)=y$. The image therefore contains the whole interior. Yet multiplicity at most $n$ allows at most $n$ positive weights at each point, putting the image in a finite union of convex hulls of at most $n$ vertices. Each hull has dimension at most $n-1$, so their finite union has empty interior.

Some terminal fiber therefore meets both faces of an opposite pair. A point from each face in that fiber gives the same readings and controls, with profiles separated by $a_n$. The earlier angular cutoffs realize this pair on the two tracks in one smooth static field. The triangle inequality gives uniform error at least $a_n/2$ on one profile for every estimator. Let $R_{\mathrm{ad}}(q,\varepsilon)$ denote the optimal worst-case uniform error over all deterministic feedback rules. Zero noise is always admissible, and $a_n\ge 2^{-q}\min\{M-m,KB/D\}$. Combining this with the preceding midpoint noise bound and the fixed-control upper bound gives, for $q\ge3$ and all sufficiently small $\varepsilon\ge0$,

$$
c_1\max\{2^{-q},\varepsilon^{1/3}\}
\le R_{\mathrm{ad}}(q,\varepsilon)
\le c_2\max\{q^{-1},\varepsilon^{1/3}\}.
$$

The constants $c_1,c_2>0$ and the noise threshold depend only on the previously fixed parameters. For exact readings these bounds leave the optimal dependence on $q$ for arbitrary deterministic feedback undetermined.

### Encoding peak positions in a single arrival reading {#ou-lapse-dyadic-slot-feedback}

`ARGUED` Suppose each peak has three possible positions. Once its height is known, we can assign a slowness to each position so that the final arrival reading records the positions of all the peaks under study. Keep the prescribed static lapse model and read one exact arrival proper time per run. Divide $J$ from left to right into blocks of length $\ell_j=B2^{-j}$ for $j=1,2,\ldots$. Divide block $j$ into three equal slots $I_{jr}$, $r=0,1,2$. On the middle half of each slot draw a triangular tent $\phi_{jr}$ with height one at the midpoint and zero at both ends. Extend it by zero. The three tents in a block are translates. In block $j$ the profile is $m+a_j\phi_{j r_j}$, with unknown slot $r_j$ and height $0\le a_j\le h_j=H2^{-j}$. Give an empty block the slot number $r_j=0$.

Fix $0<H\le\min\{M-m,KB/12\}$. From the peak to either end of its base the horizontal distance is $\ell_j/12$, so the absolute slope is at most $12h_j/\ell_j\le K$. Keeping the first $n$ tents and setting the rest of the route to its background value $m$ gives a continuous piecewise linear profile with this Lipschitz bound on the whole route. The largest omitted height is at most $h_{n+1}$. The uniform limit therefore has the same bound through the accumulation point.

Make a baseline run at $p_0=T/L$. In each slot of the first $n$ blocks fix a smooth cutoff $\chi_{jr}$ between zero and one, compactly supported in the slot and equal to one across the tent's base. Fix a smooth nonnegative bump $b$ of integral one in the reference interval where the lapse is known to equal $m$. To increase the slowness by $d_{jr}\in[0,d_n]$ on each tent, use

$$
w=\sum_{j=1}^n\sum_{r=0}^2 d_{jr}\chi_{jr},\qquad
p=p_0+w-b\int_0^L w(s)\,ds .
$$

The reference interval gives back exactly the coordinate time spent on the increases, so every run takes time $T$. For fixed $n$ there are finitely many cutoffs. Thus $\|p-p_0\|_\infty$ and $\|p'\|_\infty$ are each bounded by $d_n$ times a constant depending only on these cutoffs and $b$. Choose $d_n>0$ in advance so the first bound is at most $\min\{p_0-p_-,p_+-p_0\}$ and the second is at most $A p_-^3$. Every choice of shifts then lies in the prescribed slowness band and obeys $|p'|/p^3\le A$.

Take the difference from the baseline reading and subtract the same difference computed for the constant lapse $m$. This cancels the reference interval and every stretch with no peak. Peaks beyond block $n$ also cancel because their slowness is unchanged. We can calibrate the contribution of any occupied slot using its translate in slot zero, giving

$$
\begin{aligned}
D_N(p)&=\tau_N(p)-\tau_N(p_0)-\tau_m(p)+\tau_m(p_0)
       =\sum_{j=1}^n G_j(a_j,d_{j r_j}),\\
G_j(a,d)&=\int_{I_{j0}}\int_0^{a\phi_{j0}(s)}\int_0^d
             F_{np}(m+x,p_0+t)\,dt\,dx\,ds .
\end{aligned}
$$

The triple integral takes the increments of the kernel $F$ in both lapse and slowness. The slow-band condition $mp_->\sqrt{2}/c$ gives $F_{np}>0$ throughout the integral. Thus $G_j$ is continuous and strictly increasing in either argument whenever the other is positive. It vanishes when either argument is zero.

Now make one run per block, shifting all three slots of that block by $d_n$ and leaving the other blocks at baseline. Its corrected reading $g_j=G_j(a_j,d_n)$ uniquely determines $a_j$. If the first $n$ heights all vanish, their profiles are already known. Otherwise set $\eta=\tfrac12\min_{j:g_j>0}g_j$. For the final run choose the three shifts in each occupied block to give

$$
G_j(a_j,d_{jr})=\eta\,r\,3^{-j},\qquad r=0,1,2 .
$$

Each target lies in $[0,g_j]$, so continuity and strict monotonicity give a unique shift in $[0,d_n]$. Use zero shifts in empty blocks. The final reading gives the finite ternary expansion $D_N(p)/\eta=\sum_{j=1}^n r_j3^{-j}$. For example, three blocks with slot numbers $2,0,1$ give $2/3+0/9+1/27=19/27$. In general, multiply by $3^n$ and write the resulting integer in base three with exactly $n$ digits, padding on the left with zeros. Its digits recover the slots in order. One baseline run, $n$ height readings and at most one final reading recover the first $n$ block profiles exactly. With $q\ge3$ readings take $n=q-2$ and estimate the rest by $m$. The worst uniform error is at most $h_{n+1}=H2^{1-q}$.

A schedule fixed in advance can use the same baseline and two runs per block. The first shifts all three slots by $d_n$ to measure the height. The second again changes only that block, shifting its slots by $0,d_n/2,d_n$ in order. For a positive height the three possible corrected readings are strictly increasing, so the reading identifies the slot. This recovers $n$ blocks in $1+2n$ runs. Taking $n=\lfloor(q-1)/2\rfloor$ gives an error of order at most $2^{-q/2}$.

Why does selecting controls continuously from the readings give the same rate? On the plane $V=\{v\in\mathbb R^3:\sum_r v_r=0\}$, the difference between the largest and smallest coordinate is a norm. In $V^n$ take the unit sphere $\max_j(\max_r u_{jr}-\min_r u_{jr})=1$. Radial rescaling identifies it with $S^{2n-1}$ and preserves antipodes. Let $t_j$ be the median of the $j$th triple. Give slot $r$ in that block height $h_j\max\{u_{jr}-t_j,0\}$, and set the profile to $m$ beyond block $n$. At most one coordinate exceeds the median, so these profiles belong to the class and vary continuously in the uniform norm. At $-u$ the median changes to $-t_j$. The difference of the two profiles at the marked peak of slot $r$ is therefore $h_j(u_{jr}-t_j)$. In some block the extreme coordinates differ by one, so at least one is at distance $1/2$ or more from the median. The antipodal profiles are thus separated by at least $h_n/2$.

If each control depends continuously on the history in $L^1([0,L])$, the earlier reading estimate gives, one reading at a time, a continuous map from this sphere to $\mathbb R^q$. For $q\le 2n-1$, Borsuk–Ulam gives two antipodal profiles with identical readings, padding the map with zero coordinates if needed. Their common estimate has error at least $h_n/4$ on one of them. Taking $n=\lfloor q/2\rfloor+1$ and using the fixed schedule above gives the optimal worst-case error $\Theta(2^{-q/2})$ for both fixed and continuously selected controls on this class.

An unrestricted deterministic rule can make the jump used in the final run. As one positive height tends to zero with another peak present, $\eta$ can tend to zero and then jump back to a positive value when the block becomes empty. If $k$ is the last occupied block among the first $n$, the minimum spacing of attainable corrected readings is $\eta\,3^{-k}$. All code values are integer multiples of this spacing, and changing digit $k$ from zero to one attains it. The spacing can be arbitrarily small. The resulting $O(2^{-q})$ upper bound relies on exact readings. The preceding lower bound for the full class uses peaks that can translate. The improvement here concerns the three-slot profiles. The optimal exact-data rate for arbitrary deterministic feedback on the full Lipschitz class remains open.
