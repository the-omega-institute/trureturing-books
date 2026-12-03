# G.8.4 Intermediate Native Phases and Finite-Catalogue Readouts

## What does phase error between two gates leave in the report? {#ou-fiber-intergate-phase-drift-details}

Apply native hexagram gates $1\to1001$ to a preparation $q_he^{i\alpha}$ with unknown initial phase. If a phase $q\mapsto qe^{i\beta}$ with $|\beta|\le\eta$ intervenes, the effective input axis fills the closed spherical cap centered at $i$ with radius $\delta=\min\{2\eta,\pi\}$. Pulling the intermediate axis back through the first right factor makes it transverse to $i$. The rotation $2\beta$ sets the polar angle, and the initial phase supplies every azimuth. Put $s=\lambda/2$ and $\Theta(h)=2\arctan(s/h)$. Under critical-line calibration, the nominal scalar report is $W_k=\cos\Theta$. The projection of the cap onto the laboratory axis gives the interval

$$
\bigl[\cos\min\{\pi,\Theta(h)+\delta\},\
\cos\max\{0,\Theta(h)-\delta\}\bigr].
$$

For $x<y$, put $\gamma=(\Theta(x)-\Theta(y))/2$ and $\mu=(\Theta(x)+\Theta(y))/2$. The clean scalar separation is $2\sin\mu\,\sin(\max\{0,\gamma-\delta\})$. On $[H,2H]$, to distinguish heights at least $Hd$ apart, the scale $s=H\sqrt{4-2d}$ makes $\mu=\pi/2$ for the top pair and maximizes its $\gamma$. The whole band attains the same guarantee. Set $t=\sin(\min\{\arcsin(1/3),\,\delta+\arcsin(\min\{\epsilon,1\})\})$. Under closed per-reading error radius $\epsilon$, the smallest worst-case height error is $2Ht/(1+t)$. [Cap reports and the worst error on a two-to-one band](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293534708)

On a general band $[H,KH]$, fix a required gap $Hd$. The smallest clean scalar separation occurs at the bottom or the top qualifying pair. The fixed-length secant is multiplied by the phase factor $\cos\delta-\cot\gamma\sin\delta$, and the positive separation across the band can increase and then decrease at most once. Thus only the two endpoints are needed. The top pair's best scale $H\sqrt{K(K-d)}$ is optimal if the bottom separation there is at least as large. Otherwise the optimum is the unique scale between the pairwise optima where the two positive separations agree. [Endpoint reduction and scale equation for arbitrary bands](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293591932)

Among the 4096 ordered two-gate words from §38.18, 512 give cap projections of $W_k$ and 512 give cap projections of $W_j$. In both classes the effective input returns to $\pm i$, and the respective output axes lie in $\pm k$ and $\pm j$. The other words admit a zero report at every height. The center angle for $W_j=\sin\Theta$ is $|\Theta-\pi/2|$, which can only reduce the angular separation. Whenever the optimal separation is positive, a $W_k$ word attains the best scalar separation for a specified pair and the best guarantee across a two-to-one band. [Gate-word enumeration and classification](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293650185)

### Do the full direction and the full spinor distinguish the same heights? {#ou-fiber-intergate-full-reports-details}

With the full endpoint Hopf direction, the two cap centers are $2\gamma$ apart. Points on their shortest connecting arc attain the minimum clean Euclidean separation $2\sin(\max\{0,\gamma-\delta\})$. With the full spinor, undoing the known gate factors gives the candidate set $q_he^{i\alpha}e^{v\beta}$, where $v\perp i$. The relative spinor has two $\mathbb C_i$ coordinates with magnitudes $\cos\gamma,\sin\gamma$. The free initial phases align both complex coordinates, and the transverse angle difference is at most $2\eta$. The minimum spinor chord is therefore $2\sin(\max\{0,\gamma-2\eta\}/2)$. The two readouts identify the same pairs at zero report error. If $\eta\ge\pi/4$, every pair of heights can share a complete spinor. [Full Hopf direction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293680416) · [Full spinor](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293681030)

On $[H,KH]$, the smallest half-angle for either full report comes from the top pair, whose best scale is $H\sqrt{K(K-d)}$. Put $\xi=\sin(\min\{\arcsin((K-1)/(K+1)),\omega\})$. For Euclidean error radius $\epsilon$, use $\omega=\delta+\arcsin(\min\{\epsilon,1\})$ for the full Hopf direction and $\omega=2\eta+2\arcsin(\min\{\epsilon,1\})$ for the full spinor. The smallest worst-case height error is $HK\xi/(1+\xi)$ in both cases, using each report's own units for its error bound.

### At which gate boundaries can the phase be reset? {#ou-fiber-intergate-checkpoints-details}

For a native gate word, write $R^{(m)}=R_m\cdots R_1$. Pulling a right phase inserted after gate $m$ back to the preparation frame gives the axis $\overline{R^{(m)}}iR^{(m)}$. If every reset axis is parallel to $i$, the reset phases can be absorbed into the initial phase. If a transverse axis admits an arbitrary reset, an Euler product about $i$, that transverse axis, and $i$ lets any two heights give the same complete endpoint spinor. With $r$ arbitrary reset boundaries and a terminal input along $\pm i$, each nonempty segment needs at least two gates. Pairing inverse right factors attains $2(r+1)$ gates, and the final pair $1\to1001$ can retain the $W_k$ reading. [Boundary condition and minimum gate count](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293764411)

For two boundaries whose pulled-back transverse axes are perpendicular, let $\eta_1,\eta_2$ bound the phase magnitudes. The allowed transverse angle in the relative spinor is $\Gamma=\arccos(\cos D\cos V)$, where $D=\min(2\eta_1,\pi/2)$ and $V=\min(2\eta_2,\pi/2)$. The minimum complete spinor chord is $2\sin(\max\{0,\gamma-\Gamma\}/2)$. With aligned axes, the phase angles can add directly. For small perpendicular budgets, the leading term is $2\sqrt{\eta_1^2+\eta_2^2}$. [Exact angle for two perpendicular transverse axes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293765093)

