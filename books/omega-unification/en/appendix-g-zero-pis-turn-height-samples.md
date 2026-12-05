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

Keep the same one-turn clock, and allow the two intermediate backward angles to vary in \(d_0<d_1<d_2<d_C=H^{-1}(-C)\). For a proposed speed ratio \(k>1\), define
$$
 A_k=\frac{\alpha+k\delta}{k-1},\qquad
 B_k=\frac{\alpha+kA_k-e(A_k)}{k-1}.
$$
The latest window requires \(d_1\ge A_k\). If \(d_1=A_k\), the shortest backward-angle endpoint permitted by the middle window is \(B_k\). Tail tracking requires \(e'(d_2)\le k\).

The replay isolates a root \(k_0\in(8.250111666,8.250111667)\) of \(e'(B_k)-k\). Throughout that bracket \(d_0<A_k<B_k<d_C=H^{-1}(-C)\), \(e'(A_k)<k\), and \(\alpha+A_k-e(A_k)>0\). Since \(A_k'<0\),
$$
 B_k'=\frac{(k-e'(A_k))A_k'}{k-1}
       -\frac{\alpha+A_k-e(A_k)}{(k-1)^2}<0.
$$
The monotonicity of \(e'\) makes \(e'(B_k)-k\) strictly decreasing there. At the root, use \(d_1=A_{k_0}\) and \(d_2=B_{k_0}\). The two late window speeds and the largest tail tracking speed all equal \(k_0\). The launch window speed is strictly between one and \(k_0\), and the one-turn speed is at most \(\rho<1.223\), as checked on the bracket.

Any construction in this family with speed bound \(k\le k_0\) also satisfies the bounds at \(k_0\). Its terminal window forces \(d_1\ge A_{k_0}\), tail tracking forces \(d_2\le B_{k_0}\), and the middle window forces \(d_2\ge(\alpha+k_0d_1-e(d_1))/(k_0-1)\). The last expression is strictly increasing in \(d_1\) from \(A_{k_0}\) to the chosen \(d_1\), because \(e'(x)<e'(d_2)\le k_0\) on that interval. Consequently \(d_2\ge B_{k_0}\), with equality forcing \(d_1=A_{k_0}\). The latest window then needs speed \(k_0\). This gives the minimum within the stated family.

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

The full first-height preimage gives a stronger rule. Sample at remaining time \(u_1=0.3375\) and allow absolute error \(\eta=0.00005\) in each report. At speed ratio \(\lambda=6.25\), the following interval certificate distinguishes all 128 native matches for every registered common duration. The first time is feasible since \(u_1<R/\lambda\). All second times lie in the grid \(\{j/2000:55\le j\le669\}\) and are smaller than \(u_1\).

Divide the possible first reports into 2000 bins of width \(0.001\) covering \([-1,1]\). At a bin boundary either adjoining rule applies. For each of the three profiles separately, subdivide the first remaining-angle range \([u_1,\lambda u_1]\) with the mesh \(1/4000\), clipped at its right endpoint. The exact native harmonic formula on each leg is
\[
 a+\sqrt{B^2+C_1^2}\cos(2p-\operatorname{atan2}(C_1,B)),
\]
where \(p\) is forward progress on that leg and the leg height is \(a+B\cos(2p)+C_1\sin(2p)\). Intersect each angular cell with every leg it meets and compute an outward-rounded interval for the height. The replay bounds the first true heights inside \((-0.9999,0.9999)\), so every report is covered. For a report bin \(I\), keep the angular cells whose height intervals meet \(I+[-\eta,\eta]\), and join consecutive retained cells. These unions enclose every compatible first angle. If one turn count has no remaining candidate angle, the first report suffices.

For a first-angle component \([a_1,b_1]\), any possible angle at second time \(u_2<u_1\) must lie in
\[
 [u_2,\lambda u_2]\cap[a_1-\lambda(u_1-u_2),b_1-(u_1-u_2)].
\]
The first interval follows from reaching the endpoint on time. The second follows by applying the speed bounds between observations. Enclose the height image of each resulting interval by the same leg formula. The second observation time is the first grid time at which every one-turn height interval is at distance greater than \(0.0004\) from every two-turn height interval. With the stated reading errors, expanding both sets by \(\eta\) keeps them disjoint. Find the turn count by testing which set contains the second report.

The replay verifies that this rule terminates on every bin. In 1306 bins the first reading excludes at least one turn count. In the other 694 bins a certified second time exists. The interval construction uses the endpoint and speed constraints only, so it also covers every feasible registered duration.

## Two adaptive readings at speed ratio 6.3 with registered launch

The common registered duration provides a constraint from each endpoint. Let \(S\) be \(L\) or \(R\), and use the remaining times \(u_1>u_2>0\) and backward angles \(d_1,d_2\). The exact attainable pairs for this route and duration \(T\) satisfy
$$
 T-u_1\le S-d_1\le\lambda(T-u_1),\qquad
 u_1-u_2\le d_1-d_2\le\lambda(u_1-u_2),\qquad
 u_2\le d_2\le\lambda u_2 .
$$
These inequalities follow by integrating speed over the three consecutive intervals. Conversely, using the corresponding mean speed on each interval attains the pair. This applies when an interval crosses a native leg join, since the speed may vary within a leg.

For each duration cell \(T\in[t_0,t_1]\), intersect the first-angle range with
$$
 [\max\{u_1,S-\lambda(t_1-u_1)\},\ \min\{\lambda u_1,S-(t_0-u_1)\}].
$$
Recompute the outward-rounded height image of each clipped angle cell. A retained first-angle component \([a_1,b_1]\) yields the following bound at the second reading, with \(\Delta=u_1-u_2\).
$$
 \max\{u_2,a_1-\lambda\Delta,S-\lambda(t_1-u_2)\}
 \ \le d_2\le\
 \min\{\lambda u_2,b_1-\Delta,S-(t_0-u_2)\}.
$$
Intersect with every native leg that can contribute, enclose the height image, and require every cross-class pair of intervals to have separation above \(0.0004\).

At \(\lambda=6.3\), use the same first remaining time \(u_1=0.3375\), first-height bins of width \(0.001\), and angular mesh \(1/4000\). Partition \([R/6.3,L]\) into 32 equal duration cells. The replay covers all 64,000 duration and first-report cells. In 49,433 cells the first report excludes at least one class. Each of the other 14,567 cells admits a second reading, using the grid \(j/2000\) with the chosen indices from 259 through 447. Hence all 128 matched pairs are distinguished with absolute error at most \(0.00005\) per height reading and exact registered sample times.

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

At registered duration \(T=21/25\) and speed ratio \(k=159/25\), every first remaining time \(U\in[0,267/800]\) can be defeated by an exact common first height. For \(3313/10000\le U\le267/800\), the common report is \(h=-27327/100000\). This extends the excluded near-finish interval toward the first time \(U=0.33412\) used by the verified strategy at this duration.

Use the short backward angles \(x=H^{-1}(h)\) and \(z\) on its last and first legs, respectively. The long path can use \(B=\alpha+x\) on the shared prefix or \(E=\alpha-e(x)\) on its extra arc. Indeed \(G(\alpha-u)=G(u)\) and \(G(e(x))=H(x)\). All four first positions fit the launch and finish speed bounds throughout the stated interval.

At a second remaining time \(v\le1/50\), use first positions \(x,E\) and take the second angles \(s=\max(v,e^{-1}(v))\) and \(e(s)\). Both lower reachable endpoints are \(v\) because \(x<E\) and \(E-kU+(k-1)/50<0\). The inverse derivative bound \((e^{-1})'\le v_G/w\) gives \(s-v\le(v_G/w-1)v<x-U\) and \(s\le kv\). The long second angle fits the upper endpoints since \(\max(1/50,e(1/50))<E-U\) and convexity gives \(e(v)/v\le 50e(1/50)<k\) for \(v>0\). At \(v\ge\alpha/(k-1)\), use first positions \(x,B\) and choose \(s=\max(v,x-k(U-v))\), \(\alpha+s\) as in the earlier common-prefix construction.

For \(1/50\le v\le111/500\), use the inward reachable-angle intervals and the continuity argument from the early first-reading obstruction. Each of 3,427 checked rectangles admits a pair of first positions, one per route, with intersecting attainable second heights. Every certified overlap is wider than \(6.67\times10^{-8}\). Since \(111/500>\alpha/(k-1)\), the three cases cover every second query.

The final coincident suffix at ratio 6.35 is also feasible at 6.36. The trough construction at 6.36 applies from \(U=7/25\) through \(U=0.33133\), as checked by the same inequalities for the maximum lag, the reachability bounds, and the prefix cutoff. This overlaps the new interval.

For \(0.45\le U\le T\), take a first report on the common prefix with short backward angle \(x=\max(U+0.02,L-k(T-U))\) and long angle \(B=x+\alpha\). Here \(T+0.02<L\), so \(T-U\le L-x\le k(T-U)\). The inequalities \(0.45+0.02<k(0.45)-2\alpha\) and \(L+2\alpha<kT\) give \(x\le kU-2\alpha\). Thus the remaining-time bounds hold for both positions. After this report the same two positions serve all continuations. At \(v\ge V=\alpha/(k-1)\), choose \(s=\max(v,x-k(U-v))\) and \(\alpha+s\) on the prefix. At \(v\le V\), use \(s=\max(v,e^{-1}(v))\) and \(e(s)\) on the tails. Both lower endpoints are \(v\) since \(B-kU+(k-1)V\le0\). The short upper endpoints hold by the inverse derivative bound and \(s-v\le\max(s-e(s))<0.02\le x-U\). The long upper endpoints hold by \(e(V)<kV\) and \(\max(V,e(V))<\alpha+0.02\le B-U\).

This construction overlaps the previously excluded \([0.3343,0.46918]\). At \(T=0.84\), any two-reading strategy that succeeds at speed ratio \(6.36\) must therefore make its first reading in \((0.33375,0.3343)\). The verified strategy uses \(0.33412\). [Archived replay](https://github.com/the-omega-institute/trureturing-experiments/pull/903/files)

## A two-reading table at speed ratio 6.3601

At \(\lambda=6.3601\), keep the 2,046 first-report bands and the three first-time indices of the \(6.36\) table. Partition the new common duration range \([R/\lambda,L]\) into 64 equal cells. In zero-based duration cells 7 through 23 and first-report bands 611 through 613, replace second-time index 44220 with 44219. The time denominator is 200000.

The full interval replay checks all 130,944 duration and report cells. It certifies 99,632 first-only decisions. The other 31,312 cells have a minimum second-height separation above \(0.0001105\), so the same height error \(1/20000\) per reading is allowed for every one of the 128 matched pairs. The verified table has SHA-256 `39f8c20d2616da6ddf148724fa97793222a8bdce2d01df07cf85cabf74064bb3`. At \(T=0.84\) the first time still leaves \(0.33412\) before finish. [Public replay](https://github.com/the-omega-institute/trureturing-experiments/tree/7a59d3637a4087ba698ae44a8733781b4f098c16/experiments/ch39-omega-research/replay/native-seam-two-height)

## A refined two-reading table at speed ratio 6.3605

At \(\lambda=6.3605\), partition the common duration range \([R/\lambda,L]\) into 64 equal cells. The first remaining-time indices on cells \(0\)–\(6\), \(7\)–\(21\), \(22\)–\(23\), and \(24\)–\(63\) are \(66000,66821,66815,66920\), respectively, with denominator \(200000\). Divide each of the zero-based first-report bands \(605\) through \(619\) of the preceding table into four equal parts. The resulting table has 2,091 report bands. Its entries specify the second remaining-time indices or a decision after the first report.

Outward-rounded replay covers all 133,824 duration and report cells across the 128 matched pairs. There are 99,902 first-only decisions. In the other 33,922 cells, every competing pair of feasible second-height images has separation greater than \(0.00010197\), allowing absolute error \(1/20000\) on each report. Table SHA-256 `559a873231c0c5659892f6f6748e0e9ea3a1e946df3c957de8c3a51262b03642`. [Archived 6.3605 timing table](https://github.com/the-omega-institute/trureturing-experiments/blob/29b41eab7be8343ef797571245dd5952ac18ab7a/experiments/ch39-omega-research/replay/native-seam-two-height/native-seam-turn-height-variable-first-6.3605-plan.json)
