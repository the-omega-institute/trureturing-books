# The Cubic Seam of a Common Proper Clock

## The cubic defect of the common proper clock {#native-s-arc-clock-cubic}

**MODEL / ARGUED / CERT.** Compare the symmetric zero–$\pi$ S arc and the outer semicircle in their Hopf chart, using the standard connection and the static spacetime metric $-dt^2+g_{a,b}$. Set $m=R^2>0$, $C=1+m$, and $k=b/a>0$. Use the common plane-speed schedule $s=vt$, $v>0$, with seam $s_0=\pi/2$. Take the outer horizontal lift as coherent reference. Assume equality of the coherent phases and cumulative proper clocks at every time in a timelike neighborhood of the seam. The common clock is $C^2$ there exactly at $k^2=m+2$. At that metric its right-minus-left third derivative jump is
$$
 [\tau''']=-\frac{16a^2v^4m^2(m+2)}{\sqrt{1-a^2v^2m}}<0.
$$
The equality of cumulative clocks therefore leaves a third-order defect at the join. [Hopf tracks of the equal-clock paths](appendix-a-hopf-fiber-clocks.md#ou-s-arc-ordered-hopf-tracks)

### Forced phase and clock jets

Set $x=s-s_0$ and divide chart positions by $R$. The three expressions for the outer, incoming, and outgoing arcs are $o=i e^{-ix}$, $\ell=(e^{-2ix}-1)/2$, and $r=(1-e^{2ix})/2$. The chart connection is $A_z=\operatorname{Im}(\bar z z')/(1+|z|^2)$ for the unscaled positions. Put $N=1+\bar z_O z_S$. The relative horizontal phase is $P=\arg N+\int(A_O-A_S)\,ds$. On the two sides, the expressions for $N$ are $1-m\sin x$ and $1-(im/2)(e^{ix}-e^{3ix})$. The inner connection is $\mp m\sin^2x/(1+m\sin^2x)$ on the incoming and outgoing legs, and the outer connection is $-m/C$. Thus $P'(0)=-m/C$, $P''(0-)=0$, $P''(0+)=-4m$, $P'''(0-)=2m$, and $P'''(0+)=-2m(6m+1)$.

For real fiber angles $\chi_O,\chi_S$ put $X_O=-k\chi_O'$, $X_S=-k\chi_S'$, $g=-kP'$, and $D=m((1+m\sin^2x)^{-2}-C^{-2})$. Phase equality gives $X_O-X_S=g$. Equality of the positive proper-clock rates gives $X_O^2-X_S^2=D$. Hence $X_O=(g+D/g)/2$ and $X_S=(-g+D/g)/2$. Since $g(0)=km/C>0$, these formulas give local controls by integration, with timelikeness for sufficiently small $v$.

The common normalized squared spatial speed is $B=m/C^2+X_O^2$. At the seam $D_0=m^2(m+2)/C^2$, $D'=0$, $D''=-4m^2$, and $g'_-=0,\ g'_+=4km$. Direct differentiation gives
$$
 [B']=\frac{2m^2}{C}\left(k^2-\frac{(m+2)^2}{k^2}\right).
$$
The rate $\tau'=\sqrt{1-a^2v^2B}$ is continuous, and equality of its one-sided first derivatives is equivalent to $[B']=0$, or $k^2=m+2$.

At this value $B_0=m$, $D_0=g_0^2$, $X_O(0)=g_0$, and $X_O'(0\pm)=0$. At zero the coefficient of $g''$ vanishes in $X_O''$. The remaining formula is
$$
 X_O''=\frac{D''}{2g_0}+\frac{D_0(g')^2}{g_0^3},\qquad
 [B'']=2g_0[X_O'']=32m^2(m+2).
$$
The chain rule for the rate proves the stated jump. The outer control has $[\chi_O''']_t=-16v^3m(m+1)$ and the inner has $[\chi_S'']_t=4mv^2$.

### What a physical rescheduling can change

For a new physical schedule $s=\eta(u)$ with $\eta$ increasing and $C^3$, write $\nu=\eta'(0)>0$ at the seam. The new proper-clock rate is $\sqrt{1-a^2(\eta')^2B(\eta)}$. Product differentiation gives the same cubic jump with $v$ replaced by $\nu$. At $k^2=m+2$ there is also a $C^2$ schedule that makes this clock affine. Choose a constant spatial speed $w\in(0,1)$ and set $u(s)=(a/w)\int_{s_0}^{s}\sqrt{B(r)}\,dr$. Its inverse has
$$
 [\eta''']=-16\nu^3m(m+2),\qquad \nu=\frac{w}{a\sqrt m}.
$$
Thus an affine common clock in this construction comes with a nonzero jump of the schedule's third derivative.

### Smooth relative phase calibration

Suppose equality of the reported phases uses $P+\psi$ with a smooth relative bias $\psi$. A scalar reference phase applied to both comparisons cancels in their difference. A relative bias enters the two control equations through $g=-k(P'+\psi')$. At the exceptional metric, impose $\psi'(0)=0$ so the second-order matched clock remains in force. The sided slopes of $g$ are then $-k\psi''(0)$ and $4km-k\psi''(0)$. The resulting squared-speed jump is
$$
 [B'']=16k^2m(2m-\psi''(0)).
$$
With the standard clock rate, this yields $[\tau''']=-a^2v^4[B'']/(2\sqrt{1-a^2v^2m})$. The negative cubic jump persists for $\psi''(0)<2m$ and vanishes at $\psi''(0)=2m$.

An analytic relative bias can make the whole outer speed, and hence the common clock, analytic. Let $g_-^0,g_+^0$ denote the analytic extensions of the unbiased branches and put $\delta=g_+^0-g_-^0$. The positive analytic functions
$$
 g_\pm=\tfrac12\left(\sqrt{\delta^2+4D}\pm\delta\right)
$$
have difference $\delta$ and product $D$ in a seam neighborhood. Thus $\lambda=g_--g_-^0=g_+-g_+^0$ is one analytic shift on both branches. Use $\psi'=-\lambda/k$. Then $X_O=\sqrt{\delta^2+4D}/2$ and $B$ are analytic. The inner control still has $[X_S']=-\delta'(0)=-4km$, so $[\chi_S'']_t=4mv^2$.

At the exceptional metric the analytic construction satisfies $\psi'(0)=0$ and $\psi''(0)=2m$. Adding a constant to set $\psi(0)=0$ makes its phase amplitude quadratic in the width of a short seam window. Analytic gluing of the clock implies equality of the positive outer controls on the two analytic extensions, so $\delta(1-D/(g_+g_-))=0$. Since $\delta'(0)=4km>0$, the product $g_+g_-=D$ is forced. The positive pair above is unique, hence so is $\psi$ up to its additive constant. Differentiating the common shift gives $\psi'''(0)=2m(m^2+m-3)/(m+2)$ at the exceptional metric. When this is nonzero, a uniform bound $|\psi''|\le 2m$ on a two-sided neighborhood rules out the analytic construction, even though $\psi''(0)=2m$ cancels the cubic jet.

The inner fiber angle detects the seam for any smooth relative bias on the positive branch. Write $q=D_0/g(0)^2>0$. The common $D$ and the smooth bias give $[g']=4km$ and hence
$$
 [\chi_S'']_t=2mv^2(1+q),\qquad [\chi_O'']_t=-2mv^2(1-q).
$$
Their difference $[(\chi_O-\chi_S)'']_t=-4mv^2$ is independent of the bias and the metric ratio. The inner jump alone is greater than $2mv^2$. A positive $C^2$ physical rescheduling replaces $v$ by the seam speed $\nu$, since the first derivatives of both angles in $s$ are continuous. At the analytic clock calibration $q=1$, and the entire second-order angle jump occurs on the inner arm.

### Five readings and a sharp noise rate

In the scalar readout problem, the seam is registered at zero and the clock $f$ is $C^2$ with one-sided fourth derivative bounded by $M$. Let $J=[f''']$. The estimator from five readings is
$$
 \widehat J=\frac{3}{2h^3}\bigl(f(2h)+f(-2h)-4f(h)-4f(-h)+6f(0)\bigr).
$$
It is exact on the space of $C^2$ piecewise cubics. On each side, the fourth-derivative remainder has nonnegative kernel $((2h-r)_+^3-4(h-r)_+^3)/6$ of integral $h^4/2$. Thus the bias is at most $3Mh/2$. If each reported scalar can err by at most $\varepsilon$, the total bound is $3Mh/2+24\varepsilon/h^3$. Taking $h=(48\varepsilon/M)^{1/4}$ gives error at most $2\cdot48^{1/4}M^{3/4}\varepsilon^{1/4}$ when the five sites fit in the window.

Five point values are necessary for exact deterministic adaptive recovery on this model without other known clock jets. Run a four-query procedure on an affine clock, and interpolate $x_+^3$ on its queried sites by a cubic $P$. Adding a nonzero small multiple of $x_+^3-P$ preserves the transcript and changes $J$. Using a positive affine rate and a sufficiently small multiple keeps both clocks increasing on the registered window.

For the noisy lower bound take $\psi(t)=t^3(1-t)^5$ on $[0,1]$ and zero elsewhere. It is $C^2$, has third-derivative jump six, and its one-sided fourth derivative is bounded by 180 from its degree-four Bernstein coefficients $(-120,180,-120,30,0)$. Take $h=(180\varepsilon/M)^{1/4}$ and add or subtract $(M/180)h^4\psi(x/h)$ to an affine baseline. Both clocks can report the same baseline at every queried point, with admissible error. Their jumps differ by $12(M/180)h$. Thus the worst error is at least $6\cdot180^{-3/4}M^{3/4}\varepsilon^{1/4}$, even with adaptive sampling. The stencil attains the minimax order for small enough $\varepsilon$ on any fixed window.

### Locating the seam from the raw clock

In the scalar model, let the seam $s$ be unknown in a fixed interior window, with $|J|\ge J_0>0$. Take a uniform grid of spacing $h$, with an $8h$ guard between every admissible seam and the observed endpoints. Form the centered fourth differences, divided by $h^3$, at all centers where the five-point stencil fits. Write them as $m_j$. If $\beta$ is the density of the sum of four independent uniforms on $[-1/2,1/2]$, then
$$
 m_j=J\beta(s/h-j)+r_j,\qquad |r_j|\le r:=Mh+16\varepsilon/h^3.
