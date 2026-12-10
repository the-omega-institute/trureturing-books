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
