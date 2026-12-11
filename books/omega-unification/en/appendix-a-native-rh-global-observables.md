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
