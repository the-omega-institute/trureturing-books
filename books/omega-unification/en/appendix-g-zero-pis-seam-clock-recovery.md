# Recovering Clocks and Readouts at the Native Seam

## Recovering the overlap clock with unknown leg speeds {#ou-zero-pis-native-variable-speed-height}

A fixed Hopf height still determines the six overlap counts when the speed may change at every literal gate join. Assume a complete acute word at the actual seam or either of the two calibrated Hopf-matching phases. The round speed is constant within each leg and lies in $[v_+/2,v_+]$. Only $v_+$ is used by the decoder. Use normalized time $s=v_+(t-t_0)$ on the known complete interval $[0,S]$. Take height samples at the fixed times $0,h,2h,\ldots,\lfloor S/h\rfloor h$ with $0<h\le0.1$. If the height error at acquisition is at most $\epsilon$ and the normalized timestamp error is at most $\eta$, each sample is within $\mu=\epsilon+2\eta$ of its true height at the nominal time. This follows from the global $2$-Lipschitz bound and assumes every actual sample stays on the word.

### Five consecutive heights determine the local speed and type

On one leg let $p=v/v_+$ be its unknown normalized speed. Its height has the form
$$
 x(s)=a+b\cos(2ps+\beta),\qquad 0.112<b\le1.
$$
The interval catalogue encloses the pairs $(a,b^2)$ for all acute literal arcs. At each of the three phases their distance between different types in the maximum norm exceeds $0.0145$. All leg angles satisfy $0.4559<\theta_k<\pi/2$. The bounds use the actual arcs at the chosen phase. [Height signatures and the calibrated turn phases](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-height-signatures)

Put $\delta=2ph\in[h,2h]$, $c=\cos\delta$, and index five consecutive samples from $0$ to $4$. Their exact successive differences $d_0,\ldots,d_3$ satisfy $d_{j-1}+d_{j+1}=2c\,d_j$ for $j=1,2$. The two middle differences are sine values at phases separated by $\delta$, each with amplitude $2b\sin(\delta/2)$. For any $\phi$, $\sin^2\phi+\sin^2(\phi+\delta)\ge1-\cos\delta$. Therefore $\max(|d_1|,|d_2|)\ge2b\sin^2(\delta/2)>0.05h^2$.

Use the middle recorded difference of larger magnitude in the recurrence quotient, then clip the quotient into $[\cos(2h),\cos h]$ to obtain $\widehat c$. If $\mu\le h^2/2000$, the chosen recorded denominator difference has magnitude at least $0.049h^2$. The residual of the recorded recurrence evaluated at $c$ is at most $8\mu$. It follows that
$$
 |\widehat c-c|\le100\mu/h^2,\qquad
 \left|\widehat p-p\right|\le 100\mu/h^4,\qquad
 \widehat p=\frac{\arccos(\widehat c)}{2h}.
$$
Here the second bound follows from $\sin h\ge h/2$. With the middle three measured heights $y_-,y_0,y_+$, set
$$
 \widehat a=y_0+\frac{y_-+y_+-2y_0}{2(1-\widehat c)},\qquad
 \widehat U=y_0-\widehat a,\qquad
 \widehat V=\frac{y_+-y_-}{2\sin(\arccos\widehat c)}.
$$
Let $U,V$ denote the exact amplitude components from the same three heights and the true $c$. Since $1-\widehat c\ge h^2/3$ and $|U|,|V|\le1$, the center and in-phase errors are at most $310\mu/h^4$ and $311\mu/h^4$. For the quadrature error, the measured numerator contributes at most $2\mu/h$. The sine-denominator change contributes at most $400\mu/h^4$ by the speed bound and the Lipschitz bound for sine. Thus the amplitude-vector error is at most $510\mu/h^4$. If $\mu/h^4\le1/150000$, the squared-amplitude error is at most $2(510/150000)+(510/150000)^2<0.00725$, and the center error is smaller still. The nearest catalogue type is unique on every window contained within a leg.

### Finite reconstruction and the matched turns

The catalogue also has 44 distinct exact centers $a$, separated by more than $0.00049$ at each phase. As a function of the seam parameter, each center is a quotient of polynomials of degree at most six. Agreement at thirteen distinct rational arguments therefore identifies equal center functions by cross multiplication. The replay then checks separation of the resulting representatives at the actual parameters.

Choose $0<h\le0.1$ and $\mu\le h^4/1500000$. The center error is below $0.000245$, so the catalogue recovers the exact center. Use the recurrence
$$
 x_{j-1}+x_{j+1}-2a=2c(x_j-a)
