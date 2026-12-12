# Logarithmic Cost for Forward Circle Paths on Every Fixed Horizon

How far must a forward circle path travel on average to approximate the complete RH correlation over a prescribed interval?
For every fixed horizon $H>0$, however long, the infimum of expected length grows on the order of $\log(1/\delta)$ as the tolerance $\delta$ tends to zero.
[Constant-speed paths](appendix-a-native-rh-global-observables.md#least-expected-length-in-the-constant-speed-circle-class) require a squared logarithm.

## The result on the original closed interval {#sec-rh-all-horizon-cost}

`ARGUED` We use the [original problem](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-setting).
By the [critical-line conclusion](lean:D5/S3/Zeros/GRH.riemannHypothesis) of Levent Alpöge's classical RH theorem [@thm-ou-ch03-imported-rh],
each nontrivial zero has the form $\rho=1/2+i\gamma$ with real $\gamma$.
We use this conclusion only for zeros of $\zeta$ in the open strip $0<\operatorname{Re}\rho<1$.
We sum over both signs, repeating each zero according to its analytic multiplicity. Write

$$
\begin{aligned}
\mu_*&=\sum_\rho\frac{\delta_\gamma}{\gamma^2+1/4},
& M&=\mu_*(\mathbb R),\\
K(t)&=\int e^{it\gamma}\,d\mu_*(\gamma),
& F(t)&=K(t)/M .
\end{aligned}
$$

Here $\delta_\gamma$ denotes a point mass. The probability $\mu$ in the [original spectrum](appendix-a-native-rh-global-observables.md#comparing-the-additive-tests-for-the-original-and-squared-spectra)
and in the [Gaussian comparison](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-setting) is $\mu_*/M$.
We prove $0<M<\infty$ and evaluate it below. All logarithms are natural.

**Result.** For each fixed $H>0$ there are $\delta_H>0$ and finite $B_H$ such that
for every $0<\delta<\delta_H$ we obtain a positive Borel probability law $\Pi$ of total mass one.
Its samples $Q(t)=q(\Theta(t))$ are continuous paths on the original six-sector circle for all real station times $t$.
The whole law is invariant under every real shift. The lifts $\Theta$ are locally absolutely continuous and nondecreasing,
with finite travel on compact intervals for each sample. With $\rho_0=1/\sqrt2-1/2$, we have

$$
\begin{aligned}
C_\Pi(t)&=\mathbb E_\Pi\langle Q(0),Q(t)\rangle,\\
\sup_{0\le t\le H}|C_\Pi(t)-F(t)|&\le 3\delta/8<\delta,\\
L_H(\Pi)&=\rho_0\mathbb E_\Pi[\Theta(H)-\Theta(0)]
\le B_H\log(1/\delta).
\end{aligned}
$$

Together with the [full-class lower bound](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-lower),
this gives $V_H(\delta)=\Theta_H(\log(1/\delta))$ for both the closed and strict infima.
The laws and constants may depend on the horizon.

Picture a pointer that chooses independently between two antipodes every $r$ units of time.
It advances half a turn whenever the choice changes. The mean advance is $\pi/2$ radians per cell,
so mixing widths with weight $dr$ accumulates travel in proportion to $dr/r$.
For an instant switch and a randomly shifted grid the correlation is the triangle $T_r(t)=(1-|t|/r)_+$.
We will allow positive time for each turn.

The key is to assign just the logarithmic cusp to narrow triangles.
Arithmetic gives the curvature, which shows that the distinct ordinates are dense enough at high frequencies
to determine the Fourier transform of a compactly supported $H^{-1}$ distribution.
This uniqueness lets us remove a mixture of narrow triangles while preserving positive definiteness on the prescribed window.
The residual deficit grows at most linearly near zero, so a second family of paths, rotations, can approximate it at logarithmic cost.

## From zero occurrences to the arithmetic formula {#sec-rh-ah-arithmetic}

### The completed function and spectral mass

Start in $\operatorname{Re}z>1$ with

$$
\xi(z)=\tfrac12 z(z-1)\pi^{-z/2}\Gamma(z/2)\zeta(z),
\qquad P(x)=\sum_{n\ge1}e^{-\pi n^2 x}\quad(x>0).
$$

Termwise Mellin integration gives $\int_0^\infty P(x)x^{z/2}\,dx/x=\pi^{-z/2}\Gamma(z/2)\zeta(z)$.
The finite integral with the real part in the exponent justifies absolute integration.
Apply Poisson summation to the Schwartz Gaussian, whose transform at $k$ with kernel $e^{-2\pi iky}$ is $x^{-1/2}e^{-\pi k^2/x}$.
Thus $1+2P(x)=x^{-1/2}(1+2P(1/x))$. Split at one and substitute $1/x$ on the lower interval.
Along with the reflected integral this gives $1/(z-1)-1/z$, so

$$
\xi(z)=\tfrac12+\frac{z(z-1)}2
\int_1^\infty P(x)(x^{z/2}+x^{(1-z)/2})\,\frac{dx}x .
$$

For $x\ge1$, $P(x)\le e^{-\pi x}/(1-e^{-\pi})$ dominates locally in the parameter even with any fixed powers of $\log x$ from derivatives.
This gives an entire continuation, reflection $\xi(z)=\xi(1-z)$, conjugation symmetry and $\xi(0)=\xi(1)=1/2$.
On $|z|\le R$ the modulus is bounded by a constant times
$1+(R+1)^2\int_1^\infty e^{-\pi x}x^{(R+1)/2}dx$.
Stirling's formula for Gamma on the positive axis bounds the log maximum by $O((R+2)\log(R+2))$,
so the centered translate also has order at most one.

For $\sigma=\operatorname{Re}z>1$ the Euler logarithm $\sum_{p,k\ge1}p^{-kz}/k$ (over primes $p$) converges absolutely and excludes zeros. Also

$$
\zeta(z)-\frac1{z-1}
=\sum_{n\ge1}\left(n^{-z}-\int_n^{n+1}x^{-z}dx\right).
$$

The derivative bound makes each difference $O(n^{-\sigma-1})$ locally uniformly.
The sum continues to $\sigma>0$ and at one equals Euler's constant $\gamma_E$ by the harmonic limit.
For real $v\ne0$, apply $3+4\cos y+\cos(2y)=2(1+\cos y)^2\ge0$ at $y=kv\log p$ termwise in the Euler logarithm. This gives

$$
|\zeta(\sigma)|^3|\zeta(\sigma+iv)|^4|\zeta(\sigma+2iv)|\ge1\qquad(\sigma>1).
$$

A zero at $1+iv$ would make the product $O(\sigma-1)$ as $\sigma\downarrow1$, since the last factor stays bounded.
By reflection and $\xi(0)=\xi(1)=1/2$, the completed function $\xi$ has no zeros outside the open strip.
Inside it the prefactors are regular and nonzero (Gamma has no zeros), so $\xi$ and $\zeta$ have the same zeros with the same analytic orders.
The alternating series for $(1-2^{1-z})\zeta(z)$ continues from $\sigma>1$ to $\sigma>0$
by locally uniform summability of paired differences and decay of the last unpaired term.
At $1/2$ every pair is positive and the multiplier is nonzero, so $\xi(1/2)\ne0$.
Classical RH therefore identifies all zeros of $\xi(1/2+b)$ as $b=\pm i\gamma$, $\gamma>0$, with equal orders in each pair.

Apply Jensen's formula to $b\mapsto\xi(1/2+b)$ at zero with outer radius $2R<r<3R$ avoiding zeros.
Each zero through radius $R$ contributes at least $\log2$ per occurrence.
The boundary mean of the log modulus minus its central value is $O(R\log R)$ for $R\ge2$.
Thus there are $O(R\log R)$ occurrences through radius $R$.
The reciprocal squares on $2^j<\gamma\le2^{j+1}$ sum to $O((j+1)2^{-j})$.
Together with finiteness on bounded sets this gives $\sum_{\gamma>0}\gamma^{-2}<\infty$.
Hadamard factorization for this entire function of order at most one, nonzero at the origin,
gives factors $(1-b/\lambda)e^{b/\lambda}$ and a prefactor $e^{A+Bb}$.
On bounded disks the factors differ from one by $O_R(|\lambda|^{-2})$, allowing normally convergent pairing.
Evenness forces the derivative at zero to vanish, so $B=0$. Thus

$$
\xi(1/2+b)=\xi(1/2)\prod_{\gamma>0}(1+b^2/\gamma^2).
$$

Stirling's formula and $\zeta(x)\ge1$ for $x>1$ make $\xi(x)$ unbounded on the positive axis, so the product is nonempty.
Hence $0<M<\infty$. The series for $K$ converges absolutely and uniformly, giving a continuous real even kernel.
Integrating squared moduli of finite exponential sums against $\mu_*$ gives Gram positivity.
Off the zeros the same tail bound gives local normal convergence of the logarithmic derivative series. With $b=z-1/2$,

$$
X(z)=\frac{\xi'(z)}{\xi(z)}=\sum_{\gamma>0}\frac{2b}{\gamma^2+b^2},
\qquad X(1)=M/2 .
$$

Write $\psi=\Gamma'/\Gamma$. Differentiate with $(z-1)\zeta(z)$ grouped at one to get
$X(1)=1+\gamma_E-(\log\pi)/2+\psi(1/2)/2$.
Euler's gamma product gives $\psi(1)=-\gamma_E$ and logarithmic differentiation of Legendre's duplication formula gives $\psi(1/2)=-\gamma_E-2\log2$. Thus

$$
M=2+\gamma_E-\log(4\pi).
$$

### Comparing transforms on a single line

Use only $z=2+2\pi i\tau$, $\tau\in\mathbb R$, and write $\mathcal L f=\int_0^\infty e^{-zt}f(t)\,dt$.
Set $Y(t)=e^{t/2}K(t)=\sum_\rho e^{\rho t}/[\rho(1-\rho)]$, since $\rho(1-\rho)=1/4+\gamma^2$.
The damped absolute sum is $Me^{-3t/2}$. Integrate termwise, pair $1/(b-i\gamma)$ with $1/(b+i\gamma)$,
and use $b^2-1/4=z(z-1)$ to get

$$
\mathcal L Y
=\sum_{\gamma>0}\frac{2b}{(\gamma^2+1/4)(b^2+\gamma^2)}
=\frac{bM-X(z)}{z(z-1)}.
$$

There are no poles on this line. On the arithmetic side use the von Mangoldt function $\Lambda(p^k)=\log p$ for $k\ge1$, zero on all other positive integers.
Put $L=\log(2\pi)$ and define

$$
\begin{aligned}
U_{\rm ar}(x)&=\sum_{n\ge2}\Lambda(n)(x/n-1)_+
-x\log x+(1+\gamma_E)x\quad(x>0),\\
d_j&=\frac1{2j(2j+1)},\qquad
Z(t)=\sum_{j\ge1}d_j e^{-2jt}\quad(t\ge0).
\end{aligned}
$$

The arithmetic function $U_{\rm ar}$ differs from the deficit $M-K$.
Its ramp sum is $x\sum_{n\le x}\Lambda(n)/n-\sum_{n\le x}\Lambda(n)$, including the endpoint.
Each term enters at zero and only finitely many occur locally, giving continuity.
Summing differences of consecutive even and odd reciprocals gives $\sum d_j=1-\log2$.
Thus $Z$ converges absolutely and uniformly, and $W=\mathcal L Z=\sum d_j/(z+2j)$
since the absolute integrals sum to $\sum d_j/(2+2j)<\infty$.

Integrating the $n$th ramp from $\log n$ gives $\Lambda(n)n^{-z}[(z-1)^{-1}-z^{-1}]$.
The absolute integral is $\Lambda(n)/(2n^2)$, summable by $\Lambda(n)\le\log n$.
Differentiating the Euler logarithm for $\sigma>1$ gives $\sum\Lambda(n)n^{-z}=-\zeta'(z)/\zeta(z)$
by locally uniform absolute convergence of the derivative series.
Integrate the $te^t$ term by parts using $te^{-t}\to0$. Thus

$$
\mathcal L[U_{\rm ar}(e^t)]
=-\frac{(\zeta'/\zeta)(z)}{z(z-1)}
-\frac1{(z-1)^2}+\frac{1+\gamma_E}{z-1}.
$$

First let $\tau\ne0$. Then $w=z/2$ has imaginary part $\pi\tau\ne0$, meeting the noninteger hypothesis of the [digamma series](lean:D5/S3/Weil/ZetaGamma/GammaSeries.hasSum_digamma_series).
The series also follows by logarithmic differentiation of $1/\Gamma(w)=we^{\gamma_Ew}\prod_{j\ge1}(1+w/j)e^{-w/j}$. Thus

$$
\begin{aligned}
\psi(w)+\gamma_E+1/w&=\sum_{j\ge1}(1/j-1/(w+j)),\\
\frac{\psi(z/2)/2+\gamma_E/2+1/z}{z}
&=\sum_{j\ge1}\frac1{2j(z+2j)}.
\end{aligned}
$$

On each compact set avoiding the poles, the $j$th summand in the first identity,
$1/j-1/(w+j)=w/[j(j+w)]$, is uniformly $O(j^{-2})$, so the series converges normally.
Add $(z-1)W$ to both sides of the second identity. The absolutely convergent sums combine termwise into $d_j(2j+1+z-1)/(z+2j)=d_j$, with sum $1-\log2$.
Set $G(t)=U_{\rm ar}(e^t)-Y(t)-L+Z(t)$. Substitute

$$
X(z)=\frac1z+\frac1{z-1}-\tfrac12\log\pi+\tfrac12\psi(z/2)+\frac{\zeta'}{\zeta}(z).
$$

Collect the constant and linear terms using $-1+M/2+L-(\log\pi)/2=\gamma_E/2$ and $1+\gamma_E-M-L=\log2-1$. We obtain

$$
\begin{aligned}
z(z-1)\mathcal L G
&=-\frac{\zeta'}{\zeta}(z)-\frac z{z-1}+z(1+\gamma_E)-bM\\
&\quad+X(z)-(z-1)L+z(z-1)W\\
&=\tfrac12\psi(z/2)+\gamma_E/2+1/z\\
&\quad+z(z-1)W-z(1-\log2)=0.
\end{aligned}
$$

From now on use $\widehat f(x)=\int_{\mathbb R} e^{-ixt}f(t)\,dt$ with inversion factor $1/(2\pi)$.
Extend $e^{-2t}G(t)$ from $t>0$ by zero elsewhere. The absolute integral bounds put it in $L^1$.
Its transform vanishes at $x=2\pi\tau\ne0$, hence also at zero by continuity.
Fourier uniqueness gives vanishing almost everywhere, and continuity gives equality at every positive point, including all entries.
Right continuity includes $t=0$, where directly $U_{\rm ar}(1)-L+Z(0)=M$. By evenness,

$$
K(t)=e^{-|t|/2}\bigl[U_{\rm ar}(e^{|t|})-L+Z(|t|)\bigr]\quad(t\in\mathbb R).
$$

## Curvature on finite windows and the cusp {#sec-rh-ah-curvature}

On the positive half-line the formula reads

$$
\begin{aligned}
K(t)&=e^{t/2}(1+\gamma_E-t)-Le^{-t/2}\\
&\quad+\sum_{j\ge1}d_j e^{-(2j+1/2)t}+\sum_{n\ge2}W_n(t),\\
W_n(t)&=\Lambda(n)(e^{t/2}/n-e^{-t/2})\mathbf1_{\{t\ge\log n\}}.
\end{aligned}
$$

Only finitely many ramps enter a bounded window.
The trivial-zero series and every fixed derivative converge normally on $\operatorname{Re}t>0$ by exponential decay against polynomial factors on compact sets.
Thus $K$ is real analytic between prime-power entries.
Since $(2j+1)d_j=1/(2j)$, the logarithmic series gives $Z'=Z+\frac12\log(1-e^{-2t})$.
An active ramp satisfies $W_n'-W_n/2=\Lambda(n)e^{-t/2}$ and vanishes at entry. Hence

$$
\begin{aligned}
D_1(t)&=K(t)/2-e^{t/2}+e^{-t/2}[L+\tfrac12\log(1-e^{-2t})],\\
K'_+(t)&=D_1(t)+e^{-t/2}\sum_{n\le e^t}\Lambda(n),\\
K'_-(t)&=D_1(t)+e^{-t/2}\sum_{n< e^t}\Lambda(n).
\end{aligned}
$$

The slope jumps by $\Lambda(n)/\sqrt n$. Continuity rules out a derivative of a point mass.
Away from entry $W_n''=W_n/4$. Applying $\partial_t^2-1/4$ to the first two terms gives $-e^{t/2}$,
while $((2j+1/2)^2-1/4)d_j=1$ leaves a geometric series. Thus in distributions on $(0,\infty)$,

$$
\begin{aligned}
K''&=g(t)\,dt+\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\delta_{\log n},\\
g(t)&=K(t)/4-e^{t/2}+\frac{e^{-t/2}}{e^{2t}-1}.
\end{aligned}
$$

Zero Mangoldt weights give no singularity. Reflection interchanges and negates the one-sided derivatives,
preserving the jump sign and giving density $g(|t|)$ on the negative half-line.
Divide by $M$ for $F$. At a window endpoint coinciding with an entry, the slope within the window uses the interior trace.
Restriction of the ambient curvature measure includes the atom at a closed endpoint and excludes it at an open one.

### Remainders near time zero

Put $c=1/2$, $d=(\gamma_E+L)/2$ and $c_0=d-c$.
For $0<t<\log2$, $K'=D_1$. Since $(1-e^{-2t})/t\to2$, $t\log t\to0$ and $M/2-1+L+\frac12\log2=d$,
we get $K'=c\log t+d+o(1)$. This derivative is integrable near zero.
Integrate and send the positive lower endpoint to zero, recovering the function by continuity.
Joining finitely many pieces on each compact interval gives local absolute continuity on the line.

Since $e^{-t/2}/(e^{2t}-1)=1/(2t)-3/4+O(t)$, we have $r_2(t)=g(t)-c/t\to(M-7)/4$.
Thus $\int_{(0,H]}t\,|K''|(dt)<\infty$ for each finite $H>0$, whereas unweighted variation is infinite.
On $0<t\le1/2<\log2$, $r_1=K'-c\log t-d$ tends to zero and $r_1'=r_2$.
Two integrations give

$$
\begin{aligned}
K(t)&=M+ct\log t+c_0t+E(t),\\
E(t)&=\int_0^t(t-y)r_2(y)\,dy,\qquad
\lim_{t\downarrow0}E(t)/t^2=(M-7)/8 .
\end{aligned}
$$

The limit follows by $y=tv$ and bounded domination. The right and left difference quotients at zero tend to $-\infty$ and $+\infty$, respectively.
For explicit bounds, $e^{-x}\ge1-x$ and $e^x\ge1+x$ give $-1\le1/(e^x-1)-1/x\le0$ for $x>0$.
Set $x=2t$, multiply by $e^{-t/2}$ and add $(e^{-t/2}-1)/(2t)\in[-1/4,0]$.
The exponential quotient in $g$ minus $1/(2t)$ thus lies in $[-5/4,0]$.

Since $\log2=\int_1^2dx/x>1/2$, no ramps enter through time $1/2$.
Integral comparison gives $0\le\gamma_E\le1$, and $2<\pi<4$ gives $0\le L\le3$.
With $0\le Z\le1$ and $1\le e^{t/2}\le2$ this yields $-3\le K\le5$, hence

$$
-4\le r_2\le1/4,\qquad |r_1|\le4t,\qquad |E(t)|\le2t^2 .
$$

### Finite curvature after removing the cusp

Let $L_s=c\int_0^s T_r\,dr$ for $s>0$. Each $T_r$ is the autocorrelation of $\mathbf1_{[0,r]}/\sqrt r$,
so $L_s$ is positive definite, continuous by domination and even, with support $[-s,s]$ and $L_s(0)=cs$.
For $0<t<s$ integration from $t$ to $s$ gives

$$
\begin{aligned}
L_s(t)&=c(s-t-t\log(s/t)),\\
L_s'(t)&=c\log(t/s),\qquad L_s''(t)=c/t\quad(0<t<s).
\end{aligned}
$$

Both value and slope join zero at $\pm s$. Fix $0<a<\min(1/2,\log2)$.
For any finite $H>0$ choose a real even $\chi\in C_c^\infty$ equal to one on $[-H-2,H+2]$,
by convolving a slightly larger interval indicator with an even smooth bump of sufficiently small support and integral one.
Then $R=\chi K-L_a$ is continuous, compactly supported and absolutely continuous.
Its right slope tends to $d+c\log a$ at zero and its left slope to the opposite.
Its second distributional derivative is the finite signed measure

$$
\begin{aligned}
R''&=\left[\chi g(|t|)+2\chi'K'+\chi''K
-\frac{c\mathbf1_{\{0<|t|<a\}}}{|t|}\right]dt\\
&\quad+\sum_{n\ge2,\ \sigma=\pm1}
\chi(\sigma\log n)\frac{\Lambda(n)}{\sqrt n}\delta_{\sigma\log n}
+2(d+c\log a)\delta_0 .
\end{aligned}
$$

The bracket, defined off zero, equals bounded $r_2(|t|)$ near zero and is integrable elsewhere.
Only finitely many atoms contribute. Integrate by parts on each piece outside a shrinking neighborhood of zero.
The difference of slope traces gives the last term in the limit.
There is no value jump to produce a $\delta'$, and no slope jump at $\pm a$.
The interval where $\chi=1$ can be as large as needed.

## Why distinct ordinates suffice for uniqueness {#sec-rh-ah-unique}

### Fourier transforms of narrow triangles

Autocorrelation and the Fubini bound $\int_0^s\|T_r\|_1dr=s^2/2$ give, for $x\ne0$,

$$
\begin{aligned}
\widehat T_r(x)&=\frac{2(1-\cos(rx))}{rx^2},\\
\widehat L_s(x)&=\frac{2c}{x^2}J(s|x|),\qquad
J(y)=\int_0^y\frac{1-\cos v}{v}\,dv .
\end{aligned}
$$

At zero the values are $r,cs^2/2$, respectively.
On the nonnegative axis $J$ is nonnegative and nondecreasing, with $J(y)\le y^2/4$ by $1-\cos v\le v^2/2$.
Integration by parts of $\cos v/v$ from one gives a bounded boundary term and an absolutely integrable remainder $\sin v/v^2$.
Hence $J(y)=\log y+O(1)$ for $y\ge1$, so $\widehat L_s$ is integrable.
For a continuous compactly supported $D$ whose second distributional derivative is a finite measure,

$$
|\widehat D(x)|\le\|D\|_1,\qquad
x^2|\widehat D(x)|=|\widehat{D''}(x)|\le\|D''\|_{\rm TV}.
$$

The second relation uses the Fourier derivative rule for distributions with continuous representatives on both sides of the transformed identity.
In particular $|\widehat R(x)|\le C_R/(1+x^2)$.

### Detecting atoms in high open intervals of fixed width

Fix $\ell>0$. Choose a nonzero real $f_0\in C_c^\infty$ and set $f(t)=f_0(t/B)$.
Since $\|f'\|_2^2/\|f\|_2^2=B^{-2}\|f_0'\|_2^2/\|f_0\|_2^2$, a large $B$ makes this ratio less than $\ell^2$.
Put $\check f(t)=f(-t)$, $h=f*\check f$ and $p=\ell^2h+h''$.
Then $p$ is real, even, smooth and compactly supported. Integration by parts and convolution give

$$
p(0)=\ell^2\|f\|_2^2-\|f'\|_2^2>0,\qquad
\widehat p(x)=(\ell^2-x^2)|\widehat f(x)|^2 .
$$

This time choose the interval where $\chi=1$ to cover the support of $p$, possibly well beyond the prescribed window.
Then $pK-p(0)L_a=pR+(p-p(0))L_a$ still has a finite second derivative measure.
The first term gives $pR''+2p'R'+p''R$, with integrable $R'$.
In the second, $p-p(0)=O(t^2)$ multiplies $L_a''=c/|t|$ near zero,
and $p'=O(|t|)$ multiplies $L_a'=O(1+|\log|t||)$.
Together with bounded $p''L_a$ these give integrable curvature off zero.
Both the product and its derivative tend to zero on both sides, with no jumps at $\pm a$ either.
As $x\to+\infty$ we obtain

$$
\int\widehat p(x-\gamma)d\mu_*(\gamma)
=\widehat{pK}(x)=\frac{2cp(0)\log x+O_{p,a}(1)}{x^2}>0
$$

for every sufficiently large $x$. The first equality uses $\|p\|_1 M<\infty$ to exchange integrals, with no extra factor.
Since $\widehat p$ is nonpositive outside $[-\ell,\ell]$ and zero at the endpoints,
the positive measure $\mu_*$ must have an atom in $(x-\ell,x+\ell)$.
Space the centers $2\ell$ apart above this threshold. The resulting open intervals contained in $(0,T]$ are disjoint,
so the number of distinct positive ordinates satisfies

$$
\liminf_{T\to\infty}\frac{N_{\rm dist}^+(T)}T\ge\frac1{2\ell}.
$$

Only now let $\ell\downarrow0$. The ratio tends to infinity.
Multiplicity can add weight to an atom but cannot populate an empty interval.

### Uniqueness for compactly supported distributions

Use the complex Sobolev space $H^{-1}(\mathbb R)$, the dual of $H^1$, with bilinear distribution pairing and norm

$$
\|u\|_{-1}^2=\int_{\mathbb R}\frac{|\widehat u(x)|^2}{1+x^2}\,dx .
$$

By Plancherel the squared $H^1$ norm has Fourier weight $1+x^2$ up to a constant, giving the reciprocal weight by duality.
For compactly supported $u$ take a smooth cutoff $\zeta_0$ equal to one near its support and supported in $[-B,B]$.
After multiplication by this cutoff the exponential series and its time derivative converge uniformly on compact parameter sets, hence the series converges in $H^1$. Thus

$$
G_u(z)=\langle u,\zeta_0(t)e^{-izt}\rangle,\qquad
|G_u(z)|\le C_u(1+|z|)e^{B|\operatorname{Im}z|}
$$

defines an entire function, with the bound coming from the test's $H^1$ norm.
Integration against a Schwartz function on the real axis passes through the pairing by the same polynomial norm bound,
so $G_u$ represents $\widehat u$ there. If $u\ne0$, Fourier injectivity gives a point $z_0$ with $G_u(z_0)\ne0$.
Take $R=T+|z_0|+1$ and apply Jensen's formula at $z_0$ with outer radius in $(2R,3R)$ avoiding zeros.
The boundary mean of the log modulus minus its central value is $O_u(R)$, whereas each zero in $(0,T]$ contributes at least $\log2$.
This allows only $O_u(T+1)$ zeros there, too few to cover the distinct ordinates. Thus

$$
\widehat u|_{\operatorname{supp}\mu_*}=0\quad\Longrightarrow\quad u=0 .
$$

## Extracting triangles on the prescribed window {#sec-rh-ah-extract}

Return to the prescribed $H$ and its $\chi,R$. We need Gram positivity for every finite set of points in $I=[0,H]$.
To get one width cutoff valid for arbitrarily many points, consider quadratic forms on the entire subspace $X_I$ of $H^{-1}$ supported in $I$.
This subspace is closed since norm convergence implies distributional convergence, preserving vanishing on tests outside $I$.

### A uniform lower bound at high frequencies

For $0<s<a$ put

$$
P_s=\widehat L_a-\widehat L_s\ge0,\qquad
m_s=\widehat R+P_s=\widehat{\chi K-L_s}.
$$

For $x>0$, $x^2P_s(x)=2c[J(ax)-J(sx)]$.
Choose $C$ with $J(y)\ge\log(1+y)-C$ for $y\ge0$ and $|J(y)-\log y|\le C$ for $y\ge1$.
If $sx\le1$, then $J(sx)\le1/4$ and $J(ax)\ge\log(1+x)+\log a-C$.
If $sx>1$, the difference is at least $\log(a/s)-2C\ge\log(1+1/s)+\log a-\log2-2C$.
By positivity, evenness and $P_s(0)=c(a^2-s^2)/2$, there is a $B_a>0$ independent of $s$ with

$$
(1+x^2)P_s(x)\ge 2c\log(1+\min(|x|,1/s))-B_a .
$$

Conversely the $L^1$ bound gives $P_s\le c(a^2-s^2)/2$, and integrating $2/v$ gives $x^2P_s\le4c\log(a/s)$.
Thus for fixed $s$, $|m_s|\le C_{H,s}/(1+x^2)$. It follows that

$$
B_s(u)=\frac1{2\pi}\int_{\mathbb R}m_s(x)|\widehat u(x)|^2dx
$$

is a real quadratic form, continuous by weighted Cauchy-Schwarz and nondecreasing as $s$ decreases.

### Extracting a strongly convergent subsequence

Suppose that for each $0<s<a$ with $cs<M$ the form takes a negative value.
Choose $s_n\downarrow0$ subject to these restrictions and $u_n\in X_I$ with $\|u_n\|_{-1}=1$ and $B_{s_n}(u_n)<0$.
The uniform lower bound and the estimate for $\widehat R$ give

$$
\int\log(1+\min(|x|,1/s_n))
\frac{|\widehat u_n(x)|^2}{1+x^2}\,dx
\le A,\qquad A=\frac{B_a+C_R}{2c}.
$$

Fix $R_0>1$. Once $1/s_n\ge R_0$, the squared norm on $|x|>R_0$ is at most $A/\log(1+R_0)$.
On any bounded frequency interval use a common cutoff $\zeta_0$ equal to one near $I$.
Both $\zeta_0(t)e^{-ixt}$ and its $x$ derivative $-it\zeta_0(t)e^{-ixt}$ are uniformly bounded in $H^1$ there.
Thus the transforms are uniformly bounded and equicontinuous.
Arzelà-Ascoli and diagonal selection give a subsequence converging uniformly on compact frequency intervals.
Choose $R_0$ large first, then both indices sufficiently large. The tail estimate makes the subsequence Cauchy in the full weighted norm.
By completeness the strong limit $u\in X_I$ has $\|u\|_{-1}=1$.

Fix $0<s_0<a$. Eventually $B_{s_0}(u_n)\le B_{s_n}(u_n)<0$, so continuity of the fixed form gives $B_{s_0}(u)\le0$.
Only now send $s_0$ down to zero along a sequence. Since $\widehat L_{s_0}\to0$, the nonnegative functions

$$
\left(m_{s_0}+\frac{C_R}{1+x^2}\right)|\widehat u|^2
\uparrow
\left(\widehat{\chi K}+\frac{C_R}{1+x^2}\right)|\widehat u|^2
$$

have integrals bounded by $C_R\|u\|_{-1}^2$. Monotone convergence and subtraction of the integrable shift give an absolutely convergent
$B_0(u)=(2\pi)^{-1}\int\widehat{\chi K}|\widehat u|^2\le0$.
Since $\widehat R|\widehat u|^2$ is absolutely integrable, so is $\widehat L_a|\widehat u|^2$.
This conclusion about the limiting form is specific to $u$.

### Returning to the atoms by mollification

Take a nonnegative smooth $\eta$ supported in $[-1,1]$ with integral one. For $0<e<1$ put $\eta_e(t)=\eta(t/e)/e$
and $v=u*\eta_e$. The smooth function $v$ is supported in $[-e,H+e]$, possibly extending beyond $I$.
Evaluate $B_0(v)$ directly by its integral. Since $\widehat{\chi K}=\widehat R+\widehat L_a$ is integrable,
Fourier inversion and Fubini give

$$
\begin{aligned}
B_0(v)
&=\iint\overline{v(t)}v(y)\chi(t-y)K(t-y)\,dt\,dy\\
&=\int|\widehat u(\gamma)|^2|\widehat\eta(e\gamma)|^2\,d\mu_*(\gamma)\ge0 .
\end{aligned}
$$

All differences in the first line lie where $\chi=1$. We can drop $\chi$ and insert $K$, interchanging integrals since $M\|v\|_1^2<\infty$.
On the Lebesgue side $|\widehat\eta|\le1$ and $\widehat\eta(0)=1$, so absolute integrability from the previous step
gives $B_0(v)\to B_0(u)$ by dominated convergence. Hence $B_0(u)=0$. On the atomic side Fatou's lemma gives
$\int|\widehat u|^2d\mu_*=0$. Thus $\widehat u$ vanishes at every atom and by continuity on the entire support.
Uniqueness forces $u=0$, contradicting the unit norm.

We can therefore fix $0<s<a$ with $cs<M$ for which $B_s$ is nonnegative on $X_I$. Decreasing $s$ preserves positivity.
Point masses in $I$ belong to $X_I$ since $\int(1+x^2)^{-1}dx=\pi$.
Apply inversion to the form on $\sum_j z_j\delta_{t_j}$, using $\chi=1$ on the difference set, to obtain

$$
\sum_{j,k}\overline{z_j}z_k(K-L_s)(t_j-t_k)\ge0 .
$$

Translation gives the assertion in any interval of length $H$, including repeated points and both endpoints.
This local conclusion entails no global domination of a continuous triangle spectrum by the atomic measure $\mu_*$.

## Extending the residual and controlling speed {#sec-rh-ah-extension}

Put $m=M-cs>0$. On $[-H,H]$ the function $C=(K-L_s)/m$ is continuous, real and even, with $C(0)=1$.
Local positive definiteness gives $|C|\le1$ by considering two points.
To realize the residual by rotations, we need a symmetric probability measure $\nu$ on the line
whose characteristic function agrees with $C$ on the whole closed interval.

### From possibly singular matrices to probability measures

For integers $N\ge1$ take $h_N=H/N$. The matrix $[C((j-k)h_N)]_{0\le j,k\le N}$ is real symmetric,
positive semidefinite and Toeplitz with unit diagonal. These are the matrix hypotheses of the
[finite grid extension](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-toeplitz). We give the construction over the complex numbers.
Quotient the semidefinite inner product space defined by the matrix by its nullspace.
The images $v_0,\ldots,v_N$ of the coordinate vectors span the resulting complex Hilbert space.

The Toeplitz identity makes $\sum_{j<N}z_jv_j\mapsto\sum_{j<N}z_jv_{j+1}$ preserve all inner products.
Relations map to relations, so even for a singular matrix we have an isometry onto the shifted span.
The orthogonal complements have equal dimensions. Matching their orthonormal bases gives a unitary extension $U_N$.
Thus $U_N^jv_0=v_j$ for $0\le j\le N$. By the finite spectral theorem give each eigenvalue $\lambda$ mass
$\|\operatorname{Proj}_\lambda v_0\|^2$. These sum to one. With the inner product linear in the second variable,
the $j$th moment is $\langle v_0,U_N^jv_0\rangle=C(jh_N)$, with negative moments given by conjugation.

Send $\lambda=e^{i\theta}$ with $-\pi<\theta\le\pi$ to $\theta/h_N$, then average with reflection about zero to get a symmetric probability $\nu_N$.
The grid moments are real and thus unchanged. In particular the mass at $-1$ splits between $\pm\pi/h_N$, which give identical grid values.

### One subsequence for all lags

Given $\epsilon'>0$, continuity gives $0<h\le H$ with $1-C(t)\le\epsilon'$ for $|t|\le h$.
Put $k=\lfloor h/h_N\rfloor\le N$. Expanding the square gives

$$
\begin{aligned}
A_k(\theta)&=\left|\frac1{k+1}\sum_{j=0}^k e^{ij\theta}\right|^2,\\
\int(1-A_k(h_N\omega))\,d\nu_N
&=\frac1{(k+1)^2}\sum_{i,j=0}^k[1-C((i-j)h_N)]\le\epsilon'.
\end{aligned}
$$

We have $A_k\le1$ everywhere with equality at zero. For $0<|\theta|\le\pi$ the geometric sum and
$|\sin(\theta/2)|\ge|\theta|/\pi$ give $A_k\le\pi^2/((k+1)^2\theta^2)$.
Since $(k+1)h_N>h$, we have $A_k(h_N\omega)\le1/4$ on the support where $|\omega|\ge2\pi/h$.
For $k=0$ this tail is empty. Thus $\nu_N(|\omega|\ge2\pi/h)\le4\epsilon'/3$ uniformly.

By tightness and Prokhorov's theorem on the Polish space $\mathbb R$, take a weakly convergent subsequence.
The limit $\nu$ is a probability and remains symmetric by continuity of reflection.
For any $R'>0$ the characteristic functions of $\nu_N$ differ at $t,y$ by at most
$R'|t-y|+2\nu_N(|\omega|>R')$. Choosing $R'$ large and then $|t-y|$ small gives equicontinuity.
For each $t\in[-H,H]$ take signed grid points within $h_N$ of $t$.
Equicontinuity, exact grid equality, continuity of $C$ and weak convergence at fixed $t$ give, along this same subsequence,

$$
\int e^{it\omega}\,d\nu(\omega)=C(t)\qquad(-H\le t\le H).
$$

This includes zero and $\pm H$. We prescribe no extension values outside the interval.

### At most a linear cusp after cancellation

For $0<t<\min(s,H)$ the two logarithmic terms cancel exactly, giving

$$
m(C(t)-1)=(d+c\log s)t+E(t).
$$

Take $0<t_H<\min(s,H)$ and $D_H=(|d+c\log s|+2t_H)/m>0$.
The two-point bound and the remainder estimate give $0\le1-C(t)\le D_H t$ on $[0,t_H]$.
Average on $[0,h]$ for $0<h\le t_H$. Boundedness permits Fubini, giving

$$
\int(1-\operatorname{sinc}(h\omega))\,d\nu\le D_H h/2,
\qquad \operatorname{sinc}y=\frac{\sin y}y,\quad \operatorname{sinc}0=1 .
$$

The integrand is nonnegative and at least $1/2$ for $|\omega|\ge2/h$. Taking $h=2/T$ and integrating the tail by layers yields, for $T\ge T_*=2/t_H$,

$$
\begin{aligned}
\nu(|\omega|\ge T)&\le 2D_H/T,\\
\int_{|\omega|\le T}|\omega|\,d\nu
&\le\int\min(|\omega|,T)\,d\nu\\
&=\int_0^T\nu(|\omega|>y)\,dy
\le T_*+2D_H\log(T/T_*).
\end{aligned}
$$

Local correlation alone thus bounds the expected speed of the rotations constructed below.

## Stationary path laws on the original circle {#sec-rh-ah-paths}

### Geometry, lifts and measurability

Return to the [native circle](appendix-a-native-rh-global-observables.md#exact-global-rh-gram-data-from-a-continuously-traversed-native-circle)
and real station time. From here on $u,v$ denote direction vectors. Set

$$
u=q_0=\frac{i+j}{\sqrt2},\qquad q_1=\frac{i+k}{\sqrt2},
\qquad v=\frac{2q_1-q_0}{\sqrt3},\qquad
q(\theta)=u\cos\theta+v\sin\theta .
$$

Since $\langle q_0,q_1\rangle=1/2$, the pair $u,v$ is orthonormal and $\langle q(\theta),q(\phi)\rangle=\cos(\theta-\phi)$.
At multiples of $\pi/3$ the recurrence $q_{\ell+2}=q_{\ell+1}-q_\ell$ gives the six successive numerators over $\sqrt2$,

$$
i+j,\quad i+k,\quad -j+k,\quad -i-j,\quad -i-k,\quad j-k .
$$

Increasing angles follow the sectors $(1,910,462,1,910,462)$ cyclically. Dwells are allowed.
Each radian of forward travel has length $\rho_0$ in the original metric.

Give $C(\mathbb R,q(\mathbb R))$ the compact-open topology.
It is a closed subspace of the continuous Euclidean path space. Summing uniform distances on $[-n,n]$,
capped at one and weighted by $2^{-n}$, gives a complete metric.
Piecewise linear approximation with rational data gives separability of the ambient space, so the subspace also has a countable base.
Suprema on these intervals can be taken over rational times. Thus balls of a countable base are measurable by rational evaluations,
which therefore generate the Borel sets.

Choose the principal angle at zero and continue along the line on overlapping small arcs, obtaining a continuous lift on successive compact intervals.
Two lifts differ by a constant multiple of $2\pi$. Bisect the oriented segment from zero to a rational time repeatedly
and sum the principal oriented increments at each level.
The terms are Borel functions. By uniform continuity of the lift on the segment, sufficiently fine subdivisions
have lift increments of magnitude below $\pi$, so the sums eventually give the exact lift difference.
By rational evaluations this choice of lift is a Borel map.

Test monotonicity on rational pairs. On each $[-n,n]$, for every $1/k$ require some $1/j$ such that
for any finite family of intervals with disjoint interiors, rational endpoints and total length below $1/j$,
the sum of absolute lift increments is below $1/k$.
These conditions are countable. Approximating real endpoints from within, using continuity and taking $1/k$
smaller than the desired tolerance gives the usual absolute continuity criterion. The converse is immediate.
Thus the required path class is measurable.

The lift increment $A_Q(y,t)=\Theta(t)-\Theta(y)$ is Borel, covariant under time shifts and counts all turns.
For $y<t$ and a nondecreasing lift it also equals the supremum of sums of unit-circle geodesic distances
over partitions with rational interior nodes. Each distance is bounded by the corresponding increment,
with equality throughout on sufficiently fine meshes.

### Rotations with a speed cutoff for the residual

Draw $\omega\sim\nu$ independently of a uniform phase $\Phi$ modulo $2\pi$. Put

$$
\Omega=|\omega|\mathbf1_{\{|\omega|\le T\}},\qquad Q(t)=q(\Phi+\Omega t).
$$

The map is Borel by evaluation. Lift speed lies in $[0,T]$, so all path conditions hold.
Conditional on $\omega$, any real shift $h$ translates the phase by $\Omega h$, preserving the law of the whole path.
By symmetry and the cosine bound, the correlation $\int\cos(\Omega t)d\nu$ differs from the characteristic function
of $\nu$ by at most $2\nu(|\omega|>T)$ uniformly on the line.
Expected length is exactly $\rho_0H\int_{|\omega|\le T}|\omega|d\nu$, retaining any atoms at $|\omega|=T$.

### Half turns of positive duration for the triangles

For each $r>0$ take two-sided independent fair signs $(X_j)_{j\in\mathbb Z}$ and an independent uniform $V$ on $[0,1)$.
Set $U=rV$ and $b_j=U+jr$. First compare with $S(t)=X_ju$ on $b_j\le t<b_{j+1}$.
The starting position within a cell is uniform, so two times separated by $t$ share a cell with probability $T_r(t)$,
one at zero and zero at $|t|=r$. Conditional on the grid origin, distinct cells have mean sign product zero.
Thus $S$ has correlation $T_r$. We use this discontinuous process only for the estimate.

Set $A_j=\pi\mathbf1_{\{X_{j-1}\ne X_j\}}$ and solve $J_{j+1}=J_j+A_j$ in both directions from $J_0=0$.
Take $\theta_0=0$ if $X_{-1}=1$ and $\pi$ otherwise. Choose $0<\eta<1$. For $b_j\le t\le b_{j+1}$ put

$$
\Theta(t)=\theta_0+J_j+A_j\min\left(\frac{t-b_j}{\eta r},1\right),
\qquad Q(t)=q(\Theta(t)).
$$

By the two-sided recurrence the direction at $b_j$ is $X_{j-1}u$, reaching $X_ju$ at $b_j+\eta r$.
Adjacent formulas agree as real angles at $b_{j+1}$. A flip advances through three successive sectors. Otherwise the path dwells.
Each compact interval meets finitely many cells. The continuous nondecreasing lift is piecewise linear there,
with angular speed at most $\pi/(\eta r)$, hence locally absolutely continuous with finite compact travel.

The cell index $\lfloor(t-U)/r\rfloor$ at any fixed time is jointly Borel in $(r,V)$.
On each index event the sums involve finitely many signs, so evaluations are jointly measurable in all parameters.
Integrating over $V$ and the signs gives a Borel probability kernel in $r$.
For any real shift $h$ write $U-h=U'+kr$ with $0\le U'<r$. The label in new cell $j$ is $X_{j-k}$.
Given $U$, the deterministic index translation preserves the product sign law, so the new labels have the same law
and are independent of the still uniform $U'$. Matching labels and cell positions give identical directions.
The lifts differ by a constant number of full turns, including at joins. Thus the entire continuous path law is stationary under every real shift.

At each fixed time the probability of lying in the first fraction $\eta$ of a cell is $\eta$.
Outside it $Q=S$. Inside it $\|Q-S\|\le2$. Replacing one endpoint of the inner product at a time costs at most $2\eta$
in expectation per endpoint, giving correlation error at most $4\eta$ for every lag.
Almost everywhere the angular speed is $A_j/(\eta r)$ in that window and zero elsewhere.
Boundaries have probability zero at a fixed time, and the conditional flip probability given the origin is $1/2$.
Thus the mean angular speed is $\eta\pi/(2\eta r)=\pi/(2r)$. Tonelli for the nonnegative jointly measurable speed
and absolute continuity of the lift give expected advance $H\pi/(2r)$, including partial turns at both ends.

## Error and actual length on the same closed interval {#sec-rh-ah-budget}

Fix $s,\nu$ before choosing $\delta$. Mix the continuous grid laws on $[\varepsilon,s]$ with weight $c\,dr/M$,
give the constant path $u$ mass $c\varepsilon/M$ and the truncated rotation law mass $m/M$.
All weights are nonnegative with total mass $(cs+m)/M=1$. The resulting Borel probability law retains all stationarity and lift properties.
The comparison identity on all of $[0,H]$ is

$$
F(t)=\frac{L_s(t)+mC(t)}{M}
=\frac{c}{M}\int_0^s T_r(t)\,dr+\frac{m}{M}C(t).
$$

Since $0\le T_r\le1$, replacing widths below $\varepsilon$ by constants costs at most $c\varepsilon/M$ in uniform error.
Continuous turns in place of instant flips cost at most another $4cs\eta/M$, and truncating the residual adds at most $4mD_H/(MT)$. Take

$$
\begin{aligned}
\varepsilon&=\frac{M\delta}{16c},\qquad
\eta=\frac{M\delta}{64cs},\\
A_H&=\max(1,16mD_H/M),\qquad T=A_H/\delta,\\
\delta_H&=\min(e^{-1},16cs/M,64cs/M,A_H/T_*).
\end{aligned}
$$

For $0<\delta<\delta_H$ we have $0<\varepsilon<s$, $0<\eta<1$ and $T>T_*$.
The errors total at most $\delta/16+\delta/16+\delta/4=3\delta/8<\delta$, including at $H$, with correlation exactly one at zero.
All retained widths and ramp durations are positive. Direct integration of nonnegative lengths gives

$$
\begin{aligned}
L_H(\Pi)
&=\frac{\rho_0 H}{M}\left[\frac{c\pi}{2}\log\frac{s}{\varepsilon}
+m\int_{|\omega|\le T}|\omega|\,d\nu\right]\\
&\le\frac{\rho_0 H}{M}\left[\frac{c\pi}{2}\log\frac{s}{\varepsilon}
+m\left(T_*+2D_H\log\frac{T}{T_*}\right)\right].
\end{aligned}
$$

Since $D=\log(1/\delta)>1$, this is at most $B_HD$ for finite $B_H$.
The half-turn cost is the one in the [shifted grids](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-grid-laws)
and [binary benchmark](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-binary).
We need no identification of travel with a spectral first moment for general path laws.

### Lower bound and scope

For any feasible law, infinite expected length satisfies the lower bound immediately.
Otherwise the [stationary rate](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-rate)
gives $\mathbb E A_Q(0,x)=xL_H/(\rho_0H)$ for $x\ge0$. Indeed, a finite cover by intervals of length $H$ gives finiteness.
Stationarity and additivity give the formula at rational multiples of $H$, then monotonicity gives it by squeezing.
The [circle loss bound](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-lower) gives
$1-\cos z\le\kappa_{\rm circ}z$ for $z\ge0$, with equality only at $0$ and $\alpha$, where
$\alpha\in(\pi/2,\pi)$ solves $\tan(\alpha/2)=\alpha$ and $\kappa_{\rm circ}=\sin\alpha$.

Feasibility and the loss bound on actual increments give $1-F(x)-\delta\le1-C_\Pi(x)\le\kappa_{\rm circ}xL_H/(\rho_0H)$ for $0\le x\le H$.
Restrict the tolerance further so $x=2M\delta\le\min(H,1/2)$. The cusp expansion and $|E(x)|\le2x^2$ give

$$
\begin{aligned}
L_H&\ge\frac{\rho_0H}{\kappa_{\rm circ}}\frac{1-F(x)-\delta}{x}\\
&\ge\frac{\rho_0H}{\kappa_{\rm circ}}
\left[\frac{D-\log(2M)-1}{2M}-\frac{c_0}{M}-4\delta\right].
\end{aligned}
$$

This proves logarithmic order for the original problem. By [periodic approximation](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-periodic)
and [slack at the same tolerance](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-slack),
at every positive tolerance the closed and strict infima coincide with their periodic counterparts.
The boundary arguments there still apply at zero tolerance and at the threshold for constants.
On the [local range](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-horizon) $0<H\le H_{\rm grid}$,
the [sharp result](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-sharp)
also gives the leading coefficient $\rho_0H/(2M\kappa_{\rm circ})$.

For sufficiently small $\delta$ the interval $[s/2,s]$ retains mass $cs/(2M)>0$, alongside residual rotations.
The [Gaussian width conditions](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-widths)
and [fine-mesh exclusions](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-mesh) retain their respective mechanism hypotheses.
This construction decides no Gaussian membership question. A sharp general-horizon coefficient, bounded remainder,
second term, optimizer and effective computation remain separate problems.
The conclusion concerns correlation approximation and actual travel on a prescribed horizon.
It implies no native control, full Law III or physical unification.
