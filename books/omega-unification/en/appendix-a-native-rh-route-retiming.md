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
Among possible single lengths $l<L_{\rm D}$ the quantity $(L_{\rm D}-l)^2/(\mathcal T-l/V)$ decreases in $l$ whenever $V\mathcal T\ge L_{\rm D}$. Indeed its derivative has sign $L_{\rm D}+l-2V\mathcal T<0$. Thus $L_{\rm S,max}=2\mu\alpha+O(\beta^2/\alpha)$ gives the uniform lower bound with effective time $\mathcal T-2\mu/K$. If $V/\alpha\to\infty$ this reduces to the uncapped constant.

#### An attaining sequence of schedules with finite sign count

Use the retained waist waypoint $P$ for the single route. Its first leg is identical to the first double leg. Let $h$ be the repaired middle length, and let $a_{\rm D},a_{\rm S}$ be the two terminal lengths. Then
$$
h\sim\lambda\beta,qquad \ell=a_{\rm S}-a_{\rm D}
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

Optimizing over the same-clock intrinsic right single route replaces $L_{\rm S}$ by its maximum $L_{\rm S,max}$ in this formula. A maximizer has $\delta=O(\epsilon^2)$. Indeed the length localization already forces near balance. On either local branch the sum of lengths is $\mu[\theta(\tau_1)+\theta(\tau_2)]+O_{C^1(\delta)}(\beta^2/\alpha)$ with $\theta(t)=\arccos(e^{-t})$. The derivative bound follows by differentiating the same long-sectional graph estimate in the split parameter. The scaled latitude endpoints and their split derivatives are bounded, and the angular spans differ from $\theta(\tau_i)$ by $O_{C^1}(\beta^2/\alpha)$. The angle sum is stationary at balance and its second derivative with respect to $\delta$ is negative of order $\alpha$ on a fixed small split interval. Hence every maximizing split is $O(\beta^2/\alpha^2)$. The maximum is achieved since localization confines all maximizing sequences to compact portions of the near-balanced branches. The two reflections of a branch have identical length because the angular reflection fixing the endpoint angular directions preserves the metric. Choose the reflection near $P$. The global cap has the expansion
$$
V_*^{\min}=\frac{L_{\rm D}+(L_{\rm D}-L_{\rm S,max})}{\mathcal T}+o(\beta)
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
