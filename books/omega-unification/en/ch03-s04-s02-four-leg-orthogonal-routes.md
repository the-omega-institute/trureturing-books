# 3.4.1.1.2 Geometry and Timing of Four-Leg Orthogonal Routes

On the unit three-sphere, follow two arcs that meet at a right angle. The inner product of the first and last spinors equals the product of the cosines of the two arc lengths. After two more legs, one can compare the time accumulated along the route with the time inferred from its endpoints. The arithmetic clock uses the [short-delay readings of the Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp).

## The cosine product and the dimension bound {#ou-four-leg-gram}

`ARGUED` Can the two-leg cosine product hold on **every contiguous subpath** as a route grows? On the unit round spinor sphere $S^3\subset\mathbb R^4$, let $q_0,\ldots,q_m$ be successive vertices and let $s_k=q_{k-1}\cdot q_k=\cos a_k$ with $0<a_k<\pi/2$. Require $q_i\cdot q_j=\prod_{k=i+1}^j s_k$ for every $i<j$. The Gram matrix then has determinant $\prod_{k=1}^m(1-s_k^2)>0$. Indeed, the successive residuals $q_k-s_k q_{k-1}$ are perpendicular to all earlier vertices and have squared length $1-s_k^2$. This requires $m+1$ independent ambient directions. Three legs can meet all the conditions on $S^3$ by choosing one new perpendicular direction at each step. Four legs cannot.

Suppose four legs satisfy the rule on every proper contiguous subpath. Both end residuals $q_0-s_1q_1$ and $q_4-s_4q_3$ are perpendicular to the three independent middle vertices $q_1,q_2,q_3$. Their common orthogonal complement is a line, giving exactly two possible endpoint readings,

$$
q_0\cdot q_4=s_1s_2s_3s_4\ \pm\ \sin a_1\sin a_4 .
$$

Both values are attained by reflecting the final vertex across the span of the middle three. In particular, when all legs have angle $a$, every two-leg corner can be exactly right and every three-leg reading exact. Yet the whole-route cosine differs from $\cos^4 a$ by exactly $\sin^2 a$. For sufficiently small $a$, use the specified logarithmic clock $T(x)=-K\log\cos x$. The absolute discrepancy between the endpoint reading and the sum of four leg readings, divided by that sum, tends to $1/2$ as $a\to0$. Thus absolute agreement in the shrinking limit can coexist with a leading-order relative discrepancy. This obstruction concerns a spinor recorded in $S^3$ and the demand that all contiguous readings factor. A clock that stores the individual legs retains additional path information.

If only the adjacent corners must be exactly right, how small can the worst remaining discrepancy be? Take four equal legs of angle $a$ on $S^3$ and put $s=\cos a\in(0,1)$. Among all such routes minimize the largest absolute difference between an observed endpoint cosine and $s^k$ over the two three-leg subpaths and the four-leg route. The minimum is attained and equals

$$
\epsilon_*=\frac{2(1-s^2)}{1+2s+\sqrt{(1+2s)^2+4}} .
$$

In particular, $\epsilon_*/a^2\to(\sqrt{13}-3)/2$ as $a\to0$. Allowing the three-leg readings to vary reduces the coefficient of the discrepancy, while the optimal error still has quadratic order.

`ARGUED` Number the vertices from $0$ through $4$. Write $K_{ij}=s^{|i-j|}$ for the desired Gram matrix and $M_{ij}=1$ for $|i-j|>2$, zero otherwise. The Gram matrix $K+E$ of any admissible route is singular, and the entrywise bound is $|E|\le\epsilon M$. Taking a null vector gives $|v|\le\epsilon |K^{-1}|M|v|$, so $\epsilon$ is at least the reciprocal of the spectral radius of $|K^{-1}|M$. This bound is attained. The tridiagonal $K^{-1}$ has negative off-diagonal entries, so $D=\operatorname{diag}(1,-1,1,-1,1)$ satisfies $DK^{-1}D=|K^{-1}|$. For the reciprocal radius $\epsilon$, the matrix $K-\epsilon DMD$ is positive semidefinite and singular: the largest eigenvalue of $K^{-1/2}DMDK^{-1/2}$ equals that radius. Its Gram vectors therefore fit in $\mathbb R^4$ and have the prescribed leg lengths and right turns. To evaluate the radius multiply by $1-s^2$ and use reflection about the middle vertex. A nonnegative leading eigenvector can be chosen reflection-symmetric. On this subspace the scaled matrix has characteristic polynomial $t[t^2-(1+2s)t-1]$, giving the value above.