$$
The centered fourth difference is the integral of the distributional fourth derivative against the fourfold interval convolution. That derivative consists of the atom $J\delta_s$ and a bounded background, giving the formula. The cubic spline satisfies $\sum_j\beta(u-j)=1$ and $\sum_j j\beta(u-j)=u$, verified on $[0,1]$ and extended by integer translation.

Choose a center $j_0$ maximizing $|m_j|$. When $r\le J_0/18$, some nonzero spline weight gives $|m_j|\ge |J|/4-r>r$. Thus $|s/h-j_0|<2$. All active centers are within four of $j_0$ and fit the observation window. Set
$$
 \widehat J=\sum_{|j-j_0|\le4}m_j,\qquad
 \widehat s=h\left(j_0+\frac{\sum_{|j-j_0|\le4}(j-j_0)m_j}{\widehat J}\right).
$$
The spline identities give $|\widehat J-J|\le9r$. Writing $\xi=s/h-j_0$, the location numerator after subtracting $\xi\widehat J$ has error at most $r\sum_{k=-4}^4|k-\xi|\le24r$. Consequently $|\widehat s-s|\le48hr/J_0$. For $h=(16\varepsilon/M)^{1/4}$ this gives location error $O(\sqrt{M\varepsilon}/J_0)$ when the guard and small-error condition hold.

This order is sharp even with adaptive queries and a known jump magnitude and sign. Let two seams differ by $d=\sqrt{M\varepsilon}/J_0$ and take $u_s(x)=(J/6)(x-s)_+^3$ with $|J|=J_0$. Put $g=u_0-u_d$ and let $\phi_h$ be the symmetric probability density obtained by scaling $\tfrac34(1-t^2)$ on $[-1,1]$ by $h$. Compare $u_0-\tfrac12(g*\phi_h)$ and $u_d+\tfrac12(g*\phi_h)$. Their jumps are still $J$ at the two distinct seams. Each has fourth derivative bounded away from its seam by $\tfrac34|J|d/h^2\le M$, since $(g*\phi_h)^{(4)}=J(\phi_h-\phi_h(\cdot-d))$. Since $\|g''\|_\infty\le |J|d$ and the density has mean zero, the two clocks differ by at most $|J|d h^2/2\le\varepsilon/2$ everywhere. Their midpoint can supply the same reports for both. An affine baseline keeps the candidate clocks increasing on the fixed window. For small enough $\varepsilon$ that both seams fit the guard, the worst location error is at least $d/2$.

The interior window matters for uniform recovery. If seams may approach either endpoint of $[0,L]$, the functions $(J_0/6)(\delta-x)_+^3$ and $(J_0/6)(x-(L-\delta))_+^3$ have the same jump $J_0$ with bounded fourth derivative zero off their respective seams. Both admit the all-zero transcript for $J_0\delta^3/6\le\varepsilon$. Their locations differ by $L-2\delta$. Thus the worst location error may stay close to $L/2$ as the readout error tends to zero.

For adaptive sampling, start with a fixed coarse mesh $h_0$ bounded by one eighth of the interior margin and by $J_0/(192M)$. Let $h_*=(16\varepsilon/M)^{1/4}$ and assume $h_*\le h_0$. For all steps $h\in[h_*,h_0]$, the error $r(h)$ is at most $2Mh_0\le J_0/96$, so the location estimate has error at most $h/2$. After the first mesh, halve the spacing and center the new mesh at the previous estimate. The seam is within one new grid step of its center. Query indices $-6,\ldots,6$, which supply centered fourth differences at indices $-4,\ldots,4$. These include all active spline weights, and their ratio estimate has the same error bound. Stop at a spacing in $[h_*,2h_*]$. This reaches the same minimax location-error order with $O(L/h_0+\log(h_0/h_*))$ readings on a window of length $L$. Every local set of queries lies within the guarded observation window.

### Locating the seam from the angles

In the scalar angle model $f$ is $C^1$ with one-sided third derivative bounded by $M>0$ and a second-derivative jump $|J|\ge J_0>0$. With the same fixed interior margin, use third differences centered at $jh$, with samples at the half-integer grid points and stencil $(-1,3,-3,1)$. Dividing by $h^2$ gives $m_j=J\beta_2(s/h-j)+r_j$, with $|r_j|\le r=Mh+8\varepsilon/h^2$. Here $\beta_2$ is the density of the sum of three independent uniforms on $[-1/2,1/2]$. For $|u|\le 1/2$ the weights at $j=-1,0,1$ are $(1/2-u)^2/2$, $3/4-u^2$, and $(1/2+u)^2/2$. Their mass is one and their first moment is $u$. Integer translation gives these identities at every seam location.

If $r\le J_0/12$, a maximum of $|m_j|$ at $j_0$ must have a nonzero spline weight. All active indices satisfy $|j-j_0|\le2$. Use the mass and first-moment ratio over these five indices, as above. The mass error is at most $5r$ and the centered moment error after subtracting $(s/h-j_0)\widehat J$ is at most $17r/2$. With $h=(8\varepsilon/M)^{1/3}$ and a $6h$ guard, this bounds the location error by $17hr/J_0=O(M^{1/3}\varepsilon^{2/3}/J_0)$.

For the matching lower bound let $u_s(x)=J(x-s)_+^2/2$ with $|J|=J_0$, take $g=u_0-u_d$, and use the symmetric parabolic density $\phi_h$ from the clock lower bound. The two functions $u_0-\tfrac12g*\phi_h$ and $u_d+\tfrac12g*\phi_h$ retain their jumps. The third derivative on each side is bounded by $3|J|d/(4h^2)$, using $(g*\phi_h)'''=J(\phi_h-\phi_h(\cdot-d))$. Their difference $g-g*\phi_h$ has magnitude at most $|J|dh$, since $g$ is $|J|d$-Lipschitz. Taking $h=(\varepsilon/M)^{1/3}$ and $d=Mh^2/J_0$ gives a shared transcript with seam separation $d$. This bound holds even for adaptive queries and a known signed jump.

### Joint readings of the clock and an angle

In the literal Hopf model, the plane speed $v$ and the chart and metric parameters are fixed. Write $\sigma$ for the unknown seam time, $x=v(t-\sigma)$, $A=a^2v^2$, $b_0=m/C^2$, and $\varphi=\chi_O-\chi_S$ for the unwrapped relative fiber angle. Joint readings give the following identity in the first derivatives of the two records:
$$
 u=\tau'(t),\qquad g=-\frac{k}{v}\varphi'(t),\qquad
 z=X_O=\sqrt{\frac{1-u^2}{A}-b_0},\qquad D(v(t-\sigma))=2zg-g^2 .
$$
Positivity of $g$ and $D$ fixes the square-root sign. The identity uses the common clock and the signed relative angle, and it holds for arbitrary smooth relative calibration in the phase constraint.

Reading the inner angle instead yields a polynomial identity, since $D=X_O^2-X_S^2$:
$$
 D(v(t-\sigma))=\frac{1-\tau'(t)^2}{A}-b_0-\frac{k^2}{v^2}\chi_S'(t)^2 .
$$
The same stability proof works for this pair of records. Differences of the two squares factor, and the two coefficients are Lipschitz sums of first derivatives.

Fix a nondegenerate comparison interval $I$ lying on the same side of every admissible seam. Assume all $v(t-\sigma)$ for $t\in I$ lie in a compact subinterval of $(-\pi/2,0)$ or $(0,\pi/2)$ in the chart. Then $D$ has a positive minimum $D_*$ there, and $vD'$ has constant sign and absolute value at least $d_*>0$. Assume a uniform bound on the second derivatives of the two records on $I$. This bound holds for a uniformly timelike family with bounded calibration derivatives through order two on $I$. In fact $z\ge\sqrt{D_*}$ and $g$ is bounded above and away from zero by $0<g<2z$ and $D_*\le 2zg$, with $z^2\le 1/A-b_0$, so the formulas for $z$ and $u$ have bounded first derivatives there.

For two admissible records indexed by $i=0,1$, write $D_i(t)=D(v(t-\sigma_i))$. Subtraction factors the constraint as
$$
 D_1-D_0=2g_1(z_1-z_0)+(2z_0-g_1-g_0)(g_1-g_0),\qquad
 z_1-z_0=-\frac{u_1+u_0}{A(z_1+z_0)}(u_1-u_0).
$$
Thus $D_1-D_0$ is a linear combination of $(\tau_1-\tau_0)'$ and $(\varphi_1-\varphi_0)'$ with uniformly bounded Lipschitz coefficients. Integrate against a fixed nonnegative smooth weight supported in the interior of $I$ and having integral one. Integration by parts bounds the integral by a constant times the sum of the two uniform record errors. Meanwhile $D_1-D_0$ has a fixed sign on $I$ and absolute value at least $d_*|\sigma_1-\sigma_0|$. Consequently
$$
 |\sigma_1-\sigma_0|\le K\bigl(\|\tau_1-\tau_0\|_{\infty,I}+
 \|\varphi_1-\varphi_0\|_{\infty,I}\bigr)
$$
with a uniform constant $K$. Clock and phase offsets disappear in the derivative identity. The proof avoids differentiating the noisy data.

With error at most $\varepsilon$ at each site in both channels, use a grid of spacing at most $\sqrt{\varepsilon/M_2}$ on $I$, where $M_2>0$ bounds both second derivatives. Two records fitting the same samples differ at grid sites by at most $2\varepsilon$ in each channel, and linear interpolation bounds their difference throughout $I$ by $2\varepsilon+M_2h^2/4$. The feasible seam times therefore have diameter $O(\varepsilon)$. In any such local family containing small time translates of one strictly admissible pair, the order is sharp. Two translates with seam times separated by $c\varepsilon$ differ uniformly by at most $2\varepsilon$ for sufficiently small fixed $c>0$, by bounded first derivatives. Their mean reports are compatible with both at every site, including adaptively chosen ones. This lower bound also permits the analytic clock calibration above when the pair fits the common chart. The linear error rate uses the known geometry in the joint constraint. The scalar angle class with an independent clock record still admits the quadratic-spline lower bound by assigning the two witnesses the same clock.

There is also a direct estimator. Let $H(p)$ denote the geometric right-hand side as a function of the two slopes, for either choice of angle. On an equal grid on $I$, write $p_j$ for the exact cell slopes, $\widehat p_j$ for the reported ones, and $e_j$ for the two-channel noise vector at the left endpoint of cell $j$. Then $\widehat p_j-p_j=(e_{j+1}-e_j)/h$. Estimate the geometric moment $F(\sigma)=\int_I D(v(t-\sigma))\,dt$ by $h\sum_j H(\widehat p_j)$. The error with exact slopes is $O(h^2)$ because $p_j$ is the mean of the instantaneous slopes in its cell and the linear Taylor term integrates to zero. The quadratic Taylor error from the reported slopes is $O(\varepsilon^2/h^2)$. The remaining linear noise term is $\sum_j \nabla H(p_j)\cdot(e_{j+1}-e_j)$. Summation by parts bounds it by $O(\varepsilon)$ because consecutive true slopes differ by $O(h)$ and $H$ has bounded second derivatives on a neighborhood of the slope range. For the square root this neighborhood exists by $z^2\ge D_*>0$. Taking $h$ comparable to $\sqrt{\varepsilon}$ and inverting the monotone $F$ after clipping to its admissible range gives $O(\varepsilon)$ time error. Here $|F'|\ge |I|d_*$.

### Recovering speed and radius as well as seam time

With the common clock and inner angle, take the metric scales $a,b$ as known while allowing $v,m,\sigma$ to vary. The inner base speed gives
$$
 E(t)=1-\tau'(t)^2-b^2\chi_S'(t)^2
     =\frac{a^2v^2m}{(1+m\sin^2(v(t-\sigma)))^2}.
$$
For $v,m>0$ the inverse square root is
$$
 E(t)^{-1/2}=L-B\cos(\omega(t-\sigma)),\quad
 L=\frac{1+m/2}{av\sqrt{m}},\quad
 B=\frac{\sqrt{m}}{2av},\quad \omega=2v.
$$
If two parameter triples agree on an open time interval, the shared nonconstant function $W=E^{-1/2}$ satisfies $W'''+\omega^2 W'=0$ for both frequencies, so the positive frequencies coincide. Comparing the constant, cosine and sine coefficients gives $v$, $m=(2avB)^2$, and $\sigma$ modulo $\pi/v$. A chart with $|v(t-\sigma)|<\pi/2$ on the comparison interval selects at most one representative. If only $b$ is known, the same extraction also yields $m=2B/(L-B)$ and $a=1/(v\sqrt m(L-B))$.

