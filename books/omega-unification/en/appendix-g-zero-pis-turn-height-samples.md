# Scalar Height Observations of Matched Zero π S Turns

The worst-case number of scalar height observations needed to distinguish matched one-turn and two-turn routes grows linearly with the speed ratio $\lambda$. This holds when total duration is registered in advance and the sample times may depend on earlier exact observations. Normalize the minimum speed to one. The benchmark paths are the shallow one-turn profile $F$ of angular length $L$ and the two-turn profile $F$ followed by $G$ of length $R=L+\alpha$. The extra arc $G$ starts and ends at zero and has a single trough of depth $C$. [Matched traces and their ordered excursion](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-turn-height-order)

## A trace with a concealed extra excursion

Let $p$ be the backward distance from the shallow endpoint to height $-C/2$. Fix the common time $T=L/2$ and let the one-turn route run at speed two. Its final interval of duration $p/2$ has heights in $[-C/2,0]$. Put $W=\alpha+p$. Choose any open interval $(t_1,t_2)$ of length $W/\lambda$ inside this final interval.

Run the longer route at speed two through $t_1$, so its height agrees exactly with the shorter route by the identical angular prefix. By $t_2$ move to the point on the last rising branch of $G$ whose height is that of the shorter route at $t_2$. The required angular advance is at least $\alpha/2$ because the target lies beyond the tail's trough. It is at most $W$ because the initial position is at least $L-p$ and the final position is at most $R$. A constant speed in $[1,\lambda]$ therefore realizes this advance for $\lambda\ge8$.

After $t_2$, use the inverse of the last rising branch of $G$ to follow the one-turn height exactly. In this height range the resulting speed is $2F'/G'$ with derivatives in angular progress. The certified bounds put it between one and three. At $T$ both routes finish at zero. Consequently the one-turn run is fixed across the construction, and for each chosen interval a two-turn run disagrees with it only inside that interval.

## Sample lower and upper bounds

There are
$$
 K=\left\lfloor\frac{p\lambda}{2W}\right\rfloor
$$
disjoint open intervals of this length in the final interval, with $p/(2W)$ in $(0.06626,0.06627)$. Follow the sample decisions made on the fixed one-turn record. With fewer than $K$ observations at least one interval has no sample in its interior. The corresponding two-turn route produces the same observations, including their times and total duration. This proves the lower bound even for deterministic adaptive observation. For randomized observation, take equal prior weight on the one-turn run and the uniform distribution over the $K$ alternatives. With at most $N$ samples the average probability of error is at least $\max(0,1-N/K)/2$. This follows for each fixed random seed from the unvisited intervals on the one-turn record and hence also after averaging the seeds.

For the upper bound, use the ordered-excursion statistic of the height trace. The exact values are zero and $C$. At most $T\le L$ elapses, and the height has time Lipschitz constant $2\lambda$. With $n$ equal grid intervals, rounding a true ordered triple of times to its nearest grid points changes its heights by at most $\lambda L/n$. The computed statistic differs from its true value by at most $2\lambda L/n$. Thus $n>4\lambda L/C$ gives uniform separation at threshold $C/2$ using $n+1$ values. The replay bounds $4L/C$ by $38.52$ and checks the speeds in the concealed-excursion construction. With bounded height and timestamp error, the same upper bound argument applies whenever their combined height contribution plus $\lambda L/n$ is below $C/4$.

## Two fixed observation times through speed ratio 5.98

Write $P(s)=F(L-s)$ and $J_b(s)=J(L-s)$ for the shallow and deep one-turn heights at remaining angle $s$. On the last shallow leg, $P(s)=H(s)$. The two-turn backward height at remaining angle $e$ is $G(e)$ for $e\le\alpha$. It is $P(e-\alpha)$ on the common prefix. Sample with remaining times $U_1>U_2$ before the registered endpoint. The replay certifies these choices and the resulting strict maximum-coordinate separation $m$ of the two-height records.

| Speed ratio $\lambda$ | $U_1$ | $U_2$ | Short cutoff $S$ | Long cutoff $E$ | Separation $m$ |
| --- | --- | --- | --- | --- | --- |
| $5$ | $0.38$ | $0.29$ | $0.36$ | $0.90$ | $0.015$ |
| $5.5$ | $0.36$ | $0.26$ | $0.35$ | $0.95$ | $0.005$ |
| $5.9$ | $0.342$ | $0.241$ | $0.342$ | $0.93$ | $0.001$ |
| $5.98$ | $0.3394$ | $0.2379$ | $0.3394$ | $0.9168$ | $0.00015$ |

At the later reading, both remaining angles lie in $[U_2,\lambda U_2]$. Both short profiles are at most $H(U_2)$ by their endpoint values and single troughs. On the long prefix, $e\ge\alpha$ implies a height at least $H(\lambda U_2-\alpha)>H(U_2)+m$. Thus a later gap at most $m$ forces the long route onto the extra arc. The two short profiles are below $-C-m$ on $[S,\lambda U_2]$. Since the extra arc stays above $-C$, the short remaining angle is less than $S$. Also $G$ increases on $[\alpha/2,\alpha]$, and $G(E)>H(U_2)+m$. The long remaining angle is therefore less than $E$.

Going back to the first reading adds at most $D=\lambda(U_1-U_2)$ to either angle. On $[U_1,S+D]$ both short profiles are below $\min\{-C,H(E+D-\alpha)\}-m$, as certified at the endpoints. On $[U_1,E+D]$, the long height is at least $\min\{-C,H(E+D-\alpha)\}$ by the extra arc bound and the decrease of $H$ on the relevant prefix. The first gap then exceeds $m$. These two readings distinguish the routes when each reported height has error at most $m/2$, uniformly in the common duration.

## Faster clocks for the concealed excursions

On the common final height interval $[-0.99C,0]$ let $d$ be the backward angle on the short final rise and $e(d)$ the backward angle on the long final rise at the same height. Let $p_{99}$ be the short backward angle at $-0.99C$. The derivative $e'(d)$ is the ratio of the two positive angular height slopes. At common height $h$, each slope is $2\sqrt{b^2-(h-a)^2}$ with the corresponding center and amplitude. As $d$ increases, $h$ decreases. The short slope increases because its center is below $-C$. The tail slope decreases because its center is positive. Hence $e'$ increases, crossing one exactly once, at $d_0$. Write $\delta=d_0-e(d_0)$ and $\rho=1/e'(0)$. The replay gives $\delta\approx0.00787937$ and $\rho<1.223$.

Run the short route at speed one until the terminal segment with $d\le d_0$. There choose speed $1/e'(d)$. Its remaining physical time at angle $d$ is $e(d)$ for $d\le d_0$ and $d-\delta$ for $d\ge d_0$. Thus the common duration is $L-\delta$. The short speed lies in $[1,\rho]$. A long route following the tail at the same heights has speed $\max\{1,e'(d)\}$, which is at most $11.8$ on $[0,p_{99}]$. Both can follow the common prefix before the selected interval.

At backward angles $d_1>d_2$ at the two ends of a concealed interval, the long advance from the prefix to the equal-height tail is $\alpha+d_1-e(d_2)$. It exceeds the short advance. It is at most the short advance plus $\alpha+\delta$, because $d-e(d)$ is maximized at $d_0$. Hence a physical window of duration $(\alpha+\delta)/(\lambda-\rho)$ is sufficient for any position inside the useful terminal interval of duration $p_{99}-\delta$. For $\lambda\ge11.8$ this gives
$$
 K\ge \left\lfloor\frac{(p_{99}-\delta)(\lambda-\rho)}{\alpha+\delta}\right\rfloor ,
 \qquad \frac{p_{99}-\delta}{\alpha+\delta}>0.27512.
$$

The first concealed interval can start at launch. Only its exit lies on the terminal segment where the two profiles can track each other. At $\lambda=8.250111667$, take backward-angle endpoints $0,d_1=0.172443356119,d_2=0.335496881883$, and $L$. Use the same short route and total duration $L-\delta$. The two late intervals have durations $d_1-\delta$ and $d_2-d_1$, with required long advances $\alpha+d_1$ and $\alpha+d_2-e(d_1)$. The initial interval has duration $L-d_2$, and its long advance from launch to the equal-height tail is $R-e(d_2)$. The replay certifies each advance between its duration and $8.250111667$ times its duration. It also checks that tracking the short height from $d_2$ onward requires speed below $8.250111667$. This gives three alternatives to the same short run, each differing only inside one of three disjoint open intervals. Two observations leave at least one interval unvisited, even if the second time is chosen from the first reading. Thus two observations can fail at speed ratio $8.250111667$ or above. The prior with weight $1/2$ on the short run and $1/6$ on each of the three alternatives gives average error at least $1/6$ for any randomized two-reading rule.

### The optimal ratio for this three-window family

Keep the same one-turn clock, and allow the two intermediate backward angles to vary in $d_0<d_1<d_2<d_C=H^{-1}(-C)$. For a proposed speed ratio $k>1$, define
$$
 A_k=\frac{\alpha+k\delta}{k-1},\qquad
 B_k=\frac{\alpha+kA_k-e(A_k)}{k-1}.
$$
The latest window requires $d_1\ge A_k$. If $d_1=A_k$, the shortest backward-angle endpoint permitted by the middle window is $B_k$. Tail tracking requires $e'(d_2)\le k$.

The replay isolates a root $k_0\in(8.250111666,8.250111667)$ of $e'(B_k)-k$. Throughout that bracket $d_0<A_k<B_k<d_C=H^{-1}(-C)$, $e'(A_k)<k$, and $\alpha+A_k-e(A_k)>0$. Since $A_k'<0$,
$$
 B_k'=\frac{(k-e'(A_k))A_k'}{k-1}
       -\frac{\alpha+A_k-e(A_k)}{(k-1)^2}<0.
$$
The monotonicity of $e'$ makes $e'(B_k)-k$ strictly decreasing there. At the root, use $d_1=A_{k_0}$ and $d_2=B_{k_0}$. The two late window speeds and the largest tail tracking speed all equal $k_0$. The launch window speed is strictly between one and $k_0$, and the one-turn speed is at most $\rho<1.223$, as checked on the bracket.

Any construction in this family with speed bound $k\le k_0$ also satisfies the bounds at $k_0$. Its terminal window forces $d_1\ge A_{k_0}$, tail tracking forces $d_2\le B_{k_0}$, and the middle window forces $d_2\ge(\alpha+k_0d_1-e(d_1))/(k_0-1)$. The last expression is strictly increasing in $d_1$ from $A_{k_0}$ to the chosen $d_1$, because $e'(x)<e'(d_2)\le k_0$ on that interval. Consequently $d_2\ge B_{k_0}$, with equality forcing $d_1=A_{k_0}$. The latest window then needs speed $k_0$. This gives the minimum within the stated family.

#### Arbitrary clocks for the three-window construction

The same minimum holds with arbitrary measurable angular speeds for the short run and each of the three long alternatives, all in $[1,k]$. The three disjoint open windows can occur anywhere within the same registered duration. A deep short baseline has a trough strictly below the long profile's minimum, so all of its proposed concealed windows must contain that trough. It suffices to consider the shallow baseline.

For a long trace matching the short trace from launch, equality forces the same angular progress along the shallow prefix. The descending branch is injective, the common shallow trough is deeper than $-C$, and after it the shallow prefix rises strictly to zero. Thus the long run cannot exit its prefix during the matched initial segment. For a long trace matching on a terminal interval, its intermediate zero must already have occurred. Otherwise matching at that zero would place the short run at its interior descending zero, and the subsequent short trough could not be matched on $G$. Positive speed and equality then force the matching terminal segment onto the final rises of both traces.

Choose a cut between each successive pair of windows. The earlier and later cuts have short backward angles $d_2$ and $d_1$, respectively. The first long alternative tracks the tail from $d_2$ to the endpoint. If $\tau(d)$ is the short clock's remaining time, bi-Lipschitz angular progress and the speed bounds give, almost everywhere on that suffix,
$$
 \tau'(d)\le1,\qquad \tau'(d)\le e'(d),\qquad e'(d)\le k\tau'(d)\le k.
$$
The last bound and the divergence of $e'$ at $d_C$ imply $d_2<d_C$. Integrating the first two bounds gives $\tau(d)\le e(d)$ for $d\le d_0$ and $\tau(d)\le d-\delta$ for $d\ge d_0$.

For $k\le k_0$, the last alternative has advance $\alpha+d_1$ in time $\tau(d_1)\le d_1$. This gives $d_1\ge\alpha/(k_0-1)>d_0$, so $\alpha+d_1\le k_0(d_1-\delta)$ and $d_1\ge A_{k_0}$. The middle alternative must advance $\alpha+d_2-e(d_1)$ in time $\tau(d_2)-\tau(d_1)\le d_2-d_1$. The same monotone inequality as above gives $d_2\ge B_{k_0}$, while $e'(d_2)\le k_0$ gives $d_2\le B_{k_0}$. Equality forces $d_1=A_{k_0}$ and the last alternative needs mean speed $k_0$. The given clock attains this bound. At equality the saturated duration bounds determine the short clock’s derivative almost everywhere on $[0,B_{k_0}]$. The unrestricted two-reading threshold remains open.

## Two adaptive readings at speed ratio 6.02

Read at remaining time $0.33509$. Put $\eta=0.00005$ and let $h$ be the reported height. Use remaining time $0.23577$ for the second reading if $h<-C-\eta$, and use $0.12945$ otherwise. Both samples are admissible at every common duration. Each height report may have absolute error at most $\eta$.

Suppose a common pair of reports were possible from both turn counts. At either time the true heights would differ by at most $2\eta$. In the low branch, the later angles lie in $[0.23577,1.4193354]$. The earlier endpoint-comparison argument, with the certified cutoffs $S=0.3394$ and $E=0.92036$, puts the later short angle below $S$ and the later long angle below $E$. At the first reading they are consequently below $0.9373064$ and $1.5182664$, respectively. The low report forces the true long height below $-C$, which puts it in the prefix. Its height is then at least $H(1.5182664-\alpha)$. Both short profiles are bounded above by $H(0.33509)$ in the resulting first-reading interval. The difference exceeds $2\eta$.

In the high branch, the later long angle lies in $[0.12945,0.779289]$ and its height is at least $-C$. Thus the later short angle is below $0.3394$, so the first short angle is below $1.5773528$. The high report requires the first true short height to be at least $-C-2\eta$. The replay excludes the entire deep interval and all shallow first angles at or above $0.3394$. The minimum speed then puts the later shallow angle below $0.3394-(0.33509-0.12945)=0.13376$. Its height is at least $H(0.13376)$, which exceeds $\max\{G(0.12945),G(0.779289)\}+2\eta$. This contradicts the common later report. The comparisons use the certified endpoint values and the single trough on each profile.

## Two adaptive readings at speed ratio 6.25

The full first-height preimage gives a stronger rule. Sample at remaining time $u_1=0.3375$ and allow absolute error $\eta=0.00005$ in each report. At speed ratio $\lambda=6.25$, the following interval certificate distinguishes all 128 native matches for every registered common duration. The first time is feasible since $u_1<R/\lambda$. All second times lie in the grid $\{j/2000:55\le j\le669\}$ and are smaller than $u_1$.

Divide the possible first reports into 2000 bins of width $0.001$ covering $[-1,1]$. At a bin boundary either adjoining rule applies. For each of the three profiles separately, subdivide the first remaining-angle range $[u_1,\lambda u_1]$ with the mesh $1/4000$, clipped at its right endpoint. The exact native harmonic formula on each leg is
$$
 a+\sqrt{B^2+C_1^2}\cos(2p-\operatorname{atan2}(C_1,B)),
$$
where $p$ is forward progress on that leg and the leg height is $a+B\cos(2p)+C_1\sin(2p)$. Intersect each angular cell with every leg it meets and compute an outward-rounded interval for the height. The replay bounds the first true heights inside $(-0.9999,0.9999)$, so every report is covered. For a report bin $I$, keep the angular cells whose height intervals meet $I+[-\eta,\eta]$, and join consecutive retained cells. These unions enclose every compatible first angle. If one turn count has no remaining candidate angle, the first report suffices.

For a first-angle component $[a_1,b_1]$, any possible angle at second time $u_2<u_1$ must lie in
$$
 [u_2,\lambda u_2]\cap[a_1-\lambda(u_1-u_2),b_1-(u_1-u_2)].
$$
The first interval follows from reaching the endpoint on time. The second follows by applying the speed bounds between observations. Enclose the height image of each resulting interval by the same leg formula. The second observation time is the first grid time at which every one-turn height interval is at distance greater than $0.0004$ from every two-turn height interval. With the stated reading errors, expanding both sets by $\eta$ keeps them disjoint. Find the turn count by testing which set contains the second report.

The replay verifies that this rule terminates on every bin. In 1306 bins the first reading excludes at least one turn count. In the other 694 bins a certified second time exists. The interval construction uses the endpoint and speed constraints only, so it also covers every feasible registered duration.

## Two adaptive readings at speed ratio 6.3 with registered launch

The common registered duration provides a constraint from each endpoint. Let $S$ be $L$ or $R$, and use the remaining times $u_1>u_2>0$ and backward angles $d_1,d_2$. The exact attainable pairs for this route and duration $T$ satisfy
$$
 T-u_1\le S-d_1\le\lambda(T-u_1),\qquad
 u_1-u_2\le d_1-d_2\le\lambda(u_1-u_2),\qquad
 u_2\le d_2\le\lambda u_2 .
$$
These inequalities follow by integrating speed over the three consecutive intervals. Conversely, using the corresponding mean speed on each interval attains the pair. This applies when an interval crosses a native leg join, since the speed may vary within a leg.

For each duration cell $T\in[t_0,t_1]$, intersect the first-angle range with
$$
 [\max\{u_1,S-\lambda(t_1-u_1)\},\ \min\{\lambda u_1,S-(t_0-u_1)\}].
$$
Recompute the outward-rounded height image of each clipped angle cell. A retained first-angle component $[a_1,b_1]$ yields the following bound at the second reading, with $\Delta=u_1-u_2$.
$$
 \max\{u_2,a_1-\lambda\Delta,S-\lambda(t_1-u_2)\}
 \ \le d_2\le\
 \min\{\lambda u_2,b_1-\Delta,S-(t_0-u_2)\}.
$$
Intersect with every native leg that can contribute, enclose the height image, and require every cross-class pair of intervals to have separation above $0.0004$.

At $\lambda=6.3$, use the same first remaining time $u_1=0.3375$, first-height bins of width $0.001$, and angular mesh $1/4000$. Partition $[R/6.3,L]$ into 32 equal duration cells. The replay covers all 64,000 duration and first-report cells. In 49,433 cells the first report excludes at least one class. Each of the other 14,567 cells admits a second reading, using the grid $j/2000$ with the chosen indices from 259 through 447. Hence all 128 matched pairs are distinguished with absolute error at most $0.00005$ per height reading and exact registered sample times.

## Two adaptive readings at speed ratio 6.3501 with registered duration

At $\lambda=63501/10000$, two scalar height readings distinguish all 128 registered matched pairs with absolute error at most $1/20000$ per reading. After normalizing the speed lower bound to one, read first at remaining time $U=1673/5000$. This is after launch since $U<R/\lambda$. Partition $[R/\lambda,L]$ into 64 equal duration intervals. Partition the first reported height in $[-1,1]$ into bins of width $1/1000$, with the bin $[-0.274,-0.273]$ refined into twenty equal bins. The replay verifies that this range covers every noisy first report. At a shared bin or duration boundary either certified choice applies.

Use the same first and second angular constraints as at ratio 6.3. To enclose the first-angle preimage, split each leg's harmonic $a+B\cos(2d)+D\sin(2d)$ at the derivative zeros $d=(\operatorname{atan2}(D,B)+j\pi)/2$. Retain an outward interval strip around each zero if its height image meets the error-expanded report bin. Between the strips the harmonic is strictly monotone, so bisection with outward-rounded comparisons encloses the inverse image of the expanded bin. Include every leg meeting the angular range and intersect these preimages with the first-angle bound for the duration interval.

The table gives a second remaining time $j/20000$ with $1550\le j\le4429$ for each duration and report bin requiring another reading. The replay checks every selected time against the second-angle bound and computes full height enclosures on each leg. In 99,542 of the 129,216 duration and report cells the first reading already excludes one turn count. In each of the other 29,674 cells all pairs of compatible one-turn and two-turn second-height enclosures are separated by more than $0.0002$. That exceeds the sum $0.0001$ of the two height error bounds, so their error-expanded sets are disjoint. The class containing the second report gives the turn count. The replay checks the table with outward-rounded Arb intervals. The table's SHA-256 is 387b0e168e2949d9104e80b5891cea23d02bf0d9f52e24befd650f4480fe8fed.

