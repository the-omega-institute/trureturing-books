# D.10 Minimum Mutual Information for Finite Cayley Labels

A direct run draws a signed angle $\theta_i$ with its Li weight. Condition on the chosen conjugate pairs of zeros and let $w_i$ be the resulting normalized probabilities. Both legs use these same probabilities. The first takes angle $\theta_I/2$ and the second $\theta_J/2$. The instrument observes their sum. Given a total variation error budget $\varepsilon\in[0,1]$, how much mutual information must the two label choices retain? Logarithms are natural and information is measured in nats. [The Cayley phase experiments in Chapter 3](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations)

## One conjugate pair {#ou-cayley-two-label-information}

`ARGUED` The two signs are equally likely. Opposite signs produce a sum of zero, and matching signs reproduce the direct angle. Write $d$ for the probability of a mismatch. The uniform marginals force both diagonal cells in the joint law to have mass $(1-d)/2$ and both off-diagonal cells to have mass $d/2$. The total variation distance between the sum and direct laws is exactly $d$. The minimum mutual information at budget $\varepsilon$ is therefore $M(\varepsilon)=\log2-h(\min\{\varepsilon,1/2\})$, where $h(t)=-t\log t-(1-t)\log(1-t)$ and $0\log0=0$. Draw the first sign and flip it with probability $\min\{\varepsilon,1/2\}$ to attain the minimum.

## The first two conjugate pairs {#ou-cayley-four-label-information}

