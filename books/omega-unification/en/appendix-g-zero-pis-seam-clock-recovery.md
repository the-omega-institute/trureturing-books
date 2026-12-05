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

## The height gap under a finite speed ratio {#ou-zero-pis-native-turn-speed-band}

Let $\lambda=v_+/v_-$ and minimize the maximum height difference over traversals with the same total elapsed time and both speeds in $[v_-,v_+]$ almost everywhere. The common duration may be chosen in its feasible interval. Write this minimum as an infimum $D_\lambda$. The common-time range is nonempty for $\lambda\ge L_2/L_1$. Here $L_1=\alpha+\beta$ and $L_2=2\alpha+\beta$ are the matched angular lengths. For all 64 shallow pairs,
$$
 D_\lambda \ge \frac C2+\frac{0.19677}{\lambda},\qquad
 D_\lambda = \frac C2+\frac{\alpha m_*}{4\lambda}+O(\lambda^{-2})
 \quad \text{as }\lambda\to\infty,
$$
where the coefficient $\alpha m_*/4$ lies in $(0.24555,0.24557)$. The expansion holds uniformly even when the common duration is prescribed anywhere in $[L_2/v_+,L_1/v_-]$. The constants $B,C$ refer to the first and second trough depths. For every matched pair, if $D_\infty$ is the unrestricted reparametrization distance, then
$$
 D_\infty\le D_\lambda\le D_\infty+\frac{4L_2}{1+\lambda}.