Let the admissible triples lie in a compact subset with positive $m,v$ and a common comparison interval inside that chart, and let the two record slopes be uniformly bounded and Lipschitz on the interval. On this family the inverse is Lipschitz using the whole curve of integrals $G_{m,v,\sigma}(y)=\int_{\inf I}^y E(t)\,dt$. Indeed a zero direction of the derivative of $G$ gives a zero direction for $E$, then for $W$. The derivative of $W$ is a combination of $1$, $\cos(\omega(t-\sigma))$, $\sin(\omega(t-\sigma))$, and $(t-\sigma)\sin(\omega(t-\sigma))$. These are independent. Applying $\partial_t^2+\omega^2$ to a zero combination first kills the sine and cosine terms and leaves a constant and a cosine, forcing both remaining coefficients to vanish. The coefficient of $(t-\sigma)\sin(\omega(t-\sigma))$ recovers the speed direction, the sine coefficient then recovers the seam direction, and the cosine coefficient then recovers the radius direction. Compactness gives a positive minimum derivative bound in the supremum norm of the integral curves. The uniform Taylor remainder gives a Lipschitz bound for nearby triples, and compact injectivity gives the bound for pairs separated by a fixed distance.

Estimate $G$ at every grid endpoint by the prefix sums of $hH(\widehat p_j)$ with $H(p)=1-p_1^2-b^2p_2^2$. The summation-by-parts bound holds uniformly for every prefix. Linear interpolation of these estimates incurs another $O(h^2)$ because $E$ is uniformly Lipschitz. With $h$ comparable to $\sqrt{\varepsilon}$, minimizing the uniform integral-curve residual over the compact parameter set therefore recovers the three parameters to $O(\varepsilon)$. If $a$ is unknown, use a compact positive range also for $a$. The inverse from $(L,B)$ to $(m,a)$ is smooth there, so the derivative argument and the rate extend. If small time translations are admissible, the earlier two-record construction gives the matching worst-case order in any fixed product norm. The conditioning is local to the compact parameter range. For instance, fix the radius and take unbiased paths with distinct fixed seam times. After setting the clock and angle origins at the same fixed time, both records converge uniformly on a fixed time window to the same affine clock and constant inner angle as $v$ tends to zero.

### Recovering the vertical metric scale across the seam

Suppose $b$ is also unknown and the exact records include the seam. Write $u=\tau'$ and $r=\chi_S'$. The jump of $r'$ locates the seam. The function $1-u^2-b^2r^2$ is even and analytic about that time by the base-speed identity. The following finite-jet test shows that at most one value of $b^2$ has these properties. If two values worked, their difference would make $r^2$ even with matching derivatives through order three.

If $r(\sigma)\ne0$, then $[(r^2)']=2r(\sigma)[r']\ne0$. If $r(\sigma)=0$, then $g(0)=\sqrt{D_0}$. Since $D'(0)=0$, the one-sided first derivatives of $r$ in time are $-v^2\psi''(0)$ and $v^2(4m-\psi''(0))$. The square has matching second derivatives only if $\psi''(0)=2m$, making these two slopes $-2mv^2$ and $2mv^2$. In this case $[g'^2]=0$, where the derivatives of $g$ are in $x$. Differentiating $X_S=(-g+D/g)/2$ twice gives
$$
 [r'']=\frac{v^3}{k}[g'']=4mv^3(3m+1)>0 .
$$
An even square with matching derivatives through order three would have zero third derivative on both sides at the seam. There its third derivatives are $6r'_-r''_-$ and $6r'_+r''_+$. These one-sided derivatives exist already for one-sided $C^2$ rates because $r(\sigma)=0$. Both would force $r''_-$ and $r''_+$ to vanish, contradicting their jump. This gives an extraction rule. Take the first nonzero coefficient of $r^2$ among the first-derivative jump, second-derivative jump, and the two one-sided third derivatives. Each corresponding functional vanishes on the even analytic base-speed profile, so applying it to $1-u^2-b^2r^2$ determines $b^2$. The known-$b$ inverse then recovers all remaining parameters.

A comparison belt by itself can have exact aliases. Fix $m,v,\sigma$ and choose $a_0>a_1>0$ and $b_1>b_0>0$. Let $E_i=a_i^2v^2m/(1+m\sin^2(v(t-\sigma)))^2$. On a belt with $D>0$, prescribe $r=\sqrt{(E_0-E_1)/(b_1^2-b_0^2)}$ and $u=\sqrt{1-E_0-b_0^2r^2}$, taking $v$ small enough for strict timelikeness and the belt inside the chart. These two slopes satisfy both inner-speed constraints. For each geometry set $X_{S,i}=-b_i r/(a_iv)$, $X_{O,i}=\sqrt{D+X_{S,i}^2}$ and $g_i=X_{O,i}-X_{S,i}>0$. These satisfy phase and clock equality after choosing $\psi_i'=-g_i/k_i-P'$. On the fixed belt the calibration is analytic. Integrating $u,r$ with shared offsets gives identical records for the two metrics. The belt may be chosen with closure away from the seam, so the prescribed positive $g_i$ can be joined smoothly to unbiased positive branches near the seam by a cutoff supported on that side. For small $v$ the joined controls remain timelike. Thus the indistinguishable belt records can come from genuine seam models, while the transverse metric is identified by exact records across the seam.

The same alias can keep $a$ fixed and vary the radius instead. Take $0<m_1<m_0\le1$ and $b_1>b_0$. The corresponding $E_0>E_1$ on the chart because $\partial_m[m/(1+m\sin^2 x)^2]=(1-m\sin^2 x)/(1+m\sin^2 x)^3>0$ there. Use the same two reported slopes and each geometry's own $D_i$ in the construction.

### Stability with both metric scales unknown

For noisy records take a compact family of admissible parameter vectors $\theta=(a,v,m,\sigma,b^2)$ with positive scales and speeds, and calibrations. Assume all seams are uniformly interior to the comparison interval $I$, all tracks lie in the chart there with nonvanishing coherent overlap, and $g$, $D$ and the proper-clock rate have uniform positive lower bounds. The calibration functions may range over a compact set in $C^3$ on a common seam coordinate window, for example the $C^3$ closure of a uniformly $C^4$-bounded set on a compact window. These conditions give uniformly Lipschitz record slopes and preserve the one-sided jets used in the exact proof. Normalize record offsets at the left endpoint of $I$. Differencing the reported values from their reported initial values at most doubles the noise bound. Let $A(y)=\int_{\inf I}^y(1-u^2)\,dt$, $Q(y)=\int_{\inf I}^y r^2\,dt$, and $G_{a,v,m,\sigma}(y)=\int_{\inf I}^y E(t)\,dt$. Then $A=G+b^2Q$.

For a fixed true record the parameter derivative of $G+b^2Q$ is injective. To see this, differentiate an alleged zero direction in the time variable. It has the form $\delta E+c r^2=0$. If $c=0$, use the previous derivative argument for $E$. If $c\ne0$, then $r^2$ must be analytic. Its first and second derivative jumps force $r(\sigma)=0$ and $\psi''(0)=2m$. Now $(r^2)'(\sigma)=0$. The $a,v,m$ variations of $E$ are even about the seam, and the $\sigma$ variation is $-E'(t)\delta\sigma$. Since $E''(\sigma)=-4a^2v^4m^2\ne0$, the first time derivative of the zero direction forces $\delta\sigma=0$. Hence $r^2$ would be even, which the nonzero third derivative above excludes. Compactness gives a positive uniform lower bound for this parameter derivative in the norm of the integral curves.

The fit can use just the five parameters. For a fixed true $Q$, suppose a second parameter vector gives the same $G+b^2Q$. If its vertical scale is different, differentiation shows that $r^2$ is analytic. Therefore $r(\sigma)=0$, $(r^2)'(\sigma)=0$, and $\psi''(0)=2m$ at the true seam. Differentiating the identity once more gives $E_{\rm candidate}'(\sigma)=0$. Within the candidate's chart the only critical point is its own seam, since the derivative of its kinetic profile is proportional to $\sin(v(t-\sigma))\cos(v(t-\sigma))$. Thus the two seam times coincide. Both profiles are then even about the same point, which would make $r^2$ even. The third-derivative test excludes this. If the vertical scales agree, the known-scale inverse identifies the remaining parameters.

