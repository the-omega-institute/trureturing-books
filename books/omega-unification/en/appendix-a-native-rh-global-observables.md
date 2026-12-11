# Global RH spectral realizations and observations

## Global pure-point constraints for finite native orbits

`ARGUED` Use the original signed gates $Q\mapsto lQ\bar r$. Their factors lie in the group of 24 Hurwitz units, so every sample started from one quaternion remains in a finite orbit under the bilateral group. The initial quaternion may vary with the sample. In a global law, let $Q(t)$ denote the random unit quaternion at each $t\in\mathbb R$, and suppose its signed Gram kernel is stationary and pure point:
$$
\mathbb E\langle Q(s),Q(t)\rangle
=\int e^{i(t-s)\gamma}\,d\mu(\gamma),\qquad
\mu=\sum_{\gamma\in\Sigma}m_\gamma\,\delta_\gamma,\quad
m_\gamma>0,\quad \sum_\gamma m_\gamma=1.
$$
Here $\Sigma$ is a countable symmetric set and the masses are symmetric. For the complete RH kernel, the signed frequencies and masses come from `ActualKernelGlobalStrictPositivity.actual_cosine_hasSum` after grouping equal ordinates and dividing by $M=K(0)$. Write $\Lambda=\operatorname{span}_{\mathbb Z}\Sigma$.

### A necessary condition for every additive map on the frequencies

For any homomorphism $a:\Lambda\to\mathbb R$ whose restriction to $\Sigma$ is nonzero, a finite-orbit realization as above requires
$$
\liminf_{u\downarrow0}\frac{1}{u}
\sum_{\gamma\in\Sigma}m_\gamma[1-\cos(u a(\gamma))]>0.
$$
In particular
$$
\sum_{\gamma\in\Sigma}m_\gamma|a(\gamma)|=\infty .
$$

To prove the condition, complexify the $L^2$ space of random quaternion coordinates. The map $e_t(\gamma)=e^{it\gamma}\mapsto Q(t)$ extends to an isometry from $L^2(\mu)$ to the closed complex span of the observed random vectors, by the Gram identity. The exponentials are total in $L^2(\mu)$, since a vector orthogonal to all of them yields a finite complex measure with identically zero Fourier transform. Take $F_\gamma$ to be the image of the indicator of $\{\gamma\}$. These vectors are mutually orthogonal, $\|F_\gamma\|_2^2=m_\gamma$, $F_{-\gamma}=\overline{F_\gamma}$, and $Q(t)=\sum_\gamma e^{it\gamma}F_\gamma$ in $L^2$.

The time characters $\gamma\mapsto e^{it\gamma}$ are dense in the compact character group $\widehat\Lambda$ of the discrete group $\Lambda$. Indeed a proper closed subgroup of a compact abelian group has a nontrivial annihilator, whereas a frequency $\lambda\in\Lambda$ with $e^{it\lambda}=1$ for every real $t$ must equal zero. Countability makes $\widehat\Lambda$ metrizable. Define
$$
Q_a(t)=\sum_{\gamma\in\Sigma}e^{it a(\gamma)}F_\gamma.
$$
For each fixed $t$ the phase is a character of $\Lambda$. Approximating it by time characters gives $L^2$ convergence of the corresponding original $Q(t_j)$ to $Q_a(t)$, by orthogonality and dominated convergence. An almost surely convergent subsequence places $Q_a(t)$ in the same finite sample orbit as $Q(0)$, because that orbit is closed. This holds simultaneously on any prescribed countable set of times.

Let $\Delta_a(u)=\sum_\gamma m_\gamma[1-\cos(u a(\gamma))]$. Orthogonality gives $\mathbb E\|Q_a(t+u)-Q_a(t)\|^2=2\Delta_a(u)$, independently of $t$, and gives $L^2$ continuity of $Q_a$. Let $d$ be the minimum separation between distinct states in the finite sample orbit. It is a positive random variable, with the convention $d=+\infty$ for a singleton. It is measurable by taking finitely many pairwise distances and excluding the zero distances. If $u_j\downarrow0$ and $\Delta_a(u_j)/u_j\to0$, fix $T>0$ and set $n_j=\lfloor T/u_j\rfloor$. On $\{d\ge\epsilon\}$, a change between $Q_a(0)$ and $Q_a(n_j u_j)$ entails an adjacent change of size at least $\epsilon$ somewhere along that partition. A union bound and the second moment of the adjacent differences give probability at most $2n_j\Delta_a(u_j)/\epsilon^2$. It tends to zero. By $L^2$ continuity at $T$, $Q_a(T)=Q_a(0)$ almost surely on $\{d\ge\epsilon\}$. Letting $\epsilon\downarrow0$ gives equality almost surely. For a nonzero $a$ on $\Sigma$, take $T>0$ such that some supported $T a(\gamma)$ lies outside $2\pi\mathbb Z$. Then $\mathbb E\|Q_a(T)-Q_a(0)\|^2=2\Delta_a(T)>0$, a contradiction. The first-moment claim follows by dominated convergence since $(1-\cos(ub))/u\le |b|$ and the quotient tends to zero for each real $b$.