$$
[Matched height traces](#ou-zero-pis-native-turn-height-order)

`CERT` In each shallow pair the angular-length height of the two-turn route agrees exactly with the one-turn height $f$ on $[0,L_1]$. The replay compares the leg cosines, centers, squared amplitudes, initial heights and signs of the sine coefficients in both cubic fields. The last leg of the common prefix contains its trough, so its final rise to height zero has the center $a_B$ and squared amplitude $b_B^2$ of the $B$ row. Write $G(y)$ for the angular position of height $y$ on that rise. Then
$$
 \frac{1}{G'(y)}=2\sqrt{b_B^2-(y-a_B)^2},\qquad
 m_0=\frac{1}{G'(0)},\qquad m_*=\frac{1}{G'(-C/2)} .
$$
After the common prefix the two-turn height descends from zero to $-C$, then rises to zero on the last leg. Its angular distance from the crest to the trough is $d=\alpha/2$. Equal endpoint heights and the unique interior minimum give this midpoint exactly. The replay also checks $a_B<-C$, $B>2C$, $\alpha m_0/4>0.19677$ and $C/2+(\alpha m_0/4)/(L_2/L_1)<C$.

### Lower bounds from the travel between crest and trough

Consider schedules with uniform error at most $D<C$. At the first trough of the two-turn trace the one-turn height is at most $-B+D$. At the later crest it is at least $-D$. Since $B>2C$, this forces the one-turn route onto its final rise by the crest time. Its heights at the crest and second trough times lie in the ordered interval $[-D,-C+D]$. The two-turn route needs at least $d/v_+$ to travel between these events, so the one-turn route advances by at least $d/\lambda$ in angle. Consequently
$$
 G(-C+D)-G(-D)\ge \frac{d}{\lambda}.
$$
Throughout $[-C,0]$ the rising angular derivative is at least $m_0$. Hence $D\ge C/2+m_0d/(2\lambda)$. The same lower bound holds if $D\ge C$ by the checked inequality at the least feasible ratio.

### An admissible common clock and the sharp first correction

For the upper bound valid for all pairs, start with the monotone angular correspondence attaining $D_\infty$ with pauses allowed. Parametrize it by the sum of the two angular progresses, scaled to $[0,1]$. Then $p_1(t)+p_2(t)=(L_1+L_2)t$, and each $p_i$ has derivative in $[0,L_1+L_2]$ almost everywhere. Also
$$
 |p_i(t)-L_i t|\le \frac{L_1L_2}{L_1+L_2}.
$$
For instance $p_1-L_1t\le \min\{L_1(1-t),L_2t\}$, and the opposite deviation has the same bound. Set $\varepsilon=(L_1+L_2)/(L_1(1+\lambda))$ and replace each progress by $(1-\varepsilon)p_i(t)+\varepsilon L_i t$. Its derivative lies in $[\varepsilon L_1,\lambda\varepsilon L_1]$ for both routes. Taking duration $\varepsilon L_1/v_-$ gives admissible speeds. Each height is $2$-Lipschitz in angular progress, so the total increase in the error is at most $4L_2/(1+\lambda)$.

For $\lambda\ge8$ let $D$ solve $G(-C+D)-G(-D)=d/\lambda$ in $(C/2,0.18)$. The left side is strictly increasing and at $D=0.18$ exceeds $d/8$, because $G'\ge1/(2b_B)$ and $(0.36-C)/(2b_B)>d/8$. Its derivative at $C/2$ is $2/m_*$. The solution is $C/2+m_*d/(2\lambda)+O(\lambda^{-2})$. It is a lower bound on the speed-constrained distance.

Construct the upper bound with the two-turn angular progress $b$ as parameter and write $\phi(b)$ for the one-turn angular progress. Follow the common prefix identically through its trough. On the rise up to the two-turn crest, map the height affinely from $[-B,0]$ to $[-B,-D]$, then apply $G$. If $b_B$ is the angular position of the prefix trough, this gives $\sin(\phi(b)-b_B)=\sqrt{1-D/B}\sin(b-b_B)$. On that segment the slope is at most one and is greater than $1/8$. The lower bound follows from $\sqrt{1-0.18/B}\cos(\tfrac12\arccos(a_B/b_B))>1/8$.

On the second descent set $\phi(b)=G(-D)+(b-L_1)/\lambda$. At its end $b_0=L_1+d$ this gives $G(-C+D)$. The height difference increases from $-D$ to $D$ between the two endpoints. On the remaining rise of the two-turn height $g(b)$, use
$$
 \psi(b)=G((1-D/C)g(b)),\qquad
 \phi(b)=\max\{\psi(b),G(-C+D)+(b-b_0)/\lambda\}.
$$
On this rise write $x=b-b_0\in[0,d]$. Then $g(b)=-C+2b_C\sin^2 x$, where $b_C=(2u+1)/4$. The function $\psi$ is convex because $d<\pi/4$ and $G$ is convex on $[-C,0]$. Using $G'\ge1/(2b_B)$, $\sin x\ge0.9x$ for $x\le0.6$, and $(1-0.18/C)(b_C/b_B)(0.9)^2>1/4$, one gets $\psi(b)-\psi(b_0)\ge x^2/4$. Since $d>1/2$, $\psi$ overtakes the straight line before the endpoint. Where it takes over, its slope is at least $1/\lambda$ by convexity. Its slope is at most $(1-D/C)2b_C/m_0\le b_C/m_0<1$. Hence $\phi'$ lies in $[1/\lambda,1]$ on the full route. The line raises progress by at most $\max_{x\ge0}(x/\lambda-x^2/4)=1/\lambda^2$, adding at most $2/\lambda^2$ to the height error. The unmodified correspondence $\psi$ has height error at most $D$. The replay checks the stated numerical inequalities.

Choose the common physical time density $dt/db$ between $1/v_+$ and $\phi'(b)/v_-$. Both speeds then lie in their band. The integrals of the two endpoint densities are $L_2/v_+$ and $L_1/v_-$. A fixed convex combination realizes any prescribed common duration in this interval with the same relative progress. Thus the optimum lies in $[D,D+2/\lambda^2]$ for $\lambda\ge8$, which gives the asserted first correction uniformly in the duration.

### Deep pairs attain the unrestricted distance at finite speed ratio

For the deep pairs put $D_{\mathrm d}=A-B>C/2$ and choose $0<\delta<\min(C/2,D_{\mathrm d}-C/2)$. Align the first descents by affine correspondence between their height intervals $[1,-A]$ and $[1,-B]$. This has error at most $D_{\mathrm d}$. On the rise from the first trough to the intermediate crest, use the affine height correspondence that takes the one-turn height from $-A$ to $-C/2-\delta$. The error again never exceeds $D_{\mathrm d}$. From that crest to the next occurrence of $-C/2+\delta$ on the final rise, advance the one-turn angular progress at a constant positive rate until its height is $-C/2+\delta$. Throughout this interval the height difference is at most $C/2+\delta<D_{\mathrm d}$. Match the final heights thereafter.

This relative angular progress has positive lower and finite upper bounds on its derivative almost everywhere. At the common initial height and at the aligned first minima, both height derivatives vanish linearly in their respective angular progresses. The local quadratic expansions give finite positive limits for the ratios of derivatives in the affine height alignments. The replay checks that the derivatives on each side of the intermediate join of a first descent, and at the endpoints of the final rising legs, are nonzero. All interior points of the other monotone portions have nonzero derivative. The linear angular alignment over the second excursion also has finite positive slope. Taking any finite speed ratio that contains these slopes and their reciprocals realizes the alignment with some common duration. Thus each deep pair has $D_\lambda=A-B$ for all sufficiently large finite $\lambda$ when the common duration may vary.

### The sharp speed ratio for a single timed height {#ou-zero-pis-native-turn-single-height}

Normalize the lower speed to one and the upper speed to $\lambda$. The two lengths are $L=\alpha+\beta$ and $R=L+\alpha$, with $r=R/L$. Both traversals share a measured duration $T\in[R/\lambda,L]$. A fixed sample fraction $f$ means the physical time $fT$. For any path of length $\ell$, the attainable angular positions at time $t$ form exactly
$$
 [\max(t,\ell-\lambda(T-t)),\ \min(\lambda t,\ell-(T-t))].
$$
The bounds follow by integrating the speed on either side of the sample. Every point in the interval is attained by using one constant speed on each side.

`CERT` At the fixed fraction $1379/2000$, the one-turn height is strictly below the two-turn height for all matched pairs and clocks exactly for
$$
 r\le\lambda<1+\frac{r-1}{1-1379/2000}=2.4504036999526573\ldots.
$$
Optimizing the fraction raises the sharp upper boundary to $\lambda_*=2.9094439903007143\ldots$. The fraction $f_*=(\lambda_*-r)/(\lambda_*-1)=0.7641458188232191\ldots$ works across the whole range $r\le\lambda<\lambda_*$. At $\lambda_*$ every fraction admits an equal-height shallow pair. [Matched height traces](#ou-zero-pis-native-turn-height-order)

The exact harmonic profiles at both phases reduce to $(F,F+G)$ and $(J,F+G)$, with 64 pairs each. Here $F$ is the shallow one-turn profile, $J$ the deep one-turn profile, and $G$ is the extra arc from zero to $-C$ and back. Addition here denotes concatenation. Write $H(s)=F(L-s)$ on the final rising branch of $F$, and $d(z)=H^{-1}(G(z))$ for $0\le z\le\alpha$. The function $H$ is decreasing on the relevant heights $[-C,0]$. It has $H''<0$ there, while $G''>0$, since their centers lie respectively below and above that interval. Implicit differentiation gives $d''=(G''-H''(d)(d')^2)/H'(d)<0$. The second derivatives are $H''=-4(H-a)<0$ and $G''=-4(G-c)>0$ for heights in $[-C,0]$, where $a$ and $c$ are the respective harmonic centers. For $N=d-(L+z)d'$, this gives $N'=-(L+z)d''>0$. The derivative of $(L+z)/d(z)$ is $N/d(z)^2$. The unique minimizer $z_*$ of
$$
 \kappa_*=\min_{0<z<\alpha}\frac{L+z}{d(z)}
$$
is the zero of $d-(L+z)d'$. This expression is strictly increasing and changes sign between zero and $\alpha$. It is already positive at the extra arc's trough, so $z_*<\alpha/2$. The speed boundary satisfies $\lambda_*(\lambda_*-r)=(r-1)\kappa_*$. The replay encloses $z_*$ and checks all harmonic and numerical constants.

For sufficiency, let $f$ range from $f_0=1379/2000$ to $f_*$ and use the boundary band $\lambda_f=1+(r-1)/(1-f)$. At time $fT$ let $x$ and $y$ be the one-turn and two-turn angular progresses. The interval formula yields
$$
 x\ge fL/r,\qquad y\ge fL,\qquad x<2.33,\qquad
 y-x\ge\alpha(1-T/L),\qquad y\le\frac{\lambda_f f}{1-f}(L-x).
$$
The coefficient in the last bound is at most $\kappa_*$. For $x\le1.5$ the replay verifies $F(x)<-0.688$ and $J(x)<-0.603$ on the admissible interval. If $y\le L$, then $F(y)\ge F(f_0 L)>-0.644$. For the deep path, $T\le1.5/f$ further gives $y\ge R-1.5(r-f_0)/f_0$ and $F(y)>-0.389$. If $y\ge L$, then $G\ge-C>-0.274$ suffices. For $x\ge1.5$, $J(x)<F(x)$ up to $2.33$ and $F$ is increasing to its endpoint. Thus when $y\le L$ the height order follows from $y\ge x$. In the extra arc, if $F(x)\ge-C$ and $y=L+z$, then $L-x\ge (L+z)/\kappa_*\ge d(z)$. This gives $F(x)\le G(z)$. Shrinking the band to $\lambda<\lambda_f$ makes the two progress bounds strict where equality could occur. This proves strict separation at $f_0$ and at $f_*$ in their claimed ranges.

For necessity, a shallow pair can use $T=L$ and both speeds equal to one up to $fL$. The one-turn path continues at one and the two-turn path finishes at speed $(r-f)/(1-f)$. The heights at the sample agree because the profiles have an identical prefix. This proves the boundary at $f_0$ and covers $f\le f_*$ at $\lambda_*$. For $z\in[z_*,\alpha)$ take equal-height points $x=L-d(z)$ and $y=L+z$. Use pre-sample time $y/\lambda_*$ and remaining time $\min(d(z),\alpha-z)$, each with constant speeds. The pre-sample speed ratio is below $1.67$ by the replay. Concavity of $d$ bounds its ratio to $\alpha-z$ between $0.52$ and $1.23$ on this range, so both post-sample speeds are admissible. The attained fraction is continuous in $z$, equals $f_*$ at $z_*$ and tends to one as $z\to\alpha$. These exact equal-height controls cover all remaining fractions and persist when the speed band is widened.
