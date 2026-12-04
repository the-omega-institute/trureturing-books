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

## What can seven noisy threshold readings determine? {#ou-threshold-curvature-finite-probes}

`ARGUED` Fix the model above with $a<b<T$ and $E>M$, and suppose the slow lapse $N$ is Lipschitz in arclength. Fix units and assume that signed affine relative perturbations can be applied exactly. One reading $Y(f)$ measures the infimum of the matching budgets for the field $n(1+f)$ with absolute error at most $\delta$. The bounds below hold for every such set of errors. Their constants may depend on the model, its strict margins, the Lipschitz constant and the probe shape.

Choose a slow-route interval of length $w$ containing the target $s$. Scale a fixed unit-height tent $h$ to the middle half of the interval, so $J=\int h^2\,ds\asymp w$. This keeps the probe inside the route interior even for an endpoint target. At amplitude $u>0$ estimate $Z=-D(h^2)$ and $B=B(h,h)$, then form the ratio and density

$$
\begin{aligned}
\widehat Z_u&=\frac{Y(-u h^2)-Y(u h^2)}{2u},\\
\widehat B_u&=\frac{Y(u h)-2Y(0)+Y(-u h)}{u^2},\\
\widehat R&=\widehat B_u/\widehat Z_u,\qquad
\widehat\rho=\widehat Z_u/J .
\end{aligned}
$$

Here $Z=\int \rho h^2\,ds\asymp w$. Since $q,\rho$ are Lipschitz in arclength, $Z/J$ differs from $\rho(s)$ by $O(w)$, and the local weighted average in $B/Z$ differs from $R(s)=2-q(s)$ by $O(w)$. The Cauchy–Schwarz bound above also bounds the rank-one term in the ratio by $O(w)$, so $B=O(w)$.

Why does the amplitude truncation error also carry a factor of $w$? For $\psi=h$ or $h^2$ write $H(e,t)=H(e,N(1+t\psi))$. Eliminating the threshold gives the scalar equation

$$
F(e,t)=(e-m)H_e-H+ma=0,\qquad T(t)=H_e(e(t),t).
$$

At the base point $F_e=(E-m)H_{EE}=-(E-m)Q/E\ne0$. Since $\|\psi\|_\infty\le1$, the strict margins give a common small amplitude neighborhood on which the integrand derivatives of each fixed order are bounded and $|F_e|$ stays bounded below. At fixed $e$, a partial derivative involving $t$ integrates only over the window and is $O(w)$. Pure $e$ derivatives are $O(1)$. Differentiate $F(e(t),t)=0$ a total of $j$ times. After isolating $F_e e^{(j)}$, each term contains a partial derivative in $t$ or a lower positive-order derivative of $e$. Induction gives $e^{(j)}=O(w)$, and substitution into $H_e$ gives $T^{(j)}=O(w)$ for each fixed $j\ge1$.

Thus both central differences have Taylor error $O(wu^2)$. Summing absolute stencil weights bounds their measurement errors by $\delta/u$ and $4\delta/u^2$, respectively. For sufficiently small $u$ and $\delta/(wu)$ we have $\widehat Z_u\ge Z/2$. Hence

$$
\begin{aligned}
|\widehat R-R(s)|&\le C\bigl(w+u^2+\delta/(wu^2)\bigr),\\
|\widehat\rho-\rho(s)|&\le C\bigl(w+u^2+\delta/(wu)\bigr).
\end{aligned}
$$

To calibrate $\beta$, take a continuous cutoff $0\le\chi\le1$ compactly supported in the slow interior, equal to one except in endpoint strips of total length $O(w)$. Since $\int\rho\,ds=\beta T$ and $T>0$, use

$$
\widehat\beta=\frac{Y(-u\chi)-Y(u\chi)}{2uY(0)},\qquad
\widehat N(s)=\frac{\widehat\beta}{c\widehat\rho}\sqrt{3-\widehat R}.
$$