This proof uses the finite orbit condition and the exact global two-point identity. It only requires the prescribed processes $Q(t)$ at deterministic times. The underlying rephased families may use different time grids and no path regularity of those families is assumed.

### Obstructions and the stationary observable factor

A finite-support spectrum with any nonzero frequency is impossible, by taking $a(\lambda)=\lambda$. More generally, if a supported positive $\gamma_0$ lies outside the rational span of the remaining positive frequencies, there is a rational-linear map on their span together with $\gamma_0$ sending $\gamma_0$ to $1$ and vanishing on the others. Its restriction to $\Lambda$ gives a finite first moment and contradicts the condition. In particular, rational independence of the positive support would exclude a nonconstant full realization. The stronger first-moment test also rules out frequency maps that remain active on infinitely many ordinates whenever their weighted first moment is finite. Its application to the full zeta spectrum depends on the actual additive relations among ordinates.

For a stationary process, the factor generated by all observations is a pure-point factor of the time-shift action. To verify this, regard the coordinate eigencomponents $F_\gamma$ as eigenfunctions of the complexified shift on the observable $L^2$ space. The coordinate observables lie in the closed span of eigenfunctions of frequencies in $\Lambda$. That span contains every bounded product of its bounded elements. Indeed truncate eigenfunctions by invariant functions of their absolute values to obtain bounded eigenfunctions. Approximate one factor at a time in $L^2$ by finite sums of bounded eigenfunctions, and use that products add the frequencies. Bounded coordinate polynomials of finitely many observations are dense in the path-generated $L^2$ space, since finite coordinate distributions have compact support. Thus any scalar cylinder observable has pure-point spectrum supported on $\Lambda$. Its autocorrelation is Bohr almost periodic. Eigenfrequencies of products of components belong to sums of the original frequencies, furnishing the constraints for higher-order observations.

There is also an orbitwise consequence when the target has no zero atom. The averages $T^{-1}\int_0^T Q(t)\,dt$ tend to zero in $L^2$ by the frequency expansion and dominated convergence. Each such average belongs almost surely to the convex hull of the finite sample orbit, by taking $L^2$ limits of convex combinations at deterministic times. Passing to an almost surely convergent subsequence shows that this orbit has zero in its convex hull.

### Independent shifted grids cannot give the full kernel on the line

The shifted independent-label grids realize the kernel on a short span. For a global stationary mixture of those grids with positive finite widths, the conditional correlation is $\|\bar q\|^2+(1-\|\bar q\|^2)(1-|t|/a)_+$, where $a$ is the width and $\bar q$ is the conditional label mean. Each conditional correlation has a limit as $|t|\to\infty$. Bounded convergence gives a limit for any probability mixture, including constant paths. The normalized complete RH kernel is nonconstant by its cusp and Bohr almost periodic by uniform absolute convergence of its cosine series. Any Bohr almost periodic function having a limit at positive infinity is constant. For each fixed time use arbitrarily large almost periods with error tending to zero and evaluate at the translated times. This excludes a global extension by the independent-label grid mixture independent of ordinate relations.

### Exact global harmonic examples and a sufficient spectral condition

Fix $\omega>0$. On a period circle take six successive constant scalar-zero unit normals with numerators
$$
(i+j),\quad(i+k),\quad(-j+k),\quad(-i-j),\quad(-i-k),\quad(j-k),
$$
each divided by $\sqrt2$. They form a regular hexagon. The six original gate addresses around it are $(1,910,462,1,910,462)$. Each edge has positive overlap $1/2$ and remains at zero scalar height throughout its minor arc. Advance the phase at rate $\omega/(2\pi)$ in turns per time unit and choose the initial phase uniformly. The resulting stationary process has a finite number of gates in every bounded interval.

