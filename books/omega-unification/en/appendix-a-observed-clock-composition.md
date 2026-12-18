# Calibrating Time from Orthogonal Path Composition

## Can noisy composition readings calibrate additive time? {#ou-observed-clock-composition-inverse}

`MODEL / ARGUED`. Normalize the raw readings and the finite time band to $[0,1]$. The increasing calibration $H$ fixes $0,1$ and has uniform bi-Lipschitz bounds $0<m<1<M$. The raw report from orthogonal composition is
$$
\Phi_H(y,z)=H^{-1}\!\bigl(\min\{H(y)+H(z),1\}\bigr).
$$
Reports saturate at the end of the band. If every raw report has absolute error at most $\epsilon$, the worst uniform calibration error is $\Theta(\epsilon)$.

For two compatible calibrations put $G=H_2\circ H_1^{-1}$ and $d=1-3M\epsilon$. In the first calibration's time coordinates, if $x+y\le d$, its raw report is at least $3\epsilon$ below saturation. Both candidates are therefore unsaturated. Applying the second calibration gives $|G(x+y)-G(x)-G(y)|\le2M\epsilon$. The parent page’s [finite-band additive stability estimate](appendix-a-two-shape-tangent-clocks.md#ou-clock-free-finite-calibration) gives $|G(x)-xG(d)/d|\le4M\epsilon$. Since $G(1)=1$, its Lipschitz bound extends the uniform estimate through the endpoint. For the lower bound, use $H_1(y)=y$ and $H_2(y)=y+a y(1-y)$. Their calibration gap is $a/4$, while clipping and inverse Lipschitz continuity bound the raw discrepancy by $O(a)$. For $a$ a small fixed multiple of $\epsilon$, the candidates can give the same midpoint reports.