The cutoff misses $O(w)$ mass and the full-route central difference has Taylor error $O(u^2)$, giving $\widehat\beta-\beta=O(w+u^2+\delta/u+\delta)$. Choose $w\asymp\delta^{1/3}$ and $u\asymp\delta^{1/6}$. Since $\rho$ is bounded below by a positive constant and $3-R=1+q\ge1$, the pointwise lapse error is $O(\delta^{1/3})$ for sufficiently small $\delta>0$. Four local readings, one baseline and two cutoff readings make seven. If $E$ is known, the inverse above using only $E,R$ saves the two cutoff readings since $\min q>0$ on the fixed model.

For the whole route take $K$ equal cells of width $w=L/K$. Use one estimate throughout each cell. The bound holds up to its endpoints. Sharing the three global readings gives $4K+3$ in total. Taking $K=\lceil L\delta^{-1/3}\rceil$ gives the same uniform error rate. For a small target error $\eta$, a model-dependent choice of $K=O(\eta^{-1})$ and $\delta\le c_0\eta^3$ suffices.

If each local probe can also be measured at exact half amplitude, use the fixed Richardson combination $(4C_{u/2}-C_u)/3$ for each of $\widehat Z,\widehat B$. The implicit differentiation above bounds the fifth amplitude derivative for the first difference and the sixth for the second by $O(w)$. The combination cancels the $u^2$ term, leaving Taylor error $O(wu^4)$ with noise amplification still $O(1/u)$ and $O(1/u^2)$, respectively. Choose $w\asymp\delta^{2/5}$ and $u\asymp\delta^{1/10}$, and use the ordinary central cutoff calibration at amplitude $\sqrt w$. This achieves $O(\delta^{2/5})$ pointwise and uniformly, with eleven readings for one target or $8K+3$ for $K=\lceil L\delta^{-2/5}\rceil$ cells.

## What lapse difference can three fixed-amplitude readings resolve? {#ou-threshold-curvature-fixed-amplitude}

`ARGUED` Keep the amplitude fixed and shrink only the stretch of route exposed to the probe. Raising and lowering the lapse produce two threshold contrasts with different dependences on local lapse. Their ratio gives lapse relative to energy. The size of either contrast then gives the lapse itself.

Fix the arcs, arclength, $c$, units and the entire known fast trace, hence $a,m$ and both endpoint values. Take a positive Lipschitz reference trace $N_*$ with the prescribed endpoints and a strict moving crossing $a<b_*<T_*$, $E_*>\max N_*$. Either candidate in the two-root example above supplies such a trace. Choose $\Lambda>\operatorname{Lip}(N_*)$ and $r>0$. The class of unknown slow traces is

$$
\mathcal N=\{N:N(0)=N_*(0),\ N(L)=N_*(L),\
\|N-N_*\|_\infty\le r,\ \operatorname{Lip}(N)\le\Lambda\}.
$$

Each run starts from the same $N$ and applies a known affine relative control $f$ exactly. Any continuous $f$ compactly supported in the slow interior with $\|f\|_\infty\le\varepsilon<1$ is allowed. It vanishes on the fast route. The only observation is a number $Y(f)$ within $\delta$ of the matching threshold $T_N(f)$ for $P=N(1+f)$. The errors may vary arbitrarily between runs. This threshold is the infimum budget for agreement when the clocks choose their schedules independently. Write $b(P)=\int ds/(cP)$ for the altered slow light-travel time. At $t\le b(P)$ the trips cannot both finish. At $b(P)<t\le T_N(f)$ both can finish and every pair disagrees. At $t>T_N(f)$ some pair agrees.

To make every control admissible, choose known energies $e_-<E_*<e_+$ with $e_->\max(m,\max N_*)$. Write $F(e,P)=(e-m)H_e(e,P)-H(e,P)+ma$. Since $F(E_*,N_*)=0$ and $F_e=(e-m)H_{ee}<0$, we have $F(e_-,N_*)>0>F(e_+,N_*)$. Fix $r,\varepsilon>0$ small enough that $n_-=\min N_*-r>0$, $n_+=\max N_*+r$ and $(1+\varepsilon)n_+<e_-$. Require these same endpoint signs and $b(P)>a$ for every $P$, with uniform positive margins. Such choices exist because $\|P-N_*\|_\infty\le r+\varepsilon n_+$ and the integrands are uniformly continuous on this energy interval and lapse range. Hold these known bounds fixed as the noise tends to zero.

