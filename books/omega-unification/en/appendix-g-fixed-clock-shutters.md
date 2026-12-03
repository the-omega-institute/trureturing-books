# Separation Loss with Fixed Shutters

Use the [shared-axis comparison of octant routes](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance). The direct route goes from $e_1$ to $e_3$ and the bent route passes through $e_2$. Let $\Delta(t)$ be the direct position minus the bent position at the same fraction of each journey. On the first half, $u=\tan(\pi t/4)$ gives $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$. For the second half, interchange the first and last coordinates at the reflected time. The worst shared-axis separation is $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$, which lies in $[0.11858258,0.11858260]$. [Whole-trajectory certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**Three fixed shutters lose part of the separation.** In the shared-axis model, write $\Gamma(S)$ for the same minimax separation with times restricted to a fixed set $S$. Within the symmetric schedules $\{t,1/2,1-t\}$, the best separation lies in $[0.11367010,0.11367020]$. The upper bound follows by inverting the shutter matrix on the cube vertex with opposite outer readings and a positive middle reading. In the half-angle parameter $u$, clearing the denominators and removing the common endpoint factors gives a polynomial comparison over $\mathbb Q(\sqrt2)$. Bernstein subdivision bounds it throughout the interval. At $u=169271987133/10^{12}$, checking all vertex classes gives the lower bound.

For any three fixed times, $\Gamma(S)<0.118459$. On the grid $j/500$, round each component of $\Delta$ to denominator $20000$. An exact integer cube-vertex comparison for all $20{,}833{,}250$ distinct grid triples bounds the separation of the rounded rows by $0.1137$. Repeated times and singular rounded triples give zero separation on the rounded grid. The $3\pi/2$ Lipschitz bound for $\Delta$ and the certified coordinate error show that snapping and rounding together perturb $\Gamma(S)$ by at most $3\pi/2000+\sqrt3(1/40000+10^{-16})$. Thus even the best fixed triple has a strictly smaller sharp error radius than the whole trajectory. [Symmetric and arbitrary triple certificates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**Every finite fixed schedule has a strict loss.** At a whole-trajectory minimizing axis, at most two shutter times attain $\Gamma$. The finite polar certificate confines every such axis to four small boxes related by sign and reflection. On one representative box the quartic derivative numerator has one root per half, and the midpoint has smaller absolute discrepancy. For a finite schedule that contains active times, sign their rows so that $n\cdot\Delta(t)$ becomes $\Gamma$. There is a unit direction in the two-dimensional tangent plane with nonpositive dot product against the at most two signed rows. Rotating $n$ slightly in this direction reduces those readings strictly, while continuity keeps the other finitely many readings below $\Gamma$. Hence $\Gamma(S)<\Gamma$ for every finite $S$. The optimum for any fixed number of shutters also has a strict gap, since the design space is compact. [Rational certificate and tangent-plane argument](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

## Observation windows and path length on the antipodal heat bridge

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

## Clock calibration and angular readouts for native gates

<a id="mirror-arc-optical-lapse-null-curvature-support"></a>

**In the [spacetimes retaining every orthogonal light budget](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-a-native-transverse-probe-resolution.md?plain=1#L870), does nonnegative null Ricci curvature bound the ratio of polar clock periods?** `MODEL` Write $g=V^2\bar g,\ \bar g=-dt^2+c^2g_{\rm round}$, with smooth $f=1/V>0$. Impose $\operatorname{Ric}_g(k,k)\ge0$ for every null vector $k$. Under Einstein's equation with positive coupling this gives the null energy condition on the effective stress tensor, since the cosmological term vanishes on a null vector. [Conformal curvature along null directions](https://arxiv.org/abs/2106.09037)

`ARGUED` Write $k=(c|u|,u)$ with the unit-round norm. In three spacetime dimensions the conformal Ricci formula on null directions reduces to

$$
\begin{aligned}
\operatorname{Ric}_g(k,k)&=\operatorname{Ric}_{\bar g}(k,k)+f^{-1}\operatorname{Hess}_{\bar g} f(k,k)\\
&=|u|^2+f^{-1}\operatorname{Hess}_{S^2}f(u,u).
\end{aligned}
$$

The time factor is flat and scaling the spatial metric by a constant preserves its connection, giving the unit-round Hessian in the last expression. The curvature condition is thus positive semidefiniteness of $\operatorname{Hess}_{S^2}f+f g_{\rm round}$ at every point. It has a direct geometric interpretation. Extend $f$ homogeneously by $H(rn)=r f(n),\ H(0)=0$. The radial and mixed entries of its Euclidean Hessian vanish. Its transverse quadratic form is $1/r$ times the displayed spherical form, as follows by differentiating along $rn+su$ for $u\perp n$. The condition therefore amounts to convexity of $H$. On a line through the origin the left and right slopes are $-f(-n),f(n)$, in increasing order by positivity.

For any $-1<a<1$ set $f(n)=1+a n_3$. Since $\operatorname{Hess}_{S^2}n_3=-n_3g_{\rm round}$, the quadratic form is exactly the unit round metric. Every nonzero null vector has strictly positive Ricci curvature. Pulses emitted at the south pole and received at the north pole have proper-period ratio $(1-a)/(1+a)$. For any prescribed $r>0$, choosing $a=(1-r)/(1+r)$ gives that ratio exactly, while each normalized orthogonal light budget remains $c\pi/2$. In geometric terms $H(y)=|y|+a y_3$ acquires a linear term. Its transverse Hessian stays the same and the stationary clocks can measure that term. The construction specifies a spacetime and an energy inequality, with the matter dynamics left open.

<a id="mirror-arc-prime-rotor-hidden-lapse-variance"></a>

**If all six prime rotors are available and chosen at random, does the mean pulse period reveal the [cubic lapse missed by the native gates](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-g-native-population-clock-calibration.md?plain=1#L774)?** `MODEL` Start at $e_1$ and choose one of the six norm-five rotors independently and uniformly at every beat, acting by left multiplication. After $m$ beats the receiving clock at the unit Hopf direction $(x,y,z)$ reports the period ratio $Y_m=1+\eta xyz$. Each trial independently prepares a stationary receiver at the same fixed depth. Both pulses of its pair travel along the same route to that receiver. The preparation word can be discarded when computing the ensemble statistics.

`ARGUED` At every depth $\mathbb E Y_m=1$. A reflection fixing $e_1$ and negating one transverse coordinate permutes the six axial rotations among themselves. The perturbations $xyz$ and $-xyz$ are therefore equally distributed. The variance already reaches $4608\eta^2/390625$ at the second beat. Among the 36 ordered two-beat words, 20 give $xyz=0$ and four each give the four values $xyz=\pm576/3125,\ \pm432/3125$.

At arbitrary depth the variance is

$$
\operatorname{Var}(Y_m)=\eta^2\left(\frac1{105}-\frac1{55}\left(\frac{29}{125}\right)^m+\frac2{231}\left(-\frac{383}{625}\right)^m\right).
$$

Put $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$, and let $T$ average a function over one step. The two first-axis turns fix $x$ and take $(y,z)$ to $((-3y\mp4z)/5,(\pm4y-3z)/5)$. Cycling coordinates gives the four remaining turns. Expansion and $x^2+y^2+z^2=1$ give $Tp=96/625+(29/125)p,\ Tq=(48/625)p-(383/625)q$. Both $p$ and $q$ start at zero on the axis. Thus $\mathbb E p_m=(1-(29/125)^m)/5$, and substitution in the second recurrence gives the stated variance. The second moment detects the magnitude of the clock variation even when the gate labels are discarded. Both statistics at every depth are invariant under $\eta\mapsto-\eta$. A labelled receiver with known $xyz\ne0$ determines the sign of nonzero $\eta$. For example, using $1+2k$ followed by $1+2i$ gives $xyz=576/3125$.

<a id="mirror-arc-octant-pulse-cycle-consistency"></a>

**Which reading should agree exactly between a direct orthogonal relay and two orthogonal relays through a third axis?** `MODEL` In the [stationary pulse-clock experiment](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-a-native-transverse-probe-resolution.md?plain=1#L870), put clocks at the six axis endpoints and compare periodic pulse trains on the twelve orthogonal edges. A relay transmits with the local period it receives, with the same forwarding delay for every pulse. Let $R_{ij}>0$ be the ratio of the received period at $j$ to the transmitted period at $i$. Use twelve independent edge readings and take the reciprocal on reversal. If the rates are $V_i$ in one stationary field, then $R_{ij}=V_j/V_i$. Thus $R_{ik}R_{kj}=R_{ij}$ is a concatenation law using the raw ratios. Transit times on successive legs instead add.

`ARGUED` Multiply the three readings around each of the eight oriented octant faces. All products are one exactly when a set of positive $V_i$ explains every edge. Put $y_{ij}=\log R_{ij}$. A unit triangle product gives zero sum around the face. The face boundaries generate the cycles of the spherical graph, so summing $y$ from a reference vertex along any path defines $u_i$ independently of the path; take $V_i=e^{u_i}$. All six rates may be multiplied by a common positive factor. Five edges of a spanning tree specify the relative rates. The cycle space has dimension $12-6+1=7$. The sum of all eight outward face boundaries vanishes, so any seven face tests give the independent conditions.

With noise, let $\delta$ be the smallest maximum correction to the log readings that makes them differences $u_j-u_i$. It equals the largest $|\sum_C y|/|C|$ over simple directed cycles $C$. Summing any fit around a cycle gives the lower bound. Conversely, call the largest cycle value $d$ and give each directed edge cost $y_{ij}+d$. All cycles have nonnegative cost. Shortest-path distances $u_j$ from a reference vertex exist and satisfy $u_j-u_i\le y_{ij}+d$. The reverse edge gives the other inequality. If all eight triangle residuals have magnitude at most $\epsilon$, then $\delta\le\epsilon$. An immediate two-edge reversal has residual $y_{ij}+y_{ji}=0$ and cost $2d\ge0$. Every three-edge cycle borders a single triangle. Each remaining simple cycle has at least four edges, while the side of the cycle with fewer faces contains at most four. Summing the oriented face residuals bounds the cycle residual by its length times $\epsilon$. The constant is attained by assigning $+\epsilon$ to the four forward equatorial edges, their negatives to the reverse edges, and zero to every other edge. Each face has residual of magnitude $\epsilon$ and the full equatorial cycle has mean residual $\epsilon$.

<a id="mirror-arc-two-prime-gate-zero-spectrum-angular-width"></a>

**How much observer tilt preserves the prime-power signal in the preceding experiment?** `MODEL` Keep the site labels in the [gate and zero-spectrum experiment](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-g-native-population-clock-calibration.md?plain=1#L845), set $m=2$, and take the observer axis $u(\xi)=(\cos\xi,\sin\xi,0)$. One channel reads only $n=(15,20,0)/25$ and another reads only $n=e_1$. At either site set $\lambda(\xi)=25\log2\,n\cdot u(\xi)$ and record

$$
D_{n,T}(\xi)=T^{-1}\sum_{0<\gamma\le T}\cos(\gamma\lambda(\xi)).
$$

At $\xi=0$ the prime powers are $q=2^{15},2^{25}$, respectively. Both channels use the same positive ordinates, multiplicities and cutoff.

`ARGUED` In a fixed neighborhood of each calibration the nearest prime power to $x=e^{\lambda(\xi)}>1$ remains the same $q$. Divide the [finite-window formula in appendix C.1](appendix-c.md) by $T\sqrt{x}$, apply the [frozen critical-line result](lean:D5/S3/Zeros/GRH.riemannHypothesis), and take real parts. Uniformly on this neighborhood,

$$
D_{n,T}(\xi)=-\frac{\log2}{2\pi\sqrt x}\,
\operatorname{sinc}\bigl(T(\lambda(\xi)-\log q)\bigr)
+O_q\bigl(\log^2(2T)/T\bigr),\qquad \operatorname{sinc}(v)=\frac{\sin v}{v}.
$$

Use the continuous value one at zero. Uniformity follows because $x$ ranges in a fixed compact interval above one. Any fixed tilt there with $\lambda(\xi)\ne\log q$ gives zero limiting response.

At the off-axis site $\lambda(\xi)=(15\cos\xi+20\sin\xi)\log2$. With $\xi=a/T$ the ratio to the aligned limiting signal tends to $\operatorname{sinc}(20a\log2)$, whose first positive zero is $a=\pi/(20\log2)$. At the axial site $\lambda(\xi)=25\cos\xi\log2$. A tilt of order $1/T$ retains the full limiting amplitude. Setting $\xi=a/\sqrt T$ gives the profile $\operatorname{sinc}(25a^2\log2/2)$, with first positive zero at $a=\sqrt{2\pi/(25\log2)}$. The first variation of the projected frequency vanishes at the axial site, giving two different angular resolutions for the same spectral window.

<a id="mirror-arc-prime-five-short-clock-arc"></a>

**How many gates does it take to prepare a short-arc endpoint using a single prime rotor and its inverse?** `MODEL` Take the norm-five rotor $1+2i$ from the [prime-rotor experiment](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-g-native-population-clock-calibration.md?plain=1#L959) of §30.6. Its conjugation action on the plane perpendicular to its axis multiplies by $\zeta=(1+2i)^2/5=(-3+4i)/5$. Align the plane with the great circle under test and set the endpoint by a sequence of gates. The clock subsequently travels along the principal short arc to that endpoint. Including the arcs traversed during preparation would measure a different route.

`ARGUED` Write $\zeta=e^{2\pi i\xi}$ with $0<\xi<1/2$. Since $2\operatorname{Re}\zeta=-6/5$ is a nonintegral rational, $\zeta$ cannot be a root of unity. For a continued-fraction convergent $p/q$ of $\xi$, let $q'$ be the next denominator. Given any target angle, choose its nearest grid point $j/q$ in turns and take $0\le m<q$ with $mp\equiv j\pmod q$. The estimate $|\xi-p/q|<1/(qq')$ puts the endpoint after $m$ gates within circular distance $2\pi(1/(2q)+1/q')$ of the target in radians. For the [noise-dependent angle](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-a-native-transverse-probe-resolution.md?plain=1#L856) $\alpha_*=2\sqrt{\epsilon/K}<\pi/2$, a convergent with $q>6\pi/\alpha_*$ and $q'>q$ therefore gives a short angle in $(\alpha_*/2,3\alpha_*/2)$. Its local clock bound is at most $5/4$ times the optimum. This depth guarantee uses an actual convergent denominator.

A finite window gives an exact gate count. Accept a short angle $\alpha$ when its half-angle tangent lies in $[17/2000,23/2000]$. Zero gates miss, and the shortest word using the forward and inverse gates has length **454**. An integer replay starts at $(A,B,N)=(1,0,1)$ and updates to $(-3A-4B,4A-3B,5N)$. After step $m$, $\zeta^m=(A+iB)/N$. Set $t_m=|B|/(N+A)$. Among $1\le m\le453$, two values lie below the window and 451 above. The largest below and the smallest above occur at $m=332,105$ respectively. Multiplying by $10^9$ and flooring gives $7033953,11687717$. At step 454 the same scaled integer is $9306964$, inside the window. Reversing the gate changes the sign of the exponent, so any word of length $d$ reduces to a power with $|m|\le d$. The first hit therefore certifies the minimum for the one-axis two-way gate set. Opening other axes or prime gates changes the available words.

<a id="mirror-arc-prime-orbit-origin-residue"></a>

**When every starting axis can approach the same observation direction, does an exact endpoint retain its starting label?** `MODEL` In the [denominator descent graph](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/en/appendix-g-native-population-clock-calibration.md?plain=1#L819), choose a signed starting axis, say $+e_1$. Read the full rational spatial coordinates and use only the six norm-five rotations after initialization. Changing the axis starts a new preparation with its own recorded choice.

`ARGUED` All six rotation matrices are the identity modulo four over $\mathbb Z[1/5]$, since $5\equiv-3\equiv1,\ 4\equiv0\pmod4$. Every reachable site therefore agrees modulo four with its signed starting axis. Conversely, descend from any unit site of five-power denominator until reaching denominator one. Its initial residue class uniquely identifies the signed root. This splits the rational sites into six disjoint orbits, each dense in the real sphere. The rotation angle $\theta$ satisfies $2\cos\theta=-6/5$, so $e^{i\theta}$ cannot be a root of unity. Integral powers of the rotation about one axis are dense in its circle of rotations. Two such circles about perpendicular axes generate every rotation by Euler angles. Every spherical observation window with nonempty interior can thus receive preparations from all six roots, while the exact rational coordinates recover the root.

The finite-depth approach can pause. Starting at $+e_1$ and aiming at the orthogonal pole $e_2$, write any site reached in at most $d$ steps as $n=(A,B,C)/5^d$. Then $B\equiv0\bmod4$ and $\|n-e_2\|^2=2(5^d-B)/5^d$. At depth one, $(-3,4,0)/5$ attains the bound $B=5^d-1$. At depth two, $(-7,24,0)/25$ also attains it. At depth three, $B=124$ would require $A^2+C^2=125^2-124^2=249=3\cdot83$. A sum of two squares divisible by three has both entries divisible by three, yet nine does not divide $249$. The next candidate is at most $120$, attained by the previous two-step site. The nearest chord distance is still $\sqrt{2/25}$. At depth four take $(-15,624,32)/625$. Here $15^2+32^2=1249=625^2-624^2$ and the residue is $(1,0,0)$ modulo four, so descent certifies reachability from $+e_1$. The nearest chord distance falls to $\sqrt{2/625}$. The same orthogonal poles thus allow a finite-depth test alongside the density statement.

<a id="mirror-arc-prime-gate-orthogonal-gap-density"></a>

**At an arbitrary gate depth, can one tell in advance whether the [orthogonal-pole error](#mirror-arc-prime-orbit-origin-residue) reaches its nominal lattice bound?** `ARGUED` Put $N=5^d$ and use at most $d$ norm-five rotations from $+e_1$ toward $e_2$. The best squared chord distance is $2k/N$, where $k$ is the smallest positive integer satisfying

$$
k\le N,\qquad k\equiv1\bmod4,\qquad k(2N-k)\text{ is a sum of two integer squares}.
$$

The second numerator $B=N-k$ must be divisible by four, and the two remaining squared numerators sum to $N^2-B^2$. Conversely, the candidate product is one modulo eight since $N$ is odd and $4\mid B$. In any representation by two squares, one entry is odd and the other divisible by four. Put the odd entry in the first coordinate and choose its sign to be one modulo four. The triple then has the residue of $+e_1$ and is reachable by descent. Taking $k=N$ always works.

In particular, the ideal value $2/N$ is attained exactly when every prime congruent to three modulo four in $2\cdot5^d-1$ has even exponent. This uses the integer sum-of-two-squares criterion. A prime congruent to three modulo four dividing a sum of two squares divides both entries, giving necessity by repeated division. Sufficiency follows from splitting of primes congruent to one modulo four in the Gaussian integers and multiplicativity of the norm.

The primes three and seven alone exclude attainment at a set of depths of natural density exactly $25/48$. For $p=3,7$ the order of $5$ modulo $p$ is $p-1$ and its power $5^{p-1}$ modulo $p^2$ is respectively $7,43$. Applying the binomial theorem to successive $p$th powers gives order $(p-1)p^{j-1}$ modulo $p^j$. The congruence $2\cdot5^d=1\bmod p^j$ thus has one solution per period of that length. The density of depths with exponent exactly $j\ge1$ is $p^{-j}$. Summing over odd $j$ gives $p/(p^2-1)$. Truncating to $j<J$ omits a set of upper density at most $1/((p-1)p^{J-1})$, establishing natural density for the sum. The solutions modulo three have odd depth and the solutions modulo seven have $d=2\bmod6$, so these sets are disjoint. Their densities add to $3/8+7/48=25/48$. Other primes congruent to three modulo four can also obstruct attainment.
