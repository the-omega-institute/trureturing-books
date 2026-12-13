# Continuous calibration of the delayed Hopf readout

Use the [delayed sign and drift model](appendix-h-randomized-hopf-readout.md#ou-hopf-delayed-sign), including its clock, interval tests and polygonal path.

## Exact cost of continuous calibration {#ou-hopf-contact}

The full-range infimum is attained. Write
$$
W=\frac{3-(s+c(a+b))^2}{4},\qquad X=\frac{1-c^2a-s^2b-scab}{2}.
$$
For $s\in I=[0.51,0.52]$ take the unique $b=b(s)\in(0.56,0.59)$ with $X=W$. Put
$$
V=\sqrt W,\qquad T=\arcsin(sb)-\arcsin V,\qquad D(s)=P(T)-V .
$$
The exact answer is $D(s_*)$ where $D'(s_*)=0$ uniquely in $I$. In particular
$$
0.5128372512631757<s_*<0.5128372512631759,\qquad
0.0161212721421767<D(s_*)<0.0161212721421769 .
$$

**Necessity.** Keep the preceding budget $0.01613$. Initially $s<0.51$ and by $r=0.82$ one needs $s>0.52$. On this portion every visit to $I$ requires $0.724<r<0.73028$ and $0.56<b<0.59$. The interval details below also give $X_b>0$, $(\sqrt W)_b<-0.45$ there. Thus at fixed $s$ the smaller vector bound is largest at contact. At $s_*$ an earlier visit loses strictly more because $P$ decreases.

For a later visit put $d=D(s_*)$ and $p=P-d$. Keeping the loss at most $d$ requires
$$
b\ge B_d(r)=\sin(\theta+\arcsin p)/s_* .
$$
At contact this is equality. Throughout the indicated clock interval $U'>1$, $|P'|<0.68$ with derivatives in $r$. Since $0<p<P$ and $P'<0$, the derivative of $\theta+\arcsin p$ is at least $U'/\sqrt{1-U^2}>1$. Its cosine exceeds $0.9$ since $U\le0.6\cdot0.56$. Thus $B_d'>0.9/0.52$. Until the required coordinate leaves the strip, $\sqrt{W(s_*,B_d)}$ decreases faster than $p$ because $0.45\cdot0.9/0.52>0.68$. Increasing $b$ further only hurts. Therefore the visit is forced at exactly $T(s_*)$ with both vector tests and the scalar test tight.

**Attainment.** Follow the preceding polygonal path up to the knot with $s=0.51$ and from the knot with $s=0.52$ onwards, replacing both knots by their exact contact triples $(r(T),s,b(s))$. These outer interpolations cost at most $0.01612$. Between them follow the contact curve with increasing clock $T$. The aligned test is slack and the achieved radius is $V$. Strict concavity of $D$ now gives the matching bound.

**Interval details.** Use the preceding Arb tests. Extend the initial exclusion down to $0.51$. Bisect the longest side in $(r,s,b)$ order on the same grid with $s\in I$. Exclude the two exterior clock intervals within $[0.605,0.82]$ using $b\in[0,0.708]$, then the two exterior coordinate intervals within the remaining clock strip. The node counts are $3529,6879,171,225$. Check the two partial derivative signs and bounds on squares of side $0.001$.

Subdivide $I$ into 5000 equal pieces. Bracket the endpoint roots by up to 75 bisections, retaining the current bracket on an undecided sign. For the clock inversion solve
$$
-G(r,\sin(T+\arcsin\rho_r)/s_r)=0 .
$$
This uses the increasing intermediate clock branch. The substituted coordinate stays in $(0.48,0.56)$ across the clock strip. For $F=X-W$ check opposite signs at the two coordinate boundaries and $F_s>0$ on each endpoint root hull. Hence the roots decrease and stay inside that hull by testing its two boundary values. Check $2sc<1-2W$ and $T'>0$ there, then use the endpoint clock hull. In both implicit equations recover Taylor coefficients of orders one and two by setting the unknown coefficient to zero and dividing the negative residual coefficient by the positive partial derivative in the unknown. This gives $D''<0$ throughout and opposite derivative signs at $0.512,0.513$. Bisect for the stated enclosure. The outer interpolations use the preceding sufficient tests on the unit segment parameter, closing in 2397 nodes.

## Forced angular speed and a local constant-speed arc {#ou-hopf-contact-speed}

Measure rotation length by principal angle and use drift angle as the independent variable. Every continuous minimax selection is differentiable at the compulsory contact, with angular speed
$$
3.1645046672786<\nu<3.1645046672788 .
$$
Some global minimax selections have exactly this constant speed on an open interval about contact.

Indeed in the fixed local sign and order chart take $q=(\arcsin s,\arcsin b)$. The earlier relative trace formula gives the Euclidean infinitesimal metric in these coordinates. Write $h=\theta-T(s_*)$ and expand the contact path as $q_c=q_0+vh+wh^2+O(h^3)$. Then $\nu=|v|$. Relative to the target $P-D(s_*)$ the three radii
$$
\sqrt W,\quad\sqrt X,\quad\sin(\arcsin(sb)-\theta)
$$
have identical slack along this path, equal to $kh^2+O(h^3)$ with $k=-D''(s_*)/(2T'(s_*)^2)\in(14.58057,14.58058)$. The replay differentiates in $s$ and divides first derivatives by $T'$, giving $w=(q_c''-vT'')/(2T'^2)$ with primes here taken in $s$.

Let $g_i$ be their coordinate gradients at contact in this order. All three cyclic determinants are strictly negative by interval evaluation. Thus $\min_i g_i\cdot e\le-\eta |e|$ for some $\eta>0$, since the gradients positively span the plane. For any optimal selection put $e=q-q_c$. Feasibility and Taylor expansion give $\eta|e|\le O(h^2)+O((|h|+|e|)|e|)$. Continuity yields $e=O(h^2)$, proving the forced derivative without assuming smooth motion.

For the converse consider the triangle $g_i\cdot z\ge-k$. At its vertices from successive cyclic pairs the replay encloses $v\cdot(w+z)/\nu$ in $(268,269),(192,193),(-76,-75)$ respectively. Choose an interior point making this projection zero. With $J$ the positive quarter turn, take $\lambda Jv=2(w+z)$ and integrate velocity $\exp(\lambda hJ)v$ from $q_0$. This arc has constant speed and differs from the contact path by $zh^2+O(h^3)$. Multiplying the difference by a smooth cutoff supported near zero and equal to one closer in preserves feasibility. Indeed the whole segment from zero to $z$ lies strictly inside the triangle, giving uniform positive quadratic slack away from contact. The aligned constraint stays strict. This proves local attainment within a global minimax path.

## Constant angular speed on the entire interval {#ou-hopf-global-speed}

The sharp speed cap for continuous minimax calibrations (measured by the Lipschitz constant in principal angle) is $\nu$. In fact a real analytic minimax path exists with constant angular speed $\nu$ on $[0,\pi/6]$. The independent variable is the drift budget. This statement imposes no prescribed end frames or acceleration bound.

The contact derivative proves necessity. To prove sufficiency use the angular chart above and put
$$
C(h)=q_0+\frac{\sin(10h)}{10}v+\frac{1-\cos(10h)}{10}Jv,\qquad \tau=T(s_*).
$$
Use $C(h)$ on $-0.04\le h\le0.03$. In $(\theta,q_1,q_2)$ interpolate linearly through the following two lists on its left and right respectively:
$$
(0,.34,.78),\quad(.08,.4,.77),\quad(\tau-.04,C(-.04)),
$$
$$
(\tau+.03,C(.03)),\quad(.23,.659,.62),\quad(.28,.68,.67),\quad
(.34,.695,.73),\quad(.4,.707,.78),\quad(.5,.77,.781),\quad(\pi/6,.77,.781).
$$
All linear pieces have speed strictly below $\nu$. The arc has speed $\nu$. Except at contact the achieved radius strictly exceeds $P-D(s_*)$.

Here are the interval checks for this last assertion. On $0.727\le r\le0.729$ the three radius slacks vanish to first order at contact because the arc matches the contact path in value and derivative. Their second derivatives in $r$ are positive on all 1000 equal subintervals. Use the same implicit coefficient rule for $G(r,b)=0$ on the intermediate branch, enclosing its increasing root by endpoint bisections. The aligned test is strict throughout. On $[0.605,0.727]$ and $[0.729,0.98]$ bisect on the earlier grid. Enclose angles by endpoint hulls and test every intersecting piece using the left optimal radius minus $D(s_*)$. Discard intervals with negative target. The two counts are 1257 and 1265 nodes. Beyond $0.98$ the target stays negative.

To replace a slower straight piece, divide it into small equal time cells. Prescribe common tangent directions at all joins, matching the arc at its ends. Each cell admits continuous velocity of norm $\nu$ with these endpoint directions and the prescribed average velocity. Indeed the average lies strictly inside a triangle of three velocities on the speed circle (rotate an equilateral triangle to point one vertex along the average). Reserve a small fraction of time for continuous turns from the initial velocity through the three vertices to the final velocity. Subtract the turn integral from the required displacement and divide by the remaining duration. The resulting average stays inside the triangle, so use its barycentric weights for the three dwell times. Integrating matches every cell endpoint and changes positions by at most twice the cell duration times $\nu$. Compact strict slack on the two outer portions therefore gives a continuously differentiable constant-speed minimizer.

Finally lift its continuous unit tangent to a real angle $\phi$. Near $\tau$ this angle is affine with slope $10$. Uniformly approximate the continuous quotient $(\phi(\theta)-\phi(\tau))/(\theta-\tau)$ by a polynomial, defining the quotient by continuity at contact. Rebuild the angle from the polynomial and integrate the corresponding velocity of norm $\nu$ starting at $q_0$ at $\tau$. For uniform approximation error $\epsilon$ the position error is at most $\nu\epsilon h^2/2$. The three smooth slacks near contact dominate a positive multiple of $h^2$ by the convexity checks and the regular clock. Their spatial derivatives are bounded. Elsewhere compact strict slack suffices. Hence sufficiently accurate approximation gives the claimed analytic minimizer.

## Turning at and beyond contact {#ou-hopf-contact-turn}

Let $\phi$ now denote the tangent angle of an analytic constant-speed minimizer in the sorted angular chart. The exact range of $\phi'(\tau)$ is the closed interval $[L_3,L_1]$ where
$$
L_i=2(g_i\cdot w-k)/(g_i\cdot Jv),\qquad
5.13321709211<L_3<5.13321709212,\qquad
18.18385425772<L_1<18.18385425774.
$$
Indeed the quadratic coefficients are $k+g_i\cdot(\phi'(\tau)Jv/2-w)$. The denominators have signs $-,+,+$ and $L_2<L_3$.

For any interior rate take a local circular arc of that rate. At an endpoint let $f(q,h)$ be the one slack with zero quadratic coefficient. Prescribe $f=h^4$ by solving
$$
f_h+\nabla_q f\cdot\nu(\cos\phi,\sin\phi)=4h^3
$$
for the angle near the initial tangent. The angular partial is $g_i\cdot Jv\ne0$. The resulting analytic velocity field has a local analytic trajectory through contact. Its rate is the chosen endpoint by the quadratic equation, and the other two slacks have strictly positive quadratic coefficients.

To extend this germ, interpolate its angle toward the earlier rate-ten arc with a continuous weight $\chi\in[0,1]$ on the latter, zero near zero and one for $|h|\ge\delta$. Integrate from contact. For small $h$ each quadratic coefficient is interpolated with weight
$$
2h^{-2}\int_0^h u\chi(u)\,du
$$
up to uniform $O(|h|)$ error in the coefficient. For the exceptional endpoint slack the change from the germ is
$$
\big((10-L_i)g_i\cdot Jv+O(|h|)\big)\int_0^h u\chi(u)\,du\ge0 .
$$
Indeed the velocity difference is $\chi(u)((10-L_i)uJv+O(u^2))$, and the gradient along the position segment is $g_i+O(|h|)$. Thus the local estimates hold on a fixed neighborhood independently of the cutoff scale. Elsewhere the displacement from the previous constant-speed minimizer is $O(\delta^2)$, absorbed by compact strict slack. In the polynomial approximation subtract the angle's cubic Taylor polynomial and divide by $h^4$ before approximating. This preserves the turning rate and incurs position error $O(\epsilon |h|^5)$, sufficient even for the exceptional slack.

**Global obstruction.** Before the clock reaches $r=0.78$, somewhere after contact one must have $|\phi'|>42$. Write $d$ for the time from contact to this clock and $p=\rho_{0.78}-D(s_*)$. Throughout this segment $s\ge s_*$ by the forced crossing and the later requirement at $0.82$, while alignment gives $s<0.64$. At $b=1/\sqrt2$ the sum $s+\sqrt2c$ exceeds $\sqrt{3-4p^2}$ by concavity and endpoint substitution. Thus no sorting exchange occurs. At the final clock the angular displacement from $q_0$ is less than $0.148$. The replay bisects the longest side of $[0.51,0.708]\times[0,0.708]$ in $(s,b)$, discarding violations of the four radius tests or boxes inside this open disk, closing in 1827 nodes. But under the proposed cap projection on the midpoint tangent gives displacement at least
$$
2\nu\sin(42d/2)/42>0.148
$$
since $42d/2<\pi$. This contradiction also forces intrinsic acceleration above $42\nu$ somewhere on that segment.

## Three times force faster turning {#ou-hopf-three-clocks}

In fact $|\phi'|>54$ somewhere between the clocks $0.740$ and $0.770$. Take $K=54$ and use the three times $t_i$ corresponding to $r=0.740,0.751,0.770$ in the same chart. Under the cap, distances for pairs separated by time $d$ belong to
$$
[2\nu\sin(Kd/2)/K,\nu d]
$$
by midpoint projection. Each point is also within $\nu(t_i-\tau)$ of contact. The norm of the difference between the two successive mean velocities is at most
$$
2\nu(1-\cos A)/A,\qquad A=K(t_3-t_1)/2<\pi/2 .
$$
Indeed pair velocities at equal fractional distances $u\in[0,1]$ from the middle time on either side. Their angular difference is at most $2Au$, so integrate $2\nu\sin(Au)$.

These necessary conditions are inconsistent. Bisect a longest side of $[0.51,0.64]^3$ for the three $s$ coordinates on the previous grid, taking the first tie. For each interval $[l,h]$ and target $p=P(t_i)-D(s_*)$ bound $b$ below by $\sin(t_i+\arcsin p)/h$ and above by the larger of the two endpoint values
$$
(m-\sqrt{2-m^2})/2,\qquad m=(\sqrt{3-4p^2}-s)/c .
$$
This follows by concavity of the column sum in $s$ at fixed $b$. Check the radius, distance and mean velocity bounds by interval arithmetic. Additionally each pair's squared distance lower bound minus the squared first angular difference gives a lower bound on the squared second angular difference. Take the square root of its nonnegative part. For each of the six orders on the second angles check that each required gap fits between the outer interval endpoints, and that the sum of consecutive gaps fits between the extreme endpoints. Reject if all orders fail. The replay closes in 7185 nodes.

## An explicit upper bound for turning {#ou-hopf-turn-cap}

There exists an analytic constant-speed minimizer with $|\phi'|<5000$ throughout. For each of the eight straight segments above, write $L$ for duration and $m$ for speed divided by $\nu$. In chronological order use
$$
N=48,11,18,26,32,34,63,18,\qquad
\omega=2\pi N/((1-m)L)<5000 .
$$
Divide each segment into $N$ equal cells. At speed $\nu$ rotate the tangent once per cell at rate $\omega$, interrupting the turn to travel straight in the segment direction for $mL/N$ time. For zero displacement omit the interruption. Use the adjacent arc endpoint direction as the common starting tangent for every cell on that side. Each full turn contributes zero displacement, so every cell ends on schedule.

Within a cell the rotating part contributes displacement at most $2\nu/\omega$. During turns the straight reference moves at most $2\pi m\nu/\omega$, exactly balanced by the excess during the interruption. These two opposing accumulated differences along the segment therefore differ by at most this same amount. Thus the position deviation is bounded by
$$
E=(2+2\pi m)\nu/\omega .
$$
The replay enlarges each interpolated angular coordinate by $[-E,E]$, still strictly within the chart. It bisects $[0.605,0.98]$ as before for straight pieces only, closing in 221 nodes. For the sum test take the upper $b$ endpoint and use the mean value bound about the midpoint in $s$. For $X$ use both interval partial derivatives about the box center. Strict feasibility follows off contact.

Lift the piecewise linear tangent angle continuously and extend affinely at the ends. Convolve with a narrow even smooth probability kernel of compact support. This preserves the affine angle near contact and never increases its Lipschitz bound. Uniformly approximate the smoothed angle derivative by a polynomial, then integrate from the prescribed contact angle. The strict rate bound persists. Integrating velocities from contact changes positions near it by at most $\epsilon h^2\nu/2$ for derivative approximation error $\epsilon$. Away from it use compact strict slack, choosing the smoothing width and then the error sufficiently small. This establishes the analytic upper bound without a bound on higher derivatives.

## Direct integration of signed turns {#ou-hopf-signed-turns}

One can lower the strict upper bound to $476$. Keep the central arc. Replace the first knot after its right endpoint by $(.235,.662,.620)$ and replace all knots after $(.34,.695,.73)$ by $(.39,.713,.785)$ and $(.493,.772,.785)$. Use signed counts
$$
-4,\ 1,\ 2,\ -2,\ -3,\ -2,\ -6
$$
for the seven outer segments in chronological order. Divide into $|N|$ cells and use the signed rate $\omega=2\pi N/((1-m)L)$ with the same straight interruption. All $|\omega|<476$. Start each cell in the direction of the adjoining central arc endpoint on that side. For a nonzero chord turn in the indicated sense until the chord direction is first reached, travel straight for $mL/|N|$, then finish the turn. From $0.493$ to $\pi/6$ continue from the same tangent with signed rate $-475.99$, leaving the final position free.

For initial tangent angle $\alpha$ and elapsed time $u$ within a turning piece add the displacement
$$
\frac{\nu}{\omega}\big(\sin(\alpha+\omega u)-\sin\alpha,\ \cos\alpha-\cos(\alpha+\omega u)\big).
$$
This gives 61 outer pieces including straight interruptions. Bisect $[0.605,1]$ in the clock variable on the same grid. On every intersecting piece enclose the coordinates by the direct formula or constant velocity integration over the time hull. Check chart membership throughout and the strict four tests at the left target whenever nonnegative. The replay closes in 2833 nodes. The preceding smoothing and derivative approximation preserve the strict bound, giving $54\le K_*<476$ for the infimum of the global turning caps.