Let $C_r=\sum_{j=0}^5q_j e^{-2\pi i r j/6}/6$ be the finite Fourier coefficients of the six labels. The recurrence $q_{j+2}-q_{j+1}+q_j=0$ confines their support to $r\equiv\pm1\bmod6$. Parseval and the reality of the labels give $\|C_1\|^2=\|C_{-1}\|^2=1/2$. For the periodic step function, integrating cell by cell multiplies $C_n$ by $6(1-e^{-2\pi in/6})/(2\pi in)$ for $n\ne0$. Thus the combined mass at the conjugate pair $\pm n\omega$ is exactly
$$
\frac{9}{\pi^2 n^2}\qquad(n\ge1,\ n\equiv\pm1\bmod6),
$$
and all other masses vanish. In particular the zero atom vanishes. Taking just the opposite endpoints $q_0$ and $-q_0$ gives another example. Alternate them on half-periods and execute the three-letter macro $(1,910,462)$ or its inverse at each flip. The usual two constant arc integrations of the binary square wave give the combined mass $8/(\pi^2 n^2)$ at odd $n\ge1$, zero elsewhere.

A probability mixture of these periodic laws over fundamental frequencies gives exactly the corresponding mixture of their spectral measures. A constant process can supply any added zero-frequency mass. Hence a target symmetric probability measure admitting such a positive ladder decomposition is globally realizable in this native model. Every ladder used with positive mixture mass must contribute only to its support. The construction gives a sufficient criterion and concrete arithmetic spectra. For the complete RH spectrum the necessary additive condition and this sufficient ladder condition remain separate tests.

## Exact global RH Gram data from a continuously traversed native circle

`ARGUED` Let $K$ be the complete corrected RH kernel, $M=K(0)>0$, and $U=M-K$. For positive ordinates counted with analytic multiplicity, write $a_\gamma=2/(\gamma^2+1/4)$. The complete cosine expansion gives $K(x)=\sum_{\gamma>0}a_\gamma\cos(\gamma x)$ and $\sum_{\gamma>0}a_\gamma=M$.

The six scalar-zero native normals have numerators
$$
i+j,\qquad i+k,\qquad -j+k,\qquad -i-j,\qquad -i-k,\qquad j-k
$$
and denominator $\sqrt2$. Index them cyclically as $q_0,\ldots,q_5$. Their original gate addresses are $(1,910,462,1,910,462)$. We have $\langle q_0,q_1\rangle=1/2$ and $q_{j+2}=q_{j+1}-q_j$. Set $u=q_0$ and $v=(2q_1-q_0)/\sqrt3$. These are orthonormal pure imaginary quaternions, and
$$
q_j=u\cos(j\pi/3)+v\sin(j\pi/3).
$$
Consequently the six prescribed minor arcs are the six successive sectors of the great circle $q(\theta)=u\cos\theta+v\sin\theta$. Each sector has normal angle $\pi/3$, scalar height zero throughout, and actual length $\rho_0\pi/3$, where $\rho_0=1/\sqrt2-1/2$. The symbolic gate and arc replay checks all six endpoint transitions and the circle parametrization.

Draw an ordinate $\Gamma$ once per sample with masses $a_\gamma/M$. Independently draw $\Phi$ uniformly modulo $2\pi$. At every real station time use the continuous normal
$$
Q(t)=q(\Phi+\Gamma t).
$$
For each sample the normal follows the prescribed arcs in order and has constant actual speed $\rho_0\Gamma$. A bounded station interval meets finitely many sectors. The uniform phase remains uniform conditional on $\Gamma$ when time is shifted, proving stationarity of the path law. Orthonormality gives $\langle Q(s),Q(t)\rangle=\cos(\Gamma(t-s))$, so
$$
\mathbb E\langle Q(s),Q(t)\rangle=K(t-s)/M
\qquad(s,t\in\mathbb R).
$$
This identity gives a real Hilbert isometry between the closed span of the complete spectral translation vectors and the closed span of the corresponding $Q(t)$ in $L^2$. The trajectory includes observations inside the gate arcs. The six gate vertices specify the sectors and the observation space contains the full circle.

