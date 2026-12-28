# Retiming and proper time on native routes

## Clock matching and speed constraints

### Sharp proper-time separation with restricted retiming {#ou-rh-waist-one-join-clock-control}

Keep the repaired thin middle-axis double route, the intrinsic right single competitors with the same reset clock, and the fixed outward arrival time $\mathcal T$. Let $E=\sup_t|\tau_{\rm D}(t)-\tau_{\rm S}(t)|$ with exact equality of total proper times. Write $w=v_{\rm D}-v_{\rm S}$ for the difference of the two nonnegative spatial speeds. For at most $J\ge1$ intervals of positive $w$ up to null sets, the infimum of $E$ satisfies
$$
\inf E=(1+o(1))\frac{\lambda^2\beta^2}{4J\mathcal T}.
$$
If both speeds are also bounded by $V$ with $V/\alpha\to K>2\mu/\mathcal T$, the sharp expression instead has $\mathcal T-2\mu/K$ in its denominator. The witnesses in both cases have maximum whole-route position error $(\lambda+o(1))\beta$. The comparisons hold uniformly in finite integer $J$ for the piecewise smooth speed model.

Under an absolute tangential acceleration bound $A>0$ on each route, with absolutely continuous speeds and without a sign-interval bound, the sharp order of the infimum is $\beta^3/(A\mathcal T^3)$ for fixed $A$ and $\mathcal T$. This order is attainable at the same leading position precision. The acceleration here is the derivative of scalar spatial speed in coordinate time.

#### Lower bounds from positive speed intervals

Use $f(v)=1-\sqrt{1-v^2}$, $p=f(v_{\rm D})-f(v_{\rm S})$ and $H(t)=\int_0^t p$. Then $H(0)=H(\mathcal T)=0$ and $E=\|H\|_\infty$. Each interval where $w>0$ contributes at most $2E$ to the positive variation. On that set $p\ge w^2/2$. Since $\int w=L_{\rm D}-L_{\rm S}$, Cauchy–Schwarz gives $2JE\ge(L_{\rm D}-L_{\rm S})^2/(2\mathcal T)$. The comparator length bound gives $L_{\rm D}-L_{\rm S}\ge(\lambda+o(1))\beta$ uniformly.

For a speed cap $V<1$, put $u=v_{\rm S}$ on the positive set. The bound $f'(v)\ge v$ gives $p\ge uw+w^2/2$. Since $w\le V-u$, this is at least $w^2/[2(1-u/V)]$. Weighted Cauchy–Schwarz on the positive set, enlarging its weight integral to the whole interval, yields
$$
2JE\ge \frac{(L_{\rm D}-L_{\rm S})^2}{2(\mathcal T-L_{\rm S}/V)}.
$$
Among possible single lengths $l<L_{\rm D}$ the quantity $(L_{\rm D}-l)^2/(\mathcal T-l/V)$ decreases in $l$ whenever $V\mathcal T\ge L_{\rm D}$. Indeed its derivative has sign $L_{\rm D}+l-2V\mathcal T<0$. Thus $L_{\mathrm{S,max}}=2\mu\alpha+O(\beta^2/\alpha)$ gives the uniform lower bound with effective time $\mathcal T-2\mu/K$. If $V/\alpha\to\infty$ this reduces to the uncapped constant.

#### An attaining sequence of schedules with finite sign count

Use the retained waist waypoint $P$ for the single route. Its first leg is identical to the first double leg. Let $h$ be the repaired middle length, and let $a_{\rm D},a_{\rm S}$ be the two terminal lengths. Then
$$
h\sim\lambda\beta,\qquad \ell=a_{\rm S}-a_{\rm D}
\sim\frac{\lambda^2\beta^2}{2\mu\alpha}>0.
$$
For the latter formula, on a long section of span $a\sim\alpha$ with endpoint latitudes $w_0,W=O(\beta)$, the graph bounds give $w'=(W-w_0)/a+O(\alpha\beta)$ with zero mean slope error. Expanding and integrating the length density $\sqrt{F(w)^2+\lambda^2(w')^2}$ gives $\mu a+\lambda^2(W-w_0)^2/(2\mu a)+O(\alpha\beta^2+\beta^4/\alpha^3)$. The single terminal leg climbs from zero to $W\sim\beta$. The repaired double terminal leg starts within $O(\alpha^2\beta)$ of $W$ and its angular span differs from the single span by only $O(\alpha\beta^2)$. Subtraction gives the stated positive excess.

Choose a short advance $b=\beta\sqrt{\beta/\alpha}$ on the single terminal leg. Then $\ell=o(b)$ and $b=o(\beta)$. In a central time window let the single route move a total of $b$ beyond $P$, and let the double route move a total of $m=h+b-\ell$ beyond $P$. The latter finishes its middle leg and moves a further $b-\ell$ along its terminal leg. The remaining terminal lengths are now exactly equal. Run both routes together at a common speed on the shared first leg and on these equal remaining lengths. Use speed $\sqrt\alpha$ in the uncapped setting and the given speed $V$ in the capped setting. The time $\tau$ left for the central window tends to $\mathcal T$ or $\mathcal T-2\mu/K$, respectively.

In the central window move only one route at a time. Let $B$ be the smaller root of
$$
\tau=\frac{m^2+b^2}{2B}+B,
\qquad B=\frac{\tau-\sqrt{\tau^2-2(m^2+b^2)}}{2}.
$$
Give each route with central length $l\in\{m,b\}$ total active time $(l^2+B^2)/(2B)$. Its constant active speed $2lB/(l^2+B^2)$ has deficit $B$ over that time. Both speeds are subluminal since $0<B<b<m$. They are $O(\beta)$ and $O(\sqrt{\alpha\beta})$, both $o(\alpha)$, so these motions satisfy every cap under consideration. The common deficit is $B\sim h^2/(2\tau)$.

Split the double route's central movement into $J$ runs, each costing $B/J$ in deficit. Before the first and after the last, let the single route move at its active speed for a deficit of $B/(2J)$ each. Between consecutive double runs, let the single route move for a deficit of $B/J$. Then $H$ alternates between $-B/(2J)$ and $B/(2J)$ and returns to zero. There are exactly $J$ positive intervals of $w$. Thus $E=B/(2J)$, giving the sharp constants. The first legs coincide. The central advances beyond the middle leg are $o(\beta)$, so the position error there is at most $h+o(\beta)$. On the remaining terminal legs, equal arclength increments pair azimuths to accuracy $O(b+\beta^2/\alpha)=o(\beta)$ from the same length-density estimate. All latitudes lie in $[-o(\beta),\beta+o(\beta)]$. The whole-route position error is therefore $(\lambda+o(1))\beta$ by the spatial lower bound.

#### A bounded-acceleration construction

For absolutely continuous speeds with $|v_i'|\le A$, the bounded-variation estimate in the preceding section gives $E\ge (L_{\rm D}-L_{\rm S})^3/(4A\mathcal T^3)$. An upper estimate of that order uses a central window with two comparable positive travel lengths. Start it on the shared first leg at arclength $h/2$ before $P$. End it with the double route at $Q_*$ and the single route a distance $\ell$ beyond $P$. The central travel lengths are then $C_{\rm D}=3h/2$ and $C_{\rm S}=h/2+\ell$. The remaining outer pieces have matching arclengths. Use the same rest-to-rest ramped speed profile on each shared piece, with slopes bounded by $A$ and cruising speed $\alpha^{3/4}$. A ramp takes time $\alpha^{3/4}/A$ and distance $O(\alpha^{3/2}/A)=o(\alpha)$. The total outer travel time tends to zero, so the remaining central duration $\tau$ tends to $\mathcal T$. Under a cap $V/\alpha\to K>2\mu/\mathcal T$ one may use $V$ for the cruise and instead obtains $\tau\to\mathcal T-2\mu/K$.

The affine arclength coupling of the central pieces has position error at most $h+o(\beta)$. At normalized time $s\in[0,1]$, while both routes are on the shared incoming leg their separation is at most their progress difference $s(h-\ell)$. Once the double route starts the middle leg and while the single route is still before $P$, the arclength from one to the other via $P$ is again $s(h-\ell)$. After the single route passes $P$, the distance via $P$ is at most $h+\ell$. The common outer speeds preserve the same leading position bound.

Choose common central deficit $B=4\max(C_{\rm D},C_{\rm S})^2/\tau$. Divide the window into $N$ equal time cells. In each cell use one symmetric triangular speed pulse per route, starting and ending at zero speed, and rest during the unused time. For peak speed $a$, a triangular pulse has deficit per arclength
$$
G(a)=\frac{2}{a^2}\int_0^a f(v)\,dv.
$$
The function is strictly increasing and $G(a)\sim a/3$ at zero, as follows by rescaling the integral to $[0,1]$. For each route choose its peak $a_i$ by $G(a_i)=B/C_i$. The pulse duration $2C_i/(Na_i)$ fits in a cell since $2C_i/(a_i\tau)\to 2C_i^2/(3B\tau)$ to relative error $o(1)$, bounded above by $1/6+o(1)$. The slope magnitude is $Na_i^2/C_i=O(Nh/\tau^2)$. With $N=\lfloor c A\tau^2/h\rfloor$ for a sufficiently small fixed $c>0$, both slopes are bounded by $A$. The peaks are $O(h/\tau)$, below the speed cap when imposed. Concatenating with the outer profiles gives absolutely continuous speeds.

Each route has exactly $B/N$ deficit in each cell, so the total proper times match and $E\le B/N=O(h^3/(A\tau^3))$. The pulse schedules agree with affine progress at the cell endpoints and differ by at most $\max(C_i)/N=o(\beta)$ in between. This preserves the leading whole-route position error and completes the sharp order estimate. The replay evaluates the timing identities and acceleration bound on thin-scale lengths.

#### The least feasible speed cap

For fixed routes of lengths $L_{\rm D}>L_{\rm S}$ put $v=L_{\rm D}/\mathcal T$ and $g(u)=f(u)/u$. Their least feasible common speed cap is exactly
$$
V_* = g^{-1}\left(\frac{L_{\rm D}}{L_{\rm S}}g(v)\right),\qquad
g^{-1}(b)=\frac{2b}{1+b^2}.
$$
Here the argument of the inverse belongs to $(0,1)$ for the short comparable routes. Jensen gives the minimum possible double deficit $L_{\rm D}g(v)$. At cap $V$, the single deficit is at most $L_{\rm S}g(V)$ because $g$ is increasing. Thus $V\ge V_*$. At equality one must attain both extremal deficits. Strict convexity of $f$ forces constant double speed $v$ almost everywhere, and strict increase of $g$ forces the single speed to take values $0,V_*$ almost everywhere. Conversely these speeds realize equal total proper time by choosing active duration $L_{\rm S}/V_*$ for the single route. This duration is strictly below $\mathcal T$, and the rests can be placed between its first departure and arrival.

Optimizing over the same-clock intrinsic right single route replaces $L_{\rm S}$ by its maximum $L_{\mathrm{S,max}}$ in this formula. A maximizer has $\delta=O(\epsilon^2)$. Indeed the length localization already forces near balance. On either local branch the sum of lengths is $\mu[\theta(\tau_1)+\theta(\tau_2)]+O_{C^1(\delta)}(\beta^2/\alpha)$ with $\theta(t)=\arccos(e^{-t})$. The derivative bound follows by differentiating the same long-sectional graph estimate in the split parameter. The scaled latitude endpoints and their split derivatives are bounded, and the angular spans differ from $\theta(\tau_i)$ by $O_{C^1}(\beta^2/\alpha)$. The angle sum is stationary at balance and its second derivative with respect to $\delta$ is negative of order $\alpha$ on a fixed small split interval. Hence every maximizing split is $O(\beta^2/\alpha^2)$. The maximum is achieved since localization confines all maximizing sequences to compact portions of the near-balanced branches. The two reflections of a branch have identical length because the angular reflection fixing the endpoint angular directions preserves the metric. Choose the reflection near $P$. The global cap has the expansion
$$
V_*^{\min}=\frac{L_{\rm D}+(L_{\rm D}-L_{\mathrm{S,max}})}{\mathcal T}+o(\beta)
=\frac{2\mu\alpha+2\lambda\beta}{\mathcal T}+o(\beta).
$$
For the first expansion use $g'(0)=1/2$ and the exact cap equation. For the second use the leading double middle length and the long-section expansion.

For either matching single order with $\delta=o(\epsilon)$, at its exact cap $V_*$ the sharp history error under whole-route position error $(\lambda+o(1))\beta$ is
$$
E=(1+o(1))\frac{\mu\lambda\alpha\beta}{2\mathcal T}.
$$
In particular this holds at the global least cap. There is no restriction on the number of switches for this assertion. At $V_*$ the forced speeds give the exact clock identity
$$
H(t)=g(V_*)\left(\frac{L_{\rm S}}{\mathcal T}t-s_{\rm S}(t)\right),
$$
where $s_{\rm S}(t)$ is the single traveled arclength. Write $a_1,a_2$ for the double outer lengths and $s_1,s_2$ for the single ones. When $\delta=o(\epsilon)$, $s_i=a_i+o(\beta)$ by the long-leg and split expansions. Also $a_i\sim\mu\alpha$, $h\sim\lambda\beta$ and $\Delta=L_{\rm D}-L_{\rm S}\sim h$. At the endpoint of the middle leg opposite the single waypoint latitude, the sharp position constraint forces the single position within horizontal distance $o(\beta)$ of $P$. To see this, any competitive point is $O(\beta)$ from $P$ and has the waypoint latitude plus $o(\beta)$ by the long-leg slope bound. The latitude gap is already $\beta+o(\beta)$, and the locally weighted Euclidean distance then forces the horizontal gap to be $o(\beta)$. The single waypoint has horizontal offset $o(\beta)$, so $s_{\rm S}=s_1+o(\beta)$ at that time. The opposite endpoint time is $a_1/v$ or $(a_1+h)/v$. Substituting into the clock identity gives respectively $-g(V_*)h/2+o(\alpha\beta)$ or $g(V_*)h/2+o(\alpha\beta)$. This yields the lower bound.

For the upper bound, synchronize the two outer windows to the double route running at $v$ and hold the single waypoint through the double middle window. On each outer window the single assigned mean speed is $v(s_i/a_i)=v+o(\beta)$, below $V_*=v+\Delta/\mathcal T+o(\beta)$. Follow this affine arclength schedule to uniform error $o(\beta)$ using $0,V_*$ on each small time cell with the exact assigned travel at its endpoints. The two routes then have the whole-route position coefficient $\lambda$. At the first and second double joins the clock identity gives the two values $-g(V_*)h/2+o(\alpha\beta)$ and $g(V_*)h/2+o(\alpha\beta)$. The affine arclength interpolation makes $H$ linear between the corresponding observation times, and replacing it by the $0,V_*$ schedule costs $o(\alpha\beta)$ in $H$. Since $g(V_*)\sim\mu\alpha/\mathcal T$, this attains the sharp value.

### The transition just above the least speed cap {#ou-rh-waist-one-join-critical-speed}

Keep the repaired thin middle-axis pair, the same reset clock, common arrival time $T$, and exact common total proper time. Let $h$ be the double middle-leg length, $v=L_{\rm D}/T$ and $V_*^{\min}$ the least feasible common cap over single-join competitors. Set
$$
\theta_\alpha=\frac{(V-V_*^{\min})L_{\rm D}T}{h^2}\longrightarrow\theta\in[0,\infty].
$$
Among schedules with the sharp leading whole-route distance $(1+o(1))h$, the least leading normalized error in accumulated proper time is
$$
\frac{\inf E}{vh}=\frac{(1-\sqrt\theta)_+}{4}+o(1),
\qquad E=\sup_t|\tau_{\rm D}(t)-\tau_{\rm S}(t)|.
$$
For fixed $\theta>1$, the retained waist route admits arbitrary finite exact clock observations and arbitrarily small uniform clock error at the same position precision. In particular, excess cap of order $\beta$ is already above the transition, which takes place on the smaller scale $h^2/(L_{\rm D}T)$.

#### Dependence on the single-join length

The whole-route formula forces $\delta=o(\epsilon)$ and selects the matching reflection when the position error is $(1+o(1))h$. All these single routes have the same length up to $o(\beta^2/\alpha)$. For a long leg with latitude increment $\Delta w$, its normal angle $\vartheta$ and angular span $a$ satisfy $\vartheta-a=(\Delta w)^2/(2\alpha)+o(\beta^2/\alpha)$. This follows by expanding the normal dot product $\sin w_0\sin w_1+\cos w_0\cos w_1\cos a$. The body length is $\mu a+\lambda^2(\Delta w)^2/(2\mu\alpha)+o(\beta^2/\alpha)$. The sum of the two squared latitude increments is $\beta^2+o(\beta^2)$ in either order. The sum of the normal angles differs from its balanced value by $O(\alpha\delta^2)=o(\beta^2/\alpha)$. Adding the two lengths thus gives the same expansion throughout the sharp position class. The length maximizer has a matching representative with $\delta=O(\epsilon^2)$, as does the retained waist route. In the exact cap formula $g^{-1}(L_{\rm D}g(v)/L_{\rm S})$, the derivative with respect to $L_{\rm S}$ is $-1/T+o(1)$. Consequently the individual least caps of both routes differ from $V_*^{\min}$ by $o(h^2/(L_{\rm D}T))$. The individual cap can be used in all estimates below without changing $\theta$.

#### Clock lower bound from the opposite-height join

Write $f(u)=1-\sqrt{1-u^2}$ and $g(u)=f(u)/u$, with $g(0)=0$. Strong convexity $f''\ge1$ and the single-route deficit bound $L_{\rm S}g(V)$ give
$$
\int_0^T(v_{\rm D}-v)^2\,dt
\le 2 L_{\rm S}\bigl(g(V)-g(V_*)\bigr)
=(\theta+o(1))h^2/T
$$
when $\theta$ is finite. In particular, each double join time tends to $T/2$. This follows since uniform arclength departure from $vt$ is $O(h)$ by Cauchy–Schwarz and both double outer lengths are asymptotic to $L_{\rm D}/2$.

For the waist-first order take the prefix $I$ ending at the second double join. For the height-first order take the suffix $I$ starting at the first double join. The position bound forces the single position at the relevant join time to have arclength $s_1+o(h)$, where $s_1$ is its first leg length. Indeed any competitive single point lies within $O(\beta)$ of $P$, where its latitude is its waypoint latitude plus $o(\beta)$. The latitude discrepancy at this join already accounts for $h+o(h)$, so the horizontal discrepancy must be $o(\beta)$. Each outer length difference is $o(h)$. Thus the double travel on $I$ exceeds the single travel by $h+o(h)$. Write $\tau=|I|$ and $q=\int_I(v_{\rm D}-v)$. As the deviation integrates to zero on $[0,T]$, the centered indicator of $I$ and the variance estimate give $|q|\le(\sqrt\theta/2+o(1))h$.

