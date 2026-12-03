# Rational Component Readouts and Zero Clocks

<a id="mirror-quarter-native-bridge-observation"></a>

**During a fixed travel time, does recording the quadrant component halfway through change the reunion probability?** `MODEL` Lift the [three-mode coherent junction](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-coherent-cut) to a shell on which the bilateral gates execute. Take the 24 signed Hurwitz units as orthogonal quantum basis states, storing station $x$ as $2x$ in the integer register. Let $A$ connect stations whose real inner product vanishes. Its edges stay inside the [three quadrant components](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes). In the six-prime encoding of §38.18, address $1001=7\cdot11\cdot13$ has rotor pair $(\bar H,H)$ and address $30=2\cdot3\cdot5$ gives its inverse. The former acts on the normalized stations by $Vx=\bar Hx\bar H$, with $H=(1+i+j+k)/2$. Intermediate and final rotor products on doubled stations have integral coordinates because the Hurwitz units are closed under multiplication. Since $V^3=I$ and each application advances the component label by one, the 24 sites form eight three-cycles.

Choose a Hamiltonian $\mathsf H=aA+b(V+V^{-1})$ with real $a,b$ and $\hbar=1$. These hopping amplitudes and the detector specify a finite path sum. Start with any state supported in one component. Each class has eight modes. The adjacency $A$ preserves the components and commutes with the isometry $V$, so its evolution leaves component probabilities invariant. Write $B=V+V^{-1}$. Since $B^2=B+2I$, the coefficient of $I$ in $e^{-ibtB}$ is $(e^{-2ibt}+2e^{ibt})/3$, and the coefficients of $V,V^{-1}$ are both $(e^{-2ibt}-e^{ibt})/3$. The three images occupy different components. Each of the other components receives probability $c(t)=4\sin^2(3bt/2)/9$, and the starting component receives $1-2c(t)$, independently of the internal preparation.

`ARGUED` For $b\ne0$ read the component at $T=2\pi/(3|b|)$. With only the terminal detector the return probability is one. Add a projective component measurement at $T/2$ and discard its outcome. The halfway probabilities are $(1,4,4)/9$ in starting-component-first order. Every conditional state is supported in a single component, so the same transition law applies to the second half. The final return probability is $(1^2+4^2+4^2)/81=11/27$, and the others are $8/27$ each. More generally, over any total time $s$, measure after each of $n$ equal intervals, giving $n-1$ intermediate records and one final readout. The final return probability is

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

The single-interval transition matrix has eigenvalue one on constant vectors and $(1+2\cos(3bs/n))/3$ on the zero-sum subspace. At fixed $s$ this gives $1-P_n(s)=2b^2s^2/n+O(n^{-2})$. Observation here means a projective component record. It can preserve coherence among the eight stations within a component. The terminal fraction $11/27$ alone is also compatible with [other mechanisms of coherence loss](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-record-tomography).

<a id="mirror-quarter-native-zero-clock-three-returns"></a>

