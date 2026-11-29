# D.5.17 Clock reunions and path-dependent readings

## D.5.17.1 Sharp proper-time bound at bounded thrust {#reunion-bounded-thrust-time}

**With a thrust bound on every turn, how much proper time does the equal-clock reunion require?** `MODEL` In the [bounded-acceleration reunion](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-smooth-reunion-velocity-triangle), the two clocks must visit $U,V$ in opposite orders, starting and ending at rest. At $U,V$ impose inertial dwells of proper durations $3h/5,4h/5$, with $h>0$. Fix a proper-acceleration cap $A>0$ and allow the location and laboratory time of reunion to depend on the schedule. The sharp lower bound for the common clock reading is

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

`ARGUED` Proper acceleration magnitude is speed on the unit future velocity hyperboloid. Each change of velocity therefore takes at least the hyperbolic distance between its endpoints divided by $A$. Along $T,U,V,T$ the distances are $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$. Their sum gives the logarithm in the bound. With piecewise continuous acceleration, follow each shortest geodesic at constant hyperbolic speed $A$ to attain all three bounds. The other clock takes the reversed velocity schedule, reuniting after the same proper time with the marked-direction difference already computed.

If the entire velocity history must be smooth, acceleration vanishes continuously at the boundary of every positive inertial dwell. The change of velocity therefore cannot attain the distance bound at constant speed $A$. Replace the ends of each constant-acceleration segment by progressively shorter smooth transitions below the cap, and adjust its duration so the integrated speed still equals the required distance. The total time then approaches the bound arbitrarily closely. The same value is a minimum for piecewise continuous acceleration and an infimum for smooth histories.

Return to the [two velocity schedules](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-steering-time-infimum).

## D.5.17.2 Distinguishing paths from field gradients and moments {#reunion-field-path-moments}

<a id="reunion-route-reunion-path-field-gradient"></a>

**If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?** `MODEL` Prescribe two moves $X,Y$ in a flat laboratory. They advance distances $a>0$ along the positive $x$ axis and $b>0$ along the positive $y$ axis, respectively. Each begins and ends at rest, with smooth acceleration and deceleration. Translate the same speed history to the next starting point. Each move uses only collinear velocities, so its Fermi–Walker frame returns to its original orientation at rest. Two words with the same counts of $X,Y$ reunite at the same spacetime event with equal accumulated proper time and aligned gyroscopes. [Reunion and frame transport](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-smooth-reunion-velocity-triangle)

Add a passive phase probe for a prescribed static Abelian connection $\alpha$ with curvature $d\alpha=f(x)\,dx\wedge dy$. Assume the guide maintains the prescribed motion and the probe retains coherence. Start with $A_0=XY,\ B_0=YX$ and concatenate $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$, reading words from left to right. Write $L_m(f)$ for the difference of the integrals of $\alpha$ along $A_m,B_m$. Stokes' formula gives $L_0(f)=b\int_0^a f(x)\,dx$. At level $m$ the common spatial displacement is $(2^m a,2^m b)$. With $T_d f(x)=f(x+d)$, concatenation therefore gives $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$.

`ARGUED` The four-leg routes $XYYX$ and $YXXY$ have equal readings for every constant $f$. With the linear gradient $f(x)=B_0+gx$, their integral difference is exactly $-g a^2b$. In general each finite difference lowers polynomial degree by one. Thus $L_m$ vanishes on every polynomial of degree below $m$, and the first visible power gives

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

The instrument measures the phase modulo $2\pi$ after multiplication by the coupling. A calibrated gain in the small-phase range or continuous phase unwrapping during a gain scan can recover the signed integral difference. This specified probe tests which classes of fields give equal responses on two equal-clock routes.

<a id="reunion-route-reunion-gradient-finite-resolution"></a>

