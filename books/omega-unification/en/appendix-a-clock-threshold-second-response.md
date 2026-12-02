# Recovering the Slow-Route Lapse from Threshold Curvature

`ARGUED` Change the stationary clock rate on a short stretch of the slow route and measure how the time budget for a matching reunion reading changes. The first response gives the speed of the optimal clock on that stretch. Two stationary rates can produce the same optimal speed. The curvature of the threshold under a second measurement on the same stretch selects the actual rate pointwise.

## At which budgets can the two clocks agree? {#ou-threshold-curvature-crossing}

Fix two known simple arcs of positive length from $A$ to $B$ in the static metric $-c^2n^2dt^2+g_B$. They meet only at their common endpoints. The spatial arclength element $ds$ and $c>0$ are known, and the stationary lapse field $n$ is positive and continuous. The geometric clock integrates the exact differential $dU$ along either route and reads $U(B)-U(A)$. The carried clocks are set to zero at the same departure event and read at $B$ at the same coordinate time. For a route with lapse $N(s)$ and speed $v=ds/dt$, the carried clock accumulates proper time at rate $\sqrt{N^2-(v/c)^2}$. Each clock chooses its own nondecreasing, absolutely continuous arclength schedule, timelike almost everywhere with $v<cN$. It may wait along the route or at either endpoint.

Call the arcs with shorter and longer light-travel times $\int ds/(cN)$ the fast and slow routes, respectively. Write $a<b$ for those times, $m=\min N_f$ for the minimum fast lapse, $N$ for the slow trace and $M=\max N$. At a budget $t\le b$ the clocks cannot both complete a timelike trip. For $t>b$ the readings on each route fill an interval, open at its lower end and closed at its upper end. On the fast route the infimum is $m(t-a)$, approached by traveling at nearly light speed and waiting at a minimum. The fast clock already has a positive reading at $b$ and can then wait at $B$ at a rate at least as large as the minimum slow lapse. Thus the fast maximum exceeds the slow infimum. The two intervals intersect exactly when the slow maximum $V(t)>m(t-a)$. [Attainable readings and their endpoints](appendix-a-clock-rate-inversion.md#ou-lapse-attainable-reunion-readings)

Why is the lower end open? On either route put $y(s)=\int_0^s ds'/(cN(s'))$. Then $0\le\dot y<1$ and $\dot y>0$ on a set of positive time measure. Integrating $N\sqrt{1-\dot y^2}\ge(\min N)(1-\dot y)$ gives a strict lower bound. Traveling with constant $\dot y$ close to $1$ and spending the remaining time at a minimum approaches the bound. In the coordinate $y$, convex combinations of two schedules are still schedules. By bounded convergence the reading varies continuously with the weight, so every intermediate reading is attainable.

Suppose the infimum $T=T_c$ of the matching budgets is finite. The slow maximum $V(t)$ is continuous and tends to zero as $t\downarrow b$. Once the clocks agree, they can wait together at $B$ for any further duration. Hence for $b<t\le T$ both can finish and every pair of schedules gives unequal readings. Exactly for $t>T$ some pair gives equal readings. At $T$ the optimal slow clock reaches the excluded fast infimum.

## How does the optimal schedule enter the threshold Hessian? {#ou-threshold-curvature-hessian}

Suppose the slow optimum at the crossing has parameter $E$ strictly above $M$. Write $L$ for the slow length and define

$$
H(E,N)=\int_0^L\frac{\sqrt{E^2-N^2}}{cN}\,ds .
$$

For $0\le v<cN$ put $x=v/(cN)$. Taking the inner product of the unit vector $(\sqrt{1-x^2},x)$ with $(N,\sqrt{E^2-N^2})$ gives $\dot\tau+v\sqrt{E^2-N^2}/(cN)\le E$. Integrating over a schedule gives $V(t)\le Et-H$. Equality requires the vectors to be parallel, which gives the optimal speed and its coordinate-time measure

$$
v_E=cN\sqrt{1-N^2/E^2},\qquad d\mu=ds/v_E .
$$

This clock moves throughout. Its travel time is $H_E=\int d\mu$, and its maximal reading is $ET-H$. Stationarity and the crossing condition give the two equations

$$
T=H_E,\qquad (E-m)T=H-ma .
$$

