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

`ARGUED` For four equal legs with every proper subpath exact, can the arithmetic clock still see the discrepancy when the two reflected configurations are equally likely? Use the logarithmic clock with $K=1$ and put $x=\sin^2 a/\cos^4 a$. For sufficiently small $a$ the two differences between the endpoint and accumulated clocks are $t_\pm=-\log(1\pm x)$. Use the same signed ordinate on the two clocks in each record, drawn from the four-center Poisson law independently of the reflection. Write $I(t)=\Im F(t)$, $\mu=I'(0)$, and $D(t)=1-\Re F(t)$. Under classical RH the signed mean over the two configurations satisfies

$$
\frac{I(t_-)+I(t_+)}2\sim\frac{\mu}{2}a^4 .
$$

The function $I$ is odd. Its [derivative series over paired ordinates](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-paired-ordinate-sine-derivative) converges uniformly, so $I'$ is continuous near zero. Also $t_-+t_+=-\log(1-x^2)\sim a^4$. Individually the two readings are asymptotic to $\mp\mu a^2$. In the cosine measurement the two losses have the same sign. The full-spectrum cusp $D(t)\sim(A/2)|t|\log(1/|t|)$ gives a mean loss asymptotic to $A a^2\log(1/a)$.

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

`ARGUED` There is also a distinction in the continuous **gate motion**. For each of these same-trigram instructions choose the shortest unit-quaternion arc from $1$ to the code's rotor $u$ of real part $1/2$. Apply its conjugation continuously and compose in execution order. This specifies a rotation path on all imaginary vectors. Compare the two- or four-gate motion to the one-gate motion by following it with the reversal of the one-gate path. Under the double cover $S^3\to SO(3)$ by quaternion conjugation, the lift of the resulting loop starts at $1$. It ends at $1$ after two gates and the reversal, and at $-1$ after four gates and the reversal. Since $S^3$ is simply connected, the two-gate motion is homotopic to the one-gate motion with endpoints fixed, and the four-gate motion represents the other relative homotopy class. The lift records a property of the entire rotation path. A single spinor trajectory takes values in $S^3$, where every closed trajectory can contract. The code interpolation here specifies the gate motion independently of the short arcs used for the carried clock.

For every sufficiently small positive arc angle $a$ in the real equal-leg family above, one calibrated tangent probe distinguishes the one-, two- and four-gate routes even when the one- and two-gate logarithmic clocks agree. At the common start transport $k$ along the short great-circle arcs by the round Levi-Civita connection. At the common endpoint read its component along $i$. Both reference vectors are tangent at their respective vertices. On the real equal-leg family above, the three readings divided by $a^2$ tend respectively to $1/8,\ 3/8,\ -5/8$ as $a\to0$.

For unit vertices $x,y$ the transported tangent is $v-(v\cdot y)(x+y)/(1+x\cdot y)$. Write the vertices as $(\sqrt{1-r^2},r n_j)$. In each step the change in the $i$ component to leading order is $-r^2(n_{j+1,z}-n_{j,z})(n_{j,x}+n_{j+1,x})/2$. The signed sums before the factor $-r^2/2$ are $-AB,-1,1+2AB$ on the three routes. Now $r^2/a^2\to3/4$ and $AB\to1/3$, giving the claimed limits. `CERT` On the integer preparation $(377,144)$, exact rational transport puts the same three readings in $(2.3025,2.3026)\times10^{-6}$, $(6.9075,6.9076)\times10^{-6}$ and $(-11.513,-11.512)\times10^{-6}$. This comparison uses a specified connection and a common oriented tangent reference at each end.

`MODEL` The three native routes can reach the same spacetime event with the same proper time under an explicit speed schedule. Use the [static product and speed cap](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport), permit waiting and instantaneous speed changes, and put $b_1=R\arccos(s^2)/c,\ b_2=2Ra/c,\ b_4=4Ra/c$. These are the light travel times along the three spatial routes. For a cap $\beta c$ with $0<\beta<1$, set $k=\beta/(1+\sqrt{1-\beta^2})$ and $h=k b_1$. The earliest common arrival time is $T_*=(b_4^2+h^2)/(2h)$ and all three clocks can read $\tau_*=T_*-h$ there. On route $j$, wait at the start and then travel at constant speed, using

$$
W_j=\frac{b_4^2-b_j^2}{2h},\qquad \frac{v_j}{c}=\frac{2h b_j}{b_j^2+h^2}.
$$

Indeed $W_j+b_j/(v_j/c)=T_*$ and $W_j+(T_*-W_j)\sqrt{1-(v_j/c)^2}=\tau_*$. The shortest route reaches the cap and the longest has no wait. The earliest-time bound for those two routes gives necessity for the triple. At this schedule the ratio of the two positive waits, $W_2/W_1=(b_4^2-b_2^2)/(b_4^2-b_1^2)$, tends to $6/7$ as $a\to0$, independently of the chosen cap. A clock phase driven by the common proper time now agrees record by record. Waiting in this product metric preserves the transported spatial tangent. The probe therefore still distinguishes all three routes in the short-arc regime above and on the integer preparation $(377,144)$.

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

`ARGUED` Could a bounded phase reading remove the memory cost on an indefinitely repeated native loop? After $n$ loops of duration $\tau=-8K\log s$, use the complex ensemble reading $F(n\tau)=\mathbb E\exp(i n\tau\Gamma)$ for the signed four-center clock. A deterministic finite-state device with the same update on each loop eventually reports a periodic sequence. For all positive $\tau$ outside a countable set, its smallest achievable uniform complex error over all $n$ equals the radius of the smallest closed disk containing the full curve $F(\mathbb R)$. A device reporting the disk center attains this value.

To see the lower bound, take any finite list of ordinates. Exclude durations for which a nonzero integer linear combination of the ordinates times $\tau/(2\pi)$ is a nonzero rational number. In every residue class of loop counts modulo any period, the sampled phases are then dense in the closure of the same continuous torus orbit. Indeed, every integer character constant on the sampled orbit differences is also constant on the continuous orbit differences. Taking longer finite lists exhausts the spectral mass, so in each residue class the closure of the complex readings contains $F(\mathbb R)$. Each recurring output must therefore cover the full curve within its error disk.

`CERT` Under classical RH this radius exceeds $0.9996361$ for the specified preparation. Evaluate half the chord between $F(0)=1$ and $F(\pi/\gamma_{11431})$ using the four central atoms and a bound for the omitted mass. Even for the explicit choice $\tau=2\pi\sqrt2/\gamma_{11431}$ one obtains a uniform-error lower bound of $0.84615384$. Multiply the error sequence by $e^{-in\tau\gamma_{11431}}$ and average over $n$. The average of any eventually periodic output with this modulation is zero. The true reading retains the total nonnegative weight at the sampled frequency, including the first component's central atom. This argument applies to the complex mean phase on an unbounded time horizon, with exact repeated timing and the common sampled ordinate retained throughout a record.

For the explicit loop duration $\tau=2\pi\sqrt2/\gamma_{11431}$, how long can $M$ deterministic states keep the complex error at most $1/2$? The longest such horizon grows on the order of $M^2$. Let $w$ be the mass contributed by the first component at its own central atom. Two counts $d$ steps apart have central phases differing by $2\pi d\sqrt2$ modulo $2\pi$. If the device revisits a state with period $d\le M$, take $\delta$ as the distance from $d\sqrt2$ to the nearest integer $m$. The integer $2d^2-m^2$ is nonzero, so $\delta\ge1/(2\sqrt2\,d+1/2)$. After $k=\lceil1/(3\delta)\rceil$ periods the two central phases have chord at least $\sqrt3$. The other atoms can subtract at most $2(1-w)$ from that chord's weighted contribution. At least one error thus exceeds $0.578$, whereas both device readings coincide. With a transient of length at most $M-d$, this failure occurs by count $M+(2\sqrt2\,M^2+M/2)/3$.

For a construction, choose positive Pell integers $m,d$ with $m^2-2d^2=1$. Use a cycle of $d$ states reporting $w e^{2\pi i nm/d}$ at count $n$. The discarded mass is $1-w$ and the central phase error is at most $2\pi w n/[d(m+\sqrt2\,d)]$. Through $n\le9d^2/50$ the total error is below $0.493$. The positive Pell denominators starting at $2$ grow by a factor at most $6$. Hence for every $M\ge2$ one can use at most $M$ states and meet the target through $\lfloor M^2/200\rfloor$ loops. The numerical margins use the full RH Poisson normalization. The two bounds establish the exponent for this chosen duration and tolerance.

`MODEL` The distribution of timing errors can change how much memory the phase observer needs. Put $h=\pi/\gamma_{11431}$, retain $\tau=2\sqrt2\,h$, and allow each loop to take time $\tau+X$, independently between loops and independently of the common ordinate. Compare equiprobable offsets $X=\pm h$ with a uniform offset on $[-\sqrt3\,h,\sqrt3\,h]$. Both have mean zero and variance $h^2$, and all durations are positive. Writing $\phi(g)=\mathbb E e^{igX}$, the mean phase at count $n$ becomes $\mathbb E[(e^{i\tau\Gamma}\phi(\Gamma))^n]$.

With the two-point offsets, $\phi(g)=\cos(hg)$, so the first component's central atom retains unit amplitude and acquires the sign $-1$ per loop. Its sampled frequency still has an irrational rotation angle in turns. The modulated-average argument gives uniform error greater than $0.84615384$ for every deterministic finite-state predictor. With uniform offsets, $\phi(g)=\sin(\sqrt3\,hg)/(\sqrt3\,hg)$. Its modulus is strictly below one at every signed zero ordinate, so the mean tends to zero. A two-state predictor reporting one initially and zero after the first loop already has uniform error below $0.133331$. This `CERT` bound sums the four central masses times their respective $|\phi|$ and allows the entire omitted mass at unit amplitude. Thus at equal loop-time variance the choice of timing law changes the performance of the phase readout. These bounds compare predictions of the ensemble mean under the specified independent timing fluctuations.

## Clock subdivision and arithmetic phase scans {#ou-four-leg-clock-refinement}

`MODEL` Under RH a scan of the arithmetic phase can test a stronger form of the one-step versus two-step clock hypothesis. For nominal time $t$ let the positive clock reading $D_t$ have mean $t$ and satisfy $|D_t-t|\leq\eta t$ with a fixed $0<\eta<1$. Conditional on each sampled ordinate $g$, the full reading has the same law as $D_t$, and the two half readings are independent, each with the fixed law of $D_{t/2}$. Impose this conditional sampling rule at every split below. Write $\phi_t(g)=\mathbb E e^{igD_t}$ and compare one full reading with the sum of the two half readings. Scan a common extra delay $b$ in both arms. If the complex mean phases agree for every real $b$ under a discrete preparation giving positive mass to every distinct signed ordinate, then $\phi_t(g)=\phi_{t/2}(g)^2$ at every such $g$. Averaging the difference against $e^{-ibg}$ over $[-L,L]$ and taking $L\to\infty$ isolates the mass at $g$ times the component difference. Absolute summability of the masses permits this limit.

`ARGUED` The bounded clock readings make $H(z)=\phi_t(z)-\phi_{t/2}(z)^2$ entire, with $|H(z)|\leq2e^{(1+\eta)t|\operatorname{Im}z|}$. If $H$ is nonzero, Jensen's formula about a point where $H$ does not vanish bounds its number of zeros in $|z|\leq R$ by $O(R)$, using a surrounding disk of twice the radius. Under RH the positive simple zeta ordinates alone number $\gg R\log R$ up to $R$, by the simple-zero proportion of Bui and Heath-Brown and the Riemann–von Mangoldt count. Thus $H$ vanishes identically and the two clock laws agree by uniqueness of characteristic functions. [Bui and Heath-Brown](https://doi.org/10.1112/blms/bdt026)

If this exact scan agrees at every dyadic subdivision of $t$, independence gives $\operatorname{Var}D_t=2^k\operatorname{Var}D_{t/2^k}\leq\eta^2t^2/2^k$. The clock therefore reads $t$ almost surely. A different physical coupling preserves fluctuating times under every subdivision. Draw one common rate $U=1\pm\eta$ with equal probabilities for the entire run and set $D_v=Uv$ for each nominal duration $v$. The two half readings now add to the whole reading on each run. At a single ordinate with $gt=2\pi$ and $\eta=1/2$, the binary whole clock and the sum of independently sampled halves have complex mean phases $-1$ and $0$, respectively. This `MODEL` comparison specifies how repeated orthogonal steps share a clock and which delays an observer can scan. The geometric gates alone supply neither assumption.

`ARGUED` A finite list of zero ordinates admits an exact ambiguity even if an observer measures both phase quadratures without error. Choose $m$ positive ordinates $g_j$. For a time grid of spacing $\delta$, put $m+2$ equally weighted consecutive points symmetrically about $t/2$ for the half clock. Choose $\delta>0$ small enough to fit its relative error band and to have $0<g_j\delta<2\pi$ for every $j$. Summing two independent half clocks gives positive probabilities $b_k$ at $t+(k-m-1)\delta$, $0\leq k\leq2m+2$. Form the real polynomial

$$
P(z)=(z-1)^2\prod_{j=1}^m\bigl(z^2-2\cos(g_j\delta)z+1\bigr)=\sum_k c_k z^k.
$$

Use $b_k+\lambda c_k$ as the whole-clock probabilities, with $\lambda>0$ small enough to keep them positive. The double root at $1$ preserves mass and mean. The other roots give exact agreement of both quadratures at every chosen ordinate. Yet the variance of the whole clock exceeds that of the summed halves by $\lambda\delta^2P''(1)=2\lambda\delta^2\prod_j(2-2\cos(g_j\delta))>0$.

For a single ordinate $g$ set $g\delta=\pi/2$ and allow a band containing all five grid points. In increasing time order the independent sum has weights $(1,2,3,2,1)/9$. The whole clock with $\lambda=1/18$ has weights $(3,2,8,2,3)/18$. Their variance difference is $2\delta^2/9$. Their complex phase means coincide at $g$ and differ in modulus of the difference by $4/9$ at $2g$. The extra frequency in this check is a selectable clock probe. Membership of $2g$ in the zeta spectrum is unnecessary.

`ARGUED` The degree of correlation needed for indefinite refinement can also be quantified. Let a bounded positive clock be additive on each dyadic split of a fixed interval, and assume the distribution of the average rate on a subinterval depends only on its duration $v$. Write $V(v)$ for its variance and $\rho(v)$ for the correlation between the two half-interval rates whenever their variance is positive. With mean rate one and deviation bounded by $\eta$, the identity for the variance of an average gives

$$
V(v)=\frac{1+\rho(v)}2 V(v/2).
$$

If $V(t)>0$, iteration and $V(t/2^k)\leq\eta^2$ imply $\sum_{j\geq0}(1-\rho(t/2^j))\leq2\log(\eta^2/V(t))$, using $-\log x\geq1-x$. Decorrelation by a fixed amount at infinitely many levels is incompatible with a fluctuating whole-clock rate. If the rate variance is the same positive number at all dyadic levels, each sibling pair has correlation one. Equal means and variances then give identical rates almost surely on each pair. Additivity and the countable set of dyadic intervals give one common random rate throughout the dyadic grid.

Dropping scale-independent variance allows a positive clock with a changing instantaneous rate. Let $\Theta$ be uniform on $[0,2\pi]$ and integrate the rate $1+\eta\cos(\omega u+\Theta)$, with $0<\eta<1$ and $\omega>0$. Elapsed times add on every path. With $\operatorname{sinc}(x)=\sin(x)/x$, the average-rate variance is $V(v)=\eta^2\operatorname{sinc}^2(\omega v/2)/2$, and the sibling correlation is $\cos(\omega v/2)$ when defined. At $\omega t=\pi$ the first two half rates have zero correlation while $V(t)=2\eta^2/\pi^2>0$. They share the phase $\Theta$. This gives a fluctuating clock that preserves timing equivalence through every subdivision and whose rate changes within a run.

## Spatial clocks on native routes {#ou-four-leg-spatial-clocks}

`MODEL` Can a fixed spatial clock distinguish the one- and two-gate routes even under the same nominal logarithmic timing? Distribute each leg's nominal time $T(L)=-K\log\cos L$, $K>0$, uniformly in arc length along its short great circle. Multiply the instantaneous reading by the same positive scalar field $f(q)=1+\epsilon q_j$, $0<\epsilon<1$, where $q_j$ is the $j$ component of the spinor in the fixed frame above. For endpoints $x,y$ of an arc of length $L$, its mean position is $h(L)(x+y)$ with $h(L)=\tan(L/2)/L$, by integrating the great-circle interpolation. Choose $A>B$ in the native preparation, put $d=\arccos(s^2)$, and subtract the one-gate reading from the two-gate reading. The $j$ components at start, corner and finish are $rB,0,-rA$. Consequently the clock difference is

$$
2\epsilon T(a)\sqrt{(1-s)(2-s)/2}\,[h(d)-h(a)/2]\ \sim\ \epsilon K a^3/8.
$$

It is positive for every $0<a<\pi/2$ since $d>a$ and $h$ is positive and increasing there. The same smooth field works at all scales. A scalar field on spinor space is an additional physical choice of clock.

`ARGUED` In the continuous round geometry this test also gives a converse. Assume the same arc-length calibration and any positive $C^1$ spatial multiplier $f$. Place the right corner at $p$ and take endpoints $\cos(a)p+\sin(a)u$ and $\cos(a)p+\sin(a)v$ for orthogonal unit tangents $u,v$. To first order about $p$, the direct-arc average displacement in the tangent space is $a(u+v)/2$, and the two-leg time average is $a(u+v)/4$. Taylor expansion shows that the broken reading minus the direct reading is $-K a^3\,df_p(u+v)/4+o(a^3)$. Every tangent direction is parallel to some $u+v$. Equality on all such shrinking triangles at every $p$ therefore forces $df=0$ and $f$ constant on the connected sphere. This conclusion assumes access to all orientations. The native gate family above provides one fixed-frame witness.

`ARGUED` Even the finite hexagram alphabet can recover the full local spatial gradient at the identity spinor under this clock model. Keep the clock field fixed and conjugate the preparation and each programmed rotor by $1,i,j,k$ in turn. On imaginary components these changes of frame have sign triples $R=(+++),(+--),(-+-),(--+)$. They permute the eight trigram rotors. In the same order the address triples (direct gate, first leg, second leg) are $(33,462,2145)$, $(65,910,1)$, $(30030,2145,462)$ and $(14,1,910)$.

For each setting let $Y_R$ be the limit of the two-gate minus one-gate time divided by $Ka^3$ as $a\to0$. Write $G$ for the three tangent components of $df$ at the identity. On the $A>B$ branch, $rA/a\to(\sqrt5+1)/4$ and $rB/a\to(\sqrt5-1)/4$. In fixed coordinates the first-order difference of route averages divided by $a$ is $d=(\sqrt5-3,2,-\sqrt5-3)/16$. Indeed the leading displacement is twice the corner minus the start and finish, divided by four. Thus $Y_R=\sum_\ell R_\ell d_\ell G_\ell$. The first three sign rows have determinant $4$, and every $d_\ell$ is nonzero. Three limiting readings determine $G$. With all four there is a check $\sum_R Y_R=0$ and a symmetric reconstruction $G_\ell=\sum_R R_\ell Y_R/(4d_\ell)$. This determines the local derivative at one spinor using these calibrated arc paths. A constant offset in the rate cancels from their time differences.

For an affine clock $f(q)=f_0+G\cdot\operatorname{Im}q$ with $f_0>|G|$, the same four settings give an exact finite-angle measurement. Write $D$ for the difference of the two route-average imaginary positions, and put $H=h(d)-h(a)/2$. In the reference frame,

$$
D=r\bigl(h(a)B-HA,\ H(A-B),\ -h(a)A+HB\bigr).
$$

Its components have signs $(-,+,-)$ throughout $0<a<\pi/2$. Indeed $B/A\leq(3-\sqrt5)/2<1/2$, while $1/2<H/h(a)<4/\pi-1/2<1$ since $d>a$ and $1/2<h(a)<h(d)<2/\pi$. Each measured time difference equals $2T(a)\sum_\ell R_\ell D_\ell G_\ell$. If an unknown additive error of modulus at most $\delta$ enters each difference, four-sign inversion gives component error at most $\delta/(2T(a)|D_\ell|)$. Errors proportional to the corresponding sign column attain this bound. For fixed $K$ the amplification grows as $a^{-3}$ on shrinking arcs.