## Clock readings for reflected routes {#ou-four-leg-reflection-clock}

For four equal legs with every proper subpath exact, can the arithmetic clock still see the discrepancy when the two reflected configurations are equally likely? Use the logarithmic clock with $K=1$ and put $x=\sin^2 a/\cos^4 a$. For sufficiently small $a$ the two differences between the endpoint and accumulated clocks are $t_\pm=-\log(1\pm x)$. Use the same signed ordinate on the two clocks in each record, drawn from the four-center Poisson law independently of the reflection. Write $I(t)=\Im F(t)$, $\mu=I'(0)$, and $D(t)=1-\Re F(t)$. Under classical RH the signed mean over the two configurations satisfies

$$
\frac{I(t_-)+I(t_+)}2\sim\frac{\mu}{2}a^4 .
$$

Indeed $I$ is odd with continuous derivative near zero and $t_-+t_+=-\log(1-x^2)\sim a^4$. Individually the two readings are asymptotic to $\mp\mu a^2$. In the cosine measurement the two losses have the same sign. The full-spectrum cusp $D(t)\sim(A/2)|t|\log(1/|t|)$ gives a mean loss asymptotic to $A a^2\log(1/a)$.

`CERT` At $\tan(a/2)=1/256$ the sine readings lie in $(-0.628706,-0.628705)$ and $(0.628737,0.628738)$ for $t_+$ and $t_-$ respectively. The equal-weight sine mean lies between $0.0000161346$ and $0.0000161358$, while the mean cosine loss lies between $0.2224098894$ and $0.2224098906$. At each center the logarithmic derivative of $\xi$ gives its normalization. Keeping the central atom of each component leaves total mass below $5.49\times10^{-10}$. These observables depend on the stipulated clock, common sampled ordinate and equal reflection weights.

## Native gates and integer preparations {#ou-four-leg-native-gates}

Can the native hexagram gates prepare either four-leg configuration in that clock experiment? If all five vertices must lie in one orbit of the 288 bilateral Hurwitz rotations, four equal legs with $0<a<1/8$ radians cannot satisfy the cosine product on every proper contiguous subpath. This applies even when each instruction may be a word in the 64 gates. It includes the continuous-spinor example at $\tan(a/2)=1/256$.

`ARGUED` Take $p=q_2$ as reference and write $q_i=L_i p R_i^{-1}$ with Hurwitz units on both sides and $L_2=R_2=1$. For every pair, the distance between $L_i^{-1}L_j$ and $pR_i^{-1}R_jp^{-1}$ equals the chord between $q_i$ and $q_j$. It is less than $4a<1/2$. Their real parts lie on the half-integer grid, so the two tables of real parts agree. Using the identity at the middle vertex shows that the left and right imaginary vectors also have equal Gram matrices. They are related by a proper rotation: conjugation by $p$ brings each right vector within $2a<1/4$ of its left partner. The error in any oriented triple product is then less than $3/4$, whereas opposite nonzero Hurwitz triple products of equal magnitude differ by at least $1$. If the vectors span a proper subspace, their isometry can be extended with either orientation. The resulting rotation lifts to a unit quaternion $w$ with $L_i w=wR_i$ for all $i$.

