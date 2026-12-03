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

<a id="mirror-arc-parent-berry-alternating-block-poles"></a>

**How far can the convergence boundary move when only the frequency of switching gates changes?** Use the [corner and central blocks](#mirror-arc-parent-berry-swapped-central-corner-blocks). In each round take $m$ corner frames $000$ followed by $m$ central frames $333$. Repeat for $j$ rounds. The two bilateral conjugations are inverses, so each round acts identically on every integer quaternion. On seed $1$ all intermediate readings are also identical. Set $n=3m,\ L=2^n,\ e=(-1)^n$. The parent matrix for one round is the positive matrix $B=A_n C_n$ with determinant $L$. The antisymmetric direction $(0,1,-1)$ under interchange of coordinates two and three has eigenvalue $e$. On the remaining symmetric plane the trace and determinant are
$$
T=(1+2m)L+(1-2m)e,\qquad eL.
$$
To obtain these, multiply $C_n=eI+(L-e)J/3$ by the corner shear $A_n$, subtract $e$ from the trace and divide the determinant by $e$. The larger root $\lambda=(T+\sqrt{T^2-4eL})/2$ satisfies $\lambda>L$ because the characteristic polynomial on the plane takes the value $-2mL(L-e)<0$ at $L$. The other root $eL/\lambda$ has magnitude smaller than one.

`ARGUED` Let $P$ denote the Perron spectral projection of the positive matrix $B$. The three eigenvalues are distinct, hence $B^j=\lambda^j P+O(1)$. The columns of $P$ point along the same positive ray. Denote their lengths by $p_1,p_2,p_3$. Measuring the magnitude $\phi_{m,j}$ of the spin-half Berry phase around the short edges of the terminal triangle, the half-solid-angle formula gives
$$
q_m=L/\lambda^3,\qquad
\phi_{m,j}=\frac{q_m^j}{4p_1p_2p_3}\big(1+O(\lambda^{-j})\big).
$$
Here $m$ is fixed. The denominator arises from the product of the three column lengths and an angular factor tending to four. The numerator comes from $\det B^j=L^j$. The relative error from taking the arctangent is $O(q_m^{2j})$, absorbed in the remainder since $\lambda>L$.

Count one corner frame paired with one central frame as a unit of depth for every grouping, giving the scale $2^{mj}$. The positive series $\sum_{j\ge1}\phi_{m,j}2^{-mjs}$ has convergence abscissa
$$
\sigma_m=\frac{1}{m}\log_2 q_m .
$$
Subtract the geometric series with coefficients $q_m^j/(4p_1p_2p_3)$. The remainder is analytic in $\Re s>\sigma_m-\log_2(\lambda)/m$. The simple pole at the real boundary has residue $1/(4p_1p_2p_3m\log2)$. Pairwise alternation gives $m=1$, $\lambda=(25+3\sqrt{73})/2$ and $\sigma_1=-10.98593366\ldots$. As the group length increases, $\lambda/((1+2m)8^m)\to1$ and therefore $\sigma_m\to-6$. Each finite $m$ gives $\sigma_m<-6$ because $\lambda>8^m$. At equal gate multiplicities and with identical seed records, the frequency of switching still determines this real pole of the parent-sphere measurement.

<a id="mirror-arc-prime-corner-berry-two-shifts"></a>

**What prime-power signal changes when the same corner loop is reversed?** Start at integer seed $1$ and request gate $000$ every frame. Conjugation by the same trigram on both sides fixes the seed. At frame $r\ge1$ the corner has original vertex rays $e_1,3re_1+e_2,3re_1+e_3$. Write $n=3r$. The spherical triangle has solid angle $A=2\arctan((\sqrt{1+n^2}+n)^{-2})$ and weight $w=2A/\pi$ in the root octant. Against identity transport give the boundary-loop arm the relative offset $\theta_*=\cos\theta_*$ and one extra zero tick. Measure the two orientations separately. Writing $K=K(1)>0$ and $P_\infty=(1+K\cos\theta_*)/2$, the bright readings are $P_\mp=(1+K\cos(\theta_*\mp A/2))/2$. [Primitive vertices in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [Oriented detector](#mirror-arc-octant-attention-li-positive-readout)

The first instrument records $g_2(r)=wP_-$. The second records $g_4(r)=w(P_--P_+)=wK\sin\theta_*\sin(A/2)$. With the orientations taken in this order both coefficients are strictly positive. Expand $A=1/(2n^2)+O(n^{-4})$. The single port retains the zero-area background and it cancels in the oriented difference. The resulting coefficients are

$$
g_m(r)=c_m r^{-m}+O(r^{-m-2}),\qquad
c_2=\frac{P_\infty}{9\pi},\qquad c_4=\frac{K\sin\theta_*}{324\pi}.
$$

Independently choose the prime-power weight on the frame index, setting $\Lambda(p^a)=\log p$ for $a\ge1$ and zero elsewhere. The same orbit gives two Dirichlet readings. For $m=2,4$ and $\Re s>1-m$ one has

$$
\sum_{r\ge1}\Lambda(r)g_m(r)r^{-s}
=-c_m\frac{\zeta'(s+m)}{\zeta(s+m)}+R_m(s).
$$

The remainder is holomorphic on $\Re s>-m-1$ because $\Lambda(r)\le\log r$ and the coefficient error is $O(r^{-m-2})$. The logarithmic derivative of the Euler product gives the displayed identity and hence meromorphic continuation there. At the real abscissa $1-m$ the pole has residue $c_m$. Every nontrivial zero $\rho$ contributes a pole at $\rho-m$ of residue $-c_m\,\operatorname{ord}_\rho\zeta$. The book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) places those poles on the lines of real part $-3/2$ and $-7/2$, respectively. Assigning prime-power weights to frame indices is an experimental choice.

A finite prime-power window provides a numerical check. Partial summation with $\psi(x)=x+O(\sqrt{x}\log^2 x)$ gives, as $x\to\infty$,

$$
x^{m-1}\sum_{x<r\le2x}\Lambda(r)g_m(r)
=\frac{c_m(1-2^{1-m})}{m-1}+O(x^{-1/2}\log^2 x).
$$

The constants are approximately $0.01537164$ and $0.000192865$. At $x=10000$ the prime-power sums give $0.01530901$ and $0.000191863$. The two readings follow from the orientation convention and the spherical area weight. Identifying a difference in physical elapsed time would require a clock measurement. [Schoenfeld's Chebyshev-function estimate](https://doi.org/10.1090/S0025-5718-1976-0457374-X)

<a id="mirror-arc-octant-four-label-opposite-berry-loops"></a>

**Which detector labels distinguish forward and reverse traversal of the same corner boundary?** Fix an identity reference arm and encode each loop's relative spinor phase as a point on the unit circle. This experiment feeds that phase to a calibrated classical readout function. After $r$ frames repeatedly retaining the first corner, write $n=3r$. The integer vertex rays are $e_1,ne_1+e_2,ne_1+e_3$. The shortest-edge solid-angle formula gives the unsigned half-area $b=\arctan((\sqrt{n^2+1}+n)^{-2})$. With zero reference offset the two phase inputs are $p_\pm=(c,\pm v)$, where $c=\cos b,\ v=\sin b$. Take the forward orientation to follow the ordered vertices $e_1\to ne_1+e_2\to ne_1+e_3\to e_1$, normalized on the unit sphere. The raw columns have determinant $+1$. On the positive input ray the shortest-gate product has phase $e^{-ib}$, so forward gives $p_-=(c,-v)$ and reverse gives $p_+=(c,+v)$. For the $h=-1$ label after the frame rotation $R$, the signed difference $f_{-1}(Rp_+)-f_{-1}(Rp_-)$ has positive numerator $30v(5950+10000c)$. The higher reading belongs to the reversed loop. Here $0<b\le\pi/4$ and the chord length is $2v$. Access to this relative phase from an experiment reporting only the endpoint ray requires a reference arm.

The [frozen four-label circle inverse bound](lean:D5/S3/Observer/Conditioning/FourLabelledThroatInverse.sharp_four_output_floor) applies to every positive-length short arc. Two fixed frames each read $f_h(x,y)=15|y|/(34+16h x)$ for $h=\pm1$, with the second using $(({-7x+24y})/25,({-24x-7y})/25)$. The maximum like-label difference is at least $70/\sqrt{4581161}$ times chord length, with the constant optimal over all chords. For the specific endpoints $p_\pm$ both like-label differences vanish in the first frame. In the second frame $24c>7v$ fixes the sign of the two absolute-value numerators. Subtraction gives

$$
\frac{|\Delta f_h|}{2v}
 =\frac{15|5950-10000h c|}{(850-112h c)^2-(384v)^2}.
$$

For $h=-1$, use $c\ge\sqrt{2}/2>7/10$ and bound the denominator by $962^2$. The ratio is at least $15(5950+7000)/962^2>1/5$. This estimate is a worked calculation for the specified phase frame and corner family. [Definitions of the four readings and the sharp upstream bound](https://github.com/the-omega-institute/trureturing/blob/69ccb32369dc/Blueprint/D5/S3/Observer/Conditioning/FourLabelledThroatInverse.md)

At one frame $000$ the chord length is approximately $0.05264983$. The negative label in the second frame changes by $0.01361092$. As $r$ increases its difference divided by chord length tends to $15\cdot15950/962^2\simeq0.25852456$. Suppose the absolute error in each reading of this label is at most $\epsilon$. The uncertainty intervals around the two true outputs are disjoint when $2\epsilon<|\Delta f_{-1}|$. The uniform estimate makes $\epsilon<v/5$ sufficient. This condition specifies detector-output accuracy. Implementing the readout on a physical phase reference would require a calibrated realization and a noise model.

<a id="mirror-arc-octant-throat-address-reset"></a>

**Can level three of one frame become level zero of the next?** `MODEL` Use the primitive integer rays of the spherical quadtree in §30.7. Use local digits $0,1,2,3$ for the children in source-array order, the first three corners followed by the central child (internal corner flag −1). In this model a higher-level observer supplies a fresh finite preparation budget and retains the parent frame. The source stopping threshold applies within its frame. Four visible levels $0,1,2,3$ contain three choices and hence $4^3=64$ addresses. Connecting these addresses to the two three-bit gate inputs of §38.18 uses a chosen six-bit encoding. Actual gate execution still depends on program priority and divisibility. On descent append the selected frame address and reset the local level to zero. [Integer recursion in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

**Round metric after a frame change.** Use orthonormal Cartesian coordinates at the original sphere as the Euclidean reference throughout. Let $A$ take homogeneous coordinates in the current parent cell to root coordinates, and let $B$ be the relative column matrix of the selected child in that parent. The cumulative matrix is $T=AB$, giving root-sphere direction $Tx/\|Tx\|$. Selecting a further relative child $D$ updates the cumulative matrix to $TD$. The root ray agrees with direct subdivision by $(AB)D=A(BD)$. The parent's unnormalized Gram matrix is $G_{\rm parent}=A^\top A$. The child's is $G=T^\top T=B^\top G_{\rm parent}B$. On the sum-one section write $q=x^\top Gx$. Each tangent vector $v,w$ has coordinate sum zero. Differentiating $Tx/\|Tx\|$ yields $g_x(v,w)=v^\top Gw/q-(v^\top Gx)(w^\top Gx)/q^2$. At the original root take $A=I$ and choose the first corner three times. Then $B$ has columns $e_1,3e_1+e_2,3e_1+e_3$ and the first pair has normalized inner product $3/\sqrt{10}$. If this corner becomes the next local root, angles in its descendants use the Gram matrix inherited from the corner.

Three central selections give a particularly simple check. With $J$ the three-by-three all-ones matrix, the central child matrix is $D=J-I$ and one frame gives $D^3=3J-I$. It multiplies $(1,1,1)$ by eight, fixing its projective ray. In the chart $\sum_i x_i=1$, write $x=(1,1,1)/3+h$ with $\sum_i h_i=0$. Embedding into the parent and normalizing by coordinate sum gives $x\mapsto(1,1,1)/3-h/8$. The inverse chart for one frame of descent reverses and magnifies that transverse displacement by eight. This central fixed ray is a geometric object to compare with the self-referential angle in §30.10. Using iteration count as physical time requires additional dynamics. These sum-one coordinates belong to the current parent. The inverse chart has domain the selected central subtriangle. To express the map in the original root after a noncentral prefix, compose with the projective map of that prefix.

Each corner matrix has determinant one and the central matrix has determinant two. The edge sums in the primitive-ray recursion of §30.7 are already primitive. Thus a frame with $k$ central selections has $\det B=2^k$. For a primitive integer vector $x$, if a positive integer $d$ divides every coordinate of $Bx$, the adjugate identity implies $d\mid\det B$. The central frame attains $d=8$ at $x=(1,1,1)$. This tests the common factor removable at each rescaling. Each frame reads six bits. Reversible addressing at depth $r$ distinguishes $64^r$ cells and needs $6r$ bits of history in the worst case, or an external record from which the history can be recovered.
 Here $B$ is the relative matrix of the three new choices and $0\le k\le3$. A cumulative matrix $T$ over several frames satisfies $|\det T|=2^{\sum k_j}$, so the same adjugate argument gives $\gcd(Tx)\mid|\det T|$. The actual input requires computing $\gcd(Tx)$. For instance the central frame gives one on $x=e_1$. [Primitive edge sums](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [Local attention and the root angle](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) · [Bilateral rotor gates](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

<a id="mirror-arc-octant-sphere-gate-lifetime"></a>

**Sample one uniform direction on the root octant and follow its address. How long does the integer gate take to reject for the first time?** Keep the seed $1$ and the six-bit frame convention from the [preceding experiment](#mirror-arc-gate-round-address-Landau). Ties on cell edges may be resolved arbitrarily. Read every frame from the same sampled direction and carry the integer quaternion into the next frame after success. Let $T$ be the first rejected frame, numbered from one, and $S_r=\Pr(T>r)$. For this sampling rule $\mathbb E T<\infty$ and $\mathbb E T^2=\infty$. Both statements concern frame counts.

First sample uniformly on the planar simplex $x+y+z=1$, with tail probability $S_r^{\rm pl}$. Let $h=(a,b,c)$ give the coordinate sums of the three integer columns of a parent cell. Digits $0,1,2,3$ update the heights to $(a,a+b,a+c),(a+b,b,b+c),(a+c,b+c,c),(b+c,c+a,a+b)$, respectively. Write $hD_w$ for the height row after a three-digit word $w$. Its planar area fraction relative to the parent is $2^kabc/\prod_i(hD_w)_i$, where $k$ counts central digits $3$. Starting from the root, the four updates preserve the triangle inequalities among the heights. At depth $n$ the largest-to-smallest height ratio is at most $n+1$. Each corner increases the ratio by at most one, and the central pair sums have ratio at most the preceding one. Edge sums in the integer recursion stay primitive. [Induction in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

At every surviving parent the rejected set $\mathcal F$ consists of the 32 frame words with an odd total number of digits $1,2$. When the least column is at corner $0$, normalize by its height and interchange corners $1,2$ if needed. The heights are then $(1,t,t+\delta)$ with $t\ge1,\ 0\le\delta\le1$. For each $w\in\mathcal F$ put $\ell=(0,1,1)D_w$. Three applications of the displayed updates give $\ell_i\ge1$ for each rejected word. Grouped by $k=0,1,2$, the sums of $2^k/\prod_i\ell_i$ are $793/450,10/9,62/225$, totaling $L=1417/450$. To reproduce them, start with $(0,1,1)$, visit the four children at each of three steps, retain the odd-mismatch leaves and sum the reciprocals of their height products weighted by $2^k$.

Each entry of $(1,0,\delta)D_w$ is at most $8$, since each update at most doubles the previous maximum. Hence $(hD_w)_i\le(t+8)\ell_i$ and $abc\ge t^2$. Planar rejection probability in the next frame is at least $Lt^2/(t+8)^3\ge L/(t+728)$ by $t\ge1$. When a smallest column is at corner $i=1$ or $2$, the word $iii$ itself rejects. Retaining the minimum $a$ three times increases the other heights $b,c$ to $b+3a,c+3a$. That word has probability $bc/((b+3a)(c+3a))\ge1/16$. After $r$ successful frames the digit depth is $3r$. Both cases give conditional rejection probability at least $L/(3r+729)$. It follows that

$$
S_r^{\rm pl}\le\prod_{j=0}^{r-1}\left(1-\frac L{3j+729}\right)
=O\!\left((r+1)^{-1417/1350}\right).
$$

The estimate uses $\log(1-u)\le-u$ and the harmonic sum. The area Jacobian of radial projection, $1/(\sqrt3\|x\|^3)$, is bounded above and below by positive constants on the original simplex. The round tail probability $S_r$ inherits the upper bound. The cell that continually selects $000$ always passes and has planar area fraction $(3r+1)^{-2}$. The lower Jacobian bound thus gives $S_r\ge c(3r+1)^{-2}$ for some $c>0$. The tail-sum formula yields finite $\mathbb E T^q$ for every $0<q<1417/1350$. The second moment $\mathbb E T^2=\sum_{r\ge0}(2r+1)S_r$ dominates a divergent harmonic sum. Since the preceding bright-and-accepted probability satisfies $S_r/2\le V_r\le S_r$, the series $\sum_r V_r64^{-rs}$ has a finite value at $s=0$ and its derivative tends to minus infinity along the positive real axis.

<a id="mirror-arc-admissible-octant-area-stopping-moments"></a>

**With parent-sphere area sampling, how many frames elapse before the first integer gate fails?** `MODEL` Draw one uniform direction in the first spherical octant and descend into the successive cells containing it. Each frame has three quaternary digits. Send their high and low bits to the inner and outer trigram, respectively, starting from the integer quaternion seed $1$. After any successful frame the state is still a signed coordinate unit. The $32$ admissible addresses have an even total number of digits $1,2$. Shared edges have zero area. Let $T$ be the index of the first failure, starting at one, and put $S_r=\Pr(T>r)$. [Ordered quadtree subdivision](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [Parity criterion for the integer register](ch03-s04-s11-composable-smoothing-windows.md)

First draw a point uniformly on the planar simplex $\sum x_i=1,\ x_i\ge0$. Write the three integer vertex rays of a parent as matrix columns and take their respective coordinate sums as the heights $h=(h_0,h_1,h_2)$. For a child matrix $D$ with columns $v_i$, normalizing each vertex by its height gives the ratio of child to parent triangle areas
$$
\frac{\det D\,h_0h_1h_2}{(h\cdot v_0)(h\cdot v_1)(h\cdot v_2)}.
$$
At the root all heights are equal. A corner choice gives $(a,a+b,a+c)$ up to permutation, and a central choice gives the three pairwise sums. These rules preserve the triangle inequalities between heights. If $M$ is the largest height, the second largest is at least $M/2$.

Every successful frame other than $000$ brings the ratio of largest to smallest height to at most $16$. In each of these other $31$ frames every column of the child matrix has at least two positive components. To retain an original coordinate-axis ray one must follow its unique corner child at every subdivision. This gives only $000,111,222$, of which $111,222$ fail. Starting from unit columns, addition at most doubles the maximum coordinate sum at each subdivision, so the sum in any frame column is at most eight. Each new height therefore lies in $[M/2,8M]$. The root and the end of every such successful frame both give starting points with height ratio at most $16$.

`ARGUED` From each starting point count consecutive $000$ frames and include the first subsequent frame of a different address in this run. If that last frame fails, stop. If it succeeds, start a new run. At each starting point the planar conditional probability of an immediate $111$ is $h_0h_2/((h_0+3h_1)(h_2+3h_1))\ge\delta=49^{-2}$. The probability of reaching run $i$ is thus at most $(1-\delta)^{i-1}$. The conditional probability that the first $k$ frames of a run are all $000$ is
$$
\frac{h_1h_2}{(h_1+3kh_0)(h_2+3kh_0)}\le\frac{16^2}{9k^2},\quad k\ge1 .
$$
The corner shear adds three times the same height at each frame. An infinite run has conditional probability zero. The run length $L_i$, including its last frame, satisfies $\Pr(L_i>x\mid\text{start and previous history})\le114/x^2$. For $x\ge2$ take $k=\lfloor x\rfloor\ge x/2$. For $0<x<2$ use the probability bound one.

Take $a_i=1/(i(i+1))$, whose sum is one. If $T>r$, some run actually reached must satisfy $L_i>ra_i$. Hence for $r\ge1$ the planar probabilities obey
$$
(1+3r)^{-2}\le\Pr(T>r)\le
\frac{114}{r^2}\sum_{i\ge1}(1-\delta)^{i-1}i^2(i+1)^2 .
$$
The lower bound comes from $r$ consecutive $000$ frames at the root. The density under radial projection to the sphere is proportional to $\|x\|^{-3}$, with $1/\sqrt3\le\|x\|\le1$. The two areas differ by bounded positive factors, so on the sphere $S_r$ has matching upper and lower bounds of order $r^{-2}$. The identity $\mathbb E[T^q]=\sum_{r\ge0}((r+1)^q-r^q)S_r$ gives finite positive moments precisely for $0<q<2$. Following a single sampled parent direction throughout retains the conditioning imposed by all previous addresses.

<a id="mirror-arc-spherical-gate-tail-coefficient"></a>

**Which spherical vertices contribute the leading probability of a long accepted history?** Use the [first-rejection experiment](#mirror-arc-admissible-octant-area-stopping-moments). Sample one uniform direction on the original octant. Let $T$ be the first rejected frame and $S_r=\Pr(T>r)$. Group consecutive $000$ frames with the following frame that ends their run. An entrance prefix $p$ is the empty root or any accepted history ending in a successful frame other than $000$. Let $B_p$ denote its integer column matrix in root coordinates and $a_p$ its first column. The tail has leading coefficient

$$
\lim_{r\to\infty}r^2 S_r
=C_\Omega=\sum_p\frac{|\det B_p|}{9\pi\|a_p\|^3}.
$$

**One fixed entrance.** Normalize each ray by its coordinate sum onto the root plane $x+y+z=1$. If the column heights are $\alpha,\beta,\gamma$, a further $k$ frames of $000$ increase the last two heights by $3k\alpha$. The resulting cell occupies fraction $|\det B_p|/(\alpha(\beta+3k\alpha)(\gamma+3k\alpha))$ of the root simplex. It shrinks to $x=a_p/\alpha$ as $k\to\infty$. The density of uniform spherical measure relative to normalized planar measure is $1/(\pi\|x\|^3)$, continuous and bounded above and below by positive constants on the simplex. Multiply by $k^2$ the unconditional probability of reaching entrance $p$ and then seeing at least $k$ consecutive $000$ frames. Its limit is the displayed summand. Frame $k+1$ after this entrance may also equal $000$. The closing frame increases the run length by one.

**Why can the entrance contributions be added?** In order of appearance let $Z_i$ be the run lengths, using zero for an unreached run. Then $T=\sum_i Z_i$ almost surely. For each of the 31 accepted frames other than $000$, every output column has at least two positive entries, giving the uniform bound on the ratio of entrance heights proved above. The conditional area formula and the bounded density ratio give a constant $M$ such that $\Pr(Z_i>x\mid\text{given entrance})\le M/(1+x)^2$ uniformly over the history. At each entrance immediate rejection has probability uniformly bounded below. Consequently the probability of reaching run $i$ is at most $q^{i-1}$ for some $q<1$. The possible entrances of run $i$ are disjoint and the conditional tail bound permits passage of the limit through their sum. Its coefficient is bounded by $Mq^{i-1}$.

First keep $N$ runs. At entrance $j$ each earlier $Z_i$ is known, so for $i<j$ the probability that both exceed $x$ is $O((1+x)^{-4})$. Fix $0<\eta<1$. If their sum exceeds $r$, one length exceeds $(1-\eta)r$ or at least two exceed $\eta r/N$. A single length exceeding $r$ suffices for the converse bound. Apply the two-run estimate and let $\eta\downarrow0$ to obtain the sum of the individual coefficients for fixed $N$. If the remaining lengths total more than $\eta r$, some $Z_{N+j}$ exceeds $\eta r/[j(j+1)]$. A union bound shows that $r^2$ times this probability is at most $M\eta^{-2}q^N\sum_{j\ge1}q^{j-1}j^2(j+1)^2$. Taking $N\to\infty$ to remove the remainder and then $\eta\downarrow0$ gives the formula.

The entrances ending at depths zero through three frames contribute approximately $0.035368,0.077469,0.037167,0.016589$, with partial sum approximately $0.166592$. For the area-weighted bright readout $V_r$, the largest cell solid angle at depth $3r$ tends to zero, so $r^2V_r\to P_\infty C_\Omega$. Writing $H(s)=\sum V_r64^{-rs}$ gives $H(0)-H(\sigma)\sim P_\infty C_\Omega(\log64)\sigma\log(1/\sigma)$ as $\sigma\downarrow0$. Put $t=\sigma\log64$. For $r\le1/t$ expand $1-e^{-tr}=tr+O((tr)^2)$. Above $1/t$ the $r^{-2}$ tail contributes $O(t)$. This yields the leading term, with positivity and limit comparison allowing $V_r$ in place of a constant times $r^{-2}$.

<a id="mirror-arc-conditioned-direction-atoms"></a>

**What does a detector see when it records only directions that still pass the gates?** Sample a single uniform direction $U$ on the original octant, use seed $1$ and keep following its address. Condition on all integer gates passing through frame $r$, written $T>r$. For any continuous angular response $f$,

$$
\lim_{r\to\infty}\mathbb E[f(U)\mid T>r]
=\frac{1}{C_\Omega}\sum_p
\frac{|\det B_p|}{9\pi\|a_p\|^3}\,
f\!\left(\frac{a_p}{\|a_p\|}\right).
$$

Here $p$ ranges over the empty prefix and accepted prefixes ending in a successful frame other than $000$, with $a_p=B_pe_1$. Contributions on the same ray add. Apply the [survival-tail coefficient argument](#mirror-arc-spherical-gate-tail-coefficient) to the nonnegative measure $f(U)d\Pr$ for $f\ge0$. At a fixed entrance the cell with at least $k$ more consecutive $000$ frames shrinks to $a_p/\|a_p\|$, multiplying that entrance's coefficient by the value of $f$ at this direction. The estimates for two long runs and for the remaining runs increase by at most the factor $\|f\|_\infty$. Apply this to the positive and negative parts of a general continuous $f$ and divide by $r^2\Pr(T>r)\to C_\Omega$.

At each finite $r$ the conditional law has a density with respect to spherical area. Its limiting law is concentrated on countably many integer rays, with convergence understood through continuous detector readings. The empty prefix contributes mass $1/(9\pi C_\Omega)$ at $e_1$. For a nonempty entrance the first column of its last frame uses a positive combination of at least two distinct parent columns. Those columns are nonnegative and linearly independent, so their combination cannot lie on a root coordinate axis. Thus the empty prefix gives the full mass at $e_1$, and the other two axes $e_2,e_3$ have zero singleton mass. At every finite frame the probability of sampling exactly $U=e_1$ is still zero. Point tests and finite-resolution observations can therefore be distinguished experimentally in the model.

Shrink the aperture with frame depth. Write $y=u_2/u_1,\ z=u_3/u_1$, taking $y+z=+\infty$ on $u_1=0$. Measure $y+z\le\lambda/r$ at fixed $\lambda\ge0$. The entire cell of $r$ consecutive $000$ frames in this chart is the triangle $y+z\le1/(3r)$, $y,z\ge0$. The spherical area density is $(1+y^2+z^2)^{-3/2}$, normalized by root solid angle $\pi/2$. For $0\le\lambda\le1/3$ every direction in the aperture passes. Rescaling area gives unconditional mass asymptotic to $\lambda^2/(\pi r^2)$ for $\lambda>0$ and zero for $\lambda=0$. A larger aperture contains the repeated-corner cell and eventually fits within any fixed closed cap around $e_1$. Apply the closed-set bound for weak convergence and then shrink the fixed cap to the point. This gives

$$
\lim_{r\to\infty}\Pr\!\left(y+z\le\lambda/r\mid T>r\right)
=\frac{\min(\lambda,1/3)^2}{\pi C_\Omega}.
$$

For instance, increasing the resolution parameter $\lambda$ from $1/6$ to $1/3$ quadruples the limiting count rate. Increasing it again to $1/2$ already yields the full limiting mass at $e_1$ under this scaling. This directional statistic depends jointly on gate selection and angular resolution.

<a id="mirror-arc-gate-tail-prime-power-window-error"></a>

**When the stopping tail is sampled at prime-power depths, is the geometric approximation precise enough for the prime-counting error bound?** In the [single-parent-direction protocol](#mirror-arc-spherical-gate-tail-coefficient) put $S_n=\Pr(T>n)$ and $C_\Omega=\lim n^2 S_n$. The von Mangoldt weight $\Lambda(n)$ equals $\log p$ at a prime power $p^k$ and zero elsewhere. To use $C_\Omega/n^2$ in a window $X<n\le2X$, first bound the cost of that substitution.

At the start of each run of corner frames $000$ the ratio of any two of the heights $h_0,h_1,h_2$ is at most $16$. Let $x_i$ be the three vertices normalized to the planar simplex. After $k$ corner frames the second and third vertices are $(3kh_0x_0+h_jx_j)/(3kh_0+h_j)$ for $j=1,2$. Both lie within $O(1/k)$ of $x_0$ uniformly. The normalized spherical density $J(x)=1/(\pi\|x\|^3)$ is positive, bounded and Lipschitz on the compact simplex. Replacing it by $J(x_0)$ throughout this corner cylinder incurs relative error $O(1/k)$. The exact planar conditional area $h_1h_2/((h_1+3kh_0)(h_2+3kh_0))$ also equals $h_1h_2/(9h_0^2k^2)$ times $1+O(1/k)$. Both estimates are uniform over starting cells.

Let $L_i$ be the length of run $i$, including its terminating frame, and set it to zero for an unreached run. Let $c_i$ be the contribution to $C_\Omega$ from all starts of run $i$. Taking $k=\lfloor x\rfloor$ for real $x\ge2$ gives $\Pr(L_i>x)=c_i x^{-2}(1+O(1/x))$ with $\sum_i c_i=C_\Omega$. Both the probability of reaching run $i$ and $c_i$ decay geometrically in $i$, by the planar lower bound on immediate failure at each start and bounded spherical density. Conditional on a full starting history the spherical tail is also uniformly $O(x^{-2})$. Thus the probability that distinct runs exceed thresholds $a,b\ge2$ is $O(a^{-2}b^{-2})$. Condition at the start of the later run, where the earlier length is already known.

`ARGUED` Take $N=\lceil A\log n\rceil$ with $A$ large enough that the probability of reaching run $N+1$ and $\sum_{i>N}c_i$ are both $O(n^{-4})$. Set $h=n^{1/3}$. If the sum of at most $N$ runs exceeds $n$ but the longest run is at most $n-Nh$, the longest is at least $n/N$ and some other run exceeds $h$. Summing over at most $N^2$ ordered pairs bounds the probability of this event by $O(N^4n^{-2}h^{-2})$. Conversely a run exceeding $n$ suffices for survival to $n$. Subtracting pairwise overlaps among the first $N$ such events costs $O(N^2n^{-4})$. Bound the total tail from below and above by the one-run sums at $n$ and $n-Nh$ with these errors. The leading terms at the two thresholds differ by $O(Nh/n^3)$. It follows that
$$
S_n=\frac{C_\Omega}{n^2}+O\!\left(n^{-8/3}\log^4 n\right).
$$

With the book's [classical Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) as spectral input, the von Koch estimate gives $\psi(x)=\sum_{n\le x}\Lambda(n)=x+O(\sqrt x\log^2 x)$. Apply partial summation with weight $n^{-2}$. The main integral is $\int_X^{2X}t^{-2}\,dt=1/(2X)$, and the endpoint and integrated errors are $O(X^{-3/2}\log^2 X)$. Substituting the geometric tail costs a further $O(X^{-5/3}\log^4 X)$ because the total prime-power weight in the window is $O(X)$. Consequently
$$
\sum_{X<n\le2X}\Lambda(n)S_n=\frac{C_\Omega}{2X}+O\!\left(X^{-3/2}\log^2 X\right).
$$
Depth here is an ordinary integer, and the weight applies to the spherical probability of surviving the entire address. The error comparison applies to this window and observation protocol.


The quantitative remainder also locates arithmetic poles for the actual survival sequence. Put $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$. On $\Re s>-1$ the logarithmic derivative of the Euler product gives
$$
G(s)=-C_\Omega\frac{\zeta'(s+2)}{\zeta(s+2)}+E(s).
$$
Since $\Lambda(n)\le\log n$, the geometric error makes the series for $E$ absolutely and locally uniformly convergent in $\Re s>-5/3$. Thus $G$ extends meromorphically there. The residue at $s=-1$ is $C_\Omega$, and each nontrivial zero $\rho$ gives residue $-C_\Omega\operatorname{ord}_\rho\zeta$ at $s=\rho-2$. Classical RH places all these shifted zeros at $\Re s=-3/2$, inside the region of analyticity of the remainder.

## Geometric prerequisites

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

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**Which arm carries the self-referential phase offset when two orthogonal routes meet?** Take a unit input spinor on the positive $e_1$ ray. Let $F$ transport it along $e_1\to e_2$ and $D$ along $e_1\to m\to e_2$, using shortest gates on every edge. The loop going out along the floor and back along the detour bounds the oriented triangle $e_1,e_2,m$ of solid angle $A\ge0$. On the input ray $D^\dagger F=e^{-iA/2}$ and its conjugate $F^\dagger D=e^{+iA/2}$. Coincident floor paths, the pivot $m=[1:1:1]$ and the pole $m=e_3$ give $A/2=0,\pi/12,\pi/4$, respectively. [Rotors, local budgets and the root angle in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

By the book’s [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the Cayley value $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ has unit modulus for every nontrivial zero. Count zeros with analytic multiplicity and set $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$, with $\lambda_{-j}=\lambda_j$. Zero counting gives $\sum_\rho|\rho|^{-2}<\infty$. Since $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ and $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$, the sums converge absolutely for fixed $j$ and $\lambda_1>0$. Normalize by $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$. Conjugate pairing and cosine addition give $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$. The two-arm form averages squared norms with positive weights and its matrix has eigenvalues $1\pm |K(k)|$. [The Li zero sum](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

Use the same zero on both arms. Apply the relative offset $\delta$ and $k$ extra spectral ticks to the floor arm. The bright port reads $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$. Applying both to the detour gives $P_D=(1+K(k)\cos(\delta+A/2))/2$. Choose the detector calibration $\delta=\theta_*=\cos\theta_*$. From $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$ one obtains $K(0)=1,\ K(1)\simeq0.999196807$. For the three pivots in order, at $k=0$ the floor readings are $0.869543,0.944123,0.999464$ and the detour readings $0.869543,0.769779,0.523148$. At $k=1$ they are $0.869246,0.943766,0.999063$ and $0.869246,0.769562,0.523130$. The instrument assigns the spectral ticks. Reversing the sign of $k$ preserves $K(k)$.

The local attention model in §30.10 starts with an in-plane allocation $1/5$. Clearing a well of depth $3/5$ requires borrowing $b>2/5$, and the selected pivot's curvature cost must fit within $b$. With $b=1/2$ the experiment can pay the central pivot's $1/3$. The pole costs one. The root has zero exterior borrowing capacity. The model separately assigns the self-dual budget $\kappa^*=1/2$. The detector offset is an experimental choice. A physical time direction or gravitational effect would require dynamics and clock measurements.

<a id="mirror-arc-gate-round-address-Landau"></a>

**How much of the original sphere do the executable gate histories occupy?** Start from integer seed $1$. Use the [interleaved digit assignment](#mirror-arc-interleaved-octant-gate-domain), requesting a gate externally each frame and carrying its integral quaternion output forward upon acceptance. At $r$ frames there are $32^r$ accepted histories. After sampling a recorded cell, measure the bright port $P(A)=(1+K\cos(\theta_*-A/2))/2$, where $A$ is the cell solid angle on the original unit sphere. The positively oriented shortest-edge loop carries one extra zero tick and the relative offset $\theta_*=\cos\theta_*$ against identity transport. In the [calibrated two-arm readout](#mirror-arc-octant-attention-li-positive-readout), the kernel $0<K<1$ uses the registered [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and Li weights. Since $0<A\le\pi/2$ and $0<\theta_*<1$, the port satisfies $1/2\le P(A)\le1$. Distinct addresses are recorded separately.

For the same accepted set $\mathcal H_r$ define $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$, the joint probability of acceptance and a bright reading under uniform address sampling. Choosing a direction uniformly on the root octant gives the corresponding $V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$. Ambiguity on shared edges has zero area. The first experiment gives $2^{-r-1}\le U_r\le2^{-r}$. In the second experiment the single history consisting of $r$ copies of $000$ contributes positive mass. Its two rotors agree, so this gate returns the unit seed after each frame. With $n=3r$, its original rays are $e_1,ne_1+e_2,ne_1+e_3$ with determinant one. The solid-angle formula for a shortest-edge triangle gives
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
Hence $1\ge V_r\ge A_{3r}/\pi$. At three frames there are $32768$ admissible histories. Enumeration gives $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$. The two experiments give close numerical results over the first three frames. [Spherical recursion in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

Use the same Dirichlet scale $64^r$ for both instruments. Comparison with two geometric series puts the real abscissa of convergence of $\sum_r U_r64^{-rs}$ at $-1/6$. For $\sum_r V_r64^{-rs}$ the upper bound $V_r\le1$ gives absolute convergence on $\Re s>0$. The single corner supplies a polynomial lower bound, so the terms fail to approach zero at every real $s<0$. The real abscissa is exactly zero. For $\sigma>0$ the negative derivative is $(\log64)\sum_r rV_r64^{-r\sigma}$. It tends to positive infinity as $\sigma\downarrow0$ because the repeated corner alone supplies a harmonic lower bound. This argument leaves convergence of $\sum V_r$ at the boundary open. The two experiments share the same divisibility rules, input state and phase calibration. They assign different probability masses to a recorded address.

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
