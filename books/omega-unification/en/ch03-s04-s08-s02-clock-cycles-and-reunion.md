# Three-Clock Cycles, Prime Diagonals, and Equal-Clock Reunions

The readings are grouped by the population, prime window or transported frame that each measurement identifies.

## Reunion readouts for three-state populations

- <a id="mirror-three-clock-intensity-inverse"></a> [Which populations survive a return-intensity measurement?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-intensity-inverse)
- <a id="mirror-three-clock-mean-and-fringe"></a> [Does the reunion fringe reveal the mean elapsed time?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-mean-and-fringe)
- <a id="mirror-three-clock-cycle-inverse"></a> [Can the observer recover the three weights from evolved states at the endpoint?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-cycle-inverse)
- <a id="mirror-three-clock-two-cycle-settings"></a> [How many age configurations suffice when the observer can only swap two states and cycle three?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-two-cycle-settings)
- <a id="mirror-three-clock-spectral-cycle"></a> [What can three arc states reveal at reunion when they share one zero clock?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-spectral-cycle)

## Mixed prime-power windows and their resolution

- <a id="mirror-two-delay-prime-noncancellation"></a> [Can the unshifted response cancel exactly at an interior prime-power crossing?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-prime-noncancellation)
- <a id="mirror-two-delay-neighbor-prime-resolution"></a> [How close can two known prime-power locations be when only a finite zero catalogue is measured?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-neighbor-prime-resolution)
- <a id="mirror-two-delay-primes-thirty-one-thirty-two"></a> [Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-primes-thirty-one-thirty-two)
- <a id="mirror-two-delay-common-reference-height"></a> [Can a shared reference lower the required cutoff?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-common-reference-height)

## Frame transport and smooth steering at reunion

- <a id="mirror-orthogonal-boost-clock-and-frame"></a> [Do two perpendicular transformations agree with one direct transformation at a common final velocity?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-clock-and-frame)
- <a id="mirror-reunion-ordered-velocity-triangle"></a> [Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-ordered-velocity-triangle)
- <a id="mirror-orthogonal-boost-inverse"></a> [Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-inverse)
- <a id="mirror-two-boost-angle-from-reversal"></a> [If the axes may be oblique, can the observer separate their angle from the two elementary clock rates?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-two-boost-angle-from-reversal)
- <a id="mirror-smooth-reunion-velocity-triangle"></a> [Can two clocks still reunite with equal readings and different gyroscope directions under bounded acceleration?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-smooth-reunion-velocity-triangle)
- <a id="mirror-reunion-steering-time-infimum"></a> [With a thrust bound on every turn, how much proper time does the equal-clock reunion require?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-steering-time-infimum)

<a id="mirror-two-delay-unknown-prime-brackets"></a>