Thus $q_i=w(b+r n_i)$, where $b$ is real, $r^2=1-b^2$, and the unit imaginary vectors $n_i$ lie in a single orbit of the tetrahedral rotation group. Write $s=\cos a$. The first four vertices have nonsingular Gram matrix $K_{ij}=s^{|i-j|}$, so $b\ne0$ and $b^2=1/(\mathbf1^T K^{-1}\mathbf1)=(1+s)/(4-2s)$. The one-dimensional end-residual relation above, projected onto $w$, selects $n_4-n_0=s(n_3-n_1)$. The inner products one and three legs apart on this smaller sphere are

$$
c_1=(2s-1)/3,\qquad c_3=-1+2(1-s)^2(1+s)/3<-1/2 .
$$

The rotations taking $n_0$ to $n_3$ and $n_1$ to $n_4$ must be half-turns since the other tetrahedral rotations have angle at most $2\pi/3$. Let $u,v$ be the projections of $n_0,n_1$ on the respective half-turn axes. Both squared lengths equal $(1+c_3)/2$. The residual relation becomes $(1-s)(n_0+n_1)=2(v-su)$. Its squared norm would require $1=1+s^2$ for orthogonal axes or $1=(1\pm s)^2$ for coincident axes. The three tetrahedral half-turn axes are mutually perpendicular and $0<s<1$, exhausting the possibilities. The bound $1/8$ is sufficient for the exclusion.

A native gate experiment can nevertheless make every local turn exactly right at arbitrarily small scale. For any $0<s=\cos a<1$, apply the four single instructions $30030,14,65,30030$ in that order. Choose $A,B>0$ with $A^2+B^2=1$ and $AB=s/(2+s)$. Put $r^2=(1-s)(2+s)/2$ and start at the unit quaternion $q_0=\sqrt{1-r^2}+r(Ai+Bj)$. Each gate acts by conjugation. The five successive imaginary directions in the $(i,j,k)$ frame are

$$
(A,B,0),\ (0,A,B),\ (-B,0,A),\ (-A,-B,0),\ (0,-A,-B).
$$

For separations of one, two, three and four legs, the corresponding spinor inner products are $s,\ s^2,\ s^2+s-1,\ s^2$. Hence the four legs have the same prescribed length and all three turns are exactly right. Both three-leg readings miss $s^3$ by $-(1+s)(1-s)^2$, of order $a^4$. The entire route ends at overlap $s^2$, so its direct logarithmic clock reads **exactly half** the four-leg sum for every $0<s<1$. Each two-leg observer sees the calibrated equality throughout the sequence. An observer comparing the whole path to its direct arc sees the factor of two. The construction uses real initial spinors and the stated logarithmic reading.

The same endpoints admit a direct experimental comparison of one, two and four instructions. Gate $33$, the sequence $462,2145$, and the sequence $30030,14,65,30030$ implement the same operation on **every input spinor**. The first two have the same conjugating unit $(1-i+j-k)/2$ and the four-gate product is its negative, which induces the same conjugation. On the equal-leg input above, the two-gate route passes through imaginary direction $(B,0,-A)$ and reaches $(0,-A,-B)$, also the four-gate endpoint. Each of its legs has angular length $a$, and their corner is right. The direct one-gate arc has endpoint cosine $s^2$.

For any isotropic clock assigning a real reading $T(a)$ to each leg, the accumulated readings along the two broken routes are $2T(a)$ and $4T(a)$. Equality of these times would force $T(a)=0$ at every allowed angle, without any regularity assumption on $T$. For $T(a)=-K\log\cos a$ the one-gate and two-gate times agree exactly, and the four-gate time is twice their common value. Thus equality of the gate action coexists with distinct elapsed readings on identical endpoint spinors throughout this family. Positive timing of both routes requires retaining a path-dependent observable if they are to be distinguished.