Use a grid with spacing comparable to $\sqrt{\varepsilon}$. Apply the prefix estimators to $1-u^2$ and $r^2$ to produce $\widehat A,\widehat Q$ with uniform error $O(\varepsilon)$. Minimize $\|\widehat A-G-b^2\widehat Q\|_\infty$ over the compact geometric parameter set. The preceding uniqueness applies even to trial parameters from the geometry alone, so the fit need not optimize over calibration functions. Compactness of the true family gives a uniform residual gap for all trial parameters separated by a fixed positive distance from the truth. Consequently a minimizer lies near the truth for sufficiently small noise. The uniform derivative bound and Taylor remainder then give parameter distance $O(\varepsilon)$. Small time translations again give a matching lower order in a product norm.

### Five computable signed moments

For a finite implementation write $\theta=(a,v,m,\sigma,\beta)$ with $\beta=b^2$, let $I=[A,B]$, and use the prefix identity $A_{\rm data}=G_\theta+\beta Q$. At a pilot parameter $p$, form the five score columns $\Phi(y)=(\partial_a G,\partial_v G,\partial_m G,\partial_\sigma G,Q)(y)$. The first four columns are integrals of geometric density derivatives. For $x=v(t-\sigma)$ and $d=1+m\sin^2 x$, these are
$$
 \partial_a E=2E/a,\quad
 \partial_v E=E(2/v-4m(t-\sigma)\sin x\cos x/d),\quad
 \partial_m E=E(1/m-2\sin^2 x/d),\quad
 \partial_\sigma E=4mvE\sin x\cos x/d.
$$
Choose $N$ equally spaced right-endpoint knots $y_j$ and use the measured square prefix $\widehat Q$ in place of $Q$ to define $\widehat\Phi$. Put $M=N^{-1}\sum_j\widehat\Phi(y_j)\widehat\Phi(y_j)^T$. When $M$ is positive definite, the following five signed moments of a scalar prefix curve $F$ are explicit:
$$
 \mathcal L(F)=\frac1N\sum_j M^{-1/2}\widehat\Phi(y_j)F(y_j).
$$
Bessel's inequality gives $\|\mathcal L(F)\|_2\le\max_j|F(y_j)|$, and the derivative matrix computed with the estimated columns is $M^{1/2}$. In block form write $M=\left(\begin{smallmatrix}H&c\\c^T&q\end{smallmatrix}\right)$ and $\delta^2=q-c^TH^{-1}c$. When $H>0$ and $\delta^2>0$, the Schur inverse gives the certified lower bound
$$
 \kappa_0=\left(\operatorname{tr}(H^{-1})+
           \frac{1+\|H^{-1}c\|^2}{\delta^2}\right)^{-1/2}
 \le s_{\min}(M^{1/2}).
$$
Subtract uniform square-prefix and integration errors from $\kappa_0$ to obtain a positive derivative bound $\kappa$ at the pilot. This separates the observable rank condition from the required reading accuracy. With exact prefixes, some finite dyadic design succeeds by the continuous derivative injectivity already proved. If $s_*$ is the continuous least singular value in the normalized interval $L^2$ norm and $\Phi$ has vector Lipschitz constant $K_\Phi$, the right-endpoint approximation has operator error at most $(B-A)K_\Phi/(\sqrt3 N)$.

For either raw record $f$ with $|f'|\le S$ and $\operatorname{Lip}(f')\le K$, write $\ell=B-A$ and observe it on a mesh of width $h$ with point errors at most $\varepsilon$. The square prefix estimated by summing $h$ times the squared reported cell slopes has uniform error
$$
 e_f\le \ell K^2h^2/12+(4S+2\ell K)\varepsilon+4\ell\varepsilon^2/h^2.
$$
The three terms come from the variance of the true slope within a cell, summation by parts in the linear noise term, and the squared slope noise, respectively. The variance estimate follows from the double integral of squared slope differences. Choose $h$ comparable to $\sqrt{\varepsilon}$, with all moment knots included in the reading grid. Write $e_A,e_Q$ for the resulting errors of $A_{\rm data}$ and $Q$.

On a certified convex pilot ball containing the truth, require the geometric derivative variation in the prefix supremum norm to be at most $\kappa/2$. This can be bounded using the Hessian of $E$ on the ball. Integration along a parameter segment bounds distances in the true five-moment map below by $\kappa/2$ times the Euclidean parameter distance. The minimizer of $\|\mathcal L(\widehat A-G_\theta-\beta\widehat Q)\|_2$ on this ball consequently satisfies $\|\widehat\theta-\theta\|_2\le 4(e_A+\beta_{\max}e_Q)/\kappa$. A residual-norm optimization tolerance $\xi$ adds $2\xi/\kappa$ to the bound. The full prefix-curve fit may be used first to localize the pilot. Five final moments generally require more than five raw readings, and a positive Gram matrix alone does not establish a global pilot basin.

For an illustrative analytic-clock calibration take $a=m=1$, $v=1/10$, $\sigma=0$, $\beta=3$, and $I=[-1,1]$. Eight prefix knots $j/4$ for $j=-3,\ldots,4$ suffice. Exact symbolic differentiation and 192-bit interval integration bound the least singular value below by $6\cdot10^{-9}$, both for the ideal normalized moments and for a concrete matrix of decimal signed weights whose sup-to-Euclidean norm is at most $1.000000000001$. The replay verifies these weights by interval arithmetic. The small bound illustrates the importance of conditioning in the given physical units. Compact ranges ensure some uniform positive bound, with its numerical size dependent on the range.

### Sharp small-speed conditioning on a fixed physical window

Fix a nondegenerate physical time interval containing the seam in its interior. Keep the metric and seam-coordinate calibration fixed while $v\downarrow0$. Use the five-parameter derivative of the prefix identity $G+b^2Q$, holding the measured $Q$ fixed as above, in ordinary Euclidean parameter coordinates and the normalized interval $L^2$ norm of prefix curves. Set $y=t-\sigma$ and $P_j(z)=\int_{\inf I}^{z}(t-\sigma)^j\,dt$. The kinetic density and its expansion are
$$
 E=a^2mv^2(1+m\sin^2(vy))^{-2}
 =a^2mv^2\{1-2mv^2y^2+(2m/3+3m^2)v^4y^4+O(v^6)\}.
$$
Use the following bounded invertible transformation of the four geometric derivative columns (here expressed before integration):
$$
 C_1=E_v,\quad C_2=E_a-(v/a)E_v,\quad
 C_3=E_\sigma,\quad C_5=E_m-(v/(2m))E_v .
$$
Their first terms are $2a^2mv$, $4am^2v^4y^2$, $4a^2m^2v^4y$, and $-2a^2mv^6y^4/3$, respectively. The other original column is $r^2$.

In the analytic common-clock calibration, the inner angular rate satisfies $r^2=v^2(\delta/k)^2/4$, with $\delta/k=4mx+2m(3m+1)x^2+O(x^3)$ and $x=vy$. Consequently
$$
 C_4=r^2-C_2/a=4m^2(3m+1)v^5y^3+O(v^6).
$$
The five leading normalized prefix columns are nonzero multiples of $P_0,P_2,P_1,P_3,P_4$. They are linearly independent, since differentiation gives distinct powers of $y$. The divided columns converge uniformly to this independent family. The transformed derivative factors as a uniformly bounded and uniformly bounded-below map on five coordinates times the diagonal matrix of its five column powers. The original and transformed coordinate norms are uniformly equivalent because the column operations and their inverses stay bounded. The singular values in decreasing order therefore have the sharp powers
$$
 \Theta(v),\quad\Theta(v^4),\quad\Theta(v^4),\quad
 \Theta(v^5),\quad\Theta(v^6).
$$
The smallest singular value has leading coefficient $(2a^2m/3)\operatorname{dist}(P_4,\operatorname{span}\{P_0,P_1,P_2,P_3\})$ in the chosen Hilbert norm. Indeed projecting the last column off the first four removes their leading polynomial span, and the last transformed coordinate has original coefficient vector converging to the unit radius-coordinate vector. The small singular direction therefore has asymptotic unit domain norm. The positive distance is unchanged by translation of the polynomial origin $\sigma$.

For more general smooth relative phase calibration, write $r=vF(vy)$ with fixed one-sided smooth $F$, continuous at zero and $F'_+(0)-F'_-(0)=2m(1+D_0/g_0^2)>0$. When $F(0)=0$ this jump is $4m$. The same column argument gives three regimes. If $F(0)\ne0$, subtract $vF(0)^2 C_1/(2a^2m)$ from $r^2$. Its leading term has order $v^3$ and is the piecewise linear function $2F(0)F'_\pm(0)y$, whose slope jump is nonzero. This function is independent of the four geometric leading polynomials. The singular powers are then $v,v^3,v^4,v^4,v^6$. If $F(0)=0$ and $F'_+(0)^2\ne F'_-(0)^2$, the leading term of $r^2$ is the piecewise quadratic $v^4F'_\pm(0)^2y^2$, which again is independent of the four geometric leading polynomials. The powers are $v,v^4,v^4,v^4,v^6$. In the remaining case the two slopes are $-2m,2m$. Subtract $C_2/a$ as in the analytic calibration. The order-$v^5$ term is $F'_\pm(0)F''_\pm(0)y^3$. At least one coefficient is nonzero by the sided second-derivative jump $F''_+(0)-F''_-(0)=4m(3m+1)$. This piecewise cubic is independent of the four geometric polynomials, giving the analytic calibration's same five powers. These results provide uniform rates on compact parameter and calibration ranges inside each regime when the stated nonzero coefficient bounds are uniform.

The weakest physical derivative has order $v^6$ in all three fixed-calibration regimes. In particular a uniformly bounded linear compression of the prefix curves cannot improve this exponent. For the analytic calibration at least five fixed distinct prefix stations away from the common integration origin achieve the powers, because evaluating the five integrated monomials is an invertible shifted Vandermonde map at five such points. A speed-dependent division of the weakest column by $v^6$ reconditions parameter coordinates, while amplifying errors in those coordinates by the inverse factor. These powers concern the physical parameter norm and the prefix identity. The conditioning of the raw two-record inverse with the full admissible calibration constraint is a separate question.

### Conditioning on a fixed seam-coordinate window {#native-s-arc-clock-long-window}

