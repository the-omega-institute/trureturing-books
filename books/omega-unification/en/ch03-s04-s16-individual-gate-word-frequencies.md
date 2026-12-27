# D.8 Frequencies of Individual 64-Gate Words

## Sharp-cutoff zero-ordinate sampling {#ou-six-prime-individual-gate-words}

`ARGUED` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Use the zero distribution $\mu$ of the six-prime gate-word law, counting nontrivial zeros on the critical line with analytic multiplicity. Let $E$ be the event for one prescribed complete 64-gate word of length $d$. In each coordinate the $d$ cosine signs select one interval of length $2^{-d}$ in the folded coordinate $u=2\operatorname{dist}(x,\mathbb Z)$. On the circle this gives two reflected arcs, each of length $a=2^{-d-1}$, with cosine ties assigned to the nonnegative sign. If the reflected arcs meet at a folding point that belongs to the event, assign it to one arc. Thus $E$ is the union of at most $2^6$ axis-aligned boxes with disjoint endpoint assignments, each of side length $a$ in all six coordinates. Its Haar mass is $64^{-d}$.

Let $K$ be the six-dimensional product kernel used in the gate-word law, with bandwidth $H\asymp\log T$. [Earlier gate-word smoothing estimate](ch03-s04-poisson-preparations-and-clock-readouts.md). The density of $\mu*K$ is uniformly $1+O(1/\log T)$. A shift $Z$ drawn from $K$ has a fixed positive probability of $\|Z\|_\infty\le H^{-1}$. On this event any box $B$ of side lengths $b_1,\ldots,b_6$ shifts into its enlargement by $H^{-1}$ in each coordinate. Consequently

$$
\mu(B)\ \ll\ \prod_{j=1}^6(b_j+H^{-1}).
$$

Take one box $Q$ of $E$ and fix the displacement $Z=z$. Shift one coordinate at a time. At the $i$th step, membership can change only in two end strips of width at most $2\|z_i\|$. The other five tests are intervals of length $a$ in the original coordinates, some translated. Closed strips cover the endpoints as well. The box bound and $\mathbb E\|Z_i\|\ll H^{-1}$ therefore give

$$
\left|\mu(Q)-(\mu*K)(Q)\right|
 \ll H^{-1}(a+H^{-1})^5.
$$

When $\log T\ge C2^d$, we have $a\gtrsim H^{-1}$, so the bound is $O(a^5/H)$. Integrating the smoothed density gives $a^6(1+O(1/\log T))$ for the box. Summing over at most $2^6$ boxes gives the word frequency, counted with analytic multiplicity,

$$
\mu(E)=64^{-d}\bigl(1+O(2^d/\log T)\bigr).
$$

The constant is uniform in the word and depth. A sufficiently large fixed $C$ gives every full word mass at least $64^{-d}/2$. Applying the box estimate to the middle half of each folded interval gives core mass $2^{-6}64^{-d}(1+O(2^d/\log T))$. A larger constant $C$ makes this at least $2^{-7}64^{-d}$. Each folding map is $2$-Lipschitz, so this part of the event preserves the entire word under coordinate phase errors smaller than $2^{-d-3}$. Individual zero multiplicity is $O(\log T)$, hence the stable part for each word contains at least $cT64^{-d}$ distinct ordinates. If a word needs at most $R$ repeated preparations, $T\ge C'R64^d$ is an additional sufficient condition. [Zero counting and the multiplicity bound](ch03-riemann-zeros-fejer-and-landau.md)

<a id="ou-agreement-finite-walsh-moment"></a><a id="proof-ou-agreement-finite-walsh-moment"></a><a id="ou-agreement-finite-cell-recovery"></a><a id="proof-ou-agreement-finite-cell-recovery"></a><a id="ou-agreement-tensor-inverse-gain"></a><a id="proof-ou-agreement-tensor-inverse-gain"></a>

To study which gates tend to share an ordinate, repeat the sampling of word pairs. With the prime labels attached and an injective calibrated channel, the population law of the agreement records determines the law of the reuse mask. If only the count for each pair is retained, the identifiable statistics of the reuse count depend on the individual flip rates. [Inferring height reuse from agreement records](appendix-d-agreement-counts-and-height-reuse.md) derives the finite-cutoff moments, the limiting inverse gain and the gate calibration.

One application is to count words whose final fixed coordinate varies with height and is independent of a common unknown right phase. In the critical-line preparation, read the laboratory $i$ coordinate of the final $H_i$ vector. The combined right rotor must send the effective input axis to $\pm i$, and the combined left rotor must select $\pm j$ or $\pm k$ as the output axis. A body-diagonal rotor induces either direction of a three-cycle on the unsigned axes, each with probability $1/2$ under the uniform word law. After $d$ steps, either side returns to the unsigned $i$ axis with probability $r_d=1/3+(2/3)(-1/2)^d$. Independence of the two sides gives a fraction $r_d(1-r_d)$ of useful words. It is zero at depth one, reaches its unique maximum $1/4$ at depth two, and tends to $2/9$. Summing the uniform relative word estimate above over this word class gives zero-ordinate frequency $r_d(1-r_d)(1+O(2^d/\log T))$ in the same range of $T,d$. [Axis criterion and word count](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7287945755)

`ARGUED` How many gates does the fixed laboratory $i$ coordinate need to resolve height if the two routes must also finish together? Fix $s>0$ and prepare $m=q_h e^{i\alpha}$ and $n=mi$, where $q_h=(s+hi+sj+hk)/\sqrt{2(s^2+h^2)}$. The routes start together and execute the same fixed word, traversing shortest great-circle arcs on the signed unit sphere at a common positive speed. Each route starts its next leg as soon as the preceding one ends. For every $h>0$ and common phase $\alpha$, require equal total times and a final $i$ component of $H_i(q)=qi\bar q$ that is independent of phase and nonconstant in height. The four gates $(2,154,14,22)$ meet these requirements. Each label is the product of the primes among $2,3,5,7,11,13$ at positive sign positions in the left trigram followed by the right trigram. The first two gates exchange the leg overlaps between the routes, bringing them back into synchrony. The relative right axis is now $-j$, and the next two gates exchange the overlaps on this new axis. Both routes give the reading $(h^2-s^2)/(h^2+s^2)$, strictly increasing for $h>0$.

`CERT` Four gates are also necessary for this observation. The empty word gives zero in the $i$ coordinate, and every single gate moves the effective input axis to a transverse direction. The fixed-coordinate criterion above leaves 1024 two-gate words and 49152 three-gate words. At $h/s=7/3$ and $e^{i\alpha}=(4+i)/\sqrt{17}$, comparing the two total arc angles word by word with square-free radicals gives zero equal-time words in either class. Any word that works for the entire family must pass this preparation. With laboratory coordinate $k$, 64 two-gate words already synchronize the whole family and retain height information. [Gate order, leg overlaps and complete enumeration](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7291794102)

The four-gate construction also poses a counting question. Keep the signed-sphere preparations $m=q_he^{i\alpha}$ and $mi$ and the laboratory $i$ axis. How many words finish together and give the two routes the same phase-independent reading varying with height, for every $h>0$ and common phase $\alpha$? At $d=4$ the coordinate criterion leaves $3{,}932{,}160$ of the $64^4$ ordered words. Each route starts the next leg immediately, dividing its sum of principal arc angles by the common positive speed. Exactly $3{,}072$ words synchronize after four legs throughout the family. Of these, $1{,}024$ also synchronize after two legs throughout the family. The other $2{,}048$ match total time by exchanging legs across the two halves. Among the equal-time words, $1{,}536$ give the strictly monotone reading $\pm(h^2-s^2)/(h^2+s^2)$. The rest read $\pm2sh/(s^2+h^2)$, which takes the same value at $h=s/2$ and $h=2s$.

`CERT` Two bounds give the exact count. Each leg cosine is a quadratic form in the input quaternion divided by its squared norm. When the two lists of forms agree as multisets, the total arc angles agree for every input. At the single preparation $h/s=7/3$, $e^{i\alpha}=(4+i)/\sqrt{17}$, rational enclosures of the leg angles exclude zero from the total angle difference for $3{,}929{,}088$ candidates. All remaining candidates pass the multiset test. [Matching counts and replay code](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292149547)

`ARGUED` Use classical RH [@thm-ou-ch03-imported-rh] and sample $0<\gamma\le T$ uniformly with analytic multiplicity. At fixed depth four and for the sufficiently large $T$ of this section, summing individual word frequencies gives these synchronous words of varying height readout mass $(3/16384)(1+O(1/\log T))$. Odlyzko’s zeros4 and zeros5 each contain 10,000 entries, starting at zero numbers $10^{21}+1$ and $10^{22}+1$. Add the integer base in each table header to its printed row offset to obtain $\gamma$. Take the signs of $\cos(k\gamma\log p)$ in prime order $p=2,3,5,7,11,13$ at harmonics $k=1,2,4,8$ for the four gates. Three rows qualify in zeros4 and one in zeros5. Using the author’s probable accuracy as a sensitivity range, the list persists when each tabulated value varies independently by at most $10^{-6}$. [Matching rows, source tables and rational interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292206279)

### Does a perpendicular operation survive the choice of reference ray? {#ou-gate-selected-projective-spread}

`MODEL` Give each occurrence of a positive ordinate $0<\gamma\le T$ weight $1/N(T)$, counting its analytic multiplicity in $N(T)$, using the critical line in [@thm-ou-ch03-imported-rh]. For the depth-one word ($k=1$), set $b=\#\{p\in\{2,3,5,7,11,13\}\mid\cos(\gamma\log p)\ge0\}$. Use it to select all Gaussian integers $w=x+iy$ of norm $5^b$, allowing common factors. Compare their rays with $(1,2\gamma)$. The spread $s_\gamma(w)$ is the squared determinant divided by the product of squared lengths. This real formula extends the integer projective spread by using the determinant and dot product as its homogeneous coordinates. It is unchanged by scaling either representative. [Integer fidelity and spread](https://github.com/the-omega-institute/trureturing-books/blob/047369538b1302bc334db3e0c6dd84c19ab47941/books/omega-math/en/ch02-homogeneous-projective-line.md#def-ch02-qp1-kappa-spread)

`ARGUED` Write $S_b(t)=\min_w s_t(w)$. For $t>125$ the minimizing rays have representatives $(0,1)$ for even $b$, $(1,2)$ for $b=1$, and $(2,11)$ for $b=3,5$. Indeed one minimizes $|2tx-y|$ at norm $5^b$. The shell contains $(|x|,|y|)$ whenever it contains $(x,y)$. For $t\ge0$, the reverse triangle inequality gives $|2tx-y|\ge\bigl|2t\,|x|-|y|\bigr|$, so a minimum is attained with $x,y\ge0$. In the odd cases $2tx-\sqrt{5^b-x^2}$ is positive and increasing over the admissible $x$. Enumerating the smallest such $x$ gives $(1,2),(2,11),(10,55)$, respectively. In even cases the vertical ray gives a smaller value than every $x\ge1$. The limits of $S_b(t)$ in these three groups are $0,1/5,4/125$. The complete gate words have limiting weight $1/64$ each. The bounded initial heights have vanishing frequency, so the same-ordinate spread has limiting masses $32/64,6/64,26/64$ at these values. [Finite Gaussian minimum](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341263997)

`ARGUED` If only parity $b\bmod 2$ is retained, the limiting minimum mean-square error in predicting a continuous test $f(S_b(\gamma))$ is $39(f(1/5)-f(4/125))^2/512$. Both parities have limiting mass $1/2$. On the odd class the conditional weights are $6/32$ and $26/32$, and the optimal predictor is the conditional mean. Thus the parity suffices exactly when $f$ agrees at the two positive atoms.

`ARGUED` Let $J(x,y)=(-y,x)$. A reader that searches the whole set of rays after applying $J$ or $J^2$ obtains the same minimum because $J$ permutes the set. A reader that first marks a minimizing ray and then tracks it reads $1-S_b(t)$ after one perpendicular operation and $S_b(t)$ after two, by the determinant–dot product identity. For all $t\ge1$ the gap is at least $3/5$. The vertical candidate in every even budget gives $S_b(t)\le 1/(1+4t^2)$, and the candidate $(1,2)$ up to scale in each odd budget gives $S_b(t)\le(2t-2)^2/[5(1+4t^2)]<1/5$. The gap approaches $3/5$ along the unbounded budget-one zero ordinates. Its limiting mean over all gates is $1873/2000$. A continuous test $f$ gives equal marked readings in limiting mean square precisely when $f(v)=f(1-v)$ for $v=0,4/125,1/5$. For instance $f(s)=s(1-s)$ gives equal readings on each trial. [Registered comparison and sharp bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341283997)

`ARGUED` For $t>125$, the measured $s=S_b(t)$ also recovers the height without a gate label. The thresholds $1/100,1/10$ separate the even group, the $(2,11)$ group and the $(1,2)$ group in increasing order of spread. The even inverse is $\tfrac12\sqrt{(1-s)/s}$. In each other group, $r=\sqrt{s/(1-s)}=(2xt-y)/(x+2ty)$ gives $t=(y+xr)/(2(x-yr))$. As $t$ increases the absolute inverse derivative grows as $2t^3$, $125t^2/22$, and $5t^2/2$ on these groups respectively. The complete sign word alone leaves limiting mean-square error $1/12$ for estimating $\gamma/T$. Indeed for any prescribed word $w$ and $0<v\le1$, its zero count through $vT$ divided by $N(T)$ tends to $v/64$ by the depth-one frequency law and $N(T)\sim T\log T/(2\pi)$. Thus $\gamma/T$ conditional on any word tends to uniform measure on $[0,1]$. The exact real spread retains the height through its approach to one of the three limiting values. [Inverse formulas and precision](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341472974)

### What precision preserves the normalized zero height? {#ou-gate-selected-noise-risk}