The replay at speed ratio $794/125=6.352$ uses the same first time and report bands. Partition $[R/6.352,L]$ into 64 equal cells. Number the duration cells and report bands from zero. In duration cells 2 through 23, replace the second-time index 4429 by 4428 in band 605 and replace 2669 by 2670 in band 606. All other table entries are retained. Recomputing every angular enclosure certifies 99,542 first-only decisions and second-height separation exceeding $0.000101>2/20000$ in the remaining 29,674 cells. The revised table has SHA-256 f06dbbfcafbc22fe446bda32a316e77fab8714e5f859f425161be58cb79ed268. [Archived replay and timing tables](https://github.com/the-omega-institute/trureturing-experiments/tree/09dc4c510fb109e7af842d782d61ac28062dc79b/experiments/ch39-omega-research/replay/native-seam-two-height)

At speed ratio $6357/1000=6.357$, let the first reading depend on the registered duration. Partition $[R/6.357,L]$ into 64 equal cells using the same report bands. Use first remaining times $6600/20000$, $6684/20000$, and $6692/20000$ in zero-based cells 0 through 6, 7 through 23, and 24 through 63, respectively. The replay verifies all 129,216 cells of the new table. It certifies that 99,504 entries decide after one reading and that the other 29,712 give second-height enclosures more than $0.00011$ apart. The table has SHA-256 bd525f04bc5841cb8f4aced6c0cc9b9d2633e8c735c01b103bdd4463eb87705c. [Verified table and Arb replay](https://github.com/the-omega-institute/trureturing-experiments/tree/46e7f50cf962bd65737b9f4568f0d06fcbbdcbfd/experiments/ch39-omega-research/replay/native-seam-two-height)

A finer time grid raises the verified speed ratio to $6359/1000=6.359$. Keep the same 64-cell duration partition at the new ratio and the same height bands. Divide first- and second-time indices by 200000. Use first-time indices 66000, 66837, and 66920 in the same three groups of duration cells. The replay verifies all 129,216 combinations. It decides 99,506 after one reading, and the 29,710 remaining combinations have certified second-height separation greater than $0.00011$. The table has SHA-256 6cb476140218407c2b5825683af6821d0f3e971a38f56dfef9e9cb5682e86c28.

Refining three first-report bands raises the verified speed ratio to $159/25=6.36$. Divide each of $[-0.395,-0.394]$, $[-0.394,-0.393]$, and $[-0.2734,-0.27335]$ into ten equal bands, and keep the remaining bands. The same three groups of duration cells now use first-time indices 66000, 66824, and 66920 divided by 200000. The second-time indices have the same denominator. The replay checks all 130,944 duration–report combinations. It decides 99,632 with the first reading, and the 31,312 remaining combinations have second-height separation greater than $0.00011$. The table has SHA-256 e0342f303b7ffbff76e3f1405e523033d99836c32ef6eb726269b0523132093d. An independently verified archive uses a separate 2,265-band table at the same ratio. [Published Arb replay](https://github.com/the-omega-institute/trureturing-experiments/tree/a1a3b66c7052f21d1d5a53ff98763e5a9559f628/experiments/ch39-omega-research/replay/native-seam-two-height)

## A band of first sample times that fail at speed ratio 6.35

At the registered duration $T=21/25$ and speed ratio $\lambda=127/20$, a protocol whose first remaining time $U$ belongs to $[7/25,331/1000]$ can receive the exact height $-C$ on both paths. Whatever later sampling time it selects after that report, there are admissible continuations with another equal height. This restricts the first sample time at this duration.

On the shallow one-turn route take backward angle $d_C$ for the first report. On the two-turn route there are two available first angles with the same height. Backward angle $\alpha+d_C$ lies in the common prefix and backward angle $d=\alpha/2$ lies at the extra trough. All three first positions are feasible at the registered launch and finish times. The replay checks the speed bounds on both intervals on either side of the first sample.

For any proposed second remaining time $u\le U$, a route whose first backward angle was $b$ can take precisely the remaining angles
$$
\big[\max(u,b-\lambda(U-u)),\ \min(\lambda u,b-(U-u))\big].
$$
For $u\ge V=\alpha/(\lambda-1)$ use the long prefix branch and choose the short angle $s=\max(u,d_C-\lambda(U-u))$, with the long angle $\alpha+s$. The middle angular advances are equal. The remaining angular loads are feasible since $\alpha+s\le\lambda u$ follows from $u\ge V$ and $\lambda U\ge\alpha+d_C$. Thus both samples lie at equal heights on the common prefix.

For $0\le u\le V$, use the long trough branch and the equal-height backward tail map $e$, with $G(e(s))=H(s)$ for $0\le s\le d_C$. Take
$$
s=\max(u,e^{-1}(u)),\qquad \ell=e(s)=\max(e(u),u).
$$
The inverse is defined since $V<d$. The lower endpoints for the short and long intervals are both $u$ because $\lambda U\ge\alpha+d$. On the short branch, $s-u\le\max_{[0,d_C]}(s-e(s))<d_C-U$, and $s\le\lambda u$ because $(e^{-1})'\le v/w<\lambda$. The maximum lag is attained where $e'=1$ by strict increase of $e'$. On the long branch, $\ell\le d-U+u$ follows from $\max(V,e(V))<d-U$. Convexity and $e(0)=0$ give $e(u)/u\le e(V)/V<\lambda$ for $u>0$, so $\ell\le\lambda u$ as well. The reachable intervals contain these two matching angles. The two choices of long first position therefore cover every later query following the same initial report.

The remaining times below this band are covered by a pair that agrees on an entire final interval. Let $s_0$ be the point where $e'(s_0)=1$ and set $\delta=s_0-e(s_0)$. Start the common suffix at short angle $s_*=36/125$ and long angle $e(s_*)$. On this suffix use physical remaining time $\theta(s)=e(s)$ for $s\le s_0$ and $\theta(s)=s-\delta$ for $s\ge s_0$. The short speed is $1/e'(s)$ up to $s_0$ and one afterwards. The long speed is one up to $s_0$ and $e'(s)$ afterwards. The replay checks $e'(s_*)<\lambda$ and $\theta(s_*)=0.280120629791\ldots>7/25$. Before the common suffix, the paths use constant speeds to reach their two starting angles in time $T-\theta(s_*)$. Both speeds are in $[1,\lambda]$. Their heights agree throughout the suffix, so every first remaining time at most $0.331$ is covered by one of the two constructions.

## An early first-reading interval obstructed at speed ratio 6.36

Register total duration $T=21/25$ and speed ratio $k=159/25$. Every first remaining time $U\in[3343/10000,23459/50000]$ fails for the exact first report $h=-789/2000$. For each second remaining time $v\in[0,U]$, admissible clocks of this same total duration give the same second height.

On the shallow one-turn route let $x$ be the solution of $H(x)=h$ on its final leg nearest the endpoint. Let $z$ be the backward angle on its initial leg at the same height, and put $B=\alpha+x$. The two-turn route has height $h$ at $B$ on the common prefix. The replay checks $x<\beta<z<L$ and that all three first positions satisfy $U\le b\le kU$ and $T-U\le S-b\le k(T-U)$ for the corresponding length $S$. In particular the observer sees the same first report for both one-turn positions, so the adversary can use either continuation at the second query chosen from that report.

For $0\le v\le2/25$, use first positions $x,B$ and the equal-height tail map $e$ above. At the second query take $s=\max(v,e^{-1}(v))$ and $e(s)$. The lower reachable-angle endpoint is $v$ for both routes because $B-kU+(k-1)(2/25)<0$. The middle upper bounds follow from $\max(s-e(s))<x-U$ on the domain of $e$ and $\max(2/25,e(2/25))<B-U$. The final speed bounds follow from $(e^{-1})'\le v_G/w$ and $e(v)/v\le e(2/25)/(2/25)$, where $v_G,w$ are the positive sine coefficients of $G,H$. For $v\ge\alpha/(k-1)$ use the equal-height prefix pair $s=\max(v,x-k(U-v))$, $\alpha+s$. Here $x\ge U$ and $B\le kU$ give the middle and final speed bounds.

For $2/25\le v\le111/500$, partition the first-time interval and subdivide the second-time interval on each part. In a rectangle $U\in[u_0,u_1]$, $v\in[v_0,v_1]$, the common reachable angle interval for first position $b$ contains
$$
 [\max(v_1,b-k(u_0-v_1)),\ \min(kv_0,b-(u_1-v_0))].
$$
Clip this interval inward at the leg boundaries. Evaluate the heights at the endpoints and quarter points of each clipped leg. For each route, the least upper endpoint and the greatest lower endpoint of these evaluations delimit an inner attainable height interval by continuity. Arb checks that the long inner interval overlaps that of at least one of the two short positions in every rectangle. The 103 rectangles have strict overlap widths greater than $0.00001014587937$. The middle interval reaches above $\alpha/(k-1)$, so the three constructions cover all second queries.

## A near-finish first-reading interval obstructed at speed ratio 6.36

At registered duration $T=21/25$ and speed ratio $k=159/25$, every first remaining time $U\in[0,267/800]$ can be defeated by an exact common first height. For $3313/10000\le U\le267/800$, the common report is $h=-27327/100000$. This extends the excluded near-finish interval toward the first time $U=0.33412$ used by the verified strategy at this duration.

Use the short backward angles $x=H^{-1}(h)$ and $z$ on its last and first legs, respectively. The long path can use $B=\alpha+x$ on the shared prefix or $E=\alpha-e(x)$ on its extra arc. Indeed $G(\alpha-u)=G(u)$ and $G(e(x))=H(x)$. All four first positions fit the launch and finish speed bounds throughout the stated interval.

At a second remaining time $v\le1/50$, use first positions $x,E$ and take the second angles $s=\max(v,e^{-1}(v))$ and $e(s)$. Both lower reachable endpoints are $v$ because $x<E$ and $E-kU+(k-1)/50<0$. The inverse derivative bound $(e^{-1})'\le v_G/w$ gives $s-v\le(v_G/w-1)v<x-U$ and $s\le kv$. The long second angle fits the upper endpoints since $\max(1/50,e(1/50))<E-U$ and convexity gives $e(v)/v\le 50e(1/50)<k$ for $v>0$. At $v\ge\alpha/(k-1)$, use first positions $x,B$ and choose $s=\max(v,x-k(U-v))$, $\alpha+s$ as in the earlier common-prefix construction.

For $1/50\le v\le111/500$, use the inward reachable-angle intervals and the continuity argument from the early first-reading obstruction. Each of 3,427 checked rectangles admits a pair of first positions, one per route, with intersecting attainable second heights. Every certified overlap is wider than $6.67\times10^{-8}$. Since $111/500>\alpha/(k-1)$, the three cases cover every second query.

The final coincident suffix at ratio 6.35 is also feasible at 6.36. The trough construction at 6.36 applies from $U=7/25$ through $U=0.33133$, as checked by the same inequalities for the maximum lag, the reachability bounds, and the prefix cutoff. This overlaps the new interval.

For $0.45\le U\le T$, take a first report on the common prefix with short backward angle $x=\max(U+0.02,L-k(T-U))$ and long angle $B=x+\alpha$. Here $T+0.02<L$, so $T-U\le L-x\le k(T-U)$. The inequalities $0.45+0.02<k(0.45)-2\alpha$ and $L+2\alpha<kT$ give $x\le kU-2\alpha$. Thus the remaining-time bounds hold for both positions. After this report the same two positions serve all continuations. At $v\ge V=\alpha/(k-1)$, choose $s=\max(v,x-k(U-v))$ and $\alpha+s$ on the prefix. At $v\le V$, use $s=\max(v,e^{-1}(v))$ and $e(s)$ on the tails. Both lower endpoints are $v$ since $B-kU+(k-1)V\le0$. The short upper endpoints hold by the inverse derivative bound and $s-v\le\max(s-e(s))<0.02\le x-U$. The long upper endpoints hold by $e(V)<kV$ and $\max(V,e(V))<\alpha+0.02\le B-U$.

This construction overlaps the previously excluded $[0.3343,0.46918]$. At $T=0.84$, any two-reading strategy that succeeds at speed ratio $6.36$ must therefore make its first reading in $(0.33375,0.3343)$. The verified strategy uses $0.33412$. [Archived replay](https://github.com/the-omega-institute/trureturing-experiments/pull/903/files)

## A two-reading table at speed ratio 6.3601

At $\lambda=6.3601$, keep the 2,046 first-report bands and the three first-time indices of the $6.36$ table. Partition the new common duration range $[R/\lambda,L]$ into 64 equal cells. In zero-based duration cells 7 through 23 and first-report bands 611 through 613, replace second-time index 44220 with 44219. The time denominator is 200000.

The full interval replay checks all 130,944 duration and report cells. It certifies 99,632 first-only decisions. The other 31,312 cells have a minimum second-height separation above $0.0001105$, so the same height error $1/20000$ per reading is allowed for every one of the 128 matched pairs. The verified table has SHA-256 `39f8c20d2616da6ddf148724fa97793222a8bdce2d01df07cf85cabf74064bb3`. At $T=0.84$ the first time still leaves $0.33412$ before finish. [Public replay](https://github.com/the-omega-institute/trureturing-experiments/tree/7a59d3637a4087ba698ae44a8733781b4f098c16/experiments/ch39-omega-research/replay/native-seam-two-height)

## A refined two-reading table at speed ratio 6.3605

At $\lambda=6.3605$, partition the common duration range $[R/\lambda,L]$ into 64 equal cells. The first remaining-time indices on cells $0$–$6$, $7$–$21$, $22$–$23$, and $24$–$63$ are $66000,66821,66815,66920$, respectively, with denominator $200000$. Divide each of the zero-based first-report bands $605$ through $619$ of the preceding table into four equal parts. The resulting table has 2,091 report bands. Its entries specify the second remaining-time indices or a decision after the first report.

Outward-rounded replay covers all 133,824 duration and report cells across the 128 matched pairs. There are 99,902 first-only decisions. In the other 33,922 cells, every competing pair of feasible second-height images has separation greater than $0.00010197$, allowing absolute error $1/20000$ on each report. Table SHA-256 `559a873231c0c5659892f6f6748e0e9ea3a1e946df3c957de8c3a51262b03642`. [Archived 6.3605 timing table](https://github.com/the-omega-institute/trureturing-experiments/blob/29b41eab7be8343ef797571245dd5952ac18ab7a/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-turn-height-variable-first-6.3605-plan.json)

## A single Hopf reading at a registered terminal overlap

Give the detector a separate reference to the terminal spinor of each run and a signal that arms it on the final native minor arc. The reference supplies overlap with the current spinor. On that last arc the normalized remaining overlap clock is
$$
 \tau(d)=-\log\langle q,q_{\rm end}\rangle=-\log\cos d,
$$
where $d$ is the remaining round angle. The sign of a representative can also be removed by taking the absolute overlap, which equals $\cos d>0$ on the acute arc. The detector uses a threshold on this clock and asks for one height. Its time setting uses the terminal reference in addition to the height instrument.

Take the same target $\tau_0=-\log\cos1$ for all routes. If the detector supplies a continuous clock reading with error at most $0.1$ on the last arc, it reaches $\tau_0$. At arming the true clock is at least $-\log\cos\alpha>\tau_0+0.1$, and at the end it is zero. An externally set clock value within $0.1$ of the target gives the same guarantee. Any such height reading occurs at $0.93<d<1.06$, since $d=\arccos(e^{-\tau})$. This argument uses only forward traversal of the native path, the terminal reference, and the clock error bound.

The exact native profile reduction gives the shallow and deep one-turn routes and the extra arc on the two-turn route. Here $u$ is the root of $2u^3+u^2+2u-1=0$ in $(1/3,1/2)$, with $\alpha=\arccos u$ and $\beta=\arccos(1/2-u)>\alpha$. The three final legs have lengths $\beta,\alpha,\alpha$, respectively. Each backward height has the form $a(1-\cos2d)-w\sin2d$. For the shallow leg take $a=-(6u^2+u+2)/11$ and $w^2=(34-30u^2-16u)/121-a^2$. For the deep leg take
$$
 a=u^2/4-5u/8+1/8,\qquad
 w^2=(-u^2/4-11u/8-1/8)^2-3u^2/4+7u/8+1/8-a^2.
$$
The positive square roots follow from the positive forward terminal slopes. The two-turn height is $G(\alpha-d)=G(d)$ with $a=c=u(2u+1)/4$ and $w=b_C\sin\alpha$, $b_C=(2u+1)/4$. The interval replay covers $d\in[0.93,1.06]$ and bounds the shallow and deep heights above by $-0.69$ and $-0.87$, respectively. The two-turn height is above $-0.18$ throughout. The threshold $-0.435$ therefore separates every one of the 128 matched cases with height error at most $0.25$, even when the actual triggering angles differ between runs. The rule applies to forward traversals at arbitrary positive speed. [Native profile reduction](appendix-g-zero-pis-seam-clock-recovery.md#ou-zero-pis-native-turn-height-order)

For exact angular registration, the largest minimum absolute height gap on the common final-leg window $0\le d\le\alpha$ is $G(\alpha)-H(\alpha)>0.7348$, attained at $d=\alpha$. Indeed $G-H=A(1-\cos2d)-B\sin2d$, where $A$ and $B$ are the differences of the extra and shallow centers and positive sine coefficients, respectively. Both are positive. Its only interior stationary point is the minimum at $d=\tfrac12\arctan(B/A)$. The minimum's magnitude is smaller than the gap at $\alpha$, which is also smaller than the deep-route gap there. This proves maximality by comparing the shallow gap alone everywhere and both gaps at $\alpha$.

### Triggering from the common Hopf endpoint

The reference can be the common terminal Hopf point $N_e$. Let $N$ denote the current Hopf point and put $m=(1-\langle N,N_e\rangle)/2$. Along the final round leg $N$ rotates about a fixed unit axis $b$ by angle $2d$, so $m=v\sin^2d$, where $v=1-\langle b,N_e\rangle^2$. Here $m$ can be measured by a single scalar chord comparison to the common endpoint. The height axis $n$ is the one used in the native height profiles above. Write $s=1-\langle b,n\rangle^2$. The height has center $a=\langle b,n\rangle\langle b,N_e\rangle$ and squared amplitude $vs=a^2+w^2$. Hence $(1-v)(1-s)=a^2$ and $v+s=1+w^2$. Both possible radii $v$ are covered by the roots of
$$
 X^2-(1+w^2)X+a^2+w^2=0.
$$
Thus the trigger can use the height-profile formulas without knowing which of the two radii applies to an individual route.

Use a target $m=0.16$, with trigger error at most $0.01$. For each of the three final profiles and both possible radii, the final leg starts above $m=0.17$ and ends at zero. An armed continuous proxy with this error bound therefore crosses the target. On the trigger interval $m\in[0.15,0.17]$, substitute $d=\arcsin\sqrt{m/v}$. Outward rounding bounds the one-turn heights above by $-0.347$ and the two-turn heights below by $-0.252$. One height read with error at most $0.0475$ therefore suffices, with decision threshold $-0.2995$. The final-leg arming condition is still required in forward traversal. A reversed acquisition starting from the terminal point can use its first crossing, since it crosses before leaving the original final leg.

The projective log overlap is $\tau_{\rm H}=-\tfrac12\log(1-m)$. In fact the maximum absolute inner product of the two spinors after varying the terminal fiber phase is $\sqrt{1-m}$, by projecting the first spinor onto the real plane spanned by $q_e,q_e i$. The target $-\tfrac12\log(0.84)$ with absolute error $0.005$ keeps $m$ strictly between $0.15$ and $0.17$. The clock, trigger and height are thus defined directly from Hopf data.

### The first crossing during forward traversal

The same projective target can be used starting at launch. From a continuous chord report with absolute error at most $0.01$ in $m$, trigger on its first crossing of $0.16$. The first trigger can occur on an earlier leg, so classify its height using the following intervals.

| Route class | Certified intervals for the true trigger height |
| --- | --- |
| One turn | $[-0.755,-0.668]$, $[-0.376,-0.344]$, $[0.654,0.709]$ |
| Two turns | $[-0.625,-0.601]$, $[-0.254,-0.240]$ |

Every cross-class gap is at least $0.043$, so expanding each interval by $0.02$ still yields disjoint report sets. The rule uses one height read plus the continuous chord trigger from the common endpoint. Arbitrary positive speed gives the same ordering of angular positions.

For the replay, enumerate the literal matched words at both native phases. On each leg evaluate the height and the dot product with the final Hopf point by the rotation formula $N(s)=a_0+(N(0)-a_0)\cos(2s)+(b\times N(0))\sin(2s)$, where $a_0=b\langle b,N(0)\rangle$. Enclose these harmonics on 1,000 closed angular cells per leg, in traversal order. Retain every cell whose chord enclosure could meet $[0.15,0.17]$. Stop at the first cell certified wholly below $0.15$, since at that cell the reported chord is below $0.16$ and the launch report was above it. Continuity puts the first crossing in one of the retained cells before this stop. The replay encloses all 2,368 retained cells and verifies the table across all 128 pairs. A continuous projective log-overlap report with error $0.005$ gives the same first-crossing proof. At its target the true $m$ is in the same interval, and a true $m<0.15$ places the report below the target.

An independent replay sharpens the first-crossing height tolerance to $0.02378$. The one-turn bands tighten to $[-0.751596,-0.670439]$, $[-0.373444,-0.346846]$, and $[0.656886,0.706137]$. The two-turn bands tighten to $[-0.622865,-0.603072]$ and $[-0.251453,-0.242545]$. The cross-class gap exceeds $0.04757$. The same replay checks the common endpoint keys and their normalization exactly.

### Physical time at the trigger

Under angular speed bounds $[1,k]$, route length $S$, and total registered duration $T$, the exact compatible physical remaining times for a known remaining angle $d$ fill
$$
 \left[\max\!\left(\frac{d}{k},T-(S-d)\right),\
       \min\!\left(d,T-\frac{S-d}{k}\right)\right].
$$
These are the forward and remaining segment inequalities, solved for the remaining time. Each point in the interval is attained by taking constant speed on each side of the reading. At $d=1,T=0.84,k=6.3601$, this interval has width greater than $0.4262$ on either one-turn route and greater than $0.2398$ on the two-turn route. Thus even with the route class and exact overlap known, the physical time at this trigger has substantial ambiguity. The two-reading physical schedule requires timing information that resolves that ambiguity. The terminal-overlap rule instead uses one height after direct angular registration.

If either normalized log overlap is the register $h+gx$ used by the Gaussian spectral calibration, its target $\tau_*$ can be set through the estimated register at $x=(\tau_*-\widehat h)/\widehat g$ whenever $|x|\le1$ and the acquisition is on the final arc. Its setting error is bounded by $0.0723/z$, within both tolerances at $z\ge10^8$. The shared register in this application is log overlap. The speed may vary throughout the physical traversal. [Interval replays](https://github.com/the-omega-institute/trureturing-experiments/pull/906)

### Finite readings at unrestricted speed

Allow finitely many chronological or nonchronological queries of the chord and height, each with positive absolute report error $\epsilon_m,\epsilon_y$. With arbitrary positive speed, the minimax classification error is $1/2$ even at a known common duration $T$. Fix a matched pair and choose $0<a<\min(\epsilon_m,\epsilon_y/2,L/2)$. The routes share their launch and terminal Hopf vectors. For each route take constant speed on three successive intervals. Advance through angle $a$ before a middle time window, through the rest except $a$ within the window, and through the last $a$ afterward. A Hopf vector is $2$-Lipschitz in angle. Thus the chord and height are $1$- and $2$-Lipschitz, respectively, and the pair can report common exact launch or finish values outside the middle window.

Use a window of width $w<T/3$ with center uniform on $[T/3,2T/3]$. Fix the private seed of a policy using at most $n$ queries. The common endpoint reports generate a binary tree with at most $2^n-1$ query times. The first hit of the window, if any, must be at one of these times. The probability of any hit is at most $3w(2^n-1)/T$. The records agree outside the hit event. Equal priors on the two paths therefore give mean classification error at least $(1-3w(2^n-1)/T)/2$, also after averaging the seed. Let $w$ tend to zero. Uniform guessing gives the upper bound $1/2$.

### Linear sample order in a single chronological traversal

Normalize the angular speed range to $[1,k]$ and use chord and height errors at most $0.009$ and $0.018$. Uniformly over registered common durations, the worst-case chronological sample count is $\Theta(k)$ for any fixed target error below $1/2$.

Take a grid of step $\Delta\le0.001/k$. Linear interpolation of the chord reports gives a continuous proxy with error at most $0.009+k\Delta/2<0.01$. Indeed the interpolation error of the true endpoints at fraction $a$ of a step is at most $2a(1-a)k\Delta$. Detect the first interpolated crossing as soon as its right grid endpoint is sampled. That endpoint's height report differs from the true height at the crossing by at most $0.018+2k\Delta\le0.02$, so the first-crossing table applies. Since $T\le L$, there are at most $\lceil1000kL\rceil+1$ sampled times.

For the lower bound set $T=a$ in the shared-report construction, with $a$ satisfying the noise bounds above. Use $w=R/k$. For all sufficiently large $k$, both side durations lie in $[T/6,T]$, giving side speeds in $[1,6]$, and the middle speed $(S-2a)/w$ lies in $[1,k]$ for $S=L,R$. Any chronological query that first hits the window lies on the branch with all earlier reports equal to launch values. An earlier finish report would put the policy after the window. That single branch has at most $n$ query times, so the hit probability is at most $3nw/T$. Worst-case error at most $p<1/2$ requires $n\ge(1-2p)Tk/(3R)$.

### Logarithmic sample order for a repeatable timed trajectory

With access to the same timed trajectory in arbitrary query order, the sample count is $\Theta(\log k)$ under the same noise budgets and quantifiers. Keep the first-crossing height bands and add $[-0.560,-0.500]$ for one turn and $[-0.103,0.002]$ for two turns. The replay examines every leg and certifies all 6,096 cells whose chord could lie in $[0.15,0.17]$. The enlarged cross-class gaps are at least $0.041$, allowing height error $0.02$.

Bisect the physical time interval while keeping a reported chord above $0.16$ at its left endpoint and at most $0.16$ at its right. The known launch and finish values supply the initial endpoints. At final width at most $0.001/k$, the actual right endpoint chord is at most $0.169$ and at least $0.151-k(0.001/k)=0.15$. Its height gives the class by the enlarged table. This uses at most $\lceil\log_2(1000kT)\rceil$ chord readings and one height reading. The shared-report lower bound at $w=R/k$ uses the full binary tree and gives $n\ge\log_2(1+(1-2p)Tk/(3R))$ at the chosen duration $T=a$. [Verified replay of all crossings](https://github.com/the-omega-institute/trureturing-experiments/tree/bbf1932805843ac0ac6b6102ea2339e399a7120b/experiments/ch39-omega-research/replay/native-seam-two-height)

### Timing error across repeated traversals

Fix an unknown reference traversal of one of the matched routes, with registered duration $T$ and angular speed in $[1,k]$. On each repeat allow a separate increasing time change $\phi:[0,T]\to[0,T]$ fixing the endpoints and satisfying $|\phi(t)-t|\le\eta$. A query at nominal time $t$ reads the reference at $\phi(t)$. The reference chord $m$ is $k$-Lipschitz in time.

Suppose a certified chord window is $[c-r,c+r]\subset(0,1/2)$ and the associated height error is within its certified budget. Write $e$ for the additive chord error. To use just one height read on a separate repeat, assume $B=r-e-2k\eta>0$. Bisect on chord reports with threshold $b=c+B/2$, retaining a report at least $b$ at the left endpoint and at most $b$ at the right. The known launch and finish supply the initial bracket. Stop at nominal bracket width at most $B/k$ and take a height at its right endpoint. Its reference time differs from the left chord's reference time by at most $B/k+2\eta$, and from the right chord's by at most $2\eta$. Its true chord therefore belongs to
$$
 [b-e-B-2k\eta,\ b+e+2k\eta]
 =[c-r+B/2,\ c+r-B/2].
$$
The classifier uses the height at this point. The bound is $\lceil\log_2(kT/B)\rceil$ chord reads and one height read. For paired reads at each query, take $B=r-e-k\eta>0$ and $b=c+k\eta+B/2$. The right chord and height share a reference time, giving the same chord interval for the saved height at the right endpoint. The interval lies strictly inside $(0,1/2)$, so the final right endpoint is an actual sample.

The outward-rounded replay gives an additional window $[0.145,0.175]$ at height error $0.012$, checked on 8,560 cells for all 128 pairs. The one-turn height intervals are $[-0.762,-0.660]$, $[-0.572,-0.487]$, $[-0.382,-0.339]$, and $[0.642,0.719]$. The two-turn intervals are $[-0.629,-0.597]$, $[-0.254,-0.239]$, and $[-0.122,0.002]$. The smallest cross-class gap is $0.025$. With $e=0.009$ this window allows $k\eta<0.003$ for a separate height repeat and $k\eta<0.006$ for paired reads. If the signed Gaussian calibration supplies $\eta\le0.0723/z$ for the shared time register, $z>24.1k$ meets the separate-repeat criterion. A fixed margin in the ratio keeps the logarithmic order uniform.

### A lower bound for independently retimed repeats

For a model with one sampled time per repeat, the scale $1/k$ of the admissible drift is necessary. Fix a matched pair of lengths $L,R$, choose $0<a<\min(e,\epsilon_y/2,L/2)$, where $\epsilon_y>0$ is the height error, and set $T=a$. With $k$ sufficiently large, use the shared-report construction with middle interval of width $w=(R-2a)/k$ centered at $t_0\in[T/3,2T/3]$. The clocks before and after the interval traverse angles $a,a$, respectively. The middle part of each traversal has constant speed $(S-2a)/w$, for $S=L,R$. This belongs to $[1,k]$. The side speeds stay in $[1,k]$ also when the center is shifted by at most $w/2$. Each shifted traversal is related to its reference by the piecewise linear time change matching the two breaks and the endpoints. The maximum deviation of that change is the magnitude of the shift.

At a requested time $t\le t_0$, choose the later center $t_0+\min(\eta,w/2)$. At $t>t_0$ choose the earlier center $t_0-\min(\eta,w/2)$. Outside the central interval of width $(w-2\eta)_+$, the two route classes can share the same launch or finish report. If $\eta\ge w/2$, this gives identical transcripts for any number of queries and minimax error $1/2$. With $\eta<w/2$, choose $t_0$ uniformly on $[T/3,2T/3]$. For a fixed private seed, the first query capable of avoiding the shared reports must hit that central interval at a time from the binary tree of launch and finish reports. Its probability is at most $3(w-2\eta)(2^n-1)/T$ for $n$ queries. Thus worst-case error at most $p<1/2$ requires
$$
 n\ \ge\ \log_2\!\left(1+\frac{(1-2p)T}{3(w-2\eta)}\right).
$$
The lower bound also holds when both scalar channels are read at the requested time. It uses the ability to choose each repeat's time change separately.

### Coarse bracketing followed by one chronological repeat

Multiple samples on a final repeat allow a different guarantee. Suppose every actual repeat also has angular speed at most $k$, and $r>2e$. Call a paired sample usable if its chord report lies in $[c-r+e,c+r-e]$. The true chord is then in the certified window. A report outside this interval places the true chord strictly on the corresponding side of $c$, since $r>2e$.

Bisect at one time per repeat and stop as soon as a usable height is recorded. If none is recorded, the last left and right reports certify opposite sides of $c$ at their reference times. The reference trajectory must reach $c$ between these two reference times. Both are within $\eta$ of their nominal times, so some crossing is in $[t_L-\eta,t_R+\eta]\cap[0,T]$, even if the two actual times have reversed order. In the next repeat that same crossing occurs inside the padded interval $[t_L-2\eta,t_R+2\eta]\cap[0,T]$ because $\phi^{-1}$ also deviates by at most $\eta$.

Set $\Delta=(r-2e)/(2k)$, bisect to nominal width at most $\Delta$, then sample the padded interval chronologically with step at most $\Delta$, including its endpoints. Some sample is within $\Delta$ of the crossing. The true chord is then within $k\Delta$ of $c$ and the report is within $e+k\Delta<r-e$, so its height is usable. The total number of paired times is at most
$$
 \left\lceil\log_2(T/\Delta)\right\rceil+
 \left\lceil\min(T,4\eta+\Delta)/\Delta\right\rceil+1 .
$$
For fixed error budgets this is $O(\log k+\min\{kT,k\eta\})$ uniformly over the registered durations. The widened window with chord error $0.006$ and height error $0.012$ satisfies $r>2e$. Thus coarse bracketing can save samples even above the one-time-per-repeat obstruction. The final chronological repeat supplies the extra information.

### A spatial separation with the endpoints aligned

At either native matching phase, let $A$ and $B$ be the images on the unit Hopf sphere of a matched one-turn and two-turn path. Align their common launch and terminal vectors $N_s,N_e$. The Euclidean Hausdorff distance between the two images is at least $0.04$. The bound also applies after any spatial isometry of either route that fixes both endpoints. It is independent of the traversal clocks.

Use endpoint coordinates $y(N)=\langle N,N_s\rangle$ and $m(N)=(1-\langle N,N_e\rangle)/2$. On the entire chord window $[0.14,0.18]$, the interval replay gives the following height bounds.

| Route | At any point in the window | At a witness with $m=0.16$ |
| --- | --- | --- |
| One turn | $[-0.771,-0.649]$, $[-0.584,-0.472]$, $[-0.388,-0.332]$, $[0.628,0.730]$ | $[-0.736,-0.687]$, $[-0.535,-0.528]$, $[-0.363,-0.358]$, $[0.679,0.686]$ |
| Two turns | $[-0.633,-0.591]$, $[-0.257,-0.236]$, $[-0.140,0.002]$ | $[-0.251,-0.052]$ |

The witness exists on every one-turn path since the launch has $m>0.16$ and the finish has $m=0$. For the two-turn witness use a crossing on the last leg, whose start also has $m>0.16$. The replay checks 11,024 window cells and 128 witness cells. Each witness band has distance greater than $0.04$ from every opposite-class height band in the window.

Compare either witness with an arbitrary point on the opposite path. Within the window the height difference bounds the Euclidean distance from below by more than $0.04$. Outside the window the change in $m$ has absolute value greater than $0.02$, so the component along $N_e$ differs by more than $0.04$. This gives a directed bound for each path, and hence the Hausdorff bound. Both coordinates are defined by the endpoints, so they survive a change of spatial frame that aligns the ordered endpoints. This separates the two native classes at the level of their unparametrized Hopf images.

If a spatial alignment places each ordered endpoint within Euclidean error $\delta$ of its counterpart, the same argument gives a Hausdorff lower bound $\max(0,0.04-\delta)$. In either comparison, replacing the corresponding endpoint axis by the common axis changes its dot product with a unit point by at most $\delta$.

### A narrow bound on the minimum whole-arc separation

The minimum Euclidean Hausdorff distance over the 128 matched pairs and both endpoint-preserving alignments lies in $(0.8117,0.812)$. The launch and terminal Hopf vectors are perpendicular. An orthogonal map fixing both is either the identity or the reflection in their plane. For the lower bound, the replay chooses a witness on the two-turn path for each alignment and bounds its distance to the entire one-turn path.

Along a one-turn leg write $N(s)=a+b\cos(2s)+c\sin(2s)$, where $a,b,c$ are the vector coefficients from the rotation formula. For a two-turn witness $W$, squared chord distance is $2-2\langle W,N(s)\rangle$. The replay uses a finite list of angles at eighth-fractions of the two-turn legs. For each alignment it verifies that at least one witness has
$$
 \langle W,a\rangle+\langle W,b\rangle\cos(2s)+
       \langle W,c\rangle\sin(2s) < 1-\frac{0.8117^2}{2}
$$
throughout both one-turn legs. On each leg the replay uses either the full-circle harmonic amplitude bound or a subdivision into closed outward-rounded angle intervals. Reflection acts on $W$ before this calculation. Thus the two-turn image contains a point at distance greater than $0.8117$ from the one-turn image in all 256 pair-and-alignment cases.

For the upper bound the replay exhibits a pair at the phase $2u^3+u^2+2u-1=0$ using the identity alignment. In each direction it covers the entire source path by balls of radius $0.812$ centered at actual points of the target. Candidate centers lie at fractions $j/96$ of target legs. Each accepted source cell has dot product with its chosen center strictly above $1-0.812^2/2$ on the entire cell. This supplies an outward-rounded upper certificate in both directions.

When each ordered endpoint is aligned within Euclidean error $\delta$, the lower bound becomes $\max(0,0.8117-\sqrt6\,\delta)$. In the orthonormal frame given by the two endpoints and their cross product, an approximate alignment differs from the exact alignment of the same orientation by column norms at most $\delta,\delta,2\delta$. The third bound follows by expanding the difference of the cross products. Its operator norm is at most the Frobenius bound $\sqrt6\,\delta$, which bounds the motion of each unit vector. [Joint replay archive](https://github.com/the-omega-institute/trureturing-experiments/pull/912)

### Exact minimum in the endpoint frame

Let $u$ be the root of $2u^3+u^2+2u-1=0$ in $(1/3,1/2)$. Over all 128 native matched pairs and both endpoint-preserving alignments, the minimum Euclidean Hausdorff distance is
$$
 D=\sqrt{\,2+u^2+\frac{u}{2}-\frac{\sqrt{17-8u-20u^2}}{2}\,}
  =0.8117678744056049914\ldots .
$$
Exactly 32 pair-and-alignment cases attain it, all with identity alignment and 16 at each phase. The other 224 have distance greater than $0.82$.

The replay first checks a strict whole-arc witness for the 224 cases. For each remaining pair, let $W$ be the Hopf vector at the last junction of the two-turn route and write $N(s)=a+b\cos(2s)+c\sin(2s)$ on the final one-turn leg. Its scalar product with $W$ has constant $A=\langle W,a\rangle$ and amplitude $\rho=\sqrt{\langle W,b\rangle^2+\langle W,c\rangle^2}$. These quantities are computed from the scalar products with the rotation axis. If $v$ is the raw axis and $P$ is the starting Hopf vector of the leg, then
$$
 A=\frac{(v\cdot P)(v\cdot W)}{v\cdot v},\qquad
 \rho^2=\left(1-\frac{(v\cdot P)^2}{v\cdot v}\right)
        \left(1-\frac{(v\cdot W)^2}{v\cdot v}\right).
$$
Reduction in the cubic phase field gives $A=-u^2/2-u/4$ and $\rho^2=(17-8u-20u^2)/16$. At the second phase $t^3+2t-1=0$, the substitution $u=(1-t)/(1+t)$ gives the same root of the first cubic. The replay checks both reductions exactly.

The maximum $A+\rho$ is attained inside the final one-turn leg. The replay brackets the maximizing angle using the sine and cosine coefficients and bounds the other one-turn leg strictly below $A+\rho$. Thus $W$ is at distance exactly $D$ from the one-turn image.

For the reverse inequality take the maximizing point $P_*$ on the final one-turn leg. Its scalar product with the two-turn path decreases toward $W$ on the last sixteenth of the preceding leg and increases away from $W$ on the first sixteenth of the final leg. Outward interval bounds verify both derivative signs. On these portions, the distance to $P_*$ is at most $D$. The remaining two-turn portions are covered by balls of radius $D$ centered on the one-turn curve. The entire one-turn curve is also covered by balls of that radius centered on the two-turn curve. The replay certifies each cover on closed angular intervals by bounding the scalar product with a chosen target point. This proves equality for each of the 32 cases.

### Separation without endpoint alignment

For each of the 128 native matched pairs, the directed distance from the two-turn Hopf image to an arbitrary affine image of the one-turn Hopf path is greater than $0.05573$. Here directed distance means the supremum, over the two-turn points, of their distance to the other image. The bound applies to all rotations, reflections and translations, including those that move either endpoint.

A one-turn path has two Hopf circle arcs. An affine image of it lies in a union of at most two affine planes in $\mathbb R^3$, with lower-dimensional images included. On each of the three two-turn arcs use the five fractions $0,1/5,2/5,3/5,4/5$ of its own angular sweep, and add the final endpoint. This gives 16 samples. If each sample is within $\varepsilon$ of the union of two planes, assign it to one of the planes within that distance. In each group the projection range normal to its assigned plane is at most $2\varepsilon$.

For four samples let $K$ be their tetrahedron. Its minimum projection width equals the radius of the largest ball centered at the origin in $K-K$. It is attained on a facet normal of $K-K$. A supporting face of $K-K$ is the difference of the two opposite supporting faces of $K$. A two-dimensional supporting face therefore has a normal among the four face normals of $K$ or the three cross products of opposite edges. For each of these seven unnormalized axes the projection range equals the absolute scalar triple product of three edges from a common vertex. The minimum width is that determinant divided by the largest of the seven axis lengths. A coplanar quartet contributes the lower bound zero.

For each group take the largest verified tetrahedron half width contained in it, with zero for groups of fewer than four points. For each partition of the 16 samples take the larger bound of its two groups. The replay evaluates the minimum over partitions, fixing the first point's label to eliminate label exchange. Its smallest lower bound over the 16 distinct two-turn routes is greater than $0.05573$. Thus at least one sample is farther than $0.05573$ from any union of two affine planes. The samples use the native quaternion great-circle interpolation and Arb bounds rounded outwards. [Archived spatial replays](https://github.com/the-omega-institute/trureturing-experiments/pull/921)

### What a linear observation can hide

Every native matched pair remains separated after orthographic observation in two dimensions. The viewing directions and the orthonormal bases on the two sensors can even be chosen independently, with the sphere center as their common origin. The directed distance from the projected two-turn image to the projected one-turn image is greater than $4.88\times10^{-6}$. For a common rank-two linear observation, multiply this lower bound by its smaller nonzero singular value. The native scalar height observation gives exactly the same unparametrized interval for 64 of the 128 pairs.

An orthographic sensor can be written as a spatial orthogonal map followed by projection $P$ to a fixed plane. Work in those rotated coordinates and let $R$ reflect across that plane. For any $x,y$ on the unit sphere, with $d=\|Px-Py\|$,
$$
\min\{\|x-y\|^2,\|x-Ry\|^2\}
=d^2+\left(\sqrt{1-\|Px\|^2}-\sqrt{1-\|Py\|^2}\right)^2
\le d^2+2d.
$$
The last inequality follows from $(\sqrt a-\sqrt b)^2\le |a-b|$. Thus a projected error at most $d$ lifts to spatial error at most $E=\sqrt{d^2+2d}$ from one of the two one-turn circles or one of their reflections.

Write a circle's plane as $n\cdot x=h$ with unit normal $n$. Its absolute latitude $|h|$ is invariant under all these orthogonal maps. For every matched pair at least one two-turn arc has an absolute latitude separated from both one-turn latitudes by a gap $g>0.148$. On that arc take nine equally spaced samples. If all nine have projected error at most $d$, at least three are within $E$ of the same one of the four lifted planes.

Let $r$ be the radius of the selected arc and $\ell$ the round quaternion angle of its leg. Its Hopf sweep is $2\ell<\pi$. Any three of the nine samples form a triangle of minimum width at least $2w$, with $w=r\sin^2(\ell/8)$. The longest chord connects the first and last of the three points. The altitude to this chord is $2r\sin(a/2)\sin(b/2)$ for the adjacent angular gaps $a,b$, both at least $\ell/4$. The shortest altitude equals the minimum projection width. The three samples in a strip of width $2E$ force the angle $\theta\in[0,\pi/2]$ between the two unoriented plane normals to satisfy $w\sin\theta\le E$. Orient the normals to have nonnegative dot product. Their difference has norm at most $\sqrt2\sin\theta$. The plane equations at a sample now give $g\le E+\sqrt2 E/w$. The replay bounds $gw/(w+\sqrt2)$ from below for each pair and substitutes this lower bound for $E=\sqrt{d^2+2d}$. The resulting uniform bound on $d$ exceeds $4.88\times10^{-6}$. A common rank-two observation factors through an orthogonal projection on the orthogonal complement of its kernel, with the remaining linear factor bounded below by the smaller nonzero singular value.

A sharper latitude estimate improves the directed separation to $0.0000102247$. Write a sample as $x=hn+rv$, with $v$ perpendicular to $n$ and both $n,v$ unit, choosing the sign of $n$ so that $h\ge0$. Orient the strip normal to make angle $\theta\in[0,\pi/2]$ with $n$. Its dot product with $x$ differs from $h$ by at most $h(1-\cos\theta)+r\sin\theta$. Consequently, for $E<w$ the latitude gap obeys
$$
g\le E+h\left(1-\sqrt{1-(E/w)^2}\right)+rE/w .
$$
At projected distance $0.0000102247$, the independent Arb replay finds one witness leg per pair with $E<w$ and the right side strictly smaller than $g$. The smallest strict margin exceeds $2.09\times10^{-7}$. [Improved latitude replay](https://github.com/the-omega-institute/trureturing-experiments/pull/938)

For the scalar height, both paths start at height one and lie on the sphere, so their maxima are one. Their images are intervals by continuity. For each route the minima on the second leg occur at its interior minimizing phase, and the other legs stay strictly above. The replay checks these phase and full-arc inequalities with outward intervals. It reduces the constant and the squared amplitude of each active harmonic in its cubic phase field. Exactly 64 pairs have equal active invariants and therefore equal minima. The remaining 64 have disjoint minimum enclosures.

The infimum of the uniform height discrepancy over increasing retimings is also explicit. Write $m_1$ and $m_2$ for the one-turn and two-turn global minima and $b<0$ for the last local minimum of the two-turn trace. The derivative signs give the ordered turning heights $(1,m_1,0)$ and $(1,m_2,0,b,0)$, with strict monotonicity between consecutive entries. Every retiming has error at least $|m_1-m_2|$ by comparing ranges. At the three consecutive two-turn heights $m_2,0,b$, the middle value of the retimed one-turn trace is bounded above by the maximum of its two neighboring values. An error bound $e$ therefore obeys $-e\le b+e$, or $e\ge -b/2$.

For the matching upper bound interpolate linearly in height from the two-turn initial descent $1$ to $m_2$ onto the one-turn descent $1$ to $m_1$. On the next ascent match the heights linearly from $m_2$ to $b/2$ onto $m_1$ to $b/2$. Both minima are strictly below $b/2$. Hold the one-turn height at $b/2$ until the final two-turn ascent reaches that value. Then match heights exactly up to zero. This is a continuous nondecreasing retiming with error at most $\max(|m_1-m_2|,-b/2)$. On normalized time $[0,1]$, convex combinations of this retiming with an arbitrarily small positive multiple of the identity give increasing homeomorphisms converging uniformly. Thus the infimum is exactly the same maximum.

In terms of the cubic root $u$ from the endpoint-frame computation, the replay gives
$$
 m_2=-\frac{6u^2+u+2+\sqrt{34-16u-30u^2}}{11},\qquad b=\frac{2u^2-u-1}{4}.
$$
For the 64 pairs with equal ranges the error is $(1+u-2u^2)/8$, in $(0.13665058,0.13665060)$. For the other 64, $m_1=(2u^2-5u+1)/8-\sqrt{(26u^2+19u+15)/32}$, and the error $m_2-m_1$ lies in $(0.23691490,0.23691494)$.

The ordered-excursion test in “Sample lower and upper bounds” also works with a bound on the sampling gaps and no registered total duration. Sample chronologically over the complete route, including both endpoints, with consecutive sampling gaps at most $\tau$ and absolute height error at most $\eta$. Let the speed in round quaternion angle be at most $k$. The Hopf image has speed at most $2k$, so each exact turning height has a sample within value error $k\tau+\eta$. The three turning times at heights $m_2,0,b$ are separated by at least $-b/(2k)$, so their nearest sample times are in order when $2k\tau<-b$. Choose two turns if some chronologically ordered triple of reports $y_i,y_j,y_l$ satisfies $y_j-\max(y_i,y_l)>2\eta$. The one-turn trace permits no such triple. The two-turn trace produces one whenever $2k\tau+4\eta<-b$. For example, $k\tau\le0.10$ and $\eta\le0.018$ suffice across all pairs. [Cubic phase and interval replay](https://github.com/the-omega-institute/trureturing-experiments/pull/927)

### The common continuous height quotient

Let $m_*<m_2<b<0$, where $m_*$ is the lower of the two possible one-turn minima. Consider a single continuous calibration $F:[m_*,1]\to M$ into a metric space, used for both turns and all matched pairs. After applying $F$, the infimum of the uniform trace discrepancy over increasing retimings is zero for all 128 pairs if and only if $F$ is constant on each of $[m_*,m_2]$ and $[b,0]$.

To prove necessity, for any two disjoint closed observation sets separated by positive distance, record the largest number of alternating visits, with successive times strictly increasing. This is finite by uniform continuity. Increasing time changes preserve it. Zero infimal discrepancy also preserves it in both directions. If one trace visits the two sets at an alternating list of fixed times, take uniform approximations by reparametrizations of the other trace. Extract a convergent subsequence of the finitely many corresponding times. Closedness gives the same alternating visits in the limit, and successive times cannot coincide since their images lie in disjoint sets. Use inverse reparametrizations for the reverse inequality.

An inserted nonconstant loop at an observation value $z$ strictly increases this count for suitable sets. Choose the sets by the distance from $z$, one at distance at most $a$ and the other at distance at least $c$, with $0<a<c$ and the loop reaching distance greater than $c$. The ordered sequence of visited sets has finitely many changes. When a path is split at a value in the first set, the numbers of changes before and after the split add. The loop starts and ends in the first set and contributes at least two additional changes.

The 64 equal-range pairs have the same initial descent and ascent in height, followed on the two-turn trace by the loop $0\to b\to0$. Hence zero discrepancy requires $F$ constant on $[b,0]$. With this interval collapsed, the last loop can be absorbed by changing the duration of the preceding constant-height observation on the ascent. In the other 64 pairs the one-turn trace inserts the loop $m_2\to m_*\to m_2$ into the same base descent and ascent. The same count now forces $F$ constant on $[m_*,m_2]$.

For sufficiency the calibrated loops are constant. The base descent and ascent match exactly by their height parameters. Inserting a constant observation is a continuous nondecreasing reparametrization of this base trace with the same endpoints. Those reparametrizations can be approximated uniformly by increasing homeomorphisms by adding arbitrarily small positive weight to the identity. Composition and inversion of the resulting homeomorphisms show that any two such traces have infimal uniform discrepancy zero.

The most informative common quotient of the scalar height therefore collapses exactly the two closed intervals. It has a continuous nondecreasing representative
$$
Q(x)=
\begin{cases}
m_2,&m_*\le x\le m_2,\\
x,&m_2\le x\le b,\\
b,&b\le x\le 0,\\
b+x,&0\le x\le1.
\end{cases}
$$
Every admissible continuous calibration factors through $Q$. Zero discrepancy is preserved under concatenation of matched traces by joining their retimings at the common cut. This gives a composable equivalence of scalar observations in the native matched family. Its two collapsed intervals are fixed by the cubic phase reductions above.

### The quotient loses terminal overlap information

At the final junction $W$ of every matched two-turn path and at its terminal point $N_e$, the native height equals zero. Both points therefore have the same observation under every function of height, including $Q$. The terminal chord $m(N)=(1-N\cdot N_e)/2$ takes the value zero at $N_e$. Substituting the raw quaternion squared-norm normalization into the Hopf map and reducing in the cubic phase field gives
$$
m(W)=\frac{1\pm(2u^2+u)}2.
$$
Each sign occurs in 64 matched pairs. The smaller chord exceeds $0.17051645$.

The terminal projective log overlap is $\tau_{\rm H}(N)=-\tfrac12\log(1-m(N))$. A reconstruction that factors pointwise through height must report the same value at $W$ and $N_e$. Its maximum absolute error at those two points is at least half the true gap, which is greater than $0.04673800$ in every pair. This rules out retaining that clock through the scalar quotient. In a model identifying the RH-calibrated spectral register with this log overlap, the same lower bound applies to any such scalar reconstruction. The conditional transfer uses the identification of the two clocks described in the terminal-overlap calculation.

Keeping the chord as a second coordinate separates the paths again. The directed distance from the two-turn image to the one-turn image under $N\mapsto(Q(h(N)),m(N))$ exceeds $0.015$ for every native pair, in the Euclidean norm on the two coordinates. For each pair the replay takes four points at fractions $1/8,1/4,3/8,1/2$ of the first two-turn swing. Some such point has $h>0.3$ and distance greater than $0.2497$ to both the first one-turn circle plane and its reflection across the ordered endpoint plane. The one-turn final leg has height at most zero since its initial derivative is negative, its final height is zero and its angular sweep is less than $\pi$.

An output point within $0.015$ of this witness would also have positive height, since $Q(x)=b+x$ for $x>0$ and $Q(x)\le b$ otherwise. On positive heights the orthographic distance in the endpoint frame is at most twice the output distance, because $h$ is a projection coordinate and $N_e\cdot N=1-2m$ is the other. A projected distance $d\le0.03$ would lift to a spatial distance at most $\sqrt{0.03^2+0.06}<0.2497$ from the first one-turn arc or its reflection. This contradicts the two plane distances. The replay checks that log overlap is finite on both paths. The chord as a function of log overlap is $2$-Lipschitz, so using log overlap in the second coordinate gives a directed lower bound of $0.0075$.

With observation order retained, the chord alone separates all pairs under arbitrary increasing retiming. For 96 of the 128 pairs the two chord maxima differ by more than $0.035$. The replay computes each maximum from junction values and the interior stationary points of the leg harmonics. The final leg decreases to zero by the acute terminal rotation formula. For the remaining 32 pairs, the one-turn chord increases to one peak and then decreases. The two-turn chord has three ordered readings, with the middle value more than $0.1366$ below each of the two others. At those same three times the retimed one-turn chord has middle value at least the smaller of its two other values. This forces a uniform discrepancy greater than $0.0683$ in those pairs. In particular, the common lower bound on the infimal chord discrepancy is $0.035$, and the corresponding log-overlap bound is $0.0175$. Any observation that retains the ordered log-overlap channel has this obstruction regardless of its scalar height calibration. [Archived terminal-overlap replay](https://github.com/the-omega-institute/trureturing-experiments/pull/934)

### A terminal-side parity cut without a junction signal

`MODEL / ARGUED` Register the terminal Hopf direction $H_e$ and which of the two native cubic phases was used. Traverse the path backward from the finish. At the first phase take $c=3$, and at the second take $c=2$. In the native spinor frame, monitor the absolute normalized overlap with $(1-ci)/\sqrt{1+c^2}$. Its zero set is the projective plane $f(q)=0$, where $f(q)=(q_0-cq_1)/\sqrt{1+c^2}$ for unit spinors. The measurement $|f|$ uses the spinor projection in the registered frame. It is invariant under reversing the representative's sign.

On the final leg, the raw endpoint lifts $P,W$ have equal squared norm $N$. In the barycentric parameter $s$ increasing toward the finish, the lift is $V(s)=(1-s)P+sW$. Its normalized overlap with the trigger direction changes sign at most once, because the unnormalized numerator is linear. The replay checks opposite nonzero signs at the endpoints, with $|f(W/\sqrt N)|>0.06$. The first zero reached from the finish is therefore on the final leg. If $L(P)=P_0-cP_1$ and $L(W)=W_0-cW_1$, the projective point at that zero is represented by $L(W)P-L(P)W$. Evaluate its squared norm modulo $529$ at the two lifted cubic roots used above. Its valuation at the chosen place over $23$ is zero on every one-turn path and one on every two-turn path. This certificate is unchanged by scaling the representative in the cubic field.

The exact zero has a stable real readout. Run the absolute overlap continuously with absolute error at most $0.03$, and trigger at the first reported value $0.03$. The finish report starts strictly above the threshold and at the exact zero it is at most the threshold. At the trigger the true point is on the terminal side of the zero, where $|f|\le0.06$. Write $a=f(P/\sqrt N)$, $b=f(W/\sqrt N)$, and $s_0=a/(a-b)$. Since $\|V(s)\|\le\sqrt N$, all possible trigger parameters are in $[s_0,s_0+0.06/|a-b|]$. This interval is contained in the final leg for every matched path.

At the trigger, read the projective terminal log overlap $\tau=-\tfrac12\log((1+H_i(q)\cdot H_e)/2)$, where $H_i(q)=qi\bar q$. As the path approaches the terminal point on the acute final leg, this clock is nonincreasing. Indeed the chord from $H_e$ is proportional to $\sin^2 d$, where $d$ is the remaining spinor angle, by the quaternion rotation formula. Outward interval arithmetic at the two ends of the allowed parameter interval gives $0.096<\tau<0.741$ for one turn and $0\le\tau<0.0042$ for two. One report with absolute log error at most $0.045$ classifies all 128 pairs at threshold $0.05$. The reported class also gives the exact parity at the ideal hyperplane cut. For the Gaussian implementation, the conditional transfer uses the identification of this terminal log overlap with the calibrated register.

The same rule has a discrete version when reverse angular speed is at most $k$. Take an initial sample at the finish and sample the trigger channel at time gaps at most $0.019/k$, with error at most $0.01$. Stop at the first report of at most $0.03$, and measure the terminal log clock there. On the unit spinor path the signed normalized overlap is $k$-Lipschitz in time. Just before the stopping sample the true absolute overlap exceeds $0.02$. It cannot change sign during one such step, and the first grid point past the exact zero would already report at most $0.029$. Thus the stopping sample is on the terminal side of the zero, with true absolute overlap at most $0.04$, within the same certificate. This protocol uses one log-clock sample and no timing signal from an internal junction. [Prime-23 and interval replay](https://github.com/the-omega-institute/trureturing-experiments/pull/960)

### Counting the same cuts in forward traversal

`MODEL / ARGUED` Use the same phase-dependent absolute spinor projection $|f|$ and traverse forward from the registered launch. Up to a simultaneous sign change, the replay verifies vertex signs $(-,-,+)$ on one turn and $(-,-,+,-)$ on two turns. The absolute launch value exceeds $0.037$, and every later vertex exceeds $0.073$. On a leg with same-sign endpoints, the absolute overlap is at least the smaller endpoint value, by the interpolation norm bound. On a leg containing a zero, the signed overlap in round arclength is a constant times the sine of the angle from that zero. Since the leg is acute, its magnitude decreases strictly toward the cut and increases strictly after it. There is one crossing on every one-turn path and two on every two-turn path.

The phase can be selected by one launch reading with $c=2$. The overlap is $|1-2t|/\sqrt{5(1+t^2)}$ at the native launch. It is above $0.10$ at the first phase and below $0.04$ at the second. A reported value at least $0.07$ selects the first when the error is at most $0.03$. Values below $0.07$ select the second.

The exact parity sequence at the ideal cuts is $(0)$ on one turn and $(0,1)$ on two turns. The first cut of the two-turn word $ABA$ lies on its type $B$ leg, where all projective cuts have even norm valuation. The phase-sensitive projection is essential for implementing this specific trigger pointwise. The spinors $(c+i)/\sqrt{1+c^2}$ and $(c+i)i/\sqrt{1+c^2}$ have the same full Hopf direction but absolute trigger readings zero and one.

If angular speed is at most $k$, sample with consecutive time gaps at most $0.004/k$ and absolute overlap error at most $0.01$. Start armed for an entry. Enter when a report is at most $0.020$, and complete the event at the next report of at least $0.045$. Then arm again. Every entry has true overlap at most $0.030$, and the first completion has true overlap between $0.035$ and $0.059$. The upper bound follows from the preceding report below $0.045$ and the $k$-Lipschitz bound across one sampling interval. The genuine zero is within one grid step of an entry-eligible sample, since $0.004+0.010<0.020$. A sample near the outgoing vertex is completion-eligible, since $0.073-0.004-0.010>0.045$. Monotonicity on either side prevents completion before the cut and prevents a second entry on that leg after completion. Same-sign legs contribute no false entry. Thus the counts distinguish all 128 pairs using this single trigger channel and no junction times.

To recover the terminal-cut parity from the log clock in forward order, take a log reading at each completion and keep the last. This uses one or two log reads. The last completion is on the terminal side of the last zero with true overlap below $0.06$. The same clock intervals and threshold $0.05$ therefore apply without reverse traversal. A terminal log clock with error at most $0.045$ suffices. The spectral version uses the same conditional identification of the terminal register.

Two co-registered Hopf directions also implement the trigger. Write $H_e(q)=qe\bar q$ for an imaginary unit axis $e$ and let $r=(1-ci)/\sqrt{1+c^2}$ be the trigger reference. For unit spinors the rotation trace gives
$$
 |f(q)|^2=\frac{1+\sum_{e\in\{i,j,k\}}H_e(r)\cdot H_e(q)}4.
$$
The three terms are the diagonal entries of the rotation induced by $\bar r q$. Conjugation by the one native bilateral letter with both halves $u=(1+i+j+k)/2$ gives $H_i(uq\bar u)=uH_k(q)\bar u$. A direct $i$-axis observation and an $i$-axis observation of this transformed copy therefore supply $H_i(q),H_k(q)$. Their oriented cross product gives $H_j(q)=H_k(q)\times H_i(q)$.

If the two vectors each have Euclidean error at most $\delta$, the inferred third has error at most $2\delta+\delta^2$. The trace estimate of $|f|^2$ has error at most $(4\delta+\delta^2)/4$. Clip to $[0,1]$ and take the square root. The trigger error is at most the square root of that bound. In particular $\delta\le 0.00009$ gives trigger error less than $0.01$, so these two co-registered vector measurements at each sampled state suffice for the forward protocol. The transformed copy must use the same sampled spinor as the direct observation.

Fitting a unit spinor to the two reports improves the tolerance to $\delta=0.007$. Choose any unit $\widehat q$ whose two directions agree with the reported vectors within $\delta$. A feasible fit exists because the true $q$ is feasible. Each fitted direction is within $2\delta$ of the true one. For the imaginary part $v$ of $\bar q\widehat q$, the two-axis commutator identity for the orthogonal axes $i,k$ bounds the joint squared discrepancy below by $4\|v\|^2$. Hence $\|v\|^2\le2\delta^2$. After choosing the nearer sign of $\widehat q$, its squared distance to $q$ is at most $2-2\sqrt{1-2\delta^2}$. The absolute trigger overlap is 1-Lipschitz in this distance, giving error less than $0.01$ at $\delta=0.007$. The fit uses the constraint that both reports came from one rotation. [Two-axis commutator bound](https://github.com/the-omega-institute/trureturing-books/blob/7be698fa4c787419811eff87d031ac4851e9fb87/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L40-L47) [Forward crossing replay](https://github.com/the-omega-institute/trureturing-experiments/pull/965)

### A single Hopf axis locates the prime-23 cut

`MODEL / ARGUED` Register the launch and terminal Hopf directions $H_s,H_e$ of the matched native paths. Read the path backward from the finish using the single Hopf map $H=H_i(q)$. Use two scalar readings of that same direction,
$$
m=\frac{1-H\cdot H_e}{2},\qquad y=H\cdot H_s.
$$
The cubic phase may be unknown. Use the first reported crossing of $m=0.001$ as a pilot, with continuous chord report error at most $10^{-5}$. Read $y$ there with error at most $0.0005$. The following six disjoint bands determine the next chord target. In the table, $u$ is the root of $2u^3+u^2+2u-1=0$ in $(0.376,0.377)$, shared by the two phases after the cubic change of coordinates.

| Pilot height report | Exact chord target | Prime-23 norm parity at the cut |
| --- | --- | --- |
| $(-0.062904,-0.061278)$ | $(5666u^2+2103u+2435)/8888$ | even |
| $(-0.058517,-0.056934)$ | $(1814u^2+2209u+3571)/8888$ | even |
| $(-0.056604,-0.054989)$ | $(342u^2+349u-179)/368$ | odd |
| $(-0.048031,-0.046526)$ | $(534u^2+1235u-244)/1546$ | even |
| $(-0.026397,-0.025126)$ | $(-94u^2-51u+34)/184$ | odd |
| $(-0.023529,-0.022290)$ | $(1014u^2+747u+770)/1546$ | even |

Continue backward to the selected target of $m$. Its ideal crossing is the same projective cut as in the spinor hyperplane calculation. Four bands belong to one-turn paths and two to two-turn paths. The pilot also identifies the class before reaching the cut. This selection uses the registered finite family of trajectories. On an unrestricted Hopf fibre, right multiplication by a unit phase in the span of $1,i$ preserves $H_i$ and can change the spinor hyperplane reading. Both phases use the same table, with no internal junction signal or direct spinor projection.

For the proof, let $b$ be the forward spatial rotation axis of the final spinor leg, let $a=b\cdot H_e$, and set $v=1-a^2$. At remaining spinor angle $d$ in that leg, $m=v\sin^2 d$ is strictly increasing under backward traversal. Write $w=m/v$. Since $H_e\cdot H_s=0$, the backward rotation formula gives
$$
y=2(b\cdot H_s)a w-2\big((b\times H_e)\cdot H_s\big)\sqrt{w(1-w)}.
$$
The interval replay bounds this expression over $[0.00099,0.00101]$, including the height error, for each of the 128 registered pairs. It computes the exact cut from the raw final endpoints $P,W$ by $Q=L(W)P-L(P)W$, with $L(q)=q_0-3q_1$ in the first phase and $L(q)=q_0-2q_1$ in the second. The six chord expressions are $(1-H_i(Q)\cdot H_e)/2$, reduced in the cubic field. Every cut chord exceeds $0.00169$ and lies at least $0.01$ below the chord at the far end of the final leg. Both stages therefore occur on that leg. Even when the chord report has error $10^{-5}$, its target crossing locates the ideal cut within the same chord window of radius $10^{-5}$. The parity in the table labels the ideal algebraic point.

The need for a cut value that depends on the pilot follows from the overlap identity. Let $P,R$ be two nonzero quaternion lifts over the cubic field $K$, with $R$ the fixed reference. Put $X=\bar RP$. Then $N(X)=N(R)N(P)$ and
$$
 \kappa=\frac{1+H_i(P)\cdot H_i(R)}2
        =\frac{X_0^2+X_1^2}{N(R)N(P)}.
$$
At the chosen place above $23$, the nonzero numerator has even valuation because $-1$ is nonsquare in the residue field. Thus a positive fixed $\kappa$ fixes the norm parity of every $K$-rational cut at that level for the same reference. At zero overlap, $X_0=X_1=0$ and $N(X)=X_2^2+X_3^2$ has even valuation. The replay computes $v_{23}(1-m)=-1$ at the two odd targets and zero at the other four, agreeing with the spinor norm calculation. [Hopf ray kernel and phase invariance](https://github.com/the-omega-institute/trureturing/blob/5ef7a34f156e56f54923e48f88e534425e390ed3/D5/S3/Quantum/AURICOmega/QuaternionRayKernel.lean#L84-L125)

There is also a first-sample rule. If reverse angular speed is at most $k$, sample the chord on a grid beginning at the registered finish with time gaps at most $4\cdot10^{-6}/k$, with chord error at most $3\cdot10^{-6}$. At each stage accept the first report at least the target. The chord is $k$-Lipschitz in time, since the Hopf vector has speed at most $2k$. The preceding report was below target, so the accepted true chord lies between the target minus $3\cdot10^{-6}$ and the target plus $7\cdot10^{-6}$. A sample above the target is guaranteed before the end of the final leg by its cleared chord margin. The pilot is still followed by the selected cut because the smallest target exceeds $0.00169$. The pilot height is sampled at the same state and retains its separate error budget.

When the compensated Gaussian spectral acquisition supplies the registered log overlap $\tau=-\tfrac12\log(1-m)$ of the same sampled state, the calibration transfers to the chord report. The map $m=1-e^{-2\tau}$ is $2$-Lipschitz on $\tau\ge0$, so an intercept error below $0.027/z$ contributes at most $0.054/z$ to the chord error after clipping. At $z\ge10^8$ this fits both chord budgets. All cut targets are below $0.78$, within the log-calibration range $[0,1]$. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/2b66d64366c505455066182b8c0beffce0c9d90e/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-prime-23-hopf-pilot.py)

### Selecting a prime-23 cut in forward order

`MODEL / ARGUED` Use the same registered launch and terminal Hopf directions and the same two scalar readings $m,y$ of one Hopf axis. Begin at launch. Use a continuous chord report and read $y$ when the report first reaches or falls below $0.16$. Allow chord error at most $0.001$ and height error at most $0.01$. Select the new chord threshold in the following table and continue forward until that threshold is first crossed. The table uses the same cubic root $u$ at both phases.

| Pilot height report | Exact chord target | Prime-23 norm parity |
| --- | --- | --- |
| $(-0.745156,-0.721190)$ | $(-2594u^2-1404u+1735)/48631$ | even |
| $(-0.702419,-0.678225)$ | $(2438u^2+1807u+919)/97262$ | even |
| $(-0.624275,-0.602034)$ | $(342u^2+349u-179)/368$ | odd |
| $(0.669750,0.695140)$ | $(-7252u^2+2364u+1219)/191858$ | even |
| $(-0.257685,-0.236714)$ | $(-94u^2-51u+34)/184$ | odd |
| $(-0.372021,-0.348924)$ | $(1176u^2+4802u+2395)/191858$ | even |

The two odd targets retain the original hyperplane cuts. On a one-turn path use the ray of $P+6W$ on the final leg joining the raw equal-norm endpoints $P,W$, so the even cut is close enough to the finish to be reached after the pilot. If the final spinor cosine is $a$, its relative norm is $37+12a$. The native $a$ reduces to $2$ or $10$ at the chosen prime. Both relative norms are units there, and the endpoint squared norm is also a unit. The replay reduces the target chords in the cubic fields and checks the even and odd valuations through the terminal overlap.

Every new target lies in $(0.00169,0.024)$. The replay verifies that before the final leg the true chord always exceeds $0.031$, while on the final leg the chord decreases strictly to zero. The pilot starts with a report above $0.16$. To enclose its first crossing, subdivide each leg into 4,096 closed angular cells, retaining every cell that can meet $[0.159,0.161]$ until a cell lies entirely below that band. The rotation formula bounds the heights on the retained cells. Enlarging those bounds by $0.01$ yields the disjoint report bands. Because the second target is strictly below the smallest possible pilot chord, its first reported crossing comes later. Because earlier legs clear $0.031$, that crossing is on the final leg. The threshold selects an ideal algebraic cut, whose chord differs from the actual trigger chord by at most $0.001$.

At speed at most $k$ the forward rule also works on a time grid beginning at launch with gaps at most $0.0004/k$ and chord report error at most $0.0003$. Accept the first reported value at or below each target. With $m$ Lipschitz at rate $k$, the accepted true value is at least the target minus $0.0007$ and at most the target plus $0.0003$. These windows fit inside the continuous-rule error bounds and stay ahead of the finish. Thus forward traversal also recovers the prime-23 distinction using one Hopf axis and one height read. The parity refers to the ideal selected cut.

The actual trigger can have the opposite parity. In the first phase, take the registered two-turn final endpoints $P=(2,-2,-2,2)+u(-2,-2,-2,-2)$ and $W=(2,2,-2,2)+u(2,-2,2,2)$. Along this final leg, $m(P+\lambda W)=(1/2-u/2-u^2)/(1+2u\lambda+\lambda^2)$. The ideal odd cut has $\lambda_*=(u+2)/(1-2u)$. At $\lambda=115/12$ the chord is larger by about $1.458\times10^{-6}$, while the norm is a unit since $115/12\equiv0\pmod{23}$ and $N(P)\equiv11\pmod{23}$. A continuous chord report biased downward by the difference and clipped at zero can trigger at that even point within the allowed error budget.

For both the forward and backward cut tables, the whole signature at odd places where $-1$ is nonsquare is supported at the degree-one places above $11$ and $23$. The rows of either table have signatures $(1,0),(1,0),(0,1),(0,0),(0,1),(0,0)$ in that order. To check the support, use the integral generator $x=2u$, with minimal polynomial $x^3+x^2+4x-4$. Write each $1-m$ as $n(x)/D$ with integral numerator polynomial and positive integer denominator. A place over an odd prime outside the prime divisors of $D\operatorname{Norm}_{K/\mathbb Q}n(x)$ has valuation zero. Factoring these twelve resultants and denominators gives only $11,23$ among primes congruent to three modulo four. At each of those primes the cubic splits into a linear factor and an irreducible quadratic and has nonzero discriminant. The degree-two place has $-1$ square in its residue field. Evaluation at the simple roots $x=3\bmod 11$ and $x=4\bmod 23$ gives a unit numerator in every row, with denominator valuation zero or one as indicated. Therefore among these odd inert places, the one above $23$ alone separates the two-turn cuts from all one-turn cuts in either table. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/bda56f25fca646a58159668b8d4123b7057a239b/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-prime-23-hopf-forward.py)

### Three exact chord levels are necessary and sufficient

`MODEL / ARGUED` Keep the forward pilot and allow its height report to select a target from a fixed catalogue. Require the ideal first target crossing on each registered final leg to be a $K$-rational ray with the prescribed parity at the place above $23$. The smallest catalogue has three levels. The original six report bands can be kept, with rows $(1,2)$, $(3,5)$, and $(4,6)$ selecting common levels near $0.01413454$, $0.003679292$, and $0.01355045$, respectively. The middle level is odd. The other two are even.

For the construction, let $a_i$ denote the cosine between the equal-norm final-leg endpoints $P,W$ of row $i$, and let $C_i=m(P)$ and $B_i=1-a_i^2$. The $j,k$ coordinates of $\bar W(P+\lambda W)$ are independent of $\lambda$. The squared norm of $P+\lambda W$, relative to the endpoint norm, is $(\lambda+a_i)^2+B_i$. Thus an exact shared target $m>0$ requires
$$
z_i^2=C_i/m-B_i,\qquad z_i=\lambda+a_i.
$$
All six $(C_i,B_i)$ are fixed in $K$ across the two phases. For each paired row $(i,j)$, put $r=C_j/C_i$ and $d=rB_i-B_j$. Sharing a level is equivalent to $z_j^2-rz_i^2=d$.

Write $x=2u$. For rows $(1,2)$ a point on this conic is $(-2x,(x^2+x)/2+1)$. Intersect with the line of slope $5/3$ through that point and take the other intersection. For $(4,6)$ use the point $((1-x^2)/2,(x^2+3)/2)$ and slope $-8/3$. For $(3,5)$, $r=s^2$ with $s=(x^2+3x+6)/4$ and $d=x^2+x+2$. Take $z_5-sz_3=1/9$ and $z_5+sz_3=9d$. In each case choose positive signs for the resulting $z_i$. The exact replay checks $z_i-a_i>0$, equality of the levels on the paired rows, and the norm parity on every registered path. All three levels are in $(0.00169,0.024)$, so the forward pilot and sampling margins still apply.

For necessity, a common even level would in particular serve rows 1, 4, and 6. Work in the embedding $K\hookrightarrow\mathbb Q_2$ given by the simple root $x\equiv7\pmod {32}$ of $x^3+x^2+4x-4$. The relevant coefficients are
$$
\begin{array}{c|cc}
i & C_i & B_i\\\hline
1 & 1-x^2/2 & 1-x^2/4\\
4 & (1-x^2)/2 & (-x^2+2x+3)/4\\
6 & (x+1)/2 & (-x^2+2x+3)/4
\end{array}
$$
Their valuations are $(-1,-2)$, $(3,3)$, and $(2,3)$, with $4B_1\equiv3\pmod8$. Put $T=1/m$ and $n=v_2(T)$. If $n\ge1$, row 4 gives an odd valuation 3. At $n=0$, row 1 gives $4(C_1T-B_1)\equiv3$ or $7\pmod8$, neither a square. At $n=-1$, row 6 gives valuation 1. For $n\le-2$, rows 1 and 6 give valuations $n-1$ and $n+2$, so one is odd. Hence at least two even levels are required. At the place above $23$, every terminal norm is a unit. By the fixed-overlap identity the parity of a cut is prescribed by $v_{23}(1-m)$, so an odd level cannot serve an even row. This gives the lower bound of three.

For these three levels the odd inert-place supports are, respectively, the degree-one place above $11$, the degree-one place above $23$, and the empty set. To check this, factor the integer denominator times the resultant of the reduced numerator of $1-m$ with $x^3+x^2+4x-4$. The only rational primes congruent to three modulo four are respectively $11$, $23$, and none. The same simple-root checks as in the preceding section give exponent $-1$ at the degree-one place. Thus the smaller catalogue retains the distinction between the primes and makes $23$ the unique odd inert place that separates all one-turn cuts from all two-turn cuts.

The choice of a common-terminal axis is forced. For each matched pair the exact terminal relation is $q_\ell=q_s(\sigma i)$, where $\sigma=\pm1$. For any imaginary unit $e=e_\parallel+e_\perp$ decomposed relative to $i$, conjugation by $\sigma i$ sends $e$ to $e_\parallel-e_\perp$. Consequently $\|H_e(q_\ell)-H_e(q_s)\|=2\|e_\perp\|$. Keeping equal projected endpoints forces $e=\pm i$, and negating the axis leaves the chord and pilot height unchanged because the reference directions also negate. [Exact terminal-relation replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f939551832f38e6e5f9b80d7ca4777ed9d88cafb/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-marked-phase-continuation.py)

The merged report groups also allow a height error of $0.0369$ at the same forward chord budget. The smallest gap between ranges assigned to different levels in the original table is $0.053950$, between rows 2 and 3. Those ranges already include a height error of $0.01$. Enlarging each side by $0.0269$ preserves positive separation. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8a90c660d541023cb4e917c9e5319081c0a7f383/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-prime-23-hopf-three-levels.py)

### A forward pilot with a larger height margin

`MODEL / ARGUED` Keep the three exact target levels and the same maximum chord error $0.001$. Use $m=0.318$ for the first forward pilot. The possible true heights at this trigger are enclosed by the following bands. The row numbers still select levels by the pairs $(1,2)$, $(3,5)$, and $(4,6)$.

| Row | True pilot height |
| --- | --- |
| 1 | $[-0.927062,-0.925397]$ |
| 2 | $[-0.891398,-0.889513]$ |
| 3 | $[-0.709682,-0.708825]$ |
| 4 | $[0.922020,0.923883]$ |
| 5 | $[-0.273087,-0.272922]$ |
| 6 | $[-0.528751,-0.526890]$ |

The distance between bands assigned different levels exceeds $0.179$. Hence a height error of $0.0895$ still allows a unique target selection. The replay uses 8,192 closed angular cells on each leg. It retains the cells that can meet $[0.317,0.319]$ up to the first cell entirely below $0.317$. All 128 pairs satisfy the bounds. The pilot chord is above every exact target, and chords before the final leg exceed $0.031$. The selected cut therefore still occurs on the final leg. The original time-grid bounds also apply because they keep the accepted true chord within the pilot and target error windows.

The already registered terminal direction permits a height error of $0.1075$. When that direction is one of $\pm j,\pm k$, only rows 2, 5, and 6 occur. Otherwise only rows 1, 3, and 4 occur. The replay checks this partition by exact reduction in both phases. Within either case the distance between bands for different levels exceeds $0.215$. The strengthened decoder uses the same exact terminal reference required for the chord and still takes one height reading. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/43ca8215c670099dabf83a64bae447db1358e4ec/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-prime-23-hopf-three-level-pilot.py)

### Sharp height errors at the fixed forward pilot

Fix $m=159/500$ with chord error $1/1000$. Treat the continuous chord report as a stopping channel and provide the decoder one height report at its first crossing. The radius is $R_U=0.090032669272182866\ldots$ without a terminal label and $R_C=0.107965628604537720\ldots$ with the registered terminal class. Correct selection for every allowed error requires $\eta<R_U$ or $\eta<R_C$, respectively.

For each row, use the increasing projective parameter $s$ on an acute leg from $P$ to $Q$, with $V=(1-s)P+sQ$ and terminal spinor $W$. The chord numerator is the sum of the squared $j,k$ components of $\bar W V$, divided by $N(W)^2$. The height numerator is the $i$ component of $Vi\bar V$, divided by $N(W)$. The common denominator is $N(V)/N(W)>0$. Reducing the quadratics for all 128 pairings in the field $x^3+x^2+4x-4=0$, $0.752<x<0.754$, gives the same six profiles in both phases. The first stop lies on legs $2,2,2,1,3,2$, respectively. On each stop leg let $s_+$ and $s_-$ be the roots at chord $319/1000$ and $317/1000$, respectively. Quadratic positivity excludes earlier legs, and the derivative signs give strict chord decrease and monotone height on $[s_+,s_-]$. Every point of this interval can be the first stop, by adding the constant chord bias $m-c(s)$. Thus the feasible true height interval $[L_i,U_i]$ has the two exact endpoint heights on row $i$.

The smallest distance between intervals assigned different levels is $L_3-U_2$. Restricting to a common terminal class changes it to $L_3-U_1$. Halving the distances gives $R_U$ and $R_C$, since height error expands each interval by $\eta$ at both ends. At equality use row 3 at true chord $319/1000$ and row 2 or row 1 at $317/1000$. Opposite constant chord biases make these the respective first stops. The two height reports can coincide at their midpoint. Rows 1 and 3 can share the same phase and exact terminal direction, so using that full direction still gives $R_C$. The decoder here receives the height at the pilot and any specified terminal label. The preceding trace and the trigger timestamp belong to a larger observation model.

### The least phase information for native continuation

`MODEL / ARGUED` In either registered cubic phase, take the native seed of the matched-turn construction and allow any sequence of literal gates with a strictly acute new leg. Identify antipodal spinors. If the observer knows the oriented Hopf direction exactly, two additional bits are necessary and sufficient in the worst case to predict the next Hopf direction for every admissible address when the cubic phase is known. If the phase is unknown and either registered seed is possible, three bits are necessary and sufficient.

The finite replay starts at the native seed and closes the reachable set under the 64 literal gates with the strict acute guard. In each phase it finds 144 signed vertices and 72 projective rays. The 30 oriented Hopf directions have 24 fibres of two rays and six of four rays. Each fibre has 32 addresses admissible from all its rays. For the pooled result, write both phases in the same field using $t=u$ and $t=(1-u)/(1+u)$. The Hopf directions agree as sets, while the two projective ray sets in each direction are disjoint. The pooled fibres thus have four or eight rays. The four-ray fibres have 16 common admissible addresses and the eight-ray fibres have 32.

For a common gate $G(q)=Lq\bar R$, the new reading is $H_i(G(q))=L H_{\bar R i R}(q)\bar L$. Every literal right letter rotates $i$ to one of $\pm j,\pm k$ in this formula. The old and new readings therefore determine the images under quaternion conjugation of two independent coordinate axes. They determine the third image by the oriented cross product and hence identify the projective ray. A single address common to the whole fibre separates all its rays by their next readings, so a tag must have at least as many values as the largest fibre. Indexing the rays of each fibre attains this bound and permits iterated updates on the same acute orbit.

The eight-way obstruction also has an integer example. In the rational registrations with seed slopes $3/8$ and $5/11$, take the four payloads $(12,\pm32,0,0),(32,\pm12,0,0)$ and the four $(20,\pm44,0,0),(44,\pm20,0,0)$, respectively. All have initial Hopf direction $i$. In the replay's address order, address 0 is admissible from all eight and is library address 63. Write $P$ for the untagged payload and $S=3P$ for its tagged state. The unit gate factors are $L,R$, represented in the integer replay by $2L,2R$. On the tagged state the two rules are $S\mapsto(5/6)(2L)S=(5/3)LS$ and $S\mapsto S\overline{(2R)}/10=S\bar R/5$. Thus the intermediate tagged state is $5LP$ and the final untagged state is $LP\bar R$. Each intended rule is uniquely enabled at its step and the output has no enabled rule in this two-rule program. The untagged arc states preserve the squared norm and have adjacent cosine $1/2$. The eight final Hopf directions are different. This realizes the three-bit lower bound for this rational two-seed input family with a common chiral integer word. [Orbit replay](https://github.com/the-omega-institute/trureturing-experiments/blob/613850de1853757ad99678ee5fe7e100b8ac6d31/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-phase-tag.py) · [Integer-word replay](https://github.com/the-omega-institute/trureturing-experiments/blob/613850de1853757ad99678ee5fe7e100b8ac6d31/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-phase-tag-integer.py)

### Common acute probes and their error radii

`MODEL / ARGUED` Keep the strictly acute orbit and the oriented Hopf input. Choose one probe address from a fixed catalogue after registering the input direction. With known phase, two available addresses are necessary and sufficient for every input direction. Addresses $0,5$ suffice in either phase. When both phases are possible, the minimum catalogue has four addresses. One choice is $0,12,20,24$. The replay takes intersections of the exact admissible address sets for each fibre. The displayed catalogues meet every intersection, and every smaller catalogue misses at least one.

Given the exact input direction, one oriented vector report after the selected gate recovers the ray at Euclidean error strictly below $\sqrt{1-4u^2}$ with known phase and $\sqrt{4u-3/2}$ with unknown phase. The radii are about $0.658967$ and $0.06591$. For two rays on one fibre, the second unit spinor is the first multiplied on the right by $a+bi$, with $a^2+b^2=1$. Every literal gate probes an axis perpendicular to $i$. The squared output separation is consequently $4b^2$, independent of the admissible address. For unnormalized representatives $P,Q$, this is
$$
4\left(1-\frac{\langle P,Q\rangle^2}{N(P)N(Q)}\right).
$$
The exact minima are $4-16u^2$ and $16u-6$, respectively. Nearest-vector decoding works strictly below half the minimum distance. At equality the Euclidean midpoint of a closest pair is an ambiguous report. This assumes that reports are allowed in the ambient Euclidean space. The minimum distance between distinct input directions likewise has square $16u-6$, so an input report with error strictly below $\sqrt{4u-3/2}$ first recovers the registered direction and hence permits choosing a common admissible probe.

### One bounded log-overlap acquisition

`MODEL / ARGUED` Once the input direction and common gate are fixed, every output candidate is perpendicular to $n=L H_i(q)\bar L$. Choose a unit vector $v$ in that plane and register the reference $r=(\sqrt3/2)n+v/2$. For any candidate $Y$ the overlap $\kappa=(1+r\cdot Y)/2$ is in $[1/4,3/4]$. Its log-overlap clock $\tau=-\tfrac12\log\kappa$ therefore stays between $\tfrac12\log(4/3)$ and $\log2$.

Choose $v$ from 32 directions equally spaced modulo $\pi$ in the output plane. For each pair of different candidates, the open set where $|v\cdot(Y-Y')|<\|Y-Y'\|\sin(\pi/64)$ occupies a single interval of length $\pi/32$ modulo $\pi$. It excludes at most one grid direction. At most 28 pairs occur, so a direction survives. For this direction, the minimum gap in the signed reading $r\cdot Y$ is at least $\tfrac12\sqrt{16u-6}\sin(\pi/64)>0.0032$. One sufficiently accurate log-overlap acquisition therefore resolves the phase. When the compensated Gaussian acquisition registers this $\tau$ as its intercept, its error below $0.027/z$ becomes an error below $0.108/z$ in $2e^{-2\tau}-1$ by the derivative bound on $\tau\ge0$. At $z\ge10^8$, this is below half the gap. The construction uses one registered reference after the common gate, with the Gaussian calibration under its stated spectral and clock hypotheses. [Gaussian intercept refinement](appendix-h-gaussian-clock-joint-registration.md) [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a7cbd2b4ef40db98feae14de5cf836a796500059/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-phase-probe.py)

### Registering the initial direction with bounded log-overlap reads

`MODEL / ARGUED` On the 30 native input directions, identify the initial oriented Hopf direction from reports of $r\cdot H$ obtained by registering the log overlap against a unit reference $r$. The calibrated log window is $[0,1]$. Within it the signed overlap error is at most $0.0001$. Outside it the report can be arbitrary without a validity flag. In this model two adaptive reads are necessary and sufficient. A fixed schedule needs exactly three.

The exact direction set is the six coordinate directions and all signed permutations of $(0,2u,2u^2+u)$. For $\chi=1-2e^{-2}$, the valid domain of a reference is $r\cdot H\ge-\chi$. Every reference has at least one invalid direction. Indeed, let the largest absolute coordinate of $r$ be $a$. If $a>0.730$, a coordinate direction gives an absolute dot above $\chi$. Otherwise $1/\sqrt3\le a\le0.730$ and the second largest absolute coordinate is at least $\sqrt{(1-a^2)/2}$. A signed permutation gives an absolute dot at least $0.75a+0.65\sqrt{(1-a^2)/2}>0.730$, by concavity and the endpoint bounds. The direction set is antipodal. An invalid direction can report the same value as any other direction on a single reference. For two fixed references, if their invalid sets overlap, a direction in the intersection can mimic any other on both references. If the sets are disjoint, take one direction from each. Each of the two can mimic the valid report of the other on its invalid reference.

For an adaptive pair, use the normalized vector $(1,2,4)$ first. It has five invalid directions. The remaining predictions have pairwise gap greater than $0.001$, so the observed report leaves the five invalid directions plus at most one valid direction. The replay finds a second reference valid on each of the 26 resulting candidate sets, from normalized vectors $(-2m-4n,m,n)$ with $|m|,|n|\le8$. It checks a dot product above $-0.728$ and competing gaps greater than $0.001$ on each such set. This gives a decoder for any first report. Alternatively, normalize the three mutually orthogonal vectors $(1,2,4),(-2,-5,3),(26,-11,-1)$. Since $2\chi^2>1$, any candidate can be invalid on at most one of the three. Every pair shares at least one valid reference, where the checked prediction gap exceeds $0.001$. This gives the fixed decoder at the same error budget. The compensated Gaussian intercept bound of $0.027/z$ implies the stated signed-overlap accuracy in the registered window at $z\ge10^8$.

With a reliable out-of-range flag that gives no further value, two fixed readings suffice. Use the normalized $(1,2,4)$ and its negative. For every direction at least one is valid, and each valid reading separates the finite candidates. One reference is still insufficient. If its largest absolute coordinate is above $0.730$, an axis and a signed plane direction both exceed $\chi$ in absolute dot product. For the plane direction use $0.75a+0.65\sqrt{(1-a^2)/2}>0.730$ on $[0.730,1]$. For $a\le0.730$, swapping the two distinct nonzero entries in the plane gives two distinct directions with absolute dot at least $0.65a+0.75\sqrt{(1-a^2)/2}>0.730$. Both inequalities follow by concavity and checking the endpoints. Antipodal symmetry gives two invalid directions with the same flag.

Without a validity flag, recovering the projective ray with one common acute gate takes exactly three adaptive scalar acquisitions. The two initial acquisitions followed by the one post-gate acquisition give the upper bound. For the lower bound, the exact admissibility intersections of the pooled orbit show that every input direction has another direction whose common gate set is disjoint from its own. In fact these disjoint sets occur for 16 other directions for each four-ray fibre and for nine other directions for each eight-ray fibre. With one pre-gate reference, choose a direction outside its calibrated window, and choose a second direction with a disjoint common gate set. Both fibres can give the same first report. No gate is then admissible on all remaining candidates. A gate before any reading would require a single address common to the entire orbit, while reads confined to the input direction leave all rays in its fibre together. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a7cbd2b4ef40db98feae14de5cf836a796500059/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-spectral-bootstrap.py)

### Two fixed references with reliable out-of-range flags

`MODEL / ARGUED` Consider all 144 projective rays in the two registered cubic phases. Allow one literal gate that is strictly acute for every candidate at the time it is applied. A log-overlap read returns a numeric value in the calibrated window $0\le\tau\le1$ and a reliable out-of-range flag otherwise. A valid report of the signed overlap has absolute error at most $0.0001$. The minimum number of acquisitions is two, and the minimum fixed catalogue of available common gates has four addresses. The references can both be fixed in advance.

Use the normalized vector $(1,2,21)$ before the gate and the normalized vector $(3,4,-1)$ after it. The first valid report identifies one of 27 orientations because their signed readings are separated by more than $0.0033$. Its flag leaves the three directions $(-2u^2-u,0,-2u)$, $(0,-2u^2-u,-2u)$, and $(0,0,-1)$, with 16 rays in total. The replay checks that each of these 28 possible first-report cases has a common acute address from $4,16,32,52$. Its output directions are pairwise distinct within that case, and at most one is outside the second reference's calibrated window. A second flag therefore identifies a unique candidate. The second numeric signatures on the entire direction set are separated by more than $0.0062$. All first and second predictions differ from the window boundary by more than $0.0001$ in signed overlap. In particular, this checks the geometry of the cutoff as well as the numeric separation when the flag itself is supplied reliably.

A single acquisition before any gate observes only the direction and leaves the multiple rays in each fibre together. A gate before the first acquisition would require an address common to every ray in the initial orbit, and the exact acute sets have empty total intersection. For the catalogue bound, any successful protocol with these measurements must have an address common to each full initial fibre, since the first reading is constant on that fibre. The exact intersections exclude every catalogue of three addresses. The four addresses above also meet the stronger requirement on the combined flag case, so the lower bound is attained with the two fixed references. With the previously stated Gaussian calibration, the numeric error is within the proved budget. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9939590c2b4ddbcc17341ae2446ad08ddc4dd9ec/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-flagged-recovery.py)

### Phase drift with the same two references

`MODEL / ARGUED` The two-reference decoder also recovers the nominal orbit label when the seed slope $s$ is unknown in $[0.3742,0.3779]$, and the two possible seed slopes are $s$ and $(1-s)/(1+s)$. Each reference may move by Euclidean distance at most $0.0001$, and each valid report may have signed-overlap error at most $0.0001$. The recovered label specifies the phase and registered ray in the catalogue. Its actual quaternion coordinates depend on $s$.

The 144 signed representatives for either seed are closed under the 64 literal gates before imposing the acute guard. The eight normalized overlap formulas on them have denominators $1+s^2$ or $2(1+s^2)$. Each numerator and its complement in the denominator has constant sign for $0<s<1$, so this whole interval has the same strict-acute graph. The complementary seed lies in the same interval. The exact replay checks closure and the eight formulas.

Before reducing at the registered root, the normalized Hopf coordinates have quadratic numerators over a constant multiple of $1+s^2$. This holds also for the complementary seed, since clearing $1+s$ gives affine spinor coordinates and the squared norm is proportional to $(1+s)^2+(1-s)^2$. At the registered root, each coordinate is $0,\pm1,\pm2u$, or $\pm(2u^2+u)$. Its continuation is obtained by replacing $2u$ by $(1-s^2)/(1+s^2)$ and $2u^2+u$ by $2s/(1+s^2)$, retaining the sign. Indeed, both sides agree at the cubic root, and their difference after putting them over a common denominator has degree at most two in the numerator. This proves the continuation for the input directions and for the output directions of all literal gates.

With those formulas the replay encloses each of the 30 signed predictions for each reference over the whole slope interval, using 512 closed cells. Each interval stays more than $0.0001$ from the out-of-range cutoff. Distinct valid intervals for either reference are separated by more than $0.0004$, so pointing error and numeric error still leave disjoint reports. The flag cases and the gate chosen for each first-report case can therefore follow the registered table. Decode the numeric reports by their interval labels. The outcome has the same 144 possibilities as the fixed cubic decoder even though the slope is unknown.

Even with ideal reports, two acquisitions cannot recover the slope and label for every input. For any unit first reference, let $a$ be its largest absolute coordinate. Among the planar directions, the largest absolute dot product exceeds $0.75a+0.65\sqrt{(1-a^2)/2}$. The latter is concave on $[1/\sqrt3,1]$, and both endpoint values exceed the cutoff magnitude $1-2e^{-2}$. By antipodal symmetry a planar direction gives a strict flag, which persists in an open neighborhood of the registered slope. Every address common to all rays of that planar fibre sends two of those rays to coordinate directions. The replay checks this for every planar fibre and common address. These two output directions are constant as the slope varies. For either of the corresponding labels, the first report is a flag and the second has a constant input direction, even if the second reference is chosen after the flag. A gate before the first report would require an address common to the entire orbit. Two reads before the gate leave the rays of a fibre together.

One additional read after the first flag and before the gate suffices to recover the slope from exact reports. Its reference is the normalized $(1,2,0)$, which is valid on the whole flagged case of the $(1,2,21)$ reference. Keep the same gate selection and the same final reference. After decoding the ray label, use the first numeric read for a noncoordinate input that gave a value, the auxiliary read for a noncoordinate input that gave a flag, and the final read for a coordinate input. The replay checks that these chosen scalar functions are valid and strictly monotone throughout the slope interval. The absolute derivative exceeds $0.045$ in all three cases. Clip the chosen read to the function's range before inverting. With combined pointing and numeric error $\epsilon$ in the signed report, the slope error is at most $\epsilon/0.045$ whenever the label has been decoded. With exact reference directions and the compensated Gaussian numeric budget $\epsilon<0.108/z$, this gives error below $2.4/z$. The worst-case number of scalar reads for the joint label and exact slope, with ideal reports, is three.

The underlying rays stay distinct over a larger angular range. Write $\theta_0=\arctan u$ at the registered cubic. In projective angular distance $d([P],[Q])=\arccos(|\langle P,Q\rangle|/\sqrt{N(P)N(Q)})$, the nearest pair of nominal rays is separated by $\pi/4-2\theta_0$. The replay checks the maximum squared normalized overlap among distinct nominal rays, which is $(1+2u-u^2)^2/[2(1+u^2)^2]$. Each orbit word preserves the angular distance from its nominal seed. Allowing the seed angle of either input to vary by at most $\delta$ can therefore decrease the minimum pair separation by at most $2\delta$. At $\delta=\pi/8-\theta_0$ the two seeds coincide because their angles are both $\pi/8$. Their corresponding rays under the same word then coincide as well. Thus $\pi/8-\theta_0\approx0.03297674$ is the sharp angular radius for distinguishing the nominal labels from the exact projective state itself. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f39557cd9e9083901ad7e5be976d0b74a6d5b321/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-flagged-stability.py)

### Three exact acquisitions up to the projective collision

`MODEL / ARGUED` Write $\theta=\arctan s$ and $\theta_0=\arctan u$ for the registered seed angle. With reliable out-of-range flags and ideal numeric reports, three scalar log-overlap acquisitions are necessary and sufficient in the worst case to recover the orbit label and $s$, using one common acute gate, throughout $|\theta-\theta_0|<\pi/8-\theta_0$. The endpoint $\theta=\pi/8$ gives two distinct nominal labels with the same actual projective ray.

A planar Hopf direction has two nonzero absolute coordinates $A=\cos(2\theta)$ and $B=\sin(2\theta)$, with $A>B>0$. In any coordinate plane the planar directions have angles within $\rho=4(\pi/8-\theta_0)<\pi/8$ of its four diagonal directions. They exclude the diagonals themselves. Projection along the angle $\gamma=\pi/8$ is injective on these arcs together with the four coordinate directions. Two different angles can have the same projection only if one is the reflection of the other in $\gamma$. That reflection interchanges the diagonal centers and the coordinate directions. The reflected diagonal arcs are disjoint from the original diagonal arcs, and each reflected coordinate direction is an excluded diagonal center.

First use reference $i$ to read the coordinate $x$. A numeric value $x=1$ fixes the initial Hopf direction. If $0<|x|<1$ is returned, the four possibilities for the other nonzero coordinate are $\pm\sqrt{1-x^2}$ along $j$ or $k$. Use the reference $(\sqrt3/2)\operatorname{sgn}(x)i+(j+2k)/(2\sqrt5)$ to give four distinct valid values. If $x=0$, use $(\sqrt3/2)i+(\cos\gamma\,j+\sin\gamma\,k)/2$ to read the injective planar projection. Both tilted references give a signed overlap at least $-1/2$.

A first flag means $x<-\chi$, where $\chi=1-2e^{-2}$. Since $B<1/\sqrt2<\chi$, that branch consists of $-i$ and planar directions with first coordinate $-A$. Use $(j+2k)/\sqrt5$. Its possible outputs are $0$, $\pm B/\sqrt5$, and $\pm2B/\sqrt5$. Their five ranges are disjoint, since $B>0.6$ throughout the interval, and all are valid since $2/\sqrt{10}<\chi$. Thus two input acquisitions always recover the initial Hopf direction. For a planar input they also recover $s=B/(1+A)$.

Choose a common acute address from the registered catalogue for the recovered direction. The strict-acute graph is the same across the slope interval. If the input was planar, $s$ is known, and one tilted reference from the 32-direction construction separates its finitely many possible outputs. If the input was a coordinate direction, the output plane is a coordinate plane, because the left half rotates coordinate axes into coordinate axes. The replay checks that all eight possible rays give planar outputs there, for each common address at every coordinate input. The quadratic-numerator identities established above continue these coordinates from the cubic root throughout the slope interval. Thus use the projection along $\gamma=\pi/8$ in that plane, again with transverse length $1/2$ and the normal component $\sqrt3/2$. The third reading identifies the exact output in either case. The input and output determine two independent axes under quaternion conjugation, and hence the exact projective state. Its orbit label is unique below the sharp collision radius. Applying its inverse orbit word gives the seed slope. In the complementary phase this is $(1-s)/(1+s)$, so apply the same involution to recover $s$.

The lower bound for any first reference follows from the planar flagged fibre and slope-independent output in the preceding proof. The same two-read collision occurs in a neighborhood of the registered slope, which is contained in the full angular interval here.

For the scalar decoder on a single coordinate plane, $\gamma=\pi/16$ gives a positive clearance between axes and the limiting diagonal directions. The diagonal half-width satisfies $\rho<\pi/16$. Reflection in the projection axis takes each diagonal center to a point at distance $\pi/8$ from the nearest original diagonal center, and takes each axis to a point at the same distance from the nearest diagonal center. Therefore the only vanishing projected gaps are between two labels approaching the same diagonal. If $\theta\le\pi/8-\epsilon$, the nearest angles from the two sides of a diagonal $\beta$ are $\beta\pm2\epsilon$. With transverse amplitude $1/2$, their scalar gap is $|\sin(\beta-\pi/16)|\sin(2\epsilon)$. The other label ranges are separated by a positive constant as $\epsilon\downarrow0$, by compactness and the reflection clearance. Thus for sufficiently small positive $\epsilon$, this scalar read has adversarial error radius $\tfrac12\sin(3\pi/16)\sin(2\epsilon)$, asymptotic to $0.55557\epsilon$, when used to label that plane. It describes the indicated scalar read after its coordinate plane has been determined. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/45fb63e78df95a48ec6ce3b5000ee289915201fb/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-intrinsic-recovery.py)

### Three reads with finite signed-overlap error

`MODEL / ARGUED` Let $r_*=\pi/8-\theta_0$. Fix $0<\epsilon\le r_*$ and restrict the unknown angle to $|\theta-\theta_0|\le r_*-\epsilon$. With reliable out-of-range flags, exact reference directions and signed-overlap error $\eta\le\epsilon/200$ on valid reports, three scalar acquisitions and one common acute gate recover the orbit label. They estimate $\theta$ with error at most $3\eta$ and $s=\tan\theta$ with error less than $3.6\eta$ for $\eta>0$.

The first reference still reads $x$ along $i$. Valid values near 0 and 1 can be recognized using thresholds $0.3$ in absolute value and $0.9$, because every planar magnitude lies between $0.6$ and $0.8$. If a nonzero planar coordinate is reported, the absolute-value ranges of $A=\cos(2\theta)$ and $B=\sin(2\theta)$ have gap $\sqrt2\sin(2\epsilon)$. Use its type and sign to estimate $\theta$ by monotone inversion. For the tilted second read subtract its axial term using the observed first coordinate. The residual error is less than $2\eta$, and the alternatives $\pm C/(2\sqrt5),\pm2C/(2\sqrt5)$ are separated over $0.6<C<0.8$. This identifies the other coordinate and hence the input direction label. On the first flagged branch the previous transverse reference works at the same error. Its labels have separated ranges $0,\pm B/\sqrt5,\pm2B/\sqrt5$. In both nonzero planar cases the scalar used to estimate the angle has absolute derivative greater than $1/3$. Clip its report to the range of that label before inversion. If the buffered interval is a single point, use the known angle.

For the $x=0$ input branch and the axial input's post-gate branch, use $\pi/16$ as the in-plane reference angle, with transverse length $1/2$. With diagonal half-width $\rho=4r_*$, different centers are separated by more than $\pi/4-2\rho>0.5$. Every reflected range is separated from every original range by at least $\pi/8-2\rho>0.12$. For angular values $\alpha,\beta$, the absolute difference of their tilted projections is the product of $|\sin((\alpha-\beta)/2)|$ and $|\sin((\alpha+\beta-\pi/8)/2)|$. If their labels are on opposite sides of the same center, their direct angular gap is at least $4\epsilon$. The replay checks that both cases give scalar separation greater than $2\eta$. On each planar label the absolute derivative with respect to $\theta$ exceeds $1/3$, so clipping to the predicted range before inversion gives angular error at most $3\eta$.

Once a planar input label is recovered, choose a common acute address from the registered table and a tilted reference from the 32-direction construction, using the estimated angle clipped to the buffered interval. At the estimated angle any two distinct orbit labels are at projective distance at least $2\epsilon$, by the nominal separation bound and the triangle inequality. For outputs from the same input fibre the corresponding Hopf vectors differ by at least $2\sin(2\epsilon)$. The selected tilted reference gives predicted scalar gaps of at least $\sin(2\epsilon)\sin(\pi/64)$. Moving from the estimated angle to the true angle moves each predicted signed projection by at most $6\eta$. The reference remains in range since $1/2+6\eta<\chi$, and the gap exceeds $14\eta$, including both numeric errors. Thus the third reading resolves the ray. The angular estimate from the input remains available. In the calibrated Gaussian model with signed-overlap error below $0.108/z$, the displayed budget is met if $\epsilon\ge21.6/z$. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c696263d52a33fe3180a3ed24e1b074386c2bd12/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-three-read-noise.py)

### A larger error budget from the planar output geometry

`MODEL / ARGUED` Keep exact reference directions, reliable out-of-range flags and the angular buffer $\epsilon$. The three-read decoder recovers every label with signed-overlap error $\eta\le0.55\epsilon$. The angle and slope error bounds remain $3\eta$ and $3.6\eta$ respectively, with the slope bound strict for positive error.

For a planar input, every common acute address gives four distinct output directions in the plane perpendicular to the transported input. Exactly two are coordinate directions, and the four come in antipodal pairs. The replay checks all 384 such input and address cases at the cubic. The coordinate continuation gives the same geometry throughout the slope interval. In fact, a coordinate output perpendicular to the planar input must lie along its missing axis. A planar output perpendicular to it has the same coordinate support and is fixed up to sign by orthogonality and normalization. Thus the two pairs are along perpendicular directions.

Use the nominal output frame for this input label. Take a tilted reference with normal component $\sqrt3/2$ and transverse length $1/2$, with transverse angle $\pi/8$ from the coordinate output axis. The four nominal signed readings are $\pm\cos(\pi/8)/2$ and $\pm\sin(\pi/8)/2$. The true readings are within $2r_*$ of them, since each compatible orbit word is fixed and the Hopf reading is twice Lipschitz in the seed angle. The smallest nominal gap is greater than $2(2r_*+0.55r_*)$. The true reading is at least $-1/2-2r_*$, inside the valid window. This gives the last reading for planar inputs.

For the fixed $\pi/16$ projection used in the other branches, opposite labels at one diagonal center have gap at least $\sin(3\pi/16)\sin(2\epsilon)>1.10\epsilon$, by monotonicity on the strip. Put $a=\pi/8-\rho$, $b=\pi/16-\rho$, where $\rho=4r_*$. Distinct center ranges have direct and reflected half-angle gaps at least $a+2\epsilon$ and $b+2\epsilon$. Their projection gap is at least $0.95(a+2\epsilon)(b+2\epsilon)$, using the sine bound on these lower angles. Subtracting $1.10\epsilon$ gives a decreasing quadratic for $0\le\epsilon\le0.033$ that is positive at $0.033$. The first-coordinate cases also keep their separation at the larger budget, including the residual error when the first value is used in the second tilted reading. These are strict bounds even at $\eta=0.55\epsilon$. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/764138e121cc9e67331a6274d555a0bc8b9af3ce/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-refined-three-read-noise.py)

### Signed-overlap error at the angular buffer scale

`MODEL / ARGUED` The three-read protocol with one common acute gate recovers all labels at $\eta\le1.02\epsilon$ on $|\theta-\theta_0|\le r_*-\epsilon$, with exact reference directions and reliable out-of-range flags. The angular estimate has error at most $1.6\eta$, and the slope error is less than $1.88\eta$ for positive error.

For the input branch $x=0$ and the axial input's final read, use transverse amplitude $a=0.84$ and reference angle $g=0.132$ in the relevant coordinate plane. The planar directions lie in strips of half-width $M=\rho-2\epsilon$ at the diagonals, where $\rho=4r_*<g$. All lie in the calibrated window since $a\cos(\pi/4-g-\rho)<\chi$. If coordinate directions are also candidates, the negative first axis gives a flag and the other three are numeric. The flag then uniquely identifies that axis.

Within one diagonal strip the projection is monotone. The closest points in its two labels are at angles displaced by $\pm2\epsilon$ from the center, and their scalar spacing is at least $2a\sin(\pi/4-g)\sin(2\epsilon)>2.04\epsilon$. For distinct diagonals the direct half-angle distance is at least $\pi/4-\rho$. The reflected half-angle distance is at least $g-\rho+2\epsilon$, where reflection is in the reference axis. The projection difference is at least $2a\sin(\pi/4-\rho)\sin(2\epsilon)>2.04\epsilon$. Axis–diagonal pairs have direct and reflected half-gaps at least $\pi/8-\rho/2$ and $\pi/8-g-\rho/2$. For axis–axis pairs the corresponding bounds are $\pi/4$ and $g$. These spacings exceed $2.04r_*$.

On the nonzero numeric input branch, keep the first coordinate read and give the second reference a transverse amplitude of $0.7$, toward $(j+2k)/\sqrt5$. The residual error after subtracting the estimated axial part is at most $(1+\sqrt{1-0.7^2})\eta$. The gap between residual label ranges exceeds twice this error across the full interval. The first flagged branch and the planar last read work as before, since their fixed separations exceed the new budget. On whichever numeric branch determines the angle, the absolute derivative with respect to $\theta$ exceeds $0.625$. Clipping to the label range and inverting gives the angular bound. The slope bound follows from the maximum derivative of the tangent on the interval.

### The exact ceiling for one axial output read

`MODEL / ARGUED` Fix an axial input, choose a common acute gate, and allow one last scalar read of the resulting output plane. The input data in this subproblem leave all eight output labels and the full buffered angle range possible. Rotate the four diagonal centers to $k\pi/2$ and use the symmetries to give the reference an in-plane angle $\gamma\in[0,\pi/4]$ and transverse amplitude $a\le1$. Let $m=2\epsilon$, $M=\rho-2\epsilon$. The labels on either side of a center are the two closed offset intervals $[-M,-m]$ and $[m,M]$. Assume $0<\epsilon\le\rho/8$.

Since $M\ge3m$, the sum of the two-sided offset set with itself is $[-2M,2M]$. If $\gamma\ge\pi/4-M$, two distinct labels at the adjacent centers 0 and $\pi/2$ have offsets summing to $2\gamma-\pi/2$. Their projections coincide by reflection and both readings are valid. Thus $\gamma<\pi/4-M$. The positive-center points at $\pm m$ give the necessary bound $\eta<a\sin\gamma\sin m$. The two points at $-M$ and $\pi/2-M$ give the further bound $\eta<(a/2)[\cos(\gamma+M)-\sin(\gamma+M)]$. At the negative center $\pi$, the points at $\pi\pm m$ cannot both flag. Hence $a\le\chi/\cos(\gamma+m)$.

Substituting the last bound, the first error bound increases with $\gamma$, while the second decreases. For the first, the derivative of the ratio $\sin\gamma/\cos(\gamma+m)$ has the sign of $\cos m$. For the second, the derivative of the ratio has the sign of $\sin(m-M)-\cos(M-m)$. The two bounds meet at

$$
\tan\gamma_* = \frac{\cos M-\sin M}{2\sin m+\cos M+\sin M}.
$$

Use $a_*=\chi/\cos(\gamma_*+m)<1$. Exactly the closer-side label of the negative center $\pi$ flags, including all its points. The farther side starts at the window boundary, and the other two negative labels have absolute projection at most $a_*\sin(\gamma_*+M)<\chi$. Since $\gamma_*>0.6>M$, each numeric strip is monotone. Within each same-center numeric pair the closest spacing is at the two inner endpoints, with minimum $2a_*\sin\gamma_*\sin m$ at center 0. For pairs in different centers of the same sign, the closest spacing is the prior cos–sin difference at the outer endpoints. Mixed-sign pairs have spacing at least $2a_*\sin(\gamma_*-M)$, strictly larger. Thus the achievable error supremum is

$$
\eta_*(\epsilon)=\frac{\chi\sin\gamma_*\sin m}{\cos(\gamma_*+m)}.
$$

The guarantee takes $\eta<\eta_*$, since closed error intervals meet at equality. As $\epsilon\downarrow0$, the ratio $\eta_*/\epsilon$ tends to $2\chi\tan(\pi/4-\rho)\approx1.116936$. If every output must be numeric, the amplitude bound becomes $a\le\chi/\cos(\gamma-M)$ near the optimum. The limiting ratio is then $2\chi\sin(\pi/4-\rho)/\cos(\pi/4-2\rho)\approx1.022811$. Both limiting ratios follow by taking fixed angles just below $\pi/4-\rho$ and then approaching that angle after taking the small-buffer limit. The ceilings govern the axial branch with one scalar remaining.

### A cutoff at a diagonal center with two output reads

For input $+i$, the first reference $i$ identifies the input even at error $0.01$. Its true value is 1, and every other numeric alternative is at most $0.8$. Both remaining acquisitions can occur after the gate. First use the tilted $\pi/16$ projection of transverse length $1/2$ to identify the diagonal center $\beta$. Different centers have scalar gap at least $\sin(\pi/4-\rho)\sin(\pi/16-\rho)>0.02$ over the whole angular window. Then use an in-plane unit reference at angle $\beta-\arccos(-\chi)$. The reading at $\beta$ is exactly on the cutoff. On the range of offsets $[-\rho,\rho]$ its projection decreases strictly. The two labels on opposite sides of $\beta$ give different flag statuses, for every positive angular buffer. The first post-gate numeric read is monotone on the identified label with derivative in the seed angle of magnitude greater than $1/2.3$. Thus the angle can be estimated with error at most $2.3\eta$. This three-read branch tolerates signed error $0.01$ up to the open collision limit under the reliable-flag hypothesis. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c824ed6ffdc9f054e19a5597c9df0aff414f577a/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-flag-minimax.py)

### Constant numeric error near the collision with a placed cutoff

`MODEL / ARGUED` Consider the known narrow interval $0<\pi/8-\theta\le0.0005$. All 144 labels from the two phases remain distinguishable by three scalar acquisitions and one common acute gate with numeric signed-overlap error $\eta\le0.0005$ and reliable cutoff flags. The numeric error need not decrease with the distance to the excluded collision. The angle estimate has error at most $108\eta$.

At the collision there are eighteen different input directions, the six coordinate axes and the twelve signed plane diagonals. First use the normalized vector $(1000,20,28)$. The negative first coordinate axis is the sole flagged center. The other seventeen center readings lie more than $0.00285$ above the window boundary, with pairwise gaps greater than $0.00565$. For a planar direction in the given angle interval the signed overlap differs from its limiting center reading by at most $0.001$, since the Hopf direction rotates through twice the change in seed angle. The first numeric report therefore determines its limiting center, and the flag determines the negative axis.

If that center is planar, place the second reference in its plane at angle $\beta-\arccos(-\chi)$, where $\beta$ is the center angle and $\chi=1-2e^{-2}$. The scalar prediction crosses the cutoff strictly monotonically at $\beta$. Its flag status identifies the side of the diagonal and hence the initial nominal direction label. Using the first numeric report one can estimate the seed angle by inverting its monotone signed-overlap function on this identified label. The minimum absolute derivative at the limiting center is $8\sqrt2/\sqrt{1000^2+20^2+28^2}$, and its decrease across the angle interval is at most $0.002$. Thus the derivative stays above $1/108$. Choose a common acute gate for that nominal input label. In the limiting frame its four potential outputs are two orthogonal antipodal pairs. The tilted reference of transverse amplitude $1/2$ at angle $\pi/8$ within their plane separates all four, with strict margin after allowing drift and numeric error. This gives the third read.

If the initial limiting direction was a coordinate axis, the first report already gives the exact direction. Apply a common acute gate. The next two acquisitions are the diagonal-center read and the placed-cutoff read in the output plane from the preceding construction. The first determines the center and the second determines its side. Its first numeric read gives an angle estimate with error at most $1.81\eta$ since the absolute derivative on the identified label exceeds $1/1.81$. The full projective label follows by the same input and output conjugation argument.

The flag requirement can be quantified separately. Suppose a report is certainly valid above signed cutoff $-\chi+\xi$, certainly a flag below $-\chi-\xi$, and either type may occur between these two values. Numeric reports still have absolute error at most $\eta$. On the buffered near-collision interval $\epsilon\le\pi/8-\theta\le0.0005$, the placed cutoff separates the two sides for $\xi\le1.36\epsilon$. Its signed derivative with respect to the seed angle has magnitude at least $2\sin(\arccos(-\chi)+0.001)>1.36$ in the two-sided strip. The other references have a fixed positive clearance from the window boundary. This gives the same constant numeric error budget under a cutoff uncertainty that decreases linearly with $\epsilon$.

In this uncertain-cutoff model, recovery from one common gate is impossible if both $\eta\ge\sin(2\epsilon)$ and $\xi\ge\sin(2\epsilon)$. Take the two seed rays with angles $\pi/8-\epsilon$ and $\pi/8+\epsilon$. Their initial Hopf vectors are both $i$, and after any common literal gate their Hopf vector separation is $2\sin(2\epsilon)$. Every scalar projection differs by at most this amount. At any reference, either both candidates can give a flag or both can give a number. A difference of at most $2\xi$ rules out the only obstruction to this alternative, two true projections on opposite strict sides of the cutoff uncertainty band. In the numeric case their midpoint is permitted by the error budget. Matching the report at every adaptive reference produces an indistinguishable transcript, even with arbitrarily many scalar acquisitions. The two separate error budgets control different properties of the measurement.

The placed-cutoff step can use the registered Gaussian acquisition itself if its intercept is the actual log overlap. On the narrow strip the relative angle to that reference is $\arccos(-\chi)+v$, where $|v|\le0.001$. Hence $\tau=-\tfrac12\log((1+\cos(\arccos(-\chi)+v))/2)$ stays in $(0.997,1.003)$, including both sides of the intended cutoff. This lies inside the registered intercept prior $[-0.01,1.02]$. Its derivative in $\theta$ has magnitude at least $\sin(\arccos(-\chi)+0.001)/(1+\cos(\arccos(-\chi)-0.001))>2.5$. On a buffered strip, $|\tau-1|>2.5\epsilon$. The intercept estimate with error below $0.027/z$ therefore classifies the side of this cutoff for $\epsilon\ge0.0108/z$. This construction addresses the deliberately placed cutoff near $\tau=1$. The initial reference still requires the stated flag behavior when a coordinate direction lies outside the calibrated prior. [Joint Gaussian registration](appendix-h-gaussian-clock-joint-registration.md) [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/167419bd02f23a76dc4ae163991ef1a24212a90a/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-near-collision-flags.py)

### Three numeric acquisitions with an arbitrary first out-of-prior report

`MODEL / ARGUED` On the known buffered near-collision band $\epsilon\le\pi/8-\theta\le0.0005$, three numerical acquisitions and one common acute gate recover all 144 labels at signed-overlap error $\eta\le1.411\epsilon$. An acquisition inside the registered log window $[0,1]$ obeys the stated numeric error. Outside it the report may be arbitrary. The protocol tolerates this ambiguity and uses no validity flag. The angle error is at most $0.71\eta$ and the slope error is less than $0.833\eta$ when $\eta>0$.

First use the normalized reference $(1000,20,28)$. Keep the exceptional input direction $-i$ among the candidates for every report. All other seventeen limiting centers are in range with center gaps greater than $0.00565$, and their drift is at most $0.001$. Thus the report allows at most one other limiting center. If none is possible, the direction is already $-i$.

If the other center is a planar vector $D$ in a plane containing $i$, let $T$ be its unit tangent in that plane, signed so that $T\cdot(-i)=1/\sqrt2$. The reference $T$ gives the exceptional input value $1/\sqrt2$, while the two nominal planar labels give $\pm\sin(2\delta)$, where $\delta=\pi/8-\theta$. If the plane is the $jk$ plane, use $-i/2+(\sqrt3/2)T$. The exceptional value is $1/2$ and the two label ranges are $\pm(\sqrt3/2)\sin(2\delta)$. All these reports are in range. The two planar ranges have separation at least $\sqrt3\sin(2\epsilon)>2\eta$. If the other center is a coordinate axis $D$, use $-i/2+(\sqrt3/2)E$, where the unit vector $E$ is perpendicular to both $i$ and $D$. The exceptional value $1/2$ differs from either 0 or $-1/2$ for the other axis. Thus the second reading determines the exact nominal direction, without trusting the first report on $-i$. Choose a common acute gate for that nominal direction.

For a planar input, the four possible output directions still form two orthogonal antipodal pairs. The previous tilted reference in their limiting plane separates them with ample drift and numeric margin. For an axial input, use a unit reference in the output plane making angle $\gamma=\pi/4-0.002$ with the first diagonal center. Set $m=2\epsilon$, $M=0.001$. Each of the eight labels lies at offsets $[-M,-m]$ or $[m,M]$ from one of the four diagonal centers. Every output projection has absolute value at most $\cos(\gamma-M)<\chi$. Within a center, the numeric gap is at least $2\sin\gamma\sin m>2.822\epsilon$. Neighboring centers give a gap at least $\cos(\gamma+M)-\sin(\gamma+M)>0.001411$. Opposite-sign ranges are farther apart. The final valid number therefore determines the output label. The absolute angular derivatives used for inversion on the identified labels exceed $1/0.71$. Clipping to the buffered label range before inversion gives the stated estimation errors.

The three-read count is sharp in this model. No single unit reference is inside the Gaussian intercept prior for every possible initial direction, even with the upper log endpoint 1.02. Put $a=\max_j|r_j|$ for a reference $r$. If $a\ge0.75$ an axis already gives an out-of-prior direction. Otherwise the second-largest absolute coordinate is at least $\sqrt{(1-a^2)/2}$, and the diagonal projection in those two coordinates has absolute value at least $(a+\sqrt{(1-a^2)/2})/\sqrt2$. The endpoint concavity bound for $1/\sqrt3\le a\le0.75$, reduced by the possible drift 0.001, exceeds $1-2e^{-2.04}$. Antipodal symmetry then supplies an invalid direction. The exact common-address sets in the pooled orbit have the property that every direction has a partner whose common-address set is disjoint from its own. An arbitrary first out-of-prior report can mimic that partner. A gate after a single pre-gate report would have to be common to both fibres. Reads confined to the input direction leave its multiple rays unresolved, and no address is common to the entire initial orbit. These are the exclusions for a two-acquisition protocol.

For any number of numeric acquisitions with one common gate, a uniform label guarantee is impossible at $\eta\ge\sin(2\epsilon)$. Use the two seed rays at angles $\pi/8\pm\epsilon$. Before the gate all their Hopf projections coincide, and after the gate their vector distance is $2\sin(2\epsilon)$. At every chosen reference their numeric error intervals intersect if both are in range, and either can mimic the other if it is out of range. Matching these reports recursively gives identical adaptive transcripts. Consequently, for the no-flag model the optimal error is of order $\epsilon$, even if the number of reads increases.

Under the Gaussian calibration with intercept equal to actual log overlap and signed-overlap error below $0.108/z$, the three-acquisition budget holds whenever $\epsilon\ge0.108/(1.411z)$. The sole potentially out-of-prior initial direction is handled as an arbitrary-report case. Each subsequent number is obtained within the calibrated window. Each acquisition here refers to an entire Gaussian intercept estimation, which can use several carrier and time reports. [Joint Gaussian registration](appendix-h-gaussian-clock-joint-registration.md)

### Sharp error supremum with three numeric acquisitions

For $0<\epsilon\le0.0005/3$, the exact three-acquisition error supremum in the no-flag model is

$$
\eta_*(\epsilon)=\sin\gamma_*\sin(2\epsilon),\qquad
\tan\gamma_* = \frac{\cos M-\sin M}{2\sin(2\epsilon)+\cos M+\sin M},\quad M=0.001.
$$

Its limiting coefficient is $\lim_{\epsilon\downarrow0}\eta_*(\epsilon)/\epsilon=2\sin(\pi/4-M)\approx1.412799$. Recovery is guaranteed strictly below the supremum.

Every direction has an axial partner with disjoint common-address set, as the replay checks. Select a direction outside the first reference's prior and its axial partner. Fix a first report that is possible on the axial partner. It is also possible on the entire invalid fibre. Hence a successful three-acquisition policy must take a second pre-gate report on this transcript. On the axial fibre both pre-gate projections are constant for all eight ray labels and the full slope interval. A common choice of the second report leaves all of them possible. There is then only one output acquisition remaining.

Rotate its diagonal centers to multiples of $\pi/2$, and use symmetry to write the reference angle $\gamma\in[0,\pi/4]$ and transverse amplitude $a\le1$. Let $m=2\epsilon\le M/3$. When $\gamma\ge\pi/4-M$, reflection gives coincident projections from two distinct adjacent-center labels. This follows since the two-sided offset set $[-M,-m]\cup[m,M]$ added to itself fills $[-2M,2M]$. For smaller $\gamma$, two valid positive projections at offsets $\pm m$ from the first center require $\eta<a\sin\gamma\sin m$. Two valid positive projections at angles $-M$ and $\pi/2-M$ require $\eta<(a/2)[\cos(\gamma+M)-\sin(\gamma+M)]$. The first upper bound increases in $\gamma$ and the second decreases. Using $a\le1$ and balancing them gives the displayed formula. Invalid reports give no additional power in this model.

For attainment, replace the axial last reference in the explicit protocol by one of full transverse amplitude and angle $\gamma_*$. Its projections are within the valid range since $\cos(\gamma_*-M)<\chi$. The within-center and neighboring-center spacings attain the respective endpoint bounds, by monotonicity of the projections on each strip. Mixed-sign spacings are at least $2\sin(\gamma_*-M)>2\sin m$. All non-axial branches of the protocol tolerate $\sqrt2\epsilon$, which bounds $\eta_*$, by the same first and second numerical margin checks. Hence any $\eta<\eta_*$ is attainable. This yields a sharp Gaussian-only scalar budget in the known narrow angular interval, including arbitrary reports on initial out-of-prior directions. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/5c7e759b4fb164eeeae35f77f8edcbb35276222f/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-numeric-only.py)

### Numeric acquisition across the full angular buffer

`MODEL / ARGUED` The three-acquisition result without reliable out-of-range flags extends to the complete buffered angular interval $|\theta-\theta_0|\le r_*-\epsilon$, with $0<\epsilon\le r_*$. Six possible second references suffice, and the protocol recovers all labels with signed error $\eta\le0.4\epsilon$ on window-valid reports and arbitrary reports outside the window. The angle estimate has error at most $56\eta$.

First use $i$, so a valid report measures the initial first coordinate. Write $A=\cos(2\theta)$, $B=\sin(2\theta)$. The six possible valid report classes have first coordinates $+1,0,\pm A,\pm B$, widened by $\eta$. The known buffer separates these classes, since $A-B\ge\sqrt2\sin(2\epsilon)$ and both planar magnitudes are between 0.6 and 0.8. If the report falls in no class, call this the residual case. Always retain the axis $-i$ and the four planar labels having first coordinate $-A$, restricted in angle to $A\ge\chi$. At the class $-A$, retain those labels over the whole buffered interval. This candidate rule includes every possible state despite an arbitrary out-of-window first report.

Normalize the second reference selected from the table.

| First report class | Reference before normalization |
| --- | --- |
| Residual or $-A$ | $(0,13,6)$ |
| $+1$ | $(-11,21,11)$ |
| $+A$ | $(-5,41,20)$ |
| $+B$ | $(8,29,22)$ |
| $-B$ | $(0,27,20)$ |
| $0$ | $(-40,30,4)$ |

The proof checks the exact range of each second projection on its retained angle interval using the sinusoid $c+p\cos\phi+q\sin\phi$, with $\phi=2\theta$. The enlarged angle window for a fixed buffer is $[\pi/4-0.132+2\epsilon,\pi/4-2\epsilon]$, and invalid planar labels have upper endpoint also bounded by $\arccos\chi$. Divide the buffer range $[0,0.033]$ into 330 cells of width $10^{-4}$. On a cell with endpoints $l,h$, evaluate each label range at buffer $l$, while testing the larger error $0.4h$. Every candidate second projection remains in the valid window. Different limiting centers have disjoint widened intervals by this finite check. Within the zero-coordinate class the four pairs of planar labels sharing a limiting diagonal center have monotone projections on their opposing strips. Their minimum interval gap is bounded below by $\sqrt2(30-4)\sin(2\epsilon)/\sqrt{40^2+30^2+4^2}>0.8\epsilon$. The test therefore covers the whole buffered angular interval, including buffers arbitrarily close to zero.

After two pre-gate readings the initial direction label is known. For the nonzero planar labels with first coordinate $+A,\pm B$, invert the first reading, which is always valid for these labels. For every label with first coordinate $-A$, use the second reference instead, even when the first report lies in the numeric $-A$ class. Its absolute derivative in $2\theta$ is greater than 0.009 on the retained interval. For a planar input in the zero-coordinate class, the second derivative bound follows directly from the last reference's coefficients 30 and 4. Clipping to the label range and inversion give angular error at most $56\eta$. Choose a common acute gate for the direction label. The fixed-frame planar and axial output references previously derived for error $0.55\epsilon$ separate their candidates at the smaller budget. In the axial case the final numeric projection also gives the angle estimate. All reads after the first are within the calibrated window.

For reference, an upper bound for any three-read numeric policy on the full buffered interval follows from the same forced axial branch as in the narrow-angle proof. When $\epsilon\le\rho/8$, put $M=\rho-2\epsilon$, $m=2\epsilon$. A one-read policy for all eight axial outputs must have all projections inside the valid window, since one invalid candidate could imitate another. Thus its reference amplitude satisfies $a\le\chi/\cos(\gamma-M)$. The reflection obstruction gives $\gamma<\pi/4-M$. The two competing error bounds now have numerators $\chi\sin\gamma\sin m$ and $(\chi/2)[\cos(\gamma+M)-\sin(\gamma+M)]$ and common denominator $\cos(\gamma-M)$. The first ratio increases and the second decreases, since their derivative signs are those of $\cos M$ and $-\sin(2M)-\cos(2M)$. They meet at the same $\gamma_*$ as before. Hence the upper supremum of the full three-read protocol is bounded by $\chi\sin\gamma_*\sin m/\cos(\gamma_*-M)$, with asymptotic coefficient $2\chi\sin(\pi/4-\rho)/\cos(\pi/4-2\rho)\approx1.022811$. This upper bound uses the stated window $[0,1]$. Attainment for the complete protocol at that bound remains open. [Pinned replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a64caff47b1668cb71782727385ce65b7037969e/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-hopf-numeric-full-range.py)

## A uniform norm gap on every exact tree-height level {#ou-hopf-exact-tree-level-gap}

Use the two initial signed aligned components of the [two-height construction](appendix-g-zero-pis-signed-pointer.md#ou-hopf-finite-joint-height-windows), retaining all 672 labels. Each A edge has color $c=0$ or $1$ according to the side common to its transported source frame and its target frame. If $a$ is the side of the source frame nearer the marker, the tree transfer gives height increase one whenever $a\ne c$. When $a=c$, height stays constant exactly when the transported direction does not cross the new frame edge, in which case the nearer side is still $a$. Hence every connected component of an exact integer height level uses just one color.

In the 18-base A graph each color has four connected unicyclic blocks of sizes $4,4,5,5$. The exact label replay gives 336 of the aligned directed labels in each color. The corresponding finite graphs on the 54 base states have norm exactly $8$. The replay groups vertices having equal weighted neighbor counts into 11 cells in each color, solves the rational systems at spectral parameter $8$, and supplies a positive integer vector $w$ with $H_{\rm base}w\le8w$. Equality holds on a connected block. In fact every monochromatic adjacency $H_c$ on the actual signed graph satisfies
$$
\|H_c\|\le 8-\frac1{487}.
$$

For the full monochromatic graph over one connected base block, use the lifted weight $w_b$ at base $b$. For a finitely supported real vector $f$ put $u=f/w$. The energy $E=8\|f\|^2-\langle f,H_cf\rangle$ dominates the sum of $w_b w_{b'}|u(s)-u(s')|^2$ over unoriented native edges with their label multiplicities. The finite certificate selects an anchor $a$ in each block and two return words of lengths at most four. Their A products are the identity and their B products do not commute. The paired B loop image is free, so the words act on the anchor fiber as generators of free rank-two orbits. They retain all traversed labels. Writing $F_b=\sum_{s\ {\rm over}\ b}|f(s)|^2$, the energy of the two orbit generators is at least $(4-2\sqrt3)F_a>F_a/2$. Here their energy uses the squared difference of $u$ multiplied by $w_a^2$.

For a fixed word through bases $b_0,\ldots,b_\ell$, weighted Cauchy–Schwarz bounds its endpoint difference energy, summed over the whole source fiber, by charging each of its label positions the coefficient
$$
w_{b_0}^2\sum_{i=0}^{\ell-1}\frac1{w_{b_i}w_{b_{i+1}}}.
$$
The endpoint transport is a bijection on every fiber, so every position charges the corresponding unoriented label energy exactly once, using the genuine inverse pairing. For the two anchor loops let $C_0$ be the largest total coefficient charged to one label pair. It follows that $F_a\le2C_0E$. For every other base $b$ choose a path back to $a$, of length at most three in this certificate. The inequality $(p+q)^2\le2p^2+2q^2$ on the whole fiber gives $F_b\le2(w_b/w_a)^2 F_a$ plus twice its endpoint difference energy. Let $C_1$ be the largest total charge from these paths. Summing the base energies gives
$$
\|f\|^2\le\left[2C_0\left(1+2\sum_{b\ne a}\frac{w_b^2}{w_a^2}\right)+2C_1\right] E .
$$
The bracket is computed by exact rational arithmetic for all eight blocks, retaining inverse label pairs. Its maximum is $535998247578523/1102784505108<487$. This proves the asserted norm bound by symmetry and the nonnegative form comparison.

Every connected component of an exact height level is an induced restriction of one monochromatic graph. Thus uniformly over all levels and on both initial components, the actual level norm is at most $8-1/487$. The estimate applies even to infinite levels.

### A stronger estimate for one or two consecutive positive levels

The narrower strips above height zero admit a sharper bound by retaining the first direction from the nearer frame endpoint. An aligned A step has determinant one at the tree place, and $go$ has even distance from $o$. Since the frame edge has one endpoint at $o$, the nearer side has parity $h$. At height $h\ge1$, the direction toward the marker is one of the four directions other than the inward frame direction. Use types consisting of the relative layer number, the 54 base states and this direction. The tree transfer gives a single successor direction on rises and on flat steps. For a descending step there are four possible directions at the next layer. All labels with the same A destination share that direction, regardless of their B intermediate or end vertex.

For the positive Schur weight indexed by these types, sum the target weights of labels with a common A destination before taking the maximum over its possible directions. Omit moves leaving the strip. The exact replay checks positive integer weights against the row inequalities for both parities of the lower height. It gives norm below $7.328$ for a single positive level, below $11.058$ for two consecutive positive levels and below $12.619$ for three. In particular the two-level bound is below the separate-carrier lower bound $12.163266$.

For three consecutive levels starting at height at least three, retain the first three tree directions. A rise prepends the new direction and forgets the last one, a flat step transports all three, and a decrease uses the four exact reverse possibilities of a rise. The resulting row certificate has $10368$ types per parity and lowers the norm upper bound to $12.194$. The uniform comparison with the separate carrier for arbitrarily wide strips remains open.

### A uniform gap on three consecutive positive heights

For any positive lower height $L$, take $b=1$ when $L$ is odd and $b=2$ when $L$ is even. At relative layer $\ell$, retain the first $b+\ell$ directions of the path to the marker and project that type to the full path at height $b+\ell$. The nearer frame side is preserved because $L-b$ is even. A rise prepends one direction and transports the retained prefix, so its new length is $b+\ell+1$. A flat move preserves the length. A decrease reverses a rise, removes the first direction and transports the remaining prefix by the inverse frame map. Frame transport commutes with truncating a path, and the choice of rise, flat move or decrease depends only on the nearer side and first direction. Thus this projection preserves the full row of labelled moves inside the strip. The argument holds for any fixed width. For equal parities, a target path has $4^{L-b}$ preimages obtained by appending the missing digits. The quaternion reflection $(a,b,c,d)\mapsto(a,b,-d,-c)$ exchanges the two frame sides and preserves the labelled transitions and height changes. Reflecting and then deleting the last digit likewise projects the model starting at height two onto the one starting at height one, with four preimages per type. Each label gives a bijection of the corresponding fibers. Lifting a function to be constant on fibers gives the lower norm comparison, and Cauchy–Schwarz on every labelled edge gives the reverse comparison by taking the $\ell^2$ norm over each fiber. Thus for each width $W$ all the finite full-path models at positive lower height have the same norm $\mu(W)$, which bounds the norm of every actual strip of that width.

For width three the two row models have $4536$ and $18144$ states. Their positive integer Schur weights give upper bounds $20981716581252415/1724887813161718$ and $83926866324884233/6899551252636551$, respectively. The replay checks the exact projection from the $72576$ full-path states at lower height three onto the lower-height-one model, and recomputes the integer row sums with all label multiplicities.

To compare these bounds with the separate signed carrier of norm $\eta$, take histories of four A edges and five B edges in the two covering trees. Multiply the predecessor-triple weights as the histories advance and use the identity for an immediately retraced B pair. In each directed-edge fiber the weights have squared sum at most one. Normalizing each fiber to squared sum one can only increase the quadratic form on a nonnegative vector. The normalized history test is bounded by the two-tree norm. Indeed, extend the histories and weight the forgotten prefixes by the same products. At each fixed depth the squared amplitudes sum to one by summing predecessors. Averaging over depth rectangles on both trees removes the outer layers. The two-tree norm is at most $\eta$ because paired freely trivial returns are signed separate returns.

The lower test on $1461664$ history states holds the B weights and test vector fixed and recomputes the coefficient of each A predecessor weight in the quadratic form. Each A fiber uses the coefficient vector scaled down to the unit Euclidean ball and rounded down. The exact Rayleigh quotient yields $\eta>12.164256079901$. Both strip upper bounds plus $3/20000$ are smaller than this lower bound. Thus every three-layer strip starting at a positive height has norm less than $\eta-3/20000$, also after restriction to any complex-height band.

### The zero-height boundary and the four-layer model

At height zero the marker is the standard endpoint of the frame: the marker has even distance from that vertex, so the other frame endpoint is excluded. Use the empty direction path there. The same full-path rules on heights zero through two give a model with $270$ states for the first two layers and $1134$ for the first three. Exact integer row checks give $\|H_{[0,2)}\|\le5737410846071/500000000000<11.475$. On the first three layers the model gives the actual upper bound $3157373789583/250000000000<12.630$. Its own Rayleigh lower bound exceeds $12.164256079901$, so the finite type model alone cannot certify a three-layer gap at that comparison threshold.

For four consecutive positive heights the common finite model has $18360$ types at lower height one. The integer Rayleigh and row checks give $12.863640569<\mu(4)<12.863640575$. This bounds the finite model, and its upper endpoint also bounds the actual four-layer strip. A sharper comparison with the separate carrier on actual strips requires information about which labelled paths lift coherently.

## An exact finite origin-marker spectrum {#ou-hopf-origin-marker-window-spectrum}

In each of the two signed initial aligned components, restrict to states whose dyadic marker is the standard vertex $o$ and whose ungauged complex squared norm $\sum_i|g_i(\tau)|^2$ is at most $4$. The two induced graphs each have $451008$ vertices. The first has $166544$ directed labels and the second has $165888$. Both adjacency norms are exactly $3$. This is a fixed finite compression of the actual graph with the original signs and label multiplicities. [The two-height construction](appendix-g-zero-pis-signed-pointer.md#ou-hopf-finite-joint-height-windows)

Set $q=22g$. At every odd place these coordinates are integral by the seed and the dyadic label normalization. At the degree-one place over $2$, the primitive four-square bound and the fixed norm $22^2$ make them integral as well. At the degree-two place, the determinant valuation is $2$ and the matrix fixes $o$, so the minimum matrix-entry valuation is $1$. Recovering the quaternion coordinates loses at most one power of $2$. Hence $q\in\mathbb Z[t]^4$ with squared norm $484$. At the quadratic place over $11$, the initial signed left factor is integral and each label factor is a unit quaternion, so every coefficient triple $(a,b,c)$ of $q$ obeys $a\equiv6c$ and $b\equiv2c\bmod 11$.

Lagrange interpolation with real coordinate bound $22$ and complex bound $44$ bounds $|a|,|b|,|c|$ by $41,38,33$. Enumerate pairs of coordinate triples by their cubic-field squares and match complementary pairs summing to $484$. Test the complex cap by exact real-root isolation using $\tau+\overline\tau=-t$ and $\tau\overline\tau=2+t^2$. At fixed determinant valuation $2$, the origin-marker condition is precisely that all local matrix entries vanish modulo $2$. Restoring all coordinate permutations leaves $50424$ signed candidates. Transfer each candidate at each base by a fixed reversible native path to $(52,54)$ and apply the signed reachability test there. The genuine linear-place pole at $11$ and the prescribed odd-root residue class at $2$ distinguish actual vertices from the remaining arithmetic candidates. The modular membership test retains the sign of the representative.

For each member state keep every native move whose exact transported endpoint is again in the window. The B product fixes $o$, so only the 336 labels of color zero can stay in it. The resulting connected components have at most five vertices in the first graph and six in the second. Taking characteristic polynomials of their integer adjacency matrices yields 17 distinct polynomials in the first graph and 20 in the second. In both cases the maximizing polynomial is $x^2(x^2-9)$, occurring eight and forty times respectively. Exact real-root isolation gives lower and upper endpoints equal to $3$ for the maximum. The full spectral edge still requires control of windows at unbounded tree height.

## A height bound for two noncommuting signed returns {#ou-hopf-local-return-height}

Let $h$ be the dyadic tree height of a state in either initial signed aligned component, and let $\eta$ be the norm of the separate signed carrier. If two aligned words of length at most $\ell\ge1$ return to that state and their B products do not commute, then
$$
h<\lceil\ell/2\rceil+\frac{1031+2188\ell}{1000}.
$$
Consequently, at height $h\ge\lceil(4219+5376R)/1000\rceil$ the actual labelled radius-$R$ ball is a ball in a cyclic or trivial quotient of the separate carrier. Its adjacency compression has norm at most $\eta$.

Write $K=\mathbb Q(t)$, where $t^3+2t=1$. Let $g$ be the relative left quaternion. The two signed returns satisfy $U_i=gV_i g^{-1}$ for $i=1,2$. Write $d=\operatorname{dist}(o,go)$ at the unramified quadratic dyadic place. Since the moving edge contains $o$, we have $h\le d$. Each B pair fixes $o$ and has determinant one, so its local matrix is integral. Each A label has quaternion coordinates of denominator dividing two, so $2^\ell U_i$ has an integral local matrix. Indeed the split map, for $\omega^2+\omega+1=0$ and $v=-1-\omega$, sends $(a,b,c,d_0)$ to the matrix with rows $(a+c\omega+d_0v,b+cv-d_0\omega)$ and $(-b+cv-d_0\omega,a-c\omega-d_0v)$.

For a path of $m$ A moves with successive signed products $U_i$, pull the current frame back to $U_i^{-1}E_{x_i}$. Successive edges share a vertex on the same side $c_i\in\{0,1\}$ in both frames, with side zero corresponding to $o$. Join the initial side-zero vertex, the successive shared vertices and the final side-zero vertex by paths inside the frame edges. The length is $c_1+\sum_i|c_{i+1}-c_i|+c_m=2r_1$, where $r_1$ counts runs of consecutive ones in the side sequence. Hence $\operatorname{dist}(o,Uo)\le2r_1\le2\lceil m/2\rceil$. The determinant-one elementary divisors then give minimum matrix entry valuation at least $-r_1$. For the two returning paths let $K_1$ be the larger of their two run counts. This gives $K_1\le\lceil\max(m_1,m_2)/2\rceil$.

The lattice elementary divisors give a local decomposition of $g$, up to scalar, as $k\,\operatorname{diag}(2^d,1)\,k'$ with $k,k'$ integral and invertible. If $d>K_1$, the lower-left entry of each $k'V_i(k')^{-1}$ is divisible by $2^{d-K_1}$ because conjugation by the diagonal scales it by $2^{-d}$. Thus the two B matrices are upper triangular modulo $2^{d-K_1}$. Their commutator has diagonal entries one modulo the same ideal. In particular, with $[V_1,V_2]=V_1V_2V_1^{-1}V_2^{-1}$, the trace difference
$$
\alpha=\operatorname{tr}([V_1,V_2])-2=\operatorname{tr}([U_1,U_2])-2
$$
has valuation at least $d-K_1$ there.

The number $\alpha$ is an algebraic integer. At the quadratic dyadic place the B matrices are integral, and at odd places the normalized quaternion coefficients are integral. At the degree-one dyadic place, any norm-one quaternion has minimum coordinate valuation at least $-1$. In fact an integral primitive four-vector has sum of squares nonzero modulo eight, giving the bound after scaling to norm one. The trace of the commutator, which is twice its scalar coordinate, is therefore integral at that place as well. At the real embedding the commutator is a unit quaternion, and its trace is two only when it is the identity. Hence $0<|\alpha(t)|\le4$.

At a nonreal embedding, use the standard two-by-two complex matrix $M_e$ of each signed A factor. The rational certificate assigns a positive Hermitian matrix $P_x$ to each of the $18$ A vertices. With $r=1461/1000$, all $72$ signed transitions $e:x\to y$ satisfy $r^2 P_x-M_e^*P_yM_e\succ0$. The replay isolates the real root $t$ and $\sqrt{8+3t^2}$ in rational intervals and checks both positive diagonals and the determinant of every matrix inequality. It binds the transitions to all $672$ native labels. The other nonreal embedding is conjugate and has the same closed-word spectral radius.

Composition bounds the transport from the $P_x$ norm to the $P_y$ norm by $r^m$ for a path of length $m$. A closed path returns to the same norm, so its spectral radius is at most $r^m$. Reverse words are the actual signed inverses. The commutator is therefore a closed path of length $2(m_1+m_2)$. One-step returns are absent and two-step returns have identity A product, so noncommutation requires $m_1,m_2\ge3$.

For $Q=r^{2(m_1+m_2)}$, the commutator matrix has determinant one and eigenvalue moduli at most $Q$. Thus
$$
|\alpha(\tau)|\le Q+2+Q^{-1}=Q(1+Q^{-1})^2<\frac{10213}{10000}\,Q.
$$
The last inequality follows from $(1+r^{-12})^2<10213/10000$. If $d>K_1$, use $K_1$ in the preceding local divisibility argument. The quadratic dyadic contribution to the absolute field norm is at least $2^{2(d-K_1)}$, while the real and two complex bounds give an upper bound of $(10213/5000)^2 r^{4(m_1+m_2)}$. The rational comparisons $(10213/5000)^{1000}<2^{1031}$ and $r^{2000}<2^{1094}$ yield
$$
h\le d<K_1+\frac{1031}{1000}+\frac{547}{500}(m_1+m_2).
$$
The same bound is immediate for $d\le K_1$.

### A simultaneous complex and dyadic return bound

Write $r_C=\operatorname{dist}(o_{\mathbb H},L_x^{-1}gL_z o_{\mathbb H})$ and $s=\lceil\log_2\cosh r_C\rceil$, as in the two-height window. The gauge at each native vertex has the form $L=(w+1+\tau u)/\sqrt{2w(w+1)}$ with $w=\sqrt{1+\tau^2}$ of positive real part and $u$ a real pure unit quaternion. Put $q=|w|^2=\sqrt{1+3t^2+t^4}$, $p=\operatorname{Re}w=\sqrt{(q-1-t^2/2)/2}$ and $v=1+q+2p$. The squared Hilbert–Schmidt norm divided by two is $(v+2+t^2)/(2\sqrt{qv})<97/72$. The replay bounds the radicals by rational squaring on $453/1000<t<454/1000$. Since this is a determinant-one gauge, its operator norm and that of its inverse are both below $3/2$.

The Hermitian forms above also lie between $(11/30)I$ and $(53/30)I$, so the Euclidean norm of a length-$m_i$ A product is less than $(11/5)r^{m_i}$ with $r=1461/1000$. After gauging, bound the A product by $A_i=(99/20)r^{m_i}$. For the gauged B product use $B_i=(20/3)^{m_i}$. In fact each short step has displacement cosine below $17/5$. Its squared operator norm is the larger root of $z+z^{-1}=2\cosh d_{\rm short}$, so two short steps have operator norm below $20/3$. For $m_i\ge3$ the rational inequality gives $A_i/B_i<1/16$.

Use unitary changes of basis in the complex return relation so that $U_i=D V_iD^{-1}$ with $D=\operatorname{diag}(e^{r_C/2},e^{-r_C/2})$ for the gauged matrices. For the additive commutator $X=V_1V_2-V_2V_1$, one has $\det X=2-\operatorname{tr}([V_1,V_2])=-\alpha$. The upper off-diagonal entry of $X$ has modulus at most $2A_1A_2e^{-r_C}$ by conjugation, and the lower at most $2B_1B_2$. The diagonal entries are opposites. Either has modulus at most $2A_1A_2$ by conjugation. Expanding a diagonal entry as a difference of two products of upper and lower entries gives the second bound $(A_1B_2+A_2B_1)e^{-r_C}$. Combining these bounds gives
$$
|\alpha(\tau)|<\frac{17}{4}\left(\frac{99}{20}\right)^2\left(r\frac{20}{3}\right)^{m_1+m_2} e^{-r_C}.
$$
The nonzero integral field norm and the dyadic divisibility above give $|\alpha(\tau)|\ge 2^{\max(d-K_1,0)}/2$. The power comparisons $(17/2)(99/20)^2<2^8$ and $(20r/3)^{10}<2^{33}$ yield
$$
\frac{r_C}{\log 2}+\max(d-K_1,0)<8+\frac{33}{10}(m_1+m_2).
$$
Since $s-1<r_C/\log 2$ and $h\le d$, all returns of length at most $2a$ have commuting B products if $5(s+\max(h-a,0))\ge45+66a$. For all returns of length at most $2R+1$ the corresponding sufficient condition is $5(s+\max(h-R-1,0))\ge78+66R$. These criteria can be used at a vertex whenever they give a larger radius or polynomial degree than the dyadic condition alone.

Every labelled identification in a radius-$R$ ball is tested by a rooted return of length at most $2R+1$, including the edges between boundary vertices. At height $h\ge\lceil(4219+5376R)/1000\rceil$ all such returns commute in their B projection. That projection is injective on the actual return subgroup and takes values in the free B loop group. The subgroup generated by the short returns is therefore cyclic or trivial. Taking the quotient of the separate carrier by this subgroup gives exactly the same labelled ball. Intervals of powers of a generator lift finite test vectors with asymptotically unchanged adjacency quadratic forms, so the cyclic quotient has norm at most $\eta$.

### Consequences for finite escaping windows

Let $Y$ be an induced region, with finite or infinite vertex set, and fix $v\in Y$. For $a\ge1$ assume $h(v)\ge\lceil(1031+5376a)/1000\rceil$ or the mixed height condition holds. All rooted returns of length at most $2a$ generate a cyclic or trivial subgroup by the short-return height bound and faithful B projection. In its quotient of the separate carrier, take the induced inverse image $Z$ of $Y$. The adjacency $A_Z$ has norm at most $\eta$. Each actual returning label word of length $k\le2a$ lifts to a closed word in that quotient. Such a lift stays in $Z$ exactly when the actual word stays in $Y$. Conversely every closed lifted word in $Z$ projects to one in $Y$. The same quotient gives equality of the diagonal moments for all $0\le k\le2a$, with all label multiplicities.

For any polynomial $p$ of degree at most $a$, expand $|p|^2$ in those moments. This gives $\|p(H_Y/\eta)\delta_v\|_2=\|p(A_Z/\eta)\delta_{v'}\|_2\le\max_{[-1,1]}|p|$. The polynomial height threshold is three or four integer levels below the full-ball threshold. For $\lambda>\eta$ put $\theta=\operatorname{arcosh}(\lambda/\eta)$, let $P_\lambda$ project onto $|x|\ge\lambda$, and set
$$a_v=\max\!\left(0,\left\lfloor\frac{1000h(v)-1031}{5376}\right\rfloor,\left\lfloor\frac{5s(v)-45}{66}\right\rfloor,\left\lfloor\frac{5(s(v)+h(v))-45}{71}\right\rfloor\right).$$
Using $p=T_{a_v}$ bounds $P_\lambda(v,v)$ by $\operatorname{sech}^2(a_v\theta)$, also valid for $a_v=0$ by $P_\lambda(v,v)\le1$. Cauchy–Schwarz bounds pointwise mass of every vector $u$ in its range by $|u(v)|\le\operatorname{sech}(a_v\theta)\|u\|_2$. Summing the diagonal estimate gives
$$\operatorname{rank}P_\lambda\le\sum_{v\in Y}\operatorname{sech}^2(a_v\theta).$$
If the sum is less than one this gives $\|H_Y\|<\lambda$ for finite $Y$, and $\|H_Y\|\le\lambda$ for infinite $Y$. For a finite nonempty region with $a=\min_{v\in Y}a_v\ge1$, apply the rank estimate at its largest absolute eigenvalue if this exceeds $\eta$. It gives
$$\|H_Y\|\le\eta\cosh\!\left(\frac{\operatorname{arcosh}\sqrt{|Y|}}{a}\right).$$
The same bound holds when $\|H_Y\|\le\eta$. In a fixed bounded-complex escaping band, component size $\exp(o(\min h))$ uniformly in the component suffices for an upper bound tending to $\eta$. The height profile gives the displayed finer criterion when the minimum-height bound is too weak. The existence of actual escaping components with excess norm remains open.

### A centered two-moment spectral profile

For the full signed graph write $M_1=(H^2)_{vv}$ and $M_2=(H^4)_{vv}$. Both are determined by the native base type. The exact $54$-row replay counts $800$ identity returns among $1120$ closed base words of length two. At length four it finds $46592$ identity returns among $121664$ closed base words. A nonidentity central or sign mismatch cannot return. For the $7200$ words with both factors noncentral, the squared normalized traces disagree in the cubic field, which excludes conjugacy. All $672$ labels and their $336$ inverse pairs are retained. The maxima are $30$ and $2144$, respectively. The first moment sums squared edge multiplicities, so double labels can make it exceed the maximum labelled degree $28$.

For the induced region $Y$ let $d_1=(H_Y^2)_{vv}$ and $\nu=(H_Y^4)_{vv}-d_1^2$. Symmetry writes $\nu$ as the sum of the squares of the off-diagonal entries of $H_Y^2$ in row $v$. Deleting paths can only decrease each entry, so $d_1\le M_1$ and $\nu\le V=M_2-M_1^2$. The individual even-moment bounds also give $P_\lambda(v,v)\le \min(M_1/\lambda^2,M_2/\lambda^4)$.

Put $L_1=\lambda^2$. If $a_v\ge2$ and $L_1>M_1$, take $c=d_1-\nu/(L_1-d_1)$ and use the polynomial $(u^2-c)T_{a_v-2}(u/\eta)$. The killed-moment quotient transfers its squared norm exactly. In the quotient the Chebyshev factor has absolute value at most one. The squared norm of $(H_Y^2-c)\delta_v$ equals $\nu+(d_1-c)^2$, while on $|u|\ge\lambda$ the squared polynomial is at least $(L_1-c)^2T_{a_v-2}(\lambda/\eta)^2$. Dividing and substituting $c$ gives the factor $\nu/(\nu+(L_1-d_1)^2)$, which increases with $\nu$ and $d_1$. Consequently
$$
P_\lambda(v,v)\le\frac{V}{V+(\lambda^2-M_1)^2}\,T_{a_v-2}(\lambda/\eta)^{-2}.
$$
The minimum of the applicable pointwise bounds can be summed in the rank test. In the conditional example $\lambda/\eta=17/16$, $h\ge55$ and $\eta>12$, the uniform exact replay certifies every region with at most $1059$ vertices. The uncentered moment bound with the same inputs certifies up to $862$ vertices.

The signed half-word census through length six finds no returns of lengths one, three or five and finds $3716960$ central identity returns among $19951840$ six-step closed base words. The sixth diagonal moment therefore has a base-dependent ceiling $M_6$, with maximum $187060$. For $J=H_Y$ write $m=(J^2)_{vv}$, $n=(J^4)_{vv}$ and $p=(J^6)_{vv}$. All odd moments through five vanish for every induced $Y$. The polynomials $1,u,u^2-m,u^3-(n/m)u$ are orthogonal under the local spectral law, with squared norms $1,m,V=n-m^2,W=p-n^2/m$. If $m=0$ or $V=0$, the law has no tail beyond $\sqrt m$.

At $\ell=(17/16)(3041/250)<\lambda=(17/16)\eta$, write $L=\ell^2$ and $K_2=1+L/m+(L-m)^2/V$. When $n/m<L$ and $W>0$, the degree-three evaluation polynomial at $\ell$ is positive and increasing from $\ell$ onward. Its squared norm and value at $\ell$ both equal $K_2+L(L-n/m)^2/W$. Use $W\le M_6-n^2/m$ to lower bound this sum by $K_3$. If $W=0$ then the local law is supported on $0,\pm\sqrt{n/m}$, so its tail is zero when $n/m<L$. For $n/m\ge L$ use the quadratic estimate. The killed moments therefore bound the positive diagonal tail by the smaller applicable reciprocal of $K_2T_{a_v-2}(\lambda/\eta)^2$ and $K_3T_{a_v-3}(\lambda/\eta)^2$.

For the sharper scan, let $Q$ be the adjacency with $v$ removed and $b$ the column of edges from $v$. Set $g=Qb$ and $s=Qg$. The first-return decomposition gives $V=\|g\|^2$ and $W=\|s\|^2-V^2/m$ for the induced graph. Use $g_*,s_*,V_*,F_*=\|s_*\|^2$ for the full graph. If omitted neighbors account for $M_1-m$ in squared edge multiplicity, let $g_w$ be the full two-step vector through each such neighbor. Positivity bounds the losses in $V$ and $\|s\|^2$ below by the sums of $\langle g_w,g_*\rangle$ and $\langle Qg_w,s_*\rangle$, respectively. The replay minimizes each sum over the specified missing multiplicity. It also bounds the loss in $\|s\|^2$ below by $\sum_{u:g_*(u)>0}r_u(g_*(u)^2-g(u)^2)$ with $r_u=(Q^2g_*)_u/g_*(u)$ computed on the full graph. This follows from $2xy\le x^2+y^2$ after weighting by the full two-step vector. Fill the smallest $r_u$ first up to capacity $g_*(u)^2$ to bound the loss for any given $V_*-V$.

Use the larger of the two lower bounds on the loss in $\|s\|^2$ to bound $W$ above. The exact scan of $67342$ moment pairs across ten full profiles gives a minimum inverse positive-tail bound greater than $2294$ when $a_v\ge10$. Nonnegative adjacency has norm equal to the top of its spectrum, so every finite induced region with at most $2294$ vertices and $h(v)\ge55$ has norm strictly below $17\eta/16$.

A complementary Chebyshev factor further reduces the positive tail. Take $E=(13.278848)^2>\eta^2$ and $\ell=(17/16)(24331/2000)<\lambda$. On the transferred spectrum the weight $1-z^2/\eta^2$ is bounded by $1-z^2/E$. For polynomials up to degree two a Gram upper bound under this weight has even block with entries $r_0=1-m/E,\ r_2=m-n/E,\ r_4=n-n^2/(mE)$ and odd entry $r_2$. Only the top even diagonal is enlarged, using $mp\ge n^2$. The weighted norms of the evaluation kernels of degrees one and two are bounded by $K_{w,1}=1/r_0+\ell^2/r_2$ and $K_{w,2}=K_{w,1}+(\ell^2-r_2/r_0)^2/(r_4-r_2^2/r_0)$. The variance denominator is positive, and $r_2/r_0\le m$ makes the kernels positive and increasing above $\ell$.

For $j=2,3$ put $k=10-j$ and $D_k(y)=(y^2-1)U_{k-1}(y)$ with $U$ the Chebyshev polynomial of the second kind. The exact identity $T_k^2+(1-y^2)U_{k-1}^2=1$ bounds $(A T_k+B D_k)^2$ by $A^2+(1-y^2)B^2$ on $[-1,1]$. Use the degree-$j$ original evaluation kernel times $T_k(17/16)$ for $A$ and the degree-$(j-1)$ weighted kernel times $D_k(17/16)$ for $B$. The polynomial has degree at most ten, and above $\lambda$ its value is at least its squared-norm upper bound $T_k(17/16)^2K_j+D_k(17/16)^2K_{w,j-1}$. With the first-return scan, the minimum larger applicable denominator is strictly between $2448$ and $2449$. Thus the same height and threshold certify every finite induced region of at most $2448$ vertices.

### Uniformly finite marker fibers in a complex band

Fix the base $(x,z)$, the dyadic marker $go$, and a cap $\cosh r\le B$. For two left factors $g,g'$ in this fiber put $k=g^{-1}g'$. It has norm one and fixes the standard dyadic vertex, so its local split matrix at the quadratic place is integral. Inverting the split formula costs at most one factor of two. At the degree-one place the primitive four-square bound has the same consequence. At odd places the only possible denominator of $k$ divides $11^2$, as both seed denominators belong to $\{44,88\}$. Therefore $242k\in\mathbb Z[t]^4$.

In the complex gauge write $k=L_z Z^{-1}Z' L_z^{-1}$. Each endpoint has complex displacement at most $r_{\max}=\operatorname{arcosh} B$, so the operator norm of $k$ is at most $16e^{r_{\max}}\le32B$. The real quaternion coordinates are bounded by one. Cubic interpolation thus bounds every integer coefficient of $242k$ by $11616B$. For a fixed $g$ the map $g'\mapsto k$ is injective. There are at most $C(B)=(2\lfloor11616B\rfloor+1)^{12}$ distinct signed states per base and marker.

A region in this complex band that visits $m$ different markers has at most $54C(B)m$ states. Since $h\le H_0$ implies the marker is in the radius-$(H_0+1)$ tree ball, the total number of such states is $O_B(4^{H_0})$. For fixed-width escaping windows the subexponential-size condition can now be checked by counting the distinct markers in each connected component.

## A tighter norm bound from four directions and the B incidence tree {#ou-hopf-four-direction-upper}

For the signed aligned graph, the separate norm $\eta$ and both initial relative norms are less than $13.620812$. Use the local tree frames above and retain the nearer side and the next four directions toward an infinite end. Across an A update, the continuing directions are carried by the successive integral frame changes. A step toward the retained side can expose one unrecorded direction, so every allowed continuation must enter the reciprocal-weight test. There are $9216$ A types. The base label graph splits into $200$ oriented rectangles indexed by the A edge and odd B vertex. Each such rectangle is a Cartesian product of its two sets of even B sites.

When A and B states are separate, choose the end at cumulative A product $U$ to be $U\xi_0$ for one fixed $\xi_0$. For the relative signed graph at marker $go$, use the probability law on tree ends obtained from the uniform first direction and uniform nonbacktracking continuation. An A isometry carries this law to the corresponding law at the next marker. At fixed A state all the even sites incident to a lifted odd B site have the same marker, since the B double step fixes the standard vertex. Thus one can integrate the rectangle bounds using a common end on each such star.

For a rectangle at odd site $j$, let $F,G$ be the sums of test values over its two incident even-site sets. Apply $2FG\le wF^2+w^{-1}G^2$ with reciprocal positive coefficients along its A edge and inverse. At fixed A type this leaves a positive quadratic form on each B incidence star. Its matrix is the sum, over the relevant rectangles, of $w$ times the outer product of the even-site indicator on that side of the rectangle. Retain the diagonal entries. The B incidence graph before compression is a union of trees by the free reduction test for signed B products. Orient each such tree from a root. For each odd star choose the stored positive vector for its parent even site and apply the positive row-ratio bound to allocate that star's quadratic form to its even sites. A nonroot site has one parent star and receives the charges from all its child stars. A root receives only child-star charges.

The replay updates both the positive vectors and the rectangle weights. It checks $140800$ reciprocal cases and all $152576$ possible summed charges, including the root cases. The maximum exact charge is
$$
\frac{30131683684290602986782189968933393592703}
{2212179812206886641905188165230000000000}<13.620812 .
$$
The quadratic form comparison, with the end law integrated in the relative graph, gives the bound including all signed states and label multiplicities. The comparison of the exact separate norm with the four-layer finite model is still open.

### A limitation of two short end prefixes

For a separate test, choose an end on each track, with the B end on its incidence covering tree. Retain one A direction and two B directions. One extra A direction and two extra B directions jointly determine every retained successor of a source type. Using a single extension across all outgoing labels gives $4128$ types and $39632$ allowed whole-row choices. The integer replay gives a nonzero vector supported on $3676$ types such that the largest allowed row image at every type is at least $31/2$ times its weight. Selecting a maximizing row at each type gives a nonnegative matrix with spectral radius at least $31/2$. Any Schur estimate required to hold for every row of this finite family is therefore at least $31/2$. This gives an obstruction to this entire unweighted row family.

For one fixed dyadic end $\xi$, replacing the A coordinate of the separate graph by $U\xi$ gives a quotient with the same norm $\eta$. Indeed, the right action of the A-end stabilizer on signed cumulative products commutes with the native left updates. The stabilizer is amenable because in the local split representation it is upper triangular up to a change of basis. Taking the $\ell^2$ norm on each fiber gives one norm inequality. In the reverse direction, a finite test on the quotient can be spread over a finite Følner set in the stabilizer. Each retained native label acts on that set by a fixed translation when fiber representatives are chosen, so its quadratic form converges to that of the quotient. This auxiliary quotient retains the exact B products and each label multiplicity. The central A sign can act trivially on its end coordinate.

### A smaller separate bound using Busemann heights

On the separate graph retain the exact A cumulative product $U$ and the B vertex in its incidence tree. Fix one end on each track. On A let $a$ be the smaller Busemann height of the endpoints of $U^{-1}E_x$ relative to the fixed end, where height increases away from that end. On B let $b$ be the Busemann height of the even site. The A height change is the corresponding frame rise, flat step or descent. The B change is zero for a retraced pair, and is $2-2q$ otherwise, where $q$ is the length of the common initial segment of the B double step and the old path toward the end.

Retain three directions on each arm, giving $159744$ types and $1558272$ whole-row choices. Give a vertex of type $i$ weight $w_i(7/10)^a(3/4)^b$. A row ratio weights each target by its two labelled changes in height. This is a positive weight defined on the entire separate graph, and all native rows are covered by the same common-extension comparisons. The replay checks the row ratios as exact rationals and gives
$$
\eta\le\frac{36719013457101019}{2765225834738640}<13.278848 .
$$
The two height factors use the exact separate coordinates. The relative-graph bound comes from the reciprocal rectangle certificate above.