Let the pilot speed $v_0>0$ tend to zero and observe a fixed physical interval for each pilot, of the form $I_{v_0}=\sigma_0+[\alpha,\beta]/v_0$ with $\alpha<0<\beta$. Use the same interval for all candidate parameters within this experiment. Set $x=v_0(t-\sigma_0)$, $q=v/v_0$, and $\zeta=v_0(\sigma-\sigma_0)$. For a compact positive range of $a,m,b,q$ and uniformly interior $\zeta$, keep the candidate seam-coordinate windows in the chart. The exact prefix equation in the physical record becomes
$$
 \frac{A_{\rm data}}{v_0}
 =\int_{\alpha}^{x}
       \frac{a^2m q^2}{(1+m\sin^2(q(s-\zeta)))^2}\,ds
       + b^2\,\frac{Q}{v_0}.
$$
At a true fixed calibration $r=v_0qF(q(x-\zeta))$, so $Q/v_0=\int_\alpha^x q^2F(q(s-\zeta))^2\,ds$. The five-parameter derivative of the right-hand side in coordinates $(a,q,m,\zeta,b^2)$ is exactly the fixed-window derivative studied above, with the dimensionless relative speed $q$. Holding the observed $Q/v_0$ fixed, it has a uniform positive singular-value bound on compact admissible parameter and calibration sets with the chart and positive-gap assumptions of the preceding section. The proof of injectivity uses the same derivative identities on the interval $[\alpha,\beta]$.

Returning to physical parameters and the unscaled physical prefix residual yields the derivative in the normalized $L^2$ norm of $I_{v_0}$ as a uniformly bounded invertible-on-its-range map times the column scalings
$$
 (v_0,\ 1,\ v_0,\ v_0^2,\ v_0).
$$
Hence the five singular values in decreasing order are $\Theta(1),\Theta(v_0),\Theta(v_0),\Theta(v_0),\Theta(v_0^2)$. This hierarchy is independent of the three fixed-window calibration regimes. The normalization of the record interval fixes the output units in this comparison.

With deterministic value errors at most $\varepsilon$ in both physical records, the angular and clock slope bounds on this family are $|r|=O(v_0)$, $\operatorname{Lip}(r)=O(v_0^2)$, $|u|=O(1)$, and $\operatorname{Lip}(u)=O(v_0^3)$. The last bound follows by differentiating the positive square root of $1-E-b^2r^2$. Use a grid of physical spacing $h$ comparable to $\sqrt{\varepsilon}/v_0$ within the interval, equivalent to mesh spacing comparable to $\sqrt{\varepsilon}$ in the $x$ coordinate. The square-prefix error formula above, with length $O(v_0^{-1})$, gives
$$
 e_A=O(\varepsilon),\qquad e_Q=O(v_0\varepsilon).
$$
For example, the clock variance, linear-noise and quadratic-noise terms are respectively $O(v_0^3\varepsilon)$, $O(\varepsilon)$ and $O(v_0\varepsilon)$. The corresponding inner-angle terms are all $O(v_0\varepsilon)$. Interpolation to the whole interval in the normalized coordinate adds at most $O(v_0\varepsilon)$ to either physical prefix error, by the bounds on their second derivatives in $x$. A grid with $O(\varepsilon^{-1/2})$ nodes suffices on this fixed seam-coordinate interval. The physical time covered grows like $1/v_0$.

If $\varepsilon/v_0$ is sufficiently small, fit the prefix residual divided by $v_0$ over the compact dimensionless parameter range. The exact whole-curve uniqueness and compact derivative bound give errors $O(\varepsilon/v_0)$ in all five dimensionless coordinates. In physical units this bounds errors in $a,m,b^2$ by $O(\varepsilon/v_0)$, in $v$ by $O(\varepsilon)$, and in $\sigma$ by $O(\varepsilon/v_0^2)$. These are upper bounds for the raw-record estimator based on the prefix identity. The singular hierarchy gives matching local directions for perturbations in the prefix observation space with $Q/v_0$ held fixed. Raw-record perturbations that must maintain an admissible common calibration can have further restrictions.

The raw angle also estimates the seam without the energy transformation. In the $x$ coordinate the jump of its second derivative is $2mq^2(1+D_0/g_0^2)$, uniformly positive on the stated compact ranges, and its one-sided third derivative is uniformly bounded for the fixed smooth calibration family. Apply the scalar angle sampling result above in this coordinate. It gives $|\widehat\zeta-\zeta|=O(\varepsilon^{2/3})$ and hence $|\widehat\sigma-\sigma|=O(\varepsilon^{2/3}/v_0)$. Selecting the two estimators according to their certified deterministic bounds gives
$$
 |\widehat\sigma-\sigma|
 =O\!\left(\min\{\varepsilon/v_0^2,\varepsilon^{2/3}/v_0\}\right).
$$
The additional scalar angle grid has $O(\varepsilon^{-1/3})$ nodes, so it preserves the total grid-size bound above.

There is a matching raw-record obstruction for both absolute metric scales. Keeping $k=b/a$, $m,v,\sigma$ and the relative calibration fixed, multiply both $a,b$ by the same factor $1+\delta$. The balancing phase and normalized spatial speed are unchanged. Thus the two angle records coincide, while the common clock rate changes by $O(v_0^2|\delta|)$ uniformly on the window, provided its timelike margin is fixed. With matched offsets the two clock records differ by at most $C v_0|\delta|$ in supremum norm on the interval. For an admissible metric range allowing such common rescalings choose $|\delta|=c\varepsilon/v_0$ with a sufficiently small fixed $c$. The midpoint record is compatible with both parameters, even under adaptive query times. Their horizontal scale and squared vertical scale differ by order $\varepsilon/v_0$. Thus neither scale can have a uniformly better deterministic error order in this joint raw-record model, in the regime $\varepsilon/v_0\to0$.

### Sharp raw-record rates for analytic common-clock calibration

Restrict to the analytic common-clock calibration constructed earlier. In this submodel the normalized inner-angle slope is independent of both metric scales. More precisely put $y=x-\zeta$ and let
$$
 H_m(z)=\delta(z)/k,
$$
using the two analytic extensions of the phase derivatives from the clock construction. Then the derivative of the normalized angular record with respect to $x$ is $\operatorname{sign}(y)qH_m(qy)/2$. Its local expansion on the outgoing side follows from the literal chart formula
$$
 H_m(z)=4mz+2m(3m+1)z^2+\tfrac43m(6m^2-5)z^3+O(z^4).
$$
The signed second-derivative jump identifies the sole seam in the chart. The outgoing slope coefficients of $y$ and $y^3$ are $2mq^2$ and $(2/3)m(6m^2-5)q^4$, respectively. Their normalized ratio, dividing the latter by $(mq^2)^2$, is $4m-10/(3m)$, a strictly increasing function of $m>0$. Thus the exact normalized angular record identifies $m$ and then the positive $q$ as well as $\zeta$. This argument also covers the radius where the first two nonconstant coefficients alone have a differential rank defect.

The normalized angular map with offsets fixed at $\alpha$ has an injective derivative in $(m,q,\zeta)$ as a map into continuous functions. The seam-translation derivative has a first-derivative jump of magnitude $4mq^2$, whereas the $m,q$ derivatives are continuously differentiable. Hence a null combination has zero translation coefficient. The outgoing coefficients just computed have an invertible derivative in $m,q$, so the remaining coefficients vanish. The map and its derivative depend continuously on these parameters in supremum norm. Indeed the two branches of the slope are analytic on a common chart and match continuously at the seam, and the angular record is their integral. Differentiation of an integral with a moving seam has no boundary term because the two slope values coincide there. The translation derivative of the record is a difference of two slope values.

On compact parameter ranges with a uniformly interior seam and a uniform nonsingular chart, the derivative has a positive lower bound. Its uniform continuity gives a local inverse Lipschitz estimate, and global injectivity and compactness give the estimate at separated parameters. A sufficiently fine fixed grid also retains a uniform inverse bound: the normalized differences of angular records for distinct parameters have a uniformly bounded modulus of continuity. For nearby parameters this follows by integrating the continuous derivative on their connecting segment and using its uniform continuity in time. For separated parameters it follows by compactness. Thus a predetermined finite design recovers $(m,q,\zeta)$ to $O(\varepsilon)$ in the raw angular record alone.

With these estimates, the normalized energy prefix is a linear fit in $a^2,b^2$. Its two columns are the kinetic profile without $a^2$ and the square of the measured angular slope, integrated over the dimensionless interval. They are independent because their density values at the true seam are respectively $mq^2>0$ and zero, while the angular square is nonzero off the seam. The compact derivative bound gives a uniform inverse estimate for this two-column fit. The angular parameter errors perturb its kinetic prefix by $O(\varepsilon)$, and the normalized prefix observation errors are at most $O(\varepsilon/v_0)$. Hence the physical raw-record error bounds in the analytic calibration are
$$
 |\widehat m-m|=O(\varepsilon),\qquad
 |\widehat v-v|=O(v_0\varepsilon),\qquad
 |\widehat\sigma-\sigma|=O(\varepsilon/v_0),\qquad
 |\widehat a-a|+|\widehat{b^2}-b^2|=O(\varepsilon/v_0).
$$
On compact ranges containing interior parameter neighborhoods these rates are sharp individually. For any of $m,q,\zeta$, two nearby analytic-calibration geometries separated by $c\varepsilon$ in that coordinate have normalized angular differences $O(c\varepsilon)$ by bounded derivatives. Their physical clock differences are $O(v_0c\varepsilon)$, since the squared spatial speeds are $v_0^2$ times uniformly Lipschitz dimensionless profiles and the physical interval length is $O(1/v_0)$. Sufficiently small fixed $c$ gives common midpoint reports for either candidate, even with adaptive readings. The common metric rescaling construction above gives the corresponding lower bounds for $a,b^2$. All these rates concern simultaneous unknown physical parameters under the specified analytic common-clock calibration.

### Matching speed and radius lower bounds for unknown calibration

The general prefix upper bounds for the speed and radius are sharp for a compact family allowing $C^3$ relative phase calibration. Work at $\sigma=\sigma_0=0$ on a sufficiently short fixed dimensionless interval containing zero, set $a=1$, and prescribe the same normalized inner angular slope $R(x)$ for a family of geometries:
$$
 R(x)=
 \begin{cases}
 0,& x\le0,\\
 4x-8x^2,&x\ge0.
 \end{cases}
$$
Let $q$ vary in a sufficiently small closed interval about one, take $m=q^{-2}$ and $v=v_0q$, and set
$$
 D_0=\frac{m^2(m+2)}{(1+m)^2},\qquad
 k(q)=\frac{q\sqrt{D_0}}{16}\bigl(4m(3m+1)q^3+16\bigr),\qquad b=k(q).
