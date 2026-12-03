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
\mathbb E[U^m\mathbf{1}_{\theta\in B}\mathbf{1}_{\phi\in W}]
=\mathbb E[D^m\mathbf{1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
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

## What tag–phase correlation survives a half-period exposure? {#ou-half-aperture-signed-zero-tags}

A half-period aperture cancels the nonzero even harmonics exactly at finite height (`MODEL / ARGUED`, numerical bounds `CERT`). On the round waist, take the one-turn route with leg angles $(3\pi/8,3\pi/8)$ and the two-turn route with leg angles $(\pi/8,\pi/2,\pi/8)$ and two right-angle turns of the same sign. Align the ordered endpoints by a rotation preserving orientation. Put $s=\sin(\pi/8)$ and close both paths by the common shorter geodesic. Relative to the registered analyzer frame, take the positive signed spherical excesses $E_1=2\arctan((1-s)/(1+s))$ and $E_2=2\arctan s$. In the ultrastatic model, start together and travel at the same constant subluminal speed without dwell. Both routes give the same elapsed times and the same squared shares along and perpendicular to the meridional normal when carrying a common initial pointer by parallel transport. Put $H=2^{64}$ and $c=3H/2$. Sample positive ordinates of $\zeta$ in $(H,2H]$ with weight equal to analytic multiplicity times $2-4|\gamma-c|/H$. The imported critical-line theorem gives the corresponding zeros $1/2+i\gamma$. Set $B=-1$ for $\gamma\le c$ and $B=1$ otherwise. Set $\lambda=\log2+4\pi/H$, $v=\lambda\gamma-4\pi c/H-\arccos(1/3)$ and $\alpha=12\Delta-1.305574$, with $\Delta=E_1-E_2$. [Calculation by height octave](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters) · [Waist-route transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Use $r=1,-1$ for the one- and two-turn routes. On a registered analyzer axis the unit phase is $e^{i(v+r\alpha)}U$, where the independent factor $U$ is $1$ with probability $19/20$ and uniform on the circle otherwise. The grid spacing in height is $\pi/\lambda$. An independent uniform grid origin gives uniform midpoint phase error $J$ on $[-\pi/2,\pi/2]$. The tag editor receives $B$ and $v+r\alpha+\delta_r+J+G$ modulo $2\pi$, with independent centered Gaussian noise $G$ of standard deviation $\sigma\ge0.04$ radians and $|\delta_+-\delta_-|\le0.02$ radians. The grid and Gaussian errors enter only the editor input used to choose a tag flip. The real part weighted by the tag comes from the analyzer phase $e^{i(v+r\alpha)}U$. Both routes use the same measurable flip rule, with its randomization independent of $U$ given the editor inputs. The per-route budgets are $2\times10^{-6}$ for tag-flip probability, $10^{-8}$ for subsequent phase-negation probability and $5\times10^{-7}$ for absolute scalar reporting error. Within each tag, only odd spectral moments enter the deviation of the editor input density from uniform. In the cosine-marked kernel difference, the nonconstant modes use even moments, and the constant mode uses the first moment. The written Landau estimate with constant $400$ bounds the first $78$ moments. The Gram matrix for $40$ frequencies spaced two apart uses only the even moments from these bounds. The one-turn population mean of edited tag times the real part of the edited phase exceeds the two-turn mean by at least $2.33\times10^{-10}$ after allowing for the report errors. Sampling adds a separate estimation error. [Kernel difference, tail bound, and rational computation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377407282)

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
\mathbf{1}_{4\mid m}\,F_m\cos(m\gamma\log n).
$$

This follows by summing four roots of unity. A single preparation replaces the indicator by one.

`ARGUED` Use the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and set $x=n^m$ in the [fixed-frequency explicit formula in Appendix C.1](appendix-c.md). Sum the expected readings for $0<\gamma\le T$ and divide by $T$. For the four preparations the limit is

$$
-\mathbf{1}_{4\mid m}\,F_m\,\frac{\Lambda(n^m)}{2\pi n^{m/2}} .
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

`ARGUED` The overlap of two fixed sectors is continuous and piecewise linear. Averaging it over the law of relative azimuth $V$ preserves its Lipschitz bound. The full scan thus meets the absolute continuity requirement of Corollary 5 of Ford and Zaharescu. The book’s [classical critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the corresponding zeros on the critical line. Take their frequency parameter to be $\log n/(2\pi)$. For a prime power $n=p^a$ the limiting normalized residual is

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

**Which angular window reveals the largest prime-power signal at a prescribed throughput?** `MODEL` In the smooth-meridian preparation of the [zero-driven scan](#mirror-arc-prime-zero-scan-window-overlap), let both windows use the same set $E$, a finite union of circle arcs. Normalize circle measure $\sigma$ to one and prescribe the transmitted fraction $\sigma(E)=\eta\in(0,1)$. The overlap function is still Lipschitz, so the height limit for the full scan applies at $n=p^a$. Put $y=n^{-1/2}$ and $f=\mathbf{1}_E$. Multiplying the residual by $-\pi/\log p$ gives

$$
S_y(E)=\sum_{m\ge1}|\widehat f(m)|^2y^m
=\tfrac12\left(\int_E\int_E P_y(\theta-\phi)\,d\sigma(\theta)d\sigma(\phi)-\eta^2\right),\qquad
P_y(v)=\frac{1-y^2}{1-2y\cos v+y^2}.
$$

The second equality uses the Fourier coefficients $y^{|m|}$ of $P_y$. This Poisson kernel decreases strictly with circle distance. The circle rearrangement inequality gives $S_y(E)\le S_y(I)$ for a single arc $I$ of measure $\eta$. A connected arc thus attains the largest possible residual magnitude. [Convolution rearrangement on the circle](https://doi.org/10.1080/17476938908814351)

`ARGUED` The same throughput also permits arbitrarily small residuals. Define $E_q=\{\theta:q\theta\bmod 2\pi\in I\}$, a set of $q$ equally spaced short arcs. Its nonzero Fourier modes are multiples of $q$, with coefficient $qm$ equal to the original coefficient $m$. Hence $S_y(E_q)=S_{y^q}(I)$. The leading term is $y^q\sin^2(\pi\eta)/\pi^2$ and the remainder is $O_\eta(y^{2q})$. For $n=2,\eta=1/4$ and $q=1,4,64$, the height residuals before rescaling are approximately $-0.01133137,\ -0.00316369,\ -2.60247\times10^{-12}$, respectively. The residual stays strictly negative for each finite $q$, and all three windows have identical throughput. The arrangement of the accepted directions controls the visible size of the prime-power reading.

<a id="mirror-arc-six-segment-linear-frame-error"></a>

**How does a linear operation change the error in the three-tick route test?** `MODEL / ARGUED` Let $y_2,y_3,y_4$ be the [unknown-axis experiment's](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks) reports in a common frame, with a single unit fibre axis shared across ticks on the true route and the boundary class available at decoding. For each candidate $j$, rotate the readings back through its known frames and average to get $v_j=\sum_k R_{j,k}^{\mathsf T}y_k/3$. The mean squared residual for a unit axis $u$ is $\sum_k\|y_k\|^2/3+1-2u^{\mathsf T}v_j$. The minimum is $\sum_k\|y_k\|^2/3+1-2\|v_j\|$. The fitted unit axis is $v_j/\|v_j\|$ when $v_j\ne0$, and every unit axis minimizes the residual at zero. A unique larger norm chooses the nearer candidate and equal norms leave a tie. A uniform joint RMS radius $\varepsilon<1/\sqrt{27}$ guarantees correct selection. At the threshold a midpoint between nearest predictions can tie. Without noise the true route recovers the original axis and the other norm is at most $25/27$, by the $25/9$ bound on the cross-rotation sum.

Write $y_k=R_{j,k}u+e_k$. On the true route, the unnormalized axis estimate satisfies

$$
\|v_j-u\|=\left\|\tfrac13\sum_k R_{j,k}^{\mathsf T}e_k\right\|
\le \sqrt{\tfrac13\sum_k\|e_k\|^2}.
$$

Equality holds when the three errors are $R_{j,k}e$ for one vector $e$, so the linear back-rotation and average has norm gain exactly one. The forward stack $u\mapsto(R_{j,k}u)_k$ is also isometric for the corresponding RMS metric. If instead the errors are independent and centered, each with covariance $\sigma^2\mathbf1$, the estimate has covariance $\sigma^2\mathbf1/3$. The two calculations quantify the propagation of coherent bias and independent noise. If $v_j$ is then normalized to a direction and the original estimate lies within $\varepsilon<1$ of the unit true axis, the maximum angular error is $\arcsin\varepsilon$, given by a tangent from the origin to the error ball. Whether the independent-noise model fits the instrument depends on preparation and calibration.

For a plain average in the laboratory frame, use the [tabulated six-segment pair](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-orthogonal-splice-equivalence) and the same axis $(7,2,-1)/\sqrt{54}$. In units scaled by $36\sqrt{54}$, the three intermediate readings are $(36,72,-252),(-180,-72,-180),(28,184,-188)$ on the one-turn route and $(-36,-72,-252),(-108,216,-108),(28,40,-260)$ on the two-turn route. Both sums equal $(-116,184,-620)$. The plain average merges these histories, whereas retaining both candidate-specific back-averages preserves the scores used by the nearest-prediction decoder.

<a id="mirror-arc-eight-pulse-coherent-landau-return"></a>

**If every route has the same duration and transport, can the path sum still depend on the observation?** `MODEL / ARGUED` Take the [two eight-edge loops with common rotor $H$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-pulse-closed-orthogonal-word). In each round a balanced splitter prepares equal amplitudes on the two routes, the $B$ route acquires a phase $e^{i\theta}$ and a balanced recombiner reads the sum port. Retain the event that this port succeeds in each of $m$ rounds. Use the same phase throughout and introduce no other route marking. The normalized one-round success amplitude acts as $H(1+e^{i\theta})/2$. The repeated amplitude is a finite sum over $2^m$ paths. Factoring out their common transport $H^m$ gives the success probability

$$
P_m(\theta)=\left|\frac{1+e^{i\theta}}2\right|^{2m}
=\cos^{2m}(\theta/2).
$$

If orthogonal marker states record the route in every round and are traced out, the cross terms disappear and the probability of consecutive successes is $2^{-m}$. The common transport comes from the geometry. Each probability also uses the specified operations for splitting, phase control and readout.

`MODEL / ARGUED` Set $\theta=\gamma\log x$ using the same zero through all rounds, with $x>1$ fixed and rational. Put $c_k=4^{-m}\binom{2m}{m-k}$. The finite Fourier expansion is $P_m(\theta)=c_0+2\sum_{k=1}^m c_k\cos(k\theta)$, with nonnegative coefficients. By the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-base Landau formula,

$$
-\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}\bigl(P_m(\gamma\log x)-c_0\bigr)
=\frac1\pi\sum_{k=1}^m c_k\,\frac{\Lambda(x^k)}{x^{k/2}}.
$$

Count positive ordinates with multiplicity and extend $\Lambda$ by zero away from integer prime powers. For fixed positive integer $m$ this limit is nonnegative on rational $x>1$ and is positive exactly when $x$ is an integer prime power. Normalizing by the number of zeros instead gives mean success tending to $c_0$, since the zero count divided by height diverges. The coherent path sum predicts the specified finite apparatus. [Gonek, fixed-base Landau formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` Take $m=8$ and the first hundred thousand positive ordinates in the table, enclosing each line in a ball of radius $3\cdot10^{-9}$ and using the last ordinate in the denominator. At $128$-bit precision the negatively signed, baseline-subtracted height reading lies in $(0.04781291,0.04781294)$ for base $2$ and in $(0.02824815,0.02824819)$ for base $4$. Finite readings at bases $3/2$ and $6$ lie in $(0.00001928,0.00001931)$ and $(-0.00003639,-0.00003635)$ respectively. Both limits vanish, and the finite readings have opposite signs. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-eight-pulse-landau-register-bank"></a>

**How many signs from paired zeta zeros recover the orthogonal-turn count in concatenations with the same endpoint rotor?** `MODEL / ARGUED` Fix $m=63$ rounds of the [two eight-edge loops with the prime register](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-pulse-positive-spin-divisor). Let $a$ count uses of the one-turn loop $A$ and $63-a$ the uses of the two-turn loop $B$. Every route returns to the same starting point with rotor $H^{63}$. The auxiliary register is $N_a=2^a3^{63-a}$, and the total turn count is $126-a$. There are $64$ possible count labels for the full history, with $\binom{63}{a}$ orderings at a given label. Assume a port can compare the log phase of the actual register with that of a known reference $N_r$ and deliver six binary signs to the receiver.

Use the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Subtract the reference phase from the actual register phase and then add $\gamma\log5$, yielding $\gamma(\log N_a-\log N_r+\log5)$. Set $x_k=5(2/3)^k$, $k=a-r$. Define $K_Y(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma\log x_k)$, counting positive ordinates with multiplicity. Conjugate pairing gives the real part and RH supplies the factor from real part one half. The fixed-base Landau formula yields

$$
\lim_{Y\to\infty}K_Y(k)=\frac{\log5}{2\pi\sqrt5}\,\mathbf1_{\{k=0\}}.
$$

For $k\ne0$, the valuations of $x_k$ at $2$ and $3$ have opposite signs, so neither $x_k$ nor its reciprocal is an integer. If $x_k<1$, evenness of cosine allows the formula to be used at $1/x_k>1$. At $k=0$ the resonant base is $5$. [Gonek, fixed-base Landau formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

For each bit $j=0,\ldots,5$, weight reference $r$ by $s_j(r)=(-1)^{\lfloor r/2^j\rfloor}$ and read the sign of $D_j(a)=\sum_{r=0}^{63}s_j(r)K_Y(a-r)$. Its limit is $s_j(a)\log5/(2\pi\sqrt5)$, so the six signs give the six bits of $a$. A protocol guaranteed to distinguish $64$ possible counts from a delivered binary record needs at least six bits. This counts the delivered bits. Computing them uses multiple references and ordinates. Reading only the common boundary rotor gives one value across all orderings and counts.

`CERT / NUM` Set $Y$ equal to the hundred-thousandth positive ordinate in Odlyzko's table. Enclose every input in a ball of radius $3\cdot10^{-9}$ and use the last row's ball in the denominator. At $128$-bit precision, evaluate the kernels for the $127$ differences $k$ and combine them into $64\times6$ reports. All $s_j(a)D_j(a)$ lie in $(0.07125,0.15423)$. Additional absolute error below $0.07125$ in each combined report therefore preserves the six signs for all $64$ counts at this table height. The calculation uses the stated zero table. Port preparation and measurement noise require a separate experimental specification. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-six-segment-boundary-hint-colors"></a>

**How many bits about the boundary does the observer need before choosing the next tick?** `MODEL / ARGUED` In the [adaptive tick-$2$ experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-adaptive-hopf-ticks), the acquisition device gets a deterministic function of the boundary class. A one-turn and a two-turn route in the same class always supply the same hint. The decoder can still receive the full boundary later. The hint helps acquisition avoid directions that are unfavorable for the remaining classes. For worst-case discrimination with a Euclidean error bound on each reading, three bits attain the noise tolerance of full early boundary disclosure.

`CERT / NUM` Represent each class by its ordered pair of exceptional-axis vectors $(v_i,w_i)$, with each vector defined up to overall sign. The $152$ classes give $50$ distinct ordered pairs. Classes with the same pair can share their sampling rule. Write $m(v,w)$ for the preceding minimum of the larger squared chord. To guarantee squared chord at least $T$, every class in a hint group must have $m(v_i,w_i)\ge T$, and any two classes in it must satisfy $m(v_i,w_j),m(v_j,w_i)\ge T$. These conditions suffice because minimization over the first reading can be interchanged with the two finite choices of candidates. Join types that violate a cross-class condition. A $k$-symbol hint attains $T$ exactly when the resulting graph admits a $k$-coloring, subject to the individual class bounds.

Construct the graphs at the rational breakpoints and try every available color at a most saturated vertex until a full coloring is found or all branches are exhausted. The largest $T$ for $1,2,4,7,8$ hint symbols is respectively $2/981,\ 37858/3435777,\ 44/243,\ 178/657,\ 86/291$. The last value equals $\min_i m(v_i,w_i)$, the full-disclosure ceiling. The closed per-reading error radius must be strictly below $\sin(\tfrac12\arcsin(\sqrt{T}/2))$. For zero, one, two and three bits the thresholds are approximately $0.01128881,0.02625162,0.10699499,0.13720487$. Seven symbols still fall short of the ceiling, so eight distinct hint values are necessary. This counts boundary information available in advance. Within a class, both true turn counts produce the same hint. [Rational enumeration and coloring code](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7390754748)

<a id="mirror-arc-six-segment-hopf-gram-mixtures"></a>

**Which measurements still separate the routes without a common external frame when the fibre axis can vary between preparations?** `MODEL / ARGUED` Use the [six-segment routes and Bloch observations](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks). Within each preparation keep one fixed unit axis $u$. Different preparations may use different axes. Take pairwise vector dot products within each preparation, then average the dot products across preparations. When these observations are accessible, an overall rotation of the coordinates leaves them invariant. The second moment $U=\mathbb E[uu^{\mathsf T}]$ is positive semidefinite with trace one. Conversely its spectral decomposition realizes any such matrix by a mixture of unit axes. The report at ticks $i,j$ is $\operatorname{tr}(R_i^{\mathsf T}R_j U)$, with $R_i$ the three-dimensional conjugation rotation at the vertex. Competing routes may use different candidate second moments $U,V$.

`CERT / NUM` Five ticks give ten off-diagonal dot products. Equate the ten reports of the competing routes and add $\operatorname{tr}U=\operatorname{tr}V=1$. The two symmetric matrices have twelve unknown entries in total. At ticks $0,1,2,3,4$, rational row reduction gives a unique algebraic solution for each of the 152 shared-boundary pairs. In every case at least one matrix fails positive semidefiniteness. These ticks therefore separate all admissible mixtures. At ticks $0,2,3,4,6$, positive semidefiniteness again excludes 148 pairs, while four pairs do admit positive semidefinite solutions on both sides. Checking the order-two minors shows that none of the four pairs admits two rank-one solutions. These coincidences require mixing. If each candidate keeps its own fixed unoriented axis across all preparations, both moments must have rank one, excluding all four collisions. The public program reconstructs the routes from the bilateral gates and verifies the collision equations and the principal minors on both sides for each witness it returns. [Executable rational collision certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7390381106)

With the first six ticks $0,\ldots,5$, the two affine spaces of fifteen reports are disjoint for every pair even under the relaxed symmetry and trace-one constraints. For a conservative noise bound eliminate each third diagonal entry using its trace, write $d$ for the report difference at zero free coordinates and $L$ for the coefficient columns of the ten free coordinates. The orthogonal residual $w$ of $d$ against the column space of $L$ gives affine separation $\|w\|$. Rational elimination over all pairs gives a square root of $\min\|w\|^2/(4\cdot15)$ between $0.04135885$ and $0.04135886$. Thus a closed RMS error below $0.04135885$ in the fifteen normalized Gram entries suffices to distinguish the routes. This guarantee uses the relaxation that drops positive semidefiniteness.

<a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a>

**How many preparations suffice if the six spectral signs must be inferred from binary clicks?** `MODEL / ARGUED` For the [63-round register](#mirror-arc-eight-pulse-landau-register-bank), put $d=\log(2/3)$ and $z_\gamma=e^{-i\gamma d}$. All reference phases for bit $j$ can be combined in advance:

$$
P_j(z)=\sum_{r=0}^{63}s_j(r)z^r=(1-z^{2^j})\prod_{\ell\ne j,\ 0\le\ell<6}(1+z^{2^\ell}).
$$

The factorization sums independently over the six address bits. For each fresh preparation at the same count $a$, sample a table row with probability $|P_j(z_\gamma)|/S_j$, where $S_j=\sum_\gamma|P_j(z_\gamma)|$. Skip zero-weight rows. Assume an ideal binary phase port can report $X\in\{-1,1\}$ with conditional mean $-\cos(\gamma(\log5+ad)+\arg P_j(z_\gamma))$. The unknown $ad$ is supplied by the register phase relative to $N_0$. Both the sampling probabilities and reference angles can be precomputed. Then $\mathbb E X=Y D_j(a)/S_j$, so the sign of the sample sum estimates the bit.

`CERT / NUM` Use the same hundred thousand tabulated zero ordinates, enclosing each input in a ball of radius $3\cdot10^{-9}$. Evaluate $|P_j|$ as the product of six absolute sine or cosine factors, including their factors of two. All six values of $S_j/100000$ lie in $(2.66,3.84)$. For each $j$ obtain a conservative positive lower bound $\mu_j$ on $s_j(a)YD_j(a)/S_j$ over the $64$ counts. Given independent shots for each bit, fixed route count and ideal calibration, the probability of a wrong sign in $n_j$ trials, counting ties as failures, is at most $\exp(-n_j\mu_j^2/2)$. From least to most significant bit, take $n_j=31937,33096,29605,38940,42046,27270$. Each bound is below $1/600$, so all six signs are correct with probability above $99\%$ by the union bound. In total $202894$ preparations suffice for this protocol. Phase synthesis, frequency selection and repeated preparation of the same route are implementation requirements.

<a id="mirror-arc-six-segment-swap-pair-clock"></a>

**How can an observer measure the dot products in the [mixed-axis experiment](#mirror-arc-six-segment-hopf-gram-mixtures) without an external orientation reference?** `MODEL / ARGUED` Suppose the source can prepare two qubits from one random unit axis $u$, in a product state conditional on $u$. Send the two copies along the same candidate route to ticks $i,j$, obtaining Bloch vectors $a=R_i u$ and $b=R_j u$, and bring them together for a swap measurement. Let $F$ exchange the qubits and put $\rho_a=(I+a\cdot\sigma)/2$. The identity $\operatorname{tr}(F(\rho_a\otimes\rho_b))=\operatorname{tr}(\rho_a\rho_b)=(1+a\cdot b)/2$ determines the probability of an antisymmetric outcome. Averaging over preparations gives

$$
p_{ij}=\Pr(F=-1)=\frac{1-G_{ij}}4,\qquad G_{ij}=\mathbb E[(R_i u)\cdot(R_j u)].
$$

The swap commutes with a common rotation of both copies, so the reading tolerates an unknown shared laboratory orientation. Sharing the axis between copies is a preparation requirement. Drawing their axes independently with mean zero gives the joint average state $I/2\otimes I/2$, yielding $p_{ij}=1/4$ at every pair of times for either turn count. [Ekert et al., swap measurements and two-state overlap](https://arxiv.org/abs/quant-ph/0203016)

`MODEL / ARGUED` Measure all fifteen pairs from ticks $0,\ldots,5$. For each pair perform $n$ independent two-copy trials, drawing the shared axis afresh from a fixed distribution for the route. From the antisymmetric frequency $\widehat p_{ij}$ form $\widehat G_{ij}=1-4\widehat p_{ij}$. Hoeffding's inequality and a union bound give

$$
\Pr\!\left(\max_{i<j}|\widehat G_{ij}-G_{ij}|\ge\varepsilon\right)\le30\exp(-n\varepsilon^2/8).
$$

At $\varepsilon=0.0413$ and $n=37552$ the bound is below $0.01$. This accuracy is inside the preceding sufficient six-tick RMS radius of $0.04135885$. With the boundary class known, decoding to the nearest candidate model in RMS distance succeeds with probability above $99\%$ on either route. The sufficient budget totals $563280$ two-copy trials under the stated assumptions on the shared latent axis, sampling and ideal operations.

<a id="mirror-arc-eight-pulse-landau-detuned-quadrature"></a>

**Where does the six-bit signal go when the prime reference has a log-frequency offset of order inverse height?** `MODEL / ARGUED` In the [six-bit loop-count port](#mirror-arc-eight-pulse-landau-register-bank), put $x_k=5(2/3)^k$. Give every reference at height $Y$ a common additive log-frequency shift $c/Y$, with $c$ fixed. Form the complex kernel over positive zeros

$$
J_{Y,c}(k)=-\frac1Y\sum_{0<\gamma\le Y}
 e^{i\gamma(\log x_k+c/Y)}.
$$

Its real part is the cosine channel. The imaginary part requires a signed sine reading referenced to positive ordinates, obtainable by rotating the port phase by a quarter turn with the appropriate sign convention. Equal-weight summation of the complex amplitudes at both positive and negative ordinates cancels this sine channel.

Write $L=\log5/(2\pi\sqrt5)$. By [classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the complex fixed-base Landau formula, the undetuned negative cumulative sum $A_k(t)=-\sum_{0<\gamma\le t}e^{i\gamma\log x_k}$ satisfies $A_k(t)=L\mathbf1_{\{k=0\}}t+o(t)$. Bases below one are handled by reciprocation and conjugation. Partial summation in $\int_0^Y e^{ict/Y}\,dA_k(t)$ and division by $Y$ give

$$
\lim_{Y\to\infty} J_{Y,c}(k)
=L\mathbf1_{\{k=0\}}\int_0^1e^{icu}\,du
=L\mathbf1_{\{k=0\}}\frac{e^{ic}-1}{ic},
$$

using the continuous value at $c=0$. At $c=\pi$, the leading real part vanishes and the imaginary part at resonance is $2L/\pi$. At $c=2\pi$, both leading components vanish. Here $c$ is fixed and the instrumental log-frequency offset varies with the zero-table height. [Gonek, Landau's formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` At the first hundred thousand tabulated positive ordinates, use $128$-bit ball arithmetic with radius $3\cdot10^{-9}$ on every input and the final row's interval for $Y$. Recompute the $127$ complex kernels and their six signed combinations at $c=\pi$. Among the $384$ real reports oriented by the expected bit sign, $220$ are positive and $164$ negative. The imaginary channel gives $384$ positive oriented reports, all in $(0.04509,0.11815)$. The quarter-turn phase adjustment thus recovers all six bits at this height with the specified calibration. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-six-segment-minimum-gram-ticks"></a>

**How many times must an observer choose in advance to distinguish the routes in every ambiguous boundary class?** `CERT / NUM` In the [mixed-axis Gram experiment](#mirror-arc-six-segment-hopf-gram-mixtures), choose times from ticks $0,\ldots,6$ before sampling. Measure each pairwise dot product within a preparation and report its exact population mean. The decoder knows the boundary class, and each candidate route may fit a separate positive semidefinite, trace-one axis matrix. Across all $152$ classes with both a one-turn and a two-turn route, a universal schedule needs at least five ticks, and five suffice.

Each of the $\binom{7}{4}=35$ four-tick schedules has a counterexample. Stack the independent entries $(U_{11},U_{22},U_{33},U_{12},U_{13},U_{23})$ and those of $V$ in the same order into $x$. Reduce the six equal-dot-product equations and two trace constraints to an independent rational system $Hx=b$. A rational starting point $z$ gives a candidate

$$
x=z+H^{\mathsf T}(HH^{\mathsf T})^{-1}(b-Hz).
$$

Starting both blocks at $I/3$ and scanning the route pairs yields witnesses for $31$ schedules. The remaining four are covered by also trying three pairs of directions $((-1,3,-2),(3,2,3))$, $((-2,-3,-2),(0,-1,2))$, and $((1,1,1),(-1,-2,-2))$, converting each direction $v$ to $vv^{\mathsf T}/(v^{\mathsf T}v)$. For each schedule, substitution verifies the original equations, and all seven nonempty principal minors of each three-dimensional matrix are nonnegative. Every smaller predetermined schedule extends to a four-tick schedule and inherits a collision by deleting measurements.

Of the $21$ five-tick schedules, $13$ distinguish all the ambiguous classes, including the earliest five consecutive ticks. The successful schedules are $01234,01235,01246,01345,01346,02345,02356,02456,12345,12346,12356,13456,23456$, with one digit per tick. For each schedule and candidate pair the ten dot-product equations and two trace constraints have a unique rational solution, with a negative principal minor on at least one side. Each of the other eight schedules admits a physically realizable axis mixture on each candidate with the same report. The minimum applies to one predetermined schedule and to mean dot products. Choosing ticks from the boundary class or retaining preparation-level data changes the observation problem.

<a id="mirror-arc-six-segment-hidden-axis-sharing"></a>

**If the source sometimes loses the shared axis between copies, can the observations reveal how often it does so?** `MODEL / ARGUED` Restrict to the $152$ boundary classes with one one-turn route and one two-turn route. The decoder receives the boundary class and identifies one of its two candidates. In the [two-copy experiment](#mirror-arc-six-segment-swap-pair-clock), suppose a single unknown $0\le\eta\le1$ applies to every tick pair. With probability $\eta$ the copies share an axis of second moment $U$. Otherwise their axes are independent and individually centered. The mean dot products then depend on $W=\eta U$, with $\operatorname{tr}W=\eta$. The measured quantity is a two-body correlation. Both marginals may remain maximally mixed throughout.

`CERT / NUM` Choose any six of the seven ticks. Write the fifteen normalized off-diagonal Gram readings for route $a$ as $D_a w$, with $w$ the six independent entries of $W$. For every schedule and every common-boundary candidate pair $(a,b)$, multiply $[D_a,-D_b]$ by $1296$ and row-reduce over the rationals. All $7\times152$ matrices have column rank twelve. The two linear report spaces consequently intersect only at the origin. For $\eta>0$ the exact report identifies the route and determines its unique $W$, whose trace recovers the shared-axis probability. At $\eta=0$ all routes give the zero report.

Within each such known class, for the first six ticks the noise tolerance can be bounded as the signal weakens. First impose $\operatorname{tr}W=1$ on the true route and relax positivity, allowing the competing route an arbitrary symmetric matrix. Eliminating one diagonal entry gives the fifteen-dimensional report difference $d+Lx$ with eleven free coordinates in $x$. Take the norm of the residual from projecting $d$ onto the columns of $L$ and divide it by $2\sqrt{15}$. Across all $304$ ordered candidate pairs the minimum lies in $(0.02340571,0.02340572)$. Since the competing subspace is closed under scaling, a closed RMS error radius below $0.02340571\,\eta$ suffices for nearest-subspace decoding at true shared-axis probability $\eta$. The decoder itself can run without knowing $\eta$. A uniform positive absolute noise tolerance requires a positive lower bound on $\eta$.
