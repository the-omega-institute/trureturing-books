# C.9.7 Clock Calibration from Prime-Power Jumps

The [bound for the smoothed prime remainder](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window) fixes the background for the local differences below. The spectral scan uses the [paired-zero preparation and reference paths](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock).

## C.9.7.1 Recovering prime powers from local second differences {#jump-local-prime-power-recovery}

[Local recovery of prime-power jumps from integrated readings](ch03-s04-s09-prime-power-local-recovery.md). [Absolute prime discrepancies in dyadic windows](ch03-s04-s09-prime-power-local-recovery.md#jump-dyadic-prime-remainder).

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

<a id="jump-prime-two-three-common-gain"></a>

[Calibrating a shared gain on prime 2 and testing it on prime 3](ch03-s04-s09-prime-power-local-recovery.md#prime-local-prime-two-three-common-gain)

<a id="jump-prime-two-three-common-gain-replay"></a>

[Rational enclosure for the shared-gain test](ch03-s04-s09-prime-power-local-recovery.md#prime-local-prime-two-three-common-gain-replay)

## C.9.7.5 How do three noisy function values recover a jump height? {#jump-noisy-function-values}

[How do three noisy function values recover a jump height?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-noisy-function-values)

### Can four whole-lap readings locate a prime power between grid points? {#jump-native-lap-grid}

[Can four whole-lap readings locate a prime power between grid points?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-grid)

<a id="jump-native-lap-two-widths"></a>

[Can measurements on that same lap grid test whether the cell contains more than one jump location?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-two-widths)

### Can two Poisson widths locate two unknown jumps? {#jump-native-four-moment-inverse}

[Can two Poisson widths locate two unknown jumps?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-four-moment-inverse)

### Can a finite zero catalogue reject one location in the 31/32 cell? {#jump-native-lap-finite-zero-certificate}

[Can a finite zero catalogue reject one location in the 31/32 cell?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-finite-zero-certificate)

### Can prime powers determine the sign of a finite sum over zeros? {#jump-signed-prime-power-closed-zero-sum}

Center a smooth bump of height $1$ at $\log n$. Choose its half-width smaller than the distance to either neighboring integer logarithm. Sampling at integer logarithms then picks out $n$ alone. For $n=150001$, the right neighbor is $\log(150002/150001)>1/150002$ away, and the left neighbor is farther. Reflect the bump across zero to get an even test. The construction below takes the first twelve powers of ten primes and gives the bumps a sign for each prime. There are only $120$ terms on the prime side. Can they determine the sign of the reading over an entire finite range of zero heights?

`ARGUED` Use classical RH to write each actual nontrivial zero as $\rho=1/2+i\gamma$, and write $m_\gamma$ for its analytic multiplicity. Set $X=300000^{12}$, $h=1/[4(X+1)]$, and $T=8000(X+1)$. For the real even test $g$ specified below, put $H(t)=\int_{\mathbb R}g(u)e^{-itu}\,du$ for $t\in\mathbb C$. The reading is $S_T=\sum_{|\gamma|\le T}m_\gamma H(\gamma)$. Both signs of the ordinate count. If $T$ is an ordinate, the corresponding terms belong to the finite sum. This cutoff includes the upper endpoint as in the Landau sum of C.1. Here the weights are given by $H$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Height cutoff in C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

`CERT` For the test data below, using the cited explicit formula and multiplicity-weighted count bound, the finite sum lies strictly between the following endpoints.

$$
S_T\in\frac{1}{10^{55}}
 \bigl[-9070745513978753948782663367803,\,
       -9070703273478554604049064264525\bigr].
$$

Thus $S_T<0$. The sum of absolute values in the tail is less than $2.113\times10^{-30}$, too small to change the sign. The support cuts off the prime side exactly, and the tail estimate controls the cutoff on the zero side. The smoothed remainder of C.9.5 uses a positive probability window. [Exact test data](#jump-signed-prime-power-test-data) · [Rational replay program](#jump-signed-prime-power-zero-replay) · [Positive probability window in C.9.5](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)

`MODEL` To use $S_T$ as a native gate-clock reading, the calibration must show that the apparatus realizes this signed linear functional, including both signs with analytic multiplicity and the closed endpoint. If the calibrated output differs from $S_T$ by at most $\delta$ and $\delta<9070703273478554604049064264525/10^{55}$, the output remains negative. A measurement protocol must establish the shared-ordinate preparation, the conversion of gate angles to times, and the stated error bound. The corner averaging below uses its own observation kernel. [Paired-zero clock preparation](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

<a id="jump-signed-prime-power-test-data"></a>

**Test data and derivation (`ARGUED`).** Assign the sign $\epsilon_p$ to each prime $p$ in the listed order.

$$
\begin{aligned}
p&=(150001,150011,160001,160009,194483,194507,234259,234271,279847,279857),\\
\epsilon&=(1,-1,-1,1,1,-1,-1,1,1,-1).
\end{aligned}
$$

Set $c_4=1$ and solve the four equations $\sum_{j=0}^4c_jW_j(k)=0$, with $W_j(k)=\sum_{m\in\{8+j,12+j\}}m/(k^m-1)$ and $k=20,21,22,23$. Rational elimination verifies four nonzero pivots. For $n=p^r$ with $1\le r\le12$, put

$$
E_n=\sum_{j=0}^4c_j\bigl(n^{-(8+j)/4}+n^{-(12+j)/4}\bigr),\qquad
a_n=\frac{\epsilon_p\sqrt n}{2\log n}E_n .
$$

Let $\phi(y)=\exp(1-1/(1-y^2))$ for $|y|<1$, with value zero at and beyond the endpoints. Define

$$
g(u)=\sum_{n=p^r}a_n
 \left[\phi\!\left(\frac{u-\log n}{h}\right)
       +\phi\!\left(\frac{u+\log n}{h}\right)\right].
$$

Every $n<X$ and $\log(n+1)-\log n=\int_n^{n+1}dx/x>1/(n+1)\ge4h$. The left neighbor is farther away. Thus the positive support intervals are disjoint, and each contains just one integer logarithm. The reflected intervals are disjoint as well. All lie in $|u|>1$, so $g(0)=0$. The derivative estimate below shows that $\phi$ is flat at the endpoints. Hence $g$ is a real even smooth compactly supported test, and $H$ is real and even on the real axis. [Test function and Fourier convention](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/TestFunctions.lean#L18-L27) · [Integral for the transform](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/FourierLaplace.lean#L17-L23)

Apply the Weil explicit formula with the canonical zero data and with its convergence hypotheses discharged. Write $S_\infty=\lim_{U\to\infty}S_U$. Substituting $g(\pm\log n)=a_n$ and $\Lambda(p^r)=\log p$ gives

$$
S_\infty=P-C+I,\qquad
C=2\sum_{n=p^r}\frac{\Lambda(n)a_n}{\sqrt n}
 =\sum_{p}\sum_{r=1}^{12}\frac{\epsilon_p E_{p^r}}{r}.
$$

Here $P$ is the pole term and $I$ the archimedean term. The pole term is $H(-i/2)+H(i/2)=\int_{\mathbb R}2\cosh(u/2)g(u)\,du$. [Canonical zero data](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L52-L76) · [Weil formula](lean:D5/S3/Weil/Separator/UnconditionalExplicitFormula.explicitFormula_unconditional) · [Prime term](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/PrimePoleTerms.lean#L18-L22) · [Pole and archimedean terms](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/PrimePoleTerms.lean#L70-L86)

Put $\psi=\Gamma'/\Gamma$ in the archimedean term. For $t\in\mathbb R$, integrating the summands of the digamma series gives

$$
\Re\psi(1/4+it/2)-\psi(1/4)
 =\int_0^\infty \frac{e^{-v/4}}{1-e^{-v}}\bigl(1-\cos(tv/2)\bigr)\,dv.
$$

Use $1-\cos z\le \min(2,z^2/2)$ and split at $v=\min(1,1/|t|)$ and $v=1$. The integral is $O(\log(2+|t|))$ and vanishes at $t=0$. Interchange of integrals follows from the rapid decay of $H$. Fourier inversion gives $(2\pi)^{-1}\int H(t)\,dt=g(0)=0$, and the cosine gives $g(v/2)$. Set $v=2u$ on the positive half-line and use evenness to obtain

$$
I=-\int_{\mathbb R}g(u)\frac{e^{-|u|/2}}{1-e^{-2|u|}}\,du.
$$

On the pair of intervals for $n$, $\bigl||u|-\log n\bigr|\le h<1$, so the pole kernel is at most $e^{h/2}(\sqrt n+1/\sqrt n)<4\sqrt n$. Since $|u|>1$, the archimedean kernel has absolute value less than $1/(1-e^{-2})<2$. Each pair has total length $4h$ and $0\le\phi\le1$. With $A=\sum_{n=p^r}|a_n|$ and $B=\sum_{n=p^r}\sqrt n|a_n|$, this gives $|P|\le16hB$ and $|I|\le8hA$. [Digamma series](lean:D5/S3/Weil/ZetaGamma/GammaSeries.hasSum_digamma_series)

**Absolute tail at the closed cutoff (`ARGUED`).** For $|y|<1$ let $d=1-|y|$. In the complex disk $|z-y|<d$, the nearer endpoint gives $w=1\pm z$ with $|w-d|<d$, so $\Re(1/w)>1/(2d)$. The other reciprocal has positive real part. Since $1/(1-z^2)=\tfrac12[(1-z)^{-1}+(1+z)^{-1}]$, the Cauchy estimate with radius tending to $d$ yields $|\phi^{(k)}(y)|\le e\,k!\,d^{-k}e^{-1/(4d)}$. The right side vanishes faster than every positive power of $d$, so all derivatives extend by zero. Integrating with $v=1/(4d)$ gives $\|\phi^{(22)}\|_1\le 2e\,22!\,4^{21}\,20!$. For the lower bound, use $\int y^{22}\phi^{(22)}(y)\,dy=22!\int\phi(y)\,dy$ and $\phi(y)\ge e^{-1/3}\ge2/3$ on $|y|\le1/2$. This gives $\|\phi^{(22)}\|_1\ge (2/3)22!$.

Disjoint support gives $D_{22}=\|g^{(22)}\|_1=2Ah^{-21}\|\phi^{(22)}\|_1$. Integrating by parts $22$ times gives $|H(t)|\le D_{22}|t|^{-22}$ for $t\in\mathbb R\setminus\{0\}$. With classical RH, the closed count of both signs with analytic multiplicity satisfies $N(v)=\sum_{|\gamma|\le v}m_\gamma\le v[(16/5)\log v+11/5]$ for $v\ge6$. Write $|\gamma|^{-22}=22\int_{|\gamma|}^{\infty}v^{-23}\,dv$ and sum over $|\gamma|>T$. Bounding the omitted count by $N(v)$ yields

$$
\sum_{|\gamma|>T}m_\gamma|H(\gamma)|
 \le 22D_{22}\int_T^\infty
       \bigl[(16/5)\log v+11/5\bigr]v^{-22}\,dv
 <\frac{1195546}{2205}\frac{D_{22}}{T^{21}} .
$$

Here $\int_T^\infty v^{-22}\log v\,dv=T^{-21}[(\log T)/21+1/21^2]$ and $\log T<161$. Finiteness of the integral also gives absolute convergence. At half the height the same estimate applies with a $2^{21}$-fold increase in the inverse-power factor. To lower the cutoff to $T/32$, estimate the signed tail directly as below. [Multiplicity-weighted count](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.lean#L273-L277) · [Count bound](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount.weightedZeroCountingFunction_le_sixteen_fifths)

<a id="jump-signed-prime-power-zero-replay"></a>

**Rational replay (`CERT`).** Use the exact data above. Each fourth-root bracket is checked by $b^4\le pJ^4<(b+1)^4$, with $J=10^{45}$. Bound $p^{-1/4}$ by $[J/(b+1),J/b]$ and choose endpoints according to the signs of the coefficients. The program checks primality by trial division and verifies a positive lower endpoint for each $E_n$. The inequalities $11r<\log(p^r)<13r$ and the integer square-root bounds give rational estimates for $A,B$. The bounds on $e$ come from its series, whose remainder after $1/4!$ is less than $1/100$. Using $hT=2000$ and $e<11/4$ gives $3\times10^{-65}<D_{22}/T^{21}<3.896\times10^{-33}$. Widen the interval for $-C$ at each end by the upper bounds for $16hB+8hA$ and the tail, then round outward. The program checks the rational inequalities. The analytic argument above identifies the enclosed quantity with the sum over zeros. [Exact test data](#jump-signed-prime-power-test-data)

[Replay source](https://github.com/the-omega-institute/trureturing-experiments/blob/5ac313da070123180eb671f3d267ca5cb0395221/experiments/ch39-omega-research/replay/prime-jump-rational-calibration.py)

<a id="jump-signed-prime-power-grouped-tail"></a>

**Lowering the closed cutoff to one thirty-second of its original height.** Set $U=T/32=250(X+1)$ and keep the same test $g$. Write $S_U=\sum_{|\gamma|\le U}m_\gamma H(\gamma)$ and $R_U=\sum_{|\gamma|>U}m_\gamma H(\gamma)=S_\infty-S_U$. Both signs count with analytic multiplicity. Any zeros at $\pm U$ belong to $S_U$.

$$
\begin{aligned}
R_U&\in (2.731879038729397618745629725382,\,
          2.731879038729397618745629725389)\times10^{-30},\\
S_U&\in (-9.070752,\,-9.070751)\times10^{-25}.
\end{aligned}
$$

`CERT` The signed tail is positive and its interval has width $7\times10^{-60}$. Subtracting that tail from the full-spectrum sum leaves a negative closed-window sum. The rational replay checks the outward rounding of both intervals from the fixed test data. [Rational replay and fixed inputs](appendix-a-prime-weights-at-critical-bandwidth.md#grouped-prime-power-tail-replay)

`ARGUED` Lower powers have more room between integer logarithms. Their bumps can spread farther while still sampling only the original integer logarithm. This concentrates the averaging in a narrower range of heights, reducing the number of zeros that can cross the boundary when the window shifts. Applying Weil's formula to each group keeps the von Mangoldt weights of all $120$ terms, with a nearly common factor. The closed-window count controls crossings at $\pm U$, and kernel decay controls distant shifts. The error also includes the pole and archimedean integrals. [Bandwidth and closed-endpoint derivation](appendix-a-prime-weights-at-critical-bandwidth.md#grouped-prime-power-tail-proof)

`MODEL` Suppose a calibrated reading for each fixed ordinate in the closed window approximates $H(\gamma)$ with absolute error at most $e_\gamma$. Weight those readings by $m_\gamma$ and add the midpoint of the displayed tail interval. The full-spectrum estimate has absolute error at most $\sum_{|\gamma|\le U}m_\gamma e_\gamma+3.5\times10^{-60}$. An experiment with shared or independently redrawn heights needs a calibration from the recorded phases or endpoints to these readings, with multiplicities and the closed-window index set. [Paired-zero clock preparation](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

A two-gate example shows why the observable matters. Start with the pure unit quaternion $k$. Successive conjugations by $(1,1)$ or $(i,j)$ both end at $k$. The crossed pairs $(1,j)$ and $(i,1)$ both end at $-k$. If the two gates share a fair choice bit, the endpoint is always $k$. If each gate draws its own fair bit, the mean directed endpoint is zero. All four endpoints lie on the same line through zero and therefore represent one $\mathrm{RayEquiv}$ class. The Gaussian height protocol with positive-ordinate probabilities proportional to $m_\gamma e^{-\gamma^2/512}$ uses the angle scale $\log 2$ and targets a directed mean matrix difference for a particular positive-ordinate law under its prescribed synchronous conjugation gates. Applying the closed-window error bound to that preparation requires a map from its readout to $H(\gamma)$, a conversion from its positive, normalized law to the multiplicity-weighted sum over both signs, and a verified common closed index set $|\gamma|\le U$, including endpoint membership. The calibration must establish membership independently of the phase-error budget. The quaternion example uses abstract conjugations alone. Application to native gates or hardware requires a separate account of reachability and elapsed time. [Gaussian height experiment with synchronous gates](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7292589024)

`CERT` The precision target is resolved for this same $g$ and closed cutoff. Every near translation with $|v|\le U/2$ that changes an indicator has $h|\gamma|\ge125/4$, including endpoint zeros. The local two-integration-by-parts factor $96/15625$, fourth-root scale $10^{58}$, group rounding scale $10^{72}$ and an exact rational replay with $1{,}200$ panels of $36$ nodes give

$$
R_U\in [2731879038729397618745629725385244796,
          2731879038729397618745629725385253362]\times10^{-66},
$$

with width $8566\times10^{-66}=8.566\times10^{-63}<10^{-62}$. With this interval's midpoint the preceding calibration bound improves to $\sum_{|\gamma|\le U}m_\gamma e_\gamma+4.283\times10^{-63}$. The window remains closed at both endpoints. [Refined rational replay](appendix-a-prime-weights-at-critical-bandwidth.md#grouped-prime-power-tail-replay)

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

[At what scale do discrete prime-power jumps give a smooth density?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-local-prime-jump-density)

<a id="jump-native-prime-common-offset"></a>

[Can a smoothed prime-power scan distinguish a common clock offset from a relative route delay?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-prime-common-offset)

<a id="jump-native-prime-plateau-phase-lift"></a>

[Can a raw prime count restore whole turns of a zero phase on a traveling clock?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-prime-plateau-phase-lift)

## C.9.7.7 Which observations identify a clock law? {#jump-clock-law-identification}

`MODEL` Let $K_t$ be a centered finite-variance displacement law on the real line depending only on geometric time $t=-\log\cos a$, with independent legs composed by convolution. For any $s,t>0$, take $P=(1,0,0)$, $A=(\cos a,\sin a,0)$ and $B=(\cos b,0,\sin b)$ on the unit sphere, with $\cos a=e^{-s}$ and $\cos b=e^{-t}$. The legs meet orthogonally at $P$. The endpoints have dot product $e^{-(s+t)}$, so the direct short arc $AB$ has clock time $s+t$. An actual triangle therefore tests each pair of positive durations.

`ARGUED` Let $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$ with $\beta>1$. With Fourier convention $e^{i\xi x}$ its transform is holomorphic on $|\Im\xi|<\beta-1$, since $\Lambda(n)\le\log n$ gives absolute locally uniform convergence. The transform is positive at zero, so its real zeros are isolated. Equality of two complete convolved measures lets us cancel the transform on its dense nonzero set and extend equality to every frequency by continuity of the characteristic functions. Thus all direct and broken readings agree exactly when $K_{s+t}=K_s*K_t$. Set $K_0=\delta_0$. The variance $v(t)$ is nonnegative and additive, hence monotone and of the form $v(t)=Dt$ with $D\ge0$. Chebyshev's inequality gives $K_h\Rightarrow\delta_0$ as $h\downarrow0$. Adding an independent increment of duration $h$ to the earlier variable couples neighboring times with mean-square difference $Dh$. A clock with these stationary independent increments is therefore stochastically continuous.

`ARGUED` An exact observation of the entire output $\mu_\beta*K_T$ at one positive duration $T$ identifies the displacement law by the same cancellation. Write $\phi$ for its characteristic function. Any extension to such a clock forces $\phi$ to be nowhere zero. A zero of $\phi=\widehat K_{T/n}^{\,n}$ would be a zero at the same frequency for every short increment, contradicting $K_{T/n}\Rightarrow\delta_0$. On the real line take the unique continuous logarithm $L=\log\phi$ with $L(0)=0$. For a centered finite-variance calibration law, an extension exists exactly when $\phi$ is nowhere zero and $e^{L/n}$ is a characteristic function for each positive integer $n$. Necessity follows from the uniqueness of the normalized continuous root. Conversely, integer convolution powers give characteristic functions $e^{tL/T}$ for rational $t/T$. Rational approximation and the continuity theorem for characteristic functions then give probability laws for all real $t\ge0$. At the origin $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$, so the resulting laws are centered with variance $tv(T)/T$. This construction gives existence, and stochastic continuity makes the extension unique.

The root condition matters even when $\phi$ is nowhere zero. Take $X=J-p$, where $J$ equals one with probability $p$ and zero with probability $1-p$, with $0<p<1/2$. Then $|\phi(\xi)|\ge1-2p>0$. If $X$ were the sum of two independent, identically distributed increments, any two points $x<y$ in their support would put $2x,x+y,2y$ in the support of the sum. The two-point law of $X$ rules this out, and a single-point increment also gives a single-point sum. The observed law at this duration is identifiable, yet it admits no independent-increment extension to all durations.

The complete difference law of actual zero ordinates gives another boundary case. It allows exactly one or two equal-duration segments with independent, identically distributed increments. Two frequencies can rule out an all-duration extension even at finite precision. [Two-increment calibration near a prime square](ch03-s04-s09-two-leg-clock-sharing.md#ou-zero-difference-two-clock-steps)

### Complete delay curves, short intervals and finite samples {#jump-what-delay-data-identify}

[Complete delay curves, short intervals and finite samples](ch03-s04-s09-prime-power-local-recovery.md#prime-local-what-delay-data-identify)

<a id="jump-all-delay-clock-law"></a>

[What can the full delay curve recover when the possible clock rates are unknown?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-all-delay-clock-law)

<a id="jump-finite-window-stopped-fraction"></a>

[How much of the clock population is actually stopped if the main clock is observed only up to $T$?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-finite-window-stopped-fraction)

<a id="jump-clock-law-local-logarithm"></a>

[How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="jump-clock-finite-exact-alias"></a>

[Can exact means at any prescribed finite set of delays determine the fraction of stopped clocks?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-finite-exact-alias)

### Clock rates with tagged zero ordinates {#jump-clock-rate-spectral-tags}

[Clock rates with tagged zero ordinates](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-rate-spectral-tags)

<a id="jump-correlated-clock-spectral-label"></a>

[If the observer's rate depends on the sampled zero, can all delays still identify the rate law?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-correlated-clock-spectral-label)

<a id="jump-two-ordinate-clock-values"></a>

[How large is the tagged contrast at the first two positive zeros?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-ordinate-clock-values)

### Measuring rate moments and detecting dark-port events {#jump-clock-moments-and-detection}

[Measuring rate moments and detecting dark-port events](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-moments-and-detection)

<a id="jump-mean-clock-three-samples"></a>

[How accurately can three noisy delay readings measure the mean clock rate?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mean-clock-three-samples)

<a id="jump-clock-shared-orthogonal-signs"></a>

[Does the observer repeat a readout on a shared path or draw the path anew each time?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-shared-orthogonal-signs)

<a id="jump-six-delay-third-clock-moment"></a>

[Can six delays distinguish the third rate moment from the mean rate?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-six-delay-third-clock-moment)

<a id="jump-clock-stopped-dark-port"></a>

[How many independent outputs distinguish a slow clock from a stopped one using a dark port?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-stopped-dark-port)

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

### Can one recorded reference and one bit recover an arbitrary shift distribution? {#jump-clock-recorded-reference-tail}

`MODEL / ARGUED` Fix unequal positive weights $w<v$ with $w+v=1$. On each scan, draw $X,Y,D$ mutually independently and independently of all earlier draws. The variables $X,Y$ are uniform on $[0,1)$ and the circular shift $D$ has unknown law $\mu$. Start with the calibrated real residual $S=wX+vY-\{X+Y+D\}$. At the native $w=2-\log_2 3$, two distinct strictly positive continuous densities of $D$ give the same exact readings on $S\ge v$ and the same probability of the censoring symbol below $v$. They can also agree on any prescribed finite set of bounded linear measurements of the shift density. The [fixed-reference regularity threshold](#ou-prime-clock-tail-holder) gives the dilation equation and its invisible perturbations. Their infinite-dimensional span leaves a nonzero direction after any prescribed finite set of linear constraints. [Upper-tail kernel and native weight](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361643662)

In the recorded-reference experiment, start each scan by choosing the width $0<t\le w$ using only earlier records and private randomness independent of the experiment's draws. Then draw $X,Y,D$ as above and draw a fresh uniform phase $\Theta$ independently of those variables, all earlier draws, and the private randomness. Add $\Theta$ to $D$ before forming $S$, then record $\Theta$ and the bit $I=\mathbf 1_{S\ge1-t}$. With $N$ scans, the minimax expected circular $W_1$ error for estimating an arbitrary Borel law $\mu$ is of order $N^{-1/4}$. The infimum ranges over admissible width policies and estimators, and the supremum over shift laws. A deterministic schedule attains the rate. The same rate holds on recording the exact upper tail above $v$, and on recording the complete real residual. All three comparisons use the applied and recorded phase. Constants depend on the fixed unequal weights. [One-bit design and lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361807829) · [Complete real observation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361997986)

For the one-bit design put $A=1-X$, $B=1-Y$ and $C=\{X+Y+D+\Theta\}$. These are independent uniforms independent of $D$. A hit occurs on the simplex $wA+vB+C\le t$ with probability $t^3/(6wv)$. On a hit, $D+\Theta$ modulo one has a representative $A+B+C\le t/w$, independent of $D$. For a dyadic block $K/2<n\le K$, choose $t=w/(6K)$. The corresponding known Fourier multiplier for the conditional perturbation has real part at least $1/2$. Allocating samples in proportion to $K$ up to $L\asymp N^{1/4}$ gives weighted Fourier estimation error $O_w(L/\sqrt N)$ and truncation error $O(1/L)$.

For the complete-data lower bound at real reading $s$, the square is clipped to $P_s=\{(x,y)\in[0,1]^2:0\le wx+vy-s\le1\}$. The phase oscillates in direction $(v,w)$ along every edge because $v\ne w$. Two integrations give a bound $C_w/n^2$ on the $n$-th coefficient of the unnormalized slice. Its area is comparable to $(1-|s|)^2$. After integration in $s$, the one-scan relative entropy between two nearby densities with Fourier difference $\Delta_n$ is bounded by $C_w\sum_{n\ne0}|\Delta_n|^2/|n|^3$ for densities between $1/2$ and $3/2$. Neighboring perturbations on intervals of width $h$, with two vanishing moments, have relative entropy $O_w(Nh^4)$ after $N$ scans. Place perturbations with independent, equally likely signs on disjoint cells, with the number of cells proportional to $1/h$. Each differing sign contributes order $h^2$ to the circular $W_1$ distance between two candidate laws. For $h$ a sufficiently small constant times $N^{-1/4}$, the neighboring relative entropy bound forces any decoder to misclassify at least a constant fraction of the signs on average. Decoding to the nearest candidate at most doubles the transport error, giving the matching lower bound.

The next experiment selects reference angles from a prescribed set and records exact readings in the upper tail.

### How many observation angles does a three-peak clock need? {#jump-clock-finite-observation-angles}

`MODEL / ARGUED` On each independent preparation, choose, apply and record a reference angle $\theta$ on the circle of length one. Take independent uniform $X,Y$ on $[0,1)$ and an independent shift $D\sim\mu$ on $\mathbb R/\mathbb Z$, with unknown law $\mu$. For known $0<w<v=1-w$, measure $S=wX+vY-\{X+Y+D+\theta\}$. Keep $t=1-S$ exactly on $0<t<w$ and retain one censoring symbol on every other trial. The target is the entire Borel probability law $\mu$, including possible atoms.

With exact population laws, $L>2/w$ equally spaced angles suffice. The full-spectrum peaks at $\log 2,\log 3,\log 4$ give the native weight $w=(\log 4-\log 3)/(\log 4-\log 2)=2-\log_2 3$, the last gap divided by the full span. This permits five angles, since $3^5<2^8$. For two laws giving the same data, project their signed difference onto each grid character. The periodic distribution $G$ in that character satisfies $G(x)-G(wx/v)+(v-w)G(wx)=0$ on $(0,1)$. The three summands obey the same character under translations by $1/L$, $v/(wL)$ and $1/(wL)$ respectively. Their sum of translation lengths is $2/(wL)<1$. Applying the three translation differences extends the zero identity across the line. A nonzero input frequency of smallest absolute value would yield an uncancelled frequency in $G(wx)$. This identifies every shift law. The minimum number of angles at these weights is open. [Three-peak calibration](ch03-s04-s09-prime-power-local-recovery.md#prime-local-smooth-three-peak-cutoff) · [Finite-angle identification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364135377)

For $N$ samples, take the loss to be expected shortest-arc $W_1$ distance to the true law. If $\operatorname{dist}(nw,\mathbb Z)\ge c n^{-\tau}$ for every positive integer $n$, the same fixed grid with uniform recorded labels admits worst-case loss $O(N^{-1/(4\tau+4)})$. Applying two of the translation differences to the upper-tail density isolates a Fourier coefficient. Moving the derivatives onto a smooth test gives a sample statistic, and the arithmetic bound controls its variance. The optimal rate for five fixed native angles remains open. [Finite-grid sampling bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364315179)

When all choices are restricted to a deterministic set of angles fixed in advance, attaining the optimal continuous-angle loss of order $N^{-1/4}$ requires at least on the order of $N^{1/4}$ available angles. For a set of $M$ such angles, even a randomized choice based on earlier observations has worst-case loss at least
$$
c_w\max\{N^{-1/4},(NM)^{-1/5}\}.
$$
Perturb a positive density on disjoint short arcs by signs that the estimator must distinguish. Removing a neighborhood of each reference leaves enough perturbations away from all $M$ cuts to give the second term. The first term also holds with unrestricted adaptive angles. Conversely, an equally spaced grid with $M\ge cN^{1/4}$ achieves $O_{w,c}(N^{-1/4})$ with uniform labels. A smooth weight on the retained tail localizes each scale. Its Fourier transform decays rapidly, and the 1-Lipschitz transport tests control the frequencies mixed together by the finite grid. This angle requirement holds for every fixed pair of unequal positive weights. [Adaptive lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364424138) · [Matching grid estimator](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364551654)

### Which readings determine a random grid shift? {#jump-clock-random-shift-law}

`MODEL / ARGUED` Consider the calibrated three-peak scan. In each scan draw independent uniform $X,Y$ on $[0,1)$ and independently draw a shift $D$ with circle law $\mu$. The three phase errors are $X-1/2$, $Y-1/2$ and $\{X+Y+D\}-1/2$. Every pair is independent even after mixing over $D$. Write $v=\log_2(3/2)$, $w=1-v$ and $z=wv$. With the true gain and spectral center known, the normalized residual is $S=\lfloor X+Y+D\rfloor-D-vX-wY$. A fixed shift can be recovered from the third and fourth moments. Here the shift is drawn afresh for each scan. [Three-peak residual](ch03-s04-s09-prime-power-local-recovery.md#prime-local-independent-phase-clock) · [Fixed-shift moment recovery](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7354644064)

**Four matching moments allow opposite majorities.** Put masses $8/15,7/15$ at $d=1/8,3/4$, respectively, and compare with the reflected law of $1-D$ modulo one. Reflection of the shift and both uniform inputs negates $S$ almost surely. Its even moments agree under the two laws and its mean vanishes. Its third moment is $-z\mathbb E B_3(D)$ with $B_3(x)=x(x-1/2)(x-1)$. The values $21/512,-24/512$ have weighted mean zero. At full spectral height the conditional sign probability is $P(d)=\Pr(S<0\mid D=d)=1/2-d+F_{vX+wY}(d)$. The trapezoidal density of $vX+wY$ gives the two negative-reading probabilities $1/2\pm[1/20-1/(96z)]$, with bracket approximately $0.00709446$. [Matching moments and the finite-height sign bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355620578)

For each fixed $K\ge1$ the first $K$ moments still permit opposite majority signs at full spectral height. On $0<d<1$ the conditional $j$th moment is a polynomial of degree at most $j+2$. The lines $X+Y=1-d,2-d$ split the square into polygons with vertices affine in $d$. After triangulation, the residual values at the vertices using each region's affine formula are affine in $d$ and the areas are quadratic at most. Integrating the $j$th power over a fixed reference triangle gives the degree bound. Set $r=K+3$, $g=(v-w)/(2r)$ and $d_i=w+(i-1)g$ for $0\le i\le r$. Give the even and odd indices their respective normalized binomial weights $\binom ri/2^{r-1}$. The $r$th finite difference annihilates all the conditional moments through order $K$. The function $P$ is affine on $[w,v]$ and only $d_0$ falls to its left, where $P(d_0)$ exceeds the affine extension by $g^2/(2z)$. Thus the two sign probabilities differ by $g^2/(2^r z)$. Mix one law with the other law's reflection in equal weights, then reflect this mixture to get a second instrument. The two resulting instruments have matching moments through order $K$ and sign probabilities on opposite sides of $1/2$. The conditional residual has no atoms, since its restriction to each polygon has nonzero gradient. [Finite-difference construction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355620578)

**The full wrapped distribution identifies the shift law.** Record only $S$ modulo one. For every nonzero integer $n$,

$$
\mathbb E e^{2\pi i n S}=c_n\int e^{-2\pi i n d}\,d\mu(d),\qquad
c_n=-\frac{\sin^2(\pi n w)}{\pi^2n^2wv}.
$$

The integer part drops out of the exponential. The two independent uniform integrals contribute sinc factors at $nw,nv$, and $v=1-w$ gives the displayed real multiplier. If $v=a/b$ were rational, then $3^b=2^{a+b}$ for positive integers $a,b$, contradicting unique factorization. Thus every $c_n$ is nonzero. Division recovers all Fourier coefficients of $\mu$, which determine any Borel probability measure by density of the trigonometric polynomials. For densities $1\pm\varepsilon\cos(2\pi nd)$, $0<\varepsilon\le1$, the input total variation is $2\varepsilon/\pi$ and the output distance is that number times $|c_n|$. As $n\to\infty$ both output laws tend to the uniform law in total variation while the input distance stays fixed. [Fourier inversion and its total-variation boundary](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7356054654)

### Can a second wrapped scan stabilize recovery of suppressed shift harmonics? {#jump-clock-paired-shared-shift}

`MODEL / ARGUED` Use the calibrated [three-peak scan](#jump-clock-random-shift-law), with $w=2-\log_2 3$ and $v=1-w$. In each pair, draw one shift $D$ from the unknown circle law and use it for two scans. The two uniform phase noises in each scan are independent across both scans and independent of $D$. Each instrument reports only $Z_i=-D-vX_i-wY_i\pmod1$. Different pairs are independent. Write $m_n=\mathbb E e^{-2\pi i nD}$ and let $c_n=-\sin^2(\pi n w)/(\pi^2 n^2wv)$ for $n\ne0$, with $c_0=1$.

The joint frequency $(k,l)$ returns $c_kc_l m_{k+l}$. For every $n\ge1$, the two frequencies $(n,0)$ and $(n-1,1)$ therefore give the same unknown coefficient with two known weights. At least one multiplier has magnitude $\ge A_w n^{-2}$ for some $A_w>0$, since $nw$ and $(n-1)w$ cannot both lie closer than half the distance of $w$ to the integers from their nearest integers. At the calibrated irrational weight, inverting the stronger mode amplifies error by at most $A_w^{-1}n^2$. At a rational weight $w=a/b$ in lowest terms with $0<w<1$, the single-scan multiplier vanishes at $n=b$. The pair still recovers every harmonic.

For $N$ independent pairs the least worst expected circular $W_1$ error, over **all** shift laws, has order $N^{-1/5}$. At each frequency up to $L$, choose the mode whose multiplier has the larger absolute value and divide its empirical character mean by that signed multiplier. Its mean-square error at $n$ is $O_w(n^4/N)$. Fit a probability law using squared coefficient errors weighted by $1/n^2$. Smoothing with the normalized square of the Fejér kernel of degree $\lfloor L/2\rfloor$ moves each law by $O(1/L)$, and Parseval bounds the remaining transport error by $O_w(L^{3/2}/\sqrt N)$. Take $L$ of order $N^{1/5}$. For the converse, the squared joint multipliers sum to $\sum_k |c_kc_{n-k}|^2\asymp_w(1+|n|)^{-4}$. Independent signs on $L$ disjoint short arcs, with zero integral and first moment in each perturbation, give neighbouring pair densities with chi-squared divergence $O_w(L^{-5})$. Each undecoded sign costs order $L^{-2}$ in transport, and a fixed fraction of the signs remain unresolved at this sample size. [Upper and lower bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370028085)

Each independent pair shares a shift with the same unknown probability $p$ and otherwise redraws its two shifts independently from the same law. Given a fixed known lower bound $p_*>0$, the same rate holds uniformly over all shift laws and $p\in[p_*,1]$, with constants that may depend on $w$ and $p_*$. This choice is independent of the shifts and phase noises. The instrument can discard the reuse label. The $(1,-1)$ joint reading, divided by $c_1^2$ and corrected by subtracting $|m_1|^2$, gives $p(1-|m_1|^2)$. Near a point mass this provides little information about $p$, but the corresponding unknown covariance also vanishes, with $|m_n-m_{n-1}m_1|\le(n-1)(1-|m_1|^2)$. At a point mass the first marginal moment already determines its location. With $p=0$ the pair only gives the product of its marginal laws. [Hidden reuse and population accuracy](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370028085)

A finite version has four quarter phases. For each pair, draw four fair bits independently of one another and of the shared shift. Each read adds the sum of its own two bits to the shift modulo four. Uniform even and odd shifts give identical single-read distributions. For two reads with a shared shift, the $(0,0)$ event has probabilities $2/32$ and $4/32$, respectively. If $m_x$ is the natural input count and $J_{xy}$ counts ordered output pairs, $J_{xx}-J_{x,x+2}=4m_{x-1}$ recovers all four counts.

The pinned `trureturing-experiments` experiment used Lean 4.35.0 with `trureturing` at commit `3c2b40898227cb21e1bb59aaa3060dec83c488d8` and the strict Omega library root `.lake/build/omega-strict/lib/lean`. The declaration module imports `OmegaInit.Data.Nat.Basic`. The library closure follows `OmegaInit.Prelude` → `OmegaInit.Core` → `OmegaInit.Data.Nat.Basic`, with a direct `Prelude` import in `Basic` as well. The experiment reports an empty-kernel replay of four finite roots in `Omega.SharedQuarterPhase`, with 96 declarations in the transitive closure and zero axioms. The roots were `singleParityCollision` (equal single-read counts for even and odd inputs at every phase), `sharedParitySeparation` (respective $(0,0)$ counts of $2$ and $4$), `recoverFour` (the count identity above for arbitrary natural input counts), and `sharedIdentifies` (pointwise uniqueness of the input histogram from the four diagonal and four opposite counts). [Experiment record](https://github.com/the-omega-institute/trureturing-experiments/blob/780afbcab6843a3186c0f516c9892926e151774c/experiments/ch39-omega-research/replay/native-axis-order/shared-quarter-phase.md) · [Lean declarations](https://github.com/the-omega-institute/trureturing-experiments/blob/780afbcab6843a3186c0f516c9892926e151774c/experiments/ch39-omega-research/replay/native-axis-order/OmegaSharedQuarterPhase.lean) · [Replay driver](https://github.com/the-omega-institute/trureturing-experiments/blob/780afbcab6843a3186c0f516c9892926e151774c/experiments/ch39-omega-research/replay/native-axis-order/ReplaySharedQuarterPhase.lean) · [Clean build and four-root replay](https://github.com/the-omega-institute/trureturing-books/pull/6705#issuecomment-7377140790)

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

### What changes when the two clock weights coincide? {#jump-clock-equal-fixed-reference}

`MODEL / ARGUED` Use one known reference on the unit circle. Take independent uniform $X,Y$ on $[0,1)$ and an independent circular shift $D$ with arbitrary Borel law $\mu$. For $v=1-w$ measure $S=wX+vY-\{X+Y+D\}$. Record the exact value of $t=1-S$ when $0<t<w$ and a single censoring symbol otherwise. With equal weights, the minimax expected shortest-arc $W_1$ error has order $N^{-1/3}$ for $N$ independent preparations. One angle attains this order. An adaptive observer may choose each reference angle $\theta$ from the full circle based on earlier results. Each fresh preparation uses the effective shift $\{D+\theta\}$ and the same recording rule. The same lower bound holds for these adaptive choices.

At $w=1/2$, conditional on $D=d>0$, the exact retained readings have subprobability density $4(d-t)$ on $d/2<t<\min(d,1/2)$ and zero elsewhere. The censoring symbol carries the remaining probability, which is one at $d=0$. To recover frequency $n$, let $f(x)=e^{2\pi i n x}-1$ and solve
$$
v_f(x)=f(x)+\int_x^{\min(2x,1)}v_f(y)\,\frac{dy}{y}.
$$
The integral operator has supremum norm at most $\log 2$. For $q_f(x)=v_f(x)/x$, the statistic $-q_f'(2t)$ on retained observations, zero on censorship, has conditional expectation $f(d)$ and second moment $O(n^2)$ uniformly in $d$. Fit a probability law to the first $L$ empirical Fourier coefficients using the squared residual norm $\sum_{n=1}^L|\Delta_n|^2/n^2$, where $\Delta_n$ is the $n$th coefficient residual. The sampling contribution to the transport error is $O(\sqrt{L/N})$. Smoothing the Lipschitz tests costs $O(1/L)$. Take $L$ of order $N^{1/3}$. The lower bound uses positive densities differing on disjoint short arcs. [One-angle equal-weight theorem](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364679752)

When the weights are close, write $\delta=1-2w$. Uniformly over $1/4\le w\le1/2$, the fixed-angle risk lies between $cN^{-1/3}$ and $C(N^{-1/3}+\delta)$. The upper bound compares the unequal triangular slices to the equal-weight statistic on every 1-Lipschitz test. Two laws with the same unequal-weight population observations can differ by at most $C\delta$ in $W_1$. For odd $m\ge3$, let $q$ solve $q^m+q^{m-2}=1$ in $(0,1)$ and take $w=q^m$. For every sufficiently large odd $m$, two strictly positive continuous densities have identical fixed-angle observations and differ by at least $c\delta$. Along this sequence the sampling risk has order $N^{-1/3}+\delta$. [Population ambiguity](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364740476) · [Uniform sampling bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364797389)

### How smooth must a shift density be for its upper tail to identify it? {#ou-prime-clock-tail-holder}

**MODEL / ARGUED.** Use the [cyclic phase model of the three-peak clock calibration](ch03-s04-s09-prime-power-local-recovery.md#prime-local-cyclic-phase-moments). Fix $0<w<v=1-w$. Draw independent uniform $X,Y$ on $[0,1)$ and an independent circular shift $D$ with unknown law. The idealized fixed-reference residual is $S=wX+vY-\{X+Y+D\}$, where $\{z\}=z-\lfloor z\rfloor$ is the fractional part, representing $z$ on the circle of length one. Observe its exact value on $S\ge v$ and record a common symbol below that threshold. Suppose $\log w/\log v$ is irrational. Write $\delta=v-w$ and let $\kappa\in(0,1)$ solve $w^{-\kappa}-v^{-\kappa}=\delta$. Among circle densities of Hölder class $C^\alpha$, $0<\alpha\le1$, the observation law determines every shift law if and only if $\alpha\ge\kappa$. For the native $w=2-\log_2 3$ this gives $\kappa\simeq0.37851208$. Unique factorization makes $\log_2 3$ irrational, and the Gelfond–Schneider theorem applied to $2^{\log_2 3}=3$ makes it transcendental. Thus $v=\log_2 3-1$ is transcendental. A rational ratio $\log w/\log v=m/n$ with positive integers $m,n$ would give $(1-v)^n=v^m$, making $v$ algebraic, a contradiction. The claim uses the exact censored distribution. [Sharp regularity threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982) · [Native weight](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361643662)

For densities with the same observation let $g$ be their difference, $r=w/v$ and $H''=g$. At $0<t<w$ the upper-tail density difference at $1-t$ equals $H(t)/(wv)-vH(t/v)/(w\delta)+wH(t/w)/(v\delta)$. Set $t=wx$ and differentiate twice to obtain $g(x)=g(rx)-\delta g(wx)$ and $g(0)=0$. If $\alpha>\kappa$, the supremum of $|g(x)|/x^\alpha$ contracts by the factor $r^\alpha+\delta w^\alpha<1$, forcing $g=0$. If $\alpha<\kappa$, infinitely many complex roots of $v^q-w^q=\delta$ satisfy $\Re q<-\alpha$. The real parts of the modes $(x^{2-q})''$ are $C^\alpha$ and have zero upper-tail output. Two linear constraints give a nonzero combination whose integral and seam value both vanish. Small opposite perturbations of the uniform density then give strictly positive, indistinguishable shift laws. [Upper-tail triangle and complex roots](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361643662) · [Construction at each subcritical exponent](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982)

At the endpoint $p=r^\kappa$ satisfies $p+\delta w^\kappa=1$. Set $A=-\log r$, $B=-\log w$ and $h(u)=e^{\kappa u}g(e^{-u})$ for $u\ge0$. The bounded continuous function $(-1)^jh(u)$ is harmonic for the two steps $(A,0),(B,1)$ with probabilities $p,1-p$, using addition modulo two in the second coordinate. After $n$ further steps, the averages obtained from the two initial steps differ by at most $2\|h\|_\infty$ times the largest binomial point mass, which tends to zero. Thus $A$ is a period of $h$ and $B$ is an antiperiod. After periodic extension, $A$ and $2B$ generate a dense subgroup. Continuity makes $h$ constant and the antiperiod forces zero. [Endpoint proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982)

At $\alpha=\kappa$ exact recovery coexists with instability in the critical Hölder norm. For an input density $f$, let $K_f(t)$ be the retained subprobability density at $S=1-t$ for $0<t<w$. Then $vw\delta\,K_f''(wx)=Lf(x)=f(x)-f(rx)+\delta f(wx)$ for $0<x<1$, with endpoint values given by the one-sided limits of the formula. On this differentiated observation, the inverse on its range is unbounded from interval $C^\kappa$ to circular $C^\kappa$, using shortest-arc distance for the input Hölder seminorm. There are strictly positive densities in every fixed norm ball of radius greater than $\|1\|_{C^\kappa}$ whose separations stay bounded below while their differentiated observations approach each other. Indeed, for $\phi_T(x)=x^{\kappa+iT}$ one has $L\phi_T=m(T)\phi_T$ with $m(T)=1-pr^{iT}+(1-p)w^{iT}$. A sequence $T\to\infty$ with $r^{iT}\to1$ and $w^{iT}\to-1$ makes $m(T)$ and $m(3T)$ tend to zero. Put $a=1+\kappa$, $c_T=(a^2+9T^2)/(3(a^2+T^2))$ and $g_T=\Im(\phi_T-c_T\phi_{3T})$. Since $\int_0^1\phi_T(x)\,dx=1/(a+iT)$, the combination has zero integral, and both endpoint values are zero. The amplitude and derivative bounds give $\|\phi_T\|_{C^\kappa([0,1])}=O_\kappa(T^\kappa)$. The matching endpoint values give the circular upper bound for $g_T$, and comparing $x=e^{-\pi/(2T)}$ with $1$ gives the lower bound, so $\|g_T\|_{C^\kappa(\mathrm{circle})}\asymp T^\kappa$. The normalized perturbations $1\pm\lambda T^{-\kappa}g_T$ for a fixed sufficiently small $\lambda>0$ therefore satisfy the positivity, norm-ball and separation claims. Their differentiated observations differ by $O_\kappa(\lambda(|m(T)|+|m(3T)|))$, which tends to zero. Above the threshold the factor $r^\alpha+\delta w^\alpha<1$ gives a bounded inverse estimate in the corresponding Hölder norms. [Critical instability and normalization](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362697028)

### Sharing and switching rates on two gate legs {#jump-clock-switch-two-legs}

[Two-leg clock experiments and derivations](ch03-s04-s09-two-leg-clock-sharing.md)

- <a id="clock-first-prime-spliced-tail"></a>[How does redrawing the path halfway through a tick change the prime spectrum?](ch03-s04-s09-two-leg-clock-sharing.md#clock-first-prime-spliced-tail)
- <a id="jump-native-two-gate-clock-coupling"></a>[Can two Dazhuang instructions and their single-gate equivalent reveal whether the clock changed at the junction?](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-two-gate-clock-coupling)
- <a id="jump-native-clock-jitter-flat-window"></a>[Can two-leg clock switching be distinguished with an uncertain delay origin?](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-clock-jitter-flat-window)
- <a id="jump-clock-two-leg-quantile-band"></a>[If each leg’s rate distribution is known, how far can the response at the prime $2$ vary?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-two-leg-quantile-band)
- <a id="jump-native-clock-crossing-bound"></a>[When the prime responses of the single gate and the two-step gate nearly agree, how often can a fast clock switch to a slow one at the junction?](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-clock-crossing-bound)
- <a id="jump-native-clock-cubic-equality"></a>[Can the trace test whether both legs ran at the same rate before reaching the first prime kink?](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-clock-cubic-equality)
- <a id="jump-native-single-delay-clock-sharing"></a>[Can a comparison at one delay test whether both legs kept the same rate?](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)
- <a id="jump-clock-local-entropy-of-legs"></a>[How much rate mismatch is visible in the slope at zero delay?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-local-entropy-of-legs)
- <a id="jump-clock-finite-catalogue-curvature"></a>[Can a finite zero catalogue reverse the sign of the same clock comparison?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-finite-catalogue-curvature)
- <a id="jump-clock-integrated-memory-partitions"></a>[How much drift en route can a finite memory window miss when every path arrives on schedule?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)
- <a id="jump-clock-two-rate-single-zero-switch"></a>[Can one coherent detection reveal a rate switch when only two rates are allowed?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-two-rate-single-zero-switch)
- <a id="jump-clock-parity-without-reference"></a>[Which two-rate clocks admit a deterministic switch reading when the ordinate sign is unrecorded and the reference cannot track it?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-parity-without-reference)
- <a id="jump-clock-reference-marginal-error"></a>[How much can a change in reference preparation affect the test for equal leg rates?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-reference-marginal-error)
- <a id="jump-clock-switch-absolute-calibration"></a>[For arcs at parameters $1/3$ and $1/2$, can one short-delay comparison estimate the fraction that switched layers?](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-switch-absolute-calibration)

### How does sample size affect recovery of the shift distribution from fixed-reference scans? {#ou-prime-clock-fixed-tail-sample}

**MODEL / ARGUED.** In each independent scan draw mutually independent $X,Y,D$, with $X,Y$ uniform on $[0,1)$ and $D$ drawn from the unknown circle density $f$. For the native $w=2-\log_2 3$, $v=1-w$, retain the real value $S=wX+vY-\{X+Y+D\}$ when $S\ge v$ and a common censor symbol otherwise. Fix $M>1$ and $0<\alpha\le1$. On the class $f\ge1/2$, $\int f=1$, $\|f\|_\infty+[f]_{C^\alpha(\mathbb T)}\le M$, let $R_N$ be the minimax expected circular $W_1$ error after $N$ scans. Write $w^{-\kappa}-v^{-\kappa}=v-w$, so $\kappa\simeq0.37851208$. [Statistical recovery theorem](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362917178)

| Smoothness of the shift density | Minimax error as sample size increases |
| --- | --- |
| $0<\alpha<\kappa$ | $R_N$ has a positive lower bound for all $N$. |
| $\alpha=\kappa$ | $R_N\to0$, and $N^sR_N\to\infty$ for every $s>0$. |
| $\kappa<\alpha\le1$ | $\lim_{N\to\infty}\log R_N/\log N=-(\alpha-\kappa)/(2\alpha+3)$. |

For Lipschitz densities the exponent is approximately $0.12430$. To see why the endpoint is slow, fix $0<\gamma<\kappa$ and take a zero-mean signed perturbation $b$ invisible to the upper-tail triangle, with $b(0)=b(1)=0$, $|b(x)|\le Cx^\gamma$ and $|b'(x)|\le Cx^{\gamma-1}$ for $0<x<1$. For $0<h<w$, cut it off smoothly on $[0,h]$ and restore its zero mean with a smooth bump on the same interval. These bounds and the matching zero seam values give the modified function a periodic $C^\alpha$ seminorm of at most $Ch^{\gamma-\alpha}$ for $\alpha\ge\kappa$. Multiplication by $h^{\alpha-\gamma}$ bounds its $C^\alpha$ norm, while a fixed Lipschitz test still separates small opposite perturbations of $1$ by order $h^{\alpha-\gamma}$. For $t=1-S$ with $0<t<w$, the triangle samples $[t,t/w]$ and has area $t^2/(2wv)$. The two subprobability densities of retained observations agree for $h\le t<w$. For $0<t<h$ their difference is $O(h^\alpha t^2)$ and each is bounded below by a constant times $t^2$. The masses at the censor symbol may differ, with absolute difference $O(h^{\alpha+3})$, and both are bounded away from zero. The one-scan relative entropy is $O(h^{2\alpha+3})$, including the censored mass. Taking $h$ of order $N^{-1/(2\alpha+3)}$ gives the lower bound as $\gamma\uparrow\kappa$. At the endpoint, exact identification and compactness of the density class still give uniform consistency. [Invisible perturbations and exact identification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982) · [Two-point lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362917178)

Above the threshold, a one-sided kernel estimates the second derivative of the observed tail density. At a scale $d\ge h$ use bandwidth proportional to $h(d/h)^{\beta/\alpha}$, where $\kappa<\beta<\alpha$ and $h=(\log N/N)^{1/(2\alpha+3)}$. The local variance uses the same $t^2$ bound. The dilation equation contracts the weighted error by $(w/v)^\beta+(v-w)w^\beta<1$. Together these bounds give $R_N\le C_\beta h^{\alpha-\beta}$, and letting $\beta\downarrow\kappa$ gives the logarithmic limit in the table. [Upper bound and dependence on the observation protocol](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362917178)

### Open arcs, sliding time windows and marked cuts {#jump-clock-open-arcs-and-windows}

<a id="jump-clock-open-arc-random-cut"></a>

**How can one test accumulated timing error on an open arc from the past pole to the future pole?** `MODEL` On a path let $v(u)\in[0,1]$ be the rate at normalized master time $0\le u\le1$. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A clock holding the path's mean rate and the clock following the path both read $S$ on arrival. Their discrepancy en route is $F(a)=Q(a)-aS$. Independently of the path, draw one cut with density $6a(1-a)$. With probability $a$ read the first leg's average $Q(a)/a$, otherwise read the second leg's average $[S-Q(a)]/(1-a)$. Denote the selected rate by $R$. The experimenter randomizes the choice. Subtracting cumulative readings at segment endpoints gives the segment means after division by their durations.

`ARGUED` Conditional on the path and cut, $R$ has mean $S$. Its possible deviations are $F(a)/a$ and $-F(a)/(1-a)$, with conditional variance $F(a)^2/[a(1-a)]$. Integration against the cut density gives the exact identity
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
Hold the selected rate throughout a probe or probe the whole-path mean rate for the same delay. Each record independently samples a signed ordinate from the complete width-one spectral law. At $t=1/10$ the difference of unnormalized population readings $D=\mathbb E[Y(tR)-Y(tS)]$ satisfies $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$, where $m=2.942$ bounds $Y''$ below. Thus $D=0$ precisely when almost every path keeps its own constant rate almost everywhere. Indeed $F$ is absolutely continuous and $F'=v-S$ almost everywhere. [Spectral curvature and clock preparation](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

For instance, take arc parameter $\nu=1/3$ in the first half and $\nu=1/2$ in the second. The rates are $4/5,3/5$, giving $S=7/10$ and $F(a)=\min(a,1-a)/10$. Then $\int F^2=1/1200$ and the selected segment rate has mean-square discrepancy $1/200$. In this model the accumulated clocks differ by $1/20$ at the equator and agree at the endpoint.

<a id="jump-clock-moving-window-blindness"></a>

**Does sliding the start of a memory window reveal every variation missed by a fixed cut?** `MODEL` Suppose the same path repeats exactly with master period one and rate $v(u)\in[0,1]$. Repetition is a separate preparation assumption. The whole-period average is $S=\int_0^1 v$. Starting at a time $U$ chosen uniformly and independently of the path, read the mean $R_h=h^{-1}\int_U^{U+h}v(u)\,du$ over width $h\in(0,1)$, continuing into the next period if necessary. The reference holds that measured rate throughout its run. The moving clock accumulates a full period. Each preparation independently samples a signed ordinate from the centered width-one full spectrum and keeps it throughout the record. Compare the unnormalized population means by $D_h=\mathbb E[Y(tR_h)-Y(tS)]$ at $t=1/10$. [One-delay readout](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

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

<a id="ou-clock-bispectrum-reconstruction"></a>

**How can three readings recover a periodic clock rate when the starting time is unlabelled?** `MODEL` Repeat a single deterministic real rate $v(u)$ of period one and known mean $S$. Suppose the positive frequencies of $v-S$ are $1,\ldots,N$, with all coefficients $c_k$ nonzero. Their magnitudes come from the [rational-window power measurements](#ou-rational-clock-window-powers). Use a finite window $h=1/(2N)$ and write $w(u)=h^{-1}\int_u^{u+h}v(x)\,dx-S$. Its Fourier coefficients are $b_k=c_ke^{\pi ikh}\operatorname{sinc}(\pi kh)$, where $\operatorname{sinc}x=\sin(x)/x$. The amplitude factor is at least $2/\pi$ throughout the band. Each joint record reads three windows at directed delays $0,s,t$ from the same uniformly drawn start $U$. The absolute starting time may be discarded.

`ARGUED` Set $q=3N+1$. Measure $C(s,t)=\mathbb E_U[w(U)w(U+s)w(U+t)]$ at $s=m/q,\ t=n/q$ for $0\le m,n<q$. Even the start average has an exact grid implementation. Sample $U$ uniformly on the $q$ grid points relative to any unknown origin. The product has harmonics of order at most $3N$ in $U$, so this average equals the integral over a period. Let $B_{kl}$ be the normalized two-dimensional discrete Fourier coefficient of $C$ on the lag grid, using a negative exponential. Expanding the three factors and averaging gives $B_{kl}=b_kb_l\overline{b_{k+l}}$ for $k,l>0$ and $k+l\le N$. This bispectrum retains the three-time phase information.

Translate the origin so that $b_1$ is positive real. For $\theta_k=\arg b_k$, the entries $B_{1,k}$ alone give $\theta_{k+1}=\theta_k-\arg B_{1,k}\pmod{2\pi}$. The known magnitudes and window factors then recover $c_k$, determining $v$ up to a single translation. If every estimated grid moment has absolute error at most $\delta$, normalization bounds the error of every $B_{1,k}$ by $\delta$ as well. For $N\ge2$ let $\rho=\min_{1\le k<N}|b_1b_kb_{k+1}|>\delta$. A disk of radius $\delta$ around a true entry subtends a half-angle of at most $\arcsin(\delta/\rho)$ at the origin. In the same choice of origin the circular error in phase $j$ is at most $(j-1)\arcsin(\delta/\rho)$ radians. This error budget applies to estimated third moments. [Bendory et al., bispectrum inversion by frequency marching](https://doi.org/10.1109/TSP.2017.2775591)

A missing coefficient can remove every triple linking the phases on either side. Take $v_\phi(u)=1/2+a\cos(2\pi u)+a\cos(6\pi u+\phi)$ with $0<a\le1/4$. Its centred frequencies are odd, so no three signed frequencies sum to zero. All centred third correlations vanish, and the powers are independent of $\phi$. The fundamental phase is fixed, so distinct $\phi$ modulo $2\pi$ give different translation classes. A mixture of curves yields their average bispectrum. Recovering an individual curve requires repeated measurements of that curve.

<a id="jump-clock-random-width-excursion"></a>

**Can randomized widths expose drift anywhere along a repeated path?** `MODEL` Fix a path repeating every unit of master time, with rate $v\in[0,1]$ and mean $S$. Put $F(u)=\int_0^u(v-S)$ and extend it periodically. Choose a uniform start $U$ independently of the path and independently draw width $H\in(0,1)$ with density $3h^2$. Let $R$ be the mean rate in that window. Each path gives $\mathbb E(R\mid v)=S$ and
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
The width density cancels the squared denominator from averaging over the window. Integration over a full period gives the second equality. The period and held-window experiments use the same population of profiles and probe duration. Each record independently samples a signed ordinate from the centered width-one full spectrum and holds it fixed. At $t=1/10$ the gap in the unnormalized readings satisfies $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$ with $m=2.942$. It vanishes precisely when almost every path keeps a constant rate almost everywhere. [One-delay strong convexity bound](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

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

**Two clocks agree on arrival but once differed by $A$. What is the least chance a random inspection detects it?** `MODEL` Fix a path with rate $v\in[0,1]$ and whole-path mean $0<S=\int_0^1v<1$. At an independent uniform cut $u$, compare the accumulated clock with a reference calibrated to the same path's mean. Put $F(u)=\int_0^u(v-S)$ and $A=\max|F|$. Both arms use the same signed ordinate. After subtracting the common phase, an ideal balanced interferometer gives conditional dark-port probability $\sin^2(\theta F(u)/2)$, where $\theta$ is the selected absolute ordinate times the calibrated gain and exposure. This requires coherent arms, known $S$ and unit visibility. Reading the output at the endpoint requires preserving the relative phase after the cut. [Accumulated timing on the path](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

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

Equal spacing minimizes $b_{\max}$ at $1/(n+1)$. For $0<A\le c$, the least number of marks guaranteeing a nonzero exact reading on every path with peak at least $A$ is therefore $\lfloor c/A\rfloor$. When $c/A$ is an integer, one fewer mark leaves just enough room to hide a peak of height $A$. Even if the observer chooses the next mark from earlier exact readings, the partition generated by an all-zero history admits the same counterexample. [Accumulated timing within a memory window](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

For example, at $S=1/2,A=1/20$ four equally spaced interior marks can miss the excursion. Five equally spaced interior marks guarantee $|F|\ge1/120$ at some mark. At each mark make $N$ independent coherent probes with phase gain $\theta=4\pi$, giving conditional dark-port probability $\sin^2(2\pi F)$. Since $|F|\le1/4$, the probability of zero counts at all marks is at most $[1-\sin^2(\pi/60)]^N$. This bound assumes a calibrated phase reference and known mean rate.

<a id="jump-clock-unlabelled-cut-time-origin"></a>

**Do identical cut histograms at every gain imply that two clocks agree at the same marked time?** `MODEL` Use only the rates $4/5,3/5$ from arc parameters $\nu=1/3,1/2$. Split the run into two blocks, using the faster rate in the first half of each block and the slower rate in the second. The first path takes block lengths $1/3,2/3$ in that order. The second takes $2/3,1/3$. Both have mean rate $S=7/10$. Within each block the clock discrepancy $F(u)=\int_0^u(v-S)$ traces a triangle with slopes $\pm1/10$ and returns to zero at the block endpoints.

`ARGUED` A block of length $b$ has peak $b/20$. At a uniform time in the block the ascending and descending branches each distribute the reading uniformly on $[0,b/20]$. Discarding the time label of a uniform cut thus gives the same law on both paths,
$$
\tfrac13\,{\rm Unif}[0,1/60]+\tfrac23\,{\rm Unif}[0,1/30].
$$
This includes any observation depending only on the current discrepancy, at any gain and under any independent zero preparation. If the two-block profile repeats periodically, an observer can make several readings at fixed offsets from one anonymous uniform start. The second periodic profile is a translate of the first by $1/3$, so even the joint law of all the ordered readings agrees. This multiple-time statement uses the repeated preparation.

Retaining the initial pole as a time mark gives a decisive test. At $u=1/3$ the first path has $F=0$ and the second $F=1/30$. Drive the mean-rate reference and moving clock with the same selected ordinate and use phase gain $\theta=30\pi$. The ideal balanced recombiner gives respective dark-port probabilities $\sin^2(\theta F/2)$ of $0$ and $1$. The pole mark specifies which pair of events the observer compares. [Accumulated timing discrepancy](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

<a id="jump-clock-four-pulse-paired-cuts"></a>

**Once the absolute origin is discarded, which changes of order can the separation between two observations still reveal?** `MODEL` Use rates $4/5,3/5$ and whole-path mean $S=7/10$. Each block of duration $b$ uses the faster clock for its first half and the slower clock for its second. The accumulated discrepancy $F(u)=\int_0^u(v-S)$ traces a triangle of height $b/20$ in that block. Repeat one of two four-block schedules, $C=(1,2,3,4)/10$ or $D=(1,3,2,4)/10$. The shortest block has different neighboring lengths, ruling out both translation and reflection. A uniform cut $U$ nevertheless gives the same law $\sum_b b\,{\rm Unif}[0,b/20]$ for both schedules. [Cuts without time labels](#jump-clock-unlabelled-cut-time-origin)

`ARGUED` Retain the bit $H(u)$ indicating that the measured discrepancy exceeds $1/100$. The bright intervals for $C$ are $(2/5,1/2)$ and $(7/10,9/10)$. For $D$ they are $(1/5,3/10)$ and $(7/10,9/10)$. Compare $H(U)$ and $H(U+\ell)$ from one anonymous uniform start, continuing into the next period where necessary. For $0.24\le\ell\le0.26$, the only double hit for $C$ goes from the first bright interval to the second. Their translated intersection has length $\ell-1/5$. For $D$ the intersection is empty. Hence at $\ell=1/4$,
$$
\mathbb E_C[H(U)H(U+1/4)]=1/20,\qquad \mathbb E_D[H(U)H(U+1/4)]=0 .
$$
If the lag stays within that range and its error is independent of the origin, the probability of a double hit on $C$ is at least $0.04$. In $74$ independent, identically prepared paired records, the probability of missing every double hit on $C$ is at most $0.96^{74}<0.05$. The threshold bit requires calibrated discrepancy readings, and both times must refer to the same rate history.

<a id="jump-clock-pair-law-triple-witness"></a>

**If all two-time readings have the same law at every lag, is the order of the path segments determined?** `MODEL` Divide one master period into twelve cells indexed modulo $12$. Activate the cells $A=\{0,1,4,6\}$ on one path and $B=\{0,1,3,7\}$ on the other. An active cell runs at arc rates $4/5$ and $3/5$ in successive halves. Every other cell holds the mean reference rate $7/10$. The accumulated discrepancy $F(u)=\int_0^u(v-7/10)$ returns to zero at every cell endpoint and reaches $1/240$ inside an active cell. The schedules use a classical pair of homometric sets in a cyclic group. [Mandereau et al., Figure 1](https://doi.org/10.1080/17459737.2011.608819)

`ARGUED` For each directed cell difference $d$, both schedules have $4$ active starting cells with an active partner at $d=0$, $2$ at $d=6$, and $1$ at every other difference. Their cyclic gap multisets are $\{1,2,3,6\}$ and $\{1,2,4,5\}$, which rules out translation and reflection. Take any real lag $\ell$. Write the uniform origin as $U=(j+z)/12$ with independent uniform cell index $j$ and uniform within-cell position $z$. Conditional on $z$, the second index is shifted by $\lfloor z+12\ell\rfloor$ cells. The difference counts and the common total of four active cells give all four joint probabilities for the two occupancy bits. Thus the entire joint law of $(F(U),F(U+\ell))$ agrees between the two schedules. Any two-time port measurement obtained from these values with the same calibration also agrees at every gain.

All copies and their references have already been phase-aligned at a common cell boundary. The recording clock picks an observation origin on the running preparation without resetting the phases. Use three times from that same anonymous origin, at offsets $0,1/12,4/12$. Exactly one initial cell gives three active cells in $A$, and none does in $B$. Compare each registered copy with its mean-rate reference using independent ideal interferometric detections. Take calibrated gain $\theta=240\pi$, giving conditional dark-port probability $\sin^2(\theta F/2)$. When all three cells are active, they have the same discrepancy, uniformly distributed on $[0,1/240]$ over the cell phase. The clicks are independent given the origin, hence the probabilities of three dark clicks are
$$
P_A=\frac1{12}\frac{2}{\pi}\int_0^{\pi/2}\sin^6 z\,dz=\frac5{192},\qquad P_B=0 .
$$
For schedule $A$, the probability of observing no triple click in $114$ independent, identically prepared three-time records is below $5\%$. The three-time readout retains the relative timing of the copies. [Coherent port for accumulated discrepancy](#jump-clock-cut-ordinate-maximal-drift)

<a id="jump-clock-three-cut-timing-tolerance"></a>

**How much lag jitter and clock-reading error can the three-time test tolerate?** `MODEL` Divide the period into twelve cells. Schedules $A=\{0,1,4,6\}$ and $B=\{0,1,3,7\}$ use successive half-cell rates $4/5,3/5$ on their respective active cells and run at $7/10$ elsewhere. Relative to rate $7/10$, the discrepancy $F$ on each active cell is a triangle with slopes $\pm1/10$ and peak $1/240$. Align the copies to their references at a common cell boundary and keep their accumulated phases. From a common uniform observation time $U$, read at $U,\ U+1/12+e_1,\ U+4/12+e_2$. The lag errors are bounded by $\delta$ each and independent of the origin, but can be correlated with each other. Each channel fires when its discrepancy reading exceeds $1/480$. [Cyclic schedules](https://doi.org/10.1080/17459737.2011.608819)

`ARGUED` With exact discrepancy readings, the firing region is the central open interval of width $1/24$ in each active cell. For $2\delta<1/24$, a triple hit requires three active cells at relative indices $0,1,4$. Schedule $B$ has none. Schedule $A$ has exactly one, and the length of the three-way overlap is $1/24-[\max(0,e_1,e_2)-\min(0,e_1,e_2)]$. For example, at $\delta=1/120$ this is at least $1/40$.

Now allow absolute discrepancy error $1/1200$ on each reading. The triangle slope permits each threshold boundary to move by at most $1/120$. Each active cell has a central interval of width $1/40$ where firing is certain and one of width $7/120$ outside which firing is impossible. Inactive cells always stay below threshold. At $\delta=1/240$ one has $7/120+2\delta<1/12$, preventing neighboring cells from producing a spurious triple hit. Schedule $B$ still has zero probability, and for $A$ an origin fraction of at least $1/40-2\delta=1/60$ guarantees a triple hit. For $179$ independent, identically prepared three-cut records, the miss probability on $A$ is at most $(59/60)^{179}<0.05$. The error budgets use the master period as the unit. Each record must supply accumulated timing readings at the stated precision.

<a id="jump-clock-one-bit-parity-memory"></a>

**How much route information can one bit of memory retain from three port readings?** `MODEL` Compare three ideal dark ports at offsets $0,1/12,4/12$ on the twelve-cell schedules $A=\{0,1,4,6\}$ and $B=\{0,1,3,7\}$ at gain $240\pi$. A three-time record uses a common anonymous observation origin and preserves phase from the aligned cell boundary. Assign equal prior probabilities to the two routes. Every one- and two-channel distribution of the dark bits $X_1,X_2,X_3$ agrees between the schedules, while the probability of three ones differs by $d=5/192$. [Three-time port readings](#jump-clock-pair-law-triple-witness)

`ARGUED` For each three-bit string replace the zero outcomes by factors $1-X_i$ and expand its probability. All terms of degree less than three cancel between the schedules. Each string with an odd number of clicks is more likely under $A$ by $d$, and each even string less likely by $d$. The total variation distance between the complete outcome laws is therefore $4d=5/48$. The optimal single-record decision retains only the parity of the dark counts, choosing $A$ on odd parity and $B$ on even. Its success probability is
$$
\tfrac12(1+4d)=\frac{53}{96}.
$$
The odd probabilities are $5/12$ and $5/16$ respectively, as follows from $\sum_i\mathbb EX_i-2\sum_{i<j}\mathbb E(X_iX_j)+4\mathbb E(X_1X_2X_3)$. The observer can initialize a memory bit to zero and flip it at every dark click. With no stored output the priors alone give chance performance. The one-bit optimum refers to equal priors and one record. When combining records, individual strings of the same parity can carry different likelihood ratios.

<a id="jump-clock-triple-shared-spectral-draw"></a>

**What changes at three registered cuts when the detectors share a zero instead of drawing three independently?** `MODEL` Use the twelve-cell schedules $A=\{0,1,4,6\}$ or $B=\{0,1,3,7\}$. The clocks and references are aligned at a common cell boundary. Three detectors sample the running preparation at a common uniform observation origin and offsets $0,1/12,4/12$. On $A$ all three cells are active with probability $1/12$. Then the three discrepancies equal the same $x$, uniformly distributed on $[0,a]$ with $a=1/240$. On $B$ the three cells are never all active. Conditional on the origin and selected ordinates, detections are independent. The single-port dark probability is $\sin^2(t\gamma x/2)$. Write $Z=Y(0)$ and give each signed ordinate weight $[(1+\gamma^2)Z]^{-1}$ in the full spectral law, counting multiplicities. Conditional on the preparation mechanism, draw each spectral sample independently from this law and independently of the observation origin and exposure. Only the ports designated to share a draw reuse that sample. Put $\ell=ta$. [Port preparation for accumulated timing](#jump-clock-cut-ordinate-maximal-drift)

`ARGUED` With one draw shared by all three detectors, condition on the actual delay $s=tx$ and on three active cells. The probability of three dark clicks is
$$
K_{\rm sh}(s)=\frac{10Z-15Y(s)+6Y(2s)-Y(3s)}{32Z}.
$$
This follows by expanding $\sin^6(\gamma s/2)$ into cosines. Three independent spectral draws instead give $K_{\rm ind}(s)=[(Z-Y(s))/(2Z)]^3$. For schedule $A$, the whole-record probability in either case is $P=(12\ell)^{-1}\int_0^\ell K(s)\,ds$. Insert the full-spectrum expansion $Y(s)=H(s)+\tfrac12\sinh(s)\log s$ and let $\ell\downarrow0$ with $3\ell<\log 2$. This gives
$$
P_{\rm sh}\sim \frac{\ell\log(1/\ell)}{256Z},\qquad
P_{\rm ind}\sim \frac{\ell^3\log^3(1/\ell)}{3072Z^3}.
$$
In the first formula the three cosines combine with factor $-15+12-3=-6$ in the coefficient of $s\log s$. For the second, averaging over the cell phase supplies $\int_0^1 u^3du=1/4$. Both signals vanish on schedule $B$. Thus preparations with the same three marginal laws can test whether the instruments share a spectral draw. The short-exposure exponents use the full spectrum. For any fixed nonempty finite catalogue, both probabilities vanish at order $\ell^6$. [Full-spectrum expansion at zero delay](#jump-clock-law-local-logarithm)

<a id="jump-clock-proper-time-signed-three-cuts"></a>

**Can worldlines made entirely of timelike segments share the same reunion events and hide different orders of clock drift?** `MODEL` In a flat one-dimensional laboratory take $d\tau=dt\sqrt{1-v^2/c^2}$, with total master time $T$ and $u=t/T$. Laboratory speeds $3c/5,4c/5$ give arc clock rates $4/5,3/5$ at $\nu=1/3,1/2$. Divide the period into twelve cells of width $b=1/12$. In each half-cell, travel forward at the assigned speed for half the allotted time and return to the initial spatial point at the same speed. In active cells of $A=\{0,1,4,6\}$ or $B=\{0,1,3,7\}$, use the faster clock first and the slower second. Elsewhere reverse that order. Treat the reversals as corners of piecewise inertial worldlines.

Both preparations reunite at every half-cell endpoint, accumulate proper time $7T/10$ per period, travel total spatial length $7cT/10$, and reach the same largest displacement $bcT/5$ in each cell. Relative to mean rate $7/10$, the normalized discrepancy $F=(\tau-7t/10)/T$ returns to zero at every cell endpoint and traces positive triangles on active cells and negative ones elsewhere. Both have peak magnitude $a=1/240$. The two schedules therefore give the same $|F|$ at every time. Local responses depending only on $\cos(\theta F)$ cannot reveal their sign order for any number of cuts. From a uniform anonymous origin even the joint laws of signed drift at any two times agree. [Directed differences of the twelve cells](#jump-clock-pair-law-triple-witness)

`ARGUED` Retain a calibrated positive ordinate and set the port reference phase so that a binary $\pm1$ output has conditional mean $\sin(\theta F)$. Align three copies at the same cell boundary. Draw an observation time $U$ on the running preparation and register readings at $U,U+1/12,U+4/12$ with $U$ uniform. Use $\theta=\pi/(2a)=120\pi$ and independent detections given the origin. Active cells give positive drift and the other cells negative drift. Of the twelve starting cells, ten in $A$ and six in $B$ give a positive triple sign product. The within-cell factor is $\mathbb E\sin^3(\theta |F|)=4/(3\pi)$, so the mean triple products are $8/(9\pi)$ and zero respectively. If the common ordinate instead has an unrecorded sign drawn fairly and independently of the observation origin, averaging over that sign cancels the directional triple sine signal. Here the ordinate calibrates the interferometer phase, and the flat spacetime metric determines proper time.

<a id="jump-clock-three-cut-calibration-sign"></a>

**Can the twelve-cell order still be identified when some copies lose their relative timing?** `MODEL` Read dark bits $X_i$ at offsets $0,1/12,4/12$ from a common observation origin in the two homometric schedules, using gain $240\pi$. Each running copy has been aligned with its reference at a common cell boundary. Under either schedule the single-channel mean is $m=1/6$, and the mean product of any two distinct channels is $b=1/32$. The first is the active-cell fraction $1/3$ times the within-cell mean $1/2$ of $\sin^2$. The second is the active-pair fraction $1/12$ times the within-cell mean $3/8$ of $\sin^4$. Each pair covariance is thus $c=b-m^2=1/288$. The triple dark probabilities are $5/192$ on $A$ and zero on $B$. [Three-time joint records](#jump-clock-pair-law-triple-witness)

`ARGUED` Write $K=\mathbb E\prod_i(X_i-m)$ for the third joint cumulant. Substitution in $K=\mathbb E(X_1X_2X_3)-3bm+2m^3$ gives $K_A=17/864$ and $K_B=-11/1728$. Independently of the common observation origin, choose mutually independent Bernoulli retention indicators with probabilities $r_i>0$. Each channel retains its registered time when its indicator is one. Otherwise it draws a fresh uniform origin independently of the original origin, all indicators, and all other replacement origins. Conditional on the ideal bits, the memoryless binary readout channels act independently with output means $a_i+b_i x$, where $b_i>0$. Put $\lambda_i=r_i b_i$. Every term with a reset copy contains an independent centered factor. Hence $K'=(\prod_i\lambda_i)K$ and $c'_{ij}=\lambda_i\lambda_j c$. The sign of $K'$ identifies the schedule. The normalized values are
$$
\frac{K'}{\sqrt{c'_{12}c'_{23}c'_{31}}}
=68\sqrt2\quad(A),\qquad -22\sqrt2\quad(B).
$$
Correlations in registration errors or electronics require a separate calibration.

One can estimate the sign directly from three independent, identically distributed complete output records $J,K,L$. Form
$$
W=(X'_{1J}-X'_{1K})(X'_{2J}-X'_{2K})(X'_{3J}-X'_{3L}).
$$
Expansion using independence between records yields $\mathbb EW=K'$. If every $\lambda_i\ge1/2$, then $|K'|\ge11/13824$. With $10^7$ independent groups of three distinct records and no reuse, $|W|\le1$ and Hoeffding's inequality bound the probability of taking the wrong sign by $\exp[-10^7(11/13824)^2/2]<0.05$. This is a conservative sufficient sample count.

<a id="jump-clock-four-cuts-unknown-common-sign"></a>

**How many cuts are needed to distinguish the two timelike paths when the common ordinate sign is also unrecorded?** `MODEL` In the twelve-cell piecewise inertial paths put $\sigma_C(j)=+1$ on an active cell and $-1$ elsewhere, for $C=A$ or $B$. The origin $U=(j+z)/12$ is uniform. Given the within-cell position $z$, the drift is $F_C(U)=\sigma_C(j)f(z)$, with a common nonnegative triangle $f$ of height $1/240$. Draw one fair sign $\epsilon=\pm1$ independently of the observation origin $U$. All instruments in the record share it and its value is unrecorded. The observer reads $\epsilon F_C(U+s_i)$ or applies a common calibrated measurement to these values, with offsets $s_i$ chosen in advance. [Timelike clocks with a directional reference](#jump-clock-proper-time-signed-three-cuts)

`ARGUED` Given $z$ and up to three offsets, put $j_i=j+\lfloor z+12s_i\rfloor$ modulo $12$. The law of a string of at most three signs is determined by the expectations of all its subset products. Indeed each indicator of a specified sign is $(1\pm\epsilon\sigma_C(j_i))/2$. Multiplying these indicators and averaging over $\epsilon$ removes every odd-order term. The remaining pair products are fixed by the directed difference counts shared by the two schedules. Thus the entire signed readout law agrees for any choice of up to three cuts, including predetermined nonintegral cell lags.

Take the same within-cell time in four consecutive cells at offsets $0,1/12,2/12,3/12$. Use a calibrated phase quadrature with conditional binary mean $\sin(120\pi\epsilon F)$, and four copies with independent clicks given the origin and sign. Of the twelve starting cells, eight on $A$ and four on $B$ give a positive product of the four cell signs. The factor $\epsilon^4$ is one and the within-cell mean of $\sin^4(120\pi f)$ is $3/8$. Thus the mean product of the four outcomes is $1/8$ on $A$ and $-1/8$ on $B$. Four is the minimum for this observation class. Within this product readout the probability of a positive product is $9/16$ on $A$ and $7/16$ on $B$. The likelihood rule is a majority vote with a fair random tie. The exact binomial lower tail at $9/16$ gives error $0.0501469$ with $172$ independent records and $0.0491669$ with $173$. Because extra observations can be discarded, $173$ is the minimum for a symmetric error at most $5\%$ using these product bits. Over $N=384$ independent, identically prepared four-cut records, classify by the sign of the sample mean product. Hoeffding's inequality bounds the one-sided error by $\exp(-N/128)<0.05$.

<a id="jump-clock-triple-prime-fractions"></a>

**Can the first prime signal reveal how many instruments shared a zero draw?** `MODEL` In the three-cut experiment on schedule $A$, the three cells are active together with probability $1/12$ and their common discrepancy is then uniform on $[0,a]$, $a=1/240$. All three instruments use the centered width-one spectral law. Let $r_3,r_2,r_1$ be the fractions of records with one draw shared by all three, a draw shared by exactly one pair, and three independent draws, respectively. They sum to one. These fractions describe sampling mechanisms. Independent draws can also coincide by chance. The fractions do not depend on the observation origin or exposure. Conditional on the preparation mechanism, draw each signed-ordinate sample independently from the stated full spectral law and independently of the observation origin and exposure. Only the ports designated to share a draw reuse that sample. Conditional on the origin and selected ordinates, clicks at the balanced ports are independent. Write $Z=Y(0)$, $M(s)=Y(s)/Z$ and express exposure $t$ as $\ell=ta$. [Shared and independent spectral draws](#jump-clock-triple-shared-spectral-draw)

`ARGUED` The probability of three dark clicks is $P(\ell)=(12\ell)^{-1}\int_0^\ell K(s)\,ds$, where $K=r_3K_3+r_2K_2+r_1K_1$. Conditional on three active cells at actual delay $s$, their individual probabilities are

$$
K_3=\frac{10-15M(s)+6M(2s)-M(3s)}{32},\qquad
K_2=\frac{[3-4M(s)+M(2s)][1-M(s)]}{16},\qquad
K_1=\left[\frac{1-M(s)}2\right]^3 .
$$

For $K_2$ the shared pair contributes a mean fourth power of sine and the independent third detector contributes a mean squared sine. All three choices of the shared pair therefore have the same coefficient.

Put $L=\log2$. Let $D_3,D_2$ be the right-minus-left limits of $P''$ at $\ell=L/3,L/2$, respectively. The explicit formula gives a jump $L/\sqrt2$ in $Y'$ at $L$. Since $K$ is continuous, $[P'']_\ell=[K']_\ell/(12\ell)$. At the first position only $M(3\ell)$ jumps in slope. At the second the slope of $M(2\ell)$ jumps, while $3L/2$ lies between $\log2$ and $\log3$. Thus

$$
D_3=-\frac{3r_3}{128\sqrt2\,Z},\qquad
D_2=\frac{r_3}{16\sqrt2\,Z}+\frac{[1-M(L/2)]r_2}{48\sqrt2\,Z}.
$$

The full-spectrum cosine loss at the positive delay $L/2$ is strictly positive. Hence the first jump fixes $r_3$, the second fixes $r_2$, and the remainder gives $r_1$. If every record shares one ordinate, the jump ratio is $D_2/D_3=-8/3$. The criterion uses jumps of an ideal population curve. Applying it at finite resolution also requires an error bound for the instrument's derivative estimates. [Prime-power jump in the Poisson trace](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="jump-clock-prime-fractions-two-exposures"></a>[Recovering the fractions from two calibrated exposures](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-two-exposures)

<a id="jump-clock-labelled-prime-sharing"></a>[Identifying the channels that share an ordinate](appendix-g-native-population-clock-calibration.md#jump-clock-labelled-prime-sharing)

<a id="jump-clock-prime-fractions-differences"></a>[Recovering jump heights from noisy click rates](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-differences)

<a id="jump-clock-prime-fractions-short-exposures"></a>[Short exposures before the first jump](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-short-exposures)

### Identifying an ordered rate pair from duration splits {#jump-clock-identify-ordered-pair}

Changing the ratio of leg durations can separate ordered rates on a finite catalogue through slope jumps at the first prime. Continuous preparations require more splits and identification depends on holding the joint preparation fixed. Derivations and a paired control are given in [Identifying ordered clock rates from duration splits](ch03-s04-s09-clock-duration-splits.md).

## C.9.7.8 At which weights is recovery from the prime-power reading stable? {#jump-mangoldt-probe-stability}

[At which weights is recovery from the prime-power reading stable?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mangoldt-probe-stability)

## Optimal stopped scalar estimation of a prime-window jump {#ou-prime-jump-stopped-scalar-optimum}

`MODEL / ARGUED` Use the original signed occurrence law $p_o=A/(b^2+\gamma_o^2)$, $b>0$, and its real characteristic function $F_b(t)=\sum_op_o e^{it\gamma_o}$. Fix $s>0$ and set $h=s/k$ for integers $k\to\infty$. The only occurrence-bearing information supplied to the processor is fresh independent pure base-clock copies $(|0\rangle+e^{ih\gamma_o}|1\rangle)/\sqrt2$ at the same retained occurrence. A stopped scalar protocol returns a numerical score $Y$, potentially unbounded, with finite variance and exact conditional mean
$$
g_h(\gamma_o)=2\cos(s\gamma_o)(\cos(h\gamma_o)-1)/h.
$$
Write $C=\mathbb E_p T$ for its average input copy count, $V=\operatorname{Var}_p Y$. For almost-surely finite stopping at every actual occurrence,
$$
\frac4{\pi^2}\le\liminf_{h\downarrow0}\frac{h^2\inf CV}{A^2s^2\log^2(1/h)}\le\limsup_{h\downarrow0}\frac{h^2\inf CV}{A^2s^2\log^2(1/h)}\le1.
$$
The aggregate mean equals $\Delta_h F_b(s)=[F_b(s+h)+F_b(s-h)-2F_b(s)]/h$. In particular at $s=\log m$ it tends to $A\Lambda(m)/\sqrt m$. The local smooth-branch formula makes the mean bounded as $h\downarrow0$ for every fixed $s>0$. [Explicit-formula slope jump](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

### A scalar protocol with deferred harmonic preparation

First measure $X_1$ on one supplied clock copy. If the outcome is $+1$, return zero immediately. Otherwise prepare the exact $k$th harmonic from fresh copies at the same occurrence by the [stopped harmonic walk](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics) with pointwise mean $k^2$, measure its $X_k$, and return $-4 X_k/h$. The conditional probability of reaching this branch is $[1-\cos(h\gamma_o)]/2$. This procedure has exactly the same conditional score law as preparing both independent pure harmonics before reading $2X_k(X_1-1)/h$. Its mean and second moment are
$$
\mathbb E_pY=\Delta_h F_b(s),\quad
\mathbb E_pY^2=8D(h)/h^2,\quad C=1+k^2D(h)/2,
$$
where $D(h)=1-F_b(h)$. The original full law obeys the [Poisson cusp](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp), $D(h)\sim(A/2)h\log(1/h)$. Hence
$$
CV\sim A^2s^2h^{-2}\log^2(1/h).
$$
Joint pure-output preparation instead has sharp mean $k^2+1$ and the same score variance. The scalar protocol saves the expensive harmonic on the zero-score branch. All original batches count, including those giving zero.

### Converse on the actual zero phases

Let $t_o=\mathbb E_oT$, $m_o=\mathbb E_o(Y-\mathbb E_pY)^2$, and let $Q_o$ be the conditional score law. The averaged centered moments equal $V$. Assume both $C,V$ are finite. For two occurrences with base-clock angles $\phi,\phi'$, the [stopped root fidelity estimate](appendix-g-finite-trigram-channel-moments.md#ou-hopf-stopped-scalar-li) gives
$$
1-\mathcal F(Q_o,Q_{o'})\le(1-|\cos((\phi-\phi')/2)|)\sqrt{t_ot_{o'}}\le(\phi-\phi')^2(t_o+t_{o'})/16 .
$$
It uses the stop/continue flag at every finite horizon and sums the fidelity deficits allocated to continuing branches. By Cauchy–Schwarz applied to $(\sqrt{dQ_o}-\sqrt{dQ_{o'}})(\sqrt{dQ_o}+\sqrt{dQ_{o'}})(Y-\mathbb E_pY)$ under a dominating measure,
$$
|g_h(\gamma_o)-g_h(\gamma_{o'})|\le2\sqrt{(m_o+m_{o'})(1-\mathcal F(Q_o,Q_{o'}))}.
$$
For any collection of disjoint occurrence pairs, put $w=\min(p_o,p_{o'})$ for each pair. Summing the previous two inequalities with weights and using Cauchy–Schwarz gives
$$
\sum_{\text{pairs}}2w\frac{|g_h(\gamma_o)-g_h(\gamma_{o'})|}{h|\gamma_o-\gamma_{o'}|}\le\sqrt{CV}.
$$

Under the frozen RH input, the argument remainder in the Riemann–von Mangoldt formula is $O(\log H/\log\log H)$ at high height $H$, including one-sided limits. Thus each interval of fixed positive width in $[1/h,2/h]$ has $\Theta(\log(1/h))$ positive occurrences uniformly, counting multiplicities. [RH argument remainder and multiplicities](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-word-target-heights)

For the sharp-order constant, fix $0<a<d<\infty$ and an even integer $J\ge8$. In every complete period $P=2\pi/s$ contained in $[a/h,d/h]$, divide into $J$ consecutive cells of length $P/J$, then each cell into two half-open subintervals of width $\ell=P/(2J)$. Pair as many distinct occurrences as possible across the halves of each cell. The uniform counting estimate holds on this range too, giving $(1+o(1))\ell\log(1/h)/(2\pi)$ pairs in every cell. The endpoint convention assigns all multiplicities at one height to one half. Repeat for the reflected negative ordinates.

Let $\beta_j=\min_{[2\pi j/J,2\pi(j+1)/J]}|\sin x|$ and $\alpha_J=J^{-1}\sum_j\beta_j$. The sign of $\sin(s\gamma)$ is constant within each cell. For paired heights $x<y$ in cell $j$, integration of the derivative of the target gives
$$
\frac{|g_h(y)-g_h(x)|}{y-x}\ge\frac{2s}{h}\beta_j\min_{\rm cell}(1-\cos(h\gamma))-2 .
$$
The term $-2$ bounds the derivative of the low-frequency factor. Uniformly over the cells, $w=(1+o(1))Ah^2/u^2$ when $u$ is $h$ times a representative height. The low-frequency factor differs from its cell minimum by $O(hP)$. The combined negative term contributes at most $O(\log(1/h))$, because the total original mass in these ranges is $O(h\log(1/h))$. For the positive periods the weighted sum in the converse is bounded below using their pair multiplicities and the Riemann sum $h\sum_r f(hrP)\to P^{-1}\int_a^d f(u)\,du$. Including both signs gives
$$
\liminf_{h\downarrow0}\frac{h\sqrt{CV}}{\log(1/h)}
\ge\frac{2As\alpha_J}{\pi}\int_a^d\frac{1-\cos u}{u^2}\,du .
$$
The finite-sum lower bound is uniform in the allowed protocol because its right side only uses target values and counts. Take even $J\to\infty$ to obtain $\alpha_J\to2/\pi$, then $a\downarrow0,d\uparrow\infty$ to obtain the integral $\pi/2$. This gives the stated lower constant $4/\pi^2$. The upper protocol attains the stated upper constant one. The exact optimal leading constant remains open.

### Exact Green-window scalar calibration {#ou-prime-jump-exact-stopped-green}

Keep the clock-only resource contract, with $h=s/k<s$. For a bandwidth $\beta>0$ put $W(x)=\sinh(\beta(h-|x|))/\beta$ on $|x|\le h$ and zero elsewhere, $W_0=W(0)$, $K=W/W_0$ and $d=\cosh(\beta h)-1$. Define the normalized Green contrast $\mathcal H_{\beta,h}F(s)=[F(s+h)+F(s-h)-2(1+d)F(s)]/W_0$. The distributional identity $(\partial^2-\beta^2)W=\delta_{-h}+\delta_h-2(1+d)\delta_0$ follows from the derivative jumps at the endpoints and center. For $\beta=b$ the [explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) yields
$$
\mathcal H_{b,h}F_b(s)+A\int_{-h}^h K(x)B(s+x)\,dx
=A\sum_{m\ge2}\frac{\Lambda(m)}{\sqrt m}K(\log m-s),
$$
where $B(t)=2\cosh(t/2)-e^{-t/2}/(1-e^{-2t})$. At a sole centered atom the right side is exactly its coefficient, including finite nonzero $h$. Endpoint atoms have zero weight.

The occurrencewise clock score target is $g_{\beta,h}(\gamma)=2\cos(s\gamma)[\cos(h\gamma)-(1+d)]/W_0$. On one base-clock copy the effect $[(1+d)I-X]/(2+d)$ has eigenvalues $d/(2+d),1$ and probability $r_o=[1-\cos(h\gamma_o)+d]/(2+d)$. On rejection return zero. On acceptance prepare the exact $k$th harmonic using the stopped walk, read $X_k$, and return $Z=-2(2+d)X_k/W_0$. The conditional mean is $g_{\beta,h}$. Its actual second moment and cost are
$$
\mathbb E_p Z^2=\frac{4(2+d)[D(h)+d]}{W_0^2},\qquad C=1+\frac{k^2[D(h)+d]}{2+d}.
$$
A known mixture of an automatic acceptance, of probability $d/(2+d)$, and an $X$ negative-outcome test, chosen with probability $2/(2+d)$, realizes the same acceptance and score laws, while saving $d/(2+d)$ expected clock copies. The deterministic archimedean integral added to every batch changes only the mean.

For fixed $b,\beta,s$ as $h=s/k\downarrow0$, $W_0=h+O(h^3)$ and $d=O(h^2)$. The aggregate mean is bounded by the finite Green identity for $\beta=b$. For other fixed $\beta$, the change in contrast from $\beta=b$ is $O(h)$ times a bounded trace plus an $O(h^2)$ scaling. The product $CV$ of the explicit estimator is asymptotic to $A^2s^2h^{-2}\log^2(1/h)$. The preceding centered-pair converse gives the same normalized lower constant $4/\pi^2$ for the exact Green target. Indeed its derivative divided by $h$ is
$$
\frac{2s}{hW_0}(1-\cos(h\gamma)+d)\sin(s\gamma)-\frac{2}{W_0}\sin(h\gamma)\cos(s\gamma),
$$
so on every fixed rescaled shell the earlier leading derivative is unchanged up to a relative factor $1+O(h^2)$ and a uniformly $O(1)$ additive term. Apply the same disjoint sign-cell matching and limits. This proves sharp order with the same two-sided leading-constant bracket for the exact isolated-atom estimator. At a fixed isolated window, a uniform absolute error bound $\varepsilon$ on each of the three trace values gives exact worst-case amplification $2b\coth(bh/2)\varepsilon$ for the corrected coefficient. Alternating endpoint and center errors attain it.
