# Periodic control of native route clocks

## The critical cap as a periodic control problem {#ou-rh-waist-critical-clock-periodic}

The [critical near-rest construction](appendix-a-native-rh-route-retiming.md#ou-rh-waist-critical-clock-near-rest) and a periodic control problem together give the full leading cap. With $h/v^3\to\rho>0$, clock budget $(\kappa+o(1))v^2h$, position error $h+o(h)$ and exact final clocks, the minimum of $T(V-v)/v^2$ tends to
$$
 \Lambda_*(\kappa)=\min\left\{\frac1{2A},\ \sqrt{\rho T}\,\frac{M(e)}{\sqrt e}\right\},
 \qquad e=\frac{2}{A\kappa T}.
$$
The function $M$ is defined below by a unit-width problem and is infinite at $e\ge1$. There is a unique transition with $0<e<1$ where the two entries agree.

### The unit-width problem

On $[0,\ell]$, for any length $\ell>0$, let $x,y\ge0$ be $1$-Lipschitz and vanish at the endpoints. Require $P'=x-y$, $P(0)=P(\ell)=0$ and $|P|\le1/2$. Take the closure of the possible pairs
$$
 (e,\mu)=\left(\ell^{-1}\int_0^\ell(x^2-y^2),\ \ell^{-1}\int_0^\ell x\right).
$$
Then $M(e)$ is the infimum of $\mu$ on the slice of that closed set at gain rate $e$. The closed set is convex by concatenating repetitions of two profiles in proportions of duration that approach the desired weights. An idle interval reduces both rates by the same factor. Hence $M(0)=0$, and $M$ is convex and continuous on $0<e<1$ once finiteness is established.

Repeating any centered cell removes the endpoint error in the strip estimate, so $M(e)\ge4e/3$. From $e=-\ell^{-1}\int P(x+y)'$ one has $e\le1$. With bounded mean $x+y$, the clipped-sum argument in the near-rest proof rules out $e\to1$. For that argument $|x-y|\le\sqrt2$ follows from the two ramps of slope at most two on either side of an excursion peak, each committing area at least $(x-y)^2/4$. Thus the bound on $P'$ is uniform even when the periods vary. Conversely the clipped positive triangle followed by a unit return triangle has gain rate $b/(b+2)\to1$ as its clipping height $b$ increases. To center these cycles, insert a $y$-only tent of area one half before a train of repetitions and the identical $x$-only tent afterwards. The train has the same limiting rates as the underlying cycles. Idle dilution gives strictly positive rates throughout $(0,1)$. It follows that $M(e)/\sqrt e$ increases strictly from zero to infinity. In fact $M(e)/e$ is nondecreasing by convexity and $M(e)>0$ for $e>0$.

### Reduction of physical routes to periodic controls

A candidate with limiting cap coefficient strictly below $1/(2A)$ has both physical speeds bounded below by $\gamma v$ for some $\gamma>0$, by the deficit ramp argument. Use the active half-interval $I$ from the opposite-latitude join. Its duration is $T/2+o(1)$ and its relative progress gain is $h+o(h)$. Write $p,q$ for unscaled single and double speed deficits. Let $w=\sqrt{2A\kappa v h}$ and
$$
 F(z)=\frac{f(V)-f(V-z)}{f'(V)},\qquad
 x=F(p)/w,\qquad y=F(q)/w.
$$
The transformed profiles are nonnegative and $1$-Lipschitz in time units $w/A$, since $0\le F'\le1$. The exact clock gives $P'=x-y$ for $P=AH/(f'(V)w^2)$, with $|P|\le1/2+o(1)$. Rescaling time and deficits by the same factor $1+o(1)$ can put this strip at width one.

The physical quadratic gain on $I$ is $(2+o(1))vh$, using its net progress and its $O(v^2h)$ endpoint clock change. The gain is unchanged to $o(v^4)$ by replacing $p,q$ with $F(p),F(q)$. To see this, write $P_{\rm ph}=H/f'(V)$ and $P_{\rm ph}'=a(p-q)$, with $a$ the secant slope of $F$ and $a$ bounded away from zero. The gain difference is
$$
 \int_I \big[(p+q)/a-F(p)-F(q)\big]P_{\rm ph}'.
$$
The bracket has endpoint size $O(v)$ and derivative bounded in absolute value by $O(A/v)(p+q)$. This uses $1-a=O((p+q)/v)$ and $|a'|=O(A/v)$. Its total variation is $O(v)$ by the mass bound, and $P_{\rm ph}=O(v^4)$, so integration by parts gives $O(v^5)$. The transformed gain per unit scaled time therefore tends to $e$. Because $F(p)\le p$, the transformed mean mass is at most $2\Lambda/(T\sqrt{2A\kappa\rho})+o(1)$.

The transformed interval of length $L\to\infty$ can be made periodic with $o(L)$ overhead. Trim within windows of length $L^{3/4}$ near the ends and select endpoints with $x+y=O(L^{1/4})$ by the mass bound, leaving a fixed positive buffer to the original endpoints. The trimmed gain is $o(L)$ by integration by parts against the bounded $P$, using $|(x+y)'|\le2$ and $\|x+y\|_\infty=O(\sqrt L)$. At a right cut with $d=x-y>0$, the original short continuation guarantees at least $d^2/4$ of space towards the upper strip edge. Reduce $d$ at slope $-2$ by taking $x'=-1$ and $y'=1$ until they agree. The displacement is $d^2/4$. For $d<0$, interchange the profiles and use the available room towards the lower edge. The sign-persistence bound makes $d$ uniformly bounded on the cut windows. Lower the equal profiles together to zero, and use a one-channel tent to move $P$ to zero. The left connector follows by time reversal and exchanging $x,y$. Connector duration is $O(1+x+y)$, added mass $O(1+(x+y)^2)$, and its gain is bounded by the same integration-by-parts estimate. All are $o(L)$. Thus each limiting pair belongs to the closed periodic set, which gives the second entry in the cap lower bound whenever it improves on the near-rest entry.

### Realizing a periodic control with exact physical clocks

Fix $\kappa'<\kappa$ with $2/(A\kappa'T)<1$, replace $\kappa$ by $\kappa'$ in $w$, and choose a bounded centered cell whose gain rate $e_c$ exceeds $2/(A\kappa'T)$. Repeat it in the incoming waist leg. For common amplitude $s\le1-\sqrt v$, apply $F^{-1}$ to $wsx$ and $wsy$ to obtain physical deficits. The derivatives of $F^{-1}$ on the cell inputs are $1+O(v)$, so the amplitude slack enforces the acceleration bound. Each cell has exactly zero net clock discrepancy, and its peak clock discrepancy is at most $s f'(V) w^2/(2A)$.

For a fixed amplitude and cell count, choose $V$ by the exact double length. The chosen root is unique and continuous near $v$, because $F^{-1}(z)=z+O(z^2/v)$ and $\partial_V F^{-1}(z)=O(z/v)$ uniformly for $z=O(w)$. The total double length has derivative $T+o(1)$ there. The inverse expansion
$$
 F^{-1}(z)=z+\frac{f''(V)}{2f'(V)}z^2+O(z^3/v^2)
$$
shows that a cell of scaled gain $G$ supplies net relative arclength $(1+O(v))s^2w^3G/(2Av)$. Choose the cell count just above the leading requirement by a vanishing relative margin larger than the expansion and amplitude errors. Then by continuity some common amplitude $s\to1$ gives the exact full lag $\Delta$. The physical cell time tends to $1/(A\kappa' e_c)<T/2$. The lag is monotone at cell boundaries and its within-cell excursions are $O(w^2/A)=o(h)$. After all cells the lag is exactly $\Delta$, preserving the sharp position bound through the joins. The clocks remain matched during the common cruise. The resulting cap coefficient tends to $2\sqrt{\rho/(2A\kappa')}\,\mu_c/e_c$. Approximate the infimum of $M$ by cells from the closed set and take $e_c\downarrow2/(A\kappa'T)$, then $\kappa'\uparrow\kappa$. Continuity of $M$ proves the required upper bound.

### Locating the transition

The finite-duration estimate gives $M(e)\ge j(2j+4/3)^2$ with $3j^2+(4/3)j=e$. A clipped triangle with $b=1/3$ and a flat-topped return of height $\eta$ has mass $16/9$, gain $4/3-\eta+\eta^3/3$ and duration $8/3+\eta^{-1}+\eta$. For small $e$ choose $\eta=3e/4+O(e^2)$ so the cell rate is $e$. The expansion of this upper bound agrees with the lower bound through order $e^2$:
$$
 M(e)=\frac43 e+\frac34 e^2+O(e^3).
$$
The transition value consequently satisfies $\kappa_c=128A\rho/9+9/(4AT)+O((AT\cdot A^2\rho T)^{-1})$ as $A^2\rho T\to\infty$. For the normalized example $A=T=\rho=1$, the transition satisfies $16.05<\kappa_c<16.49$. For the upper bound use $b=541/1000$ and a shared return height $c=47/500$. After the positive phase lower both deficits from $b$ to $c$, then ramp $x$ down to zero while $y=c$. Hold $y=c$ until the remaining return followed by the reverse ramps has area one. The return has squared loss $c+c^3/3$, total cycle duration $2(b+1)+c^{-1}-c$, and single mass $(b+1)^2$. Centering connectors and an idle interval give the witness. [Rational arithmetic](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-bracket.py) checks the numerical inequality at each end. At $2/e=16.05$ the lower bound $j(2j+4/3)^2$ exceeds $\sqrt e/2$. At $2/e=16.49$ the centered cell with idle time has mass rate below $\sqrt e/2$. The [clock replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-clock.py) takes $A=T=1$, $\kappa=16.49$ and $h=\Delta=v^3$. For $v=10^{-8},10^{-10},10^{-12}$ it proves with rational intervals and elementary estimates that repetitions of the centered cell give two speed profiles that meet the length, clock and acceleration constraints exactly, with $T(V-v)/v^2<1/2$. The six replay programs linked from this section through the small-parameter transition are described in the [replay note](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control.md).

### Sharper bounds for the transition {#ou-rh-waist-critical-clock-certified-bounds}

For $A=T=\rho=1$ the transition satisfies $16.41229<\kappa_c<16.4809$. The numerical inequalities at both endpoints are certified in [rational arithmetic](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-bounds.py). The lower bound uses a variable truncation height and the mass missed below a positive floor.

#### A floor and a superlevel truncation

Fix $B>0$ and $c>0$. On a centered cell, write $s=(x-c)_+$ and apply to $s$ the superlevel truncation from the [proof of the sharp strip inequality](appendix-a-native-rh-route-retiming.md#ou-rh-waist-acceleration-spatial-coefficient) with discarded component area threshold $B^2$ in place of one. Call the result $r_s$ and set $r=c+r_s$. For a cell of duration $\ell$, let $j=\ell^{-1}\int(s-r_s)$ and $k=\ell^{-1}\int(c-x)_+$. Let $d=\ell^{-1}\sum_J d_J$, where $d_J$ is the assigned level measure of a plateau in the truncation proof. Then
$$
 \mu\ge j+2B d+B^2d^2/j+c-k,\qquad
 k\le c(1-2j/B-2d),\qquad
 e\le (2B/3)j+2d+ck-(j-k)^2 .
$$
Use the convention $d=0$ when $j=0$. The mass charge follows because each assigned plateau removes area at least $B^2$ and has length at least $2B$. The same layer count gives $\int s\ge\ell(j+2Bd+B^2d^2/j)$. In the set $s>0$, every discarded component of area $a\le B^2$ occupies length at least $2\sqrt a\ge2a/B$. Outside those components, the variation of $r_s$ requires length at least $2\ell d$. The complementary set therefore supplies at most the stated bound on $k$. The two disjoint parts of $x-r$ give $\ell^{-1}\int(x-r)^2\le(2B/3)j+ck$. Since $\int(x-y)=0$, one has $\ell^{-1}\int(y-r)=j-k$. Keep its negative square in the integration-by-parts estimate and use Jensen's inequality. All endpoint contributions vanish on a centered cell. Polygonal approximation and an arbitrarily small strip rescaling extend the estimate to Lipschitz inputs.

For $\lambda,\eta>0$ and any $z,u$, use $d^2/j\ge 2zd-z^2j$ and $-(j-k)^2\le u^2-2u(j-k)$. Adding the mass and support inequalities gives $e\le \lambda(\mu-c)+\eta c+u^2$ when each of the three displayed coefficients is nonpositive.
$$
 2B/3-\lambda-2\eta c/B-2u+\lambda B^2 z^2,\quad
 2-2\lambda B-2\eta c-2\lambda B^2 z,\quad
 c+\lambda-\eta+2u .
$$
Indeed the three coefficients multiply $j,d,k$, all nonnegative. For the lower endpoint take $B=104463/100000$, $c=48548/10^6$, $z=39996/10^5$, $u=4367811/10^8$, $\lambda=[1-c(c+2u)]/[B+c+B^2z]$ and $\eta=c+\lambda+2u$. The resulting bound is strictly below $e=200000/1641229$ at every $\mu\le\sqrt e/2$. For the upper endpoint use the shared-height return from the periodic construction with $b=53583/10^5$ and $c=9465/10^5$. Its mass, gain and time are $m=(b+1)^2$, $G=2b+2/3-c-c^3/3$ and $L=2(b+1)-c+c^{-1}$. At $e=20000/164809$ one has $G/L>e$ and $4em^2<G^2$. Centering and idle dilution give strict improvement over the near-rest cap. The [replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-bounds.py) verifies all these numerical inequalities in exact fractions, and checks the three estimates above on five explicit cycles.

#### Finite-state certificates

For a height bound $R\ge1$, write $S_R(\lambda)$ for the supremum of the mean reward $x^2-y^2-\lambda x$ on centered cells with $0\le x,y\le R$. Sample with time step $\tau$ and round each coordinate of $(P,x,y)$ to a grid inside the strip and height box, with error at most $\delta$. Allow the directed edge $i\to j$ when
$$
 |\Delta x|,|\Delta y|\le\tau+2\delta,\qquad
 \left|\Delta P-\frac{\tau}{2}(d_i+d_j)\right|
       \le\frac{\tau^2}{2}+2\tau\delta+2\delta,\qquad d_i=x_i-y_i .
$$
For a unit-Lipschitz coordinate its trapezoid integral error is at most $\tau^2/4$, by the two endpoint slope envelopes. This gives the second condition for actual rounded paths. Use the exact mean reward of linear interpolation along the edge, plus $(4R+|\lambda|)(\tau/2+\delta)$, as weight. Each actual step is bounded above by this weight since either profile differs from its rounded endpoint interpolant by at most $\tau/2+\delta$. Periodically extend any actual cell before sampling. The maximum graph cycle mean $C_R$ bounds the mean reward of arbitrary long walks after removing a bounded simple remainder. Hence $C_R\ge S_R$. A rational potential $\pi_j-\pi_i\ge w_{ij}-C$ on every edge independently certifies the upper value $C$.

For the reverse estimate, linearly interpolate any repeated graph cycle on blocks of length $H$ with a buffer $R+1$ on each side. Rebuild the primitive by integrating $x-y$ from the first graph ordinate of the extended block. Its discrepancy from the piecewise-linear graph primitive is at most $(H+2R+2)\epsilon$, where $\epsilon=3\tau/2+4\delta+2\delta/\tau$. Scale both profiles and the reconstructed primitive by
$$
 \min\{(1+2\delta/\tau)^{-1},\ [1+2(H+2R+2)\epsilon]^{-1}\}.
$$
This restores unit slopes and unit width. The buffers guarantee braking room at the inner endpoints. The centered connectors then cost at most $3R+3$ total time and keep the same height bound. Their contribution and the change in averaging duration are bounded by $2(R^2+|\lambda|R)(3R+3)/H$. Scaling changes the mean reward by at most $(2R^2+|\lambda|R)$ times one minus the scaling factor. Including the graph weight allowance gives
$$
 C_R-S_R=O_{R,\lambda}\bigl(H^{-1}+\tau+\delta+H(\tau+\delta/\tau)\bigr).
$$
This estimate uses fixed-length blocks of a repeated cycle and is independent of the original cycle period. Taking $\delta=\tau^2$ and $H\asymp\tau^{-1/2}$ gives convergence.

To remove the height bound, any cell competitive with idle for $\lambda>0$ has mean mass $\mu\le1/\lambda$, since its gain rate is at most one. Clip $U=x+y$ to $2R$ at fixed $x-y$. This preserves nonnegativity and the slope bound because $|U'|+|(x-y)'|\le2$ and $|x-y|\le\sqrt2$. The mass decreases and the gain changes by at most $\mu/R$, by integrating against the bounded primitive on the set $U>2R$. Consequently the unrestricted support function is at most $C_{2R}+1/(\lambda R)$. Each graph certificate yields $M(e)\ge [e-C_{2R}-1/(\lambda R)]/\lambda$. These lower bounds converge to $M(e)$ at every interior gain rate by taking a supporting slope of the convex function $M$, using its positive reciprocal as $\lambda$, and refining before removing the height cutoff. The [replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-graph.py) takes $\delta=1/80$, $\tau=19/800$, $2R=5/2$ and $\lambda=9/4$. It checks a rational potential certificate edge by edge on a graph with $418241$ vertices and $7524319$ edges, which gives $M(e)\ge(4/9)(e-37679/57600)$. This bound is positive only for $e>37679/57600\approx0.654$. It is weaker than $4e/3$ throughout and far weaker than the exact frontier of the next section. It only illustrates the certificate format.

### The exact periodic frontier {#ou-rh-waist-critical-clock-exact-transition}

For $0<c<1$ set
$$
 b=\frac{1/3+c^2+2c-(2/3)c^3}{1-c^2},
 \qquad m=(b+1)^2,\qquad
 G=2b+\frac23-c-\frac{c^3}{3},\qquad
 L=2(b+1)+c^{-1}-c .
$$
Then the periodic value is $M(G/L)=m/L$. The shared-height return attains its rates in the closure, and the following estimate applies to every periodic control. The gain rate increases from zero to one, so the formulas give the entire interior frontier. In particular $M(G/L)=4c(2-c)^2/[3(3-c)(1-c)]$. In the reference case $A=T=\rho=1$, the transition is
$$
 \kappa_c=\frac{2(3-c_*)}{c_*(c_*^2-3c_*+4)},\qquad
 73c_*^5-584c_*^4+1770c_*^3-2444c_*^2+1357c_*-108=0 .
$$
Here $0.09465031532071563963<c_*<0.09465031532071563964$. [Exact rational evaluation](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-frontier.py) gives $16.48083314679054794<\kappa_c<16.48083314679054796$.

#### Minimizing the second deficit

Shift the primitive to the strip $0\le P\le1$. Fix a periodic first deficit $x$ with nonnegative values and unit Lipschitz bound. Minimize $\int(x-P')^2$ over periodic $H^1$ primitives in the strip. A minimizer exists by weak compactness in $H^1$, uniform compactness on the period, and lower semicontinuity. Put $y=x-P'$. Upward variations where $P<1$ give distributional $y'\ge0$. Downward variations where $P>0$ give $y'\le0$. Consequently $y$ is constant on each interior strip interval. At a lower contact its one-sided limits satisfy $y_-\ge x\ge y_+$ because $P$ has a local minimum. Local monotonicity of $y$ gives the reverse order, so both limits equal $x$. At upper contacts the signs reverse and give the same equality. Thus $y$ is continuous and equals $x$ on contacts. Within each gap it is constant, and between two times the first and last intervening contacts transfer the Lipschitz bound of $x$ to $y$. It is nonnegative because each constant equals its contact values, or equals the mean of $x$ if the whole period has no contacts. This replacement does not increase $\int y^2$ at fixed $x$ and preserves the constraints used for the estimate. The period is considered on a circle in this argument, so the replacing $y$ may start at any common periodic value.

#### The global support bound

Let the mass penalty be $\lambda>0$ and the proposed reward bound be $s>0$. On a gap let the constant $y$ be $r$, put $K=\lambda r+s$, and decompose $x-r$ into sign excursions. An excursion of magnitude $u$ with peak $d$, area $a$ and duration $t$ has $a\le1$ by monotonicity of $P$ there. The endpoint ramps of unit slope give $d^2\le a$, $\int u^2\le da-d^3/3$ and $t\ge d+a/d$. The last two inequalities follow by integrating $du-u^2$ and $d-u$ on both endpoint ramps. Hence the contribution of a positive excursion to $\int(x^2-y^2-\lambda x-s)$ is at most $a A(r)$, and of a negative excursion at most $a D(r)$, where
$$
 A(r)=2r-\lambda+2/3-2K,\qquad
 D(r)=-2r+\lambda+d_r-d_r^3/3-K(d_r+1/d_r),\quad d_r=\min(r,1).
$$
Indeed after division by $a$ one can replace $a$ in the negative terms by one. The resulting function $d-d^3/3-K(d+1/d)$ is increasing for $0<d\le1$. A negative excursion is possible only for $r>0$.

For the required supporting line take $s=c^2$ and $\lambda=(1-s)/(1+b)=3(1-c)^2/[2(2-c)]$. For $0<r\le1$ the polynomial $-r(A+D)$ in $r$ has degree-four Bernstein coefficients
$$
 s,\quad (\lambda+6s-2/3)/4,\quad (5\lambda+13s-3)/6,
 \quad 2\lambda+3s-1,\quad 4(\lambda+s)-4/3.
$$
The first three nonconstant numerators after clearing positive factors $6(2-c)$, $2(2-c)$ and $2-c$ are $1-14c+81c^2-36c^3$, $3-24c+67c^2-26c^3$ and $1-5c+9c^2-3c^3$. For $0\le c\le1/2$, positive quadratic lower bounds follow from $c^3\le c^2/2$ and their negative discriminants. For $1/2\le c<1$, the first two coefficient signs follow from $6c^2\ge3/2$ and $13c^2\ge13/4$. The third numerator is at least $(2c-1)(3c-1)$ by $c^3\le c^2$. The last coefficient is positive since $2\lambda+3s\ge1$. Hence $A+D\le0$ for $r\le1$. For $r\ge1$ the sum is $4/3-4(\lambda r+s)\le0$. Thus a gap crossing from lower to upper has total contribution at most $A(r)$, a reverse crossing at most $D(r)$, and a same-edge gap at most zero. This follows by summing the excursion bounds, since positive area minus negative area is $1,-1$, or $0$ respectively. At $r=0$ there are only positive excursions, which obey the same applicable bounds. If the whole period has no contacts, the two areas agree and its contribution is at most zero.

Set $R=\max(1,b)$ and $\Psi(r)=\lambda r^2+2sr$ up to $r=R$. Extend it linearly with slope $2\lambda R+2s$ for larger $r$. On contacts $x=y$ and $-\lambda x-s\le-\Psi'(y)|y'|/2$, since $|y'|\le1$. On the lower edge $y'$ is nonnegative and on the upper edge nonpositive, so periodic integration by parts yields
$$
 \int_{\rm contacts}\Psi'(y)|y'|
 =\int(1-2P)(\Psi(y))'
 =2\int\Psi(y)P'
 =2\left(\sum_{\rm up}\Psi(r)-\sum_{\rm down}\Psi(r)\right).
$$
The two kinds of full crossings alternate around the circle, so their counts agree. The counts are finite because each crossing traverses the unit strip with bounded derivative. A same-edge interval contributes zero to the last integral. Combining the bounds leaves at most $\sup(A-\Psi)+\sup(D+\Psi)$ per pair of full crossings.

Up to $R$, $A-\Psi$ is a concave quadratic with maximizer $(1-s)/\lambda-1=b$. Above $R$ its slope is $2\lambda(b-R)\le0$. For $r\le1$, $D+\Psi=-r-r^3/3+sr-s/r$ is strictly concave with maximizer $\sqrt{s}=c$. If $R=b\ge1$, its derivative on $[1,R]$ is $-2-2\lambda+2\lambda r+2s\le-4\lambda<0$, and remains constant above $R$. If $R=1$, its slope above one is $-2+2s<0$. The maxima sum to $G-\lambda m-sL=0$. This gives the global bound $e-\lambda\mu\le s$. The shared-height return has equality because its positive and negative parts are the unit-slope excursions used in the estimates and its contact ramps have unit slope. For centered cells, use a one-sided tent to reach the lower edge, ramp both deficits together to $c$, and repeat the cycle. Undo the ramp and use the opposite tent to return to the strip center. The fixed connector costs vanish in the average, giving $M(G/L)=m/L$.

Finally $G/L=c(c^2-3c+4)/(3-c)$ increases strictly from zero to one. Its derivative numerator is $12-2c(3-c)^2\ge4$ on $[0,1]$. More generally the transition for arbitrary $A,T,\rho$ is the unique solution of $64A^2\rho T\,c(2-c)^4=9(3-c)(1-c)^2(c^2-3c+4)$ on this branch. The normalized equality between the two physical cap branches is $4m^2=GL$. Clearing the positive denominator gives the displayed polynomial. Its rational endpoint signs certify existence in the stated interval, and strict monotonicity of $M(e)/\sqrt e$ on the periodic frontier gives uniqueness.

#### Unit gain and the small-parameter transition

Write $d=1-e$ for the distance from unit gain. The exact periodic frontier gives the bounds
$$
\frac{2}{3d}-\frac{2d}{3}< M(e)<\frac{2}{3d}-\frac d2
\qquad(0<e<1).
$$
In particular $M(e)=2/(3d)-d/2-d^2/3+O(d^3)$ as $e\uparrow1$. To see this, put $z=1-c$, so $d=z(2+z^2)/(2+z)$. Direct substitution gives
$$
\frac{2/(3d)-M(e)}{d}
   =\frac{4(3/2+z+z^2+z^3)}{3(2+z^2)^2}.
$$
After clearing the positive denominators, its excess over $1/2$ has numerator $z(8-4z+8z^2-3z^3)$, which is positive for $0<z<1$. Its deficit from $2/3$ has numerator $2(1-z)^2(1+z^2)$, also positive. Since $z=d+O(d^2)$, the ratio is $1/2+d/3+O(d^2)$.

Let $r=A^2\rho T$ and let $\kappa_c$ denote the transition between the two leading cap coefficients. As $r\downarrow0$,
$$
 A T\kappa_c
   =2+\frac83\sqrt r+\frac{16}3 r+\frac{80}9 r^{3/2}+O(r^2).
$$
Indeed the equality of cap coefficients is $\sqrt r=\sqrt e/(2M(e))$. With $x=4\sqrt r/3$ and $d_c=1-e_c$, the expansion just obtained gives
$$
 x=d_c-\frac12 d_c^2+\frac58 d_c^3+O(d_c^4),\qquad
 d_c=x+\frac12 x^2-\frac18 x^3+O(x^4).
$$
The inverse is analytic at zero because the first map has derivative one there. Finally $AT\kappa_c=2/(1-d_c)$ gives the claimed coefficients. The expansion concerns the parameter of the limiting cap frontier. A [replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c67bae9a177dc2f7357d60b09a539ad99697a3ee/experiments/ch39-omega-research/replay/rh-periodic-control/rh-periodic-control-asymptotics.py) checks the two-sided bounds and the expansion coefficients.

### Optimal additive clock with its direct reading fixed

Use the normalized signed occurrence kernel $C(t)=K(t)/M$, where $M=K(0)$. From here through the seven-station section, every use of $K$ needs only short-window properties that follow from its [arithmetic formula](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-ah-arithmetic): the [cusp expansion](lean:D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.cusp_remainder_bound) with its [first two derivative bounds](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-ah-curvature), and [strict positive definiteness](lean:D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.exists_window_posDef) at distinct points. None of them assumes the Riemann hypothesis. Work in the established short window where $C$ is positive and the clock $\tau(t)=-\log C(t)$ is strictly increasing and strictly concave. For three positive spans $t_1,t_2,t_3$ of sum $T$, write $u_i=\tau(t_i)$, $W=\tau(T)$, $D=\sum_i u_i-W$ and $B_i=u_i+\tau(T-t_i)-W$ for $i=1,3$.

Among positive additive legs $\ell_i$ of sum $W$, the least maximum absolute error over all contiguous blocks is

$$R=\max\bigl(D/3,\ B_1/2,\ B_3/2\bigr).$$

To see the lower bound, put $d_i=u_i-\ell_i$. The single-leg errors sum to $D$, and the error for either outside leg plus its complementary two-leg error is $B_i$. For attainment put $d_i=\min(B_i,R)$ for $i=1,3$ and $d_2=D-d_1-d_3$. Strict concavity gives $B_1+B_3>D$. Strict increase and subadditivity give $0<B_i<\min(D,u_i)$ and $D-B_i<u_2$. Thus $2R\le D$. Each of $2R,R+B_1,R+B_3,B_1+B_3$ is at least $D-R$ and at least $\min(B_1,B_3)$, so $0\le d_2\le R$ and $d_2<u_2$. The other four errors lie in $[0,R]$ and both outside legs stay positive. Successively adjoining orthogonal components to the preceding span gives unit vectors with consecutive overlap $e^{-\ell_i}$ and direct signed overlap $e^{-W}=C(T)$. This attainment is in the continuous Gram model.

Write $p_i=t_i/T$, let $H$ be the entropy of the three $p_i$, and write $h(p)=-p\log p-(1-p)\log(1-p)$. In natural logarithms the short-window estimate is

$$\left|R-\frac{T}{2M}\max\{H/3,h(p_1)/2,h(p_3)/2\}\right|\le\frac32\left(\frac{2T^2}{M}+\left[\frac{T(\log(1/T)+1)}{M}\right]^2\right).$$

Indeed the remainder for each $\tau(t)$ after its logarithmic cusp and linear term is bounded by the parenthesized expression, using $0\le -\log(1-z)-z\le z^2$ for $z=1-C(t)\le1/2$. The common linear term cancels in $D$ and $B_i$. At limiting gap ratios $1:2:1$, splitting $W$ among the legs in proportion to the clock values $u_1,u_2,u_3$ pays an additional $T\log 2/(8M)+o(T)$ above this optimum. Splitting it in proportion to the spans has no excess at order $T$.

The rational replay [`rh-endpoint-fixed-log-clock.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c61aafb3f26e4fe6e55f29e47b9894b25378bba7/experiments/ch39-omega-research/replay/rh-periodic-clocks/rh-endpoint-fixed-log-clock.py) checks the attaining construction; the five replay programs named from this section through the sharp six-station coefficient are described in the [replay note](https://github.com/the-omega-institute/trureturing-experiments/blob/c61aafb3f26e4fe6e55f29e47b9894b25378bba7/experiments/ch39-omega-research/replay/rh-periodic-clocks.md). The inequalities are homogeneous in $(D,B_1,B_3)$, so take $D=1$. Comparing $D/3,B_1/2,B_3/2,B_1,B_3$ pairwise cuts the closed domain $B_1,B_3\le D\le B_1+B_3$ into cells with 13 vertices in all. The construction is affine on each cell, so the inequalities it uses hold on the whole domain once they hold at the vertices. The replay also checks a periodic physical-clock example. Take $f(v)=1-\sqrt{1-v^2}$, $V=3/5$ and $F$ as above, and let $(x,y)$ be the shared-height return at $c=1/3$, where $b=11/9$ and the gain per period is $224/81$. The speed deficits $F^{-1}(wx)$ and $F^{-1}(wy)$ have zero exact proper-time discrepancy over every period. For $0<w\le3/25$ the integral of their difference over one period in cell time is greater than $875w^2/243$, and the ratio of the two tends to one as $w\to0$, so the linear travel difference does not close. The classical Riemann hypothesis supplies the occurrence-kernel representation and its signed Gram interpretation. [Riemann hypothesis, frozen theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

### Native attainment and the error at fixed spacing

Use the fixed-endpoint logarithmic error above, with one real unit-quaternion preparation, signed native words, and exact products of consecutive overlaps on all contiguous blocks. Write $W=\tau(T)$ and $D=\sum_i\tau(t_i)-W$. For every sufficiently small $T>0$, the mounted words $(39),(15,210),(15)$ attain the continuous optimum $D/3$ on a symmetric schedule $(a,T-2a,a)$ with

$$\frac{a}{T}=\frac14+\frac{W}{12}+o(W).$$

For the fixed schedule $(T/4,T/2,T/4)$, the minimum over these signed native routes instead has excess $W^2/6+o(W^2)$ above $D/3$. Its leading value is $T^2\log^2(1/T)/(24M^2)$.

For the comparable-length branch set the imaginary coordinates before mounting to $\sqrt{s}$ times $(1,k,z),(-z,1,-k),(z,-1,-k),(-1,-k,z)$, each with common real part $\sqrt{1-s(1+k^2+z^2)}$. Mount by left multiplication by $-i$. The native replay checks the three specified signed actions. The two distinct overlap-product equations have $(k,z)$ Jacobian $\left(\begin{smallmatrix}2&-2\\2&-4\end{smallmatrix}\right)$ at $(k,z,s)=(1,0,0)$ and derivatives $k'(0)=1/2$, $z'(0)=3/2$. The outer log-clock $L$ and middle log-clock $N$ satisfy $L=s+4s^2+O(s^3)$ and $N=2s+2s^2+O(s^3)$. Solving $2L+N=W$ fixes the signed endpoint exactly and gives $N-L=W/4-9W^2/32+O(W^3)$.

The function $F(p)=\tau((1-2p)T)-\tau(pT)$ strictly decreases from $W$ to $-\tau(T/2)$. Its equation $F(p)=N-L$ fixes $p=a/T$ and makes all three single errors equal. As $p\to1/4$, the two complementary bounds in the continuous formula are strictly below $D/3$. The logarithmic cusp gives $F(1/4)=W/4-W^2/32+o(W^2)$. In a neighborhood of $1/4$, the first-order variation of $F$ has coefficient $-3W+o(W)$ with a uniform remainder $o(W^2)$. These estimates give the stated shift in $p$.

At fixed spacing write $m=F(1/4)-(N-L)=W^2/4+o(W^2)$. The three single errors are $D/3-m/3,D/3+2m/3,D/3-m/3$. The complementary errors are smaller by order $T$. Every feasible route has all positive normal angles at most $\arccos(e^{-W})$. If some leg had overlap one, its error $\tau(t_i)\ge\tau(T/4)\sim W/4$ would for small $T$ exceed the attained value $D/3+O(W^2)=O(T)$, so all three normal angles of an optimal route are positive. In the short-angle classification the comparable branch is unique at this endpoint, up to its symmetries. The cubic-middle branch has middle clock $o(W)$ and hence a middle error asymptotic to $W/2$. This gives the lower bound over the classified native routes. [`rh-endpoint-fixed-native-attainment.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c61aafb3f26e4fe6e55f29e47b9894b25378bba7/experiments/ch39-omega-research/replay/rh-periodic-clocks/rh-endpoint-fixed-native-attainment.py) verifies the exact word action and the quadratic coefficients. [Short-angle classification](appendix-g-matched-clock-prime-readouts.md)

### A midpoint test for prescribed signed endpoints

Let $P,Q$ be the signed endpoints of a short native triple with all contiguous overlap products and positive normal angles. In the RH clock setting, write $W=\tau(T)=-\log\langle P,Q\rangle$ and $M_*=(P+Q)/\|P+Q\|$. The short-angle classification puts $M_*$ near a unique binary octahedral seed $q_*$. In the seed frame its imaginary part lies on a coordinate axis. Its distance to the seed distinguishes the two branches.

$$\lim_{W\to0}\frac{\|M_*-q_*\|}{W^{3/2}}=\begin{cases}3/16&\text{for comparable lengths},\\1/(4\sqrt2)&\text{for the thin middle leg}.\end{cases}$$

For the comparable branch the endpoint imaginary coordinates are $x(1,k,z)$ and $x(-1,-k,z)$, with $k\to1$ and $|z|\sim3x^2/2$. The direct overlap is $1-2x^2(1+k^2)$, so $W\sim4x^2$. The midpoint numerator after division by two is $q_*(w+xz e_3)$, where $w\to1$. Normalization changes the leading distance by a factor tending to one, giving $3/16$.

For the thin branch the endpoint imaginary coordinates are $(hz,x,hy)$ and $(hz,-x,-hy)$, with $h=\pm1$, $z\sim-hx^3/2$ and $y=O(x^5)$. The direct overlap is $1-2(x^2+y^2)$, so $W\sim2x^2$. The midpoint numerator is now $q_*(w+hz e_1)$ after division by two. This gives $1/(4\sqrt2)$. Both computations are invariant under the signed coordinate changes and reversal in the classification.

Each branch determines one positive small scale from $W$, since its analytic direct log-clock has derivative $8x+O(x^3)$ or $4x+O(x^3)$ respectively. Thus at a fixed sufficiently small $W$ there are at most $48\cdot6\cdot2=576$ admissible midpoints, using the $48$ seeds, six axis directions and two scales. A prescribed endpoint pair must pass this finite midpoint test before either clock branch can be realized. [Explicit short-angle classification](appendix-g-matched-clock-prime-readouts.md)

### Exact fixed-endpoint logarithmic fit at five stations

Take the overlap matrix $G$ of five distinct stations in the short kernel window. It has positive entries and is strictly positive definite. For five real unit quaternions, minimize the maximum absolute log-overlap error with the direct overlap $G_{04}$ prescribed. This problem has an exact test using sixteen determinant polynomials.

For each sign vector $s\in\{\pm1\}^5$ with $s_0=1$, form $H_s(u)$ by retaining the diagonal and direct entry of $G$ and replacing every other off-diagonal entry by $G_{ij}u^{-s_i s_j}$. Let $u_*>1$ be the smallest root above one of any of the determinants. The minimum log error is $\log u_*$. Multiplying the matrix by $u$ clears the denominators. A root exists because for a sign vector separating an adjustable pair, its two-by-two minor becomes negative as $u$ increases.

All candidates start strictly positive definite at $u=1$. If $u<u_*$, pick the signs of any real vector $x$ up to a simultaneous sign change. For an overlap matrix $H$ with log error at most $\log u$ and fixed direct entry, the box of allowed overlaps gives $x^{\mathsf T}H x\ge x^{\mathsf T}H_s(u)x>0$ for $x\ne0$. A Gram matrix of five quaternions has rank at most four, so such an error is impossible. At $u_*$ a first-singular $H_s(u_*)$ is positive semidefinite by continuity, has positive entries and admits a rank-at-most-four Gram factorization. It attains the bound with the prescribed direct reading. If the endpoint vectors are given as well, their two-by-two Gram matrix permits a common orthogonal isometry aligning the factorization to that pair.

For the exact test matrix $G_{ij}=2^{-|i-j|}$ with $G_{04}=1/16$, the minimizing signs are $(+,-,+,-,+)$ up to simultaneous reversal. The first root is isolated in $(28201/21482,6300/4799)$ and satisfies

$$177u^8-60u^7-1384u^6+644u^5+1284u^4+6u^3-245u^2+10=0.$$

The left side equals $(3u^3-20u+5)(59u^5-20u^4-68u^3-17u^2+8u+2)$. The number $u_*$ is a root of the irreducible quintic factor, and the least log error is $\log u_*\approx0.2721420633$. [`rh-five-station-fixed-endpoint-log.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c61aafb3f26e4fe6e55f29e47b9894b25378bba7/experiments/ch39-omega-research/replay/rh-periodic-clocks/rh-five-station-fixed-endpoint-log.py) verifies the determinant and isolates the root using exact rational arithmetic. The underlying rank bound also excludes an exact product-overlap path with four positive legs, since the corresponding five-by-five product matrix is positive definite. Its Gram factorization uses the triangular recursion with diagonal $1,\sqrt{1-c_1^2},\ldots,\sqrt{1-c_4^2}$ for consecutive overlaps $0<c_i<1$.

For the RH kernel on the equal grid $0,h,2h,3h,4h$, let $A_h=h\log(1/h)/(2M)$. The sharp fixed-endpoint logarithmic error is $A_h/6+o(A_h)$. In fact $G=\mathbf 1\mathbf 1^{\mathsf T}-A_h D+o(A_h)$ with $D_{ij}=|i-j|$. On the zero-sum subspace, $-x^{\mathsf T}Dx=2\sum_{k=0}^3 y_k^2$ for $y_k=\sum_{i=0}^k x_i$. Put $v_k=|y_k|$ and $v_{-1}=v_4=0$. At log error $tA_h$ the first-order perturbation on the adjustable pairs is at most $tA_h$ times $2\sum_{i<j,\,(i,j)\ne(0,4)}(v_i+v_{i-1})(v_j+v_{j-1})$. This quadratic form has a nonnegative matrix with row sums $12$, as checked in the replay. Equality in the resulting bound $12\sum v_k^2$ holds for $x=(1,-2,2,-2,1)$ with the alternating sign vertex.

At $\log u=tA_h$ the first-order perturbation of each vertex on the zero-sum subspace therefore remains positive definite for $t<1/6$. The complementary eigenvalue tends to five and the off-diagonal block is $O(A_h)$, so the full matrix stays positive definite by the Schur complement. For $t>1/6$ the alternating vertex has a negative quadratic form at the displayed $x$. The first-singularity formula gives the claimed sharp coefficient.

### Six stations with the exact direct reading

Keep the kernel $K$ above and write $A_h=h\log(1/h)/(2M)$, so that on the six-station equal grid $G_{ij}=1-A_h|i-j|+o(A_h)$. Let $E_6(h)$ be the minimum maximum absolute log-overlap error over six real unit quaternions with direct overlap exactly $G_{05}$. Then
$$
\lim_{h\downarrow0}\frac{E_6(h)}{A_h}
=\min_{\substack{x_0=0,\ \|x_5\|^2=5\\x_1,\ldots,x_5\in\mathbb R^3}}
\max_{i<j}\big|\|x_i-x_j\|^2-(j-i)\big|
=:\Lambda_6 .
$$
An orthogonal change of coordinates sets the first quaternion to $(1,0,0,0)$. For fits of error $O(A_h)$, all real parts are $1+O(A_h)$ and the imaginary vectors divided by $\sqrt{2A_h}$ are bounded. The identity $1-\langle q_i,q_j\rangle=\|q_i-q_j\|^2/2$ makes their limiting squared distances the first-order overlap losses. The exact endpoint imposes $\|x_5\|^2=5$. Conversely, any such Euclidean configuration lifts to unit quaternions by assigning imaginary vectors $\sqrt{2A_h}\,s_hx_i$ and positive real parts, where $s_h^2=(1-G_{05}^2)/(10A_h)\to1$. The direct reading is exact and the log errors divided by $A_h$ converge to the displayed maximum. A finite feasible configuration gives the required $O(A_h)$ upper bound, and compactness after anchoring gives the lower bound and attainment of the Euclidean minimum.

The coefficient satisfies
$$
\frac{61803}{250000}<\Lambda_6\le\frac{\sqrt5-1}{5}.
$$
First take the five stations $0,2,3,4,5$, which give a weaker lower bound. Their tangent squared-distance target is the ordered distance matrix $D$ with gaps $(2,1,1,1)$. Five points in $\mathbb R^3$ have a nonzero affine dependence $a$, so their squared-distance matrix has zero quadratic form on $a$. With $y_k=\sum_{i=0}^k a_i$ for $0\le k<4$, the target satisfies $-a^{\mathsf T}Da=2y^{\mathsf T}Wy$, where $W=\operatorname{diag}(2,1,1,1)$. Put $v_k=|y_k|$ and extend by zeros at the two ends. The absolute value of the quadratic form contributed by errors of size $t$ is bounded by $t v^{\mathsf T}Bv$, where $B=I^{\mathsf T}JI$, $I v$ lists the five adjacent sums of the extended sequence, and $J$ has ones on each adjustable pair and zeros on the diagonal and fixed endpoint pair. The largest generalized eigenvalue is $(9+\sqrt{141})/2$, from $\det(zW-B)=2z(z+2)(z^2-9z-15)$. Thus $2y^{\mathsf T}Wy\le t v^{\mathsf T}Bv\le t(9+\sqrt{141})y^{\mathsf T}Wy/2$. Hence $\Lambda_6\ge4/(9+\sqrt{141})=(\sqrt{141}-9)/15>0.1916$, already above the five-station coefficient $1/6$.

Use all six stations to test the tolerance $t=61803/250000$. Write the squared-distance matrix as $D+tE$ with $D_{ij}=|i-j|$, zero diagonal and fixed endpoint in $E$, and $|E_{ij}|\le1$. Let $R$ have rows $e_{i+1}^{\mathsf T}-e_i^{\mathsf T}$. The Gram matrix of the five increments is $K=I_5+(t/2)A(E)$ with $A(E)=-RER^{\mathsf T}$. In a three-dimensional realization $K$ is positive semidefinite with at least two zero eigenvalues. On $\bigwedge^2\mathbb R^5$, the map $L(K)(u\wedge v)=(Ku)\wedge v+u\wedge(Kv)$ has the pairwise eigenvalue sums of $K$, so it would be singular.

The necessary inequality $q^{\mathsf T}Kq\ge0$ for $q=(7,-16,20,-16,7)$ cuts the adjustable error box by a halfspace. Each vertex of the intersection is either a retained box vertex or the intersection of the cutting hyperplane with a box edge. The replay checks all $15862$ retained vertices and $3630$ edge intersections by exact integer leading principal minors of $500000L(K)=1000000I_{10}+61803L(A(E))$ after clearing denominators. This matrix is affine in $E$, so positive definiteness at the vertices gives positive definiteness throughout the intersection. It excludes a three-dimensional realization at tolerance $61803/250000$. Since the Euclidean minimum is attained, this gives the strict lower bound.

For the upper bound take the five successive increments in $\mathbb R^3$ to have axial component $1/\sqrt5$ and planar components of length $\sqrt{1-\sqrt5/5}$ pointing along the successive edges of a regular pentagon. A block of $k$ increments has squared length
$$
\frac{k^2}{5}+\left(1-\frac{\sqrt5}{5}\right)
\frac{\sin^2(k\pi/5)}{\sin^2(\pi/5)} .
$$
For $k=1,2,3,4,5$ the signed errors from $k$ are $(-b,b,b,-b,0)$ with $b=(\sqrt5-1)/5$. This gives the exact endpoint and the stated upper bound. The coefficient at six stations is therefore strictly above the five-station coefficient $1/6$. The determinant, the five errors and the vertex certificate above are checked by [`rh-six-station-fixed-endpoint.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c61aafb3f26e4fe6e55f29e47b9894b25378bba7/experiments/ch39-omega-research/replay/rh-periodic-clocks/rh-six-station-fixed-endpoint.py).

#### Sharp six-station coefficient

In the six-station Euclidean problem above, the pentagon attains the minimum
$$
\Lambda_6=\tau=\frac{\sqrt5-1}{5}.
$$
Normalize the error at tolerance $\tau$ by writing the squared-distance matrix as $D+\tau E$, with diagonal and endpoint errors zero and every adjustable $E_{ij}$ in $[-1,1]$. Write $s_{ij}=-1$ for $j-i=1,4$ and $s_{ij}=1$ for $j-i=2,3$. These signs give the pentagon corner. Let $S=\sum_{ij}(1-s_{ij}E_{ij})$ over the fourteen adjustable pairs. The five-increment Gram matrix is $K=I_5+\tau A(E)/2$ with $A(E)=-RER^{\mathsf T}$. A three-dimensional realization requires $K\succeq0$ and $\operatorname{rank}K\le3$.

First consider $S\le1/140$. At the pentagon corner, let $P$ be the orthogonal projection onto the sine and cosine modes of frequency two on the five increments. The corner matrix equals $I-P+(3-\sqrt5)Q/2$, where $Q$ is the orthogonal projection onto frequency one and $PQ=0$. In particular it vanishes on $P$ and is at least the identity on the complementary subspace. Set $\delta_{ij}=1-s_{ij}E_{ij}$. Each inward increment matrix $B_{ij}$, the derivative of $K$ in $\delta_{ij}$, has operator norm at most $2\tau<1/2$. Indeed it is $\tau/2$ times a signed sum of two outer products of columns of $R$, each of norm at most $\sqrt2$.

Exactly two compressions $P B_{ij}P$, at $(0,3)$ and $(2,5)$, have trace zero. Write $S_0$ for their total weight and $S_+$ for the remaining weight. All the other compressions have trace greater than $1/10$. For the two traceless compressions $U,V$, the replay verifies $\operatorname{tr}(U^2)/2,\operatorname{tr}(V^2)/2>17/2000$ and $\operatorname{tr}(UV)/2>-3/1000$ over $\mathbb Q(\sqrt5)$. Thus for nonnegative $a,b$, $\|aU+bV\|\ge(a+b)/20$, using the two eigenvalues of a traceless symmetric matrix on the plane.

On $P^\perp$ the block of $K$ has least eigenvalue at least $1-S/2\ge1/2$. If $K$ has rank at most three, its Schur complement on $P$ vanishes. The cross block has norm at most $S/2$, so $0\preceq PKP$ and $\operatorname{tr}(PKP)\le 2\cdot2(S/2)^2=S^2$. Consequently $S_+\le10S^2$ and $S_0/20\le\|PKP\|+S_+/2\le6S^2$. Hence $S\le130S^2$, which forces $S=0$ in the stated neighborhood.

For $S\ge1/140$, intersect the error box with that halfspace and the three necessary inequalities $q^{\mathsf T}Kq\ge0$ for
$$
q=(7,-16,20,-16,7),\quad(10,29,-56,62,-45),\quad
(45,-62,56,-29,-10).
$$
The additive exterior action $L(K)$ is affine in $E$. At the original box corners, it is positive definite except at the pentagon and four exceptions. These come from the pentagon corner by reversing the signs on $\{(0,3)\}$, $\{(2,5)\}$, $\{(0,3),(2,5)\}$ and $\{(0,3),(1,4),(2,5)\}$. For the positive corners the exact check uses the rational upper bound $123607/500000$ in place of $\tau$. Positivity propagates to the smaller $\tau$ by interpolating with $L(I_5)=2I$. At the pentagon it is positive semidefinite by the Fourier formula.

At a vertex of the intersection with $k$ free error coordinates, $k$ linearly independent cutting equations determine those coordinates, so $k\le4$. If every corner of this free face is positive definite or the pentagon, convexity gives positive definiteness at the vertex, since $S\ge1/140$ excludes the pentagon itself. Otherwise the face contains one of the four exceptions. The replay enumerates all such faces and all independent choices of active cuts, solves the linear systems over $\mathbb Q(\sqrt5)$, and checks $L(K)$ by exact elimination at every feasible candidate. It also excludes the four exceptions directly by the cutting inequalities. Thus $L(K)$ is positive definite on the full intersection. Two zero eigenvalues of $K$ would force a zero eigenvalue of $L(K)$, excluding every three-dimensional realization there.

The only feasible error vector at tolerance $\tau$ is the pentagon corner, and its maximum error is $\tau$. This proves the sharp coefficient and uniqueness of the optimal squared-distance data. Run [`rh-six-station-fixed-endpoint-sharp.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c61aafb3f26e4fe6e55f29e47b9894b25378bba7/experiments/ch39-omega-research/replay/rh-periodic-clocks/rh-six-station-fixed-endpoint-sharp.py) for the Fourier and convex-polytope checks.

#### Equality and crossing heights on the periodic frontier

Fix $0<c<1$ and use the frontier parameters $b,m,G,L$, $s=c^2$ and $\lambda=(1-s)/(1+b)$. On a period of length $\ell>0$, let $y_*$ minimize the second-deficit integral at fixed $x$ as in the support proof. Write $u_i,v_j$ for the constant values of $y_*$ on the full crossings from the lower edge to the upper edge and in the reverse direction, respectively. Define
$$
U(r)=\lambda\begin{cases}(r-b)^2,&r\le b+1,\\ 2(r-b)-1,&r>b+1,\end{cases}
\qquad
V(r)=\begin{cases}s(r-c)^2,&0<r\le1,\\s(1-c)^2+2\lambda(r-1),&r>1.\end{cases}
$$
The integrated support deficit satisfies
$$
\int_0^\ell(s+\lambda x-x^2+y^2)\,dt
\ \ge\ \int_0^\ell(y-y_*)^2\,dt+\sum_i U(u_i)+\sum_j V(v_j).
$$
Equality in the periodic support line holds exactly for integer repetitions of the shared-height return, up to a shift of the time origin.

Use the same contact potential as in the support proof, now extending the quadratic $\lambda r^2+2sr$ linearly at $R=b+1$. The contact charge still holds because $\Psi'(r)/2\le\lambda r+s$. The up-crossing envelope $A-\Psi$ loses exactly $U(r)$ from its maximum at $b$. For $r\le1$, the down-crossing envelope is $-r-r^3/3+sr-s/r$, with derivative zero at $c$ and second derivative $-2r-2s/r^3\le-2s$. For $r\ge1$, its derivative is at most $-2-2\lambda+2\lambda(b+1)+2s=-2\lambda$. Its loss from the maximum at $c$ is therefore at least $V(r)$. The maxima sum to zero as before. The first variation at $y_*$ along the segment to the original feasible primitive gives $\int y_*(y-y_*)\ge0$. Expanding the second-deficit difference gives the squared distance in the inequality.

For zero support deficit, every up-crossing has height $b$, every down-crossing has height $c$, and $y=y_*$. The strict inequality $A(r)+D(r)<0$ for $r>0$ rules out sign excursions opposite to the crossing direction and rules out all same-edge gaps. A positive-time interval on which the difference vanishes costs $\lambda r+s>0$ per unit time in the excursion estimate. A period with no full crossings has strict loss as well, by the same-edge estimate on its gaps and the strictly negative contact reward whenever the contact set has positive measure. With no contacts the two excursion areas balance and the same strict bound applies, including the constant case.

Each full crossing now consists of just one excursion of area one. An excursion of smaller area $a$ incurs a strict loss from the term $-(\lambda r+s)d/a$ in the bound per unit area. The strictly increasing peak bound used for $A$ and $D$ forces the peaks $1$ and $c$, respectively. Equality in $t\ge d+a/d$ forces unit-slope ascent and descent and permits a plateau only at the peak. Indeed each side contributes at least $\int_0^d(d-u)\,du$ to the integral of $d-u$, and equality requires monotonicity and unit speed below the peak. The up-crossing is therefore the unit tent, and the down-crossing has plateau length $1/c-c$. Between successive crossings the contact loss vanishes only at $|y'|=1$ almost everywhere. The lower contact increases from $c$ to $b$, and the upper contact decreases from $b$ to $c$. These four pieces form the stated return, and each has equality in its corresponding estimate.

#### The finite-period cost of centering

Let $\theta>0$ be the minimum of the five Bernstein coefficients of $-r(A+D)$ in the support proof. Then $-(A+D)\ge\theta$ on $r>0$, by the Bernstein representation through $r=1$ and monotonicity of $-(A+D)$ afterwards. For every centered cell of duration $\ell\ge c$,
$$
s+\lambda\mu-e\ \ge\ \frac{1}{\ell}\min\left\{\frac{c^4}{4},\frac{c^3}{12},\frac{sc\theta}{2+\theta}\right\}.
$$
If there is a down-crossing at height $v\le c/2$, its loss is at least $c^4/4$. Otherwise, whenever there are full crossings, the minimum of $y_*$ is attained at a down-crossing. Between successive crossings the profile can change only on contacts and can move only in the prescribed direction on that edge. Hence $y_*>c/2$ throughout. Since $y$ vanishes at both ends and is unit Lipschitz, the squared distance on the two end intervals of length $c/2$ is at least $c^3/12$.

With no full crossings, $y_*$ is constant. Indeed it is constant off the contacts and monotone on the contacts at the only edge visited, so periodicity forces constancy. Write $r$ for its value and $I=\int(x-r)_+=\int(r-x)_+$. The excursion estimate gives integrated support deficit at least $\theta I$. Each excursion has peak at most one because its area is at most one and its slope at most one. Thus $\int(x-r)^2\le2I$, and the constant-height support deficit is also at least $s\ell-2I$. Combining gives the third alternative in the bound. At $r=0$, the mean condition forces $x=0$ and the bound follows directly.

The order $\ell^{-1}$ is attained for the infimum of the mean support deficit. Put $a=1/\sqrt2$, use a one-channel tent of height $a$ to move from the center to the lower edge, and ramp the common height from zero to $c$. After the repetitions reverse the common ramp and use the opposite tent to return to the center. The two connectors together have length $C=4a+2c$, mass $1/2+c^2$, and zero gain. Fill the remaining time, less than one period $L$, at rest. For every $\ell\ge C$ this gives mean support deficit at most $[s(C+L)+\lambda(1/2+c^2)]/\ell$.

The same order holds at the exact gain rate $e(c)=G(c)/L(c)$. Let $M_\ell(e)$ be the infimum of the mean mass among centered cells of duration $\ell$ with gain rate exactly $e$. The support deficit bound gives $M_\ell(e(c))-M(e(c))\ge\min\{c^4/4,c^3/12,sc\theta/(2+\theta)\}/(\lambda\ell)$. For the reverse bound choose a fixed $B>2C(c)G'(c)/(L(c)e'(c))$ and take $N=\lfloor(\ell-B)/L(c)\rfloor$ periods. Use the nearby parameter $c_\ell>c$ determined by $N G(c_\ell)=e(c)\ell$. This is possible for all sufficiently large $\ell$, since $e'(c)>0$ and $G'(c)=2b'(c)-1-c^2>0$. In fact the numerator of $b$ is positive and its derivative exceeds $2(1-c^2)$, so $b'(c)>2$. Put $\delta=\ell-N L(c)\in[B,B+L(c))$. Taylor expansion gives
$$
c_\ell-c=\frac{G(c)}{G'(c)}\frac{\delta}{\ell}+O(\ell^{-2}),\qquad
\ell-NL(c_\ell)=\frac{L(c)e'(c)}{G'(c)}\delta+O(\ell^{-1}).
$$
The leftover time fits the two connectors at $c_\ell$, and any remaining time is idle. Their gains cancel, so the centered cell has exactly the target gain and exactly zero net primitive increment. The mean mass satisfies $N m(c_\ell)/\ell=e(c)m(c_\ell)/G(c_\ell)=M(e(c))+O(\ell^{-1})$, and the connectors contribute $O(\ell^{-1})$. Thus $M_\ell(e(c))-M(e(c))$ has sharp order $\ell^{-1}$ at every interior gain rate.

### Seven stations with the exact direct reading {#ou-rh-seven-station-fixed-endpoint}

Keep the kernel $K$ above and the same small-spacing scale $A_h=h\log(1/h)/(2M)$. On the seven-station grid the target overlaps satisfy $G_{ij}=1-A_h(j-i)+o(A_h)$ for $i<j$. Fix the direct overlap to $G_{06}$. The compactness and lifting argument for six stations applies with squared endpoint distance $6$. The leading maximum absolute log-overlap error is therefore $\Lambda_7 A_h$, where

$$
\Lambda_7=\min_{\substack{x_0=0,\ \|x_6\|^2=6\\x_i\in\mathbb R^3}}
             \max_{0\le i<j\le6} \left|\|x_i-x_j\|^2-(j-i)\right|.
$$

Here $\Lambda_7=t<79/250$, where $t$ is the unique root in $(0.3159635192,0.3159635193)$ of

$$
20t^6+60t^5-167t^4-576t^3-375t^2+54t+40=0.
$$

For the upper bound, let $w=2+t$, $e=\sqrt{3/2+t}$, $c=(1+t)/e$ and $a=(1-t)/(2c)$. Set $b=\sqrt{5/6-t-a^2}$ and $d=\sqrt{w-w^2/6-c^2}$, taking positive square roots. The root equation is equivalent to $b^2d^2=(1+5t)^2/36$, so $bd=(1+5t)/6$. Use the seven points

$$
0,\quad (a,-b,1/\sqrt6),\quad (c,-d,w/\sqrt6),\quad
(e,0,3/\sqrt6),\quad (c,d,(6-w)/\sqrt6),\quad
(a,b,5/\sqrt6),\quad (0,0,\sqrt6).
$$

The squared endpoint distance is $6$. Sixteen adjustable distances have signed error $\pm t$. The errors of the four remaining pairs are

$$
E_{13}=E_{35}=1-2ae,\qquad
E_{15}=4b^2-\frac43,\qquad
E_{24}=4d^2+\frac{(2-2t)^2}{6}-2 .
$$

They have absolute value strictly below $t$. The rational interval verifies the signs at both polynomial endpoints, the negative derivative, positivity of the radicands and the four strict error inequalities. For the unit-quaternion lift use imaginary vectors $\sqrt{(1-G_{06}^2)/6}\,x_i$ and positive real parts. This enforces the direct reading exactly and gives maximum log error $t A_h+o(A_h)$.

The lower bound comes from a computer-assisted proof, which is not formalized in this book and does not use RH. Take a configuration whose maximum error is at most $t$ and write its squared distances as the target plus an error matrix $E$. The diagonal and direct endpoint errors vanish, and each of the twenty other entries lies in $[-t,t]$. As in the six-station argument, the increment Gram matrix is $K=I_6-\tfrac12RER^{\mathsf T}$, with $R$ the forward difference. Three-dimensional configurations correspond exactly to positive semidefinite $K$ of rank at most three, and the three smallest eigenvalues of such a $K$ vanish. Let $E^*$ be the error matrix of the configuration above and $K^*$ its increment Gram matrix. Take the rational number $t_1=493693/1562500$, slightly larger than $t$. Cut the error box $[-t_1,t_1]^{20}$ by ten necessary conditions $q^{\mathsf T}Kq\ge0$, then cut off a piece containing $E^*$ by one more halfspace. Among the $2^{20}$ corners of the box, the additive exterior action on $\bigwedge^3\mathbb R^6$ fails to be positive definite at only $1390$. Adding the eleven halfspaces one at a time, with exact checks at $6319$ crossings with edges, shows that it is positive definite at every vertex of the resulting polytope. It is affine in the error matrix, so it is positive definite throughout the polytope. The sum of the three smallest eigenvalues of $K$ is therefore positive there, and the polytope contains no three-dimensional configuration. In the piece cut off, if every error has absolute value at most $t$ and $K\succeq0$, then the sum of $|E_{ij}-E^*_{ij}|$ over the twenty adjustable pairs is below $0.0862$. Under the same conditions, once this sum is below $0.0906$, rank at most three makes the Schur complement of $K$ on $\ker K^*$ vanish, and a first-order multiplier estimate then gives $E=E^*$. The only feasible error matrix at tolerance $t$ is therefore $E^*$, and its maximum error is exactly $t$. This proves the sharp coefficient and uniqueness of the optimal squared-distance data. The optimal configuration is unique up to orthogonal maps that fix the origin, mirror images included.

The replay checks all 21 witness distances, the constants of the local estimate and the entire cut polytope. [Full account and programs](https://github.com/the-omega-institute/trureturing-experiments/blob/dea012037d55ce590b917d686d02620e9f064966/experiments/ch39-omega-research/replay/rh-seven-station-sharp-coefficient.md)