Every $P$ now has a unique root $E_P$ in $(e_-,e_+)$. Throughout the energy interval $-H_{ee}=\int P\,ds/[c(e^2-P^2)^{3/2}]$ has a positive lower bound, and so does $-F_e$. The moving schedule gives $T_N(f)=H_e(E_P,P)>b(P)$ with a uniform time gap since $P\ge(1-\varepsilon)n_->0$ and $E_P\le e_+$. The crossing argument above identifies this root with the matching threshold.

Fix $0<u\le\varepsilon$. Rescale a nonnegative unit-height tent $\psi$ supported in the middle half of $[0,1]$ to a cell $I$ of width $w$, giving the probe $h$. Read $Y(0),Y(uh),Y(-uh)$. Write $E=E_N$ for the unperturbed root and put $P_\pm=N(1\pm uh)$. To see the effect of adjusting the energy along the entire route, set

$$
J(e,P)=\frac{H(e,P)-ma}{e-m},\qquad
J_e=\frac{F(e,P)}{(e-m)^2}.
$$

At its own root, $J(E_P,P)=T_N(f)$ and $J_e(E_P,P)=0$. At fixed $E$ we have $F(E,P_\pm)-F(E,N)=O(w)$ because a bounded integrand changes only on $I$. The lower bound on $-F_e$ gives $|E_{P_\pm}-E|=O(w)$. Expand $J$ at the perturbed root. The linear term vanishes and $J_{ee}$ is uniformly bounded, so

$$
T_N(\pm uh)-T_N(0)=J(E,P_\pm)-J(E,N)+O(w^2).
$$

The difference on the right is an integral over $I$. For any $s\in I$ put $n=N(s)$, $p=(n/E)^2$ and $S=E/[cn(E-m)]$. Replacing $N$ by $n$ throughout the cell changes its pointwise value by at most $\Lambda w$. The frozen-energy integrand has bounded lapse derivative, so the integral incurs a further error of only $O(w^2)$. With $\phi(k,p)=\sqrt{k^{-2}-p}$ and unit-cell coordinate $x$, define the known functions

$$
\begin{aligned}
A_+(p)&=\int_0^1[\phi(1,p)-\phi(1+u\psi(x),p)]\,dx,\\
A_-(p)&=\int_0^1[\phi(1-u\psi(x),p)-\phi(1,p)]\,dx .
\end{aligned}
$$

Writing the integrand of $H(E,kn)$ as $E\phi(k,p)/(cn)$ gives

$$
\begin{aligned}
D_+&=\frac{Y(0)-Y(uh)}{w}=S A_+(p)+O(w+\delta/w),\\
D_-&=\frac{Y(-uh)-Y(0)}{w}=S A_-(p)+O(w+\delta/w).
\end{aligned}
$$

The reading errors contribute at most $2\delta/w$ to each contrast, including when they share the same baseline reading. Both signals retain their exact dependence on the fixed $u$.

Why does the ratio distinguish the two sides of the speed fold? The parameter lies in the known compact interval $I_p=[(n_-/e_+)^2,(n_+/e_-)^2]\subset(0,(1+u)^{-2})$. Put $W(k,p)=-\partial_k\phi=k^{-3}/\sqrt{k^{-2}-p}$. The two contrasts integrate this positive kernel over $[1,1+u\psi(x)]$ and $[1-u\psi(x),1]$, respectively, and then over $x$. Thus the logarithmic derivatives of $A_+,A_-$ are weighted averages of $\partial_p\log W=1/[2(k^{-2}-p)]$. This quantity increases strictly with $k$, and $\psi>0$ on a set of positive measure. The first average therefore strictly exceeds the second. It follows that $R_u=A_+/A_-$ has continuous strictly positive derivative on $I_p$, with a positive minimum. Both $S A_\pm$ also have uniform positive lower bounds.

