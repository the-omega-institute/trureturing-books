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
