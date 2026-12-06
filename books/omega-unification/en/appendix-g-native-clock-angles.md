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

## Angular precision of native Hurwitz gates

<a id="angular-octant-hurwitz-angular-leakage-law-detail"></a>

**What fraction of a primitive boundary signal remains outside the scalar port on average?** `MODEL / ARGUED` Sample the coprime pairs $p,q\ge1,\ p^2+q^2\le R^2$ uniformly. Let $\ell$ denote the complementary intensity after choosing the [best native gate](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor). For $0\le a\le1/2$, as $R\to\infty$ one has
$$
\Pr(\ell\ge a)\longrightarrow\frac{2}{\pi}\arcsin(1-2a),\qquad
\mathbb E\,\ell\longrightarrow\frac12-\frac1\pi.
$$
Writing $\theta=\arg(p+iq)$ gives $\ell=(1-|\cos4\theta|)/2$. In a fixed sector of width $\Delta$ the number of all lattice points is $\Delta R^2/2+O(R+1)$ since only boundary unit cells affect the area estimate. Möbius inversion over common divisors gives $\Delta R^2/(2\zeta(2))+O(R\log(2R))$ primitive points. Thus $\theta$ is asymptotically uniform, $4\theta$ ranges over a full circle, and integration gives the stated formulas. In particular, the limiting fraction is $1/3$ at $a=1/4$.

`CERT` The finite closed-disk certificate uses $p,q\in\mathbb Z_{\ge1}$, $\gcd(p,q)=1$, and $p^2+q^2\le1000^2$. Enumerate $p=1,\dots,999$ in increasing order and, for each $p$, enumerate $q=1,\dots,\lfloor\sqrt{1000^2-p^2}\rfloor$ in increasing order. Keep the coprime pairs. Put $N=(p^2+q^2)^2$ and apply the exact integer test

$$
2\left|N-8p^2q^2\right|\le N.
$$

Equivalently, compare $2\left|p^4-6p^2q^2+q^4\right|$ with $(p^2+q^2)^2$. The enumeration gives $477443$ primitive addresses, of which $159148$ pass the $\ell\ge1/4$ threshold.

`NUM` On the same enumeration, compute $\ell=(N-\left|p^4-6p^2q^2+q^4\right|)/(2N)$ by forming each numerator and denominator as integers and dividing in IEEE 754 binary64. Starting at zero, add the results one at a time in the order above, then divide by the number of addresses. This gives $0.18168106987945665$, which rounds to $0.1816811$ at seven decimal places.

`ARGUED` The limiting mean intensities of the bright and complementary ports give the residue shares at the [real pole of the unnormalized rim moment](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-zeta-collision). The sector remainder is uniform in the angles since the total length of the arc and both radii is uniformly bounded at each $R$. Each superlevel set of $\ell$ consists of a bounded number of sectors. Integrating over levels therefore gives the same $O(R\log(2R))$ counting remainder for the weighted sum. Partial summation in $u=3s/2$ gives a holomorphic remainder on $\Re u>1/2$. Consequently the optimal bright port carries the fraction $1/2+1/\pi$ of the total residue at $s=2/3$ and the complementary port carries $1/2-1/\pi$. The finite root corners and the common analytic factors on the three edges preserve these residue ratios. These statements concern the real pole.

<a id="angular-octant-hurwitz-pell-envelope-detail"></a>

**Which rational addresses approach the native half-intensity limit most closely?** `MODEL / ARGUED` For the [fixed scalar port](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor) let $\ell(p,q)$ be the complementary intensity after choosing the best native gate. By reflecting the edge take $p\ge q\ge1$, and write $N=p^2+q^2$. Its gap from $1/2$ satisfies
$$
\frac12-\ell(p,q)\ \ge\ \frac{\sqrt{2N^2-1}}{2N^2}.
$$
Equality holds precisely when $|(p-q)^2-2q^2|=1$. Put $x=(p^2-q^2)/N,\ y=2pq/N$, both nonnegative. Irrationality of $1+\sqrt2$ makes the integer $p^2-2pq-q^2$ nonzero, so $d=|x-y|\ge1/N$. The identity $x^2+y^2=1$ gives $2(1/2-\ell)=|x^2-y^2|=d\sqrt{2-d^2}$. The right side increases strictly for $0\le d\le1$. Substitution of $1/N$ gives the bound and equality condition.

Start from $(2,1)$ and iterate $(p,q)\mapsto(2p+q,p)$. The quadratic form $p^2-2pq-q^2$ changes sign at each step and coprimality is preserved. This yields infinitely many addresses attaining equality. The first four norms $N=5,29,169,985$ give twice the gap as $7/25,41/841,239/28561,1393/970225$. Along this path $1/2-\ell\sim1/(\sqrt2\,N)$, specifying the arithmetic rate at which the hardest two-port balance is approached.

<a id="angular-octant-native-parity-priority-detail"></a>

**Can a fixed first-divisible gate choose the brightest output at every boundary address?** `MODEL / ARGUED` Encode the input in four integer registers and declare a §38.18 bilateral gate eligible when its output lies in $\mathbb Z^4$. For the address in the [optimal scalar readout](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor), put $A=p^2-q^2,\ C=2pq,\ d=\gcd(A,C)$ and use the reduced integer payload $V=(A,C,0,0)/d$. Read the direction after normalization and test divisibility on the integer payload.

