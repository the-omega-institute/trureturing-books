# Separation Loss with Fixed Shutters

Use the [shared-axis comparison of octant routes](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance). The direct route goes from $e_1$ to $e_3$ and the bent route passes through $e_2$. Let $\Delta(t)$ be the direct position minus the bent position at the same fraction of each journey. On the first half, $u=\tan(\pi t/4)$ gives $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$. For the second half, interchange the first and last coordinates at the reflected time. The worst shared-axis separation is $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$, which lies in $[0.11858258,0.11858260]$. [Whole-trajectory certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**Three fixed shutters lose part of the separation.** In the shared-axis model, write $\Gamma(S)$ for the same minimax separation with times restricted to a fixed set $S$. Within the symmetric schedules $\{t,1/2,1-t\}$, the best separation lies in $[0.11367010,0.11367020]$. The upper bound follows by inverting the shutter matrix on the cube vertex with opposite outer readings and a positive middle reading. In the half-angle parameter $u$, clearing the denominators and removing the common endpoint factors gives a polynomial comparison over $\mathbb Q(\sqrt2)$. Bernstein subdivision bounds it throughout the interval. At $u=169271987133/10^{12}$, checking all vertex classes gives the lower bound.

For any three fixed times, $\Gamma(S)<0.118459$. On the grid $j/500$, round each component of $\Delta$ to denominator $20000$. An exact integer cube-vertex comparison for all $20{,}833{,}250$ distinct grid triples bounds the separation of the rounded rows by $0.1137$. Repeated times and singular rounded triples give zero separation on the rounded grid. The $3\pi/2$ Lipschitz bound for $\Delta$ and the certified coordinate error show that snapping and rounding together perturb $\Gamma(S)$ by at most $3\pi/2000+\sqrt3(1/40000+10^{-16})$. Thus even the best fixed triple has a strictly smaller sharp error radius than the whole trajectory. [Symmetric and arbitrary triple certificates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**Every finite fixed schedule has a strict loss.** At a whole-trajectory minimizing axis, at most two shutter times attain $\Gamma$. The finite polar certificate confines every such axis to four small boxes related by sign and reflection. On one representative box the quartic derivative numerator has one root per half, and the midpoint has smaller absolute discrepancy. For a finite schedule that contains active times, sign their rows so that $n\cdot\Delta(t)$ becomes $\Gamma$. There is a unit direction in the two-dimensional tangent plane with nonpositive dot product against the at most two signed rows. Rotating $n$ slightly in this direction reduces those readings strictly, while continuity keeps the other finitely many readings below $\Gamma$. Hence $\Gamma(S)<\Gamma$ for every finite $S$. The optimum for any fixed number of shutters also has a strict gap, since the design space is compact. [Rational certificate and tangent-plane argument](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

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

<a id="mirror-arc-klein-heat-loop-orientation-window"></a>

**Can an observer on the Klein stripes distinguish one reversal from two on paths conditioned to close at a prescribed time?** `MODEL` Take the flat quotient used for the periodic stripe experiment with reflected tiles in §30.9. Its generators $g(x,y)=(x+L,-y)$ and $h(x,y)=(x,y+H)$, with $L,H>0$, satisfy the Klein relation $ghg^{-1}=h^{-1}$ of §30.8. Start a diffusion of generator $\Delta$ at $(0,y)$ on the quotient, condition it to return there at time $t>0$, and parallel transport an oriented orthonormal frame. Its plane lift ends at $(mL,(-1)^m y+nH)$, and the returned orientation is $(-1)^m$. This uses the flat stripe matching rule. [Periods, seams and spinor readings](#mirror-arc-klein-spin-periodic-unfolding-control)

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

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**If two octant azimuth windows open successively on one path, is the second cut equivalent to an independent draw?** `MODEL` Start the [antipodal heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) at the north pole and end it at the south pole. Give it total diffusion time $T$ and generator $\Delta$. Observe at fixed times $\lambda T,\mu T$ with $0<\lambda<\mu<1$. Write the respective north-referenced coordinates as $(\theta_1,\phi_1),(\theta_2,\phi_2)$. Use the meridian planes $x=0$ and $y=0$, accepting $x,y>0$ and allowing either sign of $z$. This selects a common azimuth sector of width $\pi/2$. [The three cutting planes of §30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46) By the heat semigroup the joint area density of the observation points is proportional to the product of three leg kernels. Polar rotations make $\phi_1$ exactly uniform and independent of both colatitudes and the relative azimuth $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$.

`ARGUED` Set $a=\pi\lambda,\ b=\pi\mu$. As $T\downarrow0$, the two observations concentrate on a single constant-speed meridian, near colatitudes $a,b$. More precisely, divide each of $\theta_1-a,\theta_2-b,\Delta\phi$ by $\sqrt T$. The limit is centered Gaussian. The first two readings have covariance $2(\min(u,v)-uv)$ at $u,v\in\{\lambda,\mu\}$. The third is independent of them and has variance

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

To check the constant, the middle distance $r$ satisfies $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$. The quadratic coefficient of the relative angle in $r^2$ is therefore $(b-a)\sin a\sin b/\sin(b-a)$. Multiply by the middle heat exponent coefficient $1/[4T(\mu-\lambda)]$ to recover the stated variance. With colatitude deviations $\sqrt T\,x,\sqrt T\,y$ the three legs give the radial quadratic term $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$, yielding the covariance above. All three minimizing subarcs lie off their respective cut loci. The heat prefactors are smooth in a tube about the minimizing family, and a closed set away from it has a positive energy gap. These expansions therefore determine the normalized limit.

For $\lambda=1/3,\ \mu=2/3$, the scaled relative azimuth has limiting variance $4/(\pi\sqrt3)$. If both windows accept the same quarter sector, the probability of passing both tends to $1/4$. Sampling each observation on a separately prepared independent bridge gives the product $1/16$ at every $T>0$. This protocol measures the memory of path direction retained across two cuts.

<a id="mirror-arc-heat-bridge-hopf-random-variance"></a>

**Once the equatorial midpoint is fixed, can one variance describe the phase noise on both legs?** `ARGUED` For the [equatorial reading](#mirror-arc-heat-bridge-hopf-equator-charge), view each leg from its own pole by reversing the second leg. Let $r_1(s),r_2(s)$ be the independent colatitude paths for $0\le s\le t$. Put

$$
Q=\frac14\sum_{j=1}^2\int_0^t\tan^2(r_j(s)/2)\,ds .
$$

Each leg ends at the prescribed equatorial point and almost surely avoids the antipode of its starting pole. Continuity then gives finite $Q$ on that path. Radial Feynman–Kac gives $F_m=\mathbb E e^{-m^2Q}$ for all integral harmonics. With $Z$ standard normal and independent of $Q$, the circle variables $\exp(i\sqrt{2Q}\,Z)$ and the meridian-relative phase $D$ have the same Fourier coefficients at every integer and therefore the same law.

At positive time the bridge gives positive probability to tubes about the constant-speed meridian and to tubes about paths spending part of the time at a larger colatitude. The two tubes can be kept away from the opposite pole and chosen to give disjoint ranges of $Q$. Thus $e^{-Q}$ is nonconstant. Strict Jensen applied to its fourth power gives $F_1^4<F_2<F_1$. At $t=1/16$, for example, $F_2-F_1^4\approx0.00001239539$. A wrapped Gaussian of fixed variance would give $F_2=F_1^4$, so two harmonics can detect this variation along the paths.

As $t\downarrow0$, the endpoints of each leg lie off one another's cut locus. After rescaling $u=s/t$, each bridge concentrates on its unique constant-speed minimizing arc, giving $r_j(tu)=\pi u/2+o_{\mathbb P}(1)$ uniformly in $u\in[0,1]$. It follows that $2Q/t$ converges in probability to $\int_0^1\tan^2(\pi u/4)\,du=4/\pi-1$. Using the circle law above, the principal argument of $D$ divided by $\sqrt t$ converges in distribution to a centered normal of variance $4/\pi-1$. This scaling quantifies transport-phase precision at identical endpoints, duration and observation slice. [Concentration of conditioned diffusions away from the cut locus](https://arxiv.org/abs/1505.03464)

## Geometric prerequisites

<a id="mirror-arc-heat-bridge-hopf-window-moments"></a>

**Which part of a spinor phase survives a window on a pole-to-pole journey?** `MODEL` Equip the [spherical heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) with the Hopf geometry of §38.18. For a unit spinor $(z_1,z_2)\in S^3$ use sphere coordinates $x+iy=2\bar z_1z_2$ and $z=|z_1|^2-|z_2|^2$. Start with $(1,0)$ over the north pole and take $(0,1)$ as the reference over the south pole. Lift the whole path horizontally for the standard connection $\operatorname{Im}(\bar z_1\,dz_1+\bar z_2\,dz_2)=0$, using Stratonovich differentials along the diffusion. Write the terminal spinor as $(0,U)$ with $|U|=1$. Let $\theta,\phi$ be the colatitude and azimuth at the midpoint. At positive time the midpoint hits a pole with probability zero. [Horizontal lifts of Brownian motion and Hopf fibrations](https://arxiv.org/abs/1602.06470)

`ARGUED` The spinor map $(z_1,z_2)\mapsto(z_1,e^{i\alpha}z_2)$ lifts a rotation about the polar axis by $\alpha$. It fixes the starting spinor, preserves the connection and the bridge law, and sends $(\phi,U)$ to $(\phi+\alpha,e^{i\alpha}U)$. Thus $U$ is uniform on the unit circle. Set $D=Ue^{-i\phi}$. The pair $(D,\theta)$ is invariant. Averaging over polar rotations shows that $\phi$ is independent of $(D,\theta)$. For a colatitude window $B$, an azimuth window $W$ and any integer $m$ this gives

$$
\mathbb E[U^m{\bf1}_{\theta\in B}{\bf1}_{\phi\in W}]
=\mathbb E[D^m{\bf1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
$$

A full azimuth window removes every nonzero harmonic from the mean. With positive acceptance probability the first moment conditioned on $B$ and a half-circle centered at zero is $(2/\pi)\mathbb E[D\mid\theta\in B]$. A window invariant under quarter turns retains only harmonics divisible by four. A smooth meridian provides a calibration. Its horizontal lift is $(\cos(s/2),e^{i\phi}\sin(s/2))$, where $s$ is arclength from the north pole. Splitting this meridian at the equator gives the same $D=1$. On a random bridge the factor $\mathbb E[D^m\mid\theta\in B]$ still depends on transport along both legs. This geometrical window factor can be reproduced within the model. A physical phase readout also requires a reference.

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

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**Which value enters the middle elementary symmetric sum?** `MODEL` For $2d$ inputs, sum the products of the reported values over subsets of exactly $d$ indices. At $d=1$ these products are the two individual readings.

At each selected index $j$, the observer reads $u_j$ and supplies $1+4u_j$ to the product. Over the integers, inputs $0$ and $1$ give $1$ and $5$, respectively. If the observer instead reports zero on every input, take $d=1$. The two singleton subsets then contribute $0+0=0$. This example shows how the middle coefficient depends on the node readout. [Lean registration of the observer readout](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)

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

`ARGUED` The right-angle sector $w=\pi/2$ has a positive multiplier when $4\nmid m$, a zero multiplier at nonzero multiples of four and a constant-mode multiplier of $1/16$. Two probability laws give identical scans exactly when their difference has zero Fourier coefficients at all $4\nmid m$. Their difference has zero total mass. By Fourier uniqueness the stated condition is equivalent to invariance of this signed measure under a quarter turn. The relative-angle densities $(1\pm\cos 4v)/(2\pi)$ therefore yield identical scan curves. Now choose polar axis $+k$ and equatorial boundary ray $i$. Conjugation by the [norm-five prime rotor](#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ gives $qiq^{-1}=(-3i+4j)/5$. The counterclockwise width between these rays $w\in(0,\pi)$ has $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$. If $u$ were a root of unity, the rational number $u+\bar u=-6/5$ would be an algebraic integer, contrary to its nonintegrality. Thus every nonzero frequency has strictly positive window coefficient. The full scan recovers every Fourier coefficient of the relative-angle law and thereby uniquely determines that probability measure. In the example the two acceptance probabilities at $\alpha=0$ differ by $72/(625\pi^2)$, since $|1-u^4|^2=2304/625$.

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

## Geometric prerequisites

<a id="mirror-arc-prime-orbit-origin-residue"></a>

**When every starting axis can approach the same observation direction, does an exact endpoint retain its starting label?** `MODEL` In the [denominator descent graph](#mirror-arc-prime-gate-exact-denominator-depth), choose a signed starting axis, say $+e_1$. Read the full rational spatial coordinates and use only the six norm-five rotations after initialization. Changing the axis starts a new preparation with its own recorded choice.

`ARGUED` All six rotation matrices are the identity modulo four over $\mathbb Z[1/5]$, since $5\equiv-3\equiv1,\ 4\equiv0\pmod4$. Every reachable site therefore agrees modulo four with its signed starting axis. Conversely, descend from any unit site of five-power denominator until reaching denominator one. Its initial residue class uniquely identifies the signed root. This splits the rational sites into six disjoint orbits, each dense in the real sphere. The rotation angle $\theta$ satisfies $2\cos\theta=-6/5$, so $e^{i\theta}$ cannot be a root of unity. Integral powers of the rotation about one axis are dense in its circle of rotations. Two such circles about perpendicular axes generate every rotation by Euler angles. Every spherical observation window with nonempty interior can thus receive preparations from all six roots, while the exact rational coordinates recover the root.

The finite-depth approach can pause. Starting at $+e_1$ and aiming at the orthogonal pole $e_2$, write any site reached in at most $d$ steps as $n=(A,B,C)/5^d$. Then $B\equiv0\bmod4$ and $\|n-e_2\|^2=2(5^d-B)/5^d$. At depth one, $(-3,4,0)/5$ attains the bound $B=5^d-1$. At depth two, $(-7,24,0)/25$ also attains it. At depth three, $B=124$ would require $A^2+C^2=125^2-124^2=249=3\cdot83$. A sum of two squares divisible by three has both entries divisible by three, yet nine does not divide $249$. The next candidate is at most $120$, attained by the previous two-step site. The nearest chord distance is still $\sqrt{2/25}$. At depth four take $(-15,624,32)/625$. Here $15^2+32^2=1249=625^2-624^2$ and the residue is $(1,0,0)$ modulo four, so descent certifies reachability from $+e_1$. The nearest chord distance falls to $\sqrt{2/625}$. The same orthogonal poles thus allow a finite-depth test alongside the density statement.

<a id="mirror-arc-prime-gate-exact-denominator-depth"></a>

**Given the receiving clock's rational direction, can one read off a shortest prime-rotor route from the six native axes?** `MODEL` Use the six norm-five rotations of the [two-gate sampling experiment](#mirror-arc-two-prime-gate-lapse-tomography) and permit native gates to choose any signed axis as the starting point for free. Native frame changes can be moved to the ends of the prime word by relabeling the axial gates. Fix the external frame and record the successive spatial rotations.

`ARGUED` The exactly reachable rational unit directions are those whose least common denominator is a power of five. If the denominator is $5^d$, the minimum number of prime gates is $d$. Every step has matrix denominator five, giving the lower bound. To construct a shortest route write $n=(A,B,C)/5^d$ with $d>0$ and at least one numerator prime to five. The squares modulo five are $0,1,4$ and their sum here is $5^{2d}$, so exactly one coordinate is divisible by five. Cycle the coordinates so that this is $A$. Then $B,C$ are units modulo $25$ and $B^2+C^2=0\bmod25$. Consequently $C/B$ is $7$ or $-7\bmod25$: the product $(v-7)(v+7)$ is divisible by $25$ and the two factors cannot both be divisible by five.

A first-axis turn gives numerators $(5A,-3B\mp4C,\pm4B-3C)$ over $5^{d+1}$. If $C/B=7\bmod25$, choose $(-3B+4C,-4B-3C)$, both divisible by $25$. The opposite root selects the opposite gate. Cancelling $25$ leaves denominator at most $5^{d-1}$, and reversing a single step shows the denominator is exactly $5^{d-1}$. The other gate about this axis leaves a transverse entry nonzero modulo five. A gate about either remaining axis mixes a multiple of five with a unit and again leaves a nonzero entry modulo five. These five choices all raise the denominator to $5^{d+1}$, giving a unique descending gate. Repeat to denominator one, then reverse and invert the recorded gates to obtain the route.

Of the six gates at each signed axis, two fix the site and four give different first-layer sites. Each deeper site has one descending and five ascending edges. If two ascending steps arrive at the same site, its unique descending gate identifies both the gate and the parent. Hence exactly $24\cdot5^{d-1}$ sites have minimum depth $d\ge1$, and $6\cdot5^d$ sites are reachable in at most $d$ steps. Uniqueness refers to the prime-rotation path in the fixed frame. Free native gates and multiple addresses implementing a rotation can still give different control records.

<a id="mirror-arc-two-prime-gate-lapse-tomography"></a>

**For a general polynomial clock field on the sphere, which degrees can the [two-prime-gate pulse test](#mirror-arc-hexagram-prime-lapse-calibration) recover?** `MODEL` Fix the transmitting clock at $e_1$ and use $V(e_1)$ as the unit, recording the positive period ratio $V(x)/V(e_1)$ at each site. Native gates are free and up to two norm-five rotors are available. Native conjugations permute the same six prime rotors, so moving native factors past the prime gates reduces the search to repeated axial turns from six signed axes. The numbers of reachable sites at depths zero, one and two are $6,30,150$. The complete two-step list consists of all signed permutations of the following triples, each divided by $25$:

$$
(25,0,0),\ (15,20,0),\ (7,24,0),\ (12,15,16),\ (9,12,20).
$$

For example, apply the first-axis turns $(y,z)\mapsto((-3y\mp4z)/5,(\pm4y-3z)/5)$ and their coordinate cycles successively to the six starting sites. The list includes shorter preparations.

`ARGUED` The highest total spherical polynomial degrees recovered uniquely at depths zero, one and two are **one, two and eight**, respectively. The differences at opposite axes recover linear terms at depth zero, while $xy$ vanishes on the axes. At depth one, sign changes within each coordinate plane isolate the mixed quadratic terms. The axes determine the combination of the pure squares and the constant on the sphere. The cubic $xyz$ still vanishes everywhere in the one-step list.

For two gates split the polynomial by parity in each coordinate. A component odd in $k$ coordinates is their product times a polynomial in $X=x^2,Y=y^2$ of degree at most $\lfloor(d-k)/2\rfloor$, since $z^2=1-X-Y$. All signs are sampled and the components can be recovered separately. For an integer rank certificate take the distinct nonnegative permutations of the five integer triples, sort lexicographically and keep rows with their first $k$ coordinates nonzero. Use columns $X^iY^{s-i}$ ordered by increasing $s$, then by increasing $i$. Evaluating on squared integer coordinates merely scales the columns. Working modulo the prime $65537$, scan the rows in order and retain a row whenever the rank increases. At $d=8$ the results are as follows, with coordinate permutations covering all parity types of each size.

| $k$ | Columns | Selected determinant modulo $65537$ |
| ---: | ---: | ---: |
| 0 | 15 | 28400 |
| 1 | 10 | 40747 |
| 2 | 10 | 51354 |
| 3 | 6 | 57365 |

At $d=9$ the entries for $k=0,2$ are unchanged. For $k=1$ the 15-column minor is $7240$. For the ten columns at $k=3$, retain the rank-increasing rows as above and drop column 8 in zero-based numbering. The order-nine minor is $14782$. Exactly one spherical polynomial direction is invisible. Put $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$. The null direction is spanned by

$$
xyz\,(9974016-56250000p+244140625q).
$$

The prefactor vanishes on the three coordinate-plane types. Substituting either remaining type makes the bracket vanish. This function is nonzero at generic points of the sphere, so the minors give the exact degree-nine nullity. Adding a sufficiently small nonzero multiple to a constant positive clock keeps every one of the 150 period ratios equal to one.

<a id="mirror-arc-hexagram-prime-lapse-calibration"></a>

**If all stationary clocks reached by the 64 hexagram gates of §38.18 run at the same rate, which spatial variation can the experiment miss?** `MODEL` In the [spacetime with conformal clock freedom](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-light-conformal-clock-rates), take

$$
V(n)=1+\eta n_1n_2n_3,\qquad |\eta|\le1 .
$$

The bound $|n_1n_2n_3|\le1/(3\sqrt3)$ gives a positive rate. Starting from the signed rotor $q=1$, apply hexagram gates $q\mapsto lq\bar r$ and use $H(q)=qi\bar q/\|q\|^2$ as the position of the receiving clock. Two successive pulses along the same route give the received-to-emitted proper-period ratio $V(H(q))/V(e_1)$. [The six signed axes reachable by native gates](#mirror-pole-marking-hexagram-hours)

`ARGUED` Any number of hexagram gates produces a Hurwitz unit. Their conjugation actions are generated by cycling the coordinates and flipping an even number of signs. Starting at the identity therefore selects only the six signed coordinate axes, each with period ratio one. The lapse $V$ itself is invariant under the full tetrahedral rotation group. Every invariant spherical polynomial of degree at most two is constant. The even sign flips eliminate the linear and mixed quadratic terms, and cycling gives all three squares the same coefficient. Their sum is one on the sphere. Thus degree three is minimal for a hidden variation with this symmetry.

Now also allow left multiplication by the six [norm-five prime rotors of §30.6](#mirror-arc-prime-throat-signed-octant-word), namely $1\pm2i,1\pm2j,1\pm2k$. Inserting arbitrarily many free native gates on either side of a single prime rotor $p$ gives an endpoint $h_1 p h_2$ for Hurwitz units $h_1,h_2$. Conjugation by $h_2$ first sends $i$ to a signed axis. The rotor $p$ turns it about a coordinate axis, leaving at least one component zero, a property preserved by $h_1$. These clocks still give ratio one.

Two prime rotors suffice. Left multiplication first by $1+2k$ and then by $1+2i$ gives $q=1+2i-4j+2k$, with Hopf position $(-15,-12,16)/25$. There the pulse-period ratio relative to $e_1$ is $1+(2880/15625)\eta$. For $\eta\ne0$ this detects the hidden variation, and the one-gate bound makes the two-gate word shortest. The gate count measures the cost of selecting the receiver site. Pulse timing begins after preparation.

<a id="mirror-pole-marking-hexagram-hours"></a>

**When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?** `MODEL` Set $w=i,\ q_0=1$. At each step independently draw left and right trigrams $l,r$ uniformly from $\{(1\pm i\pm j\pm k)/2\}$. Update $q\mapsto l q r^{-1}$ and use $n=q i q^{-1}$ as the signed marking axis. The decoder retains the axis label and learns $h=h_jj+h_kk$ after marking. [Bilateral gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Of the 64 first-step choices, 16 give each of $+i,-i$ and eight give each of $+j,-j,+k,-k$. On unoriented coordinate lines every trigram shifts cyclically by one, with four choices for each direction. The difference of left and right exponents has expectation $1/4$ under either nontrivial character of the cyclic group of order three. After $m$ independent updates the line probabilities are $P_i=(1+2\cdot4^{-m})/3$ and $P_j=P_k=(1-4^{-m})/3$. For $m\ge1$ both signs on each line are equiprobable. Within either cyclic class the four rotations cover all four orientation-preserving diagonal sign changes, and multiplication by independent rotations preserves uniformity within the resulting class.

Put $A=1-\cos\alpha,\ B=\sin\alpha$. The [marker with logged axes](#mirror-pole-marker-random-axis-disclosure) gives trace distance $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$ at fixed $h$. The worst azimuth makes the sum of absolute components one. An extra step improves worst-case distance for $B>2A$ and lowers it for $B<2A$. At $\tan(\alpha/2)=1/2$ the pair $(\cos\alpha,\sin\alpha)$ equals $(3/5,4/5)$, and every step count has worst-case distance $\sqrt{1-\kappa^2}/5$. If the signed axis labels are discarded with the apparatus's original positive and negative marker labels left in place, sign symmetry gives identical memory mixtures on both routes for every $m\ge1$.

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**When a [midpoint analyzer axis](#mirror-pole-midpoint-detector-axis-knowledge) can be randomized and logged, when should it lie in the transverse plane?** `MODEL` Fix the unknown route direction $h$ first. Independently draw an axis $n$ and retain its label. After marking, disclose $h$ to the decoder for equal-prior discrimination of the direct and broken routes. Write $A=1-\cos\alpha$ and $B=\sin\alpha$. For a given $h$, marker trace distance with the axis log available is $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$.

`ARGUED` Randomly rotating the choice of axis about $w$ equalizes performance across $h$ at the original strategy's azimuthal average. It suffices to use a fixed polar angle $\delta\in[0,\pi/2]$ and uniform azimuth, then optimize that angle. Put $a=A\cos\delta,\ b=B\sin\delta$. The quantity to maximize is the uniform azimuthal mean of $|a+b\cos\phi|$. For $a\ge b$ it equals $a$. For $0\le t=a/b\le1$ the integral gives
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
The derivative has the sign of $A^2\arcsin t-B^2t\sqrt{1-t^2}$. With $x=\arcsin t$, the ratio $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ decreases strictly, so any interior critical point is a minimum. Comparing the longitudinal and transverse endpoints gives optimal worst-case trace distance $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$. The crossover is $\tan(\alpha/2)=2/\pi$. Small detours favor uniform transverse axes.

If the decoder never receives $h$, a uniform direction prior bounds worst-case discrimination from above. The transverse component averages to zero. Every logged axis law then yields trace distance at most $\sqrt{1-\kappa^2}\,A/2$, attained for every $h$ by $n=w$. The disclosure time of the path label determines whether axis randomization improves the result.

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**Can changing the direction of the memory measurement reveal more route information at the same [terminal fringe visibility](#mirror-pole-midpoint-whichway-visibility)?** `MODEL` Prepare a pure spin along $w$. At the midpoint the direct and broken Bloch vectors are $w$ and $v=\cos\alpha\,w-\sin\alpha\,h$. Record the two spin eigenstates along a unit axis $n$ in two marker states with fixed overlap $\kappa\in[0,1)$. The reduced marker mixtures differ only in their weights, so their trace distance is
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` If $h$ is calibrated, choose $n$ parallel to $w-v$ to attain the maximum $\sin(\alpha/2)\sqrt{1-\kappa^2}$. If one deterministic axis must be chosen before $h$ is known, write $n_\parallel=n\cdot w$ and $n_\perp=n-n_\parallel w$. Over the transverse circle the minimum of $|n\cdot(w-v)|$ is $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$. Only $n=\pm w$ maximizes the worst-case distance, at $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$.

In the same experiment at a given $h$, both specified axes lie in the plane $(w,h)$. Write the marker as a sum-record component multiplying $I$ and a difference-record component multiplying the Pauli operator $\sigma_n$. The two record components are orthogonal because $\kappa$ is real. The branch overlap is $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$. The axis and its inverse-rotated image differ by $\alpha$, and their cross product is perpendicular to the initial Bloch vector $w$. The two axis choices therefore give the same terminal fringe while leaving different amounts of route information in the marker. For example, with $\cos\alpha=3/5$, $\sin\alpha=4/5$ and $\kappa=3/5$, the calibrated-direction and fixed longitudinal markers give distances $4/(5\sqrt5)$ and $4/25$, respectively, at the same visibility $23/25$.

<a id="mirror-pole-midpoint-whichway-visibility"></a>

**If an observer marks the spin at the [shared equatorial clock event](#mirror-poles-equal-clock-midpoint-transport) and both arms continue coherently to the antipode, what appears at the terminal port?** `MODEL` Calibrate the midpoint frame against the direct route. The direct and broken midpoint spin transports are $I,R$, with relative rotation $-\alpha$ in the Bloch plane $(w,h)$. The two routes originally have equal signed total transport. Prepare a pure spin along $w$ and apply the same marker to both arms at the midpoint, with $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$. The normalized records have calibrated real overlap $\kappa\in[0,1]$. Balance the path weights, compensate other phases and align the final modes.

`ARGUED` After undoing the common total transport, the two joint states are obtained by applying $M$ and $(R^\dagger\otimes I)MR$ to $|+w\rangle$. Write $p=(1-\cos\alpha)/2$. The direct arm leaves record $m_+$. The reduced broken-arm marker is a mixture of $m_+,m_-$ with weights $1-p,p$. Their marker-only trace distance is $D_{\rm mem}=p\sqrt{1-\kappa^2}$. The joint branch overlap is $V=1-p(1-\kappa)$: on projecting onto the original spin and $m_+$, the two broken-arm projections contribute $1-p$ and $p\kappa$. The calibrated dark-port probability is $P_{\rm dark}=(1-V)/2$, giving
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
At $\alpha=\pi/4$ with orthogonal records, $P_{\rm dark}=(1-1/\sqrt2)/4$. Marking the spin changes the terminal reading even though the clock times and the unmarked terminal transports were separately matched.

<a id="mirror-poles-equal-clock-midpoint-transport"></a>

**If two paths leave the same pole, meet at the equator and meet again at the antipode with equal proper-time phases at both events, what can still be measured in transit?** `MODEL` In the ultrastatic time product with the unit $S^3$, take $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$. The broken route $p\to u\to v\to-p$ travels three great-circle quadrants at constant speed $3/5$, making two right-angle joins. The direct route follows the smooth great semicircle through $w$, moving at $4/5$ and waiting $5\pi/8$ at each of the arclengths $\pi/4$ and $3\pi/4$. Light speed is one. Pointers undergo spatial parallel transport with no extra rotation during waits or at corners.

`ARGUED` The central equatorial arc of the broken route has midpoint $w$. Both clocks first reach $w$ at $t=5\pi/4$ with proper time $\pi$. The broken clock runs at $4/5$, while the direct clock accumulates $3\pi/8+5\pi/8$ on its first half. Both first reach $-p$ at $t=5\pi/2$ with proper time $2\pi$. Any zero clock coupled only to proper time therefore agrees entry by entry at both common events. Every terminal oriented pointer and coherently referenced spin also agrees because $w$ is the [positive bisector](#mirror-antipodes-right-joins-bisector-spin).

At the common equatorial event $w$, however, the two first halves enclose the spherical triangle $p,u,w$. Its angles are $\pi/4,\pi/2,\pi/2$, so parallel transport on the unit sphere differs by $\pi/4$. A pointer in the triangle's tangent plane distinguishes the routes at the exact event where the clocks agree. The second halves cancel this angular difference at the antipode.

<a id="mirror-antipodes-right-joins-bisector-spin"></a>

**Which direct semicircle reproduces the terminal pointer transport for [two orthogonal equatorial joins](#mirror-antipodes-great-arc-right-join-classification)?** `MODEL` On the route $p\to u\to v\to-p$, put $w=(u+v)/\|u+v\|$. In ambient four-dimensional coordinates both endpoint tangent spaces are $p^\perp$. The direct semicircle through $w$ sends $w$ to $-w$ and fixes the tangent vectors perpendicular to it, giving the transport $H_w x=x-2(w\cdot x)w$.

`ARGUED` The broken route sends the initial tangent $u$ first to $-p$, keeps $-p$ fixed on the middle equatorial arc, and finally sends it to $-v$. Put $y=u\cdot v$. The tangent $(v-yu)/\sqrt{1-y^2}$ follows the middle arc to $(yv-u)/\sqrt{1-y^2}$ and stays fixed on the outer legs. A vector normal to $\operatorname{span}(p,u,v)$ also stays parallel throughout. In the common ambient coordinates, each route's transport has determinant $-1$ because the poles have opposite outward normals and intrinsic transport preserves orientation. On $\operatorname{span}(u,v)$ the broken route thus gives the reflection sending $u$ to $-v$, which is precisely $H_w$. The terminal vector frame identifies the direct semicircle up to the two choices $w,-w$.

For a coherent signed spin reference, continuously shrink the middle arc to $v=u$. The broken route then coincides with the direct route through $w=u$. The vector transports agree throughout the deformation, so the relative spin sign stays $+1$. The direct reference through $-w$ gives relative sign $-1$. To check this in the unit-quaternion left translation frame, take $p=1$. Along $\exp(tw)$ the relative tangent rotation about $w$ has angle $-t$. The semicircle's spin factor is $\exp(-\pi w/2)$, whose sign reverses on replacing $w$ by $-w$. For example $u=i$ and $v=(7i+24j)/25$ have rational positive bisector $w=(4i+3j)/5$. These pointer comparisons coexist with a broken path exceeding the direct semicircle in length by the middle equatorial arc.

<a id="mirror-antipodes-great-arc-right-join-classification"></a>

**If the past and future poles are antipodes on $S^3$, how does the choice of admissible arcs affect the [one- versus two-turn comparison](#mirror-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Take poles $p,-p$ and require each leg to be a minor great-circle arc with length strictly between zero and $\pi$. An orthogonal join means perpendicular tangent lines at the joining point. A smooth great semicircle serves separately as a reference route.

`ARGUED` There is no pole-to-pole route $p\to u\to-p$ with one right-angle join. Its two legs lie on the same great circle in the plane spanned by $p,u$, so their tangent lines coincide at $u$. For two right-angle joins write the route as $p\to u\to v\to-p$ and set $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$. At $u$, projecting $p,v$ onto the tangent space and imposing perpendicularity gives $z=xy$. At $v$ the other join gives $x=yz$. The nondegenerate middle leg has $|y|<1$, forcing $x=z=0$. Conversely, any two distinct, nonantipodal waypoints $u,v$ on the equator $p^\perp\cap S^3$ give two right angles. The outer legs both have length $\pi/2$, and the full length is $\pi+\arccos(u\cdot v)$. A pole-to-pole comparison therefore depends on the allowed arcs and on whether an orthogonal operation denotes travelling a quadrant or turning at a join.

<a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a>

**Can one and two right-angle joins on the same compact three-sphere give equal lengths, equal clock readings and identical terminal vector transport?** `MODEL` Use a totally geodesic unit $S^2$ in the unit $S^3$, with colatitude $\chi$ and longitude $\phi$. Allow meridians and latitude-circle arcs, with continuous spatial parallel transport at each join. Take
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
Then $0<c<a<b<\pi$. Both routes start at $(a,0)$ and end at $(b,\theta)$. Route A follows the meridian to $b$, then sweeps $\theta$ along that latitude, making one right-angle join. Route B first travels the other way along the meridian to $c$, sweeps $\theta$ there, then follows a meridian to $b$, making two right-angle joins. Their initial velocity directions distinguish them.

`ARGUED` Route A has length $b-a+(4/5)\theta$ and B has length $a-c+(3/5)\theta+b-c$. Both equal $L=b-c+\pi$. In the ultrastatic product of time with the round spatial sphere, at common speed $3/5$ and light speed one, both clocks arrive at $T=5L/3$ and accumulate proper time $4L/3$. Any identical zero phase coupled only to this proper time also agrees.

Relative to the polar orthonormal frame, a parallel pointer accumulates zero angle on a meridian and $-\cos\chi\,d\phi$ along a latitude. The accumulated difference A minus B is $\theta(\cos c-\cos b)=2\pi$, so the entire terminal vector transport agrees. The unit normal to this $S^2$ inside $S^3$ is parallel along both routes as well. Lifting the transport continuously in a common polar patch gives the relative spin sign $-1$ for the extra full turn. A coherent path reference can measure it. The admissible arcs, common speed, absence of additional pointer rotation at corners and spin readout specify the extent of this observational equivalence.

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**If the same generators are each used once, which observation can reveal their order?** `MODEL` Take the norm-five prime rotor $1+2i$ from the information-generability lab. Here it acts by left multiplication $A(q)=(1+2i)q$ on a quaternion register. The source lab acts on spatial directions by rotor conjugation. Use the signs from three orthogonal cuts to label the spatial octant and also record the four normalized coordinate squares. Choose the output representative with $w>0$ to fix its overall sign. [§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

Use the throat operation $J(q)=\bar q i$, namely $J(w,x,y,z)=(x,w,-z,y)$. Starting at $q=(0,1,1,1)$, integer arithmetic gives
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` Both outputs have squared norm $15$ and all four squared coordinate shares agree at $(1,4,9,1)/15$. Their spatial octants are $(+,-,-)$ and $(-,-,-)$. The squared projection $(w+x)^2/(2\|q\|^2)$ onto the common waist ray $(1,1,0,0)$ gives $3/10$ and $1/30$. Adding this one rational reading reveals an order contrast of $4/15$. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

Append six identical $A$ steps to each instruction sequence. Both now use seven $A$ operations and one $J$. Inverting their known common rotation for calibration recovers the same contrast. This borrows the seven-to-one counts of the first Spectre/Mystic substitution column as a controlled word inventory. The seven outer chairs and central chair of Chair44 specify a spatial assembly. Its legality and the aperiodicity question require the respective tile matching rules. The experiment here measures how much order information survives in counts. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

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