Choose continuous real probes $h,k$ compactly supported in the slow interior and set them to zero on the fast route. Since the arcs meet only at their ends, the probes are continuous on their union and extend from this closed set to the ambient metric space. Use the affine relative perturbation $n_{u,w}=n(1+uh+wk)$ of the single spatial field at small real amplitudes. On the fast route $a,m$ stay fixed even if several sites minimize the lapse. Write $D(h)=\partial_u T_c$ and $B(h,k)=\partial_u\partial_w T_c$ at $u=w=0$. All integrals below are on the slow route.

Put $q=N^2/(E^2-N^2)$ and $Q=\int q\,d\mu>0$. At fixed $E$ the relative derivative of $1/v_E$ along $k$ is $(q-1)k$. At fixed $N$ its relative derivative in $E$ is $-q/E$. Differentiating the integrand of $H$ gives $H_h=-E\int h\,d\mu$. At the perturbed field the relative increment in the $u$ direction is $h/(1+uh+wk)$, whose $w$ derivative contributes $-hk$. These derivatives give

$$
\begin{aligned}
H_{EE}&=-Q/E,\\
H_{Eh}&=\int (q-1)h\,d\mu,\\
H_{hk}&=E\int (2-q)hk\,d\mu .
\end{aligned}
$$

The strict gap $E>M$ gives uniform integrable bounds for the derivatives in a neighborhood. Also $E>M\ge n(B)\ge m$. Since $H_{EE}<0$ and $E-m>0$, the implicit function theorem gives $E,T$ smooth in the amplitudes. Nearby, $a<b<T$ still holds and the resulting schedule attains the slow maximum. Along the stationary solutions $dV/dt=E$, so the slow maximum crosses the fast infimum with positive slope difference $E-m$. The open ray of matching budgets therefore has its threshold at this perturbed crossing.

In the first differential of the crossing equation, the terms involving $dE$ cancel because $T=H_E$. Write $T_h=D(h)$. Differentiating stationarity along $k$ gives the following elimination of $E_k$.

$$
\begin{aligned}
(E-m)T_h&=H_h,\\
H_{EE}E_k&=T_k-H_{Ek},\\
(E-m)B(h,k)&=H_{hk}
-\frac{(H_{Eh}-T_h)(H_{Ek}-T_k)}{H_{EE}} .
\end{aligned}
$$

Set $\beta=E/(E-m)$, $\alpha=\beta-1$ and $A(h)=\int(q+\alpha)h\,d\mu$. The two responses to changes of the field are

$$
\begin{aligned}
D(h)&=-\beta\int h\,d\mu,\\
B(h,k)&=\beta\int(2-q)hk\,d\mu
       +\frac{\beta}{Q}A(h)A(k).
\end{aligned}
$$

The second term is a positive semidefinite form of rank one. It comes from adjusting the single parameter $E$ along the whole route. Here $B(h,h)$ is the second derivative, twice the quadratic Taylor coefficient. For measurements at positive amplitudes alone, fix $h$ and put $g(u)=T_c(n(1+uh))$. Then $[g(2u)-2g(u)+g(0)]/u^2$ also tends to $B(h,h)$ as $u\downarrow0$. The calibration of the perturbation matters at second order. For $n\exp(uh+wk)$ the chain rule adds $D(hk)$ to the mixed derivative. The waiting branch and its boundary at $E=M$ require a separate analysis.

## How do local probes give the actual lapse? {#ou-threshold-curvature-local-inverse}

View the first response $-D$ on the slow interior as a measure. Since $v_E$ is positive and continuous, neither endpoint carries an atom. The interior mass is therefore $\beta T$, measurable by interior cutoffs tending to $1$. Dividing by the observed threshold $T$ gives $\beta$. The density with respect to known arclength has a continuous representative $\rho=d(-D)/ds=\beta/v_E$. Thus the first data determine the optimal speed $v_E=\beta/\rho$. Even with $E$ known, the relation $v_E^2/c^2=N^2(1-N^2/E^2)$ can give two roots on opposite sides of the fold $N^2=E^2/2$.

Fix an interior arclength point $s$. Take any nonzero continuous probes $h_j$ supported in interior intervals $I_j$ shrinking to $s$. First take the amplitude derivatives for each fixed probe, then shrink the support. Use the first response to the squared probe to normalize the diagonal second response, defining