Every constant-speed circle law that realizes this exact global Gram kernel has the same absolute angular speed law. Indeed its cosine transform determines the finite symmetric measure obtained by equally splitting each positive angular speed between the two signs, with any speed-zero mass retained at zero. Fourier uniqueness then determines the original law on $[0,\infty)$. The first moment argument below gives infinite expected actual length on every span $H>0$ for an exact law.

## Least expected length in the constant-speed circle class

For a probability law $\nu$ on angular speeds in $[0,\infty)$, let $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$ and $m_1(\nu)=\int\gamma\,d\nu(\gamma)$. With uniform initial phase this law uses the same six sectors at the sampled constant speed. Zero speed gives a constant path. The expected actual length on the fixed span $H>0$ is $H\rho_0m_1(\nu)$. Define $\mathcal L_H(\delta)$ to be its infimum over laws satisfying $\sup_{0\le x\le H}|C_\nu(x)-K(x)/M|\le\delta$. As $\delta\downarrow0$, writing $D=\log(1/\delta)$, one has
$$
\mathcal L_H(\delta)
=\frac{H\rho_0}{2\pi M}\bigl(D+\log D\bigr)^2+O_H(D).
$$
In particular the leading coefficient of $\log^2(1/\delta)$ is $H\rho_0/(2\pi M)$.

For the lower bound, nonnegative integration gives
$$
\int_0^\infty\frac{1-\cos y}{y^2}\,dy
=\int_0^\infty t\left(\int_0^\infty e^{-ty}(1-\cos y)\,dy\right)dt
=\int_0^\infty\frac{dt}{1+t^2}=\frac{\pi}{2}.
$$
Tonelli's theorem and scaling therefore give the identity, including infinite values,
$$
m_1(\nu)=\frac{2}{\pi}\int_0^\infty\frac{1-C_\nu(x)}{x^2}\,dx.
$$
Fix $h_0\in(0,\min(H,1/2)]$. For small positive $\delta$ set $b=\delta/D<h_0$. On $[b,h_0]$ the error bound gives $1-C_\nu(x)\ge U(x)/M-\delta$. Use $U(x)=\frac x2\log(1/x)-c_0x+O(x^2)$ to get
$$
m_1(\nu)\ge \frac{\log^2(1/b)}{2\pi M}
-O_H(\log(1/b))-\frac{2\delta}{\pi b}.
$$
Here $\log(1/b)=D+\log D$ and $\delta/b=D$. The bound is uniform in the admissible law. At $\delta=0$, integration over $[b,h_0]$ and then $b\downarrow0$ proves that the first moment is infinite.

For the upper bound, let $N_+(T)$ count the positive ordinates up to $T$ with multiplicity. The pinned cumulative Riemann–von Mangoldt estimate gives
$$
N_+(T)=B(T)+O(\log^2T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right).
$$
Since $N_+(T)=O(T\log T)$, Stieltjes partial summation with $w(t)=2/(t^2+1/4)$ gives
$$
R_T=\sum_{\gamma>T}a_\gamma=O(\log T/T).
$$
Indeed $w(t)N_+(t)\to0$ and $\int_T^\infty |w'(t)|N_+(t)\,dt=O(\log T/T)$. With $f(t)=2t/(t^2+1/4)$ the same summation gives
$$
\sum_{\gamma\le T}\gamma a_\gamma
=\frac{\log^2T}{2\pi}+O(\log T).
$$
For this formula, integrate $f(t)B'(t)$ from a fixed positive lower endpoint. We have $f(t)=2/t+O(t^{-3})$ and $B'(t)=\log(t/(2\pi))/(2\pi)$. The cumulative remainder contributes a bounded quantity because $f(T)O(\log^2T)=O(\log^2T/T)$ and $\int^\infty |f'(t)|\log^2t\,dt<\infty$. This calculation accounts for all analytic occurrences through $N_+$.

Retain each target mass with $\gamma\le T$ and put the omitted probability $R_T/M$ at zero speed. The new cosine transform exceeds the target by a nonnegative quantity bounded by $2R_T/M$ for every real argument. Choose $T=A D/\delta$ with a sufficiently large fixed $A$. This meets the required tolerance. Its first moment is
$$
\frac{1}{M}\sum_{\gamma\le T}\gamma a_\gamma
=\frac{(D+\log D)^2}{2\pi M}+O(D),
$$
because $\log T=D+\log D+\log A$. Multiplying the matching first moment bounds by $H\rho_0$ proves the stated infimum asymptotic. The lower estimate uses only lags in $[0,H]$, and the same upper law approximates uniformly on the whole real line.

