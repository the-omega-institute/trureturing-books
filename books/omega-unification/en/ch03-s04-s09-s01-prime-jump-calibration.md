# C.9.7 Clock Calibration from Prime-Power Jumps

The [bound for the smoothed prime remainder](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window) fixes the background for the local differences below. The spectral scan uses the [paired-zero preparation and reference paths](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock).

## C.9.7.1 Recovering prime powers from local second differences {#jump-local-prime-power-recovery}

[Local recovery of prime-power jumps from integrated readings](ch03-s04-s09-prime-power-local-recovery.md).

### Where do prime powers appear when two native loops exchange order? {#ou-native-order-prime-scan}

In the [spectral gain model for the two right-corner loops](appendix-a-cayley-label-information.md#ou-native-spectral-order-deficit), keep the geometry fixed. Let the apparatus vary one common gain $g\ge0$ independently of the elapsed clock time, so that both single-loop rotations have signed angle $h\Gamma$, with $h=g\alpha$ and fixed $\alpha>0$. Write $u=1-a^4>0$. For the zero-centered Poisson preparation of width $\eta$, define $D(h)=1-F_\eta(h)$. Reading the scalar $W$ of the relative quaternion gives a normalized mean deficit
$$
M(h)=4\mathbb E(1-W)/u=4D(h)-D(2h).
$$
An apparatus that measures the three-dimensional rotation trace on **each** record can obtain the same scalar if the geometry is chosen with $u<1/2$. Then $W\ge1-2u>0$, so $W=\sqrt{(1+\operatorname{tr}R)/4}$ on each record before averaging.

`ARGUED` There are two ways to read the primes in this scan. First, the bounded function $D$ can be recovered by successive doublings,
$$
D(h)=\sum_{j=0}^{N-1}4^{-(j+1)}M(2^j h)+4^{-N}D(2^N h).
$$
The residual lies between $0$ and $2\,4^{-N}$. If the absolute error in each normalized reading is at most $\varepsilon$, the total absolute error after dropping the residual is at most $2\,4^{-N}+\varepsilon(1-4^{-N})/3$. The largest of the $N$ measured lags is $2^{N-1}h$.

Second, the [explicit formula for the paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives the positive-lag jumps in the derivative of $F_\eta$. At $\log(p^m)$ a jump has height $J(p^m)=(\eta/Z)(\log p)p^{-m/2}$ for $p$ prime and $m\ge1$. A jump of $M'$ means its right limit minus its left limit, with differentiation taken in $h$. At $h=(k+1/2)\log p$, $k\ge0$ an integer, only the doubled lag reaches a prime power and the jump is $+2J(p^{2k+1})$. At $h=k\log p$, $k\ge1$ an integer, both lags do so. Their combined jump is $-J(p^k)(4-2p^{-k/2})$. Unique prime factorization excludes coincidences between different primes, so these exhaust the positive-lag locations. The first slope change is upward at $h=(\log 2)/2$. The two loop orders have identical geometric durations throughout this gain scan.

## C.9.7.2 The prime-power jump clock {#jump-prime-power-clock}

The same orthogonal composition rule permits a different error response. Take geometric time $t=-\log\cos a$ and $\beta>1$. For each prime $p$ and integer $k\ge1$, run an independent Poisson process of rate $p^{-k\beta}/k$. At each jump choose displacement $+k\log p$ or $-k\log p$ with equal probability, independently. The rates sum to $\log\zeta(\beta)<\infty$, so only finitely many jumps occur in a finite time almost surely. Write $K_t$ for the total displacement law at time $t$. This clock satisfies

$$
\widehat K_t(\xi)=\left(\frac{|\zeta(\beta+i\xi)|}{\zeta(\beta)}\right)^t,\qquad
\big\|(K_t*)^{-1}\big\|_{L^2\to L^2}
=\left(\frac{\zeta(\beta)^2}{\zeta(2\beta)}\right)^t.
$$

`ARGUED` In the log characteristic function, one jump species contributes $t p^{-k\beta}(\cos(k\xi\log p)-1)/k$. Summing and expanding the Euler product gives the first identity. Independent increments give $K_s*K_t=K_{s+t}$, so the direct and orthogonally broken routes produce the same output law from the same prime reading. This clock has variance $t(\log\zeta)''(\beta)$, which can be matched at every time by the [Gaussian clock in Composable Smoothing Windows](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows).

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

## C.9.7.3 Can three unlabeled prime-power jumps calibrate a frame angle? {#jump-three-label-calibration}

[Can three unlabeled prime-power jumps calibrate a frame angle?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-three-label-calibration)

<a id="jump-observer-clock-mixture"></a>

[Can four prime powers test a population of unlabelled observer clocks?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-observer-clock-mixture)

<a id="jump-clock-prime-divisor-inverse"></a>

[What can a single prime-power sequence recover when all running rates are reciprocal integers?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-prime-divisor-inverse)

<a id="jump-observer-clock-spectral-sampling"></a>

[Can repeated readings of one observer reduce the sample budget for the four-jump test?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-observer-clock-spectral-sampling)

## C.9.7.4 Can two prime powers measure curvature of a nonlinear clock? {#jump-nonlinear-clock-curvature}

[Clock curvature from two labeled jumps](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-label-clock-curvature).

## C.9.7.5 How do three noisy function values recover a jump height? {#jump-noisy-function-values}

`ARGUED` The calibrations above use derivative jump heights. If the instrument reports function values, a known jump center admits a worst-case error calculation. Translate that center to $0$ and take an interval $[-w,w]$ containing no other jump. Let the true curve $f$ be continuous with derivative Lipschitz constant at most $L>0$ on each side. Each reported function value has absolute error at most $\delta>0$. To estimate $H=f'(0+)-f'(0-)$, take
$$
h=\min(w,2\sqrt{\delta/L}),\qquad
\widehat H=\frac{Y(h)-2Y(0)+Y(-h)}h .
$$
Each secant slope differs from its one-sided derivative by at most $Lh/2$, and the three reading errors contribute at most $4\delta/h$. Thus $|\widehat H-H|\le Lh+4\delta/h$. This is the smallest worst-case error guaranteed on the stated local function class, even if the entire interval is observed. When the window is wide enough it equals $4\sqrt{L\delta}$.

For sharpness put $f_*(\pm x)=-\delta+(2\delta/h+Lh/2)x-Lx^2/2$ for $0\le x\le h$. Since $h\le2\sqrt{\delta/L}$, this curve increases from $-\delta$ to $\delta$ as $x$ increases. If $h<w$ its slope reaches zero at $h$, so extend it as the constant $\delta$. The curve satisfies $|f_*|\le\delta$ on the whole interval and its jump at the center is exactly $Lh+4\delta/h$. Both $f_*$ and $-f_*$ admit the identically zero observation, forcing this error on any estimator. Adding the same sufficiently large multiple of $|x|$ to both curves gives an example with two positive jump heights. The sharp bound allows the local background to vary. Extra information about the full prime spectrum or the explicit-formula background can impose additional constraints.

### Can four whole-lap readings locate a prime power between grid points? {#jump-native-lap-grid}

`MODEL` Fix the half-angle parameter of each leg of a native right-corner loop at $t=1/2$. Traversing a full lap in either direction costs $\tau=4K\log(5/3)$. Let the detector convert **elapsed clock time** to delay with calibrated gain $g>0$ and known origin. Within each trial, retain one signed ordinate $\Gamma$ from the centered Poisson preparation across all $k$ laps. The mean cosine of $g\Gamma k\tau$ is $F_\eta(kd)$ with $d=g\tau$. Traversal direction and the final frame therefore leave the sample times unchanged. Take four consecutive points $s_{j-1},s_j,s_{j+1},s_{j+2}$ with $s_k=kd$ and $s_{j-1}>0$. Calibrate the width $\eta>0$ and smooth forcing, leaving both local homogeneous coefficients free. Suppose that after subtracting any known neighboring jumps, the union $(s_{j-1},s_{j+2})$ of the two windows contains one jump of unknown height $J>0$ at $s_j+x$, $0\le x\le d$. [Native loop clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget) · [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Prime-power explicit formula for paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $D=\eta d$. Apply the three coefficients $(1,-2\cosh D,1)$ at each of the two centers $s_j,s_{j+1}$ and subtract the calibrated forcing response. In the raw $F_\eta$ units this adds $(\eta/Z)\int_{-d}^d W_d(u)B(s_k+u)\,du$ at center $s_k$, with the smooth forcing $B$ and window $W_d$ in the linked explicit formula. The hyperbolic sine window gives the residuals $U=J\sinh(D-\eta x)/\eta$ and $V=J\sinh(\eta x)/\eta$. Hence
$$
 P=U+e^D V,\qquad M=U+e^{-D}V,\qquad
 x=\frac{\log(P/M)}{2\eta},\qquad J=\frac{\eta\sqrt{PM}}{\sinh D}.
$$
Indeed $P,M=(J\sinh D/\eta)e^{\pm\eta x}$, both positive even at the cell endpoints. Three consecutive raw readings give only one difference that annihilates the homogeneous solutions. Moving an interior jump and rescaling its height can preserve that difference. The two free homogeneous coefficients then match all three raw readings. If the spacing or absolute origin is unknown, the lap counts alone do not assign an absolute logarithmic position.

If each raw reading has absolute error at most $\delta$, put
$$
 r=\frac{2\eta\cosh D\,(1+e^D)\delta}{J\sinh D}.
$$
For $r<1$, inserting the four noisy readings gives $|\widehat x-x|\le\operatorname{artanh}(r)/\eta$ and $|\widehat J/J-1|\le r$. The coefficients of the four raw errors in $P$ are $(1,-e^{-D},-e^{2D},e^D)$. Replacing $D$ by $-D$ gives the coefficients for $M$. Together with $0\le x\le d$, these rows bound both relative errors by $r$. A known lower bound on the jump height can replace $J$ in this sufficient bound.

`CERT` Take $gK=1/16$ and $\eta=4$, so $4d=\log(5/3)$. Since $(5/3)^5<2^4<(5/3)^6$ and $(5/3)^7<3^4$, only $\log2$ lies between laps four and seven among prime-power positions. No positive integer lap lands on the logarithm of an integer, since $(5/3)^k$ would then be an integer fourth power. Substitution of $e^{4x}=2^4(3/5)^5=3888/3125$ gives $P/J=2592/15625$ and $M/J=625/5832$. The four samples recover $\log2$ between laps five and six and its jump height, which in the explicit formula is $\eta\log2/(Z\sqrt2)$.

`ARGUED` Isolation requires independent information. If a cell contains several positive jumps $(x_a,J_a)$, their contributions to all lattice readings on either side depend only on $\sum_a J_a e^{\pm\eta x_a}$. Indeed, the causal response of each jump vanishes before its position and equals $J_a\sinh(\eta(s-s_j-x_a))/\eta$ afterward. Two jumps of height $J_0$ at offsets $d/4,3d/4$ give exactly the same readings at every integer lap as one of height $2J_0\cosh(D/4)$ at $d/2$. A continuous delay scan separates the three positions. This ambiguity concerns a local model with arbitrary jumps. The prime-power catalogue can independently establish how many jumps lie in a particular window.

<a id="jump-native-lap-two-widths"></a>

Can measurements on that same lap grid test whether the cell contains more than one jump location? Prepare two Poisson half-widths $0<\eta_1<\eta_2$ and keep the same cell, positive masses and elapsed-clock gain. For a prime power $m_a$ at offset $x_a$, the explicit formula gives $J_a(\eta)=\eta b_a/Z_\eta$, where $b_a=\Lambda(m_a)/\sqrt{m_a}$ is common to the two preparations. Account for neighboring jumps and the smooth forcing separately at each width. With $U_\eta,V_\eta$ the two residuals from the four settings, form
$$
S_\pm(\eta)=\frac{Z_\eta}{\sinh(\eta d)}(U_\eta+e^{\pm\eta d}V_\eta)
=\sum_a b_a e^{\pm\eta x_a},\qquad P(\eta)=S_+(\eta)S_-(\eta).
$$
A common change of origin for the offsets cancels in the product. For a nonempty cell, $P(\eta_2)=P(\eta_1)$ holds exactly when all its mass lies at one location. Indeed $P(\eta)=\sum_a b_a^2+2\sum_{a<b}b_ab_b\cosh(\eta(x_a-x_b))$. Every separated pair makes a strictly positive contribution to the difference. The power series of the hyperbolic cosine gives
$$
P(\eta_2)-P(\eta_1)\ge
(\eta_2^2-\eta_1^2)\sum_{a<b} b_ab_b(x_a-x_b)^2 .
$$
For two fixed positive masses approaching one another, the ratio of the two sides tends to one. Disjoint certified product intervals with the higher-width interval above the lower-width interval therefore detect distinct locations. A uniform positive margin requires additional information about the masses and their separation.

`CERT` Take $d=1/21$ and $j=72$ by calibrating $g=1/(21\tau)$. The four sample times $71/21,\ldots,74/21$ bracket just $\log31$ and $\log32$, both in the central cell. The preceding and following prime powers are $29$ and $37$. For widths $1,2$, set $t=32/31$ and use $\cosh(\log t)=(t+t^{-1})/2$. The product difference is exactly $(2977/984064)b_{31}b_{32}$, about $0.0002286250$. Here $b_{31}=\log31/\sqrt{31}$ and $b_{32}=\log2/\sqrt{32}$.

### Can two Poisson widths locate two unknown jumps? {#jump-native-four-moment-inverse}

`MODEL` In the [two-width lap experiment](#jump-native-lap-two-widths), use widths $\eta,2\eta$ and retain both residuals separately at each width. Suppose the calibrated cell contains one or two distinct positions $s_i$ with positive weights $b_i$. In the explicit formula $b_i=\Lambda(e^{s_i})e^{-s_i/2}$. After restoring the known cell origin and removing each width's normalization, the same arithmetic weights and positions in both preparations give $A=M_{-2},B=M_{-1},C=M_1,D=M_2$, where $M_k=\sum_i b_i z_i^k$ and $z_i=e^{\eta s_i}$. The products $AD$ and $BC$ used in the preceding test discard the individual moment values.

`ARGUED` The missing total weight $T=M_0$ is the unique root in $[0,\sqrt{BC}]$ of
$$
 f(T)=T^3-(AD+2BC)T+AC^2+B^2D=0.
$$
The symmetric matrix with rows $(A,B,T),(B,T,C),(T,C,D)$ is a sum of at most two rank-one matrices $b_i(z_i^{-1},1,z_i)^{\mathsf T}(z_i^{-1},1,z_i)$. Its determinant is $-f(T)$. Cauchy–Schwarz gives $T^2\le BC$. The two-width product inequality gives $AD\ge BC$, strictly for distinct positions, so $f'(u)\le BC-AD$ on the interval and $f$ is strictly decreasing in its interior.

Put $H=AT-B^2$. For a single position $H=0$, $z=C/T$, and its weight is $T$. For two positions $H=b_1b_2(z_1^{-1}-z_2^{-1})^2>0$. Their nodes are the roots $z_1<z_2$ of
$$
 z^2-\frac{AC-BT}{H}\,z+\frac{BC-T^2}{H}=0 .
$$
Indeed the moments obey $M_{k+2}=(z_1+z_2)M_{k+1}-z_1z_2M_k$ for $k=-2,-1$. Now $s_i=\log z_i/\eta$, $b_1=(z_2T-C)/(z_2-z_1)$ and $b_2=T-b_1$. Both divisions show the loss of resolution as nodes merge.

`CERT` At $\eta=1$ choose grid spacing $d=10/77$ and center index $j=16$. The union of the two windows is $(150/77,180/77)$, and the middle cell $(160/77,170/77)$ contains $\log8,\log9$. Its guards contain no additional prime power. The four exponentials at the grid boundaries respectively lie in $(7.014,7.016),(7.987,7.989),(9.095,9.097),(10.356,10.358)$. These brackets follow from the degree-$24$ exponential series with the positive tail bounded by $(x^{25}/25!)/(1-x/26)$. With $b_8=\log2/\sqrt8$ and $b_9=\log3/3$ the cubic returns $T=b_8+b_9$, and the node polynomial is exactly $z^2-17z+72$.

Four channels alone cannot certify that there are at most two arbitrary positive jumps. For instance, at nodes $70,140,210,280,350$ the signed weights $(71,-944,2646,-2624,875)$ sum to zero after multiplication by $z^k$ for each $k=-2,-1,1,2$. Splitting the signs gives three positive jumps and two positive jumps with identical observations. All five nodes lie inside the cell $(64,512)$ in the $z$ coordinate for $\eta=1,d=\log8,j=2$. The total weights differ by $24$. In fact any compatible positive measure with at least three distinct positions makes the matrix positive definite, since the functions $z^{-1},1,z$ are independent on its support. Its total weight $T_{\rm true}$ then satisfies $f(T_{\rm true})<0$, and strict decrease puts that weight above the two-node reconstruction. A known prime-power catalogue provides independent support information for the arithmetic example above.

### Can a finite zero catalogue reject one location in the 31/32 cell? {#jump-native-lap-finite-zero-certificate}

`MODEL` Use the four whole-lap settings $s_k=k/21$ for $k=71,\ldots,74$ and the two calibrated Poisson widths $w=1,2$. Keep the same signed zero throughout a trial. The full normalized mean is $F_w(s)$ with known $Z_w$. In the arithmetic units $Y_w=Z_w F_w/w$, the finite catalogue contributes
$$
 Y_{w,T}(s)=2\sum_{0<\gamma\le T}\frac{\cos(s\gamma)}{w^2+\gamma^2}.
$$
Count multiplicities and pair both signs. A cosine mean conditional on retention must be multiplied by $Z_{w,T}/w$, where $Z_{w,T}=2w\sum_{0<\gamma\le T}(w^2+\gamma^2)^{-1}$. The frozen theorem fixes the real parts. The catalogue supplies the ordinate intervals. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Two-width test and cell calibration](#jump-native-lap-two-widths)

`ARGUED` Measure offsets from the midpoint of the cell. Write $A_w,B_w$ for the arithmetic sums of the midpoint-centered hyperbolic cosine and sine, respectively, so $P(w)=A_w^2-B_w^2$. Their raw four-reading rows are $r_w^A=(v_++v_-)/2$ and $r_w^B=(v_+-v_-)/2$. For $d=1/21$, $E=e^{wd}$, use
$$
 v_+=\frac{w E^{-1/2}}{\sinh(wd)}(1,-E^{-1},-E^2,E),\qquad
 v_-=\frac{w E^{1/2}}{\sinh(wd)}(1,-E,-E^{-2},E^{-1}).
$$
Apply these rows to the four $Y_{w,T}$. Include the calibrated smooth forcing in each contrast: at centers $k=72,73$ add $I_k=\int_{-d}^{d}W_d(u)B(s_k+u)\,du$ to its three-point difference in $Y$ units. Thus the two exponential rows receive additive terms $w E^{\mp1/2}(I_{72}+E^{\pm1}I_{73})/\sinh(wd)$ before taking the half-sum and half-difference. [Window and forcing in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Form the intervals for $A_2-A_1,A_2+A_1,B_2-B_1,B_2+B_1$ before multiplying. Let $r_w$ be the matching row for $A$ or $B$. For sign $\epsilon=\pm1$, enlarge the finite sum interval by the following tail radius, with $T\ge2\pi e$,
$$
 2L_T\left(\|r_2+\epsilon r_1\|_1+\frac{3\|r_2\|_1}{T^2}\right),\qquad
 L_T=\frac{\log(T/(2\pi))+1}{2\pi T}
       +0.28\,\frac{2\log T+1/2}{T^2}.
$$
Indeed $\sum_{\gamma>T}\gamma^{-2}\le L_T$ for positive ordinates. At every omitted ordinate the two widths see the same four cosines. Collecting their rows over $1+\gamma^2$ leaves the correction from $(4+\gamma^2)^{-1}-(1+\gamma^2)^{-1}$, bounded in absolute value by $3/\gamma^4$. This also retains the cancellation of the two shared raw settings in each exponential row. For empirical conditional means, a simultaneous absolute-error bound $\varepsilon_w$ at each setting adds $\sum_{w=1,2}\|r_w\|_1 Z_{w,T}\varepsilon_w/w$ to each corresponding radius. [Positive-ordinate tail bound, Lemma 1 and Example 1](https://doi.org/10.1090/mcom/3652)

`CERT` Taking the $10{,}142$ positive ordinates through $T=10{,}000$ gives
$$
 0.00003120 < (A_2-A_1)(A_2+A_1)-(B_2-B_1)(B_2+B_1) < 0.00042602 .
$$
The lower bound excludes a single jump location. To reproduce it, enclose each tabulated ordinate within $3\cdot10^{-9}$, sum its four cosines with $112$-bit ball arithmetic, and integrate the known forcing on each half of the window with validated quadrature. After the tail enlargement, the four intervals in the order above lie respectively inside $(0.00026954,0.00042208)$, $(1.43425,1.52408)$, $(-0.010781,-0.008643)$ and $(-0.032331,-0.025926)$. The displayed product uses the unrounded intervals. Only the smooth forcing and zero catalogue enter the calculation. The independently known prime-power product difference is about $0.0002286250$. At $T=5000$ this enclosure spans zero. [Odlyzko's first 100,000 zeros and ordinate error](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### Does averaging the corner reading before the spectral measurement change the required zero height? {#jump-native-shutter-prime-bandwidth}

[Does averaging the corner reading before the spectral measurement change the required zero height?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-prime-bandwidth)

<a id="jump-native-shutter-critical-retention"></a>

[How high must the zero catalogue reach to retain a given fraction?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-critical-retention)

<a id="jump-native-shutter-shared-prime-records"></a>

[Can two prime channels tell whether they sampled the same zero?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-shared-prime-records)

<a id="jump-native-fresnel-prime-tag"></a>

[Can a prime-power phase reveal whether the midpoint cut keeps the same zero?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-prime-tag)

<a id="jump-native-fresnel-finite-mark-couplings"></a>

[If two clocks always give the readings predicted by independent sampling, must the two sampled heights be independent?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-finite-mark-couplings)

<a id="jump-native-fresnel-nine-readout-errors"></a>

[How accurately can nine intensity ratios determine a single joint probability?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-nine-readout-errors)

<a id="jump-native-fresnel-gain-budget"></a>

[How much resolution can aperture width or phase gain recover on a shrinking arc?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-gain-budget)

### Can one extra width certify that a list of jumps is complete? {#jump-native-positive-support-certificate}

`MODEL` Keep the same whole-lap delay cell, clock gain and origin. At each preparation width $h$, subtract the calibrated smooth and exterior contributions and divide the jump heights by that width's own $h/Z_h$. The two residual combinations then give moments of the same positive masses against $e^{\pm h x}$, with $x$ measured from the common origin. Fix $\eta>0$, write $z=e^{\eta x}\in[A,B]$ with $0<A<B$, and let $\mu$ be the finite positive measure in this coordinate. Width $k\eta$ supplies $M_{\pm k}=\int z^{\pm k}\,d\mu$. In the arithmetic experiment the shared masses are $b_m=\Lambda(m)/\sqrt m$. [Whole-lap normalization and two-node inversion](#jump-native-four-moment-inverse)

`ARGUED` A candidate assigns positive weights to $r\ge1$ distinct positive nodes $u_1,\ldots,u_r$. Denote its moments by $M_k^*$. Suppose it already matches $M_{\pm1},\ldots,M_{\pm r}$. Take just the positive moment at one further width $(r+1)\eta$. Set $Q(z)=\prod_{i=1}^r(z-u_i)^2$, let $[z^j]$ denote a coefficient and define
$$
c=-\frac{[z^{r-1}]Q}{[z^r]Q},\qquad p(z)=z^{-r}(z+c)Q(z).
$$
The coefficients of $Q$ alternate strictly in sign, so $c>0$. On the cell, $p$ is nonnegative and vanishes exactly at the candidate nodes. Its constant coefficient vanishes, and its leading term is $z^{r+1}$. Consequently
$$
D=\int p\,d\mu=M_{r+1}-M_{r+1}^*\ge0 .
$$
A positive $D$ detects mass outside the candidate nodes. If $D=0$, all mass lies on those nodes. The moments $M_1,\ldots,M_r$ determine the weights because the matrix $(u_i^k)_{1\le k,i\le r}$ is a Vandermonde matrix times an invertible diagonal matrix. This verifies both the list and its weights.

With measurement error, fix the nodes to be tested, write $p(z)=\sum_k p_k z^k$ and suppose $|\widehat M_k-M_k|\le e_k$ for each normalized moment. Using all observed terms gives $D\le D_+=\sum_k p_k\widehat M_k+\sum_k |p_k|e_k$. The mass at distance at least $\delta>0$ from every candidate node is at most $B^rD_+/((A+c)\delta^{2r})$, since $p(z)\ge(A+c)\delta^{2r}/B^r$ there. The distance is in the $z$ coordinate.

For every $r$, the original $2r$ moments admit a positive counterexample. Choose any $2r+1$ increasing positive nodes $z_0,\ldots,z_{2r}$ in the cell, with Lagrange basis polynomials $L_i$. Put $v_i=z_i^r[z^r]L_i(z)$. Interpolating $z^{r+k}$ and taking its $z^r$ coefficient gives $\sum_i v_i z_i^k=\mathbf1_{\{k=0\}}$ for $-r\le k\le r$. The $z^r$ coefficient in the numerator of $L_i$ has sign $(-1)^r$ and its denominator has sign $(-1)^i$, so the weights alternate in sign and all are nonzero. Taking the positive and negative parts yields two positive measures with $r$ and $r+1$ nodes. Their baseline readings agree and their total masses differ by one. This example allows arbitrary positive in-cell weights. A fixed prime-power catalogue with its prescribed arithmetic weights supplies additional information.

### How much clock bias can three samples tolerate near the last accessible prime? {#jump-native-clock-offset-three-readings}

`MODEL` At fixed $N$, use the [principal angle of $N$ triangular returns and the explicit-formula scan](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget). Write $S=g\min\{\pi,N\arctan(\sinh(T/(4KN)))\}$ for the greatest attainable lag per setting. To test an isolated slope jump $J=\eta\Lambda(m)/(Z\sqrt m)$ at $s_0=\log m$, command the three lags $s_0-d,s_0,s_0+d$. Their common, unrecorded offset is $u\in[-\tau,\tau]$. Assume $0\le\tau<d$, $0<s_0-d-\tau$, $s_0+d+\tau\le S$, and that the enlarged interval contains no other prime power in log coordinates. In particular a two-sided design requires $2\tau<S-s_0$.

Compare an empty local window to one containing the specified atom. In both models the archimedean forcing $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$ is known as a function of physical lag. The coefficients of the two homogeneous solutions $e^{\pm\eta s}$ are free. On a triple of values use the linear functional with coefficients $Q=(1,-2\cosh(\eta d),1)$. For the empty window its value at offset $u$ is
$$
 H(u)=-\frac{\eta}{Z}\int_{-d}^{d}W_d(x)B(s_0+u+x)\,dx,\qquad
 W_d(x)=\frac{\sinh(\eta(d-|x|))}{\eta}.
$$
The single-atom window gives $H(u)+JW_d(u)$. In particular using only the background computed at the commanded center can leave an offset-dependent residual.

`ARGUED` Put $C=H(-\tau)-H(\tau)$. The sharp threshold for the independently bounded absolute error of each of the three values is
$$
 \delta_* =\frac{[JW_d(\tau)-C]_+}{4(1+\cosh(\eta d))},\qquad [v]_+=\max(v,0).
$$
For a positive threshold, every allowed record identifies the local class when its error bound is strictly smaller. At equality, a report can agree with both classes. A zero threshold permits ambiguity with exact values. Indeed $B$ increases on positive lags, so $H$ decreases. The largest empty-window value of $Q$ is $H(-\tau)$. The least single-atom value occurs at $u=\tau$, where both $H$ and the jump contribution attain their minima. Each scalar range is an interval and the single-atom maximum exceeds the empty-window minimum. The offset is common to the three samples in a single record. Each competing explanation may fit its own admissible offset. For each $u$, the two homogeneous coefficients span $\ker Q$ on the sample triple. Each class therefore fills all the planes over its scalar interval. Their distance in the maximum norm is the interval gap divided by $\|Q\|_1=2+2\cosh(\eta d)$. At half this distance the midpoint of a closest pair gives the ambiguous record.

`CERT` Take $g=K=1$, $N=3$, $T=16$, $m=23$, $\eta=1/2$, $d=0.004$ and $\tau=0.001$. The scan reaches $S=\pi$, and $\pi-\log23$ is between $0.00609843$ and $0.00609845$. The background spread $C$ is between $1.66188\times10^{-6}$ and $1.66190\times10^{-6}$. The sharp error threshold lies between $0.00530755$ and $0.00530757$, compared with $0.00707702$ to $0.00707703$ at zero offset. For the calculation apply $Q$ to the [normalized half-width background](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-spectral-clock-corners) at the two extreme centers. The contributions from earlier atoms are homogeneous on this interval.

If each sample can have its own unrecorded timing error, these three values can be ambiguous even with exact amplitude measurements. Keep the single-atom sample times at their commanded positions. In the empty model shift just the middle time by any sufficiently small nonzero allowed amount. The sampled homogeneous space in the first model is $\ker Q$. In the second, even the three values of $e^{\eta s}$ fail to lie in that plane, since only the middle one has changed. The two affine planes have distinct direction spaces and intersect in $\mathbb R^3$. This obstruction uses the unrestricted local homogeneous coefficients and the freedom to fit different admissible times under the two hypotheses.

<a id="jump-native-finite-clock-near-equality"></a>[How closely does a large measured angle constrain each loop clock?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-clock-near-equality).

## C.9.7.6 At what scale do discrete prime-power jumps give a smooth density? {#readout-ou-local-prime-jump-density}

`ARGUED` Let $g\in C_c^2(\mathbb R)$ be nonnegative, even, supported in $[-1,1]$, and of integral one. For a central log lag $S\ge2$ and half-width $0<w\le1$, use the actual prime-power jumps to define the normalized reading
$$
R(S,w)=\frac{e^{-S/2}}{w}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\,
 g\!\left(\frac{\log n-S}{w}\right).
$$
Each prime and prime power in the window contributes individually. Write $\widehat g(t)=\int g(u)e^{itu}\,du$. Apply the positive-lag explicit formula to the shifted and scaled window. The frozen critical-line theorem gives real oscillation frequencies for the zero terms, yielding
$$
R(S,w)=M(w)-e^{-S/2}\sum_\gamma e^{i\gamma S}\widehat g(w\gamma)-E(S,w),
\quad M(w)=\int g(u)\cosh(wu/2)\,du .
$$
Here $\gamma$ runs over both signs with multiplicity. The nonnegative term $E(S,w)$ averages the smooth-background contribution $e^{-5s/2}/(1-e^{-2s})$ with the stated normalization and is at most $e^{-3S+5w/2}/(1-e^{-2(S-w)})$. This follows from $2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})=e^{s/2}-e^{-5s/2}/(1-e^{-2s})$. Two integrations by parts give $|\widehat g(t)|\le\min(1,\lVert g''\rVert_1/t^2)$. Sum over $|\gamma|\le1/w$ and then over successive dyadic height bands, using the zero count with multiplicity $N(T)=O(T\log(2+T))$. This gives
$$
|R(S,w)-M(w)|=O_g\!\left(e^{-S/2}\frac{\log(2/w)}{w}+e^{-3S}\right).
$$
Thus if $w\to0$ and $e^{S/2}w/\log(2/w)\to\infty$, the local jump average tends to one. On the integer scale the half-width is asymptotic to $e^S w$, specifying the observation scale of the smooth limit. [Frozen critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Guinand–Weil explicit formula, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

Put $\mu_j=\int u^jg(u)\,du$. The symmetric window gives $M(w)=1+\mu_2w^2/8+\mu_4w^4/384+O_g(w^6)$. For example, $w=S^{1/3}e^{-S/6}$ gives $R(S,w)=1+O_g(S^{2/3}e^{-S/3})$. For $0<w\le1/2$, read half-widths $w$ and $2w$ at the same center. The smooth term of $(4R(S,w)-R(S,2w))/3$ is $1-\mu_4w^4/96+O_g(w^6)$. With $w=S^{1/5}e^{-S/10}$ this signed combination differs from one by $O_g(S^{4/5}e^{-2S/5})$. The linear combination cancels the known quadratic bias. If each actual reading can have absolute error $\epsilon$, the additional error of the combination can reach $5\epsilon/3$.

A Poisson mass gives a computable error bound at finite window width. Put $D=\lVert g''\rVert_1$ and $Z_\eta=\sum_\gamma\eta/(\eta^2+\gamma^2)$. Since $(\eta^2+\gamma^2)|\widehat g(w\gamma)|\le\eta^2+D/w^2$, every $\eta>0$ gives
$$
|R(S,w)-M(w)+E(S,w)|\le e^{-S/2}\left(\eta+\frac{D}{\eta w^2}\right) Z_\eta .
$$
The Hadamard product gives $Z_\eta=(\xi'/\xi)(1/2+\eta)$. For $\eta=\sqrt D/w$ and $t=1/2+\eta>1$, apply $\zeta'(t)/\zeta(t)\le0$ and $\psi(t/2)\le\log(t/2)$ to the real logarithmic derivative of $\xi(t)$. This bounds $Z_\eta$ by $1/t+1/(t-1)+\tfrac12\log(t/(2\pi))$. Thus the same computable estimate recovers the small-window order $\log(1/w)/w$. Here $\psi$ is the digamma function.

`CERT` Take $g(u)=35(1-u^2)^3/32$ for $|u|\le1$ and zero outside. Then $D=84/(5\sqrt5)$ by the extrema of $g'$ at $\pm1/\sqrt5$ and its total variation. Put $S=\log65536$, $w=1/8$. On the prime side, sieve primes up to $\lceil65536e^{1/8}\rceil$, generate their successive powers and retain those with $|\log(n/65536)|<1/8$. There are $1476$ terms. Arithmetic with $180$-bit intervals gives $0.98809086<R<0.98809088$. Independently the smooth mean satisfies $1.00021703<M<1.00021704$. For example, use $\mu_0=1$ and $\mu_{2j}=(2j-1)\mu_{2j-2}/(2j+7)$ in the even series of $\cosh$, bounding the tail by the exponential series. At $\eta=1/2$ the identity $2Z_{1/2}=2+\gamma_{\rm E}-\log(4\pi)$ bounds the absolute zero term by $0.08681$, and the smooth-background remainder is below $4.9\times10^{-15}$. The finite prime-side reading lies inside this error interval obtained using the entire zero spectrum.

`ARGUED` When both windows see the same data, the amplification due to linear processing can be computed for each error model. With $g$ as above, add one bounded background $b$ to the normalized log-density, with $\|b\|_\infty\le\epsilon$. A single window incurs the error $\int g(u)b(S+wu)\,du$. Positivity and unit mass give an absolute bound of $\epsilon$, attained by a constant background. The combination $(4R(S,w)-R(S,2w))/3$ that cancels the quadratic bias responds to this same background through the kernel
$$
K(x)=\frac{4g(x)-g(x/2)/2}{3}.
$$
Its integral is one. It is positive for $|x|<a=2/\sqrt7$ and negative for $a<|x|<2$, with the crossing given by $2(1-a^2)=1-a^2/4$. Write $G(t)=\int_0^t g(u)\,du$. Integrating the positive and negative parts gives
$$
\|K\|_1=\frac43\bigl(4G(a)-G(a/2)\bigr)-1=\frac{839}{147\sqrt7}-1=1.15722580\ldots .
$$
The largest absolute error from the common background is therefore $1.15722580\ldots\,\epsilon$. The choice $b(S+wx)=\epsilon\,\operatorname{sign}K(x)$ attains the bound, and continuous backgrounds approach it. If errors bounded by $\epsilon$ are added separately to the two completed readings, opposite signs give the larger worst-case factor $5/3$.

A relative error of at most $\epsilon$ in each prime-power weight affects both windows through that same weight. Write $x_n=(\log n-S)/w$ and $c_n=e^{-S/2}\Lambda(n)/(w\sqrt n)$. The combined reading is $\sum_n c_n K(x_n)$. Choosing the sign of each relative error to match $K(x_n)$ gives the exact largest absolute error $\epsilon\sum_n c_n|K(x_n)|$.

`CERT` At $S=\log65536$ and $w=1/8$, extending the sieve to twice the window width gives $2998$ prime powers. The same interval computation puts the combined reading in $(0.98538396,0.98538398)$ and the absolute-error factor in $(1.14495424,1.14495427)$. Their ratio gives the worst relative-error factor $1.16193716\ldots$ for these weights and this operation.

<a id="jump-native-prime-common-offset"></a>

**Can a smoothed prime-power scan distinguish a common clock offset from a relative route delay?** `MODEL` On the prime side of this section's explicit formula, first form $Y(S)=e^{S/2}R(S,w)$, then translate the whole profile along the log coordinate. Take $g(u)=35(1-u^2)_+^3/32$, $w=1/128$, $h=1/64$, and normalize the scan by its mass on $I=[\log8-1/16,\log9+1/16]$. For every shift of magnitude at most $2h$, only $8=2^3$ and $9=3^2$ contribute, with their complete smoothing kernels inside the window. The nearest exterior prime powers are $7,11$, with $\log7+2h+w<\inf I$ and $\log11-2h-w>\sup I$. [Explicit formula for the smoothed primes and zeros](#readout-ou-local-prime-jump-density)

The unshifted normalized profile is the density of $X=\log n+wU$, where $U$ has density $g$ and the independent choice $n=8,9$ has weights proportional to $\log2/\sqrt8,\log3/3$, respectively. Writing $p=\Pr(n=8)$ gives $\operatorname{Var}X=w^2/9+p(1-p)\log^2(9/8)\in(0.00333878,0.00333879)$. Let the reference channel record the law of $X+J$, where $|J|\le h$ is a common clock offset independent of $X$, either constant or random. With route labels retained, the difference of the two means reads a fixed additional delay. Now pool the two routes in equal proportions, using the midpoint of their delays as origin. A common offset alone also gives $X+J$ in the route channel. A relative delay $2h$ gives $X+J+hE$, where $E=\pm1$ has equal probabilities and is independent of $X,J$.

`ARGUED` Subtracting the reference variance from the route variance gives exactly $0$ and $h^2=1/4096$, respectively. The entire common-offset law may be unknown. The route channel alone admits an exact counterexample. A common clock jitter taking $\pm h$ with equal probabilities on coincident routes gives the same profile pointwise as a zero clock offset and two route delays $\pm h$. The relative delay is the calibrated clock quantity under test. For the native right corner at $t=1/2$, a probe timing spherical arclength can set its gain per radian to $2h/[2\arccos(3/5)-\arccos(9/25)]$. This realizes the stated delay difference between the direct and broken routes. The logarithmic clock on that construction assigns them equal times. [The two clock laws at the native corner](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`CERT` Split $I$ into $N=1024$ equal bins with midpoint positions and allow each normalized histogram total variation distance at most $\epsilon=1/2048$ from its exact bin probabilities. Put $L=|I|=\log(9/8)+1/8$. Rounding to bin midpoints moves each point by at most $L/(2N)$. Standard deviation is the $L^2$ distance to the constants and therefore changes by at most $L/(2N)$. Both standard deviations are at most $L/2$, giving a variance discretization error of at most $L^2/(2N)$ for either profile. The formula $\operatorname{Var}Z=\min_{a\in I}\mathbb E(Z-a)^2$ bounds the additional variance error from total variation by $L^2\epsilon$. Thus the measured variance difference has total error at most $L^2(1/N+2\epsilon)=L^2/512<0.00011513<1/8192$. Thresholding at $1/8192$ distinguishes the two specified clock settings.

<a id="jump-native-prime-plateau-phase-lift"></a>

**Can a raw prime count restore whole turns of a zero phase on a traveling clock?** `MODEL` Spend a known coordinate time $T>0$ in a region with constant clock rate $\nu$. Use a calibrated origin $s_0$ and gain $g>0$ so the dimensionless delay is $s=s_0+gT\nu$. The fine channel retains both quadratures $e^{i\gamma s}$ at a labeled positive ordinate $\gamma$. A separately readable counter synchronized to the clock increments by $\log p$ whenever the delay crosses $\log(p^k)$. Its reading is the right-continuous Chebyshev function
$$
 A(s)=\psi(e^s)=\sum_{p^k\le e^s}\log p
      =\log\operatorname{lcm}(1,\ldots,\lfloor e^s\rfloor).
$$
This is the cumulative raw prime-side jump reading. The frozen classical RH fixes the real parts of the zeros. The fine channel also requires an ordinate and a calibrated phase origin. [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

`ARGUED` For successive prime powers $q<q'$, the counter identifies the half-open plateau $[\log q,\log q')$. Each increment is at least $\log2$, so nearest-level decoding works if the counter error relative to the actual $A(s)$ is smaller than $(\log2)/2$, including at jumps. On this plateau, the complex phase uniquely determines $s$ precisely when the length $\ell=\log(q'/q)$ satisfies $\ell\le2\pi/\gamma$. At equality the right endpoint already belongs to the next plateau. For multiple phases an alias exists precisely when some $0<d<\ell$ satisfies $\gamma_j d\in2\pi\mathbb Z$ for every retained ordinate. One channel gives a finite list of whole-turn candidates on the plateau, which can be tested individually against the others.

`CERT` On $s\ge\log2$ the longest plateau runs from $2$ to $3$ in the prime-power list and has length $\log(3/2)$. On $s\ge\log7$ the maximum is $\log(16/13)$, attained from $13$ to $16$. Enumerate the prime powers from $2$ through $27$ and compare successive ratios with left endpoint at most $25$. For larger $q$, Nagura's theorem supplies a prime between $q$ and $6q/5$. Enclose the first four tabulated positive ordinates $14.134725142,21.022039639,25.010857580,30.424876126$ within $3\cdot10^{-9}$ each. On the first domain only the first ordinate can read every $s$ unambiguously on its own with the counter. At the second ordinate, $s=\log2+0.01$ and $s+2\pi/\gamma_2$ give exactly the same two readings. On the second domain each of the first three ordinates suffices, while the fourth gives an alias at $\log13$ and $\log13+2\pi/\gamma_4<\log16$. [Nagura's prime-interval bound](https://doi.org/10.3792/pja/1195570997) · [Odlyzko's zero tables and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

For a calibrated exact frequency and circular phase error at most $\epsilon$, the condition $\gamma\ell+2\epsilon\le2\pi$ confines the compatible delays to a single lift of diameter at most $2\epsilon/\gamma$. Adjacent lifts of the uncertainty interval are separated by $(2\pi-2\epsilon)/\gamma$, and two points in one half-open plateau are strictly less than $\ell$ apart, which covers equality. For the first ordinate, $\epsilon\le0.2760$ radians suffices on every plateau with $s\ge\log2$. If only a central frequency $\widehat\gamma$ and an error radius $\eta$ are known, measure a reference phase with the same physical zero, gain and phase reference at the decoded left endpoint and take the quotient of the two phases. The remaining delay $u=s-\log q$ belongs to $[0,\ell)$, so frequency uncertainty contributes at most $\eta\ell$ to angular error. If the two angular measurement errors have bounds summing to $\epsilon_0$, put $E=\epsilon_0+\eta\ell$. When $\widehat\gamma\ell+2E<2\pi$, the compatible regional rates have diameter at most $2E/(\widehat\gamma gT)$.

## C.9.7.7 Which observations identify a clock law? {#jump-clock-law-identification}

`MODEL` Let $K_t$ be a centered finite-variance displacement law on the real line depending only on geometric time $t=-\log\cos a$, with independent legs composed by convolution. For any $s,t>0$, take $P=(1,0,0)$, $A=(\cos a,\sin a,0)$ and $B=(\cos b,0,\sin b)$ on the unit sphere, with $\cos a=e^{-s}$ and $\cos b=e^{-t}$. The legs meet orthogonally at $P$. The endpoints have dot product $e^{-(s+t)}$, so the direct short arc $AB$ has clock time $s+t$. An actual triangle therefore tests each pair of positive durations.

`ARGUED` Let $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$ with $\beta>1$. With Fourier convention $e^{i\xi x}$ its transform is holomorphic on $|\Im\xi|<\beta-1$, since $\Lambda(n)\le\log n$ gives absolute locally uniform convergence. The transform is positive at zero, so its real zeros are isolated. Equality of two complete convolved measures lets us cancel the transform on its dense nonzero set and extend equality to every frequency by continuity of the characteristic functions. Thus all direct and broken readings agree exactly when $K_{s+t}=K_s*K_t$. Set $K_0=\delta_0$. The variance $v(t)$ is nonnegative and additive, hence monotone and of the form $v(t)=Dt$ with $D\ge0$. Chebyshev's inequality gives $K_h\Rightarrow\delta_0$ as $h\downarrow0$. Adding an independent increment of duration $h$ to the earlier variable couples neighboring times with mean-square difference $Dh$. A clock with these stationary independent increments is therefore stochastically continuous.

`ARGUED` An exact observation of the entire output $\mu_\beta*K_T$ at one positive duration $T$ identifies the displacement law by the same cancellation. Write $\phi$ for its characteristic function. Any extension to such a clock forces $\phi$ to be nowhere zero. A zero of $\phi=\widehat K_{T/n}^{\,n}$ would be a zero at the same frequency for every short increment, contradicting $K_{T/n}\Rightarrow\delta_0$. On the real line take the unique continuous logarithm $L=\log\phi$ with $L(0)=0$. For a centered finite-variance calibration law, an extension exists exactly when $\phi$ is nowhere zero and $e^{L/n}$ is a characteristic function for each positive integer $n$. Necessity follows from the uniqueness of the normalized continuous root. Conversely, integer convolution powers give characteristic functions $e^{tL/T}$ for rational $t/T$. Rational approximation and the continuity theorem for characteristic functions then give probability laws for all real $t\ge0$. At the origin $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$, so the resulting laws are centered with variance $tv(T)/T$. This construction gives existence, and stochastic continuity makes the extension unique.

The root condition matters even when $\phi$ is nowhere zero. Take $X=J-p$, where $J$ equals one with probability $p$ and zero with probability $1-p$, with $0<p<1/2$. Then $|\phi(\xi)|\ge1-2p>0$. If $X$ were the sum of two independent, identically distributed increments, any two points $x<y$ in their support would put $2x,x+y,2y$ in the support of the sum. The two-point law of $X$ rules this out, and a single-point increment also gives a single-point sum. The observed law at this duration is identifiable, yet it admits no independent-increment extension to all durations.

### Complete delay curves, short intervals and finite samples {#jump-what-delay-data-identify}

<a id="jump-all-delay-clock-law"></a>

**What can the full delay curve recover when the possible clock rates are unknown?** `MODEL` On each preparation draw a rate $X$ in $[0,1]$, hold it fixed for that run, and draw the zero independently. Use the [centered Poisson spectrum](#jump-observer-clock-mixture) as a reference and put $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$, counting positive ordinates with multiplicity. The frozen critical-line input supplies the zero interpretation of this spectral readout. The experiment supplies the exact mean $G(t)=\mathbb E Y(Xt)$ at every delay. For example, half the clocks stopped and half running at $1/4$ give $G(t)=[Y(0)+Y(t/4)]/2$.

`ARGUED` For $0<a<1$ put $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$. The kernel integral $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ is positive and finite because the numerator is bounded by $u^2/2$ near zero and by two at infinity. Changing variables in each nonnegative term and applying Tonelli's theorem to the sum and expectation gives
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
The classical zero-counting bound $N(T)=O(T\log T)$ ensures convergence. The contribution on $2^k\le\gamma<2^{k+1}$ is $O((1+k)2^{-k(1-a)})$. A stopped clock contributes zero to the numerator. In the example the integral ratio at $a=1/2$ is $1/4$. [Fractional absolute moments from characteristic functions](https://arxiv.org/abs/1809.07460)

Let $M(z)=\int_{(0,1]}x^z\,d\mu(x)$ for the probability law $\mu$ of the rates. It is holomorphic on $\operatorname{Re}z>0$ since $x^b|\log x|^k$ is bounded for each lower bound $b>0$ on the real part and each fixed $k$. Two laws giving the same complete delay curve agree on $M(a)$ for $0<a<1$, hence throughout the half-plane. All their positive integer moments agree, and their total probability fixes the zeroth moment. Uniform polynomial approximation of continuous functions on $[0,1]$ gives equality of the laws. The stopped fraction also equals $1-\lim_{a\downarrow0}M(a)$. This uniqueness result uses exact means over all delays.

<a id="jump-finite-window-stopped-fraction"></a>

**How much of the clock population is actually stopped if the main clock is observed only up to $T$?** `MODEL` Keep the independent sampling of the [full delay curve](#jump-all-delay-clock-law) and denote the stopped fraction by $p_0=\Pr(X=0)$. Divide the positive spectral weights $2/(1+\gamma^2)$ by $Y(0)$ and draw the ordinate $\gamma$ from this probability law. Then $F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$. Average under a triangular time window, defining $\operatorname{sinc}(u)=\sin(u)/u$ with value one at zero. Integrating each cosine gives
$$
A_T=\frac2T\int_0^T(1-t/T)F(t)\,dt
=\mathbb E\operatorname{sinc}^2(\gamma XT/2).
$$
`ARGUED` Every stopped clock contributes one. Each running clock makes a nonnegative contribution tending to zero as $T\to\infty$. Bounded convergence gives $A_T\ge p_0$ and $A_T\to p_0$. If all running rates share a lower bound $\eta>0$ and $\gamma_1$ is the least positive ordinate, then
$$
0\le A_T-p_0\le(1-p_0)\min\left(1,\frac{4}{\gamma_1^2\eta^2T^2}\right).
$$
A uniform error $\epsilon$ in the normalized means introduces at most $\epsilon$ error in $A_T$, because the time window is nonnegative and integrates to one.

Arbitrarily slow clocks give a finite-window ambiguity. Compare a population of stopped clocks with one running at a fixed small rate $x>0$. Their stopped fractions are one and zero. For any spectral cutoff $H>0$ the maximum separation of the normalized means satisfies
$$
\sup_{0\le t\le T}|1-\mathbb E\cos(\gamma xt)|
\le \tfrac12 (xTH)^2+2\Pr(\gamma>H).
$$
First control the spectral tail by choosing $H$, then decrease $x$. The separation throughout the observation window can be made smaller than any positive error tolerance. For fixed $T$ and any such tolerance there is therefore a noisy record compatible with both populations. The worst-case absolute error in estimating the stopped fraction is at least $1/2$.

<a id="jump-clock-law-local-logarithm"></a>

**How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?** `MODEL` Keep the [independently sampled rate](#jump-all-delay-clock-law) $X\in[0,1]$. On $0<s<\log2$ the [paired-zero explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
$$
Y''(s)-Y(s)=-2\cosh(s/2)+\frac{e^{-s/2}}{1-e^{-2s}}.
$$
Subtracting $1/(2s)$ from the right side leaves a function analytic at zero. The same differential operator applied to $\sinh(s)\log s$ gives $2\cosh(s)/s-\sinh(s)/s^2=1/s+O(s)$ with analytic remainder. Subtract half this logarithmic solution from $Y$. The resulting linear ordinary differential equation has an analytic forcing term at zero, so its solution is an analytic particular solution plus a homogeneous one. Thus for small positive $s$,
$$
Y(s)=H(s)+\tfrac12\sinh(s)\log s,\qquad H(0)=Y(0),
$$
with $H$ analytic at zero.

`ARGUED` Substituting $s=Xt$ and taking expectations gives $G(t)=A(t)+\tfrac12\log t\,\mathbb E\sinh(Xt)$. The function $A$ is analytic at zero. The series for $H(Xt)$ converges uniformly on a small disk, and boundedness of $X|\log X|$ controls the series for $\sinh(Xt)\log X$, using its continuous limit at $X=0$. The coefficient of $t^{2k+1}\log t$ is therefore
$$
\frac{\mathbb E X^{2k+1}}{2(2k+1)!},\qquad k=0,1,2,\ldots .
$$
For example, the $t\log t$ coefficient is half the mean rate. If a nonzero analytic coefficient starts at order $n$, multiplying it by $\log t$ produces an unbounded $n$th derivative. This makes the decomposition into analytic and logarithmic parts unique. The same ordinary differential equation extends $H(s)=Y(s)-\sinh(s)\log(s)/2$ real analytically throughout $0<s<\log2$. On each interior compact interval the bound $0\le X\le1$ also gives a real analytic mean. Exact readings on any nonempty open subinterval therefore determine the logarithmic coefficients near zero.

These odd moments suffice to determine the rate law. Push the measure $x\,d\mu(x)$ forward under $x\mapsto x^2$ on $[0,1]$. Its $k$th moment is $\mathbb E X^{2k+1}$. Polynomial approximation on the compact interval determines that measure. It recovers $\mu$ on every interval bounded away from zero, and total probability determines the mass at zero. This conclusion uses an entire open interval of exact means. [Finite windows and readout error](#jump-finite-window-stopped-fraction)

<a id="jump-clock-finite-exact-alias"></a>

**Can exact means at any prescribed finite set of delays determine the fraction of stopped clocks?** `MODEL` Allow any rational rate $x\in[0,1]$, sampled independently of the zero ordinate. For fixed delays $t_1,\ldots,t_m$, put $\phi(t)=Y(t)/Y(0)$ and form the individual-rate readout vector $v(x)=(1,\phi(t_1x),\ldots,\phi(t_mx))$. The spectral weights are summable, so $v$ is continuous at zero. Its first coordinate retains total probability.

`ARGUED` Choose finitely many positive rational rates $x_1,\ldots,x_d$ whose vectors form a basis of the span of all positive rational rate vectors. This finite-dimensional space is closed and hence contains $v(0)$. For positive rational $u<\min_j x_j$, write
$$
v(0)-v(u)=\sum_j a_j(u)v(x_j).
$$
As $u\downarrow0$ the left side tends to zero, so every coefficient in this fixed basis tends to zero. The first coordinate gives $\sum_j a_j(u)=0$. The signed measure $\delta_0-\delta_u-\sum_j a_j(u)\delta_{x_j}$ integrates each prescribed readout to zero. Its support points are distinct, so its positive and negative parts each have mass $W=1+\tfrac12\sum_j|a_j(u)|$. Normalize each by $W$ to obtain two rate distributions with **identical exact means** at every prescribed delay. Their stopped fractions are $1/W$ and zero, with a difference arbitrarily close to one.

Every estimator based on these exact means receives the same input under both preparations. Its worst-case absolute error is at least half the difference in stopped fractions. Sending $u\downarrow0$ gives a lower bound of $1/2$, attained by the constant estimate $1/2$. This bound takes the worst case over the allowed rate distributions. The [continuous short-delay experiment](#jump-clock-law-local-logarithm) supplies means on an entire open interval.

### Clock rates with tagged zero ordinates {#jump-clock-rate-spectral-tags}

<a id="jump-correlated-clock-spectral-label"></a>

**If the observer's rate depends on the sampled zero, can all delays still identify the rate law?** `MODEL` Keep the [normalized positive spectrum](#jump-all-delay-clock-law), allowing the rate $X$ and ordinate $\gamma$ within a record to be dependent. Choose two distinct positive ordinates $g<h$ and put $r=g/h$. Take an equal probability mass $\lambda>0$ from each spectral atom and pair all remaining probability mass with a stopped clock $X=0$.

| Selected ordinate | Clock rate in the first preparation | Clock rate in the second preparation |
|---|---:|---:|
| $g$ | $1$ | $r$ |
| $h$ | $r^2$ | $r$ |

`ARGUED` The observed frequencies $\gamma X$ on the two selected masses are $g,gr$ in the first preparation and $gr,g$ in the second. Thus the complete curves $\mathbb E\cos(\gamma Xt)$ agree pointwise, and both experiments use the same marginal distribution of zero ordinates. Their stopped fractions are both $1-2\lambda$. The first population nevertheless has a higher mean rate by $\lambda(1-r)^2>0$. Retain the ordinate label and read $\mathbb E[\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)]$. The difference between the two readings is $\lambda[\cos(gt)-\cos(grt)]$, strictly negative at $t=\pi/g$ since $0<r<1$. This single tagged mean separates the two preparations. The construction preserves the probability of each ordinate while changing how rates and ordinates are paired in a record.

<a id="jump-two-ordinate-clock-values"></a>

**How large is the tagged contrast at the first two positive zeros?** `CERT` Use $g=14.134725142$ and $h=21.022039639$ in the [two correlated preparations](#jump-correlated-clock-spectral-label), enclosing each tabulated ordinate with half-width $3\cdot10^{-9}$. Since $Y(0)<0.047$, each of these positive ordinates has probability at least $2/[(1+h^2)\,0.047]>0.05$. Assign $5\%$ of the full population at each ordinate and stop the remaining $90\%$. Substituting the ordinate intervals gives
$$
0.00536685<0.05(1-g/h)^2<0.00536687,\qquad
0.02422732<0.05[1+\cos(\pi g/h)]<0.02422734.
$$
The first quantity is the mean-rate gap. The second is the absolute difference of the full-population means of $\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)$ at the calibrated delay $t=\pi/g\simeq0.22226061$. A conditional mean computed only among records with label $g$ requires division by the total probability of that label. [Odlyzko's table of positive zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### Measuring rate moments and detecting dark-port events {#jump-clock-moments-and-detection}

<a id="jump-mean-clock-three-samples"></a>

**How accurately can three noisy delay readings measure the mean clock rate?** `MODEL` Use the [logarithmic coefficient for the mean rate](#jump-clock-law-local-logarithm) and take the unnormalized readings $G(0),G(t),G(2t)$ with $0<t\le1/4$. The three delays give the estimator
$$
D_t=\frac{G(2t)-2G(t)+G(0)}{t\log2}.
$$
`ARGUED` On $0<s\le1/2$ the explicit formula gives $Y''(s)=1/(2s)+E(s)$ with $|E(s)|\le3$. In detail, $|Y(s)|<0.047$ and $2\cosh(s/2)\le2\cosh(1/4)$. The remaining difference satisfies
$$
\left|\frac{e^{s/2}}{2\sinh s}-\frac1{2s}\right|
\le\frac{e^{1/4}}4+\frac{s\cosh(1/2)}{12},
$$
using $e^{s/2}-1\le se^{1/4}/2$ and $\sinh s-s\le s^3\cosh(1/2)/6$. The curve $Y(xs)$ for a running rate $x>0$ has singular curvature $x/(2s)$ and a remainder bounded by $3x^2$. The function $(x/2)s\log s$ extends continuously to zero and has three-point difference $xt\log2$. After its subtraction the remaining difference integrates the curvature against a triangle of base $2t$ and area $t^2$. A stopped clock has zero difference. It follows that
$$
|D_t-\mathbb E X|\le \frac{3t\,\mathbb E X^2}{\log2}.
$$
If all three absolute readout errors are at most $\epsilon$, the total error is at most $(3t+4\epsilon/t)/\log2$. Taking $\epsilon=10^{-6}$ and $t=2\sqrt{\epsilon/3}$ gives a bound below $0.0100$. The running rates may approach zero arbitrarily closely.

<a id="jump-clock-shared-orthogonal-signs"></a>

**Does the observer repeat a readout on a shared path or draw the path anew each time?** `MODEL` In the [flat-spacetime return protocol](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), fix the laboratory duration $T$ and the midpoint time $T/2$. For each selected path setting $\nu$, set the midpoint displacement magnitude to $d=\nu cT/(1+\nu^2)$ and use constant straight-line velocity on each leg. Write $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ for the route's proper-time fraction. Calibrate the axes in the [two ideal projective measurements](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-retained-clock-angle) so that the cosine of their angle is $n\cdot m=X$, and retain the sign product $U=st$. Several independently prepared qubits can use the same path setting, with identity evolution between each pair of measurements. The apparatus specifies the relation between the clock and the axes.

`ARGUED` Each preparation has $\mathbb E[U\mid X]=X$. Two preparations sharing a path and independent conditional on it give $\mathbb E[U_1U_2]=\mathbb E X^2$. Redrawing the path independently for each gives $(\mathbb EX)^2$. The difference is the variance of clock rates across paths. Choosing $\nu=1/2$ and $\nu=1/3$ with equal probability gives rates $3/5$ and $4/5$. Both protocols have single-copy mean $7/10$, while their two-copy product means are $1/2$ and $49/100$. Recording only whether $U_1$ and $U_2$ agree gives a difference of $1/200$ in agreement probability.

For $k$ preparations conditionally independent on a shared path, the same argument gives $\mathbb E\prod_{i=1}^kU_i=\mathbb E X^k$. If a separate experiment takes the same rate law and samples its zeros independently, the odd-$k$ readings can be checked against the [logarithmic coefficients before the first prime jump](#jump-clock-law-local-logarithm). In the example the three-copy product has mean $91/250$, predicting coefficient $91/3000$ for $t^3\log t$ in the zero curve.

<a id="jump-six-delay-third-clock-moment"></a>

**Can six delays distinguish the third rate moment from the mean rate?** `MODEL` Choose $t,2t,4t,8t,16t,32t$, all before the first prime-power jump. Define the dilation $(Ef)(t)=f(2t)$ and combine the [early-delay means](#jump-clock-law-local-logarithm) by $P(E)=(E-1)(E-2)^2(E-4)(E-8)$. Since $E(t^k)=2^kt^k$, this cancels all polynomials of degree at most three. On $t\log t$ the first factor $E-2$ leaves $2t\log2$, which the second copy cancels.

`ARGUED` Apply $E-8$ first to $t^3\log t$, leaving $8t^3\log2$. The remaining factors multiply $t^3$ by $(8-1)(8-2)^2(8-4)=1008$. The original coefficient is $\mathbb E X^3/12$, so
$$
\frac{P(E)G(t)}{672(\log2)t^3}=\mathbb E X^3+O(t),\qquad t\downarrow0.
$$
The analytic terms of order four and higher contribute $O(t^4)$, and the next logarithmic remainder is $O(t^5(1+|\log t|))$. These bounds hold uniformly over rate laws on $[0,1]$. On a fixed small disk the series for $H(Xt)$ is uniformly bounded, and $X^k|\log X|\le1/(ke)$ for $k\ge1$, with $e$ the base of the natural logarithm.

The absolute coefficients of the polynomial $P$ sum to $(1+1)(1+2)^2(1+4)(1+8)=810$. If each raw mean has absolute error at most $\epsilon$, the additional third-moment error is at most $810\epsilon/[672(\log2)t^3]$. For sufficiently small error, taking $t=\epsilon^{1/4}$ gives total error $O(\epsilon^{1/4})$ for this six-point estimator.

<a id="jump-clock-stopped-dark-port"></a>

**How many independent outputs distinguish a slow clock from a stopped one using a dark port?** `MODEL` Give equal prior probability to two preparations. One has all clocks stopped and the other has all clocks running at a specified rate $x>0$. At a fixed master delay $t$, draw an ordinate independently from the normalized Poisson spectrum on each trial and retain one binary output of a balanced interferometer. The phase origin makes the stopped output bright, and the detector has zero dark counts. With $s=xt$, the dark-port probability is $p(s)=[1-Y(s)/Y(0)]/2$ for a running clock and zero for a stopped clock.

`ARGUED` Decide for the running preparation as soon as any dark output occurs, and for the stopped preparation if all $N$ trials are bright. The probability of an all-bright record is one under stopping and $(1-p(s))^N$ under running. The rule therefore attains the minimum equal-prior error $(1-p(s))^N/2$. For $0<\alpha<1/2$ and $0<p(s)<1$ the fewest records reaching the target risk are
$$
N_{\min}=\left\lceil\frac{\log(1/(2\alpha))}{-\log(1-p(s))}\right\rceil.
$$
The [early-delay expansion](#jump-clock-law-local-logarithm) gives $p(s)=s\log(1/s)/[4Y(0)]+O(s)$. As $s\downarrow0$ with fixed $\alpha$, this gives $N_{\min}\sim4Y(0)\log(1/(2\alpha))/[s\log(1/s)]$. If the device instead samples a fixed finite catalogue with weights normalized within it, termwise cosine expansion gives $p_H(s)=s^2\mathbb E_H[\gamma^2]/4+O_H(s^4)$ and the required number grows as $s^{-2}$. These budgets depend on the spectral bandwidth used. The decision is between the two specified preparations.

<a id="jump-clock-gap-shared-chebyshev"></a>

**How tightly can repeated signed readings on a shared path locate the stopped fraction when running rates have a known lower bound?** `MODEL` Draw one rate $X\in\{0\}\cup[\eta,1]$ per block, with $0<\eta<1$. Under the [shared-path calibration](#jump-clock-shared-orthogonal-signs), the $k\ge1$ copies yield conditionally independent sign products $U_i=\pm1$ with $\mathbb E[U_i\mid X]=X$. Exact probabilities of a block give $\mathbb E X^m$ by multiplying its first $m$ signs, for $m\le k$. Conversely, given $X=x$, the probability of a sign string $u$ is $2^{-k}\prod_i(1+u_i x)$, so the first $k$ moments determine every such probability.

`ARGUED` Write $T_k(\cos\theta)=\cos(k\theta)$ and $C=T_k((1+\eta)/(1-\eta))$. With exact population probabilities for the signs, the smallest worst-case absolute error in the stopped fraction $p_0$ is $1/(1+C)$. Take
$$
P(x)=\frac{T_k((1+\eta-2x)/(1-\eta))}{1+C}.
$$
At zero, $1-P(0)=1/(1+C)$. On the running band $|P(x)|\le1/(1+C)$. Its expectation, available from the moments, gives the stated guarantee for every allowed law.

For sharpness, take $y_0=0$ and $y_{j+1}=[1+\eta-(1-\eta)\cos(j\pi/k)]/2$ for $j=0,\ldots,k$. On these $k+2$ increasing nodes the residual $\mathbf1_{\{0\}}-P$ alternates at equal magnitude. Set $b_i=1/\prod_{l\ne i}(y_i-y_l)$. Comparing the coefficients of $x^{k+1}$ in the Lagrange interpolation formula for a polynomial of degree at most $k$ gives $\sum_i b_i y_i^m=0$ for $0\le m\le k$. The positive and negative weights have equal mass. Normalizing them separately gives two laws with matching first $k$ moments. Their stopped fractions differ in absolute value by $2/(1+C)$ because their difference annihilates $P$ and each support attains the opposite extreme of the residual.

For $\eta=1/4$ and $k=2$, take rates $0,5/8$ with probabilities $9/25,16/25$ in the first population. In the second, take rates $1/4,1$ with probabilities $4/5,1/5$. Both have mean $2/5$ and second moment $1/4$. All four two-sign outcomes have identical probabilities, while the stopped fractions differ by $9/25$. The smallest worst-case error is $9/50$.

<a id="jump-clock-block-transport"></a>

**How accurately can a finite sample of paths with repeated readouts recover the distribution of clock rates?** `MODEL` Sample $N$ independent, identically distributed complete blocks. In each block draw a fresh path with rate $X\in[0,1]$ from $\mu$, collect $k$ [conditionally independent sign products](#jump-clock-shared-orthogonal-signs) with conditional mean $X$, and clip their mean to $[0,1]$ to obtain $V$. Use independent readout randomness in different blocks. Use the empirical distribution $\widehat\mu$ of these values as the estimate. Measure error in the first Wasserstein distance $W_1$, the smallest average absolute rate difference among couplings of the two laws.

`ARGUED` Couple $V$ to $X$ on the same path. Clipping can only decrease the distance to $X$, and the conditional variance of the sign average is at most $1/k$, so $\mathbb E|V-X|\le1/\sqrt k$. On the unit interval $W_1$ equals the integral of the absolute difference between the cumulative distribution functions. Apply a uniform empirical distribution bound to the $N$ independent values $V$ and use the triangle inequality. With probability at least $1-\alpha$,
$$
W_1(\widehat\mu,\mu)\le\frac1{\sqrt k}+\sqrt{\frac{\log(2/\alpha)}{2N}}.
$$
For a total budget $B=Nk$, taking both $N$ and $k$ of order $\sqrt B$ yields an $O(B^{-1/4})$ guarantee at fixed confidence. [Massart's empirical distribution inequality](https://doi.org/10.1214/aop/1176990746)

A fixed number $k$ of readings per path imposes a resolution limit even with exact population probabilities. Put $n=k+1$ and assign rates $j/n$ to two laws according to the parity of $j$, giving them weights $2^{1-n}\binom nj$ within each law. The $n$th finite difference vanishes on polynomials of degree less than $n$. The first $k$ moments and every $k$-sign probability thus agree. Between consecutive grid points the absolute difference of the cumulative distributions is $2^{1-n}\binom{n-1}{j}$ by the alternating binomial sum. Summing these heights over intervals of width $1/n$ gives $W_1=1/n$. An estimator using these population records therefore has worst-case transport error at least $1/[2(k+1)]$.

<a id="jump-clock-chebyshev-observed-blocks"></a>

**How can a finite batch report the stopped fraction?** `MODEL` Use the [shared-path readout with a running-rate gap](#jump-clock-gap-shared-chebyshev) and write its polynomial as $P(x)=\sum_{m=0}^k c_m x^m$, with $e_k=1/(1+C)$. Sample independent, identically distributed complete blocks. In each block draw a fresh path from the same population and generate $k$ conditionally independent signs with mean $X$ given its rate $X$. Use independent readout randomness in different blocks. In block $i$ form
$$
S_i=\sum_{m=0}^k c_m\prod_{\ell=1}^m U_{i\ell},
$$
where the empty product is one. Given $X=x$, its expectation is $P(x)$. All $k$ roots of $P$ lie in $(\eta,1)$ and $P(0)>0$, so its coefficients alternate in sign and $|S_i|\le\sum_m|c_m|=P(-1)$. Estimate the stopped fraction $p_0$ by the mean $\bar S$ of $N$ blocks. The concentration inequality for a mean of independent bounded variables gives an absolute error at most
$$
e_k+P(-1)\sqrt{2\log(2/\alpha)/N}
$$
with probability at least $1-\alpha$. The first term allows for bias even when the sign probabilities are known exactly.

`CERT` For $k=2,\eta=1/4$, average the statistic over the two orderings of the signs. Each block gives $S=(41-80(U_1+U_2)+128U_1U_2)/50$. Two positive signs, opposite signs, and two negative signs give $9/50,-87/50,329/50$, respectively. Their range is $416/50$, so the sampling term tightens to $(416/50)\sqrt{\log(2/\alpha)/(2N)}$. For $N=27000,\ \alpha=0.05$, this term is less than $0.069$. Adding the worst-case bias of $9/50$ gives an absolute error below $0.249$ with at least $95\%$ confidence.

<a id="jump-clock-prime-parity"></a>

**If two clock populations give the same joint law for three signed readings on one path, can a different readout distinguish them?** `MODEL` A preparation draws a constant rate $X$. In the [shared-path experiment with fresh copies](#jump-clock-shared-orthogonal-signs), measure each fresh qubit twice and retain the product $U$ of its two signs. Calibrating the Bloch axes to have dot product $X$ makes the conditional mean of $U$ equal to $X$. By the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the nontrivial zeros have real part $1/2$. The second apparatus scans the master delay $t$ from a common calibrated origin. Independently of the rate it samples a signed ordinate $\gamma$ from the full width-one spectrum with probability proportional to its multiplicity divided by $1+\gamma^2$. It reads $\cos(\gamma Xt)$, and returns the unnormalized full-spectrum mean $G(t)=\mathbb E Y(Xt)$, where $Y(s)=\sum_{\gamma>0}2\cos(\gamma s)/(1+\gamma^2)$ counts multiplicities. Use the same clock preparation for both experiments. [Explicit formula and three-point readings](#jump-observer-clock-mixture)

`ARGUED` Place $n+1$ rates $x_j=a+(b-a)j/n$ on $[a,b]$, where $0<a<b\le1$ and $b/a<\log3/\log2$. One population uses the even indices and the other the odd indices, with probabilities $2^{1-n}\binom nj$ on each support. The conditional probability of a record of at most $n-1$ signs is a polynomial of degree at most $n-1$ in $x$. Its $n$th finite difference vanishes, so every sign string has the same probability under both preparations. [Moment matching on the parity grid](#jump-clock-block-transport)

Now read the change in slope of $G$ at $t_j=\log2/x_j$. All the physical delays $x_l t_j$ lie in $(0,\log3)$, and only $l=j$ gives $\log2$. By the chain rule, the difference in the jumps, even minus odd, is
$$
(-1)^j 2^{1-n}\binom nj\,x_j\,\frac{\log2}{\sqrt2}.
$$

`CERT` Take $n=4,\ x_j=(16+j)/24$. Three signs have identical joint laws. At $t_2=4\log2/3$ the even population has an upward jump of $9\log2/(16\sqrt2)>0.275$ and the odd population has zero jump. For each population take three means at $t_2-\delta,t_2,t_2+\delta$, where $\delta=0.01$. The nearest other kink is more than $0.048$ away and every physical delay lies in $[0.5,1]$. The smooth part satisfies $|Y''|\le0.047+2\cosh(1/2)+e^{1/2}/(2\sinh(1/2))<4$. Estimate the jump by the second difference divided by $\delta$. The triangular window contributes at most $4\delta$ in absolute error, and errors of at most $10^{-4}$ in each raw mean add at most $4\cdot10^{-4}/\delta$. Each population’s total error is at most $0.08$, so a threshold of $0.1375$ distinguishes them.

<a id="jump-clock-arc-mixture-moments"></a>

**When the allowed arcs and their total budget agree, how can clock readings identify the observer’s sampling rule?** `MODEL` In the [three-event reunion experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), take a constant velocity on each half of a path, attaining the geometric ceiling $X=\tau/T=(1-\nu^2)/(1+\nu^2)$. Put $r=2\nu/(1+\nu^2)$ so that $(r\cos\phi,r\sin\phi,X)$ lies on the unit upper hemisphere. In the real completion of the arc parameter, consider three classical preparations, each uniform in azimuth. With probability $a$, draw $\nu$ uniformly in $[0,1]$. With probability $d$, draw the projected point uniformly in the equatorial disk by area. With probability $h=1-a-d$, draw uniformly by hemisphere area. The master clock has the same arrival time for all paths. Assume that the observer can calibrate the proper-time rate on this population.

`ARGUED` Write $m_j=\mathbb E X^j$. Disk and hemisphere area give densities $2x$ and $1$ for $X$ on $[0,1]$, respectively, so their pairs $(m_1,m_3)$ are $(2/3,2/5)$ and $(1/2,1/4)$. Under uniform $\nu$, integrate the first and third powers of $X=2/(1+\nu^2)-1$ on $[0,1]$ to get $(\pi/2-1,3\pi/4-2)$. These three points are noncollinear. With $A=(\pi-3)/2>0$, the two readings give
$$
d=10(3m_1/2-m_3-1/2),\qquad
a=(m_1-1/2-d/6)/A,\qquad h=1-a-d.
$$
All three coefficients must be nonnegative for the data to be compatible with this mixture. If each measured moment has absolute error at most $0.001$, the linear formulas give $|\Delta d|\le0.025$ and $|\Delta a|\le(3/2+5/3)0.001/A<0.045$.

Two protocols measure these moments on the same clock population. Take three conditionally independent orthogonal signs per path and average the first sign and the product of all three. Alternatively, sample rates independently of the paired zeros. The $t\log t$ and $t^3\log t$ coefficients of the exact delay curve then give $m_1/2$ and $m_3/12$, respectively. The numerical tolerances above apply to the recovered moments. The reconstruction assumes that the three candidate preparations are specified. [Shared-path signs](#jump-clock-shared-orthogonal-signs) · [Logarithmic coefficients of the paired-zero readout](#jump-clock-law-local-logarithm)

<a id="jump-clock-first-prime-arc-measures"></a>

**Can a scan across the prime $2$ identify how an observer samples one family of arcs?** `MODEL` Use the [three classical preparations](#jump-clock-arc-mixture-moments) with weights $a,d,h$ for uniform parameter, disk area and hemisphere area. Scan the master delay around $L=\log2$ and sample a paired zero independently of the clock. Use the [unnormalized full-spectrum mean](#jump-observer-clock-mixture) $G(t)=\mathbb E Y(tX)$. Combine four adjacent readings into
$$
K(u)=G(L+u)-3G(L)+3G(L-u)-G(L-2u),\qquad u>0.
$$
A rate $X$ close to one brings the first prime kink into the measurement soon after $L$.

`ARGUED` Put $J=L/\sqrt2$. Below $\log3$ the explicit formula gives a first-prime contribution $J\mathbf1_{s>L}\sinh(s-L)$ to $Y$. It is continuous at $L$, its slope jumps by $J$, and it solves $y''=y$ away from the kink. Subtracting it leaves a continuation smooth through $s=L$. After averaging over $X$, the smooth part has a bounded third derivative for $t$ near $L$. At small $X$, use the [expansion in an analytic term and $\sinh(s)\log(s)/2$](#jump-clock-law-local-logarithm) and the factor $X^3$ from differentiation. Hence the smooth contribution to $K(u)$ is $O(u^3)$.

Only the reading at $L+u$ can include the prime contribution. For uniform parameter its support is $0\le\nu<\sqrt{u/(2L+u)}$. Here $X=1-2\nu^2+O(\nu^4)$, so the leading integral is $\int_0^{\sqrt{u/(2L)}}(u-2L\nu^2)\,d\nu$, with error $O(u^{5/2})$. For disk and hemisphere area the densities of $X$ at one are $2$ and $1$. Integrating the linear onset from $X=L/(L+u)$ to one gives respective leading terms $2u^2/(2L)$ and $u^2/(2L)$. Together these give
$$
\frac{K(u)}{J}=\frac{2a}{3\sqrt{2L}}u^{3/2}+\frac{2d+h}{2L}u^2+O(u^{5/2}).
$$
The limit of $K(u)/u^{3/2}$ gives $a$. Subtract $2^{3/2}K(u)$ from $K(2u)$ to cancel this term, and divide by $(4-2^{3/2})Ju^2/(2L)$. The limit gives $b=2d+h$, hence $d=b-1+a$ and $h=2-2a-b$. If each raw mean has absolute error at most $\epsilon$, the error in each $K$ is at most $8\epsilon$. The resulting two-scale estimate of $b$ has error $O(\sqrt u+\epsilon/u^2)$. Choosing $u$ of order $\epsilon^{2/5}$ gives error of order $\epsilon^{1/5}$. This conclusion uses the three specified continuous preparation laws and the full-spectrum readout.

<a id="jump-clock-rational-grid-first-prime"></a>

**How fine a rational arc catalogue resolves the prime onset of a continuous preparation?** `MODEL` Use the [four-point reading at the first prime](#jump-clock-first-prime-arc-measures), with $L=\log2,\ J=L/\sqrt2$ and sufficiently small $u>0$. First isolate the contribution $Q(u)$ from the prime $2$ to $G(L+u)$ for a uniform arc parameter. It is the integral on $0\le v\le1$ of
$$
f_u(v)=J\sinh\!\left([(L+u)X(v)-L]_+\right),\qquad X(v)=\frac{1-v^2}{1+v^2},\qquad[z]_+=\max(z,0).
$$
Divide the parameter interval into $M$ equal parts and draw from their left or right endpoints with equal probabilities. Both catalogues consist entirely of rational clock rates. Write $Q_{\rm L},Q_{\rm R}$ for the corresponding sums with weight $1/M$ per point.

`ARGUED` The function $f_u$ decreases from $J\sinh u$ to zero, so $Q_{\rm R}\le Q\le Q_{\rm L}$ and the two sums differ by exactly $J\sinh(u)/M$. The leading continuous response is proportional to $u^{3/2}$, so $M\sqrt u\to\infty$ suffices for relative convergence. At fixed $M\ge2$ the left catalogue contains the unit-rate clock and its initial slope jumps by $J/M$. The fastest right-endpoint clock has rate $X(1/M)$, so it receives zero prime contribution for $0<u\le2L/(M^2-1)$.

Now fix $\lambda>0$ and set $u=\lambda/M^2$. Then
$$
\frac{M^3Q_{\rm L}}J\longrightarrow\sum_{j\ge0}(\lambda-2Lj^2)_+,\qquad
\frac{M^3Q_{\rm R}}J\longrightarrow\sum_{j\ge1}(\lambda-2Lj^2)_+ .
$$
An index can contribute only if $j^2<\lambda/(2L+\lambda/M^2)$, so the number of terms is uniformly bounded. Expanding $\sinh$ in each term gives the limits. For $\lambda=2L$, the left, continuous and right limits are $2L,4L/3,0$, respectively. The observed four-point quantity $K(u)$ has an additional smooth term of order $u^3$, uniformly over the preparations because $X^3Y_-'''(tX)$ is bounded for $t$ near $L$, where $Y_-$ is the continuation after removing the first prime term. This term vanishes after scaling by $M^3$.

<a id="jump-clock-one-two-arc-mixture"></a>

**What observable difference does retaining two signs per path make?** `MODEL` Use the [three preparations with a common reunion time](#jump-clock-arc-mixture-moments), with weights $a,d,h$. On each fresh qubit take two calibrated projective measurements in sequence and retain their sign product $U$, with $\mathbb E(U\mid X)=X$. When two copies share a path, their products $U_1,U_2$ are conditionally independent given its rate $X$. The first sign has mean $m_1=\mathbb E X$ and the product of both has mean $m_2=\mathbb E X^2$.

`ARGUED` The moment pairs $(m_1,m_2)$ for uniform parameter, disk area and hemisphere area are $(\pi/2-1,\,2-\pi/2)$, $(2/3,\,1/2)$ and $(1/2,\,1/3)$, respectively. The first second moment comes from $\int_0^1[2/(1+v^2)-1]^2\,dv$, and the other two follow from the densities $2x$ and $1$. Put $A=(\pi-3)/2$ and $\Delta=19/6-\pi>0$. The two readings uniquely determine
$$
a=(m_2-m_1+1/6)/\Delta,\qquad d=6(m_1-1/2-Aa),\qquad h=1-a-d.
$$
With just one retained sign per independent path, the pure uniform-parameter preparation gives the same record law as a mixture drawing by disk area with probability $3(\pi-3)$ and by hemisphere area otherwise. Their means agree, and the former has a second moment larger by $\Delta$. With two copies sharing a path, its probability of equal signs is therefore larger by $\Delta/2\simeq0.01254$. Redrawing an independent path before the second copy makes the probability of equal signs $(1+m_1^2)/2$ in both cases.

### First-prime recovery of one clock-rate law {#jump-clock-single-law-first-prime}

A fixed law for the rate gives three related questions about the first prime kink: the size of its tail, recovery of the law, and sensitivity to error.

<a id="jump-clock-first-prime-tail"></a>

**What can the edge at the prime $2$ tell an observer about an unknown population of nearly full-speed clocks?** `MODEL` Let $0\le X\le1$ be the clock rate, drawn independently of the sampled zero, and put $F(y)=\Pr(1-X\le y)$. In the [first-prime delay scan](#jump-clock-first-prime-arc-measures), take $L=\log2,\ J=L/\sqrt2,\ t=L+u,\ y=u/t$. Let $Q(u)$ be this prime’s contribution to the full-spectrum mean. Write $\sinh(t(y-z)_+)$ as an integral of its first derivative in the available excess, with $z$ the deficit of the clock rate below one. Interchanging the integral and expectation gives
$$
\frac{Q(u)}{Jt}=\int_0^y\cosh(t(y-z))F(z)\,dz.
$$
This includes an atom at unit rate. The integral lies between $H(y)=\int_0^yF(z)\,dz$ and $\cosh(u)H(y)$.

`ARGUED` For any $\alpha\ge0,\ C>0$, the two asymptotics are equivalent,
$$
F(y)\sim C y^\alpha\quad(y\downarrow0)
\quad\Longleftrightarrow\quad
Q(u)\sim\frac{JC}{(\alpha+1)L^\alpha}u^{\alpha+1}\quad(u\downarrow0).
$$
The forward implication follows by integration. In reverse, the bounds give $H(y)\sim C y^{\alpha+1}/(\alpha+1)$. Fix $b>1$. The secant slopes of $H$ on $[y/b,y]$ and $[y,by]$ bound the nondecreasing function $F(y)$ from below and above. Take $y\downarrow0$ and then $b\downarrow1$ to obtain the stated coefficient. For $\alpha=0$, $C$ is the fraction running at exactly unit rate. The observed four-point difference $K(u)=Q(u)+O(u^3)$ preserves the equivalence for $0\le\alpha<2$. A cubic or higher-order onset requires accounting for the smooth background. This scan probes the rate distribution near its fast endpoint.

<a id="clock-first-prime-volterra"></a>

**How much of the clock distribution can a scan recover before it reaches the second prime?** `MODEL` Put $L=\log2,\ J=L/\sqrt2$ and calibrate the first prime’s contribution $Q(t)$ to the full-spectrum mean at master delay $t$. Calibration of the smooth background is an input to this experiment. For $0\le y\le Y<1-L/\log3$ set $t=L/(1-y)$, $F(y)=\Pr(1-X\le y)$ and $S(y)=Q(t)/(Jt)$. The [endpoint integral](#jump-clock-first-prime-tail) gives $S(y)=\int_0^y\cosh(t(y-z))F(z)\,dz$.

`ARGUED` Distribution functions are right continuous, so the right derivative, including at an atom, satisfies
$$
S'_+(y)=F(y)+\int_0^y k(y,z)F(z)\,dz,\qquad
k(y,z)=\frac{L(1-z)}{(1-y)^2}\sinh\!\frac{L(y-z)}{1-y}.
$$
Solve this integral equation starting at $F(0)=S'_+(0)$. Denote its integral operator by $\mathcal K$. On $[0,Y]$, the kernel satisfies $0\le k\le M=L\sinh(LY/(1-Y))/(1-Y)^2$, so the sup norm of the $n$th iterate is bounded by $(MY)^n/n!$. The series $\sum_{n\ge0}(-\mathcal K)^nS'_+$ converges uniformly to $F$. If two sets of calibrated right slopes differ by at most $\delta$ throughout the interval, their recovered distribution functions differ by at most $e^{MY}\delta$. At $Y=1/4$ the factor is less than $1.08$. This recovers cumulative fractions down to rate $3/4$, including any mass at that threshold.

Errors in mean readings have a different effect. Move all mass from an interior rate $x$ to $x+\epsilon$. The two distribution functions have sup distance one. For $t<\log3$ the calibrated prime means differ by at most $J(\log3)\cosh(\log3-L)\epsilon$, the Lipschitz bound for $J\sinh((tx-L)_+)$. The stability estimate above requires control of the right slopes in $y$.

<a id="jump-clock-first-prime-transport-error"></a>

**How closely can mean curves alone locate the distribution of fast clocks?** `MODEL` Use the [scan coordinate for rate deficits](#jump-clock-first-prime-tail), with $0<Y<1-L/\log3,\ t=L/(1-y),\ L=\log2$. Cap the deficit $1-X$ at $Y$ on each trial and consider its distribution. Let the normalized prime contributions $S_i(y)=Q_i(t)/(Jt)$ of two populations differ by at most $\epsilon$ throughout $[0,Y]$, where $J=L/\sqrt2$. The smooth background has been subtracted. Put $F_i(y)=\Pr_i(1-X\le y)$ and $H_i(y)=\int_0^y F_i(z)\,dz$.

`ARGUED` Integration by parts in the endpoint integral gives
$$
S_i(y)=H_i(y)+\int_0^y t\sinh(t(y-z))H_i(z)\,dz .
$$
For $T=L/(1-Y)$ the kernel is bounded by $B=T\sinh(TY)$. The integral inequality gives $\|H_1-H_2\|_\infty\le\delta=e^{BY}\epsilon$. For $0<h<Y$, average each $F_i$ forward on $[0,Y-h]$ using $[H_i(y+h)-H_i(y)]/h$. Each monotone distribution function incurs integrated error at most $h/2$ because the integral of its increase under a shift $s$ is at most $s$. The forward averages differ by at most $2\delta/h$ pointwise, and the last interval has length $h$. The first Wasserstein distance between the capped laws is $\int_0^Y|F_1-F_2|$, hence at most $2h+2Y\delta/h$. Taking $h=\sqrt{Y\delta}$ when $0<\delta<Y$ gives $4\sqrt{Y\delta}$.

The square-root order is attained. Take the $2m+1$ points $jY/(2m)$. One population puts mass $1/(2m)$ at each endpoint and $1/m$ at each interior even index. The other puts mass $1/m$ at every odd index. On successive intervals the cumulative difference alternates between $\pm1/(2m)$. The transport distance is $Y/(2m)$ and $\|H_1-H_2\|_\infty=Y/(4m^2)$. The integral equation bounds the mean-curve difference by $(1+BY)Y/(4m^2)$. A uniform bound over the clock populations therefore cannot improve the exponent beyond $1/2$.

### Sharing and switching rates on two gate legs {#jump-clock-switch-two-legs}

Keep the same spectral probe and change the rule for selecting the two leg rates. The first-prime response can then depend on how the rates are coupled.

<a id="clock-first-prime-spliced-tail"></a>

**How does redrawing the path halfway through a tick change the prime spectrum?** `MODEL` Give each half a master duration $t/2$. Keep one sampled zero frequency $\Gamma$ for the whole path, independent of the clock rates. Sharing rate $X$ gives total phase $\Gamma tX$. With an independent midpoint redraw, the two rates $X_1,X_2$ have the same law and the phase is $\Gamma tS$, where $S=(X_1+X_2)/2$. For a proper-time realization, use two constant-speed loops returning to the same junction. For $X_i>0$, set the speed on the timelike loop to $c\sqrt{1-X_i^2}$ and adjust its length to the sampled rate. Treat $X_i=0$ as the ideal zero-rate limit as the speed approaches $c$. Both protocols share the master duration and reunion events and give the same mean elapsed clock time. Use the unnormalized width-one paired-zero trace $Y$ below. Assume $F(y)=\Pr(1-X\le y)\sim C y^\alpha$ with $C>0,\alpha>0$.

`ARGUED` The average rate is within $y$ of one exactly when the two rate deficits sum to at most $2y$. Put $D=1-X$. Conditional on $D\le s$, the distribution function $F(sv)/F(s)$ of $D/s$ tends to $v^\alpha$ for $0\le v\le1$. Monotonicity of the distribution functions and continuity of the limit give uniform convergence on the unit interval. Integrate the probability of the second deficit meeting the remaining allowance over the first deficit, then set $s=2y$. This gives
$$
\Pr(1-S\le y)\sim C^2(2y)^{2\alpha}\int_0^1(1-v)^\alpha\,d(v^\alpha).
$$
The integral is $\Gamma(\alpha+1)^2/\Gamma(2\alpha+1)$, where $\Gamma(\cdot)$ denotes the gamma function. By the [first-prime response of the fastest-clock tail](#jump-clock-first-prime-tail), the two prime contributions start at powers $\alpha+1$ and $2\alpha+1$. If $0<\alpha<1$, both precede the $O(u^3)$ smooth remainder in the four-point difference of the measured means.

For the [uniform arc parameter](#jump-clock-arc-mixture-moments), $F(y)=\sqrt{y/(2-y)}$. Independent redraw gives $\Pr(1-S\le y)\sim\pi y/4$. Write $u=t-L\downarrow0$ after $L=\log2$ and use $J=L/\sqrt2$ as the unit. The leading term of the four-point difference $K(u)/J$ is $2u^{3/2}/(3\sqrt{2L})$ with a shared path and $\pi u^2/(8L)$ with a midpoint redraw. The measured exponent tests how the two halves are joined.

<a id="jump-native-two-gate-clock-coupling"></a>

**Can two Dazhuang instructions and their single-gate equivalent reveal whether the clock changed at the junction?** `MODEL` In §38.18 take $G=H_{+++,+--}$ (code $210$) and $D=H_{---,-++}$ (code $143$). Since $u_\alpha^2=-u_{-\alpha}$, the two signs cancel in the bilateral action, giving $G^2=D$ on every input spinor. Allocate master duration $t$ to the single gate and $t/2$ to each of the two gates. A passive clock accumulates phase, using one independently drawn zero frequency for both steps. The single rate $X$ and the two rates $X_1,X_2$ have the same marginal law. Put $S=(X_1+X_2)/2$, $L=\log2$ and $J=L/\sqrt2$. [Comparing native gate paths](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)

`ARGUED` At $L<t<\log3$, after subtraction of the smooth background, the prime $2$ contributes $J\mathbb E f(X)$ or $J\mathbb E f(S)$ with $f(x)=\sinh((tx-L)_+)$. Convexity gives $\mathbb E f(S)\le\mathbb E f(X)$. Equality at fixed $t$ holds precisely when almost every pair satisfies $X_1=X_2$ or $\max(X_1,X_2)\le L/t$. Whenever one rate clears the threshold and the rates differ, the interval between them contains a strictly convex segment. This identifies the couplings visible at that delay.

`CERT` Take rates $3/5$ and $4/5$ with equal marginal probabilities, and let $r=\Pr(X_1\ne X_2)$. At $t_*=5L/4$ the single-gate mean has an upward slope jump of $2J/5$. Only the pair of fast clocks reaches the prime at this setting, with probability $(1-r)/2$. The two-step jump is therefore $2J(1-r)/5$. Sharing the clock, redrawing independently, and always exchanging fast and slow give $2J/5,J/5,0$, respectively. Read three full-spectrum means at $t_*-\delta,t_*,t_*+\delta$ with $\delta=0.005$. The nearest other kink is over $0.12$ away, and all accumulated lags passed to the spectral trace $Y$ lie in $[0.5,1]$. By the [smooth-curvature bound for the three-point window](#jump-clock-prime-parity), absolute error at most $10^{-5}$ per mean bounds the jump error by $4\delta+4\cdot10^{-5}/\delta=0.028$. The three error intervals are disjoint.

<a id="jump-native-clock-jitter-flat-window"></a>

**Can two-leg clock switching be distinguished with an uncertain delay origin?** `MODEL` In the [three Dazhuang clock couplings](#jump-native-two-gate-clock-coupling), the slope kink lies at $t_*=5\log2/4$, with jump height $A$. The actual scan center is $t_c=t_*+\eta$, with one unknown offset $|\eta|\le\delta$ for all four settings. Let $G$ denote the unnormalized full-spectrum mean and form
$$
B=\frac{G(t_c+2\delta)+G(t_c-2\delta)-G(t_c+\delta)-G(t_c-\delta)}{\delta}.
$$

`ARGUED` A curvature contribution at distance $|v|$ from the center has weight $[(2\delta-|v|)_+-(\delta-|v|)_+]/\delta$. The weight is one on $|v|\le\delta$ and then decreases linearly to zero, with total area $3\delta$. The isolated kink therefore contributes exactly $A$ for every allowed offset. If the settings use a common offset distribution, independent of the clocks and supported in the allowed interval, the estimate can be averaged over that distribution. Unconstrained setting-dependent errors require their own bound.

Take $\delta=0.003$ and allow an offset as large as the half-width. The enlarged window contains only the target kink. All accumulated lags passed to $Y$ lie in $[0.5,1]$, where the absolute smooth curvature is at most four. With absolute errors at most $\epsilon=10^{-6}$ in the four raw means, $|B-A|\le12\delta+4\epsilon/\delta<0.038$. Neighboring jump heights for shared, independently redrawn and always-switched clocks differ by $(\log2)/(5\sqrt2)>0.098$, so their error intervals are disjoint even with the uncertain origin.

<a id="jump-clock-two-leg-quantile-band"></a>

**If each leg’s rate distribution is known, how far can the response at the prime $2$ vary?** `MODEL` In the [single- and double-gate clock experiment](#jump-native-two-gate-clock-coupling), give the legs equal duration and use one common independent zero. Write $q(v)$ for the quantile of their common marginal law, $0<v<1$. For $L=\log2<t<\log3$, put $f(x)=\sinh((tx-L)_+)$. After subtracting the smooth background and dividing by $J=L/\sqrt2$, the prime contribution is $\mathbb E f((X_1+X_2)/2)$. Its sharp lower and upper bounds are, respectively,
$$
\int_0^1 f\!\left(\frac{q(v)+q(1-v)}2\right)dv,\qquad
\int_0^1 f(q(v))\,dv .
$$

`ARGUED` For $a\le b,\ c\le d$, convex increments increase with the starting point, so $f((a+c)/2)+f((b+d)/2)\ge f((a+d)/2)+f((b+c)/2)$. On a finite grid of equal quantile masses, a coupling with the required marginals is a convex combination of permutation couplings. Successive exchanges give the largest value for the same ordering and the smallest for the reverse ordering. Approximate the quantiles by step functions and pass to the limit using the Lipschitz bound for $f$ on this interval. This also covers atomic marginals. One coupling attains each endpoint at every delay simultaneously. At any fixed delay, mixtures of the two couplings attain every intermediate value.

Under uniform hemisphere area and the saturating three-event clock calibration, $X$ is uniform on $[0,1]$. Oppositely ordered quantiles then give effective rate $1/2$ and zero response throughout the first-prime window. The same ordering gives $[\cosh(t-L)-1]/t$. For independent legs the density of the effective rate at $s\ge1/2$ is $4(1-s)$. Integrating from $s=L/t$ to one gives $4[\sinh(t-L)-(t-L)]/t^2$. All three values are in the same prime-contribution units $J$. [Three arc preparations](#jump-clock-arc-mixture-moments)

<a id="jump-native-clock-crossing-bound"></a>

**When the prime responses of the single gate and the two-step gate nearly agree, how often can a fast clock switch to a slow one at the junction?** `MODEL` Use the [passive clock on the Dazhuang gate](#jump-native-two-gate-clock-coupling). Allow any joint law for two rates in $[0,1]$, with both marginals equal to the single-gate law. Share a zero independent of the full pair and use the unnormalized width-one trace. Measure the calibrated prime-$2$ contributions at $L<t<\log3$, where $L=\log2$. Let $d$ be the single-gate contribution minus the two-step contribution, divided by $J=L/\sqrt2$, and put $q=L/t$. For a pair of rates $(x,y)$ the difference is
$$
\frac{f(x)+f(y)}2-f\big((x+y)/2\big),\qquad f(x)=\sinh((tx-L)_+).
$$

`ARGUED` Fix a margin $g>0$. If the slower rate is at most $q-g$ and the faster at least $q+g$, the pair contributes at least $tg/2$. To see this, decompose $f$ as $t(x-q)_+$ plus a convex remainder. For $x\le q\le y$ the midpoint gap of the hinge is exactly $t\min(q-x,y-q)/2$. The probability of crossing the threshold with this margin is therefore at most $2d/(tg)$. For pairs already in the fast region, $\min(x,y)\ge q+g$ gives $f''\ge t^2\sinh(tg)$ throughout the interval. Subtract $t^2\sinh(tg)x^2/2$ from $f$ and apply midpoint convexity to obtain
$$
\mathbb E\!\left[(X_1-X_2)^2\mathbf1_{\{\min(X_1,X_2)\ge q+g\}}\right]\le
\frac{8d}{t^2\sinh(tg)} .
$$
For example, let $t=4L/3$ and $g=1/20$. An upper bound of $0.001$ on $d$ then puts the probability of one rate at most $0.70$ and the other at least $0.80$ below $0.044$. If both calibrated prime contributions simultaneously have absolute errors at most $\epsilon$, the observed normalized difference plus $2\epsilon/J$ is an upper bound on $d$.

<a id="jump-native-clock-cubic-equality"></a>

**Can the trace test whether both legs ran at the same rate before reaching the first prime kink?** `MODEL` In the [single- and double-gate clock experiment](#jump-native-two-gate-clock-coupling), let $X_1,X_2\in[0,1]$ have the same law as the single-gate rate $X$, with arbitrary coupling. Write $S=(X_1+X_2)/2$. Use the unnormalized width-one trace $Y$, with one independent zero shared by both legs. Compare the single-gate and two-step traces through $\mathbb E[Y(tX)-Y(tS)]$. In the [pre-prime logarithmic expansion](#jump-clock-law-local-logarithm), the coefficient of $t\log t$ vanishes because $\mathbb EX=\mathbb ES$. If $C$ denotes the coefficient of $t^3\log t$, then
$$
32C=\mathbb E\big[(X_1+X_2)(X_1-X_2)^2\big].
$$
Indeed $12C=\mathbb EX^3-\mathbb ES^3$, and the average of two cubes minus the cube of their average is $3(x+y)(x-y)^2/8$.

`ARGUED` Thus $C\ge0$, and $C=0$ precisely when the two leg rates agree almost surely. Since $X_1+X_2\ge|X_1-X_2|$, the mean absolute rate discrepancy satisfies $\mathbb E|X_1-X_2|\le(32C)^{1/3}$. Assigning equal probability to $(d,0)$ and $(0,d)$ attains equality for every $0<d\le1$. If both rates are at least $\eta>0$, the root-mean-square discrepancy is at most $\sqrt{16C/\eta}$. For equal marginal weights at $3/5,4/5$ and mismatch probability $r$, one gets $C=7r/4000$. These bounds start with a recovered logarithmic coefficient. Its extraction from finite delay readings requires a [six-point error estimate](#jump-six-delay-third-clock-moment).

<a id="jump-native-single-delay-clock-sharing"></a>

**Can a comparison at one delay test whether both legs kept the same rate?** `MODEL` Two applications of the Dazhuang gate $G$ and the single gate $D$ give the same endpoint on every spinor. Give the single gate duration $t$ and each leg duration $t/2$. Within a record, carry one signed zero ordinate independent of the rates through the entire route. The passive clock accumulates scalar phase. Let the direct rate $X$ have the same marginal law as each of $X_1,X_2\in[0,1]$, with arbitrary dependence between the legs. Put $S=(X_1+X_2)/2$. Compare the unnormalized population means by $\Delta(t)=\mathbb E Y(tX)-\mathbb E Y(tS)$, with $Y(s)=2\sum_{\gamma>0}\cos(\gamma s)/(1+\gamma^2)$ counting multiplicities. [Gate endpoints and clock composition](#jump-native-two-gate-clock-coupling)

`ARGUED` Fix $0<t\le 1/10$. For $0<s\le t$ the explicit formula before the first prime signal and $|Y(s)|<0.047$ give
$$
Y''(s)\ge m(t)=\frac{1}{2\sinh t}-2\cosh(t/2)-0.047>0 .
$$
Subtracting $m(t)s^2/2$ from $Y(s)$ leaves a convex function on $(0,t]$, extending by continuity to $[0,t]$. Compare its values at $tX_1,tX_2$ with its value at their midpoint and take expectations. This gives
$$
\Delta(t)\ge \frac{m(t)t^2}{8}\,\mathbb E (X_1-X_2)^2 .
$$
At this one delay, the exact means agree if and only if both legs have the same rate almost surely. At $t=1/10$, the coefficient of the mean square exceeds $0.0036777$. If each measured mean has absolute error at most $10^{-6}$ and both readings coincide, the root-mean-square rate difference is below $0.02332$. This precision refers to the two calibrated population means. A proper-time interpretation requires a physical calibration between the clock and the worldline. [Explicit formula before the first prime signal](#jump-clock-law-local-logarithm)

<a id="jump-clock-local-entropy-of-legs"></a>

**How much rate mismatch is visible in the slope at zero delay?** `MODEL` In the passive clock experiment with two equal durations, the direct rate $X$ has the same law as each leg rate $X_1,X_2\in[0,1]$. A record draws one signed ordinate from the centered width-one spectral law independently of the entire rate pair and keeps that ordinate throughout. Write $S=(X_1+X_2)/2$ and compare the unnormalized full-spectrum means by $\Delta(t)=\mathbb E[Y(tX)-Y(tS)]$. Let $h(x)=x\log x$ with $h(0)=0$. Since $\mathbb E X=\mathbb E S$, the common $t\log t$ terms and the linear terms from the analytic part cancel. The remaining right slope is
$$
\Gamma=\lim_{t\downarrow0}\frac{\Delta(t)}t
=\frac12\mathbb E\!\left[\frac{h(X_1)+h(X_2)}2-h(S)\right].
$$
For $0<t\le1/2$, the second derivative of $Y(s)-h(s)/2$ is bounded in magnitude by $3$ on $(0,t]$. Bounding its midpoint difference by the quadratic remainder gives $|\Delta(t)/t-\Gamma|\le 3t\,\mathbb E(X_1-X_2)^2/8$, including stopped clocks. [Short-delay logarithmic expansion](#jump-clock-law-local-logarithm) · [Curvature bound](#jump-mean-clock-three-samples)

`ARGUED` Put $\mu=\mathbb E S>0$, $d=\mathbb E|X_1-X_2|$ and $f(u)=[(1+u)\log(1+u)+(1-u)\log(1-u)]/2$, taking continuous endpoint values. Set $u=|X_1-X_2|/(2S)$ for $S>0$ and zero otherwise. Substitution for each pair gives $2\Gamma=\mathbb E[Sf(u)]$. Weighting the pairs by $S/\mu$ gives $u$ mean $d/(2\mu)$. Convexity and $f''(u)=1/(1-u^2)\ge1$ yield
$$
\Gamma\ge\frac{\mu}{2}f\!\left(\frac d{2\mu}\right)\ge\frac{d^2}{16\mu}.
$$
Every feasible $d$ satisfies $d\le2\min(\mu,1-\mu)$. Swapping the two fixed rates $\mu\pm d/2$ with equal probabilities attains the first bound throughout that range when only $\mu$ and $d$ are fixed. If $\mu=0$, both rates vanish.

The slope also has an interpretation by sampling ordered rate pairs. With the weighted pair law above, label the first leg with probability $X_1/(2S)$ and the second otherwise. Each label has marginal probability $1/2$. Given the ordered pair, the relative entropy of the label distribution with respect to the uniform law is $f(u)$. The mutual information between the ordered pair and the label is therefore $2\Gamma/\mu$ in nats. The label belongs to this auxiliary randomized sampling rule. Measuring the information requires implementing the rule and recording its output.

<a id="jump-clock-finite-catalogue-curvature"></a>

**Can a finite zero catalogue reverse the sign of the same clock comparison?** `MODEL` In the equal-duration experiment, each leg rate $X_1,X_2\in[0,1]$ has the law of the direct rate $X$, and $S=(X_1+X_2)/2$. A record keeps one independent zero ordinate throughout. Suppose the catalogue contains every $0<\gamma\le H$ with multiplicity and is nonempty. Truncate the full sum directly, writing $Y_H(s)=\sum_{0<\gamma\le H}2\cos(\gamma s)/(1+\gamma^2)$. Compare $\Delta_H(t)=\mathbb E[Y_H(tX)-Y_H(tS)]$. For $0<t<\pi/(2H)$ each active cosine is strictly concave on $[0,t]$. Whenever the rates differ with positive probability, $\Delta_H(t)<0$. [Two-leg clock composition](#jump-native-two-gate-clock-coupling)

`ARGUED` Take $(0,1)$ and $(1,0)$ with equal probabilities, giving $S=1/2$. At fixed $H$, termwise expansion gives $\Delta_H(t)=-M_{2,H}t^2/8+O_H(t^4)$ with $M_{2,H}=\sum_{0<\gamma\le H}2\gamma^2/(1+\gamma^2)>0$. For the full spectrum, insert the local expansion $Y(s)=A(s)+\tfrac12\sinh(s)\log s$ into $[Y(0)+Y(t)]/2-Y(t/2)$ to obtain $\lim_{t\downarrow0}\Delta(t)/t=(\log2)/4$. For $\Delta_H(t)/t$, shrinking the delay first and then increasing the catalogue gives limit zero. Reversing the order gives $(\log2)/4$. [Full-spectrum expansion near zero delay](#jump-clock-law-local-logarithm)

One finite setting admits a certified sign. Put $s_H=H+1/2$ and $U(H)=1/s_H+1/(s_H-1)+\tfrac12\log(s_H/(2\pi))$. Each unnormalized mean has tail error at most $2U(H)/H$, so the difference has error at most $4U(H)/H$. At $H=10^4$ and $t=1/10$ this is below $0.001475$. For the alternating clocks above the explicit formula gives $Y''>2.942$ on $(0,1/10]$, hence $\Delta(t)>2.942t^2/8>0.003677$. The finite catalogue therefore gives $\Delta_H(t)>0.00220$. When sampling only retained ordinates, multiply the conditional cosine mean by the retained total weight before applying this estimate. [Spectral tail estimate](#jump-observer-clock-spectral-sampling)

<a id="jump-clock-integrated-memory-partitions"></a>

**How much drift en route can a finite memory window miss when every path arrives on schedule?** `MODEL` Let $v(u)\in[0,1]$ be the rate on a random path at normalized master time $u\in[0,1]$, jointly measurable in path and time. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A reference experiment draws a path from the same population, reads the mean rate of the memory window containing an independent uniform time $U$, and holds that rate for the entire run. Denote this window average on the level-$n$ dyadic grid obtained by successively halving every cell by $V_n$, and the instantaneous reading by $V=v(U)$. The moving clock instead accumulates the integrated rate $S$. Both experiments draw an ordinate from the centered width-one spectral law independently of the path and hold it fixed within a record. [Two-leg timing experiment](#jump-native-two-gate-clock-coupling)

`ARGUED` Fix $t=1/10$. Put $D_n=\mathbb E[Y(tV_n)-Y(tS)]$ and $D_\infty=\mathbb E[Y(tV)-Y(tS)]$. The explicit formula gives $Y''\ge m=2.942$ on $(0,t]$ for the unnormalized readout. The average in a parent window is the midpoint of its two child averages, hence $0=D_0\le D_1\le\cdots$. Along almost every path the dyadic averages converge to the instantaneous rate at almost every time. Boundedness and continuity of $Y$ give $D_n\uparrow D_\infty$. Applying Jensen's inequality within each window to the convex function $Y(s)-ms^2/2$ yields
$$
D_\infty-D_n\ge\frac{mt^2}{2}\,\mathbb E(V-V_n)^2.
$$
Consequently $D_\infty=0$ precisely when almost every path keeps its own constant rate almost everywhere in time. At any fixed resolution a path can use rate $0$ on the first half of each cell and $1$ on the second. Then $D_n=0$, and the next refinement detects the variation.

The accumulated clock obeys
$$
|Q(a)-aS|^2\le a(1-a)\int_0^1(v(u)-S)^2\,du,\qquad
\mathbb E\sup_{0\le a\le1}|Q(a)-aS|^2\le\frac{D_\infty}{2mt^2}.
$$
For the first inequality apply Cauchy–Schwarz to $\mathbf1_{[0,a]}-a$ and $v-S$. Rates $0,1$ on successive half intervals attain equality at $a=1/2$. The second bound uses $a(1-a)\le1/4$ and the window variance bound at $n=0$. Let $b=2^{-n}$ be the cell width and $Q_n$ the linear interpolant at its endpoints. At relative cell position $z$, the difference $Q-Q_n$ equals $bz(1-z)$ times the difference between the mean rates in the two subintervals. Thus $|Q-Q_n|\le b/4$. Applying the preceding bound to the cell averages and using the triangle inequality gives $(\mathbb E\sup_a|Q(a)-aS|^2)^{1/2}\le\sqrt{D_n/(2mt^2)}+b/4$. The zero-to-one switch in every cell attains the $b/4$ term when $D_n=0$. [Explicit formula before the first prime](#jump-clock-law-local-logarithm)

<a id="jump-clock-two-rate-single-zero-switch"></a>

**Can one coherent detection reveal a rate switch when only two rates are allowed?** `MODEL` In the equal-duration passive clock experiment the rates take two known values $x<y$. Put $d=y-x$ and $S=(X_1+X_2)/2$. Select a calibrated pair of zero ordinates $\pm g$, keeping the same signed ordinate through both legs and in a reference arm running at rate $x$. A balanced recombiner reads their relative phase. One port has probability $p=(1-\cos[gt(S-x)])/2$. This assumes coherent arms, unit visibility and a calibrated zero phase at the port. Both ordinate signs give the same probability. [Clock composition and zero preparation](#jump-native-two-gate-clock-coupling)

`ARGUED` Set $gt=2\pi/d$. A matched pair has $S=x$ or $y$ and gives zero probability at this port. A mismatched pair has $S=(x+y)/2$ and gives probability one. Thus the binary outcome records the switch on each trial, for any joint law of the two rates. The direct gate also gives zero counts at this port even when its rate is redrawn from the two values on every trial. For the rational arc rates $4/5,3/5$ at $\nu=1/3,1/2$, the setting is $gt=10\pi$.

Allow an error $|\delta|\le\eta$ in the realized gain-delay product, tracked by the reference arm. The phase error is at most $d\eta$. If $d\eta\le\pi$, the misclassification probability on each trial is at most $\sin^2(d\eta/2)$. For the rational pair above and $\eta=0.1$, this is below $10^{-4}$. Suppose the port records zero events in $300$ independent, identically prepared trials. Using the zero-count probability $(1-p)^{300}$ gives a one-sided $95\%$ confidence upper limit on the switch fraction of $1-0.05^{1/300}+10^{-4}<0.01004$. The experiment selects the same ordinate pair so that this gain calibration applies to every record.

<a id="jump-clock-parity-without-reference"></a>

**Which two-rate clocks admit a deterministic switch reading when the ordinate sign is unrecorded and the reference cannot track it?** `MODEL` The equal-duration legs have known possible rates $0\le x<y\le1$. Each record keeps one ordinate, with equally probable signs. Write $d=y-x$ and $\theta=gt>0$, where $g$ is the selected height. A balanced recombiner with no sign tag gives cosine readout $\cos(\theta z)$ at rate $z$. An additional common instrument phase $\beta$ multiplies this reading by $\cos\beta$ after averaging over signs. Require both matched records ($z=x,y$) to reach one port with certainty and switched records ($z=(x+y)/2$) to reach the other. [Equal-duration experiment](#jump-native-two-gate-clock-coupling)

`ARGUED` Set the instrument phase to zero. Both endpoints require $\theta x=\pi a,\ \theta y=\pi b$ for integers $a,b$ of the same parity. The midpoint reaches the other port precisely when $b-a=2k$ with $k$ a positive odd integer. The permitted settings are therefore exactly
$$
\theta=\frac{2\pi k}{d},\qquad k\ {\rm odd},\qquad 2k\,\frac{x}{d}\in\mathbb Z .
$$
If $x/d=p/q$ in lowest terms, the divisibility condition is $q\mid 2k$. An odd solution exists precisely when $4\nmid q$, in which case the smallest $k$ is $q/\gcd(q,2)$. An irrational ratio never attains a deterministic reading at any finite setting. For $x=3/5,y=4/5$ the ratio is $3$ and $\theta=10\pi$ suffices. For $x=1/10,y=1/2$, the ratio is $1/4$. Every candidate setting with odd $k$ makes all three cosines zero, giving equal probabilities at both ports. A reference arm that physically accumulates phase $\pm\theta x$ from the same signed ordinate reads $\cos[\theta(z-x)]$, restoring discrimination at $k=1$ for every two-rate pair. The condition therefore specifies which phase reference an observer needs for this readout.

<a id="jump-clock-reference-marginal-error"></a>

**How much can a change in reference preparation affect the test for equal leg rates?** `MODEL` Each leg takes half the master duration and has a rate in $[0,1]$. Let $R$ select the rate of one leg uniformly and put $S=(X_1+X_2)/2$. The direct route draws $X$ from a separate law $P$. Suppose calibration bounds the first Wasserstein distance between $P$ and the law $Q$ of $R$ by $\epsilon\le1$. Thus the laws can be coupled with mean absolute rate difference at most $\epsilon$. Each record retains one independent signed ordinate throughout. Fix $t=1/10$. The measured comparison is $D=\mathbb E[Y(tX)-Y(tS)]$, and the ideal random-leg reference would give $J=\mathbb E[Y(tR)-Y(tS)]$. [Short-delay curvature and monotonicity of the spectral readout](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

`ARGUED` Write $\omega_t(u)=Y(0)-Y(tu)$. On $[0,t]$ the function $Y$ decreases and is convex. Its largest drop across an interval of length $tu$ starts at zero, so $|Y(tx)-Y(ty)|\le\omega_t(|x-y|)$. Since $\omega_t$ increases and is concave, apply Jensen's inequality to the chosen coupling to obtain $|D-J|\le\omega_t(\epsilon)$. The pair $P=\delta_0,\ Q=\delta_\epsilon$ attains this error. If the estimate $\widehat D$ of the difference has absolute error at most $e$, the curvature bound $Y''\ge m=2.942$ gives
$$
\mathbb E (X_1-X_2)^2\le\frac8{mt^2}\,[\widehat D+e+\omega_t(\epsilon)] .
$$

The short-delay expansion gives $\omega_t(\epsilon)=(t\epsilon/2)\log(1/\epsilon)+O_t(\epsilon)$. Even matching the two mean rates allows an error of this order. Take $P=(\delta_0+\delta_1)/2$ and $Q=(\delta_\epsilon+\delta_{1-\epsilon})/2$ with $0<\epsilon<1/2$. The increasing coupling gives $W_1=\epsilon$ and both means equal $1/2$. The half of the mass near zero contributes $(t\epsilon/4)\log(1/\epsilon)+O_t(\epsilon)$ to the readout discrepancy. The half near unit rate contributes $O_t(\epsilon)$. If both preparations have a common positive rate floor $a$, then $Y'$ is bounded on $[ta,t]$ and the readout error is at most $t\sup_{[ta,t]}|Y'|\,\epsilon$. [Logarithmic term at zero delay](#jump-clock-law-local-logarithm)

<a id="jump-clock-switch-absolute-calibration"></a>

**For arcs at parameters $1/3$ and $1/2$, can one short-delay comparison estimate the fraction that switched layers?** `MODEL` The rates are $4/5$ and $3/5$. The two legs run for $t/2$ each with the same independent ordinate, and $r=\Pr(X_1\ne X_2)$. Since each leg has the direct rate law, the two switching directions have probability $r/2$ apiece. At total delay $t=1/10$, the direct unnormalized full-spectrum mean minus the two-leg mean is exactly $rK$, with
$$
K=\tfrac12[Y(0.06)+Y(0.08)]-Y(0.07).
$$
Matched records cancel term by term. Both switching directions run at effective rate $7/10$. [Passive clock on the Dazhuang gate](#jump-native-two-gate-clock-coupling)

`ARGUED` Put $a=0.06,b=0.08$ and $w(s)=\min(s-a,b-s)/2$. Two integrations give $K=\int_a^b w(s)Y''(s)\,ds$, with $\int_a^b w=1/20000$. The explicit formula gives $Y''=Y+A$, where $|Y|<0.047$ and $A(s)=e^{s/2}/(2\sinh s)-2\cosh(s/2)$. The first term has logarithmic derivative $1/2-\coth s<0$, so $A$ decreases. [Explicit formula before the first prime signal](#jump-clock-law-local-logarithm)

`CERT` Divide $[a,b]$ into $1000$ equal cells. On each cell $[l,h]$ multiply its weight $(h-l)(w(l)+w(h))/2$ by $A(h)$ for a lower sum and by $A(l)$ for an upper sum. Rounding outwards gives respective bounds $0.0002706740$ and $0.0002707772$ on $\int wA$. For reproduction, sum the degree-twelve Taylor polynomial of $e^z$, bound its positive-argument remainder by $z^{13}/[13!(1-z/14)]$, and use reciprocals for negative exponents. Allowing $0.047/20000$ for the integral of $Y$ yields
$$
0.00026832<K<0.00027313.
$$
For example, if each route mean has absolute error at most $10^{-6}$ and the measured difference is $0.000135$, then $0.486<r<0.511$. This interval includes the errors in both measured means and in the full-spectrum calibration.

<a id="jump-clock-open-arc-random-cut"></a>

**How can one test accumulated timing error on an open arc from the past pole to the future pole?** `MODEL` On a path let $v(u)\in[0,1]$ be the rate at normalized master time $0\le u\le1$. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A clock holding the path's mean rate and the clock following the path both read $S$ on arrival. Their discrepancy en route is $F(a)=Q(a)-aS$. Independently of the path, draw one cut with density $6a(1-a)$. With probability $a$ read the first leg's average $Q(a)/a$, otherwise read the second leg's average $[S-Q(a)]/(1-a)$. Denote the selected rate by $R$. The experimenter randomizes the choice. Subtracting cumulative readings at segment endpoints gives the segment means after division by their durations.

`ARGUED` Conditional on the path and cut, $R$ has mean $S$. Its possible deviations are $F(a)/a$ and $-F(a)/(1-a)$, with conditional variance $F(a)^2/[a(1-a)]$. Integration against the cut density gives the exact identity
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
Hold the selected rate throughout a probe or probe the whole-path mean rate for the same delay. Each record independently samples a signed ordinate from the complete width-one spectral law. At $t=1/10$ the difference of unnormalized population readings $D=\mathbb E[Y(tR)-Y(tS)]$ satisfies $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$, where $m=2.942$ bounds $Y''$ below. Thus $D=0$ precisely when almost every path keeps its own constant rate almost everywhere. Indeed $F$ is absolutely continuous and $F'=v-S$ almost everywhere. [Spectral curvature and clock preparation](#jump-native-single-delay-clock-sharing)

For instance, take arc parameter $\nu=1/3$ in the first half and $\nu=1/2$ in the second. The rates are $4/5,3/5$, giving $S=7/10$ and $F(a)=\min(a,1-a)/10$. Then $\int F^2=1/1200$ and the selected segment rate has mean-square discrepancy $1/200$. In this model the accumulated clocks differ by $1/20$ at the equator and agree at the endpoint.

<a id="jump-clock-moving-window-blindness"></a>

**Does sliding the start of a memory window reveal every variation missed by a fixed cut?** `MODEL` Suppose the same path repeats exactly with master period one and rate $v(u)\in[0,1]$. Repetition is a separate preparation assumption. The whole-period average is $S=\int_0^1 v$. Starting at a time $U$ chosen uniformly and independently of the path, read the mean $R_h=h^{-1}\int_U^{U+h}v(u)\,du$ over width $h\in(0,1)$, continuing into the next period if necessary. The reference holds that measured rate throughout its run. The moving clock accumulates a full period. Each preparation independently samples a signed ordinate from the centered width-one full spectrum and keeps it throughout the record. Compare the unnormalized population means by $D_h=\mathbb E[Y(tR_h)-Y(tS)]$ at $t=1/10$. [One-delay readout](#jump-native-single-delay-clock-sharing)

`ARGUED` On each path $\mathbb E_U R_h=S$. Write $\widehat v_k=\int_0^1 v(u)e^{-2\pi iku}\,du$ and $\operatorname{sinc}(z)=\sin(z)/z$. Integrating each Fourier mode over the window, then using Parseval's identity and the curvature bound $m=2.942$, gives
$$
D_h\ge\frac{mt^2}{2}\,\mathbb E\sum_{k\ne0}|\widehat v_k|^2\operatorname{sinc}^2(\pi kh).
$$
The exact gap vanishes precisely when almost every path has all its nonconstant Fourier modes supported on $kh\in\mathbb Z$, since then its window average equals $S$ almost everywhere. Width $h=p/q$ in lowest terms misses all multiples of $q$. For any finite family of rational widths the least common multiple of the denominators still gives an invisible harmonic. An exact reading at one irrational width determines whether the rate is constant along almost every path.

For example, $v(u)=[1+\cos(12\pi u)]/2$ evades every translated window of widths $1/2$ and $1/3$. Precision matters even at an irrational width. The rates $v_k(u)=[1+\cos(2\pi ku)]/2$ all have variance $1/8$, but their means over every fixed positive width converge uniformly to $1/2$ as $k\to\infty$, so $D_h\to0$. Both the width and the measurement error enter a quantitative test for rate variation.

<a id="ou-rational-clock-window-powers"></a>

**How many rational window widths reveal the powers of a periodic clock when the start is unlabelled?** `MODEL` Repeat the same real rate $v(u)$ along each prepared path, with period one. Write $S$ for that path’s full-period mean. For a fixed width $h$, draw an independent uniform starting point $U$ on the period and read $R_h=h^{-1}\int_U^{U+h}v(u)\,du$, extending the path periodically. Assume the centred second moment can be measured on each path and averaged over the same path preparation, giving $V(h)=\mathbb E(R_h-S)^2$. Suppose every path has nonzero Fourier frequencies only at $1\le |k|\le N$. Write $P_k=2\mathbb E|\widehat v(k)|^2$ for $k=1,\ldots,N$.

`ARGUED` Exactly $N$ widths suffice. Put $q=2N+1$ and take $h_m=m/q$ for $1\le m\le N$. Set $D_m=h_m^2V(h_m)$ and complete the table with $D_0=0$ and $D_{q-m}=D_m$. Averaging over the start cancels cross terms between distinct frequencies. The magnitude of the window multiplier at $k$ is $|\sin(\pi k h)/(\pi k h)|$. Hence
$$
D_m=\sum_{k=1}^N\frac{P_k}{2\pi^2k^2}\big(1-\cos(2\pi km/q)\big),\qquad
P_k=-\frac{8\pi^2k^2}{q}\sum_{m=1}^N D_m\cos(2\pi km/q).
$$
The inverse follows from orthogonality on the $q$-point Fourier grid. With fewer than $N$ preset widths, the linear map from the $N$ powers to these moments has a nonzero kernel. A sufficiently small perturbation of a small, strictly positive power vector along the kernel gives two distinct power tables with identical readings. Both are realized by low-amplitude cosine sums with mean $1/2$ and values in $[0,1]$. This proves minimality for observations of these second moments alone.

If each estimate of $V(h_m)$ has absolute error at most $\epsilon$, the inverse and $\sum_{m=1}^N m^2=N(N+1)q/6$ give
$$
|\widehat P_k-P_k|\le\frac{4\pi^2 k^2 N(N+1)}{3q^2}\,\epsilon.
$$
This propagates errors in the estimated second moments. For frequencies known to lie in a finite set $K$ of positive integers, choose an odd $q$ for which all $k\in K$ are nonzero and distinct modulo $q$ up to sign. Fourier orthogonality separates their powers, so the half-grid measurement matrix has full column rank. Any $|K|$ linearly independent rows suffice, and the smallest singular value of that submatrix certifies the error amplification. If two frequencies fall in the same nonzero residue pair $\{r,-r\}$ modulo $q$, every width $m/q$ reads only their combined contributions $P_k/k^2$ in that residue class. Even full recovery of the powers leaves the harmonic phases undetermined by these uniform-start second moments.

<a id="jump-clock-random-width-excursion"></a>

**Can randomized widths expose drift anywhere along a repeated path?** `MODEL` Fix a path repeating every unit of master time, with rate $v\in[0,1]$ and mean $S$. Put $F(u)=\int_0^u(v-S)$ and extend it periodically. Choose a uniform start $U$ independently of the path and independently draw width $H\in(0,1)$ with density $3h^2$. Let $R$ be the mean rate in that window. Each path gives $\mathbb E(R\mid v)=S$ and
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
The width density cancels the squared denominator from averaging over the window. Integration over a full period gives the second equality. The period and held-window experiments use the same population of profiles and probe duration. Each record independently samples a signed ordinate from the centered width-one full spectrum and holds it fixed. At $t=1/10$ the gap in the unnormalized readings satisfies $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$ with $m=2.942$. It vanishes precisely when almost every path keeps a constant rate almost everywhere. [One-delay strong convexity bound](#jump-native-single-delay-clock-sharing)

`ARGUED` Write $B=\max F-\min F$. For $0<S<1$, the derivative of $F$ lies between $-S$ and $1-S$. On the way from the minimum to the maximum, the time spent crossing a height interval is at least its width divided by $1-S$. The return journey adds at least its width divided by $S$. Backtracking is allowed. Integrate a nonnegative continuous weight $w(F)$ against $F'\le1-S$ on the outward arc and against $-F'\le S$ on the return. Taking $w(y)=(y-\bar F)^2$ gives
$$
V\ge\frac{1}{S(1-S)}\int_{\min F}^{\max F}(y-\bar F)^2\,dy
\ge\frac{B^3}{12S(1-S)} .
$$
The weight $w=1$ gives the feasible range $B\le S(1-S)$. Throughout this range the variance bound is attained by climbing and descending at the maximal slopes and spending the remaining time at the midpoint height. For $S=0$ or $1$ the rate is constant. Combining the bounds gives $\mathbb E B^3\le D/(mt^2)$. The excursion $B$ is the largest relative drift between any two points on the path and is independent of the observer's clock origin.

<a id="jump-clock-full-spectrum-peak-exposure"></a>

**Does the zero catalogue change the number of random cuts needed to detect a small timing excursion?** `MODEL` A repeatable path has whole-path mean rate $0<S<1$, $F(u)=\int_0^u(v-S)$, $0\le v\le1$, and peak $\max |F|\ge A>0$. Independently choose a uniform cut on each trial. Two arms use the same signed ordinate to compare the accumulated clock with its mean-rate reference. Assume coherent arms, unit visibility and a calibrated zero phase. Draw each signed ordinate with probability $[(1+\gamma^2)Y(0)]^{-1}$ from the full catalogue, counting multiplicity. Fix the exposure at $t=1/10$. The relative phase is $t\gamma F(u)$. Averaging over this preparation gives dark-port probability $[Y(0)-Y(tF(u))]/[2Y(0)]$.

`ARGUED` Write $c=S(1-S)$. Reaching a peak and returning to zero takes at least $1/c$ units of time per unit of height traversed in both directions together. Weight this passage by the nonnegative even port probability. For $0<A\le c$ the minimum single-record detection probability is
$$
p_\infty(A)=\frac{1}{2Y(0)c}\int_0^A [Y(0)-Y(tx)]\,dx
=\frac{t}{8Y(0)c} A^2\log(1/A)+O_{t,S}(A^2).
$$
Using rate $1$ and then $0$ to reach height $A$ and return as fast as possible, and spending the remaining time at $F=0$, attains the bound. The asymptotic uses $Y(s)=H(s)+\frac12\sinh(s)\log s$ with $H$ analytic at zero. [Local expansion of the full spectral trace](#jump-clock-law-local-logarithm)

For a fixed finite catalogue, normalize by the retained mass and denote its second moment by $M_2=\mathbb E\gamma^2>0$. The same cut and path optimization give $p_{\rm fin}(A)=t^2 M_2 A^3/(12c)+O(A^5)$. To detect at least one event on the worst admissible path with miss probability at most $\alpha\in(0,1)$ requires $\lceil\log\alpha/\log(1-p)\rceil$ independent records. With $S,t,\alpha$ fixed, the full spectrum takes $\Theta(A^{-2}/\log(1/A))$ records, and a fixed finite catalogue takes $\Theta(A^{-3})$. These counts refer to ideal detections. The instrument cost of preparing unbounded ordinates requires a separate specification.

<a id="jump-clock-cut-ordinate-maximal-drift"></a>

**Two clocks agree on arrival but once differed by $A$. What is the least chance a random inspection detects it?** `MODEL` Fix a path with rate $v\in[0,1]$ and whole-path mean $0<S=\int_0^1v<1$. At an independent uniform cut $u$, compare the accumulated clock with a reference calibrated to the same path's mean. Put $F(u)=\int_0^u(v-S)$ and $A=\max|F|$. Both arms use the same signed ordinate. After subtracting the common phase, an ideal balanced interferometer gives conditional dark-port probability $\sin^2(\theta F(u)/2)$, where $\theta$ is the selected absolute ordinate times the calibrated gain and exposure. This requires coherent arms, known $S$ and unit visibility. Reading the output at the endpoint requires preserving the relative phase after the cut. [Accumulated timing on the path](#jump-clock-integrated-memory-partitions)

`ARGUED` Write $c=S(1-S)$. Then $A\le c$. For a positive peak $A$, the slope bounds $F'\le1-S$ and $-F'\le S$ require at least $A/(1-S)$ to reach it and $A/S$ to return to zero. A negative peak exchanges the two durations. Integrating a nonnegative continuous weight $w(F)$ against these slope bounds shows that its time integral on the two sides of a positive peak is at least $\int_0^A w(z)\,dz/c$, even with backtracking. At a negative peak the corresponding weight is $w(-z)$. The even weight $w(z)=\sin^2(\theta z/2)$ therefore gives the exact least dark-port probability
$$
p_{\min}(\theta,A,S)=\frac{A-\sin(\theta A)/\theta}{2S(1-S)} .
$$
This holds for every positive $\theta$. It is attained by using rate $1$ for duration $A/(1-S)$, rate $0$ for $A/S$, and rate $S$ for the remaining time. The rates are model parameters. A timelike relativistic clock approximates rate zero in the light-speed limit.

At $\theta=4\pi$, the conditional port probability increases from zero to one over $0\le |F|\le1/4$. Opposite signs of the drift have the same reading. Suppose the same path is reproducible and has peak drift at least $A$. With independent cuts and detections, the probability of zero counts in $N$ records is at most $[1-p_{\min}(\theta,A,S)]^N$. Intermediate readings thus give a quantitative comparison between clocks that agree at the endpoints.

<a id="jump-clock-minimum-phase-exposure"></a>

**If the observer can change the phase gain on every trial, what is the least total cost of detecting peak timing drift?** `MODEL` On a reproducible path fix the whole-path mean rate $0<S<1$, write $c=S(1-S)$, and suppose the maximum accumulated timing discrepancy is at least $0<A\le c$. Each record selects a gain $\theta>0$ before drawing its independent uniform cut $u$. The dark-port probability is $\sin^2(\theta F(u)/2)$, where $F(u)=\int_0^u(v-S)$. Assign cost $\theta$ to that record and accumulate cost until the first dark count. This resource model describes an ideal apparatus with adjustable exposure or reference gain.

`ARGUED` A triangular discrepancy of height $A$ climbs and returns at the maximal allowed speeds, then stays at zero. The same path minimizes the click probability for every $\theta$, giving $p_{\min}=A[1-\sin(\theta A)/(\theta A)]/(2c)$. With $z=\theta A$,
$$
\frac{p_{\min}}{\theta}=\frac{A^2}{2c}\frac{z-\sin z}{z^2}\le\frac{A^2}{2\pi c}.
$$
The last fraction has its unique global maximum at $z=\pi$. The derivative has numerator $2\sin z-z(1+\cos z)$, positive on $(0,\pi)$ by $\tan(z/2)>z/2$, and negative on $(\pi,2\pi)$. For $z\ge2\pi$, use $(z+1)/z^2<1/\pi$. The fixed setting $\theta=\pi/A$ therefore needs at most $2c/A$ independent trials on average for the first click, and its worst-case expected total cost is $2\pi c/A^2$.

The same triangular path gives a lower bound for adaptive choices. Conditional on the history before trial $j$, its success probability satisfies $p_j\le\theta_j A^2/(2\pi c)$. For a strategy whose first click time $T$ is almost surely finite, $\mathbb E\sum_{j=1}^T p_j=1$, since the expectations sum the probabilities of first success on each trial. Hence $\mathbb E\sum_{j=1}^T\theta_j\ge2\pi c/A^2$. For example, at $S=1/2,A=1/20$ the optimum gain is $20\pi$, the worst single-record success probability is $1/10$, and the expected total cost is $200\pi$. These figures count gain selected before the cut. Fixed overheads per detection depend on the instrument.

<a id="jump-clock-fraction-of-full-peak-signal"></a>

**How high must the catalogue reach to retain a fixed fraction of the signal from peak drift $A$?** `MODEL` Fix the exposure $t=1/10$ and put $w=tA$, $c=S(1-S)>0$. In the uniform-cut coherent dark-port experiment draw only ordinates $0<|\gamma|\le H$, normalizing by the retained mass $Z_H=2\sum_{0<\gamma\le H}(1+\gamma^2)^{-1}$ and counting multiplicities. The two arms share the draw. Among paths with peak at least $A$, the fastest possible climb and return gives the weakest signal. Integrating each frequency's port probability over that triangular discrepancy yields
$$
p_H(A)=\frac{A}{2cZ_H}\sum_{0<\gamma\le H}\frac{2[1-\operatorname{sinc}(w\gamma)]}{1+\gamma^2},
\qquad \operatorname{sinc}(x)=\sin(x)/x .
$$

`ARGUED` As $A\downarrow0$, choose $H=L/w$ with fixed $L>0$, and denote the full catalogue's weakest signal by $p_\infty(A)$. The retained fraction tends to
$$
\frac{p_H(A)}{p_\infty(A)}\longrightarrow
\Phi(L)=\frac4\pi\int_0^L\frac{1-\operatorname{sinc}u}{u^2}\,du .
$$
Indeed the positive-ordinate count $N(T)=T[\log(T/(2\pi))-1]/(2\pi)+O(\log T)$ gives weak convergence of $w\,dN(u/w)/\log(1/w)$ to $du/(2\pi)$ on fixed positive intervals. Near zero the factor $[1-\operatorname{sinc}u]/(u^2+w^2)$ is uniformly bounded and the limiting upper mass of $[0,\delta]$ is $O(\delta)$. Also $Z_H\to Y(0)$. This gives the integral with finite upper limit. For the full coefficient one can use $\operatorname{sinc}u=\int_0^1\cos(ru)\,dr$ and $\int_0^\infty(1-\cos v)v^{-2}dv=\pi/2$ to check that the full integral is $\pi/4$. The fraction increases strictly from zero to one as $L$ increases, with $\Phi(L)=2L/(3\pi)+O(L^3)$ near zero. For example $0.5523<\Phi(3)<0.5525$ and $0.9025<\Phi(13)<0.9027$. These are limiting fractions. To reproduce them, integrate the power series for $1-\operatorname{sinc}u$ after division by $u^2$. Sum $(-1)^{j+1}L^{2j-1}/[(2j-1)(2j+1)!]$ from $j=1$ to $50$, bound the remainder by the first omitted term and multiply by $4/\pi$. [Frozen critical-line input and zero spectrum](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Under an instrument cost of $t|\gamma|$ per record, partial summation against the zero count gives $\mathbb E_H[t|\gamma|]\sim t(\log H)^2/[2\pi Y(0)]$. Each record independently redraws its ordinate and cut. The next cost is incurred when earlier records have produced no click, giving worst expected total cost $\mathbb E_H[t|\gamma|]/p_H(A)$ until the first click. This is asymptotic to $[4c/(\pi\Phi(L))]A^{-2}\log(1/A)$. Under this cost model the untruncated width-one law already has infinite expected cost for a single record. Both the signal fraction and the cost refer to the specified spectral preparation.

<a id="jump-clock-optimal-fixed-cuts"></a>

**Once the initial and final poles are marked, how many more marks guarantee sensitivity to a peak drift $A$?** `MODEL` Fix a repeatable open arc with mean rate $0<S<1$. Set $c=S(1-S)$ and $F(u)=\int_0^u(v-S)$, with $0\le v\le1$. Both endpoints have $F=0$. Read the accumulated clock discrepancy at $n$ marked interior times. First consider exact readings, then finite sampling at a phase port.

`ARGUED` Suppose $|F|\le\delta$ at every mark and endpoint. On a gap of width $b$, the upper discrepancy at distance $x$ from the left endpoint is at most $\delta+\min((1-S)x,S(b-x))$. For negative drift exchange $S$ and $1-S$. Thus $|F|\le\delta+cb$ throughout the gap. In particular, when every mark reads zero and the longest gap has width $b_{\max}$, a peak of height $cb_{\max}$ can still occur. On that gap alone take rate $1$ for time $Sb_{\max}$ and rate $0$ for time $(1-S)b_{\max}$, using rate $S$ elsewhere. A timelike worldline approximates the model's zero rate in the light-speed limit.

Equal spacing minimizes $b_{\max}$ at $1/(n+1)$. For $0<A\le c$, the least number of marks guaranteeing a nonzero exact reading on every path with peak at least $A$ is therefore $\lfloor c/A\rfloor$. When $c/A$ is an integer, one fewer mark leaves just enough room to hide a peak of height $A$. Even if the observer chooses the next mark from earlier exact readings, the partition generated by an all-zero history admits the same counterexample. [Accumulated timing within a memory window](#jump-clock-integrated-memory-partitions)

For example, at $S=1/2,A=1/20$ four equally spaced interior marks can miss the excursion. Five equally spaced interior marks guarantee $|F|\ge1/120$ at some mark. At each mark make $N$ independent coherent probes with phase gain $\theta=4\pi$, giving conditional dark-port probability $\sin^2(2\pi F)$. Since $|F|\le1/4$, the probability of zero counts at all marks is at most $[1-\sin^2(\pi/60)]^N$. This bound assumes a calibrated phase reference and known mean rate.

<a id="jump-clock-unlabelled-cut-time-origin"></a>

**Do identical cut histograms at every gain imply that two clocks agree at the same marked time?** `MODEL` Use only the rates $4/5,3/5$ from arc parameters $\nu=1/3,1/2$. Split the run into two blocks, using the faster rate in the first half of each block and the slower rate in the second. The first path takes block lengths $1/3,2/3$ in that order. The second takes $2/3,1/3$. Both have mean rate $S=7/10$. Within each block the clock discrepancy $F(u)=\int_0^u(v-S)$ traces a triangle with slopes $\pm1/10$ and returns to zero at the block endpoints.

`ARGUED` A block of length $b$ has peak $b/20$. At a uniform time in the block the ascending and descending branches each distribute the reading uniformly on $[0,b/20]$. Discarding the time label of a uniform cut thus gives the same law on both paths,
$$
\tfrac13\,{\rm Unif}[0,1/60]+\tfrac23\,{\rm Unif}[0,1/30].
$$
This includes any observation depending only on the current discrepancy, at any gain and under any independent zero preparation. If the two-block profile repeats periodically, an observer can make several readings at fixed offsets from one anonymous uniform start. The second periodic profile is a translate of the first by $1/3$, so even the joint law of all the ordered readings agrees. This multiple-time statement uses the repeated preparation.

Retaining the initial pole as a time mark gives a decisive test. At $u=1/3$ the first path has $F=0$ and the second $F=1/30$. Drive the mean-rate reference and moving clock with the same selected ordinate and use phase gain $\theta=30\pi$. The ideal balanced recombiner gives respective dark-port probabilities $\sin^2(\theta F/2)$ of $0$ and $1$. The pole mark specifies which pair of events the observer compares. [Accumulated timing discrepancy](#jump-clock-integrated-memory-partitions)

### Identifying an ordered rate pair from duration splits {#jump-clock-identify-ordered-pair}

Vary the relative leg durations while keeping the marginal rate law fixed. The resulting reading can distinguish features of the joint preparation.

<a id="jump-clock-grid-split-reconstruction"></a>

**How can one duration ratio identify which clock rate followed which?** `MODEL` Calibrate both legs to the same equally spaced catalogue $x_i=a+i(b-a)/(m-1)$, $0\le i<m$, where $m\ge2$, $0<a<b\le1$ and $b/a<\log3/\log2$. The ordered pair $(i,j)$ has unknown probability $p_{ij}$. Share one independently sampled zero across the two steps and scan the master delay $t$ at fixed split. Give the first leg duration $t/(m+1)$ and the second $mt/(m+1)$. Their effective rate is
$$
S_{ij}=\frac{x_i+mx_j}{m+1}=a+(i+mj)\Delta,\qquad \Delta=\frac{b-a}{m^2-1}.
$$
The index $i+mj$ takes every value from $0$ through $m^2-1$ exactly once.

`ARGUED` At $t_{ij}=\log2/S_{ij}$, only this pair reaches the first prime, and all physical delays are below $\log3$. The full mean’s slope therefore jumps by $J S_{ij}p_{ij}$, where $J=(\log2)/\sqrt2$. Dividing by the known factor recovers this cell probability, including a zero probability. For any duration ratio all $m^2$ effective rates lie in $[a,b]$, so their smallest separation is at most $\Delta$. The specified ratio attains the bound. In master delay the closest pair occurs at the fast end, with separation $(\log2)\Delta/[b(b-\Delta)]$.

`CERT` Take $m=4,\ a=2/3,\ b=5/6$. At duration ratio $1:4$, the sixteen effective rates are spaced by $1/90$ and the closest two kinks are more than $0.0112$ apart. Use the [three-point window](#jump-clock-prime-parity) of half-width $0.003$ at each setting. All physical delays lie in $[0.5,1]$ and the absolute smooth curvature is below four. If each mean has error at most $10^{-6}$, each recovered $p_{ij}$ has absolute error at most $(4\cdot0.003+4\cdot10^{-6}/0.003)/(aJ)<0.041$. This one duration ratio requires a scan across sixteen kinks.

<a id="jump-clock-exchangeable-split-alias"></a>

**If the two legs are exchangeable, can a full equal-duration spectrum tell how their clocks are paired?** `MODEL` Take rates $x_i=2/3+i/18$ for $0\le i\le3$. Each preparation draws an ordered index pair $(i,j)$. Its law is symmetric in the two legs. The detector reads the effective rate through the phase accumulated at one common zero frequency drawn independently of the indices.

`ARGUED` Expand $H(z,w)=(z-1)(w-1)(z-w)^2$, with coefficients $h_{ij}$ of $z^iw^j$. Prepare two populations with respective probabilities $\max(h_{ij},0)/6$ and $\max(-h_{ij},0)/6$. Each has total mass one and is symmetric. The identities $H(z,1)=H(1,w)=0$ give the same single-leg marginals, and $H(z,z)=0$ gives the same distribution of $i+j$. The equal-duration effective rates thus have identical laws, including the exact full-spectrum mean at every delay. Four rates are the minimum needed for this exchangeable ambiguity on a single equally spaced catalogue. The generating polynomial of any such difference must be divisible by $z-1,w-1,z-w$. Symmetry makes the quotient after division by $z-w$ antisymmetric, so it vanishes again on the diagonal. A nonzero difference therefore has degree at least three in each variable.

`CERT` Give the legs durations $t/3,2t/3$. The effective rate becomes $s_k=2/3+k/54$ with $k=i+2j$. The coefficient of $z^6$ in $H(z,z^2)$ is $-3$, so the probability difference at $s_6=7/9$ is $-1/2$. At $t_*=9\log2/7$ only this rate reaches the first prime, giving a slope jump difference of $-7\log2/(18\sqrt2)$, first minus second. Take a three-point window of half-width $0.005$. The nearest other kink lies more than $0.020$ away, and all physical delays lie in $[0.5,1]$. With absolute errors at most $10^{-5}$ per raw mean, the jump error is at most $0.028$ for each population, leaving an observed difference of magnitude greater than $0.13$. [Three-point jump error](#jump-clock-prime-parity)

<a id="jump-clock-splice-joint-law"></a>

**If the two rates can vary continuously, how many duration splits identify their joint distribution?** `MODEL` Draw an ordered pair $(X_1,X_2)$ on $[0,1]^2$ and use the same independent zero on both legs. Give them durations $wt,(1-w)t$, holding the clock preparation fixed. The exact delay curve is $\mathbb E Y(tS_w)$, where $S_w=wX_1+(1-w)X_2$. The [logarithmic coefficient inversion](#jump-clock-law-local-logarithm) gives the distribution of $S_w$ from any open interval inside $0<t<\log2$. Each split here uses an interval of exact means.

`ARGUED` Any infinite set of distinct splits suffices. For $n\ge1$,
$$
\mathbb E S_w^n=\sum_{j=0}^n\binom nj w^j(1-w)^{n-j}\,\mathbb E[X_1^jX_2^{n-j}].
$$
The right side is a polynomial of degree at most $n$ in $w$, fixed by its values at $n+1$ distinct splits. The basis functions are independent because division by $(1-w)^n$ gives powers of $w/(1-w)$. This recovers all mixed moments degree by degree, and polynomial approximation on the compact square determines the joint law.

Conversely, for any finite list of predetermined splits there are two different joint distributions with identical complete curves at every setting, even when both individual marginals are supplied. Add $0,1$ to the listed splits. For each $w$ choose a short nonzero vector $v_w$ perpendicular to $(w,1-w)$. Convolve the signed measures $\delta_{v_w/2}-\delta_{-v_w/2}$ and translate the result by $(1/2,1/2)$. Short enough vectors keep the support inside the square. In each listed projection at least one factor projects to zero, so the convolution does also. The convolution itself is nonzero because a sufficiently small Fourier frequency perpendicular to none of the vectors makes every sine factor nonzero. Normalize the positive and negative parts separately to obtain the two populations. [One duration ratio on a finite equally spaced catalogue](#jump-clock-grid-split-reconstruction)

<a id="jump-clock-split-selection-control"></a>

**How can an observer check whether changing the duration split changes the preparation?** `MODEL` The [joint-law reconstruction from many splits](#jump-clock-splice-joint-law) holds the joint preparation fixed. There are exchangeable clock populations varying smoothly with the split $w$ for which both marginals and the effective rate $S_w=wX_1+(1-w)X_2$ agree with those of two independent uniform clocks at every setting.

`ARGUED` Choose a nonzero smooth compactly supported function $h$ in the open unit square, symmetric under exchange of coordinates. Set $D_w=(1-w)\partial_x-w\partial_y$ and put
$$
k_w=\partial_x\partial_y D_wD_{1-w}h,\qquad p_w(x,y)=1+\epsilon k_w(x,y).
$$
The $k_w$ are uniformly bounded, so a single sufficiently small $\epsilon>0$ makes every $p_w$ nonnegative. The derivatives $\partial_x\partial_y$ preserve both uniform marginals. Exchanging the coordinates reverses the signs of both directional factors, leaving the density symmetric. Every smooth test function satisfies $D_wg(wx+(1-w)y)=0$. Integration by parts gives $\int g(S_w)k_w=0$, so the entire delay scan at any one setting agrees with the independent preparation. Yet
$$
D_wD_{1-w}=-\partial_x\partial_y+w(1-w)(\partial_x+\partial_y)^2 .
$$
The term with variable coefficient $w(1-w)$ is nonzero. Every nonzero directional derivative is injective on smooth compactly supported functions, since a function with zero derivative along every parallel line is constant there and vanishes outside its support.

A control is available if the instrument can read $S_w$ and $S_v$ on the same reusable pair of clocks, preserving the pair through both readings. For $w\ne v$,
$$
X_1=\frac{(1-v)S_w-(1-w)S_v}{w-v},\qquad
X_2=\frac{wS_v-vS_w}{w-v}.
$$
If both readings have absolute error at most $\eta$, each recovered rate has absolute error at most $\eta\max(2-w-v,w+v)/|w-v|$. At $w=1/3,v=2/3$ the factor is three. This control uses paired observations of individual clocks.

## C.9.7.8 At which weights is recovery from the prime-power reading stable? {#jump-mangoldt-probe-stability}

[At which weights is recovery from the prime-power reading stable?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mangoldt-probe-stability)
