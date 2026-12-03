# Fixed shutters and observations of antipodal heat bridges

Use the [shared-axis comparison of octant routes](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance). The direct route goes from $e_1$ to $e_3$ and the bent route passes through $e_2$. Let $\Delta(t)$ be the direct position minus the bent position at the same fraction of each journey. On the first half, $u=\tan(\pi t/4)$ gives $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$. For the second half, interchange the first and last coordinates at the reflected time. The worst shared-axis separation is $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$, which lies in $[0.11858258,0.11858260]$. [Whole-trajectory certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**Three fixed shutters lose part of the separation.** In the shared-axis model, write $\Gamma(S)$ for the same minimax separation with times restricted to a fixed set $S$. Within the symmetric schedules $\{t,1/2,1-t\}$, the best separation lies in $[0.11367010,0.11367020]$. The upper bound follows by inverting the shutter matrix on the cube vertex with opposite outer readings and a positive middle reading. In the half-angle parameter $u$, clearing the denominators and removing the common endpoint factors gives a polynomial comparison over $\mathbb Q(\sqrt2)$. Bernstein subdivision bounds it throughout the interval. At $u=169271987133/10^{12}$, checking all vertex classes gives the lower bound.

For any three fixed times, $\Gamma(S)<0.118459$. On the grid $j/500$, round each component of $\Delta$ to denominator $20000$. An exact integer cube-vertex comparison for all $20{,}833{,}250$ distinct grid triples bounds the separation of the rounded rows by $0.1137$. Repeated times and singular rounded triples give zero separation on the rounded grid. The $3\pi/2$ Lipschitz bound for $\Delta$ and the certified coordinate error show that snapping and rounding together perturb $\Gamma(S)$ by at most $3\pi/2000+\sqrt3(1/40000+10^{-16})$. Thus even the best fixed triple has a strictly smaller sharp error radius than the whole trajectory. [Symmetric and arbitrary triple certificates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**Every finite fixed schedule has a strict loss.** At a whole-trajectory minimizing axis, at most two shutter times attain $\Gamma$. The finite polar certificate confines every such axis to four small boxes related by sign and reflection. On one representative box the quartic derivative numerator has one root per half, and the midpoint has smaller absolute discrepancy. For a finite schedule that contains active times, sign their rows so that $n\cdot\Delta(t)$ becomes $\Gamma$. There is a unit direction in the two-dimensional tangent plane with nonpositive dot product against the at most two signed rows. Rotating $n$ slightly in this direction reduces those readings strictly, while continuity keeps the other finitely many readings below $\Gamma$. Hence $\Gamma(S)<\Gamma$ for every finite $S$. The optimum for any fixed number of shutters also has a strict gap, since the design space is compact. [Rational certificate and tangent-plane argument](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

## Observation windows and path length on the antipodal heat bridge

The fixed shutters first compare the endpoints of arc pairs. Apply an observation window to random paths joining antipodes, and its reading also depends on when the path is sampled.

<a id="mirror-arc-antipodal-heat-bridge-observer-window"></a>

**For a path integral between antipodal poles, what share of paths passes through a chosen midpoint window?** `MODEL` Choose a normalized Euclidean-time model. On the unit sphere let $K_t$ be the heat kernel for $\partial_t K=\Delta K$, of integral one against area. Condition the diffusion to travel from $p$ to $-p$ in time $2t$. Write $z$ for the midpoint, $\theta$ for its angular distance from $p$, and $\phi$ for its azimuth. This is a Brownian bridge. Its probability of passing a midpoint window $E$ is

$$
\frac{\int_E K_t(p,z)K_t(z,-p)\,dS_z}{K_{2t}(p,-p)} .
$$

For $E=S^2$ the heat semigroup composition law gives exactly one. It specifies the midpoint measure and both segment weights at each positive time. Diffusion time is an external parameter in this experiment. [Heat kernels and Brownian bridges near the cut locus](https://arxiv.org/abs/math/0605700)

`ARGUED` Both kernels depend only on $\theta$. Thus $\phi$ is uniform at every $t>0$ and independent of $\theta$. An azimuthal window of width $a$ receives exactly $a/(2\pi)$. The equator itself has area zero, so at finite time the probability of an exactly equatorial midpoint, perpendicular to both poles, is zero. As $t\downarrow0$, the transverse displacement $(\theta-\pi/2)/\sqrt t$ converges in distribution to a standard normal. Imposing the additional band $|\theta-\pi/2|\le b\sqrt t$ therefore retains a limiting fraction $(a/2\pi)\operatorname{erf}(b/\sqrt2)$ for $0\le a\le2\pi,\ b\ge0$.

In a fixed narrow neighborhood of the equator each leg stays away from its own cut point. The single-leg kernel has leading term $(4\pi t)^{-1}\exp(-r^2/(4t))\sqrt{r/\sin r}$ with uniform relative error $O(t)$. Use $r=\theta,\pi-\theta$ for the two legs and multiply by the area element $\sin\theta\,d\theta\,d\phi$. The resulting leading density is proportional to

$$
\sqrt{\theta(\pi-\theta)}\,e^{-\pi^2/(8t)}
\exp\!\left(-\frac{(\theta-\pi/2)^2}{2t}\right)d\theta\,d\phi .
$$

Outside this neighborhood the sum of the squared leg distances is strictly larger than $\pi^2/2$. The uniform logarithmic small-time heat kernel estimate on the compact sphere gives faster exponential decay there. Normalization yields the Gaussian limit. Retaining the kernel factors $(4\pi t)^{-2}$, the azimuth integral $2\pi$ and the transverse Gaussian integral, and writing $s=2t$, also gives $K_s(p,-p)\sim(\sqrt\pi/4)s^{-3/2}e^{-\pi^2/(4s)}$. Equal-length minimizing meridians fill every azimuth, while the finite-time measure includes paths away from those meridians. A real-time coherent amplitude requires a phase dynamics and an observation rule.

<a id="mirror-arc-heat-bridge-hopf-window-moments"></a>

**Which part of a spinor phase survives a window on a pole-to-pole journey?** `MODEL` Equip the [spherical heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) with the Hopf geometry of §38.18. For a unit spinor $(z_1,z_2)\in S^3$ use sphere coordinates $x+iy=2\bar z_1z_2$ and $z=|z_1|^2-|z_2|^2$. Start with $(1,0)$ over the north pole and take $(0,1)$ as the reference over the south pole. Lift the whole path horizontally for the standard connection $\operatorname{Im}(\bar z_1\,dz_1+\bar z_2\,dz_2)=0$, using Stratonovich differentials along the diffusion. Write the terminal spinor as $(0,U)$ with $|U|=1$. Let $\theta,\phi$ be the colatitude and azimuth at the midpoint. At positive time the midpoint hits a pole with probability zero. [Horizontal lifts of Brownian motion and Hopf fibrations](https://arxiv.org/abs/1602.06470)

`ARGUED` The spinor map $(z_1,z_2)\mapsto(z_1,e^{i\alpha}z_2)$ lifts a rotation about the polar axis by $\alpha$. It fixes the starting spinor, preserves the connection and the bridge law, and sends $(\phi,U)$ to $(\phi+\alpha,e^{i\alpha}U)$. Thus $U$ is uniform on the unit circle. Set $D=Ue^{-i\phi}$. The pair $(D,\theta)$ is invariant. Averaging over polar rotations shows that $\phi$ is independent of $(D,\theta)$. For a colatitude window $B$, an azimuth window $W$ and any integer $m$ this gives

$$
\mathbb E[U^m{\bf1}_{\theta\in B}{\bf1}_{\phi\in W}]
=\mathbb E[D^m{\bf1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
$$

A full azimuth window removes every nonzero harmonic from the mean. With positive acceptance probability the first moment conditioned on $B$ and a half-circle centered at zero is $(2/\pi)\mathbb E[D\mid\theta\in B]$. A window invariant under quarter turns retains only harmonics divisible by four. A smooth meridian provides a calibration. Its horizontal lift is $(\cos(s/2),e^{i\phi}\sin(s/2))$, where $s$ is arclength from the north pole. Splitting this meridian at the equator gives the same $D=1$. On a random bridge the factor $\mathbb E[D^m\mid\theta\in B]$ still depends on transport along both legs. This geometrical window factor can be reproduced within the model. A physical phase readout also requires a reference.

<a id="mirror-arc-heat-bridge-rational-window-numbers"></a>

**If an observer window is specified by rational coordinates, how far is the finite-time reading from its Gaussian approximation?** `MODEL` Give each leg of the [antipodal heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) time $t$ and retain all azimuths with $|p\cdot z|\le h$. Take $t=1/k^2,\ h=1/k$. This is a rational threshold in $x=p\cdot z$, with angular half-width $\arcsin h$.

`ARGUED` Write $F_t(x)=\sum_{\ell\ge0}(2\ell+1)e^{-t\ell(\ell+1)}P_\ell(x)$ for Legendre polynomials $P_\ell$. The kernel composition law and $dS=d\phi\,dx$ give the window probability

$$
\Pr_t(|p\cdot z|\le h)=\frac{\int_{-h}^{h}F_t(x)F_t(-x)\,dx}{2F_{2t}(-1)}.
$$

The four entries below are rounded to eight decimal places.

| $k$ | 2 | 4 | 8 | 12 |
| --- | ---: | ---: | ---: | ---: |
| Window probability | 0.73238011 | 0.69413530 | 0.68549881 | 0.68393392 |

Use 400-bit ball arithmetic and the three-term Legendre recurrence to form the finite polynomial $S_L$, then evaluate a primitive of the product at $\pm h$. The four cutoffs are $45,45,128,288$. Since $|P_\ell|\le1$, put $r=(2L+5)e^{-2t(L+2)}/(2L+3)<1$. The tail is bounded by $R=(2L+3)e^{-t(L+1)(L+2)}/(1-r)$. With $M$ the sum of the first $L+1$ positive coefficients, the numerator error is at most $2hR(2M+R)$. Apply the same tail bound at $2t$ and multiply by two for the denominator.

For fixed $b>0$ put $h=b\sqrt t$ and write $\varphi$ for the standard normal density. The leading correction is

$$
\Pr_t(|p\cdot z|\le b\sqrt t)
=\operatorname{erf}(b/\sqrt2)+2b\varphi(b)\left(\frac{b^2}{6}+\frac2{\pi^2}\right)t+O_b(t^2).
$$

Indeed the density of the scaled latitude $s=(\theta-\pi/2)/\sqrt t$ contains the factor $\sqrt{\theta(\pi-\theta)}=(\pi/2)(1-2ts^2/\pi^2+O(t^2s^4))$. The next single-leg heat coefficient is smooth in an equatorial neighborhood. The sum of the coefficients from the two legs is even across the equator. Its constant part cancels in normalization and its varying contribution starts at order $t^2s^2$. The first relative density correction after normalization is $2(1-s^2)t/\pi^2$. Gaussian tails and the exponential heat-kernel bound away from the equator allow termwise integration. The aperture itself gives $\arcsin(b\sqrt t)/\sqrt t=b+b^3t/6+O_b(t^2)$. Combining the two terms gives the formula.

<a id="mirror-arc-heat-bridge-linear-sum-condition"></a>

**How much can two linear expansions of the same [antipodal heat response](#mirror-arc-antipodal-heat-bridge-observer-window) amplify computational errors?** `MODEL` Fix total diffusion time $s>0$. For an absolutely convergent real series $\sum_j a_j$ with nonzero sum, let every term carry an independently selectable relative error of magnitude at most $\epsilon$. The largest relative output error is exactly $\epsilon\sum_j|a_j|/|\sum_j a_j|$, attained by making the additive perturbations have the same sign. This models separate termwise rounding or calibration errors. Physical preparations that correlate the errors require their own error model.

`ARGUED` The antipodal heat kernel has a spherical-harmonic expansion and a Poisson-dual expansion,

$$
\begin{aligned}
K_s(p,-p)&=\frac1{4\pi}\sum_{\ell\ge0}(2\ell+1)(-1)^\ell e^{-s\ell(\ell+1)}\\
&=\frac{\sqrt\pi\,e^{s/4}}{4s^{3/2}}
  \sum_{j\ge0}(-1)^j(2j+1)e^{-(2j+1)^2\pi^2/(4s)} .
\end{aligned}
$$

The first uses multiplicity $2\ell+1$ and antipodal parity. For the second define the half-integer sum $\Theta(t)=\sum_{n\in\mathbb Z}e^{-s(n+1/2)^2}e^{i(n+1/2)t}$. The spectral expression is $-e^{s/4}\Theta'(\pi)/(4\pi)$. Poisson summation gives $\Theta(t)=\sqrt{\pi/s}\sum_{k\in\mathbb Z}(-1)^k e^{-(t-2\pi k)^2/(4s)}$. Differentiate at $\pi$ and pair $k=-j$ with $k=1+j$ to obtain the second line. Both formulas give the same value at every $s>0$.

Taking absolute values in the first sum gives the diagonal kernel $K_s(p,p)\sim1/(4\pi s)$. Thus its short-time amplification factor is

$$
\frac{K_s(p,p)}{K_s(p,-p)}\sim\frac{\sqrt s}{\pi^{3/2}}e^{\pi^2/(4s)} .
$$

After removing the common prefactor in the dual sum, the second term has magnitude $3e^{-2\pi^2/s}$ relative to the first. The remaining terms start at $5e^{-6\pi^2/s}$. With the common prefactor treated as exact, the dual amplification is $1+6e^{-2\pi^2/s}+O(e^{-4\pi^2/s})$. At $s=1/5$ the kernel is approximately $0.0000228450053$ and the first termwise readout has amplification about $18626$. The travel time, endpoints and kernel agree in both calculations. Which quantities the instrument perturbs independently accounts for the difference.

<a id="mirror-arc-heat-bridge-tilted-endpoint-window"></a>

**Near the antipode, on what scale do distinct meridians begin to receive different path weights?** `MODEL` Fix the starting point at the north pole $p$ in the [spherical heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window). Move the south endpoint toward the north along azimuth $\phi=0$ by an angle $\delta=\kappa t$, with $\kappa\ge0$ fixed and diffusion time $t$ on each leg. Keep the north-referenced midpoint coordinates $\theta,\phi$. This changes the physical endpoint. Rotating only the azimuth scale with both poles fixed preserves the original uniform azimuth law.

`ARGUED` As $t\downarrow0$, the midpoint variables $s=(\theta-\pi/2)/\sqrt t$ and $\phi$ converge jointly to independent variables. The first is standard normal and the second has density on $[0,2\pi)$ given by

$$
\frac{\exp(h\cos\phi)}{\int_0^{2\pi}\exp(h\cos v)\,dv},\qquad h=\pi\kappa/4.
$$

Indeed, the second-leg distance $r$ satisfies $\cos r=-\cos\theta\cos\delta+\sin\theta\sin\delta\cos\phi$. In a fixed equatorial neighborhood this gives $r=\pi-\theta-\delta\cos\phi+O(\delta^2)$ uniformly in $\theta,\phi$. Relative to the antipodal experiment the heat-kernel product gains $(\pi-\theta)\delta\cos\phi/(2t)+O(\delta^2/t)$ in its exponent, while the ratio of the local volume factors tends to one. Substitute $\theta=\pi/2+\sqrt t\,s$. The added exponent tends to $h\cos\phi$ for bounded $s$. It remains uniformly bounded throughout the equatorial neighborhood, so the Gaussian tail bound still applies to the integral. The action gap outside the neighborhood stays positive under the small endpoint displacement. Normalization now gives the joint distribution.

Take equally narrow windows centered at the forward and backward azimuths. First take the short-time limit above and then shrink their common width to zero. The forward-to-backward window probability ratio tends to $e^{2h}$. For example, choosing $\delta=(2\log3/\pi)t$ gives ratio three while the transverse fluctuation scale remains $\sqrt t$. Endpoint changes of order $t$ can therefore redistribute azimuthal weight substantially while the typical midpoint latitude displacement is of order $\sqrt t$.

<a id="mirror-arc-heat-bridge-mesh-clock-and-length"></a>

**With the duration fixed, what length do we read when every interval is cut in half again?** `MODEL` Fix the total diffusion time $T$ on the [pole-to-pole heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window), and take $N=2^k$ equal intervals of length $\delta=T/N$. Measure the three-dimensional chords $d_j=|X_{j\delta}-X_{(j-1)\delta}|$ between successive observations. Put $L_N=\sum_j d_j$ and $V_N=\sum_j d_j^2$. Use the unit sphere and generator $\Delta$. Repeated composition by the heat semigroup gives the same endpoint kernel at every mesh.

`ARGUED` Almost surely along the dyadic meshes,

$$
\frac{L_N}{\sqrt N}\longrightarrow\sqrt{\pi T},\qquad V_N\longrightarrow4T .
$$

First leave the endpoint free. Spherical symmetry makes the conditional law of a step's scalar chord length independent of its starting position. The chord lengths at a fixed step size are therefore independent and identically distributed. For a single chord $D$ let $z=1-D^2/2$. The first two zonal harmonics give $\mathbb Ez=e^{-2\delta}$ and $\mathbb Ez^2=(1+2e^{-6\delta})/3$. Thus $\mathbb ED^2=4\delta+O(\delta^2)$ and $\mathbb ED^4=O(\delta^2)$. The short-time tangent Gaussian for displacement divided by $\sqrt\delta$ has variance two per coordinate, giving $\mathbb ED/\sqrt\delta\to\sqrt\pi$ by the second-moment bound. The variances of the two normalized readings above are both $O_T(1/N)$. Chebyshev and Borel–Cantelli give the limits along $N=2^k$. The first half of the bridge is absolutely continuous with respect to the diffusion from its starting pole. The reversed second half has the same property at the other pole. Adding the two half-interval results proves the claims. [Spherical Brownian motion and its projected diffusion equation](https://arxiv.org/abs/1806.00266)

A constant-speed meridian of the same duration has $d_j=2\sin(\pi/(2N))$, hence $L_N\to\pi$ and $V_N\to0$. The heat bridge almost surely has infinite curve length and a fixed squared-displacement reading $4T$. On this compact space, integrating over the intermediate point gives a precise equality between one propagation and two successive propagations. A comparison of geometric lengths or physical clock rates requires its own observable.

## Observer axes and rational angular quadrature

The observation axis fixes the coordinate read at a node. In rational angular quadrature that readout enters a polynomial coefficient.

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**Which value enters the middle elementary symmetric sum?** `MODEL` For $2d$ inputs, sum the products of the reported values over subsets of exactly $d$ indices. For rational-frame quadrature, the coefficient of $z^d$ in $\prod_{j=1}^{2d}(z-z_j)$ is $(-1)^d$ times this sum, with $z_j=1+4u_j$. For $d=1$ the inputs $0$ and $1$ give coefficient $-(1+5)=-6$.

At each selected index $j$, the observer reads $u_j$ and supplies $1+4u_j$ to the product. Over the integers, inputs $0$ and $1$ give $1$ and $5$, respectively. If the observer instead reports zero on every input, take $d=1$. The two singleton subsets then contribute $0+0=0$. This example shows how the middle coefficient depends on the node readout. [Lean registration of the observer readout](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)

## Two observation windows on transported heat paths

Condition the bridge between antipodes at an intermediate time, lift its phase, and then compare two windows. The measured overlaps determine which offsets can be recovered.

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**If two octant azimuth windows open successively on one path, is the second cut equivalent to an independent draw?** `MODEL` Start the [antipodal heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) at the north pole and end it at the south pole. Give it total diffusion time $T$ and generator $\Delta$. Observe at fixed times $\lambda T,\mu T$ with $0<\lambda<\mu<1$. Write the respective north-referenced coordinates as $(\theta_1,\phi_1),(\theta_2,\phi_2)$. Use the meridian planes $x=0$ and $y=0$, accepting $x,y>0$ and allowing either sign of $z$. This selects a common azimuth sector of width $\pi/2$. [The three cutting planes of §30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46) By the heat semigroup the joint area density of the observation points is proportional to the product of three leg kernels. Polar rotations make $\phi_1$ exactly uniform and independent of both colatitudes and the relative azimuth $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$.

`ARGUED` Set $a=\pi\lambda,\ b=\pi\mu$. As $T\downarrow0$, the two observations concentrate on a single constant-speed meridian, near colatitudes $a,b$. More precisely, divide each of $\theta_1-a,\theta_2-b,\Delta\phi$ by $\sqrt T$. The limit is centered Gaussian. The first two readings have covariance $2(\min(u,v)-uv)$ at $u,v\in\{\lambda,\mu\}$. The third is independent of them and has variance

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

To check the constant, the middle distance $r$ satisfies $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$. The quadratic coefficient of the relative angle in $r^2$ is therefore $(b-a)\sin a\sin b/\sin(b-a)$. Multiply by the middle heat exponent coefficient $1/[4T(\mu-\lambda)]$ to recover the stated variance. With colatitude deviations $\sqrt T\,x,\sqrt T\,y$ the three legs give the radial quadratic term $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$, yielding the covariance above. All three minimizing subarcs lie off their respective cut loci. The heat prefactors are smooth in a tube about the minimizing family, and a closed set away from it has a positive energy gap. These expansions therefore determine the normalized limit.

For $\lambda=1/3,\ \mu=2/3$, the scaled relative azimuth has limiting variance $4/(\pi\sqrt3)$. If both windows accept the same quarter sector, the probability of passing both tends to $1/4$. Sampling each observation on a separately prepared independent bridge gives the product $1/16$ at every $T>0$. This protocol measures the memory of path direction retained across two cuts.

<a id="mirror-arc-heat-bridge-hopf-equator-charge"></a>

**With the midpoint and its azimuth fixed on the equator, how much spinor coherence survives the passage from pole to equator and equator to opposite pole?** `MODEL` Use the [north-to-south Hopf transport](#mirror-arc-heat-bridge-hopf-window-moments). Let $F_m(t,\theta)$ be the conditional moment of the meridian-relative phase $D$ to order $m$, using the continuous version given by transition densities for $0<\theta<\pi$. Each leg takes diffusion time $t$ for the generator $\Delta$ on the unit sphere. The north meridian section has connection $A_N=\sin^2(\theta/2)\,d\phi$. At fiber frequency $m$ the horizontal heat operator acting on the axisymmetric kernel from the north pole reduces to

$$
L_m=\partial_\theta^2+\cot\theta\,\partial_\theta-\frac{m^2}{4}\tan^2(\theta/2).
$$

Let $k_m(t,r)$ denote its kernel from the north pole with respect to spherical area. Then $k_0$ is the ordinary spherical heat kernel. Reading the second leg backwards in the south gauge gives the same potential at distance $\pi-\theta$. The meridian factor from the change of gauge has already been removed in $D=Ue^{-i\phi}$. The two legs are independent given their midpoint and the radial kernels are real. Hence

$$
F_m(t,\theta)=
\frac{k_m(t,\theta) k_m(t,\pi-\theta)}{k_0(t,\theta)k_0(t,\pi-\theta)}.
$$

By Feynman–Kac each leg ratio is the bridge average of the exponential of minus the integrated killing potential. Each factor lies strictly between zero and one for $m\ne0$ at positive time.

`ARGUED` The shortest arc from either pole to the equatorial midpoint is unique. The first transport correction to the heat kernel ratio is a loss of $t$ times the mean potential along that constant-speed arc. At general polar distance $r<\pi$ the mean is $\frac{m^2}{4}\int_0^1\tan^2(ur/2)\,du=\frac{m^2}{4}(2\tan(r/2)/r-1)$. Setting $r=\pi/2$ and composing the legs gives, for fixed $m$,

$$
F_m(t,\pi/2)=1-\frac{m^2}{2}\left(\frac4\pi-1\right)t+O_m(t^2).
$$

The monopole harmonics give a spectral check. With $a=|m|$, term $n$ of the zonal kernel is

$$
\frac{2n+a+1}{4\pi}e^{-t[n(n+a+1)+a/2]}\cos^a(r/2)P_n^{(0,a)}(\cos r),
$$

with $P_n^{(0,a)}(1)=1$. At $t=1/16$ the equatorial first and second moments are approximately $0.99091274546$ and $0.96415585159$. A smooth constant-speed meridian with the same poles, midpoint and leg durations gives $D=1$, so both moments equal one. In the model the ensemble average at either harmonic distinguishes these two preparations. An instrument implementing this comparison requires a shared phase reference and a phase-sensitive detection protocol. Interpreting the result as a clock reading also requires clock dynamics. [Construction of the monopole harmonics](https://www.sciencedirect.com/science/article/pii/0550321376901437)

<a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a>

**If a zero fixes the equatorial midpoint azimuth, which prime signal survives four observation directions separated by right angles?** `MODEL` Start at the north pole and end at the south pole, with diffusion time $t>0$ per leg. The [equatorial transport](#mirror-arc-heat-bridge-hopf-equator-charge) gives $F_m=F_m(t,\pi/2)$. Fix integers $n\ge2$ and $m\ge1$. For each positive zero ordinate $\gamma$, prepare the midpoint azimuth $\phi_\gamma=\gamma\log n\bmod 2\pi$ and read $\operatorname{Re}(U^m)$ from the conditional heat bridge. Averaging with its conjugate ordinate gives the same real reading. Count each pair once at its positive ordinate with analytic multiplicity. If four equally weighted preparations use $\phi_\gamma+j\pi/2$ for $j=0,1,2,3$, the expected reading on each row is

$$
{\bf1}_{4\mid m}\,F_m\cos(m\gamma\log n).
$$

This follows by summing four roots of unity. A single preparation replaces the indicator by one.

`ARGUED` Use the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and set $x=n^m$ in the [fixed-frequency explicit formula in Appendix C.1](appendix-c.md). Sum the expected readings for $0<\gamma\le T$ and divide by $T$. For the four preparations the limit is

$$
-{\bf1}_{4\mid m}\,F_m\,\frac{\Lambda(n^m)}{2\pi n^{m/2}} .
$$

For $t=1/16$ and $n=2$, the single-azimuth first harmonic tends to approximately $-0.07729760$. The four-azimuth first harmonic vanishes on every row, and the fourth harmonic tends to approximately $-0.02383766$, using $\Lambda(16)=\log 2$. When $n=6$ the prime-power coefficient vanishes for every fixed positive harmonic. In this preparation experiment the explicit formula supplies the prime-power coefficient, transport along the two legs supplies $F_m$, and the choice of azimuths determines which harmonics can be observed.

<a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a>

**Can a scan of the second window recover the angle traversed between two observations?** `MODEL` In the [two cuts of a single path](#mirror-arc-heat-bridge-two-observer-cuts), let $V$ be the relative azimuth. The first azimuth is uniform and independent of $V$. Use windows of common width $w\in(0,2\pi)$ and rotate the second by $\alpha$ relative to the first. Record their joint acceptance $C_w(\alpha)$. Let $\widehat C_w(m)$ be the integral of $C_w$ against $e^{-im\alpha}d\alpha/(2\pi)$. Holding $V$ fixed and integrating over the common azimuth gives the circular autocorrelation of the sector indicator. Averaging over $V$ yields

$$
\widehat C_w(0)=(w/2\pi)^2,\qquad
\widehat C_w(m)=\frac{|1-e^{imw}|^2}{4\pi^2m^2}\,\mathbb E[e^{-imV}]\quad(m\ne0).
$$

`ARGUED` The right-angle sector $w=\pi/2$ has a positive multiplier when $4\nmid m$, a zero multiplier at nonzero multiples of four and a constant-mode multiplier of $1/16$. Two probability laws give identical scans exactly when their difference has zero Fourier coefficients at all $4\nmid m$. Their difference has zero total mass. By Fourier uniqueness the stated condition is equivalent to invariance of this signed measure under a quarter turn. The relative-angle densities $(1\pm\cos 4v)/(2\pi)$ therefore yield identical scan curves. Now choose polar axis $+k$ and equatorial boundary ray $i$. Conjugation by the [norm-five prime rotor](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ gives $qiq^{-1}=(-3i+4j)/5$. The counterclockwise width between these rays $w\in(0,\pi)$ has $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$. If $u$ were a root of unity, the rational number $u+\bar u=-6/5$ would be an algebraic integer, contrary to its nonintegrality. Thus every nonzero frequency has strictly positive window coefficient. The full scan recovers every Fourier coefficient of the relative-angle law and thereby uniquely determines that probability measure. In the example the two acceptance probabilities at $\alpha=0$ differ by $72/(625\pi^2)$, since $|1-u^4|^2=2304/625$.

This experiment also quantifies linear error propagation. Write $(1+2i)^m=A_m+iB_m$ for $m\ge1$. Then $|1-u^m|^2=4B_m^2/5^m$ with $B_m$ a nonzero integer. An absolute error of at most $\varepsilon$ in scan coefficient $m$ gives an absolute error of at most $\pi^2 m^2 5^m\varepsilon$ in the recovered path coefficient. This bounds the error for a specified harmonic. Uniqueness across all harmonics uses the complete noiseless scan.

<a id="mirror-arc-prime-zero-scan-window-overlap"></a>

**When conjugate zero ordinates set the rotation of the second window, what prime signal do two cuts detect?** `MODEL` For the [two-window azimuth scan](#mirror-arc-prime-rotor-two-window-phase-inverse), keep the path preparation fixed and set $\alpha=\gamma\log n$ in turn at each positive zero ordinate $\gamma$, for an integer $n\ge2$. Average the joint acceptances at positive and negative angles, counting each conjugate pair once with analytic multiplicity. With $N(T)$ counting $0<\gamma\le T$, subtract $N(T)(w/2\pi)^2$ from the summed readings and divide by $T$.

`ARGUED` The overlap of two fixed sectors is continuous and piecewise linear. Averaging it over the law of relative azimuth $V$ preserves its Lipschitz bound. The full scan thus meets the absolute continuity requirement of Corollary 5 of Ford and Zaharescu, using the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis). Take their frequency parameter to be $\log n/(2\pi)$. For a prime power $n=p^a$ the limiting normalized residual is

$$
-\frac{\log p}{\pi}\sum_{m\ge1}\frac{|1-e^{imw}|^2}{4\pi^2m^2}
\,\operatorname{Re}\mathbb E[e^{-imV}]\,n^{-m/2}.
$$

For $n$ with at least two distinct prime factors the limit vanishes. The prime-power coefficient at each harmonic agrees with the fixed-frequency formula of [Appendix C.1](appendix-c.md). The test-function theorem justifies taking the limit for the entire scan. [Ford and Zaharescu, Corollary 5](https://ford126.web.illinois.edu/wwwpapers/fz.pdf)

A smooth meridian gives $V=0$. With $y=n^{-1/2}$ and $\operatorname{Li}_2(z)=\sum_{m\ge1}z^m/m^2$ the prime-power limit becomes

$$
-\frac{\log p}{2\pi^3}\bigl(\operatorname{Li}_2(y)-\operatorname{Re}\operatorname{Li}_2(ye^{iw})\bigr).
$$

For $n=2$ the right-angle window $w=\pi/2$ gives approximately $-0.01133137012$, and the norm-five rotor aperture $e^{iw}=(-3+4i)/5$ gives approximately $-0.01492726152$. If the two observations use independent uniform azimuths, every joint acceptance equals its baseline fraction and the residual vanishes at every cutoff. The zeros set the scan angles in this experiment. Taking both observations on the same path changes the response.

<a id="mirror-arc-heat-bridge-two-quarter-windows-replay"></a>

**At finite time, how many paths do two identical quarter-azimuth windows pass together?** `MODEL` In the [two-meridian-cut experiment](#mirror-arc-heat-bridge-two-observer-cuts), take total duration $T$ and observe at $T/3,2T/3$. Now fix the respective colatitudes at $\pi/3,2\pi/3$ using the continuous conditional law from the joint density. The first and last heat kernels are then constant. For azimuth difference $v\in[-\pi,\pi]$, the middle central angle has cosine $x(v)=-1/4+(3/4)\cos v$. The fraction of global rotations allowing both observations through a common window of width $\pi/2$ is $w(v)=(\pi/2-|v|)_+/(2\pi)$. Its mean under the normalized weight $K_{T/3}(\arccos x(v))\,dv$ is the joint acceptance probability.

`ARGUED` Expand $4\pi K_{T/3}$ as $\sum_{\ell\ge0}(2\ell+1)e^{-(T/3)\ell(\ell+1)}P_\ell(x(v))$. Truncate at $L$ and write the result as $\sum_{m=-L}^L a_m e^{imv}$. Real symmetry gives $a_{-m}=a_m$. The Fourier coefficients of the azimuth window give the truncated joint acceptance

$$
\frac1{16}+\frac1{a_0}\sum_{m=1}^L a_m\frac{1-\cos(m\pi/2)}{\pi^2m^2}.
$$

Substitution of $-1/4+3(z+z^{-1})/8$ for $x$ gives the Laurent coefficients by the three-term recurrence. If $R$ is the sum of the positive spectral weights starting at $L+1$, then $|P_\ell(x)|\le1$ bounds the denominator error by $R$ and the numerator error by $R/16$ in this normalization, using the mean of $w$. At $T=1/4,1/16,1/64$, 500-bit ball arithmetic with respective cutoffs $64,64,256$ gives the rounded values $0.19465021488928,\ 0.22267194040862,\ 0.23637696252301$.

At short times the relative azimuth divided by $\sqrt T$ tends to a centered normal with variance $v_*=4/(\pi\sqrt3)$. With both latitudes fixed, the one-dimensional heat exponent has a positive quadratic term near zero and a positive energy gap away from zero. Its Gaussian tail bound gives convergence of the first absolute moment too. The linear slope of the window overlap gives joint acceptance $1/4-\sqrt{2v_*/\pi}\,\sqrt{T}/(2\pi)+o(\sqrt T)$. The leading loss at finite time comes from paths near the window edges.

<a id="mirror-arc-one-prime-two-origin-path-law"></a>

**Can conjugate zeros resolve the sign of a path turn using powers of a single prime $p$?** `MODEL` Use the [zero-driven two-window scan](#mirror-arc-prime-zero-scan-window-overlap). Choose the directed aperture $w$ with $e^{iw}=(-3+4i)/5$, put $b_m=|1-e^{imw}|^2/(4\pi^2m^2)>0$, and write $c_m=\mathbb E[e^{-imV}]$. Preset the second window to offset $\beta$ and take paired readings at $\beta\pm\gamma\log(p^a)$. For each fixed $a\ge1$ take the baseline-subtracted height limit and multiply by $-\pi/\log p$. The preceding formula gives the value at $y_a=p^{-a/2}$ of

$$
G_\beta(y_a)=\sum_{m\ge1} b_m\operatorname{Re}(e^{im\beta}c_m)y_a^m .
$$

`ARGUED` At each reference angle the exact limits for $a=1,2,\ldots$ determine this power series. It is analytic on the unit disk, and $y_a\to0$. Given the first $m-1$ real coefficients, subtract their polynomial from $G_\beta(y_a)$, divide by $y_a^m$ and let $a\to\infty$ to extract coefficient $m$. Use two reference angles $0,w$. The first recovers $\operatorname{Re}c_m$, and the second recovers $\cos(mw)\operatorname{Re}c_m-\sin(mw)\operatorname{Im}c_m$. Since $e^{iw}$ is not a root of unity, $\sin(mw)\ne0$ for all $m\ge1$. All the resulting circle Fourier coefficients uniquely determine the probability law of $V$.

For example, the constant turns $V=\pi/2$ and $V=-\pi/2$ give identical prime-power residuals at $\beta=0$. At $\beta=w$ their first power-series coefficients differ by $2b_1\sin w=32/(25\pi^2)$. Each exponent $a$ is held fixed for the height limit, before taking $a\to\infty$ in coefficient extraction. Reconstructing a high harmonic from finite-height readings additionally requires control of the error amplified by division by $y_a^m$.

<a id="mirror-arc-prime-aperture-connected-maximum"></a>

**Which angular window reveals the largest prime-power signal at a prescribed throughput?** `MODEL` In the smooth-meridian preparation of the [zero-driven scan](#mirror-arc-prime-zero-scan-window-overlap), let both windows use the same set $E$, a finite union of circle arcs. Normalize circle measure $\sigma$ to one and prescribe the transmitted fraction $\sigma(E)=\eta\in(0,1)$. The overlap function is still Lipschitz, so the height limit for the full scan applies at $n=p^a$. Put $y=n^{-1/2}$ and $f={\bf1}_E$. Multiplying the residual by $-\pi/\log p$ gives

$$
S_y(E)=\sum_{m\ge1}|\widehat f(m)|^2y^m
=\tfrac12\left(\int_E\int_E P_y(\theta-\phi)\,d\sigma(\theta)d\sigma(\phi)-\eta^2\right),\qquad
P_y(v)=\frac{1-y^2}{1-2y\cos v+y^2}.
$$

The second equality uses the Fourier coefficients $y^{|m|}$ of $P_y$. This Poisson kernel decreases strictly with circle distance. The circle rearrangement inequality gives $S_y(E)\le S_y(I)$ for a single arc $I$ of measure $\eta$. A connected arc thus attains the largest possible residual magnitude. [Convolution rearrangement on the circle](https://doi.org/10.1080/17476938908814351)

`ARGUED` The same throughput also permits arbitrarily small residuals. Define $E_q=\{\theta:q\theta\bmod 2\pi\in I\}$, a set of $q$ equally spaced short arcs. Its nonzero Fourier modes are multiples of $q$, with coefficient $qm$ equal to the original coefficient $m$. Hence $S_y(E_q)=S_{y^q}(I)$. The leading term is $y^q\sin^2(\pi\eta)/\pi^2$ and the remainder is $O_\eta(y^{2q})$. For $n=2,\eta=1/4$ and $q=1,4,64$, the height residuals before rescaling are approximately $-0.01133137,\ -0.00316369,\ -2.60247\times10^{-12}$, respectively. The residual stays strictly negative for each finite $q$, and all three windows have identical throughput. The arrangement of the accepted directions controls the visible size of the prime-power reading.

## Klein transport and the two-channel octant readout

On a periodic Klein strip the seam fixes the orientation change. The octant comparison also records the return of the lifted frame.

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.

<a id="mirror-arc-klein-octant-two-channel-minimality"></a>

**Can one scalar phase represent both the transverse Klein cycle and oriented Berry transport on the octant?** `MODEL` Take the transverse translation $a(x,y)=(x+1,y)$ and the glide $b(x,y)=(-x,y+1)$ from the seam example. They satisfy $bab^{-1}=a^{-1}$. Assign to $a$ in a flat unitary representation the Berry factor of the closed octant loop $e_1\to e_2\to c\to e_1$. Write $\Omega$ for signed solid angle and set $\beta=-\Omega/2$. The pole $c=e_3$ gives $\Omega=\pi/2$, and the pivot $c=[1:1:1]$ gives $\Omega=\pi/6$. Reversing the loop conjugates its phase factor. Assigning this curvature phase to the transverse translation is an additional modeling choice. [Klein seam](#mirror-arc-klein-spin-periodic-unfolding-control) · [Octant paths in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` Phases commute in a one-dimensional complex-linear unitary representation, so the translation has image $\pm1$. Each of the prescribed factors $e^{-i\pi/4}$ and $e^{-i\pi/12}$ requires at least two complex channels. Give the translation $a$ and glide $b$ the respective images
$$
 B=\operatorname{diag}(e^{i\beta},e^{-i\beta}),\qquad
 A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$
Direct multiplication gives $ABA^{-1}=B^{-1}$, $A^2=-I$, and $A^4=I$, so two dimensions suffice. Calibrating $A$ as the internal spin lift of a half-turn gives the $360^\circ$ sign after two glides and $720^\circ$ closure after four. On the covering plane the geometric action of $b^2$ translates a point vertically by two units.

For a nontrivial Riemann zero $\rho$ and an integer spectral lag $k$, put $\xi_\rho=e^{i\beta}(1-1/\rho)^k$. Classical RH gives $|\xi_\rho|=1$. Taking $B_\rho=\operatorname{diag}(\xi_\rho,\bar\xi_\rho)$ in place of $B$ preserves the inverse relation at each zero. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Take finite or countably many nonnegative weights $w_\rho$ of total mass one and write $m=\sum_\rho w_\rho\xi_\rho$. The mean matrix $\bar B=\operatorname{diag}(m,\bar m)$ has operator norm $|m|\le1$ and satisfies $A\bar B A^{-1}=\bar B^\dagger$. This conjugate equals $\bar B^{-1}$ precisely when $|m|=1$, or equivalently when all phases on the positive weight support agree. The mean is the zero matrix when $m=0$. For input $u=(u_1,u_2)$ the two separate channel intensities are $(|u_1|^2,|u_2|^2)$ at every zero. To read the transport phase, combine the first channel with a calibrated unit-amplitude reference in equal proportion. With a chosen phase offset $\alpha$, the normalized bright-port intensity is $|1+e^{-i\alpha}\xi_\rho|^2/4$. At $\alpha=0,\pi/2$ the two readings give $(1+\Re\xi_\rho)/2$ and $(1+\Im\xi_\rho)/2$ respectively. Averaging these readings with $w_\rho$ recovers the real and imaginary parts of $m$.

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**Which arm carries the self-referential phase offset when two orthogonal routes meet?** Take a unit input spinor on the positive $e_1$ ray. Let $F$ transport it along $e_1\to e_2$ and $D$ along $e_1\to m\to e_2$, using shortest gates on every edge. The loop going out along the floor and back along the detour bounds the oriented triangle $e_1,e_2,m$ of solid angle $A\ge0$. On the input ray $D^\dagger F=e^{-iA/2}$ and its conjugate $F^\dagger D=e^{+iA/2}$. Coincident floor paths, the pivot $m=[1:1:1]$ and the pole $m=e_3$ give $A/2=0,\pi/12,\pi/4$, respectively. [Rotors, local budgets and the root angle in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

By the book’s [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the Cayley value $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ has unit modulus for every nontrivial zero. Count zeros with analytic multiplicity and set $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$, with $\lambda_{-j}=\lambda_j$. Zero counting gives $\sum_\rho|\rho|^{-2}<\infty$. Since $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ and $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$, the sums converge absolutely for fixed $j$ and $\lambda_1>0$. Normalize by $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$. Conjugate pairing and cosine addition give $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$. The two-arm form averages squared norms with positive weights and its matrix has eigenvalues $1\pm |K(k)|$. [The Li zero sum](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

Use the same zero on both arms. Apply the relative offset $\delta$ and $k$ extra spectral ticks to the floor arm. The bright port reads $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$. Applying both to the detour gives $P_D=(1+K(k)\cos(\delta+A/2))/2$. Choose the detector calibration $\delta=\theta_*=\cos\theta_*$. From $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$ one obtains $K(0)=1,\ K(1)\simeq0.999196807$. For the three pivots in order, at $k=0$ the floor readings are $0.869543,0.944123,0.999464$ and the detour readings $0.869543,0.769779,0.523148$. At $k=1$ they are $0.869246,0.943766,0.999063$ and $0.869246,0.769562,0.523130$. The instrument assigns the spectral ticks. Reversing the sign of $k$ preserves $K(k)$.

The local attention model in §30.10 starts with an in-plane allocation $1/5$. Clearing a well of depth $3/5$ requires borrowing $b>2/5$, and the selected pivot's curvature cost must fit within $b$. With $b=1/2$ the experiment can pay the central pivot's $1/3$. The pole costs one. The root has zero exterior borrowing capacity. The model separately assigns the self-dual budget $\kappa^*=1/2$. The detector offset is an experimental choice. A physical time direction or gravitational effect would require dynamics and clock measurements.

## Gate order, area and Landau boundaries

Start with a signed address and its integer gate word. Compare the order of its steps, the spherical area and the resulting series under reversal and repeated frames.

<a id="mirror-arc-octant-register-rotation-obstruction"></a>

**Can an observer accept the same half of the gates after a one-third turn of the octant?** Let $R$ cyclically permute the three vertices. Since the §30.7 children are constructed by adding vertex rays, $R$ cycles the three corner symbols $0\to1\to2\to0$ and fixes the central symbol $3$ at every depth. At depth three, $333$ is the only one of the $64$ addresses fixed by this rotation. The other addresses fall into $21$ orbits of length three. An invariant binary admission set is a union of entire orbits, so its cardinality modulo three is $0$ or $1$. The integer seed $1$ of §38.18 admits exactly $32$ bilateral gates, and $32\equiv2\pmod3$. Thus every bijection from the $64$ gates to the addresses gives at least one admission decision that changes under $R$. The seed and instrument are fixed while the observed cell is rotated. [Child ordering](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [Parity criterion for the integer gate](ch03-s04-s11-composable-smoothing-windows.md)

`ARGUED` Any set $S$ of $32$ accepted addresses partially occupies at least one three-element orbit. Each such orbit contributes exactly two addresses to the symmetric difference $S\mathbin{\triangle}R S$. The sharp minimum over all bijections is two. Select ten whole orbits and two addresses from a further orbit of length three. For a concrete installation, write each quaternary digit as $2a_t+b_t$, assign $a$ to the inner trigram and $b$ to the outer one. Admission requires an even total number of digits $1,2$. Enumerate $w\in\{0,1,2,3\}^3$ and discard duplicate orbits $(w,Rw,R^2w)$. Five orbits of length three are fully admitted, sixteen admit one address each, and the fixed point $333$ is admitted. The symmetric difference for this installation has size $32$. Averaging uniformly over the three orientations gives admission probability $1$ on $16$ addresses and $1/3$ on the other $48$.

This average depends at greater depth on how the observer stores the orientation. Fix a local address admitted in one of the three views, such as $000$, and request it in each frame, carrying the integer state forward after success. If an orientation is drawn uniformly once and retained for $r$ frames, the probability of passing all frames is $1/3$. If it is drawn independently in each frame, this probability is $3^{-r}$ for $r\ge1$. The same positive one-frame readout thus gives two distinguishable multi-frame protocols.

<a id="mirror-arc-interleaved-octant-gate-domain"></a>

**What does an integer gate read on two mirror cells?** Number the three corner children in §30.7 by $0,1,2$ and the central child by $3$. `MODEL` connects the two chapters by an explicit convention. Write each successive quaternary digit as $c_t=2a_t+b_t$ and assemble the three bits of $a$ into the inner trigram and those of $b$ into the outer one, in descent order. The lines of each trigram run from bottom to top with $1$ for a solid line. The six-prime register of §38.18 assigns $2,3,5,7,11,13$ to these six bits in order. The address $312$ gives inner Li $101$ and outer Dui $110$, with register $770$. The address $321$ swaps the trigrams and gives register $546$. [Four children](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [Trigrams and register](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L428)

Let the columns of $B_w$ be the integer vertex rays of the cell with address $w$. A parent $(p,q,r)$ gives the ordered central child $(q+r,r+p,p+q)$. Write $P$ for the matrix swapping coordinates two and three, and $\sigma$ for the digit permutation interchanging $1,2$. Each of the four child matrices obeys the mirror identity, hence $B_{\sigma w}=P B_w P^\top$ by cancellation of adjacent factors $P^\top P$. The two cells are reflections on the parent sphere and subtend the same unsigned solid angle. Form the quaternion $u_a=(1+(2a_1-1)i+(2a_2-1)j+(2a_3-1)k)/2$ and similarly $u_b$. The bilateral gate acts by $H_{ab}(q)=u_a q\bar u_b$. At $q=1$ the output for $312$ is $-j$, and the output for $321$ is $+j$. In general swapping the trigrams conjugates the quaternion $H_{ab}(1)$. These two outputs give the same projective unit quaternion. A readout retaining the spin sign can distinguish them. Relating the sign to interference requires a reference arm and a transport prescription.

Suppose the observer requests one gate per frame and accepts its output whenever all four coordinates are integers. Let $m$ count central choices and $d$ be the Hamming distance between the trigrams. Digit $0$ contributes weight $1$, digits $1,2$ contribute $y$ each, and digit $3$ contributes $x$. Thus $(1+2y+x)^3$ counts the addresses by $x^m y^d$. The integer determinant of the geometric cell is $2^m$. In the gate calculation $H_{ab}(1)$ is a Hurwitz unit with real part $1-d/2$. Its coordinates are integral precisely when $d$ is even, since a Hurwitz unit has either integral coordinates or four strictly half-integral coordinates. Keep the even powers of $y$ and set $y=1$. For $m=0,1,2,3$ the admissible address counts are $13,15,3,1$.

Starting at $1$, each admissible output belongs to the eight signed coordinate units. Conjugation by $u_a$ cycles signed imaginary axes, and right multiplication by a coordinate unit permutes the coordinates with signs. From $H_{ab}(q)=(u_a q\bar u_a)H_{ab}(1)$, exactly $32$ choices are again admissible from each signed coordinate unit. Hence $32^r$ ordered gate sequences satisfy the integer test at every step of $r$ frames. Starting at $2$, each output remains twice a Hurwitz unit, so all $64^r$ sequences pass. The two seeds represent the same direction. The scale kept in the quaternion coordinate register affects the set of possible descendants. These counts range over externally requested sequences. For a fixed priority-ordered program the first executable rule determines each step.


Refine the counts by the total number $K$ of central choices and the sum $D$ of Hamming distances in $r$ frames. From seed $1$, every signed coordinate state admits the same even-distance gates. The number of ordered histories in this class is
$$
[x^K y^D]\big((1+x)^3+12(1+x)y^2\big)^r .
$$
The factor in parentheses retains the even powers of $y$ in $(1+x+2y)^3$ separately for each frame. Seed $2$ admits all gates at each frame, giving $[x^K y^D]\,(1+x+2y)^{3r}$. For example, two frames of distance one have total distance two, yet seed $1$ halts at the first frame. Filtering before multiplication excludes these paths.

<a id="mirror-arc-octant-three-view-joint-law"></a>

**How many integer gate readings must be recorded from three views of the same address?** Fix integer seed $1$ and sample a depth-three address uniformly once. Inspect whether its gate is enabled at orientations $0^\circ,120^\circ,240^\circ$ about the octant diagonal, testing each orientation from the same initial seed. Write $b_j=1$ for an enabled gate in view $j$. Split each quadtree digit into one inner and one outer trigram bit. Under the default coding the ordered readings $111,100,010,001$ occur on exactly $16$ addresses each. Each view supplies one bit, any pair supplies two, and the first two determine the third. Sequential gates that modify the seed require their own calculation. [Threefold rotation and gate admissibility](#mirror-arc-octant-register-rotation-obstruction)

Allow a separate bijection between the four digits and the four bit pairs at each layer. Let $M_i$ be the two digits whose inner and outer bits differ in layer $i$. For one uniform digit $d$, let $R$ cycle the corners and fix the center $3$. The indicators $[d\in M_i],[Rd\in M_i]$ take all four pairs once. When $M_i$ contains the center its intersection with a rotation consists of the center. When it contains two corners the intersection consists of one corner. Both sets have size two, so an intersection of size one gives one hit in each of the four cells. The third indicator satisfies
$$
[d\in M_i]\mathbin{\oplus}[Rd\in M_i]\mathbin{\oplus}[R^2d\in M_i]=[3\in M_i].
$$
A corner visits all three corners and the center is counted three times. Both cases give the parity on the right. Seed $1$ passes precisely when the total number of mismatched inner and outer bits is even. Hence for $q=\bigoplus_{i=1}^{3}[3\in M_i]$, the enable bits satisfy $b_0\oplus b_1\oplus b_2=1\oplus q$. The first two aggregate parity bits are uniform on $\{0,1\}^2$, since the three address digits are independently uniform. Each of the four allowed triples thus has probability one quarter. Changing the layer dictionaries can complement the ternary parity, while each pair of views retains all four outcomes with probability one quarter apiece.

<a id="mirror-arc-octant-address-integer-landau"></a>

**How fast do integer-admissible paths grow with depth?** Use the [encoding of a quaternary digit by two trigram bits](#mirror-arc-interleaved-octant-gate-domain). A gate can be requested independently in each frame, and every step has to pass the integer test. Give each central child a marker $t>0$. A frame containing $m$ such choices has weight $t^m$, recording the exponent in its geometric determinant $2^m$. The [parity criterion for the integer register](ch03-s04-s11-composable-smoothing-windows.md) gives two cases. All $64$ gates are admissible from a register of even coordinate sum. From an odd-sum register, precisely the gates of even Hamming distance are admissible. Each successful step preserves squared norm and hence the parity of the coordinate sum. The total one-frame weights are therefore

$$
W_{\rm even}(t)=(3+t)^3,\qquad W_{\rm odd}(t)=13+15t+3t^2+t^3.
$$

`ARGUED` Take $64^r$ as the address scale at depth $r$. Multiplying the successive frame weights along each path and summing gives $W(t)^r$, with $W$ selected by the initial register. Each coefficient is positive. In $\Re s>\log W(t)/\log64$ the sum is explicit,

$$
D_t(s)=\sum_{r\ge0} W(t)^r 64^{-rs}
     =\frac{1}{1-W(t)64^{-s}}.
$$

As the real argument approaches the convergence boundary from above, all terms add with the same sign. The derivative of the denominator at the real boundary $s=\log W(t)/\log64$ is $\log64$, giving a simple pole of the continuation with residue $1/\log64$. At $t=1$ the seeds $1$ and $2$ represent the same direction and give convergence abscissae $5/6$ and $1$, respectively. This is an explicitly summable address model of Landau's one-sided nonnegativity principle. Its coefficients count ordered admissible gate sequences with weights determined by the number of central choices. To assign these weights to spherical areas, Berry amplitudes or the spectral measure on Riemann zeros would require a formula relating the measurements.

<a id="mirror-arc-octant-area-weighted-landau-boundary"></a>

**After the local level resets, how long does the parent-space Berry area remain visible?** Use the four children of §30.7 and group three subdivisions into one frame. Extend the lab rule to any finite number of frames. Select and record a child with probability equal to its round solid angle divided by its parent's, measuring both on the original sphere. Multiplying down the address gives weight $A_h/A_0$ to a cell $h$ at frame depth $r$, where $A_0=\pi/2$. Within the selected cell compare identity transport with the positively oriented shortest-gate loop around its boundary, acting on the same input ray. The latter carries phase $-A_h/2$. Give the loop arm a relative offset $\theta_*=\cos\theta_*$ and one extra spectral tick. Under the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), average the unit phases $z_\rho=1-1/\rho$ with positive weights $(1-\Re z_\rho)/\lambda_1$, where $\lambda_j=\sum_\rho(1-\Re z_\rho^j)$. Pairing conjugates gives $K=\lambda_2/(2\lambda_1)-1\simeq0.999196807$. Count zeros with analytic multiplicity. Set $t_\rho=1-\Re z_\rho=1/(2|\rho|^2)$. Zero counting gives $\sum_\rho t_\rho=\lambda_1<\infty$, and for fixed $j$ one has $1-\Re z_\rho^j\le j^2t_\rho$. Since $\lambda_1=1+(\gamma_E-\log(4\pi))/2<1$, every $t_\rho\le\lambda_1$. Each $\Re z_\rho\ge1-\lambda_1$, giving the strict spectral bound $K\ge1-\lambda_1>0$ by positive averaging. [Li coefficients and zeta zeros](https://arxiv.org/abs/math/0404394) The instrument takes a classical average of two-arm interference intensities within individual cells. Coherently recombining different addresses would require their relative phases. [Integer subdivision rule](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

$$
F_r=\sum_{|h|=3r}\frac{A_h}{A_0}\,\frac{1+K\cos(\theta_*-A_h/2)}2,\qquad
P_\infty=\frac{1+K\cos\theta_*}2 .
$$

The native recursion takes primitive representatives of edge sums. The three columns remain distinct and nonzero modulo two, so every edge sum has an odd coordinate. Any common divisor of the edge sum divides the parent determinant, whose absolute value is a power of two. The edge sum is therefore primitive and the next column heights are the sums of the unreduced heights. [Induction in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

Normalize each integer vertex ray onto the plane $x+y+z=1$. Write $a,b,c>0$ for the coordinate sums of the original columns. Relative to the root, the planar area of the triangle is $|\det B|/(abc)$. The corner retaining the first column takes fraction $bc/((a+b)(a+c))$ of its parent's area, with cyclic formulas at the other corners. The central triangle takes $2abc/((a+b)(b+c)(c+a))\le1/4$. At depth $n$ the ratio of largest to smallest column height is at most $n+1$. It starts at one. A corner retaining height $a$ has new heights $a,a+b,a+c$, increasing the ratio by at most one. The central child uses the three pair sums, whose ratio is at most the previous ratio. Each next corner thus takes at most $((n+1)/(n+2))^2$ of its parent, and the same bound holds at the center. Multiplication bounds every depth-$n$ planar area by $(n+1)^{-2}$ times the root area. Repeatedly retaining one original corner attains equality.

Radial projection from the plane to the unit sphere has area Jacobian $1/(\sqrt3\|x\|^3)$, between $1/\sqrt3$ and $3$. The planar root area is $\sqrt3/2$. All cells satisfy $A_h\le3\sqrt3/(2(n+1)^2)$, and the repeated corner satisfies $A_h\ge1/(2(n+1)^2)$. A cell's excess over $P_\infty$ is $K\sin(\theta_*-A_h/4)\sin(A_h/4)>0$. Keeping the repeated corner and using $\sin(A_h/4)\ge A_h/(2\pi)$ gives the lower bound below. Using $\sin(A_h/4)\le A_h/4$ and summing the unit total weight gives the upper bound. With $e_r=F_r-P_\infty$ and $n=3r$,

$$
\frac{K\sin(\theta_*-\pi/8)}{4\pi^2(n+1)^4}\le e_r\le
\frac{3\sqrt3K}{8(n+1)^2}.
$$

Choose the address-count scale $64^r$ and set $H(s)=\sum_{r\ge0}F_r64^{-rs}$. Subtract $P_\infty/(1-64^{-s})$ on $\Re s>0$. The remaining series $E(s)=\sum e_r64^{-rs}$ converges absolutely and uniformly on the closed right half-plane, giving a continuous boundary value. Along the real axis $\sigma H(\sigma)\to P_\infty/\log64$ as $\sigma\downarrow0$. The one-sided lower bound gives $-E'''(\sigma)=(\log64)^3\sum r^3e_r64^{-r\sigma}\to+\infty$. A meromorphic continuation of $E$ to a neighborhood of zero would have a removable singularity there by boundedness along the positive real axis, contradicting divergence of the third derivative. This area-weighted detector thus retains a real boundary singularity after the explicit radial leading term has been removed. Floating-point enumeration over $1,64,4096,262144$ cells gives $F_0=0.999063,\ F_1=0.874207,\ F_2=0.869490,\ F_3=0.869281$. The limiting value is $P_\infty\simeq0.869246$.

<a id="mirror-arc-parent-berry-swapped-central-corner-blocks"></a>

**Which observations retain the order of a corner block and a central block?** `MODEL` Use three subdivisions per frame. Send the high and low bits of each quaternary digit to the inner and outer trigrams, respectively. Take the corner frame $000$ and the central frame $333$. Their bilateral actions are $\bar u q u$ and $u q\bar u$ with $u=(1+i+j+k)/2$. These opposite conjugations cyclically permute the three imaginary coordinate axes, so both are executable on every integer quaternion. Compare $r$ corner frames followed by $r$ central frames with the reverse order. Both endpoint operators are the identity on every input. Seed $1$ also gives the same reading $1$ in every frame. [Vertex-ray recursion](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [Trigrams and bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L396)

Travel round the three terminal vertices by short great-circle edges on the parent sphere. The magnitude $\phi$ of the spin-half Berry phase is half the solid angle. Put $n=3r$ and let $J$ be the three-by-three matrix of ones. The two vertex transformations are
$$
A_n=I+n e_1(e_2+e_3)^\top,\qquad C_n=(2^n/3)J+(-1)^n(I-J/3).
$$
The cumulative matrices in the two orders are $A_nC_n$ and $C_nA_n$, both of determinant $2^n$. Put $N_i=\|v_i\|$ for their ordered columns $v_i$. The half-solid-angle formula gives $\tan\phi=2^n/(N_1N_2N_3+\sum_{\rm cyc}(v_i\cdot v_j)N_k)$. At $r=1$ the corner-first columns $(20,3,3),(18,2,3),(18,3,2)$ give $\phi=0.00029061649\ldots$ radians. The center-first columns $(2,3,3),(9,11,12),(9,12,11)$ give $0.00123501242\ldots$ radians. Carrying the ordered matrix or its Gram matrix through the local resets recovers the phase in the parent metric.

`ARGUED` Each column of $A_n C_n$ is $(2^n/3)(1+2n,1,1)^\top+O(n)$. In $C_n A_n$ the first column is $(2^n/3)(1,1,1)^\top+O(1)$ and the other two are $(n+1)(2^n/3)(1,1,1)^\top+O(n)$. Within either triple all pairwise unit dot products tend to one, making the half-solid-angle denominator asymptotic to $4N_1N_2N_3$. Since $\arctan x\sim x$, the two orders give
$$
\phi_{AC,r}\sim\frac{2^{-6r}}{32r^3},\qquad
\phi_{CA,r}\sim\frac{\sqrt3\,2^{-6r}}{12r^2}.
$$

Choose the depth scale $2^r$ and define $F(s)=\sum_{r\ge1}\phi_r2^{-rs}$ for each order. Both positive series have convergence abscissa $-6$ and converge at the real boundary itself. Each differentiation multiplies the coefficient by $-r\log2$. With the corner first, $F'$ has a finite limit at the boundary approached from the right and $F''$ tends to positive infinity. With the center first, $F'$ already tends to negative infinity. Both first divergences are logarithmic. The corresponding terms at the boundary are asymptotic up to a constant factor to $1/r$, and $\sum_{r\ge1}2^{-r\epsilon}/r=-\log(1-2^{-\epsilon})$ for $\epsilon>0$. In this example of one-sided positivity the first divergent derivative records the order. The phase measures transport around the final cell, and the depth scale for the derivative counts the pairs of frames.

<a id="mirror-arc-pell-landau-octant-spin-root"></a>

**What can the counter record when reflux returns to the starting scale?** `MODEL` Take the §30.9 Spectre counts $(S_0,M_0)=(1,0)$ and update them to $(7S+6M,S+M)$ at each generation. The eight Chair44 child addresses assign generation $j$ the comparison scale $8^j$. At fixed $j$, couple a positive-meridian scale ray to the two real embeddings of a number field and a return register. Write $u=4+\sqrt{15}$ and start at $(R_j,u^j)$ with $R_j=[1:8^j:0:0]$. Swap the first two homogeneous coordinates at the throat and apply field conjugation to the embedded value. This gives $([8^j:1:0:0],u^{-j})$. Copy the return weight $E_j=u^{-j}$ into the register and repeat the swap and conjugation. The ray and embedded value return to $(R_j,u^j)$ with the generation label $j$ fixed. Upon return the counter multiplies the registered weight by the bright-port reading. The Klein glide reverses the transverse cycle, and the real throat operator of §30.8 closes after two swaps on this meridian. [Klein seam](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L136-L142) · [Meridian reflux](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L323-L337) · [Substitution rules in §30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)

`ARGUED` Set $X_j=S_j-3M_j$ and $u=4+\sqrt{15}$. The recurrence gives $X_j+\sqrt{15}M_j=u^j$ and the conjugate residual $E_j=X_j-\sqrt{15}M_j=u^{-j}>0$. Their product is one. More generally, for nonzero $\delta=X-\sqrt{15}M$ with $X,M\in\mathbb Z$, divisibility by a positive integer $d$ in the ring of integers of this quadratic field implies

$$
d^2\mid N(\delta),\qquad d^2\le |X-\sqrt{15}M|\,|X+\sqrt{15}M|.
$$

The quotient has nonzero integer norm. A conjugate size bound together with sufficiently strong divisibility can thus force an error to be exactly zero. Here $N(E_j)=1$ forces $d=1$. This exhibits the proof method of comparing a finite-place divisibility lower bound with an Archimedean size upper bound. [Upstream divisibility and conjugate-bound statements](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/New/Columns/LocalStatement.lean)

Use the same central pivot $m=[1:1:1]$ and a unit input spinor $\psi$ on the positive $e_1$ ray for every return. Let $F:e_1\to e_2$ be the floor transport and $D:e_1\to m\to e_2$ the fixed coherent reference transport. Orient the loop as $e_1\to e_2\to m\to e_1$, so $\langle D\psi,F\psi\rangle=e^{i\beta}$ with $\beta=-\pi/12$. Under the §30.10 attention rule, borrowing $b=1/2$ gives $1/5+b>3/5$ and covers the central pivot cost $1/3$. For every generation fix the detector offset $\delta=\theta_*=\cos\theta_*$ and the extra spectral lag $k=1$, both on the floor arm. For each increment in generation apply one active $360^\circ$ spin rotation $-I$ on the floor arm alone. The preparation at generation $j$ thus carries $(-I)^j$, and two rotations give $+I$. Keep the coherent reference preparation fixed and calibrate all other relative phases. This active single-arm control is independent of the scale swaps. [Two-arm octant readout](#mirror-arc-octant-attention-li-positive-readout)

Classical RH as cited in this book gives $|z_\rho|=1$ for $z_\rho=1-1/\rho$ at every nontrivial zero. Use the same zero on both arms of each trial, count multiplicities, and weight conjugate pairs by the normalized nonnegative weights $w_\rho=(1-\Re z_\rho)/\sum_\sigma(1-\Re z_\sigma)$. Then $K(k)=\sum w_\rho z_\rho^k$ is real with $|K(k)|\le1$. Put $C=K(k)\cos(\delta+\beta)$. On return the bright-port probability and its weighted reading are
$$
P_j=\tfrac14\sum_\rho w_\rho\|D\psi+(-1)^j e^{i\delta}z_\rho^k F\psi\|^2
=\tfrac12(1+(-1)^jC),\qquad E_jP_j.
$$
For example, $P_j\simeq0.943766$ at even generations and $P_j\simeq0.056234$ at odd generations. Put $v=u^{-1}8^{-s}$. For $|v|<1$ the two terms below sum the constant and alternating contributions. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\sum_{j\ge0}E_jP_j\,8^{-js}
=\frac{1}{2(1-v)}+\frac{C}{2(1+v)}.
$$

In this weighting model the real convergence boundary $s_0=-\log u/\log 8$ is a simple pole of residue $1/(2\log 8)$. Reading the signed port difference $2P_j-1$ gives the weighted series $C/(1+v)$, regular at $s_0$. Direct summation exhibits how the one-sided port retains a real boundary singularity. The attention budget specifies which route the model in §30.10 admits. A link from the counter to time gravity or antigravity is a further experimental hypothesis requiring independent dynamics and clock measurements. [Upstream one-sided Landau lemma](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.lean)

<a id="mirror-arc-gate-round-address-Landau"></a>

**How much of the original sphere do the executable gate histories occupy?** Start from integer seed $1$. Use the [interleaved digit assignment](#mirror-arc-interleaved-octant-gate-domain), requesting a gate externally each frame and carrying its integral quaternion output forward upon acceptance. At $r$ frames there are $32^r$ accepted histories. After sampling a recorded cell, measure the bright port $P(A)=(1+K\cos(\theta_*-A/2))/2$, where $A$ is the cell solid angle on the original unit sphere. The positively oriented shortest-edge loop carries one extra zero tick and the relative offset $\theta_*=\cos\theta_*$ against identity transport. In the [calibrated two-arm readout](#mirror-arc-octant-attention-li-positive-readout), the kernel $0<K<1$ uses the registered [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and Li weights. Since $0<A\le\pi/2$ and $0<\theta_*<1$, the port satisfies $1/2\le P(A)\le1$. Distinct addresses are recorded separately.

For the same accepted set $\mathcal H_r$ define $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$, the joint probability of acceptance and a bright reading under uniform address sampling. Choosing a direction uniformly on the root octant gives the corresponding $V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$. Ambiguity on shared edges has zero area. The first experiment gives $2^{-r-1}\le U_r\le2^{-r}$. In the second experiment the single history consisting of $r$ copies of $000$ contributes positive mass. Its two rotors agree, so this gate returns the unit seed after each frame. With $n=3r$, its original rays are $e_1,ne_1+e_2,ne_1+e_3$ with determinant one. The solid-angle formula for a shortest-edge triangle gives
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
Hence $1\ge V_r\ge A_{3r}/\pi$. At three frames there are $32768$ admissible histories. Enumeration gives $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$. The two experiments give close numerical results over the first three frames. [Spherical recursion in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

Use the same Dirichlet scale $64^r$ for both instruments. Comparison with two geometric series puts the real abscissa of convergence of $\sum_r U_r64^{-rs}$ at $-1/6$. For $\sum_r V_r64^{-rs}$ the upper bound $V_r\le1$ gives absolute convergence on $\Re s>0$. The single corner supplies a polynomial lower bound, so the terms fail to approach zero at every real $s<0$. The real abscissa is exactly zero. For $\sigma>0$ the negative derivative is $(\log64)\sum_r rV_r64^{-r\sigma}$. It tends to positive infinity as $\sigma\downarrow0$ because the repeated corner alone supplies a harmonic lower bound. This argument leaves convergence of $\sum V_r$ at the boundary open. The two experiments share the same divisibility rules, input state and phase calibration. They assign different probability masses to a recorded address.

<a id="mirror-arc-octant-reversed-loop-average"></a>

**What can the detector recover by tracing the same cell boundary in both directions?** In the [parent-sphere area sampling experiment](#mirror-arc-octant-area-weighted-landau-boundary), keep the spectral lag $k=1$ and relative bias $\theta_*$ fixed. Reverse only the loop orientation between two independent intensity measurements. Denote their bright ports by $P_-$ and $P_+$, with Berry phases $-A/2$ and $+A/2$, respectively. The mean and difference give
$$
(P_-+P_+)/2=(1+K\cos\theta_*\cos(A/2))/2,\qquad
P_--P_+=K\sin\theta_*\,\sin(A/2).
$$
At the root octant $A=\pi/2$ the two readings are approximately $0.999063$ and $0.523130$. Recording each measurement preserves the sign available from their difference. Keeping only the arithmetic mean leaves a deficit below the zero-area limit $P_\infty$ equal to $K\cos\theta_*\sin^2(A/4)$. Its first nonzero area term is quadratic.

Write $d_r$ for this deficit averaged by parent-sphere area and $n=3r$. Every cell satisfies $A\le3\sqrt3/(2(n+1)^2)$ and the repeatedly retained corner satisfies $A\ge1/(2(n+1)^2)$. Keep the latter with its weight $2A/\pi$ in the lower bound. Using $A/(2\pi)\le\sin(A/4)\le A/4$ gives
$$
\frac{K\cos\theta_*}{16\pi^3(n+1)^6}\le d_r\le\frac{27K\cos\theta_*}{64(n+1)^4}.
$$
The chosen calibration has $K\cos\theta_*>0$. Consequently $\sum d_r64^{-rs}$ and its first two derivatives are continuous on the closed right half-plane. Its fifth derivative tends to minus infinity on approach to zero along the positive real axis, since $\sum r^5d_r$ diverges. Boundary regularity of the third and fourth derivatives remains to be determined. Enumerating all $262144$ cells at three frames gives a forward excess of about $3.56\times10^{-5}$ over $P_\infty$ and an orientation-averaged deficit of about $3.56\times10^{-8}$. Both measurements use the same paths and sampling law. They differ in how the directional intensities are recorded.