`MODEL` In the [Gaussian spread experiment](#ou-gate-selected-projective-spread), set $U=\gamma/T$ and observe $Y=S_b(\gamma)+\delta_T V$. The amplitude $\delta_T>0$ is known and $V$ is independent and uniform on $[-1,1]$. The risk is the minimum mean-square error in estimating $U$ from $Y$.

`ARGUED` Summing the word-count limits $N_w(vT)/N(T)\to v/64$ within each budget group and dividing by the group's limiting mass shows that the conditional law of $U$ tends to uniform measure on $[0,1]$. The risk tends to zero if $\delta_T T^2\to0$. It tends to $1/24$ if $\delta_T T^2\to\infty$ and $\delta_T T\to0$, and to $1/12$ if $\delta_T T\to\infty$. On any fixed height window $\varepsilon T\le\gamma\le T$, the even spread is of order $T^{-2}$ and each odd spread differs from its limit by order $T^{-1}$. Below a group's noise threshold the clipped inverse recovers $U$ with vanishing error. Above it the total variation distance between its noisy observation law at each height and the uniform noise centered at the group's limit tends uniformly to zero on that window. The low heights have limiting conditional mass $\varepsilon$, which can be made arbitrarily small. Above its threshold, a group's risk thus tends to the uniform height variance $1/12$. In the first two regimes and at both critical scales, $\delta_T\to0$ and the three spread limits are distinct. Assigning $Y$ to the nearest limit identifies the group on every fixed height window for large $T$, so letting $\varepsilon\downarrow0$ makes the classification error vanish. Revealing the group gives the weighted sum of the optimal conditional risks as a lower bound. Using the corresponding optimal predictors clipped to $[0,1]$ after classification adds at most the classification error to that bound. When $\delta_T T\to\infty$, the constant predictor $1/2$ gives the matching upper bound. In the intermediate regime the even group loses the height reading and has limiting mass $1/2$. [Precision thresholds and optimal risks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341568579)

`ARGUED` At $\delta_T T^2\to d\in(0,\infty)$ the limiting risk is $B_2(4d)/2$. At $\delta_T T\to d\in(0,\infty)$ it is $1/24+(26/64)B_1(125d/22)+(6/64)B_1(5d/2)$. Here $B_k(q)$ is the optimal risk for an independent uniform $U\in(0,1)$ and observation $U^{-k}+qV$. For $y>1-q$ put $a=(y+q)^{-1/k}$ and take $b=1$ if $y-q\le1$, or $b=(y-q)^{-1/k}$ otherwise. The conditional law of $U$ is uniform on $[a,b]$. Its variance times the observation density gives $B_k(q)=(24q)^{-1}\int_{1-q}^\infty(b-a)^3\,dy$. For the original discrete catalogue, the density argument applies to the even group at $\delta_T T^2\to d$ and to each odd group at $\delta_T T\to d$. After centering and scaling within each of these groups, the noise half-width tends to the corresponding positive finite $q$, and the conditional observation densities converge in $L^1$ uniformly on each fixed height window. Partitioning the window and letting $\varepsilon\downarrow0$ gives $L^1$ convergence of the observation density and its height-weighted version. The conditional second moment of $U$ also converges by weak convergence on $[0,1]$. Together these convergences control the risks uniformly over predictions in $[0,1]$, including predictions tailored to the catalogue. [Derivation at the two critical precisions](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341788100)

### Optimal input directions for five clicks {#ou-native-five-click-optimal-input}

`MODEL` Fix a unit input quaternion $X$. Each trial draws one bilateral gate $X\mapsto LX\bar R$ and prepares five conditionally independent copies using that hidden gate. The native preparation retains the output sign. The fair sign preparation draws one fair sign for the entire trial and applies it to all five copies. Given a signed inner product $t$, each copy clicks with probability $(1+t)/2$. Write $D_5(X)$ for the total variation distance between the two click-count laws.

`ARGUED` With classical RH [@thm-ou-ch03-imported-rh] supplying the critical-line input, take the depth-one uniform limit of the six-prime law in this section. The two gate factors are $L=(1+s)/2$ and $R=(1+r)/2$, with independent uniform imaginary sign vectors $s,r\in\{\pm1\}^3$. Let $O\in SO(3)$ be conjugation by $X$ on the imaginary coordinates. Taking the real part of $LX\bar R\bar X$ gives the native inner product $t=(1+u)/4$, where $u=s\cdot Or$.

For any real vector $z$, expand the fourth power and keep the terms in which each sign occurs an even number of times. This gives $\mathbb E_s(s\cdot z)^4=3\|z\|^4-2\sum_i z_i^4$. Since $\|Or\|^2=3$, applying the same formula to the rows of $O$ gives $\mathbb Eu^4=27-2\sum_i(3-2\sum_j O_{ij}^4)=9+4H$, with $H=\sum_{ij}O_{ij}^4$. Also $\mathbb Eu^2=3$, and sign symmetry makes the odd moments of $u$ vanish. Hence

$$
a=\mathbb Et=\frac14,\qquad b=\mathbb Et^3=\frac5{32},\qquad c=\mathbb Et^5=\frac{76+20H}{1024}.
$$

Given the native $t$, set $p=(1+t)/2$. At $j$ clicks the native probability minus the fair sign probability is $\binom5j\mathbb E[p^j(1-p)^{5-j}-p^{5-j}(1-p)^j]/2$. Expanding at $j=5,4,3$ gives the three differences

$$
\frac{5a+10b+c}{32},\qquad \frac{5(3a-2b-c)}{32},\qquad \frac{10(a-2b+c)}{32}.
$$

The other three differences have opposite signs to their reflected partners. Each row has squared norm one, so Cauchy–Schwarz and $O_{ij}^4\le O_{ij}^2$ give $1\le H\le3$. Substituting $96/1024\le c\le136/1024$ makes all three displayed differences positive. Total variation is therefore their sum, $(15a-10b+3c)/16$, which increases strictly with $H$. At $H=3$ the maximum is $331/2048$. Equality forces every nonzero entry to have absolute value one, and orthogonality then gives exactly one nonzero entry in every row and column. Thus the optimal inputs are exactly the unit quaternions whose conjugation rotations are orientation-preserving signed permutations. [Moment expansion and sharp bound for five clicks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313343317)

### First Return to the Relative Integer Lattice {#ou-first-return-to-integral-coordinates}

The synchronization construction above compares the final Hopf reading along the fixed laboratory $i$ axis and the total time for each route. Reading the states along a word also tells us when a route first returns to the integer lattice in its initial frame. `ARGUED` Start at the unit seed $q_0=1$ or the balanced Clifford divider seed $q_0=(1+j)/\sqrt2$, and set $z=q_0^{-1}q$. Allow half-integral intermediate states in these relative coordinates. Let $\tau$ be the first positive tick at which $z$ belongs to $\mathbb Z^4$, with $\tau=\infty$ if the route never returns. With the unit seed, a strict per-gate divisibility guard rejects the first step out of the lattice in absolute coordinates. [Gates, divisibility guard, and Clifford divider (§15.5.3)](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

For the left and right trigrams $a,b\in\{\pm1\}^3$, put $u_a=(1+a_1i+a_2j+a_3k)/2$ and define $u_b$ in the same way. The relative gate is $z\mapsto(q_0^{-1}u_aq_0)z u_b^{-1}$. Both preparations start at $z=1$ and stay in the group $2T$ of 24 signed Hurwitz units. Take $i\to j\to k\to i$ as the positive cycle. Its exponent $r(z)\in\mathbb Z/3$ is read from the unoriented axis of $zi\bar z$. Expanding gives $u_ai\bar u_a=((a_1a_2+a_3)j+(a_1a_3-a_2)k)/2$, and cyclic relabelling gives the other two axes. Thus $r(u_a)=a_1a_2a_3\bmod 3$, and the kernel consists of the eight integral coordinate units $Q_8$. The first return is the first return of $r$ to zero. The unit-seed recurrence from §15.5.3 gives the increment $a_1a_2a_3-b_1b_2b_3\bmod 3$. At the divider, conjugating the left rotor sends $(a_1,a_2,a_3)$ to $(-a_3,a_2,a_1)$, reversing the left sign product.

`CERT` Assign the left and then the right sign positions to $2,3,5,7,11,13$ in order. The gate address is the product of the primes in positive positions. From the divider seed, gate $6$ ends at doubled relative coordinates $(-1,1,1,1)$. The ordered word $(14,26)$ passes through $(1,-1,-1,1)$ and ends at $(1,1,-1,1)$. Keep the endpoint signs and use the principal angle $\arccos\langle z,z'\rangle$ as the length of each shortest great-circle leg on the signed unit $S^3$. The three inner products are $-1/2,1/2,1/2$, respectively. Both routes have total length $2\pi/3$ and total time $2\pi/(3v)$ at a common positive speed $v$. Both endpoints give the directed relative Hopf reading $+k$, and right multiplication by $-i$ maps the first endpoint to the second. A fiber phase reading and a one-tick-per-gate clock each distinguish the routes. The planar Taiji S-arc in *Quantum Geometry* §38.18.2 uses the same length-over-speed rule. Its two small semicircles each have half the radius of the outer semicircle, so their combined arc length equals the outer arc length, $\pi/2$. [The planar arc-length clock in *Quantum Geometry* §38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/44bd009202399d58f9960ef2b430d28f4b5f49a1/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L75)

**Timing a repeat run on the same Hopf fiber.** `MODEL` Fix the divider seed $q_0$ and express all coordinates in the same initial relative frame. Prepare $q_0$ on the first run ($z=1$) and $q_0 i$ on the repeat ($z=i$) along the same initial fiber. Run the same word with the same speed $v$ and the same shortest-arc convention on each leg. The repeat reports only total time.

`ARGUED` For every one-gate and two-gate pair with equal total times and the same directed terminal axis in the original preparation, with all legs of positive length, the repeat takes $\pi/(3v)$ for the one-gate path and at least $2\pi/(3v)$ for the two-gate path. A threshold at $T=\pi/(2v)$ distinguishes the two lengths when the absolute timing error is strictly below $\pi/(6v)$. [Leg cosines, divider-seed coordinates and sharpness](appendix-g-native-phase-readouts.md#ou-divider-hopf-fiber-repeat-timing)

`MODEL` Keep the Clifford divider preparation, speed, and directed readout frame fixed. Compare one-gate shortest arcs with two-gate routes of the same total time and terminal axis. Both legs of a two-gate route must have positive length. Identify gate words that trace the same signed constant-speed path, including smooth subdivisions. Classify each resulting path by its minimum gate count. If the labels instead record the number of gates actually executed, the minimum separation is zero. The one-step inner products $1,1/2,0,-1/2$ allow just one match of travel times, $2\pi/3=\pi/3+\pi/3$. Split the long one-gate arc at its midpoint for comparison. A smooth subdivision can agree in phase throughout with a single gate, as gate $6$ and word $(21,22)$ do. The Hopf reading for gate $6$ agrees with $(21,55)$ throughout the first half and with $(14,26)$ throughout the second. Any single fixed exposure therefore has a cross-class collision. On the leg where either witness pair differs, the quadratic cross term in shortest-arc interpolation gives a difference of norm $8\sin s\sin(L-s)/3$, where $L=\pi/3$ and $s$ is arc length from the leg's start. The maximum $2/3$ occurs only at the midpoint of that leg. The witnesses constrain opposite legs, so two full-vector exposures can attain this minimum cross-class separation together only at $1/4$ and $3/4$ of the total time $T_{\rm arc}$.

`CERT` Put $H(z)=zi\bar z$. Conjugation about $i$ cycles the terminal axes $\pm j,\pm k$, so it suffices to calculate for $+k$. Write $O=(2,0,0,0)$ for the doubled start. The doubled endpoint $Y$ is $(-1,d,1,d)$ or $(1,d,-1,d)$, where $d=\pm1$. The former has only the smooth join $M=O+Y$. For the latter, retain the three joins $M=(1,\pm1,\pm1,\pm1)$ with $M\cdot Y=2$. The midpoint for doubled endpoints $P,Q$ reads $H(P+Q)/12$. This gives eight pairs of quarter-point readings $(2,2\sigma,e)/3$ and $(f,2\sigma,2)/3$, with $\sigma,e,f$ ranging independently over $\{\pm1\}$. Taking the larger Euclidean chord distance across frames gives a minimum separation of $2/3$. For each smooth route, the six squared distances to bent routes split into three at $4/9$ and three at $20/9$. For closed per-frame error balls in $\mathbb R^3$, the sharp radius is $1/3$. At equality gate $6$ and $(21,55)$ can both report $(0,2/3,2/3)$ in the later frame. The two trajectories with $e=f=-1$ have minimum depth one. The other six have minimum depth two. The projected legs meet at a right angle for $e\ne f$ and reverse for $e=f=1$. In the reversal case their small circles are tangent only at the join.

`ARGUED` To keep a single scalar per exposure, project the first frame onto $(j+k)/\sqrt2$ and the last onto $i$. The values $(2\sigma+e)/(3\sqrt2)$ and $f/3$ identify all eight trajectories. For arbitrary unit analysis axes, write $(a,b)$ and $(c,d)$ for their coefficients on $\sigma$ and the independent sign in each frame. Flipping an independent sign at fixed $\sigma$ bounds the separation above by $2\min(|b|,|d|)/3$. When $\sigma$ flips, the two independent sign differences can each be chosen from $0,\pm2$. The two frame gaps can thus be made $(2/3)\min(2|a|,\left|2|a|-|b|\right|)$ and $(2/3)\min(2|c|,\left|2|c|-|d|\right|)$. If $|b|,|d|\ge1/\sqrt2$, then $|a|,|c|\le1/\sqrt2$. If $2|a|\le1/\sqrt2$, the first-frame minimum is at most $1/\sqrt2$. Otherwise the absolute difference between $2|a|$ and $|b|$ is at most $1/\sqrt2$. The same argument applies to the last frame. Hence the best minimum separation, measured by the larger absolute difference across frames, is $\sqrt2/3$. Uniform trajectory recovery holds for closed per-frame scalar error bounds below $\sqrt2/6$. At equality, gate $6$ and word $(14,26)$ have a common report at the midpoint of their scalar readings, so even the minimum depth can be ambiguous.

`ARGUED` For routes with the same travel time and terminal axis, the velocity of the same Hopf reading at the join detects whether the two legs turn. Keep the divider seed and positive-length shortest arcs. The real part of a relative one-step displacement is one of $1,1/2,0,-1/2$, so the only way for the times to match is $2\pi/3=\pi/3+\pi/3$. Write $m,y$ for the join and endpoint of the two-gate route, and set $M=2m$, $Y=2y$, and $D=Y+(2,0,0,0)-M$. The incoming and outgoing unit tangents are $(m/2-1)/(\sqrt3/2)$ and $(y-m/2)/(\sqrt3/2)$, respectively. Differentiating $H_i(z)=zi\bar z$ gives the outgoing minus the incoming readout velocity as $J=(v/\sqrt3)\operatorname{Im}(Di\bar M)$.

`CERT` For each terminal axis $\pm j,\pm k$ shared with a one-gate route, there are $72$ two-gate words. For $+k$, take $x=(-1,1,1,1)/2$. The endpoint ranges over $x\{1,i,-1,-i\}$ and the join over $M=(1,\pm1,\pm1,\pm1)$. The test $M\cdot Y=2$ leaves eight pairs. Each pair gives nine words, since on each leg the half-integral displacement $(1+\mathbf t)/2$ requires the imaginary signs $\mathbf b$ of the right rotor to satisfy $\mathbf t\cdot\mathbf b=-1$, which has three solutions. Conjugation fixing $i$ permutes the terminal axes. Among the eight pairs, $\|\operatorname{Im}(Di\bar M)\|_2=0,4,4\sqrt2$ occurs twice, four times, and twice, respectively. The zero cases have exactly $m=1+y$, so both gates follow the same shortest arc as a single gate. The word $(21,22)$ and gate $6$ give an example. The oriented tangent inner product is $(1-4\operatorname{Re}y)/3$, which gives $-1/3$ for the other six pairs. For $(14,26)$, the jump is $J=4vk/\sqrt3$. A right angle would require $\operatorname{Re}y=1/4$, outside the endpoint set for this preparation and gate table. The same classification can be read at the endpoint (`MODEL / ARGUED`). Parallel transport the initial unit fiber tangent $i$ in the round metric and report the inner product $Q=\langle V,yi\rangle$ of the transported vector $V$ and the terminal fiber tangent $yi$. Along a short non-antipodal arc $x\to z$, the tangent $W$ becomes $W-\langle W,z\rangle(x+z)/(1+\langle x,z\rangle)$. Put $r=\Re y$, $a=\langle i,m\rangle$, $b=\langle i,y\rangle$, and $d=\langle mi,y\rangle$. Two successive applications of the formula give $Q=r+2b(a+d)/3+4ad(1-r)/9$. Of the eight pairs above, the two smooth pairs give $Q=0$. The other six have $r=1/2$. Four have $a=-d=\pm1/2$ and two have $a=d=b=\pm1/2$, giving $Q=4/9,8/9$, respectively. A single gate also gives $Q=0$. Hence $Q=\|J\|_2^2/(12v^2)$, corresponding to straight continuation, a right angle, and reversal in the directed base-sphere join. Gate $6$ and words $(21,22),(14,26),(14,14)$ give $0,0,4/9,8/9$, respectively. Each genuine-bend class requires at least two gates. Absolute scalar error strictly below $2/9$ separates all three classes, with a common report $Q=2/9$ possible at equality. Common right multiplication by a fixed phase about $i$ preserves $Q$, and transport and inverse transport are isometries between their tangent spaces. The tangent reference must be carried along the specified signed lift. [Terminal fiber transport derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7364862108)

`ARGUED` Write the five equally spaced readings as $F_0,\ldots,F_4$ and put $B=3(F_1+F_3)-4F_2-F_0-F_4$. Then $J=2vB/\sqrt3$. Parametrize each great-circle leg by its arc length $s$ from the join. Its Hopf reading has the form $A+C\cos(2s)+E\sin(2s)$. Taking the differences from the join reading at $s=\pi/6,\pi/3$ with weights $3,-1$ leaves $\sqrt3 E$. Summing the two results recovers the jump. With exactly calibrated endpoints and independent closed Euclidean error $\epsilon$ in each interior frame, the error ball for $B$ has radius exactly $10\epsilon$. If the instrument retains only $B$, $\epsilon<1/10$ separates genuine turns from smooth routes. At equality, gate $6$ with $B=0$ and $(14,26)$ with $B=2k$ can both report $k$. Identifying the gate boundary of a smooth subdivision still requires a tick marker.

`ARGUED` Under uniform gate words, the left and right sign products are independent and fair at every tick. In either preparation the probabilities of increments $0,+1,-1$ are $1/2,1/4,1/4$. The first tick leaves zero with probability $1/2$, and each subsequent tick from a nonzero class returns with probability $1/4$. Thus the survival function is $S(0)=1$ and $S(n)=\Pr(\tau>n)=\tfrac12(3/4)^{n-1}$ for $n\ge1$. The probability of a first return on tick two is $1/8$. The probability of being in the zero class on that tick is $3/8$.

Use [@thm-ou-ch03-imported-rh] for the critical-line input and draw uniformly from $0<\gamma\le T$, counting analytic multiplicity. Keep one ordinate $\gamma$ throughout each word. For tick $j+1$ use the six signs of $\cos(2^j\gamma\log p)$, starting at $j=0$ and assigning zero to the positive sign. In the prime order above, the first three signs give the left trigram and the last three the right trigram. Write $S_T(n)=\Pr_T(\tau>n)$, let $L=\log T$, $\alpha=\log_2(4/3)$ and $h=\lfloor\log_2(L/C_0)\rfloor$, and fix $C_0$ large enough for the word estimate to hold for $1\le n\le h$. The unit-seed derivation for a growing cap sums over words with $\tau>n$, giving $|S_T(n)-S(n)|\ll 2^nS(n)/L$. The same estimate applies to both preparations. Summing over words with $\tau=n$ gives an error of $O(2^n\Pr(\tau=n)/L)$.

Each error sum through tick $h$ is $O((3/2)^h/L)=O(L^{-\alpha})$. Under either law the mass of $\tau>h$ is also $O(L^{-\alpha})$. The full first-return law on $\mathbb N_{>0}\cup\{\infty\}$ therefore has total variation error $O(L^{-\alpha})$. For any positive integer $d$, use the tail sum for the capped mean and monotonicity of survival after tick $h$ to obtain

$$
\left|\mathbb E_T\min(\tau,d)-3\right|\ll(3/4)^{d-1}+[1+(d-1-h)_+]L^{-\alpha}.
$$

The capped mean tends to $3$ when $d\to\infty$ and $d=o(L^\alpha)$. Eventual return at an individual ordinate and a limit for the uncapped mean remain open. [Unit-seed survival law, word error, and growing cap](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7295706600)

`CERT` Use the Odlyzko table certificate for the unit seed at $d=12$. The 10,000 rows in each of zeros4 and zeros5 give capped means of $2.9139$ and $2.9082$, respectively, at the printed heights. Let the heights vary independently across rows in the closed $\pm10^{-6}$ bands about the printed values, with one height shared by all 12 ticks in each row. The endpoints of $[2.9132,2.9141]$ and $[2.9082,2.9089]$ are the attainable minima and maxima, respectively. Every mean on the $1/10000$ grid in each interval is attained. With categories $1,\ldots,12$ and $>12$ for the first return, the label can change in 7 and 9 rows, respectively. The capped tick count can change in 6 and 5 of those rows, respectively. [Source tables, conditional height bands, and row-by-row replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7295247953)

Can the scalar record identify this first-return label? Keep the unit seed and the six-prime clock above, and hide the gate addresses. Fix the probe $v=(6,6,7)/11$ and measure $x_n=v\cdot(q_nv\bar q_n)$ after the update at tick $n$, allowing the error at each tick to vary independently with absolute value at most $1/242$. This is the single-tick threshold from Chapter 15. Even when observations continue past tick 12, the target remains the first-return label for those 12 ticks. [Single-tick error threshold (§15.5.3)](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

`CERT` Scale the reading centers by 121. The integral states give $\{121,-49,-23\}$ and the half-integral states give $\{120,-48,-36\}$. Two closed error intervals intersect exactly when their scaled centers are at most 1 apart. Thus two words can give a common record exactly when their centers fall tick by tick in the same group $\{121,120\}$, $\{-49,-48\}$, $\{-23\}$, or $\{-36\}$. Every admissible record for a row identifies its label if all candidates with the same group sequence share that label. With all native gate words as candidates, the criterion is to encounter only singleton groups through the first return or tick 12, whichever comes first, including that tick. Each projective Hurwitz unit can reach any projective unit in one step, including itself. If a mixed group occurs within these ticks, switching the integrality at that tick while retaining all other projective states gives a common record with a different label. [Four-group criterion and native-gate reachability](https://github.com/the-omega-institute/trureturing-books/issues/4090?focusedCommentId=7296528471#issuecomment-7296528471)

`CERT` Count the identifiable rows in each table using the same height bands. When the heights are fixed at their printed values, the observer can compute each row's group sequence and label from the table, and the candidates come from this fixed dictionary. When heights can vary within their bands and the actual catalogue is calibrated, the observer has the sequences and labels generated by the heights actually chosen, and the candidates come from that catalogue. The ranges in the table give the minimum and maximum counts over admissible catalogues. [12-tick counts and enumeration within the height bands](https://github.com/the-omega-institute/trureturing-books/issues/4090?focusedCommentId=7296528471#issuecomment-7296528471)

| Candidates and height information | zeros4 | zeros5 |
| --- | ---: | ---: |
| All native words, printed heights | 1492 | 1504 |
| All native words, heights within the bands | 1492–1493 | 1504–1504 |
| Within the fixed printed dictionary | 9978 | 9970 |
| Within the actual calibrated catalogue | 9972–9978 | 9970–9970 |

`CERT` If the observer knows only the printed table and the height bands, candidates come from all admissible catalogues, including trajectories of the same row in different catalogues. In zeros5, data row 7522, numbered from 1, has printed height $1370919909931995309235.87846759$. Keep every other row at its printed value and add either $0$ or $509071/10^{12}$ to this row. The two trajectories have identical centers for the first 11 ticks. At tick 12 the centers are $-49/121$ and $-48/121$, both permitting the report $-97/242$. The labels are $12$ and $>12$, respectively. In any single calibrated catalogue this row has no conflicting label from another row.

`CERT` When the observer knows only the height band for each row, grouping all admissible options by the 12-tick sequence of their four possible group labels identifies every ambiguous row for any admissible true catalogue. Recover each height from the source table and enumerate the cuts $2^j\gamma\log p/\pi=m+1/2$ within that row's closed band for the six primes and 12 ticks, where $0\le j<12$ and $m$ is an integer. Separate the cuts by rational enclosures. In zeros5 the 271 cuts occur in 268 rows, with distinct cuts strictly inside each affected band. Each cut flips one sign, and assigning zero the positive sign gives the word on one adjacent segment. The band endpoints also have the words of their adjacent segments. At a rational height in each segment, compute the 12-tick group sequence and first-return label using the gate recurrence above.

Within each row, deduplicate the pairs consisting of the 12-tick group sequence and the first-return label. Pool labels from all rows with the same group sequence, then query each option of each row. The 10271 segments give 10241 distinct pairs of row and group sequence. Retaining the first-return label distinguishes 10242 row options in 10219 buckets. For the same 31 rows, every option shares its bucket with a different label. For each of the other 9969 rows, every option has only its own label in its bucket. Thus, when the observer knows only the height bands, exactly $9969/10000$ of the rows are guaranteed identifiable in every admissible true zeros5 catalogue. In the printed catalogue the 31 ambiguous rows are the 30 from the fixed printed dictionary together with row 7522. [Odlyzko's original zeros5 table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros5)

`CERT` A common record can persist over longer observations. Add the exact decimal offsets from the public certificate to the printed heights of data rows 7012 and 7802 of zeros4, respectively, within the two height bands. Keep all other rows at their printed values. The two trajectories first return at ticks 1 and 10. Rational intervals determine $2\cdot1024\cdot6=12288$ cosine signs. Hamilton multiplication gives the reading centers, with absolute gaps after scaling by 121 equal to 0 at 751 ticks and 1 at 273 ticks. The successive midpoints give a common 1024-tick record for these two rows, along with every prefix of that record. Any finite uniform identification length valid for every zeros4 catalogue calibrated within the height bands must therefore be at least 1025 ticks. The same lower bound applies when the observer knows only the height bands. [Exact offsets and 1024-tick certificate](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7296932747) · [Original certificate comment (GitHub API)](https://api.github.com/repos/the-omega-institute/trureturing-books/issues/comments/7296932747) · [Odlyzko's original zeros4 table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros4)

The two digit groups below give the exact offsets for data rows 7012 and 7802, respectively. Within each group, remove the line breaks, keep the leading zeros, and prepend `-0.`.

```text
0000005099286503166607354560170220316056788728952156281010485835
3891931428910066071356478789290979388333051787794836714595011506
2411177026246929776808502224028174744894887476198268392093287336
3494625775365367862715735023867983616878956358103006086803154388
4907096752864818348584506345634404476543693540620133700941729032
6324861950150635202087814060062323582945486876213828849947072280
3127

0000002913577298011296970746506490809069689069895870974388390192
5142286226444276296591627258129208100621344115591192520458550203
1184127384762923758209328832745987994576208876739799583948550988
1296885173388005006369386924138335561963442033170354336782760823
2657492113899415904097979894035260382466182953862026693550511247
5614263450474170504079730699688017572987972629393795618827791444
4271
```

::: {.problem #prob-ou-zeros4-fixed-probe-identification title="A uniform identification length for a fixed probe"}
Fix the probe $v=(6,6,7)/11$ and the closed per-tick error radius $1/242$. Is there a single finite observation length that lets an observer with any zeros4 catalogue calibrated within the height bands identify the first-return label for the first 12 ticks, for every row of that catalogue and every admissible record?
:::

### An even–odd correction for repeated directed arcs {#ou-six-prime-repeated-arc-parity}

`ARGUED` Sample one nontrivial zero $\rho$ with $0<\operatorname{Im}\rho=\gamma\le T$, counting analytic multiplicity, and let $N(T)$ count the eligible zeros. For $p\in\mathcal P=\{2,3,5,7,11,13\}$ read $x_p=\gamma\log p/(2\pi)\bmod 1$. Draw six independent offsets $v_p$, independent of the zero, each with circle density $K(v)=1+\cos(2\pi v)$ relative to normalized Haar measure. Keep the same offsets throughout the trial. At step $j=0,\ldots,d-1$ take the signs of $\cos(2\pi\,2^j(x_p+v_p))$, with a positive sign at a tie. In prime order the first three signs label $i,j,k$ on the left, and the last three label $i,j,k$ on the right. A trigram $s$ gives $u_s=(1+s_1i+s_2j+s_3k)/2$. A bilateral letter acts by $q\mapsto u_s q\,\bar u_t$. [Six-prime gate calibration](ch03-s04-poisson-preparations-and-clock-readouts.md)

Start at any fixed native ray $q\in 2T/\{\pm1\}\simeq A_4$, where $2T$ is the group of Hurwitz units. Apply the sampled word $F(q)=gqh^{-1}$ twice in the same order. Let $p_d(T)$ be the probability that $q^{-1}F(q)=F(q)^{-1}F^2(q)$ in the ray group. The two increments are conjugate by $h$, so this event asks whether $q^{-1}gq$ commutes with $h$. Put

$$
 z=(-1/2)^d,\qquad u=(1+2z)/3,\qquad P_d=(1+z+z^2)/3,\qquad
 k_d=\begin{cases}0&d\ \text{odd},\\(1-u)(-1)^{d/2}/2^{d+1}&d\ \text{even}.\end{cases}
$$

Here $P_d$ is the acceptance probability under product Haar phases. For the offset zero clock the critical-line input [@thm-ou-ch03-imported-rh] gives, uniformly for integers $d\ge1$ as $T\to\infty$,

$$
 p_d(T)=P_d-\frac{T}{2\pi N(T)}\,k_d\,\frac{2}{\pi}
 \tan\!\left(\frac{\pi}{2^{d+1}}\right)
 \sum_{p\in\mathcal P}\frac{\log p}{\sqrt p}
 +O\!\left(\frac{\log^2(3T)}{N(T)}\right).
$$

Odd depths have zero coefficient at order $1/\log T$. At depths two and four the baselines are $7/16$ and $91/256$, and the coefficients multiplying $T/(2\pi N(T))$ are approximately $+0.06615557$ and $-0.00491576$, respectively. [Directed increments and their Haar count](https://github.com/the-omega-institute/trureturing-books/pull/4870)

To find the correction, condition under product Haar measure on all $d$ signs $b_1,\ldots,b_d$ of one prime coordinate. All other bits are independent and fair, since a half-turn flips only the first sign almost surely and doubling preserves Haar measure. On the conditioned side the four letters at each step split equally between the two nonidentity cosets of the Klein four group $V_4$ in $A_4$. The coset is determined by the product of the three signs. The two nontrivial quotient characters thus each have mean $-1/2$, so the endpoint has $V_4$ mass $u$. In the three-dimensional rotation representation, the one-letter mean with fixed sign $b$ on axis $a$ is $(b/2)J_a$, where $J_a v=e_a\times v$. Indeed the rotation of the quaternion $(1+\mathbf s)/2$ sends $v$ to $-v/2+\mathbf s(\mathbf s\cdot v)/2+(\mathbf s\times v)/2$. Averaging the two free signs cancels the first two terms.

The regular character of $A_4$ contains the three quotient characters once and the rotation character three times. Dividing it by $12$ gives the identity indicator. Independence between steps makes the conditional rotation trace $2^{-d}(\prod_j b_j)\operatorname{tr}(J_a^d)$. The trace of $J_a^d$ is zero at odd depth and $2(-1)^{d/2}$ at even depth. Consequently the conditioned identity mass is $u/4$ plus $(-1)^{d/2}2^{-d-1}\prod_j b_j$ at even depths, with the extra term zero at odd depths. On the other side the law is conjugation invariant. Its identity mass is $u/4$, and the total mass $1-u$ of the elements of order three splits equally among the four rotation axes. Its probabilities of commuting with a given identity, nonidentity involution or 3-cycle are therefore $1$, $u$ and $u/4+(1-u)/4=1/4$. Conjugation by the starting ray preserves these probabilities. Moving conditional mass from involutions to the identity changes acceptance by $1-u$ per unit mass. Thus the conditional event probability is $P_d+k_d\prod_j b_j$ for any of the six prime coordinates.

Define the sign product at every phase by $w_d(x)=\prod_{j=0}^{d-1}\operatorname{sgn}_+(\cos(2\pi\,2^j x))$, where $\operatorname{sgn}_+(t)=+1$ for $t\ge0$ and $-1$ for $t<0$. The sine doubling formula gives $w_d(x)=\operatorname{sgn}(\sin(2\pi\,2^d x)\sin(2\pi x))$ wherever both sine factors are nonzero, hence almost everywhere. Its first Fourier coefficient is real. On the first half-circle the sign of $w_d$ alternates in the interiors of $2^d$ intervals of length $2^{-d-1}$. Integrating $\cos(2\pi x)$ on these intervals with alternating signs and doubling by reflection gives $\widehat w_d(1)=2\tan(\pi/2^{d+1})/\pi$. Thus the unsmoothed indicator has coefficient $k_d\widehat w_d(1)$ at both signs of each coordinate frequency. Averaging the six offsets halves each such coefficient and retains only the frequencies $m\in\{-1,0,1\}^6$. The constant is $P_d$.

Each of the $728$ nonzero modes gives $\pm\log r$ for a rational $r>1$, since its frequency is $\sum_p m_p\log p$. By unique factorization $r$ is a prime power only for a single nonzero coordinate, when $r=p$. On the critical line $r^\rho/\sqrt r=e^{i\gamma\log r}$. At a fixed prime the sharp-cutoff Landau sum consequently has main term $-T\log p/(2\pi\sqrt p)$, and the two conjugate modes give the displayed coefficient. For every other fixed $r$ the oscillatory integral in that estimate is bounded independently of $T$. All retained Fourier coefficients have modulus at most one and the finite list of frequencies is independent of $d$, giving the stated uniform error after division by $N(T)$. This probability refers to the specified offset law and repeated algebraic gate action. [Sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Six-prime arc calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299755253)

### When the phase offsets shrink with height {#ou-six-prime-narrow-arc-parity}

`ARGUED` Replace the preceding offset density by the Fejér density $K_H(x)=H^{-1}(\sin(\pi Hx)/\sin(\pi x))^2$, with $H=\lfloor\log T/(2\log30030)\rfloor$. Draw the independent offset for each prime once and retain it for the entire word and its repetition. For fixed $0<\delta<1/2$, the chance that any offset exceeds $\delta$ in circle distance is $O(1/(H\delta))$. Write $p_{d,H}(T)$ for the new probability of equal consecutive directed arcs, with $P_d,k_d$ as in the preceding subsection. For every odd depth,

$$
 p_{d,H}(T)=P_d+O(T^{-3/4}\log^7(3T)).
$$

At even depth,

$$
 p_{d,H}(T)=P_d+\frac{T}{2\pi N(T)}C_d+
 O\!\left(\frac{|k_d|}{H\log T}+T^{-3/4}\log^7(3T)\right),\qquad
 C_d=-2k_d\sum_p\log p\sum_{\substack{n\ge1\\ n\ {\rm odd}}}
 \frac{2p^{-n/2}}{\pi n}\tan\!\frac{\pi n}{2^{d+1}}.
$$

The outer sum uses the same six primes. Both error constants are uniform in $d$. The sign of $C_d$ is $(-1)^{d/2+1}$ at every even depth. At depths two, four and six the coefficients are approximately $+0.17561233,-0.01313731,+0.00084304$.

For every fixed phase $x$ of one coordinate, the conditional probability is $P_d+k_dw_d(x)$, with $w_d$ the cosine sign product defined above. This product is even, and the sine identity gives $w_d(x+1/2)=-w_d(x)$ almost everywhere. On the first half-circle its sign alternates in the interiors of $2^d$ equal intervals. Integration yields $\widehat w_d(n)=2\tan(\pi n/2^{d+1})/(\pi n)$ for positive odd $n$, with all even coefficients zero. Set $m=2^d$. Within each block of length $2m$, pairing the odd offsets $n$ and $2m-n$ for $0<n<m$ gives opposite tangents of equal magnitude. The positive one receives strictly larger weight. Each prime's inner sum is therefore positive.

The Fourier multiplier of $K_H$ is $(1-|n|/H)_+$. The book's six-prime Landau window leaves an error $O(T^{-3/4}\log T)$ per retained mode, and there are fewer than $(2H)^6$ such modes. Only the pure-axis frequencies $\pm n e_p$ give a prime power. On an odd depth every such event coefficient vanishes. At even depth the difference between the finite weighted sum and the stated series is $O(1/H)$ before multiplying by $k_d T/N(T)$, since $|\widehat w_d(n)|\le1$ and $\sum n p^{-n/2}<\infty$. The offset probability bound follows from $K_H(x)\ll1/(H\|x\|^2)$. Resolving the first correction for the sharp sign event with exactly zero offset requires finer boundary estimates. [Six-prime Landau window](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-poisson-ordinate-gate-sampling) · [Narrowing offsets and parity](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300103430)

### Reading a native frame from orthogonal triples {#ou-native-frame-orthogonal-triples}

`MODEL` Repeat the same bilateral depth-$d$ word twice from an unknown native ray $x$. Read the event that the starting ray and its next two arrivals are mutually orthogonal. Let $O$ be the signed permutation matrix of $a\mapsto x^{-1}ax$ on the three imaginary coordinate axes and $P=(1-(-1/2)^d)^2/6$. `ARGUED` Conditioning the product Haar phases on the full left-axis phase $v_i$ and right-axis phase $w_j$ gives the exact event probability

$$
 P-\boldsymbol1_{d\ {\rm odd}}\,2^{-2d-1}O_{ji} W_d(v_i)W_d(w_j),\qquad
 W_d(v)=\prod_{a=0}^{d-1}\operatorname{sgn}_+\!\bigl(\cos(2\pi 2^av)\bigr).
$$

Here $\operatorname{sgn}_+(t)=1$ for $t\ge0$ and $-1$ for $t<0$. `ARGUED` Both accumulated rotor factors must be third turns. Write their positive-real quaternion representatives as $(1+\ell)/2,(1+m)/2$, with imaginary coordinate triples $\ell,m\in\{\pm1\}^3$. Orthogonality requires exactly two signs of $m$ to differ from $O\ell$. Summing the three accepted $m$ gives $-O\ell$. Conditional one-sided inversion in the rotation representation then gives the formula. Integrating either controlled phase removes its entire correction. On the original six prime clocks, draw the six offsets independently from the Fejér kernel of bandwidth $H=\lfloor\log T/(2\log 30030)\rfloor$, once for the word and its repetition. Sample $0<\gamma\le T$ uniformly over zero occurrences with analytic multiplicity. The frozen Riemann hypothesis theorem puts $\rho=1/2+i\gamma$, so $x^\rho/\sqrt x=e^{i\gamma\log x}$ for $x>1$ in each Landau estimate below. For this event all nonconstant pure-axis coefficients vanish and each retained mixed mode has normalized Landau remainder $O(T^{-3/4}\log(3T))$. Summing fewer than $(2H)^6$ modes gives $P+O(T^{-3/4}\log^7(3T))$ uniformly in $d\ge1$ for large $T$. [Six-prime Landau window](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-poisson-ordinate-gate-sampling) · [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Paired-axis conditional law and proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300661206)

`MODEL` For a preparation that identifies the frame, drive the three left phases at $\gamma\log 2/(2\pi)$ and the three right phases at $\gamma\log14/(2\pi)$. Add offsets with fixed density $1+\sum_{ji}L_{ji}\cos(2\pi(v_i-w_j))$, where the rows of $21L$ are $(2,1,0)$, $(6,1,0)$ and $(10,1,0)$. Each offset coordinate is uniform. Draw the offsets once from this nonnegative joint density and retain them for the word and its repetition. `ARGUED` For odd $d$ the frequency after averaging over offsets and sampled ordinates is $P-B_d C_7\sum L_{ji}O_{ji}$, where $B_d=2^{-2d-1}[(2/\pi)\tan(\pi/2^{d+1})]^2$ and $C_7=\langle\cos(\gamma\log7)\rangle$. This follows by retaining the mixed first Fourier modes of the conditional law. At even depth the frequency is $P$. At large sharp cutoff $T$, the critical-line input and Landau estimate give $C_7=-T\log7/(2\pi\sqrt7 N(T))+O(\log^2(3T)/N(T))$ with analytic multiplicity.

`ARGUED` The three cyclic supports of $O$ give levels $(\pm2\pm1)/21$, $(\pm6\pm1)/21$ and $(\pm10\pm1)/21$. Thus one probability in this specified preparation identifies the twelve native frames at odd depth if $C_7\ne0$. The spacing $2/21$ before multiplication by $B_d|C_7|$ is optimal among nonnegative pair weights with this density and these common carriers. Indeed their total is at most one. If their three support sums are $R_1\le R_2\le R_3$, then $[-R_j,R_j]$ contains at least $4j$ levels. Spacing $\delta$ requires $2R_j\ge(4j-1)\delta$, which gives $\delta\le2/21$. `CERT` At depth one on the first 128 positive ordinates, the adjacent probabilities differ by between $0.00124359478767$ and $0.00124359478769$. An absolute error strictly less than half that spacing in the empirical probability determines the frame. The sample and joint offsets specify the measurement model. [Exact level spacing and interval computation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300715783)

`MODEL` The original six distinct prime clocks can distinguish the same frames in a finite sample. Use left primes $p=(2,3,5)$, right primes $q=(7,11,13)$ and radians for the offsets. Draw them once from the joint density $1+\tfrac19\sum_{ij}\cos(v_i-w_j-a_i+b_j)$ with $a=(0,18,57)\pi/32$ and $b=(14,43,13)\pi/32$. Keep these offsets throughout the word and its repetition. The density is nonnegative and each single offset is uniform. `ARGUED` At odd depth the probability that the starting ray and its next two arrivals are mutually orthogonal is $P-(B_d/9)\sum_{ji}O_{ji}\langle\cos(\gamma\log(p_i/q_j)+a_i-b_j)\rangle$, by the same two-axis integral. `CERT` For the first 128 positive zero ordinates at depth one the smallest of the 66 pair gaps lies between $0.00002607263879844439$ and $0.00002607263879844440$. `ARGUED` With $x=q_j/p_i>1$ fixed and nonintegral, the classical fixed-frequency Landau formula gives $\sum_{0<\gamma\le T}x^\rho=O_x(\log T)$. By [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), $x^\rho/\sqrt{x}=x^{i\gamma}$. Divide by $\sqrt{x}N(T)$, take the conjugate and the phase-shifted real part. Since $N(T)\sim T\log T/(2\pi)$, each mixed coefficient is $O_{p_i,q_j}(1/T)$ for the full cumulative sample with multiplicity. The finite resolution uses the prescribed correlated offsets and actual zero sample. [Fixed-frequency Landau formula, Eq. (1.1)](https://arxiv.org/abs/math/0405459) · [Relative phases and frame visibility](appendix-a-native-frame-return-tests.md#frame-ou-native-character-visibility) · [Binary trial counts](#ou-native-frame-binary-trial-count) · [Finite event probabilities and interval computation](https://github.com/the-omega-institute/trureturing-experiments/blob/ef3e9a7b087cac078b5602ffe1c992d7fdaf7768/experiments/omega-unification/six-prime-native-event/README.md)

`MODEL` Allow signed pair weights in the same common-carrier event. In input-axis row order set $A=4M/69$ with rows $(-10,-3,1),(0,0,0),(-4,4,-1)$. For $u_i=e^{2\pi i v_i}$ and $z_j=e^{2\pi i w_j}$, the density $1+\operatorname{Re}(u^*Az)$ has individual uniform marginals. At odd depth the probability is $P-B_d C_7\sum_{ij} A_{ij}O_{ji}$, and at even depth it is $P$. `ARGUED` Nonnegativity of $1+\operatorname{Re}(u^*Az)$ on the two phase triples is equivalent to $\max_{z\in\mathbb T^3}\|Az\|_1\le1$. For $M$ the maximum reduces to that of $\sqrt{116+80x}+\sqrt{25-24x}+\sqrt{2-2x}$ on $[-1,1]$, where $x$ is the cosine of the relative phase of the two active rows. The three tangent upper bounds $\sqrt t\le(t/q+q)/2$ at $q=150/13,9/2,5/4$ cancel the linear term in $x$ and sum to $403619/23400<69/4$. The integer scores of the twelve Hurwitz frames form the odd integers from $-11$ to $11$, as also checked with the strict OmegaMath representatives. The smallest normalized gap is $8/69$, which is $28/23$ times the nonnegative optimum. `CERT` This gives an actual event probability gap between $0.0015139414806$ and $0.0015139414807$ at depth one on the first 128 positive zero ordinates. `ARGUED` For any allowed signed matrix the twelve centered scores have sum of squares $4\|A\|_F^2\le4$, while a spacing $\delta$ requires at least $143\delta^2$. The signed-spacing appendix sharpens this estimate to $46800/403619<\Delta_{\rm opt}<2/(11\sqrt2-3)$. `OPEN` Its exact value is unknown. [Signed density certificate and strict finite table](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301825082) · [Sharper signed bounds and two probability readouts](appendix-a-native-frame-return-tests.md#ou-signed-frame-gap-readout)

### Distinguishing two starting frames with one prime {#ou-six-prime-rational-seed-parity}

`ARGUED` Allow any nonzero rational quaternion ray $x$ as the start. For coordinate imaginary axes $e_i$ let $D_{ij}=1$ when the lines through $x^{-1}e_i x$ and $e_j$ are parallel or perpendicular, and zero otherwise. Write $r_i,c_i$ for the row and column sums. Use $a=(1+2(-1/2)^d)/12$. For any fixed value of a single prime phase $z_p$, averaging over the other five Haar phases gives the probability $P_d(x)+k_p w_d(z_p)$ of equal directed arcs. Here $P_d(x)$ is the Haar probability at this start, and $w_d$ is the cosine sign product with a positive sign at ties. All six $k_p$ vanish at odd depth. At even depth, in the order $(2,3,5)$ for the left and $(7,11,13)$ for the right, they are

$$
 k_{L,i}=\frac{(-1)^{d/2}}{2^{d+1}}\,[1-a(1+r_i)],\qquad
 k_{R,i}=\frac{(-1)^{d/2}}{2^{d+1}}\,[1-a(1+c_i)] .
$$

Each prime carries its own coefficient in the two Landau estimates above.

To see this, use Fourier inversion on $A_4$. The one-dimensional characters retain their Haar-word expectations when the bits $b_1,\ldots,b_d$ on a single axis are fixed. The rotation representation supplies the matrix $2^{-d}(\prod b_j)J_i^d$, where $J_iv=e_i\times v$. At odd depth this matrix is skew-symmetric, so its two inversion terms at $g,g^{-1}$ cancel in every test invariant under inversion of the constrained endpoint. At even depth $J_i^d=(-1)^{d/2}(I-e_ie_i^T)$. The trace of a tetrahedral rotation on that plane is $2$ at identity, $-2$ at the half turn about $i$, and zero for all other elements. Since Fourier inversion gives the rotation character weight $3/12$, conditioning adds signed mass $2^{-d-1}(-1)^{d/2}\prod b_j$ at identity and removes it from the indicated half turn. A left half turn then accepts the identity and the $r_i$ compatible right half turns, each of mass $a$. It cannot share an axis with a third turn, since its conjugated coordinate axis has rational unit coordinates while a unit body diagonal has coordinates of absolute value $1/\sqrt3$. Exchanging sides gives the column sums.

For $x=(1,2,2,4)$ the row sums are $(1,0,0)$ and the column sums $(0,1,0)$. Its conjugate $\bar x$ transposes $D$ and preserves the Haar baseline. Use uniform offsets on five primes and density $1+\cos(2\pi v)$ on prime two alone. At even depth the two order-$T/(2\pi N(T))$ coefficients then differ in absolute value by

$$
 \frac{a}{2^{d+1}}\,\frac2\pi\tan\!\frac{\pi}{2^{d+1}}\,
 \frac{\log2}{\sqrt2}.
$$

This comparison assumes the two starting rays can be prepared and the six offsets controlled separately. [Rational seeds, quaternion enumeration and the prime-two comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300195599)

## Finite zero prefixes change the gate-depth boundary {#ou-finite-zero-gate-depth}

See [gate depth and first return in finite zero samples](appendix-d-finite-gate-depth-and-return.md#ou-finite-signed-depth-and-noise).

## Reading the first return from scalar observations {#ou-finite-return-horizons-and-rh-pair-confusion}

See [first return from scalar observations](appendix-d-finite-gate-depth-and-return.md#ou-finite-scalar-first-return).

### Holding both gate marginals fixed {#ou-projective-gate-depth-fixed-marginals}

Keep the equal-prior comparison of one step with two. Suppose the early and late gates are each uniform on the 64 gates and may be correlated. Write $t$ for the total variation of their joint word law from the independent law. Each one-step label has fixed one-step probability $1/64$ and original two-step probability $1/256$. Every original strict one-step decision therefore persists for $t<3/256$. The smallest original two-step probability outside that support is $1/128$. The sharp condition for retaining every strict decision is $t<1/128$.

Both critical values are attained by exchanges that preserve the marginals. For a given one-step action, the 16 two-step words that produce it use distinct early gates and distinct late gates. In the submatrix of these gates, increase the weights of the 16 words and remove the same total mass uniformly from the other entries. Each row and column sum is preserved. Moving mass $3/256$ into those words makes the one-step label a tie. Reversing the same kind of exchange can reduce a two-step probability outside the support to zero at total variation $1/128$.

At total variation at most $3/256$, the relative actions across strict decisions are still those under the independent law. At most one original strict label can disappear from each class, and each original crossing relative action pairs at least 32 labels. Just above $3/256$, the exchange can flip one label inside the support to a two-step decision, making all 143 nonidentity projective relative actions cross the boundary. In the sign-quotient Euclidean metric with a common perturbation channel, the optimum squared separation can therefore drop from $1-1/\sqrt2$ to $1/(4+\sqrt5)$. [Proof and counts with fixed marginals](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7289761152)

## Gate-Word Frequencies and Stability in a Finite Height Interval {#ou-poisson-stable-words-in-finite-window}

`ARGUED` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Let $T\le U\le2T$, $0<a\le\sqrt T$ and $I=[U-a,U+a]$. At width $w$, the Poisson kernel is $P_w(t)=w/[\pi(w^2+t^2)]$ and the bandwidth is $H_w=\lfloor\log(w/(48\log\log T))/\log 30030\rfloor$. Suppose $H=H_a\ge C2^d$ for a sufficiently large fixed constant $C$. For a prescribed complete word of depth $d$, take $E$ to be its full phase event or the stable part obtained by keeping the middle half of each of its six folded intervals. Their Haar masses $m$ are $64^{-d}$ and $2^{-6}64^{-d}$, respectively. Write $\nu_E$ for the counting measure on signed zero ordinates whose phases lie in $E$, with analytic multiplicity. Then

$$
\nu_E(I)=\frac{ma}{\pi}\log T\,
\left(1+O\!\left(\frac{2^d}{H}+\frac1{\log T}\right)\right).
$$

Take the narrower width $b=a/H^2$ and put $\Delta=a/H$. Since $H_b=H-O(\log H)$, the box estimate above and the Poisson normalizer give, uniformly for centers $u$ within $2a$ of $U$,

$$
(\nu_E*P_b)(u)=\frac{m\log T}{2\pi}
\left(1+O\!\left(\frac{2^d}{H}+\frac1{\log T}\right)\right).
$$

The shifted centers can use a comparable height scale. This changes $\log T$ and the bandwidth by bounded amounts. The same relative estimate holds at width $a$ for the original center $U$. [Poisson smoothing and the normalizer](ch03-s04-poisson-preparations-and-clock-readouts.md)

For $t=\gamma-U$, let $J_\pm(t)$ be the integral of $P_b(t-v)$ over $|v|\le a\pm\Delta$. When $|t|\le a$, the enlarged interval contains $[t-\Delta,t+\Delta]$, so $J_+(t)\ge1-O(b/\Delta)$. Integrating the Poisson count over the enlarged set of centers and summing over the ordinates gives the upper bound for $\nu_E(I)$.

The contracted interval gives the lower bound. Everywhere $J_-(t)\le1$. If $a<|t|\le2a$, the distance to the contracted interval is at least $\Delta$, so $J_-(t)\ll b/\Delta\ll (ab/\Delta)P_a(t)$. If $|t|\ge2a$, then $J_-(t)\ll ab/t^2\ll bP_a(t)$. The contribution from ordinates outside the window to the contracted integral is therefore $O((ab/\Delta)m\log T)$. Subtracting this contribution and combining with the upper bound gives the count above. Both $\Delta/a$ and $b/\Delta$ equal $1/H$.

Applying the same count to the full phase space normalizes the frequency of each word within $I$. In the stable part, a circle phase error smaller than $2^{-d-3}$ in every initial coordinate preserves the entire word. The interval $I$ lies at positive height, where a single ordinate has analytic multiplicity $O(\log T)$. Thus the same window contains at least $ca64^{-d}$ distinct stable ordinates for every word. If a word occurs at most $R$ times, the additional condition $a\ge C'R64^d$ gives enough distinct ordinates for the repetitions. [Zero counting and the multiplicity bound](ch03-riemann-zeros-fejer-and-landau.md)

The count also controls height conditional on the word. A subinterval of half-width at least $a/H$ still has bandwidth $H-O(\log H)$, so the same estimate applies with its own center and width. A shorter subinterval fits inside one of half-width $a/H$, whose count is $O(ma\log T/H)$. Divide by the count for $E$ in the parent window. On every subinterval, the probability of the rescaled height $(\gamma-U)/a$ conditional on $E$ then differs from uniform probability on $[-1,1]$ by $O(2^d/H+1/\log T)$, uniformly in the word.

### Stable Words Under a Shared Ordinate Error {#ou-poisson-word-shared-height-error}

`ARGUED` A height error moves all six phases when they are read from the same zero. Allow a height change $|h|\le\eta$, and write $\lambda_p=\log p/(2\pi)$ and $a_{\rm ph}=2^{-d-1}$. The phase for $p$ moves over $[-\lambda_p\eta,\lambda_p\eta]$. The whole word survives every such $h$ exactly when each coordinate survives the corresponding range of phase shifts. A change in any single coordinate already changes the word.

In one circle coordinate, the zeros of the first $d$ cosine tests occur at the multiples of $a_{\rm ph}$ except the folding points $0,1/2$, where all these cosines are nonzero. The two outermost folded bins each come from one circular arc of length $2a_{\rm ph}$. Every other bin comes from two reflected arcs of length $a_{\rm ph}$. Trim $\lambda_p\eta$ from each end of every arc. Write $c_p=1$ if the word uses an outermost bin for $p$, and $c_p=2$ otherwise. Its exact Haar mass stable under the ordinate error is

$$
64^{-d}\prod_p\left(1-c_p\lambda_p\eta/a_{\rm ph}\right)_+ .
$$

Here $(v)_+=\max(v,0)$. Endpoint assignments affect a set of Haar measure zero. For $d\ge2$, every complete word retains positive phase volume exactly when $\eta<a_{\rm ph}/(2\max_p\lambda_p)$. At $d=1$, both bins reach a folding point, so the threshold is $a_{\rm ph}/\max_p\lambda_p$.

Let $\ell_p>0$ be the six side lengths of a trimmed phase box and suppose every $H\ell_p$ exceeds a sufficiently large fixed constant. Both the Poisson mass and the relative frequency in the finite height window agree with the Haar mass up to relative error

$$
O\!\left(\frac1{\log T}+\sum_p\frac1{H\ell_p}\right).
$$

In the coordinate-by-coordinate shift, the box bound enlarges each of the other five sides to $\ell_q+H^{-1}$. The expected cost of the $p$th boundary strips is $O(H^{-1}\prod_{q\ne p}(\ell_q+H^{-1}))$ by the first absolute moment of the displacement. Dividing by the box volume and summing gives the Poisson error. The broad and narrow kernels then recover the sharp cutoff, with the broad count of the same trimmed event bounding outside contributions. The absolute strip estimate also applies when a side is too short for the relative estimate.

### Which Bits Change First Under a Small Height Offset {#ou-poisson-word-height-bit-errors}

`ARGUED` Suppose $|\lambda_p h|\le1/n$ for every prime $p$, with $n=2^{d+1}$. Up to Haar-null endpoints, a coordinate can cross at most one cut. The position-$j$ cosine has $2^{j+1}$ cuts, disjoint from those of other positions. In coordinate $p$, the probability of changing just bit $j$ is therefore $2^{j+1}|\lambda_p h|$, and the probability of keeping every bit is $1-(n-2)|\lambda_p h|$. For a nonzero offset, conditional on an error in that coordinate, the terminal bit accounts for a fraction $2^d/(2^{d+1}-2)$, tending to $1/2$ with increasing depth.

The six Haar coordinates are independent. Let $D$ count the binary positions that differ between the two complete words. Its generating function is

$$
\mathbb E_{\mathrm{Haar}}[z^D]=
\prod_p\left[1+(n-2)|\lambda_p h|(z-1)\right].
$$

For a prescribed error pattern, multiply the six probabilities for its respective bit positions or unchanged coordinates. In particular, the mean number of bit errors is $(n-2)|h|\sum_p\lambda_p$.

Use the zero locations from [@thm-ou-ch03-imported-rh]. The smoothing and cutoff argument below shows that, in the finite height window, the joint discrete law of the source and shifted words is within $O(2^d/H+1/\log T)$ in total variation of the Haar model. For any set of joint labels, compare phases before and after the squared Fejér jitter. A changed label must cross a cut of an original or shifted test in some coordinate, with at most $2(n-2)$ cuts per coordinate. The box bound for each cut neighborhood and the mean jitter width give a uniform cost of $O(n/H)$. The smoothed density contributes $O(1/\log T)$. When the broad and narrow Poisson kernels restore the sharp cutoff, the unfiltered zero count controls outside contributions. The estimate holds uniformly over all sets of joint labels, so it also bounds the total variation error for every bit-error statistic.

### Whole-Word Agreement After a Fixed Height Offset {#ou-poisson-word-fixed-height-offset}

`ARGUED` At an actual zero $\gamma$, evaluate the word at $\gamma$ and at $\gamma+h$ for a prescribed real offset $h$. Write $n=2^{d+1}$. Keep $n$ equal cells on one phase circle. Cells numbered $k$ and $n-1-k$ fold into the same bin and give the same cosine signs.

At phase offset $j/n$, the target cell is $k+j\bmod n$. For $j=0\bmod n$, each cell retains its label. The remaining offsets preserve the label exactly when $k+j\equiv n-1-k\bmod n$, or $2k\equiv n-1-j\bmod n$. Since $n$ is even, odd $j$ has exactly two solutions and nonzero even $j$ has none. Let $C_n(s)$ be the agreement probability at offset $s$ for a uniform circle phase. Its grid values are

$$
C_n(j/n)=
\begin{cases}
1,&j=0\bmod n,\\
2/n,&j\text{ odd},\\
0,&j\text{ nonzero and even modulo }n.
\end{cases}
$$

If the fractional part of $ns$ is $\beta$, a uniform position in the source cell lands at adjacent integer offsets with probabilities $1-\beta$ and $\beta$. Thus $C_n$ is the periodic piecewise-linear interpolant of the grid values. For $|s|\le 1/n$, it is $C_n(s)=1-(n-2)|s|$.

The six Haar phases are independent, giving whole-word agreement probability $\prod_p C_n(\lambda_p h)$ at the shared offset $h$. The probability for a zero sampled with analytic multiplicity in the finite height window differs from this product by $O(2^d/H+1/\log T)$, uniformly in $h$. With the source word fixed, each coordinate is an intersection of its original reflected cells with translated cells bearing the same label. It is a union of a bounded number of intervals, each of length at most $1/n$. The six-dimensional strip estimate gives absolute Poisson mass error $O(64^{-d}(2^d/H+1/\log T))$. The broad Poisson mass of the full source word controls leakage in the narrow-kernel estimate, so passing to the sharp count retains the same order of absolute error. Sum over the source words and divide by the total zero count in the window to obtain the error bound for agreement.

Whole-word agreement records whether an address changes. The two orthogonal transported tangents of the octant can also measure the size of the change. Register the ordered tangents as quaternion coordinate axes $e_0,e_1$. Prepare both with a common native gate word $F$, apply the six-sign gates $H_s,H_t$ separately, and read $D_F=\langle H_sFe_0,H_tFe_1\rangle$. Up to the sign of either tangent there are $36$ attainable ordered pairs of lines. With the same hidden $s,t$ held fixed across measurements, eight settings are necessary and sufficient to detect every unequal pair. Number the six-sign addresses from $0$ to $63$ in lexicographic order with $-1$ first. One such panel uses the empty word and $(0),(1),(2),(6),(9),(0,1),(1,9)$, with each word applied from left to right. Every reading is zero for equal addresses. For unequal addresses at least one has absolute value at least $1/2$. [Orbit and minimum panel calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293541279)

With fewer than eight settings, private randomization can reduce the chance of missing a mismatch. Keep the unknown address pair fixed independently of the observer and require every equal pair to pass. With $k=1,\ldots,8$ queries, the minimum worst-case probabilities of missing an unequal pair are $7/9,5/9,1/3,2/9,3/25,2/41,1/41,0$, respectively. Before the first detection all exact products are zero, so even an adaptive policy on this transcript amounts to a random choice of a panel. Thresholding at $1/4$ preserves these guarantees under absolute reading error strictly below $1/4$. [Matching bounds on the miss probabilities](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293845771)

Alternatively, sample one of the attainable line pairs uniformly and independently of the two addresses. Let $d,e$ count the sign differences in the first and last triples of $s,t$. Put $a=(1-d/2)^2$ and $b=(1-e/2)^2$. Averaging over the line pairs gives $\mathbb E_F D_F^2=(2+a+b-4ab)/9$. If a detector clicks with probability $(1+D_F)/2$, encode a click as $+1$ and a nonclick as $-1$. The product of two independent outcomes at the same $s,t,F$ has conditional mean $D_F^2$.

For the fixed-offset experiment, obtain the addresses from the signs of $\cos(\gamma\log p)$ and $\cos((\gamma+h)\log p)$. Count positive zero ordinates with analytic multiplicity. With critical-line location from [@thm-ou-ch03-imported-rh], Landau's formula at the fixed prime phases and Weyl's criterion give the six-dimensional Haar limit. The bit flips are independent there, with probabilities $r_p=\operatorname{dist}(h\log p,2\pi\mathbb Z)/\pi$. For $L=(2,3,5)$ and $R=(7,11,13)$ put $A_J=1-\tfrac34\sum_{p\in J}r_p+\tfrac12\sum_{p<q\in J}r_pr_q$. The limiting square reading is $S(h)=(2+A_L+A_R-4A_LA_R)/9$. Near zero it is a polynomial of degree at most four in $|h|$, with leading term $|h|\log(30030)/(4\pi)$. A finite table whose phases avoid the sign boundaries gives zero throughout a neighborhood of the origin. At $h=0.1$, for example, the first $100000$ tabulated positive ordinates give $0.07647056$, compared with the population limit $0.07322467$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293541279) · [Odlyzko's table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

### Recovering the Direction of a Small Offset from Paired Words {#ou-poisson-word-offset-direction}

`ARGUED` In the Haar phase model, take $d\ge1$, $m=2^d$, and $n=2m$. Number the words for one coordinate by $0,\ldots,m-1$ in increasing order of the folded coordinate. Suppose $|s|\le1/n$ and write $u=n|s|$. Given the source word, its two reflected original cells are equally likely. In each original cell, a fraction $u$ of the phases cross a cell boundary in the direction of the shift. For an interior source word, the two original cells lead to the left and right neighbors, respectively. For an endpoint word, one original cell leads to its only neighbor and the other crosses a fold and keeps the same word. The conditional transition matrix is therefore $P_s=I-(u/2)L_{\mathrm{path}}$, where $L_{\mathrm{path}}$ is the degree matrix minus the adjacency matrix of the path on the $m$ words. Reflection $x\mapsto-x$ preserves the source and target word labels and interchanges $s$ and $-s$, so the paired words have the same joint law in both directions.

If the readout also keeps one bit recording the source phase's reflection semicircle, the source word and that bit identify an original cell. In an interior original cell, the two shifts each move to a different neighboring word with probability $u$. In an endpoint original cell, one shift always keeps the word and the other moves to its only neighbor with probability $u$. The conditional total variation distance between directions is $u$ in every original cell. Both directions have the same uniform source cell law, so the total variation distance between the tagged joint laws is exactly $u$.

For six independent Haar coordinates, let $J$ be the nonempty set of primes at which the source semicircle bit is retained, and suppose $u_p=n|\lambda_p h|\le1$ in every coordinate. For $p\in J$, write $(\ell_p^+,\ell_p^-)$ for the probabilities of keeping the source word under the positive and negative shifts, conditional on the original source cell. Both probabilities equal $1-u_p$ in the $n-4$ interior original cells. The two endpoint cases each occupy two original cells and give $(1,1-u_p)$ and $(1-u_p,1)$, respectively. The untagged coordinates contribute identical independent factors under both directions. Any record in which a tagged coordinate changes word occurs under just one direction. The common mass of the two joint laws therefore comes from records in which every tagged coordinate keeps its word. Averaging over the independent uniform source cells gives

$$
\operatorname{TV}=1-\mathbb E\min\left\{\prod_{p\in J}\ell_p^+,\prod_{p\in J}\ell_p^-\right\}.
$$

Projecting onto any tagged coordinate gives the lower bound $\max_{p\in J}u_p$. Each stay probability is at least $1-u_p$, giving the upper bound $1-\prod_{p\in J}(1-u_p)$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) locates the nontrivial zeros in the finite height window above. Applying the readout there adds just two source cuts per tagged coordinate. The earlier strip estimate and sharp cutoff argument apply to every event of the observed labels, so the joint law in each direction stays within $O(2^d/H+1/\log T)$ of its Haar model in total variation. The triangle inequality gives the same order of error for the distance between directions. [Written derivation](https://github.com/the-omega-institute/trureturing-books/issues/4500#issuecomment-7291311891)

A single stored bit can summarize all six source semicircle directions. Keep reading the full folded word before and after the shift. Write $a_p=n\lambda_p$, and let $B_p\in\{-1,1\}$ be the direction in which a positive shift attempts to move in coordinate $p$. Given the source word, these directions are independent and equally likely. Put $U=|h|\sum_p a_p\le1$. Over all binary encoders that can depend on the source word, the optimal direction total variation satisfies

$$
\operatorname{TV}_{\mathrm{opt}}=|h|\,\mathbb E\left|\sum_p a_p B_p\right|+R,\qquad |R|\le2U^2.
$$

At an endpoint coordinate take $r_p$ to be the direction of the unique neighbor. In the interior take $r_p=1$. Store $\operatorname{sgn}(\sum_p a_p r_p B_p)$. For an arbitrary encoder $f(B)\in\{-1,1\}$, let $c_p=\mathbb E[f(B)B_p]$. The linear approximation assigns each allowed single-coordinate jump its original weight $|h|a_p$ and puts the remaining mass on no change. Its total variation error is at most $U^2$, since the probability of a change in coordinate $p$ together with a change elsewhere is at most $|h|^2 a_p\sum_{q\ne p}a_q$. For any fixed set of endpoint coordinates, the linear total variation is

$$
\frac{|h|}{2}\left(\sum_p |D_p| a_p|c_p|+\left|\sum_{p:\,|D_p|=1}a_p r_p c_p\right|\right),
$$

where $D_p$ is the set of allowed neighbor directions. The first term comes from single jumps and the second from the tagged no-change event. Together they are at most $|h|\sum_p a_p|c_p|$. This is at most $|h|\mathbb E|\sum_p a_p B_p|$, since changing any fixed subset of direction signs preserves the law of the direction vector. The weighted majority encoder above gives $r_p c_p\ge0$ in every coordinate and attains both bounds. In the zero window, first compare the laws of the records with all source tags and then apply the common encoder. Using the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the zero-window estimate, the total variation error remains $O(2^d/H+1/\log T)$. In prime order the sharp coefficient is $(a_2/8+a_3/4+a_5/4+3a_7/8+3a_{11}/8+a_{13}/2)\approx0.5849035927n$. Storing just the direction for prime $13$ gives $a_{13}\approx0.4082243690n$. [Derivation and exact replay](https://github.com/the-omega-institute/trureturing-books/issues/4500#issuecomment-7291746431)

### Density of Offsets That Nearly Recover the Word {#ou-poisson-word-height-recurrence-density}

`ARGUED` Write $A(h)=\prod_p C_n(\lambda_p h)$ for the whole-word agreement probability in the Haar phase model. Over a long interval of offsets, the six phases jointly approach their uniform law. For any nonzero integral vector $(k_p)$, prime factorization gives a nonzero frequency $\sum_p k_p\lambda_p$. The corresponding character average over $0\le h\le R$ tends to zero. Approximation by trigonometric polynomials gives Haar probability on the six-torus.

Take $0<\varepsilon\le1/4$ and require $A(h)\ge1-\varepsilon$. Each factor is at least $1-\varepsilon$, above the maximum $2/n$ obtained outside the two line segments adjacent to phase zero. Put $v_p=(n-2)\operatorname{dist}(\lambda_p h,\mathbb Z)$. The six factors are then $1-v_p$. Set $L=-\log(1-\varepsilon)$ and change variables by $y_p=-\log(1-v_p)$. The condition becomes $\sum_p y_p\le L$, with Jacobian factor $\exp(-\sum_p y_p)$. The two directions in each phase contribute a factor $2/(n-2)$. Slicing the simplex at fixed $\sum_p y_p$ gives the limiting fraction of offsets as $R\to\infty$,

$$
D_n(\varepsilon)=
\left(\frac{2}{n-2}\right)^6\frac1{5!}
\int_0^L t^5 e^{-t}\,dt .
$$

As $\varepsilon\downarrow0$, this fraction is asymptotic to $(2\varepsilon/(n-2))^6/6!$. For a fixed finite height window, write $\xi$ for the uniform agreement error bound. When $\xi<\varepsilon$ and $\varepsilon+\xi\le1/4$, the density of offsets with observed agreement at least $1-\varepsilon$ lies between $D_n(\varepsilon-\xi)$ and $D_n(\varepsilon+\xi)$. The finite list of sampled zeros gives a piecewise-constant observed agreement on the six-dimensional phase space. Its boundaries lie in finitely many coordinate hyperplanes. The observed threshold event therefore also has a long-interval density.

### A Calibrated Word Reveals the Sign of a Height Offset {#ou-poisson-word-height-sign-calibration}

`ARGUED` Write $W(t)$ for the full gate word at height $t$. Suppose the offset has known magnitude $s>0$ and is equally likely to be $+s$ or $-s$. With Haar phases the pair $(W(t),W(t\pm s))$ has the same law under both signs. Reflection of all six phases interchanges the signs and preserves the source word and Haar measure, so the best success probability is $1/2$.

Add the reference word $W(t+s)$ to the report. Under $+s$ the last two words always agree. For any agreed report $(u,v,v)$, the event under $-s$ imposes the extra condition $W(t-s)=v$ on the same source and reference labels, so its probability is at most its probability under $+s$. The optimal rule chooses $+s$ on agreement and $-s$ on disagreement. For any law of the source phases, the optimal success is $1-\tfrac12\Pr[W(t-s)=W(t+s)]$.

By Haar translation invariance this success is $1-A(2s)/2$, where $A$ is the [whole-word agreement probability](#ou-poisson-word-fixed-height-offset). When $2s\max_p\lambda_p\le1/n$, with $n=2^{d+1}$, it is

$$
1-\frac12\prod_p\bigl[1-2(n-2)\lambda_p s\bigr].
$$

Its right derivative at zero is $(n-2)\sum_p\lambda_p$. In a finite height window covered by the preceding estimate using [@thm-ou-ch03-imported-rh], both success probabilities differ from their Haar values by $O(2^d/H+1/\log T)$. For each sign, a change in any report label under Fejér jitter must cross one of at most three translates of the original cuts. Applying the box bound to their neighborhoods, then averaging over the jitter, gives $O(2^d/H)$. The smoothed density and return to the sharp cutoff give the remaining error as for the fixed-offset agreement law.

### Six Reference Bits Preserve Optimal Sign Discrimination {#ou-poisson-word-height-sign-reference}

`ARGUED` Fix the exact shifted word $V_\pm=W(t\pm s)$ and equal sign priors. A reference instrument may take any reading of the source phases, including a randomized reading with the same conditional law in both sign experiments. Couple the two experiments by drawing the same source and reference reading. Their reports then differ only when $V_+\ne V_-$. The total variation distance is at most $\Pr[V_+\ne V_-]$, and the exact forward word $V_+$ attains that bound by the preceding rule.

Now require the reference to be a fixed encoding of $V_+$ alone. Let $d\ge1$ and $0<2s\max_p\lambda_p<1/n$, with $n=2^{d+1}$. Each coordinate can cross at most one cut between $t-s$ and $t+s$. Take the parity of the $d$ bits separately for each of the six coordinates. The six parity bits of $V_+$ and $V_-$ agree exactly when the two full words agree. Comparing the reference parities with those of the observed shifted word therefore attains the same optimal success for any common source law.

For the lower bound under Haar, choose two adjacent labels across a cut in each coordinate. Combining the two choices in six coordinates gives $64$ full words. Every ordered pair of these words can occur as $(V_+,V_-)$ with positive probability. A coordinate with equal labels can stay inside its cell for the entire displacement. A coordinate with different labels can cross the chosen cut, and its reflected cut realizes the reverse order. Independence combines the six events.

Suppose an encoding assigns the same reference label to two distinct words $v,w$ from these $64$ choices. Some source word $u$ occurs with positive probability together with $(V_+,V_-)=(v,w)$. Reflection preserves $u$ and realizes $(w,v)$ with the same probability. The coupled report therefore moves between $(u,v,R)$ and $(u,w,R)$ in both directions with positive mass. These opposite contributions cancel in the difference of the two report laws, so their total variation is strictly less than the probability that the coupled reports differ. The same argument applies to a randomized encoding if the two words can produce a common reference label with positive probability. Consequently the $64$ words require disjoint sets of reference labels, and six bits are necessary and sufficient for a reference encoded from the forward word under Haar.

### A Source-Phase Reference Needs Five Labels {#ou-poisson-word-height-source-reference}

`ARGUED` Keep the strict small-offset condition and the exact source word $U=W(t)$. A reference read from the source phase can use both hypothetical shifted words $V_+$ and $V_-$. It may use the prescribed magnitude $s$, and its rule is the same under both signs. With a Haar source and equal priors, five reference labels are necessary and sufficient to reach the optimal success probability.

Fix a source word $u$. Give it color $0$. Give a different word $v$ the color of its first coordinate that differs from $u$. Across both shifts, a coordinate crosses at most one cut. The sets of coordinates in which $V_+$ and $V_-$ differ from $u$ are therefore disjoint. Every pair of unequal shifted words has different colors among the seven choices.

Assign the seven colors distinct two-element subsets of five reference labels. For an unequal pair with forward color $c_+$ and backward color $c_-$, output an element of the subset for $c_+$ outside the subset for $c_-$. The receiver computes the color of the observed word from $u$ and decides positive exactly when its subset contains the reference label. This classifies both reports correctly on every unequal pair. For equal words the reference can take any label, since the two reports coincide.

For necessity under Haar, fix $u$ and select a neighbor of its label in each coordinate. Consider $u$ and the six words differing from it only in the selected neighbor at one coordinate. Every distinct pair of these seven words occurs in both orientations conditional on $U=u$. In each coordinate, a prescribed change can occur by crossing its chosen cut, reflection exchanges the orientation, and a positive-length interior interval permits no change. The six coordinate events have positive product measure.

Under the common-source coupling, achieving the upper bound requires correct decisions under both signs on almost every unequal pair. For a decision rule with $m$ reference labels, associate to each of the seven words its subset of labels yielding the positive decision. A pair occurring in both orientations requires a label in each subset outside the other. The seven subsets thus form an antichain. Sperner's theorem bounds an antichain on four labels by $\binom42=6$, so four labels cannot suffice. The same bound holds for randomized references because an optimal Bayes decision can be deterministic and still needs a suitable label for each orientation.

### The Reference Alphabet at the Single-Cut Limit {#ou-poisson-word-height-reference-at-cutoff}

`ARGUED` Let $p_*$ be the prime with the greatest $\lambda_p$ and set $2s\lambda_{p_*}=1/n$. Keep a Haar source and encode the forward word alone. The smallest reference alphabet has $64$ labels at depth $d=1$ and $33$ labels at every depth $d\ge2$. Both use six bits at fixed binary width.

Join distinct words when they occur as a shifted pair with positive probability. The reflection argument forces joined words to have disjoint reference labels, even with the source word observed. A proper coloring also suffices. The receiver compares the shifted word's color with the forward reference color, so every unequal shifted pair is distinguished.

Order the folded cells of $p_*$ as $0,\ldots,L-1$, with $L=2^d$. Consider all words sharing one cell as a layer. At displacement $1/n$, only the two outer cells can give equal shifted labels on a set of positive measure, since their arcs have length $2/n$ and the inner arcs have length $1/n$. Unequal labels can occur in either direction across a cut between adjacent cells. The remaining five coordinates have stricter displacements and can also stay inside any cell. At depth one both layers are outer and adjacent, so the original $64$-word lower bound still applies, and the six parities attain it almost surely.

For $d\ge2$, take $32$ words in layer $0$ by choosing between two adjacent labels in each of the other five coordinates. These words are pairwise joined. One word in layer $1$ using any of those choices joins all $32$, giving the lower bound $33$.

Write $c$ for the five parity bits encoded as an integer in $\{0,\ldots,31\}$. Use $c$ as the color in layer $0$. In the last layer, replace color $0$ with $32$ and keep the other colors. Give odd interior layers color $32$ and even interior layers color $0$. Consecutive layers have disjoint color sets, since the last interior layer is even. Within an outer layer the five parities distinguish every joined pair. An interior layer has no positive-probability joins within itself. This construction uses exactly $33$ colors.


### Coloring the Word Graphs at an Arbitrary Offset {#ou-poisson-word-height-reference-graphs}

`ARGUED` Fix $s>0$, with equal sign priors and a common source phase law invariant under reflection. For each source word $u$ of positive probability, form a graph $G_u$ on the shifted words. Join distinct $v,w$ when $(V_+,V_-)=(v,w)$ has positive probability given $U=u$. Reflection preserves $u$ and supplies the reversed pair.

For a reference that reads the source phase, the least positive alphabet size $m$ attaining the coupling bound satisfies
$$
\max_u\chi(G_u)\le\binom{m}{\lfloor m/2\rfloor},
$$
where $\chi$ is the chromatic number. Indeed, fix a deterministic Bayes decision rule for a given reference. For each $u,v$, the labels on which it decides positive form a subset of the reference alphabet. On each edge both orientations require a label accepted at one endpoint and rejected at the other. The subsets at the two endpoints are therefore incomparable by inclusion. By Sperner's and Dilworth's theorems the Boolean lattice on $m$ labels partitions into $\binom{m}{\lfloor m/2\rfloor}$ chains. Giving each vertex the color of its subset's chain properly colors $G_u$.

For sufficiency, color each $G_u$ and assign its colors distinct subsets of size $\lfloor m/2\rfloor$. Given unequal shifted words, use a label in the forward color's subset outside the backward color's subset. The receiver decides positive exactly when the label belongs to the observed color's subset. This attains the coupling bound. The same lower bound applies to randomized references, since both orientations of an edge still require a suitable label under a deterministic Bayes decision.

For a reference encoded solely from $V_+$, the minimum is the chromatic number of the union of the graphs $G_u$. Every collision on an edge causes positive mass to cancel by reflection at that source word. A single coloring of the union distinguishes all mismatch pairs by matching the observed color to the reference color.

At the single-cut limit under Haar, the source-phase reference still needs five labels. Almost surely the forward and backward change sets are disjoint, giving seven colors for every $G_u$. For the seven-word lower bound choose a source word with an outer cell in the largest-displacement coordinate. That cell supports unchanged and adjacent pairs with positive probability, as do the other five cells at their strict displacements.

### Depth-One References at Every Positive Offset {#ou-poisson-word-depth-one-reference-alphabets}

`ARGUED` At depth one each coordinate is the sign of a single cosine. Keep the Haar source, exact source word and equal sign priors. Write $q_p=\lambda_p s\bmod 1$ and reduce each displacement to $[0,1/2]$ by reflection. At a fixed source bit $u$, displacements $0$ and $1/2$ give only equal shifted bits, namely $(u,u)$ and $(1-u,1-u)$ respectively. At $q=1/4$ the shifted bits are always unequal up to a null set. At any other $q$ both unequal pairs occur and exactly one equal pair has positive probability. Its bit equals $u$ for $q<1/4$ and $1-u$ for $q>1/4$. These supports follow by cutting the source semicircle at the two shifted zeros of the cosine.

In a coordinate having both unequal pairs and one equal pair, call the bit of the equal pair its center. For $k$ such coordinates with any remaining coordinates fixed to equal pairs, two words at a fixed source can be joined exactly when their sets of noncenter coordinates are disjoint. The empty set and the $k$ singleton sets give a clique of size $k+1$. Coloring each nonempty set by its first coordinate, with a separate color for the empty set, attains that bound. In the union over source words every center bit can vary independently. The union therefore consists of complete graphs on the $2^k$ words in each fixed layer. If a coordinate has reduced displacement $1/4$, every edge changes that bit. Both the conditional graphs and their union then have chromatic number two.

At positive height offset, at most one prime can satisfy $\lambda_p s\in \tfrac14\mathbb Z$. Two such equalities would make the logarithms of distinct primes have a rational ratio, contrary to unique factorization. The graph formulas therefore give the following minimum reference alphabet sizes.

| Phase condition | Source-phase reference | Forward-word reference |
| --- | ---: | ---: |
| No prime at a quarter-multiple | $5$ | $64$ |
| One prime at an integer or half-integer phase | $4$ | $32$ |
| One prime at an odd quarter-multiple | $2$ | $2$ |

### Computing the Conditional Graphs Between Half-Cell Offsets {#ou-poisson-word-height-reference-half-cell-graphs}

`ARGUED` At arbitrary depth, use the $n=2^{d+1}$ equal cells of one phase circle. Reduce the cell index $k$ modulo $n$. Its folded bin index $b(k)=\min(k,n-1-k)$ determines the coordinate word in the cell interior. At an exact cosine zero, assign that bit its specified nonnegative value. For a fixed shift the source and shifted cell boundaries have Haar measure zero. For a phase shift $q\ge0$ write $nq=a+\beta$ with $a$ integral and $0\le\beta<1$. If the initial position inside cell $k$ is $y\in[0,1)$ in units of the cell width, the shifted cell indices before folding are
$$
k+a+\lfloor y+\beta\rfloor,\qquad
k-a+\lfloor y-\beta\rfloor.
$$
The two thresholds in $y$ are $1-\beta$ and $\beta$. Under Haar measure $y$ is uniform in its source cell. The corrections to the starting pair $(k+a,k-a)$ have the following weights.

| Fractional shift | Ordered corrections | Weights in the same order |
| --- | --- | --- |
| $0\le\beta\le1/2$ | $(0,-1)$, $(0,0)$, $(1,0)$ | $\beta$, $1-2\beta$, $\beta$ |
| $1/2\le\beta<1$ | $(0,-1)$, $(1,-1)$, $(1,0)$ | $1-\beta$, $2\beta-1$, $1-\beta$ |

Fold both shifted cells and add the weights of coinciding output pairs. Conditional on a folded source label $u$, the two original cells $u$ and $n-1-u$ have equal mass. Averaging their two rows of pair laws gives the coordinate law at that source label. The six coordinate laws multiply because the Haar phases are independent and the source word specifies one folded label in each coordinate.

For the height offset $s$, use $q_p=\lambda_p s$ in coordinate $p$. A conditional pair probability is polynomial of degree at most six on each open interval cut out by $2n\lambda_p s\in\mathbb Z$. The individual row weights are positive or identically zero throughout such an interval. The support, all the conditional graphs and their union are therefore constant there, as are the two minimum reference alphabet sizes. At a boundary the displayed weights give the graph by retaining pairs of positive mass.

### Exact Accuracy with Two Reference Labels {#ou-poisson-word-height-reference-two-label-cut}

`ARGUED` Keep the exact source word $U$, the exact shifted word and equal sign priors. The phase law is invariant under reflection, and the reference can read the source phase. For each source word $u$, give the edge $\{v,w\}$ of $G_u$ the conditional mass of the two orientations $(v,w)$ and $(w,v)$. Let $C_u$ be the largest total weight of edges crossing a cut. The best success probability with two reference labels is
$$
\frac{1+\mathbb E[C_U]}2.
$$
Indeed, for fixed $u$ the decoder assigns to each shifted word the subset of labels that yield a positive decision. For each unequal pair, the reference can choose the best label in each orientation. The mean success over its two orientations is one for distinct singleton subsets, and three quarters for a singleton paired with the empty or full subset. It is one half for identical subsets or for the empty subset paired with the full subset. Equal shifted words always contribute one half.

Replace each empty or full subset independently by a uniformly chosen singleton. This leaves the expected success of an edge from such a vertex to an existing singleton unchanged. It raises the expected success on edges between two replaced vertices. Thus there is an optimal assignment using only singletons. Its two parts give a cut, and every crossing edge raises success by half its mass. A deterministic Bayes decoder exists even when the reference is randomized, so the same argument gives the bound in that case.

`ARGUED` Under independent Haar phases, fix $U=u$ and consider the cut that isolates the center word $z$. Suppose the shifted pair in coordinate $i$ has mass $L_i>0$ at $(z_i,z_i)$ and mass $e_{i,a}$ at each of $(z_i,a)$ and $(a,z_i)$ for $a\ne z_i$, with $e_i=\sum_a e_{i,a}$ and $L_i=1-2e_i$. Keep words of positive mass and write $I=\{i:e_i>0\}$. A word $v$ departs from the center on $S=\{i:v_i\ne z_i\}$, with the empty set corresponding to $z$. For $v\ne z$, let $w_v$ be its edge weight to the center and $d_v$ its total edge weight to other noncentral words. Adjacent words depart on disjoint sets. Outside $S$ the other endpoint can either stay at the center or depart. Multiplying these coordinate weights gives
$$
\frac{d_v}{w_v}=\prod_{j\in I\setminus S}r_j-1,\qquad r_j=1+\frac{e_j}{L_j}.
$$
Moving a family $F$ of noncentral words to the center side changes the cut weight by $\sum_{v\in F}(d_v-w_v)-2w(E(F))$, where $w(E(F))$ counts each internal edge once. Since $r_j>1$ for $j\in I$, a single-coordinate departure maximizes the product. Moving one such word at a time shows that the center cut is optimal exactly when
$$
\max_{i\in I}\prod_{j\in I\setminus\{i\}}r_j\le 2 .
$$
The condition is vacuous for $I=\varnothing$. Up to exchanging sides and assigning zero-mass vertices, strict inequality gives a unique optimum. At equality, every word departing in two or more coordinates has $d_v<w_v$. All tied cuts arise by choosing one coordinate $i$ minimizing $r_i$ and moving any subset of the words departing only at $i$. Such words share no edge within a coordinate, while two from different coordinates share an edge of positive weight.

Put $M=\prod_i(1-e_i)$ and $B=\prod_i L_i$. Given $u$, each shifted word equals the center with probability $M$, and both do so with probability $B$. When the center cut is optimal, its crossing mass is $2(M-B)$ and its success probability is $1/2+M-B$. The shifted words agree only at the center, so the excess error over the full calibrated reading is $(1-2M+B)/2$, half the probability that both shifted words leave the center. [Accuracy of the full calibrated reading](#ou-poisson-word-height-sign-calibration)

At depth one with $0<\lambda_{13}s<1/4$, the crossing intervals at the ends of the source semicircle give $e_p=2\lambda_p s$. The unique minimum of $r_p$ is at the prime $p=2$, and the product of the other five factors increases strictly from one. The first tie for the center cut occurs at $s_*$, the unique root in this interval,
$$
\prod_{p\ne2}\frac{1-2\lambda_p s_*}{1-4\lambda_p s_*}=2,\qquad
0.18429729672274<s_*<0.18429729672275 .
$$
At the two rational endpoints the product minus two lies in $10^{-15}(-12,-11)$ and $10^{-15}(80,81)$, respectively. At the root the only other cut moves the word differing solely at prime $2$ to the center side. Just above the root this move improves the cut. As $s\downarrow0$, expanding $M,B$ gives excess error $4s^2\sum_{p<q}\lambda_p\lambda_q+O(s^3)$.

At any depth $d\ge1$, let $n=2^{d+1}$ and suppose every $n\lambda_p s<1/2$. Given a source bin, each neighboring folded bin occurs in one orientation in each of the two reflected source cells, giving conditional mass $n\lambda_p s/2$ per orientation. An outer bin has one neighbor and an interior bin has two. With $c_p$ neighbors the same criterion uses $e_p=c_p n\lambda_p s/2$ and $L_p=1-c_p n\lambda_p s$. At depth $d\ge2$, interior bins maximize every factor and reproduce the depth-one products with $s$ replaced by $ns/2$. The earliest tie over source words is therefore at $2s_*/n$, inside the half-cell range since $s_*<1/(8\lambda_{13})$. For an all-interior word only the product omitting prime $2$ reaches two there. An outer bin at any other prime strictly decreases that product, so precisely the words with all five non-$2$ bins interior attain this threshold. [Conditional weights for half-cell offsets](#ou-poisson-word-height-reference-half-cell-graphs)

Under the independent Haar phase law at depth one, take a reduced displacement $q_*=1/4+\delta$ in one coordinate with $0<q_*<1/2$. Its disagreement probability is $\rho_*=1-4|\delta|$. Suppose the other five displacements are generic. Write $L_i$ for their conditional equal-pair probabilities, $e_i=(1-L_i)/2$ for either ordered unequal-pair probability, and put $L=\prod_i L_i$, $B=\prod_i\min(L_i,e_i)$. Cutting by the distinguished bit crosses edges of total weight $\rho_*$ at every source word. These crossing edges form a connected graph because each word joins the word in the opposite layer whose remaining five labels are all center bits. Each such edge has weight at least $\rho_*B$. A different partition, even after exchange of its two parts, loses at least that much crossing weight. It gains at most $(1-\rho_*)(1-L)$ from edges in the same layer. Therefore, when
$$
(1-\rho_*)(1-L)<\rho_* B,
$$
the bit cut is optimal. This condition holds in an open neighborhood of an odd-quarter displacement, where $\rho_*=1$ at the center and the other five probabilities remain generic by unique factorization. There the gap between the two-label accuracy and the coupling bound is $2|\delta|(1-L)$.

### Optimal Two-Label Encoding of the Forward Word {#ou-poisson-word-forward-two-label-spectrum}

`ARGUED` Keep equal sign priors and a reflection-invariant phase law. The decoder observes the source word $U$ and shifted word $v$. The encoder sees only $V_+$. Take a deterministic label $f(V_+)\in\{-1,1\}$. Given $U=u$, reflection gives $V_+$ and $V_-$ the same marginal law. A report with word $v$ and label $f(v)$ has the full marginal mass of $v$ under the positive sign and at most that mass under the negative sign. A mismatch rules out the positive sign. Deciding positive on a match and negative otherwise is therefore Bayes optimal, with success $(1+\Pr[f(V_+)\ne f(V_-)])/2$. Let $C_u(f)$ be the weight in $G_u$ cut by $f$, counting both orientations. One encoding serves every source word. Averaging edge weights over $U$ before maximizing gives $P_{\rm word}=(1+\max_f\mathbb E[C_U(f)])/2$. [Conditional cuts for a source-phase reference](#ou-poisson-word-height-reference-two-label-cut)

At depth one under the six independent Haar phases, put $Z=V_+\oplus V_-$. A half-turn in any coordinate almost surely flips both endpoint bits and preserves $Z$, so conditional on $Z$ the forward word $V_+$ is uniform on all $64$ words. The symmetric difference of two semicircles displaced by $2\lambda_p s$ gives the mismatch probability. The bits $Z_p$ are independent, with

$$
\rho_p=\Pr[Z_p=1]=4\operatorname{dist}(\lambda_p s,\tfrac12\mathbb Z),
\qquad \lambda_p=\frac{\log p}{2\pi}.
$$

Set $a_p=1-2\rho_p$, $\alpha_S=\prod_{p\in S}a_p$, $\alpha_\varnothing=1$ and $m=\min_S\alpha_S$. The Walsh character $\chi_S(v)=(-1)^{\sum_{p\in S}v_p}$ has $\mathbb E[\chi_S(Z)]=\alpha_S$. Take coefficients $\widehat f(S)=\mathbb E[f(V_+)\chi_S(V_+)]$ under the uniform word law. Since $V_-=V_+\oplus Z$, orthogonality gives

$$
\mathbb E[f(V_+)f(V_-)]=\sum_S\alpha_S\widehat f(S)^2,
\qquad P_{\rm word}=\frac{3-m}{4}.
$$

By Parseval the squared coefficients sum to one, and each character attaining $m$ is optimal. The deterministic optimizers are exactly the $\pm1$-valued functions with Walsh support in $\{S:\alpha_S=m\}$. If all factors are positive, a minimizing set $S$ contains every coordinate with $a_p<1$ and any choice of those with $a_p=1$. If all factors are nonnegative and some vanish, the minimizers are the sets containing a zero factor. If any factor is negative, $m=\min_p a_p$ since every negative product contains a negative factor and all other factors have absolute value at most one. In particular, when $\rho_p=1$ that bit alone gives perfect discrimination.

The encoder keeps its independent random seed private. Sampling a label independently at each word expresses the channel as a mixture of deterministic tables. Maximizing over decoders makes Bayes accuracy convex in the channel, so every positive-weight table of an optimal mixture is optimal. If any $\rho_p>0$, then $m<1$ and each optimal table has zero constant coefficient, so its two labels occur equally often. A row allowing both labels produces two positive-weight tables differing only there. They cannot both be balanced. Thus every optimal channel is deterministic on the whole alphabet. At $s>0$, having all $\lambda_p s\in\tfrac12\mathbb Z$ would give a rational ratio of logarithms of distinct primes, contrary to unique factorization. If all $\rho_p=0$, the words coincide and every channel has accuracy $1/2$.

As $s\downarrow0$, each $\rho_p=4\lambda_p s$ and each $a_p\in(0,1)$. Full parity is the unique optimum up to label exchange. Let $K=\sum_p Z_p$. Full calibration distinguishes the endpoints when $K>0$, and parity distinguishes them when $K$ is odd. The loss of accuracy relative to full calibration is therefore

$$
\frac12\Pr[K\in\{2,4,6\}]
=8s^2\sum_{p<q}\lambda_p\lambda_q+O(s^3),
$$

where the quadratic term comes from exactly two mismatches. The optimal source-phase center cut loses $4s^2\sum_{p<q}\lambda_p\lambda_q+O(s^3)$ relative to full calibration, so the forward-word restriction costs that much again relative to the center cut. These coefficients describe the folded Haar calibration. The earlier finite-window estimate uses classical RH to control zero sampling. [Full calibration and the finite-window estimate](#ou-poisson-word-height-sign-calibration)

### The Folded-Bin Spectrum and Optimal Parity at Small Offsets {#ou-poisson-word-folded-bin-spectrum}

`ARGUED` Take six independent Haar phases and equal sign priors. The encoder sees only $V_+$ and the decoder retains the source word $U$. At depth $d\ge1$, put $n=2^{d+1}$ and $N=n/2$. After averaging over $U$, each folded coordinate of $V_+$ is uniform on $0,\ldots,N-1$. For prime $p$, going from the forward phase to the backward phase means moving back $2n\lambda_p s=a_p+\beta_p$ cells, with $a_p$ integral and $0\le\beta_p<1$. Given forward bin $u$, the two original cells $u,n-1-u$ are equally likely, with uniform position inside each. Fractions $1-\beta_p,\beta_p$ land respectively $a_p,a_p+1$ cells back. Reduce $k$ modulo $n$ to $0,\ldots,n-1$ and write $b(k)=\min(k,n-1-k)$. Reflection interchanges the two original cells, giving the transition operator

$$
A_j h(u)=\tfrac12[h(b(u+j))+h(b(u-j))],\qquad
K_p=(1-\beta_p)A_{a_p}+\beta_p A_{a_p+1}.
$$

At the endpoints $b(-1)=0$ and $b(N)=N-1$, so crossing a fold can preserve the bin. Extending $\phi_\ell(u)=\cos(2\pi\ell(u+1/2)/n)$ by reflection through $b$ gives the same periodic cosine. Cosine addition gives $A_j\phi_\ell=\cos(2\pi\ell j/n)\phi_\ell$. Fourier orthogonality on the circle gives an orthogonal basis of $N$ folded modes (DCT-II), indexed by $0\le\ell<N$. Independence gives the full-word operator $K=\bigotimes_p K_p$. Its least eigenvalue is the minimum over all products of coordinate eigenvalues,

$$
\begin{aligned}
\eta_{p,\ell}&=(1-\beta_p)\cos(2\pi\ell a_p/n)+\beta_p\cos(2\pi\ell(a_p+1)/n),\\
\mu_{\boldsymbol\ell}&=\prod_p\eta_{p,\ell_p},\qquad m=\min_{\boldsymbol\ell}\mu_{\boldsymbol\ell}.
\end{aligned}
$$

In the uniform word inner product, $\langle f,Kf\rangle=\mathbb E[f(V_+)f(V_-)]$. By the preceding decision rule, a deterministic sign encoding $f$ has accuracy $(3-\langle f,Kf\rangle)/4$. Since $\|f\|=1$, we have $P_{\rm word}\le(3-m)/4$, with equality exactly when the least eigenspace contains a function taking values $\pm1$ at every word. A private channel is a mixture of deterministic tables, so convexity of Bayes accuracy gives the same optimum. For $d\ge2$, if every $a_p=0$ and $0<\beta_p<1/2$, each coordinate spectrum is positive and strictly decreasing in $\ell$. The unique least mode uses $\ell=N-1$ in every coordinate. Its factors have varying modulus $|\phi_{N-1}(u)|=|\sin(\pi(u+1/2)/N)|$, so no multiple of their product is sign-valued and the bound is strict. [Forward-word decision rule](#ou-poisson-word-forward-two-label-spectrum)

Now suppose every $a_p=0$ and $0<\beta_p<1$. Each changed coordinate traverses one neighboring edge. Write $J$ for the number changed, $P(u)=(-1)^{\sum_p u_p}$ for bin parity and $g=fP$. The cut mass $C(f)=\Pr[f(V_+)\ne f(V_-)]$ satisfies

$$
C(f)-C(P)=\mathbb E\!\left[(-1)^J\mathbf 1_{\{g(V_+)\ne g(V_-)\}}\right].
$$

Starting at $V_+$, update coordinates to their $V_-$ values in a fixed order. If $J$ is even and the endpoint values of $g$ differ, the path crosses at least one edge on which $g$ changes. Fix such an oriented edge along coordinate $i$, with other coordinates $x_j$ at this step. The prescribed move in coordinate $i$ has mass $\beta_i/(2N)$. Let $\deg(x)$ count the neighbors of a bin, one at an endpoint and two in the interior. For coordinate $j$, the mass of a change with specified endpoint $x$ is $c_j(x)=\beta_j\deg(x)/(2N)$, and the mass of a hold there is $h_j(x)=1/N-c_j(x)$. Both orientations of each neighboring pair have equal mass, so these formulas apply whether the path uses the initial or final value.

Changing only $i$ loses $w=\beta_i\prod_{j\ne i}h_j(x_j)/(2N)>0$ at this edge. An even-length path through it changes an odd subset of the other coordinates. By independence the total mass of these paths divided by $w$ is the sum over odd subsets of $\prod_{j\in S}c_j(x_j)/h_j(x_j)$. Put $t_j=\max_x c_j(x)/h_j(x)$. For $N\ge3$ this is $t_j=\beta_j/(1-\beta_j)$, and for $N=2$ it is $t_j=\beta_j/(2-\beta_j)$. A sufficient condition is therefore that for every $i$,

$$
\sum_{\substack{S\subseteq\{j:j\ne i\}\\ |S|\ {\rm odd}}}\prod_{j\in S}t_j<1.
$$

If $g$ is nonconstant, the connected grid has an edge on which it changes. Summing over all such oriented edges bounds the even-step gain strictly below the single-step loss. Thus the only optimal encodings are $\pm P$. A private channel with a randomized row puts positive weight on two tables differing only at that row, so at least one is suboptimal. For example, $0<s<1/(14n\max_p\lambda_p)$ suffices. Each of the five other coordinates has $t_j\le1/6$, so the odd-subset sum is at most $5/6+10/6^3+1/6^5<1$.

The transition spectrum gives a larger sufficient interval in the same adjacent-bin model. Take $d\ge2$, put $h=1+\cos(\pi/N)$, and choose one coordinate $q$. If $0<\beta_i\le1/2$ for every $i\ne q$ and $0<\beta_q\le1/h$, the only optimal deterministic tables are $\pm P$, even when both upper bounds are attained.

Neighboring bins have opposite parities. With $S=\operatorname{diag}((-1)^u)$, the matrix $B_i=SK_iS$ has entry $-\beta_i/2$ on each neighboring pair. Let $D_i$ be the diagonal matrix of its row sums, so $D_i(u,u)=1-\beta_i\deg(u)$. Then $B_i-D_i=(\beta_i/2)L$, where $L$ is the Laplacian of the bin path. Write $B=\bigotimes_i B_i$ and $D=\bigotimes_i D_i$. Conjugation takes $f$ to $g=fP$ and $P$ to the constant table $\mathbf1$. Since $B\mathbf1=D\mathbf1$ and $g(u)^2=1$, the cut masses under the uniform word law satisfy

$$
C(P)-C(f)=\frac{g^\top B g-\mathbf1^\top B\mathbf1}{2N^6}
         =\frac{g^\top(B-D)g}{2N^6}.
$$

For $i\ne q$, we have $D_i\succeq0$, and $B_i$ has the same least eigenvalue $1-h\beta_i>0$ as $K_i$. Let $B_o,D_o$ be the respective tensor products over these coordinates. Replace each $B_i$ by $D_i$ in turn. Each step subtracts a tensor product of positive semidefinite matrices, so $B_o-D_o\succeq0$. Any $i$ can be replaced first, subtracting $(\beta_i/2)L\otimes\bigotimes_{j\ne i,q}B_j$ in that coordinate order. The other $B_j$ are positive definite, $\beta_i>0$, and the path is connected. Thus a vector in the kernel of the total difference must be constant along $i$. Applying this to every $i\ne q$ gives exactly the constant tables as $\ker(B_o-D_o)$.

At coordinate $q$, the interior entries of $D_q$ can be negative, while $1-h\beta_q\ge0$ gives $B_q\succeq0$. Ordering $q$ last gives

$$
B-D=(B_o-D_o)\otimes B_q+D_o\otimes(\beta_q/2)L\succeq0 .
$$

Equality forces both quadratic forms on the right to vanish. Fix the other coordinates $x$ and write $g_x$ for the sign column along $q$. The first form vanishes only if all columns $B_q^{1/2}g_x$ agree, since the kernel of $B_o-D_o$ consists of constants. Hence $g_x-g_y\in\ker B_q$. For $\beta_q<1/h$ this kernel is zero. At $\beta_q=1/h$ only the least cosine mode has eigenvalue zero. After conjugation it spans the kernel with vector $v(u)=(-1)^u\phi_{N-1}(u)=\sin(\pi(u+1/2)/N)$. For $N\ge4$ its entries are positive and vary in magnitude. Every nonzero entry of a difference of sign columns has magnitude $2$, so the only multiple of $v$ that can occur is zero. All columns therefore agree. At a corner $x$ of the other coordinates, $D_o(x,x)=\prod_{i\ne q}(1-\beta_i)>0$. Vanishing of the second form there forces the common column to be constant along the path since $\beta_q>0$. Thus $g=\pm\mathbf1$.

For the six primes take $q=13$. Since $\beta_p=2n\lambda_p s$ and $\lambda_{11}$ is largest among the other five rates, the certified height interval is

$$
0<s\le s_N=\min\!\left\{\frac{1}{4n\lambda_{11}},\frac{1}{2nh\lambda_{13}}\right\}.
$$

The first term gives the endpoint for $d=2$ and the second for $d\ge3$, since $1+\cos(\pi/4)<2\log 11/\log 13<1+\cos(\pi/8)$. Both terms strictly exceed $1/(4n\lambda_{13})$. At that smaller height $\beta_{13}=1/2$, so $t_{13}=1$. For every $i\ne13$ the singleton $\{13\}$ already contributes $1$ to the path test, while the tensor bound gives uniqueness beyond this height. [Tensor comparison for folded bins](https://github.com/the-omega-institute/trureturing-books/issues/4780#issuecomment-7296392176)

Coordinates change independently with probabilities $\rho_p=\beta_p(1-1/N)=2(n-2)\lambda_p s$. Full calibration distinguishes the words when $J>0$, and parity distinguishes them when $J$ is odd. Wherever parity is optimal in this regime, the loss is exactly half the probability of a positive even count. At fixed depth as $s\downarrow0$, exactly two changes give the leading term

$$
P_{\rm full}-P_{\rm word}=\tfrac12\Pr[J\in\{2,4,6\}]
=2(n-2)^2s^2\sum_{p<q}\lambda_p\lambda_q+O_d(s^3).
$$

For a source-phase reference the center cut is optimal at every source word for sufficiently small offsets. A source bin has $2-2/N$ neighbors on average, so the earlier $e_p$ has mean $\bar e_p=(n-2)\lambda_p s$. Independence of source bins gives the mean center-cut loss $P_{\rm full}-P_{\rm phase}=[1-2\prod_p(1-\bar e_p)+\prod_p(1-2\bar e_p)]/2$. Its quadratic coefficient is half that of the forward-word loss. [Source-phase center cut](#ou-poisson-word-height-reference-two-label-cut)

At depths two and above the gap to the spectral bound is already linear. Put $r=2(1-1/N)$. On $0<s\le s_N$, parity has correlation $\prod_p(1-r\beta_p)$ and all coordinate spectra are nonnegative, so $m=\prod_p(1-h\beta_p)$. Together these give

$$
\begin{aligned}
\frac{3-m}{4}-P_{\rm word}
&=\tfrac14\left[\prod_p(1-r\beta_p)-\prod_p(1-h\beta_p)\right]\\
&=\tfrac14(h-r)\sum_p\beta_p+O_d(s^2).
\end{aligned}
$$

For $d\ge2$, strict concavity of cosine on $[0,\pi/2]$ gives $h>r$. [Gap to the spectral bound](https://github.com/the-omega-institute/trureturing-books/issues/4755#issuecomment-7295658025)

These identities use product Haar measure. For a finite zero window, the earlier joint-law estimate for the three words uses classical RH. Under either phase law, conditioning a source-phase label on the three words reproduces its report law. Both optimizations can therefore use the same class of rules. Each fixed rule has a $[0,1]$-valued payoff on the three words, so total variation error $\epsilon$ changes each optimum by at most $\epsilon$. Resolving the quadratic term requires only $\epsilon=o((n-2)^2s^2)$. [Finite-window calibration](#ou-poisson-word-height-sign-calibration)

`ARGUED` How accurately must the three-word law be calibrated for parity to remain optimal in a finite zero window? Let $A_H(f)$ be the highest Haar accuracy a decoder can attain with the forward-word table $f$. Keep $d\ge2$, $0<\beta_i\le1/2$ for $i\ne q$, and $0<\beta_q\le1/h$. Since $A_H(f)=(1+C(f))/2$, the loss in accuracy relative to parity is

$$
A_H(P)-A_H(f)=\frac{g^\top(B-D)g}{4N^6},\qquad g=fP .
$$

Along the exceptional coordinate $q$, half the difference of two sign columns is a ternary column. Write $b=\beta_q$. Split the nonzero entries of $z\in\{-1,0,1\}^N$ into maximal consecutive runs of one sign. A run of length $\ell$ containing $e$ path endpoints has diagonal contribution $\ell(1-b)+be/2$. Each of its $\ell-1$ internal edges contributes $-b$, giving run energy $\ell(1-2b)+b(1+e/2)$. Where opposite runs touch, their crossing edge contributes an additional $+b$. For $b\le1/2$, one interior bin attains the minimum run energy $1-b$. For $b>1/2$, fixing $e$ gives the least energy at the greatest length $\ell=N-2+e$, with value $(N-2)(1-2b)+b+e(1-3b/2)$. Since $b\le1/h\le2-\sqrt2<2/3$, a run covering exactly the interior bins attains the minimum.

$$
\mu_q=\min_{0\ne z\in\{-1,0,1\}^N}z^\top B_qz
=\begin{cases}
1-b,&0<b\le1/2,\\
(N-2)(1-2b)+b,&1/2<b\le1/h .
\end{cases}
$$

The second branch decreases with $b$. At $b=1/h$ it equals $[1-(N-2)(1-\cos(\pi/N))]/h$. Since $1-\cos(\pi/N)\le\pi^2/(2N^2)<5/N^2$, $8(N-2)\le N^2$, and $h<2$, this value exceeds $3/16$. Thus $\mu_q>1/6$ on both branches. Every run costs positive energy, and crossings can only increase the sum. The one-run minimum is therefore the exact minimum for all nonzero ternary columns, even when $B_q$ is singular.

Fix the five ordinary coordinates $x$ and write $g_x$ for the sign column along $q$. Suppose $g_x\ne g_y$ across an edge $x\sim_i y$ in ordinary coordinate $i$. Replace factor $i$ first in $B_o-D_o$ and bound the tensor product of the remaining ordinary factors below by $\tau_i=\prod_{j\ne i,q}(1-h\beta_j)>0$ times the identity. The path Laplacian counts each undirected edge once. Since $B_q\succeq0$, we may retain just this edge. With $z=(g_x-g_y)/2$ we obtain

$$
\begin{aligned}
g^\top(B-D)g &\ge 2\beta_i\tau_i\,z^\top B_qz,\\
A_H(P)-A_H(f)&\ge\frac{\beta_i\mu_q\tau_i}{2N^6}.
\end{aligned}
$$

If the columns agree across every ordinary edge, connectedness gives one common column $v$. For $f\ne\pm P$, it changes sign at least once, so $v^\top Lv\ge4$. Only the term containing $D_o$ contributes, giving a loss of at least $\beta_q\operatorname{tr}(D_o)/(2N^6)$, where $\operatorname{tr}(D_o)=\prod_{i\ne q}[N-2(N-1)\beta_i]\ge1$. The minimum of the five edge bounds and the common-column bound is a positive lower bound for the deterministic gap $\Delta_H=\min_{f\ne\pm P}[A_H(P)-A_H(f)]$, even when both upper bounds on the steps are attained.

For the six primes at a common height offset $0<s\le s_N$, take $q=13$ and put $r_p=\log p/\log13$. Then $\beta_p=r_p\beta_{13}$ and $h\beta_{13}\le1$. The $r_p$ increase with $p$, so $\beta_i/\beta_{13}\ge r_2$ and $\tau_i\ge\prod_{p\in\{3,5,7,11\}}(1-r_p)$. The integer comparisons $2^4>13$, $3^7<13^3$, $5^3<13^2$, $7^9<13^7$ and $11^{16}<13^{15}$ give

$$
\begin{aligned}
\frac{\beta_i\mu_q\tau_i}{2\beta_{13}}
&>\frac12\cdot\frac14\cdot\frac16\cdot\frac47\cdot\frac13\cdot\frac29\cdot\frac1{16}\\
&=\frac1{18144}>\frac1{20000}.
\end{aligned}
$$

The corresponding coefficient for the common column is at least $1/2$. Hence throughout $0<s\le s_N$, including $s=s_N$, the deterministic accuracy gap satisfies

$$
\Delta_H>\frac{\beta_{13}}{20000N^6}.
$$

Suppose the finite-window calibration gives a total variation bound $\epsilon$ between the zero-window and Haar laws of $(U,V_+,V_-)$. For a fixed table $f$, both laws admit the same decoder class. Write $\delta(u,v,a)$ for the probability of deciding positive given the source word, shifted word and label. With $a=f(v_+)$, the equal-prior success payoff on the triple is $[1+\delta(u,v_+,a)-\delta(u,v_-,a)]/2\in[0,1]$. Its expectation changes by at most $\epsilon$ for each decoder. Maximizing separately over the common class gives $|A_Z(f)-A_H(f)|\le\epsilon$, where $A_Z(f)$ is the best accuracy for $f$ in the window. The finite law may be asymmetric and the maximizing decoders may differ.

Every nonparity table therefore loses at least $\Delta_H-2\epsilon$ in the window. For $\epsilon<\Delta_H/2$ the only optimal tables are the two relabelings $\pm P$. On the six-prime height interval, it suffices to certify that the window satisfies

$$
\epsilon<\frac{\beta_{13}}{40000N^6}.
$$

For a binary channel $Q$ with private randomness, independently sample a label at each input word according to its row probabilities. This realizes $Q$ as a mixture of deterministic tables. Let $w$ be its mass outside $\{\pm P\}$. Bayes accuracy is convex in the channel, and exchanging the two parity labels preserves accuracy. Hence $A_Z(P)-A_Z(Q)\ge w(\Delta_H-2\epsilon)$. If a row is randomized, fix positive-probability labels on the other rows. The resulting two positive-weight tables differ only at that row, so at most one is a parity table. Thus $w>0$ and the loss is strict under the stated calibration.

`ARGUED` For the six primes at a common height offset $0<s\le s_N$ and depth $d\ge2$, flipping parity at the single corner word $v=(0,\ldots,0)$ gives a matching upper bound. Call this table $f_v$. Then $g=f_vP=\mathbf1-2e_v$, where $e_v$ is the corner indicator. Since $(B-D)\mathbf1=0$, only the corner diagonal entry contributes to the quadratic form above. The corner bin has one neighbor on each axis, so $B_p(0,0)=1-\beta_p/2$ and $D_p(0,0)=1-\beta_p$. With $F(t)=\prod_p(1-t\beta_p)$, the accuracy gap is

$$
G:=A_H(P)-A_H(f_v)=\frac{F(1/2)-F(1)}{N^6}
\le\frac{\sum_p\beta_p}{2N^6}\le\frac{3\beta_{13}}{N^6}.
$$

Replacing the factors one at a time decreases the product by at most $\beta_p/2$ per factor. Together with the lower bound in the finite-window criterion above, this gives $\beta_{13}/(20000N^6)<\Delta_H\le G$. Thus the least deterministic gap has order $\beta_{13}/N^6$ throughout the interval, including $s=s_N$.

At the same offset, let $A$ consist of the Haar-positive triples with $U=v$, exactly one shifted word equal to $v$, and an odd number of coordinates differing between the shifted words. On axis $p$ the source bin $0$ has mass $1/N$. Only the forward reading moves to the neighbor at one end of the source arc, and only the backward reading moves at the other. Each interval has length $\lambda_p s=\beta_p/(4N)$. The remaining mass $(1-\beta_p/2)/N$ keeps both readings in bin $0$. Fix which endpoint equals $v$. Add the oriented move mass to the hold mass on each axis and multiply. Subtracting the product formed with minus signs counts each odd subset twice. Including both endpoint orientations therefore gives

$$
\Pr_H(A)=\frac{F(1/4)-F(3/4)}{N^6}>G .
$$

Each $\beta_p$ is positive and each factor of $F$ stays positive on $[0,1]$, so differentiating the product gives $F''>0$. The decrease on $[1/4,3/4]$ is strictly greater than on the equally long interval $[1/2,1]$.

Take $w=(1,1,0,0,0,0)$. The triple $(v,v,w)$ and its swap $(v,w,v)$ both have positive Haar mass, the product of two prescribed move masses and four hold masses. Remove $0<\delta<\Pr_H(A)$ proportionally from $A$ and add $\delta/2$ to each of these two triples. This preserves swap symmetry, the source-word marginal and the entire Haar support. The removed and added masses are disjoint, so the total variation distance is exactly $\delta$. By the equal-prior forward-word decision rule, the accuracy advantage is half the expected difference of the two cut indicators. Only $P$ separates the endpoints on $A$, giving a payoff difference of $+1/2$. Only $f_v$ separates them on the destination pair, giving $-1/2$. The advantage of parity becomes $G-\delta$, giving a tie at $\delta=G$ and a win for $f_v$ whenever $G<\delta<\Pr_H(A)$. [Forward-word decision rule](#ou-poisson-word-forward-two-label-spectrum)

This synthetic triple law fixes the order of the error that joint total variation alone can tolerate while guaranteeing unique parity up to relabeling. For actual zero windows the preceding RH-based calibration still gives uniqueness whenever $\epsilon<\beta_{13}/(40000N^6)$. A guarantee at errors of larger order would require additional arithmetic information about the sample, such as bounds on each table’s change in accuracy relative to parity that account for count imbalances between swapped triples.

[@thm-ou-ch03-imported-rh] places every nontrivial zero on the critical line. For a height window satisfying the conditions above, let $\kappa=1-h\beta_{13}$ be the spectral margin of the exceptional coordinate. For an absolute constant $C$, the bandwidth condition

$$
H\ge \frac{CN}{\beta_{13}(\kappa+1/N)}
$$

preserves the two optimal parity tables. When the spectral margin is bounded below by a positive constant, sufficient bandwidth is $O(N/\beta_{13})$. At the spectral endpoint it is $O(N^2/\beta_{13})$.

Compare a table with parity along the boundary of $S=\{fP=-1\}$. The squared norm of the column half-difference $z$ at an ordinary edge counts its changed entries. The run calculation above gives the exact normalized bound $z^\top B_qz\ge \gamma_q\|z\|_2^2$, where $\gamma_q=1-2b+b/(N-2)$. The energy per entry of a run is $1-2b+b(1+e/2)/\ell$. Since $\ell\le N-2+e$, the three endpoint counts give $1/(N-2)\le 3/[2(N-1)]\le 2/N$ for the smallest possible factors at fixed $e$. Opposite-sign crossings add nonnegative energy. A run covering all the interior bins attains the bound.

At $b=1/h$, we have $\gamma_q=\mu_q/(N-2)>3/(16N)$. The affine dependence on $b$ interpolates between $1$ at $b=0$ and this endpoint value with weights $\kappa$ and $1-\kappa$, respectively. Hence $\gamma_q\ge (3/16)(\kappa+1/N)$. Average the tensor lower bounds obtained by replacing each of the five ordinary factors first to count all ordinary edges at once. The exceptional-coordinate edges are controlled directly by the uniform positive lower bounds on the ordinary diagonal factors. For $N\ge8$, the Haar loss is therefore at least $c\beta_{13}(\kappa+1/N)|\partial S|/N^6$. The preceding total-variation bound covers $N=4$ after adjusting $C$.

For each observed source and shifted word $(u,v)$, the two experiments can overlap only at the label $f(v)$. The optimal error in that row is half the minimum of the positive and overlapping negative masses. In comparing $f$ with parity, this contribution changes only when a possible triple has its two shifted words on opposite sides of $S$. The adjacent-bin condition places every such triple within a bounded coordinate distance of a boundary edge, so only $O(|\partial S|)$ rows enter the difference. Each triple is represented by a bounded number of phase boxes with sides at most $O(1/N)$. The Poisson boundary-strip estimate and sharp cutoff give an absolute error $O(1/(HN^5))$ per triple. Taking the row minima preserves this order, so the error in the relative loss is $O(|\partial S|/(HN^5))$. The bandwidth condition makes that error smaller than the Haar loss for every nonparity table. [Boundary comparison and finite-window calibration](https://github.com/the-omega-institute/trureturing-books/issues/4780#issuecomment-7300570544)

The order of the per-atom tolerance can also be attained under a reflected law that preserves the source-word marginal. For this comparison, reverse the labels along the whole $q$ fiber of one ordinary interior point. Let $C$ be the event that exactly one shifted word lies in the fiber. The two classes in $C$ that parity cuts and leaves uncut have Haar masses $m_d$ and $m_r$, respectively. The Haar accuracy gap is $\Delta=(m_d-m_r)/2>0$. Crossing the fiber depends only on the ordinary coordinates. The mean parity product on the $q$ axis is $E_q=1-2(1-1/N)b=O(\kappa+1/N)$. Independence gives $2\Delta\le E_q(m_d+m_r)$, so $\Delta/m_d\le E_q$.

Remove a total mass $3\Delta/2$ proportionally from the first class. At each source word, split its removed mass equally between a reflected pair of atoms at the same source. Keep the ordinary endpoints of any donor in that row. Choose a hold or an adjacent move on the $q$ axis so that the full endpoints have equal parity. Both choices have positive Haar mass at every $q$ source bin. Each donor moves in at least one ordinary coordinate, so its mass is at most $b/(2N^6)$. A row has a bounded number of atoms, making each change $O(b(\kappa+1/N)/N^6)$. The removed fraction is at most $3/4$. The new law preserves reflection, the source-word marginal and Haar support, and the competing table beats parity by $\Delta/2$. Whether actual zero windows require the stated bandwidth remains open.

### The Exact Parity Frontier for Two Haar Coordinates {#ou-poisson-word-two-axis-parity-frontier}

`ARGUED` Take two independent Haar phases with $N=2^d\ge4$ folded bins per axis. Prescribe the two adjacent-bin offsets independently as $0<x<1$ and $0<y\le1/2$. In the six-prime model a single height shift determines all six offsets. Here the encoding table has just two coordinates. Under the equal-prior forward-word decision rule, put $u_N=N/[2(N-1)]$ and $y_c=N/(3N-4)$. Parity $P(i,j)=(-1)^{i+j}$ is optimal among deterministic Boolean tables exactly when $x\le x_*(y)$, where

$$
x_*(y)=
\begin{cases}
u_N,&0<y\le y_c,\\[2pt]
\dfrac{y(N-2)}{(2N-3)y-1},&y_c<y\le1/2 .
\end{cases}
$$

On this region, put $r=2(1-1/N)$. The one-axis parity correlations are $1-rx$ and $1-ry$, so the optimal accuracy is $[3-(1-rx)(1-ry)]/4$. For $x<x_*(y)$ the only optimal tables are $\pm P$.

View the bins as a path with graph Laplacian $L$ and vertex degrees $\deg i$. The transition for offset $s$ is $K_s=I-sL/2$. Conjugating by the diagonal matrix $S_{ii}=(-1)^i$ gives $B_s=SK_sS=D_s+sL/2$, where $D_s$ is diagonal with $(D_s)_{ii}=1-s\deg i$. For a table $f$, slice $g=fP$ at each second coordinate $j$. Let $c_j$ count the edges where the slice $g_j$ changes sign, and put $z_j=(g_{j+1}-g_j)/2$. Write $R(f)=\mathbb E[f(V_+)f(V_-)]$. Expand the tensor product using $B_y=D_y+yL/2$. Since $g_j^\top Lg_j=4c_j$ and each sign squares to one, the correlation excess is

$$
E=N^2[R(f)-R(P)]
=2x\sum_{j=0}^{N-1}(1-y\deg j)c_j
+2y\sum_{j=0}^{N-2}z_j^\top B_xz_j .
$$

The gain in accuracy over parity is $-E/(4N^2)$. For $0<x\le1/2$, $D_x$ is nonnegative with positive endpoint entries, and the kernel of $L$ consists of the constants. Thus $B_x$ is positive definite. Since $D_y$ is nonnegative, equality forces all slices to agree, and the positive weight of the first slice forces $c_0=0$.

For $x>1/2$, split the nonzero entries of $z_j$ into maximal runs of one sign. For a run of length $\ell$ containing $e$ path endpoints, the diagonal entries sum to $\ell(1-x)+xe/2$ and each of the $\ell-1$ internal edges contributes $-x$. The run therefore contributes $\ell(1-2x)+x(1+e/2)$. Touching runs of opposite signs give an additional positive cross term. Put

$$
h=N-2(N-1)x,\qquad t=(N-2)(1-2x)+x,\qquad H=x(1-2y)+yt .
$$

A full run contributes $h$. For fixed $e$ the contribution decreases with length. An interior run therefore costs at least $t$ (length $N-2$), and a run meeting just one endpoint costs at least $(t+h)/2$ (length $N-1$). A run has $2-e$ boundaries inside the path. For $h\ge0$ each of the three minima is at least $(2-e)\min(0,t)/2$. Each boundary accounts for a sign change in at least one of the two slices. At a boundary shared by opposite runs both slices change sign. Hence for $h\ge0$ we have $z_j^\top B_xz_j\ge\frac12\min(0,t)(c_j+c_{j+1})$. In the resulting lower bound for $E$, the coefficient of $c_j$ is $2a$ in the interior and $x+a$ at an endpoint, where $a=\min\{x(1-2y),H\}$.

Thus $h\ge0$ and $H\ge0$ suffice. A table witnesses each constraint. Reading only first-axis parity, $f(i,j)=(-1)^i$, gives $E=2y(N-1)h$. For the other table start with $g\equiv1$ and reverse $I_*=\{1,\ldots,N-2\}$ in a single interior slice. This produces two sign changes in that slice and a difference run of length $N-2$ on each side, giving $E=4H$. Failure of either constraint gives a strict improvement. Since $H=y(N-2)+[1-(2N-3)y]x$ and $H|_{x=u_N}=[N-(3N-4)y]/[2(N-1)]$, the intersection of the two constraints gives the stated frontier. For fixed $y,f$ the excess $E$ is affine in $x$. For $f\ne\pm P$ it is positive at $x=1/2$ and nonnegative at $x=x_*(y)$, hence positive in between.

The Boolean optimum can extend beyond the positive-semidefinite tensor certificate. Put $Q=B_x\otimes B_y-D_x\otimes D_y$. For sign tables $E=g^\top Qg$, so $Q\succeq0$ suffices. For example, with $N=4$ and $y=1/4$, parity is still optimal at $x=2/3$. There the first witness, $g=\mathbf1\otimes p$ with $p_j=(-1)^j$, has $E=0$ but $Qg=(y/2)D_x\mathbf1\otimes Lp\ne0$. A positive-semidefinite matrix annihilates every vector on which its quadratic form vanishes, so the certificate fails at this point.

**Ties on the frontier.** Take $x=x_*(y)$ and count cuts up to exchange of the two labels.

- For $y<y_c$, we have $h=0$ and $a>0$. Equality forces each slice to be constant. Conversely, two constant slices have either zero difference or a full run, both of cost zero. Choosing their signs independently gives $2^{N-1}$ cuts, including $8$ for $N=4$ and $y<1/2$.
- For $y_c<y\le1/2$, we have $h>0$ and $H=0$, and the first and last slices must be constant. Any run meeting a path endpoint gives a strict inequality, so the only possible nonzero difference is a single run on all of $I_*$. Fix the first slice to be positive. Each interior slice is then all positive or reversed on $I_*$. If $y<1/2$, then $t<0$ and equality requires every sign change to be counted at a run boundary. Two consecutive reversed slices would have sign changes and zero difference. Thus the selected interior slices are nonadjacent, and every such choice attains equality. On the path of $N-2$ interior slices, counting by whether the last slice is selected gives $F_N$ cuts, with $F_1=F_2=1$. If $y=1/2$, then $t=0$ and consecutive reversals are allowed, giving $2^{N-2}$ cuts.
- At $y=y_c$, we have $h=H=0$. Every nonzero run must have the maximum length for its endpoint count, so it covers $I_*$ and may extend to either or both endpoints. The first and last slices are constant, hence each slice has a common sign on $I_*$. Record two bits telling whether the left and right endpoints differ from this sign. When the interior sign flips, an endpoint that flips must move in the same direction, taking its bit from $0$ to $0$. An endpoint that stays fixed toggles its bit. Each end thus allows $0\to0,0\to1,1\to0$ independently, and the run boundaries account for every slice sign change. When the interior sign holds, the two slices are identical. For $N\ge8$ we have $t<0$, so such a pair must have zero sign changes and only state $00$ can hold. For $N=4$ we have $y_c=1/2$ and $t=0$, so all four states can hold.

Fix the sign of the first slice. Both endpoint slices have state $00$. Let $M=\left(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right)$ and let $E_{00}$ be the four-state matrix whose only nonzero entry is a one on the diagonal at state $00$. The crossover count is $(T^{N-1})_{00,00}$ with $T=M\otimes M+E_{00}$ for $N\ge8$, or $T=M\otimes M+I_4$ for $N=4$. The two summands count a flip and a hold of the interior sign, so they distinguish those choices even when the endpoint bits agree. The crossover gives $25$ cuts for $N=4$. For $N=8$ the frontier counts at $y=1/4,2/5,9/20,1/2$ are $128,2356,21,64$, respectively. [Two-coordinate parity frontier and counts](https://github.com/the-omega-institute/trureturing-books/issues/4818)

### How many binary reports identify the native frame? {#ou-native-frame-binary-trial-count}

`MODEL` Fix one unknown Hurwitz ray frame out of twelve. In each independent trial, choose uniformly among the first 128 positive zeta ordinates counted with multiplicity. Use the calibrated correlated offsets of the six-prime preparation on $(2,3,5;7,11,13)$, drawing them anew each trial. Apply the same depth-one word twice within the trial. Record one bit indicating whether the initial ray and the next two rays are mutually orthogonal. The decoder sees only these bits. [Offset law and the twelve event probabilities](https://github.com/the-omega-institute/trureturing-experiments/blob/ef3e9a7b087cac078b5602ffe1c992d7fdaf7768/experiments/omega-unification/six-prime-native-event/README.md) [Six-prime orthogonality calibration](#ou-native-frame-orthogonal-triples)

`CERT` The smallest fixed sample size at which a randomized decoder identifies **each** frame with probability at least $19/20$ is **4,582,255,515**. Order the event probabilities as $p_1<\cdots<p_{12}$. Under frame $i$ the number $S$ of positive reports is binomial with parameters $(n,p_i)$. Conditional on $S$, the order of the bits has the same distribution under every frame.

At the smaller count $n=4{,}582{,}255{,}514$, choose the eleven increasing integer boundaries $k_i$ in the linked certificate. Set $w_1=1$ and $w_{i+1}/w_i=(p_i/p_{i+1})^{k_i}((1-p_i)/(1-p_{i+1}))^{n-k_i}$. Adjacent weighted likelihoods agree at $k_i$, and their ratio in favor of the higher index increases with $S$. Thus the successive boundaries give a Bayes-optimal rule for the normalized weights. Its average success falls below $19/20$ by more than $6.43\times10^{-12}$. This bounds the worst-frame success of every decoder at this count and at all smaller counts. At the claimed sample size, a second list of eleven boundaries and explicit probabilities for breaking ties gives every frame success exceeding $19/20$ by more than $9.99\times10^{-13}$. Both bounds use interval evaluations of the binomial probabilities. [Cutoffs, tie probabilities and executable certificate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301782352) [Fixed-sample probability certificate](appendix-a-native-gate-calibration-and-clocks.md#ou-fixed-sample-rational-data)

### Using the sampled height before sending the bit {#ou-native-frame-height-coded-bit}

`MODEL` Keep the six primes, the orthogonal-ray event $Y$, and the independent depth-one trials of the preceding experiment. The encoder knows the sampled ordinate $g$ locally. It can use that information while still transmitting one bit. Write $f_{ji}(g)=\cos(g\log(p_i/q_j)+a_i-b_j)$ with the same primes and phase offsets, and put $c=1/(18\pi^2)$. In frame $O$ the conditional event probability is $3/8-c\langle O,f(g)\rangle$, where the inner product sums entrywise products. [Native event and preparation](https://github.com/the-omega-institute/trureturing-experiments/blob/ef3e9a7b087cac078b5602ffe1c992d7fdaf7768/experiments/omega-unification/six-prime-native-event/README.md)

`ARGUED` Flatten matrices by rows, and use the coefficient matrix $L=((2,1,0),(6,1,0),(10,1,0))/21$. In the chosen zero window form $G=\mathbb E(ff^\top)$, and, when it is invertible, set $u=G^{-1}L$ and $D=\|u\|_1$. Draw a sign $R$ with conditional mean $u^\top f(g)/D$, using randomness independent of the gate offsets given $g$. Send one if $R=2Y-1$ and zero otherwise. The sign mean lies in $[-1,1]$, and $\mathbb E[R f]=L/D$. The report probability is therefore $1/2-\mathbb ER/8-c\langle O,L\rangle/D$. The twelve possible values of $21\langle O,L\rangle$ are the odd integers from $-11$ to $11$, so consecutive probabilities differ by $2c/(21D)$. [Twelve-level coefficient matrix](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300715783)

`CERT` For the first 128 positive ordinates, the gap exceeds $0.00021424285685469$. Hold the unknown frame fixed across independent repetitions of this Gram-calibrated cosine encoder, and allow the decoder to randomize at an integer count. The exact fixed trial count for at least $95\%$ success on every frame is **82,477,979** with this encoder. The preceding event-only experiment needs **4,582,255,515**. [Half-circle encoders](#ou-one-sensor-half-circle) · [Frame branch of the prime-square protocol](#ou-hidden-prime-square)

`ARGUED / CERT` For the cumulative window $0<g\le T$, the critical-line input and the fixed-frequency Landau formula give $G=I/2+O(1/T)$ and $\mathbb Ef=O(1/T)$. Indeed the diagonal cosine products have constant term $1/2$. Every other mode is the logarithm, up to sign, of a noninteger rational greater than one, by cancellation in the two disjoint prime sets. Thus $D\to2$ and the spacing tends to $c/21$. The limiting experiment has exact threshold **52,691,202**. At the two adjacent trial counts the bounds on the optimal Bayes success and the attainable worst-frame success are strict. They persist by continuity at every sufficiently large cutoff with recalibration. An explicit sufficient cutoff is $T\ge2\times10^{24}$. Appendix C.1 applied at the prime $2$ bounds the zero count below, and at the 69 nonconstant rational frequencies it bounds the difference between each windowed report rate and its limit by $2.335\times10^{-14}$. At the two adjacent trial counts, the corresponding change in per-frame success is below $2.401\times10^{-10}$ by Pinsker's inequality, inside the certified feasibility margins. [Calibration, adjacent-count certificates and proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301878417) · [Uniform cutoff and interval program](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302230210) [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Two symmetric phase tests at a finite zero height {#ou-native-two-symmetric-finite-phase-tests}

At $T=284$ the repeated-word orthogonality event, conditioned on both phase comparisons accepting, has a different probability for each of the twelve frames. [Acceptance law, finite gaps and large-height sign](appendix-g-native-phase-readouts.md#ou-native-two-symmetric-finite-phase-tests-detail)

### Testing Stability with Symmetric Readings {#ou-poisson-word-symmetric-stability}

`ARGUED` Compare the three words at $\gamma-h$, $\gamma$, and $\gamma+h$. For a single phase displacement $s$, set $r=\operatorname{dist}(s,\mathbb Z)$. Their Haar agreement probability is

$$
F_n(s)=2(2/n-2r)_+ +(n-4)(1/n-2r)_+ .
$$

In the principal interval $|s|\le1/2$, a displacement of at least $1/n$ moves both endpoint readings out of the source cell. To keep its label, both would have to land on the same reflected cell. Their two shifts can coincide modulo $n$ only at the even shift $n/2$, whereas reflecting a cell requires an odd shift. At smaller displacements, just one neighboring cell can share the source label, and it lies across a folding seam. Away from cut points, the three readings therefore agree exactly when the entire displacement interval stays in a single label arc. Trimming the two arcs of length $2/n$ and the $n-4$ arcs of length $1/n$ gives the formula.

The six-coordinate probability is $\prod_p F_n(\lambda_p h)$. If $|h|\max_p\lambda_p\le1/2$, triple agreement certifies stability throughout the shared height variation. The two endpoint readings alone have agreement probability $\prod_p C_n(2\lambda_p h)$. Since $C_n(2s)=F_n(s)$ for $|s|\le1/n$, two readings suffice up to $h_*=1/(n\max_p\lambda_p)$, apart from cut points. Immediately above $h_*$, the largest prime contributes a positive endpoint agreement factor while its triple factor vanishes. The other factors are still positive, so this first threshold is sharp.

Over unrestricted offsets, simultaneous approximation of the prime phases produces arbitrarily large returns with triple agreement probability close to one. At those offsets the full displacement interval already covers the phase circle of at least one prime. In the same finite height and bandwidth regime, the word-frequency estimate obtained using the critical-line theorem [@thm-ou-ch03-imported-rh] shows that the empirical triple agreement probability differs from its Haar value by $O(2^d/H+1/\log T)$ uniformly in $h$. For each source word a coordinate intersection still has a bounded number of intervals, so the same strip and broad-kernel bounds apply. [Proof and sharp endpoint threshold](https://github.com/the-omega-institute/trureturing-books/issues/4500#issuecomment-7290433807)

The long-offset mean of the endpoint agreement probability is $(2/n)^6$. The corresponding mean for three readings is $((n+4)/(2n^2))^6$. The prime offset flow is equidistributed as above. The single-coordinate endpoint factor averages to $2/n$ by equal label masses. A label arc of length $\ell$ contributes $\ell^2/2$ to the mean of $F_n$, by integrating its trimmed length over the two directions of the offset. Summing the contributions of all arcs and taking the six-coordinate product yields the three-reading mean. [Long-offset means](https://github.com/the-omega-institute/trureturing-books/issues/4500#issuecomment-7290515096)

### Gate Words and Harmonic Readings at the Same Zero {#ou-poisson-word-phase-harmonic}

`ARGUED` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Sample one zero in the finite height interval $I$, with equal weight per analytic occurrence, and use the same ordinate $\gamma$ to determine a complete gate word $E$ and a harmonic reading. For a prime $p$ in the alphabet and a position $0\le j<d$, let $f(x)=\cos(2\pi\,2^j x_p)$, where $x_p=\gamma\log p/(2\pi)\bmod 1$. If the folded coordinate for $p$ is in bin $[n/2^d,(n+1)/2^d]$, the conditional mean on $E$ is

$$
\mathbb E_I[f\mid E]
=\frac{2^d}{\pi\,2^j}
\left[
\sin\!\left(\pi\,2^{j-d}(n+1)\right)
-\sin\!\left(\pi\,2^{j-d}n\right)
\right]
+O\!\left(\frac{2^d}{H}+\frac1{\log T}\right).
$$

First apply the squared Fejér jitter to the Poisson phase distribution at width $w$. The box boundary strips control changes in the word indicator, with expected cost $O(m2^d/H_w)$ for $m=64^{-d}$. On the original event, the Lipschitz constant $2\pi\,2^j$ and the first absolute moment of the jitter bound the change in the harmonic by $O(m2^j/H_w)$. The smoothed density is uniformly $1+O(1/\log T)$. Thus the Poisson expectation and the Haar integral differ by $O(m(2^d/H_w+1/\log T))$.

To return to the sharp height window, apply the inner and outer kernel bounds to the nonnegative weight $(1+f)/2$. Its contribution outside the window is bounded by the broad Poisson count of the same word. Double the weighted count and subtract the unweighted word count to recover the signed reading, then divide by the word count in the window. The Haar conditional law is uniform in the folded coordinate. Integrating $\cos(\pi\,2^j u)$ over the prescribed bin gives the main term.

At $j=d-1$, the main term is exactly $2/\pi$ times the terminal gate sign for that prime. Reading the harmonic and the word at the same zero therefore retains the terminal sign in the conditional response even as the word frequencies approach uniformity.

The absolute value of the terminal reading has the same limiting law for every word. For any $0\le z\le1$, the condition $|f|\le z$ selects a subinterval whose length is $(2/\pi)\arcsin z$ times the original folded bin length. Apply the box estimate to this shortened event. Every side is still $O(2^{-d})$, so the boundary strips give a uniform absolute error $O(m2^d/H_w)$ even when the selected subinterval shrinks to zero. When recovering the sharp height cutoff, the broad Poisson count of the full word bounds the contribution from outside the window. Dividing by the word count in the window gives

$$
\Pr_I\{|f|\le z\mid E\}
=\frac{2}{\pi}\arcsin z
+O\!\left(\frac{2^d}{H}+\frac1{\log T}\right).
$$

### Two uniform trigrams can hide different triplet actions {#ou-native-triplet-transfer}

`MODEL` In this separately prepared two-step coupling, choose the joint law of the two right trigrams. On the twelve projective Hurwitz frames write $O_{k,s}e_i=s_i e_{i+k}$, with cyclic indices and $s_0s_1s_2=1$. Each right letter is uniform on the eight letters in the two nonzero shift classes, and the two shifts are independent. Their sum modulo $3$ gives product shift probabilities $t=(1/2,1/4,1/4)$. These constraints permit correlations between the signs. The right letters can be used in a bilateral pair with cancelling left factors. The fixed-depth uniform-word limit in the zero-window analysis has independent right letters. [Native alphabet and two-step realization](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302376882)

`ARGUED` Let $B$ be the mean signed rotation of the product and $x^{(k)}_i=B_{i+k,i}$. The twelve product probabilities are uniquely determined by $w_{k,s}=(t_k+s\cdot x^{(k)})/4$. This inverts the four sign characters $1,s_0,s_1,s_2$ on each shift. Thus nonnegativity of the twelve expressions describes the entire feasible region. The product law is reversible when it satisfies detailed balance, $w_g=w_{g^{-1}}$. Here this is equivalent to $B=B^\top$, since inversion transposes the rotation and $t_1=t_2$. The independent reference law $w^0_{k,s}=t_k/4$ satisfies detailed balance and has the singular block $B=0$. For every feasible target, assign to an ordered pair $(a,b)$ the probability $w_{ab}/(64 w^0_{ab})$. Fix either letter and the shift of the other. Its four possible signs exhaust the four product signs, so the tilt has mean one on this part of each row or column. Both one-step marginals remain uniform, and the two input shifts remain independent.

The least mutual information between the two right letters for this fixed product law is $I_{\min}=\sum_{k,s}w_{k,s}\log(4w_{k,s}/t_k)$ nats, with zero-weight terms counted as zero. For uniform marginals, mutual information is the relative entropy from the independent reference. The chain rule splits this into the relative entropy of the product laws and the mean relative entropy of their conditional factorizations. Equality fixes the reference conditional law on every occupied product fiber, and the remaining fibers have zero mass. Thus the displayed tilt is the unique minimizer throughout the closed feasible region. [Information cost and pairwise verification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302410532)

If the left factors cancel deterministically and both full-gate marginals are uniform, the second left trigram is the inverse of the first, which is uniform on eight letters. The two left letters then share exactly $3$ bits. Each gate's uniform marginal makes its own left and right letters independent. By the entropy chain rule, the mutual information between the full gates is the sum of the left-letter and right-letter mutual informations plus the mutual information between the left pair and the right pair. Choosing the two pairs independently therefore attains the bilateral minimum of $3+I_{\min}/\log 2$ bits.

`ARGUED` For a real symmetric $B$, write $O=O_{k,s}$ and $\operatorname{sym}O=(O+O^\top)/2$. The entrywise pairing gives $s\cdot x^{(k)}=\operatorname{tr}(B\operatorname{sym}O)$, whose absolute value is at most $\|B\|_{\mathrm{op}}\|\operatorname{sym}O\|_*$, with $\|\cdot\|_*$ the trace norm. For $k=0$, the trace norm is $3$. For $k=1,2$, the rotation cycles the three axes, has trace zero, and satisfies $O^3=I$, so the symmetric part has eigenvalues $1,-1/2,-1/2$ and trace norm $2$. Thus the largest open operator-norm ball of real symmetric blocks centered at zero with strictly positive weights has radius $\min((1/2)/3,(1/4)/2)=1/8$. To see sharpness, let $J$ be the all-ones matrix. The block $B_*=(I-2J/3)/8$ has norm $1/8$ and gives $w_{1,+++}=w_{2,+++}=0$. For $(101/100)B_*$ the minimum weight is $-1/1600$.

Take $D=\operatorname{diag}(1,2,3)/60$ and let $R$ rotate the first two axes with cosine $3/5$ and sine $4/5$. Both $D$ and $RDR^\top$ have norm $1/20$ and the same ordered eigenvalues. They arise from strictly positive reversible product laws with the same shift probabilities.

`CERT` The inversion formula gives minimum weights $1/16$ and $121/2000$ for $D$ and $RDR^\top$, respectively. The corresponding right-letter minima lie in $(0.00547715,0.00547716)$ and $(0.00564131,0.00564132)$ bits. To check the intervals, compute the weights as exact rationals for the four sign triples in each shift, each counted once. For each $r=4w_{k,s}/t_k$ and for $r=2$, put $z=(r-1)/(r+1)$. Enclose $\log r$ by $2\sum_{j=0}^{11}z^{2j+1}/(2j+1)$ with error at most $2|z|^{25}/(25(1-z^2))$, by the geometric bound on the tail. Sum the former intervals with weights $w_{k,s}$ and divide by the interval for $\log 2$.

`ARGUED` In the fixed axes, take the ordered eigenbases $Q_1=I$ for $D$ and $Q_2=R$ for $RDR^\top$. The relative mixing matrix $U=Q_1^\top Q_2$ has $|U_{12}|=4/5$. An aligned pair with the same spectra and shift law has $U=I$ and $|U_{12}|=0$. The Jarlskog invariant is the imaginary part of a quartet of matrix entries and vanishes for both real relative matrices. The three-class law and the spectrum therefore leave the relative real eigenbasis undetermined. Deriving the physical mixing parameters requires further input from the common dynamics. [Flavor symmetry and mixing](ch08-flavor-hierarchy-and-ckm.md#sec-ch08-cyclic-obstruction)

### Which prime-power correlations survive the gate product? {#ou-native-prime-temporal-information}

`MODEL` Choose one side of the gate, with primes $p_i$ equal to $(2,3,5)$ or $(7,11,13)$. Sample an ordinate $g$ uniformly among positive zeta zeros through $T$, counted with multiplicity. For each clock independently draw an offset $\eta_i$ of density $1+\cos\eta_i$ relative to circle Haar measure. The two consecutive trigrams use signs $U_i=\operatorname{sgn}\cos(g\log p_i+\eta_i)$ and $V_i=\operatorname{sgn}\cos(2(g\log p_i+\eta_i))$ with that same offset. Compare their joint law to independent draws of the two entire trigrams from their actual marginals. Denote the resulting relative entropies in nats by $I$ for the ordered pair, $I_G$ for its projective product (second letter on the left), and $I_3$ for the product's cyclic shift.

`ARGUED` Write $h_i=(\log p_i)/\sqrt{p_i}$, $S=\sum_i h_i$, $Q=\sum_i h_i^2$, $b=2(\sqrt2-1)/\pi$, and $L_T=T/(2\pi N(T))$. Here $N(T)$ counts the positive zero ordinates through $T$ with multiplicity. Under the critical-line theorem ([@thm-ou-ch03-imported-rh]), the three divergences satisfy

$$
 I/L_T^2\longrightarrow b^2Q/2,\qquad
 I_G/L_T^2\longrightarrow b^2(Q+S^2)/16,\qquad I_3=O(T^{-2}).
$$

The first complex Fourier coefficients, with normalized circle Haar measure, of a single sign, a doubled sign and their product are $2/\pi$, zero and $b$, respectively. The offset law keeps precisely the constant and first harmonics. At fixed height, $V$ is uniform. The Landau sum for $p_i$ supplies the first-order term $-L_T h_i$, while mixed cosine products have no prime-power term. The first-order relative density of the pair against independent marginals is therefore $-bL_T\sum_i h_iU_iV_i$. Relative entropy to quadratic order is half the mean square of this density. To compute the leading coefficient after multiplying the letters, average this density on each product fiber under the limiting reference of two independent uniform letters. The conditional means below use that reference. The identity has conditional sign-agreement mean $(-1,-1,-1)$, each axial rotation has the corresponding unit vector, and the other eight products have zero mean. After retaining only the shift, the lower moments cancel and the discrepancy is proportional to the averaged product of all three clock cosines. The distinct primes give fixed mixed frequencies with no prime-power term. The fixed-frequency Landau remainder $O_x(\log T)$, divided by $N(T)\asymp T\log T$, makes this discrepancy $O(1/T)$ and the shift divergence $O(T^{-2})$. [Fixed-frequency Landau formula](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-projective-periodic-harmonics) · [Fiber calculation, finite-height results and interval program](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302514867)

`CERT` The projective product retains about **49.1296%** of the leading temporal information on the left and **49.9931%** on the right. With one extra bit the best fractions are $0.98839412\ldots$ and $0.99990748\ldots$, respectively.

`ARGUED` Attach a fixed-length tag to the observed product and apply the same encoding to both laws. The encoder knows the ordered pair and may choose its labels separately on each product fiber. Two sign-agreement bits retain the full leading term because the product determines the parity of the three signs $U_iV_i$. Under the limiting uniform ordered-pair reference, conditional on any order-three product, its four factorizations are equiprobable. Their leading scores are distinct, namely $S$ and the three values $2h_i-S$, so preserving the leading term requires four tag labels. Under the same limiting reference, an optimal binary split on such a fiber isolates one score or a pair, with largest explained variance $\max(S^2/3,\max_i h_i^2)$. A binary tag on each other fiber preserves its entire leading contribution.

`CERT` For the first 128 positive zero ordinates, the eight factorizations of the identity have eight distinct likelihood ratios on each side.

`ARGUED` Equality in the log-sum inequality requires the likelihood ratio to be constant on each tag class within a product fiber. The finite-height identity fiber therefore requires eight tag labels. Three extra bits suffice on every fiber because the first trigram and the observed product determine the second. [Tag optima and finite likelihood-ratio certificate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302575141)

### The Joint Law of Local Height and the Six Terminal Readings {#ou-poisson-word-terminal-joint-law}

`ARGUED` Use the Poisson height window $I=[U-a,U+a]$ with local half-width $a$ and bandwidth $H=H_a\ge C2^d$. [Finite-height interval setup](#ou-poisson-stable-words-in-finite-window)

Write $Y=(\gamma-U)/a$ and $Z_p=|\cos(2\pi\,2^{d-1}x_p)|$ for the six terminal magnitudes. For a prescribed word $E$, any subinterval $J$ of $[-1,1]$, and thresholds $0\le z_p\le1$,

$$
\Pr_I\{Y\in J,\ Z_p\le z_p\text{ for every }p\mid E\}
=\frac{|J|}{2}\prod_{p}\frac{2}{\pi}\arcsin z_p
+O\!\left(\frac{2^d}{H}+\frac{1}{\log T}\right).
$$

The terminal magnitude is monotone on each folded bin. The six thresholds each select a subinterval of relative length $(2/\pi)\arcsin z_p$. The intersection still consists of finitely many boxes, each with side lengths at most the original width. The strip estimate gives the same absolute error $O(m2^d/H)$, where $m=64^{-d}$. A height subwindow of half-width at least $a/H$ can use the narrow Poisson estimate with a bandwidth loss of $O(\log H)$. A shorter subwindow fits inside one of half-width $a/H$, where the original word count bounds it by $O(m a\log T/H)$. Dividing by the word count in the parent window proves the joint law.

Partition height into $M_0$ intervals and each $Z_p$ into $M_p$ intervals. Given $E$, the total variation distance between the seven bin labels and their counterparts under the product law is

$$
O\!\left(\frac{M_0+2^d\sum_p M_p}{H}+\frac1{\log T}\right).
$$

To control all phase labels together at a fixed Poisson center, add squared Fejér jitter and switch one coordinate at a time. A label can change only near one of the $O(M_p)$ boundaries in that coordinate. The other five coordinates still pass the original word's interval tests, possibly translated. Use their original widths in the box bound and use the displacement width for the coordinate that switches. Averaging over the jitter bounds the total error across the phase labels by $O(m2^d\sum_p M_p/H)$. The smoothed density differs from the Haar density by an integrated error of $O(m/\log T)$ over the word.

For the height labels, use the same narrow kernel with $b=a/H^2$ and boundary margin $\Delta=a/H$. Integrate over the Poisson centers in $I$ and use the center's height label. For an ordinate in the window at distance greater than $\Delta$ from every height boundary, the narrow kernel assigns $O(b/\Delta)$ mass to a different height bin or outside $I$. The word counts within $\Delta$ of the boundaries give a combined upper bound of $O(M_0 m\Delta\log T)$. The same boundary count handles ordinates outside $I$ within $\Delta$ of its endpoints. For the remaining ordinates outside $I$, comparison with the broad kernel gives a total contribution of $O((ab/\Delta)m\log T)$. Normalization by the actual word count makes the height error $O(M_0/H)$.

Keep the sign of each reading and quantize its magnitude. The six signs give the terminal 64-gate label, with the nonnegative convention at a cosine tie. The relative frequency estimate for each complete word gives the same total variation bound for the joint law of the full word and the labels against the model with uniform words and independent product magnitudes and local height. In that model, conditional on the terminal gate, the first $d-1$ gates are independent of these labels. Using only the height label, the six terminal signs and the six magnitude labels, the best probability of recovering the entire prefix therefore differs from $64^{1-d}$ by at most the stated total variation bound.

### Reading one half-circle to distinguish twelve frames {#ou-one-sensor-half-circle}

Which side of a circle contains one measured phase difference? In the limiting six-prime experiment this single decision is enough to attain the largest possible separation between the twelve frame probabilities using one switchable phase sensor. The sender also reads the native bit $Y$. The receiver gets just the agreement bit. [Six-prime orthogonality calibration](#ou-native-frame-orthogonal-triples)

`MODEL` Each trial applies the same depth-one native bilateral gate twice. The bit is $Y=1$ if the starting Hurwitz ray and its next two arrivals are pairwise orthogonal, and $Y=0$ otherwise. The six incoming clocks use the primes $(p_0,p_1,p_2)=(2,3,5)$ and $(q_0,q_1,q_2)=(7,11,13)$. At ordinate $\gamma$, the sensor reads a character of the raw carrier phases $\theta_i=\gamma\log p_i$ and $\theta_{3+j}=\gamma\log q_j$ modulo $2\pi$, before the gate offsets are added. Each trial draws fresh offsets $(v,w)$ and uses the same draw for both gate applications. Their joint density relative to normalized Haar measure is $1+\frac19\sum_{i,j}\cos(v_i-w_j-a_i+b_j)$, with $a=(0,18,57)\pi/32$ and $b=(14,43,13)\pi/32$.

The twelve Hurwitz ray frames are represented by matrices $O$. For each $k=0,1,2$, the cyclic support consists of the edges $e=(j,i)$ with $j=(i+k)\bmod 3$. On those edges $O_{ji}=s_i\in\{-1,1\}$ with $\prod_i s_i=1$, and the other entries are zero. Write $O_e=O_{ji}$, $f_e(\theta)=\cos(\theta_i-\theta_{3+j}+a_i-b_j)$, and $c=1/(18\pi^2)$. The correlated offsets give $\Pr(Y=1\mid\theta,O)=3/8-c\sum_e O_e f_e(\theta)$. [Six-prime preparation and its conditional event law](https://github.com/the-omega-institute/trureturing-experiments/blob/ef3e9a7b087cac078b5602ffe1c992d7fdaf7768/experiments/omega-unification/six-prime-native-event/README.md)

In the limiting model the six raw phases have their joint Haar law. Each independent trial draws one nonzero integer character from a fixed menu using the same probabilities on every trial, independently of the current preparation. The encoder can use any randomized binary rule on the measured phase and $Y$. Its setting and random choices are private. The sensor has a common unknown fixed offset $|\phi|\le\beta$. At each setting, additive jitter $\xi$ is independent of the phases and gate draws and has the same calibrated first moment $m=\mathbb E e^{i\xi}$. The calibration subtracts $\arg m$ from the measured phase when $m\ne0$. Each frame gives an interval of possible population report probabilities. For identification from repeated reports of one unknown frame, the candidate intervals allow separate admissible offsets.

`ARGUED` Write $t=\cos\beta$. For $0\le\beta<\pi/2$, set $r_1=1/(2t)$ and $r_{j+1}=(r_j+1)/t$. The largest achievable minimum distance between the twelve intervals is

$$
\frac{2c|m|}{\pi(r_2+r_4+r_6)}.
$$

For $\beta\ge\pi/2$ or $m=0$, all twelve intervals have a common point for every design. For the bound, only the difference between the two binary processing probabilities at $Y=1$ and $Y=0$ enters frame contrasts. This function is bounded in magnitude by one. Character orthogonality lets each setting see at most one left-right edge. Its first cosine projection in any direction has magnitude at most $2/\pi$, attained by the sign of the cosine. The frame-independent baseline is constant in $\phi$ because each nonzero character of Haar phases is uniform. Thus each frame's centered score, before the common factor $-c$, has the form $A_O\cos\phi+B_O\sin\phi$, where $A_O=\sum_e O_e A_e$ and $\sum_e|A_e|\le2|m|/\pi$. Its interval contains $A_O$ and $tA_O$, the latter by averaging its values at the two extreme offsets and using continuity. At $\pm\pi/2$ every interval includes zero in centered score units.

Inside each centered score interval, take the segment with endpoints $A_O$ and $tA_O$. If $2k$ scores lie in $[-R,R]$, their segments also lie there and are at least as far apart as the full intervals. The ordered scores and their negated reverse satisfy the same gap constraints. The function $\min(y,ty)-\max(x,tx)$ is concave, so each adjacent constraint $\min(y,ty)-\max(x,tx)\ge\delta$ defines a convex feasible set. Averaging therefore preserves a segment gap of at least $\delta$. The resulting positive scores start at least at $r_1\delta$ and the $k$-th is at least $r_k\delta$. Order the three cyclic supports by their sums of absolute coefficients. The interval with radius equal to the $j$-th sum contains at least $4j$ scores. Adding the three inequalities gives the bound. For equality let the two active edges on support $h$ in that order have weights $(r_{2h}\pm r_{2h-1})/2$ before normalization by $r_2+r_4+r_6$. Select one edge with its normalized weight, apply its preset phase correction $a_i-b_j$ and the instrument calibration, and take the sign of the cosine. Report one if this sign agrees with $2Y-1$. The four sign combinations on the two selected edges give exactly the desired four levels on each support. [Derivation, sensor conventions and arithmetic example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302775271)

`CERT` In the six-prime Haar experiment, take $t=4/5$ and $|m|=1/2$. Use the six-setting encoder attaining the interval spacing above, with an instrument offset fixed throughout each experiment and fresh independent preparations and jitter. The smallest fixed number of independent trials permitting at least 95% success simultaneously for each of the twelve frames and every admissible offset is **391,972,731**.

Let $S=r_2+r_4+r_6$ and let $w_e$ be the normalized probability of selecting edge $e$ (zero on unused edges). For frame $O$ the signed score is $s=-S\sum_e w_eO_e=-\pi S A_O/(2|m|)$. Its Bernoulli parameter lies between $1/2+Ks$ and $1/2+Kts$, where $s$ ranges over the six positive and six negative radii and $K=8192/(18\pi^3\cdot165345)$. Eleven ordered randomized count thresholds give a decoder. The assignment probabilities for one label, as a function of the count, increase and then decrease. Differentiating their binomial average yields a Bernstein polynomial with differences of adjacent assignments as coefficients, positive before negative. Hence the success probability has its minimum over a parameter interval at one of the endpoints. At 391,972,731 trials the exhibited decoder attains at least 95% success at all 24 endpoints. At one fewer trial a prior on ten selected endpoints gives optimal weighted success strictly below 95%. [Thresholds, prior construction and standalone interval verification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302923859)

`CERT` Set $\beta=0$ and $m=1$. On each cyclic support $k=0,1,2$, take the edges $e=(j,i)$ with left indices $i=0,1$ and $j=(i+k)\bmod 3$. Their weights are $(2+4k)/21$ and $1/21$, respectively. These are the entries of the nine-coordinate vector $L$, with zeros on the three other edges. Under Haar sampling this six-setting encoder has twelve Bernoulli rates $1/2-2c\ell/(21\pi)$ for $\ell=-11,-9,\ldots,11$. The smallest fixed number of independent trials giving at least 95% identification probability for **each** frame is **32,502,550**. Uniform sampling from the first 128 positive ordinates of the $\zeta$ zeros with analytic multiplicity gives **331,107,340** trials with this six-setting encoder.

Under the empirical law of these 128 ordinates, set $M_{ef}=\mathbb E[f_e(\theta)\operatorname{sgn}(f_f(\theta))]$ and solve for $u=M^{-1}L$. The nine-setting encoder chooses edge $e$ with probability $|u_e|/\|u\|_1$, multiplies its half-circle sign by $\operatorname{sgn}(u_e)$, and reports one if the corrected sign agrees with $2Y-1$. This encoder needs **58,852,383** trials. Each count holds for its specified encoder with a decoder allowed to randomize. The interval certificates give a Bayes upper bound below 95% at one trial fewer. At the stated count a randomized threshold decoder exceeds 95% on every frame. The finite calculations use Arb zero enclosures at 160-bit working precision. The total zero count through height 284 is 128, with one zero in each of the first 128 disjoint enclosures and the 129th enclosure above 284. [Zero enclosures, interval calculation and binomial certificates](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302775271)

`ARGUED` The critical-line theorem [@thm-ou-ch03-imported-rh], the sharp-cutoff Landau estimate in Appendix C.1, and Weyl's criterion give the six-prime Haar limit over $0<\gamma\le T$ counted with analytic multiplicity. The fixed six-setting encoder's half-circle boundaries have Haar measure zero, so its twelve report probabilities converge to the Haar rates above. The strict margins at the two adjacent trial counts imply that for all sufficiently large $T$ the minimum for 95% identification on every frame with this fixed encoder is exactly **32,502,550**. The onset height remains open. [The Landau sum with a sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

### A prime-square signal and a frame label in one bit {#ou-hidden-prime-square}

`MODEL` Draw a positive zeta ordinate $g\le T$ uniformly by analytic multiplicity and use the six-prime native gate at the unknown Hurwitz frame $O$. Here $Y$ records mutual orthogonality of the starting ray and the next two arrivals under a repeated depth-one gate. At each exposure use fresh gate offsets with the [calibrated native joint law](https://github.com/the-omega-institute/trureturing-experiments/blob/ef3e9a7b087cac078b5602ffe1c992d7fdaf7768/experiments/omega-unification/six-prime-native-event/README.md). It gives $\Pr(Y=1\mid g,O)=3/8-c\langle O,f(g)\rangle$, where $c=1/(18\pi^2)$ and $f_{ji}(g)=\cos(g\log(p_i/q_j)+a_i-b_j)$ for $(p_i)=(2,3,5)$ and $(q_j)=(7,11,13)$ with that calibration’s fixed offsets. Given $g$, the private setting and sign draws are independent of the gate randomness. Both $O$ and the choice of protocol $j$ are fixed across trials. Each independent trial privately chooses between two reports with equal probability. In the first, the orthogonality bit $Y$ is compared with a private sign of conditional mean $F=\sum L_{ji} f_{ji}(g)$, where $f_{ji}$ is the cosine of the known left-right phase difference including the preset offset. The rows of $21L$ are $(2,1,0),(6,1,0),(10,1,0)$. Select one edge with its weight to generate the sign, and send one if the sign agrees with $2Y-1$. The second report sends one with probability $(1+\cos(g\log4))/2$. Its comparison is a fair coin. The receiver knows the cutoff and the protocols and receives one bit per trial, with the private setting withheld. [Six-setting construction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302055617)

`ARGUED` Let $j=0,1$ denote the fair and phase-dependent comparisons, $k_O=21\langle O,L\rangle=-11,-9,\ldots,11$ across the twelve frames, $c=1/(18\pi^2)$, and $L_T=T/(2\pi N(T))$, with $N(T)>0$ the number of positive ordinates through $T$ including multiplicity. The imported RH theorem [@thm-ou-ch03-imported-rh] converts the sharp-cutoff sum into a phase sum. The common experiment gives
$$
p_{O,j}(T)=\frac12-\frac{ck_O}{84}-j\frac{\log2}{8}L_T+
O\!\left(\frac{\log^2(3T)}{N(T)}\right).
$$
Every nonconstant mode of $F$ or $F f_{ji}$ has a prime exponent vector of sum zero, so none has a prime-power main term. The constant in $\mathbb E[Ff_{ji}]$ is $L_{ji}/2$. The phase-dependent branch instead contributes at $4=2^2$, where $\Lambda(4)/\sqrt4=(\log2)/2$. The frame gaps have positive limits, while this common shift decays at rate $L_T$. [Sharp-cutoff formula](https://github.com/the-omega-institute/trureturing-books/blob/962af14dc6591f63e3f6f1f86672ea3a287713d5/books/omega-unification/en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

**Worked comparison with the phase sum.** Keep the same offset law and cutoff. Use only the comparison with $2Y-1$, and let the private sign read the raw phase sum at the chosen pair $(p_i,q_j)$. Put $\delta_{ji}=a_i-b_j$ and $d_{ji}=\cos\delta_{ji}[(\log p_i)/p_i+(\log q_j)/q_j]$. Draw one of the six pairs with $L_{ji}>0$ with probability $L_{ji}/(Z|d_{ji}|)$, where $Z=\sum_{L_{ji}>0}L_{ji}/|d_{ji}|$. The sign has mean $\operatorname{sgn}(d_{ji})\cos(g\log(p_iq_j))$ and is drawn independently of the gate offsets given $g$ and the pair. Each $d_{ji}$ used here is nonzero.

At $(2,7)$, multiplication by the matching difference cosine gives $[\cos(g\log4+\delta_{00})+\cos(g\log49-\delta_{00})]/2$. The other pairings have at least two primes with nonzero exponents. The same calculation on the other chosen pairs gives report probabilities $1/2+cL_T k_O/(42Z)+O(\log^2(3T)/N(T))$. All twelve probabilities are $1/2$ for Haar phases. With the zeta sampling law their leading spacing is $cL_T/(21Z)$, supplied entirely by the prime squares. Thus a private sum-phase comparison makes the arithmetic term itself distinguish the frames at sufficiently large cutoffs. [Square-mode calculation and frame scores](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316935693)

Return to the two-report protocol $p_{O,j}(T)$. Distinct frames have positive limiting spacings, and the two reporting modes in a fixed frame differ by $(\log 2)L_T/8+o(L_T)$. The least fixed number of independent trials permitting 95% success on **both** labels for every frame and either readout satisfies $n_{95}(T)L_T^2\to360.39898374\ldots$. Put $a=(\log2)/8$, $\sigma_*^2=1/4-(c/84)^2$. As $T\to\infty$, with $\Phi$ the standard normal cumulative distribution function, whenever $nL_T^2\to u>0$ finite, the optimal worst-case success tends to $\Phi(a\sqrt u/(2\sigma_*))$. For a fixed frame the likelihood-ratio threshold between the two Bernoulli laws differs from their midpoint in frequency by $O(L_T^2)$, so the binomial central limit theorem gives the same limiting success on both alternatives. A frame with $|k_O|=1$ supplies the largest limiting variance and its equal-prior binary test gives the upper bound. For attainment, estimate the frame from the nearest of the twelve limiting probabilities before testing at the midpoint of the two actual finite-height rates for the selected frame; its fixed spacing makes the first error tend to zero. The critical value follows by inverting the limiting probability. `CERT` In the first 128 positive ordinates the marked branch changes the final rate by $-0.0306499034781644\ldots$ in every frame. The twenty-four finite probabilities are jointly distinct with minimum gap $0.00000133154538481955\ldots$ by interval arithmetic. [Proof and finite-height calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303037933)

### Matching Prescribed Words to Target Heights {#ou-poisson-word-target-heights}

`ARGUED` The classical Riemann Hypothesis gives a bound on the argument term that sharpens the multiplicity estimate. In the Riemann–von Mangoldt formula, the jump of the argument term $S(t)$ at an ordinate $\gamma$ equals the analytic multiplicity. Apply the bound $|S(t)|=O(\log T/\log\log T)$ to both one-sided limits to obtain a uniform multiplicity bound of $O(\log T/\log\log T)$ in the window. [Carneiro, Chandee, and Milinovich, Theorem 1](https://arxiv.org/pdf/1503.00955)

Suppose each row of a preparation table specifies a complete depth-$d$ word and a target height $y\in I$. Each word occurs at most $R$ times, and target heights may repeat. Take $0<h\le a$ with $H_h\ge C2^d$ at the comparable height scale and

$$
h\ge C'\frac{R64^d}{\log\log T}.
$$

For sufficiently large fixed constants $C,C'$, every row can be assigned a distinct stable ordinate within $2h$ of its target. Choose the nearest point to the target in $[U-a+h,U+a-h]$ as the center and use half-width $h$. The resulting interval contains the target, lies in $I$, and stays within $2h$ of the target. The stable count in this interval is at least a constant times $h64^{-d}\log T$. Dividing by the multiplicity bound leaves at least $R$ distinct candidates in every such interval. For each word, assign rows in sequence and choose an unused candidate each time. The stable phase events for different words are disjoint, so those assignments also use distinct ordinates.

With a complete list of stable ordinates for one word, a proposed tolerance $\eta$ has an exact test. Sort that word's targets as $y_1\le\cdots\le y_k$. A distinct matching exists precisely when each interval $[y_i-\eta,y_j+\eta]\cap I$ has at least $j-i+1$ candidates. Necessity follows because every target in this run must be matched within the interval. For sufficiency, each target's neighborhood is a contiguous block in the sorted candidate list, and both ends move monotonically with the target. If a subset violates Hall's condition, split the union of its neighborhoods into contiguous blocks. Some block has fewer candidates than targets assigned to it. For the smallest and largest indices $i,j$ of those targets, the candidate interval is exactly that contiguous block, which violates the count condition. The condition for a single target rules out empty neighborhoods.

### Verifying a Matching with Isolating Intervals {#ou-poisson-word-isolating-interval-match}

`ARGUED` Suppose the ordinates are supplied as sorted, disjoint isolating intervals $[\ell_j,u_j]\subset I$. First check the six phase images of each interval. For prime $p$, take the phase $\gamma\log p/(2\pi)\bmod 1$ and then the folded coordinate $2\operatorname{dist}(\gamma\log p/(2\pi),\mathbb Z)$. If all six folded images lie in the middle halves of the specified intervals, the candidate belongs to the stable part of that word.

At tolerance $\eta$, a candidate interval contained in $[y-\eta,y+\eta]$ certifies a match for every possible ordinate in that interval. Intersection with the tolerance window leaves a match possible. Both relations admit the same greedy check. Process targets in increasing order. Among unused candidates, discard intervals whose left endpoint is below $y-\eta$, and take the first remaining interval if its right endpoint is at most $y+\eta$. A discarded interval also fails for every later target. If the right endpoint of the first remaining interval exceeds the upper tolerance, so do the right endpoints of all later intervals. For intersection, discard intervals whose right endpoint is below $y-\eta$, and require the first remaining interval to have left endpoint at most $y+\eta$.

Both checks use monotone endpoints. If a feasible assignment gives an earlier target a later candidate and a later target an earlier candidate, swapping them preserves both endpoint inequalities. Thus any feasible assignment can be put in order. In an ordered assignment, the first target can take the earliest eligible candidate while leaving all subsequent assignments available. Induction proves completeness of the greedy check. With $k$ targets and $n$ sorted candidates, each check uses $O(k+n)$ comparisons. Success of the containment check certifies one assignment for all ordinates in the supplied intervals. Failure of the intersection check rules out a match for any realization in the candidate list. In the remaining cases, the isolating intervals can be refined.

### Radial edge weights on the twelve native rays {#ou-native-radial-finite-graph}

The native quaternion rays form the twelve tetrahedral rotations. Partition them into the three cosets of the Klein four subgroup. Equal rays have rotation distance zero, rays in different cosets are $2\pi/3$ apart, and distinct rays in one coset are $\pi$ apart. On each edge of a finite undirected multigraph give these pairs weights $x\ge y\ge z\ge0$, respectively. Sum over uniformly counted internal rays, leaving two distinct terminals. If every edge also satisfies $x+z\ge2y$, then the effective terminal weights obey $X\ge Y\ge Z$ and $X+Z\ge2Y$. The condition is necessary for an edge type to preserve the distance ordering on every graph that uses it.

With the two-terminal weights preserved, do three full pair tables determine the three-terminal orthogonality reading? Two stars and a triangle give the same pair tables, with a lower orthogonality probability on the triangle than on any forest with those tables. [The closure proof and three-terminal examples](appendix-d-native-radial-three-terminals.md)