Let $A_{\rm D},A_{\rm S}$ be the traveled lengths on $I$ and $H_I$ the double-minus-single deficit there. The tangent lower bound for $f(v_{\rm D})$ and the cap bound for $f(v_{\rm S})$ give
$$
H_I\ge g(V)(A_{\rm D}-A_{\rm S})
  +\bigl(f(v)-v g(V)\bigr)\tau
  +\bigl(f'(v)-g(V)\bigr)q.
$$
Here $g(V)\sim v/2$, $g(V)-g(v)\sim h/(2T)$ and $f'(v)-g(V)\sim v/2$. The lower bound is therefore $(1-\sqrt\theta)vh/4+o(vh)$. The interval deficit is the cumulative difference at the join for a prefix and its negative for a suffix, so $E$ bounds it above. Nonnegativity supplies the positive part and also the lower bound for $\theta=\infty$.

#### Schedules attaining the coefficient

Use the retained waist route. Let $a$ and $c$ be the outer double lengths, and $c+\ell$ the single terminal length. Its first length is $a$. For $\theta>0$ choose a fixed $0<y<\min(\sqrt\theta,1)$, then let $y$ approach that upper endpoint after taking the short-span limit. Run the double route at $u=v-yh/T$ through its second join at $t_Q=(a+h)/u$. Run its terminal leg at $c/(T-t_Q)=v+(y+o(1))h/T$. These speeds are at most $V$. The double deficit exceeds $Tf(v)$ by $(y^2+o(1))h^2/(2T)$ from the Taylor expansion at $v$ and the zero mean of the speed deviation. Thus its deficit is strictly less than $L_{\rm S}g(V)$. Let $\widehat V$ be the single pulse speed whose deficit per length is that double deficit divided by $L_{\rm S}$. Then $\widehat V\le V$ and $\widehat V=v+h/T+o(h/T)$.

Advance the single route linearly in arclength to its waypoint by $t_Q$, and then linearly to arrival. Its mean speeds are $ua/(a+h)$ and $(c+\ell)/(T-t_Q)$, both below $\widehat V$ for fixed $y<1$. Replace each affine advance by motion at $0$ and $\widehat V$ in fine cells, preserving arclength at every cell boundary. During the first double leg the mean arclength lag is at most $h$. During the middle leg, at fraction $r$ of its length, the distance via $P$ is at most $rh+(1-r)ah/(a+h)\le h$. Afterward the angular discrepancy is $o(h)$ from the same terminal arclength comparison. The replacement can cost only $o(h)$ in position. The affine cumulative deficit is linear in each of the two time windows, starts and ends at zero, and has value $(1-y)vh/4+o(vh)$ at $t_Q$. This value follows by expanding the preceding tangent expression, with an error $O(h^2/T)=o(vh)$, since the double prefix has constant speed and the single uses its maximum deficit per length at $\widehat V$. The fine cells add only $o(vh)$ to the history error. This gives the upper coefficient, including zero when $\theta\ge1$. At $\theta=0$ use a length-maximizing single route at its exact least cap and the earlier least-cap schedule.

#### Finite exact observations above the transition

Still use the retained waist route and put $\Delta=h-\ell=L_{\rm D}-L_{\rm S}$. Pair successive lengths $(a,h,c)$ of the double route with $(a-\Delta,h,c)$ of the single route. Its first piece ends $\Delta$ before $P$ and its middle piece ends $\ell$ beyond $P$. Equal-speed motion on the last two pairs has equal deficits identically and preserves the leading position bound. On the first pair the double route can run at $g^{-1}((1-\Delta/a)g(V))$ and the single route can make exactly $a-\Delta$ travel using $0,V$. The least total duration of this construction is
$$
F(V)=T_0(V)+\frac{\Delta^2}{2g(V)}\left(\frac1{a-\Delta}-\frac1{L_{\rm S}}\right),
\qquad T_0(V)=\frac{L_{\rm D}^2+[L_{\rm S}g(V)]^2}{2L_{\rm S}g(V)}.
$$
In fact a paired piece with longer and shorter distances $M,m$ at cap $V$ requires time $(M^2+[m g(V)]^2)/(2m g(V))$ to match deficits at the extrema. Subtracting the same formula for the aggregate lengths yields the displayed difference. At $V_*$ one has $T_0(V_*)=T$. Since $a\sim L_{\rm D}/2$, $T_0'(V)\sim-T/v$ throughout this cap window, and $\Delta\sim h$, the duration is
$$
F(V)=T+(1-\theta+o(1))h^2/(L_{\rm D}v).
$$
For fixed $\theta>1$ there is strict spare time, which can be spent in a common rest. On the first pair prescribe the single travel proportional to time on an arbitrarily fine partition including all specified observation times. Use $0,V$ within each cell. The paired deficits agree exactly at all cell boundaries because the double speed was chosen by its deficit per length. The uniform clock error within cells tends to zero with the mesh while the uniform position error approaches that of the affine arclength pairing. This proves the stated finite-observation result.

#### Positive variation with a finite sign count

Throughout the narrow window with finite $\theta$, the cumulative deficit has total positive variation $(1+o(1))vh$. In fact the single deficit attains its upper cap value $L_{\rm S}g(V)$ up to $O(h^2/T)$ by the same strong convexity bound. As $g'(u)\ge1/2$, this implies
$$
\int_0^T v_{\rm S}(V-v_{\rm S})\,dt=O(h^2/T).
$$
Let $\eta=\sqrt{h/L_{\rm D}}$ and $M=\{t:v_{\rm S}\le\eta V\}$. On the complement of $M$, the integral of $V-v_{\rm S}$ is $O(h^2/(\eta V T))=o(h)$. The integral over the whole time interval is $VT-L_{\rm S}=(2+o(1))h$. Hence $|M|=(2+o(1))h/V$. The double speed variance estimate gives $\int_M|f(v_{\rm D})-f(v)|=o(vh)$, by Cauchy–Schwarz on $M$ and $f'(u)=O(V)$ under the cap. Also $\int_M f(v_{\rm S})=o(vh)$ because its speed is at most $\eta V$ there. On the complement the positive deficit integrand is at most $f(V)-f(v_{\rm S})$, whose integral is $o(vh)$. Thus $\int_0^T(f(v_{\rm D})-f(v_{\rm S}))_+=(1+o(1))vh$.

If the positive speed difference occupies at most $J$ intervals, each contributes at most $2E$ to this variation. At the sharp position precision we therefore have the joint bound
$$
\frac{E}{vh}\ge(1+o(1))\max\left(\frac{(1-\sqrt\theta)_+}{4},\frac1{2J}\right)
$$
for fixed finite $J$. In particular the zero leading clock error above the transition requires an increasing sign count. The joint bound gives necessary conditions on the envelopes across the two joins and on the amount of deficit that each positive interval can carry.

At the exact least cap, one positive interval gives a sharp joint result. The best position error then has coefficient $\sqrt5/2$ in units of $h$, and the best clock error is $(1/2+o(1))vh$. Both are attained by the same schedule. At this cap the double speed is $v$ and the single speed is $0$ or $V_*$. One positive interval therefore means a single rest of duration $R=T-L_{\rm S}/V_*$. The cap expansion gives $vR=(2+o(1))h$ and $V_*/v=1+(1+o(1))h/L_{\rm D}$.

For the spatial lower bound take a matching single route with waypoint arclength $s_1=a+o(h)$, where $a$ is the first double leg length. A competing route with $O(h)$ position error at the global least cap has such a waypoint by length maximization and spatial localization. It suffices to use the waist-first order, since reversing both routes and reflecting the latitude coordinate in the leading local model exchanges the orders. If the rest occurs on or before the single waypoint, consider the single route's departure from that waypoint after its rest. The double progress there is $v(s_1/V_*+R)=a+(3/2+o(1))h$. Thus its horizontal separation beyond the middle leg is $(1/2+o(1))h$ and its latitude separation in body distance is $(1+o(1))h$. If the rest is beyond the waypoint and starts before the double reaches its second join, its arclength $r$ lies within $O(h)$ of $s_1$. At release the double progress is $v(r/V_*+R)=r+(3/2+o(1))h$, giving the same two separation components. If the rest starts later, the second double join already finds the single route ahead of its waypoint by $(3/2+o(1))h$, giving a larger error. These comparisons use the weighted local product norm and the long-leg latitude bounds. They give the lower coefficient $\sqrt5/2$.

For attainment, hold the single waypoint in the sole rest interval. At its start the double route is approximately $h/2$ short of $P$, and at release it is $h/2$ beyond the middle leg. Before the rest, the first legs match to horizontal accuracy $h/2+o(h)$ and latitude accuracy $o(h)$ in body distance. During the rest the middle drift is $o(h)$, and the distance is bounded by the maximum of the incoming, middle and outgoing endpoint distances in the local product norm. After release the horizontal discrepancy is $h/2$ times the remaining-time fraction up to $o(h)$, by the common endpoint and the constant active speeds. The latitude discrepancy in body distance is $h$ times that fraction up to $o(h)$, by the long graph estimate. The same spatial bound thus holds throughout. The rest contributes positive clock variation $f(v)R=(1+o(1))vh$, so any single rest forces $E\ge(1/2+o(1))vh$. Holding at the waypoint starts that rest at time $T/2+o(1)$, where the negative clock drift has accumulated $-vh/2+o(vh)$. Its value at release is $vh/2+o(vh)$ and all active-leg drift is decreasing. This attains the two coefficients jointly. The statement also applies at an individual least cap within the matching $\delta=o(\epsilon)$ class.

At this same exact cap, two rests suffice for the optimal position coefficient $1$, and the sharp clock coefficient at that position precision is $1/2$. Three rests reduce the clock coefficient to $1/4$, which is the unrestricted optimum at this cap. For the lower bound with two rests, the single route must be at arclength $s_1+o(h)$ at the second double join time $t_Q=(a+h)/v$. If $R_Q$ denotes its total rest before that time, then $vR_Q=(3/2+o(1))h$ and $v(R-R_Q)=(1/2+o(1))h$. Any rest crossing $t_Q$ can continue only for $o(h/v)$ past $t_Q$, since the double route then moves along its outgoing horizontal direction while the single route is held near its waypoint, with latitude separation $h+o(h)$. The positive residual rest thus requires a distinct interval after $t_Q$. All rest of leading size before $t_Q$ is consequently in one interval. If that rest ended at a time $t$ with $t/T\le1/2-\eta$ for fixed $\eta>0$, both routes would still be on their incoming legs and their progress difference would be $(3/2-t/T+o(1))h$. This would exceed the position tolerance. Its end, and hence its start, is at time $T/2+o(1)$. Before it the single route is always at $V_*$, so $H$ at its start is $-vh/2+o(vh)$.

For the two-rest witness, hold the single waypoint from its first passage until $t_Q$. Place the remaining rest starting at $3T/4$. Before the first rest the incoming separation is at most $h/2+o(h)$, and during it the distance via $P$ or the middle leg is at most $h+o(h)$. The first rest ends at $t_Q$ with both horizontal projections at $P$ up to $o(h)$. Until the last rest the horizontal lag in units of $h$ grows in magnitude from zero to $1/4+o(1)$. At this last rest the lag changes from $-1/4$ to $1/4$ up to $o(1)$ and the latitude difference in body distance is $h/2+o(h)$. Thereafter both lag and latitude difference decrease in magnitude to zero. The weighted norm before the last rest is bounded by its endpoint maximum since both leading components are affine in time. The clock difference reaches $-vh/2+o(vh)$ before the first rest, and reaches $vh/4+o(vh)$ after each rest. To attain the lower clock coefficient with three rests, use the same final rest, add a rest of duration $h/v$ at $T/4$, and defer the waypoint rest start to the resulting single passage time $s_1/V_*+h/v$. It still ends at $t_Q$ and its duration is $(1/2+o(1))h/v$. The incoming lag never exceeds $3h/4+o(h)$ and the single route approaches $P$ during the first part of the double middle leg. Across that part the distance via $P$ is at most $h+o(h)$. All clock extrema are now bounded by $vh/4+o(vh)$. The general clock lower bound at the exact cap gives equality of the leading coefficient. Time reversal gives the same statements for the other matching order.

### The finite sign-count frontier under a near-minimum cap {#ou-rh-waist-one-join-finite-sign}

Keep the repaired thin middle-axis routes and the position error $(1+o(1))h$ from the critical-speed comparison. Use $v=L_{\rm D}/T$ and $\theta=\lim(V-V_*^{\min})L_{\rm D}T/h^2$. Require exact equal total proper time and at most $J$ positive intervals of $v_{\rm D}-v_{\rm S}$ up to null sets. The sharp leading tradeoff between $\theta$ and a clock error at most $(e+o(1))vh$ is as follows. Define
$$
F(b)=2b^2+\frac{2(1-b)^2}{\sqrt{1-(1-b)^2}}-1,
\qquad 0<b\le1.
$$
For $J=1$, $e\ge1/2$ is necessary, and the required $\theta$ is the minimum of $F(b)$ on $[1-e,e]\cap(0,1]$. The minimum feasibility threshold for one positive interval is about $0.05829447$. It occurs at the unique minimizer $b_*\simeq0.55612277$. Once $\theta\ge F(1/2)=1/\sqrt3-1/2$, the minimum $e$ is $1/2$.

For $J\ge2$, put $e_0=1/(2J)$ and $e_c=1/(2J-1)$. The least $\theta$ required for a given $e$ is

| Clock coefficient | Minimum $\theta$ |
| --- | --- |
| $e<e_0$ | $+\infty$ |
| $e_0\le e<e_c$ | $F(1-e)$ |
| $e\ge e_c$ and $J=2$ | $(1-2e)_+^2$ |
| $e\ge e_c$ and $J\ge3$ | $(1-4e)_+^2$ |
These are sharp leading coefficients, including at the boundaries in the asymptotic position class. In particular two positive intervals reach $e=1/4$ at $\theta=F(3/4)=1/8+1/(2\sqrt{15})$. A single positive interval can include two stretches of rest connected by motion during which the double route is slightly faster.

For $0\le\theta<1$, the least fixed interval count that attains the unrestricted clock coefficient is
$$
J_{\min}(\theta)=\left\lceil\tfrac12+\frac{2}{1-\sqrt\theta}\right\rceil.
$$
Indeed at the unrestricted coefficient $e=(1-\sqrt\theta)/4$, the plateau energy $F(1-e)$ exceeds $(1-4e)^2=\theta$. The separate-interval profile therefore requires $e\ge1/(2J-1)$, which gives this count and implies $J\ge3$. At $\theta\ge1$ every fixed interval count gives a positive clock coefficient.

#### Progress and clock offsets in the limit

Normalize coordinate time by $x=t/T$ and define $B_\alpha=(Vt-s_{\rm D}(t))/h$ and $W_\alpha=(Vt-s_{\rm S}(t))/h$ from the traveled arclengths. These are nondecreasing. The variance estimate gives uniform convergence on a subsequence of $B_\alpha$ to a continuous function $B$, with $B(0)=0$, $B(1)=1$ and $\int_0^1(1-B')^2\,dx\le\theta$. The total increase of $W_\alpha$ tends to $2$. In integrated form, the cap deficit estimate and the Taylor expansion of $f(v_{\rm D})$ at $V$ give uniformly
$$
H/(vh)=W_\alpha/2-B_\alpha+o(1).
$$
Indeed the single deficit differs from $g(V)s_{\rm S}$ by at most $O(h^2/T)$ on every prefix. The double expansion about $V$ has integrated remainder of the same order.

The limiting positive intervals carry all the increase of $W$, and $B$ is constant on each. Outside the positive set, on times with $v_{\rm D}\ge V/2$ the integral of $V-v_{\rm S}$ is $O(h^2/(TV))$ by the bound on $\int v_{\rm S}(V-v_{\rm S})$. On the remaining times the variance bounds their measure by $O(h^2/(TV^2))$, giving the same integral bound. On the positive set let $M=\{v_{\rm S}\le\sqrt{h/L_{\rm D}},V\}$. It has measure $O(h/V)$. The integral of $V-v_{\rm D}$ there is $o(h)$ by the variance bound and Cauchy–Schwarz. Outside $M$ it is bounded by the corresponding single deficit of arclength, also $o(h)$. This proves the two assertions after taking subsequences of the finitely many interval endpoints. A limiting interval may be a point. Its increase of $W$ must still obey the bound $4e$, obtained from the clock values at the two ends of the actual interval.

It suffices to consider the waist-first order. Time reversal exchanges the two orders in the leading geometry and preserves both the number of positive intervals and the norms. At the second double join, whose time divided by $T$ tends to $1/2$, the single progress is its waypoint arclength up to $o(h)$. Writing $b=B(1/2)$, the actual value of $W_\alpha$ at that join therefore tends to $1+b$. This remains the appropriate trace if $W$ jumps at $1/2$. For macroscopic times $x<1/2$ the spatial bound requires $|W-B|\le1$. For $x>1/2$ it requires
$$
(W-B-1)^2+4(1-x)^2\le 1.
$$
Here the signed outgoing horizontal gap is $(W-B-1)h$ and the latitude gap in body distance is $2(1-x)h$. The angular projections and physical arclength agree to $o(h)$ for paired progress along each long leg. The latitude slope estimate gives the linear height profile to the same precision. These conditions apply to the limiting values on either side of each increase of $W$. In particular a last positive interval containing the second join, with constant $B=b$ and end at $r$, must satisfy
$$
r\ge r_b=1-\tfrac12\sqrt{1-(1-b)^2}.
$$
At its end $W=2$ and the horizontal gap is $(1-b)h$. Jensen on the intervals before and after that plateau gives energy at least $b^2/(1/2)+(1-b)^2/(1-r)-1\ge F(b)$.

#### Necessary energy for a given clock bound

With one positive interval and $0<b<1$, the join trace $1+b$ forces that interval to contain the join in the limit. The clock values before and after its full increase are $-b$ and $1-b$. The case $b=1$ has the same lower bounds, including energy at least $1$. The case $b=0$ requires a plateau ending at $1$ with $B$ still zero, which is impossible at bounded energy. This gives the stated minimization of $F$. Strict convexity of $F$ follows by differentiating it twice, and its derivative at $1/2$ is negative. Its unique minimizer is above $1/2$, so the least required clock coefficient decreases from $b_*$ at minimum feasibility to $1/2$ at $F(1/2)$.

For $J\ge2$, the total increase $2$ and the interval bound $4e$ give $e\ge e_0$. At the second join the clock is $(1-b)/2$, so $b\ge1-2e$. If $e<e_c$, the first $J-1$ intervals carry at most $4(J-1)e<2-2e\le1+b$. Thus the trace at the join is in the last interval or after it. If it is after, $b=1$ and the energy is at least $1$. In the interval case its final clock value $1-b$ also requires $b\ge1-e$. The bound $F(b)\ge F(1-e)$ follows since $F$ is increasing on $[2/3,1]$. This proves the second row for all $J\ge2$.

For $J\ge3$ and $e\ge e_c$, the general lower bound $b\ge1-2e$ and Jensen on both halves give $(1-4e)_+^2$ for the energy. For $J=2$ there is a further restriction. If the join trace is inside the first interval then $b$ is its plateau value, and the clock before that interval is $-b$, so $b\le e$. If the trace lies between the intervals, the first carries $1+b$ at a plateau value $b_1\le b$. The pre-join position condition requires $1+b-b_1\le1$ if that interval ends at a macroscopic time below $1/2$. If it ends at limiting time $1/2$, continuity of $B$ gives $b_1=b$ directly. Thus $b\le e$ in either situation. If the trace lies in or after the last interval then $b\ge1-e$ as above. Therefore $\theta\ge(1-2e)_+^2$ by the half-interval energy bound.

#### Profiles attaining the energy bounds

For one interval choose $b$ in the minimizing range and choose $B$ linear from $0$ to $b$ on the first half, constant until $r_b$, and linear to $1$ afterward. A rest near the second join increases $W$ from zero to $1+b$. A rest ending near $r_b$ adds $1-b$. The two rests lie in the same positive interval, with $B$ constant. The incoming lag before the first rest is at most $b$ in magnitude and the later rest respects the outgoing position norm at $r_b$. The clock extrema are $-b$ and $1-b$.

For $J\ge2$ and $e_0\le e<e_c$, choose $b=1-e$ and the same plateau from $1/2$ to $r_b$. Split mass $m=2-4e$ equally into $k=J-1$ earlier rests, the $i$th at $B=i m/(2k)-e$. These $B$ values are positive and strictly below $b$, and the clock after each rest is $e$. Before each rest the clock is at least $-e$ since $m/k\le4e$. The pre-join position bound holds because the lag after each such rest is at most $1$. The last positive interval begins near the second join. Its first rest reaches mass $1+b$ by that join, and its final rest ends at $r_b$ with $W=2$. The clock rises from $-e$ to $e$ over the interval. The position inequalities hold on both sides of the plateau by construction.

For $J=2$ and $1/3\le e\le1/2$, take $b=e$ and use $B$ linear on each half from $0$ to $b$ to $1$. One rest near the second join gives mass $1+b$. The other is at $x=7/8$, where $B=(3+b)/4$, and completes mass $2$. The clock extrema have magnitude at most $e$ and the outgoing position condition holds. For $J\ge3$ and $e_c\le e\le1/4$, use $b=1-2e$ and the same half-linear $B$. Split the pre-join mass $1+b$ equally into $k=\lceil(1+b)/(4e)\rceil\le J-1$ rests at $B=i(1+b)/(2k)-e$. The last such rest has plateau value $b$ and transmits the required mass by the second join. Use one final rest at $x=7/8$ as before. All pre-join clock values lie between $-e$ and $e$, and after each earlier rest the lag is at most $B+2e\le1$. The clock at the second join is $e$. In both constructions the outward lag from the second join to the final rest is affine and the latitude decreases linearly. The corresponding norm is bounded by its endpoint maximum. The last rest adds mass $1-b$, and at $x=7/8$ the norms on both sides are strictly below $1$. Afterward both components decrease to zero. Larger $e$ are attained by the same profiles at $1/2$ or $1/4$, respectively.

#### Exact timing and deficit matching

Use the retained waist route, whose exact least cap agrees with the global reference to the required order. The following realization uses an effective cap $U$ between its least cap and $V$. Set the single speed to $U$ outside rests and outside any long positive interval. If a long interval connects two rests, use $U-\zeta$ on the connection with a positive $\zeta=o(h^2/(L_{\rm D}T))$. Set the double speed to $U$ throughout each short rest and throughout the long positive interval. For each earlier rest of mass $m_i$ use duration $m_i h/U$, placed at its prescribed macroscopic time. Begin the rest near the join when the single route first reaches its waypoint. On the remaining portions of the prefix use one constant double speed so that its cumulative loss from $U$ at that time is exactly $bh$. The double route is then at arclength $a_1+(m_{\rm prior}-b)h$, where $m_{\rm prior}$ is the sum of the earlier masses. Hold the single route until the double route reaches its second join at $a_1+h$. This takes positive time since $m_{\rm prior}<1+b$. Before that hold, the single route either reaches its waypoint just before the first double join, or approaches it during the middle leg. If it approaches during the middle, its remaining incoming distance plus the double progress on the middle is at most $h+o(h)$ because the active speeds differ by $o(v)$. If it arrives early, the distance decreases during the remaining incoming section and then increases to $h+o(h)$ along the middle leg. Thus the local construction respects the spatial bound at the turn.

For a long positive interval choose its end at time $rT$ and put the last rest immediately before it. Its duration is determined by $L_{\rm S}$, and is $(1-b+o(1))h/U$. On the intervening motion the single speed is $U-\zeta$. For the other profiles place the final rest at $7T/8$, choose its duration from $L_{\rm S}$ and use no intermediate slowing. After the join rest, outside the remainder of a long positive interval or the short final rest, choose the constant double speed from its remaining distance and arrival time. Each such outside speed is below the single speed since the remaining loss from $U$ there is $(1-b+o(1))h$. The prefix outside speed is likewise below the single speed. Thus the number of positive intervals is the number prescribed by the profiles, including the connection inside a long positive interval. All stop durations are positive for the strict parameter choices. These formulas make the traveled lengths and arrival times exact.

For each fixed profile the resulting total double deficit is $Tf(v)+(\Theta+o(1))h^2/(2T)$, where $\Theta$ is its energy $\int(1-B')^2$. The total single deficit is $L_{\rm S}g(U)+o(h^2/T)$. Its deviation from the upper cap value is only from the connection with speed $U-\zeta$. These integrated deficits are continuous in $U$. At the exact least cap their difference is nonnegative by the cap inequality, and at an available cap with $\theta>\Theta$ it is strictly negative. Hence some effective cap yields exact equality. The position and clock estimates converge to those of the profiles with the short rests resolving their jumps. At a boundary one can approach the target coefficient with strict energy slack. If necessary shorten the post-join plateau by a vanishing normalized time to gain strict slack, with only $o(h)$ added to the position bound. At $\theta=0$, $J\ge2$, use the exact least-cap constructions. This gives the claimed sharp frontier. The replay evaluates the lifted profiles and their timing on thin-scale lengths.

### The speed cap with bounded tangential acceleration {#ou-rh-waist-one-join-acceleration-cap}

Keep the repaired thin middle-axis routes, equal reset clock and fixed arrival time $T$. Let $h$ be the double middle-leg length, $v=L_{\rm D}/T$, and impose $|v_i'|\le A$ for fixed $A>0$ on the absolutely continuous scalar spatial speeds. Endpoint speeds are free. In the native thin regime $h\asymp\alpha^3$ and $v\asymp\alpha$. For exact common total proper time, the least common speed cap with only endpoint time information satisfies
$$
V-v=(1+o(1))\frac{(3vh/\sqrt{2A})^{2/3}}{T}.
$$
If the schedules must also keep the maximum simultaneous position error $(1+o(1))h$, the least speed excess has the sharp order
$$
V-v\asymp \frac{v\sqrt{h/A}}{T}.
$$
The first formula includes its coefficient. The second gives matching orders at the optimal leading position precision.

#### The endpoint time constraint

Put $f(u)=1-\sqrt{1-u^2}$ and let $q_i=V-v_i\ge0$. These functions are $A$-Lipschitz. Write $m_i=\int_0^T q_i$ and $\Delta=L_{\rm D}-L_{\rm S}$, so $m_{\rm S}-m_{\rm D}=\Delta\ge(1+o(1))h$. For a nonnegative $A$-Lipschitz function with mass $m\downarrow0$, its least value $q_0$ is at most $m/T$. If its maximum is $Q$, integrating along a segment from the least to the greatest value gives, for every nonnegative $\psi$ on $[q_0,Q]$,
$$
\int_0^T\psi(q(t))\,dt\ge A^{-1}\int_{q_0}^Q\psi(s)\,ds.
$$
This follows by applying the chain rule to an antiderivative of $\psi$ along that segment. First use $\psi(s)=s$ to bound $Q=O(\sqrt{Am}+m/T)$. Then use $\psi(s)=Qs-s^2$ to get $\int q^2\le Qm-Q^3/(6A)+o(\sqrt A m^{3/2})$. Maximizing the cubic in $Q$ gives
$$
\int_0^T q^2\le (1+o(1))\frac{2\sqrt{2A}}{3}\,m^{3/2}.
$$
The one-sided triangle $q(t)=(\sqrt{2Am}-At)_+$ realizes the leading bound exactly for small $m$.

Let $\bar v_{\rm S}=L_{\rm S}/T\le v$. Jensen gives double deficit at least $Tf(v)$. The single variance is at most the bound on $\int q_{\rm S}^2$ above. Since $f''=1+O(V^2)$ on the speed range, equal total deficits require
$$
Tf(v)-Tf(\bar v_{\rm S})\le (1+o(1))\frac{\sqrt{2A}}3 m_{\rm S}^{3/2}.
$$
For fixed $V$, the maximum single deficit among all absolutely continuous speeds with a given integral is nondecreasing in that integral. If a shorter route attained the desired deficit, replace its speed by $\min(V,v_{\rm S}+c)$ for some $c\ge0$ until its integral is $L_{\mathrm{S,max}}$. This map preserves the acceleration bound, increases the deficit, and is feasible because $L_{\mathrm{S,max}}<L_{\rm D}\le VT$. Therefore cap feasibility implies that at length $L_{\mathrm{S,max}}$ the upper deficit bound is at least $Tf(v)$. It suffices to consider $V-v=O((vh/\sqrt A)^{2/3}/T)$ for the lower bound. At the maximal single length, $\Delta=L_{\rm D}-L_{\mathrm{S,max}}\sim h$, so $Tf(v)-Tf(\bar v_{\rm S})\sim vh$ and $m_{\rm S}=T(V-v)+O(h)$. The displayed estimate then gives the first coefficient.

For attainment take the retained waist route, for which $\Delta\sim h$. Run the double route uniformly at $v$ and use the one-sided triangle for $q_{\rm S}$ with mass $m$. Set $V=(L_{\rm S}+m)/T$. Its peak defect is $o(v)$ at the required scale since $h=o(v^2)$, so these speeds are positive and subluminal. The single deficit varies continuously with $m$. Its excess over $Tf(L_{\rm S}/T)$ is $(1+o(1))\sqrt{2A}m^{3/2}/3$ by the variance expansion. Hence masses a fixed factor below and above $(3vh/\sqrt{2A})^{2/3}$ bracket exact common proper time. Letting that factor tend to one gives the claimed coefficient.

#### Additional cost of the whole-route position constraint

Any paired schedule within $O(h)$ has $|s_{\rm D}(t)-s_{\rm S}(t)|=O(h)$ uniformly. By the whole-route localization, its waypoint has angular offset $O(\beta)$ and both long legs match the double angular axes to this accuracy. For corresponding legs the projected angular progress differs by $O(h)$ and its conversion to body arclength costs only $O(\beta^2/\alpha)=o(h)$. When the two paired points lie on different legs, their projections can be close only within $O(h)$ of the turn by the transverse angular directions. The same holds if one point is on the middle leg. This proves the relative progress bound. The difference $d=v_{\rm D}-v_{\rm S}$ is $2A$-Lipschitz. Starting at a point with magnitude $|d|$, a one-sided interval of length $|d|/(4A)$ has the same sign and at least half that magnitude. For the small speeds this interval fits on one side. The progress bound then yields $\|d\|_\infty=O(\sqrt{Ah})$.

In this position class $\Delta\sim h$. Define $F_V(q)=f(V-q)-f(V)+f'(V)q$. The equality of total deficits gives $\int(F_V(q_{\rm S})-F_V(q_{\rm D}))=f'(V)\Delta$. For caps with $V\sim v$ the derivative satisfies $0\le F_V'(q)\le(1+o(1))q$. As $q_{\rm S}-q_{\rm D}=d$, this yields
$$
f'(V)\Delta\le(1+o(1))\frac{\|d\|_\infty}{2}(m_{\rm S}+m_{\rm D}).
$$
Thus $T(V-v)+h$ is at least of order $v\sqrt{h/A}$. The latter dominates $h$ since $h=o(v^2)$ and $A$ is fixed. This proves the position-constrained lower order. Caps farther from $v$ already satisfy the lower order.

#### A position-compatible construction

Use the retained waist route and let $t_P=a_1/v$ be the first double join time. Run the double route uniformly at $v$. For the single baseline speed use $u(t)=v-\Delta\psi(t)/\int\psi$, where $\psi$ is one on $[0,t_P/2]$, decreases linearly to zero at $t_P$, and stays zero. It has exact length $L_{\rm S}$ and spends both the middle and terminal windows at speed $v$. At the first double join its progress is $\Delta$ behind $P$. At the second it is $\ell=h-\Delta=o(h)$ beyond $P$, and the remaining outer lengths match. Its baseline deficit is below the double deficit by $(1+o(1))v h$. During the first window the progress lag is at most $\Delta$. During the middle it is at most $h+o(h)$ in spatial distance by comparison via $P$. On the last window the angular separation is $o(h)$ and the height gap is at most $h+o(h)$. The sharp position coefficient is therefore one.

Add an arclength-preserving speed perturbation on an early shared interval of length $L=t_P/4$. The baseline there is constant and its position distance is at most $h/3+o(h)$. Set $d_0=\sqrt{Ah}/8$ and use $N=\lceil 4Avh/d_0^3\rceil$ equal cells of width $\tau=L/N$. In each cell add a nonnegative triangular function of width $\tau$ and peak $p=4d_0^2/(A\tau)$, minus a centered triangular dip of peak $d_0$, width $4d_0/A$, and slope magnitude $A/2$. Both functions have the same area $2d_0^2/A$, so each cell retains its original travel length and the maximum intermediate position shift is at most $h/32$. The dip fits inside the cell for small spans, $p=O(v\sqrt{h/A}/T)$, $p/d_0\to0$, and the total slope magnitude is at most $A/2+2p/\tau<A$. Speeds stay positive because $d_0=o(v)$. The rest of the trajectory keeps its baseline progress.

The dip contributes $4d_0^3/(3A)$ to the squared perturbation integral in each cell, and the cross term costs at most $4p d_0^2/A=o(d_0^3/A)$. Thus the integral is at least $d_0^3/A$ per cell. Strong convexity and zero mean imply a full-amplitude deficit gain at least $N d_0^3/(2A)\ge2vh$. Scaling all perturbations by a common number in $[0,1]$ preserves the length, acceleration bound and position margin. Continuity supplies exact common proper time. The peak speed satisfies $V\le v+O(v\sqrt{h/A}/T)$, and at the second double join the latitude separation still gives the sharp location coefficient. This proves the upper order.

### The sharp acceleration-limited speed coefficient {#ou-rh-waist-acceleration-spatial-coefficient}

In the repaired thin middle-axis geometry, fix arrival time $T$ and a scalar tangential acceleration bound $A>0$ for each route. Let $h$ be the double middle-leg length and $v=L_{\rm D}/T$. With free endpoint speeds, require equal total proper time and maximum simultaneous intrinsic distance $(1+o(1))h$. The minimum leading speed excess is
$$
 V-v=\left(\frac{4\sqrt2}{3}+o(1)\right)\frac{v\sqrt{h/A}}{T}.
$$
In particular every such family satisfies the corresponding lower bound, and a family using the retained waist route attains it.

#### The sharp relative-progress inequality

Suppose $p,q\ge0$ on a finite interval, $p$ is $1$-Lipschitz, $q$ is square-integrable, and an absolutely continuous primitive $P'=p-q$ has range of width at most $W>0$. Then
$$
 \int(p^2-q^2)\le \frac34\sqrt W\int p+5W\|p\|_\infty .
$$
Translate the primitive and rescale both time and deficits by $\sqrt W$, so that $|P|\le1/2$. First take $p$ to be polygonal. For each level $y\ge0$, retain a component $C$ of $\{p>y\}$ if $\int_C(p-y)\ge1$. The retained sets are nested as $y$ decreases. Let $r(t)$ be the supremum of retained levels at $t$, or zero when there are none. Thus $0\le r\le p$. To check that $r$ is $1$-Lipschitz, if $r(t)>r(u)+|t-u|$, choose a level strictly between $r(u)$ and $r(t)-|t-u|$. The whole segment from $t$ to $u$ lies above that level by the slope bound on $p$, so its component is retained at both points, a contradiction.

Between consecutive vertex heights of $p$, each component's surplus decreases continuously and strictly in the level and crosses $1$ at most once. Away from the finitely many such crossing and vertex heights, $\{r>y\}$ is exactly the union of retained components. Consequently $r$ equals $p$ off its finitely many constant intervals. Use maximal intervals of constancy, up to their endpoints. On such an interval $J$ of height $c$, each positive component of $p-c$ has excess mass $a\le1$. Indeed, the full component of $\{p>c\}$ containing a point with $p>r=c$ has $r=c$ throughout. Levels below $c$ force $r\ge c$ throughout that component, while a retained level above $c$ anywhere in it would also retain the original point at some level above $c$. A surplus strictly above $1$ would persist at levels decreasing to $c$ from above and force retention.

For a component of $p-c$ with zero at both endpoints, write $u=p-c$ and let $X=\max u$. Each ascent or descent between zero and $X$ contributes at least $\int_0^X(Xs-s^2)\,ds$ to $\int (Xu-u^2)$, by the slope bound and the chain rule. Hence
$$
 \int u^2\le Xa-X^3/3\le(2/3)a^{3/2}\le(2/3)a .
$$
At most two components meet the endpoints of the full time interval. Their squared integrals are each at most $\|p\|_\infty a\le\|p\|_\infty$. If $A_J=\int_J(p-c)$, the total squared residual $\int(p-r)^2$ is therefore bounded by $(2/3)\sum_J A_J+2\|p\|_\infty$.

At almost every level $y$, assign each interior component of $\{r>y\}$ to its leftmost highest plateau $J$. A positive interior maximum has a plateau because the retained component shrinks as the level rises to its maximum but must retain surplus at least $1$. More precisely, for generic $u\uparrow c=\max_J r$, the component containing $J$ is retained and decreases to $J$, by continuity and maximality of that plateau. Its surplus converges to $A_J\ge1$. This also proves positive plateau length. A fixed $J$ can receive at most one component per level. If $d_J$ is the measure of the levels assigned to it, then $d_J\le c$. The one-dimensional coarea formula counts two boundary crossings per interior component and at most two extra crossings in total at each level for components meeting an endpoint. Thus
$$
 \operatorname{Var}(r)\le2\sum_J d_J+2\|p\|_\infty.
$$
Here $d_J=0$ for unassigned plateaus.

On an assigned plateau the deficit $p-c$ vanishes at both endpoints and has slope at most $1$. The triangular envelope gives $A_J\le |J|^2/4$, so $\int_J p\ge A_J+2d_J$. Off the plateaus at each assigned component and level, the rise and fall between $y$ and $c$ require combined length at least $2(c-y)$. To see this, integrate $|r'|$ on the nonconstant parts to the left and right of the highest plateau and use $|r'|\le1$. Different components at a fixed level are disjoint. Integration in the level gives at least $d_J^2$ of off-plateau mass for each $J$, since any set of levels of measure $d_J$ below $c$ has integral of $2(c-y)$ at least $d_J^2$. The charges sum to at most $\int p$. An assigned plateau and its charges pay for the squared residual and variation because
$$
 \frac34(A_J+2d_J+d_J^2)-\left(\frac23 A_J+2d_J\right)
 =\frac{A_J-1}{12}+\frac34(d_J-1/3)^2\ge0.
$$
An unassigned plateau pays its residual directly from $(2/3)A_J\le(3/4)\int_J p$.

Finally, the square inequality and integration by parts give
$$
 \int(p^2-q^2)\le\int(p-r)^2+2\int rP'
 \le\int(p-r)^2+\operatorname{Var}(r)+\|p\|_\infty.
$$
Combining the charges proves the claim for polygonal $p$. Uniform polygonal approximation preserves the slope bound. The resulting primitives differ uniformly by at most the interval length times the uniform approximation error, so the enlarged strip widths tend to $W$. Rescale and pass to the limit.

#### A bound from the relative progress

Use units $\sqrt{h/A}$ for time, $\sqrt{Ah}$ for speed and $h$ for arclength. Denote the scaled deficits from $V$ of the single and double speeds by $p,q$. They are nonnegative and $1$-Lipschitz. The scaled relative progress $D=(s_{\rm D}-s_{\rm S})/h$ has $D'=p-q$, with prime denoting scaled time. Put $M=v/\sqrt{Ah}$, so $M\to\infty$. To prove the lower bound it suffices to consider caps with $T(V-v)=O(hM)$, by the displayed construction below. The double and single deficit masses are $T(V-v)/h$ and $T(V-v)/h+\Delta/h$, where $\Delta=L_{\rm D}-L_{\rm S}=(1+o(1))h$ by whole-route localization and the intrinsic length comparison.

Localization puts the single waypoint within angular distance $O(h)$ of the double turn. On the incoming legs use progress measured forward from their common start. Up to $o(h)$ this equals the axial angular displacement in units of body length. On the outgoing legs use the corresponding remaining progress to the common end. To see the uniform error, use angular exponential coordinates at the common endpoint. The angular tracks are radial rays with bearing difference $O(h/\alpha)$. Projecting the radial lengths to a common axis costs $O(\alpha(1-\cos(O(h/\alpha))))=O(h^2/\alpha)$. The sectional latitude slope $O(h/\alpha)$ contributes the same order. Comparing the two axial coordinates using the local body metric gives $|D|\le 1+o(1)$ on the common incoming interval and $|D-\Delta/h|\le 1+o(1)$ on the common outgoing interval. They need separate centers. In between, the two first-leg lengths differ by $O(h)$, the double middle length is $h$, and the whole-route progress difference is $O(h)$.

The $1$-Lipschitz bounds and deficit masses $O(M)$ give $\|p\|_\infty+\|q\|_\infty=O(\sqrt M)$. Indeed the least value is bounded by the mass divided by the interval length, and a segment from the least to the greatest value costs at least half the difference of their squares. Since $V/v\to1$, the physical speeds are $v+o(v)$ uniformly. The middle interval between the common incoming and outgoing intervals lasts $O(h/v)$ in physical time. Its duration is $O(1/M)$ in scaled time, so it contributes $O(1)$ to the integral of $|p^2-q^2|$.

Each outer interval has progress strip width $W=2+o(1)$. Apply the sharp inequality to each separately. The endpoint term is $O(\sqrt M)$ even with free endpoint speeds. Adding the middle estimate gives
$$
 \int (p^2-q^2)\le \left(\frac{3\sqrt2}{4}+o(1)\right)\frac{T(V-v)}h+o(M),
$$
because $\int p=T(V-v)/h+O(1)$.
The scaled $D$ is bounded on the entire journey. Since $p-q=D'$ is $2$-Lipschitz, an interval next to a point where its magnitude is large has the same sign and area comparable to its squared magnitude. The bound on $D$ thus gives $\|p-q\|_\infty=O(1)$, and $\int |p^2-q^2|=O(M)$.

For $f(u)=1-\sqrt{1-u^2}$, put $F_V(x)=f(V-x)-f(V)+f'(V)x$. Because $f''=1+O(v^2)$ on the speed interval, $F_V(x)-F_V(y)$ differs from $(x^2-y^2)/2$ by $O(v^2)|x^2-y^2|$. Exact matching of the total deficits therefore gives
$$
 \frac{\sqrt A\,h^{3/2}}2\left(\int (p^2-q^2)+o(M)\right)
 = f'(V)\Delta \sim vh.
$$
Combining these formulas gives the lower coefficient $4\sqrt2/3$.

#### A schedule from overlapping triangular pulses

Take the retained single waist route and put $r=\sqrt2$, $b=r/3$. On a shared initial part of the incoming legs, use a scaled unit-slope triangular pulse $p$ with peak $b+r$. For its duration set $q=\min(p,b)$. The relative progress increases by $r^2=2$, the mass of $p$ is $m=(b+r)^2=32/9$, and the gain in the integral of squares is
$$
 \int (p^2-q^2)=2br^2+\frac23r^3=\frac{8\sqrt2}{3}.
$$
Next set $p=0$ and give $q$ a pulse of mass $2$, height $\eta\downarrow0$, and slopes of magnitude at most $1$. A trapezoid gives duration $O(1/\eta)$ and squared integral at most $2\eta$. This brings $D$ back to its initial value. Each full cycle has equal masses $m$, and its gain $G_\eta$ divided by $m$ tends to $3\sqrt2/4$.

Prepare the initial lag $D=-1$ using a broad $q$-only pulse of physical mass $h$. Follow it by $N=(1+o(1))2M/G_\eta$ of the balanced cycles, then adjust to the lag $\Delta/h$ using a broad $p$-only pulse of physical mass $h+\Delta$. Take the broad pulses on fixed subintervals before the turn, with physical heights and slopes $O(h)$. With $\eta=\sqrt{v/(AT)}$, the cycles take $O(v/(A\eta))=o(T)$ units of physical time. All these operations can occur early on the common incoming leg. On this part the retained route is at waist latitude and the double incoming leg has latitude $o(h)$ in body length units. Hence $D$ in $[-1,1+o(1)]$ gives distance at most $(1+o(1))h$. After the pulses both routes use the same speed at constant lag $\Delta/h$. At the first double join the single route is $\Delta+o(h)$ short of the corresponding angular turn, and at the second it is within $o(h)$ of that turn. In the middle one can compare via the first joint, since the remaining horizontal distance and traversed middle length sum to $h+o(h)$. On the final legs the angular mismatch is $o(h)$ and the latitude difference is at most $h+o(h)$. The opposite-latitude join gives the lower spatial coefficient one.

Scale both deficits of every balanced cycle by the same $s\in[0,1]$. Set $V=v+h\int q/T$, using the scaled-time integral. Both speeds then cover their specified lengths. The single mass exceeds the double mass by exactly $\Delta/h$. Amplitude scaling preserves the strips and the derivative bound. The broad adjustments contribute $O(h^2)=o(vh)$ to the physical squared integral. Uniformly in $s$, the cycles give $\sqrt A\,h^{3/2}s^2 N G_\eta$, with relative $O(v^2)$ in the corresponding quadratic clock approximation. Choosing a vanishing fractional overshoot of $N$ larger than those relative clock and length errors gives opposite signs of the clock difference at $s=0$ and $s=1$. A continuous choice of $s$ thus matches total proper time exactly, and the matching values satisfy $s\to1$. The resulting cap has
$$
 \frac{T(V-v)}{v\sqrt{h/A}}=\frac{sNm+O(1)}{M}=\frac{4\sqrt2}{3}+o(1).
$$

#### The number of excursions at the sharp cap

Any asymptotically sharp schedule needs at least $(3/(4\sqrt2)-o(1))M$ positive components of $v_{\rm D}-v_{\rm S}$. The construction attains this leading count.

In a unit strip with single deficit mass $m=\int p$, put $C_J=A_J+2d_J+d_J^2$ for each assigned plateau and $U=m-\sum_J C_J$. The proof of the strip inequality leaves nonnegative slack from $U/12$, the displayed plateau squares, and $\int(q-r)^2$. In detail, unassigned residuals use at most $(2/3)U$, while the mass accounting also gives $\sum_J(c_J|J|-2d_J)\le U$. When the energy is $(3/4+o(1))m$ and $\|p\|_\infty=o(m)$, these slack terms are all $o(m)$. For $n$ assigned plateaus, $n\le m$, hence $\sum_J A_J=n+o(m)$ and by Cauchy–Schwarz $\sum_J d_J=n/3+o(m)$ and $\sum_J d_J^2=n/9+o(m)$. It follows that $n=(9/16+o(1))m$.

All but $o(m)$ assigned plateaus then satisfy $A_J=1+o(1)$, $d_J=1/3+o(1)$, $c_J|J|-2d_J=o(1)$, and $\int_J(q-c_J)^2=o(1)$, uniformly after discarding that exceptional set. Since $|J|\ge 2\sqrt{A_J}$ and $c_J\ge d_J$, they have $|J|=2+o(1)$ and $c_J=1/3+o(1)$. The unit-slope tent over $J$ bounds $p-c_J$ from above and has only $o(1)$ excess mass. The slope bounds upgrade this estimate and the bound on $q-c_J$ to uniform $o(1)$ errors. After trimming $o(1)$ from each end of $J$, the remaining interval has $p-q>0$ and integral $1-o(1)$. A positive component can contain at most one such interval because the strip has width one. For nonpolygonal $p$, approximate uniformly by a unit-Lipschitz polygonal function with the integrated error $o(1)$. The perturbed strip has width at most $1+o(1)$. Choose the trimming length larger than the uniform approximation and profile errors, so the witness intervals remain positive and keep mass $1-o(1)$ for the original pair.

Apply this accounting on both outer legs after each has been scaled to a unit strip. The summed slack is $o(M)$, so no assumption on the separate mass proportions is needed. The combined mass in these strip units is $(2\sqrt2/3+o(1))M$, because scaling time and deficits by $1/\sqrt{2+o(1)}$ divides the mass by $2+o(1)$. The middle interval can connect at most one pair of positive components. The resulting count agrees with the cycle number in the construction.

#### Accumulated proper time at the sharp cap

At the sharp cap the least possible maximum accumulated proper-time difference is $(3/2+o(1))vh$. Let $H(t)$ be the accumulated deficit on the double route minus that on the single route, and define $e(t)=(2M)^{-1}\int_0^t(p^2-q^2)$ in scaled time. Uniformly,
$$
 H/(vh)=D-e+o(1).
$$
Exact final matching gives $e=1+o(1)$ at arrival. Cut either outer leg at any chosen time and apply the sharp strip inequality to the resulting pieces. The sum of their upper bounds is saturated to $o(M)$, since the middle contributes only $O(1)$ and each boundary error is $O(\sqrt M)$. Hence every prefix gain equals $(3\sqrt2/4)$ times its mass up to $o(M)$, uniformly over the cut. In particular $e$ differs by $o(1)$ from a nondecreasing mass function.

If the incoming leg supplies at least half the gain to leading order, take its tail with a fixed small mass fraction $\varepsilon>0$. The same saturation estimate on that subinterval gives a near-full positive excursion by the plateau argument. It starts at $D=-1+o(1)$, while $e\ge 1/2-O(\varepsilon)-o(1)$. If the outgoing leg supplies more than half, use its initial $\varepsilon$ mass fraction instead. A near-full positive excursion ends at $D=2-o(1)$, with $e\le 1/2+O(\varepsilon)+o(1)$. Letting $\varepsilon$ tend to zero gives the lower bound.

For attainment divide the balanced cells equally between an early incoming window and a window between $T-2T\rho$ and $T-T\rho$, where $\rho=v^{1/4}$. The cells occupy $o(T\rho)$. The remaining length identity puts the late cells on the two outgoing legs, with $O(vT\rho)$ length left, and their latitude separation is $o(h)$. In order, use positioning pulses of masses $h$ on the double route, $h+\Delta$ on the single route, $\Delta$ on the double route and $\Delta$ on the single route. The first and third prepare the lag before each cluster, and the others restore the cruising lag $\Delta/h$. This gives $D$ in $[-1,1+o(1)]$ on the incoming cluster and $[0,2+o(1)]$ on the outgoing cluster. The same position estimates apply. Broad pulses of duration comparable to $T\rho$ cost $O(h^2/\rho)=o(vh)$ in squared integral. Continuous tuning again gives the common final clock. During the first cluster $e$ stays between $0$ and $1/2$ up to $o(1)$, and during the other between $1/2$ and $1$ up to $o(1)$. On both clusters and the connecting segments $|D-e|\le 3/2+o(1)$.

### The cap at a prescribed accumulated-clock tolerance {#ou-rh-waist-acceleration-clock-frontier}

Retain the same sharp position tolerance and exact final clock. For fixed $\sigma>0$, impose maximum accumulated proper-time discrepancy at most $(\sigma+o(1))vh$. Then the leading coefficient of $V-v$ in units $v\sqrt{h/A}/T$ is
$$
 C(\sigma)=\frac83\int_0^1
 \frac{dx}{\sqrt{\min(2,\,2\sigma,\,1+\sigma-\min(x,1-x))}} .
$$
It equals $8/(3\sqrt{2\sigma})$ for $0<\sigma\le 1/2$, and $4\sqrt2/3$ for $\sigma\ge3/2$. In between, putting $a=|\sigma-1|$ and $W_0=\min(2,2\sigma)$ gives
$$
 C(\sigma)=\frac{16}3\left[\frac{a}{\sqrt{W_0}}+
  2\left(\sqrt{W_0}-\sqrt{\sigma+1/2}\right)\right].
$$

Use the scaled variables $D,e,M,H$ of the preceding section. For any bounded trial coefficient $C$, the same Taylor estimate gives $H/(vh)=D-e+o(1)$ uniformly, with $e=1+o(1)$ at arrival and only $O(1/M)$ variation in the turn window. When $e$ is near $x$, intersect the clock strip $[x-\sigma,x+\sigma]$ with $[-1,1]$ or $[0,2]$ for the respective outer leg. The larger width is $W(x)=\min(2,2\sigma,1+\sigma-\min(x,1-x))$. The incoming leg gives that width for $x\le1/2$, and the outgoing leg for $x\ge1/2$.

Fix a partition of $[0,1-\varepsilon]$. For each consecutive pair $x_k,x_{k+1}$, use the interval from the last hit of $x_k$ before the first hit of $x_{k+1}$ to that first hit. Continuity confines $e$ to $[x_k,x_{k+1}]$ on this interval, and the intervals have disjoint interiors. Split them at the edges of the turn window if necessary. Each outer piece has width at most $W(x_k)+O(\mathrm{mesh})+o(1)$ and endpoint error $O(\sqrt M)$ in the sharp strip inequality. The entire turn window has absolute quadratic integral $O(1)$. The net gain $2M(x_{k+1}-x_k)$ therefore requires single deficit mass at least $(8M/3)(x_{k+1}-x_k)/\sqrt{W(x_k)+O(\mathrm{mesh})}+o(M)$. Sum over the fixed partition, refine it and send $\varepsilon$ to zero. The total single mass is $CM+O(1)$, which proves the integral lower bound even for nonmonotone $e$.

For the reverse inequality first choose $\sigma'<\sigma$, partition $[0,1]$, and include the switch point $x_*=\max(1/2,1-\sigma')$. Put the blocks before $x_*$ on the early incoming leg and the others near the common endpoint of the outgoing legs. For $\sigma'\ge1/2$ this uses the widest leg at each $x$. When $\sigma'<1/2$, the entire clock strip fits in the incoming geometry up to $1-\sigma'$ and in the outgoing geometry from that point onwards. Across the turn set $D=\Delta/h=1+o(1)$, which satisfies the clock tolerance at $e=x_*+o(1)$.

For a block $[x_k,x_{k+1}]$, use the intersection of its geometric strip and all clock strips $[x-\sigma',x+\sigma']$ for $x$ in the block. Its width is $W(x_k)+O(\mathrm{mesh})$ with $\sigma'$ used in $W$. Fill it with balanced clipped triangular cells at that width, starting each near the lower endpoint. Choose their count to supply gain $2M(x_{k+1}-x_k)$ with vanishing fractional overshoot. Their mass is $(8M/3)(x_{k+1}-x_k)/\sqrt{\mathrm{width}}+o(M)$. At milestones, broad pulses move $D$ between the chosen block positions inside the convex admissible interval. These shifts telescope to the exact terminal length difference. The late cells and shifts occur within $O(\rho v)$ length of the common end, where $\rho=v^{1/4}$ and the latitude gap is $o(h)$. The spatial mismatch is therefore at most $h+o(h)$. A fixed number of broad shifts costs negligible squared gain and the cells fit in the shrinking windows as before.

The same common-amplitude adjustment gives exact equality of the final clocks. The required amplitude tends to one, and the cells remain inside their blocks' progress intervals. The accumulated gain follows the block milestones up to $o(1)$, so the slack $\sigma-\sigma'$ gives the requested clock bound. Taking finer partitions and then $\sigma'\uparrow\sigma$ attains the coefficient. The replay checks the exact block intervals, including the switch, and the formula for their limiting mass.

#### Pulse schedules at tolerance proportional to the cruising speed

Keep the sharp position tolerance, the common arrival time $T$, and the tangential acceleration bound $A$. Suppose $\sigma/v\to\gamma$ with $AT\gamma>2$. For $\lambda\ge0$ and $0<\eta<1$ put
$$
G=2\lambda+\frac23-\eta+\frac{\eta^3}3,\qquad
J=2(1+\lambda)+\eta+\eta^{-1}.
$$
Each pair with $G>0$ and $J/G<AT\gamma/2$ gives a schedule with exact common final proper time and accumulated discrepancy at most $(1+o(1))\sigma vh$. Its cap satisfies
$$
\frac{T(V-v)\sqrt{\sigma}}{v\sqrt{h/A}}
   \longrightarrow \frac{\sqrt2(1+\lambda)^2}{G}.
$$
Taking the infimum over these pairs gives an upper bound for the optimal cap. The admissible set is nonempty because $J/G\to1$ as $\lambda\to\infty$ at fixed $\eta$.

Set $W=2\sigma$ and use the scaled time, speed defects and progress of the sharp strip inequality. Take an interior unit-slope triangular pulse $p$ of peak $(1+\lambda)\sqrt W$ for the single route and set $q=\min(p,\lambda\sqrt W)$ for the double route. The progress increases by $W$ and the gain in $\int(p^2-q^2)$ is $(2\lambda+2/3)W^{3/2}$. Then set $p=0$ and use a unit-slope trapezoid $q$ of height $\eta\sqrt W$ and mass $W$. Its duration is $(\eta+\eta^{-1})\sqrt W$ and its squared integral is $(\eta-\eta^3/3)W^{3/2}$. A balanced cell thus has mass $(1+\lambda)^2W$ on each route, net gain $GW^{3/2}$, and duration $J\sqrt W$.

Put $M=v/\sqrt{Ah}$ and $\delta=(L_{\rm D}-L_{\rm S})/h=1+o(1)$ for the retained waist route. Use $N\sim2M/(GW^{3/2})$ identical cells with a vanishing fractional overshoot. Begin at progress difference $-\sigma$ using a broad double-only defect of physical mass $\sigma h$. Reduce the return mass in each cell by $\delta/N$ and finish with a broad single-only defect of physical mass $\sigma h$. These shifts give total difference $\delta h$. The physical time spent in the cells tends to $J/(A\gamma G)<T/2$. The two broad shifts fit in fixed intervals in the remaining time before the first turn, which is at $T/2+o(1)$. Set the common cap by the double defect mass. Its excess is $O(v\sqrt{h/\sigma})$ and the physical speed defects are uniformly $O(\sqrt{Ah\sigma})$, so both speeds are $v+o(v)$.

For exact clock matching multiply both overlapping triangular profiles by a common $s$ near one, keep their durations fixed, and set the return mass to $sW-\delta/N$ at the same height $\eta\sqrt W$. The return has a positive flat part for $s$ sufficiently near one. The limiting normalized gain of a cell is $(2\lambda+2/3)s^2-\eta s+\eta^3/3$, whose derivative at one is positive. The broad shifts contribute $o(vh)$ to the squared integral. Using $f''=1+O(v^2)$ and $\delta\to1$, choose the vanishing overshoot larger than the relative errors in the signed quadratic clock expansion. The clock difference then takes opposite signs at $s=1$ and at a slightly smaller $s$. Continuity gives exact common final proper time with $s\to1$.

At the root, the clocks at the start and finish of the packed cells both differ by $-(1+o(1))\sigma vh$, since the two broad shifts have opposite signs and the final clocks agree. Identical cells have identical net increments, so their boundary clock differences lie between these two readings. Inside each cell the clock difference first increases by at most $(2+o(1))\sigma vh$ and then decreases. This proves the uniform clock bound. The first legs coincide. During the cells the progress difference stays between $-\sigma$ and $\delta+\sigma$ in units of $h$. At the end of the second broad shift it equals $\delta$. The equal-speed continuation has the same position bound through the two joins and the final legs as the sharp-cap schedule. The double defect mass is $(1+o(1))hN(1+\lambda)^2W$, which gives the displayed cap coefficient.

#### The time threshold for speeds uniformly asymptotic to $v$

For schedules with both speeds uniformly $v+o(v)$ and a common cap $V=v+o(v)$, the condition $AT\gamma\ge2$ is necessary at the sharp spatial precision. To prove it, let $H$ be accumulated double-minus-single deficit and put
$$
\ell(t)=\int_0^1 f'\big((1-r)v_{\rm S}(t)+r v_{\rm D}(t)\big)\,dr,
\qquad
B(t)=f'(V)/\ell(t)-1.
$$
The speed assumptions give $\ell=(1+o(1))v$ and $B=o(1)$ uniformly. The acceleration bound and $f''=1+O(v^2)$ give $|\ell'|\le(1+o(1))A$, hence $|B'|\le(1+o(1))A/v$ almost everywhere. If $q_i=V-v_i$ and $F_V(q)=f(V-q)-f(V)+f'(V)q$, then
$$
F_V(q_{\rm S})-F_V(q_{\rm D})=BH',\qquad
H'=\ell(v_{\rm D}-v_{\rm S}).
$$
Use the half-route time interval $I=[a,b]$ ending at the opposite-height join for waist first, or starting there for height first. The sharp spatial tolerance forces its relative length $d_I=\int_I(v_{\rm D}-v_{\rm S})$ to be $h+o(h)$, as in the critical-speed lower bound. Uniform speeds give $|I|=T/2+o(1)$. Since $\|H\|_\infty\le(1+o(1))\sigma vh$, the identity above and integration by parts yield
$$
(1+o(1))vh=f'(V)d_I-H(b)+H(a)=\int_I BH'
   \le (1+o(1))A\sigma h\,T/2.
$$
This proves the necessity in the uniformly near-$v$ class. The pulse construction supplies feasibility for every strict $AT\gamma>2$ in this class.

### The near-rest branch of the critical clock tolerance {#ou-rh-waist-critical-clock-near-rest}

Keep the thin waist model, with $h/v^3\to\rho>0$, free endpoint speeds and the same constraints on position, final clock, arrival time and acceleration. Let the maximum accumulated clock discrepancy be at most $(\kappa+o(1))v^2 h$, with fixed $\kappa>0$. The least speed cap has
$$
 V-v=\left(\frac1{2A}+o(1)\right)\frac{v^2}{T}
 \qquad\left(0<\kappa\le\frac{128}{9}A\rho\right).
$$
The same conclusion holds for $\kappa\le2/(AT)$. A stronger sufficient condition is given below. The same coefficient is sharp when the clock tolerance divided by $vh$ is $\sigma$ with $v^2\ll\sigma\ll v$.

#### Exact clock matching near departure

Fix a small pulse height $u$ and let $J(u)=(2/A)\int_0^u f(s)\,ds$ be the proper-time deficit of the speed triangle with slopes $\pm A$. Use two consecutive double-route triangles of height $u$ with the single route at rest, then one single-route triangle of height $U$ with the double route at rest. Set $J(U)=2J(u)$. Each such cell has equal final deficits, internal discrepancy at most $2J(u)$, and net double-route progress
$$
 b(u)=(2u^2-U^2)/A
   =(2-2^{2/3}+o(1))u^2/A .
$$
Here $J(u)\sim u^3/(3A)$ and $J$ is strictly increasing. Choose $u$ of order $(A B)^{1/3}$, where $B$ is the clock budget, small enough that $2J(u)\le B$. Use sufficiently many cells to cover $\Delta=L_{\rm D}-L_{\rm S}$ and reduce the last height to obtain $\Delta$ exactly, by continuity. There are $O(Ah/u^2+1)$ cells. Their time is $t_0=O(h/u+u/A)=o(v)$ both for $B\sim\kappa v^2h$ and for $B/(vh)\gg v^2$ with $B/(vh)=o(v)$. Their individual progress excursions are $o(h)$ in these ranges. The total distance traversed during the cells is $O(h)$, so they lie near the common start and preserve the bound $h+o(h)$.

After the cells the two routes accelerate together from rest to $V$ at rate $A$ and cruise to arrival. Their lag is now exactly $\Delta$, which gives the required position precision through the joins and outgoing leg by the retained waist construction. The common speed profile keeps the total clocks equal. The double length identity is
$$
 L_{\rm D}=s_{\rm D}(t_0)+V(T-t_0)-V^2/(2A).
$$
Since $s_{\rm D}(t_0)=O(h)$ and $v t_0=o(v^2)$, its small root yields the claimed cap.

#### Lower bounds for smaller caps

Consider any sequence with $\Lambda=T(V-v)/v^2$ strictly below $1/(2A)$ by a fixed amount. The physical deficits $p=V-v_{\rm S}$ and $q=V-v_{\rm D}$ have integrals $\Lambda v^2+O(h)$ and $\Lambda v^2$. A deficit peak of size $b$ along one side of the interval consumes at least $b^2/(2A)$, since the deficit has slope bounded by $A$. Thus both speeds are at least $\gamma v$ for some fixed $\gamma>0$. At the sharp position tolerance the opposite-latitude join pins the single route within $o(h)$ of its waypoint in arclength. The whole-route split bound forces the angular waypoint displacement to be $o(h)$, and the individual outer-leg length differences are then $o(h)$ as well. Thus the lag at the second double join is $h+o(h)$ for the waist comparator, and at the first join is $o(h)$ for the nonwaist comparator. Take the active interval $I$ to be the prefix ending at the second join in the first case and the suffix starting at the first join in the second. It has net relative progress $h+o(h)$. Since $s_{\rm D}(t)=vt+O(v^2)$ uniformly and the two long legs have asymptotically equal lengths, $|I|=T/2+o(1)$.

Let $g$ be the secant slope of $f$ between the two speeds, continuously extended at equal speeds. It has $g\ge(\gamma+o(1))v$, $|g'|\le(1+o(1))A$, and $g/v\to1$ in measure by the deficit mass bound. On $I$, integrate $H'=g(p-q)$ by parts. The boundary term is $O(B/v)=o(h)$, leaving
$$
 h+o(h)\le B\int_I |(1/g)'|\,dt+o(h)
       \le(1+o(1)) B AT/(2v^2)+o(h).
$$
This requires $\kappa\ge2/(AT)$ for fixed $\kappa$ and excludes these smaller caps when $B/(vh)=o(v)$.

The sharp strip estimate gives a further restriction. Let $P=H/f'(V)$, $a=g/f'(V)$ and $\omega=\operatorname{osc}P\le(2\kappa+o(1))v h$. The speed difference $p-q$ is $2A$-Lipschitz. Its sign persists on a one-sided interval of length proportional to its magnitude divided by $A$. Since $P'=a(p-q)$ with $a$ bounded below, the strip bound yields $\|p-q\|_\infty=O(v^2)$. Hence the absolute integral of $p^2-q^2$ is $O(v^4)$, and the signed quadratic expansion of the exact final clock gives $\int(p^2-q^2)=(2+o(1))vh$. Use the cap truncation $r$ from the strip proof, now with physical slope bound $A$. In its square identity one can replace $2\int r(p-q)$ by $2\int rP'$ with $O(v^5)$ error. Indeed $a^{-1}-1=O((p+q)/v)$, $|(a^{-1})'|=O(A/v)$, $r\le p$ and $|r'|\le A$. The total variation and endpoint sizes of $r(a^{-1}-1)$ are therefore $O(v)$, and integration by parts against $P=O(v^4)$ proves the claim. The resulting inequality is
$$
 \int(p^2-q^2)\le (3/4)\sqrt{A\omega}\int p+O(\omega\|p\|_\infty)+o(v^4).
$$
Consequently $\Lambda\ge (8/(3\sqrt2))\sqrt{\rho/(A\kappa)}+o(1)$. This excludes smaller caps throughout the stated near-rest range, including its upper endpoint.

#### A bound retaining the finite duration

Set $w=\sqrt{2A\kappa v h}$ and scale time by $w/A$ and physical deficits by $w$. On $I$ denote the scaled horizon by $L=(1+o(1))AT/(2w)$, the single mass by $m$ and the mass removed by the strip truncation by $J=\int(p-r)$ in these units. Use a width $1+o(1)$ strip or rescale to width one. Its plateau proof gives $m\ge J+2s+s^2/J$, where $s$ is the sum of assigned level measures. This follows from the same mass charges and Cauchy–Schwarz, since each of the assigned plateaus removes mass at least one. Retain the negative square $-\int(q-r)^2$ in the proof. The mass difference $\int(p-q)=A\Delta/w^2$ is $o(L)$, so Cauchy–Schwarz bounds that square integral below by $J^2/L+o(L)$. The active interval has physical gain $(2+o(1))vh$ by its relative progress and the $O(B)$ endpoint clock change. Its normalized gain is thus at most
$$
 2\sqrt{mJ}-\frac43 J-\frac{J^2}{L}+o(L).
$$
Endpoint and exact-primitive errors are $o(L)$ by the previous estimates. With $e=2/(A\kappa T)$ and $\mu=2\Lambda/(\sqrt{2A\kappa\rho}\,T)$ this requires
$$
 \mu\ \ge j(2j+4/3)^2,\qquad 3j^2+(4/3)j=e,\quad j>0.
$$
Indeed the gain per unit time tends to $e$ and the mass per unit time is at most $\mu+o(1)$. Minimize $(e+4z/3+z^2)^2/(4z)$ over $z>0$ to obtain the displayed bound. Whenever its right-hand side times $\sqrt{2A\kappa\rho}\,T/2$ is at least $1/(2A)$, the near-rest construction attains the sharp coefficient. The finite-duration coefficient outside this range remains open.

At the boundary $\kappa=2/(AT)$, the time restriction is strict for bounded smaller caps. In the unit-width scaling take $|P|\le1/2$ and set $U=p+q$. Its mean is bounded, $|U'|\le2$, and $\|P'\|_\infty$ is bounded by the speed-difference estimate. The same integration-by-parts correction with $U$ in place of $r$ gives gain $-\int U'P+o(L)$, since the new endpoints contribute at most $O(v^{-1})=o(L)$. If the gain per unit duration tends to one, then $\int(1-2|P|)=o(L)$. For a large fixed $R$, the part above $U_R=\min(U,R)$ contributes at most $|\{U>R\}|\le\int U/R$. In the clipped part replace $P$ by $\max(-1/2,\min(1/2,2P))$. This changes its integral against $U_R'$ by $o(L)$. The derivative of the new primitive is bounded and supported on $\{|P|<1/4\}$, which has measure $o(L)$. Integration by parts bounds the clipped contribution by $o(L)$, including an $O(R)$ endpoint term. Taking $R$ larger than twice the bounded mean of $U$ contradicts unit gain. Thus the near-rest coefficient also holds at $\kappa=2/(AT)$.

#### Finite caps above the half-duration threshold

For $\kappa>2/(AT)$ one can keep both speeds $v+O(v^2)$ with a finite cap coefficient. Fix $2/(AT)<\kappa'<\kappa$ and use unit-strip pulse scales with $\kappa'$ in place of $\kappa$. The single deficit rises to $b+1$ and falls at unit slopes, while the double deficit is clipped at $b$. The positive phase sweeps unit relative progress. A double-only return triangle of unit height has unit mass. The complete cell has single mass $(b+1)^2$, squared gain $2b$ and duration $2b+4$. Choose $b$ so $(2b)/(2b+4)>2/(A\kappa'T)$. The cells supplying gain $(2+o(1))vh$ then take limiting physical time $(2b+4)/(2bA\kappa')<T/2$.

Slightly reduce the return area in each cell so the net progress of the cells is $\Delta$. Choose the common cap from total double length. Tuning the common overlap amplitude while fixing the net progress per cell gives exact final clock by continuity, just as with the identical cells for vanishing tolerance. The tuning tends to one because the needed gain and the integer cell count have vanishing relative discrepancy. Opposite broad positioning pulses of mass $\kappa'vh$ center the cell clocks. The exact total clock bounds the first and last boundary clocks by the same value $-(1+o(1))\kappa'v^2h$, and identical cells interpolate between those values. The internal rise is at most $(2+o(1))\kappa'v^2h$. Thus the clock constraint holds. The lag stays between $-o(h)$ and $\Delta+o(h)$ during the first leg and then equals $\Delta$ through the joins. The cap coefficient is at most
$$
 \Lambda\le \sqrt{\frac{\rho}{2A\kappa'}}\,\frac{(b+1)^2}{b}+o(1).
$$
This and the near-rest construction give two explicit upper bounds for the remaining finite-duration coefficient.

For large fixed $\kappa$, choose $b=1/3$ and use a flat-topped return of height $\eta=2/(A\kappa' T)$ and unit mass. Its duration is $\eta+\eta^{-1}$ and its square integral is $\eta-\eta^3/3$. The total time tends to $3T/8$ as $\kappa'\to\infty$, leaving room for the positioning pulses. The cap coefficient from this choice is $(8/(3\sqrt2))\sqrt{\rho/(A\kappa')}(1+O(1/\kappa'))$. Taking $\kappa'\uparrow\kappa$ and using the strip lower bound also identifies the large-$\kappa$ asymptotic of the remaining coefficient.

### Fixed RH heights under arbitrary changes of the clock split {#ou-rh-waist-free-split-heights}

Fix the signed endpoints of a four-station route beginning at the waist. Write $c=Q_0\cdot Q_3=1-e$ and, after reflection if necessary, take terminal height $0<H<\sqrt{1-c^2}$. The three legs are positive acute minor normal arcs and every contiguous overlap is the product of its leg overlaps. Require both joins to be right in the pullback of the body metric. The interior height pairs of all such routes at these endpoints are exactly
$$
(0,0),\qquad (0,v)\ \text{with }H<v<L,\qquad (L,v)\ \text{with }H<v<L,
\qquad L=\frac{H}{\sqrt{c^2+H^2}}.
$$
These formulas apply to sufficiently short spans, when every resulting mount lies in the regular belt. For a common RH profile, equality in $H^2\le1-c^2$ would force the two normalized terminal Schur columns to coincide. The columns differ on both schedules. [Waist axes and common RH profiles](appendix-a-native-rh-spectral-realization.md#ou-rh-waist-double-right-heights)

For a prescribed split $c=c_1c_2c_3$, use the adapted frame and write $s_i=\sqrt{1-c_i^2}$. The six waist axes $\pm E_j$ give the three positive-endpoint cases. For $E_3$, the heights are $0,0,H$ after the start. Take $c_3=\sqrt{1-H^2}$ and any positive acute split of $c_1c_2=c/c_3$. For $E_2$, the heights are $0,v,H$ with $v=\sqrt{1-c_2^2}$ and $c_3=H/v$. The positivity and acuteness conditions are exactly $H<v<L$ because $c_1=cv/(H\sqrt{1-v^2})$. For $E_1$, the heights are $L,v,H$. Here $c_1=c/\sqrt{c^2+H^2}$ is forced, and $c_2=v/L$, $c_3=H/v$ work precisely for $H<v<L$. In each construction the initial and final vectors and the unit height axis have the given Gram data, so an orthogonal map registers the prescribed endpoints. All three normal angles are at most $\arccos c$, so the regular belt condition follows from the waist start.

For the two short RH schedules, any common height profile of the spectral data and the original repair with waist start has both interior heights strictly between zero and $H$ for sufficiently short spans. Here $H$ has order $\sqrt e$. In the comparable case the earlier limiting height equation gives the tangent of the angle between the common axis and the signed endpoint chord at most
$$
\eta=\frac{5\log2-3\log3}{3\log3-2\log2}<\frac15.
$$
In the adapted frame the endpoint direction tends to $(1/2,1/\sqrt2,1/2)$. The first and second partial chord vectors have squared limiting lengths $1/4$ and $3/4$ after division by $\sqrt{2e}$. Projecting them onto the endpoint direction and its perpendicular gives limiting intervals centered at $1/4$ and $3/4$ for the height ratios $h_1/H,h_2/H$. Both intervals have radius $\eta\sqrt3/4$. On the thin schedule the common axis tends to the signed endpoint chord, so both ratios tend to $1/2$. The bounds apply uniformly over the respective sets of common profiles, by compactness of the axis sphere and the uniform first-order height criterion.

Consequently the exact heights cannot be preserved by changing the two interior waypoints, even when all three acute clock parts may change. The sharp infimum of the maximum change of the two interior heights is
$$
\min\{\max(h_1,h_2),\ \max(h_1,H-h_2),\ \max(L-h_1,H-h_2)\}.
$$
This follows by taking the distance to the closures of the three possible height sets. The middle term gives the infimum on the comparable schedule. The infimum on the thin schedule is asymptotic to $H/2$. For the explicit common profile formed from the two terminal Schur columns, the comparable answer is asymptotic to $H/4$. The Euclidean distance between normals and their spherical angle both bound the absolute height difference from below. Hence keeping the two right joins and the complete clock imposes a waypoint displacement of order at least $\sqrt e$ if the original height requirement is relaxed. A displacement of order $\sqrt e$ is possible by using either of the three constructions, since every station of either route is within $3\arccos c$ of the common start.

### Body-metric right joins with the original heights on the comparable schedule {#ou-rh-waist-body-right-local-clock-cost}

If the four heights are fixed and only the two body-metric angles are prescribed, the least possible maximum angular movement of the interior waypoints instead has order $\sqrt e$ on the comparable schedule. Set $t=\sqrt{2e}$, $\lambda=1/\sqrt2$ and $\mu=1/\sqrt2-1/2$. Use local coordinates at $Q_0$ consisting of the angular coordinates of the unit spatial direction multiplied by $\mu$, and height multiplied by $\lambda$. The pulled-back body metric is Euclidean there. Divide these coordinates by $t$. The signed terminal point in the scaled chart is $(X,z_1+z_2+z_3)$, where $X\in\mathbb R^2$ and $z_i=\lambda(h_i-h_{i-1})/t$. The angle bound above also forces each limiting axis component positive after reflection, since its smallest endpoint component is $1/2$ and its transverse norm relative to its endpoint projection is at most $1/5$. Thus all $z_i$ are bounded away from zero.

In the Euclidean limit choose a horizontal unit direction perpendicular to $X$ and take the horizontal components of the first and middle legs along it, with signed lengths $r,b$. The last horizontal component is fixed by the endpoint. The two rightness equations are $rb+z_1z_2=0$ and $-(r+b)b+z_2z_3=0$. They have $b=\sqrt{z_2(z_1+z_3)}$ and $r=-z_1z_2/b$, and the determinant in $(r,b)$ is $-2b^2$. The scaled inverse-Gauss joining equations converge in $C^1$ to these equations on bounded neighborhoods of the displayed solutions. This follows from the smooth metric in the waist chart and the sine interpolation formula for the round arcs, whose scaled endpoint velocities converge with their first derivatives to the coordinate chords. The nonsingular determinant and compact bounds on the scaled data give exact nearby solutions at small spans. Each preserves the four heights and signed endpoints. Conversely, an $o(t)$ waypoint change would keep the original limiting right angles in the round metric and the original nonzero height slopes. Its two limiting body-metric inner products are then positive, so no such change can make both joins body-metric right.

On any body-right route within this $O(t)$ waypoint scale the local reset clock must change at order $e$. At a join of normals $A,B,C$ let $x=A\cdot B$, $y=B\cdot C$. Put $D_-=x h_B-h_A$ and $D_+=h_C-yh_B$, the height derivatives of the unnormalized forward tangents. Orthogonality in the body metric gives
$$
A\cdot C-xy
=\frac{\lambda^2-\mu(h_B)^2}{\mu(h_B)^2(1-h_B^2)}D_-D_+,
$$
where $\mu(h)$ is the angular inverse-Gauss scale. This follows by taking the normal inner product of $xB-A$ and $C-yB$ and adding the meridional correction to the metric. The difference of the sum of the reset log-clocks and the direct local log-clock is $\log((A\cdot C)/(xy))$. Here $D_-=h_B-h_A+O(t^3)$ and $D_+=h_C-h_B+O(t^3)$. Each local clock deficit is therefore asymptotic to $(5+4\sqrt2)(h_B-h_A)(h_C-h_B)$. For the explicit comparable profile the two deficits are each asymptotic to $(5+4\sqrt2)e/4$.

### Fixed-height body rightness at the thin middle scale {#ou-rh-waist-thin-body-right}

On the thin schedule, use the explicit common profile from the two terminal Schur columns. Let the outer repair angle be $\alpha$ and the middle angle $\beta\asymp\alpha^3$. The least possible maximum angular movement at these heights is asymptotic to $(k_+-1)\beta/2$, where $k_+=(1+\sqrt{1+24(1+\gamma_0)})/6$ and $\gamma_0=5+4\sqrt2$. In every such body-right repair with movement $O(\beta)$, the reset-clock excess at each join is asymptotic to $(5+4\sqrt2)\beta^2/3$.

Write the four repair normals as $A,B,C,D$ and put $\Delta h=h_2-h_1$. Use $u=\cos\alpha$, $v=\cos\beta$, and the spectral overlaps $p=K(a)/M$, $q=K(a+b)/M$. The two terminal Schur columns differ by a vector $\delta$ with last entry zero, first two entries $O(e^2/\ell+e^3)$ and second-minus-first entry $O(e^3)$. Indeed those first two entries are $-[(p-q)-u(1-v)]+e(p-u)$ and $(p-q)-u(1-v)+e(q-uv)$. Taking successive differences and dividing by the respective repair chord lengths shows that $\delta$ has inverse Schur norm $O(\beta)$ on both sides. The norms have ratio tending to one by uniform conditioning and the $O(1/\ell)$ bound on the normalized Gram difference. Thus the explicit common profile weights the two columns asymptotically equally. Their terminal entries are $1-c^2$ and their second-minus-first entries are $(1+c)(p-q)$ and $(1+c)u(1-v)$. Since $(p-q)/(u(1-v))\to1/3$, one gets $H\Delta h/\beta^2\to2/3$. The column difference is orthogonal to the repair terminal column in the repair inverse Schur form because its last entry vanishes. Its norm bound therefore gives $\sqrt{1-c^2-H^2}=O(\beta)$. Also $H\sim\sqrt2\alpha$ and $h_1\sim h_2\sim H/2$.

Decompose each normal as $h_i m+R_i n_i$, with height axis $m$, $R_i=\sqrt{1-h_i^2}$ and spatial unit direction $n_i$. Let $Y$ be the spatial midpoint of $n_1,n_2$ and $V_0$ the forward spatial tangent there. Their spatial angle is asymptotic to $\beta$. In $T_Y S^2$ choose the unit perpendicular $W$ with $A\cdot W>0$. The original identities $A\cdot(C-B)=-u(1-v)$ and $(D-A)\cdot(C-B)=2u(1-v)$ give
$$
\frac{A\cdot V_0}{\beta}\to-\frac16,\qquad
\frac{(D-A)\cdot V_0}{\beta}\to\frac13,\qquad
\frac{A\cdot W}{\alpha}\to\frac1{\sqrt2}.
$$
For the first two, the height component of $C-B$ is $\Delta h$, the radial spatial component is asymptotic to $-\beta^2Y/3$, and the tangent component is asymptotic to $\beta V_0$. For the last, $A$ has spatial angle asymptotic to $\alpha/\sqrt2$ from $Y$. The projection of $D-A$ onto $T_Y S^2$ has norm $O(\beta)$, because its spatial part equals $(c-1)A$ plus a vector of norm $\sqrt{1-c^2-H^2}$.

For a stretch $k>0$ and tilt parameter $\nu$, set $V=\cos(\nu\beta/\alpha)V_0+\sin(\nu\beta/\alpha)W$. Replace $n_1,n_2$ by $\cos(k\beta/2)Y\mp\sin(k\beta/2)V$ at their original heights. Write $x=A\cdot B$, $y=B\cdot C$, $z=C\cdot D$ at the varied stations and set $\gamma_0=5+4\sqrt2$. Divide each forward body inner product by its angular metric factor. Denote the results by $F_1,F_2$. The sum of their normal terms is exactly $(D-A)\cdot(C-B)-(1-y)(x+z)$. Each meridional correction divided by $\beta^2$ tends to $\gamma_0/3$. From the displayed dot products and the exact spatial sine parametrization one obtains the following $C^1$ limits on bounded parameter neighborhoods with $k>0$:
$$
\frac{F_1}{\beta^2}\longrightarrow -\frac{k^2}{2}+\frac13+\frac{k}{6}-\frac{k\nu}{\sqrt2}+\frac{\gamma_0}{3},
\qquad
\frac{F_1+F_2}{\beta^2}\longrightarrow -k^2+\frac{k}{3}+\frac{2(1+\gamma_0)}3.
$$
In particular varying $\nu$ changes the projection of $D-A$ onto $V$ by $O(\beta^2/\alpha)=o(\beta)$ and the projection of $A$ by $\nu\beta/\sqrt2$ to leading order. These bounds also hold after differentiation in the bounded parameters. The second limit has a simple positive root in $k$. There the first equation determines $\nu$ with nonzero derivative $-k/\sqrt2$. The nonsingular limiting Jacobian yields exact nearby body-right joins, with both stations moved by $O(\beta)$.

For arbitrary changes $o(\beta)$ of the two stations at fixed heights, the spatial tangent change of $C-B$ at $Y$ is $o(\beta)$ and the spatial radial change is $o(\beta^2)$. Its pairing with $D-A$ thus changes by $o(\beta^2)$, and $1-y\sim\beta^2/2$ persists. The sum of normal terms is then $o(\beta^2)$, while the sum of the meridional corrections divided by $\beta^2$ tends to $2\gamma_0/3$. This proves the lower bound on movement. For any $O(\beta)$ right repair, the individual meridional correction equivalents survive, since $1-y=O(\beta^2)$ and $H\Delta h\sim2\beta^2/3$. The local logarithmic clock identity gives their stated clock excesses.

For the sharp movement coefficient it suffices to consider changes $O(\beta)$, by the construction. The spatial radial component of the varied $C-B$ along $Y$ is $O(\beta^2)$. The equality $F_1=0$ gives $A\cdot(C-B)=O(\beta^2)$. Since $A\cdot W\asymp\alpha$, this forces the spatial $W$ component to be $O(\beta^2/\alpha)=o(\beta)$. Along any convergent subsequence let $k$ be the signed limit of the $V_0$ component divided by $\beta$. Then $(1-y)/\beta^2\to k^2/2$ and $(D-A)\cdot(C-B)/\beta^2\to 2/3+k/3$. The sum equation forces $k^2-k/3-2(1+\gamma_0)/3=0$. The positive root $k_+>1$ minimizes $|k-1|$ among the two roots. The difference between the varied and original middle chords is therefore at least $(k_+-1)\beta+o(\beta)$ in norm. By the triangle inequality, one movement is at least half that. The symmetric construction attains this coefficient since its heading changes by $o(1)$ and the radii tend to one.

### Retaining the full-span clock with two body-metric right joins {#ou-rh-waist-body-right-global-clock}

The full-span clock equals the sum of the three reset clocks precisely when $xyz=c$. Suppose this equality holds for an acute body-right route with the comparable common heights. Each opening angle is $O(t)$ and the sum of their squares is $t^2+o(t^2)$, where $t=\sqrt{2e}$. In the spatial-angle and height chart divided by $t$, write the limiting leg vectors as $(a,f),(b,g),(d,h)$ with horizontal vectors $a,b,d$. Their squared norms sum to one. The first body right join requires $a\cdot b=-Rfg$, with $R=\lambda^2/\mu^2=6+4\sqrt2>11$. The common-axis cone gives signed endpoint projection $z_0\ge5/\sqrt{26}$ and perpendicular component of norm at most $z_0/5$. The first two adapted endpoint components are $1/2,1/\sqrt2$. Thus $f\ge3z_0/20$ and $g\ge(1/2-\sqrt2/10)z_0>7z_0/20$. This gives $Rfg>1/2$, contradicting $|a\cdot b|\le(|a|^2+|b|^2)/2\le1/2$. The compact limiting argument rules out full-span equality for any sufficiently short comparable common profile.

For the explicit thin common profile, the two body right joins and the full-span equality can be attained simultaneously at the same sharp leading movement. Rotate both varied spatial normals in the plane spanned by $Y,W$ through angle $\xi\beta^2/\alpha$, sending $Y$ toward $W$ and fixing $V_0$. Put them back at the original heights. This adds $o(\beta)$ displacement and leaves $y$ unchanged. The radial term of $C-B$ is $O(\beta^2)$ and the $W$ term is $O(\beta^2/\alpha)$. Their rotations change the two limiting rightness equations by $o(1)$ after division by $\beta^2$, as do the changes $O(\beta^2)$ in $x,z$ in their remaining terms.

Expand the varied spatial waypoints about the original ones. Their displacements have $V_0$ components $\mp(k-1)\beta/2+o(\beta)$, $W$ components $(\mp k\nu/2+\xi)\beta^2/\alpha+o(\beta^2/\alpha)$, and radial components $-(k^2-1)\beta^2/8+o(\beta^2)$. Pairing with $A$ and $D$ uses $A\cdot V_0/\beta\to-1/6$, $D\cdot V_0/\beta\to1/6$, $A\cdot W/\alpha,D\cdot W/\alpha\to1/\sqrt2$, and $A\cdot Y,D\cdot Y\to1$. Both spatial radii tend to one. The middle overlap changes by $-(k^2-1)\beta^2/2+o(\beta^2)$. Summing the leading overlap changes gives the additional $C^1$ limit
$$
\frac{xyz-c}{\beta^2}\longrightarrow\frac{k-1}{6}-\frac{3(k^2-1)}4+\sqrt2\xi.
$$
At $k_+$ the two preceding limiting equations determine $k,\nu$, and this third equation determines $\xi$ with nonzero derivative $\sqrt2$. The joint limiting Jacobian is nonsingular. Hence the exact equations have nearby solutions at short spans. They attain movement $(k_+-1)\beta/2+o(\beta)$ by the sharp body-right lower bound and the $o(\beta)$ added rotation. The two positive adjacent reset-clock excesses retain their previously derived equivalents.

### Proper time of the thin routes at the same full-span clock {#ou-rh-thin-clock-proper-time}

Fix the signed endpoints of the explicit thin common profile and an ultrastatic arrival time $\mathcal T>0$. Among the one-join routes with the same full-span clock and a body-metric right join, all have strictly longer proper time than the constructed double-right route for small spans. The difference is asymptotic to $\mu^2\alpha^2/\mathcal T$, uniformly over the one-join routes.

The profile satisfies $H^2=1-c^2-O(\beta^2)$, with positive slack $1-c^2-H^2$. A one-join route with leg overlaps $x,y$ has $xy=c$ by its clock equality. The normal tangents are perpendicular, and body-metric orthogonality requires one tangent to be angular at the join. If the first leg is angular there, the join height is zero. The second leg's height gain is $H$, so $H^2\le1-y^2$ and $1-x^2\le(1-c^2-H^2)/(1-H^2)$. If the second leg is angular there, the join height is $H/y$. The first leg's height gain requires $H^2\le y^2(1-x^2)$, so $1-y^2\le1-c^2-H^2$. Both cases force the angular leg to have normal angle $O(\beta)$. The other leg has angle and net height asymptotic to $\sqrt2\alpha$. The waist length formula gives total body length $\sqrt2\lambda\alpha(1+o(1))$ uniformly.

Such one-join paths exist. Take the first leg angular, $y=\sqrt{1-H^2}$ and $x=c/y$. If $A,D$ are the fixed endpoints, $m$ is the height axis and $n=(D-Hm)/y$, then $n$ is the waist join. The first arc lies on the waist, the second lies in a meridian, and $A\cdot n=x$.

The constructed double-right route changes the original two waypoints by $O(\beta)$ and retains $h_1\sim h_2\sim\alpha/\sqrt2$ and $H\sim\sqrt2\alpha$. Both outer angles are asymptotic to $\alpha$, while the middle is $O(\beta)$. Its total body length is $\sqrt2\alpha\sqrt{\lambda^2+\mu^2}(1+o(1))$. At each route's constant speed over the common time interval, its proper time is $\sqrt{\mathcal T^2-L^2}$. Subtracting these values and rationalizing gives the stated gap. The comparison uses the specified inverse-Gauss paths.

The two routes also separate in closed tangent transport. Close each by the same direct inverse-Gauss arc from $D$ to $A$. The one-join route forms a normal right triangle with one opening $O(\beta)$. Its closed rotation angle is $O(\alpha\beta)$ uniformly by the spherical triangle formula. For the double route with first waypoint $B$, close the triangle $A,B,D$. In the departure tangent space, the projection of $B$ has vertical and horizontal components of magnitudes $\alpha/\sqrt2+o(\alpha)$, whereas the projection of $D$ is vertical to leading order with magnitude $\sqrt2\alpha+o(\alpha)$. Their wedge has magnitude $\alpha^2+o(\alpha^2)$. The triangle formula $\tan(\Phi/2)=\sqrt{\det G}/(1+\sum_{i<j}G_{ij})$ gives angle $\alpha^2/2+o(\alpha^2)$. Restoring the second waypoint adds the triangle $B,C,D$, whose angle is $O(\alpha\beta)$ because $B,C$ are separated by $O(\beta)$ and $D$ is at angular distance $O(\alpha)$. Composition changes the total angle by at most this amount. Thus the relative angle of the two closed transports is asymptotic to $\alpha^2/2$, even under arbitrary independent rotations of their tangent measurement frames.

At each RH ordinate the two routes give the same scalar phase at the shared clock. Their closed Spin readouts remain separated in the archived finite prime panel. For the spinor lift near the identity put $U=w\mathbf v$ as in the four-station prime readout. The double route has $|U|\sim\alpha^2/4$, and the single route has $|U'|=O(\alpha\beta)$. The unregistered collision radius in the inversion-odd panel is $\sqrt2\,\bigl||U|-|U'|\bigr|$, hence it is asymptotic to $\alpha^2/(2\sqrt2)$. The same leading radius applies to the paired raw traces since their even parts vary by $O(\alpha^2)$ times the Spin vector difference. [Finite prime-phase panel](appendix-a-native-rh-spectral-realization.md)

### Least sum of reset clocks for the comparable heights {#ou-rh-comparable-body-right-clock-energy}

For a convergent sequence of comparable common mounts, let $f,g,h>0$ be the limiting height increments divided by $t=\sqrt{2e}$, and let $X$ be the limiting horizontal endpoint vector in the same unscaled waist chart. Write $S=|X|$, $R=6+4\sqrt2$, $w=Rg(f+h)$, and $d_0=Rg|f-h|$. Define $q_-=(\sqrt{S^2+4w}-S)/2$, $q_+=(\sqrt{S^2+4w}+S)/2$, and $q_*=\max\{q_-,\min\{q_+,\sqrt{d_0}\}\}$. The infimum of the sum of the three acute reset log-clocks, among routes with these original signed endpoints and four fixed heights and with two body-metric right joins, has the equivalent
$$
e\left[f^2+g^2+h^2+w+\frac{S^2}2+\frac{q_*^2}2+\frac{d_0^2}{2q_*^2}\right].
$$

In the limiting waist geometry write the horizontal leg vectors as $a,b,d$ and take $b=q\hat b$ with $q>0$. Both joins require $a\cdot\hat b=-Rfg/q$ and $d\cdot\hat b=-Rgh/q$. The endpoint fixes $X\cdot\hat b=q-w/q$, so a direction exists precisely for $q_-\le q\le q_+$. For fixed $q$ the two remaining perpendicular components minimize the squared length sum by dividing the perpendicular part of $X$ equally. Adding their squares to the three parallel squares gives $w+S^2/2+q^2/2+d_0^2/(2q^2)$. Differentiating gives the clamped minimizer $q_*$. On the comparable common-height cone, $f,h\in[3z_0/20,7z_0/20]$, $g>7z_0/20$, and $S\le1/\sqrt{26}$. Hence $d_0\le2w/5$, $w>1$, and $q_-^2=w-Sq_-\ge w-S\sqrt w>4w/5$. Thus $q_*=q_-$ on this cone, and the minimizing middle direction points opposite $X$ if $X\ne0$.

Any sequence with bounded reset sum divided by $e$ has bounded scaled leg vectors and hence a convergent subsequence. The positive height increments keep the limiting legs nonzero and force $q>0$. Each reset clock is asymptotic to half its squared opening angle, so the flat minimum bounds the limiting reset sum from below. For the upper bound take a limiting minimizing direction and the equal perpendicular split at that direction. Keep the direction and the first leg's perpendicular component fixed while allowing the middle horizontal length and the first leg's parallel component to vary. For $b=q\hat b$ and first parallel component $r$, the limiting equations are $qr+Rfg=0$ and $q(X\cdot\hat b-r-q)+Rgh=0$. Their Jacobian in $(r,q)$ has determinant $-q^2-w$. The same scaled $C^1$ convergence as in the comparable construction gives exact nearby body-right solutions with unchanged heights and endpoints, attaining the limiting minimum.

For the explicit comparable common profile, $(f,g,h)=(1/4,1/2,1/4)$ and $S=0$. The least sum of reset clocks is therefore asymptotic to $3(R+1)e/8$. Its excess over the full direct clock is asymptotic to $(13+12\sqrt2)e/8$.

### Accuracy of the original gates on the thin waypoint repair {#ou-rh-thin-waypoint-native-accuracy}

Carry the original gate actions by the same orthogonal change of frame used to install the explicit common heights. Fix this signed seed and endpoint. The least maximum angular error of approximating the constructed thin clock-preserving waypoints by signed orbit vertices is asymptotic to $(k_+-1)\beta/2$.

The signed gate group is the finite bilateral Hurwitz group. An action whose image enters an $O(\beta)$ neighborhood of the original midpoint cluster must fix the limiting seed. Its tangent action belongs to the twelve tetrahedral rotations. At the scale of the outer leg, the displayed branch seed approaches the second coordinate direction and the two original interior points approach the first. The tetrahedral orbit of the second direction consists of all six signed coordinate directions, with two actions for each image. The two actions giving the first direction yield the two original interior points. The other group images remain separated from the midpoint cluster by at least a constant times the outer leg angle. [Signed Hurwitz group and point stabilizers](appendix-g-matched-clock-prime-readouts.md)

The constructed points lie at signed midpoint distances $\mp k_+\beta/2+o(\beta)$ along $V_0$. The original pair lies at distances $\mp\beta/2+o(\beta)$, and the difference of their prescribed heights is $o(\beta)$. Each constructed waypoint therefore has its corresponding original interior point as nearest orbit vertex. Those two vertices are realized by the original words, giving the upper bound at the same coefficient. Arbitrarily long words in the original alphabet still have this fixed-seed approximation error.

### Exact full-span clock for all thin common height profiles {#ou-rh-thin-all-common-clock}

For all sufficiently short thin common profiles with waist start, two body-metric right joins and the exact full-span clock can be obtained at the original signed endpoints and four heights. Let $\beta$ be the source repair's middle angle, $P=H(h_2-h_1)/\beta^2$, and $R_*=6+4\sqrt2$. Uniformly over the common profiles, $P\ge2/3+o(1)$ and $P=O(\ell)$. Let $k(P)>0$ solve $k^2-(1-P)k-R_*P=0$. The best maximum waypoint movement is $\beta(k(P)-1)/2+o(\beta)$, whether or not the full-span clock equality is imposed on the body-right repair. Each adjacent reset excess is asymptotic to $(R_*-1)P\beta^2/2$ for every such repair with movement $O(\beta)$.

Use normalized increment coordinates and denote the repaired and spectral Schur matrices by $R,S$. The repair chord-length vector $l$ reads out the terminal height in these coordinates. Put $s=\sqrt{1-c^2}$, $\rho=\beta/s$, $a=R^{1/2}l/s$ and $J=R^{1/2}S^{-1}R^{1/2}-I$. Whitened height coordinates have unit length and obey $x^{\mathsf T}Jx=0$. Write $x=za+y$ with $y\perp a$, reflecting to positive $z$. The repaired terminal column minus the spectral one is $\Delta=Rl-Sl$. Its middle entry is $(2/3+o(1))\beta$ and its outer entries are $O(\beta/\ell)$. These follow by dividing the unnormalized terminal column differences by the repair chord lengths after successive subtraction. In particular the middle numerator is $(1+c)[u(1-v)-(p-q)]\sim2\beta^2/3$. Thus $Ja=R^{1/2}S^{-1}\Delta/s$ and $a^{\mathsf T}Ja\sim4\rho^2/9$. On $a^\perp$ the first-order form of $\ell J$ is $-(\log2)\operatorname{diag}(1,2)$ in limiting directions $(0,1,0)$ and $(1,0,-1)/\sqrt2$, by the thin increment Gram difference.

The negative quadratic term bounds $|y|=O(\rho\ell)$ via the equation $z^2a^{\mathsf T}Ja+2z a^{\mathsf T}Jy+y^{\mathsf T}Jy=0$. Moreover
$$
P=z^2 C_0+\frac{z d_2}{\rho\beta}(R^{1/2}y)_2,\qquad
C_0=\frac{(1+c)u(1-v)}{\beta^2}\to1,
$$
where $d_2$ is the middle chord norm. The mixed term in the energy equation is $a^{\mathsf T}Jy=(2/3+o(1))\rho(R^{1/2}y)_2+O(\rho|y|/\ell)$. Absorb the last term into the negative quadratic up to $O(\rho^2/\ell)$. Substitution gives $0\le\rho^2[(4/9+o(1))z^2+(4/3+o(1))(P-z^2 C_0)]+O(\rho^2/\ell)$. With $z\to1$ this proves the lower bound on $P$. The bound on $|y|$ gives $P=O(\ell)$.

For the geometric construction put $M_1=1+P$. In the original spatial midpoint frame, $A\cdot V_0/\beta=(P-1)/2+o(M_1)$ and $D\cdot V_0/\beta=(1-P)/2+o(M_1)$. These follow from the two original middle-chord identities using the radial spatial term $-P\beta^2/2+o(P\beta^2)$. Both $W$ projections are asymptotic to $\alpha/\sqrt2$. The projection of $D-A$ onto the spatial midpoint tangent plane is $O(\beta\ell)$ because $|y|=O(\rho\ell)$. Apply the symmetric stretch $k$, heading change $\nu M_1\beta/\alpha$, and midpoint rotation $\xi M_1\beta^2/\alpha$ while retaining both heights. The two rightness equations and full-span clock equation have the following scaled leading terms in $C^1$ on bounded parameter neighborhoods:
$$
\begin{aligned}
\frac{F_1}{M_1\beta^2}
&=\frac{-k^2+k(1-P)+R_*P}{2M_1}-\frac{k\nu}{\sqrt2}+o(1),\\
\frac{F_1+F_2}{M_1\beta^2}
&=\frac{-k^2+k(1-P)+R_*P}{M_1}+o(1),\\
\frac{xyz-c}{M_1\beta^2}
&=\frac{(1-P)(k-1)/2-3(k^2-1)/4}{M_1}+\sqrt2\xi+o(1).
\end{aligned}
$$
Here $1-y\sim k^2\beta^2/2$ and each metric correction is $(R_*-1)P\beta^2/2+o(M_1\beta^2)$. In the sum equation the slight heading change contributes $O(\beta\ell)\, O(M_1\beta/\alpha)\, O(\beta)=o(M_1\beta^2)$ when paired with $D-A$. In the clock equation the radial stretch contributes $-3(k^2-1)\beta^2/4$. The $V_0$ changes contribute $(1-P)(k-1)\beta^2/2$ and the opposite heading changes cancel to first order. The common shift contributes $\sqrt2\xi M_1\beta^2$. The same estimates for the first parameter derivatives follow from the trigonometric parametrization.

Along any subsequence with $P$ converging in $[2/3,\infty]$, the sum equation has a simple positive root. It is $k(P)$ in the finite limit and $R_*$ at infinity. The other equations determine $\nu,\xi$ with nonzero derivatives. The limiting Jacobian is nonsingular, so the exact solutions exist nearby. The two rotations add $o(\beta)$ movement. For a competing $O(\beta)$ right repair, $F_1=0$ forces its middle $W$ component to be $O(M_1\beta^2/\alpha)=o(\beta)$. Its signed middle $V_0$ component divided by $\beta$ then obeys the same limiting sum equation, because the radial pairing with $D-A$ is $o(M_1\beta^2)$. The negative root at finite $P$ has larger distance from one. The change in middle chord bounds twice the maximum waypoint movement, proving sharpness. The local reset excess follows by the exact logarithmic identity.

In transverse coordinates $Y=y/(\rho\ell)$ the limiting common-height set is the ellipse $(\log2)(Y_2^2+2Y_-^2)=4Y_2/3$. The energy equation converges uniformly on bounded $Y$ sets to this quadratic equation, whose gradient is nonzero along the ellipse. Sign changes along its normals provide nearby exact common profiles. Any point with $Y_2>0$ yields $P\to\infty$. For bounded $P$, the energy estimate strengthens to $|y|=O(\rho\sqrt\ell)$. With $\zeta=y_-/(\rho\sqrt\ell)$ the limiting equation is $4(P-2/3)/3=2\log(2)\zeta^2$. Varying the middle coordinate at fixed $\zeta$ gives a nonzero limiting derivative, so every finite $P\ge2/3$ is realized in the limit. Thus the possible movement coefficients fill the interval from $(k(2/3)-1)/2$ to $(R_*-1)/2$.

The proper-time and closed-transport comparisons extend uniformly to this entire family. The terminal height slack is $1-c^2-H^2=s^2|y|^2=O(\beta^2\ell^2)$. Hence every matched one-join route has an angular leg of angle $O(\beta\ell)=o(\alpha)$. At least one such route exists by the first-angular meridional construction, since equality in the terminal height bound would require $a^{\mathsf T}Ja=0$. For the double route both waypoint movements are $O(\beta)$ and the outer height gains stay asymptotic to $\alpha/\sqrt2$. The body lengths retain the respective equivalents $\sqrt2\lambda\alpha$ and $\sqrt2\alpha\sqrt{\lambda^2+\mu^2}$. At a common ultrastatic arrival time $\mathcal T$, the one-join proper time exceeds the double-join proper time by $\mu^2\alpha^2/\mathcal T\,(1+o(1))$. The one-join closed rotation is $O(\alpha\beta\ell)$, while the double rotation keeps the equivalent $\alpha^2/2$. Therefore the archived inversion-odd prime panel retains separation radius $\alpha^2/(2\sqrt2)$ to leading order, even under independent rotations of the tangent frames.

For the positive-stretch construction at any of these profiles, the original signed gate orbit in the transported frame still has only two orbit points within $O(\beta)$ of the middle cluster. The heading and midpoint changes are $o(\beta)$ uniformly. The two constructed points are at signed spatial distances $\mp k(P)\beta/2+o(\beta)$, while the original orbit points are at $\mp\beta/2+o(\beta)$. The heights differ by $o(\beta)$. Thus the best fixed-orbit approximation to this construction has maximum angular error $\beta(k(P)-1)/2+o(\beta)$, even with arbitrarily long words.

### Changing the canonical native seed at fixed heights {#ou-rh-thin-canonical-seed-heights}

In the canonical cubic-middle word template, changing the seed with an endpoint-registering common orthogonal map gives smaller waypoint errors when only the signed endpoints and total clock are prescribed. Write the canonical source as
$$
A=(w,z_0,x_0,y_0),\quad B=(w,x_0,y_0,z_0),\quad
C=(w,x_0,-y_0,-z_0),\quad D=(w,z_0,-x_0,-y_0).
$$
Here $\beta\sim x_0^3$ and $z_0\sim-\beta/2$. Keep $x'^2+y'^2=x_0^2+y_0^2$, take $z'=b z_0$ and $y'=a\beta/2+o(\beta)$, and register the pairs $(w',z')$, $(x',y')$ to the source by rotations in their respective two-dimensional planes. The two signed endpoints then agree exactly. The reset product equation has an analytic branch with $a=b-1+o(1)$, from the coefficient $1+a-b$ at order $x_0^4$ when parameterizing $y'=a x_0^3/2$. The midpoint and half-chord errors give maximum waypoint error $\beta\sqrt{2(b-1)^2+(b-k(P))^2}/2+o(\beta)$. Minimizing over $b$ gives error $\beta(k(P)-1)/\sqrt6+o(\beta)$ in this template.

Exact interior heights impose an additional obstruction in the same word template. Consider any nearby choice with $x'>0$, signed endpoints registered by a common orthogonal map, and waypoint distances $O(\beta)$ from the constructed repair. Since the middle chord is $O(\beta)$, one has $y',z'=O(\beta)$, and endpoint equality gives $x'=x_0+O(\beta^2/x_0)$. In the canonical coordinates before registration the height axis projects to $H(D'-cA')/(1-c^2)$ in the endpoint span. The orthogonal remainder has norm $O(\beta\ell/\alpha)$. The two identities
$$
(D'-A')\cdot(C'-B')=4y'(x'+z'),
\qquad
A'\cdot(C'-B')=-2(x'y'+y'z')
$$
therefore give $h_2-h_1=2y'+o(\beta)$. The prescribed height difference is $o(\beta)$, so $y'=o(\beta)$.

Write $p',v',p'$ for the new adjacent overlaps. Exact full clock gives $p'^2 v'=c=p^2v$, and $v'-v=O(\beta^2)$ gives $p'-p=O(\beta^2)$. The outer overlap is $p'=1-x'^2-y'^2-z'^2+x'(y'+z')+y'z'$. Using the fixed endpoint radius and $y'=o(\beta)$ gives $z'=z_0+o(\beta)$. Thus the new middle chord length is $\beta+o(\beta)$. The body-right sum equation requires a signed stretch with magnitude bounded away from one. For finite $P_0\ge2/3$ the polynomial $k^2-(1-P_0)k-R_*P_0$ is negative at both $k=1$ and $k=-1$. For $P\to\infty$ the only bounded root is $R_*$. Hence this template cannot give exact heights, exact full clock, and both body right joins in the $O(\beta)$ neighborhood, even with a variable seed and endpoint registration.

### All signed native word configurations near the thin repair {#ou-rh-thin-native-global-approximation}

Use the thin common height profiles and the positive-stretch body-right repair from the preceding section. Let $\beta$ be the source middle angle and $k=k(P)$ its stretch. Allow an arbitrary signed native seed, arbitrary words of the 64 gates, and a common orthogonal registration of the two signed endpoints. Impose the exact full-span reset clock. The infimum of the maximum angular error of the two interior normals is
$$
\beta\,\min\!\left\{\frac{k-1}{\sqrt6},\
\frac12\sqrt{2+b_k^2+(k-b_k)^2+\frac{b_k^2}{(k-b_k)^2}}\right\}+o(\beta),
\qquad
(k-2b_k)(k-b_k)^3=k b_k,\quad 0<b_k<k/2 .
$$
The asymptotic is uniform over the common height profiles. Imposing the four exact heights and both body-metric right joins makes a native route impossible in any fixed $O(\beta)$ neighborhood of the repair, even when the seed and the common registration may vary.

For the reduction, consider any approximating sequence with $O(\beta)$ error, and pass to a subsequence with fixed relative signed actions taking the first vertex to each of the others. The signed gate group is finite. Before registration, the four vertices approach a common fixed quaternion of these actions. The stabilizer acts on its imaginary tangent space through a subgroup of the tetrahedral group $A_4$. Positive acute legs and distinct endpoints give four distinct vertices on an approximating route, except possibly a repeated pair of middle vertices. A repeated middle vertex cannot achieve the infimum. Its middle chord vanishes, so at least one error is $k\beta/2+o(\beta)$, which exceeds the canonical upper bound. In the exact body-right question, positive leg angles already exclude the repetition. The cyclic subgroups have at most three orbit points. For the Klein four subgroup, all four points occur, and the middle overlap equals the endpoint overlap. The product clock would force the product of the two positive acute outer overlaps to equal one. Hence the relative actions generate the full tetrahedral group.

In the tangent chart at the fixed quaternion, the seed radius is of order $\alpha$, the source outer angle. Indeed the three fixed relative actions have trivial joint tangent fixed space, so the largest displacement controls the radius by a constant. An outer leg also bounds the radius from below. The relative action of the middle pair fixes the limiting direction of the first interior vertex, since $\beta=o(\alpha)$. An order-three action would give a diagonal limiting axis. Its tetrahedral orbit consists of four equidistant directions, incompatible with the limiting ratio $\sqrt2$ of endpoint distance to outer leg. An order-two action gives a coordinate axis. Its orbit has six signed axes, and the required distance ratio forces opposite endpoint directions and a perpendicular middle direction. An orthogonal signed coordinate change normalizing the tetrahedral group puts these directions along $e_2,-e_2,e_1$. Conjugation by $\operatorname{diag}(1,1,-1)$ exchanges the two actions sending $e_2$ to $e_1$ and keeps the endpoint actions. Thus the two remaining configurations have the common seed and middle vertices
$$
A'=(w',z',x',y'),\quad B'=(w',x',y',z'),\quad C'=(w',x',-y',-z')
$$
and respective last vertices $(w',z',-x',-y')$ and $(w',-z',-x',y')$. Call these the first and second configurations. The middle angle is $O(\beta)$, so $y',z'=O(\beta)$. The endpoint equation gives $x'=x_0+O(\beta^2/x_0)$, using respectively $x'^2+y'^2=x_0^2+y_0^2$ and $x'^2+z'^2=x_0^2+y_0^2$ with the canonical source notation.

Write $y'=a\beta/2$ and $z'=-b\beta/2$. The full clock deficits, divided by $x_0^4$, have limits $1+a-b$ and $1+a$ in the first and second configurations, respectively. To see this, the middle overlap differs from one by $O(\beta^2)$ and each outer overlap equals $1-x_0^2+O(x_0\beta)$. Their leading cross terms are $x'(y'+z')$ and, respectively, $x'(y'+z')$ or $x'(y'-z')$. These expansions hold with first derivatives on bounded sets of $(a,b)$. The derivative in $a$ is one in both limits. For each fixed $b$ the implicit function theorem gives exact nearby clock solutions, with $a=b-1+o(1)$ and $a=-1+o(1)$ respectively. The endpoint radius fixes $x'$, and unit length fixes $w'$ by the positive root.

To compute the registered errors, let $N=(B+C)/2$ and $F=(C-B)/2$ for the canonical source. Let $S,T$ be the unit endpoint sum and difference, with $T$ proportional to $D-A$. In their perpendicular plane, let $U$ point along the projection of $N$, with the perpendicular direction $V$ chosen so that $F=\beta V/2+o(\beta)$. Use the corresponding orthonormal frame at the candidate endpoints. The target midpoint and half-chord are $N+o(\beta)$ and $k\beta V/2+o(\beta)$. Any nearby registration fixes the first two axes and sends the radial direction in the perpendicular plane to $U+O(\beta/\alpha)$.

In units of $\beta/2$ the registered midpoint errors along $(S,T,U)$ are $(0,0,b-1)+o(1)$ and $(0,b,-1)+o(1)$, respectively. The half-chord errors along $(S,T,U,V)$ are $(0,a,0,\pm b-k)+o(1)$. These follow directly by projecting $(w',x',0,0)$ and $(0,0,-y',-z')$ on the candidate endpoint sum and difference. In the first configuration the midpoint's difference projection vanishes, and projecting off the sum leaves radius $x'-z'+o(\beta)$. In the second configuration its difference projection is $-z'+o(\beta)$ and the radius is $x'+o(\beta)$. Both sum projections differ from the source by $o(\beta)$. The remaining midpoint error along $V$ can be any fixed value by a rotation of order $\beta/\alpha$ about the registered endpoint plane. This rotation leaves the half-chord coefficients unchanged at leading order. Aligning the perpendicular frames gives the sign with half-chord component $b$ along $V$.

For the first configuration the parallelogram identity bounds the squared maximum error, in units of $(\beta/2)^2$, below by $2(b-1)^2+(|b|-k)^2$. The optimum has $b>0$, since replacing negative $b$ by $|b|$ lowers the first term. Taking zero remaining midpoint error attains the bound at $b=(k+2)/3$. In the second configuration, symmetry reduces the calculation to $b\ge0$, and orienting the half chord toward the target is optimal. In fact for a fixed $|b|$, with $d$ the absolute half-chord error along $V$ and $m$ the remaining midpoint component, the minimum over $m$ of
$$
1+\max\{(b+1)^2+(m-d)^2,\ (b-1)^2+(m+d)^2\}
$$
equals $1+(b+1)^2$ for $d^2\le b$, and $2+b^2+d^2+b^2/d^2$ for $d^2>b$. In the first region take $m=d$. In the second region equality of the two quadratics gives $m=b/d$ in the coordinate oriented to the half-chord error. In the source-oriented $V$ coordinate this value is $b/(b-k)$ when $b<k$. The minimum is nondecreasing in $d$, so $d=|b-k|$ is optimal. Values $b>k$ are worse than $b=k$. On $0\le b\le k$ the second-region expression is strictly convex and its derivative is negative at $b=0$. At the unique boundary $(k-b)^2=b$ its derivative agrees with the positive derivative of $1+(b+1)^2$. Its minimizer is therefore the interior root $b_k$ stated above. The two exact clock branches and the free rotation construct matching upper bounds. Conversely every sequence with bounded normalized error has a subsequence in one of these two configurations. This proves the uniform infimum formula as $k$ ranges over its compact limiting interval.

For exact heights, write $m$ for the height axis in the preregistration chart. Its projection onto the endpoint span is $H(D'-cA')/(1-c^2)$. Its remaining norm is $O(\beta\ell/\alpha)$ by the height profile bound. In both configurations $(D'-A')\cdot(C'-B')=4x'y'+O(\beta^2)$, and the additional term $(1-c)A'\cdot(C'-B')$ is $o(\alpha\beta)$. Hence the interior height difference is $2y'+o(\beta)$, which forces $a=o(1)$ for the prescribed heights. The second configuration is excluded by its clock equation. The first forces $b=1+o(1)$ and has middle chord $\beta+o(\beta)$. The body-right sum equation in the preceding section forces a signed stretch separated from both $1$ and $-1$ in magnitude. This excludes the first configuration as well. The argument permits all positive words in the original 64-gate alphabet because their signed actions lie in the finite Hurwitz group.

There is one switch of the minimizing configuration across the limiting stretch interval. Let $D(k)$ be the second squared coefficient minus the first. The parallelogram lower bound gives $D(k)\ge(-k^2+8k+8)/24$, positive for $k\le6$ in this interval. Put $r=b_k/k$. Implicit differentiation at the optimum gives $D'(k)=k[(r-1/2)^2-1/12]+1/3$. The equation for $b_k$ gives $k^2=t(1+t)^3/(1-t)$ with $t=b_k/(k-b_k)$, so $r\ge1/3$ for $k\ge6$. Hence $D$ strictly decreases beyond six. At $k=R_*=6+4\sqrt2$, the feasible trial $b=k/2$ gives $D(k)\le(-k^2+8k+14)/24<0$. This proves the unique switch, numerically at $k=9.43498705\ldots$. Below it the first configuration has smaller error, and above it the second has smaller error.

### No exact native body-right route at the thin common heights {#ou-rh-thin-native-exact-obstruction}

For all sufficiently short thin common height profiles, the original signed 64-gate group cannot realize a positive acute three-leg route at the prescribed signed endpoints and four heights with both body-metric right joins and the exact full-span reset clock. This excludes every middle scale and allows an arbitrary seed and a common endpoint registration.

Suppose such routes exist along a sequence tending to zero. Write $\alpha$ and $\beta\asymp\alpha^3$ for the source outer and middle angles. The exact full-span clock forces the candidate angles to have squares summing to $2\alpha^2+o(\alpha^2)$. In particular all vertices are within $O(\alpha)$ of the initial waist normal. Use local coordinates consisting of the height and the two spatial angular coordinates based there, and divide the three displacements by $\alpha$. Along a subsequence they converge. The height increments have limits $1/\sqrt2,0,1/\sqrt2$ by the thin common-height estimates. The horizontal endpoint separation is $O(\beta\ell)=o(\alpha)$. If $u,v,w$ are the three limiting horizontal displacements, body rightness gives $u\cdot v=v\cdot w=0$ from the positive waist metric coefficients. Also $u+v+w=0$, so $|v|^2=0$. Thus the candidate middle angle is $o(\alpha)$. The first and third horizontal vectors are opposites, and the clock gives both outer angles asymptotic to $\alpha$. This proves the leading shape needed for the finite reduction in the preceding section. The same reduction applies with the middle only $o(\alpha)$, since it uses positivity, the exact clock, and the leading ratios. Hence the signed actions reduce to the same two configurations.

In either chart use $x>0$, $y,z$, put $\delta^2=y^2+z^2$, and denote the middle overlap by $v=1-2\delta^2$. The two outer overlaps are $p,q$ and the direct overlap is $c$. The candidate coordinate $x$ is of order $\alpha$ and $\delta=o(x)$. Let $\Delta=h_2-h_1$, so $\Delta=O(\beta^2\ell/\alpha)$. The height axis in the endpoint span has projection $H(D-cA)/(1-c^2)$ and its perpendicular part has norm $O(\beta\ell/\alpha)$. The projections of the middle chord satisfy $(D-A)\cdot(C-B)=4xy+O(|yz|)$ and $A\cdot(C-B)=O(x|y|+\delta^2)$. Pair the middle chord with the height axis. This gives
$$
|y|=O\!\left(\frac{\beta^2\ell}{x}+\frac{\beta\ell}{x}\delta+x\delta^2\right)=o(x^2).
$$
In the first configuration the last error term can be omitted since $A\cdot(C-B)=-2y(x+z)$. These estimates retain both signs of $y,z$.

In the second configuration, the sum of the two normal inner products of the unnormalized forward tangents is $-(p+q)2\delta^2+4xy$. The sum of their body-metric corrections is $O(\beta^2\ell+x^2\delta^2)$. Indeed the two middle height slopes in those products are $\Delta+O(x\delta^2)$ and the outer slopes are $O(x)$. Thus the right joins require $2xy=2\delta^2+O(\beta^2\ell+x^2\delta^2)$. Expanding the exact reset product gives
$$
pvq-c=x^4+2xy-4y^2-2z^2+o(x^4).
$$
The linear sum of deficits gives the three displayed terms involving $y,z$. The outer deficit product is $x^4+o(x^4)$, and all products involving the middle deficit are $o(x^4)$ since $\delta=o(x)$. Substituting the rightness equation gives $x^4-2y^2+o(x^4)=x^4(1+o(1))>0$. This excludes the second configuration at all scales.

In the first configuration the clock expansion is
$$
pvq-c=x^4+2x(y+z)+2yz-2y^2-4z^2+o(x^4).
$$
If $\delta/\beta$ were unbounded along a subsequence, the stronger height bound would give $y=o(\delta)$, leaving $2xz$ as the sole leading term since $\delta=o(x)$ and $\beta\asymp x^3$. Therefore $\delta=O(\beta)$. The stronger height bound now gives $y=O(\beta^2\ell/x)$ and the clock equation gives $z=-x^3/2+o(\beta)$. The fixed endpoint radius gives $x=x_0+o(\alpha)$ with $x-x_0=O(\beta^2/x_0)$ in source coordinates. Consequently $|C-B|=\beta+o(\beta)$, and because $p=q$ and $p^2v=c$, its common outer overlap differs from the source outer overlap by $o(\beta^2)$.

It remains to use the individual heights when registering this first configuration. Define $S,T$ to be the unit endpoint sum and difference and $N=(B+C)/2$. The normalized projection of $N$ onto their perpendicular plane defines $U$. The normalized perpendicular projection of the middle chord $W=C-B$ defines $V$. In this configuration $N\cdot T=W\cdot S=0$ and the axes $U,V$ are orthogonal. Let $m_S,m_T,m_U,m_V$ denote the components of the height axis in this frame, using each route's own frame. The endpoint components $m_S,m_T$ are fixed by the two heights and $c$. The midpoint height $m\cdot N=(h_1+h_2)/2$ is also fixed. Between the candidate and the source, $N\cdot S$ changes by $O(\beta^2\ell)$, since $N\cdot A$ is the common outer overlap plus $A\cdot W/2$, and $A\cdot W=-2y(x+z)$. The norm of the perpendicular projection of $N$ is of order $x$ and changes by $O(\beta)$, using its formula $w|x-z|/\sqrt{w^2+z^2}$ in either chart. Since $m_S=O(x)$ and $|m_U|=O(\beta\ell/x)$, the two $m_U$ values differ by $O(\beta^2\ell/x^2)$. Their squares differ by $o(\rho^2)$ with $\rho=\beta/\sqrt{1-c^2}$. The fixed norm of the height axis and identical endpoint components now give the same $o(\rho^2)$ bound for the difference of the two squared $m_V$ values.

For the source the exact normal products give $(D-A)\cdot W=2p(1-v)=\beta^2(1+o(1))$. For the candidate, its two body-metric right joins give $(D-A)\cdot W=\beta^2[1-(5+4\sqrt2)P+o(1+P)]$, where $P=H\Delta/\beta^2$. Here $|W|\sim\beta$, the two outer height slopes are asymptotic to $H/2$, and the middle heights change by $\Delta$, with slope corrections $O(\beta^2\alpha)=o(\Delta)$. The formula follows by subtracting the metric corrections from the normal sum. In each chart $\|W-(T\cdot W)T\|\sim\beta$ and $m_T(T\cdot W)=H(D-A)\cdot W/[2(1-c)]$. Reading the fixed height increment therefore gives the respective source and candidate components
$$
m_V^{\rm source}=\rho[P-1+o(1+P)],\qquad
m_V^{\rm candidate}=\rho[(6+4\sqrt2)P-1+o(1+P)].
$$
Their squared difference divided by $\rho^2(1+P)^2$ has a strictly positive lower limit, because $P\ge2/3+o(1)$ and $(R_*P-1)^2-(P-1)^2=(R_*-1)P[(R_*+1)P-2]$ for $R_*=6+4\sqrt2$. This contradicts the bound from the midpoint height, and excludes the first configuration without a proximity hypothesis.

### Terminal height slack needed for a native clock repair {#ou-rh-thin-native-terminal-slack}

Keep the two signed endpoints of the thin common profile. Let $\rho=\beta/\sqrt{1-c^2}$ and assume the perpendicular component of the height axis to the endpoint plane has norm $L\rho+o(\rho)$ with $L<\infty$. Allow the interior heights to change. The threshold for obtaining two body-metric right joins and the exact full-span clock with height changes $o(\alpha)$ along native routes is
$$
L_{\rm crit}=\min_{p>0}\sqrt{\,4(1-1/p)^2+(R_*p-1)^2\,},
\qquad R_*=6+4\sqrt2.
$$
If $L<L_{\rm crit}$ then every such native route incurs maximum height error at least a positive constant times $\alpha$. If $L>L_{\rm crit}$ then exact native routes exist with height changes $O(\beta)$. A degenerate limiting root occurs at equality. The explicitly weighted terminal-column profile has $L=1/3$ and lies below the threshold.

To derive the threshold, suppose first that a sequence of exact native routes changes both heights by $o(\alpha)$. The argument with the limiting horizontal displacements still forces the two outer angles to be asymptotic to $\alpha$ and the middle to be $o(\alpha)$. Reduce to the two signed word configurations. As before let $x>0,y,z$ be the coordinates in that chart, $\delta^2=y^2+z^2$, and $\Delta'=h'_2-h'_1$ the actual middle height increment. Projection onto the endpoint plane gives
$$
\Delta'=2y(1+o(1))+O(x^2\delta).
$$
Here the component of the height axis off the endpoint plane is $O(\rho)=O(x^2)$. The middle chord in either configuration has endpoint-difference pairing $4xy+O(|yz|)$, and its endpoint-sum pairing is respectively zero or $O(|yz|)$. The outer height slopes have equivalents $x$, since $H\sim2x$ and $h'_1,h'_2\sim x$. The two body-angle equations therefore give
$$
4R_*xy-4\delta^2+o(x|y|+\delta^2)+O(x^3\delta)=0 .
$$
The term $4xy$ has an additional $O(|yz|)$ in the first configuration. The body corrections contribute $(R_*-1)H\Delta'(1+o(1))+O(x^2\delta^2)$.

In the second configuration the exact clock residual has expansion $x^4+2xy-4y^2-2z^2+o(x^4)$. If $\delta/x^2\to0$, the angle sum gives $xy=o(x^4)$ and this residual is positive. If $\delta/x^2\to\infty$, the angle sum gives $xy\sim\delta^2/R_*$, hence $y=o(\delta)$ and the clock residual is asymptotic to $-2(1-1/R_*)\delta^2$. Thus $\delta\asymp x^2$. It follows that $xy\sim\delta^2/R_*$, $y\asymp x^3$ and $|z|\asymp x^2$. The midpoint projection onto the endpoint difference gives $h'_1+h'_2-H=-2z+o(|z|)$, since the perpendicular term is $O(x^3)$ and the sum-axis baseline differs from $H$ by $o(x^2)$. The correction to each middle height slope from the middle overlap is $O(x\delta^2)$. In the difference of the angle equations their total contribution is $O(x^2\delta^2)$. The leading difference in the two normal products is $4yz$, and the leading difference in the metric corrections is $(R_*-1)(-2z)(2y)$. The angle difference is therefore $4(2-R_*)yz(1+o(1))$, which cannot vanish.

In the first configuration the angle sum bounds $x|y|$ by $O(\delta^2+x^3\delta)$. This implies $y=o(\delta)$ on any subsequence with $\delta/\beta$ unbounded. The first-configuration clock then has leading term $2xz$, which excludes such subsequences. Consequently $\delta=O(\beta)$, $y=O(\beta^2/x)$, $z=-x^3/2+o(\beta)$, and the middle chord is asymptotic to $\beta$. Use the endpoint frame $S,T,U,V$ in the preceding section, and put $U_0=m_U/\rho$, $V_0=m_V/\rho$, $P'=H\Delta'/\beta^2$. The unit-axis constraint gives $U_0^2+V_0^2\to L^2$. Since $2m_S(N\cdot S)-H=O(x^5)$, the individual heights satisfy $h'_1+h'_2-H=\beta U_0+o(\beta)$. The sum of the angle equations gives $V_0=R_*P'-1+o(1)$. Their normal parts agree exactly. The difference of the metric corrections has leading terms $(p(h'_1+h'_2)-H)\Delta'$ and $(1-v)H^2/2$, times the common positive meridional factor. Its remaining terms are $o(x^2\beta^2)$. Indeed the mid-height slopes are $\Delta'\pm(1-v)h'_{1,2}$, the outer correction from $1-p$ is of order $x^2H$, and the smooth meridional factors differ by $O(x|\Delta'|)$. Dividing the difference by $x^2\beta^2$ yields $(1-U_0/2)P'=1+o(1)$. Thus any limiting $p=P'$ satisfies $U_0=2(1-1/p)$, $V_0=R_*p-1$. Negative $p$ gives larger squared norm than its positive absolute value. This proves the lower bound on $L$.

For the upper bound, parameterize the canonical candidate by $y=A\beta^2/(4x)$, using the exact endpoint radius to fix $x$. The full reset equation solves for $z$ near $-x^3/2$. In the coordinates $z=b x_0^3/2$ the leading clock residual divided by $x_0^4$ is $1+b$ with derivative one, so the solution exists for all bounded $A$ with first derivatives. A rotation in the registered perpendicular plane sets $(U_0,V_0)$ to $(L\cos\theta,L\sin\theta)+o(1)$. In these variables the two scaled angle equations converge with their first derivatives to $R_*A+(R_*-1)V_0-1=0$ and $(1-U_0/2)(A+V_0)-1=0$. The expansions just used follow from the exact body-angle products and the endpoint frame, which are smooth in $A,\theta$ and have denominators asymptotic to positive constants after division by their powers of $x$. The first equation solves for $A$ with derivative $R_*>0$. Substitution gives the circle intersection with $(2(1-1/p),R_*p-1)$. Its positive squared radius function decreases before $1/R_*$, increases after one, and is strictly convex between them, since its second derivative is $8(3-2p)/p^4+2R_*^2$. There is one minimum, and for $L>L_{\rm crit}$ the positive intersections are transverse. The limiting Jacobian is therefore nonsingular and gives exact nearby body-right solutions. Their interior height changes are $O(\beta)$ because each midpoint height is $H/2+O(\beta)$ and the middle differences are $O(\beta^2/x)$.

For the explicit profile the two Schur columns have asymptotically equal coefficients. Their difference in the middle normalized increment coordinate is $(2/3+o(1))\beta$, while the two outer differences are $O(\beta/\ell)$. After whitening and normalizing the combination, its perpendicular component to the terminal direction has norm $\rho(1/3+o(1))$. This gives the claimed $L$. Any candidate with $|U_0|\le1$ in the limiting two angle equations would require $p\ge2/3$ and $|V_0|\ge2R_*/3-1>1$, so $L_{\rm crit}>1$. Thus the lower bound applies to the explicit profile.

Near the threshold one can use a finite-span value instead of the limiting one. Let $x_0$ be the positive canonical source coordinate and take $L$ to be the actual normalized terminal slack. For all small $x_0>0$ there is an analytic threshold $L_{\rm crit}(x_0)=L_{\rm crit}+O(x_0^2)$ in a fixed neighborhood of $L_{\rm crit}$. There are respectively zero, one and two nearby positive-parameter solutions below, at and above this threshold. These solutions give the distinct interior height pairs at fixed endpoints.

For the local argument parameterize the height axis directly by its scaled components $U,V$ in the perpendicular endpoint plane. Its terminal height is $s\sqrt{1-\rho^2(U^2+V^2)}$, with $s=\sqrt{1-c^2}$. At fixed direct overlap the clock equation first solves for the middle coordinate $z$. The body sum then solves for $A$ with nonzero derivative $R_*$. The difference equation can be solved in $U$ as a function of $V$ near the minimizing point. Its limiting derivative after eliminating $A$ is $-p/2\ne0$, because $p=(1+V)/R_*$ at leading order. This gives a smooth curve whose squared slack is $U(V,x_0)^2+V^2$. The limiting squared slack has a nondegenerate minimum by the strict second derivative above. Therefore the minimum and its parameter continue analytically, and the level equation has the stated root counts near the minimum. In the scaled equations all factors are analytic and even in $x_0$. This uses that the canonical source coordinates, the angle $\beta$, and the heights extend with odd parity and that the meridional factors are even in height. The threshold differs by $O(x_0^2)$. The full-scale reduction excludes the second configuration, and the positive minimum lies strictly below all feasible negative-parameter minima, so no additional branch enters this neighborhood.

### Least height change on the native clock branches {#ou-rh-thin-native-height-minimum}

Keep the signed endpoints of any sufficiently short thin common profile. In the source endpoint frame let $U_{\rm RH}$ be the height-axis radial component $m_U/\rho$, with $\rho=\beta/\sqrt{1-c^2}$, and let $L$ be its normalized perpendicular norm. Define the height error as the maximum absolute change of the two interior heights. The full clock and the two body-metric right joins are exact throughout.

If $L$ tends to a finite value for which the real roots of
$$
f(p)=L^2,\qquad f(p)=4(1-1/p)^2+(R_*p-1)^2,\quad p\ne0
$$
are nonempty and simple, the least error is
$$
\frac{\beta}{2}\min_{f(p)=L^2}|2(1-1/p)-U_{\rm RH}|+o(\beta).
$$
The root set in this formula may be evaluated at the limiting $L$. Positive roots enter at the threshold above. Negative roots have their own strictly higher threshold. In fact $f(-s)=4(1+1/s)^2+(R_*s+1)^2$ for $s>0$ is strictly convex, and is larger than $f(s)$ for every $s$. At each threshold the corresponding finite-span branch count is determined by its own analytic minimum. The same endpoint-frame proof applies because the parameter derivative in the difference equation is $-p/2\ne0$. For each exact clock branch the midpoint height is $H/2+\beta U/2+o(\beta)$ and the middle increment is $o(\beta)$. The source midpoint has the same expansion with $U_{\rm RH}$. This gives the error formula. All competitors achieving a bounded error divided by $\beta$ are in the two configurations of the finite reduction, and the angle-difference obstruction excludes the second. Every simple limiting root is reached by the analytic equations of the first.

If $L\to\infty$, there are exactly four first-configuration solutions near the prescribed leading heights for all sufficiently short spans, up to registrations with the same height components. Their radial components are respectively $L+o(1)$, $-L+o(1)$, and $2+o(1)$ for each of the other two. The least error is
$$
\frac{\beta}{2}\min\bigl\{|U_{\rm RH}-2|,\ L-|U_{\rm RH}|\bigr\}+o(\beta).
$$

For this case $L=O(\ell)$ by the common height ellipse. The same leading horizontal and finite-word reduction applies to competitors with $o(\alpha)$ height error. The second configuration again has middle radius $\delta\asymp x^2$, $y\asymp x^3$, $|z|\asymp x^2$, and angle difference $4(2-R_*)yz(1+o(1))$. Indeed, replacing the finite normalized slack by $L$ adds $O(x^2 L\delta)$ to the middle-height estimate and $O(x^3 L\delta)$ to the angle sum. At $\delta\asymp x^2$ this changes the middle-height estimate by $o(x^3)$. The signs of the clock residual at $\delta\ll x^2$ and $\delta\gg x^2$ persist since $xL\to0$. The extra contribution $O(x^3L)$ to midpoint height is $o(x^2)$. Thus the angle difference remains nonzero. In the first configuration the same sum and clock bound gives $\delta=O(\beta)$ and $y=O(\beta^2(1+L)/x)$, so $A=4xy/\beta^2=O(1+L)$.

For uniform control of the first-configuration equations set $r=\sqrt{(1-c)/2}$, let $\beta=r^3 B(r^2)$ with $B(0)=1$ analytic, and use the coordinates $y=A\beta^2/(4r)$, $x=\sqrt{r^2-y^2}$ and $z=r^3 Z/2$. The defining body of the coordinates has $w^2=1-r^2-z^2$. The clock residual divided by $r^4$ is $1+Z+O(r^2\operatorname{poly}(1+|A|))$ on bounded $Z$, with the same estimate on first derivatives of the remainder. This follows by expanding $p=1-r^2-z^2+x(y+z)+yz$, $v=1-2(y^2+z^2)$. It solves for $Z=-1+o(1)$ uniformly on $|A|\le C(1+L)$ with first derivatives. For the registered frame use the exact height formulas
$$
h_N=\frac{H(w^2+xz)}{2(w^2+z^2)}
       +\rho U\,\frac{w(x-z)}{\sqrt{w^2+z^2}},\qquad
\Delta'=\frac{H y(x+z)}{r^2}+\rho V\,\frac{2(y^2-xz)}r .
$$
The endpoint height is $H=\sqrt{1-c^2}\sqrt{1-\rho^2(U^2+V^2)}$. The two angle equations, divided by $\beta^2$ for the sum and by $(R_*-1)r^2\beta^2$ for the difference, have respectively the leading expressions
$$
R_*A+(R_*-1)V-1,\qquad (U/2-1)(A+V)+1 .
$$
The remainders and their first derivatives are $O(r^2\operatorname{poly}(1+|A|+|U|+|V|))$. In the height formulas the square roots have arguments $1+O(r^2\operatorname{poly}(1+|A|+|U|+|V|))$. Expand them and the smooth even meridional factor through the first nonzero powers of $r$. The height difference starts at $r^5$ and the offset of $h_N$ from $H/2$ at $r^3$. Substitution into the exact sum and difference products gives the displayed estimates after cancelling $r^6$ and $r^8$ respectively. All polynomial factors in the estimates are absorbed by powers of $r$ since $L=O(\log(1/r))$. Solving the sum for $A$ leaves the equation
$$
(2-U)(1+V)=2R_*+o(1)
$$
on the circle of radius $L$, with the same $o(1)$ bound on first derivatives of the remainder.

On this circle at least one coordinate has absolute value at least $L/\sqrt2$. A large $U$ forces $V=-1+O(1/L)$, and a large $V$ forces $U=2+O(1/L)$. Each sign gives one solution. For example near $|U|=L$, parameterize by $V$ with $U=\pm\sqrt{L^2-V^2}$. The derivative of the left side has magnitude asymptotic to $L$. Evaluating at $V=-1$ and $V=-1\mp C/L$ for a fixed sufficiently large $C$ gives opposite signs after subtracting $2R_*$. The analogous parameterization by $U$ gives one root near each $V=\pm L$. The derivative estimate gives uniqueness in each interval. This proves the four-solution classification. The exact height formulas give $h_N=H/2+\beta U/2+o(\beta)$ and $\Delta'=o(\beta)$ uniformly over these roots and the source. The best of the four errors is the displayed minimum. The constructed errors are $O(\beta L)=o(\alpha)$, so any better competitor also belongs to this exhaustive reduction.

### Registered signed Spin on the native clock branches {#ou-rh-thin-native-registered-spin}

Compare the continuous thin double-right repair at the four RH heights with any exact-clock native double-right solution whose altered interior heights have error $o(\alpha)$. Fix the signed endpoints. Let $L$ be the normalized perpendicular height-axis norm, $U_{\rm RH}$ the source radial height-axis component in those units, and $U$ the corresponding component of the native solution. Write
$$
\vartheta=\arccos(U/L),\qquad \vartheta_{\rm RH}=\arccos(U_{\rm RH}/L).
$$
Allow either common orthogonal registration of the endpoint-perpendicular plane. The least relative closed tangent rotation angle for this native branch is
$$
\alpha^2\sin\!\left(\tfrac12|\vartheta-\vartheta_{\rm RH}|\right)+o(\alpha^2).
$$
The comparison uses a common registered tangent frame and the same minor return arc. The positive-scalar Spin lifts have relative angle equal to half the tangent rotation angle.

To verify the formula, write $T_A=(D-cA)/\sqrt{1-c^2}$ for the unit departure tangent to the direct arc, and let $u$ be the physical radial unit vector in the plane perpendicular to the endpoints. The candidate midpoint has perpendicular norm asymptotic to $\alpha/\sqrt2$. Its two adjacent vertices differ by $O(\beta)$ on every exact native branch from the first configuration. The same is true of the continuous height-preserving repair. The triangle with first waypoint and endpoints has leading rotation bivector $\alpha^2(u\wedge T_A)/2$. Indeed its tangent wedge has norm asymptotic to $\alpha^2$, so the spherical triangle formula gives half that leading angle. The remaining middle triangle has angle $O(\alpha\beta)=o(\alpha^2)$. Subtracting the infinitesimal generators in the common tangent frame gives relative angle $\alpha^2\|u-u_{\rm RH}\|/2+o(\alpha^2)$, since both $u$ vectors are perpendicular to $T_A$. In the endpoint-perpendicular plane each allowed $u$ has dot product $U/L$ with the unit height-axis projection. There are two azimuths when the dot product is strictly inside $(-1,1)$, related by reflection preserving the endpoints and the height axis. On the same side as $u_{\rm RH}$ their separation is $2\sin(|\vartheta-\vartheta_{\rm RH}|/2)$, and this minimizes the separation. The formula extends by continuity to endpoint azimuths.

For a finite limiting slack $L$ with simple clock branches, the possible native angles are obtained by substituting $U=2(1-1/p)$ for the real roots of $f(p)=L^2$. The RH component satisfies $|U_{\rm RH}|\to\sqrt{L^2-1/9}$. In fact the common-height energy with transverse norm $O(\rho)$ gives middle transverse coordinate $-1/3+o(1)$ in units of $\rho$, since the mixed coefficient is $4/3$ and the constant is $4/9$. The endpoint-frame middle coordinate gives the same projection because it is aligned with the normalized middle chord at leading order. Consequently a leading rotation match can occur only when
$$
U_{\rm RH}\to 2-3R_*\quad\hbox{or}\quad U_{\rm RH}\to2-\tfrac32 R_*.
$$
These values come from $R_*p-1=\mp1/3$. Each yields a simple positive root and permits the leading match at its specified finite slack. Other simple finite slacks give a strictly positive coefficient of $\alpha^2$ after optimizing over all exact native clock branches.

For growing slack the four native branches have limiting $U/L$ in $\{-1,0,1\}$. Thus if $U_{\rm RH}/L\to u_0$, the least relative angle divided by $\alpha^2$ tends to
$$
\min_{a\in\{0,\pi/2,\pi\}}\sin\!\left(\tfrac12|\arccos u_0-a|\right).
$$
The radial-coordinate error determining the least height change and the registered Spin separation are both determined by the same endpoint plane. Each uses its own metric on that plane.

The signed departure axis resolves both finite-slack cases of leading rotation agreement. Write $(w,\mathbf v)$ for the positive-scalar closed Spin lift, and $z=|\mathbf v\cdot T_A|$. Uniformly over the native clock branches with height error $o(\alpha)$, the respective magnitudes are
$$
z_{\rm cont}=\frac{k(P)\alpha\beta}{4\sqrt2}(1+o(1)),\qquad
z_{\rm nat}=\frac{\alpha\beta}{4\sqrt2}(1+o(1)).
$$
Both routes have an interior midpoint with perpendicular norm $\alpha/\sqrt2+o(\alpha)$. The continuous middle chord is $k(P)\beta$ to leading order in the direction perpendicular to this midpoint and the endpoint plane. The native middle chord has the same property with factor one. For $N=(B+C)/2$ and $W=C-B$, multilinearity gives $\det(A,B,C,D)=\det(A,N,W,D)$. Its magnitude is therefore $\sqrt{1-c^2}\,\alpha\beta/\sqrt2$ times the respective stretch, up to relative $o(1)$. Substituting in the exact four-vertex axial Spin formula, whose near-identity factor is $1/(4\sqrt{1-c^2})$, gives the displayed magnitudes. [Exact axial Spin identity](appendix-g-reflected-route-transport.md)

Registrations fix the signed departure axis, and any sign change of the axial Spin component preserves its magnitude. Thus the relative angle is bounded below by $(k(P)-1)\alpha\beta/(2\sqrt2)(1+o(1))$, using the axial component difference of the two lifts. The archived doubled axial row at zero ordinate index $142$ gives an inversion-odd half-trace of $4w(\mathbf v\cdot T_A)$. Since $w=1+o(1)$, the common-report radius for this row alone, minimized over the two orientation signs, is asymptotic to $(k(P)-1)\alpha\beta/(2\sqrt2)$. The scalar full-span clock matches exactly throughout this comparison. [Archived prime-phase panel](appendix-a-native-rh-spectral-realization.md)

### Exact midpoint registration at the two finite-slack matches {#ou-rh-thin-native-spin-leading-matches}

There are two families of thin RH common profiles, one near each finite-slack match above, for which the source radial direction and an exact-clock native branch's radial direction can be aligned exactly at both signed endpoints. Let $R_*=6+4\sqrt2$, and let $k_0$ be the positive root of $k_0^2-k_0/3-2R_*/3=0$. The least relative closed tangent rotation between the continuous height-preserving repair and the native branch on these tunings has equivalents
$$
(k_0-1)\frac{\alpha\beta}{2\sqrt2}
\quad\hbox{near }U=2-3R_*,
\qquad
(k_0+1)\frac{\alpha\beta}{2\sqrt2}
\quad\hbox{near }U=2-\tfrac32R_* .
$$
The two routes keep the same signed endpoints and exact full-span clock. The native branch may change the interior heights as in the preceding sections.

In the source endpoint frame let $U,V$ be the radial and transverse components of the height axis divided by $\rho=\beta/\sqrt{1-c^2}$. The positive terminal projection is $\sqrt{1-\rho^2(U^2+V^2)}$ in the unit terminal direction. On bounded $U,V$ sets, the common-height equation divided by $\rho^2$ converges in $C^1$ to $4/9+4V/3=0$. This follows from the uniform whitened height equation. The source transverse frame direction tends to the normalized middle chord, so its transverse coefficient has the same sign as in that equation. Thus the common profile defines $V_{\rm RH}(U)=-1/3+o(1)$ in $C^1$ near either proposed value of $U$.

The exact native body-angle and clock equations in this range define the curve $V_{\rm nat}(U)=(R_*/(1-U/2))-1+o(1)$ in $C^1$, as follows by first solving the clock and angle sum and then using the angle difference. Its limiting derivative is $R_*/[2(1-U/2)^2]>0$. Equating $V_{\rm nat}$ to $V_{\rm RH}$ near the first value of $U$, and to $-V_{\rm RH}$ near the second, therefore gives exact profiles at every sufficiently short span by the simple-root argument. At either tuning the norm of the perpendicular height axis is the same in the two charts. A common orthogonal registration of the endpoints may identify the radial unit vectors. The physically mapped middle-chord directions then have the same sign at the first tuning and opposite signs at the second. The source height profile has $P\to2/3$, so the continuous stretch tends to $k_0$.

In these registered frames, let $N$ and $W$ denote the interior midpoint and middle chord. The radial norms of the native and source midpoints differ by $O(\beta^2/\alpha)$, since both first-configuration clock solutions have $z=-x^3/2+O(x^5)$ and the same endpoint radius. Their endpoint-plane components differ by $o(\beta)$. The continuous construction shifts the source midpoint by $O(\beta^2/\alpha)=o(\beta)$, and its middle chord is $k_0\beta$ times the source transverse direction plus $o(\beta)$. The native middle chord has magnitude $\beta+o(\beta)$ in the same transverse direction with the specified sign. In the departure tangent chart, put the origin at $A$ and denote the projected endpoint by $D_t$. The ordered loop has quadratic tangent rotation bivector
$$
\tfrac12\bigl[N_t\wedge D_t+(N_t-D_t/2)\wedge W_t\bigr].
$$
This is the sum of the oriented triangle bivectors through the origin. The Taylor remainder for this small-loop rotation is cubic in the tangent coordinates, with derivative $O(\alpha^2)$. The rotations compared here differ in their waypoint coordinates by $O(\beta)$, so the difference of the remainders is $O(\alpha^2\beta)=o(\alpha\beta)$. The midpoint difference contributes $o(\alpha\beta)$ to the first term. Also $N_t-D_t/2=(\alpha/\sqrt2)u+o(\alpha)$, with $u$ the common radial unit vector. The second term therefore gives exactly the asserted leading relative bivector, with the middle-chord difference of magnitude $(k_0\mp 1)\beta$. Commutators in passing to the relative rotation are also $o(\alpha\beta)$, since the two rotation generators are individually $O(\alpha^2)$ and differ by $O(\alpha\beta)$.

The alternate physical azimuth for that native branch gives a nonzero leading separation at scale $\alpha^2$, because $|V_{\rm RH}|\to1/3$ in the scaled plane and $U$ has a fixed finite limit. All other native clock roots at the same slack have a different limiting radial projection. Hence the aligned choice gives the stated least angle across the native branches with interior-height error $o(\alpha)$.

The two outer body lengths change by $o(\beta)$ on each tuned comparison. In the common normal chart the corresponding endpoints differ by $O(\beta)$ in the transverse direction perpendicular to the leading radial-endpoint plane, plus displacements $o(\beta)$ in other directions. In height and angular coordinates at the waist, divide the coordinates and each outer body length by $\alpha$. The inverse-Gauss length of the minor arc converges in $C^1$ to the constant waist-metric chord norm on bounded sets with the normalized chord bounded away from zero. This follows from the smooth pulled-back metric and minor-arc parametrization. The limiting length derivative in the transverse direction vanishes. The mean value formula therefore gives the claimed $o(\beta)$ length changes. Each middle chord is angular to leading order, so the continuous body length exceeds the native one by $\mu(k_0-1)\beta+o(\beta)$, with $\mu=1/\sqrt2-1/2$. Both total body lengths are asymptotic to $\sqrt2\alpha\sqrt{\lambda^2+\mu^2}$, with $\lambda=1/\sqrt2$. At the same fixed ultrastatic arrival time $\mathcal T$ the native proper time exceeds the continuous one by
$$
\frac{\sqrt2\mu\sqrt{\lambda^2+\mu^2}}{\mathcal T}(k_0-1)\alpha\beta(1+o(1)).
$$
This follows by rationalizing the difference of the two proper times.

In the aligning registration the leading Spin-vector difference is parallel to the signed departure axis. The doubled axial row at ordinate index $142$ attains the leading common-report radius of the full archived inversion-odd panel. Indeed the radius is the maximum of the absolute row evaluations of the Spin-vector difference weighted by the scalar parts. The axial coordinate of any archived row has magnitude at most two. The doubled row attains two, and the transverse difference is $o(\alpha\beta)$. Thus the radius is asymptotic to the respective closed tangent rotation difference displayed above. The even terms of the paired raw traces have derivative $O(\alpha^2)$ near both lifts and do not change this leading radius.

### Unrestricted interior heights and the registered Spin obstruction {#ou-rh-thin-native-unrestricted-observable-obstruction}

Fix the signed endpoints of a sufficiently short thin common profile. The continuous double-right repair retains the four RH heights and the exact full-span clock. Compare it with any native positive acute three-leg route that has the same endpoints, the same exact full-span reset clock, and both body-metric right joins. Allow arbitrary interior heights for the native route. In a common registered tangent frame, let $\Psi$ be the relative closed tangent rotation angle after the direct minor return arc. Uniformly over the common profiles and these native routes,
$$
\Psi\ \ge\ (k(P)-1)\frac{\alpha\beta}{2\sqrt2}+o(\alpha\beta).
$$
The same lower bound applies to the common-report radius of the full archived inversion-odd panel in this registration. In particular these native routes cannot match the registered closed transport by adjusting both interior heights. The tuned finite-slack profiles of the preceding section give the sharp coefficients $k_0-1$ and $k_0+1$ even with arbitrary native interior heights.

For the reduction, take any sequence of native competitors with $\Psi=o(\alpha^2)$. The exact clock bounds every candidate angle by $O(\alpha)$ and gives a sum of squared angles $2\alpha^2+o(\alpha^2)$. All four native vertices are distinct. Consecutive vertices differ by the positive-angle hypothesis. A repetition of the first and third or the second and fourth would make the reset product equal to the direct overlap times the square of a strictly acute leg overlap. The signed endpoints themselves are distinct.

Pass to a subsequence with fixed relative native actions and a common limiting quaternion before registration. The actions fix that limit and act in its tangent space through a subgroup of the tetrahedral group. A cyclic subgroup cannot give four distinct vertices. In the Klein four orbit the middle and direct overlaps agree, which would again force the outer overlap product to equal one. Thus the actions generate the full tetrahedral group. Their trivial common tangent fixed space makes the radius from their common fixed point $O(\alpha)$. One may see this by bounding the norm of an imaginary seed vector by a constant times the maximum of its three displacements under the fixed relative actions. The four signed vertices have the same norm of their imaginary parts in this chart. In any leading tangent limit scaled by $\alpha$, the registered vertices therefore lie on a sphere. They also lie in the common initial tangent space, since their components normal to that space differ by $O(\alpha^2)$. These statements follow after a further subsequence of the common orthogonal registrations.

In this limit put the initial vertex at zero and denote the three displacement vectors by $a,b,d$. The endpoint vector $D_t=a+b+d$ has length $\sqrt2$, and points along the vertical height axis because the endpoint-perpendicular height-axis norm is $O(\beta\ell/\alpha)=o(1)$. The two limiting body-right equations use the positive constant waist inner product with coefficients $\mu^2,\lambda^2$ on the horizontal and vertical subspaces. To second order the rotation bivector of the loop is one half of
$$
a\wedge b+(a+b)\wedge D_t.
$$
The limiting continuous rotation has zero axial component and magnitude $1/2$ in units of $\alpha^2$. The hypothesis $\Psi=o(\alpha^2)$ therefore makes the horizontal parts of $a$ and $b$ collinear, and gives a nonzero limiting loop bivector. All four leading vertices lie in a plane containing $D_t$.

Suppose $b\ne0$ and both $a,d$ are nonzero. The two body-right conditions in that plane make $a,d$ parallel. The four vertices lie on a circle, obtained by intersecting their limiting sphere with the plane. Reflection across the diameter perpendicular to the parallel chords exchanges the endpoints of each chord. Thus the direct and middle chords have the same length $\sqrt2$. This exhausts the clock sum of squares and contradicts the two nonzero outer chords. If exactly one outer chord vanishes, the remaining two are also perpendicular in the round inner product, since the clock gives their squared norms summing to the squared norm of the direct chord. Their perpendicularity for both inner products forces the product of their vertical components to vanish, because $\lambda\ne\mu$. With vertical total displacement and zero horizontal total displacement, this forces one of the two remaining chords to vanish. This case has zero loop bivector. A single remaining chord also has zero loop bivector.

Consequently $b=0$ and the two outer chords give the entire nonzero leading loop. Write the first chord's vertical component as $v$ and the length of its horizontal component as $u$. The limiting bivector magnitude is $u\sqrt2/2$, so $u=1/\sqrt2$. The clock sum now reads $2u^2+v^2+(\sqrt2-v)^2=2$, forcing $v=1/\sqrt2$. The native interior heights have the prescribed leading heights, hence their errors are $o(\alpha)$. The conclusion holds for the full original sequence, since the argument applies to every subsequential limit.

The first-configuration classification for $o(\alpha)$ height errors now applies. Its middle chord is $\beta(1+o(1))$, with leading direction perpendicular to the endpoint plane and the interior radial midpoint. This gives the axial Spin magnitude $\alpha\beta/(4\sqrt2)(1+o(1))$. The continuous repair has $k(P)$ times that magnitude to leading order. The difference of axial magnitudes bounds the relative rotation from below by twice that difference asymptotically. Any sequence failing the displayed uniform bound would already have relative angle $O(\alpha\beta)=o(\alpha^2)$, so the reduction applies to it. This proves uniformity.

For the finite panel use a common registered departure axis and a common choice of the transverse frame. The panel contains the three doubled coordinate rows, so a common-report radius $o(\alpha^2)$ implies a difference $o(\alpha^2)$ between its weighted Spin vectors. Both lifts are near the identity and their scalar parts tend to one. This implies $\Psi=o(\alpha^2)$, and the same reduction applies. The doubled axial row has common-report radius twice the absolute difference of the weighted axial coordinates. Its lower bound is the displayed one. On either exactly aligned tuning, competitors with radius $O(\alpha\beta)$ must again have $o(\alpha)$ height error. The leading-angle match then picks the unique native orbit and physical azimuth from the preceding analysis, and the doubled axial row attains the stated coefficient for that tuning.

### Uniform proper-time separation on the body-right native clock branches {#ou-rh-thin-native-uniform-proper-time}

Fix signed endpoints and a sufficiently short thin RH common profile. Compare the continuous repair retaining those four heights with any native route having both body-metric right joins, the exact full-span clock, and interior height errors $o(\alpha)$. At a common fixed ultrastatic arrival time $\mathcal T$, the native proper time exceeds the proper time of the continuous repair by
$$
\frac{\sqrt2\,\mu\sqrt{\lambda^2+\mu^2}}{\mathcal T}\,(k(P)-1)\alpha\beta
  +o(\alpha\beta),
\qquad \lambda=1/\sqrt2,\quad \mu=1/\sqrt2-1/2.
$$
The expansion holds along all such competitors, including logarithmically growing terminal slack. It is independent of the radial azimuth of their registered tangent planes.

The first-configuration classification gives native middle angle $\beta(1+o(1))$, and the continuous repair gives middle angle $k(P)\beta(1+o(1))$. Both have middle height increment $O(\beta^2(1+\ell)/\alpha)=o(\beta)$. Their middle body lengths are accordingly $\mu\beta+o(\beta)$ and $\mu k(P)\beta+o(\beta)$. This follows by using the regular inverse-Gauss metric along the angle-parametrized normal arc. The heights there are $O(\alpha)$, and the height speed is the normalized height increment plus $O(\alpha\beta)$. Thus the speed approaches the angular coefficient uniformly.

For both routes the outer angles equal $\alpha+o(\beta)$. In the native route both outer overlaps are $\sqrt{c/v}$ where $v$ is its middle overlap. That middle overlap differs from the source one by $o(\beta^2)$. In the continuous repair the bounded stretch, heading and midpoint changes in the body-right construction give outer overlap changes $O(\beta^2(1+P))$, and dividing by the outer sine gives $o(\beta)$ angle changes. The midpoint height has the form $H/2+\varepsilon$ with $\varepsilon=O(\beta(1+\ell))$. For the continuous route this follows from the original common-height estimate. For the native route it follows from the exact endpoint-frame midpoint formula and the bound on the perpendicular height-axis norm. In both routes the height difference of the middle vertices, denoted $\delta$, is $O(\beta^2(1+\ell)/\alpha)$.

Let $F(t,h_0,h_1)$ be the body length of the inverse-Gauss minor arc of angle $t$ with endpoint heights $h_0,h_1$. This length depends only on these three variables, since the height as a function of normal arclength is the sine interpolation of the endpoint heights. Uniformly for $t\asymp\alpha$ and heights of order $\alpha$, $F(\alpha t_0,\alpha a,\alpha b)/\alpha$ differs from
$$
\sqrt{\mu^2t_0^2+(\lambda^2-\mu^2)(b-a)^2}
$$
by $O(\alpha^2)$ with its first two derivatives on bounded coordinate sets where $t_0$ is bounded away from zero. In fact the sine interpolation and its height speed have even expansions in $\alpha$ after the stated scaling, and the pulled-back speed is smooth and even in the height near the waist. The positive angular coefficient bounds the square-root integrand away from zero after scaling. This also bounds the original derivatives in either endpoint height by $O(1)$, in the angle by $O(1)$, and the second derivatives in the heights by $O(1/\alpha)$.

Replace the two outer angles by $\alpha$, which changes their summed lengths by $o(\beta)$. The resulting sum is
$$
G(\varepsilon,\delta)=
 F(\alpha,0,H/2+\varepsilon-\delta/2)
 +F(\alpha,H/2+\varepsilon+\delta/2,H).
$$
The derivative in $\varepsilon$ at $(0,0)$ is $O(\alpha^2)$. The two derivatives of the flat leading norm cancel exactly since the two reference height differences are identical. The derivative in $\delta$ is bounded, and the second derivative in $\varepsilon$ is $O(1/\alpha)$. Consequently
$$
G(\varepsilon,\delta)-G(0,0)
 =O\!\left(\alpha^2|\varepsilon|+\varepsilon^2/\alpha+|\delta|\right)
 =o(\beta)
$$
for both routes. Their outer body-length sums therefore differ by $o(\beta)$ even when the midpoint radial directions make a fixed angle.

The difference of total body lengths is thus $\mu(k(P)-1)\beta+o(\beta)$, with the continuous route longer. Each total body length is asymptotic to $\sqrt2\alpha\sqrt{\lambda^2+\mu^2}$. Rationalizing the two proper times $\sqrt{\mathcal T^2-L^2}$ gives the displayed formula. Together with the unrestricted registered Spin reduction, this applies to every native competitor whose relative rotation is $o(\alpha^2)$, even if no height condition is imposed on that competitor.

### Unrestricted interior heights and the proper-time obstruction {#ou-rh-thin-native-unrestricted-proper-time}

At the signed endpoints of a sufficiently short thin common profile, compare the continuous double-right repair with any positive acute native three-leg route having both body-metric right joins and the same exact full-span clock. The native interior heights are free. At the same fixed ultrastatic arrival time $\mathcal T$, the absolute proper-time gap is uniformly bounded below by
$$
\frac{\sqrt2\,\mu\sqrt{\lambda^2+\mu^2}}{\mathcal T}(k(P)-1)\alpha\beta
  +o(\alpha\beta).
$$
Each native route classified with height error $o(\alpha)$ attains this coefficient. In particular native routes with freely adjusted heights also fail to match the proper time. The proof combines the degenerate clock limits with an exact finite calculation for the nondegenerate limits.

Suppose the proper-time gap along a sequence is $o(\alpha^2)$. Both paths have length $O(\alpha)$ from the full clock. Rationalizing the proper-time difference, and using the known continuous length, forces the native length divided by $\alpha$ to tend to $\sqrt2\sqrt{\lambda^2+\mu^2}$. The leading clock equation gives the native limiting displacements $a,b,d$ with sum $D_t$ of normal length $\sqrt2$ and squared normal lengths summing to two. The endpoint direction is vertical at leading order. The two limiting body-right equations take the waist inner product, whose vertical-to-horizontal squared coefficient ratio is $R_*=6+4\sqrt2$.

For a limit with three nonzero chords the finite tetrahedral reduction from the registered Spin argument applies through its common fixed point. The four vertices are imaginary tangent images of a vector $v$ under $I,A,B,C$. In each word triple put
$$
a=(A-I)v,\quad b=(B-A)v,\quad d=(C-B)v,\quad D_t=(C-I)v.
$$
The homogeneous clock equation is $|a|^2+|b|^2+|d|^2-|D_t|^2=0$. The two homogeneous body-right polynomials for $(u,w)=(a,b),(b,d)$ are
$$
(u\cdot w)|D_t|^2+(R_*-1)(u\cdot D_t)(w\cdot D_t)=0 .
$$
The finite replay enumerates the 990 ordered triples of distinct nonidentity tetrahedral actions. Conjugation by coordinate signed permutations and route reversal give 28 classes. The latter replaces $(A,B,C)$ by $(BC^{-1},AC^{-1},C^{-1})$ with $Cv$ as the new seed. This preserves the clock and the two body-right conditions. The saturation variable imposes a nonzero product of the four squared norms. The calculation uses the disjoint projective charts $z=1$, $z=0,y=1$, and $z=y=0,x=1$ over $\mathbb Q(\sqrt2)$.

The exact Gröbner bases leave two nonunit ideals, both in the first chart. Each has triangular shape with a univariate polynomial in $y$, and a recovered $x$ polynomial. The first polynomial has degree four and its rational norm polynomial has no real zeros. The second has degree five and its rational norm polynomial has two real zeros. Rational root isolation and interval evaluation of the original quintic eliminate the conjugate-only root. At the remaining root $-63.484<y<-63.483$, outward-rounded ball arithmetic gives the normalized length enclosure $(1.15263,1.15264)$ for
$$
\frac{\displaystyle\sum_{u\in\{a,b,d\}}\sqrt{|u|^2+(R_*-1)(u\cdot D_t)^2/|D_t|^2}}
{\sqrt{R_*}\,|D_t|}.
$$
This quotient uses $\lambda |D_t|$ as the unit of length, which tends to one after dividing by the source scale $\alpha$. The thin target lies in $(1.04201,1.04202)$ in the same normalization, since it is $\sqrt{1+1/R_*}$. The disjoint enclosures exclude every three-nonzero-chord limit.

If exactly one outer chord vanishes, the other two are perpendicular in both the round and waist products by the clock and the remaining body-right equation. The height-axis contribution to their pairing vanishes. Their horizontal components sum to zero, so one of these two chords must also vanish. A single remaining chord has normalized body length one and cannot match the thin target.

The remaining case has $b=0$. Write the outer vertical components as $1/\sqrt2+h$ and $1/\sqrt2-h$, and write $u$ for the common horizontal length. The clock gives $u^2=1/2-h^2$. The squared outer body lengths have the form $A_0+C_0\pm B_0$, where
$$
A_0=\tfrac12(\lambda^2+\mu^2),\quad C_0=(\lambda^2-\mu^2)h^2,\quad
B_0=\sqrt2\lambda^2 h .
$$
Their length sum is at most $2\sqrt{A_0}$ with equality only if $h=0$. In fact $A_0-C_0>0$ as $h^2\le1/2$, and $B_0^2-4A_0C_0=2\mu^4 h^2$. Squaring the sum of the positive square roots proves the bound and the equality condition. Matching the leading length therefore forces the native heights to match the given leading heights, with error $o(\alpha)$.

The uniform proper-time expansion for those branches now applies to every sequence with proper-time gap $o(\alpha^2)$. This proves the stated uniform lower bound, since a sequence violating it would already have gap $O(\alpha\beta)=o(\alpha^2)$. When the endpoint slack is strictly below the finite limiting threshold, there is no native route with height errors $o(\alpha)$. On such profiles every native competitor has a proper-time gap at least a positive constant times $\alpha^2$.