Equal legs give only $D_2(y)=\Phi_H(y,y)$. Assume also $[H']_\alpha\le\Lambda$ with $\Lambda>0$ and $0<\alpha\le1$. Compatible candidates satisfy $|G(2x)-2G(x)|\le2M\epsilon$ for $2x\le d$. Writing $A=G'(0)$, iterating backward $k$ times and using $G(x)=Ax+O(x^{1+\alpha})$ gives
$$
|G(x)-Ax|\le C(2^k\epsilon+2^{-k\alpha})\qquad(0\le x\le d).
$$
Taking $2^k$ comparable to $\epsilon^{-1/(1+\alpha)}$ and using endpoint normalization gives worst-case error $O(\epsilon^{\alpha/(1+\alpha)})$.

For sharpness take $H_2(y)=y+a y\chi(y/\tau)\sin(2\pi\log_2 y)$, extended continuously at zero. The smooth cutoff $\chi$ is zero on $[0,1]$ and one on $[2,\infty)$, and $a$ is a small fixed multiple of $\tau^\alpha$. The perturbation derivative has amplitude $O(a)$ and $\alpha$-Hölder seminorm $O(a\tau^{-\alpha})$, so the calibration obeys the bounds. For unsaturated inputs $y\ge2\tau$, doubling preserves the sine factor. All other doubling defects are at most $O(a\tau)$, and $H_2(1/2)=1/2$ aligns the saturation points. Against $H_1(y)=y$, the calibration gap is at least $ca$ at a fixed interior point. Taking $a\tau$ comparable to $\epsilon$ gives the matching lower bound. Under the bi-Lipschitz prior alone, removing the cutoff and keeping a fixed small amplitude gives distinct calibrations with identical exact doubling reports.

## What accuracy can finitely many composition queries attain? {#ou-observed-clock-finite-query-minimax}

`ARGUED`. Allow queries of $\Phi_H$ at any two raw inputs, with a budget of $T$ and absolute error at most $\epsilon$ per report. For small noise, the optimal worst uniform error under the same bi-Lipschitz prior is $\Theta(T^{-1}+\epsilon)$.

Let $q=2^k$ be the largest power of two with $2q\le T$. Put $h=1/q$ and $E=\epsilon+h$. When the budget is bounded or $E$ exceeds a fixed threshold, the bounded calibration range already gives the stated order. Sample the doubling map on the $q+1$ raw points $i/q$. The true doubling map has Lipschitz constant at most $2M/m$. For a raw target $y$, set $y'=\min(y,1-AE)$ for fixed $A>2+2M/m$. Choose the grid point $J(y)$ whose reported doubling value is closest to $y'$. The exact half-time preimage $H^{-1}(H(y')/2)$ is within $h$ of a grid point, so the selected report has residual at most $\epsilon+(2M/m)h$. Its true doubling value stays below saturation by the margin in $y'$. Converting back to time gives
$$
H(J(y))=\tfrac12 H(y)+O(E).
$$
The same doubling table supplies this operation for every target.

Put $c=J(1)$, so $H(c)=1/2+O(E)$. Start with raw node zero. From any raw node $y$ with intended time $t$, make two children $J(y)$ and the clipped report $\widetilde\Phi_H(c,J(y))$, with intended times $t/2$ and $(1+t)/2$. Each child time error is at most half its parent's error plus $O(E)$. Level $k$ therefore contains raw nodes for every $j/q$ with uniform error $O(E)$. Each parent requires one query for its right child, for a total of $q-1$ additional reads and $2q$ queries overall. Append the known endpoint $1$. To estimate any raw input, find its closest constructed node and return that node's intended time. The ideal raw grid spacing is at most $1/(mq)$, and each approximate node is within $O(E)$ of its ideal location. This gives the stated upper bound.

For the lower bound, run any deterministic strategy on the identity calibration. Mark each query's two raw inputs and exact clipped output, along with the endpoints. At most $3T+2$ points are marked. In a longest gap add a tent perturbation of identity, with slopes chosen to keep the resulting calibration between the same Lipschitz bounds. Its height has order at least $T^{-1}$. All marked points remain fixed, so the adaptive sequence can give identical reports throughout. The common midpoint construction for full composition supplies the other $\Omega(\epsilon)$ term.

## How accurate are finite two-leg queries under a smooth calibration prior? {#ou-observed-clock-finite-smooth-binary}

`ARGUED`. Allow composition queries at any pair of raw inputs with error at most $\epsilon$ per report. Under the same $C^{1,\alpha}$ calibration prior and a budget of $T$, the worst uniform error for $H$ is $\Theta(T^{-1-\alpha}+\epsilon)$. For the local conversion rate $H'$ it is $\Theta(T^{-\alpha}+\epsilon^{\alpha/(1+\alpha)})$, with nonadaptive queries for the rate estimate.

Use the earlier dyadic node construction. Choose a power of two $q$ with $2q\le T$ and $h=1/q$ comparable to $\max(T^{-1},K\epsilon)$, with a sufficiently large fixed $K$. Read doubling on $q+1$ uniform raw nodes. Keep through the last node $x_*$ whose report is at most $1-Bh$, where $B>1$ is fixed. A uniform positive lower bound on the unsaturated doubling slope gives $x_*<a=H^{-1}(1/2)$ and $a-x_*=O(h)$. Before $a$, true increments between grid nodes are at least $2mh/M$, and the noise is at most $h/K$, so the observed increments stay positive. Use the known report $0$ at the origin, interpolate the values through $x_*$ linearly, and extend the last segment to report value $1$.

Compare the piecewise-linear map with unsaturated doubling on $[0,a]$. Between sampled nodes the error is $O(\epsilon+h^{1+\alpha})$. The final segment extrapolates over a distance $O(h)$, so the two report errors enter with bounded coefficients and the smooth remainder is still $O(h^{1+\alpha})$. The piecewise-linear map has slopes bounded below by a positive constant. Taking its inverse gives a halving operation $J$ satisfying
$$
|J(y)-H^{-1}(H(y)/2)|\le C(\epsilon+h^{1+\alpha})\qquad(0\le y\le1).
$$
Use $J$ and the raw reference $J(1)$ to build $q$ dyadic raw nodes. At each level the inherited time error is halved and the new error is $O(\epsilon+h^{1+\alpha})$. The same order bounds the time error at all resulting nodes. Adjoin the exact endpoint $1$, sort by raw position, and retain any one value at duplicates. The maximum gap is $O(h+\epsilon+h^{1+\alpha})$, so linear interpolation of the target times gives the claimed calibration error. The budget is $q+1$ doubling reads and $q-1$ two-leg reads.

To estimate the rate directly, fix a short leg $s$ comparable to $\max(T^{-1},\epsilon^{1/(1+\alpha)})$. Choose $T$ uniformly spaced long-leg inputs $z$ in $[0,1-As]$, with $A>2M/m$. The exact composition output $w$ is unsaturated and $w-z$ is comparable to $s$. Expand $H(w)-H(z)=H(s)$ to first order around $z$ and $0$. Using the observed output $\widetilde w$ gives
$$
\frac{H'(z)}{H'(0)}=\frac{s}{\widetilde w-z}+O(s^\alpha+\epsilon/s).
$$
Use the Hölder bound to extend across the grid gaps and the final interval near $1$. Divide the resulting ratio estimate by its integral. Since $\int_0^1 H'=1$, this gives the claimed $H'$ error.

For the budget lower bounds, record both inputs and the output of each query on the identity calibration. With the endpoints included, some gap has length at least $1/(3T+1)$. Place a smooth bump inside it with amplitude a small multiple of the gap length to the power $1+\alpha$. The bump preserves the prior and the full adaptive transcript, while the value and derivative separations attain the respective budget terms. For noise, take a bump of width $\epsilon^{1/(1+\alpha)}$ and amplitude $c\epsilon$. If $\|H-\mathrm{id}\|_\infty\le c\epsilon$, its inverse satisfies the same bound, and the clipped composition differs from the identity calibration's report by at most $3c\epsilon$. A sufficiently small $c$ allows common midpoint reports with value and derivative separations of orders $\epsilon$ and $\epsilon^{\alpha/(1+\alpha)}$.

## What changes when three equal legs are also recorded? {#ou-observed-clock-two-three-multiplicity}

`ARGUED`. Use only the two maps $D_q(y)=H^{-1}(\min\{qH(y),1\})$ for $q=2,3$, with the bi-Lipschitz bounds $0<m<1<M$. Let $\omega=\log_2 3-1$ and let $q_j$ be its continued-fraction denominators. Exact data determine the calibration uniquely. For sufficiently small positive noise, take $q_j\le\epsilon^{-1/2}<q_{j+1}$. The worst uniform error has order
$$
\min\{q_j^{-1},\,\epsilon q_{j+1}\}.
$$

Use the same $G,d$. For $t\le d$ both reports are unsaturated, so $|G(t)-qG(t/q)|\le2M\epsilon$. Set $f(u)=G(d2^{-u})/(d2^{-u})$. On fixed bounded $u$ intervals, shifts by $1$ and $\log_2 3$ each change $f$ by $O(\epsilon)$. On $[0,1]$ subtract $u(f(1)-f(0))$ and extend periodically to a Lipschitz function $F$. One tripling shift followed by at most two doubling shifts gives $|F(u+\omega)-F(u)|=O(\epsilon)$. For a convergent denominator $q_i$, the first $q_i$ orbit points differ from the uniform grid by at most $1/q_{i+1}$. Thus the oscillation of $F$ is at most $C(q_i\epsilon+q_i^{-1})$. Endpoint normalization gives $F(0)=1+O(\epsilon)$. Applying the doubling estimate toward smaller scales adds only a geometric sum of order $O(\epsilon)$. For positive noise take the better bound from $q_j,q_{j+1}$. In exact data let the denominator tend to infinity, since no positive powers of two and three agree.

For the lower bound use $H_2(y)=y[1+a\sin(2\pi q_j\log_2 y)]$, with $a$ a small fixed multiple of the claimed rate. Its derivative perturbation stays bounded because $aq_j$ is small, giving the same bi-Lipschitz bounds. Its doubling reports match the identity calibration exactly. Below tripling saturation the defect is bounded by $C a\|q_j\omega\|_{\mathbb R/\mathbb Z}$. At saturation, monotonicity bounds any discrepancy by the same order at $y=1/3$. Applying the inverse map bounds the raw tripling difference by $C a/q_{j+1}$, allowing common noisy reports. At $y=2^{-1/(4q_j)}$ the calibration gap is still of order $a$.

## What accuracy can finitely many equal-leg queries attain? {#ou-observed-clock-finite-doubling}

`ARGUED`. Allow doubling readings at $T$ raw inputs with error at most $\epsilon$, under the same $[H']_\alpha\le\Lambda$ prior. For large budgets and small noise, the worst uniform error is $\Theta(T^{-1-\alpha}+\epsilon^{\alpha/(1+\alpha)})$. The upper bound uses a fixed grid and the lower bound permits adaptive queries.

Put $\tau=\max\{\epsilon^{1/(1+\alpha)},T^{-(1+\alpha)/\alpha}\}$. Divide the raw coordinate into bands $I_j=[2^{-j-1},2^{-j}]$ until the smallest sampled raw coordinate is at most $\tau/(2M)$. In band $j$ take $n_j=\max\{1,\lfloor cT2^{-\gamma j}\rfloor\}$ equal intervals, with $\gamma=\alpha/[2(1+\alpha)]$ and small fixed $c>0$. Summing the geometric allocation and $O(\log T)$ endpoints stays within budget. The mesh in band $j$ satisfies $h_j\le C T^{-1}2^{-j(1-\gamma)}$.

For two compatible calibrations set $G=H_2\circ H_1^{-1}$. On its unsaturated range, $D_H=H^{-1}\circ2H$ has uniformly bounded derivative and Hölder seminorm of the derivative. Choose $d=1-A(\epsilon+1/T)$ for a large fixed $A$. If $t=2H_1(y)\le d$, then $D_1(y)$ is at least $(1-d)/M$ below saturation. The right grid endpoint changes this by at most $O(1/T)$, and the two candidates differ there by at most $2\epsilon$. Both maps are therefore unsaturated on the cell. Interpolating each between its endpoint values gives $|D_1(y)-D_2(y)|\le2\epsilon+C h_j^{1+\alpha}$ and hence
$$
|G(t)-2G(t/2)|\le C(\epsilon+h_j^{1+\alpha}).
$$

For $t\le d$, halve until the last time lies in $(\tau/2,\tau]$. Every raw point $y_k=H_1^{-1}(t/2^k)$ used is in the sampled range and its band index $j$ differs from $k-\log_2 t$ by a bounded amount. The amplified interpolation term $2^{k-1}h_j^{1+\alpha}$ is at most $CT^{-1-\alpha}2^{-j\alpha/2}$. Thus the sum is $O(T^{-1-\alpha})$, while the amplified noise is $O(\epsilon/\tau)$. With $B=G'(0)$, the rescaled Taylor remainder from the last time is $O(\tau^\alpha)$. For $t\le\tau$ the same Taylor estimate applies directly. This bounds $G(t)-Bt$ on $[0,d]$ by $U=O(T^{-1-\alpha}+\epsilon^{\alpha/(1+\alpha)})$.

At saturation put $\ell=1-d$. The second difference $G(1)-2G(1-\ell)+G(1-2\ell)$ is $O(\ell^{1+\alpha})$. Both inner terms are already controlled, so $G(1)=1$ gives $|1-B|=O(U+\ell^{1+\alpha})$. Interpolating on $[d,1]$ extends the same error order.

The cutoff perturbation for continuous doubling data gives the noise lower bound. For the budget term, run any deterministic strategy on the identity calibration and mark each raw query and its exact doubling output, together with the endpoints. A gap between marks has length $h\ge1/(2T+1)$. Insert a smooth bump of amplitude $c h^{1+\alpha}$ in that gap for small $c$. This preserves the derivative prior and fixes every queried input and output, so the two calibrations can share the complete adaptive transcript.

## How does higher precision at small inputs change doubling calibration? {#ou-observed-clock-scale-dependent-doubling}

`ARGUED`. Keep the $C^{1,\alpha}$ calibration prior. At raw input $y$ the doubling report now has error at most $\epsilon y^b$ for fixed $b\ge0$. The worst uniform calibration error has order
$$
\begin{cases}
\epsilon^{\alpha/(1+\alpha-b)},&0\le b<1,\\
\epsilon\log(1/\epsilon),&b=1,\\
\epsilon,&b>1.
\end{cases}
$$

Again set $G=H_2\circ H_1^{-1}$. For $t\le1-3M\epsilon$, both reports at $y=H_1^{-1}(t/2)$ are unsaturated and $y\le t/(2m)$. Thus $|G(t)-2G(t/2)|\le C\epsilon t^b$. With $B=G'(0)$, iterating backward $k$ times gives
$$
|G(t)-Bt|
\le C\epsilon t^b\sum_{j=0}^{k-1}2^{j(1-b)}
   +C t^{1+\alpha}2^{-k\alpha}.
$$
For $b<1$ take $2^k$ comparable to $\epsilon^{-1/(1+\alpha-b)}$. For $b=1$ take $k$ comparable to $\log(1/\epsilon)/\alpha$. For $b>1$ let $k$ tend to infinity. Endpoint normalization and the Lipschitz bound across the last short interval give the same orders on the whole band.

When $b<1$, use the cutoff sine perturbation with $\tau=\epsilon^{1/(1+\alpha-b)}$ and amplitude $a$ a small fixed multiple of $\tau^\alpha$. The doubling defect is supported at inputs comparable to $\tau$, where it is $O(a\tau)$ and can make the raw discrepancy smaller than $2\epsilon y^b$. The calibration gap at a fixed interior point remains of order $a$.

For $b=1$, take $\tau=\epsilon^{1/\alpha}$. Let $\chi_1$ be smooth, equal to zero for $s\le0$ and equal to $s$ for $s\ge1$, with bounded first and second derivatives. Perturb identity by
$$
g(y)=c\epsilon y\chi_1(\log_2(y/\tau))\sin(2\pi\log_2 y).
$$
Doubling shifts only the argument of $\chi_1$ by one, giving a defect $O(c\epsilon y)$. For $y\ge\tau$, the derivative has magnitude at most $Cc\epsilon(1+\log(y/\tau))$ and the second derivative has the same bound times $1/y$. For two points separated by at most half the larger one, use the second derivative bound. At larger separations use the first derivative magnitudes. Both estimates give $[g']_\alpha\le Cc\epsilon\tau^{-\alpha}=Cc$. A small fixed $c$ preserves the calibration prior, while the gap at a fixed interior point has order $\epsilon\log(1/\epsilon)$.

When $b>1$, add $c\epsilon$ times a fixed smooth bump supported inside $(1/4,3/8)$. Every affected doubling input has $y\ge1/8$, so the raw discrepancy still fits inside $2\epsilon y^b$. All three constructions fix $1/2$ and $1$, aligning the saturation points. Common midpoint reports give the matching lower bounds.

## Does a finite sampling grid retain the scale-dependent noise bound? {#ou-observed-clock-finite-scale-dependent-doubling}

`ARGUED`. Limit the preceding observations to $T$ doubling queries. Let $r_b(\epsilon)$ denote the three noise rates above, with $r_b(0)=0$. The worst uniform error has order $\Theta(T^{-1-\alpha}+r_b(\epsilon))$. The lower bound permits later inputs chosen from earlier reports.

Use the same [banded doubling grid](#ou-observed-clock-finite-doubling). Set the bottom represented time to $\tau=\max\{\epsilon^{1/(1+\alpha-b)},T^{-(1+\alpha)/\alpha}\}$ for $b<1$ and $\tau=\max\{\epsilon^{1/\alpha},T^{-(1+\alpha)/\alpha}\}$ for $b\ge1$. The raw endpoints of each grid cell are within a fixed factor of its interior points, so the interpolated noise term at $y$ is $O(\epsilon y^b)$. The interpolation remainder is still $O(h_j^{1+\alpha})$, with the same margin below saturation.

During repeated halving, the amplified interpolation errors again sum to $O(T^{-1-\alpha})$. The noise multipliers grow as $2^{j(1-b)}$ across levels. The total noise is $O(\epsilon\tau^{-(1-b)})$, $O(\epsilon\log(1/\tau))$, or $O(\epsilon)$ according as $b<1$, $b=1$, or $b>1$. The final Taylor remainder is $O(\tau^\alpha)$, and the same second-difference extrapolation handles saturation. Together these give the upper bound. The continuum midpoint examples give the $r_b(\epsilon)$ lower bound, and a smooth bump fixing every queried input and output gives the $T^{-1-\alpha}$ lower bound.

## Can equal-leg readings recover the local conversion rate? {#ou-observed-clock-local-rate}

`ARGUED`. In the calibration coordinate, $H'(y)$ gives the local additive time per raw unit. Normalization fixes $\int_0^1 H'(y)\,dy=1$ while allowing the conversion rate to vary across the band. Write $\beta=\alpha/(1+\alpha)$. To recover $H'$ from doubling data with per-report error at most $\epsilon y^b$, the worst uniform error from complete data is $\Theta(\epsilon^\beta)$ for $b>0$ and $\Theta(\epsilon^\beta\log(1/\epsilon))$ for $b=0$. With $T$ queries, add $T^{-\alpha}$ to each rate. Both results also hold for any fixed finite menu containing doubling. For absolute noise, the explicit construction below first treats powers of two, followed by the general case.

For two compatible calibrations put $G=H_2\circ H_1^{-1}$ and $E(t)=G(t)-2G(t/2)$. The [banded grid](#ou-observed-clock-finite-scale-dependent-doubling) gives, for $\tau\le v\le d$,
$$
|E(v)|\le C\bigl(\epsilon v^b+T^{-1-\alpha}v^p\bigr),
\qquad p=1+\alpha/2,
$$
where $\tau$ is the bottom time used above and $d=1-O(\epsilon+T^{-1})$. For complete data omit the budget terms. Both $G'$ and $E'$ have uniform $\alpha$-Hölder bounds. For $2\tau\le t\le d$, put $h=(\epsilon t^b+T^{-1-\alpha}t^p)^{1/(1+\alpha)}$. If $h\le t/2$, a backward difference on $[t-h,t]$ with a first-order Taylor estimate bounds the derivative. If $h>t/2$, use $|E'(t)|=|G'(t)-G'(t/2)|\le C t^\alpha$. Either way,
$$
|E'(t)|\le C\bigl(\epsilon^\beta t^{b\beta}+T^{-\alpha}t^{p\beta}\bigr).
$$
Sum along the halving orbit down to $[\tau,2\tau)$ and use the Hölder bound to compare the last derivative with $G'(0)$ at cost $O(\tau^\alpha)$. The grid terms sum geometrically. So do the noise terms when $b>0$. For $b=0$ there are $O(\log(1/\epsilon))$ noise terms. At zero noise omit those terms. With complete exact data, $E'=0$ and halving to zero gives $G'\equiv1$. The saturation end costs another $O((1-d)^\alpha)$ by Hölder continuity, and both endpoint costs fit the claimed bounds. Since $\int_0^1G'(t)\,dt=1$, the same order bounds the difference from $1$ uniformly. The chain rule transfers it to the difference between the calibration derivatives.

For $b>0$, let $h=\epsilon^{1/(1+\alpha)}$ and perturb the identity by a smooth bump of width $2h$ and amplitude $c\epsilon$ around $3/8$. The derivatives differ by $\Omega(\epsilon^\beta)$. For a fixed finite menu, every affected input stays a fixed distance from zero. The clipped defects are $O(c\epsilon)$, so a small fixed $c$ allows common midpoint reports.

For $b=0$, the logarithm appears when many scales contribute to the same local rate. Keep $h=\epsilon^{1/(1+\alpha)}$, put $t_*=3/4$, and place smooth perturbations of width $2h$ around $t_j=t_*/2^j$, ending at $t_J\in[16h,32h)$. Define
$$
E_0(t)=c\epsilon\sum_{j=0}^{J}\psi((t-t_j)/h),
\qquad
g(t)=\sum_{\ell\ge0}2^\ell E_0(t/2^\ell),
$$
where $\psi$ is smooth, supported in $(-1,1)$ and satisfies $\psi'(0)=1$. The latter sum is uniformly finite on the band. Disjoint supports give $\|E_0\|_\infty\le Cc\epsilon$ and $[E_0']_\alpha\le Cc$, using first- and second-derivative bounds on either side of separation $h$. The chain rule gives $[g']_\alpha\le Cc\sum_{\ell\ge0}2^{-\ell\alpha}$, and $\|g'\|_\infty=O(c\epsilon^\beta\log(1/\epsilon))$. For small fixed $c$, $H(y)=y+g(y)$ satisfies the prior. Each support stays a distance at least $t_j/3-h$ from every $2^{-\ell}$, so $g$ fixes the endpoints and the reciprocal powers of two. The doubling defect is exactly $E_0$, and the unsaturated $2^n$-leg defect is an $n$-term weighted sum of the same function with size $O_n(c\epsilon)$. Saturation thresholds agree. The two calibrations thus allow common midpoint reports, while $g'(t_*)=c\epsilon^\beta(J+1)$ because every halving lands at a support center.

For the budget lower bound, use the same gap construction that fixes every queried input and output. A smooth bump of amplitude a small constant times $h_0^{1+\alpha}$ in a gap of width $h_0\ge1/(2T+1)$ preserves the entire transcript and separates the derivatives by $\Omega(T^{-\alpha})$.

## Why do fixed repeat counts preserve the local-rate logarithm under absolute noise? {#ou-observed-clock-absolute-rate-library}

`ARGUED`. For any fixed finite menu of integer counts containing doubling, absolute report error $\epsilon$ gives worst uniform error $\Theta(\epsilon^\beta\log(1/\epsilon))$ for $H'$. A finite budget adds $T^{-\alpha}$. The upper bound and the budget lower bound come from the [local-rate estimate](#ou-observed-clock-local-rate). The noise construction must keep the perturbation defects small for every count at once.

Let $p_1,\ldots,p_d$ be the odd primes in the menu and write $\omega_i=\log_2 p_i$. Modulo $1$, each $\log_2 q$ is $u_q\cdot\omega$ for a fixed integer vector $u_q$. Choose $t_*=r/2^v\in(1/2,1)$ with an odd prime $r$ outside the menu, and write $x_*=\log_2 t_*$. For $\|n\|_\infty\le N$, the circle points $x_*+n\cdot\omega$ have pairwise separation at least $c_0(1+N)^{-D}$. They have the same lower bound on their distance from $0$ and every $-\log_2 q$. After a nearest-integer correction, multiplying the distance by $\log 2$ yields an integer linear form in fixed logarithms of primes with coefficients of size $O(1+N)$. Unique factorization makes each such form nonzero. For the fixed points the coefficient of $r$ remains nonzero. The polynomial lower bound follows. [Lower bounds for logarithmic forms](https://doi.org/10.1515/crll.1993.442.19)

Set $h=\epsilon^{1/(1+\alpha)}$ and $a_j=2^{-j-4}$ for $j=0,\ldots,J$, stopping at the last $a_j\ge h^\theta$ for a fixed $0<\theta<1/(2D+1)$. Put $N_j=\lceil a_j^{-2}\rceil$ and $\rho_j=h/a_j$. At scale $j$, place periodic copies of smooth bumps of half-width $\rho_j$ at the centers $x_*+n\cdot\omega$. The shape $\psi$ is supported in $(-1,1)$ and satisfies $\psi(0)=0$ and $\psi'(0)=1$. Weight bump $n$ by $(\epsilon/a_j)(1-\|n\|_\infty/N_j)_+$ and call the sum $P_j$. Since $h/a_j^{2D+1}=o(1)$, the supports stay disjoint and avoid the fixed points even when the index box grows by a bounded amount. Hence
$$
\|P_j\|_\infty\le C\epsilon/a_j,\qquad
\|P_j'\|_\infty\le C\epsilon/h,\qquad
\|P_j''\|_\infty\le C\epsilon a_j/h^2.
$$
Translation by $\log_2 q$ shifts the indices by $u_q$. At any position at most one bump in the expanded box contributes. Its weight changes by at most $\|u_q\|_\infty/N_j$ times $\epsilon/a_j$. The uniform translation defect is thus at most $C_q\epsilon a_j$. When the menu has only powers of two, each scale has a single center and the translation defect vanishes.

Use a smooth cutoff $\chi$ equal to zero for $s\le1$ and one for $s\ge2$. Set $H(y)=y+c\sum_j g_j(y)$, with $g_j(y)=y\chi(y/a_j)P_j(\log_2 y)$ for $y>0$ and $g_j(0)=0$. Every $g_j$ vanishes at $1$ and $1/q$. All cutoffs equal one at $t_*$. The central bump contributes $\epsilon/(h\log 2)$ to every $g_j'(t_*)$, yielding a rate gap of order $\epsilon^\beta\log(1/\epsilon)$.

Write $B=\epsilon/h=h^\alpha$. Differentiation gives $\|g_j'\|_\infty\le CB$ and $|g_j''(y)|\le CB a_j/(hy)$. Derivatives of the cutoff occur only for $y$ comparable to $a_j$. For $0\le u<v$, only modes with $a_j\le v$ contribute to the derivative difference. When $v-u<v/2$, the first and second derivative bounds yield
$$
|g_j'(v)-g_j'(u)|\le C(a_j/v)^\alpha(v-u)^\alpha .
$$
At larger separations the first derivative bound and $h\le a_j$ give the same estimate. The coefficients sum geometrically, so the perturbation derivative has Hölder seminorm $O(c)$. Its uniform size is $O(cB(J+1))=o(1)$. A small fixed $c$ preserves the calibration prior.

For $qy\le1$, split $g_j(qy)-qg_j(y)$ into the angular translation and the change in cutoff. The translation contributes at most $C_q\epsilon a_j$, which sums over scales. A cutoff can change only for $y/2<a_j<qy$, so at any input there are $O_q(1)$ such scales, each contributing $O_q(\epsilon)$. The uncut defect is then $O_q(c\epsilon)$. The saturation thresholds agree, and the inverse Lipschitz bound controls the raw output discrepancy. A sufficiently small fixed $c$ permits common midpoint reports for both calibrations and every count.

## How does one larger repeat count affect local-rate recovery? {#ou-observed-clock-single-count-rate}

`ARGUED`. Observe just one chosen equal-leg count $q\ge2$. The report error at $y$ is at most $\epsilon y^b$ and the same smooth calibration prior applies. Write $\delta=\epsilon q^{-b}$. The worst uniform error for recovering $H'$ from $T$ queries is
$$
\Theta\!\left(T^{-\alpha}+R_{q,b}(\epsilon)\right),\qquad
R_{q,b}(\epsilon)=
\begin{cases}
\epsilon^\beta\left(1+\dfrac{\log(1/\epsilon)}{\log q}\right),& b=0,\\[4pt]
\delta^\beta,& b>0 .
\end{cases}
$$
Set $R_{q,b}(0)=0$. Complete data omit the budget term. The constants are uniform in the integer count $q\ge2$. Under absolute noise, larger $q$ reduces the number of scales traversed toward zero. With a positive exponent, the smaller raw inputs also reduce the report error.

Use $G=H_2\circ H_1^{-1}$ and $E_q(t)=G(t)-qG(t/q)$. At $y=H_1^{-1}(t/q)$, the first report is at least $(1-t)/M$ below saturation and the two raw outputs differ by at most $C\delta t^b$. Thus both are unsaturated for $t\le d=1-C\delta$, giving $|E_q(t)|\le C\delta t^b$. For finite queries use the banded grid in the scaled raw coordinate $x=qy$. Its upper endpoint $\min(2/m,q)$ lies past saturation. The derivative bounds and derivative Hölder bound of the unsaturated branch are uniform in $q$. Use a bottom grid point at most $\tau/(2M)$, where $\tau=\max(T^{-1},\delta^{1/(1+\alpha)})$. For complete data omit $T^{-1}$. Since $qH_1^{-1}(t/q)$ is comparable to $t$, for $\tau\le t\le1-C(\delta+T^{-1})$ the grid gives
$$
|E_q(t)|\le C\bigl(\delta t^b+T^{-1-\alpha}t^{1+\alpha/2}\bigr).
$$
There are only $O(\log T)$ bands, uniformly in the count $q$.

For $t\ge2\tau$, take a backward difference of $E_q$ with the Taylor remainder from the [local-rate estimate](#ou-observed-clock-local-rate). This bounds the derivative by $C(\delta^\beta t^{b\beta}+T^{-\alpha}t^{(1+\alpha/2)\beta})$. Follow $t,t/q,t/q^2,\ldots$ to the first time at most $2\tau$. The final step can pass below $\tau$ because the last derivative need only be compared with $G'(0)$, at cost $O(\tau^\alpha)$. The budget terms and the positive-exponent noise terms sum geometrically. At $b=0$ there are $O(1+\log(1/\epsilon)/\log q)$ terms. The errors at the saturation end and the bottom fit the target bound. Finally use $\int_0^1G'=1$ and the chain rule to obtain the bound for $H'$.

For the absolute-noise lower bound, place the local-rate construction at centers $t_j=(3/4)q^{-j}$, keeping every $t_j\ge16h$, where $h=\epsilon^{1/(1+\alpha)}$. Let $E_0$ be the sum of smooth perturbations of width $2h$ and amplitude $c\epsilon$ at these centers, each with center derivative $c\epsilon/h$. Define $g(t)=\sum_{\ell\ge0}q^\ell E_0(t/q^\ell)$. The supports are disjoint and miss every $q^{-\ell}$, so the identity calibration and $y+g(y)$ have the same saturation thresholds. The derivative Hölder seminorm is bounded by $Cc\sum_{\ell\ge0}q^{-\ell\alpha}$. The uncut composition defect is $E_0$, and small fixed $c$ allows common midpoint reports. The derivative $g'(3/4)$ adds all the center derivatives. The number of terms is comparable to $1+\log(1/\epsilon)/\log q$.

For positive exponent, use a smooth bump inside $(1/4,1/2)$ of amplitude $c\delta$ and width comparable to $\delta^{1/(1+\alpha)}$. An affected input must satisfy $y\ge1/(4q)$. For $q\ge8$ both calibrations saturate at every input inside the bump. At other unsaturated inputs the bump only affects the inverse output, with raw discrepancy $O(c\delta)$. Counts $q<8$ multiply the estimate by at most a fixed factor. Small enough $c$ permits midpoint reports within $\epsilon y^b$, with derivative separation $\Omega(\delta^\beta)$. The budget lower bound is the same gap perturbation fixing all inputs and outputs on the identity transcript.

For a positive exponent and an integer count cap $Q$, even adaptive choices among $2,\ldots,Q$ give the rate $\Theta(T^{-\alpha}+(\epsilon Q^{-b})^\beta)$. The upper bound takes $q=Q$. For the lower bound, use the same bump location and amplitude $c\epsilon Q^{-b}$. Since $\epsilon Q^{-b}\le\epsilon q^{-b}$, the clipping estimates uniform in $q$ give one common midpoint oracle for all allowed counts. The budget construction also preserves the adaptively chosen counts and raw inputs.

If an instrument accepts only prime counts, choose a target $Q$ at least as large as a fixed positive power of $1/\epsilon$ to keep the absolute-noise logarithmic ratio bounded. Applying the [prime-interval estimate](#ou-observed-clock-adapted-repeat-counts) with the critical-line theorem [@thm-ou-ch03-imported-rh] gives a prime in $[Q,Q+C\sqrt Q\log^2 Q]$, a relative excess of order at most $Q^{-1/2}\log^2 Q$. The interval estimate supplies the prime selection. The rate estimate holds for every integer count.

## How does the same count affect the total calibration error? {#ou-observed-clock-single-count-calibration}

`ARGUED`. Keep the single repeat count $q$ and put $\delta=\epsilon q^{-b}$. The worst uniform error for $H$ is $\Theta(T^{-1-\alpha}+S)$, where
$$
S=\sum_{j\ge0}\min\{\delta q^{j(1-b)},q^{-j\alpha}\}.
$$
The constants are uniform in $q\ge2$. Complete data have no budget term. The sum compares report error at each scale with the regularity bound at the origin. For $b>1$, $S$ is comparable to $\delta$. At $b=1$, it is comparable to $\delta(1+\log(1/\delta)/\log q)$, with value zero at zero noise. For $b<1$, it is comparable to
$$
\inf_{k\ge1}\bigl(\delta q^{(k-1)(1-b)}+q^{-k\alpha}\bigr).
$$
The terms grow geometrically before the crossover and decay geometrically after it. Splitting at any candidate scale bounds each part of the sum by a multiple of its largest term. Splitting at the crossover gives the matching order.

For the upper bound, use the single-count grid in the scaled raw coordinate with bottom time $\tau=T^{-(1+\alpha)/\alpha}$. Since $E_q(0)=E_q'(0)=0$ and the derivative has a uniform Hölder bound, $|E_q(t)|\le Ct^{1+\alpha}$. With the grid estimate, for $\tau\le t\le d=1-C(\delta+T^{-1})$ this yields
$$
|E_q(t)|\le C\!\left[\min\{\delta t^b,t^{1+\alpha}\}
                     +T^{-1-\alpha}t^{1+\alpha/2}\right].
$$
Put $B=G'(0)$. Expand $G(t)-Bt$ along $t/q^j$, with weight $q^j$ at level $j$. The noise and regularity terms sum to at most $CS$, and the grid errors form a geometric series. Below the cutoff the final rescaled Taylor remainder is at most $Ct\tau^\alpha=O(T^{-1-\alpha})$. Complete data allow the expansion all the way to zero. Set $\ell=1-d$. A second difference at $1,1-\ell,1-2\ell$ controls $1-B$, and interpolation covers the saturation end. The extra remainder $O(\ell^{1+\alpha})$ fits within $\delta+T^{-1-\alpha}$. Bounded budgets use the uniform range of the calibration.

For the lower bound, place defects around $t_j=(3/4)q^{-j}$. Take fixed $0<\eta<1/16$ and smooth nonnegative $\psi$ supported in $(-1,1)$ with central value one. Write $a_j=\min(\delta t_j^b,t_j^{1+\alpha})$. Choose $N$ so the first $N+1$ terms of $S$ contribute at least half its mass. Define
$$
E_0(t)=c\sum_{j=0}^N a_j\psi\!\left(\frac{t-t_j}{\eta t_j}\right),
\qquad
g(t)=\sum_{\ell\ge0}q^\ell E_0(t/q^\ell).
$$
The supports are disjoint and avoid all $q^{-\ell}$. Since $E_0$ vanishes near zero, the second sum is uniformly finite. Differentiating the bumps gives $|E_0'|\le Cct^\alpha$ and $|E_0''|\le Cct^{\alpha-1}$ for positive $t$. Use the second derivative for nearby points and the first derivative for distant points to get $[E_0']_\alpha\le Cc$. Scaling multiplies the derivative seminorm by $q^{-\ell\alpha}$, so $y+g(y)$ satisfies the prior. Saturation thresholds agree, and the uncut defect $E_0(qy)$ is at most $Cc\epsilon y^b$. Small fixed $c$ permits midpoint data. At $3/4$ the separation is $c\sum_{j=0}^N q^j a_j$, of order $S$. For finite queries the gap perturbation fixing every queried input and output supplies the other lower bound.

## How does a larger library of repeat counts affect calibration error? {#ou-observed-clock-repeat-library}

`ARGUED`. In addition to doubling, observe fixed maps $D_{m_i}$ with $i=1,\ldots,d$ and $m_i\ge2$. Keep the normalization and strict bi-Lipschitz bounds. Write $\omega_i=\log_2 m_i\bmod1$ and $\lambda_k=\max_i\|k\omega_i\|_{\mathbb R/\mathbb Z}$. For small positive noise $\epsilon$ put
$$
\Delta(\epsilon)=\sup_{k\ge1}\min\{k^{-1},\epsilon/\lambda_k\},
$$
where the second term is $+\infty$ when $\lambda_k=0$. The worst uniform calibration error is $\Theta(\Delta(\epsilon))$. The bound depends on how closely the logarithms can share a rational denominator.

For two compatible calibrations, use the preceding periodic function $F$ in logarithmic time. It has a uniform Lipschitz bound and $F(0)=1+O(\epsilon)$. The $i$th repeat count gives $|F(t+\omega_i)-F(t)|\le C\epsilon$, so translation by $n\cdot\omega$ for integer $n$ changes $F$ by at most $C\epsilon\|n\|_1$.

Put $\delta=\Delta(\epsilon)$. Scale the first $d$ coordinates of the lattice $\{(n,n\cdot\omega+z):n\in\mathbb Z^d,z\in\mathbb Z\}$ by $\epsilon/\delta$, and the last by $1/\delta$. Its dual vectors are $((\delta/\epsilon)(p-k\omega),\delta k)$. For $k\ne0$, the definition of $\delta$ gives either $|\delta k|\ge1$ or $(\delta/\epsilon)\lambda_{|k|}\ge1$. For $k=0$, a nonzero dual vector has length at least $\delta/\epsilon\ge1$. The [Euclidean covering-radius transference inequality](https://doi.org/10.1007/BF01445125) therefore bounds the scaled lattice's covering radius by $(d+1)/2$. For any target $t$, approximating $(0,t/\delta)$ by a scaled lattice point gives $\|n\|_1\le C_d\delta/\epsilon$ and $\|n\cdot\omega-t\|_{\mathbb R/\mathbb Z}\le C_d\delta$. Both the shift error and the remaining Lipschitz error are $O(\delta)$. Extending by doubling toward small scales and using the Lipschitz bound at the endpoint gives the same order throughout the band.

For the lower bound again use $H_2(y)=y[1+a\sin(2\pi k\log_2 y)]$ and $H_1(y)=y$, with $a$ a small fixed multiple of $\min(k^{-1},\epsilon/\lambda_k)$. The raw discrepancy at count $m_i$ is at most $C_i a\|k\omega_i\|_{\mathbb R/\mathbb Z}$. Near saturation, monotonicity bounds it by the same defect at $1/m_i$. The constant can be chosen so that every map shares midpoint data, while the calibration gap has order $a$ at a fixed phase. Taking the supremum over $k$ gives the matching lower bound.

If any $\omega_i$ is irrational, $\Delta(\epsilon)$ tends to zero as the noise vanishes, so exact calibration is unique. If every $\omega_i$ is rational, a common denominator produces exact log-periodic ambiguity. Under the Diophantine bound $\lambda_k\ge c k^{-1/d}$, optimizing the modulus gives order $\epsilon^{d/(d+1)}$. Simultaneous Dirichlet approximation gives the matching general lower bound by taking $k\lesssim\epsilon^{-d/(d+1)}$ and $\lambda_k\lesssim\epsilon^{1/(d+1)}$.

## Can a fixed menu of repeat counts remove the logarithmic loss under relative noise? {#ou-observed-clock-critical-repeat-library}

`ARGUED`. Keep the $C^{1,\alpha}$ calibration prior and fix a finite menu $\{q_i\}_{i=1}^d$ that includes doubling. At raw input $y$, the report error is at most $\epsilon y^b$. For $b=1$, the worst uniform calibration error remains $\Theta(\epsilon\log(1/\epsilon))$ even with complete readings for every count in the menu. For $b>1$ it is $\Theta(\epsilon)$. With $T$ queries in total, add $T^{-1-\alpha}$ to each rate. Constants may depend on the fixed menu. The upper bounds use the [complete doubling data](#ou-observed-clock-scale-dependent-doubling) or the [banded grid](#ou-observed-clock-finite-scale-dependent-doubling).

At $b=1$, each repeat count translates the logarithmic coordinate. A frequency chosen for the given precision can bring every translation close to a whole period. Set $\tau=\epsilon^{1/(2\alpha)}$, $L=\log_2(1/\tau)$ and $Q=\lceil L\rceil$. Partition the $d$-dimensional unit torus into $Q^d$ congruent boxes and place the $Q^d+1$ points $j(\log_2 q_i)_{i=1}^d$ for $0\le j\le Q^d$. Two points in the same box give an index difference $1\le k\le Q^d$ with $\|k\log_2 q_i\|_{\mathbb R/\mathbb Z}\le 1/Q$ for all $i$. Using the smooth ramp $\chi_1$ from critical doubling, perturb the identity to $H(y)=y+g(y)$, where $g(0)=0$ and for $y>0$
$$
g(y)=c\epsilon y\chi_1(\log_2(y/\tau))\sin(2\pi k\log_2 y).
$$
The perturbation vanishes for $y\le\tau$ and at $1$. Differentiation gives $|g'|\le Cc\epsilon(1+L)(1+k)$ and $|g''|\le Cc\epsilon(1+L)(1+k)^2/\tau$. Use the second derivative for point pairs at distance at most $\tau$ and the first derivative for pairs farther apart. Thus $[g']_\alpha\le Cc\epsilon(1+L)(1+k)^2\tau^{-\alpha}=o(1)$, so the calibration satisfies the prior. The sine attains $1$ on $[1/2,1]$, where the resulting perturbation is at least $c\epsilon(L-1)/2$.

For $0<y\le1/q_i$, divide $g(q_i y)-q_i g(y)$ by $c\epsilon q_i y$. The ramp changes by at most $C\log_2 q_i$, the sine by at most $2\pi/Q$, and the ramp has size at most $C(1+L)$. Hence the absolute composition defect is at most $C_i c\epsilon y$. Since $H(q_i y)\le1$, clipping $q_i H(y)$ can only shrink that defect. For $y>1/q_i$, the identity output is saturated. By monotonicity, any positive deficit from saturation before clipping for the other calibration is bounded by the defect at $y=1/q_i$. Applying the Lipschitz bound of $H^{-1}$ and choosing a sufficiently small fixed $c$ bounds the raw output difference for each count by $2\epsilon y$. Midpoint reports then give the two calibrations identical complete data.

For $b>1$, use a fixed smooth bump of amplitude $c\epsilon$ supported in $(1/4,3/8)$. Each affected input has $y\ge1/(4\max_i q_i)$, so a sufficiently small $c$ bounds every raw difference by $2\epsilon y^b$ and again gives a common transcript. For the finite budget, run the query strategy on the identity and mark every input and output. With the two endpoints included, there is a gap of length at least $1/(2T+1)$. Inside the gap put a smooth bump whose amplitude is a sufficiently small fixed multiple of the gap length to the power $1+\alpha$. This preserves the prior and fixes every queried input and output, hence the entire adaptive transcript. It gives the separate budget lower bound.

## Can the repeat counts be chosen for a given noise level? {#ou-observed-clock-adapted-repeat-counts}

`ARGUED`. Keep doubling and observe one power-of-two reference count $m_0$ and $d$ additional integer counts $m_i$. Let the counts depend on the error bound $\epsilon$. Counts of order $\epsilon^{-1}$ attain worst calibration error $\Theta(\epsilon^{d/(d+1)})$ with constants independent of their magnitude. If the additional counts must be prime, apply [the frozen Chebyshev bound](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) with its RH premise supplied by the [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). Counts of order $\epsilon^{-2}\log^4(1/\epsilon)$ then give the same error order.

Put $c_i=m_i/m_0\in(1,2)$, and keep $G$ for the change between two compatible calibrations. For $t\le1-3M\epsilon$, evaluate both count maps at the same raw input $H_1^{-1}(t/m_i)$. Eliminating the intermediate scale gives
$$
|G(t)-c_iG(t/c_i)|\le2M(1+c_i)\epsilon.
$$
Multiplying the $m_0$ comparison by $c_i$ produces the common term $m_iG(t/m_i)$ on both sides. The lattice covering calculation therefore applies to $\widetilde\omega_i=\log_2 c_i$ with constants controlled by the bounded ratios.

Choose $\theta=2^{1/(d+1)}$ and target shifts $\omega_i=\theta^i-1$. Eisenstein's criterion gives degree $d+1$. For nonzero integer $p$ and integer $r$, a nonzero linear form $p\cdot\omega-r$ of magnitude at most one has its other $d$ conjugates bounded by $C\|p\|_\infty$. Its algebraic norm is a nonzero integer, so its magnitude is at least $c\|p\|_\infty^{-d}$. Round $k\omega_i$ to $a_i$. Among integer vectors in a box of side $\lceil k^{1/d}\rceil+1$, two have the same $p\cdot a$ modulo $k$. Their difference is a nonzero $p$ with $\|p\|_\infty\le\lceil k^{1/d}\rceil$ and $p\cdot a$ divisible by $k$. The algebraic norm bound then gives $\max_i\|k\omega_i\|_{\mathbb R/\mathbb Z}\ge c' k^{-1/d}$.

Take $m_0$ a power of two comparable to $A/\epsilon$ and round $m_0 2^{\omega_i}$ to the nearest integers. With $A$ large enough, $|\widetilde\omega_i-\omega_i|\le c_0\epsilon$ for small fixed $c_0$. For $k\le\epsilon^{-d/(d+1)}$, the resulting error of at most $k c_0\epsilon$ preserves half the simultaneous lower bound. Larger $k$ are controlled by the $1/k$ term in the modulus. For the lower bound, choose a frequency by simultaneous approximation and use the preceding sinusoidal perturbation. It leaves doubling and the power-of-two reference map unchanged exactly. The raw defect for the other counts is bounded by $C a\|k\widetilde\omega_i\|$ because $m_i y\le1$ in the unsaturated part and the saturation bound is evaluated at $y=1/m_i$. This gives the matching rate with constants independent of the count sizes.

For prime counts, classical RH gives $|\psi(x)-x|=O(\sqrt x\log^2 x)$. The total weight of proper prime powers up to $3x$ is $O(\sqrt x\log^2 x)$ by counting integer bases for each exponent. Thus an interval extending a sufficiently large constant times $\sqrt x\log^2 x$ above $x$ contains a prime. Using this at each $x=m_0 2^{\omega_i}$ gives logarithmic displacement $O(\log^2m_0/\sqrt{m_0})$. The stated power-of-two scale makes this at most $c_0\epsilon$, preserving the same error bound. [Conditional Chebyshev estimate](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1)

## Rational turn times and missing phase windows

<a id="mirror-arc-three-turn-rational-band-calibration"></a>

**Which even harmonics can three right-angle turns reveal when their timings are rational?** `MODEL` In the [three-turn Clifford-torus experiment](appendix-a-native-transverse-probe-resolution.md#mirror-arc-three-turn-clock-and-phase-sufficiency), put $H=T/2$ and take the first-axis set $S=[0,a]\cup[a+c,H+c]$ with $0<a,c<H$. Drive the metric by $d(t)=\epsilon\cos(\omega_k t+\phi)$, where $\omega_k=2\pi k/H$ and $k$ is a positive integer. Compare the three-turn route to the one-turn route with first-axis set $[0,H]$ under the same input. Prepare $\phi=0$ and $\phi=\pi/2$, take the Euclidean norm of the two phase differences and divide by $\epsilon s/\sqrt2$ to define the response $G_k$. Use a sufficiently small known amplitude to unwrap the readout. Two input phases cover the case where one real component vanishes.

`ARGUED` The one-turn route gives zero correction at these frequencies. The complex integral on the three-turn route is $\int_S e^{i\omega_k t}dt=(e^{i\omega_k a}-1)(1-e^{i\omega_k c})/(i\omega_k)$. Subtracting the route readings doubles this integral, giving

$$
G_k=\frac{4H}{\pi k}\left|\sin(\pi k a/H)\sin(\pi k c/H)\right| .
$$

Any finite collection of rational timings has a common blind frequency. Taking $k$ to be a common multiple of their denominators makes every response zero. For a specified band $1\le k\le K$, however, a single rational schedule gives an explicit positive lower bound throughout the band. Put $\alpha=(\sqrt5-1)/2$, take the first Fibonacci number $q\ge4K$ and let $p$ be the preceding Fibonacci number. Set $a=c=Hp/q$. For example, $K=64$ uses a duration of $233/377$ of a half-run.

Let $m$ be a nearest integer to $k\alpha$, and let $\alpha'=(-1-\sqrt5)/2$ be its algebraic conjugate. Then $|(k\alpha-m)(k\alpha'-m)|=|m^2+km-k^2|\ge1$ and $|k\alpha'-m|\le\sqrt5 k+1/2<3k$. Hence $\|k\alpha\|\ge1/(3k)$, where $\|\cdot\|$ is distance to the nearest integer. Consecutive Fibonacci numbers satisfy $|\alpha-p/q|<1/q^2$, since for $q=F_n$ one has $|F_n\alpha-F_{n-1}|=\alpha^n<1/F_n$. For $k\le K$ it follows that $\|kp/q\|\ge1/(3k)-k/q^2>1/(4k)$. Using $|\sin(\pi x)|\ge2\|x\|$ gives $G_k\ge H/(\pi k^3)$. The laboratory timings are rational fractions of a half-run. Detectability near the top of the band still depends on the instrument's sensitivity at this gain.

<a id="mirror-arc-complement-recovers-missing-phase-bin"></a>

**When can a missing route record be recovered with its full terminal phase?** `MODEL` The [missing-arc question in §30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) has a test in the [finite-bin common-endpoint experiment](appendix-a-native-transverse-probe-resolution.md#mirror-arc-finite-grid-three-turn-reconstruction). Pair every allowed first-axis time set $S$ with its complement $S^c=[0,T]\setminus S$. Both routes turn at the same times and spend half the run on each axis, with the two axes interchanged. Write the circle-valued dial reading as $z_S=e^{ib}\exp(i\lambda\int_0^T(2\mathbf1_S-1)d(t)\,dt)$, with the same history $d$ on each repetition. Here $b$ is a common unknown phase origin and $\lambda$ includes the speed factor and the dial orientation.

`ARGUED` Complementing the time set reverses the sign of the integrand pointwise, so every pair satisfies $z_Sz_{S^c}=e^{2ib}$. If another complete pair $z_P,z_{P^c}$ and the missing route's partner $z_{S^c}$ survive, then

$$
z_S=z_Pz_{P^c}\,\overline{z_{S^c}} .
$$

This recovers the missing value directly on the circle even when phase wraps by a full turn. If each surviving record has angular error at most $\eta$, the triangle inequality for circle distance bounds the reconstructed error by $3\eta$. Measure each finite-bin setting and its complement. All original settings can then be recovered whenever at least one member of every pair and both members of at least one pair survive. Starting with the 64 settings of the 64-bin design gives at most 126 distinct settings because the first and last sliding half-windows already form a complementary pair. This reconstruction uses redundant observations with a single history and calibration. Removing a physical arc changes the evolution and requires checking the product identity for that new evolution.

## Which signed clock laws can the native gates realize? {#ou-signed-clock-stochastic-order}

`MODEL / ARGUED` Take the constant-speed two-leg signed spin preparation with positive durations $a,b$, total $S=a+b\le h\le1/32$, inner radius $d=|a-b|$, fair first spin and flip-symmetric joint signs. Its direct law is $\mu_D=\mathbb E U_S$ and its broken law is $\mu_B=\mathbb E[(1-\beta)U_S+\beta U_d]$, where $U_r=(\delta_r+\delta_{-r})/2$ and $\beta$ is the conditional probability of opposite signs. The native right trigram $(1+i-j-k)/2$ realizes $\beta=1$ and $(1+i+j+k)/2$ realizes $\beta=0$. Indeed the two spin axes $i,j$ have transported correlation $(xy+z)/2$ for the trigram $(1+xi+yj+zk)/2$. Settings and durations are chosen before the spin measurement. This is the signed-clock preparation described for the four-leg routes. [Native spin preparation and correlation](ch03-s04-s02-four-leg-orthogonal-routes.md)

Let $\eta$ be the pushforward of $\mu_D-\mu_B$ by absolute value to $[0,h]$. The following conditions characterize exactly the possible differences in this model:

$$
\eta([0,h])=0,\qquad
H(r):=\eta((r,h])\ge0\quad(0\le r\le h),\qquad
M:=\eta^+([0,h])\le1.
$$

Necessity follows from $\eta=\mathbb E[\beta(\delta_S-\delta_d)]$ since $d<S$. Each directed interval contributes a nonnegative tail and the positive part of the difference has mass at most $\mathbb E\beta$. Conversely, if $M>0$, the normalized Jordan parts $\eta^+/M,\eta^-/M$ are probability laws ordered by stochastic dominance. Couple them by their quantiles to obtain $S\ge d$. Their mutual singularity forces equality to have probability zero, because the mass on the diagonal would give a common submeasure. Therefore $S>d\ge0$. With probability $M$ use this coupling and the opposite-sign native trigram, selecting durations $(S+d)/2,(S-d)/2$. The remaining mass can have any positive durations of total at most $h$ and the aligned trigram. This realizes $\eta$ exactly. For $M=0$ the aligned trigram alone suffices.

The entire range of possible opposite-sign probabilities is

$$
\{\mathbb E\beta\}=
\begin{cases}
\{0\},&\eta=0,\\
[M,1],&\eta\ne0.
\end{cases}
$$

The lower endpoint follows from the positive mass bound. For any $q\in[M,1]$ subdivide each strict interval from the preceding coupling into $N$ equal positive subintervals, with $NM\ge q$. Telescoping their endpoint differences preserves $\eta$ and changes the total directed mass from $M$ to $NM$. A convex combination of the original directed measure and its subdivided version gives total mass exactly $q$, after which an aligned preparation fills the unused probability $1-q$. Every subinterval has upper radius at most $h$ and strictly positive leg durations. The same construction can make $\beta=q$ constant by first normalizing the directed measure by $q$ and then choosing an opposite or aligned native gate independently of its durations with probabilities $q,1-q$. When $\eta=0$, the identity $\int r\,d\eta=\mathbb E\beta(S-d)$ and strict positivity of $S-d$ give $\beta=0$ almost surely.

Two identifiable geometric moments are

$$
W_1(\mu_D,\mu_B)=\int_0^h H(r)\,dr=2\mathbb E[\beta\min(a,b)],
\qquad
\int_0^h r^2\,d\eta(r)=\int_0^h2rH(r)\,dr=4\mathbb E[\beta ab].
$$

The first equality uses the ordered radial laws. Their Wasserstein distance equals the distance of the original even laws: the absolute-value map is one-Lipschitz and a radial coupling can be lifted by one common fair sign without increasing its cost. The last identities follow from $S-d=2\min(a,b)$ and $S^2-d^2=4ab$. These formulas show exactly which two weighted duration statistics the full direct-minus-broken law fixes, and why the opposite-sign probability itself may vary.

There is also a fixed-total realization of every even increment law $\mu$ on $[-h,h]$. Set $S=h$ in every preparation. Draw $r$ with law $|X|$ for $X\sim\mu$. For $r<h$ use durations $(h+r)/2,(h-r)/2$ and the opposite-sign native gate. For $r=h$ use any positive split of $h$ and the aligned gate. The resulting broken law is precisely $\mu$, while the direct law is always $U_h$. Thus the finite scalar prime-mean ambiguity constructions can be realized by actual native trigrams in this random-duration signed-clock model with the same constant total duration for both hidden preparations. [Finite prime-mean ambiguity and recovery](appendix-a-native-observer-prime-residues.md#native-prime-finite-mean-nullspace)

Even a gate label sampled uniformly from all 64 native addresses independently of duration gives $\beta=1/2$. With fixed $S=h$ this realizes $(U_h+\mu)/2$ for every even law with no atom at $|x|=h$. Consequently every pair of smooth interior laws from the finite-mean nullspace construction is realizable under the uniform native-gate preparation as well. Their readout differences and their Wasserstein or total-variation separations are multiplied by exactly $1/2$. A constant gate mismatch probability $\beta_0\in(0,1]$ gives the analogous factor $\beta_0$. These statements apply to the declared signed spin preparation with continuously randomized positive durations.

## The actual matched pair split separates at the fourth-order clock scale {#ou-induced-matched-split-zero-drift}

`MODEL / ARGUED` In the continuous induced-geodesic matching family with common endpoint, physical length, reset clock and endpoint-rolled transport, the freely optimized two-leg crossover leaves an additional question. We compute the first displacement of the actual geometrically matched split. Let $a=7/25$ denote the fixed geometric shape parameter, let the outer and middle normal angles of the triple be $\epsilon a,\epsilon b(\epsilon),\epsilon$, with $b(\epsilon)=O(\epsilon^2)$, and let the first normal angle of the matched pair be $\epsilon p(\epsilon)$. The second is fixed by the common normal product. Use the leading waist coordinates and constants from the endpoint roll equivalence, $u=\cos\alpha$, $v=\sin\alpha$, $Z=au+v$, $H=u-av$, $c_1=1/(2D)$, $c_2=1/(2r)$, where $D=1/\sqrt2$, $r=D-1/2$ is the waist radius. The leading pair displacement is $U=jJ+kE_2$ where $j=a^2/H$ and $j^2+k^2=a^2$. Choose orientation $K\times J=E_2$.

Define
$$
\begin{aligned}
F_1&=c_1a^3u,\\
F_m&=-\frac{a^3u}{2}(2c_2u^2-c_1v^2),\\
F_p&=\frac v2(2c_2v^2-c_1u^2),\\
F_c&=\frac{v-au}{2}(2c_2Z^2-c_1H^2),\\
\Delta&=\frac{-aZF_1+avF_m-uF_p+(aZ+H)F_c}{12}.
\end{aligned}
$$
Then the actual matched split obeys
$$
\boxed{\displaystyle p(\epsilon)=a+p_2\epsilon^2+O(\epsilon^3),\qquad p_2=-\frac{2\Delta}{1-a^2}<0.}
$$

To derive this, use the intrinsic-versus-round first area variation already established for a segment with leading displacement $d=d_KK+d_h$ and midpoint latitude $\lambda_{\rm mid}$. Its skew-vector correction at order $\epsilon^4$, with the common area orientation, is
$$
\frac1{12}\lambda_{\rm mid}(2c_2d_K^2-c_1|d_h|^2)K\times d_h.
$$
At the leading triple configuration $b=0$, the first two nonzero forward displacements are $aV=auK-avJ$ and $E_3=vK+uJ$. The closing displacement is $-ZK-HJ$. The unit leading triple area axis is $E_2$. Its projection of the sum of the three corrections is therefore $(-avF_m+uF_p-HF_c)/12$.

The pair forward displacements are $U$ and $ZK+HJ-U$. Its unit leading area axis is $(-kHK+kZJ-jZE_2)/a$. Projecting onto this axis, the first forward correction contributes $-aZF_1/12$. The second contributes zero because its angular cross product is $(H-j)E_2+kJ$, whose dot with the axis is $Z(-jH+j^2+k^2)/a=0$. The closing correction contributes $aZF_c/12$. Hence the difference between the intrinsic-minus-round norm corrections for the pair and triple is $\epsilon^4\Delta+O(\epsilon^5)$. The common aggregate orientation sign has no effect on the norm corrections. Both area norms have positive leading term $a\epsilon^2/2$.

At $b=0,p=a$ the round pair and triple principal angles agree exactly, by the normal right triangle formula. The round principal rotation magnitude is analytic after division by $\epsilon^2$ near this positive leading coefficient. The triple magnitude is even in $b$ by reflection in the $E_2$ direction, and the pair magnitude is even in $b$ because it depends only on its leg angles, whose overlap product is even. For $p=a$ along the thin branch $b=O(\epsilon^2)$ the round norm gap is thus $O(\epsilon^2 b^2)=O(\epsilon^6)$. The limiting pair area magnitude divided by $\epsilon^2$ is $p\sqrt{1+a^2-p^2}/2$ at $b=0$, with derivative $(1-a^2)/2$ at $p=a$. Writing the exact equality of the actual principal angles using the above norm corrections, this nonzero derivative first gives $p-a=O(\epsilon^2)$, and then yields the displayed coefficient $p_2$.

For the sign at the explicit shape, the waist length root gives $1/5<v<11/50$. The earlier lower endpoint proof applies at $v=1/5$. At $v=11/50$ use $u<0.98$, $B_1<1.24$, $A_1>3.33$, where $A_1=\sqrt{1+Cu^2}$, $B_1=\sqrt{1+Cv^2}$ and $C=5+4\sqrt2$. Then $u(B_1-a)<0.98(1.24-0.28)<0.22(3.33+1)<v(A_1+1)$ with the final strict inequality coming from the bound on $A_1$. The monotone length root thus lies in the claimed interval. In particular $0.975<u<0.98$, $0.707<c_1<0.71$, $2.414<c_2<2.415$. These rational bounds in the above formula give
$$
-aZF_1>-0.003,\quad avF_m>-0.004,\quad -uF_p>0.04,\quad (aZ+H)F_c>-0.025,
$$
so $12\Delta>0.008$. The analytical coefficient is approximately $p_2=-0.0044566710$. The original induced-geodesic shooting replay, evaluating the solved first-leg parameter, gives $(p-a)/\epsilon^2=-0.00445792,-0.00445698,-0.00445657$ at $\epsilon=0.04,0.02,0.01$, respectively.

### The fixed geometric split under actual-zero observation

Denote logarithmic reset durations by $a_c,b_c,d_c$ for the triple, $A_c,B_c$ for the matched pair, and put $S_c=a_c+b_c+d_c=A_c+B_c$. The positive calibration constant is $\kappa$ with duration $-\kappa\log\cos\theta$ (the geometric axis $K$ remains a vector). The expansion gives
$$
A_c-a_c=\kappa a p_2\epsilon^4+O(\epsilon^5),\qquad b_c\asymp\epsilon^6,
$$
so the actual first pair duration is shorter than the corresponding triple outer duration at sufficiently small positive $\epsilon$. Let $\beta=-2\kappa a p_2>0$. In the independently fair signed-reset preparation the actual pair's inner radius differs from the triple inner reference $t=S_c-2a_c$ by $\beta\epsilon^4+O(\epsilon^5)$. The signed clock laws are precisely the pair and triple of the high-zero crossover result, now with the radius fixed by geometry.

If $T\epsilon^2\to\infty$ and $T\epsilon^4\to\tau\in[0,\infty)$, then $Tb_c\to0$ and the actual pair radius has scaled offset $T(r-t)\to\beta\tau$ from the interior cluster. The same sinc-kernel computation therefore gives the exact fixed-split limit
$$
\boxed{\displaystyle\lim\mathcal E_T(\mu_2-\mu_3)=\frac{1-\operatorname{sinc}(\beta\tau)}4.}
$$
If $T\epsilon^4\to\infty$, the actual inner radius has scaled distance tending to infinity from every triple radius and from zero. The residual at the fixed common outer radius together with the three other triple radial masses has energy tending to $1/8$: its two intra-cluster terms cancel for every $Tb_c$, including unbounded $Tb_c$, and all inter-cluster terms vanish. The independent self energy of the actual pair's inner radius is $1/8$. Hence the fixed-split limit is $1/4$. The actual matched geometric split is thus resolved already at the fourth-order scale $T\asymp\epsilon^{-4}$, while the best unrestricted split can keep the middle-duration distortion small until the sixth-order scale $T\asymp\epsilon^{-6}$. These conclusions use the explicit continuous geometric equivalence and the independent signed-clock preparation with the RH actual-zero input.

## Uniform fourth-order drift and arbitrarily thin rolled matches {#ou-induced-shape-drift-and-thinner-matches}

`MODEL / ARGUED / CERT` The preceding fourth-order matched-split drift has a fixed strictly positive coefficient $\Delta$ on the entire horizontal-first waist branch $0<a<1-1/\sqrt2$. At two interior shape parameters the leading axial-skew coefficient vanishes. These zeros allow the middle normal arc to become arbitrarily thin while retaining positive arc length and exact geometrical equivalence with the two-leg route.

### Uniform sign of the clock displacement

Use the constants of the preceding drift calculation, and write $t=v/u=\tan\alpha$, $q=2c_2/c_1=4+2\sqrt2$. Direct substitution of $Z=u(a+t)$, $H=u(1-at)$ and $u^2=1/(1+t^2)$ into the formula for $\Delta$ gives
$$
\frac{24\Delta}{a c_1u^4}=Q(a,t),
$$
where
$$
\begin{aligned}
Q(a,t)={}&-(q+t^2+2)a^4-2t(q+t^2+2)a^3\\
&+((q+3)t^2-q+1)a^2+((q-1)t^2-q-3)ta\\
&+(q+2)t^2+1.
\end{aligned}
$$
For every allowed $a$, the simple length root has $1/5<t<1/2$. Indeed it satisfies $B-a=t(A+1)$ with $A=\sqrt{1+C/(1+t^2)}$, $B=\sqrt{1+Ct^2/(1+t^2)}$, $C=5+4\sqrt2$. At $t=1/5$, $B>1.18$ and $A<3.36$, so $B-a>.88>.872>t(A+1)$ because $a<.3$. The length-root function $u/(A+1)-v/(B-a)$ is strictly decreasing in $\alpha$ and strictly decreasing in $a$. At $a=0$ its root has $v<1/3$ by the earlier endpoint-skew calculation, giving $t<1/\sqrt8<1/2$ for all positive $a$.

Every coefficient of positive powers of $a$ in $Q$ is negative for $6<q<7$, $1/5\le t\le1/2$. Thus $Q(a,t)>Q(3/10,t)$. Also
$$
\partial_tQ(3/10,t)=\frac{(4500q-5310)t^2+(10900q+22619)t-1770q-5040}{5000}.
$$
Dropping the positive quadratic term and using $t\ge1/5$ gives $\partial_tQ(3/10,t)\ge.082q-.10324>0$. Therefore
$$
Q(a,t)>Q(3/10,1/5)=\frac{239961-30725q}{250000}>\frac{12443}{125000}.
$$
In particular
$$
\boxed{\displaystyle \Delta>\frac{a c_1u^4}{24}\frac{12443}{125000}>0.}
$$
The horizontal-first matching branch cannot eliminate the fourth-order split coefficient by varying a fixed shape within the allowed interval. Its coefficient $p_2=-2\Delta/(1-a^2)$ is strictly negative everywhere. This conclusion concerns the leading coefficient at each interior shape and also applies along a shape curve converging to any such shape.

### Two axial-coefficient zeros

Let $D_t=1+t^2$. The length-root relation explicitly parametrizes shape by
$$
a(t)=B-t(1+A),\qquad A=\sqrt{1+C/D_t},\quad B=\sqrt{1+Ct^2/D_t}.
$$
The signed leading axial-skew coefficient of the pair is, up to the orientation sign and nonzero geometric prefactors, $F_1-F_2$ from the endpoint-roll construction. That difference has the exact form
$$
F_1-F_2=\frac{c_1u}{2D_t}W(t),\qquad
W(t)=2a(t)^3D_t-(t-a(t))\bigl[q(a(t)+t)^2-1+2a(t)t+a(t)^2\bigr].
$$
The provided Arb replay verifies by outward-rounded 160-bit interval arithmetic on the 150 closed cells $[j/1000,(j+1)/1000]$, $200\le j<350$, that $a'(t)<-1.9$ and $W''(t)>19$. The endpoints $a(1/5)>1-1/\sqrt2$ and $a(7/20)<0$ enclose the whole allowed shape interval. For reproducibility, put $a_1=a'$, $a_2=a''$, $p=t-a$, $M=q(a+t)^2-1+2at+a^2$. The derivative formulas used in the replay are
$$
\begin{aligned}
A'&=-Ct/(D_t^2A),& B'&=Ct/(D_t^2B),\\
A''&=-C/(D_t^2A)+4Ct^2/(D_t^3A)+CtA'/(D_t^2A^2),\\
B''&=C/(D_t^2B)-4Ct^2/(D_t^3B)-CtB'/(D_t^2B^2),\\
a_1&=B'-1-A-tA',&a_2&=B''-2A'-tA'',\\
M'&=2q(a+t)(a_1+1)+2a_1t+2a+2aa_1,\\
M''&=2q((a_1+1)^2+(a+t)a_2)+2a_2t+4a_1+2a_1^2+2aa_2,\\
W''&=12aa_1^2D_t+6a^2a_2D_t+24a^2a_1t+4a^3+a_2M-2(1-a_1)M'-pM''.
\end{aligned}
$$
The same replay certifies opposite endpoint signs, first positive to negative and then negative to positive, on the following two rational intervals for $t$:
$$
\begin{aligned}
&(0.2441113377985499137548,\ 0.2441113377985499137549),\\
&(0.3109840817851992589415,\ 0.3109840817851992589416).
\end{aligned}
$$
Both brackets have their shape images strictly in the allowed interval. Strict convexity gives at most two zeros on the entire certified interval, and the two sign changes give exactly two. Each zero is simple, since the derivative of a strictly convex function with a negative value between two roots is strictly negative at the left root and strictly positive at the right root. The corresponding shape parameters are approximately $0.2087954914069716286$ and $0.0636974422724251969$. The leading signed axial-skew coefficient has a simple zero at each shape, because $a'(t)$ and the remaining geometric prefactors are nonzero.

### Prescribing an arbitrarily thin positive middle leg

The analytic implicit matching construction for rightness, principal angle and physical length extends in $a$ near either of these interior shapes. In the two routes whose forward joins are right in both metrics, the signed axial skews have the forms from the endpoint-roll theorem
$$
\chi_3=\epsilon^2 b\,\mathcal A(\epsilon,b,a),\qquad
\chi_2=\epsilon^4\mathcal B(\epsilon,b,a),
$$
where $\mathcal A(0,0,a)=a/(2\sqrt{1+a^2})>0$, and $\mathcal B(0,0,a)$ has the two simple shape zeros just proved. Choose one bearing orientation locally near either zero. The equation
$$
\mathcal B(\epsilon,\epsilon^2s,a)-s\mathcal A(\epsilon,\epsilon^2s,a)=0
$$
has nonzero shape derivative at $(\epsilon,s,a)=(0,0,a_*)$. The analytic implicit function theorem gives a shape $a=a(\epsilon,s)$ near $a_*$. For every sufficiently small positive $\epsilon,s$, the triple middle coefficient is exactly $b=\epsilon^2s>0$ and the signed axial skews coincide. The three earlier exact matching equations remain valid. Thus endpoints, physical length, reset clock and full endpoint-rolled transport all coincide between the two-leg and three-leg routes. The middle normal arc has length $\epsilon^3s$ and its physical waist arc has length $r\epsilon^3s$.

In particular setting $s=\epsilon^m$ for any integer $m\ge1$ gives an analytic shape curve with strictly positive middle arc of order $\epsilon^{m+3}$. The two-parameter construction also allows any sufficiently small positive choice $s(\epsilon)\to0$, including one that decays faster than all powers of $\epsilon$. The leading fourth-order clock drift persists with coefficient evaluated at $a_*$ since $b=o(\epsilon^2)$ and $a\to a_*$. This yields exact equivalence under the declared endpoint-rolled geometry at arbitrarily thin scales, together with a strictly nonvanishing leading drift for the independent signed-clock projection.

### The horizontal short leg at the end of the pair

The other order of the same leading leg lengths gives an additional local matching branch. Place the long displacement $ZK+HJ-U$ first and the short horizontal displacement $U=jJ+kE_2$ second. The two round angles remain constrained by the common normal product, using the short angle $\epsilon p$ near $\epsilon a$ as the free parameter. The leading rightness equation has the same transverse bearing derivative, the limiting trace has the same nonzero short-angle derivative, and the leading physical length function is unchanged by reversing these two displacements. The analytic three-variable implicit function theorem therefore gives exact physical length, normal reset and principal angle matching with both right joins as before.

The actual-minus-round skew norm correction at order four changes because the short horizontal segment now has midpoint latitude $v$. Its force coefficient is $F_l=-c_1a^2v$. The unit pair area axis is the negative of the preceding pair axis. Its projection against the long forward correction still vanishes, and the short and closing projections are $-c_1a^3vZ/12$ and $-aZF_c/12$. Consequently
$$
\Delta_l=\frac{-c_1a^3vZ+avF_m-uF_p+(H-aZ)F_c}{12},\qquad
\frac{24\Delta_l}{a c_1u^4}=Q_l(a,t),
$$
where
$$
\begin{aligned}
Q_l(a,t)={}&(q-t^2)a^4+2t(q-t^2)a^3+((q+1)t^2-q-1)a^2\\
&-t((3q+5)t^2+q+3)a-2qt^4+(q+4)t^2+1.
\end{aligned}
$$
The length root has the stronger bound $t<7/20$: at this endpoint and $a=0$, $B<1.48$ and $A>3.23$ give $B<t(A+1)$, and increasing $a$ lowers the root. On the rectangle $0\le a\le3/10$, $1/5\le t\le7/20$, $6\le q\le7$, the derivative of $Q_l$ in $a$ is strictly negative. The potentially positive terms $a(q-t^2)(4a^2+6ta)$ are dominated by $2a(q+1)(1-t^2)$ because $7(.36+.63)<14(1-.1225)$, and the remaining linear-in-$a$ coefficient in $Q_l$ is negative. Write $R(t)=Q_l(3/10,t)$. Then $R'''(t)=-3(16qt+9q/5+777/250)<0$, so $R'$ is concave. Its two endpoint values are $(450q+13657)/25000$ and $(277247-31350q)/200000$, both positive. Thus $R$ is increasing and
$$
Q_l(a,t)>R(1/5)=\frac{220211-24475q}{250000}>\frac{24443}{125000}.
$$
The short normal angle scale again drifts by $p-a=-2\Delta_l\epsilon^2/(1-a^2)+O(\epsilon^3)$, with strictly negative coefficient. The fourth-order signed-clock displacement follows exactly as for the horizontal-first branch.

The leading pair axial skew in the horizontal-last branch is proportional to $F_2-F_l$. Its numerator in the same parametrization, up to the positive factor $c_1u/(2D_t)$, is
$$
W_l(t)=2a(t)^2tD_t+(t-a(t))M(t).
$$
In terms of the derivative formulas above,
$$
W_l''=4(a_1^2+aa_2)tD_t+8aa_1(1+3t^2)+12a^2t-a_2M+2(1-a_1)M'+(t-a)M''.
$$
The same Arb replay verifies $-113<W_l''<-14$ on all 150 closed cells. It certifies endpoint signs negative to positive and positive to negative, respectively, on the brackets
$$
\begin{aligned}
&(0.22161391637928522863645,\ 0.22161391637928522863646),\\
&(0.31279942393580800274649,\ 0.31279942393580800274650).
\end{aligned}
$$
The strict concavity and sign changes prove exactly two simple roots, at shape parameters approximately $0.2624068395819612818574$ and $0.0600117312423470709000$. The two-parameter implicit construction prescribing $b=\epsilon^2s$ applies at both roots. Away from the roots a reflected bearing can instead choose the positive nonzero axial coefficient and give the original cubic-middle construction. Thus both placements of the shorter horizontal leg support exact rolled equivalence with arbitrarily thin positive middle arc under shape adjustment, and both retain strictly signed fourth-order clock drift throughout the declared shape interval.

## Exact geometric and nontrivial signed-clock equivalence on a singular shape branch {#ou-induced-singular-exact-clock-split}

`MODEL / ARGUED` The continuous induced-geodesic matching problem admits a branch with exact equality of the short normal angle of the pair and the first outer normal angle of the triple, as well as equality of their signed axial transport components. This yields identical endpoints, physical lengths, normal reset clocks, full endpoint-rolled transport and a nontrivial complete signed-clock law with suitably correlated native gates. All forward legs are strictly positive and their one or two successive joins are right for both metrics. The construction uses the same reflection waist and horizontal-first pair branch as the preceding matching theorems, with a shape tending to zero.

Let $\epsilon>0$, and write the triple angle scales $a=\epsilon A_*$, $b=\epsilon^2 B_*$ provisionally, with $A_*,B_*$ to be adjusted as functions of $\epsilon$. The three successive normal angles are thus $\epsilon a,\epsilon b,\epsilon$. Impose the pair short-angle scale $p=a$ exactly, so its short normal angle is $\epsilon a$ and its other angle $q$ satisfies $\cos q=\cos(\epsilon b)\cos\epsilon$. Use the earlier angular bearing coordinate for the intermediate pair vertex, and the same meridian axis $K=\cos\alpha V+\sin\alpha E_3$.

### Analytic extension through the vanishing shape

The bearing construction remains analytic when $p=a\to0$. Indeed the endpoint direction is the normalized chord after dividing its numerator and norm by $\epsilon$, with the divided norm tending to one at $a=b=0$. The short-leg unit direction $e$ has chord component $\sin(\epsilon a)\cos q/\sqrt{1-H_0^2}$, where $H_0$ is the common endpoint inner product. The divided expression extends analytically and tends to zero at $a=b=0$. The transverse bearing circle therefore admits an analytic chart through $e=\pm E_2$, as the limiting endpoint direction is $E_3$.

The short physical velocity is divisible analytically by $\epsilon a$, and the long velocity by $\epsilon$, by the inverse exponential construction at coincident endpoints. Divide the exact pair rightness equation by $r^2\epsilon^2 a$, with $r=D-1/2$, $D=1/\sqrt2$. Its limit at $a=b=\epsilon=0$ is $C(K\cdot e)(K\cdot E_3)$ where $C=5+4\sqrt2$. The normal rightness holds exactly, and the two metric inner products differ at the waist by this meridional term. At $e=\pm E_2$ the transverse bearing derivative is nonzero because both $\cos\alpha$ and $\sin\alpha$ are positive at the length root below. Hence solve the divided rightness equation analytically for the bearing as a function of $(\epsilon,a,b,\alpha)$ or, after substitution, $(\epsilon,A_*,B_*,\alpha)$.

For the length equation the difference of signed analytic forward lengths divided by $r\epsilon$ is analytic in $(\epsilon,a,b,\alpha)$ near the limiting bearing. The short legs use their signed analytic factors $\epsilon a$, $\epsilon b$, and the long legs use $\epsilon$; the leading length coefficients are positive in the constructed positive branch. At $a=b=0$ the two routes consist of the same long geodesic, so this divided difference vanishes identically there for every small $\epsilon,\alpha$. Thus it belongs to the analytic ideal generated by $a,b$. Upon substituting $a=\epsilon A_*$, $b=\epsilon^2B_*$ we may divide once further by $\epsilon$. The leading value of the resulting length equation is
$$
A_*\,\mathcal L(\alpha),\qquad \mathcal L(\alpha)=1-A_1+\frac{Cuv}{B_1},
\quad u=\cos\alpha,\ v=\sin\alpha,\ A_1=\sqrt{1+Cu^2},\ B_1=\sqrt{1+Cv^2}.
$$
This follows by differentiating the previous leading normalized length expression $1$-scale long leg and horizontal short leg at $a=b=0$ with $p=a$. Equivalently $\mathcal L=-Cu\,[u/(A_1+1)-v/B_1]$. The bracket has the simple root $\alpha_0\in(0,\pi/4)$ already established at $a=0$, with $v_0:=\sin\alpha_0<1/3$. The limiting length derivative in $\alpha$ is therefore nonzero for $A_*>0$.

### Exact trace and axial matching after rescaling

Use the analytic skew vector of the orthogonal closed transport in a common analytic frame. Write the round and physical skew vectors of route $j=2,3$ as
$$
\mathbf s_{j,R}=\epsilon^2\mathbf U_j,\qquad
\mathbf s_{j,P}=\epsilon^2\mathbf U_j+\epsilon^4\mathbf V_j.
$$
These functions are analytic also for $a=b=0$, by the previous geodesic comparison and connection estimate. Both $\mathbf U_j,\mathbf V_j$ vanish identically at $a=b=0$: each closed route there is a geodesic followed by its reverse. Consequently these functions belong to the ideal generated by $a,b$, and after substitution each has a factor $\epsilon$ with leading coefficient proportional to $A_*$. The pair functions are in fact divisible by $a$, since the pair collapses to one forward geodesic and its return at $a=0$ for every $b$.

Consider the squared norm gap of the skew vectors, physical pair minus triple. The round gap vanishes identically at $b=0,p=a$, since their round right-triangle legs are then identical. It is even in $b$ (reflection for the triple and the round leg formula for the pair), and is divisible by $\epsilon^4$. From the leading round area formula the quotient by $\epsilon^4b^2$ has limiting value $-1/4$ at $a=b=\epsilon=0$: the pair squared leading area is $a^2(1+b^2)/4$, whereas the triple's is $(a^2+a^2b^2+b^2)/4$. Thus the scaled round gap divided by $\epsilon^8$ tends to $-B_*^2/4$.

For the physical correction the cross term is $2\epsilon^6(\mathbf U_2\cdot\mathbf V_2-\mathbf U_3\cdot\mathbf V_3)$, and the remaining squared term is $\epsilon^8(|\mathbf V_2|^2-|\mathbf V_3|^2)$. On the fixed-shape horizontal branch at $b=0$, the former dot-product difference has leading coefficient $(a/2)\Delta(a)$, by the preceding area-variation norm computation. In taking the linear vanishing factors of $\mathbf U_j,\mathbf V_j$ at $a=b=0$ this uses only the limiting horizontal bearing $\pm E_2$ and $\alpha_0$. The analytic corrections from bearing variations do not change those linear factors, because the vectors vanish at $a=b=0$ for every bearing. By the uniform-sign polynomial in the preceding theorem,
$$
\delta_0:=\lim_{a\downarrow0}\frac{\Delta(a)}a
=\frac{c_1u_0^4}{24}\bigl((q_0+2)t_0^2+1\bigr)>0,
\qquad t_0=v_0/u_0,\quad q_0=2c_2/c_1.
$$
It follows that the full physical squared norm gap divided by $\epsilon^8$ extends analytically after substitution, with limiting value at the horizontal bearing and length root equal to
$$
A_*^2\delta_0-B_*^2/4.
$$
In particular no term from the fixed-shape norm remainder is lost at the vanishing shape, since the squared skew vectors and their differences have the analytic factors just proved.

For the signed axial skew, let $\chi_j$ be its projection onto the common endpoint chord direction. The round pair projection vanishes, and its physical correction is divisible by $\epsilon^4a$. The preceding horizontal-first coefficient, evaluated as $a\to0$ and choosing the appropriate reflected bearing, gives
$$
g_0=\lim_{a\downarrow0}\frac{\mathcal B(0,0,a)}a
=\frac{u_0v_0(c_1u_0^2-2c_2v_0^2)}{24}>0.
$$
The sign follows from $v_0<1/3$ and $2c_2/c_1<8$. Thus $\chi_2/\epsilon^5\to A_*g_0$. The round triple axial formula gives $\chi_{3,R}/\epsilon^5\to A_*B_*/2$. Its physical-versus-round correction is divisible by $\epsilon^4b$ by reflection at $b=0$, so is $O(\epsilon^6)$ after substitution. Hence the analytic divided axial equation, triple minus pair, has limiting value $A_*(B_*/2-g_0)$.

The limiting rightness and length equations have the simple bearing and $\alpha_0$ roots above. The remaining two limiting equations have the strictly positive solution
$$
\boxed{\displaystyle B_0=2g_0,\qquad A_0=\frac{g_0}{\sqrt{\delta_0}}.}
$$
At the solution their derivative in $(B_*,A_*)$ is nonsingular: the axial equation has $B_*$ derivative $A_0/2$ and zero $A_*$ derivative, and the squared norm equation has $A_*$ derivative $2A_0\delta_0$. The rightness and length equations at their leading roots have zero derivatives in the two scale amplitudes. After eliminating bearing and length, the resulting full Jacobian is nonsingular. The analytic implicit function theorem therefore gives $A_*(\epsilon),B_*(\epsilon)$ tending to $A_0,B_0$ and exact rightness, length, trace and axial equations for sufficiently small positive $\epsilon$.

Numerically $\alpha_0\approx0.33058092692749$, $\delta_0\approx0.04809927478899$, $g_0\approx0.00158473449335$, so $A_0\approx0.00722582179502$, $B_0\approx0.00316946898671$. These values are diagnostics of the analytic positive solution. The short outer normal angle is $\epsilon^2 A_*(\epsilon)$, the middle normal angle is $\epsilon^3 B_*(\epsilon)$, and the long normal angle is $\epsilon$. Equality of small positive skew norms gives equality of the principal angles, and equality of signed axial skew gives equality of the full registered Spin returns after suitable rotations of their mounting frames about the common endpoint chord. The common endpoint and normal product give identical reset clock, while physical length equality gives identical time and proper time at any common constant subluminal speed.

The provided shooting replay solves the four divided equations using the actual induced metric and Gauss transport. At $\epsilon=0.08$ it finds $A_*=0.00494483365$, $B_*=0.00219058721$, relative roll $87.9767469$ degrees. At $\epsilon=0.03$ it finds $A_*=0.00636574521$, $B_*=0.00280240291$, relative roll $89.2470294$ degrees. Both scale amplitudes stay positive and approach the analytic limits. The maximum absolute residual in the four divided equations is about $1.1\cdot10^{-13}$ across these two computations. The solver divides out additional short-leg factors when forming its numerical residual so that the zero-length degeneracy cannot satisfy the test.

### Relative observation roll and fixed-frame gap

Let $\beta_{\rm roll}(\epsilon)$ denote the least relative roll about the endpoint chord that aligns the two returns. In the bearing selected for positive axial matching,
$$
\boxed{\displaystyle
\beta_{\rm roll}(\epsilon)=\frac\pi2-\left(\frac{B_0}{A_0}-A_0t_0\right)\epsilon+O(\epsilon^2),\qquad
\|F_3-F_2\|_{\rm op}=\frac{A_0}{\sqrt2}\epsilon^3+O(\epsilon^4).}
$$
To see the first expansion, identify the round start tangent space with that at $N_1$ by transport along the first triple leg. In coordinates $(V,E_2,E_3)$ the common unit chord has expansion $n=E_3+aV+O(\epsilon^2)$. In fact its exact unnormalized components are $(\sin(\epsilon a)\cos(\epsilon b)\cos\epsilon,\cos\epsilon\sin(\epsilon b),\sin\epsilon)$. The short unit bearing $e$ satisfies $e\cdot n=\sin(\epsilon a)\cos q/\sqrt{1-H_0^2}=a+O(\epsilon^3)$. The positive matching orientation has $e\to E_2$.

The physical rightness implies $K\cdot e=O(\epsilon^2)$. In a waist chart the Christoffel arrays are $O(\epsilon)$, and on an individual chord of length $\ell$ the physical and round affine end velocities differ by $O(\epsilon\ell^2)$, by the bounded boundary-value acceleration estimate. Thus the corresponding unit tangents differ by $O(\epsilon\ell)\le O(\epsilon^2)$ even when the short leg has length of order $\epsilon^2$. At the pair join the scaled metric and meridian direction differ from their waist values by $O(\epsilon^2)$ in the transported frame. Exact round orthogonality therefore leaves $C(K\cdot e)(K\cdot E_3)=O(\epsilon^2)$, since the long tangent tends to $E_3$. With $K\cdot E_3\to v_0>0$ and the chord condition, one obtains
$$
e=E_2+aE_3-at_0V+O(\epsilon^2).
$$
The oriented round pair axis is parallel to $e\times n$, giving $\widehat n_2=V-aE_3+at_0E_2+O(\epsilon^2)$. For the triple, split the round return along the diagonal $N_1N_3$. The triangle with the first outer and long directions has axis $-E_2+O(\epsilon^2)$ and angle $\epsilon^2a/2(1+O(\epsilon^2))$. The triangle with middle and long directions has axis $V$ and angle $\epsilon^2b/2(1+O(\epsilon^2))$. Transporting to the common start frame and composing these small rotations gives $\widehat n_3=-E_2+(b/a)V+O(\epsilon^2)$. The physical-minus-round skew corrections are $O(\epsilon^4(a+b))=O(\epsilon^5)$ by the analytic factors above. Division by the positive common leading magnitude $\Theta(\epsilon^3)$ changes the axes only by $O(\epsilon^2)$. The common axial component of the actual unit axes is $O(\epsilon^2)$, so their transverse unit direction dot product is $b/a-at_0+O(\epsilon^2)$. This proves the roll formula. The linear coefficient is approximately $0.43615$ radians per unit $\epsilon$.

The common axis angle is $A_0\epsilon^3/2+O(\epsilon^4)$, giving positive Spin scalar $w$ and imaginary radius $\sigma=A_0\epsilon^3/4+O(\epsilon^4)$. For two rolls of that angle the operator gap is $2\sqrt{1-M^2}$ with $M=w^2+\sigma^2\widehat n_2\cdot\widehat n_3$. Their dot product tends to zero, giving the stated fixed-frame gap. More generally allowing each mounting a roll of magnitude at most $\delta$ leaves residual azimuth $\beta_\delta=\max(\beta_{\rm roll}(\epsilon)-2\delta,0)$. If the common axial unit component is $h$, the exact best operator gap is $2\sqrt{1-M_\delta^2}$ for $M_\delta=1-\sigma^2(1-h^2)(1-\cos\beta_\delta)$. Exact registered equivalence is possible when $\delta\ge\beta_{\rm roll}(\epsilon)/2$, tending to $\pi/4$ for each independently rolled observer.

### A common nontrivial native signed-clock law

For the logarithmic reset durations let the triple have $a_c,b_c,d_c$ and the pair $A_c,B_c$. Because the pair short normal angle is exactly the triple first outer angle and the normal overlap products agree, one has the exact relations
$$
A_c=a_c>0,\qquad B_c=b_c+d_c>0.
$$
In the native independently prepared sign gates, allow the first join of the triple and the join of the pair to have any common opposite-sign probability $\beta\in(0,1]$. Choose the second join of the triple aligned with probability one. These choices are realized by mixing the prescribed aligned and opposite native trigrams. With the common fair overall sign, both routes then have exactly the same nontrivial signed increment law
$$
(1-\beta)U_S+\beta U_{S-2a_c},\qquad S=a_c+b_c+d_c.
$$
Thus their complete signed-clock characteristic functions, all actual-zero readings under the RH input and all prime mean readouts determined by this law are identical. The equivalence holds for the continuous induced-geodesic family in the declared endpoint-roll observation quotient and the independently mounted correlated native sign preparation. It provides exact two-route agreement even with a strictly positive opposite-sign probability and a strictly positive middle leg.

## Physical-time prefix separation on the exact terminal-clock branch {#ou-induced-singular-prefix-clock}

`MODEL / ARGUED` The singular induced-geodesic branch has identical terminal endpoint, physical duration, proper time, reset clock and registered rolled transport, and admits a common nontrivial correlated signed-clock law. An observer resolving the clock during the traversal at a common physical elapsed fraction has a different exact scale of discrimination. Use the common constant speed and define the partial reset at each point of a leg by $-\kappa\log$ of the normal overlap with that leg's starting point. Accumulate all completed leg resets. In the singular construction let $A_0,B_0$ denote its limiting short and middle angle amplitudes, $\alpha_0$ its limiting waist angle, $r=1/\sqrt2-1/2$ and $C=5+4\sqrt2$. Put $A_1=\sqrt{1+C\cos^2\alpha_0}$ and $B_1=\sqrt{1+C\sin^2\alpha_0}$.

The two short normal angles are exactly equal, of order $\epsilon^2A_0$. The physical length of the pair's short leg is $rA_0\epsilon^2+O(\epsilon^3)$, because its leading direction is horizontal. The triple's first leg is instead $rA_0A_1\epsilon^2+O(\epsilon^3)$, and its middle has length $O(\epsilon^3)$. The common total length $L$ satisfies $L=rB_1\epsilon+O(\epsilon^2)$. Define $P_2$ to be the elapsed arclength at the pair's long-leg start and $P_3$ the elapsed arclength at the triple's long-leg start. Then
$$
P_2=rA_0\epsilon^2+O(\epsilon^3),\qquad P_3=rA_0A_1\epsilon^2+O(\epsilon^3).
$$

Let $C_i(f)$ be the positive prefix reset accumulation on route $i$ at its physical arclength $fL$, $0\le f\le1$. The uniform profile is
$$
\boxed{\displaystyle C_2(f)-C_3(f)=P_*\epsilon^3 f(1-f)+O(\epsilon^4),\qquad P_*=\frac{\kappa A_0(A_1-1)}{B_1}>0.}
$$
For proof, when both routes are on their long legs the fractions along those legs are $\lambda_i=(fL-P_i)/(L-P_i)$. Their difference is $(1-f)A_0(A_1-1)\epsilon/B_1+O(\epsilon^2)$, uniformly. The triple long normal angle is $\epsilon$ and the pair long normal angle is $\epsilon+O(\epsilon^5)$ by the exact common overlap product. In the waist chart the induced and round geodesic affine positions and velocities differ by $O(\epsilon^3)$ over each long interval, by the boundary-value estimate with Christoffel arrays $O(\epsilon)$ and velocity $O(\epsilon)$. Thus the partial angle from the long-leg start at fraction $\lambda_i$ is $\lambda_i\epsilon+O(\epsilon^3)$, uniformly including the endpoints. Its partial reset is $\kappa\epsilon^2\lambda_i^2/2+O(\epsilon^4)$. Both completed short resets are identical and the triple middle reset is $O(\epsilon^6)$. Subtracting gives the displayed profile. At elapsed fractions before both long legs are active, $f=O(\epsilon)$ and all prefix resets are $O(\epsilon^4)$, so the same expansion remains uniform. Equality at $f=1$ holds exactly by the terminal construction. Consequently
$$
\max_{0\le f\le1}|C_2(f)-C_3(f)|=P_*\epsilon^3/4+O(\epsilon^4).
$$
Numerically $P_*/\kappa\approx0.0111369905574$.

There is also a finer profile at the two short-leg transition times. At physical arclength $s=rA_0\epsilon^2\tau$, uniformly on bounded $\tau\ge0$, the accumulations divided by $\kappa A_0^2\epsilon^4/2$ tend respectively to
$$
\min(\tau,1)^2+\frac{(\tau-1)_+^2}{B_1^2},\qquad
\min(\tau/A_1,1)^2+\frac{(\tau-A_1)_+^2}{B_1^2}.
$$
The first terms follow from the constant leading short-leg metric factors, and the second from the leading long-leg factor $B_1$. The middle physical leg occupies width $O(\epsilon)$ in this scaled time and contributes $O(\epsilon^2)$ in the normalized reset, so does not affect the uniform profile. In the common nontrivial sign preparation let $U$ be the short-leg sign and $V$ the common sign of the remaining legs. The corresponding signed micro profiles multiply the first term by $U$ and the second by $V$. On the common long-leg domain the signed prefix difference is exactly $V(C_2-C_3)$, since the completed short reset amounts are identical. Hence the signed prefix difference has the same macro absolute maximum to leading order, independently of the allowed short-leg mismatch probability.

### Actual-zero phase resolution at a common elapsed fraction

Give both routes the same signed zero ordinate and the same coupled leg signs. Let the observation be the mean real difference-phase deficit $D_T(f)=1-\mathbb E \cos(\gamma[C^{\rm signed}_2(f)-C^{\rm signed}_3(f)])$ over positive actual zero ordinates $\gamma\le T$ with multiplicity and over the common sign preparation. On the long-leg domain the sign drops out of the cosine, and the lag is the positive-clock difference above. Under the actual-zero kernel approximation, for $T\to\infty$ and $T\epsilon^3\to\tau_0\in[0,\infty)$,
$$
\boxed{\displaystyle \lim\max_f D_T(f)=1-\min_{0\le x\le P_*\tau_0/4}\operatorname{sinc}x.}
$$
Indeed the macro profile is uniform in $f$, the micro lags are $O(\epsilon^4)$, and the scaled macro lag traverses the interval from zero to $P_*\tau_0/4$. The uniform counting-kernel estimate $K_T(t)=\operatorname{sinc}(Tt)+O(1/\log T+|t|+1/T)$ follows by integration by parts from Riemann–von Mangoldt for bounded small $|t|$. If $T\epsilon^3\to0$, the relative sharp law is
$$
\max_f D_T(f)\sim \frac{(TP_*\epsilon^3/4)^2}{6},
$$
by the uniform cosine Taylor expansion and the count-normalized second ordinate moment $\sim T^2/3$. The macro lag reaches its leading maximum at $f=1/2$, whereas early micro lags are negligible on this scale. For fixed finite nonempty zero lists the same formula holds with $T^2/3$ replaced by their actual mean $\gamma^2$.

If $T\epsilon^3\to\infty$, the optimal deficit tends to $1+m$ where $m=-\min_{x\ge0}\operatorname{sinc}x$. The uniform kernel approximation bounds every comparison, including the early signed micro cases, by $1+m+o(1)$. On the interval from the midpoint to the terminal fraction the long-leg positive-clock difference is continuous, reaches a positive value of order $\epsilon^3$, and ends at zero. Some fraction therefore gives the lag $x_*/T$, with $x_*$ a global negative minimizer of sinc. This attains the matching lower bound. At the terminal fraction the exact coupled phase deficit is zero for every $T$. The cubic prefix resolution thus provides an additional physical-time observable even for the exact terminal signed-clock equivalence class.

### Exact reset-time reparametrization and its physical distortion

Each $C_i$ is strictly increasing on the traversal. For a positive short induced leg of round angular length $\ell$, use round normal coordinates $x(t)$ at its start, with affine parameter $0\le t\le1$ and endpoint log vector $E$ of length $\ell$. The induced Christoffel arrays in this chart are $O(\epsilon)$ since their difference from the round arrays vanishes at the waist chart center and the entire route lies at distance $O(\epsilon)$ from it. With velocity $O(\ell)$ this gives affine acceleration $O(\epsilon\ell^2)$. The common boundary values imply $x'(t)=E+O(\epsilon\ell^2)$ and $x(t)=tE+O(t\epsilon\ell^2)$. In particular $(|x(t)|^2)'=2t\ell^2(1+O(\epsilon\ell))>0$ when $t>0$. Hence normal angle and positive partial resets are strictly increasing on every leg, including legs of the two shrinking short scales.

There is a unique increasing homeomorphism $h_f=C_3^{-1}\circ C_2$ of $[0,1]$ aligning the full positive accumulations. With common signs $U$ on the short legs and $V$ on the remaining legs the signed process is the function $U\min(C_i(f),a_c)+V(C_i(f)-a_c)_+$ of the positive clock value, where $a_c$ is the common short reset. Thus the two signed processes coincide pointwise under this same homeomorphism, and so do their phase processes for any common signed ordinate. The physical time distortion satisfies
$$
\boxed{\displaystyle \sup_f|h_f(f)-f|=\frac{A_0(A_1-1)}{B_1}\epsilon+O(\epsilon^2).}
$$
For a fixed elapsed fraction $f>0$ the more precise expansion is $h_f(f)-f=A_0(A_1-1)(1-f)\epsilon/B_1+O(\epsilon^2)$. To see the uniform assertion on the long-leg domain, the coordinate estimates just used give relative prefix resets $\kappa\ell^2\lambda^2/2\,(1+O(\epsilon^2))$ even for $\lambda$ close to zero. If the inverse map identifies two long-leg points, the exact completed resets give $|\lambda_3-\lambda_2|=O(\epsilon^2)$ by the squared fraction identity and $b_c=O(\epsilon^6)$, taking square roots for fractions near zero. Their arclength difference is
$$
s_3-s_2=(P_3-P_2)(1-\lambda_2)+O(\epsilon^3).
$$
Before the pair short reset is complete, the exact common short angle implies equal short-leg fractions up to relative $O(\epsilon^2)$, so the maximum difference there is at most $rA_0(A_1-1)\epsilon^2+O(\epsilon^3)$. In the interval of clock values corresponding to the triple middle leg, both routes progress by at most $O(\epsilon^3)$ physical arclength beyond their short-leg endpoints, by the small reset budget and the relative angle estimates. Hence the same upper bound holds throughout. At the common short reset value the arclength difference equals the two short physical length difference, attaining the leading constant. Dividing by the common length proves the boxed formula. In the short-time scale $s_2=rA_0\epsilon^2\tau$, the inverse profile is $s_3/(rA_0\epsilon^2)\to A_1\tau$ for $0\le\tau\le1$, and tends to $\tau+A_1-1$ for $\tau\ge1$ on bounded $\tau$ ranges, by the uniform micro clock profiles and their strictly increasing limiting inverses. Thus the entire signed clock process admits an exact common reset-time parameter, whose distortion of the shared physical-time parameter has a quantified strictly positive leading coefficient.

## Spatial separation and endpoint rotation of the exact reset-time paths {#ou-induced-singular-spatial-registration}

`MODEL / ARGUED` The exact reset-time homeomorphism $h_f=C_3^{-1}\circ C_2$ of the singular induced-geodesic matching branch identifies the full coupled signed-clock processes. Write $N_i(f)$ for the normal at physical elapsed fraction $f$ of route $i$. At common reset value, the sharp fixed-coordinate separation of normals and induced-body points is
$$
\boxed{\displaystyle
\sup_f|N_2(f)-N_3(h_f(f))|=\sqrt2 A_0\epsilon^2+O(\epsilon^3),\quad
\sup_f d_g(N_2(f),N_3(h_f(f)))=r A_0\sqrt{1+A_1^2}\,\epsilon^2+O(\epsilon^3).}
$$
Here $d_g$ is the distance of the body metric pulled back to the Gauss-normal coordinates, $A_1=\sqrt{1+C\cos^2\alpha_0}$, and $C,r$ have the earlier waist definitions.

In the waist tangent chart the respective short directions tend to $E_2$ and $V$. At common short-clock value $c\le a_c$ the equal partial angles give normal-coordinate difference $A_0\epsilon^2\sqrt{c/a_c}(E_2-V)+O(\epsilon^3)$, uniformly. At clock values between short completion and triple middle completion each route advances by at most $O(\epsilon^3)$ normal arclength from its short endpoint, so this envelope is one to the required leading order. After both long legs start, their matched affine fractions differ by $O(\epsilon^2)$ by the inverse-clock estimate. Their normal paths interpolate the two long-leg starting normals and the common finish up to $O(\epsilon^3)$ intrinsic corrections. Thus the difference is $A_0\epsilon^2(1-\lambda_2)(E_2-V)+O(\epsilon^3)$, where $\lambda_2$ is the pair's long-leg fraction. This proves the uniform first maximum, attained to leading order at short completion. The body distance at the same order is the norm in the waist metric $r^2(I+C K\otimes K)$. As $K\cdot(E_2-V)=-\cos\alpha_0$, its leading magnitude is $r A_0\sqrt{2+C\cos^2\alpha_0}=r A_0\sqrt{1+A_1^2}$ times $\epsilon^2$.

These leading maxima persist after taking the infimum over endpoint-fixing local isometries of the induced body metric. To identify the isometries, in the warped metric $D^2d\lambda^2+f(\lambda)^2g_{S^2}$, $D=1/\sqrt2$, $f(\lambda)=D\cos\lambda-1/2$, the radial and horizontal sectional curvatures are $K_r=\cos\lambda/(Df)$ and $K_h=\cos^2\lambda/f^2$. Near the waist $K_h>K_r$, so the intrinsic Ricci tensor picks out the meridional eigenline. The ratio $K_h/K_r=D\cos\lambda/f$ determines $|\lambda|$ uniquely near the waist. A local isometry thus preserves this meridian field and takes $\lambda$ to either $\lambda$ or $-\lambda$ with constant sign on a connected waist chart, by smoothness. Fixing the two endpoints away from the waist forces the positive sign. Its angular map is independent of latitude because the meridian field is preserved, and is a restriction of an orthogonal map of the unit angular sphere. The two fixed endpoint angular projections span a plane tending to $\operatorname{span}(N_1,J)$, so this orthogonal map is the identity or reflection fixing that plane. The reflection sends the limiting $E_2$ direction to $-E_2$ and preserves $V$ to leading order. Applying it to the start-relative displacements (the start is fixed) yields the same leading norms. In particular a body isometry cannot remove the spatial distinction. Already the distances from the common start at the common short-clock completion differ by $rA_0(A_1-1)\epsilon^2+O(\epsilon^3)>0$.

### A normal-sphere rotation fixing both endpoints

Let $R_\epsilon$ be the proper orthogonal map fixing the two common normal endpoints $P_0,P_3$ and sending the pair join $Q$ to the first triple vertex $N_1$. This exists uniquely as a plane rotation in $\operatorname{span}(P_0,P_3)^\perp$ because $Q,N_1$ lie on the same nontrivial affine circle of the unit sphere with equal specified endpoint overlaps. In the limiting basis it fixes $N_1,E_3$ and maps $E_2$ to $V$, $V$ to $-E_2$. Under this normal-coordinate observation rotation there is the sharper exact asymptotic
$$
\boxed{\displaystyle\sup_f|R_\epsilon N_2(f)-N_3(h_f(f))|=\sqrt2 B_0\epsilon^3+o(\epsilon^3).}
$$
This is a normal-sphere rotation, and its action on the metric is constrained by the meridional rigidity just proved.

During the first short reset segment the round paths coincide exactly after $R_\epsilon$ and angle registration. The intrinsic deviations of a leg of length $O(\epsilon^2)$ from its round arc are $O(\epsilon^5)$ by the Christoffel boundary estimate, so their registered difference is $o(\epsilon^3)$. During the triple middle reset, write $z$ for its partial round angle divided by $B_0\epsilon^3$, with $z$ asymptotically in $[0,1]$. The pair has entered its long leg from the mapped short endpoint $N_1$. Its equal reset progress has the same partial angle from $N_1$. These two directions tend to $E_3$ and $E_2$, so the difference divided by $\epsilon^3$ is $B_0z(E_3-E_2)+o(1)$. In particular it reaches $\sqrt2 B_0$ in norm at the middle completion.

Consider the two long legs at matched clock, and denote their current partial normal angles by $\theta_2,\theta_3$ and the whole middle angle by $\ell_b=\epsilon^3B_0+O(\epsilon^4)$. Equality of resets gives $\cos\theta_2=\cos\ell_b\cos\theta_3$ exactly. Thus $0\le\theta_2-\theta_3\le\ell_b$, and when $\lambda=\theta_3/\epsilon$ stays positive the difference is $O(\epsilon^5/\lambda)$. The registered round interpolation points are
$$
\cos\theta_2 N_1+\sin\theta_2\frac{\cos\epsilon\sin\ell_b E_2+\sin\epsilon E_3}{\sin q},\qquad
\cos\theta_3 P_2+\sin\theta_3 E_3,
$$
where $\cos q=\cos\ell_b\cos\epsilon$. Their $N_1$ components cancel exactly. Uniformly their $E_2$ difference is $-B_0(1-\lambda)\epsilon^3+o(\epsilon^3)$, while their $E_3$ difference is $\theta_2-\theta_3+o(\epsilon^3)$.

The leading physical-minus-round position variation of each long leg in waist coordinates is $\epsilon^3 z(\lambda)$ before removal of the tangent component, where the common leading endpoints are $0,E_3$ and the equation from the earlier Christoffel difference gives
$$
z(\lambda)=\frac{\lambda^3-\lambda}{6}\,v_0(c_1u_0^2K+2c_2v_0u_0J).
$$
For comparison at current reset angle the component along $E_3$ is removed to leading order by the equal-angle reparametrization. This does not change the transverse part; in the difference of the two corrections the tangent component also cancels since the limiting rotation fixes $E_3$. The $V$ component of $z$ is $2B_0(\lambda^3-\lambda)$ by the exact $B_0=2g_0$ coefficient from the singular branch. Its rotation by the limiting map sends $V$ to $-E_2$. Therefore the actual registered macro difference divided by $\epsilon^3$, at any long-leg fraction tending to $\lambda>0$, is
$$
B_0(1-\lambda)\bigl[2\lambda(1+\lambda)(V+E_2)-E_2\bigr].
$$
This norm is strictly below $\sqrt2 B_0$: the $V$ coefficient divided by $B_0$ is $2\lambda(1-\lambda^2)\le4/(3\sqrt3)<1$, while the $E_2$ coefficient lies in $[-1,1]$. For sequences with $\lambda\to0$ the intrinsic variation just calculated tends to zero after scaling. The preceding exact-angle bound then gives limiting norm at most $\sqrt2 B_0$. More specifically if $\theta_3/(B_0\epsilon^3)\to x\ge0$, the scaled difference is $B_0[(\sqrt{1+x^2}-x)E_3-E_2]+o(1)$. This follows from the exact cosine relation and the small-angle expansion, and its norm is largest at $x=0$. The bounds on all subsequences, the early-segment estimates and the attained middle-end value prove the second boxed maximum. They quantify how endpoint registration removes the quadratic normal displacement and leaves a cubic trajectory discrepancy even at exact common reset time.

### Optimal endpoint-fixed normal rotation over the entire trajectory

Allow the proper endpoint-fixing normal rotation itself to vary, without requiring exact alignment of the two short-leg endpoints. The sharp whole-trajectory minimax is
$$
\boxed{\displaystyle\inf_R\sup_f|RN_2(f)-N_3(h_f(f))|\sim B_0\sqrt{1+y_*^2}\,\epsilon^3,}
$$
where $y_*\in(0,1)$ is uniquely characterized below and $\sqrt{1+y_*^2}\approx1.0248869727211846$.

Write $R$ as $R_\epsilon$ followed by a rotation in the two-dimensional plane $W=\operatorname{span}(P_0,P_3)^\perp$. The projection of $N_1$ onto $W$ has norm $A_0\epsilon^2(1+o(1))$ and limiting direction $V$. Choose the positive plane generator sending this direction toward $E_2$. A further angle $\chi(B_0/A_0)\epsilon$ produces an offset $\chi B_0\epsilon^3E_2+o(\epsilon^3)$ at the short-clock completion. Along the short round leg this offset has leading factor the short angle fraction, and along the long round leg factor $1-\lambda$, by the exact spherical interpolation coefficients between an unchanged endpoint and the rotated join. The intrinsic corrections change under this additional rotation by $o(\epsilon^3)$. During the triple middle interval the leading scaled difference becomes $B_0[(\chi-z)E_2+zE_3]$, whose maximal norm on $0\le z\le1$ is at an endpoint. Immediately after the middle completion the boundary-layer profile of the preceding calculation becomes $B_0[(\chi-1)E_2+(\sqrt{1+x^2}-x)E_3]$, whose norm is largest at $x=0$. For the long macro profile write $k(\lambda)=2\lambda(1+\lambda)$. The limiting maximal norm divided by $B_0$ is therefore
$$
L(\chi)=\max\left\{|\chi|,\sqrt{1+(\chi-1)^2},\sup_{0\le\lambda\le1}(1-\lambda)\sqrt{k(\lambda)^2+(k(\lambda)+\chi-1)^2}\right\}.
$$
Every competitive endpoint rotation must have additional angle $O(\epsilon)$ modulo $2\pi$: evaluation at the short-clock completion gives chord displacement exactly $2|\Pi_WN_1||\sin(\theta/2)|$ under additional angle $\theta$. Since the baseline rotation already gives discrepancy $O(\epsilon^3)$ and $|\Pi_WN_1|\asymp\epsilon^2$, this forces the claimed angle scale. Taking subsequences of its scaled coefficient gives the lower bound by $L(\chi)$, while the profiles and uniform boundary-layer bounds above establish the matching upper bound for each fixed $\chi$.

Set $y=1-\chi$. Define
$$
P(\lambda,y)=(1-\lambda)^2[k(\lambda)^2+(k(\lambda)-y)^2]-(1+y^2).
$$
For $\lambda\in(0,1)$ and $y\ge0$ its derivative in $y$ is strictly negative. At $y=0$ the maximum over $\lambda$ is $32/27-1>0$, and at $y=1$ it is strictly negative by the preceding macro bound. Both endpoint $\lambda$ values are negative for all $y\ge0$. Continuity and strict decrease whenever the maximum is nonnegative give a unique $y_*$ with $\max_\lambda P(\lambda,y_*)=0$. At $\chi=1-y_*$ the short-end value is below the middle-end value $\sqrt{1+y_*^2}$ and the macro supremum equals it. For $y>y_*$ the middle value is larger. For every $y<y_*$, choose a maximizing fraction $\lambda_*$ at equality. At that fraction $k(\lambda_*)>y_*$, since otherwise the macro square would be at most $y_*^2$ (the factor $(1-\lambda_*)^2$ and $k^2+(k-y_*)^2\le y_*^2$ for $0\le k\le y_*$). Decreasing $y$ strictly increases the macro value there. Thus the unique global minimum of $L$ is achieved at $\chi_*=1-y_*$. This proves the optimality in the boxed formula.

The supplied rational-bisection and Arb replay certifies $0.22448453588965578<y_*<0.22448453588965579$. For each bracket endpoint, differentiation gives
$$
P_\lambda=2(\lambda-1)\bigl(24\lambda^4+24\lambda^3-8(1+y)\lambda^2-(2y+8)\lambda+y^2+2y\bigr).
$$
The quartic has two positive roots by its signs at $0,1/4,1$ and Descartes' rule of signs. Its larger root in $(1/4,1)$ gives the unique interior maximum. The replay brackets that root by 125 exact rational bisection steps and evaluates $P$ with outward-rounded 160-bit arithmetic. The two maximum signs are respectively positive and negative, proving the claimed bracket and the corresponding normalized minimax enclosure. Numerically $\chi_*\approx0.7755154641103442$ and the macro maximizing fraction is $\lambda_*\approx0.592331714226458$. This additional small normal rotation balances the middle-end discrepancy with the primary long-leg discrepancy.

An independent numerical replay of the induced-geodesic paths integrates each solved affine velocity and inverts the local reset clocks before measuring the spatial differences. At $\epsilon=0.08,0.03$ the sampled maxima divided by $\epsilon^2$ for the fixed coordinates are approximately $0.00699352,0.00900282$. The maxima divided by $\epsilon^3$ for the short-end-aligning rotation are $0.00309788,0.00396229$, and for the asymptotically optimal additional rotation they are $0.00230688,0.00290107$. These approach the analytic coefficients $0.0102188552$, $0.0044823060$, and $0.0032483475$ respectively. The finite-scale computations check the improvement under the additional rotation and use the common reset values to sample all three transition regimes.

### Observation rotations allowed to vary with reset time

If the endpoint-fixing normal rotation may be chosen independently at every common reset time, the remaining maximal pointwise orbit distance is
$$
\boxed{\displaystyle\sup_f\inf_R|RN_2(f)-N_3(h_f(f))|=B_0\epsilon^3+o(\epsilon^3).}
$$
Let $\Pi$ and $\Pi_W$ be the orthogonal projections onto the endpoint plane $\operatorname{span}(P_0,P_3)$ and its complement. For any two normal points $X,Y$ the squared distance minimized over proper endpoint-fixed rotations is exactly
$$
|\Pi(X-Y)|^2+(|\Pi_W X|-|\Pi_W Y|)^2,
$$
because the proper two-dimensional rotations in $W$ can align the directions of their transverse projections, including zero projected vectors by continuity. It suffices to apply this formula after the baseline rotation $R_\epsilon$.

During the first short segment the baseline discrepancy is already $o(\epsilon^3)$. During the middle-angle parameter interval $0\le z\le1$, both transverse projections have leading vector $A_0\epsilon^2V$, while the difference divided by $\epsilon^3$ tends to $B_0z(E_3-E_2)$. The difference of the transverse norms is thus $o(\epsilon^3)$ because its first-order component along $V$ vanishes, and the parallel projection tends after scaling to $B_0zE_3$. This gives the lower equality at $z=1$. At every macro long-leg fraction tending to $\lambda\in(0,1)$ the transverse projections have leading vector $A_0\epsilon^2(1-\lambda)V$ by the round interpolation and the intrinsic correction estimates. The parallel projection of the baseline difference is $o(\epsilon^3)$, and its transverse norm difference divided by $\epsilon^3$ has magnitude $2B_0\lambda(1-\lambda^2)\le4B_0/(3\sqrt3)<B_0$. At $\lambda\to1$ the total baseline difference is itself $o(\epsilon^3)$, so no division by a vanishing transverse projection is needed. At $\lambda\to0$ the transverse projections again have leading vector $A_0\epsilon^2V$, and the baseline difference has only $E_2,E_3$ components to order $\epsilon^3$. The former can be removed to leading order by rotation and the latter is at most $B_0\epsilon^3+o(\epsilon^3)$ by the exact-angle bound. These subsequence estimates give a uniform upper bound equal to the attained middle-end lower coefficient. The remaining cubic information is therefore invariant under even point-dependent endpoint-fixed normal rotations.

## Sharp spatial registration with a bounded reset-clock lag {#ou-induced-singular-spatial-clock-pareto}

`MODEL / ARGUED / CERT` Allow the endpoint-fixed proper normal-sphere rotation and increasing traversal reparametrization to vary jointly in the singular branch. Let the two positive prefix resets be $C_i$ with their common terminal value, and let $b_c$ be the exact triple middle reset, of order $\epsilon^6$. For $\rho\ge0$ require the increasing homeomorphism $h:[0,1]\to[0,1]$ to satisfy
$$
\sup_f|C_2(f)-C_3(h(f))|\le\rho b_c.
$$
For each fixed $\rho$ the exact optimal normal-trajectory discrepancy has the asymptotic
$$
\boxed{\displaystyle\inf_{R,h}\sup_f|RN_2(f)-N_3(h(f))|\sim B_0\epsilon^3\min_{\chi\in\mathbb R} L_\rho(\chi),}
$$
where $R$ ranges over the proper endpoint-fixing rotations, $k(\lambda)=2\lambda(1+\lambda)$, and
$$
L_\rho(\chi)=\max\left\{|\chi|,\sqrt{(\chi-1)^2+(1-\rho)_+},\sup_{0\le\lambda\le1}(1-\lambda)\sqrt{k(\lambda)^2+(k(\lambda)+\chi-1)^2}\right\}.
$$
The scalar parameter $\chi$ is the additional endpoint rotation in units $(B_0/A_0)\epsilon$ beyond the short-join-aligning rotation of the preceding theorem.

For the lower bound consider the triple's short-clock completion. Under any admissible registration the pair clock is within $\rho b_c$ of the common short reset $a_c$. If its corresponding point is on the short leg, the fractional short-angle deficit is $O(b_c/a_c)=O(\epsilon^2)$, giving a position perturbation $O(\epsilon^4)$. If it is on the long leg, its angle from the pair join is $O(\epsilon^3)$ with limiting direction $E_3$. Thus any rotation yielding spatial discrepancy $O(\epsilon^3)$ must have additional angle $O(\epsilon)$, by the nonzero transverse projection of the short join of order $\epsilon^2$. Passing to a bounded scaled subsequence of that angle, the $E_2$ component of the residual at triple short completion is $\chi B_0\epsilon^3+o(\epsilon^3)$, giving the first lower term.

At triple middle completion its clock is $a_c+b_c$. If $\rho<1$, the pair long partial reset is at least $(1-\rho)b_c$, and the corresponding partial normal angle is at least $B_0\sqrt{1-\rho}\epsilon^3+o(\epsilon^3)$. Its $E_2$ difference from the triple middle end is $(\chi-1)B_0\epsilon^3+o(\epsilon^3)$. If $\rho\ge1$ a pair point still on the short leg may be displaced by only $O(\epsilon^4)$ along it, giving the same transverse lower bound; the normal-coordinate long component is then unconstrained to leading order. These statements give the second term of $L_\rho$. At a fixed positive triple long angular fraction $\lambda$, the reset lag $O(b_c)$ changes the pair's corresponding angle by $O(\epsilon^5)$ compared with the exact reset-time registration, by differentiating the normal reset with respect to a long angle of order $\epsilon$. Thus the long macro difference from the preceding spatial theorem, including the additional rotation offset, is unchanged at order $\epsilon^3$, giving the last lower term.

For the upper bound it is convenient to map the triple's reset value $c$ to the pair's corresponding reset value $P(c)$. Write $A=a_c$, $B=b_c$, and $C_{\rm tot}$ for the common total reset. Choose $q_\epsilon\in[0,\min(\rho,1)]$ with $q_\epsilon<1$ and $q_\epsilon\to\min(\rho,1)$, taking $q_\epsilon=\rho$ if $\rho<1$. Set
$$
P(c)=\begin{cases}
c,&0\le c\le A,\\
A+(1-q_\epsilon)(c-A),& A\le c\le A+B,\\
c-q_\epsilon B\dfrac{C_{\rm tot}-c}{C_{\rm tot}-A-B},& A+B\le c\le C_{\rm tot}.
\end{cases}
$$
This continuous strictly increasing map fixes both clock endpoints and has lag at most $\rho B$. Composing with the strictly increasing positive prefix-clock homeomorphisms gives an admissible physical registration. During the first short leg the leading offset is $\chi$ times its angle fraction. During the triple middle leg with partial angle fraction $z$ in $[0,1]$, the pair's progress in angle units $B_0\epsilon^3$ tends to $\sqrt{(1-\rho)_+}z$. The scaled difference is therefore $(\chi-z)E_2+\sqrt{(1-\rho)_+}zE_3$ in units $B_0\epsilon^3$, with convex squared norm and maximum at an endpoint. After middle completion the reset difference between the two long partial values is $B[1-q_\epsilon+q_\epsilon t]$, where $t=(c-A-B)/(C_{\rm tot}-A-B)$. In the long-leg boundary layer $\lambda\to0$ one has $t\to0$ and the corresponding angular difference is at most $B_0\sqrt{(1-\rho)_+}\epsilon^3+o(\epsilon^3)$. For fixed $\lambda>0$ it is $O(\epsilon^5)$ and the macro profile is unchanged. These estimates on all subsequences yield the matching upper bound $L_\rho(\chi)$ for the chosen rotation, and prove the formula.

### The optimal rotation as a function of lag allowance

Put $c_\rho=(1-\rho)_+$ and $y=1-\chi$. Write
$$
F_y(\lambda)^2=(1-\lambda)^2[k(\lambda)^2+(k(\lambda)-y)^2],\qquad
Q(\lambda,y)=F_y(\lambda)^2-y^2.
$$
For each $c_\rho\in[0,1]$ the optimal $y=y_\rho>0$ is determined by $\max_\lambda Q(\lambda,y_\rho)=c_\rho$, with the smallest such $y$ used when $c_\rho=0$. At that value there is an interior maximizing fraction. Consequently
$$
\boxed{\displaystyle \min_\chi L_\rho(\chi)=\sqrt{c_\rho+y_\rho^2},\qquad \chi_\rho=1-y_\rho.}
$$
For $\lambda\in(0,1)$, $\partial_yQ<0$ on $y\ge0$, as in the exact-clock theorem. The endpoint values of $Q$ are $0$ and $-y^2$. At $y=0$ the interior maximum is $32/27>1$. The supplied replay below certifies that at the first vanishing interior maximum the threshold $y_0$ lies strictly between $0.87630420832763431$ and $0.87630420832763433$, with an interior maximizing fraction; strict monotonicity gives the stated characterization for each $c_\rho>0$ and for the minimal vanishing threshold at zero. All these thresholds lie in $(0,1)$. At the threshold the first term $|1-y|$ is dominated by the middle term: at $\lambda=1/2$ one has $F_y(1/2)^2=9/8-3y/4+y^2/4$, which exceeds $(1-y)^2$ for $0\le y\le1$. Moreover at a touching interior fraction $\lambda_*$ one must have $k(\lambda_*)>y_\rho$, since otherwise $F_{y_\rho}(\lambda_*)^2<y_\rho^2$ (including the case $c_\rho=0$). Decreasing $y$ below the threshold strictly increases the macro value at that fraction, while increasing $y$ increases the middle bound. This proves the unique scalar optimum.

For $\rho=0$ the value agrees with the earlier exact-clock minimum $1.0248869727211846$. For every $\rho\ge1$ it is the smaller coefficient $y_0\approx0.87630420832763432$, with $\chi\approx0.12369579167236568$ and touching macro fraction $\lambda_*\approx0.62134131168385964$. The rational and Arb replay for the previous spatial theorem now verifies both endpoints of this second threshold. The upper interior critical point is isolated by Descartes' rule from the same quartic derivative as in the exact-clock problem, and the 125-step rational bisection and outward interval evaluation certify opposite signs of its $Q$ values at the two stated rational bounds. The endpoints of the $\lambda$ interval have values $0,-y^2$, so a negative interior maximum suffices for the upper threshold. No clock lag beyond one middle reset is required to attain this optimal spatial coefficient.

### Arbitrary increasing time registration

The coefficient $y_0$ also equals the exact limiting pure spatial Fréchet discrepancy when no positive-clock lag constraint is imposed. The upper bound follows from $\rho=1$. For a lower bound consider any competitive registration with arbitrary increasing homeomorphism and spatial error $O(\epsilon^3)$. At the triple's first intermediate normal $N_1$, the corresponding pair point must either lie on the short leg with angle fraction $1-O(\epsilon)$, or on the long leg with fraction $O(\epsilon^2)$. Indeed projection onto the fixed endpoint plane shows that a long displacement beyond the join has a strictly positive $E_3$ component of that long-angle scale, whereas the transverse projection of the short path scales by its short spherical interpolation fraction. Its leading $W$ component must match the target of size $A_0\epsilon^2$. These same considerations at triple middle completion hold because that point differs from $N_1$ by $O(\epsilon^3)$. Thus a competitive rotation necessarily has the same additional angle scale $O(\epsilon)$, and the $E_2$ lower values at the two observations are $|\chi|B_0\epsilon^3$ and $|\chi-1|B_0\epsilon^3$ to leading order. Any shift of the corresponding short fraction affects the leading difference only along $V$, and any shift in the initial long progress only along $E_3$. At a fixed macro triple fraction $\lambda\in(0,1)$, projection onto the fixed chord direction forces the corresponding pair long fraction to differ by $O(\epsilon^2)$. This fraction perturbation contributes only along $E_3$ at order $\epsilon^3$, since that is the limiting long direction and the transverse interpolation derivative is $O(\epsilon^2)$. Thus the earlier macro transverse lower value remains $F_{1-\chi}(\lambda)B_0\epsilon^3$. Taking the three lower bounds yields the same $L_1$ and therefore its optimum. Even arbitrary increasing time registration and a globally fitted endpoint rotation leave a strictly positive cubic spatial discrepancy.

### Point-dependent normal rotation and lag allowance

Allow now the observation rotation to depend on the comparison time, so the error functional for a given increasing registration is $\sup_f\inf_R|RN_2(f)-N_3(h(f))|$. Under the same positive reset lag constraint $\rho b_c$, its optimal value is
$$
\boxed{\displaystyle B_0\epsilon^3\max\left\{\sqrt{(1-\rho)_+},\frac4{3\sqrt3}\right\}+o(\epsilon^3).}
$$
Use the exact pointwise orbit formula of the preceding spatial theorem, namely the squared endpoint-plane projection difference plus the squared difference of transverse projection norms. The same piecewise linear reset map $P$ used above gives early short discrepancy $o(\epsilon^3)$, and at middle angle fraction $z$ its baseline rotated difference is $B_0\epsilon^3[-zE_2+\sqrt{(1-\rho)_+}zE_3]+o(\epsilon^3)$. Both transverse projection norms have leading vector $A_0\epsilon^2V$, so their norm difference is $o(\epsilon^3)$ while the endpoint-plane difference is exactly the leading $E_3$ component. At a long-leg fraction tending to $\lambda\in(0,1)$, the clock shift affects only the smaller-order longitudinal component, and the baseline spatial difference is the preceding macro profile. The transverse projections there have leading vector $A_0\epsilon^2(1-\lambda)V$, so the transverse norm difference is $2B_0\lambda(1-\lambda^2)\epsilon^3+o(\epsilon^3)$. Its maximal coefficient is $4B_0/(3\sqrt3)$ at $\lambda=1/\sqrt3$. In the long-start boundary layer the transverse norm difference is again smaller order and the endpoint-plane gap is at most $B_0\sqrt{(1-\rho)_+}\epsilon^3+o(\epsilon^3)$ by the same exact-angle estimate. At $\lambda\to1$ the entire baseline discrepancy is smaller order. These estimates give the boxed upper bound. The middle completion for $\rho<1$ supplies its first lower term through the invariant endpoint-plane projection, and the fixed macro fraction $1/\sqrt3$ supplies its second lower term through the invariant transverse norm.

With no clock-lag constraint at all but still increasing time registration, the optimal pointwise rotation error remains $(4/(3\sqrt3))B_0\epsilon^3+o(\epsilon^3)$. Indeed for a competitive registration with error $O(\epsilon^3)$, at the fixed triple macro fraction $1/\sqrt3$ the endpoint-plane projection forces the pair long fraction within $O(\epsilon^2)$ of the exact-clock matched fraction, because its chord-coordinate derivative is $\epsilon+O(\epsilon^2)$. The transverse projection derivative is $O(\epsilon^2)$ by the interpolation and intrinsic estimates, so this fraction change alters its norm only by $O(\epsilon^4)$. Hence the macro invariant lower bound persists under arbitrary registration, and the preceding upper construction attains it. In fact it is already attained for any $\rho\ge11/27$, since $1-\rho\le16/27$. This identifies a smaller critical clock budget when observations permit a separate endpoint-fixed normal rotation at each time.

## Simultaneous spatial, reset-clock and terminal-transport registration {#ou-induced-singular-joint-registration}

`MODEL / ARGUED` In the singular induced-geodesic branch the endpoint-fixed rotation that matches the complete terminal transport also determines a specific spatial registration. Retain the positive reset-lag allowance $\rho b_c$ from the preceding theorem. Let $F_2,F_3$ be the two actual closed tangent transports in the shared start frame, and let $R$ be the common endpoint-fixed proper normal rotation, restricted to that tangent frame when acting on $F_2$. For $\tau\ge0$ impose the additional terminal error budget
$$
 \|RF_2 R^{-1}-F_3\|_{\rm op}\le \tau\frac{B_0}{2}\epsilon^4.
$$
Then the infimum of the entire normal-trajectory error over this rotation and increasing time registration is
$$
\boxed{\displaystyle B_0\epsilon^3 L_\rho\bigl(1-\min(\tau,y_\rho)\bigr)+o(\epsilon^3).}
$$
Here $L_\rho$ and its optimal parameter $y_\rho$ are those of the previous spatial-clock minimax. In particular exact terminal transport equality gives the simple coefficient
$$
\boxed{\displaystyle \frac{4\sqrt2}{3\sqrt3}B_0\epsilon^3+o(\epsilon^3),}
$$
independent of any fixed finite $\rho\ge0$. A positive spatial gap persists even with exact terminal transport registration and arbitrary increasing time registration.

To prove the new constraint, let $R_0$ exactly align the pair short join to the first triple vertex. As it fixes the common endpoint direction $n$ and is proper, it sends the oriented round pair axis $e\times n$ to the cross product of the triple short bearing with $n$. In the limiting oriented $(V,E_2,E_3)$ frame this transverse direction is $-E_2+O(\epsilon^2)$. The three-leg transverse axis is $-E_2+(b/a)V+O(\epsilon^2)$ by the preceding round-fan and intrinsic-correction computation. The physical axes differ from their round counterparts by $O(\epsilon^2)$, after dividing the skew correction by the common positive $\Theta(\epsilon^3)$ magnitude. The common axial components equal exactly by the matching equations. A positive additional roll sending $V$ toward $E_2$ sends $-E_2$ toward $V$, so the unique exact transport-aligning roll relative to $R_0$ is
$$
 \theta_H=\frac{B_0}{A_0}\epsilon+O(\epsilon^2).
$$
Modulo a full turn, the exact registration is therefore the spatial rotation parameter $\chi_H=1+O(\epsilon)$.

For a rotation parameter $\chi$ of bounded size, its additional angle beyond $R_0$ is $\theta=\chi(B_0/A_0)\epsilon$. The two rolls have the same positive Spin scalar, imaginary radius $\sigma=A_0\epsilon^3/4+O(\epsilon^4)$, and axial unit-axis component $h=O(\epsilon^2)$. The exact operator gap for residual angle $\delta=\theta-\theta_H$ is
$$
 2\sqrt{1-[1-\sigma^2(1-h^2)(1-\cos\delta)]^2}.
$$
By expansion this is $(B_0/2)\epsilon^4|\chi-1|+o(\epsilon^4)$, uniformly as an absolute error for bounded $\chi$. Every trajectory-competitive rotation has bounded $\chi$ by the earlier short-join estimate, so any limiting parameter must satisfy $|\chi-1|\le\tau$.

Write $y=1-\chi$ and $c_\rho=(1-\rho)_+$. The limit cost is the maximum of $|1-y|$, $\sqrt{c_\rho+y^2}$ and the long-leg profile maximum $\max_\lambda F_y(\lambda)$. For $y<0$ all three quantities decrease as $y$ increases to zero. For $0\le y<y_\rho$ the long-leg maximum dominates the middle value by the defining scalar threshold. Its maximizer has $k(\lambda)>y$ since for $k(\lambda)\le y$ the profile is at most $y$. Comparing at a maximizing fraction for a larger $y\le y_\rho$ proves strict decrease of the profile maximum until $y_\rho$. The short value also decreases there. Above $y_\rho$ the strictly increasing middle value exceeds the unconstrained minimum. Thus the optimum on $[-\tau,\tau]$ is $y=\min(\tau,y_\rho)$.

For a positive error budget the rotation angle can be chosen with an arbitrarily small limiting slack if the optimum is on the boundary, and the earlier piecewise reset reparametrization attains the spatial upper bound. At $\tau=0$ use the exact $R_H$, which has $\chi_H\to1$. The same uniform profiles give the upper cost. Finally $L_\rho(1)$ has short value one, middle value $\sqrt{c_\rho}\le1$ and macro maximum $\sqrt2\max_\lambda 2\lambda(1-\lambda^2)=4\sqrt2/(3\sqrt3)>1$. The arbitrary-time comparison in the preceding theorem preserves the macro lower bound as well. This establishes the three-way registration constraint with the same observer rotation used for both spatial and terminal transport readouts.

The direct induced-geodesic shooting replay at $\epsilon=0.08,0.03$ gives $\chi_H=1.01018559,1.00367891$. Its trajectory supremum sampled at the exact reset registration, divided by $B_0\epsilon^3$, is $0.76887571,0.97036496$, approaching the predicted coefficient $1.08866211$. The measured terminal operator residual after the same rotation is below $8\cdot10^{-16}$ at both scales. These are floating-point checks of the analytic asymptotic and exact observation relation.

### Uniform prefix-holonomy registration under the same observer roll {#ou-induced-singular-prefix-holonomy}

Retain the singular branch, the reset-lag allowance $\rho b_c$, and the endpoint-fixed normal rotation $R$ with scaled additional angle $\chi(B_0/A_0)\epsilon$ beyond the short-join-aligning rotation $R_0$. At any pair of registered times close each actual forward prefix by the unique short induced geodesic from its current endpoint back to the common start. Let $H_2,H_3$ be these two actual based tangent rotations. If the triple is on its long leg, write $\lambda$ for the partial normal angle divided by its whole long angle $\epsilon$. Set $\lambda=0$ before the long leg. For bounded $\chi$ and fixed finite $\rho$, uniformly along the entire registered route,
$$
\boxed{\displaystyle \|RH_2R^{-1}-H_3\|_{\rm op}
 =\frac{B_0}{2}\epsilon^4\lambda\,|\chi-1|+O(\epsilon^5).}
$$
In particular the exact terminal registration has $\chi_H=1+O(\epsilon)$ and gives a uniform $O(\epsilon^5)$ error for all prefix rotations under the same single endpoint-fixed observer rotation, including unequal physical elapsed times allowed by the reset registration.

To prove the bound, compare each prefix closed loop with the short round fan through the same actual prefix endpoint and preceding marked normals. The geodesic boundary and radial connection estimates yield a Spin difference analytic in $(\epsilon,a,b,\alpha)$, the bearing, and the affine parameter of the current segment, divisible by $\epsilon^4$. At $a=b=0$ every long-prefix loop is a segment followed by its reverse, both physically and in the corresponding round fan. The coefficient after division thus vanishes identically on $a=b=0$ for every prefix parameter. It belongs to the analytic ideal $(a,b)$ uniformly on the compact affine parameter interval. The singular scaling $a=O(\epsilon), b=O(\epsilon^2)$ improves this difference to $O(\epsilon^5)$. Short and middle prefixes obey the same estimate, or directly the stronger small-area estimate because their forward legs all have normal angles $O(\epsilon^2)$.

For the round computation let $u_i$ denote a marked vertex's spatial tangent projection at the common start. A short fan triangle from the start through $u_i,u_j$ has Spin imaginary numerator $u_i\times u_j$ and denominator $4+O(\epsilon^2)$. Every preceding marked vertex of the two long-leg prefixes has $u_i=O(\epsilon^2)$, while the current vertex is $O(\epsilon)$. Hence its imaginary part is $(u_i\times u_j)/4+O(\epsilon^5)$. Products of the small triangle lifts contribute only higher order cross terms. At matched reset within the allowed lag, the two long partial angles differ by $O(\epsilon^3)$ uniformly. This follows from the bounded nonzero derivative of $s\mapsto-\log\cos\sqrt{s}$ near zero, since the difference of their squared partial angles is $O(b_c)=O(\epsilon^6)$. In the comparison after $R_0$ the two current vertices therefore differ by $O(\epsilon^3)$, including the induced-geodesic deviations from their round interpolation. Their contribution when crossed with the aligned first marked projection, of order $\epsilon^2$, differs by only $O(\epsilon^5)$.

The triple has the additional fan triangle from its start through the first and middle vertices. Its imaginary part is $O(\epsilon^5)$ since the first projection is $O(\epsilon^2)$ and their difference is $O(\epsilon^3)$. In the last fan triangle, the triple preceding projection is $u_2=u_1+B_0\epsilon^3 E_2+O(\epsilon^4)$, while the registered pair preceding projection is exactly $u_1$. Their common leading current projection is $\lambda\epsilon E_3+O(\epsilon^2)$. The resulting triple-minus-pair Spin imaginary difference is $B_0\lambda\epsilon^4 V/4+O(\epsilon^5)$. The registered pair's leading imaginary vector is $-A_0\lambda\epsilon^3 E_2/4+O(\epsilon^4)$. Its additional roll sends $-E_2$ toward $V$ and adds $\chi B_0\lambda\epsilon^4 V/4+O(\epsilon^5)$. Thus the pair-minus-triple imaginary difference in the common frame is $(\chi-1)B_0\lambda\epsilon^4 V/4+O(\epsilon^5)$.

If either prefix remains on an early segment while the other is already on its long segment, the latter's progress from its join is at most $O(\epsilon^3)$ by the same lag inequality. Both loop imaginary vectors have order $O(\epsilon^5)$ there and $\lambda=O(\epsilon^2)$, so the uniform expansion extends through the boundary layer. The positive-scalar lifts have imaginary vectors $O(\epsilon^3)$ everywhere. Their scalar difference is bounded by $O(\epsilon^3)$ times the imaginary difference. For two nearby unit Spin lifts with Euclidean difference $d$, the corresponding rotation operator difference is $2d\sqrt{1-d^2/4}$. This proves the boxed result at every prefix, with a uniform absolute remainder even when $\chi=1$. For fixed positive normalized transport budget the leading spatial-clock-terminal minimax is unchanged if it is instead imposed on the supremum of prefix-transport differences, since the coefficient is maximal at the terminal fraction $\lambda=1$. At zero prefix budget the fifth-order remainder still needs to vanish exactly, which is a separate condition.

At $\epsilon=0.08,0.03$, direct induced-geodesic shooting at ten positive long-angle fractions gives a maximum absolute deviation of the baseline-rotation profile from $\lambda$ of $0.30837236,0.11572799$, in units $(B_0/2)\epsilon^4$. Using the exact terminal-aligning rotation, the maximum sampled prefix discrepancy in the same units is $0.00470645,0.00224276$. The terminal registration and the analytic prefix cancellation are thereby checked by the actual induced transport equations.

### Fifth-order obstruction to complete prefix equivalence {#ou-induced-singular-prefix-fifth}

The uniform fifth-order upper bound after exact terminal registration is sharp in order. In fact, under a fixed reset-lag allowance $\rho b_c$, the supremum of the prefix operator discrepancy for any endpoint-fixed observer rotation is at least
$$
 \frac{A_0B_0}{2}\epsilon^5\sqrt{1+(1-\rho)_+}+o(\epsilon^5).
$$
The bound also holds when the observer rotation may vary from prefix to prefix. With arbitrary increasing time registration the lower bound is still $(A_0B_0/2)\epsilon^5+o(\epsilon^5)$. Consequently the optimal prefix discrepancy is $\Theta(\epsilon^5)$ on this branch, even though exact terminal equivalence is possible.

Compare the prefixes at completion of the triple's middle leg. Its first and middle normal angles are $A_0\epsilon^2+O(\epsilon^3)$ and $B_0\epsilon^3+O(\epsilon^4)$. The two normal short arcs are right. Their closed round triangular Spin imaginary vector is therefore $(A_0B_0/4)\epsilon^5 E_3+O(\epsilon^6)$ in the oriented limiting tangent frame, with the orientation of the middle-leg direction chosen positive. Both actual short legs and the induced return remain in an $O(\epsilon^2)$ neighborhood of the waist. Their deviations from the corresponding round arcs have order at most $O(\epsilon^6)$ by the boundary estimate for the Christoffel difference. The resulting connection integral difference is $O(\epsilon^8)$, since in radial gauge the position and connection along the short loop have order $\epsilon^2$. The actual triangular skew vector thus has signed axial component along the common full-route endpoint unit direction $n=E_3+O(\epsilon)$ equal to $(A_0B_0/2)\epsilon^5+O(\epsilon^6)$, and its transverse component is $O(\epsilon^6)$.

Under the permitted reset lag, the pair at the corresponding time either lies on its first leg, whose prefix and return give the identity, or is on its long leg at partial angle $\theta=O(\epsilon^3)$. The latter closed triangle has leading skew vector of magnitude $(A_0\epsilon^2\theta)/2$ along the cross product of its short bearing with $E_3$. Its axial component along $n$ is $o(\epsilon^5)$ uniformly. For $\rho<1$ its long partial reset is at least $(1-\rho)b_c$, hence $\theta\ge B_0\sqrt{1-\rho}\epsilon^3+o(\epsilon^3)$. Any proper endpoint-fixed rotation preserves the axial component and the transverse magnitude. Taking the difference of the two skew vectors gives the asserted orthogonal sum of the axial and transverse lower bounds. The operator norm of the difference of the rotation matrices dominates the magnitude of that skew-vector difference, because taking the antisymmetric part is a contraction in operator norm.

At this particular middle-completion observation the bound is attained to leading order. The piecewise reset map used earlier has pair long partial reset asymptotic to $(1-\rho)_+b_c$ there, and can approach zero when $\rho\ge1$. The full rotations are identity plus their skew matrices to order $O(\epsilon^{10})$ at this early event. Consequently their operator discrepancy has exactly the stated leading coefficient there. Other fractions may give a larger fifth-order coefficient in the full supremum.

For arbitrary time registration, it suffices to consider competitive families with prefix error $O(\epsilon^5)$, which exist from the exact terminal roll and exact-reset registration. If the pair is on its long leg at the triple middle-completion event, its prefix skew norm is uniformly $(A_0\epsilon^2\theta/2)(1+O(\epsilon))$ for $0<\theta\le q$. To justify uniformity down to the start of the leg, let $t$ be its affine progress, with $\theta\asymp t\epsilon$. The analytic physical-minus-round prefix correction divided by $\epsilon^4$ vanishes when the first-leg scale $a$ is zero, or when $t=0$, giving a factor $at$ and a bound $O(t\epsilon^5)$. The actual current point differs from its round same-parameter position by $O(t\epsilon^3)$ by the boundary estimate and its first-derivative version, so the round fan imaginary numerator changes by $O(t\epsilon^5)$. The leading triangle cross product magnitude is $\sin(\epsilon a)\sin\theta$, with a relative $O(\epsilon^2)$ correction from the long tangent; its normalization factor is $4+O(\epsilon^2)$. This establishes the uniform leading norm. At the middle-completion event the triple rotation has norm distance from identity $O(\epsilon^5)$, so any competitive pair also does, forcing $\theta=O(\epsilon^3)$. The axial lower bound then applies as before, regardless of how the time registration was chosen. The fifth-order upper bound already established with the exact terminal roll proves the sharp order and prohibits exact prefix equality for sufficiently small positive $\epsilon$ on this branch.

In the same direct shooting replay, at $\epsilon=0.03$ and lag allowances $\rho=0,1/2,1$, the middle-event operator discrepancies divided by $(A_0B_0/2)\epsilon^5$ are $1.10384702,0.95605235,0.78081609$. They approach the respective asymptotic constants $\sqrt2,\sqrt{3/2},1$. The finite-scale branch amplitudes are still below their limiting values, consistently across these three readings.

### A local intrinsic criterion for complete prefix equivalence {#ou-induced-prefix-corner-rigidity}

`ARGUED` Let $p$ lie in a smooth oriented Riemannian three-manifold with invertible curvature operator on $\bigwedge^2T_pM$. Use a sufficiently small strongly convex normal ball about $p$. For a piecewise regular path $\gamma$ starting at $p$, define $H_\gamma(t)\in SO(T_pM)$ by parallel transport along its forward prefix and then along the unique radial geodesic back from $\gamma(t)$ to $p$. At a junction $q\ne p$, let $v_-,v_+$ denote the one-sided nonzero tangent velocities and let $v_r$ be the radial arrival direction from $p$. If $v_r,v_-,v_+$ are linearly independent, the image of $H_\gamma$ has two noncollinear one-sided tangent lines at this event. The condition is exact and is preserved by every increasing continuous bijection of the traversal intervals and every fixed conjugation by an orthogonal observer map at $p$.

To establish this, use normal coordinates $x\in T_pM$ and the orthonormal frame obtained by radial parallel transport from $p$. Write $A$ for its matrix connection one-form and $F=dA+A\wedge A$ for the curvature. The radial frame obeys $x^j A_j(x)=0$. Contracting $F_{ji}$ with $x^j$ and differentiating along the ray yields
$$
 \frac{d}{dt}(t A_i(tx))=t x^jF_{ji}(tx),\qquad A_i(x)=\int_0^1 t x^jF_{ji}(tx)\,dt.
$$
Consequently $A_x(v)=\tfrac12 R_p(x,v)+O(|x|^2|v|)$ in the fixed tangent frame, with the sign of $R$ following the connection convention. Invertibility of the curvature operator gives a constant $c>0$ with $\|R_p(x,v)\|\ge c|x||v|$ for $v\perp x$. Shrinking the ball makes the remainder smaller than half this bound for every nonzero $x$ and perpendicular $v$. The exact radial identity then gives
$$
 \ker A_x=\mathbb R x\qquad (0<|x|<r_0).
$$
This calculation uses the curvature of the actual Riemannian metric and its radial geodesics.

In the radial frame the closed-prefix transport is exactly the forward transport matrix, hence $H'=-A_x(x')H$ on each smooth leg. The coordinate differential maps the radial direction at $q$ to the line through $x$, and maps $v_-,v_+$ to their coordinate velocities. Their two images in the quotient by the radial line are linearly independent by hypothesis. Since $A_x$ is injective on this quotient, the two one-sided derivatives of $H$ are nonzero and noncollinear. Equivalently, the normalized one-sided secants in matrix space approach two different tangent lines. This last property uses the order of points along the two sides and survives every increasing homeomorphism, irrespective of its differentiability. Fixed conjugation acts as an invertible linear isometry on matrices and preserves the property.

It follows that a two-leg positive right-join geodesic route from $p$ cannot have the same entire closed-prefix transport as any route with such a noncoplanar interior junction in the ball. The two-leg route has identically identity closed-prefix transport on its first leg. Its second leg is smooth and regular in the transport matrix space. In fact if that leg passed through $p$, or became radial at a point different from $p$, geodesic uniqueness would put the leg on a radial geodesic through $p$. At its first join it would then be parallel to the first leg, contradicting the right join. The kernel identity shows that its derivative of $H$ is nonzero throughout the second leg. At the first join the preceding profile is constant, and throughout the second leg there is only one tangent line. Neither possibility admits the two-sided noncoplanar event of the other route.

For the induced waist body used in the preceding constructions, the actual metric has the form $D^2d\lambda^2+f(\lambda)^2g_{S^2}$ with $D=1/\sqrt2$ and $f(\lambda)=D\cos\lambda-1/2$. Put the meridional arclength coordinate equal to $D\lambda$. In an orthonormal radial and angular frame, the two meridian sectional curvatures and the angular sectional curvature are respectively
$$
 K_m=-\frac{f''}{D^2f}=\frac{\cos\lambda}{Df},\qquad K_h=\frac{1-(f'/D)^2}{f^2}=\frac{\cos^2\lambda}{f^2}.
$$
The warped-product curvature operator is diagonal on the corresponding three coordinate two-planes, so both expressions give a positive lower bound near the waist. The normal-coordinate shrinking argument can therefore be applied uniformly in a fixed smaller waist neighborhood. On the singular three-leg family the normal displacement from the initial point to the middle completion is $A_0\epsilon^2 V+O(\epsilon^3)$, while the incoming middle and outgoing long normal tangents tend in direction to $E_2,E_3$. The induced-geodesic boundary and first-derivative estimates of the preceding construction preserve these directional limits after applying the invertible local inverse-Gauss differential. The radial direction from the initial point tends to the inverse-Gauss image of $V$. The three limiting vectors are linearly independent. For sufficiently small positive $\epsilon$ the junction thus satisfies the exact intrinsic criterion. This proves impossibility of complete prefix equivalence by a single observer registration on that branch and on any other sufficiently small route with a noncoplanar internal junction, even when terminal transport and total length agree.

#### Reconstructing a marked trajectory from radial distance and prefix transport {#ou-induced-prefix-radial-reconstruction}

The same local kernel identity gives a sufficient reconstruction condition without restricting the forward curve to geodesic segments. Suppose two curves in the punctured normal ball are locally absolutely continuous, have the same radial distance history $r(t)>0$ and the same based transports $H(t)$ in a common radial frame. Suppose their radial directions agree at one time in the connected comparison interval. Write $x(t)=r(t)u(t)$ with $|u|=1$, set $B(r,u)=A_{ru}$ as a map from $T_pM$ into its skew matrices, and use fixed Euclidean inner products there. The positive definite operator $B^*B+uu^{\mathsf T}$ is invertible because $\ker B=\mathbb R u$. Its smooth left inverse on the transverse subspace is
$$
 L(r,u)=(B^*B+uu^{\mathsf T})^{-1}B^*.
$$
The radial identity kills the derivative $r'u$, so the forward transport equation yields, almost everywhere,
$$
 u'=-r^{-1}L(r,u)(H'H^{-1}).
$$
On any compact positive-radius interval the coefficient is smooth in $u$, with integrable local Lipschitz bound proportional to $\|H'\|$ since $r$ has a positive minimum there. Uniqueness for this nonautonomous differential equation with absolutely continuous solutions holds forward and backward from the common direction. Exhausting the connected interval proves equality of the entire marked curves. If the histories are compared by a base-fixing local Riemannian isometry, its differential conjugates the radial transports and carries the angular direction by naturality, so the same argument gives equivalence by that isometry. The reconstruction requires registration of the radial direction at positive radius and a common metric, with an isometric observer registration when the frames differ.

#### Obstruction for all sufficiently small normal-reset-matched right routes {#ou-induced-prefix-normal-reset-obstruction}

The noncoplanarity hypothesis follows uniformly from a common normal reset in the dual normal and induced-geodesic model, without a lower bound on the ratios of the three leg lengths. Suppose the two-leg and three-leg marked routes have common signed initial and final normals, and all normal-sphere joins are right. Suppose all normal angles are positive and acute, and the reset $-\sum\log\cos\theta$ is common. Write the three-leg normals as
$$
 N_0=\cos a\,N_1-\sin a\,T,\quad
 N_2=\cos b\,N_1+\sin b\,V,\quad
 N_3=\cos c\,N_2+\sin c\,W,
$$
where $T$ is the first arrival tangent, $V$ the middle departure tangent, and $W$ the last departure tangent at $N_2$. The right joins give $T\perp V$ and $W\perp(-\sin b\,N_1+\cos b\,V)$. Since $W\perp N_2$, it is perpendicular to both $N_1$ and $V$. The shared endpoint overlap of the two-leg route equals the product of its two leg cosines by the spherical right-angle identity. The common reset makes this product $\cos a\cos b\cos c$. The [round endpoint residual identity](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-two-local-right-turn-clock) in this notation gives
$$
 N_0\cdot N_3=\cos a\cos b\cos c-\sin a\sin c\,(T\cdot W).
$$
Since $a,c>0$, the equal overlaps force $T\cdot W=0$. Thus $(N_1,T,V,W)$ is an orthonormal frame of the ambient four-space. In particular the normal triple cannot reduce to a planar right route.

Let $\Phi$ be the smooth local inverse Gauss map of the regular waist band and write $Q_i=\Phi(N_i)$. The actual legs are short induced geodesics between these physical vertices. At $Q_2$, using the oriented Riemannian volume determinant, form the three vectors
$$
 X=\log_{Q_2}Q_0,\qquad Y=b^{-1}\log_{Q_2}Q_1,\qquad Z=c^{-1}\log_{Q_2}Q_3.
$$
The logarithm map for the actual metric is smooth near the diagonal. The vector $Y$ extends smoothly to $b=0$ because its numerator vanishes identically there, and similarly $Z$ extends to $c=0$. At $a=0$ we have $Q_0=Q_1$, so $\det(X,Y,Z)=0$, including the smooth boundary extensions. Smooth division in $a$ gives $\det(X,Y,Z)=aD(a,b,c,N_1,T,V,W)$. At $a=b=c=0$ the numerator has $X=0$, and its $a$ derivative is
$$
 D(0,0,0,N_1,T,V,W)=\det(-d\Phi(T),-d\Phi(V),d\Phi(W))\ne0.
$$
The inverse Gauss differential is invertible and this determinant has magnitude uniformly bounded away from zero on the orthonormal frame bundle over a compact waist band contained in the regular neighborhood. The logarithm maps and the smooth divisions above have continuous derivatives uniformly on this compact set. Hence there is a single positive upper bound on $a,b,c$ under which the determinant is nonzero whenever all three angles are positive. The directions of $-X,-Y,Z$ are the actual radial arrival, middle arrival and final departure at $Q_2$. Equivalently the determinant of the three unnormalized actual logarithm vectors is $abc(J+O(a+b+c))$, where $J$ is the displayed nonzero volume coefficient and the estimate is uniform. Their independence invokes the preceding intrinsic corner criterion. The actual two-leg join is noncollinear for all sufficiently small positive normal angles as well, by the same local inverse-Gauss differential applied to its two normal right tangents, with the leg-length divisions extending smoothly to zero.

Accordingly any sufficiently small positive normal-right pair and triple on the regular waist band with common signed endpoints and equal normal reset have distinct complete closed-prefix induced transport profiles under every fixed observer rotation and every increasing time registration. This conclusion still holds when their actual physical joins are right, proper times are common and their terminal transport orbits coincide. It treats all positive small normal-angle ratios, including the singular regimes where one or more legs collapse much faster than the others.