For a positive $C^3$ clock the nonlinear spatial bias can also be controlled. Pair each preparation with its quaternion conjugate, keeping its programmed same-trigram gates and the clock fixed. Conjugation by each gate commutes with quaternion inversion on the unit sphere, and reflection preserves the short-arc interpolation. Take half the difference of the original and reflected time contrasts. In the local chart $\operatorname{Im}q$ about the identity, the even Taylor terms of the clock cancel. The remaining error in its route-average contrast is $O(a^3)$ beyond the linear term. Dividing by the calibrated $D_\ell$ yields gradient bias $O(a^2)$. With per-contrast time errors bounded by $\delta$, the reconstructed gradient has error $O(a^2+\delta/a^3)$ for fixed calibration and bounded third derivatives. Choosing $a$ proportional to $\delta^{1/5}$ in fixed time units gives error $O(\delta^{2/5})$. This scale dependence comes from inverting a small clock difference.

## Second derivatives of a spatial clock {#ou-four-leg-clock-hessian}

`ARGUED` Averaging the two time contrasts from conjugate preparations measures the second spatial derivatives of the clock at the identity spinor. Use the local chart $x=\operatorname{Im}q$ and let $H$ be the Hessian at the origin of a positive $C^2$ clock field. For a clock with $f(q)=f(\bar q)$ the two contrasts already agree. Let $Z_R$ be the limit of their average divided by $Ka^4$ as $a\to0$ after the change of axes $R$. On the $A>B$ branch above, $2Z_R=\operatorname{tr}(HRQR^{\mathsf T})$, where

$$
96Q=
\begin{pmatrix}
10-6\sqrt5 & 3+\sqrt5 & -10\\
3+\sqrt5 & -4 & 3-\sqrt5\\
-10 & 3-\sqrt5 & 10+6\sqrt5
\end{pmatrix}.
$$

After dividing the imaginary positions by $a$, each short great-circle arc tends to the straight segment joining its limiting endpoints. On the segment from $u$ to $v$ the second position moment is $(uu^{\mathsf T}+vv^{\mathsf T})/3+(uv^{\mathsf T}+vu^{\mathsf T})/6$. Averaging the moments of the two legs and subtracting the moment of the direct arc gives $Q$. The conjugate average cancels the gradient, and $2T(a)/(Ka^2)\to1$.

`CERT` The four sign settings give all three mixed second derivatives and one diagonal combination. For example $H=\operatorname{diag}(1,5,1)$ has the same four limiting readings as a constant clock but has trace $7$. Two additional settings recover the full $H$. Apply the cycle $i\mapsto j\mapsto k\mapsto i$ and its inverse to the preparation and gates, giving address triples $(65,2145,910)$ and $(14,910,462)$. After subtracting the known mixed contributions, the three diagonal equations have cyclic permutations of $\operatorname{diag}Q$ as their rows, with determinant of absolute value $23/1728$. Averaging all $12$ values of $Z_R$ over the four sign settings and the three cyclic orientations gives $\operatorname{tr}H/36$.

A radial clock also gives a finite-angle check. Take $f(q)=1+\kappa|\operatorname{Im}q|^2$ with $\kappa>0$, and denote the common real part of the three native vertices by $b$. Set $G(L)=(1+\sin(L)/L)/(1+\cos L)$. The arclength mean of the squared real part on the great-circle interpolation is $b^2G(L)$, giving a two-leg minus direct time of $2\kappa T(a)b^2[G(d)-G(a)]$. At fractional arclength $0<u<1$ the ratio of the real part to $b$ is $\cos((u-1/2)L)/\cos(L/2)$, strictly increasing for $0<L<\pi/2$. Hence the contrast is positive for every $0<a<\pi/2$ and its leading short-arc term is $\kappa Ka^4/6$.

## Clock readings on the Hopf sphere {#ou-four-leg-hopf-observer}

`ARGUED` What information can the clock carry if its spatial rate depends only on the Hopf direction $n(q)=qi\bar q$? Write $f(q)=F(n(q))$ and use the imaginary coordinates $(x,y,z)$ near the identity, with real part $w=\sqrt{1-x^2-y^2-z^2}$. A fiber move $q\mapsto q e^{i\theta}$ has tangent $(w,z,-y)$ in these coordinates. Hence $w f_x+z f_y-y f_z=0$. With $G,H$ the coordinate gradient and Hessian at the identity, differentiation gives four local tests

$$
G_x=0,\qquad H_{xx}=0,\qquad H_{xy}=G_z,\qquad H_{xz}=-G_y.
$$

In particular the limiting clock contrasts for sign rows $(+++)$ and $(-+-)$ are $d_yG_y+d_zG_z$ and $d_yG_y-d_zG_z$. They recover both horizontal derivatives. In coordinates $(n_y,n_z)$ on the base sphere, $F_{n_y}=G_z/2$ and $F_{n_z}=-G_y/2$ there.

These four identities also characterize which derivatives through order two can arise from a Hopf-direction clock at this point. Indeed $n_y=2xy+2wz$ and $n_z=2xz-2wy$. Substitution of an arbitrary quadratic polynomial in $(n_y,n_z)$ prescribes $G_y,G_z,H_{yy},H_{yz},H_{zz}$ independently and gives the displayed mixed entries. The value of the rate can be chosen positive on a neighborhood. A nonzero residual in any one test detects dependence on the spinor fiber within this calibrated smooth-clock model. Passing the four local tests leaves dependence of higher order or at other points open.

How much of a phase scan can be replayed with one native instruction for each original gate? Write $Q_\theta=e^{i\theta}$ and right translate the entire spinor path by $Q_\theta$. For a gate $q\mapsto LqR^{-1}$ the translated step uses $L$ and $R'=Q_\theta^{-1}RQ_\theta$. Right translation is an isometry, so the shorter geodesic interpolations translate with their endpoints. The native right trigram has real part $1/2$ and imaginary components $(\pm1,\pm1,\pm1)/2$. Its last two coordinates form the corners of a square. Rotation about $i$ by $-2\theta$ takes these corners into the square's vertex set exactly for $\theta\in(\pi/4)\mathbb Z$. The other possible bilateral representation uses $-L,-R'$ and has negative real parts. Hence these eight phase shifts modulo $2\pi$ are exactly the translations that replay each instruction as a single native gate on every spinor. This is a restriction on gate-by-gate replay. The initial translated spinor must still be available as a preparation.

For a clock satisfying $f(-q)=f(q)$, only four translated preparations are distinct in the readout. Average the route contrasts at $\theta=0,\pi/4,\pi/2,3\pi/4$. On a fiber Fourier term $e^{im\theta}$ the average kills all even $m$ outside $8\mathbb Z$. Thus it gives the continuous fiber average exactly for any even clock whose fiber frequencies have $|m|<8$. A positive even clock can also hide fiber dependence from all these comparisons. For $q=w+xi+yj+zk$ take $f(q)=2+\Re(w+ix)^8$. Along the identity fiber its values are $2+\cos(8\theta)$. All eight native translations preserve the field everywhere because $w+ix$ picks up the factor $e^{i\theta}$. Continuous fiber invariance therefore needs additional information beyond these translated-gate comparisons.

## Horizontal transport and curvature {#ou-four-leg-hopf-phase}

`ARGUED` A path-sensitive Hopf observer can distinguish all three native routes even with a spatially uniform clock. Specify the circle connection $\alpha_q(v)=\langle v,qi\rangle$ on $q\mapsto qi\bar q$. Follow a broken route and return along the reverse direct arc, forming a closed spinor polygon. Put $J=\oint\alpha$. The horizontal lift of its projected loop, with the same initial spinor, ends at the initial spinor multiplied on the right by $e^{-iJ}$. Indeed multiplying the reference lift by $e^{i\theta}$ adds $d\theta$ to its connection reading. Thus the exponential is fixed by the oriented projected path and is independent of the reference fiber coordinates along that path.

For an oriented short arc from $x$ to $y$ of length $L$, the connection integral equals $L\,(\operatorname{Im}(\bar x y))_i/\sin L$. This follows from the constant body velocity along the chosen great circle. In the native preparation take $A>B$. Denote by $J_2,J_4$ the loop integrals for two and four gates relative to the direct one. As $a\to0$,

$$
J_2/a^2\longrightarrow(1+\sqrt5)/4,\qquad J_4/a^2\longrightarrow(\sqrt5-7)/4.
$$

To see the coefficient, write each vertex as $w+v$ with common real part $w$ and imaginary part $v$. Before multiplying by $L/\sin L$ the segment contributes $[w(v_{\rm end}-v_{\rm start})-v_{\rm start}\times v_{\rm end}]_i$. The linear terms telescope around the polygon and their length-factor correction is $O(a^3)$. Summing the cross products of the listed vertices gives the two limits. The direct return has zero relative phase. For sufficiently short positive legs the two broken routes have small nonzero relative phases of opposite signs. This separates the three paths with the specified connection and continuous path readout, including the pair whose endpoints and logarithmic times agree.

Which part of this phase separation survives a change of connection? Allow a smooth principal circle connection $\alpha'=\alpha+n^*\beta$, where $\beta$ is a real one-form on the base sphere. Orient its area form $\omega$ at $i$ by the ordered pair $(j,k)$. The reference connection has base curvature $-\omega/2$. Indeed on tangent vectors $j,k$ at the identity its exterior derivative is $-2$, while the Hopf differential sends $j,k$ to $-2k,2j$, spanning oriented area $4$. Left quaternion rotations extend the computation over the sphere. Write the base curvature of $\alpha'$ as $-\kappa(n)\omega/2$.

A shrinking native loop near the identity bounds a projected disk with signed area of order $a^2$. Stokes' formula and smoothness give $J'_m=\kappa(i)J_m+O(a^3)$ for the integrals with $m=2,4$. In particular one signed two-gate loop measures $\kappa(i)$ to leading order. Repeating it with cyclically permuted gate axes gives three different leading areas; their three readouts all measure this same scalar for a fixed Hopf axis and basepoint. As a check, choose $\beta=\lambda n_j\,dn_k$. At $i$ this makes $\kappa(i)=1-2\lambda$. Setting $\lambda=1/2$ removes the quadratic term of both native phases there while retaining a smooth connection on the Hopf bundle. Globally $\int_{S^2}d\beta=0$, so the curvature integral stays $-2\pi$. Local phase equality through quadratic order neither fixes the global curvature nor determines its physical connection.

How many base directions can these shrinking experiments reach by changes of frame that preserve the entire single-instruction alphabet? Allow fixed left and right frame translations $q\mapsto S q T^{-1}$ and require a single native instruction for each original instruction on every input. Then $S$ and $T$ must separately conjugate the trigram set to itself. Its imaginary points are the eight vertices of a cube, so the induced rotations are precisely the $24$ proper signed coordinate permutations. Their quaternion lifts form a group. The reference family shrinks to $1$, hence its translated family shrinks to $S T^{-1}$, whose Hopf image is one of the six signed coordinate axes on the base sphere. All six occur. This count concerns the indicated global frame translations of this family.

For this finite set of centers, smoothness and the global curvature integral allow a connection that loses the phase test in every available frame. For example the curvature multiplier

$$
\kappa(n)=\tfrac52\bigl(1-n_i^4-n_j^4-n_k^4\bigr)
$$

has spherical mean one since each coordinate fourth moment is $1/5$. It vanishes quadratically at every signed axis and is positive away from them. Its difference from the reference curvature has integral zero, so it is an exact two-form on $S^2$. Adding a base potential for that difference gives a smooth principal connection. Every translated native loop above now has $J'_m=O(a^4)$ as $a\to0$. One can obtain exact equality for sufficiently small loops by choosing instead a smooth nonnegative multiplier supported outside neighborhoods of the six axes and normalizing its spherical mean to one. The curvature then vanishes on the projected spanning disks. These connections illustrate how restricting preparations to this collection of frames limits what can be inferred from local phase equality, even though the total Hopf curvature is fixed.

## Zero-spectrum clocks on the circle {#ou-four-leg-hopf-zero-phase}

`ARGUED` A Hopf holonomy measurement returns $e^{-iJ}$, while the RH Poisson phase $F(t)=\mathbb E e^{it\Gamma}$ uses a real delay. Can a fixed linear calibration $t=\lambda J$, $\lambda>0$, define a readout on the whole circle? Periodicity would require $F(2\pi\lambda)=1$. The real part of each unit phase is at most one, so every positive-mass ordinate would then satisfy $\lambda\Gamma\in\mathbb Z$. The distinct positive ordinates under RH grow in number faster than linearly in height, as in the simple-zero count used above, whereas a fixed lattice has only linearly many sites. A full-support Poisson preparation therefore requires a choice of real lift for that linear calibration. Small loops around a fixed preparation have a continuous branch through zero. A winding measurement would extend it to larger experiments.

There is also a choice that the circle-valued phase alone can support. For an orientation-insensitive clock use

$$
C(J)=1-\Re F\bigl(2\lambda\sin(J/2)\bigr).
$$

This is $2\pi$-periodic since $\Re F$ is even. For this scalar readout the short-delay cusp on the full signed spectrum yields, for $m=2,4$ and $c_m=\lim J_m/a^2$ given above,

$$
\frac{C(J_m)}{a^2\log(1/a)}\longrightarrow A\lambda |c_m|.
$$

The two broken routes give different positive coefficients and the direct return gives zero. This arithmetic readout presupposes the stated coupling between a measured geometric phase and a clock delay.

If the circle readout must also be a positive-definite correlation, a random reference direction gives an explicit choice. For each sampled ordinate use the phase function $v_\Gamma(\theta)=e^{i\lambda\Gamma\cos\theta}$. Average its circular autocorrelation over the full Poisson law. With $\Theta$ independent and uniform on $[0,2\pi]$ this gives

$$
K_\lambda(J)=\mathbb E\,J_0\bigl(2\lambda\Gamma\sin(J/2)\bigr)=\mathbb E_\Theta\Re F\bigl(2\lambda\sin(J/2)\cos\Theta\bigr),
$$

where $J_0$ is the Bessel function. The integer Fourier weights of this correlation are $\mathbb E|J_n(\lambda\Gamma)|^2$ for $n\in\mathbb Z$. They are nonnegative and sum to one by Parseval applied to the unit-modulus phase function. This gives a positive operator for any finite set of measured angles and an orientation-insensitive circle clock.

Put $u=2\lambda|\sin(J/2)|$ and use the short-delay constants $A,B$ of the full RH mixture. Averaging the paired-zero cusp gives

$$
1-K_\lambda(J)=\frac A\pi u\,[\log(1/u)+B+1-\log2]+O\bigl(u^2\log^2(1/u)\bigr).
$$

Indeed $|\cos\Theta|$ has mean $2/\pi$ and logarithmic moment $\mathbb E(|\cos\Theta|\log|\cos\Theta|)=(2/\pi)(\log2-1)$. Its squared logarithmic moment is integrable, which controls the averaged remainder. The native two- and four-gate loops retain their distinct leading coefficients, now multiplied by $2/\pi$ relative to the preceding chordal loss. Positivity here follows from the reference-direction autocorrelation chosen for this measurement.

## Which directions can the native gates test? {#ou-four-leg-native-axes}

`ARGUED` There is a sharp angular bandwidth for this six-direction blind spot. At each signed axis $p$ choose a native left frame translation carrying $i$ to $p$, translating the same two-gate comparison. Divide its measured limiting coefficient by the reference value $(1+\sqrt5)/4$. Left translation preserves the reference connection, so the resulting reading is $\kappa(p)$. If the curvature multiplier on the sphere is the restriction of a polynomial of degree at most three, then the mean of these six readings is exactly one. Indeed inversion symmetry kills each monomial of odd total degree both on the sphere and at the six points. The mixed quadratic moments vanish and each coordinate square has mean $1/3$ for both averages. The global curvature integral fixes the spherical mean. At least one normalized reading is therefore at least one. Degree four is the first polynomial degree at which all six can vanish, as realized by the multiplier above.

With continuously adjustable left frame rotations one can sample uniformly over the entire sphere, at the cost of expanding the allowed frame controls. For any smooth multiplier the mean normalized signed reading then equals one and its mean square equals $1+\operatorname{Var}(\kappa)$. Thus the reference constant-curvature value gives the least possible mean-square phase coefficient. Equality forces $\kappa=1$ everywhere by continuity. On the simply connected base sphere two circle connections with the same curvature differ by the pullback of an exact one-form, so all their closed-path phases agree. These conclusions refer to the connection and this family of relative path readings.

One native gate also gives a closed-path test without distinguishing a direct and a broken route. Start at $q=w+ri$ with $0<r<1$ and $w=\sqrt{1-r^2}$. Repeat gate $30030$ three times. Its conjugation sends $i$ to $j$, $j$ to $k$ and $k$ to $i$. Join successive preparations by short great-circle arcs as before. The three leg angles are the same $a=\arccos(1-r^2)$. On closing the loop the terms linear in the imaginary positions telescope with the same $a/\sin a$ factor. Of the three oriented cross products, only that for $j$ followed by $k$ contributes to the $i$ component. Hence the reference connection integral is exactly

$$
J=-r^2a/\sin a=-a\tan(a/2).
$$

The reverse circuit, obtained by repeating gate $1$, gives $-J$. Each circuit restores every initial spinor as a gate action. Their elapsed logarithmic time on this preparation is the same $3T(a)$, while their relative horizontal phases differ whenever $0<a<\pi/2$. Selecting either orientation with equal probability cancels the mean signed sine and keeps the cosine loss $1-\cos J>0$. The readout uses the specified short arcs, the reference Hopf connection and the retained orientation or the stated random mixture.

The six Hopf directions actually contain the limiting centers of **every** shrinking right corner built from two single native instructions, including unequal legs and arbitrary real input spinors. Let $q_1=g_1q$, $q_2=g_2q_1$ with $g_j(q)=L_jqR_j^{-1}$. Denote the two positive chord lengths by $\delta_1,\delta_2$, and suppose the short geodesic legs meet at a right angle. If $3\delta_1+\delta_2<1/\sqrt3$, there is a lift $q_*$ of a proper cube rotation, fixing the input under both programmed gates in the sense $g_1q_*=g_2q_*=q_*$, for which

$$
\operatorname{dist}_{S^3}(q,q_*)\leq\arcsin(2\delta_1+\delta_2).
$$

To see this, take the unit imaginary axes of each right and left trigram. Conjugation by $q$ takes the first right axis within $2\delta_1/\sqrt3$ of its left partner. For the second pair use $|g_2q-q|\leq2\delta_1+\delta_2$ and the same conversion factor $2/\sqrt3$. The left and right axis dot products then differ by less than $2/3$, so they coincide on the grid $\{-1,-1/3,1/3,1\}$. Parallel pairs would make the second gate identical to the first or its inverse. Repeating a native gate of order dividing three gives equal leg and endpoint overlaps $s$, incompatible with $s=s^2$ for a short positive right corner. Its inverse returns to the start, also incompatible with a short positive right corner. For either nonparallel dot product the $24$ proper cube rotations act freely and transitively on the $24$ ordered axis pairs with that dot product. The unique matching rotation has a lift fixing both instructions.

For the relative rotation of angle $\theta\in[0,\pi]$ between $q$ and this cube frame, at least one of the two right axes has sine of its angle to the rotation axis at least $1/\sqrt3$. Indeed the largest eigenvalue of the sum of the two axis projectors is $1+1/3$. The larger displacement of the axes is therefore at least $2\sin(\theta/2)/\sqrt3$. The preceding error bounds give $\sin(\theta/2)\leq2\delta_1+\delta_2$. Choose the closer of the two lifts to obtain the stated distance. Its Hopf image is a signed coordinate axis, and all six directions occur by native frame translation. A smooth connection flat near these six directions thus makes the relative Hopf phase exactly trivial for every sufficiently small native right corner against its direct short arc. The conclusion here covers arbitrary preparations of two single gates and uses the specified geodesic interpolation.

`ARGUED` Suppose each leg may execute a native word of arbitrary length, and join the initial and final spinors of each word by the shorter great-circle arc. The limiting Hopf directions of shrinking right corners are still precisely the six signed coordinate directions above. Let $\delta_1,\delta_2$ be the positive Euclidean chord lengths and $q_1$ the common corner. If $\delta_1+\delta_2<1/2$, some lift $q_*$ of a proper cube rotation is fixed by both words and satisfies

$$
\operatorname{dist}_{S^3}(q_1,q_*)\le
\arcsin\!\left(\sqrt{1+1/\sqrt3}\,\max(\delta_1,\delta_2)\right).
$$

