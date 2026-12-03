# Calibrating a Clock from Splits and Angular Speed

[Additivity of the orthogonal clock](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## Calibration from finitely many splits {#ou-clock-discrete-splits}

`ARGUED` Fix $L>0$ and an integer $M\ge2$, and put $d=L/M$. Let $F_k$ be the clock readings on the grid $kd$, $0\le k\le M$, with $F_0=0$. If all splits with $i+j\le M$ have error at most $\varepsilon$, the sharp guarantee for the best uniform grid fit is $\varepsilon(1-2/(2M-1))$. The pairwise bound uses $\gcd(i,j)$ in units of $d$. Distinct positive indices have $i+j\le2M-1$, so the largest admissible bound is at $(M-1,M)$. It is attained by $F_0=0$, $F_k=\varepsilon$ for $0<k<M$ and $F_M=3\varepsilon$.

For tests using one unit leg, suppose $|F_{k+1}-F_k-F_1|\le\varepsilon$ for every $1\le k<M$, and write $e_k=F_{k+1}-F_k-F_1$. Then $jF_i-iF_j=(j-i)\sum_{k<i}e_k-i\sum_{i\le k<j}e_k$. Choosing opposite extremal signs on the two blocks attains the bound for each pair, with $F_1=\varepsilon$ giving nondecreasing readings. The resulting worst possible best grid fit has error

$$
\varepsilon\max_{1\le i<M}\frac{(M-i)(2i-1)}{M+i}.
$$

The maximum in the larger index occurs at $j=M$. The remaining index lies on either side of $\sqrt{2M^2+M}-M$, subject to the grid bounds. For $\varepsilon>0$, the error divided by $\varepsilon M$ tends to $6-4\sqrt2$. [Sharp grid fits and interpolation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291363765)

## Calibrating the additive clock with three fixed gate addresses {#ou-native-prescribed-orthogonal-legs}

§38.18 of *Geometric Intuition of Quantum Computing* assigns the address $30030$ to conjugation by $r=(1+i+j+k)/2$, $14$ to conjugation by $s=(1+i-j-k)/2$, and $910$ to conjugation by $sr=(1+i-j+k)/2$. The direct action therefore reaches the signed endpoint of the two-step action. `ARGUED` Every ordered pair $0<a,b<\pi/2$ occurs as the leg angles of an exact right corner for these addresses when the real unit preparation may vary.

To see the full range, write the preparation as $Q=w+X$ and use coordinates $(k,i,j)$ for $X$. Set $D_1=1-\cos a$, $D_2=1-\cos b$. The conjugation axes for the three overlaps in the initial frame are $(1,1,1)/\sqrt3$, $(1,-1,-1)/\sqrt3$, and $(1,1,-1)/\sqrt3$. The second one is the axis of $r^{-1}sr$. Each overlap deficit is $3/2$ times the squared distance of $X$ from its axis. Put $X=(\ell,(m+z)/\sqrt2,(m-z)/\sqrt2)$ and set $p=-\sqrt{2/3}\ell+m/\sqrt3$, $q=\sqrt{2/3}\ell+m/\sqrt3$. The first two deficits are $3(p^2+z^2)/2$ and $3(q^2+z^2)/2$. Write $N=\|X\|^2$ and $D_3$ for the direct deficit. Then
$$
N=\frac98(p^2+q^2)+\frac34pq+z^2,\qquad
D_3=\frac32\left[N-\left(\frac{\ell}{\sqrt3}+\sqrt{\frac23}z\right)^2\right].
$$
The right-angle condition is $E=D_1+D_2-D_3=D_1D_2$. At $z=0$ we have $E=-3pq/2$. Hold $p^2+z^2=2D_1/3$ and $q^2+z^2=2D_2/3$. Start with $p<0<q$ at $z=0$. Move $z$ down to $-\sqrt{2\min(D_1,D_2)/3}$, switch the smaller square root through zero, and return $z$ to zero. Keep the other square root on its initial branch, including in the equal-deficit case. Then $q-p\ge0$ throughout and $\ell z\le0$.

Initially $E=\sqrt{D_1D_2}>D_1D_2$. The initial norm $N=3(D_1+D_2)/4-\sqrt{D_1D_2}/2$ is at most $\max(D_1,D_2)<1$. In fact, on dividing by the maximum, the bound follows from $3(1+h^2)/4-h/2\le1$ for $h=\sqrt{\min(D_1,D_2)/\max(D_1,D_2)}\in[0,1]$. If the path continues inside the unit ball, its final value is $E=-\sqrt{D_1D_2}$. If it first reaches $N=1$, the norm formula gives $1\le D_1+D_2-2z^2$, so $z^2<1/2$ and $\ell^2\le1$. Since $\ell z\le0$, the direct squared axial component is at most $1/3$. Then $D_3\ge1$ and $E\le D_1+D_2-1<D_1D_2$. Continuity gives the required corner at $N<1$. Use $w=\sqrt{1-N}$ to complete the preparation.

Consequently, if one nonnegative scalar reading depends only on the arc angle across preparations and is exactly additive at every such corner, this fixed gate comparison supplies every pair of positive logarithmic lengths. Writing $x=-\log\cos a$ turns the relation into ordinary addition. The resulting scalar clock is $Kx$, where $K\ge0$. This follows because a nonnegative additive function on positive arguments is monotone and its rational multiples determine all real arguments. For zero-ordinate calibration one may take classical RH as an input and restrict $a,b$ to the actual Cayley angles. The full-range rigidity uses the real preparation family just constructed. Proper time and frame transport retain their own observables.

## The constant-speed clock on a finite band {#ou-clock-constant-speed-band}

`ARGUED` At constant angular speed $v>0$, the elapsed time in logarithmic coordinate is $f(x)=\arccos(e^{-x})/v$. Its uniform composition defect on $x+y\le L$ is exactly $\varepsilon_L=2f(L/2)-f(L)$ by strict concavity. For this concave reading the pairwise fitting objective increases with the larger coordinate $y$, so its largest value uses $y=L$. The optimal slope is $K=f'(x_*)$, where $x_*$ uniquely solves $(L+x_*)f'(x_*)=f(x_*)+f(L)$. The residual takes opposite extremal values at $x_*$ and $L$.

Set $s=\sqrt2-1$. As $L\downarrow0$, the optimum satisfies $x_*/L\to s^2$, and its uniform error is

$$
E_L=\frac{\sqrt{2L}}v\left[\frac{s}{2}+\frac{s^2}{12}L+O(L^2)\right].
$$

Substituting $x=tL$ and expanding $\arccos(e^{-x})$ gives the leading objective $(\sqrt t-t)/(1+t)$, whose maximum at $t=s^2$ stays nondegenerate. The first correction there is $s^2/12$. Since $\varepsilon_L\sim s\sqrt{2L}/v$, the ratio $E_L/\varepsilon_L$ tends to one half. [Attaining slope and asymptotic coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291074910)

## Clock gaps, single gain and reconstruction thresholds on orthogonal detours

<a id="schedule-orthogonal-octant-clock-matching"></a>

**When can one orthogonal great-circle step and a detour of two orthogonal steps on $S^3$ finish with matching clocks?** `MODEL` Take the ultrastatic metric $ds^2=-dt^2+R^2d\Omega_3^2$ with unit light speed. In unit rotor coordinates put $p=1$, $q=i$ and $m=j$. Compare $p\to q$ with $p\to m\to q$ along minor great-circle arcs. Each leg joins orthogonal endpoints and has length $L=\pi R/2$. The two detour tangents at $m$ are also perpendicular. The common endpoints here are orthogonal to one another. The clocks leave the same event and arrive at $q$ at coordinate time $T$. Allow waiting and ideal speed changes, with forward travel along the guides and speed cap $0<w\le1$.

`ARGUED` Set $f(v)=v/(1+\sqrt{1-v^2})$, with $f(0)=0$. For a route of length $\ell$ and $T\ge\ell/w$, concavity gives the largest proper time $T\sqrt{1-(\ell/T)^2}$, attained at constant speed. The clock loss is $\int f(v)\,ds$, so the smallest proper time is $T-\ell f(w)$, attained at the cap with a wait for the remaining time. Varying the cruising speed continuously from the mean speed to the cap and filling the remaining time with a wait realizes every intermediate reading. Thus, provided the detour is feasible, $T\ge2L/w$, the clocks can match exactly when
$$
2 f(2L/T)\le f(w).
$$
The greatest possible direct-route loss must cover the least detour loss. With lightlike segments allowed and $w=1$, the threshold is $T\ge5L/2$. At equality the direct route requires a lightlike segment with zero proper time.

For a strictly timelike example take $T=10L/3$ and $w=12/13$. The detour cruises at $3/5$, while the direct route waits $9L/4$ and then travels at $12/13$. Both clocks read $8L/3$. Separately parallel transport a spatial unit vector for the round metric. Starting along $i$, it finishes along $-1$ on the direct leg and along $-j$ after traveling via $j$. These final pointers have Euclidean separation $\sqrt2$. A pointer starting along $k$ stays along $k$ on both paths. Thus a choice of measured direction decides whether the routes are distinguishable even with the same endpoint events and proper time.

<a id="schedule-arc-relative-detour-finite-order-trigram"></a>

**If two detours have identical speed histories, which rational midpoint alignments make their relative parallel transport return after finitely many repeats?** `MODEL` In the [round orthogonal-arc experiment](#schedule-orthogonal-octant-clock-matching), fix $p=1,q=i$ and choose unit intermediate points $m,n$ in $\operatorname{span}(j,k)$. Traverse each two-leg detour along its short great-circle arcs with the same speed schedule. Distance, laboratory time, proper time and every integrated speed-only reading agree. Denote spatial Levi–Civita transport via $m$ by $P_m$ and transport on the direct short arc by $D$, both from $T_pS^3$ to $T_qS^3$. Compare $P_n^{-1}P_m$ in the oriented basis $(i,j,k)$.

`ARGUED` The tangent to a great circle is transported along the arc, while constant vectors orthogonal to its plane stay fixed. Thus $D^{-1}P_m$ sends $i$ to $-m$, sends $m$ to $i$, and fixes their common perpendicular. This is a positive quarter turn about $a_m=m\times i$. Choose its spin lift $h_m=(1+a_m)/\sqrt2$. The scalar part of the relative lift $\bar h_n h_m$ is $(1+m\cdot n)/2$. If $m\cdot n$ is rational and the relative transport has finite order, $1+m\cdot n$ is the sum of a root of unity and its inverse. It is then a rational algebraic integer in $[0,2]$, hence one of $0,1,2$. Conversely, all three possibilities occur. For $m\cdot n=-1,0,1$ the vector transport has order $2,3,1$ respectively, and the chosen lift has order $4,6,1$. Every other rational dot product gives infinite order.

For $m=j,n=k$ the lift is $\bar h_k h_j=(1-j)(1-k)/2=(1+i-j-k)/2$, a trigram rotor of §38.18. Its conjugation action is the native bilateral gate with identical left and right factors. The vector frame returns after three repeats. The cube of this signed lift is $-1$ and its sixth power is $1$. The calculation uses the round spatial connection. Repeats use the same reference frame and loop orientation. [Native gates of §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

<a id="schedule-arc-one-clock-complete-range-threshold"></a>

**When does a single adjustable rate detector suffice to identify the detour at fixed duration and speed cap?** `MODEL` Keep the [orthogonal-arc routes](#schedule-orthogonal-octant-clock-matching) of lengths $L,2L$ and their common laboratory duration $T$. Let $0<w<1$ be the speed cap and $r=L/(Tw)\in(0,1/2]$. Fix one gain $0<\lambda\le1$ and measure the time average $A=\langle\sqrt{1-\lambda v^2}\rangle$. At $\lambda=1$ this gives the ratio of proper time to laboratory duration.

`ARGUED` Write $F(v)=1-\sqrt{1-\lambda v^2}$. This function is strictly convex on $[0,w]$ with $F(0)=0$. For a route with mean speed $b$, the full range of the loss $1-A$ is $[F(b),(b/w)F(w)]$. Constant speed attains the lower endpoint, while waiting and traveling at the cap attain the upper one. Mixing the two speed distributions preserves mean speed $b$. Hence the two sets of readings are disjoint exactly when $F(2rw)>rF(w)$. Put $u=1-\sqrt{1-\lambda w^2}$. Squaring with $1-ru>0$ and simplifying gives
$$
r>\frac{2}{5+3\sqrt{1-\lambda w^2}}.
$$
The strict inequality gives a positive gap $F(2rw)-rF(w)$ between the nearest readings. At equality the two closed intervals touch.

The threshold increases strictly with $\lambda$ and tends to $1/4$ as $\lambda\downarrow0$. Thus a single preselected gain can distinguish all admissible schedules exactly when $L/(Tw)>1/4$. For example, at $w=12/13,\ T=10L/3$ we have $r=13/40$, and the proper-time intervals meet at one endpoint. Every $0<\lambda<1$ gives disjoint intervals. This conclusion covers the entire class of speed schedules on the guides with the specified common spatial endpoints.

<a id="mirror-arc-clock-optimal-single-gain-gap"></a>

**Which gain gives a single rate detector the largest margin against readout error?** `MODEL` In the [one-detector experiment](#schedule-arc-one-clock-complete-range-threshold), put $r=L/(Tw)$ for single-arc length $L$, common duration $T$, and speed cap $0<w<1$. Assume $1/4<r\le1/2$ so some setting separates the complete classes of schedules. Read $T^{-1}\int_0^T\sqrt{1-\lambda v^2}\,dt$ and put $x=\lambda w^2$. The signed gap between the two loss intervals is
$$
G(x)=1-\sqrt{1-4r^2x}-r(1-\sqrt{1-x}).
$$

`ARGUED` The derivative has the sign of $4r\sqrt{1-x}-\sqrt{1-4r^2x}$. Both quantities being compared are nonnegative. Squaring leaves one possible turning point $x_0=(16r^2-1)/(12r^2)$, with $G$ increasing to its left and decreasing to its right in the admissible range. The gain maximizing the worst-case gap is therefore $\lambda_*=\min(1,x_0/w^2)$. For $x_0\le w^2$ the maximum simplifies to $1-r-(\sqrt3/2)\sqrt{1-4r^2}$. For $x_0>w^2$ the proper-time setting $\lambda_*=1$ gives the maximum $G(w^2)$.

At $w=12/13,\ T=10L/3$ the proper-time intervals touch. The optimum auxiliary setting is $\lambda_*=23/36$, giving the exact gap $(27-3\sqrt{77})/40$. Admissible routes attain both nearest readings. Absolute error strictly below half the gap allows reliable classification, while errors equal to half the gap permit identical observations for the two classes.

<a id="schedule-arc-finite-gain-speed-reconstruction-bound"></a>

**At fixed duration, how can one choose finitely many gains and convert their reading errors into an arc-length error?** `MODEL` Let $\mu$ be the laboratory speed distribution with $0\le v\le w<1$ and $w>0$. At rational settings $\lambda=jh,\ j=1,\ldots,N$, read the normalized loss $D(\lambda)=1-\int\sqrt{1-\lambda v^2}\,d\mu(v)$. The value $D(0)=0$ is known. Take $h>0$ and $Nh\le1$. Write $1-\sqrt{1-x}=\sum_{k\ge1}b_kx^k$, where $b_k>0$ and $\sum b_k=1$. Estimate $\int v^{2i}d\mu$ by the forward difference $\Delta_h^iD(0)/(i!\,b_i h^i)$ for $1\le i\le N$.

`ARGUED` Define $T_k(\cos\theta)=\cos(k\theta)$ and truncate the Chebyshev expansion of $|y|$ at
$$
P_N(y)=\frac2\pi+\frac4\pi\sum_{k=1}^N\frac{(-1)^{k+1}T_{2k}(y)}{4k^2-1}=\sum_{i=0}^N a_i y^{2i}.
$$
The coefficients are the cosine series of $|\cos\theta|$. Using $|T_{2k}|\le1$ and summing the telescoping tail gives $||y|-P_N(y)|\le 2/[\pi(2N+1)]$ for $|y|\le1$. Substitute the estimated moments into $w\int P_N(v/w)d\mu(v)$ to obtain a mean speed estimate $\widehat m$. If each measured loss has absolute error at most $\epsilon$, then
$$
|\widehat m-\textstyle\int v\,d\mu|\le
\frac{2w}{\pi(2N+1)}+
\sum_{i=1}^N \frac{|a_i|\,w^{1-2i}2^i}{i!b_i h^i}
\left[(ihw^2)^{i+1}+\epsilon\right].
$$
At nodes $jh$ with $j\le i$ the tail of the degree-$i$ Taylor polynomial for the loss is bounded by $(ihw^2)^{i+1}$. The difference coefficients have absolute sum $2^i$, annihilate powers below $i$, and send $\lambda^i$ to $i!h^i$.

At known duration $T$, the arc-length estimate $T\widehat m$ has absolute error bounded by $T$ times the displayed right-hand side. For lengths $L$ and $2L$, choose $N$, a sufficiently small rational $h$, and a readout tolerance $\epsilon$ in that order so the mean-speed error bound is below $L/(2T)$, equivalently the arc-length error bound is below $L/2$. The mean speed threshold $3L/(2T)$ then classifies the routes. Increasing $N$ reduces the first term. At fixed $N$, the difference truncation error tends to zero linearly in $h$, while high-order noise factors grow as $h^{-i}$. These parameters determine the required measurement precision.
