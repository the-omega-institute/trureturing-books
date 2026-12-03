# C.9 Zero-Spectrum Readouts and Prime Smoothing

[Frame transport on a rational right triangle](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias) gives two paths to compare. Turning their transport difference into a time lag makes it accessible to paired zeros. On the prime side, the width of the observation window determines which features of the reading can be recovered. For local prime-power recovery and calibration of the scan speed, see [Clock Calibration from Prime-Power Jumps](ch03-s04-s09-s01-prime-jump-calibration.md).

## C.9.1 Can paired zeros detect transport on the rational triangle? {#readout-ou-native-right-frame-rh-clock}

`MODEL` Compare flat transport with round Levi-Civita transport on the same rational triangle. Suppose an instrument converts the principal angle $\Phi\geq0$ of the full relative frame to a lag $g\Phi$ with fixed gain $g>0$. Paired Riemann zeros can then probe the magnitude. Flat transport gives $\Phi=0$. In the round case $\lambda=1/2$, the [spherical excess in the great two-sphere](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport) gives $\tan(\Phi/2)=\tan^2(a/2)=1/n^2$, hence

$$
\Phi=2\arctan(n^{-2}),\qquad E=3-\operatorname{tr}H=\frac4{n^4+1}.
$$

Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Use independent readings from the centered Poisson spectrum of this chapter, with single-trial click probability $u=(1-F_\eta(g\Phi))/2$. The flat case never clicks. The round case has positive click probability at every fixed $n$. For an allowed miss probability $0<\alpha<1$, the full-spectrum cusp $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$ gives the independent readout count

$$
M_{\rm full}\sim\frac{\log(1/\alpha)}{2g c_\eta}\frac{n^2}{\log n}.
$$

Alternatively renormalize over a fixed bandwidth having positive mass, and let its second moment be $V_B>0$. Then $u\sim V_Bg^2/n^4$ and the required count is asymptotic to $n^4\log(1/\alpha)/(V_Bg^2)$. These estimates use the no-click probability $(1-u)^M$.