For $w+\delta/w$ sufficiently small, both measured contrasts are positive. Let $\Pi$ be nearest-point projection onto the closed interval $R_u(I_p)$. Clip the noisy ratio to this range and use $1/(cS)=n-m\sqrt p$ to recover the lapse.

$$
\widehat p=R_u^{-1}\!\left(\Pi(D_+/D_-)\right),\qquad
\widehat n=m\sqrt{\widehat p}+\frac{A_+(\widehat p)}{cD_+}.
$$

Projection cannot increase the ratio error. The Lipschitz inverse and the positive lower bounds for $p$ and the two contrasts give $|\widehat n-N(s)|\le C(w+\delta/w)$ for every $s$ in the cell. The formula also works at $p=1/2$ and needs no separate energy reading. With $w\asymp\sqrt\delta$, three readings suffice for $O(\sqrt\delta)$ error at one interior point. For the whole route take $K=\lceil L/\sqrt\delta\rceil$ equal cells of width $w=L/K$. Use the constant estimate from each cell and insert the known fast-trace values at the endpoints. One baseline and two signed readings per cell give the same sup-norm bound on $[0,L]$ in $2K+1$ queries.

## Can adaptive measurements improve the noise exponent? {#ou-threshold-curvature-noise-lower-bound}

Fix an interior point $s_0$. The lapse can change there by $d$ on a stretch whose length is proportional to $d$. To see how much of this change any one reading can detect, take two members of the class and write $\Delta=N_1-N_0$, $N_t=N_0+t\Delta$ for $0\le t\le1$. The class is convex. Fix the same allowed control $f$, put $P_t=N_t(1+f)$, and let $E_t$ be its crossing energy and $v_t=cP_t\sqrt{1-P_t^2/E_t^2}$. The relative derivative of $P_t$ is $\Delta/N_t$. Differentiating the stationary value cancels the energy derivative, giving

$$
\begin{aligned}
\frac{d}{dt}T_{N_t}(f)&=-\frac{E_t}{E_t-m}\int_0^L\frac{\Delta}{N_t v_t}\,ds,\\
|T_{N_1}(f)-T_{N_0}(f)|&\le C_1\|\Delta\|_{L^1(ds)} .
\end{aligned}
$$

Take $C_1$ to be a uniform upper bound for $E_t/[(E_t-m)N_t v_t]$ on the given ranges. The lapse and energy margins make this finite independently of the support or oscillation of the control.

Set $N_0=N_*$ and choose $0<\kappa\le\Lambda-\operatorname{Lip}(N_*)$. Add the tent $\Delta(s)=\max\{d-\kappa|s-s_0|,0\}$ to obtain $N_1$. For $d\le r$ and $d/\kappa<\min(s_0,L-s_0)$, both traces belong to the class, their endpoints agree, and the tent has area exactly $d^2/\kappa$. Set $d=\sqrt{2\kappa\delta/C_1}$. For all sufficiently small $\delta>0$, the true thresholds differ by at most $2\delta$ for every allowed control. Returning their midpoint at each $f$ defines a legal response function for both traces. A deterministic adaptive procedure picks the same next control after identical replies. Induction gives identical transcripts, including the stopping decision. At $s_0$ its common estimate errs by at least $d/2$ on one trace. The same bound holds for the sup-norm loss.

Taking the worst error over this fixed nondegenerate class and all allowed errors, then the infimum over deterministic procedures with access only to the threshold oracle, gives $\Theta(\sqrt\delta)$ at a fixed interior point and in whole-route sup norm. The known endpoints have zero pointwise error. The uniform constants depend on the fixed class, control amplitude and probe shape.

<a id="ou-regional-clock-waits"></a>

**Which regional clock rates can an octant observer recover?** In a static metric a rest clock at vertex $v$ advances by $N(v)$ per unit coordinate time. Traverse the same route twice and move a wait of duration $\lambda$ from $u$ to $v$. The moving legs cancel. A calibrated angular frequency $\omega$ gives the signed phase $\omega\lambda[N(v)-N(u)]$. Recovering a real rate difference requires a phase reference and an unwrapping range. **MODEL** [The waiting experiment and prime addresses](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415957473)