**With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?** In the [orthogonal concatenation](#reunion-route-reunion-path-field-gradient) fix the common spatial endpoint $(X,Y)$ and set $N=2^m,\ a=X/N,\ b=Y/N$. Each route makes $N$ horizontal and $N$ vertical moves. To specify the spatial resolution of the field, suppose $|f^{(m)}|\le M$ on $[0,X]$. In units of the full bounding rectangle's area the sharp bound is

$$
\frac{|L_m(f)|}{XY}\le M X^m\,2^{-m(m+5)/2}.
$$

`ARGUED` Write each difference $f(x)-f(x+d)$ as $-\int_0^d f'(x+y)\,dy$. Iteration gives an $m$-fold integral with shifts $a,2a,\ldots,2^{m-1}a$, in addition to the original integral over a cell of width $a$ and height $b$. Multiplying the lengths and substituting $a,b$ gives the bound, with equality for $f(x)=Mx^m/m!$. If one has only an amplitude bound $|f|\le C$, the signed sum over $N$ cells in distinct columns gives $|L_m|/(XY)\le C/N$. Smoothly approximate the appropriate sign times $C$ on each column interval, narrowing the transitions, to approach this amplitude bound.

A cosine field and a sine field can be applied separately to measure the complex response. For $f(x)=e^{i\kappa x}$ put $\operatorname{sinc}u=\sin(u)/u$ and $\operatorname{sinc}0=1$. Then

$$
\frac{|L_m(f)|}{XY}=\frac{1}{N^2}
\left|\operatorname{sinc}\frac{\kappa X}{2N}\right|
\prod_{\ell=0}^{m-1}2\left|\sin\frac{2^\ell\kappa X}{2N}\right|.
$$

The sinc factor integrates over one cell. Each exchange adds one sine factor. For example, for $m\ge1$ every integer multiple of $4\pi$ in $\kappa X$ makes the factor at the longest shift $X/2$ vanish. Both distinct routes then agree on this whole family of fields. Varying the spatial frequency tests whether a difference becomes visible again.

<a id="reunion-route-monotone-path-moment-completeness"></a>

**Given the endpoint and the move count in each direction, which fields identify the whole route?** `MODEL` Allow all monotone words in the [orthogonal moves](#reunion-route-reunion-path-field-gradient), each with $n$ horizontal steps of width $a$ and $m$ vertical steps of height $b$, where $n\ge2$. Counting columns from zero, the path crosses column $j$ at height $b h_j$, with integers $0\le h_0\le\cdots\le h_{n-1}\le m$. These heights determine every turn. Choose the connection $\alpha=-yf(x)\,dx$ and take the path with all horizontal moves first as reference. The relative integral is

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` Apply the fields $f(x)=1,x,\ldots,x^{n-1}$. For the power $x^k$ the column integral is a degree-$k$ polynomial in $j$ with leading coefficient $a^{k+1}$. These polynomials form a basis, and evaluation on the $n$ distinct columns gives an invertible matrix. The unwrapped phase readings therefore recover every height.

If the highest measured degree is $n-2$, the vertical move budget determines whether all the readings can coincide on distinct paths. Their height difference must have the form $d_j=\lambda(-1)^j\binom{n-1}{j}$. This finite difference vector kills every lower degree, and the measurement matrix has a one-dimensional nullspace. A nonzero $\lambda=d_0$ is an integer. Append $d_{-1}=d_n=0$. The sum of positive increments cannot exceed the $m$ upward moves of a single path. Alternation gives this sum exactly as $\sum_j|d_j|=2^{n-1}|\lambda|$. Conversely assign the positive increments to the first path and the magnitudes of the negative increments to the second, adding any remaining common vertical moves after the final column. Thus an indistinguishable pair exists precisely when $m\ge2^{n-1}$. The next power $x^{n-1}$ gives an absolute integral difference $b|\lambda|a^n(n-1)!$. For example at $n=3,m=4$ the heights $(1,1,4)$ and $(0,3,3)$ have identical constant and linear field readings, while the quadratic field separates them by $2ba^3$.

## D.5.17.3 A field calibrated with the zero spectrum {#reunion-field-spectral-clocks}

<a id="reunion-route-reunion-zero-spectrum-field"></a>

**Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?** `MODEL` In the [fixed-endpoint field probe](#reunion-route-reunion-gradient-finite-resolution) make two concatenation exchanges. The four columns carry signs $+,-,-,+$. At calibrated $s>0$ prescribe the static curvature density $f(x)=M(sx/X)$, where $M(t)=\mathbb E\cos(\gamma t)$ is the normalized cosine reading of one centered zero preparation. Put $C(s)=L_2(f)/(XY)$ and $J(t)=\int_0^t M(v)\,dv$. Integration over the four columns gives

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` Write $r=x/X$ and use $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ for the four column signs $e(r)$. This kills $1,r$ and gives $\mathcal L(r^2)=1/64$. For any fixed, nonempty finite zero cutoff, $C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$. For the width-one full spectrum with the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) has nonanalytic term $\sinh(t)\log t/(2Z)$, where $Z$ is the normalizing mass. At $t=sr$ the term $sr\log s$ also cancels, leaving

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

The bracket is positive since $2^{16}>3^9$. For sufficiently small positive $s$ the full spectrum and each fixed finite cutoff therefore have opposite signs. The available range of $s$ depends on the cutoff. The full spectrum has a further identifiable feature at $s=\log2$. Only $J(s)$ reaches the first prime power there. Both $C$ and $C'$ are continuous, and the right limit minus the left limit of $C''$ is $1/(4Z\sqrt2)$. This signal uses the prescribed field profile and phase readout.

## D.5.17.4 Hexagram transport and register execution {#reunion-field-hexagram-execution}

<a id="reunion-route-hexagram-path-concatenation-census"></a>

**Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?** `MODEL` Attach a fixed [§38.18 bilateral gate](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) to each move $X,Y$ of the [field-probe experiment](#reunion-route-reunion-path-field-gradient). Each gate acts by $q\mapsto u_s q u_t^{-1}$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ and the two sign triples are chosen independently from eight possibilities. This compares the rotor actions of selected gates. A priority-ordered divisibility program additionally requires input registers and eligibility rules. In operator product order set $P_0=XY,\ Q_0=YX$ and iterate $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$. Equality in the table means equality on every input.

| Exchange level | Single-side equal, opposite, other (64 pairs) | Bilateral equality on signed rotors (4096 pairs) | Bilateral equality on rays (4096 pairs) |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` The table admits an integer calculation. Enumerate the eight choices for each single-side factor. Store doubled coordinates $(r,v)=2u$ with a three-vector $v$, and use $((r w-v\cdot z),\,r z+w v+v\times z)/2$ for every multiplication. The output is again a doubled coordinate vector. For each pair start the iteration at $(u_su_t,u_tu_s)$. If the sign triples differ in zero or three positions the factors commute, giving $16$ pairs. For the $24$ pairs differing in one position the products are opposite at level $1$ and equal from level $2$. For the $24$ pairs differing in two positions the ordered products return to their initial values after four iterations, and neither sign gives equality at any of those four levels. Checking these four iterations verifies the counts for all levels. Bilateral equality on signed rotors requires the two sides to agree individually up to the same sign. On rays the signs are independent. These conditions give the last two columns.

For example choose $(1+i+j+k)/2$ and $(1+i-j-k)/2$ as the left factors of $X,Y$ and use the same right factor for both. At level $1$ the two left products are precisely the original second and first rotors, respectively. The identical right transport preserves their difference. As the level increases, every fixed low-degree static Abelian field reading can agree while the same pair of hexagram gates continues to distinguish the order.

<a id="reunion-route-hexagram-executable-prefixes"></a>

**When every step must pass an integer divisibility check, can the halt time reveal the order?** `MODEL` Read each [paired hexagram word](#reunion-route-hexagram-path-concatenation-census) in execution order, trying only its scheduled gate and recording the number of steps before the first failure. The words have the same counts of $X,Y$, and one begins with $XY$ while the other begins with $YX$ up to interchange of names. By the [coset criterion for integer gates](ch03-s04-s11-composable-smoothing-windows.md), inputs of even coordinate sum pass every step. On an odd-sum register a gate is executable precisely when its two trigrams are in the same coset modulo $Q_8$, and an accepted output still has odd coordinate sum. Exactly $32$ of the $64$ gates meet this condition.

`ARGUED` On odd-sum inputs, $1024$ of the $4096$ ordered gate pairs let both routes finish, and $1024$ halt both immediately. For the other $2048$, one route halts after one move and the other after zero. Among the $1024$ pairs that finish, compare endpoint transport. The two columns require equality on every odd-sum input, respectively as signed values and as real projective quaternion rays $[q]=\{q,-q\}$ at fixed norm.

| Exchange level | Equal signed outputs | Equal real projective outputs |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

To reproduce the count, separate the two one-side trigrams by the parity of their Hamming distance. Of the $32$ even-distance pairs, $8$ give equal products and $24$ a noncentral difference at every level. The odd-distance counts start the same, become $8$ equal and $24$ opposite at level $1$, and are all equal from level $2$. Executability of both gates requires the same distance parity on the two sides and the same coset for their initial trigrams. Within a distance class the latter condition retains exactly half the pairs: flipping every sign in both triples on one side interchanges the two cosets and preserves the indicated counts. At level $1$ this gives $(8^2+8^2+24^2)/2=352$ signed equalities. Testing integer basis vectors and $e_i+2e_j$ forces a consistent projective sign across odd-sum inputs. These results use specified gate schedules. Running a list that instead selects the first divisible instruction requires the actual priority list.

## D.5.17.5 Fourier reconstruction with noisy readings {#reunion-field-fourier-reconstruction}

<a id="reunion-route-reunion-column-fourier-noise"></a>

**With measurement error, when is the recovered path still unique?** In the [column reconstruction experiment](#reunion-route-monotone-path-moment-completeness) take an odd number $n\ge3$ of horizontal steps and at least one vertical step. Apply the real and imaginary parts of $e^{2\pi i kx/(na)}$ as fields, with $|k|\le(n-1)/2$. Divide the signed phase integral by $-abn$ and combine the two readings into $Z_k$. Integration within each cell of width $a$ gives exactly

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` Divide out the known complex factor. For conjugate-symmetric frequency errors, Parseval's identity gives $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$. Raw frequency error $\|\Delta Z\|_2$ is thus amplified in root mean square height error by at most $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$. For unrestricted real height perturbations, an error supported on the highest frequency pair attains the bound.

The path heights are integers. In the calibrated frequency readings the Euclidean distance between distinct paths is therefore at least $1/\sqrt n$. This is attained by the all-zero height vector and the vector with a single unit in its last column. If the total reading error satisfies $\|\Delta H\|_2<1/(2\sqrt n)$, the nearest feasible path uniquely recovers the true order. At equality the midpoint of the displayed pair is consistent with both routes. The norm includes all $n$ frequencies, with negative frequencies supplied by conjugation. The phase integrals use calibrated unwrapped readings.

## D.5.17.6 Zero-spectrum signs and bounded readout errors {#reunion-field-spectral-sign-and-noise}

<a id="reunion-route-reunion-four-strip-zero-sign-test"></a>

**Is the sign difference resolvable at a specific delay and finite reading precision?** Set $s=3/20$ in the [four-column exchange probe](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-zero-spectrum-field). With area normalization the signal for a single signed ordinate pair is

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` At $\gamma_1=14.134725142\pm3\cdot10^{-9}$ the reading satisfies $-0.015994<K(s\gamma_1)<-0.015993$. At the same delay the full centered spectrum gives a reading in $(0.02240,0.02549)$. For a source promised to be one of these two preparations the intervals remain disjoint even with absolute measurement error at most $0.018$. A threshold of $0.003$ classifies the reading.

For replication, enclose each of the first $10142$ positive ordinates within $3\cdot10^{-9}$ of its tabulated value and accumulate $Z_n=\sum 2/(1+\gamma^2)$ and $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$ with outward rounding. This gives $0.04586940495<Z_n<0.04586940499$ and $0.00110121561<N_n<0.00110121563$. The signed four-column integral of a cosine gives $|K|\le1/4$. Bound the absolute omitted numerator by $(0.04614-\inf Z_n)/4$, then divide the whole numerator interval by $Z\in[\inf Z_n,0.04614]$. [Full centered spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="reunion-route-reunion-raw-frequency-radius"></a>

**How far apart are the closest routes when the noise bound is on the raw instrument readings?** Keep the unit probe amplitudes and normalization of the [frequency experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-column-fourier-noise). Set $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$ and include both conjugate frequencies in the error norm. In the readings $Z_k$ before correcting for the column width, the distance between the two closest distinct routes is

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` If just one column differs by one, each normalized Fourier coefficient difference has magnitude $1/n$, giving exactly $d_1$. Such a pair is feasible whenever at least one vertical move is available. Any other integer height difference with squared norm at least two has squared raw reading distance at least $2q/n$ by Parseval, with $q=s_K^2$.

To compare the bounds write $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$. For $0\le y\le(\pi K/n)^2$, the interior second derivative of the cosine term in $y$ has the sign of $\sin z-z\cos z$, with $z=2v\sqrt y\in[0,\pi]$. This expression starts at zero and has derivative $z\sin z\ge0$. Thus $g$ is convex and lies below its endpoint chord. Evaluate at $y=(\pi k/n)^2$ and average over the frequencies. This gives $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$, using $q>4/\pi^2>2/5$ at the last step. Every integer difference of squared norm at least two therefore gives a greater distance. A raw reading error below $d_1/2$ uniquely determines the path, and at equality the midpoint between two closest readings is ambiguous.

## D.5.17.7 Three-station clock calibration and spectral drift {#reunion-field-three-station-rate-inversion}

<a id="reunion-route-four-leg-linear-lapse-clock"></a>

**If the laboratory's stationary clocks run at different rates, do the four exchanged legs still give equal proper times?** `MODEL` Use the [four-leg reunion](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-path-field-gradient) in the static metric $d\tau^2=N(x)^2dt^2-dx^2-dy^2$ with $c=1$ and $N(x)=1+gx>0$ across the apparatus. Fix the coordinate speed profile and duration of each type of move, keeping all legs timelike. The routes $XYYX$ and $YXXY$ still reunite at a single event, each crossing the same two horizontal column intervals once. Their horizontal contributions agree column by column since the metric is independent of $y,t$. The first route makes both vertical moves at $x=a$. The second makes them at $x=0,2a$.

`ARGUED` For a vertical move of coordinate duration $h$ and speed $v(t)$ write $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$. The first clock minus the second reads $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$. If the vertical move has nonzero displacement and $ga\ne0$, then $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$, giving $\Delta\tau>0$. Expanding near zero gradient gives

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

For an ideal move with instantaneous start and stop and speed $v=3/5$ in between, the quadratic coefficient is $45h/64$. The first-order terms cancel because the average position of the vertical legs is the same on both routes. Flat spacetime already realizes the clock experiment. For $g\ne0$ the inertial coordinates $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$ put the metric in the form $dT^2-d\xi^2-dy^2$. The stationary observers and the worldlines they control change with the prescription. This single reunion clock difference leaves the spacetime curvature undetermined.

<a id="reunion-route-three-station-first-prime-inverse"></a>

**Which unknown clock rate does the first prime corner identify at three stations?** `MODEL` Let the two outer clocks and the central one have constant rates $N_-,N_+,N_c>0$ in a common calibrated delay unit. At each station separately measure the same centered width-one Poisson zero mean $M(sN)$, retaining the signed combination $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$. Here $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$ counts zeros with multiplicity. The phase coupling to the dwell time and the absolute channel gains require calibration. The book’s frozen classical RH declaration places the zeros on the critical line. The spectral ordinates are their actual imaginary parts. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [Positive-delay jumps in the full explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Combine the weights at each distinct rate $r$, giving $w_r=\mathbf1_{N_-=r}+\mathbf1_{N_+=r}-2\mathbf1_{N_c=r}$. If any nonzero weight remains, let $R$ be its largest rate. The first positive slope jump occurs at $u=\log 2/R$ because every slower term still has argument below $\log2$. The right derivative minus the left derivative is $J=w_R R\log 2/(\sqrt2 Z)$. Its location gives $R$ and its signed height gives the integer $w_R$. Subtract the whole function $w_R M(sR)$ and read the first positive corner of the residual. One such record per nonzero weight recovers all visible rates. If the data consist only of the location and height of each successive first corner, three distinct rates need three records in the worst case. Fix the larger two rates and their weights. The third rate can vary continuously below them while the first two records stay fixed. A corner record requires a population delay scan resolving one-sided slopes. Every finite catalogue gives a smooth cosine sum.

For three distinct rates, weight $-2$ identifies the center and the two outer rates form an unordered pair. Equal outer rates distinct from the center give $+2,-2$. A center equal to one outer rate gives $-1,+1$, with $-1$ marking their common rate. If all three are equal, $C$ vanishes identically and every common positive rate fits. Other prime corners can cancel completely in the original curve. Take $N_-=N_+=2,\ N_c=4$. At $s=\log2$ the arguments reach $\log4$ and $\log16$. Since $2\Lambda(4)/\sqrt4=4\Lambda(16)/\sqrt{16}=\log2$, the total slope jump there vanishes. Successive subtraction still identifies the two rates at $\log2/4,\log2/2$.

<a id="reunion-route-three-station-origin-and-anchor"></a>

**Can an origin reading replace a corner scan, and which station needs a label?** `ARGUED` For the [three-station contrast](#reunion-route-three-station-first-prime-inverse), the full-spectrum expansion $M(t)=1+t\log t/(2Z)+O(t)$ at the origin gives a rate reading
$$
 S=2Z\lim_{s\downarrow0}\frac{C(s)}{s\log s}=N_-+N_+-2N_c=\sum_r w_r r .
$$
For three distinct rates, the first two residual corners give $(r_1,w_1),(r_2,w_2)$. The third weight is $w_3=-w_1-w_2$ and its rate is $(S-w_1r_1-w_2r_2)/w_3$. If the first two weights sum to zero, the three clocks have exhausted their weight pattern and no third rate is needed. If exactly two distinct rates are known to be present, the first corner and $S$ suffice. With three distinct rates, one corner and $S$ can still be ambiguous. With central rate $4$, take outer rates $1,3$ or $3/2,5/2$. Both configurations have the same first corner and $S=-4$. The counts here refer to features of a population curve, each requiring a set of delays. [Logarithmic expansion at the origin](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

The full $C$ is invariant under interchanging the outer stations. Retain a first corner $u_-$ of the labeled negative-side channel $M(sN_-)$ as well. It gives $N_-=\log2/u_-$ and assigns the two outer rates. When $C$ vanishes identically, this also supplies the three clocks’ common rate. Given a prior upper bound $N_-\le B$, even a single labeled population mean suffices. The analytic remainder in the local explicit formula gives $M'(t)=\log t/(2Z)+O(1)$, so $M$ decreases strictly on some $(0,t_0)$. Choose $0<s<t_0/B$ and invert $M(sN_-)$ on that known monotone interval. For two candidate outer rates $a,b$, an absolute error below $|M(sa)-M(sb)|/2$ in this reading suffices to distinguish them. If only $C$ is retained, no precision resolves the ordering of unequal outer rates.

Even absolute, labeled rates at all three stations leave freedom in the field between them. In static spatial arclength coordinates $x=-h,0,h$, the positive lapse functions $1+z/4$ and $1+z/4+z^2(1-z^2)/8$ with $z=x/h$ agree at the three stations. For the metric $-N^2dt^2+dx^2$, their central scalar curvatures are respectively zero and $-1/(2h^2)$, yet every spectral dwell mean and every corner here agrees. These data test the rates at the stations. Proper time along a route also depends on the intervening metric and the worldline. [Three stationary clocks and curvature](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-static-three-clock-curvature)

<a id="reunion-route-three-clock-affine-spectral-sign"></a>

**Three equally spaced stationary clocks have rates in arithmetic progression. Do their readings from a probe tuned to zeta-zero ordinates also form an arithmetic progression?** `MODEL` Take positive rates $A-d,A,A+d$ with $0<d<A$. At each station use the local stationary clock to set the delay for a calibrated cosine mean $M$ over the same coordinate duration $s$. Compare $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$. The zero ordinates specify the detector preparation. The three means can be measured in separate trials. For each nonempty fixed finite table of paired zeros with positive weights, the cosine expansion gives $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$.

`ARGUED` By the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), every nontrivial zero has real part $1/2$. The width-one full paired spectrum has a [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm). At positive delays, $ZM(t)=H(t)+\tfrac12\sinh(t)\log t$, where $H$ is analytic at zero and $Z$ is total spectral mass. The three-station contrast cancels the constant, linear and $s\log s$ terms, giving

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

The strict sign follows from strict convexity of $x\log x$. At sufficiently short positive delays each fixed finite table gives a negative reading, while the full spectrum gives a positive one. The first positive corner occurs at $s=(\log2)/(A+d)$. Only the fastest clock reaches the prime two there. Its right-minus-left derivative jump is $(A+d)\log2/(Z\sqrt2)$.

`CERT` A fixed delay also allows a numerical comparison. Take $A=1,\ d=1/2,\ s=2/25$. Each ordinate $\gamma$ contributes $2\cos(s\gamma)(\cos(s\gamma/2)-1)$. The first pair gives $-0.1326<C<-0.1325$. Use the [first 10142 positive ordinates and total mass bound](#reunion-route-reunion-four-strip-zero-sign-test), enclosing each ordinate within $3\cdot10^{-9}$ of its tabulated value. Sum with weights $2/(1+\gamma^2)$ and outward rounding. The prefix mass exceeds $0.04586940$. Since the total mass is below $0.04614$, the omitted mass is less than $0.00027060$. The omitted numerator has magnitude at most four times that mass. The full spectrum gives $0.1423<C<0.1906$. Absolute errors up to $0.03$ in each measured mean change the contrast by at most $0.12$, so its sign still distinguishes the first pair from the full spectrum.

<a id="reunion-route-three-station-common-drift-resolution"></a>

**How can two or three dwell clocks remove instrument drift at three finite delays?** `MODEL` Sample every labeled channel $i$ synchronously at $s_j=u+jh$ for $j=-1,0,1$ and $u>h>0$. The raw record is $y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$. The additive drift $d$ is common to all channels. Each channel has its own unknown offset and linear trend $a_i,b_i$, with raw errors $|e_{ij}|\le\epsilon$. Use the common gain calibration of the [three-station spectral means](#reunion-route-three-station-first-prime-inverse). Let $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$. Then $K_i-K_l$ cancels both the common drift and the channel-specific affine terms, with error at most $8\epsilon$. A smooth common drift can take arbitrary values at the three exposures by quadratic interpolation. If channel $i$ also has a remainder with second derivative bounded in magnitude by $L_i$, adding $(L_i+L_l)h^2$ to the difference error gives a sufficient bound.

`ARGUED` For two specified rate assignments let $F_{ij}$ be the difference of their theoretical net readings, $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$ and $W=\max_i k_i-\min_i k_i$. After allowing the common drift and channel-specific affine terms, the minimum distance between the two noiseless assignments in the raw maximum norm is exactly $W/8$. A difference of two rows followed by the three-point difference has absolute coefficient sum eight, giving the lower bound. Set $m=(\min k_i+\max k_i)/2$ and choose a common drift with second difference $m$. The remaining row $i$ has second difference $k_i-m$. Subtracting an affine function can leave precisely $(1,-1,1)(k_i-m)/4$, attaining the bound. Thus with separately bounded arbitrary raw errors, guaranteed discrimination holds exactly when $W>16\epsilon$. At equality the midpoint of two nearest noiseless records fits both assignments. One channel allows the drift to absorb any three sampled values. With just two delay settings, each channel’s affine adjustment absorbs any difference. This model therefore requires at least two channels and three synchronous settings for discrimination to be possible.

<a id="reunion-route-three-station-prime-drift-margin"></a>

**Can three finite delays reliably label a fast and a slow clock channel?** `CERT` Restrict the decision to the two candidate rates $1,2$. Set $u=\log2/2$, $h=1/8$ and use [three synchronous exposures](#reunion-route-three-station-common-drift-resolution) with the full width-one Poisson zero law. Write $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$ and $D=Q_2-Q_1$. The fast channel crosses $\log 2$ within its scan, with the next corner at $\log3$ outside. The slow channel stays below the first prime. The finite difference also contains the smooth contribution. It tests these two rate templates.

For the [first 10142 tabulated positive ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/), enclose each height within $3\cdot10^{-9}$ of its entry. Accumulate $Z_n=\sum w_\gamma$ and $P_n=\sum w_\gamma f(\gamma)$ with outward rounding, where $w_\gamma=2/(1+\gamma^2)$ and
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
This gives $0.04586940495<Z_n<0.04586940499$ and $0.05441077<P_n<0.05441079$. Since $|f|\le8$, the omitted numerator has absolute value at most $8(0.04614-\inf Z_n)$. Dividing the full numerator interval by $Z\in[\inf Z_n,0.04614]$ gives $1.13233<D<1.23341$. The same prefix normalized on its own gives $1.18620<P_n/Z_n<1.18622$. [Complete spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

If the two labeled rates are $(2,1)$ or $(1,2)$, the sign of $K_1-K_2$ identifies their order. Discrimination is guaranteed when every raw error satisfies $\epsilon<D/8$. This is the exact threshold under arbitrary common drift and separate affine channel drifts. With exactly one fast clock among three, choose the channel with largest $K_i$. The same $\epsilon<D/8$ guarantees the correct choice, and any two candidate positions admit a common record at the boundary. If the decision must also distinguish three slow clocks from a fast clock at a specified station, the exact threshold becomes $D/16$. Thus raw errors below $0.14154$ and $0.07077$, respectively, suffice for the full spectrum. These bounds apply to the two specified rates with synchronous readings and calibrated channel gains.

<a id="reunion-route-three-station-drift-channel-bounds"></a>

**How can a candidate rate assignment be tested when exposure errors and drift curvature vary by channel?** `ARGUED` Use the [synchronous differences](#reunion-route-three-station-common-drift-resolution). Each raw error ranges separately over $[-\epsilon_{ij},\epsilon_{ij}]$. Each channel has a smooth drift with $|d_i''|\le L_i$ and unrestricted offset and slope, together with an arbitrary common drift. For a candidate rate assignment $A$, compute its theoretical second differences $Q_i^A$. The full allowance for independent perturbations on channel $i$ is
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
The observed $K_i$ are compatible with $A$ exactly when the closed intervals $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ have a common point. That point is the common drift’s second difference. The second difference integrates $d_i''$ against a triangle of area $h^2$. Constant second derivatives realize the whole interval $[-L_i h^2,L_i h^2]$, and the separate exposure errors likewise span their allowance. An affine term fits whatever remains in each row with zero second difference. This gives a compatibility test for all three original readings.

Put $k_i=Q_i^A-Q_i^B$. Two assignments admit a common record exactly when the intervals $[k_i-2t_i,k_i+2t_i]$ intersect jointly. A finite family of closed intervals on the real line has a common point precisely when every pair intersects. Guaranteed discrimination therefore requires and suffices that some pair $i,l$ satisfy $|k_i-k_l|>2(t_i+t_l)$. For example, use the [prime-two window](#reunion-route-three-station-prime-drift-margin) to test whether one specified channel has changed from slow to fast, keeping the other clocks as references. Take $t_i=0.30$ on that channel and $0.20,0.60$ on the two references. The first reference gives a threshold of $1.00$, below the certified $D>1.13233$. The other reference alone gives a threshold of $1.80$, above $D<1.23341$, and admits a shared record. The independent error calibration thus determines what an extra reference clock contributes.

## D.5.17.8 Static clock rates and tidal shear along a route {#reunion-field-clock-rate-and-curvature}

<a id="reunion-route-reunion-redshift-acceleration-curvature"></a>

**A four-leg reunion can show a clock difference in a flat accelerated laboratory. Which additional reading tests tidal curvature?** `MODEL` In the [static four-leg experiment](#reunion-route-four-leg-linear-lapse-clock) let $x$ measure radial proper distance and use the metric $N(x)^2dt^2-dx^2-dy^2$ with positive twice continuously differentiable $N$. Take two clocks from $x_0$ to $x_1>x_0$ with the same horizontal speed history. One waits for coordinate duration $h$ before departure and the other waits for the same duration after arrival. They reunite at one event. The latter clock minus the former reads $h(N_1-N_0)$. Calibrating with the home station's stationary clock reading $hN_0$ gives the rate ratio $r=N_1/N_0$. Also measure the signed proper accelerations $g_i$ of the two stationary stations along the common positive $x$ axis.

`ARGUED` A stationary worldline has unit tangent $N^{-1}\partial_t$ and signed proper acceleration $g=N'/N$. In this metric define the radial tidal quantity $E=N''/N$, with the sign convention that two momentarily comoving free clocks have radial relative acceleration $-E$ times their infinitesimal separation. The fundamental theorem of calculus gives

$$
r g_1-g_0=\frac{N'(x_1)-N'(x_0)}{N_0}
=\int_{x_0}^{x_1}\frac{N(x)}{N_0}\,E(x)\,dx .
$$

A nonzero reading implies nonzero tidal curvature somewhere in the interval. Vanishing on every subinterval is equivalent to affine $N$, which gives flat spacetime here. If $E$ has a known constant sign on the interval, a single zero reading implies that it vanishes throughout. A single pair of endpoints can miss sign-changing curvature. For instance, replace $N=1+gx$ on $[0,L]$ by $1+gx+\varepsilon x^2(x-L)^2$, with nonzero $\varepsilon$ small enough to keep $N>0$. The endpoint rates and accelerations agree exactly with the affine case, while $E$ is nonzero at interior points.

<a id="reunion-route-static-hidden-rate-bound"></a>

**If both endpoint clocks and accelerometers agree with an accelerated flat laboratory, how far can an interior clock depart from the prediction?** `MODEL` Fix the rate normalization in the [endpoint clock experiment](#reunion-route-reunion-redshift-acceleration-curvature) and use radial proper distance $x\in[0,L]$. Let $b(x)$ be a positive affine reference rate. Suppose $N$ and $N'/N$ agree with the reference at both ends. An independent bound $|N''|\le K$ then gives

$$
\max_{0\le x\le L}|N(x)-b(x)|\le \frac{KL^2}{16}.
$$

`ARGUED` Put $u=N-b$. Both $u$ and $u'$ vanish at either end. At an interior maximum $z$ of $|u|$, the derivative vanishes too. On $[0,z]$ its magnitude is at most $K\min(x,z-x)$. Integrating gives $|u(z)|\le Kz^2/4$. Integrating back from the right gives $K(L-z)^2/4$. Taking the smaller bound proves the estimate. To attain it, take $u''=K$ on the first and last quarters and $u''=-K$ on the middle half. Integrating from $u(0)=u'(0)=0$ gives $u(L)=u'(L)=0$ and $u(L/2)=KL^2/16$. This profile has Lipschitz first derivative. Compress it into a slightly shorter interior interval, scale its height by the square of the length factor, extend by zero and smooth. The smooth profiles approach the bound while preserving the derivative bound and all four endpoint readings.

With clocks alone the parabolic envelopes give the sharp bound $KL^2/8$, attained by $u=Kx(L-x)/2$. Adding the two accelerometer readings halves the largest discrepancy that can be hidden. For a grid of stations matching the same affine reference, replace $L$ by the largest station spacing. If the prior is a tidal bound $|N''/N|\le\kappa$, a calibrated upper limit $N\le U$ supplies $K=U\kappa$.

<a id="reunion-route-three-column-finite-clock-inverse"></a>

**What can two reunion readings tell us about the clocks at the outer stations?** `MODEL` Use the routes of the [four-leg permutation experiment](#reunion-route-four-leg-linear-lapse-clock) with a general positive static lapse $N(x)$. Both routes reunite within each run. Their reunion events can differ between runs. Calibrate the central stationary rate $N_c$ against coordinate time. In one run each transverse leg lasts $T$ at constant coordinate speed $v>0$. In a second run replace both transverse legs with waits of the same duration. In each run subtract the clock reading with one leg at each outer station from the reading with both legs at the center. The radial contributions cancel within each run. Assume all three rates exceed $v$ and put $f(N)=\sqrt{N^2-v^2}$. The moving and waiting contrasts $\Delta_v,\Delta_0$ give two means directly,

$$
A=N_c-\frac{\Delta_0}{2T}=\frac{N_-+N_+}{2},\qquad
B=f(N_c)-\frac{\Delta_v}{2T}=\frac{f(N_-)+f(N_+)}{2}.
$$

`ARGUED` Write the larger outer rate as $A+d$ and the smaller as $A-d$. Set $B\pm e=f(A\pm d)$. Taking the sum and difference of the two squares gives $Be=Ad$ and $B^2+e^2=A^2+d^2-v^2$. Eliminating $e$ yields

$$
d^2=\frac{B^2(A^2-B^2-v^2)}{A^2-B^2}.
$$

Strict concavity gives $B\le f(A)$, so the denominator is at least $v^2$. For example, take $v=3/5,\ N_c=1$. Readings $\Delta_0/T=1/4,\ \Delta_v/T=7/20$ give $A=7/8,\ B=5/8,\ d=1/8$. The outer rates are $3/4$ and $1$. This example requires a nonaffine lapse on the equally spaced stations, since $N_c$ differs from the endpoint mean. Exchanging the outer stations preserves both readings. One labeled endpoint comparison fixes their order. Infinitely many rate profiles between stations still give these data.

<a id="reunion-route-two-orthogonal-clock-tidal-vector"></a>

**Which readings agree for a direct comparison and for two comparisons along perpendicular legs?** `MODEL` Extend the [radial station experiment](#reunion-route-reunion-redshift-acceleration-curvature) to a static metric with Euclidean spatial rulers, $ds^2=N(x,y)^2dt^2-dx^2-dy^2$, where $N$ is positive and twice continuously differentiable. Use units with light speed one. Each station records its stationary acceleration $\mathbf g=\nabla\log N$ in the same parallel spatial frame. From $p$ to $q$ measure the stationary clock-rate ratio $r_{pq}=N(q)/N(p)$. For light emitted at the starting station, the ratio of received to emitted frequency is $1/r_{pq}$. Multiply the final accelerometer reading by the stationary clock-rate ratio $r_{pq}$ and subtract the initial one, calling the difference $\mathbf T_{pq}$. For every piecewise smooth route $\Gamma$,

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` The two readings compose as $r_{pu}=r_{pq}r_{qu}$ and $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$. The weight converts the second comparison to the starting clock's scale. A direct route and two perpendicular legs give the same endpoint readings. In a square of side $h$ take $p=(0,0),\ q=(h,0),\ u=(h,h)$ and choose $N=1+\lambda xy$ positive throughout the square. The first acceleration difference is $(0,\lambda h)$ and the second is $(\lambda h,0)$, with $r_{pq}=1$. Their sum is exactly the direct reading $(\lambda h,\lambda h)$. Moving the station in the $x$ direction changes its $y$ component, revealing the mixed second derivative. With the convention $\operatorname{Hess}N/N$ for the tidal tensor, both diagonal entries vanish and the off-diagonal entry is $\lambda/N$. For freely falling particles initially at rest in the local stationary frame, an infinitesimal separation $\xi^x$ along $x$ gives the geodesic-deviation component $(D^2\xi/d\tau^2)^y=-(\lambda/N)\xi^x$. Any nonzero $\lambda$ gives agreement of endpoint comparisons in the presence of local tidal shear. The composition rule concerns calibrated stationary readings. The proper time accumulated by a traveling clock requires integrating along its worldline.

## D.5.17.9 Orthogonal apertures, returns and transported directions {#reunion-field-accelerometers-and-aperture}

<a id="reunion-route-octant-route-accelerometers"></a>

**What agrees between one quarter-circle and a pair of perpendicular quarter-circles when the stations carry clocks and accelerometers?** `MODEL` Use the round sphere of radius $R$ in the [octant triangle](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout) for spatial rulers, with spacetime metric $N^2dt^2-R^2d\Omega^2$ and light speed one. Let $N=1+\lambda X$, where $X$ is the first coordinate of a point divided by $R$, and take $0<|\lambda|<1$. Label three stations by their unit radial vectors $p=e_z,\ q=e_x,\ u=e_y$. The direct route $p\to u$ follows a single great-circle quadrant. The route through $q$ follows two quadrants meeting at a right angle. Both give the same stationary endpoint clock-rate ratio $r=N(u)/N(p)=1$.

`ARGUED` An accelerometer records a tangent vector. Set $\mathbf g=\operatorname{grad}\log N$. Transport the final reading back along the specified route using spatial Levi-Civita parallel transport and compare $\mathbf T_\Gamma=rP_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$. In ambient coordinates $\mathbf g=\lambda e_x/R$ at both endpoints. Along the direct great circle in the $yz$ plane the constant vector $e_x$ stays tangent and returns as $e_x$. Transport by way of $q$ takes $e_x$ at $u$ to $-e_y$ at $q$, then preserves $-e_y$ along the great circle in the $xz$ plane. Hence

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

The routes specify the order of the rotations. Comparing only stationary endpoint rates makes the itineraries equivalent. Calibrating a direction along each route gives a measurable difference at the same stations. This calculation uses a static metric and the specified spatial parallel transport. Timing a traveler also requires the speed history.

<a id="reunion-route-quarter-hop-finite-aperture"></a>

**What fraction of two orthogonal hops enters a finite window about the one-hop equator?** `MODEL` Fix a start $p$ on the unit quaternion sphere $S^3$. Choose a midpoint $v$ uniformly on the unit two-sphere in $p^\perp$, then choose the endpoint $w$ uniformly on the unit two-sphere in $v^\perp$. Each leg is a great-circle quadrant. The rule makes adjacent stations orthogonal. Requiring the tangents of the arcs to meet at a right angle additionally gives the book's [right-turn preparation](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations).

Put $t=p\cdot w$ and normalize the projection onto the starting equator as $n=(w-tp)/\sqrt{1-t^2}$. Since $p\perp v$, conditional on $v$ the value $t$ is the coordinate along a unit axis of a point uniform on a two-sphere. It is uniform on $[-1,1]$. At fixed $t$ the rotations fixing $p$ still act transitively on its equator, so $n$ is uniform there and independent of $t$. The exceptional values $t=\pm1$ have probability zero.

`ARGUED` A window $|t|\le\varepsilon$, with $0<\varepsilon\le1$, accepts exactly a fraction $\varepsilon$ of trials. Recording just the projected direction $n$ among accepted trials reproduces the one-hop endpoint distribution at every positive aperture. Recording the original longitudinal component as well gives a conditional mean square of $\varepsilon^2/3$, compared with zero after one hop. At a generic fixed endpoint $w$, the midpoint $v$ remains uniform on the unit circle in $p^\perp\cap w^\perp$. Rotations fixing $p,w$ preserve the preparation and act transitively on that circle. Its conditional measure also gives a geometric interpretation of the zero-width slice. These paths carry positive probabilities. A coherent quantum path sum requires amplitudes and phases for the individual paths.

<a id="reunion-route-four-ray-random-hop-test"></a>

**Can a return measurement against the starting ray distinguish four native rays from the full quaternion sphere?** `MODEL` Start at $p=1$. In the continuous preparation, draw each new station uniformly on the two-sphere perpendicular to the current one. In the discrete preparation, use the [four orthogonal rays accessible in §38.18](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup), $1,i,j,k$, and move uniformly to one of the other three rays. Let $w_n$ be the endpoint after $n$ hops and $Q_n=|p\cdot w_n|^2$ its projection success probability. Given the current point, the projection of $p$ onto its orthogonal space has squared length $1-Q_n$. Isotropy divides this equally among three orthogonal coordinates in expectation. In the discrete walk, leaving the start gives zero return probability for that step, and from any other ray one of the three choices returns to the start. Both preparations therefore give

$$
\mathbb E(Q_{n+1}\mid Q_n)=\frac{1-Q_n}{3},\qquad
\mathbb E Q_n=\frac14+\frac34(-1/3)^n .
$$

`ARGUED` After two hops a single preparation returns with probability $1/3$ in both models. Prepare two product copies of the same sampled endpoint and project each onto $p$. Both succeed with probability $\mathbb E Q_2^2$. On the continuous sphere $p\cdot w_2$ is uniform on $[-1,1]$, giving fourth moment $1/5$. On the discrete rays $Q_2$ is zero or one and its second moment is $1/3$. Sharing one endpoint gives a gap of $2/15$ in the double-success probability. Redrawing the endpoint independently gives $1/9$ in both cases. The instruments can stay fixed throughout this comparison. The joint preparation determines what they can distinguish.

<a id="reunion-route-right-turn-midpoint-vector"></a>

**Can one direction marker reveal which midpoint a path visited?** `MODEL` On the round unit quaternion sphere use signed endpoints $p=1$ and $u=i$. The direct arc is a great-circle quadrant. A route through $m$ consisting of two quadrants has $m\perp p,u$. Its midpoints range over the circle $m=j\cos\theta+k\sin\theta$, and the legs meet orthogonally. Parallel transport the same initial unit tangent vector $u$ along each route using the round Levi-Civita connection.

`ARGUED` The direct arc is $p\cos t+u\sin t$. Its unit tangent starts at $u$ and ends at $-p$. The first leg through $m$ lies in $\operatorname{span}(p,m)$, so the constant vector $u$ is perpendicular to its plane and reaches $m$ unchanged. The second leg is $m\cos t+u\sin t$. Its initial tangent $u$ ends at $-m$. Calling the final transported vector $V$, the direct arc gives $|\langle V,p\rangle|^2=1$ and every path through a midpoint gives zero. The vector gap is always $\sqrt2$. Recording the full oriented vector recovers the midpoint as $m=-V$. An instrument that records only the unoriented line recovers the midpoint ray. The endpoint position agrees across the entire family. The directional comparison requires carrying a reference along the route.

<a id="reunion-route-finite-aperture-right-turn-continuation"></a>

**Can one more turn distinguish paths that display the same projected direction inside the observer's window?** `MODEL` Use the [finite-aperture midpoint experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hop-finite-aperture). The two-hop path goes from $p$ through $v$ to $w$ and passes when $|t|\le\varepsilon$, where $t=p\cdot w$ and $0<\varepsilon\le1$. The instrument displays the normalized projection of $w$ into $p^\perp$ while the traveler remains at $w$. Continue from the actual endpoint by a great-circle quadrant whose initial tangent is perpendicular to the incoming tangent. Draw its endpoint $z$ uniformly on the unit circle in $v^\perp\cap w^\perp$. The direct path has predecessor $p$, so the same continuation rule gives $p\cdot z=0$.

`ARGUED` On the two-hop path $p\perp v$. Its projection into the continuation plane has length $\sqrt{1-t^2}$. With $\phi$ uniform on the circle, the conditional law of $p\cdot z$ at fixed $t$ is therefore $\sqrt{1-t^2}\cos\phi$. In the accepted population $t$ is uniform on $[-\varepsilon,\varepsilon]$, giving

$$
\mathbb E\!\left[(p\cdot z)^2\,\middle|\,|t|\le\varepsilon\right]
=\frac12\left(1-\frac{\varepsilon^2}{3}\right).
$$

The fully open window gives $1/3$. As the aperture shrinks to zero the acceptance probability tends to zero and the conditional reading tends to $1/2$. Thus the same projected direction law at every aperture can coexist with a detectable memory of the route after one common continuation. The actual endpoint and incoming path specify the plane for that continuation.

## D.5.17.10 Coherent midpoint amplitudes and winding {#reunion-midpoint-direction-and-winding}

<a id="reunion-route-coherent-midpoint-fourier-modes"></a>

**Which phases can be read when paths through different midpoints recombine coherently?** `MODEL` Fix the [endpoints and transported marker of the right-turn paths](#reunion-route-right-turn-midpoint-vector). Give the midpoint circle the normalized measure $d\theta/(2\pi)$. Add a coherently controlled midpoint label. Its joint wave function with the direction marker is $\Psi_d(\theta)=-e^{\mathrm i d\theta}(j\cos\theta+k\sin\theta)$, where $d$ is a prescribed integer. Here $\mathrm i$ is the complex phase unit and $j,k$ are orthogonal unit vectors in the marker space. The joint state has norm one. Fix a common oriented $j,k$ frame and use integer $\ell$. Reading the label in the orthonormal modes $e^{\mathrm i\ell\theta}$ gives the unnormalized marker amplitude

$$
V_\ell=\int_0^{2\pi}e^{-\mathrm i\ell\theta}\Psi_d(\theta)\frac{d\theta}{2\pi}.
$$

`ARGUED` Expanding each sine and cosine into two exponentials gives $V_{d+1}=-(j-\mathrm i k)/2$ and $V_{d-1}=-(j+\mathrm i k)/2$, with all other amplitudes zero. The unconditional probability is $\|V_\ell\|^2$, giving one half for each mode. Reading the marker alone gives a reduced state with equal weight on $j$ and $k$, independent of $d$. The joint readout therefore detects a winding number hidden from the marker. If the midpoints are restricted to the four calibrated signed directions at $\theta=0,\pi/2,\pi,3\pi/2$, replacing the normalized integral by the four-sample mean $\tfrac14\sum$ gives a discrete Fourier readout retaining just the residue classes $d\pm1$ modulo four, each with probability one half. Adding four to $d$ preserves every amplitude in the four-point preparation and moves each mode of the continuous preparation by four. Four-point mode probabilities alone also coincide for $d$ and $d+2$. Each broken path has spatial length $\pi$. A comparison of proper times further requires a spacetime metric and specified motion. This path sum depends on the specified measure, phase and readout.

<a id="reunion-route-midpoint-winding-one-shot"></a>

**How many trials does it take to read the winding of a coherent midpoint preparation?** `MODEL` In the [coherent midpoint circle](#reunion-route-coherent-midpoint-fourier-modes) measure both the label's Fourier mode $\ell$ and the marker in its two circular polarizations $h_\pm=(j\mp\mathrm i k)/\sqrt2$. The two marker states are orthogonal in the complex inner product. Let the prepared winding be an integer $d$.

`ARGUED` The only joint outcomes are $(d+1,h_+)$ and $(d-1,h_-)$, each with probability one half. Subtracting one from $\ell$ for the positive polarization and adding one for the negative polarization recovers $d$ in one trial. On four equally spaced midpoints, the same rule gives $d\bmod4$. The preparation and polarization measurement supply the phase reference.

After discarding the direction marker, the continuous label is an equal mixture of the two modes adjacent to $d$. If $d$ and $d+2$ are equally likely alternatives, the common mode $d+1$ occurs with probability one half and only the other half of trials identifies the candidate. The optimal single-trial success probability is $3/4$. Both reduced states are diagonal in the mode basis, so the bound applies to every measurement on the label alone. On four midpoints the two candidates have identical pairs of modes and the label reveals only the parity of the winding. The four-point joint readout still distinguishes these two candidates exactly.

<a id="reunion-route-midpoint-aperture-winding-overlap"></a>

**How much winding information survives if the observer accepts a fixed fraction of midpoint paths?** `MODEL` On the [coherent midpoint circle](#reunion-route-coherent-midpoint-fourier-modes) compare integer windings $d$ and $d+k$, with $k\ne0$. Let a window transmit each path coherently with real amplitude $\sqrt{w(\theta)}$, $0\le w\le1$. Record that the path passed and leave its position unresolved. Both preparations pass with probability $\alpha=\int w(\theta)\,d\theta/(2\pi)>0$. Since the direction marker has unit norm at every midpoint, the transmitted joint states have overlap

$$
F_k=\frac{1}{2\pi\alpha}\int_0^{2\pi}w(\theta)e^{\mathrm i k\theta}\,d\theta,\qquad
0\le |F_k|\le\frac{\sin(\pi\alpha)}{\pi\alpha}.
$$

`ARGUED` Rotate the complex plane to the direction of $F_k$. The objective is then the integral of $\cos(k\theta-\beta)$ at fixed total weight. Moving weight from a lower cosine value to a higher one increases the integral. Set $w=1$ where $\cos(k\theta-\beta)\ge\cos(\pi\alpha)$ and zero elsewhere. For any nonzero integer $k$ the phase covers the circle uniformly, giving the stated sine factor. The constant window $w=\alpha$ gives zero overlap. Convex combinations of these two windows realize every intermediate magnitude. For equal prior probabilities the optimal success probability conditional on passage is $(1+\sqrt{1-|F_k|^2})/2$.

Four equally spaced midpoints give an extreme example. Set $k=2$ and transmit two of the four midpoints. Adjacent points have opposite values of $e^{2\mathrm i\theta}$, so the normalized overlap is zero and discrimination is perfect. Opposite points have the same phase factor, giving unit overlap and optimal success probability $1/2$. Both windows transmit half the paths. The choice of directions accounts for the difference.

## D.5.17.11 Spectral parity, lost modes and finite-trial evidence {#reunion-midpoint-zero-clock-spectrum}

<a id="reunion-route-midpoint-rh-parity-clock"></a>

**How can a binary measurement couple a zero clock to the coherent right-turn experiment?** `MODEL` Fix an integer winding $d$ in the [joint midpoint preparation](#reunion-route-coherent-midpoint-fourier-modes). In each trial draw one signed zero ordinate $\gamma$ and use it for all coherent midpoint components. Program a delay $T+a\cos\theta$ at angle $\theta$, with $T\ge a>0$. The common phase $e^{\mathrm i\gamma T}$ drops out of the probabilities. If the observed mode is $\ell$ and the circular polarization sign is $\sigma=\pm1$, put $n=\ell-d-\sigma$. Removing the known shift leaves the squared Fourier coefficients of the unit phase function $e^{\mathrm i a\gamma\cos\theta}$ as the conditional law of $n$. These are the weights $J_n(a\gamma)^2$ from the [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), where $J_n$ is the Bessel function of the first kind.

`ARGUED` A half-turn translation multiplies mode $n$ by $(-1)^n$. Taking the inner product of the translated phase function with itself at the original angle gives an odd-mode probability that can be counted directly. Writing $M(t)=\mathbb E\cos(\gamma t)$ gives

$$
P_{\rm odd}(a)=\frac12\left(1-\frac1{2\pi}\int_0^{2\pi}M(2a\cos\theta)\,d\theta\right).
$$

Each fixed nonempty finite zero table gives $P_{\rm odd}(a)=a^2\mathbb E(\gamma^2)/2+O(a^4)$. For the width-one full spectrum using the book's classical RH input, let $Z$ be the total normalizing mass. The [expansion at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$. Averaging $|\cos\theta|$, whose mean is $2/\pi$, gives $P_{\rm odd}(a)=a\log(1/a)/(\pi Z)+O(a)$. At a single frequency, Parseval's identity for the angular derivative gives $\mathbb E(n^2\mid\gamma)=a^2\gamma^2/2$. With pair weights proportional to $2/(1+\gamma^2)$ the full spectrum has $\mathbb E(n^2)=\infty$ at every $a>0$, while the parity probability remains defined.

<a id="reunion-route-rh-midpoint-mode-tail"></a>

**What fraction of a full-spectrum zero-clock preparation escapes a finite window of angular modes?** `MODEL` Fix $0<2a<\log2$ in the [midpoint phase readout](#reunion-route-midpoint-rh-parity-clock). Write $p_n=\mathbb E J_n(a\gamma)^2$ for the mode probabilities of the width-one full paired spectrum. By [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), $p_n$ is the $n$th Fourier coefficient of $H(\phi)=\mathbb E_\theta M(a x\cos\theta)$, where $x=2|\sin(\phi/2)|$ and $\theta$ is uniform.

`ARGUED` Let $Z$ be total spectral mass. The [analytic decomposition of the explicit formula at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives the first logarithmic term $[a/(\pi Z)]x\log x$ in $H$. Its coefficient uses $\mathbb E|\cos\theta|=2/\pi$. After this term is subtracted the first derivative has bounded variation. Indeed, near zero one can expand the analytic part in $x$ and average $\sinh(a x|\cos\theta|)\log(a x|\cos\theta|)$. The next logarithmic term is $O(x^3\log x)$ and a linear term contributes only a finite corner at zero. At the other angles all delays are below the first prime and the profile is smooth. The remainder therefore has Fourier coefficients $O(n^{-2})$. For $n\ge1$ the coefficient of $x^\alpha$ near $\alpha=1$ is

$$
-\frac{\Gamma(\alpha+1)\sin(\pi\alpha/2)}{\pi}\,
\frac{\Gamma(n-\alpha/2)}{\Gamma(n+1+\alpha/2)} .
$$

This follows from the beta integral for the cosine coefficient. Differentiating in $\alpha$ and using the gamma-ratio asymptotic gives $(\log n+O(1))/(\pi n^2)$ for the coefficient of $x\log x$. Thus, at fixed $a$ as the integer window size $B$ grows,

$$
p_n=\frac{a}{\pi^2Z}\frac{\log|n|}{n^2}+O(n^{-2}),\qquad
\Pr(|n|>B)\sim\frac{2a}{\pi^2Z}\frac{\log B}{B}.
$$

Summing over the two sides also gives $\mathbb E[|n|\mathbf1_{|n|\le B}]\sim a(\log B)^2/(\pi^2 Z)$. The positive absolute moment $\mathbb E|n|^r$ is finite precisely for $0<r<1$. These are full-spectrum asymptotics in the stated amplitude range.

<a id="reunion-route-rh-midpoint-fifty-two-trials"></a>

**How many independent trials suffice to distinguish the first zero pair from the full spectrum by mode parity?** `MODEL` Set $a=1/40$ in the [midpoint zero-clock measurement](#reunion-route-midpoint-rh-parity-clock). In each independently prepared trial read one mode parity. Assume calibrated measurements and the two promised preparations, the first zero pair and the width-one full paired spectrum. For an ordinate $\gamma$ the odd-mode probability is $[1-J_0(\gamma/20)]/2$.

`CERT` The first pair has odd-mode probability below $0.06052$. The full-spectrum probability exceeds $0.21792$. For verification use the first 32 pairs from the [tabulated ordinates and total mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-four-strip-zero-sign-test). Enclose each positive ordinate within $3\cdot10^{-9}$ of its tabulated value. Put $y=\gamma/20$ and sum $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ through $k=40$ using interval arithmetic. These ordinates have $0<y<7$, so the absolute remainder is bounded by the magnitude of the term at $k=41$. Weight each odd probability by $2/(1+\gamma^2)$, sum and divide by the upper total mass bound $0.04614$. The resulting lower endpoint exceeds $0.2179254$. The first 32 pairs have mass above $0.03470583$, so the omitted mass is below $0.01143417$. Each omitted odd probability lies in $[0,1]$, so its weighted contribution can be dropped for this lower bound.

`ARGUED` Run 52 trials. Classify the preparation as the full spectrum if at least seven outcomes are odd, and as the first pair otherwise. Under the first pair, the error probability is bounded by the upper tail $\Pr(X\ge7)<0.03639$ of $\operatorname{Bin}(52,0.06052)$. Under the full spectrum it is bounded by the lower tail $\Pr(X\le6)<0.04535$ of $\operatorname{Bin}(52,0.21792)$. Both bounds use finite binomial sums and their monotonicity in the success probability. They quantify sampling error under the specified independent preparation.

## D.5.17.12 Prime-power signals on the circle and four directions {#reunion-midpoint-window-and-sampling}

<a id="reunion-route-four-midpoint-prime-corners"></a>

**How do prime corners appear when the midpoint circle is replaced by four directions?** `MODEL` In the [zero-clock parity measurement](#reunion-route-midpoint-rh-parity-clock), prepare four signed angles $\theta_j=\delta+j\pi/2$, $j=0,1,2,3$, in a uniform coherent superposition. Calibrate their delays $T+a\cos\theta_j$. Measure the four-point Fourier mode and circular polarization, then remove the known winding and polarization shifts. A residue modulo four determines the remaining mode's parity. Put $R=2a$, $c=\cos\delta,\ s=\sin\delta$ with $0\le\delta\le\pi/4$. A half-turn exchanges the two pairs of opposite labels, so

$$
G_{4,\delta}(R)=1-2P_{\rm odd}(R/2)=\tfrac12\bigl(M(cR)+M(sR)\bigr).
$$

`ARGUED` At orientation $\delta=0$ one has $M(R)=2G_{4,0}(R)-1$. At $\delta=\pi/4$ the reading is directly $M(R/\sqrt2)$. For $c>s>0$ the first prime corner is at $R=(\log2)/c$. Its right-minus-left derivative jump is $cJ_2/2$, with $J_2=\log2/(Z\sqrt2)$. The second location is the earlier of $(\log2)/s$ and $(\log3)/c$, with jumps added if they coincide. For instance, $c=4/5,\ s=3/5$ give the first two locations $5\log2/4$ and $5\log2/3$, both due to the prime two. The second jump is three quarters of the first. For equal rates the entire first jump is $cJ_2$. With the same zero input, the continuous circle gives a [three-halves power onset](#reunion-route-midpoint-parity-prime-abel) and the four directions retain a first-derivative jump. Changing the midpoint preparation tests the difference.

<a id="reunion-route-four-angle-clock-inverse"></a>

**Can a continuous scan at one fixed four-direction orientation untangle the two delays?** `MODEL` In the [four-midpoint preparation](#reunion-route-four-midpoint-prime-corners) take $0<s<c$, set $q=s/c$ and rescale the axis to $D(t)=G_{4,\delta}(t/c)=[M(t)+M(qt)]/2$. For $M$ continuous at zero with $M(0)=1$, repeated substitution gives

$$
M(t)-1=2\sum_{j=0}^{m-1}(-1)^j[D(q^jt)-1]+(-1)^m[M(q^mt)-1].
$$

`ARGUED` The remainder vanishes as $m\to\infty$, proving uniqueness from exact data. If $D$ has absolute error at most $\epsilon$ and a calibrated bound $|M(u)-1|\le\omega(u)$ is available, truncation at $m$ gives error at most $2m\epsilon+\omega(q^mt)$.

General positive spectra exhibit a concrete instability. Take $q=1/3$. In one preparation use the frequencies $3^j$ with even indices among $j=0,\ldots,2m-1$, and in the other use the odd indices. Give the $m$ frequencies equal weights in each preparation and sample either sign equally. The difference of means is $\Delta M(t)=m^{-1}\sum_j(-1)^j\cos(3^jt)$. At $t=\pi/4$ the cosines alternate between $\sqrt2/2$ and $-\sqrt2/2$, giving $\Delta M(\pi/4)=\sqrt2$. In the mixed reading the interior frequencies cancel, leaving $\Delta D(t)=[\cos(t/3)-\cos(3^{2m-1}t)]/(2m)$, bounded by $1/m$ on the entire axis. Thus over unrestricted finite even spectra, positivity alone supplies no frequency-independent stability modulus for this inverse. For the book's specified RH spectrum its origin expansion supplies additional information about $\omega$.

<a id="reunion-route-midpoint-rotated-grid-mode-error"></a>

**How closely does a finite grid with a fresh random orientation reproduce the continuous midpoint circle?** `MODEL` For the [midpoint zero clock](#reunion-route-midpoint-rh-parity-clock), use $N\ge3$ angles $\delta+2\pi j/N$, $0\le j<N$, in each trial. Draw the offset $\delta$ uniformly on $[0,2\pi/N)$ and independently of the trial frequency $\gamma$. Prepare and measure coherently on the selected grid with the discrete Fourier readout. Use the polarization reading to remove the shifts from winding and the direction marker. Let $b_k(\gamma)$ be the Fourier coefficients of the continuous phase $e^{\mathrm i a\gamma\cos\theta}$.

`ARGUED` At fixed $\gamma,\delta$ the probability of residue $r$ is $\big|\sum_j b_{r+jN}(\gamma)e^{\mathrm i(r+jN)\delta}\big|^2$, summed over integer $j$. This follows from orthogonality of exponentials on the finite grid. At fixed $\gamma$ the series converges absolutely. Averaging over $\delta$ removes every cross term between distinct $j$. Averaging the resulting nonnegative terms over frequency gives

$$
Q_r=\sum_{j\in\mathbb Z}p_{r+jN},\qquad p_k=\mathbb E|b_k(\gamma)|^2.
$$

For $N=2B+1$ report each residue as its representative in $[-B,B]$. Inside the window the reported mass at each point is at least $p_r$, and outside the window it is zero. Its total variation distance from the full mode law is therefore exactly $\sum_{|k|>B}p_k$. By the [full paired-spectrum window tail](#reunion-route-rh-midpoint-mode-tail), at fixed $0<2a<\log2$ this is asymptotic to $2a\log B/(\pi^2 ZB)$. This distance compares the distributions of the two measurements. Keeping the same grid orientation across trials retains coherent cross terms.

<a id="reunion-route-midpoint-parity-prime-abel"></a>

**What becomes of a prime-power signal after averaging over the midpoint circle, and what does a scan recover?** `MODEL` Set $R=2a$ and use the [odd-mode population probability](#reunion-route-midpoint-rh-parity-clock) to define $G(R)=1-2P_{\rm odd}(R/2)$. Since $M$ is even, changing the angular cosine variable to the delay $t$ gives

$$
G(R)=\frac{2}{\pi}\int_0^R\frac{M(t)}{\sqrt{R^2-t^2}}\,dt,\qquad
\int_0^s\frac{R\,G(R)}{\sqrt{s^2-R^2}}\,dR=\int_0^s M(t)\,dt .
$$

`ARGUED` After exchanging the integrals, the inner integral is $\int_t^s R\,dR/\sqrt{(s^2-R^2)(R^2-t^2)}=\pi/2$, by substituting $R^2=t^2+(s^2-t^2)y$. Absolute integrability follows from $|M|\le1$. An exact continuous scan therefore recovers $M(s)$ after one differentiation. If the uniform error in $G$ is at most $\delta$, the recovered **integrated reading** $\int_0^s M$ has error at most $s\delta$. This bound applies before differentiation.

At $b=\log(p^k)>0$ the [full-spectrum explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a derivative jump $J=\log(p)/(Z\sqrt{p^k})$ in $M$. After subtracting a smooth background, its new right-hand term begins with $J(t-b)$. Put $R=b+h$ and substitute $t=b+hy$. Since $\int_0^1 y/\sqrt{1-y}\,dy=4/3$, the new term in $G$ is

$$
\frac{8J}{3\pi\sqrt{2b}}\,h_+^{3/2}+O(h_+^{5/2}),\qquad h_+=\max(h,0).
$$

The contribution of delays bounded away below $b$ is smooth at $b$, including the integrable origin logarithm. The first derivative of $G$ stays continuous at the prime-power location. Its centered second difference divided by $h^{3/2}$ converges to the displayed coefficient. The first prime occurs at instrumental amplitude $a=(\log2)/2$.

<a id="reunion-route-midpoint-prime-three-sample-noise"></a>

**Can three measurements at finite precision detect a prescribed prime-power response?** `MODEL` Use the [angular average](#reunion-route-midpoint-parity-prime-abel) $G=1-2P_{\rm odd}$ and measure at $b-h,b,b+h$, where $b=\log(p^k)$, $0<h<b$ and the window contains no other prime-power location. Compare two calibrated instrument models, one retaining the response of amplitude $J=\log(p)/(Z\sqrt{p^k})$ and one subtracting that known response. The local differential operator in the explicit formula is $\partial_t^2-1$, so a unit derivative jump contributes $\sinh(t-b)$ starting at $b$. Only the last of the three readings acquires the increment $JL_b(h)$, where

$$
L_b(h)=\frac2\pi\int_b^{b+h}\frac{\sinh(t-b)}{\sqrt{(b+h)^2-t^2}}\,dt
\ \ge\ \frac{8h^{3/2}}{3\pi\sqrt{2(b+h)}}.
$$

The lower bound uses $\sinh(t-b)\ge t-b$ and $b+h+t\le2(b+h)$. Each model can fit its own background $B$ with unknown offset and slope and an independently calibrated bound $|B''|\le K$. If each $G$ reading has absolute error at most $\epsilon$, uniform discrimination over this additive background and error model is possible exactly when

$$
J L_b(h)>2Kh^2+8\epsilon .
$$

`ARGUED` The second difference removes offset and slope. The background difference ranges over $[-Kh^2,Kh^2]$, all attained by quadratics. The errors contribute every value in $[-4\epsilon,4\epsilon]$. The sets of possible second differences are thus two such intervals displaced by the signal increment. If they overlap, take a common second difference. The two triples then differ by an affine function, which the backgrounds can absorb. Equality also permits a common record. For $p^k=2$ and $h=(\log3-\log2)/4$, the bound $Z<0.04614$ gives $JL_b(h)>0.230848$. With a calibrated $K\le10$ and absolute error at most $0.00316$ per $G$ reading, the three samples distinguish the models. For the raw odd-mode probabilities the corresponding sufficient error bound is $0.00158$ per reading.

## D.5.17.13 Midpoint rays at fixed endpoints and arithmetic height {#reunion-rational-midpoint-lift}

<a id="reunion-route-native-fixed-endpoint-midpoint-circle"></a>

**Which orientations of the midpoint window can the 64 addresses of §38.18 reach while keeping both endpoints fixed?** `MODEL` Take signed endpoints $1,i$ and the [midpoint circle](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-right-turn-midpoint-vector) $m=j\cos\theta+k\sin\theta$. Compare [native bilateral rotor](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) addresses in a fixed external frame. Each step is $x\mapsto u_s x\bar u_t$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ with each sign equal to $\pm1$. A word therefore acts as $x\mapsto Lx\bar R$ with both factors in the group of 24 Hurwitz units.

`ARGUED` Fixing $1$ requires $L=R$. Fixing $i$ further requires $Ri=iR$. The only units in $\operatorname{span}(1,i)$ are $\pm1,\pm i$. A signed midpoint consequently stays at $m$ or goes to $-m$. If both endpoints are preserved as labeled rays, $L=\pm R$ and $Ri\bar R=\pm i$. The anticommuting units lie in $\operatorname{span}(j,k)$ and are just $\pm j,\pm k$. The allowed $R$ thus belong to the quaternion group of order eight. On the $j,k$ plane the actions change the two coordinate signs separately. On midpoint rays, where $\theta$ is taken modulo $\pi$, only $\theta$ and $-\theta$ remain.

Legal addresses realize all these actions. Left multiplication by $u_{+++}$ sends $u_{+-+},u_{++-},u_{-++}$ to $i,j,k$, respectively. Choosing the same two factors on both sides implements each conjugation. A factor and its inverse implement the identity in two steps. A single address fixing $[1]$ must have equal factors because both real parts are positive. Conjugation by any such factor takes the $i$ axis to a different coordinate axis. Thus no single address preserves both labeled endpoint rays. Even with arbitrarily many steps, a word fixing the endpoints cannot move the midpoint $j$ onto $[k]$. An additional rotation of the observation window requires a calibrated operation that implements it.

<a id="reunion-route-hurwitz-hub-midpoint-rationality"></a>

**If both stations are rational unit spinors, can two great-circle quadrants always meet at a rational unit midpoint?** `MODEL` Take $p=1$ and the [native hub](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) $H=(1+i+j+k)/2$. Requiring both legs to be quadrants forces the unit midpoint $m$ to be perpendicular to both $p$ and $H$. On the real sphere the solutions form a circle, including $(i-j)/\sqrt2$. The constraint here specifies the central angle of each leg. Since $p\cdot H=1/2$, the incoming and outgoing tangents have inner product $-1/2$ at the midpoint.

`ARGUED` Write a putative rational unit solution as $(Xi+Yj+Zk)/D$, with $D>0$ and no common integer factor. Its conditions give $X+Y+Z=0$ and $X^2+Y^2+Z^2=D^2$, hence $D^2=2(X^2+XY+Y^2)$. Thus $D$ is even and $X^2+XY+Y^2$ is even. Checking the two residues of each variable shows that $X,Y$ must both be even, and $Z=-X-Y$ is then even too, a contradiction. The rational ray $[i-j]$ requires a factor of $\sqrt2$ for unit normalization. An instrument that reads projective directions and one that requires rational unit preparations therefore have different feasibility conditions.

A native word preserving both signed endpoints acts by conjugation with a Hurwitz unit commuting with $H$. There are six such units, $\pm1,\pm H,\pm H^2$, since their imaginary parts must be parallel to $i+j+k$. Their action gives three rotations of the midpoint circle. Either nonidentity rotation is realized by a single legal address using equal left and right factors $H$ or $\bar H$.

<a id="reunion-route-midpoint-exchanging-endpoints"></a>

**If the instrument permits the endpoints to exchange places, can native gates carry the midpoint $j$ to $k$?** `MODEL` Use the [fixed-endpoint midpoint experiment](#reunion-route-native-fixed-endpoint-midpoint-circle) with $p=1,\ u=i$ and midpoints on the unit circle in the $j,k$ plane. First retain the endpoint signs and allow either pointwise preservation or interchange. Write the word as $T(x)=Lx\bar R$. If $T(1)=i$ and $T(i)=1$, then $L=iR$ and $Ri\bar R=-i$, so $R=\pm j,\pm k$. Taking $(L,R)=(k,j)$ gives $j\mapsto k,\ k\mapsto j$ by direct multiplication. Taking $R=k$ gives the negatives of both outputs. Together with pointwise preservation this gives exactly $I,-I,S,-S$ on the signed midpoint circle, where $S$ exchanges $j,k$.

`ARGUED` If only the unordered pair of endpoint rays is retained, their pointwise stabilizer allows independent coordinate signs. Adding the exchange $S$ gives all eight signed coordinate permutations in the plane. Reading the midpoint itself as a ray removes the common minus sign and leaves four actions. Each action takes at most two native addresses. Two octant factors can produce each of $1,i,j,k$ independently on the left and right. A negative axial unit can also be produced by inverting a two-factor decomposition of the positive unit. No single address preserves even the unordered endpoint rays. Whether the rays are fixed or exchanged, one needs $Ri\bar R=\pm i$, while each single-step right factor sends the $i$ axis to another coordinate axis. Thus two steps can take $j$ to $k$ when the ordered endpoint record is allowed to change.

<a id="reunion-route-hurwitz-hub-midpoint-height"></a>

**How large a denominator is needed to approach a second quadrant with a rational unit midpoint?** `MODEL` For the [native hub](#reunion-route-hurwitz-hub-midpoint-rationality) $H=(1+i+j+k)/2$, take the first leg from $1$ to $m=(Xi+Yj+Zk)/D$, exactly a great-circle quadrant. Assume $D>0$ with no common factor among the four integers. Unit norm gives $X^2+Y^2+Z^2=D^2$. If $D$ were even, reduction modulo four would force all three numerators to be even. Hence $D$ is odd and $X+Y+Z$ is odd. The overlap with the hub and the angular error of the second leg satisfy

$$
|\langle m,H\rangle|=\frac{|X+Y+Z|}{2D}\ge\frac1{2D},\qquad
\left|\arccos\langle m,H\rangle-\frac{\pi}{2}\right|\ge\arcsin\frac1{2D}.
$$

`ARGUED` Let $D_r+X_r\sqrt2=(3+2\sqrt2)^r$ for $r\ge1$. The Pell identity $D_r^2-2X_r^2=1$ makes $m_r=(X_ri-X_rj+k)/D_r$ a unit spinor. Its $k$ numerator is one, so the representation is reduced. Every term has $\langle m_r,H\rangle=1/(2D_r)$, with denominators beginning $3,17,99$ and increasing without bound. The midpoints converge to $(i-j)/\sqrt2$. The order $1/D$ is therefore optimal, with constant $1/2$ attained at infinitely many denominators. An instrument reading squared overlap instead has lower bound $1/(4D^2)$.

## D.5.17.14 Resolving adjacent Pell midpoint preparations {#reunion-rational-midpoint-pell}

<a id="reunion-route-hurwitz-pell-zero-dark-samples"></a>

**How does denominator growth change the number of zero-clock records needed for a Pell midpoint?** `MODEL` For the [rational midpoint](#reunion-route-hurwitz-hub-midpoint-height) $m_r=(X_ri-X_rj+k)/D_r$, add a calibrated detector coupling that assigns phase delay $s=|\langle m_r,H\rangle|^j=(2D_r)^{-j}$ with $j=1$ or $2$. Independently draw an ordinate $\gamma$ from the width-one Poisson spectrum on each trial and retain only a balanced interferometer’s dark-port click, of conditional probability $\sin^2(\gamma s/2)$. Take unit gain and zero dark counts. Prepare the reference by setting its delay to zero. Both preparations can thus be performed, with zero delay supplied by the instrument. The conversion from overlap to phase delay is an additional experimental assumption.

For equal priors and a target risk $0<\alpha<1/2$, put $A=\log(1/(2\alpha))$. Substitution in the [optimal dark-port test](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-stopped-dark-port) gives the minimum independent record counts
$$
 N_{\rm full}\sim\frac{4ZA(2D_r)^j}{j\log(2D_r)},\qquad
 N_{\rm prefix}\sim\frac{4A(2D_r)^{2j}}{\mathbb E_n\gamma^2}.
$$
The first expression uses the full Poisson mass $Z$ and the logarithmic expansion before the first prime. The second holds for a fixed nonempty prefix normalized on that prefix. Changing from overlap to squared overlap multiplies the sample requirement by a factor asymptotic to $D_r$ for the complete spectrum and $4D_r^2$ for a fixed finite spectrum.

`CERT` Take $\alpha=0.05$ and the [first 10142 positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) with their negative partners, enclosing each height within $3\cdot10^{-9}$ of its entry. The table gives the **exact minimum record counts** for this normalized finite spectrum. Sum $P_n=\sum_{\gamma>0}2\sin^2(s\gamma/2)/(1+\gamma^2)$ and $Z_n=\sum_{\gamma>0}2/(1+\gamma^2)$ by interval arithmetic. With $p=P_n/Z_n$ use $\lceil A/[-\log(1-p)]\rceil$ to check both sides of each integer threshold.

| Pell denominator $D_r$ | Overlap delay | Squared delay |
|---|---:|---:|
| 3 | 3 | 6 |
| 17 | 6 | 98 |
| 99 | 21 | 32,075 |

<a id="reunion-route-hurwitz-pell-neighbor-counts"></a>

**How many dark-port records distinguish two preparable rational midpoints?** `ARGUED` Compare adjacent Pell midpoints $m_r,m_{r+1}$ using the [calibrated phase delay](#reunion-route-hurwitz-pell-zero-dark-samples) $s_r=(2D_r)^{-j}$. Give the preparations equal prior probabilities and let $p_r$ be the dark probability of $m_r$. Since $D_{r+1}/D_r\to3+2\sqrt2$, write $v=3-2\sqrt2$. Then $p_{r+1}/p_r\to c$, with $c=v^j$ for the full spectrum and $c=v^{2j}$ for a fixed nonempty catalogue. These ratios follow from the leading terms $s\log(1/s)$ and $s^2$. Both preparations use the positive delay supplied by their geometrical residuals.

The total click count in $n$ independent one-bit records is sufficient for this binary decision. As $r\to\infty$ with $np_r\to\lambda>0$, the two binomial count distributions converge in total variation to Poisson laws of means $\lambda,c\lambda$. Individual count probabilities converge and bounded means control the tails. Put $k=\lceil\lambda(1-c)/\log(1/c)\rceil$. The Poisson likelihood ratio crosses one at this count. Hence the optimal risk tends to
$$
 R_c(\lambda)=\tfrac12\{\Pr_{\lambda}(K<k)+\Pr_{c\lambda}(K\ge k)\}.
$$
This function decreases continuously from $1/2$ to zero. At fixed $k$ its derivative is $(-\Pr_{\lambda}(K=k-1)+c\Pr_{c\lambda}(K=k-1))/2$, strictly negative within each threshold interval. Likelihood ties give continuity at integer thresholds. Concentration around the two distinct means gives the limit zero. Let $R_c(\lambda_c)=0.05$. Bracketing by fixed points on either side of $\lambda_c$ and using monotonicity of optimal risk with sample size gives $n_{\min}p_r\to\lambda_c$.

| Limiting ratio $c$ | Interval for $\lambda_c$ | Clicks $k$ needed to choose $m_r$ |
|---|---|---:|
| $v$ | $(7.5435,7.5436)$ | 4 |
| $v^2$ | $(3.9716,3.9717)$ | 2 |
| $v^4$ | $(2.3228,2.3230)$ | 1 |

Check each endpoint with $\Pr_\lambda(K<k)=e^{-\lambda}\sum_{a=0}^{k-1}\lambda^a/a!$. These are asymptotic constants scaled by $p_r$. For instance the full spectrum with overlap delay takes about $7.5435/p_r$ records at risk $5\%$, compared with $\log10/p_r$ for the zero-delay reference.

<a id="reunion-route-hurwitz-pell-full-spectrum-sample-bracket"></a>

**How can the full-spectrum sample requirement be certified at a small squared delay?** `ARGUED` For the [Pell midpoint dark-port experiment](#reunion-route-hurwitz-pell-zero-dark-samples), write $Y=ZM$ for the complete spectrum and $p=(1-M)/2$. Take $S=1/8$ and use the [explicit equation before the first prime](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) on $0<s<S$. Write $V(x)=Y(x)-\tfrac12\sinh x\log x$. Then $V(0)=Z$ and $V''-V=f$ with
$$
 f(x)=-2\cosh(x/2)+\frac{e^{x/2}}{2\sinh x}
             -\frac{\cosh x}{x}+\frac{\sinh x}{2x^2}.
$$
On $(0,S]$ one has $-2<f<-3/2$. To bound the regular terms, first cancel $1/(2x)$, then use $x\le\sinh x\le x\cosh S$, $0\le\sinh x-x\le x^3\cosh S/6$, $0\le\cosh x-1\le x^2\cosh S/2$, and $x/2\le e^{x/2}-1\le x e^{S/2}/2$.

Put $r=\sinh s/\sinh S$ and $J=1-\cosh s+r(\cosh S-1)$. The zero-boundary Green kernel $G(s,x)$ of $-\partial_x^2+1$ on this interval is nonnegative and integrates in $x$ to $J$, since $J$ vanishes at both ends and $-J''+J=1$. Expressing the solution as the homogeneous interpolation of its boundary values minus $\int Gf$ yields
$$
 p(s)=\frac J2+rp(S)+
 \frac{\tfrac12\sinh s\log(S/s)+E}{2Z},
 \qquad -2J\le E=\int_0^S G(s,x)f(x)\,dx\le-3J/2 .
$$
One spectral calibration suffices at $S$. Use $Z_n,P_n(S)$ from the first 10142 positive ordinates and $Z<0.04614$. The omitted dark numerator lies in $[0,Z-Z_n]$, so $P_n(S)/0.04614\le p(S)\le1-(Z_n-P_n(S))/0.04614$. Outward rounding gives $0.59428546<p(S)<0.60015014$. [Complete mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

`CERT` With squared delay $s=1/(4D_r^2)$ and equal-prior risk $5\%$, insert $\inf Z_n\le Z\le0.04614$ into the displayed bounds. Convert probabilities to sample budgets using $\lceil\log10/[-\log(1-p)]\rceil$. For $D_r=17,99,577$ the full-spectrum minimum record counts belong respectively to the closed intervals $[85,87]$, $[1801,1824]$ and $[44231,44724]$. At $D_r=99$ the dark probability lies in $(0.00126161,0.00127822)$. The same finite catalogue normalized on its own requires 32,075 trials at that denominator. The interval calculation uses both the spectral mass and the explicit equation. It applies to a detector independently sampling the stated zero law.

<a id="reunion-free-shell-pell-calibration"></a>

**How closely can two individually uniform drives approach the ideal calibration using rational speed parameters?** `MODEL` In the equal-clock circular protocol take the two-lap parameter in lowest terms, $w=p/q\in(0,1/2)$, and the one-lap parameter $2w$. Set $\gamma(w)=(1+w^2)/(1-w^2)$ and $\Delta=2\gamma(w)-\gamma(2w)$. The exact error relative to $\Delta=-1$ is
$$
s_q=\Delta+1=\frac{2(1-7w^2)}{(1-w^2)(1-4w^2)} .
$$
The integer $q^2-7p^2$ cannot vanish at a finite denominator. Along any sequence of growing denominators with $s_q\to0$, one must have $w\to1/\sqrt7$. Consequently the lower limit of $q^2|s_q|$ is at least $49/9$. The absolute numerator contains the nonzero integer $|q^2-7p^2|\ge1$, and the denominator tends to $18/49$.

`ARGUED` Expand $(8+3\sqrt7)^j=q_j+p_j\sqrt7$. Each positive pair satisfies $q_j^2-7p_j^2=1$ and is coprime, with $p_j/q_j$ approaching $1/\sqrt7$ from below. Along this sequence $q_j^2s_{q_j}\to49/9$, attaining the lower bound. The first three parameters are $3/8,\ 48/127,\ 765/2024$. On a shell with fixed radial coefficient $A$, the unwrapped spin half-angle error per reunion is $-\pi s_q/A$. Over $N$ repetitions the accumulated error is $-N\pi s_q/A$. This denominator bound uses the single-speed constraint on each moving arm. Changing speed within a circuit changes the available calibrations.

<a id="reunion-free-shell-pell-paired-zero"></a>

**How large is the same rational calibration error in a geometric pointer and in a paired-zero clock?** `MODEL` Use the [Pell calibration](#reunion-free-shell-pell-calibration) with $q^2-7p^2=1$. On the equator with $A=125/128$, repeat the one-lap versus two-lap protocol $125$ times. Under ideal calibration the full vector frame returns. For $w=p/q$ write $s_q=\Delta+1$. For sufficiently large $q$ the principal angle from the ideal frame is $\theta_q=256\pi s_q$, since each spin half-angle shifts by $-\pi s_q/A$ and the vector angle is twice the half-angle. Thus
$$
q^2\theta_q\longrightarrow C=\frac{12544\pi}{9}.
$$

`ARGUED` Prepare a pure spin perpendicular to the rotation axis and measure its orthogonal output. The geometric dark probability is $P_{\rm geom}=\sin^2(\theta_q/2)\sim C^2/(4q^4)$. A second scheme measures the same principal vector angle and sends it at unit gain to the [shared-ordinate combiner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Use the signed ordinates from the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Give each entry, counted with multiplicity, probability $(1+\gamma^2)^{-1}/Z$. Write $F(u)=\mathbb E\cos(\Gamma u)$. From the full paired-spectrum cusp $1-F(u)\sim |u|\log(1/|u|)/(2Z)$ the dark probability satisfies
$$
P_{\rm zero}=\frac{1-F(\theta_q)}2\sim\frac{C}{2Z}\,\frac{\log q}{q^2}.
$$
In a background-free model with independent preparations and a record on every trial, the mean trials to the first dark event are $1/P_{\rm geom}$ and $1/P_{\rm zero}$, respectively. With a fixed finite zero table the cosine sum has a finite second derivative at the origin and the probability returns to order $q^{-4}$. The readouts depend on bandwidth and preparation. The underlying geometric error is the same.

## D.5.17.15 Preparing a rational quarter-turn route with finite denominators {#reunion-rational-midpoint-preparation}

<a id="reunion-route-rational-quarter-midpoint-criterion"></a>

**For two arbitrary rational unit endpoints, when is an exact rational two-quadrant path possible?** `ARGUED` Given $p,q\in S^3(\mathbb Q)$, write $c=\langle p,q\rangle=A/B$ in lowest terms with $B>0$. For $|c|<1$, a rational unit midpoint of two great-circle quadrants exists exactly when every prime congruent to three modulo four occurs with even exponent in the positive integer $B^2-A^2$.

Left multiplication by $\bar p$ preserves rational coordinates, norms and inner products. It takes the endpoints to $1$ and $(c,v)$ with $v\in\mathbb Q^3$ satisfying $|v|^2=1-c^2$. A midpoint is now a rational unit vector perpendicular to $v$. If such a vector $m$ exists, a rational orthogonal reflection can take $m$ to $e_3$. The image of $v$ lies in the coordinate plane, so $1-c^2$ is a sum of two rational squares. Conversely, given $a^2+b^2=1-c^2$, reflect $(a,b,0)$ to $v$. The same reflection takes $e_3$ to the required midpoint. For equal-length rational vectors $u,v$ the reflection is $z\mapsto z-2\langle z,u-v\rangle(u-v)/|u-v|^2$, with the identity used when they coincide.

Finally $1-c^2=(B^2-A^2)/B^2$. If this is a sum of two rational squares, clearing denominators expresses a square multiple of $B^2-A^2$ as a sum of integer squares. A square multiple preserves the parity of every prime exponent. The [frozen classification of natural sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization) now gives the criterion and supplies the two-square representation in the converse direction. When $q=\pm p$, the quaternion product $p\,i$ is an immediate choice of midpoint. For $c=1/2$ the odd exponent of three gives the [native hub obstruction](#reunion-route-hurwitz-hub-midpoint-rationality). For $p=1,\ q=(2+i+2j)/3$ one has $B^2-A^2=5$ and $k$ is a rational unit midpoint.

<a id="reunion-route-native-quarter-midpoint-census"></a>

**Which native endpoints of §38.18 can be joined by two rational great-circle quadrants?** `ARGUED` Let $p,q$ belong to the 24 signed Hurwitz units. Left multiplication by $\bar p$ reduces the problem to endpoints $1,\bar p q$. For relative endpoint $\pm1$ there are six native midpoints, both signs of each imaginary coordinate axis. For a signed imaginary coordinate axis, there are four, both signs of the other two axes. The remaining 16 half-integral units are excluded by the [parity proof for the hub](#reunion-route-hurwitz-hub-midpoint-rationality), which is preserved by coordinate sign changes. Thus $24\cdot8=192$ of the $24^2=576$ ordered endpoint pairs allow a rational unit midpoint. On endpoint rays the count is $48$ of $12^2=144$.

`CERT` The 64 single addresses weight their endpoints differently. At $p=1$, eight output $1$, four output each signed imaginary axis, three output each unit with real part $+1/2$, and one outputs each unit with real part $-1/2$. Thus 32 single addresses have endpoints that can be connected by two rational quadrants. To reproduce the count, set $u_s=(1+s_1i+s_2j+s_3k)/2$ and tally the four doubled coordinates of $u_s p\bar u_t$ over the eight choices for each sign triple. The relative one-step distribution is the same for every native start because conjugation by a native unit permutes the eight one-sided factors.

Among two independently uniform addresses, 24 first steps trace a quadrant and 24 second steps do likewise, for $576$ of the $4096$ ordered words, a fraction $9/64$. Each allowed geometric midpoint and endpoint combination has $4\cdot4=16$ words. There are 96 words returning to $p$, 96 ending at $-p$, and 64 for each of the six orthogonal native endpoints. In these last $384$ words the incoming and outgoing tangents are also perpendicular at the midpoint, since their inner product is $-\langle p,q\rangle$.

<a id="reunion-route-rational-quarter-path-denominator"></a>

**If two rational endpoints have no exact rational two-quadrant path, can more quadrants always connect them?** `ARGUED` Require every station to be a rational unit spinor and every adjacent pair to have zero real inner product. For a step $x\to y$ the relative spinor $\bar x y$ is a rational pure imaginary unit. In reduced form its three squared numerators sum to the squared denominator. An even denominator would force all three numerators to be even modulo four, so the reduced denominator is odd. Along any finite path from $p$ to $q$, the relative spinors multiply in order to $\bar p q$. Quaternion multiplication has integer coefficients, and a product of odd denominators remains odd after reduction.

Starting at $1$, no finite path of this kind reaches $H=(1+i+j+k)/2$. This obstruction coexists with the [real circle of midpoints](#reunion-route-hurwitz-hub-midpoint-rationality) and rational approximations. Other pairs become exactly reachable with one extra step. Set $u=(3+4i)/5,\ w=(1+2j+2k)/3$. Their inner product is $1/5$, ruling out one quadrant. By the [two-square criterion](#reunion-route-rational-quarter-midpoint-criterion), two quadrants are also impossible because three has odd exponent in $5^2-1=24$. All three legs of $u\to j\to i\to w$ have exactly orthogonal adjacent endpoints. Thus the minimum number of rational quadrants for this pair is three.

<a id="reunion-route-hurwitz-hub-station-error"></a>

**How accurately must the endpoint direction be calibrated to detect the rational quadrant obstruction?** `MODEL` Fix the start at $1$ and nominal endpoint at $H=(1+i+j+k)/2$. Restrict midpoints to [rational pure units of denominator at most $B$](#reunion-route-hurwitz-hub-midpoint-height). For fixed $m$, the least angle through which the endpoint must move to a unit $H'$ perpendicular to $m$ is $\arcsin|\langle m,H\rangle|$. This is the spherical distance from $H$ to the unit section in $m^\perp$. Normalizing $H-\langle m,H\rangle m$ gives the closest real unit endpoint.

`ARGUED` Since $|\langle m,H\rangle|\ge1/(2B)$, an angular error smaller than $\delta_B=\arcsin(1/(2B))$ excludes every allowed midpoint. For a Pell denominator $B=3,17,99,\ldots$ the constructed midpoint has overlap exactly $1/(2B)$. With real unit endpoints, a shift of exactly $\delta_B$ therefore suffices to give two exact quadrants.

Requiring the actual endpoint to be a rational unit changes the boundary case. At these Pell denominators, attainment at the critical angle requires a projection normalization factor $2B/\sqrt{4B^2-1}$. The integer $4B^2-1$ lies strictly between consecutive squares $(2B-1)^2$ and $(2B)^2$, so normalizing the nonzero rational projection gives an irrational coordinate. The section $S^3\cap m^\perp$ contains the rational point $1$. A rational line through that point in the hyperplane has a rational second intersection with the sphere, and approximating real lines by rational ones shows density of rational points in the section. Thus at a Pell denominator an angular tolerance strictly larger than $\delta_B$ admits a rational endpoint within calibration.

<a id="reunion-route-two-leg-joint-denominator-bound"></a>

**Can sharing the orthogonality error between the two legs improve the bound at a fixed denominator height?** `MODEL` Keep endpoints $1,H=(1+i+j+k)/2$ and take a reduced rational unit midpoint $m=(W+Xi+Yj+Zk)/D$. Measure the larger absolute endpoint overlap of the two legs,

$$
E(m)=\max\left\{\frac{|W|}{D},\frac{|W+X+Y+Z|}{2D}\right\}.
$$

`ARGUED` The four squares sum to $D^2$. For odd $D$ the numerator sum is odd, forcing $E(m)\ge1/(2D)$. For even $D$, reduction modulo four and primitivity force all four numerators to be odd. Reduction modulo eight then shows $D$ is twice an odd number. Since $|W|\ge1$, this gives $E(m)\ge1/D$.

Both bounds are attained infinitely often. Let $D_0^2-2X^2=1$ come from the [pure midpoint family](#reunion-route-hurwitz-hub-midpoint-height), with $D_0$ odd. At denominator $D_0$ choose $m=(Xi-Xj+k)/D_0$. The first leg is exactly orthogonal and the second overlap is $1/(2D_0)$. The Euclidean reflection with normal $1-H$ interchanges the endpoints and takes this example to

$$
m'=\frac{1+(2X-1)i-(2X+1)j+k}{2D_0}.
$$

The second leg is now exactly orthogonal and the first overlap is $1/(2D_0)$. A numerator of one ensures the new denominator $2D_0$ is reduced. This reflection has determinant $-1$, while native bilateral gates have determinant $+1$. To carry the particular pure midpoint $m$ to $m'$, a single legal address $x\mapsto\bar H x\bar H$ suffices. Direct expansion on pure imaginary $x$ gives the same image as the reflection. The address takes $1$ to $-H$ and $H$ to $\bar H$.

<a id="reunion-route-rational-quarter-path-three-classes"></a>

**Is there a label at every starting station that must survive every rational quadrant?** `ARGUED` Let $\mathbb Z_{(2)}$ be the rationals writable with odd denominators. The unit quaternions with all coordinates in $\mathbb Z_{(2)}$ form a subgroup $K$ of $S^3(\mathbb Q)$. Multiplication and inversion by conjugation preserve this property. The [relative spinor of every rational quadrant](#reunion-route-rational-quarter-path-denominator) belongs to $K$.

Set $H=(1+i+j+k)/2$. Conjugation by $H$ cycles the three imaginary coordinates and preserves $K$. If a rational unit $x$ has even reduced denominator, the square residues modulo four and eight show that the denominator is twice an odd number and all four numerators are odd. Thus $2x=(a,b,c,d)$ has four odd coordinates in $\mathbb Z_{(2)}$. Compute residues modulo four using the inverse of each odd denominator. The scalar parts of $\bar H x$ and $H x$ are respectively

$$
\frac{a+b+c+d}{4},\qquad \frac{a-b-c-d}{4}.
$$

Both numerators are even and their sum is $2a\equiv2\bmod4$, so exactly one is divisible by four. Within each product the other coordinate numerators agree with its scalar numerator up to sign modulo four. The corresponding sign sums either differ in an even number of positions or do so after an overall sign change. Consequently exactly one of $\bar Hx,Hx$ lies in $K$. Since $H^3=-1\in K$ and $H,H^2\notin K$, there are three distinct cosets $K,HK,H^2K$. The element $H$ normalizes $K$, and the three cosets exhaust the group, so $K$ is normal with cyclic quotient of order three.

The relative spinor of each step belongs to $K$, so its coset label stays fixed along any path of rational quadrants. Among the 24 native units each class has eight elements. The relative spinor of a pair in one class then lies in the quaternion group of order eight, and at most two native quadrants connect them. For general rational units the argument gives equality of labels as a necessary condition.

<a id="reunion-route-hub-two-paths-same-transport"></a>

**Can a traveling clock distinguish two routes when the endpoints and the entire directional transport already agree?** `MODEL` On the unit round $S^3$ fix $p=1,\ q=H=(1+i+j+k)/2$. Use either $m=i$ or $m'=-(i+2j+2k)/3$ as midpoint and follow the shorter great-circle arc on each leg. Both first legs are quadrants. The second-leg endpoint overlaps are $1/2$ and $-5/6$, giving respective total lengths $L=\pi/2+\pi/3$ and $L'=\pi/2+\arccos(-5/6)$.

`ARGUED` For nonantipodal $x,y$, round parallel transport is $P_{xy}(v)=v-\langle v,y\rangle(x+y)/(1+\langle x,y\rangle)$ for $v\perp x$. Applying this formula first to the incoming and then to the outgoing leg gives the same matrix for both midpoints on the initial tangent basis $i,j,k$. In ambient coordinates ordered as $1,i,j,k$ its three columns are

$$
\frac16
\begin{pmatrix}
-5 &-1 &-1\\
3 &-3 &-3\\
1 &5 &-1\\
1 &-1 &5
\end{pmatrix}.
$$

Thus even a full frame carried from start to finish has the same transport on both routes. For a timing experiment choose the static product spacetime $dt^2-ds_{S^3}^2$. Prescribe common departure and reunion times with total laboratory duration $T>L'$, and traverse each route at its own constant spatial speed, allowing an instantaneous change of direction at the corner. The clocks accumulate $\sqrt{T^2-L^2}$ and $\sqrt{T^2-(L')^2}$ respectively, with the smaller reading on the longer route. This clock difference uses the specified metric, itinerary and speed protocol.

<a id="reunion-route-rational-quarter-components"></a>

**Does a common label guarantee a finite path of rational quadrants between two stations?** `ARGUED` Yes. The [three labels](#reunion-route-rational-quarter-path-three-classes) give the connected components when stations range over all signed rational unit quaternions. Write $G=S^3(\mathbb Q)$ and let $N$ be the subgroup generated by rational pure units. Starting at $1$, right multiplication by these generators gives exactly the stations reachable in finitely many quadrants, since $\langle p,q\rangle=\operatorname{Re}(p^{-1}q)$. Conjugation preserves real part and norm, so $N$ is normal. It contains $i$ and $j$ and is noncentral.

Let $G_2$ be the norm-one Hamilton group over $\mathbb Q_2$. Apply Margulis's normal subgroup theorem with the full group $G$ as its finite-index subgroup. The sole finite ramified prime is $2$. An isotropic four-square vector over $\mathbb Q_2$ could be scaled to integral coordinates including an odd one. Reduction modulo four would force all four odd, giving a sum of four modulo eight. At an odd prime $\ell$, the squares and the residues $-1-y^2$ each occupy $(\ell+1)/2$ classes and must intersect. A solution of $x^2+y^2=-1$ modulo $\ell$ has a nonzero partial derivative, so Hensel lifting supplies an isotropic vector and the algebra splits. Margulis's theorem therefore gives $N=G\cap W$ for an open subgroup $W$ of $G_2$. An open subgroup is closed, hence $N=G\cap\overline N$, with closure in $G_2$. [Margulis, Theorem 1](https://www.mathnet.ru/eng/dan43603)

To compute the closure, let $K_2$ be the norm-one subgroup with all four coordinates in $\mathbb Z_2$. Rational pure units have odd denominators, so $\overline N\subset K_2$. Any $x\in K_2$ has exactly one odd coordinate modulo four. Left multiplication by an element of $\{\pm1,\pm i,\pm j,\pm k\}\subset N$ can move it to the scalar position and make it $1\bmod4$. Reduction of the norm modulo eight leaves either zero or two imaginary coordinates equal to $2\bmod4$. The identity, $((i+2j+2k)/3)i$, and the conjugates of the latter by $H,H^2$ realize all four patterns. Thus $N$ reaches every residue of $K_2$ modulo four.

Given an approximation modulo $2^r$ for $r\ge2$, put $t=2^{r-1}$. For $e=i,j,k$ take

$$
C_e=\frac{1-t^2+2te}{1+t^2}\equiv 1+2^r e\pmod{2^{r+1}}.
$$

For a coordinate unit $f$ perpendicular to $e$, the element $f^{-1}C_e$ is pure of norm one, so $C_e\in N$. A residual factor $1+2^rz$ of norm one satisfies $\operatorname{Re}z=-2^{r-1}\lVert z\rVert^2$. Its next scalar bit is fixed, and products of the three $C_e$ correct any choice of the next imaginary bits. Induction gives $\overline N=K_2$. Intersecting with $G$ gives $N=G\cap K_2=K$. Thus equal labels imply a finite rational quadrant path. The successive approximations determine the closure, while the passage to a finite path also uses the normal subgroup theorem. This proof gives no upper bound on path length.

<a id="reunion-route-hub-full-transport-mates"></a>

**How many intermediate stations are compatible with the transport of the entire frame?** `ARGUED` In the [equal-transport experiment](#reunion-route-hub-two-paths-same-transport), fix $p=1$ and $q=H=1/2+h$, with $h=(i+j+k)/2$, and take the shorter great-circle arc on each leg. Write a pure rational unit station as $m=(4t/3)h+v$, where $t=m\cdot h$ and $v\perp h$. Append the common direct return from $q$ to $p$ to get a rotation $U$ on $T_pS^3$. In the ordered basis $i,j,k$, applying the preceding arc transport formula along the three edges gives the Cayley vector

$$
w=\frac{m\times h}{3/2+t},\qquad
U=(I+[w]_\times)(I-[w]_\times)^{-1},\qquad [w]_\times a=w\times a.
$$

Thus the full oriented transport determines $w$. Put $u=1+t>0$. Then $\lVert w\rVert^2=-1+3u/(u+1/2)^2$. Equal vectors have equal squared lengths, giving $u'=u$ or $uu'=1/4$. Once $u$ is known, $v=(4/3)(u+1/2)(h\times w)$ is unique. The other candidate station is therefore

$$
u'=\frac1{4u},\qquad v'=\frac v{2u},\qquad
m'=\frac{4(u'-1)}3 h+v'.
$$

The map preserves rationality. The identity $3/4-(u'-1)^2=(3/4-(u-1)^2)/(4u^2)$ gives unit norm for $m'$, and $u'+1/2=(u+1/2)/(2u)$ gives the same vector $w$. Applying the map twice restores $m$. Every attainable transport therefore has exactly two rational stations except on the fixed latitude $t=-1/2$, where it has one. The two real unit stations parallel to $h$ have coordinates involving $1/\sqrt3$ and lie outside the rational model.

The [Pell paths](#reunion-route-hurwitz-hub-midpoint-height) give a timing distinction. A route with $t=1/(2D)$ has a partner with $t'=-(3D+2)/(2(2D+1))$. As $D$ grows, the second leg of the first route approaches a quadrant, while its partner's second leg approaches $\arccos(-3/4)$, about $138.6^\circ$. Each pair transports the whole frame identically. A signed endpoint-overlap reading on the second leg or a calibrated arc-length reading distinguishes the routes.

## D.5.17.16 Intermediate observations and zero-clock memory on a quarter-turn route {#reunion-quarter-observation-and-clock-memory}

<a id="reunion-bridge-quarter-native-bridge-observation"></a>

**During a fixed travel time, does recording the quadrant component halfway through change the reunion probability?** `MODEL` Lift the [three-mode coherent junction](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-coherent-cut) to a shell on which the bilateral gates execute. Take the 24 signed Hurwitz units as orthogonal quantum basis states, storing station $x$ as $2x$ in the integer register. Let $A$ connect stations whose real inner product vanishes. Its edges stay inside the [three quadrant components](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-path-three-classes). In the six-prime encoding of §38.18, address $1001=7\cdot11\cdot13$ has rotor pair $(\bar H,H)$ and address $30=2\cdot3\cdot5$ gives its inverse. The former acts on the normalized stations by $Vx=\bar Hx\bar H$, with $H=(1+i+j+k)/2$. Intermediate and final rotor products on doubled stations have integral coordinates because the Hurwitz units are closed under multiplication. Since $V^3=I$ and each application advances the component label by one, the 24 sites form eight three-cycles.

Choose a Hamiltonian $\mathsf H=aA+b(V+V^{-1})$ with real $a,b$ and $\hbar=1$. These hopping amplitudes and the detector specify a finite path sum. Start with any state supported in one component. Each class has eight modes. The adjacency $A$ preserves the components and commutes with the isometry $V$, so its evolution leaves component probabilities invariant. Write $B=V+V^{-1}$. Since $B^2=B+2I$, the coefficient of $I$ in $e^{-ibtB}$ is $(e^{-2ibt}+2e^{ibt})/3$, and the coefficients of $V,V^{-1}$ are both $(e^{-2ibt}-e^{ibt})/3$. The three images occupy different components. Each of the other components receives probability $c(t)=4\sin^2(3bt/2)/9$, and the starting component receives $1-2c(t)$, independently of the internal preparation.

`ARGUED` For $b\ne0$ read the component at $T=2\pi/(3|b|)$. With only the terminal detector the return probability is one. Add a projective component measurement at $T/2$ and discard its outcome. The halfway probabilities are $(1,4,4)/9$ in starting-component-first order. Every conditional state is supported in a single component, so the same transition law applies to the second half. The final return probability is $(1^2+4^2+4^2)/81=11/27$, and the others are $8/27$ each. More generally, over any total time $s$, measure after each of $n$ equal intervals, giving $n-1$ intermediate records and one final readout. The final return probability is

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

The single-interval transition matrix has eigenvalue one on constant vectors and $(1+2\cos(3bs/n))/3$ on the zero-sum subspace. At fixed $s$ this gives $1-P_n(s)=2b^2s^2/n+O(n^{-2})$. Observation here means a projective component record. It can preserve coherence among the eight stations within a component. The terminal fraction $11/27$ alone is also compatible with [other mechanisms of coherence loss](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-record-tomography).

<a id="reunion-bridge-quarter-native-zero-clock-three-returns"></a>

**Can a single time setting distinguish an intermediate observation from an ordinate redraw?** `MODEL` In the [bilateral gate component experiment](#reunion-bridge-quarter-native-bridge-observation), calibrate two equal durations $t$ and hopping amplitude $b=\gamma$. Draw from the width-one signed Poisson zero law independently on each trial and independently of the initial state and component measurement, keeping the preparation mechanism fixed. Write $F(u)=\mathbb E\cos(u\gamma)$, with total weight $2/((1+\gamma^2)Z)$ for each positive ordinate and its negative partner, counting multiplicities. The frozen classical RH declaration places the nontrivial zeros at real part $1/2$. The ordinates are their actual imaginary parts. Using an ordinate as a hopping amplitude is an additional preparation. Record whether the final component equals the initial one. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

Put $f=F(3t),g=F(6t)$. Keeping one draw across both intervals and observing only at the end gives return probability $P_0=(5+4g)/9$. With a projective component measurement halfway through and its result discarded, each interval has transition eigenvalue $\lambda=(1+2\cos(3\gamma t))/3$ on the zero-sum subspace. Retaining the same ordinate gives $P_1=(1+2\mathbb E\lambda^2)/3$. Independently redrawing the second ordinate gives $P_2=(1+2(\mathbb E\lambda)^2)/3$. Consequently
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
The second difference measures spectral correlation across the two projected intervals. The first compares the effect of a component measurement for a retained spectral draw. Its sign depends on the duration.

`CERT` Set $t=\log(2)/3$. Enclose the [first 10142 tabulated positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) within $3\cdot10^{-9}$ of their entries and sum $Z_n=\sum w_\gamma$, $S_n(u)=\sum w_\gamma\cos(u\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. The paired product for $\xi$ gives the total mass $Z=\xi'(3/2)/\xi(3/2)$. Interval evaluation of the logarithmic derivative of $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$ gives $0.04613592806046257535<Z<0.04613592806046257537$. At each argument the omitted numerator has magnitude at most this upper endpoint minus $\inf Z_n$. Divide the resulting numerator intervals by this same enclosure of $Z$ and substitute in the return probabilities to obtain
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
At this one time setting, every pair of population return intervals is separated by more than $0.09198$. If the observed frequency differs from its true probability by less than $0.0459$, choosing the nearest interval identifies the preparation. Under ideal projection and independent repetitions, 880 return bits suffice for error probability below $5\%$, since $2\exp(-2\cdot880\cdot0.0459^2)<0.05$. This is a sufficient sample budget. [Complete spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="reunion-bridge-quarter-bridge-mixture-two-times"></a>

**How can terminal-component returns estimate the fractions of all three preparations?** `MODEL` In each trial choose one of the [three preparations](#reunion-bridge-quarter-native-zero-clock-three-returns) with fixed probabilities $(w_0,w_1,w_2)$. In order these are terminal observation with a retained ordinate, midpoint projection with retention, and midpoint projection with a redraw. Use the same fractions at both durations and the preceding conditional calibrations for spectral draws and projections. For half-duration $t_q=\log(q)/3$ put $f=F(\log q),g=F(\log(q^2))$. The three pure terminal return rates are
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

For replication, use the first 10142 positive heights with radius $3\cdot10^{-9}$ in the cosine numerators of $F$ and apply the preceding omitted-mass bound to each numerator. Evaluate $a_q=(4+12g-8f-8f^2)/27$, $b_q=(4+4g-8f^2)/27$ and $a_q-b_q=8(g-f)/27$ directly before enclosing the determinant and $K$. If only this prefix normalized on itself is used to calibrate the $(2,121)$ templates, its inverse gain is below $9.765$. Enclosing the differences between all six prefix and full-spectrum pure probabilities gives an absolute discrepancy below $0.00331$ for each. Nonnegative mixing carries that same bound to each return rate. Using the prefix inverse on full-spectrum data therefore gives weight errors at most $9.765(\delta+0.00331)$. The first term accounts for measurement error and the second for the finite calibration table. [Height table and full-spectrum tail bound](#reunion-bridge-quarter-native-zero-clock-three-returns)

<a id="reunion-bridge-native-bridge-signed-revival"></a>

**Can the endpoint distinguish two evolutions that agree on every sequence of component records?** `MODEL` Compare two actions on the [24 signed stations](#reunion-bridge-quarter-native-bridge-observation). The bilateral gate $Vx=\bar Hx\bar H$ satisfies $V^3=I$. Left multiplication $Sx=Hx$ satisfies $S^3=P$, where $P|x\rangle=|-x\rangle$ interchanges antipodes. Both advance the component label by one. For $Z=V,S$ choose the Hamiltonian $aA+b(Z+Z^{-1})$. Start within one component and initially allow only projective component readings.

`ARGUED` The antipode $P$ commutes with the component projections and both evolutions. On its even subspace, $S$ satisfies the same three-cycle identity as $V$. On the odd subspace, use $-S$, whose cube is again $I$, reversing the sign of the coupling $b$. Each component probability depends on $\sin^2(3bt/2)$ and component detection makes the cross terms between parity sectors vanish from the probabilities. Conditional on any recorded label the new state is again supported in one component. Thus the two evolutions agree on the joint distribution of component records at every prescribed sequence of reading times.

Now resolve the signed station at the endpoint. Take $a=0$, $b>0$, and evolve coherently for $\tau=2\pi/(3b)$. Set $\Pi_\pm=(I\pm P)/2$ and $\omega=e^{2\pi i/3}$. The bilateral gate evolves as $\omega I$, whereas left multiplication evolves as $\omega\Pi_++\bar\omega\Pi_-$. With input $|1\rangle$ the probability at $|-1\rangle$ is zero in the former experiment and $|\omega-\bar\omega|^2/4=3/4$ in the latter. The optimal one-use error with equal priors is $(2-\sqrt3)/4$. Indeed, the least possible absolute output overlap is $1/2$, attained by equal weights in the parity sectors, followed by the binary pure-state Helstrom measurement.

Two parallel uses can distinguish the evolutions perfectly. Write $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$ and prepare $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$. Both probes are localized in the same initial component. Up to a common phase, the relative phases on the three terms are $1,\omega,\omega^2$, so the output states are orthogonal. This test preserves coherence between antipodes and uses a joint terminal measurement.

<a id="reunion-bridge-quarter-zero-clock-frequent-observation"></a>

**With increasingly frequent component readings at fixed duration, do both zero clocks return to the starting component?** `MODEL` Use the [bilateral gate and zero clock](#reunion-bridge-quarter-native-zero-clock-three-returns) for a total duration $s\ne0$. Divide it into $n$ equal intervals and projectively read the component after each. Assign each positive ordinate and its negative partner combined probability $2/[Z(1+\gamma^2)]$, counting multiplicity, with $Z$ the sum of the unnormalized pair weights. Write $\lambda(x)=(1+2\cos x)/3$. For a given ordinate the transition matrix has eigenvalue $\lambda(3s\gamma/n)$ on the zero-sum subspace. Retaining one draw throughout and drawing independently on each interval give respective return probabilities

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

<a id="reunion-bridge-quarter-zero-clock-memory-scale"></a>

**As readings become more frequent, for how many intervals must the clock retain one zero draw to leave a trace at reunion?** `MODEL` Keep the [component detector at every interval](#reunion-bridge-quarter-zero-clock-frequent-observation), the complete paired spectrum, and the fixed nonzero total duration $s$. Use one ordinate for each block of $k$ intervals, independently redrawing between blocks, with $k\mid n$. Put $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$. Multiplication of the $n/k$ block transfer matrices on the zero-sum subspace gives return probability $(1+2\theta_{n,k}^{\,n/k})/3$.

`ARGUED` Write $C_s=|s|\sqrt{3/\pi}/Z$. When $k/(\log n)^2$ tends to zero, a positive finite $v$, or infinity, the return probability tends respectively to
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
At a common observation frequency and total travel time, changing how many intervals share the sampled ordinate suffices to produce these three limits.

For $k\to\infty$ take $L=n/\sqrt k$. Writing the ordinate as $Ly$ gives single-block kernel $1-\lambda(3sy/\sqrt k)^k$. It converges locally uniformly to $1-e^{-3s^2y^2}$ and is bounded by $\min(2,3s^2y^2)$. The scaled count and tail bounds in the preceding experiment give $1-\theta_{n,k}\sim C_s\log(L)/L$. This deficit tends to zero. Raising the eigenvalue to the $n/k$ power gives leading logarithm $-C_s\log(n/\sqrt k)/\sqrt k$. At the critical scale $\log(n/\sqrt k)\sim\log n$. For fixed $k=K$, let $S_K$ be the sum of $K$ independent uniform draws from $\{-1,0,1\}$. Then $\lambda(x)^K=\mathbb E\cos(xS_K)$. Substituting the central cosine cusp gives $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$. Since $\mathbb E|S_K|>0$, bounded block lengths also yield the first limit.

<a id="reunion-bridge-quarter-zero-clock-height-scale"></a>

**Why can an independently redrawn finite zero table and the full spectrum give different return probabilities?** `MODEL` In the [frequent component detector](#reunion-bridge-quarter-zero-clock-frequent-observation), draw independently on every interval from the pairs with $0<\gamma\le H$, normalizing by their own weight sum $Z_H$. Denote this expectation by $\mathbb E_H$ and put $m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$. The terminal return probability is $(1+2m_{n,H}^{\,n})/3$ at fixed total duration $s\ne0$.

`ARGUED` Increase both the number of readings $n$ and the height cutoff $H$. If $H\log H/n\to v$ for $0\le v\le\infty$, then
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
The exponential factor vanishes at the infinite endpoint. The critical height is of order $n/\log n$. Holding a nonempty catalogue fixed gives return probability tending to one.

Indeed, $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$ gives $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$. When $H=o(n)$, the quadratic cosine expansion is uniform over the catalogue, so $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$. This proves the finite-$v$ limits. If $H\log H/n\to\infty$, keep only nonnegative losses at heights below $h=\min(H,n/\sqrt{\log n})$. Here $h=o(n)$ and $h\log h/n\to\infty$, so this contribution alone forces $n(1-m_{n,H})\to\infty$. Also $m_{n,H}\to1$ by first keeping a fixed low-frequency catalogue and bounding the full spectral tail above it. Hence $m_{n,H}^{\,n}\to0$. The calculation assumes an independent redraw after every component projection and makes detector bandwidth and observation frequency separately adjustable in the experiment.

## D.5.17.17 Resolving the component and calibrating its clock {#reunion-quarter-class-and-clock-resolution}

<a id="reunion-bridge-quarter-class-finite-resolution"></a>

**Can an angular reading of finite precision resolve the three rational quadrant components?** `ARGUED` Calibrate angles from $p=1$. In the [rational quadrant graph](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-components), $K$ consists of stations with odd reduced common denominator. Each of the other two classes has denominator $2\bmod4$. Suppose the endpoint height is at most $B\ge2$, and let $T$ be the largest integer at most $B$ equal to two modulo four. The least angular distance from $1$ to either other component is exactly
$$
\arccos(1-1/T).
$$
Indeed, for any such endpoint $q=(a,x,y,z)/D$ one has $a\le D-1$, hence $\langle1,q\rangle\le1-1/T$. For each $D\equiv2\bmod4$, the number $2D-1\equiv3\bmod8$ is the sum of three odd squares. Use these three coordinates in $q=(D-1,x,y,z)/D$. Its norm is one and the first coordinate guarantees the reduced denominator. Quaternion conjugation interchanges the two nontrivial classes while preserving the scalar part. Taking $D=T$ proves attainment in each class. At $B=14$, for instance, $(13,5,1,1)/14$ and its conjugate attain the bound. [Formal proof of the three-square representation](https://isa-afp.org/entries/Three_Squares.html)

Without a denominator bound the exact discrete label cannot be read by a continuous function of direction. In the stereographic chart $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$ use rational triples $t=(2u,2v,2w)/m$ with odd positive $m$. Their images have odd common denominator. Such triples are dense in $\mathbb R^3$, so $K$ is dense in the real unit sphere. Left multiplication by $H$ or $H^2$ makes each other component dense as well. A real scalar that is constant on every rational quadrant edge and extends continuously to the real sphere is constant on a dense component, hence everywhere. An experiment comparing two uncertain directions must also account for the angular errors on both readings.

<a id="reunion-bridge-quarter-class-two-station-distance"></a>

**When both rational stations can move, how close can two different quadrant components come?** `ARGUED` Write $C_0=K,C_1=HK,C_2=H^2K$. Fix $j\ne k$ and prescribe odd parts $d,e$ for the two common denominators. The denominator equals its odd part in $C_0$ and twice its odd part in $C_1,C_2$. For $p\in C_j,q\in C_k$ the least squared chord is exactly $1/(de)$. Indeed, $r=\bar p q$ has nontrivial class, so its reduced denominator has precisely one factor of two and its odd part divides $de$. Thus $\operatorname{Re}r<1$ and $1-\operatorname{Re}r\ge1/(2de)$. The squared chord is twice this difference.

For attainment put $M=2de$ and choose odd $x,y,z$ with $x^2+y^2+z^2=2M-1$ as in the [fixed-station construction](#reunion-bridge-quarter-class-finite-resolution). Use $r=(M-1,x,y,z)/M$, conjugating if necessary to put it in $C_{k-j}$ with subscripts modulo three. In the Hurwitz order $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ the quaternion $\alpha=de\,r$ has norm $N(\alpha)=(de)^2$. Every odd prime $\ell\mid de$ fails to divide $\alpha$ because its doubled scalar coordinate $M-1$ is coprime to $\ell$.

We can write $\alpha=\beta\delta$ in $R$ with $N(\beta)=d^2$ and $N(\delta)=e^2$. To see this, the order admits Euclidean division for its norm. Rounding four quotient coordinates to integers leaves squared error at most one, and equality means that the quotient itself lies on the half-integer lattice and can be taken exactly. For $\ell\mid N(a)$ with $a\notin\ell R$, the right ideal $aR+\ell R=gR$ gives a common left divisor with $N(g)\mid\ell^2$. If $N(g)=1$, a relation $au+\ell v=1$ contradicts reduction of its norms modulo $\ell$. If $N(g)=\ell^2$, then $\ell$ is $g$ times a unit and $a\in\ell R$. Hence $N(g)=\ell$. Strip a left divisor for each prime factor of $d^2$ with multiplicity. Divisibility of a remaining factor by the central $\ell$ would imply divisibility of $\alpha$. This also handles common prime factors of $d$ and $e$.

Take $p_0=\bar\beta/d$ and $q_0=\delta/e$. Their relative element is $r$. Left multiplication by the same power of $H$ puts the endpoints into $C_j,C_k$. The odd parts of their heights divide $d,e$ respectively. The reduced relative scalar $(M-1)/M$ forces both divisibilities to be equalities. This proves attainment with precisely the prescribed heights.

If both heights are at most $B\ge2$, let $O$ be the greatest odd integer at most $B$ and $T$ the greatest integer at most $B$ equal to two modulo four. The minimum chord from $C_0$ to either other class is $\sqrt{2/(OT)}$, and between the two nontrivial classes it is $2/T$. At $B=14$, for example, $(12,5,0,0)/13$ and $(13,5,1,1)/14$ have squared chord $1/91$. Reversing the third coordinate of the latter station gives two height-14 stations with squared chord $1/49$. With both stations free, the minimum distance decreases on the scale $1/B$. The fixed calibration at $1$ instead has scale $1/\sqrt B$.

<a id="reunion-bridge-quarter-zero-clock-joint-resolution"></a>

**Both a narrower spectrum and reusing an ordinate across intervals can raise the return rate. How can frequent component observations distinguish them?** `MODEL` Vary the [detector height](#reunion-bridge-quarter-zero-clock-height-scale) and the [number of intervals sharing an ordinate](#reunion-bridge-quarter-zero-clock-memory-scale) together. Divide the total duration $s$ into $n$ intervals. Read the component after each interval, drawing independently from the spectrum through height $H$ once per block of $k$ intervals, with $k\mid n$. Consider $k\sim v(\log n)^2$ and $H\sim c\,n/\log n$ for positive finite $c,v$. For limiting return probability $P(s)$ the negative logarithm of the contrast is
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` In the block calculation put $L=n/\sqrt k$ and truncate at $y=H/L\to c\sqrt v$. The limiting scaled zero count has a continuous density, so the cutoff carries no atom, and $Z_H\to Z$. The single-block loss is asymptotic to $(\log L/L)I_s(c\sqrt v)/(\pi Z)$. Multiplying by $n/k$ gives the formula. At fixed $v$, letting $c$ increase without bound yields integral $|s|\sqrt{3\pi}$. At fixed $c$, letting $v\downarrow0$ gives $D(s)\to3cs^2/(\pi Z)$, recovering the two individual limits.

With known $Z$, two distinct nonzero absolute durations determine $c,v$. Take $0<s_1<s_2$ and measure $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$ at $b=c\sqrt v$. For $a_i=3s_i^2$, the function $(1-e^{-a_2z})/(1-e^{-a_1z})$ decreases strictly for $z>0$ since its logarithmic derivative is $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$. The ratio of integrals is a positive weighted average of the integrand ratio on $(0,b)$. It decreases strictly in $b$, with endpoint values $(s_2/s_1)^2$ and $s_2/s_1$. An interior measured ratio therefore fixes $b$ uniquely. Recover $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$ and then $c=b/\sqrt v$. This inversion uses calibrated limiting return probabilities.

<a id="reunion-bridge-quarter-zero-clock-calibration-corners"></a>

**With unknown visibility, which prime-power readings distinguish what happened halfway?** `MODEL` Assign weights $w_0,w_1,w_2$ summing to one to the [three zero-clock preparations](#reunion-bridge-quarter-native-zero-clock-three-returns) in the order coherent retention, midpoint measurement with retention, and midpoint measurement with redraw. Scan $x=3t$, where $t$ is the duration of either half. The instrument reports $Y(x)=V\sum_iw_iP_i(x)+g(x)$ with fixed unknown visibility $V>0$ and continuously differentiable background $g$. Write $\Delta(x)$ for its right derivative minus its left derivative. At $x=\log m$ the explicit formula gives a jump $J_m=\Lambda(m)/(Z\sqrt m)$ for $F'$. [Full-spectrum prime-power slopes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $C_i=Vw_i$ and $L=\log2$. At $L/2$ only $F(2x)$ has a corner. At $\log p$ for $p=2,4$, the slopes of $F(x)$ and $F(2x)$ jump by $J_p$ and $2J_{p^2}$ respectively. The background derivative is continuous. Hence
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
Subtracting the two $B$ readings yields $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$. Back-substitution gives $C_1=B_2-[1+2F(L)]C_2$, $C_0=(A-C_1)/3$, $V=\sum_i C_i$, and $w_i=C_i/V$. The calibrated bounds give $0.31648<F(2L)-F(L)<0.34252$. The inversion includes mixtures with a vanishing weight. If $V$ is known, the first two scan positions suffice and $C_2=(3V-A-2B_2)/(1-4F(L))$. [Paired-zero cosine enclosures](#reunion-bridge-quarter-native-zero-clock-three-returns)

Every fixed finite zero catalogue gives a smooth cosine polynomial. These jumps belong to the full-spectrum population curve. When estimating a corner by a centered difference at half-width $h$, absolute errors $\epsilon$ in the sampled values contribute at most $4\epsilon/h$. Bounding the remaining bias also requires one-sided curvature bounds and control of how much the background derivative varies across the window.

<a id="reunion-bridge-quarter-class-local-resolution"></a>

**Can restricting the apparatus to a particular neighborhood of real directions improve its worst intercomponent separation?** `ARGUED` Fix a nonempty open set $U$ on the real station sphere. Require both endpoints to lie in $U$, with common height cap $B$. The leading constant of the [global minimum chord](#reunion-bridge-quarter-class-two-station-distance) remains attainable in this window. The local minimum between $C_0$ and either nontrivial class is $\sqrt2/B+O_U(B^{-3/2})$. Between the two nontrivial classes it is $2/B+O_U(B^{-3/2})$.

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

## D.5.17.18 Clocks and transported frames for successive perpendicular boosts {#reunion-three-boost-clock-and-frame-comparisons}

<a id="reunion-boost-orthogonal-boost-clock-and-frame"></a>

**Do two perpendicular transformations agree with one direct transformation at a common final velocity?** `MODEL` Give the [rational arc clock rate](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) its flat $2+1$ dimensional spacetime interpretation with light speed one. Set $\nu=\tanh(\eta/2)$. The velocity is $2\nu/(1+\nu^2)=\tanh\eta$, and the clock rate is $q=(1-\nu^2)/(1+\nu^2)=1/\cosh\eta$. Apply active positive boosts along calibrated laboratory axes $x,y$, with rapidities $\alpha,\beta$ in that order. Compare $L=B_y(\beta)B_x(\alpha)$ with the single standard rotation-free boost $C$ from rest to the same final four-velocity. The endpoint here belongs to velocity space.

`ARGUED` Acting on the rest four-velocity $e_0=(1,0,0)$ gives $Le_0=(g,X,Y)=(\cosh\alpha\cosh\beta,\sinh\alpha,\cosh\alpha\sinh\beta)$. During an equal laboratory interval of subsequent inertial motion the clock rate is $1/g=q_1q_2$ for both preparations. Now mark an oriented axis on the initial rest frame and compare its transport. Write $u=(X,Y)^\mathsf T$. The standard boost has off-diagonal blocks $u^\mathsf T,u$ and spatial block $I+uu^\mathsf T/(1+g)$. Removing the common final velocity gives $C^{-1}L$, which fixes $e_0$. Matrix multiplication gives its spatial action as

$$
\frac{1}{1+p^2}
\begin{pmatrix}1-p^2&-2p\\2p&1-p^2\end{pmatrix},
\qquad p=\tanh(\alpha/2)\tanh(\beta/2).
$$

For $\nu_1=1/2,\nu_2=1/3$ the elementary rates are $3/5,4/5$. The final four-velocity is $(25/12,4/3,5/4)$ and the common rate is $12/25$. In the final rest frame the marked axes have inner product $35/37$ and oriented sine $12/37$. Both the endpoint clock rate and frame transport can therefore be tested on the same observation slice. Comparing proper times accumulated during acceleration or specifying a spacetime reunion requires locations and durations for the boosts. The [bilateral rotor gates of §38.18](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) provide a separate realization of orthogonal transformations. This example uses the Lorentz group.

<a id="reunion-boost-reunion-ordered-velocity-triangle"></a>

**Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?** `MODEL` Set the speed of light to one. Two clocks start from rest at one event in a flat laboratory. The first moves along $x$ at speed $4/5$ for laboratory duration $h>0$, then along $y$ at speed $3/5$ for another $h$, and stops. The second takes the legs in the opposite order. Velocity changes instantaneously at departure, the corner and arrival, with continuous position. Both clocks reunite at event $(2h,4h/5,3h/5)$ and return to rest. The legs contribute proper times $3h/5,4h/5$. Both clocks read $7h/5$.

`ARGUED` Put an initially $x$-pointing mark on each clock and specify its transport at the turns. For consecutive future unit four-velocities $u,v$, use the boost $H(u,v)$ in their plane that sends $u$ to $v$ and fixes their Lorentz-orthogonal complement. With metric $(+,-,-)$ write $S_w z=z-2\langle w,z\rangle w/\langle w,w\rangle$. Since $\langle u+v,u+v\rangle=2(1+\langle u,v\rangle)$, direct substitution gives $H(u,v)=S_{u+v}S_u$ and $H(v,u)=H(u,v)^{-1}$. Keep the mark fixed during each inertial leg. Put $T=(1,0,0),\ U=(5/3,4/3,0),\ V=(5/4,0,3/4)$. Multiplying the three factors along $T\to U\to V\to T$ sends the initial mark $(0,1,0)$ to $(0,35/37,-12/37)$. Reversing the legs traverses the velocity triangle backwards, giving $(0,35/37,12/37)$ in the common final laboratory frame.

At reunion the two unit marks have angle cosine $1081/1369$ and oriented sine $840/1369$ from the first mark to the second. Departure and arrival events, total proper time, final velocity and the marked directions can all be compared. The first three comparisons agree, and the marks still distinguish the concatenation order. The numerical result uses the stipulated instantaneous boosts and frame transport.

<a id="reunion-boost-orthogonal-boost-inverse"></a>

**Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?** In the [common-velocity Lorentz model](#reunion-boost-orthogonal-boost-clock-and-frame) let $q_i=1/\cosh\eta_i$ be the elementary rates of the two finite boosts and $q=q_1q_2$ the final rate. The marked axis gives the magnitude $|\Omega|$ of the residual rotation. Put $p=|\tan(\Omega/2)|$. Allow continuous rapidities in this model.

`ARGUED` Set $S=q_1+q_2$. Using $\tanh^2(\eta_i/2)=(1-q_i)/(1+q_i)$ gives

$$
p^2=\frac{1+q-S}{1+q+S},\qquad
S=(1+q)\cos\Omega,\qquad
q_1,q_2=\frac{S\pm\sqrt{S^2-4q}}{2}.
$$

The two final readings thus give the unordered elementary rates. At fixed $0<q<1$, let $q_1$ run through $[q,1]$ and $q_2=q/q_1$. Their sum ranges over $[2\sqrt q,1+q]$, and every $p$ from zero to $(1-\sqrt q)/(1+\sqrt q)$ is attained. The endpoint $p=0$ allows a zero rapidity. The largest rotation occurs only at equal elementary rates. For example $q=12/25,\cos\Omega=35/37$ imply $S=7/5$, giving rates $3/5,4/5$.

The extremal angle also sets a precision limit. At fixed $q$, raise $\cos\Omega$ by a feasible amount $\varepsilon$ above its minimum $2\sqrt q/(1+q)$. The two elementary rates then differ by exactly $\sqrt{4(1+q)\sqrt q\,\varepsilon+(1+q)^2\varepsilon^2}$. Near equal rates a linear change in the measured cosine can correspond to a square-root change in this separation. Assigning the rates to an ordered pair additionally requires directional labels.

## Endpoint and spin readings after one or two turns {#reunion-four-tick-measurements}

<a id="reunion-native-gate-right-turn-clock-reunion"></a>

**Can native bilateral gates make one and two right-angle turns reunite with equal clocks after four ticks?** `MODEL` Use the [§38.18 gates](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) whose two sides use the same trigram rotor $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. Their action is $q\mapsto u_\sigma q\bar u_\sigma$. Start at $q_0=-k$ on the sphere of unit imaginary quaternions. Take $A=(1+i+j+k)/2$ and $B=(1-i+j+k)/2$. Run the four-tick words $AABB$ and $ABBA$ in a moving frame. If $P$ is the accumulated frame and $G=A$ or $B$ is next, update the frame by $P\gets PG$. The laboratory rotor is $PGP^{-1}$ evaluated before the update and acts on the current state by the usual left conjugation.

`ARGUED` Every laboratory rotor is again a native trigram, with the same sign triple on both sides. Multiplication gives the following gates and states.

| Moving-frame word | Laboratory trigrams in time order | Spherical states including departure |
| --- | --- | --- |
| $AABB$ | $(+++),(+++),(++-),(++-)$ | $-k,-i,-j,-i,k$ |
| $ABBA$ | $(+++),(+-+),(+-+),(+--)$ | $-k,-i,-k,j,k$ |

To test the arcs between ticks, assign duration $D$ to each tick and interpolate each trigram at constant generator rate along its principal one-parameter subgroup of unit quaternions. The generators are $i+j+k$ and $-i+j+k$ multiplied by $\pi/(3\sqrt3 D)$. At $q_0$ their commutators give tangent vectors proportional by the same factor to $-2i+2j$ and $-2i-2j$. They are perpendicular and have equal length. At each junction the current $P$ conjugates both initial tangents, so changing letters makes an exact right-angle turn and repeating a letter gives smooth continuation. Both routes have spherical speed $v=2\sqrt2\pi/(3\sqrt3 D)$. With spacetime metric $-dt^2+d\ell^2$ and $D$ chosen so that $v<1$, both clocks accumulate $4D\sqrt{1-v^2}$.

The final frames are $A^2B^2=-j$ and $AB^2A=-i$. Both send $-k$ to $k$. Carry an oriented tangent marker $i$ by the differential of each gate and it arrives as $-i$ on the first route and $i$ on the second. This supplies explicit endpoint, clock and frame readings. The interpolation and metric are additional choices in the experiment, and the four gate addresses on each route are prescribed.

<a id="reunion-all-diagonal-trigram-right-turn-reunions"></a>

**Which trigrams allow four-tick right-angle reunion anywhere on the continuous sphere of starting states?** `MODEL` In the [experiment with the same trigram on both sides](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-gate-right-turn-clock-reunion), choose an ordered pair $A=u_\sigma,B=u_\tau$ from the eight trigrams. Compare $AABB$ with $ABBA$ in the moving frame. Allow any unit imaginary quaternion $q$ as the initial state, and let $h$ count the sign positions where the trigrams differ. The routes reach the same spherical endpoint with genuine right-angle changes of direction at nonzero speed exactly when $h=1$ and $q$ is one of the two starting states identified below.

`ARGUED` Put $P=A^2B^2$ and $Q=AB^2A$. The endpoints coincide precisely when the relative rotor $C=Q^{-1}P$ commutes with $q$. For $h=0$ or $3$ the two generator axes coincide or are opposite, giving collinear nonzero tangents at every regular start. For $h=1$ and $2$ the 24 proper rotations of the cube reduce the ordered pairs to the respective representatives below. Each class has $8\cdot3=24$ pairs. A proper rotation fixing two nonparallel vectors is the identity, so each class forms a single orbit. In the table $A$ has signs $(+++)$ throughout, and the tangents omit a common positive speed factor.

| $h$ | Signs of $B$ | $C$ | Two tangents at $q=C$ | Endpoint |
| --- | --- | --- | --- | --- |
| $1$ | $(-++)$ | $-k$ | $-i+j,\ -i-j$ | $k$ |
| $2$ | $(--+)$ | $-k$ | $-i+j,\ i-j$ | $i$ |

Direct multiplication gives $P=-j,Q=-i$ in the first row and $P=(1+i-j-k)/2,Q=(1-i-j+k)/2$ in the second. In both classes $C$ is a unit imaginary rotor. The commutator of imaginary quaternions is twice their cross product, so the only reunion points of departure on the continuous sphere are $q=\pm C$. Negating the starting state negates both tangents and the endpoint, preserving the turn angles. Thus exactly 24 ordered trigram pairs each have two right-angle reunion starts, giving 48 preparations including the initial state. All reach their antipodes. The other nonparallel trigram pairs reverse direction at their reunion starts. The count applies to these two words and to addresses using equal left and right trigrams.

<a id="reunion-same-clock-one-two-turn-spin-readout"></a>

**Under which spin observations do two right-angle routes with equal clocks remain equivalent?** `MODEL` Set the metric history to $d(t)=0$ in the [common-endpoint Clifford-torus routes](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier). Compare one turn, with half a run on each axis, against two turns, with a quarter on axis one, a half on axis two and a quarter on axis one. They share their spinor endpoint, proper time and round Hopf transport. Equip a traveling probe with an additional calibrated spin transport. Its generators on the two axes are perpendicular unit imaginary quaternions $I,J$. Let $u$ be the rotor parameter for a half-run on either axis. Put $X=\exp(Iu/2)$ and $Y=\exp(Ju)$. Multiplying successive factors on the right gives the probe records $U_1=X^2Y$ and $U_2=XYX$.

`ARGUED` Since $U_2=X^{-1}U_1X$, any readout of the conjugacy class of an individual probe rotor gives the same result for every $u$. In a common fixed spin frame, the calibrated model gives the relative rotor $C=U_1^{-1}U_2$. The measured output-ray fidelity is invariant under a change of sign of $C$. Resolving that sign also requires a coherent comparison of the two arms with a calibrated phase reference. The relation $IJ=-JI$ gives $|U_1-U_2|=|XY-YX|=2|\sin(u/2)\sin u|$. Both records are unit quaternions, so

$$
r=\operatorname{Re} C=1-2\sin^2(u/2)\sin^2 u .
$$

Write $v$ for the imaginary part of $C$. For a pure input with Bloch vector $n$ the output rays have fidelity $r^2+(v\cdot n)^2$, by the Pauli-matrix expansion of $|\langle n|C|n\rangle|^2$. If $v\ne0$, preparing the input along $v$ gives fidelity one, while a perpendicular input gives $r^2$. For instance, $u=\pi/2$ gives $U_1=IJ$, $U_2=J$ and $C=I$. An input along $I$ gives the same output ray, and a perpendicular input gives orthogonal output rays. This distinction can be measured with the additional probe transport and the specified readout frame.

<a id="reunion-all-bilateral-native-right-turn-reunions"></a>

**Which of the 64 bilateral addresses can form a right-angle reunion on $S^3$ when the two trigrams may differ?** `MODEL` Use the [four-tick moving-frame words $AABB,ABBA$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-diagonal-trigram-right-turn-reunions). Let $A=(a_L,a_R)$ act by $q\mapsto a_L q a_R^{-1}$ and similarly for $B=(b_L,b_R)$. Each factor is one of the eight §38.18 trigrams. Use the same principal one-parameter interpolation with tick duration $D$. Let $h_L,h_R$ count the signs flipped from $A$ to $B$ on each side. Allow any unit quaternion $q$ and require nonzero perpendicular tangents when letters change.

`ARGUED` On each side compute $P=a^2b^2$, $Q=ab^2a$ and $C=Q^{-1}P$. The routes reunite at the image of $q$ exactly when $C_L q=q C_R$. If exactly one flip count belongs to $\{1,2\}$, one relative factor is a unit imaginary quaternion and the other is $1$, so there is no reunion start. If both counts belong to $\{1,2\}$, independent proper cube rotations on the left and right reduce the factors to the preceding representatives. Now $C_L=C_R=-k$ and the reunion starts form the great circle $q=\exp(kt)$.

In these coordinates the unscaled generators of $A$ on both sides are $(1,1,1)$. Both generators of $B$ keep their third component $1$. Their planar components rotate $(1,1)$ by $\delta_L,\delta_R$, with $\delta=\pi/2$ for $h=1$ and $\delta=\pi$ for $h=2$. Put $x=e^{2it}$. Translate the tangents at $q$ to the identity on the right. Their third components cancel, and up to one common nonzero factor the planar complex vectors are $1-x$ and $e^{i\delta_L}-xe^{i\delta_R}$. Writing the exponential differences in terms of sines shows that whenever both are nonzero their direction difference modulo $\pi$ is $(\delta_L+\delta_R)/2$. Thus only $(h_L,h_R)=(1,1)$ gives right angles. The second tangent equals $i$ times the first, so their speeds agree. Every start on the great circle other than the stationary points $q=\pm1$ qualifies. This accounts for $24^2=576$ ordered gate pairs.

Finally, if both counts belong to $\{0,3\}$, the two words induce the same terminal map on all of $S^3$. Write $\ell,r$ for the left and right sign vectors of $A$ and put $R_qr=qrq^{-1}$. Equal flip counts give collinear tangents. If one count is zero and the other three, the two tangents up to scale and an overall sign are $\ell-R_qr$ and $\ell+R_qr$. They are perpendicular because $\ell,r$ have equal length. Every start with $R_qr\ne\pm\ell$ gives genuine turns, and the axial speeds agree exactly when $\ell\cdot R_qr=0$. This accounts for $2\cdot8^2=128$ ordered gate pairs.

Exactly $704$ of the $64^2$ ordered pairs thus admit at least one nondegenerate right-angle reunion start. Each individual leg has constant speed along its generator flow, and each word spends two ticks on each axis. Choosing $D$ long enough for subluminal speeds gives equal proper times in the product metric $-dt^2+d\ell^2$, including the case of unequal axial speeds.

From the repository root, run `python3 books/omega-unification/replay/native-four-tick-reunion.py` with the Python standard library to check the spherical nodes, frames and FRACTRAN integers along both routes. The program computes both relative factors for all 4096 ordered gate pairs and counts 96 whole-space and 72 equal-speed great-circle reunions at each signed Hurwitz start. For the fixed start $q=(3+4k)/5$, it computes the eighth chord moment directly from the two endpoints and checks it against the relative factors. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/native-four-tick-reunion.py)
