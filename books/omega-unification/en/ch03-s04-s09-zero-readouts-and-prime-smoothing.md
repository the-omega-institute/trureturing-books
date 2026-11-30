# 3.4.1.1.9 Zero-Spectrum Readouts and Prime Smoothing

[Frame transport on a rational right triangle](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias) gives two paths to compare. Turning their transport difference into a time lag makes it accessible to paired zeros. On the prime side, the width of the observation window determines which features of the reading can be recovered.

## 3.4.1.1.9.1 Can paired zeros detect transport on the rational triangle? {#readout-ou-native-right-frame-rh-clock}

`MODEL` Compare flat transport with round Levi-Civita transport on the same rational triangle. Suppose an instrument converts the principal angle $\Phi\geq0$ of the full relative frame to a lag $g\Phi$ with fixed gain $g>0$. Paired Riemann zeros can then probe the magnitude. Flat transport gives $\Phi=0$. In the round case $\lambda=1/2$, the [spherical excess in the great two-sphere](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport) gives $\tan(\Phi/2)=\tan^2(a/2)=1/n^2$, hence

$$
\Phi=2\arctan(n^{-2}),\qquad E=3-\operatorname{tr}H=\frac4{n^4+1}.
$$

Assume classical RH and use independent readings from the centered Poisson spectrum of this chapter, with single-trial click probability $u=(1-F_\eta(g\Phi))/2$. The flat case never clicks. The round case has positive click probability at every fixed $n$. For an allowed miss probability $0<\alpha<1$, the full-spectrum cusp $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$ gives the independent readout count

$$
M_{\rm full}\sim\frac{\log(1/\alpha)}{2g c_\eta}\frac{n^2}{\log n}.
$$

Alternatively renormalize over a fixed bandwidth having positive mass, and let its second moment be $V_B>0$. Then $u\sim V_Bg^2/n^4$ and the required count is asymptotic to $n^4\log(1/\alpha)/(V_Bg^2)$. These estimates use the no-click probability $(1-u)^M$.

A different instrument first stores the frame comparison as a classical bit. Choose uniformly among three orthonormal tangent vectors $v$ and click with probability $(1-v\cdot Hv)/2$. Averaging gives exactly $E/6$. Send this bit through the [fixed-gain arithmetic channel](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-binary-transport), with conditional transmission probability $r(g)=(1-F_\eta(g))/2$. With fresh independent trials, the final round-versus-flat click probability is $2r(g)/[3(n^4+1)]$. Keeping the miss probability fixed then takes asymptotically $3n^4\log(1/\alpha)/(2r(g))$ trials. Access to the transport angle and access to an already measured bit are distinct physical assumptions.

Using arithmetic readings to recover the clock difference for the gate sequence $91\to5005$ uses the two fixed unit projection axes of that model and requires calibrated phase coverage. Let $E_D(r)$ be the [minimax clock error for two scalar readings on the full phase circle](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-hopf-clock-equivalence), each with error at most $r$. Suppose every phase is within $\delta\in[0,\pi]$ of a calibrated source phase. Each actual reading differs from its ideal reading by at most $\epsilon$ per coordinate, and the actual clock value differs from the calibrated clock $G$ by at most $\beta$, with $\epsilon,\beta\ge0$. Put $j_\delta=2\sin(\delta/2)$ and $KL=\max|G'|$. If the actual deterministic noise bound per coordinate is $\eta\ge\epsilon+j_\delta$, the minimax error $Q$ in the same absolute clock loss satisfies

$$
\max\{0,E_D(\eta-\epsilon-j_\delta)-\beta-KL\delta\}
\ \le Q\le E_D(\eta+\epsilon)+\beta.
$$

For the upper bound, take the midpoint of the ideal clock range after enlarging the error budget. For the lower bound, move both ends of an ideal common-report pair to available phases. Allowing for the phase moves and the readout deviations leaves the actual pair able to share a report. Under classical RH a zero at positive height $\gamma$ has raw Cayley phase $2\arctan(1/(2\gamma))$. In a height window $[A,A+W]$ with $A>0$, these phases lie in an arc of length $\ell\le W/(A^2+1/4)$ with $\ell<\pi$. A common phase offset still leaves a coverage radius of at least $\pi-\ell/2>\pi/2$. Using this phase for full-circle clock recovery therefore requires further coverage and calibration. [Phase coverage and clock error for zero-window readings](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7281519807)

How can this shrinking frame angle select a particular prime in the explicit formula? Use the [four-center prime-frequency filter](ch03-s04-s04-prime-frequency-clock-filters.md) with its frequency $\omega$, half-width $h=\omega/2$ and labeled acceptance rule. `MODEL` Use the sum of a known carrier and the frame signal as the accepted phase readout, $t=\omega+g_n\Phi$. For each triangle choose

$$
g_n=\frac{\omega}{2\arctan(n^{-2})}\sim\frac{\omega n^2}{2}.
$$

Flat transport places the reading at $t=\omega$, whose Fourier window contains no prime power. Round transport places it at $t=2\omega$, whose window contains only $\log2$ among the prime-power frequencies. The acceptance rule is common to both preparations, so the full-spectrum normalization and smooth-background bounds apply to both. Conversely, for the upper window edge to pass $\log2$ and give prime two nonzero weight, one must have $g_n\Phi>\log2-h-\omega>0$. Putting this fixed prime term into the window thus requires gain of at least order $n^2$.

On accepted records use the real statistic $T=(\cos(t\Gamma)-\sqrt3\sin(t\Gamma))/2$, bounded in magnitude by one. The existing certificate gives $|\mathbb E T|<1.09\cdot10^{-8}$ in the flat case and $\mathbb E T\geq(0.01069+\sqrt3\cdot0.01853)/2$ in the round case. The gap exceeds $0.02139$. Thresholding at the midpoint of the conservative bounds, Hoeffding's inequality gives $\lceil8\log(1/\alpha)/0.02139^2\rceil$ independent accepted readings as sufficient to make the error under either candidate at most $\alpha$. The raw preparation count needed to collect these accepted samples is random, with expectation equal to the accepted count divided by the acceptance probability of about $3.853\cdot10^{-11}$. The sample bound is independent of arc length, with the cost appearing in the required gain and the acceptance rate.