$$
These are positive and smooth in $q$. In the seam coordinate $z=qx$, prescribe $F(z)=R(z/q)/q$, so the physical rate is $r=vF$ and the normalized angular record is exactly the integral of the fixed $R$.

To produce the corresponding phase calibration use
$$
 g=kF+\sqrt{k^2F^2+D(z)},\qquad \psi'=-g/k-P'(z).
$$
Here $D(z)=m((1+m\sin^2z)^{-2}-(1+m)^{-2})$ is positive on a short common window. The formulas $X_S=(-g+D/g)/2$ and $r=-vX_S/k$ give the prescribed rate. Both the clock and phase balances hold exactly. At the seam $F=0$ and $D'=0$. Hence
$$
 [g'/k]=[F'],\qquad
 [g''/k]=[F'']+\frac{k}{\sqrt{D_0}}[F'^2].
$$
The chosen slope has $[R']=4$, $[R'']=-16$, and $[R'^2]=16$. Since $m=q^{-2}$, the first jump is $4/q^2=4m$. For the second,
$$
 [g''/k]=-\frac{16}{q^3}+\frac{16k}{q^4\sqrt{D_0}}
        =4m(3m+1).
$$
These are precisely the opposite jumps of $P''$ and $P'''$. The value of $g$ is continuous, as is $P'$. Thus the two analytic expressions for $\psi'$ have matching derivatives through order two, and integration with a shared seam constant gives a $C^3$ relative calibration. The resulting family is compact in $C^3$ on a sufficiently short fixed seam-coordinate window. All parameters can stay in positive compact ranges, and the normalized spatial speeds are bounded smoothly in $q$ on each side of the seam. For sufficiently small $v_0$ the common clocks have a uniform timelike margin.

The raw angle records, with common offsets, are identical for every $q$. The common squared clock-rate deficits are
$$
 1-u^2=v_0^2\left[
   \frac{m q^2}{(1+m\sin^2(qx))^2}+k(q)^2 R(x)^2
 \right].
$$
The bracket is uniformly Lipschitz in $q$ on the fixed window. Matched-offset physical clock records therefore differ in supremum norm by at most $C v_0|q_1-q_2|$. Taking $|q_1-q_2|=c\varepsilon/v_0$ for small fixed $c$ yields compatible reports for the two models, including adaptively chosen read times. Their physical speeds differ by order $\varepsilon$ and their radii by order $\varepsilon/v_0$ as $\varepsilon/v_0\to0$. Thus these two rates from the general long-window prefix estimator cannot be improved uniformly over such unknown calibration families. The construction uses relative phase bias of class $C^3$ with a continuous second derivative of $\psi'$ across the seam.

### Seam-location lower bounds for compact smooth calibration families

Fix $q=1$ and positive $a,b,m$, and let $R_0(x)$ be the normalized inner angular slope (in the $x$ coordinate) of the analytic common-clock calibration with seam zero. It has two analytic branches and is Lipschitz across zero. On a fixed sufficiently short window choose a smooth cutoff $\chi$ equal to one on $[-1/2,1/2]$ and zero outside $[-1,1]$. For $0<d<h/4$ compare seam zero with seam $d$, prescribing the second normalized angle slope by
$$
 R_d(x)=R_0(x)+\chi(x/h)\bigl(R_0(x-d)-R_0(x)\bigr).
$$
The formula equals the translated analytic calibration near both seams, so the old kink disappears and the seam at $d$ has its original sided jets. Away from this central region the two arguments of $R_0$ lie on the same analytic side. In the translated seam coordinate $z=x-d$, set $F_d(z)=R_d(z+d)$ and use $g=kF_d+\sqrt{k^2F_d^2+D(z)}$, $\psi'_d=-g/k-P'(z)$. This gives exact clock and phase equality. It is the prescribed smooth analytic bias in a neighborhood of its own seam, and is smooth everywhere else on the short chart.

The difference of the normalized slope profiles is supported in $[-h,h]$ and bounded by $C d$, so the angle records after aligning offsets differ by at most $Cdh$. In either annular transition region the difference between the two translated analytic slope branches and each of its first three derivatives is $O(d)$. Multiplying by the cutoff gives derivative bounds of order $dh^{-j}$ through order $j=3$. Choose $h=d^{1/3}$. The third derivatives of the one-sided slopes are then uniformly bounded, and the first two derivative differences in the seam coordinate tend uniformly to zero away from the seam. Near the new seam the bias equals the original analytic bias. Thus the resulting family of relative calibrations is compact in $C^3$, with uniformly Lipschitz third derivative on a common seam-coordinate window.

For the physical common clock the squared rate deficit is $v_0^2$ times the sum of the translated geometric density and $b^2 R_d(x)^2$. The density translation and slope modification each change this dimensionless sum by at most $Cd$. Timelikeness holds with a fixed margin for sufficiently small $v_0$, so the matched-offset clock records differ by at most $C v_0d$. Taking $d=c\min(\varepsilon/v_0,\varepsilon^{3/4})$ with a sufficiently small fixed $c>0$ provides common midpoint records for two different physical seam times. Therefore a compact family with uniformly Lipschitz third phase derivative has the raw-record lower bound
$$
 \Omega\!\left(\min\{\varepsilon/v_0^2,\varepsilon^{3/4}/v_0\}\right).
$$

For a compact $C^3$ family without a uniform Lipschitz condition on the third derivative, choose instead $h=\sqrt d\log(1/d)$ for sufficiently small $d$. Then the modified second slope derivatives converge because $d/h^2=1/\log^2(1/d)$. The reconstructed biases converge in $C^3$ on the common seam-coordinate window. The angular differences are bounded by $C d^{3/2}\log(1/d)$ and the clock differences have the same bound $C v_0d$ as before. This gives a compact $C^3$ family with lower bound
$$
 \Omega\!\left(\min\{\varepsilon/v_0^2,
                     (\varepsilon/\log(1/\varepsilon))^{2/3}/v_0\}\right)
$$
as $\varepsilon/v_0\to0$. The two constructions quantify how the permissible modulus of continuity of the phase derivatives affects seam localization. In the wider $C^3$ class the latter lower bound is within a logarithmic factor of the raw angle upper bound proved above.

### Matching seam estimator with one-sided fourth derivative bounds

When the third phase derivative is uniformly Lipschitz, the normalized angular record is $C^1$ with a uniformly positive second-derivative jump and uniformly bounded one-sided fourth derivatives in the almost-everywhere sense. This follows by composing the positive-$g$ chart formulas with the phase bias, then integrating. The scalar seam estimator above improves to $O(\varepsilon^{3/4})$ in dimensionless time.

First use the earlier scalar angle estimate to locate the dimensionless seam within $O(\varepsilon^{2/3})$ of a center $c$. Choose $h=\varepsilon^{1/4}$ in fixed normalized units. For sufficiently small noise the seam lies in $[c-h/2,c+h/2]$. Obtain four records on each side at $c+jh$ and $c-jh$ for $j=1,2,3,4$, and interpolate a cubic to each group. Call these cubics $p_+$ and $p_-$. On the central interval, the derivative difference of the cubics is within $O(h^3+\varepsilon/h)$ of
$$
 J(x-\zeta)+\tfrac12 K(x-\zeta)^2,
 \qquad J=[f''],\quad K=[f'''] .
$$
Indeed the one-sided third-order Taylor polynomial at the true seam has value remainder $O(h^4)$ on each of these four nodes. In normalized node coordinates, the cardinal interpolation polynomials and their derivatives are bounded on $[-1/2,1/2]$ by absolute constants. Thus the errors of cubic interpolation of the Taylor remainder and the value noise have derivatives bounded by $O((h^4+\varepsilon)/h)$. The difference of the two Taylor derivatives has the displayed form because the true value and first derivative agree at the seam. This argument needs only the uniform Lipschitz bound on the one-sided third derivatives.

On the central interval the displayed polynomial has magnitude at least $(J_0/2)|x-\zeta|$ for sufficiently small $h$, where $J\ge J_0>0$ and $K$ is uniformly bounded. Minimize $|p_+'(x)-p_-'(x)|$ on the central interval. At $\zeta$ this objective is $O(h^3+\varepsilon/h)$, so its minimizer differs from $\zeta$ by $O(\varepsilon^{3/4})$. Returning to physical time and combining with the prefix estimate gives
$$
 |\widehat\sigma-\sigma|
 =O\!\left(\min\{\varepsilon/v_0^2,\varepsilon^{3/4}/v_0\}\right).
$$
The first coarse grid and eight extra samples suffice for the new angular estimator. The blending construction attains the same order over a compact relative calibration family with uniformly Lipschitz third phase derivative. Together these results establish the sharp physical seam rate in that class.

### Seam minimax rate for a declared concave modulus

Suppose the calibrated third phase derivative has a common nonzero continuous nondecreasing concave modulus $\omega$ with $\omega(0)=0$. The modulus bound is understood up to a fixed constant on the common compact chart. The one-sided third derivatives of the normalized angle record then have modulus $O(\omega)$ as well. The chart formulas are smooth compositions with strictly positive denominators, and their terms proportional to distance are bounded by a constant times $\omega$, by concavity.

For sufficiently small $\varepsilon>0$, define $h_\varepsilon$ by $h_\varepsilon^3\omega(h_\varepsilon)=\varepsilon$ and $d_\varepsilon=h_\varepsilon^2\omega(h_\varepsilon)=\varepsilon/h_\varepsilon$. The product defining $h_\varepsilon$ is continuous and strictly increasing where positive. The earlier coarse localization error $O(\varepsilon^{2/3})$ is $o(h_\varepsilon)$, since the modulus is bounded on the fixed window. Take the eight cubic interpolation nodes with spacing $h_\varepsilon$. Now the sided third-order Taylor remainder is $O(h_\varepsilon^3\omega(h_\varepsilon))$, and the difference of the two extrapolated derivatives has error $O(h_\varepsilon^2\omega(h_\varepsilon)+\varepsilon/h_\varepsilon)=O(d_\varepsilon)$. The uniformly positive second-derivative jump gives the same localization argument as in the Lipschitz case. Combining this with the energy prefix estimate bounds the physical seam error by
$$
 O\!\left(\min\{\varepsilon/v_0^2,\ d_\varepsilon/v_0\}\right).