Write each word as $LqR^{-1}$ with Hurwitz units $L,R$. The two words displace the common corner by exactly $\delta_1,\delta_2$, respectively, since the first word acts isometrically. Hence $|q_1R_j\bar q_1-L_j|=\delta_j$. Their half-integral real parts differ by less than $1/2$ and so agree. Choose simultaneous signs to make the real part nonnegative. Positive legs exclude the identity. The remaining unit imaginary axes are signed coordinate axes or body diagonals, with imaginary parts of length $1$ or $\sqrt3/2$, respectively. The misalignment of each matched pair of unit axes is at most $2\delta_j/\sqrt3$.

The dot product of the two right axes differs from that of the left axes by less than $1/\sqrt3$. At fixed ordered axis types the possible dot products are spaced at least $2/3$ apart, so they agree. Parallel axes have the same type and give repeated or inverse actions. Inverse actions and repeated half-turns return to the start. Repeating an order-three action gives the same overlap $s$ on all three edges, while a right corner requires $s=s^2$, impossible for short positive legs. For each remaining ordered type and dot product the oriented axis pairs form one orbit of size $24$ under the proper cube rotations. One rotation therefore matches both pairs exactly. Take its nearer lift $q_*$. For nonparallel axes the absolute dot product is at most $1/\sqrt3$. The sine of the angle from the relative rotation axis to at least one of them is at least $\sqrt{(1-1/\sqrt3)/2}$. The axis displacement formula gives the stated bound. The single-gate preparations already attain all six directions.

`CERT` Recording the gates inside a word can reveal an intermediate vertex far from the limiting center. In the native right-corner preparation tending to $1$, insert three copies of gate $30$ before the first leg. With $L=(1+i+j+k)/2$, this gate acts by $q\mapsto LqL$. Since $L^3=-1$, the three insertions compose to the identity on every input. After the first insertion the spinor tends to $L^2$, at chord distance $\sqrt3$ from $1$, and its fixed-axis Hopf direction tends to $k$ from an initial limiting direction $i$. Computing transport gate by gate therefore requires the internal instructions and their arcs.

## Closed gate words at fixed elapsed time {#ou-native-clock-loops}

`ARGUED` Reading the intermediate instructions can change a Hopf phase even when a whole word acts as the identity. Use gate $30$, with left rotor $L=(1+i+j+k)/2$ and right rotor $\bar L$, so it sends $q$ to $LqL$. Three repetitions restore every input since $L^3=-1$. At input $q=1$ put $u=(i+j+k)/\sqrt3$. The gate visits $1,L^2,L^4,1$ in order, advancing each time through the short arc of angle $2\pi/3$ on the oriented great circle $e^{tu}$. Along that circle the reference Hopf connection reads $\langle u,i\rangle\,dt=dt/\sqrt3$. One full word has

$$
J=2\pi/\sqrt3.
$$

Inserting any number $n$ of these identity words at this same preparation leaves the implemented gate action fixed. When the intermediate short arcs are recorded, their horizontal phases $e^{-2\pi i n/\sqrt3}$ are dense on the circle because $1/\sqrt3$ is irrational. These instruction-level arcs have endpoint overlap $-1/2$, outside the positive-overlap domain of the previous logarithmic clock. The horizontal transport remains well-defined on them. Endpoint-action equivalence alone therefore permits an entire dense set of phases in this specified transport model.

Positive-overlap gates already allow an ambiguity that grows under concatenation at fixed elapsed time. Use the threefold $30030$ cycle and its inverse $1$ cycle at the same $q=w+ri$ described above. Write $b=a\tan(a/2)>0$. Choose either cycle on each of $n$ repetitions. All histories restore the spinor and take exactly $3nT(a)$ with the positive logarithmic clock. With $k$ forward choices their relative phase against the all-reverse history runs through $\{e^{2ikb}:0\leq k\leq n\}$, since the forward connection integral is $-b$ and the reverse integral is $b$.

If $b/\pi=p/d$ in lowest terms, the number of distinct equal-time phases is $\min(n+1,d)$. If $b/\pi$ is irrational there are exactly $n+1$, and for every angular tolerance the relative phases eventually cover the whole circle within that tolerance. The latter follows from density of irrational rotations and compactness. Since $b$ increases strictly from $0$ to $\pi/2$ as $a$ runs from $0$ to $\pi/2$, the resonant angles are countable and dense. There are irrational choices at arbitrarily small positive arc lengths. For example choose $b/\pi=\sqrt2/N$ for integers $N\geq3$. The projected paths and horizontal connection are measured throughout each history. Holding the total positive elapsed time and the endpoint action fixed at each count still allows the indicated growing phase set.

Can phases still spread when the total physical clock reading is kept at one prescribed value as the arcs shrink? Fix $t>0$ and $K>0$, put $H=t/(3K)$, and for each repetition count $n$ prepare the common arc angle $a_n=\arccos(e^{-H/n})$. Every history of $n$ forward or reverse triples then takes exactly $t$ and returns to its own initial spinor, which tends to $1$ as $n$ grows. Let $b_n=a_n\tan(a_n/2)$. The lifted connection readings form the equally spaced set $\{(2k-n)b_n:0\leq k\leq n\}$. Since $x=-\log\cos a$ gives $a\tan(a/2)=x-x^2/6+O(x^3)$, the endpoints approach $\pm H$ with $nb_n=H-H^2/(6n)+O(n^{-2})$. The spacing $2b_n$ tends to zero. The complete set of real limiting readings is therefore $[-t/(3K),t/(3K)]$. On reducing modulo $2\pi$ it covers the entire phase circle exactly when $t\geq3\pi K$.

For every finite positive arc the strict inequality $a\tan(a/2)<-\log\cos a$ holds. The derivative of the difference is $\int_{a/2}^a\sec^2 v\,dv-(a/2)\sec^2(a/2)>0$. Thus finite histories stay inside the limiting endpoints. The choice of orientations matters: with independent equally probable orientations the lifted reading has mean zero and variance $nb_n^2\leq H^2/n$, so it converges to zero in mean square. Controlled histories and unbiased random histories can therefore have different limiting phase observations at the very same positive elapsed time. This threshold uses the native triple family, the specified logarithmic clock and this connection.

The time required to fill the phase circle depends on the allowed native cycles. There is a four-gate identity with a lower threshold. Start at $q=w+rj$ and apply the addresses $14,910,14,910$. The product of the four conjugating rotors is $-1$, giving the identity action on every spinor. The imaginary directions of this preparation visit $j,k,-j,-k,j$ at common radius $r$. Every neighboring overlap is $s=1-r^2=\cos a>0$. Each directed cross product contributes $r^2$ in the $i$ direction, and the linear terms telescope. The exact reference integral and elapsed time are $-4a\tan(a/2)$ and $4T(a)$ respectively. Reversing the four steps switches the integral's sign. The three-dimensional geodesic turns are near-right: their exact interior cosine is $-(1-s)/(1+s)$.

At fixed total time $t$, choose $a_n=\arccos(e^{-t/(4Kn)})$ and use either orientation for each of $n$ circuits. The complete set of lifted limiting readings is $[-t/K,t/K]$, by the same shrinking-mesh argument. Consequently the full circle is attainable in the limit at every $t\geq\pi K$, including times below the threshold for the three-gate cycles. The factor comes from the four signed area contributions of this polygon. These are explicit attainable sets for the two specified circuit families; optimizing over all admissible paths would require a separate bound.

## Right-angle continuity at the joins {#ou-native-right-junctions}

`ARGUED` An exact right turn at **every** junction imposes a different concatenation rule. Return to the $A>B$ preparation and let $p=(A,B,0)$, $u=(0,A,B)$, $v=(-B,0,A)$. Repeating the three gates $30030,14,65$ twice visits the imaginary directions $p,u,v,-p,-u,-v,p$ at common radius $r$. The six-gate action is the identity. Every neighbor overlap is $s$ and every overlap two steps apart is $s^2$, including across the join when the circuit is repeated. Thus all corners are right. The oriented cross products of these directions sum to $2(1+AB)(1,-1,1)$. Using $r^2(1+AB)=1-s^2$, the reference Hopf connection integral is exactly $J=-2a\sin a$, and the positive clock time per circuit is $6T(a)$.

On the twelve-direction tetrahedral orbit of this preparation, an ordered first edge forces the entire equal-leg right path. A neighbor must have imaginary-direction dot product $AB$ and the vertex two steps away must give $-AB$. Apart from $\pm AB$ the possible dot products are $\pm1$ and $\pm(A^2-B^2)$, distinct throughout $0<AB<1/3$. For example, after $p,u$ the neighbors of $u$ with dot $AB$ are $(\pm A,B,0)$ and $(\pm B,0,A)$. Only $v$ also has dot $-AB$ with $p$. Direct enumeration gives a unique continuation on each of the $48$ directed edges and partitions them into eight oriented six-cycles. Their signed $i$-area sums all have the same absolute value. On this orbit, reversing a completed circuit while insisting on the same positive edge length violates the right-turn condition at the join.

For fixed elapsed time $t$, take $a_n=\arccos(e^{-t/(6Kn)})$ and concatenate $n$ circuits without a reset. The possible limiting lifted integrals for paths keeping every corner right are precisely $\pm2t/(3K)$, since each full circuit keeps its orientation and $a_n\sin a_n\sim t/(3Kn)$. If the clock procedure explicitly permits a reset of the entering direction between circuits, each circuit independently admits either orientation as a control choice. The limiting readings then fill $[-2t/(3K),2t/(3K)]$. The two experimental rules share the same vertices, clock, within-circuit right angles and total elapsed time. Their distinction is the constraint imposed at the joins.

The unique continuation has a finite angular tolerance. Fix the neighbor overlap $s$ on the twelve-direction orbit, and write $\psi$ for the interior angle of a candidate continuation. If the first and third imaginary directions have dot product $d$, then $\cos\psi=r^2(d+AB)/(1-s^2)$. Put $D=A^2-B^2>0$. Each edge has the three possibilities $d=1,AB,-AB$, plus one of $-D,+D$. For $p=(A,B,0)$ followed by $u=(0,A,B)$ the fourth value is $-D$. Enumerating the neighbors of each vertex gives $24$ directed edges with each sign. The choice $d=-AB$ is the unique right turn on every edge. Over all edges, the least absolute cosine of an incorrect choice is

$$
g(s)=\min\left\{\frac{s}{1+s},\frac{\sqrt{4+4s-3s^2}-s}{2(1+s)}\right\}.
$$

The first branch comes from $d=AB$ and is minimal up to $s=(1+\sqrt{13})/6$. The second comes from $d=-D$ and is minimal from that value onward. For example $g(1/2)=1/3$. As $a\to0$, the worst-case margin $g(\cos a)$ tends to $(\sqrt5-1)/4=\sin(\pi/10)$, so the closest incorrect continuation anywhere on this orbit misses the right angle by $18$ degrees in the limit.

In raw endpoint overlap the minimum separation over all edges is $(1-s^2)g(s)\sim a^2\sin(\pi/10)$. If each candidate's overlap is observed with absolute error at most $\delta$ and $s$ is calibrated exactly, a threshold on its deviation from $s^2$ distinguishes every correct continuation whenever $2\delta<(1-s^2)g(s)$. At an edge attaining the minimum, the correct and nearest incorrect choices have an observation in common as soon as their two error intervals overlap.

`ARGUED` How close to right must **every** join remain for the two limiting phases to persist? One direction reset already realizes every limiting reading in $[-2t/(3K),2t/(3K)]$ if its location may depend on the desired phase. For $n$ six-gate circuits, take the first $k$ in one orientation and the remaining $n-k$ in the other. There is at most one faulty join, and the resulting signed circuit count is $2k-n$. At the reversal the first new edge retraces the preceding edge. The interior angle there is zero, giving $|\cos\psi|=1$; all other tested interior cosines vanish. Thus for any finite $p>0$ the mean $p$-th power of the corner residual over $6n-1$ interior joins is at most $1/(6n-1)$, tending to zero. Yet with the same total time the limiting signed readings fill the full interval. Uniform control below the gap and control of a path average have different consequences for this experiment.

For a statistical alternative, let a path have $M=6n-1$ interior joins and let the probability of an incorrect continuation be at most $p_n$ at each join, conditional on correct continuation so far. Then the probability of any error is at most $Mp_n$, without an independence assumption. Since $a_n^2\sim t/(3Kn)$ at fixed clock time, $p_n=o(a_n^2)$ suffices for the path to follow one strict orientation with probability tending to one. With independent error flags of common rate $p_n$ the exact no-error probability is $(1-p_n)^M$, tending to $e^{-c}$ when $Mp_n\to c$. This last probability concerns uninterrupted right continuation. The phase recorded after a fault also depends on the subsequent instructions.

## Geometric phase under changes of orientation {#ou-right-loop-orientations}

`ARGUED` At every fixed leg angle $0<a<\pi/2$, some orientation of this six-edge right circuit has a nontrivial phase for any smooth principal circle connection on the Hopf bundle. Assume that any unit quaternion $S$ can left translate the entire spinor path $P_a$ while the measured connection stays fixed. This requires continuous control of the frame of the preparation and its paths. Each translated circuit $SP_a$ still closes with the same leg lengths and right angles, including the joins. For the phase chord distance from $1$ after $m\ge1$ repetitions, the sharp bound over smooth connections and orientations is

