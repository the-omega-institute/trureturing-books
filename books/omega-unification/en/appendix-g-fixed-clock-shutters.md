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

<a id="separation-loss-with-fixed-shutters"></a>

<a id="fixed-time-observations-with-shutters-and-bridges"></a>

Fix the observation time. The following experiments compare a window crossing, a transported phase and a returning frame. Each records a different quantity.

## Midpoint and two-window probabilities

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**If two octant azimuth windows open successively on one path, is the second cut equivalent to an independent draw?** `MODEL` Start the [antipodal heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) at the north pole and end it at the south pole. Give it total diffusion time $T$ and generator $\Delta$. Observe at fixed times $\lambda T,\mu T$ with $0<\lambda<\mu<1$. Write the respective north-referenced coordinates as $(\theta_1,\phi_1),(\theta_2,\phi_2)$. Use the meridian planes $x=0$ and $y=0$, accepting $x,y>0$ and allowing either sign of $z$. This selects a common azimuth sector of width $\pi/2$. [The three cutting planes of §30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46) By the heat semigroup the joint area density of the observation points is proportional to the product of three leg kernels. Polar rotations make $\phi_1$ exactly uniform and independent of both colatitudes and the relative azimuth $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$.

`ARGUED` Set $a=\pi\lambda,\ b=\pi\mu$. As $T\downarrow0$, the two observations concentrate on a single constant-speed meridian, near colatitudes $a,b$. More precisely, divide each of $\theta_1-a,\theta_2-b,\Delta\phi$ by $\sqrt T$. The limit is centered Gaussian. The first two readings have covariance $2(\min(u,v)-uv)$ at $u,v\in\{\lambda,\mu\}$. The third is independent of them and has variance

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

To check the constant, the middle distance $r$ satisfies $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$. The quadratic coefficient of the relative angle in $r^2$ is therefore $(b-a)\sin a\sin b/\sin(b-a)$. Multiply by the middle heat exponent coefficient $1/[4T(\mu-\lambda)]$ to recover the stated variance. With colatitude deviations $\sqrt T\,x,\sqrt T\,y$ the three legs give the radial quadratic term $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$, yielding the covariance above. All three minimizing subarcs lie off their respective cut loci. The heat prefactors are smooth in a tube about the minimizing family, and a closed set away from it has a positive energy gap. These expansions therefore determine the normalized limit.

For $\lambda=1/3,\ \mu=2/3$, the scaled relative azimuth has limiting variance $4/(\pi\sqrt3)$. If both windows accept the same quarter sector, the probability of passing both tends to $1/4$. Sampling each observation on a separately prepared independent bridge gives the product $1/16$ at every $T>0$. This protocol measures the memory of path direction retained across two cuts.

## Hopf phase at a fixed time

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

<a id="mirror-arc-heat-bridge-hopf-random-variance"></a>

