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

## Observer axes and rational angular quadrature

The observation axis fixes the coordinate read at a node. In rational angular quadrature that readout enters a polynomial coefficient.

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**Which value enters the middle elementary symmetric sum?** `MODEL` For $2d$ inputs, sum the products of the reported values over subsets of exactly $d$ indices. For rational-frame quadrature, the coefficient of $z^d$ in $\prod_{j=1}^{2d}(z-z_j)$ is $(-1)^d$ times this sum, with $z_j=1+4u_j$. For $d=1$ the inputs $0$ and $1$ give coefficient $-(1+5)=-6$.

At each selected index $j$, the observer reads $u_j$ and supplies $1+4u_j$ to the product. Over the integers, inputs $0$ and $1$ give $1$ and $5$, respectively. If the observer instead reports zero on every input, take $d=1$. The two singleton subsets then contribute $0+0=0$. This example shows how the middle coefficient depends on the node readout. [Lean registration of the observer readout](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)