There is also a distinction in the continuous **gate motion**. For each of these same-trigram instructions choose the shortest unit-quaternion arc from $1$ to the code's rotor $u$ of real part $1/2$. Apply its conjugation continuously and compose in execution order. This specifies a rotation path on all imaginary vectors. Compare the two- or four-gate motion to the one-gate motion by following it with the reversal of the one-gate path. Under the double cover $S^3\to SO(3)$ by quaternion conjugation, the lift of the resulting loop starts at $1$. It ends at $1$ after two gates and the reversal, and at $-1$ after four gates and the reversal. Since $S^3$ is simply connected, the two-gate motion is homotopic to the one-gate motion with endpoints fixed, and the four-gate motion represents the other relative homotopy class. The lift records a property of the entire rotation path. A single spinor trajectory takes values in $S^3$, where every closed trajectory can contract. The code interpolation here specifies the gate motion independently of the short arcs used for the carried clock.

One calibrated tangent probe distinguishes the one-, two- and four-gate routes even when the one- and two-gate logarithmic clocks agree. At the common start transport $k$ along the short great-circle arcs by the round Levi-Civita connection. At the common endpoint read its component along $i$. Both reference vectors are tangent at their respective vertices. On the real equal-leg family above, the three readings divided by $a^2$ tend respectively to $1/8,\ 3/8,\ -5/8$ as $a\to0$.

For unit vertices $x,y$ the transported tangent is $v-(v\cdot y)(x+y)/(1+x\cdot y)$. Write the vertices as $(\sqrt{1-r^2},r n_j)$. In each step the change in the $i$ component to leading order is $-r^2(n_{j+1,z}-n_{j,z})(n_{j,x}+n_{j+1,x})/2$. The signed sums before the factor $-r^2/2$ are $-AB,-1,1+2AB$ on the three routes. Now $r^2/a^2\to3/4$ and $AB\to1/3$, giving the claimed limits. On the integer preparation $(377,144)$, exact rational transport puts the same three readings in $(2.3025,2.3026)\times10^{-6}$, $(6.9075,6.9076)\times10^{-6}$ and $(-11.513,-11.512)\times10^{-6}$. This comparison uses a specified connection and a common oriented tangent reference at each end.

`MODEL` The three native routes can reach the same spacetime event with the same proper time under an explicit speed schedule. Use the [static product and speed cap](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport), permit waiting and instantaneous speed changes, and put $b_1=R\arccos(s^2)/c,\ b_2=2Ra/c,\ b_4=4Ra/c$. These are the light travel times along the three spatial routes. For a cap $\beta c$ with $0<\beta<1$, set $k=\beta/(1+\sqrt{1-\beta^2})$ and $h=k b_1$. The earliest common arrival time is $T_*=(b_4^2+h^2)/(2h)$ and all three clocks can read $\tau_*=T_*-h$ there. On route $j$, wait at the start and then travel at constant speed, using

$$
W_j=\frac{b_4^2-b_j^2}{2h},\qquad \frac{v_j}{c}=\frac{2h b_j}{b_j^2+h^2}.
$$

Indeed $W_j+b_j/(v_j/c)=T_*$ and $W_j+(T_*-W_j)\sqrt{1-(v_j/c)^2}=\tau_*$. The shortest route reaches the cap and the longest has no wait. The earliest-time bound for those two routes gives necessity for the triple. At this schedule the ratio of the two positive waits, $W_2/W_1=(b_4^2-b_2^2)/(b_4^2-b_1^2)$, tends to $6/7$ as $a\to0$, independently of the chosen cap. A clock phase driven by the common proper time now agrees record by record. In this product metric waiting does not rotate the transported spatial tangent, so the preceding tangent probe still distinguishes the three histories.

How much of this effect survives integer preparation? Run the same four instructions on the normalized [Pell inputs](appendix-a-rational-orthogonal-gates.md), with integer representative $(8t+1,4x,4y,0)$, $t=xy$ and $x^2-3xy+y^2=1$ on the stated sequence. Let $s=\cos a$ be the common adjacent overlap and put $N=64t^2+64t+17$. Both the two-leg and four-leg endpoint overlaps equal $h=s^2+16/N^2$. Every local corner has turning cosine $\eta=(h-s^2)/(1-s^2)\sim a^6/256$. As the legs shrink, the whole-route direct logarithmic clock divided by the four-leg sum satisfies