<a id="ou-right-corner-quartic-echo"></a>Actual zero ordinates can drive a right-corner echo. [The quartic readout of the right-corner echo](appendix-g-native-clock-angles.md#ou-right-corner-quartic-echo)

## Repeat timing on the Hopf fiber of the divider seed {#ou-divider-hopf-fiber-repeat-timing}

`MODEL` Fix the divider seed $q_0$ and express all coordinates in the same initial relative frame. Prepare $q_0$ on the first run ($z=1$) and $q_0 i$ on the repeat ($z=i$) along the same initial fiber. Run the same word with the same speed $v$ and the same shortest-arc convention on each leg. The repeat reports only total time.

`ARGUED` For every one-gate and two-gate pair with equal total times and the same directed terminal axis in the original preparation, with all legs of positive length, the repeat takes $\pi/(3v)$ for the one-gate path and at least $2\pi/(3v)$ for the two-gate path. A threshold at $T=\pi/(2v)$ distinguishes the two lengths when the absolute timing error is strictly below $\pi/(6v)$. In the initial frame, a leg starts at $z$ and the gate acts by $z\mapsto az\bar b$. The inner product across the leg is $\operatorname{Re}(z^{-1}az\bar b)=(1+A\cdot B)/4$, where $A,B$ are the three imaginary signs of $z^{-1}az$ and $b$. Conjugation by Hurwitz units permutes the coordinate axes with possible sign changes, so the positive leg lengths are $\pi/3,\pi/2,2\pi/3$. The only way for one leg and two legs to have equal total times in the original preparation is $2\pi/3=\pi/3+\pi/3$, so their signs differ in three, one, and one positions respectively. In the repeat run the same leg starts at $zs$, where $s=hi\bar h$ and $h$ is the right factor of the prefix already applied. The unit $s$ lies on a signed coordinate axis, so conjugation flips exactly two signs in $A$. Three mismatches become one, while one mismatch becomes one or three, which gives the stated timing gap.

`CERT` At $z=1$, gate $6$ and the word $(21,22)$ trace the same signed path, with two-leg midpoint $(1+i+j+k)/2$. Gate $6$ and the word $(21,22)$ attain the gap. For inputs $1$ and $i$, the two words share endpoints with doubled coordinates $(-1,1,1,1)$ and $(-1,1,-1,-1)$ respectively. The intermediate states of the two-gate word have doubled coordinates $(1,1,1,1)$ and $(1,1,-1,-1)$. [Addresses, joints and endpoints for the divider seed](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7354927345)

`ARGUED` The gates are real-linear, so these two words share an endpoint for every preparation $z=e^{i\theta}$ on this fiber. The single leg has cosine $-\cos(2\theta)/2$, and the two legs have cosines $(1\pm\sin(2\theta))/2$. By concavity of $\arccos$ on $[0,1]$, the two-leg total lies in $[\pi/2,2\pi/3]$, while the single-leg length lies in $[\pi/3,2\pi/3]$. The absolute difference in total times is at most $\pi/(3v)$, with equality only at $\theta=\pi/2\bmod\pi$. Thus this pair bounds the worst-case gap even if the repeat also measures the terminal axis. The optimal repeat preparation is unique up to its antipode. At error radius $\pi/(6v)$ both paths can report the midpoint of their two times.

## Orienting a folded Hopf line with two native references {#ou-fold-two-native-derivation}

The two reference readings use the orientations of a right fold on the rational triangle and the common direct frame calibrated with two arithmetic lags. [Routes, fold angles and lags](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

<a id="ou-fold-two-native-orientation"></a>

**Orienting a Hopf line with two native references (manual derivation).** In the common direct frame write the transverse Hopf vector as $v=(\cos\psi,\sin\psi)$. Comparing against $q_D$ and the ray $q_D(1+i+j+k)/2$ from the three-address word $1\to1001\to1$ gives click probabilities $(1+\cos\psi)/2$ and $(1+\sin\psi)/4$. The centered mean-score gains are consequently $D_Q a,D_Q b$ with $a=1/2,b=1/4$ and $D_Q=R_Q(2)-R_Q(-2)$. The direct phase band is $[-\eta,\eta]$ and the folded bands are $\pm[u,D]$, with $u=m-\eta$, $D=M+\eta$, $G=m-2\eta$, $0<m\le M<\pi/2$ and $0\le\eta<m/2$. Complementing a comparison bit changes the corresponding baseline and reverses the sign of its gain.

When the reported line has angular error at most $\epsilon<\pi/4$, project it onto the known transverse plane and normalize. This can only increase the absolute inner product. Let $\alpha$ be the projected line representative's angle after reflecting into the first quadrant. With a single chosen reference the guaranteed centered score margin in units of $D_Q$ is the greater of $a\cos(\alpha+\epsilon)$ and $b\sin(\alpha-\epsilon)$. The worst $\alpha$ balances the two expressions. The resulting absolute error threshold for orienting an arbitrary candidate on the real circle is
$$
\delta<D_Q\,\frac{\cos(2\epsilon)}{2\sqrt{5+4\sin(2\epsilon)}}.
$$

One can also randomize the reference for each comparison bit and report a single pooled mean. Write $w=(w_x,w_y)$ for the line representative. Mix the two settings in proportion to $|w_x|/a$ and $|w_y|/b$, and complement each bit according to the sign of its component. After subtraction of the baseline the mean is $D_Q(w\cdot v)/(|w_x|/a+|w_y|/b)$. This gives the exact uniform threshold $\delta<D_Q\cos\epsilon/(2\sqrt5)$ on the real circle. Every such mixture has a centered slope $(d_x,d_y)$ in the region $|d_x|/a+|d_y|/b\le1$. For $w=(b,a)/\sqrt{a^2+b^2}$ the two angular endpoints average to $\cos\epsilon\,w$, which yields the same upper bound. At equality in either protocol, opposite orientations can share a report. If also $\epsilon<G/2$, with $G=m-2\eta$ the smallest angular gap between labels, the oriented report distinguishes the direct route and the two folds. Attainment on the fold subset requires the antipodal witnesses to belong to different labels. [Angle bands for line reports](appendix-c.md#ou-fold-native-line-signed-score) · [Finite references, mixture weights, and equality conditions](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300465178)

<a id="ou-fold-clipped-native-margin"></a>

**Optimizing the mixture for known fold bands (manual derivation).** If $0\le\epsilon<G/2$ and $D\ge\pi/2$, the direct and either folded band have projective angular separation at least $G$. The nearest forward gap is $G$, and $\pi-(D+\eta)>G$. For a projected line report compatible with both folds let $\theta\in[0,\pi]$ be its angle. The positive phases and the antipodes of the negative phases lie in
$$
J_+=[u,D]\cap[\theta-\epsilon,\theta+\epsilon],\qquad
J_-=[\pi-D,\pi-u]\cap[\theta-\epsilon,\theta+\epsilon].
$$
Both sets are nonempty precisely on $T=[A-\epsilon,\pi-A+\epsilon]$ with $A=\max(u,\pi-D)$. Let $C_\theta$ be the convex hull of the at most four points $(v(p)+v(q))/2$ formed from the two intervals' endpoints. The best normalized half-gap between scores is
$$
h(\theta)=\min_{x\in C_\theta}\max\{a|x_x|,b|x_y|\}.
$$
A positive multiple of $v(\theta)$ gives a positive gap. If the opposite direction to a slope that maximizes the endpoint gap lay inside either interval, all endpoints would be within $2\epsilon<\pi/2$ of that opposite direction and all four differences would be negative. Thus the actual minima occur at the interval endpoints. Minimax exchanges the slope and convex-hull optimizations, with support function $\max(a|x_x|,b|x_y|)$ for $|d_x|/a+|d_y|/b\le1$. Selecting a mixture from the reported line and reading one pooled mean gives the exact error condition $\delta<D_Q\min_{\theta\in T}h(\theta)$. At equality a minimizing line admits a common report from the two folds. For $\epsilon=0$ and $D=\pi/2$, the normalized threshold is $1/4$. [Endpoint calculation and the sharp error threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300576506)

<a id="ou-fold-clipped-margin-equality"></a>

**When the fold bands raise the error threshold (manual derivation).** Write $H=\min_T h$, $H_0=\cos\epsilon/(2\sqrt5)$, and $\alpha_0=\arctan 2$. In the angle range above, $H\ge H_0$, with
$$
H=H_0
\quad\Longleftrightarrow\quad
u\le\alpha_0-\epsilon,\qquad D\ge\pi-\alpha_0-\epsilon.
$$
For the reported direction $w=v(\theta)$ the largest admissible slope along $w$ gives $h(\theta)\ge\cos\epsilon/(|w_x|/a+|w_y|/b)\ge H_0$. Equality in Cauchy–Schwarz forces $\theta=\alpha_0$ or its reflection about $\pi/2$. At $\theta=\alpha_0$, equality in both bounds requires the convex hull to contain $\cos\epsilon\,v(\alpha_0)$. Each clipped interval must supply one of the opposite endpoints whose average is this vector. Since the positive band starts and ends earlier than the antipodal negative band, the left endpoint can be assigned to the positive band and the right endpoint to the antipodal negative band. This gives the two stated conditions. If either fails, the attained minimum of $h$ on the compact interval $T$ is strictly larger.

At a fixed report angle, $C_\theta$ is half the sum of two endpoint segments and may collapse to a segment or point. It lies in the upper half-plane, so the minimum of the weighted norm is on the boundary. On each edge compare its endpoints and its intersections with $ax_x=\pm bx_y$. If the supplied angular sines and cosines are real algebraic numbers, split at clipping transitions and set $t=\tan(\theta/2)$. Each candidate value is a rational function of degree at most four in its numerator and denominator. Taking the minimum over the admissible piece boundaries and the stationary values gives the global minimum. The stationary equations have degree at most six. [Equality criterion, subdivisions, and degenerate cases](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300913807)

<a id="ou-fold-touching-bands-margin"></a>

**A closed threshold for touching or separated line bands (hand derivation).** Put $\ell=\pi/2-u$ and $\beta=\arctan(b/a)$. For $D\le\pi/2$ set $g=\pi/2-D$. The two folded line bands have a gap of $2g$ across $\pi/2$. With $\epsilon<G/2$, the line reading alone distinguishes all three routes when $\epsilon<g$. When $\epsilon\ge g$, the exact score threshold is $\delta<D_QH$, where
$$
H=\begin{cases}
b\cos\ell,&\ell\le\epsilon,\\
b\cos\epsilon\,\cos\!\bigl(\min\{\epsilon-g,\ell-\epsilon\}\bigr),&g\le\epsilon<\ell.
\end{cases}
$$
A shared report can be taken at $\pi/2+r$, with $0\le r\le\epsilon-g$. The extreme feasible deviations are $-h,k$, where $h=\min(\ell,\epsilon-r)$ and $k=\min(\ell,\epsilon+r)$. Their average vertical coordinate gives a lower bound. If $\ell\le\epsilon$, the center report attains it. Otherwise a worst report has $r=\min(\epsilon-g,\ell-\epsilon)$. Up to this report the vertical coordinate decreases, and $2\epsilon+\ell<\pi/2$ keeps $r<\pi/8<\beta$. The vertical coordinate therefore determines the weighted norm of that endpoint average. At any remaining reports one arc stays fixed while the other shrinks, so the minimum norm cannot decrease. At $\epsilon=g$ the bands first share a report, and the threshold is $D_Q b\cos g$. [Separated bands, first shared report and matching bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302225135)

<a id="ou-fold-overlap-vertical-margin"></a>

**When does the vertical reading set the threshold for overlapping bands? (hand derivation).** For $D\ge\pi/2$, put $w=D-\pi/2$. Measured from $\pi/2$, the two bands span $[-\ell,w]$ and $[-w,\ell]$. Set $B=\min(\ell,w+2\epsilon)$, $L=\min(\ell,2\epsilon)$ and $K=\min(\ell,\max(0,2\epsilon-\ell))$. Two deviations can share a report when they differ by at most $2\epsilon$. Cosine is strictly concave on the deviation range. The smallest vertical coordinate on each branch comes from the same-side pair $(-B,-w)$ or the opposite-side pair $(-L,K)$, or from their reflected pairs.
$$
Y_s=\frac{\cos B+\cos w}{2},\qquad Y_o=\frac{\cos L+\cos K}{2},\qquad
H\ge b\min(Y_s,Y_o).
$$
Equality holds when $Y_s\le Y_o$ and $(B+w)/2\le\beta$, or when $Y_o\le Y_s$ and $(L-K)/2\le\beta$. These tests apply to the same-side and opposite-side pairs, respectively. When the two vertical coordinates tie, averaging pairs that share a report cannot reduce the absolute horizontal coordinate below that of the opposite-side pair. In particular, if $\ell\le\beta$, the exact decision threshold is $\delta<D_Q b\min(Y_s,Y_o)$. Here $D_Q$ uses the same prime-smoothing window. [Endpoint minima, equality and mixtures](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301672995)

**The remaining case is determined by clipping (hand derivation).** Equality with the full-circle threshold $H=H_0$ and equality in the vertical lower bound both fail precisely when $\ell<\beta+\epsilon$, $2\epsilon<\ell+w$ and $B+w>2\beta$. A worst report is $r_*=\ell-\epsilon$ away from $\pi/2$, where the outer endpoint first enters the report's angular range. With $\phi_*=(\ell+w)/2-\epsilon$, the value is $H=\cos\epsilon\cos((\ell-w)/2)/(\sin\phi_*/a+\cos\phi_*/b)$. Up to this point the optimal pooled score is nonincreasing as the report moves away from $\pi/2$. Beyond it both feasible arcs shrink, so the minimum weighted norm cannot decrease. The three cases give the decision threshold $\delta<D_QH$ throughout the overlap range. [Closed threshold, matching witnesses and boundaries](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301919189) If the angular error reaches $G/2$ but $\epsilon<\min\{u,(\pi-D-\eta)/2\}$, each report admits at most two route labels. Every report shared by the direct route and the positive fold admits the nearest phases $\eta,u$. With the same prime-smoothing window, the better of the native cosine and sine comparators gives the exact score threshold $\delta<D_Q\sin(G/2)\max\{a\sin(m/2),b\cos(m/2)\}$. When both folds share a report, the sine comparator gives a half-gap of at least $D_Qb\sin u$, strictly above this threshold. At equality the nearest phase pair and report angle $m/2$ give an ambiguous score. [First overlap of direct and folded reports](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302370362) When $\epsilon\ge u$, the line report at angle zero admits all three routes. The exact score threshold is then $\delta<D_Q b(\sin u-\sin\eta)/2$, which the sine comparator attains for every report. The two folds and the continuous interval of direct phases at the shared report bound the smallest inter-label gap for every mixture. [Three-label reports and the optimal sine comparator](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302616889) The first common line report for all three routes occurs at angular radius $\min\{u,(\pi-D-\eta)/2\}$. The second radius gives a report across the projective seam. It admits physical phases $\eta,u,-D$, with $\pi-D$ used for $-D$ when checking cap membership. If $(\pi-D-\eta)/2\le\epsilon<u$ and $D\le\pi/2$, the same report also admits $+D$. In this range, sharing the report lowers the permissible score error whenever the cosine component strictly determines the direct–fold threshold. For equal fold angles $m=M=2\pi/5$ and $\eta=0$, the exact threshold at the first shared report is $D_Qb\sin(2\pi/5)/2$. [First wrapped report, score bound and example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302886153) · [Exact evaluation across the projective seam](appendix-a-native-gate-calibration-and-clocks.md#ou-wrapped-fold-algebraic-score)

## How can two Hopf directions share one preparation error? {#ou-fiber-shared-rotor-two-directions}

### A common rotor and the joint box distance {#ou-fiber-shared-rotor-box}

Use the [off-fiber Hopf readout of the equal-clock Taiji paths](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7264712398), with calibrated endpoints $1,-i$. Take two orthogonal reports $H_j,H_k$ of the same rotor preparation. A three-cycle from a right Hurwitz factor changes the $j$ probe to $k$ in the same laboratory frame. Both reports of a candidate share a single $\operatorname{SO}(3)$ rotation-angle error. The centers are the identity and a half-turn about $i$, with radii $\alpha-\nu/2$ and $\pi-\alpha-\nu/2$. In the axial coordinates $i,j,k$, the joint error uses the maximum absolute value of the six coordinates. Put $s=\sin\alpha$ and $c=\cos\alpha$.

The clean joint box distance satisfies $D_{\rm joint}/\nu\to\max(s,|c|)$. A single direction projects a rotation ball onto the entire spherical cap. Its clean distance therefore has linear coefficient $\max(s,|c|/\sqrt2)$. When $s<|c|/\sqrt2$, the two orthogonal reports improve the closed-error threshold by a factor of $\sqrt2$ at leading order. Two boundary reports on a geodesic about $i$ give the upper bound. For the lower bound, the two reported columns recover the third. A closest pair approaches one of the contacts at rotation angles $\pm\alpha$ about $i$. The $i$ component of the relative rotation must account for the angle gap $\nu$. The $jk$ block gives the matching linear lower bound. When $s\ge|c|$, the diagonal gaps in that block give the exact finite distance $2s\sin(\nu/2)$. [Joint lower bound and diagonal attainment](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297045597)

### Quadratic correction with shared preparation {#ou-fiber-shared-rotor-quadratic}

Take $0<\alpha<\pi/4$, and write $C=\cos(\alpha/2)$, $r=\tan(\alpha/2)$, and $P=r^{-1}-r$. The off-diagonal readouts give linear coefficient $c$, and transverse rotor components can reduce the quadratic term. The transverse difference between the reports is $O(\nu)$. Completing the square in the off-diagonal boundary gap shows that both transverse vectors are $O(\nu)$. Divide them by $\nu$ to obtain $u,v$. Put $w=v-u$ and $K=r^{-1}+r$. The first two coordinate budgets constrain a rotated $w$, with matrix rows $(\sin(\alpha/2),-C)$ and $(C,\sin(\alpha/2))$. Write the absolute value in the off-diagonal difference as a maximum over $|z|\le1$. The quadratic minimax formula then lets us complete the square in $u$ at fixed $w$. The resulting objective is $[-(1+z^2)\|w\|^2+2Kzw_1w_2]/P$. [Quadratic minimax derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297148119)

Let $\xi$ be the ratio of the smaller absolute transverse component to the larger. Comparing signs and coordinate swaps gives an optimum with $0<\xi<r$. The ratio is the unique root of $r(r^2-\xi^2)(1+\xi^2)=\xi(1+r^2)(1-r^2\xi^2)$ in that interval. Then

$$
D_{\rm joint}
=2c\sin(\nu/2)
-\frac{c^2}{4C^2P}\,
\frac{1+r\xi}{1-r\xi}\frac{1-\xi^2/r^2}{1+\xi^2}\,\nu^2
+O(\nu^3).
$$

The root comes from the logarithmic derivative of the positive rational factor. That derivative decreases strictly from a positive value to minus infinity. For $\alpha>3\pi/4$, exchange the preparations and left-multiply by the half-turn, replacing $\alpha$ in the formula by $\pi-\alpha$. If $\alpha-\pi/4=O(\nu)$, the diagonal and off-diagonal readouts constrain the error at the same order. Both terms then enter the minimum under the same transverse box constraint. [Quartic root](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297196180) · [Transition with both blocks active](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297286062)

### Probe tilt at a finite angular gap {#ou-fiber-taiji-finite-probe}

For a single tiltable geometric probe keep the radii $\alpha-\nu/2,\pi-\alpha-\nu/2$. Take nominal directions $\pm n\cos\epsilon+l\sin\epsilon$, with $\epsilon=\lambda\nu/2$ and $0\le\lambda\le1$. Let $F(\lambda)$ be the linear coefficient from the limiting contact circle. Project the closest pair's midpoint to that circle. Projecting its report difference to the tangent plane changes it by $O(\nu^2)$. Conversely a tangent difference with a quadratic height margin yields an admissible pair of cap reports. Hence $D_3=\nu F(\lambda)+O(\nu^2)$ uniformly on the closed interval.

Take $n=(a,b,0),l=(b,-a,0)$ with $a>b>0$ and $a^2+b^2=1$. If $\tan\alpha\le\min(b/a,(a-b)/\sqrt{1+(a+b)^2})$ and $0<\alpha<\pi/2$, $F$ decreases at least linearly on either side of its optimum $\lambda_*=sb/(ca)$. Every optimum physical angle at finite gap is therefore $\lambda_*\nu/2+O(\nu^2)$. For sufficiently small $\nu$, the planar box distance is exactly

$$
D_{\rm p}
=\frac{2\sin(\nu/2-\epsilon)\sin(\alpha+\epsilon)}
       {(a+b)\cos\epsilon+(a-b)\sin\epsilon}.
$$

A closest planar pair consists of a short-arc boundary point of the first cap and a point on the projected chord of the second. The negative term $-\cot(\nu/2-\epsilon)$ dominates the logarithmic derivative, so the optimal planar tilt is exactly zero. [Finite tilt and exact planar formula](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297148119)

## When two readings must belong to one orthogonal frame {#ou-common-frame-corner-threshold}

In the [right-corner transport experiment](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates), take two directed orthogonal input axes $e_1,e_2$. The two clean lists come from rotations with principal relative angle $\theta\in[0,\pi]$ about a unit axis $n$. After registering at the midpoint, write the clean rotations as $Q^{\pm1}$, where $Q$ turns through $\theta/2$. Every measured list must be $Re_1,Re_2$ for a single $R\in SO(3)$. Measure the largest of its four Euclidean direction errors. This is the common spinor conjugation model of the Clifford–Hopf readout. The two directed columns determine the rotation and retain the two opposite spinor lifts as one class.

Set $c=\cos(\theta/2)$, $s=\sin(\theta/2)$, $h=1-c$, and order the two axes so that $a=n_1^2\le b=n_2^2$. The individual sphere ambiguity radius on $e_1$ is $\sqrt{2-2\sqrt{c^2+s^2a}}$. It equals the common-frame radius exactly when
$$
b-a\ge s^2b(1-a).
$$
A zero $a$ or angle gives equality of the two radii at the geodesic midpoint. The criterion includes its boundary.

For the remaining case, $a>0$ and $s>0$. The clean column means and half-differences are $m_j=ce_j+h n_jn$ and $d_j=s(n\times e_j)$. The smaller dot on the first axis is at most $\sqrt L=\|m_1\|$, where $L=c^2+s^2a>0$, and attaining it fixes $Re_1=m_1/\sqrt L$. Project $m_2,d_2$ to its orthogonal plane by $P$. The largest simultaneous second-axis dot is the distance from zero to the segment $Pm_2+[-1,1]Pd_2$. The direction of a nonzero closest point attains that value by the closest-point inequality. A perpendicular direction attains zero when the segment contains zero. With $P_0=1-s^2b$, $U=\|Pm_2\|^2$, $V=\|Pd_2\|^2=s^2aP_0/L>0$, and $W=Pm_2\cdot Pd_2$, the full line has squared distance
$$
U-W^2/V=L+\frac{s^2}{P_0}\bigl(b-a-s^2b(1-a)\bigr).
$$
Here $W^2=s^6c^2ab(1-a-b)/L^2$. If $|W|>V$, then $s^2c^2b(1-a-b)>aP_0^2$ and $s^2(1-a-b)\le P_0$, giving $c^2b>aP_0$. This already makes the displayed correction positive. A negative correction therefore puts the minimizing point on the segment and prevents the threshold equality.

### The tied axes at every angle

For two or three orthogonal measured axes, suppose at least two tie for the smallest squared axis coordinate $m^2$. The midpoint attains the common-frame radius $\sqrt{2h(1-m^2)}$. At zero angle the only exact frame is $I$. When $m=0$, the mean on a limiting axis already bounds the score by $c$, and $I$ attains it. For a positive tie and $\theta>0$, the smaller dot for a unit reported column $u_j$ is $f_j(c)=m_j\cdot u_j-s|(n\times e_j)\cdot u_j|$. Subtracting the midpoint score gives $h(f_j(0)-n_j^2)-c(1-e_j\cdot u_j)-(s-h)|(n\times e_j)\cdot u_j|$. Thus attaining the midpoint score on both tied axes forces $f_j(0)\ge m^2$ on both.

Choose signs with $n_j=m>0$ on the tied axes. At $c=0$, write $u_j=z_j(n+t_j)$, $z_j=n\cdot u_j>0$, with $t_j\perp n$. Let $k=\sqrt{1-m^2}$, $a_j=(e_j-mn)/k$, $p_j=n\times a_j$, and $t_j=x_j a_j+y_j p_j$. Then $f_j(0)\ge m^2$ gives $m\sqrt{1+x_j^2+y_j^2}+(k/m)|y_j|\le1$. Cauchy–Schwarz with $(1,k/m,0)$ puts $t_j$ in the convex hull of $\pm(e_j/m-n)$ and $\pm m(n\times e_j)$. For the two axes, the absolute dots between vertex types are $1,|n_3|,m^4$, respectively for two first-type, mixed, and two second-type vertices. Orthogonality requires $t_1\cdot t_2=-1$. This forces first-type vertices of matching signs, so the reported rotation is $I$ or the half-turn about $n$. At $c>0$ only $I$ retains the midpoint score. At $c=0$ both rotations attain it on the tied axes and meet the common error bound on an untied third axis.

For the Cayley right-corner angle $\theta=2\arctan(1/(4\gamma^2))$, the criterion for $0<a<b$ becomes $\gamma^4\ge a(1-b)/(16(b-a))$. For a positive tie the squared-radius excess over independent sphere reports is asymptotic to $m^2(1-m^2)/(1024\gamma^8)$, since $2(\sqrt{c^2+s^2m^2}-c-hm^2)=2h^2m^2(1-m^2)/(\sqrt{c^2+s^2m^2}+c+hm^2)$. Classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line ordinates for this calibrated model.

### Common-report threshold for an orthonormal pair at half time {#ou-clifford-half-time-frame-radius}

`MODEL` Return to the Clifford-divider experiment with native gates. The signed preparation $x$ is known. The broken path has vertices $x,y=Fx,z=Gy$ on the divider, with two nondegenerate minor great-circle arcs meeting orthogonally at $y$. The direct gate $H$ reaches $Hx$ along a minor great-circle arc. The exact ordered, directed terminal axes $i,k$ agree, so $Hx=\pm z$. Both paths use the same external duration $T$, each at its own constant spherical arc speed. Arc interiors may leave the divider. Fix an ordered orthonormal probe pair $(n_1,n_2)$ before the trial, with normal $p=n_1\times n_2$. Each report must also be an ordered orthonormal pair. Its squared error is the sum of the two squared Euclidean chord errors. Each path gets the same error radius. [Divider classification and the single-axis midpoint reading](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

`ARGUED` The divider classification gives pairwise orthogonal $x,y,z$. At $T/2$ the broken path reaches $y$ and the direct path reaches $m=(x+Hx)/\sqrt2$. The relative spinor $\bar y m$ is the normalized sum of two distinct signed imaginary coordinate units. It gives a half-turn $R=2uu^{\mathsf T}-I$ about one of six unoriented face diagonals $u$. Undo the common output rotation $Q_y(v)=yv\bar y$ to compare the input pair with its image under $R$. Their squared distance is $4[1+(u\cdot p)^2]$, since $\sum_{\ell=1}^2(u\cdot n_\ell)^2=1-(u\cdot p)^2$. An unrestricted six-coordinate report can take the arithmetic midpoint of the two ideals, giving a first common-report radius squared of $1+(u\cdot p)^2$.

Change to an orthonormal basis of the probe plane whose first column $e$ points along the projection of $u$ into that plane and whose second column $n$ is perpendicular to $u$. Set $s=\sqrt{1-(u\cdot p)^2}$. If $s=0$, use any orthonormal basis of the plane. The columnwise mean of the ideals $(e,n)$ and $(Re,-n)$ is $(su,0)$. The mean squared error of a valid report $(w_1,w_2)$ is therefore $4-2s(u\cdot w_1)$, which is at least $4-2s$. For $(u,u\times n)$, the first column has dot product $s$ with both $e$ and $Re$, and the second has zero dot product with $n$ and $-n$. The errors are equal and attain the bound. Restoring the original probe basis and $Q_y$ preserves orthonormality and chord distances. For $s>0$, attaining the minimum of the maximum error requires $w_1=u$ and equal errors. Thus exactly the two pairs $(u,\pm u\times n)$ attain the bound in the adapted basis.

Sort the absolute coordinates of $p$ as $a\ge b\ge c\ge0$ and let $d=\min(a-b,b-c)$. The smallest squared projection among the six axes is $d^2/2$. Since $1=a^2+b^2+c^2\ge(2d+c)^2+(d+c)^2+c^2\ge5d^2$, the optimal normals are precisely those with absolute coordinates given by permutations of $(2,1,0)/\sqrt5$. They give a minimum squared projection of $1/10$. All six axes occur with a single signed preparation. Both common-report radii increase with the squared projection. At an optimal mounting the sharp squared radii are $11/10$ for unrestricted six-coordinate reports and $4-6/\sqrt{10}$ for orthonormal reports. Using two coordinate probes gives a sharp orthonormal-report radius of $\sqrt2$.

With optimal mounting and midpoint error strictly below $\sqrt{4-6/\sqrt{10}}$, a report from an eligible broken path excludes every native single gate compatible with the endpoint. The initial and final rays differ, which excludes the empty word. The broken path itself gives shortest compatible word length two, while the endpoint alone admits length one. The sharp radius is about $1.450046$. At the closed boundary both lengths can fit the same report.

`CERT` Take $x=(i-j)/\sqrt2$. Execute $(13,13)$, $(13,1001)$, and $(11,1001)$ in the stated order. Use direct gate pairs $(273,11)$, $(7,715)$, and $(13,154)$ for the positive and negative endpoint lifts, respectively. The directions of $\bar y(x+Hx)$ are $j\pm k,i\pm j,i\pm k$ in the three groups. Gate $273$ in the first group gives $Hx=z=(1-k)/\sqrt2$, with corner $y=(1+k)/\sqrt2$. In output coordinates after undoing $Q_y$, normalize $(-2,4,5),(1,-2,2)$ for the probe columns and $(0,1,1),(4,1,-1)$ for the report columns. The probe normal is $(2,1,0)/\sqrt5$. Apply $R$ with $u=(0,1,1)/\sqrt2$ to check that the corresponding column dot products of the report with either ideal are $3/\sqrt{10},0$.

`CERT` To reproduce the catalogue, choose integer representatives for the divider rays with first nonzero coordinate positive. Eight have the form $(1,\pm1,\pm1,\pm1)$. The other eight have one nonzero coordinate in each of $(1,i)$ and $(j,k)$, each of magnitude one. Let $N=x\cdot x$ at this scale. Generate the $64$ addresses from primes $2,3,5,7,11,13$, using a positive sign for divisibility. The first three and last three bits give the imaginary signs of factors $a,b$, respectively. Each factor has real numerator one and denominator two. Apply $q\mapsto a q\bar b$ to enumerate the ordered gate pairs and direct gates. Keep folds with all three vertices on the divider, both leg overlaps below $N$ in absolute value, $N(x\cdot z)=(x\cdot y)(y\cdot z)$, and some $Hx=\pm z$. There are $3072$ folds at each of $N=2,4$, for $6144$ in total. Each fold has eight direct gates with the same endpoint ray, four per signed lift. Counting each lift once per fold gives $2048$ occurrences of each axis. For the normal in the example, squared ideal distances $22/5,28/5,38/5$ occur $6144,4096,2048$ times, respectively.

`ARGUED` To include midpoint attitude error, take unit spinors $q,r$, write $w=|q\cdot r|$, and let $d_\pm=\min(\|q-r\|,\|q+r\|)$. With relative rotation axis $v$, the two-column distance $E$ satisfies $E^2=4(1-w^2)[1+(v\cdot p)^2]$. Since $d_\pm^2=2(1-w)$, this yields $\sqrt2\,d_\pm\le E\le2\sqrt2\,d_\pm$. If the actual midpoint is within $\delta$ of the nominal spinor ray and the report is within $\eta$ of the actual columns, a sufficient budget is $2\sqrt2\,\delta+\eta<\sqrt{4-6/\sqrt{10}}$. This budget retains the calibrated endpoint, frame, and shutter time.

`MODEL` The two paths have total spherical angles $\pi/2,\pi$. Their respective arc speeds implement the shared external clock. The six primes label addresses. Realizing the same protocol with the intrinsic proper time of the arc body and covering the required gate words with actual zero schedules remain separate questions.

## How should two probes and their laboratory frame be chosen? {#ou-fiber-shared-single-rotor-frame}

Read $Rj,Rk$ from one rotor preparation. The rotation balls are centered at the identity and a half-turn about $i$, with radii $\alpha-t,\pi-\alpha-t$. The same laboratory frame measures both columns. For each frame, minimize the maximum absolute difference across the six coordinates. Write $D_{\rm best}(\alpha,t)$ for the maximum of this clean box distance over laboratory frames.

### Linear coefficient in any orthonormal frame {#ou-fiber-joint-frame-linear}

At $t=0$ the balls touch at rotation angles $\pm\alpha$ about $i$. Write the contact columns as $p_\sigma=R_i(\sigma\alpha)j$ and $r_\sigma=R_i(\sigma\alpha)k$, with $\sigma=\pm1$. For any laboratory frame put $N_i(x)=\inf_{z\in\mathbb R}\|x+zi\|_\infty$. The joint box distance in that frame divided by $2t$ tends to

$$
\min_{\sigma=\pm1}\max\{N_i(p_\sigma),N_i(r_\sigma)\}.
$$

The two columns determine the rotation. A closest pair differs by an $O(t)$ relative rotation. The differentials of the two center distances require the normalized component along $i$ to have magnitude at least one. If the relative perturbation is $\xi i+A p_\sigma+B r_\sigma$, the linear column differences are $\xi r_\sigma-Bi$ and $-\xi p_\sigma+Ai$. The two axial corrections can be chosen independently, giving the quotient norm. A symmetric perturbation with slightly more than unit radial speed puts both reports inside the balls, and taking the slack to zero gives the matching bound. [Bounds in an arbitrary frame](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297555412)

Put $d=\operatorname{dist}(2\alpha,(\pi/2)\mathbb Z)$. The optimal linear coefficient is $\cos(d/2)$. Align one axis with $i$. In its perpendicular plane, place the frame phase at the midpoint of the shorter arc between the two contact frames modulo $\pi/2$. Each contact is at distance $d/2$ from its nearest axis. If an arbitrary frame exceeded this coefficient at both contacts, each contact would have a report line within angle $d/2$ of a coordinate line. The angle between lines from different contacts stays at least $d$ away from $\{0,\pi/2\}$, contradicting the triangle inequality.

### Finite gaps in the central and outer sectors {#ou-fiber-joint-frame-finite}

Geodesic witnesses at both contacts also give the finite upper bound $2\sin t\cos(d/2)$. For each fixed $\alpha\in[\pi/8,7\pi/8]$, equality holds at sufficiently small positive $t$. Use the native axial frame on $[3\pi/8,5\pi/8]$. On the rest of the central sector, rotate the laboratory frame about $i$ by $\pi/4$. Half the difference of the rotated $jk$ block's off-diagonal entries reads $2ab\cos(\pi/4)-(a^2-b^2)\sin(\pi/4)$ for scalar and $i$ components $a,b$. The transverse terms cancel. Near the positive contact, the preparation constraints give an upper bound for the first report and a lower bound for the second, separated by $2\sin t\cos(\alpha-\pi/4)$. A signed permutation handles the other contact. For $\alpha>\pi/2$, exchanging the preparations and left-multiplying by the half-turn reduces the calculation to $\pi-\alpha$. [Exact finite value on the central sector](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297632925)

For $0<\alpha<\pi/8$, every $0<t\le\alpha$ gives strictly less than $2\sin t\cos\alpha$. A frame can attain the geodesic witness bound only if it contains the $j$ or $k$ axis line. Replacing the second witness $a+bi$ by $\sqrt{a^2-x^2}+bi+xj$ keeps its preparation constraint and decreases every saturated difference. Taking $x$ of order $t$ and allowing either sign in the $j$ or $k$ perturbation bounds the loss below uniformly in a neighborhood of those frames. The native axial expansion supplies the matching order from above, giving a loss $\Theta(t^2)$. Exchanging the balls gives the corresponding result for $\alpha>7\pi/8$. [Strict finite deficit](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297700724) · [Quadratic deficit](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297786872)

### Nonorthogonal probes {#ou-fiber-joint-probe-spacing}

Replace $j,k$ by two unit directions in $i^\perp$ separated by $\delta\in(0,\pi)$. Their reports still determine the common rotation. The linear map from the transverse rotation to the two normal report components has determinant of magnitude $\sin\delta$. Both quotient norms can therefore still be attained independently. The optimum over laboratory frames is

$$
\cos(d_\delta/2),
\qquad
d_\delta=\min_{\eta\in\{0,\delta,-\delta\}}
\operatorname{dist}(2\alpha+\eta,(\pi/2)\mathbb Z).
$$

The three phase differences come from selecting the same probe or exchanging probes across the contacts. If the probe angle can also be calibrated, take $\delta$ to represent $2\alpha$ modulo $\pi/2$ in $[\pi/4,3\pi/4)$. This attains coefficient one and gives $\sin\delta\ge1/\sqrt2$. For relative rotation angle $\theta$ and report box distance $D$, the bound $6D^2\ge4\sin^2(\theta/2)(1-|\cos\delta|)$ then gives a uniform error bound for recovering the rotation. [Nonorthogonal probes and rotation recovery](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297876739)

<a id="ou-waist-separate-frame-four-gates"></a>

**Phase feedback with separately fitted frames (worked example).** Follow a quarter great circle from the north pole $\mathbf e_3$ to $\mathbf e_1$. The first route stops here. The second takes another quarter turn about $\mathbf e_3$ to $\mathbf e_2$. Allow each fit to choose one fixed oriented detector frame $(a,b,n)$. Every query starts with a fresh endpoint. Let $C$ send $(\mathbf e_1,\mathbf e_2,\mathbf e_3)$ to $(\mathbf e_3,\mathbf e_1,\mathbf e_2)$, and let $D$ fix $\mathbf e_1$ and reverse the other two axes. For controls $I,C,D,CD$, with $D$ applied first in $CD$, the endpoints are $(\mathbf e_1,\mathbf e_3,\mathbf e_1,\mathbf e_3)$ and $(\mathbf e_2,\mathbf e_1,-\mathbf e_2,-\mathbf e_1)$.

Use the critical-line input [@thm-ou-ch03-imported-rh]. Take $H=2^{100}$ and weight the positive ordinates in $(H/2,3H]$, with multiplicity, by the indicator of $\lvert t/H-2\rvert\le 3/16384$ convolved with the unit-mass kernel proportional to $\operatorname{sinc}^{12}(t/(12\sqrt H))$. At the controlled endpoint $v$ draw a circular Poisson phase with parameter $z=a\cdot v+i b\cdot v$ independently of the ordinate, then add a hidden offset drawn uniformly from $0,2\pi/3,4\pi/3$. Use this same masked phase and ordinate in four centered Fejér gates of degrees $(2,3,2,3)$ and widths $(\pi/3,\pi/3,\pi,\pi/3)$. Their carrier phases are $(3\theta_6,2\theta_6,3\theta_5,2\theta_5)$, with $\theta_6=(\log 2+1/1024)\gamma/6$ and $\theta_5=(\log 2)\gamma/5$. Add the chosen offsets $x$ to the first two gates and $y$ to the last two. The readout averages the product of the gates. For clicks, the four trials within a query must be independent conditional on the shared ordinate and masked phase.

The masked modes give a reading $1/432+2\operatorname{Re}(Bz^3e^{i(x+2y)})+E$, with $\lvert B\rvert<2.219503826\times10^{-7}$ and $\lvert E\rvert<3.322\times10^{-17}$. Take the transverse axes of the first frame to be $(\mathbf e_1-\mathbf e_3)/\sqrt2$ and $\mathbf e_2$, and those of the second to be $-\mathbf e_3$ and $(\mathbf e_2-\mathbf e_1)/\sqrt2$. The normals are their oriented cross products. At all four controls the first $z$ is real and the second is imaginary, both of modulus $1/\sqrt2$. The cubic coefficients differ by $\lvert B\rvert/2$ in modulus, so the midpoint of the two exact real readings is within $\lvert B\rvert/2+3.322\times10^{-17}<1.10975192\times10^{-7}$ of both, at every setting. Reporting this midpoint at each query gives both fits the same feedback transcript under that simultaneous per-reading error allowance. On the unit sphere the path lengths are $\pi/2$ and $\pi$, so a separate clock at common positive speed would record different durations. [Four-gate derivation and independent check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296196149)

## How can the closed error threshold for finitely many adaptive exposures be computed? {#ou-fiber-finite-adaptive-threshold}

Fix two candidate heights and a preparation scale, and use the four sign-corrected native single-gate settings to read the entries of $uW(h)^{\mathsf T}$. Here $u$ is a unit phase vector and $W(h)$ uses the [critical-line coordinates for four exposures](appendix-a-hopf-fiber-clocks.md#ou-four-exposure-box-height). Each candidate may have at most $r$ hidden resets, with a constant unit right phase in each segment. For actual zeros, the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives the critical-line coordinates. Let $n$ be the exposure limit and $\epsilon$ the closed error radius per entry.

For either candidate, a report prefix is feasible if a choice of reset locations and unit phases satisfies the error inequalities. With $m$ exposures left, a prefix is a losing state if every next setting admits a report that leads to a losing state. With no exposures left, it is losing exactly when both candidates are compatible. The magnitude of any possible next report is at most $1+\epsilon$. The phase space is compact, the possible segmentations are finite, and the closed error bounds survive taking limits, so the losing states at each stage form a closed set. The error budgets that lose at the empty prefix form a closed ray $[E_n,\infty)$. Guaranteed identification requires $\epsilon<E_n$. When the column coordinates are real algebraic, the report and unit-phase constraints are polynomial, so quantifier elimination over the reals can determine the algebraic endpoint $E_n$. Bounded angular displacement can also be included when the cosine bounds are given exactly as algebraic numbers. [Losing states and the closed endpoint](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292591359)

If calibration changes every column gain of either candidate by at most $\eta$, the sharp radius changes by at most $\eta$. Fixing the phases and reset locations, each clean report changes by at most $\eta$. Enlarging the bound leaves the same report feasible, and the same prefix gives the same adaptive setting. If the doubled-angle bounds in the unreset gaps change from $\delta_i'$ to $\delta_i$, project each successive phase onto its reachable arc. The accumulated angular error is at most $A=\sum_i(\delta_i'-\delta_i)_+$. Each reading changes by at most $2M\sin(\min(A/2,\pi/2))$, where $M$ is the largest column magnitude. Exchanging the calibrations gives the reverse bound. [Stability under gain and angular calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292599806)

When the phase is constant within each segment, finite phase sets bracket $E_n$ without quantifier elimination. Divide the circle into $N$ equal closed arcs. Restricting phases to their midpoints gives threshold $E_n^{\rm pt}$. Keeping a fixed arc but choosing each reading independently within the arc's corresponding coordinate interval gives threshold $E_n^{\rm arc}$. For each setting, the finite successor states are determined by interval endpoints and the open intervals between them. Replacing any phase in an arc by its midpoint changes each reading by at most $2M\sin(\pi/(2N))$, giving

$$
E_n^{\rm arc}\le E_n\le E_n^{\rm pt}
\le E_n^{\rm arc}+2M\sin\frac{\pi}{2N}.
$$

For equal column magnitudes $b=1/\sqrt2$, integer endpoint recursion and Arb enclosures give $0.185<E_5/b<0.212501$ with one hidden reset and five exposures. The lower bound uses outward enclosures of 160 phase arcs. For the upper bound, use phases $2\pi j/128$ with $0\le j<128$, rounding coordinates to denominator $10^{12}$ with certified Arb error bounds. The rounded grid already prevents identification at normalized error $0.2125$. [Finite recursion on phase points and arcs](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292805895)

For reciprocal heights, write $a\ge b>0$ for the column magnitudes and $\rho=b/a$. Use an overall sign change of one candidate's phase vector if needed to put the opposite signs in the smaller column. Dividing by each column magnitude gives error radii $\rho\epsilon/b$ and $\epsilon/b$ for the larger and smaller columns. The normalized sharp threshold $E_n/b$ is therefore nonincreasing in $\rho$ and extends continuously to $\rho=0$, where the larger column is exact. The normalized error constraints vary continuously in the two parameters, so the closed set of losing budgets preserves the threshold in the limit at $\rho=0$. With this exact column and one hidden reset, five exposures guarantee identification for $\epsilon/b<1/\sqrt{10}$. The strategy starts with the larger column to determine one row's magnitude. A large magnitude leads to a comparison between columns on that row. A small magnitude leads to a probe of the other row. The branches count how many resets a shared sequence can still admit. [Monotonicity in the gain ratio](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292947956) · [Five-exposure strategy](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292948670)

**Identifying a gate with two missing slots out of five.** `MODEL` Take equal-length one- and two-turn waist routes with common endpoints. In a static product metric, synchronized departures and a common constant subluminal speed give equal elapsed and proper times. Assume orthogonal transported arrival lines in a common frame. Apply the same in-plane Cayley rotation to both, with the memory axis fixed along the first line before rotation. Use the first two positive zero ordinates $\gamma_1<\gamma_2$ of $\zeta$. By the imported critical-line theorem [@thm-ou-ch03-imported-rh], the corresponding zeros for the Cayley calibration are $1/2+i\gamma_j$. At height $\gamma$, the folded port $M$ takes the smaller squared projection onto the memory axis and its complement in the arrival plane. That share is $f(\gamma)=\gamma^2/(\gamma^2+1/4)^2$ on either route. Each block takes a normalized mixture of the two heights with exact mean $A\in[L,2L]$, where $L=f(\gamma_2)$ and $f(\gamma_1)>2L$. The weights may vary by block and by candidate explanation. [Enclosures for the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

Write the fixed unknown gate $g\in S_3$ as its three images. Use only earlier reports to choose a unit analyzer and a known right continuation $p$ for each block, with $(gp)(j)=g(p(j))$. The slots are $(gp)(0),(gp)(1),M,(gp)(2),(gp)(2)$ in that order. At address $j$ the complementary normal is mounted on axis $j$, giving $A$ times the analyzer's squared coordinate on that axis. Port $M$ gives $A$. The report keeps three readings in order, hides the two missing positions, and allows additive error at most $\epsilon$ per reading.

Start with $p=012$ and squared weights $(0,1/4,3/4)$. In units of $L$ the bands $\{0\},[1/4,1/2],[3/4,2]$ have coarse labels $0,1,2$, respectively. Errors $\epsilon<L/8$ leave the bands distinguishable. If the first coarse word is $022$, the possible gates are $012,021,102$. Keep the same analyzer and take $p=201$ for the second block, so the three candidates act as $201,102,210$. A second coarse word $102$ identifies the original gate $021$. Decoded gates can be composed by $[x,y,z]=xy^{-1}z$.

At $\epsilon=L/8$, the first report $(0,5L/8,5L/8)$ admits four gates. The two ending in $2$ can retain the address sequence $022$ at $A=L$, and the two ending in $1$ can retain $011$ at $A=2L$. For any second continuation, at least two candidates share the last address. Keeping $M$ and the final two slots at the same gain $A=L$ gives those two gates identical second reports. At each fixed gate the two routes give identical folded reports throughout. [Exact error thresholds and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7378103259)

## Which two spectral weights can eight marked scores separate? {#ou-eight-marked-spectral-weights-calculation}

Draw ordinal indices independently twice from a countable probability law with positive weights $w_i$. For a common binary mark on the indices, the optimal marked collision probability minus $t$ times marked mass is $H(t)=\sum_i w_i(w_i-t)_+$. The optimization ranges over all marks. It can require knowledge of the heavy indices. Obtaining these optimized values from a restricted family of native Ω gates remains a separate realization question. [Definition and exact identification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314978272)

Take eight thresholds with numerators $16,17,18,19,24,25,26,27$ over $512$. In this order, take the score centers with numerators $503851794210,494664056374,485476318537,476288580700,433188467763,425693235897,418198004031,410702772166$ over $10^{13}$. **Every countable probability law whose eight optimized scores are within $10^{-10}$ of these centers has exactly two weights in $[18/512,25/512]$, counted with multiplicity.** The heavier weight lies in $(0.046752,0.046760)$ and the lighter in $(0.039896,0.039905)$. Other parts of an alternative law can vary.

`ARGUED` For four equally spaced thresholds $a,b,c,d$ of spacing $h$, the difference $H(a)+H(d)-H(b)-H(c)$ is a sum of nonnegative terms. An atom of weight $x\in[b,c]$ contributes exactly $hx$ by direct substitution in the hinge. An upper bound strictly below $hb$ thus certifies that $[b,c]$ contains no weights. Apply this test to both quartets with $h=1/512$, allowing the stated score errors in all four inputs. On each resulting interval $[b,c]$ the support function has the exact form $B-St$, with $S=(H(b)-H(c))/h$ and $B=(cH(b)-bH(c))/h$. The summaries on the left minus those on the right give $M=\sum x$ and $Q=\sum x^2$ for weights in the central band $[L,R]=[18/512,25/512]$. The two endpoints have already been excluded by the two emptiness tests.

`CERT` Cauchy–Schwarz and $(x-L)(R-x)\ge0$ bound the integer count $k$ by $M^2/Q\le k\le ((L+R)M-Q)/(LR)$. The interval calculation gives a lower bound above $1.98$ and an upper bound below $2.05$, hence $k=2$. The two values are $(M\pm\sqrt{2Q-M^2})/2$. Using the same intervals for the eight scores throughout gives the bounds above.

By [@thm-ou-ch03-imported-rh], every nontrivial zero has real part $1/2$. Order the positive ordinates $\gamma_i$ with multiplicity and set $S_2=\xi''(1/2)/(2\xi(1/2))$, and $w_i=(S_2\gamma_i^2)^{-1}$. At the smallest threshold the sixth weight is already below $16/512$. The six ordered ordinates and a centered ξ Taylor evaluation suffice to enclose all eight scores. In this reference law the two certified weights are the fourth and fifth. In every compatible law these are also the fourth and fifth largest weights. Set $A=26/512$. The right empty interval gives the total mass $S$ and square sum $B$ of all weights above $A$. The eight score enclosures give $S^2/B>2.40213$. Thus at least three weights are above $A$. If there were four or more, group them into four nonempty groups. Merging positive weights increases their square sum. Each group has mass at least $A$, and concentrating the entire excess above $4A$ in one group gives $B\le (S-3A)^2+3A^2<0.061287824$. The measured lower bound on $B$ exceeds $0.061307398$, so exactly three weights are above $A$. The original labels of a competing prior can be permuted. The error budget applies simultaneously to the eight optimized scores, including any optimization shortfall. [Pinned critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/e38bec90e0cbaa89370ee5f6cd7dfa7c7a6dbf86/D5/S3/Zeros/GRH.lean#L18)

For comparison, triples can have identical first and second sums in the interior band. The two probability vectors $(446,20,23,23)/512$ and $(446,21,21,24)/512$ have identical scores at these eight thresholds. Each inner triple has numerator sum $66$ and sum of squares $1458$. This example concerns a different score table and shows the ambiguity that two moments can leave for a three-atom cell. [Eight score intervals and root bounds](https://github.com/the-omega-institute/trureturing-experiments/blob/ab8b8efa1cad3b91b3df64d87891c4899fc3f8a6/experiments/ch39-omega-research/replay/ch39-eight-marked-weights.py)

## How the coherent clock reads the eight scores {#ou-coherent-eight-spectral-scores-calculation}

The book's critical-line product, counting the positive ordinates with multiplicity, gives $S_2=\sum_i\gamma_i^{-2}=\xi''(1/2)/(2\xi(1/2))$. Draw one ordinal $i$ with mass $w_i=1/(S_2\gamma_i^2)$ and retain its frequency. For each bit independently prepare the coherent Haar spinor, apply the logarithmic clock and measure its global projection onto the two reference quadratures. The Haar overlap $u=|z_1|^2$ is uniform, so $h=-K\log\sqrt u$ has rate $A=2/K$. At the exact calibration $A=S_2^{-1/2}$ the averaged amplitude $A/(A-i\gamma_i)$ gives success probability $p_i=w_i/(1+w_i)$. Measuring the local fibre return of a single Haar direction would give one. [Coherent clock and projection](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308552002)

All eight scores share one block. Choose $P(J=j)=2/3^j$ for $j\ge1$, independently of the ordinal and trial randomness. From $2^J$ binary trials form the two half-sample means $U,V$. For each threshold $t$ put $r=\min(u,1/2)$ and $F_t(u)=(r/(1-r)-t)_+$. Use the first bit $X_1$ in the block to return
$$F_t(X_1)+\frac{F_t((U+V)/2)-(F_t(U)+F_t(V))/2}{2/3^J}.$$
Telescoping the means at successive sample sizes gives conditional expectation $(w_i-t)_+$, hence the optimized score $H_w(t)=\sum_i w_i(w_i-t)_+$ after averaging over ordinals. These eight signed outputs can be correlated. Their combined cost is one ordinal draw and an average of four coherent binary trials per block, with unbounded individual block lengths. This trial count excludes the costs of preparation, global measurement, calibration and classical processing. For the reference law, the minimum distance of the Bernoulli parameters from the eight transformed thresholds $t/(1+t)$ and the clipping point $1/2$ exceeds $0.00010867584070$, yielding finite variance. If the ordinal law changes to $\mu$ while the detector odds stay at $w_i$, the mean becomes $\sum_i\mu_i(w_i-t)_+$. Applying the eight-score inversion to $\mu$ requires its own optimized scores, for instance from a detector with verified odds $\mu_i$. [Randomized multilevel estimation](https://doi.org/10.1287/opre.2015.1404)

For the specified reference law, $N$ independent blocks give simultaneous absolute error below $e$ in the eight sample means with failure probability at most $11277/(Ne^2)$. This follows by adding the eight variance bounds and applying Chebyshev’s inequality. The guarantee uses the gaps of that reference law. [Calibrated parameters and second moments](https://github.com/the-omega-institute/trureturing-experiments/blob/1563d671513fffbdccc4b6c02d2347c0b414ea88/experiments/ch39-omega-research/replay/ch39-eight-coherent-radial-readouts.py)

## One binary agreement reading isolates a shared prime phase {#ou-shared-phase-cycle-agreement}

`MODEL` Apply the same depth-two bilateral word twice. Let $[x]$ be one of the twelve starting rays represented by $1,i,j,k$ and $1\pm i\pm j\pm k$ with independent signs. Let $Y_x$ record mutual orthogonality of this ray and its two successive images. Draw the six offsets with density $1+\epsilon\cos(v_2+v_3-v_7-v_{11}-\phi)$ relative to normalized Haar measure on the six-torus, $0<\epsilon\le1$. All six clocks share a positive zero ordinate $g$ on each trial. Set $A=g\log(77/6)$. For the carrier phases $\theta_p=g\log p$, the signed sum $\theta_2+\theta_3-\theta_7-\theta_{11}$ equals $-A$. The gate uses the total phases $t_p=\theta_p+v_p$. Substituting $v=t-\theta$ into the density gives $\cos(t_2+t_3-t_7-t_{11}+A-\phi)$. The event is even in each actual phase. The constant and first Fourier terms therefore give

$$
\Pr(Y_x=1\mid A,\phi)=P_0+\epsilon h_x\cos(A-\phi),\quad
P_0=384/4096=3/32,\quad h_k=-h_1=D/2,\quad D=(\sqrt2-1)^2/\pi^4 .
$$

The last equality is for the frames $[k],[1]$. In the Walsh contraction, the coefficients grouped by number of doubled sign factors are $(0,0,128,0,0)$ and $(0,0,-128,0,0)$ for those frames. [Four-phase count at depth two](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail) · [Pinned gate enumeration](https://github.com/the-omega-institute/trureturing-experiments/blob/1ec35a2af690c88b639d0bc6eb5e7b1478bc803a/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py)

Take a reference carrier $B$ on the same trial. Draw the setting $\phi$ independently of the carriers, with moments $m_j=\mathbb E e^{ij\phi}$. Given the carriers and setting, the native gate has the law above and the independently randomized reference sign $R$ has mean $\cos(B-\phi)$. Report one when $R=2Y_x-1$ and zero otherwise. `ARGUED` Its conditional probability after averaging over settings is

$$
\tfrac12+(P_0-\tfrac12)\Re(e^{iB}\bar m_1)
+\tfrac{\epsilon h_x}{2}\bigl[\cos(A-B)+\Re(e^{i(A+B)}\bar m_2)\bigr].
$$

This follows by multiplying the conditional sign means and applying the product-to-sum identity. Under $m_1=m_2=0$, a matched reference $B=A$ preserves the frame contrast $\epsilon D/2$ at every height. With $B=A+g\log 2$ it yields $\epsilon D\cos(g\log2)/2$. Both gate and reference use the same $g$ and $\phi$. The same cancellation is obtained by independently drawing the setting from the prime-2 phases of the positive zeros with indices $1,2,6,7,11$, using the moment-cancelling weights of the five-point construction. [Five-ordinate phase law](appendix-a-transfer-spectrum.md#ou-five-prime-station-registers)

For the absolute reading to equal $1/2+(\epsilon h_x/2)\cos(A-B)$ for every pair of carrier angles in this same cosine-reference family, both moments must vanish if $P_0\ne1/2$ and $\epsilon h_x\ne0$. Varying $A$ at fixed $B$ forces $m_2=0$, then varying $B$ forces $m_1=0$. A discrete setting law requires at least three distinct angles of positive probability. The columns of the matrix with rows $\sqrt{w_j}(1,z_j,z_j^2)$, $z_j=e^{i\phi_j}$, are orthonormal. At exactly three settings, row norms force $w_j=1/3$, and row orthogonality forces the ratios of distinct $z_j$ to be primitive cube roots of unity. Conversely every rotated equilateral triple with these weights works. If only the frame contrast is wanted, the common $m_1$ term cancels. The condition $m_2=0$ is necessary and sufficient for all $A,B$. The minimum is two equal weights with angle separation $\pi/2$ modulo $\pi$, since two unit complex numbers with vanishing positive weighted mean must be antipodal with equal weights. These minimum counts cover this single agreement bit, with the indicated carrier variations.

For an imperfect setting law, the largest absolute error of the conditional frame contrast relative to the ideal over both carrier angles is exactly $\epsilon D|m_2|/2$. With two masses $w,1-w$ separated by $\pi/2+\delta$, the squared leakage factor is $(2w-1)^2+4w(1-w)\sin^2\delta$. This follows by taking the squared modulus of $w-(1-w)e^{2i\delta}$.

For the detuned setting, average $0<g<T$ with analytic multiplicity and weights $w_g=(g/T)^2(1-g/T)^2$, normalized by $Z_T=\sum w_g>0$. The frozen critical-line input gives $2^\rho=\sqrt2 e^{ig\log2}$. The sharp-height Landau estimate of Appendix C.1 and partial summation, using $\int_0^1 u^2(1-u)^2\,du=1/30$, give the averaged contrast

$$
-\frac{\epsilon D T\log2}{120\pi\sqrt2\, Z_T}
+O\!\left(\frac{\epsilon D\log^2(3T)}{Z_T}\right),\qquad T\to\infty .
$$

At the fixed setting $\phi=0$, the detuned contrast in Appendix D contains the additional term $\epsilon D\cos(g\log(5929/18))/2$, since $2(77/6)^2=5929/18$. In the shared-setting average, $m_2=0$ cancels this term at each height. In the fixed-setting average it contributes only to the Landau remainder because $5929/18$ lies strictly between the integers $329$ and $330$. The two readouts therefore have the same prime-two leading term. [Fixed-setting comparison](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail)

`NUM` At $T=284$, $\epsilon=1$, the 128 fixed rounded catalogue ordinates give matched $0.000880682046370391$ and detuned $-0.000142560778390712$. At the fixed setting the detuned contrast is $-0.000168862902638948$. These are probability differences of the specified repeated-gate readout. Equating elapsed times of physical routes requires a relation between their measured clocks. [Frozen RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Sharp-height estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Rounded inputs](https://github.com/the-omega-institute/trureturing-books/blob/9822d4b3b78ad95acef2a7dd41da2c8dc2dfa9b1/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [Derivation and finite readouts](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7353560898)

## What survives several intermediate phase boundaries? {#ou-fiber-checkpoint-report-equivalence}

Pull each intermediate phase back to the preparation frame. Let $P$ be the set of all ordered disturbance products and $A=\{e^{i\alpha}\}$ the initial-phase subgroup. After undoing the known gate factors, the complete spinors at height $h$ form $q_hAP$. Put $\tau(u)=\tfrac12d_{S^2}(i,ui\bar u)$, the geodesic distance of a unit spinor from $A$. Comparing the two candidates reduces to the distance from their relative spinor to $APP^{-1}A$. The set $PP^{-1}$ is connected and contains the identity, so its transverse angles fill the interval from zero to $\Gamma=\max_{p,p'\in P}\tau(p\bar p')$. The initial phases on the two sides fill out both complex coordinate phases at each transverse angle. For nominal Hopf half-angle $\gamma$, the clean full-spinor chord is therefore $2\sin(\max\{0,\gamma-\Gamma\}/2)$. When the gate axes and the cosines of the phase budgets are real algebraic, maximize the sum of the two transverse coordinate squares of the difference product over the compact semialgebraic parameter domain to obtain $\sin^2\Gamma$. [Full-spinor separation for finitely many boundaries](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293995859)

If the effective terminal input lies along $\pm i$, the clean full Hopf directions fill a closed cap of angular radius $\delta_H=2\max_{p\in P}\tau(p)$. For the native gates, each pulled-back axis is parallel or perpendicular to $i$. Symmetric phase budgets make $\{\bar p i p:p\in P\}$ invariant under a half turn about $i$. A point at the outer radius and its half-turn image give diameter $2\delta_H$ up to the equator. Once the set reaches the equator, opposite equatorial points give diameter $\pi$. Thus $\Gamma=\min\{\delta_H,\pi/2\}$. The full direction and full spinor each admit a common clean report when $\gamma\le\Gamma$. A separately calibrated tilted axis can break the equivalence. If its transverse component has length $\sigma\in(0,1)$ and its phase bound is $0<\eta<\pi/4$, then $\Gamma=\arcsin(\sigma\sin2\eta)$ is strictly below $\delta_H=2\arcsin(\sigma\sin\eta)$. A positive height pair with nominal half-angle between those bounds can share a full direction, while its spinors remain separated. [Equivalence for native boundaries and the tilted-axis example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294004434)

### Which scale and direction work near phase saturation for a finite zero catalogue? {#ou-fiber-catalogue-phase-saturation}

For a fixed catalogue, let $\gamma_i(s)$ be the nominal half-angle of qualifying pair $i$ and put $\gamma_*=\max_s\min_i\gamma_i(s)$. A scale with positive separation for every pair exists exactly when the phase budget satisfies $\delta<\gamma_*$. The positive $W_k$ separation of each pair increases and then decreases with scale, peaking at its reciprocal scale. Whenever the catalogue's best minimum separation is positive, its optimum scale is unique. It is either a controlling pair's reciprocal scale or a scale where two pairs on opposite monotone branches have equal positive separation. The latter scales solve equations of degree at most six. [Scale branches for a finite catalogue](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

Fix the preparation scale. If any pair has $\gamma_i\le\delta$, its caps intersect and the worst-case scalar separation is zero. If all $\gamma_i>\delta$, the detector axis can vary in the plane, and the nominal directions lie on an arc of width at most $\pi/2$, shorten each oriented chord by $\sin(\gamma_i-\delta)/\sin\gamma_i$. The best scalar separation at fixed scale is the distance from the origin to the convex hull of these shortened chords. Each cap gap is at most the magnitude of the corresponding shortened projection. The axis given by the nearest hull point places every pair in one projection semicircle, so all those upper bounds are attained with the same axis. [Cap projections and the shortened chord hull](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294250406)

For the seven-zero catalogue on $[26,52]$ with gaps of at least $26/5$, the reciprocal scale of $(\gamma_8,\gamma_{10})$ remains optimal for $W_k$ throughout the positive-separation regime. Its critical angle is about $0.06930031633$. For the ten-zero catalogue on $[31,62]$ with gaps of at least $48/5$, two controlling half-angles coincide at $\lambda\approx103.9218409663$, with critical angle $\gamma_*\approx0.09998052519$. Their opposite slopes make the optimal scale shift to first order in $\gamma_*-\delta$. For fixed $W_k$, the first-order spacing coefficient is about $1.99539867001164$. Allowing one planar axis for the entire catalogue gives about $1.99539868190111$, with the limiting axis about $0.00010866374$ radians from $W_k$. The nominal coordinates use classical critical-line calibration. [Saturation expansion for the fixed axis](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294249972) · [Saturation expansion for a selectable planar axis](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294336805)

## When does an integer angular gap attain the first strictly negative mode bound? {#ou-fiber-integer-gap-endpoint}

The first strictly negative mode theorem in §G.8 gives $k_{\min}\le\lfloor\pi/\Delta\rfloor$ when every phase is at least $\Delta$ from zero. At the integer endpoint $\Delta=\pi/m$, equality requires equal mass on the vertices of a regular $m$-gon whose nearest vertices are at $\pm\Delta$. [G.8 paired Gaussian and first strictly negative mode theorem](appendix-a-hopf-fiber-clocks.md#ou-fiber-rational-rotor-paired-gaussian)

`MODEL` Fix the background, the externally prescribed gain $K=se^{i\phi}$, and $D>s>0$.
Use the added right rotor $c=(3+4i)/5=e^{i\theta}$ from G.8 and enlarge the allowed angles at both endpoints to $S=\mathbb Z\theta+(\pi/2)\mathbb Z$ in $\mathbb T=\mathbb R/(2\pi\mathbb Z)$. A forward angle pair $(\alpha,\beta)$ gives $t=\phi+\beta-\alpha$. Equal weighting with the exchanged branch symmetrizes the forward law under $t\mapsto-t$, giving $\mu$.
Write $d(t)$ for circular distance from zero, $a_k=\int\cos(kt)\,d\mu(t)$, and $k_{\min}=\min\{k\ge1:a_k<0\}$. The gap condition is $d(t)\ge\Delta$ almost surely. The constructions allow a free choice of one fixed forward joint law for all endpoints and tests.

`ARGUED` Let $m\ge2$. Put $b_j=\sin(j\Delta)$ for $1\le j<m$ and zero elsewhere, and $B(z)=\sum_j b_jz^j$. The sine recurrence from G.8 gives

$$
H(t)=(\cos t-\cos\Delta)|B(e^{it})|^2
    =\sum_{k=1}^{m-1}b_{m-1}b_{m-k}\cos(kt).
$$

Every cosine coefficient is strictly positive, and $H\le0$ where $d(t)\ge\Delta$. If the first $m-1$ modes are nonnegative, then $\int H\,d\mu=0$, those modes all vanish, and $\mu$ is concentrated on the zeros of $H$. The recurrence also gives

$$
(1-2\cos\Delta\,z+z^2)B(z)=\sin\Delta\,z(1+z^m).
$$

The two canceled roots $e^{\pm i\Delta}$ give the distance boundary, and the remaining roots of $1+z^m$ come from $B$. Thus the zero set is exactly $E_m=\{\Delta+2\pi j/m:0\le j<m\}$. Symmetry makes the complex Fourier moments equal to $a_k$. Multiplying moments $0$ through $m-1$ by $e^{-ik\Delta}$ and applying discrete Fourier inversion gives the unique uniform law on $E_m$. It has its first $m-1$ modes zero and $a_m=-1$. For $m=1$, the threshold $\pi$ allows only the point mass at $\pi$, which also gives $a_1=-1$.

The forward phases lie in $\phi+S$, so the paired law is concentrated on $A_\phi=(\phi+S)\cup(-\phi+S)$.
With free weights, every symmetric law concentrated there is possible. In each reversal orbit choose a representative $t$ in $\phi+S$, place the orbit's total mass on the pair $(0,t-\phi)$, and symmetrize.
By the irrationality of $\theta/(2\pi)$ in G.8, the finite-order elements of $S$ are exactly the four quarter turns. In the algebraic quotient $\mathbb T/S$ the step $2\pi/m$ has order $m/\gcd(m,4)$. The image of $E_m$ has that many classes and must fit into the at most two classes of $\pm\phi$. An image of one class occurs at $m=1,2,4$, with representatives $0,0,\pi/4$, respectively. Two classes occur only at $m=8$, with representatives $\pm\pi/8$. The gain criterion for equality is therefore exact.

| $m$ | Gain angles allowing $k_{\min}=m$ |
| --- | --- |
| $1,2$ | $\phi\in S$ |
| $4$ | $\phi\in\pi/4+S$ |
| $8$ | $\phi\in(\pi/8+S)\cup(-\pi/8+S)$ |
| All others | None |

For a prescribed forward law at an admitted gain, equality still requires its paired law to be uniform on $E_m$.

At excluded endpoints with $m\ge2$, the largest attainable $k_{\min}$ is $m-1$. Uniqueness gives the upper bound. Put $n=m-1$ and choose
$r\in(\max\{\Delta,\pi/(2n)\},\pi/n)$. The regular grid $t_j=r+2\pi j/n$ for $0\le j<n$ has $d(t_j)\ge r>\Delta$ and $\cos(nt_j)=\cos(nr)<0$. Its uniform average cancels the first $n-1$ cosines. The vertex cosines are distinct, since two opposite angles would require $r\in(\pi/n)\mathbb Z$.
The matrix $(\cos(kt_j))_{0\le k,j<n}$ is invertible because row $k$ evaluates a degree-$k$ Chebyshev polynomial at those distinct cosines.
Use density of $\phi+S$ to replace the vertices by nearby actual forward phases. The strict gap and mode sign persist. Solving the perturbed moment system with right-hand side $(1,0,\ldots,0)$ gives weights close to $1/n$, hence positive. Symmetrization preserves the cosine moments, so the $n$ forward phases attain $k_{\min}=n$. This also covers $n=1$. At $m=1$ with $\phi\notin S$, there is no eligible law.

A finite preparation budget can change the cutoff. If each endpoint allows only $j\theta+\ell\pi/2$ with $|j|\le N$, the relative exponent has magnitude at most $2N$. Take $\Delta=\pi/2$ and $\phi=(2N+1)\theta$. The full group admits $k_{\min}=2$. Under the finite budget, either boundary angle $\pm\pi/2$ would force $\theta/(2\pi)$ to be rational.
The quarter turns alone put some forward phase in the open semicircle of negative cosine, so eligible laws exist and all have $a_1<0$.

If a small amount of phase mass is allowed inside the gap, there is a quantitative question. Fix the number of modes $m\ge1$ to be tested and $0<\Delta\le\pi$. Write $p=\mu\{d(t)<\Delta\}$ for the near-match mass. Phases at distance exactly $\Delta$ still belong to the far region. How small can $p$ be for a symmetric probability law on the circle passing all of the first $m$ mode tests?

`ARGUED` Put $q=\cos\Delta$, $x=\cos t$, and write $T_k(x)=\cos(k\arccos x)$ for the Chebyshev polynomials. In cosine coordinates the near region is $x>q$ and the far region is $-1\le x\le q$. Each interior cosine $x$ represents two opposite phases with equal mass. Let $p_{\min}(m,\Delta)$ be the minimum near-match mass among all symmetric probability laws on the circle with $a_1,\ldots,a_m\ge0$. Then

$$
\begin{aligned}
r&=\max\left\{0,\ \max_{\substack{w_k\ge0\\\sum_{k=1}^m w_k=1}}
          \left[-\max_{-1\le x\le q}\sum_{k=1}^m w_kT_k(x)\right]\right\},\\
p_{\min}(m,\Delta)&=\frac{r}{1+r}.
\end{aligned}
$$

Moving the near mass to zero phase preserves $p$ and can only increase the moments since $T_k(x)\le1$. The conditional far moment vector $b=(b_1,\ldots,b_m)$ ranges over the compact convex hull $C$ of the curve $(T_1(x),\ldots,T_m(x))$ for $-1\le x\le q$. Feasibility is thus equivalent to the existence of $b\in C$ with $p+(1-p)b_k\ge0$ for every $1\le k\le m$. For $p<1$ this requires $\max_{b\in C}\min_k b_k\ge-p/(1-p)$. Finite-dimensional bilinear minimax on $C$ and the weight simplex writes $\max_b\min_k b_k$ as $\min_w\max_{x\in[-1,q]}\sum_k w_k T_k(x)$, giving the formula. Compactness ensures attainment, and $r\le1$. By Carathéodory's theorem at most $m+1$ far cosine values are needed. For fixed $w$, the far maximum of the polynomial can be checked at the interval endpoints and its real stationary points (only endpoints for a constant polynomial).

The calculation also gives a lower bound that can be checked by hand. Suppose $P(x)=\lambda+\sum_{k=1}^m\beta_k T_k(x)$ has $\beta_k\ge0$, satisfies $P(x)\le0$ in the far region, and has $P(1)\le1$. Then $P(x)\le1$ throughout the near region as well. Integration gives $p\ge\lambda+\sum_k\beta_ka_k\ge\lambda$. When $r>0$, using the maximizing weights in the formula and setting $P(x)=(r+\sum_k w_k T_k(x))/(1+r)$ gives the optimal lower bound.

For the open arc, $p_{\min}>0$ precisely when $\Delta>\pi/(m+1)$. Put $\rho=\pi/(m+1)$. For $\Delta\le\rho$, rotate the uniform law on a regular $(m+1)$-gon by $\Delta$ and symmetrize under phase reversal. The nearest vertex is at distance $\Delta$ and the first $m$ moments vanish, giving $p=0$ even at the threshold. For $\Delta>\rho$, put $b_j=\sin(j\rho)$ for $1\le j\le m$, $Q(t)=|\sum_{j=1}^m b_je^{ijt}|^2$, and $H(t)=(\cos t-q)Q(t)$. By the sine recurrence above, $(\cos t-\cos\rho)Q(t)$ has zero constant term and cosine coefficient $b_mb_{m+1-k}>0$ at each $1\le k\le m$. All Fourier coefficients of $Q$ are nonnegative. Thus $H$ has positive constant term $(\cos\rho-q)\sum_j b_j^2$ and nonnegative cosine coefficients. In the far region $H\le0$, and on the whole circle $H\le H(0)=(1-q)(\sum_j b_j)^2$. If the first $m$ modes are nonnegative, the integral is at least the constant term and at most $pH(0)$. Hence

$$
p\ge\frac{(\cos\rho-q)\sum_j b_j^2}{(1-q)(\sum_j b_j)^2}>0 .
$$

At the integer endpoint $m=3$, $\Delta=\pi/3$, passing the third mode as well requires a minimum mass of exactly $1/7$. Here $q=1/2$. Consider the cubic polynomial

$$
\begin{aligned}
P(x)&=\frac{(x-1/2)(x+3/4)^2}{49/32}\\
&=\frac17+\frac{18}{49}T_1(x)
            +\frac{16}{49}T_2(x)+\frac8{49}T_3(x).
\end{aligned}
$$

The factorization gives $P\le0$ in the far region, $P(1)=1$, and the three cosine coefficients are positive, so $p\ge1/7$. Assign masses $1/7,2/5,16/35$ to the cosines $1,1/2,-3/4$, respectively. The mass of each of the last two points is split equally between the two opposite phases. In particular $\pm\pi/3$ lie on the far boundary. Substituting $T_1=x$, $T_2=2x^2-1$, and $T_3=4x^3-3x$ gives $a_1=a_2=a_3=0$ and $p=1/7$, attaining the bound. At equality all three moments must vanish. The near mass must concentrate on the unique point $x=1$ with $P=1$ (the coefficient of $T_1$ is positive), and the far mass on the two zeros $1/2,-3/4$ of $P$. Normalization and the first two moments uniquely determine the three stated masses, so the symmetric law is unique. Substituting $T_4=8x^4-8x^2+1$ yields the fourth moment.

$$
a_4=\frac17-\frac25\cdot\frac12-\frac{16}{35}\cdot\frac{31}{32}=-\frac12 .
$$

Finite test tolerances can also be converted into a mass bound. If $a_k\ge-\epsilon_k$ with $\epsilon_k\ge0$, the polynomial above gives $p\ge\lambda-\sum_k\beta_k\epsilon_k$. When $r>0$, the optimal weights yield $\min_{1\le k\le m}a_k\le\sum_k w_ka_k\le(1+r)p-r$. Mixing a far law with optimal minimum moment with mass at zero phase attains this upper bound on the minimum moment. Thus for a common tolerance $\epsilon_k=\epsilon$, the minimum mass on the circle is

$$
p_{\min,\epsilon}=\max\left\{0,\frac{r-\epsilon}{1+r}\right\}.
$$

When $r=0$, a feasible law with zero near mass already exists, so the formula still holds. In the three-mode example $r=1/6$, giving $p_{\min,\epsilon}=\max\{0,(1-6\epsilon)/7\}$.

On a ring of squared radius $u>0$, the fixed-background ring coefficients from G.8 are

$$
\begin{aligned}
g_k(u)&=J_k(u)a_k,\\
J_k(u)&=e^{-2Du}I_k(2su)
       =e^{-2Du}\sum_{h\ge0}\frac{(su)^{2h+k}}{h!(h+k)!}>0 .
\end{aligned}
$$

Here $I_k$ is the modified Bessel function. If observed coefficients satisfy $\widehat g_k\ge-\tau_k$ with a certified error $|\widehat g_k-g_k|\le e_k$ for $\tau_k,e_k\ge0$, use $\epsilon_k=(\tau_k+e_k)/J_k(u)$. The smaller the multiplier, the larger the moment error allowed by the same absolute error in the reading. Conversely, if $r>0$ and $p<r/(1+r)$, at least one of the first $m$ ring coefficients is at most $-[r-(1+r)p]\min_{1\le k\le m} J_k(u)<0$. The fourth mode in the example directly gives $g_4(u)=-J_4(u)/2$.

The minimum over the circle also constrains native phases. Under a finite preparation budget, let $X$ be the set of cosines of all available forward phases. With freedom to select one joint law, the actual minimum mass is given by the finite linear program

$$
\min_{\substack{v_x\ge0,\ \sum_{x\in X}v_x=1\\
                 \sum_{x\in X}v_x T_k(x)\ge0,\ 1\le k\le m}}
     \sum_{x\in X,\ x>q}v_x .
$$

This problem may be infeasible or have a minimum above the lower bound on the circle. If the full group $S$, arbitrary finite support and freely chosen correlated weights are allowed, then for $0<\Delta<\pi$ the native infimum equals the minimum on the circle. First mix the finitely supported optimal law on the circle with arbitrarily little mass at zero phase to make the first $m$ moments strictly positive. Then use the density of $\phi+S$ to approximate each forward representative within its own near or far region (approach boundary points from the far side), preserving the weights and strict moment signs, and symmetrize by exchange. Let the added mass tend to zero. In the three-mode example the full group cannot attain $1/7$. The unique optimal law requires zero phase, so $\phi\in S$, and it also requires $\pm\pi/3$. The finite-order elements of $S$ consist only of the quarter turns, however, so $\pi/3\notin S$. For $\Delta=\pi$ the far region contains only $\pi$, which is available exactly when $\phi\in S$. In that case zero phase is available too, and equal mass at zero and the half turn attains $p_{\min}=1/2$. Otherwise every available phase is near and $p=1$. For a prescribed preparation law, its own mass and moments must still be checked.

The three-mode example at $\Delta=\pi/3$ gives $1/7$. Testing one more mode yields a stronger bound. More generally, take an integer $n\ge3$ and $\Delta=2\pi/n$, and place one vertex of a regular $n$-gon at zero. Its two neighbours mark the boundary of the open near arc.

`ARGUED` Nonnegativity of the first $n-2$ modes forces $p\ge1/n$ for symmetric probability laws on the circle. The unique equality law is uniform on $G_n=\{j\Delta:0\le j<n\}$. Even with freely chosen positive frequencies, fewer than $n-2$ tests cannot guarantee this bound. Following the polynomial lower bound above, retain $q=\cos\Delta$ and construct

$$
\begin{aligned}
b_k&=\frac{n-k+\sin(k\Delta)/\sin\Delta}{n^2},
     \qquad 0\le k\le n-2,\\
F_n(t)&=\left|\sum_{j=0}^{n-1}e^{ijt}\right|^2,\\
P_n(t)&=b_0+2\sum_{k=1}^{n-2}b_k\cos(kt)\\
      &=\frac{1-q}{n^2}\frac{F_n(t)}{\cos t-q}.
\end{aligned}
$$

The last expression extends by continuity at $t=\pm\Delta$. Extend $b_k$ evenly and set $b_k=0$ for $|k|\ge n-1$. The sine recurrence gives

$$
\frac{b_{k-1}+b_{k+1}}2-qb_k
 =\frac{1-q}{n^2}(n-k),\qquad 0\le k\le n-1.
$$

These are the Fourier coefficients of the product $(\cos t-q)P_n(t)$, verifying the factorization. For $h=n-k\ge2$, the numerator is $h-\sin(h\Delta)/\sin\Delta>0$ because the sine ratio sums $h$ unit complex numbers with common ratio $e^{2i\Delta}\ne1$. The sum has modulus strictly less than $h$. Since $P_n(0)=1$ and all coefficients are strictly positive, $P_n<1$ away from zero. In the far region $P_n\le0$, with zeros exactly at $G_n\setminus\{0\}$. At the boundary the double zero of $F_n$ leaves a zero after division by the simple zero of the denominator. Hence

$$
\begin{aligned}
\mathbf{1}_{\{d(t)<\Delta\}}&\ge P_n(t),\\
p&\ge\frac1n+2\sum_{k=1}^{n-2}b_k a_k.
\end{aligned}
$$

If $p=1/n$ and the first $n-2$ moments are nonnegative, equality under integration concentrates the law on $G_n$ and forces $a_1=\cdots=a_{n-2}=0$. On this grid $a_{n-1}=a_1$. Symmetry makes the complex Fourier moments real, so discrete Fourier inversion gives mass $1/n$ at each vertex. This law has moments $a_k=\mathbf{1}_{n\mid k}$, giving the same minimum and unique equality law for longer prefixes and for all modes. In particular, $p_{\min}(4,\pi/3)=1/6$.

To prove minimality of the number of tests, suppose a nonempty finite set $I$ of positive frequencies forces $p\ge1/n$. The compact convex hull minimax argument above applies equally to $I$. The uniform polygon attains $1/n$, so an optimal polynomial lower bound has the form $P(t)=1/n+\sum_{k\in I}\beta_k\cos(kt)$ with $\beta_k\ge0$. The empty set plainly permits a symmetrized far point mass with $p=0$. For a nonempty set, equality under integration against the uniform polygon gives $P(j\Delta)=\mathbf{1}_{j=0}$ and zero coefficients at all multiples of $n$. Group the frequencies with positive coefficients by $k\equiv\pm j\pmod n$ for $1\le j<n/2$. Discrete Fourier inversion gives total coefficient $2/n$ in each group. For even $n$, the self-opposite class $n/2$ has total coefficient $1/n$.

Derivatives at these grid points vanish except possibly at $\pm\Delta$, since strictly far vertices are local maxima of the polynomial and $P$ is even. Put $L=-2P'(\Delta)\ge0$, using $P\le0$ on the far side of the boundary. In group $j$, use signed integers $\ell_k=k$ or $\ell_k=-k$ with $\ell_k\equiv j\pmod n$. The discrete sine transform of the derivative samples gives

$$
\sum_{k\equiv\pm j\bmod n}\beta_k\ell_k
 =\frac{2L}{n}\sin(j\Delta).
$$

Indeed, the group's derivative samples are $-(\sum_k\beta_k\ell_k)\sin(jv\Delta)$, where $v$ indexes grid points, and the two boundary samples are opposite. If the group has only one frequency, write its signed integer as $\ell^{(j)}$. It must satisfy $\ell^{(j)}=L\sin(j\Delta)>0$. No such group exists when $L=0$.

If two distinct groups $j,j'$ each have only one frequency, then $\sin(j\Delta)/\sin(j'\Delta)=\ell^{(j)}/\ell^{(j')}=A/B$ for coprime positive integers $A,B$. Put $\zeta=e^{i\Delta}$ and $X_j=\zeta^j-\zeta^{-j}$. By Bézout's identity the common value $X_j/A=X_{j'}/B$ is a nonzero algebraic integer. If either $A$ or $B$ exceeds $2$, every conjugate has modulus less than $1$, contradicting the nonzero integer norm. If $A=B=1$, the signed integers coincide, contradicting the distinct classes. After exchanging the groups if necessary, the remaining case is $A=2,B=1$. Every conjugate of $X_j/2$ has modulus at most $1$, so the integral norm forces modulus $1$ at this embedding as well. Thus $j\Delta=\pi/2$ and $j'\Delta\in\{\pi/6,5\pi/6\}$. These angles contradict $j\equiv2j'\pmod n$, which would follow from $\ell^{(j)}=2\ell^{(j')}$.

Consequently at most one paired residue class can use only one frequency, and each other paired class needs at least two. Odd $n$ requires at least $2((n-1)/2)-1=n-2$ frequencies. Even $n$, counting the self-opposite class, requires at least $2(n/2-1)-1+1=n-2$. Every smaller frequency set therefore allows a symmetric law with $p<1/n$.

Since $P_n(0)=1$, we have $2\sum_{k=1}^{n-2}b_k=1-1/n$. Under a common normalized moment tolerance $a_k\ge-\epsilon$ ($\epsilon\ge0$), the exact circle minimum for the first $n-2$ modes is

$$
p_{\min,\epsilon}=\max\left\{0,\frac{1-(n-1)\epsilon}{n}\right\}.
$$

The bound is attained by placing this mass at zero and dividing the remainder equally among the other $n-1$ vertices. This law has $a_k=1$ at multiples of $n$ and $a_k=(np_{\min,\epsilon}-1)/(n-1)$ otherwise, so the same minimum holds for all modes. Ring coefficient errors are still converted mode by mode using the multiplier $J_k(u)$ above.

In this section's model with fixed gain $K=se^{i\phi}$, $D>s>0$ and equal exchange in the common frame, the infimum for the first $n-2$ tests at zero tolerance is still $1/n$ on the full abstract group $S$ with one freely chosen correlated preparation law, by the finite-mode density approximation above. Exact attainment requires the uniform law on $G_n$, in particular availability of phase zero, so $\phi\in S$. Then $G_n\subset S$ holds precisely when $n\mid4$, giving exact attainment for $n\ge3$ only when $n=4$ and $\phi\in S$. Finite budgets and actual preparations on the original 64 addresses must use their own available phases and weights.

For reflection positivity in Q4, a strict phase gap bounds the first negative mode from above. Insufficient near-match mass also gives a negative coefficient among the tested modes. In either case G.8 turns the negative mode into a negative volume test in an endpoint ball. [Reflection positivity in Q4](ch15-unified-verdict-and-open-roadmap.md#prob-ou-q4-lorentzian-gravity-and-dark-energy)

### Mixed ring tests on 128 actual zeros {#ou-fiber-mixed-zero-ring-tests}

`MODEL` Draw uniformly from the first 128 zeros with positive ordinates, counted with multiplicity. The original weights are $w_i=1/128$, with zero indices starting at 1. The critical-line theorem gives $\rho_i=1/2+\mathrm i\gamma_i$. Arb encloses the indexed ordinates and checks $N(284)=128$, where $N(T)$ counts positive ordinates at most $T$ with multiplicity. Evaluate the published nineteen-site matrix at zero energy shift as $M_i=\operatorname{matrix}(0,\operatorname{phases}(\gamma_i))$. Eliminate the sixteen sites outside the zero-based indices $6,7,8$, then eliminate site $8$ with pivot $d_i$. The resulting two-endpoint Schur complement has diagonals $D_{Li},D_{Ri}$. In the original common frame the complex coupling $K_i$ is minus its off-diagonal entry $S_{i,01}$, and $s_i=|K_i|$. [@thm-ou-ch03-imported-rh] · [Published matrix and phase functions](https://github.com/the-omega-institute/trureturing-experiments/blob/d5403d62c7ad07fc0bf1b984099403b6155a2730/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)

Given background $i$, use one selectable joint law for the endpoint angles $(\alpha,\beta)$ in both tests. Give the forward and exchanged orientations equal weight. Exchange sends $(K_i,\alpha,\beta,D_{Li},D_{Ri})\mapsto(\bar K_i,\beta,\alpha,D_{Ri},D_{Li})$, so the paired law $\mu_i$ of $t=\arg K_i+\beta-\alpha$ modulo a full turn is symmetric about $t=0$. Continuous preparation can choose $\alpha=0$ and $\beta=t-\arg K_i$ before the fair exchange, allowing any such conditional law. The Poisson preparation in G.8 specifies one particular law. [Paired Gaussian kernel in G.8](appendix-a-hopf-fiber-clocks.md#ou-fiber-rational-rotor-paired-gaussian)

On the ring $\sqrt u(e^{\mathrm i\eta},0)$ of squared radius $u=1/8$, both orientations have the diagonal Gaussian factor $e^{-u(D_{Li}+D_{Ri})}$. The choice $F_i=1$ uses the G.8 kernel with value one at the origin. The choice $F_i=d_i^{-2}$ retains the relative Gaussian integration factor for two complex components per site. The sixteen eliminated sites contribute a common constant that cancels. Multiply each row's ring coefficients by its $F_i$ before mixing. Let $X=\cos t$ and write $\mathbb E_i$ for expectation under $\mu_i$.

$$
\begin{aligned}
J_{ik}&=F_i e^{-u(D_{Li}+D_{Ri})}I_k(2s_i u),\qquad
Z_k=\sum_i w_iJ_{ik},\\
q_i&=\frac{w_iJ_{i1}}{Z_1},\qquad
r_i=\frac{J_{i2}}{J_{i1}},\qquad \bar r=\sum_i q_i r_i,\\
m_1&=\sum_i q_i\mathbb E_i X,\qquad
m_2=\sum_i q_i r_i\mathbb E_i(2X^2-1).
\end{aligned}
$$

`ARGUED` The modified Bessel function $I_k$ comes from the Fourier expansion of the cross exponential. The mixed ring coefficients at modes $1,2$ are $Z_1m_1,Z_1m_2$. Normalizing the second by its own total gain $Z_2$ gives $m_2/\bar r$. The two tests pass exactly when $m_1,m_2\ge0$. The open semicircle is the near-match event $X>0$, with $X=0$ on the far side. The objective $p=\sum_i q_i\mu_i(X>0)$ uses the first-mode reweighting. The original uniform probability $p_w=\sum_i w_i\mu_i(X>0)$ is a separate objective.

For continuous preparation, move the near mass to $X=1$ and split far mass at $X$ between $-1,0$ in proportions $-X,1+X$. This preserves $p$ and weakly increases both moments. If $y_i$ is row $i$'s total mass at $\pm1$, the first test requires $2p\ge\sum_i q_i y_i$ and the second requires $\sum_i q_i r_i y_i\ge\bar r/2$. Splitting $y_i$ equally between $\pm1$ attains equality in the first test. Split the remaining mass equally between phases $\pm\pi/2$. Each unit of occupied mass $q_i y_i$ contributes $r_i$ toward the second requirement, so fill rows in decreasing order of $r_i$ up to $\bar r/2$, taking only the needed fraction of the crossing row. The resulting minimum is $E=\frac12\sum_i q_i y_i$, with both moments zero. The two prefactors give the same $r_i$ and both cross at zero number 83. The $q_i$ and the fraction of the crossing row change. With a single background the same calculation gives $1/4$.

Let $r_*$ be the crossing ratio and set $c_i=r_i/(4r_*)$. The exact lower bound follows from the rowwise inequality

$$
P_i(X)=\min\{c_i,\tfrac12-c_i\}+\tfrac12 X+c_i(2X^2-1)
\le \mathbf{1}_{\{X>0\}} .
$$

On $[-1,0]$, $P_i$ is strictly convex and both endpoint values are at most zero. On $0<X\le1$, $P_i(X)\le P_i(1)\le1$, with the first inequality strict for $X<1$. Integrating with weights $q_i$ gives $E$ as the sum of the constant terms because the allocation above uses only equality points and both moments vanish.

When the endpoints can use only quarter turns, the forward phase difference is $j\pi/2$ for $j=0,1,2,3$. With $z_i=K_i/s_i$, the four cosines $x_{ij}$ in order are $(\Re z_i,-\Im z_i,-\Re z_i,\Im z_i)$. Exchange reverses the phase, preserving both moments and the near indicator. Taking expectations on these four points with nonnegative row probabilities $v_{ij}$ summing to one gives a finite linear program. Minimize $p$ subject to $m_1,m_2\ge0$. Uniform turn weights make both moments zero. All 512 cosines here satisfy $0<|x_{ij}|<1$, so the inequality for $P_i$ is strict at every available point. Taking the smallest of the four positive gaps in each row and summing with weights $q_i$ gives a strict positive lower bound on the excess of the quarter-turn minimum $E_{\rm QT}$ over $E$.

`ARGUED` To verify the quarter-turn optimum, label the two positive cosines in a row $0<B_i<A_i<1$. For $\lambda,\nu\ge0$ score each point by
$L_{ij}=\mathbf{1}_{\{x_{ij}>0\}}-\lambda x_{ij}-\nu r_i(2x_{ij}^2-1)$.
Then $p\ge\sum_i q_i\min_j L_{ij}$. Tie $+A_h,-A_h$ in row $h$ and $+A_\ell,-B_\ell$ in row $\ell$ to obtain

$$
\lambda=\frac{1}{2A_h},\qquad
\nu=\frac{1-\lambda(A_\ell+B_\ell)}{2r_\ell(A_\ell^2-B_\ell^2)} .
$$

Use Arb to check that the multipliers are positive, that the specified ties minimize their row scores, and that every other row has a unique minimum. Start at the negative cosine in the two tied rows. Solve $m_2=0$ for the fraction moved to the positive cosine in row $\ell$, then solve $m_1=0$ for the fraction moved in row $h$. The move in row $h$ leaves $m_2$ unchanged. With both fractions in $(0,1)$, this law attains the dual bound. Apply these checks and enclose the value for each prefactor in the table.

| Factor | Continuous $E$ | Quarter-turn $E_{\rm QT}$ | Increase |
| --- | ---: | ---: | ---: |
| $1$ | $0.207530329568$ | $0.227002674344$ | $0.019472344776$ |
| $d_i^{-2}$ | $0.206854934076$ | $0.227028383229$ | $0.020173449153$ |

The table gives values in the original common frame rounded to 12 decimal places. The tied rows $(h,\ell)$ are $(50,123)$ and $(23,118)$, respectively. The original uniform probabilities $p_w$ of the continuous minimizing laws are about $0.140091484798$ and $0.139859976639$. Continuous angle differences absorb the fixed rotation $\bar C_0/|C_0|$, where $C_0$ is the coupling at zero clock phases, leaving $E$ the same. Rotating the couplings while holding the four endpoint differences fixed changes the four cosines. The quarter-turn minima in that frame are about $0.226874733622$ and $0.226966881272$, respectively.

These bounds apply to modes $1,2$ at the stated radius with selectable conditional weights. Below the corresponding bound, at least one of the two coefficients is strictly negative. Reflection positivity still requires the other tests, and a prescribed preparation with noisy readouts needs its own moments and error bounds. The word $1\to330$ and its repetitions supply algebraic support for the quarter turns. Sampling the zero index and background-dependent pair weights, exchanging the endpoints with equal probability, and obtaining a readout tied to the Gaussian ring moments remain open on the original 64 addresses. [Native quarter-turn word](appendix-a-hopf-fiber-clocks.md#ou-fiber-phase-native-word-readouts)

## Five one-step probabilities determine a three-pair tolerance curve {#ou-five-threshold-joint-orthogonality}

`MODEL` Draw a depth-two bilateral native word from any fixed joint distribution on its 4,096 addresses. Independently draw a Haar starting ray $x$ and use the same word $F$ twice. Let $S(t)$ be the probability that $|\langle x,Fx\rangle|\le t$. Let $T(t)$ be the probability that every pair among $x,Fx,F^2x$ passes that same test, using unit lifts. Write $a=1/2$ and $b=\sqrt3/2$. For example, words with absolute left and right scalar parts $0$ and $1$ send every ray to an orthogonal ray and return to the original ray on the second application. Thus they always pass the first test, and fail the joint test at every $t<1$. [Six conditional probability laws](https://github.com/the-omega-institute/trureturing-experiments/blob/6c716be6165625ae4f007795f82b346eb5596fc4/experiments/ch39-omega-research/replay/native-axis-order/haar-ray-angular-tolerance.md)

`ARGUED` For $0\le t<1$, the six unordered classes $(0,0),(0,a),(0,1),(a,a),(a,1),(1,1)$ have first-test probabilities $t,\min(t/b,1),1,(\min(t,a)+t)/(1+a),\mathbf1_{t\ge a},0$. The mixture $S$ is affine on each of $[0,a)$, $[a,b]$, $[b,1)$. Its value at zero, jump at $a$, two changes of slope and remaining slope give five independent linear coordinates on the normalized class weights. The five inclusive readings at $0,1/4,a,3/4,15/16$ supply precisely this information by interpolation and extrapolation. Substituting the recovered weights in the joint column gives $T$ on the whole interval. Below one, $T$ determines the three weights on $(0,a),(a,a),(a,1)$. The two nuisance columns $1,t$ are independent at any two distinct informative thresholds. Three independent coordinates modulo those columns require at least five fixed readings. A missing direction can be perturbed both ways at an interior probability vector, producing actual laws with equal readings. [Inverse and lower bound](https://github.com/the-omega-institute/trureturing-experiments/blob/3c27b4a802d11284bc7f3df2d9f261667edf7f48/experiments/ch39-omega-research/replay/native-axis-order/one-step-tolerance-inversion.md)

`ARGUED` Suppose each reported population value of $S$ has an unknown error of modulus at most $\varepsilon$. Fix five ordinary thresholds in $[0,1]$ before seeing the readings, with exact placement and inclusive comparisons. The estimate may be any CDF. Measure loss by uniform distance to the true $T$, taking the worst case over all class laws and admissible reading errors. For $h=2\varepsilon$ and $k=b/(1-b)$ the infimum of this worst-case error over designs and estimators is

$$
\frac12\min\{(6+2k)h,\ b+(6-5b)h,\ 1\}.
$$

When $0<h<1/(7+2k)$ the five thresholds $0,a-d,a,b,1-d$ approach the infimum as $d\downarrow0$. Every fixed finite set leaves a strict gap. The small-noise gain is the limit of the minimax error divided by $\varepsilon$ as $\varepsilon\downarrow0$. Its infimum over designs is $12+4\sqrt3$, about $18.93$. The rational five-point design above has exact small-noise gain $(180+140\sqrt3)/11$, about $38.41$. For $1/(7+2k)\le h\le1/(6+k)$, the three ordinary readings $S(0),S(a),S(b)$ already attain the bound. For larger $h$ a fixed CDF attains error $1/2$. If estimates must themselves arise from one native mixture, the exact error at $\varepsilon\ge1/2$ is $8/15$. [Small-error argument](https://github.com/the-omega-institute/trureturing-experiments/blob/00e583c91b6e594e2ed74e1cc46f0e8f2023c4a5/experiments/ch39-omega-research/replay/native-axis-order/tolerance-error-amplification.md) · [All noise levels](https://github.com/the-omega-institute/trureturing-experiments/blob/bd6e79319d2df537f6c7e5648bda8dbc9f35f29d/experiments/ch39-omega-research/replay/native-axis-order/tolerance-finite-noise-risk.md)

`ARGUED` The uniform distance between two curves is the largest absolute difference at the endpoints or one-sided limits of their affine pieces. Interpolating the witness laws gives the lower bound at intermediate noise levels. For feasible readings, the midpoint of the upper and lower envelopes of compatible target curves is again a CDF. Its worst-case uniform error is at most half the diameter of the compatible family in uniform distance.

`CERT` The symbolic replay checks the two extremal pairs of probability laws at the regime boundaries, the residual bounds for the four target rows at $a-,a,b,1-$ from the observation rows at $0,a,b$, and the native-mixture center for large noise. [Exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/bd6e79319d2df537f6c7e5648bda8dbc9f35f29d/experiments/ch39-omega-research/replay/native-axis-order/tolerance-finite-noise-risk.py)

`MODEL` At each nonempty height cutoff $H$, give equal weight to every occurrence of a nontrivial zeta zero with ordinate $0<\gamma\le H$, counting analytic multiplicity. Apply the Appendix D sign rule to the six prime phases $\gamma\log p+\phi_p$, with fixed offsets $\phi_p$. Draw the starting ray independently from Haar measure. [Six-prime sign-word encoding in Appendix D](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail)

`ARGUED` The noiseless inverse applies to the resulting class law at each cutoff. By the frozen rational linear independence theorem for prime logarithms, every nonzero integer combination of the six logarithms gives a nonzero Fourier frequency. Hlawka’s unconditional equidistribution of $\{\alpha\gamma\}$ for fixed $\alpha\ne0$ makes each nonconstant Fourier average tend to zero as $H\to\infty$. Weyl’s criterion gives joint Haar equidistribution of the six phases. The word cells have Haar-null boundaries, so the empirical class law converges to the Haar class law. Each CDF mixes conditional probability curves valued in $[0,1]$, so its uniform distance to its limit is at most the total variation distance between the class laws. [Frozen prime-logarithm independence](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence) · [Ford and Zaharescu, *On the Distribution of Imaginary Parts of Zeros of the Riemann Zeta Function* (2004), §1](https://arxiv.org/abs/math/0405459v2)

Chapter 3’s frozen RH theorem places these zeros on the critical line [@thm-ou-ch03-imported-rh].

## Which prime phases escape an endpoint-only test? {#ou-four-multiple-endpoint-only}

`MODEL` Fix a prime $p$ and sample uniformly from the ordinates $0<\gamma\le T$ of nontrivial Riemann zeta zeros, counting multiplicities. The phase in turns is $x=\{\gamma\log p/(2\pi)\}$. A phase passes when $|mx-j|>t$ for $m=1,2,3,4$ and every integer $j$. The instrument applies a prescribed forward displacement of $d$ turns to the same starting phase. Compare testing both endpoints with testing every point of the closed segment. Both readings fail when $x+d>1$. The denominator is the total count $N(T)$ with multiplicity. [Continuous-scan and zero-displacement lengths in `clearance_volume`](https://github.com/the-omega-institute/trureturing/blob/7e4de48a511d408669e5e0ffe7256794091e932f/D5/S3/Observer/Conditioning/FourMultiplePhaseClearance.lean#L196-L203)

`ARGUED` For $0<t<1/7$ and $0\le d\le t/2+\min(t/6,(1-7t)/12)$, the starts that pass both endpoint tests and fail the whole-segment test have total length $2\max(0,d-t/2)$. Reduce $j/m$ to $a/q$. The widest forbidden interval with this center has radius $t/q$. Between neighbors $a/q,b/r$ of the Farey sequence of order four, this leaves an open window of length $(1-(q+r)t)/(qr)$. The shortest of the six windows has length $(1-7t)/12$. The gaps around $1/4$ and $3/4$ have width $t/2$. Every other interior gap is at least $2t/3$ wide and cannot be crossed at $d\le2t/3$. Crossing a closed gap $[u,v]$ requires $v-d<x<u$. The neighboring windows each have length at least $d-t/2$, so in the stated step range each narrow gap contributes a disjoint length $\max(0,d-t/2)$ of starts. The two tests agree through $d=t/2$ and disagree on a set of positive measure just above it. [Original interval derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7377421891) · [Exact check at rational parameters](#ou-four-multiple-endpoint-only-exact)

`ARGUED` Fix $p,t,d$. By the frozen theorem [@thm-ou-ch03-imported-rh], the nontrivial zeros have the form $\rho=1/2+i\gamma$. At each fixed integer $k>0$, take the base $p^k$ in the sharp-cutoff Landau formula and divide by $p^{k/2}$. This gives $\sum_{0<\gamma\le T}e^{ik\gamma\log p}=O_{p,k}(T)$. Negative frequencies follow by conjugation. The multiplicity count $N(T)\sim T\log T/(2\pi)$ makes the average at every nonzero frequency tend to zero. By Weyl’s criterion the lengths of these acceptance and missed-crossing sets, each with finite boundary, are their limiting frequencies among all $N(T)$ ordinates. [Sharp-cutoff formula in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Fixed-frequency argument](https://github.com/the-omega-institute/trureturing/issues/38714#issuecomment-7361978540)

### Exact arithmetic at the chosen step {#ou-four-multiple-endpoint-only-exact}

`CERT` Take $t=1/40$ and $d=1/64$ of a turn. The six open windows have lengths $7/32$, $11/160$, and $7/48$, each appearing twice by reflection. Every window is longer than $d$, so the whole-segment acceptance length is $2(7/32+11/160+7/48)-6/64=371/480$. Each narrow gap adds $1/64-1/80=1/320$ of starts that pass both endpoint tests. The endpoint acceptance length is therefore $371/480+1/160=187/240$. All three fractions use a whole turn as the denominator and apply to this tolerance and step.

`ARGUED` At the same parameters and for any fixed prime $p$, the Landau and Weyl argument above gives limiting acceptance fractions $187/240$ for the endpoints and $371/480$ for the whole segment. The limiting missed-crossing fraction is $1/160$ among the positive zero ordinates counted with multiplicity.

## Two symmetric phase tests at a finite zero height {#ou-native-two-symmetric-finite-phase-tests-detail}

`MODEL` At a uniformly sampled positive ordinate $\gamma\le T$ counted with multiplicity, let $\theta_j=\gamma\log p_j$ for $(p_j)=(2,3,5,7,11,13)$. Choose an unordered pair $a,b$ uniformly and accept a comparison with probability $(1+\cos(\theta_a-\theta_b))/2$. Independently select one of the six clocks uniformly and accept a second comparison with probability $(1+\cos\theta_j)/2$. Conditional on the ordinate and selected clocks, use independent Bernoulli draws for the two comparisons. Measure the original depth-one repeated-word event on the trials passing both tests. Conditional on the ordinate, generate its correlated gate offsets independently of the comparisons. `CERT` At $T=284$ there are 128 positive ordinates. The acceptance probability lies between $0.18682281670224314$ and $0.18682281670224315$. All twelve conditional orthogonality probabilities differ. Their smallest separation lies between $0.00000545379605506208$ and $0.00000545379605506209$.

`ARGUED` Write $V=1+\sum_{a<b}\cos(\theta_a-\theta_b)/15$ and $M=1+\sum_j\cos\theta_j/6$. The acceptance probability given $\theta$ is $VM/4$. For $h=\cos(\theta_a-\theta_b+\delta)$ the Haar integrals give $\int VM=1$ and $\int VMh=\cos\delta/30$. Expanding the three finite polynomials, the real part of the complex Fourier coefficient of $VMh$ at $e_j$ is $\cos\delta/20$ for an endpoint and $\cos\delta/180$ elsewhere. Let $P_-$ and $P_+$ denote the conditional orthogonality probabilities among accepted trials for the shift-one frames with signs $(-1,-1,1)$ and $(1,-1,-1)$, respectively. Their Haar limits coincide. With $c=1/(18\pi^2)$ and $w(p)=\log(p)/\sqrt p$, the inclusive Landau formula on the critical line gives

$$
 \lim_{T\to\infty}\frac{2\pi N(T)}T(P_--P_+)
 =-\frac{8c}{45}\cos(43\pi/32)\{w(2)+w(11)-w(5)-w(7)\}
 =-0.00011421751831542566\ldots .
$$

`CERT` At $T=284$ the difference lies between $-0.00015575329052460$ and $-0.00015575329052459$. `ARGUED / CERT` The difference is strictly negative at every real $T\ge10^{20}$. In fact a reduced rational frequency from these polynomials has numerator times denominator at most $13^5$. Number the six primes in the displayed order and write $h_{ab,\delta}=\cos(\theta_a-\theta_b+\delta)$. Set $g=2cVM(h_{1,5,-43\pi/32}-h_{3,4,43\pi/32})$. The inclusive sharp-cutoff estimate, with constant $10^6$, bounds the error in $(2\pi/T)\sum_{0<\gamma\le T}g(\gamma)$ relative to the displayed limiting value by $1.4\cdot10^{-8}$. Dividing this sum with its prefactor by $\langle VM\rangle_T=N(T)^{-1}\sum_{0<\gamma\le T}VM(\gamma)$ gives $(2\pi N(T)/T)(P_--P_+)$. The denominator is positive because $VM\ge0$ and the first 128 ordinates already have positive total weight. The probabilities use the correlated native offsets and the common height specified above. [Interval enumeration, coefficients and height bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302786694) [Explicit sharp-cutoff estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) [Height-calibrated native event](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-height-coded-bit)

**How many readouts can compare six clocks across several zero heights?** `MODEL / ARGUED` At each of the first $m=1,2,3$ positive zero ordinates $t$, use all $64$ addresses $\epsilon\in\{\pm1\}^6$. Address sign $i$ selects the direction of prime clock $p_i$, giving angle $\epsilon_i2t\log p_i$ for $p_i=2,3,5,7,11,13$ in order. Write $c_{t,i}=\cos(2t\log p_i)$ and $s_{t,i}=\sin(2t\log p_i)$. The unit vector $F=(c_t,\epsilon\odot s_t)/\sqrt6$ gives the comparison $(1+\langle F,F'\rangle)/2$ between any two preparations. The instrument must reproduce every comparison by averaging unit-quaternion readouts $(1+\langle q_j,q'_j\rangle)/2$. Their positive weights sum to one and remain fixed across heights and addresses. With adjustable weights the minimum numbers of readouts for $m=1,2,3$ are **2, 2, 3**. With equal weights they are **2, 3, 3**.

Averaging over addresses at one height leaves its cosine row. Subtracting preparations that differ in one sign isolates the corresponding sine coordinate. All six sines are nonzero at each height, and the three-row cosine minor for the first three primes is about $-0.07908329$. The three experiments therefore have Gram ranks $7,8,9$. One quaternion supplies four real coordinates. Three equal-weight readouts suffice at every height by pairing the six clocks and dividing each pair of complex phases by $\sqrt2$. At a single height, group the clocks in triples. Use the three signed sines as the imaginary coordinates of each readout and the length of the corresponding cosine triple as its real coordinate. Dividing by $\sqrt3$ gives two unit readouts of equal weight. [Rank bound and readout constructions](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373350130)

At the first two heights an exact weighted pair of readouts, concatenated with square-root weights, gives an orthogonal change of coordinates on the eight-dimensional feature space. Projecting onto the first readout's four-dimensional subspace must give every preparation the same squared length, its weight. Expand that length in the six independent signs. The degree-one and mixed degree-two terms must vanish, eliminating cross terms between different sine coordinates and between sine coordinates and the cosine plane. Interval enumeration over subsets of the six clocks excludes assigning four sine axes to either readout. Each choice of three sine axes then needs a line in the cosine plane, and equal length at the two heights gives two possible lines. There are $40$ distinct first-readout weights. The complementary pair closest to equal gains is approximately $0.4981931411$ and $0.5018068589$. These counts use all addresses at the specified heights. Allowing six independently varying continuous phases in an open set changes the family of comparisons. [Weights and interval enumeration](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373418422)

**One probe keeps the arrow and another keeps only its line.** `MODEL / CERT` Six clocks can also prepare the left and right Hurwitz gates directly. Use the endpoints $q_1=(745+144i)/\sqrt{575761}$ and $q_2=(756+65i)/\sqrt{575761}$ of the equal-time waist routes with one and two right turns. At an actual zero ordinate $t$, draw six independent signs for $p=2,3,5,7,11,13$, in that order. The sign at prime $p$ equals $\sigma$ with probability $[1+\sigma\cos(8t\log p+\beta_p)]/2$. The first three signs form $L=(1,\sigma_1,\sigma_2,\sigma_3)/2$ and the last three form $R$ in the same way. Feed $Q=Lq_r\bar R$ to either of two instruments. One reads the mean of the oriented vector $Qi\bar Q$. The other records the full distribution of its unoriented line. Can one normalized set of nonnegative height weights reproduce the uniform $64$-address reading for every initial phase setting $\beta$? Expanding each vector component or each line indicator in products of signs leaves $24$ nonempty Walsh subsets for the vector mean and $11$ for the line distribution. They impose $216$ and $188$ real trigonometric moment conditions, respectively. The same subsets survive for both routes. [Frequencies visible to the six endpoint instruments](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7375972756)

Among the $380$ positive zeros in $(500,1000]$, strictly positive weights on $189$ heights cancel all $188$ moments for the line distribution. The oriented mean cannot be calibrated on this window. An integer vector puts the $216$-dimensional moment vectors of all $380$ heights strictly on one side of a hyperplane through the origin. Under any height weights, at least one visible complex moment therefore has modulus above $0.0029192$. This bound measures a frequency residual. In the window $(1000,2000]$, containing $868$ zeros, the oriented mean can be calibrated using $217$ heights, and the complete oriented distribution admits a $405$-height design. These support sizes come from interval-certified feasible designs. Their minimum sizes remain open. [Positive weights and separating certificates on both windows](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376192632)

**Can a one-sided delay be calibrated while preserving the original histogram?** `MODEL / CERT` Use the oblique pole $n=(1,2,3)/\sqrt{14}$ for both route endpoints above. In both zero windows below, all six prime clocks on each route have zero initial phase $\beta_p=0$, giving clock phase $8\gamma\log p$. Conditional on the same height $\gamma$, draw the two native gates independently, using $\gamma+\tau$ for the six clocks on the second arm. Read the inner product of the two oriented Hopf vectors. It takes $168$ possible values. The instrument can delay the second arm only in the positive direction. To cancel the right derivative of every cell probability at $\tau=0$, reduce the exposure at selected heights and normalize the retained exposures. On the $380$ zeros in $(500,1000]$, correcting the derivatives alone costs at least about $58.72\%$ of the exposure. Requiring every zero-delay cell probability also to equal its original equal-weight value makes the problem infeasible even with arbitrary nonnegative weights. Each height supplies a vector of $153$ independent derivatives and $81$ independent deviations from the baseline probabilities. An integer linear combination is strictly positive at all $380$ vectors, which excludes the origin from their convex hull.

On the $868$ zeros in $(1000,2000]$, both requirements can be met. With every retention rate constrained to $[0,1]$, the optimal design fully retains $422$ heights, partially retains $234$, and drops the remaining $212$. The minimum discarded fraction is $0.3727815383330036\ldots$. Correcting the derivatives alone gives $0.289657665225785\ldots$. The difference measures the extra exposure cost of holding the histogram fixed while cancelling its first-order drift. The partially retained rows form a square system. An interval solution certifies the retention rates, and a dual solution bounds the loss for every feasible design. [Joint baseline and derivative certificates on the two windows](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376969761) · [Derivative-only comparison](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376849082)

## How should the scale change for a wider height band? {#ou-four-exposure-wide-band}

On $[H,KH]$ with $K>1$, require that every pair separated by at least $Hd$ be distinguishable, where $0<d\le K-1$. Divide the heights by $H$, and use $p=(\lambda/(2H))^2$ for the normalized squared scale. Put $p_0=K(K-d)$. On the unit circle traced by $W$, the half-angle differences for the top pair $(K-d,K)$ and the band endpoints $(1,K)$ are

$$
a(p)=\arctan\frac{d\sqrt p}{p+p_0},\qquad b(p)=\arctan\frac{(K-1)\sqrt p}{p+K}.
$$

If $a(p_0)+b(p_0)\le\pi/2$, the unique optimal scale is $p_{\rm opt}=p_0$. If the sum exceeds $\pi/2$, take the larger root $p_{\rm opt}>p_0$ of $(p+p_0)(p+K)=d(K-1)p$. In the latter case with $d=K-1$, the scale $p_0^2/p_{\rm opt}$ is also optimal. The maximum of the minimum box distance is $g(d)=\sin(2a(p_{\rm opt}))/\sqrt2$. The preparation scale is $\lambda=2H\sqrt{p_{\rm opt}}$. [Derivation for arbitrary height bands](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290391275)

The absolute angular derivative decreases with height, so the half-angle difference $\beta$ of every qualifying pair lies in $[a,b]$. The balanced terms for the top pair and the band endpoints give the upper bound $\min\{\sin(2a),\sin(2b)\}/\sqrt2$. The bound comes from the top pair when $a+b\le\pi/2$ and from the band endpoints when the sum exceeds $\pi/2$. The angle $a$ peaks at $p_0$, and $b$ peaks at $K\le p_0$. Both decrease for $p>p_0$, and both are less than $\pi/4$ at $p=K^2$. If $a(p_0)+b(p_0)>\pi/2$, the upper bound first strictly increases and then strictly decreases, peaking where $a+b=\pi/2$. Otherwise, it strictly decreases from $p_0$ onward. For $p<p_0$, reflection to $q=p_0^2/p$ preserves $a$ and weakly decreases $b$. In fact, with $s=\sqrt p$, the denominator of $\tan b$ changes from $s+K/s$ to $p_0/s+Ks/p_0$, a difference of $(p_0-K)(1/s-s/p_0)$. For fixed $a$, the upper bound is nonincreasing in $b\ge a$. The difference between the denominators is positive for $d<K-1$. When reflection lands on the larger root, the original scale has $a+b>\pi/2$, which gives a strictly smaller upper bound. For $d=K-1$, reflection exchanges the two endpoint vectors $W$ and negates their first coordinates, so the box distances at the two scales agree.

To attain the bound, take the specified $p=p_{\rm opt}\ge p_0$. Every qualifying pair $x<y$ satisfies $xy\le p$. Its mean endpoint angle $\mu$ lies in $[\pi/2,\pi-\beta]$. Thus $\|S\|_\infty\ge\sqrt2\cos\beta\ge1$ for $\beta\le\pi/4$, while $\|S\|_\infty\ge 2\cos\beta\sin\mu\ge\sin(2\beta)$ for $\beta>\pi/4$. Both estimates and the balanced term give at least $\sin(2a)$, since $\beta\in[a,b]$ and the chosen scale satisfies $a+b\le\pi/2$.

For the difference vector, set $s=\sqrt p$, $X=x/s$, $Y=y/s$, $z=Y-X$, and $\ell=d/s$. At fixed $z\ge\ell$, extend the range of $X$ to $[0,K/s-z]$, throughout which $XY\le1$. The two coordinates of the difference are

$$
D_k=\frac{2z(X+Y)}{(1+X^2)(1+Y^2)},\qquad
D_j=\frac{2z(1-XY)}{(1+X^2)(1+Y^2)}.
$$

The coordinate $D_j$ decreases with $X$. Write $D_k=f(X+z)-f(X)$ with $f(u)=(u^2-1)/(u^2+1)$. The derivative $f'$ increases to $1/\sqrt3$ and decreases thereafter. For intervals straddling that point, the derivative $f'(X+z)-f'(X)$ decreases with $X$. Hence the smallest value of $\max(D_k,D_j)$ can occur at an endpoint or where the two coordinates coincide. The right endpoint's $D_k$ strictly increases with $z$, so it is at least the top pair's first-coordinate difference.

At $p=p_0$, the required lower bound is $\sin(2a)=4\ell/(4+\ell^2)$, with $\ell\le2$. The right endpoint's coordinate difference is at least the top pair's chord length $2\sin a$. At the left endpoint, $\max(D_k,D_j)\ge4z/(4+z^2)$ for $z\le1$, and $\max(D_k,D_j)\ge1$ for $z\ge1$. When the coordinates coincide, $X+Y=1-XY$ implies $XY\le3-2\sqrt2$ by $(X+Y)^2\ge4XY$. Consequently,

$$
\max(D_k,D_j)=\frac{\sqrt2\,z}{\sqrt{(1+XY)^2+z^2}}
\ge\frac{\sqrt2\,\ell}{\sqrt{(4-2\sqrt2)^2+\ell^2}}
>\frac{4\ell}{4+\ell^2}.
$$

Squaring the final strict inequality reduces it to $\ell^4+128\sqrt2-176>0$.

At $p=p_{\rm opt}>p_0$, the identity $\tan a=1/\tan b>s/K$ gives $dK>p+p_0$, or $2d>K+p/K\ge2s$. Thus $z\ge\ell>1$, and the coordinate formulas give $D_k\ge D_j$. At the left endpoint $D_k=2z^2/(1+z^2)>1$. At the right endpoint $D_k$ is at least the top pair's first-coordinate difference. Since $K-d<s<K$, the top pair's endpoint angles straddle $\pi/2$. Their mean is at most $\pi/2+a$, so that coordinate difference is at least $2\sin a\cos a$. All three terms in the box-distance formula therefore attain the required lower bound.

At $p_0$, the product $\tan a\tan b=d(K-1)/(2K(K-d+1))$ strictly increases with $d$. At $d=K-1$, it equals $(K-1)^2/(4K)$. The larger-root branch therefore occurs only for $K>K_*=(1+\sqrt2)^2$, with transition at $d_c=2K(K+1)/(3K-1)$. [Sharp bandwidth](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290280712)

## When is the optimal error attained under closed error bounds? {#ou-four-exposure-wide-band-minimax}

Set $g(0)=0$. The function $g(d)$ is continuous and strictly increasing. On the $p_0$ branch, $a=\arctan(d/(2\sqrt{K(K-d)}))$ increases with $d$. On the larger-root branch, $a$ increases with $d$ at fixed $p$, while $p_0(d)$ decreases with $d$. The larger root solving $a+b=\pi/2$ therefore increases with $d$. At that root, $b$ decreases and $a$ increases. When both branches occur, they meet at $d_c$, and $a\le\pi/4$ on both. Hence for $0<2\epsilon<g(K-1)$ there is a unique $d$ with $g(d)=2\epsilon$.

At each fixed scale the clean report $uW(h)^{\mathsf T}$ is continuous in $h$ on the compact band and in $u$ on the unit circle. The minimum distance among all phase choices and all height pairs with gap at least $Hd$ is therefore attained. For any allowed report, the compatible heights form a compact set, obtained by projecting the closed subset of height and phase pairs whose clean reports lie within its error box.

Every scale thus allows some pair separated by at least $Hd$ to share a report, by using the midpoint of nearest clean reports. The infimum of worst-case errors over scales and estimators is at least $Hd/2$. At the optimal scale for any $d'>d$, pairs that share a report are separated by less than $Hd'$. The midpoint of the smallest and largest heights compatible with a report gives error less than $Hd'/2$ on that report. Taking $d'$ down to $d$ gives the infimum $Hd/2$.

When $a(p_0)+b(p_0)<\pi/2$, the scale $p_0$ attains the infimum. A gap larger than $Hd$ gives $\beta>a$ and $z>\ell$. The balanced term is strictly greater than $\sin(2a)$, and so is the bound for the sum vector. For the difference vector, both ends of the extended interval give strict bounds, and the bound where the coordinates coincide was already strict. Greater gaps therefore cannot share a report.

For $K>K_*$ and $d_c\le d<K-1$, the infimum is unattained. The unique scale attaining $g(d)$ satisfies $a+b=\pi/2$. The band endpoints have box distance exactly $2\epsilon$ and can share the midpoint of two nearest clean reports. At any other scale, the minimum distance is strictly below $2\epsilon$. If a witnessing pair is separated by exactly $Hd$, moving one height slightly toward a band edge increases the gap and preserves ambiguity by continuity. Thus every scale has worst-case error strictly above $Hd/2$. When $\epsilon=0$, the readings identify height exactly. When $2\epsilon\ge g(K-1)$, the band center attains a worst-case error of half the bandwidth. For $K>K_*$, the saturation budget is $1/(2\sqrt2)$. [Inversion under closed error bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290449412)

For direct inversion, set $\theta=\sqrt{(1-\sqrt{1-8\epsilon^2})/(1+\sqrt{1-8\epsilon^2})}$, which is $\tan a$. On the $p_0$ branch, put $t=\theta/\sqrt{1+\theta^2}$ to get $d=2Kt/(1+t)$. On the larger-root branch, use $\tan b=1/\theta$ to obtain

$$
s=\frac{(K-1)\theta+\sqrt{(K-1)^2\theta^2-4K}}{2},\qquad
d=\frac{\theta(s^2+K^2)}{s+K\theta},
$$

where $s=\sqrt{p_{\rm opt}}$. This scale maximizes the separation guarantee for the specified gap. Under closed error bounds, the estimator can approach the infimum using a scale for a slightly larger target gap $Hd'$.

## Measuring the midpoint redraw probability by exchanging the two halves {#ou-midpoint-ordinate-redraw-echo}

`MODEL` With both arms matched in endpoint and accumulated time, can a terminal reading test whether the spectral reference was refreshed along the way? Use the [two native closed words of the Pell family](appendix-a-rational-orthogonal-gates.md), writing $B=(30030,14,33)$ for the broken route and $D=(910,33)$ for the direct route. Each cycle returns to the starting spinor and the normalized time difference is $d_H>0$. One arm executes $B^mD^m$ and the other $D^mB^m$. The arms have relative lags $t=md_H$ and $-t$ before and after the exchange, with exactly equal total clock times. Assume a shared zero ordinate held fixed within each half. At the midpoint redraw it from the same symmetric law with probability $r$ independent of the ordinate. Under ideal cosine detection, let $p$ be the click probability for the first half alone and $p_{\rm e}$ the probability for the complete exchange. The centered spectral characteristic function $F$ is real, giving

$$
p=(1-F(t))/2,\qquad p_{\rm e}=r[1-F(t)^2]/2=2r p(1-p).
$$

Whenever $0<p<1$, these two population rates identify $r$ in this model. A retained ordinate cancels its own phase exactly across the exchange. An independent redraw gives the squared modulus of the characteristic function. The test assumes a shared reference within each half and an instrument with no additional phase drift.

`CERT` Take $H=25,\ m=1805$, so $t=1805\log(1+16/673^2)$. By the critical-line theorem [@thm-ou-ch03-imported-rh], with the centered Poisson preparation of width $1/2$, $|F(t)|<0.0015$. For the first $100000$ tabulated positive ordinates $g$, use half-width $0.000000003$ and lower pair masses $w_g=[0.023096(1/4+(g+0.000000003)^2)]^{-1}$. Take the absolute value of their weighted interval cosine sum and add the entire unallocated mass $1-\sum_gw_g$ to obtain the bound. With a redraw at every midpoint, the probability of missing every click in $10$ independent records is below $0.001$. Holding the same reference throughout gives exactly zero click probability in the ideal instrument.

## Which three-part echoes distinguish a stationary transition from its reverse? {#ou-midpoint-stationary-direction-echo}

`MODEL` Can two equal halves distinguish the direction of a general stationary transition at the midpoint? Let $(X,Y)$ be the signed zero ordinates for the two halves, with the same marginal distribution. At every delay $t$ the exchange reads $\mathbb E\cos(t(X-Y))$, invariant under exchanging $X,Y$. In the preceding centered spectrum of width $1/2$, take the first three positive ordinates $g_i$, indexed cyclically. From the mass of each pair that would keep its original value, move $0.06$, split equally between signs, from $\pm g_i$ to the same sign of $\pm g_{i+1}$. Keep all remaining mass at its original value. Each pair has mass exceeding $0.06$, and incoming and outgoing masses agree at every pair. Reversing the cycle gives a second transition with the same marginals. Their entire cosine curves agree for all balanced two-block exchanges.

Both endpoints and total arm times can still be matched in a discriminating experiment. Take $H=25$ and set $s=11200d_H,\ t=10600d_H$. Use the native closed words above to implement successive relative lags $(s,-t,t-s)$ and make an independent centered spectral draw for the third block. Use a second set of independent records for $(t,-s,s-t)$. Both sums of lags vanish, with a common real factor $F(s-t)$ from the third block. For the forward cycle, the mean cosine in the first setting minus that in the second is

$$
0.06F(s-t)\sum_i[\cos(sg_i-tg_{i+1})-\cos(sg_{i+1}-tg_i)] .
$$

The reverse cycle changes its sign. Every diagonal mass contributes equally to the two cosine means and cancels in their difference.

`CERT` For the specified full spectrum and precision, $F(600d_H)>0.43$ and the bracketed terms sum to more than $1.97$. Hence the ideal click probabilities of the settings differ by more than $0.025$. The first bound uses the same table of $100000$ pairs and the entire unallocated mass. The second uses only the first three pairs. Take $7500$ independent records per setting and classify the direction by the sign of the difference of the two click rates. Hoeffding's inequality for the independent bounded readings gives error at most $\exp[-7500(0.025)^2]<0.01$. The two candidate transition directions are specified by construction. An independently refreshed third block is a separately calibratable observation assumption.

For $a,b$ independent records in the two settings, count a tie as an error. If the absolute click-probability gap exceeds $\Delta$, the error bound in either direction is $\exp[-2\Delta^2ab/(a+b)]$. With $N=a+b$ fixed, this bound is smallest when the counts differ by at most one. At $\Delta=0.025$, the best bounds for $N=14736,14737$ are about $0.01000170,0.00999858$. The click probability $(1-C)/2$ and the two spectral bounds allow $\Delta=0.06\cdot0.43\cdot1.97/2=0.025413$. The forward cycle gives the first setting the larger cosine mean and the smaller click probability. The ordering reverses for the reverse cycle. With the larger $\Delta$, the best bounds for $N=14261,14262$ are about $0.01000147,0.00999824$. Thus the smallest total that puts this error bound below one percent falls from $14737$ to $14262$, with $7131$ records in each setting at the latter total.

## How many exposures are needed after a right-phase reset? {#ou-fiber-clock-exposure-resets}

`ARGUED` At a fixed scale $s=\lambda/2$, the four single-gate settings read the four entries of $uW(h)^{\mathsf T}$ after sign correction. Here $W(h)=((h^2-s^2)/(h^2+s^2),2hs/(h^2+s^2))$ and $u$ is a unit phase vector. Label the settings in the two rows $A,B$ and $C,D$. The phase is constant within each segment and can be chosen independently across at most $r$ preparation resets. For actual zeros, apply the same classical RH theorem. [Critical-line coordinates and native exposures](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

Suppose the candidates include a distinct reciprocal pair $xy=s^2$. Their first coordinates have opposite signs and their second coordinates agree. Call the positive column magnitudes $k,j$. If a segment reads both columns of a row and the two candidates give identical reports, their phase components in that row must both vanish. With at most three distinct settings, both phase vectors can lie on the axis of the row with a missing setting. That row is read in at most one column and the phase signs can match its reading. With logged resets, some segment must therefore read all four settings. The cyclic sequence $A,C,B,D$ achieves this in $3r+4$ exposures. Every shorter sequence can be split into segments of at most three exposures.

With hidden resets, the two candidates may use different boundaries. Split the sequence at common resets and subdivide each resulting interval at the remaining resets. Equal reports tie the magnitudes in one row, unit length ties the other, and across every internal break one candidate retains its phase. The magnitudes therefore agree and are constant within each interval. If each row is read in both columns within some subdivision, both magnitudes would vanish. The cyclic sequence of length $4r+4$ always has such an interval. Every shorter sequence has a row with at most $2r$ column changes. The two candidates can cut all those changes with at most $r$ resets each and give identical reports. For nonreciprocal heights, any shared segment containing three distinct settings suffices. [Proof of the minimum fixed exposure counts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291512464)

For a known reciprocal pair, adaptive settings require exactly $2r+3$ exposures in the worst case, with either reset condition. Normalize the reports by their column magnitudes. After a nonzero reading, stay on the same row and change columns. After a zero reading, change rows. A common report sequence then requires at least one candidate reset after each column change from a nonzero reading. Between any two reset-free row changes, both candidates must reset at the same gap. With one fewer exposure, the candidates can use segments of at most two readings, setting each first reading to zero to allow a shared report. With a per-entry closed error budget satisfying $\epsilon/\min(k,j)<1/\sqrt{(4r+7)^2+9}$, a threshold in the same strategy still guarantees identification in $2r+3$ exposures. [Adaptive lower bound and closed error bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291692674)

With logged resets, the minimum clean box distance of the shortest fixed cyclic sequence is $\sqrt2\,kj$. For hidden resets, put $m=\min(k,j)$ and $M=\max(k,j)$. For $r\ge1$, the minimum clean box distance of the shortest fixed cyclic sequence satisfies

$$
\frac{m}{\sqrt{(2r+1)^2+2}+2r+1}
\le D_r\le
\min\left\{\sqrt2\,kj,\ 2M\sin\frac{\pi}{4(2r-1)}\right\}.
$$

The lower bound controls the change in squared phase magnitudes within an interval. The upper bound comes from alternating resets between the two candidates and rotating the phase magnitudes from one axis to the other over $2r-1$ segments. A closed per-entry error budget below $D_r/2$ guarantees identification. [Two-sided bounds on the box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291587205)

On a continuous height band $[H,KH]$, the choice $s\ge KH$ makes $W_j=2hs/(h^2+s^2)$ strictly increasing with height. Alternate the two rows of the second column. Logged resets leave an uninterrupted gap within $r+2$ exposures. Hidden resets leave a gap uninterrupted for both candidates within $2r+2$ exposures. Both counts are minimal. The two readings across the shared gap have minimum box distance equal to the difference in their radii $W_j$ divided by $\sqrt2$. After optimizing the scale, a closed error bound $\epsilon$ per reading gives the smallest worst-case height error

$$
\min\left\{\frac{2\sqrt2\,HK\epsilon}{1+2\sqrt2\,\epsilon},\ \frac{H(K-1)}2\right\}.
$$

[Exterior scale, minimum counts, and worst-case error](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291640183)

## Finite-turn errors and coherent accumulation at edge addresses

<a id="mirror-arc-octant-finite-turn-leakage"></a>

**How closely can 64 fixed turns align every boundary address at arbitrary depth?** `MODEL / ARGUED` In the [single-edge dark-port model](appendix-g-octant-gate-area.md#mirror-arc-octant-dark-port-address-bits) let the controller select one of $K$ effective planar rotations based on the address. Define leakage as the dark-port intensity divided by the input intensity at that address. With real rotations the minimum worst-case leakage over all addresses is exactly $\sin^2(\pi/(2K))$.

The double-angle input lines are dense on the projective circle of circumference $\pi$. Indeed the boundary mediants enumerate all nonnegative rational slopes, and taking the arctangent and doubling preserves density. Pulling back the bright-port line gives at most $K$ centers for a table of turns. The furthest direction's projective angular distance to its nearest center is half the largest gap. That gap is at least $\pi/K$, with equality for equally spaced centers. Dark-port intensity is the squared sine of the distance. The supremum on the dense addresses equals the maximum on the circle.

If each rotation must have rational matrix entries, the density of the rational unit-circle parameter gives the same infimum. For $K=64$ the ideal bound is about $0.0006022718974$. For a directly checkable rational table take $j=0,\ldots,63$, round $65536\tan(j\pi/128)$ to the nearest integer and divide by $65536$ to obtain $t_j$, then set $c_j=((1-t_j^2)/(1+t_j^2),2t_j/(1+t_j^2))$. Order the centers by angle and append $c_{64}=-c_0$. The largest leakage is $\max_j(1-c_j\cdot c_{j+1})/2=731701634400256/1213766581646805385<0.000603$. This single table bounds intensity leakage through arbitrarily many address frames. Controlling the error of complex spectral coefficients after continuation to a zeta zero requires a separate estimate.

<a id="mirror-arc-octant-coherent-read-frame-errors"></a>

**How much intensity can the same local turning error produce after 64 frames?** `MODEL / ARGUED` Absorb each frame's ideal planar turn into its reference coordinates. Start at the bright port. Suppose independently prescribed incremental turns leave signed angular errors $\delta_j$, with single-step dark intensity $e_j=\sin^2\delta_j$. The [64-turn single-step bound](#mirror-arc-octant-finite-turn-leakage) sets the scale of $e_j$. Compare two protocols. One retains amplitudes until a terminal measurement. The other reads the same pair of orthogonal reference axes after each frame, discards the labels, and propagates the two intensities. The final dark intensities are respectively
$$
P_{\rm coh}=\sin^2\left(\sum_{j=1}^n\delta_j\right),\qquad
P_{\rm read}=\frac{1-\prod_{j=1}^n(1-2e_j)}2.
$$
The first identity follows by addition of planar rotation angles. In the second protocol each frame multiplies the bright-minus-dark intensity by $\cos2\delta_j=1-2e_j$ while the total is one. Set the half-angle parameter $t=1/82$ and take $\cos\delta=(1-t^2)/(1+t^2)$ and $\sin\delta=2t/(1+t^2)$. Exact fractions give $e\simeq0.0005947071$ per frame. With 64 errors of the same sign, $P_{\rm coh}\simeq0.99990203$ and $P_{\rm read}\simeq0.03666966$. Alternating their signs gives $P_{\rm coh}=0$ exactly and the same $P_{\rm read}=0.03666966\ldots$. Both arrangements have the same per-step intensity budget.

An [address-carrying controller](appendix-g-octant-gate-area.md#mirror-arc-octant-adaptive-rational-dark-port) also admits a third prescription. Store the correction for each global address as an approximate unit rotor $\widehat u_j$ and execute $\widehat u_{j+1}\widehat u_j^{-1}$ at a frame change. With coherent transport and the root initialized by applying $\widehat u_0$, the total product telescopes to $\widehat u_n$. Only the absolute calibration error at the final address enters its intensity leakage. This identity gives a testable condition for retaining a single-step bound across many frames.

## Coherent probes for resolving frame exchange

<a id="mirror-arc-octant-coherent-reference-detects-every-exchange"></a>

**Can a coherent record of the input label determine in one use whether exchanging the half ticks changed the gate?** `MODEL / ARGUED` Take an original gate and its [nine changed reversals](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards). Append a real reference register to the four-dimensional real spinor payload, acting as the identity on the reference. For a single pure input, perfect discrimination of the original from each of the nine changed gates requires reference dimension at least four, and four suffices.

For a fixed original gate the nine relative operators $K_{ij}:q\mapsto L_iq\bar R_j$ have two signed orthogonal triples of pure imaginary units as factors. They are real symmetric traceless matrices with $\mathrm{tr}(K_{ij}^tK_{kl})=4\delta_{ik}\delta_{jl}$, by the bilateral trace identity $\mathrm{tr}(q\mapsto aq\bar b)=4\mathrm{Re}(a)\mathrm{Re}(b)$. They thus form a basis of the nine-dimensional space of traceless symmetric real four-by-four matrices. Let $\rho$ be the reduced payload state. Orthogonality of the original pure output to every changed output requires $\mathrm{tr}(\rho K_{ij})=0$ for all nine pairs. Since $\rho$ is real symmetric of trace one, this forces $\rho=I/4$. Its rank is four, so a purifying reference needs at least four dimensions.

Conversely, use the unit input $\frac12\sum_{\ell=0}^3 e_\ell\otimes e_\ell$. The output inner product for two gates is $\mathrm{tr}(H^tH')/4$. For fixed sign product in each trigram, the four Hurwitz rotors on each side form a real orthonormal basis. All sixteen gate outputs in that block are therefore mutually orthogonal unit vectors. One orthogonal measurement identifies the entire label, covering the original and all nine changed gates. This discrimination uses coherent input labels. The repeated-gate representation identical to the original operator still gives the very same output.

<a id="mirror-arc-octant-minimax-reversal-probe"></a>

**Can one input probe distinguish every two-step ordering exchange that changes the native endpoint?** `MODEL / ARGUED` Use the [two-step exchange table](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards) and measure ray overlap by the squared normalized inner product. For any fixed original gate, the three altered left labels give pure units $L=\bar u_a u_{a'}$. The three $u_{a'}$ are mutually orthogonal, so the three $L$ are signed coordinate axes. The three right units $R=\bar u_b u_{b'}$ have the same property. At unit probe $q$ the inner product between the original and altered outputs is $\langle\bar q Lq,R\rangle$. Thus the nine squared overlaps are the squared entries of a three-dimensional rotation matrix $M$, up to signed axis permutations.

The minimum worst-case overlap over probes is $4/9$. Take the unit direction of $v=i+j+2k$. Its rotation is the half-turn about $(1,1,2)$, with matrix
$$
\frac13\begin{pmatrix}-2&1&2\\1&-2&2\\2&2&1\end{pmatrix}.
$$
This probe yields six overlaps of $4/9$ and three of $1/9$ for every original gate. The raw integer payload $(0,1,1,2)$ has even coordinate sum, so all native gates are executable. Each intermediate integer payload retains even squared norm six, allowing the second gate as well. Normalize only for the ray readout.

For the lower bound, assume every entry of an orthogonal three-by-three matrix has magnitude below $2/3$. Unit row norms then force every magnitude above $1/3$. Each two-by-two minor also has magnitude above $1/3$, since its magnitude equals that of the complementary entry. If the products in a minor had the same sign, both magnitudes would lie in $(1/9,4/9)$ and their difference would have magnitude below $1/3$. In two fixed rows the ratios of the upper and lower signs must therefore be opposite for every pair of columns. Three signs cannot be pairwise opposite. This cofactor argument gives $\max|M_{ij}|\ge2/3$, and the integer probe attains the resulting squared bound. [Meyer's three-dimensional cofactor proof, posted by Teixeira](https://mathoverflow.net/a/508799)

<a id="mirror-arc-octant-reversal-two-probe-planes"></a>

**Can the same pair of paths agree on one observation slice and have opposite amplitudes on another?** `MODEL / ARGUED` Take any gates $H,H'$ that differ after [exchanging the half ticks](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards). Their left labels differ in two signs, as do their right labels. Put $L=\bar u_a u_{a'}$ and $R=\bar u_b u_{b'}$. The relative action is $K=H^{-1}H':q\mapsto Lq\bar R$. Since $(1+a\cdot a')/4=0$, $L$ is a purely imaginary Hurwitz unit, and so is $R$. Thus $K^2=I$. The operator trace is zero, either by $\mathrm{tr}(q\mapsto Lq\bar R)=4\mathrm{Re}(L)\mathrm{Re}(R)$ or by separate left and right basis changes taking both units to $i$. In the latter frame the relative action fixes $1,i$ and negates $j,k$. The four-dimensional input space therefore splits into orthogonal two-planes $E_+,E_-$.

For a unit probe $q$ and equal-strength phase-locked arms, the bright and dark intensities are
$$
\frac{\|Hq\pm H'q\|^2}{4}=\|\operatorname{proj}_{E_\pm}q\|^2 .
$$
The signed amplitudes agree on $E_+$ and are opposite on $E_-$. On both planes the output rays agree. For a uniformly sampled input on the unit three-sphere, the bright intensity is uniform on $[0,1]$. To see this, normalize a standard four-dimensional Gaussian. Before normalization the squared projection lengths on the two planes are independent $\chi^2_2$ variables, so the first one's fraction of their sum has the $\mathrm{Beta}(1,1)$ distribution. Changing the input slice produces a measurable difference with the same operators and the same external duration.

<a id="mirror-arc-octant-two-probe-isotropic-reversal"></a>

**How much can alternating input slices improve the worst case for detecting a change of path order?** `MODEL / ARGUED` Add a classical choice register to the [nine reversal readings for one probe](#mirror-arc-octant-minimax-reversal-probe). On each trial measure the squared ray overlap of the original and reversed gates for the selected probe, then average these intensities. Each probe contributes the entrywise squares of an orthogonal three-by-three matrix. Every row and column sums to one, including after averaging. At least one entry must reach $1/3$.

Two directions attain this bound. Use the scalar direction $1$ with probability $1/4$ and $(i+j+k)/\sqrt3$ with probability $3/4$. In fixed coordinate-axis order their rotations are $I$ and $2\mathbf1\mathbf1^t/3-I$, respectively, with $\mathbf1=(1,1,1)^t$. The latter has squared diagonal entries $1/9$ and squared off-diagonal entries $4/9$. The mixture gives
$$
\tfrac14+\tfrac34\cdot\tfrac19=\tfrac13,\qquad
\tfrac34\cdot\tfrac49=\tfrac13 .
$$
Each original gate permutes the rows and columns in the same way for both probes. Thus all nine changed reversals for every original gate have expected overlap exactly $1/3$. The raw integer payloads $2$ and $2(i+j+k)$ allow every gate to execute. Four fixed exposures, one of the first direction and three of the second, give the same average. A single probe has optimal worst-case value $4/9$, so two settings are the smallest support attaining $1/3$. This protocol averages the intensities measured separately on each trial.

<a id="mirror-arc-octant-complex-two-state-reference"></a>

**Does retaining an independent complex phase change the reference dimension for detecting an exchange?** `MODEL / ARGUED` Complexify the [one-use test of the original against nine changed gates](#mirror-arc-octant-coherent-reference-detects-every-exchange). The gate matrices remain real; allow a joint complex pure input of payload and reference. The decision is binary, original or any changed gate. The least complex reference dimension is then two.

Let the reduced state be the Hermitian matrix $\rho$. All nine relative operators $K_{ij}$ are real symmetric, so $\mathrm{tr}(\rho K_{ij})$ only depends on the entrywise real part $\mathrm{Re}\,\rho$. Since these operators span the real symmetric traceless matrices, orthogonality of the original output to all nine changed outputs is equivalent to $\mathrm{Re}\,\rho=I/4$. Consequently $I/2=\rho+\bar\rho$. Rank subadditivity gives $4\le2\,\mathrm{rank}\,\rho$, excluding a one-dimensional reference. Take $\psi_0=(e_0+\mathrm{i}e_1)/\sqrt2$ and $\psi_1=(e_2+\mathrm{i}e_3)/\sqrt2$, where $\mathrm{i}$ is the complex scalar. A two-state reference purifies their equal mixture, whose reduced state has rank two and entrywise real part $I/4$. Projection onto the expected original output ray decides the binary question exactly.

To report every label of the sixteen-gate parity block, the output space must support sixteen orthogonal directions. A four-dimensional complex payload then still requires a reference of complex dimension at least four. The four-state preparation above also attains this bound.

## Midpoint histories, interference, and information

<a id="mirror-arc-octant-midpoint-ten-equal-histories"></a>

**Can all ten two-step histories for the same target be read at the half tick while retaining their common final state?** `MODEL / ARGUED` Fix the [native target and its ten factorizations](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-each-gate-ten-two-step-words), with these ten histories as the initial alternatives. Write $u_a=(1+a_1i+a_2j+a_3k)/2$. For one side, the three ordered products giving $u_a$ have first-factor labels obtained by flipping one sign of $a$. The unique product giving $-u_a$ has first factor $u_{-a}$. Those three signs and the antipode $-a$ make a single sign-product tetrahedron. This follows by checking the eight choices on each side of $4u_yu_x=(1-y\cdot x,\ x+y+y\times x)$. Taking positive products on both sides gives nine first gates, and taking both negative gives the tenth. These first gates are distinct and lie in one left and right parity block.

Prepare payload and reference in $\Omega=\frac12\sum_{\ell=0}^3e_\ell\otimes e_\ell$ and observe just after the first gate. The inner product between two midpoint states equals the product of the corresponding one-sided factor overlaps. Different vertices of a sign-product tetrahedron give orthogonal rotors. Thus the ten midpoint states are mutually orthogonal. Their labels can be copied coherently to an initially blank ten-state memory while preserving each midpoint state. Applying the respective second gate then brings the payload and original reference to the same $(H_{a,b}\otimes I)\Omega$, with the added memory reporting the actual history.

If a one-step schedule is also admitted, specify that it is idle before the midpoint and applies the target afterwards. Its midpoint state is $\Omega$, with amplitude overlap $1/4$ against each of the ten states since the bilateral trace is four times the product of the scalar parts. For this input the nondisturbing copy of the ten labels cannot also attach an eleventh orthogonal label to the idle state.

<a id="mirror-arc-octant-midpoint-idle-overlap-bound"></a>

**With an arbitrary coherent reference, how small can all midpoint overlaps between a delayed single gate and its ten two-step alternatives be?** `MODEL / ARGUED` Fix the [ten equal-terminal histories](#mirror-arc-octant-midpoint-ten-equal-histories) and the direct schedule that is idle before the midpoint. For any joint pure probe let $\rho$ be its reduced payload state. Its idle versus first-gate amplitude overlap is $c_{xy}=\mathrm{tr}(\rho H_{x,y})$. With the target known, the minimum over probes of the largest of the ten squared overlaps is exactly $1/25$.

Write $x_0=-a,\ y_0=-b$ for the antipodes used in the negative factorization. The other three first labels on the left and right sum to $-x_0,-y_0$ respectively. Define $K(x,y)q=xq\bar y$, identifying sign vectors with pure imaginary quaternions. In the expansion of the gate the two linear terms are real skew-symmetric, so even for a complex Hermitian state $\rho$,
$$
4\mathrm{Re}\,c_{xy}=1+\mathrm{tr}(\rho K(x,y)).
$$
Summing over the nine positive-product choices gives $\sum_{i,j=1}^3\mathrm{Re}\,c_{x_i y_j}-\mathrm{Re}\,c_{x_0 y_0}=2$ by bilinearity. At least one of the ten amplitudes must have modulus at least $1/5$.

Use the target-dependent real state $\rho=(I-K(x_0,y_0)/5)/4$. The real symmetric matrix $K(x_0,y_0)$ is traceless and squares to $9I$. Thus $\rho$ has eigenvalues $2/5$ and $1/10$, each twice, and can be purified with a four-dimensional reference. The trace identity $\mathrm{tr}(K(x_0,y_0)K(x,y))/4=(x_0\cdot x)(y_0\cdot y)$ gives amplitudes $+1/5$ at the nine positive-product choices and $-1/5$ at the repeated-gate choice. All squared overlaps attain the same bound. This is an optimized geometric overlap; decision errors additionally depend on the measurement and priors.

<a id="mirror-arc-octant-ten-path-rh-memory-readout"></a>

**Can a single terminal intensity reveal what the midpoint recorded about ten equal-terminal paths?** `MODEL / ARGUED` Recombine the [ten equal-transport histories](#mirror-arc-octant-midpoint-ten-equal-histories) coherently with equal amplitudes. Give route $j$ a distinct known prime clock $p_j^{i\gamma}$ and a fixed unit memory tag $m_j$. At the positive ordinates of the classical zeta zeros record one real number
$$
V(\gamma)=\frac1{100}\left\|\sum_{j=1}^{10}p_j^{i\gamma}m_j\right\|^2 .
$$
Use the complex inner product linear in its second argument and put $G_{jk}=\langle m_j,m_k\rangle$. For $j\ne k$,
$$
\frac1Y\sum_{0<\gamma\le Y}\left[100 V(\gamma)(p_j/p_k)^{i\gamma}-G_{jk}\right]\longrightarrow0 .
$$
Thus correlating $100V(\gamma)$ with the known reference and averaging by the zero count recovers all forty-five independent off-diagonal complex entries. The diagonal is one. This Gram matrix determines path-discrimination statistics attainable on the span of the tags.

In the expansion of the intensity, $G_{jk}$ has frequency $p_k/p_j$. Unique factorization distinguishes these ordered ratios. After multiplication by the reference only the selected term becomes constant. Every other base is a positive rational whose total prime exponent is zero. Neither it nor its reciprocal can be a nontrivial prime power. The [book's frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-frequency Landau formula give $o(Y)$ for each of the finitely many nonconstant terms. Counting zeros with multiplicity and using $N(Y)\sim Y\log Y/(2\pi)$ gives the correlation inversion.

Without the reference the mean intensity tends to $1/10$. The second centered moment tends to $\sum_{j\ne k}|G_{jk}|^2/10^4$ since two nontrivial ratios have product one exactly when they are reciprocal. Fully orthogonal and identical memory tags give the same mean, but their centered second moments are zero and $9/1000$, respectively.

<a id="mirror-arc-octant-fresh-record-bright-floor"></a>

**How dark can two routes with a common signed endpoint become when an observer retains every result of one or more orthogonal cuts?** `MODEL / ARGUED` Let two equally weighted, in-phase routes have the same signed terminal unitary $E$. Each cut is an ideal Lüders projection written into a fresh pointer. Distinct results have orthogonal labels, with no additional outcome phases, and the prescribed subsequent transport is independent of the recorded label. Let $m$ be the number of candidate full records, allowing zero branches in the list. Write $M_{r,h}$ for the unnormalized terminal operator on route $r$ with record $h$. Summing away the cuts one at a time, using completeness of each family of projections, gives $\sum_h M_{r,h}=E$. This also holds for consecutive noncommuting cuts.

Each route has joint terminal state $\sum_h M_{r,h}\psi\otimes|h\rangle$. The two routes use the same orthonormal pointer state $|h\rangle$ for each full record, with any remaining apparatus states matched across routes for that record. Here $m$ counts these complete records, with a zero operator for any absent branch. The normalized equal split contributes $1/\sqrt2$ on entry and projection onto the balanced plus port another $1/\sqrt2$.

For a unit input $\psi$ put $b_h=(M_{1,h}+M_{2,h})\psi/2$. Retain the pointers and read only the in-phase port. Then

$$
P_+=\sum_h\|b_h\|^2\ \ge\ \frac1m\left\|\sum_h b_h\right\|^2=\frac1m .
$$

The gap equals $\sum_h\|b_h-E\psi/m\|^2$, so equality requires and suffices that every $b_h=E\psi/m$. One binary record gives the floor $1/2$. Recording one of four children at each of three levels gives at most $4^3=64$ full addresses and hence the floor $1/64$. This comparison uses calibrated write phases. Reuse, feedback or added branch phases call for checking the operator sum again. [Common-endpoint history experiment](#mirror-arc-octant-ten-path-rh-memory-readout)

The bound is sharp when the readout frames may implement rational orthogonal transformations. Take $m$ coordinate labels, $w=(1,\ldots,1)/\sqrt m$, and the rational orthogonal reflection $T=2ww^*-I$. Use $w$ as input. The first route reads coordinates directly, while the second applies $T$ both before and after that read. Both uncut transports are the identity. With $P_h=e_he_h^*$ one has $P_hw=e_h/\sqrt m$ and $TP_hTw=2w/m-e_h/\sqrt m$. This gives $b_h=w/m$ for every record. At $m=64$ both $w$ and $T$ are rational. Three consecutive four-outcome coordinate cuts can read the three base-four address digits, whose joint projectors are exactly the $P_h$. Attainment here uses the specified 64-dimensional readout frame.

<a id="mirror-arc-octant-entangled-two-midpoint-payloads"></a>

**Can two payloads passing through the same gate expose both sign bits perfectly at the midpoint?** `MODEL / ARGUED` Use the [sign products of the native bilateral gates](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query). Two four-dimensional real payloads undergo the same unknown gate $H=H_{a,b}$, or both remain idle. Stack a real four-by-four matrix $X$ as $\operatorname{vec}(X)$. The action of $H\otimes H$ gives $\operatorname{vec}(HXH^t)$. Define $K_{s,t}q=sq\bar t$ and prepare $\operatorname{vec}(K_{i,i})/2$. This is a unit state of the two payloads alone. Its output is
$$
\tfrac12\operatorname{vec}\big(K_{u_a i\bar u_a,\;u_b i\bar u_b}\big).
$$
The $j,k$ components of the rotated $i$ axis are $(a_1a_2+a_3)/2$ and $(a_1a_3-a_2)/2$, with zero $i$ component. Sign product $+1$ therefore yields a signed $j$ axis and sign product $-1$ yields a signed $k$ axis. The two bits specify four rays $K_{j,j},K_{j,k},K_{k,j},K_{k,k}$. Idle yields a fifth ray $K_{i,i}$. The bilateral trace formula makes the five vectorized rays mutually orthogonal. One projective measurement reads idle or the exact bit pair. The five-valued result can also be copied to memory while preserving the midpoint state.

For a schedule in which the direct gate is delayed until the second half tick and the two-step route applies its first gate before the midpoint, run two synchronized copies of the same history on this input. The midpoint record then identifies one versus two steps perfectly while allowing the second half tick to reach the prescribed final states. The experiment uses two parallel calls to the same unknown first gate. For a different sampling promise, fix the same unknown parity block and draw each payload’s gate independently and uniformly from its sixteen members, allowing accidental equality. The single-use block average on each payload is the completely depolarizing map $X\mapsto\mathrm{tr}(X)I_4/4$. The two independent draws therefore give joint mean output $I_{16}/16$ for every hidden block. Under this promise the two bits retain their prior distribution.

<a id="mirror-arc-octant-ten-route-information-and-interference"></a>

**How much interference can ten equal-terminal histories retain after a midpoint memory records their paths?** `MODEL / ARGUED` Coherently control the [ten two-step histories of one gate](#mirror-arc-octant-midpoint-ten-equal-histories), starting with equal amplitudes and phases. Factor out the common terminal payload, leaving the joint path and memory state $\Psi=10^{-1/2}\sum_j|j\rangle|m_j\rangle$ with unit memory tags. Put $s=10^{-1/2}\sum_j|j\rangle$. The uniform output port has probability $V=\|\sum_jm_j\|^2/100$. If the memory is measured to identify an equiprobable route, the optimal success probability $P$ obeys the sharp bound
$$
P\le\frac{(\sqrt V+3\sqrt{1-V})^2}{10}.
$$
For example, uniform-port intensity $9/10$ allows route success at most $9/25$. Perfect path identification requires uniform-port intensity $1/10$.

Dilate any memory measurement isometrically to orthogonal outcome projections $\Pi_j$. Write $C=\sum_j|j\rangle\langle j|\otimes\Pi_j$ for correct guessing and $B=|s\rangle\langle s|\otimes I$ for the uniform port. Orthogonality gives $CBC=C/10$, hence $\|CB\|=1/\sqrt{10}$ and $\|C(I-B)\|=3/\sqrt{10}$. Split $C\Psi$ through $B$ and $I-B$ and apply the triangle inequality to obtain the bound.

In a ten-dimensional memory with uniform unit vector $s_M$, take $f_j=(|j\rangle-s_M/\sqrt{10})/\sqrt{9/10}$ and $m_j=\sqrt V\,s_M+\sqrt{1-V}\,f_j$. Each tag is normalized and $\sum_j f_j=0$. Standard-basis measurement on the memory gives exactly the stated guessing probability, attaining the bound at every $0\le V\le1$. The relation uses coherent equal-amplitude control, the specified terminal port, and tunable memory tags.

## Port fluctuations, attention weights, and observer memory

<a id="mirror-arc-octant-zero-variance-memory-dimension"></a>

**What can terminal intensity fluctuations tell us about the dimension of the observer's memory window?** `MODEL / ARGUED` For the [ten-path readings at the classical zeros](#mirror-arc-octant-ten-path-rh-memory-readout), let $S$ denote the zero-count-normalized limiting mean of $[V(\gamma)-1/10]^2$. The ten equiprobable unit tags have mean state $\rho_M=10^{-1}\sum_j|m_j\rangle\langle m_j|$. Orthogonality of the ordered prime-ratio frequencies gives
$$
\mathrm{tr}(\rho_M^2)=\tfrac1{10}+100S,\qquad
\mathrm{rank}(\rho_M)\ge\frac{1}{1/10+100S}.
$$
The second inequality applies Cauchy–Schwarz to the nonzero eigenvalues of a trace-one positive matrix. For a memory of complex dimension at most $d$, $1\le d\le10$, this gives $S\ge(10-d)/(1000d)$. For instance a three-dimensional memory cannot bring the fluctuation below $7/3000$. At zero fluctuation the ten tags are mutually orthogonal. At $9/1000$ all tags share a ray.

Every dimension attains its bound. Put $\xi=e^{2\pi i/10}$ and $m_j=(1,\xi^j,\ldots,\xi^{(d-1)j})/\sqrt d$ for $j=0,\ldots,9$, marking them with ten distinct primes. Fourier orthogonality gives $\rho_M=I_d/d$. The operators $(d/10)|m_j\rangle\langle m_j|$ sum to the identity on this space and report each route correctly with probability $d/10$. For any measurement, the uniform-prior success probability is at most the sum of its operator traces divided by ten, namely $d/10$. A single tag design thus attains both the minimum fluctuation and the maximum mean route success allowed by that dimension.

<a id="mirror-arc-octant-weighted-qubit-attention-threshold"></a>

**As attention concentrates on one equal-terminal history, how should a two-state memory allocate its tags to minimize terminal fluctuations?** `MODEL / ARGUED` In the [ten-path prime-clock experiment](#mirror-arc-octant-ten-path-rh-memory-readout), use the known amplitudes $\sqrt{w_j}$ at both launch and recombination, with $w_j>0$ and $\sum_jw_j=1$. The port intensity is $\|\sum_j w_jp_j^{i\gamma}m_j\|^2$. Write $r_j=w_j^2,\ t=\sum_jr_j$ for the zero-count-normalized mean intensity. For unit tags in a two-dimensional complex memory, the second moment $S_w$ centered at $t$ satisfies
$$
\min S_w=\frac{t^2+\max(0,\,2\max_jr_j-t)^2}{2}-\sum_jr_j^2 .
$$
Orthogonality of the ordered ratios of distinct primes gives $S_w=\mathrm{tr}(T^2)-\sum r_j^2$ for $T=\sum r_j|m_j\rangle\langle m_j|$. Using the unit Bloch vector $n_j$ of each pure tag gives $\mathrm{tr}(T^2)=(t^2+\|\sum r_j n_j\|^2)/2$. The smallest resultant of vectors of lengths $r_j$ is $\max(0,2\max r_j-t)$. When the longest exceeds the sum of the rest, point all shorter vectors in the opposite direction. Otherwise a closed planar polygon realizes zero. Each chosen unit vector represents an admissible pure memory state.

Give the repeated-gate history weight $a\ge1/10$ and each of the other nine weight $b=(1-a)/9$. For $1/10\le a<1/4$ one can attain $T=tI/2$. A zero resultant in this range requires the nine alternatives to occupy more than one ray. The threshold follows from $a^2\ge9b^2\iff a\ge3b\iff a\ge1/4$. For $1/4\le a<1$, equality in the triangle bound forces all nine lighter Bloch vectors to align opposite the heavy one, including when the largest length equals the sum of the rest. Their tags occupy one common ray orthogonal to the heavy tag, giving $S_w=72b^4$. At $a=1/4$ this is $1/288$ and $T=tI/2$. The threshold depends on the shared launch and return weights and the two-state memory. Above it the minimum-fluctuation memory identifies the heavy path against all others, while the nine lighter paths have identical memory rays.

<a id="mirror-arc-octant-ninety-path-memory-readings"></a>

**How many fixed settings of a single real intensity port recover the entire Gram matrix of ten fixed unit memory tags?** `MODEL / ARGUED` In the [ten-path memory Gram matrix](#mirror-arc-octant-ten-path-rh-memory-readout), assume only that its ten diagonal entries are one, with memory dimension allowed to reach ten. The Gram matrix determines the tags up to an isometry of their spans. Use $D=(0,8,11,24,28,33,34,70,72,84)$. Its ninety ordered differences $d_k-d_j$ cover each nonzero residue modulo $91$ exactly once, verifiable by incrementing a residue count for each ordered pair of different positions. Take $\omega=e^{2\pi i/91}$, apply phase $\omega^{rd_j}$ to path $j$ at reading $r$, and observe the combined intensity $V_r$. Then
$$
100 V_r=10+\sum_{j\ne k}G_{jk}\omega^{r(d_k-d_j)}.
$$
The sum of all ninety-one intensities is known to be $91/10$. Measure only $r=1,\ldots,90$, recover $V_0$ from that sum, and invert by discrete Fourier transformation. Before deleting row zero the nonzero Fourier columns are orthogonal with squared norm ninety-one. After deletion the coefficient Gram matrix is $91I-\mathbf1\mathbf1^*$ with eigenvalues $91$ and $1$. The unnormalized coefficient matrix of the ninety readings therefore has two-norm condition number $\sqrt{91}$.

All reference phases can alternatively have rational real and imaginary parts. Replace $\omega$ by $\lambda=(3+4i)/5$, take $r=0,\ldots,89$, and subtract the known constant ten. Since $2\mathrm{Re}\,\lambda=6/5$ is rational and nonintegral, $\lambda$ cannot be a root of unity. The ninety distinct integer differences give ninety distinct nodes $\lambda^{d_k-d_j}$, so the Vandermonde matrix is invertible. The stated condition number is for the cyclic design. Conversely, Hermitian perturbations with zero diagonal have ninety real degrees of freedom. Near the identity all sufficiently small such perturbations preserve positivity and are realizable as unit-tag Gram matrices. Each preset intensity supplies one real linear reading of the unknown entries. Fewer than ninety settings leave a nonzero kernel direction, proving the claimed minimum.

<a id="mirror-arc-octant-midpoint-unambiguous-labels"></a>

**If the midpoint observer may return an inconclusive outcome, what error-free identification rate can it guarantee for all eleven routes?** `MODEL / ARGUED` Fix the [coherent label probe and midpoint schedule](#mirror-arc-octant-midpoint-ten-equal-histories). The candidates are idle and ten distinct first gates. The latter states are orthonormal, each with overlap $1/4$ against idle. Allow eleven conclusive labels and one inconclusive outcome, with no erroneous labels. The optimal success guaranteed on every route is
$$
p_{\rm guaranteed}=1-\sqrt{10}/4 .
$$
The Gram matrix has unit diagonal and ten off-diagonal overlaps in the idle row and column. Its eigenvalues are nine copies of one and $1\pm\sqrt{10}/4$. Conclusive probabilities $p_i$ are feasible precisely when $G-\mathrm{diag}(p_i)\succeq0$. Indeed an isometry realizing the measurement maps each input to its own success label plus a vector in a common failure space. The residual Gram matrix must be positive semidefinite, and any such matrix can be realized by failure vectors. The smallest eigenvalue therefore bounds a common guarantee, attained by taking all $p_i$ equal to that eigenvalue.

For uniform priors on the eleven routes, maximizing only the mean conclusive rate gives a different optimum. Symmetrize over the ten first gates and call the failure probabilities for idle and for each two-step route $q_0,q$. The residual matrix is positive semidefinite precisely when $q_0q\ge10/16=5/8$. Minimizing $q_0+10q$ for $0\le q_0,q\le1$ gives $q_0=1,q=5/8$ and mean conclusive rate $15/44$. The first objective protects every route. The second assigns idle entirely to the inconclusive outcome. Both optimize the measurement with the specified probe.

<a id="mirror-arc-octant-untimed-forest-memory-ranks"></a>

**Does the complete histogram of terminal intensity determine how many dimensions the midpoint memory occupies?** `MODEL / ARGUED` Use the [ten-path prime clocks](#mirror-arc-octant-ten-path-rh-memory-readout). Take two real Gram matrices with unit diagonal. Place weights $1/3,2/3,2/3$ on three undirected edges and set all other off-diagonal entries to zero. For the star use edges $12,13,14$ in that order. For the chain use $12,23,34$. Both have six further independent unit tags. The star's edge-weight vector has length one, so its four-dimensional block has eigenvalues $2,1,1,0$ and the ten-dimensional matrix has rank nine. Ordering the chain by its bipartition gives off-diagonal block
$$
C=\begin{pmatrix}1/3&0\\2/3&2/3\end{pmatrix}.
$$
Its singular values are both positive with squared sum one, hence each is less than one. The chain Gram eigenvalues are $1\pm\sigma_1,1\pm\sigma_2$ on the four vertices. The full matrix is positive definite of rank ten.

Under equal sampling of positive zero ordinates with multiplicity up to increasing height, the phases of ten distinct primes jointly approach uniform torus measure. The imported critical-line theorem [@thm-ou-ch03-imported-rh] gives these zeros as $1/2+i\gamma$. Applying the fixed-frequency Landau formula to each nonzero integer exponent vector and dividing by the zero count shows that every nonconstant character average tends to zero. For uniform vertex phases on a tree, change coordinates to one root phase and the differences along oriented edges. This change has an integer inverse, so the three edge differences are independent and uniform. Both terminal intensities therefore have limiting law
$$
\frac1{10}+\frac1{50}\left(\tfrac13\cos U_1+\tfrac23\cos U_2+\tfrac23\cos U_3\right)
$$
with independent uniform circle angles $U_j$. Even all intensity moments in this clock-unlabeled limiting statistic cannot decide between ranks nine and ten. Retaining the ordinates makes the three edges separately identifiable through the ordered prime-ratio correlations.

<a id="mirror-arc-octant-clockless-bargmann-orientation"></a>

**Can any number of real sign cuts read the Berry handedness of an octant triangle after discarding clock ordinates?** `MODEL / ARGUED` In the [ten-path port](#mirror-arc-octant-ten-path-rh-memory-readout), compare a set of fixed unit memory tags with its complex conjugate. Apply any family of known real sign patterns $\pm1$, pairing readings taken at the same hidden clock phase. At vertex phases $\theta$ the entire vector of readings for conjugate tags equals the vector for the original tags at $-\theta$. Uniform torus measure induced by the classical zeros therefore gives identical limiting joint distributions for all such real sign observations.

An oriented quarter turn additionally permits exact triangle transport at a single hidden setting. Put $H_{jk}=G_{jk}e^{i(\theta_k-\theta_j)}$ and let $V_A$ negate the paths in $A$. The double difference
$$
\frac{100}{8}(V_\varnothing-V_{\{j\}}-V_{\{k\}}+V_{\{j,k\}})=\mathrm{Re}\,H_{jk}
$$
isolates edge $jk$. Apply a preliminary phase $i$ to path $k$ and repeat the difference to read $-\mathrm{Im}\,H_{jk}$. Combining the complex readings on three directed edges gives $H_{12}H_{23}H_{31}=G_{12}G_{23}G_{31}$, since all hidden clock phases cancel. This requires a shared phase configuration across exposures and a calibrated direction for the extra quarter turn.

For memory states $(1,0),(1,1)/\sqrt2,(1,i)/\sqrt2$, put the remaining seven on mutually orthogonal directions orthogonal to their span. The first three Bloch vectors point to the north pole and two perpendicular equatorial axes. Their Bargmann product is $(1+i)/4$, and conjugate tags give $(1-i)/4$. The measured arguments are $\pi/4$ and $-\pi/4$, respectively. This specifies the reference operation detecting octant orientation with a real intensity at each terminal exposure.

<a id="mirror-arc-octant-measured-attention-fixed-point"></a>

**How can a finite observer give a self-consistency angle an operational definition using both the port and the path record?** `MODEL / ARGUED` Add a testable calibration rule to the [ten-route interference and memory tradeoff](#mirror-arc-octant-ten-route-information-and-interference). Operate on the attainable upper bound and require the present uniform-port intensity $V$ to equal the optimal route-guessing probability $P$ at that setting. On the branch $1/10\le V\le1$, write $V=\cos^2\theta$ and $\theta_0=\arccos(1/\sqrt{10})$. Then
$$
P=f(V)=\cos^2(\theta_0-\theta),\qquad
\theta_{\rm bal}=\theta_0/2,\qquad V_{\rm bal}=P_{\rm bal}=\frac{1+1/\sqrt{10}}2 .
$$
Indeed $\cos\theta_0=1/\sqrt{10}$ and $\sin\theta_0=3/\sqrt{10}$, while $\cos^2$ decreases strictly on $[0,\theta_0]$. Both readings at balance are approximately $0.658114$.

Feeding the optimal route success back as the next intensity gives $V_{r+1}=f(V_r)$. In angle coordinates this is the reflection $\theta\mapsto\theta_0-\theta$. Hence $f^2(V)=V$. Every initial value other than the unique balance point lies on a two-cycle, including the alternating endpoints $1$ and $1/10$. A unique fixed point alone supplies no dissipative or attracting time law. This balance angle depends on the ten equal-amplitude paths and the chosen calibration. The diagonal catalog construction of §30.10 specifies a map, a catalog, and a capture condition for its self-reference test. Connecting these constructions to each other or to a physical gravitational observable would require a corresponding measurement map. [Diagonal capture condition in *Quantum Geometry*](https://github.com/the-omega-institute/trureturing-books/blob/acf106ed000b955adcfb7d1f075a7f7a3ad630e5/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L312)

## Phase, purity, and cycle moments without clock labels

<a id="mirror-arc-octant-untimed-paired-sign-cut"></a>

**How can an observer without space for the zero ordinates distinguish the [equal-histogram star and chain memories](#mirror-arc-octant-untimed-forest-memory-ranks)?** `MODEL / ARGUED` Take two port readings at the same prime-clock setting. Measure $V$ with the original phases and $V_A$ after multiplying every phase in a set of paths $A$ by $-1$. Keep their pairing. Let $D(A)$ be the zero-count-normalized limiting mean of $(V-V_A)^2$ over the positive ordinates. Orthogonality of the oriented prime-ratio characters gives
$$
D(A)=\frac8{10^4}\sum_{j\in A,\,k\notin A}|G_{jk}|^2 .
$$
Same-side edges cancel under subtraction. Each crossing edge leaves $4/100$ times the real part of its phased amplitude. Distinct unoriented edges have zero cross mean and the mean square of one real part is $|G_{jk}|^2/2$. Flipping only path one gives $1/1250$ for the star and $1/11250$ for the chain. Assign the first ten primes in increasing order. Enclosing each of the first 100,000 tabulated ordinates at radius $3\cdot10^{-9}$ and evaluating in 96-bit real balls gives finite averages of approximately $0.00080009682$ and $0.000088888052$, respectively. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

In general $D(\{j\})+D(\{k\})-D(\{j,k\})=16|G_{jk}|^2/10^4$, recovering every memory-overlap magnitude from paired sign cuts. This operation keeps the association between two observations at the same hidden phase. Separate histograms of the two columns lose that association.

<a id="mirror-arc-octant-finite-memory-dimension-witness"></a>

**Can the intensity fluctuations in one finite frame certify memory dimension with measurement error?** `MODEL / ARGUED` In the [ninety-one-point cyclic design](#mirror-arc-octant-ninety-path-memory-readings), the Fourier coefficients at the ninety nonzero frequencies are the off-diagonal $G_{jk}/100$. By discrete Parseval, a single frame gives exactly
$$
S_{\rm cyc}=\frac1{91}\sum_{r=0}^{90}(V_r-1/10)^2
=\frac1{10^4}\sum_{j\ne k}|G_{jk}|^2 .
$$
This is the same second centered moment as the limit for ten distinct prime clocks at the classical zeros. The mean memory state has purity $1/10+100S_{\rm cyc}$. If every measured intensity has error at most $\epsilon$, let $\widehat S$ use those measured values. The root-mean-square triangle inequality gives
$$
\mathrm{rank}(\rho_M)\ \ge\
\left\lceil [\,1/10+100(\sqrt{\widehat S}+\epsilon)^2\,]^{-1}\right\rceil .
$$
When only ninety points are measured, the inferred zeroth value from the known sum has error at most $90\epsilon$. The root-mean-square error over the entire frame is then at most $\sqrt{90}\epsilon$, which can replace $\epsilon$ in the certificate.

Even exact determination of the single scalar $S_{\rm cyc}$ requires at least ninety intensity readings for unrestricted ten-dimensional unit tags. This also holds for deterministic phase choices made after seeing earlier readings. Follow the observation branch for $G=I$ and fix the settings it selects. Fewer than ninety real constraints leave a nonzero zero-diagonal Hermitian direction $X$ in the measurement kernel. For small real $t\ne0$, $I+tX$ is positive definite and is a realizable unit-tag Gram matrix. It follows the same adaptive branch at every step. Its centered second moment is strictly positive, whereas the identity gives zero.

<a id="mirror-arc-octant-fourth-moment-cycle-sign"></a>

**When the nonzero memory overlaps form a chordless square, which terminal intensity moment first detects its cycle sign?** `MODEL / ARGUED` In the [ten-path prime-clock experiment](#mirror-arc-octant-ten-path-rh-memory-readout), take unit diagonal and assign weight $1/2$ to edges $12,23,34$ and $\sigma/2$ to edge $41$, with $\sigma=\pm1$ and all remaining overlaps zero. Both assignments have the same edge magnitudes and every Bargmann product on three distinct vertices vanishes. Their four-edge products are $\sigma/16$. The four-vertex block has eigenvalues $1+\cos((\phi+2\pi k)/4)$ for $k=0,1,2,3$, with $\phi=0$ or $\pi$ for the two signs, by the cyclic shift boundary condition $z^4=\sigma$. The full positive-sign Gram matrix has rank nine and the negative-sign matrix rank ten.

Put $X=100(V-1/10)$. Its limiting zero-count-normalized moments are uniform vertex-phase averages. In the expansion of $X^r$, only ordered lists of directed edges balancing arrivals and departures at each vertex contribute. Below length four a balanced list must cancel edge by edge and cannot detect the sign. The first and third moments vanish and the second is two. At length four one edge used twice each way gives $4\binom42$ terms. Two distinct edges each used once in each direction give $\binom42\,4!$ terms. Each has weight $1/16$. Traversing the square once in either direction additionally gives $4!$ orderings per direction, of weight $\sigma/16$ each. Thus
$$
\lim_{Y\to\infty}\frac1{N(Y)}\sum_{0<\gamma\le Y}X(\gamma)^4
=\frac{21}2+3\sigma .
$$
The two values are $27/2$ and $15/2$. The fourth is the first centered intensity moment distinguishing the ranks in this pair of examples. For the original intensity $V$, divide these values by $100^4$.