The same route comparison measures zero spacing. `MODEL / ARGUED` In fixed native tetrahedral coordinates $i,j,k$, take $a=2\arctan(1/(2\gamma))$ for each positive ordinate $\gamma$ and compare $1\to e^{ai}\to e^{ai}e^{aj}$ with the direct short arc to the same endpoint. For each pair of ordinates, use one initial mounting for both experiments and register each of three directed orthogonal pointers under the native tetrahedral rotations. Divide the three angular discrepancies at each height by its full transport angle. Call the largest report, minimized over the shared mounting, $M$. Use the frozen classical Riemann hypothesis [@thm-ou-ch03-imported-rh] in the estimate $S(t)=O(\log t/\log\log t)$ of Carneiro, Chandee and Milinovich, where $\pi S(t)$ is the argument of ζ on the critical line. Inserting that estimate into the Riemann–von Mangoldt counting formula bounds the largest gap between consecutive ordinates in $[T,2T]$ by $O(1/\log\log T)$. [Argument bound](https://doi.org/10.1007/s00208-012-0876-z) On a short window the drift of the two horizontal axes along the direct route recovers twice the gap with normalized error $O(T^{-1})$. The interior ordinates cancel on summation, so the mean of $M$ over consecutive zeros counted with multiplicity is asymptotic to $4\pi/\log T$. For positive zeros 6709 and 6710, interval arithmetic gives $0.0753969964<M<0.0753971993$, while twice the ordinate gap is approximately $0.07539699545$. [Spherical cap bound, midpoint mounting and local two-point statistics](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7365217101)

A different instrument first stores the frame comparison as a classical bit. Choose uniformly among three orthonormal tangent vectors $v$ and click with probability $(1-v\cdot Hv)/2$. Averaging gives exactly $E/6$. Send this bit through the [fixed-gain arithmetic channel](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-binary-transport), with conditional transmission probability $r(g)=(1-F_\eta(g))/2$. With fresh independent trials, the final round-versus-flat click probability is $2r(g)/[3(n^4+1)]$. Keeping the miss probability fixed then takes asymptotically $3n^4\log(1/\alpha)/(2r(g))$ trials. Access to the transport angle and access to an already measured bit are distinct physical assumptions.

Using arithmetic readings to recover the clock difference for the gate sequence $91\to5005$ uses the two fixed unit projection axes of that model and requires calibrated phase coverage. Let $E_D(r)$ be the [minimax clock error for two scalar readings on the full phase circle](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-hopf-clock-equivalence), each with error at most $r$. Suppose every phase is within $\delta\in[0,\pi]$ of a calibrated source phase. Each actual reading differs from its ideal reading by at most $\epsilon$ per coordinate, and the actual clock value differs from the calibrated clock $G$ by at most $\beta$, with $\epsilon,\beta\ge0$. Put $j_\delta=2\sin(\delta/2)$ and $KL=\max|G'|$. If the actual deterministic noise bound per coordinate is $\eta\ge\epsilon+j_\delta$, the minimax error $Q$ in the same absolute clock loss satisfies

$$
\max\{0,E_D(\eta-\epsilon-j_\delta)-\beta-KL\delta\}
\ \le Q\le E_D(\eta+\epsilon)+\beta.
$$

For the upper bound, take the midpoint of the ideal clock range after enlarging the error budget. For the lower bound, move both ends of an ideal common-report pair to available phases. Allowing for the phase moves and the readout deviations leaves the actual pair able to share a report. A zero at positive height $\gamma$ lies at $1/2+i\gamma$, giving raw Cayley phase $2\arctan(1/(2\gamma))$. In a height window $[A,A+W]$ with $A>0$, these phases lie in an arc of length $\ell\le W/(A^2+1/4)$ with $\ell<\pi$. A common phase offset still leaves a coverage radius of at least $\pi-\ell/2>\pi/2$. Using this phase for full-circle clock recovery therefore requires further coverage and calibration. [Phase coverage and clock error for zero-window readings](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7281519807)

How can this shrinking frame angle select a particular prime in the explicit formula? Use the [four-center prime-frequency filter](ch03-s04-s04-prime-frequency-clock-filters.md) with its frequency $\omega$, half-width $h=\omega/2$ and labeled acceptance rule. `MODEL` Use the sum of a known carrier and the frame signal as the accepted phase readout, $t=\omega+g_n\Phi$. For each triangle choose

$$
g_n=\frac{\omega}{2\arctan(n^{-2})}\sim\frac{\omega n^2}{2}.
$$

Flat transport places the reading at $t=\omega$, whose Fourier window contains no prime power. Round transport places it at $t=2\omega$, whose window contains only $\log2$ among the prime-power frequencies. The acceptance rule is common to both preparations, so the full-spectrum normalization and smooth-background bounds apply to both. Conversely, for the upper window edge to pass $\log2$ and give prime two nonzero weight, one must have $g_n\Phi>\log2-h-\omega>0$. Putting this fixed prime term into the window thus requires gain of at least order $n^2$.

On accepted records use the real statistic $T=(\cos(t\Gamma)-\sqrt3\sin(t\Gamma))/2$, bounded in magnitude by one. The existing certificate gives $|\mathbb E T|<1.09\cdot10^{-8}$ in the flat case and $\mathbb E T\geq(0.01069+\sqrt3\cdot0.01853)/2$ in the round case. The gap exceeds $0.02139$. Thresholding at the midpoint of the conservative bounds, Hoeffding's inequality gives $\lceil8\log(1/\alpha)/0.02139^2\rceil$ independent accepted readings as sufficient to make the error under either candidate at most $\alpha$. The raw preparation count needed to collect these accepted samples is random, with expectation equal to the accepted count divided by the acceptance probability of about $3.853\cdot10^{-11}$. The sample bound is independent of arc length, with the cost appearing in the required gain and the acceptance rate. In a separate fixed-arclength preparation, two zero-ordinate mean squares agree while the third differs by more than $0.01134$. The normalized prime window centered at $\log2$ already differs by more than $0.0120$. See the [fixed-arclength calculation](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-fixed-arc-prime-background).

If the routes end at the same point and their clocks have been calibrated to agree, can a fixed-gain prime probe still distinguish their transports? Take the spherical right-corner cell of *Quantum Geometry* §29.5 with step $\epsilon=2\arctan(1/(2h))$ and $h\ge1/2$. Use horizontal Hopf lifts of $AC$ and $ABC$ from the same initial spinor. `MODEL` Assume repeatable endpoint preparations, registration of the Hopf directions in a common oriented frame, and a lag $s(x)$ commanded by a signed inner product $x$. The spectral trials are independent of the cell scale $h$ and retain the signed zero labels. [Spherical right-corner cell](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/en/ch34-s04-infinitesimal-trihedron.md?plain=1#L23)

`ARGUED` Write $H_v(q)=qv\bar q$. Native addresses $30030,1$ act by conjugation by $u=(1+i+j+k)/2$ and $\bar u=-u^2$, respectively. Since $u$ cycles $i\mapsto j\mapsto k\mapsto i$, undoing the known output rotation makes the same $H_i$ instrument report $H_k,H_j$ at these settings, respectively. Let $q_D,q_B$ be the direct and bent endpoints. For $q_B=q_De^{i\theta}$ the contrasts $(H_j(q_D)\cdot H_j(q_B),H_k(q_D)\cdot H_j(q_B))$ are $(\cos 2\theta,\sin 2\theta)$. Indeed $e^{i\theta}je^{-i\theta}=j\cos 2\theta+k\sin 2\theta$, and the two reference directions are orthogonal. The direct reference is $(1,0)$. [64-gate catalogue](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L263) · [Calibrated Hopf directions](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain)

To fix the sign of $\theta$, use the oriented basis $(k,i,j)$ for the cell and put $p=\cos(\epsilon/2)$, $r=\sin(\epsilon/2)$, $z=p-rj$, $w=p+rk$. The map $H_i$ takes $z,1,w$ to $A,B,C$, respectively, and the two short arcs between these spinors are horizontal, so take $q_B=w$. The short arc from $X$ to $Y$ lifts by left multiplication by the rotor $(1-YX)/\sqrt{2(1+X\cdot Y)}$. Its rotation axis is perpendicular to the moving base direction, so the lift velocity has zero body-frame $i$ component. Substituting $q_D=(1-CA)z/\sqrt{2(1+A\cdot C)}$ and using $\bar w(1-CA)z=2(p^2-ir^2)$ gives

$$
\bar q_Dq_B=\frac{p^2+ir^2}{\sqrt{p^4+r^4}},\qquad
\theta=\arctan\frac{1}{4h^2}.
$$

Changing the common initial phase multiplies both endpoints on the right by the same $i$-axis phase and preserves the contrasts. Their distance from the direct reference is $2\sin\theta=2/\sqrt{16h^4+1}$.

Keep $\log 2$ inside a fixed window. Put $L=\log 2$, $g=\log(3/2)/16$, $d=6g$, $Y=16\pi/L$, $A_2=L/\sqrt2$, and set $s(x)=L+d/2+gx$. The triangular density $T_a(v)=(1-|v|/a)_+/a$ has angular-frequency transform $w_a(v)=(\sin(av/2)/(av/2))^2$, with value $1$ at zero. Use the full centered Poisson law that assigns each signed zero occurrence $\gamma$ probability $1/[S(\gamma^2+1/4)]$, with $S=\sum_\gamma(\gamma^2+1/4)^{-1}$. Put $M=1/4+2Y^2+8/d^2$. For $|\gamma|\le Q$, weight the phase cosine by $(\gamma^2+1/4)w_d(\gamma-Y)w_g(\gamma-Y)/M$ and score zero outside the cutoff. The weight lies in $[0,1]$ since $\gamma^2\le2Y^2+2(\gamma-Y)^2$ and $v^2w_d(v)\le4/d^2$. The expected score is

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

The bound decreases for $Q\ge4096$. At $4096$ use $Y<73$, $g>0.025$, $A_2>0.48$, and $\log4096<8.4$. The same summable majorant justifies termwise differentiation. The background and truncation errors together cost less than half the prime slope. Multiplying by $g/(MS)$ proves the secant bounds. [Zero-count estimate, Corollary 1.2](https://arxiv.org/abs/2107.06506) At controlled reset input $q=i$, identity and the native conjugation cycle have scalar inputs $+1,-1$, so their mean gap is $\Delta_Q=R_Q(1)-R_Q(-1)\ge2c$. The [finite-preparation loss, sharp variance constants, and error budget](appendix-a-native-gate-calibration-and-clocks.md#ou-native-cycle-rh-loss) give the complete derivation and conservative rational bound $1/100000<c$.

Apply $R_Q$ to each contrast. The expected score vectors of the two routes at any geometric height $h\le H$ are at least $2c/\sqrt{16H^4+1}$ apart. For $h$ equal to an actual zero height, classical RH supplies the Cayley angle used for the step. The same arithmetic cutoff and lag gain work across the height band. A physical instrument still needs a calibrated conversion from the signed inner products to lag and enough readout precision to resolve this gap.

With the same calibrated axes, the zero $\pi$ S arc and the outer semicircle have equal travel time at the prescribed constant speed. At $R=1$ the horizontal spinor endpoints differ by right multiplication by $-i$, so their contrast is $(-1,0)$ and the two expected score vectors differ by at least $2c$. The sine coordinate alone has the same value for both candidates. Classical RH makes $R=|(\rho-1)/\rho|$ equal to one when the chart is calibrated by the Cayley modulus of an actual nontrivial zero. To estimate signed arclength on the S arc, combine the tangent with signed position encoded as the lag input of $R_Q$. The leading sensitivity of a weak ruler channel then comes from the score secants at the reflected positions it actually samples. [Equal-clock S arc and horizontal phase](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L105) · [Weak ruler readings and the prime-window tail](appendix-c.md#ou-prime-sarc-weak-ruler)

**Two orientations of a right fold.** `MODEL` Fix ordered unit endpoint directions $A,C$ with $w=A\cdot C\in(0,1)$ in the equal-log-clock spherical model. The direct short arc and both equal-leg right folds reach the same endpoint at the same log time. In fact $A\cdot B=B\cdot C=\sqrt w$ for a short equal-leg right fold, since the tangent inner product at $B$ vanishes. The only two possibilities are

$$
B_\pm=\frac{\sqrt w(A+C)\pm A\times C}{1+w}.
$$

Their projection onto $\operatorname{span}(A,C)$ fixes both inner products, and the unit-norm condition determines the two opposite normal components. The right triangle identity $\cos c=\cos^2 a=w$ for the direct angle $c$ and leg angle $a$ gives equality for the clock $T(a)=-K\log\cos a$, $K>0$.

**Chord error over a common duration (manual derivation).** Take acute legs of lengths $a,b$. Parameterize the direct arc $D(x)$ by arclength $x$, with total length $c$. Normalize the projection of the bend $B$ onto $\operatorname{span}(A,C)$ to get its perpendicular foot $H$ inside the direct arc. When the broken route reaches $B$, the chord between the two positions is at least $\|B-H\|$. Keep the direct arc at constant speed and use a constant speed on each leg so that the broken route reaches $B$ when the direct route reaches $H$. Measured from each shared endpoint toward the bend, the position dot product is a convex combination of cosines of the arclength difference and sum. It decreases with progress along the pair of subarcs, so the chord at the bend is the maximum over the whole trip. A single constant speed on the broken route instead pairs the bend with $D(ca/(a+b))$.

Classical RH [@thm-ou-ch03-imported-rh] puts every actual nontrivial zero of positive ordinate at $1/2+i\gamma$. Prescribe the two legs separately by $a=2\arctan(3/(2\gamma))$ and $b=2\arctan(1/(2\gamma))$ from the same height $\gamma>3/2$. For the worked calculation take the synthetic height $\gamma=2$. With total duration $1$, the bend time moves from $0.724272$ at constant speed to $0.945202$, and the maximum chord falls from $0.552717$ to $0.480270$. All four values are rounded to six decimal places. [Chord-error derivation and computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300590235)

For unequal legs at known total clock time, the cosine contrast recovers the unordered split. Near an equal split the inverse error scales as the square root of the reporting error. [Unequal legs and inverse error](appendix-c.md#ou-unequal-fold-clock-minimax)

`ARGUED` Label the bends by the signed phase in the registered frame. The two folded spinor endpoints, relative to the direct lift from a common start, have phases $\pm\theta$, where the oriented spherical excess formula gives

$$
\tan\theta=\frac{1-w}{1+2\sqrt w+w}=\frac{1-\sqrt w}{1+\sqrt w}.
$$

Thus the native contrast plane already constructed above contains $(1,0)$ and $(\cos2\theta,\pm\sin2\theta)$. The registered sine alone separates all three. Its minimum gap is $B_0=\sin2\theta=(1-w)/(1+w)$, giving the strict deterministic scalar error threshold $B_0/2$. Indeed, of the three points the two adjacent sine readings are $B_0$ apart and their midpoint makes equality at the threshold ambiguous.

Among unit linear combinations of the two contrasts this threshold is optimal. By reflection and output sign reversal, take projection coefficients $(\cos\phi,\sin\phi)$ for $0\le\phi\le\pi/2$. Subtract the common term $\cos2\theta\cos\phi$ from its three scores. They become $u,v,-v$ with $u=(1-\cos2\theta)\cos\phi$ and $v=B_0\sin\phi$. For $v\ge u$ the least gap is $v-u\le B_0$. For $v\le u$ the least gap is $\min(u-v,2v)\le2(1-\cos2\theta)/3<B_0$. The sine achieves $B_0$. Transporting these scalar scores into the fixed Fejér readout above preserves each adjacent gap by at least the factor $c$ for $Q\ge4096$. Hence the certified score error radius is strictly below $c B_0/2$. Expressed in terms of the common clock time $T$, the raw scalar radius is $\tfrac12\tanh(T/(2K))$. This conclusion uses the registered reference vectors and calibrated lag control of the preceding experiment.

**A pair of fixed arithmetic lags.** Use the same common-start horizontal endpoints, and suppose a direct spinor reference $q_D$ can be prepared. The projective comparison of *Omega Math* Chapter 4 is the squared normalized inner product. The native word with addresses $1,1001,1$ in chronological order acts by $q\mapsto-q u$ for $u=(1+i+j+k)/2$, since its left product is $\bar u^3=-1$ and its right product is $\bar u u\bar u=\bar u$. Thus a reference ray in the native orbit of $q_D$ is $q_D u$.

In the round unit-spinor model, comparing that ray against $q_D e^{i\beta}$ gives fidelity

$$
p(\beta)=\left(\frac{\cos\beta+\sin\beta}{2}\right)^2=\frac{1+\sin2\beta}{4}.
$$

The registered direct and reflected fold phases $0,\pm\theta$ therefore have probabilities equally spaced by $\sin2\theta/4$. For rational phase proxies this same formula uses the exact homogeneous rational fidelity. The eight octant reference rays all supply a signed sine with the same gap, while the four axial references give an even fidelity or a constant zero.

`MODEL` Let a comparator generate a bit whose click probability is $p$. For each click use the already published lag $s(2)$, and for no click use $s(-2)$. Draw the spectral sample independently of the comparator bit, keeping the same acceptance weight and cutoff $Q\ge4096$. The resulting expected numerical score is

$$
\mathcal{R}(p)=R_Q(-2)+[R_Q(2)-R_Q(-2)]p.
$$

`ARGUED` Put $D_Q=R_Q(2)-R_Q(-2)\ge4c$. The three equal-clock route means are now separated by exactly $D_Q\sin2\theta/4$. Closed absolute reporting-error intervals are disjoint exactly when their common radius is strictly smaller than $D_Q\sin2\theta/8$. These two fixed delay settings maximize the mean gap among pairs of settings in the available interval $[-2,2]$ by the monotonicity of $R_Q$. The bit can also be simulated exactly from a rational projective fidelity by uniform integer sampling over its reduced denominator. This uses access to the spinor-coordinate calculation. The physical experiment needs a reproducible direct reference and the stipulated comparison-bit law. If the input for selecting the lag is only the common base endpoint and log clock, every such randomized selection rule gives the same distribution on all three routes.

Two native reference readings in the common direct frame distinguish the two orientations on a Hopf line. With the fold bands specified, the worst-case margin depends on whether the bands touch or overlap and whether the allowed range of reading angles is clipped. <a id="ou-fold-two-native-orientation"></a>[Orienting the line](appendix-g-native-phase-readouts.md#ou-fold-two-native-orientation) · <a id="ou-fold-clipped-native-margin"></a>[Mixture for known bands](appendix-g-native-phase-readouts.md#ou-fold-clipped-native-margin) · <a id="ou-fold-clipped-margin-equality"></a>[Equality in the full-circle bound](appendix-g-native-phase-readouts.md#ou-fold-clipped-margin-equality) · <a id="ou-fold-touching-bands-margin"></a>[Touching or separated bands](appendix-g-native-phase-readouts.md#ou-fold-touching-bands-margin) · <a id="ou-fold-overlap-vertical-margin"></a>[Vertical threshold for overlapping bands](appendix-g-native-phase-readouts.md#ou-fold-overlap-vertical-margin)

**Resolution with the full record.** `ARGUED` In this two-lag experiment let $C$ be the comparator bit. Conditional on $C=i$, let $K_i$ be the law of the full record $X$, which can retain the raw score and the independently drawn zero label. If the routes share the comparator calibration, spectral sampling law, and acceptance rule, the route enters the record only through the click probability $p$, giving $P_p=(1-p)K_0+pK_1$.

Take $q\in(0,1)$ as the reference click probability and put $w(X)=\Pr_q(C=1\mid X)$. Bayes' rule gives the likelihood ratio $dP_p/dP_q=1+(p-q)(w-q)/(q(1-q))$. The chi-square divergence $\chi^2(P_p\Vert P_q)=\mathbb E_q[(dP_p/dP_q-1)^2]$ equals $(p-q)^2\operatorname{Var}_q(w)/[q^2(1-q)^2]$. Total variance bounds this divergence above by $(p-q)^2/[q(1-q)]$. For $p\ne q$, equality holds exactly when the full record determines the comparator bit almost surely. If the record retains the original score $S\in[-1,1]$, its two conditional means differ by $D_Q$. Apply Cauchy–Schwarz to the centered score and the likelihood ratio minus one, and use $\operatorname{Var}_q(S)\le1$ to get $D_Q^2(p-q)^2\le\chi^2(P_p\Vert P_q)$.

With ideal calibration, the click gap between the direct route and the positive fold is $\sin(2\theta)/4$. At an actual zero height $h$, $\tan\theta=1/(4h^2)$, so the click gap is of order $h^{-2}$. For fixed $Q$, a midpoint test on independent bounded scores reaches a fixed error rate with a number of records of order the inverse squared gap. The converse uses the chi-square upper bound on the same record space. For $n$ independent records the larger of the two errors is at least $\exp(-nD_{\mathrm{KL}}(P_p\Vert P_q))/4$. This follows from Jensen's lower bound on Hellinger affinity and the Cauchy–Schwarz bound on total variation. Relative entropy is bounded by chi-square divergence, giving a matching lower order for a fixed error rate below $1/4$. The full record therefore has a fourth-power sampling cost for distinguishing these two routes when it is generated through the same comparator. Independent repetitions, fixed calibration, and the common conditional law are premises of this sampling model.

If the route is a known positive fold, the same readout estimates its unknown height. Write $z=h^{-2}$, so the click probability is $p(z)=1/4+z/[8(1+z^2/16)]$. For $h\ge1$, its derivative with respect to $z$ lies between $30/289$ and $1/8$. Use $z=-h^{-2}$ for the reflected fold and $z=0$ for the direct route. Distinct $z$ values give distinct full-record laws, and all direct-route heights share one law. Inverting the positive fold's click probability to recover height amplifies absolute error locally by a factor asymptotic to $4h^3$.

On the continuous calibration band $[U/2,U]$, take $U\ge2$ and $0<\delta\le U/8$. Estimate the click probability from independent average scores, clamp it to the band of probabilities, and invert. The probability gap is at least $(60/289)U^{-3}$ times the height gap, giving a sufficient sample size of order $U^6/\delta^2$ for absolute accuracy $\delta$ at fixed cutoff and error rate. The candidate heights $U-3\delta$ and $U$ have a probability gap at most $6\delta/U^3$. The full-record testing bound above gives the same necessary order for a fixed error rate below $1/4$. For a known catalogue of at least two distinct actual zero heights in the band, replacing $\delta$ with its minimum spacing $\Delta$ gives the sample order for exact identification. Decode by the nearest candidate probability for the upper bound and test the closest pair of heights for the lower bound. The continuous calibration band allows arbitrary real heights inside it, and the discrete experiment uses the given zero catalogue. [Calibrating a shared offset and gain with native gates](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-affine-references)

**One reporting direction across the two arc models.** In the separately calibrated constant-speed S-arc experiment at Cayley radius one, the S arc has relative contrast $(-1,0)$ against its outer semicircle reference. A common classical scalar receiver for both experiments can therefore be chosen by optimizing the four relative contrast points $(\pm1,0),(C,\pm S)$ with $C=\cos2\theta$, $S=\sin2\theta$. This is a common calibration of the relative phase classes across the two experiments. Their reference routes both report $(1,0)$.

For known $\theta\in(0,\pi/4]$, the largest possible minimum separation among unit projections is

$$
\Delta_* = \max\left\{\frac{CS}{\sqrt{1+S^2}},\frac{2S}{\sqrt{10+6C}}\right\}.
$$

For the proof take coefficients $(a,b)$ with $a^2+b^2=1$ and $a,b\ge0$ by symmetry. The choice $a=0$ gives a collision. Otherwise set $r=Sb/a$, $d_0=1-C$, $e_0=1+C$. The four scores are $-a,a,Ca+Sb,Ca-Sb$, so their minimum separation is

$$
\frac{S}{\sqrt{S^2+r^2}}\min\{2,2r,|r-d_0|,|r-e_0|\}.
$$

On the three intervals $[0,d_0]$, $[d_0,e_0]$ and $[e_0,\infty)$, the minimum inside braces is respectively $\min(2r,d_0-r)$, $\min(r-d_0,e_0-r)$ and $\min(2,r-e_0)$. After multiplication by the prefactor each rising branch remains increasing and each falling branch remains decreasing. The maxima occur at $r=d_0/3$, $r=1$ and $r=3+C$, with gaps $2d_0S/\sqrt{9S^2+d_0^2}$ and the two terms in the displayed maximum. The first is no larger than the third, as $(1-C)/(10+8C)\le1/(10+6C)$. The second exceeds the third precisely for $C>2/3$, by the factorization $6C^3+14C^2-8=2(C+1)(3C-2)(C+2)$. The strict deterministic scalar error radius is $\Delta_*/2$. The fixed Fejér readout retains at least $c\Delta_*$ spacing when the same registered lag conversion is used. The mixed receiver is the dot product of the tested native direction with $aH_j(q_D)+bH_k(q_D)$, a classical combination of the two calibrated reference vectors.

A single fixed setting can cover a known finite height band in the right-corner calibration above. For $h\le H$, use $b/a=12H^2$ and $a=(1+144H^4)^{-1/2}$. Then $r\ge3(1+C)$ since $S/(1+C)=\tan\theta=1/(4h^2)$. The two folded classes report at least $3a$ and at most $-3a$, while the reference and S-arc classes give $a$ and $-a$. The worst pairwise gap between classes, even with different heights for the folded candidates, is exactly $2a$. As $H$ increases this has order $H^{-2}$, which is also the best possible order by the optimum at height $H$. With no upper height bound, the folded contrasts approach $(1,0)$ and every unit projection has zero infimum spacing.

**Four classes with two fixed lags.** `MODEL` Fix the same known $\theta$ for the four-class calibration. Each experiment supplies its own repeatable reference $q_0$ and the same oriented right-$i$ phase convention, so the candidate is $q_0e^{i\beta}$ in that experiment. On each trial choose a native pure-right reference setting with probabilities independent of the candidate class. Retain only a comparator bit whose click probability is the squared fidelity for that setting. Use it to select $s(-2)$ or $s(2)$ as above, with an independent spectral draw and the same cutoff $Q\ge4096$.

`ARGUED` A pure-right catalogue word has central left factor and a Hurwitz unit as its right factor, so the reference ray is $[q_0 v]$ with $v$ in the twelve projective Hurwitz classes. For a unit $v=v_0+v_i i+v_j j+v_k k$, the real squared fidelity is $(v_0\cos\beta+v_i\sin\beta)^2$. Thus the axial settings give $(1\pm X)/2$ or zero, and the octant settings give $(1\pm Y)/4$, with $(X,Y)=(\cos2\beta,\sin2\beta)$. Each setting alone has a collision. The identity and the word $(1,1001,1)$ give the positive $X$ and $Y$ coefficients. Applying that word twice gives $[q_0u^2]=[q_0\bar u]$ for the negative $Y$ coefficient. Addresses $(1001,2310)$ give the pair $(u\bar u,gu)=(1,i)$, where $g=(1+i+j-k)/2$, so the ray $[q_0i]$ supplies the negative $X$ coefficient. Consequently the possible coefficients of $p=p_0+aX+bY$ are exactly the convex hull $2|a|+4|b|\le1$. [Frozen normalization of the twelve representatives](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)

By sign symmetry and rescaling to the boundary, maximize the gap with $a,b\ge0$ and $2a+4b=1$. The axes have zero gap. For $a,b>0$ and $r=Sb/a$, use the same three intervals in $r$ as for the unit projection. The minimum probability gap is the same minimum of four terms multiplied by $S/(2S+4r)$. Each increasing branch has numerator $mr-k$ with $m>0$ and $k\ge0$, so it still increases after division by $2S+4r$. The decreasing and positive constant branches still decrease. The three interval maxima therefore occur at $r=d_0/3,1,3+C$. The optimal minimum gap is

$$
G=\max\left\{\frac{(1-C)S}{3S+2(1-C)},\frac{CS}{2S+4},\frac{S}{S+6+2C}\right\}.
$$

At a maximizing ratio, choose $[q_0]$ with probability $2a$ and $[q_0u]$ with probability $4b$. The bit has mean $a+b+aX+bY$. The four Fejér score means have minimum spacing $D_Q G$, where the calibration above gives $D_Q\ge4c$. A common absolute error bound on the reported means allows unique classification exactly when it is less than $D_QG/2$. At equality the midpoint of a closest pair is compatible with both classes.

Use [the transverse Cayley calibration in the Poisson preparation section](ch03-s04-poisson-preparations-and-clock-readouts.md). Let the detector receive $z=1/2+u+ih$, with known $h>0$ and real-coordinate offset $u$. Put $A=h^2+1/4$, $a=\sqrt A$, and $m=a/2$. Substituting the angular offset from that calibration into the two Hopf contrasts gives the complex record

$$
X_h(u)=-e^{i\beta(u)},\qquad \beta(u)=\frac{\pi u}{A+u^2}.
$$

Actual nontrivial zeros lie on the critical line, so $u=0$. Nonzero $u$ describes a detector error. The range of $\beta$ has length $\pi/a<2\pi$, so two ideal records agree exactly when $\beta(u)=\beta(v)$. Cross-multiplication gives $(u-v)(A-uv)=0$. The record therefore identifies $u$ uniquely on $[-a,a]$. Beyond that branch, $u$ and $A/u$ give identical records.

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

**Inversion at the critical shift.** In the same height box put $a=u/H$, $e=1/(4H^2)$, $A=(h/H)^2+e$, and $s=|\tau|/H$. Reflecting both the offset and the shift lets us take the shift positive. Normalized scalar differences are $H$ times the original ones. The normalized readings are $X=a/(A+a^2)$ and $Y=(a-s)/(A+(a-s)^2)$. The previous exceptional fiber becomes $A=a(s-a)$. It misses the box for $s<2+e$, meets the single corner $(1,1+e)$ at $s=2+e$, and contains an arc in the box for $s>2+e$. Thus global injectivity on the box holds exactly for $0<s\le2+e$.

Set $\alpha=2+e-s\ge0$, $d=\max(|\Delta a|,|\Delta A|)$, and $\delta=\max(|\Delta X|,|\Delta Y|)$. For $0<s\le2+e$ the secant determinant is $sM_s$, where $M_s=A+a^2-sa$ is evaluated at either endpoint. The critical margin is $M_{2+e}=(A-1-e)+e(1-a)+(1-a)^2$. The larger endpoint margin $M_s$ is at least $(\alpha+d(e+d))/40$. The denominators and adjugate entries are uniformly bounded on the normalized box, so $\delta\ge s d[\alpha+d(e+d)]/80000$. To attain this order, use the pair $(a,A)=(1-t,1+e)$ and $(1,(1+e)/(1-t)-t)$ for $0<t\le1/4$. The first readings coincide, and $d=t$ and $\delta\asymp st[\alpha+t(e+t)]$. At the critical shift $|\tau|=2H+1/(4H)$ the small-error inverse modulus has order $\min\{(\delta/e)^{1/2},\delta^{1/3}\}$, with constants uniform for $H\ge1$. [Uniform secant bound and equal-first-reading witness](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7282277800)

The same elimination handles any two distinct normalized shifts. Let $m$ be their midpoint and $q>0$ their half-separation. The only possible fiber with more than one point lies on $A=q^2-(a-m)^2$. Set $L=\operatorname{dist}(m,[-1,1])^2$ and $U=(1+|m|)^2$. There is a nontrivial fiber when $q^2$ lies strictly between $1+e+L$ and $4+e+U$. The upper endpoint also gives two coincident corner reports when $m=0$. The other boundary cases retain injectivity. A third distinct shift refines the exceptional fiber. Its reading along that fiber has a derivative of fixed nonzero sign, so the next common calibration distinguishes the proxy inputs that shared the two prior readings. [Classification for two shifts and a third calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7282342399)

With access to the full complex Cayley preparation, [three Hopf coordinates](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-cayley-preparation) give the exact chord and recover both coordinates.

**Resolution of the critical line.** `ARGUED` On the height box $|u|\le H,\ H\le h\le2H$, compare $u=0$ with $|u|\ge\delta$, where $0<\delta\le H$. Classical RH puts the actual nontrivial zeros in the first class. The second class uses complex test coordinates. For a known preparation scale $\lambda>0$, put $A=4H^2+\lambda^2/4$. The shortest full Hopf chord between the classes joins the top-edge points $(0,2H)$ and $(\pm\delta,2H)$. At fixed $u$, the chord numerator is at least $\lambda|u|$ and both denominator factors are largest at the common top height. Euclidean report error strictly below half the shortest chord permits certain discrimination. At equality, the two states can share their midpoint report.

Retain the third coordinate and the component of the first two coordinates along the unit axis $(\lambda/2,-2H)/\sqrt A$. These two readings attain the full report's threshold $\lambda\delta/[2\sqrt{A(A+\delta^2)}]$. The optimal scale is $\lambda=2[4H^2(4H^2+\delta^2)]^{1/4}$, giving threshold $\delta/(2H+\sqrt{4H^2+\delta^2})$. For one axis, the third coordinate is optimal and scale optimization gives threshold $\delta/(2\sqrt{4H^2+\delta^2})$. Its optimality follows from the two top-edge alternatives with opposite signs of $u$. For a finite set of measured heights, the sharp threshold uses the nearest pair drawn from the two restricted classes. [Proof of two-axis separation, the optimal scalar axis, and the nearest critical-line height](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284699543)

**Estimating height on the critical line from one coordinate.** Take $u=0$ and a continuous height prior $h\in[H,2H]$. For two heights separated by $Hd$ with $0<d\le1$, the largest guaranteed report gap over all scales and unit axes is $2d/(4-d)$. The largest spherical chord for the top-edge heights $H(2-d),2H$ bounds that gap from above. At $\lambda=2H\sqrt{4-2d}$, this pair has equal $j$ coordinates. Along $k$, it also minimizes the gap at this separation across the entire band. The midpoint of the extreme compatible heights gives the exact worst-case error $\min\{H/2,2H\epsilon/(1+\epsilon)\}$ for report error at most $\epsilon$. For a known budget $\epsilon\le1/3$, choose the scale with $d=4\epsilon/(1+\epsilon)$. The best fixed design for minimum secant gain uses $\lambda=4H$ along $k$ and reaches $1/(2H)$. For actual zeta zeros, the worst-case height error of a given instrument is half the largest separation between zeros that can share a report. [Scale optimum and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

`ARGUED` For a finite zero dictionary at fixed $\lambda$, use the critical line for actual zeros by [@thm-ou-ch03-imported-rh]. Set $s=\lambda/2$ and write the critical-line Hopf pair as $W(h)=((h^2-s^2)/(h^2+s^2),2sh/(h^2+s^2))$. Let $D$ be the nonempty set of oriented chords $d=W(y)-W(x)$ satisfying $y-x\ge\Delta>0$. The optimal minimum single-axis report gap is

$$
\max_{\sigma\in\{-1,1\}^{D}}\operatorname{dist}\bigl(0,\operatorname{conv}\{\sigma_d d:d\in D\}\bigr).
$$

For a unit readout axis, choose $\sigma_d$ according to the sign of each chord projection. The resulting convex hull has distance from the origin at least equal to the minimum absolute projection. Conversely, if the nearest point $q$ of a signed convex hull is nonzero, its supporting inequality gives $(q/|q|)\cdot\sigma_d d\ge|q|$. For finitely many nonzero chords, some axis avoids all perpendicular directions, so the optimal gap is positive and the two quantities are equal.

If the angular span of the chords is at most $\pi/2$, all pairwise chord inner products are nonnegative. Write the nearest point of the all-positive convex hull as $q=\sum_d a_d d$, with $a_d\ge0$ and $\sum_d a_d=1$. Expanding the squared norm gives $|\sum_d a_d\sigma_d d|^2\le|q|^2$, and the vector on the left belongs to the corresponding signed convex hull. The all-positive choice therefore attains the maximum. The direction of its nearest point is an optimal readout axis, and at most two chords determine that point.

For a general height band $[H,KH]$ with $K>1$, put $\theta(h)=2\arctan(s/h)$. Each chord direction is the average of its endpoint angles minus $\pi/2$, so the angular span is at most $w=\theta(H)-\theta(KH)$. Since

$$
\tan(w/2)=\frac{(K-1)Hs}{KH^2+s^2}\le\frac{K-1}{2\sqrt K},
$$

the all-positive convex hull criterion holds at every preparation scale when $K\le(1+\sqrt2)^2$. The band with $K=2$ above satisfies this condition and has angular span less than $\pi/4$.

This height-ratio threshold is sharp over arbitrary finite height dictionaries. Normalize to $H=1$ and choose $s=\sqrt K$ and heights $1,1+e,K-Ke,K$, with $e>0$ sufficiently small and $\Delta=e$. Set $A=W'(1)$ and $B=KW'(K)$. The two short chords are $eA+O(e^2)$ and $eB+O(e^2)$. By $|W'(h)|=2s/(h^2+s^2)$, the vectors $A,B$ have equal length $r$. Their angle is now precisely $w>\pi/2$. Let $v$ be their unit angle bisector and choose a perpendicular unit axis $t$ with $t\cdot A=-t\cdot B=b=r\sin(w/2)>0$. The common limit $L=W(K)-W(1)$ of the long chords points along $v$. On the normalized axis of $t+3be\,v/|L|$, the absolute projections of both short chords are $be+O(e^2)$, while the four long chords have projections $3be,2be,4be,3be$ up to $O(e^2)$. The all-positive convex hull contains the midpoint of the two short chords, whose norm is $r\cos(w/2)e+O(e^2)$. Since $\sin(w/2)>\cos(w/2)$, the optimal single-axis gap strictly exceeds the all-positive convex hull distance for sufficiently small $e$. This counterexample uses a geometric height dictionary. [Signed convex hull derivation and sharp threshold at fixed scale](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286807162)

For $H=26$, $\lambda=104$ and $\Delta=26/5$, there are seven positive ζ zeros in the band. The best scalar gap is about $0.1372184$, determined by the chords from $\gamma_6$ to $\gamma_8$ and from $\gamma_8$ to $\gamma_{10}$. The shortest full chord is about $0.1374820$. Since two reports can coincide when their gap is at most twice the error bound, absolute report error $0.0687$ allows a pair at least $5.2$ apart to share a report for every single-axis choice. The full Hopf report with Euclidean error at most $0.0687$ distinguishes every such pair. [Convex hull proof and interval verification](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285878669)

If the scale can be tuned, this dictionary reaches the same optimal gap with either instrument. At $\lambda=2\sqrt{\gamma_8\gamma_{10}}$, the $k$ axis attains the largest full chord possible for the pair $(\gamma_8,\gamma_{10})$. All the other qualifying pairs have larger scalar gaps at this scale. This gives the common optimum of about $0.1384897$. [Optimal scale and verification](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286004183)

A different band retains a strict gap even when both instruments can tune their scales. For $H=31$ and $\Delta=48/5$, the ten positive ζ zeros from $\gamma_5$ to $\gamma_{14}$ give 24 qualifying pairs. At the best full-report scale $\lambda\approx103.92184$, the chords of $(\gamma_{10},\gamma_{14})$ and $(\gamma_8,\gamma_{11})$ tie for shortest length, about $0.1996281$. Each chord is shorter on its respective side of this crossing. For a single axis, the same two chords bound the convex hull distance at every scale in an interval containing the optimum. Outside that interval, one of the two chord lengths gives a smaller bound. The convex hull distance attains its maximum, about $0.1991618$, at $\lambda\approx103.30499$. At report error $399/4000$, a complete report at its best scale distinguishes all qualifying pairs. Every single-axis setting admits a shared report. [Strict separation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286158566) · [Full-report optimum](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286234373) · [Single-axis optimum](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286346919)

For any finite dictionary with at least one qualifying pair, the best full-report scale is unique. The reciprocal squared minimum chord length is the maximum over the qualifying pairs of $(p+x^2+y^2+x^2y^2/p)/(4(y-x)^2)$, with $p=(\lambda/2)^2$. This maximum is strictly convex and diverges at both ends of $p>0$. At its minimizer, a shortest chord $d_*$ can serve as the single axis without losing separation exactly when every qualifying chord $d$ satisfies $d_*\cdot d\ge\|d_*\|^2$. Two distinct shortest chords already force a loss because their lengths and directions together determine their endpoint pairs.

In a height band $[H,KH]$ with $K>1$, an optimized single axis retains at least $2\sqrt K/(K+1)$ of the best full-report gap. The central axis at the best full-report scale guarantees this fraction. The bound is sharp over finite height dictionaries. At $K=2$, the four heights $1,1+e,2-2e,2$ with cutoff $\Delta=e$ give optimized gaps $(2\sqrt2/3)e+O(e^2)$ for the full report and $(8/9)e+O(e^2)$ for the single axis. For general $K$, a dense grid of short pairs ensures that a projection which changes sign across the band has a small gap somewhere inside it. [Equality criterion](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286488954) · [Four-height example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286554760) · [Sharp bound for every height ratio](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286767544) At a fixed scale, one axis preserves the shortest chord length in the pooled catalog of the two high-zero tables. To maximize the smaller fraction of each table's own best gap, use the bisector of the two shortest chords. [Calculation for the two high-zero tables](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-high-zero-tables-one-axis)

`ARGUED` **Four height readings with an unknown common right phase.** After correcting the known signs, the readings at addresses $1,30,1001,30030$ form the matrix $uW(h)^{\mathsf T}$ with a shared unit phase vector $u$. For actual zeros, the frozen critical-line theorem [@thm-ou-ch03-imported-rh] gives $\rho=1/2+ih$. Substitution into the calibrated Hopf readout gives $W(h)$. For two positive heights, write $D=W(y)-W(x)$ and $S=W(y)+W(x)$. The minimum box distance over the candidate phases is $\min\{\|D\|_\infty,\|S\|_\infty,\|D\|_2\|S\|_2/2\}/\sqrt2$. Closed error boxes can share a midpoint when twice the error bound reaches this distance. For reciprocal heights $xy=(\lambda/2)^2$, the vectors are $(-k,j)$ and $(k,j)$ with $k,j>0$, giving the threshold $\epsilon<kj/\sqrt2$. [Derivation of the four-exposure threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

Over $[H,2H]$, the best scale for separating heights at least $Hd$ apart is $(\lambda/2)^2=H^2(4-2d)$ for $0<d\le1$. The top pair determines the smallest box distance. For per-coordinate error at most $\epsilon\le2/9$, set $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$. The exact worst-case height error is $2Ht_\epsilon/(1+t_\epsilon)$. For $\epsilon\ge2/9$, the error is $H/2$. [Phase geometry and optimal height estimation](appendix-a-hopf-fiber-clocks.md#ou-four-exposure-box-height)

<a id="readout-ou-three-prime-jump-calibration"></a>[Can three unlabeled prime-power jumps calibrate a frame angle?](ch03-s04-s09-s01-prime-jump-calibration.md#jump-three-label-calibration)

<a id="readout-ou-prime-jump-clock-curvature"></a>[Can two prime powers measure curvature of a nonlinear clock?](ch03-s04-s09-s01-prime-jump-calibration.md#jump-nonlinear-clock-curvature)

<a id="readout-ou-prime-jump-value-noise"></a>[How do three noisy function values recover a jump height?](ch03-s04-s09-s01-prime-jump-calibration.md#jump-noisy-function-values)

## C.9.2 What phase resolution survives as the arc shrinks? {#readout-ou-native-frame-phase-gram}

`ARGUED` Use the transport angle of this rational right triangle with fixed gain $g>0$ and the centered symmetric signed zero spectrum. Record $m\geq2$ phases $e^{ijt\Gamma}$ of the same ordinate $\Gamma$, where $0\leq j<m$ and $t=g\Phi$. Their Gram matrix has entries $G_{jk}=F_\eta((j-k)t)$. Flat transport gives the all-ones matrix. For $t>0$ every zero has positive mass under the full-band law using the critical line from [@thm-ou-ch03-imported-rh], and the ordinate phases are dense on the circle. Every nonzero finite phase polynomial therefore has positive mean square, making $G$ positive definite.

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

Bounded bandwidth gives mean-square Taylor convergence. The last product is the Gram determinant of the powers, obtained by successive projection off lower degrees. The sum of the order-$k$ principal minors is comparable to the product of the largest $k$ eigenvalues. Consequently the $k$th eigenvalue in decreasing order has order $t^{2(k-1)}$. These distinct orders make the smallest eigenvalue asymptotic to the full determinant divided by the sum of the order-$d$ minors. Deleting index $r$ from the consecutive indices $0,\dots,d$ makes the Vandermonde ratio above equal to $\binom{d}{r}$. The sum of squares $\sum_r\binom dr^2=\binom{2d}d$ yields the coefficient. With only $s<m$ signed ordinates the rank is at most $s$ at every lag. Even with seven linearly independent phase probes, the projected powers can erase the sign of the fourth lag. In the [five-memory-probe example](appendix-a-transfer-spectrum.md#ou-app-seven-probe-memory), two preparations agree on the projected powers and differ in a direct reading of the memory block. A finite list has another resolution limit. With the same native gate and total duration, two short-arc preparations can give equal readings at all 42 positive zero ordinates below height 128 while their broken-route increment laws have positive transport distance. [Appendix I.3 gives the preparations and resolution bounds](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-parity-split-finite-ordinates).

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

### C.9.2.1 How can the RH proof's two-sided comparison test the same readouts? {#readout-ou-index-covolume-route-comparison}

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

## C.9.3 Can separate clock readings tell whether two stages shared a zero ordinate? {#readout-ou-native-paired-harmonic-memory}

In each trial record $Z_1=e^{it\Gamma_1}$ and $Z_2=e^{2it\Gamma_2}$. Both draws have the same symmetric law with real characteristic function $F$. Retain the first ordinate for the second stage with probability $r$ and redraw independently with probability $1-r$. Single-channel experiments performed in separate runs have the same marginal distributions for every $r$. Keeping both records from one trial gives

$$
C=\mathbb E\Re(\overline Z_1Z_2)=r F(t)+(1-r)F(t)F(2t),\qquad
r=\frac{C-F(t)F(2t)}{F(t)[1-F(2t)]}.
$$

When the denominator is nonzero, the paired harmonic recovers $r$ even though the separate marginals are identical for every $r$. Under a different coupling, $C$ still gives one moment of the joint law.

`MODEL` A pairing can also hide a difference between two routes. Take the direct quarter arc $i\to k$ and the two quarter arcs $i\to j\to k$. Their lifts $q_0=(1-j)/\sqrt2$ and $q_1=q_0e^{i\pi/4}$ have the same Hopf endpoint $k$ and each puts half its squared norm in $\operatorname{span}_{\mathbb R}(1,i)$. Use a coherent reference at $q_0$ and calibrate the two terminal phases to carrier sums $p$ and $p+\delta$, where $\varepsilon=1/64$, $\delta=\varepsilon/4$, and $p=\log4-\varepsilon/2$. [Octant arc transport](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)

By the [classical RH theorem used in this book](lean:D5/S3/Zeros/GRH.riemannHypothesis), each nontrivial zero has the form $1/2+i\gamma$. Draw one absolute ordinate $w=|\gamma|$ per trial. Give each zero, counted with multiplicity and including both signs, weight $H(\gamma)=(3\varepsilon/4)\operatorname{sinc}^4(\varepsilon\gamma/4)$, where $\operatorname{sinc}(u)=\sin(u)/u$ with value one at zero. Normalize by the total weight $Z$. At route $x=0,1$ set $a=\sin(w/2)$ and $b_x=\sin((p+\delta x-1/2)w)$. Given $w$, with probability $r(w)\in[1/4,1]$ let $\sigma,\tau$ share one fair sign and otherwise draw them independently and fairly. With known probability $0<\lambda\le1$ an independent switch sets $\xi=\tau$ and otherwise chooses a fresh fair sign for $\xi$. Given $w$ and the assigned signs, draw independent outcomes $U,V,W\in\{-1,1\}$ with means $\sigma a,\tau b_x,\xi a$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`ARGUED` The two original bits give $\mathbb E(UV)=\mathbb E[r(w)ab_x]$, which can coincide for the two routes. The third detector uses the first carrier and can share the second detector's sign. For every allowed $r(w)$ this gives $\mathbb E(VW\mid w)=\lambda ab_x$. Let $D=\sum_\gamma H(\gamma)a(b_1-b_0)$, with the same counting convention. Product-to-sum puts the prime part of $D$ entirely at $4$. The smooth terms are included in the bounds $0.081<D<0.082$ and $2.87<Z<2.96$.

Thresholding the mean of $VW$ at the midpoint between the two route means works for total variation error strictly below $\lambda D/(4Z)$. This radius lies between $0.0068\lambda$ and $0.0072\lambda$ and is sharp for the full law of $(U,V,W)$. A single admissible sharing profile makes the $UV$ and $UW$ means agree, leaving only the $VW$ mean different. The midpoint of the two full laws then lies exactly at the stated radius from each. If the switch is wired to copy $\sigma$, the same profile makes all three pair means agree, and simultaneous sign reversal makes the full laws equal. [Derivation and exact bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7287420675)

`ARGUED` In the retain-or-redraw model, a binary detector can read the original harmonic with conditional click probability $(1-\Re(\overline Z_1Z_2))/2$. For the full centered Poisson spectrum put $s=c_\eta t\log(1/t)$. As $t\downarrow0$, the shared and independent click probabilities are asymptotic to $s/2$ and $3s/2$, respectively. In a fixed symmetric band put $s=\mu_2t^2$ with second moment $\mu_2>0$. The probabilities are then asymptotic to $s/4$ and $5s/4$. Sharing leaves a phase difference of $t\Gamma$, while independent draws multiply the two harmonic means.

For either band and equal priors, reaching any fixed success probability in $(1/2,1)$ takes $\Theta(1/s)$ independent binary readings. The midpoint test uses a mean gap of order $s$ and sample-mean variance $O(s/M)$. The success advantage over $1/2$ is at most half the sum of the two chances of seeing any click, and both chances tend to zero if $Ms\to0$.

`MODEL` Pairing can survive even when the detector keeps only a count difference. On the [round waist](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport), take minor arcs of angles $(3,3)\pi/8$ and $(1,4,1)\pi/8$ with right turns, both of the same sign on the second route. Their endpoint cosines are both $\sin^2(\pi/8)$, so the ordered endpoints can be aligned. At the same constant subluminal speed in a static product spacetime the trips take equal proper time. Register a common initial pointer at each probe against direct-arc transport, call the angle $\theta$, and set $z=(5/4)\sin^2\theta$. Each route may independently shift its probe times with an increasing homeomorphism $h$ fixing both ends. Measure time as a fraction of the trip and bound $|h(s)-s|$ by $\xi$.

Use the four signed ordinates from [@ex-ou-first-two-ordinates-prime-certificate] on the critical line by [@thm-ou-ch03-imported-rh]. Give each mass proportional to $1/D_\gamma$, where $D_\gamma=1/4+\gamma^2$. Each batch has two reference slots at the start and two query slots at its probe. First-batch marks are independent. An independent mask retains each slot's mark with marginal probability at least $a=2/25$ and redraws the other marks independently. For each click draw a fresh, uniform address within its chosen Hamilton class. On the registered spin the axial class has apertures $\cos^2(\theta/2)$ and $\sin^2(\theta/2)$, and the diagonal class has apertures $(1\pm\sin\theta)/4$, equally frequent within each class. Choose the axial class with probability $1/5+\gamma/D_\gamma+e_i(\gamma)$, where $e_i$ is odd and $|e_i|\le 1/1000$. Given an aperture $u$, click independently with probability $8(1+3u-4u^2)/15$. The slot tables and mask law are fixed throughout each route's tests.

`ARGUED` The mark-averaged click probability is $m=52/75$, and the centered conditional probability at the start is multiplied by $1-z$ at the probe. Record the histogram of $B=|N'-N|$ for batch click counts $N,N'$. The score $S(s,t)=4m(1-m)-\mathbb E[B^2]/2$ sums the four slot covariances. For a first batch at the start, $S(0,0)-S(0,s)=Qz(h(s))$, where $Q$ sums the two query slots' start variances weighted by retention. At $\xi=1/12$, program $s=5/12$. The one-turn probe can go at most as far as its turn at $1/2$. The two-turn probe reaches at least $1/3$, past its first turn at $1/6$. The two score drops therefore differ by more than $1.4260\times10^{-6}$. Each of the four histograms contributes at most eight times its total-variation error to this contrast, so an error of at most $4.45\times10^{-8}$ per histogram still separates the routes.

`ARGUED` A displacement of $1/6$ on each clock suffices to match the entire trace of five-bin histograms with the first batch held at the start. Pair probe times with the same fraction of terminal $z$ and program their midpoint. The paired times are at most $1/3$ of the trip apart, the separation of the first turns. Before their midpoint, run each clock linearly from the start to its first turn. Any smaller per-clock allowance leaves a probe that has passed only the earlier turn. If $x,y$ are the two terminal values of $z$ and $r=y/x$, the query gains at paired probes obey $g_2=1-r+r g_1$. Use one common address table in all slots on both routes. Retention marginals $(a/r,a/r,a,a)$ and $(a,a,a/r,a/r)$ match the second moments. Put total probability $1/25$ on two-slot masks in each route. Split this probability on the first route into reference, mixed, and query pairs in proportions $(1-r)^2,2r(1-r),r^2$, with equal weights within each group. On the second route put it all on the query pair. Reduce the singleton weights to keep the same marginals. This matches the fourth-moment coefficient as well, and masks with at most two slots leave no further terms in the count law.

The arrival shares $\sin^2\theta$ on the line perpendicular to the direct-arc pointer differ by about $0.108623$. If both programmed times can vary, subtracting the constant and second-moment terms from the fourth moment gives a Gram kernel of rank three on the one-turn route and rank one on the two-turn route. The three independent features are $1,g_1,g_1^2$. [Derivation and numerical check for the paired counts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356122059)

<a id="readout-native-real-echo-blind-order"></a>

**When can a cosine reading miss a refreshed zero on a fixed native arc and its return?** `MODEL` Traverse one leg of the native right corner at $t=1/2$ and retrace it. The endpoint overlap is $3/5$ on both legs, so each costs $\tau=\log(5/3)$ in units with $K=1$. Read the mark $f_j(s)=\cos(\gamma_j s)$ at the same local time and phase orientation on each leg, resetting the readout clock at the turn. The calibrated delay $s$ is gain times local elapsed time. Choose at least two distinct positive ordinates from a finite catalogue with positive probabilities $p_j$. Take half the squared difference of the two real readings as the loss. Retaining the height gives zero ideal loss on every run. An independent redraw at the turn gives mean loss $G(s)=\operatorname{Var}_p f_j(s)$. [Native leg and logarithmic time](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) · [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

`ARGUED` The loss $G(s_0)$ vanishes precisely when all cosines have the same value $c$. If $|c|<1$, their derivatives have distinct magnitudes $\gamma_j\sqrt{1-c^2}$. The leading term of $G(s_0+x)$ is therefore $\operatorname{Var}_p(f'_j(s_0))x^2$ with positive coefficient. If $|c|=1$, all first derivatives vanish and the second derivatives are $-c\gamma_j^2$. The leading term is $\operatorname{Var}_p(\gamma_j^2)x^4/4$. Thus every blind point has order exactly two or four in the calibrated delay. In another analytic control $u$, if $s(u)-s_0$ has a zero of order $k$, the observed orders become $2k$ and $4k$, respectively.

`CERT` Choose the first two positive ordinates $\gamma_1,\gamma_2$ with equal probabilities. Put $A=(\gamma_1+\gamma_2)/2$ and $B=(\gamma_2-\gamma_1)/2$. The independent-redraw losses in the cosine and sine quadratures are
$$
 G_{\cos}(s)=\sin^2(As)\sin^2(Bs),\qquad
 G_{\sin}(s)=\cos^2(As)\sin^2(Bs).
$$
Fix the gain at $g=s_*/\tau$ with $s_*=\pi/A$ and read at the end of each leg. The two cosines agree while the sines have opposite signs. Enclosing the tabulated heights $14.134725142,\,21.022039639$ within $3\cdot10^{-9}$ gives $0.1787190984<s_*<0.1787190986$. For any common delay offset $|x|\le0.001$,
$$
 101x^2\le G_{\cos}(s_*+x)\le105x^2,\qquad G_{\sin}(s_*+x)>0.3299 .
$$
Substitute the ordinate intervals into the two formulas and use $1-(Ax)^2/6\le\operatorname{sinc}(Ax)\le1$. [Odlyzko's zero tables and stated precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Now allow each leg its own delay error of at most $0.001$ and each sine reading an additional absolute error of at most $0.1$. Each reading departs from its ideal value at $s_*$ by at most $0.1+0.001\gamma_2<0.122$. The exact difference between the two heights' sine readings is $2\sqrt{G_{\sin}(s_*)}>1.154$. Thus an observed absolute difference above $0.5$ identifies different heights on that pair of legs exactly. In five independent trials retention yields no false positive and the probability that independent redrawing escapes detection on all five is $1/32$. This count uses the calibrated sine value on each run under the stated deterministic error bounds.

If the retain-or-redraw assumption is removed, can all equal-gain echoes determine the order of the two stages? Choose three distinct positive ordinates $a<b<c$ of the full centered Poisson law and their negatives. Write $p_x$ for the mass at $x$. Perturb the independent baseline $p_xp_y$ on finitely many pairs. Let $A_{xy}=1$ on the cycle $a\to b\to c\to a$ and its simultaneous sign reversal, take $-1$ on the reversed edges of both cycles, and set all other entries to zero. Put

$$
P_\pm(x,y)=p_xp_y\pm\epsilon A_{xy},\qquad
0<\epsilon<\min_{A_{xy}\ne0}p_xp_y .
$$

Both joint laws are strictly positive on the support, have the same full zero marginals and are invariant under simultaneous sign reversal. Every row and column of the perturbation sums to zero. Since $A$ is antisymmetric, any symmetric two-point reading has the same expectation under both laws. In particular $\mathbb E\cos(t(y-x))$ agrees at every real $t$.

`ARGUED` Instead use the ordered reading $C_\pm(t)=\mathbb E_\pm\cos(t(2y-x))$. Its difference between the laws has finite support and admits termwise expansion even though the full spectrum lacks a finite fourth moment. The constant and quadratic terms cancel by the row and column sums and antisymmetry. On the positive cycle $\sum A_{xy}xy^3=(b-a)(c-a)(c-b)(a+b+c)$, and the negative cycle contributes the same amount. Hence

$$
C_+(t)-C_-(t)=-4\epsilon(b-a)(c-a)(c-b)(a+b+c)t^4+O(t^6).
$$

These positive spectral path laws agree on every single-stage observation and every equal-gain echo. Doubling the second gain distinguishes the order at sufficiently small nonzero lags. Zero pairing is preserved throughout. The additional observable comes from weighting the two stages differently. Can pairing still distinguish two preparations if each route loses its angular reference and gate labels?

`MODEL` Use the endpoint-aligned, equal-length one-turn and two-turn waist paths from [Appendix G.12.1](appendix-g-waist-spin-calibration.md). Assume a static product metric with constant lapse and the same constant subluminal speed on both paths. Parallel transport the same initial pointer and read its signed terminal angle using a registered common bisector and oriented transverse axis. Assume a single calibrated transducer encodes the two readings as $\pm d$ and implements the jitter coupling below. Use the first two positive ordinates $\gamma_1,\gamma_2$ on the critical line supplied by [@thm-ou-ch03-imported-rh], and put $d=(0,2\pi/3,4\pi/3,\gamma_2/22-\gamma_1/24)$ and $B=d+\delta(1,-1,0,0)$.

Four equal-amplitude gates fire simultaneously. Draw the four jitters $E_j$ independently from the same real density proportional to $e^{|x|/2}\sum_{n\ge1}e^{-\pi n^2e^{2|x|}}$, then wrap modulo $2\pi$. The preparations give phase pairs $(E+d+B,E-d+B)$ and $(E+d+B,-E-d+B)$. Evenness of the jitter law gives identical single-route marginals. Each trial retains the ordered pair of phase collections and their multiplicities, while each collection independently discards overall rotation, orientation, and gate order. Each phase can move by at most $\delta/2$ in the report, with errors allowed to depend on the preparation and the whole trial. [Symmetric Mellin reconstruction](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction)

`ARGUED` Let $D(\delta)$ be the infimum of the total variation distance between the two paired population laws over all allowed reporting rules. At $\delta=10^{-7}$ radians, $3.8\cdot10^{-7}<D(\delta)<4.1879\cdot10^{-7}$. The lower bound comes from the constraints on a common report. Reflect the second collection of the second preparation. If matching then needs no further reflection or permutation, the true phase gap between the first two gates must move by exactly $2\delta$ between the matched preparations. The calibrated offsets and jitter density constrain the other matches. For the upper bound, move the two collections in opposite directions along $(1,-1,0,0)$ and reverse both moves for the other preparation. As $\delta\downarrow0$ at the same error ratio, every limit point of $D(\delta)/\delta$ lies in $(4.1878,4.1879)$. [Derivation and numerical check for the paired laws](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344302706)

`ARGUED` Which observations determine the entire joint law? Suppose both ordinates lie in a known countable set $\mathcal Z$ and the joint law is invariant under $(x,y)\mapsto(-x,-y)$. Choose a gain $g>0$ and put $\omega_{xy}=gy-x$. Two distinct ordered pairs have the same frequency for at most one $g$. Outside a countable exceptional set, every gain therefore maps all ordered pairs to distinct real frequencies. For such a gain record the single real function $C_g(t)=\mathbb E\cos(t\omega_{xy})$. Sign reversal symmetry makes it equal to the complex characteristic function, giving

$$
P(x,y)=\lim_{T\to\infty}\frac1T\int_0^T C_g(t)e^{-it\omega_{xy}}\,dt .
$$

The averaging factor of each nontarget atom tends to zero and has magnitude at most one, allowing the limit inside the sum over the probability masses. A finite-time bound is also available. Choose a target in the finite table $|x|,|y|\leq B$ and let its frequency be at least $\delta_B>0$ from the others in the table. If each marginal tail has mass at most $\tau_B$, the integral stopped at $T$ estimates the target mass to within $2/(T\delta_B)+2\tau_B$. Every nontarget frequency inside the table has averaging factor at most $2/(T\delta_B)$ in magnitude, and the total mass outside is at most $2\tau_B$.

Conversely, any prescribed finite list of cosine readings, even together with all equal-gain echoes, leaves distinct joint laws on the full spectrum. Choose $N$ distinct positive ordinates. Antisymmetric real matrices on them with zero row sums form a space of dimension $(N-1)(N-2)/2$. The block on the first $N-1$ indices is free and determines the last column by the row sums. Copy the perturbation onto the negative ordinates. Adding and subtracting a sufficiently small multiple from the independent law preserves both marginals and sign reversal symmetry. Each additional cosine reading imposes at most one linear condition. If the displayed dimension exceeds the number of readings, a nonzero perturbation is invisible to all of them.

`ARGUED` For a known finite table the gain and readings can be chosen in advance. Let $\mathcal S$ be the candidate ordered pairs and allow a gain interval of length $L>0$. For each distinct pair of candidates $(x,y),(x',y')$ with $y\ne y'$, the gains making their frequencies differ by less than $\delta$ occupy an interval of length at most $2\delta/|y-y'|$. Count each unordered pair of candidates once. If $\delta$ is below every nonzero $|x-x'|$ for equal $y$ and $2\delta\sum_{y\ne y'}1/|y-y'|<L$, a gain can be chosen outside the union of these intervals. The distinct frequencies in the table are then at least $\delta$ apart.

For support confined to that table and a law invariant under simultaneous sign reversal, group frequencies by absolute value into $K$ distinct $\nu_\ell\geq0$ with masses $w_\ell$. If $\max_\ell\nu_\ell>0$, take $0<\Delta<\pi/\max_\ell\nu_\ell$ and $x_\ell=\cos(\Delta\nu_\ell)$. The distinct nodes give first-kind Chebyshev readings $C_g(j\Delta)=\sum_\ell w_\ell T_j(x_\ell)$ for $0\le j<K$. Expanding the cardinal polynomial $\prod_{\ell\ne i}(x-x_\ell)/(x_i-x_\ell)$ as $\sum_j a_{ij}T_j(x)$ yields $w_i=\sum_j a_{ij}C_g(j\Delta)$. Normalization supplies the zero-time reading. For masses free to vary in the simplex interior, $K-1$ fixed linear readings are necessary by dimension. Known marginals can reduce this count. The exact worst-case error of this inversion for independently signed reading errors bounded by $\epsilon$ is $\epsilon\sum_{j=1}^{K-1}|a_{ij}|$.

**A calibrated reading of one ordered pair (worked model, ARGUED / CERT).** Use classical RH [@thm-ou-ch03-imported-rh] and the signed ordinate masses $p_x=m_x/[2\lambda_1(1/4+x^2)]$, where $m_x$ counts multiplicity and $\lambda_1$ is the first Li coefficient. Choose the ordinates within $10^{-6}$ of $14.134725,21.022040,25.010858,30.424876,32.935062,37.586178$ and pair them consecutively. For each pair $a<b$, give each edge of $(a,b,-a,-b,a)$ mass $k(1+s_j)/2$ and each reverse edge $k(1-s_j)/2$, where $k=1/[2\lambda_1(1/2+a^2+b^2)]$. Place the leftover $p_a-k$ in the two directed antipodal cells at $\pm a$, and $p_b-k$ on the two diagonal cells at $\pm b$. All other ordinates stay on the diagonal.

For each observed pair $(u,v)$, read $[\cos(t(u+2v))-\cos(t(2u+v))]/2$ at $t=11/64$ using the same calibrated lag for both cosines. The reading vanishes on diagonal and antipodal cells. On each cycle the forward edges have two possible readings and the reverse edges have their negatives. Assign the pair the label $0$ for the off-cycle cells or $\pm j$ for cycle $j$ and its direction. Nearest-center decoding using the tabulated centers gives the label at absolute error up to $0.004409$. Among $6/64$, $9/64$ and $11/64$, this lag has the largest one-reading error radius. With the exact centers the first tie between different labels occurs at an error strictly between $0.004409$ and $0.0044101$.

Compare $s=(0,0,1)$ with $s=(0,0,0.83)$, using independent pairs before the exchanges. In each four-pair trial transpose pair $i$ when $\varepsilon_i=-1$, drawing the signs independently of the pairs with $\Pr(\varepsilon)=(1+\kappa\prod_i\varepsilon_i)/16$. For the linear means use one candidate pair and three references with $s=(1,1,1)$. Multiply the signed indicator of the chosen cycle on the candidate by the signs of the three reference labels. The means coincide when the respective exchange gains are $1/2$ and $50/83$. Using four candidate pairs, take the product of the signed indicators for cycle $3$. At gains $1/2$ and $1$ its means differ by $w_3^4(1/2-0.83^4)>3.67\times10^{-8}$, where $w_3=4k$ for cycle $3$ and $0<\lambda_1<0.023096$.

In the preparation before exchange, group the tail as one label and subtract from each second-stage indicator its conditional mean given the first stage. The Gram matrix of the residuals has rank $8$ at saturation and $9$ at $0.83$. Saturation splits the bipartite support of cycle $3$ into two components. At the shared waist point, the outgoing signed angular components of the one-join and two-join routes are $+1/\sqrt2$ and $-1/\sqrt2$. Using their signs to select the two preparations makes the four means distinguish routes with identical endpoints, causal-coordinate profiles and elapsed and proper times in the constant-speed clock model. [Equal-clock routes](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics) · [Calibration and rank calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324312184)

If the absolute error in each nonzero-time reading is at most $\epsilon$, the error in $w_i$ is at most $\epsilon\sum_{j=1}^{K-1}|a_{ij}|$. Independent choices of the error signs attain this bound. The gain and sample spacing set the nodes and hence the error amplification.

The next two experiments use the same folded readout. At each port, analyzer settings $0,\pi/8$ turn the unordered squared shares of a line at angle $\phi_j$ into $e^{4i\phi_j}=z_j^2$, where $z_j=e^{2i\phi_j}$. Assume the ports share a mounting phase and a transported line factor, so the squared port ratio $X=(z_i\overline{z_j})^2$ cancels both. With matched preparations and analyzer settings, the orthogonal arrivals on the reflected one-turn and two-turn waist routes give the same folded readings. [Waist routes and port roles](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

**Two delays from a Gram matrix and one power sum.** `MODEL / ARGUED / CERT` Under classical RH, use the first three positive ordinates $\gamma_i$ with known weights $(1/4,1/3,5/12)$ on each leg and allow any coupling. Each leg uses the same ordinate and calibration before and after a controlled delay. Model $X_{\mathrm{after}}\overline{X_{\mathrm{before}}}$ on the two legs as $A=u e^{4ih_1\Gamma_1}$ and $B=v e^{4ih_2\Gamma_2}$, with fixed unknown unit phases $u,v$ that may differ across preparations. Take $h_1,h_2\in[0.0822,0.0978]$ with $|h_1-h_2|\le0.004$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Ordinate enclosures](appendix-a-cayley-label-information.md#ou-cayley-full-spectrum-gain)

Keep the exact labeled complex Gram $G=\mathbb E[ff^*]$ of $f=(1,A,B,AB)^\top$. Its entries against the constant probe give the two separate first-harmonic powers. Keep one more real reading, the sum of the second-harmonic powers, using the same weights $w_i$.

$$
R_k(h)=\left|\sum_i w_i e^{4ikh\gamma_i}\right|^2,\qquad T=R_2(h_1)+R_2(h_2).
$$

On this interval $R_1$ is strictly convex and $R_2$ strictly decreases. Two distinct delays at the same first power form an interval around the minimum of $R_1$. Such intervals are nested as the power level rises, so the drop of $R_2$ is strictly greater across any strictly larger interval. If two distinct delay pairs fit the same $G$ and $T$, their changes must be in opposite directions across intervals with the same drop. The intervals therefore coincide, and the two fits swap their delays. Taking the midpoint in each coordinate gives error at most $0.002$ on either leg.

There is a delay $a$ between $0.09045844$ and $0.09045847$ with $R_1(a)=R_1(a+0.004)$. For independent draws, choose the two phases to make the marginal means positive real. The fits $(a,a+0.004)$ and $(a+0.004,a)$ then share the entire Gram and the power sum, and their common Gram has least eigenvalue greater than $0.4595$. This makes the error $0.002$ sharp. With the Gram alone, even two fits with tied delays can agree across a gap greater than $0.01045563$. [Delay bounds and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370951773)

**Shared readings after one prime erasure.** `MODEL / ARGUED` With a spectral window that moves to greater heights, adding readings can still leave it hard to tell which slots share a draw. Erase one known prime from $\{2,3,5,7\}$ and write $p<q<r$ for the survivors. In each trial draw two positive zero ordinates $\Gamma_0,\Gamma_1$ independently with weights given by analytic multiplicity times $W_T(\gamma)=(1-2|\gamma/T-3/2|)_+$. Keep the seven oriented slots $pq,pq,pq,qr,qr,qr,rp$ in order. The mask assigns a draw to each slot from its least to its most significant bit, fixes the last bit at zero, and is independent of the ordinates. Use calibration factor $e^{2i\Gamma\log j}$ at prime $j$, so slot $ij$ gives the squared ratio $e^{4i\Gamma\log(i/j)}$.

Mask $7$ uses different draws for its two triples and mask $63$ uses the same draw for both. The last slot uses $\Gamma_0$ in each case. Multiply the first slot of each triple and write $\varphi_T(t)=\mathbb E e^{it\Gamma_0}$. The mean for mask $7$ is $\varphi_T(4\log(p/q))\varphi_T(4\log(q/r))$, while mask $63$ gives $\varphi_T(4\log(p/r))$. With two edge phases for each draw distributed according to Haar measure on the two-dimensional torus, the two masks give the same law for the full record.

The critical line supplied by classical RH and the sharp-cutoff Landau estimate give a uniform bound at finite height. For every erasure, if the report contains all Laurent moments of total degree at most $\lfloor\log T/(4\log 35)\rfloor$, the two masks differ by $O(T^{-1/2}\log T)$ in each moment, with the constant uniform over this degree range. Their point masses are $1$ apart in maximum norm, while the midpoint of their moment reports is within half the stated bound of each report. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Degree bound and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365674776)

## C.9.4 If every shorter subpath is calibrated, what freedom remains after concatenation? {#readout-ou-native-proper-route-marginals}

Let a route have $m\geq3$ stages. Two preparations can agree on the joint ordinate law of every proper subset and still differ in their full-route phase. Choose distinct positive zero ordinates $a<b$. Let $u$ take values $1,-1$ at $a,-a$, respectively. Let $v$ take value $1$ at $\pm b$ and $-1$ at $\pm a$, with both functions zero elsewhere. Put $k=2\lfloor m/2\rfloor$. Add and subtract the following finite perturbation from the full independent joint law $\prod_j p_{x_j}$:

$$
\epsilon\prod_{j=1}^{k}u(x_j)\prod_{j=k+1}^{m}v(x_j).
$$

For sufficiently small $\epsilon>0$ both laws are strictly positive on the original support. They are invariant under simultaneous sign reversal, and summing over any missing coordinate annihilates the perturbation. Even access to the full signed ordinates on each proper subpath gives the same law. For equal positive lags $t$, however, the two expectations of the full phase $e^{it\sum_jx_j}$ differ by the real quantity

$$
2\epsilon(2i\sin(at))^k[2(\cos(bt)-\cos(at))]^{m-k}.
$$

`ARGUED` The first nonzero order as $t\downarrow0$ is $2\lceil m/2\rceil$, the lowest possible for a finite perturbation with all proper marginals equal and simultaneous sign reversal symmetry. Every monomial missing a coordinate cancels by the proper marginals. The other monomials have degree at least $m$, and sign reversal removes odd degrees. The construction attains this bound. If the ordinate path is known to be a first-order Markov chain, the initial law and adjacent pair laws recover it by dividing each joint pair mass by its positive starting-state mass.

A four-slot example preserves every three-slot marginal. Two uniformly selected references recover a fourth-order sign whose conditional mean on acceptance is $u$. [Measurement and derivation](appendix-d-agreement-counts-and-height-reuse.md#ou-unlabeled-quartet-reference-pairs)

When the sign of a shared oscillator switches according to a two-state Markov chain, offsets and linear drift introduce three nuisance terms across the exposures. At stay probability $5/16$, signed weights on four exposure indices cancel all three while retaining more than $99.4\%$ of the ideal mean gap. [Transfer recurrence and readout weights](appendix-a-transfer-spectrum.md#ou-transfer-anti-persistent-clock-drift)

**A folded clock with drifting references.** `MODEL / ARGUED / CERT` On the [equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport), assume ideal geodesic joins, a static product metric, equal constant subluminal speeds and parallel transport of a common pointer. Register the terminal tangent plane along the bisector of the two distinct transported pointers. Squared components then agree. Stipulate a signed detector that maps the opposite transverse components to the preparations $Re^{\pm ia}$. Let $a=\gamma_1/24$, $b=\gamma_2/22$ for the first two positive zero ordinates under [@thm-ou-ch03-imported-rh] and [@ex-ou-first-two-ordinates-prime-certificate]. With the symmetric theta-tail integral $M(z)=\int_1^\infty\sum_{n\ge1}e^{-\pi n^2t}(t^{z/2}+t^{(1-z)/2})\,dt/t$, set $Q(t)=M(1/2+it)/M(1/2)$, $R=Q(a)$, $u=R\cos(2a)$, $v=R\sin(2a)$ and $k=Q(b)\sin b$. The reflection of $M$ follows from [Mellin reconstruction](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction).

Draw a fair common oscillator phase $\pm a$ after the references have been fixed. Multiply each preparation by this same unit complex phase factor. The first preparation then occupies $(R,0)$ or $(u,v)$ and the second $(R,0)$ or $(u,-v)$, with the real-axis point occurring at opposite clock signs. Use three simultaneous reference channels $A=(r,s)$, $B=(j,k+h)$, $C=(l,-k+w)$, with each drift coordinate at most $\eta=1/20$ in absolute value. Each report sorts all six squared Euclidean chords of the four points. The two separate exact report laws agree precisely when $s=0$, $h+w=0$ and $j=l$. The common reference chords cancel in the sorted-list $\ell^1$ distance.

For matched clock signs, measure the mean of the two list distances after allowing each report to move independently within the nonnegative sorted cone by an $\ell^1$ radius $\epsilon$. In this calibration the worst-case mean is $2(E-\epsilon)_+$, with $E=2v(k-\eta)-(R-u)\eta$ for reflection-preserving drift and $E=2v(k-\eta)-(3R-u)\eta$ for arbitrary shared drift. The ordinate boxes and $1-4t^2/121\le Q(t)\le1$ give $1.32<E<1.40$ and $1.22<E<1.302$, respectively. At the sharp radius both phase pairs can report their midpoints. An individual sign can lose separation sooner under asymmetric drift.

For a rational analogue, take $(R,u,v,k)=(1,5/13,12/13,4/5)$ with $A=0$, $B=(1/20,k)$, $C=(-1/20,-k)$. The anchor centroid vanishes and all three chord sums equal $407/50$. Nevertheless the two separate exact report laws have Wasserstein-1 distance $1/13$ with sorted-list $\ell^1$ cost. Independent trials are needed to estimate those laws. The detector, oscillator and Mellin transfer are additional instrument assumptions for this geometry. [Derivation and exact rational check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336413437)

## C.9.5 What does verified RH give for a smoothed prime remainder? {#readout-ou-rh-prime-smoothing-window}

The frozen theorem [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) proves Mathlib's $\mathrm{RiemannHypothesis}$. The [Fejér gap theorem in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) gives the frozen equivalence used here. Let $U$ denote its integrated Mangoldt remainder and $M$ its first Li mass. For each $0<c<1/48$ there is a threshold beyond which $U(x)\leq M\sqrt{x}-c(\log x)^2$ holds for every $x$. [Lean and Mathlib verification statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

Can a finite set of prime powers measure a geometric quantity sampled at every zero? Hold the second observer at the waist of one factor and move the first along a meridian of the other. Write $f(s)=\cos(\sqrt2 s)/\sqrt2-1/2$, $q(s)=2+1/f(s)$, $r_0=f(0)$ and $q_0=q(0)$. In the model with a common gauge kinetic coefficient, its value after the move divided by its initial value is $e^{-(q(s)-q_0)/2}q_0/q(s)$. Using [@thm-ou-ch03-imported-rh], set $s_\gamma=r_0\arctan(1/(2\gamma))$ at each positive zero ordinate $\gamma$. Subtract the ratio from one and sum over positive ordinates with multiplicity. Call the result $D$. As $\gamma$ increases, each deficit is of order $\gamma^{-2}$, which makes the sum convergent.

Put $v_\gamma=(1+\gamma^2)^{-1}$. Each deficit is analytic in $v_\gamma$ because $\sin^2(s_\gamma/r_0)=v_\gamma/(4-3v_\gamma)$ and the waist profile is even in $s$. Pairing the zeros of the completed function $\xi$ by opposite ordinate shows that the coefficient of degree $j-1$ in $-\partial_z\log\xi(1/2+\sqrt{1-z})$ is $\sum_{\gamma>0}v_\gamma^j$ for $j\ge1$. At $z=0$, prime powers supply these moments through the absolutely convergent series for $\zeta'/\zeta$ at $3/2$, together with the pole-canceling factors and the gamma factor of the completed function.

Shifting the expansion center to the right makes a finite prime cutoff practical. Set $a=\sqrt{400-401t}$ and expand each prime-power contribution at $s=1/2+a$ through degree $t^{134}$. All $604$ prime powers with $n\le4096$, the explicit archimedean and pole terms, and the known lower bound $14$ on the first positive ordinate give $0.0026395476766742848848<D<0.0026395476766742848878$. The discarded geometric orders contribute less than $3.58\times10^{-22}$ and the omitted prime powers less than $1.07\times10^{-21}$. This calculation also puts a scale on error amplification. In this normalization, if each retained $\Lambda(n)$ varies independently by at most $\epsilon$ in absolute value, the largest additional absolute error in the finite reading is approximately $0.01075058\,\epsilon$. The coefficient is the operator norm of this linear reading from the maximum input norm to the absolute output value. [Paired zeros, finite prime powers and interval computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7355539516)

The same zero ordinates can serve as a scale for comparing freely falling rulers. On the initial double-waist slice take vanishing extrinsic curvature and gauge electric fields. Use the frame connections on the two factors for the magnetic fields, and take the initial spatial stress of the other matter to be isotropic. Write $q=q(s_\gamma)$. The initial length acceleration of an angular unit ruler relative to a meridional one is $T_c(q)=ca(q)-b(q)$, where $a(q)=q^4/4-q^2$ and $b(q)=q^2/2-q$. All rulers share one gauge coefficient $c>0$ in gravitational units. At high zeros, $q-q_0\sim\sqrt2/(8\gamma^2)$. For the absolute readings to have a finite sum over all positive ordinates, each term must tend to zero. This selects $c_0=b(q_0)/a(q_0)$ uniquely. The resulting terms decay as $\gamma^{-2}$, which is summable by the zero counting law.

Zero the instrument at the waist and its reading becomes $S_c(\gamma)=T_c(q)-T_c(q_0)$. Every coefficient now gives a finite absolute sum. Weighting each zero by $\gamma$ requires the term linear in $q-q_0$ to vanish, since the reciprocals of the positive ordinates have divergent sum. This selects $c_f=b'(q_0)/a'(q_0)$ uniquely. With weights $\gamma^p$, the same choice applies for $1\le p<3$. At that calibration the quadratic coefficient in $q-q_0$ is positive and the centered readings decay as $\gamma^{-4}$. For $p\ge3$, no constant coefficient yields a finite weighted absolute sum. Under the two respective calibrations, the unweighted raw total is approximately $0.01748586650878248$ and the unweighted centered total is approximately $9.50033606253056\times10^{-7}$. The choice between coefficients depends on the instrument's baseline and weighting even though the arithmetic spectrum is the same. With an unknown constant baseline and absolute error at most $\epsilon$ per reading, let the range of $a(q)$ in the window be $R$. The slope measured from its two extremes has sharp worst-case absolute error $2\epsilon/R$. On high windows $[T,2T]$ this error gain grows as $T^2$. [Initial tides and independent computations from finite prime powers and the completed function](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356630248)

`ARGUED` Put $L=\log x$ and sample a real shift $S$ of mean zero and variance $v$ in an observation window with $|S|\leq h$. Whenever $L-h$ exceeds the logarithm of the threshold, we have

$$
\mathbb E\,U(e^{L+S})\ \leq\
M e^{L/2}\mathbb E e^{S/2}-c(L^2+v).
$$

This follows by averaging the pointwise inequality against a positive probability kernel. The smoothed main term retains the exponential moment, and the averaged quadratic gap includes a variance correction. For two independent bounded centered shifts, the exponential moments multiply and the variances add. Reusing the same fair sign for shifts $\pm a,\pm b$ gives composite exponential moment $\cosh((a+b)/2)$ and variance $(a+b)^2$. With independent signs the two quantities are $\cosh(a/2)\cosh(b/2)$ and $a^2+b^2$. Identifying a path clock offset with $S$ is an additional instrument assumption. For a cubic pointer prepared with tetrahedral symmetry, averaging across heights raises the sharp inverse error gain by a factor of about $14.01458$ in the specified positive-weight experiment. [Pointer calibration and its prime-power calculation](appendix-a-native-haar-moment-denominators.md#ou-native-cubic-prime-averaging)

**Two calibrated readings with ordinate error (`ARGUED`).** By the [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), conjugate zeros $1/2\pm i\gamma$ contribute the paired weight $2/(\gamma^2+1/4)$. Count each positive ordinate with multiplicity. Move it to a positive real height $f(\gamma)$, carrying its original weight $2/(\gamma^2+1/4)$, with $|f(\gamma)-\gamma|\leq\pi/[3\log\max(2,\gamma)]$. In the explicit zero sum for the normalized deficit $M-e^{-t/2}U(e^t)$, replace $\cos(t\gamma)$ by $\cos(tf(\gamma))$. For fixed $h>0$, average the two readings at $t=y\pm hye^{-y/2}$ using the same reconstructed heights.

At the center $y$, every phase from heights at or below $e^{y/3}$ can reach a multiple of $2\pi$. At $\gamma=e^{y/3+u}$ with $u>0$, the allowed phase shift falls short of half a turn by $\delta=\pi u/(y/3+u)$. The residual cost has angular mean $(\delta-\sin\delta)/\pi$, which vanishes cubically as $\delta$ tends to zero. The weighted zero count gives the leading coefficient $\frac{3\pi}{2}\int_0^\infty u^3e^{-u}\,du=9\pi$. The infimum of the averaged deficit is asymptotic to $9\pi e^{-y/3}/y^2$ in each sufficiently late unit window $[Y,Y+1]$ outside a set of length $O(Y^8e^{-Y/3})$ determined by the original spectrum. [Derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365494068)

<a id="ou-composable-prime-windows"></a>[Composable smoothing windows](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)

<a id="ou-local-prime-power-recovery"></a>[Recovering prime powers from local second differences](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

<a id="ou-prime-power-jump-clock"></a>[The prime-power jump clock](ch03-s04-s09-s01-prime-jump-calibration.md#jump-prime-power-clock)

### C.9.5.4 Can a critical-line zero be a null of an independently subdivisible clock? {#ou-rh-null-independent-clock}

`ARGUED` Choose an actual nontrivial zero $1/2+i\gamma$ with $\gamma>0$. Verified RH places all nontrivial zeros on this line. Interpreting the zero as complete extinction of a geometric clock at frequency $\gamma$ adds a prediction that independent composition can test. Let $\phi(\xi)=\mathbb E e^{i\xi X}$ be the characteristic function of the full route's real displacement, of variance $V<\infty$. Suppose the route admits a subdivision into $n$ independent, identically distributed, finite-variance increments for every positive integer $n$. Then at every real frequency,

$$
|\phi(\xi)|\ge \exp(-V\xi^2/2).
$$

Each increment has variance $V/n$. Centering an increment changes only the phase of its characteristic function. From $\cos u\ge1-u^2/2$, the modulus of the increment's characteristic function is at least $1-V\xi^2/(2n)$. Take the $n$th power for sufficiently large $n$ that this lower bound is positive, then let $n$ tend to infinity. A Gaussian clock attains equality at every frequency. For a measured amplitude upper bound $0<\eta<1$, the model requires $V\ge2\log(1/\eta)/\gamma^2$. Complete extinction excludes arbitrary independent subdivision at finite variance.

`ARGUED` If only a specified subdivision into $n$ increments is required, complete extinction has a sharper cost. When $\phi(\gamma)=0$, the characteristic function of each increment also vanishes at that frequency. For every real $u$, $\cos u\ge\pi/4-u^2/\pi$. The difference is even. It decreases on $[0,\pi/2]$ by $\sin u\ge2u/\pi$ and increases on $[\pi/2,\infty)$, with minimum zero. Apply this inequality to each centered increment and take expectations to get

$$
n\le\frac{4V\gamma^2}{\pi^2}.
$$

Independent increments taking $\pm\pi/(2\gamma)$ with equal probabilities attain equality. Calibrating a frequency with a zeta zero and requiring a detector null at that frequency thus have different experimental consequences.

`ARGUED` Two prescribed nulls of the same increment strengthen the variance bound. Take $0<\gamma<\lambda$ and set $r=\lambda/\gamma$, $a=\pi/2$ and $c=4/\pi-1$. If the full route of variance $V$ sums $n$ independent, identically distributed increments, and its characteristic function vanishes at both $\gamma$ and $\lambda$, then

$$
\frac{V}{n}\ \ge\ \frac{a^2}{\gamma^2}
+\frac{c}{\lambda^2}\cos^2(ar).
$$

Center one increment and scale it by $\gamma$ to get $U$, so $\mathbb E\cos U=\mathbb E\cos(rU)=0$. Put $h(u)=u^2-a^2+2a\cos u$. The quadratic minorant above admits a stability estimate $h(u)\ge c(|u|-a)^2$. By evenness take $u\ge0$. For $u\ge a$, integrate $h'(u)\ge2(u-a)$ from $a$. For $0\le u<a$, put $y=a-u$. Then $h(u)/y^2=1-2a(y-\sin y)/y^2$. The function $(y-\sin y)/y^2$ increases on $(0,a]$, since its derivative has the sign of $2\tan(y/2)-y\ge0$. The ratio at $y=a$ equals $c$, proving optimality of the constant in this radial quadratic estimate.

The Lipschitz bound for cosine gives $|\cos(ar)|\le r\,\mathbb E||U|-a|\le r\sqrt{\mathbb E(|U|-a)^2}$. Substitute this into $\gamma^2 V/n-a^2=\mathbb E h(U)$ to obtain the result.

`CERT` At the first two positive zero ordinates, interval evaluation from their indices gives a single-frequency lower bound of about $0.01234994$ and a two-frequency lower bound above $0.01264672$, improving the necessary variance by over $2.40\%$ relative to the single-frequency bound.

`ARGUED` The extra term vanishes exactly at odd integer ratios $r$, where the symmetric two-point law attaining the single-frequency bound also nulls the second frequency.

### C.9.5.5 Which increments minimize variance at the first two positive zero ordinates? {#ou-two-ordinate-null-optimum}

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

### C.9.5.6 Can two orthogonal legs supply nulls at different frequencies? {#ou-orthogonal-leg-null-allocation}

`ARGUED` On a spherical right triangle set $t(a)=-\log\cos a$, so the direct arc's $t$ is the sum on the two legs. Suppose displacement variances are allocated in proportion to $t$ and the legs are independent. Allow their displacement laws to differ. Write $p\in[1/2,1)$ for the longer leg's share of the variance. For the first two zero frequencies retain $v_1=(\pi/(2\gamma))^2$, $v_2=(\pi/(2\lambda))^2$ and $v_{12}=C/\gamma^2$. For this prescribed triangle the least total variance for the broken route to null both frequencies is

$$
V_{\min}(p)=\min\left\{\frac{v_{12}}{p},\
\max\left(\frac{v_1}{p},\frac{v_2}{1-p}\right)\right\}.
$$

Each null frequency must annul at least one increment characteristic function. If one leg supplies both nulls, giving them to the larger share minimizes the total variance requirement. If each leg supplies one null, assigning the larger need to the larger share minimizes it because $v_1>v_2$. The symmetric two-point law for one null and the three-point law for both attain these requirements. Any spare variance on a leg can be filled by an independent centered Gaussian displacement, preserving its nulls. Both allocation bounds are therefore attainable.

`ARGUED` For a larger share below $v_{12}/(v_{12}+v_2)\simeq0.758995$, assigning one frequency to each leg is optimal. Above this share, assigning both to one leg is optimal. At equal shares $V_{\min}(1/2)=2v_1\simeq0.02469989$. Requiring the two legs to be identically distributed raises the minimum to $2v_{12}\simeq0.03516680$. A direct-arc increment drawn from the convolution of the leg laws then matches the entire broken-route reading on this triangle. A common observation rule depending only on arc length across all triangles requires additional consistency.

### C.9.5.7 How can intermediate readings identify a clock with one shared displacement? {#ou-coherent-null-clock-rigidity}

`ARGUED` Parametrize by additive geometric time $t=-\log\cos a$ and fix a terminal time $T>0$. Let $X_0=0$ and suppose the real process $X_t$ is centered with stationary increments and finite second moments. Write $v(t)=\mathbb E X_t^2$. For $0<p<1$ the mean squared deviation of the intermediate reading from linear interpolation is exactly

$$
\mathbb E(X_{pT}-pX_T)^2=(1-p)v(pT)+p\,v((1-p)T)-p(1-p)v(T).
$$

Stationarity of the increments gives $\mathbb E(X_T-X_{pT})^2=v((1-p)T)$. Expanding this square determines the covariance needed in the identity. If $v(t)=(t/T)^2v(T)$ for every time in $[0,T]$, the right side vanishes. Thus $X_{pT}=pX_T$ almost surely for each fixed $p$. On every prescribed finite partition all increments share one random variable. Conversely this shared displacement gives the quadratic variance law. If the two interior-duration variances differ from this quadratic law anchored at the true $v(T)$ by at most $\epsilon_1,\epsilon_2$, the mean squared deviation is at most $(1-p)\epsilon_1+p\epsilon_2$. For the linear variance law $v(t)=(t/T)v(T)$ the same mean squared deviation is $p(1-p)v(T)$.

`ARGUED` Choose the three-point law with optimal simultaneous nulls for $X_T$. The shared displacement has characteristic function $\phi_t(\xi)=\phi_T((t/T)\xi)$, giving the two trackable null frequencies $T\gamma/t$ and $T\lambda/t$ at duration $t>0$. Every prescribed partition gives the same total displacement, and its intermediate increments exhibit testable perfect correlation. Choosing the Riemann zero ordinates as terminal calibration frequencies is the observation assumption here.

<a id="ou-prime-readout-clock-identification"></a>[When can one complete prime reading calibrate the whole clock?](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-identification)

<a id="ou-mangoldt-probe-stability"></a>[At which weights is recovery from the prime-power reading stable?](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mangoldt-probe-stability)

### C.9.5.10 Can imperfect orthogonal composition identify an exact limiting law? {#ou-prime-observed-refinement}

`ARGUED` Retain geometric time $t=-\log\cos a$. On a fixed finite time interval take centered displacement laws $K_t$ with $K_0=\delta_0$ and $\operatorname{Var}(K_t)\le Dt$. Fix a Gaussian resolution kernel $G$ of positive variance. Use the [two calibrated prime probes](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mangoldt-probe-stability) to compare a direct arc with two independent orthogonal legs on the same triangle. Write the smoothed defect as $f_{s,t}=G*(K_{s+t}-K_s*K_t)$. Suppose that for all triangles in the interval and some $q>1$ the observations satisfy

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

#### C.9.5.10.1 Gaussian tail bound for a finite bandwidth {#ou-prime-band-gaussian-tail}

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

#### C.9.5.10.2 Interpolation and aliasing on a finite frequency grid {#ou-prime-frequency-grid}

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

#### C.9.5.10.3 Precision and trial counts for paired samples {#ou-prime-paired-trials}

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

#### C.9.5.10.4 Undetectable discrepancies at fixed and subcritical bandwidths {#ou-prime-band-invisibility}

`ARGUED` For any fixed bandwidth $B>0$, exact agreement of the two routes at every frequency in the band on every triangle can leave the full refinement limit ambiguous. Take the even probability density $p(x)$ proportional to $(\sin x/x)^4$, using the continuous value at zero. It has finite variance $v$. Since $\sin x/x$ is the characteristic function of the uniform law on $[-1,1]$, the Fourier transform of its fourth power is supported on $[-4,4]$. Choose $\ell>B+4$, $0<\eta<1$ and reference duration $T>0$. For $0<t\le T$ define a jump density by

$$
p_t(x)=p(x)\left[1+\eta\cos(\pi\log_2(t/T))\cos(\ell x)\right].
$$

These nonnegative densities all have characteristic function $\widehat p$ on $[-B,B]$ because both shifted copies from cosine modulation lie outside the band. Consequently they are normalized, centered and have equal variance. Let $K_t$ be a compound Poisson displacement with a Poisson count of mean $t$ and jump density $p_t$, and take $K_0=\delta_0$. Its variance is $tv$. Its multiplier on the band is $\exp[t(\widehat p(\xi)-1)]$, so band readings compose exactly under all independent orthogonal splits. Changing the prime weights preserves this in-band equality.

At frequency $\ell$, however, $\widehat p_t(\ell)=\eta\cos(\pi\log_2(t/T))/2$. Under independent repetition of $2^j$ increments of duration $T/2^j$, the odd and even subsequences each give a fixed compound Poisson law. Their amplitudes at $\ell$ differ by $2e^{-T}\sinh(T\eta/2)$. Gaussian resolution multiplies this difference by the strictly positive $e^{-g\ell^2/2}$. Frequency continuity also gives a difference on a neighboring band. The change at inaccessible frequencies is compatible with the linear variance bound on every leg.

`ARGUED` There is also a constraint on the leading bandwidth coefficient. Let $q>1$ and suppose an instrument of duration $h$ observes up to $B(h)=\kappa\sqrt{\log(T/h)}$, with $0<\kappa<\sqrt{2(q-1)/g}$. There is a centered clock of variance linear in time whose triangle readings compose exactly on every accessible band, although its full smoothed local error fails to be $O(h^q)$.

Replace the carrier in the preceding construction by $\ell(t)=B(t)+5$, retaining the coefficient $\eta\cos(\pi\log_2(t/T))$. For $h=s+t$, the inequality $B(s),B(t)\ge B(h)$ places all three modulation terms outside $[-B(h),B(h)]$, so the two prime probes agree across the whole observed band. Now take $h=T/2^j$ and compare it with two legs of duration $h/2$. Adjacent carriers approach one another while the modulation signs are opposite. Since $\widehat p(0)=1$ and $\widehat p$ is continuous, choose a fixed $\rho>0$ such that on $|\xi-\ell(h)|\le\rho$, for all sufficiently large $j$, both positive-carrier copies $\widehat p(\xi-\ell(h))$ and $\widehat p(\xi-\ell(h/2))$ are at least $1/2$. The negative-carrier copies vanish there. The two real compound Poisson exponents differ by at least $\eta h/2$ in absolute value and both lie in $[-2h,0]$. The absolute difference of the unsmoothed multipliers is therefore at least $e^{-2h}\eta h/2$.

Plancherel on this fixed-width interval bounds the smoothed error below by a constant times $h\exp[-g(B(h)+5+\rho)^2/2]$. Along the dyadic sequence as $h\downarrow0$, the ratio of this lower bound to $h^q$ diverges because $1+g\kappa^2/2<q$. Together with the sufficient bandwidth bound, a leading coefficient above $\sqrt{2(q-1)/g}$ suffices to transfer the error order, while a smaller one cannot guarantee it uniformly. The equality case can depend on lower-order terms.

#### C.9.5.10.5 Critical bandwidth and the sharp band-edge error rate {#ou-prime-critical-band-edge}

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

#### C.9.5.10.6 How many split points test one orthogonal step against two? {#ou-split-fraction-resolution}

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

`ARGUED` How can the two clock-time ratios be realized on the same direct arc? In the [spherical right triangle used in the calibration](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-identification), let $c$ be the direct arc length and $a,b$ the leg lengths. Then $\cos c=\cos a\cos b=e^{-h}$. Choose both leg cosines equal to $e^{-h/2}$ for the equal split, and choose $e^{-h/3},e^{-2h/3}$ for the $1:2$ split. Both endpoint pairs have spherical distance $c$, so a rotation can align their corresponding endpoints. Since $\arccos(e^{-u})\sim\sqrt{2u}$, the latter arc-length ratio $a:b$ tends to $1:\sqrt2$ as $h\downarrow0$. A finite example at $h=\log64$ gives rational leg cosines $(1/8,1/8)$ and $(1/4,1/16)$, both with product $1/64$. Semicircle timing uses the mirrored equal split to test the two bend directions. Here the same direction-independent displacement law $K_t$ assigns them a common reading. The discrete gate example $1\to k\to-j$ in §38.18 uses arcs of length $\pi/2$. In the present clock, approaching that length sends $t=-\log\cos a$ to infinity.

- <a id="ou-order-erased-spinor-gap"></a>[Can one clock-only spinor fit both orders of the legs?](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-order-erased-spinor-gap)
- <a id="ou-native-random-clock-moments"></a>[How do shared-endpoint readings recover the endpoint law and its coupling to displacement?](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-random-clock-moments)
- <a id="ou-bilateral-gate-shared-inputs"></a>[Which native or rational inputs identify a random bilateral gate?](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-bilateral-gate-shared-inputs)

## C.9.6 Signed zero readings under frame rotation {#readout-calibration-ou-right-spectral-orientations}

`MODEL` A controlled change in the orientation distribution recovers signed arithmetic information that a uniform right-corner scan erases. Use the reference connection and its real loop integral $J$ for the ordered right-angle comparison, retaining a rotation label $U=J/L$. Under uniform orientations $U$ is uniform on $[-1,1]$. Draw an ordinate from the full Poisson spectrum independently of the frame and put $z=\lambda L>0$. With a tunable calibration $\lambda$ record the complex mean of $e^{izU\Gamma}$. In a second scan reweight the frame by $1+\eta U$ for fixed $0<|\eta|\leq1$, which is nonnegative and has uniform-frame mean one. Denote the uniform and tilted means by $G_0(z)$ and $G_\eta(z)$. Writing $F(t)=\mathbb E e^{it\Gamma}$ gives

$$
G_0(z)=\frac1z\int_0^z\Re F(t)\,dt,\qquad \Im G_\eta(z)=\frac{\eta}{z^2}\int_0^z t\,\Im F(t)\,dt.
$$

Uniform frames therefore identify $\Re F$ by differentiating $zG_0(z)$. They cannot distinguish the spectral law from its sign reflection. The tilt gives $\Im F(z)=(z^2\Im G_\eta(z))'/(\eta z)$. This recovers the complete characteristic function whenever the scans cover every positive $z$. Continuity suffices for these integral inversions. An instrument that reports absolute distance can also recover a signed clock law on $[-S,S]$ using the support midpoint $0$ as the first origin and $a>0$ as the second. If each distance law has total variation error at most $\eta$, the sharp worst-case gain is $2\lceil S/a\rceil-1$. [Reflection argument and transport bounds for two origins](appendix-c.md#ou-appc-folded-clock-origins)

Near zero, [the full-spectrum cusp for the Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $1-G_0(z)=(A/4)z[\log(1/z)+B+1/2]+O(z^2\log^2(1/z))$. The paired-ordinate derivative $\mu$ gives $\Im G_\eta(z)=\eta\mu z/3+o(z)$. These conclusions compare the same geometric angle and the same signed spectral law. The observation uses calibrated frame labels and a real lift of the geometric phase. The orientation bias supplies sign information.

`MODEL / ARGUED` Can an instrument that forgets the exposure order in each pair recover the sign of a zero ordinate and identify a route? On the round waist of the unit three-sphere, go from $(e_1+e_3)/\sqrt2$ to $\cos C\,e_2-\sin C\,e_3$ with $0<C<\pi/4$. The great-circle routes via $e_3$ and via $e_1,e_2$ have equal length and are traversed at equal speed. Parallel transport of the respective initial tangents gives orthogonal endpoint directions $u_1,u_2$. Add the same unit normal $n$ to the preparation so the transported pointers arrive as $(n+u_j)/\sqrt2$. Read them directly in the first setting. For the second, use one proper endpoint rotation to set the transverse angles in the ordered frame $(u_1,u_2)$ to $(\pi/2-a)/4$ and $\pi/2+(\pi/2+a)/4$, where $a=2\arcsin(1/19)$. Both squared projections onto $n$ rise from $1/2$ to $21/40$. This preparation preserves the inner product of the two pointers, so one proper rotation realizes it.

Use [@thm-ou-ch03-imported-rh] for the critical-line input and hold one ordinate from $\pm\gamma_1,\pm\gamma_2$ fixed throughout the record. At each prime $p$ add $\alpha+\gamma\log p$ to the transverse angle to obtain $\theta$ and set $x_p=4(\alpha+\gamma\log p)$. The unknown mounting angle $\alpha$ is common to the record. Expose at $\theta\pm\lambda$ with $\cos(4\lambda)=4/5$. Transform each throat reading $F(\theta')=1/2+|\cos\theta'\sin\theta'|$ to $1-8(F-1/2)^2$, average the two values, and divide by $4/5$. The two settings give $\cos x_p$ and $\cos(x_p+\pi/2\mp a)$. Keep the setting labels and the prime labels $2,71,73,157$. Both readings at one prime can fail arbitrarily. With absolute error at most $0.02595$ in each other decoded cosine, the route and signed ordinate are unique even if the fits choose different mounting angles. The first ambiguity requires error between $0.02595$ and $0.02597$. Both fits use the same ordinate of magnitude $\gamma_2$ and share the honest primes $2$ and $157$. With three primes the fits can share just one honest prime and agree exactly in both settings there. [Four-prime calculation, error bound, and collision construction](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363961150)

`MODEL / ARGUED` The same mountings can be used to compare Mellin phases. Dilate the probe $\mathbf 1_{(0,1)}$ by $A$ with amplitude factor $A^{-1/2}$. At $\rho=1/2+i\gamma$ the ratio to the original Mellin response is $A^{i\gamma}$. Assume the instrument coherently adds its argument to the transverse angle. At $k=1,3,5,7$, use $A=2^k$ in the first setting and $A=2^{-k}$ in both settings. Subtract each reciprocal fourth-harmonic phase from the positive-dilation fourth-harmonic phase. The differences are $2\pi k(h+\delta)+q$ and that same value minus $\pi/2\mp a$, with $h=4\gamma\log 2/\pi$, constant intercept $q$, and drift $\delta$ in turns per exponent. An arbitrary phase common to all three arms at an exponent cancels. Keep the $28$ labeled circular distances among the eight phase differences. [Interval certificate for the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

Allow each fit one arbitrary failed exponent, with decoded fourth-harmonic errors of at most $E$ radians per arm elsewhere. Two fits share at least two honest exponents. The mounting offset separates the routes for $E<a/2$, the sharp condition for route recovery alone. With shared drift, the smallest spectral residual over exponent gaps $2,4,6$ is $g=2(h_1+h_2)-62$ turns, and the first spectral collision is at $E=\pi g/4\approx0.04294$ radians. If each fit can choose a drift of magnitude at most $0.013$ turns per exponent, opposite drifts can close $0.052$ turns across the gap of two, lowering the threshold to about $0.002098$ radians. Thus at $E=0.003$ radians, shared drift gives both the route and the signed ordinate, while separate fits on the same route at $\gamma_1$ and $-\gamma_2$ can give the same distances. [Phase-distance error bounds and collision construction](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368839186)

**Quadratic drift in five readout blocks.** Keep the two calibrated settings and one fixed signed ordinate. At labeled times $t=-2,-1,0,1,2$, use exponents $1,7,4,7,1$. In turns, let $P,R,S$ be the fourth-harmonic phases of the positive arm and the two reciprocal arms. Take $b$ to be the representative of $S-R$ in $[-1/2,1/2)$ and report $\operatorname{sgn}(b)(P-R)$ modulo one and $|b|$. For $0<|b|<1/2$, simultaneous rotations and reflections preserve these readings. With $\alpha=a/(2\pi)$, the ideal second coordinate is $1/4\mp\alpha$ and the first is $kh+q_0+\omega t+ct^2$ modulo one. Each fit has a free intercept $q_0$ and allows one arbitrary failed block. In every other block each arm has circular error at most $e$, and each transmitted quotient coordinate has error at most $\varepsilon$. For $T=e+\varepsilon/2\le\alpha/2$, the total error in each coordinate is at most $2T$.

On the same route, compare $+\gamma_1$ with $-\gamma_2$. Give the fits equal slopes and let the first quadratic coefficient exceed the second by $0.004$ turns per block squared. On the common honest blocks at times $-2,0,2$, both outer relative phases lie $3\beta-0.016$ turns below the center, where $\beta=h_1+h_2-31$. Adjust the intercepts to center that arc at zero and report the phase midpoints of the two fits. Give each fit a different failed block among the two remaining blocks to complete the same report. This uses $T=(3\beta-0.016)/8\approx0.00825085$ turns, below the route-tag threshold $\alpha/2\approx0.00838045$ turns. At the same constant subluminal speed in a common ultrastatic metric, the routes have equal coordinate and proper travel times. An observer keeping the endpoints, times and squared projection shares in the two settings cannot distinguish the routes. [Quadratic-drift bounds and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7374928922)

`ARGUED` Do the Riemann zeros supply a right angle between consecutive steps? Use the Cayley phase $z_\gamma=(\rho-1)/\rho$ of the chapter's frozen criterion, where $\rho=1/2+i\gamma$. Since $\Re\rho=1/2$, every $z_\gamma$ lies on the unit circle. Take each positive ordinate with multiplicity and record $V_n=(1-z_\gamma^n)_{\gamma>0}$ with the real inner product on complex coordinates. Pairing conjugate zeros identifies the classical Li coefficient as $\lambda_n=\|V_n\|^2$. On the unit circle $|1-z^n|\le n|1-z|$, and $\lambda_1=\sum_{\gamma>0}|\rho|^{-2}=M/2$, with $M$ the mass in the chapter's Fejér bound. Thus these vectors have finite squared norm. The Guinand–Weil explicit formula also gives the Li coefficients an arithmetic expression. [Bombieri and Lagarias](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

The first step is $V_1$ and the second increment has coordinates $z_\gamma(1-z_\gamma)$. The steps have equal length. Their angle $\psi$ satisfies

$$
2\cos\psi=\frac{\lambda_2}{\lambda_1}-2,\qquad
4\lambda_1-\lambda_2=\sum_{\gamma>0}|\rho|^{-4}.
$$

Expand $|1+z_\gamma|^2=4-|\rho|^{-2}$ term by term to get the second identity. The first positive ordinate $\gamma_1>14$ puts the ratio $\lambda_2/\lambda_1$ strictly between $4-(1/4+\gamma_1^2)^{-1}$ and $4$. Evaluation from the completed $\xi$ function gives a ratio of about $3.9984$ and an angle between $2^\circ$ and $3^\circ$. In this spectral readout two advances of the same Cayley phase meet at an acute angle. Interpreting them as two physically orthogonal operations requires a map from geometric frames to the spectral increments. [First zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

`ARGUED` How can the squared displacements $\lambda_n=\|V_n-V_0\|^2$ from a common origin resolve individual zeros? Each consecutive increment has squared length $\|V_{n+1}-V_n\|^2=\lambda_1$, since each coordinate of $V_{n+1}-V_n$ differs from the corresponding coordinate of $V_1$ by the unit factor $z_\gamma^n$. Let $\theta_\gamma=\arg z_\gamma\in(0,\pi)$. Place mass $m_\gamma/(2\lambda_1|\rho|^2)$ at each of $\pm\theta_\gamma$, where $m_\gamma$ is the multiplicity, and list each distinct positive ordinate once. This gives a symmetric probability measure $\mu$. Take $\lambda_0=0,\ t_0=1$. For $n\ge1$ the cosine addition formula gives

$$
t_n=\frac{\lambda_{n+1}-2\lambda_n+\lambda_{n-1}}{2\lambda_1}
=\int\cos(n\phi)\,d\mu(\phi).
$$

At a test angle $\theta\in(0,\pi)$ form the following reading from the first $N$ Li coefficients $\lambda_1,\ldots,\lambda_N$.

$$
A_N(\theta)=\frac{1+2\sum_{n=1}^{N-1}(1-n/N)t_n\cos(n\theta)}{N}.
$$

It integrates the squared modulus of the geometric sum $N^{-1}\sum_{j=0}^{N-1}e^{ij(\phi-\theta)}$ against $\mu$. The integrand equals one at $\phi=\theta$, tends to zero elsewhere, and is bounded by one. Hence $A_N(\theta)\to\mu(\{\theta\})$. At a positive-mass angle the ordinate is $\gamma=\tfrac12\cot(\theta/2)$ and its multiplicity is $2\lambda_1(1/4+\gamma^2)\mu(\{\theta\})$. The Li coefficients thus give both the preceding two-step angle and, with the full sequence available, the individual zeros with multiplicity.

The finite window has a checkable error bound. If every other support point has circular distance at least $\delta>0$ from the test angle, the sine quotient for the geometric sum gives $0\le A_N(\theta)-\mu(\{\theta\})\le(1-\mu(\{\theta\}))/(N^2\sin^2(\delta/2))$. If every nonconstant normalized moment also has absolute measurement error at most $\epsilon$, the additional window error is less than $\epsilon$ for $\epsilon>0$. The Cayley angles of high zeros accumulate at zero, so the angular resolution required depends on the target.

`ARGUED` If one direct spectral reading has this Cayley angle law $\mu$, can it equal the sum of two independent, identically distributed, direction-symmetric half-step phases? Addition on the circle is modulo $2\pi$, so the requirement is $\mu=\nu*\nu$ with $\nu$ invariant under sign reversal. All the mass of $\mu$ lies on countably many nonzero angles. Zero angle is only an accumulation point and $\mu(\{0\})=0$. If the atoms of $\nu$ have total mass $a$, the atoms of its convolution square have total mass exactly $a^2$. Indeed, convolution of an atomless component with any probability measure stays atomless. The required $\nu$ would therefore be purely atomic. Any positive-mass atom $x$ would have $\nu(\{-x\})=\nu(\{x\})>0$ by symmetry, forcing $(\nu*\nu)(\{0\})>0$, a contradiction.

The zero-angle test also applies to independently drawn identically distributed half-steps added with opposite signs, since two copies of the same atom can cancel. If both steps retain the same spectral label, draw $\Theta\sim\mu$ and take $\Theta/2$ twice. Each marginal reading is symmetric and the sum equals $\Theta$ exactly. A two-step apparatus can thus reproduce the entire circular law by using memory. Matching individual durations or a single harmonic mean supplies less information than the asserted distributional identity.

<a id="ou-cayley-independent-factor-obstruction"></a>

`ARGUED` Can two independent half-steps with different, possibly asymmetric laws reproduce one Cayley reading? Keep the circular law normalized by the Li coefficient above. Its support consists of the phases $\pm\theta_\gamma$ and their limit point $0$. Its only accumulation point is $0$, because a bounded height contains only finitely many nontrivial zeros and $\theta_\gamma\to0$ as $\gamma\to\infty$. This support property already restricts independent decompositions.

Let the closed supports of two independent increments on the circle be $A,B$. The support of their sum is exactly $A+B$. For any $a\in A,b\in B$ and any neighborhood of $a+b$, take neighborhoods of $a,b$ small enough that their sum lies inside it. Independence gives positive probability to the pair. The converse follows because $A+B$ is compact and contains the sum almost surely. If $A+B$ is the infinite support above, at least one factor support is infinite. Suppose it is $A$, and choose an accumulation point $a_*$ of $A$. Every $b\in B$ gives an accumulation point $a_*+b$ of $A+B$. Uniqueness of the accumulation point forces all $b$ to coincide. Thus every exact independent two-step model has one deterministic phase and the other law is determined up to a fixed rotation. The argument uses only support and allows multiple zeros. An apparatus that gives both stages genuine phase fluctuations needs dependence between the stages to realize this law.

With unknown marginals, this obstruction needs the complete law. [The finite-factor analysis](appendix-d.md#ou-cayley-finite-unknown-factors) shows that every finite complex-harmonic prefix admits two symmetric non-Dirac independent factors. If both actual factors instead have a calibrated rotation-invariant spread $1-|\mathbb E e^{iX}|\ge\kappa>0$, some finite horizon has a positive noise gap, also for cosine-only observations. Exact finite feasibility is a pair of positive semidefinite Toeplitz constraints with coordinatewise products of moments. At $\kappa=1/500$ the first harmonic already has gap greater than $56843/39250000$, so per-hypothesis error at most $0.0007$ leaves disjoint reports. For arbitrary smaller calibration, the proof separates compactness existence from an effective search supplied with certified zero counts, finite ordinates and moment intervals. The following principal-half-angle experiments specify both marginals and therefore answer a more calibrated question.

`ARGUED` When both half-steps are calibrated to the principal half-angle $\Theta/2$, how many readings return exactly to zero after erasing the label and redrawing independently? Write $p_\gamma=m_\gamma/(\lambda_1|\rho|^2)$ for the combined probability of the two signs. Two independent half-angles sum to zero exactly when they came from the same ordinate with opposite signs. Principal half-angles lie in $(-\pi/2,\pi/2)$, so wrapping gives no additional cancellations. The zero-angle probability is

$$
P_0=\tfrac12\sum_{\gamma>0}p_\gamma^2
\ \ge\ \frac{1}{2\lambda_1^2(1/4+\gamma_1^2)^2}>\frac1{50}.
$$

The last step uses only $\lambda_1<0.024$ and $\gamma_1<14.2$, giving the first pair total probability $p_{\gamma_1}>1/5$. Retaining the same label and sign on both half-steps gives total angle $\Theta$, whose zero-angle probability is zero. Thus the two total-phase laws have total variation distance at least $P_0$. An instrument with finite angular resolution can compare frequencies in $[-h,h]$. As $h\downarrow0$ the difference between the two ideal window probabilities tends to $P_0$. Assigning that difference to a particular finite width requires controlling the weight of the high zeros inside the window.

`CERT` Retention of the same label on two half-steps can be tested at fixed angular resolution. Record whether the total phase lies in a window centered at zero with half-width $0.0005$ radians. Allow a circular distance error of at most $0.000002$ radians in the final phase. For the two preparations specified here, independent redraws hit the window at least one percentage point more often than shared labels.

Let $\widehat\gamma_j$ be the $j$th positive ordinate in Odlyzko's table, with stated accuracy $3\times10^{-9}$. Put $w_j=[0.023096(1/4+(\widehat\gamma_j+3\times10^{-9})^2)]^{-1}$. This bounds the combined mass of both signs of entry $j$ from below since $\lambda_1<0.023096$. The first $1500$ ordinates are distinct and below $1981$, so each Cayley angle exceeds $0.000502$. With a shared label these readings stay outside the window even under the largest allowed shift toward zero. With independent redraws, opposite signs of the same entry among the first eight always hit. Rounding each $w_j$ down to a multiple of $10^{-12}$ gives the following hit probability bounds:

$$
P_{\rm shared}\le 1-\sum_{j=1}^{1500}w_j<0.023501,\qquad
P_{\rm independent}\ge \tfrac12\sum_{j=1}^{8}w_j^2>0.033570 .
$$

The first bound allows every remaining zero to hit, and the second uses only known cancellation events. Both inequalities also cover systematic shifts within the stated error budget. [Odlyzko's zero table and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

`CERT` How many independently prepared runs suffice to distinguish the two predictions in this window experiment? Draw fresh labels for each run, retain the angular error bound above, and let $M$ count the hits. In $3000$ runs classify $M\ge85$ as independent redrawing on the two legs and any smaller count as retention of one label. The two misclassification probabilities are below $0.0490$ for classifying retention as redrawing and $0.0473$ for classifying redrawing as retention. With $5898$ runs and the decision rule $M\ge167$ for redrawing, the respective bounds drop to $0.00970$ and $0.00997$.

Independence is required across preparations of zero labels. The instrument's angular errors may be correlated across runs as long as each satisfies the stated bound. Under retention, a hit must come from a label outside the first $1500$ entries. Under redrawing, choosing opposite signs of the same entry among the first $8$ always produces a hit. These label events bound the hit indicator from above and below, respectively, on each run. Let $B(n,p)$ denote a binomial random variable. For a threshold $k$, the two misclassification risks are bounded by $\Pr[B(n,0.023501)\ge k]$ and $\Pr[B(n,0.033570)< k]$. Direct summation of the binomial tails gives the displayed numerical bounds for the two specified preparations.

`ARGUED` The expected cosine of the total phase also distinguishes the two half-step preparations. Let $\Theta$ have the symmetric Cayley law normalized by the Li coefficient, and set $Y=\cos(\Theta/2)$ and $c_*=\cos(\theta_1/2)>0$. With the same label and sign on both halves, the mean cosine is $S=\mathbb E\cos\Theta=\lambda_2/(2\lambda_1)-1$. For independent redraws symmetry and the cosine addition formula give mean $I=(\mathbb EY)^2$. With $v=1-S$ and $u=1-\mathbb EY$,

$$
v=2\mathbb E[(1-Y)(1+Y)],\qquad
\frac v4\le u\le\frac{v}{2(1+c_*)},\qquad I-S=v-2u+u^2 .
$$

Since $c_*\le Y\le1$, the difference satisfies $I-S\ge vc_* /(1+c_*)>0$. This comparison assumes direction symmetry, the same principal half-angle law for both stages, and a calibrated cosine readout. Substituting the preceding numerical value of $\lambda_2/\lambda_1$ and using $c_*>28/\sqrt{785}$ from $\gamma_1>14$ gives a mean difference of about $0.000402$. This harmonic measurement requires no choice of a narrow window around zero angle. Its mean resolution is set by the size of the contrast.

`ARGUED` Once the marginal reading on each stage has been calibrated to the same principal half-angle law, the exact mean cosine of the total phase determines whether the stages retain the same signed label almost surely, for any joint law with those marginals. Repeated independent preparations can estimate this mean. Let $X,Y$ be the signed principal half-angles, with $|X|,|Y|\le\theta_1/2$. Write $\Delta=\mathbb E\cos(X+Y)-S$, where $S=\mathbb E\cos(2X)=\mathbb E\cos(2Y)$ is the reading with a shared label and sign. The sum identity for two cosines gives

$$
\Delta=\mathbb E[\cos(X+Y)(1-\cos(X-Y))]
\ \ge\ \cos(\theta_1)\,\mathbb E[1-\cos(X-Y)] .
$$

The support gives $\cos(\theta_1)>0$. Consequently $\Delta=0$ holds exactly when $X=Y$ almost surely. The identifiable label here is a signed ordinate. Multiple zeros at the same ordinate give a single angle reading. For any $0<d\le\theta_1$ the same identity gives

$$
\Pr(|X-Y|\ge d)\le\frac{\Delta}{\cos(\theta_1)(1-\cos d)} .
$$

In a finite preparation with labels separated by at least $d$, this controls the probability of different labels. For the full spectrum the half-angles of high zeros approach one another, and the bound controls mismatches of angular size at least $d$. Applying it to an apparatus requires separate checks of both marginal laws and the total-phase readout.

Condition on the principal half-angles of the first two conjugate pairs. If the absolute error in the measured sum is strictly below half the smallest gap between a matched and a mismatched sum, one bit reveals whether the labels match. The conditional Li weights then determine the exact minimum mutual information for each allowed mismatch probability. [Finite-label derivation](appendix-a-cayley-label-information.md#ou-cayley-four-label-information)

`ARGUED` Can one common phase offset on the second Cayley increment make it orthogonal to the first at every zero? For a positive ordinate write $\theta_\gamma=2\arctan(1/(2\gamma))$. With offset $\beta$ the normalized real overlap seen by label $\gamma$ is $\cos(\theta_\gamma+\beta)$. Let $\theta_1$ be the Cayley angle of the first positive ordinate. All positive angles lie in $(0,\theta_1]$ and accumulate at zero, so

$$
\inf_\beta\sup_{\gamma>0}|\cos(\theta_\gamma+\beta)|
=\sin(\theta_1/2)=\frac{1}{\sqrt{1+4\gamma_1^2}}.
$$

On the angle circle modulo $\pi$, the set where the absolute cosine is at most $b$ is an interval of total width $2\arcsin b$. Containing the first and limiting angles, separated by $\theta_1<\pi/2$, gives the lower bound. Centering the interval with $\beta=\pi/2-\theta_1/2$ attains it. The residual is about $0.03535$. The first zero has zero overlap for either orientation of the quarter turn. Choosing the positive quarter turn sets $\beta=\pi/2-\theta_1$ and gives the second zero score $(1+\cos(\theta_2+\beta))/2\approx0.51158$. The negative quarter turn sets $\beta=-\pi/2-\theta_1$ and gives the complementary score $0.48842$. A single-label right angle gives $1/2$ in either orientation.

`CERT` Native gates give a signed control for the experiment. Addresses $(1,330)$ in order implement $q\mapsto qi$ and $(91,30030)$ implement $q\mapsto-qi$. At $q=j$ the routes end at $-k$ and $k$. They have the same standard Hopf direction and a sign-sensitive spinor comparison distinguishes them. To reproduce the same oriented quarter turn on every zero increment one can use the label-dependent offset $\pi/2-\theta_\gamma$. Putting the spectral labels and the native spinor experiment on a common phase reference is an additional physical calibration.
