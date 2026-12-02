# Reunion readings of a local clock field

## Finite resolution of a local clock from six reunion readings {#clock-field-six-reunion-readings}

<a id="finite-resolution-of-a-local-clock-from-six-reunion-readings"></a>

<a id="ou-c7-mirror-clock-einstein-hessian"></a>

**What does the sum of the two opposite orders of a right turn measure?** `MODEL` Consider the wider family of stationary spacetimes $g=\Omega(\mathbf x)^2\eta$, where $\eta$ is Minkowski and $\Omega>0$ is three times continuously differentiable. Use one marked optical Cartesian chart. Calibrate at the starting point $p$ by its stationary clock and set $f(\mathbf x)=\Omega(\mathbf x)/\Omega(p)$. Use the schedules of the [right-turn comparison](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-einstein-right-turn-clock-slice), with $R$ measured in the fixed optical chart. Divide each elapsed proper time by $\Omega(p)T\sqrt{1-v^2/c^2}$ to obtain the route average $M=\int_0^1 f(\mathbf x(u))du$, with $u=t/T$. For orthogonal unit vectors $e,j$, the direct route is $\mathbf x_D=p+Ru(e+j)$. The folded routes start along $e$ and $j$, respectively. With $w=e-j$ and $m(u)=\min(u,1-u)$ their coordinates are $\mathbf x_\pm=\mathbf x_D\pm R m(u)w$.

`ARGUED` From the three reunion clocks form the half-difference $O=(M_+-M_-)/2$ and the mean folded reading minus the direct reading $E=(M_++M_-)/2-M_D$. Expand on either side of the direct route in direction $w$. Since $\int_0^1m\,du=1/4$ and $\int_0^1m^2\,du=1/12$, this gives

$$
O=\tfrac R4\,df_p(w)+O(R^2),\qquad E=\tfrac{R^2}{24}\,\nabla^2 f_p(w,w)+O(R^3).
$$

Here $\nabla^2$ denotes ordinary spatial second derivatives in the fixed chart. Since $f(p)=1$, the clock combination

$$
Q(w)=\lim_{R\to0}\frac{24}{R^2}\left(E-\tfrac43 O^2\right)
=-\nabla^2(1/f)_p(w,w)
$$

tests the second derivative of the reciprocal rate. Take $w=e_i+e_j$ and $e_i-e_j$ for $i<j$, reversing the second guide to obtain the plus sign. The six readings determine the entire symmetric matrix. The difference between signs gives four times the corresponding off-diagonal entry. Their half-sum gives a sum of two diagonal entries, and the three such sums determine all three diagonal entries.

Passing all six tests at one point determines the second derivatives there. For example, $\Omega=1+\lambda x_1^3>0$ near the origin with $\lambda\ne0$ passes all six there. Repeating the measurements throughout a connected open region uses $1/f=\Omega(p)/\Omega$. All readings vanish everywhere exactly when $1/\Omega$ is affine in the fixed coordinates. This recovers the form of the [stationary conformal vacuum family](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock). A prescribed cosmological constant further requires the affine slope to have the correct magnitude, which can be checked by first-order clock measurements. Finite arcs approximate the limits above.

<a id="ou-c7-mirror-clock-resolution"></a>