$$
\frac{\log h}{4\log s}=\frac12-\frac{a^6}{512}+o(a^6).
$$

This follows by expanding $\log(h/s^2)$ using the given $\eta$. The pairwise timing errors are of order $a^8$ and the four-leg ratio stays near one half.

`CERT` Take $(x,y)=(377,144)$ and $K=1$. For each adjacent pair the direct clock minus the leg sum lies between $-4.498\times10^{-22}$ and $-4.496\times10^{-22}$. Over the four legs the corresponding difference lies between $-0.000018421$ and $-0.000018420$. On this same integer preparation the shared signed-ordinate clock gives a mean sine between $-0.2037454610$ and $-0.2037454598$ for the four-leg difference, conditional on classical RH and the four-center Poisson law. The first two quantities use only the native gate arithmetic and the specified logarithmic clock.

## Clock memory on a closed route {#ou-four-leg-loop-memory}

What memory lets a route clock retain the elapsed reading after the spinor returns? Follow the four native gates by their inverses in reverse order, with addresses $1,462,2145,1$. The resulting eight instructions restore every input. On the equal-leg preparation each repetition accumulates $\tau=-8K\log s>0$ for $K>0$. For any sequence with positive leg overlaps, one positive register $u$ initialized to one and updated by $u\gets u\,s_k$ stores the cumulative reading $-K\log u$. The directed reading between recorded cuts $i\le j$ is $-K\log(u_j/u_i)$. This construction requires a register capable of retaining the accumulated value.

`ARGUED` A deterministic device with a finite set of internal states, no external clock and the same update on each complete loop has an exact memory cost. Require absolute error at most $\epsilon\ge0$ at every loop boundary from $0$ through $N$. Each state reports one real reading. The minimum number of states is

$$
\max\{1,N+1-\lfloor 2\epsilon/\tau\rfloor\}.
$$

If the device has $M\le N$ states, its first repetition occurs at some $j=p+d\le M$, after which its states repeat with period $d$. The state at $p$ recurs at $p+d\lfloor(N-p)/d\rfloor$. These visits differ by at least $N-M+1$ loops, so their true times must fit in an interval of width $2\epsilon$. For attainment, count loops exactly until only $\min(N,\lfloor2\epsilon/\tau\rfloor)$ loops remain. Keep the final state fixed and report the midpoint of the remaining time interval. Thus exact global timing on unbounded repetitions requires arbitrarily many distinguishable states, even though every repetition restores the same spinor and gate action.

Could a bounded phase reading remove the memory cost on an indefinitely repeated native loop? After $n$ loops of duration $\tau=-8K\log s$, use the complex ensemble reading $F(n\tau)=\mathbb E\exp(i n\tau\Gamma)$ for the signed four-center clock. A deterministic finite-state device with the same update on each loop eventually reports a periodic sequence. For all positive $\tau$ outside a countable set, its smallest achievable uniform complex error over all $n$ equals the radius of the smallest closed disk containing the full curve $F(\mathbb R)$. A device reporting the disk center attains this value.

To see the lower bound, take any finite list of ordinates. Exclude durations for which a nonzero integer linear combination of the ordinates times $\tau/(2\pi)$ is a nonzero rational number. In every residue class of loop counts modulo any period, the sampled phases are then dense in the closure of the same continuous torus orbit. Indeed, every integer character constant on the sampled orbit differences is also constant on the continuous orbit differences. Taking longer finite lists exhausts the spectral mass, so in each residue class the closure of the complex readings contains $F(\mathbb R)$. Each recurring output must therefore cover the full curve within its error disk.