$$

A compact admissible C³ family attains a matching lower bound. In the earlier blending construction use a parameter $h$ tending to zero and displacement $d(h)=c_0h^2\omega(h)$ with a fixed sufficiently small $c_0>0$. For small $h$ the two seams are inside the central cutoff region. In the translated seam coordinate the slope perturbation relative to the original analytic slope has one-sided $C^2$ norm $O(d/h^2)=O(\omega(h))$ and piecewise third derivative bounded by $O(d/h^3)=O(\omega(h)/h)$. It is zero near its own seam. The same estimates hold for the difference $E_h=\psi_h'''-\psi_0'''$ after reconstructing the phase calibration by the positive-$g$ formula. In particular $E_h$ has uniform norm $O(\omega(h))$ and global Lipschitz constant $O(\omega(h)/h)$. For two seam-coordinate points separated by $r$, their difference is bounded by
$$
 C\min\{\omega(h),\,\omega(h)r/h\}\le C\omega(r).
$$
Concavity gives the inequality for $r\le h$ and monotonicity for $r\ge h$. The baseline analytic calibration itself has a bounded modulus of this form. Thus the family obeys the declared modulus and converges in $C^3$ at $h=0$, yielding compactness over a closed short parameter interval of $h$.

For a target noise choose $h'\le h_\varepsilon$ such that $d(h')=c_0\min(\varepsilon/v_0,d_\varepsilon)$. This is possible by continuity and monotonicity. The shared-offset angle difference is bounded by $Cd(h')h'\le Cc_0\varepsilon$, and the clock difference by $Cv_0d(h')\le Cc_0\varepsilon$. A sufficiently small $c_0$ gives common midpoint reports. Consequently the preceding rate is sharp over the modulus-constrained class in the regime $\varepsilon/v_0\to0$ and for parameter ranges permitting small seam shifts. For $\omega(h)=h^\gamma$, $0<\gamma\le1$, the dimensionless angular error has order $\varepsilon^{(2+\gamma)/(3+\gamma)}$.

### Optimal four-node cubic derivative design in a guarded sampling band

For the local refinement, suppose each side permits four distinct nodes in its fixed normalized band $[1,4]$ or $[-4,-1]$, with independent bounded value errors $\varepsilon$ and central evaluation coordinate $u\in[-1/2,1/2]$. Here $u=(x-c)/h$. For cubic extrapolation the minimum worst-case absolute error of the derivative difference with respect to the dimensionless time $x$ is
$$
 \frac{\varepsilon}{h}\frac{380}{9}.
$$
For the derivative with respect to physical time, multiply the displayed error by $v_0$. The optimal node sets are the two reflected sets of four extrema of the scaled cubic Chebyshev polynomial:
$$
 1,\quad 7/4,\quad 13/4,\quad 4.
$$
To prove this, put $T(u)=4((2u-5)/3)^3-3((2u-5)/3)$. Its absolute value on $[1,4]$ is at most one, and its values at the displayed nodes alternate $-1,1,-1,1$. For interpolation at four arbitrary increasing nodes in this band, the derivative of the $j$th Lagrange cardinal polynomial has sign $(-1)^j$ on the central evaluation interval. Indeed its cubic numerator is a product of three negative factors with positive derivative, and its denominator alternates in sign. Since interpolation reproduces $T$, any such derivative stencil has total absolute coefficient sum at least $T'(u)$. The four extrema attain equality because their values of $T$ agree with the derivative-weight signs. For the other side use reflection. Therefore the total weight sum at $u$ is exactly
$$
 T'(u)+T'(-u)=\frac{4(16u^2+91)}9,
$$
and its maximum is $380/9$. This is also a lower bound for any estimator of the derivative difference on the unrestricted two-cubic model from samples in these bands. The cubics $\pm\varepsilon T(u)$ and their reflected analogues, chosen with signs making the derivative difference add, produce the same zero reports and attain the bound at a central endpoint. The optimality statement concerns this local polynomial extrapolation problem, for which there is no additional matching condition between the cubics. The actual common seam imposes matching value and first derivative and is handled by the localization argument.

With a one-sided third-derivative modulus bounded by $M\omega$, Taylor expansion about the true seam has remainder at any of these nodes at most
$$
 \frac{M(9h/2)^3}{6}\omega(9h/2)
 \ \le\ \frac{M}{6}(9/2)^4h^3\omega(h).
$$
Thus in the calibrated seam problem the Chebyshev design gives the derivative-difference error bound
$$
 E_h=\frac{380}{9}\left(\varepsilon/h+\frac{M}{6}(9/2)^4 h^2\omega(h)\right).
$$
Whenever the coarse center error is at most $h/2$ and the true derivative-difference Taylor polynomial has absolute slope at least $J_0/2$ in the sense used above, the localization error is at most $4E_h/J_0$. This keeps the full concave-modulus rate while specifying the physical sampling positions and an explicitly attained optimum for the polynomial noise amplification.

### Adaptive query budget for the modulus-constrained seam

The angular part of the sharp modulus rate can be attained with a fixed initial coarse grid and $O(\log\log(1/\varepsilon))$ additional value queries. Take a fixed sufficiently fine coarse spacing $h_0>0$ in the dimensionless window. The earlier third-difference mass and centroid estimator gives a confidence interval of radius at most $C_0h_0^2$ for sufficiently small noise, using the uniform third-derivative bound. Choose this initial radius and the interior guard small enough for the local cubic estimates below. The coarse reading count depends only on the fixed class and window.

Suppose the current interval has center $c$ and certified radius $r$. If $2r>h_\varepsilon$, perform the eight-node guarded cubic refinement with spacing $h=2r$. The true seam lies in its central evaluation interval. The explicit derivative-error bound and jump bound give a new certified radius
$$
 r_{\rm new}\le C(h^2\omega(h)+\varepsilon/h).
$$
Because $h\ge h_\varepsilon$, the second term is at most the first. Thus $r_{\rm new}\le K r^2$ for a fixed constant $K$, using the bounded modulus on the short window. Take the initial radius $r_0$ with $Kr_0<1/2$ and the initial guard large enough that all later local nodes fit. After $j$ refinements,
$$
 r_j\le K^{-1}(Kr_0)^{2^j}
$$
until the stopping criterion is reached. Once $2r_j\le h_\varepsilon$, use one final eight-node refinement with spacing $h_\varepsilon$. This achieves dimensionless angular error $O(d_\varepsilon)$. At most
$$
 1+\max\left(0,\left\lceil
 \log_2\frac{\log(2/(K h_\varepsilon))}
                   {\log(1/(Kr_0))}
 \right\rceil\right)
$$
local refinements are sufficient whenever the logs are positive and the initial small-noise conditions hold. The physical sampling spacing is $h/v_0$ and final physical seam error is $O(d_\varepsilon/v_0)$. This bound concerns angle-based refinement. When the energy-prefix error gives a smaller certified timing error, one can additionally use the prefix fit. The full metric estimation by that fit retains its previously stated reading budget.

### Matching deterministic angle-only query lower bound

The double-logarithmic query count is optimal in order for deterministic angle-only acquisition over a compact family satisfying the declared concave modulus. In dimensionless time keep a centered analytic reference slope $R_0$, and build a binary tree of admissible slopes. At level $j$ let the current seam be $c_j$ and let the slope equal $R_0(x-c_j)$ throughout $I_j=(c_j-h_j,c_j+h_j)$. This holds initially on a fixed short interval contained in the chart. Define
$$
 d_j=c\,2^{-j}h_j^2\omega(h_j),\qquad
 c_{j+1}=c_j\pm d_j,\qquad h_{j+1}=d_j/4
$$
for a fixed sufficiently small positive $c$. The child intervals are disjoint and contained in the central half of $I_j$.

Inside $I_j$ add to the current slope the increment
$$
 \chi((x-c_j)/h_j)
    [R_0(x-c_{j+1})-R_0(x-c_j)]
$$
and a smooth correction bump supported in an outer annulus of $I_j$. Take a fixed normalized bump of integral one there, scale it to width proportional to $h_j$, and multiply it by minus the integral of the displayed increment. The slope difference is $O(d_j)$ with support in $I_j$, and the integrated difference is exactly zero across the entire interval. Consequently the angle records with common left-endpoint offset agree exactly outside $I_j$. On $I_{j+1}$ the new slope is the translated analytic reference and retains the prescribed seam jump. The correction bump and cutoff transitions have derivatives of order $O(d_j/h_j^\ell)$ through order $\ell=3$.

Every finite or infinite path of this binary tree defines an admissible phase calibration. To see the uniform modulus, express a finite slope as the analytic reference centered at its latest seam plus a sum of smooth corrections. The level-$j$ correction is the translated slope difference times $\chi-1$, plus the integral-correcting bump. It is smooth across the two possible seam points because $\chi-1$ vanishes there, and has $C^2$ bound $O(2^{-j}\omega(h_j))$ and second-derivative Lipschitz bound $O(2^{-j}\omega(h_j)/h_j)$. The two bounds and concavity give a modulus $O(2^{-j}\omega(r))$ for its second derivative. The sum of these modulus constants converges. After translating to the final seam coordinate the bounds still hold. At the limiting seam each earlier correction vanishes in a neighborhood, so uniform $C^2$ convergence preserves its zero jets there. The centered slope in that coordinate is the analytic reference plus this smooth $C^2$ perturbation. Reconstruct the phase using the positive-$g$ formula. Its composition has uniformly bounded derivatives on the fixed compact chart, and the matching jets at the seam give a $C^3$ phase with the required third-derivative modulus. The centered calibrations form a compact family by the summable uniform tail bounds and convergence of centers, including the infinite paths. The slopes and clock profiles can be kept in a common positive compact geometric range by the small initial interval and small $c$.

An adversary for a deterministic angle query algorithm answers each new query using a child whose interior interval excludes that query point. Such a child exists since their intervals are disjoint. Earlier replies are preserved because the modifications are supported in the parent interval with zero integral, and all earlier query points lie outside that parent. This remains true when a query is outside the parent, in which case either child preserves it. After $N$ queries, both children of the current node agree with every received angle value while their seam locations differ by $2d_N$. This argument uses exact replies and therefore also applies with bounded noise.

For a nonzero concave modulus on the fixed window one has $\omega(h)\ge c_1h$ at small $h$. Hence $\log(1/h_{j+1})\le3\log(1/h_j)+O(j+1)$ and $d_N\ge\exp(-C3^N)$ for a fixed $C$. Since $d_\varepsilon=\varepsilon/h_\varepsilon$ tends to zero polynomially in $\varepsilon$ up to fixed power bounds, a uniform angular error of order $d_\varepsilon$ requires $\Omega(\log\log(1/\varepsilon))$ queries. Together with the adaptive estimator this gives the exact order of deterministic angle-only query complexity. The clock record can carry additional global density information in the joint-acquisition problem.

The explicit budget bound can use $B=2187M/32$, $C=1520/(9J_0)$ and $D=4CB=46170M/J_0$. Define $h_*$ by $Bh_*^3\omega(h_*)=\varepsilon$, and $r_*=2C\varepsilon/h_*$. At a stage with spacing $h\ge h_*$, the guarded Chebyshev estimator has radius $R_\varepsilon(h)=C(\varepsilon/h+B h^2\omega(h))$. Start at a certified radius $h_0/2$ with $h_*\le h_0$ and $\vartheta=D h_0\omega(h_0)\le1/2$. Update centers by clipping the minimizing estimate to the admissible interior seam interval and set
$$
 h_{j+1}=\max(h_*,2R_\varepsilon(h_j)).
$$
Since $2R_\varepsilon(h)\le D h^2\omega(h)$ for $h\ge h_*$, induction gives $h_j\le\max(h_*,h_0\vartheta^{2^j-1})$. If $K$ eight-read local rounds are available, the resulting physical uncertainty is at most
$$
 \frac1{v_0}\max\{r_*,(h_0/2)\vartheta^{2^K-1}\}.
$$
For a power modulus $\omega(h)=h^\gamma$ replace the exponent by $((2+\gamma)^K-1)/(1+\gamma)$.

For an explicit initial bracket use $N_0=n_0+1$ equispaced angle readings over the dimensionless window of length $L$, spacing $H=L/n_0$ and $h_0=H/2$. Let $\delta$ be its interior margin, and $L_3$ the sided third-derivative bound. Require $H\le\min(\delta/12,J_0/(136L_3))$, $h_0\le J_0/(2L_3)$, $\vartheta\le1/2$, and $\varepsilon\le J_0 H^2/1088$. The third-difference remainder is at most $L_3H+8\varepsilon/H^2\le J_0/68$. The five-center centroid estimator hence has error at most $17H/68=H/4$ and supplies the initial radius. Substituting $K=\lfloor(N-N_0)/8\rfloor$ gives the finite-budget estimate at a total angle reading budget $N$. A supplied initial bracket requires its own measured acquisition cost. The local stencil assumes specified-time random access, or repeated reproducible experiments with the same calibration. Single forward-only traversal has a different time constraint. All dimensionless node times translate by $t=t_0+x/v_0$.

## Exact clock density and a fixed finite angle design {#native-s-arc-exact-density-finite-angle}

In the literal Hopf common-clock model of the preceding sections, write $x=v_0(t-t_0)$, $\zeta=v_0(\sigma-t_0)$, $q=v/v_0$, $\beta=b^2$, and let $f$ be the signed unwrapped inner angle with $R=f'$. The normalized clock density is
$$
 C(x)=(1-\tau'(t_0+x/v_0)^2)/v_0^2
     =K_\theta(x)+\beta R(x)^2,\quad
 K_\theta=\frac{a^2 m q^2}{(1+m\sin^2(q(x-\zeta)))^2}.
$$
The geometric parameter is $\theta=(a,q,m,\zeta,\beta)$. Take a declared compact family of admissible calibrated models on a fixed window $W=[A,B]$ with positive geometry, uniformly interior seams and the common chart hypotheses, and compact three-times differentiable seam-coordinate calibrations. Assume the entire normalized density is supplied with uniform error at most $\delta_C$ and angle values with deterministic error at most $\varepsilon$. There is a fixed finite angle design and a constant depending on the family for which the diameter of the compatible parameter set is $O(\varepsilon+\delta_C)$, in particular the compatible physical seam diameter is $O((\varepsilon+\delta_C)/v_0)$. Open intervals on which the angle rate vanishes are permitted.

The five continuous functions $V=(K_a,K_q,K_m,K_\zeta,R^2)$ are linearly independent by the native seam identities. In fact a relation among the first four reduces, after differentiating $K^{-1/2}$ in parameters, to the independence of $1,\cos(2qy),\sin(2qy),y\sin(2qy)$ on an open interval, where $y=x-\zeta$. The two amplitude coefficients of $K^{-1/2}$ determine $a,m$ at fixed $q$. A relation with nonzero coefficient of $R^2$ makes the square analytic. Matching its derivatives at the seam and using the positive jump of $R'$ gives $R(\zeta)=0$, $R'_-=-2mq^2$, $R'_+=2mq^2$. Smooth relative calibration then gives $[R'']=4mq^3(3m+1)>0$. Differentiating the relation at the seam makes the translation coefficient vanish because $K''(\zeta)\ne0$. The remaining geometric functions are even about the seam and force $R^2$ to be even analytic. Its one-sided cubic coefficients $R'_-R''_-$ and $R'_+R''_+$ would both vanish, contradicting the positive second-rate jump. This argument is independent of whether $R$ has flat intervals.

For distinct parameter vectors from the family define the normalized scalar function
$$
 S(x)=\frac{K_{\theta_1}(x)-K_{\theta_0}(x)+(\beta_1-\beta_0)R_0(x)^2}
 {\|\theta_1-\theta_0\|}.
$$
These functions have a uniform positive lower bound $\lambda$ on their sup norms. Otherwise compactness gives a limiting model and a limiting pair. If the parameter difference tends to zero, normalize it to a unit direction and extract a subsequence. The derivative formula converges uniformly to the corresponding nonzero linear combination of the five independent functions, a contradiction. If the parameter difference stays positive, the limiting identity has the form $K_1-K_0+(\beta_1-\beta_0)R_0^2=0$. If the beta values are distinct, the square is analytic and has the symmetric zero-rate jets above. Its first derivative vanishes at the first seam, making $K_1'$ zero there. The common chart has only the candidate's own seam as a critical point, so both seams coincide. Evenness of the two geometric functions gives the same cubic contradiction. If the beta values coincide, equality of the nonconstant cosine forms for $K^{-1/2}$ identifies the remaining parameters. Both possibilities contradict distinct parameters.

The functions $S$ are uniformly equicontinuous, by the integral of the geometric derivatives along the segment joining the parameter values and compactness of the rates. Thus some fixed uniform partition of $W$ into positive-length cells has the property that each such $S$ has fixed sign and absolute value at least $\lambda/2$ on an entire cell. Denote the cell length by $h_0$ and let $M=\sup\|R\|_\infty$, $\beta_{\max}=\sup\beta$ over the compact family. Every two compatible models satisfy $\|C_1-C_0\|_\infty\le2\delta_C$. Put $D=\|\theta_1-\theta_0\|$. If $\|C_1-C_0\|_\infty>\lambda D/4$, then $D<8\delta_C/\lambda$. Otherwise the clock identity
$$
 \beta_1(R_1^2-R_0^2)=C_1-C_0-D S
$$
has fixed sign and absolute value at least $\lambda D/4$ on the selected cell. The rate with larger absolute value is strictly nonzero there and has constant sign by continuity. Hence $R_1-R_0$ also has fixed sign, even if the smaller rate crosses zero, and its absolute value is at least $\lambda D/(8\beta_{\max}M)$. Integrating over the cell bounds the angle increment difference below by $h_0\lambda D/(8\beta_{\max}M)$. Sampling all partition endpoints, the increment difference of two compatible models is at most $4\varepsilon$. Therefore
$$
 D\le\max\left\{8\delta_C/\lambda,
       32\beta_{\max}M\varepsilon/(h_0\lambda)\right\}.
$$
This global proof uses the same finite grid for all admissible models, without a pilot fit or a division by a possibly vanishing rate.

### Exact equal-density models with distinct seams

A concrete compact two-model family requires at least one angle query, even when the complete density is supplied exactly. Put $d=1/1000$, $W=[-2d,2d]$, $a=m=q=1$, $\beta=1/2$, and take the two seam positions $s=\pm d$. Define
$$
 C(x)=1+x(x^2-d^2)^3/d^4,\qquad
 K_s(x)=(1+\sin^2(x-s))^{-2},\qquad
 R_s(x)=\sqrt{2(C(x)-K_s(x))}.
$$
For $y=x-s$ with $|y|\le3d$, one has $1-K_s\ge y^2/4$ and $|C-1|/y^2\le162d$. Hence $C-K_s\ge(11/125)y^2$. The positive analytic quotient by $y^2$ extends across the seam. At either seam the density jets through order three are $(1,0,0,48)$, while $K_s''=-4$ and $K_s'''=0$. Consequently $R_s=|y|\sqrt{2(C-K_s)/y^2}$ has jets $R'_-=-2,R'_+=2,R''_-=-8,R''_+=8$.

For literal phase admissibility take $k=1/\sqrt2$, $F_s(y)=R_s(y+s)$, $D(y)=(1+\sin^2y)^{-2}-1/4>0$, and reconstruct $g_s=kF_s+\sqrt{k^2 F_s^2+D}$. The positive control and the actual two branches of the chart define $\psi_s'=-g_s/k-P'$. Their jumps $[P'']=-4$, $[P''']=-16$ are canceled by $[g_s'/k]=4$, $[g_s''/k]=16$ since the squared one-sided rate slopes agree. Thus the relative calibration is three-times differentiable across the seam with Lipschitz third derivative. Smooth positive extensions beyond the observed endpoints give a common short chart if needed. The two models form a compact admissible family. With $v_0=1/10$, $\tau'^2=1-v_0^2 C>0.98$ throughout, so integrating from a common clock origin gives identical physical clocks. Their physical seams differ by $2d/v_0$, and their angles differ since one rate vanishes at one seam while the other is positive there.

Any procedure using zero angle queries therefore has worst physical seam error at least $d/v_0$ on this family. In the sector where $R(\zeta)\ne0$, the exact density has its unique derivative jump at the seam, of size $2\beta R(\zeta)[R']$, locating it with zero angle queries. For compact families containing the two models above the finite-angle query order is consequently constant and nonzero for shrinking noise targets. The exact-density and uniform-error density assumptions concern the complete function. Finite noisy cumulative-clock observations have a distinct acquisition problem. The fixed angle grid may be traversed in one forward pass of physical duration $(B-A)/v_0$ with exact timestamps.
