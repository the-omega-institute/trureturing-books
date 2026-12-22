# Registered Transport of Reflected Short Routes

## The oriented volume in a registered round return

See the matched-clock chapter for the two short branches, their calibration, and the full Gram comparison. [Matched-clock readouts](appendix-g-matched-clock-prime-readouts.md)

Take a signed exact-overlap triple $q_0,q_1,q_2,q_3\in S^3$ with acute positive angles $\ell_i$. Every contiguous overlap is the product of the consecutive overlaps $c_i=\cos\ell_i$. Let $s_i=\sin\ell_i$, $H=c_1c_2c_3$, and $\mathcal V=\det(q_1,q_0,q_2,q_3)$ in the ambient orientation. Close the forward triple by the minor round arc from $q_3$ to $q_0$. At departure register the unit tangent $n_0=(q_3-Hq_0)/\sqrt{1-H^2}$ as the third axis. The positive-scalar Spin lift $(w,v)$ of the round return satisfies the exact signed formula
$$
4 w\,v\cdot n_0=-\frac{\mathcal V}{\sqrt{1-H^2}}.
$$
Reversing the ambient orientation reverses the convention for both the oriented volume and the Spin axial coordinate. The fixed-endpoint reflection from the full Gram comparison reverses $\mathcal V$. It preserves the principal angle and the trace of the return. This produces equal clocks and equal scalar return observations on the two chains, with opposite registered axial readings. Inverse Gauss images of these round arcs realize the same transport on the smooth body whenever the arcs stay in the open normal belt.

Use the orthonormal frame $e_o,e_m,e_f$ at $q_1$ from the full Gram construction. Its orientation sign is $\sigma=\operatorname{sgn}\mathcal V$. Put $d=c_2c_3$, $D=\sqrt{1-d^2}$, $u=(c_3s_2e_m+s_3e_f)/D$, and $n=(s_3e_m-c_3s_2e_f)/D$. Base the return temporarily at $q_1$, and split it along $q_1q_3$ into two spherical triangles. The first triangle $q_1q_2q_3$ is right at $q_2$ and has oriented rotation axis $\sigma e_o$. The second triangle $q_1q_3q_0$ is right at $q_1$ and has axis $\sigma n$. A round right triangle with side cosines $a,b$ at its right corner has half excess tangent $\sqrt{1-a^2}\sqrt{1-b^2}/[(1+a)(1+b)]$. This follows from the oriented solid-angle formula or by multiplying its three minor-arc plane transports. Put
$$
t=\frac{s_2s_3}{(1+c_2)(1+c_3)},\qquad r=\frac{s_1D}{(1+c_1)(1+d)},\qquad
N=\sqrt{(1+t^2)(1+r^2)}.
$$
The product of the two positive-scalar Spin factors at $q_1$ is $(1,\sigma[t e_o+r n-rt u])/N$, using $n\times e_o=-\sigma u$. Transporting $n_0$ back to $q_1$ along the first leg gives $(D u-s_1d e_o)/\sqrt{1-H^2}$. Now $s_1 d+rD=s_1(1+H)/(1+c_1)$ and $N^2=4(1+H)/[(1+c_1)(1+c_2)(1+c_3)]$. Substituting gives the signed formula. The plane reflection fixing $q_0,q_1,q_3$ acts on the Spin vector by minus its action on tangent vectors because the Spin axis is an axial vector. In particular it reverses the registered component.

### Exact readout threshold and the pole of registration

Allow an independent roll about the oriented departure chord for each chain, common to every zero exposure on that chain. The 142nd positive zero supplies a pure axial row of magnitude two in the third coordinate under the archived 12-phase address rule. Its inversion-odd signal is $4w\,v\cdot n_0$ up to a known sign. Thus the smallest error per raw trace that permits one report for both round chains is
$$
e_{\rm round}=\frac{s_1s_2s_3}{\sqrt{1-H^2}}.
$$
The lower bound follows from the pure axial row. For attainment, roll to align the transverse Spin vectors. Their equal lengths follow from the equal scalar parts and opposite axial components. Every native odd row has axial coefficient of magnitude at most two. For raw forward and inverse traces the same upper bound holds when $\ell_i\le1/4$ for all three legs. Indeed write $a=|v\cdot n_0|$, $\rho=|v|$. After alignment $\|\Delta v\|=2a$ and $w$ is common. For a row with axial coefficient of magnitude at most one the odd term contributes at most $2wa$ to the half-difference between the two raw reports. Its even term contributes at most $8\rho a$ by expanding the product of the two scalar factors in the native trace. The half-angle expressions give $\rho/w=\sqrt{t^2+r^2+t^2r^2}<1/8$ in this range. A maximal axial row has one scalar factor and one pure coordinate factor, so its even term vanishes. The report midpoint attains the threshold, for the full finite address family or the actual-zero prefix containing index 142. [Archived 142-zero gate certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/eaa0e2a5df00704042f2952dfbe63517a513105a/experiments/ch39-omega-research/replay/matched-return-odd-zero.py)

The odd-only prefix radii can also be read exactly. Write $b=2a$ for the axial difference and $\rho_\perp$ for the common transverse radius. The possible transverse differences fill the disk of radius $2\rho_\perp$. The component along $n$ has magnitude $r/N$, and $a/(r/N)=t(1+H)(1+d)/(D\sqrt{1-H^2})\le1$. The inequality uses $\sqrt{1-H^2}\ge D$, $(1+H)(1+d)\le(1+c_2)(1+c_3)$ and $s_2s_3\le D^2$. Thus the disk includes $(b/4,b/4)$ in the transverse plane. In the archived ordering the common-report radii are $0$ for indices through 4, $wb/2$ through 5 and 6, $wb$ from 7 through 141, and $2wb$ from 142 onward. Aligning the rolls gives zero through 4 and attains the last two radii. At 5 and 6 the rows $x+y$ and $z-x-y$ force a maximum of at least $b/2$, attained by the displayed transverse difference. For the small-angle raw panel, alignment before 142 gives a radius at most $2wa+8\rho a<4wa$. Therefore index 142 is also the first raw prefix attaining the full native threshold.

If instead the instrument is based at $q_1$ and registers the diagonal $q_1q_3$, its axial signal uses $u$. Its pure axial common-report threshold is $4rt/N^2$, smaller than the departure-chord threshold by the exact factor $D\sqrt{1-H^2}/[(1+d)(1+H)]$. On the two short branches $s_1,s_3\sim\sqrt2 x$. On the comparable branch $s_2\sim2x$ and $1-H\sim4x^2$. On the cubic-middle branch $s_2\sim x^3$ and $1-H\sim2x^2$. The departure-chord thresholds are asymptotic to $\sqrt2 x^2$ and $x^4$. Under the actual-zero Cayley calibration $H=\gamma/\sqrt{\gamma^2+1/4}$ they are asymptotic to $(\sqrt2/32)\gamma^{-2}$ and $\gamma^{-4}/256$.

### Transfer to shortest induced paths on the regular belt

For a shrinking triple at a regular seed, use shortest induced legs on the body and close by the common shortest induced leg between the endpoints. The Gram reflection still acts on the vertex tuple. The sharp departure-chord common-report radius for the full finite native trace family has the same leading coefficient as $e_{\rm round}$. The same holds for any actual-zero panel containing the 142nd positive zero. The trace comparison here concerns transport along the chosen shortest paths and uses the registered Gauss chord as the axis.

In a fixed smooth normal chart, the round and induced metrics are analytic and uniformly positive. For nearby endpoints, their shortest paths are unique, and the endpoint-to-affine-velocity maps are analytic by the implicit function theorem at zero velocity. For vertices within $O(x)$ of the seed both paths have speed $O(x)$ and acceleration $O(x^2)$ in the chart. Subtracting their shared linear endpoint interpolant gives a $C^1$ difference $O(x^2)$. Spatial parallel transport on the body in ambient tangent hyperplanes is spherical parallel transport along the Gauss image. In a radial round parallel frame its coefficients are $O(x)$ with bounded first derivatives. The transport difference between the induced path and the minor round arc is consequently $O(x^3)$. Composition and the local analytic Spin lift give the same order for the difference of the return lifts. In this argument the estimates extend to coincident endpoints with the constant path as the solution.

The difference of the two return constructions is analytic in all vertices. The $O(x^3)$ estimate throughout a neighborhood implies its derivative in the moving vertex is $O(x^2)$ by its Taylor expansion about the coincident configuration. The reflection moves only $q_2$ by $O(x^s)$, where $s=1$ or $3$ is the order of $s_2$. Thus the difference of the two induced Spin lifts equals their round difference up to $O(x^{s+2})$. This includes the cubic branch where the leading axial separation is smaller than the separate $O(x^3)$ transport errors. The 142nd zero gives a lower bound of $e_{\rm round}+O(x^{s+2})$ on the common-report radius by taking its raw odd pair. The scalar parts are $1+O(x^4)$ and change the axial comparison only at higher order.

For the matching upper bound, the transverse round Spin vectors have common length comparable to $x^2$ from the component $r n/N$. Subtract the squared transverse norms for the two induced returns. The round squared norms cancel. The common leading vectors are $O(x^2)$, the difference of the round vectors is $O(x^{s+1})$, the individual corrections are $O(x^3)$, and their paired correction is $O(x^{s+2})$. The squared norm difference is therefore $O(x^{s+4})$. The two transverse lengths differ by $O(x^{s+2})$, so independent rolls can align their directions and leave that residual. The scalar difference is also $O(x^{s+4})$ by the unit lift identity. Apply the native row bound and the even-term product estimate to the aligned lifts. Their raw trace midpoint attains an error of at most $e_{\rm round}+O(x^{s+2})$. Hence the \(\gamma^{-2}\) and \(\gamma^{-4}\) leading coefficients persist for shortest induced paths at regular seeds.

### The departure-chord signal at the tips

For the comparable branch at a tip, the fixed-endpoint full Gram reflection places its moving vertex outside the open normal belt for all sufficiently small $x$. Both reflected configurations are admissible for the cubic branch at each of its three tip mountings. Using shortest induced arcs including the closing leg and allowing the same independent rolls as above, the sharp raw common-report radius satisfies
$$
 e_{\rm shallow}\sim x^4,\qquad e_{\rm deep}\sim 2x^4 .
$$
These are the radii for any actual-zero panel containing index 142, as well as for the full native panel. Thus the calibrated coefficients at the tips are $1/256$ for the two shallow directions and $1/128$ for the deep direction, at power $\gamma^{-4}$.

Use the tangent-coordinate representatives of the short branches and reflect height to the upper tip. Write $q_*$ for the limiting unit normal, $v$ for its tangent coordinates in $q=(\sqrt{1-|v|^2},v)$ relative to that frame, and $c=1/\sqrt2$. In the comparable template the limiting four tangent vertices divided by $x$ are $(1,1,0),(0,1,1),(0,-1,1),(-1,-1,0)$. The reflection fixing the first, second and fourth sends the third to $(-4/3,1/3,-1/3)$. Upper-tip depth has leading derivative $dv_3$ in this mounting, so the fitted depth is $-x/3+o(x)$.

In the cubic template the first and last vertices have leading coordinates $xe_2$ and $-xe_2$. Both joins have leading coordinates $xe_1$. Their exact middle chord is $x^3e_3+O(x^5)$. In the Gram frame the reflecting normal is $e_3+O(x^2)$, by its formula in $e_m,e_f$ and $s_2/s_3=O(x^2)$. Consequently $q_2-q'_2=2x^3e_3+O(x^5)$. In the two shallow mountings the depth of every vertex is $x^2/2+O(x^3)$. In the deep mounting the endpoints have common depth $b\sim x^2/2$, the first joint has depth $D\sim x$, and the second joint has depth $D$ or $D'=D+O(x^5)$. For the latter comparison the depth is $\pi/4-\arcsin(c(\sqrt{1-|v|^2}-v_1))$. The reflected change in $v_1$ is $O(x^5)$, and that in the squared norm is $O(x^6)$. These bounds keep the cubic reflections inside the belt.

Use depth $d$ and angular coordinates $Y$ on $S^2$ about the limiting angular point. Scale its geodesic normal coordinates by $c$, so $(d,Y)$ is orthonormal at the tip for the round metric. On a single edge the angular projection of every shortest induced arc follows the minor angular great circle. The angular-length replacement argument and the depth competitors at the tips apply to each reflected edge and the common closure. On the resulting two-dimensional round surface the exact difference from an alternative curve in the same depth-angle surface is a rotation by the signed intervening area. Its area density in depth and angular arclength is $f(d)=\cos(\pi/4-d)$. The surface lies in the ambient three-space generated by the scalar axis and the two angular endpoint directions. Round transport fixes the ambient normal to this three-space, so it uses the same axis for every comparison with those endpoints. Zero angular span gives a meridian and needs no area comparison.

The exact spherical frame phase on each shortest induced segment can also be evaluated from its Clairaut momentum. In a moving depth-angular frame the phase magnitude is $\int f'(d)\,d\phi$. Along a monotone segment $f'=F'$ and $d\phi/dd=J/(F\sqrt{F^2-J^2})$ up to the depth orientation, so the phase is the absolute endpoint difference of $\arccos(J/F(d))$. If the segment turns, sum the two endpoint values with turning depth $F=J$. This formula reduces transport to the scalar angular-span equation on each segment. A 48-digit evaluation of the exact branch and its three reflections corroborates the leading coefficients. At $x=0.009$ the axial half-gap divided by $x^4$ is $1.94604$ in the deep direction and $1.00612,0.99412$ in the shallow directions.

#### The shallow directions

Each endpoint depth is of order $x^2$ with depth differences $O(x^3)$, and each angular span $\Phi=O(x)$. A radial segment and an angular arc give induced length $O(x^3)$, hence every minimizer has depth $x^2/2+O(x^3)$ throughout. In an affine parameter on $[0,1]$, Clairaut's equation gives angular rate $\Phi(1+O(x))$ because the physical radius $F(d)=f(d)-c$ varies by a relative $O(x)$. The depth equation gives acceleration $F(d)F'(d)\dot\phi^2=O(x^4)$. In angular fraction coordinates its depth differs from the affine interpolation of endpoint depths by $O(x^4)$, since the two parameter fractions differ by $O(x)$ and the endpoint depth difference is $O(x^3)$. The strip against the corresponding angular arc with affine depth has area $O(x^5)$. All estimates apply to every shortest leg.

The affine-depth angular-arc comparison is analytic in the normal endpoints near the tip and has the same first-order path as the round minor arc. In a radial round parallel frame the difference of its transport from the minor-arc transport is $O(x^3)$, and its derivative in an endpoint is $O(x^2)$ by analytic Taylor expansion. The reflected displacement of $q_2$ is $O(x^3)$. Thus the two actual return lifts differ from the pairwise round difference by $O(x^5)$, although the separate lifts can differ by $O(x^3)$. The transverse radii of the two round lifts are equal and of order $x^2$. The same squared-norm comparison as on the regular belt gives a transverse length difference $O(x^5)$ and scalar difference $O(x^7)$ for the two induced lifts. Aligning by rolls and invoking the pure axial row therefore gives the sharp leading radius $x^4$.

The first correction also separates the two shallow directions. Let $\varepsilon=\pm1$ be the sign for which the depth derivative at the tip is $\varepsilon\,dv_3$. Then
$$
e_{{\rm shallow},\varepsilon}
=x^4+\frac{2\varepsilon}{3}x^5+O(x^6).
$$
On the changed outer edge directed to $q_3$, the angular span is $\Phi=a x+O(x^2)$ with the same leading $a$ for both chains. If $\xi=\phi/\Phi$ is angular fraction and $\Delta d=\delta x^3+O(x^4)$, its depth graph satisfies
$$
d_{\xi\xi}=\Phi^2 F F'+2(F'/F)d_\xi^2
=x^4(a^2/4+4\delta^2)+O(x^5).
$$
Here $d_\xi=\Delta d+O(x^4)$ by the affine estimate and Clairaut's equation. Relative to affine depth the average depth correction is $-x^4(a^2/4+4\delta^2)/12+O(x^5)$. For the original and reflected outer legs the two coefficients are $\delta=-\varepsilon/2$ and $\delta'=3\varepsilon/2$. Their difference in average correction is $2x^4/3+O(x^5)$. The angular displacement in orthonormal coordinates is $x(-e_1-e_2)+O(x^2)$. The depth direction is $\varepsilon e_3$ and the departure axis tends to $-e_2$, so the paired rotation projected onto that axis gains $2\varepsilon x^5/3$.

For the comparison to the round curves, the angular endpoint change is $O(x^4)$ because the leading reflected movement is radial in the shallow mountings. Consequently the two outer spans differ by $O(x^4)$ and their angular-plane axes by $O(x^3)$. The round graph equation is the same with $f$ in place of $F$. On $|d|=O(x^2)$ it gives $d_{\xi\xi}=\Phi^2/2+2d_\xi^2+O(x^6)$ and $d_\xi=\Delta d+(\Phi^2/2)(\xi-1/2)+O(x^4)$. Thus the round depth deviations from their affine interpolants differ by $O(x^5)$ and the paired round strip rotation is $O(x^6)$. Middle strips are smaller because their angular spans are $O(x^3)$. The round radius is $x^4+O(x^6)$, using the analytic branch formulas in $x^2$. Adding the induced strip correction gives the expansion above. The same pure axial dominance after roll alignment holds here because the transverse residual is $O(x^5)$ and the axial gap is of order $x^4$. At the Cayley clock the expansion is $\gamma^{-4}/256+\varepsilon\gamma^{-5}/1536+O(\gamma^{-6})$.

#### The deep direction

Compare each long incident segment to the path consisting of a meridian and an angular arc at the shallow endpoint depth $b$. Write $\Phi$ for the angular span, $D_*$ for the deep endpoint depth and $J$ for the nonnegative angular momentum of a unit-speed shortest leg. On that leg the identities are $F^2\dot\phi=J$ and $\dot d^2=1-J^2/F^2$. A radial turning point below $b$ would give an angular span at least $\arccos(F(b)/F(D_*))$, by integrating $J/(F\sqrt{F^2-J^2})$ and using $F'\le1$. This contradicts $\Phi=O(x)$ since $b/D_*\to0$. Therefore both long segments are monotone in depth. With $k=J/F(b)$ put
$$
p_k(d)=F(d)^{-2}\bigl(1-k^2F(b)^2/F(d)^2\bigr)^{-1/2},\qquad
\Phi=kF(b)\int_b^{D_*}p_k(d)\,dd.
$$
Here $k=O(x)$ because $F(b)\int_b^{D_*} F(d)^{-2}\,dd$ is bounded below. The area of the strip from the shallow angular comparison, in absolute value, is
$$
kF(b)\int_b^{D_*}p_k(t)\left(\int_b^t f(d)\,dd\right)\,dt .
$$
It is $O(x^3\log(1/x))$. For the changed long edge the angular span changes by $O(x^3)$, the upper endpoint depth by $O(x^5)$, and $b$ is fixed. The derivative of the span in $k$ is bounded below, and its derivative in $D_*$ is $O(kb/D_*^2)$. The two values of $k$ differ by $O(x^3)$. Differentiating the strip integral on $k=O(x)$ bounds its derivatives in $k,D_*$ by $O(b\log(D_*/b))$ and $O(kb/D_*)$. Its paired change is $O(x^5\log(1/x))$. The axes are unit normals to the angular endpoint planes and change by $O(x^2)$ since $\Phi$ is of order $x$ and the moving angular endpoint changes by $O(x^3)$. The product of the strip rotation with the broken-path transport has the same paired error $O(x^5\log(1/x))$. This uses the common terminal tangent space and the $O(x^3)$ change of the broken-path transport.

The middle path stays within $O(x^4)$ of depth $D$, by comparison to its angular arc and a radial segment of length $O(x^5)$. Its angular span is $O(x^3)$, so the strip against the broken path costs $O(x^7)$. The shared closure and initial edge contribute only common factors. Thus the paired return difference of actual paths agrees to $o(x^4)$ with the paired return difference of the broken paths.