`MODEL` Let $a>b$ be the positive Cayley angles for the first two positive ordinates $\gamma_1,\gamma_2$, with angle $2\arctan(1/(2\gamma))$. In the order $a,-a,b,-b$, the two simple conjugate pairs have conditional Li weights $w=(p,p,q,q)$, where $p:q=(1/4+\gamma_1^2)^{-1}:(1/4+\gamma_2^2)^{-1}$ and $2p+2q=1$. The calibration box centers $14.134725142$ and $21.022039639$ give $a\approx0.07071826$, $b\approx0.04756016$ radians, $p\approx0.34425780$ and $q\approx0.15574220$. [Prime-power calibration of the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

The midpoints of distinct labels belong to $0,\pm(a-b)/2,\pm(a+b)/2$. Since $b<a<2b$, their smallest distance to the set of direct angles is $g=(a-b)/2\approx0.01157905$ radians. Let the instrument return one bit indicating whether the measured sum has circular distance greater than $g/2$ from the direct set. An absolute readout error strictly below $g/2\approx0.00578953$ radians makes this bit exactly the indicator of $I\ne J$. Write $d$ for its probability. The mass retained at each direct angle $\theta_i$ is the diagonal joint probability $\pi_{ii}\le w_i$. The missing mass $d$ all moves outside the direct set, so the total variation distance between the true sum and direct laws is also $d$.

`ARGUED` The following curve gives the minimum mutual information at each allowed mismatch rate. For $0<z\le1$ let $r=p/q$, take the positive root $x$ below, and choose $s,t>0$ by

$$
(1+z)x^2+2z(1-r)x-r(1+z)=0,\qquad
t^2=\frac{q}{1+z+2zx},\qquad s=xt.
$$

Set $u=(s,s,t,t)$. Form a table $\pi_z$ with diagonal masses $u_i^2$ and off-diagonal masses $zu_i u_j$. Its two types of row sum to $(1+z)s^2+2zst=p$ and $(1+z)t^2+2zst=q$, and the column sums agree. Its mismatch probability $d_z$ and the minimum mutual information $M_z$ at that budget are

$$
d_z=1-2(s^2+t^2),\qquad
M_z=2\sum_i w_i\log(u_i/w_i)+d_z\log z .
$$

Take any table $\pi$ with the prescribed marginals, mismatch probability $d$ and mutual information $I(\pi)$. Substitution into the relative entropy gives $I(\pi)-M_z=D(\pi\Vert\pi_z)+(d-d_z)\log z$. For $d\le d_z$ the right-hand side is nonnegative and $\pi_z$ attains equality. As $z$ ranges from zero to one, $d_z$ extends continuously from zero to the independent mismatch probability $1-2(p^2+q^2)\approx0.71446187$, covering every budget in between. At zero error both labels must agree, giving mutual information $-\sum_i w_i\log w_i\approx1.31343040$. At or above the independent mismatch probability, independent draws attain zero mutual information. For example, $z=0.1$ gives a mismatch budget of about $0.21858700$ and a minimum of about $0.56116317$ nats. These values use the four specified labels and their conditional weights.

## How much mismatch can marginal calibration error conceal? {#ou-cayley-four-label-calibration}

`MODEL` Keep the first two conjugate pairs. Both actual half-angles $X,Y$ take values in $\{A,-A,B,-B\}$, where $A=a/2$ and $B=b/2$. Allow the two preparations to deviate separately from the nominal Li weights $w$. The nominal direct cosine is $S_0=2p\cos(2A)+2q\cos(2B)$. Write $\Delta_0=\mathbb E\cos(X+Y)-S_0$ for the difference between the measured mean cosine of the sum and this reference. A reading of $\Delta_0=0$ can conceal a mismatch.

`ARGUED` Set $D=A-B$, $G=\cos(2B)-\cos(2A)$ and $K=\cos(A+B)(1-\cos D)$. If each marginal has total variation distance at most $\varepsilon$ from $w$, use $e=\min(2q,\varepsilon)$. For a first Wasserstein distance at most $\tau$ measured in circular arc length, use $e=\min(2q,\tau/D)$. Each calibration gives the bound

$$
\Pr(X\ne Y)\le\min\left\{1,\frac{\Delta_0+Ge}{K}\right\}.
$$

Each unit of mass transferred from the inner pair $\{\pm B\}$ to the outer pair $\{\pm A\}$ lowers the direct cosine by $G$ and must travel angular distance at least $D$. The mean direct cosine under either actual marginal is therefore at least $S_0-Ge$. For each pair of half-angles, $\cos(X+Y)-[\cos(2X)+\cos(2Y)]/2=\cos(X+Y)[1-\cos(X-Y)]$. This is zero on a match. For distinct labels the four possible costs are $1-\cos(2A)$, $1-\cos(2B)$, $K$ for inner and outer angles of the same sign, and $\cos D[1-\cos(A+B)]$ for inner and outer angles of opposite signs. The first two pairs have $0<D<2B$ and $2A<\pi/2$, making $K$ the smallest cost. Averaging over the joint law gives the bound.

The bound is attainable in the following range. In both marginals move mass $e/2$ from $+B$ to $+A$ and from $-B$ to $-A$. The new weights are $(p+e/2,p+e/2,q-e/2,q-e/2)$. Start with perfectly matched labels. From each of the four diagonal cells move $d/4$ to the same row's cell pairing inner and outer angles of matching sign. For $0\le d\le4\min(p+e/2,q-e/2)$ this preserves both marginals and gives $\Delta_0=Kd-Ge$. For example, at total variation tolerance $0.1\%$, take $e=0.001$ and $d=Ge/K$. The nominal cosine gap vanishes exactly with about $2.0453\%$ of labels mismatched. This is also the largest mismatch possible at zero gap and this tolerance. The transport distance of each marginal in the construction is $eD\approx0.0000115791$ radians. The calculation assumes the four half-angle positions are known and calibration error affects their probabilities.

### Which label came first? {#ou-cayley-ordered-gain}

`ARGUED` At equal gain, exchanging $X,Y$ preserves the sum. Adding a small mass along a directed cycle of three labels in the independent table and subtracting it along the reverse cycle preserves both marginals and every unordered-pair total. This perturbation applies to the four positive weights above. `MODEL` For a waist example, use the first three positive zero ordinates $\gamma_i$. The critical-line result [@thm-ou-ch03-imported-rh] gives the unit clock phase $e^{\mathrm{i}g\gamma_i\log p}$ at prime $p$ and gain $g$. On each of two legs use the one-turn reference, switching to the two-turn route only at prime $2$ for $\gamma_2$. In the oriented angular plane that route adds the argument of $(47959+9240\mathrm{i})/48841$ to the pointer angle. [Matching waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Ordinate intervals](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-finite-mark-couplings)

At each prime, keep the setting labels of the two unordered throat pairs on orthogonal angular lines. In the doubled angle $2\phi$, the relative offset of the two analyzer settings is $\beta$, with $e^{\mathrm{i}\beta}=(-7-24\mathrm{i})/25$ and hence $\sin(2\beta)=336/625$. The pair sums recover $e^{4\mathrm{i}\phi}$ for the pointer angle $\phi$. Use registered frames and transfer the full pointer at the join. Within each leg, divide the recovered phases at two primes to cancel its common mounting origin. Multiply the two ratios from the same trial. Give $(1,2),(2,3),(3,1)$ equal probabilities and compare with the reversed cycle. Both leg marginals are uniform, and at equal gain both preparations have the same glued phase law. `CERT` With gains $1,5/4$, each pair from $\{2,3,7\}$ separates all nine ordered states by chords greater than $0.15$. At $2,3$, using the one-turn route throughout would reduce the minimum chord to about $0.000350225$. An identified channel lost on both legs still leaves a usable pair. Errors up to $10^{-4}$ in each raw reading and drift up to $10^{-4}$ in the second gain still permit nearest-phase decoding against the fixed nominal catalogue. [Throat inversion and separation certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363871630)

`MODEL` To distinguish the [direct and broken octant routes](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes), keep launch and arrival paired and read the phase difference. The frozen declaration `D5/S3/Zeros/GRH.riemannHypothesis` in [@thm-ou-ch03-imported-rh] puts all nontrivial zeros on the critical line. Choose one such zero $1/2+i\gamma$ and prepare $72$ equally weighted rotations of its unit phase $(8-i\gamma)/(8+i\gamma)$, spaced by $\pi/36$. Register the arrival frame by direct transport. On a correct pair the nominal relative angle is $0$ on the direct route and $\pi/2$ on the broken route. Each route allows its own slip $\delta/2$ with $|\delta|\le\pi/18$. The arrival mount may also turn by $0$ or $\pm2\pi/3$ about the normal aligned with a body diagonal. For paired arrival and launch phases $z_A,z_D$, set $t=z_A\overline{z_D}$. The third harmonic $m=\mathbb E[t^3]$ cancels the mount rotation.

For each of the fixed axes $\alpha=0,\pi/2$, rotate $t$ by $-\alpha/3$. Scale the rotated probability law by an unknown gain $g\in[4/5,1]$ shared by the two axes of that route. Add either of two marker probability laws with third moments $\pm1/4$ and divide by two. The resulting positive measure has total mass $(1+g)/2$. The markers use weights $5/8,3/8$ or $3/8,5/8$ at $1,e^{i\pi/3}$. Read the two $\{0,3\}$ Toeplitz principal minors and sort them within each axis, retaining the axis labels. The determinant $c_0^2-|c_3|^2$ gives the half-range $h_\alpha=g|\operatorname{Re}(e^{-i\alpha}m)|/8$. [Toeplitz positivity for circle moments](lean:D5/S3/Weil/TestFunctions/LiCurvatureCriterion.circle_moment_toeplitz_posSemidef)

`ARGUED` Correct pairs have third-harmonic phases within $\pi/12$ of $1$ on the direct route or $-i$ on the broken route, measured in angle. With at most $1/10$ mismatched mass and arbitrary relative phases on that mass, correct pairs contribute at least $(9/10)(\cos(\pi/12)-\sin(\pi/12))$ to the lower bound on $|\operatorname{Re}m|-|\operatorname{Im}m|$ for the direct route. Wrong pairs can reduce the bound by at most $\sqrt2/10$. The broken route exchanges the axes. Thus $h_0-h_{\pi/2}$ is at least $7\sqrt2/200$ on the direct route and at most $-7\sqrt2/200$ on the broken route. Errors strictly below $7\sqrt2/400$ on each raw minor preserve the sign after sorting.

Draw a launch label uniformly modulo $72$. Independently draw a mismatch flag with probability $f$ and add a cyclic shift to the launch label to obtain the arrival label. For a match or mismatch use shifts $-1,-9$, respectively, on the direct route and $19,3$ on the broken route. Each shift permutes the labels, so their mixture leaves each station marginal uniform and has mismatch mass exactly $f$. With this coupling, the two moments are $x-iy$ and $y-ix$, with $x+y=(1-f)\sqrt6/2$ and $x-y=(1-3f)/\sqrt2$. For $f=1/10$, $|m|^2=73/100$. Thus at $g=4/5$ the mean $((1+g)^2-g^2|m|^2-1/16)/4$ of each minor pair is $27103/40000$, and their half-ranges exchange values across the routes. The entrywise midpoint of the sorted records is reachable by changing each raw minor by exactly $7\sqrt2/400$, assigning the midpoint entries to their respective ports in sorted order. With mismatch mass $1/3$, the same shifts give a common report with zero error. [Pairing construction and sharp bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304373282)

`MODEL` In the four-label experiment, if the second stage admits a separately adjustable phase gain, read $X+tY$ with $0\le t\le1$. This requires an additional calibration. For the four principal half-angles $X,Y\in\{-A,-B,B,A\}$ of the first two pairs of zeros, put $D=A-B$. Gain $t=1/2$ gives all $16$ distinct ordered readings. Their smallest gap is exactly $D/2$, the greatest attainable over the allowed gains. An absolute angular error strictly below $D/4\approx0.00289476$ radians per record therefore permits decoding both successive labels. Repeated trials can then estimate the entire joint probability table.

`ARGUED` Fixing $X$ and taking $Y=A,B$ bounds the smallest gap by $tD$. Exchanging $(A,B)$ with $(B,A)$ also bounds it by $(1-t)D$. The smaller upper bound reaches $D/2$ only at $t=1/2$. To see attainment, order the readings of $2X+Y$ by their coefficients. They form four groups with base terms $-3B,-B,B,3B$. The respective multiples of $D$ added in each group are $\{-3,-2,-1,0\}$, $\{-2,-1,0,1\}$, $\{-1,0,1,2\}$ and $\{0,1,2,3\}$. Within a group the spacing is $D$. Between successive groups it is $2B-2D$. The first two half-angles satisfy $2B>3D$, so division by $2$ gives the claimed gap. At the midpoint of two nearest readings, either label pair incurs exactly $D/4$ error.

`ARGUED` Which labels fit a record when the gain itself has calibration error? Suppose the nominal gain is $t$ and the actual value can lie anywhere in $[t-\kappa,t+\kappa]\subset[0,1]$, with that value absent from the record. Each ordered label $(X,Y)$ gives an interval centered at $X+tY$ with half-width $\kappa|Y|+\epsilon$, where $\epsilon$ bounds the absolute angular readout error. For the first two conjugate pairs, a nominal gain guaranteeing recovery of every ordered label exists precisely when

$$
2\epsilon+(A+B)\kappa<D/2 .
$$

Choosing $t=1/2$ attains this bound. For an absolute gain error at most $0.01$, the angular error must stay strictly below about $0.00259907$ radians. Even at zero angular error, a gain uncertainty reaching approximately $0.09789658$ permits a common record.

Hold the first label fixed and compare second labels $A,B$. Their centers are $tD$ apart and the interval half-widths sum to $(A+B)\kappa+2\epsilon$. Exchanging $(A,B)$ and $(B,A)$ gives the same sum of half-widths with center separation $(1-t)D$. This proves necessity. For sufficiency take $t=1/2$. In the groups above, every pair of centers separated by $D/2$ has second labels of respective magnitudes $A$ and $B$. All other pairs are at least $D$ apart, since the first two pairs of zeros satisfy $B>2D$. Their combined half-width is at most $2A\kappa+2\epsilon$, which is strictly below $D$ using $\kappa\le1/2$ and $A-B=D$. At equality in the threshold, two nearest closed intervals touch, and their two ordered label pairs fit the same reading.

### How do outer-lag readings recover a law on a finite grid? {#ou-finite-grid-outer-lags}

`ARGUED` Let the labels lie on a known equally spaced grid $0,\ldots,n$, where $n\ge1$. Their weights $w_j$ sum to one and both endpoint weights are positive. Take two sets of pair readings, drawing the two labels independently in each set. Use the original weights in the first and the exponentially tilted weights $r^jw_j/Z$ in the second, where $r>1$ is known and $Z=\sum_{j=0}^n r^jw_j$. The positive-lag probabilities $d_l=\sum_{i=0}^{n-l}w_iw_{i+l}$ and $e_l=Z^{-2}\sum_{i=0}^{n-l}r^{2i+l}w_iw_{i+l}$ for $l>n/2$ suffice to recover every weight. This uses $n$ scalar readings for even spans and $n+1$ for odd spans. [Original derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299293711)

Only the two endpoints contribute to the outermost lag, so $h=d_n=w_0w_n>0$ and $Z=\sqrt{r^nh/e_n}$. Normalize from each end by setting $a_i=w_i/w_0$ and $b_i=w_{n-i}/w_n$, so $a_0=b_0=1$. At lag $l=n-k>n/2$,

$$
\frac{d_l}{h}=\sum_{i=0}^k a_i b_{k-i},\qquad
\frac{Z^2e_l}{hr^l}=\sum_{i=0}^k r^{2i}a_i b_{k-i}.
$$

Work in increasing order of $k$. Subtract the known terms with $1\le i<k$ to leave $b_k+a_k$ and $b_k+r^{2k}a_k$. Subtract these two quantities and divide by $r^{2k}-1>0$ to obtain $a_k$, then solve for $b_k$. Interior weights may vanish.

Write $x=w_0,y=w_n$ and set $A=\sum a_i$, $B=\sum b_i$, $C=\sum r^ia_i$, and $D=\sum r^{n-i}b_i$ over the recovered indices $0\le i<n/2$. If $n=2m+1$, the two groups cover the grid. The equations $Ax+By=1$ and $Cx+Dy=Z$ determine the endpoint weights because $C/A\le r^m<r^{m+1}\le D/B$.

If $n=2m$, the center weight $w_m$ lies between the two groups. Eliminate it from $Ax+w_m+By=1$ and $Cx+r^mw_m+Dy=Z$ to obtain

$$
Z-r^m=-(r^mA-C)x+(D-r^mB)h/x.
$$

Both parenthesized coefficients are strictly positive because the left group lies below $m$, the right group lies above $m$, and both endpoint weights are positive. The right side strictly decreases from $+\infty$ to $-\infty$ on $x>0$, so it determines $x$ uniquely. Then $y=h/x$ and total mass gives $w_m$. For even spans, the count is minimal among fixed continuous scalar reading schemes that distinguish all strictly positive laws. These laws form an open $n$-simplex. If a continuous scheme used only $q<n$ readings, padding its output with zeros would give a continuous injection into $\mathbb R^n$ whose image lies in a proper linear subspace. Invariance of domain requires that image to be open.

## Can the native rectangle distinguish the two transported frames? {#ou-cayley-invariant-frame-rectangle}

The [rectangle formed by closing the two gate orders](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-rectangle-flux) specifies the vertices and the two paths compared here.

`MODEL` Keep the native gates, right corners and short great-circle arcs above. Transport a tangent frame along each arc by the bi-invariant connection $\nabla^\lambda_XY=\lambda[X,Y]$ on left-invariant fields $X,Y$. Both gate orders reach $C_kq$ and both agree with the direct arc on the logarithmic clock. Comparing their final frames amounts to measuring transport around the four-edge loop.

`ARGUED` On $q_+=e^{iu}e^{jv}$ write a tangent vector with left coordinates $V$ in the moving frame $W=\operatorname{Ad}_{e^{jv}}V$. The parallel equation $dV=-\lambda[q^{-1}dq,V]$ becomes

$$
dW=-\lambda[i,W]\,du+(1-\lambda)[j,W]\,dv .
$$

Start at $(a/2,b/2)$, decrease $v$ by $b$, decrease $u$ by $a$, and return along the remaining edges. Set $A=e^{\lambda ai}$ and $B=e^{(1-\lambda)bj}$. In the $W$ frame the loop acts by conjugation with $A^{-1}BA B^{-1}$, whose real part is $1-2s_+^2$. For $q_-=e^{jv}e^{iu}$ use $\operatorname{Ad}_{e^{iu}}V$ instead. The corresponding real part is $1-2s_-^2$, where

$$
s_+=\sin(\lambda a)\sin((1-\lambda)b),\qquad
s_-=\sin((1-\lambda)a)\sin(\lambda b).
$$

The trace of the frame rotation $H_\pm$ is therefore $4(1-2s_\pm^2)^2-1$. An observer retaining a full frame finds equal transports exactly when $s_\pm^2\in\{0,1\}$. For $0<\lambda<1$ and $0<a,b<\pi/2$, both preparations give a detectable frame difference. In this range at most one of the two gate orders can agree with the direct route on endpoint, logarithmic time and tangent frame together.

Can finitely many squares detect flatness over the entire real parameter family? Set $a=b=h$ with $0<h<\pi/2$. Identity transport around the square reduces to

$$
\lambda h\in\pi\mathbb Z\quad\text{or}\quad(1-\lambda)h\in\pi\mathbb Z .
$$

Indeed, if both sines had unit magnitude, their phases would sum to an integer multiple of $\pi$, contrary to the allowed range of $h$. A single scale always misses infinitely many curved connections. For example, $\lambda=m\pi/h$ passes for every integer $m$.

Measure the same connection at $h_1=\pi/(3\sqrt2)$ and $h_2=\pi/(3\sqrt3)$. Both squares return the frame exactly when $\lambda=0$ or $\lambda=1$. If $\lambda h_i$ is an integer multiple of $\pi$ at both scales, their irrational ratio forces $\lambda=0$. Choosing $(1-\lambda)h_i$ twice forces $\lambda=1$. A mixed choice gives $1=3m\sqrt2+3n\sqrt3$ for integers $m,n$, contradicting rational linear independence of $1,\sqrt2,\sqrt3$. Both remaining connections have zero curvature and give equal transport along any two paths with common endpoints on the spinor sphere. Dividing the two lengths $h_i$ by any common positive integer preserves the argument. Thus the two-scale criterion works in arbitrarily small angular neighborhoods with exact frame readings.

Can the two exact readings uniformly exclude large curvature at finite resolution? Fix the two lengths above, take convergents $n/m$ to $\sqrt{2/3}$ and choose $\lambda=3m\sqrt2$. The first square returns its frame exactly. On the second, $|m\sqrt{2/3}-n|<1/m$ gives $|\sin(\lambda h_2)|\leq\pi/m$. Measure departure by the trace defect $E=3-\operatorname{tr}H=16s^2(1-s^2)$. The second reading satisfies $E\leq16\pi^2/m^2$, while the curvature coefficient $|\lambda(\lambda-1)|$ grows without bound as $m$ increases.

If a prior bound $|\lambda|\leq L$ is available, a single square with any $0<h\leq\pi/[4(L+1)]$ gives the following resolution estimate:

$$
\frac{192}{\pi^4}\lambda^2(1-\lambda)^2h^4
\ \leq\ E\ \leq\
16\lambda^2(1-\lambda)^2h^4 .
$$

Both phase magnitudes are then at most $\pi/4$, giving $|s|\leq1/2$. Apply $2|x|/\pi\leq|\sin x|\leq|x|$ to each factor. An experimental upper bound $\delta$ for $E$ gives $|\lambda(1-\lambda)|\leq\pi^2\sqrt{\delta/192}/h^2$. Maintaining the same curvature resolution as the arcs shrink requires the absolute trace error to decrease at least as fast as $h^4$.

Within $0<\lambda<1$, the measurements can recover the connection parameter itself. Fix unequal lengths $0<b<a<\pi/2$, prepare the two labeled inputs $q_+,q_-$ above, and read both loop traces. Now $0<s_\pm\leq\sin(\lambda\pi/2)\sin((1-\lambda)\pi/2)\leq1/2$, so $E_\pm=16s_\pm^2(1-s_\pm^2)$ determines each positive $s_\pm$ uniquely. Their ratio obeys

$$
\log\frac{s_+}{s_-}=G(\lambda)-G(1-\lambda),\qquad
G(z)=\log\frac{\sin(az)}{\sin(bz)} .
$$

Since $x\cot x$ decreases strictly on $(0,\pi/2)$, we have $G'(z)=a\cot(az)-b\cot(bz)<0$. The right side decreases strictly with $\lambda$ and vanishes at $\lambda=1/2$. One rectangle of known dimensions, two labeled preparations and two trace readings therefore determine the connection uniquely within this interval. Exchanging the preparation labels transforms the answer to $1-\lambda$. At $\lambda=0,1$ every closed-loop frame returns, and separating those two endpoints requires an open-path frame comparison or a torsion measurement.

`ARGUED` When two arc lengths identify the connection parameter, what phase resolution does the instrument need? In the same unit-quaternion model, take a first arc of angular length $h$ along $i$, transport $j$ along it, then follow that direction through a fixed angle $0<b<\pi$. The endpoint is $e^{(1-\lambda)hi}e^{bj}e^{\lambda hi}$. Its signed $j,k$ components divided by $\sin b$ give the phase $(1-2\lambda)h$ modulo $2\pi$. Use first-leg lengths $h=a$ and $h=ra$, with $a,ra\in(0,\pi)$ and $r>0$. Allow an independent angular error of at most $\delta$ in each phase, measured by shortest circular distance.

For two candidate parameters put $x=a|\lambda-\lambda'|/\pi$. Fix an integer $N\ge1$ and consider gaps $1/2\le x\le N+1/2$. The first error radius at which two candidates in this gap band can give the same reported readings is
$$
\delta_N=\frac{\pi}{1+r}\min_{1\le n\le N}\|rn\|_{\mathbb Z},
$$
where $\|y\|_{\mathbb Z}$ is the distance to the nearest integer. The largest coordinate distance between the true phase records is $2\pi\max(\|x\|_{\mathbb Z},\|rx\|_{\mathbb Z})$. Choose nearest integers $n,m$ to $x,rx$, resolving endpoint ties so $1\le n\le N$. Then $|rn-m|\le(1+r)\max(\|x\|_{\mathbb Z},\|rx\|_{\mathbb Z})$. For equality, choose a minimizing $n$, take $m$ nearest to $rn$, and put $x=(n+m)/(1+r)$. The errors $x-n$ and $rx-m$ are opposites and $|x-n|\le1/[2(1+r)]$, so $x$ lies in the stated band. Each instrument can report the midpoint of the shorter arc between its two possible readings at exactly half the separation.

For $r=\sqrt2$ and $N=12$, checking $n=1,\ldots,12$ gives $n=12,m=17$. The radius is $\pi(17-12\sqrt2)/(1+\sqrt2)\approx0.0383064$ radians. Smaller errors distinguish every pair with a gap in this band. With no upper bound on the parameter gap, even an irrational ratio permits arbitrarily far apart parameters with arbitrarily close phase records. Among $0,r,\ldots,Nr$ modulo one, two of the $N+1$ points have circular spacing at most $1/(N+1)$. For irrational $r$, integer differences giving spacings tending to zero must be unbounded. This error model concerns phases read from signed frame components.

`MODEL` What can three readings resolve when they share an unmarked phase origin? Choose $0<h_1<h_2<h_3<\pi$ and read $(1-2\lambda)h_j+\chi$ modulo $2\pi$. The offset $\chi$ is fixed within one preparation. When fitting two candidate connections, each may have its own value of this unknown offset. Each reading also admits independent angular error up to $\delta$. Put $c=h_3-h_1$, $r=(h_2-h_1)/c$ and $x=c|\lambda-\lambda'|/\pi$. With only two settings, the same report can fit candidates whose phase differences across the baseline differ by a whole number of turns.

`ARGUED` With all three settings and $1/2\le x\le N+1/2$, the first error radius at which distinct candidates can produce identical reports is
$$
\delta_N=\frac{\pi}{2}\min_{1\le n\le N}\|rn\|_{\mathbb Z}.
$$
In turns, the three differences between the true records are $0,rx,x$ modulo one, up to a common translation. Let $W$ be the length in turns of the shortest circle arc covering those points. Centering this arc at zero gives maximum angular discrepancy $\pi W$, the smallest possible over common translations. Taking a midpoint between the two corresponding phases for each report gives single-reading error radius $\pi W/2$. If $W<1/2$, lift the covering arc to a real interval of length $W$ containing $0,x-n,rx-m$, with integers $n,m$ and $1\le n\le N$. The point $r(x-n)$ lies between $0$ and $x-n$, so $|rn-m|\le W$. For $W\ge1/2$ the same lower bound on $W$ by the minimum integer distance holds immediately. At a minimizing integer $x=n$, the differences at the outer settings coincide and the middle one lies exactly $\|rn\|_{\mathbb Z}$ turns away.

The prescribed gap band therefore determines how to choose the middle arc length. Among $0,r,\ldots,Nr$ on the unit circle the least pairwise distance is at most $1/(N+1)$, with equality exactly for equally spaced points. Taking $r=k/(N+1)$ with $1\le k\le N$ coprime to $N+1$ achieves the optimal radius $\pi/[2(N+1)]$, and accounts for every optimal choice. For $N=12$ and $r=5/13$ the radius is $\pi/26$. The first exact coincidence at a positive gap occurs outside the band at $x=13$. This bound uses one shared phase origin for all three settings in a preparation.

`MODEL` What can two opposite preparations at one arc length recover if the phase origin drifts with length? A forward preparation gives $(1-2\lambda)h+\chi(h)$. Even a drift $\chi(h)=\alpha+\beta h$ permits any change of $\lambda$ to be absorbed into the slope $\beta$. Keep the same $j,k$ analyzer axes and the same second-leg angle $0<b<\pi$, and take the first leg through angle $h$ along $+i$ or $-i$. The two preparations share $\chi(h)$, which can drift freely between arc lengths. The quaternion endpoint formula gives the signed phases $\chi(h)\pm(1-2\lambda)h$. Dividing the forward phase factor by the reversed one cancels the origin and gives $e^{2\mathrm i(1-2\lambda)h}$.

`ARGUED` With circular angular error at most $\delta$ on each raw phase, the quotient phase can have error $2\delta$. If two ideal quotient phases have angular separation $L\le\pi$, the first radius at which the same pair of raw reports can fit both candidates is exactly $L/4$. The quotient separation gives the lower bound. To attain it, target the midpoint of the shorter arc between the quotient phases. Split each candidate’s required correction equally and oppositely between its two raw phases, then align the pairs with their respective common origins. For the flat transports $\lambda=0,1$, both quotients equal $-1$ at $h=\pi/2$. At $h=\pi/4$ they are antipodal and the raw phase ambiguity radius reaches $\pi/4$. Include the Levi-Civita choice $\lambda=1/2$ and the three ideal quotients are $e^{2\mathrm ih},1,e^{-2\mathrm ih}$. The least pairwise separation of three points on a circle is at most $2\pi/3$. Taking $h=\pi/3$ or $2\pi/3$ spaces them equally. Raw angular errors strictly below $\pi/6$ then distinguish all three transports. At equality two candidates can produce identical reports.

`ARGUED` As both arcs shrink, how large a difference reaches an instrument that reads the signed $j,k$ components directly? Allow each reported two-component vector to lie within Euclidean distance $\varepsilon$ of its ideal value. At second-leg angle $b$ the ideal readings lie on a circle of radius $\sin b$. If two transports have quotient phases separated by $L\in[0,\pi]$, the larger of the two raw angular gaps is at least $L/2$ after fitting the common origins. Splitting the discrepancy symmetrically attains this value. The corresponding chord has length $2\sin b\sin(L/4)$. At first overlap each instrument can report the midpoint of its chord, so the least disk radius permitting identical reports is $\sin b\sin(L/4)$.

Give both arcs the same angular length $u$. For $0<u\le\pi/3$ the least pairwise separation among the three quotient phases for $\lambda=0,1/2,1$ is exactly $2u$. The critical uncertainty for distinguishing all three is therefore
$$
\varepsilon_3(u)=\sin u\sin(u/2)\sim u^2/2 .
$$
For the two flat transports alone, $L=4u$ on $0<u\le\pi/4$, raising the critical uncertainty to $\varepsilon_2(u)=\sin^2 u\sim u^2$. Instrument resolution can thus account for identical reported frame components on very small arcs. Distinguishing all three transports with this experiment requires a two-component uncertainty radius strictly below $\sin u\sin(u/2)$.

`MODEL` How can a transport difference be resolved if the instrument’s phase origin moves between the two reversed preparations? Write $\theta=(1-2\lambda)h$ for the phase at first-leg length $h$. Both signed planar readings have radius $\sin b$. Allow the phase origins in the two preparations to differ by at most $\kappa$, with unknown mean origin. `ARGUED` If $L$ is the shortest angular separation between the ideal quotient phases $2\theta$ of two candidates, their raw planar error disks first allow identical reports at
$$
\varepsilon_*=\sin b\,\sin\!\left(\frac{(L-2\kappa)_+}{4}\right),\qquad (y)_+=\max(y,0).
$$
The quotient of either candidate can move by up to $\kappa$. Moving the two toward each other attains separation $(L-2\kappa)_+$. Fitting the mean origins and reporting the corresponding chord midpoints then attains the bound. For equal arcs $h=b=u\le\pi/3$, the least $L$ for the two flat transports and the Levi-Civita transport is $2u$. If $\kappa=cu$ with $0\le c<1$, the critical disk radius is asymptotic to $(1-c)u^2/2$. If $\kappa\ge u$, two candidates already permit identical ideal vector readings.

## Can a scalar clock detect the order of two native right corners? {#ou-native-corner-holonomy}

Use the [rational right corner](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) at $q=(1,t,t,t^2)/(1+t^2)$ with $0<t<1$. Traverse $q,C_iq,C_kq,q$ along short great-circle arcs and call that closed path $A$. Exchanging $i$ and $j$ gives a second path $B$. On each loop the middle corner is right, because the overlaps on the legs are both $a=(1-t^2)/(1+t^2)$ and the direct overlap is $a^2$. Thus both concatenations $AB$ and $BA$ return to $q$ with exactly the same six successive logarithmic times, two copies of $(\tau,\tau,2\tau)$ for $\tau=-K\log a$. Any fixed abelian connection gives the same terminal holonomy for these two concatenations. This includes a fixed Hopf fiber phase. The record of elapsed times also gives the same phases at all six endpoints for a spectral clock using one common zero ordinate.

`ARGUED` The round tangent frame resolves the order. At $q$ the unit normals to the two great two-spheres can be taken to be
$$
n_A=\frac{(-t^2,t,-t,1)}{1+t^2},\qquad n_B=\frac{(-t^2,-t,t,1)}{1+t^2}.
$$
Each normal is perpendicular to the three vertices of its triangle, so round transport fixes it. These choices of normal have scalar product $a^2$. Orienting both normals consistently with the two traversals gives $-n_A,n_B$ up to simultaneous reversal, whose scalar product is $-a^2$. On the orthogonal tangent plane each loop rotates by the spherical excess, of magnitude $\alpha=2\arctan(t^2)$ since the two perpendicular legs have half-angle tangent $t$. Write $R_A,R_B$ for the frame rotations. The relative rotation between $R_BR_A$ and $R_AR_B$ is a commutator up to inversion or conjugation. For rotations with half-angle sine $s$ about unit axes $n,m$, the scalar part of the lifted commutator is $1-2s^4(1-(n\cdot m)^2)$, as in the [frame comparison by reordered rotations](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension). Reversing the sign convention on either axis preserves this scalar. Hence for sufficiently small $t$ the principal angle of the difference is
$$
\kappa(t)=4\arcsin\!\left[\frac{t^4}{1+t^4}\sqrt{1-a^4}\right]
=8\sqrt2\,t^5+O(t^7).
$$
It is positive at arbitrarily small rational scales. The fifth power comes from the product of two factors. The commutator compares two rotations of order $t^2$, and the sine between their axes is $\sqrt{1-a^4}=2\sqrt2\,t+O(t^3)$. The clock, the fiber phase and the frame are specified readouts of the same paths.

[Repeating and reordering loops at fixed elapsed time](appendix-a-rational-orthogonal-gates.md#ou-native-repeated-corner-orders) gives the frame-angle bounds for repeated blocks and arbitrary orderings.

### Can fixed native triangle gates retain a fourth-order signal when their order is exchanged? {#ou-native-equilateral-order-four}

`MODEL` Place the spinor at $q=w+\rho i$, with $w,\rho>0$ and $w^2+\rho^2=1$. Join successive signed gate outputs by shorter geodesics on the unit round $S^3$ and transport the same calibrated tangent frame by the Levi–Civita connection. For $u,v\in\{\pm1\}$ choose the elementary address with identical left and right triples $(1,u,v)$. It conjugates by $L=(1+i+uj+vk)/2$. For example, the two triples $+++$ and $++-$ used on both sides give addresses $30030$ and $462$. Three repetitions of either gate return to $q$ since $L^3=-1$. The $120^\circ$ rotation about $(1,u,v)$ permutes $i,uj,vk$ cyclically. Hence the vertices, in one of the two cyclic orders, are $w+\rho i,w+\rho uj,w+\rho vk$. All edges have overlap $w^2=\cos h$. For a different left and right rotor, the gate moves $1$ a positive distance. As there are finitely many gates, only conjugations can give shrinking first edges along this preparation as $\rho\to0$. The eight conjugation addresses occur in inverse pairs, one pair for each of these four triangles. Rational choices $0<t<1$ with $(w,\rho)=((1-t^2)/(1+t^2),2t/(1+t^2))$ realize arbitrarily small positive edges.

`ARGUED` A unit normal at $q$ to the great two-sphere of such a triangle is
$$
n_{uv}=\frac{(-\rho,w,uw,vw)}{\sqrt{1+2w^2}} .
$$
It is perpendicular to all three vertices. For two distinct triangles, write $s$ for the inner product of the displayed normals. If the sign pairs differ in one position, $s=1/(1+2w^2)$. If both signs differ, $s=(1-2w^2)/(1+2w^2)$. The smaller angles between the unoriented normal lines therefore approach $\arccos(1/3)$ as $h\to0$. In each great two-sphere, the spherical cosine law gives the interior angle $\arccos(\cos h/(1+\cos h))$. Parallel transport fixes the normal and rotates its orthogonal tangent plane through the spherical excess of magnitude $\theta=3\arccos(\cos h/(1+\cos h))-\pi$.

Run two distinct triangles in orders $AB$ and $BA$. Both return to $q$ with six identical edge times $-K\log(\cos h)$ for $K>0$. Every fixed Abelian holonomy agrees in both orders. Even the principal frame angles of the two completed paths agree since the products are conjugate. Compare their final frames to each other in the same tangent space. Since $0<\theta<\pi/2$, the commutator stays on the principal branch. Its relative frame angle is
$$
\kappa=4\arcsin\!\left(\sin^2(\theta/2)\sqrt{1-s^2}\right)
=\frac{\sqrt2}{8}\,h^4+O(h^6).
$$
Indeed $\theta=\sqrt3\,h^2/4+O(h^4)$ and $\sqrt{1-s^2}=2\sqrt2/3+O(h^2)$. Thus the relative frame distinguishes the two histories at fourth order even when the endpoint and every scalar clock reading coincide. The two types of triangle pair separate at the next order. With $c=\cos h$, their axial sines in the order given above are $2\sqrt{c(1+c)}/(1+2c)$ and $2\sqrt{2c}/(1+2c)$. Subtracting gives $\kappa_2-\kappa_1=h^6/(32\sqrt2)+O(h^8)$. The construction varies the prepared spinor while keeping the gate addresses fixed.

### Can one native address read the orientation of the zero-amplified frame difference? {#ou-equilateral-two-zero-address}

`MODEL` Let $A$ and $B$ be the triangles formed by repeating addresses $30030$ and $462$, respectively, three times. Starting from the same calibrated frame, execute $AB$ and $BA$ and express the final frame of each six-edge path in the common tangent basis $(-\rho+wi,j,k)$. Reversing which final frame is used as the reference replaces their relative rotation by its inverse. Choose the relative axis $n$ with positive projection on $n_0=(-1,1,0)/\sqrt2$ and denote the principal angle by $\kappa$. Assume a calibrated instrument can encode the rotation through $z\kappa$ about $n$ as a spinor, where $z\in\{\pm\gamma_1,\pm\gamma_2\}$ and $\gamma_1,\gamma_2$ are the first two positive zeta ordinates. Thus the sign records the orientation of the comparison and the absolute value specifies the chosen spectral gain. This frame measurement and amplification precede the elementary [labeled gate return](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography). [Native triangle transport](#ou-native-equilateral-order-four)

`ARGUED` For these two triangles the normal vectors in the common basis are proportional to $(1,w,w)$ and $(1,w,-w)$. Their cross product is proportional to $(-w,1,0)$. The first nonzero term of the logarithm of the relative rotation is the commutator of the two infinitesimal rotations, with size of order $\theta^2$ and error $O(\theta^3)$. Since $\theta=O(h^2)$ and $w=1+O(h^2)$, the selected axis obeys $n=n_0+O(h^2)$. For address $2310$ the signs are $\ell=(1,1,1)$ and $r=(1,1,-1)$. The return is $\beta(z)=(5+\ell^\mathsf{T}R_n(z\kappa)r)/8$. Rodrigues' formula gives
$$
\beta(z)=\tfrac34-\tfrac{z}{16}h^4+O(h^6),
\qquad
G(h)=\min_{z\ne z'}|\beta(z)-\beta(z')|
=\tfrac{\gamma_2-\gamma_1}{16}h^4+O(h^6).
$$
Indeed $(r\times\ell)\cdot n_0=-2\sqrt2$, and $\kappa=\sqrt2\,h^4/8+O(h^6)$. No sign triples have a larger absolute projection because $|r\times\ell|\le2\sqrt2$. Also $\gamma_2-\gamma_1<2\gamma_1$. Thus one address attains the largest leading four-label gap among the elementary returns. Its exact worst-case analog error must be less than $G(h)/2$. The even phase loss $1-\cos(z\kappa)=z^2h^8/64+O(h^{10})$ merges the opposite orientations exactly. An independent unrecorded fair sign on the gain makes the two orientation laws identical even for the labeled return.

`CERT` For $t=1/128$ in the rational preparation above, transport along the six edges in each order by the exact rule $v\mapsto v-\langle v,y\rangle(x+y)/(1+\langle x,y\rangle)$ from $x$ to $y$. Evaluating the four returns afterwards with $200$-bit intervals gives $0.43049<G(h)/h^4<0.43051$. The limiting coefficient is approximately $0.43045716$.

`MODEL` If each independent shot is a Bernoulli return of mean $\beta(z)$ at one fixed unknown label, choosing the nearest predicted mean recovers the label consistently as $h\downarrow0$ precisely when $Nh^8\to\infty$ for $N$ shots. `ARGUED` The sample mean fluctuates on the $N^{-1/2}$ scale, so the condition suffices. For the closest pair the means stay near $3/4$ and their separation is of order $h^4$. The one-shot Hellinger affinity is therefore $1-\Theta(h^8)$. If $Nh^8$ stays bounded on a subsequence, the product affinity stays positive there and the two labels cannot both have vanishing error.

### Which zero label survives uncertain gain and an unknown phase origin? {#ou-equilateral-phase-gain-reference}

`MODEL` In the [two-zero experiment](#ou-equilateral-two-zero-address), allow the encoded angle to be $\phi_x=\phi_0+g\kappa x$ modulo $2\pi$, with $x\in\{\pm\gamma_1,\pm\gamma_2\}$. The transducer has an unknown phase origin $\phi_0$ about the calibrated axis $n$ and a positive gain $g$. A reference record with $x=0$ uses the same axis, gain and phase origin. For each elementary address Rodrigues' formula gives
$$
8\beta_{\ell r}(\phi)-5-C=(\ell\cdot r-C)\cos\phi+
((r\times\ell)\cdot n)\sin\phi,\qquad C=(\ell\cdot n)(r\cdot n).
$$
One such sinusoid is invariant under reflection about its phase of maximum. Reflecting both $\phi_0$ and $\phi_x$ therefore preserves its two readings and reverses their signed phase increment.

`ARGUED` Use addresses $30030$ and $2310$ on both the reference and the signal. At $n_0=(-1,1,0)/\sqrt2$, their two rows on the right are $(3,0)$ and $(1,-2\sqrt2)$. The matrix has smallest singular value $\sqrt6$. This is the largest attainable with two fixed addresses in the limiting frame and Euclidean output error. Indeed the absolute coefficient pairs of all $64$ rows are $(3,0),(1,0),(1,\sqrt2),(1,2\sqrt2)$. Without a $(3,0)$ row the squared norm of the first column is at most $2$. With such a row and a second row whose sine coefficient has magnitude at most $\sqrt2$, the same bound holds for the second column. In the remaining case the squared singular values are $12$ and $6$. At finite small $h$ invert the rows computed with the actual $n$. Their smallest singular value is $\sqrt6+O(h^2)$, so an error of Euclidean norm $\epsilon$ in the pair of normalized returns gives reconstruction error at most $8\epsilon/(\sqrt6+O(h^2))$ in $(\cos\phi,\sin\phi)$. The two address settings determine the phase increment modulo $2\pi$ for every $\phi_0$.

Suppose $g\in[g_-,g_+]$ with $0<g_-\le g_+$ and $g_+\kappa\gamma_2<\pi$. The signed principal increment equals $g\kappa x$, so it gives the orientation directly. Its magnitude identifies the zero uniformly over this gain range exactly when $g_+\gamma_1<g_-\gamma_2$. At equality the two intervals touch. With unrestricted positive gain, $(g,\gamma_1)$ and $(g\gamma_1/\gamma_2,\gamma_2)$ give the same angles for every $\kappa$. If a known positive $\gamma_1$ reference is also available under the same calibration and both increments can be unwrapped, their ratio is $x/\gamma_1$. Thus the zero label can then be recovered without knowing $g$.

`CERT` The limiting gain-range ratio $\gamma_2/\gamma_1$ is between $1.48726$ and $1.48727$. For the native preparation $t=1/128$, let $R_A,R_B$ be the matrices obtained by transport along the edges of the respective triangles. Use the axis of the relative frame $(R_A R_B)^\top R_B R_A$, oriented by $n\cdot n_0>0$. Then $200$-bit interval evaluation puts the smallest singular value of the two unnormalized rows between $2.44948$ and $2.44950$.

### Can two native preparations recover the phase winding? {#ou-equilateral-two-scale-lift}

`MODEL` Use the [two calibrated addresses](#ou-equilateral-phase-gain-reference) on the equilateral triangles at $t=1/8$ and $t=1/16$. Write $\kappa_j$ for the relative angle at $t=1/j$. The gain $g>0$ is the same in both preparations. Each uses its own calibrated axis and zero-input reference, so its phase origin may differ from the other's. For a signed zero height $x$, the resulting pair of exact phases is
$$
F(y)=(e^{i\kappa_8 y},e^{i\kappa_{16}y}),\qquad y=gx.
$$

`ARGUED` These two angles have irrational ratio. To check this directly from the [triangle transports](#ou-native-equilateral-order-four), put $w=(1-t^2)/(1+t^2)$, $u=w^2/(1+w^2)$ and $s=1/(1+2w^2)$. The triangle angle satisfies $\cos\theta=3u-4u^3$. Set $v=(1-3u+4u^3)^2(1-s^2)/4$. Then $c_j=\cos\kappa_j=1-8v(1-v)$ at $t=1/j$. In both cases $1<2c_j<2$, so the rational number $2c_j$ cannot be the trace of a root of unity. The two numbers $c_j^2-1$ reduce modulo $23$ to $3$ and $22$, a nonzero square and a nonsquare, respectively. The imaginary quadratic fields of $e^{i\kappa_8}$ and $e^{i\kappa_{16}}$ are therefore distinct. A rational ratio of angles would put a common nonzero power of the two phases in the intersection $\mathbb Q$. A rational complex number of modulus one is $\pm1$, contradicting their infinite order. The [direct and broken arc calculation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias) uses the same field argument for a different pair of angles.

Consequently $F$ is injective on $\mathbb R$. Two exact readings determine the signed product $gx$ over arbitrarily many windings. A known positive reference $\gamma_1$ read at both scales with the same gain gives $g\gamma_1$. The ratio of the reconstructed products identifies $x/\gamma_1$.

`ARGUED` No fixed positive phase-error tolerance suffices for all gains, even with that reference. For a continued-fraction convergent $p/q$ of $\alpha=\kappa_{16}/\kappa_8$, choose $g=\pi q/(\kappa_8\gamma_1)$. The alternatives $x=\pm\gamma_1$ now have exactly the same phase at the first scale. Their circular separation at the second is at most $2\pi|q\alpha-p|<2\pi/q$. The reference has identical readings under the two alternatives, and the convergent denominators are unbounded. On a compact gain interval bounded away from zero, the four joint signatures of reference and signal instead form disjoint compact sets and have positive minimum separation.

`CERT` Direct transport gives absolute determinants above $8$ for the two unnormalized address matrices, so both preparations recover both phase coordinates. Taking $(p,q)=(147,2323)$ gives $190007.65<g<190007.67$ and a second-scale separation between $5.98\times10^{-5}$ and $6.00\times10^{-5}$ radians.

### How much gain drift hides the orientation of an equal-time right triangle? {#readout-native-right-orientation-drift}

`MODEL` Take the native half-turns $C_i,C_j$ and the direct $C_k$ at $t=1/n$ for $n=2,4$. At each preparation the routes have the same endpoints and logarithmic duration. Comparing the two transported frames in a known order fixes an orientation of the round spherical excess $\Phi_n=2\arctan(n^{-2})$. Reversing the order reverses the angle. Let the instrument multiply this angle by the first positive Riemann zero ordinate $\gamma_1$ and local gain $g_n>0$. After subtracting a blank at each scale, read a positive reference and a comparison of unknown orientation $\sigma\in\{1,-1\}$. Their complex phases are $(z_n,z_n^\sigma)$ with $z_n=\exp(i g_n\gamma_1\Phi_n)$. The reference and signal share the local gain, offset and oriented axis. This experiment requires both phase coordinates at each scale. [Right-triangle transport and zero readout](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock) · [Calibrated phase readout](#ou-equilateral-phase-gain-reference)

`ARGUED` The exact readings determine the orientation if and only if at least one $z_n$ is nonreal. For a common positive gain this holds at every gain. Indeed $\alpha=\Phi_4/\Phi_2$ is irrational. The Gaussian rational $e^{i\Phi_n}=(n^2+i)/(n^2-i)$ has a nonzero valuation at the Gaussian prime $n^2+i$. Each Gaussian prime $n^2+i$ is nonassociate to its conjugate, and the two numerators have distinct prime norms $17,257$. No positive powers of the two phases agree. If both $z_n$ were real under a common gain, their positive angles would both be integer multiples of $\pi$, contradicting this irrational ratio.

Now bound the actual relative gain by $|g_4/g_2-1|\le\eta<1$ and let $u=g_2\gamma_1\Phi_2/\pi$ range over $[1,M]$ for an integer $M\ge1$. The normalized positive phase vector belongs to the closed convex set
$$
D=\{(u,v):1\le u\le M,\ (1-\eta)\alpha u\le v\le(1+\eta)\alpha u\}.
$$
Measure errors by the largest of the four circular distances in radians on the blank-corrected reference and signal phases. The exact distance between the two possible orientation classes is $2\pi\operatorname{dist}_\infty(D,\mathbb Z^2)$. Indeed, for a positive candidate $p\in D$ and a negative candidate $q\in D$, the signal difference in radians is $\pi(p+q)$ modulo $2\pi$. Their midpoint $(p+q)/2$ belongs to $D$, giving the lower bound. Take $p=q$ at a closest point to the lattice to attain it with equal references. Thus the sharp per-phase error radius is half this separation, with strict inequality required for guaranteed recovery.

Both orientations can agree exactly once the allowed drift reaches
$$
\eta_M=\min_{1\le k\le M,\ k,\ell\in\mathbb Z,\ \ell\ge1}
\left|\frac{\ell}{k\alpha}-1\right|.
$$
Here the zero height converts $u$ to physical gain. The drift threshold itself depends only on the geometric angle ratio and the allowed number of half-turns. This is the first contact of $D$ with the integer lattice. When $\eta_M\ge1$, the entire stipulated range $\eta<1$ is free of exact collisions. Rational approximations to $\alpha$ force $\eta_M\to0$. A known reference can therefore identify orientation with unequal gains over a bounded range, while any fixed positive drift allowance admits exact blindness at some larger range. [Two-scale circular distance](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-invariant-frame-rectangle)

`CERT` For $M=64$, the first contact is $(k,\ell)=(51,13)$, with $0.00042826169<\eta_{64}<0.00042826170$ and $23.13526<g_2<23.13527$. With zero drift the closest lattice point is again $(51,13)$, with the closest point on the segment at $u=64/(1+\alpha)$. The sharp error radius $\pi(13-51\alpha)/(1+\alpha)$ lies between $0.01393299$ and $0.01393300$ radians. To reproduce both minima, one need only test $1\le k\le64$, $0\le\ell\le17$. An integer determinant also certifies the minimizer. Put $b=13-51\alpha$, so $0<b<1/128$. Any pair tying or improving the drift obeys $|13k-51\ell|\le2kb<1$. At zero drift any pair with $|\ell-\alpha k|\le b$ obeys $|13k-51\ell|\le(64+51)b<1$. The integer determinant vanishes in either case, leaving only $(51,13)$ in range. The given $u$ attains the lower bound $|\ell-\alpha k|/(1+\alpha)$.

### What changes when the zero ordinate is drawn without its label? {#ou-native-right-paired-ordinate-sign-tag}

`MODEL` Use the equal-time [direct and broken routes](#readout-native-right-orientation-drift). Draw a new signed ordinate $\Gamma$ on every trial, giving each conjugate pair of height $\gamma>0$ total weight $1/[W(\eta^2+\gamma^2)]$, where $W=\sum_{\gamma>0}(\eta^2+\gamma^2)^{-1}$ counts multiplicity and $\eta>0$ is fixed. The two signs have equal conditional probability. The signal phase at preparation $n$ is $e^{i\sigma g\Phi_n\Gamma}$, with comparison orientation $\sigma=\pm1$, positive gain $g$ and round transport angle $\Phi_n=2\arctan(n^{-2})$. If the instrument retains only signal phases, replacing $\Gamma$ by $-\Gamma$ preserves their entire joint law. At one scale its complex mean is the real cosine mean $F_\eta(t)=\mathbb E\cos(t\Gamma)$ for either orientation, where $t=g\Phi_n$. The equality of laws also holds for exact readings at several scales sharing the draw. An independently drawn reference gives the same law in both orientations.

`ARGUED` One additional bit $B=\operatorname{sgn}\Gamma$ on the same draw suffices for exact readings. The two phases at $n=2,4$, sharing the same positive gain and ordinate, determine the real product $y=\sigma g\Gamma$ because $\Phi_4/\Phi_2$ is irrational. Hence $\sigma=B\operatorname{sgn}y$ for every drawn ordinate. This requires neither a zero index nor a bound on the winding number. The bit must be supplied by the preparation or a correlated measurement.

For a single scale, suppose the detector gives $Y\in\{-1,1\}$ with conditional mean $\sin(\sigma t\Gamma)$ at $t=g\Phi_n$. The untagged mean vanishes. The product of the two recorded bits has mean $\sigma A(t)$, with
$$
A(t)=\mathbb E\sin(t|\Gamma|)
=\frac{t}{4\pi W}\log^2(1/t)+O\!\big(t\log(1/t)\big)\qquad(t\downarrow0).
$$
Indeed the Riemann–von Mangoldt count gives $\sum_{0<\gamma\le X}\gamma/(\eta^2+\gamma^2)=(\log X)^2/(4\pi)+O(\log X)$ by partial summation. Up to $X=1/t$, replacing $\sin(t\gamma)$ by $t\gamma$ costs $O(t^3X^2\log X)$. The total mass above $X$ is $O(\log X/X)$. For any binary tag of the same draw, conditionally independent of the detector given $\Gamma$, the largest possible absolute product mean is $\mathbb E|\sin(t\Gamma)|$, attained by tagging the sign of the reference sine. Its advantage over $B$ is at most $2\Pr(|\Gamma|>\pi/t)=O(t\log(1/t))$, so the simple sign tag attains the leading coefficient. [Zero count and Poisson weights](#ou-native-order-critical-levy)

With independent trials, $B$ is fair and independent of $BY$. The two laws of $BY$ have means $\pm A(t)$ and one-trial Hellinger affinity $\sqrt{1-A(t)^2}$. The sign of the sample mean is consistent when $NA(t)^2\to\infty$. On any subsequence where $NA(t)^2$ is bounded the product affinity stays positive, so both orientation errors cannot vanish. For fixed $g$ and $\eta$ on the shrinking native triangles this gives the sharp condition $N(\log n)^4/n^4\to\infty$.

If the source supplies no sign bit, use a binary reference $R$ with conditional mean $\sin(t\Gamma)$ and a signal $Y$ conditionally independent of $R$ on the same signed draw. Their marginals are both fair, and their product has mean $\sigma H(t)$, where $H(t)=[1-F_\eta(2t)]/2\sim t\log(1/t)/(4W)$ by the [cosine cusp](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). Thus even the zero sign can remain hidden. The same affinity argument gives the trial condition $NH(t)^2\to\infty$. The ratio of the sign-tag contrast to this shared-reference contrast grows as $A(t)/H(t)\sim\log(1/t)/\pi$.

`CERT` With $\eta=1/2$, $g=1$ and $n=8$, the simple sign tag gives $0.44735<A(t)<0.44927$, while the largest absolute product mean is between $0.65676$ and $0.65773$. At this width, the [frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places each conjugate pair at $1/2\pm i\gamma$. Its contribution to the logarithmic derivative of the paired $\xi$ product at $s=1$ is $1/(1/4+\gamma^2)$, so $W=\xi'(1)/\xi(1)=1+\gamma_{\rm E}/2-\log(4\pi)/2$. Enclose the first $100000$ positive ordinates with radius $3\times10^{-9}$ and sum their weighted sines or absolute sines. Their missing mass is below $0.000956$, which bounds the absolute contribution from the remaining spectrum. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

### Can a one-bit spectral window attain the sample rate of a full ordinate reading? {#ou-native-right-rare-sign-window}

`MODEL` Keep the single binary signal $Y$ above. A source with access to the signed ordinate and the calibrated lag $t$ reports one bit $J=\mathbf1_{\{\pi/4\le t\Gamma\le3\pi/4\}}$. Retain $(J,Y)$ on every attempt. In this experiment the sign of $\sigma$ can be inferred from the flagged signals. For either orientation $\sigma\mathbb E[Y\mid J=1]\ge1/\sqrt2$. The positive-ordinate counting law gives
$$
\Pr(J=1)\sim\frac{t\log(1/t)}{4\pi W}
\int_{\pi/4}^{3\pi/4}\frac{dx}{x^2}
=\frac{2}{3\pi^2W}\,t\log(1/t).
$$
Only the positive side contributes to this probability. On the compact integration interval the scaled counting density after multiplication by $t/\log(1/t)$ converges weakly to $dx/(2\pi)$, and the positive-side weight at $\gamma=x/t$ is asymptotic to $t^2/(2Wx^2)$. Thus $Nt\log(1/t)\to\infty$ gives a diverging number of flagged signals in probability. Their majority identifies the orientation consistently.

`ARGUED` This rate also bounds what can be learned from one such binary signal together with the exact signed ordinate on every attempt. The one-trial affinity between the two orientation laws for $(\Gamma,Y)$ is $\varrho=\mathbb E|\cos(t\Gamma)|$. Its deficit is at most $1-F_\eta(t)=O(t\log(1/t))$ and at least $(1-1/\sqrt2)\Pr(J=1)$. If $Nt\log(1/t)$ remains bounded along a subsequence, $\varrho^N$ stays positive there. Observing a tag of $\Gamma$ cannot improve on the full-ordinate experiment. Hence the one-bit window attains the optimal order in total attempts for this binary detector. At fixed gain the criterion is $N\log n/n^2\to\infty$. The tag requires an oriented spectral window on the draw and retains the flagged subset for separate analysis.

`CERT` At $n=8$, $g=1$, $\eta=1/2$, the window covers precisely the fourth through eighteenth positive ordinates. Their positive-side mass lies between $0.14631$ and $0.14632$. The absolute conditional signal mean lies between $0.91210$ and $0.91211$.

### Can finite tags fixed before the arc is chosen attain the full-ordinate rate? {#ou-native-right-fixed-ordinate-tags}

`MODEL` Keep one binary signal $Y$ from the [equal-time right-triangle experiment](#ou-native-right-rare-sign-window), with mean $\sigma X$ given the signed ordinate $\Gamma$, where $X=\sin(t\Gamma)$. An encoder reports a label $C$ based on the same draw. Its rule is independent of the unknown orientation, and its randomization is independent of $Y$ given $\Gamma$. For a label $c$ write $p_c=\Pr(C=c)$ and $b_c=\mathbb E[X\mathbf1_{C=c}]$. Omit labels of zero probability. Let $L=\log(1/t)$ and $q=tL$ as $t\downarrow0$.

`ARGUED` The joint probabilities are $(p_c+y\sigma b_c)/2$ for $y=\pm1$. The single-trial Hellinger affinity deficit between the two orientations is therefore
$$
\Delta=\sum_{p_c>0}p_c\left(1-\sqrt{1-(b_c/p_c)^2}\right),\qquad
\tfrac12\sum_{p_c>0} b_c^2/p_c\le\Delta\le\sum_{p_c>0} b_c^2/p_c.
$$
With a fixed finite encoder, the smallest active probability $p_*$ is positive and independent of $t$. Since $\sum_c|b_c|\le\mathbb E|X|=O(tL^2)$, we obtain $\Delta\le(\mathbb E|X|)^2/p_*=O(t^2L^4)$. The sign tag attains this order. As the affinity of $N$ independent trials is $(1-\Delta)^N$, consistent recovery with any fixed finite encoder requires $Nt^2L^4\to\infty$, and the sign tag suffices under that condition. A label depending only on $|\Gamma|$ has $b_c=0$ in every cell, giving identical laws at every $t$.

The constant depends on the encoder. For a fixed positive threshold $K$, flag exactly $\Gamma>K$, an event of probability $p$. Its signed mass is $b_1=A(t)/2+O_K(t)$ since the omitted positive ordinates have bounded height, and $b_0=-b_1$. The deficit is asymptotic to $A(t)^2/[8p(1-p)]$, compared with $A(t)^2/2$ for the sign tag. A fixed large $K$ can increase the coefficient while preserving the order in $t$.

For at most $m$ labels, with $m$ fixed but the encoder allowed to vary with $t$, the full-ordinate order $\Delta\asymp q$ holds precisely when, at every sufficiently small $t$, at least one cell has $p_c\asymp q$ and $|b_c|/p_c$ bounded below by a positive constant. The constants are uniform and the selected cell may vary. Indeed the Poisson tail gives $\Pr(|X|>z)\le\min(1,Dq/z)$ for $0<z\le1$ and some constant $D$. Integrating level sets yields $|b_c|\le p_c$ and, for $p_c>Dq$,
$$
 |b_c|\le Dq\,[1+\log(p_c/(Dq))].
$$
Thus $b_c^2/(p_c q)$ tends to zero both when $p_c/q\to0$ and when $p_c/q\to\infty$. If $\Delta\ge c_0q$, some cell contributes at least $c_0q/m$. Its probability must lie between positive constant multiples of $q$ and its conditional bias must stay bounded away from zero. Conversely such a cell gives the lower bound, and the full-ordinate affinity bounds every encoder from above.

### What can a fixed encoder with finite average message length measure? {#ou-native-right-dyadic-ordinate-tags}

`MODEL` Allow a countable fixed alphabet. Report one symbol for negative ordinates and the bin index $k=\lfloor\log_2\Gamma\rfloor$ for positive ones. These messages admit a binary prefix code. Send $0$ for a negative ordinate and $k+1$ ones followed by a zero for positive bin $k$. Positive zeta ordinates exceed one. For $X=2^k\to\infty$, partial summation of the positive zero count gives
$$
 \Pr(X\le\Gamma<2X)\sim\frac{\log X}{8\pi W X}.
$$
The expected number of encoded bits is finite since $\sum_{k\ge0}(k+2)(k+1)2^{-k}<\infty$. The longest possible message has no finite bound.

`ARGUED` At the receiver choose $k=\lceil\log_2(\pi/(6t))\rceil$ for the known small lag. In this entire positive bin $t\Gamma$ lies in $[\pi/6,2\pi/3]$, so the oriented conditional sine is at least $1/2$. Its mass is of order $t\log(1/t)$ by the dyadic estimate. A majority of the flagged signals attains the [full-ordinate sample rate](#ou-native-right-rare-sign-window) with an encoder that never changes with the arc.

`CERT` At $\eta=1/2$, $K=64$, the fixed positive tail has mass between $0.18047$ and $0.18048$. Its limiting affinity-deficit coefficient is between $1.69031$ and $1.69033$ times that of the sign tag. For $n=8$ and $g=1$ the dyadic decoder selects $[32,64)$, containing positive ordinates five through fourteen. Their combined positive-side mass is between $0.10437$ and $0.10438$, and their conditional sine mean is between $0.94632$ and $0.94634$. These bounds use the preceding zero-table enclosures and the exact positive-side mass $1/2$.

### Which prime powers calibrate the positive window on equal-time routes? {#ou-native-right-window-prime-calibration}

`MODEL` At centered Poisson width $\eta=1/2$, the [positive window](#ou-native-right-rare-sign-window) marks $J=\mathbf1_I(\Gamma)$ with $I=[a/t,b/t]$, $a=\pi/4$, $b=3\pi/4$ and $t=g\Phi_n>0$. Its measurable population quantities are the mark probability $p=\mathbb EJ$ and the signed moment $m=\mathbb E[J\sin(t\Gamma)]$. The positive reference measures the latter as the mean of $JY$. By the frozen classical RH theorem [@thm-ou-ch03-imported-rh], each nontrivial zero in the explicit formula has the form $\rho=1/2+i\gamma$. [Finite prime-power formula for the centered cosine mean](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-spectral-clock-corners)

`ARGUED` Fix an angular bandwidth $B>0$. Smooth the indicator by $S=K_B*\mathbf1_I$ with the unit-mass kernel $K_B(u)=3B\operatorname{sinc}^4(Bu/4)/(8\pi)$, where $\operatorname{sinc}v=\sin(v)/v$ with its continuous value at zero. The two smooth averages $p_B=\mathbb E S(\Gamma)$ and $m_B=\mathbb E[S(\Gamma)\sin(t\Gamma)]$ satisfy
$$
 |p_B-p|+|m_B-m|=O_B\!\left(t^2\log(1/t)\right).
$$
For translations $|u|\le a/(2t)$, the symmetric difference of $I$ and $I+u$ is covered by two intervals of width $|u|$ at heights comparable to $1/t$. Their zero count, including endpoints, is $O((1+|u|)\log(1/t))$ by Riemann–von Mangoldt. Each signed occurrence has Poisson weight $O(t^2)$. The kernel has first absolute moment $O(1/B)$, and its mass at $|u|>a/(2t)$ is $O(B^{-3}t^3)$. Averaging bounds $\mathbb E|S(\Gamma)-J|$ and hence both errors. Since $p\asymp t\log(1/t)$, the error in the conditional sine $m_B/p_B$ relative to $m/p$ is $O_B(t)$ in absolute value. [Kernel and translated-window estimate](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

The two smooth tests have Fourier support in $[-B-t,B+t]$. With $\widehat h(s)=\int h(x)e^{-isx}\,dx$, each mean equals $(2\pi)^{-1}\int\widehat h(s)F(s)\,ds$ for $F(s)=\mathbb E\cos(s\Gamma)$. For $s>0$ and $x=e^s$ the half-width formula adds $\sum_{2\le k\le x}\Lambda(k)(x/k-1)/(2W\sqrt x)$ to its archimedean background. The integrals therefore require only the prime powers $k\le e^{B+t}$. This cutoff is exact for the two smooth averages. If $B+t<\log2$, only the background contributes at this accuracy. On a single draw the whole vector $(\cos(\Gamma\log k))_k$ is the same for $\Gamma$ and $-\Gamma$. At $n=8$, $g=1$, one has $0.95069<t\gamma_4<0.95071$. The hard window marks $+\gamma_4$ and skips $-\gamma_4$, so these real prime readings cannot assign the mark on that draw.

### Can one signed prime phase implement a calibrated randomized tag? {#ou-native-right-prime-phase-tag}

`MODEL` Given a coherent reference phase $x=t\Gamma$ modulo $2\pi$, draw a binary tag independently of the signal conditional on $\Gamma$, with success probability $Q(x)=(1-\cos x)(1+\sin x)/4$. Both factors are in $[0,2]$. By symmetry of the paired spectrum, three harmonics determine the two ensemble quantities
$$
 p_Q=\mathbb E Q=\frac{1-F(t)}4,\qquad
 m_Q=\mathbb E[Q\sin x]=\frac{1-F(2t)}8-\frac{F(t)-F(3t)}{16}.
$$
The four joint probabilities follow from $\Pr_\sigma(J=1,Y=y)=(p_Q+y\sigma m_Q)/2$ and $\Pr_\sigma(Y=y)=1/2$. The identities used are $\sin^2x=(1-\cos2x)/2$ and $\cos x\sin^2x=(\cos x-\cos3x)/4$. If $1-F(t)\sim Ct\log(1/t)$, then $p_Q\sim Ct\log(1/t)/4$ and $m_Q/p_Q\to1/2$. A majority of the marked signals attains the full-ordinate sample rate. Among fixed-shape trigonometric polynomials giving probabilities and a vanishing mark rate, degree two is the lowest that can retain orientation. Dominated convergence forces $Q(0)=0$, and nonnegativity gives $Q'(0)=0$. A polynomial of degree at most one with these properties has zero sine coefficient and gives $m_Q=0$.

`CERT` At width $1/2$ the exact formulas require prime powers only through $e^{3t}$. At the matched lag $t=\log2$ the signed prime phase $e^{i\Gamma\log2}$ of the same draw supplies the two quadratures for $Q$. On a native triangle this setting requires gain $g=(\log2)/\Phi_n$. The prime-power cutoff is $8$, whose endpoint term vanishes. The finite formula gives $0.34380<p_Q<0.34381$ and $0.44032<m_Q/p_Q<0.44033$. At fixed $g=1$ and $n=8$, $3t<\log2$ and the background alone gives $0.17801<p_Q<0.17802$, $0.54913<m_Q/p_Q<0.54914$. In this latter preparation the per-draw reference must supply the phase at the geometric lag $t$.

### What accumulates when the two triangle orders are repeated? {#ou-equilateral-repeated-order-transport}

`ARGUED` Use the [equilateral triangle orders $AB$ and $BA$](#ou-native-equilateral-order-four) and their single-triangle angle $\theta$. Keep the same transported tangent frame across all traversals. Orient one of the one-sign-difference triangles by its inverse word if needed so that the two oriented axes have $s\to1/3$. Write $C=\cos(\theta/2)$, $S=\sin(\theta/2)$ and $\alpha=\arccos(C^2-sS^2)$. The two quaternion products for $AB$ and $BA$ have the same scalar part $\cos\alpha$. Their vector parts are $CS(n_A+n_B)\pm S^2(n_A\times n_B)$. The opposite terms are perpendicular to the shared term. Thus their unit axes have inner product $1-2D^2$, where $D=S^2\sqrt{1-s^2}/\sin\alpha$. [Earlier repetition protocols for right-corner words](appendix-a-rational-orthogonal-gates.md#ou-native-repeated-corner-orders)

After $m$ traversals of each completed word, the vector parts of the lifts are multiplied by $\sin(m\alpha)/\sin\alpha$. The relative scalar part of the lifts is $1-2D^2\sin^2(m\alpha)$. For small $h$ this is positive for every $m$. The angle between the final frames is therefore $4\arcsin(D|\sin(m\alpha)|)$. Since $\alpha\sim\theta\sqrt{(1+s)/2}$ and $D\sim\theta\sqrt{1-s}/(2\sqrt2)$, the supremum of the angle over all repetition counts is $h^2/2+O(h^4)$. Choosing the integer nearest $\pi/(2\alpha)$ attains this leading term, with $mh^2\to\sqrt2\pi$. The endpoints, complete lists of edge clock readings and individual principal rotation angles of $(AB)^m$ and $(BA)^m$ still coincide.

A different path concatenation accumulates the relative rotation itself. Traverse $AB$, then retrace $BA$ in reverse using the inverse native gates. Compare each such block with $AB$ followed by its own reverse. Both blocks close at $q$ with twelve identical edge times. The comparison block fixes the frame. In the first block the rotation angle is $\kappa_1=(\sqrt2/8)h^4+O(h^6)$ about a fixed line at $q$. Taking $m$ nearest $\pi/\kappa_1$ brings the final relative angle within $\kappa_1/2$ of $\pi$ after $m\sim4\sqrt2\pi h^{-4}$ blocks. The two experiments give different predictions even though each comparison matches the full scalar timing record. Both calculations require preserving the transported frame between blocks.

### How many blocks distinguish the two signs of the same rotation? {#ou-native-equilateral-visibility-budget}

`MODEL` Use the twelve-edge relative rotation block above and its inverse. Their scalar clocks agree edge by edge and their oriented angles are $\pm\kappa$. Assume a detector that measures the sine component in a common calibrated frame. After traversing $m$ blocks with frame memory, take one binary reading and prepare a fresh copy. Specify its probabilities as $p_\pm(m)=[1\pm e^{-\lambda m}\sin(m\kappa)]/2$, with per-block visibility decay $\lambda>0$. Independent records have predetermined lengths $m_i$ and cost a total of $B=\sum_i m_i$ twelve-edge blocks.

`ARGUED` One record has Hellinger affinity $\sqrt{1-e^{-2\lambda m}\sin^2(m\kappa)}$. Independent records multiply their affinities, giving the largest negative log affinity per block as
$$
c(\kappa,\lambda)=\max_{m\ge1}\frac{-\log[1-e^{-2\lambda m}\sin^2(m\kappa)]}{2m}.
$$
Under equal priors the optimal error tends to zero exactly when the joint affinity tends to zero, by the upper and lower bounds relating affinity to total variation. For fixed $\lambda$ as the edge $h\to0$, we obtain $c\sim(\kappa^2/2)\max_m m e^{-2\lambda m}$. For the upper bound use $|\sin(m\kappa)|\le m\kappa$ and the uniform bound on $m e^{-\lambda m}$. A fixed integer maximizing $m e^{-2\lambda m}$ gives the matching lower bound. The ratio of successive terms shows that one leading-order optimum is $\lceil1/(e^{2\lambda}-1)\rceil$. If the argument of the ceiling is an integer, the next integer is optimal as well.

`ARGUED` For the native block with $\kappa=(\sqrt2/8)h^4+O(h^6)$ and fixed positive decay, a budget allocation that drives both errors to zero exists exactly when $Bh^8\to\infty$. Repeating independent records at the fixed leading-order optimal length attains this scale. If $\lambda\to0$ and $\kappa/\lambda\to0$, selecting $m$ nearest $1/(2\lambda)$ gives $c\sim\kappa^2/(4e\lambda)$. The corresponding budget condition is $B\kappa^2/\lambda\to\infty$. Here $m e^{-\lambda m}\kappa\le\kappa/(e\lambda)\to0$ justifies the uniform logarithm expansion, and the budget condition gives $B/m\to\infty$. With unit visibility, taking $m$ nearest $\pi/(2\kappa)$ gives error $O(\kappa^2)$ in a single binary record. Visibility, frame registration and independence of fresh records are assumptions of the detector.

`ARGUED` If calibration specifies a decay rate $\beta>0$ per unit of scalar clock time, a block takes $\tau=-12K\log(\cos h)\sim6Kh^2$ and its decay parameter is $\lambda=\beta\tau$. We then have $\kappa/\lambda\to0$. An optimal leading-order record traverses about $1/(2\beta\tau)$ blocks, so its duration tends to $1/(2\beta)$. For total scalar time $L=B\tau$, the optimal negative log affinity per unit time satisfies
$$
\frac{c(\kappa,\beta\tau)}{\tau}\sim\frac{\kappa^2}{4e\beta\tau^2}\sim\frac{h^4}{4608e\beta K^2}.
$$
The necessary and sufficient budget for both directional error probabilities to vanish is therefore $Lh^4\to\infty$, equivalently $Bh^6\to\infty$ in block counts.

`ARGUED` At the critical scale $Lh^4\to C\in(0,\infty)$ the error is also determined. Let $\Phi$ denote the standard normal distribution function. The best equal-prior error over predetermined record lengths tends to
$$
\Phi\!\left(-\frac{\sqrt C}{48K\sqrt{e\beta}}\right).
$$
To see this, put $z_m=e^{-\beta m\tau}\sin(m\kappa)$. Then $\max_m|z_m|\le\kappa/(e\beta\tau)\to0$. For any allocation, use $|\sin(m\kappa)|\le m\kappa$ and maximize $m e^{-2\beta m\tau}$ to obtain $V=\sum_i z_{m_i}^2\le L\kappa^2/(2e\beta\tau^2)$. Taking the integer nearest $1/(2\beta\tau)$ as the record length and leaving less than one record unused gives $V\to C/(2304e\beta K^2)$. Along any subsequence with $V\to v>0$, the log likelihood ratio under the positive preparation converges to a normal variable with mean $2v$ and variance $4v$. Each bit contributes $2\operatorname{arctanh}(z_m)$ times its observed sign. The largest absolute contribution tends to zero, giving the Lindeberg condition for the independent triangular array. The negative preparation gives its reflection. If $v=0$, the affinity tends to one and the error to $1/2$. Maximizing $v$ yields the displayed error.

`ARGUED` Suppose the decay rate will be calibrated for decoding, but when planning the clock budget we know only $0<a\le\beta\le b$, with $r=b/a>1$. How much information can a single schedule guarantee across this range? Let $\mu$ give the fraction of total scalar time spent on records of duration $t$. Write $V=\sum_i z_{m_i}^2$ as above. To leading order the information per unit clock time, relative to the optimum at the actual rate, is
$$
R_\mu(\beta)=\int 2e\beta t\,e^{-2\beta t}\,d\mu(t).
$$
Indeed $z_m^2/t\le(\kappa/\tau)^2t e^{-2\beta t}$ for $t=m\tau$, with asymptotic equality for $t$ in a fixed bounded positive interval as $h\to0$. The known-rate optimum is $(\kappa/\tau)^2/(2e\beta)$ to leading order. A schedule assigning half its clock budget to each of two durations uses more records at the shorter duration.

`ARGUED` Set $E(r)=\sup_\mu\inf_{a\le\beta\le b}R_\mu(\beta)$. Averaging $R_\mu$ over $d\beta/\beta$ gives $\int_a^b R_\mu(\beta)\,d\beta/\beta=e\int(e^{-2at}-e^{-2bt})\,d\mu(t)\le e$. Hence $E(r)\le\min(1,e/\log r)$. For any $q>1$, spread the available clock time uniformly in $\log t$ from $t=1/(2bq)$ to $q/(2a)$. Direct integration yields
$$
R_\mu(\beta)=\frac{e\big(e^{-\beta/(bq)}-e^{-q\beta/a}\big)}{\log r+2\log q}
\ \ge\ \frac{e\big(e^{-1/q}-e^{-q}\big)}{\log r+2\log q}.
$$
A finite mesh in $\log t$ approximates this guarantee uniformly in $\beta$. Round each duration to an integer number of blocks and allot equal clock shares to the mesh cells. At fixed range and mesh the rounding errors vanish as $h\to0$ and $L\to\infty$. Taking the small-arc limit first, then letting $r\to\infty$ with $q=\log r$, gives $E(r)\sim e/\log r$. This is the loss in collected information from choosing the clock schedule before calibration. The error formula for a specific calibrated rate uses that rate in the likelihood.

### How do rounded native blocks read prime lags? {#ou-rounded-native-block-prime-lags}

`MODEL` Test the concatenation with a prime chosen in advance. Register both paths to the same initial tangent frame and take the relative principal angle of the final frames as the time input of a unit-gain spectral clock. Shrink the arcs along the rational circle family above, for which the spinor coordinates and the edge overlap $\cos h$ are rational. Let $m$ be the nearest integer to $\log2/\kappa_1$ and set $t_h=m\kappa_1$. For small $h$ we have $t_h<\pi$, so the principal angle has not folded and $|t_h-\log2|\le\kappa_1/2$. Comparing the scalar edge clocks of the two twelve-edge blocks gives zero time difference throughout. To obtain $t_h$, the instrument preserves the frame between blocks and reads the relative rotation of the experimental and reference frames.

`ARGUED` Supply the zero spectrum separately and sample the positive ordinates up to height $H$ with equal weight per zero, counting multiplicity, and read $\cos(\gamma t_h)$. Each term has derivative in time bounded by $H$, so replacing $\log2$ by $t_h$ changes the mean by at most $H\kappa_1/2$. If $H\to\infty$ with $H\kappa_1\log H\to0$, the fixed-lag Landau formula and the zero count give
$$
\frac{\log H}{N(H)}\sum_{0<\gamma\le H}\cos(\gamma t_h)\longrightarrow-\frac{\log2}{\sqrt2}.
$$
For instance one may take $H=h^{-3}$. The frozen classical RH input gives $\rho=1/2+i\gamma$, so the term $2^\rho/\sqrt2$ in the fixed-target Landau formula equals $e^{i\gamma\log2}$. The experiment chooses the target lag $\log2$ and specifies the sampling window and law used in this limit. [Fixed-lag Landau formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED` Reaching the target requires $m\sim4\sqrt2(\log2)h^{-4}$ blocks. The total scalar time of either path is $12m[-K\log(\cos h)]\sim24\sqrt2 K(\log2)h^{-2}$. Although the single-block rotation becomes arbitrarily small, the total time required for the prime lag increases as the arcs shrink.

`MODEL` The same relative rotation also permits a comparison of products and prime powers. For $j=2,3,4,6$ take $m_j$ nearest $\log j/\kappa_1$. Count blocks either by adding previously selected counts or by rounding the target directly. The integers $2m_2$ and $m_4$ differ by at most one, as do $m_2+m_3$ and $m_6$. Every limiting angle involved lies below $\pi$. At each chosen block count, compare with an equal number of the backtracking reference blocks.

`ARGUED` Write $X_j=\cos(\Gamma m_j\kappa_1)$ with a single ordinate $\Gamma$ sampled uniformly from the positive zeros through $H$. Under the height condition above, rounding any of these lags by $O(\kappa_1)$ changes its mean by $o(1/\log H)$. At twice the lag for $2$, the fixed-lag Landau coefficient is $-\log2/2$, because the limiting exponential is $4$. Adding the lags for $2,3$ gives coefficient zero at $6$. Their difference likewise gives zero at $3/2$. It follows from the cosine product identity that
$$
(\log H)\operatorname{Cov}(X_2,X_3)\longrightarrow0,\qquad
(\log H)\bigl(\operatorname{Var}(X_2)-\tfrac12\bigr)\longrightarrow-\frac{\log2}{4}.
$$
Indeed each marginal mean is $O(1/\log H)$, and $X_2^2=[1+\cos(2\Gamma m_2\kappa_1)]/2$. The repeated and mixed records both add the same kind of geometric angle. Their distinct first corrections measure the prime-power support of the spectral readout.

`ARGUED` What if one block is long enough for the highest ordinates in the window to resolve its angle? Keep the nearest-integer counts $m_j$ for $j=2,3$ and take $H\kappa_1\to C\in(0,\infty)$. Along any subsequence on which $m_j-\log(j)/\kappa_1\to d_j$, write $s_j=\operatorname{sinc}(C d_j)$ with $\operatorname{sinc}(u)=\sin(u)/u$ and $\operatorname{sinc}(0)=1$. With $A_j=\log(j)/\sqrt j$, the two means, the shared-draw covariance and the repeated-$2$ variance obey
$$
\begin{aligned}
(\log H)\,\mathbb E X_j&\longrightarrow -A_js_j,\\
(\log H)^2\operatorname{Cov}(X_2,X_3)&\longrightarrow-A_2A_3s_2s_3,\\
(\log H)\big(\operatorname{Var}(X_2)-\tfrac12\big)&\longrightarrow-\tfrac{\log 2}{4}\operatorname{sinc}(2C d_2).
\end{aligned}
$$
To obtain these limits, multiply the fixed-frequency Landau sum through height $u$ by $e^{i\eta u}$ using partial summation, where $\eta$ is the rounding error in the lag. The real part of the linear main term acquires the factor $\operatorname{sinc}(H\eta)$. Its remainder is $O((1+H|\eta|)\log(2+H))$ before dividing by the zero count. At $\log6$ and $\log(3/2)$ the main terms vanish, so the shared raw product has mean $O(1/H)$. Subtracting the two marginal means' product gives the second line. At twice the rounded lag for $2$, the frequency error is doubled and the prime-power weight at $4$ enters the third line. [Fixed-frequency detuning calculation](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-prime-detuning)

`ARGUED` Every $(d_2,d_3)\in[-1/2,1/2]^2$ occurs along a sequence of native preparations. As $x$ ranges over an unbounded positive ray, $(x\log2,x\log3)$ modulo one visits every open set of the two-torus arbitrarily late. The frequencies have no nonzero integer relation, by unique prime factorization. The reciprocal angle $1/\kappa_1$ is continuous along the small-arc family away from its limiting endpoint and tends to infinity there. Its values therefore cover a ray. Rational circle parameters are dense, so they can approximate each visit inside its open rounding cells. Ties can be approached from either side. Set $H=C/\kappa_1$ along the chosen sequence. For $C<2\pi$, both prime means keep a nonzero leading coefficient uniformly over the rounding cells. Yet for $\pi\le C<2\pi$, take $d_2=\pi/(2C)$ and $d_3=0$. The leading correction for the square vanishes while the two prime means retain respectively $2/\pi$ and $1$ times their exact-lag coefficients. Once $C\ge2\pi$, the choice $d_2=\pi/C$ can also erase the leading coefficient for $2$.

`MODEL / ARGUED` Fix a prime $p$ with $0<\log p<\pi$ and use the nearest block count $m_p$ to $\log p/\kappa_1$ at each preparation. The principal angle is then $m_p\kappa_1$ for all sufficiently small arcs. Let $D=\lim H(m_p\kappa_1-\log p)$. At $D=\pi$ the leading cosine coefficient is zero. For a window containing only positive ordinates, a sine reading at the same lag still retains $2/\pi$ of the signed exact-lag coefficient. Indeed, before taking the real part, the limiting factor is $\int_0^1 e^{iDu}\,du=e^{iD/2}\operatorname{sinc}(D/2)$ and its first positive zero is $2\pi$. Pairing opposite ordinates with equal weights cancels this sine channel.

`ARGUED` A second height cutoff also works with cosine readings alone. Take $\alpha=(\sqrt5-1)/2$ and repeat the measurement on the zeros up to $\alpha H$, normalizing each mean by the logarithm of its own cutoff. Relative to the exact prime coefficient, the resulting pair tends to $(\operatorname{sinc}D,\operatorname{sinc}(\alpha D))$. The two coordinates have no common zero because $\alpha$ is irrational. If $F(R)$ denotes the minimum of their larger absolute value on $|D|\le R$, continuity gives $F(R)>0$ for every finite $R$. In fact $F(R)$ is bounded above and below by positive constants times $R^{-2}$ for large $R$. To see the lower bound put $x=|D|/\pi$ and take $n,m$ nearest to $x,\alpha x$. For $n\ge1$, the nonzero integer $m^2+mn-n^2$ factors as $(m-\alpha n)(m+(1+\alpha)n)$, giving $|m-\alpha n|\ge c/n$ for an absolute $c>0$. Thus at least one distance from $x,\alpha x$ to the nearest integer is at least $c'/n$. Using $|\sin(\pi y)|\ge2\operatorname{dist}(y,\mathbb Z)$ and dividing by the sinc arguments proves the bound away from the origin. For the matching upper bound, choose $D=\pi n$ with $n$ the largest Fibonacci denominator of a convergent to $\alpha$ for which $\pi n\le R$. Then $n$ is comparable to $R$, one reading vanishes, and the other has size $O(n^{-2})$. These bounds describe the limiting profiles, taking the native small-arc limit at each fixed error range before increasing $R$.

`ARGUED` The two-cutoff guarantee also applies to the actual finite zero sums while the error range grows. Fix the prime $2$, put $v=\log 2$, $A=v/\sqrt2$, and write $\eta=m_2\kappa_1-v$. For cutoff $T$ define
$$
Q_T=-\frac{2\pi}{TA}\sum_{0<\gamma\le T}\cos((v+\eta)\gamma).
$$
The preceding partial summation gives $Q_T=\operatorname{sinc}(T\eta)+O((1+T|\eta|)\log(2+T)/T)$. Let $R=R(H)\to\infty$ with $R^3\log H/H\to0$. Uniformly for $|H\eta|\le R$ and $T=H,\alpha H$, the error is $o(R^{-2})$. Thus the smallest attainable value of $\max(|Q_H|,|Q_{\alpha H}|)$ over admissible native preparations is of order $R^{-2}$, interpreting the smallest value as an infimum. For the upper bound choose a Fibonacci denominator $n$ with $\pi n\le R/2$ and $n$ comparable to $R$, and set $D=\pi n$. Take $m=\lfloor vH/(4R)\rfloor$ and first choose a real preparation with $\kappa_1=(v+D/H)/m$. This is possible along the continuous shrinking family. Then $|m-v/\kappa_1|=mD/(Hv+D)<1/2$, so $m$ is indeed the rounded count. Its accumulated angle is below $\pi$. Rational circle parameters approximate the chosen lag arbitrarily closely with the count fixed and $|H\eta|<R$. This realizes the upper order for the measured sums.

`MODEL / ARGUED` Suppose each record redraws an independent ordinate uniformly with multiplicity up to its assigned cutoff $T$. Let its only output be a bit $Y\in\{-1,1\}$ of conditional mean $\cos((v+\eta)\gamma)$. Compare this source with a source of independent fair bits at both cutoffs. With an even split of $N$ records, both the false-positive rate and the worst false-negative rate over $|H\eta|\le R$ tend to zero exactly when
$$
\frac{N}{R^4(\log H)^2}\longrightarrow\infty.
$$
Indeed the mean of a bit is $-TAQ_T/(2\pi N(T))$, where $N(T)$ counts the positive ordinates through $T$. The zero count gives $T/(2\pi N(T))\sim1/\log T$. At least one of the two mean magnitudes is therefore at least $c/(R^2\log H)$ for some fixed $c>0$. Threshold the larger absolute empirical mean at half this bound and apply the variance bound for each sample mean. Conversely, the preparations constructed above make both biases $O(1/(R^2\log H))$. The relative entropy of a single such bit against a fair bit is bounded by a constant times its squared bias. If the displayed ratio stays bounded along a subsequence, total relative entropy against the fair source stays bounded for every predetermined allocation, precluding vanishing errors on that subsequence.

`MODEL / ARGUED` One cutoff suffices if the instrument can change how it samples the zero ordinates. Draw a positive ordinate $\gamma\le H$ uniformly with multiplicity, and accept with probability $w(\gamma/H)=(1-\gamma/H)^2$. The zero count gives $Z(H)=\sum w(\gamma/H)\sim N(H)/3$ by partial summation. Thus about one in three draws contributes a record. For $D=H\eta$, multiply the weighted cosine sum by $-6\pi/(HA)$. Partial summation of the fixed prime-$2$ Landau sum gives this normalized reading as $F(D)+O((1+|D|)\log(2+H)/H)$, where
$$
 F(D)=3\int_0^1(1-u)^2\cos(Du)\,du
 =\frac{6(D-\sin D)}{D^3},\qquad F(0)=1 .
$$
Here the derivative of $w(u)e^{iDu}$ has integral of absolute value at most $1+|D|/3$. This bounds the contribution of the Landau remainder.

`ARGUED` The limiting reading determines $|D|$ uniquely. It is even and strictly positive, with $F(D)=1-D^2/20+O(D^4)$ near the origin. For $D>0$ its derivative is $-6g(D)/D^4$, where $g(D)=D(2+\cos D)-3\sin D$. On $(0,\pi)$, $g'(D)=2\sin(D/2)[2\sin(D/2)-D\cos(D/2)]>0$ since $\tan(D/2)>D/2$. For $D\ge\pi$, $g(D)\ge D-3>0$. Thus the smallest limiting reading on $|D|\le R$ occurs at $|D|=R$. In the growing range $R\to\infty$, $R^3\log H/H\to0$, the infimum of the actual normalized readings is asymptotic to $6/R^2$. For the upper bound, in the preceding construction take a target $D=R-1$, round the same way and approximate by a rational preparation inside $|H\eta|<R$. The uniform remainder is $o(R^{-2})$. Dividing the weighted sum by $Z(H)$ shows that the smallest magnitude of the accepted bit mean is asymptotic to $6A/(R^2\log H)$. Comparison with fair bits therefore has the same necessary and sufficient budget $N/[R^4(\log H)^2]\to\infty$, now with $N$ independent accepted records from a single height law.

`MODEL / ARGUED` With a calibrated gain the cosine reading identifies the magnitude of the lag error. To recover its sign, keep the same positive-ordinate weights and also read the sine at the same lag. Assume the two instruments share a positive gain, with known relative scale and phase. After the same Landau normalization, their limiting readings are proportional to $F(D)$ and
$$
G(D)=3\int_0^1 (1-u)^2\sin(Du)\,du
=\frac{3(D^2-2+2\cos D)}{D^3},\qquad G(0)=0 .
$$
The gain cancels in the sine-to-cosine ratio $P(D)=G(D)/F(D)$. This ratio gives a unique signed $D$ even across many full periods. It is odd, $P(D)=D/4+O(D^3)$ at zero, and $P(D)\sim D/2$ as $|D|\to\infty$. Differentiating $P(D)=(D^2-2+2\cos D)/(2(D-\sin D))$ gives, for $D\ne0$,
$$
 P'(D)=\frac{[D\cos(D/2)-2\sin(D/2)]^2}{(D-\sin D)^2}.
$$
The derivative is positive except at isolated points, which gives strict increase. If opposite ordinates enter with equal weights, their sine readings cancel. The remaining value is the product of the gain and $F(D)$. An unknown positive gain allows any finite magnitude to match any positive value. If they enter in known fixed proportions $(1+b)/2$ and $(1-b)/2$, the ratio is $bP(D)$, and a known $b\ne0$ still permits inversion.

`ARGUED` At a nonzero solution $D_*$ of $\tan(D_*/2)=D_*/2$, the inverse has a sharp loss of precision. Differentiating the numerator inside the square gives $-(D/2)\sin(D/2)$, which is nonzero at $D_*$. Thus
$$
P(D_*+x)-P(D_*)=
\frac{D_*^2\sin^2(D_*/2)}{12(D_*-\sin D_*)^2}\,x^3+O(x^4).
$$
Here a ratio error of order $\epsilon$ permits a lag error of order $\epsilon^{1/3}$, and this power is attained. At an ordinary point with $P'(D)>0$, the local error is linear to first order. Both statements describe the inverse of the limiting response in the specified instrument.

`MODEL / ARGUED` The cubic stationary point has a measurable cost when the detector gain is unknown. Compare two scaled lags $D_*$ and $D_*+x$ at a fixed nonzero stationary point, with $x=x_H\to0$ and $(\log H)/H=o(|x|^3)$. Split independent accepted records equally between the cosine and sine settings. In each setting observe a signed bit whose conditional mean is the corresponding trigonometric reading multiplied by a common gain $g\in[a,b]$, where $0<a<b\le1$. The gain is constant within an experiment and may take any allowed value under either candidate. Both targets can be implemented to $o(|x|^3)$ in scaled lag by rational native preparations. Use the nearest-count construction above on a fixed range larger than $2(|D_*|+1)$ and approximate inside its open rounding cell.

Write $U(D)=(F(D),G(D))$. Uniformly for bounded $D$, the bit-mean vector is $-HAg/(6\pi Z(H))[U(D)+O((\log H)/H)]$, with $HA/(6\pi Z(H))\sim A/\log H$. The additive error in the bit means is $O(1/H)=o(|x|^3/\log H)$. After removing this known factor, each candidate gives a line segment indexed by $g$. The determinant of the two limiting vectors is $F(D_*)F(D_*+x)[P(D_*+x)-P(D_*)]$, of order $|x|^3$ in magnitude. Projection perpendicular to the first segment and the gain lower bound give a uniform lower bound of this order on their separation. For an upper bound choose the first gain in the interior and choose the second to match the cosine coordinate. The gain ratio tends to one, so both gains are admissible. The finite-height remainders are $o(|x|^3)$.

The smallest distance between the actual mean vectors is therefore of order $|x|^3/\log H$. Choosing the nearer candidate segment to the two empirical means gives uniformly vanishing errors when $N|x|^6/(\log H)^2\to\infty$. This condition is necessary as well. For the matched gains the per-bit relative entropy is $O(|x|^6/(\log H)^2)$ since the bit means tend to zero. If the ratio stays bounded on a subsequence, the total relative entropy precludes vanishing errors there. With known gain, $F'(D_*)\ne0$ gives a separation of order $|x|/\log H$, and the same argument gives the budget $N|x|^2/(\log H)^2\to\infty$.

`MODEL / ARGUED` A second cutoff removes the stationary points without requiring the instruments to share a gain across cutoffs. Measure both quadratures with the same quadratic acceptance rule at $T=H$ and $T=H/2$, replacing $H$ by $T$ in the acceptance probability. Require a common positive gain only within each quadrature pair. The limiting ratios are $P(D)$ and $P(D/2)$. Their sum $S(D)$ has strictly positive derivative. Indeed a common nonzero stationary point would require $\tan y=y$ and $\tan(2y)=2y$ with $y=D/4$. The double-angle identity would then give $y=0$. At zero, $S'(0)=3/8$.

There is even a positive lower bound for the derivative of this limiting sum on the full real axis. At large $|D|$, $P'(D)=\cos^2(D/2)+O(1/|D|)$. Put $z=\cos^2(D/4)$. Then $S'(D)=(2z-1)^2+z/2+O(1/|D|)$, and the quadratic has minimum $15/64$ at $z=7/16$. Hence $\liminf_{|D|\to\infty}S'(D)=15/64$ and continuity gives $\inf_{\mathbb R} S'>0$. This bounds inverse error measured in the two ratios. Converting errors of raw bit means into ratio errors also depends on the cosine signal in the denominator.

On any fixed compact lag range that signal, after the known height normalization, is bounded away from zero if both local gains lie in $[a,b]$ with $0<a<b\le1$. For two lags $D,D+x$ in the range with $x\to0$, at least one limiting ratio separates them by a constant times $|x|$. If $(\log H)/H=o(|x|)$, the finite-height error and rational preparation error can be kept below that order. Splitting $N$ independent accepted bits equally across the four settings, the nearest-mean-set test therefore has uniformly vanishing errors when $N|x|^2/(\log H)^2\to\infty$. To see necessity, use the same respective gains under the two candidates. Each raw mean then changes by at most $O(|x|/\log H)$. The sum of the per-bit relative entropies is bounded on every subsequence where the displayed ratio stays bounded.

### Can a third native triangle reveal the order from one scalar frame reading? {#ou-native-equilateral-third-trace}

`MODEL` Fix a family of readouts and allowable paths. Call two histories with the same initial and final spinors operationally equivalent if every common admissible prefix and suffix gives the same readouts. For an apparatus reporting the endpoints and total additive clock, equality of these data is sufficient because the common pieces add the same times. The empty prefix and suffix give necessity. For the two loops $AB,BA$ above even the traces of the two frame rotations agree, since the rotations are conjugate. Enlarge the experiment by first running one fixed loop $C$ and retaining one scalar, the trace of the total frame rotation. The frame is carried through all three blocks. Each history still has the same signed endpoints and nine identical edge times. [Continuous path replacement rules and their clock](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-continuous-right-retracing)

`ARGUED` Let $A,B$ repeat addresses $30030,462$ respectively three times. For $C$ repeat address $33$ three times, traversing the triangle of address $910$ in reverse. In the oriented tangent basis $(-\rho+w i,j,k)$ the rotation axes are $(1,w,w),(1,w,-w),-(1,-w,w)$ divided by $\sqrt{1+2c}$, where $c=w^2=\cos h$. Put $x=\cos(\theta/2)$, $y=\sin(\theta/2)$ for the common excess $\theta$ above. The sum of pairwise axial dot products is $\Sigma=(2c-1)/(1+2c)$ and the absolute scalar triple product is $D=4c/(1+2c)^{3/2}$. For an axis $n$ use the quaternion lift $(x,yn)$. Multiplying three lifts gives the same even part in the two orders and opposite scalar triple products, so their scalar parts are
$$
X\pm Y,\qquad X=x^3-xy^2\Sigma,\qquad Y=y^3D .
$$
Throughout $0<h<\pi/2$, $x>y>0$, $\Sigma<1$ and $D>0$, hence $X,Y>0$. A frame rotation with lift scalar $z$ has trace $4z^2-1$. In chronological order $CAB$ has lift scalar $X+Y$ and $CBA$ has $X-Y$. Thus the trace of $CAB$ exceeds that of $CBA$ by $16XY$ at every such scale. For known $h$, an absolute trace error strictly below $8XY$ permits identification by a midpoint threshold.

For small $h$, $\theta=\sqrt3\,h^2/4+O(h^4)$ and $D\to4/(3\sqrt3)$. The trace difference is $h^6/8+O(h^8)$. The two principal angles $\phi_1,\phi_2$ themselves are each $\theta\,|n_A+n_B+n_C|+O(\theta^2)$, where $|n_A+n_B+n_C|\to\sqrt{11/3}$. Using $\operatorname{tr}R=1+2\cos\phi$ gives
$$
|\phi_1-\phi_2|=\frac{h^4}{4\sqrt{11}}+O(h^6).
$$
For this pair of histories, one fixed probe loop followed by a total frame trace reading suffices. The unprobed trace cannot distinguish the pair. An instrument reading only endpoints and scalar time continues to agree even after the probe.

### When do all native trace probes give the same reading? {#ou-native-equilateral-trace-kernel}

`MODEL` Compare two closed histories with the same signed basepoint and the same additive clock. Write $U,V\in SO(3)$ for their round tangent-frame transports. A probe loop of transport $P$ measures the total trace $\operatorname{tr}(PU)$. Allow each native loop and its reverse as a probe. If $U=V$, all such readings agree. Conversely, reverse the first history. Its probe gives $3$ on the first and $\operatorname{tr}(U^{-1}V)$ on the second. A proper rotation has trace three exactly at the identity. Thus equality of the transports is necessary and sufficient for agreement in every trace context. A common prefix and suffix also reduce to a single probe product by cyclicity of trace.

`ARGUED` How many probes can one fix before seeing the histories? Use the preparation $q=(12+5i)/13$ and the four equilateral triangle blocks above together with their reverses. All blocks have the same duration, so equal-clock words have the same block count. Let $E$ be the empty probe. Write $A,B,D$ for three repetitions of addresses $30030,462,910$, respectively. **Four fixed probes $E,A,B,D$ distinguish all equal-clock words with different transports**, for every block count. In the oriented tangent basis above, the positive-scalar lift of the forward block with signs $(u,v)$ is proportional to
$$
p_{uv}=(7813,325,300u,300v).
$$
Indeed $c=144/169$ and $\tan(\theta/2)=(1-c)\sqrt{1+2c}/(1+3c)$ by the equilateral angle formula. Multiplication by the unit axial vector $(1,w u,w v)/\sqrt{1+2c}$ gives the displayed vector-to-scalar ratios. Divide each integer lift by the same norm $N$. Every numerator, including that of each inverse, reduces modulo five to the nonzero scalar $3$. A word of $m$ blocks therefore has denominator $N^m$ and numerator congruent to the scalar $3^m$. Equal traces for two words of the same length give real numerators of equal absolute value. Their common nonzero residue modulo five also fixes their relative sign. This applies after adding each common probe. The four linear forms $\Re(p x)$ from $E,A,B,D$ are independent, since their coefficient rows are, up to fixed coordinate signs, $(1,0,0,0),p_{++},p_{+-},p_{-+}$. Thus their real values determine the lift. The four probes even distinguish transports at different block counts. Divide every integer generator by $7813$ to obtain a rational projective lift congruent to $1$ modulo five, with all denominators prime to five. Products retain this residue. For two candidate lifts $r,s$ and a probe lift $p$, put $u_p=\Re(pr)$ and $v_p=\Re(ps)$. Both are congruent to $1$. Equal traces force $(u_p/v_p)^2=|r|^2/|s|^2$, independently of $p$. The four ratios have the same residue $1$, so all four equal the same rational number $k$ since its two possible signs have different residues. Independence of the four rows gives $r=ks$, hence equality of the rotations.

Any three fixed native probe words $H_1,H_2,H_3$ admit an exact equal-clock collision. Replace the unknown $U$ by $Z=H_1U$ and the probes by $I,X=H_2H_1^{-1},Y=H_3H_1^{-1}$. If $X,Y$ do not commute, take $Z_1=XY$ and $Z_2=YX$. Their traces agree under all three probes by cyclicity. If $X,Y$ commute, choose a nonidentity $R$ among them, or any nonidentity available rotation if both are identities. Choose an available $S$ that does not commute with $R$. Such an $S$ exists since the rotations commuting with both $A$ and $B$ fix their two nonparallel oriented axes and hence are the identity. Take $Z_1=RS,Z_2=SR$. The element $R$ commutes with all three normalized probes, again giving equality by cyclicity. In both cases $H_1^{-1}Z_1$ and $H_1^{-1}Z_2$ are distinct reachable rotations represented by words with identical block counts.

For a prescribed *finite catalogue*, a single probe chosen for that catalogue distinguishes every distinct transport in it. At the specified preparation, $\cos\theta$ is rational and lies strictly between $1/2$ and $1$, as follows from $p_{++}$. A rotation of finite order would make $2\cos\theta$ a rational algebraic integer, hence an integer. Powers of $A$ and $B$ are therefore dense in their respective circles of rotations, and the two nonparallel infinitesimal generators and their cross product span the rotation Lie algebra. Native words are dense in $SO(3)$. For each pair $U\ne V$, equality of the two traces cuts out a proper real-analytic zero set in this connected group, since the probe $U^{-1}$ separates them. The complement of finitely many such zero sets is nonempty and open, so contains a native word. The choice of this one probe can depend on the catalogue.

`CERT` If the unknown may instead be **any rotation in $SO(3)$**, six fixed trace probes are necessary and sufficient, and the same preparation realizes the six probes $E,A,B,D,AB,AD$. For a unit quaternion lift $x$, each trace determines $\langle p,x\rangle^2$ after conjugating the unknown and normalizing the probe. With five probe rows, choose a nonzero vector $v$ orthogonal to three and a nonzero $u$ orthogonal to the other two and to $v$. The equally normalized vectors $u+v$ and $u-v$ represent different rotations with identical readings.

For the six displayed probes, use unnormalized rows $1,a,b,d,ba,da$ where $a=p_{++}, b=p_{+-},d=p_{-+}$ and words run left to right. Every four rows are independent. For each split into triples, the two normal lines are nonorthogonal. To check both statements modulo $23$, the rows reduce to
$$
(1,0,0,0),\ (16,3,1,1),\ (16,3,1,22),\
(16,3,22,1),\ (17,6,3,0),\ (17,2,0,15).
$$
For rows $a,b,d$, form their normal with coordinates $n_j=(-1)^j\det[a,b,d]_{\widehat j}$, $j=0,1,2,3$, deleting column $j$. In increasing index order the product of the 15 numbers $n\cdot p$ over four-row subsets is $9\bmod 23$. The product of the ten normal dot products for complementary triples is $11\bmod 23$. If two distinct unit lifts $x,y$ represented different rotations with the same readings, each row would annihilate one of $x+y,x-y$. These two nonzero vectors are perpendicular. Four rows cannot annihilate either. A split into triples would force their two normal lines to be perpendicular. Both possibilities are excluded. All the probe counts here refer to exact calibrated traces.

### How well do four trace probes resolve long equal-clock words? {#ou-native-equilateral-four-trace-stability}

`ARGUED` Keep the four contexts $E,A,B,D$ and the preparation $q=(12+5i)/13$. Suppose the clock gives a known block count $m$. Put $L=313^3$, so each integer block lift above has squared norm $2L$. Its rotation matrix has entries with denominators dividing $L$. Indeed the off-diagonal numerators in the quaternion rotation formula are even, and the diagonal numerators are the even squared norm minus twice an integer. Every component of the vector part of an integer block lift is divisible by $25$, including for an inverse block. Induction in the Hamilton product shows that a $k$-block numerator has vector part divisible by $25$ and scalar part congruent to $7813^k$ modulo $625$.

For two words of equal length, a common probe brings the length to $k=m$ or $m+1$. If the resulting scalar numerators are $s,t$, the difference of their rotation traces is $4(s^2-t^2)/(2L)^k$. Its product with $L^k$ is an integer by the rotation matrix formula. This integer is divisible by $625$, since $625$ divides $s-t$ and is coprime to $2$. Exact injectivity of the four readings now gives a lower bound of $625/L^{m+1}$ on the largest coordinate gap of any distinct pair of transports. If each measured trace has absolute error strictly below $625/(2L^{m+1})$, the four readings distinguish every length-$m$ transport. This sufficient precision bound need not equal the actual catalogue margin.

`ARGUED` With unbounded clock times there are equal-clock pairs whose angular separation tends to $\pi$ while all four trace gaps tend to zero. In the tangent basis of the preceding section, the half-turns about $j$ and $k$ have lifts $(0,0,1,0)$ and $(0,0,0,1)$. Their distance in $SO(3)$ is $\pi$. The empty probe gives $-1$ on each, and the other three probes all give $4\cdot300^2/(2L)-1$ on both.

To approach the two limiting rotations with actual words, write $\theta$ for the single-block angle and choose increasing $n$ with positive residue $\alpha=n\theta\bmod 2\pi$ tending to zero. Such $n$ exist by the irrationality established above. Set $\lambda=24/\sqrt{457}$ and let $r$ be the nearest integer to $\pi/(\lambda\alpha)$. Compare the two words
$$
U=(A^nD^{-n})^r,\qquad V=(A^nB^{-n})^r .
$$
Both comprise $2nr$ blocks. The unit axes satisfy $n_A-n_D=\lambda j$ and $n_A-n_B=\lambda k$. Before repetition, the two products have rotation vectors $\lambda\alpha j+O(\alpha^2)$ and $\lambda\alpha k+O(\alpha^2)$ by the first-order product expansion at the identity. After $r$ repetitions the rotation vectors in these exponential representations tend to $\pi j$ and $\pi k$. Continuity gives the claimed limits. Any fixed positive trace-error allowance therefore admits common readings for native transports almost $\pi$ apart when the word length can grow.

`NUM` For example, at exponent $46$ and $r=15794$ the two words each use $1453048$ blocks. Their angular distance is approximately $3.141592651$ radians and the largest gap among the four raw traces is approximately $2.3420\times10^{-5}$.

The six probes $E,A,B,D,AB,AD$ give a uniform angular bound. Let $p_i$ be their unit quaternion rows and set
$$
C=\min_{\substack{\|u\|=\|v\|=1\\u\cdot v=0}}\ \max_i |(p_i\cdot u)(p_i\cdot v)| .
$$
Compactness and the preceding six-row certificate give $C>0$. A zero would split the rows between the two orthogonal vectors' annihilating hyperplanes, which that certificate excludes. Choose unit lifts $x,y$ for two unknown rotations in the conjugated coordinates used above. The vectors $x+y,x-y$ are perpendicular, and the product of their lengths is $2\sin(d/2)$ for angular distance $d$. Factoring the difference of squared linear forms gives a raw trace gap of at least $8C\sin(d/2)$ in some coordinate. Thus if the same six measured traces fit two candidates within absolute error $\varepsilon$ each, their angular separation is at most $2\arcsin(\min(1,\varepsilon/(4C)))$, independent of the clock time.

### Can a zero-ordinate gain reveal the order of two corner loops? {#ou-native-spectral-order-deficit}

For the [two right-corner loops](appendix-a-native-gate-calibration-and-clocks.md#ou-native-right-corner-order), the common arc parameter is $0<t<1$. Each loop rotates the transported frame by an angle of magnitude $\alpha=2\arctan(t^2)$. The two oriented axes have inner product $-a^2$ with $a=(1-t^2)/(1+t^2)$. As a `MODEL`, let the apparatus multiply each single-loop rotation angle $\alpha$ by one common signed zero ordinate $\Gamma$. Use the full centered Poisson preparation based on the book's frozen classical RH input. The clock still records the same elapsed times in the two orders. The new assumption concerns how the instrument acts on the tangent frame. Put $u=1-a^4$ and denote the scalar part of the relative unit-quaternion lift by $W$. The vertices come from the [rational half-turn construction](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner). Applying the [common-ordinate commutator formula](ch03-s04-s04-prime-frequency-clock-filters.md) to these moving axes gives
$$
W=1-2u\sin^4(\alpha\Gamma/2),\qquad
\mathbb E(1-W)=\frac{u}{4}\,[4D(\alpha)-D(2\alpha)] ,
$$
where $D(x)=1-\mathbb E\cos(x\Gamma)$. The second identity follows by expanding the fourth power into cosines.

`ARGUED` Write the [short-delay expansion](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) as $D(x)=Cx[\log(1/x)+B]+O(x^2\log^2(1/x))$ for positive $x$, with $C=A/2$ in that section's notation. Since $\alpha=2\arctan(t^2)$ and $u=8t^2+O(t^4)$, substitution gives
$$
\mathbb E(1-W)=16Ct^4\log(1/t)+8CBt^4+O(t^6\log^2(1/t)).
$$
The $\log2$ from $D(2\alpha)$ cancels the constant in $\log(1/\alpha)$. For a fixed height cutoff $|\Gamma|\le H$ of positive acceptance probability with fourth conditional moment $\mu_4$, the same calculation gives $16\mu_4t^{10}+O_H(t^{12})$ by Taylor expansion record by record. The trace of the relative three-dimensional rotation $R$ is $4W^2-1$. Thus $1-\operatorname{tr}R/3=(4/3)(1+W)(1-W)$, and the factor multiplying the lift deficit is uniformly $8/3+O(t^2)$ since $0\le1-W\le2u$. The choice of admitted zero heights therefore affects both measurements even though all the geometric routes are fixed.

How much of that spectral effect follows from the single-loop distribution? Give $A$ and $B$ gains $\Gamma_1,\Gamma_2$ with the same centered Poisson marginal law and reuse the pair when reversing their order. Let $h=\alpha$, write $X_h(x)=1-\cos(hx)$ and retain $u=1-a^4$. The commutator calculation gives the mean lift deficit as $(u/2)\mathbb E[X_h(\Gamma_1)X_h(\Gamma_2)]$. Thus only the joint factor needs to be compared.

`ARGUED` If the two ordinates have the same magnitude on every acquisition, the joint factor equals $2D(h)-D(2h)/2\sim D(h)$. Independent draws give $D(h)^2$ exactly. A third coupling pairs opposite quantiles of the magnitudes. Write $Q$ for the quantile function of $|\Gamma|$, take $V$ uniform on $(0,1)$ and use magnitudes $Q(V),Q(1-V)$ with independent fair signs drawn independently of $V$. Let $\gamma_1$ be the least positive ordinate. Its Poisson mass is positive. Fix $0<p<1/2$ smaller than that mass. On $0<V<p$ the first loss is exactly $X_h(\gamma_1)$. The integral of the second loss on that interval is $D(h)+O(h^2)$ because the omitted quantiles are bounded by $Q(1-p)$. The interval $1-p<V<1$ contributes the same amount to the product. On the middle interval both magnitudes are bounded, giving an integrated product $O(h^4)$. Consequently the joint factor under this coupling is
$$
2X_h(\gamma_1)D(h)+O(h^4)\sim\gamma_1^2 h^2D(h).
$$
Since $D(h)\sim Ch\log(1/h)$, these three choices give successively smaller order responses with identical individual gain laws. If the apparatus shares the ordinate with probability $\rho$ and draws independently otherwise, its joint factor divided by $D(h)^2$ tends to $1+c$ whenever $\rho/D(h)\to c<\infty$. Writing $J(h)=2D(h)-D(2h)/2$, the two contributions have equal weight at $\rho_*(h)=D(h)^2/[J(h)+D(h)^2]\sim D(h)$.

### How precisely can repeated order measurements resolve a short arc? {#ou-native-order-sampling-time}

Use the [common-ordinate gain](#ou-native-spectral-order-deficit) and fix $g>0$. In each record run $AB$ and $BA$ in succession with the same ordinate and read their relative lift exactly. Draw the next ordinate independently. Put $h=g\alpha$ and write the measured loss as $2uY$ with $Y=\sin^4(h\Gamma/2)$. Each loop costs $4\tau$, so one comparison costs $16\tau$. Serial acquisition and exact readout are `MODEL` choices.

For the centered Poisson preparation let $C$ be the coefficient in $D(h)\sim Ch\log(1/h)$. Expanding the fourth power gives $\mathbb EY=[4D(h)-D(2h)]/8$. The coefficients of $D(h),D(2h),D(3h),D(4h)$ in $\mathbb EY^2$ are $(56,-28,8,-1)/128$. Consequently
$$
\mathbb EY\sim \tfrac14 Ch\log(1/h),\qquad
\operatorname{Var}Y\sim\tfrac{5}{32}Ch\log(1/h).
$$

Fix total time $S>0$. With the geometric path time as the only cost, $N=\lfloor S/(16\tau)\rfloor$ independent comparisons fit. For their sample mean $\bar Y_N$, substitution of $\tau\sim2Kt^2$ and $h\sim2gt^2$ gives
$$
\frac{\operatorname{Var}\bar Y_N}{(\mathbb EY)^2}\sim\frac{20K}{CSg\log(1/t)}.
$$
The same relative variance holds for the measured loss $2uY$. The relative error tends to zero in probability. The centered sum divided by $\sqrt{N\operatorname{Var}Y}$ converges in law to a standard normal, since each centered observation is bounded by one in absolute value and $N\operatorname{Var}Y\to\infty$.

If each comparison also takes a fixed preparation time $d>0$, then $N=\lfloor S/(16\tau+d)\rfloor$ stays bounded. Whenever at least one acquisition fits for all sufficiently small $t$, the sample mean divided by its positive expectation tends to zero in probability. To see this, use one fixed finite list of sampled ordinates for all $t$. Every ordinate on the list is finite, so its $Y$ is $O_\Gamma(h^4)$, while the ensemble mean has order $h\log(1/h)$. The normalized sample mean has expectation one at every such $t$.

A preparation time that decreases with arc size gives the intermediate regime treated in the [critical record-count calculation](#ou-native-order-critical-levy).

### What is the limiting sum at the critical number of records? {#ou-native-order-critical-levy}

`MODEL` Keep the same signed zero in both loops and orderings within each record, and redraw independently between records. With fixed Poisson half-width $\eta>0$, set $Z=\sum_\gamma \eta/(\eta^2+\gamma^2)$ over signed ordinates with multiplicity, and give each occurrence probability $\eta/[Z(\eta^2+\gamma^2)]$. Write $f(x)=\sin^4(x/2)$ and let $S_h=\sum_{j=1}^{N} f(h\Gamma_j)$, the sum after dividing out the known geometric factor $2u$. Consider $h\downarrow0$ with $Nh\log(1/h)\to\lambda\in(0,\infty)$. For fixed acquisition time $S_0>0$ and effective scale $h=g\alpha$, a preparation cost $d(h)\sim(S_0/\lambda)h\log(1/h)$ realizes this scaling since the geometric time is $16\tau=O(h)$ and $N=\lfloor S_0/(16\tau+d(h))\rfloor$. [Record normalization and the acquisition clock](#ou-native-order-sampling-time)

`ARGUED` Put $a=\lambda\eta/(\pi Z)$. The measures $N\Pr(h|\Gamma|\in dx)$ converge against continuous compactly supported tests on $(0,\infty)$ to $a\,dx/x^2$. Indeed the positive zero count through $T$ equals $T[\log(T/(2\pi))-1]/(2\pi)+O(\log T)$. After scaling the ordinates by $h$, this gives density $dx/(2\pi)$ in the limit after multiplying the counting measures by $h/\log(1/h)$. On each compact subinterval of $(0,\infty)$ the paired probability weight divided by $h^2$ tends uniformly to $2\eta/(Zx^2)$. [Paired zero count and Poisson weights](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

There are two endpoints to control. The zero-count bound gives $\Pr(|\Gamma|>T)=O(\log(2+T)/T)$ by summation by parts. Consequently $\limsup_{h\downarrow0}N\Pr(h|\Gamma|>M)=O(1/M)$ for $M\ge1$. For $0<d<1$, $f(x)\le x^4/16$ and the bound $\sum_{0<\gamma\le T}\gamma^2=O(T^3\log(2+T))$ give
$$
N\mathbb E[f(h\Gamma)\mathbf1_{h|\Gamma|\le d}]
=O\!\left(Nh\,d^3\log(2+d/h)\right),\qquad
\limsup_{h\downarrow0}N\mathbb E[f(h\Gamma)\mathbf1_{h|\Gamma|\le d}]=O(d^3).
$$
Thus for $s\ge0$, compact truncation applies to $1-e^{-sf(x)}\le\min(1,sf(x))$. Taking the $N$th power of the single-record Laplace transform gives $S_h\Rightarrow S$ with
$$
-\log\mathbb E e^{-sS}=a\int_0^\infty (1-e^{-s f(x)})\,\frac{dx}{x^2}.
$$

The limiting signal sums the jumps of a Poisson random measure, with zero drift. Its jump intensity $\nu$ is the image of $a\,dx/x^2$ under $f$. For $0<y<1$, put $b=2\arcsin(y^{1/4})$. The event $f(x)>y$ consists of the intervals $(2\pi k+b,2\pi(k+1)-b)$, $k\ge0$. Integrating $x^{-2}$ and using the partial fractions of the cotangent gives
$$
\nu((y,1])=\tfrac a2\cot(b/2)=\frac{a}{2y^{1/4}}\sqrt{1-\sqrt y}.
$$
`ARGUED` For example, the limiting probability of at least one normalized record exceeding $1/4$ is $1-e^{-a/2}$. The prelimit exceedance count is binomial, and its mean tends to $\nu((1/4,1])=a/2$ since the threshold preimages have zero limiting measure.

`CERT` For $\lambda=1$, $\eta=1/2$, the chapter’s normalization $2Z=2+\gamma_{\rm E}-\log(4\pi)$ puts this probability in $(0.96811,0.96812)$ by interval evaluation.

`ARGUED` The tail diverges as $y\downarrow0$ and is integrable in $y$ at zero, giving infinitely many jumps with an almost surely finite sum. The $k$th cumulant is $k\int_0^1 y^{k-1}\nu((y,1])\,dy$. With the substitution $v=\sqrt y$, the first three are $a\pi/8,\,5a\pi/64,\,63a\pi/1024$. The first two are the limiting mean and variance of $S_h$ by the same endpoint bounds applied to $f$ and $f^2$. The positive third cumulant distinguishes this law from a Gaussian at critical sampling.

### How high must the detector reach to retain the order signal? {#ou-native-order-moving-band}

`MODEL` Keep the centered Poisson preparation of width $\eta$ and normalizer $Z$ from the [critical record experiment](#ou-native-order-critical-levy). At scale $h$ the ideal normalized loss is $Y=\sin^4(h\Gamma/2)$. A detector with height limit $H$ can report zero on rejected draws, giving a mean per attempt $M_H=\mathbb E[Y\mathbf1_{|\Gamma|\le H}]$. Its mean per accepted draw is $M_H/P_H$, with $P_H=\Pr(|\Gamma|\le H)$. Write $M_\infty=\mathbb EY\sim\eta h\log(1/h)/(8Z)$.

`ARGUED` Let $H\to\infty$ with $hH\to b\in[0,\infty]$. Since $P_H\to1$, both reporting rules retain the same limiting fraction of the mean,
$$
\frac{M_H}{M_\infty}\longrightarrow R(b)=\frac8\pi\int_0^b\frac{\sin^4(x/2)}{x^2}\,dx .
$$
This follows by truncating the rescaled paired-zero measure at $b$. For finite positive $b$ the limiting measure has no atom there, and the endpoint estimates above apply also for $b=0,\infty$. The critical sum at $Nh\log(1/h)\to\lambda$ likewise has the preceding Laplace exponent with integration restricted to $0<x<b$ under either rule, counting $N$ independent attempts or $N$ independent accepted draws, respectively. The single-harmonic clock of Chapter 3 gives $K(b)=(2/\pi)\int_0^b(1-\cos x)x^{-2}dx$. The commutator reads the fourth power of a sine, so $R(b)=2K(b)-K(2b)$. [Single-harmonic cutoff calculation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

The fraction increases strictly from zero to one because the integrand is positive except at isolated points. Near zero $R(b)\sim b^3/(6\pi)$. At large $b$ the constant harmonic of $\sin^4(x/2)$ is $3/8$, and integration by parts of the two oscillating harmonics gives $1-R(b)=3/(\pi b)+O(b^{-2})$. For any specified fraction $0<p<1$, the smallest height retaining at least $pM_\infty$ per attempt therefore satisfies $hH_p\to R^{-1}(p)$. Indeed any two fixed scaled heights straddling that inverse bracket the first crossing for all sufficiently small $h$. The first crossing per accepted draw has the same limit even though its finite-$h$ mean need not increase with $H$. Bounded accepted heights give $O(h^4)$. From any purported earlier crossing with $hH\le R^{-1}(p)-d$, $d>0$, and $H\to\infty$, one could extract a converging scaled height whose limiting fraction is strictly below $p$.

`CERT` Sine-integral evaluation and interval bisection at $192$ bits enclose $R^{-1}(1/2)$ in $(2.64819298,2.64819300)$ and $R^{-1}(0.9)$ in $(9.57514842,9.57514845)$.

`ARGUED` At the two extremes one can estimate the actual signal along the moving window. When $hH\to0$, the fourth-order expansion of $Y$ is uniform up to $H$. Partial summation of the positive zero count gives $\sum_{0<\gamma\le H}\gamma^2\sim H^3\log H/(6\pi)$ and hence
$$
M_H\sim\frac{\eta}{48\pi Z}h^4H^3\log H .
$$
The logarithm here depends on the detector height. When $hH\to\infty$ the loss per attempted draw satisfies $M_\infty-M_H\sim 3\eta\log H/(8\pi ZH)$. For this estimate the constant harmonic multiplies the Poisson tail mass $\sim\eta\log H/(\pi ZH)$. Each oscillatory tail at frequency $h$ or $2h$ contributes $O(\log H/(hH^2))$ in the smooth density. The zero-count discrepancy adds $O(\log H/H^2+h\log H/H)$ by partial summation. These errors are $o(\log H/H)$. The conditional mean has the same leading loss since $M_H(P_H^{-1}-1)=o(\log H/H)$.

### What does it cost to apply a zero-ordinate gain in a fixed loop time? {#ou-corner-quadratic-control}

In the [common-ordinate comparison](#ou-native-spectral-order-deficit), prepare the signed ordinate $\Gamma$ before the serial run $AB,BA$. The native loops set the two signed axes and give each of the four steps a slot of duration $4\tau$. The actuator `MODEL` prescribes the endpoint rotation about each axis by $h\Gamma$ modulo $2\pi$, where $h=g\alpha$. The four slots occupy $16\tau$. The model charges the time integral of squared angular speed in these slots. Preparation and frame readout have separate costs. We use the rotation metric in which distance to the identity equals the principal angle.

`ARGUED` Write $\delta(x)=\operatorname{dist}(x,2\pi\mathbb Z)$. Cauchy–Schwarz bounds the cost of a loop below by $\delta(h\Gamma)^2/(4\tau)$. A constant-speed shortest rotation attains the bound, so the minimum total cost per comparison is $Q=\delta(h\Gamma)^2/\tau$. Define $W$ as the scalar part of the relative commutator formed from two quaternion lifts of the prescribed endpoint rotations, using the same lift of each rotation in both orders. Central signs then cancel. To realize this readout with continuous actuator paths, use the same shortest signed rotation in both occurrences of each loop, including a common choice at a half-turn. Adding a full turn to just one occurrence reverses the sign of the measured relative lift. An actuator required to execute the unwrapped angle has infinite mean quadratic cost under the full Poisson law, since $\mathbb E\Gamma^2$ diverges.

The frozen RH result places the zeros on the critical line. The Poisson law specifies their sampling weights. For fixed width $\eta$, use the normalizer $Z$ of the signed zero law and put $C=\eta/(2Z)$. The [scaled zero counts](#ou-native-order-critical-levy) give the limiting density $\eta/(\pi Z x^2)$ for $h|\Gamma|$ after division of its law by $h\log(1/h)$. This limit applies to the function $\delta(x)^2$, which is bounded by $\pi^2$ and at most $x^2$ near zero. Indeed the zero count gives $\mathbb E[\Gamma^2\mathbf1_{|\Gamma|\le H}]=O(H\log(2+H))$. Thus the contribution from $h|\Gamma|\le d$ after normalization has limiting upper bound $O(d)$, and that from $h|\Gamma|\ge M$ is $O(1/M)$. Folding the integral into intervals of length $2\pi$ gives
$$
\int_0^\infty\frac{\delta(x)^2}{x^2}\,dx
=\int_0^\pi\frac{\theta^2}{4\sin^2(\theta/2)}\,d\theta=2\pi\log2.
$$
The first equality sums the reciprocal squares at $\theta+2\pi j$ over integer $j$. Integration by parts in the second uses $\int_0^\pi\log\sin(\theta/2)\,d\theta=-\pi\log2$.

It follows that $\mathbb EQ\sim4C(\log2)(h/\tau)\log(1/h)$. The [mean order loss](#ou-native-order-sampling-time) obeys $\mathbb E(1-W)\sim(C/2)u h\log(1/h)$ with $u=1-a^4$. Their ratio gives
$$
\frac{\mathbb E(1-W)}{u\tau\,\mathbb EQ}\longrightarrow\frac1{8\log2}.
$$
For fixed positive gain the mean cost diverges logarithmically as the arcs shrink. If the apparatus may instead choose $g(t)>0$ with $h\to0$ and $\limsup\mathbb EQ\le P$, its limiting upper bound for $\mathbb E(1-W)/(u\tau)$ is $P/(8\log2)$. For $P>0$ this value is attained asymptotically by taking $g(t)\sim PK/[4C(\log2)\log(1/\alpha)]$, since $\tau/\alpha\to K$. Here $P$ bounds the expected integrated cost of one comparison. Dividing that cost by its duration would give a rate budget.

### How does recording the lift at each step change the cost? {#ou-corner-signed-actuator}

`MODEL` Keep the prescribed $SO(3)$ rotation on every loop, the duration $4\tau$ of each loop and the integral of squared angular speed from the [actuator experiment](#ou-corner-quadratic-control). Use the angular metric on $SU(2)$ in which the lift of a rotation through $x$ along a fixed axis has period $4\pi$. Denote the programmed lifts of the two rotations by $A$ and $B$, with angles $x,y$. The same two lifts are used in both orders. Changing a loop's winding can multiply its programmed lift by a central sign. Write $r=\operatorname{dist}(x,4\pi\mathbb Z)$, $s=\operatorname{dist}(y,4\pi\mathbb Z)$, and $d(z)=\min(z,2\pi-z)$ for $0\le z\le2\pi$.

`ARGUED` There are three ways to specify the signed readings. When only the relative commutator is fixed, the two signs may be chosen separately. When the signed products $AB$ and $BA$ are both fixed, any sign change must be made on both factors since either product acquires the product of the two signs. Recording the signed intermediate endpoint in each order fixes each factor individually. By constant-speed shortest lifts the respective minimum costs for all four loops are
$$
Q_{\rm rel}=\frac{d(r)^2+d(s)^2}{2\tau},\qquad
Q_{\rm end}=\frac{\min\{r^2+s^2,(2\pi-r)^2+(2\pi-s)^2\}}{2\tau},
\qquad Q_{\rm step}=\frac{r^2+s^2}{2\tau}.
$$
The joint flip saves cost exactly when $r+s>2\pi$. At $(r,s)=(\pi/2,3\pi/2)$, fixing the two signed products costs $5\pi^2/(4\tau)$, while the commutator costs $\pi^2/(4\tau)$. If $r=s$, the two optima agree for every record.

For equal gains $x=y=h\Gamma$, write $C=\eta/(2Z)$ as above. The distance to $4\pi\mathbb Z$ is twice the distance of $x/2$ to $2\pi\mathbb Z$. Scaling the preceding folded integral gives $\int_0^\infty \operatorname{dist}(x,4\pi\mathbb Z)^2\,dx/x^2=4\pi\log2$. With $h\downarrow0$ the mean cost is consequently asymptotic to $8C(\log2)(h/\tau)\log(1/h)$ for stepwise signed readings, twice the cost for the two signed products.

If the gains are $h\Gamma_1,h\Gamma_2$ with independent draws from the same centered law, the two signed products instead require the full stepwise leading cost. To see this, the scaled saving $2\tau(Q_{\rm step}-Q_{\rm end})$ equals $4\pi(r+s-2\pi)_+$. The positive part is at most $\min(r,s)$ and vanishes unless $r\ge\pi$ or $s\ge\pi$. Here $\Pr(r\ge\pi)=O(h\log(1/h))$ by the Poisson tail, while $\mathbb Er\to0$ by bounded convergence. Independence bounds the expected positive part by $2\Pr(r\ge\pi)\mathbb Er=o(h\log(1/h))$. Thus the phase information retained by the apparatus and the coupling of its gains both affect its leading control cost.

### Can a sweep of the actuator speed recover the zero heights? {#ou-corner-speed-cap-scan}

`MODEL` In the [four-slot comparison](#ou-corner-quadratic-control), fix the gain $g>0$ and write $h=g\alpha$. Consider an actuator that follows a shortest rotation toward the requested orientation. It stops on reaching that orientation or on using the maximum angle allowed in the slot, whichever comes first. Set that maximum angle to $hH<\pi$, with $H>0$ adjustable. The speed limit is $hH/(4\tau)$ and tends to $gH/(4K)$ at fixed $H$ as the arc shrinks. The four slots take $16\tau$. Compare both orders in one calibrated reference frame. Vary $H$ between settings, holding $h$, the geometry and the sampling weights fixed. All prepared ordinates contribute, including the ones whose requested rotation exceeds the limit. Use the same signed representative of each rotation in both orders, choosing ties consistently.

`ARGUED` Use [the classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) to locate the zeros. Let $X=|\Gamma|$ in the full centered Poisson preparation and $F_h=\operatorname{dist}(h\Gamma,2\pi\mathbb Z)/h$. Each of the four steps now uses the principal angle $h\min(F_h,H)$. For the signed scalar $W_c$ read from the two consistently lifted products and the geometric factor $u=1-a^4$, the exact mean curve is
$$
L_h(H)=\frac{8\,\mathbb E(1-W_c)}{u h^4}
=\mathbb E k_h(\min(F_h,H)),\qquad k_h(x)=\frac{16}{h^4}\sin^4(hx/2).
$$
Writing this mean as $\int_0^H k'_h(x)\Pr(F_h>x)\,dx$ gives its two slopes. The right derivative divided by $k'_h(H)$ is $\Pr(F_h>H)$, and the left gives $\Pr(F_h\ge H)$. Here $k'_h(H)=32\sin^3(hH/2)\cos(hH/2)/h^3$ is positive. Thus a finite-scale scan resolves the magnitudes folded modulo a full turn.

For every fixed ordinate, $F_h=X$ once $hX<\pi$. The integrand in the expectation is bounded by $H^4$. Taking $h\downarrow0$ therefore gives
$$
L(H)=\mathbb E\min(X,H)^4=4\int_0^H x^3\Pr(X>x)\,dx,\qquad
\Pr(X=H)=\frac{L'_-(H)-L'_+(H)}{4H^3}.
$$
The jump between the one-sided slopes of the ideal mean curve recovers the paired probability at each height. For known Poisson width $\eta$ and normalizer $Z$, a positive zero of multiplicity $m$ has paired mass $2m\eta/[Z(\eta^2+H^2)]$. Below the first positive zero the curve already grows as $H^4$ and its two slopes agree. The scan retains the magnitude of the ordinate. Pairing erases its sign.

The [positive zero count](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) also controls the finite-scale ambiguity. Fix $H_0>0$ and take $hH_0<\pi$. For $0<H\le H_0$, a height $X>H$ counted as $F_h\le H$ lies within $H_0$ of some $2\pi j/h$ with integer $j\ge1$. Each interval has $O_{H_0}(\log(2+j/h))$ zeros counted with multiplicity, by subtracting the counting formula at its ends. Each paired Poisson weight per occurrence is $O(h^2/j^2)$. Summing over $j$ bounds the probability of this ambiguity by $O_{H_0}(h^2\log(1/h))$, uniformly in the scan range. The same estimate holds with strict and weak inequalities interchanged. It bounds the error in each slope after division by $k'_h(H)$, relative to the corresponding tail of $X$. These formulas concern the ensemble mean. Estimating one-sided slopes from finitely many noisy readings asks for an additional statistical model.

### Can three speed settings measure the weight of an isolated zero? {#ou-corner-three-cap-test}

`ARGUED` Take the [speed scan](#ou-corner-speed-cap-scan) at fixed arc size and gain. Use the calibrated threshold coordinate $p=k_h(H)$ and set $V=k_h(F_h)$. Since $k_h$ increases on $[0,\pi/h]$, the normalized mean at this setting is $J_h(p)=\mathbb E\min(V,p)$. Choose $0<d<p$ with $p+d<k_h(\pi/h)$. Set the three physical speed caps using $H=k_h^{-1}(p-d),k_h^{-1}(p),k_h^{-1}(p+d)$ in turn. Then
$$
B_h(p,d)=\frac{2J_h(p)-J_h(p-d)-J_h(p+d)}d
=\mathbb E\left(1-\frac{|V-p|}d\right)_+ .
$$
Indeed a single sample contributes zero outside $[p-d,p+d]$, one at $p$, and a linear function on each side. Thus three mean readings give the mass weighted by this triangular window.

Suppose the height $H_*>0$ is known and the interval $(H_-,H_+)$ contains no other positive zero height, with $0<H_-<H_*<H_+$. Set $p=k_h(H_*)$ and fix $d>0$ strictly below both $H_*^4-H_-^4$ and $H_+^4-H_*^4$. For small $h$, the three thresholds then lie strictly inside that gap because $k_h(x)\to x^4$. Every occurrence at $H_*$ contributes one. All extra contributions come from folded high ordinates within $H_+$ of a positive multiple of $2\pi/h$. The [wrapped-window bound](#ou-corner-speed-cap-scan) gives
$$
0\le B_h(p,d)-\Pr(|\Gamma|=H_*)=O_{H_+}(h^2\log(1/h)).
$$
This uses the full centered Poisson preparation at fixed width.

Allow an absolute error at most $\sigma$ in the mean **raw commutator scalar** at each of the three settings. The errors in $B_h$ sum in absolute value to at most $32\sigma/(u h^4d)$ after normalization. If $w_*=2\eta/[Z(\eta^2+H_*^2)]$ is known, rounding the measured contrast divided by $w_*$ returns the multiplicity whenever the sum of the alias bound and the propagated error is below $w_*/2$. With fixed $d$ this holds eventually for $\sigma=o(u h^4)$. For $h=g\alpha$ at fixed $g>0$, one has $u h^4\sim128g^4t^{10}$. To see the effect of a fixed error floor, every raw mean for $H\le H_+$ lies between $1-u h^4H_+^4/8$ and $1$. Once the width of this interval is at most $2\sigma$, its midpoint is an admissible reading for every preparation at every setting in the range. Repeating a reading can reproduce the same error under this deterministic bound.

### A three-scale prediction from prime powers for fixed-length spinor endpoints {#ou-shell-prime-power-ratio}

**`MODEL`** Select a positive zeta zero ordinate $\gamma_n$ with probability $w_n=\gamma_n^{-2}/S_2$, counting multiplicity, where $S_2=\sum_n\gamma_n^{-2}$. At scale $a>0$ prescribe arc length $r=\arctan(a/\gamma_n)$. From a common center on the round unit sphere $S^3$, three independent isotropic tangent directions give three endpoints $q_i$ at this exact distance as a reference law. At each fixed radius put $P_i=q_iq_i^\top$, $A_i=P_i-E P_i$, and $F=\operatorname{tr}(A_1A_2A_3)$. Use the two conditional densities $1\pm cF/\|F\|_\infty$ with the same strength $0<c<1$ at every scale. Integrating out any endpoint preserves the reference pair law. The observable is the product $B=(q_1\cdot q_2)(q_2\cdot q_3)(q_3\cdot q_1)$ on a single triple. Three conditionally independent sign comparisons with positive-sign probabilities $(1+q_i\cdot q_j)/2$ also yield $B$ as their conditional product mean. [Shell response](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312898737)

**`ARGUED`** Write $\Delta_a$ for the difference of the two population means of $B$. At fixed shell radius the difference divided by $2c$ is $g(s)=s^2[(1-s)^2+7s^2/225]/(9-8s)$ with $s=\sin^2r=a^2/(\gamma_n^2+a^2)$. Under the imported RH theorem [@thm-ou-ch03-imported-rh], the centered xi product gives $R(z)=\sum_n(\gamma_n^2+z)^{-1}=\xi^{\prime}(1/2+\sqrt z)/(2\sqrt z\,\xi(1/2+\sqrt z))$. Partial fractions applied to the mean $\sum_n w_n g(s)$ give, at $z=a^2$,

$$
\frac{S_2\Delta_a}{2c}=\frac{7S_2}{225}+\frac{443}{14400}R(z)-\frac{43z}{1800}R^{\prime}(z)+\frac{29z^2}{450}R^{\prime\prime}(z)-\frac{99}{1600}R(z/9).
$$

**`CERT`** At $a=6,9,12$ the smallest real part used to evaluate the logarithmic derivatives is $5/2$. The ratio of differences cancels $c$ and the common spectral normalization. Enumerating $p^k\le50{,}000$, adding the real gamma factors, and bounding each Taylor-coefficient tail of order $j=0,1,2$ by $\int_{50{,}000}^{\infty}(\log t)^{j+1}t^{-\sigma}\,dt/j!$ gives $1.227<(\Delta_{12}-\Delta_9)/(\Delta_9-\Delta_6)<1.229$. Direct interval evaluation of xi gives $[1.227798413688,1.227798413690]$. The prescribed map from ordinate to arc length and a common preparation strength are hypotheses of this prediction. [Prime-power calculation and interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/dcab780a0936f000fbae56a7b45ecb3a59210c07/experiments/ch39-omega-research/replay/ch39-shell-prime-readout.md)

### How much observation time does a binary order detector need? {#ou-corner-speed-cap-clicks}

`MODEL` At each of the [three calibrated speed settings](#ou-corner-three-cap-test), take $n$ independent comparisons. A comparison draws one signed ordinate and reuses it in both orders. Given its commutator scalar $W_c$, a binary detector clicks with probability $(1-W_c)/2$. The reported bit then flips independently with known probability $0\le\beta=\beta_h\le\beta_*<1/2$. This specifies both the detector and its noise. Each comparison takes $16\tau$ of actuator time.

Write $\rho=u h^4/16$ and $p_j=p+jd$ for $j=-1,0,1$. Set $J_j=J_h(p_j)$ and let $\widehat q_j$ be the observed click fraction for that setting. Its expectation is $q_j=\beta+(1-2\beta)\rho J_j$. With coefficients $(a_{-1},a_0,a_1)=(-1,2,-1)$, an unbiased estimate of the triangular-window mass is
$$
\widehat B=\frac{\sum_j a_j\widehat q_j}{(1-2\beta)\rho d},\qquad
\operatorname{Var}\widehat B=
\frac{\sum_j a_j^2 q_j(1-q_j)}{n(1-2\beta)^2\rho^2d^2}.
$$
To measure a known isolated height $H_*$, center the scan at $p=k_h(H_*)$ for each $h$. Fix $d>0$ small enough that all three physical thresholds stay positive and strictly inside the known gap around $H_*$. Since $0\le J_j\le p_j$, the variance is $O((\beta+\rho)/(n\rho^2))$. If $n\rho^2/(\beta+\rho)\to\infty$, Chebyshev's inequality gives convergence to the finite-scale mass in probability. At an isolated known height of the full centered Poisson preparation, the alias error tends to zero. Rounding by the known single-pair weight then recovers the multiplicity with probability tending to one.

To see the limitation of this instrument, compare two calibration preparations from the same spectrum. One puts equal weights on the two signs of the chosen height $H_*$, the other on a fixed pair above $H_+$. For small $h$ their heights stay unwrapped, and their three-setting contrasts are one and zero. The three $J_j$ values of both preparations are bounded above and bounded away from zero. For either pair of corresponding click probabilities $q,r$, one has $|q-r|=O(\rho)$ and $q,r\ge c(\beta+\rho)$ for some $c>0$. Both probabilities also stay away from one. Their Bernoulli affinity $A=\sqrt{qr}+\sqrt{(1-q)(1-r)}$ satisfies
$$
1-A=\tfrac12[(\sqrt q-\sqrt r)^2+(\sqrt{1-q}-\sqrt{1-r})^2]
=O\!\left(\frac{\rho^2}{\beta+\rho}\right).
$$
The joint affinity is the product over the $3n$ independent reports. If $n\rho^2/(\beta+\rho)$ stays bounded, that product stays bounded away from zero. Cauchy–Schwarz bounds total variation distance by the square root of one minus the squared joint affinity. Hence there is a positive lower bound on the sum of the two testing errors. The two alternatives change the preparation weights on known zeros.

For fixed gain $g>0$, $\rho\sim8g^4t^{10}$ and $\tau\sim2Kt^2$. The total actuator time is $48n\tau$, with preparation and readout time accounted for separately. For vanishing testing errors in the two-preparation experiment this time divided by $t^{-8}$ must diverge when $\beta=O(\rho)$. For a fixed $0<\beta<1/2$ it must instead grow faster than $t^{-18}$. The estimator above achieves consistency in these respective regimes.

### How many gain settings resolve a height folded by full turns? {#ou-corner-folded-height-gains}

`MODEL` The [speed scan](#ou-corner-speed-cap-scan) at gain scale $h$ reads the folded height $f_T(x)=\operatorname{dist}(x,T\mathbb Z)$ for $x=|\Gamma|$ and $T=2\pi/h$. Consider a device that can keep one preparation fixed while comparing gains. For example, an ideal sweep of the cap on one stored draw gives a reading proportional to $k_h(\min(f_T(x),H))$. Its increasing part ends at $H=f_T(x)$, including the limiting cases of an identically zero signal and saturation at $T/2$. This is a joint measurement assumption.

`ARGUED` Two heights $x,y\ge0$ coincide in channel $i$ exactly when $y-x\in T_i\mathbb Z$ or $y+x\in T_i\mathbb Z$. If $T_1/T_2$ is irrational, the same choice of sign in both channels implies $x=y$. With opposite choices the distinct candidates are precisely the pairs
$$
\left\{\tfrac12|kT_1-\ell T_2|,\ \tfrac12|kT_1+\ell T_2|\right\},\qquad k,\ell\in\mathbb Z,\quad k\ell\ne0 .
$$
For example, $T_1=2$, $T_2=2\sqrt2$ give the pair $\sqrt2-1,\sqrt2+1$. For each member of an ambiguous pair, $2x$ has a unique signed integer representation in $T_1,T_2$, by their rational independence. Flipping the sign of one coefficient gives its sole distinct partner. The exceptional heights are countable and dense, since the integer combinations of the two periods are dense. For three pairwise incommensurable periods two of the three channels must use the same sign. Their common multiple is zero, so the joint reading determines $x$. Two channels can already suffice for a restricted catalogue. The example establishes sharpness for arbitrary nonnegative heights.

The distinction between joint draws and separate mean curves matters even with three gains. For periods $T_1,T_2,T_3$, start at $x_0>0$ and form the eight heights $x_0+\sum_{i\in S}T_i$, indexed by subsets of $\{1,2,3\}$. Give equal weights to the four even subsets in one preparation and to the four odd subsets in another. Toggling $i$ preserves channel $i$ and pairs the two catalogues. Thus all three separate folded distributions agree. The smallest height occurs only in the even preparation, so the original laws differ. These illustrative preparations use arbitrary labels. For the zeta clock, joint acquisition at three pairwise incommensurable periods recovers the distribution of the actual absolute ordinates, including pair weights. The gain settings supply the required incommensurability.

On any bounded height interval the continuous injective joint map has a continuous inverse on its image. Over unbounded heights, take $x=mT_1$. Simultaneous pigeonholing of the fractional parts of $jT_1/T_2$ and $jT_1/T_3$ for $0\le j\le Q^2$ into $Q^2$ equal boxes gives $1\le m\le Q^2$ with $f_{T_i}(x)\le T_i/Q$ for $i=2,3$ and $f_{T_1}(x)=0$. As $Q$ grows these $m$ must become unbounded since no positive $mT_1$ is a multiple of $T_2$. Heights arbitrarily far from zero can therefore produce joint readings arbitrarily close to its reading.

### How accurately must three folded readings be measured on a bounded height range? {#ou-folded-height-stability}

`MODEL` Use the [joint acquisition on one stored ordinate](#ou-corner-folded-height-gains). In a fixed height unit choose periods $T_1=1$, $T_2=\sqrt2$ and $T_3=\sqrt3$. Write $f_T(x)=\operatorname{dist}(x,T\mathbb Z)$. Suppose a single reported triple fits two heights $0\le x\le y\le H$ with absolute error at most $\varepsilon$ per reported folded height. Then
$$
16H\varepsilon\le1\quad\Longrightarrow\quad y-x\le2\varepsilon.
$$
In fact, throughout this precision range the largest difference between the two exact folded readings equals $y-x$.

`ARGUED` To prove this, put $r=\max_i|f_{T_i}(y)-f_{T_i}(x)|\le2\varepsilon$. Each fold is 1-Lipschitz, so $r\le y-x$. For a single period its reading difference equals $\min\{f_T(y-x),f_T(y+x)\}$. Indeed, take representatives of $x,y$ up to reflection on $[0,T/2]$. The distance between these representatives is at most either their sum or $T$ minus that sum. If $y-x>r$, at least two of the three channels use the same sign to attain this minimum. For these channels some $z\in\{y-x,y+x\}$ is within $r$ of both $b=mT_i$ and $c=nT_j$. Since $z>r$, both multiples are positive. Their squares are distinct integers and $|b-c|\le2r$. Since $r<y-x$, both multiples are at most $z+r<2y\le2H$. Hence $r>0$ and $1\le |b^2-c^2|<8Hr$, contradicting $r\le2\varepsilon$ under the stated condition. Equality $16H\varepsilon=1$ is included.

The leading constant $1/16$ in the large-$H$ error tolerance is sharp for unrestricted heights. Take $M+N\sqrt2=(3+2\sqrt2)^k$ for $k\ge1$, put $s=(M+N\sqrt2)/2$, and choose $x=(s-\sqrt3)/2$, $y=(s+\sqrt3)/2$, $H=y$. Their separation stays $\sqrt3$. Their readings in the third channel agree because the two heights differ by exactly one of its periods. In each of the other two channels the sum $s$ is within $1/[2(M+N\sqrt2)]$ of a period multiple, since $M^2-2N^2=1$. It follows that $\limsup Hr\le1/8$. For this separated pair $r<y-x$ for large $k$, so $1<8Hr$ gives $Hr\to1/8$. The coordinatewise midpoint of the two triples fits both at error $r/2$, with $H r/2\to1/16$. The uniform bound applies to every zeta height in $[0,H]$. Sharpness here concerns arbitrary real inputs to the detector.

### Can two prime gains detect whether the channels shared one zero? {#ou-folded-prime-channel-covariance}

`MODEL` Set the periods of the [folded-height readout](#ou-corner-folded-height-gains) to $T_p=2\pi/\log p$ for distinct primes. A channel returns $f_{T_p}(X)$, and hence gives $C_{p,k}=\cos(k X\log p)$ at every positive integer harmonic $k$. Reflection and adding whole periods preserve this cosine. The periods for $2,3,5$ are pairwise incommensurable by unique factorization. For this experiment choose $X$ uniformly among positive zero ordinates through $H$, counting multiplicities. Reusing the same draw across channels and redrawing independently give identical marginal distributions.

`ARGUED` Let $N(H)$ be the number of occurrences and $b_H=H/(2\pi N(H))\sim1/\log H$. The book’s [classical critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) and the [fixed-frequency Landau formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) give, for fixed $p,k$,
$$
\mathbb E C_{p,k}=-b_H(\log p)p^{-k/2}+O_{p,k}(H^{-1}).
$$
Indeed the sum of cosines at fixed nonzero lag $v$ has linear term $-H\Lambda(e^{|v|})/(2\pi e^{|v|/2})$ and error $O_v(\log(2+H))$. Here $v=k\log p$. Dividing by $N(H)$ gives the displayed estimate.

For distinct $p,q$ and fixed positive $k,\ell$, the product of the two cosines from a shared draw is half the sum of cosines at $k\log p+\ell\log q$ and $k\log p-\ell\log q$. Neither frequency vanishes. Exponentiating the absolute value gives a number with nonzero valuations at both $p$ and $q$, so its prime-power weight vanishes. The shared raw product therefore has mean $O_{p,q,k,\ell}(H^{-1})$. Subtracting the product of the two marginals yields
$$
\operatorname{Cov}(C_{p,k},C_{q,\ell})
=-b_H^2(\log p)(\log q)p^{-k/2}q^{-\ell/2}
+O_{p,q,k,\ell}(H^{-1}).
$$
For independent draws the covariance is exactly zero. At $p=2,q=3,k=\ell=1$ the shared covariance divided by $b_H^2$ tends to $-(\log2)(\log3)/\sqrt6$.

Across $n$ independent records, estimate the covariance by the sample mean of the product minus the product of the two sample means. Each of the three sample means has fluctuations $O_{\Pr}(n^{-1/2})$, since the observations are bounded by one in absolute value. The same bound holds for the covariance estimate by the triangle inequality. Thus $n/(\log H)^4\to\infty$ suffices for the estimate divided by $b_H^2$ to converge in probability to its stated shared or independent limit. The acquisition rule and the choice of height window enter this statistical test.

**Calibrating an axial readout with partial sharing (synthetic example, `MODEL / ARGUED / CERT`).** For a calibration example, take two endpoints related by a quarter turn about the same axis. Calibrate their signed axial coordinate to $2u_i-1$, where $u_i=Y/(Y+a+id)$ at setting $i=0,1,2$ and $Y=g^2+1/4$. For actual zeta zeros the frozen declaration `D5/S3/Zeros/GRH.riemannHypothesis` in [@thm-ou-ch03-imported-rh] gives the critical-line form $1/2+ig$. Use $g>0$ here. For a hand calculation, give the synthetic values $Y=1,2$ equal weight and take the known increment $d=1$. Generate the readings with base aperture $a=2$ and sharing probability $\kappa=1/2$. In a shared block, all three labeled bits use one draw of $Y$. Otherwise they use three independent draws from the same law. The block chooses its regime independently of the draws. Given the draws, the bits are independent with success probabilities $u_i$.

Let $R_i$ be the marginal success probability and $C_i$ the covariance of bit $0$ with bit $i$. Conditional on $Y$ in a shared block, the ordered event $01$ has probability $(1-u_0)u_i=a(u_0-u_i)/(id)$. Mixing the two regimes gives $C_i=\kappa[(1-R_0)R_i-(a/d)(R_0-R_i)/i]$. Here $(R_0,R_1,R_2)=(5/12,13/40,4/15)$ and $(C_1,C_2)=(1/320,1/360)$. The coefficient matrix for $\kappa,\kappa a/d$ has determinant $7/172800$, so the two equations uniquely recover $\kappa=1/2$ and $a=2$. If $Y$ takes only one value, the record law is the same for every sharing probability. Hold the three observed marginals fixed and impose $\kappa=1$ in the covariance equations. The first infers $a=179/88$ and the second $a=55/27$, so no single aperture fits both. Both endpoints give the same axial record law when they use the same preparation and sharing mechanism. [Derivation and exact check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306695560)

Why can two covariances calibrate the aperture and the sharing rate together? First take a finite height catalogue. Let $Z$ be an independent copy of $Y$ and put $H(y)=(y+a)(y+a+d)(y+a+2d)$.

::: {.theorem #thm-ou-three-aperture-determinant title="The three-aperture calibration determinant" lean="D5/S3/Estimation/ThreeApertureDeterminant.determinant_calibration"}
Let $a,d>0$ and let $Y$ have finitely many nonnegative height entries with nonnegative weights summing to one. Put $R_i=\mathbb E[Y/(Y+a+id)]$ for $i=0,1,2$ and $\Delta=(1-R_0)[R_2(R_0-R_1)-R_1(R_0-R_2)/2]$. Then
$$
\Delta=\frac{(1-R_0)d^2}{2}\,\mathbb E\!\left[\frac{YZ(Y-Z)^2}{H(Y)H(Z)}\right].
$$
The determinant is positive exactly when two distinct positive heights each have positive weight.
:::

::: proof
Exchanging $Y$ and $Z$ and averaging turns a difference of products into a square. Every summand is nonnegative. A positive contribution requires two different positive heights with positive weights. The full proof is checked by the Lean kernel.
:::

The same symmetrization applies to an arbitrary nonconstant strictly positive law. Put $f(y)=1/(y+a)$. Then $(u_0-u_i)/i=d f u_i$, and $u_1(y)/u_2(y)=1+d/(y+a+d)$ gives the squared difference above. Two independent draws differ with positive probability, so $\Delta>0$. For $\kappa>0$ the equations determine $\kappa$ and $\kappa a/d$, and their ratio fixes the aperture. At $\kappa=0$ these two equations identify only the zero sharing probability. [Determinant calculation and rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318021642)

Do all three pair tables always suffice? Actual zero heights give $Y=g^2+1/4>0$. In a synthetic calibration allowing $Y=0$, the integrand vanishes whenever the law has only one positive height. Suppose $\Pr(Y=y)=q=1-\Pr(Y=0)$ with $0<q<1$ and $y>0$. Then $R_i=h/(s+id)$, where $s=y+a=dR_1/(R_0-R_1)$ and $h=qy=sR_0$. With $B_i$ denoting bit $i$, put $A=\mathbb E[B_0B_1]/(R_0R_1)-1$ and $T=\mathbb E[B_0B_1B_2]/(R_0R_1R_2)-1$. Under sharing, the probability that $j$ specified bits are all one is $q^{1-j}$ times the product of their marginals. Hence $A=\kappa(q^{-1}-1)$ and $T=\kappa(q^{-2}-1)$. For $\kappa>0$ the three-bit record gives $q=A/(T-A)$, $y=h/q$, $a=s-y$ and $\kappa=Aq/(1-q)$. At $d=1$, for instance, the two models $(q,y,a,\kappa)=(1/2,2,2,1/3),(2/3,3/2,5/2,2/3)$ agree on every entry of all three pair tables. Their triple success probabilities are $1/60$ and $11/720$, respectively. [Reconstruction and full record tables](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318319271)

### Can three prime channels recover which zero draws were shared? {#ou-folded-prime-three-partitions}

`MODEL` Take three distinct primes $p_i$ and fixed positive integer harmonics $k_i$. Before each record, draw a partition of the three channels. Each block independently draws one positive zero ordinate uniformly through height $H$, counting multiplicity. All channels in that block use its draw $X$. Write $V_i=\cos(k_i X\log p_i)$, $Z_i=V_i-\mu_i$ with the calibrated marginal mean $\mu_i$, and $A_i=p_i^{-k_i/2}\log p_i$. This experiment reads all three channels in one record. The four-leg clock in Appendix G.5.2 recovers its partition law by varying a terminal phase. [Two-channel prime calibration](#ou-folded-prime-channel-covariance) · [Four-leg partition experiment](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Let $C_{ij}$ and $D$ be the exact centered pair and triple moments when all three channels share one draw. Put $b_H=H/(2\pi N(H))$. The single-channel means are $\mu_i=-b_H A_i+O(H^{-1})$. Every shared raw product on two or three distinct channels is $O(H^{-1})$. In the product-to-sum expansion each signed frequency has at least two nonzero prime valuations after exponentiation, so Landau's prime-power term vanishes. Centering therefore gives
$$
 C_{ij}=-b_H^2 A_i A_j+O(H^{-1}),\qquad D=-2b_H^3 A_1 A_2 A_3+O(H^{-1}) .
$$
Indeed the centered triple is the raw triple minus the three marginal-mean times raw-pair terms, plus $2\mu_1\mu_2\mu_3$. All four calibrations are nonzero for sufficiently large $H$.

For the unknown preparation set $r_{ij}=\mathbb E(Z_iZ_j)/C_{ij}$ and $t=\mathbb E(Z_1Z_2Z_3)/D$. A singleton block contributes its zero marginal mean to the conditional triple moment. Thus $t$ is exactly the probability that all three share one draw, and $r_{ij}$ is the probability that $i,j$ share a block. The probabilities of the three single-pair partitions are $r_{ij}-t$, and the probability of three singleton blocks is $1-\sum_{i<j}r_{ij}+2t$. These five probabilities are nonnegative exactly when $\max(0,(\sum_{i<j}r_{ij}-1)/2)\le t\le\min_{i<j}r_{ij}$. Choosing one pair uniformly gives all $r_{ij}=1/3$ and $t=0$. Sharing all draws with probability $1/3$ and using three independent draws otherwise gives the same pair statistics and $t=1/3$.

With known calibration and $n=n(H)\to\infty$ independent records, the empirical centered triple divided by $D$ estimates $t$ consistently exactly when $n b_H^6\to\infty$, equivalently $n/(\log H)^6\to\infty$. Each pair ratio similarly needs $n b_H^4\to\infty$. To see the sampling cost, use $\cos^2 x=(1+\cos 2x)/2$. For each partition the single active prime terms vanish in the limit and the mixed terms vanish by Landau within each block and independence across blocks. As $\mu_i\to0$, the triple product has limiting variance $1/8$ and each pair product has limiting variance $1/4$. The bounded independent observations in each row satisfy the central limit theorem as $H$ varies. Their sample means thus fluctuate on the scale $n^{-1/2}$, which must be small compared with the respective calibration. These thresholds apply to the moment-ratio estimators with known marginal means.

**How does the observation window reveal the order of shared heights?** `MODEL / ARGUED`　Compare returns along a direct path and a right-corner path. The direct return is the identity. Each gate on the broken path acts on one spin by $\cos\theta+v\sin\theta$, with $\theta=\arctan(\gamma^{-2})$. Choose the first signed coordinate axis $v$ uniformly from six axes. At each subsequent step choose uniformly from the five axes other than the negative of the preceding one. Heights are independent of axes. Each consecutive block draws one independent height for all its gates. Prepare a two-spin singlet and retain only the terminal singlet outcome. For any angle sequence, reversing an allowed axis word and negating every axis takes the quaternion product to its inverse under the reversed angles. Its squared scalar part stays fixed. The detector thus gives identical probabilities under reversal. Through three gates, any two arrangements of the same block lengths coincide or are reversals.

At four gates the two-gate block can come last ($112$) or in the middle ($121$). Write $p$ for the singlet return probability on the broken path and $H=(4p-1)/3$. Giving each block equal chances of calibration heights $1,2$, summing over $6\cdot5^3$ allowed words and eight height assignments gives $H_{112}=H_{211}=808849/10440125$ and $H_{121}=942826/10440125$. [Reversal symmetry and four-gate example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7309140511)

Now draw each block's positive zero ordinate uniformly with multiplicity in $T<\gamma<2T$ and put $q=1-p$. The Riemann–von Mangoldt count makes $\gamma/T$ asymptotically uniform on $[1,2]$. Axes separated by $j$ steps have mean dot product $5^{-j}$. Each schedule has one adjacent pair sharing a height, so the full measurement gives $T^4q\to2291/1500$ for both. Expanding the squared scalar part to the next even order gives $T^8(q_{112}-q_{121})\to517/45000$. Keep the clocks and axes running but prepare the singlet just before gate three and detect it after gate four. The last two heights are then shared in $112$ and independent in $121$, giving limits $7/10$ and $41/60$ for $T^4q$, respectively.

Draw fresh independent axes and block heights for each trial. The affinity of two Bernoulli records is $F=\sqrt{qr}+\sqrt{(1-q)(1-r)}$. Rationalizing the square-root differences gives $1-F=\Theta(T^{-12})$ for the full word and $\Theta(T^{-4})$ for its last pair. The affinity over $N$ independent trials is $F^N$, and total variation lies between $1-F^N$ and $\sqrt{1-F^{2N}}$. To reach a fixed equal-prior error $0<\delta<1/2$, the two observation windows thus require $\Theta(T^{12})$ and $\Theta(T^4)$ trials, respectively. [Trial counts for the two observation windows](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7309201701)

### Did all three readings match one zero in the catalogue? {#ou-folded-prime-catalogue-membership}

`MODEL` Retain the three simultaneous cosine readings from the [prime-channel partition experiment](#ou-folded-prime-three-partitions). For each distinct positive zero height $x\le H$, store the triple $z(x)=(\cos(k_i x\log p_i))_{i=1}^3$ in $S_H$. A height of multiplicity $m$ has drawing probability $m/N(H)$. The instrument accepts a record if its three entries match one catalogue triple. Independent draws can give the same height. An accepted record certifies compatibility with a common draw.

`ARGUED` Let $t$ be the probability of three-way sharing and $s_H$ the largest atom among the three marginal cosine distributions. The exact acceptance probability $a_H$ satisfies
$$
t\le a_H\le t+(1-t)\min(1,2s_H).
$$
Every other partition has a singleton block. Condition on the two other readings. Each cosine has two signs of inverse phase modulo its period. For a fixed pair of signs, the two arithmetic progressions intersect in at most one real height because their periods have irrational ratio. Simultaneous sign reversal pairs the solutions $x,-x$, leaving at most two distinct positive candidates. The independent singleton matches their predicted cosine values with probability at most $2s_H$. For each marginal, Landau's formula makes every positive-order Chebyshev moment tend to zero. The limit is the atomless arcsine law on $[-1,1]$, so $s_H\to0$ by compactness. For $n$ independent records, the observed acceptance rate differs from $t$ by at most $2s_H+\sqrt{\log(2/\alpha)/(2n)}$ with probability at least $1-\alpha$ for $0<\alpha<1$. Hence $H,n\to\infty$ suffice without a prescribed relative growth rate for exact readings.

`CERT` For a finite catalogue let $g_H$ be the smallest positive separation between distinct values within any one coordinate. If each reading has absolute error at most $\delta$, accept when some catalogue triple lies within $\delta$ in every coordinate. For $2\delta<g_H$ this gives exactly the noiseless decisions, since any matched coordinate differs from its true value by at most $2\delta$. At $H=44$ there are eight positive zeros. With $p_i=2,3,5$ and $k_i=1$, evaluating their cosine coordinates with $192$-bit intervals gives minimum gaps in $(0.04931,0.04932)$, $(0.01066,0.01067)$ and $(0.02292,0.02293)$ respectively. All eight values are distinct in every channel. At $\delta=0.005$ the three-sharing, single-pair and all-independent acceptance probabilities are exactly $1,1/8,1/64$, since the independent block labels must coincide.

`ARGUED` At any fixed finite grid resolution, the actual catalogue eventually meets every box with positive side lengths in $[-1,1]^3$. Indeed the shared-draw catalogue law converges to the product of three arcsine laws. Products of Chebyshev polynomials reduce to the fixed-frequency cosine sums above. Each nonconstant product has expectation tending to zero, by the prime valuations of its active frequencies and Landau's estimate. Polynomial approximation gives weak convergence. Every grid box has positive limiting mass and boundary of measure zero. Thus checking only whether a recorded box contains a catalogue triple eventually accepts every record. Taking cells of diameter smaller than a fixed tolerance also shows that, eventually, every noiseless reading in the cube lies within that tolerance of an actual catalogue triple. The cell frequencies may still differ at finite $H$. The finite-catalogue error margin and the growing-height limit concern different resolutions.

### Squared projections of two orthogonal rotations {#ou-cayley-squared-orthogonal-projections}

`ARGUED` Use the fixed-axis sampling model of the four-phase example. Write $\delta\mathbb E$ for shared minus independent. For a unit vector $w$, set $Q_w=ww^{\mathsf T}-I/3$. [The four-phase example](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-four-phase-squared-probe)

$$
(n^{\mathsf T}Rv)^2=\frac13+\operatorname{tr}(Q_n RQ_vR^{\mathsf T}).
$$

A real symmetric $3\times3$ matrix has six coordinates, and the zero-trace constraint leaves five dimensions. The $Q_{e_i}$ span the diagonal part of this space. Subtracting $(Q_{e_i}+Q_{e_j})/2$ from $Q_{(e_i+e_j)/\sqrt2}$ gives each off-diagonal direction. Thus every squared gap vanishes exactly when the operator $B(U)=\delta\mathbb E[RUR^{\mathsf T}]$ vanishes on this space.

Use the Hilbert–Schmidt inner product $\langle A,B\rangle=\operatorname{tr}(A^*B)$ on the complexified space. Set $u_x=(e_y-i e_z)/\sqrt2$ and $u_y=(e_z-i e_x)/\sqrt2$. A rotation about axis $j$ through $\theta$ multiplies $u_j$ by $e^{i\theta}$, so the unit tensors

$$
E^j_2=u_j\otimes u_j,\qquad
E^j_1=\frac{e_j\otimes u_j+u_j\otimes e_j}{\sqrt2}
$$

acquire factors $e^{2i\theta}$ and $e^{i\theta}$, respectively. Their conjugates give modes $-2,-1$, and normalizing $Q_{e_j}$ gives mode zero. The first arm acts on $E^x_\ell$ and the second acts on the component along $E^y_k$. This gives

$$
\langle E^y_k,B(E^x_\ell)\rangle
=\langle E^y_k,E^x_\ell\rangle
\bigl[m(kb+\ell a)-m(kb)m(\ell a)\bigr].
$$

Matching marginals make the bracket zero whenever either index is zero. For $|k|,|\ell|\in\{1,2\}$, expanding with $\langle u\otimes v,p\otimes q\rangle=\langle u,p\rangle\langle v,q\rangle$ gives

$$
\bigl|\langle E^y_k,E^x_\ell\rangle\bigr|=
\begin{cases}
1/4,& |k|=|\ell|=2,\\
1/2,& \min(|k|,|\ell|)=1.
\end{cases}
$$

All sixteen overlaps are nonzero. Thus $B$ vanishes exactly when the sixteen mixed harmonic differences vanish individually. The matrix-element formula also covers zero gain or an almost surely constant angle modulo $2\pi$ in either arm, in which case all differences vanish. Agreement can also occur with two varying phases. Give equal weight to $X=2\pi j/15$ for $j=0,\ldots,14$ and take $(a,b)=(1,3)$. At integer frequencies $m(t)$ is nonzero only when $15\mid t$. Across the sixteen index pairs, $3k+\ell$ is nonzero with absolute value below $15$, as are the marginal frequencies $3k$ and $\ell$. All differences therefore vanish, and $m(a)=m(b)=0$ shows that both phases vary.

The overlap coefficients also bound propagation of errors in the complex harmonics. Suppose each required $m(t)$ is approximated by a number in the unit disk with absolute error at most $\epsilon$. Each $d_{k,\ell}$ then has error at most $3\epsilon$. The sum of the squared overlap magnitudes is $4/16+12/4=13/4$, so the operator estimate has Frobenius norm error at most $3\epsilon\sqrt{13/4}$. Since $\|Q_w\|_{\mathrm F}^2=2/3$, the estimated difference in mean squared projections for any unit probe pair has absolute error at most $\sqrt{13}\epsilon$.

On the short-arc interval in the main text, take an independent copy $X'$ of $X$. Twice the signed $xy$ gap is the expectation of $(\sin(bX)-\sin(bX'))(\sin(aX)-\sin(aX'))$. The product is nonnegative and is strictly positive whenever $X\ne X'$, which has positive probability for a nonconstant $X$.

Write $c_1,s_1$ for the cosine and sine of the first angle and $c_2,s_2$ for those of the second. For each pair the replay uses

$$
R=\begin{pmatrix}
c_2 & s_2s_1 & s_2c_1\\
0 & c_1 & -s_1\\
-s_2 & c_2s_1 & c_2c_1
\end{pmatrix}.
$$

The first-arm pairs $(c_1,s_1)$ in the four-phase example are $(1,0),(0,1),(-1,0),(0,-1)$ in order. The second arm has $s_2=0$ and the sequence $1,-1,1,-1$ for $c_2$. In the shared mean, rows separated by $\pi$ cancel terms involving $c_1,s_1$, and the remaining terms also average to zero. The product of the two arm means gives the independent mean and is the zero matrix. The probe in the table gives $50n^{\mathsf T}Rv=(18+32c_2)c_1+24(c_2-1)s_1$. For the radial probe, $n^{\mathsf T}Rv=c_1c_2$. Using $\cos^2\theta=(1+\cos2\theta)/2$ cancels the single-arm terms. The difference in mean squared radial projections is $\tfrac14\operatorname{Cov}(\cos(2aX),\cos(2bX))$, one quarter of the signed $zz$ gap at doubled real gains under the same law of $X$.

The radial directions can also be rotated by fixed offsets. Take $v_\phi=R_x(-\phi)e_z$ and $n_\psi=R_y(\psi)e_z$, with $\phi,\psi\in\{0,\pi/4\}$. The signed projection is $\cos(aX_1-\phi)\cos(bX_2-\psi)$. Write $S_{ij}$ for the difference in mean squared projections at $\phi=i\pi/4$ and $\psi=j\pi/4$, where $i,j\in\{0,1\}$. At doubled angles the offset $0$ selects a cosine and the offset $\pi/4$ selects a sine. This gives

$$
d_{2,2}=4\bigl[(S_{00}-S_{11})+i(S_{01}+S_{10})\bigr].
$$

Use the four-factor acceptance law with the center label erased. Set $X=\gamma$ with its sign retained and take equal gains $a=b=\omega/2$. For this same normalized law the bounds $|m(\omega)|<1.14\times10^{-9}$ and $|m(2\omega)|>0.00867$ give $|d_{2,2}|>0.00866$. By the identity, the largest absolute difference among the four preset probes is at least $|d_{2,2}|/(8\sqrt2)$.

For the unshifted radial probe, write $r_j=\operatorname{Re}m(j\omega)$. Both doubled-angle responses are $\cos(\omega X)$, so the shared-minus-independent gap is

$$
S_{00}=\frac14\operatorname{Var}(\cos(\omega X))
=\frac{1+r_2-2r_1^2}{8}.
$$

The bounds $|m(\omega)|<1.14\times10^{-9}$ and $|m(2\omega)|\le0.00869$ give $0.12391374<S_{00}<0.1260863$. For the same normalized law, the chapter gives $0.74799<L<0.74801$ for the orthogonal-loop mean $L=(3-4r_1+r_2)/4$. Substituting into $S_{00}=L/2-1/4+r_1/2-r_1^2/4$ gives $0.1239949994<S_{00}<0.1240050006$.

The Fourier support at frequency zero, which supplies the acceptance normalization, excludes $\log 2$, as does the support at $\omega$. Omitting just the $\log 2$ term from the explicit formula with the denominator held fixed changes only $r_2$. The full $S_{00}$ minus the value with that term omitted is half the prime-2 contribution to $L$, between $-0.001005$ and $-0.000995$. The radial interval uses only real parts. Other offsets can involve imaginary parts. Independent enclosures from the finite zero sum and the prime-power formula, each of width at most $10^{-5}$ for both components of $d_{2,2}$, still require rigorous bounds on the pole, gamma, and truncation errors with the same normalization. [Four-factor acceptance and orthogonal-loop bounds](ch03-s04-s04-prime-frequency-clock-filters.md)

Reverse the rotations while keeping each record's two angles fixed. With $J=\operatorname{diag}(-1,-1,1)$, we have $J R_x^{\mathsf T}J=R_x$ and $J R_y^{\mathsf T}J=R_y$ at every angle. The reversed rotation is therefore $JR^{\mathsf T}J$. Its difference in mean squared projections for $n,v$ equals the forward difference for analyzer $Jv$ and source $Jn$. Agreement across the full family of probes is invariant under reversal. The difference for a fixed probe can change.

For example, give $X=\pm1$ equal weights, use gain $\delta=\arctan(3/4)$ on both arms, and fix source $e_y$. Write $\sigma_1,\sigma_2$ for the two signs. The forward output is $(9\sigma_1\sigma_2/25,4/5,12\sigma_1/25)$, and the reversed output is $(0,4/5,3\sigma_1/5)$. Along $n=(e_x+e_y)/\sqrt2$, the forward mean squared projections are $841/1250$ under sharing and $481/1250$ under independent redraws, with difference $36/125$. The reversed output depends only on the first-arm marginal and both means along this direction are $8/25$.

If implementation is restricted to Hurwitz conjugations in a fixed Hopf frame, a trace obstruction rules out these pairs of phases on each arm. The three-dimensional conjugations from the twenty-four Hurwitz units are the identity, coordinate half-turns and one-third turns about body diagonals, with traces $3,-1,0$. The two branches on each arm differ by $2\delta$, so their relative matrix has trace $1+2\cos(2\delta)=39/25$. Common pre- and post-rotations of an arm only conjugate the relative matrix and preserve its trace. [Bilateral Hurwitz gate words](https://github.com/the-omega-institute/trureturing-books/blob/b854253540b163efc0aa7c016d10143e58cc9bcb/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

**A finite-window bound attained on two points.** Let $p_i>0$ be the probability of $x_i$ in a finite window and put $f_{ij}=(n^{\mathsf T}R_y(bx_j)R_x(ax_i)v)^2$. The shared-minus-independent gap is

$$
\delta\mathbb E[(n^{\mathsf T}Rv)^2]=\sum_{i<j}p_i p_j(f_{ii}+f_{jj}-f_{ij}-f_{ji}).
$$

Since $f_{ij}\in[0,1]$, the absolute gap is at most $1-\sum_i p_i^2$. Every positive-weight window on two points $x_1<x_2$ can attain this bound. Choose $a=\pi/[2(x_2-x_1)]$, $b=2a$, $u=(0,1,1)/\sqrt2$, $v=R_x(-ax_1)u$ and $n=R_y(bx_1)u$. After canceling the first phase offsets, the signed readings have rows $(1,0)$ and $(0,-1)$. The mean squared projection is $1$ under sharing and $p_1^2+p_2^2$ under independent redraws. The signed means for this probe both equal $p_1-p_2$.

**Projective readout of half-turns.** Give the two phases equal weight and conjugate first by the rational unit quaternion $1$ or $i$, then by $1$ or $j$. With source $v=e_z$, the pairs $(1,1),(1,j),(i,1),(i,j)$ give $e_z,-e_z,-e_z,e_z$, respectively. Sharing selects the first and last pairs, while independent redraws weight all four equally. The signed $z$ component therefore has mean $1$ under sharing and $0$ under independent redraws. The pure imaginary quaternions $k,-k$ represent the two directed Hopf outputs. The nonzero integer factors $1,-1$ give $1k=(-1)(-k)$, so the outputs define the same line under $\operatorname{RayEquiv}$. For this source, any fixed analyzer $n$ gives the same squared projection $(n^{\mathsf T}e_z)^2$ for all four pairs. [Signed integer ray equivalence in OMEGA MATH](https://github.com/the-omega-institute/trureturing-books/blob/b854253540b163efc0aa7c016d10143e58cc9bcb/books/omega-math/en/ch03-canonical-ternion-manifold.md#thm-ch03-quaternion-norm-and-heap-laws)

In a second setting, change both the source and the analyzer to $v=n=(e_x+e_y)/\sqrt2$. In the same pair order, the outputs are $v,w,-w,-v$, where $w=(-e_x+e_y)/\sqrt2$ is orthogonal to $v$. The signed projections are $1,0,0,-1$, so the mean squared projections are $1$ under sharing and $1/2$ under independent redraws.

### What can independent gain scans recover about two zero labels? {#ou-cayley-joint-magnitude-scan}

`MODEL` In the native right-corner order test, suppose the apparatus can multiply each loop's calibrated angle by its own known gain while preserving its axis, and can reuse the same pair of signed ordinates $(\Gamma_1,\Gamma_2)$ for both orders. The mean lift deficit has geometric coefficient $u/2$, where $u=1-a^4>0$. Divide by $u/2$ to obtain the normalized reading. With effective angle scales $h,k$ this gives $B(h,k)=\mathbb E[X_h(\Gamma_1)X_k(\Gamma_2)]$, where $X_h(x)=1-\cos(hx)$. The single-channel calibrations give $D_j(h)=\mathbb E X_h(\Gamma_j)$. [Spectral order deficit](#ou-native-spectral-order-deficit) · [Order of two native right corners](appendix-a-native-gate-calibration-and-clocks.md#ou-native-right-corner-order)

`ARGUED` With both scales independently variable over all positive values, these observations determine the joint law of $(|\Gamma_1|,|\Gamma_2|)$. Indeed $1-D_1(h)-D_2(k)+B(h,k)=\mathbb E[\cos(h\Gamma_1)\cos(k\Gamma_2)]$. By even reflection and continuity this gives the characteristic function on the whole plane of the pair obtained by multiplying the two magnitudes by independent fair signs. Uniqueness of characteristic functions then recovers the law of the magnitudes by taking absolute values. Conversely, every such scan is a function of this magnitude law. Even with centered signed marginals, one fair sign shared across the two coordinates and two opposite fair signs give identical scans on the same positive magnitude pair.

For a known common support $0<g_1<\cdots<g_m$ of magnitudes with both marginal tables known, take $0<\tau<\pi/g_m$. Sample the mixed readings at $(h,k)=(j\tau,l\tau)$ for $1\le j,l<m$. The cosine table including its known marginal row and column is $C=VPV^\mathsf T$, where $P$ is the joint mass table and $V_{ji}=\cos(j\tau g_i)$ for $0\le j<m$. Chebyshev polynomials of degrees $0,\dots,m-1$ evaluated at the distinct $\cos(\tau g_i)$ form an invertible matrix. Thus $P=V^{-1}CV^{-\mathsf T}$. There are $(m-1)^2$ mixed readings. Fewer fixed scalar readings of this form leave a nonzero kernel on the space of perturbations of $P$ with zero row and column sums, which has dimension $(m-1)^2$. A sufficiently small perturbation of a strictly positive table in either direction preserves positivity.

`CERT` A diagonal scan can miss the direction of dependence at every gain. Condition the centered Poisson preparation of half-width $1/2$ on the first three positive magnitudes $g_i$ of the zeros. Normalize $p_i\propto(1/4+g_i^2)^{-1}$. Let $T_{12}=T_{23}=T_{31}=1$, put $-1$ at the reversed indices and zero on the diagonal. The two tables $pp^\mathsf T\pm\varepsilon T$ with $\varepsilon=\min_{i<j}(p_i p_j)/2$ are positive and have the same marginals. Fair signs preserve the centered single-channel laws. At $h=k$, antisymmetry gives $X_h^\mathsf T T X_h=0$, writing $X_h=(X_h(g_i))_i$. At $h=\pi/g_1$ and $k=\pi/g_2$, the plus-minus difference in normalized readings is $2\varepsilon X_h^\mathsf T T X_k\in(0.025230,0.025232)$ by $192$-bit interval evaluation of the three ordinates and their cosines. This experiment distinguishes which channel carries which magnitude even though it has no access to the signs.

**Sharing a magnitude at small equal gains.** `ARGUED` Suppose the two magnitudes have the same known law, and their joint law stays fixed as $h\downarrow0$. Write $D=D_1=D_2$. The common-magnitude reading is $J(h)=\mathbb E X_h(\Gamma_1)^2=2D(h)-D(2h)/2$. The identity $X_h^2=2X_h-X_{2h}/2$ and the equal marginals give the normalized deficit $\Delta(h)=J(h)-B(h,h)=\tfrac12\mathbb E\bigl[(\cos(h\Gamma_1)-\cos(h\Gamma_2))^2\bigr]$.

As the common gain tends to zero, $\lim_{h\downarrow0}\frac{\Delta(h)}{h^4}=\tfrac18\mathbb E\bigl[(\Gamma_1^2-\Gamma_2^2)^2\bigr]$. The cosine difference divided by $h^2$ tends pointwise to $(\Gamma_2^2-\Gamma_1^2)/2$. Its absolute value is at most $|\Gamma_1^2-\Gamma_2^2|/2$ at every gain, because $s\mapsto\cos(h\sqrt{s})$ on $s\ge0$ has derivative bounded in magnitude by $h^2/2$. Dominated convergence applies when the expectation on the right is finite. When it is infinite, Fatou's lemma gives divergence to $+\infty$.

For unequal marginal laws the same proof uses the calibrated gap $\Delta=D_1(h)+D_2(h)-[D_1(2h)+D_2(2h)]/4-B(h,h)$. If each of these five readings has absolute error at most $e(h)$, the gap error is at most $7e(h)/2$. Thus a measured gap with total absolute error $o(h^4)$ is $o(h^4)$ exactly when $|\Gamma_1|=|\Gamma_2|$ almost surely. The signs can still differ. Before division by $u/2$, the corresponding error scale for the mean lift deficit is $o(uh^4)$.

For the full centered Poisson preparation, choose two distinct positive magnitudes $a,b$ of masses $p_a,p_b$. Starting from the common-magnitude coupling, move mass $0<\varepsilon\le\min(p_a,p_b)$ from each of $(a,a),(b,b)$ to $(a,b),(b,a)$, respectively. Assigning fair signs restores the centered signed marginals. The exchange gives $\Delta(h)=\varepsilon(\cos(ha)-\cos(hb))^2$. Its fourth-order coefficient is $\varepsilon(a^2-b^2)^2/4$, positive but arbitrarily small. Both preparations therefore have the same leading reading $Ch\log(1/h)$, even though the exchanged preparation has unequal magnitudes with probability $2\varepsilon$. `CERT` Conditioning instead on the first two positive heights $g_1,g_2$ gives weights $p_i\propto(1/4+g_i^2)^{-1}$ at half-width $1/2$. With $\varepsilon=p_2/2$, the fourth-order coefficient lies in $(2282.77943,2282.77944)$ and $\Delta(10^{-4})/10^{-16}$ in $(2282.77699,2282.77700)$. [Spectral order deficit](#ou-native-spectral-order-deficit) · [Quartic limit and two-atom exchange](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7340926711)

**Mismatch probability at one fixed gain.** The book's pinned Riemann hypothesis theorem supplies the critical-line premise. `MODEL` Give both channels the full centered signed Poisson marginal of half-width $1/2$ on the zero ordinates, with arbitrary coupling. `CERT` At $h=1/540$ the phases of the first $512$ positive heights lie in the first quadrant, where cosine is strictly decreasing. The smallest cosine gap $m>0.00027255458546$ occurs between heights $4$ and $5$. Using the analytic full-spectrum normalization with multiplicity, the interval calculation gives $0.04896727687<\tau<0.04896727688$ for each channel's magnitude tail $\tau=\Pr(|\Gamma_i|>\gamma_{512})$. `ARGUED` If both magnitudes are among the first $512$ positive heights and differ, the squared cosine difference is at least $m^2$. By the half-square identity, this event has probability at most $2\Delta(h)/m^2$. The probability that either magnitude exceeds the cutoff is at most $2\tau$. Let $\widehat\Delta$ be the measured normalized deficit and $E$ a bound on its total absolute error including measurement and calibration uncertainty. If $\widehat\Delta+E\le10^{-11}$, then $\Pr(|\Gamma_1|\ne|\Gamma_2|)\le 2\tau+2(\widehat\Delta+E)/m^2<0.098204$. [Fixed-gain bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341554351) · [Interval calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/c194e86aaf7e10f6ee4ba2bd1e9bbef14ce5c41b/experiments/ch39-omega-research/replay/native-axis-order/equal-gain-magnitude-mismatch.py) · [Mismatch rate from randomized gains](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-random-gain-magnitude-mismatch)

### Can a single gain distinguish all zero ordinates? {#ou-cayley-full-spectrum-gain}

`ARGUED` Let $S$ contain the signed principal half-angles $\pm\arctan(1/(2\gamma))$ for all distinct positive zero ordinates $\gamma$, together with their unique accumulation point $0$. Including $0$ allows comparison with the limiting readings of arbitrarily high zeros. For $0<t<1$, the exact real reading $X+tY$ distinguishes every ordered pair in $S^2$ except at the following gains:

$$
\left\{\frac{x'-x}{y-y'}: x,x',y,y'\in S,\ y\ne y'\right\}\cap(0,1).
$$

The set is countable because equality of two distinct readings forces the indicated ratio. It is also dense. For positive half-angles $u,v$ set $t=u/v$. Both $(u,-v)$ and $(-u,v)$ then give $0$. For any target gain $t_0\in(0,1)$, choose zeros near heights $T$ and $T/t_0$ tending to infinity, with the ratio of each chosen ordinate to its target height tending to $1$. The Riemann–von Mangoldt counting asymptotic permits these choices. For every fixed $\delta>0$ there is a zero between $T$ and $(1+\delta)T$ for all sufficiently large $T$. Since $\arctan(1/(2\gamma))\sim1/(2\gamma)$, the ratio of the smaller to the larger half-angle approaches $t_0$. Every gain interval of positive width thus contains a gain with an actual collision.

Fix an exact gain outside this exceptional set. The reading of any specified ordered pair of nonzero half-angles has positive distance from all competing readings. The pair is isolated in the compact set $S^2$. Removing it leaves a compact set, whose image under the continuous injective reading map is compact and excludes the target reading. For finitely many specified pairs of nonzero labels one can take the minimum of their individual gaps. Across the full spectrum that margin falls to zero. Fix $X$ and take two distinct values of $Y$ simultaneously tending to zero. The labels here identify distinct signed ordinates. Multiplicity at the same ordinate is included in its weight.

`ARGUED` Which explicit gain keeps the ordered readings of the first two conjugate pairs distinguishable in the full spectrum? In the half-angle calibration above put $a_n=\arctan(1/(2\gamma_n))$, numbering positive ordinates in increasing order and assigning signed labels $\pm a_n$. Write $a=a_1,\ b=a_2,\ d=b-a_3$. For $0.060\le g\le0.061$ the least angular distance from any of the $16$ targets $X+gY$, with $X,Y\in\{\pm a,\pm b\}$, to a different ordered label pair anywhere in the spectrum is

$$
D(g)=\min\{gd,\ d-g(a+b)\}.
$$

All phase differences have magnitude below $\pi$. With the first label fixed, the smallest second-slot gap occurs between $b,a_3$. If the first label changes, simultaneous sign reversal lets us take its target value positive. Apart from $b\to a_3$, the first slot changes by at least $\min(a-b,b-a_4)$. The second slot can compensate by at most $2ga$, leaving more than $0.003$. For $b\to a_3$, moving the second slot from $-a$ to $a$ leaves an absolute difference $2ga-d>0.00045$. All other changes can compensate by at most $g(a+b)$, attained by $(b,-a)$ and $(a_3,b)$. Keeping the first slot at $a$ and moving the second slot from $b$ to $a_3$ attains $gd$.

`CERT` Enclose the first four tabulated ordinates $14.134725142,21.022039639,25.010857580,30.424876126$ with half-width $0.000000003$ and apply the alternating arctangent series at each endpoint. For $g=0.0602476$ this gives $D(g)>0.0002284241$ radians. Angular error below $0.00011421205$ therefore permits nearest-signature identification of all $16$ targets against the full spectrum. Labels distinguish signed ordinate values. [Tabulated zero heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

Within the stated gain interval the greatest margin occurs at $g=d/(a+b+d)$. The finite-label setting $g=1/2$ has a different limit. Target $(X,-X)$ reads $X/2$, and the readings of $(a_n,X)$ tend to the same value as $n$ increases. These four targets have zero isolation margin in the full spectrum.
