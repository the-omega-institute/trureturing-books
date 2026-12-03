# Clock calibration and angular readouts for native gates

The preceding section determines which directions the transverse probes resolve. Place transmitting and receiving clocks at those directions and prepare endpoints with a finite set of rotation gates. Period ratios, angles and rational coordinates then give distinct measurements of the preparation.

<a id="mirror-arc-optical-lapse-null-curvature-support"></a>

**In the [spacetimes retaining every orthogonal light budget](appendix-a-native-transverse-probe-resolution.md#mirror-arc-orthogonal-light-conformal-clock-rates), does nonnegative null Ricci curvature bound the ratio of polar clock periods?** `MODEL` Write $g=V^2\bar g,\ \bar g=-dt^2+c^2g_{\rm round}$, with smooth $f=1/V>0$. Impose $\operatorname{Ric}_g(k,k)\ge0$ for every null vector $k$. Under Einstein's equation with positive coupling this gives the null energy condition on the effective stress tensor, since the cosmological term vanishes on a null vector. [Conformal curvature along null directions](https://arxiv.org/abs/2106.09037)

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

**If all six prime rotors are available and chosen at random, does the mean pulse period reveal the cubic lapse?** `MODEL` Start at $e_1$ and choose one of the six norm-five rotors independently and uniformly at every beat, acting by left multiplication. After $m$ beats the receiving clock at the unit Hopf direction $(x,y,z)$ reports the period ratio $Y_m=1+\eta xyz$ with $|\eta|\le1$. Each trial independently prepares a stationary receiver at the same fixed depth. Both pulses of its pair travel along the same route to that receiver. The preparation word can be discarded when computing the ensemble statistics.

`ARGUED` At every depth $\mathbb E Y_m=1$. A reflection fixing $e_1$ and negating one transverse coordinate permutes the six axial rotations among themselves. The perturbations $xyz$ and $-xyz$ are therefore equally distributed. The variance already reaches $4608\eta^2/390625$ at the second beat. Among the 36 ordered two-beat words, 20 give $xyz=0$ and four each give the four values $xyz=\pm576/3125,\ \pm432/3125$.

At arbitrary depth the variance is

$$
\operatorname{Var}(Y_m)=\eta^2\left(\frac1{105}-\frac1{55}\left(\frac{29}{125}\right)^m+\frac2{231}\left(-\frac{383}{625}\right)^m\right).
$$

Put $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$, and let $T$ average a function over one step. The two first-axis turns fix $x$ and take $(y,z)$ to $((-3y\mp4z)/5,(\pm4y-3z)/5)$. Cycling coordinates gives the four remaining turns. Expansion and $x^2+y^2+z^2=1$ give $Tp=96/625+(29/125)p,\ Tq=(48/625)p-(383/625)q$. Both $p$ and $q$ start at zero on the axis. Thus $\mathbb E p_m=(1-(29/125)^m)/5$, and substitution in the second recurrence gives the stated variance. The second moment detects the magnitude of the clock variation even when the gate labels are discarded. Both statistics at every depth are invariant under $\eta\mapsto-\eta$. A labelled receiver with known $xyz\ne0$ determines the sign of nonzero $\eta$. For example, using $1+2k$ followed by $1+2i$ gives $xyz=576/3125$.

<a id="mirror-arc-octant-pulse-cycle-consistency"></a>

**Which reading should agree exactly between a direct orthogonal relay and two orthogonal relays through a third axis?** `MODEL` In the [stationary pulse-clock experiment](appendix-a-native-transverse-probe-resolution.md#mirror-arc-orthogonal-light-conformal-clock-rates), put clocks at the six axis endpoints and compare periodic pulse trains on the twelve orthogonal edges. A relay transmits with the local period it receives, with the same forwarding delay for every pulse. Let $R_{ij}>0$ be the ratio of the received period at $j$ to the transmitted period at $i$. Use twelve independent edge readings and take the reciprocal on reversal. If the rates are $V_i$ in one stationary field, then $R_{ij}=V_j/V_i$. Thus $R_{ik}R_{kj}=R_{ij}$ is a concatenation law using the raw ratios. Transit times on successive legs instead add.

`ARGUED` Multiply the three readings around each of the eight oriented octant faces. All products are one exactly when a set of positive $V_i$ explains every edge. Put $y_{ij}=\log R_{ij}$. A unit triangle product gives zero sum around the face. The face boundaries generate the cycles of the spherical graph, so summing $y$ from a reference vertex along any path defines $u_i$ independently of the path; take $V_i=e^{u_i}$. All six rates may be multiplied by a common positive factor. Five edges of a spanning tree specify the relative rates. The cycle space has dimension $12-6+1=7$. The sum of all eight outward face boundaries vanishes, so any seven face tests give the independent conditions.

With noise, let $\delta$ be the smallest maximum correction to the log readings that makes them differences $u_j-u_i$. It equals the largest $|\sum_C y|/|C|$ over simple directed cycles $C$. Summing any fit around a cycle gives the lower bound. Conversely, call the largest cycle value $d$ and give each directed edge cost $y_{ij}+d$. All cycles have nonnegative cost. Shortest-path distances $u_j$ from a reference vertex exist and satisfy $u_j-u_i\le y_{ij}+d$. The reverse edge gives the other inequality. If all eight triangle residuals have magnitude at most $\epsilon$, then $\delta\le\epsilon$. An immediate two-edge reversal has residual $y_{ij}+y_{ji}=0$ and cost $2d\ge0$. Every three-edge cycle borders a single triangle. Each remaining simple cycle has at least four edges, while the side of the cycle with fewer faces contains at most four. Summing the oriented face residuals bounds the cycle residual by its length times $\epsilon$. The constant is attained by assigning $+\epsilon$ to the four forward equatorial edges, their negatives to the reverse edges, and zero to every other edge. Each face has residual of magnitude $\epsilon$ and the full equatorial cycle has mean residual $\epsilon$.

<a id="mirror-arc-two-prime-gate-zero-spectrum-angular-width"></a>

**How much observer tilt preserves the prime-power signal at two labelled sites?** `MODEL` Keep the site labels in the two-site zero-spectrum experiment, set $m=2$, and take the observer axis $u(\xi)=(\cos\xi,\sin\xi,0)$. One channel reads only $n=(15,20,0)/25$ and another reads only $n=e_1$. At either site set $\lambda(\xi)=25\log2\,n\cdot u(\xi)$ and record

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

**How many gates does it take to prepare a short-arc endpoint using a single prime rotor and its inverse?** `MODEL` Take the norm-five rotor $1+2i$ from the [prime-rotor experiment](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#schedule-prime-throat-signed-octant-word) of §30.6. Its conjugation action on the plane perpendicular to its axis multiplies by $\zeta=(1+2i)^2/5=(-3+4i)/5$. Align the plane with the great circle under test and set the endpoint by a sequence of gates. The clock subsequently travels along the principal short arc to that endpoint. Including the arcs traversed during preparation would measure a different route.

`ARGUED` Write $\zeta=e^{2\pi i\xi}$ with $0<\xi<1/2$. Since $2\operatorname{Re}\zeta=-6/5$ is a nonintegral rational, $\zeta$ cannot be a root of unity. For a continued-fraction convergent $p/q$ of $\xi$, let $q'$ be the next denominator. Given any target angle, choose its nearest grid point $j/q$ in turns and take $0\le m<q$ with $mp\equiv j\pmod q$. The estimate $|\xi-p/q|<1/(qq')$ puts the endpoint after $m$ gates within circular distance $2\pi(1/(2q)+1/q')$ of the target in radians. For the [noise-dependent angle](appendix-a-native-transverse-probe-resolution.md#mirror-arc-directional-adaptive-rational-arc) $\alpha_*=2\sqrt{\epsilon/K}<\pi/2$, a convergent with $q>6\pi/\alpha_*$ and $q'>q$ therefore gives a short angle in $(\alpha_*/2,3\alpha_*/2)$. Its local clock bound is at most $5/4$ times the optimum. This depth guarantee uses an actual convergent denominator.

A finite window gives an exact gate count. Accept a short angle $\alpha$ when its half-angle tangent lies in $[17/2000,23/2000]$. Zero gates miss, and the shortest word using the forward and inverse gates has length **454**. An integer replay starts at $(A,B,N)=(1,0,1)$ and updates to $(-3A-4B,4A-3B,5N)$. After step $m$, $\zeta^m=(A+iB)/N$. Set $t_m=|B|/(N+A)$. Among $1\le m\le453$, two values lie below the window and 451 above. The largest below and the smallest above occur at $m=332,105$ respectively. Multiplying by $10^9$ and flooring gives $7033953,11687717$. At step 454 the same scaled integer is $9306964$, inside the window. Reversing the gate changes the sign of the exponent, so any word of length $d$ reduces to a power with $|m|\le d$. The first hit therefore certifies the minimum for the one-axis two-way gate set. Opening other axes or prime gates changes the available words.

<a id="mirror-arc-prime-orbit-origin-residue"></a>

**When every starting axis can approach the same observation direction, does an exact endpoint retain its starting label?** `MODEL` In the six-gate rotor graph, choose a signed starting axis, say $+e_1$. Read the full rational spatial coordinates and use only the six norm-five rotations after initialization. Changing the axis starts a new preparation with its own recorded choice.

`ARGUED` All six rotation matrices are the identity modulo four over $\mathbb Z[1/5]$, since $5\equiv-3\equiv1,\ 4\equiv0\pmod4$. Every reachable site therefore agrees modulo four with its signed starting axis. Conversely, write the unit site as $(A,B,C)/5^d$ in least denominator, with $d>0$. From $A^2+B^2+C^2=5^{2d}$ and the square residues $0,1,4$ modulo five, exactly one numerator is divisible by five. Cyclically relabel the axes to call it $A$. Both $B,C$ are units modulo 25 and $(C/B)^2\equiv-1\pmod{25}$. The roots are $\pm7$ because the factors of $(t-7)(t+7)\equiv0\pmod{25}$ cannot both be divisible by five. For $C/B\equiv7$, one turn about the first axis gives numerators $(5A,-3B+4C,-4B-3C)$ over $5^{d+1}$, all divisible by 25. For $C/B\equiv-7$, the inverse turn has last two numerators $-3B-4C,4B-3C$ with the same divisibility. The denominator exponent drops by at least one. Iterate to denominator one, then reverse the gates to reach the given site. Its initial residue class uniquely identifies the signed root. This splits the rational sites into six disjoint orbits, each dense in the real sphere. The rotation angle $\theta$ satisfies $2\cos\theta=-6/5$, so $e^{i\theta}$ cannot be a root of unity. Integral powers of the rotation about one axis are dense in its circle of rotations. Two such circles about perpendicular axes generate every rotation by Euler angles. Every spherical observation window with nonempty interior can thus receive preparations from all six roots, while the exact rational coordinates recover the root.

The finite-depth approach can pause. Starting at $+e_1$ and aiming at the orthogonal pole $e_2$, write any site reached in at most $d$ steps as $n=(A,B,C)/5^d$. Then $B\equiv0\bmod4$ and $\|n-e_2\|^2=2(5^d-B)/5^d$. At depth one, $(-3,4,0)/5$ attains the bound $B=5^d-1$. At depth two, $(-7,24,0)/25$ also attains it. At depth three, $B=124$ would require $A^2+C^2=125^2-124^2=249=3\cdot83$. A sum of two squares divisible by three has both entries divisible by three, yet nine does not divide $249$. The next candidate is at most $120$, attained by the previous two-step site. The nearest chord distance is still $\sqrt{2/25}$. At depth four take $(-15,624,32)/625$. Here $15^2+32^2=1249=625^2-624^2$ and the residue is $(1,0,0)$ modulo four, so descent certifies reachability from $+e_1$. The nearest chord distance falls to $\sqrt{2/625}$. The same orthogonal poles thus allow a finite-depth test alongside the density statement.

<a id="mirror-arc-prime-gate-orthogonal-gap-density"></a>

**At an arbitrary gate depth, can one tell in advance whether the [orthogonal-pole error](#mirror-arc-prime-orbit-origin-residue) reaches its nominal lattice bound?** `ARGUED` Put $N=5^d$ and use at most $d$ norm-five rotations from $+e_1$ toward $e_2$. The best squared chord distance is $2k/N$, where $k$ is the smallest positive integer satisfying

$$
k\le N,\qquad k\equiv1\bmod4,\qquad k(2N-k)\text{ is a sum of two integer squares}.
$$

The second numerator $B=N-k$ must be divisible by four, and the two remaining squared numerators sum to $N^2-B^2$. Conversely, the candidate product is one modulo eight since $N$ is odd and $4\mid B$. In any representation by two squares, one entry is odd and the other divisible by four. Put the odd entry in the first coordinate and choose its sign to be one modulo four. The triple then has the residue of $+e_1$ and is reachable by the [modulo-25 descent](#mirror-arc-prime-orbit-origin-residue). Taking $k=N$ always works.

In particular, the ideal value $2/N$ is attained exactly when every prime congruent to three modulo four in $2\cdot5^d-1$ has even exponent. This uses the integer sum-of-two-squares criterion. A prime congruent to three modulo four dividing a sum of two squares divides both entries, giving necessity by repeated division. Sufficiency follows from splitting of primes congruent to one modulo four in the Gaussian integers and multiplicativity of the norm.

The primes three and seven alone exclude attainment at a set of depths of natural density exactly $25/48$. For $p=3,7$ the order of $5$ modulo $p$ is $p-1$ and its power $5^{p-1}$ modulo $p^2$ is respectively $7,43$. Applying the binomial theorem to successive $p$th powers gives order $(p-1)p^{j-1}$ modulo $p^j$. The congruence $2\cdot5^d=1\bmod p^j$ thus has one solution per period of that length. The density of depths with exponent exactly $j\ge1$ is $p^{-j}$. Summing over odd $j$ gives $p/(p^2-1)$. Truncating to $j<J$ omits a set of upper density at most $1/((p-1)p^{J-1})$, establishing natural density for the sum. The solutions modulo three have odd depth and the solutions modulo seven have $d=2\bmod6$, so these sets are disjoint. Their densities add to $3/8+7/48=25/48$. Other primes congruent to three modulo four can also obstruct attainment.

## Finite calibration and stability of native path clocks

<a id="native-clock-hurwitz-finite-path-clock-condition"></a>

**To make every equal-depth route with common endpoints in the [64-gate family](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source) take equal time, must the observer inspect arbitrarily long histories?** `MODEL` The twenty-four signed Hurwitz rotors are vertices. A step from $x$ can reach every vertex except $-x$, including a wait at $x$. Give each step an additive clock increment $W(x,y)$ depending only on its endpoint labels. Require equal total readings for any two admissible two-step paths with common endpoints.

`ARGUED` Comparing $x,x,y$ with $x,y,y$ gives a common wait cost $c$. Subtract this from every increment to obtain $d$. A wait pair compared with a backtrack gives $d(x,y)=-d(y,x)$. When $x\to z$ is available, compare a route through $y$ with a wait and the direct edge to get $d(x,y)+d(y,z)=d(x,z)$. Fix a north pole $p$ and put $\phi(x)=d(p,x)$ for $x\ne-p$. Set $\phi(-p)=d(p,t)+d(t,-p)$ for any $t\ne\pm p$. The two-step test makes this independent of $t$. The triangle identity fixes edges away from the south pole, and the definition and antisymmetry cover its incident edges. Thus every admissible edge has
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
Conversely any $m$-step route then takes time $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$. This proves both directions of the two-step criterion. Requiring reciprocal edge times in addition makes the vertex potential constant and all steps equally long. If inserting one wait must also preserve the duration, then $c=0$. With nonnegative costs in both directions every step would then have zero cost. Applying this test to one versus two orthogonal turns requires specifying the duration of a turn and its relation to a gate step.

<a id="native-clock-hurwitz-finite-clock-stability"></a>

**If [two-step timing tests](#native-clock-hurwitz-finite-path-clock-condition) resolve a discrepancy only to $\epsilon$, how does it propagate to a longer route?** `MODEL` Assume the true time totals on any two two-step paths with common endpoints differ by at most $\epsilon$. Fix $p$ and a vertex $t\ne\pm p$. Set $c=W(p,p)$, $\phi(x)=W(p,x)-c$ for $x\ne-p$, and $\phi(-p)=W(p,t)+W(t,-p)-2c$.

`ARGUED` On an edge away from the south pole, compare $p,x,y$ with $p,p,y$ to obtain $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$. For a non-wait edge into the south pole compare $p,x,-p$ with $p,t,-p$, again giving $\epsilon$. For a non-wait edge out of the south pole compare $t,-p,y$ with $t,p,y$ and use $|W(p,t)+W(t,p)-2c|\le\epsilon$, giving $2\epsilon$. Compare the waits at $p,t$ and then at $t,-p$ along their common edges to bound the south-pole wait error by $2\epsilon$. Every edge therefore satisfies
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
Summing along a path cancels the intermediate potential values. An $m$-step clock differs from $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$ by at most $2m\epsilon$. Two routes of the same depth and endpoints then differ by at most $4m\epsilon$. These bounds use the measured two-step tolerance directly.

<a id="native-clock-native-unitary-flat-transport"></a>

**Replace the [two-step clock comparison](#native-clock-hurwitz-finite-path-clock-condition) by a comparison of full pointer or spin transport. Can short routes certify all equal-depth routes?** `MODEL` Use probe spaces of the same dimension at every vertex and give each native edge a unitary $U_{xy}$. Compare complete products with calibrated reference phases. The route from $x$ through $y$ to $z$ gives $U_{yz}U_{xy}$. Include waits.

`ARGUED` At a reference vertex $p$ put $C=U_{pp}$ and take $G_x=U_{px}C^\dagger$ for $x\ne-p$, so $G_p=I$. For the south pole use $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$ with $t\ne\pm p$. Two-step equality makes this independent of $t$. Comparing $p,x,y$ with $p,p,y$ gives $U_{xy}=G_y C G_x^\dagger$ on edges away from the south pole. Edges into the south pole follow from its definition. For an edge leaving it, compare $t,-p,y$ with $t,p,y$ and use $U_{tp}U_{pt}=C^2$. The south-pole wait follows by comparing $-p,-p,t$ with $-p,t,t$.

Multiplication along a route cancels every intermediate $G_x^\dagger G_x$. The transport from $x$ to $y$ in $m$ steps is consequently $G_y C^m G_x^\dagger$ for every such route. Conversely this form passes all two-step tests. The criterion concerns the full operator being compared. A spin sign invisible to an ordinary pointer requires a coherent reference to be read.

<a id="native-clock-finite-gain-flat-clock-alias"></a>

**Can near-dark readings at finitely many gains bound the magnitude of a [two-step clock discrepancy](#native-clock-hurwitz-finite-path-clock-condition) $D$?** `MODEL` Use the paired Poisson zero clock with port probability $p_g(D)=[1-F_\eta(gD)]/2$. Every zero has positive mass. Exact darkness at one nonzero gain requires every $\gamma gD$ to be a whole cycle. For $gD\ne0$, use the frozen RH theorem [@thm-ou-ch03-imported-rh] and the [sharp Landau sum in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). For each fixed nonzero integer $k$, take $x=e^{|kgD|}>1$. Then $\sum_{0<\gamma\le T}e^{ikgD\gamma}=O_{k,gD}(T)$. Divide by the zero count with multiplicity $N(T)\sim T\log T/(2\pi)$ and apply Weyl’s criterion to get equidistribution on the circle. Exact darkness therefore forces $D=0$.

`ARGUED` Now prescribe finitely many gains $g_1,\ldots,g_k$ and any positive tolerance. Keep finitely many zeros whose remaining probability mass is less than half the tolerance. Simultaneous integer approximation to the retained $g_j\gamma/(2\pi)$ gives arbitrarily large integers $D$ returning all phases close to whole cycles. A common exact period can be multiplied arbitrarily. Otherwise simultaneous approximation gives an unbounded recurrence sequence. Each retained contribution can be made arbitrarily small and every omitted contribution to each port is bounded by the omitted mass.

This also occurs in a gate graph with positive clocks. Increase one native edge time by $D$ above a common positive beat. Two-step differences have values among $0,\pm D,\pm2D$. Include the original gains and their doubles in the simultaneous approximation. Every tested dark port can then be below tolerance while a true two-step discrepancy reaches $D$. An inference from finite-precision fixed-gain data therefore needs a delay bound or additional gain sampling.

<a id="native-clock-minimum-native-clock-comparison-bank"></a>

**How many two-step clock differences certify the [equal-depth timing law](#native-clock-hurwitz-finite-path-clock-condition) on all native routes?** `MODEL` Assign one unknown real time to each directed edge, including waits. A comparison returns one scalar difference between two two-step paths with common endpoints. Each of twenty-four rotors has twenty-three outgoing edges, for $552$ unknowns.

`ARGUED` The equal-time model has one beat duration and twenty-four vertex potentials modulo a common additive constant, hence dimension $24$. Specifying this subspace by linear comparisons requires at least $552-24=528$ independent differences. Nonnegative edge times give the same lower bound since a strictly positive constant clock admits small perturbations in any undetected direction.

Exactly $528$ suffice. Fix poles $p,S=-p$ and a third point $t$. The twenty-three edges out of $p$ and the edge $t\to S$ are free. Use one common-endpoint comparison for each remaining edge:

| Edge being determined | First two-step route | Second two-step route |
| --- | --- | --- |
| $x\to y$ away from $S$, $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$, $x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$, $y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

In table order each equality fixes a new edge. Passing all comparisons forces the vertex-potential formula and attains the lower bound. With tolerance $\epsilon$ per comparison, the [edgewise estimates](#native-clock-hurwitz-finite-clock-stability) give a discrepancy at most $4m\epsilon$ between two $m$-step paths with common endpoints.

<a id="native-clock-native-address-clock-ranks"></a>

**The [528 endpoint-clock comparisons](#native-clock-minimum-native-clock-comparison-bank) pool gate addresses that follow the same edge. What if each address carries its own clock?** `MODEL` Record the signed initial rotor $x$ and the gate address $g=(l,r)$, with destination $T_gx=l x r^{-1}$. There are $64$ addresses at each of $24$ registers, giving $1536$ local durations. Require equality of all address histories with the same depth and endpoints.

`ARGUED` Select a representative address on each directed edge and compare it with every other address reaching the same endpoint from that source. If the comparison must use two steps, append the same wait address to both alternatives. Pooling clocks on each edge takes $1536-552=984$ independent differences. The additional $528$ endpoint comparisons give $1512$ in total. The flat clock model still has dimension $24$, so this count is minimal for scalar linear comparisons.

A different instrument assigns a time $w_g$ to each address independently of the register. Passing all the route comparisons requires $w_g=c+\phi(T_gx)-\phi(x)$. Each $T_g$ permutes a finite set. Summing around one full cycle of that permutation gives $w_g=c$. The converse follows immediately, so all sixty-four addresses must take equal time for this instrument. Restricted to its $64$-dimensional parameter space the comparisons have a one-dimensional nullspace. A basis of $63$ independent comparisons can therefore be selected. The counts depend on which variables the clock actually registers.

## Native address phases, labels and closed-path calibration

<a id="native-clock-native-address-flat-phase-characters"></a>

**If each of the sixty-four addresses supplies a register-independent unit phase, does equality along common-endpoint routes of equal depth force a common phase on every address?** `MODEL` On the signed Hurwitz group $G$ use the same $z_{lr}$ at all inputs $x$ for the address taking $x$ to $l x r^{-1}$. Compare phases with a calibrated reference. Apply the [two-step transport criterion](#native-clock-native-unitary-flat-transport) in one dimension after comparing parallel gate addresses. It gives $z_{lr}=C f(l x r^{-1})/f(x)$ for a unit constant $C$ and a circle-valued function normalized by $f(1)=1$.

`ARGUED` Fix the right trigram and compose the permutation for one left trigram with the inverse for another. This produces pure left multiplication by $l_1 l_2^{-1}$. Since every address has a register-independent multiplier, the ratio of the two $f$ readings under each such left translation is independent of $x$. Trigram quotients cover every group element except $-1$, and hence generate $G$. Thus $f(hx)=f(h)f(x)$ for all $h,x$, so $f$ is a character $\chi$. Conversely every character gives equal phase at fixed depth and endpoints, with

$$
z_{lr}=C\,\chi(lr^{-1}).
$$

The commutator subgroup of the binary tetrahedral group is $Q_8$, with cyclic abelianization of order three. Up to a common phase there are exactly three settings. They differ by endpoint phases. If the phases come from one set of real address times and common-endpoint equality holds at two nonzero gains of irrational ratio, every real clock difference must vanish: a nonzero difference cannot be a whole cycle at both gains. The corresponding [real address clocks](#native-clock-native-address-clock-ranks) must then take equal time.

<a id="native-clock-random-gain-flat-clock-certificate"></a>

**How can [fixed-gain recurrence](#native-clock-finite-gain-flat-clock-alias) be removed so that dark-port counts bound a true time difference?** `MODEL` On every trial draw a gain uniformly on $[0,G]$, independently of the Poisson-weighted zero ordinate. Let $\gamma_1$ be the smallest positive ordinate. Set $\operatorname{sinc}(x)=\sin(x)/x$ with value one at zero. Averaging the gain gives dark-port probability $\bar p=[1-\mathbb E_\gamma\operatorname{sinc}(G\gamma D)]/2$.

`ARGUED` For $0\le x\le1$ the sine Taylor bound gives $1-\operatorname{sinc}(x)\ge19x^2/120$. The sinc function decreases from one to $\pi$ in its argument, and for $x>\pi$ it is at most $1/\pi$. Together with $|\gamma|\ge\gamma_1$ this gives

$$
\bar p\ \ge\ \frac{19}{240}\min\{(G\gamma_1D)^2,1\}.
$$

An upper bound $b<19/240$ for this average therefore implies $|D|\le\sqrt{240b/19}/(G\gamma_1)$ without a prior bound on the delay.

Run $n$ independent trials on each of the [528 two-step comparisons](#native-clock-minimum-native-clock-comparison-bank). If at least one true port probability exceeds $b$, the probability that every port stays dark is at most $(1-b)^n$, already bounded by the $n$ observations on that one comparison. The prespecified all-dark certification rule thus controls the probability of a false certificate. When it passes, use the displayed delay bound as the per-comparison tolerance $\epsilon$. It gives the global bound $4m\epsilon$ for any two $m$-step paths with common endpoints.

<a id="native-clock-native-character-optimal-erased-endpoint"></a>

**When all equal-depth paths to a given endpoint agree in phase, which measurement can still identify the address phase setting?** `MODEL` Start the [coherent sixty-four-gate sum](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum) at the identity program and fix the depth $m\ge1$. Select one of the three [address characters](#native-clock-native-address-flat-phase-characters) with equal priors, indexed by $k=0,1,2$. Write $\omega=e^{2\pi i/3}$. Project each fresh control back onto the uniform superposition and retain the final program when every projection succeeds. Let $|j\rangle$ be the normalized uniform superposition of the four programs in coset $j$. Set $t=4^{-m}$ and $a=(1+2t,1-t,1-t)/3$. The accumulated character depends only on the endpoint coset. The retained state is $\sum_{j=0}^2 b_j\omega^{kj}|j\rangle$, where $b=a/\|a\|_2$. Counting the programs in the original basis gives the same distribution for all three settings.

`ARGUED` Allow any measurement on a single retained state. Equal priors allow simultaneous cyclic averaging of the measurement and its guess labels without changing mean performance. In this covariant measurement the effect $E_0$ for guessing zero has every diagonal entry equal to $1/3$ on the three-dimensional coset span. Positivity bounds the magnitude of every off-diagonal entry by $1/3$. The success probability is at most $(\sum_j b_j)^2/3$, attained by measurement in the discrete Fourier basis. Thus

$$
P(\text{correct}\mid\text{all erasures succeed})=\frac1{1+2\cdot16^{-m}},\qquad
P(\text{all erasures succeed and guess is correct})=\frac1{12}.
$$

One and two steps give conditional success probabilities $8/9$ and $128/129$. Counting every preparation multiplies this probability by the erasure success rate $(1+2\cdot16^{-m})/12$. A rejected trial gives no identification result under this scoring rule.

<a id="native-clock-hurwitz-minimum-interior-relabels"></a>

**What is the fewest local changes needed to connect two $m$-step paths with the same endpoints on the [twenty-four signed rotors](#native-clock-hurwitz-finite-path-clock-condition)?** `MODEL` Each change replaces one interior vertex, keeping both adjacent steps executable. Put $c_i=(-1)^i x_i$. The native rule $x_{i+1}\ne-x_i$ becomes the requirement that neighboring colors differ. Let $a,b$ be the two color sequences and $D$ their set of differing interior sites. Insert a swap edge between adjacent sites if their colors exchange places, so $a_i=b_{i+1}$ and $a_{i+1}=b_i$. Write $\nu$ for the smallest number of sites meeting every swap edge.

`ARGUED` The minimum number of changes is $|D|+\nu$. Every differing site must change. In an initially swapped pair the first site to move cannot go straight to its target, so at least one endpoint needs a temporary color. The sites making extra moves cover all swap edges. To attain the bound, give each site of a minimum cover a temporary color, avoiding its own initial and target colors and the initial, target and current colors of both neighbors. Twenty-four colors suffice. Next require any neighbor whose current color blocks a site's target to move before that site. On a line a directed cycle of such dependencies could only join two adjacent sites waiting on each other. The temporary colors broke each original mutual dependency and introduced none. Recolor in the remaining precedence order to reach the target.

For $m-1$ interior sites the worst case takes $(m-1)+\lfloor(m-1)/2\rfloor$ changes. Even-indexed interior sites cover every swap edge. Alternating two colors absent at the endpoints, and swapping them throughout the interior, attains the count. If each legal two-step replacement changes the total clock reading by at most $\epsilon$, the discrepancy between the two specified paths is at most $(|D|+\nu)\epsilon$. The move count is exact. Attaining the time bound from the triangle inequality additionally requires compatible local errors.

<a id="native-clock-native-fractional-clock-gate-law"></a>

**Can one uniform update of the sixty-four gates be divided into two half ticks with exactly the same endpoint readings?** `MODEL` Use the twelve [projective rotor programs](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum), writing the input as $x\in A_4$ with Klein four subgroup $H$. This experiment samples the address classically. The eight trigram rotors uniformly fill the two nonidentity cosets of $A_4/H$. For tick length $t>0$, assign total probability $s_t=(1+2\cdot4^{-t})/3$ uniformly among the thirty-two addresses with matching left and right cosets, and distribute the rest uniformly among the other thirty-two.

`ARGUED` At any input the output $l x r^{-1}$ is uniform within a given endpoint coset. Fix the left and right cosets and one right rotor. Varying the left rotor over its four labels sweeps out that endpoint coset. The quotient increments have probabilities $s_t,(1-s_t)/2,(1-s_t)/2$. Thus the three quotient Fourier multipliers of the transition matrix $K_t$ are $1,4^{-t},4^{-t}$, and all within-coset zero-sum components are erased. For positive tick lengths this gives $K_tK_u=K_{t+u}$ exactly. At a full tick $s_1=1/2$ recovers the uniform gate, while two half ticks with $s_{1/2}=2/3$ give exactly its endpoint transition matrix.

On the three observable cosets the transitions tend to the identity as $t\downarrow0$. Their continuous-time generator has off-diagonal entries $(\log4)/3$ and diagonal entries $-2(\log4)/3$. On the twelve labels any positive subdivision immediately averages within the starting coset in the zero-time limit. The right limit is the coset-averaging projection. A continuous homogeneous finite-state Markov semigroup starting from the twelve-dimensional identity gives an invertible matrix exponential at every finite time, whereas the full-tick matrix has rank three. The half tick here is specified by its address probabilities. Relating it to a spatial right turn requires a turn protocol.

## Observer axes and rational angular quadrature

The observation axis fixes the coordinate read at a node. In rational angular quadrature that readout enters a polynomial coefficient.

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**Which value enters the middle elementary symmetric sum?** `MODEL` For $2d$ inputs, sum the products of the reported values over subsets of exactly $d$ indices. For rational-frame quadrature, the coefficient of $z^d$ in $\prod_{j=1}^{2d}(z-z_j)$ is $(-1)^d$ times this sum, with $z_j=1+4u_j$. For $d=1$ the inputs $0$ and $1$ give coefficient $-(1+5)=-6$.

At each selected index $j$, the observer reads $u_j$ and supplies $1+4u_j$ to the product. Over the integers, inputs $0$ and $1$ give $1$ and $5$, respectively. If the observer instead reports zero on every input, take $d=1$. The two singleton subsets then contribute $0+0=0$. This example shows how the middle coefficient depends on the node readout. [Lean registration of the observer readout](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)