$$
\inf_{\alpha'}\max_{S\in SU(2)}
  \left|1-\exp\!\left(-im\oint_{SP_a}\alpha'\right)\right|
  =2|\sin(m a\sin a)|.
$$

Write $\alpha'=\alpha+n^*\beta$, with $n$ the Hopf map and $\beta$ a smooth one-form on its base. The reference connection $\alpha$ is left invariant. Averaging the pullbacks of $\beta$ by the induced base rotations, using normalized Haar probability on $S$, gives a rotation-invariant one-form. A half-turn about the normal at any basepoint reverses every tangent vector there, so this average form vanishes. The continuous real function $S\mapsto\oint_{SP_a}\alpha'$ therefore has mean equal to the reference integral $-2a\sin a$. The orientation space is compact and connected, so some orientation takes exactly that value. Repeating its circuit $m$ times proves the lower bound. The reference connection attains equality in every orientation. In particular the one-circuit bound is positive throughout the open interval of leg angles. For $m=2$ the unique leg angle satisfying $2a\sin a=\pi/2$ guarantees an orientation with phase exactly $-1$ after two circuits for every smooth principal connection.

What range of Hopf phases can a single right corner produce against the direct arc? In the round AXIOM-Ω spinor geometry choose the corner at $1$ and endpoints $x=\cos a+u\sin a$, $y=\cos b+v\sin b$, with orthogonal unit imaginary directions $u,v$ and $0<a,b<\pi/2$. The direct length is $c=\arccos(\cos a\cos b)$. The logarithmic times agree for every such orientation. Follow $x$ to $1$ to $y$, then return from $y$ to $x$ by the short arc. Write $h=c/\sin c$. For the reference Hopf connection, its signed integral is the $i$ component of the vector

$$
V=(-a+h\cos b\sin a)u+(b-h\cos a\sin b)v+h\sin a\sin b\,(u\times v).
$$

Indeed the radial legs give $-au+bv$, and the returning arc contributes $h\operatorname{Im}(\bar y x)$. The coefficient $h\sin a\sin b$ is positive. Allow all oriented orthogonal pairs $(u,v)$ and put $L=|V|$. The possible real integrals are exactly $[-L,L]$, including zero. Under uniform rotation of the pair their distribution is uniform on that interval, since a fixed component of a uniformly rotated unit vector is uniform on $[-1,1]$. For an integer repetition count $m>0$ their mean phase is $\sin(mL)/(mL)$.

This also gives an exact bound when the connection is unknown. Allow arbitrary left translations of each comparison as well as arbitrary orientations of the right corner. For a smooth principal Hopf connection write $J'$ for the translated loop integral. For a fixed oriented pair, the Haar mean over left translations is the reference integral by the vanishing of the averaged base one-form. Some translation therefore realizes that reference value. As the pair varies, every number in $[-L,L]$ occurs for the unknown connection. The reference connection itself realizes exactly this interval, hence

$$
\inf_{\alpha'}\max_{\rm placements}|1-e^{-imJ'}|=2\sin\bigl(\min(mL,\pi)/2\bigr).
$$

Here the placements include changes of the basepoint and of the tangent frame. Thus equality of one observed phase is possible for every such connection, while some placement has a detectable relative phase at the very same positive leg lengths and elapsed time.

## Curvature from circular paths {#ou-hat-curvature-inversion}

`ARGUED` A finite loop can also test which spatial variations of a Hopf connection an observer can identify. Allow the gate-$30$ circuit at input $1$ and continuously adjustable left frame translations. Its great circle is $q(u)=e^{u v}$ with $v=(i+j+k)/\sqrt3$ and $0\leq u\leq2\pi$. The projected direction rotates about $v$ through angle $2u$ at constant height $c=1/\sqrt3$. It traces the positively oriented boundary of the cap twice. For curvature $-\kappa\omega/2$, the horizontal phase is therefore $\exp(iM_c\kappa(p))$, where the cap center is $p$ and $M_c\kappa(p)=\int_{p\cdot n\geq c}\kappa(n)\,d\omega(n)$. For the reference connection the directly computed lift integral $2\pi/\sqrt3$ and the double-cap flux $-2\pi(1-1/\sqrt3)$ differ by one full turn. If the circle phase is known continuously over all cap centers, its real lift is unique after fixing its mean to $2\pi(1-c)$, since the center sphere is simply connected and the curvature multiplier has mean one.

More generally take a double traversal of a circular latitude with a prescribed $-1<c<1$ and scan its center. On a spherical harmonic of degree $\ell$, the cap integral multiplies that component by $2\pi\int_c^1P_\ell(u)\,du$; this follows by rotation symmetry and evaluating a zonal harmonic about its pole. Here $P_\ell$ is the Legendre polynomial. For $\ell\geq1$ integration of its differential equation gives $(1-c^2)P'_\ell(c)/[\ell(\ell+1)]$ for the integral without $2\pi$. Consequently a harmonic is invisible precisely when $P'_\ell(c)=0$. At a hemisphere all positive even degrees disappear: an arbitrarily small multiple of $P_2(n\cdot i)$ added to the unit multiplier gives the same phases at every center. The native height $1/\sqrt3$ sees this mode. Outside a countable set of heights all degree multipliers are nonzero, so one exact continuous scan determines a smooth curvature and hence the connection up to gauge. This statement uses additional frame and latitude controls for the general scan. [NIST spherical harmonic addition formula](https://dlmf.nist.gov/14.30#E9)

Exact recovery from a cap scan has a measurable noise cost. Subtract the known mean-curvature signal and write $f=\kappa-1$. Allow all cap heights as well as all centers and observe the real lifts $M_cf$. On scan data use squared norm $\int_{-1}^1\|M_cf\|_{L^2(S^2)}^2\,dc/(1-c^2)$. It is finite for smooth mean-zero curvature because both limiting caps have zero signal. On each harmonic degree $\ell\geq1$ the scan multiplies the input norm by the exact factor

$$
\sigma_\ell=2\pi\sqrt{\frac{2}{\ell(\ell+1)(2\ell+1)}}.
$$

To obtain it, square the preceding cap multiplier and integrate in $c$. Integration by parts in the Legendre equation gives $\int_{-1}^1(1-c^2)P'_\ell(c)^2dc=2\ell(\ell+1)/(2\ell+1)$. Thus the inverse on degrees up to $D\geq1$ has sharp norm $1/\sigma_D$, growing as $D^{3/2}$. This amplification concerns recovery from additive errors in the lifted, weighted scan data.

There is also a finite-band distinction between one latitude and two. A hemisphere sees every odd degree because $P'_\ell(0)\ne0$ for odd $\ell$. For each positive even degree the derivative at $c=0$ of the multiplier $2\pi\int_c^1P_\ell$ equals $-2\pi P_\ell(0)\ne0$. Consequently for any fixed cutoff $D\geq2$, adding a second height $c=\epsilon$ with sufficiently small $|\epsilon|>0$ identifies every degree up to $D$. With the two lifted scans given equal weight, the inverse norm is of order $1/|\epsilon|$ as $\epsilon\to0$ for fixed $D$. Resolving the degeneracy by moving the latitude only slightly makes the new information correspondingly sensitive to error.

## Signed zero readings under frame rotation {#ou-right-spectral-orientations}

`MODEL` A controlled change in the orientation distribution recovers signed arithmetic information that a uniform right-corner scan erases. Use the reference connection and its real loop integral $J$ for the ordered right-angle comparison, retaining a rotation label $U=J/L$. Under uniform orientations $U$ is uniform on $[-1,1]$. Draw the complete RH Poisson ordinate independently of the frame and put $z=\lambda L>0$. With a tunable calibration $\lambda$ record the complex mean of $e^{izU\Gamma}$. In a second scan reweight the frame by $1+\eta U$ for fixed $0<|\eta|\leq1$, which is nonnegative and has uniform-frame mean one. Denote the uniform and tilted means by $G_0(z)$ and $G_\eta(z)$. Writing $F(t)=\mathbb E e^{it\Gamma}$ gives

$$
G_0(z)=\frac1z\int_0^z\Re F(t)\,dt,\qquad \Im G_\eta(z)=\frac{\eta}{z^2}\int_0^z t\,\Im F(t)\,dt.
$$

Uniform frames therefore identify $\Re F$ by differentiating $zG_0(z)$. They cannot distinguish the spectral law from its sign reflection. The tilt gives $\Im F(z)=(z^2\Im G_\eta(z))'/(\eta z)$. This recovers the complete characteristic function whenever the scans cover every positive $z$. Continuity suffices for these integral inversions.

Near zero the full-spectrum cusp gives $1-G_0(z)=(A/4)z[\log(1/z)+B+1/2]+O(z^2\log^2(1/z))$. The paired-ordinate derivative $\mu$ gives $\Im G_\eta(z)=\eta\mu z/3+o(z)$. These conclusions compare the same geometric angle and the same signed spectral law. The observation requires calibrated frame labels and a real lift of the geometric phase. A source of sign information is the controlled orientation bias.

## When orthogonal composition determines the clock {#ou-positive-right-clock}

`ARGUED` Can the one-versus-two clock relation itself force isotropy if a direction-sensitive reading was allowed at the outset? Consider an exact tangent-space model in dimension at least two. Let a finite reading $F(x)\geq0$ be defined for every displacement, with $F(x+y)=F(x)+F(y)$ whenever $x\perp y$. No continuity or symmetry assumption is needed. Write $E(x)=(F(x)+F(-x))/2$ and $O(x)=(F(x)-F(-x))/2$. Both obey the orthogonal addition rule. If $|x|=|y|$, their half-sum and half-difference are orthogonal, so the evenness of $E$ gives $E(x)=E(y)$. The nonnegative radial reading is then additive as a function of squared length, hence monotone and equal to $c|x|^2$ for some $c\geq0$.

For each $x$ choose $v\perp x$ with $|v|=|x|$. Because $x+v$ and $x-v$ are orthogonal, oddness and additivity give $O(2x)=2O(x)$. Positivity gives $|O(x)|\leq E(x)$. Applying this to $x/2^k$ yields $|O(x)|\leq c|x|^2/2^k$ for every $k$, so $O=0$. The tangent clock is thus uniquely quadratic up to scale even among initially direction-sensitive readings. This uses all orientations and arbitrarily small displacements. On a domain with $|x|\geq1$, the reading $|x|^2+x_1$ is nonnegative and obeys every orthogonal sum in that domain. Its directional term becomes detectable on shrinking the domain threshold. The tangent-space rule is a local model; the finite spherical arc composition has its own logarithmic clock.

There is a sharp test of approximate isotropy for a quadratic candidate $F(x)=x^\mathsf{T}Hx$ with $H$ real symmetric. For orthogonal unit $u,v$, the largest absolute addition defect is $\lambda_{\max}(H)-\lambda_{\min}(H)$. Indeed $2u^\mathsf{T}Hv$ is the difference of the two Rayleigh quotients on $(u+v)/\sqrt2$ and $(u-v)/\sqrt2$. Mixing extreme eigenvectors equally attains the bound. Thus half the largest defect equals $\min_c\|H-cI\|_{\rm op}$.

On the acute hemisphere the one-versus-two rule can force the clock itself to be homogeneous and isotropic. Let $W(p,q)$ be a finite nonnegative reading on ordered pairs of unit spinors at distance less than $\pi/2$, zero on the diagonal. Assume continuity in the second endpoint for each fixed start. Whenever the two short legs $p\to q\to r$ meet at a right angle and all three distances are acute, require $W(p,r)=W(p,q)+W(q,r)$. Then a single number $K\geq0$ gives $W(p,q)=-K\log(p\cdot q)$ everywhere on this domain. Symmetry under reversing an ordered pair follows from the conclusion.

To see why the directional dependence disappears, fix $p$ and use gnomonic coordinates $q=(p+X)/\sqrt{1+|X|^2}$, $r=(p+Y)/\sqrt{1+|Y|^2}$ with $X,Y\perp p$. The spherical right-corner condition is exactly $X\cdot(Y-X)=0$. In any tangent two-plane a step turning the polar direction through $\theta$ with $|\theta|<\pi/2$ and multiplying the radius by $\sec\theta$ satisfies it. Given $0<|X|<|Y|$ and an angular separation $\varphi\leq\pi$, divide that turn into $m$ equal steps. The total radius factor $(\sec(\varphi/m))^m$ tends to one. Choose $m$ large enough to leave a positive radial margin, then turn through $+\theta$ and back through $-\theta$ to supply exactly the remaining factor $\sec^2\theta$. Omit zero steps. The resulting finite chain ends at $Y$. Each step gives $W(p,r)\geq W(p,q)$ by nonnegativity. Approaching a radius from above and exchanging the two directions gives equality of all readings on that radius by endpoint continuity.

Write the resulting radial functions as $h_p(a)$. For nearby starts $q,q'$ choose their common midpoint $p$, at equal positive distance $a$ from both. For any acute $b$ append from each start a leg of length $b$ orthogonal to the incoming leg from $p$. Both outer endpoints are at distance $c=\arccos(\cos a\cos b)$ from $p$. Hence $h_q(b)=h_p(c)-h_p(a)=h_{q'}(b)$. Chaining nearby starts gives a single function $h$. Its orthogonal addition law becomes ordinary addition in $-\log\cos a$, and nonnegativity fixes the result up to the constant $K$. The assumptions concern every basepoint and every right triangle in the continuous round model. A finite orbit supplies fewer comparisons.

Even continuity in the second endpoint follows from the right-corner law and positivity. Use the logarithmic distance coordinate $x(p,q)=-\log(p\cdot q)$ on the acute domain. The gnomonic chains above show that, for a fixed start $p$, every reading at a smaller positive $x$ is at most every reading at a larger $x$. Define $H_p(t)$ for $t\geq0$ to be the infimum of all readings at radii $x>t$. It is finite and nonnegative. Along any sequence with $x$ decreasing strictly to $t$ from above, the readings tend to $H_p(t)$ regardless of their directions. Indeed any point of fixed radius above $t$ eventually bounds the sequence from above. This gives a common one-sided limit even when individual readings on the radius $t$ might differ.

Fix $p,q$ with $a=x(p,q)>0$. From $q$ append a right leg of logarithmic length decreasing to $b\geq0$ from above. The outer logarithmic lengths decrease to $a+b$. Taking the two one-sided limits in the exact addition law gives $H_p(a+b)=W(p,q)+H_q(b)$. In particular $W(p,q)=H_p(a)-H_q(0)$. Put $f_p(t)=H_p(t)-H_p(0)$. Subtraction gives $f_q(b)=f_p(a+b)-f_p(a)$ for every $b\geq0$. Any two nearby starts $q,q'$ have a midpoint $p$ at the same logarithmic distance from each, so $f_q=f_{q'}$. Connectedness gives a common nonnegative monotone $f$ on all starts. The difference identity makes it additive and hence $f(t)=Kt$.

It remains possible in that calculation to have an endpoint term: writing $V(p)=H_p(0)$ gives $W(p,q)=K x(p,q)+V(p)-V(q)$. Positivity in both ordered directions bounds $|V(p)-V(q)|$ by $Kx(p,q)$. Divide a geodesic of angular length $D$ into $n$ equal short arcs. Summing these bounds gives $|V(p)-V(q)|\leq Kn[-\log\cos(D/n)]\to0$. The endpoint term therefore vanishes identically and $W(p,q)=-K\log(p\cdot q)$ throughout the acute domain. This deduction assumes only finite nonnegative directed endpoint readings, zero on the diagonal, and exact addition on every acute right triangle of the round sphere. It also fixes the continuous extension to coincident endpoints.

Exactly how far can a calibration using only short legs determine endpoint time? Fix $0<\rho<\pi/2$ and test every right corner at every start whose two positive leg angles are strictly less than $\rho$. Let $R=-\log\cos\rho$. On logarithmic lengths $x<R$ the preceding argument still holds. In the gnomonic comparison all intermediate radii increase toward a target of length less than $R$, and right-triangle log lengths add, so every individual extension stays in the tested range. Take the outer shell limit $H_p(t)$ for $t<R$ using only radii below $R$. Its difference identity holds when $a+b<R$. For each fixed $b<R$, sufficiently nearby starts admit a common midpoint with $a<R-b$. Therefore $f_p(b)$ is constant across starts. Nonnegative addition on $[0,R)$ fixes the same scale $K$ there; subdivision of any path into sufficiently short pieces again removes the endpoint potential.

The tested corners determine still more direct endpoints. For any pair of angular separation $c$ with $0<-\log\cos c<2R$, there is an intermediate right corner with both legs of logarithmic length $(-\log\cos c)/2<R$. To construct it, write the pair symmetrically about its midpoint as $p=\cos(c/2)m+\sin(c/2)e$, $r=\cos(c/2)m-\sin(c/2)e$. Choose a unit spinor $q$ perpendicular to $e$ with $m\cdot q=\sqrt{\cos c}/\cos(c/2)$, using an additional orthogonal direction. Then $p\cdot q=q\cdot r=\sqrt{\cos c}$. The addition law forces $W(p,r)=-K\log\cos c$. The sharp open reach is consequently $c<\arccos(\cos^2\rho)$. No tested leg or outer pair has logarithmic length at least $2R$. Arbitrary finite nonnegative values on that exterior leave every tested equation unchanged. This last freedom uses the stated absence of an external regularity assumption at the boundary.

How much less than all unequal right triangles suffices once the clock has been calibrated as isotropic? Write $x=-\log\cos a$ and $f(x)$ for the reading. Suppose $f$ is continuous for $x>0$. Test equal optical lengths $(x,x)$ and just one more ratio $(x,2x)$, for every $x>0$. The first test gives $f(2x)=2f(x)$; the second now gives $f(3x)=3f(x)$. Therefore $y\mapsto f(e^y)/e^y$ has periods $\log2$ and $\log3$. Their ratio is irrational by unique prime factorization. Integer combinations are dense in the real line, so continuity makes this quotient constant. These two optical ratios already select $f(x)=Kx$, including for boundedly small tested scales when the two scaling identities hold throughout an interval adjacent to zero and the conclusion is restricted to that interval. In the latter case first extend the dyadically periodic quotient from the negative half-line to the whole line; tripling remains a period after translating both arguments into the tested range.

With only the equal split, $f(x)=x[1+0.01\sin(2\pi\log_2x)]$ passes every test and is positive and strictly increasing, yet $f(3)\ne f(1)+f(2)$. This example also shows why arbitrary precision at a single ratio cannot replace a second independent ratio. The result concerns the isotropic scalar endpoint clock. The preceding unrestricted right-triangle result required no initial isotropy or continuity.

The same scalar result applies to a vector-valued spacetime observation if physical positivity is specified. Let every directed endpoint reading $D(p,q)$ lie in a fixed finite-dimensional real vector space with a closed convex cone $C$, and assume the same zero diagonal and exact vector addition on all acute right triangles. For every dual functional $\ell$ that is nonnegative on $C$, the scalar reading $\ell(D(p,q))$ is nonnegative and obeys the scalar law, provided $D(p,q)\in C$ on every ordered pair. Fix a reference pair with logarithmic length $1$ and denote its reading by $V$. Applying scalar uniqueness to each $\ell$ gives

$$
D(p,q)-[-\log(p\cdot q)]V\ \in\ C\cap(-C).
$$

Indeed the common nullspace of the dual cone is exactly $C\cap(-C)$ by finite-dimensional separation. If the cone is pointed, meaning this intersection is just $\{0\}$, then every spacetime reading is a nonnegative multiple of the same vector $V$.

For example a common future causal cone in flat spacetime is pointed. If each reading must be future causal in that common frame, universal right-corner addition leaves one future-directed ray, including the possibility of the zero clock. If only the scalar time component must be nonnegative, the allowed half-space contains the full spatial plane in its intersection with its negative. Then adding an arbitrary spatial endpoint difference $B(p)-B(q)$ to the reading preserves every right-corner equation. This example identifies precisely which positivity assumption the observer uses. Observations in varying tangent spaces need an explicit transport into a common space before applying this vector addition rule.

How does the spherical clock change when readings can be negative or right-corner addition has measurement error? Keep the exact right-corner addition law and continuity in the second endpoint. Suppose that for all sufficiently short legs of angular length $d$, uniformly in their starts and directions, $W(p,q)\geq-d\,\eta(d)$, with $\eta(d)\geq0$ tending to zero. In gnomonic coordinates at a fixed start, turn a displacement of radius $r>0$ through any angle $\varphi\leq\pi$ by $m$ equal right extensions. Their final radius $r\sec^m(\varphi/m)$ tends to $r$. The planar displacement lengths are $r_k\tan(\varphi/m)=O(1/m)$, where all intermediate radii $r_k$ stay bounded. On this bounded coordinate set the chart has bounded derivative, so each spherical leg has length $O(1/m)$ and their total length is bounded. Summing their negative lower bounds now gives a total possible decrease tending to zero. Continuity at the final point and the reverse comparison give a single reading on the entire fixed-radius shell.

The same midpoint comparison therefore gives a common radial function, and its continuous addition law gives $W(p,q)=-K\log(p\cdot q)$ for a real $K$. A negative $K$ is compatible with the small-leg lower bound; nonnegative elapsed time selects $K\geq0$. At a lower bound of order $-d$ the conclusion already fails: add $B(p)-B(q)$ for any nonconstant smooth real $B$ to a nonnegative logarithmic clock. Compactness makes $B$ Lipschitz, so the perturbed clock has that lower bound and still obeys every ordered right-corner equation by exact telescoping. Its signed difference between the two directions on the same arc can be nonzero. Thus sublinear-in-length negative deviations suffice under the stated continuity, and a linear negative allowance permits directional endpoint information.

What is the entire ambiguity once nonnegativity is removed but the clock is smooth? Let $W$ be a real $C^2$ function on ordered acute pairs of unit spinors, including the diagonal, with $W(p,p)=0$. Suppose that it adds on every ordered acute right corner at every start and orientation. Then there are a real constant $K$ and a real potential $B$ such that

$$
W(p,q)=-K\log(p\cdot q)+B(q)-B(p).
$$

All such clocks satisfy the relation. The potential is unique up to an additive constant and the scale is unique. On the projective spinor space the same conclusion holds with $|p\cdot q|$ in the logarithm and a potential on that space.

To derive the potential, define a one-form $\alpha_q(v)=D_2W(q,q)[v]$. Fix distinct acute $p,q$. A tangent $v$ at $q$ perpendicular to the direction towards $p$ stays tangent to the sphere of constant distance from $p$. Appending a geodesic at $q$ with initial velocity $v$ gives a right corner. Differentiation at zero gives $D_2W(p,q)[v]=\alpha_q(v)$. Prepending the reversed leg similarly gives $D_1W(q,p)[v]=-\alpha_q(v)$, since the derivative along the diagonal vanishes. On each such distance sphere the restriction of $\alpha$ is therefore the differential of $W(p,\cdot)$. Its exterior derivative vanishes on every tangent plane to that sphere. Every tangent two-plane at $q$ occurs in this way: choose a nearby center in the normal direction. Thus $d\alpha=0$. On the spinor sphere every closed real one-form has a potential. On projective spinor space the same follows since twice every loop is contractible and hence all real periods vanish.

Subtract $B(q)-B(p)$ with $dB=\alpha$. The remaining clock is constant on each connected distance sphere in either endpoint separately. For any fixed acute distance $d>0$, nearby starting points share a terminal point at distance $d$ from both. Constancy on the distance sphere around this common terminal point makes the radial reading at $d$ independent of the start, by connectedness. The remaining continuous function of $-\log\cos d$ is additive on nonnegative arguments by the spherical right-corner law and hence linear. Its derivative at the diagonal vanishes in every tangent direction, so the diagonal derivative already fixes $dB$ uniquely. The scale is then determined by any one nonzero distance. In particular all closed smooth scalar readings in this class depend only on accumulated log cost, even when their open-path readings are directed.

How stable is the unique positive endpoint clock under experimental error? There is a square-root obstruction even when every right triangle is tested. Fix $K>0$, let $d=d(p,q)<\pi/2$, take $B(q)$ to be the $i$ coordinate of the spinor, and put $\lambda=\sqrt{2K\epsilon}$. Use the nonnegative reading

$$
W_\epsilon(p,q)=\max\{0,-K\log\cos d+\lambda[B(p)-B(q)]\}.
$$

The signed expression inside the maximum obeys the exact ordered right-corner law. It is bounded below by $Kd^2/2-\lambda d\geq-\epsilon$, since $-\log\cos d\geq d^2/2$ and $B$ is $1$-Lipschitz in spherical distance. Taking positive parts of two numbers $x,y\geq-\epsilon$ gives $0\leq x_++y_+-(x+y)_+\leq\epsilon$. Thus the continuous clock has zero diagonal and the error in every right-corner addition is at most $\epsilon$.

Yet take $p=1$, $q=e^{i\pi/4}$. For sufficiently small $\epsilon$ both directed signed readings are positive here, so their difference in absolute value is $2\lambda/\sqrt2$. Every symmetric endpoint clock, including every logarithmic one with freely fitted scale, must then differ from $W_\epsilon$ by at least $\sqrt{K\epsilon}$ on one of the two directions. In particular no uniform error bound of order $o(\sqrt\epsilon)$ for recovery of a symmetric clock can follow from these approximate right-corner tests alone. This is a lower bound on attainable recovery accuracy; an upper estimate requires a separate argument.

A matching upper exponent holds with a uniform bound on the clock's endpoint sensitivity. Let $W$ be finite and nonnegative, vanish on the diagonal, and let the absolute addition error on every acute right triangle be at most $\epsilon$. Assume that on each compact range of acute distances the readings are Lipschitz in their second endpoint, with one constant for all starts. Fix any $R>0$ in the logarithmic coordinate $x=-\log(p\cdot q)$. For $0<\epsilon\leq1$ there is a scale $K_R\geq0$ such that uniformly for $0\leq x\leq R$,

$$
|W(p,q)-K_Rx|\leq C_R\sqrt{\epsilon}.
$$

Here $C_R$ may depend on Lipschitz bounds on a larger compact acute range. The preceding positive-part examples have uniformly bounded Lipschitz constants on every such range as $\epsilon\to0$, so the exponent cannot be improved for this class.

In the gnomonic turn construction, use $m$ equal angle increments to move between directions on the same shell. For any total angle at most $\pi$, the radius overshoot is $O_R(1/m)$ because $\sec^m(\pi/m)=1+O(1/m)$. The approximating endpoint therefore differs from the target by $O_R(1/m)$ in angular distance. Nonnegativity and the right-corner error give a total possible decrease at most $m\epsilon$. Endpoint Lipschitz continuity and the reverse turn now bound the shell oscillation by $O_R(1/m+m\epsilon)$. Taking $m=\max(8,\lceil\epsilon^{-1/2}\rceil)$ yields a shell error $\sigma=O_R(\sqrt\epsilon)$, uniformly also on any fixed larger range.

Let $h_p(b)$ be the mean reading on the shell of log length $b$ about $p$. Two starts at spherical distance at most $\pi/2$ have a common midpoint with angular first leg at most $\pi/4$. Against any equal log second length $b\leq R$, radial replacement of all three readings yields $h_q(b)=h_p(a+b)-h_p(a)+O(\epsilon+\sigma)$, where $a$ is the first log length. Compare both starts and chain at most two such comparisons across the sphere. Hence one fixed shell function $h$ approximates every reading on $[0,R]$ within $O_R(\sqrt\epsilon)$. Its scalar addition defect there is at most $E=O_R(\sqrt\epsilon)$. Subtract $K_Rx$ with $K_R=h(R)/R$ and periodically extend the resulting $g$ from $[0,R]$. For sums crossing $R$, use $g(R-y)+g(y)=O(E)$ and $g(x)=g(x+y-R)+g(R-y)+O(E)$, giving defect at most $2E$ modulo $R$. Averaging over one period yields $|g(x)|\leq2E$ by translation invariance. This controls arbitrary directed endpoint readings under the stated regularity and measurement tolerance.

A minimum measurable angle can hide directionality even when the recorded right-corner additions have zero error. In the positive-part example let $h>0$ be a lower angular cutoff for both tested legs, and require the addition defect to be at most $\epsilon\geq0$. The outer direct arc has angle larger than either leg. The signed clock before truncation is at least $Kd^2/2-\lambda d$ on all three sides. For every tested side this is at least $-\epsilon$ if one takes

$$
\lambda=\inf_{d\geq h}\left(\frac{Kd}{2}+\frac{\epsilon}{d}\right)=
\begin{cases}
\sqrt{2K\epsilon},&h\leq\sqrt{2\epsilon/K},\\
Kh/2+\epsilon/h,&h>\sqrt{2\epsilon/K}.
\end{cases}
$$

Thus truncation to nonnegative time still gives a legal clock at the experimental tolerance. At $\epsilon=0$ one can take $\lambda=Kh/2$: the tested additions are exact because no tested side is truncated. At any fixed positive angle away from the cutoff, the two directed readings can still differ by a quantity proportional to $\lambda$. For fixed $K$ and $h,\epsilon\to0$ this gives a worst-case recovery error at least of order $\max(h,\sqrt{\epsilon})$ on a compact angle range containing a fixed witness. This is an ambiguity realized by explicit clocks with uniform local Lipschitz bounds. It quantifies the effect of omitting the shortest legs from a test of clock symmetry.

## Clock calibration with finite frames {#ou-finite-frame-clock}

`ARGUED` Which finite set of orthogonal comparisons can detect every directional error in a quadratic tangent clock? For $F(x)=x^\mathsf{T}Hx$, let $H_0=H-\operatorname{tr}(H)I/3$. The addition defect of two orthogonal unit legs $u,v$ is $2u^\mathsf{T}Hv$. Fix $u=(\cos\theta,\sin\theta,0)$ and $v=(-\sin\theta,\cos\theta,0)$. This choice of an initial analyzer is a calibration assumption. Apply the twelve proper tetrahedral frame rotations $R$ generated by cyclic permutations and even sign flips, as available from the conjugating native rotors. Write $d_R=2(Ru)^\mathsf{T}H(Rv)$. Decompose $H_0=D+O$ into its diagonal and off-diagonal parts in this native frame. Then

$$
\frac1{12}\sum_R d_R^2=\sin^2(2\theta)\|D\|_{\mathrm F}^2+\frac23\cos^2(2\theta)\|O\|_{\mathrm F}^2.
$$

Indeed the unrotated leg tensor $uv^\mathsf{T}+vu^\mathsf{T}$ has diagonal entries $(-\sin2\theta,\sin2\theta,0)$ and off-diagonal entry $\cos2\theta$ on the first coordinate pair. Sign averaging eliminates mixed terms. Cycling the three coordinates averages the squared diagonal differences over the trace-zero plane and samples each off-diagonal pair equally.

At $\sin^2(2\theta)=2/5$ the mean squared defect is exactly $(2/5)\|H_0\|_{\mathrm F}^2$. All five anisotropic quadratic components now have the same sensitivity and zero defect on all twelve comparisons forces $H$ to be scalar. This choice maximizes the least squared sensitivity for this orbit because its two coefficients have the fixed weighted mean $2/5$ with multiplicities two and three. At $\theta=0$ the same frame changes miss every diagonal anisotropy. The angular choice of the initial analyzer therefore changes what the finite native orbit can certify.

A finite list of calibrated tangent frames can detect every quadratic anisotropy and still miss a smooth endpoint-clock perturbation on the sphere. Allow every basepoint by left translation and all positive acute leg angles, but choose the ordered orthogonal unit body directions $(u,v)$ from any fixed **finite** list. For an acute relative quaternion $g=\bar p q=w+z$, set

$$
P_{u,v}(g)=w\,z\cdot(u\times v)-(z\cdot u)(z\cdot v).
$$

The two radial legs along $u,v$ and their reverses lie in its zero set. The direct relative endpoint from $e^{au}$ to $e^{bv}$ is $g=e^{-au}e^{bv}$. Its scalar part is $\cos a\cos b$ and its components along $u,v,u\times v$ are $-\sin a\cos b,\cos a\sin b,-\sin a\sin b$. Thus it also satisfies $P_{u,v}(g)=0$ for every such pair of leg lengths.

Let $D(g)$ be the product over the frame list of $[P_{u,v}(g)P_{u,v}(\bar g)]^2$. It is smooth, nonnegative and invariant under inversion. Every tested leg and direct comparison has $D=0$, even after any common left translation. Yet $D>0$ occurs at arbitrarily small nonzero displacements: choose a unit imaginary direction $n$ not perpendicular to any of the finitely many normals $u\times v$. At $g=e^{tn}$ each factor $P_{u,v}(g)$ has nonzero first derivative at $t=0$. Consequently $W(p,q)=-K\log w+\epsilon D(g)$ with $K,\epsilon>0$ is positive off the diagonal, symmetric and exactly passes all the selected right-corner tests, while its value at the same radius depends on direction. This counterexample permits both endpoints to vary over the entire sphere. The restriction is the finite set of body-frame orientations available at each corner.

There is an exact degree threshold for this type of hidden perturbation. Use the imaginary coordinates $Z=z/w$ on the acute relative-spinor hemisphere. Assume an independent calibration has fixed the individual radial-leg readings in the tested directions. For each ordered frame, its direct-endpoint measurements then specify the perturbation to be zero on an open part of the graph

$$
p_{u,v}(Z)=Z\cdot(u\times v)-(Z\cdot u)(Z\cdot v)=0.
$$

Indeed the first two coordinates there are $-\tan a,\tan b$ and vary over an open quadrant. Include the inverted graphs if reversal symmetry is required. Let $M$ be the number of distinct defining polynomials up to nonzero scalar multiples. Any polynomial perturbation invisible to all these measurements must be divisible by every graph polynomial. In the frame's coordinates, division in the normal variable by the monic graph equation leaves a polynomial in the two tangent variables; vanishing on the open quadrant makes that remainder zero.

If the perturbation itself is nonnegative throughout the acute hemisphere, the multiplicity of each distinct graph factor must be even. At a generic point of that graph the other factors are nonzero, and an odd normal multiplicity would change the sign. The minimum total degree for a nonzero invisible nonnegative perturbation is therefore $4M$. The square of the product of the distinct quadratic graph factors attains it and also vanishes on the radial inputs. For the cyclic coordinate analyzers from $(i,j)$ and their reversals the graphs are $Z_k=\pm Z_iZ_j$ in cyclic coordinate order. Here $M=6$, so degree $24$ is both necessary and sufficient. A degree bound below this threshold certifies rigidity in the stated nonnegative polynomial class. The absolute radial-leg calibration is an input to this comparison.

One extra frame control suffices for finite nonnegative directed endpoint clocks that vanish on the diagonal and are jointly continuous on ordered acute pairs. Allow the reference pair $(i,j)$, the native cyclic conjugation carrying $i$ to $j$ and then to $k$, and one additional analyzer rotation by conjugation with $Q=(3+4i)/5$. This last setting is an explicitly added control. Its rotation angle is an irrational multiple of a full turn: otherwise $Q$ would be a root of unity and $Q+\bar Q=6/5$ would be a rational algebraic integer, hence an integer. Powers of this control approximate every rotation about $i$. Native cyclic conjugation gives the corresponding rotations about $j$ and $k$. Composing rotations about coordinate axes gives arbitrary spatial orientations, so the countable set of finite instruction words produces a dense set of ordered frames.

Allow every basepoint and all acute lengths as before. If $W$ is jointly continuous on ordered acute endpoint pairs, the right-corner residual is continuous in the frame. Vanishing on these dense settings forces it to vanish on all orientations, and the nonnegative directed-clock result yields $W(p,q)=-K\log(p\cdot q)$. Joint continuity here closes a gap between physically selectable frames and all frames. Here $K\geq0$, including the identically zero clock. Nonnegativity is essential. If $B$ is the $i$ coordinate, then $B(p)-B(q)$ telescopes on every ordered corner, yet on $1$ and $(3+4i)/5$ its forward and reverse readings are $-4/5$ and $4/5$.

With a countable dense list and no regularity the ambiguity persists even for bounded measurable **perturbations**. Take the union of all the relative-endpoint graph surfaces for those frames and their inverses. It is a countable union of closed measure-zero subsets of the acute chart, and contains every sampled direct and radial leg. Its complement has full measure. Adding a positive constant times the indicator of that complement to the logarithmic clock preserves nonnegativity, reversal symmetry, and every sampled equality. Thus the passage from a dense frame list to all placements has a verifiable dependence on the assumed spatial regularity.

## Directional rates at a fixed angle {#ou-fixed-angle-direction-rate}

`ARGUED` One can test an entire directional rate function with two legs at a fixed **nonzero** angle if a continuously rotating frame is available. Take two short round legs of length $0<a\leq\pi/6$ meeting at a right corner. Express the first direction $u$ and the second direction $v$ in the initial tangent frame by parallel transport back along the first leg. They are orthonormal. Write $s=\cos a$, $x=s/\sqrt{1+s^2}$ and $y=1/\sqrt{1+s^2}$. The initial direction of the direct arc is $w=xu+yv$, by projecting the final spinor onto the initial tangent plane. Assume a positive square-integrable directional rate $f$ in this transported frame multiplies each leg's nominal logarithmic time. In units of one leg time the broken-minus-direct defect is $D(R)=f(Ru)+f(Rv)-2f(Rw)$ for a uniformly random proper rotation $R$.

The signed mean of $D$ vanishes for every $f$. Its mean square detects all nonconstant modes. With normalized area on the direction sphere and the usual harmonic components $f_\ell$,

$$
\mathbb E|D|^2=\sum_{\ell\geq1}\lambda_\ell\|f_\ell\|_2^2,\qquad
\lambda_\ell=6+2P_\ell(0)-4[P_\ell(x)+P_\ell(y)].
$$

This follows by the addition formula for spherical harmonics. The smallest multiplier is $\lambda_1=6-4(x+y)>0$; the bound $\mathbb E|D|^2\geq\lambda_1\|f-\bar f\|_2^2$ is attained by a constant plus a dipole. Thus a fixed-angle root-mean-square measurement controls directional variation in this particular transported-rate model. [NIST spherical harmonic addition formula](https://dlmf.nist.gov/14.30#E9)

For the comparison of all degrees, $x^2\in[3/7,1/2]$ gives $\lambda_1<2/5$, while $\lambda_2=3$ and $\lambda_3>6$. For $\ell\geq4$ the Legendre angular integral bounds $|P_\ell(z)|$ by the mean of $[1-(1-z^2)\sin^2\phi]^2$ over uniform $\phi$. This follows by taking the modulus of $(z+i\sqrt{1-z^2}\cos\phi)^\ell$ inside that integral. Hence $|P_\ell(0)|\leq3/8$ and $|P_\ell(x)|+|P_\ell(y)|\leq1+(3/8)(25/49)$. Substitution gives $\lambda_\ell\geq95/196>2/5$.

A single nonnegative arithmetic reading can detect a hidden directional rate even though the **signed** mean of its geometric defect is zero. Let $f$ be positive, bounded and measurable in the transported-frame experiment above. Take a signed zeta ordinate $\Gamma$ from the full RH Poisson preparation, independently of the random frame, and record the mean cosine loss $C(\tau)=\mathbb E[1-\cos(\tau\Gamma D)]$ at a fixed $\tau>0$. For every nonzero real $z$, $1-\Re F(z)>0$: equality would put every positive-mass ordinate on the lattice $(2\pi/z)\mathbb Z$, contradicting the superlinear count of distinct positive simple ordinates used above. Since the loss is nonnegative, $C(\tau)=0$ implies $D=0$ almost surely. The finite-angle harmonic bound then forces $f$ constant almost everywhere on the direction sphere. The converse holds for a constant rate. Exact detection assumes the full distribution and calibrated absence of background loss.

At fixed leg angle, the short-delay cusp yields

$$
\lim_{\tau\downarrow0}\frac{C(\tau)}{\tau\log(1/\tau)}=\frac A2\,\mathbb E|D|.
$$

Boundedness of $D$ allows averaging the cusp remainder and the term $|D|\log|D|$, defined by continuity at zero. If $f$ has positive essential oscillation $M$, then $|D|\leq2M$ and $\mathbb E|D|\geq\lambda_1\|f-\bar f\|_2^2/(2M)$. There is no positive uniform lower multiple of $\|f-\bar f\|_2$ for this coefficient even with $1\leq f\leq2$. Let $f$ be one plus the indicator of a cap of normalized area $p$. By the uniform marginals $\mathbb E|D|\leq4p$, while $\|f-\bar f\|_2=\sqrt{p(1-p)}$. Thus a nonnegative spectrum gives an exact blindness test but its strength depends on how broadly the directional perturbation is distributed.

## The projective clock and the sign of a closed route {#ou-projective-clock-sign}

`ARGUED` What changes if the observer identifies the spinors $p$ and $-p$? On the unit real projective space of spinors the short distance is $d([p],[q])=\arccos|p\cdot q|$. A finite nonnegative directed endpoint clock that vanishes on the diagonal and adds on every acute projected right corner must be $-K\log|p\cdot q|$. Pull it back to ordered spinor pairs of positive inner product. Every acute spherical right triangle projects to one of the tested corners, so the directed spherical clock law applies. Conversely the formula descends and adds because at a right corner the direct overlap magnitude is the product of the two leg overlap magnitudes.

The scalar reading can therefore be fixed even when the observer retains an additional global sign. For a closed path of short projective segments with successive representatives $q_0,\ldots,q_N=q_0$, form $\prod_j\operatorname{sgn}(q_{j-1}\cdot q_j)$. Flipping any vertex representative multiplies two adjoining factors by $-1$, so the product is independent of those choices. It is the final sign of the lift that starts at $q_0$ and takes each short leg with positive overlap. An acute right-corner replacement preserves the sign, since the third overlap has the product sign of the first two. Subdivision along a short geodesic also preserves it. For example the three projective preparations $[1],[e^{i\pi/3}],[e^{2i\pi/3}],[1]$ have the same positive overlap magnitude $1/2$ on all three legs and sign product $-1$. Dividing this circuit into arbitrarily short legs preserves the negative sign. Since the unit spinor sphere is the simply connected double cover, the two possible signs give the two homotopy classes of based loops. A readout with memory of the lifted path can retain this distinction even when only projective endpoints are visible.

How much clock time does the negative lift sign cost? Take $K>0$. A closed projective route of $N$ acute legs with sign $-1$ lifts to a curve from a unit spinor to its antipode. Its leg lengths $\theta_j$ therefore sum to at least $\pi$. The endpoint clock accumulated over the recorded instructions obeys

$$
T=K\sum_j-\log\cos\theta_j\ \geq\ -KN\log\cos(\pi/N),\qquad N\geq3 .
$$

The function $-\log\cos\theta$ is increasing and strictly convex on the acute interval. Jensen's inequality gives the bound, attained by equal parts of a great semicircle. Gate $30$ realizes the equality for $N=3$ at the initial spinor $1$. For $L=(1+i+j+k)/2$ its three successive actions $q\mapsto LqL$ have signed overlaps $-1/2$ on the original representatives. The shortest projective arcs have length $\pi/3$ and the final lift sign is negative. With continuously selectable subdivisions, the minimum is asymptotic to $K\pi^2/(2N)$. A physical clock with projective arc speed bounded by $v>0$ instead records at least $\pi/v$ on the same class of circuits.

Native instructions impose a further restriction even when each leg may be any word in the $64$ gates. For fixed input $q$, all projective vertices have the form $[LqR^{-1}]$ with $24$ Hurwitz units on either side. Independent sign changes of $L,R$ preserve that vertex, giving at most $144$ projective vertices. Split a closed walk at repeated vertices. The signs multiply, so a negative walk contains a negative simple cycle of $m\leq144$ legs. Deleting the other cycles can only lower the accumulated nonnegative clock time. The function $-m\log\cos(\pi/m)$ decreases with $m$, by strict convexity and its zero value at zero for the underlying leg cost. Consequently a native negative circuit has at least one leg of length $\pi/144$ or greater and always costs at least $-144K\log\cos(\pi/144)$. The within-class spacings of the Hurwitz orbit will sharpen this counting bound below.

The shortest negative circuit can be computed exactly for a specified preparation when a leg may be any native word and its clock reads the shortest projective endpoint arc. In the lifted orbit join $p$ to $r$ whenever $p\cdot r>0$, with reward $p\cdot r$. All bilateral Hurwitz rotations are available as words, including sign reversal, so these are exactly the short lifted transitions, with trivial waits allowed. Maximize the product of rewards from $q$ to $-q$. If the largest product is $P$, the minimum clock time is $-K\log P$. The maximum-product version of Dijkstra's algorithm applies since every reward is at most $1$. A certificate consists of labels $B(q)=1$ and $B(r)\geq B(p)(p\cdot r)$ on every edge, together with a path realizing $B(-q)$. Multiplying the inequalities along any path proves optimality. For integer quaternion coordinates before normalization all edge rewards are rational.

At a lift $q$ of a proper cube rotation, conjugation preserves the Hurwitz units, so the spinor orbit is their translate. Distinct acute projective vertices have overlap magnitude $1/2$. Every negative circuit needs at least three nonconstant legs. Three left multiplications by $L=(1+i+j+k)/2$ end at $-q$ with this overlap, giving the exact minimum $3K\log 2$. The same word construction gives this upper bound at every input.

`CERT` For the preparation proportional to $(1,2,4,8)$ the optimal certificate on $288$ lifted vertices instead has nine legs. Their positive overlaps are $(163/170,78/85,15/17)$ repeated three times. The optimal product is $(163\cdot78\cdot15/(170\cdot85\cdot17))^3$. Thus the encoding permits distinct minimal clock costs at different input spinors even with the clock law and the negative lift sign both fixed. [Exact edge bounds and an attaining path on 288 vertices](https://github.com/the-omega-institute/trureturing-books/pull/4258#issuecomment-7269851627)

How far can a preparation error move this optimum when the minimizing gate word changes? Every optimal sign can be realized by a simple projective cycle of at most $144$ legs. Extract a negative simple cycle from an optimal walk, translate its start to $[q]$ by a bilateral rotation, and lift starting at $q$. All arc lengths are preserved and the extracted cost cannot exceed the original minimum. Write the absolute vertex actions of such a lift as $U_0=I,\ldots,U_m=-I$. The terminal action can always be chosen as $-I$ because only its endpoint enters the cost. For an arbitrary input spinor $x$, give this list the reward

$$
P_U(x)=\prod_{j=1}^m\max\{0,(U_{j-1}x)\cdot(U_jx)\}.
$$

Maximizing over all such lists of at most $144$ legs from the finite group gives precisely $P(x)$. A positive product realizes a legal route for that input. A zero product cannot win since $P(x)\geq1/8$. This supplies a finite polynomial feasibility test for any specified lower threshold on the reward, even where projected vertices coincide.

There is also a uniform sensitivity estimate. Along a unit-speed change of input, a positive overlap $c_j$ has derivative of magnitude at most $2\sqrt{1-c_j^2}$, by projecting each moving endpoint velocity perpendicular to its own endpoint. Thus $|P_U'|\leq2\sqrt m$ by Cauchy–Schwarz, since $\sum_j(1-c_j^2)\prod_{k\ne j}c_k^2\leq1$. The sum is the probability of exactly one failure among independent trials with success probabilities $c_k^2$. Positive parts are Lipschitz and the derivative bound holds almost everywhere, including intervals of zero product. Taking the finite maximum and using $P\geq1/8$ yields

$$
|P(x)-P(y)|\leq24\,d(x,y),\qquad
|T_{\min}(x)-T_{\min}(y)|\leq192K\,d(x,y)
$$

for spherical input distance $d$. This bound applies to clock error even where the orbit size or the identity of a minimizing word changes.

The internal spacings of the native orbit strengthen the clock lower bound. Partition the projective vertices into left Hurwitz orbits. There are at most $12$ such classes, indexed by projective right units. Within each class distinct vertices are separated by at least $\pi/3$. On a negative simple cycle with $m$ vertices, at least $k=\lceil m/12\rceil$ vertices belong to one class. If $k\geq2$, the cyclic subpaths between those visits have total length at least $k\pi/3$. The lift also travels at least $\pi$. Put $f(t)=-\log\cos t$. For $m\leq36$ the clock cost divided by $K$ is at least $m f(\pi/m)\geq36 f(\pi/36)$. For $m\geq36$ the mean leg length is at least $\pi/36$, giving the same lower bound. Equality would require $m=36$, with equal legs along one great semicircle.

The rational matrices of the native rotations rule out even this equality. In an equally spaced lifted semicircle, continue the vertices by their negatives to a complete polygon. Each real coordinate sequence satisfies $a_{j-1}+a_{j+1}=2\cos(\pi/m)a_j$. Choose a coordinate that is nonzero somewhere. Its values span a nonzero rational vector space of dimension at most four, since each vertex is a rational linear image of the input spinor. The displayed recurrence makes this space invariant under multiplication by $2\cos(\pi/m)$. Its degree over the rationals is therefore at most four, by the characteristic polynomial of that multiplication. Yet for $m=36$ the degree is $\varphi(72)/2=12$, by the cyclotomic degree formula and complex conjugation. Thus $T_{\min}(q)>-36K\log\cos(\pi/36)$ for every input. Continuity on the compact input sphere gives a strictly positive uniform margin above this value. Its sharp size remains open.

Two native gate words make the choice of observer explicit. Start at $q=1$ and repeat gate $2$ three times, or repeat gate $30$ three times. Both implement the identity on every spinor since the cube of each trigram rotor is $-1$ on both sides. For the chosen input the signed overlaps of successive original representatives are $+1/2$ at every step for gate $2$ and $-1/2$ at every step for gate $30$. Indeed the left and right trigram signs differ at one bit for the first gate and all three for the second. The initial overlap is the real part of the product of the left rotor and the inverse right rotor. All subsequent overlaps are equal by isometry. Thus the two **projective** routes have identical leg lengths $\pi/3$, identical cumulative endpoint-clock readings after each gate, and opposite lift signs. An arithmetic observer whose only geometric inputs are those cumulative readings obtains the same joint phase law on both routes for any common zero-sampling prescription, including the full conditional Riemann zero spectrum.

An observer given the ordered projective axes can recover the sign without selecting spinor representatives. For a unit representative $q_j$ form the real rank-one projector $P_j=q_jq_j^\mathsf{T}$. On a closed route of $N$ acute legs with $q_N=q_0$,

$$
\operatorname{tr}(P_0P_1\cdots P_{N-1})
=\prod_{j=1}^{N}(q_{j-1}\cdot q_j)
=\sigma\exp(-T/K).
$$

The equality follows by multiplying the rank-one matrices, with $\sigma$ the lift sign and $K>0$. For the two native words the values are $+1/8$ and $-1/8$, respectively. The ordered projectors thus provide a specific additional readout that distinguishes two paths with the same terminal transformation and the same scalar time record.

Under which rules is this sign the **only** distinction between closed projective routes? Consider based polygonal paths with short projective geodesic legs. Allow insertion or deletion of geodesic subdivisions, insertion or deletion of an immediate retracing, and replacement of the two legs of an acute right triangle by its short third side, in either direction. These rules generate precisely homotopy with the endpoints fixed. In one direction every move is a homotopy inside a small lifted hemisphere or a retracing of the same segment.

For the converse, first take any sufficiently small geodesic triangle and lift it into a convex ball on the sphere. Call its longest side $c$ and the other sides $a,b$. At each endpoint of $c$ the angle is acute for a nondegenerate triangle. For example the cosine formula has numerator $\cos a-\cos b\cos c>0$, because $a\leq c<\pi/2$. The perpendicular from the opposite vertex thus meets the interior of $c$ at a foot $h$. Split the two other sides at right corners by inserting $h$ on their respective routes. The resulting detour from $h$ to the opposite vertex and back cancels, leaving the two collinear parts of $c$. This proves the boundary relation for that triangle, in any orientation by reversal and retracing. Degenerate triangles reduce by subdivision and retracing alone. Given an endpoint-fixed homotopy, subdivide its compact parameter square finely enough that the images of the vertices of each small triangle lie together in a convex ball of radius less than $\pi/8$. Include all original boundary vertices and replace each grid edge by its unique short geodesic. Applying the triangle relations across this mesh relates the two boundary paths.

Consequently the classes of based loops here form $\mathbb Z/2$, detected completely by the lift sign. Every group-valued multiplicative loop observation respecting all three moves factors through this sign. The additional rules matter for a physical clock. For instance, at $0<t<\pi/4$ one unsplit leg of length $2t$ costs $-K\log\cos(2t)$, whereas two collinear legs cost $-2K\log\cos t$. Their unequal values for $K>0$ show exactly which extra equivalence loses the previously recorded endpoint-clock cost.

There is a local operator test for replacing the two legs by one. At a junction $[q]$ between distinct projective neighbors $[p],[r]$, take unit representatives. Use $P_p=pp^\mathsf{T}$ and similarly for the others. The discrepancy is the entire matrix

$$
P_pP_qP_r-P_pP_r
=\big((p\cdot q)(q\cdot r)-p\cdot r\big)\,p r^\mathsf{T}.
$$

The coefficient is minus the inner product of the projections of $p,r$ into the tangent space at $q$. Thus for nonzero acute legs the two linear operators are equal exactly when the two geodesic tangents at the junction are orthogonal. In particular an exact right replacement can be made inside any longer ordered product without changing that product. Signs of the chosen representatives have no effect.

If the two leg angles at the endpoints of the junction are $a,b$ and their tangent angle there is $\theta$, the operator norm of the discrepancy is $\sin a\,\sin b\,|\cos\theta|$. It is at most $ab|\cos\theta|$. Multiplying by any preceding or following sequence of orthogonal projectors can only reduce or preserve this norm. If several junction replacements have respective local discrepancies bounded by $\epsilon_j$ at the steps where they are made, telescoping gives total operator error at most $\sum_j\epsilon_j$. This specifies a linear readout for which an individual error cannot be amplified by continuing the route. Inferring a physical identification of the two histories still requires specifying a detector that implements this ordered product.

## Right replacements on native orbits {#ou-native-right-moves}

`ARGUED` Do the endpoints, clock time and lift sign also classify paths if every intermediate preparation must come from a native word and the only allowed moves are exact nondegenerate right replacements? On an open dense set of input spinors there is no such move anywhere in the orbit. This can be certified at the input proportional to $x=(1,3,8,23)$. Translate the middle vertex to $[x]$ by a native rotation. Each neighbor is now $[Ux]$ for one of the $144$ projective bilateral actions. Omit the identity and six skew-symmetric actions, since a skew action gives zero overlap with the middle vertex for every input. For two distinct remaining actions the right-corner condition is the vanishing of the homogeneous polynomial

$$
(x^\mathsf{T}Ux)(x^\mathsf{T}Vx)-(x^\mathsf{T}x)(Ux)^\mathsf{T}Vx .
$$

Changing either action's representative changes at most its sign.

`CERT` At the displayed preparation the $144$ vertices are distinct. Among all $9316$ unordered pairs of the $137$ candidates, the smallest absolute polynomial value after division by $(x^\mathsf{T}x)^2$ is $64/363609$. [Exact native enumeration and gap](https://github.com/the-omega-institute/trureturing-books/pull/4258#issuecomment-7269932970)

Thus each polynomial is nonzero somewhere. The complement of the union of their zero sets is open and dense, with spherical measure one. Repeated outer vertices cannot form a nondegenerate acute right corner either.

For example take $L=(1+i+j+k)/2$ and $J=(1-i+j+k)/2$. Left-multiply the displayed input three times by $L$, or three times by $J$, treating each left multiplication as a native word with one endpoint leg. Both routes end at the negative input spinor. All consecutive lift overlaps are $1/2$ and both clock costs are $3K\log 2$. Their intermediate projective vertices differ. There is no native right move available to start transforming one route into the other. This gives a concrete limit on the classification by scalar time and lift parity when the available preparations are restricted. Allowing arbitrary continuous spinor preparations leads to a separate equivalence question.

## Continuous preparations and retracing excursions {#ou-continuous-right-retracing}

`ARGUED` With continuously selectable spinors, which clock totals and endpoint lifts can the observer actually prepare? Prescribe a start $p$, a terminal lift $r$ of the final projective axis and $K>0$. Write $d=\arccos(p\cdot r)\in[0,\pi]$. Count $N\geq2$ acute legs and allow a wait of zero length. A finite cost $T$ is attainable exactly when

$$
d<N\pi/2,\qquad T\geq-KN\log\cos(d/N).
$$

Indeed the sum of the lifted lengths is at least $d$ and each is less than $\pi/2$. Convexity of $-\log\cos$ gives the cost bound. For sufficiency start with the $N$ equal parts of a shortest lifted geodesic. Hold all vertices fixed except the midpoint of two consecutive parts. If the two outside vertices are distinct, write them as $c\,m\pm s\,v$ with orthonormal $m,v$, $c=\cos(d/N)$ and $s=\sin(d/N)$. A middle vertex $z\,m+\sqrt{1-z^2}\,w$, with $w$ unit and perpendicular to both $m,v$, gives overlap $zc$ on both legs. As $z$ decreases from $1$ towards zero their combined clock cost increases continuously without bound. For $d=0$ choose $m=p$ and any perpendicular $v$ in the same construction. This also handles equal target and initial lifts.

For a single leg the unique permitted cost is $-K\log\cos d$ when $d<\pi/2$. In the regime of arbitrarily small positive $T$ at fixed $d>0$, the least number of legs grows as $Kd^2/(2T)$, since $-N\log\cos(d/N)\sim d^2/(2N)$. Thus a finite instruction budget can rule out proposed lift signs or elapsed times even before any identification of two paths by local replacements is attempted.

Changing the direction of a retracing excursion gives a sharp instruction-budget test of right replacement alone. Fix a lifted start $p$ and an acute length $0<a<\pi/2$. All two-leg paths $p,q,p$ with $p\cdot q=\cos a$ have the same endpoint, positive lift sign and clock cost. With continuously selectable spinors, any two such excursions can be transformed into one another by finite exact right replacements, keeping at most **four** legs at every stage. Three legs never suffice to change $q$. Indeed the original retracing cannot be collapsed at its middle. Splitting the first leg at $x$ and then removing the old middle would require $(p\cdot x)(x\cdot q)=p\cdot q$ and $(x\cdot q)(q\cdot p)=x\cdot p$. Their product relation forces $(x\cdot q)^2=1$. Splitting the return leg gives the same obstruction.

To construct a four-leg switch, write $p=\cos a\,q+\sin a\,u$. In the tangent space at $q$ choose an orthonormal basis $v,w,n$ with $u=(v+w+n)/\sqrt3$. Set $\tan b=\tan a/\sqrt3$, $x=\cos b\,q+\sin b\,v$ and $y=\cos b\,q+\sin b\,w$. The triples $(p,x,q)$ and $(q,y,p)$ have right middles by the cosine product. The triple $(x,q,y)$ has a right middle since $v\perp w$. Reflect $q$ across the span of $p,x,y$ to obtain $r$. Replacing through the successive vertex lists

$$
(p,q,p),\ (p,x,q,p),\ (p,x,q,y,p),\ (p,x,y,p),\ (p,x,r,y,p),\ (p,r,y,p),\ (p,r,p)
$$

uses only right moves, including the reflected copies of the original ones. The four vectors $q,x,y,p$ are independent because $p$ has a nonzero $n$ component. Hence $r\ne q$. The two directions as seen from $p$ are also not antipodal. Such an antipodal reflection would have normal $q-(p\cdot q)p$, whose inner product with $x$ equals $(\cos^2 b-\cos^2 a)/\cos b>0$, although the actual normal is perpendicular to $x$.

The switch therefore changes the direction on the unit tangent sphere at $p$ by some angle $\beta\in(0,\pi)$. Rotating the construction while fixing $p,q$ permits every outgoing direction at that same angle. Two moves of angular size $\beta$ on the direction sphere can reach any separation from zero through $2\min(\beta,\pi-\beta)$, by varying their included angle. Subdivide a great-circle path of directions into sufficiently short parts and apply these pairs of switches successively. This gives the finite construction even for opposite excursion directions. The argument requires access to continuous intermediate preparations. The absence of native right moves for a generic input supplies the contrasting gate restriction above.

A retracing excursion of any prescribed acute length can also be moved across any acute leg using only right replacements. For a leg $p\to x$ of length $b$, choose orthonormal coordinates in $\mathbb R^4=\mathbb R^2\otimes\mathbb R^2$ with $p=u_0\otimes v_0$ and $x=u_1\otimes v_0$, where all four tensor factors below are unit vectors. Choose $u_0\cdot u_1=\cos b$ and $v_0\cdot v_1=\cos c$, with $c$ the one-way excursion length. Put $z=u_0\otimes v_1$ and $r=u_1\otimes v_1$. Both diagonals of the resulting quadrilateral have overlap $\cos b\cos c$. The consecutive corners along either two-leg route between opposite vertices are therefore right. At $x$ first rotate the excursion to $x,r,x$ by the four-leg construction. Then use

$$
(p,x,r,x)\ \longleftrightarrow\ (p,r,x)\ \longleftrightarrow\ (p,z,r,x)\
\longleftrightarrow\ (p,z,x)\ \longleftrightarrow\ (p,z,p,x).
$$

The resulting excursion at $p$ has length $c$ each way. It can be reoriented there, so the construction works for arbitrary initial and final excursion directions. Iterating moves an excursion along an entire route.

This gives an exact classification for concatenations of retracing excursions at a fixed point. Write $L_b$ for any such out-and-back of one-way length $b$. If $\cos d=\cos b\cos c$, then $L_d$ is equivalent to $L_c L_b$. Indeed orient $L_d$ to $p,r,p$ in the same quadrilateral, split both legs through $x$, and move the inner excursion at $x$ back to $p$. Repetition shows that a list of excursions is equivalent to one excursion with cosine equal to the product of the individual cosines. Two nonempty lists are equivalent exactly when their clock costs agree, for $K>0$. More generally, any nonempty positive-leg route followed by its reversal is equivalent to the single excursion with one-way cost equal to the full outward route cost. This follows by moving the innermost excursion to the start and inducting on the number of legs. No free deletion of a positive-time retracing is used in these transformations.

An arbitrary small triangle need not be right. What replaces the missing right-angle relation when retracings remain chargeable? First place $A,H,C$ on a shortest geodesic in that order with $H$ interior and $c=d(A,C)<\pi/2$. Choose a unit spinor $B_*=kH+\sqrt{1-k^2}\,w$, with $w$ orthogonal to the plane of $A,C$, where

$$
k^2=\frac{\cos c}{(A\cdot H)(H\cdot C)} .
$$

The cosine addition formula gives $0<k<1$. Hence $A,B_*,C$ is right at $B_*$ and the two triangles with middle $H$ are right there. The direct path from $A$ to $C$ is equivalent by right replacements to $A,H,B_*,H,C$. It is therefore the collinear subdivision through $H$ with a single movable retracing of total cost $-2K\log k$. This is an explicit realization of the time lost on simply subdividing a geodesic.

Now lift a sufficiently small nondegenerate triangle $A,B,C$, label its longest side $AC$ and drop the perpendicular from $B$ to its interior foot $H$. The broken path $A,B,C$ expands in the same manner to $A,H,B,H,C$. Both paths thus share the same collinear route $A,H,C$, with retracing costs $-2K\log(B\cdot H)$ and $-2K\log k$, respectively. Since retracings can be moved to a common start and merged, the more expensive path is equivalent to the cheaper one with an extra retracing of exactly their cost difference. For equality of costs the two paths are directly equivalent. Degenerate collinear triangles are covered by the first construction and by splitting off any overshoot as a retracing.

One consequence is a classification **after adding the same delay to both paths**. Take two short-leg projective paths with the same endpoints, final lift sign and clock cost. They are homotopic with endpoints fixed. Use the finite small-triangle mesh from the sign argument, which ordinarily uses triangle changes, geodesic subdivisions and retracings. Work formally with clock costs of retracings as movable additions of nonnegative real numbers. Two paths are called related here if some possibly different such additions make them equivalent by pure right replacements. This relation is compatible with concatenation by the sliding rule and is transitive by adding the intermediate delays on both sides. Reverses are inverses for this relation since an edge followed by its reverse is a retracing. The longest-side triangle comparison therefore supplies the mesh relation in every orientation. Collinear subdivisions also follow from the first construction. Thus some delays make the two paths equivalent by pure right replacements. Conservation of the clock and equality of their original costs force those two delays to be equal. Conversely adding an equal delay cannot remove a difference in lift sign or clock cost. The next construction removes the common delay using a sufficiently fine mesh.

The common additional delay can in fact be removed for finite paths with continuously selectable intermediate spinors and no bound on the number of legs. Two paths of short nonzero projective geodesic legs are equivalent under finite exact right replacements if and only if they have the same endpoints, the same terminal lift from a chosen starting lift, and the same accumulated logarithmic cost $T$, with $K>0$. Zero-length waits are treated as repetitions of the same vertex. Necessity follows from the ordered projector identity. When $T=0$ every path consists only of waits.

For sufficiency suppose $T>0$. Lift the two paths to the unit sphere. Choose a point outside both polygonal traces and use stereographic projection from that point. Straight interpolation between their parametrized images and then inverse projection give an endpoint-fixed Lipschitz homotopy. Parametrize each path with rational break times, and choose an arbitrarily fine square grid of side $1/m$ containing all breaks. Replace parameter edges and cell diagonals by the short geodesics between their endpoint images. For some fixed $C$ every such edge has length at most $h=C/m$. Subdivide each original boundary leg according to this grid. Repeated use of the collinear construction expresses the original path, by right moves alone, as that fine boundary row with a single movable retracing whose cost is $T$ minus the row cost.

Sweep the triangulated grid one row at a time, replacing one or two sides of a cell triangle by the complementary sides. During the sweep the current path comprises pieces of two neighboring rows and at most two connecting edges. It has at most $m+2$ legs and its cost is at most $(m+2)F(h)$, where $F(h)=-K\log\cos h$. For each triangle there is a pure right equivalence after appending to its two alternative routes delays of at most $5F(h)$ each. For the longest-side comparison, adjoin the difference of the two excursion costs to the cheaper side and merge its excursions. Both sides then have the same retracing on the same base route. This leaves only their cost difference, at most $2F(h)$. To compare across either other side, prepend or append the reverse of a leg to this established equivalence. The resulting immediate retracing contributes at most another $2F(h)$ and can slide to the common start. Reversal supplies the other orientations. Collinear or repeated vertices use the collinear construction or a single retracing with the same bounds.

Choose $m$ so large that $(m+7)F(C/m)<T$, possible because $F(h)=O(h^2)$. At each grid change the current retracing of cost $T$ minus the current path cost covers the required local addition. Move it to the junction, split off precisely that addition, carry out the pure right equivalence, and merge the remaining delay. The new retracing automatically has cost $T$ minus the new path cost. At the final row reorient its retracing and reverse the boundary-subdivision construction of the target path. All grids and replacements used for this fixed pair are finite. Thus the delay used in the proof is drawn from the original clock budget. This classifies continuous-preparation paths for this specified clock and move rule. The native gate restriction and a physical transport law impose their own conditions.

## Physical arc length at fixed clock time {#ou-physical-speed-at-fixed-time}

`ARGUED` If the same route also obeys a physical arc-speed limit, how quickly can a prescribed clock reading be attained? Specify starting and terminal spinor lifts at spherical distance $d\in[0,\pi]$, a log-clock cost $T>0$ and scale $K>0$. Allow any finite number of continuously selectable acute legs. Write $t=T/K$ and $f(x)=-\log\cos x$. The minimum total lifted arc length is

$$
L_{\min}=
\begin{cases}
d,&d\geq\pi/2,\\
d,&0<d<\pi/2,\quad t\leq f(d),\\
\arccos(2e^{-t}-\cos d),&0\leq d<\pi/2,\quad t>f(d).
\end{cases}
$$

In the first two cases take a length-$d$ geodesic and subdivide it. Sufficiently many equal parts make its cost arbitrarily small. Redistributing length continuously towards one part makes the cost tend to $Kf(d)$ for acute $d$, or diverge as that part approaches $\pi/2$ for $d\geq\pi/2$. One unsplit leg realizes the finite upper endpoint when $d$ is acute.

For the last case consider a proposed total length $L\geq d$ with $L<\pi-d$. Every leg length is at most $a=(L+d)/2$, since the other legs and the shortest segment between the endpoints supply another route between that leg's endpoints. Put $b=(L-d)/2$. Convexity and $f(0)=0$ imply that concentrating a fixed total $L$ into $a,b$ gives the largest sum of leg costs under this cap. Thus $t\leq f(a)+f(b)=-\log[(\cos L+\cos d)/2]$. The equality path follows a great circle past the target for length $a$, then returns for length $b$. As $L$ increases to $\pi-d$ the attainable upper cost tends to infinity. This gives the displayed minimum.

In particular for a closed projective route with positive lift, $L_{\min}=2\arccos(e^{-T/(2K)})$ and an out-and-back realizes it. A negative lift has $L_{\min}=\pi$ at every positive log cost. A separately postulated speed limit $v$ therefore implies an elapsed physical time of at least $L_{\min}/v$, attained when the motion can follow the minimizing path at constant speed $v$ with instantaneous changes at the prescribed junctions.

A finite instruction budget also imposes an upper limit on arc length at fixed clock time. Take $N\geq2$, allow zero-length waits, and prescribe $t=T/K>0$ and lifted endpoint distance $d$. Feasibility requires $d<N\pi/2$ and $t\geq N f(d/N)$ as above. When these conditions hold the complete interval of physical arc lengths is

$$
L_{\min}\ \leq L\leq N\arccos(e^{-t/N}),
$$

with the same $L_{\min}$ as in the unrestricted formula. Indeed, in a length-minimizing geodesic construction, one can start from exactly $N$ equal parts and redistribute length towards one part as above. In the overshoot case two legs suffice, with the other slots available for waits. Thus even the least feasible number of instructions attains the shortest possible physical time at constant speed.

For leg lengths $\theta_j<\pi/2$ of sum $L$, the achievable lifted endpoint distances form precisely the interval from $\max(0,2\max_j\theta_j-L)$ to $\min(\pi,L)$. To prove this, add one leg of length $b$ to a route currently at distance $s$. Rotating its direction gives the whole interval from $|s-b|$ to $\min(s+b,2\pi-s-b)$. The union over a connected interval of $s$ is connected. Its lower endpoint is the distance from $b$ to that interval. For its upper endpoint choose $s$ as close as possible to $\pi-b$, which is above the old lower endpoint since every leg is acute. This gives the stated formula by induction, starting at distance zero.

The inverse cost function $g(x)=\arccos(e^{-x})$ is increasing and concave. Any vector of leg costs summing to $t$ therefore has total length at most $N g(t/N)$. Interpolate the cost vector of a shortest route linearly towards equal costs. Concavity and the fixed total imply that the sum of lengths increases monotonically, while the largest leg length decreases. The interval of achievable endpoint distances can only expand, so the prescribed $d$ remains attainable throughout. At the equal-cost endpoint the upper length bound is realized. This gives all intermediate lengths with the same time and budget.

What does a constant-speed detector learn about a single exact right replacement? Fix the initial and terminal spinor lifts $p,r$ at acute distance $c>0$. Let a right route through $q$ have nonzero leg lengths $a,b$ and total length $L$. If both routes move at the same known speed $v>0$ without waiting, their arrival-time difference is $(L-c)/v$. Their logarithmic costs agree. In the continuous spinor model the complete timing window and the inverse formula are

$$
c<L\leq L_* =2\arccos\sqrt{\cos c},\qquad
\{a,b\}=\left\{\tfrac12(L-D),\tfrac12(L+D)\right\},\qquad
D=\arccos(2\cos c-\cos L).
$$

Indeed $\cos a\cos b=\cos c$, and the product-to-sum identity gives $\cos(a-b)=2\cos c-\cos L$. At fixed $c$, split the log cost continuously between the two legs. The sum of their lengths is greatest at the equal split by strict concavity of the inverse log cost, and approaches $c$ when one leg shrinks. At the upper end the inverse has square-root sensitivity: if $L=L_*-h$ with $h\downarrow0$, then $D\sim\sqrt{2\sin(L_*)h}$. Thus the time measurement resolves the unordered leg lengths with a loss of precision near the equal split.

Even perfect timing leaves the placement of the middle vertex undetermined. Choose an order for $a,b$ and put $u=\cos a$, $w=\cos c$, $z=\cos b$. The orthogonal projection of $q$ onto the span of $p,r$ is the unique vector $q_\parallel$ there with inner products $u,z$. The possible perpendicular components form a circle in the complementary two-plane of radius

$$
\rho=\frac{\sin a\sin b}{\sin c}=\frac{\cos c-\cos L}{\sin c}.
$$

This follows by inverting the Gram matrix of $p,r$ and subtracting $\|q_\parallel\|^2$ from one. Every point on this circle gives a unit $q$ with the required overlaps and an exact right junction. The largest spherical distance between two such middle vertices is $2\arcsin\rho$, attained at opposite points of the circle. Consequently equal endpoints, equal log time and equal constant-speed arrival time can still leave a continuum of intermediate preparations.

Can a Hopf-axis measurement locate the middle spinor left undetermined by the clock? Assume that the order of the two measured leg lengths is known. Write their overlaps as $u=\cos a$ and $z=\cos b$. Suppose the measured direction is the unit imaginary quaternion $n=qi\bar q$. Take any unit representative $e$ on its fiber, so all candidates there have the form $q=e\cos\phi+(ei)\sin\phi$. The measured overlaps give two linear equations with rows $(p\cdot e,p\cdot ei)$ and $(r\cdot e,r\cdot ei)$ and right-hand side $(u,z)$. Their determinant has the frame-independent form

$$
\Delta(n)=\tfrac12\big[(pi)\cdot r+(np)\cdot r\big].
$$

Indeed, with $Jx=xi$ and $L_nx=nx$, the real orthogonal projection onto the fiber plane is $\Pi_n=(I-L_nJ)/2$. Its oriented area form evaluates on $p,r$ as $(J\Pi_np)\cdot r$, giving the formula. When $\Delta(n)\ne0$ the equations determine the unique candidate, and unit norm tests whether the data are consistent. For exact data with $\Delta=0$ the equations cut the unit circle by a line and can give two solutions. Writing $B=\operatorname{Im}(r\bar p)$, the singular directions obey $n\cdot B=-(pi)\cdot r$, a circle or a limiting point on the Hopf sphere.

For an explicit ambiguity take $p=1$, $r=w+s j$ with $w=uz$ and $s=\sqrt{1-w^2}$. Put $C=(z-wu)/s$ and choose $X>0$, $Y=-XC/u$ so that $X^2+Y^2=1-u^2-C^2$. The positive right-hand side is the squared circle radius above. Both $q=u+Xi+Cj+Yk$ and $q'=u-Xi+Cj-Yk$ give the same ordered overlaps and the same Hopf axis. The $j$ component of that axis is $2(XC+uY)=0$ and its other components are unchanged under the paired sign change. A second measured body axis not parallel to $i$ resolves this ambiguity: two such images determine the full proper rotation by quaternion conjugation. Its two lifts have opposite signs, and the prescribed positive first overlap selects one.

A choice of a few body axes gives a guaranteed inversion margin. At the middle spinor $q$ write $p=q(\cos a+U\sin a)$ and $r=q(\cos b+W\sin b)$, with $U,W$ perpendicular unit imaginary quaternions. For a unit body axis $m$ measure $n_m=qm\bar q$ and form the determinant $\Delta_m$ above with $i$ replaced by $m$. Then

$$
\Delta_m=m\cdot D,\qquad D=\cos a\sin b\, W-\cos b\sin a\, U .
$$

Indeed the two terms of the determinant pair $m$ with the imaginary parts of $\bar p r$ and $\bar q(r\bar p)q$. The cross-product terms cancel in their average. In particular $|D|^2=\cos^2a\sin^2b+\cos^2b\sin^2a>0$ on every nondegenerate right junction.

With three orthonormal body axes the largest measured $|\Delta_m|$ is at least $|D|/\sqrt3$. The same margin holds for the four unoriented body diagonals used as native rotor axes, since their mean squared projection is $|D|^2/3$. Both universal factors are sharp. For the coordinate axes take $D$ along a body diagonal, and for the body diagonals take $D$ along a coordinate axis. Such orientations are obtained by rotating $U,W$ together. With the selected Hopf direction known exactly, the norm of the two-row overlap matrix is at most $\sqrt2$ since each row is a projection of a unit endpoint. Errors with Euclidean norm $\eta$ in the two overlaps therefore change the linear solution by at most $\sqrt6\,\eta/|D|$. The determinants used to select the axis can be computed from the endpoints and the measured images $n_m$, without prior knowledge of $q$. This is a conditional error estimate for the overlap readings. Noise in the measured Hopf direction changes the fiber plane as well.

When the axis readings themselves have errors, two candidate middle spinors can be compared without using the timed overlaps. Let $q,q'$ be unit spinors, set $d=\arccos|q\cdot q'|$, and measure the Euclidean discrepancy $\delta_m=|qm\bar q-q'm\bar q'|$ of the image of a unit body axis $m$. For $d>0$ the relative rotation has axis $k$ and angle $2d$, giving

$$
\delta_m=2\sin d\sqrt{1-(k\cdot m)^2}.
$$

For two body axes separated by the unoriented angle $\beta=\arccos|m_1\cdot m_2|>0$, at least one axis makes an unoriented angle of at least $\beta/2$ with $k$. Therefore $\max_j\delta_{m_j}\geq2\sin d\sin(\beta/2)$. The bisector of the closer pair of signed axes attains equality. In particular the conditioning degrades continuously as the two axes approach the same line.

For the three coordinate axes or the four normalized body diagonals the mean over all measured axes obeys

$$
\operatorname{mean}_m\delta_m^2=\tfrac83\sin^2 d.
$$

Their second-moment matrix is $I/3$, which proves this equality for every pair of candidate rotations. If two candidates fit the same noisy data with root-mean-square chord errors at most $\eta$ each, their projective spinor distance satisfies $\sin d\leq\sqrt{3/2}\,\eta$ by the triangle inequality for the stacked readings. This test compares projective orientation; once the orientation has been fitted, a positive overlap with the known initial lift fixes the representative sign.

## Linear readouts of open and closed paths {#ou-linear-right-observers}

`ARGUED` What can a finite-dimensional linear detector preserve under every right replacement? Fix a base axis and consider **closed** routes in the continuous-preparation model. Assume the detector returns a matrix on a fixed complex inner-product space, is invariant under each allowed right replacement, multiplies matrices under concatenation, and returns the identity on a zero-time wait. Assume also that its readings on positive-lift loops tend to the identity as their cost decreases to zero. By the preceding classification its reading depends only on the total cost $t$ and the lift bit $b\in\{0,1\}$. Both bits occur at every $t>0$ by the endpoint reach construction, which allows arbitrarily many legs. The detector has exactly the form

$$
M_b(t)=e^{tA}J^b,\qquad J^2=I,\qquad AJ=JA .
$$

Indeed $S(t)=M_0(t)$ is a continuous matrix semigroup with $S(0)=I$. For completeness, integration of $S(t+s)=S(t)S(s)$ over $0\leq s\leq h$ shows that $S(t)\int_0^h S(s)\,ds$ is differentiable in $t$. The integral is invertible for small $h$ since it is $hI+o(h)$. Thus $S'(t)=S(t)A$ with $A=S'(0)$, giving the exponential. Appending a positive-lift loop shows that $M_1(t)e^{-tA}$ is independent of positive $t$. Putting two negative-lift loops together yields $J^2=I$. Interchanging their order with positive-lift loops gives commutation. Conversely every such pair of matrices defines a multiplicative right-invariant loop detector.

If every reading is a contraction in the apparatus norm, the additional conditions are exactly $A+A^*\leq0$ and $J^*J=I$. Differentiating $\|e^{tA}v\|^2$ at zero gives necessity for $A$, and differentiating along the entire orbit gives sufficiency. The limit $J=\lim_{t\downarrow0}M_1(t)$ is a contraction whose inverse is itself, so it preserves norms. In particular the linear matrix law permits attenuation, norm preservation and amplification under distinct apparatus choices. Even if all eigenvalues of $A$ have negative real parts, a nonnormal generator can amplify some input temporarily when $A+A^*$ has a positive direction.

For an open route the detector may use a different frame at each endpoint. Assign a finite-dimensional fiber to every projective axis. Assume that route maps compose, are unchanged by right replacements, and positive-lift loop maps tend to the identity as their log cost tends to zero at each axis. For a fixed endpoint pair and a choice $\ell$ of terminal lift relative to an initial lift, write $M_\ell(t)$ for the map of a route of cost $t>0$. All such costs are attainable and the map is well defined by path classification. At the terminal axis $y$ the positive-lift loop semigroup is $S_y(s)=e^{sA_y}$. Appending these loops gives $M_\ell(t+s)=e^{sA_y}M_\ell(t)$. Consequently $U_\ell=e^{-tA_y}M_\ell(t)$ is independent of $t$. Its limit interpretation at zero refers to a sequence of routes that can require increasing numbers of legs.

Prepending loops at the initial axis $x$ gives $A_yU_\ell=U_\ell A_x$. Concatenation gives $U_{\ell_2\ell_1}=U_{\ell_2}U_{\ell_1}$ and reversal gives an inverse, since a route followed by its reverse has positive lift at its start. Choose a reference axis and, for each axis $x$, a reference lift path from it to $x$ with zero-time map $G_x$. If $b$ is the lift bit obtained by closing an open path with these reference paths, its full detector map is

$$
G_y e^{tA}J^bG_x^{-1}.
$$

Here $A,J$ are the loop data at the reference axis. Changing the reference paths changes the endpoint frames and the bit consistently. This formula describes open-route readings without requiring a globally continuous choice of lift representatives. If every route map is a contraction in the chosen fiber norms, every zero-time map $U_\ell$ and its inverse are contractions and hence isometries. With these isometric frames the dissipativity and unitary involution conditions from the closed-route test are also sufficient for every open route to be nonexpanding.

What changes if the detector stores a density matrix? In a fixed finite-dimensional quantum memory assume closed routes act by completely positive trace-preserving maps, compose under concatenation and satisfy the same right invariance and positive-lift continuity at zero. Apply the linear classification to the space of matrices. Then $\Phi_b(t)=e^{t\mathcal L}\mathcal J^b$, where $e^{t\mathcal L}$ is a continuous semigroup of quantum channels and $\mathcal J$ is a commuting channel with $\mathcal J^2=I$. Complete positivity and trace preservation pass to its zero-time limit from negative-lift routes. In fact $\mathcal J(\rho)=V\rho V^*$ for a unitary $V$ that can be chosen with $V^2=I$. To see this, write $A_i$ and $B_j$ for Kraus operators of $\mathcal J$ and its inverse channel. Their products $B_jA_i$ form Kraus operators of the identity channel. Its Choi matrix has rank one, so every product is a scalar multiple of the identity. At least one is nonzero, making the corresponding $B_j$ invertible. All the $A_i$ are then proportional to a single matrix and trace preservation gives a unitary conjugation. Squaring the conjugation makes $V^2$ scalar, removable by a phase choice.

This specifies a physical condition for reading the opposite lifts of the gate $2$ and gate $30$ circuits at $q=1$. In a density matrix, conjugation by $-I$ acts trivially. To detect parity in this channel model there must be two eigenspaces of $V$ with relative sign. At a fixed positive time the finite-dimensional exponential is invertible as a linear map, so the output states of the two lift bits differ exactly when $V\rho V^*\ne\rho$. A measurement can distinguish their statistics precisely if it detects the resulting difference. For example $V=\operatorname{diag}(1,-1)$ leaves diagonal states fixed. For the coherent state $(1,1)/\sqrt2$ it gives the orthogonal vector $(1,-1)/\sqrt2$. With identity positive-lift evolution, projection onto the original coherent state distinguishes the two circuits perfectly. Thus the signed phase of a lifted spinor and statistical distinguishability by a quantum detector require a specified relative-phase preparation.

How well can a single normalized quantum memory distinguish the gate $2$ and gate $30$ circuits if the two are equally likely? In the channel model let $\sigma_t=e^{t\mathcal L}(\rho)$ be the positive-lift output, and let $P_\pm=(I\pm V)/2$. Covariance makes the negative-lift output $V\sigma_t V^*$. The best success probability over all two-outcome measurements is

$$
p_{\rm succ}(t)=\tfrac12+\|P_+\sigma_t P_-\|_1 .
$$

Indeed for two equal-prior states the best effect projects onto the positive spectrum of their Hermitian difference. Its gain above random guessing is one quarter of the trace norm of that difference. Here the difference has zero diagonal blocks and off-diagonal blocks $2C$ and $2C^*$ with $C=P_+\sigma_tP_-$. Its singular values therefore sum to $4\|C\|_1$. The unitary lift sign becomes measurable through coherence between its two sectors. [Binary state discrimination, Theorem 3.4](https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf)

Writing $p_\pm=\operatorname{tr}(P_\pm\sigma_t)$ gives $\|C\|_1\leq\sqrt{p_+p_-}$. To see this, factor through $\sqrt{\sigma_t}$ and apply the Hilbert–Schmidt product bound. For a pure output the bound is an equality. The success probability is nonincreasing along the channel semigroup: composing any measurement with an additional channel gives a valid measurement on the earlier states. In particular at a fixed scalar time, changing the prepared coherence or its evolution under the apparatus can change the probability of reading the sign.

A spectrally prepared phase reference gives an explicit quantum comparison of one leg and two. In the spectral readouts that follow, the argument of $F$ is accumulated clock time in the calibrated model, so an arc of dimensionless cost $T/K$ has phase argument $T$. A change of phase gain to $\kappa>0$ replaces $F(T)$ by $F(\kappa T)$. Write $A_{\rm P}=\sum_j p_j a/Z_j$ for the scalar cusp coefficient of the [Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). Take a two-level memory in the equal coherent superposition of the $+1$ and $-1$ eigenspaces of $V=\operatorname{diag}(1,-1)$. Prepare an independent environment with one signed ordinate $\Gamma$ drawn from the conditional RH Poisson law. In a single trial multiply the first component by $e^{it\Gamma}$ at accumulated clock time $t$, and use the same ordinate throughout the route. The joint memory retains the ordinate and composes phases on adjoining legs exactly. After forgetting the environment, the cross-sector coherence is $F(t)/2$, up to the lift sign. At a given total time the probability of distinguishing two equiprobable lift bits optimally is therefore $(1+|F(t)|)/2$. This formula concerns comparison of two routes of opposite lift.

Now compare a direct leg of clock cost $2t$ with two right legs each of cost $t$, with the same terminal lift. Under the shared-ordinate rule their complete reduced density matrices agree. If a fresh independent ordinate is drawn on each leg, the two-leg coherence is instead $F(t)^2/2$, while the direct-leg coherence remains $F(2t)/2$. Equality at **every** positive $t$ is impossible for the full signed arithmetic spectrum. Indeed $|F(2t)|=|F(t)|^2$ for all $t>0$ would imply $|F(2^kt)|=|F(t)|^{2^k}$. Choose a small fixed $s>0$ with $|F(s)|>0$ and put $t=s/2^k$. The paired-ordinate cusp gives $1-|F(t)|\sim(A_{\rm P}/2)t\log(1/t)$, forcing the right side to tend to zero, a contradiction. The shared and redrawn rules thus make distinct route predictions even though both use the same one-draw spectral probabilities. The arithmetic reference supplies an environmental memory assumption in this model.

At fixed total log time $S>0$, a direct acute leg can be refined by exact right replacements into $m$ legs each of cost $S/m$. More generally any positive split $s+u$ is possible: choose two perpendicular directions at a common middle vertex, with leg overlaps $e^{-s/K}$ and $e^{-u/K}$. Their outer overlap is $e^{-(s+u)/K}$. A rotation carries the constructed outer pair onto the prescribed endpoint lifts. Iteration realizes the equal split for any finite $m$.

Keep the balanced two-level readout and let the environment retain one ordinate for each of $k$ equal-time blocks, redrawing independently between blocks. Equal blocks can consist of several consecutive legs. The remaining coherence has magnitude $|F(S/k)|^k/2$. Under the conditional full Poisson spectrum,

$$
\lim_{k\to\infty}\frac{\log\bigl(|F(S/k)|^k\bigr)}{\log k}=-\frac{A_{\rm P}S}{2}.
$$

Indeed $\log|F(x)|\sim-(A_{\rm P}/2)x\log(1/x)$ as $x\downarrow0$. Thus the excess optimal lift discrimination over chance is $k^{-A_{\rm P}S/2+o(1)}/2$ when the number of independent blocks grows. Retaining one ordinate for the whole route instead preserves the exact response $F(S)$ through every refinement. For a fixed finite spectral approximation of mean $\mu$ and finite variance, independent redrawing gives $F(S/k)^k\to e^{i\mu S}$ by the expansion at zero. Refinement and spectral approximation can consequently give different limiting visibility depending on the order in which the two limits are taken.

## Detector dimension for the arithmetic spectrum {#ou-zero-spectrum-clock-memory}

`ARGUED` How much spectral detail can a finite-dimensional norm-preserving clock retain? On positive-lift loops the matrix law reduces to a continuous unitary group for such a detector, since the generator is skew-adjoint. A normalized state $\psi$ therefore has response $\langle\psi,e^{tA}\psi\rangle=\sum_{j=1}^m v_j e^{it\omega_j}$ with $v_j\geq0$ and $\sum_jv_j=1$, where $m$ is at most the detector dimension. Conversely each such finite spectral measure is realized by a diagonal unitary clock.

Under RH take the complete signed Poisson preparation $F(t)=\sum_\gamma w_\gamma e^{it\gamma}$, with positive masses combined at coincident ordinates. It is realized on the Hilbert space of square-summable sequences by diagonal unitary evolution and the state with components $\sqrt{w_\gamma}$. For positive-lift loops with unrestricted positive costs, the exact minimum over normalized detectors of dimension $m$ of the long-time mean squared complex response error is

$$
\inf_G\lim_{H\to\infty}\frac1H\int_0^H|F(t)-G(t)|^2\,dt
=\sum_{j>m}w_j^2+\frac1m\left(\sum_{j>m}w_j\right)^2 ,
$$

where the masses are in nonincreasing order. Different exponential frequencies are orthogonal under the long-time mean. Truncating the absolutely summable series justifies passage to the limit. Thus the error is the sum of squared mass differences on the union of the two supports. For fixed $m$ chosen frequencies, normalization forces the sum of the weight increments on them to equal the omitted mass. Equal increments minimize the squared error and keep the weights nonnegative. Selecting the $m$ largest masses minimizes both the omitted sum and the omitted sum of squares, even when frequencies outside the original support are allowed. The bound is attained by redistributing the omitted mass equally among these $m$ modes. Infinitely many distinct positive-mass ordinates make the bound strictly positive at each finite $m$. This identifies the memory cost for this specified long-time readout and norm.

Does reading the clock only at multiples of a fixed interval $\tau>0$ make a finite detector exact? Combine all masses for which $z=e^{i\tau\gamma}$ is the same, and call the resulting masses $\widetilde w_z$. The measured sequence is $F(n\tau)=\sum_z\widetilde w_z z^n$. The long-time approximation formula above still holds for the discrete mean over $n$, after replacing $w_j$ by the sorted combined masses. Indeed the Cesàro mean of $(z\bar z')^n$ vanishes for distinct phases on the circle. The same equal redistribution of omitted mass yields the optimum. Every choice of finitely many phases on the circle can be realized by a finite unitary clock at this interval.

For the full RH Poisson spectrum the number of occupied phase classes is infinite for **every** $\tau>0$. Otherwise the supported positive ordinates would lie in a finite union of shifted lattices of spacing $2\pi/\tau$. Such a union contains only $O_\tau(H)$ points of height at most $H$, whereas the count of distinct supported positive simple ordinates grows superlinearly. Thus the uniform-time sampling can combine particular ordinates but leaves strictly positive mean squared error at every finite detector dimension. This conclusion assumes all integer samples are available. Any prescribed finite set of readings is a different observation protocol.

## Finite clock records and measurement precision {#ou-finite-clock-resolution}

`ARGUED` For a finite observation window there is an exact dimension test. Let $N\geq1$, $c_k=F(k\tau)$ for $0\leq k\leq N$, and $c_{-k}=\bar c_k$. Form the Hermitian Toeplitz matrix $G=(c_{k-j})_{j,k=0}^N$. In a normalized unitary clock these entries are the inner products of $\psi,U\psi,\ldots,U^N\psi$, so every exact realization has dimension at least $\operatorname{rank}G$. This bound is attained for every positive semidefinite $G$ of this form with $c_0=1$. Take Gram vectors $v_0,\ldots,v_N$ spanning a space of dimension $\operatorname{rank}G$. The shift $v_j\mapsto v_{j+1}$ on the span of the first $N$ vectors preserves all inner products by the Toeplitz rule. It is a well-defined isometry onto the span of the last $N$ vectors and extends to a unitary on the whole span by matching the two orthogonal complements. Its powers give the desired samples on $v_0$. Diagonalizing the unitary supplies real frequencies at the prescribed $\tau$.

For the full conditional RH law this minimum dimension is exactly $N+1$ for every fixed $\tau>0$. Indeed the quadratic form of $G$ at coefficients $a_j$ equals $\sum_z\widetilde w_z|\sum_{j=0}^N a_j z^j|^2$. A nonzero polynomial cannot vanish at all the infinitely many occupied phases. The rank test is quantitative for noisy data. If a normalized clock of dimension at most $N$ approximates each of the $N$ positive-lag samples to complex error at most $\epsilon$, its Gram matrix differs from $G$ by operator norm at most $N\epsilon$, by the absolute row-sum bound. Testing on a unit vector in the kernel of its Gram matrix gives $\epsilon\geq\lambda_{\min}(G)/N$. This separates exact finite-window reproducibility from the measurement precision required to rule out a smaller detector.

The paired-ordinate cusp fixes the precision scale of the rank test. Keep $N\geq1$ fixed, put $n=N+1$, and decrease the sampling interval $\tau$ towards zero. For the full Poisson preparation conditional on RH,

$$
\lambda_{\min}(G)\ \sim\
\frac{A_{\rm P}}{2[1+\cos(\pi/n)]}\,\tau\log(1/\tau).
$$

To derive the coefficient write $D_{jk}=|j-k|$. The short-delay real cusp and the $O(t)$ imaginary part give $G=\mathbf1\mathbf1^*-\alpha D+o(\alpha)$ in operator norm, where $\alpha=(A_{\rm P}/2)\tau\log(1/\tau)$. On the subspace $\sum_j a_j=0$, the quadratic form of $-D$ is $2\sum_{r=1}^{n-1}|s_r|^2$, with $s_r=\sum_{j=0}^{r-1}a_j$. This follows by writing $|j-k|$ as the sum of indicators that a cut between consecutive indices separates $j$ and $k$. The norm $\sum_j|a_j|^2$ equals $\sum_{r=0}^{n-1}|s_{r+1}-s_r|^2$ with $s_0=s_n=0$. The largest Dirichlet difference eigenvalue is $2+2\cos(\pi/n)$, obtained from the sine mode of index $n-1$. The least quotient on the zero-sum space is therefore $1/[1+\cos(\pi/n)]$. The constant direction has unperturbed eigenvalue $n$. In an orthonormal splitting along that direction, the off-diagonal blocks have size $O(\alpha)$, so their Schur-complement contribution to the small eigenvalues is $O(\alpha^2)$. This proves the stated asymptotic. It quantifies how increasingly close clock samples can hide dimension in the presence of measurement error.

There is an exact resolution threshold for removing one clock dimension. Measure the error by the largest absolute change of the $N$ complex positive-lag readings, holding $c_0=1$ fixed. Suppose their Gram matrix $G$ is positive definite. For a column $a=(a_0,\ldots,a_N)$ define $r_k(a)=\sum_{j=0}^{N-k}\bar a_j a_{j+k}$. Then the smallest error at which a normalized detector of dimension at most $N$ can reproduce the changed data is

$$
\epsilon_*=\min_{a\ne0}\frac{a^*Ga}{2\sum_{k=1}^N|r_k(a)|},
$$

omitting columns with a zero denominator. Indeed perturbing lag $k$ by $\delta_k$ changes the quadratic form by $2\Re\sum_{k=1}^N\delta_k r_k(a)$. Each lag can be varied independently within its complex error disk. At radius $\epsilon$ the greatest possible decrease for this column is therefore $2\epsilon\sum_k|r_k(a)|$. Below the displayed radius every admissible matrix is positive definite. The minimum is attained since the columns may be normalized and $G$ is positive definite. For a minimizing column choose the error phase of each lag to attain the maximum decrease. At the threshold every quadratic form remains nonnegative and the chosen one vanishes. The resulting singular Toeplitz matrix is realized by the lower-dimensional unitary detector constructed above.

For instance $N=1$ gives $\epsilon_*=1-|c_1|$. At any $N$, if all positive-lag readings vanish then $G=I$ and $\epsilon_*=1/N$. The lower bound is the row-sum estimate. Changing every positive lag to $-1/N$ produces the singular matrix with the constant vector in its kernel and eigenvalue $1+1/N$ on the orthogonal complement. The threshold is expressed in the measured phase readings and includes the constraint that the competing clock remain physically realizable in the normalized unitary model.

For fixed $N$ the exact rank-loss radius has an explicit short-delay coefficient. Let $H_N$ be the real symmetric $N$ by $N$ matrix whose diagonal entries are $2$, whose two adjacent diagonals have entries $3$, and whose remaining entries are $4$. In the full RH Poisson model,

$$
\epsilon_*\ \sim\ \frac{A_{\rm P}}{\lambda_{\max}(H_N)}\,\tau\log(1/\tau).
$$

In particular the coefficient multiplying $(A_{\rm P}/2)\tau\log(1/\tau)$ is $1$ for $N=1$ and $2/5$ for $N=2$. The complex errors in the positive-lag samples are allowed to vary independently.

To see where this matrix comes from, write $\alpha=(A_{\rm P}/2)\tau\log(1/\tau)$. Divide the variational formula for $\epsilon_*$ by $\alpha$. Any sequence of minimizing unit columns approaches the zero-sum subspace, since the unperturbed quadratic form is $|\sum_j a_j|^2$ and a zero-sum trial column gives an $O(\alpha)$ radius. On unit zero-sum columns the denominator is positive: the first and last nonzero coordinates give a nonzero correlation at their separation. Compactness and the nonnegative constant-direction term therefore give the limiting quotient with numerator $2\sum_{r=1}^N |s_r|^2$, using the prefix sums from the Gram calculation. Any zero-sum column can itself serve as a trial column, giving the reverse inequality.

Put $u_r=|s_r|$ with $u_0=u_{N+1}=0$. Each $|a_j|$ is bounded by $b_j=u_{j+1}+u_j$. The denominator $2\sum_{k=1}^N |r_k(a)|$ is at most $(\sum_j b_j)^2-\sum_j b_j^2=u^\mathsf{T}H_Nu$. Equality holds for every nonnegative $u$ when the prefixes have alternating signs, since then the differences alternate and all terms within each lag have the same sign. The largest Rayleigh quotient of $H_N$ is attained on a nonnegative vector by entrywise positivity. This proves the coefficient and supplies an extremizing short-delay direction. Thus the measurement precision needed to detect a missing oscillator mode can be computed from the number of recorded lags and the paired-ordinate cusp constant.

Can two clock traces, one for each lift sign, come from the same normalized state and the same unitary detector? Write $c_k$ for positive-lift and $g_k$ for negative-lift responses at time $k\tau$, including $g_0$ as a zero-time limit. Use the complex conjugate entries at negative lags and take $c_0=1$. For $0\leq j,k\leq N$ form

$$
G^\pm_{jk}=\tfrac12(c_{k-j}\pm g_{k-j}).
$$

An exact realization of these finite data exists if and only if both matrices are Hermitian positive semidefinite. Its least dimension is $\operatorname{rank}G^++\operatorname{rank}G^-$. Indeed the commuting unitary involution $J$ has two orthogonal eigenspaces. Projecting the initial state onto them gives precisely these two Gram matrices, with masses $(1\pm g_0)/2$. Conversely apply the finite Gram-shift construction within each nonzero sector, with the appropriate state norm, and take the orthogonal direct sum with $J$ equal to $+I$ and $-I$ on the respective sectors. Equal evolution frequencies may occur in both sectors and then count separately towards dimension.

On the full conditional RH distribution, the same argument gives a test for a proposed lift-sensitive long-time response. At each occupied sampled phase $z$ with mass $\widetilde w_z$, the signed spectral coefficient $v_z$ must be real and satisfy $|v_z|\leq\widetilde w_z$. The signed response must have the form $\sum_z v_z z^k$, with no spectral mass elsewhere. These conditions suffice: put masses $(\widetilde w_z+v_z)/2$ and $(\widetilde w_z-v_z)/2$ at that phase in the respective sectors. Necessity follows from the spectral measures of the two orthogonal state components, whose sum is fixed by the positive-lift trace. Thus measuring the negative-lift route tests how the apparatus assigns lift parity to arithmetic modes, a choice additional to RH.

## Phase transport at a right junction {#ou-right-phase-transport}

`ARGUED` Which phase transports preserve every local right replacement? Take smooth unitary parallel transport in a complex line bundle over the projective spinor space, using the unique short geodesic on each leg. The transport from start to finish composes at intermediate vertices, and geometric subdivision and immediate retracing already hold for parallel transport. Agreement of the two-leg transport with the direct transport on every sufficiently small right triangle is equivalent to zero curvature. In a local unitary frame the holonomy around the triangle is the exponential of the integral of the imaginary-valued curvature over a filling disk. If all these holonomies are the identity, the integrals vanish for sufficiently small triangles by continuity. Divide by their areas and shrink right triangles in each tangent two-plane to recover every curvature component. Conversely zero curvature gives trivial holonomy on contractible triangles, so every acute right replacement within a common lifted hemisphere preserves the transport.

For such a flat clock phase the holonomy of a closed route is therefore a character of the two based homotopy classes. Its value on the negative lift is a number $h$ of absolute value one satisfying $h^2=1$, so it is $+1$ or $-1$. Both occur. Take the product connection over the covering spinor sphere and identify $(q,z)$ with $(-q,hz)$. It descends to the desired flat line bundle. At input $q=1$, when $h=-1$, the closed route repeating gate $2$ three times has holonomy $+1$ and the route repeating gate $30$ three times has holonomy $-1$. The two routes built from $L$ and $J$ at the rational preparation above both lift to the antipode, so both have holonomy $h$. On a globally trivial line bundle a flat connection has a global closed connection form. Twice a generator is contractible, so twice the period of this form is zero as a real or imaginary number. Its period vanishes, and only $h=+1$ is then possible. The sign detector thus requires an observer sensitive to the global identification of the phase fiber.

Now compare the two-leg route through a local junction with the direct leg, using an ordinate drawn from the zero spectrum. Choose lifts so that the two leg overlaps adjacent to $q$ are positive. Let their lengths be $a,b>0$, let $e$ be the cosine between the directions from $q$ to its two neighbors, and assume the direct overlap is also positive. The two-leg clock time is $t=-K\log(\cos a\cos b)$ and the direct clock time is $t-\delta$ with

$$
\delta=K\log(1+\tan a\tan b\,e).
$$

Here $K>0$. Prepare a signed ordinate $\Gamma$ from the full Poisson distribution conditional on RH and write $F(s)=\mathbb E e^{is\Gamma}$. If one trial compares the two route phases using the **same** $\Gamma$, its mean cosine loss is $1-\Re F(\delta)$. The comparison cancels exactly at a right junction, even before averaging. For fixed $a,b$ and $e\to0$, the short-delay cusp from the paired zeros gives

$$
1-\Re F(\delta)\sim \tfrac A2 K\tan a\tan b\,|e|\log(1/|e|).
$$

The factor $\tan a\tan b$ ties the arithmetic sensitivity to the actual geometry of the two legs.

If the apparatus independently redraws the ordinate for the direct route, at the same right junction its loss is $1-|F(t)|^2$, strictly positive for $t>0$. Indeed $|F(t)|=1$ would put all positive-mass ordinates on one shifted lattice of spacing $2\pi/t$, contradicting the superlinear count of distinct positive ordinates. For shrinking positive right legs $1-|F(t)|^2\sim A t\log(1/t)$, since $\Im F(t)=O(t)$ in this preparation. The two protocols have identical marginal ordinate distributions. Their different right-junction baselines determine whether the measurement can be interpreted as the loss of a geometric equivalence. A finite ordinate approximation with finite variance instead has shuffled loss $\operatorname{Var}(\Gamma)t^2+o(t^2)$.

## Which ordinate do the two legs share? {#ou-right-spectral-coupling}

`ARGUED` Even when the endpoint clock must be logarithmic, the observer must decide whether to reuse the sampled ordinate on the two legs. For additive calibrated delays $u,v$, a common real ordinate $\Gamma$ gives the exact record identity $e^{iu\Gamma}e^{iv\Gamma}=e^{i(u+v)\Gamma}$. With a fresh independent draw from the same law on each leg, the expected product is $F(u)F(v)$ instead of $F(u+v)$, where $F$ is the characteristic function. If these agree for every $u,v\geq0$, continuity and $F(0)=1$ give $F(t)=e^{-ct+i\mu t}$ for $t\geq0$, with $c\geq0$. Indeed $F(t)=F(t/n)^n$ excludes zeros, and the continuous semigroup law gives an exponential. Conjugation at negative arguments extends this to $e^{-c|t|+i\mu t}$. For $c>0$ the law has the Cauchy density $c/[\pi(c^2+(g-\mu)^2)]$; for $c=0$ it is the point mass at $\mu$. A full Poisson distribution on the signed zeta ordinates is discrete with multiple atoms, so it fails this independent-draw composition test.

The failure on equal short legs has a determined sign and size. For the full RH mixture, the calibrated real cusp and odd derivative give

$$
F(2t)-F(t)^2=A\,t\log 2+o(t),\qquad t\downarrow0.
$$

The coefficient is real and positive. In the real part the singular $t\log(1/t)$ and the linear calibration constant cancel, leaving the logarithm of two. In the imaginary part the two linear terms cancel and the remaining squared increments are $o(t)$. Thus full-spectrum measurement can distinguish the two sampling protocols even when every geometric right-corner time is exactly additive.

Can the phase observations identify the coupling of the two leg ordinates without first assuming they are equal or independent? Suppose the joint law of $(\Gamma_1,\Gamma_2)$ is fixed across settings and supported on the known countable set $S\times S$ of signed zeta ordinates. Use a fixed positive ratio $r$ of calibrated log delays and scan only the common magnitude $t>0$, reading $G_r(t)=\mathbb E e^{it(\Gamma_1+r\Gamma_2)}$. Outside a countable set of ratios the map $(g,h)\mapsto g+rh$ is one-to-one on **ordered** pairs in $S\times S$. Indeed each distinct pair of pairs excludes at most one ratio by a linear equation; when the second entries coincide it excludes none.

At such a ratio the joint mass at $(g,h)$ is the limit of the average of $G_r(t)e^{-it(g+rh)}$ on $[0,T]$ as $T\to\infty$. All other atomic terms average to zero and the weights are summable. Hence $G_r(t)=F((1+r)t)$ for every $t>0$ exactly when the two observations share the same ordinate almost surely with the specified marginal law of $F$. This test uses one generic delay ratio, both quadratures and an arbitrarily long scan. It requires neither an unproved spacing conjecture for zeta zeros nor independence between the legs.

Finite observation has explicit limits. Retain a finite set of ordered pairs containing the target, with omitted probability at most $\eta$. If its other projected frequencies differ from the target by at least $\Delta>0$, the finite-$T$ average has absolute error at most $2/(T\Delta)+\eta$ in that joint mass. An exact resonance invalidates the isolated-pair formula; a small positive separation dictates the needed scan time.

## Resolving a small phase in repeated trials {#ou-native-phase-trials}

`MODEL` To distinguish a shrinking nonzero Hopf phase from the direct return, the number of experimental records depends on when the ordinate is drawn. For an individually prepared route phase $J$, put $\tau=2\lambda|\sin(J/2)|$ and let a binary detector click with conditional probability $p_g(\tau)=\sin^2(g\tau/2)$ at ordinate $g$. The direct return has zero click probability. Under the alternative, declare a detection on the first click and fix a target miss probability $0<\varepsilon<1$.

If each record draws an independent full-Poisson ordinate and makes an independent detector trial, its mean click probability is $[1-\Re F(\tau)]/2\sim(A/4)\tau\log(1/\tau)$ under RH. The least number of records for the target satisfies $N_\varepsilon\sim4\log(1/\varepsilon)/(A\tau\log(1/\tau))$. If instead one ordinate $\Gamma$ is retained for the whole run, make the detector trials independent **conditional on that ordinate**. At $N\tau^2\to c>0$ the miss probability $\mathbb E(1-p_\Gamma(\tau))^N$ tends to $\mathbb E e^{-c\Gamma^2/4}$ by bounded convergence. This last function decreases continuously and strictly from one to zero since the signed zeta ordinates have no mass at zero. Thus $N_\varepsilon\sim c_\varepsilon/\tau^2$, where $c_\varepsilon$ is the unique solution of $\mathbb E e^{-c_\varepsilon\Gamma^2/4}=\varepsilon$.

For the two-gate phase with $\tau\sim\lambda(1+\sqrt5)a^2/4$, these two record counts have orders $1/[a^2\log(1/a)]$ and $a^{-4}$ respectively. They refer to the stated ideal binary detector with no background clicks and the same one-record spectral law. Either protocol uses the geometric phase as an extra clock input.

[Return to the constant-speed timing and parallel transport experiment.](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport)