Use the depth-three triangles of §30.7, three cyclic observer orientations and the integer gate of §38.18 to select vertex pairs. Load the integer quaternion $n(0,c_w)$, with $c_w$ the primitive vertex sum, and retain the prime-power multiplier through the divisibility test. Removing it early loses the two root links described below. Sample prime powers with von Mangoldt weights on $(X,GX]$, where $G=(16385/16384)^{4096}$. At $X=4095$ the power $4096=2^{12}$ connects the two remaining root axes to the comparison graph. All 45 vertices are then connected. Moving the lower endpoint to 4096 isolates both axes from the other 43 vertices. Suppose one clock is known exactly and each edge difference has error at most $\varepsilon$. At vertex $v$ the worst error from reference $s$ is exactly $\varepsilon d(s,v)$, where $d$ is the shortest edge count, in the range where both signs of the perturbation preserve positive rates. In the first window an $x$-axis reference gives error $9\varepsilon$ for either other root. A reference at $(2,1,1)$ bounds the error everywhere by $6\varepsilon$. Integer vertices determine the finite counts. Frozen classical RH supplies a square-root remainder for large-window weights through the Chebyshev explicit formula. **ARGUED** [Matching upper and lower error bounds](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415957473)

Doubling the wait on every edge and retaining phases modulo one turn can erase half a turn. On the connected graph above, measure double phases on all edges and single phases only on edges reached by odd prime powers. Four vertex-phase assignments remain even with one reference phase fixed. For the native bilateral rotor of §38.18, $T^3=I$, so squaring the full action $T^2$ recovers $T$. A detector retaining only return fidelity gives the same scalar after one and two pulses. With both rotors equal to $(1+i+j+k)/2$, the seed $i$ moves to $j$ and then to $k$. Both integer steps pass. Using $j$ as reference gives respectively one and zero. **MODEL / ARGUED** [Phase, rotor and reference-state readouts](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415957473)

<a id="ou-octant-clock-comparison-network"></a>

**How can the clocks at all 45 sites be calibrated against one another?** Each measurable edge gives the difference between its endpoint rates. Adding a common constant to the rates throughout one connected component preserves every reading. Recovering arbitrary pairwise differences therefore requires a connected graph on all 45 sites. Use the depth-three octant of §30.7 and the integer gates of §38.18. Select odd residue classes modulo 64 as prime addresses. Each address admits three orientation settings on separate trials. A successful trial can compare one edge of its triangle. When the register may be doubled only in the two designated orientations at address 21, the minimum is **13 addresses**. When doubling is available wherever needed at the selected addresses, the minimum is **8**. One address supplies at most three triangles, each worth at most two independent clock differences. Seven addresses can supply at most 42 of the 44 required. The eight addresses $\{1,5,11,13,21,25,51,61\}$ give a connected example. **MODEL / ARGUED** [Lower bounds and spanning examples for both preparations](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417700553)

The choice of reference clock matters even at the minimum address count. With an exact reference and edge errors bounded by $\varepsilon$, the sharp worst-case error at a site is $\varepsilon$ times its shortest distance in edges from the reference. In the eight-address example, a reference at $(2,1,1)$ keeps every site's error within $6\varepsilon$. Another connected choice of eight addresses requires $11\varepsilon$ even with its best reference. For the first choice, compare $(2,1,1)$ to the $y$ axis using independent prime-power draws from the window starting at $X=4096$. The observer chooses the next edge after seeing the address and discards unused draws. With at most six measured edges, the optimal mean is about 243.96 draws. Allowing a seventh lowers the mean to about 228.76, with cumulative error bounded by $7\varepsilon$ on every realized route. Frozen classical RH controls the remainder for the total window weight. The square-root remainder for each odd residue uses the separate frozen Dirichlet zero-location theorem. **MODEL / ARGUED** [Routes, error and prime weights](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417700553)