In the $(d,Y)$ chart the broken-path polygon gives the leading paired rotation vector by the signed Euclidean vector area $\tfrac12\oint z\times dz$. In a radial round gauge the correction to the linear curvature term is $O(|z|^2)|dz|$. The two broken paths can be parameterized segment by segment with a $C^1$ difference $O(x^3)$. The paired correction to the curvature term is then $O(x^5)$. The quadratic terms in the transport equation are smaller still, since the connection integrals are $O(x^2)$ and their difference is $O(x^4)$. The use of straight angular chords in this calculation changes the paired area by $o(x^4)$, since the angular geodesic is an analytic endpoint function with the same linearization as a straight chord. To leading order the endpoint angular pair is $(x,0),(-x,0)$ and the moving joint's angular change is $2x^3e_3$. The depth-angular area difference is $(D-b)2x^3\sim2x^4$ in the $e_1,e_3$ plane. The angular-angular triangle contributes $x^4$ in the $e_2,e_3$ plane. Thus the paired rotation vector is $x^4(e_1-2e_2)+o(x^4)$ in a positively oriented template frame. The departure chord tends to $-e_2$, giving axial readout separation $4x^4+o(x^4)$.

For the attaining rolls, the two individual transverse Spin vectors have dominant direction $-e_3$, with magnitude of order $x^3\log(1/x)$. To see this, the angular motion along each long leg has depth mean $b\log(D_*/b)(1+o(1))$. This follows from the ratio of the integrals of $d\,p_k(d)$ and $p_k(d)$ using $F(d)\sim cd$. Both angular displacements have first component $-x+o(x)$ and smaller second component. The common closure is at depths $O(x^2)$ and its area is $O(x^3)$. The middle leg and the horizontal angular area are also of smaller order. The individual spherical curvature remainder against vector area is $O(x^3)$. The transverse component of the paired $x^4$ vector lies along $e_1$ to leading order, so the transverse lengths differ by $o(x^4)$. Independent rolls align their directions. The scalar difference is $o(x^4)$ by the unit Spin norm. The raw finite-panel upper bound now follows by the same product estimate as for the regular seeds. The 142nd zero attains the leading threshold, half of the axial readout separation.

The first correction in the deep direction is logarithmic. The full raw common-report radius, for sufficiently small $x$, is
$$
e_{\rm deep}=2x^4-x^5\log(1/x)+O(x^5).
$$
To compute it, divide the signed strip area by $\Phi$ and let $\bar a$ denote the resulting positive factor. The quotient of integrals above gives $\bar a=cb\log(D_*/b)+O(b)$, using $F(t)=ct(1+O(t))$ and $\int_b^t f(d)\,dd=c(t-b)+O(t^2-b^2)$. Quotient differentiation gives $\partial_k\bar a=O(kb\log(D_*/b))$ and $\partial_{D_*}\bar a=O(b/D_*)$. Its paired change is $O(x^6\log(1/x))$.

For a directed long edge with angular endpoints $\omega_a,\omega_b$, the oriented strip axis times $\Phi$ is the oriented ambient cross product of the endpoints times $\Phi/\sin\Phi$. The shallow endpoint here is fixed. In the depth-angular chart the leading paired change of that vector is $-(2x^3/c)e_1\times e_3+O(x^4)$. The sign follows from the area integral $\int d\,dY$, since the actual path adds angular motion above the reference depth and the moving start contributes $-\Delta Y_2$. Multiplication by $\bar a$ therefore subtracts $2x^3b\log(D/b)$ from the departure-axis paired rotation. The broken-path term in that rotation is $2x^4+O(x^5)$ by the analytic endpoint expansions. Composition errors in the strip correction are $O(x^6\log(1/x))$. As $b\sim x^2/2$ with analytic error $O(x^3)$ and $D\sim x$, the displayed correction follows. The common-report radius is exactly the axial half-gap for sufficiently small $x$. After transverse roll alignment the other raw rows have leading radius at most half the axial one, since their axial coefficients have magnitude at most one and their remaining contributions are $o(x^4)$. Every row of axial magnitude two has a vanishing even part and the same threshold as row 142.

On the cubic branch $1-H=2x^2+O(x^{10})$. The actual-zero Cayley calibration gives $x=(4\gamma)^{-1}+O(\gamma^{-3})$. Hence the deep radius is $\gamma^{-4}/128-\gamma^{-5}\log\gamma/1024+O(\gamma^{-5})$.