$$
on the larger of the two adjacent centered heights in the five-point window. Their maximum absolute exact value is at least $b\sin(\delta/2)>0.055h$. The larger recorded value has magnitude at least $0.054h$, and the recurrence residual is at most $4\mu$. After clipping as before, the refined speed error is at most $38\mu/h^3\le h/150$. Thus one can take $h=(1500000\mu)^{1/4}$ whenever this is at most $0.1$.

Assign each grid point's estimate to the surrounding time cell of radius $h/2$, intersected with $[0,S]$. Assign an arbitrary type and speed in the calibrated range if a five-sample window is unavailable or fails to return a unique type or center. Assign the same default on any uncovered terminal strip. Every point farther than $5h/2$ from the endpoints and joins has a cell whose five-sample window lies entirely on its leg. The exceptional set has measure at most $5Nh$ for an $N$-leg word.

For type $k$ the true integral of $p/\theta_k$ over the legs of that type is its integer count $n_k$. Let $\widehat n_k$ be the corresponding finite sum with the estimated types and speeds. The integrands differ by at most $h/(150\theta_k)$ outside the exceptional set and by at most $1/\theta_k$ everywhere. Since $S\le\pi N$,
$$
 |\widehat n_k-n_k|\le\frac{5Nh+hS/150}{\theta_k}
                         \le\frac{5.03Nh}{\theta_k}.
$$
With any upper bound $B\ge N$, choose $h<\theta_{\min}/(10.06B)$ and the stated sampling accuracy. Rounding all six sums recovers the exact clock $-K\sum_k n_k\log c_k$. The estimate counts repeated types even if a boundary between them is invisible in the scalar height. At either matched phase the resulting clocks for the one-turn and two-turn words differ by $K\log\rho$ under the original matching hypotheses. They can therefore be fed into the fixed-cutoff phase comparison. The count bound uses piecewise-constant leg speeds in the specified range and a uniformly bounded running timestamp error. [Matched-turn Gaussian comparison](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-height-gaussian-comparison)

### The fourth-power local noise scale

From the common normalized start $(1+ti)/\sqrt{1+t^2}$, use literal addresses $0$ and $33$ in zero-based order. The two overlaps are $1/(1+t^2)$ and $t/(1+t^2)$. Their heights at normalized speed $p_j$ are $1-2A_j\sin^2(p_j s)$, where
$$
 A_1=\frac{1+t^2}{2+t^2},\qquad
 A_2=\frac{t^2(1+t^2)}{1+t^2+t^4}.
$$
At each of the three calibrated phases the exact ratio $A_1/A_2$ lies between $1$ and $4$. Hence the admissible speeds $p_1=\sqrt{A_2/A_1}$ and $p_2=1$ make the heights agree through cubic order at their common start. The coefficient of $s^4$ in the second height minus the first is $(2/3)A_2(1-p_1^2)>0$. On any sufficiently short window $[0,L]$, the two entire height traces differ by $O(L^4)$, so their midpoint trace can be reported for either type with error $O(L^4)$. Together with the five-height bound this gives the local discrimination scale $h^4$ up to constants for windows of length $4h$.

`CERT` The replay checks the numerical bounds for all 2304 acute arcs at each of the three phases and verifies the two short-window height identities symbolically. It also recovers two occurrences of every type on a finite noisy twelve-leg trace with a different speed on each leg, at each phase.

## Separating the matched turns without a speed calibration {#ou-zero-pis-native-turn-height-order}

At either registered phase with common fixed Hopf endpoints, the complete scalar height $x=i\cdot H_i(q)$ distinguishes the one-turn and two-turn routes under any strictly increasing reparametrization of time. Read the full route from its common registered start to the matching endpoint. The speed may vary along a leg. [Classification of the matched turns](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-height-gaussian-comparison)

`CERT` The exact calculation gives three positive depths $A,B,C$. Up to strictly monotone motion between the displayed values, every matched trace has one of the following forms.

| Route | Ordered heights at endpoints and local extrema |
| --- | --- |
| One turn | $1,-X,0$ with $X=A$ or $X=B$ |
| Two turns | $1,-B,0,-C,0$ |

At each phase there are 32 matched pairs with $X=A$ and 32 with $X=B$. The exact depths are $D=\sqrt{b^2}-a$ for each row in the next table, evaluated at the root $u\in(1/3,1/2)$ of $2u^3+u^2+2u-1=0$.

| Depth | Center $a$ | Squared amplitude $b^2$ | Enclosure |
| --- | --- | --- | --- |
| $A$ | $(2u^2-5u+1)/8$ | $(26u^2+19u+15)/32$ | $(0.9730,0.9731)$ |
| $B$ | $-(6u^2+u+2)/11$ | $(34-30u^2-16u)/121$ | $(0.7360,0.7361)$ |
| $C$ | $(2u^2+u)/4$ | $(4u^2+4u+1)/16$ | $(0.2732,0.2734)$ |