**Can a single time setting distinguish an intermediate observation from an ordinate redraw?** `MODEL` In the [bilateral gate component experiment](#mirror-quarter-native-bridge-observation), calibrate two equal durations $t$ and hopping amplitude $b=\gamma$. Draw from the width-one signed Poisson zero law independently on each trial and independently of the initial state and component measurement, keeping the preparation mechanism fixed. Write $F(u)=\mathbb E\cos(u\gamma)$, with total weight $2/((1+\gamma^2)Z)$ for each positive ordinate and its negative partner, counting multiplicities. The frozen classical RH declaration places the nontrivial zeros at real part $1/2$. The ordinates are their actual imaginary parts. Using an ordinate as a hopping amplitude is an additional preparation. Record whether the final component equals the initial one. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

Put $f=F(3t),g=F(6t)$. Keeping one draw across both intervals and observing only at the end gives return probability $P_0=(5+4g)/9$. With a projective component measurement halfway through and its result discarded, each interval has transition eigenvalue $\lambda=(1+2\cos(3\gamma t))/3$ on the zero-sum subspace. Retaining the same ordinate gives $P_1=(1+2\mathbb E\lambda^2)/3$. Independently redrawing the second ordinate gives $P_2=(1+2(\mathbb E\lambda)^2)/3$. Consequently
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
The second difference measures spectral correlation across the two projected intervals. The first compares the effect of a component measurement for a retained spectral draw. Its sign depends on the duration.

`CERT` Set $t=\log(2)/3$. Enclose the [first 10142 tabulated positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) within $3\cdot10^{-9}$ of their entries and sum $Z_n=\sum w_\gamma$, $S_n(u)=\sum w_\gamma\cos(u\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. At each of the two arguments the omitted numerator has magnitude at most $0.04614-\inf Z_n$. Divide the resulting numerator intervals by $Z\in[\inf Z_n,0.04614]$ and substitute in the return probabilities to obtain
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
At this one time setting, every pair of population return intervals is separated by more than $0.09198$. If the observed frequency differs from its true probability by less than $0.0459$, choosing the nearest interval identifies the preparation. Under ideal projection and independent repetitions, 880 return bits suffice for error probability below $5\%$, since $2\exp(-2\cdot880\cdot0.0459^2)<0.05$. This is a sufficient sample budget. [Complete spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="mirror-quarter-bridge-mixture-two-times"></a>

**How can terminal-component returns estimate the fractions of all three preparations?** `MODEL` In each trial choose one of the [three preparations](#mirror-quarter-native-zero-clock-three-returns) with fixed probabilities $(w_0,w_1,w_2)$. In order these are terminal observation with a retained ordinate, midpoint projection with retention, and midpoint projection with a redraw. Use the same fractions at both durations and the preceding conditional calibrations for spectral draws and projections. For half-duration $t_q=\log(q)/3$ put $f=F(\log q),g=F(\log(q^2))$. The three pure terminal return rates are
$$
 P_{0q}=(5+4g)/9,\quad P_{1q}=(15+8f+4g)/27,\quad P_{2q}=(9+2(1+2f)^2)/27 .
$$
At one duration the reading leaves a free direction in the interior of the two-dimensional weight simplex. At two durations set $a_q=P_{0q}-P_{2q}$, $b_q=P_{1q}-P_{2q}$ and subtract the redraw reference from each measured return rate $y_q$ to obtain $z_q=y_q-P_{2q}$. Write the two rows $(a_q,b_q)$ as $(a,b),(c,d)$ and the corresponding centered readings as $z,z'$. For $D=ad-bc\ne0$ the inverse is
$$
 \widehat w_0=(dz-bz')/D,\quad \widehat w_1=(az'-cz)/D,\quad
 \widehat w_2=1-\widehat w_0-\widehat w_1.
$$
With exact spectral calibration and absolute error at most $\delta$ in each return rate, every weight has error at most $K\delta$. The exact maximum-norm gain of this linear error map is $K=\max\{|d|+|b|,|c|+|a|,|c-d|+|a-b|\}/|D|$, including the third weight obtained by normalization.

`CERT` Fix the first setting at $q=2$. For the complete width-one spectrum, choosing $q=3$ for the second row gives $-0.00772<D<-0.00296$ and $54.24<K<150.04$. Choosing $q=121=11^2$ gives second-row pure return rates in $(0.47437,0.48007)$, $(0.59452,0.60031)$ and $(0.48814,0.49382)$, respectively, with $0.02074<D<0.02402$ and $K<10.88$. Both settings independently sample the same mechanism mixture. The first duration separates the three pure mechanisms, and the second supplies the extra row needed to identify their fractions.

For replication, use the first 10142 positive heights with radius $3\cdot10^{-9}$ in the cosine numerators of $F$ and apply the preceding omitted-mass bound to each numerator. Evaluate $a_q=(4+12g-8f-8f^2)/27$, $b_q=(4+4g-8f^2)/27$ and $a_q-b_q=8(g-f)/27$ directly before enclosing the determinant and $K$. If only this prefix normalized on itself is used to calibrate the $(2,121)$ templates, its inverse gain is below $9.765$. Enclosing the differences between all six prefix and full-spectrum pure probabilities gives an absolute discrepancy below $0.00331$ for each. Nonnegative mixing carries that same bound to each return rate. Using the prefix inverse on full-spectrum data therefore gives weight errors at most $9.765(\delta+0.00331)$. The first term accounts for measurement error and the second for the finite calibration table. [Height table and full-spectrum tail bound](#mirror-quarter-native-zero-clock-three-returns)

<a id="mirror-native-bridge-signed-revival"></a>

**Can the endpoint distinguish two evolutions that agree on every sequence of component records?** `MODEL` Compare two actions on the [24 signed stations](#mirror-quarter-native-bridge-observation). The bilateral gate $Vx=\bar Hx\bar H$ satisfies $V^3=I$. Left multiplication $Sx=Hx$ satisfies $S^3=P$, where $P|x\rangle=|-x\rangle$ interchanges antipodes. Both advance the component label by one. For $Z=V,S$ choose the Hamiltonian $aA+b(Z+Z^{-1})$. Start within one component and initially allow only projective component readings.

`ARGUED` The antipode $P$ commutes with the component projections and both evolutions. On its even subspace, $S$ satisfies the same three-cycle identity as $V$. On the odd subspace, use $-S$, whose cube is again $I$, reversing the sign of the coupling $b$. Each component probability depends on $\sin^2(3bt/2)$ and component detection makes the cross terms between parity sectors vanish from the probabilities. Conditional on any recorded label the new state is again supported in one component. Thus the two evolutions agree on the joint distribution of component records at every prescribed sequence of reading times.

Now resolve the signed station at the endpoint. Take $a=0$, $b>0$, and evolve coherently for $\tau=2\pi/(3b)$. Set $\Pi_\pm=(I\pm P)/2$ and $\omega=e^{2\pi i/3}$. The bilateral gate evolves as $\omega I$, whereas left multiplication evolves as $\omega\Pi_++\bar\omega\Pi_-$. With input $|1\rangle$ the probability at $|-1\rangle$ is zero in the former experiment and $|\omega-\bar\omega|^2/4=3/4$ in the latter. The optimal one-use error with equal priors is $(2-\sqrt3)/4$. Indeed, the least possible absolute output overlap is $1/2$, attained by equal weights in the parity sectors, followed by the binary pure-state Helstrom measurement.

Two parallel uses can distinguish the evolutions perfectly. Write $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$ and prepare $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$. Both probes are localized in the same initial component. Up to a common phase, the relative phases on the three terms are $1,\omega,\omega^2$, so the output states are orthogonal. This test preserves coherence between antipodes and uses a joint terminal measurement.

<a id="mirror-quarter-zero-clock-frequent-observation"></a>

**With increasingly frequent component readings at fixed duration, do both zero clocks return to the starting component?** `MODEL` Use the [bilateral gate and zero clock](#mirror-quarter-native-zero-clock-three-returns) for a total duration $s\ne0$. Divide it into $n$ equal intervals and projectively read the component after each. Assign each positive ordinate and its negative partner combined probability $2/[Z(1+\gamma^2)]$, counting multiplicity, with $Z$ the sum of the unnormalized pair weights. Write $\lambda(x)=(1+2\cos x)/3$. For a given ordinate the transition matrix has eigenvalue $\lambda(3s\gamma/n)$ on the zero-sum subspace. Retaining one draw throughout and drawing independently on each interval give respective return probabilities

$$
P_{\rm keep}=\tfrac13+\tfrac23\mathbb E[\lambda(3s\gamma/n)^n],\qquad
P_{\rm draw}=\tfrac13+\tfrac23[\mathbb E\lambda(3s\gamma/n)]^n.
$$

`ARGUED` For the complete spectrum, retaining the ordinate gives $P_{\rm keep}\to1$, while independent redraws give $P_{\rm draw}\to1/3$. At fixed $s$ the rates are
$$
1-P_{\rm keep}\sim\frac{|s|}{Z\sqrt{3\pi}}\frac{\log n}{\sqrt n},
\qquad P_{\rm draw}-\tfrac13=n^{-|s|/Z+o(1)}.
$$

For the first formula set $L=\sqrt n$. The [positive ordinate count](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $N(T)\sim T\log T/(2\pi)$. On compact intervals $0<\varepsilon\le y\le R$, the measures $(L/\log L)\Pr(|\gamma|/L\in dy)$ converge weakly to $dy/(\pi Z y^2)$. At $y=|\gamma|/L$ the kernel $1-\lambda(3sy/L)^n$ converges locally uniformly to $1-e^{-3s^2y^2}$. The difference-of-powers identity and $|\lambda|\le1$ bound it globally by $\min(2,3s^2y^2)$. Partial summation with the same count bounds its two scaled tails by $O_s(\varepsilon)$ and $O((1+\log R)/R)$ respectively. Passing to the limit and using $\int_0^\infty(1-e^{-3s^2y^2})\,dy/y^2=|s|\sqrt{3\pi}$ gives the first rate. For independent draws, the same count applied to the central cosine kernel gives $1-\mathbb E\cos(u\gamma)\sim |u|\log(1/|u|)/(2Z)$, using $\int_0^\infty(1-\cos y)\,dy/y^2=\pi/2$. Substitute $u=3s/n$ and take the $n$th power. The measurement protocol is common to both experiments. Their different limits arise from the correlation of the ordinate across intervals.

<a id="mirror-quarter-zero-clock-memory-scale"></a>

**As readings become more frequent, for how many intervals must the clock retain one zero draw to leave a trace at reunion?** `MODEL` Keep the [component detector at every interval](#mirror-quarter-zero-clock-frequent-observation), the complete paired spectrum, and the fixed nonzero total duration $s$. Use one ordinate for each block of $k$ intervals, independently redrawing between blocks, with $k\mid n$. Put $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$. Multiplication of the $n/k$ block transfer matrices on the zero-sum subspace gives return probability $(1+2\theta_{n,k}^{\,n/k})/3$.

`ARGUED` Write $C_s=|s|\sqrt{3/\pi}/Z$. When $k/(\log n)^2$ tends to zero, a positive finite $v$, or infinity, the return probability tends respectively to
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
At a common observation frequency and total travel time, changing how many intervals share the sampled ordinate suffices to produce these three limits.

For $k\to\infty$ take $L=n/\sqrt k$. Writing the ordinate as $Ly$ gives single-block kernel $1-\lambda(3sy/\sqrt k)^k$. It converges locally uniformly to $1-e^{-3s^2y^2}$ and is bounded by $\min(2,3s^2y^2)$. The scaled count and tail bounds in the preceding experiment give $1-\theta_{n,k}\sim C_s\log(L)/L$. This deficit tends to zero. Raising the eigenvalue to the $n/k$ power gives leading logarithm $-C_s\log(n/\sqrt k)/\sqrt k$. At the critical scale $\log(n/\sqrt k)\sim\log n$. For fixed $k=K$, let $S_K$ be the sum of $K$ independent uniform draws from $\{-1,0,1\}$. Then $\lambda(x)^K=\mathbb E\cos(xS_K)$. Substituting the central cosine cusp gives $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$. Since $\mathbb E|S_K|>0$, bounded block lengths also yield the first limit.

<a id="mirror-quarter-zero-clock-height-scale"></a>

**Why can an independently redrawn finite zero table and the full spectrum give different return probabilities?** `MODEL` In the [frequent component detector](#mirror-quarter-zero-clock-frequent-observation), draw independently on every interval from the pairs with $0<\gamma\le H$, normalizing by their own weight sum $Z_H$. Denote this expectation by $\mathbb E_H$ and put $m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$. The terminal return probability is $(1+2m_{n,H}^{\,n})/3$ at fixed total duration $s\ne0$.

`ARGUED` Increase both the number of readings $n$ and the height cutoff $H$. If $H\log H/n\to v$ for $0\le v\le\infty$, then
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
The exponential factor vanishes at the infinite endpoint. The critical height is of order $n/\log n$. Holding a nonempty catalogue fixed gives return probability tending to one.

Indeed, $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$ gives $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$. When $H=o(n)$, the quadratic cosine expansion is uniform over the catalogue, so $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$. This proves the finite-$v$ limits. If $H\log H/n\to\infty$, keep only nonnegative losses at heights below $h=\min(H,n/\sqrt{\log n})$. Here $h=o(n)$ and $h\log h/n\to\infty$, so this contribution alone forces $n(1-m_{n,H})\to\infty$. Also $m_{n,H}\to1$ by first keeping a fixed low-frequency catalogue and bounding the full spectral tail above it. Hence $m_{n,H}^{\,n}\to0$. The calculation assumes an independent redraw after every component projection and makes detector bandwidth and observation frequency separately adjustable in the experiment.

<a id="mirror-quarter-class-finite-resolution"></a>

**Can an angular reading of finite precision resolve the three rational quadrant components?** `ARGUED` Calibrate angles from $p=1$. In the [rational quadrant graph](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components), $K$ consists of stations with odd reduced common denominator. Each of the other two classes has denominator $2\bmod4$. Suppose the endpoint height is at most $B\ge2$, and let $T$ be the largest integer at most $B$ equal to two modulo four. The least angular distance from $1$ to either other component is exactly
$$
\arccos(1-1/T).
$$
Indeed, for any such endpoint $q=(a,x,y,z)/D$ one has $a\le D-1$, hence $\langle1,q\rangle\le1-1/T$. For each $D\equiv2\bmod4$, the number $2D-1\equiv3\bmod8$ is the sum of three odd squares. Use these three coordinates in $q=(D-1,x,y,z)/D$. Its norm is one and the first coordinate guarantees the reduced denominator. Quaternion conjugation interchanges the two nontrivial classes while preserving the scalar part. Taking $D=T$ proves attainment in each class. At $B=14$, for instance, $(13,5,1,1)/14$ and its conjugate attain the bound. [Formal proof of the three-square representation](https://isa-afp.org/entries/Three_Squares.html)

Without a denominator bound the exact discrete label cannot be read by a continuous function of direction. In the stereographic chart $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$ use rational triples $t=(2u,2v,2w)/m$ with odd positive $m$. Their images have odd common denominator. Such triples are dense in $\mathbb R^3$, so $K$ is dense in the real unit sphere. Left multiplication by $H$ or $H^2$ makes each other component dense as well. A real scalar that is constant on every rational quadrant edge and extends continuously to the real sphere is constant on a dense component, hence everywhere. An experiment comparing two uncertain directions must also account for the angular errors on both readings.

<a id="mirror-quarter-class-two-station-distance"></a>

**When both rational stations can move, how close can two different quadrant components come?** `ARGUED` Write $C_0=K,C_1=HK,C_2=H^2K$. Fix $j\ne k$ and prescribe odd parts $d,e$ for the two common denominators. The denominator equals its odd part in $C_0$ and twice its odd part in $C_1,C_2$. For $p\in C_j,q\in C_k$ the least squared chord is exactly $1/(de)$. Indeed, $r=\bar p q$ has nontrivial class, so its reduced denominator has precisely one factor of two and its odd part divides $de$. Thus $\operatorname{Re}r<1$ and $1-\operatorname{Re}r\ge1/(2de)$. The squared chord is twice this difference.

For attainment put $M=2de$ and choose odd $x,y,z$ with $x^2+y^2+z^2=2M-1$ as in the [fixed-station construction](#mirror-quarter-class-finite-resolution). Use $r=(M-1,x,y,z)/M$, conjugating if necessary to put it in $C_{k-j}$ with subscripts modulo three. In the Hurwitz order $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ the quaternion $\alpha=de\,r$ has norm $N(\alpha)=(de)^2$. Every odd prime $\ell\mid de$ fails to divide $\alpha$ because its doubled scalar coordinate $M-1$ is coprime to $\ell$.

We can write $\alpha=\beta\delta$ in $R$ with $N(\beta)=d^2$ and $N(\delta)=e^2$. To see this, the order admits Euclidean division for its norm. Rounding four quotient coordinates to integers leaves squared error at most one, and equality means that the quotient itself lies on the half-integer lattice and can be taken exactly. For $\ell\mid N(a)$ with $a\notin\ell R$, the right ideal $aR+\ell R=gR$ gives a common left divisor with $N(g)\mid\ell^2$. If $N(g)=1$, a relation $au+\ell v=1$ contradicts reduction of its norms modulo $\ell$. If $N(g)=\ell^2$, then $\ell$ is $g$ times a unit and $a\in\ell R$. Hence $N(g)=\ell$. Strip a left divisor for each prime factor of $d^2$ with multiplicity. Divisibility of a remaining factor by the central $\ell$ would imply divisibility of $\alpha$. This also handles common prime factors of $d$ and $e$.

Take $p_0=\bar\beta/d$ and $q_0=\delta/e$. Their relative element is $r$. Left multiplication by the same power of $H$ puts the endpoints into $C_j,C_k$. The odd parts of their heights divide $d,e$ respectively. The reduced relative scalar $(M-1)/M$ forces both divisibilities to be equalities. This proves attainment with precisely the prescribed heights.

If both heights are at most $B\ge2$, let $O$ be the greatest odd integer at most $B$ and $T$ the greatest integer at most $B$ equal to two modulo four. The minimum chord from $C_0$ to either other class is $\sqrt{2/(OT)}$, and between the two nontrivial classes it is $2/T$. At $B=14$, for example, $(12,5,0,0)/13$ and $(13,5,1,1)/14$ have squared chord $1/91$. Reversing the third coordinate of the latter station gives two height-14 stations with squared chord $1/49$. With both stations free, the minimum distance decreases on the scale $1/B$. The fixed calibration at $1$ instead has scale $1/\sqrt B$.

<a id="mirror-quarter-zero-clock-joint-resolution"></a>

**Both a narrower spectrum and reusing an ordinate across intervals can raise the return rate. How can frequent component observations distinguish them?** `MODEL` Vary the [detector height](#mirror-quarter-zero-clock-height-scale) and the [number of intervals sharing an ordinate](#mirror-quarter-zero-clock-memory-scale) together. Divide the total duration $s$ into $n$ intervals. Read the component after each interval, drawing independently from the spectrum through height $H$ once per block of $k$ intervals, with $k\mid n$. Consider $k\sim v(\log n)^2$ and $H\sim c\,n/\log n$ for positive finite $c,v$. For limiting return probability $P(s)$ the negative logarithm of the contrast is
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` In the block calculation put $L=n/\sqrt k$ and truncate at $y=H/L\to c\sqrt v$. The limiting scaled zero count has a continuous density, so the cutoff carries no atom, and $Z_H\to Z$. The single-block loss is asymptotic to $(\log L/L)I_s(c\sqrt v)/(\pi Z)$. Multiplying by $n/k$ gives the formula. At fixed $v$, letting $c$ increase without bound yields integral $|s|\sqrt{3\pi}$. At fixed $c$, letting $v\downarrow0$ gives $D(s)\to3cs^2/(\pi Z)$, recovering the two individual limits.

With known $Z$, two distinct nonzero absolute durations determine $c,v$. Take $0<s_1<s_2$ and measure $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$ at $b=c\sqrt v$. For $a_i=3s_i^2$, the function $(1-e^{-a_2z})/(1-e^{-a_1z})$ decreases strictly for $z>0$ since its logarithmic derivative is $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$. The ratio of integrals is a positive weighted average of the integrand ratio on $(0,b)$. It decreases strictly in $b$, with endpoint values $(s_2/s_1)^2$ and $s_2/s_1$. An interior measured ratio therefore fixes $b$ uniquely. Recover $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$ and then $c=b/\sqrt v$. This inversion uses calibrated limiting return probabilities.

<a id="mirror-quarter-zero-clock-calibration-corners"></a>

**With unknown visibility, which prime-power readings distinguish what happened halfway?** `MODEL` Assign weights $w_0,w_1,w_2$ summing to one to the [three zero-clock preparations](#mirror-quarter-native-zero-clock-three-returns) in the order coherent retention, midpoint measurement with retention, and midpoint measurement with redraw. Scan $x=3t$, where $t$ is the duration of either half. The instrument reports $Y(x)=V\sum_iw_iP_i(x)+g(x)$ with fixed unknown visibility $V>0$ and continuously differentiable background $g$. Write $\Delta(x)$ for its right derivative minus its left derivative. At $x=\log m$ the explicit formula gives a jump $J_m=\Lambda(m)/(Z\sqrt m)$ for $F'$. [Full-spectrum prime-power slopes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $C_i=Vw_i$ and $L=\log2$. At $L/2$ only $F(2x)$ has a corner. At $\log p$ for $p=2,4$, the slopes of $F(x)$ and $F(2x)$ jump by $J_p$ and $2J_{p^2}$ respectively. The background derivative is continuous. Hence
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
Subtracting the two $B$ readings yields $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$. Back-substitution gives $C_1=B_2-[1+2F(L)]C_2$, $C_0=(A-C_1)/3$, $V=\sum_i C_i$, and $w_i=C_i/V$. The calibrated bounds give $0.31648<F(2L)-F(L)<0.34252$. The inversion includes mixtures with a vanishing weight. If $V$ is known, the first two scan positions suffice and $C_2=(3V-A-2B_2)/(1-4F(L))$. [Paired-zero cosine enclosures](#mirror-quarter-native-zero-clock-three-returns)

Every fixed finite zero catalogue gives a smooth cosine polynomial. These jumps belong to the full-spectrum population curve. When estimating a corner by a centered difference at half-width $h$, absolute errors $\epsilon$ in the sampled values contribute at most $4\epsilon/h$. Bounding the remaining bias also requires one-sided curvature bounds and control of how much the background derivative varies across the window.

<a id="mirror-quarter-class-local-resolution"></a>

**Can restricting the apparatus to a particular neighborhood of real directions improve its worst intercomponent separation?** `ARGUED` Fix a nonempty open set $U$ on the real station sphere. Require both endpoints to lie in $U$, with common height cap $B$. The leading constant of the [global minimum chord](#mirror-quarter-class-two-station-distance) remains attainable in this window. The local minimum between $C_0$ and either nontrivial class is $\sqrt2/B+O_U(B^{-3/2})$. Between the two nontrivial classes it is $2/B+O_U(B^{-3/2})$.

For positive odd $n$ put $D=(n^2+1)/2$ and take
$$
p=(D-1,n,0,0)/D,\qquad q_\pm=(D,n,\pm1,1)/(D+1).
$$
The three points occupy the three classes and approach $1$. Lift a primitive station $A/E$ to $X=(E,A)$. The bilinear form $\ell(X,Y)=E_XE_Y-A_X\cdot A_Y$ gives squared chord $2\ell(X,Y)/(E_XE_Y)$. The pairings from $p$ to either other station equal one, and the pairing between the remaining stations equals two.

Choose a rational direction in $U$ with primitive lift $u$. Write $P=(1,1,0,0,0)$ for the reference lift. If the direction of $P$ already lies in $U$, use the three points directly. Otherwise choose a nonzero integral $w=(0,\mathbf w)$ with $\ell(w,u)=0$ and put $d=-\ell(w,w)>0$. For $m\in4\mathbb Z$ set
$$
S_m X=X+m[\ell(X,u)w-\ell(X,w)u]+\tfrac12m^2d\,\ell(X,u)u .
$$
This is the reflection in $w$ followed by the reflection in $w+(md/2)u$ for the bilinear form, so it preserves $\ell$. Both $S_m$ and its inverse $S_{-m}$ are integral and congruent to the identity modulo four. They preserve primitivity, component residues, and the future null cone. Since $\ell(P,u)>0$, the direction of $S_mP$ approaches that of $u$ as $m\to\infty$. Fix an $m$ putting this direction in $U$.

Apply this one map to the three lifts. The three resulting directions all approach the direction of $S_mP$. Their heights have the same positive leading term $a n^2$ with errors $O_U(n)$. Thus for every sufficiently large $B$ one can choose an odd $n$ with all heights in $[B-O_U(\sqrt B),B]$. The pairings remain one, one and two. Substitution in the chord formula yields the claimed upper bound, and the global minimum gives the lower bound. The window is fixed here. The heights needed for the error estimate can depend on that window.