The identity row at zero 193 also distinguishes the shallow and deep mountings at a shared cubic-branch clock. In the shallow mountings the two shortest induced Spin vectors have norm asymptotic to $x^2/2$, since $r\sim x^2/2$ on the round branch and the separate transport corrections are $O(x^3)$. In the deep mounting each norm is asymptotic to $x^3\log(1/x)/2$. Indeed the two long legs contribute angular displacements $-x+o(x)$ at mean depth $b\log(D_*/b)(1+o(1))$ and $2b\sim x^2$. Thus the individual rotation vector has length asymptotic to $x^3\log(1/x)$, and the Spin vector has half that length to leading order. The scalar raw deficiency $4-I=4|v|^2$ is asymptotic to $x^4$ in a shallow mounting and to $x^6\log^2(1/x)$ in the deep mounting, for either reflection. At the calibrated zero these scales are $\gamma^{-4}/256$ and $\gamma^{-6}(\log\gamma)^2/4096$. Rolling leaves this scalar readout invariant. [Archived tip transport replay](https://github.com/the-omega-institute/trureturing-experiments/blob/00bf174aca84b2d6b818e8bb88271bd1e9f37baf/experiments/ch39-omega-research/replay/native-reflected-tip-transport.py)

### A finite departure-readout bound at the cubic tips

Let $0<x\le2^{-64}$ in the cubic template, with the reflected route fixing $q_0,q_1,q_3$ and preserving the signed Gram matrix. For any choices of shortest induced segments and the common shortest closure, let $E_{142}$ be half the absolute difference of the two departure-registered odd traces at positive zero 142. Then
$$
\frac{x^4}{2}\le E_{142}\le\frac{3x^4}{2}
\quad\hbox{at a shallow tip},\qquad
\frac{3x^4}{2}\le E_{142}\le\frac{5x^4}{2}
\quad\hbox{at a deep tip}.
$$
These are bounds on the axial half-gap. They give a finite sufficient discrimination radius for the full native panel under independent rolls. At the Cayley clock of any actual positive ordinate $\gamma\ge2^{64}$ the sufficient radius is $2^{-13}\gamma^{-4}$, with strict separation for errors below that value.

#### Metric, coordinates and transported frames

Write the boundary as $X=((1-\cos\theta+\sin\theta)/2,(\cos\theta+\sin\theta-1)\omega/2)$, with $\omega\in S^2$ and $0<\theta<\pi/2$. Its unit Gauss normal is $(\sin(\theta-\pi/4),\cos(\theta-\pi/4)\omega)$. Multiplying the induced metric by two gives $(dd)^2+F(d)^2 g_{S^2}$ in depth $d=\pi/2-\theta$, where $f(d)=\cos(\pi/4-d)$ and $F(d)=f(d)-c$, $c=1/\sqrt2$. A constant metric rescaling preserves both minimizing paths and parallel transport. The round metric has radius $f$. The tangent hyperplane to the body agrees with the tangent hyperplane to the Gauss sphere at its normal, and both connections project the ambient derivative onto that hyperplane. [Boundary and Gauss-map formulas](appendix-a-arc-body-transport.md)

In the ambient template frame let $e_0=q_*$ and $m=e_1$ at the deep tip or $m=\pm e_3$ at the shallow tips. Set $h=c(e_0-m)$, $p=c(e_0+m)$, and $U=\operatorname{span}(e_0,m)^\perp$. For $q=a e_0+v$ with $a=\sqrt{1-|v|^2}$ and $r=m\cdot v$, the height along $h$ is $c(a-r)$. The angular unit vector is
$$
\omega=\frac{c(a+r)p+P_Uv}{f(d)},\qquad
d=\pi/4-\arcsin(c(a-r)),\qquad Y=cP_U\omega .
$$
In particular $P_U\,d\omega=P_U\,dv/c$ at the tip. The orthonormal first-order coordinate is $z=dm+Y$ and has derivative $I$ in the original tangent frame. Thus the leading angular displacement $2x^3e_3$ in the deep broken polygon becomes $2x^3e_3/c$ only in unit angular-sphere coordinates, before multiplication by the strip area density $f(0)=c$.

Let $Z:v\mapsto z$ and $v=g(z)$ be the inverse. On balls of radius $1/32$ in their respective coordinate spaces the following conservative derivative bounds hold:
$$
\|D^2 Z\|,\|D^2g\|\le 128,\qquad \|D^3 Z\|\le4096.
$$
For the forward map differentiate $S=1-a+r$ and $d=\pi/4-\arcsin(c(1-S))$. The first three derivative bounds for $S$ are $2,4,16$ and those of the scalar arcsine expression in $S$ are $2,4,32$. Those of $1/f$ are bounded by $4,20,256$ on $|d|\le1/8$. Applying the product rule to $cP_Uv/f(d)$ gives the stated bounds. The inverse follows by projecting $\sin(\pi/4-d)h+f(d)(\sqrt{1-|Y|^2/c^2}\,p+Y/c)$ onto $e_0^\perp$. The radial parallel frame about the tip sends a vector $u\in e_0^\perp$ to $(-v\cdot u,u-v(v\cdot u)/(1+a))$. Differentiation gives the parallel-coefficient equation with skew generator $[v\times v']/(1+a)$, with $[w]u=w\times u$.

#### Uniform endpoint and path bounds

Write the cubic coordinates as $(z_3,x,y),(x,y,z_3),(x,-y,-z_3),(z_3,-x,-y)$ with $y=x^5 A$, $z_3=x^3 B$. In the existing scaled branch contraction the center is $(1/4,-1/2)$. The center displacement of its Newton map is at most $2x^2$ and its Lipschitz constant is at most $1/2$ in the proved box. Indeed the coefficient sums of the two center residuals after multiplication by the inverse Jacobian and division by $x^2$ are $3461/4096,4245/4096$. Therefore $|A-1/4|,|B+1/2|\le4x^2$. In the Gram frame, $|e_m-e_3|\le32x^2$ and $s_2/s_3\le2x^2$ follow by normalizing the middle and last chords. The reflecting normal $n=(s_3e_m-c_3s_2e_f)/\sqrt{s_3^2+c_3^2s_2^2}$ then satisfies $|n-e_3|\le64x^2$. The reflection formula gives $|q_2-q'_2-2x^3e_3|\le256x^5$. Its scalar component is at most $2^{10}x^6$, by the change in $|v|^2$ and the square root formula. The coordinate bounds above give $|Z(v_2)-Z(v'_2)-2x^3e_3|\le2^{12}x^4$. Each angular span is at most $16x$ and the changed middle span is at most $16x^3$. The changed deep outer span is at least $x/2$ because its two angular coordinates have leading terms $0,-xe_2$. In the radial frame at $q_0$ the departure axis differs from $-e_2$ by at most $2^8x$.

In the shallow mountings every depth differs from $x^2/2$ by at most $4x^3$, by the height formula. In the deep mounting the endpoints have common depth $b\in[x^2/4,x^2]$, the first joint has depth $D\in[x/2,2x]$ with $|D-b-x|\le2^{10}x^2$, and the changed joint has depth $D'$ with $|D-D'|\le2^{10}x^5$. All endpoints belong to the open belt. For small spans in this range the shortest-path argument applies also to the reflected pair and the closure. A radial segment and shallow angular arc costs at most $|\Delta d|+F(d_{\min})\Phi$. It is shorter than the route through the near tip because $F(d_{\min})\le d_{\min}$ and $\Phi<1$. Its length also excludes the other tip and keeps every minimizer in $d<1/8$. Existence follows from compactness of the completed length space. Replacing the angular path by its minor great circle, parameterized by the same accumulated angular arclength fraction, weakly reduces speed pointwise with strict reduction if the old angular length was longer. Thus each shortest path lies in the common scalar-axis and angular-endpoint three-space of its leg. Relative round transport of two paths with those endpoints is a rotation by their signed strip area in that two-sphere, in the same terminal tangent space. Its angular plane and area density are precisely those of the phase calculation above.

#### Quantitative comparison in one radial gauge

For a closed piecewise smooth path in the $z$ chart put $\mathcal A=\tfrac12\int z\times dz$. Consider any pair of reference paths below parameterized on at most eight unit-length intervals with
$$
|z|\le 16x,\qquad |z'|\le32x,\qquad
|\Delta z|,|\Delta z'|\le2^{10}x^3 .
$$
The round minor arcs, affine-depth angular arcs, and depth-then-angular broken paths satisfy these bounds by their endpoint bounds and short-arc interpolation. The spherical connection in this chart is $[\tfrac12 z\times z']+B(z)z'$ with $\|B(z)\|\le2^{10}|z|^2$ and $\|DB(z)\|\le2^{12}|z|$. These follow from the exact radial-frame generator and the first and second derivative bounds of $g$, using $g(0)=0,Dg(0)=I$. For the two generators the integrated norms are at most $2^{14}x^2$, their integrated difference at most $2^{21}x^4$, and the paired contribution of $B$ at most $2^{36}x^5$. Duhamel's identity and orthogonality show that the difference of the two return matrices differs from $[\Delta\mathcal A]$ by at most $2^{38}x^5$. In fact the contribution beyond the integrated generator difference is bounded by twice the maximum integrated norm times the integrated difference. For the axial half-gap one applies the linear functional $M\mapsto \tfrac12\operatorname{vee}(M-M^{\mathsf T})\cdot n_0$, of norm at most one.

The corresponding Euclidean polygons can be used for the paired vector areas with error at most $2^{40}x^5$. Here each curve segment is compared to its straight chart chord. For a spherical short arc of span $L\le16x$, its sine interpolation coefficient $\sin(tL)/\sin L$ differs from $t$ in $C^1$ norm by at most $4L^2$, with $L$ derivative at most $8L$. Projecting to $Y$ gives the angular interpolation bound. Projecting a round arc to $v$ and then applying $Z$ gives the round interpolation bound. For both, the chord deviations $\xi$ obey $\|\xi\|_{C^1}\le2^{18}x^2$ and $\|\Delta\xi\|_{C^1}\le2^{24}x^4$. For the latter round estimate, the part from $Z$ of a straight $v$ chord has second derivative $D^2 Z(v)[v',v']$. The derivative bounds above, $|v'|\le8x$ and the paired change $|\Delta v|,|\Delta v'|\le 4x^3$ bound its paired change by $2^{16}x^4$. Integrating with zero endpoint values controls the $C^1$ norm. The remaining part from sine interpolation is bounded by $2^{23}x^5$ in paired $C^1$ norm, using the sine coefficient and its $L$ derivative in the product and chain rules. For a chord $\ell$ the area change from its zero-endpoint perturbation is $\int \xi\times\ell'+\tfrac12\int\xi\times\xi'$. Subtracting across the pair on the at most eight intervals gives the claimed bound.

#### Shallow bounds and deep strip bounds

For shallow endpoints a radial and angular competitor has length at most $24x^3$. Thus every minimizer stays within $32x^3$ of depth $x^2/2$. Its radius ratio is at most $1+2^{10}x$. In unit affine parameters the Clairaut relation bounds the angular rate by $\Phi(1\pm2^{12}x)$, with the minus sign giving a lower bound. Its depth acceleration is bounded by $2^{12}x^4$. Relative to the angular fraction parameter its departure from linear depth is at most $2^{17}x^4$, by integrating the acceleration and using the angular fraction displacement at most $2^{12}x$ and endpoint depth difference at most $8x^3$. Hence every strip against its affine-depth angular arc has area at most $2^{21}x^5$. Comparing both affine-depth reference returns and both round returns through the same straight chart polygons bounds the paired transport error by $2^{44}x^5$. The round half-gap is $s_1s_2s_3/\sqrt{1-H^2}$, which differs from $x^4$ by at most $2^{10}x^6$ from the endpoint bounds and $1-H=2(x^2+y^2)$.

For the deep long legs a depth turn would require angular span at least $\arccos(F(b)/F(D_*))$. This follows by integrating the unit-speed Clairaut equation on the arm to depth $D_*$ using $F'\le1$. Since $F(b)/F(D_*)\le4x$, the bound exceeds $16x$ in the specified range. Each long leg is monotone. With $k,p_k$ as above, write $L_*=\log(8/x)$. Here $D_*/b\le8/x$, $\partial_k\Phi\ge1/4$, $k\le64x$, and $p_k(t)\le5/t^2$ on the leg. The derivatives of angular span and strip area satisfy
$$
|\partial_{D_*}\Phi|\le5kb/D_*^2,\qquad
|\partial_k S|\le10b L_*,\qquad
|\partial_{D_*}S|\le5kb/D_* .
$$
For these bounds differentiate the positive integrals, use $F(t)\ge t/2$, $F(t)\le t$, $f(t)\le1$, and $p_k+ k\partial_k p_k\le 10/t^2$. The paired endpoint span change is at most $16x^3$ by angular projection, and the deep endpoint change is at most $2^{10}x^5$. Hence $|\Delta k|\le2^{10}x^3$, each strip is at most $320 x^3L_*$, and the paired strip angle difference is at most $2^{15}x^5L_*$. The paired strip-axis change is at most $2^8x^2$, by normalization of the two angular cross products of norm $\sin\Phi\ge x/4$. The relative strip rotations in the common terminal tangent space therefore differ by at most $2^{21}x^5L_*$. The middle leg stays within $64x^4$ of depth $D$ by its angular competitor and short radial step. Its strip against the broken path has area at most $2^{12}x^7$. The initial and closing legs are common. Their strip rotations differ from the identity by at most $2^{11}x^3L_*$. Multiplying the edge transports in the radial frames and subtracting across the pair gives paired error at most $2^{32}x^5L_*$. For example, when a relative strip rotation multiplies a differing reference edge, its common part contributes at most its norm-distance to the identity times the reference-edge difference. The latter is at most $2^{15}x^3$ by the aligned chart bounds and Duhamel's identity.

The two deep broken polygons have paired projection on $-e_2$ equal to $(D-b)(Y_{2,3}-Y'_{2,3})$. The middle angular part is at the depth $D$ of the fixed first joint, and the changed long segment's angular part is at the common shallow depth $b$. Reversing the sign of the third component reverses this planar contribution. Endpoint bounds give $2x^4$ with error at most $2^{16}x^5$. Using the transported departure direction in place of $-e_2$ changes this by at most $2^{31}x^5$. Combining the polygon, connection, and strip bounds gives error at most $2^{50}x^5L_*$ in the deep half-gap. The same bound covers the shallow half-gap error. On $0<x\le2^{-64}$, $x\log(8/x)\le67\cdot 2^{-64}$, so the relative error is less than $1/2$. Finally $1/(8\gamma)<x<1/(4\gamma)$ for the shared cubic Cayley calibration gives the stated separation bound.

The same finite estimates give a two-sided bound for the full native panel. Let $E_{\rm panel}$ denote its smallest common-report radius with independent rolls. Then $E_{142}\le E_{\rm panel}\le20x^4$. For the upper bound use the same radial frame at departure for both lifts. In the shallow case the signed round Spin difference has norm $2t/\sqrt{1+t^2}$, from the reflected two-triangle factorization. The endpoint bounds give $t\le x^4$. Thus the round matrix difference is at most $4x^4$, and the paired matrix error adds at most $2^{44}x^5$. In the deep case the two broken polygons have full paired vector area within $2^{20}x^5$ of $x^4(e_1-2e_2)$. Its $e_1$ component follows by projecting the changed angular triangle, whose paired area is $\tfrac12(Y_2-Y'_2)\wedge(Y_3-Y_1)$. Its $e_3$ component comes from the same depth-angular strip as the $e_2$ component, with transverse displacement in the second template coordinate of order at most $2^{12}x^4$. The matrix bounds above give deep matrix difference at most $\sqrt5\,x^4+2^{50}x^5L_*$. Both matrix differences are bounded by $5x^4$. The individual returns are close to the identity by the reference-path and strip estimates, so their positive lifts have positive mutual dot product. For such unit lifts the Spin chord is at most the rotation-matrix operator distance, by the double-angle formula for a relative rotation. A raw gate trace has Lipschitz constant at most eight in the Spin chord by its two unit scalar factors. Taking each trace midpoint gives radius at most $20x^4$. At the shared Cayley clock this gives the explicit upper bound $5\gamma^{-4}/64$. [Archived finite tip replay](https://github.com/the-omega-institute/trureturing-experiments/blob/1332966422f643e837160a629556ffc0057374a6/experiments/ch39-omega-research/replay/native-reflected-tip-finite.py)

#### Explicit bounds used in the tip comparison

For the forward chart put $S=1-\sqrt{1-|v|^2}+m\cdot v$ and $d=d(S)$. On $|v|\le1/32$ one has $|S|\le1/16$. The first three derivatives of $S$ have norms at most $2,4,16$. For example, writing $a=\sqrt{1-|v|^2}$, their respective bounds are $1+|v|/a$, $a^{-1}+|v|^2a^{-3}$, and $3|v|a^{-3}+3|v|^3a^{-5}$. On $|S|\le1/16$ the arcsine argument $c(1-S)$ has squared magnitude at most $289/512$, and the first three derivatives of $d(S)=\pi/4-\arcsin(c(1-S))$ are at most $2,4,32$ in magnitude. The chain rule gives $\|Dd\|,\|D^2d\|,\|D^3d\|\le4,24,384$ in $v$ coordinates, and $|d|\le1/8$. For $j(d)=1/f(d)$, the scalar derivative bounds $4,20,256$ follow from $|\sec(\pi/4-d)|,|\tan(\pi/4-d)|\le2$ and differentiation of the secant. Thus the derivatives of $j(d(v))$ are at most $16,416,23680$. Since $Z(v)=dm+cP_Uv\,j(d(v))$,
$$
\|D^2Z\|\le24+2(16)+416/32=69,\qquad
\|D^3Z\|\le384+3(416)+23680/32=2372.
$$
For the inverse in $z=dm+Y$ put $h(Y)=\sqrt{1-2|Y|^2}$. Then
$$
g(z)=c m\bigl(f(d)h(Y)-\sin(\pi/4-d)\bigr)+f(d)Y/c .
$$
On $|z|\le1/32$ one has $\|Dh\|\le1,\ \|D^2h\|\le4$, using $h\ge\sqrt{511/512}$. The trigonometric factors and their first two derivatives are bounded by one. Applying the product rule gives $\|D^2g\|\le1+2+4+1+\sqrt2(2+1/32)<12$.

On a shortest shallow leg use the constant-speed parameter $\lambda\in[0,1]$. Clairaut gives $F(d)^2\,d\phi/d\lambda$ constant. A nonzero angular span $\Phi$ thus gives angular rate between $\Phi/(1+2^{10}x)^2$ and $\Phi(1+2^{10}x)^2$ by comparing the minimum and maximum values of $F$. The zero angular span case is radial. The geodesic equation gives
$$
\left|\frac{d^2d}{d\lambda^2}\right|=F(d)|F'(d)|\left|\frac{d\phi}{d\lambda}\right|^2
\le x^2(16x)^2(1+2^{10}x)^4\le2^{12}x^4 .
$$
The linear interpolant in $\lambda$ differs from $d$ by at most one eighth of the acceleration bound. The angular fraction $u=(\phi-\phi(0))/\Phi$ differs from $\lambda$ by at most $2^{12}x$, by integrating the bounds on the angular rate. Replacing $\lambda$ by $u$ in the interpolant costs at most $8x^3\cdot2^{12}x$. Together these terms give the stated $2^{17}x^4$ strip width.

On a deep monotone leg with endpoints of depths $b,D_*$, put $k=J/F(b)$, where $J$ is the angular momentum in unit speed. Define
$$
p_k(u)=\frac{1}{F(u)^2\sqrt{1-k^2F(b)^2/F(u)^2}},
\qquad
A_b(u)=\int_b^u f(t)\,dt.
$$
The exact span and strip area are $\Phi=kF(b)\int_b^{D_*}p_k(u)\,du$ and $S=kF(b)\int_b^{D_*}p_k(u)A_b(u)\,du$. From $u/2\le F(u)\le u$ and $D_*\ge2b$,
$$
F(b)\int_b^{D_*}p_k(u)\,du\ge (b/2)(1/b-1/D_*)\ge1/4 .
$$
Hence the span bound $\Phi\le16x$ gives $k\le64x$. Also $p_k\le5/u^2$, $0\le A_b(u)\le u$, and
$$
p_k+k\partial_kp_k=\frac{1}{F(u)^2(1-k^2F(b)^2/F(u)^2)^{3/2}}
\le 10/u^2 .
$$
It is at least $u^{-2}$. Differentiation gives $\partial_k\Phi\ge1/4$, $|\partial_{D_*}\Phi|\le5kb/D_*^2$, $|\partial_k S|\le10b\log(D_*/b)$ and $|\partial_{D_*}S|\le5kb/D_*$. These bounds hold uniformly on the rectangle between the two $k$ values and the two depths $D_*$ with the common $b$.

For the paired broken polygons in the deep chart put $\Delta Y=Y_2-Y_2'$. Their exact vector-area difference is
$$
(D-b)e_1\times\Delta Y+\tfrac12\Delta Y\times(Y_3-Y_1).
$$
The first term follows by integrating depth times the angular displacement at $D$ and at $b$. The second is the change in the oriented angular polygon. From the endpoint bounds, $\Delta Y=2x^3e_3+O(2^{12}x^4)$ and $D-b=x+O(2^{10}x^2)$. Also $|Y_3-Y_1+xe_2|\le2^{11}x^2$ by the explicit template and $|Z(v)-v|\le64|v|^2$. Expanding the two products gives leading vector $x^4(e_1-2e_2)$ and total error below $2^{20}x^5$ using $D-b\le2x$ and $|\Delta Y|\le3x^3$.

### Finite attainment by the axial row

[Archived exact panel certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/0cc03623a1837bf8eb0885b2c42e812fb510b359/experiments/ch39-omega-research/replay/native-reflected-tip-exact-panel.py)

For the shortest induced paths in the finite tip estimate, the full raw-panel radius equals $E_{142}$ throughout $0<x\le 2^{-64}$, for each of the three mountings and every choice of shortest segments with common closure. The raw prefix through index 141 has strictly smaller radius.

Here the common-report radius is the smallest error permitting the same report for some roll of each route. If $T_i(\alpha_i)$ is the raw trace vector of route $i$ at its roll angle $\alpha_i$, then
$$
E_{\rm panel}
=\inf_{\alpha_1,\alpha_2,y}\max_{i=1,2}\|y-T_i(\alpha_i)\|_\infty
=\tfrac12\min_{\alpha_1,\alpha_2}\|T_1(\alpha_1)-T_2(\alpha_2)\|_\infty .
$$
The second expression follows by taking the midpoint for each fixed pair of rolls. Errors below this radius distinguish every pair of independent rolls. Attainment uses one pair of rolls and one midpoint. For example, at a shallow tip the transverse weighted radii below are at least $x^2/32$ for each route. Opposite first-axis rolls give a raw half-gap of at least $x^2/8$ at the doubled horizontal row 22.

For a return $R$ define $A(R)=\operatorname{vee}((R-R^{\mathsf T})/2)=2wv$. The map $A$ has operator norm one from the matrix operator norm to the Euclidean norm. Set $W=A(R)/2$, $W'=A(R')/2$, $d_0=|(W-W')\cdot n_0|$, and $\delta=|\|P W\|-\|P W'\||$, where $P=I-n_0n_0^{\mathsf T}$. Then $E_{142}=2d_0$. Roll both transverse vectors onto the same positive first axis. The aligned difference has transverse components $(\pm\delta,0)$.

The gate enumeration gives three possibilities for the odd row $b$. If $|b_3|=2$, it is the pure axial row and its even part vanishes because one factor is purely real and the other purely axial. Its raw half-gap is exactly $2d_0$. If $|b_3|=1$, the raw half-gap from the odd part is at most $d_0+\delta$. If $b_3=0$, it is at most $2\delta$. For unit gate factors $(a_0,a)$ and $(b_0,b_v)$, the even part is $4a_0b_0w^2+4(a\cdot v)(b_v\cdot v)$. Its half-difference across the aligned lifts is at most $8\rho\|v-v'\|$, with $\rho=\max(\|v\|,\|v'\|)$. This uses $|w^2-w'^2|\le2\rho\|v-v'\|$, and the same bound for the quadratic product of coordinates.

The reference transport at either tip is within $2^{14}x^2$ of the identity. In the shallow case the four individual strips add at most $8\cdot 2^{21}x^5$. In the deep case the two common strips, the changed outer strip and the middle strip add at most $2^{13}x^3L_*$, where $L_*=\log(8/x)$. Thus $\|R-I\|,\|R'-I\|\le2^{15}x^2$ and $\rho\le2^{14}x^2$. Before rolling, the finite paired matrix bound gives $\|v-v'\|\le5x^4$ by the bound on the chord between the positive Spin lifts. The two roll choices that align the transverse vectors minimize their Euclidean separation and can only decrease this bound. The even contribution is consequently at most $40\cdot 2^{14}x^6<x^4/64$.

At the deep tip, set $J=e_1-2e_2$. The paired estimate gives $\|(A(R)-A(R'))-x^4J\|\le2^{50}x^5L_*$, since skew projection has norm one. Put $n_*=-e_2$, so $|J\cdot n_*|=2$ and $\|(I-n_*n_*^{\mathsf T})J\|=1$. Both replacing $n_*$ in the axial projection and replacing its orthogonal projector cost at most $2\|J\|\|n_0-n_*\|\,x^4$. The sum of this error and $2^{50}x^5L_*$ is at most $x^4/64$ on the stated interval. Hence $d_0\ge63x^4/64$ and $\delta\le33x^4/64$. The latter follows from the reverse triangle inequality for $\|P W\|-\|P W'\|$.

At a shallow tip write $U=P A(R)$, $U'=P A(R')$, and $U_*,U_*'$ for the corresponding round values. The round transverse norms agree, since the scalars agree and the two axial components have opposite signs. The first and last endpoint chord lengths give $s_1,s_3\in[x,5x]$, and the middle also has $s_2\le5x$. These follow from the leading endpoint differences $x(e_1-e_2)$, $x(-e_1-e_2)$ for the outer chords up to reversal or reflection, with endpoint errors bounded by $2^{12}x^3$ in the ambient chord comparison. Consequently $r\ge x^2/4$, $r\le50x^2$, $t\le25x^2$, and $N^2\le4$. The round transverse component along the transported common triangle axis gives $\|U_*\|,\|U_*'\|\ge2r/N^2\ge x^2/8$. The round Spin formula gives $\|U_*\|,\|U_*'\|\le128x^2$.

For each shallow route separately, the affine-depth reference arcs and round arcs differ in the chart by at most $2^{19}x^2$ in position and derivative from their common straight chords and the stated chord-deviation estimates. Along either reference $\|z\|\le16x$, $\|z'\|\le32x$, and the connection remainder has bounds $2^{10}\|z\|^2$ and $2^{12}\|z\|$ for its value and derivative. The integrated generator difference is at most $2^{29}x^3$ by the product rule over at most eight intervals. Duhamel's identity and the small shallow strips give $\|U-U_*\|,\|U'-U_*'\|\le2^{30}x^3$. In particular each actual transverse norm is at least $x^2/16$ and $\|U+U'\|\le2^9x^2$. The paired comparison gives $\|(U-U')-(U_*-U_*')\|\le2^{44}x^5$, and $\|U_*-U_*'\|\le4x^4$. Subtracting the two round squared norms yields
$$
\bigl|\|U\|^2-\|U'\|^2\bigr|
\le 2^9 x^2\,2^{44}x^5+2^{31}x^3\,4x^4
<2^{54}x^7 .
$$
Divide by $\|U\|+\|U'\|\ge x^2/8$ and by two, since $W=A(R)/2$. This gives $\delta\le2^{56}x^5\le x^4/256$, while the finite shallow bound gives $d_0\ge x^4/4$.

In both cases $d_0+\delta+x^4/64<2d_0$ and $2\delta+x^4/64<2d_0$. Thus every raw row of smaller axial coefficient has half-gap strictly below $E_{142}$ for the same two rolls. A componentwise midpoint attains $E_{142}$ for the whole panel, and row 142 gives the matching lower bound for every roll. The recorded first occurrence of an axial coefficient of magnitude two also gives strict separation between the full-panel and the prefix-through-141 radii.

At the shared actual-zero clock with $\gamma\ge2^{64}$, the finite axial bounds give $2^{-13}\gamma^{-4}\le E_{\rm panel}\le (5/512)\gamma^{-4}$.

### Preserving the clock of every forward leg

The fixed-endpoint fits preserving each individual forward overlap admit a circle of middle vertices. In the frame at $q_1$ it is
$$
q_2(\theta)=c_2q_1+\frac{c_3s_2^2}{D}u+\frac{s_2s_3}{D}(\cos\theta\,n+\sin\theta\,e_o).
$$
The circle fixes $q_0,q_1,q_3$, the three values $c_i$, and $H$. Thus it preserves each logarithmic leg clock and their sum. The second round joint remains exactly right since $q_1\cdot q_3=c_2c_3$. At the first joint the round cosine becomes $(s_3/D)\sin\theta$. The oriented four-volume becomes $\mathcal V\cos\theta$. The two full Gram configurations occur at $\theta=0,\pi$. This gives one continuously variable round joint with the same reset records as the configurations having both round joints exact.

At each of the two previous quartic waist witnesses the first induced cosine reverses sign somewhere on this circle within vertex displacement $O(x^{s+4})$. To see this, the metric logarithm of the fitted middle endpoint at $q_1$ is analytic and its derivative in that endpoint tends to the identity in common tangent coordinates. The outer logarithm divided by $x$ converges to $\sqrt2 E_o$, where $E_o=\lim_{x\to0}e_o$. For $\theta=O(x^4)$ the derivative of $q_2(\theta)$, divided by $x^s$, converges to $bE_o$ with $b=\lim_{x\to0}s_2s_3/(Dx^s)>0$. In the normalized induced metric $g_\eta$, the derivative of the first affine dot, divided by $x^{s+1}$, therefore tends to $B=\sqrt2 b\,g_\eta(E_o,E_o)>0$. The convergence is uniform for bounded $\theta/x^4$. The initial dot has leading term $-A x^{s+5}$ with $A>0$ from the two waist computations. At $\theta=d x^4$ with fixed $d>A/B$, integration changes this to $(Bd-A)x^{s+5}+o(x^{s+5})>0$. The trace midpoint costs $O(x^{s+4})$. The unrestricted sign-stability bound gives the matching lower order on this circle, so the optimal uniform noise powers with the three individual reset clocks imposed are still $\gamma^{-5}$ and $\gamma^{-7}$ on the comparable and cubic-middle branches.

### Reconstructing the circle from two return readings

Rotating the middle vertex about $u$ rotates the first triangle's Spin axis to $\sigma(\cos\theta\,e_o-\sin\theta\,n)$ and leaves its half excess unchanged. The second triangle is fixed. The round lift at $q_1$ has scalar and vector parts
$$
w_\theta=(1+rt\sin\theta)/N,\qquad
v_\theta=\sigma[t\cos\theta\,e_o+(r-t\sin\theta)n-rt\cos\theta\,u]/N .
$$
Let $I$ be the identity row's raw trace at positive zero 193 and let $A$ be the signed odd readout at zero 142, both taken at departure with the same axis convention as the signed volume formula. Then, writing $E=s_1s_2s_3/\sqrt{1-H^2}$,
$$
I=4(1+rt\sin\theta)^2/N^2,\qquad
A=-\sigma E\cos\theta(1+rt\sin\theta).
$$
The three leg clocks determine $t,r,N,E$. Since $w_\theta>0$, the identity trace gives $w_\theta=\sqrt I/2$, and the two reports recover
$$
\sin\theta=\frac{Nw_\theta-1}{rt},\qquad
\sigma\cos\theta=-\frac{A}{E Nw_\theta}.
$$
Thus the return trace decides whether the first joint is round right, and the axial row on the right-joint fibre distinguishes the two opposite orientations. The actual-zero identity gate is the same one used for the positive vertex lift. [Archived identity-row certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/bffac6586d18280f7d9f950357a144148fd33f66/experiments/ch39-omega-research/replay/native-approximation-gap.py)

For these two gates, the precise raw common-report radius between any two points on the circle is half the maximum of the identity and signed axial differences. The pure axial gate's forward and inverse traces are opposite and the identity trace repeats. Near $\theta=0$ this radius is comparable to $\max(rt|\theta|,E\theta^2)$ with uniform constants on the short branches. Indeed the identity change is comparable to $rt|\theta|$. The axial change is $E|(1-\cos\theta)-rt\sin\theta\cos\theta|$. The possible cancellation term is bounded by $Ert|\theta|$, already controlled by the identity reading. In particular the small sign-changing perturbations at $\theta$ of order $x^4$ have a two-gate round-return radius of order $x^{s+7}$, The registered vertex radius on these same perturbations has order $x^{s+4}$. [Archived exact Spin replay](https://github.com/the-omega-institute/trureturing-experiments/blob/87bb284bb6ad90e3b8af1b513d0192c4cf387424/experiments/ch39-omega-research/replay/native-reflected-round-holonomy.py)

### An averaged trace that distinguishes one and two right joins

[Archived zero-prefix and rank replay](https://github.com/the-omega-institute/trureturing-experiments/blob/0cc03623a1837bf8eb0885b2c42e812fb510b359/experiments/ch39-omega-research/replay/native-round-joint-square.py)

On the fixed three-clock round circle, keep the departure axis registered and allow each route its own roll about this axis. Let $Q$ be the cosine of the first join, so $Q=(s_3/D)\sin\theta$. The second join is right on the circle. Write the Spin coordinates as $(w,X,Y,Z)$ with $Z$ along the departure axis. The signed axial readout is $4wZ$, and the two-triangle formula above gives
$$
Z=-\sigma\,\frac{EN}{4}\cos\theta .
$$
At the 54th positive zero the twelve prime-phase signs are $(-,-,-,-,-,-,+,-,-,+,-,-)$. In the two-beat gate both quaternion factors are $-k$, where $k$ is the third imaginary unit. The raw trace for either traversal is $B=4Z^2$. It is independent of the roll, and for any probability law of routes and rolls at the common three-clock calibration,
$$
B_*-\mathbb E[B]
= \frac{E^2N^2D^2}{4s_3^2}\,\mathbb E[Q^2],
\qquad B_*=\frac{E^2N^2}{4}.
$$
Hence the mean equals $B_*$ exactly when both joins are right almost surely. If at least a fraction $\eta$ of the population has $|Q|\ge\delta$, where $0<\delta\le s_3/D$, the gap is at least $\eta E^2N^2D^2\delta^2/(4s_3^2)$. When the admissible circle includes a route at the clearance boundary, a population with that fraction on the boundary and the rest with both joins right attains the gap. The sharp common-report radius for this one mean is half the gap.

At a shared Cayley clock given by an actual ordinate $\gamma$, the coefficient of $\mathbb E[Q^2]$ is asymptotic to $(3/2048)\gamma^{-4}$ on the comparable branch and $2^{-18}\gamma^{-8}$ on the cubic-middle branch. Indeed $N\to1$. The respective limits of $D^2/s_3^2$ are $3$ and $1$, and the previously derived asymptotics for $E$ are $(\sqrt2/32)\gamma^{-2}$ and $\gamma^{-4}/256$.

Write $T_i^\pm$ for the forward and inverse raw traces at the $i$th positive zero. The same observable is available in earlier prefixes. The exact identities, which also hold after taking expectations, are
$$
4Z^2=2+T_3^+-T_4^+-T_4^-,
\qquad
4Z^2=2-T_2^++T_3^+-T_4^+-T_6^+-T_8^+ .
$$
For example $T_3^+=4XY$ and $(T_4^++T_4^-)/2=w^2+(X+Y)^2-Z^2$. The first formula follows by subtracting $2XY$ and using the Spin norm identity. With per-mean absolute error at most $\varepsilon$, these two formulas have absolute error at most $3\varepsilon$ and $5\varepsilon$, respectively.

The first successful prefix is 4 with both traversals and 8 with forward traces alone. The first successful single index is 54 even if both traversals at that index are allowed. For the lower bounds assume both two-right configurations and nearby points of the circle are admissible. At the two-right configurations $w=1/N$, $Z=\pm EN/4$, and $(X,Y)$ runs around a circle of fixed positive radius. Positivity of that radius follows, for example, from the common transverse component $r/N$ of the two-triangle lift. A homogeneous quadratic in these four coordinates is constant on these two circles exactly when its coefficients of $wX,wY,wZ,XY,XZ,YZ$ vanish and its $X^2,Y^2$ coefficients agree. This follows by taking the constant, first and second angular Fourier coefficients at each sign of $Z$.

Use the seven coefficient conditions as a linear map on the span of the measured quadratic rows. The restriction of that map is injective for the first seven forward rows and for both traversals of the first three rows. The integer computation gives determinant $2^{24}$ for the seven forward rows when their traces are multiplied by four. The six rows from the first three paired exposures have rank five both before and after applying the conditions. Injectivity implies that the right-route report vectors affinely span the whole linear image of the quadratic row matrix. Choose an affine basis from those report vectors and take its barycenter. Move each of the finitely many representatives a sufficiently small distance off its two-right point while keeping its roll continuous. The perturbed simplex remains full-dimensional in the same linear image, and continuity of barycentric coordinates gives positive weights expressing the original barycenter in the perturbed simplex. This gives identical means for a population wholly with two right joins and one wholly with a single right join, even for nonlinear decisions on the observed means.

For one index before 54 the same rank argument works for both traversals except at indices $5,12,18,19,20,26,47$. At these indices the even part is a multiple of $w^2$ and the odd part vanishes after averaging over opposite signs of $Z$ and a half-turn of the transverse roll. Put $a=rt$ and choose a sufficiently small $s>0$. Mix the $\sin\theta=s$ and $\sin\theta=-s$ groups with weights $(2-as)/4$ and $(2+as)/4$. Their mean of $(1+a\sin\theta)^2$ is one, so their mean of $w^2$ matches the two-right value. Balancing the signs and rolls in each group gives an exact collision also at these seven indices. The signs, rank tests and contrast identities use finite Arb intervals and exact integer arithmetic.

### The round trace at a first induced right join

At each of the two quartic waist witnesses, write the first induced tangent dot at $\theta=0$ as $-a_0 x^{s+5}+o(x^{s+5})$, with $s=1$ on the comparable branch and $s=3$ on the cubic-middle branch. Write its derivative in $\theta$ as $b_0 x^{s+1}+o(x^{s+1})$, uniformly in bounded intervals of $\theta/x^4$, as in the fixed-clock comparison above. Both constants are positive. Integrating the derivative on this scale gives the uniform limit $-a_0+b_0(\theta/x^4)$ for the dot divided by $x^{s+5}$. On any fixed scaled interval whose interior contains $a_0/b_0$, the dot has a unique zero for every sufficiently small positive $x$. This follows from the endpoint signs and the positive derivative. Its location is
$$
\theta_{\mathrm{ind}}=\frac{a_0}{b_0}x^4+o(x^4).
$$
At that route the deficit of the round trace $4Z^2$ from its round-right value is asymptotic to $(a_0/b_0)^2 x^{12}/2$ on the comparable branch and $(a_0/b_0)^2 x^{16}/4$ on the cubic-middle branch. This follows from $B_*-4Z^2=(E^2N^2/4)\sin^2\theta$ and the branch asymptotics for $E$. These estimates quantify the correction required to use a round return to locate the first right join in the induced metric.

### One and two induced right joins with the same endpoint normals and leg clocks

[Archived geodesic shooting replay](https://github.com/the-omega-institute/trureturing-experiments/blob/6e9f3f7512bbe1ff464de55ea9726bd8cf32fb79/experiments/ch39-omega-research/replay/cubic-clock-fibre-intrinsic-joins.py)

Fix the cubic-middle template at a waist seed with height functional $h(v)=e_1\cdot v$ in the normal chart at $e_0$. Write the signed small parameter as $x$. The spatial coordinates of the four normals are
$$
(z,x,y),\quad (x,y,z),\quad (x,-y,-z),\quad (z,-x,-y),
\qquad y=x^5/4+O(x^7),\quad z=-x^3/2+O(x^5),
$$
with common scalar coordinate, as in the exact overlap branch. Write $\eta=1-1/\sqrt2$. At the regular waist the normalized induced metric in these tangent coordinates is $G=\operatorname{diag}(1,\eta^2,\eta^2)$.

Keep $q_0,q_3$ fixed. Start with the circle $q_2(\theta)$ above and rotate the two intermediate normals by $R_\lambda$ in the orthogonal complement of $\operatorname{span}(q_0,q_3)$. This complement has an analytic oriented frame $a_x,b_x$ with limits $e_1,e_3$. To construct it, use the normalized sum and signed normalized difference of the two endpoints to project $e_1,e_3$ onto their complement, then orthonormalize. Choose the rotation sign so that $R_\lambda b_x=\sin\lambda\,a_x+\cos\lambda\,b_x$. The complete route is
$$
q_0,\qquad R_\lambda q_1,\qquad R_\lambda q_2(\theta),\qquad q_3 .
$$
Its three consecutive overlaps and its endpoint overlap are exactly the template's. Its second round join remains right. The resulting shortest induced legs are unique and analytic in their endpoints in a convex normal neighborhood of the regular seed.

Let $D_1,D_2$ denote the induced tangent dots of the two outgoing shortest legs at each join, with affine parameter interval $[0,1]$. Use the constant rescaling in which the waist metric is $G$. Put $\theta=x^4v$ and $\lambda=x^4u$. The two dots divided by $x^8$ extend analytically to $x=0$ with limits
$$
\binom{-A+(1+\eta^2)v/\sqrt2-(1-\eta^2)u}
      {-A-(1-\eta^2)v/\sqrt2+(1-\eta^2)u},
\qquad A=\frac{\eta(1-\eta)}2 .
$$
Here is the expansion for both rows. At $\theta=0$ the rotated route still has two exact round right joins. The change in the middle leg's latitude increment from the first join equals $ux^7+o(x^7)$ because $q_2-q_1=x^3e_3+o(x^3)$ in the chart and the generator sends $e_3$ to $e_1$ at the limit. The increment has the opposite sign at the second join. The outer radial rates are $-x+o(x)$ at both joins and the middle angular span is $x^3(1+o(1))$. The latitude geodesic equation with $f_\kappa=\kappa+\cos\lambda_{\mathrm{lat}}-1$ gives middle initial latitude rates $(\pm u+\kappa/2)x^7+o(x^7)$ in the round and induced metrics $\kappa=1,\eta$. Indeed the acceleration is $-\kappa x^7(1+o(1))$ uniformly on the middle interval, so the initial rate is the increment plus $\kappa x^7/2+o(x^7)$. The angular headings are the same in both metrics. Eliminate their dot using round rightness and the physical-to-round angular multiplier $\eta^2+o(1)$. This gives $-A\mp(1-\eta^2)u$ for the leading induced dots at $\theta=0$.

To compute the $\theta$ terms, the circle derivative in tangent coordinates is $x^3(-e_1+e_2)/\sqrt2+o(x^3)$ uniformly for bounded $u,v$. The two outer log vectors divided by $x$ tend to $-e_1+e_2$ and $-e_1-e_2$. At the first join the varying middle endpoint contributes the circle derivative to its log. At the second join the varying base contributes its negative. The derivative of the second outer log is $O(x^3)$, whose product with the $O(x^3)$ middle log is higher order, and the derivative of the metric there also gives a higher-order term. Using $G$ gives the two displayed coefficients of $v$. These estimates are uniform for bounded $u,v$. All unscaled dots are analytic after substituting the two controls: the normalized chords use the analytic signed square roots from their leading powers of $x$. The uniform $O(x^8)$ bound forces their Taylor coefficients below degree eight to vanish.

The limiting Jacobian in $(v,u)$ has determinant $\sqrt2\,\eta^2(1-\eta^2)>0$. Its zero has
$$
v_0=\frac{1-\eta}{\sqrt2\,\eta},\qquad
u_0=\frac1{2\eta(1+\eta)} .
$$
The analytic implicit function theorem gives controls $(v_*(x),u_*(x))\to(v_0,u_0)$ for which both shortest induced joins are exactly right for all sufficiently small positive $x$. The first round join of this route has cosine $(s_3/D)\sin(x^4v_*(x))\sim v_0x^4$. At the shared actual-zero Cayley calibration, $x\sim1/(4\gamma)$, so this cosine is asymptotic to $(v_0/256)\gamma^{-4}$.

At fixed $x$ the first induced right equation defines a smooth curve $v=v(x,u)$. Along it the derivative of $D_2/x^8$ in $u$ tends to
$$
\frac{2\eta^2(1-\eta^2)}{1+\eta^2}>0 .
$$
It follows that arbitrarily nearby routes on either side of $u_*(x)$ have exactly one induced right join, with opposite signs at the second join. All these routes have the same endpoint normals and the same three normal leg clocks as the doubly right route. At the original mounting $u=0$, the root near $\theta=x^4 A\sqrt2/(1+\eta^2)$ has an obtuse second induced join. The construction uses continuous adjustments of the intermediate normals inside the regular belt.

Keeping the entire signed round Gram matrix gives a local obstruction at this waist. The original template spans four dimensions for $x>0$. Every fit with that matrix and the two fixed endpoints is obtained by an orthogonal map of their complementary plane. Near the identity these maps are the rotations $R_\lambda$ defined above. The difference $(D_1-D_2)/x^4$ extends analytically for independent $\lambda$ near zero. Its value at $x=0$ is $-2(1-\eta^2)\cos\lambda\sin\lambda$. In fact the leading outer and middle chords are round-orthogonal and the only contribution comes from the anisotropic height product in $G$. Their rotated height components are $-\cos\lambda$ at each outer leg, and $\sin\lambda,-\sin\lambda$ at the two ends of the middle leg. At $\lambda=0$ the reversal isometry $(e_0,e_1,e_2,e_3)\mapsto(e_0,e_1,-e_2,-e_3)$ gives $D_1=D_2$ exactly. The nonzero derivative in $\lambda$ isolates this equality uniformly in a neighborhood of zero for all sufficiently small $x$. There each dot equals $-Ax^8+o(x^8)$. Thus both induced right joins require leaving the original round Gram matrix within this neighborhood.

The companion replay checks the limiting determinant and the derivative on the first-right curve symbolically. Shooting the actual geodesics at $x=0.14,0.10,0.07$ independently exhibits the two roots and both second-join signs near the first-right curve.

### Equal total induced length for the once-right and twice-right routes

The same cubic fibre also contains a once-right route and a twice-right route of exactly equal total induced length. Both are built from the unique shortest legs in the regular belt. Their first and final endpoints and all three normal leg clocks agree.

Write $P=\operatorname{span}(q_0,q_3)$ and $\Pi$ for its orthogonal projection. Let $c=c_1=c_3$, $d_{\mathrm{cross}}=cc_2$, and $J_x=s_1s_2s_3/\sqrt{1-d_{\mathrm{cross}}^2}\sim\sqrt2\,x^4$. Use independent controls $\alpha,\beta$ to set
$$
q_0\cdot q_2=d_{\mathrm{cross}}+J_x\alpha,\qquad
q_1\cdot q_3=d_{\mathrm{cross}}+J_x\beta .
$$
Together with $q_0\cdot q_1=q_2\cdot q_3=c$ these prescribe the projections $p_i=\Pi q_i$. Set $r_i=\sqrt{1-|p_i|^2}$. In $P^\perp$ use the oriented unit directions $a_x,b_x$ of the original projected sum and difference of the two interior normals, with signs chosen so $P^\perp q_2-P^\perp q_1$ points toward $b_x$. They are orthogonal since the original perpendicular projections have equal length. Write the two new transverse vectors as
$$
r_1[\cos(\lambda+\phi)a_x-\sin(\lambda+\phi)b_x],
\qquad
r_2[\cos(\lambda-\phi)a_x-\sin(\lambda-\phi)b_x],
$$
where the exact middle overlap determines
$$
\sin^2\phi=\frac{2(1-c_2)-|p_2-p_1|^2-(r_2-r_1)^2}{4r_1r_2}.
$$
Choose the small positive angle at the original route. In the normalized endpoint sum and difference basis, $(p_2-p_1)/x^3\to (0,(\alpha+\beta)/\sqrt2)$ and $(r_2-r_1)/x^3\to-(\alpha-\beta)/\sqrt2$. The projection formulas follow by adding and subtracting the two prescribed endpoint overlaps. For the radius difference use $r_2^2-r_1^2=|p_1|^2-|p_2|^2$, whose leading term is $-\sqrt2(\alpha-\beta)x^4$, and $r_1+r_2\sim 2x$. Each quotient extends analytically after the indicated factors of $x$ are removed. Since $2(1-c_2)/x^6\to1$, the numerator defining $\sin^2\phi$ is $x^6$ times an analytic function with value $1-\alpha^2-\beta^2$ at $x=0$. This is positive for small controls. The denominator is $x^2$ times an analytic function with value 4. Taking the positive analytic square root of their quotient and then the small arcsine shows that $\phi/x^2$ has positive analytic limit $\sqrt{1-\alpha^2-\beta^2}/2$. Also $r_i/x$ has positive analytic limit one. The projected sum and difference frame is analytic after dividing out its leading powers $x,x^3$. This parametrization preserves the endpoints and all consecutive overlaps exactly. The waist reversal isometry swaps the two joins and acts on the controls by $(\alpha,\beta,\lambda)\mapsto(\beta,\alpha,-\lambda)$.

The leading endpoint derivatives in $\alpha$ and $\beta$ move $q_2$ by $x^3(-e_1+e_2)/\sqrt2$ and $q_1$ by $x^3(-e_1-e_2)/\sqrt2$, respectively. To see this, express $p_i$ in the orthonormal frame of $q_0+q_3$ and $q_0-q_3$. Varying one cross overlap changes its affected projection's scalar component by $x^4/\sqrt2+o(x^4)$ and its $e_2$ component by $\pm x^3/\sqrt2+o(x^3)$. The unit norm condition changes the corresponding $r_i$ by $-x^3/\sqrt2+o(x^3)$. At the original route $p_2-p_1=O(x^5)$ and $r_2-r_1=0$, so the displayed equation gives $\partial_\alpha\phi,\partial_\beta\phi=O(x^4)$. Those angular terms contribute only $O(x^5)$ to the two spatial derivatives. Also the derivatives of either vertex in the two overlap controls are uniformly $O(x^3)$ in a neighborhood of the original controls, by the same factored formulas.

Use scaled controls $\alpha=x^4(d+p)$, $\beta=x^4(d-p)$, $\lambda=x^4u$ and put $K=1-\eta^2$ and $R=\sqrt{1+\eta^2}$. The previous tangent-dot expansion and its reversed version give the limiting first dot and dot sum,
$$
D_1/x^8\longrightarrow -A+\sqrt2\,\eta^2 d+\sqrt2\,p-Ku,
\qquad (D_1+D_2)/x^8\longrightarrow -2A+2\sqrt2\,\eta^2d .
$$
At $p=u=0$ the reversal isometry gives $D_1=D_2$ exactly. Hence an analytic $d_*(x)\to A/(\sqrt2\eta^2)$ gives the symmetric twice-right route. Let $L(x;d,p,u)$ be total length in the same normalized induced metric, and set $L_*(x)=L(x;d_*(x),0,0)$.

For each overlap control the first variation of length divided by $x^3$ tends to $-K/(\sqrt2R)$ at the original controls. The outer unit log contributes this value, since its limit at the affected endpoint is $(-e_1\mp e_2)/R$. The middle unit log is along $e_3$ to leading order and has zero pairing with the overlapping control's leading direction. All second derivatives of length involving an overlap control are $O(x^3)$ uniformly for small independent unscaled controls. This follows by differentiating the first variation, where the endpoint derivatives are $O(x^3)$ and each unit log extends analytically after extracting the factor $x$ or $x^3$ of its nonzero log. For the mounting angle alone, $L/x$ has leading term $2\sqrt{1+\eta^2-K\sin^2\lambda}$ at zero overlap controls. It is the sum of the two leading outer lengths in $G$. Thus $\partial_\lambda^2L/x\to-2K/R$ as $x,\alpha,\beta,\lambda\to0$.

By symmetry, at each fixed $d$ the first derivatives of length in the two antisymmetric directions vanish at $p=u=0$. Combining the second-derivative estimates gives
$$
L(x;d,p,u)-L(x;d,0,0)=-\frac K R u^2 x^9+o(x^9),\qquad
\partial_d L/x^7\longrightarrow-\sqrt2 K/R .
$$
These expansions are uniform on bounded scaled controls. Both $D_1/x^8$ and $(L-L_*)/x^7$ extend analytically. Their Jacobian in $(d,u)$ at $x=p=0$ is invertible because the length row is $(-\sqrt2 K/R,0)$ and the first dot has $u$ derivative $-K$. Thus for each sufficiently small fixed $p$ there are exact solutions of $D_1=0$ and $L=L_*$ with $u(x,p)\to u_0(p)=\sqrt2\,p/K$ and
$$
d(x,p)-d_*(x)=-\frac{u_0(p)^2}{\sqrt2}x^2+o(x^2).
$$

At fixed $d$ the dot sum is even under $(p,u)\mapsto(-p,-u)$. At independent unscaled controls both dots are $O(x^4)$ analytically because they pair an $O(x)$ outer log and an $O(x^3)$ middle log. Their second derivatives in independent angular controls are also $O(x^4)$. It follows that varying the antisymmetric scaled controls at fixed $d$ changes the dot sum by $O(x^{12})$. The $d$ displacement above supplies the earlier-order term. Along the equal-length first-right curve the second dot therefore satisfies
$$
D_2=-2\eta^2u_0(p)^2 x^{10}+o(x^{10}).
$$
Every sufficiently small fixed $p\ne0$ gives an obtuse second induced join at all sufficiently small positive $x$. Its cosine is asymptotic to $-2\eta u_0(p)^2 x^6/R$, since the two incident speeds are asymptotic to $Rx$ and $\eta x^3$. At the shared actual-zero Cayley clock its cosine is therefore of order $\gamma^{-6}$. The resulting exact once-right and twice-right routes share total induced length and hence total travel time at a shared constant induced speed. The shooting replay checks the common length and the signed $x^{10}$ coefficient at three positive scales.

### Two triangle traces distinguish the equal-length pair

The two adjacent round triangles $(q_0,q_1,q_2)$ and $(q_3,q_2,q_1)$ have consecutive overlaps $c,c_2$. Their cross overlaps are $cc_2+\delta_+$ and $cc_2+\delta_-$, where $\delta_\pm=J_xx^4(d\pm p)$ on the equal-length family. For a round triangle with cross defect $\delta$, the spherical excess has half-angle tangent with square
$$
r(\delta)=\frac{s_1^2s_2^2-\delta^2}{[(1+c)(1+c_2)+\delta]^2}.
$$
The numerator is its three-vector Gram determinant and the denominator comes from the spherical solid-angle formula. The identity gate at positive zero 193 reads $I(\delta)=4/(1+r(\delta))$ on its round return. This reading is invariant under the mounting roll. Writing $B=(1+c)(1+c_2)$ gives
$$
r'(\delta)=-\frac{2(B\delta+s_1^2s_2^2)}{(B+\delta)^3}.
$$
For sufficiently small $p$ the two defects are positive and the derivative is strictly negative. The two triangle traces are identical on the symmetric twice-right route. On the matched once-right route with fixed $p\ne0$, their difference is
$$
I(\delta_+)-I(\delta_-)
=p(2d_*(0)+1/\sqrt2)x^{16}+o(x^{16}).
$$
Indeed $s_1^2s_2^2\sim2x^8$, $B\to4$, and $\delta_\pm/x^8\to\sqrt2(d_*(0)\pm p)$. The two contributions at order $x^{16}$ come from the defect squared in the numerator and from the linear defect in the denominator. At the shared actual-zero Cayley calibration this signal has order $\gamma^{-16}$. This supplies a round transport observation that distinguishes the once-right and twice-right shortest induced routes of equal travel time.

### One complete round return distinguishes the equal-length routes

[Archived gate and round replay](https://github.com/the-omega-institute/trureturing-experiments/blob/cd2470f15837e4ac477db820d7efd10612c44711/experiments/ch39-omega-research/replay/cubic-clock-fibre-full-round-readout.py)

Close the three-leg Gauss-normal route by the common minor arc from $q_3$ to $q_0$. Keep the departure chord registered and allow independent rolls. For the equal-length cubic pair at any fixed sufficiently small $p\ne0$, write $u_0=\sqrt2\,p/(1-\eta^2)$. The identity row at zero 193 has a common-report radius asymptotic to $u_0^2x^{12}$. For the complete panel of native forward and inverse raw traces the radius is
$$
E_{\mathrm{panel}}\sim \frac{u_0^2}{\sqrt2}\,x^{10}
\sim \frac{u_0^2}{\sqrt2\,4^{10}}\,\gamma^{-10}.
$$
Both statements concern the round return of the normals of the equal-length shortest induced routes.

For the exact round return, put $a=q_0\cdot q_2$, $b=q_1\cdot q_3$, $H=q_0\cdot q_3$, and $M=(1+c_1)(1+c_2)(1+c_3)(1+H)$. In the oriented departure frame its positive Spin lift is $(w,\mathbf v)$ with
$$
w=\frac{1+c_1+c_2+c_3+H+a+b+c_1c_3+c_2H-ab}{2\sqrt M},
\qquad
v_z=-\frac{1+H}{2\sqrt M}\frac{\det(q_1,q_0,q_2,q_3)}{\sqrt{1-H^2}} .
$$
These formulas hold with the two cross overlaps free. To verify them, use a positively oriented quaternion frame with $q_0=1$ and denote the other vertices by $A,B,C$. The left Spin factor along each round leg $q\to r$ is $(1+r\bar q)/\sqrt{2(1+q\cdot r)}$. The right factor in the convention $v\mapsto l v \bar r_{\rm spin}$ is $(1+\bar r q)/\sqrt{2(1+q\cdot r)}$. Their action sends $q$ to $r$ and fixes the orthogonal complement of their plane, so the leg is the round parallel transport in ambient tangent hyperplanes. After closing at 1, the two factors coincide and act by quaternion conjugation. Their common numerator, using the left factors, is
$$
P=(1+\bar C)(1+C\bar B)(1+B\bar A)(1+A).
$$
For its real part, the constant and quartic terms sum to 2, the linear and cubic terms give twice the sum of adjacent overlaps, and the six quadratic terms give $2(a+b+c_1c_3+c_2H-ab)$. For axial projection use $\operatorname{Re}[(\bar C-H)P]$. The unit-quaternion relation gives $(\bar C-H)(1+\bar C)=(1+H)(\bar C-1)$. Expanding the remaining product then leaves $(1+H)\operatorname{Re}(A\bar B C-C\bar B A)=-2(1+H)\det(q_1,q_0,q_2,q_3)$. This proves the axial identity. The symbolic replay checks both quaternion identities on the unit spheres.

In the equal-length construction put $a=cc_2+\delta_+$, $b=cc_2+\delta_-$, $\delta_\pm=J_xx^4(d\pm p)$. The symmetric twice-right route has $p=0,d=d_*(x)$. The denominator above stays fixed, and the numerator difference is
$$
2(1-cc_2)J_xx^4[d-d_*(x)]
-(J_xx^4)^2[d^2-p^2-d_*(x)^2].
$$
Here $1-cc_2\sim x^2$, $J_x\sim\sqrt2x^4$, and $d-d_*=-u_0^2x^2/\sqrt2+o(x^2)$. Thus $w_{\rm once}-w_{\rm twice}\sim-u_0^2x^{12}/4$, and the identity trace difference is asymptotic to $-2u_0^2x^{12}$. This scalar separation holds for all sufficiently small nonzero $p$ uniformly as $x\to0$. Indeed symmetry makes the first derivatives of $L$ in the antisymmetric controls vanish at $p=u=0$, so $\partial_p d(x,0)=0$ on the equal-length, first-right curve. Analyticity gives a factor $p^2$ in $d-d_*$. The uniform $O(x^2)$ estimate for the same difference gives the factor $x^2$ as well. Applying the exact scalar formula, the trace gap divided by $p^2x^{12}$ extends analytically with value $-4/(1-\eta^2)^2$ at the origin.

To determine the transverse gap, the signed axial difference is $O(x^{12})$. Let $p_i$ and $r_i$ be the endpoint-plane projections and perpendicular radii in the equal-length construction. In the endpoint sum and difference basis the coordinates of $p_2-p_1$ are
$$
\frac{a-b}{\sqrt{2(1+H)}},\qquad \frac{a+b-2c}{\sqrt{2(1-H)}} .
$$
Relative to the symmetric route, $a-b=O(x^8)$ and the sum $a+b$ changes by $O(x^{10})$. The second coordinate is $O(x^5)$ at symmetry and changes by $O(x^9)$. Hence $|p_2-p_1|^2$ changes by $O(x^{14})$. The individual radii are asymptotic to $x$. The difference of their squares is $O(x^8)$, and their sum of squares changes by $O(x^{10})$, by squaring the two projection coordinates. Consequently $(r_1-r_2)^2=O(x^{14})$ and $(r_1+r_2)^2$ changes by $O(x^{10})$. Put $m=2(1-c_2)-|p_2-p_1|^2\sim x^6$. The squared normalized volume is
$$
\frac{\det(q_1,q_0,q_2,q_3)^2}{1-H^2}
=\tfrac14[(r_1+r_2)^2-m][m-(r_1-r_2)^2].
$$
Its difference is $O(x^{16})$. The two signed normalized volumes have the same sign along the fibre and magnitudes asymptotic to $x^4$. Dividing their difference of squares by the sum of magnitudes gives the asserted $O(x^{12})$ bound.

The Spin norm perpendicular to the departure axis for each route is asymptotic to $x^2/2$ from the cubic branch round return. The two overlap controls change the endpoints in the normal chart by $O(x^7)$, so that leading norm persists. The preceding scalar and axial differences give
$$
\left\|w_{\mathrm{once}}\mathbf v_{\mathrm{once},\perp}\right\|
-\left\|w_{\mathrm{twice}}\mathbf v_{\mathrm{twice},\perp}\right\|
\sim g(x),\qquad g(x)=\frac{u_0^2}{2}\,x^{10}.
$$
Indeed the difference of transverse squared norms is $-2(w_{\rm once}-w_{\rm twice})+o(x^{12})$, their sum of norms is asymptotic to $x^2$, and weighting by $w$ leaves the leading difference unchanged.

Write the odd readout as $2b_j\cdot(w\mathbf v)$ as before. For independently rolled routes the difference of the weighted transverse vectors has length at least $g(x)(1+o(1))$. The axial difference is $O(x^{12})$. Up to global sign, the projected rows of all native gates are $(0,0),(1,0),(0,1),(1,1),(1,-1),(2,0),(0,2)$. For the actual zero ordering their positive first occurrences are $2,1,4,12,22,13$ for those six nonzero rows in that order. The two doubled horizontal rows therefore give the lower bound $\sqrt2 g(x)(1+o(1))$ for every prefix containing zero 22. Aligning both rolls on a common diagonal attains the leading lower bound for every projected row. The even raw difference after alignment is $O(x^{12})$ by the quadratic trace estimate, since the lift differences are $O(x^{10})$ and each Spin vector is $O(x^2)$. This proves the full raw-panel asymptotic.

For a prefix of $N$ actual positive zeros the leading radius divided by $g(x)$ is $0$ for $N=1$, $1/\sqrt2$ for $2\le N\le11$, $1$ for $12\le N\le21$, and $\sqrt2$ from $22$ onward. The first gate vanishes exactly if both rolls place the weighted transverse vectors on the first axis, because that gate has a pure second-axis factor. The two single-coordinate rows give the next lower bound, attained along the anti-diagonal through index 11. Once both diagonal rows occur, their maximum is the sum of the two absolute transverse coordinates, giving the third lower bound up to $o(g(x))$. A common first-axis alignment attains it even with the doubled second-axis row. The paired forward and inverse trace differences bound the odd difference from below at each row, so these lower bounds apply to raw reports.

The same leading constants hold with forward traces alone. For any two rolls let $h=\|\Delta(w\mathbf v)_\perp\|$. The axial difference and the scalar difference are each $O(x^{12})$ independently of these rolls, and the unweighted Spin vector difference is $O(h+x^{12})$. Thus the even part of each raw half-difference is $O(x^2h+x^{14})$. In any prefix of length at least two, some projected odd row has absolute value at least $c_N h$, where $c_N$ is the corresponding positive constant above. Adding the axial and even terms in that row can reduce its absolute raw half-difference by at most $O(x^2h+x^{12})$. Using $h\ge g(x)(1+o(1))$ proves the same leading lower bound. The aligned roll choices also attain the upper bounds for the forward subset.

Two selected forward gates suffice to attain the full leading strength. At indices 13 and 22 one quaternion factor is real and the other is a pure horizontal unit. Their traces are $\pm4w v_y$ and $\pm4w v_x$, respectively. For this pair of gates the exact common-report radius is $\sqrt2$ times the absolute difference of the weighted transverse radii. The lower bound is the minimum coordinate maximum of a difference vector of the required Euclidean length, and alignment on a common diagonal attains it. Any single index has radius $O(x^{12})$, even with both traversals. Choose a common roll angle perpendicular to that index's projected odd row. The transverse odd difference then vanishes, leaving only the $O(x^{12})$ axial and even differences. The two selected indices therefore give the smallest possible number of distinct zero exposures for the $\gamma^{-10}$ leading strength.

#### Recovering the unordered cross overlaps exactly

For a nondegenerate round quadrilateral with positive cross overlaps, equal outer overlaps $c_1=c_3=c$ and $0<H<c<c_2<1$, the two roll-invariant gates at indices 193 and 142 recover the cross overlaps as an unordered pair and the oriented volume with its sign. The exact scalar formula gives $w>0$ in this range. The identity trace determines $w$ and the signed axial trace then determines $v_z$. With $m=c_2$, put $S=a+b$, $Q=ab$ and $T=S-Q$. The scalar formula determines $T$, and the axial formula determines the oriented volume. The Gram determinant is the square $V^2$ of that volume. Direct expansion gives
$$
V^2=B_0-2A_0T+T^2+K_0 S,\qquad
B_0=(1-H^2)(1-m^2)-2Hc^2m+c^4-2c^2,
$$
where $A_0=1-Hm-c^2$ and
$$
K_0=2[c(H+m)+A_0-T]=2[(1-a)(1-b)-(c-H)(c-m)].
$$
The endpoint and clock inequalities make $K_0>0$. Thus $S=(V^2-B_0+2A_0T-T^2)/K_0$ and $Q=S-T$, and $a,b$ are the roots of $z^2-Sz+Q$. Any swap of the cross overlaps leaves both readings fixed. The norm identity shows that $(w,v_z)$ specifies the round Spin lift up to an azimuthal roll. At the level of Gram data the remaining ambiguity is precisely the interchange of the two cross overlaps.

### The same sharp threshold for the shortest induced return

[Archived induced shooting replay](https://github.com/the-omega-institute/trureturing-experiments/blob/cd2470f15837e4ac477db820d7efd10612c44711/experiments/ch39-omega-research/replay/cubic-clock-fibre-full-induced-readout.py)

Use the actual shortest induced legs of the two equal-length routes, and close both by the common shortest induced leg. Keep the same registered Gauss departure chord. The leading full-panel radius and all the leading positive-zero prefix radii agree with the complete round return. The induced identity-row radius also has the same leading coefficient. These claims use the physical tangent connection along the short geodesics.

At the regular waist the normal chart has the isometry $v\mapsto-v$ for both metrics. Their coefficients are even, so both Christoffel symbols are $O(|v|)$. In a small common convex normal neighborhood the affine geodesic between endpoints of size $O(x)$ has speed $O(x)$ and acceleration $O(x^3)$. Against its affine chord the position and derivative errors are $O(x^3)$. The spherical radial-frame connection is quadratic in position and velocity to leading order. Its integrated generator on two such arcs with identical endpoints differs by $O(x^4)$. Thus the difference $F$ of the induced and round Spin vectors is an analytic $O(x^4)$ function for four normal vertices of size $O(x)$, with first derivative in any vertex $O(x^3)$. Here we use equality of the physical and spherical tangent connections when applied along the Gauss image. Analyticity comes from the regular metric, the endpoint geodesic map, and the positive local Spin lift.

In the unscaled overlap and mounting controls $(\alpha,\beta,\lambda)$ of the equal-length fibre, the endpoint derivatives in $\alpha,\beta$ are $O(x^3)$, and the derivative in $\lambda$ is $O(x)$. The round Spin vector has size asymptotic to $x^2/2$ near the original controls and endpoint derivative $O(x)$. It follows that $\partial_\alpha F,\partial_\beta F=O(x^6)$, and that the second derivatives in the three controls are $O(x^4)$ by analyticity after division by $x^4$.

These same estimates hold for the difference $f_\rho=\|\mathbf v_{\rm ind}\|-\|\mathbf v_{\rm round}\|$. The two unit directions differ by $O(x^2)$, and the round vector's derivative in either overlap control is $O(x^4)$. Differentiating the norm difference thus gives $O(x^6)$ in each overlap control. Both norms are analytic after extracting their common factor $x^2$. The reversal isometry followed by reversal of the route acts on the parameters by $(\alpha,\beta,\lambda)\mapsto(\beta,\alpha,-\lambda)$. It sends either loop return to a conjugate inverse, so $f_\rho$ is invariant. At fixed mean overlap control, both antisymmetric displacements are $O(x^4)$ and all their linear terms vanish at the symmetric route. The norm correction changes by at most $O(x^{12})$ from these displacements. The difference of mean controls for the equal-length pair is $O(x^6)$ in unscaled coordinates, so it contributes only another $O(x^{12})$. Consequently the induced Spin norm difference retains the round leading coefficient $u_0^2 x^{10}/2$.

For the axial coordinate, let $n_0,n_3$ be the unit Gauss chords aimed from each endpoint toward the other and let $T_{03}$ be tangent transport on the shortest induced closing leg in the $0\to3$ direction. Then
$$
\xi=T_{03}^{-1}n_3+n_0=O(x^6).
$$
Indeed the two endpoint latitudes equal $\arcsin z=O(x^3)$ and their angular span is $O(x)$. The geodesic of either metric stays at latitude $O(x^3)$ by analytic dependence and the zero-latitude geodesic. The latitude equation then gives an $O(x^5)$ deviation from the common endpoint latitude in either case. Both paths run along the same angular minor circle. Between the induced and round paths the spherical strip has area $O(x^6)$, which bounds their transport difference. The round chord transport sends $n_0$ to $-n_3$ exactly.

The reversal isometry preserves the ambient orientation and interchanges the endpoint chords. For an induced Spin vector $\mathbf v$ at departure the axial coordinate after exchanging $(\alpha,\beta,\lambda)$ for $(\beta,\alpha,-\lambda)$ is
$$
v_z-\mathbf v\cdot\xi .
$$
This follows by basing the reversed loop at $q_3$, which transports the negative Spin vector by $T_{03}$. At the symmetric route $\mathbf v\cdot\xi=0$. The Spin vector changes by $O(x^6)$ when applying the antisymmetric scaled controls at fixed mean, using its size $O(x^2)$ with analytic mounting derivatives and the $O(x^4)$ unscaled overlap derivatives. Thus the odd part in those controls of the induced axial coordinate is $O(x^{12})$. The round axial coordinate is invariant under reversal. The even part of the difference between the axial coordinates follows the Taylor estimate for $F$, yielding $O(x^{12})$ relative to its symmetric value. Its change from the mean overlap displacement is also $O(x^{12})$ by the $O(x^6)$ overlap derivatives. The exact round axial difference already has this order, so the induced axial difference is $O(x^{12})$.

It now follows that the induced weighted transverse radii differ by $u_0^2 x^{10}/2+o(x^{10})$ and that the raw identity difference is $-2u_0^2 x^{12}+o(x^{12})$. The same projected gate rows and independently aligned rolls give the sharp raw-panel radius $u_0^2 x^{10}/\sqrt2+o(x^{10})$ and the same first full-strength prefix at zero 22, with either forward traces alone or both traversals. The two selected forward gates at 13 and 22 already attain that leading strength, and one zero index can give at most $O(x^{12})$. Geodesic shooting independently replays the scalar, axial, and transverse differences at $x=0.19,0.15,0.12$.

### The first correction beyond the two-gate radius

Fix a sufficiently small nonzero skew control $p$ in the first-right, equal-total-length cubic family. Let $g$ be the exact difference, once-right minus twice-right, of the two weighted transverse Spin radii for the chosen return. Thus $g\sim u_0^2 x^{10}/2$ with $u_0=\sqrt2 p/(1-\eta^2)$. Let $z_\Delta$ be the signed difference of their weighted axial coordinates $wv_z$. The full native raw-panel common-report radius under independent rolls satisfies
$$
E_{\rm panel}=\sqrt2\,g+x^2 g+|z_\Delta|+o(x^{12}).
$$
The two selected gates at 13 and 22 have exact radius $\sqrt2\,g$. The full panel therefore has a strictly greater radius at every sufficiently small positive scale. With both traversals retained, the prefix through 22 already attains the full second-order formula.

#### Optimizing the full raw panel

For two quaternions $(r,\mathbf a)$ and $(s,\mathbf b)$ serving as the factors of a native gate, write its odd part as $2\beta\cdot(w\mathbf v)$ with $\beta=-2(r\mathbf b+s\mathbf a)$. Its even part is $4[rsw^2+(\mathbf a\cdot\mathbf v)(\mathbf b\cdot\mathbf v)]$. For the pair of forward and inverse reports at one gate, the maximum raw half-difference is the sum of the absolute odd and even half-differences.

For a diagonal $e=(\epsilon_1,\epsilon_2,0)/\sqrt2$, both Spin vectors are asymptotic to $x^2 e/2$ after aligned rolls. Their difference is asymptotic to $ge$, with axial and scalar differences $O(x^{12})$. The signed even half-difference is
$$
2x^2g[(\mathbf a\cdot e)(\mathbf b\cdot e)-rs]+o(x^{12}).
$$
Indeed the change of $w^2$ is $-x^2g+o(x^{12})$ by the Spin norm identity, and the change of the quadratic vector product follows from the sum and difference of the two vectors. Among gates whose projected odd row has magnitude $\sqrt2$ at $e$, the doubled axes have zero even difference. The mixed rows have $|\beta_z|\le1$ and even coefficient of magnitude at most one in units of $x^2g$. For each diagonal there are mixed rows that achieve magnitude one with either relative axial sign. The factor enumeration and the certified phase signs give those rows at indices 5 and 18 on the positive diagonal, and 12 and 19 on the negative diagonal. This proves the upper bound by aligned rolls. For the full native set the forward traces alone have the same optimum, since conjugation of both factors permutes the set. For a finite positive-zero prefix, eight extremal signed offsets suffice for the same forward-only upper and lower formula. They have all occurred by 118.

For the lower bound, consider minimizing rolls in a panel containing the two doubled axes. Let $h$ be the length of the actual weighted transverse difference. Then $h\ge g$. The doubled rows force the larger absolute coordinate of that difference to be at most $g/\sqrt2+O(x^{12})$, using the aligned upper bound. Each coordinate magnitude is consequently $g/\sqrt2+O(x^{12})$. With $e$ the diagonal given by these signs, the component perpendicular to $e$ is $O(x^{12})$. Hence the component along $e$ is at least $g-O(x^{14})$ by the length constraint. If $\delta$ is the relative roll angle and $R_1,R_2$ are the two weighted radii, then $h^2=g^2+4R_1R_2\sin^2(\delta/2)$. Since $R_i\sim x^2/2$ and $h\le g+O(x^{12})$, this gives $\delta=O(x^9)$. The two individual transverse directions converge to $e$: the sideways component of their difference relative to either direction is $O(x^{11})$, whereas their radial difference is asymptotic to $g$. Also $h/g\to1$. The displayed even coefficient formula therefore applies to the minimizing rolls, including its $o(x^{12})$ error. Choose the mixed row at this diagonal with even magnitude one and relative axial sign agreeing with $z_\Delta$. Its odd half-difference is at least $\sqrt2 g+|z_\Delta|-O(x^{14})$. Adding its even half-difference proves the lower bound.

#### The two axial coefficients

In the oriented cubic chart with departure axis tending to $-e_2$, the round coefficient is
$$
z_\Delta=-\tfrac14 p^2 x^{12}+o(x^{12}).
$$
For the exact endpoint-plane volume formula above, write $m_*=2(1-c_2)-|p_2-p_1|^2$ and compare each factor with its symmetric value. The equal-length shift gives $\Delta(a+b)\sim-2u_0^2x^{10}$, while $a-b\sim2\sqrt2 p x^8$. The second coordinate of $p_2-p_1$ starts at $-x^5/2$ and shifts by $-u_0^2x^9$ to leading order. Its first coordinate is $O(x^8)$. Thus $\Delta m_*\sim-u_0^2x^{14}$. The radius sum of squares increases by $2u_0^2x^{10}$ to leading order, and $(r_1-r_2)^2\sim2p^2x^{14}$. Therefore the two factors $(r_1+r_2)^2-m_*$ and $m_*-(r_1-r_2)^2$, of sizes $4x^2$ and $x^6$, change at leading orders by $4u_0^2x^{10}$ and $-(u_0^2+2p^2)x^{14}$. The difference of the squared normalized volumes is $-2p^2x^{16}+o(x^{16})$. Their common signed leading value before squaring is $-x^4$, giving the stated coefficient from the exact axial Spin formula.

For the shortest induced return in the same orientation the coefficient is
$$
z_\Delta=\big[-p^2/4+(1-\eta)u_0/12\big]x^{12}+o(x^{12}).
$$
To see why only an odd correction survives, use $F=\mathbf v_{\rm ind}-\mathbf v_{\rm round}$ in the radial frame. Its degree-four Taylor polynomial in the chart vertices controls the potentially contributing derivatives. At zero controls the leading vertices and the leading overlap displacement directions lie in $\operatorname{span}(e_1,e_2)$. For planar vertices of this kind, reflection in $e_3$ fixes both geodesics and changes the sign of an in-plane axial component, so that component vanishes. The leading overlap derivatives of $F\cdot n_0$, divided by $x^6$, are therefore zero. The leading mounting derivative of order two, divided by $x^4$, is also zero. Indeed for computing the degree-four coefficient at fixed mounting angle the leading template can be replaced by $xe_2,x(\cos\lambda\,e_1-\sin\lambda\,e_3),x(\cos\lambda\,e_1-\sin\lambda\,e_3),-xe_2$. Its closure lies on the waist, and reflection in $e_2$ followed by route reversal fixes the loop and negates its signed axial component for both metrics. Its degree-four axial component is identically zero in $\lambda$. The true endpoint-plane rotation has the same leading vertex jets, since the normalized endpoint sum differs from $e_0$ by $O(x^3)$ and the normalized difference tends to $e_2$. Thus the even part of the transfer correction from the mean shift and mounting second derivative is $o(x^{12})$. The mixed and overlap second derivatives contribute $O(x^{14})$ by the $O(x^6)$ control bounds.

For the odd part, the two equal endpoint latitudes of the closing leg are $z\sim-x^3/2$ and the angular span is $2x+o(x)$, with chart direction $-e_2$. The difference of the induced and round latitude accelerations is $4(1-\eta)zx^2+o(x^5)$. With zero endpoint difference, integrating this constant leading forcing over the affine interval gives a mean latitude difference $(1-\eta)x^5/6+o(x^5)$. The horizontal coordinate change between the two paths contributes only higher orders, since the angular speeds are constant to leading order and their relative variations are $O(x^8)$ by Clairaut. In the radial spherical frame the signed relative rotation is the area strip at leading order, with vector $-(1-\eta)x^6e_3/3+o(x^6)$. Consequently the closure defect is
$$
\xi=T_{03}^{-1}n_3+n_0=-(1-\eta)x^6 e_1/3+o(x^6).
$$
At a fixed mean control write $Q(d,p,u)$ for the mounted route and $Q(d,p,u)^\sharp=Q(d,-p,-u)$ for its endpoint-restoring reversal. Write $Z(Q)$ for its weighted axial coordinate on the original departure chord. The twice-right reference is fixed by reversal, so the odd part of the once-right minus twice-right axial difference is exactly
$$
\frac{Z(Q)-Z(Q^\sharp)}2=\frac{wv\cdot\xi}2 .
$$
The round return has zero odd part because its closure defect is zero. The induced return has mounting displacement $-u_0x^6e_1/2+o(x^6)$ from its symmetric Spin vector, whose pairing with $\xi$ is zero. The overlap antisymmetry contributes only $O(x^8)$. Thus the odd induced correction for the once-right versus twice-right comparison is $(1-\eta)u_0x^{12}/12+o(x^{12})$. For the direct comparison of the first-right route with the last-right route, their entire axial difference is $wv\cdot\xi$ and has coefficient $(1-\eta)u_0/6$. Weighting by the Spin scalar affects neither leading coefficient. Geodesic shooting at three scales checks the signed correction.

For example, the full round penalty above the two-gate radius is $(u_0^2/2+p^2/4)x^{12}+o(x^{12})$. The induced penalty replaces $p^2/4$ by $|-p^2/4+(1-\eta)u_0/12|$. At the actual-zero Cayley calibration both penalties are of order $\gamma^{-12}$.

#### Axial dominance when the skew shrinks with scale

The fixed-$p$ expansion has a transition on the scale $p=kx^2$ for fixed $k\ne0$. Write $K=1-\eta^2$ and $D=(1-\eta)\sqrt2/(12K)$. For the shortest induced return,
$$
G=k^2/K^2,\qquad Z=D|k|,\qquad
\lim_{x\to0} \frac{E_{\rm panel}}{x^{14}}
=\begin{cases}
2Z,&G\le Z,\\
Z+\sqrt{2G^2-Z^2},&G\ge Z .
\end{cases}
$$
In particular the single axial gate at zero 142 attains the full leading constant when $0<|k|\le (1-\eta)\sqrt2 K/12$.

To pass to this joint limit, all control functions extend analytically in $(x,p)$ near $(0,0)$. The estimates above are uniform on a small fixed $p$ interval. The change in induced Spin norm has analytic factors $x^{10}p^2$ with quotient tending to $1/K^2$. The factor $p^2$ follows from $\partial_p d(x,0)=0$ and the exact reversal invariance of the norm in the two antisymmetric controls. The weighted axial change has factors $x^{12}p$ with quotient tending to $D$. The squared axial term can affect the weighted transverse-radius gap by $O(p x^{14})$ in absolute value, because both axial coordinates are $O(x^4)$. This is $o(x^{14})$ when $p=kx^2$, so the transverse gap divided by $x^{14}$ tends to $G$. The exact once-right route persists on this scale: its second dot has the analytic factor $p^2x^{10}$ with negative quotient at the origin, by the dot-sum symmetry and the equal-length expansion.

The norm of the full odd panel on a difference vector $(X,Y,Z_{\rm ax})$ is
$$
\max\{2|X|,2|Y|,2|Z_{\rm ax}|,|X|+|Y|+|Z_{\rm ax}|\}.
$$
All its extremal rows occur by zero 142. At a given horizontal length $h$ and axial magnitude $z$, minimize this expression over $|X|=h\cos\phi$, $|Y|=h\sin\phi$, with $0\le\phi\le\pi/4$. If $h\le z$, taking $\phi=0$ attains $2z$. If $h\ge z$, the two angular bounds meet when $\cos\phi-\sin\phi=z/h$, giving $z+\sqrt{2h^2-z^2}$. This minimum is nondecreasing in $h$, so the smallest feasible $h$, the radial gap, is optimal. Both rolls can align on the selected azimuth to attain it. At those rolls the even raw differences are $o(x^{14})$, so the minimax value gives the raw-panel limit. For the round return the axial change has the analytic factor $p^2x^{12}$ by exchange symmetry, and its limit at this scale is instead $\sqrt2 G$.

### Exact full-panel radius for the cubic equal-length pair

For either the round or the shortest induced return, write $g$ for the absolute difference of the weighted transverse Spin radii, $z=|z_\Delta|$ for the absolute weighted axial difference, and $\tau=|w_1^2-w_2^2|$ for the scalar square difference. At all sufficiently small positive scales the full native common-report radius under independent rolls is
$$
E_{\rm panel}=\max\{2z,\mathcal P(g,z+\tau)\},\qquad
\mathcal P(g,q)=
\begin{cases}
g+q,& g\le q,\\
q+\sqrt{2g^2-q^2},& g\ge q .
\end{cases}
$$
This holds uniformly for the small skew controls used in the equal-length family, including those depending on $x$. The first 142 positive zeros attain this radius, with either forward traces alone or both traversals.

#### Lower bound and choice of rolls

The pure doubled coordinate rows at 13, 22 and 142 have zero even part. Each of the four corner odd rows $(1,\pm1,\pm1)$ up to sign has a gate with one real factor and one half-integral quaternion. For it the even half-difference has absolute value $\tau$, independently of the rolls. For forward traces alone, the two signs of the even half-difference relative to the oriented odd row are both available by 118. The prime-phase interval check and exact factor enumeration give these rows. Thus at any rolls with weighted transverse difference of absolute coordinates $X,Y$, the report radius is at least
$$
\max\{2X,2Y,2z,X+Y+z+\tau\}.
$$
Writing $h=\sqrt{X^2+Y^2}$ and $q=z+\tau$, the angular minimum of $\max(2X,2Y,X+Y+q)$ is $\mathcal P(h,q)$. For $h\le q$ choose an axis. For $h\ge q$, set $X=h\cos\phi$, $Y=h\sin\phi$, $0\le\phi\le\pi/4$, with $\cos\phi-\sin\phi=q/h$. This equalizes the decreasing doubled-coordinate term and the increasing sum term. The resulting minimum is nondecreasing in $h$. The least feasible $h$ is $g$, attained by aligning both rolls in the chosen direction. This proves the lower bound and fixes the candidate attaining rolls.

#### Other native rows at the chosen rolls

Let $R_i$ and $Z_i$ be the weighted transverse radius and weighted axial coordinate of lift $i$. In these cubic families $R_i\sim x^2/2$ and $Z_i=O(x^4)$. Choose the order of the lifts so $R_1-R_2=g$. When $z/g$ is bounded and $g>0$, the exact identity
$$
(R_1^2-R_2^2)+(Z_1^2-Z_2^2)
=(1-w_1^2-w_2^2)(w_1^2-w_2^2)
$$
gives $\tau\sim x^2g$. At aligned rolls along a unit horizontal vector $e$ the Spin vectors have leading term $x^2e/2$ and their unweighted difference is $ge+z_\Delta e_3+o(g)$. The even half-difference of a gate with factors $(r,\mathbf a),(s,\mathbf b)$ divided by $x^2g$ is therefore
$$
2[(\mathbf a\cdot e)(\mathbf b\cdot e)-rs]
+\frac{z_\Delta}{g}[(\mathbf a\cdot e)b_3+(\mathbf b\cdot e)a_3]+o(1).
$$

Fix a closed skew interval $|p|\le p_0$ inside the analytic equal-length chart. The estimates $R_i/x^2\to1/2$, $Z_i=O(x^4)$ and $w_i\to1$ are uniform on this interval. Each remainder below is uniform for bounded $z/g$. If $z/g$ tends to a limit greater than one or tends to infinity, use an axis. Apart from the doubled axial row, the projected odd half-differences are bounded by $\max(2g,g+z)$, which has a fixed relative margin from $2z$. The even half-differences are $O(x^2(g+z))$ by the quadratic trace bound. The same argument covers $g=0<z$. If $g=z=0$, the unit norm identity determines the same positive scalar for both near-identity lifts and aligned rolls give identical traces.

It remains to consider a limiting ratio $\lambda=z/g\in[0,1]$. The aligned angle tends to $\phi$ defined by $\cos\phi-\sin\phi=\lambda$. Odd rows that are strictly below the limiting minimum after division by $g$ have room for their $O(x^2g)$ even terms. A real factor has zero vector part, so the entire even half-difference is $2rs(w_1^2-w_2^2)$. The other factor is real, a signed pure unit, or a quaternion with four components of magnitude $1/2$. The corresponding odd rows are zero, one doubled coordinate, or a corner. Their absolute even half-differences are $2\tau$, zero, and $\tau$, respectively. Real-real rows are strictly below the desired bound since $\tau/g\to0$. This covers all real-factor rows at both limiting endpoints. For a corner with neither factor real, the factor enumeration gives $\mathbf a=-s\beta$ and $\mathbf b=-r\beta$, with $|r|=|s|=1/2$ and odd row $\beta$. After orienting the active corner so its horizontal and axial contributions are nonnegative, set $c=\cos\phi+\sin\phi$. Its absolute even coefficient in units of $x^2g$ is
$$
\tfrac12|c^2+\lambda c-1|
=\tfrac12(\cos 2\phi+\sin 2\phi)\le1/\sqrt2.
$$
At $0<\lambda<1$ only a corner or a doubled coordinate can attain the limiting odd value. At $\lambda=0$ or $1$, the other active mixed rows have absolute even coefficient at most $1/2$, by the exact enumeration at the diagonal and coordinate axes. Every potentially active row with neither factor real thus has an even margin below $\tau$. Its odd part is bounded by $X+Y+z$, so these rows respect the candidate upper bound. There are finitely many gate pairs and the sequence argument is uniform. This proves exact attainment and the claimed prefix result.

#### The axial boundary and its displacement

For the shortest induced return the exact condition for the axial gate at 142 to attain the full radius is $g+\tau\le z$. Under strict inequality every earlier prefix has strictly smaller radius, by the aligned upper bound and the first occurrence of the doubled axial row. With $K=1-\eta^2$, $D=(1-\eta)\sqrt2/(12K)$ and $k_*=DK^2$, the condition is satisfied throughout $0<|p|\le k_0 x^2$ for every fixed $0<k_0<k_*$. Indeed $z=|p|x^{12}[D+o(1)]$, while $g\le p^2x^{10}[K^{-2}+o(1)]+O(|p|x^{14})$ uniformly. The even bound gives $\tau=O(x^2(g+z))$.

To verify the boundary factorizations, write $M_i=\|w_i v_i\|$. Multiplying the unweighted Spin norm by the positive scalar preserves the analytic difference factor $M_1-M_2=x^{10}p^2 A$ and the quotient $A(0,0)=K^{-2}$. Use $M_i^2=R_i^2+Z_i^2$, $M_i^2=w_i^2(1-w_i^2)$, and the analytic factors of $Z_1-Z_2$ and $Z_1+Z_2$. They give
$$
R_1-R_2=x^{10}p^2 A_1+x^{14}p A_2,\qquad
Z_1-Z_2=x^{12}p A_3,\qquad
w_1^2-w_2^2=x^{12}p^2 A_4
$$
with analytic $A_i$ and $(A_1,A_3,A_4)(0,0)=(K^{-2},D,-K^{-2})$. For the first equality subtract $(Z_1+Z_2)(Z_1-Z_2)$ from $(M_1+M_2)(M_1-M_2)$ and divide by $R_1+R_2$. Both radius sums are $x^2$ times positive analytic units with value one. For the last equality divide the difference of the two $M_i^2$ by $1-w_1^2-w_2^2$, whose value at zero is minus one.

For either fixed sign $p=\pm kx^2$ with $k>0$ near $k_*$, divide the gaps by $x^{14}$ and $\tau$ by $x^{16}$. The signs in the absolute values are fixed by the nonzero quotients above. The exact ratios $g/z$ and $(g+\tau)/z$ then extend analytically and both start at $k/k_*$. The implicit function theorem gives two analytic level curves at ratio one, $k_{\rm odd}(x)$ and $k_{\rm raw}(x)$. Since $\tau/z\sim x^2$ at the boundary and $\partial_k(g/z)\to1/k_*$,
$$
k_{\rm raw}(x)=k_{\rm odd}(x)-k_*x^2+o(x^2).
$$
Equivalently if $(g-z)/(x^2 z)\to t$, the exact formula gives $(E_{\rm panel}-2z)/(x^2z)\to\max(0,2t,t+1)$. At fixed nonzero skew the same formula recovers the earlier second-order expression using $\tau\sim x^2g$.

#### The shortest exact prefix with both traversals

For any fixed nonzero route pair, the initially inactive rows have a positive minimum slack because the set of distinct Hamilton factor pairs is finite. All such rows retain strict slack for a sufficiently small common tilt, under either traversal convention. This tilt may depend on the pair. Thus the argument requires only the exact list of initially active rows and their strict decrease.

For a nonzero gap the first exact prefix ends at 142 if $g+\tau<z$, at 19 if $g+\tau\ge z$ and $g\le z+\tau$, and at 22 if $g>z+\tau$. In the middle case the four corner rows already force $g+z+\tau$ at index 19, since $X+Y\ge g$ for every pair of rolls. Before index 19 the corner $(1,-1,1)$ is absent, up to sign. At an aligned first-axis direction choose the sign of the first axis so that this missing corner would be active for the actual sign of the axial difference. Tilt both rolls slightly toward the missing corner. Every remaining active corner then has the opposite second-coordinate coefficient and its half-difference decreases strictly. The second-axis doubled row and the non-real rows have strict margins there. The first-axis doubled row and the doubled axial row have yet to occur. Thus the earlier radius is strictly smaller.

In the $g>z+\tau$ case, the four corners and both doubled horizontal axes force the full radius at index 22. For the strict comparison use the attaining alignment with the first coordinate larger and $0<\phi<\pi/4$. This angle range follows from $z+\tau>0$ for a small nonzero gap in this case. Before index 22 the doubled first-axis row is absent. Rotating the aligned direction slightly toward the first axis strictly decreases the corner maximum and the second-axis row. The other rows have strict margins at the original angle, as in the full-panel proof. So the prefix through 21 has strictly smaller radius. The exact first occurrences of the four corner rows and the three doubled coordinate rows are checked in the replay.

#### The shortest exact forward-only prefix

In the two regimes where $g+\tau\ge z$, order the routes so that $R_1>R_2$ and let $\sigma=\operatorname{sgn}(Z_1-Z_2)$. For sufficiently small nonzero skew here, $z>0$ by the axial expansions and their analytic factors. Also $\tau>0$ and $w_1^2-w_2^2<0$ since $\tau\sim x^2g$. The first exact forward-only prefix ends at 59 if $\sigma=-1$ and at 118 if $\sigma=+1$. In the strict axial regime it still ends at 142.

Normalize a real-factor corner's odd row to $(1,\chi,\zeta)$, and denote the sign of its even half-difference after that normalization by $\epsilon$. In a horizontal quadrant with signs $s_x,s_y$ the corner reaches $X+Y+z+\tau$ precisely for $(\chi,\zeta,\epsilon)=(s_xs_y,\sigma s_x,s_x)$. These are the four entries with $\epsilon=\sigma\zeta$, whose latest first occurrences are 59 and 118, respectively. That prefix imposes the general lower bound and contains both horizontal doubled axes.

Before this first exact index, choose the quadrant belonging to a missing signed corner. In the mixed regime use an aligned first-axis direction on that quadrant's boundary. Any remaining active corner faces the opposite second-coordinate direction, so tilting slightly into the chosen quadrant strictly decreases its half-difference. The doubled first-axis row, when present, also decreases or already has a strict margin. In the balanced regime use the optimal alignment in the chosen quadrant with the first coordinate larger. The corner bound already has a strict margin there because $z,\tau$ and both coordinates are positive and the required signed corner is absent. A small tilt toward the diagonal now decreases the doubled first-axis half-difference. The other rows have strict margins by the attainment proof. Each choice gives a strict improvement over the full-panel radius for the earlier prefix.

[Archived exact-radius replay](https://github.com/the-omega-institute/trureturing-experiments/blob/e726aa919794c054a36766c5bdc49f6a7969dd38/experiments/ch39-omega-research/replay/cubic-clock-fibre-axial-threshold.py)

### Minimum number of selected zeros for the exact radius

Choose an arbitrary fixed subset of positive zeros. At each selected index retain either the forward and inverse traces or just the forward trace, according to the convention fixed in advance. For a small nonzero cubic equal-length gap, the minimum number of indices that attain the full raw-panel radius is
$$
\begin{cases}
1,&g+\tau\le z,\\
4,&g+\tau>z,\quad g\le z+\tau,\\
6,&g>z+\tau .
\end{cases}
$$
The same counts hold for both traversal conventions. The first case uses zero 142. In the second case use the four real-factor corner gates. In the third case add the two doubled horizontal gates, 13 and 22.

With both traversals, the four corner indices can be $5,12,18,19$. For forward traces alone, order the two lifts by decreasing weighted transverse radius and let $\sigma$ be the sign of their weighted axial difference. The four corner indices can be $5,19,20,59$ for $\sigma=-1$, or $12,18,79,118$ for $\sigma=+1$. The signed corner table gives exactly one required offset sign for each of the four horizontal quadrants. The selections give the same lower bounds as the corresponding rows of the full panel.

For necessity in the middle regime, the full radius is $g+z+\tau>2z$. Suppose one required corner is absent. Choose the first-axis sign so that the omitted corner would be active for the axial sign of this pair. Use the second-axis sign of the omitted corner for a small displacement into its horizontal quadrant. At the aligned first-axis configuration, any remaining active real-factor corner has its second-coordinate coefficient pointing away from this quadrant. It therefore decreases under that displacement. A doubled first-axis row can tie there only when $g=z+\tau$, and it decreases as the angle leaves the axis. The second-axis and axial doubled rows have strict margins. All other gate pairs have strict margins by the proof of exact attainment. This gives a smaller radius for the selected panel. For forward traces the missing corner must be tested with its required even sign. Its opposite-offset version has a strict margin at the aligned configuration since $\tau>0$.

In the regime $g>z+\tau$, use the optimal aligned angle in the interior of a quadrant. Its larger coordinate can be either the first or the second axis. Exactly two types of row attain the full radius there. One is the doubled larger coordinate and one is the real-factor corner giving $X+Y+z+\tau$. If the doubled row is absent, shift the alignment toward its axis to decrease the corner maximum. If the required corner is absent, shift toward the diagonal to decrease the doubled row. Every other row has a strict margin at the starting angle because $z,\tau>0$ and the two transverse coordinates are nonzero and unequal. Thus both doubled axis types and all four corner types are required. In the strict axial regime the sole possible attaining row at the axis alignment is the doubled axial row. At $g+\tau=z$, that row still suffices. A panel omitting it can attain the full radius on this boundary by using the four required corners.

### The endpoint registration that identifies reversed right-join order

[Archived sparse gate and reversal replay](https://github.com/the-omega-institute/trureturing-experiments/blob/555e2d1cf8637113cb5b0cd60b922dcb31308389/experiments/ch39-omega-research/replay/cubic-clock-fibre-sparse-reversal.py)

Let $Q$ be a once-right shortest induced route in the cubic equal-length family. It has a right first join and an obtuse second join. Reverse its vertex order and apply the waist isometry
$$
S(e_0,e_1,e_2,e_3)=(e_0,e_1,-e_2,-e_3)
$$
to obtain $Q^\sharp$. Both routes have the same ordered endpoints, the same three individual normal overlaps because their outer overlaps are equal, and the same total induced length. In $Q^\sharp$ the second join is right and the first is obtuse.

Use the common shortest closing leg and write $T=T_{03}$ for parallel transport on it in the $0\to3$ direction. On the departure tangent space let $L=S_{3\to0}T$, where $S_{3\to0}$ is the differential of the isometry from the final endpoint to the first. Equivariance of transport under $S$ gives $L^2=I$, and $L$ preserves the tangent orientation. If the positive Spin lift of $Q$'s return is $(w,v)$, that of $Q^\sharp$ is $(w,-Lv)$. This follows by moving the base point of the reversed loop to $q_3$ along $T$, then applying $S$.

Let $n_0,n_3$ denote the unit Gauss chords pointing from either endpoint to the other. The ambient orthogonal map $S$ exchanges the endpoint normals, so it sends the orthogonal projection of the first normal into the final tangent hyperplane to the corresponding projection at the first endpoint. This gives $S_{3\to0}n_3=n_0$. Therefore $L(T^{-1}n_3)=n_0$, and $L^2=I$ gives $Ln_0=T^{-1}n_3$. Define the unit departure direction
$$
n_{\rm sym}=\frac{n_0-T^{-1}n_3}{\|n_0-T^{-1}n_3\|}.
$$
The numerator is $2n_0+O(x^6)$, so it is nonzero for the small cubic family. It lies in the minus-one eigenspace of $L$. Hence $v\cdot n_{\rm sym}=(-Lv)\cdot n_{\rm sym}$, and the same scalar part gives equal transverse radii. The return lifts are therefore exactly in the same roll orbit about $n_{\rm sym}$. This direction is determined solely by the endpoints and their shortest closure. All native gate reports can coincide at one allowed choice of rolls. Round closure already has $T^{-1}n_3=-n_0$, giving the same equality with the original Gauss chord.

In this family $n_{\rm sym}$ is exactly the physical unit departure tangent of the shortest closing geodesic, represented in the common ambient tangent hyperplane. The two endpoints and the latitude axis define a three-dimensional linear section. The unique short geodesic lies in this section by reflection symmetry. Transport fixes the direction perpendicular to the section, and $S$ negates it because the section contains the two fixed directions $e_0,e_1$ and one direction in $\operatorname{span}(e_2,e_3)$. Thus $L$ acts on the two-dimensional section tangent as an orthogonal involution of determinant minus one. Its minus-one eigenspace there is a line. The physical departure tangent lies on this line because $S$ reverses the geodesic and transport sends its departure tangent to its arrival tangent. The vector $n_{\rm sym}$ lies in the same section tangent and the same eigenspace. Its sign agrees with that of the departure tangent towards $q_3$, since both tend to $-e_2$.

The inverse Gauss scales used here follow from the regular body metric in [Matched Clocks for Physical Geodesic Right Joins](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks). In normal coordinates $(\sin\lambda,\cos\lambda\,\omega)$, the pullback metric is $D^2d\lambda^2+(D\cos\lambda-1/2)^2g_{S^2}$ with $D=1/\sqrt2$. Relative to the round normal metric $d\lambda^2+\cos^2\lambda\,g_{S^2}$, the meridional and angular inverse Gauss multipliers are therefore $D$ and $D-1/(2\cos\lambda)$. The replay applies these multipliers before normalizing the velocity.

For shortest induced closure the original chord $n_0$ retains a signed signal. With $\xi=T^{-1}n_3+n_0$, the two weighted axial readings differ by $w v\cdot\xi$. At fixed mean overlap control the reversal-symmetric route has $v\cdot\xi=0$. The closure calculation above gives $\xi=-(1-\eta)x^6e_1/3+o(x^6)$ in the radial frame. The antisymmetric mounting changes the Spin vector by $-u_0 x^6 e_1/2+o(x^6)$, with $u_0=\sqrt2 p/(1-\eta^2)$. The overlap skew contributes only $O(x^8)$. The signed weighted axial gap for once-right first minus once-right last thus has expansion
$$
Z(Q)-Z(Q^\sharp)=\frac{(1-\eta)u_0}{6}x^{12}+o(x^{12}).
$$
The gap has the analytic factor $p x^{12}$, whose quotient is nonzero at the origin. In fact the symmetric route has zero gap for every $x$, and the estimates above hold uniformly for $p$ in a small fixed interval. Analytic division gives both factors.

For these two routes $w$ is exactly equal. The difference of squared weighted transverse radii is the negative of the difference of squared weighted axial coordinates. Both axial coordinates are $O(x^4)$ and the sum of the transverse radii is asymptotic to $x^2$. Hence $g=O(x^2 z)$ for $z=|Z(Q)-Z(Q^\sharp)|$ and $\tau=0$. By the exact panel formula the full common-report radius with the original chord is $2z$, already attained by zero 142 alone. Its leading coefficient at fixed $p$ is $(1-\eta)|u_0|/3$ in units of $x^{12}$. The two choices of endpoint registration differ in angle by $(1-\eta)x^6/6+o(x^6)$, since $n_{\rm sym}$ is the normalization of $2n_0-\xi$ and $\xi$'s leading term is transverse to $n_0$.

#### Dependence on the observation angle

Choose the unit $+1$ eigenvector $m$ of $L$ in the section tangent with $m\to e_1$. The weighted Spin difference is exactly $wv-wv^\sharp=2(wv\cdot m)m$. Consequently an arbitrary unit registration gives identical roll orbits exactly when its projection on $m$ vanishes, provided $p\ne0$ and $x$ is small. Indeed $m$ is fixed when the interior route changes, the symmetric route has $wv\cdot m=0$, and the change of the weighted Spin vector gives $wv\cdot m=-u_0x^6/2+o(x^6)$ at fixed $p$. Analyticity gives the factors $p x^6$ with nonzero quotient at the origin for this component.

For a unit direction $n(\theta)=\cos\theta\,n_{\rm sym}+\sin\theta\,m$ anywhere in the section tangent, the full radius has the exact angular law
$$
E_{\rm panel}(\theta)=4|wv\cdot m|\,|\sin\theta|.
$$
The leading individual Spin vectors point perpendicular to the section, so the weighted transverse radii are uniformly asymptotic to $x^2/2$ and the axial coordinates are uniformly $O(x^4)$ for all these directions. For $\tau=0$ the relation of the squared radii again gives $g=O(x^2)z$ uniformly, so the exact full formula reduces to $2z$. It includes the zero gap at $\sin\theta=0$. Thus zero 142 measures the entire variation. Choosing $n=m$ gives leading radius $2|u_0|x^6$, compared with the $x^{12}$ value at the Gauss chord.

[Archived reversal replay](https://github.com/the-omega-institute/trureturing-experiments/blob/555e2d1cf8637113cb5b0cd60b922dcb31308389/experiments/ch39-omega-research/replay/cubic-clock-fibre-sparse-reversal.py)

[Archived arbitrary-axis replay](https://github.com/the-omega-institute/trureturing-experiments/blob/e248e8748513d7b38352cae9d161b289a6f5bf64/experiments/ch39-omega-research/replay/cubic-clock-fibre-off-section.py)

### Arbitrary observation axes for the reversed pair

The two weighted Spin vectors of a route and its reversed-order partner have the exact form $U_\pm=B e\pm a m$. Here $U=wv$, $m$ is the positive eigendirection of the closure involution, $e$ is a perpendicular unit vector, and the two lifts have the same positive scalar $w$. Order the routes so $a>0$. For the small cubic family, $B\sim x^2/2$, $a\sim |u_0|x^6/2$ at fixed nonzero skew, and $a/B\to0$ uniformly in small skew. The quantity $a$ is the magnitude of the order-dependent Spin component.

For a unit observation axis $n$, put $s=n\cdot m$, $t=n\cdot e$, $Z_\pm=Bt\pm as$, and $R_\pm=\|U_\pm-Z_\pm n\|$. At an axis with $s\ne0$,
$$
z=2a|s|,\qquad
g=|R_+-R_-|=\frac{2B|t|z}{R_++R_-}.
$$
The second formula follows from $R_+^2-R_-^2=-(Z_+^2-Z_-^2)$. If $s=0$, both radii and axial coordinates agree and the full radius is zero. This holds even at the two poles $n=\pm e$.

#### A uniform comparison for all axes

With independent rolls let $E(n)$ be the full paired raw-panel radius and set
$$
F(g,z)=
\begin{cases}
2z,&g\le z,\\
z+\sqrt{2g^2-z^2},&g\ge z .
\end{cases}
$$
Writing $\rho=\|v\|$, the common unweighted Spin radius, one has the pointwise estimates
$$
F(g,z)\le E(n)\le F(g,z)+\frac{4\rho}{w}\sqrt{g^2+z^2}.
$$
The paired odd rows give the lower bound by minimizing $\max(2X,2Y,2z,X+Y+z)$ over transverse coordinate magnitudes with length at least $g$. The earlier two-coordinate minimum gives $F$. Align both rolls at a direction attaining this minimum at length $g$. The scalar even term cancels since the two lifts have equal $w$. Each remaining even half-difference is at most $4\rho\|v_+-v_-\|$, by expanding its product of two linear Spin components. At the aligned rolls $\|v_+-v_-\|=\sqrt{g^2+z^2}/w$. This proves the upper bound including angles at which one transverse radius vanishes. In particular the relative error tends to zero uniformly on the nonblind axes, since $F(g,z)\ge\sqrt{g^2+z^2}$.

Away from the poles, the limiting shape can be expressed relative to the axial signal. For axes with $s\ne0$ and $t\to t_0\in(-1,1)$,
$$
\lim\frac{E(n)}{z}=
\begin{cases}
2,&|t_0|\le1/\sqrt2,\\
1+\sqrt{(3t_0^2-1)/(1-t_0^2)},&|t_0|\ge1/\sqrt2 .
\end{cases}
$$
Indeed $(R_++R_-)/(2B)\to\sqrt{1-t_0^2}$, giving $g/z\to |t_0|/\sqrt{1-t_0^2}$.

#### Exact axial region at finite scale

Suppose $0<a<B$ and $\rho/w\le 1/(4\sqrt2)$. At every nonblind axis, the following equivalence holds for the paired panel and for the forward panel through zero 142:
$$
E(n)=2z
\quad\Longleftrightarrow\quad g\le z
\quad\Longleftrightarrow\quad
2B^2t^2+2a^2s^2\le B^2+a^2 .
$$

For $g\le z$, align the two rolls on the first transverse coordinate and order them by decreasing transverse radius. Their weighted difference is $d=(g,0,\sigma z)$ and their mean is $S=(M,0,J)$, where $\sigma=\pm1$ and $M=(R_++R_-)/2$. Equal norms imply $S\cdot d=0$, hence $\sigma J=-Mg/z$. A real-factor row has zero even difference. Its odd component is bounded by $2z$ since its coefficients are either a signed doubled coordinate or have absolute values at most one.

For the other rows let $c$ denote the odd coefficient vector. The Hamilton products of the eight trigrams give integer entries with $|c_i|\le1$. If $|c_1+\sigma c_3|<2$, the odd component has size at most $z$, and the general even bound is at most $4\sqrt2(\rho/w)z\le z$. If $|c_1+\sigma c_3|=2$, the first and third vector entries of each normalized factor are $\pm(1,\sigma)/2$. Both factors therefore evaluate on the aligned vectors as signed multiples of the same linear form $v_1+\sigma v_3$. The absolute even difference is exactly
$$
\frac{(g+z)|M+\sigma J|}{w^2}
=\frac{M}{w^2}\frac{g+z}{z}(z-g)
\le \frac{2\rho}{w}(z-g).
$$
Its odd component has size $g+z$, so their sum is at most $2z$, including on the boundary $g=z$. Zero 142 attains $2z$ in either panel for every roll. For $g>z$, the real-factor corners and doubled coordinates are already present among the forward traces, so their lower bound $F(g,z)>2z$ applies to both panels.

To locate the boundary, put $Q=B^2(1-t^2)+a^2(1-s^2)$. The numbers $g^2$ and $(R_++R_-)^2$ are the smaller and larger roots of
$$
p(X)=X^2-4QX+4B^2t^2z^2 .
$$
If $B|t|\ge a|s|$, then $z^2$ is at most their geometric mean. Thus $g\le z$ is equivalent to $p(z^2)\le0$. Substitution gives $p(z^2)=4z^2(2B^2t^2+2a^2s^2-B^2-a^2)$. If $B|t|<a|s|$, the geometric mean is below $z^2$ and $g<z$. With $\epsilon=a/B$ and $s^2+t^2\le1$, in that case $t^2+\epsilon^2s^2\le 2\epsilon^2/(1+\epsilon^2)<(1+\epsilon^2)/2$, so the stated inequality also holds.

#### Globally best observation axes

For any rotated pair the norm of its transverse difference is at least $g$. In particular the unrolled difference $2am$ gives $g^2+z^2\le L_0^2$ with $L_0=2a$. If $\rho/w\le1/16$, the only axes that maximize the full radius are $n=\pm m$, and their exact radius is $2L_0=4a$. To prove the strict comparison, suppose first that $z\le7L_0/8$. On the nonaxial branch, $z+\sqrt{2g^2-z^2}\le\sqrt{8/3}\,L_0$ by using $g^2\le L_0^2-z^2$ and optimizing in $z$. The axial branch is at most $7L_0/4$. Since $4\rho/w\le1/4$, the uniform upper bound is strictly below $2L_0$ if $\rho/w<1/16$ or $z<7L_0/8$. At the potential equality $z=7L_0/8$, even the axial-branch bound is strict: $g\le\sqrt{15}L_0/8$ gives $g+(4\rho/w)\sqrt{g^2+z^2}<z$. For $z>7L_0/8$ the same inequality holds, since $\sqrt{15}/8+1/4<7/8$. Axis alignment therefore gives $E(n)=2z$ on this entire region, with equality at $2L_0$ exactly when $|s|=1$. At $n=m$ the native row at zero 142 attains the full global maximum. The argument applies to the forward panel containing that row as well, since it preserves the axial lower bound and is a subset of the paired panel.

#### Scaling at a blind pole

Let $\ell$ be a unit vector perpendicular to both $m$ and $e$, set $\epsilon=a/B$, and approach the $+e$ pole along
$$
n_\epsilon=\frac{e+\epsilon(u m+v\ell)}{\sqrt{1+\epsilon^2(u^2+v^2)}}
$$
with fixed $u,v\in\mathbb R$. If $D_\epsilon=\sqrt{1+\epsilon^2(u^2+v^2)}$, direct projection gives
$$
R_\pm=\frac{a}{D_\epsilon}\sqrt{(u\mp1)^2+v^2+\epsilon^2v^2},\qquad
z=\frac{2a\epsilon |u|}{D_\epsilon}.
$$
Consequently
$$
\lim\frac{E(n_\epsilon)}a
=\sqrt2\left|\sqrt{(u-1)^2+v^2}-\sqrt{(u+1)^2+v^2}\right|.
$$
The convergence is uniform for $u,v$ in compact sets, including the directions where one transverse radius vanishes. The exact radius at the pole is zero. On the meridian $v=0$ the rescaled limit is $2\sqrt2\min(1,|u|)$, so axes at angle of order $a/B$ from the pole already detect a signal of order $a$. The pole profile and global maximum use the same Spin comparison and do not alter either route's clocks or total length.

### First quadratic gate correction near a blind pole

Use the reversed-order pair and the compact pole coordinates $(u,v)$ above. For the paired panel through zero 142 the expansion, uniform on every compact set of pole coordinates, is
$$
E(n_\epsilon)=\sqrt2\,g\left(1+\frac{|Bt|}{w^2}\right)
             +O\bigl((B^2+\epsilon)g\bigr),
$$
where $t=n_\epsilon\cdot e$ and $\epsilon=a/B$. In the fixed-skew small cubic family, $\epsilon=O(B^2)$ and $|t|/w^2=1+O(B^2+\epsilon^2)$. Consequently, when $u\ne0$,
$$
\lim_{x\to0}\frac{E(n_\epsilon)-F(g,z)}{B\,g}=\sqrt2.
$$
The leading even correction is strictly positive at every fixed nonblind pole coordinate.

The pole projection gives $R_++R_-=O(a)$ uniformly on the compact set and $z=O(\epsilon g)$ by the exact transverse-gap identity. Blind axes are included by continuity, or by $g=z=E=0$ there. Write $d$ and $S$ for the difference and mean of the weighted vectors after rolling them independently. Their axial parts satisfy $|d_3|=z$ and $S_3=Bt$, and $\|S_\perp\|=O(a)$ for every choice of rolls. Set $\lambda=|Bt|/w^2$. For a row with normalized vector factors $L,R$, the absolute even term is the absolute value of
$$
\frac2{w^2}\big((L\cdot d)(R\cdot S)+(L\cdot S)(R\cdot d)\big),
$$
since the scalar squares cancel. The paired row adds the modulus of its odd part to the modulus of this even term.

For the upper bound, align the rolls at azimuth $\pi/4$, so the magnitudes of both horizontal components of $d$ are $g/\sqrt2$. Real-factor rows give at most $\sqrt2 g+z$. Non-real rows with horizontal coefficient sum of absolute values at most one contribute at most $g/\sqrt2+z+O(Bg)$. The native factor set consists of signed coordinate units and vectors whose four entries have modulus $1/2$. A non-real row with both horizontal coefficients nonzero must have two factors of the latter type. For such a row the terms in the even expression linear in $S_3$ and $d_\perp$ have modulus at most $\lambda(|d_1|+|d_2|)$, since every vector entry has modulus $1/2$. The remaining terms have size $O((a+B\epsilon)g)$. Together these bounds yield $E\le\sqrt2\,g(1+\lambda)+O(\epsilon g)$.

For the lower bound, take a minimizing pair of rolls, which exists by compactness. Write $X=|d_1|$, $Y=|d_2|$. The pure doubled rows imply $X,Y\le g/\sqrt2+O((B+\epsilon)g)$ by the upper bound. Since $X^2+Y^2\ge g^2$, each is also at least $g/\sqrt2-O((B+\epsilon)g)$. The identity $(X+Y)^2=2(X^2+Y^2)-(X-Y)^2$ now gives $X+Y\ge\sqrt2 g-O((B+\epsilon)^2g)$.

If the horizontal signs agree, zero 48 has the corner row $c=(1,1,1)$. If they disagree, zero 82 has $c=(-1,1,1)$. Both rows have the two normalized quaternion factors $(1/2,-c/2)$, as certified by the signs of the prime cosine gates. Thus $|c\cdot d|\ge X+Y-z$ and the even term for that same row has modulus $|c\cdot d||c\cdot S|/w^2$. Since $|c\cdot S|\ge |Bt|-O(a)$, the row contributes at least $(X+Y-z)(1+\lambda-O(a))$. This gives the stated lower bound, using $a=B\epsilon$ and $\epsilon<1$. Finally $|F(g,z)-\sqrt2 g|\le2z$ and $z/g=O(\epsilon)$, proving the normalized correction.

#### Forward traces distinguish the two orientations of a pole

Write $E_{\to,N}$ for the forward radius through zero $N$, and orient the observation axis so that its mean axial component is $J=Bt$. Fix a nonblind axis with $z/g\le1/4$ and $\rho/w\le1/16$. For $22\le N\le142$, one has
$$
E_{\to,N}=F(g,z)\quad\text{if }J<0,
\qquad
E_{\to,N}=F(g,z)\quad\text{if }N<82.
$$
For a compact set of scaled coordinates near $+e$ and $82\le N\le142$, the forward radius instead has the expansion $\sqrt2\,g(1+J/w^2)+O((B^2+\epsilon)g)$. At fixed nonblind coordinates in the cubic family its normalized correction again tends to $\sqrt2$. Zero 82 is the first prefix to exhibit this correction at the positive pole. At the negative pole the forward radius is exactly the odd floor throughout the stated finite region.

The real-factor corners and the two doubled transverse rows have all appeared by 22, and give the lower bound $F$ for $g>z$. To attain this bound, align the rolls at the minimizing odd azimuth. Take opposite signs for the two transverse difference coordinates and let their magnitudes be $X\ge Y$, with $X-Y=z$ and $X^2+Y^2=g^2$. Then $F=X+Y+z=2X$. At these rolls, the mean has transverse norm $M=(R_++R_-)/2$, and $Mg=|J|z$. Non-real rows with at most one transverse coefficient, and rows with two same-sign transverse coefficients, have absolute odd part at most $X+z$. Their even part has magnitude at most $4(\rho/w)\sqrt{g^2+z^2}\le Y$. In fact $Y/g\ge(\sqrt{31}-1)/8$ and $4(\rho/w)\sqrt{1+(z/g)^2}\le\sqrt{17}/16$.

It remains to check the non-real rows whose horizontal coefficients are both nonzero and opposite. In the first 142 addresses, the only ones with $c_3=0$ are 55 and 62. Their even part has modulus
$$
\frac{|(c_\perp\cdot d_\perp)(c_\perp\cdot S_\perp)-d_3 J|}{w^2}
\le \frac{2Mg+|J|z}{w^2}
\le 3(\rho/w)z .
$$
The formula follows from the two factors having the same horizontal projection up to sign and opposite axial projection after that sign is accounted for. Their odd part is $X+Y=F-z$, leaving sufficient margin. The only remaining opposite-sign corner is zero 82, with $c=(-1,1,1)$ and forward half-difference $(c\cdot d)(1+c\cdot S/w^2)$. If $J<0$, then $c\cdot S\le J+\sqrt2 M<0$. The multiplier stays positive because $|c\cdot S|/w^2\le\sqrt3\,\rho/w$. Hence the forward absolute half-difference at 82 is at most $F$. For $N<82$ the corner is absent, which proves exact attainment at either pole orientation in that prefix range.

Near the positive pole, the doubled rows give the same near-diagonal constraint on minimizing rolls as for the paired panel. Select 48 or 82 according to the horizontal signs. Both have $c_3=1$ and forward multiplier $1+c\cdot S/w^2$, with $c\cdot S=J+O(a)>0$. The earlier paired lower bound therefore also holds on these forward rows. The paired upper bound applies to the forward prefix, yielding the expansion. Before zero 22 the doubled first-axis row is absent, and aligning all transverse difference on that coordinate gives radius at most $g+z+O(Bg)$ in the pole scaling. This is smaller than $F$ for small scales, so those prefixes cannot already attain the correction.

#### Minimum selected zeros at the two pole orientations

Fix a nonblind scaled pole coordinate in the small cubic family and select a fixed subset of the first 142 positive zeros. For forward traces, the first correction at the positive pole requires at least four zeros and is attained by $\{13,22,48,82\}$. The exact radius $F(g,z)$ at the negative pole requires at least five zeros and is attained by $\{12,13,19,22,56\}$.

Both doubled transverse classes are necessary. If one is missing, align the transverse difference on that coordinate. Every remaining row gives at most $g+z+O(Bg)$, strictly below the required $\sqrt2 g+o(g)$ for small scales. Zeros 13 and 22 give the two classes.

At the positive pole, 48 and 82 give a reinforcing corner for equal and opposite horizontal signs, respectively. The two doubled rows give the same near-diagonal constraint as in the full panel, so the four rows suffice for the first correction. Conversely, if a horizontal sign relation has no reinforcing non-real corner, align the difference along its diagonal. All odd terms are at most $\sqrt2 g+z$. The matching rows with zero axial coefficient have even parts $O(Bz)$ by the signed product identity, and any matching corner with the suppressing sign contributes at most its odd magnitude. The remaining non-real rows have a fixed odd margin. The radius is then at most $\sqrt2 g+O(\epsilon g)$, which gives zero normalized first correction. Each horizontal sign relation therefore needs its own reinforcing row.

At the negative pole, for opposite horizontal signs the two real-factor corners 12 and 19 have coefficients $(1,-1,-1)$ and $(1,-1,1)$. With the two doubled rows they give the lower bound $F(g,z)$. For equal horizontal signs, suppose that the selected radius is at most $F$. The doubled coordinates force $X,Y\le F/2$. From $X^2+Y^2\ge g^2$ it follows that $X+Y\ge\sqrt2 g-O(\epsilon^2g)$. Zero 56 has $c=(1,1,1)$ and its forward half-difference is $(c\cdot d)(1-c\cdot S/w^2)$. Here $c\cdot S=J+O(a)<0$. The row contributes at least $(\sqrt2 g-O(\epsilon g))(1+|J|/w^2-O(a))$, which exceeds $F$ for small scales since $\epsilon=o(B)$. Thus five zeros suffice.

For necessity at the negative pole, choose opposite horizontal signs and $X-Y=z>0$ at the minimizing odd azimuth. The two possible horizontal quadrants require opposite axial signs of the matching real-factor corner. If the matching corner of either quadrant is absent, a small tilt from the larger coordinate towards the smaller strictly decreases the sole active doubled coordinate. The opposite axial corner has margin $2z$. The non-real matching corner at 82 is strictly suppressed, the matching rows with zero axial coefficient have strict margin, and all other rows are strictly below $F$. Thus both opposite-sign real-factor corners are necessary. If there is no row with nonzero equal-sign horizontal coefficients, align the difference along the equal-sign diagonal. All rows other than the two doubled coordinates are strictly below $\sqrt2 g$ for small scales, so the resulting radius is at most $\sqrt2 g<F$. This requires a further equal-sign row, giving the minimum of five.

#### Exact radius when one transverse projection vanishes

Let the observation line be parallel to one of the two distinct weighted Spin vectors. One transverse radius is zero and the other is $g>0$. Set $J=|Bt|>0$, $r=z/g$ and $\lambda=J/w^2$. Equal Spin norms give $Jz=g^2/2$. Suppose $\rho/w\le1/16$ and $0<r\le\lambda/4$. This holds at sufficiently small scales in the cubic family at the scaled pole coordinates $(u,v)=(\pm1,0)$.

For any prefix $82\le N\le142$, the paired radius at either orientation and the forward radius with mean axial component $+J$ both equal
$$
g\left(h_*+\sqrt{2-h_*^2}\right),
$$
where $h_*$ is the unique root in $(1,\sqrt2)$ of
$$
h+\sqrt{2-h^2}=(h-r)\bigl[1+\lambda(1+rh)\bigr].
$$
The same finite-scale value is attained by selecting just zeros $13,22,48,82$. In the orientation with mean axial component $-J$, the forward radius is $F(g,z)$ for the full prefix.

Order the vectors so that the first one has the nonzero transverse radius. Its difference from the second vector has $\|d_\perp\|=g$, and $S_\perp=d_\perp/2$ for their mean. For mean axial component $+J$, one has $d_3=-z$. Write $H=|d_1|+|d_2|=gh$. The two doubled rows give $gD(h)$, where $D(h)=h+\sqrt{2-h^2}$. In the horizontal parity with equal signs choose zero 48, and in the parity with opposite signs choose zero 82. Both have $c_3=1$ and forward multiplier $1+c\cdot S/w^2$. If $c_\perp\cdot d_\perp=+H$, that row contributes
$$
gP(h)=g(h-r)\bigl[1+\lambda(1+rh)\bigr].
$$
For the opposite sign it contributes $(H+z)(1+J/w^2-H/(2w^2))$. The latter exceeds $gP(h)$ since their difference is $2z(1+J/w^2)-H^2/w^2\ge2z(1-J/w^2)>0$. Both multipliers are positive, since $J>H/2$ under the hypothesis. For the paired panel with mean axial component $-J$, reversing $d_\perp$ also reverses $S_\perp$, and with the flipped axial components this negates both $d$ and $S$. The paired expression $|c\cdot d|(1+|c\cdot S|/w^2)$ is invariant under this change.

On $[1,\sqrt2]$ the function $D$ is strictly decreasing and $P$ is strictly increasing. Also $P(1)\le 1+(1+r)\lambda<2=D(1)$. The inequality $r\le\lambda/4$ gives $(h-r)\lambda(1+rh)>2r$ throughout this interval, hence $P(\sqrt2)>\sqrt2=D(\sqrt2)$. Therefore $h_*$ exists, and the four selected rows give the lower bound $gD(h_*)$ for all rolls.

To attain the lower bound, take opposite horizontal signs at $h_*$ and choose their common orientation to give $c_\perp\cdot d_\perp=+H$ at zero 82 for axial mean $+J$. The larger doubled transverse reading and zero 82 reach $gD(h_*)=gP(h_*)$. The real-factor corners, the doubled axial row and all other real-factor rows are bounded by $\max(gD(h_*),H+z)$, which equals $gD(h_*)$ since $gP(h_*)>H+z$. The matching non-real rows 55 and 62 have odd magnitude $H$ and even magnitude at most $3(\rho/w)z$, hence are below $H+z$. For all other non-real rows, writing $X=\max(|d_1|,|d_2|)$, the odd magnitude is at most $X+z$. The even bound is $4(\rho/w)\sqrt{g^2+z^2}$. Since $X/g\ge1/\sqrt2$ and $r+4(\rho/w)\sqrt{1+r^2}\le 1/64+\sqrt{1+(1/64)^2}/4<1/\sqrt2$, their sum is below $2X$. The argument bounds the paired radius as well. For axial mean $-J$, use the negated $d,S$ in the paired panel. For the forward panel at $-J$, the preceding finite-scale theorem applies, since $r\le1/64<1/4$.

#### Exact minimization with both transverse projections present

Let $J=|Bt|>0$, $r=z/g\in(0,J/(4w^2)]$ and $\rho/w\le1/16$, now allowing both transverse radii $R_1,R_2$ to be positive. Put $L=R_1+R_2$. For each prefix from 82 through 142, the paired radius at either orientation and the forward radius with axial mean $+J$ are identical. Zeros $13,22,48,82$ attain their common value.

For a scalar formula with two variables, define
$$
A(D,H)=\frac{JzH}{D^2}
-\frac{\sqrt{(D^2-g^2)(L^2-D^2)}}{2D}
 \sqrt{2-\frac{H^2}{D^2}} .
$$
Their common radius is exactly
$$
\min_{\substack{g\le D\le\min(L,\sqrt2g)\\D\le H\le\sqrt2D}}
\max\left\{H+\sqrt{2D^2-H^2},
 (H-z)\left(1+\frac{J+A(D,H)}{w^2}\right)\right\}.
$$
The formula reduces to the preceding scalar crossing when $R_1R_2=0$. When $R_1R_2>0$ it gives a strict improvement over every aligned pair of rolls.

To prove the reduction to four rows, order the vectors by decreasing transverse radius. Then $d_3=-z$, $S_3=J$, and $S_\perp\cdot d_\perp=Jz=Lg/2$. Use $D=\|d_\perp\|$, $H=|d_1|+|d_2|$. The four-row radius is at most $2g$ by aligning along a coordinate, since the two corners there have odd magnitude at most $g+z$ and even magnitude at most $4(\rho/w)\sqrt{g^2+z^2}$. At a minimizer the doubled coordinates therefore imply $D\le\sqrt2g$.

Use zero 48 when the two horizontal coordinates have the same sign and zero 82 when they have opposite signs. Both have axial coefficient $1$. A signed permutation of the transverse plane sends the matching diagonal to that of zero 82 and can arrange $c_\perp\cdot d_\perp=H$. Write $\alpha=c_\perp\cdot S_\perp$ after this change. If the original sign was positive the selected corner is unchanged. If it was negative the former corner magnitude exceeds the new one by
$$
(H+z)(1+(J-\alpha)/w^2)-(H-z)(1+(J+\alpha)/w^2)
=2z(1+J/w^2)-2H\alpha/w^2>0.
$$
Indeed $|\alpha|\le L/\sqrt2$ and $H\le\sqrt2D$ imply $H|\alpha|\le DL\le2\sqrt2Jz$. Also $J-|\alpha|\ge J(1-\sqrt2r)>0$. These estimates apply to paired magnitudes and forward magnitudes with $S_3=+J$.

At the resulting rolls the selected corner exceeds $H+z$, since
$$
(H-z)(J+\alpha)/w^2
\ge g(1-r)(J/w^2)(1-\sqrt2r)>2z.
$$
This bounds all real-factor corners, and the doubled axial coordinate is below the larger transverse one. The matching neutral rows 55 and 62 have even magnitude at most $(DL+Jz)/w^2\le(2\sqrt2+1)(J/w^2)z<z$ and odd magnitude $H$. All other non-real rows have odd magnitude at most $X+z$, with $X=\max(|d_1|,|d_2|)\ge D/\sqrt2$. Their even magnitude is at most $4(\rho/w)\sqrt{D^2+z^2}$, so their total is below $2X$ by the same numerical inequality as in the vanishing-radius case. Thus the canonical rolls for the four-row minimum attain that value in the full prefix. Reversing both $S$ and $d$ transfers the paired value to the other pole orientation.

For the formula, the range of $D$ before the cap is the full interval $[g,L]$ by the transverse triangle inequalities. At fixed $D$ any $H\in[D,\sqrt2D]$ is achieved by rotating the difference. The magnitude of the perpendicular part of $S_\perp$ relative to $d_\perp$ is $\sqrt{(D^2-g^2)(L^2-D^2)}/(2D)$, by the identities $S_\perp\cdot d_\perp=Jz$ and $\|S_\perp\|^2=(L^2+g^2-D^2)/4$. Either perpendicular sign is available by reflecting the two transverse vectors about their difference. Choose the sign that minimizes the corner magnitude. Its projection is $A(D,H)$, which gives the second term of the formula. The doubled rows give the first term.

For numerical evaluation, the inner minimum in $H$ is a unique crossing for each $D$. The doubled term decreases strictly as $H$ increases, and the corner term increases strictly because $A(D,H)$ increases and $H>z$. At $H=D$ the corner is at most $D(1+\sqrt3\,\rho/w)<2D$. At $H=\sqrt2D$ the corner exceeds $H+z$, hence exceeds the doubled term. One can therefore solve a scalar crossing on each admissible $D$ and minimize its value over the single interval for $D$.

For $D=g$, the first and second terms have the unique crossing $H_0=gh_*\in(g,\sqrt2g)$ of the preceding scalar equation. For $R_1R_2>0$, one has $L>g$. Take $D=g+\delta$ and $H=H_0+C\delta$ for a positive constant $C$. At $(g,H_0)$ the first term has strictly negative $H$ derivative. Choose $C$ large enough that this first term decreases for small positive $\delta$. The subtraction in $A(D,H)$ then decreases the second term by a strictly positive constant times $\sqrt{\delta}$, up to $O(\delta)$, because $H_0<\sqrt2g$ and $L>g$. Both terms strictly decrease. Hence an aligned roll cannot minimize the exact pole radius when both transverse projections are nonzero.