If the routes end at the same point and their clocks have been calibrated to agree, can a fixed-gain prime probe still distinguish their transports? Take the spherical right-corner cell of *Quantum Geometry* §29.5 with step $\epsilon=2\arctan(1/(2h))$ and $h\ge1/2$. Use horizontal Hopf lifts of $AC$ and $ABC$ from the same initial spinor. `MODEL` Assume repeatable endpoint preparations, registration of the Hopf directions in a common oriented frame, and a lag $s(x)$ commanded by a signed inner product $x$. The spectral trials are independent of the cell scale $h$ and retain the signed zero labels. [Spherical right-corner cell](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/en/ch34-s04-infinitesimal-trihedron.md?plain=1#L23)

`ARGUED` Write $H_v(q)=qv\bar q$. Native addresses $30030,1$ act by conjugation by $u=(1+i+j+k)/2$ and $\bar u=-u^2$, respectively. Since $u$ cycles $i\mapsto j\mapsto k\mapsto i$, undoing the known output rotation makes the same $H_i$ instrument report $H_k,H_j$ at these settings, respectively. Let $q_D,q_B$ be the direct and bent endpoints. For $q_B=q_De^{i\theta}$ the contrasts $(H_j(q_D)\cdot H_j(q_B),H_k(q_D)\cdot H_j(q_B))$ are $(\cos 2\theta,\sin 2\theta)$. Indeed $e^{i\theta}je^{-i\theta}=j\cos 2\theta+k\sin 2\theta$, and the two reference directions are orthogonal. The direct reference is $(1,0)$. [64-gate catalogue](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L263) · [Calibrated Hopf directions](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain)

To fix the sign of $\theta$, use the oriented basis $(k,i,j)$ for the cell and put $p=\cos(\epsilon/2)$, $r=\sin(\epsilon/2)$, $z=p-rj$, $w=p+rk$. The map $H_i$ takes $z,1,w$ to $A,B,C$, respectively, and the two short arcs between these spinors are horizontal, so take $q_B=w$. The short arc from $X$ to $Y$ lifts by left multiplication by the rotor $(1-YX)/\sqrt{2(1+X\cdot Y)}$. Its rotation axis is perpendicular to the moving base direction, so the lift velocity has zero body-frame $i$ component. Substituting $q_D=(1-CA)z/\sqrt{2(1+A\cdot C)}$ and using $\bar w(1-CA)z=2(p^2-ir^2)$ gives

$$
\bar q_Dq_B=\frac{p^2+ir^2}{\sqrt{p^4+r^4}},\qquad
\theta=\arctan\frac{1}{4h^2}.
$$

Changing the common initial phase multiplies both endpoints on the right by the same $i$-axis phase and preserves the contrasts. Their distance from the direct reference is $2\sin\theta=2/\sqrt{16h^4+1}$.

Keep $\log 2$ inside a fixed window. Put $L=\log 2$, $g=\log(3/2)/16$, $d=6g$, $Y=16\pi/L$, $A_2=L/\sqrt2$, and set $s(x)=L+d/2+gx$. The triangular density $T_a(v)=(1-|v|/a)_+/a$ has angular-frequency transform $w_a(v)=(\sin(av/2)/(av/2))^2$, with value $1$ at zero. Use the centered RH Poisson law that assigns each signed zero occurrence $\gamma$ probability $1/[S(\gamma^2+1/4)]$, with $S=\sum_\gamma(\gamma^2+1/4)^{-1}$. Put $M=1/4+2Y^2+8/d^2$. For $|\gamma|\le Q$, weight the phase cosine by $(\gamma^2+1/4)w_d(\gamma-Y)w_g(\gamma-Y)/M$ and score zero outside the cutoff. The weight lies in $[0,1]$ since $\gamma^2\le2Y^2+2(\gamma-Y)^2$ and $v^2w_d(v)\le4/d^2$. The expected score is

$$
R_Q(x)=\frac{1}{MS}\sum_{|\gamma|\le Q}
w_d(\gamma-Y)w_g(\gamma-Y)\cos\bigl(s(x)(\gamma-Y)\bigr).
$$

`ARGUED` For every $Q\ge4096$, including $Q=\infty$, all secant slopes of $R_Q$ on $[-2,2]$ lie in $[c,3c]$, where $c=gA_2/(2d^2MS)>0$. Classical RH writes the actual zeros as $1/2+i\gamma$. Remove the Poisson normalization from the positive-lag explicit formula, test it against $(T_d*T_g)(u-s)e^{-iYu}$ and take the real part to obtain $MS R_\infty$. Smooth approximation of the triangular test is justified by $w_d(v)=O(|v|^{-2})$ and zero counting. For $|x|\le2$, the inner window centers $s(x)-v$ with $|v|\le g$ lie in $[L,L+d]$, and their combined support $[L-d,L+2d]$ lies in $(\log(3/2),\log3)$. The sole prime-power term is $-A_2 T_d(L-(s-v))$ since $\cos(YL)=1$. It has lag slope $A_2/d^2$, which averaging against $T_g(v)$ preserves. The background is $B(u)=e^{u/2}-e^{-u/2}/(e^{2u}-1)$. On the support, $|B|<2$ and $|B'|<4$. To bound the derivative, differentiate the displayed expression. The last term $2e^{3u/2}/(e^{2u}-1)^2$ decreases on this interval. Bound it at $\log(3/2)$ and use $(1/2)e^{u/2}\le\sqrt3/2$ and $(1/2)e^{-u/2}/(e^{2u}-1)\le2/5$ for the other two terms. Integration by parts on the two halves of the triangle bounds its absolute contribution to the lag slope by $(8+8d)/(Yd^2)<A_2/(3d^2)$. [Positive-lag explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Frozen integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

The cutoff preserves the slope. Put $\rho_Q=1-Y/Q$, so that $|\gamma-Y|\ge\rho_Q|\gamma|$ on the omitted ordinates. The two squared sinc windows bound each omitted lag derivative by $16/(d^2g^2|\gamma-Y|^3)$. Partial summation using $N_+(u)\le u\log u$ for $u\ge4096$, and then including the negative ordinates, bounds the unnormalized omitted derivative by

$$
\frac{32}{d^2g^2\rho_Q^3 Q^2}\left(\frac32\log Q+\frac34\right)
<\frac{A_2}{8d^2}.
$$

The bound decreases for $Q\ge4096$. At $4096$ use $Y<73$, $g>0.025$, $A_2>0.48$, and $\log4096<8.4$. The same summable majorant justifies termwise differentiation. The background and truncation errors together cost less than half the prime slope. Multiplying by $g/(MS)$ proves the secant bounds. [Zero-count estimate, Corollary 1.2](https://arxiv.org/abs/2107.06506)

Apply $R_Q$ to each contrast. The expected score vectors of the two routes at any geometric height $h\le H$ are at least $2c/\sqrt{16H^4+1}$ apart. For $h$ equal to an actual zero height, classical RH supplies the Cayley angle used for the step. The same arithmetic cutoff and lag gain work across the height band. A physical instrument still needs a calibrated conversion from the signed inner products to lag and enough readout precision to resolve this gap.

With the same calibrated axes, the zero $\pi$ S arc and the outer semicircle have equal travel time at the prescribed constant speed. At $R=1$ the horizontal spinor endpoints differ by right multiplication by $-i$, so their contrast is $(-1,0)$ and the two expected score vectors differ by at least $2c$. The sine coordinate alone has the same value for both candidates. Classical RH makes $R=|(\rho-1)/\rho|$ equal to one when the chart is calibrated by the Cayley modulus of an actual nontrivial zero. [Equal-clock S arc and horizontal phase](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L105)

Use [the transverse Cayley calibration in the Poisson preparation section](ch03-s04-poisson-preparations-and-clock-readouts.md). Let the detector receive $z=1/2+u+ih$, with known $h>0$ and real-coordinate offset $u$. Put $A=h^2+1/4$, $a=\sqrt A$, and $m=a/2$. Substituting the angular offset from that calibration into the two Hopf contrasts gives the complex record

$$
X_h(u)=-e^{i\beta(u)},\qquad \beta(u)=\frac{\pi u}{A+u^2}.
$$

Classical RH gives $u=0$ for an actual zero. Nonzero $u$ describes a detector error. The range of $\beta$ has length $\pi/a<2\pi$, so two ideal records agree exactly when $\beta(u)=\beta(v)$. Cross-multiplication gives $(u-v)(A-uv)=0$. The record therefore identifies $u$ uniquely on $[-a,a]$. Beyond that branch, $u$ and $A/u$ give identical records.

`ARGUED` On $[-m,m]$, the derivative $\beta'(u)=\pi(A-u^2)/(A+u^2)^2$ lies between $12\pi/(25A)$ and $\pi/A$. Write $\operatorname{sinc}(t)=\sin t/t$, with value $1$ at zero. The largest unwrapped phase half-difference between two records is $2\pi/(5a)<\pi$. Since $\operatorname{sinc}$ decreases on this range,

$$
\frac{12\pi}{25A}\operatorname{sinc}\!\left(\frac{2\pi}{5a}\right)|u-v|
\le |X_h(u)-X_h(v)|
\le \frac{\pi}{A}|u-v|.
$$

Differentiation at $u=0$ shows that the upper constant is sharp and the local inverse gain is $A/\pi$. Applying the preceding $R_Q$ to the real and imaginary parts multiplies the lower bound by $c$ and the upper bound by $3c$. At the critical-line reading, the local inverse gain grows on the order of $h^2$ with height.

We can also determine the exact worst-case inverse error for the raw Hopf pair. Fix an input separation $\ell\in[0,2m]$. The derivative $\beta'$ is even and decreases with $|u|$. Its integral over an interval of length $\ell$ is minimized when the interval touches either end of $[-m,m]$ and maximized at the center. The smallest chord distance is

$$
D(\ell)=2\min\!\left\{
 \sin\frac{\beta(m)-\beta(m-\ell)}2,\;
 \sin\beta(\ell/2)
\right\}.
$$

The unwrapped phase half-difference lies in $[0,\pi)$, where its sine peaks at $\pi/2$. Thus the minimum comes from one of the two endpoint values of the half-difference. With a joint Euclidean error bound $e$, two inputs can give the same report exactly when their chord distance is at most $2e$. The midpoint of the smallest interval containing all inputs compatible with a report attains exact worst-case error $\frac12\max\{\ell\in[0,2m]:D(\ell)\le2e\}$. For $a\ge4/5$ the unwrapped phase half-difference is at most $\pi/2$, so the first term suffices in $D$. The worst-case error is at most $m=a/2$ and reaches that bound once $e\ge\sin\beta(m)$. Since $\beta(m)=2\pi/(5a)$, the error saturates at this bound for any fixed positive noise bound $e$ at sufficiently large heights.

**Recovering offset and height with a second calibration.** `MODEL` The height is now unknown. Suppose the observer can make two reproducible preparations from the same complex proxy $z=1/2+u+ih$, using Cayley radii $|(z-1)/z|$ and $|(z-\tau-1)/(z-\tau)|$ for a registered real shift $\tau\ne0$. Within each setting the two paths still start from a common spinor.

`ARGUED` Unwrap the first contrast pair as $X=-\exp(i\pi x)$ and the second in the same way to obtain

$$
x=\frac{u}{A+u^2},\qquad y=\frac{u-\tau}{A+(u-\tau)^2}, \qquad A=h^2+\frac14.
$$

Since $h>0$, both phase offsets lie strictly between $-\pi$ and $\pi$. With $T=A+u^2$, the identities $xT=u$ and $y(T-2\tau u+\tau^2)=u-\tau$ give

$$
D=y-x-2\tau xy,\qquad DT=-\tau(1+\tau y).
$$

If $D\ne0$, recover $T=-\tau(1+\tau y)/D$, then $u=xT$ and $h=\sqrt{T-u^2-1/4}$. If $D=0$, the report is $(1/\tau,-1/\tau)$ and its full fibre is $h^2=\tau u-u^2-1/4>0$. Recovery is globally unique exactly when $0<|\tau|\le1$. If $|\tau|>1$, the exceptional fibre contains an interval of distinct inputs near $u=\tau/2$. An instrument that chooses each operation using only the unshifted radius and its earlier readings starts from the same value $R=1$ at every height on $u=0$, so the whole observation sequence has the same law. The shifted reading $y=-\tau/(h^2+1/4+\tau^2)$ is strictly monotone in height on that line. Preparing it requires applying the known shift to the same proxy before passing its radius to the arc comparison.

If the prior range is $|u|\le H$ and $H\le h\le2H$ for $H\ge1$, take $\tau=H$. Write $(v,k)$ for a second input, $B=k^2+1/4$, and $(x',y')$ for its readings. Set

$$
p_0=(x-x')(A+u^2)(B+v^2),\qquad
p_1=(y-y')[A+(u-\tau)^2][B+(v-\tau)^2].
$$

Clearing denominators gives two linear equations for $u-v$ and $A-B$. Their determinant is $\Delta=\tau(B+v^2-\tau v)\ge3H^3/4$. Solving gives

$$
\begin{aligned}
\Delta(u-v)&=(\tau-v)p_0+vp_1,\\
\Delta(A-B)&=(B-uv)p_1-[B-(u-\tau)(v-\tau)]p_0.
\end{aligned}
$$

The unshifted and shifted denominators are at most $21H^2/4$ and $33H^2/4$ respectively, and $h+k\ge2H$. Put $\delta=\max(|x-x'|,|y-y'|)$ and $s=\max(|u-v|,|h-k|)$. The two identities give $s\le390H^2\delta$. Each scalar reading has both partial derivatives bounded by $1/H^2$ in magnitude, giving $\delta\le2s/H^2$. Together the bounds give inverse error amplification of order $H^2$. Each pair of phase coordinates has chord distance between $2$ and $\pi$ times the corresponding absolute scalar difference. Apply the earlier fixed-window $R_Q$ at $Q\ge4096$ to each of the four Hopf coordinates, using the independently prepared signed zero spectrum. The same secant bounds transfer this order to the four expected scores.

## 3.4.1.1.9.2 What phase resolution survives as the arc shrinks? {#readout-ou-native-frame-phase-gram}

`ARGUED` Use the transport angle of this rational right triangle with fixed gain $g>0$ and the centered symmetric signed zero spectrum. Record $m\geq2$ phases $e^{ijt\Gamma}$ of the same ordinate $\Gamma$, where $0\leq j<m$ and $t=g\Phi$. Their Gram matrix has entries $G_{jk}=F_\eta((j-k)t)$. Flat transport gives the all-ones matrix. For $t>0$ every zero has positive mass under the full-band law assuming classical RH, and the ordinate phases are dense on the circle. Every nonzero finite phase polynomial therefore has positive mean square, making $G$ positive definite.

For fixed $m$, its smallest eigenvalue as $t\downarrow0$ satisfies

$$
\lambda_{\min}(G)\sim
\frac{c_\eta\,t\log(1/t)}{1+\cos(\pi/m)} .
$$

Subtract $c_\eta t\log(1/t)$ times the distance matrix $D_{jk}=|j-k|$ from the all-ones matrix. The remaining error is $o(t\log(1/t))$. The constant vector has eigenvalue $m$ at zero lag, separated by a positive gap, so the first-order terms for the other eigenvalues come from compressing $-D$ to the zero-sum subspace. For $z$ in that subspace let $u_r=\sum_{j<r}z_j$ with $u_0=u_m=0$. Cutting between consecutive indices gives $-z^*Dz=2\sum_r|u_r|^2$, while $\|z\|^2=\sum_{r=1}^m|u_r-u_{r-1}|^2$. The largest eigenvalue of the discrete Dirichlet operator in the latter form is $2+2\cos(\pi/m)$, giving the stated coefficient.

A bandwidth cutoff changes the scale of the weakest phase combination. Take $m=3$ and let $\mu_2,\mu_4$ be the even moments of a fixed symmetric finite-band law. The odd vector $(1,0,-1)$ has eigenvalue $1-F_B(2t)\sim2\mu_2t^2$. In the even subspace the two eigenvalues have product $1+F_B(2t)-2F_B(t)^2=2\operatorname{Var}(\cos(t\Gamma))$, and the larger tends to three. If at least two distinct absolute ordinates have positive mass, then

$$
\lambda_{\min}(G_B)\sim \frac{\mu_4-\mu_2^2}{6}\,t^4 .
$$

For a single absolute ordinate the three-phase Gram matrix is singular at every lag. For round transport, $t=2g\arctan(n^{-2})$; the three-channel minimum eigenvalue has order $\Theta(n^{-2}\log n)$ for the full spectrum and $\Theta(n^{-8})$ for the nondegenerate fixed band above. These comparisons concern the specified readings and assume an instrument with fixed gain and coherent phase records.

For a fixed bandwidth, how does the number of channels change the weakest phase combination? Give $G_B$ its $m$ equally spaced channels and put $d=m-1$. Suppose the normalized spectrum gives positive mass to at least $m$ distinct signed ordinates. Let $H_d$ be the minimum of $\mathbb E[P(\Gamma)^2]$ over monic real polynomials $P$ of degree $d$. It is positive and

$$
\lambda_{\min}(G_B)\sim\frac{H_d}{\binom{2d}{d}}\,t^{2d}\qquad(t\downarrow0).
$$

To obtain the constant, select a set $I$ of $k$ channel indices. Expand $e^{ijt\Gamma}$ in the exterior product of the $k$ functions. The leading term uses each degree $0,\dots,k-1$ once, since repeated degrees vanish by alternation. Squaring the exterior norm gives the leading term of the corresponding principal minor,

$$
t^{k(k-1)}
\left(\frac{\prod_{i<j\in I}(j-i)}{\prod_{\ell=0}^{k-1}\ell!}\right)^2
\prod_{\ell=0}^{k-1}H_\ell .
$$

Bounded bandwidth gives mean-square Taylor convergence. The last product is the Gram determinant of the powers, obtained by successive projection off lower degrees. The sum of the order-$k$ principal minors is comparable to the product of the largest $k$ eigenvalues. Consequently the $k$th eigenvalue in decreasing order has order $t^{2(k-1)}$. These distinct orders make the smallest eigenvalue asymptotic to the full determinant divided by the sum of the order-$d$ minors. Deleting index $r$ from the consecutive indices $0,\dots,d$ makes the Vandermonde ratio above equal to $\binom{d}{r}$. The sum of squares $\sum_r\binom dr^2=\binom{2d}d$ yields the coefficient. With only $s<m$ signed ordinates the rank is at most $s$ at every lag. Interpreting a singular phase matrix thus also requires knowing how many distinct ordinates the detector retains.

How fast must the bandwidth grow as the arc shrinks? Let $B\to\infty$, restrict the centered Poisson law to $|\Gamma|\leq B$ and renormalize, using the [truncated spectrum normalization](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-spectrum-cutoff-refinement) $A_{\rm P}$. Let $\sigma(B,t)$ denote the smallest three-channel eigenvalue.

If $tB\to0$, partial summation of the zero counting law with multiplicities gives $\mu_2\sim A_{\rm P}B\log B/\pi$ and $\mu_4\sim A_{\rm P}B^3\log B/(3\pi)$. We have $\mu_2^2=o(\mu_4)$, and the quadratic cosine approximation has relative error $O((tB)^2)$ throughout the band. The even-sector product formula thus gives

$$
\sigma(B,t)\sim\frac{A_{\rm P}}{18\pi}t^4 B^3\log B .
$$

If $tB\to b$ with $0<b\leq\infty$, the first-order coefficients on the two zero-sum directions involve different integrals. Use the odd vector $(1,0,-1)/\sqrt2$ and the even vector $(1,-2,1)/\sqrt6$. Reflection symmetry kills their cross term. Put

$$
I_o(b)=\int_0^b\frac{1-\cos(2u)}{u^2}\,du,\qquad
I_e(b)=\frac23\int_0^b\frac{(1-\cos u)^2}{u^2}\,du .
$$

Then $\sigma(B,t)\sim(A_{\rm P}/\pi)t\log(1/t)\min(I_o(b),I_e(b))$. These integrals average the squared magnitudes of the two normalized phase polynomials in the variable $u=t|\Gamma|$. The zero counting law gives the limiting density on compact intervals away from zero. The integrands are bounded near zero, with high-frequency tails controlled by $O(u^{-2})$. The constant direction has a fixed eigenvalue gap, so its coupling to the even direction affects only higher orders. Both integrals are positive for every $b>0$. As $b\downarrow0$, $I_e(b)\sim b^3/18$. At the other end, $I_o(\infty)=\pi$ and $I_e(\infty)=\pi/3$. For triangles with $t=2g\arctan(n^{-2})$, bandwidth of order $n^2$ already recovers the full-spectrum decay order of the weakest channel.

A high frequency can make two nearby points appear bright and dark. What resolution is needed if the sampling position can drift within each interval? Center two adjacent windows at $0$ and $h$, and allow a positioning error of $Eh$ on either side of each center, with $0<E<1/2$. Let a positive zero ordinate $\gamma$ drive a coherent probe with adjustable phase $\phi$ and bright-port probability $(1+\cos(\gamma t+\phi))/2$. The nearest ends of the two intervals are $d=(1-2E)h$ apart. Choosing the phase at their midpoint makes the two probabilities symmetric about $1/2$, with maximum difference $|\sin(\gamma d/2)|$. For $h=2\log(1025/1024)$ and $E=7/16$, none of the first 9,184 positive zeros can raise one end to at least $95\%$ while lowering the other to at most $5\%$. The 9,185th zero gives probabilities of approximately $0.9500133$ and $0.0499867$.

Now sweep each sampling position uniformly across its interval and compare the mean brightnesses. With $x=\gamma h$, the largest difference a single probe can give after adjusting its phase is $|\sin(Ex)\sin(x/2)/(Ex)|$. At the width above, its supremum over all real frequencies is approximately $0.770839$. Every probability mixture of such probes therefore has a uniform error of at least $(1-0.770839\ldots)/2$, about $11.46\%$, across the bright and dark intervals. To obtain a difference in means of at least $0.9$ with a signed combination, the sum of the absolute coefficients must be at least $1.167558\ldots$. When each input error can independently reach either end of its allowed range, this sum is the worst-case linear error gain. [Adjacent zeros, the interval averages and the error bound](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280331256)

How far can independent measurements at the same position reduce the error across both intervals? Fix one zero and one phase, record a bright or dark vote from each measurement, and take the majority of an odd number of votes. With the midpoint phase set to $\pi/2$, the worst single-vote success probability over both intervals attains its continuous-frequency maximum $(1+\cos(7\pi/16))/2$ at $x=\pi$. Of the two actual ordinates bracketing $\pi/h$, the 1,165th zero performs better, with worst-case success probability about $0.597519$. With 71 conditionally independent votes the worst-case success probability rises to $0.952068$. Even at the best continuous frequency, 69 votes reach only $0.949731$, so 71 is the least odd count that attains $95\%$ in this majority protocol. Recording the same vote 71 times reproduces the original measurement. [Optimal frequency, independence and the binomial tail](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280467576)

### 3.4.1.1.9.2.1 How can the RH proof's two-sided comparison test the same readouts? {#readout-ou-index-covolume-route-comparison}

The external proof of classical RH bounds one index-corrected lattice covolume from both sides in its main inequality. Cancelling the common leading term gives a one-sided bound on a weighted prime remainder. Direct and orthogonally broken routes likewise admit a comparison of one shared quantity. Here the comparison uses finite-dimensional probe forms. The geometric argument requires no lattice, index or arithmetic remainder. [Main inequality in the original proof](https://github.com/leanprover-community/riemann-hypothesis/blob/56213504fa5f5b758a85fd6d8aa19df1db58ce1b/src/New/Reduction/MainInequality.lean)

On the same $d\ge2$ dimensional space of preparations, suppose the total readout intensities on the two routes are $v^*Gv$ and $v^*Hv$, with $G,H$ positive definite. Write $X=G^{-1/2}HG^{-1/2}$ and $L=\max_j|\log\lambda_j(X)|$. The broken-to-direct intensity ratio of every nonzero preparation belongs to $[e^{-L},e^L]$, and $L$ is the least uniform logarithmic error bound. Adding the trace comparisons in the two directions cancels the log determinant terms and gives

$$
J=\operatorname{tr}(X+X^{-1})-2d
=2\sum_j(\cosh(\log\lambda_j)-1).
$$

`ARGUED` In one direction, $\operatorname{tr}X-d-\log\det X\ge0$ because each eigenvalue satisfies $r-1-\log r\ge0$. Reversing the routes reciprocates the relative eigenvalues. The sum gives $J$, which vanishes exactly when the intensities agree on all preparations. If the routes also satisfy $\det G=\det H$, the following stronger bound is sharp:

$$
J\ge 2(\cosh L-1)+2(d-1)\big(\cosh(L/(d-1))-1\big).
$$

The log eigenvalues now sum to zero. Choose one of magnitude $L$. The mean of the others is its negative divided by $d-1$, so convexity on the remaining terms gives the bound. Equality occurs when those terms are equal. Taking $G=I$ and diagonal $H$ with this extremal spectrum realizes every $L\ge0$. Equal covolumes alone thus permit arbitrarily large directional intensity discrepancies. The two-way trace supplies the missing control. An orthogonal rotation of the output can preserve all intensities, so the test determines the intensity geometry of the chosen probes.

## 3.4.1.1.9.3 Can separate clock readings tell whether two stages shared a zero ordinate? {#readout-ou-native-paired-harmonic-memory}

In each trial record $Z_1=e^{it\Gamma_1}$ and $Z_2=e^{2it\Gamma_2}$. Both draws have the same symmetric law with real characteristic function $F$. Retain the first ordinate for the second stage with probability $r$ and redraw independently with probability $1-r$. Single-channel experiments performed in separate runs have the same marginal distributions for every $r$. Keeping both records from one trial gives

$$
C=\mathbb E\Re(\overline Z_1Z_2)=r F(t)+(1-r)F(t)F(2t),\qquad
r=\frac{C-F(t)F(2t)}{F(t)[1-F(2t)]}.
$$

The inversion applies when the denominator is nonzero. Even with the marginals of $\Gamma_1,\Gamma_2$ calibrated exactly, identifying memory between the stages requires paired information. Without the specified mixture model, $C$ identifies only this one harmonic of the joint distribution.

`ARGUED` A binary detector can read this harmonic with conditional click probability $(1-\Re(\overline Z_1Z_2))/2$. For the full centered Poisson spectrum put $s=c_\eta t\log(1/t)$. As $t\downarrow0$, the shared and independent click probabilities are asymptotic to $s/2$ and $3s/2$, respectively. In a fixed symmetric band put $s=\mu_2t^2$ with second moment $\mu_2>0$. The probabilities are then asymptotic to $s/4$ and $5s/4$. Sharing leaves a phase difference of $t\Gamma$, while independent draws multiply the two harmonic means.

For either band, under equal priors and for any fixed target success strictly between $1/2$ and one, the minimum number of independent binary readings has order $\Theta(1/s)$. Thresholding at the midpoint of the probabilities uses a sample mean of variance $O(s/M)$ and a mean gap of order $s$. A sufficiently large constant times $1/s$ therefore suffices. Conversely, if $Ms\to0$, both candidates produce an all-zero record with probability tending to one. Quantitatively, success is at most $1/2$ plus half the sum of the two probabilities of any click, so a fixed success advantage also requires $M$ of at least order $1/s$.

If the retain-or-redraw assumption is removed, can all equal-gain echoes determine the order of the two stages? Under classical RH choose three distinct positive ordinates $a<b<c$ of the full centered Poisson law and their negatives. Write $p_x$ for the mass at $x$. Perturb the independent baseline $p_xp_y$ on finitely many pairs. Let $A_{xy}=1$ on the cycle $a\to b\to c\to a$ and its simultaneous sign reversal, take $-1$ on the reversed edges of both cycles, and set all other entries to zero. Put

$$
P_\pm(x,y)=p_xp_y\pm\epsilon A_{xy},\qquad
0<\epsilon<\min_{A_{xy}\ne0}p_xp_y .
$$

Both joint laws are strictly positive on the support, have the same full zero marginals and are invariant under simultaneous sign reversal. Every row and column of the perturbation sums to zero. Since $A$ is antisymmetric, any symmetric two-point reading has the same expectation under both laws. In particular $\mathbb E\cos(t(y-x))$ agrees at every real $t$.

`ARGUED` Instead use the ordered reading $C_\pm(t)=\mathbb E_\pm\cos(t(2y-x))$. Its difference between the laws has finite support and admits termwise expansion even though the full spectrum lacks a finite fourth moment. The constant and quadratic terms cancel by the row and column sums and antisymmetry. On the positive cycle $\sum A_{xy}xy^3=(b-a)(c-a)(c-b)(a+b+c)$, and the negative cycle contributes the same amount. Hence

$$
C_+(t)-C_-(t)=-4\epsilon(b-a)(c-a)(c-b)(a+b+c)t^4+O(t^6).
$$

These positive spectral path laws agree on every single-stage observation and every equal-gain echo. Doubling the second gain distinguishes the order at sufficiently small nonzero lags. Zero pairing is preserved throughout. The additional observable comes from weighting the two stages differently.

`ARGUED` Which observations determine the entire joint law? Suppose both ordinates lie in a known countable set $\mathcal Z$ and the joint law is invariant under $(x,y)\mapsto(-x,-y)$. Choose a gain $g>0$ and put $\omega_{xy}=gy-x$. Two distinct ordered pairs have the same frequency for at most one $g$. Outside a countable exceptional set, every gain therefore maps all ordered pairs to distinct real frequencies. For such a gain record the single real function $C_g(t)=\mathbb E\cos(t\omega_{xy})$. Sign reversal symmetry makes it equal to the complex characteristic function, giving

$$
P(x,y)=\lim_{T\to\infty}\frac1T\int_0^T C_g(t)e^{-it\omega_{xy}}\,dt .
$$

The averaging factor of each nontarget atom tends to zero and has magnitude at most one, allowing the limit inside the sum over the probability masses. A finite-time bound is also available. Choose a target in the finite table $|x|,|y|\leq B$ and let its frequency be at least $\delta_B>0$ from the others in the table. If each marginal tail has mass at most $\tau_B$, the integral stopped at $T$ estimates the target mass to within $2/(T\delta_B)+2\tau_B$. Every nontarget frequency inside the table has averaging factor at most $2/(T\delta_B)$ in magnitude, and the total mass outside is at most $2\tau_B$.

Conversely, any prescribed finite list of cosine readings, even together with all equal-gain echoes, leaves distinct joint laws on the full spectrum. Choose $N$ distinct positive ordinates. Antisymmetric real matrices on them with zero row sums form a space of dimension $(N-1)(N-2)/2$. The block on the first $N-1$ indices is free and determines the last column by the row sums. Copy the perturbation onto the negative ordinates. Adding and subtracting a sufficiently small multiple from the independent law preserves both marginals and sign reversal symmetry. Each additional cosine reading imposes at most one linear condition. If the displayed dimension exceeds the number of readings, a nonzero perturbation is invisible to all of them.

`ARGUED` For a known finite table the gain and readings can be chosen in advance. Let $\mathcal S$ be the candidate ordered pairs and allow a gain interval of length $L>0$. For each distinct pair of candidates $(x,y),(x',y')$ with $y\ne y'$, the gains making their frequencies differ by less than $\delta$ occupy an interval of length at most $2\delta/|y-y'|$. Count each unordered pair of candidates once. If $\delta$ is below every nonzero $|x-x'|$ for equal $y$ and $2\delta\sum_{y\ne y'}1/|y-y'|<L$, a gain can be chosen outside the union of these intervals. The distinct frequencies in the table are then at least $\delta$ apart.

If the preparation is supported entirely on the table and its law is invariant under simultaneous sign reversal, group the frequencies by absolute value into $K$ distinct $\nu_\ell\geq0$ with masses $w_\ell$. For $\max_\ell\nu_\ell>0$ take $0<\Delta<\pi/\max_\ell\nu_\ell$ and put $x_\ell=\cos(\Delta\nu_\ell)$. With $T_j$ the Chebyshev polynomials of the first kind, record

$$
C_g(j\Delta)=\sum_{\ell=1}^K w_\ell T_j(x_\ell),\qquad 0\leq j<K .
$$

The nodes are distinct and the first $K$ polynomials span the polynomials of degree less than $K$. Expand the cardinal polynomial $\prod_{\ell\ne i}(x-x_\ell)/(x_i-x_\ell)$ as $\sum_j a_{ij}T_j(x)$. Then $w_i=\sum_j a_{ij}C_g(j\Delta)$. Normalization supplies the zero-time reading, leaving $K-1$ additional real readings. If only the support and normalization are known and the masses can vary throughout the simplex interior, fewer than $K-1$ fixed linear readings leave a nonzero zero-sum null vector. Additional known marginals may reduce the effective dimension.

If the absolute error in each nonzero-time reading is at most $\epsilon$, the error in $w_i$ is at most $\epsilon\sum_{j=1}^{K-1}|a_{ij}|$. This is the exact worst case for the linear formula when measurement errors may choose their signs independently. The amplification factor depends on the nodes produced by the gain and sample spacing, so different instrument calibrations can give different errors on the same finite table.

## 3.4.1.1.9.4 If every shorter subpath is calibrated, what freedom remains after concatenation? {#readout-ou-native-proper-route-marginals}

Let a route have $m\geq3$ stages. Two preparations can agree on the joint ordinate law of every proper subset and still differ in their full-route phase. Choose distinct positive zero ordinates $a<b$. Let $u$ take values $1,-1$ at $a,-a$, respectively. Let $v$ take value $1$ at $\pm b$ and $-1$ at $\pm a$, with both functions zero elsewhere. Put $k=2\lfloor m/2\rfloor$. Add and subtract the following finite perturbation from the full independent joint law $\prod_j p_{x_j}$:

$$
\epsilon\prod_{j=1}^{k}u(x_j)\prod_{j=k+1}^{m}v(x_j).
$$

For sufficiently small $\epsilon>0$ both laws are strictly positive on the original support. They are invariant under simultaneous sign reversal, and summing over any missing coordinate annihilates the perturbation. Even access to the full signed ordinates on each proper subpath gives the same law. For equal positive lags $t$, however, the two expectations of the full phase $e^{it\sum_jx_j}$ differ by the real quantity

$$
2\epsilon(2i\sin(at))^k[2(\cos(bt)-\cos(at))]^{m-k}.
$$

`ARGUED` Its first nonzero order as $t\downarrow0$ is $2\lceil m/2\rceil$. This is the lowest possible order for a finite perturbation with all proper marginals equal and simultaneous sign reversal symmetry. In the multivariate exponential expansion, a monomial missing any coordinate has expectation determined by a proper marginal, so its difference vanishes. Every other monomial has total degree at least $m$, and sign reversal removes odd total degrees. The construction above attains the lower bound. An additional model assumption can change what the marginals determine. If the ordinates form a first-order Markov chain along the route, the initial law and the adjacent pair laws already determine the full law, because the transition probability out of a positive-mass state is the joint pair mass divided by its marginal mass.

## 3.4.1.1.9.5 What does verified RH give for a smoothed prime remainder? {#readout-ou-rh-prime-smoothing-window}

The external Lean proof of classical RH supplies Mathlib's $\mathrm{RiemannHypothesis}$. The [Fejér gap theorem in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) gives the frozen equivalence used here. Let $U$ denote its integrated Mangoldt remainder and $M$ its first Li mass. For each $0<c<1/48$ there is a threshold beyond which $U(x)\leq M\sqrt{x}-c(\log x)^2$ holds for every $x$. [Lean and Mathlib verification statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

`ARGUED` Put $L=\log x$ and sample a real shift $S$ of mean zero and variance $v$ in an observation window with $|S|\leq h$. Whenever $L-h$ exceeds the logarithm of the threshold, we have

$$
\mathbb E\,U(e^{L+S})\ \leq\
M e^{L/2}\mathbb E e^{S/2}-c(L^2+v).
$$

This follows by averaging the pointwise inequality against a positive probability kernel. The smoothed main term retains the exponential moment, and the averaged quadratic gap includes a variance correction. For two independent bounded centered shifts, the exponential moments multiply and the variances add. If the stages reuse the same fair sign and move by $\pm a,\pm b$, the composite exponential moment is $\cosh((a+b)/2)$ and its variance is $(a+b)^2$. Independence instead gives $\cosh(a/2)\cosh(b/2)$ and $a^2+b^2$. Thus identical marginal smoothing widths on each leg allow different bounds on the entire route. Identifying a path clock offset with $S$ is an additional instrument assumption.

### 3.4.1.1.9.5.1 Composable smoothing windows {#ou-composable-prime-windows}

Can a resolution rule make one direct arc and two orthogonal legs agree on the **entire smoothed prime reading**? Fix $\beta>1$ and take the finite positive measure $\mu_\beta=\sum_{n\geq2}\Lambda(n)n^{-\beta}\delta_{\log n}$ in logarithmic coordinates. It places an atom at each prime power. For an arc of length $a$, let the instrument convolve with a centered Gaussian of variance $V(a)\geq0$, taking zero variance to mean the identity. For an acute spherical right triangle with legs $a,b$, the direct length $d$ satisfies $\cos d=\cos a\cos b$. Use independent kernels on the legs. Requiring the direct and broken routes to yield equal prime-reading measures for all these triangles characterizes precisely

$$
V(a)=D[-\log\cos a],\qquad D\geq0 .
$$

`ARGUED` Gaussian variances add, proving sufficiency. Conversely $\widehat\mu_\beta(0)>0$, so continuity permits cancellation of the common factor $\widehat\mu_\beta$ in a neighborhood of zero. At any nonzero frequency the Gaussian multiplier $e^{-V\xi^2/2}$ distinguishes different values of $V$. Equal readings therefore force $V(d)=V(a)+V(b)$. Putting $u=-\log\cos a$ gives a nonnegative additive function on the positive half-line. Nonnegativity gives monotonicity, and approximation by rationals gives $Du$. This uniqueness uses Gaussian windows, independent composition and observation of the whole measure. The argument also applies to any finite positive measure of nonzero mass.

The same example quantifies when a linear operation amplifies errors. On square-integrable reading errors, forward convolution with variance $V>0$ is a contraction because the multiplier has magnitude at most one. For recovery from the smoothed reading with error spectrum confined to $|\xi|\leq B$, the inverse has exact norm $e^{VB^2/2}$ on that space. Concentrating errors near the band edge approaches this value. Without the band restriction the inverse is unbounded. RH supplied the preceding arithmetic remainder bound. The different forward and inverse error behavior here follows from the specified observation window.

If an instrument allows only bounded smoothing windows, can independent composition remain exact at every scale? Suppose that at a fixed logarithmic clock time the shift kernel has support diameter $W<\infty$ and variance $v>0$. If it equals the convolution of $n$ identically distributed independent short-leg kernels, then necessarily

$$
n\leq\frac{W^2}{4v}.
$$

The upper and lower support endpoints of an independent sum are the sums of the corresponding endpoints. Each short leg therefore has support diameter $W/n$. A distribution of diameter $w$ has mean squared displacement from the interval midpoint at most $w^2/4$, which also bounds its variance. Adding variances gives $v\leq n(W/n)^2/4$. Fair draws from the two endpoints on each short leg attain the bound. For example, at duration $s/n$ use shifts $\pm W/(2n)$, giving a bounded binomial law over the full duration. Suppose the original hypothesis only equates the smoothed $\mu_\beta$ readings and both the original and short-leg kernels have compact support. Since $\widehat\mu_\beta$ is nonzero near zero, the kernel transforms agree there. Compact support makes them entire, so the full kernels agree and the bound applies.

`ARGUED` Independent identically distributed short legs thus cannot combine nonzero resolution width, a deterministic finite window for the full duration, and arbitrary equal-time subdivision. Inter-stage memory admits a different clock. Draw one fair sign, and on every segment of duration $s$ use the same sign times $As$. The cumulative shift then agrees with the direct shift in each trial under any subdivision, with bounded support throughout. The preceding Gaussian construction allows independent subdivision and has unbounded tails at positive variance. Applying the earlier bounded-window Fejér remainder estimate to it requires additional control of the tail contribution.

For the independently composable Gaussian clock, the definition of $U$ supplies the missing tail control. Let $Y=L+\sqrt v\,Z$ with $Z$ standard normal and $v=v(L)>0$. If $v=o(L^2)$, then for every $0<c<1/48$ and all sufficiently large $L$,

$$
\mathbb E\,U(e^Y)\ \leq\ M e^{L/2+v/8}-c(L^2+v).
$$

`ARGUED` Choose $c<c'<1/48$ and let $y_0$ be a logarithmic threshold for the frozen Fejér bound at $c'$. The [finite sum defining $U$](https://github.com/the-omega-institute/trureturing/blob/96e023b1ccd664b4bc2035c6efdabd902b2d6411/D5/S3/Arith/Robin/CompleteMertensPeak.lean#L43) makes $U(e^y)$ bounded for $y\leq y_0$. Only finitely many prime powers occur there, and $x\log x\to0$ as $x=e^y\downarrow0$. At large arguments $\Lambda(n)\leq\log n$ gives $U(x)=O(x(1+\log^2x))$, ensuring Gaussian integrability. The positive part of $U(e^Y)-M e^{Y/2}+c'Y^2$ can occur only for $Y<y_0$, where it is at most $A+c'Y^2$ for a constant $A$ independent of $L,v$. Cauchy–Schwarz and the Gaussian tail bound put its expectation at

$$
O\!\left((1+L^2+v)\exp\!\left[-\frac{(L-y_0)^2}{4v}\right]\right).
$$

Here $\mathbb E Y^4=L^4+6L^2v+3v^2$. When $v=o(L^2)$ the error is $o(L^2+v)$ and is absorbed by $(c'-c)(L^2+v)$. Finally $\mathbb E e^{Y/2}=e^{L/2+v/8}$ and $\mathbb E Y^2=L^2+v$. At equal total variance the direct and independently subdivided Gaussian observations therefore share the same RH remainder bound when the window standard deviation is small compared with the logarithmic coordinate $L$.

`ARGUED` When the Gaussian standard deviation is comparable to $L$, or much larger, the frozen Fejér inequality still gives a quantitative quadratic gap. For $v>0$ put $a=L/\sqrt v$ and let $\phi,\Phi$ denote the standard normal density and distribution function. For every $0<c<1/48$, once $L$ is sufficiently large the following holds simultaneously for all $v>0$:

$$
\mathbb E\,U(e^Y)\le M e^{L/2+v/8}-c(L^2+v)\rho(a),\qquad
\rho(a)=\Phi(a)+\frac{a\phi(a)}{1+a^2}.
$$

Choose $c<c'<1/48$ and write $y_+=\max(y,0)$. The frozen gap beyond its threshold and the boundedness of $U(e^y)$ below that threshold yield a constant $C$ with $U(e^y)\le M e^{y/2}-c'(y_+)^2+C$ for every real $y$. Integrating the normal density on $[-a,\infty)$ using $\phi'(z)=-z\phi(z)$ gives $\mathbb E[(Y_+)^2]=(L^2+v)\Phi(a)+L\sqrt v\,\phi(a)$, with the left side denoting the expectation of the squared positive part. Moreover $\rho(0)=1/2$ and $\rho'(a)=2\phi(a)/(1+a^2)^2$. Thus $\mathbb E[(Y_+)^2]\ge(L^2+v)/2$ whenever $L\ge0$. Absorbing $C$ with $(c'-c)L^2/2$ gives a threshold independent of the window width.

For narrow windows $\rho(a)\to1$. When $\sqrt v/L\to\infty$, the fraction tends to $1/2$. This last coefficient is also the limit of what follows from the pointwise gap and boundedness below the threshold alone. The comparison function $F(y)=M e^{y/2}-(y_+)^2/48$ satisfies those same pointwise assumptions and its Gaussian average contains exactly the displayed $\rho(a)$. This identifies the fraction retained by this averaging argument for very broad windows. Additional information about the arithmetic function could strengthen the bound.

`ARGUED` How much of the gap follows from a calibration of symmetry and variance alone? Take a shift $S$ symmetric about zero, with variance $v$ and $L\ge0$. Assume $\mathbb E[e^{L+S}(1+(L+S)^2)]<\infty$ so that the arithmetic reading is integrable. Pairing signs at fixed $|S|$ gives $\mathbb E[(L+S)_+^2]=\mathbb E f_L(S^2)$, where

$$
f_L(u)=
\begin{cases}
L^2+u,&u\le L^2,\\
(L+\sqrt u)^2/2,&u>L^2 .
\end{cases}
$$

This function is concave and satisfies $f_L(u)\ge L^2+u/2$ pointwise. Consequently the squared positive-part moment has sharp lower and upper bounds $L^2+v/2$ and $f_L(v)$. The equiprobable shifts $\pm\sqrt v$ attain the upper bound. To approach the lower bound, assign mass $v/(2R^2)$ to each of $\pm R$ and the rest to zero, with $R>\max(L,\sqrt v)$. The squared positive-part moment is $L^2+v/2+Lv/R-vL^2/(2R^2)$, which tends to the stated infimum as $R\to\infty$. The global envelope above now gives, for each $0<c<1/48$ and all sufficiently large $L$, the uniform estimate

$$
\mathbb E\,U(e^{L+S})\le M e^{L/2}\mathbb E e^{S/2}-c(L^2+v/2).
$$

Each clock retains its own exponential moment. The sharp infimum concerns the quadratic term in the envelope. If the instrument calibrates only zero mean and permits skewness, the sharp infimum drops to the Jensen bound $L^2$. Indeed, give $S$ the value $-R$ with probability $v/(R^2+v)$ and $v/R$ otherwise. It retains mean zero and variance $v$, while the squared positive-part moment tends to $L^2$. At fixed variance, a calibration of sign symmetry thus strengthens the smoothing estimate obtained from the pointwise RH bound.

`ARGUED` The initial response of the gap to a change in window center also tests independent orthogonal subdivision. Write $F_S(L)=\mathbb E[(L+S)_+^2]$ for symmetric $S$ with $\mathbb E S^2=v>0$. The derivative of the squared positive part is $2x_+$, with Lipschitz constant $2$. Hence

$$
0\le F_S(L)-v/2-L\mathbb E|S|\le L^2,\qquad L\ge0.
$$

This gives $F_S'(0)=\mathbb E|S|$ and bounds the first correction when $\sqrt v$ greatly exceeds $L$, including regimes with $L$ large enough for the arithmetic comparison. Under variance calibration alone the largest slope is $\sqrt v$, attained by equiprobable shifts $\pm\sqrt v$. If the whole shift must be the sum $X_1+X_2$ of two independent identically distributed symmetric legs, the largest slope is exactly $\sqrt{2v/3}$. Conditional on their magnitudes, averaging over the signs gives $\mathbb E|X_1+X_2|=\mathbb E\max(|X_1|,|X_2|)$. With $Q(u)$ the quantile of $|X_1|$, this is $\int_0^1 2uQ(u)\,du$. Cauchy–Schwarz and $\int_0^1 Q(u)^2\,du=v/2$ give the bound. Uniform legs on $[-\sqrt{3v/2},\sqrt{3v/2}]$ have $Q(u)$ proportional to $u$ and attain equality.

If the shift admits independent identically distributed symmetric increments at every equal subdivision count $n$, the largest slope is $\sqrt{2v/\pi}$, attained only by a centered Gaussian terminal law. Each increment has variance $v/n$. From $\cos x\ge1-x^2/2$, for fixed frequency $\xi$ and sufficiently large $n$ we have $\phi_S(\xi)\ge(1-v\xi^2/(2n))^n$, and hence $\phi_S(\xi)\ge e^{-v\xi^2/2}$ for the real characteristic function $\phi_S$. Apply the scalar identity $|x|=(2/\pi)\int_0^\infty(1-\cos(\xi x))\,d\xi/\xi^2$ and interchange the nonnegative integrals. This gives $\mathbb E|S|\le\mathbb E|N(0,v)|=\sqrt{2v/\pi}$. Equality forces the continuous characteristic function to agree everywhere with the Gaussian characteristic function. The three slopes constrain the window response obtained by averaging the frozen pointwise gap. A spacetime interpretation also requires calibration of displacement against the geometric path.

### 3.4.1.1.9.5.2 Recovering prime powers from local second differences {#ou-local-prime-power-recovery}

At what scale is the integrated reading smooth? Write $r_+=\max(r,0)$ on the positive real axis. The finite sum above gives

$$
H(x):=U(x)+x\log x-(1+\gamma_E)x
=\sum_{n\ge 2}\frac{\Lambda(n)}{n}(x-n)_+,\qquad
U''=\sum_{n\ge 2}\frac{\Lambda(n)}n\,\delta_n-\frac{dx}{x}.
$$

`ARGUED` Only finitely many hinges contribute on each bounded interval. The first identity gives continuity of $U$. Each hinge has a step as its first derivative and a unit point mass at $n$ as its distributional second derivative, giving the second identity. The background curvature $-1/x$ is smooth everywhere. Each prime power contributes a definite jump in slope. RH controls the large-scale remainder in the bound above. The local identity follows from the definition.

Set $\Delta_h^2 f(x)=f(x+h)-2f(x)+f(x-h)$. A window of width parameter $h$ responds to a single hinge by $(h-|x-n|)_+$. At an integer $m\ge 2$, taking $0<h<1$ gives

$$
\frac{\Delta_h^2 H(m)}h=\frac{\Lambda(m)}m.
$$

If each of the three readings of $U$ has absolute error at most $\delta$ and the analytic background is known exactly, the recovered value has error at most $4\delta/h$. Endpoint errors $+\delta$ and midpoint error $-\delta$ attain the bound. Narrowing the window isolates a single prime power and amplifies fixed-amplitude sample errors by an explicit factor.

### 3.4.1.1.9.5.3 The prime-power jump clock {#ou-prime-power-jump-clock}

The same orthogonal composition rule permits a different error response. Take geometric time $t=-\log\cos a$ and $\beta>1$. For each prime $p$ and integer $k\ge1$, run an independent Poisson process of rate $p^{-k\beta}/k$. At each jump choose displacement $+k\log p$ or $-k\log p$ with equal probability, independently. The rates sum to $\log\zeta(\beta)<\infty$, so only finitely many jumps occur in a finite time almost surely. Write $K_t$ for the total displacement law at time $t$. This clock satisfies

$$
\widehat K_t(\xi)=\left(\frac{|\zeta(\beta+i\xi)|}{\zeta(\beta)}\right)^t,\qquad
\big\|(K_t*)^{-1}\big\|_{L^2\to L^2}
=\left(\frac{\zeta(\beta)^2}{\zeta(2\beta)}\right)^t.
$$

`ARGUED` In the log characteristic function, one jump species contributes $t p^{-k\beta}(\cos(k\xi\log p)-1)/k$. Summing and expanding the Euler product gives the first identity. Independent increments give $K_s*K_t=K_{s+t}$, so the direct and orthogonally broken routes produce the same output law from the same prime reading. This clock has variance $t(\log\zeta)''(\beta)$, which can be matched at every time by the preceding Gaussian clock.

Bounding each prime factor by $|1-p^{-\beta-i\xi}|\le 1+p^{-\beta}$ gives $|\zeta(\beta+i\xi)|\ge\zeta(2\beta)/\zeta(\beta)$. This infimum can be approached. The logarithms of any finite set of primes are rationally independent. Continuous Kronecker approximation therefore brings all their phases $\xi\log p$ arbitrarily close to $\pi$ modulo $2\pi$. Absolute uniform convergence of the Euler product controls the truncation error uniformly in $\xi$. The reciprocal multiplier consequently has the supremum in the second identity, and continuity makes it the essential supremum. This independent-increment observation model has a finite inverse error constant over the entire frequency axis. Route equivalence and matched variance alone leave inverse stability undetermined.

Letting the prime-weight exponent approach $1$ gives a third resolution law within the same model. Set $\beta=1+\varepsilon$ with $\varepsilon\downarrow0$, multiply the total displacement by $\varepsilon$, and keep geometric time $t>0$ fixed. At any fixed frequency $\xi$,

$$
\left(\frac{|\zeta(1+\varepsilon+i\varepsilon\xi)|}{\zeta(1+\varepsilon)}\right)^t
\longrightarrow (1+\xi^2)^{-t/2}.
$$

`ARGUED` The pole expansion $\zeta(1+z)=1/z+O(1)$ gives uniform convergence on each bounded frequency band. The limit is a characteristic function. Draw a gamma variable $G$ of shape $t/2$ and rate $1$, then draw a centered Gaussian displacement of conditional variance $2G$. Its characteristic function is $\mathbb E e^{-G\xi^2}=(1+\xi^2)^{-t/2}$. The continuity theorem for characteristic functions gives convergence in law. Direct and orthogonally broken routes still obey the same composition law because geometric time adds.

On $|\xi|\le B$ the limiting observation has inverse norm exactly $(1+B^2)^{t/2}$, which is unbounded across the entire frequency axis. At every fixed $\varepsilon>0$ the displacement rescaling preserves the range of the full-frequency multiplier. Its full-frequency inverse norm from the preceding calculation is asymptotic to $\zeta(2)^{-t}\varepsilon^{-2t}$ as $\varepsilon\downarrow0$. Thus the same prime-power observation passes from a bounded inverse at fixed weight to polynomial error amplification in the limit. This step uses the Euler product and the pole residue.

At fixed $\beta>1$ and $t>0$, a single frequency can distinguish the two variance-matched clocks above. Write $q_{p,k}=p^{-k\beta}/k$, $b_{p,k}=k\log p$, and $M_j=\sum_{p,k}q_{p,k} b_{p,k}^j$. All these moments are finite. Write $J_t$ for the Fourier multiplier of the symmetric jump clock and $G_t$ for that of the Gaussian clock of variance $tM_2$. At every $\xi\ne0$ one has $J_t(\xi)>G_t(\xi)$, giving a discrepancy with a definite sign. More precisely,

$$
0\le \frac{tM_4\xi^4}{24}-\log\frac{J_t(\xi)}{G_t(\xi)}
\le \frac{tM_6|\xi|^6}{720}.
$$

`ARGUED` The log ratio is $t\sum_{p,k}q_{p,k}[\cos(b_{p,k}\xi)-1+(b_{p,k}\xi)^2/2]$. Each summand is strictly positive by $1-\cos u<u^2/2$ for $u\ne0$. The fourth-degree Taylor polynomial of cosine is an upper bound on the entire real axis, with error at most $|u|^6/720$. The upper bound follows by integrating the second-derivative inequality twice, and Taylor's remainder gives the error bound. Summing termwise yields the displayed enclosure.

For $0<\xi^2\le15M_4/M_6$, the inequality $e^u-1\ge u$ gives a forward readout gap $J_t(\xi)-G_t(\xi)\ge G_t(\xi)tM_4\xi^4/48$. With the same known prime-power input $\mu_\beta$, the absolute difference of the output Fourier readings has the additional factor $|\widehat\mu_\beta(\xi)|$, positive near the origin. If the error radius of one complex reading is less than half the resulting separation, the error disks of the two models are disjoint. This test operates directly on the observations.

### 3.4.1.1.9.5.4 Can a critical-line zero be a null of an independently subdivisible clock? {#ou-rh-null-independent-clock}

`ARGUED` Choose an actual nontrivial zero $1/2+i\gamma$ with $\gamma>0$. Verified RH places all nontrivial zeros on this line. Interpreting the zero as complete extinction of a geometric clock at frequency $\gamma$ adds a prediction that independent composition can test. Let $\phi(\xi)=\mathbb E e^{i\xi X}$ be the characteristic function of the full route's real displacement, of variance $V<\infty$. Suppose the route admits a subdivision into $n$ independent, identically distributed, finite-variance increments for every positive integer $n$. Then at every real frequency,

$$
|\phi(\xi)|\ge \exp(-V\xi^2/2).
$$

Each increment has variance $V/n$. Centering an increment changes only the phase of its characteristic function. From $\cos u\ge1-u^2/2$, the modulus of the increment's characteristic function is at least $1-V\xi^2/(2n)$. Take the $n$th power for sufficiently large $n$ that this lower bound is positive, then let $n$ tend to infinity. A Gaussian clock attains equality at every frequency. For a measured amplitude upper bound $0<\eta<1$, the model requires $V\ge2\log(1/\eta)/\gamma^2$. Complete extinction excludes arbitrary independent subdivision at finite variance.

`ARGUED` If only a specified subdivision into $n$ increments is required, complete extinction has a sharper cost. When $\phi(\gamma)=0$, the characteristic function of each increment also vanishes at that frequency. For every real $u$, $\cos u\ge\pi/4-u^2/\pi$. The difference is even. It decreases on $[0,\pi/2]$ by $\sin u\ge2u/\pi$ and increases on $[\pi/2,\infty)$, with minimum zero. Apply this inequality to each centered increment and take expectations to get

$$
n\le\frac{4V\gamma^2}{\pi^2}.
$$

Independent increments taking $\pm\pi/(2\gamma)$ with equal probabilities attain equality. Calibrating a frequency with an RH zero and requiring a detector null at that frequency thus have different experimental consequences.

`ARGUED` Two prescribed nulls of the same increment strengthen the variance bound. Take $0<\gamma<\lambda$ and set $r=\lambda/\gamma$, $a=\pi/2$ and $c=4/\pi-1$. If the full route of variance $V$ sums $n$ independent, identically distributed increments, and its characteristic function vanishes at both $\gamma$ and $\lambda$, then

$$
\frac{V}{n}\ \ge\ \frac{a^2}{\gamma^2}
+\frac{c}{\lambda^2}\cos^2(ar).
$$

Center one increment and scale it by $\gamma$ to get $U$, so $\mathbb E\cos U=\mathbb E\cos(rU)=0$. Put $h(u)=u^2-a^2+2a\cos u$. The quadratic minorant above admits a stability estimate $h(u)\ge c(|u|-a)^2$. By evenness take $u\ge0$. For $u\ge a$, integrate $h'(u)\ge2(u-a)$ from $a$. For $0\le u<a$, put $y=a-u$. Then $h(u)/y^2=1-2a(y-\sin y)/y^2$. The function $(y-\sin y)/y^2$ increases on $(0,a]$, since its derivative has the sign of $2\tan(y/2)-y\ge0$. The ratio at $y=a$ equals $c$, proving optimality of the constant in this radial quadratic estimate.

The Lipschitz bound for cosine gives $|\cos(ar)|\le r\,\mathbb E||U|-a|\le r\sqrt{\mathbb E(|U|-a)^2}$. Substitute this into $\gamma^2 V/n-a^2=\mathbb E h(U)$ to obtain the result.

`CERT` At the first two positive zero ordinates, interval evaluation from their indices gives a single-frequency lower bound of about $0.01234994$ and a two-frequency lower bound above $0.01264672$, improving the necessary variance by over $2.40\%$ relative to the single-frequency bound.

`ARGUED` The extra term vanishes exactly at odd integer ratios $r$, where the symmetric two-point law attaining the single-frequency bound also nulls the second frequency.

### 3.4.1.1.9.5.5 Which increments minimize variance at the first two positive zero ordinates? {#ou-two-ordinate-null-optimum}

`ARGUED` At the first two positive zero ordinates $\gamma,\lambda$, one can determine the minimum variance. Set $r=\lambda/\gamma$, $s=2\pi/(1+r)$ and $C=s^2/(1-\cos s)$. In the independent, identically distributed subdivision model above, the least per-increment variance compatible with both nulls is

$$
\min\frac Vn=\frac{C}{\gamma^2}=0.0175834007574\ldots .
$$

This is about $42.37635\%$ above the minimum for a null at $\gamma$ alone. Up to translation, the minimizing increment has three possible displacements. Its total probability away from zero is $w=1/(1-\cos s)$, placing mass $w/2$ at each of $\pm s/\gamma$, with the remaining mass at zero. Since $rs=2\pi-s$, the cosines at the two frequencies agree on this support and both have weighted mean zero.

`ARGUED` For the centered, scaled displacement $u$, form a single cost function by setting

$$
B=\frac{C-2s/\sin s}{1+r},\qquad A=C-B,\qquad
D(u)=u^2-A(1-\cos u)-B(1-\cos(ru)).
$$

Then $D(0)=D'(0)=D(s)=D'(s)=0$. Nonnegativity of $D$ on the real line would give $\mathbb E u^2\ge A+B=C$ under the two null conditions. The interval verification below also determines the equality support.

`CERT` Evaluating with enclosures of the first two zeros gives $5<A<6$, $B<0$ and $9/4<s<11/4$. By evenness it suffices to check the nonnegative half-line. For $u\ge4$, one has $D(u)\ge u^2-2A>0$. Divide $[0,4]$ into $4096$ closed intervals of width $1/1024$ and evaluate the formulas on each whole interval using interval arithmetic. In $[0,1/2]$ and $[9/4,11/4]$, the second derivative $D''(u)=2-A\cos u-Br^2\cos(ru)$ has the uniform lower bound $0.49$. On the remaining intervals, $D(u)$ has the uniform lower bound $0.077$. Strict convexity on the two contact neighborhoods leaves $0,\pm s$ as the only zeros of $D$. Attainment forces the entire law onto these sites. Its mean and the null condition then fix the three probabilities above. [Zero data](https://www.lmfdb.org/zeros/zeta/)

`ARGUED` Measurements of finite precision can be checked with the same $D$. Again take the first two positive zero ordinates. Suppose the full route's actual characteristic-function moduli at $\gamma,\lambda$ are at most $\eta_1,\eta_2$, respectively. A measured modulus plus its error radius gives a valid upper bound. Put

$$
E=\gamma^2 V/n-C+A\eta_1^{1/n}+|B|\eta_2^{1/n}.
$$

Necessarily $E\ge0$. For every $h>0$, a centered increment $U$ scaled by $\gamma$ also satisfies

$$
\Pr\{\operatorname{dist}(U,\{0,-s,s\})\ge h\}
\le \frac{E}{\min(0.077,\,0.245h^2)}.
$$

Independent, identically distributed composition makes each increment modulus the $n$th root of the full-route modulus. Bounding the two absolute real parts by these roots gives $0\le\mathbb E D(U)\le E$. On the two contact neighborhoods the interval certificate gives $D''\ge0.49$. Integrating twice from the nearest contact gives $D(u)\ge0.245\,\operatorname{dist}(u,\{0,-s,s\})^2$. Everywhere else the lower bound is $0.077$, including the analytically controlled tail. Taking expectations on the event outside the support neighborhoods gives the probability bound. For instance, for $n=2$, full-route amplitude bounds at most $0.01831$ at both frequencies still force a per-increment variance strictly above the minimum required for an exact null at the first frequency alone. This follows by substituting $(C-(\pi/2)^2)/(A+|B|)>0.13535$.

### 3.4.1.1.9.5.6 Can two orthogonal legs supply nulls at different frequencies? {#ou-orthogonal-leg-null-allocation}

`ARGUED` On a spherical right triangle set $t(a)=-\log\cos a$, so the direct arc's $t$ is the sum on the two legs. Suppose displacement variances are allocated in proportion to $t$ and the legs are independent. Allow their displacement laws to differ. Write $p\in[1/2,1)$ for the longer leg's share of the variance. For the first two zero frequencies retain $v_1=(\pi/(2\gamma))^2$, $v_2=(\pi/(2\lambda))^2$ and $v_{12}=C/\gamma^2$. For this prescribed triangle the least total variance for the broken route to null both frequencies is

$$
V_{\min}(p)=\min\left\{\frac{v_{12}}{p},\
\max\left(\frac{v_1}{p},\frac{v_2}{1-p}\right)\right\}.
$$

Each null frequency must annul at least one increment characteristic function. If one leg supplies both nulls, giving them to the larger share minimizes the total variance requirement. If each leg supplies one null, assigning the larger need to the larger share minimizes it because $v_1>v_2$. The symmetric two-point law for one null and the three-point law for both attain these requirements. Any spare variance on a leg can be filled by an independent centered Gaussian displacement, preserving its nulls. Both allocation bounds are therefore attainable.

`ARGUED` For a larger share below $v_{12}/(v_{12}+v_2)\simeq0.758995$, assigning one frequency to each leg is optimal. Above this share, assigning both to one leg is optimal. At equal shares $V_{\min}(1/2)=2v_1\simeq0.02469989$. Requiring the two legs to be identically distributed raises the minimum to $2v_{12}\simeq0.03516680$. A direct-arc increment drawn from the convolution of the leg laws then matches the entire broken-route reading on this triangle. A common observation rule depending only on arc length across all triangles requires additional consistency.

### 3.4.1.1.9.5.7 How can intermediate readings identify a clock with one shared displacement? {#ou-coherent-null-clock-rigidity}

`ARGUED` Parametrize by additive geometric time $t=-\log\cos a$ and fix a terminal time $T>0$. Let $X_0=0$ and suppose the real process $X_t$ is centered with stationary increments and finite second moments. Write $v(t)=\mathbb E X_t^2$. For $0<p<1$ the mean squared deviation of the intermediate reading from linear interpolation is exactly

$$
\mathbb E(X_{pT}-pX_T)^2=(1-p)v(pT)+p\,v((1-p)T)-p(1-p)v(T).
$$

Stationarity of the increments gives $\mathbb E(X_T-X_{pT})^2=v((1-p)T)$. Expanding this square determines the covariance needed in the identity. If $v(t)=(t/T)^2v(T)$ for every time in $[0,T]$, the right side vanishes. Thus $X_{pT}=pX_T$ almost surely for each fixed $p$. On every prescribed finite partition all increments share one random variable. Conversely this shared displacement gives the quadratic variance law. If the two interior-duration variances differ from this quadratic law anchored at the true $v(T)$ by at most $\epsilon_1,\epsilon_2$, the mean squared deviation is at most $(1-p)\epsilon_1+p\epsilon_2$. For the linear variance law $v(t)=(t/T)v(T)$ the same mean squared deviation is $p(1-p)v(T)$.

`ARGUED` Choose the three-point law with optimal simultaneous nulls for $X_T$. The shared displacement has characteristic function $\phi_t(\xi)=\phi_T((t/T)\xi)$, giving the two trackable null frequencies $T\gamma/t$ and $T\lambda/t$ at duration $t>0$. Every prescribed partition gives the same total displacement, and its intermediate increments exhibit testable perfect correlation. Choosing the Riemann zero ordinates as terminal calibration frequencies is the observation assumption here.

### 3.4.1.1.9.5.8 When can one complete prime reading calibrate the whole clock? {#ou-prime-readout-clock-identification}

`MODEL` Let $K_t$ be a centered finite-variance displacement law on the real line depending only on geometric time $t=-\log\cos a$, with independent legs composed by convolution. For any $s,t>0$, take $P=(1,0,0)$, $A=(\cos a,\sin a,0)$ and $B=(\cos b,0,\sin b)$ on the unit sphere, with $\cos a=e^{-s}$ and $\cos b=e^{-t}$. The legs meet orthogonally at $P$. The endpoints have dot product $e^{-(s+t)}$, so the direct short arc $AB$ has clock time $s+t$. An actual triangle therefore tests each pair of positive durations.

`ARGUED` Let $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$ with $\beta>1$. With Fourier convention $e^{i\xi x}$ its transform is holomorphic on $|\Im\xi|<\beta-1$, since $\Lambda(n)\le\log n$ gives absolute locally uniform convergence. The transform is positive at zero, so its real zeros are isolated. Equality of two complete convolved measures lets us cancel the transform on its dense nonzero set and extend equality to every frequency by continuity of the characteristic functions. Thus all direct and broken readings agree exactly when $K_{s+t}=K_s*K_t$. Set $K_0=\delta_0$. The variance $v(t)$ is nonnegative and additive, hence monotone and of the form $v(t)=Dt$ with $D\ge0$. Chebyshev's inequality gives $K_h\Rightarrow\delta_0$ as $h\downarrow0$. Adding an independent increment of duration $h$ to the earlier variable couples neighboring times with mean-square difference $Dh$. A clock with these stationary independent increments is therefore stochastically continuous.

`ARGUED` An exact observation of the entire output $\mu_\beta*K_T$ at one positive duration $T$ identifies the displacement law by the same cancellation. Write $\phi$ for its characteristic function. Any extension to such a clock forces $\phi$ to be nowhere zero. A zero of $\phi=\widehat K_{T/n}^{\,n}$ would be a zero at the same frequency for every short increment, contradicting $K_{T/n}\Rightarrow\delta_0$. On the real line take the unique continuous logarithm $L=\log\phi$ with $L(0)=0$. For a centered finite-variance calibration law, an extension exists exactly when $\phi$ is nowhere zero and $e^{L/n}$ is a characteristic function for each positive integer $n$. Necessity follows from the uniqueness of the normalized continuous root. Conversely, integer convolution powers give characteristic functions $e^{tL/T}$ for rational $t/T$. Rational approximation and the continuity theorem for characteristic functions then give probability laws for all real $t\ge0$. At the origin $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$, so the resulting laws are centered with variance $tv(T)/T$. This construction gives existence, and stochastic continuity makes the extension unique.

The root condition matters even when $\phi$ is nowhere zero. Take $X=J-p$, where $J$ equals one with probability $p$ and zero with probability $1-p$, with $0<p<1/2$. Then $|\phi(\xi)|\ge1-2p>0$. If $X$ were the sum of two independent, identically distributed increments, any two points $x<y$ in their support would put $2x,x+y,2y$ in the support of the sum. The two-point law of $X$ rules this out, and a single-point increment also gives a single-point sum. The observed law at this duration is identifiable, yet it admits no independent-increment extension to all durations.

### 3.4.1.1.9.5.9 At which weights is recovery from the prime-power reading stable? {#ou-mangoldt-probe-stability}

`ARGUED` Probe cancellation gives uniqueness for exact readings. With noise, the error also depends on division by the probe multiplier. For $\beta>1$ retain the unnormalized $\mu_\beta$, whose Fourier multiplier is $P_\beta(\xi)=-\zeta'(\beta-i\xi)/\zeta(\beta-i\xi)$. Its smallest modulus over the full frequency axis is

$$
m_\beta=\inf_{\xi\in\mathbb R}|P_\beta(\xi)|
=\max\left(0,\frac{2\log 2}{2^\beta-2^{-\beta}}+\frac{\zeta'(\beta)}{\zeta(\beta)}\right).
$$

When $m_\beta>0$, the $L^2$ operator norm for recovering a route error from a reading error is exactly $1/m_\beta$. When $m_\beta=0$, a unit-norm perturbation can be concentrated on a band where the multiplier is arbitrarily small. Continuity gives such bands positive length.

`ARGUED` In the absolutely convergent Euler product put $q=p^{-\beta}$ and $z=e^{i\xi\log p}$. The contribution of a prime is $(\log p)qz/(1-qz)$. As $z$ runs around the unit circle, this contribution traces a circle with real center $c_p=(\log p)q^2/(1-q^2)$ and radius $r_p=(\log p)q/(1-q^2)$. Rational independence of the logarithms of any finite set of primes gives dense joint phases for a common frequency. The tails converge absolutely and uniformly, so the closure of the multiplier range is the set of sums over all these circles. Write $C=\sum c_p$ and $R=\sum r_p$. The largest radius is $r_2$ because $y/\sinh(\beta y)$ decreases for $y>0$. For finitely many prescribed lengths, the vector sums fill the annulus from the largest uncancelled length to the total length. Rotating one vector sweeps the interval in the triangle inequality for two lengths, and the remaining vectors can be added successively. Passing to the limit as the tail length tends to zero gives the closed annulus about $C$ with inner and outer radii $\max(0,2r_2-R),R$. Since $0<C<R$ and $C+R=P_\beta(0)$, its distance to the origin gives the displayed formula.

`ARGUED` The threshold $\beta_*$ is the unique solution of the following equation, and the inverse is bounded precisely for $\beta>\beta_*$.

$$
\sum_{p\ge3}\frac{(2^\beta+1)\log p}{p^\beta-1}=\log 2.
$$

Isolating the prime $2$ in $2r_2=P_\beta(0)$ gives this equation. For every $p\ge3$, the ratio $(2^\beta+1)/(p^\beta-1)$ decreases strictly. The weighted sum diverges as $\beta\downarrow1$ by the simple pole of $\zeta$, and tends to zero as $\beta\to\infty$ by dominated convergence. This threshold is also the supremum of the real parts of the zeros of $\zeta'$ determined by Arias de Reyna and van de Lune. [Original paper](https://arxiv.org/abs/1107.5134)

`CERT` Interval evaluation of $2r_2+\zeta'(\beta)/\zeta(\beta)$ at $2.8130140202528$ and $2.8130140202530$ gives negative and positive signs respectively. Thus at $\beta=3$ the full-frequency inverse is stable. At $\beta=2$ exact identification still holds, while the full-frequency error amplification is unbounded.

`ARGUED` Two weights individually below the threshold can stabilize recovery together. For the same route error $f\in L^2$, observe $\mu_a*f,\mu_b*f$ at $a=5/2$ and $b=14/5$. Their individual full-frequency floors vanish, yet for every real frequency $\xi$,

$$
|2P_b(\xi)-P_a(\xi)|>0.02629 .
$$

One prime-power coefficient gives this bound. Put $w(n)=2n^{-b}-n^{-a}$, positive for $n<2^{10/3}$ and negative above that cutoff. Write $M_s=-\zeta'(s)/\zeta(s)$. The positive coefficients end at integer $10$, so the full absolute coefficient mass is exactly

$$
S=\sum_{n\ge2}\Lambda(n)|w(n)|
=2\sum_{n=2}^{10}\Lambda(n)w(n)-(2M_b-M_a).
$$

Separate the coefficient at $n=2$. The reverse triangle inequality bounds the modulus below by $2(\log2)w(2)-S$ for arbitrary phases on the other terms, in particular those generated by a common frequency.

`CERT` Interval evaluation puts this lower bound between $0.02629742$ and $0.02629744$. Cauchy–Schwarz and Plancherel then give

$$
\|f\|_2 \le \frac{\sqrt5}{0.02629}
\left(\|\mu_a*f\|_2^2+\|\mu_b*f\|_2^2\right)^{1/2}.
$$

These two separately calibrated readings with the original weights jointly control the error on the same route. The coefficient comes from one explicit linear combination and leaves room for a smaller optimal joint constant.

`ARGUED` Can an instrument restricted to a different tuning range also select stable observations? For any $1<a<b$, finitely many weights in $I=[a,b]$ suffice for a strictly positive full-frequency floor of the joint readings. This includes intervals lying entirely below $\beta_*$. The existence argument does not specify the number of weights in advance.

Choose a phase $z_p$ of modulus $|z_p|=1$ for each prime and extend completely multiplicatively to $z_n$. Put $F_z(s)=\sum_{n\ge2}\Lambda(n)z_n n^{-s}$. The series converges absolutely and uniformly on every compact subset of $\Re s>1$, and is holomorphic there. The space of phase choices is compact. The function $z\mapsto\max_{\beta\in I}|F_z(\beta)|$ on this space is continuous because the finite sums are continuous and their tails are uniform over phases. Its value cannot vanish. Analytic uniqueness would then give $F_z\equiv0$, whereas $2^\sigma F_z(\sigma)\to(\log 2)z_2\ne0$ along the real axis as $\sigma\to\infty$. Thus the minimum $A_I$ of this maximum over phase choices is strictly positive.

Put $B_I=\sum_{n\ge2}\Lambda(n)(\log n)n^{-a}<\infty$. Choose a finite grid in $I$ so that every weight has a grid point at distance less than $A_I/(2B_I)$. The derivative has modulus at most $B_I$, so for each phase choice at least one grid multiplier has modulus at least $A_I/2$. Taking the physical frequency phases $z_p=e^{i\xi\log p}$ gives the uniform bound for all frequencies. The preceding pair of rational weights also provides a reproducible numerical floor.

### 3.4.1.1.9.5.10 Can imperfect orthogonal composition identify an exact limiting law? {#ou-prime-observed-refinement}

`ARGUED` Retain geometric time $t=-\log\cos a$. On a fixed finite time interval take centered displacement laws $K_t$ with $K_0=\delta_0$ and $\operatorname{Var}(K_t)\le Dt$. Fix a Gaussian resolution kernel $G$ of positive variance. Use the two preceding prime probes to compare a direct arc with two independent orthogonal legs on the same triangle. Write the smoothed defect as $f_{s,t}=G*(K_{s+t}-K_s*K_t)$. Suppose that for all triangles in the interval and some $q>1$ the observations satisfy

$$
\left(\|\mu_a*f_{s,t}\|_2^2+\|\mu_b*f_{s,t}\|_2^2\right)^{1/2}
\le L(s+t)^q,\qquad H=\frac{\sqrt5\,L}{0.02629}.
$$

There is a unique family of probability laws $\bar K_t$ satisfying exact independent composition and differing from $K_t$ by $O(t^q)$ at this resolution. Specifically,

$$
\|G*(K_t-\bar K_t)\|_2\le \frac{Ht^q}{1-2^{1-q}}.
$$

`ARGUED` The two-probe bound gives $\|f_{s,t}\|_2\le H(s+t)^q$. Put $Q_j(t)=K_{t/2^j}^{*2^j}$, where the exponent counts independent convolutions. Passing from level $j$ to the next replaces $2^j$ increments by pairs of halves, one replacement at a time. Convolution with the remaining probability laws contracts $L^2$, so the smoothed difference between neighboring levels is at most $Ht^q2^{-j(q-1)}$. Summation gives a Cauchy sequence and the stated error bound. Every $Q_j(t)$ is centered with variance at most $Dt$, hence these laws are tight. After convolution with $G$, every weakly convergent subsequence agrees as a distribution with the same $L^2$ limit, as seen by testing against smooth compactly supported functions. The Gaussian multiplier is nowhere zero, so all weak limits coincide. Call the common law $\bar K_t$.

Compare one increment of duration $(s+t)/2^j$ with two of durations $s/2^j,t/2^j$. Repeating the replacement independently $2^j$ times gives a total smoothed difference of at most $H(s+t)^q2^{-j(q-1)}$. The weak limit gives $\bar K_{s+t}=\bar K_s*\bar K_t$. If another exact family has an $O(t^q)$ error at this resolution, replace all factors of $Q_j(t)$ with its short increments. The same vanishing bound gives the same family. This yields a uniqueness criterion under the stated observational error, variance and independent-composition assumptions.

`ARGUED` A linear error allowance can hold at every level while leaving two distinct limits. Fix $0<c<D$ and duration $T>0$. For $0<t\le T$ choose the centered Gaussian law of variance

$$
v(t)=t\big[D+c\cos(\pi\log_2(t/T))\big],\qquad K_0=\delta_0 .
$$

The rule reads only geometric time as determined by arc length. It is stochastically continuous at the origin, and every independent subdivision of total duration $t$ has total variance at most $(D+c)t$. For $s+t\le T$ one has $|v(s+t)-v(s)-v(t)|\le2c(s+t)$. Write $G_w$ for a Gaussian kernel of variance $w$. From $\partial_w(G*G_w)=G''*G_w/2$ and convolution contraction, the smoothed route discrepancy is at most $c\|G''\|_2(s+t)$. Each prime probe multiplies this bound by at most its own finite total mass, so the joint observations satisfy the defect bound with $q=1$ on every triangle.

Yet $2^j$ independent increments of duration $T/2^j$ have total variance $T[D+c(-1)^j]$. The odd and even subsequences give distinct Gaussian laws that remain distinguishable at the fixed Gaussian resolution. The same error order permits many exact approximations. For every $E\ge0$, the Gaussian semigroup of variance $Et$ lies within $O(t)$ of $K_t$ after smoothing. Thus linear-order local composition accuracy alone guarantees neither convergence under repeated orthogonal subdivision nor a unique exact clock.

`ARGUED` Some accuracies decaying more slowly than any fixed superlinear power still suffice to recover an exact clock. Suppose the local two-probe defect is at most $Lh\omega(h)$ with $h=s+t$, where $\omega$ is nonnegative and nondecreasing in $h$. Retain the centering and variance assumptions. If at the terminal time $T$ one has

$$
\sum_{j\ge0}\omega(T/2^j)<\infty ,
$$

the level-by-level replacement bound gives $\|G*(K_t-\bar K_t)\|_2\le Ht\sum_{j\ge0}\omega(t/2^j)$. The series tail makes this bound $o(t)$ as $t\downarrow0$. Exact composition at fixed $s+t$ requires only $\omega((s+t)/2^j)\to0$ in the comparison of the two refined routes. If another exact family also has smoothed error $o(t)$, replacing all $2^j$ short increments by its increments gives total error tending to zero. This proves uniqueness among $o(t)$ approximations. For example, $\omega(h)=[1+\log(T/h)]^{-\alpha}$ meets the series condition for $\alpha>1$.

`ARGUED` At $\alpha=1$, even an $o(h)$ local error on every triangle can fail to give a limit. Take $0<c<D$, put $u(t)=1+\log(T/t)$, and let $K_t$ be centered Gaussian with variance $v(t)=t[D+c\sin(\log u(t))]$, with $K_0=\delta_0$. Since $|\sin(\log u(t))|\le1$, the variance satisfies $v(t)\le(D+c)t$. For $h=s+t$ and $x=s/h$, the Lipschitz bound on sine and $\log(1+y)\le y$ give

$$
|v(h)-v(s)-v(t)|\le \frac{ch}{u(h)}
\big[-x\log x-(1-x)\log(1-x)\big]
\le\frac{ch\log 2}{u(h)} .
$$

Gaussian smoothing and the prime probes transfer a bound of the same order to the readings. Under equal subdivisions of length $T/2^j$, however, the full-route variance is $T[D+c\sin(\log(1+j\log2))]$. The sine phase increases without bound with steps tending to zero, so some subsequence approaches each phase modulo $2\pi$. The limiting variances fill $[T(D-c),T(D+c)]$. This distinguishes a vanishing relative error on each small triangle from an error summable over all refinement levels.

`ARGUED` Under the summability condition $\sum_{j\ge0}\omega(T/2^j)<\infty$ above, unequal orthogonal subdivisions converge to the same law as the dyadic subdivisions. Partition total geometric time $T$ into arbitrary durations $h_i>0$ and write $\delta=\max_i h_i$. The corresponding leg lengths are $\arccos(e^{-h_i})$, composed successively by the spherical right-triangle cosine rule. Put $W(x)=\sum_{j\ge0}\omega(x/2^j)$. Under the same independent-displacement assumptions,

$$
\left\|G*\left(K_{h_1}*\cdots*K_{h_m}-\bar K_T\right)\right\|_2
\le HTW(\delta).
$$

Replace each leg by $\bar K_{h_i}$. Convolution with the remaining increments is a contraction, and replacement $i$ contributes at most $Hh_iW(h_i)$. By monotonicity their sum is at most $HTW(\delta)$, while the exact increments convolve to $\bar K_T$. Hence even partitions using different unequal splits at each level give the same smoothed readout when the longest leg's geometric time tends to zero.

`ARGUED` For local defects of order $O(h^q)$ with $q>1$, the worst-case mesh exponent is $\delta^{q-1}$ and cannot generally be improved. Choose centered Gaussian displacements of variance $v(t)=Dt+ct^q$ with $D,c>0$. On $0<t\le T$ the variance satisfies $v(t)\le(D+cT^{q-1})t$. Independent composition gives an excess variance of exactly $c\sum_i h_i^q\le cT\delta^{q-1}$ above the exact limit, with equality on an equal mesh. If the observation Gaussian $G$ has variance $g>0$, the smoothed error on an equal mesh divided by $cT\delta^{q-1}$ tends under refinement to

$$
\left\|\left.\partial_v G_v\right|_{v=g+DT}\right\|_2
=\sqrt{\frac{3}{32\sqrt\pi\,(g+DT)^{5/2}}}>0 .
$$

Here $G_v$ is the Gaussian density of variance $v$. Differentiating $e^{-v\xi^2/2}$ and applying Plancherel gives the expression. The mesh bound controls the observed law of the real displacement.

#### 3.4.1.1.9.5.10.1 Gaussian tail bound for a finite bandwidth {#ou-prime-band-gaussian-tail}

`ARGUED` An instrument reading only $|\xi|\le B$ can bound the unobserved band separately. Let $\Pi_B$ denote Fourier projection onto this band and let $G$ have variance $g>0$. Retain centering, independent legs and the variance bound $Dt$. On a triangle of total duration $h=s+t$, the two candidate displacement laws each have variance at most $Dh$. Write $R_h(\xi)$ for the difference of their characteristic functions and $f=G*(K_h-K_s*K_t)$. The inequality $|e^{iy}-1-iy|\le y^2/2$ gives $|R_h(\xi)|\le Dh\xi^2$. Set $N_B^2=\|\Pi_B(\mu_a*f)\|_2^2+\|\Pi_B(\mu_b*f)\|_2^2$ for the two calibrated weights $a,b$ with a stable joint response. Then

$$
\|f\|_2^2
\le\frac{5N_B^2}{0.02629^2}
+\frac{D^2h^2}{\pi}\int_B^\infty \xi^4 e^{-g\xi^2}\,d\xi .
$$

The first term uses the two-probe pointwise frequency bound. The second uses the moment bound on the complementary band and Plancherel. The two bands are orthogonal. For fixed $g$ and sufficiently large $B$, integration by parts bounds the tail integral by $O_g(B^3e^{-gB^2})$. Thus if the measured part satisfies $N_B=O(h^q)$ with $q>1$, then for any $\delta>0$ the bandwidth choice

$$
B(h)=\sqrt{\frac{2(q-1+\delta)}g\log(T/h)}
$$

at sufficiently small $h$ yields the full smoothed error bound $\|f\|_2=O(h^q)$. Here $T>0$ is a fixed reference duration, and the extra factor $h^\delta$ absorbs the logarithmic term. Every duration uses a finite bandwidth that grows as the geometric time shrinks.

#### 3.4.1.1.9.5.10.2 Interpolation and aliasing on a finite frequency grid {#ou-prime-frequency-grid}

`ARGUED` How can an instrument check the in-band error from complex amplitudes at finitely many frequencies? Use a grid on $[-B,B]$ containing both endpoints, with maximum spacing $\Delta$. Retain the two calibrated weights above and put $m(\xi)=e^{-g\xi^2/2}$. At each node $x$, suppose the measured complex pair $(y_a,y_b)$ lies within Euclidean distance $\varepsilon$ of $(P_a(x),P_b(x))m(x)R_h(x)$. All frequencies and both channels use the same Fourier phase convention. Compute

$$
r(x)=\frac{2y_b-y_a}{m(x)[2P_b(x)-P_a(x)]}.
$$

Let $I r$ be the piecewise linear interpolant of these node values. Define the reconstruction $f_{\rm rec}$ by its Fourier transform, equal to $m I r$ on the band and zero outside. Each route is centered with second moment at most $Dh$. Differentiating both characteristic functions twice in frequency therefore gives $|R_h''|\le2Dh$. Between neighboring nodes $u,v$, combine the Taylor remainders from $\xi$ to each endpoint using the interpolation weights. The first derivatives cancel, leaving an error at most $Dh(\xi-u)(v-\xi)\le Dh\Delta^2/4$, also for complex values. For an endpoint $x$ of the cell containing $\xi$ one has $m(\xi)/m(x)\le e^{gB\Delta}$. The two-probe response bound, the nonnegative interpolation weights and Plancherel give

$$
\|\Pi_B f-f_{\rm rec}\|_2
\le \frac{Dh\Delta^2}{4}\|G\|_2
+\frac{\sqrt5}{0.02629}\,\varepsilon e^{gB\Delta}\sqrt{B/\pi}.
$$

If the instrument measures $P_aR_h,P_bR_h$ before Gaussian smoothing, the same node noise budget gives a last term of $\sqrt5\,\varepsilon\|G\|_2/0.02629$. For readings taken after smoothing, use the preceding $B(h)$ and a uniform mesh with $\Delta\asymp h^{(q-1)/2}$. Each probe needs $O(Bh^{-(q-1)/2})$ frequencies. If $\varepsilon=O(h^q/\sqrt B)$, then $B\Delta\to0$ and the reconstruction error is $O(h^q)$. If the computed $\|f_{\rm rec}\|_2$ is also $O(h^q)$, the Gaussian tail bound certifies full-band error $O(h^q)$.

`ARGUED` For a single triangle under only the second-moment constraint, this order of spacing is necessary on a uniform grid. Take the grid $j\Delta$ through the origin and both short displacements identically zero. Give the direct displacement probability $w/2$ at each of $\pm 2\pi/\Delta$ and the remaining mass at zero, where $w=Dh\Delta^2/(4\pi^2)\le1$. Its variance is exactly $Dh$. Every sampled reading agrees with the model whose direct displacement is also zero. The modulus of the difference between the characteristic functions is $w[1-\cos(2\pi\xi/\Delta)]$. For fixed $0<L\le B$ and $\Delta\le L/2$, retain the whole periods on either side of the origin in $[-L,L]$. The mean square of the bracket over each period is $3/2$ and $m^2\ge e^{-gL^2}$. The in-band $L^2$ distance between the two smoothed defects is therefore at least $w\sqrt{3L e^{-gL^2}/(4\pi)}$. Any estimate from the common data incurs at least half that distance on one model.

For $\Delta>L/2$, take $k=\lceil 2\Delta/L\rceil$ and use jump size $2\pi k/\Delta$. The characteristic function now has period $\delta=\Delta/k$. Every sampled frequency is an integer multiple of $\delta$, so the two models still agree at every node. Since $2\Delta/L\le k<2\Delta/L+1<4\Delta/L$, we have $L/4<\delta\le L/2$. Taking the total jump probability to be $w=Dh\delta^2/(4\pi^2)$ gives variance $Dh$ and ensures $w\le1$ for all sufficiently small $h$. Applying the preceding in-band distance bound with period $\delta$ gives an $\Omega(h)$ defect uniformly over these coarse grids. Thus with $D,g,L$ fixed and $D>0$, uniform accuracy $O(h^q)$ requires $\Delta=O(h^{(q-1)/2})$ even for exact readings.

#### 3.4.1.1.9.5.10.3 Precision and trial counts for paired samples {#ou-prime-paired-trials}

`ARGUED` A concrete sampling protocol can control the complex amplitude error on the grid. Let $X,Y$ be the centered direct and broken displacements of one triangle, each of variance at most $Dh$. For each weight $\beta\in\{a,b\}$ write $M_\beta=\mu_\beta(\mathbb R)$. Draw a log prime-power displacement $U$ from $\mu_\beta/M_\beta$ independently of the route pair and use that same draw for both routes. One trial records, at every grid point $\xi$,

$$
Z_\beta(\xi)=M_\beta e^{-g\xi^2/2}e^{i\xi U}(e^{i\xi X}-e^{i\xi Y}).
$$

Its mean is the required complex amplitude. Take $n$ independent trials per weight, using the same trials across frequencies if desired. For a grid of $m$ points and $0<\alpha<1$, put $l=\log(8m/\alpha)$. With probability at least $1-\alpha$, at every node simultaneously the Euclidean error of the two-channel sample mean relative to the true amplitude vector is at most

$$
\sqrt{2(M_a^2+M_b^2)}
\left[\sqrt{\frac{8Dh\,l}{e g n}}+\frac{8l}{3n}\right].
$$

Indeed $|e^{i\xi X}-e^{i\xi Y}|\le|\xi||X-Y|$ and $\mathbb E|X-Y|^2\le4Dh$, allowing the two displacements within a trial to be correlated. Also $\xi^2e^{-g\xi^2}\le1/(eg)$, so a real or imaginary component has variance at most $4M_\beta^2Dh/(eg)$, and its centered magnitude is at most $4M_\beta$. Scalar Bernstein concentration across trials and a union bound over components and nodes give the result. If the routes redraw $U$ independently, then even at $X=Y=0$ the variance of the single complex difference is $2e^{-g\xi^2}(M_\beta^2-|P_\beta(\xi)|^2)$. Sharing the probe draw across the pair is therefore a condition of the stated shrinking variance guarantee.

`ARGUED` At fixed frequencies and confidence, the trial budget has a matching necessary order. Fix a grid containing $\pi$ and take $q>1$. For an error radius equal to a fixed small constant times $h^q$, the preceding bound gives a sufficient budget of $O(h^{1-2q})$ repetitions per weight. This also covers the $O(h^{-q})$ requirement of its second term. Consider two admissible single-triangle experiments. One short leg is always zero. The other jumps to $\pm1$ with equal probabilities of total mass $p=\rho h$, and otherwise stays at zero. The direct route has the same law in the first experiment. In the second its jump probability increases to $p'=p+\eta h^q$, for fixed $\rho,\eta>0$. Choose unequal leg durations proportional to $h$ and sufficiently small $\rho$ to meet each duration's variance budget. Each trial samples the two routes independently and uses a common prime displacement independent of them.

At $\xi=\pi$ the direct characteristic function changes by $-2\eta h^q$, so the stable pair of probe readings changes by a nonzero constant times $h^q$. Even if the entire set of drawn displacements is revealed on every trial, the one-trial chi-squared divergence with the first law as reference is exactly

$$
d_h=\frac{(p'-p)^2}{p(1-p)}=O(h^{2q-1}).
$$

This follows by summing the contributions at zero and the two nonzero displacements. All other draws have identical conditional laws. Across $n$ independent trials the divergence is $(1+d_h)^n-1$. If $n=o(h^{1-2q})$ this tends to zero, and Cauchy–Schwarz forces total variation to zero as well. Every test based on these trials then has average error tending to $1/2$ under equal prior probabilities. For the independent route sampling allowed here, the shared-probe protocol therefore attains the worst-case trial exponent for recognizing this defect at fixed nodes.

#### 3.4.1.1.9.5.10.4 Undetectable discrepancies at fixed and subcritical bandwidths {#ou-prime-band-invisibility}

`ARGUED` For any fixed bandwidth $B>0$, exact agreement of the two routes at every frequency in the band on every triangle can leave the full refinement limit ambiguous. Take the even probability density $p(x)$ proportional to $(\sin x/x)^4$, using the continuous value at zero. It has finite variance $v$. Since $\sin x/x$ is the characteristic function of the uniform law on $[-1,1]$, the Fourier transform of its fourth power is supported on $[-4,4]$. Choose $\ell>B+4$, $0<\eta<1$ and reference duration $T>0$. For $0<t\le T$ define a jump density by

$$
p_t(x)=p(x)\left[1+\eta\cos(\pi\log_2(t/T))\cos(\ell x)\right].
$$

These nonnegative densities all have characteristic function $\widehat p$ on $[-B,B]$ because both shifted copies from cosine modulation lie outside the band. Consequently they are normalized, centered and have equal variance. Let $K_t$ be a compound Poisson displacement with a Poisson count of mean $t$ and jump density $p_t$, and take $K_0=\delta_0$. Its variance is $tv$. Its multiplier on the band is $\exp[t(\widehat p(\xi)-1)]$, so band readings compose exactly under all independent orthogonal splits. Changing the prime weights preserves this in-band equality.

At frequency $\ell$, however, $\widehat p_t(\ell)=\eta\cos(\pi\log_2(t/T))/2$. Under independent repetition of $2^j$ increments of duration $T/2^j$, the odd and even subsequences each give a fixed compound Poisson law. Their amplitudes at $\ell$ differ by $2e^{-T}\sinh(T\eta/2)$. Gaussian resolution multiplies this difference by the strictly positive $e^{-g\ell^2/2}$. Frequency continuity also gives a difference on a neighboring band. The change at inaccessible frequencies is compatible with the linear variance bound on every leg.

`ARGUED` There is also a constraint on the leading bandwidth coefficient. Let $q>1$ and suppose an instrument of duration $h$ observes up to $B(h)=\kappa\sqrt{\log(T/h)}$, with $0<\kappa<\sqrt{2(q-1)/g}$. There is a centered clock of variance linear in time whose triangle readings compose exactly on every accessible band, although its full smoothed local error fails to be $O(h^q)$.

Replace the carrier in the preceding construction by $\ell(t)=B(t)+5$, retaining the coefficient $\eta\cos(\pi\log_2(t/T))$. For $h=s+t$, the inequality $B(s),B(t)\ge B(h)$ places all three modulation terms outside $[-B(h),B(h)]$, so the two prime probes agree across the whole observed band. Now take $h=T/2^j$ and compare it with two legs of duration $h/2$. Adjacent carriers approach one another while the modulation signs are opposite. Since $\widehat p(0)=1$ and $\widehat p$ is continuous, choose a fixed $\rho>0$ such that on $|\xi-\ell(h)|\le\rho$, for all sufficiently large $j$, both positive-carrier copies $\widehat p(\xi-\ell(h))$ and $\widehat p(\xi-\ell(h/2))$ are at least $1/2$. The negative-carrier copies vanish there. The two real compound Poisson exponents differ by at least $\eta h/2$ in absolute value and both lie in $[-2h,0]$. The absolute difference of the unsmoothed multipliers is therefore at least $e^{-2h}\eta h/2$.

Plancherel on this fixed-width interval bounds the smoothed error below by a constant times $h\exp[-g(B(h)+5+\rho)^2/2]$. Along the dyadic sequence as $h\downarrow0$, the ratio of this lower bound to $h^q$ diverges because $1+g\kappa^2/2<q$. Together with the sufficient bandwidth bound, a leading coefficient above $\sqrt{2(q-1)/g}$ suffices to transfer the error order, while a smaller one cannot guarantee it uniformly. The equality case can depend on lower-order terms.

#### 3.4.1.1.9.5.10.5 Critical bandwidth and the sharp band-edge error rate {#ou-prime-critical-band-edge}

`ARGUED` For the pure square-root logarithmic bandwidth, the critical coefficient itself suffices. Using the observed inner edge of the band and the second moments gives the stronger bound, for $B\ge1$,

$$
\|f\|_2\le C_g\left(\frac{\sqrt5}{0.02629}N_B
+Dh\,B^{-5/2}e^{-gB^2/2}\right).
$$

Here $C_g$ depends only on the fixed resolution. Each candidate law has second moment at most $Dh$, so $|R_h''|\le2Dh$. At the positive edge set $y=B(\xi-B)$ and $F(y)=R_h(B+y/B)$. Write $F(y)=P(y)+E(y)$, where $P$ is the affine Taylor polynomial at $y=0$ and $|E(y)|\le Dh\,y^2/B^2$. The measurements on the interval corresponding to $[-1,0]$ give

$$
\|P\|_{L^2[-1,0]}\le
\left(Be^{gB^2}\int_{B-1/B}^{B}e^{-g\xi^2}|R_h(\xi)|^2\,d\xi\right)^{1/2}
+Dh/B^2.
$$

This norm controls both coefficients of an affine polynomial because the Gram determinant of the basis $1,y$ on $[-1,0]$ is $1/12$. Thus $|P(y)|\le C(1+y)\|P\|_{L^2[-1,0]}$ for $y\ge0$. On the outer band the squared Gaussian weight is at most $e^{-gB^2-2gy}$, with Jacobian $1/B$. Integrating the polynomial and quadratic remainder separately, applying the same estimate at the negative edge and using Plancherel gives the stated bound.

In particular put $H=\log(T/h)$. When $N_B=O(h^q)$ the choice $gB^2/2=(q-1)H$ already gives a full-frequency error of $O(h^q)$. Even subtracting $(5/4)\log H$ from the right side for sufficiently large $H$ is allowed, since $B^{-5/2}=O(H^{-5/4})$ absorbs this correction. This improvement uses readings on an interval at the band edge in addition to the variance information on the unobserved frequencies.

`ARGUED` In a single triangle experiment the unobserved term in the preceding error bound has optimal order. Fix $g,D>0$, set $B\ge1$ and $w=1/B$, and take the density $p$ of variance $v$ used above. Put $p_w(x)=w p(wx)$, $\ell=B+5w$ and $0<\eta<1$. The two candidate jump densities are $p_w(x)[1\pm\eta\cos(\ell x)]$. Their modulated Fourier copies have support of half-width $4w$ about $\pm\ell$. The characteristic functions of the two densities therefore agree on $[-B,B]$, and both distributions have mean zero and variance $v/w^2$. Set the jump rate to $\nu=Dw^2/v$. Use the plus law over duration $h$ on the direct route and the minus law independently on two broken-route legs of duration $h/2$. Both routes have total variance $Dh$ and identical readings throughout the visible band.

Choose a constant $0<\rho<1$ so that $\widehat p((\xi-\ell)/w)\ge1/2$ for $|\xi-\ell|\le\rho w$. Across this band of width $2\rho w$ the two real Poisson exponents differ by at least $\eta h\nu/2$. If $h\nu\le1$, the multiplier amplitudes differ by at least $e^{-2}\eta h\nu/2$. Here $\xi\le B+(5+\rho)/B$, so the Gaussian factor throughout the band is at least a constant times $e^{-gB^2/2}$, uniformly in $B,h$. Taking the square root of the Plancherel integral shows that the two candidates, indistinguishable in the observed band, have full smoothed readings separated by at least

$$
c_g Dh\,B^{-5/2}e^{-gB^2/2}.
$$

The constant also depends on the fixed jump shape and $\eta$. The jump rate and carrier in the construction are set for the chosen experimental bandwidth. Thus both the power of $B$ and the Gaussian decay in the edge estimate are attainable together in a single direct-versus-broken experiment under the second-moment constraint.

#### 3.4.1.1.9.5.10.6 How many split points test one orthogonal step against two? {#ou-split-fraction-resolution}

`ARGUED` Fix the clock time $h$ of a direct path. A split fraction $x$ gives the legs times $hx$ and $h(1-x)$. Write $d_g(P,Q)=\|G_g*(P-Q)\|_2$ for the distance between readouts smoothed by a Gaussian of variance $g>0$. Suppose an independent calibration of the clock family gives $d_g(K_u,K_v)\le C|u-v|^\alpha$ for $u,v\in[0,T]$, with $0<\alpha\le1$. Test fractions on a grid containing both endpoints with maximum spacing $\delta$. If each tested broken path lies within $E_h$ of the direct path, including measurement error, then

$$
\sup_{0\le x\le1}d_g(K_h,K_{hx}*K_{h(1-x)})
\le E_h+2C(h\delta/2)^\alpha .
$$

Take the nearest grid point $y$. In the broken-path convolution, change the duration of each leg in turn from its value at $x$ to its value at $y$. Convolution by the common probability law contracts the $L^2$ distance at each step. Each duration changes by at most $h\delta/2$. Thus at this total time a mesh of spacing $\delta=O(h^{q/\alpha-1})$ suffices to extend an $O(h^q)$ node error to every split, for $q>1$.

A variance perturbation tests this exponent on a uniform grid. Take $N\ge4$ and $\delta=1/N$. Choose a cell in $[h/4,3h/4]$ in clock time, let $t_0$ be its midpoint and put $r=h\delta/2$. Use independent centered Gaussian displacements on the legs, with candidate variance function

$$
v(t)=Dt/2+A(1-|t-t_0|/r)_+,\qquad
A=c\min(h,r^\alpha),\qquad 0<c\le D/8 .
$$

Here $D>0$. On the support of the bump, $t\ge h/4$, so $v(t)\le Dt$ throughout. The bump varies by at most $A\min(1,|u-v|/r)$. A smoothed Gaussian density has a uniformly bounded $L^2$ derivative in the variance for variances at least $g$. Thus these clocks admit a common Hölder bound independent of $h,N$. Every grid split uses two durations outside the open bump, as does the direct path, and their readouts agree exactly. At the split $t_0/h$ the broken path gains at least $A$ in variance over the direct path. On the frequency interval $[1,2]$ the mean value theorem in the variance gives a smoothed amplitude difference of at least $A e^{-2(g+DT)}/2$. By Plancherel, the readout distance is at least a positive constant depending only on $g,D,T$ times $A$. Uniform $O(h^q)$ certification at an individual total time therefore requires the stated spacing order for uniform fraction grids. This construction selects a candidate clock for each total time. Extending the certificate to other total times requires corresponding observations or calibration.

`ARGUED` Testing at every total time permits a smaller choice of splits. The [two ratios for semicircle timing](ch03-s04-poisson-preparations-and-clock-readouts.md) also work for entire displacement laws. Assume $t\mapsto K_t$ is weakly continuous on $[0,T]$ and retain centered displacements, independent legs and the variance bound $Dt$. At every $h\le T$, test only the equal split and the $1:2$ split. If both broken paths lie within $Hh^q$ of the direct path in $d_g$, with $q>1$, there is a unique exact convolution clock $\bar K_t$ with

$$
d_g(K_t,\bar K_t)\le Ht^q/(1-2^{1-q}).
$$

Equal splits already produce the dyadic limit $Q_j(t)=K_{t/2^j}^{*2^j}\Rightarrow\bar K_t$ above. The smoothed densities converge uniformly in time because the error after level $j$ is at most $HT^q 2^{-j(q-1)}/(1-2^{1-q})$. Each approximating family is weakly continuous and its smoothed density varies continuously in $L^2$ by Gaussian-weighted dominated convergence of characteristic functions. Uniform convergence preserves this continuity. The variance bound gives uniform tightness and Gaussian convolution identifies the underlying law, so $\bar K_t$ is weakly continuous. We immediately have $\bar K_{2u}=\bar K_u^{*2}$. Compare a duration $3u$ with three durations $u$ by making a $1:2$ split and halving the longer leg. The error is at most $H[(3u)^q+(2u)^q]$. Applying this comparison at $u/2^j$ and repeating it $2^j$ times gives a vanishing total error. Hence $\bar K_{3u}=\bar K_u^{*3}$. Each identity uses durations within the horizon $T$.

Fix a frequency $\xi$. The doubling identity and continuity at zero ensure $\widehat{\bar K_t}(\xi)$ never vanishes, since repeated halving would otherwise carry a zero arbitrarily close to time zero. Take its continuous logarithm $L(t)$ starting at zero. Doubling and tripling give $L(nt)=nL(t)$ for $n=2,3$, since the continuous logarithmic difference takes values in $2\pi i\mathbb Z$ and vanishes at the origin. Thus $L(t)/t$ as a continuous function of $\log t$ has periods $\log2,\log3$. Extend it from the half-line to the real line by the first period. The second period still holds. The period ratio is irrational, so the function is constant. The exponential law at every frequency now gives $\bar K_{s+t}=\bar K_s*\bar K_t$ for every split. The earlier dyadic replacement argument gives uniqueness among $O(t^q)$ approximations.

Why calibrate continuity at positive times? Take centered Gaussian laws with $v(t)=t$ when $t/T\in\{2^m3^n:m,n\in\mathbb Z\}$, $v(t)=2t$ at other positive times and $v(0)=0$. This clock is weakly continuous at zero and passes both ratios exactly at every time. Yet $T/8$ and $T/2$ belong to the first class, while their sum $5T/8$ belongs to the second. Their concatenation has variance $5T/8$ and the direct path has variance $5T/4$. When the two ratios are tested across all scales, continuity at positive times supplies the extra information used in the extension.

`ARGUED` An instrument that tests only total times $h_j=T/2^j$ can miss paths through arbitrarily many halvings. Put $\lambda=\log_2 3$, choose $0<\varepsilon<1$, and for $t>0$ define a centered Gaussian clock by its variance

$$
b(z)=\sin^2(\pi z)\sin^2(\pi(z+\lambda)),\qquad
v(t)=t[1+\varepsilon b(\log_2(t/T))],\qquad v(0)=0.
$$

The variance is analytic at positive times and Lipschitz on the entire interval because $b,b'$ are bounded and $v(t)\le(1+\varepsilon)t$. At every $h_j$, the direct path, both equal legs and both legs of the $1:2$ split have phases where $b=0$. Their entire displacement laws therefore agree with the Gaussian clock whose variance equals duration, giving identical prime-probe readings at every frequency. Make a $1:2$ split instead at total time $h_j/3$. The direct path still has $b=0$, while both legs have $b(-2\lambda)>0$ because $\lambda$ is irrational. The excess variance of the broken path is exactly $\varepsilon (h_j/3)b(-2\lambda)$.

The difference can be read on a single total path. Divide $T$ into $2^j$ equal legs. The sum of their independent displacements always has variance $T$. Divide it into $9\cdot2^j$ equal legs instead, and the variance is always $T[1+\varepsilon b(-2\lambda)]$. Both meshes tend to zero. Adding the same Gaussian instrument variance still gives two different limiting distributions. Sampling along a single sequence of dyadic total times can therefore miss a counterexample even when the variance function is analytic at positive times.

`ARGUED` How densely must total times be sampled? Retain the independently calibrated Hölder bound in $d_g$ with fixed $0<\alpha\le1$. Use just the fractions $x=1/2,1/3$ and write their smoothed defect functions as $F_x(h)=G_g*(K_h-K_{xh}*K_{(1-x)h})$. Replacing the direct duration and the two leg durations in turn and using convolution contraction gives

$$
\|F_x(h)-F_x(u)\|_2\le C[1+x^\alpha+(1-x)^\alpha]|h-u|^\alpha .
$$

In each interval $[a,2a]\subseteq[0,T]$ of a dyadic covering of $(0,T]$, sample a total-time grid containing both endpoints with maximum spacing $O(a^{q/\alpha})$. If both node defects are $O(a^q)$ with constants uniform across intervals, comparison with the nearest node extends this error order to the entire interval. The two-ratio argument then gives a unique exact limiting clock. This design uses $O(a^{1-q/\alpha})$ total times per interval with an evenly spaced grid. The smallest observed duration sets the coverage of a finite experiment.

There is a corresponding lower bound for a predetermined schedule. Take $6a\le T$ and let $M$ count the tested total times in $[a,6a]$. Each test uses at most four distinct durations, namely the whole time, half, a third and two thirds. No total time outside this interval can probe a duration in $(a,2a)$. Thus $[a,2a]$ contains an open interval of length at least $a/(4M+1)$ free of probed durations. Use its middle portion with half-width $r=a/[4(4M+1)]$ and midpoint $t_0$. Place the preceding variance bump there with amplitude $A=c\min(a,r^\alpha)$ for fixed sufficiently small $c>0$. The same argument gives uniform variance and Hölder budgets. Every tested node has exactly the same full path laws as the unperturbed Gaussian clock. But $r\le a/4$ puts $t_0/2$ outside the support, so the equal split at total time $t_0$ misses the extra variance $A$. The same fixed frequency interval gives a smoothed defect at least a constant times $A$. Uniform $O(a^q)$ certification over the admissible clocks therefore requires $M=\Omega(a^{1-q/\alpha})$ when $q>1$. The lower bound counts even the information obtained through shorter legs from neighboring intervals.

`ARGUED` How can the two clock-time ratios be realized on the same direct arc? In the [spherical right triangle above](#ou-prime-readout-clock-identification), let $c$ be the direct arc length and $a,b$ the leg lengths. Then $\cos c=\cos a\cos b=e^{-h}$. Choose both leg cosines equal to $e^{-h/2}$ for the equal split, and choose $e^{-h/3},e^{-2h/3}$ for the $1:2$ split. Both endpoint pairs have spherical distance $c$, so a rotation can align their corresponding endpoints. Since $\arccos(e^{-u})\sim\sqrt{2u}$, the latter arc-length ratio $a:b$ tends to $1:\sqrt2$ as $h\downarrow0$. A finite example at $h=\log64$ gives rational leg cosines $(1/8,1/8)$ and $(1/4,1/16)$, both with product $1/64$. Semicircle timing uses the mirrored equal split to test the two bend directions. Here the same direction-independent displacement law $K_t$ assigns them a common reading. The discrete gate example $1\to k\to-j$ in §38.18 uses arcs of length $\pi/2$. In the present clock, approaching that length sends $t=-\log\cos a$ to infinity.

### 3.4.1.1.9.5.11 Can one clock-only spinor fit both orders of the legs? {#ou-order-erased-spinor-gap}

`ARGUED` In the [continuous calibration of native orthogonal directions](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-orthogonal-turn-clock), make turns about the coordinate axes $i,j$ with positive acute spinor angles $a,b$. From the identity the two orders give $Q_\pm=e^{ia}e^{jb},e^{jb}e^{ia}$. Both have real part $C=\cos a\cos b$ and hence both direct arcs from the identity have clock time $h=-\log C$. Now ask for one order-independent direct prediction fitting both **signed endpoints**, with real part also equal to $C$. The least possible maximum chord error is

$$
d_* = r\sqrt{\frac{2S}{S+\rho}},\qquad
S=\sqrt{1-C^2},\quad r=\sin a\sin b,\quad \rho=\sqrt{S^2-r^2}.
$$

The endpoints are $Q_\pm=C+P\pm rk$, with $P=i\sin a\cos b+j\cos a\sin b$ and $\|P\|=\rho$. Write the prediction as $C+Su$ for a unit imaginary vector $u$. The smaller of the two inner products is bounded above by their mean $C^2+S\,u\cdot P\le C^2+S\rho$. Choosing $u=P/\rho$ attains both bounds. The squared chord on the unit sphere is $2$ times one minus the inner product, which gives the formula.

Fix the fractions of time on the two legs at $p,1-p$, with $0<p<1$, so $\cos a=e^{-ph},\cos b=e^{-(1-p)h}$. As $h\downarrow0$, the ratio $d_*/h$ tends to $2\sqrt{p(1-p)}$, with limit $1$ at an equal split. Reading only the shared clock and erasing the order thus leaves an unavoidable linear-order error on signed endpoints. Keeping the order allows separate direct endpoints $Q_+$ and $Q_-$. The real-displacement composition and the spinor prediction can be tested separately in the same experiment.

`ARGUED` Retaining the gate order allows a composition test on the spinor group itself. Fix an oriented path and its geometric time parameter. For every subinterval $[u,v]$ let $A_{u,v}$ be a measured unit quaternion, take $A_{u,u}=1$, and use chord distance $d(P,Q)=\|P-Q\|$. Suppose that for all $u<v<w$,

$$
d(A_{u,w},A_{v,w}A_{u,v})\le L(w-u)^q,\qquad q>1.
$$

As the largest step of an ordered partition tends to zero, its route product then converges to the unique transport $U_{u,w}$ satisfying $U_{u,w}=U_{v,w}U_{u,v}$ and $d(A_{u,w},U_{u,w})\le 2^q\zeta(q)L(w-u)^q$. Here $\zeta(q)$ comes from the convergent series $\sum_{k\ge1}k^{-q}$. This uses ordered refinement as in the noncommutative sewing lemma. [Original paper by Feyel, de La Pradelle and Mokobodzki](https://arxiv.org/abs/0706.0202)

On a segment of duration $h$ with $m\ge2$ subintervals, the combined lengths of the $m-1$ neighboring pairs sum to at most $2h$. One internal point can therefore be removed while merging two lengths totaling at most $2h/(m-1)$. Left and right multiplication by the remaining unit spinors are isometries. The whole ordered product changes by at most $L[2h/(m-1)]^q$. Repeated removal and summation give the stated constant. In any refinement of a partition of mesh $\delta$, summing this estimate on its subintervals bounds the total change by $2^q\zeta(q)Lh\delta^{q-1}$. Two partitions admit a common refinement, so all ordered products have the same limit on the complete unit spinor sphere. Splitting at any prescribed internal point and passing to the two limits gives exact composition. Any exact transport differing locally from $A$ by $O(h^q)$ has the same limit by successive replacement. This test requires a defect bound on ordered spinor readings. The prime-power observation of a scalar clock supplies a defect bound on its real displacement.

`ARGUED` A finite set of observation settings can test the ordered transport assumption. For one comparison of a direct interval with its two subintervals put $P=A_{u,w}$ and $Q=A_{v,w}A_{u,v}$. Measure both output directions using the [four calibrated Hopf gate settings](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain) and write $\Delta$ for the largest of the four vector chord differences. Also take an AXIOM-Ω reading $\kappa_\Omega(P,Q)=(1+\langle P,Q\rangle)/2$. If its error interval lies entirely above $1/2$, the chord distance of the two **signed** spinors obeys

$$
d(P,Q)\le \sqrt{3/2}\,\Delta .
$$

The projective angle $\theta=\arccos|\langle P,Q\rangle|$ in body coordinates satisfies $\sin\theta\le\sqrt3\,\Delta/2$. The scalar reading fixes the positive sign of the inner product, so $d(P,Q)=\sin\theta/\cos(\theta/2)\le\sqrt2\sin\theta$. If each vector reading has chord error at most $\epsilon$, use the largest measured difference plus $2\epsilon$ in place of $\Delta$. If this observational upper bound is at most $M(w-u)^q$ across all subinterval comparisons, with $q>1$ and the positive signs certified throughout, the preceding ordered-composition estimate holds with $L=\sqrt{3/2}\,M$. All four vector settings give identical outputs for $P$ and $-P$. The scalar test resolves this ambiguity in signed transport.

`ARGUED` On small arcs the required instrument precision can be compared directly for scores and directions. Fix a known reference $P$ and use measurements to choose between candidate endpoints $P,Q$. Suppose their inner product is nonnegative and their signed chord difference is $d\in(0,\sqrt2]$. An AXIOM-Ω score against the reference alone predicts $1$ and $1-d^2/4$. With arbitrary additive scalar errors, the two intervals of radius $\epsilon$ are disjoint exactly when $\epsilon<d^2/8$.

For the four Hopf vector settings above, allow each measured vector to lie in a three-dimensional Euclidean error ball. At least one setting separates the predicted vectors by $2d\sqrt{1-d^2/4}/\sqrt3$ or more, since $\sin\theta=d\sqrt{1-d^2/4}$. A per-setting error radius below $d\sqrt{1-d^2/4}/\sqrt3$ therefore distinguishes the candidates for every choice of axes. The attaining axes for the four settings make the worst-case threshold exact. Once all corresponding error balls meet, the midpoints of the predicted vector pairs give a record compatible with both candidates. To resolve an endpoint difference $d\asymp h^q$, the admissible error of a score alone scales as $h^{2q}$, while the four vector error radii on a known hemisphere scale as $h^q$.

`ARGUED` Can two splits identify the full signed transport of a spinor clock that depends only on duration? In a common calibrated frame, read a continuous unit quaternion $U(t)$ or a continuous lifted pair $U(t)=(L(t),R(t))$ for the bilateral action $z\mapsto Lz\bar R$ of §38.18. Take $U(0)=1$. Use quaternion chord distance in each factor and the maximum for a pair, denoting this bi-invariant metric by $d$. Suppose at every $0<h\le T$ the distances from $U(h)$ to both $U(h/2)^2$ and $U(2h/3)U(h/3)$ are at most $Hh^q$ with $q>1$. Then there is a unique constant generator $A$, a pure imaginary quaternion in each spinor factor, such that

$$
d(U(t),e^{tA})\le E_t,\qquad E_t=Ht^q/(1-2^{1-q}).
$$

In each factor every nontrivial rotation of the exact clock is about a fixed axis. The two bilateral generators can have different axes and rates. At any durations $s,t\in[0,T]$, the measured values must also satisfy $d(U(s)U(t),U(t)U(s))\le2(E_s+E_t)$, since replacing both readings in each product by their exact values gives equal products. If each arm specifies its own axis, the reading depends on the arm label as well as the duration.

Bi-invariance gives $d(P^n,Q^n)\le n d(P,Q)$. Consecutive terms of $U(t/2^j)^{2^j}$ therefore differ by at most $Ht^q2^{-j(q-1)}$. They converge uniformly on $[0,T]$ to a continuous $V(t)$ with error bound $E_t$, and $V(2u)=V(u)^2$. The two splits give $d(U(3u),U(u)^3)\le H[(3u)^q+(2u)^q]$. Apply this at $u/2^j$ and take the $2^j$th powers. As $j\to\infty$ this yields $V(3u)=V(u)^3$, with all arguments within the horizon. Near the origin take the principal logarithm $X(t)=\log V(t)$ in each factor. Shorten the interval so that $3\|X(t)\|<\pi$. Then $X(nu)=nX(u)$ for $n=2,3$ when $nu$ lies in this interval. As a continuous function of $\log t$, the ratio $X(t)/t$ extends to the line by its period $\log 2$. Its incommensurate period $\log 3$ then forces a constant value $A$. Repeated doubling gives $V(t)=e^{tA}$ on the entire horizon. Any one-parameter subgroup within $O(t^q)$ of $U(t)$ has the same dyadic limit and hence the same generator.

`ARGUED` Comparing only real parts can miss a changing axis throughout this experiment. Choose angular units with $0<T\le1$ and set $U(0)=1$. For positive durations put

$$
U(t)=\cos t+n(t)\sin t,\qquad
n(t)=i\cos\phi(t)+j\sin\phi(t),\qquad
\phi(t)=2\pi\log_2(t/T).
$$

The axis varies with scale while $U$ stays continuous at zero. Since $n(2u)=n(u)$, the equal split holds exactly for the spinors. The product in the $1:2$ split has the same real part $\cos(3u)$ as the direct reading. Both tests thus agree in their real parts and squared real parts at every duration. Yet $U(T)$ and $U(2^{-1/4}T)$ rotate about $i,-j$ respectively, giving chord distance $2\sin T\sin(2^{-1/4}T)>0$ between their two product orders. A continuous record of the entire rotation action can be lifted with its signs along the interval once the lift at the identity has been chosen. This recovery uses the full rotation reading.

#### 3.4.1.1.9.5.11.1 How do shared-endpoint readings recover the endpoint law and its coupling to displacement? {#ou-native-random-clock-moments}

`ARGUED` Allow a run to produce a random spinor. Use gate words from §38.18 to implement left multiplications $z\mapsto qz$, start at the identity, and take independent jumps at Poisson times of rate $\lambda>0$. Each word is a prepared operation and the rate is measured in geometric clock time. The first clock samples its jump uniformly from $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. The second samples uniformly from the other $16$ Hurwitz units $(\pm1\pm i\pm j\pm k)/2$. Both clocks obey exact independent convolution at every split. The [native gate generators and their quotient group](ch03-s04-poisson-preparations-and-clock-readouts.md) give the finite group used by these operations.

Both jump laws have zero coordinate means and zero cubic moments, and both second-moment matrices are $I_4/4$. Every coordinate polynomial of degree at most three therefore has the same expectation. Conditional on the jump count, the total product is linear in the coordinates of each factor separately. Integrating one factor at a time and then averaging over the count gives the same moment equalities at any terminal time. These include the mean of every signed AXIOM-Ω score and every mean Hopf direction. Suppose an instrument makes at most three conditionally independent binary measurements of one random endpoint, with positive-outcome probability $(1+\langle q,e\rangle)/2$ for each chosen unit reference $e$. The conditional probability of a specified outcome history is a polynomial of degree at most three. The references may depend on earlier outcomes because a specified history fixes those choices. Three such readings therefore leave the two clocks indistinguishable.

Four readings of the same endpoint suffice. Put $P(q)=\sum_{\ell=0}^3 q_\ell^4$. Choose one of the four coordinate references uniformly and take four conditionally independent $\pm1$ readings against it. The conditional mean of their product, averaged also over the chosen reference, is $P(q)/4$. On $Q_8$ one has $P=1$, while on the other Hurwitz units $P=1/4$. The first clock stays in $Q_8$. In the three-element quotient each jump of the second clock moves equally often to either other state. The probability of the identity coset satisfies $p'_0=\lambda(1-3p_0)/2$, $p_0(0)=1$. Hence the difference between the mean values of $P$ for the two clocks at time $t$ is

$$
\frac{1-e^{-3\lambda t/2}}2 .
$$

This gap is positive at every $t>0$. If the endpoint is independently redrawn before each binary measurement, the joint law of the four outcomes is again determined by the individual means. Thus four readings of the same random endpoint are minimal for distinguishing these two exactly composable clocks in the stated readout model.

`ARGUED` The same depth of four readings also recovers an arbitrary random endpoint law on the native orbit. Use each of the $24$ signed Hurwitz units as a reference $e$. For every possible endpoint $q$, the score coordinate $x=\langle q,e\rangle$ takes only the values $-1,-1/2,0,1/2,1$, with $x=1$ exactly at $q=e$. On these five values the point indicator is the polynomial

$$
\mathbf{1}_{q=e}=\frac23(x+1)x(x^2-1/4).
$$

For four conditionally independent signed binary readings $Y_1,\ldots,Y_4$ of a shared endpoint, the conditional mean of the product of the first $k$ outcomes is $x^k$. Substitute these products in the expanded polynomial and average over independently prepared records to estimate the point mass $\Pr(q=e)$ without bias. If two clocks differ by at most $\eta$ in each product mean at every reference, each point mass differs by at most $5\eta/3$ and their total variation distance is at most $20\eta$. This propagates errors deterministically. Finite samples also require statistical error bounds on the product means. When only signed binary readings with linear conditional mean $\langle q,e\rangle$ are allowed, the preceding pair of native jump clocks shows that recovering an arbitrary signed endpoint law requires four readings of the same endpoint in the worst case.

`ARGUED` How are the displacement $X$ and the native spinor $Q$ coupled in the same trial? For each signed reference $e$, the target is the measure $\nu_e(A)=\Pr(X\in A,Q=e)$, or the difference of two such measures when comparing routes. Smooth the displacement with a centered Gaussian density $G$ of variance $g>0$ and write $m(\xi)=e^{-g\xi^2/2}$. Given $(X,Q)$, take conditionally independent binary readings with conditional mean $\langle Q,e\rangle$. With the two calibrated prime weights $\beta\in\{a,b\}$ above, measure the complex amplitudes at every real frequency,

$$
H_{\beta,k}(\xi)=P_\beta(\xi)m(\xi)\,\mathbb E\!\left[e^{i\xi X}\prod_{j=1}^kY_j\right],
\qquad 0\le k\le4 .
$$

Order zero uses the empty product. The displacement phase and the binary readings come from one record, with an independent prime probe. Let $(c_1,c_2,c_3,c_4)=(-1/6,-1/6,2/3,2/3)$ be the coefficients of the preceding point indicator. After conditional averaging, the polynomial retains the displacement phase exactly on records with $Q=e$. Hence

$$
\widehat{G*\nu_e}(\xi)=
\frac{\sum_{k=1}^4c_k(2H_{b,k}(\xi)-H_{a,k}(\xi))}
     {2P_b(\xi)-P_a(\xi)} .
$$

Fourier inversion gives each of the $24$ smoothed components. The formula also applies to differences between route readings. For a fixed $e$, suppose the sum of the squared $L^2(d\xi/(2\pi))$ norms of the errors in $H_{\beta,k}$ is at most $E^2$. Then the $L^2(dx)$ error in $G*\nu_e$ is at most $\sqrt{85/18}\,E/0.02629$ by Plancherel, the two-prime response bound and $5\sum_k c_k^2=85/18$.

For example, let $N_t$ count Poisson jumps of rate $\lambda>0$ and let $X_t$ be the sum of independent fair $\pm1$ displacements at those jumps. One clock uses $Q_t=(-1)^{N_t}$. The other uses $Q_t=(-1)^{N'_t}$, where $N'_t$ is a Poisson count of the same rate independent of the entire displacement process. Each clock has stationary independent joint increments across arbitrary splits. Their displacement marginals agree at every duration, as do their spinor marginals. At $\xi=\pi$ and $e=1$, however, $e^{i\pi X_t}=(-1)^{N_t}$. The mixed moment $\mathbb E[e^{i\pi X_t}Y_1]$ is $1$ for the first clock and $e^{-4\lambda t}$ for the second because the mean Poisson parity sign is $e^{-2\lambda t}$. The joint readings therefore distinguish these couplings for every $t>0$.

`ARGUED` Even when both marginal experiments pass exactly at every split, joint readings can have two distinct refinement limits. Denote the preceding shared-count and independent-count joint laws by $A_t,B_t$. For an increment of duration $0<t\le T$, choose $A_t$ with probability $w(t)=[1+\cos(\pi\log_2(t/T))]/2$ and $B_t$ otherwise. Make these choices independently on different legs. This increment family is weakly continuous and tends to the identity increment at zero. Both marginals are independent of $w$. Hence every broken route has the same complete prime-displacement readout and the same readings in every separate spinor setting as the direct path. On a path of total duration $T$, take $2^j$ equal increments. At even levels each increment uses $A$, so the joint terminal law is exactly $A_T$. At odd levels each uses $B$, giving exactly $B_T$. Combining the displacement phase at $\xi=\pi$ with a signed spinor reading on the same record leaves a mixed-moment gap of $1-e^{-4\lambda T}$ between the two subsequences. Gaussian displacement smoothing of variance $g$ multiplies this difference by $e^{-g\pi^2/2}$ and it stays positive. Joint observations thus supply a separate condition when testing equivalence under path refinement.

`ARGUED` Let $H$ be the group of $24$ native spinors and $K_t$ the joint law on $\mathbb R\times H$ at duration $t$, with $K_0=\delta_{(0,1)}$. For independent legs the displacements add and the later spinor multiplies the earlier one on the left. From the component readings above define $d_g(K,J)^2=\sum_{e\in H}\|G*(K_e-J_e)\|_2^2$. Convolution on either side by any probability law contracts this distance. Each left or right group translation shifts the real coordinate and permutes the spinor components, preserving the norm. Probability convolution averages these isometries, and Gaussian smoothing on the real coordinate commutes with each translation.

On $0\le t\le T$, assume centered displacement of variance at most $Dt$ and weak continuity of the joint law at zero. If $d_g(K_h,K_t*K_s)\le Ch^q$ for every $s,t>0$ with $h=s+t\le T$, where $q>1$, then a unique exact joint convolution clock $\bar K$ lies within $O(t^q)$ of $K$ near zero, with

$$
d_g(K_t,\bar K_t)\le \frac{Ct^q}{1-2^{1-q}} .
$$

If $K$ is weakly continuous on the entire interval, it suffices to test the equal split and the short-leg-first $1:2$ split at **every** total duration.

Put $A_j(t)=K_{t/2^j}^{*2^j}$. Contraction on both sides bounds the change between successive levels by $Ct^q2^{-j(q-1)}$. The real coordinate of each convolution power has variance at most $Dt$, and $H$ is finite, so the powers are uniformly tight. Along any weakly convergent subsequence their component densities after Gaussian smoothing converge to the same $L^2$ limit, by Gaussian-weighted dominated convergence of the Fourier transforms. The Gaussian multiplier is everywhere nonzero, identifying a unique limiting joint law $\bar K_t$. Summing the level errors gives the bound. Substitution of the $2^j$ short increments of another exact clock costs $O(t^q2^{-j(q-1)})$, proving uniqueness.

When all splits are tested, merge adjacent legs in their original order. Among $n$ legs of total duration $h$ some adjacent pair has combined duration at most $2h/(n-1)$. Successive mergers down to a single leg cost at most $C_qCh^q$, where $C_q=2^q\sum_{m\ge1}m^{-q}$. A partition of total duration $t$ and maximum step $\delta$ therefore differs from any refinement by at most $C_qCt\delta^{q-1}$. Comparing through common refinements gives the same dyadic limit for all vanishing meshes. Refining the two legs separately gives $\bar K_{s+t}=\bar K_t*\bar K_s$. The approximation bound at zero, tightness and weak continuity of $K_t$ give $\bar K_t\Rightarrow\delta_{(0,1)}$.

For the two-ratio test, the $A_j(t)$ are continuous in $d_g$ and converge uniformly. Tightness and injectivity of Gaussian smoothing make $\bar K_t$ weakly continuous. Halving gives $\bar K_{2u}=\bar K_u^{*2}$. Splitting into $u,2u$ and halving the longer leg costs at most $C[(3u)^q+(2u)^q]$. Replacing $2^j$ factors this way at scale $u/2^j$ costs a vanishing amount, giving $\bar K_{3u}=\bar K_u^{*3}$. Fix a real frequency $\xi$, let $L_Q$ permute the basis indexed by $H$ by left multiplication, and put $M(t)=\mathbb E_{\bar K_t}[e^{i\xi X}L_Q]$. This continuous matrix starts at $M(0)=I$ and satisfies $M(nu)=M(u)^n$ for $n=2,3$ and $nu\le T$. Take the principal matrix logarithm near zero and shorten the interval so that $3\|\log M(u)\|<\pi$. Then $\log M(nu)=n\log M(u)$. In logarithmic time the continuous ratio $\log M(u)/u$ extends by its period $\log 2$ and has the incommensurate period $\log 3$, so it is a constant matrix $A_\xi$. Repeated doubling gives $M(t)=\exp(tA_\xi)$ throughout the interval. Applying this matrix to the basis vector at the identity recovers all component Fourier transforms. Thus $M(s+t)=M(t)M(s)$ identifies the ordered joint convolution at each split.

`ARGUED` If binary Hopf direction measurements are available as well, the required depth on one endpoint drops to two. Fix a signed reference $e$ and retain $x=\langle q,e\rangle$. Choose a body axis $u$ uniformly from $i,j,k$. Analyze $q u\bar q$ along the reference output $e u\bar e$ with a binary reading $Y$ whose conditional mean is the dot product of the two directions. [Three native settings](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain) implement these body axes using input axis $i$, the empty instruction and $30030,462$, with the known left rotation undone. Averaging over the chosen axis gives one third of the trace of the relative rotation,

$$
\mathbb E(Y\mid q)=(4x^2-1)/3.
$$

Thus $V=(1+3Y)/4$ estimates $x^2$ without bias. Use the direction reading $Y$ first. For the second reading flip an independent fair coin. Either repeat the direction reading of the same endpoint with a fresh random axis and set $W=V'$, or take a signed AXIOM-Ω reading of that endpoint and let $W=\pm1$ have conditional mean $x$. The measurements are independent given the endpoint and the settings. Hence

$$
\mathbb E(YW\mid q)=\frac{(4x^2-1)(x^2+x)}6=\mathbf{1}_{q=e}.
$$

Each reference requires the mean of just one product taking values in $[-1,1]$. The two jump clocks above give identical outcome probabilities for any single signed score or binary direction measurement, since these depend on the spinor coordinates through polynomials of degree at most one or two respectively. Thus two readings of a shared endpoint are necessary and sufficient for recovering arbitrary native endpoint laws in this enlarged readout model.

#### 3.4.1.1.9.5.11.2 Which native or rational inputs identify a random bilateral gate? {#ou-bilateral-gate-shared-inputs}

`ARGUED` To test the bilateral action of §38.18, draw a gate $g:z\mapsto Lz\bar R$ and reuse it on two known inputs. Write $H$ for the $24$ Hurwitz units. The group $\mathcal G=(H\times H)/\{\pm(1,1)\}$ has $288$ distinct actions. Read signed endpoints. Simultaneously reversing $L,R$ gives the same action. In each record use an input pair $(1,a)$ with $a=i,j,k$ and redraw the gate between records. Write $C_a:z\mapsto az\bar a$. An action fixing $1$ must be a conjugation. Fixing $a$ as well forces the conjugating factor into $\{\pm1,\pm a\}$. Thus a specified output pair in the orbit has precisely two possible gates. If $p(g)$ is a gate mass, the probability of observing the output pair predicted by $g$ is $S_a(g)=p(g)+p(gC_a)$.

The three conjugations $C_i,C_j,C_k$ are involutions with $C_jC_i=C_k$. From the output distributions for the three input pairs, each gate mass is

$$
p(g)=\big[S_j(g)+S_k(g)-S_i(gC_j)\big]/2 .
$$

An error of at most $\eta$ per paired event gives mass error at most $3\eta/2$. The inversion uses the same random gate acting on both inputs. Under conditionally independent instrumentation the preceding point indicators for the two signed outputs can be multiplied to estimate their joint event probability.

Single-input measurements can miss two different transports even when every native input is tested in turn. At Poisson times of rate $\lambda>0$, independently draw uniform $u\in H$. One clock always multiplies by $u$ on the left and the other always multiplies on the right. Both compose exactly at arbitrary time splits. For every $z\in H$ the output in either clock is uniform on $H$ after a jump, and remains at $z$ if there are no jumps. If the same gate at time $t$ supplies both $y_1=g(1)$ and $y_i=g(i)$, the left clock always gives $\bar y_1y_i=i$. Conditional on at least one jump, the right clock meets this test with probability $4/24$. The difference in the two event probabilities is exactly $5(1-e^{-\lambda t})/6$. Hence two inputs sharing a gate suffice to identify an arbitrary bilateral action law with native inputs and signed outputs, and one input can fail in the worst case.

`ARGUED` Three fixed input settings are also minimal when each record reuses just two native inputs. Take any $x,y\in H$. Put $w=\bar x y$ and write $L_u(z)=uz$. First apply $L_{\bar x}$ to send $(x,y)$ to $(1,w)$. For nonreal $w$, conjugation $C_w(z)=wz\bar w$ fixes $(1,w)$. Apply $L_x$ to return to the original coordinates. The resulting action $L_x C_w L_{\bar x}$ sends $z$ to $xw\bar x\,z\bar w$ and is a nonidentity action fixing $(x,y)$. If $w=\pm1$, every conjugation fixes $(1,w)$, so use $C_i$ in place of $C_w$. Each setting therefore groups the gates into fibers of size at least two and has at most $144$ possible outputs. Two fixed settings yield at most $2(144-1)=286$ independent probabilities, whereas an arbitrary law on $288$ gates has $287$ degrees of freedom. The observations are linear in the gate law, so there is a nonzero kernel vector of total mass zero. A small perturbation of the uniform law along it produces two positive gate laws with identical observations.

For the three coordinate settings above the pointwise stability constant $3/2$ is attainable. On any right-multiplication orbit $gK$ of the four-element subgroup $K=\{1,C_i,C_j,C_k\}$, assign a mass difference $3\eta/2$ to $g$ and $-\eta/2$ to each of the other three gates. Give all remaining gates zero difference. The total difference vanishes and is attainable starting from the uniform law for sufficiently small $\eta>0$. Each event of the three settings collects a pair in a single orbit. Thus every event probability changes by at most $\eta$, while the mass at $g$ changes by exactly $3\eta/2$.

A rational preparation outside the native orbit allows one input to label every bilateral action. Measure preparation cost by the height $\max_\ell|m_\ell|$ of a primitive integer representative $m$, and take the signed unit spinor $z=(i+2j+2k)/3$. `CERT` Its orbit has $288$ distinct outputs with minimum pairwise chord distance $1/3$. A full signed endpoint with chord error strictly below $1/6$ therefore identifies the gate in an individual record by nearest-point decoding. Gate frequencies over repeated records then estimate the random gate law. This experiment calls for an off-orbit preparation and full endpoint readings.

`CERT` Height $2$ is minimal for this single-input design. Among the $80$ primitive vectors of height $1$, there are $48$ with orbit size $24$ and the remaining $32$ have orbit size $96$. Among primitive vectors of height exactly $2$, orbit sizes $96,144,288$ occur $224,144,96$ times, respectively. All $96$ preparations that distinguish the full group have the same minimum chord distance $1/3$. To reproduce the count with integers, form the $288$ distinct integer matrices $M_g$ whose columns are $2$ times the images of $1,i,j,k$ under each action $g$. Deduplicating $M_gm$ gives the orbit size for each $m$. Transitivity of the isometric action makes the minimum squared pairwise chord equal to $\min_{M_gm\ne2m}\|M_gm-2m\|^2/(4\|m\|^2)$.

`ARGUED` For the same height-$2$ preparation $z=(i+2j+2k)/3$, suppose only signed binary score measurements are available. Recovering all $288$ gate masses then requires a minimum shared-endpoint depth of $10$. At step $j$, the reference $e_j$ may be chosen from past outcomes. Given the endpoint, the past outcomes and the current reference, the next reading obeys $\Pr(Y_j=s\mid q,Y_1,\ldots,Y_{j-1},e_j)=(1+s\langle q,e_j\rangle)/2$ for $s=\pm1$. For example, use a reference perpendicular to $q$ for both initial readings and choose a particular third reference exactly when their signs agree. Among records with that third reference, the probability of two positive signs is $1/2$, while the product of their conditional marginal probabilities is $1/4$. The probability of a given history is the product of its successive probabilities with the reference chosen at each step. The probability of any specified history of length $d$ is a coordinate polynomial of degree at most $d$. Conversely, successive coordinate references and products of outcomes on the same endpoint give every monomial of degree at most $d$ in expectation. The evaluation matrix of these polynomials on the orbit therefore determines which gate masses can be recovered.

`CERT` Multiply every output coordinate by $6$ to obtain an integer vector $(x,y,z',w)$ of length $6$. Choose one representative from each of the $144$ antipodal pairs. For a fixed parity and maximum degree $d$, enumerate monomials of that parity through degree $d$. It suffices to retain powers of $w$ below $2$ because $w^2=36-x^2-y^2-(z')^2$. At $d=8,9,10$ the resulting integer evaluation matrices on the representatives have rational ranks $135,144,144$, respectively. Antipodal reflection splits coordinate functions into even and odd parts. Nine readings resolve the entire odd part, but $144-135=9$ even directions remain invisible. The visible subspace contains the constants, so a small perturbation of the uniform law along any invisible direction gives two indistinguishable positive gate laws. Ten readings span both parts, each of dimension $144$. This depth assumes a shared endpoint within a record and the stated binary measurements of linear scores.

`ARGUED` If each binary measurement may use a signed score or a calibrated Hopf direction, the same single-input experiment has minimum shared-endpoint depth $5$. For $u,v\in\{i,j,k\}$ the directional mean is $v\cdot(q u\bar q)$. The nine means are the nine rotation-matrix entries. Together with the constant $\|q\|^2=1$ they span the homogeneous quadratics in the four real spinor coordinates. The diagonal entries and the squared norm separate the four coordinate squares. Sums and differences of paired off-diagonal entries separate the six cross terms. Factor an even-degree monomial into quadratics, using an additional signed linear reading for an odd-degree monomial. Taking conditionally independent products on the same endpoint and combining their means linearly gives every monomial through degree $10$ with at most $5$ readings. Conversely, any specified outcome history of four measurements has probability of degree at most eight, where the rank calculation above already gives invisible gate-mass directions. The depth comparison uses the same rational preparation, the same signed endpoint orbit and the same unknown gate law.

`ARGUED` If only one reference is retained for a particular gate mass, the amplification of measurement error can be computed explicitly. Fix any one output $e$ of this height-$2$ preparation and retain only the raw moments of $x=\langle q,e\rangle$. `CERT` Across the $288$ outputs, $x$ attains every level $k/18$, $-18\le k\le18$, and the output at $x=1$ is unique. The mass of this gate is therefore $\mathbb E P(x)$, where

$$
P(x)=\frac{1}{36!}\prod_{k=-18}^{17}(18x-k)=\sum_{j=1}^{36}c_jx^j .
$$

The indicator vanishes at the other $36$ levels, so this mass alone requires moments through degree $36$ if only this reference is used. In detail, the lower-degree polynomial space omits the point indicator. A small perturbation in its orthogonal complement can preserve all lower moments while changing the target mass.

If every nonconstant raw moment has error at most $\epsilon$, the mass error is at most $K\epsilon$. `CERT` The absolute coefficient sum is $K=1273764408881859402001/1861926758393856$, between $684110$ and $684111$. It is locally optimal for this raw-moment error model. The Vandermonde matrix on the $37$ levels is invertible. Starting from positive mass on every level, leave the zeroth moment fixed and change each remaining moment by $\epsilon\,\mathrm{sign}(c_j)$. For sufficiently small $\epsilon$ the recovered level masses stay positive. The target mass then changes by exactly $K\epsilon$. In this experiment the retained projection and its measurement precision determine the size of the error amplification.

`ARGUED` The single-reference experiment can also be analyzed directly from the binary count. Make $n=36$ conditionally independent readings of the same endpoint and let $J$ count the positive outcomes. Given the endpoint, $J$ is binomial with success probability $p=(1+x)/2$. The allowed values are exactly $p=r/36$, $0\le r\le36$. The target is the mass of the top level $p=1$. Expand $L(p)=\prod_{r=0}^{35}(36p-r)/36!=\sum_{k=0}^{36}a_k p^k$ and set

$$
B_j=\sum_{k=0}^j a_k\,\binom{j}{k}/\binom{36}{k},\qquad 0\le j\le36.
$$

The binomial factorial-moment identity gives $\mathbb E(B_J\mid p)=L(p)=\mathbf{1}_{p=1}$. This is the unique unbiased count statistic at the fixed depth. The conditional expectation of any count statistic is a Bernstein polynomial of degree at most $36$, and its values at the $37$ distinct choices of $p$ determine all coefficients. Averaging any unbiased order-sensitive statistic conditional on $J$ again gives $B_J$ and can only decrease variance.

`CERT` Exact rational evaluation puts the smallest coefficient $B_{19}$ between $-5288,-5287$ and the largest $B_{20}$ between $5278,5279$. At the allowed middle level $p=1/2$ the target mass is zero, yet the standard deviation of $B_J$ lies between $4333,4334$. Under the requirement of unbiasedness for every endpoint law, this is the minimum standard deviation at the middle level with exactly $36$ readings per record at the fixed reference. The raw-moment error bound and the binary sampling noise quantify two separately reproducible precision costs.

`ARGUED` An instrument allowing controlled bias can use a bounded binary decision directly. Retain the fixed reference above and make $n\ge1$ readings of a shared endpoint per record. The target gate always gives a positive outcome, and the largest positive-outcome probability for any other gate is $35/36$. Set $r=(35/36)^n$. Return $1/(1+r)$ if every outcome is positive and zero otherwise. At the target gate the conditional mean falls short of $1$ by $r/(1+r)$. At every other gate it is at most $r/(1+r)$. Thus the worst absolute bias for estimating the target mass under an arbitrary gate law is $r/(1+r)$.

This is the smallest worst-case bias among all single-record estimators taking values in $[0,1]$. Write $b$ for the mean return on the all-positive record. A clock concentrated on the target has bias magnitude $1-b$. A clock concentrated on the nearest nontarget level generates the same record with probability $r$. Nonnegativity then gives bias at least $rb$. Minimizing the larger lower bound gives the choice above. Requiring bias at most $0<\epsilon<1/2$ takes depth

$$
n\ge\left\lceil\frac{\log((1-\epsilon)/\epsilon)}{\log(36/35)}\right\rceil .
$$

Averaging over $N$ independent records has standard deviation at most $1/[2(1+r)\sqrt N]$. The depth of one record controls a calculable bias, while the number of independent records controls the sampling fluctuation.

`ARGUED` Can an instrument identify the target gate when it has only an upper bound on independent sign errors? Let the unknown flip probability at a fixed calibration be $\eta\in[0,\eta_0]$, with $0\le\eta_0<1/2$. Given the endpoint, assume that the flips are independent of each other and of the ideal readings. An ideal positive-outcome probability $p$ becomes $\eta+(1-2\eta)p$. The target has success probability at least $a=1-\eta_0$, and every other gate has success probability at most $b=35/36$. If $\eta_0\ge1/36$, a pure target with flip probability $1/36$ gives exactly the same Bernoulli records as a nearest nontarget with zero flips. Without additional calibration data the worst absolute bias for estimating the target mass is at least $1/2$ at any depth, attained by the constant estimate $1/2$.

If $\eta_0<1/36$, then $a>b$. Make $n$ readings of a shared endpoint. Write $A_j,B_j$ for the count probabilities at $j$ under the binomial laws with parameters $a,b$, and $A_{>j},B_{>j}$ for their upper tails. Choose a critical integer $j$ such that the following value belongs to $[0,1]$,

$$
v=\frac{1-A_{>j}-B_{>j}}{A_j+B_j}.
$$

Return one above $j$, return $v$ at $j$, and return zero below it. The worst absolute bias is exactly $B_{>j}+vB_j$. This is optimal among all $[0,1]$-valued single-record estimators. The likelihood ratio $A_k/B_k$ increases with the count $k$, using the limiting rule at $a=1$. For a fixed nontarget false-positive budget, assigning return weight first to counts with the largest ratio maximizes the target's expected return. The displayed choice balances the target miss and nontarget false-positive rates. Stochastic monotonicity in the binomial parameter controls all remaining calibrations and gates. Thresholding the observed frequency halfway between $a,b$ and applying the law of large numbers shows that the optimal bias tends to zero as $n$ increases. `CERT` At $\eta_0=1/72$ and $n=144$, the critical count is $141$ and the optimal bias lies between $0.2804$ and $0.2805$.

`ARGUED` A known target endpoint measured under the same calibration makes sign attenuation observable. On each record take $n$ independent readings each of the unknown endpoint and the known one, assuming the two groups share some $\eta\le\eta_0<1/2$. Subtract the unknown positive-outcome frequency from the known one. Its mean is zero for a target, and at every other endpoint it is at least

$$
\gamma=(1-2\eta_0)/36.
$$

Classify the endpoint as the target when the difference is strictly below $\gamma/2$. Applying Hoeffding's bound to the $2n$ independent Bernoulli variables, each with range length $1/n$ in the frequency difference, bounds each endpoint's misclassification probability by $e^{-n\gamma^2/4}$. This holds uniformly in $\eta$. The calibration may change between records if each paired measurement shares a calibration within the stated bound. The mean decision estimates the target mass of any endpoint law with the same bias bound.

The quadratic depth cost is necessary near random flipping. Fix $\eta=\eta_0$ and compare a pure target with a nearest nontarget. The unknown readings have success probabilities $c=1-\eta_0$ and $c-\gamma$, respectively. The known-endpoint records have the same law in both experiments. Let $D=\sqrt{c(c-\gamma)}+\sqrt{(1-c)(1-c+\gamma)}$. For $n$ independent unknown readings the square-root overlap between the two record laws is $D^n$. Cauchy–Schwarz applied to the sum and difference of their square roots bounds total variation by $\sqrt{1-D^{2n}}$. The worst absolute bias of any $[0,1]$-valued estimate at these two endpoints is therefore at least $D^{2n}/4$. As $\eta_0\uparrow1/2$, Taylor expansion of the square roots gives $-2\log D\sim\gamma^2$. For $0<\epsilon<1/4$, the necessary depth is at least $\log(1/(4\epsilon))/(-2\log D)$, giving the same order $\gamma^{-2}$ as the upper bound.

## 3.4.1.1.9.6 Signed zero readings under frame rotation {#readout-calibration-ou-right-spectral-orientations}

`MODEL` A controlled change in the orientation distribution recovers signed arithmetic information that a uniform right-corner scan erases. Use the reference connection and its real loop integral $J$ for the ordered right-angle comparison, retaining a rotation label $U=J/L$. Under uniform orientations $U$ is uniform on $[-1,1]$. Draw the complete RH Poisson ordinate independently of the frame and put $z=\lambda L>0$. With a tunable calibration $\lambda$ record the complex mean of $e^{izU\Gamma}$. In a second scan reweight the frame by $1+\eta U$ for fixed $0<|\eta|\leq1$, which is nonnegative and has uniform-frame mean one. Denote the uniform and tilted means by $G_0(z)$ and $G_\eta(z)$. Writing $F(t)=\mathbb E e^{it\Gamma}$ gives

$$
G_0(z)=\frac1z\int_0^z\Re F(t)\,dt,\qquad \Im G_\eta(z)=\frac{\eta}{z^2}\int_0^z t\,\Im F(t)\,dt.
$$

Uniform frames therefore identify $\Re F$ by differentiating $zG_0(z)$. They cannot distinguish the spectral law from its sign reflection. The tilt gives $\Im F(z)=(z^2\Im G_\eta(z))'/(\eta z)$. This recovers the complete characteristic function whenever the scans cover every positive $z$. Continuity suffices for these integral inversions.

Near zero, [the full-spectrum cusp for the Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $1-G_0(z)=(A/4)z[\log(1/z)+B+1/2]+O(z^2\log^2(1/z))$. The paired-ordinate derivative $\mu$ gives $\Im G_\eta(z)=\eta\mu z/3+o(z)$. These conclusions compare the same geometric angle and the same signed spectral law. The observation requires calibrated frame labels and a real lift of the geometric phase. A source of sign information is the controlled orientation bias.