**Where should two additional windows be centered when the prime-power locations are uncertain?** `MODEL` Use the empty reference band of the [two-delay measurement](#mirror-two-delay-neighbor-prime-resolution) and subtract other calibrated terms. For two unknown positive responses, the net reading at center $c$ is $g(c)=\sum_{j=1}^2 a_jW_h(x_j-c)/\sinh h$, with $x_1<x_2$ and measured strengths $a_j>0$. The full explicit formula prescribes $x_j=\log n_j$ and $a_j=\Lambda(n_j)/\sqrt{n_j}$. Unknown transmission or position calibration makes their separate estimation an inverse problem.

Let every window cover both locations. For centers to the left of both, the reading $g_L(c)$ satisfies
$$
 2\sinh h\,g_L(c)=e^{h+c}B-e^{-h-c}A,\qquad
 A=\sum_j a_je^{x_j},\quad B=\sum_j a_je^{-x_j}.
$$
Centers to the right also measure only $A,B$. Even a continuous exterior scan admits exact ambiguity. Consider the prime-power candidates $(m,n)=(29,37),(31,32)$, at the logarithms of these integers. For each pair put $b_m=(n^2-1000)/(n^2-m^2)$, $b_n=1-b_m$, and take strengths $(m b_m,n b_n)$. Both give $(A,B)=(1000,1)$ with positive strengths. This example compares two active responses. A common rescaling can bring every strength into the attenuation regime.

Two distinct left centers first determine $A,B$. If calibrated position ranges leave an open gap between the two sources, take two further readings at distinct centers inside the gap. Continuing the formula for $g_L$ into the gap gives
$$
 D(c)=\frac{g_L(c)-g(c)}{2\coth h}=a_1\sinh(c-x_1).
$$
Thus $2D(c)=e^c b-e^{-c}d$, where $b=a_1e^{-x_1},\ d=a_1e^{x_1}$. The two-row coefficient matrix has absolute determinant $2\sinh|c_2-c_1|$. This gives $x_1=\tfrac12\log(d/b)$ and $a_1=\sqrt{bd}$, and the remaining pair $(B-b,A-d)$ recovers the second response. With only one interior center, suppose both true positions lie strictly inside their continuous calibration ranges and the windows have positive margins to all side and support boundaries. A small variation of $x_1$ is then allowed. Set $a_1=D(c)/\sinh(c-x_1)$ and recover $x_2,a_2$ from the two remaining positive moments. Strict ordering and positivity persist under small perturbations, so these three readings admit a family of solutions.

For bounded error write the four net readings as $g=Mq$, with $q=(b_1,d_1,b_2,d_2)$, $b_j=a_je^{-x_j}$ and $d_j=a_je^{x_j}$. In each row of $2\sinh h\,M$, the coefficient pair is $(e^{h+c},-e^{-h-c})$ for a source to the right of the center and $(-e^{c-h},e^{h-c})$ for one to its left. If the absolute reading errors are bounded by $\eta_i$, the componentwise error of $\widehat q=M^{-1}\widehat g$ is at most $|M^{-1}|\eta$, taking entrywise absolute values. Include [truncation and probability errors](#mirror-two-delay-neighbor-prime-resolution) and background subtraction in $\eta_i$. A center error of $J_i$ adds at most $J_i\coth h\sum_j a_j$, using a calibrated upper bound on total strength. If the resulting intervals $b\in[b_-,b_+]$, $d\in[d_-,d_+]$ have positive lower endpoints, the position lies between $\tfrac12\log(d_-/b_+)$ and $\tfrac12\log(d_+/b_-)$, and the strength between $\sqrt{b_-d_-}$ and $\sqrt{b_+d_+}$. If the position interval intersected with its prior range covers exactly one candidate prime-power logarithm, the discrete position is identified.

<a id="mirror-two-delay-unknown-prime-grid"></a>

**How can a row of windows locate both responses without knowing where the gap is?** `ARGUED` Sample the [two-response signal](#mirror-two-delay-unknown-prime-brackets) on an equally spaced grid $c_j=c_0+j\delta$. Cover the nodes adjacent to both candidate locations and take one extra sample at each end. Require that the intervals $[c_j-\delta,c_j+\delta]$ used for differencing contain no outer kernel edge $x_i\pm h$. Form
$$
 L_j=\frac{2\cosh\delta\,g(c_j)-g(c_j-\delta)-g(c_j+\delta)}{2\coth h}.
$$
On each smooth branch the hyperbolic sine obeys a three-point recurrence. Across the kernel center the two branches differ by $2\coth h\,\sinh|c-x_i|$, so each source contributes exactly $a_i\sinh((\delta-|x_i-c_j|)_+)$ to $L_j$. If the locations are more than $3\delta$ apart, at least one zero node separates the two nonzero clusters. A single nonzero node marks a source on that node. For a source lying inside a cell at $x=c_j+r$, the adjacent positive readings satisfy $(L,R)=(L_j,L_{j+1})=a(\sinh(\delta-r),\sinh r)$. Thus
$$
 V_\pm=\frac{L+e^{\pm\delta}R}{\sinh\delta}=a e^{\pm r},\qquad
 r=\tfrac12\log(V_+/V_-),\quad a=\sqrt{V_+V_-}.
$$

If every net reading has absolute error at most $e$, each $L_j$ has error at most $b=(1+\cosh\delta)\tanh h\,e$. If every positive node has true value greater than $2b$, a threshold of $b$ finds the clusters. Given the correct cell and $a\ge a_{\min}>0$, put $q=e^\delta(1+e^\delta)b/(a_{\min}\sinh\delta)<1$. Both $V_\pm$ have relative error at most $q$, giving a location error at most $-\log(1-q)$ and relative strength error at most $q$. Include the [finite-spectrum and probability errors](#mirror-two-delay-neighbor-prime-resolution) in $e$. A center error of $J$ contributes at most a further $J\coth h\sum_i a_i$ to the calibrated two-source signal, since the translated normalized kernel is $\coth h$-Lipschitz.

`CERT` Take $h=0.06$ and read from $3.41$ to $3.49$ with spacing $\delta=0.01$, subtracting other known terms. With the arithmetic strengths at $31,32$, the positive nodes are $3.43,3.44$ and $3.46,3.47$. The smallest exceeds $0.000522$. If calibration achieves $e\le10^{-6}$ for every net reading, then $b<1.20\cdot10^{-7}$ and the location error above is below $0.000199$ in log coordinates. This precision is a measurement requirement. A common unknown shift of the centers and both locations leaves the net readings identical. Absolute locations require an external delay calibration.

<a id="mirror-reunion-path-field-gradient"></a>

**If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?** `MODEL` Prescribe two moves $X,Y$ in a flat laboratory. They advance distances $a>0$ along the positive $x$ axis and $b>0$ along the positive $y$ axis, respectively. Each begins and ends at rest, with smooth acceleration and deceleration. Translate the same speed history to the next starting point. Each move uses only collinear velocities, so its Fermi–Walker frame returns to its original orientation at rest. Two words with the same counts of $X,Y$ reunite at the same spacetime event with equal accumulated proper time and aligned gyroscopes. [Reunion and frame transport](#mirror-smooth-reunion-velocity-triangle)

Add a passive phase probe for a prescribed static Abelian connection $\alpha$ with curvature $d\alpha=f(x)\,dx\wedge dy$. Assume the guide maintains the prescribed motion and the probe retains coherence. Start with $A_0=XY,\ B_0=YX$ and concatenate $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$, reading words from left to right. Write $L_m(f)$ for the difference of the integrals of $\alpha$ along $A_m,B_m$. Stokes' formula gives $L_0(f)=b\int_0^a f(x)\,dx$. At level $m$ the common spatial displacement is $(2^m a,2^m b)$. With $T_d f(x)=f(x+d)$, concatenation therefore gives $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$.

`ARGUED` The four-leg routes $XYYX$ and $YXXY$ have equal readings for every constant $f$. With the linear gradient $f(x)=B_0+gx$, their integral difference is exactly $-g a^2b$. In general each finite difference lowers polynomial degree by one. Thus $L_m$ vanishes on every polynomial of degree below $m$, and the first visible power gives

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

The instrument measures the phase modulo $2\pi$ after multiplication by the coupling. A calibrated gain in the small-phase range or continuous phase unwrapping during a gain scan can recover the signed integral difference. This specified probe tests which classes of fields give equal responses on two equal-clock routes.

<a id="mirror-reunion-gradient-finite-resolution"></a>

**With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?** In the [orthogonal concatenation](#mirror-reunion-path-field-gradient) fix the common spatial endpoint $(X,Y)$ and set $N=2^m,\ a=X/N,\ b=Y/N$. Each route makes $N$ horizontal and $N$ vertical moves. To specify the spatial resolution of the field, suppose $|f^{(m)}|\le M$ on $[0,X]$. In units of the full bounding rectangle's area the sharp bound is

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

<a id="mirror-monotone-path-moment-completeness"></a>

**Given the endpoint and the move count in each direction, which fields identify the whole route?** `MODEL` Allow all monotone words in the [orthogonal moves](#mirror-reunion-path-field-gradient), each with $n$ horizontal steps of width $a$ and $m$ vertical steps of height $b$, where $n\ge2$. Counting columns from zero, the path crosses column $j$ at height $b h_j$, with integers $0\le h_0\le\cdots\le h_{n-1}\le m$. These heights determine every turn. Choose the connection $\alpha=-yf(x)\,dx$ and take the path with all horizontal moves first as reference. The relative integral is

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` Apply the fields $f(x)=1,x,\ldots,x^{n-1}$. For the power $x^k$ the column integral is a degree-$k$ polynomial in $j$ with leading coefficient $a^{k+1}$. These polynomials form a basis, and evaluation on the $n$ distinct columns gives an invertible matrix. The unwrapped phase readings therefore recover every height.

If the highest measured degree is $n-2$, the vertical move budget determines whether all the readings can coincide on distinct paths. Their height difference must have the form $d_j=\lambda(-1)^j\binom{n-1}{j}$. This finite difference vector kills every lower degree, and the measurement matrix has a one-dimensional nullspace. A nonzero $\lambda=d_0$ is an integer. Append $d_{-1}=d_n=0$. The sum of positive increments cannot exceed the $m$ upward moves of a single path. Alternation gives this sum exactly as $\sum_j|d_j|=2^{n-1}|\lambda|$. Conversely assign the positive increments to the first path and the magnitudes of the negative increments to the second, adding any remaining common vertical moves after the final column. Thus an indistinguishable pair exists precisely when $m\ge2^{n-1}$. The next power $x^{n-1}$ gives an absolute integral difference $b|\lambda|a^n(n-1)!$. For example at $n=3,m=4$ the heights $(1,1,4)$ and $(0,3,3)$ have identical constant and linear field readings, while the quadratic field separates them by $2ba^3$.

<a id="mirror-reunion-zero-spectrum-field"></a>

**Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?** `MODEL` In the [fixed-endpoint field probe](#mirror-reunion-gradient-finite-resolution) make two concatenation exchanges. The four columns carry signs $+,-,-,+$. At calibrated $s>0$ prescribe the static curvature density $f(x)=M(sx/X)$, where $M(t)=\mathbb E\cos(\gamma t)$ is the normalized cosine reading of one centered zero preparation. Put $C(s)=L_2(f)/(XY)$ and $J(t)=\int_0^t M(v)\,dv$. Integration over the four columns gives

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` Write $r=x/X$ and use $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ for the four column signs $e(r)$. This kills $1,r$ and gives $\mathcal L(r^2)=1/64$. For any fixed, nonempty finite zero cutoff, $C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$. For the width-one full spectrum with the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) has nonanalytic term $\sinh(t)\log t/(2Z)$, where $Z$ is the normalizing mass. At $t=sr$ the term $sr\log s$ also cancels, leaving

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

The bracket is positive since $2^{16}>3^9$. For sufficiently small positive $s$ the full spectrum and each fixed finite cutoff therefore have opposite signs. The available range of $s$ depends on the cutoff. The full spectrum has a further identifiable feature at $s=\log2$. Only $J(s)$ reaches the first prime power there. Both $C$ and $C'$ are continuous, and the right limit minus the left limit of $C''$ is $1/(4Z\sqrt2)$. This signal uses the prescribed field profile and phase readout.

<a id="mirror-hexagram-path-concatenation-census"></a>

**Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?** `MODEL` Attach a fixed [§38.18 bilateral gate](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) to each move $X,Y$ of the [field-probe experiment](#mirror-reunion-path-field-gradient). Each gate acts by $q\mapsto u_s q u_t^{-1}$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ and the two sign triples are chosen independently from eight possibilities. This compares the rotor actions of selected gates. A priority-ordered divisibility program additionally requires input registers and eligibility rules. In operator product order set $P_0=XY,\ Q_0=YX$ and iterate $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$. Equality in the table means equality on every input.

| Exchange level | Single-side equal, opposite, other (64 pairs) | Bilateral equality on signed rotors (4096 pairs) | Bilateral equality on rays (4096 pairs) |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` The table admits an integer calculation. Enumerate the eight choices for each single-side factor. Store doubled coordinates $(r,v)=2u$ with a three-vector $v$, and use $((r w-v\cdot z),\,r z+w v+v\times z)/2$ for every multiplication. The output is again a doubled coordinate vector. For each pair start the iteration at $(u_su_t,u_tu_s)$. If the sign triples differ in zero or three positions the factors commute, giving $16$ pairs. For the $24$ pairs differing in one position the products are opposite at level $1$ and equal from level $2$. For the $24$ pairs differing in two positions the ordered products return to their initial values after four iterations, and neither sign gives equality at any of those four levels. Checking these four iterations verifies the counts for all levels. Bilateral equality on signed rotors requires the two sides to agree individually up to the same sign. On rays the signs are independent. These conditions give the last two columns.

For example choose $(1+i+j+k)/2$ and $(1+i-j-k)/2$ as the left factors of $X,Y$ and use the same right factor for both. At level $1$ the two left products are precisely the original second and first rotors, respectively. The identical right transport preserves their difference. As the level increases, every fixed low-degree static Abelian field reading can agree while the same pair of hexagram gates continues to distinguish the order.

<a id="mirror-hexagram-executable-prefixes"></a>

**When every step must pass an integer divisibility check, can the halt time reveal the order?** `MODEL` Read each [paired hexagram word](#mirror-hexagram-path-concatenation-census) in execution order, trying only its scheduled gate and recording the number of steps before the first failure. The words have the same counts of $X,Y$, and one begins with $XY$ while the other begins with $YX$ up to interchange of names. By the [coset criterion for integer gates](ch03-s04-s11-composable-smoothing-windows.md), inputs of even coordinate sum pass every step. On an odd-sum register a gate is executable precisely when its two trigrams are in the same coset modulo $Q_8$, and an accepted output still has odd coordinate sum. Exactly $32$ of the $64$ gates meet this condition.

`ARGUED` On odd-sum inputs, $1024$ of the $4096$ ordered gate pairs let both routes finish, and $1024$ halt both immediately. For the other $2048$, one route halts after one move and the other after zero. Among the $1024$ pairs that finish, compare endpoint transport. The two columns require equality on every odd-sum input, respectively as signed values and as real projective quaternion rays $[q]=\{q,-q\}$ at fixed norm.

| Exchange level | Equal signed outputs | Equal real projective outputs |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

To reproduce the count, separate the two one-side trigrams by the parity of their Hamming distance. Of the $32$ even-distance pairs, $8$ give equal products and $24$ a noncentral difference at every level. The odd-distance counts start the same, become $8$ equal and $24$ opposite at level $1$, and are all equal from level $2$. Executability of both gates requires the same distance parity on the two sides and the same coset for their initial trigrams. Within a distance class the latter condition retains exactly half the pairs: flipping every sign in both triples on one side interchanges the two cosets and preserves the indicated counts. At level $1$ this gives $(8^2+8^2+24^2)/2=352$ signed equalities. Testing integer basis vectors and $e_i+2e_j$ forces a consistent projective sign across odd-sum inputs. These results use specified gate schedules. Running a list that instead selects the first divisible instruction requires the actual priority list.

<a id="mirror-reunion-column-fourier-noise"></a>

**With measurement error, when is the recovered path still unique?** In the [column reconstruction experiment](#mirror-monotone-path-moment-completeness) take an odd number $n\ge3$ of horizontal steps and at least one vertical step. Apply the real and imaginary parts of $e^{2\pi i kx/(na)}$ as fields, with $|k|\le(n-1)/2$. Divide the signed phase integral by $-abn$ and combine the two readings into $Z_k$. Integration within each cell of width $a$ gives exactly

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` Divide out the known complex factor. For conjugate-symmetric frequency errors, Parseval's identity gives $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$. Raw frequency error $\|\Delta Z\|_2$ is thus amplified in root mean square height error by at most $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$. For unrestricted real height perturbations, an error supported on the highest frequency pair attains the bound.

The path heights are integers. In the calibrated frequency readings the Euclidean distance between distinct paths is therefore at least $1/\sqrt n$. This is attained by the all-zero height vector and the vector with a single unit in its last column. If the total reading error satisfies $\|\Delta H\|_2<1/(2\sqrt n)$, the nearest feasible path uniquely recovers the true order. At equality the midpoint of the displayed pair is consistent with both routes. The norm includes all $n$ frequencies, with negative frequencies supplied by conjugation. The phase integrals use calibrated unwrapped readings.