## A sharp speed order for constant-speed native circles

`ARGUED` On the six-sector native circle let $\nu$ be a probability law for the constant angular speed chosen per sample, with uniform initial phase. Its expected Gram kernel is $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$. Fix $H>0$ and let $T_H(\delta)$ be the infimum of caps $T$ for which some $\nu$ supported on $[0,T]$ gives $\sup_{|x|\le H}|C_\nu(x)-K(x)/M|\le\delta$. The corresponding actual speed cap is $\rho_0 T_H(\delta)$, where $\rho_0=1/\sqrt2-1/2$. Then
$$
\frac{\log(4/3)}{2\pi M}\le
\liminf_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le
\limsup_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le\frac{2}{\pi M}.
$$

Set $f(y)=(1-|y-2|)_++(1-|y+2|)_+$. This test vanishes on $[-1,1]$ and is supported on $[-3,-1]\cup[1,3]$. Its inverse under the convention $\widehat\psi(y)=\int_{\mathbb R}e^{-ixy}\psi(x)\,dx$ is
$$
\psi(x)=\frac{2\cos(2x)(1-\cos x)}{\pi x^2},
$$
with the continuous value at zero. This follows by convolving two indicators of $[-1/2,1/2]$ and translating the resulting tent to $\pm2$. Both transforms are integrable. The cosine loss integral gives $\|\psi\|_1\le2$. For $\psi_T(x)=T\psi(Tx)$ the same norm bound holds, and the pointwise estimate $|\psi(x)|\le4/(\pi x^2)$ gives
$$
\int_{|x|>H}|\psi_T(x)|\,dx\le\frac8{\pi TH}.
$$
The symmetric extension of an admissible law $\nu$ gives zero mass when tested against $f(\gamma/T)$. Let $\mu$ be the symmetric probability measure of the normalized RH kernel, with pair mass $2/[M(\gamma^2+1/4)]$ per positive ordinate occurrence. Fourier inversion, Fubini, the approximation on $[-H,H]$, and the bound of two on the absolute difference of the kernels everywhere give
$$
\int f(\gamma/T)\,d\mu(\gamma)
\le 2\delta+\frac{16}{\pi TH}.
$$

The pinned cumulative count of positive ordinates, with multiplicity, has main term $B(u)=u(\log(u/(2\pi))-1)/(2\pi)$ and residual $O(\log^2u)$. On $[T,3T]$ the test weight $2f(u/T)/(u^2+1/4)$ is continuous, is zero at both endpoints, and has piecewise derivative $O(T^{-3})$. Stieltjes integration by parts of the residual gives $O(\log^2T/T^2)$. Integration against $B'(u)\,du$ gives
$$
\int f(\gamma/T)\,d\mu(\gamma)
=\frac{\log T}{\pi M T}
\int_1^3\frac{f(y)}{y^2}\,dy+O(T^{-1})
=\frac{\log(4/3)}{\pi M}\frac{\log T}{T}+O(T^{-1}).
$$
If admissible $T$ stayed bounded along $\delta\downarrow0$, then $1-C_\nu(x)\le T^2x^2/2$ would contradict $1-K(x)/M\sim x\log(1/x)/(2M)$ at a sufficiently small fixed $x\in(0,H]$. Thus $T$ tends to infinity and
$$
2\delta T\ge\frac{\log(4/3)}{\pi M}\log T-O_H(1).
$$
This first bounds $\delta T$ away from zero, then gives $\log T\ge\log(1/\delta)+O(1)$. Applying these inequalities to caps approaching the infimum yields the lower coefficient.

For the upper coefficient, partial summation gives $R_T=\sum_{\gamma>T}2/(\gamma^2+1/4)\sim\log T/(\pi T)$. One can integrate the weight against $B'(u)\,du$ on $(T,\infty)$ and bound the residual by $O(\log^2T/T^2)$. Move the omitted probability $R_T/M$ to angular speed zero. The new Gram kernel has discrepancy at most $2R_T/M$ for all real lags. For any fixed $A>2/(\pi M)$, the cap $T=A\log(1/\delta)/\delta$ therefore meets tolerance $\delta$ at sufficiently small $\delta$. This supplies the upper coefficient.