`CERT` Under classical RH this radius exceeds $0.9996361$ for the specified preparation. Evaluate half the chord between $F(0)=1$ and $F(\pi/\gamma_{11431})$ using the four central atoms and a bound for the omitted mass. Even for the explicit choice $\tau=2\pi\sqrt2/\gamma_{11431}$ one obtains a uniform-error lower bound of $0.84615384$. Multiply the error sequence by $e^{-in\tau\gamma_{11431}}$ and average over $n$. The average of any eventually periodic output with this modulation is zero. The true reading retains the total nonnegative weight at the sampled frequency, including the first component's central atom. This argument applies to the complex mean phase on an unbounded time horizon, with exact repeated timing and the common sampled ordinate retained throughout a record.

For the explicit loop duration $\tau=2\pi\sqrt2/\gamma_{11431}$, how long can $M$ deterministic states keep the complex error at most $1/2$? The longest such horizon grows on the order of $M^2$. Let $w$ be the mass contributed by the first component at its own central atom. Two counts $d$ steps apart have central phases differing by $2\pi d\sqrt2$ modulo $2\pi$. If the device revisits a state with period $d\le M$, take $\delta$ as the distance from $d\sqrt2$ to the nearest integer $m$. The integer $2d^2-m^2$ is nonzero, so $\delta\ge1/(2\sqrt2\,d+1/2)$. After $k=\lceil1/(3\delta)\rceil$ periods the two central phases have chord at least $\sqrt3$. The other atoms can subtract at most $2(1-w)$ from that chord's weighted contribution. At least one error thus exceeds $0.578$, whereas both device readings coincide. With a transient of length at most $M-d$, this failure occurs by count $M+(2\sqrt2\,M^2+M/2)/3$.

For a construction, choose positive Pell integers $m,d$ with $m^2-2d^2=1$. Use a cycle of $d$ states reporting $w e^{2\pi i nm/d}$ at count $n$. The discarded mass is $1-w$ and the central phase error is at most $2\pi w n/[d(m+\sqrt2\,d)]$. Through $n\le9d^2/50$ the total error is below $0.493$. The positive Pell denominators starting at $2$ grow by a factor at most $6$. Hence for every $M\ge2$ one can use at most $M$ states and meet the target through $\lfloor M^2/200\rfloor$ loops. The numerical margins use the full RH Poisson normalization. The two bounds establish the exponent for this chosen duration and tolerance.

`MODEL` The distribution of timing errors can change how much memory the phase observer needs. Put $h=\pi/\gamma_{11431}$, retain $\tau=2\sqrt2\,h$, and allow each loop to take time $\tau+X$, independently between loops and independently of the common ordinate. Compare equiprobable offsets $X=\pm h$ with a uniform offset on $[-\sqrt3\,h,\sqrt3\,h]$. Both have mean zero and variance $h^2$, and all durations are positive. Writing $\phi(g)=\mathbb E e^{igX}$, the mean phase at count $n$ becomes $\mathbb E[(e^{i\tau\Gamma}\phi(\Gamma))^n]$.

With the two-point offsets, $\phi(g)=\cos(hg)$, so the first component's central atom retains unit amplitude and acquires the sign $-1$ per loop. Its sampled frequency still has an irrational rotation angle in turns. The modulated-average argument gives uniform error greater than $0.84615384$ for every deterministic finite-state predictor. With uniform offsets, $\phi(g)=\sin(\sqrt3\,hg)/(\sqrt3\,hg)$. Its modulus is strictly below one at every signed zero ordinate, so the mean tends to zero. A two-state predictor reporting one initially and zero after the first loop already has uniform error below $0.133331$. This `CERT` bound sums the four central masses times their respective $|\phi|$ and allows the entire omitted mass at unit amplitude. Thus at equal loop-time variance the choice of timing law changes the performance of the phase readout. These bounds compare predictions of the ensemble mean under the specified independent timing fluctuations.

[Return to the constant-speed timing and parallel transport experiment.](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport)