For any integer quaternion $V$, split the gates by the Hamming distance of their two trigrams. The $8+24=32$ even-distance gates are always eligible. The remaining 32 odd-distance gates are eligible precisely when the sum of the four input coordinates is even. Indeed $H(V)=(u_\alpha V\bar u_\alpha)(u_\alpha\bar u_\beta)$. Conjugation first permutes the three imaginary coordinates with signs. At even distance the last factor is a signed coordinate unit, so the entire gate is a signed permutation. At odd distance all four coordinates of the last factor are $\pm1/2$. Each output is then half a signed sum of all four input coordinates, giving the same parity test. An integral output preserves the squared norm and therefore also the parity of the coordinate sum in later frames. Induction gives an exact criterion for a word to be legal step by step. From an even coordinate sum every prefix of every word runs on integer registers. From an odd sum every prefix is legal if and only if every gate in the word has even distance. For an odd-distance gate $H$, the product $H^{-1}H$ always returns the input, although its first step already fails at an input of odd coordinate sum. [Endpoints and prefixes of integer gates](ch03-s04-s11-composable-smoothing-windows.md#ou-window-integer-gate-fusion) The criterion can be checked on 64 gates and all 16 input parity classes.

The reduced edge payload always has odd coordinate sum. Opposite parities of $p,q$ give $d=1$. When both are odd, $d=2$, with $A/2$ even and $C/2$ odd. No odd prime can divide both $A,C$ since $p,q$ are coprime. Thus precisely the 32 even-distance gates pass, including choices that bring either the real or the $\mathbf i$ axis into the scalar port. Address-dependent priority needs just the comparison bit between $A^2$ and $C^2$ to attain the optimal brightness. With one fixed list and its first eligible gate, every reduced edge address selects the same gate. Even when the lists may vary with the frame number, an address-independent priority schedule and stopping time force the same word of signed permutations at every input by induction. A fixed terminal scalar readout then always pulls back to the same axis. The addresses $(2,1)$ and $(4,1)$ have reduced payloads starting with $(3,4)$ and $(15,8)$, even agreeing coordinate by coordinate modulo two. The first has a strict optimum on the $\mathbf i$ axis, the second on the real axis. At least two distinguishable priority choices are therefore necessary in this model. The comparison bit attains the bound in a single frame. Doubling the payload opens the other 32 gates, so an integer divisibility model must specify the register normalization along with the ray.

<a id="angular-octant-priority-bit-angular-precision-detail"></a>

**How much angular precision does it take to read a single priority bit?** `MODEL / ARGUED` Take $p\ge q\ge1$ and measure the angle $\phi$ of the boundary direction $g=(x,y)$ in the fixed real and $\mathbf i$ axes. Route the closer axis to the scalar port. Allow arbitrary angular error up to $\eta$ and let the instrument compare using only the reported angle. The angular margin of a given address from the decision boundary is
$$
d(p,q)=\arcsin\frac{|p^2-2pq-q^2|}{\sqrt2\,N}
\ \ge\ \arcsin\frac{1}{\sqrt2\,N}.
$$
Indeed $\sin|\phi-\pi/4|=|x-y|/\sqrt2$. The optimal axis is robust when $\eta<d(p,q)$, and at $\eta=d$ a tied report is possible. The [Pell equality addresses](#angular-octant-hurwitz-pell-envelope-detail) approach from alternating sides. At sufficient depth any fixed positive error accommodates two addresses with opposite strict optimal axes. If $N\le X$ is known, $\eta<\arcsin(1/(\sqrt2 X))$ suffices uniformly.

The scale is also necessary for an instrument required to recover every strict winner from the angle report alone. Take two successive Pell equality rays. Their norm ratio tends to $(1+\sqrt2)^2$. They lie on opposite sides, separated by the sum of their margins. Taking the larger norm to be the last one at most $X$ makes both norms comparable to $X$. An angular error of order $1/X$ can therefore merge the two reports at their midpoint. For a uniform angular precision measured as $2^{-b}$ and assessed using the corresponding worst-case angular error, this takes $b=\log_2X+O(1)$ precision bits. The terminal control remains a binary choice. Storing rational coordinates and comparing integers gives a different input model.

## Oriented one-turn and two-turn spinor readings

<a id="angular-octant-one-two-cyclic-frame-orientation-detail"></a>

**How much path information can a change of viewing frame align after one native gate versus two?** `MODEL / ARGUED` Take the §38.18 equal-trigram gate $C(h)=u h\bar u$, with $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. In the fixed basis $C$ cycles $\mathbf i,\mathbf j,\mathbf k$ and fixes scalars. For a [root-edge input](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor) $g=x+y\mathbf i$, the one- and two-gate endpoints are $x+y\mathbf j$ and $x+y\mathbf k$. Both have scalar intensity $x^2$, and their Euclidean inner product in the common frame is $x^2$, so their projective overlap (the squared Euclidean inner product) is $x^4$. At $(x,y)=(3/5,4/5)$ it is $81/625$. Assigning one external tick to the single gate and half a tick to each of the two gates gives equal external durations. This schedule is an additional input. [Bilateral gate definition in Quantum Geometry §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247)

An orientation-preserving rational orthogonal frame $T$ can fix the scalar axis and $\mathbf i$ pointwise and send $\mathbf j\mapsto\mathbf k,\ \mathbf k\mapsto-\mathbf j$. Then $Tg=g$ and $T(Cg)=C^2g$ on the entire root edge. At the next concatenation $T(C^2g)=x-y\mathbf j$, whereas $(C^2)^2Tg=x+y\mathbf j$. At the rational input above these endpoints even have distinct projective directions. Any word of native bilateral gates fixing scalars and $\mathbf i$ pointwise must act by conjugation with a Hurwitz unit commuting with $\mathbf i$. The choices are $\pm1,\pm\mathbf i$. They all preserve the line of $\mathbf j$, so the native words cannot realize even this one-step endpoint calibration.

If a single linear orthogonal frame $J$ must fix the input plane pointwise, with $J(1)=1$ and $J(\mathbf i)=\mathbf i$, and satisfy $JC=C^2J$ for arbitrary concatenation, the basis relations force $J\mathbf j=\mathbf k,\ J\mathbf k=\mathbf j$. This swap is norm preserving, has determinant $-1$, and works for every concatenation. Permitting an orientation reversal of the viewing frame thus gives a testable difference. The common scalar slice, external schedule, one-endpoint calibration, and simultaneous calibration of all words have explicit conditions in this model.

<a id="ou-right-corner-quartic-echo"></a>

**A quartic readout of the right-corner echo.** `MODEL` Classical RH [@thm-ou-ch03-imported-rh] gives the form $1/2+\mathrm i\gamma$ for a zero with positive ordinate. Give both legs length $\epsilon=2\arctan(1/(2\gamma))$. Traverse the two legs of a right spherical corner and close the loop along the reverse direct arc joining its endpoints. The standard Hopf connection gives the half-area phase $\arctan(1/(4\gamma^2))$. Repeating the loop $196$ times rotates a transverse input $j$ by conjugation through $\phi_\gamma=392\arctan(1/(4\gamma^2))$. Each trial applies this full block followed by a full inverse block. Hold the height fixed within each block and either reuse the first height or draw once more independently from the same law.

Mount the input $j$ and the ordered analyzer axes $j,k$ in the forward frame. Draw each block's right trigram independently and uniformly, also independently of the heights. Pulled back to the forward frame, the backward axis is $+i$ or $-i$ for $16$ pairs each, and $+j,-j,+k,-k$ for $8$ pairs each, out of $64$. For the final unit vector, let $z$ be its axial coordinate and $x_\delta,y_\delta$ its coordinates along the two analyzer axes turned by $\delta$ from $j,k$. Read $P_\delta=z^4+x_\delta^4+y_\delta^4$. With a common frame the blocks cancel at a shared height, and a redraw gives the real mean fourth harmonic $|\mathbb E e^{4\mathrm i\phi_\gamma}|^2$. The two height couplings therefore give the same mean at $\delta=\pi/8$ in a common frame.

Draw uniformly from the first three tabulated positive ordinates in $(14,28]$. Average over the $64$ right-trigram pairs, then compare the average over equal heights with the average over all ordered height pairs. With independent frames, sharing minus redrawing gives approximately $+0.038709$ at $\delta=0$ and $-0.010754$ at $\delta=\pi/8$. The first gap is exactly $(9/64)\operatorname{Var}(\cos(4\phi_\gamma))$. The second readout includes $z^4$ because the backward rotation can tip the vector out of the forward transverse plane. [Derivation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7313901996)

<a id="angular-octant-one-two-signed-spinor-witness-detail"></a>

**Does the one-gate versus two-gate alignment retain its sign in the spinor lift?** `MODEL / ARGUED` Use the [frame fixing the input plane and swapping $\mathbf j,\mathbf k$](#angular-octant-one-two-cyclic-frame-orientation-detail) $J$, and the elementary spinor $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. On imaginary three-space, $J$ and $-J$ induce the same conjugation on rotations. The latter is a half-turn about $\mathbf j-\mathbf k$, implemented with the rational quaternion $n=\mathbf j-\mathbf k$ by $S(h)=nhn^{-1}$, where $n^{-1}=(-\mathbf j+\mathbf k)/2$. The map $S$ supplies an identity-preserving spinor realization of the change of rotation frame.

Since $S$ negates $\mathbf i+\mathbf j+\mathbf k$, it sends $u$ to $\bar u$. Direct multiplication gives $u^3=-1,\ u^6=1$. Fix the same signed rotor $u$ for each elementary $C$. Then for every $m\ge0$, $S(u^m)=u^{-m}=(-1)^m\,u^{2m}$.

The rotation endpoints match for all $m$, while the signed words differ by a minus sign for odd $m$. At the shortest positive common projective closure, $m=3$, their signed endpoints are $-1,+1$. This gives the spinor closure in §30.8 a concrete pair of rational words.

A squared overlap erases this sign. Supply an equal-amplitude, phase-locked reference arm in the identity state and prescribe bright intensity $\|(1+h)/2\|^2=(1+\Re h)/2$. The two readings are $3/4,1/4$ at $m=1$ and $0,1$ at $m=3$. This measurement requires the relative sign and reference arm. Observing conjugation alone or observing a projective direction gives the endpoints aligned in the $J$ frame.

### Recovering an oriented phase from three right-trigram means {#ou-fiber-three-right-bit-means}

Which labels from the square law suffice to distinguish the direction of a turn with a scalar detector? [The square law with labels erased](appendix-a-hopf-fiber-clocks.md#ou-fiber-hidden-native-phase) **MODEL / ARGUED.** Use classical RH [@thm-ou-ch03-imported-rh] to take zeros on the critical line. Draw a positive ordinate $\gamma$ uniformly with analytic multiplicity from $(T,2T]$. Load the signs of $\cos(\gamma\log p)$ into the left and right trigrams in order $p=2,3,5\mid 7,11,13$, treating ties as positive. Use the product Haar limit of the six bits. The direct arc runs from $i$ to $k$. The two folded arcs through $\pm j$ add a positive or negative quarter turn at the same endpoint. Write the terminal spinor as $q_\phi=(1-j)e^{i\phi/2}/\sqrt2$ in an oriented frame shared by both routes, with an unknown common reference phase. On each shot use the newly drawn left trigram $a=(x,y,z)$ and right trigram $b=(u,v,w)$ to apply $L_a q_\phi\bar R_b$, where $L_a=(1+xi+yj+zk)/2$ and $R_b$ has the same form. Read the signed component of $H_i$ along $zj$, set by the left bit at prime $5$. Both routes and all bins share an unknown offset $o$ and positive gain $g$. [Six-prime gate-word law](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

The pulled-back axis $V=\bar R_b iR_b$ has $j,k$ components $(uv-w)/2$ and $(uw+v)/2$. The phase rotation changes the $k$ component to $V_k\cos\phi+V_j\sin\phi$. Conjugation by $(1-j)/\sqrt2$ sends $k$ to $-i$ and fixes $j$. After conjugation by $L_a$, the $j$ components of the images of $i,j$ are $(xy+z)/2$ and zero, respectively. The geometric score is therefore $-(1+xyz)(V_k\cos\phi+V_j\sin\phi)/2$. Put $U=g(\cos\phi,\sin\phi)$. Averaging over the left trigram and $u$ gives the mean $o+(-vU_x+wU_y)/4$ conditional on bits $(v,w)$ at primes $11,13$.

Use the bins $v=-1$, $(v,w)=(1,1)$ and $(v,w)=(1,-1)$, with masses $1/2,1/4,1/4$. The means $Y_1,Y_2,Y_3$ are $o+U_x/4$, $o-U_x/4+U_y/4$ and $o-U_x/4-U_y/4$, so

$$
U_x=2Y_1-Y_2-Y_3,\qquad U_y=2(Y_2-Y_3).
$$

The oriented angle from the direct vector to the folded vector cancels the common reference phase. For $o=1/2$, $g=1/8$ and direct phase zero, the direct, positive-fold and negative-fold means are $(17,15,15)/32$, $(16,17,15)/32$ and $(16,15,17)/32$, respectively. Merging the last two bins gives the same pair $(1/2,1/2)$ for both folds. For any exhaustive partition of the right trigrams into two bins, the two coefficient vectors have weighted sum zero and lie on a line through the origin. Reflecting both route vectors $U$ across that line preserves the means, offset and gain and reverses the direction of the quarter turn.

The $Y_j$ are limiting population means. Finite-height address weights and finite-sample errors in the means require separate bounds. Active vector queries on a fixed gate word instead use a per-query Euclidean error. [Exact bin calculation and quaternion arithmetic](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295446229)

<a id="ou-octant-loop-sign-readout"></a>

**Can an observer who sees only a line tell when its tangent has reversed direction?** Fix an initial frame on triangle $000$ in the level-three octant. Parallel transport along its three short great-circle arcs gives a rotation with $\sin\theta=1/19$. A controller draws a prime power $n$, sets $j=n\bmod 64$, and follows the same oriented circuit $12j$ times. After 60 circuits the signed overlap with the initial tangent is about $-0.999842$. An observer measuring the line reads a squared overlap of about $0.99968455$. The observer knows the calibration and the sampling window. Both the traversal count and the elapsed time are hidden. **MODEL**

Set $G=(16385/16384)^{4096}$ and draw $n$ from $(X,GX]$ with von Mangoldt weights of total mass $W=\psi(GX)-\psi(X)$. With absolute error at most $1/5000$ in the squared reading, the observer can recover every overlap sign in the window starting at $X=4096$. Moving the left endpoint to $4095$ admits $2^{12}$, which calls for zero circuits and can give the same report as the negative overlap after 60 circuits. With worst-case perturbations for each tag, the least attainable weighted error probability is exactly $\log(2)/W$, about $0.06105\%$. In sufficiently large windows this term occurs precisely when the window contains a power of two. The prime number theorem modulo $64$ supplies enough weight at the conflicting odd tag. The repository's frozen classical Riemann hypothesis supplies the square-root remainder with logarithmic factors for the denominator $W$ via the Schoenfeld bound. **ARGUED** [Opposite-sign thresholds, optimal decoder and arithmetic remainder](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7418712180)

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

<a id="ou-native-residue-counter"></a>

**How much observation is needed to generate the sixteen multipliers $5^i$ modulo $64$ using the gates of §38.18?** Keep the raw integer divisibility guard on quaternions and identify opposite signs. The shells of squared norm $1,2,3$ contain $4,12,16$ projective states respectively. Use squared norm $3$, the smallest shell that can hold all sixteen settings. Exactly $32$ of the $64$ gates act on every state of the shell. For each of the $496$ pairs of legal gates, their largest common orbit contains at most $12$ states. **MODEL / ARGUED**

Give the controller three fixed trigram fidelity probes, each with ideal reading $1/12$ or $3/4$. A choice among three gates based only on the current readings visits all sixteen states and returns to the start. For a selector using only current readings, every pair of fixed trigram probes falls short of a full sixteen-state cycle. It repeats reliably at absolute error strictly below $1/3$ in each reading. At the threshold both values admit the report $5/12$, which can force the controller to choose the same gate throughout. Recovering an unknown phase at a single instant takes six fixed trigram probes. Four consecutive readings of the three steering probes also suffice on this cycle. Traversing a complete period evaluates the uniform arithmetic average over the sixteen multipliers. Independent draws for successive preparations require randomization. **MODEL / ARGUED** [Three-gate selector, exhaustive two-probe check and phase decoding](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7420044258)

## Native address phases, labels and closed-path calibration

<a id="native-clock-native-address-flat-phase-characters"></a>

**If each of the sixty-four addresses supplies a register-independent unit phase, does equality along common-endpoint routes of equal depth force a common phase on every address?** `MODEL` On the signed Hurwitz group $G$ use the same $z_{lr}$ at all inputs $x$ for the address taking $x$ to $l x r^{-1}$. Compare phases with a calibrated reference. Apply the [two-step transport criterion](#native-clock-native-unitary-flat-transport) in one dimension after comparing parallel gate addresses. It gives $z_{lr}=C f(l x r^{-1})/f(x)$ for a unit constant $C$ and a circle-valued function normalized by $f(1)=1$.

`ARGUED` Fix the right trigram and compose the permutation for one left trigram with the inverse for another. This produces pure left multiplication by $l_1 l_2^{-1}$. Since every address has a register-independent multiplier, the ratio of the two $f$ readings under each such left translation is independent of $x$. Trigram quotients cover every group element except $-1$, and hence generate $G$. Thus $f(hx)=f(h)f(x)$ for all $h,x$, so $f$ is a character $\chi$. Conversely, every character gives the same phase to routes with the same start, end and depth, with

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

Run $n$ independent trials on each of the [528 two-step comparisons](#native-clock-minimum-native-clock-comparison-bank). If at least one true port probability exceeds $b$, the probability that every port stays dark is at most $(1-b)^n$, already bounded by the $n$ observations on that one comparison. The prespecified all-dark certification rule thus controls the probability of a false certificate. When it passes, use the displayed delay bound as the per-comparison tolerance $\epsilon$. If all addresses realizing a directed edge share one duration, the per-comparison tolerance $\epsilon$ gives a bound of $4m\epsilon$ for two $m$-step routes with common endpoints.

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

<a id="ou-octant-equal-time-cuts"></a>

**If every route has the same length and duration, can a line reading at the midpoint recover the terminal direction?** On the unit sphere let $T$ be the oriented boundary of the level-three octant triangle $000$. One circuit rotates a transported tangent by $\theta$. For a hidden tag $j\in\{0,\ldots,63\}$, begin each half with $6j$ circuits and add $3(63-j)$ forward-and-reverse pairs. Every half covers $378$ triangle perimeters and returns to the start. Follow two identical halves at the same constant arclength speed, allowing negligible turnaround time. Midpoint and arrival times then agree across tags. The squared midpoint overlap $P=\cos^2(6j\theta)$ gives the signed terminal overlap $2P-1$. In both prime windows starting at $4095$ and $4096$, a correct sign on every preparation is possible precisely below the absolute-error threshold of approximately $0.19379096$ for this midpoint reading. Weighting by the arithmetic tag still gives $\mathbb E C=2\mathbb E P-1$, where $C$ is the terminal signed overlap. **MODEL / ARGUED** [Twelve acquisition times, exact error bounds and prime weights](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419204165)

Allowing the parent octant boundary $O$ tests the requirement that the two halves repeat. Append $OO^{-1}$ to each half. On the alternative route replace only the final pair by $OO$. Transport around $O$ rotates a tangent through a quarter turn. The routes have the same length, midpoint reading, arrival time and terminal projective line, with opposite terminal tangents. At tag $j=0$ their signed overlaps are $+1$ and $-1$. With equal route probabilities, even exact midpoint and terminal line readings have an optimal sign error probability of $1/2$ for this pair. **MODEL / ARGUED** [The equal-length paths on the parent octant](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419204165)

## Observer axes and rational angular quadrature

The observation axis fixes the coordinate read at a node. In rational angular quadrature that readout enters a polynomial coefficient.

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**Which value enters the middle elementary symmetric sum?** `MODEL` For $2d$ inputs, sum the products of the reported values over subsets of exactly $d$ indices. For rational-frame quadrature, the coefficient of $z^d$ in $\prod_{j=1}^{2d}(z-z_j)$ is $(-1)^d$ times this sum, with $z_j=1+4u_j$. For $d=1$ the inputs $0$ and $1$ give coefficient $-(1+5)=-6$.

At each selected index $j$, the observer reads $u_j$ and supplies $1+4u_j$ to the product. Over the integers, inputs $0$ and $1$ give $1$ and $5$, respectively. If the observer instead reports zero on every input, take $d=1$. The two singleton subsets then contribute $0+0=0$. This example shows how the middle coefficient depends on the node readout. [Lean registration of the observer readout](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)

<a id="ou-octant-clock-holonomy-test"></a>

**Can a closed route tell whether a phase is a difference between two clock readings?** Assign a scalar reading $f(v)$ to each site. The differences $f(v)-f(u)$ telescope to zero on every closed walk. For antisymmetric unwrapped edge phases $a_{uv}$ measured in turns, the least uniform edge tolerance for a scalar fit is the largest absolute phase sum around a circuit divided by its length. Apply this test to tangent vectors transported along short great-circle arcs in the depth-three octant. The thirteen-address example A permits doubling at two settings of address 21 and admits a scalar fit within $1/200$ turn per edge. The eight-address example B permits doubling at any selected setting and also connects all 45 sites. An eighteen-edge circuit rules out the same fit on B, even though every individual three-edge circuit passes. Reading phases modulo one turn gives the same decisions for A and B. **MODEL / ARGUED** [Address sets, circuit vertices and error certificates](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7418070982)

Quantum Geometry §30.10 gives the three vertices of cell $000$ as $(1,0,0),(3,1,0),(3,0,1)$. Tangent transport around its positively oriented boundary rotates through an angle $\theta$ with $\sin\theta=1/19$. This rotation has infinite order. If $z=e^{i\theta}$ were a root of unity, then $(z-z^{-1})/i=2/19$ would be an algebraic integer. Every rational algebraic integer is an integer. A word of the §38.18 bilateral gates acts by Hurwitz units on the two sides in a fixed frame and has twelfth power equal to the identity. This rules out direct realization of the rotation by a word on a single invariant encoded tangent plane. Converting a rate difference into the same phase unit requires an independent calibration. **MODEL / ARGUED** [Cell holonomy and finite gate words](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7418070982)

## Exact adaptive and fixed query counts for the 64 native gates {#ou-native-gate-anisotropic-call-count}

Fix an unknown repeatable bilateral gate $G_{ab}(q)=u_aq\overline{u_b}$, with $u_a=(1+a_1\mathbf i+a_2\mathbf j+a_3\mathbf k)/2$ and each $a_j,b_j\in\{-1,1\}$. Each query resets to a known signed Hurwitz unit, applies the gate once, and reads the directed Hopf vector $H=G_{ab}(q)\mathbf i\overline{G_{ab}(q)}$ and a clock coordinate. Use either signed overlap $C=\langle q,G_{ab}(q)\rangle$ or time $T=\arccos(C)/v$ at known speed $v>0$. The observer faces independent coordinate bounds $e_x,e_y,e_z,e_C$ or $e_x,e_y,e_z,e_T$ on absolute errors, with arbitrary joint reports within those bounds.

The twelve reset choices modulo sign are $1,\mathbf i,\mathbf j,\mathbf k$ and the eight $u_a$. Products of the twenty-four signed units are closed, and each projective unit is the image of $1$ under a known gate. Thus extra native preparation steps give the same query set. Both readouts are unchanged by $q\mapsto-q$. Identify zero error with correct identification for every allowed report. The experiment is identifiable exactly when some spatial error is below $1/2$ and the clock error obeys $e_C<1/2$ or $e_T<\pi/(6v)$ in the respective model.

In that region, the minimum counts are as follows. A coordinate with error at least $1$ gives an interval that can contain all three possible coordinate values in a single report.

| Hopf coordinates with error at least $1$ | Adaptive worst-case calls | Calls with all resets fixed in advance |
| --- | --- | --- |
| None | 5 | 5 |
| One | 5 | 6 |
| Two | 6 | 6 |

To verify the table, use exact Hamilton multiplication to form the $12\times64$ response array. Each Hopf vector is a signed coordinate axis, $2C\in\{-1,0,1,2\}$, and $T/(\pi/(6v))$ takes the integer values $4,3,2,0$ in that order. For each coordinate, two integer centers can give a common report precisely when their distance is at most the integer part of twice the normalized error. In the identifiable region the spatial widths are $0,1,2$ after capping at $2$, with at least one zero. Either clock has width $0$ or $1$. At clock width at least $2$, gates $1,7$ have a shared report under every reset even with exact Hopf output. With all spatial widths at least $1$, gates $1,62$ do so even with exact clock output. Gate numbers are zero-based, with the left sign triple varying slowest and positive signs preceding negative signs.

For a single reset, enumerate sets of centers lying within an interval of the allowed width in each coordinate, taking each lower endpoint from the centers of that coordinate. Intersect the four sets and retain the maximal subsets. These are precisely the maximal compatible gate sets. In fact a jointly compatible set has coordinate ranges at most the widths, so choosing its coordinate minima as the lower endpoints gives an enumerated compatible superset. Conversely the coordinate error intervals of every enumerated set intersect. Given a current candidate set, every worst-case report can therefore be tested by intersecting it with one of the maximal sets for the chosen reset. A depth-zero strategy succeeds exactly for empty sets and singletons. At positive depth a state is solvable if some reset leaves all possible intersections solvable at the previous depth. A reset with an outcome leaving the entire current state need never be chosen in a minimum-depth tree. That outcome already requires a valid continuation with one less query. For fixed designs the condition is that the union of their separated pairs cover all $2016$ distinct gate pairs. Exhausting the twelve reset choices gives the table for all nineteen spatial width patterns in the identifiable region, at both clock widths in each model.

### Reset precision in the actual-input clock model {#ou-native-gate-reset-bias}

Suppose the actual reset is within round distance $\delta\le\pi/4$ of its intended signed unit, and the clock references the actual reset. The largest possible preparation biases in one Hopf coordinate, signed overlap and time, respectively, are
$$
 B_H=\sin(2\delta),\qquad B_C=\tfrac12\sin^2\delta+\sqrt2\sin\delta\cos\delta,\qquad
 B_T=\frac2v\arcsin\left(\frac{\sqrt3}{2}\sin\delta\right).
$$
An isometric gate preserves the preparation cap. The Hopf map sends that cap onto the angular cap of radius $2\delta$ about the intended Hopf direction. A shortest rotation of the Hopf direction lifts to a quaternion of half the angle, giving every point of the cap. Because the intended vector is a signed coordinate axis, the largest coordinate deviation is $\max(\sin(2\delta),1-\cos(2\delta))=B_H$.

Independent orthogonal changes of the left and right quaternion axes conjugate the bilateral gate to $q\mapsto u q\bar u$ for $u=\cos(\pi/3)+\mathbf i\sin(\pi/3)$. Its symmetric part is $1$ on the fixed plane and $-1/2$ on its perpendicular plane. If $\phi$ is the angle to the fixed plane then $C=-1/2+(3/2)\cos^2\phi$. Under a reset error $\phi$ varies over the interval of radius $\delta$ intersected with $[0,\pi/2]$, with each endpoint realized along a meridian. At the four native overlaps, the largest deviation is attained from $C=0$ upwards or $C=1/2$ downwards. These changes equal $B_C$. The two outer native overlaps have deviation $(3/2)\sin^2\delta\le B_C$, and deviations in the other direction from the middle overlaps are smaller. The function $T(\phi)=2\arcsin(\sqrt3\sin\phi/2)/v$ is increasing and concave on the latitude interval. Thus its maximum change is $T(\delta)-T(0)$, attained by perturbing a fixed-plane reset. Adding the preparation biases to the respective instrument errors gives sufficient conditions for the query counts in the table. A joint error analysis can use the correlation between the coordinate biases.

### Exact reset radius for the inverse native pair {#ou-native-inverse-pair-exact-reset-radius}

With exact directed Hopf and exact actual-input clock measurements, the least reset radius at which the inverse gates $1,62$ can match every native query is
$$
 \delta_* = \arccos\sqrt{\frac14+\frac{\sqrt2}{8}+\frac{\sqrt3+\sqrt6}{12}}
 \simeq 0.493930529.
$$
Below this radius, the intended reset $1$ separates the pair in one query. At the threshold the two gates can give a common report at all twelve native resets, so repeated or adaptive queries cannot separate them. The same result holds for overlap and round time because the latter is strictly monotone in the former.

Write $G$ for gate $1$. The signed rotors have cube $-1$, so $G^3=I$ and gate $62$ is $G^{-1}$. Their overlap form is the same quadratic $q^{\mathsf T}Aq$, where $A=(G+G^{-1})/2$. It can equally be evaluated at the actual endpoint because $A$ commutes with both actions. Fix a common reported Hopf direction $h$. The endpoints then lie on the unit circle in the plane $hp=p\mathbf i$, with orthogonal projector $P=(I-L_hR_{\mathbf i})/2$. Let $v_1,v_2$ be the projections of the two intended endpoints onto this plane. Let $B=PAP-\operatorname{tr}(PAP)P/2$ be the centered form on the plane. If $B$ is nonzero, $S=B/\sqrt{\operatorname{tr}(B^2)/2}$ is a reflection. Equal clocks require the second actual endpoint to equal $Tp$ when the first is $p$, for $T\in\{I,-I,S,-S\}$ on the plane. This follows by choosing a principal-axis basis and equating the squared coordinate along one axis. For each choice of $T$, the largest possible smaller inner product with the two intended endpoints is the distance from the origin to $[v_1,Tv_2]$. The direction of a closest point of the segment attains this distance by the projection inequality, and evaluating the inner product at that point bounds every unit direction. If the segment contains the origin, a perpendicular unit direction has minimum inner product zero. When $B=0$ both endpoints can independently maximize their respective inner products, giving $\min(\|v_1\|,\|v_2\|)$.

At each native reset the two intended Hopf directions are orthogonal. At their normalized midpoint the two angular caps of radius $\pi/4$ touch. The minimum-distance lifts of this midpoint from the two intended endpoints are unique. To see this, rotate an intended endpoint horizontally to the midpoint, at displacement $\pi/8$. All other lifts differ by right multiplication by $\exp(\mathbf i t)$, and their inner product with the intended endpoint is $\cos(\pi/8)\cos t$. Exact Hamilton multiplication at the twelve resets gives equal clocks at six of these tangent pairs. At the other six, the midpoint fiber is nonconstant and the projected endpoints satisfy
$$
 \|v_1\|^2=\|v_2\|^2=\tfrac12+\tfrac{\sqrt2}{4},
 \qquad v_1\cdot S v_2=\tfrac{\sqrt3+\sqrt6}{6}.
$$
The normalized sum of $v_1$ and $S v_2$ gives the first endpoint, and its reflection the second. Both inner products with the intended endpoints are $\cos\delta_*$. The six earlier tangent witnesses and these six reflected pairs give legal common reports at every reset.

For sharpness use the intended reset $1$. Its midpoint direction is $(-\mathbf j+\mathbf k)/\sqrt2$. Write $h=(x,(z-r)/\sqrt2,(z+r)/\sqrt2)$ and put $a=(x+\sqrt2z)/\sqrt3$, $b=(z-\sqrt2x)/\sqrt3$. The exact polynomial identities on the unit sphere are
$$
 \|v_1\|^2+\|v_2\|^2=1+r/\sqrt2,
 \quad \operatorname{tr}(B^2)/2=3(1-a^2)/8,
 \quad v_1\cdot Bv_2=\bigl[2(r^2+b^2)+\sqrt2(r-ab)\bigr]/8.
$$
For $a^2<1$, Cauchy–Schwarz and $r^2+b^2=1-a^2$ give
$$
 |v_1\cdot S v_2|\le\frac{2\sqrt{1-a^2}+\sqrt2\sqrt{1+a^2}}{\sqrt{24}}
 \le\frac{2+\sqrt2}{\sqrt{24}}.
$$
The last step uses $\sqrt{1+t}\le1+t/2$ with $t=\pm a^2$. For either reflection sign the segment distance is bounded above by the norm of its midpoint. The norm-sum identity and the cross term bound give the asserted maximum $\cos\delta_*$. If $a^2=1$, then $r=0$ and the constant fiber yields squared score at most $1/2$. The equal-endpoint and antipodal alternatives require at least $\pi/6$ and $\pi/3$, respectively, by the distances of the intended endpoints. Since $\delta_*<\pi/6$, the reflected midpoint witnesses are sharp.

The same polynomial identities hold at all six separating resets. Take $r$ along the normalized sum of the two intended Hopf directions, $z$ along their normalized difference, and $x$ along their cross product. Reverse the transverse axis at indices $1,6,10$. The replay verifies the identities in each chart by reduction modulo $x^2+r^2+z^2-1$. Thus each of these resets gives the same global bound for identical actual Hopf directions.

The same threshold holds with arbitrary reporting error in one specified Hopf coordinate when the other two coordinates and the clock are exact. Two unit vectors agreeing on the two exact coordinates are either identical or related by changing the sign of the third. Identical directions give the preceding problem. When coordinate $x,y,z$ has error, use respectively the zero-based reset index $10,0,1$, with the order $1,\mathbf i,\mathbf j,\mathbf k$ followed by the rotor sign triples with plus first.

Write $h_k(p)=p^{\mathsf T}H_kp$ for the quadratic Hopf coordinates, $P_j=p_j^0(p_j^0)^{\mathsf T}$ for the intended endpoints, and $F$ for the sign change of the noisy coordinate. The following parameters give two positive definite matrices $sA-\sum_k\lambda_kH_k-uP_1-\alpha I$ and $-sA+\sum_k(F\lambda)_kH_k-vP_2-\beta I$. The replay uses exact Hamilton multiplication and checks their leading principal minors.

| Noisy coordinate | Reset index | $s$ | $\lambda$ | $u$ | $v$ | $\alpha$ | $\beta$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $x$ | $10$ | $1$ | $(.77,.36,.78)$ | $2.06$ | $2.03$ | $-.933$ | $-2.137$ |
| $y$ | $0$ | $-1$ | $(-.36,.77,-.78)$ | $2.03$ | $2.06$ | $-2.137$ | $-.933$ |
| $z$ | $1$ | $1$ | $(.34,.82,.72)$ | $2.06$ | $2.03$ | $-1$ | $-2.07$ |

For reflected directions the Hopf terms cancel when the two inequalities are added. In caps of cosine at least $22/25$, the signed clock difference is therefore at least $\alpha+\beta+(u+v)(22/25)^2=6081/62500>0$. A separate rational box subdivision of the sphere also verifies clock separation in the three cases. Since $22/25<\cos\delta_*$ and the common-report witnesses at $\delta_*$ have identical directions, the exact radius is unaffected by the error in the specified coordinate.

### Sharp preparation radius for the full native gate family {#ou-native-full-reset-earlier-witness}

With exact directed Hopf and clock outputs, all 64 gates can be identified for a closed preparation cap of radius $\delta<\pi/8$. At $\delta=\pi/8$, there are exactly 64 unordered gate pairs that admit a common report at every native reset. In particular gates $0,1$ give an indistinguishable transcript for any adaptive protocol. Their reports remain available for larger caps.

An output endpoint varies over a round cap of radius $\delta$ because each gate is an isometry. Its directed Hopf vector varies over a spherical cap of radius $2\delta$. Below $\pi/8$, two distinct intended signed coordinate axes therefore yield disjoint Hopf report sets. The exact native response array has 32 unordered pairs whose intended Hopf directions agree at all twelve resets. For every such pair a reset has intended signed overlaps $(-1/2,1/2)$ or $(0,1)$. The angle $\phi$ to a gate's fixed plane satisfies $C=-1/2+(3/2)\cos^2\phi$, and preparation changes $\phi$ by at most $\delta$. In each of the two overlap pairs the latitudes differ by $\arctan\sqrt2>\pi/4$. Their possible clocks are disjoint up to and including $\pi/8$. Thus below $\pi/8$ every pair has a separating reset. Reading all twelve distinguishes the family.

At $\delta=\pi/8$, any reset with antipodal intended Hopf axes still separates its pair. A reset also separates whenever its intended overlap pair has latitude gap greater than $\pi/4$. Applying the two tests eliminates 1616 pairs. In every one of the remaining 400 pairs the two intended Hopf directions are orthogonal at each of the twelve resets. Their spherical caps are tangent at the normalized sum of the directions. For either gate the unique allowed endpoint over that common direction is the horizontal lift from its intended endpoint. The lift has length $\pi/8$. Other lifts differ by right multiplication by $\exp(\mathbf i t)$ and have inner product $\cos(\pi/8)\cos t$ with the intended endpoint. A cap of radius $\pi/8$ permits only $t=0$ modulo $2\pi$.

For a given reset $q_0$ and gate $G$, the input lift is $q_0\cos(\pi/8)+v\sin(\pi/8)$. If the left rotor is $u$, then $v=\bar u n u q_0$, where $n$ is the signed cross product from this gate's intended Hopf axis toward the other. The signed overlap of the lift is exactly
$$
\frac{C_0+C_v}{2}+\frac{C_0-C_v+M}{4}\sqrt2,
\qquad C_0=\langle q_0,Gq_0\rangle,\quad C_v=\langle v,Gv\rangle,
\quad M=\langle q_0,Gv\rangle+\langle v,Gq_0\rangle.
$$
All three coefficients before substitution are rational. Comparing the two rational coefficients of $1,\sqrt2$ gives exact equality at all twelve resets for 64 pairs. Gates $0,1$ give one of these pairs. At reset $1$ their common Hopf direction is $(\mathbf i+\mathbf k)/\sqrt2$ and their common overlap is $1/2+\sqrt2/4$. The same mechanism covers all the other resets, so an adversary can choose a common report at every step. Exact round time and signed overlap are equivalent here because time is strictly monotone in the overlap.

At this radius the ambiguity graph consists of sixteen disjoint four-cycles. With plus before minus in the rotor sign order, an edge fixes the left rotor and the first right sign and flips exactly one of the last two right signs. In particular gate $0$ can match either gate $1$ or gate $2$, while gates $1,2$ have some separating reset. The relation of sharing a complete report is therefore nontransitive. A complete report can be compatible with at most two gates, since three compatible gates would form a triangle. The smallest possible worst-case candidate list at the boundary has size two, attained by reading all twelve resets.

At the same boundary, four queries are necessary and sufficient to obtain a list of at most two candidates, and five are necessary and sufficient to identify a four-cycle component. The counts hold for adaptive and fixed choices. The fixed designs with zero-based reset indices $(0,1,4,5)$ and $(0,1,2,4,5)$ attain the respective bounds. The two candidates after four queries may lie in different components.

For the finite verification, each report defines a set of compatible gates. The guaranteed sets come from nominal reports and common tangent reports. To enclose all possible sets, keep the exact tangent sets for reports shared across two intended directions. There cannot be three distinct intended directions in one report, since they would be pairwise orthogonal and the three squared projections onto them would each be at least $1/2$. For a single intended direction, include the union of any two adjacent clock levels. Any more widely separated levels have disjoint time and overlap ranges by the latitude test. Intersect a current candidate set with each report set for the chosen reset. A query at depth $d$ succeeds when every child succeeds at depth $d-1$, with stopping allowed once the list or component requirement holds. Exact bit-set enumeration gets the same optima for the guaranteed sets and the enclosing sets. It also gives 312 optimal fixed four-query designs for a list of size at most two.

With exact Hopf output and clock error, the full family is identifiable precisely when $\delta<\pi/8$ and the relevant inequality below holds.
$$
 2e_C<L-U \quad\text{or}\quad 2ve_T<\arccos U-\arccos L,
 \qquad L=\tfrac12\cos^2\delta-\sqrt2\sin\delta\cos\delta,
 \quad U=-\tfrac12+\tfrac32\sin^2\delta.
$$
The first inequality is for signed-overlap error $e_C$. The second is for time error $e_T$ at common speed $v>0$. For the 32 pairs with identical intended Hopf arrays, the native response table gives 16 pairs with an overlap gap of type $(-1/2,1/2)$ and 16 of type $(0,1)$. In the first type the lower-overlap cap has maximum $U$ and the higher-overlap cap has minimum $L$. The latitude formula gives these endpoints by moving both angles toward one another by $\delta$. In the second type the two endpoints are $1/2-L$ and $1/2-U$, because complementary latitudes have overlaps summing to $1/2$. Thus both types have overlap gap $L-U=\cos(2\delta)-\sin(2\delta)/\sqrt2$. Their time gaps are integrals of $(1-x^2)^{-1/2}$ over intervals of equal length. The first interval has midpoint $(L+U)/2\le0$, and the second has midpoint $1/2-(L+U)/2$. The integrand is even and increases with $|x|$, so at fixed length the integral is nondecreasing in the absolute midpoint. The second time gap is at least the first. This proves sufficiency because disjoint Hopf caps continue to separate every pair with distinct intended directions somewhere.

For sharpness below $\pi/8$, gates $1,7$ have the same directed Hopf map at every input. Their left rotors agree and their right rotors conjugate the Hopf axis to the same direction. Six of their resets have equal clocks already at the intended input. At the other six let $A_h,A_l$ be the symmetric gate matrices with higher and lower intended overlap. The exact replay checks that $w=(I-2A_h)q_0$ is orthogonal to $q_0$, has norm $\sqrt2$, and satisfies $A_lq_0=-q_0/2$, $A_lw=w$, $q_0\cdot A_hw=-1$, and $w\cdot A_hw=0$. The common perturbed input $q_0\cos\delta+(w/\sqrt2)\sin\delta$ therefore gives signed overlaps $L,U$ with the same Hopf direction. If the appropriate inequality fails, a midpoint clock report is admissible for both gates at every reset. The closed error bounds include equality.

The radius and both clock error bounds also hold when one known, fixed Hopf coordinate is discarded. Two unit vectors with equal retained coordinates are identical or related by reflection in the retained coordinate plane. For $\delta<\pi/8$, two intended signed axes with different projections onto that plane have disjoint projected caps. Indeed the first axis is orthogonal or antipodal to both the second axis and its reflection. On each of the three retained coordinate planes the replay finds 96 pairs with the same projected array, split evenly between the two clock latitude classes. Their clock gaps suffice as before, and the original common full reports give sharpness. If the omitted coordinate is announced before the observer chooses the reset, it may vary from query to query under the same bounds. In the same recursion, require a successful reset for each possible announced omission. The exact minimum is five adaptive queries throughout the identifiable region.

At $\delta=\pi/8$ with exact clocks, dropping one fixed coordinate preserves the sixteen four-cycles. It also preserves the four-query minimum for a list of at most two, attained by eight fixed designs for each omitted coordinate. At this boundary the component requires five adaptive or six fixed queries. In the finite verification, a shared report from two different projected centers still comes from tangent caps after reflecting one physical direction if necessary. Either lift of the projected midpoint has coordinates in $\{0,\pm1/\sqrt2\}$. Every compatible signed axis therefore attains exactly the cap boundary, so its clock is determined by the tangent lift. Group these tangent reports by their projected midpoint and clock. Reports belonging to just one projected center are covered by the same adjacent-level rule. The inner and outer report sets give the same full-design ambiguity graph and the same minimum counts. When the omitted coordinate is announced before each reset, the adaptive minima remain four for a list and five for the component.

If the omitted coordinate can depend on the already chosen reset and is announced with the report, 16 pairs remain ambiguous even at $\delta=0$ with exact clocks. For example, gates $0,63$ have identical clocks and collinear intended Hopf directions at every reset. Omitting a coordinate on which they disagree gives a common report at every step.

Throughout the identifiable region, five queries are sufficient and necessary for full identification when the omitted coordinate is fixed in advance or all three are retained. With all three coordinates, five fixed queries also attain the minimum. If one fixed coordinate is omitted, the fixed minimum is six. For the lower bounds, use only the nominal report sets with the specified coordinates. For the upper bounds, below $\pi/8$ only gates with equal (possibly projected) intended directions can share a report. The sharp clock error bounds rule out nonadjacent clock levels within such a set, so use the unions of adjacent levels as before. The two finite enumerations agree on the minima and on the sets of optimal fixed designs. Thus five adaptive calls retain their advantage over fixed calls across the entire region with one specified coordinate missing.

### Two noisy Hopf coordinates and one exact coordinate {#ou-native-single-hopf-axis}

Suppose one specified Hopf coordinate is exact. The other two can be discarded or measured with arbitrary error. At reset radius $\delta<\pi/8$, the full family is identifiable under exactly the same clock inequalities as in the full Hopf model above, namely $2e_C<L-U$ for overlap or $2ve_T<\arccos U-\arccos L$ for time. At $\delta=\pi/8$ the family is ambiguous even with exact instruments.

For a cap centered on an intended signed coordinate axis, the possible values of the exact component belong to one of three intervals determined by its intended value $-1,0,1$:
$$
 [-1,-\cos(2\delta)],\qquad [-\sin(2\delta),\sin(2\delta)],\qquad [\cos(2\delta),1].
$$
These intervals are disjoint below $\pi/8$. For each choice of the exact axis, the response table gives 224 pairs with identical intended sequences of that component. The two clock latitude classes $(-1/2,1/2)$ and $(0,1)$ each account for 112 pairs. The same clock gaps separate these pairs. The original full-report witnesses from gates $0,1$ and $1,7$ still give sharpness for the radius and the clock inequalities, respectively.

In the identifiable region, measuring only that single Hopf component and the clock requires exactly six queries, for both fixed and adaptive protocols. The nominal report masks give a six-query lower bound. The masks allowing adjacent clock levels within one intended value of the exact component give the same upper bound. The two enumerations give the same 32 optimal fixed designs for each choice of the exact axis.

If both remaining coordinates are measured with the same absolute error half-width $e$, the exact minimum for fixed protocols is five for $e<\cos(2\delta)$ and six for $e\ge\cos(2\delta)$. When $e<\cos(2\delta)$, antipodal centers along either noisy axis are excluded from sharing a report by the coordinate separation $2\cos(2\delta)$. At intended exact component zero, the remaining possible center sets have at most one sign from each noisy axis. Combining their masks with adjacent clock levels permits a fixed five-query design, for example reset indices $(0,1,2,4,5)$ in the zero-based order above. The nominal full reports give the five-query lower bound, so the adaptive count is also five here.

For the six-query fixed lower bound at $e=\cos(2\delta)$, the adversary can use nominal reports of either sign combination in the noisy plane. Two orthogonal signed axes in that plane give a common halfway report because $e\ge1/\sqrt2$. Also, each gate with a noisy-plane intended direction can rotate its Hopf vector by $\pm 2\delta$ about the exact axis, using a horizontal lift of length $\delta$. The exact component stays zero and both noisy components can be reported as zero because their magnitudes are $\cos(2\delta)$ and $\sin(2\delta)$. The clock along either lift is a linear combination of $\cos^2\delta$, $\sin^2\delta$ and $\sin\delta\cos\delta$ with rational coefficients from Hamilton multiplication. Grouping the lifts with equal coefficient triples gives realizable common reports for every $\delta$ in the region, even with exact clocks. The nominal and rotated reports together rule out all fixed designs on five resets. The six-query single-axis design gives the matching upper bound for all larger $e$.

For $e\ge1$, reporting both noisy coordinates as zero is admissible for every actual endpoint. The adaptive minimum is then exactly six. More generally, let $\cos(2\delta)\le e\le1$ and $b=\sqrt{1-e^2}/2$, $a=\sin^2\delta$. Six adaptive queries are necessary whenever $2e_C\ge(b-a)_+$ in the overlap model. With exact clocks this applies in particular for $e\ge\sqrt{1-4\sin^4\delta}$.

For the latter sufficient condition, allow any horizontal displacement $\ell$ between $\tfrac12\arccos e$ and $\delta$. Both noisy coordinates can still report zero, since $e\ge\cos(2\delta)>\sin(2\delta)$. The exact clock polynomials at intended level $C=0$ reduce to $\sin^2\ell$ or $\pm\sin\ell\cos\ell$. At $C=1/2$ they reduce to $1/2-\sin^2\ell$ or $1/2\pm\sin\ell\cos\ell$. At the other two levels there is one common shift, $+\sin^2\ell$ at $-1/2$ and $-\sin^2\ell$ at $1$. Choose the sign of the linear term to match the sign of the quadratic shift. The two ranges for the magnitude of the shift have distance $(b-a)_+$. For $b>a$, the corresponding gaps in scaled time are the integrals of $(1-x^2)^{-1/2}$ over $[a,b]$ and $[1/2-b,1/2-a]$. Since $a+b\le1/2$, the second gap is at least the first. Thus, in the time model, either $b\le a$ or $2ve_T\ge\arccos(1/2-b)-\arccos(1/2-a)$ suffices for six adaptive queries. Under either instrument condition each nominal single-axis report mask can be realized with both noisy coordinates reported as zero. The six-query lower bound follows from these actual reports. The adaptive optimum between the five-query and six-query regions remains open.

Right phases enlarge the six-query region even with exact clocks. For $\cos(2\delta)\le e\le1$, put $\ell=\tfrac12\arccos e$, $c=\cos\ell$, $s=\sin\ell$ and $z=\tan\ell$. Define
$$
 r=\frac{2z(1-z)}{(1+z)^2+\sqrt{(1+z)^4-4z(1-z)^2}}.
$$
The adaptive optimum is six whenever $c/\sqrt{1+r^2}\ge\cos\delta$. In particular $e\ge2\cos\delta-1$ suffices.

At intended levels $C_0=0$ and $C_0=1/2$, measure the clock shift with signs $\sigma=1$ and $\sigma=-1$, respectively. Every endpoint in the noisy plane uses the same horizontal displacement $\ell$. The exact Hamilton replay gives three polynomials for the signed shift after adding a right phase of magnitude $t$. The sign of the horizontal rotation and the sign of the right phase can be chosen to give
$$
\begin{aligned}
Y_A(t)&=s^2\cos^2t+sc\sin^2t+(c^2+sc)\sin t\cos t,\\
Y_B(t)&=sc\cos^2t+s^2\sin^2t-(c^2+sc)\sin t\cos t,\\
Y_D(t)&=sc\cos^2t+c^2\sin^2t-(s^2+sc)\sin t\cos t.
\end{aligned}
$$
The quadratic-shift gates have $Y_A$. The two linear-shift classes have $Y_B,Y_D$. At $t=\arctan r$, the first and last polynomials agree because $r$ is the smaller root of $(1-z)r^2-(1+z)^2r+z(1-z)=0$. For $z>0$ this polynomial starts positive and is negative at $z(1-z)/(1+z)$, so $0\le r\le z(1-z)/(1+z)\le z$. At this phase $Y_B(t)\le Y_D(t)\le sc=Y_B(0)$. A phase in $[0,t]$ therefore gives the common clock for gates of type $B$. The case $z=0$ uses the nominal reports.

The right phase preserves the Hopf vector, and its inner product with the intended endpoint is $c\cos t$. This gives the cap condition. Since $t\le\ell$, the inner product is at least $c^2=(1+e)/2$, giving the simpler sufficient condition. The two extreme clock levels already have common horizontal clocks. Thus all nominal single-axis masks have actual common reports, even with exact clocks, yielding the six-query lower bound.

#### The leading adaptive threshold for small caps

With exact clocks, let $e_*(\delta)$ be the smallest equal half-width of the two noisy axes for which the adaptive optimum is six. As $\delta\downarrow0$,
$$
 e_*(\delta)=1-\tfrac43\delta^2+O(\delta^3).
$$
Equivalently, for $e=1-\lambda\delta^2$ and sufficiently small positive $\delta$, six queries are necessary when $0<\lambda<4/3$ and five suffice when $\lambda>4/3$. The sharp fixed threshold is $\cos(2\delta)=1-2\delta^2+O(\delta^4)$. The interval in which adaptation saves a query therefore has leading width $2\delta^2/3$.

For a noisy-plane intended direction $h_0$ at endpoint $p_0$, use the two orthonormal horizontal tangents $(h_0\times n)p_0,(h_0\times j)p_0$, where $n$ is the exact axis and $j$ the other noisy direction, and the vertical tangent $p_0\mathbf i$. Denote the three tangent coordinates scaled by $\delta$ by $x,y,t$. After passage to a cap limit, $x^2+y^2+t^2\le1$. The exact-axis readout divided by $2\delta$ tends to $x$, and the amount by which the directed axial magnitude falls below one is $2\delta^2(x^2+y^2)+o(\delta^2)$. At the two intermediate clock levels, $C_0=0,1/2$, the replay gives the possible gradients in $(x,y,t)$ as $A_\sigma=(\sigma,0,\pm1)$, $D_\sigma=(\sigma,\pm1,0)$ and $B=(0,\pm1,\pm1)$, where $\sigma=\pm1$.

For $\lambda<4/3$, choose $\rho<1$ with $4\rho^2/3>\lambda$. In each nominal single-axis group of intermediate clock level, set $x=\rho/\sqrt3$ and choose $y,t$ of that same magnitude with signs that cancel the linear clock variation. A horizontal lift with exact component $2\delta x$, transverse component $2\delta y$, and right phase $\delta t$ achieves $C_0+O(\delta^2)$. The clock derivative in either the transverse component or the right phase is nonzero for every displayed gradient. Adjust that variable by $O(\delta^2)$ to reach the exact clock $C_0$ while holding the exact component fixed. The strict cap slack $\rho<1$ and the strict inequality $4\rho^2/3>\lambda$ keep the endpoint admissible and allow both noisy coordinates to report zero. At the two extreme clock levels the common horizontal clocks already supply such masks. Intended exact-axis value $\pm1$ uses the nominal reports. These witnesses realize every nominal single-axis mask, giving the six-query lower bound.

For $\lambda>4/3$, consider any common-report mask that is realizable for arbitrarily small $\delta$. After taking subsequences, the reset, gate subset and nominal clock level are fixed. The exact component and the exact clock give common limiting $x$ and clock slope $m$. For any two gates of opposite nominal sign on one noisy axis, let $H_i=x^2+y_i^2$ be their limiting horizontal fractions. Their common noisy-coordinate report requires $H_1+H_2\ge\lambda$. If $x^2\le1/3$, such a pair cannot have types $A_\sigma,D_\sigma$ with the same $\sigma$. Their horizontal fractions sum to at most $1-(m-\sigma x)^2+x^2+(m-\sigma x)^2\le4/3$. If $x^2\ge1/3$, such a pair cannot have types $A_+,A_-$, since the corresponding bound is $2-(m-x)^2-(m+x)^2\le4/3$.

The replay makes a finite table for each case by imposing its one prohibition on both noisy axes, within each nominal clock level. It includes all other type combinations and puts no additional restriction on the extreme clock levels. The union of the two tables has adaptive depth five for every choice of exact axis. Every mask outside that union is impossible for sufficiently small $\delta$ by the limiting argument and the finiteness of masks. The full nominal reports give the matching lower bound of five. The two strict sides of $4/3$ establish the asymptotic threshold without requiring the query count exactly on the limiting coefficient.

The same outer tables give a finite-angle sufficient condition for five queries:
$$
 0<\tan\delta\le1/6,\qquad e\le 1-\tfrac43\delta^2-9\delta^3.
$$
Write an endpoint as $p=c_p p_0+\delta v_p$ with $v_p\perp p_0$, $\|v_p\|\le1$, and $c_p\ge\cos\delta$. In the three tangent directions above let its coefficients be $x_g,y_g,t_g$. The axial deficit is exactly $2\delta^2(x_g^2+y_g^2)$ because the Hopf fibre projector over $h_0$ keeps the two vertical basis vectors and removes the two horizontal ones. The exact component divided by $2\delta$ gives a common $x$ with $|x-x_g|\le7\delta/12$. This uses $|1-c_p|\le\delta^2/2$ and the quadratic Hopf term bounded by $\delta^2$. The clock shift divided by $\delta$ gives a common $m$ differing from the displayed linear clock by at most $9\delta/8$. Indeed the linear clock has norm $\sqrt2$, and at either intermediate nominal clock the symmetric form after subtracting $C_0I$ has norm at most one.

For the two forbidden pairs, write the phase or transverse coordinate as $m\mp x$ with error at most $7\delta/4$. In the low-$x^2$ case the bound $1+x^2$ then incurs an error below $8\delta$. The two squared coordinates differ by at most $7\delta$ after the cancellation, and $|x_g^2-x^2|<\delta$ when $x^2\le1/3$. In the high-$x^2$ case the error in $2-2(m^2+x^2)$ is below $9\delta$, because each square changes by at most $(7\delta/4)(2+7/24)$. Thus an antipodal common report at the stated width would require a strictly larger horizontal fraction than either forbidden pair can attain.

Conversely, six queries are necessary for $e\ge1-4\delta^2/3+12\delta^3$ in the same angular range. Use $p=\sqrt{1-\delta^2\|v_p\|^2}p_0+\delta v_p$ and start with the cancellation vector of length $\rho=1-2\delta$. For a middle clock level, vary $x_g$ and one of $y_g,t_g$ with nonzero clock coefficient. Give these two variables a rectangular neighborhood of half-widths $7\delta/12$ and $7\delta/4$. The change in vector norm is less than $15\delta/8$, so the whole rectangle satisfies $\|v_p\|\le1-\delta/8\le\sin\delta/\delta$. The map to the scaled exact component and scaled clock is the linear map above plus a remainder of coordinate sizes at most $7\delta/12$ and $9\delta/8$. Inverting the two-variable linear part and subtracting that remainder from the starting point maps the rectangle into itself. Brouwer's fixed-point theorem gives the prescribed exact component and clock.

The corrected horizontal fraction is at least $2\rho^2/3-2\sqrt{2/3}(15\delta/8)\ge2/3-139\delta/24$. The axial deficit is therefore at least $4\delta^2/3-12\delta^3$, and the transverse noisy component also lies within $e$ of zero since its magnitude is at most $\sin(2\delta)$. The extreme clock levels use the common horizontal reports, whose maximal noisy magnitude is $\cos(2\delta)\le1-4\delta^2/3$. If the stated bound on $e$ exceeds one, the single-axis lower bound applies directly. Together the two explicit bounds give the third-order remainder.

#### Adaptive queries at the antipodal width

With exact clocks, $0<\tan\delta\le1/6$ and $e=\cos(2\delta)$, the adaptive optimum is five, while the fixed optimum is six. The same counts hold in a positive interval immediately above this width for each such $\delta$.

In this angular range, the clock intervals of distinct nominal clock levels are disjoint. The smallest latitude difference has tangent $1/(2\sqrt2)$, while $\tan(2\delta)\le12/35$. As before, different intended values of the exact coordinate give disjoint reports. Thus an actual compatible set has a single intended value of that coordinate and a single clock level. At intended exact coordinate zero, a report containing both antipodal signs on one noisy axis forces each of those gates to attain its smallest possible axial magnitude, $\cos(2\delta)$. The corresponding horizontal distance is exactly $\delta$, so the right phase is zero. Write the measured exact component as $\sin(2\delta)(1-T^2)/(1+T^2)$ with $T\ge0$. The transverse component in the other noisy direction is then $\pm\sin(2\delta)2T/(1+T^2)$. The poles $T=0$ and $T=\infty$ give the two extremal exact components.

For a saturated gate, the common nominal clock cancels when comparing overlaps. Multiplying the remaining clock by the same positive factor for every gate gives a polynomial $P_g(T,Z)$ with rational coefficients, where $Z=\tan\delta$. It is obtained from the horizontal input lift $q_0\cos\delta+u\sin\delta$. Its linear part in $u$ contributes the constant term in $Z$, and its quadratic part contributes the coefficient of $Z$, after clearing $(1+T^2)^2$. The calculation keeps the two possible transverse signs. The replay certifies that no four distinct clock polynomials can coincide for $0<T<\infty$ and $0<Z\le1/6$. For each quadruple it compares the three differences against the first polynomial, strips factors that are nonzero on the domain, and eliminates $T$ by pairwise resultants. The nonzero resultant polynomials have a common divisor with no root in the required $Z$ interval. This statement also handles differences independent of $T$ by taking their common zeros in $Z$. The endpoint values at $T=0,\infty$ are compared separately.

An enclosing finite report table now uses three cases. When neither noisy axis contains antipodal centers, use the sign boxes from the five-query region. When both axes contain antipodal centers, all the candidates are saturated, so use unions of at most three clock types, or the exact groups at either pole. When only one axis contains antipodal centers, use the same saturated groups restricted to that axis and add any single sign of the other axis. This encloses every actual report. Exact enumeration gives an adaptive depth of five for each choice of the exact axis. The nominal full reports require at least five.

The enclosing table remains valid for a sufficiently small increase in $e$ at fixed $\delta$. For each reset, the existence of a common report for a given subset of gates is a closed condition in the parameters, by compactness of the preparation caps and continuity of the measurements. There are finitely many subsets. Every subset excluded by the enclosing table therefore stays impossible in a neighborhood of the stated parameters. The fixed optimum stays six by monotonicity and the single-axis upper bound. The neighborhood can be taken uniformly for $\tan\delta$ in a compact subinterval of $(0,1/6]$.

For example, at $\tan\delta=1/6$ the adaptive optimum is five at $e=35/37$. The exact phase witness gives six by $e=193/200$. The replay checks the latter cap inequality using rational bounds on the smaller root.

#### An explicit width for five adaptive queries

The same five-query bound holds uniformly for
$$
 0<Z=\tan\delta\le1/6,\qquad
 \cos(2\delta)\le e\le\cos(2\delta)+Z^2/80
$$
with exact clocks. In this whole region the fixed optimum is six.

Write $e=\cos(2\delta)+\eta$, $O=\cos(2\delta)$, $S=\sin(2\delta)$, $c=\cos\delta$, and $s=\sin\delta$. For any pair of antipodal intended axes sharing a report, each true axial magnitude $a$ lies in $[O,O+2\eta]$. For a gate on either sign of that axis, let $h_0$ be its intended direction and write its actual direction as $h=a h_0+x n+y j$, where $n$ is the exact axis and $j$ the remaining noisy axis. Replace $h$ by $h_*=O h_0+x n+\operatorname{sgn}(y)\sqrt{S^2-x^2}j$, with either sign allowed at $y=0$. The exact component $x$ is preserved, and $\|h-h_*\|^2\le(a-O)^2+(a^2-O^2)\le4\eta$.

For intended endpoint $p_0$, let $p_h$ be its nearest horizontal lift of $h$, and let $p_*$ be the corresponding lift of $h_*$. The fibre projector is $P_h=(I-L_hR_{\mathbf i})/2$, and the two projected norms of $p_0$ are at least $c$. The normalization inequality gives $D=\|p_h-p_*\|\le\|h-h_*\|/(2c)\le\sqrt\eta/c$. Write the actual endpoint as $p=p_h\exp(\mathbf i t)$. Its cap constraint gives $\cos t\ge c/\sqrt{(1+a)/2}$ and hence $E=\|p-p_h\|\le\sqrt\eta/c$. Both horizontal lifts lie in $\operatorname{span}(1,h_0^\perp)p_0$. In that subspace the projection of $p_h\mathbf i$ has norm at most $s$, as is seen by writing $p_h=(w+v)p_0$ with $v=(h_0\times h)/(2w)$ and $w=\sqrt{(1+a)/2}$. Expanding $p-p_h$ shows that its inner product with $p_h-p_*$ is at most $sDE$. The term with $\cos t-1$ is nonpositive, and the term with $\sin t$ is bounded by $sDE$. Therefore $\|p-p_*\|^2\le(2+2s)\eta/c^2$. The overlap form has Lipschitz constant $3/2$ for chord distance, since its symmetric matrix minus $I/4$ has norm $3/4$. The clock movement per gate is at most $\sqrt{(37+\sqrt{37})/8}\sqrt\eta$ throughout the stated angular range.

For every quartet of clock types that does not share a value at either pole, the replay proves that the span of their saturated clock values is greater than $13Z/25$. It uses two half-angle charts $T$ and $1/T$ on $[0,1]$. For each quartet and each ordered pair of its types, it forms the polynomial difference whose positivity implies a clock gap greater than $13Z/25$. Bivariate Bernstein subdivision in the half-angle parameter and $6Z$ verifies that at least one such difference is positive on each rectangle. The exact calculation covers 140 quartets in 388 rectangles.

Under $\eta\le Z^2/80$, the possible spread of the saturated clocks associated with one actual common clock is strictly below $13Z/25$. Thus any four associated types lie in a common pole group. If a larger set of types were contained in neither pole group of one of its members, choose a second and a third member witnessing failure at the respective poles. Extend these to four types to obtain a contradiction. Consequently a saturated group is still covered by at most three types or by one pole group. The previous finite table applies without enlargement, proving five adaptive queries throughout the displayed width. At $Z=1/6$ this gives five through $e=35/37+1/2880$.

#### The cubic adaptive threshold {#ou-native-adaptive-cubic}

With exact clock and one exact Hopf coordinate, the equal half-width at the transition from five to six adaptive queries satisfies
$$
e_*(\delta)=1-\frac43\delta^2-\frac{2}{9\sqrt3}\delta^3+O(\delta^4).
$$
This holds for any of the three choices of exact axis.

Put $c=1/\sqrt3$ and $e=1-4\delta^2/3+4c^3K\delta^3$. At an intermediate nominal clock $C_0$ and a center in the noisy plane, write the endpoint in the tangent coordinates of the preceding analysis as $fp_0+\delta(ap_x+bp_y+tp_t)$, where $f=\sqrt{1-\delta^2(a^2+b^2+t^2)}$. The cap condition is $a^2+b^2+t^2\le(\sin\delta/\delta)^2$. Write $X$ for the reported exact component divided by $2\delta$ and $m=(C-C_0)/\delta$. Direct quaternion multiplication gives
$$
 X=fa+\delta s bt,\quad
 m=f(\sigma a+\beta b+\gamma t)+\delta Q(a,b,t),\quad H=a^2+b^2,
$$
where $s=(h_0\times j)\cdot n$ is a sign and $Q$ is the quadratic clock form on the tangent space after subtracting $C_0$ times the squared norm. The true magnitude in the intended signed direction is $1-2\delta^2H$. Consequently opposite intended signs on the same noisy axis can share a report only if
$$
H_i+H_j\ge \frac43-4c^3K\delta .
$$
For small $\delta$ this pair condition is also sufficient for the noisy-coordinate reports once the endpoints with a common $X,m$ have been chosen. All opposite-sign pairs on an axis give pairwise intersecting error intervals. Endpoints on the other axis have coordinate $O(\delta)$, so their error intervals intersect every interval from either sign. Real intervals have a common point when they intersect pairwise, and the two noisy coordinates can be reported independently.

Call an antipodal $A_\sigma,D_\sigma$ pair a same-sign clock pair and an antipodal $A_+,A_-$ pair an opposite-sign clock pair. If either kind is absent, one of the earlier two enclosing tables applies. For a report containing both kinds, the preceding leading bounds, with uniform errors $O(\delta)$, give
$$
X^2\ge c^2-O(\delta),\qquad X^2+m^2\le c^2+O(\delta).
$$
Thus $m=O(\sqrt\delta)$ and $X=\chi c+O(\delta)$ for a sign $\chi$. For any endpoint with an antipodal mate, $H=2/3+O(\sqrt\delta)$. Indeed the type $A$ and type $D$ linear constraints give $H\le2/3+O(\sqrt\delta)$, and the type $B$ constraint gives the same bound because $b^2-t^2=(\beta b+\gamma t)(\beta b-\gamma t)=O(\sqrt\delta)$. The pair inequality gives the lower bound for each mate.

Set
$$
 U=\frac{X^2-c^2+m^2}{2c^3\delta},\qquad V=\frac{Xm}{c^3\delta}.
$$
For gates with antipodal mates, the following affine expressions $S_g$ bound $(H-2/3)/(2c^3\delta)$ from above with error $O(\sqrt\delta)$:
$$
 S_{A_\sigma}=-U+\sigma V+1,\qquad
 S_{D_\sigma}=2U-\sigma V+2,\qquad
 S_B=U/2+|V|/2+b_B .
$$
The sign-dependent offset $b_B$ is $1/2$ or $-1/2$ and changes sign with $\chi$. For fixed finite $U,V$ every expression is attained with error $O(\delta)$ while satisfying the exact readouts and the cap.

For type $A$, solve the clock for the phase using $a=X-\delta sbt+O(\delta^2)$ and bound $H$ by $(\sin\delta/\delta)^2-t^2$. At the limit $(a,b,t)=c(\chi,y,-\sigma\chi/\gamma)$ with $y=\pm1$. In units of $2c^3$, the correction to the base $1-(m-\sigma X)^2$ is
$$
 -\sigma\chi\bigl[Q(z)-\sigma s z_2z_3\bigr],
 \qquad z=(\chi,y,-\sigma\chi/\gamma).
$$
The maximum is $1$. The two choices of $y$ define actual cap boundary branches by solving the exact component, clock and cap equations. The Jacobian in $(a,t,b)$ is triangular at $\delta=0$ with nonzero diagonal entries $1,\gamma,2b$.

For type $D$, solve the clock for $b$ and expand $H=a^2+b^2$. The base is $X^2+(m-\sigma X)^2$ and the correction in the same units is
$$
 \sigma\chi Q(z)-2\chi s z_2z_3,\qquad
 z=(\chi,-\sigma\chi/\beta,r),\quad -1\le r\le1.
$$
The maximum is $2$. The replay checks the endpoints and any interior maximum of the phase quadratic. For an interior maximizer, fix the phase and solve the two readouts inside the cap. For an endpoint maximizer, solve also the cap equation, whose derivative in the free phase is $2t\ne0$ at the limit. In normalizing the base of type $D$, a term $-m^2/(2c^3\delta)$ can be dropped for the upper bound.

For type $B$, let $\epsilon$ be the sign of $\beta b$ at the limit. The boundary branch has $(a,b,t)\to c(\chi,\beta\epsilon,-\gamma\epsilon)$. At fixed $X,m$, solve the exact readouts for $a,t$ as functions of $b$. At the limiting point the derivative of the squared norm with respect to $b$ is $4b$, and that of $H$ is $2b$. Therefore the boundary branch maximizes $H$ locally on that sign. At $\delta=0$ its value is
$$
 \frac{1+X^2}{2}+\frac{\epsilon m}{2}\sqrt{2(1-X^2)-m^2}.
$$
Its $\delta$ derivative at $(X,m)=(\chi c,0)$, in units of $2c^3$, is
$$
 \frac{-\chi s z_2z_3-\epsilon Q(z)}2,\qquad
 z=(\chi,\beta\epsilon,-\gamma\epsilon).
$$
The replay verifies that this derivative is $b_B$ on both branches for every gate. The square root contribution is $\epsilon c m+O(\delta^{3/2})$ in the report regime, and maximizing the two signs replaces $\epsilon c m$ by $|Xm|+O(\delta^{3/2})$. Dropping the nonpositive $-m^2/(4c^3\delta)$ in the normalized base gives the stated score. These estimates use $m=O(\sqrt\delta)$ and allow $m/\delta$ to grow without bound.

Each implicit branch extends to an open neighborhood of its limiting readouts. Choose a smaller closed neighborhood inside it. Its derivatives through order two are bounded there by smoothness, and a single neighborhood size and bound work for this finite collection. The algebraic remainders are also uniform because the cap coordinates stay bounded. For type $A$, the coordinates of any gate with an antipodal mate are within $O(\sqrt\delta)$ of one of the stated limiting boundary points. For type $D$, the free phase is within $O(\sqrt\delta)$ of the limiting interval. For type $B$, the boundary branches are smooth in $(X,m,\delta)$, and the difference between their actual $\delta$ derivatives and the limiting derivatives is $O(\sqrt\delta)$. For the converse with fixed finite $U,V$, take $X=\chi\sqrt{c^2+2c^3U\delta}$ and $m=c^3V\delta/X$. The displayed definition of $U$ then has only $O(\delta)$ error. Each maximizing branch has an expansion with error $O(\delta)$ in the normalized score, since $X-\chi c$ and $m$ are both $O(\delta)$. Use those branches only for gates having an antipodal mate. A gate lacking such a mate can realize the same exact readouts with cap slack. At the limiting readouts, choose $b=0$ for $A$, $t=0$ for $D$, and $b=t=0$ for $B$, using the clock to determine the remaining coordinate. The two readout equations have independent linear parts there.

The finite certificate enumerates subsets within each of the four signed noisy-axis groups, at each intermediate clock level and for both $\chi$. Gates of the same score and clock type on a signed axis enter together. For each subset, require $S_i+S_j\ge-2K$ for all opposite-sign pairs, with no inequality for a sign lacking an opposite mate. Split by the sign of $V$ and eliminate $U$ by pairing its lower and upper bounds. The resulting half-lines for $|V|\ge0$ are checked in rational arithmetic. The same elimination tests strict inequalities by requiring the appropriate endpoints to be open. The two extreme clocks and the nonzero nominal exact components use their known single-axis masks. Near the widths considered here these masks are realizable by the common horizontal clockwise or counterclockwise lifts and by nominal endpoints, respectively.

At $K_0=-1/6$, form the strict table and add every mask missing either kind of clock pair. Also add the weak tables at $K=-1/8$ restricted to $|V|\ge100$. This union has 404 maximal masks across the twelve resets and adaptive depth five for each exact axis. The table admitting weak inequalities at $K_0$ over all $V$, without either addition, has 164 maximal masks across the resets and adaptive depth six. The computation intersects the surviving gate set with each maximal report mask after a proposed reset and minimizes the worst residual depth over the twelve resets. This tests all adaptive strategies, since the adversary can choose a preparation independently at each reset and an observed report carries precisely its set of compatible gates.

To apply the union to a width just below $K_0$, consider each report containing both kinds of pair. If $|V|\ge100$, the uniform $O(\sqrt\delta)$ error is smaller than the fixed slack from increasing $K_0$ to $-1/8$ for small $\delta$. The mask therefore belongs to the large-$|V|$ table. If $|V|<100$, then $m=O(\delta)$. In this regime the same upper and lower bounds for gates with antipodal mates give $H=2/3+O(\delta)$. The type $A$ limiting coordinates and the type $D$ limiting phase interval are now approached to $O(\delta)$. Smoothness of the type $B$ branches gives the same refinement. The score errors are therefore $O(\delta)$ on this bounded range. At $K=K_0-C\delta$ with a sufficiently large fixed $C$, these errors are absorbed and the mask passes the strict table at $K_0$. Nominal full reports supply the five-query lower bound.

Conversely, choose a finite feasible $(U,V)$ for each mask in the weak table at $K_0$. There are finitely many witnesses. At $K=K_0+C'\delta$ with sufficiently large fixed $C'$, their $O(\delta)$ score errors are absorbed by the increase in $K$. Each mask then has an actual common report, and the single-axis protocol gives the matching six-query upper bound. Monotonicity in $e$ sandwiches the threshold. The cubic coefficient is $4c^3K_0=-2/(9\sqrt3)$.

#### The quartic adaptive threshold {#ou-native-adaptive-quartic}

For each exact axis the expansion improves to
$$
 e_*(\delta)=1-\frac43\delta^2-\frac{2}{9\sqrt3}\delta^3
              -\frac{37}{27}\delta^4+O(\delta^5).
$$
Write $h=c\delta$, $P=X/c$, $M=m/c$, and $J=H/c^2$, with $c=1/\sqrt3$. At $e=1-4h^2-(2/3)h^3+Lh^4$, the antipodal pair condition is $J_i+J_j\ge 4+(2/3)h-Lh^2$. The cubic upper table already covers masks lacking either kind of clock pair and those with $|V|\ge100$ for sufficiently small $h$. For the remaining masks, $U$ and $W=|V|$ are bounded. A sequence of feasible reports at a fixed $L$ has a subsequence with a fixed mask, signs $\chi$ and $\operatorname{sgn} V$, and a limiting $(U,W)$ feasible in the weak cubic table at $K_0=-1/6$. Its mask is thus contained in one of the maximal masks of that table.

The upper calculation starts with every such maximal mask and considers its subsets until they are covered by the cubic upper table. It enumerates unions of classes within each signed axis and clock level. Members of a class have identical cubic scores and, for the types appearing in the tight pairs below, identical quartic coefficients for both signs of $X$ and $V$. Completing a class preserves all relevant pair inequalities because every new constraint matches one from a pair of representatives. The resulting finite calculation has 1920 exceptional masks per exact axis. For each choice of signs where a mask admits a closed cubic solution, its feasible set with $W\le100$ is a segment of $U+W=1/3$ starting at $W=0$. The constraints include both $U+W\le1/3$ and $U+W\ge1/3$. These arise from antipodal $A_\sigma,B_-$ with $\sigma\operatorname{sgn}V=-1$ and antipodal $B_-,B_+$, respectively, where the subscripts on $B$ indicate its two cubic offsets. They are the only constraints tight throughout an open segment. The calculation checks the two constraints and the segment by rational inequalities and their vertex intersections. An isolated $W=0$ is excluded as well. At $(U,W)=(1/3,0)$ the only tight pairs are $A,B_-$ or $B_-,B_+$. The $A$ pair of the other sign gives $U-3W\le1/3$, and all these constraints remain feasible along $(dU,dW)=(-1,1)$ in a small neighborhood.

To compute the quartic correction for a tight pair, use the maximizing cap branch of each type $A$ or $B$. Put $z=(a,b,t)/c=z_0+h z_1+h^2 z_2+O(h^3)$. For bounded $U,V$,
$$
 P=\chi\left[1+hU-\tfrac12 h^2(U^2+V^2)\right]+O(h^3),
 \qquad M=\chi(hV-h^2VU)+O(h^3).
$$
The cap equation becomes $z\cdot z=3-3h^2+O(h^4)$. Let $\ell(u)=\sigma u_1+\beta u_2+\gamma u_3$ denote the linear clock in the three coordinates of a vector $z$, and let $Q(u,v)$ denote the polarized clock quadratic. With $P_i,M_i$ the coefficients of $h^i$ in the displayed expansions, the linear systems for $z_1,z_2$ are
$$
\begin{aligned}
 (z_1)_1 &= P_1-s(z_0)_2(z_0)_3,
 & \ell(z_1)&=M_1-Q(z_0,z_0),
 & z_0\cdot z_1&=0,\\
 (z_2)_1 &= P_2-s[(z_1)_2(z_0)_3+(z_0)_2(z_1)_3]+\tfrac32\chi,
 & \ell(z_2)&=M_2-2Q(z_0,z_1),
 & z_0\cdot z_2&=(-3-z_1\cdot z_1)/2.
\end{aligned}
$$
The cap branch Jacobians are invertible as in the cubic proof. The boundary determines the largest $J$ in each sign branch because at fixed $P,M$ both the cap norm and $J$ increase locally with the absolute transverse coordinate. For $W>0$ the $B$ branch with the greater cubic score dominates in a neighborhood of a fixed positive limiting $W$. The $A$ branch is chosen among those attaining the maximal cubic score. The coefficient $G$ at order $h^2$ in $J$ is $-3-(z_1)_3^2-2(z_0)_3(z_2)_3$. On the critical line the replay gives the following possibilities, taking the appropriate polynomial for each gate and sign.
$$
\begin{array}{c|cc}
\text{Gate type} & G & G\\
\hline
 A_\sigma,\ \sigma\operatorname{sgn}V=-1 & -4W-13 & 8W+3\\
 B_- & W^2-3W-5/2 & W^2+3W+3/2\\
 B_+ & W^2-4W+7/2 & W^2+2W-9/2
\end{array}
$$

Write $Z=(U+W-1/3)/h$. For a limiting positive $W$, combining any pair of the first tight type with any pair of the second, the first counted twice, cancels the terms $-Z$ and $2Z$. The resulting necessary conditions are
$$
 3L+2(G_A+G_{B_-})+(G_{B_-}+G_{B_+})\ge0.
$$
The $B_-$ gate can differ between the two pairs. At $W=0$ both $B$ branches must be allowed. Their individual maxima and the corresponding $A$ maximum give a combined value of at most $2(3+3/2)+(3/2+7/2)=14$. This precludes a quartic exception below $L=-37/3$ at that limit. The cancellation applies before taking limits, so it does not require a rate of convergence for $Z$.

Conversely, fix $W>0$ in the interior of a critical segment. The constraints that are strict at order $h$ retain their slack for small $h$. The remaining constraints require $Z$ to be at most $L+\min(G_A+G_{B_-})$ and at least $-(L+\min(G_{B_-}+G_{B_+}))/2$. Strict slack in the combined inequalities therefore gives a common $Z$ and actual preparations with the required accuracy by the cap-branch construction. One may use such a fixed interior $W$ arbitrarily close to either endpoint. The objective for a segment is the maximum of the pointwise minimum of the combined quadratics. Every quadratic has leading coefficient $4$, so on each interval between intersections the minimum is convex and its maximum occurs at an endpoint. All intersections to check are rational because the difference of two such quadratics is affine.

For the upper bound, include every exceptional mask whose best combined value can satisfy the inequalities at a width strictly below $L=-37/3$. The finite computation gives adaptive depth five for the union with the cubic enclosing table, for each exact axis. This computation includes proper subsets of the newly admitted cubic maximal masks, which can have larger feasible $W$ than their parents. For the lower bound, 16 of the 64 newly admitted cubic maximal masks per exact axis admit every $L>-37/3$, using interior $W$ close to $1$. These 16 together with the strict cubic witness table give adaptive depth six. Monotonicity and the strict statements for every fixed $L$ on the two sides establish the expansion. Since $h^4=\delta^4/9$, the coefficient in the original angular variable is $-37/27$.


The same tables control the remainder one order further. On the upper side the two opposite bounds on $U+W$ imply $U+W=1/3+O(h)$, uniformly for bounded $L$. Each remaining affine inequality then holds on the critical line with error $O(h)$. Any positive upper endpoint of the corresponding segment is enforced by an affine inequality with nonzero slope. Hence $W$ is within $O(h)$ of that segment, with a common constant because the mask and sign choices are finite. A fixed neighborhood of $W=0$ can be excluded for $L$ near $-37/3$ by using both $B$ branches, continuity and the strict gap between $14$ and $37$. Outside that neighborhood the maximizing branches have uniform Taylor remainders of order $h^3$ in $J$, by smoothness on the bounded parameter range. Substituting the nearest point of the segment changes the combined quartic scores by $O(h)$. Every exceptional mask with limiting lower bound at least $-37/3$ therefore requires $L\ge-37/3-O(h)$. The five-query upper table applies at $L=-37/3-Ch$ with a sufficiently large fixed $C$.

For the lower side, each of the 16 decisive masks has a sign choice attaining its quartic bound at $W=1$. Choose $Z$ to satisfy the weak quartic inequalities there at $L=-37/3$. For small $h$, set $W=1-Ah$ and $U=1/3-W+hZ$. Each additional affine inequality that is tight only at $W=1$ acquires positive slack proportional to $Ah$ in its cubic score. A sufficiently large fixed $A$ absorbs the bounded effects of $hZ$ and the quartic corrections in all these inequalities. The inequalities tight along the whole segment already hold through order $h^2$ at $W=1$. Shifting $W$ by $Ah$ only changes their quartic scores by $O(h)$, and the branch remainders in $J$ are $O(h^3)$. Taking $L=-37/3+C'h$ with a sufficiently large fixed $C'$ gives a common report for each decisive mask. The strictly feasible cubic masks keep their leading slack. Thus the transition differs from the displayed quartic polynomial by $O(h^5)=O(\delta^5)$.

#### The fifth-order adaptive threshold {#ou-native-adaptive-quintic}

For each choice of exact axis,
$$
e_*(\delta)=1-\frac43\delta^2-\frac{2}{9\sqrt3}\delta^3
-\frac{37}{27}\delta^4+\frac{260}{81\sqrt3}\delta^5+o(\delta^5).
$$

Write $L_0=-37/3$ and set $e=1-4h^2-(2/3)h^3+L_0 h^4+Nh^5$ in the variable $h=\delta/\sqrt3$ of the preceding calculation. Each antipodal pair must satisfy $J_i+J_j\ge4+(2/3)h-L_0h^2-Nh^3$. The masks that already pass the quartic upper calculation at a strictly smaller $L$ remain available to the enclosing table. They form a table of depth five together with the cubic enclosing masks. A possible new report must come from an exceptional subset of the closed cubic table. The finite calculation completes that subset under exact equivalence of tangent data within each signed axis and clock level. Two such gates have the same signed axis, orientation sign $s$, clock linear form and clock quadratic after possibly changing $(z_2,z_3)$ to $(-z_2,-z_3)$. This transformation preserves $P$, $J$, and the cap and identifies the two clock equations. Replacing a gate by all members of its equivalence class preserves the pair conditions. The enumeration again yields 1920 exceptional masks per exact axis.

For each choice of report signs, the quartic comparison is the maximum over its critical segment of the pointwise minimum of the combined quadratics. The comparison is carried out at both endpoints and every affine intersection of two distinct quadratics. For the masks left at the quartic boundary, every sign choice achieving $L=L_0$ has the unique maximizing $W=1$. The objective on the segment loses value at least linearly on moving away from this endpoint. Indeed, near its isolated maximum it is a quadratic with positive quadratic coefficient on each of finitely many adjacent intervals, so the one-sided slope toward the segment at that endpoint is strictly negative. The previous estimate $U+W=1/3+O(h)$ and the affine constraints imply that $W$ is within $O(h)$ of the segment. The order-$h^3$ perturbation of the quartic inequalities gives $W=1+O(h)$ by the linear loss estimate. Put
$$
W=1+hY,\qquad U=-\tfrac23+h(Z-Y).
$$
The two opposite classes of pairs tight along the entire segment determine $Z=Z_0+O(h)$, where
$$
Z_0=L_0+\min G_-=-\tfrac12(L_0+\min G_+).
$$
Here $G_-$ and $G_+$ are the respective pair coefficients at $(U,W)=(-2/3,1)$, in the notation of the preceding section.

The third-order Taylor calculation uses the same cap branch matrix as at lower orders. For $U,V$ fixed, the coefficients at order $h^3$ in $P,M$ are
$$
P_3=\tfrac12\chi U(U^2+3V^2),\qquad M_3=\tfrac12\chi V(3U^2+V^2).
$$
Since $f=1-\tfrac32h^2+O(h^4)$ on the cap boundary, the equations for $z_3$ are
$$
\begin{aligned}
 (z_3)_1 &=P_3-s[(z_2)_2(z_0)_3+(z_1)_2(z_1)_3+(z_0)_2(z_2)_3]+\tfrac32(z_1)_1,\\
 \ell(z_3)&=M_3-2Q(z_0,z_2)-Q(z_1,z_1)+\tfrac32\ell(z_1),\\
 z_0\cdot z_3&=-z_1\cdot z_2.
\end{aligned}
$$
The coefficient of $h^3$ in $J$ is $T=-2[(z_0)_3(z_3)_3+(z_1)_3(z_2)_3]$. For the additional endpoint pairs, type $D$ can also occur. The rational calculation checks that its leading phase quadratic has a unique maximum at a cap endpoint and a nonzero outward derivative there. The derivative remains nonzero at nearby parameters. The maximizing phase is therefore the cap endpoint branch, with its quartic coefficient given by the same $z_1,z_2$ equations. For the pairs tight at both orders, the maximizing Taylor data for the type $A$ and $B$ branches are unique through the coefficients and derivatives used below. All these expansions are uniform near $(U,W)=(-2/3,1)$ because the cap branch matrices remain invertible and their derivatives are bounded on a smaller closed neighborhood.

Let $a,b$ denote the respective $U,W$ coefficients of the sum of the two cubic gate scores. A pair that is tight only at $W=1$ must satisfy in the limit
$$
L_0+G+2aZ_0+2(b-a)Y\ge0 .
$$
The replay checks $b-a<0$ for each such pair. These inequalities give an upper bound $Y_{\max}$ by taking the minimum over the pairs. The pairs tight along the segment for which $L_0+G+2aZ_0=0$ then contribute
$$
N+T+Z_0\partial_U G+Y(\partial_W-\partial_U)G
     +2a\,\frac{Z-Z_0}{h}+o(1)\ge0 .
$$
Here $G,T$ are the pair sums, differentiated at the critical endpoint while holding the sign of $V$ fixed. Combining two copies of a negative constraint with one positive constraint cancels the last term containing $Z-Z_0$, since their respective $a$ values are $-1/2$ and $1$. Every combined coefficient of $Y$ is positive in the rational calculation. The necessary width is obtained by inserting $Y_{\max}$ into all such combined inequalities.

For each exact axis the enumeration has 576 masks left at the quartic boundary. They all require $N\ge260/9$ in the limit. For any fixed $N<260/9$ the depth-five enclosing table therefore suffices for small $\delta$. For the converse the independent witness calculation uses 16 maximal masks per axis. For their sign choices the endpoint data give $Z_0=25/6$ and $Y_{\max}=5/3$. The active combined inequality is $3N-145+35Y\ge0$. For each fixed $N>260/9$, choose a fixed $Y<5/3$ sufficiently close to $5/3$. This gives strict slack for the extra endpoint pairs and in every combined inequality. The latter supplies a common value of $(Z-Z_0)/h$ giving strict slack for all pairs tight at both orders. Taking $P,M$ at these actual parameters and the corresponding cap branches produces each full report by the antipodal pair criterion. The 16 masks, together with the strictly feasible cubic masks, give depth six for each axis. The previously established six-query protocol supplies the matching upper bound. The strict comparisons for every fixed $N$ on the two sides give the expansion, with $(260/9)h^5=260\delta^5/(81\sqrt3)$.

#### The exact finite-angle threshold near zero {#ou-native-adaptive-finite-branch}

The same transition has an exact description for every sufficiently small positive preparation angle $\delta$. Set $h=\delta/\sqrt3$ and $f=\cos\delta$. For four clock types define $(x_i,y_i,t_i)$ from the analytic branch near $(1,1,1)$ of
$$
 x_i^2+y_i^2+t_i^2=(\sin\delta/h)^2,\qquad
 P=f x_i+h s_i y_i t_i,\qquad M=f\ell_i+hQ_i .
$$
All four use the same two measured values $P,M$. Their clock forms are
$$
\begin{array}{c|r|l|l}
 i&s_i&\ell_i&Q_i\\ \hline
 A &1&-x_i+t_i&y_i^2-x_it_i\\
 B_+ &-1&y_i-t_i&x_i^2-y_it_i\\
 B_- &1&y_i-t_i&x_i^2-y_it_i\\
 D &-1&x_i-y_i&t_i^2-x_iy_i
\end{array}
$$
Write $J_i=x_i^2+y_i^2$. There is a unique local solution $P(h),M(h)$ to
$$
 J_A=J_{B_+},\qquad J_D=J_{B_-}
$$
with $P=1-2h/3+O(h^2)$ and $M=h+O(h^2)$. Then the exact threshold is
$$
 e_*(\delta)=1-h^2(J_{B_+}+J_{B_-}).
$$
Five queries suffice for $e<e_*(\delta)$. For closed noise intervals, six are necessary already at equality.

For the proof, use the preceding exact-class enumeration at the quartic boundary. It keeps the masks already covered by the five-query tables and examines every remaining feasible sign choice. For each axis the normalized Hamilton forms of the pairs tight through order $h^2$ agree in all 616 such cases inspected by the replay. They are the four displayed forms, with the pairs consisting of every element of $\{A,B_+\}$ paired with every element of $\{B_-,D\}$. Sign changes of individual tangent coordinates and of the common exact reads give the normalization. Their effect on $s_i,\ell_i,Q_i$ is checked directly from the original Hamilton matrices. Each remaining constraint for the 16 decisive maximal masks has strict slack at order $h$ or $h^2$ on the branch found below.

Normalize to positive signs for $P$ and $M$. In the earlier variables use $U=(P^2+M^2-1)/(2h)$ and $W=PM/h$. Near $U=-2/3,W=1$ these are analytic coordinates for the common readouts with $P\to1$ and $M\to0$. The four maximizing cap branches are analytic in $(h,U,W)$ by the implicit function theorem and the earlier phase derivative checks. Put
$$
 d_1=(J_A-J_{B_+})/h,\qquad d_2=(J_D-J_{B_-})/h.
$$
At $h=0$ their extensions are $d_1=1-3(U+W)$ and $d_2=5+3U-3W$. Their Jacobian determinant in $(U,W)$ is $18$. The unique analytic intersection $d_1=d_2=0$ has
$$
 U+W=\tfrac13+\tfrac{25}{6}h+O(h^2),\qquad W=1+\tfrac53h+O(h^2).
$$
These coefficients follow from the order-$h^2$ differences $G_A-G_{B_+}=25/2$ and $G_D-G_{B_-}=-5/2$ at the leading endpoint.

Let $F=J_{B_+}+J_{B_-}$. The smallest of the four exact pair sums is
$$
 F+h\bigl(\min(d_1,0)+\min(d_2,0)\bigr).
$$
The derivatives of $(F-4)/h$ in coordinates $(d_1,d_2)$ are strictly between $-1$ and $0$ on a sufficiently small fixed neighborhood of the intersection for all sufficiently small positive $h$. For $d_1$ the limiting derivative is $-2/3$ throughout that neighborhood. For $d_2$ the derivative at $h=0$ is identically zero because the leading term of $(F-4)/h$ depends only on $U+W$. Its first coefficient in $h$ at the intersection is $-35/18$. Indeed, along $d_1=0$, $F$ is the sum of two copies of the negative tight pair and one copy of the positive tight pair divided by three. Their quartic polynomial on $U+W=1/3$ is $4W^2+27W+6$. The combined term at order $h$ is independent of $U,W$, so the derivative at $W=1$ along $d_1=0$ is $35h^2/3+O(h^3)$. Also $\partial W/\partial d_2=-1/6+O(h)$ there. Analyticity makes the negative first coefficient uniform on a smaller neighborhood of $(0,0)$. Consequently the smallest pair sum increases strictly toward $d_j=0$ when $d_j<0$ and decreases strictly away from it when $d_j>0$, holding the other coordinate fixed. Its exact local maximum is $F$ at the intersection.

For any hypothesized report below the displayed half-width, monotonicity allows restricting attention to a width with bounded fifth-order coefficient. The previous upper estimates then force every mask outside the depth-five enclosing table into one of the critical sign choices with $U\to-2/3,W\to1$. This follows from the uniqueness of the maximizing quartic endpoint in those cases. The four exact inequalities in that mask would require their smallest pair sum to exceed its local maximum, which is impossible. At the displayed half-width all four pair inequalities attain equality at the same analytic intersection, because $J_A=J_{B_+}$ and $J_D=J_{B_-}$. For each of the 16 decisive maximal masks, every other antipodal pair has positive slack for small positive $h$. The selected maximizing cap lifts therefore realize these reports at equality by the interval criterion. Together with the strict cubic witnesses they force six queries. This proves the exact formula on a positive interval next to zero.


The threshold can be evaluated using three scalar unknowns. Write $R^2=(\sin\delta/h)^2$ and let $u=t_A=t_{B_+}$ and $v=t_D=t_{B_-}$, which follow from the two balance equations because all four phases are positive. For a fixed phase $t$ and orientation $s$, set
$$
D=f^2+h^2t^2,\quad S=\sqrt{D(R^2-t^2)-P^2},\quad
x=\frac{fP-sht S}{D},\quad y=\frac{sht P+fS}{D}.
$$
Take the positive square root near $P=1,t=1$. These expressions solve the exact component and cap equations. Let $C_i(P,t)=f\ell_i+hQ_i$ after this substitution for clock type $i$. The reduced equations and the half-width are
$$
 C_A(P,u)=C_{B_+}(P,u),\quad C_D(P,v)=C_{B_-}(P,v),\quad
 C_{B_+}(P,u)=C_{B_-}(P,v),\qquad
 e_*=1-2\sin^2\delta+h^2(u^2+v^2).
$$
The Jacobian of the three clock differences in $(P,u,v)$ has determinant $-18$ at $h=0$ and $(1,1,1)$. The first two equations are affine in the respective positive radicals after replacing $S^2$ by its defining polynomial. The coefficients of those radicals at $h=0$ are $-1$ and $-2$, respectively. They can therefore be eliminated near that point, giving a rational system with the same local branch after retaining the positive signs and the two squared equations.

Choosing $q=\sin\delta/\sqrt3$ in place of $h$ and scaling the tangent coordinates by $q$ gives $R^2=3$ and $f^2=1-3q^2$. In those variables the reduced system exhibits the threshold as a real algebraic branch in $q$, which can be continued using its positive root conditions.

The exact equations also give a convergent series. If $P,M$ and the four cap coordinates are known through order $n-1$ in $h$, the coefficient at order $n$ is obtained by solving each gate's three tangent equations and then the two balance equations. The gate matrices have rows $(1,0,0)$, the clock gradient, and $(1,1,1)$ after dividing the cap equation by two. The two balances have coefficient matrix
$$
 \begin{pmatrix}-3&-3\\3&-3\end{pmatrix}
$$
in the two new coefficients of $P,M$. All entries and right sides at every order are rational, since both $\cos(\sqrt3h)$ and $(\sin(\sqrt3h)/h)^2$ have rational series. In particular,
$$
 e_*(\delta)=1-4h^2-\tfrac23h^3-\tfrac{37}3h^4+\tfrac{260}9h^5
 +\tfrac{56087}{405}h^6-\tfrac{225817}{405}h^7-\tfrac{2631436}{8505}h^8+O(h^9).
$$

### Composable information in the squared projective overlap

`ARGUED` Use the rational projective circle from `Omega.Projective.Circle` at the pinned OmegaMath revision. Write a nonzero coordinate pair as \(z=q+ip\) and identify common nonzero rational scalings. The group is \(G=\mathbb Q(i)^\times/\mathbb Q^\times\). Its composition is the pinned `Coordinates.mul`. The pinned `kappa` reads \(q^2/(p^2+q^2)\). Thus the two pairs \((1,2)\) and \((-1,2)\) both read \(4/5\). Composing each with \((1,2)\) gives \((4,3)\) and \((0,5)\), with overlaps \(9/25\) and \(1\). Both compositions have finite log overlap, and their difference is \(\log(5/3)\). [Pinned coordinate product](https://github.com/the-omega-institute/omegamath/blob/c64650600c048fead65474535c97ea3586d63c28/src/OmegaMath/Projective/Circle/Identity.lean#L22-L32) · [Pinned overlap and Cayley composition](https://github.com/the-omega-institute/omegamath/blob/c64650600c048fead65474535c97ea3586d63c28/src/OmegaMath/Projective/Circle.lean#L212)

The largest group-valued quotient determined by the overlap is the rational norm square class
$$
 \nu([z])=[|z|^2]\in\mathbb Q_{>0}^\times/\mathbb Q_{>0}^{\times2}.
$$
The norm is multiplicative and changing the representative multiplies it by a rational square. For \(q\ne0\), the overlap determines \(\nu\) through \(p^2+q^2=q^2/\kappa\). For \(q=0\), the norm is already a square.

To prove universality, let a group homomorphism have values determined by \(\kappa\). It identifies each \([z]\) with \([\bar z]=[z]^{-1}\), so it kills \(G^2\). This subgroup is exactly the kernel of the norm class. If the norm of \(z\) is a square, rescale by a rational so that \(u\bar u=1\). The class of \(u=-1\) is the identity. Otherwise \(w=1+u\) satisfies \(w/\bar w=u\), hence \([w]^2=[u]\). Conversely the norm of every square is a square. The first isomorphism theorem gives the asserted factorization. The same conclusion applies to any multiplicative target in which the image is a group.

The norm classes are precisely the finite products of the classes of \(2\) and primes \(p\equiv1\pmod4\). For a prime \(p\equiv3\pmod4\), divisibility of an integral sum of two squares forces both coordinates divisible by \(p\), so its valuation is even. Each allowable prime is itself a norm by \(2=1^2+1^2\) and the sum-of-two-squares theorem. The parity choices are independent by unique factorization in \(\mathbb Q\).

The squares are dense in the rational projective circle in its real topology. Indeed rational points are dense in the real projective circle and squaring is continuous and surjective on the real circle. Therefore every continuous group-valued overlap quotient with Hausdorff target is constant. Each norm-class fiber is a coset of the dense square subgroup and is itself dense. For any positive absolute overlap error, two distinct norm classes admit a common reported overlap. Thus the prime parities are available for exact rational states and have no uniform positive-noise recovery margin from overlap alone.

If the primitive integer coordinates satisfy \(\max(|p|,|q|)\le B\), the least overlap gap \(d_B\) between different norm classes is
$$
 d_1=\tfrac12,\qquad d_2=\tfrac15,\qquad
 d_B=\frac{2B-1}{(B^2+1)((B-1)^2+1)}\quad(B\ge3).
$$
For the upper bound at \(B\ge3\), use \((p,q)=(1,B)\) and \((1,B-1)\). The product of their norms is \((B(B-1)+1)^2+1\), which lies strictly between consecutive squares, so the classes differ. Direct enumeration gives the values through \(B=3\). For \(B=2\), an endpoint overlaps closest to a point of norm class \([5]\).

For \(B\ge4\), split the overlaps at \(1/2\), which itself occurs. Swapping coordinates preserves gaps and norm classes. A pair spanning the split has gap equal to the sum of the two gaps to \(1/2\). It therefore suffices to bound distinct overlaps for nonnegative slopes \(p/q,r/s\le1\). A pair containing slope zero has gap at least \(1/(B^2+1)\). For equal denominators \(q=s\), the sine of the angular difference is at least \(1/(2q)\) by the determinant bound, and the sine of the sum is at least \(2q/(q^2+1)\). Their product, the overlap gap, is again at least \(1/(B^2+1)\).

For distinct denominators and positive slopes, put \(a=p/q\), \(b=r/s\). The gap is at least
$$
\frac{a+b}{qs(1+a^2)(1+b^2)},
$$
since the absolute determinant is at least one. On \([1/q,1]\times[1/s,1]\) this expression has its minimum at a corner. In each coordinate its derivative can only change from positive to negative. If one denominator equals one, the corner bound is at least \(1/(2B)\). For distinct \(q,s\ge2\), either mixed corner is at least the corner \((1/q,1/s)\). After taking the difference for \((1/q,1)\), the sign is that of \((s-1)((q-1)s-q-1)\), which is nonnegative, and the other case exchanges \(q,s\). The corner \((1/q,1/s)\) gives \((q+s)/((q^2+1)(s^2+1))\), decreasing in both denominators and hence minimized at \(B,B-1\). The remaining corner \((1,1)\) gives \(1/(2qs)\ge1/(2B(B-1))\). This is at least the claimed \(d_B\) when \(B\ge4\), since with \(A=B(B-1)\) one has \((A+1)^2+1-2A(2B-1)=A(B-1)(B-4)+2\ge0\). This completes the lower bound.

The sharp uniform error threshold under this finite prior is \(d_B/2\sim B^{-3}\), with strict inequality required for unique recovery of the norm class.

For the native bilateral gates, the phase circle \(\mathbb C_i\) gives one exact restriction on these parity classes. A gate word acts as \(z\mapsto lz\bar r\) for signed Hurwitz units \(l,r\). If it maps all of \(\mathbb C_i\) into itself, then \(l\bar r=\lambda\in\mathbb C_i\) by evaluation at one. Evaluation at \(i\) gives \(ri\bar r=\pm i\). A Hurwitz half-unit sends the \(i\)-axis to the \(j\)- or \(k\)-axis. Hence \(r\) belongs to the eight coordinate units and \(\lambda\in\{\pm1,\pm i\}\). The induced map is \(\lambda z\) or \(\lambda\bar z\), so it preserves the rational norm class. Projectively all four possibilities occur. Taking two gates with a common right factor produces pure left action by a quotient of half-units, and conversely for the right action. The quotients realize \(i\) and \(j\), since for each coordinate unit there is a half-unit with negative corresponding coordinate whose product with that unit is again a half-unit of positive real part. The signed Hurwitz group is finite, so inverses are realized by repeated gates. This argument concerns words preserving the entire phase circle. [Pinned bilateral gate definition](https://github.com/the-omega-institute/trureturing-books/blob/7be698fa4c787419811eff87d031ac4851e9fb87/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

On words preserving this circle, the overlap changes only by \(\kappa\mapsto1-\kappa\) or stays fixed, so the sign ambiguity survives those continuations. A single native probe outside this stabilizer recovers the missing sine coordinate. Take \(l=(1-i-j-k)/2\) and \(r=(1-i-j+k)/2\). The \(i\) component of the normalized Hopf vector of \(lz\bar r\) is \(2pq/(p^2+q^2)\), by quaternion multiplication. Together with \(2\kappa-1\), it recovers the full signed Cayley point, which composes by the pinned circle law. One added scalar is necessary because \(z\) and \(\bar z\) can have distinct signed Cayley points at the same overlap. The probe requires access to a common registered \(i\)-axis after the bilateral gate.

The generators with odd prime index are the split primes of \(\mathbb Q(i)\). Their weighted count satisfies
$$
2\sum_{p\le x,\ p\equiv1\pmod4}\log p
=\sum_{2<p\le x}\log p+\sum_{2<p\le x}\chi_{-4}(p)\log p,
$$
where \(\chi_{-4}\) is the nontrivial character modulo four. The pinned ordinary Riemann hypothesis controls the first sum through the ordinary prime explicit formula. A square-root estimate for the second sum requires a separate twisted estimate, for example from the explicit formula for \(L(s,\chi_{-4})\) under its Riemann hypothesis. This locates the analytic input needed to count the parity generators quantitatively.

### Recovering bounded norm parity from two Hopf clocks

`MODEL / ARGUED` Let \((p,q)\) be a primitive nonzero integer pair with \(\max(|p|,|q|)\le B\), identified up to common sign. Write \(N=p^2+q^2\). The unknown is its rational norm square class \([N]\). Assume the compensated signed Gaussian zero-tail instrument accepts the normalized projective log overlap as the registered intercept, with unit gain and zero offset. At base carrier \(z\ge10^8\), \(0<d\le10^{-8}\), use the linked registration prior and carrier range \([z,1.008z]\). Assume the same relative coefficient, timing and amplitude budgets as in the joint registration theorem. [Gaussian joint registration](appendix-h-gaussian-clock-joint-registration.md) · [Normalized Hopf log overlap](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-haar-logarithmic-radial-clock)

Conjugate the unit spinor \((q+pi)/\sqrt N\) by the native bilateral gate with both halves \(u=(1+i+j+k)/2\). Its output is \((q+pj)/\sqrt N\). The Hopf vector is \(Xi-Yk\), where \(X=(q^2-p^2)/N\) and \(Y=2pq/N\). Thus one reference with Hopf vector \(i\) realizes the original scalar squared overlap \(\kappa=q^2/N\). For two signed readings, instead use the fixed reference Hopf directions \((3i+4j)/5\) and \((4j-3k)/5\). Each direction \(n\) has the normalized rational-coordinate lift of \(1-ni\), since \((1-ni)i=n(1-ni)\). The registered overlaps are \((1+3X/5)/2\) and \((1+3Y/5)/2\). They lie in \([1/5,4/5]\), so both normalized log clocks lie in \([0,1]\), including when \(q=0\). [Pinned bilateral gate definition](https://github.com/the-omega-institute/trureturing-books/blob/7be698fa4c787419811eff87d031ac4851e9fb87/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) · [Hopf ray kernel](https://github.com/the-omega-institute/trureturing/blob/5ef7a34f156e56f54923e48f88e534425e390ed3/D5/S3/Quantum/AURICOmega/QuaternionRayKernel.lean#L84-L88)

For \(B\ge3\), put \(N_B=B^2+(B-1)^2\). The minimum Euclidean distance of distinct norm classes in the signed Cayley circle is
$$
 D_B=\frac{2}{\sqrt{N_BN_{B-1}}}.
$$
The chord between primitive pairs \((p,q),(r,s)\) has length \(2|ps-qr|/\sqrt{(p^2+q^2)(r^2+s^2)}\). The closest rays are adjacent in projective angular order. Swapping the two coordinates and changing signs reduces one adjacent sector to the Farey sequence of order \(B\) on \([0,1]\). These symmetries preserve the norm class. Neighboring fractions have determinant one and distinct denominators, apart from the endpoints at order one. The largest product of their norms is \(N_BN_{B-1}\). Indeed, fractions strictly between zero and one with denominator \(q\) have norm at most \(q^2+(q-1)^2\). Each endpoint has norm at most two. The two fractions \((B-2)/(B-1)\) and \((B-1)/B\) attain the largest product. The norms of determinant-one neighbors multiply to \((pr+qs)^2+1\), so their classes differ. For \(B=1,2\) the corresponding squared distances are \(2\) and \(2/5\).

On each signed coordinate \(v\in[-1,1]\), the clock \(f(v)=-\tfrac12\log((1+3v/5)/2)\) has derivative magnitude between \(3/16\) and \(3/4\). The Euclidean separation of the two-clock catalogue is therefore at least \(3D_B/16\). Recover each intercept to error less than \(0.027/z\) by the existing joint spectral calibration. The nearest two-clock catalogue value then has the correct norm class whenever
$$
 2\sqrt2\,(0.027)/z < 3D_B/16.
$$
This gives a carrier of order \(B^2\). If the gain and additive offset are common but unknown, a third run at the known zero log overlap anchors the offset. Using the same gain estimate clipped to \([0.99,1.01]\), each clock error is then less than \((0.054+0.0453)/(0.99z)\). The order is unchanged.

A matching lower order holds for these two fixed clocks in the same timing model. The determinant-one extremizers differ in each registered intercept by at most \(3D_B/4\). At every carrier \(W\le1.008z\), timing errors of half the corresponding difference and opposite signs align the effective arguments exactly if \(3D_B/4\le 2/[500(1.008z+1)]\). This gives a common report in both acquisitions at all nominal settings, even with exact coefficients and amplitudes and adaptive selection. A reference with zero log overlap has the same true value for both classes and leaves the collision intact.

For comparison, the single untilted reference has minimum gap in finite log overlap, for \(B\ge4\),
$$
 g_B=\tfrac12\log\frac{1+(B-1)^{-2}}{1+B^{-2}}\sim B^{-3}.
$$
Among two finite overlaps strictly below one, the larger is at most \(B^2/(B^2+1)\). Their absolute difference is at least the previously proved \(d_B\), so their logarithmic ratio is minimized by the pair \((1,B)\), \((1,B-1)\). Its classes differ. A pair involving overlap one has log gap at least \(\tfrac12\log(1+B^{-2})\), which exceeds \(g_B\) for \(B\ge4\), since \((B/(B-1))^2<2\). Both minimizing log clocks lie in the registered range. The same timing cancellation gives a carrier lower bound of order \(B^3\), and the intercept estimate recovers the finite class above that order. The paired protocol improves the order by retaining both signed phase coordinates. It uses the physical identification of each measured Hopf log overlap with its Gaussian register. [Exact gate and separation replay](https://github.com/the-omega-institute/trureturing-experiments/pull/942)

### The inert-prime class of a rational Hopf fibre

`ARGUED` For a nonzero rational quaternion \(P=a+bi+cj+dk\), define \(N=P\bar P\) and \(H=P i P^{-1}\). Put \(C=\operatorname{Nm}_{\mathbb Q(i)/\mathbb Q}(\mathbb Q(i)^\times)\). Two rational lifts of the same \(H\) differ by right multiplication by an element of \(\mathbb Q(i)^\times\), because their quotient commutes with \(i\). Thus the largest quotient of the rational norm class determined by the Hopf direction is \(N\bmod C\). Each fibre realizes the whole coset \(NC\) of possible lift norms. The coset is specified by the valuation parities at primes \(\ell\equiv3\pmod4\). The other primes contribute to \(C\) by the two-squares theorem. Every finite pattern of the inert parities occurs, by applying the four-squares theorem to the product of the selected primes. These are the complementary prime indices to the earlier projective circle quotient. [Hopf fibre convention](https://github.com/the-omega-institute/trureturing/blob/5ef7a34f156e56f54923e48f88e534425e390ed3/D5/S3/Quantum/AURICOmega/QuaternionRayKernel.lean#L84-L125)

The scalar polar overlap is \(\kappa_+=(a^2+b^2)/N=(1+H_i)/2\). For \(\kappa_+>0\), the class is \(\kappa_+^{-1}\bmod C\). If \(\kappa_+=0\), the norm is \(c^2+d^2\), so the class is trivial. A rational unit quaternion lifts \(H\) exactly when this class is trivial. Indeed, one can change the norm of a rational lift to one precisely by multiplying its norm by an element of \(C\). Every rational unit direction has a rational lift, using \(1-Hi\) when \(H\ne-i\) and \(j\) at \(-i\). Its quotient norm is therefore defined over the whole rational Hopf sphere. Norm multiplication makes this class independent of the lift choices when taking a product of rational quaternion lifts. It is also invariant under the native bilateral unit gates, whose left and right factors have norm one. [Pinned polar split and gate model](https://github.com/the-omega-institute/trureturing-books/blob/7be698fa4c787419811eff87d031ac4851e9fb87/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

Rational cuts along an acute leg can change the class. If the native endpoint is \(P_1=P_0g\) with \(g=A+v\) a rational unit quaternion and \(0<A<1\), the rational cuts of the shortest round leg have representatives \(P_0(1+t v)\), with rational \(0\le t\le1/A\). Their relative norms are \(1+(1-A^2)t^2\), which are norms from \(\mathbb Q(\sqrt{-(1-A^2)})\). For example, the native gate with halves \((1-i+j+k)/2\), \((1-i+j-k)/2\) sends one to \((1+i+j+k)/2\). The acute arc has representatives \(1+s(i+j+k)\) for \(0\le s\le1\). A cut at \(s=1/3\) has primitive norm \(12\), odd valuation at three, while both endpoint classes are trivial. In every open subarc, both parities at three occur densely. Write \(s=u/w\) and use \(w\equiv0\pmod3\), \(u\not\equiv0\pmod3\) for odd valuation of \(w^2+3u^2\), and \(w\not\equiv0\pmod3\) for even valuation. These rational parameters are dense by taking arbitrarily large denominators in the indicated residue classes. Removing a common factor changes the norm by a square.

#### Scalar and vector separation at bounded coordinate height

Take primitive integral coordinates bounded by \(B\) in absolute value. Distinct inert classes have distinct \(\kappa_+\). Its denominator is at most \(4B^2\), so the absolute scalar separation is at least \(1/(16B^4)\). This order is sharp. For integers \(t\equiv2\pmod7\) take the primitive pairs of quaternions
$$
 P=(t+3,5,t,4),\qquad P'=(t,-4,t-3,-5).
$$
Their norms are \(N_\pm=2(t^2\pm3t+25)\). The valuation at seven is one for \(N_+\) and zero for \(N_-\), since \(4(t^2+3t+25)=(2t+3)^2+91\), while \(t^2-3t+25\not\equiv0\pmod7\) on this progression. From the two pairs of squared component sums, the numerator of the overlap difference is
$$
 ((t+3)^2+25)((t-3)^2+25)-(t^2+16)^2=900.
$$
Thus \(\kappa_+(P)-\kappa_+(P')=900/(N_+N_-)\) with both overlaps in \([1/2,2/3]\) for \(t\ge9\). One may take \(t=B-O(1)\). Finite log overlaps \(-\tfrac12\log\kappa_+\) have separation at least \(1/(32B^4)\), by the derivative bound, and on the displayed pair the log gap is at most the scalar gap. In the registered Gaussian model of the two-clock calculation, restrict the scalar prior to log overlaps in \([0,1]\). An intercept error less than \(0.027/z\) suffices to decode the quotient when \(z>1.728B^4\). Opposite timing shifts on the displayed pair give the corresponding order lower bound. Both clocks of the pair are within the registered prior.

The full Hopf direction has separation of order \(B^{-2}\). If \(n,m\) are two distinct Hopf directions with primary denominators \(N,N'\le4B^2\), their dot product has denominator dividing \(NN'\). Thus \(\|n-m\|^2=2(1-n\cdot m)\ge 2/(NN')\). To attain the order with different inert classes, take \(t\equiv0\pmod3\) and use
$$
 Q=(t,t-1,t-1,t-1),\qquad Q'=(t-1,t-2,t-2,t-2).
$$
Their norms have valuations one and zero at three, respectively. These quaternions lie in the plane spanned by one and \(i+j+k\), and the determinant of their two pairs of coefficients is \(-1\). Their normalized relative angle has absolute sine \(\sqrt3/\sqrt{N(Q)N(Q')}\). Their Hopf images lie on the circle about the \((i+j+k)/\sqrt3\) axis with radius \(\sqrt{2/3}\). Doubling the relative angle yields \(\|H(Q)-H(Q')\|^2=8/(N(Q)N(Q'))\).

The three axial log overlaps with reference directions \(i,j,k\) preserve this order on the prior where all three lie in \([0,1]\). Their coordinate map is \(v\mapsto-\tfrac12\log((1+v)/2)\) with derivative magnitude at least \(1/4\). The vector witness approaches the \(j\) direction, with axial overlaps tending to \((1/2,1,1/2)\). On this witness the derivative is also bounded above. Consequently the same spectral calibration and opposite timing shifts give upper and lower carrier orders of \(B^2\) for these three fixed references on that prior. The precise scalar collision shows why the polar reading alone requires fourth order even though it determines the exact inert class.

#### Two fixed coordinate axes still require fourth order

Take the Pell sequence \(m+n\sqrt2=(1+\sqrt2)^k\) and its successor \(r+s\sqrt2\). Along \(k=1\pmod{24}\) the first pair is \((1,1)\bmod9\) and the successor is \((3,2)\bmod9\), by iterating \((m,n)\mapsto(m+2n,m+n)\) modulo nine. Use the raw quaternion \((m+n(i+j))(1-j)\) and its counterpart for \((r,s)\). The norms are \(2(m^2+2n^2)\) and \(2(r^2+2s^2)\), with opposite valuation parities at three. Their projective integer coordinate heights are at most \(m+n\) and \(r+s\). Reduction to primitive coordinates only divides the norm by a square. The Hopf vector is
$$
\left(\frac{2mn}{S},-\frac{2mn}{S},\frac{m^2-2n^2}{S}\right),\qquad S=m^2+2n^2.
$$
The first two coordinates have magnitudes \(\sqrt{(1-S^{-2})/2}\) by the Pell identity. The two states differ by \(O(B^{-4})\) in these coordinates when both heights are comparable to \(B\). The fixed subsequence has bounded ratios of successive heights, so such a pair can be selected for every sufficiently large \(B\). Both axial overlaps lie in the calibrated range, since their smaller value is at least \((1-1/\sqrt2)/2>e^{-2}\). The log clocks also differ by \(O(B^{-4})\). Opposite timing shifts apply simultaneously to both. Cyclic coordinate rotation by a rational Hurwitz unit gives the same obstruction for any two of \(i,j,k\). Thus two fixed axial clocks still require carrier order \(B^4\), and three are necessary and sufficient for quadratic order within this fixed axial family and its stated prior.

Any two independent rational unit reference directions determine the inert class from their exact overlaps. Let \(e\) be an integer vector normal to their plane. Reflection across that plane sends the Hopf direction of \(P\) to the Hopf direction of \(ePj\), treating \(e\) as a pure quaternion. Conjugation by \(e\) acts as a half-turn about \(e\), and the right factor \(j\) sends the input Hopf axis to \(-i\). Moreover, \(N(e)\) is a sum of two rational squares. Conjugate with any rational lift of the first reference direction to rotate that direction to \(i\). The normal then lies in the \(j,k\) plane with unchanged norm. Hence reflection preserves the inert class. A pair of exact projected readings has at most these two reflected candidate directions.

For fixed rational unit references, a carrier of order \(B^4\) suffices on the prior where both log readings are calibrated. For distinct classes, the full Hopf distance is bounded below by a constant times \(B^{-2}\) even after reflecting either direction, since \(ePj\) has height at most a fixed multiple of \(B\). If the orthogonal projection gap in the reference plane is \(d\), the smaller full distance with the two reflection choices has square at most \(d^2+2d\), by the unit sphere lifting inequality. The two scalar coordinates in the fixed reference frame control \(d\) up to a constant, and their log map has derivative magnitude at least \(1/4\). Thus the two-clock gap between distinct classes is bounded below by a constant times \(B^{-4}\). The sharpness of this bound for general non-coordinate pairs remains open here.

### Prime 23 distinguishes the two native leg orders

`ARGUED` Use the matched one-turn and two-turn catalogue at the two registered phases. For either real cubic field \(K=\mathbb Q(\theta)\), use rational cuts with projective quaternion coordinates in \(K\). The first polynomial \(2\theta^3+\theta^2+2\theta-1\) has simple root \(2\) modulo \(23\). The second polynomial \(\theta^3+2\theta-1\) has simple root \(15\) modulo \(23\). Hensel lifting in each case fixes an embedding of \(K\) into \(\mathbb Q_{23}\). At this place the valuation of the norm from \(K(i)\) is even, because \(-1\) is nonsquare modulo \(23\). Consequently the valuation parity of the rational quaternion norm at this place is well-defined on each \(K\)-rational Hopf fibre.

Write \(A\) and \(B\) for the leg types whose signed round cosines are \(\theta\) and \(1/2-\theta\) at the first phase, and \((\theta^2-\theta+1)/2\) and \((\theta-\theta^2)/2\) at the second. The two cosines reduce to \(2,10\) at the chosen place in both fields. On a leg of cosine \(a\), relative norms of its projective cuts have the form \(1+(1-a^2)t^2\) in a rational parameter \(t\) increasing along the acute leg. The raw endpoint norm is a unit at this place on every leg. The parameterization follows by writing the relative unit quaternion as \(a+v\) and taking the ray of \(1+t v\).

For type \(A\), the coefficient \(1-a^2\) reduces to \(20\), and its negative reduces to the square \(3=7^2\bmod23\). The polynomial \(1+(1-a^2)t^2\) has a simple root modulo \(23\). Take one lift of that root modulo \(23^2\) that is not a root modulo \(23^2\) to obtain valuation one. Parameters reducing to zero give valuation zero. Both kinds of rational parameters occur in every open real subinterval: use arbitrarily large denominators equal to one modulo \(23^2\) and numerators in the selected residue class. For type \(B\), the coefficient reduces to \(16\), and its negative is nonsquare. An integral parameter gives valuation zero, and a parameter of negative valuation gives twice its valuation. Every cut of type \(B\) thus has even norm valuation.

The replay reduces the signed edge cosines in the two cubic fields. The 64 matched pairs at each phase have short words \(AB\) and \(BA\), 32 of each, and the long word \(ABA\). The two letters are distinguished by whether odd norm parity occurs in every open subinterval of a leg. Therefore the ordered local parity observations distinguish every pair under increasing retiming. The observation here is the set of parities available at exact projective cuts in arbitrarily small open intervals.

With both spinor endpoints of an individual leg registered at equal norm, one marked cut determines its letter. Take the ray of \(5P_0+P_1\), the common barycentric setting \(s=1/6\). The norm relative to \(P_0\) is \(26+10a\). The Hensel roots modulo \(529\) are \(301\) and \(521\), and the type \(A\) cosine reduces to \(301\) at both phases. Thus the relative norm reduces to \(391=17\cdot23\) on \(A\) and to \(195\) on \(B\). The cut reads odd and even respectively. Denominator six is minimal among common rational barycentric cuts. To have odd parity on \(A\), the reduced parameter must solve \(1+2s(1-s)=0\bmod23\), whose roots are \(4,20\). No fraction strictly between zero and one with denominator at most five has those residues.

The normalized squared spinor overlap of this cut with its initial endpoint is \(k(a)=(5+a)^2/(26+10a)\). It increases on the acute cosine range. In both phases the type \(A\) cosine lies in \((0.376,0.377)\) and the type \(B\) cosine lies in \((0.123,0.124)\). Using \(\log x\ge(x-1)/x\) for \(x\ge1\) and evaluating the two closer endpoints gives \(\tfrac12\log(k(0.376)/k(0.124))>0.0037\). When the instrument registers \(-\tfrac12\log k(a)\) as Gaussian intercept, the existing spectral error bound \(0.027/z\) therefore suffices for the letter at \(z\ge10^8\). The finite test uses a registered leg and its prescribed projective cut.

For an acquisition that reads only the parity bit at unmarked physical times, every finite deterministic adaptive schedule can receive the same all-even transcript on both paths. The all-even transcript fixes its finite set of query times. Even cuts are dense on every leg, so choose them in chronological order at those times and interpolate each retiming. Registered launch and finish have even valuation. The same construction works with positive lower and upper speed bounds whenever the common registered duration places both mean angular speeds strictly inside the bounds. Start from the two constant mean speeds. Each query angle can move by an arbitrarily small amount to an even cut, and the finitely many interpolated speeds remain within the bounds by strictness. Thus the local pattern and the marked cut can be recovered under the stated access conditions, while an unmarked parity-only acquisition requires further information about the traversal. [Exact inert-parity and prime-23 replay](https://github.com/the-omega-institute/trureturing-experiments/pull/944) · [Marked-cut replay](https://github.com/the-omega-institute/trureturing-experiments/pull/950)

## Classical native clock records and coherent clock preparation {#ou-native-classical-clock-coherent-boundary}

`MODEL / ARGUED` Fix an occurrence with Cayley phase $z_o=(\gamma_o+i/2)/(\gamma_o-i/2)$ and ordinary clock phases $w_j(o)=\exp(iu_j\gamma_o)$, where the frequencies $u_j$ are fixed real numbers. The exact Laurent polynomial identities on these pairs are generated by the relations
$$
w^m=1\qquad(m\in L),\qquad L=\{m\in\mathbb Z^d:\textstyle\sum_jm_ju_j=0\}.
$$
Indeed each nonzero-frequency character has count-normalized mean tending to zero on the positive occurrences by the fixed-base Landau limit and the zero count. Weyl's criterion makes the clock vector equidistributed on the torus $H_L=\{w\in\mathbb T^d:w^m=1\ (m\in L)\}$ with the Haar probability, including arbitrarily high tails. The saturated integer lattice $L$ has an integer basis extendible to a basis of $\mathbb Z^d$. In the corresponding Laurent coordinates, quotienting by the displayed relations gives a Laurent polynomial ring in $z$ and the free torus coordinates $t$. If a nonzero polynomial class vanishes on the actual pairs, remove its maximal factor $(z-1)^a$. The remainder still vanishes on the support since $z_o\ne1$, and its restriction to $z=1$ is a nonzero Laurent polynomial in $t$. Along arbitrarily high occurrences $z_o\to1$ and $t$ approaches every point of the free torus. The restriction consequently vanishes on the entire torus, a contradiction by Fourier independence. In particular the one-clock pair is a Laurent uniqueness set for every $u\ne0$. Frequencies $\log p$ at distinct primes have no nonzero integer relation by unique factorization.

Now supply fresh same-occurrence pure Cayley copies and a classical finite-alphabet gate process. Assume that each feasible finite external history $h$ has strictly positive probability $\ell_h(o)$ at every occurrence, and that conditional on $h$ the gates and permitted quantum operations are fixed, with all remaining occurrence dependence coming from the counted copies. The records may drive adaptive operations on quantum memories, and need not be disclosed to the processor. For any fixed nonzero frequency $u$, exact finite-stop preparation of $(|0\rangle+e^{iu\gamma_o}|1\rangle)/\sqrt2$ has success probability zero at every occurrence.

To prove this, fix finite counts of inputs and external records, pad unused copies, and condition on a feasible external history. Its successful CP map applied to the $N$-copy symmetric input is multiplied by the positive scalar $\ell_h(o)$. Purity of the total success output forces the range of each positive contribution into the target ray, including zero contributions. In the symmetric charge basis every individual success Kraus amplitude has polynomial coordinates $P_0(z_o),P_1(z_o)$ of degree at most $N$, so $P_1(z_o)=e^{iu\gamma_o}P_0(z_o)$ for every actual occurrence. The one-clock uniqueness identity makes both polynomials identically zero. Summing over histories, Kraus operators and the finite stopping counts proves the result, also allowing private randomness and variable stopping. Histories with phase-independent impossible transitions may be omitted from the sum.

For the conditionally independent native six-sign law, writing $k=2/\pi$ and $p\in\{2,3,5,7,11,13\}$, every gate record has probability $2^{-6}\prod_p(1+k s_p\cos(\gamma_o\log p))\ge[(1-k)/2]^6>0$. Independent repetitions, repeated use of the one sampled label and Markov resets with fixed transition support meet the finite-history premise. One supplied classical record already contains the exact attenuated clock coin $(1+s_2)/2$ with mean $[1+k\cos(\gamma_o\log2)]/2$, yet any finite number of such records together with any finite stopping count of the Cayley copies has zero exact success in pure clock preparation. A supplied label here is a classical record of all six signs. [Conditional sign law and native records](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md)

### Sharp finite-horizon bound for the clock coin {#ou-cayley-clock-coin-testing-envelope}

In the Cayley-only copy model, let the all-run coin target have probability $[1+v\cos(u\gamma_o)]/2$, $u\ne0$, $0<v\le1$, within uniform error $\epsilon<v/2$. Put $r=v-2\epsilon$ and $x=\sin^2(\theta_o/2)=1/(4\gamma_o^2+1)$. At each finite horizon $N$, the continuous stop-by-$N$ effects for the two outputs each have probability at most $(1-r)/2$ at the test phase $z=1$ by taking the two opposite high-ordinate subsequences. This is the same accumulation-point argument as the [Cayley clock coin converse](appendix-g-finite-li-phase-access.md). Its continue effect therefore has probability at least $r$ at the test input. The squared overlap of this reference pure input and the actual $N$-copy pure input is $y=(1-x)^N$.

For an effect with reference probability $a\ge r$ and actual probability $c$, the binary measurement fidelity inequality is
$$
\sqrt y\le\sqrt{ac}+\sqrt{(1-a)(1-c)}.
$$
Writing $a=\sin^2\alpha$, $c=\sin^2\beta$ with angles in $[0,\pi/2]$ gives $|\alpha-\beta|\le\arccos\sqrt y$. Thus
$$
\Pr_o(T>N)\ge L_r((1-x)^N),\qquad L_r(y)=[\max(0,\sqrt{ry}-\sqrt{(1-r)(1-y)})]^2 .
$$
This is sharp for the single-horizon two-input effect problem. In the reference basis, the actual state has coordinates $(\sqrt y,\sqrt{1-y})$. For $y>1-r$ use the projector onto $(\sqrt r,-\sqrt{1-r})$. For $y\le1-r$ use the complement of the actual state projector, giving actual probability zero and reference probability $1-y$. At $y=1$ a randomized effect of size $r$ attains the value. The optimal single-horizon effects can depend on the actual test phase and the horizon.

Summing the tail and lower bounding the decreasing sum by its integral gives
$$
\mathbb E_oT\ge \sum_{N\ge0}L_r((1-x)^N)\ge\frac{I(r)}{-\log(1-x)},\qquad
I(r)=r-(1-r)\log(1-r)-2\sqrt{r(1-r)}\arcsin\sqrt r .
$$
The integral is $I(r)=\int_{1-r}^1 L_r(y)\,dy/y$, strictly positive for $r>0$, with $I(1)=1$ by continuity. Evaluation uses $\int_{1-r}^1\sqrt{(1-y)/y}\,dy=\arcsin\sqrt r-\sqrt{r(1-r)}$. Thus $\liminf_{\gamma_o\to+\infty}x\mathbb E_oT\ge I(r)$, and $I(r)=r^2/6+O(r^3)$ as $r\downarrow0$. At $r=1$ the exact sum gives $\mathbb E_o T\ge1/x$. The original full law $p_o=A/(b^2+\gamma_o^2)$ has $p_o/x\to4A$, and its mean copy count is infinite. The single-horizon bound follows from the standard two-pure-input testing geometry. The integrated bound is a converse for the stopped coin task, with simultaneous attainment across horizons left open.

### Finite-cost, finite-variance scalar Cayley records have one tail limit {#ou-cayley-scalar-tail-variation}

Keep the original signed occurrence law $p_o=A/(b^2+\gamma_o^2)$ and only independent same-occurrence pure Cayley copies. A phase-independent scalar procedure, stopping almost surely at all actual inputs, returns any real score with conditional mean $f(\gamma_o)$, overall variance $V<\infty$ and mean copy count $C<\infty$. Let $0<\gamma_1<\gamma_2<\cdots$ be the distinct positive ordinates, selecting one occurrence at each sign. Then each sequence $f(\pm\gamma_j)$ has finite total variation and both converge to one common limit.

To prove this, put $C_o=\mathbb E_oT$, $S_o=\mathbb E_o(Y-\mathbb E_pY)^2$. The stopped fidelity and centered score inequalities from the [prime-window converse](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-stopped-scalar-optimum) apply to these Cayley inputs. For any disjoint occurrence pairs, using $w=\min(p_o,p_{o'})$, they imply
$$
\sum 2w\frac{|f(\gamma_o)-f(\gamma_{o'})|}{|\theta_o-\theta_{o'}|}\le \sqrt{C_E V_E},
$$
where $C_E,V_E$ are the copy and centered-score budgets on just the endpoints. Countably many disjoint pairs follow by monotone limits. Repeated occurrences at the same phase have the same conditional law, so choosing one representative only reduces each budget.

The Riemann–von Mangoldt formula with remainder $O(\log H)$ gives an eventual bound $D$ on the gaps of distinct positive ordinates. Indeed for sufficiently large fixed $D$ the smooth count increase $D\log H/(2\pi)$ dominates the two remainder bounds. Write $d_j=\gamma_{j+1}-\gamma_j$ and $\delta_j=\theta_j-\theta_{j+1}>0$. The Cayley derivative is $-1/(\gamma^2+1/4)$, so $\delta_j\le d_j/(\gamma_j^2+1/4)$. For all sufficiently large $j$, $\min(p_j,p_{j+1})/\delta_j\ge A/(2d_j)$, because $d_j\le D$. Split adjacent pairs into the two parity matchings. Each obeys the previous bound with the positive tail budgets $C_J^+,V_J^+$ from $j\ge J$, hence
$$
\sum_{j\ge J}\frac{|f(\gamma_{j+1})-f(\gamma_j)|}{d_j}\le\frac2A\sqrt{C_J^+V_J^+}.
$$
The gaps are bounded, proving finite variation and convergence. Reflection gives the negative version. Finally, pair $+\gamma_j$ with $-\gamma_j$. Their phase difference is $2\theta_j$, so $\sum_j p_j|f(\gamma_j)-f(-\gamma_j)|/\theta_j\le\sqrt{CV}$. Here $p_j/\theta_j\sim A/\gamma_j$ and $\gamma_j=O(j)$ by the same bounded gaps. If the two limits differed, the series would diverge. They are therefore equal.

By fixed-frequency Landau and Weyl, every continuous nonconstant periodic target evaluated at the actual positive ordinates has the entire range of the target among its tail cluster values. It cannot be an exact mean of a scalar Cayley procedure with both finite $C,V$, even with unbounded scores. More generally a target multiplied by a coefficient tending to a nonzero constant is excluded whenever its resulting tail does not converge. For a continuous real periodic target with range $[a_-,a_+]$, uniform approximation of its conditional mean with both finite moments requires error at least $(a_+-a_-)/2$ by the common limit, attained by the constant midpoint score.