**At what arc size can a noisy clock resolve second-order changes in its rate?** Repeat the [three reunion routes](#ou-c7-mirror-clock-einstein-hessian) after reversing both guide directions. This gives six normalized clock readings on opposite sides of the same source. Write $O_R,E_R$ for the half-difference and mean folded reading minus the direct reading in the original orientation, and $O_{-R},E_{-R}$ after reversal. Form $v=(O_R-O_{-R})/2$ and $u=(E_R+E_{-R})/2$. On a ball containing the six routes assume $|\nabla f|\le G$ and operator-norm bounds $D_3,D_4$ on its third and fourth derivatives.

`ARGUED` Take the half-difference and half-sum of $f(p+\mathbf x)$ and $f(p-\mathbf x)$. The remainder after the linear term of the half-difference is at most $D_3|\mathbf x|^3/6$. The remainder after the quadratic expansion of the half-sum is at most $D_4|\mathbf x|^4/24$. Since $|\mathbf x|\le\sqrt2 R$ and $w=e-j$,

$$
\left|v-\tfrac R4 df_p(w)\right|\le \tfrac{\sqrt2}{3}D_3R^3,\qquad
\left|u-\tfrac{R^2}{24}\nabla^2 f_p(w,w)\right|\le \tfrac13 D_4 R^4 .
$$

Both $|v|$ and $|Rdf_p(w)/4|$ are at most $\sqrt2 GR/4$. If each normalized reading has absolute error at most $\sigma$, the errors in $u,v$ are at most $2\sigma,\sigma$, respectively. Compute $\widehat Q=24(u_{\rm obs}-4v_{\rm obs}^2/3)/R^2$ from the measurements. Factoring the difference of squares gives the bound for $Q(w)$ above

$$
|\widehat Q-Q(w)|\le BR^2+\frac{48\sigma+32\sigma^2}{R^2}+
\frac{16\sqrt2 G\sigma}{R},\qquad B=8D_4+\tfrac{32}{3}G D_3 .
$$

For $B>0$ one may take $R=((48\sigma+32\sigma^2)/B)^{1/4}$ if the guide region allows it. With fixed derivative bounds the resulting error is $O(\sqrt\sigma)$. Here $\sigma$ bounds each elapsed time after normalization by its speed factor and time scale.

Two indistinguishable preparations give a matching order. Let $a=w/\sqrt2$, $D_4>0$, $0<\sigma<1$, $\ell=(\sigma/(2D_4))^{1/4}$, and take

$$
f_\pm(p+\mathbf x)=1\pm\tfrac{\sigma}{2}
\bigl(1-\cos(\mathbf x\cdot a/\ell)\bigr).
$$

Both positive rates equal one at $p$ and have vanishing gradient there. Their fourth-derivative norms are at most $D_4$. They satisfy any fixed positive bounds $G,D_3$ for sufficiently small $\sigma$. The normalized average on every guide lies within $\sigma$ of one, so the entire constant record is consistent with either model. Yet the two $Q(w)$ values are $\pm\sqrt{2D_4\sigma}$. When the reading errors may be correlated, adding more routes with the same kind of readout cannot improve the worst-case error order.

<a id="ou-c7-signed-zero-mirror-clock"></a>

**Can clocks storing only Riemann-zero phases test the second derivative of the reciprocal rate?** For the [three corrected readings of the mirrored turn](#ou-c7-mirror-clock-einstein-hessian) $M_+,M_-,M_D$, choose a pair of ordinates $\pm\gamma$, $\gamma>0$, from the zero spectrum of $\zeta$. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) fixes the real part of these zeros at $1/2$. First retain the positive-height label and choose a calibrated gain giving $\kappa=g\gamma\ne0$. Store $U_j=\exp(i\phi+i\kappa M_j)$ on each route. The shared reference phase $\phi$ in a trial may be unknown. Take the imaginary parts of two products

$$
o=\frac{\Im(U_+\bar U_-)}{2\kappa},\qquad
e=\frac{\Im(U_+U_-\bar U_D^{\,2})}{2\kappa}.
$$

`ARGUED` The common reference phase cancels in each product. Put $O=(M_+-M_-)/2$ and $E=(M_++M_-)/2-M_D$. The two readings equal $\sin(2\kappa O)/(2\kappa)$ and $\sin(2\kappa E)/(2\kappa)$. At fixed gain, $O=O(R)$ and $E=O(R^2)$. The bound $|\sin x-x|\le |x|^3/6$ gives $o-O=O(R^3)$ and $e-E=O(R^6)$. The limit of $24(e-4o^2/3)/R^2$ thus recovers $Q(w)$ above, using phase products throughout.

If both heights have equal weight and the sign goes unrecorded, the result depends on what else the instrument retains. Take $f_1=(1+\mathbf b\cdot\mathbf x)^{-1}$ and $f_2=2-f_1$ on a ball where both are positive, calibrated at the origin. Every corrected route gives $M_j^{(2)}=2-M_j^{(1)}$. Suppose one common sign $S=\pm1$ is equally likely in each trial and the instrument reads only the inter-route phases $e^{iS\kappa(M_j-M_l)}$. Their full joint distribution is identical in the two models, with sign reversal pairing every record of that trial. For repeated observations the same argument applies if the full sequence of signs has a law invariant under simultaneous reversal. Independent fair signs on successive trials satisfy this condition. At the origin the first model gives $Q_1(w)=0$, while the second gives $Q_2(w)=-4[df_1(w)]^2$. The observations therefore leave the two second-order clock laws indistinguishable whenever $\mathbf b\cdot w\ne0$.

A phase reference supplies an additional reading. For the phase difference $\kappa d$, insert a known quarter-period bias before pairing the heights, with $S$ multiplying the bias as well. The paired reading becomes $\cos(\kappa d+\pi/2)=-\sin(\kappa d)$. For the reflected fields above, choose $d=M_+-M_-$. If $\mathbf b\cdot w\ne0$, this sine reading is nonzero for sufficiently small $R$ and resolves the two models. Multiplication by $i$ after pairing gives $i\cos(\kappa d)$. The protocol uses the signed zero ordinates, their common sampling rule and the point where the reference enters the measurement.

## Clock fields, translated guides and reunion protocols {#clock-field-guides-and-reunions}

<a id="clock-field-rational-clock-split"></a>

**Which travelling-clock readings are possible at the same arc spread, endpoints and total laboratory time?** `MODEL` Take the diameter section of §38.18.2. The outer semicircle has radius $R$, and the inner S guide joins two tangent semicircles of radius $R/2$. Each guide has length $L=\pi R$. Their greatest distances from the diameter axis are $R$ and $R/2$, respectively. Use the laboratory spacetime metric $ds^2=-c^2dt^2+dx^2+dy^2$ and measure guide arclength by $d\ell^2=dx^2+dy^2$. Traverse either guide once, forward, from the same start to the same finish in a fixed laboratory duration $T$. Put $\lambda=L/(cT)<1$ and reach the halfway arclength mark at time $zT$. On the S guide this mark is the tangential junction. [Geometry and common arclength speed of the Taiji S arc](#clock-field-fixed-clock-field)

`ARGUED` For $\lambda/2\le z\le1-\lambda/2$, applying Jensen’s inequality to $\sqrt{1-v^2/c^2}$ separately on each half gives the maximum proper-time ratio at the prescribed mark time,
$$
\frac{\tau_{\max}(z)}{T}
=\sqrt{z^2-(\lambda/2)^2}+\sqrt{(1-z)^2-(\lambda/2)^2}.
$$
Constant arclength speed on each half attains this value. The right side is symmetric and strictly concave in $z$, so the unique optimal split under the total budget is $z=1/2$. Constant speed throughout attains the upper bound $\sqrt{1-\lambda^2}$. A light-speed segment at a causal endpoint contributes zero proper time. Once the guide is specified, its radius enters through the distance travelled. The clock experiment also requires the measured duration or a speed calibration.

`CERT` Set $\lambda=15/17$. Uniform speed $15c/17$ on either guide yields $8T/17$ on the travelling clock. Keeping that very guide, allocate $61T/136,75T/136$ to its two equal lengths. The speeds become $60c/61,4c/5$, giving proper times $11T/136,45T/136$ and total $7T/17$. All these clock ratios are rational. The physical outer radius is $R=15cT/(17\pi)$.

In the same flat metric, choose units with $c=1$ and compare the direct segment from $(0,0)$ to $(3,4)$ with two segments turning at right angles at $(3,0)$. Fix $T=661/60$ and keep the speed constant on each segment. One allocation $(15/4,109/15)$ gives proper times $(9/4,91/15)$ totalling $499/60$. A second allocation $(87/20,20/3)$ gives $(63/20,16/3)$ totalling $509/60$. The uniform direct clock reads $589/60$. Each entry satisfies $\tau_j^2=(\Delta t_j)^2-\ell_j^2$. Changing only the time of passage through the same spatial corner gives a difference of $1/6$ on reunion at the same final event. This right angle is in the Euclidean laboratory plane. The S guide itself has a common tangent at its junction.

<a id="clock-field-fixed-clock-field"></a>

**Which clock fields can S-arcs between one pair of endpoints measure?** `MODEL` Take the diameter $[-R,R]$ as the $x$-axis and traverse the §38.18 arcs at a prescribed planar speed $v$. A passive clock accumulates $T=v^{-1}\int L(x,y)\,d\ell$ in a static positive field $L$. Keep the center and radius fixed. The left and right inner semicircles have radii $pR,(1-p)R$. For $\sigma=+1$ the left arm and outer arc bend upward and the right arm downward. Use $\sigma=-1$ for their mirror. Moving the center and shrinking the radius supplies additional spatial derivative data. [Clock fields with moving centers](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)

`ARGUED` For $L=a+bx+cy+dx^2+exy+fy^2$, measure $D_\sigma(p)=v(T_{\mathrm{outer},\sigma}-T_{\mathrm{S},\sigma})$. The exact difference is
$$
D_\sigma(p)=\frac{\pi R^3}{2}p(1-p)(d+3f)+\sigma\big[4R^2(1-p)c+2R^3p(1-p)e\big].
$$
Each moment follows by substituting $x=x_0+r\cos\theta,\ y=\sigma r\sin\theta,\ d\ell=r\,d\theta$ on a semicircle. Averaging the mirrors gives $d+3f$. Dividing their half-difference by $1-p$ gives an affine function of $p$, so two distinct splits determine $c,e$. Every switch gives equal times in both orientations exactly when $c=e=d+3f=0$. Even if all total route times are retained, the kernel has basis $x$ and $3x^2-y^2-R^2$. Indeed the mean of the two outer times multiplied by $v/(\pi R)$ is $a+R^2(d+f)/2$. Repeating the experiment on the perpendicular diameter of the same disk recovers $b$ and $f+3d$, determining all six coefficients.

For smooth fields the kernel is infinite-dimensional even when each inner arm is timed separately. In the open upper half-disk put $u=x+R,\ t=R-x$. The radii of the semicircles through a point and anchored at the left and right endpoints are
$$
r=\frac{u^2+y^2}{2u},\qquad s=\frac{t^2+y^2}{2t}.
$$
These coordinates map the upper half-disk onto $0<r,s<R,\ r+s>R$, with inverse $u=2R(R-s)/(2R-r-s),\ y=\sqrt{2ru-u^2}$. Put $J=|\partial(r,s)/\partial(x,y)|$. Arclength along a curve of fixed $r$ is $|\nabla r|\,ds/J$, and along fixed $s$ the letters interchange. Since $|\nabla r|=r/u,\ |\nabla s|=s/t$ and $u(R-r)=t(R-s)$, the two elements are $r(R-r)w\,ds$ and $s(R-s)w\,dr$, with $w=1/[Ju(R-r)]>0$. Choose a smooth function $\psi$ compactly supported inside the coordinate triangle and set $h=(\partial_r\partial_s\psi)/w$, extended by zero outside the upper half-disk. The integral of $h$ along either family vanishes by integration of a compactly supported derivative. Disjoint support rectangles give arbitrarily many independent perturbations. For sufficiently small $|\epsilon|$, the positive clock $1+\epsilon h$ gives exactly the same times as the constant clock $1$ on both outer arcs and on every individual arm.

<a id="clock-field-translated-clock-field"></a>

**Can translations of one arc pair identify a spatial clock field with the split, radius and orientation fixed?** `MODEL` In the [fixed-endpoint clock experiment](#clock-field-fixed-clock-field), take radius $R>0$, split $p=1/2$, an upper outer semicircle, an upper left S-arm and a lower right S-arm. Translate the apparatus to all centers $a$ in the plane at the same reference arc speed $v$. Write the rate as a constant background $L_0$ plus a perturbation $q\in L^2(\mathbb R^2)$. Let $\mu$ be outer arclength measure minus S-arclength measure. Multiplying the clock difference by $v$ gives
$$
M q(a)=\int q(a+x)\,d\mu(x).
$$
The equal lengths cancel the background. For a square-integrable perturbation the integral exists at almost every center.

`ARGUED` Exact differences at all centers determine $q$ up to equality almost everywhere. Compact support makes $\widehat\mu$ a complex-valued real-analytic function. The height moment of the outer arc is $\int y\,d\ell=2R^2$, while the moments of the two S-arms cancel. Hence $\partial_{\xi_y}\widehat\mu(0)=-2iR^2$ for the Fourier kernel $e^{-i\xi\cdot x}$. The zero set of a nonzero real-analytic function has measure zero. Since $\widehat{Mq}(\xi)=\widehat\mu(-\xi)\widehat q(\xi)$, identical differences force the Fourier transforms of the perturbations to agree almost everywhere.

Even a scan over the entire plane has no uniform inverse error bound in $L^2$. Take a nonzero real smooth compactly supported envelope $\chi$ and put $q_k(x)=\chi(x)\cos(kx_1)$. Then $\|q_k\|_2\to\|\chi\|_2/\sqrt2$ while $\|Mq_k\|_2\to0$. For fixed $\xi$, projecting the weighted arclength $e^{-i\xi\cdot x}d\ell$ of each semicircle onto its horizontal diameter gives an integrable density, including at its square-root endpoint singularities. The Riemann–Lebesgue lemma gives $\widehat\mu(\xi\pm k e_1)\to0$. Applying dominated convergence to the modulated copies of $\widehat\chi$ and using Plancherel's identity proves the limit for the clock difference. A background $L_0>\|\chi\|_\infty$ keeps every rate field positive. These conclusions concern clocks carried along the prescribed arcs in the translated planar apparatus.

<a id="clock-field-translated-orthogonal-response"></a>

**Which clock-field readings improve when the translated apparatus is also turned through a right angle?** `ARGUED` For the equal split of the [translation experiment](#clock-field-translated-clock-field), let $\mu$ be the signed timing measure for the horizontal orientation. At wave vector $(k,0)$ its Fourier multiplier is
$$
\widehat\mu(k,0)=\pi R[J_0(Rk)-\cos(Rk/2)J_0(Rk/2)]
=-\pi R^3 k^2/16+O(R^5 k^4).
$$
Here $J_0(s)=\pi^{-1}\int_0^\pi\cos(s\cos t)\,dt$. The outer arc gives the first term, and the inner centers at $\pm R/2$ produce the cosine factor. A long-wave rate variation along the diameter has only a quadratic response. Rotating the apparatus by $\pi/2$ gives a linear response to the same wave direction because the original first height moment is $2R^2$.

Write $\mu_\perp$ for the rotated timing measure. At any wave vector $\xi$ the two first-order terms form a vector of norm $2R^2|\xi|$. Each component has remainder at most $\pi R^3|\xi|^2$, since $|e^{-it}-1+it|\le t^2/2$, the measure has total variation at most $2\pi R$ and its support lies inside radius $R$. If the rate perturbation has spectral support in $k_{\min}\le|\xi|\le1/(\sqrt2\pi R)$ for some $k_{\min}>0$, Plancherel's identity gives
$$
R^2 k_{\min}\|q\|_2\le \left(\|M q\|_2^2+\|M_\perp q\|_2^2\right)^{1/2}.
$$
In this specified band the two planar scans control reconstruction error in every direction. Both difference measurements still annihilate an uncalibrated constant background.

<a id="clock-field-reunion-gyroscope"></a>

**Can two clocks on different Taiji arcs reunite with the same velocity and elapsed time, carrying gyroscopes a quarter-turn apart?** `MODEL` In one inertial laboratory in flat Minkowski spacetime, travel at constant speed $0<v<c$ along the [outer semicircle and inner S-arc](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-octant-clock-grid). Going left to right, the outer arc bends upward, and the inner arc has an upper left and a lower right arm. Return along the lower semicircle for the outer route. For the inner route, follow the reflection of its outgoing path across the vertical midline, now going right to left. Both round trips have length $2\pi R$. Both clocks have the same upward velocity at departure and reunion, giving a common instantaneous rest frame for comparing two initially aligned torque-free gyroscopes at the same event. Put $\gamma=(1-v^2/c^2)^{-1/2}$. Both clocks accumulate proper time $2\pi R/(\gamma v)$.

`ARGUED` Describe each Fermi–Walker gyroscope in rest axes obtained from the laboratory axes by the standard rotation-free boost. At constant speed in a plane, a signed turn $d\theta$ of the velocity produces a gyroscope rotation $-(\gamma-1)d\theta$ in these axes. The outer velocity makes a total turn of $-2\pi$. The four inner arms contribute $-\pi,+\pi,+\pi,-\pi$. At reunion the outer gyroscope has therefore rotated through $2\pi(\gamma-1)$ relative to the inner one in their common rest frame. The vector orientation is read modulo $2\pi$. At $v=3c/5$ we have $\gamma=5/4$. The relative rotation is then $\pi/2$ about the plane normal. Initially aligned spin axes in the plane return exactly $\pi/2$ apart, while axes along the normal remain aligned. This uses the transport law for a physical gyroscope in the plane. [Thomas rotation and the choice of rest axes](https://www.nature.com/articles/s41598-022-20942-w)

Shrinking the apparatus has an acceleration cost. On each arm of radius $r$, the proper acceleration is $\gamma^2 v^2/r$. A bound $a_{\max}>0$ therefore imposes $(\gamma^2-1)c^2\le a_{\max}R\min(p,1-p)$ at split fraction $p$. Optimizing over all splits bounds the unwrapped relative rotation by
$$
2\pi\left(\sqrt{1+\frac{a_{\max}R}{2c^2}}-1\right).
$$
An equal split attains the bound at the speed saturating the acceleration allowance. The model allows the acceleration to change at an arm junction, with continuous velocity throughout and both clocks moving at reunion. The quarter-turn requires $R\ge9c^2/(8a_{\max})$. Under a fixed acceleration allowance the attainable angle tends to zero as the apparatus shrinks.

<a id="clock-field-proper-speed-budget"></a>

**How tightly does speed variance determine the proper-time deficit on a Taiji loop?** In the [constant-speed reunion](#clock-field-reunion-gyroscope), fix the laboratory duration $T$, length $\ell=2\pi R$, mean speed $m=\ell/T$ and speed cap $m<V<c$. The [capped-speed clock interval](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) already gives the endpoints for measurable schedules with $0\le v(t)\le V$. Write $f(w)=\sqrt{1-w^2/c^2}$ and $\tau=\int_0^T f(v(t))\,dt$. At positive speed variance, the sharp fixed-mean comparison is
$$
Q_m(0)\le\frac{f(m)-\tau/T}{\operatorname{Var}(v)}\le Q_m(V),\qquad
Q_m(x)=\int_0^1(1-s)\frac{ds}{c^2 f(m+s(x-m))^3}.
$$

`ARGUED` Taylor's formula gives $f(m)+f'(m)(x-m)-f(x)=(x-m)^2 Q_m(x)$. Averaging over time cancels the linear term. The ratio is then an average of $Q_m(v)$ weighted by $(v-m)^2$. The integrand defining $Q_m$ increases with $x$, so its minimum and maximum are at the stated endpoints. To approach either constant, spend a fraction $p$ of the time at $x=0$ or $x=V$ and the rest at $(m-px)/(1-p)$. Both schedules maintain mean $m$ for small $p$, and the latter speed contributes only $O(p^2)$ to the variance. The limiting ratios as $p\downarrow0$ give the two sharp constants. In particular, two clocks can have the same length and arrival event while the variance of their speed schedules controls their deficits from the uniform-speed reading. This protocol imposes only a speed cap.

<a id="clock-field-reunion-clock-field"></a>

**Which regional rate difference disappears when only the clock at reunion is read?** `MODEL` On the two planar paths of the [constant-speed reunion](#clock-field-reunion-gyroscope), read the accumulated [passive clock field](#clock-field-fixed-clock-field), $T=v^{-1}\int L\,d\ell$. Fix the endpoints and radius $R$, with positive $x$ to the right and positive $y$ upward. Take $L=a+bx+cy+dx^2+exy+fy^2$ positive throughout the disk. On the inner outward leg the upper left arm has radius $pR$ and the lower right arm has radius $(1-p)R$. Return along the reflection across the vertical midline. On the outer path go out on the upper semicircle and return on the lower one.

`ARGUED` For all $0<p<1$ the completed round trips give
$$
v(T_{\rm out}-T_{\rm in})=\pi R^3 p(1-p)(d+3f)+4R^2(1-2p)c.
$$
The inner legs are reflections of one another under $x\mapsto-x$, so all terms odd in $x$ cancel. The full outer circle has zero height moment. The inner route covers two upper arms of radius $pR$ and two lower arms of radius $(1-p)R$, for total height moment $4R^2(2p-1)$. The even quadratic terms are invariant under both axial reflections, giving twice their one-way difference. The split $p=1/2$ determines $d+3f$. Any unequal split then determines $c$. All splits have equal readings precisely when $c=0$ and $d+3f=0$.

For example, take $L=1+\epsilon xy/R^2$ with $0<|\epsilon|<2$. Every split gives the same completed round-trip readings as the uniform field. Record the clocks also at the first meeting on the far side. The outward difference, outer minus inner, is $2\epsilon R p(1-p)/v$, and the return difference is its negative. A measured difference at the intermediate event therefore cancels exactly at reunion for this one field.

<a id="clock-field-rindler-reunion"></a>

**When do the two clocks disagree in an accelerated laboratory?** `MODEL` In Rindler coordinates on flat spacetime take $ds^2=-c^2(1+ay/c^2)^2dt^2+dx^2+dy^2$. Here $a$ is the laboratory's signed proper acceleration along $y$ at $y=0$, where a stationary clock measures $t$. Keep the coordinate speed $d\ell/dt=v$ along the prescribed guides. A stationary observer at height $y$ can implement this by setting the local speed to $v/(1+ay/c^2)$. Write $\epsilon=aR/c^2,\ \beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$ and take $0<\beta<1$, $|\epsilon|<1-\beta$, so every guided segment is timelike. The inner route uses the equally split S-arc. Its upper left and lower right arms both have radius $R/2$, and its return follows the reflection across the vertical midline. The outer clock goes out along the upper semicircle of radius $R$ and back along the lower one. The clocks meet at the far endpoint at $t=\pi R/v$ and again at the starting point at $t=2\pi R/v$. [Round-trip geometry and speed](#clock-field-reunion-gyroscope) · [Rindler coordinates and stationary observers](https://pup-assets.imgix.net/onix/images/9780691207391/9780691207391.pdf#page=42)

`ARGUED` Put $F(z)=\sqrt{(1+z)^2-\beta^2}$ and $G(z)=[F(z)+F(-z)]/2$. A moving clock on the guide accumulates proper time $d\tau=F(ay/c^2)d\ell/v$. At the far meeting the outer clock minus the inner clock reads $(R/v)\int_0^\pi[F(\epsilon\sin\theta)-G(\epsilon\sin\theta/2)]\,d\theta$, or $(R/v)[2\gamma\epsilon+O(\epsilon^2)]$ at fixed $\beta$. Upon returning to the starting point, their difference is
$$
\Delta\tau=\frac{2R}{v}\int_0^\pi[G(\epsilon\sin\theta)-G(\epsilon\sin\theta/2)]\,d\theta
=-\frac{R}{v}\left[\frac{3\pi}{8}\beta^2\gamma^3\epsilon^2+O(\epsilon^4)\right].
$$
The return cancels the first-order term in the acceleration. At final reunion the outer clock has accrued strictly less proper time for every admissible nonzero $\epsilon$. Indeed $F''(z)=-\beta^2/F(z)^3$, so $G'(0)=0$ and $G$ decreases strictly for positive admissible arguments. For $u=|\epsilon|$, bound $-F''$ on $[-u,u]$ by its endpoint values, integrate twice and use $\int_0^\pi\sin^2\theta\,d\theta=\pi/2$. This gives finite bounds on the measured difference,
$$
\frac{3\pi R\beta^2 u^2}{8vF(u)^3}\ \le\ -\Delta\tau\ \le\ \frac{3\pi R\beta^2 u^2}{8vF(-u)^3}.
$$
The guides supply the force and regulate the speed. The moving clocks themselves record this difference. Spacetime curvature vanishes throughout the accelerated-laboratory model.

<a id="clock-field-local-speed-reunion"></a>

**How can clocks regulated at constant local speed meet at one event?** `MODEL / ARGUED` Keep the equal-split Taiji S-arc and outer circle with their return guides. Put $n(y)=1+ay/c^2$, $0<\eta=|a|R/c^2<1$. Each closed route has length $\ell=2\pi R$. If stationary clocks and rulers along the guide measure a fixed speed $w=\beta c$, then $dt=d\ell/(wn)$ and the traveling clock accrues $d\tau=\sqrt{1-\beta^2}\,d\ell/w$. At equal local speed, each traveler therefore displays the same elapsed time at its own crossing of the finish line. The single station clock at the start, $y=0$, records the two crossings at different times $\ell A/w,\ell B/w$. The respective arclength means of $1/n$ on the outer and inner routes are
$$
A=(1-\eta^2)^{-1/2},\qquad B=(1-\eta^2/4)^{-1/2}.
$$
Both follow from the circle average $(2\pi)^{-1}\int_0^{2\pi}(1+z\sin\theta)^{-1}\,d\theta=1/\sqrt{1-z^2}$. The upper and lower inner semicircles together have vertical amplitude $R/2$. The ratio of the two departure-to-crossing intervals on the same station clock calibrates $k=A/B>1$. [Rindler metric and guides](#clock-field-rindler-reunion)

Keep the outer local speed at $w$. One option is to send the inner traveler at the same $w$ and let it stop and wait at the station after returning. With an ideal instantaneous stop, proper time during the wait equals the interval on the station clock. A second option is to set the inner local speed to $w/k$ throughout. It then arrives just as the outer traveler crosses the line. Both protocols give the same final reunion event at $t=\ell A/w$. The excess elapsed time of the inner clock over the outer one in each protocol is
$$
\Delta\tau_{\rm wait}=\frac{\ell}{w}(A-B),\qquad
\Delta\tau_{\rm slow}=\frac{\ell}{w}\left[\sqrt{k^2-\beta^2}-\sqrt{1-\beta^2}\right].
$$
Both are strictly positive. The bracket in the second expression increases strictly with $\beta$ from its limit $k-1$ at zero to $\sqrt{k^2-1}$ at one. The first bracket is $B(k-1)>k-1$. Thus the ordering of the two time advantages reverses with speed precisely when $B^2(k-1)<k+1$. `CERT` At $\eta=1/2$, one has $k=\sqrt5/2,\ B=4/\sqrt{15}$, and the crossover speed satisfies
$$
\beta_*^2=1-\frac14\left[(k+1)/B-B(k-1)\right]^2,\qquad \beta_*\simeq0.26431536.
$$
The waiting traveler accumulates more proper time below this speed, and the uniformly slower traveler accumulates more above it. Comparing the traveling clocks requires only the final reunion.

## Changing the radius, orientation and speed of an arc guide {#clock-field-arc-guide-readings}

<a id="clock-field-two-speed-curvature"></a>

**Can two speed settings on the same arc guides distinguish laboratory acceleration from tidal curvature?** `MODEL` Place the [equal-split Taiji loops of the accelerated laboratory](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rindler-reunion) in the static metric $ds^2=-c^2N(y)^2dt^2+dx^2+dy^2$, with positive $C^4$ lapse $N$ and $N(0)=1$. Write $g=N'(0),\ k=N''(0)$. Each run uses a fixed coordinate arclength speed $v$, implemented as local speed $v/N(y)$ by stationary observers. Let $\beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$ and choose a disk with $N>\beta$. At the common reunion event let $\Delta\tau_v$ be outer minus inner proper time.

`ARGUED` Set $F_v(y)=\sqrt{N(y)^2-\beta^2}$ and $G_v(y)=(F_v(y)+F_v(-y))/2$. The upper and lower arcs give the exact difference $(2R/v)\int_0^\pi [G_v(R\sin\theta)-G_v(R\sin\theta/2)]\,d\theta$. For the normalized reading $D_v(R)=8v\Delta\tau_v/(3\pi\gamma R^3)$ this yields
$$
\left|D_v(R)-\big[k-(\gamma^2-1)g^2\big]\right|
\le \frac{5R^2}{64\gamma}\max_{|y|\le R}|F_v^{(4)}(y)|.
$$
The quadratic term comes from $F_v''(0)=\gamma k-\beta^2\gamma^3 g^2$. Expand the even function $G_v$ to third order. For $u\ge0$ the difference of its integral remainder kernels at $u$ and $u/2$ is nonnegative. The difference of the remainders thus has absolute value at most $\max|F_v^{(4)}|(u^4-(u/2)^4)/24$. Substitution of $u=R\sin\theta$ and $\int_0^\pi\sin^4\theta\,d\theta=3\pi/8$ gives the stated bound.

Use two speeds with $\lambda_i=\gamma_i^2-1$ and $\lambda_2>\lambda_1$, and write $d_i$ for their small-radius limits. The readings give
$$
g^2=\frac{d_1-d_2}{\lambda_2-\lambda_1},\qquad
k=\frac{\lambda_2 d_1-\lambda_1 d_2}{\lambda_2-\lambda_1}.
$$
The central laboratory has proper acceleration of magnitude $c^2|g|$. Using the derivative convention $\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}$ for $R^\rho{}_{\sigma\mu\nu}$ gives the orthonormal curvature component $R_{\hat0\hat y\hat0\hat y}=N''(0)/N(0)=k$ at the center. A linear lapse, for example, can give a nonzero time difference with $k=0$. At finite radius propagate the measurement errors and the fourth-derivative bound through the two linear formulas. The inference uses the stated static metric and speed protocol.

<a id="clock-field-planar-tidal-clock"></a>

**With only one speed setting, can rotated guides and an intermediate clock reading recover tidal curvature?** `MODEL` Allow the smooth static lapse $N(x,y)$ of the [two-speed experiment](#clock-field-two-speed-curvature) to vary in both planar directions, keeping the spatial metric Euclidean. Fix coordinate speed $0<v<c$ and normalize $N(0)=1$. Set $\boldsymbol g=\nabla N(0),\ H=\nabla^2N(0)$ and $K=H-(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$. For the equal split let $t$ be the oriented unit diameter, and let $n$ be its counterclockwise quarter-turn. The outward outer arc bends toward $n$. At each radius record outer minus inner proper time both at the first meeting on the far side and at final reunion. Define
$$
B_t=\lim_{R\downarrow0}\frac{v\Delta\tau_{\rm far}}{2\gamma R^2},\qquad
D_t=\lim_{R\downarrow0}\frac{8v\Delta\tau_{\rm loop}}{\pi\gamma R^3}.
$$

`ARGUED` The outward arclength difference has first moment $2R^2 n$. Over the full trip the signed measure is the outer circle minus two circles of radius $R/2$ centered at $\pm Rt/2$. Its odd moments vanish. Its second moment matrix in the $(t,n)$ basis is $\pi R^3\operatorname{diag}(1,3)/4$. The local accumulation rate $\sqrt{N^2-\beta^2}$ has gradient $\gamma\boldsymbol g$ and Hessian $\gamma K$ at the center. Thus
$$
B_t=\boldsymbol g\cdot n,\qquad D_t=3\operatorname{tr}K-2t^\mathsf T Kt.
$$
Use $t=e_1,e_2,(e_1+e_2)/\sqrt2$ and call the full-loop readings $D_1,D_2,D_{45}$. With $S=(D_1+D_2)/4$ the components are
$$
\boldsymbol g=(-B_{e_2},B_{e_1}),\qquad
K_{11}=(3S-D_1)/2,\quad K_{22}=(3S-D_2)/2,\quad K_{12}=S-D_{45}/2 .
$$
Adding $(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$ recovers all three in-plane tidal components $R_{\hat0 i\hat0 j}=H_{ij}$ under the curvature convention of the two-speed experiment. With only the two axial orientations, the mixed curvature $H_{12}$ can vary without affecting either full-loop limit. At fixed speed a $C^4$ lapse gives truncation errors of order $R$ and $R^2$ for the normalized intermediate and full-loop readings, respectively. [A general clock protocol for measuring the gravitational field](https://doi.org/10.1103/PhysRevD.98.024032)

<a id="clock-field-two-speed-all-radii"></a>

**If both paths keep reporting equal times as the apparatus shrinks, when does this force a uniform rate throughout the section?** `MODEL` Use the [two coordinate speed settings](#clock-field-two-speed-curvature). It now suffices that $N(y)$ be continuous with $N(0)=1$ and $N>\beta_2>\beta_1>0$ on $[-R,R]$. At each radius $r=R,R/2,R/4,\ldots$ complete the outer circle and the equal-split inner Taiji loop at each speed $v_i=c\beta_i$.

`ARGUED` If every reunion difference vanishes at both speeds, then $N(y)=1$ throughout $[-R,R]$. Take $\Theta$ uniform on $[0,2\pi]$ and set $A_i(r)=\mathbb E\sqrt{N(r\sin\Theta)^2-\beta_i^2}$. The heights sampled by the inner loop have the same distribution as on a circle of radius $r/2$. The clock difference is exactly $(2\pi r/v_i)[A_i(r)-A_i(r/2)]$. Repeated halving and continuity give $A_i(R)=A_i(0)=\sqrt{1-\beta_i^2}$.

On the outer circle put $Y=\sqrt{N(R\sin\Theta)^2-\beta_1^2}$ and $f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$. The two known means satisfy $\mathbb E f(Y)=f(\mathbb E Y)$. Strict concavity of $f$ on the sampled interval forces $Y$ to be constant almost surely. Since $R\sin\Theta$ has support on the whole height interval, continuity gives $N=1$ at every point.

Equal times at all radii for one speed are compatible with genuine tidal curvature. Fix $\beta_1$, choose a sufficiently small nonzero $h$, set $a=\sqrt{1-\beta_1^2}$ and take $N(y)=\sqrt{\beta_1^2+(a+hy)^2}$ with $a+hy>0$ throughout the section. The accumulation rate is $a+hy$, with mean $a$ on every circle, while $N''(0)=\beta_1^2h^2>0$. The second speed tests spatial variation left undetermined by these identical readings at the first speed.

<a id="clock-field-finite-radii-rms"></a>

**Can a finite set of shrinking arcs constrain the regional rate when every clock reading has an error allowance?** `MODEL` In the section of the [two-speed nested-radius experiment](#clock-field-two-speed-all-radii), assume $L\le N\le U$ with $L>\beta_2>\beta_1$, and $|F_i''|\le H_i$ for $F_i(y)=\sqrt{N(y)^2-\beta_i^2}$. At $r_j=R/2^j$ measure only $j=0,\ldots,m-1$. Suppose the true absolute clock difference is bounded by $\eta_i$ seconds on every measured circle. Adding instrumental error to an observed absolute difference gives such a bound.

`ARGUED` With uniform angle $\Theta$, set $A_i(r)=\mathbb E F_i(r\sin\Theta)$. Convert each clock difference into $A_i(r_j)-A_i(r_{j+1})$ and sum. Symmetry cancels the linear term at the smallest radius, giving
$$
|A_i(R)-F_i(0)|\le e_i,\qquad
e_i=\frac{v_i\eta_i}{2\pi R}(2^m-1)+\frac{H_i(R/2^m)^2}{4}.
$$
At fixed clock resolution, each smaller step amplifies the normalized reading error in the first term. The second term decreases with the final radius.

Write $\delta=\beta_2^2-\beta_1^2$, $M=\sqrt{(L^2-\beta_1^2)/(L^2-\beta_2^2)}$ and $\kappa=\delta/(U^2-\beta_2^2)^{3/2}$. For $Y=F_1(R\sin\Theta)$ the function linking the two speeds is $f(z)=\sqrt{z^2-\delta}$, with $f'\le M$ and $-f''\ge\kappa$. Thus
$$
\mathbb E\!\left[(N(R\sin\Theta)-1)^2\right]
\le \operatorname{Var}(Y)+e_1^2
\le \frac{2(Me_1+e_2)}{\kappa}+e_1^2 .
$$
The first step uses the derivative bound of one for recovering $N=\sqrt{Y^2+\beta_1^2}$ from $Y$. Strong concavity gives $\kappa\operatorname{Var}(Y)/2\le f(\mathbb E Y)-\mathbb E f(Y)$, and the two mean bounds control the right side. The resulting mean-square rate difference is weighted by uniform angle on the outer circle. If $\eta_i=O(\eta)$ with the other scales and positive derivative bounds fixed, balancing the two terms gives a final dyadic radius of order $\eta^{1/3}$ and a root-mean-square error bound of order $\eta^{1/3}$.

<a id="clock-field-finite-radii-hidden-lapse"></a>

**Can exact two-speed agreement on an arbitrary finite list of radii exclude a smooth, nonuniform lapse?** `ARGUED` If the apparatus records only the [difference at reunion](#clock-field-two-speed-all-radii), a smooth nonconstant $N$ can pass every test on the list. Write $M_s d=\mathbb E d(s\sin\Theta)$ for uniform angle $\Theta$. List all distinct radii occurring as $r$ or $r/2$ in decreasing order $s_1>\cdots>s_m>0$, and add $s_{m+1}=0$.

First construct a smooth nonnegative even function $d$, zero near the center, with $M_{s_i}d=1$ for every listed radius. Start with an even cutoff $\chi$ that vanishes near zero and equals one outside a slightly larger neighborhood, with $0\le\chi\le1$. In each shell $s_{j+1}<|y|<s_j$ choose a nonzero smooth nonnegative even bump $u_j$ compactly supported inside the shell. The matrix $M_{s_i}u_j$ is upper triangular with positive diagonal. As the transition neighborhood shrinks, every $M_{s_i}\chi^2$ tends to one, so the corrections $\alpha_j$ obtained by solving this matrix system tend to zero. Take $d=\chi^2+\sum_j\alpha_j u_j$. The corrections are supported where $\chi=1$. For sufficiently small coefficients $d$ stays positive there and $\sqrt d$ is smooth everywhere.

Set $a=\sqrt{1-\beta_1^2}$ and $f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$. Put $q(t)=f(a)-[f(a+t)+f(a-t)]/2$. Strict concavity and analyticity give $q(t)=t^2h(t^2)$ with $h(0)>0$ and $h$ analytic near zero. On a small nonnegative interval the inverse $q^{-1}(z)$ is therefore $\sqrt z$ times a smooth function. For sufficiently small $\lambda>0$ take
$$
H(y)=\operatorname{sgn}(y)q^{-1}(\lambda d(y)),\qquad
N(y)=\sqrt{\beta_1^2+(a+H(y))^2}.
$$
The odd function $H$ vanishes near the center and is smooth, $N(0)=1$, and $N>\beta_2$ can be maintained. At the first speed the mean rate on every listed circle is $a$. At the second speed the even part of the rate is $f(a)-\lambda d(y)$, giving mean $f(a)-\lambda$ on each circle. Every radius test takes the difference of two such means. All clock differences at both speeds consequently vanish. The absolute mean at the second speed lies $\lambda$ below its central calibration, supplying a measurement that reveals the spatial variation in this example.

<a id="clock-field-absolute-ring-lapse"></a>

**If two absolute clock readings are retained, is a whole sequence of radii needed?** `MODEL` In the [two-speed section](#clock-field-two-speed-curvature), travel once around the same outer circle of radius $R$ at each of two speeds $v_i=c\beta_i$, $0<\beta_1<\beta_2$, retaining both elapsed proper times $\tau_i$. Assume the static lapse $N(y)$ is continuous and satisfies $\beta_2<L\le N\le U$ throughout the section, with $L<U$. Then $A_i=v_i\tau_i/(2\pi R)$ is the circular average of $F_i(y)=\sqrt{N(y)^2-\beta_i^2}$.

`ARGUED` Put $\delta=\beta_2^2-\beta_1^2$, $f(z)=\sqrt{z^2-\delta}$ and $Y=F_1(R\sin\Theta)$ for uniform angle $\Theta$. Strict concavity gives
$$
G=f(A_1)-A_2\ge0,\qquad
\frac{2G}{M}\le\operatorname{Var}(Y)\le\frac{2G}{\kappa},\qquad
M=\frac{\delta}{(L^2-\beta_2^2)^{3/2}},\quad
\kappa=\frac{\delta}{(U^2-\beta_2^2)^{3/2}} .
$$
Indeed $A_1=\mathbb E Y$, $A_2=\mathbb E f(Y)$ and $\kappa\le-f''\le M$. Apply Taylor's formula at the mean and take expectations. At a single radius, $G=0$ already forces constant $N$ on the entire height interval because the circular height distribution has full support there. If $G>0$, the two elapsed times quantify the variance of the rates sampled around the circle at the first speed.

For interval readings $A_i\in[a_i,b_i]$, first intersect each interval with the physical range at its speed. If both intersections are nonempty, the true $G$ lies in the intersection of $[f(a_1)-b_2,f(b_1)-a_2]$ and $[0,\infty)$. A positive lower endpoint excludes a uniform lapse even with measurement error. [A finite list of relative clock differences can miss a nonuniform lapse](#clock-field-finite-radii-hidden-lapse)

<a id="clock-field-null-speed"></a>

**Can one find the speed that makes the clocks agree using a single guide radius?** `MODEL` Use the [section whose curvature is hidden at one speed](#clock-field-two-speed-all-radii), $N(y)^2=\beta_*^2+(a+hy)^2$ with $0<\beta_*<1$, $a=\sqrt{1-\beta_*^2}$ and $h\ne0$. Fix any guide radius $R$ with $a+hy>0$ throughout the section, and keep the trial speed $\beta c$ timelike.

`ARGUED` The accumulation rate and its second derivative are
$$
F_\beta(y)=\sqrt{(a+hy)^2+\beta_*^2-\beta^2},\qquad
F_\beta''(y)=\frac{h^2(\beta_*^2-\beta^2)}{F_\beta(y)^3}.
$$
For $\beta<\beta_*$ the function is strictly convex and its even part increases strictly on the positive half-axis. For $\beta>\beta_*$ the inequalities reverse. The round trip compares this even part at $R\sin\theta$ and $R\sin\theta/2$, so at every admissible radius the outer minus inner clock difference has sign $\operatorname{sgn}(\beta_*^2-\beta^2)$. At $\beta=\beta_*$, $F_\beta(y)=a+hy$. The full paths take equal proper time while the signed outer lead at their first meeting satisfies $v_*\Delta\tau_{\rm far}=2hR^2$. Within this family a continuous speed sweep finds $\beta_*$ at the zero, the intermediate reading yields signed $h$, and these determine the central tidal component $N''(0)=\beta_*^2 h^2$.

The sensitivity of a finite speed scan also admits bounds. Let $F_{\min},F_{\max}$ be the extremes of the rate at the tested speed over the section. Integrating the second-derivative bounds twice and averaging around the circle gives
$$
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\max}^3}
\le|\Delta\tau_v|\le
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\min}^3}.
$$
If two speed settings give reliably opposite signs, they bracket $\beta_*$.