**Once the equatorial midpoint is fixed, can one variance describe the phase noise on both legs?** `ARGUED` For the [equatorial reading](#mirror-arc-heat-bridge-hopf-equator-charge), view each leg from its own pole by reversing the second leg. Let $r_1(s),r_2(s)$ be the independent colatitude paths for $0\le s\le t$. Put

$$
Q=\frac14\sum_{j=1}^2\int_0^t\tan^2(r_j(s)/2)\,ds .
$$

Each leg ends at the prescribed equatorial point and almost surely avoids the antipode of its starting pole. Continuity then gives finite $Q$ on that path. Radial Feynman–Kac gives $F_m=\mathbb E e^{-m^2Q}$ for all integral harmonics. With $Z$ standard normal and independent of $Q$, the circle variables $\exp(i\sqrt{2Q}\,Z)$ and the meridian-relative phase $D$ have the same Fourier coefficients at every integer and therefore the same law.

At positive time the bridge gives positive probability to tubes about the constant-speed meridian and to tubes about paths spending part of the time at a larger colatitude. The two tubes can be kept away from the opposite pole and chosen to give disjoint ranges of $Q$. Thus $e^{-Q}$ is nonconstant. Strict Jensen applied to its fourth power gives $F_1^4<F_2<F_1$. At $t=1/16$, for example, $F_2-F_1^4\approx0.00001239539$. A wrapped Gaussian of fixed variance would give $F_2=F_1^4$, so two harmonics can detect this variation along the paths.

As $t\downarrow0$, the endpoints of each leg lie off one another's cut locus. After rescaling $u=s/t$, each bridge concentrates on its unique constant-speed minimizing arc, giving $r_j(tu)=\pi u/2+o_{\mathbb P}(1)$ uniformly in $u\in[0,1]$. It follows that $2Q/t$ converges in probability to $\int_0^1\tan^2(\pi u/4)\,du=4/\pi-1$. Using the circle law above, the principal argument of $D$ divided by $\sqrt t$ converges in distribution to a centered normal of variance $4/\pi-1$. This scaling quantifies transport-phase precision at identical endpoints, duration and observation slice. [Concentration of conditioned diffusions away from the cut locus](https://arxiv.org/abs/1505.03464)

## Orientation on the periodic Klein strip

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.

<a id="mirror-arc-klein-heat-loop-orientation-window"></a>

**Can an observer distinguish odd from even glide parity on paths conditioned to close at a prescribed time?** `MODEL` Take the flat quotient used for the periodic stripe experiment with reflected tiles in §30.9. Its generators $g(x,y)=(x+L,-y)$ and $h(x,y)=(x,y+H)$, with $L,H>0$, satisfy the Klein relation $ghg^{-1}=h^{-1}$ of §30.8. Start a diffusion of generator $\Delta$ at $(0,y)$ on the quotient, condition it to return there at time $t>0$, and parallel transport an oriented orthonormal frame. Its plane lift ends at $(mL,(-1)^m y+nH)$, and the returned orientation is $(-1)^m$. This uses the flat stripe matching rule. [Periods, seams and spinor readings](#mirror-arc-klein-spin-periodic-unfolding-control)

`ARGUED` Write $A_j=\sum_{m\equiv j\bmod 2}\exp[-(mL)^2/(4t)]$ and $B(s)=\sum_{n\in\mathbb Z}\exp[-(nH-s)^2/(4t)]$. Sum the planar Gaussian heat kernel over deck images and normalize by the weight of all returning paths. The probability of an orientation reversal is

$$
P_y(t)=\frac{A_1 B(2y)}{A_0 B(0)+A_1 B(2y)} .
$$

The glide axis gives $P_0(t)>P_{H/4}(t)$ at every finite $t>0$. Indeed the $k$th Fourier coefficient of $B(s)$ is $\sqrt{4\pi t}\,e^{-4\pi^2tk^2/H^2}/H$. In $B(0)-B(H/2)$ all odd modes add with positive sign. Keeping the nearest images gives the short-time laws

$$
P_0(t)\sim 2 e^{-L^2/(4t)},\qquad
P_{H/4}(t)\sim 4e^{-(L^2+H^2/4)/(4t)} .
$$

For the translation vectors $A,B$ of the stripe card the primitive orthogonal lattice basis is $(A-B,B)$, and $g^2$ translates by $A-B$. Thus $L=|A-B|/2$ and $H=|B|$. In unit tile-edge lengths the card's boundary steps give $L^2=3/2$ and $H^2=24+12\sqrt3$. At $t=1/16$ the reversal probability is approximately $0.004933049$ on axis and $3.520337\times10^{-22}$ at $H/4$. [Stripe lattice and glide checks](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/tests/spectre-chair44-taiji-klein-sandbox.test.mjs#L110-L128)

A separate square-metric example with $L=H=1$ gives $0.03533684$ and $0.02534883$ at the same $t$. Two glides restore the frame orientation and displace the plane lift by $2L$. Endpoint, global duration, frame orientation and lifted endpoint can thus be checked separately in the same return experiment. A probability for an aperiodic Spectre or Chair44 unfolding would require its own matching space and path weights.

<a id="mirror-arc-klein-orientation-two-clock-inverse"></a>

**Can two observers recover the stripe dimensions and their relative position by reading only the orientation of returning frames at prescribed times?** `MODEL` On the [flat Klein stripes](#mirror-arc-klein-heat-loop-orientation-window), put one observer on the glide axis $y=0$ and the other on an unknown parallel line. At the same calibrated diffusion time $t$, each reads the reversal probability of its own based bridge. Write the odds as $O_y=P_y/(1-P_y)$ and put $d=\operatorname{dist}(2y,H\mathbb Z)$. The second observer lies a perpendicular distance $d/2$ from the nearest glide axis.

`ARGUED` The image formula for returning paths gives $O_0=A_1/A_0$, independent of the vertical period $H$. The odds ratio $R(t)=O_y/O_0=B(2y)/B(0)$ is independent of the horizontal glide length $L$. The nearest images give

$$
\lim_{t\downarrow0}-4t\log O_0(t)=L^2,\qquad
\lim_{t\downarrow0}-4t\log R(t)=d^2 .
$$

A tie between two closest images changes a finite multiplicity which disappears under the $t\log$ scaling. When $d>0$, the first pair of nonconstant Fourier modes of the vertical heat kernel also gives

$$
1-R(t)\sim 2\bigl(1-\cos(4\pi y/H)\bigr)e^{-4\pi^2t/H^2}\qquad(t\to\infty).
$$

Consequently $-\lim_{t\to\infty}t^{-1}\log(1-R(t))=4\pi^2/H^2$. The two orientation curves determine $L,H$ and the distance to the nearest axis. Reflection $y\mapsto-y$ and translation $y\mapsto y+H/2$ preserve both records and account for the coordinate ambiguity. If both observers lie on glide axes, $R\equiv1$ and every positive $H$ gives the same records. Recovery of spatial dimensions here uses a diffusion coefficient calibrated to one.

## Two observation windows on transported heat paths

Condition the bridge between antipodes at an intermediate time, lift its phase, and then compare two windows. The measured overlaps determine which offsets can be recovered.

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

<a id="mirror-arc-octant-address-entropy-orders"></a>

**Do encoding one direction’s address and detecting a match between directions impose the same memory requirement?** `MODEL / ARGUED` Draw one uniform direction on the original octant and read $n$ quaternary digits down the [same subdivision tree](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-collision-moment-berry-regularity). For the address fractions $m_w$, use natural logarithms and set $H_1(n)=\sum_w m_w\log(1/m_w)$ and $H_s(n)=\log(\sum_w m_w^s)/(1-s)$ for $s>0,\ s\ne1$. At each fixed $s>1$ the area moment gives
$$
H_s(n)=\frac{2s}{s-1}\log(n+1)+O_s(1).
$$
For every $0<s\le1$, $H_s(n)=\Theta(n)$. The constant in the first formula may depend on $s$.

To bound the Shannon entropy from below, use the same segmentation into runs at one corner and follow a single direction according to the spherical child fractions. At every balanced segment entrance each corner occupies at least $1/(48\sqrt3)$ of its parent's spherical area. Thus the next digit has conditional entropy at least $h=-\log(1-1/(48\sqrt3))>0$. If a segment has length at least $t\ge2$, its first $t-1$ steps retain one corner. The bounded spherical-to-planar density ratio and the preceding repeated-corner estimate give $\Pr(L\ge t\mid\text{entrance history})\le C/(1+t)^2$. The conditional expected length is therefore at most some finite $M$ at all entrances.

Let $J_n$ count entrances encountered while strictly fewer than $n$ digits have been read, including the root. The complete segments starting there cover the first $n$ digits, and the history at each entrance determines whether it is counted. Conditioning at successive entrances gives $n\le M\,\mathbb E J_n$. The entropy chain rule contributes at least $h$ at each such entrance in expectation, giving $H_1(n)\ge hn/M$. There are $4^n$ addresses, so $H_s(n)\le n\log4$. For $0<s<1$, apply Jensen's inequality to $\exp((1-s)\log(1/m_w))$ at a randomly sampled address to obtain $H_s(n)\ge H_1(n)$. This proves the claimed bounds.

The Shannon entropy controls expected lossless code length. For instance, the optimal expected length of a binary prefix code is at least $H_1/\log2$ bits and below $H_1/\log2+1$. For two independent directions, the negative logarithm of the probability that their addresses agree is $H_2(n)=4\log(n+1)+O(1)$. These observables answer different statistical questions on the same address tree with the same root spherical measure.

<a id="mirror-arc-octant-collision-leading-berry-constant"></a>

**Which corners supply the leading area-collision coefficients and the Berry boundary derivative?** `MODEL / ARGUED` Use the [segmented area experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-collision-moment-berry-regularity), now entering each child with probability $f_j^s$ for its conditional spherical area fraction $f_j$ on the original sphere. Fix real $s>1$. Let $\mathcal E$ contain the finite prefixes at which a segment starts under this rule, including the empty prefix. Write $B_p$ for the actual integer column matrix at $p$ and $a_{pj}$ for its $j$th column. Then
$$
n^{2s}\sum_{|w|=n}m_w^s\longrightarrow C_s
=\sum_{p\in\mathcal E}\sum_{j=1}^3
 \left(\frac{|\det B_p|}{\pi\lVert a_{pj}\rVert^3}\right)^s .
$$
The sum is over entrance histories and corner labels. Distinct histories at a shared geometric vertex contribute their own weights.

At a balanced entrance each corner occupies at least $1/16$ of the parent planar area. The global maximum-to-minimum ratio of the spherical-to-planar density is at most $3\sqrt3$. Therefore the largest spherical child fraction is at most $1-1/(48\sqrt3)$. Taking its $(s-1)$st power as $q<1$ gives the same forms of entrance and segment-tail bounds as before. After $t$ repetitions of corner $j$ at $p$ the columns, in cyclic order, are $a,b+ta,c+ta$. In the tangent formula for half the solid angle the numerator is $|\det B_p|$ and the denominator is asymptotic to $4t^2\lVert a\rVert^3$. Dividing the solid angle by the root angle $\pi/2$, the root area fraction times $t^2$ tends to $b_{pj}=|\det B_p|/(\pi\lVert a\rVert^3)$.

The probability of reaching a specified prefix $p$ and repeating a given corner for $t$ steps is the $s$th power of that descendant's root fraction. For $t\ge2$, a segment of length at least $t$ is sandwiched between the events of repeating one corner for $t$ and for $t-1$ steps. The uniform conditional tail bound permits dominated convergence over entrances of each fixed segment number and then over segment numbers. The normalized tail coefficient for segment $i$ is bounded by a constant times $q^{i-1}$, so the displayed positive series converges.

For the total length first keep $M$ segments, assigning length zero to unreached ones. The probability that two specified segments both exceed $\eta n$ is $O_{\eta,s}(n^{-4s})$. Condition on the history at the later entrance and use the uniform tail bound twice. A segment reaching $n$ supplies the lower bound obtained by adding the individual coefficients. Conversely, if the first $M$ segments total at least $(1-\epsilon)n$ and none reaches $(1-2\epsilon)n$, at least two reach $\epsilon n/M$, for $0<\epsilon<1/3$. The probability of the remaining segment lengths totaling more than $\epsilon n$, multiplied by $n^{2s}$, is at most $C_s'\epsilon^{-2s}\sum_{i>M}q^{i-1}i^{4s}$. Let $n$ and then $M$ grow, followed by $\epsilon\downarrow0$. This gives the stated coefficient for the total length. Summing only entrances through depth eight gives partial sums approximately $0.62972992$ and $0.14397582$ for $s=2,3$.

Let $A_0=\pi/2$ be the root angle, $K$ the earlier spectral clock contrast and $\theta_*$ the calibrated phase offset. The largest cell area tends to zero, so the local sine and cosine expansions are uniform and give $r^4(F_r-P_\infty)\to K\sin\theta_*\, A_0 C_2/(4\cdot3^4)$ and $r^6d_r\to K\cos\theta_*\,A_0^2 C_3/(16\cdot3^6)$. Multiplying the latter constant by $-(\log64)^5$ gives the limit of the fifth derivative divided by $\log(1/\sigma)$ on the positive real axis.

<a id="mirror-arc-octant-collision-coefficient-index-one"></a>

**How does the corner coefficient grow as the area-moment index approaches one from above?** `MODEL / ARGUED` For the [entrance coefficient $C_s$](#mirror-arc-octant-collision-leading-berry-constant), one has $C_s\asymp1/(s-1)$ as $s\downarrow1$. The depth limit is taken first at each fixed $s>1$, and the comparison concerns its coefficient.

Write $m_p$ for the root-sphere fraction at entrance prefix $p$. At a balanced entrance the three column heights are within a factor of three of each other, so their Euclidean norms are also within a fixed factor. The denominator of the solid-angle formula lies between the product of the norms and four times that product. The half-angle tangent is in $[0,1]$, where the arctangent is comparable to its argument. Thus each corner coefficient $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$ is comparable to $m_p$ uniformly in the entrance. For $1<s\le2$ it follows that $C_s$ is comparable to $\sum_{p\in\mathcal E}m_p^s$ with uniform constants.

At a given entrance let $\pi_v$ be the conditional spherical probability of the complete segment word $v$ that reaches the next entrance. A segment ends almost surely and $\max_v\pi_v\le p_*=1-1/(48\sqrt3)$. The segment words form a quaternary prefix code. The inverse-square repeated-corner tail bounds their conditional mean length by a fixed $M$. The prefix-code entropy bound gives $H(\pi)\le M\log4$. Put $\eta=s-1$. Taking the $\pi_v$-weighted average of $\exp(-\eta\log(1/\pi_v))$ gives, by Jensen's inequality and the maximum probability bound,
$$
e^{-\eta M\log4}\le\sum_v\pi_v^{1+\eta}\le p_*^\eta.
$$
The next entrance has root mass $m_p\pi_v$. Starting at the root, apply the bounds at every segment and sum over segment numbers. This gives
$$
\frac1{1-e^{-\eta M\log4}}\le\sum_{p\in\mathcal E}m_p^{1+\eta}
\le\frac1{1-p_*^\eta}.
$$
Both bounds grow like $1/\eta$ as $\eta\downarrow0$. The dependence on the index therefore enters already through the coefficient in the fixed-index depth asymptotic.

<a id="mirror-arc-octant-collision-posterior-directions"></a>

**Where on the root sphere can the observer locate directions known only to share a cell at every level?** `MODEL / ARGUED` Draw an integer $s\ge2$ independent uniform root directions and condition on their first $n$ address digits matching. Write $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$ for a corner weight in the [area-moment asymptotic](#mirror-arc-octant-collision-leading-berry-constant), and set $v_{pj}=a_{pj}/\|a_{pj}\|$. The conditional joint law of the directions converges weakly to
$$
\frac1{C_s}\sum_{p\in\mathcal E,\ j=1,2,3} b_{pj}^s\,
\delta_{(v_{pj},\ldots,v_{pj})}.
$$
Add the masses when different entrances give the same ray.

Fix an entrance $p$ and corner $j$. Consider the depth-$n$ word that follows $p$ by repetitions of this corner to the last digit. Its unconditioned collision probability is the $s$th power of the cell's root area fraction. Multiplication by $n^{2s}$ gives limit $b_{pj}^s$. The other two columns are $b+t a_{pj},c+t a_{pj}$ with $t=n-|p|$, so the entire spherical cell shrinks to $v_{pj}$. For any finite set of distinct entrance and corner pairs, the resulting words are different for large $n$, since a pure corner run has no further segment entrance. Average a bounded continuous reading over these cells and then enlarge the finite set. The total area-moment limit $C_s=\sum b_{pj}^s$ makes the remaining conditional mass arbitrarily small. This proves the stated law and identifies the atomic limit of the conditioned continuous readings.

Compare the root corner $e_1$ with the root-edge midpoint $m=(1,1,0)/\sqrt2$. Only the history retaining corner $0$ from the empty prefix gives $e_1$. The midpoint belongs to the three first-level cells $0,1,3$. In the first two, retaining that point starts the next segment at $01,10$, respectively, with determinant one in each case. The center child $3$ itself starts a segment, with determinant two. Each of these histories has just one subsequent child retaining the vertex. Thus the limiting mass ratio of $m$ to $e_1$ is $(2+2^s)/2^{3s/2}$. Use disjoint continuous angular windows peaked at one at these two points, take the depth limit, then shrink the windows to their centers. For two directions the ratio is $3:4$ and the midpoint accounts for $3/7$ of the clicks from the two windows. With three directions the mass ratio is $5/(8\sqrt2)$.

<a id="mirror-arc-octant-rim-zeta-collision"></a>

**Can the collision weights on the three outer edges of the octant reveal the classical Riemann zeros?** `MODEL / ARGUED` In the [conditional limit of matching directions](#mirror-arc-octant-collision-posterior-directions), write $B(s)$ for the unnormalized contribution of boundary vertices to the area-moment coefficient $C_s$ at real $s>1$. For integer $s\ge2$, the limiting mass on the rim is $B(s)/C_s$. Put $u=3s/2$ and $\beta(u)=L(u,\chi_{-4})$. Then
$$
B(s)=\frac{3}{\pi^s}\left[1+(2+2^s)\left(\frac{\zeta(u)\beta(u)}{\zeta(2u)}-1\right)\right].
$$

Consider adjacent primitive integer rays along one root edge. A parent containing a full subinterval on that edge descends by corner steps and has determinant one. A subdivision inserts the sum of the two primitive endpoints. Starting with the coordinate rays, the interior vertices are exactly $(p,q,0)$ for $p,q\ge1$ coprime. Indeed, in the unimodular basis of two adjacent endpoints the positive integer coordinates of the target select a subinterval. Subtracting the smaller coordinate decreases their sum until both are one, when the insertion gives the target. A new vertex is born on a unique edge interval and belongs to three children of determinants $1,1,2$. Each has a unique corner child retaining the vertex thereafter. On each infinite retaining history its terminal corner run starts at the birth cell or on the first subsequent step retaining this vertex, which preserves the determinant. Hence the vertex contributes $(2+2^s)\pi^{-s}(p^2+q^2)^{-u}$. Each of the three root corners contributes $\pi^{-s}$.

Summing $(p^2+q^2)^{-u}$ over the full nonzero square lattice gives $4\zeta(u)\beta(u)$ by unique factorization of Gaussian integers. The four units give the factor four. The prime $2$ ramifies, primes congruent to one modulo four split, and primes congruent to three remain inert. Dividing every nonzero vector by its coordinate gcd removes a factor $\zeta(2u)$ from the lattice sum. The coordinate axes account for four primitive unit vectors. The four open quadrants contribute equally, giving $\zeta(u)\beta(u)/\zeta(2u)-1$ for positive coprime pairs. Adding the three edges proves the formula. Numerically, $B(2)\approx0.5681798624$ and $B(3)\approx0.1409877896$.

The right side meromorphically continues the unnormalized boundary coefficient. Its real simple pole at $s=2/3$ has residue $3(2+2^{2/3})/\pi^{5/3}$, using $\beta(1)=\pi/4$ and $\zeta(2)=\pi^2/6$. For a nontrivial zeta zero $\rho$, the book's frozen classical RH gives $\operatorname{Re}\rho=1/2$. At $s=\rho/3$ the denominator vanishes. Both numerator factors have argument of real part $1/4$ and are nonzero by classical RH and the registered zero location for the character modulo four. The zeros of $2+2^s$ have real part one. Thus each $\rho/3$ is a pole of the same multiplicity as $\rho$. Removing common divisors from the boundary addresses produces the factor $\zeta(3s)$ in the denominator that transmits the zero locations. [Classical RH and Dirichlet GRH used in this book](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-rim-divisibility-correlation"></a>

**Do two coprime divisibility gates on the same octant boundary address have multiplicative acceptance probabilities?** `MODEL / ARGUED` Normalize the [boundary vertex weights](#mirror-arc-octant-rim-zeta-collision) by the total over all three edges and the three root corners. Read $N=p^2+q^2$ at an interior edge vertex and $N=1$ at a root corner. For area-moment index $s>1$, put $u=3s/2$ and $F=\zeta(u)\beta(u)/\zeta(2u)$. First weight primitive Gaussian integers up to units by $N^{-u}$, including the unit class of mass one. Their total is $F$. Under this arithmetic distribution the Euler product makes the valuations at distinct rational primes independent. Let $P_0(d)$ be the probability that $d\mid N$.

For a split prime $\ell\equiv1\bmod4$, put $x=\ell^{-u}$. Its local factor is $(1+x)/(1-x)$, so $P_0(\ell^k)=2x^k/(1+x)$ for $k\ge1$. At two the factor is $1+x$, giving $P_0(2)=x/(1+x)$ and $P_0(4)=0$. Primes congruent to three modulo four have zero divisibility probability, since divisibility of the norm by such a prime would require both coordinates to be divisible by it.

In the actual rim catalogue each interior vertex carries the extra factor $2+2^s$ relative to a root corner. Divide the total by the three edges and this common factor. The open-quadrant weights are still $N^{-u}$, while the weight at $N=1$ becomes $1/(2+2^s)$. Thus for every $d>1$ the boundary acceptance is $P(d)=A P_0(d)$, with
$$
A=\frac{F}{F-1+1/(2+2^s)}>1.
$$
For coprime $d,e>1$ this gives $P(de)=P(d)P(e)/A$, hence the strict divisibility inequality $P(de)<P(d)P(e)$ whenever both gates have positive acceptance. The gap is $A(A-1)P_0(d)P_0(e)$ and comes from the different sector counts at root corners and interior edge vertices. At $s=2$, $P_0(2)=1/9$ and $P_0(5)=1/63$. The actual $P(2),P(5),P(10)$ are approximately $0.40832094,0.05833156,0.00648128$. The denominator for all three probabilities is the limiting weight of the whole rim.

<a id="mirror-arc-octant-rim-heat-landau-signs"></a>

**Can a positive Gaussian scan of primitive boundary addresses stay on one side of its linear main term?** `MODEL / ARGUED` In the [primitive ray catalogue of one root edge](#mirror-arc-octant-rim-zeta-collision), give each coprime pair $p,q\ge1$ weight $\exp(-(p^2+q^2)/X)$ using its primitive integer representative. Denote the total by $H(X)$ and put $E(X)=H(X)-3X/(2\pi)$. Under the classical RH and mod-four Dirichlet GRH used in the book, $E(X)=O_\epsilon(X^{1/4+\epsilon})$ for every $\epsilon>0$. Nevertheless $E(X)/X^{1/4}$ has strictly positive limit superior and strictly negative limit inferior. The observable counts the heat-weighted addresses on one edge.

Write $D(z)=\zeta(z)\beta(z)/\zeta(2z)-1$. Mellin inversion on $c>1$ gives $H(X)=(2\pi i)^{-1}\int_{(c)}\Gamma(z)D(z)X^z\,dz$. Move the contour to $\operatorname{Re}z=1/4+\epsilon$, taking $0<\epsilon<1/4$ first. The only pole crossed is $z=1$ and its residue contributes $3X/(2\pi)$. For the growth bound, away from the real axis $1/\zeta(w)$ has at most polynomial growth on each fixed strip with $\operatorname{Re}w\ge1/2+2\epsilon$. Use a disk centered at $2+it$ with left edge strictly to the right of $1/2$, and choose an analytic logarithm of $\zeta$ there. Its central value is bounded and the real part is $O_\epsilon(\log(2+|t|))$ from above by polynomial growth of $\zeta$. The Borel–Carathéodory bound controls the whole logarithm on a slightly smaller disk and gives the reciprocal bound. The numerator factors have polynomial growth as well. The exponential decay of $\Gamma$ makes the new line absolutely integrable.

Put $\alpha=1/4$ and transform the error on $X\ge1$ by $F(z)=\int_1^\infty E(X)X^{-z-1}\,dX$. This converges for $\operatorname{Re}z>\alpha$ and continues as $\Gamma(z)D(z)-[3/(2\pi)]/(z-1)$ minus the entire function $\int_0^1 H(X)X^{-z-1}\,dX$. It is regular at the real point $\alpha$, since the alternating zeta series gives $\zeta(1/2)\ne0$. For any nontrivial zero $\rho$, $F$ has a pole of its multiplicity at $z_0=\rho/2$, by the noncancellation in the primitive lattice formula.

Suppose $E(X)\ge-cX^\alpha$ eventually. Start beyond the cutoff for this inequality and apply the triangle inequality to the Mellin integral of the nonnegative tail. Its transform at real $\alpha+t$ is $c/t+O(1)$ as $t\downarrow0$, bounding the modulus of its transform at $z_0+t$. Discarding a finite initial interval changes an entire function only. At the nonreal point the extra $cX^\alpha$ term stays bounded. A simple pole at $z_0$ forces $c\ge|\operatorname{Res}_{z_0}F|>0$. A pole of higher order rules out every finite $c$. Applying the argument to $-E$ gives the other sign. Thus the positive smoothed count crosses both sides of its linear main term at unbounded scales, allowing for any multiplicities of the zeros. [Background on primitive lattice counts](https://arxiv.org/abs/math/0307279)

<a id="mirror-arc-octant-native-hurwitz-bright-floor"></a>

**How much of a boundary address can the 64 native bilateral rotors of §38.18 deliver to the scalar port?** `MODEL / ARGUED` For a [primitive boundary address](#mirror-arc-octant-rim-zeta-collision) $(p,q)$ write $g=x+y\mathbf i=(p+iq)/(p-iq)$. Fix the scalar port with reading $\operatorname{Re}(h)^2$ and a complementary three-dimensional port reading $1-\operatorname{Re}(h)^2$. Attention may choose any §38.18 gate $H_{\alpha,\beta}(g)=u_\alpha g\bar u_\beta$ at each address, where $u_\sigma=(1+\sigma_1\mathbf i+\sigma_2\mathbf j+\sigma_3\mathbf k)/2$. The optimal brightness for this address is exactly $\max(x^2,y^2)$ and the least remaining intensity is $\min(x^2,y^2)$.

The squared scalar output is $\langle g,\bar u_\alpha u_\beta\rangle^2$ because the inverse orthogonal map sends the scalar unit to $\bar u_\alpha u_\beta$. These directions lie among the 24 Hurwitz units. Identifying opposite vectors gives four coordinate axes and eight half-integral lines. Pairwise multiplication gives eight occurrences of each axis and four of each half-integral line, totaling 64. For $g=(x,y,0,0)$ the absolute projection on any half-integral line is at most $(|x|+|y|)/2\le\max(|x|,|y|)$, and the first two axes attain the maximum. After any finite composition of these bilateral gates the scalar pullback is still a Hurwitz unit. The upper bound therefore survives any number of frames in fixed global coordinates with the same terminal instrument, and a single gate already attains it. This calculation allows every gate choice. Divisibility preconditions can restrict the available words.

At $(p,q)=(12,5)$ one has $g=(119+120\mathbf i)/169$. The least complementary intensity attainable by a native gate is $14161/28561$. Since the boundary mediant rays are dense, the supremum of this least intensity over all addresses is $1/2$. This uses the specific §38.18 rotors and scalar readout. Arbitrary changes to the instrument's physical frame would add rotations to the operation set.

<a id="mirror-arc-octant-positive-rim-window-phase"></a>

**Can a nonnegative detector display both signs of the error at finite address scales?** `MODEL / COMPUTED` In the [primitive lattice scan on one edge](#mirror-arc-octant-rim-heat-landau-signs), put $y=(p^2+q^2)/X$ and assign weight $w(y)=e^{-y}(1+\cos(7\log y))$ to each address. Denote the total by $H_w(X)$. Its Mellin window is
$$
W(z)=\Gamma(z)+\tfrac12\{\Gamma(z+7i)+\Gamma(z-7i)\}.
$$
The linear main term is $cX$ with $c=3W(1)/(2\pi)\approx0.477488370430527$, calibrated for this detector.

Enumerate the coprime pairs with $1\le p,q\le64$ and sum by interval arithmetic. The total weight outside the square is bounded by
$$
4\left(\int_{64}^\infty e^{-t^2/X}\,dt\right)\left(\int_0^\infty e^{-t^2/X}\,dt\right)
\le \frac{X\sqrt{\pi X}}{64}\,e^{-64^2/X}.
$$
This uses a union bound on the two coordinates and the bound $0\le1+\cos(7\log y)\le2$. The resulting $H_w(X)-cX$ lies in $(-2.285,-2.284)$ at $X=16$ and $(3.594,3.595)$ at $X=32$. At $X=64,128$ it lies in $(5.041,5.042)$ and $(-5.453,-5.452)$, respectively. The intervals enclose the full sums.

This choice also changes the contribution of each complex pole in the Mellin reading. At $z_0=\rho/2$, if $W(z_0)\ne0$, replacing the multiplier $\Gamma(z_0)$ by $W(z_0)$ scales the magnitude of the leading Laurent coefficient by $|W(z_0)/\Gamma(z_0)|$ for any multiplicity. Using the first positive ordinate $14.134725142$ with catalogue uncertainty $3\times10^{-9}$, substitute $z_0=1/4+i\gamma_1/2$ with 150-bit ball arithmetic to obtain $75229.04<|W(z_0)/\Gamma(z_0)|<75229.06$. The fixed frequency seven shifts one gamma factor close to the real axis. The four finite-scale counts measure the total response of the catalogue. [Odlyzko's zero table and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-rim-orthogonal-zero-channels"></a>

**Can the pole for a Riemann zero disappear from both orthogonal projections of the same boundary address?** `MODEL / ARGUED` At a [primitive boundary address](#mirror-arc-octant-rim-zeta-collision), write $p+iq=\sqrt N e^{i\theta}$. Encode the unit vector $(\cos2\theta,\sin2\theta)$ in a planar instrument. Two orthogonal ports record the squared projections $\cos^2(2\theta)$ and $\sin^2(2\theta)$. Both are invariant under a quarter turn of the coordinate axes and under reflection in a coordinate axis. Denote their unnormalized area-moment coefficients by $B_\parallel,B_\perp$. They sum exactly to $B(s)$ and their difference weights each vertex by $\cos4\theta$.

Again put $u=3s/2,h=2+2^s$. On its domain of absolute convergence set $L_4(u)=\tfrac14\sum_{w\in\mathbb Z[i]\setminus\{0\}}\cos(4\arg w)|w|^{-2u}$. Dividing $w$ by a positive coordinate gcd preserves its angle, giving
$$
B_\parallel(s)-B_\perp(s)=3\pi^{-s}\left[1+h\left(\frac{L_4(u)}{\zeta(2u)}-1\right)\right].
$$
The angular numerator is entire. Take the homogeneous harmonic polynomial $P(x,y)=x^4-6x^2 y^2+y^4$ and set $\Theta(t)=\tfrac14\sum_w P(w)e^{-\pi t|w|^2}$. Four differentiations of the Gaussian give the Fourier factor $(-i)^4=1$, with the lower-degree trace terms vanishing by harmonicity. Poisson summation then gives $\Theta(t)=t^{-5}\Theta(1/t)$. The zero vector contributes nothing, so $\Theta$ decays exponentially at infinity and faster than any power at zero. Its Mellin integral gives an entire continuation of $\pi^{-u-2}\Gamma(u+2)L_4(u)$. Multiplication by the reciprocal gamma factor gives the assertion.

At $s=2/3$ the difference is regular, so each port carries half the real residue of the total. Let $\rho$ be a nontrivial zero of the Riemann zeta function of multiplicity $m$. The [complete rim formula](#mirror-arc-octant-rim-zeta-collision) gives a pole of order $m$ in the sum at $s=\rho/3$. Each port has pole order at most $m$ there because its denominator is $\zeta(3s)$ with analytic numerator. At least one of the ports therefore retains the full order. Cancellation at an individual port depends on $\zeta(\rho/2)\beta(\rho/2)\pm L_4(\rho/2)$. The orthogonal decomposition and conserved total intensity already determine what can be recovered by recording both ports.

<a id="mirror-arc-octant-collision-prime-real-edges"></a>

**Where is the prime-power sum’s real convergence edge when the cell is drawn from the entire parent sphere?** `MODEL / ARGUED` Take $u_r=F_r-P_\infty$ or $u_r=d_r$ in the [collision asymptotic](#mirror-arc-octant-collision-leading-berry-constant). In either case $u_r\sim D r^{-a}$ with $D>0$ and with $a=4,6$, respectively. Weight frame number $r$ by the von Mangoldt function $\Lambda(r)$ and set $Z_u(z)=\sum_{r\ge2}\Lambda(r)u_r r^{-z}$. The real abscissae of convergence are $1-a=-3,-5$, respectively, and on the real axis
$$
\lim_{t\downarrow0}t Z_u(1-a+t)=D.
$$
Here $u_r$ already averages over every depth-$3r$ cell with its root-sphere area. Following one prescribed corner loop has its own pair of measurement exponents. [Single-loop measurement](https://github.com/the-omega-institute/trureturing-books/pull/6715)

For large $r$, bound $r^a u_r$ between $D-\epsilon$ and $D+\epsilon$ and use $\sum_{r\ge2}\Lambda(r)r^{-1-t}=-\zeta'(1+t)/\zeta(1+t)=t^{-1}+O(1)$. Any finite initial segment contributes zero to the displayed limit. The comparison gives absolute convergence in the half-plane to the right, while the positive tail diverges at the real edge. Landau’s theorem for eventually nonnegative coefficients makes the real boundary point a singularity. The original spectral clock contrast uses the book’s frozen classical RH. The prime-power weighting here comes from the logarithmic derivative of the Euler product. [Spectral clock and area sampling](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-area-weighted-landau-boundary)

A simple pole in a complex neighborhood would require additional control of the remainder. To see the distinction, take the positive sequence $\widetilde u_r=D r^{-a}(1+1/\log r)$ with the same leading term. At $z=1-a+t$ the extra contribution is exactly $D\log\zeta(1+t)$, since $\Lambda(r)/\log r=1/k$ for each prime power $r=p^k$. It is $D\log(1/t)+O(1)$, preserving the same $tZ$ limit while leaving a logarithmic singularity when the pole term is removed. Reading translated nonreal zeros from the area-sampled edge would require analytic estimates for its actual geometric remainder.

<a id="mirror-arc-octant-hurwitz-angular-leakage-law"></a>

**What fraction of a primitive boundary signal remains outside the scalar port on average?** `MODEL / ARGUED` Sample the coprime pairs $p,q\ge1,\ p^2+q^2\le R^2$ uniformly. Let $\ell$ denote the complementary intensity after choosing the [best native gate](#mirror-arc-octant-native-hurwitz-bright-floor). For $0\le a\le1/2$, as $R\to\infty$ one has
$$
\Pr(\ell\ge a)\longrightarrow\frac{2}{\pi}\arcsin(1-2a),\qquad
\mathbb E\,\ell\longrightarrow\frac12-\frac1\pi.
$$
Writing $\theta=\arg(p+iq)$ gives $\ell=(1-|\cos4\theta|)/2$. In a fixed sector of width $\Delta$ the number of all lattice points is $\Delta R^2/2+O(R+1)$ since only boundary unit cells affect the area estimate. Möbius inversion over common divisors gives $\Delta R^2/(2\zeta(2))+O(R\log(2R))$ primitive points. Thus $\theta$ is asymptotically uniform, $4\theta$ ranges over a full circle, and integration gives the stated formulas. Inside radius $1000$ there are $477443$ primitive addresses, of which $159148$ have $\ell\ge1/4$, compared with a limiting fraction of $1/3$. The sample mean intensity is $0.1816811$.

The same proportions enter the [real pole of the unnormalized rim moment](#mirror-arc-octant-rim-zeta-collision). The sector remainder is uniform in the angles since the total length of the arc and both radii is uniformly bounded at each $R$. Each superlevel set of $\ell$ consists of a bounded number of sectors. Integrating over levels therefore gives the same $O(R\log(2R))$ counting remainder for the weighted sum. Partial summation in $u=3s/2$ gives a holomorphic remainder on $\Re u>1/2$. Consequently the optimal bright port carries the fraction $1/2+1/\pi$ of the total residue at $s=2/3$ and the complementary port carries $1/2-1/\pi$. The finite root corners and the common analytic factors on the three edges preserve these residue ratios. These statements concern the real pole.

<a id="mirror-arc-octant-hurwitz-pell-envelope"></a>

**Which rational addresses approach the native half-intensity limit most closely?** `MODEL / ARGUED` For the [fixed scalar port](#mirror-arc-octant-native-hurwitz-bright-floor) let $\ell(p,q)$ be the complementary intensity after choosing the best native gate. By reflecting the edge take $p\ge q\ge1$, and write $N=p^2+q^2$. Its gap from $1/2$ satisfies
$$
\frac12-\ell(p,q)\ \ge\ \frac{\sqrt{2N^2-1}}{2N^2}.
$$
Equality holds precisely when $|(p-q)^2-2q^2|=1$. Put $x=(p^2-q^2)/N,\ y=2pq/N$, both nonnegative. Irrationality of $1+\sqrt2$ makes the integer $p^2-2pq-q^2$ nonzero, so $d=|x-y|\ge1/N$. The identity $x^2+y^2=1$ gives $2(1/2-\ell)=|x^2-y^2|=d\sqrt{2-d^2}$. The right side increases strictly for $0\le d\le1$. Substitution of $1/N$ gives the bound and equality condition.

Start from $(2,1)$ and iterate $(p,q)\mapsto(2p+q,p)$. The quadratic form $p^2-2pq-q^2$ changes sign at each step and coprimality is preserved. This yields infinitely many addresses attaining equality. The first four norms $N=5,29,169,985$ give twice the gap as $7/25,41/841,239/28561,1393/970225$. Along this path $1/2-\ell\sim1/(\sqrt2\,N)$, specifying the arithmetic rate at which the hardest two-port balance is approached.

<a id="mirror-arc-octant-trivial-zero-hidden-angular-poles"></a>

**At which trivial zeros do two orthogonal port poles cancel in their total?** `MODEL / ARGUED` Extend the [rim angular detector](#mirror-arc-octant-rim-orthogonal-zero-channels) to intensities $\cos^2(2h\theta),\sin^2(2h\theta)$ for an integer $h\ge1$. Their sum remains $B(s)$ and the difference has harmonic numerator $L_{4h}(u)=\tfrac14\sum_{w\ne0}\cos(4h\arg w)|w|^{-2u}$, with $u=3s/2$. Let $s=-2k/3$ for a positive integer $k$. The total is regular at every one of these points. The individual ports have simple poles with opposite residues precisely when $1\le k<2h$. For $k\ge2h$ both ports are regular.

The denominator $\zeta(2u)$ has a simple zero at $u=-k$. In the total numerator $\zeta(u)\beta(u)$ this zero cancels via $\zeta(-k)=0$ for even $k$ and the odd character's $\beta(-k)=0$ for odd $k$. [Riemann reflection formula](https://dlmf.nist.gov/25.4) · [Dirichlet reflection formula](https://dlmf.nist.gov/25.15)

For the difference use the harmonic polynomial $\Re(w^{4h})$. Gaussian Poisson summation gives the entire completion $\Lambda_h(u)=\pi^{-u-2h}\Gamma(u+2h)L_{4h}(u)$ and the symmetry $\Lambda_h(u)=\Lambda_h(1-u)$ since the Fourier phase is $(-i)^{4h}=1$. At $k\ge2h$ the gamma pole forces $L_{4h}(-k)=0$. For $1\le k<2h$ one has $\Lambda_h(-k)=\Lambda_h(1+k)>0$. Indeed for real $v=1+k\ge2$ the axes contribute $\zeta(2v)$ and the sum of the absolute values of the off-axis terms is at most $\zeta(v)\beta(v)-\zeta(2v)$. The inequalities $\zeta(v)<2,\ \beta(v)<1,\ \zeta(2v)>1$ make the axis sum strictly larger than this upper bound. The gamma factors on both sides are finite and positive, so $L_{4h}(-k)>0$. The rim factor $2+2^s$ is also positive at these real arguments. The difference retains a simple pole, and regularity of the total gives opposite half-difference residues at the two ports. For the fundamental order $h=1$ the only hidden pair lies at $s=-2/3$, with $L_4(-1)=6L_4(2)/\pi^3$.

<a id="mirror-arc-octant-split-prime-adaptive-natural-boundary"></a>

**How does address-dependent selection change a port series along the powers of a single split prime?** `MODEL / ARGUED` Take a prime $P\equiv1\bmod4$, write $P=\varpi\bar\varpi$, and let $\theta=\arg\varpi$. The real and imaginary coordinates of $\varpi^k$ are coprime. A common rational prime factor would have to be $P$, whose divisibility requires both conjugate Gaussian prime factors. Quarter turns and reflections bring the coordinates back to the root edge and preserve the [optimal native complementary intensity](#mirror-arc-octant-native-hurwitz-bright-floor). Hence $\ell_k=(1-|\cos4k\theta|)/2$. The angle $\theta/\pi$ is irrational, since otherwise $\varpi/\bar\varpi$ would be a root of unity, contradicting its valuations at the two distinct Gaussian primes.

Put $F(z)=\sum_{k\ge1}\ell_k z^k$. No arc of its unit circle admits a meromorphic continuation. More precisely, for each integer $m$ one has
$$
c_0=\tfrac12-\tfrac1\pi,\qquad c_m=\frac{(-1)^m}{\pi(4m^2-1)}\quad(m\ne0),\qquad
\lim_{r\uparrow1}(1-r)F(re^{-8im\theta})=c_m .
$$
Integrating $(1-|\cos t|)/2$ in pieces at $t=\pi/2$ gives its absolutely summable Fourier coefficients $c_m$ in the basis $e^{2imt}$. Substitute $t=4k\theta$. In the radial limit normalized by $1-r$ at direction $m$, that frequency's geometric series contributes $c_m$. The other phases are different and each contributes zero. The normalized geometric sums have modulus at most one, so the limit passes through the sum. At every other point $w$ on the unit circle the same argument gives $\lim_{r\uparrow1}(1-r)F(rw)=0$, since all the normalized geometric series tend to zero. Every $c_m$ is nonzero and the directions $e^{-8im\theta}$ are dense. Any local meromorphic continuation would therefore have dense singularities in its interior. The substitution $z=P^{-u}$ gives the natural boundary $\Re u=0$ for this single prime-power subsequence.

At the fixed real-coordinate port the reading $\cos^2(2k\theta)$ has only the constant and one conjugate pair of frequencies. Putting $Q(v)=v/(1-v)$ gives $G(z)=Q(z)/2+[Q(ze^{4i\theta})+Q(ze^{-4i\theta})]/4$. This rational function has three distinct simple poles. The radial limit of $(1-r)G(rw)$ is $1/2$ at $w=1$, $1/4$ at $w=e^{\pm4i\theta}$, and zero at all other points on the unit circle. At $P=5,\ \varpi=2+i$ the first four adaptively selected losses are $9/25,49/625,1936/15625,112896/390625$. The port selection changes the continuation properties of this local observable. The zeta-zero statements for the full rim involve a sum over all primitive addresses and require a separate argument.

<a id="mirror-arc-octant-native-parity-priority"></a>

**Can a fixed first-divisible gate choose the brightest output at every boundary address?** `MODEL / ARGUED` Encode the input in four integer registers and declare a §38.18 bilateral gate eligible when its output lies in $\mathbb Z^4$. For the address in the [optimal scalar readout](#mirror-arc-octant-native-hurwitz-bright-floor), put $A=p^2-q^2,\ C=2pq,\ d=\gcd(A,C)$ and use the reduced integer payload $V=(A,C,0,0)/d$. Read the direction after normalization and test divisibility on the integer payload.

For any integer quaternion $V$, split the gates by the Hamming distance of their two trigrams. The $8+24=32$ even-distance gates are always eligible. The remaining 32 odd-distance gates are eligible precisely when the sum of the four input coordinates is even. Indeed $H(V)=(u_\alpha V\bar u_\alpha)(u_\alpha\bar u_\beta)$. Conjugation first permutes the three imaginary coordinates with signs. At even distance the last factor is a signed coordinate unit, so the entire gate is a signed permutation. At odd distance all four coordinates of the last factor are $\pm1/2$. Each output is then half a signed sum of all four input coordinates, giving the same parity test. An integral output preserves the squared norm and therefore also the parity of the coordinate sum in later frames. Induction gives an exact criterion for a word to be legal step by step. From an even coordinate sum every prefix of every word runs on integer registers. From an odd sum every prefix is legal if and only if every gate in the word has even distance. For an odd-distance gate $H$, the product $H^{-1}H$ always returns the input, although its first step already fails at an input of odd coordinate sum. [Endpoints and prefixes of integer gates](ch03-s04-s11-composable-smoothing-windows.md#ou-window-integer-gate-fusion) The criterion can be checked on 64 gates and all 16 input parity classes.

The reduced edge payload always has odd coordinate sum. Opposite parities of $p,q$ give $d=1$. When both are odd, $d=2$, with $A/2$ even and $C/2$ odd. No odd prime can divide both $A,C$ since $p,q$ are coprime. Thus precisely the 32 even-distance gates pass, including choices that bring either the real or the $\mathbf i$ axis into the scalar port. Address-dependent priority needs just the comparison bit between $A^2$ and $C^2$ to attain the optimal brightness. With one fixed list and its first eligible gate, every reduced edge address selects the same gate. Even when the lists may vary with the frame number, an address-independent priority schedule and stopping time force the same word of signed permutations at every input by induction. A fixed terminal scalar readout then always pulls back to the same axis. The addresses $(2,1)$ and $(4,1)$ have reduced payloads starting with $(3,4)$ and $(15,8)$, even agreeing coordinate by coordinate modulo two. The first has a strict optimum on the $\mathbf i$ axis, the second on the real axis. At least two distinguishable priority choices are therefore necessary in this model. The comparison bit attains the bound in a single frame. Doubling the payload opens the other 32 gates, so an integer divisibility model must specify the register normalization along with the ray.

<a id="mirror-arc-octant-first-zero-angular-split"></a>

**How much of the first zeta zero reaches each orthogonal direction?** `MODEL / ARGUED` Use the [two rim ports](#mirror-arc-octant-rim-orthogonal-zero-channels). Take the nontrivial zero $\rho_1$ of least positive ordinate, put $z=\rho_1/2$, and write $A=\zeta(z)\beta(z)$. At $s=\rho_1/3$ the ratios of the ports' leading Laurent coefficients to the total are $q_\pm=(1\pm L_4(z)/A)/2$. Both ports can be checked directly at this zero.

Split the harmonic theta integral of the [two-port derivation](#mirror-arc-octant-rim-orthogonal-zero-channels) at $t=1$ and substitute $t\mapsto1/t$ on the lower interval. This gives

$$
I_a(m)=(\pi m)^{-a}\Gamma(a,\pi m),\qquad
\frac{\Gamma(z+2)}{\pi^{z+2}}L_4(z)=
\frac14\sum_{w\ne0} P(w)\big[I_{z+2}(|w|^2)+I_{3-z}(|w|^2)\big].
$$

Keep every lattice point with $0<|w|^2\le20$. For integers $m>20$ there are at most $9m$ points in the shell and $|P(w)|\le m^2$. Each of the two integrals is bounded in modulus by $\int_1^\infty t^2e^{-\pi mt}\,dt\le e^{-\pi m}$. The truncation error on the right before roundoff is at most $(9/2)\sum_{m\ge21}m^3e^{-\pi m}<9.78\cdot10^{-25}$, by bounding successive ratios by $e^{-\pi}(22/21)^3$. With 160-bit ball arithmetic, enclose $\rho_1$ with FLINT's `acb.zeta_zero(1)` and evaluate the other numerator with $\beta(z)=4^{-z}[\zeta(z,1/4)-\zeta(z,3/4)]$. The resulting bounds are

$$
1.14973<|A+L_4(z)|<1.14975,\qquad
2.93720<|A-L_4(z)|<2.93723.
$$

At the same precision a first-order ball expansion of $\zeta(\rho_1+h)$ encloses its linear term $\zeta'(\rho_1)$ in $(0.78329,0.78331)+i(0.12469,0.12471)$, establishing simplicity here. The factor of three in the derivative of $\zeta(3s)$ cancels the three in the rim coefficient. The two actual residues are

$$
C_\pm=\frac{\pi^{-s_0}(2+2^{s_0})}{2\zeta'(\rho_1)}\,[A\pm L_4(z)],\qquad s_0=\rho_1/3 .
$$

Substitution gives the enclosures

$$
\begin{aligned}
C_+&\in(-0.45393,-0.45391)+i(0.28734,0.28736),\\
C_-&\in(-0.59290,-0.59287)+i(1.23777,1.23779).
\end{aligned}
$$

Both ports retain a simple pole. The real part of $q_+$ lies in $(0.26693,0.26695)$ and its imaginary part in $(0.11440,0.11442)$, with $q_-=1-q_+$. The ratios satisfy $q_++q_-=1$, while the actual residues satisfy $C_++C_-=C_{\rm total}$. The complex ratios record the amplitude and phase of a spectral oscillation. Individual address intensities on the real axis remain nonnegative. This computation covers the first zero. [Table of zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-priority-bit-angular-precision"></a>

**How much angular precision does it take to read a single priority bit?** `MODEL / ARGUED` Take $p\ge q\ge1$ and measure the angle $\phi$ of the boundary direction $g=(x,y)$ in the fixed real and $\mathbf i$ axes. Route the closer axis to the scalar port. Allow arbitrary angular error up to $\eta$ and let the instrument compare using only the reported angle. The angular margin of a given address from the decision boundary is
$$
d(p,q)=\arcsin\frac{|p^2-2pq-q^2|}{\sqrt2\,N}
\ \ge\ \arcsin\frac{1}{\sqrt2\,N}.
$$
Indeed $\sin|\phi-\pi/4|=|x-y|/\sqrt2$. The optimal axis is robust when $\eta<d(p,q)$, and at $\eta=d$ a tied report is possible. The [Pell equality addresses](#mirror-arc-octant-hurwitz-pell-envelope) approach from alternating sides. At sufficient depth any fixed positive error accommodates two addresses with opposite strict optimal axes. If $N\le X$ is known, $\eta<\arcsin(1/(\sqrt2 X))$ suffices uniformly.

The scale is also necessary for an instrument required to recover every strict winner from the angle report alone. Take two successive Pell equality rays. Their norm ratio tends to $(1+\sqrt2)^2$. They lie on opposite sides, separated by the sum of their margins. Taking the larger norm to be the last one at most $X$ makes both norms comparable to $X$. An angular error of order $1/X$ can therefore merge the two reports at their midpoint. For a uniform angular precision measured as $2^{-b}$ and assessed using the corresponding worst-case angular error, this takes $b=\log_2X+O(1)$ precision bits. The terminal control remains a binary choice. Storing rational coordinates and comparing integers gives a different input model.

<a id="mirror-arc-octant-one-two-cyclic-frame-orientation"></a>

**How much path information can a change of viewing frame align after one native gate versus two?** `MODEL / ARGUED` Take the §38.18 equal-trigram gate $C(h)=u h\bar u$, with $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. In the fixed basis $C$ cycles $\mathbf i,\mathbf j,\mathbf k$ and fixes scalars. For a [root-edge input](#mirror-arc-octant-native-hurwitz-bright-floor) $g=x+y\mathbf i$, the one- and two-gate endpoints are $x+y\mathbf j$ and $x+y\mathbf k$. Both have scalar intensity $x^2$, and their Euclidean inner product in the common frame is $x^2$, so their projective overlap (the squared Euclidean inner product) is $x^4$. At $(x,y)=(3/5,4/5)$ it is $81/625$. Assigning one external tick to the single gate and half a tick to each of the two gates gives equal external durations. This schedule is an additional input. [Bilateral gate definition in Quantum Geometry §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247)

An orientation-preserving rational orthogonal frame $T$ can fix the scalar axis and $\mathbf i$ pointwise and send $\mathbf j\mapsto\mathbf k,\ \mathbf k\mapsto-\mathbf j$. Then $Tg=g$ and $T(Cg)=C^2g$ on the entire root edge. At the next concatenation $T(C^2g)=x-y\mathbf j$, whereas $(C^2)^2Tg=x+y\mathbf j$. At the rational input above these endpoints even have distinct projective directions. Any word of native bilateral gates fixing scalars and $\mathbf i$ pointwise must act by conjugation with a Hurwitz unit commuting with $\mathbf i$. The choices are $\pm1,\pm\mathbf i$. They all preserve the line of $\mathbf j$, so the native words cannot realize even this one-step endpoint calibration.

If a single linear orthogonal frame $J$ must fix the input plane pointwise, with $J(1)=1$ and $J(\mathbf i)=\mathbf i$, and satisfy $JC=C^2J$ for arbitrary concatenation, the basis relations force $J\mathbf j=\mathbf k,\ J\mathbf k=\mathbf j$. This swap is norm preserving, has determinant $-1$, and works for every concatenation. Permitting an orientation reversal of the viewing frame thus gives a testable difference. The common scalar slice, external schedule, one-endpoint calibration, and simultaneous calibration of all words have explicit conditions in this model.

<a id="mirror-arc-octant-one-two-signed-spinor-witness"></a>

**Does the one-gate versus two-gate alignment retain its sign in the spinor lift?** `MODEL / ARGUED` Use the [frame fixing the input plane and swapping $\mathbf j,\mathbf k$](#mirror-arc-octant-one-two-cyclic-frame-orientation) $J$, and the elementary spinor $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. On imaginary three-space, $J$ and $-J$ induce the same conjugation on rotations. The latter is a half-turn about $\mathbf j-\mathbf k$, implemented with the rational quaternion $n=\mathbf j-\mathbf k$ by $S(h)=nhn^{-1}$, where $n^{-1}=(-\mathbf j+\mathbf k)/2$. The map $S$ supplies an identity-preserving spinor realization of the change of rotation frame.

Since $S$ negates $\mathbf i+\mathbf j+\mathbf k$, it sends $u$ to $\bar u$. Direct multiplication gives $u^3=-1,\ u^6=1$. Fix the same signed rotor $u$ for each elementary $C$. Then for every $m\ge0$,
$$
S(u^m)=u^{-m}=(-1)^m\,u^{2m}.
$$
The rotation endpoints match for all $m$, while the signed words differ by a minus sign for odd $m$. At the shortest positive common projective closure, $m=3$, their signed endpoints are $-1,+1$. This gives the spinor closure in §30.8 a concrete pair of rational words.

A squared overlap erases this sign. Supply an equal-amplitude, phase-locked reference arm in the identity state and prescribe bright intensity $\|(1+h)/2\|^2=(1+\Re h)/2$. The two readings are $3/4,1/4$ at $m=1$ and $0,1$ at $m=3$. This measurement requires the relative sign and reference arm. Observing conjugation alone or observing a projective direction gives the endpoints aligned in the $J$ frame.
