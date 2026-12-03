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

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.
