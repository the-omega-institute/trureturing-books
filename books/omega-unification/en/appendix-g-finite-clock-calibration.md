# Calibrating a Clock from Splits and Angular Speed

[Additivity of the orthogonal clock](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## Calibration from finitely many splits {#ou-clock-discrete-splits}

`ARGUED` Fix $L>0$ and an integer $M\ge2$, and put $d=L/M$. Let $F_k$ be the clock readings on the grid $kd$, $0\le k\le M$, with $F_0=0$. If all splits with $i+j\le M$ have error at most $\varepsilon$, the sharp guarantee for the best uniform grid fit is $\varepsilon(1-2/(2M-1))$. The pairwise bound uses $\gcd(i,j)$ in units of $d$. Distinct positive indices have $i+j\le2M-1$, so the largest admissible bound is at $(M-1,M)$. It is attained by $F_0=0$, $F_k=\varepsilon$ for $0<k<M$ and $F_M=3\varepsilon$.

For tests using one unit leg, suppose $|F_{k+1}-F_k-F_1|\le\varepsilon$ for every $1\le k<M$, and write $e_k=F_{k+1}-F_k-F_1$. Then $jF_i-iF_j=(j-i)\sum_{k<i}e_k-i\sum_{i\le k<j}e_k$. Choosing opposite extremal signs on the two blocks attains the bound for each pair, with $F_1=\varepsilon$ giving nondecreasing readings. The resulting worst possible best grid fit has error

$$
\varepsilon\max_{1\le i<M}\frac{(M-i)(2i-1)}{M+i}.
$$

The maximum in the larger index occurs at $j=M$. The remaining index lies on either side of $\sqrt{2M^2+M}-M$, subject to the grid bounds. For $\varepsilon>0$, the error divided by $\varepsilon M$ tends to $6-4\sqrt2$. [Sharp grid fits and interpolation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291363765)

## The constant-speed clock on a finite band {#ou-clock-constant-speed-band}

`ARGUED` At constant angular speed $v>0$, the elapsed time in logarithmic coordinate is $f(x)=\arccos(e^{-x})/v$. Its uniform composition defect on $x+y\le L$ is exactly $\varepsilon_L=2f(L/2)-f(L)$ by strict concavity. For this concave reading the pairwise fitting objective increases with the larger coordinate $y$, so its largest value uses $y=L$. The optimal slope is $K=f'(x_*)$, where $x_*$ uniquely solves $(L+x_*)f'(x_*)=f(x_*)+f(L)$. The residual takes opposite extremal values at $x_*$ and $L$.

Set $s=\sqrt2-1$. As $L\downarrow0$, the optimum satisfies $x_*/L\to s^2$, and its uniform error is

$$
E_L=\frac{\sqrt{2L}}v\left[\frac{s}{2}+\frac{s^2}{12}L+O(L^2)\right].
$$

Substituting $x=tL$ and expanding $\arccos(e^{-x})$ gives the leading objective $(\sqrt t-t)/(1+t)$, whose maximum at $t=s^2$ stays nondegenerate. The first correction there is $s^2/12$. Since $\varepsilon_L\sim s\sqrt{2L}/v$, the ratio $E_L/\varepsilon_L$ tends to one half. [Attaining slope and asymptotic coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291074910)

## Reference readings with an unknown noise law {#ou-orthogonal-unknown-noise-reference}

Zero-increment references extend the signed-arc comparison to an instrument with an unknown noise law. [Reference readings with a Gaussian instrument](appendix-a-two-shape-tangent-clocks.md#ou-orthogonal-variance-reference-clock)

`ARGUED` Keep the signed one-arc and two-orthogonal-leg preparations, with lengths $\ell_1,\ell_2>0$ and sign-disagreement probability $0<q\le1$. The one-arc signal $X_1$ has equal masses at $\pm\epsilon(\ell_1+\ell_2)$. The two-leg signal $X_2$ splits total mass $1-q$ on those points and total mass $q$ on $\pm\epsilon(\ell_1-\ell_2)$. Coincident atoms are added. Within each experiment the same unknown symmetric noise law $\nu$ with second moment at most $V>0$ supplies independent noise to $n$ signal readings and supplies $m$ independent zero-increment references. The two worst error probabilities each range over the allowed instrument laws. Write $R_{n,m}(\epsilon)$ for the smallest achievable maximum of those errors, allowing randomized tests.

For sufficiently small $\epsilon$ and positive $n,m$, constants $c,C>0$ depending on the fixed preparation and $V$ give
$$
\frac14e^{-C\epsilon^4\min(n,m)}
\le R_{n,m}(\epsilon)
\le \min\left(\frac12,\exp\left[-\frac{c\epsilon^4}{1/n+1/m}\right]\right).
$$

Set $t=1/\sqrt V$. For $Z$ drawn from $\nu$, the cosine mean $\phi_\nu(t)$ is at least $1-t^2\mathbb E Z^2/2\ge1/2$. Put $f_j=\mathbb E\cos(tX_j)$. The gap is $f_2-f_1=2q\ell_1\ell_2t^2\epsilon^2+O(\epsilon^4)$, and the signal cosine mean is $\phi_\nu(t)f_j$. Subtract $(f_1+f_2)/2$ times the reference cosine mean from the signal cosine mean, using sample means for both. The expectation on either hypothesis has the appropriate sign and absolute value at least $(f_2-f_1)/4$. Hoeffding's inequality for the independent bounded readings gives the upper bound.

For the lower bound, let $G$ be Gaussian with variance $V/2$ and let $p_j$ be the density of $G+X_j$. A common instrument law $G$ makes only the $n$ signal readings informative. Another pair of experiments uses instrument laws $G+X_2'$ and $G+X_1'$ respectively, with independent copies. Both are allowed at small $\epsilon$. The signal law is then the same convolution in both experiments. Only the $m$ reference readings are informative. To estimate the separation, let $g$ be the density of $G$, $\sigma^2=V/2$, and $W_j=X_j/\epsilon$ for $\epsilon>0$. An independent copy $W_j'$ gives
$$
\int (p_j/g-1)^2g
=\mathbb E\exp(\epsilon^2W_jW_j'/\sigma^2)-1
=O(\epsilon^4).
$$
The linear term vanishes by centering, and Jensen's inequality bounds $p_j/g$ below by $\exp(-\epsilon^2\mathbb E W_j^2/(2\sigma^2))$. Thus $D_{\mathrm{KL}}(p_1\Vert p_2)\le\int(p_1-p_2)^2/p_2=O(\epsilon^4)$. Additivity and the testing bound $\max(\text{two errors})\ge e^{-D_{\mathrm{KL}}}/4$ give the lower bound using the smaller informative batch.

If either batch is absent, these constructions make the observed laws equal for sufficiently small $\epsilon$, and the risk is $1/2$. Uniform consistency as $\epsilon\to0$ is equivalent to $\epsilon^4\min(n,m)\to\infty$. With the frozen RH input in [@thm-ou-ch03-imported-rh], the actual zero height $\gamma$ gives $\epsilon=2\arctan(1/(2\gamma))\asymp\gamma^{-1}$. For this preparation a fixed sufficiently small target error requires order $\gamma^4$ readings in each batch.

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