$$
R(s)=\lim_{j\to\infty}\frac{B(h_j,h_j)}{-D(h_j^2)} .
$$

The denominator is $\beta\int h_j^2\,d\mu>0$. The local term averages $2-q$ with weight $h_j^2\,d\mu$, so continuity gives the limit $2-q(s)$. Cauchy–Schwarz bounds the normalized contribution of the change of schedule by

$$
0\le\frac{A(h_j)^2}{Q\int h_j^2\,d\mu}
\le\frac{\lVert q+\alpha\rVert_\infty^2}{Q}\,\mu(I_j)\longrightarrow0 .
$$

The limit is independent of probe shape and amplitude scale. Using $1+q=1/(1-N^2/E^2)$ gives

$$
R(s)=2-q(s),\qquad N(s)=\frac{v_E(s)}{c}\sqrt{3-R(s)} .
$$

If fast-route data have already calibrated $E$, the direct inverse is $N=E\sqrt{(2-R)/(3-R)}$. Values $R>1$ select the lower root and $R<1$ the upper root. At the fold $q=1$ and $R=1$, so the same formula gives $N=\sqrt2\,v_E/c$. The endpoint values follow by one-sided arclength limits from the slow interior. All probes still vanish at the common endpoints.

For fixed arcs and fast profile, two slow traces satisfying the strict moving hypothesis give the same threshold $T$, all the same slow-interior first responses and the same localized diagonal ratios at every point if and only if the traces agree pointwise in arclength. Reconstruction proves necessity. Conversely, equal traces give the same $H$ under each prescribed probe and the same fast lower bound, hence identical thresholds and responses. Changing the field away from both routes gives the same readings whenever its traces agree. The geometric clock records the same endpoint difference throughout these perturbations.

## Two profiles with identical first responses {#ou-threshold-curvature-two-roots}

On the straight and bent routes of the preceding example, label positions by $0\le x\le1$. The respective arclength elements are $d\,dx$ and $Kd\,dx$ for $d>0$. Take $E=\sqrt2$, $m=2\sqrt2/3$ and fix the fast profile by $1/N_f=1+(1/m-1)\sin^2(\pi x)$. Let $a$ be its light-travel time. Interpolate $p$ linearly between $(0,0),(1/4,1/2),(3/4,-1/2),(1,0)$. The two slow candidates are $N_\pm=\sqrt{1\pm p}$, both meeting the fast lapse $1$ at the endpoints. [First threshold responses and the ambiguous profiles](appendix-a-clock-rate-inversion.md#ou-lapse-reunion-threshold-first-variation)

Both candidates give $v_E=(c/\sqrt2)\sqrt{1-p^2}$. Choose $K$ so that $\int_0^1 Kd\,dx/v_E=4a$. The slow moving time measure $d\mu$ is then the same for both. Reflection $x\mapsto1-x$ preserves $d\mu$ and reverses $p$, so $\int p\,d\mu=0$. The proper-time rate on each optimal schedule is $N_\pm^2/E$. Integration gives the same reading $4a/\sqrt2=m(4a-a)$. The ratio of the slow light-travel time to $4a$ is the average of $v_E/(cN_\pm)$ against $d\mu/(4a)$, between $1/2$ and $\sqrt3/2$. Thus $a<b<4a$, and the crossing gives the same threshold $T=4a$. For a general spatial probe the first differential of the crossing is $(E-m)D(h)=H_h+(T-a)m_h-ma_h$. The fast profile and its unique minimum site agree, so $m_h,a_h$ agree. The slow term $H_h=-E\int h\,d\mu$ agrees as well. Thus the fields give identical first responses to every spatial probe.

At $x=1/4$ the candidates have the same $v_E/c=\sqrt{3/8}$. Shrinking the same probe to this position gives the curvatures

$$
\begin{aligned}
N_+^2=3/2&:\quad q_+=3,\qquad R_+=-1,\\
N_-^2=1/2&:\quad q_-=1/3,\qquad R_-=5/3 .
\end{aligned}
$$

The first measurement gives $N=\sqrt{3/8}\sqrt{4}=\sqrt{3/2}$ and the second gives $N=\sqrt{3/8}\sqrt{4/3}=\sqrt{1/2}$. At $x=1/2$ the profiles meet at $p=0$. There the measured $R=1$ recovers their common lapse $1$.