For the second phase the root is $(1-u)/(1+u)$. Substituting that expression into the second-phase centers and squared amplitudes and reducing by the cubic of $u$ gives the same rows. The replay independently enumerates the acute literal words and tests the right-turn and Hopf endpoint equations in the cubic fields. On each short leg the height is $a+U\cos(2\sigma)+V\sin(2\sigma)$ in angular length $\sigma$. A leg has angular length less than $\pi/2$, so it has at most one interior critical point. Exact endpoint derivative signs identify the interior extrema. Changes of monotone direction at the joins give the remaining extrema. The identified troughs are interior and have the values in the table. The intermediate crest on a two-turn trace has exactly height zero.

### Sharp separation under arbitrary increasing reparametrizations

For a continuous height trace $f$ on $[0,1]$, define the ordered excursion
$$
 P(f)=\max_{s\le t\le u}\min\{f(t)-f(s),\,f(t)-f(u)\}.
$$
This statistic is invariant under increasing time homeomorphisms. It is zero on the one-turn trace and equals $C$ on the two-turn trace. The first trough, middle crest and second trough attain $C$. Before the first trough an earlier value is at least the current value, and after the second trough a later value is at least the current value. Between the two troughs, either the later minimum is the current value or it is at least $-C$, while the current value is at most zero. Also $|P(f)-P(g)|\le 2\|f-g\|_\infty$. The minimum height is independently $1$-Lipschitz. These two functionals give a lower bound $\max\{|X-B|,C/2\}$ on the uniform distance between any parametrizations of the matched traces.

That bound is the infimum. Align the first descents by affine correspondence between their heights, from $1$ to the respective troughs. As the two-turn trace rises from $-B$ to its middle crest, advance the one-turn trace from $-X$ to $-C/2$ by an affine correspondence. Hold it at $-C/2$ while the two-turn trace completes its next descent and returns to $-C/2$. On the last rise let the heights coincide. Each step has error at most $\max\{|X-B|,C/2\}$. Inverting the strictly monotone portions of the one-turn trace gives a continuous nondecreasing surjection for its clock. Convex combination with the identity gives strictly increasing time homeomorphisms converging to it. Uniform continuity of the original trace gives the same infimum for these homeomorphisms. The 64 shallow pairs thus have distance $C/2$, about $0.13665$, and the 64 deep pairs have distance $A-B$, about $0.23691$.

### A finite measurement that uses only a running speed bound

For a finite sample record on the complete time interval, suppose the round speed is at most $v_+$, the height error at acquisition is at most $\epsilon$, the timestamp error at most $\eta$, and the nominal grid gap at most $d$. The fixed height is $2v_+$-Lipschitz. Choose the nearest grid index for each member of a true ordered triple. These indices are ordered and each nominal time is within $d/2$ of its target when the grid includes both endpoints. The sample value differs by at most $\mu=\epsilon+2v_+\eta+v_+d$. Taking the maximum over ordered sample triples gives a statistic within $2\mu$ of $P$. It can be computed from the prefix and suffix minima. When $\mu\le0.068$, compare this statistic to $0.1366$. One-turn records lie strictly below the threshold and two-turn records strictly above it. The matched routes still have overlap-clock difference $K\log\rho$. The excursion test reads the distinction from the scalar geometric observation, which can accompany the spectral comparison. [Spectral comparison of the recovered clocks](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-height-gaussian-comparison)

### The speed range needed for common elapsed time

Let $0<v_-\le v_+$ be the shared speed bounds. At both phases the multisets of leg overlaps are $\{u,\frac12-u\}$ and $\{u,u,\frac12-u\}$. The two arclengths are $L_1=\alpha+\beta$ and $L_2=2\alpha+\beta$, where $\alpha=\arccos u$ and $\beta=\arccos(\frac12-u)$. A path of length $L$ can attain each duration in $[L/v_+,L/v_-]$ by choosing a constant admissible speed. These are also the bounds for every varying speed in the band. Equal total elapsed time is therefore possible exactly when
$$
 \frac{v_+}{v_-}\ \ge\ \frac{2\alpha+\beta}{\alpha+\beta}
   \in(1.45035034,1.45035036).
$$
At equality the one-turn path must have speed $v_-$ almost everywhere and the two-turn path speed $v_+$ almost everywhere. The replay evaluates their heights at the common fraction $1379/2000$ of total elapsed time. The separation there exceeds $0.6430$ for every shallow pair and $0.9727$ for every deep pair.
