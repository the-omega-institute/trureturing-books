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

Here $\int_T^\infty v^{-22}\log v\,dv=T^{-21}[(\log T)/21+1/21^2]$ and $\log T<161$. Finiteness of the integral also gives absolute convergence. At half the height the same estimate applies with a $2^{21}$-fold increase in the inverse-power factor. Keeping the $2.113\times10^{-30}$ error budget for the signed tail at $T/2$ would require a further estimate, such as a bound on oscillatory cancellation. [Multiplicity-weighted count](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.lean#L273-L277) · [Count bound](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount.weightedZeroCountingFunction_le_sixteen_fifths)

<a id="jump-signed-prime-power-zero-replay"></a>

**Rational replay (`CERT`).** Use the exact data above. Each fourth-root bracket is checked by $b^4\le pJ^4<(b+1)^4$, with $J=10^{45}$. Bound $p^{-1/4}$ by $[J/(b+1),J/b]$ and choose endpoints according to the signs of the coefficients. The program checks primality by trial division and verifies a positive lower endpoint for each $E_n$. The inequalities $11r<\log(p^r)<13r$ and the integer square-root bounds give rational estimates for $A,B$. The bounds on $e$ come from its series, whose remainder after $1/4!$ is less than $1/100$. Using $hT=2000$ and $e<11/4$ gives $3\times10^{-65}<D_{22}/T^{21}<3.896\times10^{-33}$. Widen the interval for $-C$ at each end by the upper bounds for $16hB+8hA$ and the tail, then round outward. The program checks the rational inequalities. The analytic argument above identifies the enclosed quantity with the sum over zeros. [Exact test data](#jump-signed-prime-power-test-data)

```python
from fractions import Fraction as F
from math import factorial, isqrt

primes = (150001, 150011, 160001, 160009, 194483,
          194507, 234259, 234271, 279847, 279857)
signs = (1, -1, -1, 1, 1, -1, -1, 1, 1, -1)
X = 300000**12
h = F(1, 4 * (X + 1))
T = 8000 * (X + 1)
J, Q = 10**45, 10**55

def W(k, j):
    return sum(F(m, k**m - 1) for m in (8 + j, 12 + j))

def floor(x):
    return x.numerator // x.denominator

def ceil(x):
    return -floor(-x)

rows = [[W(k, j) for j in range(4)] + [-W(k, 4)]
        for k in (20, 21, 22, 23)]
for j in range(4):
    pivot = next(i for i in range(j, 4) if rows[i][j] != 0)
    rows[j], rows[pivot] = rows[pivot], rows[j]
    rows[j] = [x / rows[j][j] for x in rows[j]]
    for i in range(4):
        if i != j:
            factor = rows[i][j]
            rows[i] = [x - factor * y for x, y in zip(rows[i], rows[j])]
c = [row[-1] for row in rows] + [F(1)]
assert all(sum(c[j] * W(k, j) for j in range(5)) == 0
           for k in (20, 21, 22, 23))

e_lo = F(1359, 500)
e_hi = F(11, 4)
assert e_lo < sum(F(1, factorial(k)) for k in range(7))
assert sum(F(1, factorial(k)) for k in range(5)) + F(1, 100) < e_hi
assert e_hi**11 < min(primes) and max(primes) < e_lo**13
assert T < e_lo**161 and h * T == 2000

prime_lo = prime_hi = a_lo = a_hi = b_hi = 0
for p, sign in zip(primes, signs):
    s = isqrt(p)
    assert p > 1 and all(p % d != 0 for d in range(2, s + 1))
    b = isqrt(isqrt(p * J**4))
    assert b**4 <= p * J**4 < (b + 1)**4
    x_lo, x_hi = F(J, b + 1), F(J, b)
    for r in range(1, 13):
        lo = hi = F(0)
        for j, weight in enumerate(c):
            for m in (8 + j, 12 + j):
                v = weight * x_lo**(r * m)
                w = weight * x_hi**(r * m)
                lo += min(v, w)
                hi += max(v, w)
        assert 0 < lo <= hi
        v, w = sign * lo / r, sign * hi / r
        prime_lo += floor(Q * min(v, w))
        prime_hi += ceil(Q * max(v, w))
        a_lo += floor(Q * lo * s**r / (26 * r))
        a_hi += ceil(Q * hi * (s + 1)**r / (22 * r))
        b_hi += ceil(Q * hi * (s + 1)**(2 * r) / (22 * r))

A_lo, A_hi, B_hi = F(a_lo, Q), F(a_hi, Q), F(b_hi, Q)
derivative_lo = F(4, 3) * A_lo * factorial(22) / 2000**21
derivative_hi = 11 * A_hi * factorial(22) * 4**21 * factorial(20) / 2000**21
assert F(3, 10**65) < derivative_lo <= derivative_hi < F(3896, 10**36)
count_factor = 22 * (F(16, 5) * (F(161, 21) + F(1, 21**2)) + F(11, 105))
assert count_factor == F(1195546, 2205)
tail = count_factor * derivative_hi
assert tail < F(2113, 10**33)
correction = 16 * h * B_hi + 8 * h * A_hi
assert correction < F(2122, 10**82)
error = correction + tail
endpoints = (floor(-prime_hi - Q * error), ceil(-prime_lo + Q * error))
assert endpoints == (-9070745513978753948782663367803,
                     -9070703273478554604049064264525)
print(prime_lo, prime_hi)
print(*endpoints)
```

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

### Open arcs, sliding time windows and marked cuts {#jump-clock-open-arcs-and-windows}

- <a id="jump-clock-open-arc-random-cut"></a> [How can one test accumulated timing error on an open arc from the past pole to the future pole?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-open-arc-random-cut)
- <a id="jump-clock-moving-window-blindness"></a> [Does sliding the start of a memory window reveal every variation missed by a fixed cut?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-moving-window-blindness)
- <a id="ou-rational-clock-window-powers"></a> [How many rational window widths reveal the powers of a periodic clock when the start is unlabelled?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-ou-rational-clock-window-powers)
- <a id="ou-clock-bispectrum-reconstruction"></a> [How can three readings recover a periodic clock rate when the starting time is unlabelled?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-ou-clock-bispectrum-reconstruction)
- <a id="jump-clock-random-width-excursion"></a> [Can randomized widths expose drift anywhere along a repeated path?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-random-width-excursion)
- <a id="jump-clock-full-spectrum-peak-exposure"></a> [Does the zero catalogue change the number of random cuts needed to detect a small timing excursion?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-full-spectrum-peak-exposure)
- <a id="jump-clock-cut-ordinate-maximal-drift"></a> [Two clocks agree on arrival but once differed by $A$. What is the least chance a random inspection detects it?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-cut-ordinate-maximal-drift)

- <a id="jump-clock-minimum-phase-exposure"></a> [If the observer can change the phase gain on every trial, what is the least total cost of detecting peak timing drift?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-minimum-phase-exposure)
- <a id="jump-clock-fraction-of-full-peak-signal"></a> [How high must the catalogue reach to retain a fixed fraction of the signal from peak drift $A$?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-fraction-of-full-peak-signal)
- <a id="jump-clock-optimal-fixed-cuts"></a> [Once the initial and final poles are marked, how many more marks guarantee sensitivity to a peak drift $A$?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-optimal-fixed-cuts)
- <a id="jump-clock-unlabelled-cut-time-origin"></a> [Do identical cut histograms at every gain imply that two clocks agree at the same marked time?](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-unlabelled-cut-time-origin)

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

## Prime-power crossings in experiments with two delays {#jump-measured-two-delay-crossing}

<a id="jump-measured-inverse-leg-prime-diagonals"></a>

**Which prime powers are visible when two arc delays share one signed zero?** `MODEL` Fix the angle $\beta$ between the oriented axes and put $K=\sin^2\beta$. Each trial uses the same signed ordinate $\gamma$ on angles $s\gamma,t\gamma$ with the centered width-one Poisson law, $M(v)=\mathbb E\cos(v\gamma)$ and $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counting multiplicities. For the signed order overlap $r=\operatorname{tr}((AB)^\dagger BA)/2$, the quaternion product gives $1-r=2K\sin^2(s\gamma/2)\sin^2(t\gamma/2)$. Hence
$$
 R(s,t)=1-\mathbb E r=\frac K4\{2-2M(s)-2M(t)+M(s+t)+M(s-t)\}.
$$
This population quantity can be calibrated using only endpoint probabilities if inverse access and a parallel-axis reference are available. In each of the two preparations measure both Bell returns for $AB$ and $AB^{-1}$. Subtract the sum for angle $\beta$ from the sum for parallel axes. The term $\mathbb E[\cos(s\gamma)\cos(t\gamma)]$ cancels since the joint spectral law and delays match, and the parallel order overlap is one. [Inverse leg and the signed overlap](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-inverse-leg-calibrates-order)

`ARGUED` Put $u=s+t$, $v=s-t$ and $D_hf(z)=f(z+h)-2f(z)+f(z-h)$. At four corners form $B_h=\sum_{i,j=\pm1}ijR(s+ih/2,t+jh/2)$. Exactly
$$
 B_h=\frac K4\{D_hM(u)-D_hM(v)\}.
$$
For $s,t>0$ and $v\ne0$, the limit of $4B_h/(Kh)$ at $K>0$ is $J(u)-J(v)$, where $J(z)=\Lambda(n)/(Z\sqrt n)$ at $|z|=\log n$ for a prime power $n$ and $J(z)=0$ at other nonzero arguments. Reflection gives the same right-minus-left derivative jump at negative arguments. Thus the two diagonal families have opposite signs in the mixed reading. At the crossing $u=\log4$, $v=\log2$ the result is $(1/2-1/\sqrt2)\log2/Z<0$. At $u=\log3$, $v=\log2$ it is positive since $\log3/\sqrt3>\log2/\sqrt2$. Only atoms in the two diagonal arguments survive this limit. The smooth pole and archimedean terms give zero after division by $h$ away from zero delay. At equal positive delays, $v=0$ and $D_hM(0)/h=Z^{-1}\log h+O(1)$. The shared-spectrum normalized reading then diverges to $+\infty$. For parallel axes $R$ vanishes. [Width-one explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="jump-measured-two-delay-shifted-prime-crossing"></a>

**Can the two diagonal contributions be measured separately at their crossing?** `ARGUED` Use the calibrated square $B_h(s,t)$ and $K>0$ from the [two-delay experiment](#jump-measured-inverse-leg-prime-diagonals). Start at interior delays $s,t>0$ with $u=s+t$, $v=s-t\ne0$. Center the first square at $(s+h,t-h)$, retaining $u$ and moving $v$ to $v+2h$. The window for the competing argument now lies on the single side $[v+h,v+3h]$. For small $h$ it contains no atom and the one-sided second derivative stays bounded there. Thus $4B_h(s+h,t-h)/(Kh)\to J(u)$. Centering the other square at $(s+h,t+h)$ instead moves $u$ to $u+2h$ while retaining $v$, giving $4B_h(s+h,t+h)/(Kh)\to-J(v)$. These two settings isolate both strengths when both original lines contain a prime power. For a mixture in which a fixed fraction $\lambda$ of trials share the ordinate and the rest draw the two ordinates independently from the same law, these limits acquire a factor $\lambda$. The independent response is $K(1-M(s))(1-M(t))/2$. Its four-corner product of first differences is $O(h^2)$ since $M$ is locally Lipschitz at positive $s,t$, also at a prime-power corner. Calibration uses the same mixture in the reference.

There is a different behavior at $s=t>0$. The full width-one spectrum gives $D_hM(0)/h=Z^{-1}\log h+O(1)$ as $h\downarrow0$, from $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$. For the shared preparation the unshifted normalized square therefore diverges to $+\infty$. To read the finite jump at $u=2s$, use the center $(s+\sqrt h,t-\sqrt h)$, which is interior for small $h$. Now $v=2\sqrt h$ and the local explicit formula gives $M''(v)=O(1/v)$ on the positive side near zero. Consequently $|D_hM(2\sqrt h)|/h=O(\sqrt h)$ and the measured limit is $J(2s)$. If either physical delay is exactly zero then $R(s,0)=R(0,t)=0$. An interior four-corner protocol requires positive delays so both signs of the offsets are available. These limits are population statements. [Local logarithmic term](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-measured-two-delay-prime-noncancellation"></a>

**Can the unshifted response cancel exactly at an interior prime-power crossing?** `ARGUED` For the shared, width-one law and nonparallel axes let $u=\log n$, $|v|=\log m$ in the [mixed square](#jump-measured-inverse-leg-prime-diagonals), with $n=p^a$ and $m=q^b$ prime powers. Positive $s,t$ imply $u>|v|$, hence $n>m$. The two atom strengths are distinct. For $p=q$ this follows from the strict decrease of $\log p/\sqrt{p^a}$ in $a$. For distinct primes, equality would give $\alpha=\log p/\log q=\sqrt{p^a/q^b}$. The logarithm ratio is irrational by unique prime factorization. The square root would make it algebraic, so the Gelfond–Schneider theorem would make $q^\alpha$ transcendental, whereas $q^\alpha=p$. Thus the signed population limit $J(u)-J(v)$ is nonzero at every such crossing. [Schneider, *Transzendenz von Potenzen*](https://doi.org/10.1515/crll.1935.172.65)

There is no positive uniform gap for this exact distinction. With $n=2^{a+1}$ and $m=2^a$ the limit equals $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$, which tends to zero. With a bounded catalogue of possible prime powers, evaluating the finite list of differences by refining logarithm and square-root intervals terminates with a positive separation for each pair. In addition to that population separation, the four-corner measurement has a finite-step and a probability-estimation error.

<a id="jump-measured-two-delay-neighbor-prime-resolution"></a>

**How close can two known prime-power locations be when only a finite zero catalogue is measured?** `ARGUED` Use the four-corner reading $B_h$ with $K=\sin^2\beta>0$, a common signed zero on both legs, and width-one pair weights $2/(1+\gamma^2)$. Keep a fixed prefix ending at height $H$, having mass $Z_H$ and normalized cosine mean $M_H$. Calibrate both $Z_H$ and the center difference $M_H(u)-M_H(v)$ from the same catalogue. Let $u=s+t$, $v=s-t>h>0$ and $u-v>h$, so that all four physical delays stay positive. Define
$$
 W_h(y)=\sinh\big((h-|y|)_+\big),\qquad
 I_h(x)=\int_{-h}^h W_h(y)\left(2\cosh((x+y)/2)-\frac{e^{-(x+y)/2}}{1-e^{-2(x+y)}}\right)\,dy.
$$
The corrected reading is
$$
 T_H(u,v)=
 \frac{Z_H\{4B_h/K-2(\cosh h-1)(M_H(u)-M_H(v))\}+I_h(u)-I_h(v)}{\sinh h}.
$$
The [frozen critical-line theorem](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) places every nontrivial zeta zero on the critical line. Including all signed ordinates with multiplicity, integrating the explicit formula against $W_h$ gives $T_\infty=\sum_{m\ge2}a_m[W_h(\log m-u)-W_h(\log m-v)]/\sinh h$ with $a_m=\Lambda(m)/\sqrt m$. Thus the archimedean background is removed at finite width. A bound $U_H\ge Z-Z_H$ on the unobserved mass gives
$$
 |T_H-T_\infty|\le\frac{4(1+\cosh h)U_H}{\sinh h}.
$$
Indeed each unnormalized omitted cosine sum is bounded by $U_H$, and the weights $1,-2\cosh h,1$ occur at each of the two diagonal centers. Using unnormalized sums avoids any assumption about the average phase of missing ordinates. [Calibrated mixed square](#jump-measured-inverse-leg-prime-diagonals) · [Finite-width explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Choose the reference band $[v-h,v+h]$ free of prime powers in log coordinates. Center two measurements at $x_1=\log n_1$, $x_2=\log n_2$, distance $d>0$ apart, and require the union of their bands to contain only those two candidate locations. Their full responses are $a_1+\rho a_2,\rho a_1+a_2$, where $a_i=a_{n_i}$ and $\rho=W_h(d)/\sinh h$. The inverse has maximum row sum $1/(1-\rho)$. If each raw Bell probability has absolute error at most $\epsilon$, four probabilities per corner and four corners give an additional error at most $64Z_H\epsilon/(K\sinh h)$ per corrected reading. Hence each inferred strength has error at most
$$
 E=\frac{4(1+\cosh h)U_H+64Z_H\epsilon/K}{\sinh h\,(1-\rho)}
$$
with exactly calibrated delays, center differences and background integrals. Add any independently bounded errors in the two corrected readings before applying the inverse row sum. To distinguish zero from a strength at least $a_{\min}$ at a known site, $2E<a_{\min}$ suffices. When $0<d<h$, the denominator is $\sinh h-\sinh(h-d)$, asymptotic to $d\cosh h$ as $d\downarrow0$ at fixed $h$. This quantifies the loss of precision for overlapping bands.

<a id="jump-measured-two-delay-primes-thirty-one-thirty-two"></a>

**Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?** `CERT` Use the [two-window estimator](#jump-measured-two-delay-neighbor-prime-resolution) with perpendicular axes, reference $v=0.5$, half-width $h=0.05$, measurement centers $x_1=\log31$, $x_2=\log32$, and absolute error at most $10^{-5}$ in each raw Bell probability. The windows overlap because $\log(32/31)<h$. The neighboring prime powers outside their union are $29$ and $37$, and the reference band is empty. Here $0.36489<\rho<0.36490$, so each window includes over one third of the other atom's strength. The [frozen critical-line theorem](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) identifies the full signed-ordinate spectrum in the explicit-formula and tail comparison. The two full-spectrum strengths are respectively $\log31/\sqrt{31}>0.61676$ and $\log2/\sqrt{32}>0.12253$.

| Retained positive ordinates, with their conjugates | Upper bound on omitted mass | Bound $E$ per inferred strength |
|---:|---:|---:|
| $10142$ | $0.000270596$ | $0.06911$ |
| $100000$ | $0.000048200$ | $0.01308$ |

Use the tabulated heights with radius $3\cdot10^{-9}$, sum their pair weights with outward rounding, and take $U_H=0.04614-\inf Z_H$. The last positive heights are approximately $9998.85$ and $74920.83$. To check the direct finite-catalogue prediction, put $C_H(x)=2\sum_{\gamma>0}^{H}w_\gamma(\cos(h\gamma)-\cosh h)\cos(x\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. At each center evaluate $(C_H(x)-C_H(v)+I_h(x)-I_h(v))/\sinh h$ and invert the two-by-two matrix. Bound each background integral by dividing $[-h,h]$ into 512 equal closed cells, enclosing its integrand on each and summing the cell widths times these enclosures. For the $100000$-pair prefix the resulting zero-noise strengths lie in $(0.61462,0.61868)$ and $(0.12051,0.12459)$. For measured $B_i$ use the matrix $A$ with diagonal entries one and off-diagonal entries $\rho$. Calibrate its inverted additive offset by taking the midpoint of each component of $A^{-1}(I_h(x_i)-I_h(v)-2(\cosh h-1)(F_i-F_v))_i/\sinh h$, where $F_i=\sum_{0<\gamma\le H}w_\gamma\cos(x_i\gamma)$ and $F_v$ uses $v$. The same 512-cell interval calculation gives radius below $0.002034$ per component. For the measured part use the midpoint of $Z_H$ in $4Z_H A^{-1}(B_i)_i/\sinh h$. Its resulting calibration error is below $4.4\cdot10^{-9}$, since $|B_i|\le4+16\epsilon$. Together with $E$, total uncertainty is below $0.0152$. Within this calibrated two-site response model, a threshold of $0.061$ separates an empty site from either stated strength. [Odlyzko's zero table and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Complete Poisson mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="jump-measured-two-delay-common-reference-height"></a>

**Can a shared reference lower the required cutoff?** `ARGUED` Both [overlapping windows](#jump-measured-two-delay-neighbor-prime-resolution) subtract the same reference $v$. Write the omitted spectral contributions at the two centers and at $v$ as $e_1,e_2,e_v$, each of magnitude at most $C=2(1+\cosh h)U_H/\sinh h$. The first reconstructed strength has tail error $(e_1-\rho e_2-(1-\rho)e_v)/(1-\rho^2)$, and the other interchanges the two centers. The sum of the three absolute numerator coefficients is two. Keeping the original allowance for the separately measured raw probabilities gives the sharper per-strength bound
$$
 E_{\rm ref}=\frac{4(1+\cosh h)U_H}{\sinh h(1-\rho^2)}
             +\frac{64Z_H\epsilon}{K\sinh h(1-\rho)}.
$$
The tail term gains a factor $1/(1+\rho)$ compared with treating both reference subtractions as separately variable.

`CERT` With the [settings for $31$ and $32$](#jump-measured-two-delay-primes-thirty-one-thirty-two), take $U_H=0.04614-Z_H$. The displayed bound decreases strictly with $Z_H$. Substitution gives an affine function with negative slope. Using radius $3\cdot10^{-9}$ for each listed height, the bounds for the first $7877$ and $7878$ pairs lie respectively in $(0.06126878,0.06126880)$ and $(0.06126307,0.06126309)$. Half the smaller strength is $\log2/(2\sqrt{32})\in(0.06126613,0.06126614)$. Thus $7878$ pairs, ending at height approximately $8041.48509$, are the first prefix to satisfy this particular sufficient inequality with exact background and center calibration. The margin there is about $0.000003$. At $10142$ pairs the bound is below $0.050880$, allowing a further $0.01038$ of per-strength calibration error while staying below half the smaller strength. The underlying zero locations and the two mixed-square windows are identical in these comparisons.

## At which weights is recovery from the prime-power reading stable? {#jump-calibrated-mangoldt-probe-stability}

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
