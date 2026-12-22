# Periodic control of native route clocks

## The critical cap as a periodic control problem {#ou-rh-waist-critical-clock-periodic}

The [critical near-rest construction](appendix-a-native-rh-route-retiming.md#ou-rh-waist-critical-clock-near-rest) and a periodic control problem together give the full leading cap. With $h/v^3\to\rho>0$, clock budget $(\kappa+o(1))v^2h$, position error $h+o(h)$ and exact final clocks, the minimum of $T(V-v)/v^2$ tends to
$$
 \Lambda_*(\kappa)=\min\left\{\frac1{2A},\ \sqrt{\rho T}\,\frac{M(e)}{\sqrt e}\right\},
 \qquad e=\frac{2}{A\kappa T}.
$$
The function $M$ is defined below by a unit-width problem and is infinite at $e\ge1$. There is a unique transition with $0<e<1$ where the two entries agree.

### The unit-width problem

On $[0,\ell]$ let $x,y\ge0$ be $1$-Lipschitz and vanish at the endpoints. Require $P'=x-y$, $P(0)=P(\ell)=0$ and $|P|\le1/2$. Take the closure of the possible pairs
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
The transition value consequently satisfies $\kappa_c=128A\rho/9+9/(4AT)+O((AT\cdot A^2\rho T)^{-1})$ as $A^2\rho T\to\infty$. For the normalized example $A=T=\rho=1$, the transition satisfies $16.05<\kappa_c<16.49$. For the upper bound use $b=541/1000$ and a shared return height $c=47/500$. After the positive phase lower both deficits from $b$ to $c$, then ramp $x$ down to zero while $y=c$. Hold $y=c$ until the remaining return followed by the reverse ramps has area one. The return has squared loss $c+c^3/3$, total cycle duration $2(b+1)+c^{-1}-c$, and single mass $(b+1)^2$. Centering connectors and an idle interval give the witness. The replay checks those two strict inequalities and the exact-clock inverse on repeated cells.

### Sharper bounds for the transition {#ou-rh-waist-critical-clock-certified-bounds}

For $A=T=\rho=1$ the transition satisfies $16.41229<\kappa_c<16.4809$. Both endpoints are certified in rational arithmetic. The lower bound uses a variable truncation height and the mass missed below a positive floor.

#### A floor and a superlevel truncation

Fix $B>0$ and $c>0$. On a centered cell, write $s=(x-c)_+$ and apply the superlevel truncation to $s$ with discarded component area threshold $B^2$ in place of one. Call the result $r_s$ and set $r=c+r_s$. For a cell of duration $\ell$, let $j=\ell^{-1}\int(s-r_s)$ and $k=\ell^{-1}\int(c-x)_+$. Let $d=\ell^{-1}\sum_J d_J$, where $d_J$ is the assigned level measure of a plateau in the truncation proof. Then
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
Indeed the three coefficients multiply $j,d,k$, all nonnegative. For the lower endpoint take $B=104463/100000$, $c=48548/10^6$, $z=39996/10^5$, $u=4367811/10^8$, $\lambda=[1-c(c+2u)]/[B+c+B^2z]$ and $\eta=c+\lambda+2u$. The resulting bound is strictly below $e=200000/1641229$ at every $\mu\le\sqrt e/2$. For the upper endpoint use the shared-height return from the periodic construction with $b=53583/10^5$ and $c=9465/10^5$. Its mass, gain and time are $m=(b+1)^2$, $G=2b+2/3-c-c^3/3$ and $L=2(b+1)-c+c^{-1}$. At $e=20000/164809$ one has $G/L>e$ and $4em^2<G^2$. Centering and idle dilution give strict improvement over the near-rest cap. The replay verifies all inequalities without floating-point comparisons.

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

To remove the height bound, any cell competitive with idle for $\lambda>0$ has mean mass $\mu\le1/\lambda$, since its gain rate is at most one. Clip $U=x+y$ to $2R$ at fixed $x-y$. This preserves nonnegativity and the slope bound because $|U'|+|(x-y)'|\le2$ and $|x-y|\le\sqrt2$. The mass decreases and the gain changes by at most $\mu/R$, by integrating against the bounded primitive on the set $U>2R$. Consequently the unrestricted support function is at most $C_{2R}+1/(\lambda R)$. Each graph certificate yields $M(e)\ge [e-C_{2R}-1/(\lambda R)]/\lambda$. These lower bounds converge to $M(e)$ at every interior gain rate by taking a supporting slope of the convex function $M$, using its positive reciprocal as $\lambda$, and refining before removing the height cutoff. The replay checks the finite rational certificate on a coarse graph.