## Proper-time RH correlation and its bounded coordinate spectrum

`ARGUED` Use the established ultrastatic metric $-c^2dt^2+g_B$ with $c>0$. On the six-sector native circle the actual arclength element is $\rho_0|d\theta|$. Draw $\Gamma$ with the complete RH positive ordinate law and draw an independent uniform phase $\Phi$. Assign the phase $\theta(\tau)=\Phi+\Gamma\tau$ to the sample's proper time $\tau$, and synchronize $\tau=0$ and $t=0$ on each sample.

The metric identity $c^2d\tau^2=c^2dt^2-\rho_0^2d\theta^2$ gives the unique future-directed time relation
$$
t=\tau\sqrt{1+(\rho_0\Gamma/c)^2}.
$$
Let $B=c/\rho_0$. The coordinate angular speed is
$$
\Omega=\frac{\Gamma}{\sqrt{1+(\Gamma/B)^2}}\in(0,B).
$$
Thus the trajectory traverses the same native arcs and is timelike for every finite $\Gamma$. Its path law is stationary in either clock separately, since shifting that clock translates a conditionally uniform phase. In proper time the expected Gram kernel is exactly $K(x)/M$. In coordinate time it is $\mathbb E\cos(x\Omega)$, the cosine transform of the pushforward of the same ordinate law by the speed map.

The coordinate law is supported on a bounded interval and its cosine transform has an entire extension. Its loss at small lag is
$$
1-\mathbb E\cos(x\Omega)=\tfrac12\mathbb E(\Omega^2)x^2+O(B^4x^4).
$$
The proper-time loss is $1-K(x)/M\sim x\log(1/x)/(2M)$ for $x\downarrow0$. It therefore exceeds the coordinate-time loss for all sufficiently small positive $x$. The expected coordinate-time arclength on a span $H$ is $H\rho_0\mathbb E\Omega<cH$, whereas the expected proper-time arclength on any positive span is infinite by the divergent first moment of $\Gamma$.

There is no atom at $B$. For $0<\epsilon<B$, invert the speed map to obtain the exact mass in the open endpoint layer
$$
\mathbb P(\Omega>B-\epsilon)=\frac1M\sum_{\gamma>T_\epsilon}a_\gamma,\qquad
T_\epsilon=\frac{B-\epsilon}{\sqrt{1-(1-\epsilon/B)^2}} .
$$
Here $T_\epsilon\sim B^{3/2}/\sqrt{2\epsilon}$. The positive ordinate tail $R_T\sim\log T/(\pi T)$ therefore gives
$$
\mathbb P(\Omega>B-\epsilon)
\sim\frac{\sqrt{\epsilon}\log(1/\epsilon)}{\sqrt2\,\pi M B^{3/2}}
\qquad(\epsilon\downarrow0).
$$
The law is still pure point. Its positive frequencies accumulate at $B$ with the stated mass asymptotic.

### Uniform margin below the light speed and mean elapsed time

A uniform coordinate speed cap $\beta c$ with $0<\beta<1$ is equivalent to the proper angular speed cap $T=B\beta/\sqrt{1-\beta^2}$. Thus the supremum of feasible margins $1-\beta$ at proper-time Gram tolerance $\delta$ on a fixed span $H$ is
$$
1-\frac{T_H(\delta)}{\sqrt{B^2+T_H(\delta)^2}}
=\Theta_H\!\left(\left[\frac{\delta}{\log(1/\delta)}\right]^2\right).
$$
This follows from the two-sided angular cap estimate and the expansion of the left side as $B^2/(2T_H(\delta)^2)$ when $T_H(\delta)\to\infty$.

For a fixed proper duration $H$, the sample's coordinate time elapsed is $H\sqrt{1+(\Gamma/B)^2}$. Its difference from $H\Gamma/B$ lies in $[0,H]$. The least mean coordinate time elapsed over proper-time Gram approximations on that span therefore has the same asymptotic as the mean arclength infimum divided by $c$, up to an additive term bounded by $H$. With $D=\log(1/\delta)$ it is
$$
\frac{H}{2\pi MB}(D+\log D)^2+O_H(D).
$$
The exact proper-time RH law requires infinite mean coordinate time elapsed on every positive proper duration.
