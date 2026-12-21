# RH Spectral Readouts from Native Gate Timing

## Timing the first native gate transition

`ARGUED` Use the original six waist sectors of angular width $\beta=\pi/3$, traversed in the repeating order $(1,910,462,1,910,462)$. Draw the ordinate $\Gamma$ and an independent uniform starting phase on each run. At fixed coordinate speed cap $B>0$, retain the same ordinate throughout the run and use angular speed $\Omega=\Gamma/\sqrt{1+(\Gamma/B)^2}$. Register the first transition of the native gate address after coordinate time zero and call its time $T$. The observation requires a recorded transition. Equality of addresses at two widely separated times can occur after several transitions around the circle.

Let $W=\beta/\Omega$ be the duration of one full sector. Conditional on $W=w$, the angular distance to the first transition is uniform in $[0,\beta]$, so $T$ is uniform in $[0,w]$. Write $Q$ for the law of $W$ and put $a=\beta/B$. The ordinate lower bound $\Gamma>10$ in the classical application lets us take $b=\beta/\Omega(10)$, so $Q$ is supported in $(a,b]$. The same bound applies to positive reweightings on the actual ordinate support. [Ordinate bound](https://github.com/the-omega-institute/trureturing/blob/d5dc3ef2a26a8fe862f21dfddf2cef136575ad0e/D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.lean#L796)

The observed survival curve is
$$
S(t)=\Pr(T>t)=\int(1-t/w)_+\,dQ(w),\qquad t\ge0.
$$
In distributions on $(0,\infty)$, $S''(dw)=dQ(w)/w$. This follows by differentiating the piecewise linear function $(1-t/w)_+$ twice and integrating against $Q$. Extend $S$ by zero beyond $b$ when reconstructing an atom at $b$. Thus one exact survival curve on $[0,b]$ determines $Q$, and the relation $\Gamma=\beta/\sqrt{W^2-a^2}$ recovers the full proper-time spectral law. The reconstruction uses actual changes of the native address and their coordinate timestamps. It applies to the original proper-time spectral laws that agree on a finite window of Gram data.

### Recovery with a uniform survival error

::: {.theorem #thm-ou-first-transition-stability title="Sector-time law stability from first-transition survival" lean="D5/S3/Analytic/Interpolation/FirstTransitionStability.tail_area_le"}
Let $Q_1,Q_2$ be laws of the sector time on the same interval $[a,b]$, where $0<a\le b$. Write $T_i(t)=Q_i((t,\infty))$. If the survival curves satisfy $\sup_{t\in[a,b]}|S_1(t)-S_2(t)|\le\epsilon$, then
$$
\int_a^b|T_1(t)-T_2(t)|\,dt
\le (b-a)\epsilon+b\sqrt{\frac{2(b-a)\epsilon}{a}}.
$$
:::

The left side is the one-dimensional $1$-Wasserstein distance between the sector-time laws. [Vallender](https://doi.org/10.1137/1118101)

Set $d\nu(w)=w^{-1}\,d(Q_1-Q_2)(w)$ and $H(t)=\nu((t,\infty))$. Integrating the product of two upper-tail indicators in $t$ gives the kernel $\min(w,w')$. Since $\int w\,d\nu(w)=0$, the identity $\min(w,w')=w'-(w'-w)_+$ gives
$$
\int_0^b H(t)^2\,dt=-\int_a^b (S_1-S_2)(w)\,d\nu(w)\le 2\epsilon/a.
$$
The strict upper-tail difference is $S_1(t)-S_2(t)+tH(t)$. Integrating this bound and applying Cauchy–Schwarz yields the claimed error estimate.

The exponent $1/2$ is sharp for arbitrary compactly supported sector-time laws. Fix $a<a'<b'\le b$, a positive integer $N$, and $h=(b'-a')/(2N)$. For each cell beginning at $x_i=a'+2ih$, use the weighted signed atoms $c(\delta_{x_i}-2\delta_{x_i+h}+\delta_{x_i+2h})$, with $c=1/[N(a'+b')]$. Multiplying each atom by its location gives a difference of two probability laws. Their survival difference vanishes outside the cells and forms a triangle of height $ch$ on each cell. Their strict tail difference is $-cx_i$ on the first half of the cell and $c(x_i+2h)$ on the second. Thus the survival error is $ch$ and the tail area is $h$. All these sector times correspond to finite proper-time ordinates. The section on actual zero support below gives the sharp rate for this carrier.

Transferring the area bound to the law of the proper-time ordinate requires control near $a$, where $w\mapsto \beta/\sqrt{w^2-a^2}$ is singular. The finite synchronization coefficient has the separate instability described below.

### Proper-time stability under a negative moment bound

::: {.theorem #thm-ou-proper-time-negative-moment title="Error bound for proper-time spectral recovery from first-transition survival" lean="D5/S3/Analytic/Interpolation/ProperTimeMomentStability.proper_time_tail_distance_le"}
Let $0<a<b$, $\beta>0$, and $1/2<p<2$. Suppose the two sector-time laws $Q_i$ are supported on $(a,b]$ and satisfy $\int(w-a)^{-p}\,dQ_i(w)\le M$. If $\sup_{[a,b]}|S_1-S_2|\le\epsilon$ with $\epsilon\ge0$, then for $\gamma(w)=\beta/\sqrt{w^2-a^2}$ there is a nonnegative constant $C$ depending only on $a,b,\beta,p,M$ such that
$$
 \int_a^b |T_1(w)-T_2(w)|\,|\gamma'(w)|\,dw
 \le C\epsilon^{(p-1/2)/(p+1)}.
$$
:::

For errors at least one, the moment bound alone gives a uniform bound on the weighted tail integral. At zero error, the recovered laws agree. Both pushforwards have finite first moments since $\gamma(a+x)\le\beta(2a)^{-1/2}(b-a)^{p-1/2}x^{-p}$. The one-dimensional Wasserstein formula and monotone change of variables identify the left side with $W_1(\gamma_\#Q_1,\gamma_\#Q_2)$. The non-strict tails obtained directly from the decreasing change of variables differ from the strict tails at only countably many atoms. [Vallender](https://doi.org/10.1137/1118101) · [Peyré and Cuturi, Eq. (2.37)](https://arxiv.org/abs/1803.00567v4)

Write $D=S_1-S_2$, $d\nu=d(Q_1-Q_2)/w$, and $H(t)=\nu((t,b])$. The two inverse-weighted measures have first moment $1$, so $D(a)=-a\nu((a,b])$. On $a\le l\le r\le b$, the truncated minimum kernel gives
$$
 \int_l^r H(t)^2\,dt=D(l)H(l)-D(r)H(r)-\int_{(l,r]}D\,d\nu .
$$
The interval $(l,r]$ includes an atom at the right endpoint. The moment bound gives $Q_i((a,a+x])\le Mx^p$, so the right side is at most $\epsilon(2\epsilon/a+6M(r-a)^p/a)$.

Set $x=w-a$. Since $|\gamma'(a+x)|\le[\beta b/(2a)^{3/2}]x^{-3/2}$, integrating the moment bound for the tail difference over $x\le\delta$ gives a contribution bounded by a constant times $\delta^{p-1/2}$. Cover the rest with shells $h\le x\le\min(2h,b-a)$ for $h=2^j\delta$. The identity $T_1-T_2=D+tH$ and Cauchy–Schwarz bound each shell contribution by a constant times
$$
 \epsilon h^{-1/2}+\epsilon h^{-1}+\sqrt{\epsilon}\,h^{p/2-1}.
$$
All three shell sums are geometric when $p<2$. Taking $\delta=\min(b-a,\epsilon^{1/(p+1)})$ gives the exponent in the theorem.

For $M>(b-a)^{-p}$, the exponent is sharp over arbitrary sector-time laws. Fix $0<k<M-(b-a)^{-p}$. For sufficiently small $x>0$, let the two laws share mass $1-kx^p$ at $b$ and put the remaining mass $kx^p$ at $a+x$ and $a+2x$, respectively. Both negative moments are at most $(b-a)^{-p}+k$. The exact survival error is $kx^{p+1}/(a+2x)$ at $a+x$. Their pushed-forward distance is $kx^p[\gamma(a+x)-\gamma(a+2x)]$, of order $x^{p-1/2}$. Taking $x=(a\epsilon/k)^{1/(p+1)}$ gives the matching lower bound. This lower bound has a written proof. The section below proves sharpness on the actual zero support.

### Critical recovery under an inverse second moment

::: {.theorem #thm-ou-proper-time-critical-moment title="Logarithmic recovery bound for the proper-time spectrum" lean="D5/S3/Analytic/Interpolation/ProperTimeCriticalStability.proper_time_critical_tail_distance_le"}
Let $0<a<b$, $\beta>0$, and let each law $Q_i$ on $(a,b]$ satisfy $\int(w-a)^{-2}\,dQ_i(w)\le M$. If $\sup_{[a,b]}|S_1-S_2|\le\epsilon$ with $0<\epsilon\le1$, the proper-time weighted tail difference is integrable and
$$
 \int_a^b |T_1(w)-T_2(w)|\,|\gamma'(w)|\,dw
 \le C\sqrt{\epsilon}\bigl(1+\sqrt{\log(1/\epsilon)}\bigr),
$$
where $C$ depends only on $a,b,\beta,M$.
:::

Put $L=b-a$ and $dV=(dQ_1+dQ_2)/w$. The same local energy identity bounds $E(r)=\int_\delta^r H(a+x)^2\,dx$ by $2\epsilon^2/a+3\epsilon V((a,a+r])$. Integrating over the triangle $\delta\le x\le r\le L$ gives
$$
 \int_\delta^L x^{-2}H(a+x)^2\,dx=L^{-2}E(L)+\int_\delta^L2r^{-3}E(r)\,dr.
$$
For each atom or mass element at $w$, its cumulative mass term contributes the weight $\max(\delta,w-a)^{-2}$. Thus the weighted energy is at most $2\epsilon^2/(a\delta^2)+6M\epsilon/a$. On the outer interval, Cauchy–Schwarz bounds $\int_\delta^L x^{-3/2}|H(a+x)|\,dx$ by the square root of this energy times $\sqrt{\log(L/\delta)}$. The $D$ term in $T_1-T_2=D+tH$ contributes at most a constant times $\epsilon\delta^{-1/2}$, and the moment bound gives a contribution of order at most $\delta^{3/2}$ below the cutoff. Use $\delta=L\epsilon^{1/3}$. The finite first moments and the one-dimensional Wasserstein formula identify the weighted integral with $W_1(\gamma_\#Q_1,\gamma_\#Q_2)$.

For $M>L^{-2}$ the rate $\sqrt{\epsilon\log(1/\epsilon)}$ is sharp as $\epsilon\downarrow 0$ over arbitrary sector-time laws. Let $J=\lfloor\log_2(1/\epsilon)/8\rfloor$ and $h_j=L2^{-j-2}$ for $1\le j\le J$. Choose a fixed $k>0$ with $k<M-L^{-2}$ and $k\sum_{j\ge1}h_j^2<1$. Give each law mass $m_j=k h_j^2/J$ in shell $[a+h_j,a+2h_j]$, sharing their remaining mass at $b$. Divide shell $j$ into $n_j=\lceil\sqrt{m_jh_j/(4a\epsilon)}\rceil$ cells of length $2s_j=h_j/n_j$. For a cell starting at $u$, use the inverse-weighted signed difference
$$
 c_j(\delta_u-2\delta_{u+s_j}+\delta_{u+2s_j}),\qquad
 c_j=\frac{m_j}{n_j(2a+3h_j)}.
$$
Multiplying the atoms by their locations produces the shell components of the two probability laws. Each has mass $m_j$, and each shell uses at most $k/J$ of the negative moment budget. Every cell has zero total inverse-weighted mass and first moment, so its survival difference is a triangle supported on the cell with height $c_js_j\le\epsilon$. The interiors of all cells are disjoint. The ordinary signed tail differences on the two halves are $-c_ju$ and $c_j(u+2s_j)$, so the unsigned tail area in shell $j$ is $m_js_j$.

On that shell $|\gamma'|\ge c_*h_j^{-3/2}$ for a fixed $c_*>0$. Since $h_J\ge (L/4)\epsilon^{1/8}$, the smallest value of $m_jh_j/(4a\epsilon)$ tends to infinity, and $n_j\le 2\sqrt{m_jh_j/(4a\epsilon)}$ for sufficiently small $\epsilon$. Each shell therefore contributes at least a constant times $\sqrt{k\epsilon/J}$ to the weighted integral. Summing gives a constant times $\sqrt{\epsilon J}$. This construction proves the lower bound in writing. The section below proves the same rate on the actual zero support.

### Sharp rates on the actual zero support {#ou-rh-proper-time-fixed-support}

Fix $B,\beta>0$ and $a=\beta/B$. Let the allowed sector times in $(a,b]$ be the images $w(\gamma)=a\sqrt{1+B^2/\gamma^2}$ of the actual positive zero ordinates. Fix an allowed time $b_*$ and an inverse-moment budget $M>(b_*-a)^{-p}$. For $1/2<p<2$ the sharp rate remains $\epsilon^{(p-1/2)/(p+1)}$, and for $p=2$ it remains $\sqrt{\epsilon\log(1/\epsilon)}$. The earlier upper bounds apply directly. The lower bounds below allow arbitrary probability weights subject to the budget, including weights that are positive at every allowed ordinate.

The Lean short-window count gives an actual point in every $(G,G+K\log G]$ for all large $G$, with $K$ independent of $G$. The frozen critical-line theorem puts each counted strip zero on the critical line, so its positive height belongs to the carrier used here. At a target sector offset comparable to $h$, the inverse ordinate is comparable to $h^{-1/2}$ and $|w'(\gamma)|$ is bounded by a constant times $h^{3/2}$. Thus an actual point can be placed within $O(h^{3/2}\log(1/h))$ of the interior targets used below. [Short-window count](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.short_window_count_lower) · [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

For $1/2<p<2$, take actual ordinates in $[G,2G]$ and $[4G,8G]$ and put mass $m=kG^{-2p}$ at one or the other, sharing $1-m$ at $b_*$. Their sector offsets are both comparable to $G^{-2}$. A sufficiently small fixed $k>0$ fits the two moment budgets. The survival discrepancy is at most a constant times $mG^{-2}$, while the spectral distance is at least $2Gm$. Taking $G$ proportional to $\epsilon^{-1/(2p+2)}$ yields the stated exponent.

At $p=2$, take the dyadic shell widths $h\in[\epsilon^{7/24},\epsilon^{13/48}]$. Their number $J$ is of order $\log(1/\epsilon)$. Put mass $m_h=kh^2/J$ in each shell $[a+h,a+2h]$ and divide it into $n_h=\lceil\sqrt{m_hh/(a\epsilon)}\rceil$ cells of length $d=h/n_h$. The minimum ceiling argument before taking the square root grows at least as fast as a positive constant times $\epsilon^{-1/8}/J$. The ratio of the support mesh to $d$ is bounded by a constant times $h^2\log(1/h)/\sqrt{J\epsilon}$, which tends uniformly to zero. Choose three actual points within $d/16$ of the first quarter point, midpoint and third quarter point of each cell. The two half lengths are at least $d/8$ and the whole triple fits within length $d$.

Apply the finite triple theorem with mass $m_h/n_h$ per triple, moment cost $h^{-2}$ in each shell and the proper-time Jacobian as the weight. The total shell mass is at most $k\epsilon^{13/24}<1$ for small $\epsilon$. The Jacobian is integrable on each cell, whose closure lies above $a$. The theorem constructs two laws on the prescribed carrier. Their moment charges are at most $(b_*-a)^{-2}+k$. The cell survival bound is at most $m_hh/(an_h^2)\le\epsilon$. The Jacobian is bounded below by a positive constant times $h^{-3/2}$ on the shell. The theorem's area lower bound therefore gives a shell contribution at least a constant times $m_hh^{-1/2}/n_h$, which is bounded below by a positive constant times $\sqrt{k\epsilon/J}$. Summing over the shells proves the critical rate. The choice of actual points and the asymptotic estimates are the written application of the finite Lean bound. [Finite triple theorem](lean:D5/S3/Analytic/Interpolation/SeparatedTripleRecovery.exists_recovery_pair_of_separated_triples)

To put positive mass at every allowed point, mix the two laws with the same fixed small fraction of a reference law that gives mass proportional to $2^{-j}(w_j-a)^p$ at the $j$-th distinct time $w_j$. This reference law has finite inverse moment. Choose $k$ with uniform slack before mixing. Both the survival difference and the one-dimensional Wasserstein distance are scaled by the unmixed fraction. If one imposes a positive uniform lower bound on the ratios to the original corrected spectral weights, the inverse $p$-moment diverges for $p\ge 1/2$ by the [dyadic estimate below](#ou-rh-relative-sector-time-recovery).

### Sector-time recovery on the actual zero support {#ou-rh-actual-sector-time-recovery}

Fix $B,\beta>0$ and $a<b$ as above, and allow sector times in $(a,b]$ given by the images $w(\gamma)$ of the actual positive zero ordinates. With uniform survival error at most $\epsilon$, the worst one-dimensional Wasserstein distance in sector time is of order $\epsilon^{3/4}\sqrt{\log(1/\epsilon)}$ as $\epsilon\downarrow0$. The probability weights can vary freely, including when each allowed time must receive positive mass.

Use the cut $c=w(G)$ and insert all distinct allowed times in $(c,b)$ as knots. Both laws give zero mass to the interior of each of the resulting $N$ intervals. The Lean bound on the integral of the absolute difference of the strict upper tails is
$$
(c-a)\epsilon+c\sqrt{(c-a)(2\epsilon/a)}+2Nb\epsilon.
$$
Local energy controls the inverse-weighted tails below $c$. In each gap $[l,r)$ above $c$, the survival difference is affine and the ordinary-tail difference is constant. The survival endpoint values bound the absolute ordinary-tail integral there by $(l+r)\epsilon$. Cumulative zero counting gives $N=O(G\log G)$, and the sector-time formula gives $c-a=O(G^{-2})$. Taking $G$ proportional to $\epsilon^{-1/4}/\sqrt{\log(1/\epsilon)}$ gives the upper order. [Finite gap bound](lean:D5/S3/Analytic/Interpolation/SectorTimeGapPartition.tail_area_le_of_gap_partition) · [Cumulative count error](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error)

Put $T=2G$ and $L=\log T$. The frozen $\texttt{riemannHypothesis}$ places the counted zeros on the critical line, so their heights belong to the carrier. In the normalization of Montgomery's pair-correlation theorem, the sum over ordered pairs is divided by $(T/(2\pi))\log T$. The integral of $F(\alpha)$ against $(1-|\alpha|)_+$ is bounded uniformly, including the contribution of $T^{-2|\alpha|}\log T$. For each ordered pair the test yields the nonnegative factor $[\sin(L(\gamma-\gamma')/2)/(L(\gamma-\gamma')/2)]^2$ times the Lorentz weight. Both factors are bounded below by positive constants on $|\gamma-\gamma'|\le1/L$. Hence there are $O(GL)$ such ordered pairs with $0<\gamma,\gamma'\le T$, counted with multiplicity and including coincident heights. [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Pair correlation and its normalization](https://arxiv.org/html/2306.04799v1#Thmtheorem1)

Partition $(G,2G]$ into bins of length $1/L$ and let $n_i$ count the zeros in each bin. The pair bound gives $\sum_i n_i^2=O(GL)$, and the total count is $\Theta(GL)$. Cauchy–Schwarz gives $\Omega(GL)$ occupied bins. Keep the more numerous parity of occupied bins and one height from each. The retained heights are spaced at least $1/L$ apart. Group consecutive bins into blocks of $K$ bins with $K$ sufficiently large and fixed. If a block has no triple whose two gaps are each at least one quarter of its span, all its points lie within one quarter of the diameter of an extreme point. Recursing in the two end intervals and using the minimum spacing gives at most $4\sqrt K$ points per such block. Consequently $\Omega(GL)$ blocks each contain a triple with the required spacing.

On $[G,2G]$ the magnitude of $w'$ is of order $G^{-3}$ and its maximum-to-minimum ratio on each block tends uniformly to one. The images of the triples have spans $d_i$ of order $G^{-3}/L$ and both gaps at least $d_i/8$. The half-open intervals from the first to the last point are pairwise disjoint. Assign mass $1/N$ to each of the $N$ triples and apply the finite triple theorem with zero moment function and unit weight. The survival error is at most a constant times $G^{-4}L^{-2}$ and the ordinary tail integral is at least a constant times $G^{-3}/L$. Setting the first expression to $\epsilon$ gives the matching order. The selection of actual points and the asymptotic estimates are written mathematics. A common mixture with a law positive at every allowed point gives both laws positive masses throughout and scales both discrepancies by the same factor. [Finite triple theorem](lean:D5/S3/Analytic/Interpolation/SeparatedTripleRecovery.exists_recovery_pair_of_separated_triples)

### Sector-time recovery with fixed spectral weight ratios {#ou-rh-relative-sector-time-recovery}

Fix $B,\beta>0$, let $a=\beta/B$, and let $w(\gamma)=a\sqrt{1+B^2/\gamma^2}$. Let $Q_0$ be the normalized corrected spectrum on sector times. Its weight per positive ordinate occurrence is $2/[M(\gamma^2+1/4)]$, and weights at the same ordinate are added. Fix $0<q_-<1<q_+$ and vary the laws subject to $q_-Q_0\le Q_j\le q_+Q_0$. Under a uniform survival discrepancy at most $\epsilon$, the supremum of the ordinary sector-time Wasserstein distance $W_1$ has order $\epsilon^{4/5}(\log(1/\epsilon))^{4/5}$ as $\epsilon\downarrow0$.

Set $c=w(G)$. The corrected reference mass at or below $c$ is $O(\log G/G)$. Indeed, on a dyadic ordinate band starting at $2^jG$ each occurrence has mass $O((2^jG)^{-2})$, and its count is $O(2^jG\log(2^jG))$. Summing gives the claim, including the threshold atom when present. The two inverse-weighted laws have combined mass $H=O(\log G/G)$ at or below $c$, using the common upper weight ratio and $1/x\le1/a$. Their first moments are both one. The survival discrepancy at $a$ bounds the absolute difference of their total masses by $\epsilon/a$. At a threshold $t\in[a,c]$, subtracting the mass at or below $t$ gives an inverse-weighted tail discrepancy at most $\epsilon/a+H$. The two boundary terms in the local energy inequality therefore cost at most $2\epsilon/a+2H$ and the two local mass terms at most $H$. Cauchy–Schwarz and the ordinary-tail decomposition bound the contribution below the cut by $(c-a)\epsilon+c\sqrt{(c-a)\epsilon(2\epsilon/a+3H)}$. [Centered mass](lean:D5/S3/Analytic/Interpolation/ProperTimeMomentStability.centered_mass_bound) · [Local energy](lean:D5/S3/Analytic/Interpolation/ProperTimeMomentStability.local_energy_le)

Above the cut the ordinary-tail charge is at most $2Nb\epsilon$ with $N=O(G\log G)$ gaps, as in the preceding section. Since $c-a=O(G^{-2})$, choosing $G$ proportional to $\epsilon^{-1/5}(\log(1/\epsilon))^{-1/5}$ balances the contribution $O(\sqrt\epsilon G^{-3/2}\sqrt{\log G})$ below the cut with $O(\epsilon G\log G)$ above it.

For the lower bound use the preceding section’s selection of separated triples from Montgomery’s close-pair bound. It selects distinct ordinates in disjoint blocks in $(G,2G]$. The frozen $\texttt{riemannHypothesis}$ places the counted strip zeros on the critical line, so their heights belong to the carrier. There are $\Theta(G\log G)$ triples with spans $d_i\asymp G^{-3}/\log G$ and each adjacent gap at least $d_i/8$. Fix $0<\eta<\min(1-q_-,q_+-1)$ and use mass $m_i=kG^{-2}$ per triple with a fixed $k>0$. Each selected atom of $Q_0$ has mass at least $c_0 G^{-2}$ for a constant $c_0>0$. The summed endpoint and middle-point measures $P+N$ assign at most $m_i$ to each selected atom because the endpoint coefficients are probabilities. Thus $P+N\le\eta Q_0$ when $k\le\eta c_0$. With the weight and its lower bound both set to one, the relative triple theorem constructs laws by adding $2P$ and $2N$ to the common residual $Q_0-(P+N)$. Their survival discrepancy is $O(G^{-5}/\log G)$, and the ordinary tail integral is bounded below by a constant times $\sum_i m_i d_i\asymp G^{-4}$. Setting the survival upper expression equal to $\epsilon$ yields the matching order. [Relative triple theorem](lean:D5/S3/Analytic/Interpolation/RelativeTripleRecovery.exists_relative_recovery_pair_of_separated_triples)

The finite perturbation is verified in Lean. The atomic selection, upper estimate and asymptotic optimization are written derivations. For every law satisfying the lower comparison, the inverse moment $\mathbb E[(W-a)^{-p}]$ diverges for $p\ge 1/2$. On the dyadic ordinate band $(G,2G]$, the weight per occurrence is bounded below by a constant times $G^{-2}$, the integrand has order $G^{2p}$, and there are $\Theta(G\log G)$ occurrences. This band alone contributes $\Omega(G^{2p-1}\log G)$.

### Recovery of a fractional power of the ordinate {#ou-rh-fractional-ordinate-recovery}

Continue to fix $B,\beta>0$ and $0<q_-<1<q_+$. For laws $q_-Q_0\le Q_j\le q_+Q_0$, let $P_j$ be the ordinate laws obtained by the inverse $\gamma(w)=\beta/\sqrt{w^2-a^2}$, with $a=\beta/B$. Fix $0<r<1$. At uniform survival discrepancy at most $\epsilon$, the supremum of the $W_1$ distance between the laws of $\gamma^r$ is of order $\epsilon^{(1-r)/3}(\log(1/\epsilon))^{(2+r)/3}$ as $\epsilon\downarrow0$. At $r=1$, every positive survival tolerance allows a pair whose absolute ordinate-tail difference has infinite integral.

Let $P_0$ be the reference ordinate law, and write $D(u)=P_1((u,\infty))-P_2((u,\infty))$. For fixed $0<c<d$, the cumulative zero count gives $\Theta(G\log G)$ occurrences in $(cG,dG]$. The frozen $\texttt{riemannHypothesis}$ puts the counted strip zeros on the critical line. Each occurrence has reference mass of order $G^{-2}$ there, so the mass in $(cG,dG]$ is of order $\log G/G$. The tail mass $P_0((G,\infty))$ has that same order by a dyadic sum and the first band lower bound. The fixed upper weight ratio gives finite moments of order $r<1$. The one-dimensional transport formula gives $W_1=\int_0^\infty r u^{r-1}|D(u)|\,du$. The reference comparison bounds the contribution from $u>G$ by $O(G^{r-1}\log G)$. [Ordinate lower bound](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten) · [Cumulative count](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Transport formula, Eq. (2.37)](https://arxiv.org/pdf/1803.00567v4#page=36)

Set $z=1/a-1/w$ and let $\mu_j$ be the laws in this coordinate. For $s=1/a-1/t$ and $t\ge a$, the difference $L(s)$ of their stop-loss transforms $\int(z-s)_+\,d\mu_j(z)$ equals $(S_1(t)-S_2(t))/t$, so $|L|\le\epsilon/a$. On the interval between the images of $G$ and $2G$, the strict tail difference $H$ in $z$ agrees in absolute value with $D$ except at atoms, since the map from ordinate to $z$ decreases. Both endpoint readings of $|H|$ and the combined local mass are $O(\log G/G)$. For the endpoints, use equality of total mass to bound the tail difference by the difference of the complementary high-ordinate masses, including a possible endpoint atom. The bound follows from $P_0([G,\infty))\le P_0((G/2,\infty))$. Local energy then bounds the squared-tail integral by $O(\epsilon\log G/G)$. Here $z(u)=a^{-1}[1-(1+B^2/u^2)^{-1/2}]$, whose derivative has magnitude $B^2/[a u^3(1+B^2/u^2)^{3/2}]$. Thus the interval has length $O(G^{-2})$ in $z$ and $|d(u^r)/dz|=O(G^{r+2})$ there. Cauchy–Schwarz gives a weighted tail contribution $O(\sqrt\epsilon G^{r+1/2}\sqrt{\log G})$. All actual ordinates exceed $10$, so $D(u)=0$ for $u\le10$. The bounded range above $10$ contributes $O(\sqrt\epsilon)$ by the same local energy inequality on a fixed interval away from $z=0$. The dyadic sum up to $G$ has the order of its largest-scale bound. The near and far contributions balance at $G$ of order $(\log(1/\epsilon)/\epsilon)^{1/3}$. [Local energy](lean:D5/S3/Analytic/Interpolation/ProperTimeMomentStability.local_energy_le)

For the lower bound, transfer mass from the normalized reference restriction in $(4G,8G]$ to the normalized restriction in $(G,2G]$. These are the left and right bands in sector time. Take $\eta=\min(1-q_-,q_+-1)$ and $m=\theta\min(P_0((G,2G]),P_0((4G,8G]))$ with fixed $0<\theta\le\eta$. Each scaled restriction is bounded by $\eta Q_0$. The finite theorem gives the perturbed probability by subtracting the scaled left restriction and adding the scaled right restriction. Its survival increase is between zero and $m[w(G)-w(8G)]/w(G)=O(\log G/G^3)$. Throughout the ordinate gap $[2G,4G)$ the removed band lies strictly above the threshold and the added band lies at or below it. The absolute tail difference equals $m$. Its contribution to the weighted integral on that gap is $m[(4G)^r-(2G)^r]$, of order $G^{r-1}\log G$. A sufficiently large constant in the cutoff above makes the survival discrepancy at most $\epsilon$ and yields the matching order. [Finite band transfer](lean:D5/S3/Analytic/Interpolation/RelativeBandRecovery.exists_relative_recovery_law_of_separated_bands)

At $r=1$ the positive lower reference ratio forces each ordinate law to have infinite first moment. Replace $(4G,8G]$ by $(4G,\infty)$ in the same transfer and use $a$ as the left endpoint in sector time. The sector span remains $O(G^{-2})$, so the survival tolerance can be made arbitrarily small. Above $4G$ the absolute tail difference is $m/P_0((4G,\infty))$ times the reference tail, whose integral diverges. At zero survival error exact Williamson inversion determines the original law. Lean verifies the finite transfer, its survival ceiling, and the exact gap discrepancy. The ordinate estimates, change of variables and moment conclusions are written derivations. [Exact inversion, Proposition 3.1(ii)](https://arxiv.org/pdf/0908.3750#page=10)

### Recovery of logarithmically damped ordinates {#ou-rh-log-ordinate-recovery}

Keep the same reference law and fixed two-sided weight ratios. For fixed $s>0$, set $F_s(u)=u/(\log u)^s$ for $u\ge \exp(s+1)$ and choose a nonnegative, strictly increasing Lipschitz extension below that cutoff. For $s>2$ the worst $W_1$ error between the $F_s$ readout laws is of order $(\log(1/\epsilon))^{2-s}$ as the survival tolerance $\epsilon$ decreases to zero. For $0<s\le 2$ each admissible readout has infinite first moment, and at every positive tolerance some admissible pair has both infinite integrated absolute readout-tail discrepancy and infinite extended $W_1$. Zero survival error determines the law by the exact inversion above.

Let $\nu$ count positive ordinates with analytic multiplicity. For $0\le x\le y$, its mass on $(x,y]$ is the zero count $N(x,y)$. The reference law $P_0$ weights $\nu$ by the density $2/[M(u^2+1/4)]$, where the paired normalization constant $M$ is twice the first Li coefficient. The frozen $\texttt{riemannHypothesis}$ gives real part $1/2$ for the counted zeros, so the order-zero Li kernel identity over positive ordinates gives $P_0$ total mass one. [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

For all sufficiently large $G$, the theorem for the actual spectral measure gives upper and lower bounds for $\int_{u>G} F_s(u)\,dP_0(u)$. Both have order $(\log G)^{2-s}$ for $s>2$. For $s\le2$, the strict tail moment is infinite. The tail result follows from the unconditional zero count and the density estimate. The lower weight ratio transfers divergence to every admissible law. [Normalization and tail moment of the actual spectral measure](lean:D5/S3/Weil/ZetaTail/PositiveOrdinateLaw.referenceLaw_logMomentTail)

The order estimate can be sharpened. Fix $s>2$ and write $W_s(G)=\int_{u>G}u/(\log u)^s\,dP_0(u)$. For sufficiently large cutoffs, this integral only uses the high-ordinate readout defined above. The two coefficients come from the cumulative zero count.

::: {.theorem #thm-ou-rh-log-tail-two-terms title="Two-term asymptotic for the strict positive-ordinate tail moment" lean="D5/S3/Weil/ZetaTail/PositiveOrdinateLaw.referenceLaw_logMomentTail_twoTerms"}
For each real $s>2$, there exist $G_0>1$ and $C\ge0$ such that every $G\ge G_0$ satisfies
$$
\begin{aligned}
W_s(G)&=\frac{1}{\pi M}\left[\frac{(\log G)^{2-s}}{s-2}
-\log(2\pi)\frac{(\log G)^{1-s}}{s-1}\right]+R_s(G),\\
|R_s(G)|&\le C\,\frac{(\log G)^{2-s}}{G}.
\end{aligned}
$$
:::

::: proof
Apply integration by parts to the counting measure with analytic multiplicities on $(G,V]$. The derivative of the smooth cumulative count is $\log(t/(2\pi))/(2\pi)$. Integrating its product with $1/[t(\log t)^s]$ gives the two terms. The cumulative count error controls the boundary term and the remainder integral. Restoring $t^2+1/4$ in place of $t^2$ changes the integral by at most $1/(4G^2)$ times the uncorrected tail integral. The full proof is checked by the Lean kernel.
:::

The integration by parts uses a strict lower cutoff, so $W_s(G)$ excludes the mass at $G$ even if $G$ is a zero ordinate. Brent, Platt and Trudgian use half weights at endpoints in Theorem 1 and Lemma 3. The unconditional zero count gives this expansion for the reference tail moment. The recovery rate below also depends on the weight constraints on admissible laws and the survival error. [Brent, Platt and Trudgian, Theorem 1 and Lemma 3](https://arxiv.org/abs/2009.13791v1)

For the upper bound when $s>2$, clip the readout at $R=F_s(G)$. Let $p_1,p_2$ be densities of the two ordinate laws relative to $P_0$. Their readout laws have the same reference $(F_s)_\#P_0$. The readout densities are $p_j\circ F_s^{-1}$ on the image of the strictly increasing $F_s$. The first moment of the reference readout is finite. The common-reference clipping theorem bounds the original distance by the clipped distance plus
$$
 \int_{u>G}\! |p_1(u)-p_2(u)|[F_s(u)-F_s(G)]\,dP_0(u)
 \le (q_+-q_-)\int_{u>G}[F_s(u)-F_s(G)]\,dP_0(u).
$$
The density difference accounts for the cancellation of mass shared by the two laws. The factor in front of the integral in the general clipping theorem is sharp, as witnessed by two point masses and their common reference. [Clipping with a common reference measure](lean:D5/S3/Geometry/ProbabilityTransport/DensityClippingCost.coupling_clipping_density_difference)

The strict reference mass also has two terms. With $M$ as above, for sufficiently large $G$,
$$
P_0((G,\infty))=\frac{\log(G/(2\pi))+1}{\pi M G}
  +O\left(\frac{(\log G)^2}{G^2}\right).
$$
To see the role of the endpoint, integrate $u^{-2}=\int_u^\infty 2t^{-3}\,dt$ over the counting measure restricted to $u>G$. Interchanging the two nonnegative integrals gives the strict-window count $N(0,t)-N(0,G)$ against $2t^{-3}\,dt$. The smooth part gives $(\log(G/(2\pi))+1)/(2\pi G)$. The cumulative counting error at $t$ and $G$ gives the stated remainder after multiplication by $2/M$. The difference between $u^{-2}$ and $(u^2+1/4)^{-1}$ is bounded by $u^{-2}/(4G^2)$ for $u>G$. [Strict tail mass of the corrected law](lean:D5/S3/Weil/ZetaTail/PositiveOrdinateStrictMass.referenceLaw_strictMass_twoTerms)

For fixed $s>2$, subtract $F_s(G)P_0((G,\infty))$ from $W_s(G)$. The excess that appears in the clipping penalty is
$$
\begin{aligned}
\int_{u>G}[F_s(u)-F_s(G)]\,dP_0(u)
={}&\frac{1}{\pi M}\left[
  \frac{(\log G)^{2-s}}{s-2}
  -\left(1+\frac{\log(2\pi)}{s-1}\right)(\log G)^{1-s}
  +(\log(2\pi)-1)(\log G)^{-s}\right]\\
&+O\left(\frac{(\log G)^{2-s}}{G}\right).
\end{aligned}
$$

If $L$ is a Lipschitz constant of $F_s$, the map $v\mapsto F_s(\min(v^2,G))$ on $v\ge0$ is $2L\sqrt G$-Lipschitz. The preceding square-root recovery bound therefore controls the clipped distance by $O(\sqrt G\,\epsilon^{1/6}(\log(1/\epsilon))^{5/6})$. At $G=\epsilon^{-1/6}$ this term is smaller than $(\log(1/\epsilon))^{2-s}$ for every fixed $s>2$. The common-reference penalty has the required order by the strict tail estimate.

For the lower bound, move mass from the normalized reference restriction to $(4G,\infty)$ into the one on $(G,2G]$, with the same choice of $\eta$ and $m$ as above. Both reference masses are of order $\log G/G$. This keeps the ratios and the survival discrepancy is $O(\log G/G^3)$. For $u>4G$ the strict ordinate-tail discrepancy is exactly $\kappa P_0((u,\infty))$, where $\kappa=m/P_0((4G,\infty))$ is bounded below by a positive constant independent of $G$. Its integrated readout discrepancy above $F_s(4G)$ is
$$
 \kappa\int_{u>4G} [F_s(u)-F_s(4G)]\,dP_0(u).
$$
Integrating the strict tails of the nonnegative excess above $F_s(4G)$ gives this identity.

Let $L,H$ be the normalized reference restrictions to the lower and higher bands and set $C=P_0-mH$. The weight constraints make $C$ finite and nonnegative. The laws before and after the transfer are $C+mH$ and $C+mL$. Push all three components forward by the same $F_s$ and take $c=F_s(4G)$ as the cut on the readout axis. Readouts under $L$ lie below $c$, and those under $H$ lie above it. The ordered mass transfer theorem gives the exact extended $W_1$ distance between the readout laws. It equals the displayed tail discrepancy plus
$$
 m\int [F_s(4G)-F_s(u)]\,dL(u).
$$
The extended distance is the infimum of absolute-distance costs over all couplings and can take the value infinity. The additional term is finite and nonnegative. [Exact cost of ordered mass transfer](lean:D5/S3/Geometry/ProbabilityTransport/OrderedTransferCost.ordered_transfer_cost)

For all sufficiently large $G$, $F_s(G^2)\ge 2 F_s(4G)$, so the reference excess moment in the first integral is at least half the strict reference moment above $G^2$. For $s\le2$ the moment diverges, and every coupling has infinite cost. For $s>2$ take $G=\epsilon^{-1/2}$ to satisfy the survival tolerance for small $\epsilon$. Then $\log(G^2)=\log(1/\epsilon)$ gives the matching lower order. The clipping, ratio and asymptotic estimates connecting the reference moment and exact transfer cost to the recovery rates are written derivations.

#### Sharp constant for fixed weight bounds {#ou-rh-log-ordinate-sharp-constant}

For fixed $s>2$, let $\mathcal E_s(\epsilon)$ be the supremum of the readout $W_1$ over the probability pairs and survival tolerance above. Put $L=\log(1/\epsilon)$, $\Delta=q_+-q_-$ and $C_s=\Delta 3^{s-2}/(\pi M(s-2))$. Then
$$
\mathcal E_s(\epsilon)
=C_s L^{2-s}+C_s(2-s)L^{1-s}\log L+O(L^{1-s})
$$
as $\epsilon$ decreases to zero. The constants in the remainder can depend on the fixed model parameters, the weight bounds and the extension of $F_s$.

For the upper estimate, use $G=(L/\epsilon)^{1/3}$. As a function of $v=\sqrt u$, the clipped readout $F_s(\min(v^2,G))$ has Lipschitz constant $O(\sqrt G/(\log G)^s)$. On a fixed bounded interval this follows from the Lipschitz extension. In the high-ordinate region, the absolute derivative before clipping is at most $2v/(\log(v^2))^s$, which is increasing once $\log(v^2)>2s$. The constant part beyond $\sqrt G$ preserves the bound. The square-root readout estimate therefore bounds the clipped distance by
$$
O\left(\frac{\sqrt G}{(\log G)^s}\epsilon^{1/6}L^{5/6}\right)=O(L^{1-s}).
$$
The common-reference clipping estimate adds at most $\Delta W_s(G)$. This bound is uniform over admissible pairs.

For the lower estimate, let $H=(G,\infty)$ and $J=(cG,2cG]$ for a fixed $0<c<1/2$. Write $m=P_0(H)$, $n=P_0(J)$, $k=m/n$, $\alpha=1-q_-$ and $b_0=q_+-1$. We can choose $c$ small enough that $kb_0\le\alpha$ and $k\alpha\le b_0$ for all sufficiently large $G$. Indeed, the cumulative zero estimate and the reference weights give $P_0(H)\le C\log G/G$ and $P_0((x,2x])\ge c_0\log x/x$ for absolute-in-$G$ positive constants $C,c_0$ and sufficiently large $x$. With $x=cG$, the ratio is eventually at most $2Cc/c_0$.

Give the two laws densities $q_-$ and $q_+$ on $H$, respectively, and $1+k\alpha$ and $1-kb_0$ on $J$. Both densities equal one elsewhere. The mass balance makes both laws probabilities, and the two inequalities for $k$ give the prescribed bounds. Their difference is a transfer of mass $\Delta m$ from the normalized restriction to $J$ to the normalized restriction to $H$. The Lean construction gives their common part and the two equal-mass residuals. [Asymmetric band saturation](lean:D5/S3/Geometry/ProbabilityTransport/AsymmetricBandSaturation.asymmetric_band_saturation)

All sector times in the transfer lie between $a$ and $w(cG)$. The survival kernel has range at most $(w(cG)-a)/a$ there, uniformly in the threshold. Thus the discrepancy is $O(mG^{-2})=O(\log G/G^3)$. Taking $G=K(L/\epsilon)^{1/3}$ with a sufficiently large fixed $K$ makes this at most $\epsilon$. The readout orders the bands. Applying the exact cost for ordered transfer at the cut $F_s(G)$ bounds the readout distance below by
$$
\Delta\int_H [F_s(u)-F_s(G)]\,dP_0(u)
=\Delta W_s(G)-O((\log G)^{1-s}),
$$
since $m F_s(G)=O((\log G)^{1-s})$. The other contribution, from the lower band, is nonnegative. [Exact cost of ordered transfer](lean:D5/S3/Geometry/ProbabilityTransport/OrderedTransferCost.ordered_transfer_cost)

At both choices of $G$ we have $\log G=(L+\log L)/3+O(1)$. The strict reference moment gives $W_s(G)=(\log G)^{2-s}/(\pi M(s-2))+O(L^{1-s})$. Expanding the leading power yields the two displayed coefficients. The error bound leaves the coefficient of $L^{1-s}$ undetermined. Lean verifies the reference tail estimate, clipping inequality, probability construction and ordered transport identity. The matching cutoff and the expansion for the supremum are the written derivation above.

The remaining optimization can be written in terms of a single signed density. Let $h=p_1-p_2$, with both densities measured against $P_0$, and let $\Delta=q_+-q_-$. The exact feasibility conditions are
$$
\int h\,dP_0=0,\qquad |h|\le\Delta\quad P_0\text{-almost everywhere},
\qquad \int \max(h,0)\,dP_0\le \min(1-q_-,q_+-1).
$$
Indeed, the positive part is bounded by each of $p_1-q_-$ and $q_+-p_2$. Conversely, write $m=\int\max(h,0)\,dP_0$. The zero-mean condition gives the same integral for the negative part, so $\int|h|\,dP_0=2m$. A common part constrained almost everywhere to $[q_-,q_+-|h|]$ can have any integral from $q_-$ to $q_+-2m$, by taking a constant fraction of the width. The last inequality puts $1-m$ in that interval of integrals. Add the positive and negative parts of $h$ to the common part to obtain the two densities. [Joint normalization under common bounds](lean:D5/S3/Geometry/ProbabilityTransport/BoundedDensityDifference.exists_bounded_density_difference_iff)

If $h$ is supported on $(G,\infty)$, its positive mass is at most $\Delta P_0((G,\infty))$. With the fixed strict bounds $q_-<1<q_+$, the positive-mass budget is positive. The strict tail mass tends to zero, so for all sufficiently large $G$ every such measurable profile with mean zero and $|h|\le\Delta$ has a realization. The survival tolerance still constrains the transform of $h\,dP_0$. The optimization of that transform and the transport integral at order $L^{1-s}$ remains open.

To compare endpoint profiles on a fixed interval, use the inverse ordinate $x=G/u$. For a fixed $A>0$, set $F_G(x)=(G/\log G)P_0\{u>0:G/u<x\}$ on $[0,A]$. The strict tail estimate gives
$$
F_G(x)=\frac{x}{\pi M}
 +\frac{x(1-\log(2\pi))-x\log x}{\pi M\log G}
 +O_A\!\left(\frac{\log G}{G}\right)
$$
uniformly for $x\in[0,A]$, with $x\log x=0$ at zero. For $x>0$, the event is $(G/x,\infty)$, so the atom at $G/x$ is excluded. The rescaled remainder from the strict tail is bounded by a constant times $(x\log G-x\log x)^2/(G\log G)$. The boundedness of $x\log x$ on $[0,A]$ makes this a common estimate. At $x=0$ the event is empty. Thus the limiting reference mass of each fixed interval $[b,c)\subseteq[0,A]$ is $(c-b)/(\pi M)$ after rescaling. [Uniform inverse-ordinate mass](lean:D5/S3/Weil/ZetaTail/InverseOrdinateMass.referenceLaw_inverseOrdinateMass_twoTerms)

In these coordinates the sector time is $w_G(x)=a\sqrt{1+B^2x^2/G^2}$. For $a>0$, $G\ge1$, $0\le x\le A$ and $y\ge0$, the first-transition kernel satisfies
$$
\left|G^2(1-w_G(y)/w_G(x))_+-\frac{B^2}{2}(x^2-y^2)_+\right|
\le \frac{B^4A^4}{2G^2}.
$$
At $y\ge x$ both positive parts vanish. At $y<x$, put $r(t)=\sqrt{1+B^2t^2/G^2}$. Rationalization gives the exact scaled kernel $B^2(x^2-y^2)/(r(x)(r(x)+r(y)))$. Its denominator lies between $2$ and $2(1+B^2x^2/G^2)$. [Uniform survival-kernel approximation](lean:D5/S3/Weil/ZetaTail/InverseOrdinateSurvivalKernel.scaled_survivalKernel_sub_quadratic_bound)

For $G>1$, let $\mu_G=(u\mapsto G/u)_\#((G/\log G)P_0)$. If $|h_G|\le\Delta$ on $[0,A]$ almost everywhere with respect to $\mu_G$, integration against $h_G\,d\mu_G$ costs at most $\Delta\,\mu_G([0,A])B^4A^4/(2G^2)$ in absolute error. The mass of the closed window is bounded by the strict cumulative mass at $A+1$, so this error is uniform in the profile and threshold for large $G$.

### Feasible profiles under a change of reference law

Let $P,Q$ be the uniform probability on $[0,A]$ and a probability $\nu$ supported there, in either order. Suppose $\sup_{0\le x\le A}|\nu((-\infty,x])-x/A|\le\varepsilon$. Fix $0\le l\le1\le u$ and write $m=\min(1-l,u-1)$. A feasible profile relative to $P$ is a measurable $h$ with zero mean, $|h|\le u-l$ almost everywhere, and $\int h_+\,dP\le m$. Every feasible $h$ has a $Q$-feasible counterpart $k$ such that
$$
\left|\int fh\,dP-\int fk\,dQ\right|\le 2mLA\varepsilon
$$
for every $L$-Lipschitz test $f$ on the window, with the same $k$ for all tests. The closed-ray comparison includes atoms at either endpoint. [Bidirectional transfer](lean:D5/S3/Geometry/ProbabilityTransport/CompactSignedProfileTransfer.exists_feasible_transfer_of_uniform_cdf_error)

The common-rank coupling moves each coordinate by at most $A\varepsilon$. Write $h$ as the difference of two normalized densities in $[l,u]$. Weight the coupling by those densities and take the target marginals, which preserve normalization and the density bounds. Their density difference is $k$. The integral discrepancy is controlled by the source absolute mass $\int|h|\,dP=2\int h_+\,dP\le2m$. [Peyré–Cuturi, §2.6, equations (2.35)–(2.36)](https://arxiv.org/pdf/1803.00567#page=35)

The test $f_y(x)=\tfrac{B^2}{2}(x^2-y^2)_+$ has Lipschitz constant at most $B^2A$ on $[0,A]$, since positive part is 1-Lipschitz and $|x^2-z^2|\le 2A|x-z|$ there. The test error is at most $2mB^2A^2\varepsilon$ uniformly in $y\ge0$. Replacing the source quadratic test by the exact scaled survival kernel adds at most $mB^4A^4/G^2$, by integrating the pointwise approximation against $|h|\,dP$.

For the inverse-ordinate reference, take $\nu=\mu_G|_{[0,A]}/\mu_G([0,A])$ for sufficiently large $G$. The strict cumulative estimate on $[0,A+1]$ gives the corresponding closed-ray estimate by taking the argument down to $x$ from above, including at $x=A$. Its leading term is $x/(\pi M)$, and the error after that term is uniformly $O_A(1/\log G)$. Dividing by the positive window mass, which tends to $A/(\pi M)$, gives $\varepsilon=O_A(1/\log G)$. This comparison uses profiles feasible under the normalized window law.

### Extending a restricted profile to the full reference law

Let $P$ now be the full reference probability and $S$ a measurable window. Compute the window masses $p=\int_S h_+\,dP$ and $n=\int_S h_-\,dP$ against the unnormalized restriction of $P$. Fix bounds $0\le l\le1\le u$. Write $b=P(S^c)$, $\Delta=u-l$ and $m=\min(1-l,u-1)$. A measurable profile $h$ with $|h|\le\Delta$ almost everywhere on $S$ extends to a globally feasible profile precisely when
$$
\max(p,n)\le m,\qquad |p-n|\le\Delta b .
$$
Any mean-zero extension has equal positive and negative masses. These must dominate $p$ and $n$, and the complement must carry signed mass $n-p$. If $b>0$, the constant $(n-p)/b$ realizes that mass, stays within the absolute density cap and attains the minimum global positive mass $\max(p,n)$. If $b=0$, the criterion forces $p=n$ and the constant can be zero. This construction uses the original reference law and works when it has atoms. [Exact extension criterion](lean:D5/S3/Geometry/ProbabilityTransport/RestrictedSignedProfileExtension.extension_characterization)

The bounded-density difference theorem realizes the extended profile as the difference of two normalized densities in $[l,u]$. For a test $K$ integrable over the complement and $b>0$, the outside term for this choice of extension is $(n-p)\int_{S^c}K\,dP/b$. Control of that term at the scale of the third recovery coefficient requires a further estimate on the weighted reference law. [Bounded-density difference](lean:D5/S3/Geometry/ProbabilityTransport/BoundedDensityDifference.exists_bounded_density_difference_iff)

### Transporting a restricted profile with nonzero mean

Normalize each window to a probability before coupling. Let $P$ and $Q$ be these probabilities, let $\pi$ be their coupling, and suppose the $P$-almost-everywhere measurable source profile $h$ satisfies $|h|\le\Delta$ $P$-almost everywhere. Transport the measures with densities $h_+$ and $h_-$ through the same coupling and take their target densities $p'$ and $n'$. Each lies in $[0,\Delta]$ $Q$-almost everywhere and retains its source mass. The difference $k=p'-n'$ has absolute value at most $\Delta$ and the same signed mean as $h$. Its positive and negative masses are separately bounded by those of $h$, since $k_+\le p'$ and $k_-\le n'$. [Signed transport with arbitrary mean](lean:D5/S3/Geometry/ProbabilityTransport/PairedSignedTransport.exists_paired_signed_transport)

For every pair of integrable tests $f,g$ on the source and target respectively, the target integral $\int kg\,dQ$ equals $\int h(x)g(y)\,d\pi(x,y)$. Subtracting it from the source integral gives

$$
\left|\int hf\,dP-\int kg\,dQ\right|
\le \int |h(x)|\,|f(x)-g(y)|\,d\pi(x,y).
$$

The same $k$ works for every test pair. On the compact window, the common-rank coupling above gives error at most $LA\varepsilon\int |h|\,dP$ when both tests use the same $L$-Lipschitz function on $[0,A]$. This applies with atoms at either endpoint and with $\Delta=0$. For the quadratic survival test one may use $L=B^2A$, uniformly over $y\ge0$.

Let $\lambda,\rho>0$ be the original masses of the two windows. The preserved mean $d=\int h\,dP=\int k\,dQ$ yields unnormalized signed integrals $\lambda d$ and $\rho d$. The actual test discrepancy is bounded by

$$
\lambda LA\varepsilon\int|h|\,dP+|\lambda-\rho|\left|\int kf\,dQ\right|.
$$

To optimize the outside term, suppose the unnormalized complement measure on sector times, $\mu$, is carried by $[t_1,\infty)$ for a threshold window $0<t_0<t_1$. For the inverse-ordinate window $x\le A$, the sector-time map is increasing in $x$, so the complement satisfies this support condition with $t_1=w_G(A)$. Write $d_{\mathrm{out}}=-\rho\int k\,dQ$ for the signed mass required to restore zero mean. The remaining part budgets are $M_+=m-\rho\int k_+\,dQ$ and $M_-=m-\rho\int k_-\,dQ$. Put $C=\Delta\mu(\mathbb R)$. Feasibility is equivalent to $|d_{\mathrm{out}}|\le C$, $d_{\mathrm{out}}\le M_+$ and $-d_{\mathrm{out}}\le M_-$. Assume these inequalities in the construction below.

For $C>0$, write $q_\mu$ for the quantile function of the law of $1/w$ under $\mu/\mu(\mathbb R)$. The attainable values of $r=\int h(w)/w\,d\mu(w)$ form the closed interval $[-U(-d_{\mathrm{out}},M_-,M_+),U(d_{\mathrm{out}},M_+,M_-)]$, where

$$
\begin{aligned}
p&=\min\{M_+,M_-+d_{\mathrm{out}},(C+d_{\mathrm{out}})/2\},\qquad n=p-d_{\mathrm{out}},\\
U(d_{\mathrm{out}},M_+,M_-)&=C\left(\int_{1-p/C}^{1}q_\mu(v)\,dv-\int_0^{n/C}q_\mu(v)\,dv\right).
\end{aligned}
$$

At zero capacity, feasibility forces $d_{\mathrm{out}}=0$, and the interval is $\{0\}$. The cutoff comparison for a bounded density allocates positive mass to the highest reciprocal ranks and negative mass to the lowest. At an atom the resulting density averages contributions on its rank interval, so the construction works for atomic complements and the actual positive and negative masses can decrease. Changing sign gives the lower endpoint, and convex mixtures give all intermediate moments. [Attainable reciprocal moments](lean:D5/S3/Geometry/ProbabilityTransport/ReciprocalMomentCorrection.reciprocal_moment_iff)

For $t\in[t_0,t_1]$ the complement contributes exactly $d_{\mathrm{out}}-tr$ to survival. Its largest magnitude on the window is $\max(|d_{\mathrm{out}}-t_0r|,|d_{\mathrm{out}}-t_1r|)$. Clip $2d_{\mathrm{out}}/(t_0+t_1)$ to the attainable interval to obtain $r_*$. The minimum uniform contribution is $\max(|d_{\mathrm{out}}-t_0r_*|,|d_{\mathrm{out}}-t_1r_*|)$, and one correction realizes it for the entire window. Writing this minimum as $E_*$, a feasible profile with moment $r$ reaches magnitude at least $E_*+t_0|r-r_*|$ at some threshold in the window. Thus every optimal profile has moment $r_*$. This minimizes the magnitude of the complement's contribution itself. The combined in-window and complement discrepancy also depends on the transported profile's in-window contribution. [Optimal window correction](lean:D5/S3/Geometry/ProbabilityTransport/ReciprocalMomentCorrection.exists_minimax_correction)

At a threshold $t>t_1$, the complement contributes the truncated mass $\int_{w>t}h\,d\mu$ minus $t$ times the truncated reciprocal moment $\int_{w>t}h(w)/w\,d\mu(w)$. For example, on unit atoms at $t_1,2t_1,3t_1$, the zero profile and $(1/4,-1,3/4)$ both have $d_{\mathrm{out}}=r=0$ and fit the cap and both budgets equal to one. Their survival contributions at $2t_1$ are $0$ and $1/4$.

Replacing the complement reference measure by a finite atomic measure still allows one transported profile to control the error beyond the window. Write $K_t(w)=\max(1-t/w,0)$ and let $\mu$ and $\nu$ be the original and atomic reference measures. Assume both are finite, carried by $[a,\infty)$ for $a>0$, and coupled by $\pi$. For every feasible profile $h$ on $\mu$ with $|h|\le\Delta$ almost everywhere, there is a profile $k$ on $\nu$ with the same cap and signed mass. Its positive and negative part masses each weakly decrease. The same $k$ satisfies, for every $t\ge0$,

$$
\left|\int K_t h\,d\mu-\int K_t k\,d\nu\right|
\le \Delta\int \frac{|w-v|}{\max(w,v)}\,d\pi(w,v).
$$

[Uniform survival transport](lean:D5/S3/Geometry/ProbabilityTransport/GlobalSurvivalQuantization.exists_uniform_survival_transport)

For $w\le v$, the kernel difference reaches its maximum $(v-w)/v$ at $t=w$, where one of the two affine pieces clips to zero. Swapping the marginals gives the reverse comparison. After adding any common bounded residual $R(t)$, the absolute difference of the two optimal uniform errors, each defined as an infimum over profiles with the same cap, signed mass and part budgets, is bounded by the same right-hand side. [Stability of the optimum](lean:D5/S3/Geometry/ProbabilityTransport/GlobalSurvivalQuantization.infimal_error_stability) requires feasibility on at least one side and allows the infima to be unattained. The relative cost is at most one, so the estimate holds for finite measures without a first moment. If $|w-v|$ is integrable, $(\Delta/a)\int |w-v|\,d\pi$ gives a coarser bound.

For example, map the unit atoms at $1$ and $3$ to $2$ and take profile values $1,-1$ on the original atoms. The value at the target atom is zero, the signed mass is still zero, and each part mass decreases from one to zero. The coupling bounds the error across all thresholds by $1/2+1/3=5/6$. To apply this estimate to the $L^{1-s}$ term of the recovery expansion, one still needs a coupling for the weighted reference measure in that problem and control of its relative cost and the remaining error at that scale.

Choose $N\ge1$ and $q>1$. On $[a,B_*]$ with $B_*=a q^{2N}$, use the sites $v_i=a q^{2i+1}$ for $0\le i<N$. A point in $[a q^{2i},a q^{2i+2}]$ is within relative distance $1-1/q$ of $v_i$. Assign a common endpoint to the cell on its left, and extend the first and last cells to cover times outside the cutoff. This gives a measurable map $Q$. A smaller uniform radius is impossible with $N$ positive sites. For a site $v$ to cover $w$ at a strictly smaller radius one needs both $w<qv$ and $v<qw$. Each site can therefore cover at most one of the $N+1$ points $a q^{2i}$, even when the site lies outside the cutoff. On $[1,16]$, two sites at $2,8$ give the least possible worst-case relative error, $1/2$. This is a covering and packing argument on the logarithmic coordinate. [Sharp radius bound](lean:D5/S3/Geometry/ProbabilityTransport/GeometricSurvivalQuantization.geometric_radius_lower_bound) · [Roman Vershynin, High-Dimensional Probability, second-edition author draft, §4.2 and Lemma 4.2.8](https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-2.pdf#page=119)

With $\nu=Q_\#\mu$, assign site $v_i$ the mass of its cell and omit sites with zero mass in the finite program. The graph coupling $(\mathrm{id},Q)_\#\mu$ gives the explicit comparison bound
$$
\Delta\left[(1-1/q)\mu([a,B_*])+\mu((B_*,\infty))\right].
$$
The cutoff endpoint belongs to the first term. This estimate compares the two infimal errors with the same bounded residual, cap, signed mass and part budgets when the source problem is feasible. [Geometric quantization and stability](lean:D5/S3/Geometry/ProbabilityTransport/GeometricSurvivalQuantization.geometric_quantization_stability)

For a fixed finite reference measure, first increase $B_*$ to reduce the tail mass, then refine the grid at that cutoff by taking $q=(B_*/a)^{1/(2N)}$. The remaining recovery problem needs quantitative bounds along the actual family of weighted reference measures and a residual approximation at the requested scale.

Once the atomic measure is available, the finite program below evaluates its optimum exactly. Take distinct positive sites $w_i$ with masses $m_i>0$ and a finite threshold grid containing zero, every $w_i$, and the residual knots. Assume the common residual $R$ is affine on each closed interval between consecutive knots and equals its value at the final knot from that knot onward. Introduce nonnegative positive and negative masses $p_i,n_i$ and an error level $e\ge0$ satisfying

$$
\begin{aligned}
p_i+n_i&\le\Delta m_i, &\sum_i(p_i-n_i)&=d_{\mathrm{out}},\\
\sum_i p_i&\le M_+, &\sum_i n_i&\le M_-,\\
\left|R(t_j)+\sum_i (p_i-n_i)K_{t_j}(w_i)\right|&\le e &&(\text{each nonnegative knot }t_j).
\end{aligned}
$$

Each feasible vector gives $h(w_i)=(p_i-n_i)/m_i$. Any overlap of positive and negative mass at a site cancels in the difference, reducing the actual use of both budgets. Conversely, multiplying the two parts of a feasible profile by the corresponding atom masses gives feasible variables. The signed error is affine on each grid interval, so its absolute value is bounded by the two endpoint values. The survival contribution vanishes at and beyond the final knot. Thus the finite constraints are equivalent to an error bound over all thresholds. [Exact epigraph over all thresholds](lean:D5/S3/Geometry/ProbabilityTransport/AtomicSurvivalEpigraph.atomic_sup_epigraph)

Use the Chebyshev epigraph to split each absolute value bound into two linear inequalities. Split the signed-mass equality into two rows as well. The program minimizes $c^\mathsf T x=e$ subject to $x\ge0$ and $Ax\le b$. When it is feasible, a profile attains the optimal error and there is a vector $y\ge0$ with $-A^\mathsf T y\le c$ for which $-b^\mathsf T y$ equals that error. Any vector satisfying the dual inequalities supplies a lower bound. [Attainment and dual certificate](lean:D5/S3/Geometry/ProbabilityTransport/AtomicSurvivalEpigraph.atomic_lp_certificate) · [Boyd and Vandenberghe, §6.1.1](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=307)

By the stability bound above, if $[l,u]$ contains the atomic optimum and $C$ bounds the coupling error, then $[l-C,u+C]$ contains the infimal error for the original reference measure. If the finite program uses a piecewise affine approximation $S$ to $R$, include every breakpoint of $S$ in the grid and use its final knot value throughout the tail. If $|R(t)-S(t)|\le\delta$ for all $t\ge0$, an atomic interval $[l_S,u_S]$ for the optimum with residual $S$ gives $[l_S-C-\delta,u_S+C+\delta]$ for the original infimum with residual $R$. For each feasible profile, replacing the residual changes the absolute error by at most $\delta$ at each threshold. Taking the supremum and then the infimum over the same feasible set preserves this bound.

For unit masses at $w_1=1,w_2=2$, let $\Delta=1$, $d_{\mathrm{out}}=0$, $M_+=1$, and $M_-=1/2$. Let $R$ interpolate the values $0,0,1,0$ at $0,1,3/2,2$ with a zero tail. The choice $p_1=n_2=1/2$ and zero elsewhere gives absolute knot errors $0,1/4,7/8,0$. Add the upper error row $(p_2-n_2)/4-e\le-1$ at $3/2$ to one quarter of the negative-part budget row $n_1+n_2\le1/2$. This gives $(p_2+n_1)/4-e\le-7/8$. Nonnegativity yields $e\ge7/8$, matching the error of the feasible profile above. The two row weights $1,1/4$ are a dual certificate. The third recovery coefficient still requires control of the atomic approximation and residual errors at the $L^{1-s}$ scale for the actual weighted reference measure.

### Joint approximation of survival and readout

Let $P$ and $Q$ be finite reference measures carried by positive times, with coupling $\pi$. Let $F$ and $G$ be readouts integrable under their respective measures. A $P$-almost everywhere measurable profile $h$ has zero signed mass, satisfies $|h|\le\Delta$ $P$-almost everywhere for $\Delta\ge0$, and has separate bounds on its positive and negative part masses. At a real readout threshold $r$, define the signed tail $T_{P,F,h}(r)=\int \mathbf{1}_{r<F(w)}h(w)\,dP(w)$ and write $J_{P,F}(h)=\int_{\mathbb R}|T_{P,F,h}(r)|\,dr$.

The paired signed transport theorem gives one measurable profile $k$ with zero signed mass, $|k|\le\Delta$ $Q$-almost everywhere, and positive and negative part masses no larger than those of $h$. The strict indicators $\mathbf{1}_{r<F(w)}$ and $\mathbf{1}_{r<G(v)}$ disagree on $[\min(F(w),G(v)),\max(F(w),G(v)))$. The interval length is $|F(w)-G(v)|$, including when an endpoint is an atom of a readout law. Integrating over thresholds and applying the coupling identity gives
$$
\left|J_{P,F}(h)-J_{Q,G}(k)\right|\le \int_{\mathbb R} |T_{P,F,h}(r)-T_{Q,G,k}(r)|\,dr\le \int |h(w)|\,|F(w)-G(v)|\,d\pi(w,v)\le D,\qquad
D=\Delta\int|F(w)-G(v)|\,d\pi(w,v).
$$
Zero signed mass makes the strict tail the negative of the cumulative signed mass at the same threshold. Its integrated absolute value therefore has the form of the cumulative integral in the one-dimensional transport formula. [Peyré–Cuturi, §2.6, equations (2.37)–(2.38)](https://arxiv.org/pdf/1803.00567v4#page=36)

The zero signed mass cancels the constant readout $0$ in each tail. Comparing with that readout bounds each tail integral by the cap times its first absolute readout moment. The same $k$ controls the survival difference at every nonnegative threshold with bound $C=\Delta\int |w-v|/\max(w,v)\,d\pi(w,v)$. [Joint transport](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.joint_transport)

For example, couple unit masses at times $1,2$ to a single atom at time $1$ of mass two. Give the source profile values $-1,1$, use $F(w)=w-1$, and take $G=0$. The source tail equals one on $[0,1)$ and zero elsewhere. The target tail vanishes by zero signed mass. With cap one, the absolute difference of the integrals and $D$ both equal one.

For fixed cap and part budgets, write $V_{P,F}(\epsilon)$ for the supremum of $J_{P,F}$ over profiles satisfying the preceding measurability, cap, signed-mass and part-budget conditions, with $|\int K_t(w)h(w)\,dP(w)|\le\epsilon$ for every $t\ge0$. Nonnegative part budgets and tolerance admit the zero profile on both sides. The preceding transport gives $V_{P,F}(\epsilon)\le V_{Q,G}(\epsilon+C)+D$. Exchanging the marginals gives the reverse comparison with the same $C,D$. [Comparison with enlarged tolerance](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.shifted_both)

When $\epsilon>0$, multiply any profile feasible at $\epsilon+C$ by $\epsilon/(\epsilon+C)$. Its signed mass stays zero, its part masses and absolute values weakly decrease, and its uniform survival error falls to at most $\epsilon$. Its readout integral scales by the same factor. Multiply the shifted comparisons by this factor to also reduce the contribution of $D$. If $M_{\mathrm{read}}$ denotes the cap times the larger first absolute readout moment, this gives
$$
|V_{P,F}(\epsilon)-V_{Q,G}(\epsilon)|
\le \frac{\epsilon}{\epsilon+C}D+\frac{C}{\epsilon+C}M_{\mathrm{read}}.
$$
The survival condition here is homogeneous in the profile. [Comparison at the same tolerance](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.same_tolerance)

When $L=\log(1/\epsilon)$ and $M_{\mathrm{read}}=O(L^{2-s})$, sufficient rates for replacing this homogeneous optimization at precision $o(L^{1-s})$ are $D=o(L^{1-s})$ and $C=o(\epsilon/L)$. The actual weighted reference measures still require a coupling that meets these two rates together, and the optimization with a residual requires control of its error at the requested precision.

For a common prescribed residual \(R(t)\), put \(V_{P,F,R}(\epsilon)\) for the same optimum with survival constraint \(|R(t)+\int K_t h\,dP|\le\epsilon\) for every \(t\ge0\). Suppose both marginals have a profile satisfying the same cap, zero signed mass and part budgets at tolerance \(\epsilon-\delta\) for one \(\delta>0\). Write \(M=\Delta(\int |F|\,dP+\int |G|\,dQ)\). With the same coupling costs \(C,D\),
$$
\bigl|V_{P,F,R}(\epsilon)-V_{Q,G,R}(\epsilon)\bigr|
\le \frac{\delta}{\delta+C}D + \frac{C}{\delta+C}M .
$$

Transport a source profile at tolerance \(\epsilon\) to obtain a target profile at tolerance \(\epsilon+C\). Mix it with the target profile at tolerance \(\epsilon-\delta\), using weights \(\delta/(\delta+C)\) and \(C/(\delta+C)\). Both terms share the same residual, so the mixture satisfies the original tolerance. Zero signed mass is linear, and convexity preserves the cap and both part budgets. The reverse triangle inequality bounds the loss in the integrated absolute tail by the moment bound for the inserted profile and the fraction removed from the original objective. Taking suprema and exchanging the marginals gives the comparison. [Same tolerance with a prescribed residual](lean:D5/S3/Geometry/ProbabilityTransport/PrescribedSurvivalResidual.same_tolerance_of_slack)

In the strict-tail application, if the feasible margins satisfy \(\delta\ge\eta\epsilon\) with fixed \(\eta>0\), then \(D=o(L^{-2})\), \(C=o(\epsilon/L)\) and \(M=O(L^{-1})\) give a value difference of \(o(L^{-2})\).

Separated time supports give an exact test for the margin. Fix $c>0$. Let both correcting reference laws be supported on $(0,c]$, and write $R(t)=\int K_t(w)g(w)\,dQ_*(w)$, where $Q_*$ is supported on $[c,\infty)$ and $g$ is integrable under $Q_*$. The correcting profile has zero signed mass, so its contribution at $t=0$ vanishes. For $t\ge c$ the kernel vanishes on the correcting support. On $[0,c]$, the residual is affine and its absolute value is bounded by the larger endpoint magnitude. With both part budgets nonnegative, the zero profile therefore attains the minimum uniform error
$$
E_*=\max\left\{|R(0)|,\sup_{t\ge c}|R(t)|\right\}.
$$
For a specified $\delta>0$, both correcting laws admit that margin exactly when $E_*\le\epsilon-\delta$. For a fixed fraction $\eta>0$, the test for a positive margin $\eta\epsilon$ is $E_*\le(1-\eta)\epsilon$. The residual measure and both correcting laws may have an atom at $c$. For a residual from atoms at $1,2$ with coefficients $1,-1$, take $c=2$. Then $R(0)=0$ and $R(t)=0$ for $t\ge2$, while $R(1)=-1/2$. A residual with mass below the cutoff can therefore evade the endpoint and tail tests. With density cap zero the minimum uniform error for this example is $1/2$. [Feasibility with separated supports](lean:D5/S3/Geometry/ProbabilityTransport/SeparatedSurvivalResidual.admissible_iff_cutoff_tests)

For the strict-tail quantization below, take $c=w(H)$. If the quantization sites also satisfy $u>H$, both sector-time laws are supported on $(0,c]$. A fixed residual from the retained part $u\le H$ is carried by times in $[c,\infty)$. These are the support conditions required to test the margin in the same-tolerance comparison.

#### A nonnegative residual prescribes the correcting mass

Let the finite correcting measure $P$ be carried by $(0,c]$ and the finite nonnegative residual measure $Q_*$ by $[c,\infty)$, with $c>0$. Write $R(t)=\int K_t\,dQ_*$ and $d=Q_*(\mathbb R)$. If $d\le\Delta P(\mathbb R)$, one measurable profile among those satisfying $0\le h\le\Delta$ and $\int h\,dP=d$ minimizes $|\int K_t h\,dP-R(t)|$ at every $t\ge0$. It takes the full cap above a cutoff $q\in[0,c]$, vanishes below it, and takes a value in $[0,\Delta]$ at $q$ that gives the exact mass $d$. This includes an atom at the cutoff. [Optimal cutoff for one-sided corrections](lean:D5/S3/Geometry/ProbabilityTransport/OneSidedSurvivalCorrection.exists_optimal_cutoff)

At each fixed threshold, $K_t$ is nondecreasing on positive times. Extend it to be zero at zero, then subtract its value at $q$. The centered kernel and the difference between the cutoff profile and any competitor have the same weak sign. Both profiles have the same mass, so centering preserves the difference of their reads. Meanwhile every feasible correction reads at most $dK_t(c)$, and $R(t)\ge dK_t(c)$. The largest correction read therefore gives the smallest absolute error, and the same cutoff minimizes the uniform error.

The largest error can lie inside the interval. Take $c=1$, let $P$ be unit mass at $1/2$, let $Q_*$ be unit mass at $1$, and set $\Delta=1$. The mass condition forces the correction to take its cap at the single atom. The error is zero at $t=0$ and for $t\ge1$, and is $1/2$ at $t=1/2$.

#### A uniform optimum for a signed residual

Let the finite correcting measure $P$ be carried by $(0,c]$, with $c>0$. Now take $R(t)=\int K_t(w)g(w)\,dQ_*(w)$, where $Q_*$ is carried by $[c,\infty)$ and the integrable density $g$ may change sign. Suppose the net mass $d=\int g\,dQ_*$ satisfies $0\le d\le\Delta P(\mathbb R)$. Among measurable corrections satisfying $0\le h\le\Delta$ and $\int h\,dP=d$, an upper cutoff profile still attains the minimum uniform error. It can partially fill an atom at the cutoff. [Uniform cutoff for a signed residual](https://github.com/the-omega-institute/trureturing/blob/8d88898953ecc451f899784e60e7f52a6bf1b926/D5/S3/Geometry/ProbabilityTransport/SignedSurvivalUniform.lean#L72)

Use nonnegative mass $d$ concentrated at $c$ to select the profile $h_*$ with the largest correcting read at each nonnegative threshold. Write $C_h(t)=\int K_t h\,dP$. For $0\le t\le c$, set $\theta=t/c$. The support conditions give $C_{h_*}(t)\le(1-\theta)d$ and $R(t)=(1-\theta)d+\theta R(c)$. Hence $R(t)-C_{h_*}(t)\ge\theta R(c)$. Every feasible tolerance $\epsilon$ bounds $|R(c)|$ because the corrections vanish from $c$ onward. This bounds $R-C_{h_*}$ below by $-\epsilon$. The largest correcting read bounds the same difference above by $\epsilon$.

Take $c=\Delta=1$, with unit correcting atoms at $1/2,1$ and signed residual weights $3,-2$ at $1,2$. The net mass is $1$, and the upper cutoff puts it all at $1$. At $t=1/2$ the residual vanishes. The upper cutoff has absolute error $1/2$, and the feasible profile that puts its mass at $1/2$ has zero error there.

#### The threshold of the largest signed deficit

For a fixed feasible correction $h$, assume $h(w)/w$ is integrable under $P$. Put $d\rho(w)=(h(w)/w)\,dP(w)$, $m=\rho(\mathbb R)$, and $b=\int (g(w)/w)\,dQ_*(w)$. For $0\le t\le c$ we have
$$
C_h(t)=\int (w-t)_+\,d\rho(w),\qquad R(t)=d-bt.
$$
Thus maximizing $R(t)-C_h(t)$ amounts to minimizing $C_h(t)+bt$. Choose $q=c$ when $b\le0$, and $q=0$ when $b>0$ and $b\ge m$. In the remaining case $0<b<m$, choose the $(1-b/m)$-quantile of $\rho/m$. This is the stop-loss minimization formula of Rockafellar and Uryasev applied to the reciprocal-weighted law. The quantile convention includes atoms. [Rockafellar and Uryasev, Theorem 10](https://doi.org/10.1016/S0378-4266(02)00271-6)

A bound $\epsilon$ on the absolute error for all nonnegative thresholds is equivalent to $R(q)-C_h(q)\le\epsilon$ together with $|R(t)|\le\epsilon$ for every $t\ge c$. The chord inequality $C_h(t)\le(1-t/c)d$ bounds the opposite sign of the error through $R(t)-C_h(t)\ge(t/c)R(c)$ on the window. The correction vanishes on the tail. Matching the two masses also gives $R(0)=C_h(0)$, so the maximum signed deficit is nonnegative.

For unit correcting mass at $1/2$ and unit residual at $1$, take $c=1$ and $h=g=1$. Then $m=2$ and $b=1$. The normalized weighted law is a unit atom at $1/2$, and the median $q=1/2$ gives error $1/2$. The correction is zero for $t\ge1/2$, and both reads vanish for $t\ge1$.

#### A finite tail when the reciprocal weight has infinite mass

Suppose $h$ is nonnegative and integrable under $P$, while $d\rho(w)=(h(w)/w)\,dP(w)$ has infinite total mass. For positive $b$, every tail $(a,\infty)$ with $a>0$ has finite mass, because its density is at most $h(w)/a$. As $a$ decreases to zero, these tails exhaust the support of $\rho$. Choose $a>0$ with $m_a=\rho((a,\infty))>b$. The $(1-b/m_a)$-quantile of the normalized tail is at some $q\in(a,c]$. In the original measure it satisfies
$$
\rho((q,\infty))\le b\le\rho([q,\infty)).
$$

[Frozen Lean theorem](https://github.com/the-omega-institute/trureturing/blob/61b98d82a087aaf69ee01db124857a035074dd0b/D5/S3/Geometry/ProbabilityTransport/InfiniteReciprocalSurvival.lean#L266).

The correcting integral still equals $C_h(t)=\int(w-t)_+\,d\rho(w)$ for $t\ge0$. Truncating $\rho$ to $(a,\infty)$ preserves this integral for $t\ge a$. For $0\le t<a$, each retained hinge increases by $a-t$ as its threshold moves from $a$ down to $t$. The remaining hinges have nonnegative increments, so $C_h(t)-C_h(a)\ge(a-t)m_a$. Adding $bt$ preserves the minimum at $q$. The signed peak at $q$ and the separate absolute residual test for $t\ge c$ therefore give the same exact uniform tolerance criterion.

Lebesgue measure on $(0,1)$ with $h=1$ gives an integrable correction and an infinite reciprocal mass. For $Q_*$ a unit atom at $1$ with $g=1$, the masses match and $b=1$. The open and closed tails agree, with mass $-\log q$ for $q\in(0,1]$. The crossing is $q=e^{-1}$.

#### Two tests for the fixed residual with a single sign split

The absolute residual bound above still ranges over every $t\ge c$. Suppose the integrable density $g$ under $Q_*$, carried by $[c,\infty)$ with $c>0$, is nonnegative on $[c,a]$ and nonpositive on $(a,\infty)$ almost everywhere, for some $a\ge c$. Put $d\rho(w)=(g(w)/w)\,d(Q_*|_{[c,a]})(w)$ and $b=-\int_{(a,\infty)}g(w)/w\,dQ_*(w)$. Both reciprocal weights are finite because $w\ge c$.

On $[c,a]$, the low part of $R(t)=\int K_t g\,dQ_*$ becomes $\int(w-t)_+\,d\rho(w)$, and the high part is affine with slope $b$. Choose $q\in[c,a]$ so that $\rho((q,\infty))\le b$ and, if $q>c$, also $b\le\rho([q,\infty))$. These inequalities locate a minimum of the convex function on the window, including an atom at $q$ or a boundary minimum at $c$. The maximum on the window is attained at an endpoint. For $t\ge a$, the low part vanishes and the high part gives $R(a)\le R(t)\le0$, so $q$ also minimizes $R$ on the whole tail. For $\epsilon\ge0$ this gives
$$
\bigl(\forall t\ge c,\ |R(t)|\le\epsilon\bigr)
\quad\Longleftrightarrow\quad R(c)\le\epsilon\ \text{and}\ -R(q)\le\epsilon.
$$
The sign split may occur at $a=c$, and the high part may have unbounded support. Reversing both signs applies the same criterion to $-R$. In the uniform correction criterion, these two tests take the place of the fixed residual bound for $t\ge c$. The signed deficit on the correction window still requires its own bound. [Frozen Lean theorem](https://github.com/the-omega-institute/trureturing/blob/a7b4df98a7e82986c7101a89942fa4a2b5a10448/D5/S3/Geometry/ProbabilityTransport/SignedResidualTailCheck.lean#L226)

For $c=1$, $a=2$ and signed weights $(4,-3)$ at times $(2,3)$, we have $q=2$, $R(c)=0$ and $R(q)=-1$. The negative value at $q$ decides the tail tolerance. With weights $(6,-1)$, the same $q$ gives $R(c)=7/3$ and $R(q)=-1/3$, so the value at $c$ decides it.

#### A finite test across alternating sign bands

Let $c=k_0\le k_1\le\cdots\le k_n$ be cuts in the fixed residual tail, with $c>0$, $Q_*$ carried by $[c,\infty)$, and $g$ integrable. Assign alternating signs to the open intervals $(k_i,k_{i+1})$ and the final ray $(k_n,\infty)$. On each region $g$ has the assigned weak sign almost everywhere. Atoms at the cuts can have either sign. On a closed band, contributions from times at or below its left endpoint vanish. Contributions from times at or above its right endpoint are affine. Only the density inside the band determines whether the remaining term is convex or concave.

In each bounded band choose a minimizer of $R$ for an assigned nonnegative sign and a maximizer for an assigned nonpositive sign. These extrema exist by continuity, even when a band reduces to one point. For any nonnegative tolerance $\epsilon$, the full bound $|R(t)|\le\epsilon$ for every $t\ge c$ is equivalent to $|R(c)|\le\epsilon$, $-R(q_i)\le\epsilon$ at each chosen minimum, and $R(q_i)\le\epsilon$ at each chosen maximum. The same points work for all tolerances. At each shared cut, the adjacent extrema provide opposite bounds. The endpoint inequalities for convex and concave functions then extend those bounds across each band. On the final ray, $R(t)$ lies between zero and $R(k_n)$, and its assigned sign supplies the opposite bound at the last cut. The signed deficit on the correction window still has its own test. [Frozen Lean theorem](https://github.com/the-omega-institute/trureturing/blob/27713bfacb11247e71ede6ed88c585dbf7cd296b/D5/S3/Geometry/ProbabilityTransport/AlternatingResidualBands.lean#L196)

Take cuts $1,5/2,7/2$ and signed weights $10,-21,12$ at times $2,3,4$. The residual takes values $0,-1,3,0$ at $1,2,3,4$. It is affine between these points and zero beyond $4$. The value at $2$ is the global minimum on $[1,\infty)$, so testing it together with $R(1)$ passes at tolerance $1$. The second band has a maximum of $3$ at $3$, which fails that tolerance.

#### Which thresholds attain the extremum on a band

On a bounded band $[l,r]$, replace $g$ by $-g$ if its prescribed sign is nonpositive. Write $g_*$ for the resulting density, $R_*$ for its residual, $d\mu(w)=(g_*(w)/w)\,d(Q_*|_{(l,r)})(w)$, and $b=-\int_{[r,\infty)}g_*(w)/w\,dQ_*(w)$. The density used for $\mu$ is nonnegative almost everywhere. The part at and above $r$ gives a constant plus $bt$ on the band, including any atom at $r$. Times at or below $l$ give zero. Thus a minimum of $R_*$ minimizes $\int(w-t)_+\,d\mu(w)+bt$ on $[l,r]$.

A proposed $q\in[l,r]$ minimizes this objective exactly when
$$
(q=r\ \text{or}\ \mu((q,\infty))\le b)
\quad\text{and}\quad
(q=l\ \text{or}\ b\le\mu([q,\infty))).
$$
The endpoint waivers correspond to missing directions of movement. An interior atom is excluded from the open tail and included in the closed tail. A repeated cut waives both tests. Equal slopes can give an entire interval of minimizing thresholds. [Lean theorem](https://github.com/the-omega-institute/trureturing/blob/4de69953703238650ba971485d2bebdfdf6358bc/D5/S3/Geometry/ProbabilityTransport/StopLossBandCrossing.lean#L230)

For $x<y$, the decrease of the hinge integral lies between $(y-x)\mu([y,\infty))$ and $(y-x)\mu((x,\infty))$. These secant bounds give sufficiency. Moving toward $q$ from either available side and taking the limit of the corresponding tail mass gives necessity. In the global probability-law case with $0<b<\mu(\mathbb R)$, normalization gives the one-sided slopes used in Rockafellar and Uryasev's stop-loss minimization. [Rockafellar and Uryasev, Theorem 10 and formulas (31)–(32)](https://doi.org/10.1016/S0378-4266(02)00271-6)

For a unit atom at time $3$ with $g_*=1$ and band $[1,2]$, the open band has zero mass and $b=-1/3$. The residual $1-t/3$ decreases to its minimum at $2$. The right-endpoint waiver allows this minimum even though the open tail is zero and $b<0$.

#### How much density error preserves a band minimum

Keep the oriented density and closed band above. For a signed integrable change $e$ to $g_*$ on the same measure $Q_*$, use the error budget $\int |e(w)/w|\,dQ_*(w)\le\rho$, with $\rho\ge0$. The old threshold $q$ remains a minimum for every such change if both available gaps cover the budget. For $q<r$ the required inequality is $\mu((q,\infty))+\rho\le b$. For $l<q$ it is $b+\rho\le\mu([q,\infty))$. [Lean sufficiency theorem](https://github.com/the-omega-institute/trureturing/blob/0abdc6dde6ce84a2f57b5ea1a32dc6f3dd9bdf84/D5/S3/Geometry/ProbabilityTransport/ResidualBandStability.lean#L161)

The two inequalities give a rise of at least $\rho|t-q|$ in the unperturbed residual. Indeed, the slopes $b-\rho$ and $b+\rho$ still satisfy the minimum test, and they give the bound on the right and left respectively. The perturbation can reduce the rise by at most $|t-q|\int |e(w)/w|\,dQ_*(w)$ because the hinge has Lipschitz constant one in the threshold. This proof allows the perturbation to reverse the sign within the open band. The linear growth condition is the single-minimizer case of the sharp minimum definition. [Burke and Ferris, equation (1) and Theorem 2.6](https://doi.org/10.1137/0331063)

If $Q_*$ is finite and $Q_*([r,\infty))>0$, the two inequalities are also necessary. A signed constant times the indicator of $[r,\infty)$ alters only the affine contribution. Normalize the constant by the integral of $1/w$ on that ray. This realizes each shift $\pm\rho$ at budget $\rho$, so the original endpoint test forces the shifted inequalities. When $l=r$ there is a single threshold and both tests are waived. These exact bounds concern unrestricted signed errors. Restricting errors by additional moment or mass constraints can remove the extremizing perturbations. [Lean equivalence](https://github.com/the-omega-institute/trureturing/blob/0abdc6dde6ce84a2f57b5ea1a32dc6f3dd9bdf84/D5/S3/Geometry/ProbabilityTransport/ResidualBandStability.lean#L209)

For unit atoms at $2$ and $3$ with signed weights $4$ and $-3$ and band $[1,3]$, both gaps at $q=2$ equal one. Adding weight $3$ at time $3$ makes every point of $[2,3]$ a minimum, so the original threshold survives at the exact budget and need no longer be unique. The upper-ray assumption matters for necessity. With only a unit atom at $q=2$ carrying weight $4$ and the same band, the right gap is zero. Every error with budget at most $2$ preserves $q$, because the sole perturbed atom still has nonnegative weight and the residual is zero on $[2,3]$.

#### The exact error bound on an arbitrary finite carrier

Keep the finite measure $Q_*$ on a positive ray and a proposed minimum $q\in[l,r]$. For a competitor $t\in[l,r]$, set
$$
M_q(t)=\operatorname*{ess\,sup}_{w\sim Q_*}
  \bigl|(w-t)_+-(w-q)_+\bigr|.
$$
Use the nonnegative essential supremum, which is zero for the zero measure. A reciprocal error budget $\rho\ge0$ preserves $q$ for every signed integrable perturbation exactly when
$$
R_g(t)-R_g(q)\ge\rho M_q(t)\qquad(t\in[l,r]).
$$
The integrable density $g$ can have either sign throughout the band. The condition compares the two residuals using the same carrier and allows ties at the budget boundary. [Lean equivalence](https://github.com/the-omega-institute/trureturing/blob/4cdfb0dd7519c3d6949eb7802afaa37cbf940750/D5/S3/Geometry/ProbabilityTransport/CarrierResidualRobustness.lean#L145)

For a fixed $t$, the error can decrease the difference by at most $\rho M_q(t)$. Conversely, a positive-measure set where the hinge difference is close to its essential supremum supports a signed constant density change with reciprocal norm $\rho$. The sign is chosen to decrease the difference. This realizes errors arbitrarily close to the bound and suffices to rule out a failed comparison. [Integration against an essentially bounded function](https://terrytao.wordpress.com/2009/01/09/245b-notes-3-lp-spaces/)

Positive mass at or above $r$ gives $M_q(t)=|t-q|$ for every competitor, so on an oriented band the same slope gaps determine the budget. For the single atom at $2$ on $[1,3]$ with weight $4$ and $q=2$, every $t\ge2$ has $M_q(t)=0$. For $t<2$, the residual gap is $2(2-t)$ and $M_q(t)=2-t$. The exact allowed budget is therefore $2$.

#### When the carrier ends inside the band

Assume $Q_*$ is a nonzero finite carrier on $[c,\infty)$ with $0<c\le l$, $Q_*([r,\infty))=0$, and $g$ is integrable and nonnegative almost everywhere on $(l,r)$. Let $s$ be the essential upper endpoint. This means $w\le s$ almost everywhere and $Q_*((x,\infty))>0$ for each $x<s$. The absolute hinge difference is continuous and nondecreasing in $w$. The zero upper-ray mass forces $s\le r$. The hinge difference at $s$ is therefore its carrier essential supremum, even if the carrier has no atom at $s$:
$$
M_q(t)=|\min(s,t)-\min(s,q)|.
$$

For $\rho>0$, a threshold $q\in[l,r]$ survives every signed integrable density error within reciprocal budget $\rho$ exactly when
$$
s\le l\qquad\text{or}\qquad
\left(q\ge s\ \text{ and }\ \rho\le\int_{\{s\}}\frac{g(w)}{w}\,dQ_*(w)\right).
$$


[Lean equivalence](https://github.com/the-omega-institute/trureturing/blob/6d37c2aaaf979a443cb225c32dcca0782f30186e/D5/S3/Geometry/ProbabilityTransport/ResidualSupportEndpoint.lean#L147)
If $s\le l$, all hinges vanish on the carrier. If $q<s$, take $q<t<s$. The unperturbed residual is nonincreasing on the band, while $\rho M_q(t)>0$, so the required gap fails. If $q\ge s>l$, the remaining comparisons are against $t<s$. They require $R_g(t)/(s-t)\ge\rho$. For $t<s$, the normalized hinge $(w-t)_+/(s-t)$ is bounded by one almost everywhere and converges to the indicator of $\{s\}$ as $t$ increases to $s$. Nonnegativity on the band gives the atom's full contribution to every quotient, and dominated convergence gives equality in the limit. This is the closed-tail side of the stop-loss derivative. [Rockafellar and Uryasev, Theorem 10 and equations (31)–(32)](https://doi.org/10.1016/S0378-4266(02)00271-6)

For the unit atom at $s=2$ with weight $4$ on the band $[1,3]$, the exact budget is $2$ for every $q\ge2$ in the band. An atom-free endpoint above $l$ rules out every positive budget, including the case $s=r$ under the zero upper-ray assumption. At budget zero the general comparison above reduces to ordinary minimization of $R_g$. For example, if $g=0$, every threshold minimizes the unperturbed residual, including thresholds below $s$.

#### Errors that preserve the reciprocal moment

On any finite carrier $Q_*$ supported on $[c,\infty)$ with $0<c\le l$, take an integrable density $g$ and a budget $\rho\ge0$. Require the signed integrable error $e$ to satisfy
$$
\int \frac{e(w)}{w}\,dQ_*(w)=0,\qquad
\int \frac{|e(w)|}{w}\,dQ_*(w)\le\rho .
$$
For $q,t\in[l,r]$, write $F_{q,t}(w)=(w-q)_+-(w-t)_+$. The difference between the perturbed residuals at $t$ and $q$ is the original gap minus $\int(e(w)/w)F_{q,t}(w)\,dQ_*(w)$. The sharp loss bound is
$$
\frac{\rho}{2}\left(\operatorname*{ess\,sup}_{Q_*}F_{q,t}
                 -\operatorname*{ess\,inf}_{Q_*}F_{q,t}\right).
$$
Use zero for this bound when $Q_*=0$. Thus $q$ survives every permitted error exactly when every gap from $q$ covers the corresponding sharp loss bound. [Lean equivalence](https://github.com/the-omega-institute/trureturing/blob/012bccd47c12d641010df5dde85145225eeaef7e/D5/S3/Geometry/ProbabilityTransport/ReciprocalMomentRobustness.lean#L167)

Subtract the midpoint of the two essential bounds from $F_{q,t}$. The pairing is invariant because the reciprocal moment of the error is zero, and the centered function is bounded in absolute value by half the essential oscillation. For sharpness, choose positive-measure sets near the upper and lower essential bounds. On the two sets use constant densities of opposite signs, with each reciprocal weight normalized to $\rho/2$. Each normalized density is integrable since the carrier is finite. As the levels approach the two essential bounds these errors approach the claimed loss. [Terence Tao, notes on the $L^1$–$L^\infty$ pairing](https://terrytao.wordpress.com/2009/01/09/245b-notes-3-lp-spaces/)

For $Q_*=\delta_a$ with $a>0$, conservation forces $e(a)=0$. For $Q_*=\delta_1+\delta_3$, $q=1$ and $t=2$, the hinge difference has values $0$ and $1$. Taking $e(1)=-\rho/2$ and $e(3)=3\rho/2$ gives reciprocal moment zero and loss $\rho/2$. If $F_{q,t}$ is constant almost everywhere, the paired loss vanishes for every conserving error. The result uses conservation weighted by $1/w$. Conservation of $\int e(w)\,dQ_*(w)$ leaves a different comparison.

#### Errors that preserve ordinary mass

Let $Q_*$ be a nonzero finite carrier on $[c,\infty)$ with $0<c\le l$. Keep an integrable density $g$, a proposed minimum $q\in[l,r]$, and a positive reciprocal error budget $\rho$. Require $\int e(w)\,dQ_*(w)=0$ and $\int |e(w)/w|\,dQ_*(w)\le\rho$ for each signed integrable error $e$. For a competitor $t$, let $F=F_{q,t}$ be the signed hinge difference above and $D=R_g(t)-R_g(q)$. Then $q$ survives every permitted error exactly when, for each $t\in[l,r]$, $D\ge0$ and
$$
\operatorname*{ess\,sup}_{Q_*}\frac{F(w)-D/\rho}{w}
\;\le\;
\operatorname*{ess\,inf}_{Q_*}\frac{F(w)+D/\rho}{w}.
$$

The inequality says there is one real number $\lambda$ with $|F(w)-\lambda w|\le D/\rho$ almost everywhere on the carrier. Subtracting $\lambda w$ from the hinge leaves its pairing with $e(w)/w$ unchanged, since the added term integrates to $\lambda\int e\,dQ_*=0$. The uniform bound then gives loss at most $D$. [Lean equivalence](https://github.com/the-omega-institute/trureturing/blob/8acd90c7a9f10a610677a238ab11a56c6da5c05a/D5/S3/Geometry/ProbabilityTransport/OrdinaryMassRobustness.lean#L249)

If the inequality fails, choose $\lambda$ strictly between the essential infimum on the right and the essential supremum on the left. On a positive-measure set, $(F-\lambda w)/w$ is strictly greater than $D/(\rho w)$. On another it is strictly less than $-D/(\rho w)$. Use a positive constant error on the first set and a negative one on the second, with their ordinary masses equal in magnitude. The paired loss is strictly larger than $D/\rho$ times the reciprocal cost. Scaling to budget $\rho$ defeats the original gap. A negative $D$ already fails for the zero error. [Terence Tao, notes on the $L^1$–$L^\infty$ pairing](https://terrytao.wordpress.com/2009/01/09/245b-notes-3-lp-spaces/)

On $Q_*=\delta_1+\delta_3$ with $q=1$ and $t=2$, the hinge difference is $0$ and $1$ at the two atoms. With ordinary mass conservation write $e(1)=-a$ and $e(3)=a$. The reciprocal cost is $4|a|/3$ and the loss is $a/3$, so the sharp loss is $\rho/4$. A zero carrier makes every residual identically zero. At budget zero, the test reduces to ordinary minimization on the band.

#### A six-point test for a bounded carrier

Assume the finite carrier is supported in $[c,s]$, and let $K$ be its topological support. For the proposed threshold $q$ and a fixed competitor $t$, use the smaller and larger thresholds as cuts and cover $K$ with the three closed regions they define. Keep the minimum and maximum of each nonempty intersection with $K$. This produces a set $E$ of at most six points. Empty intersections contribute no points and repeated endpoints count once. These are endpoints of the support within each region, so they may have zero mass and there may be gaps between them.

For this fixed $t$, let $d=D/\rho$ with $\rho>0$. Errors of zero ordinary mass can reduce the residual gap by at most $D$ exactly when $D\ge0$ and every $x,y\in E$ satisfies
$$
|yF(x)-xF(y)|\le d(x+y).
$$
For a given slope $\lambda$, the function $F(w)-\lambda w$ is affine on each region, and its absolute value between the retained endpoints is bounded by the greater endpoint value. A continuous inequality holds almost everywhere exactly when it holds on $K$. It therefore suffices to intersect the slope intervals $[(F(x)-d)/x,(F(x)+d)/x]$ at the retained points. Comparing every lower endpoint with every upper endpoint gives the displayed inequalities. [Lean six-point certificate](https://github.com/the-omega-institute/trureturing/blob/fc28e71cd4deaf0cc56fa2a2d6f6348ebb3d7cf3/D5/S3/Geometry/ProbabilityTransport/MassRobustnessEndpoints.lean#L200)

For example, at $q=1,t=2$, the least tolerance is $1/4$ on the support $\{1,3\}$ and $1/3$ on $\{1,2,3\}$, where the pair $(1,2)$ supplies the larger value. The two outer endpoints alone leave the least tolerance undetermined. Robustness still requires this test for every $t$ in the original closed band.

#### Competing thresholds on a finite support

Suppose the carrier is concentrated almost everywhere on a finite set $S$. Then the competing thresholds also reduce to the finite set $T=\{l,r\}\cup(S\cap(l,r))$. For any signed integrable density, $q\in[l,r]$ minimizes the residual on the whole band exactly when its residual is no greater than the value at every threshold in $T$. Every allowed perturbation uses the same set $T$, which depends only on the carrier and band. [Lean finite competitor grid](https://github.com/the-omega-institute/trureturing/blob/de539132c8a0e59461c5bdcc3fd8712cd88a1b46/D5/S3/Geometry/ProbabilityTransport/FiniteCompetitorGrid.lean#L49)

Between consecutive points of $T$, each carrier time lies outside the open interval between the two points. Its truncated linear kernel is affine throughout that interval, and the residual is a convex combination of the endpoint residuals. Combining this with the preceding section requires the six-point test only for competitors in $T$.

Interior carrier points can decide the result. Take $Q_*=\delta_2+\delta_3$ on the band $[1,3]$ and assign densities $4$ and $-3$ to the two atoms. The residual is zero at both $1$ and $3$, and is $-1$ at $2$. Comparing only the band endpoints would accept the candidate $q=1$.

#### A three-point test with two conserved moments

Impose both ordinary-mass and reciprocal-moment conservation on $Q_*=\sum_{x\in S}m_x\delta_x$, where $S$ is a finite set of positive times and each $m_x>0$. Put $u_x=m_x e(x)/x$ and recover the error by $e(x)=xu_x/m_x$. The conditions are $\sum_{x\in S}xu_x=0$ and $\sum_{x\in S}u_x=0$, with budget $\sum_{x\in S}|u_x|\le\rho$. Fix a pair of thresholds and retain the hinge difference $F$. The sharp residual loss is $\rho$ times the maximum of zero and the following expression over all $x<y<z$ in $S$.
$$
\frac12\left|F(y)-\frac{(z-y)F(x)+(y-x)F(z)}{z-x}\right|.
$$
At tolerance $d$, each time gives a strip $|F(x)-a-bx|\le d$ in the affine coefficient plane. On three points, shifting the line through the outer points by half the middle defect attains the least tolerance. Helly's theorem gives a single affine fit from the triple fits. Subtracting it leaves the pairing unchanged. A maximizing triple supports signed weights proportional to $(z-y,-(z-x),y-x)$, which cancel both moments. Scaling these weights and choosing their sign attains the bound. With fewer than three support points the loss is zero. [Helly (1930)](https://doi.org/10.1007/bf01696777) · [Lean sharp two-moment loss](https://github.com/the-omega-institute/trureturing/blob/26f47f5db1c8e85b6dfe10be80532f01fcefc048/D5/S3/Geometry/ProbabilityTransport/JointMomentTripleLoss.lean#L262)

On finitely many positive-mass atoms at positive times, put $h_x=m_xg(x)/x$ for the baseline and keep $u_x=m_xe(x)/x$. The positivity constraint is $h_x+u_x\ge0$ at each site. For a budget $\rho\ge0$, it holds for every budget-feasible signed error with both moments zero exactly when $h_x\ge\rho k_x$ at each site. Here $k_x$ is the maximum normalized depletion at $x$. For a carrier of fewer than three sites, all $k_x$ vanish. For an interior site $k_x=1/2$. At an extreme site $k_x$ is half the span of the other sites divided by the full span. [Lean automatic positivity criterion](https://github.com/the-omega-institute/trureturing/blob/8442fd47809a63c423f2c7c3c4f69810dc3adcc5/D5/S3/Geometry/ProbabilityTransport/JointPositivityRadius.lean#L288)

The depletion at $x$ is the pairing with the negative indicator of $x$. A triple containing $x$ in its middle gives half-defect $1/2$. At the minimum site the largest coefficient uses the second smallest and largest sites, by monotonicity of the endpoint interpolation weight. At the maximum the smallest and second largest sites give the mirror formula. For sites $(1,2,3)$ and baseline $(1/5,1/2,1/4)$ in reciprocal coordinates, the coefficients are $(1/4,1/2,1/4)$ and the exact automatic-positivity budget is $4/5$. At budget one the signed vector $(-1/4,1/2,-1/4)$ preserves both moments and makes the first coordinate negative. Beyond the automatic range, the nonnegative optimization includes the sitewise lower bounds on $u_x$.

For a general finite carrier supported in $[c,s]$ with $c>0$, use an integrable signed density $u$ and recover the error by $e(w)=wu(w)$. The two constraints are $\int u\,dQ_*=\int wu\,dQ_*=0$, and the budget is $\int|u|\,dQ_*\le\rho$. For a continuous readout $F$ and any ordered support triple, let $\Delta$ be the value of the displayed half-defect formula. If $0\le d<\Delta$ and $\rho>0$, there is an error with $\int uF\,dQ_*>\rho d$. [Lean strict lower witness](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

Normalize the indicators of small positive-mass neighborhoods of the three points to have integral one. Write their time means as $a<b<k$. Multiply the coefficient vector $(k-b,-(k-a),b-a)$ by $\rho/[2(k-a)]$ and use these coefficients to mix the normalized indicators. Their sum and their time-weighted sum vanish. The scaled absolute sum is $\rho$, which bounds the integral of the absolute density. As the neighborhoods shrink, both the time means and the readout means converge to the corresponding point values. Choose the overall sign so the pairing is nonnegative. The strict inequality then holds for sufficiently small neighborhoods.

For Lebesgue measure on $[1,3]$ and $F(w)=|w-2|$, the triple $5/4,2,11/4$ has $\Delta=3/8$. At budget one a signed error therefore gives a pairing greater than $1/4$. For each $0\le d<\Delta$, the construction gives a pairing greater than $\rho d$.

On a general finite real measure $Q_*$, let $h$ be an integrable, almost everywhere nonnegative baseline. Suppose the support contains $x<y<z$ and $Q_*(\{y\})=0$. For every $\rho>0$ there is an integrable signed density $u$ with $wu$ integrable, $\int u\,dQ_*=\int wu\,dQ_*=0$ and $\int|u|\,dQ_*\le\rho$, for which $h+u<0$ on a set of positive measure. On positive times take $h=g/w$ and $e=wu$. The two zero integrals express reciprocal-moment and ordinary-mass conservation, and $g+e=w(h+u)$ has the same sign as $h+u$. [Lean failure of automatic nonnegativity](https://github.com/the-omega-institute/trureturing/blob/e565f342913af09cd1463112d52e2b41f266b683/D5/S3/Geometry/ProbabilityTransport/JointAtomlessPositivity.lean#L39)

Choose a ball about $y$ that excludes $x,z$ and has baseline integral below $\rho/4$. This is possible because the balls shrink to the null singleton and $h$ is integrable. A continuous tent equal to $-1$ at $y$ and zero outside the ball, with values in $[-1,0]$, has triple half-defect $1/2$. The strict pairing construction with $d=1/4$ gives $\int uF\,dQ_*>\rho/4$. If $h+u$ were nonnegative almost everywhere, then $uF\le h|F|$ there, giving a pairing at most the baseline integral over the ball.

For Lebesgue measure restricted to $[1,3]$ and $h=1$, the support points $5/4,2,11/4$ meet the hypotheses. The only budget at which every two-moment perturbation preserves nonnegativity is zero, since zero absolute-integral cost forces $u=0$ almost everywhere. The maximum residual loss with the nonnegativity constraint imposed remains a separate problem.

Infinite support makes the automatic nonnegativity budget zero for every integrable, almost everywhere nonnegative baseline $h$ on a finite real measure $Q_*$. For each $\rho>0$ there is a signed density $u$ with $u$ and $wu$ integrable, $\int u\,dQ_*=\int wu\,dQ_*=0$ and $\int|u|\,dQ_*\le\rho$, such that $h+u$ is negative on positive $Q_*$-measure. [Lean failure on infinite support](https://github.com/the-omega-institute/trureturing/blob/a509ce9740e0ce81a719ff9010664df2c96b5c4e/D5/S3/Geometry/ProbabilityTransport/JointInfiniteSupportPositivity.lean#L78)

Choose $N+2$ ordered support sites with $N\rho/4>\int h\,dQ_*$. Use the extreme chosen sites as anchors and place pairwise disjoint balls around the $N$ interior sites, excluding both anchors. The sum of the baseline integrals on the balls is at most $\int h\,dQ_*$. Some ball has baseline integral below $\rho/4$, so the negative tent there yields the strict pairing contradiction. This applies to purely atomic measures. For example, put mass $2^{-n}$ at each positive integer $n$ and take $h=1$. The positive integer sites all carry mass, and the infimum of the absolute-integral costs of positivity-violating perturbations is zero. At zero budget the signed perturbation vanishes almost everywhere.

The same triple test gives the global bound. Fix a continuous readout $F$, a finite carrier and a positive budget $\rho$. For $d\ge0$, every admissible pairing is at most $\rho d$ exactly when the displayed half-defect is at most $d$ on every ordered support triple. A violating triple gives a strict lower witness. For the upper direction, two distinct support sites constrain the affine coefficients to a compact parallelogram. Each finite family of closed fitting strips intersects it, by adjoining the two sites and applying the finite fit. Compactness gives one affine function on the whole support with residual at most $d$ in absolute value. Subtracting that function preserves the pairing by the two moment constraints. With zero or one support point an exact fit is immediate. [Lean global criterion](https://github.com/the-omega-institute/trureturing/blob/fecb3211cedd48ef737de4a4db4eb4df98f814d5/D5/S3/Geometry/ProbabilityTransport/JointGlobalFit.lean#L82)

Continuity on a compact carrier bounds the triple defects. The supremum of the feasible pairings is $\rho$ times the supremum of zero and the triple half-defects. The uniform-threshold criterion also applies to unbounded support when the signed density and its time and readout products are integrable. For reciprocal-coordinate errors on positive times, use $u=e/w$ and require both products to be integrable. The criterion concerns a fixed readout, such as the hinge difference for a fixed pair of thresholds. Exact attainment and the constraint $g+e\ge0$ use additional conditions.

For a signed density $u$ with zero moments $\int u\,dQ_*=\int wu\,dQ_*=0$ and budget $\int|u|\,dQ_*\le\rho$, an affine bound determines when equality holds. Assume $u$, $wu$ and $uF$ are integrable. Suppose $R(w)=F(w)-a-bw$ satisfies $|R(w)|\le d$ almost everywhere for $d>0$. The two moment constraints give $\int uF\,dQ_*=\int uR\,dQ_*$. Equality at $\rho d$ holds exactly when $\int|u|\,dQ_*=\rho$ and $R=d$ where $u>0$ and $R=-d$ where $u<0$, almost everywhere. Indeed, $d|u|-uR$ is nonnegative and must have integral zero. [Lean equality criterion](https://github.com/the-omega-institute/trureturing/blob/c10331d17b235b6bdfaa8cb75a67b4496db98943/D5/S3/Geometry/ProbabilityTransport/JointMomentAttainment.lean#L20)

For Lebesgue measure on $[1,3]$ and $F(w)=|w-2|$, the constant fit $1/2$ gives an upper bound of $\rho/2$. The support triple $1,2,3$ has half-defect $1/2$, so the strict lower witnesses approach this bound. The contact sets of $|w-2|-1/2$ are $\{1,3\}$ and $\{2\}$, both null. Equality would force $u=0$ almost everywhere and contradict a positive full budget. Thus the supremum is $\rho/2$ and no signed density takes that value for $\rho>0$. [Lean strict lower witness](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

For a positive budget, the contact condition has an equivalent formulation in terms of means. The levels $R=d$ and $R=-d$ must each carry a nonnegative unit density with integrable time product, and the two densities must have the same time mean. The positive and negative parts of an attaining $u$ each integrate to $\rho/2$, by the zero ordinary integral and the full budget. Dividing each part by $\rho/2$ produces the required densities. Conversely, their difference scaled by $\rho/2$ has both moments zero and attains $\rho d$. [Lean matching-mean criterion](https://github.com/the-omega-institute/trureturing/blob/f8ea79b99c8d100952b3fbbcc1d237ba5f5bffd6/D5/S3/Geometry/ProbabilityTransport/JointContactMean.lean#L56)

When $h+u\ge0$ is imposed almost everywhere for a nonnegative baseline $h$, the shared-mean criterion for attaining $\rho d$ has one further condition. The negative contact unit density $n$ must satisfy $(\rho/2)n\le h$ almost everywhere. An attaining perturbation uses the full budget, and the negative part of $u$ cannot exceed $h$. Conversely, with common-mean contact unit densities $p,n$ and this cap, $u=(\rho/2)(p-n)$ has both moments zero and leaves $h+u\ge0$. The absolute residual bound, positive budget, positive tolerance and the integrability conditions for contact densities all still apply. [Lean capped contact criterion](https://github.com/the-omega-institute/trureturing/blob/271a732ca61f67952c7ffcb7e489c4dd5317d536/D5/S3/Geometry/ProbabilityTransport/JointCappedContacts.lean#L23)

For a finite example take counting measure on $\{1,3,4,5\}$ and let $F$ equal $1$ at $3,4$ and $-1$ at $1,5$. The zero affine fit gives $d=1$. Put baseline masses $9/10$ and $1/10$ at $1$ and $5$, and zero at the other two sites. The two contact levels can both realize mean $3$ when the cap is absent. Under the cap, a negative contact mass $\rho/2$ needs at least $\rho/4$ at $5$ because the positive contact mean is at least $3$. The mass available there is $1/10$, so equality requires $\rho\le2/5$. For every positive budget through $2/5$, take $\rho/4$ from each of $1,5$ and move their sum to $3$. For $2/5<\rho\le2$, the total mass at the negative level still covers $\rho/2$, while its feasible time means exclude those of the positive level.

The maximum under the nonnegativity constraint has a closed form on four ordered sites $a<b<c<d$ with baseline capacities $A,D\ge0$ at the endpoints, zero baseline at the interior sites, and readout $(-1,1,1,-1)$. For a nonnegative budget $\rho$ it is attained and equals
$$
2\min\left(\frac{\rho}{2},\,A+D,\,\frac{(d-a)D}{b-a},\,\frac{(d-a)A}{d-c}\right).
$$
The perturbation adds nonnegative masses at $b,c$. The ordinary and first moment constraints force nonnegative removals at $a,d$, with the same total mass $M$ as the additions. If $y$ is the mass removed at $d$, the interior time means require
$$
\frac{(b-a)M}{d-a}\le y\le\frac{(c-a)M}{d-a}.
$$
The capacities add $M-A\le y\le D$. These intervals intersect exactly when $M\le A+D$, $(b-a)M\le(d-a)D$, and $(d-c)M\le(d-a)A$. An intersection point determines endpoint removals $M-y,y$ and a nonnegative allocation between $b,c$ with the same total mass and first moment. At $M=0$ all four allocations vanish. Absolute cost and pairing both equal $2M$, so taking the largest admissible $M$ gives the displayed value. The four-site example above therefore has maximum $\min(\rho,2/5)$, including for budgets beyond the signed equality range. [Lean attained four-site maximum](https://github.com/the-omega-institute/trureturing/blob/d01c2c4daa602ebfcd8dcb47fe4b5a5116d5bdf5/D5/S3/Geometry/ProbabilityTransport/JointFourSiteLoss.lean#L79)

On Lebesgue measure on $[1,5]$, take the continuous readout equal to $+1$ on $[1,2]$ and $-1$ on $[3,4]$, linear on $[2,3]$ and $[4,5]$, with value $+1$ at $5$. The zero affine fit bounds the pairing by $\rho$. The triple $(2,3,5)$ has half-defect $1$, so the strict witnesses approach $\rho$. Both contact levels have positive mass. The $+1$ level is $[1,2]\cup\{5\}$ and any density it carries has time mean at most $2$ because the singleton has zero mass. The $-1$ level is $[3,4]$, with time means at least $3$. The two levels admit no common mean, so the sharp bound is unattained.

#### A linear program for capped loss on finite support

Let $t_1<\cdots<t_n$ be distinct sites, with baseline masses $h_i\ge0$ and real readouts $F_i$. On a finite carrier, use the actual mass change $u_i$ at each site, including its carrier weight when the input is a density. Require $\sum_i u_i=\sum_i t_i u_i=0$, $h_i+u_i\ge0$, and absolute cost $\sum_i|u_i|\le\rho$. For each $i<j<k$, include the transfer $v$ with entries
$$
\left(-\frac{t_k-t_j}{t_k-t_i},\ 1,\ -\frac{t_j-t_i}{t_k-t_i}\right)
$$
on those sites and zero elsewhere, and include its reverse $-v$. Assign nonnegative coefficients $\lambda_v$ to these oriented transfers. The attainable pairings are exactly the values of $\sum_v\lambda_v\sum_i F_i v_i$ under
$$
2\sum_v\lambda_v\le\rho,\qquad
\sum_v\lambda_v\max(0,-v_i)\le h_i\quad\text{for every }i.
$$
For $\rho<0$ both feasible sets are empty. For $\rho\ge0$ the coefficient set is nonempty and compact, so the linear program attains its maximum. In this nonnegative-budget range, the only attainable pairing is zero if there are fewer than three sites or the budget is zero.

A nonzero support-minimal direction for the two moments occupies exactly three sites. Two distinct sites force both changes to be zero, and any three sites admit the displayed direction. Its middle component fixes the scale and orientation. Decompose a feasible perturbation into support-minimal directions whose components agree with its sign wherever they are nonzero. Its absolute cost and its removal at each site are sums of the corresponding costs and removals of the directions. Conversely, the signed sum of any feasible coefficients preserves both moments, and the triangle inequality and site caps give a feasible perturbation. These statements use finite support at distinct real times. [Conformal decomposition, Theorem 3](https://arxiv.org/pdf/1512.00267v2) · [Lean finite linear-program equivalence](https://github.com/the-omega-institute/trureturing/blob/7fa79531ac55d68b13c3e4d8742fb368b8806deb/D5/S3/Geometry/ProbabilityTransport/JointCircuitPacking.lean#L354)

At times $(0,1,2,3)$ with baseline $(1,0,0,1)$, readout $(-1,1,1,-1)$ and budget $4$, move one unit to each of $1,2$ using the triples $(0,1,3)$ and $(0,2,3)$. The two sets of barycentric removals add to one unit at each endpoint. The pairing is $4$, the budget upper bound. A feasible single transfer with positive payoff must remove from the two endpoints and add at one of the two interior times. It consumes at least $2/3$ of its coefficient at one endpoint, so its coefficient is at most $3/2$ and its payoff is at most $3$.

#### An affine certificate for the maximum

For a finite family of times $t_i$, readouts $F_i$, baseline masses $h_i\ge0$, and budget $\rho\ge0$, the maximum capped pairing also equals the attained minimum
$$
\min_{a,b\in\mathbb R,\ \lambda\ge0,\ g_i\le\lambda\ \forall i}
\left(\lambda\rho+\sum_i h_i\max(0,-g_i-\lambda)\right),
\qquad g_i=F_i-a-bt_i.
$$
The conserved moments give $\sum_i F_i u_i=\sum_i g_i u_i$. At an addition, $g_i\le\lambda$ bounds its contribution by $\lambda|u_i|$. At a removal, its contribution is bounded by $\lambda|u_i|+h_i\max(0,-g_i-\lambda)$ because $-u_i\le h_i$. Thus every feasible triple of certificate parameters gives an upper bound.

To attain the bound, split $u_i=p_i-n_i$ with $p_i,n_i\ge0$, $n_i\le h_i$, and $\sum_i(p_i+n_i)\le\rho$. The positive and negative parts give this representation for every feasible perturbation. Any feasible split gives a perturbation within the absolute-cost budget. Apply finite linear-programming duality with unrestricted multipliers $a,b$ for the two moments, nonnegative $\lambda$ for the budget and nonnegative $z_i$ for the removal caps. The addition and removal inequalities are $g_i\le\lambda$ and $z_i\ge-g_i-\lambda$. Since $h_i\ge0$, choosing the smallest permitted $z_i=\max(0,-g_i-\lambda)$ gives the displayed objective. This argument allows repeated times, with the caps imposed separately on the labelled coordinates. [Finite strong duality](https://arxiv.org/pdf/2409.08119v3) · [Lean equality and attainment](https://github.com/the-omega-institute/trureturing/blob/084bc29764b5dc12042c0be48b4d825e38e4c6a4/D5/S3/Geometry/ProbabilityTransport/JointCappedDual.lean#L219)

For the asymmetric example at times $(1,3,4,5)$, the certificate $(a,b,\lambda)=(0,0,1)$ gives $\rho$. The affine function $t-2$ with $\lambda=0$ gives residuals $(0,0,-1,-4)$ and certificate value $4/10=2/5$. The feasible pairing $\min(\rho,2/5)$ from the four-site calculation matches the smaller bound at every nonnegative budget.

#### The optimum at a fixed slope

For a nonempty finite family and a fixed slope $b$, put $r_i=F_i-bt_i$, $R=max_i r_i$, $d_i=R-r_i$, and $M=\rho/2$. A nonnegative cutoff $\tau$ gives the intercept $a=R-\tau/2$ and budget multiplier $\lambda=\tau/2$. The resulting certificate is
$$
H_b(\tau)=M\tau+\sum_i h_i\max(0,d_i-\tau).
$$
Given any feasible intercept and multiplier at this slope, take $\tau=\max(0,R-a+\lambda)$. Since $R\le a+\lambda$, this cutoff satisfies $\tau\le2\lambda$. Also $d_i-\tau\le a-\lambda-r_i$, so the canonical certificate is at most the original one.

The cutoff minimizes the certificate at the fixed slope exactly when
$$
\sum_{d_i>\tau}h_i\le M,qquad
\tau=0\quad\text{or}\quad M\le\sum_{d_i\ge\tau}h_i.
$$
The left and right slopes of $H_b$ are $M-\sum_{d_i\ge\tau}h_i$ and $M-\sum_{d_i>\tau}h_i$, respectively, with only the right slope needed at zero. This accounts for tied deficits, zero weights and zero budget. A minimum exists on $[0,\max_i d_i]$ because the cost is continuous and is nondecreasing beyond that interval. Minimizing over slopes with qualifying cutoffs attains the capped two-moment maximum. [Lean cutoff criterion and attained minimum](https://github.com/the-omega-institute/trureturing/blob/ba56bd9292e268d1882648d9de9f0c9c244abee0/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoff.lean#L300)

For deficits $(0,2,5)$ with weights $(7,3,1)$ and $M=2$, the weight above $2$ is $1$ and the weight at or above $2$ is $4$. Below $2$ the strictly higher deficits have weight at least $4$. Above $2$ the deficits at or above the cutoff have weight at most $1$. The unique cutoff is $2$ and its cost is $7$.

#### The reciprocal cost of cancelling ordinary mass

Let $Q_*$ be a nonzero finite measure on $[c,\infty)$ with $c>0$, and let $e$ be integrable with ordinary mass $a=\int e\,dQ_*$. Define the reciprocal distance to densities of zero ordinary mass by
$$
\inf_{\substack{h\text{ integrable}\\ \int h\,dQ_*=0}}
\int \frac{|e(w)-h(w)|}{w}\,dQ_*(w).
$$
If the essential upper endpoint is finite and equals $s$, the infimum is $|a|/s$. If every open upper tail has positive mass, the infimum is zero. [Lean distance formula](https://github.com/the-omega-institute/trureturing/blob/dc30e3bb9e2f50fb15f9627b757937f02c203d02/D5/S3/Geometry/ProbabilityTransport/ReciprocalMassDistance.lean#L282)

For a finite endpoint, a correction $u=e-h$ has $\int u\,dQ_*=a$, and
$$
|a|\le\int |u(w)|\,dQ_*(w)\le s\int\frac{|u(w)|}{w}\,dQ_*(w).
$$
For any $0<x<s$, normalize a constant on $(x,\infty)$ to give ordinary mass $a$. Its reciprocal cost is at most $|a|/x$. Let $x$ increase to $s$, or take $x$ arbitrarily large in the unbounded case. When $a=0$, use $h=e$. For $a\ne0$ and finite $s$, equality in the second inequality forces $u$ to vanish almost everywhere below $s$, so attainment requires an atom at $s$. An atom suffices by normalizing a constant there. In the unbounded case with $a\ne0$, zero distance cannot be attained because a zero reciprocal norm forces $u=0$ almost everywhere.

For an unbounded carrier, fix an integrable baseline density and compare $q$ and $t$ on a closed band $[l,r]$ with $c\le l$. The approximation stays within the original positive budget $\rho$. If $e$ has reciprocal norm at most $\rho$, remove its ordinary mass with a tail correction of reciprocal norm at most $\delta>0$, then multiply the result by $\rho/(\rho+\delta)$. The resulting error has ordinary mass zero, stays within budget, and is within reciprocal distance $2\delta$ of $e$. Each residual gap changes by at most this distance times $|t-q|$. Thus for every proposed threshold the stability criterion under ordinary mass conservation equals the unrestricted criterion. [Lean robustness equivalence](https://github.com/the-omega-institute/trureturing/blob/dc30e3bb9e2f50fb15f9627b757937f02c203d02/D5/S3/Geometry/ProbabilityTransport/ReciprocalMassDistance.lean#L220)

#### A finite approximation with original readouts

Let the finite measure $\mu$ be carried by a measurable set $S$ of positive times, with a measurable readout $F$ integrable under $\mu$. Use $N\ge1$ time bins with endpoints $a q^{2i}$, where $a>0$ and $q\ge1$, and $M\ge1$ readout bins with endpoints $b+j\eta$, of width $\eta$. For strictly increasing cuts, each internal endpoint is assigned to the bin starting there and both outer endpoints are included. Coincident cuts assign the singleton window to the last bin. A negative readout width gives an empty window. Write $A$ for the points of $S$ that lie in the time window and have readout in the readout window.

For every occupied pair of bins choose one representative time in that cell. Assign each point of $A$ to its cell's representative, and use a single fixed time $v\in S$ outside $A$. This gives a measurable map $Q$ and a graph coupling of $\mu$ with its image $Q_\#\mu$. The readout at each image site is its original value under $F$. Assume that whenever two occupied cells have strictly increasing time indices, their readout indices are ordered in one consistent direction. Monotone and antitone readouts on $A$ satisfy this condition. For decreasing order, reverse the numbering of the readout bins so that the readout indices are nondecreasing across distinct time bins. Thus the sum of the two indices distinguishes occupied cells. It ranges from zero to at most $N+M-2$, so there are at most $N+M-1$ central representatives and at most $N+M$ sites including the fixed outside time.

In one time bin, the ratio of the smaller time to the larger one is at least $q^{-2}$. The absolute readout difference in one readout bin is at most $\eta$. The same coupling therefore gives the bounds
$$
C_0=\Delta\big[(1-q^{-2})\mu(A)+\int_{A^c}\frac{|w-v|}{\max(w,v)}\,d\mu(w)\big],\qquad
D_0=\Delta\left[\eta\mu(A)+\int_{A^c}|F(w)-F(v)|\,d\mu(w)\right].
$$
A fixed positive tolerance $\epsilon$ gives an error at most $D_0+\dfrac{C_0}{\epsilon+C_0}\max(M_{\mathrm{read}}-D_0,0)$ in the homogeneous readout optimum. First increase $D$ to $D_0$ in the preceding same-tolerance bound. Write the result as $D_0+\frac{C}{\epsilon+C}\bigl(M_{\mathrm{read}}-D_0\bigr)$ and bound the positive part of its second term using $C\le C_0$. [Finite graph coupling on original sites](lean:D5/S3/Geometry/ProbabilityTransport/OrderedJointQuantization.exists_geometric_graph)

For time bins $[1,4)$ and $[4,16]$ and readout bins $[0,1)$ and $[1,2]$, give unit masses to the allowed times $1,3,16,32$ and use $F(w)=\min(2,(w-1)/2)$. The first three times have readouts $0,1,2$ and the occupied pairs are $(0,0),(0,1),(1,1)$. Every map that keeps each of these three times in its own joint cell uses at least three sites. With fixed outside time $3$, each of the central atoms stays in place and the atom at $32$ moves to $3$. The integrated relative time cost is $29/32$ and the integrated absolute readout cost is $1$. The three-site lower bound applies to cell-preserving maps. The site budget and the two distortion bounds still have to be estimated along the actual weighted family at the required precision.

#### Readout distortion on a strict tail with one site

Use the reference ordinate law $P_0$ from [logarithmically damped ordinate recovery](#ou-rh-log-ordinate-recovery). Fix $s>2$ and let $S$ contain $P_0$-almost every ordinate. The strict tail $u>H$ is sent to one site, so its readout cost for a mark $r$ is $A_s(H,r)=\int_{u>H}|F_s(u)-r|\,dP_0(u)$. Use the original $P_0$ weights. Write $W_s(H)=\int_{u>H}F_s(u)\,dP_0(u)$ and $E_s(H)=5(\log H)^{1-s}/(\pi M)$, where $M$ is the paired Li normalization above.

::: {.theorem #thm-ou-rh-strict-tail-anchor title="One-site absolute readout cost on the strict reference tail" lean="D5/S3/Weil/ZetaTail/TailAnchorDistortion.referenceLaw_tail_anchor_bounds"}
For all sufficiently large $H$, every real $r$ satisfies $A_s(H,r)\ge W_s(H)-E_s(H)$. There is an allowed $v\in S\cap(H,4H]$ with $A_s(H,F_s(v))\le W_s(H)+E_s(H)$.
:::

::: proof
The strict mass $m(H)=P_0((H,\infty))$ satisfies $m(4H)/m(H)\to1/4$. Thus for large $H$, at least half the mass is in $(H,4H]$. The readout increases on this tail. Set $b=F_s(4H)$ and compare the absolute deviation about $r$ with the excess $(F_s-b)_+$. For $r\le b$ the absolute deviation dominates pointwise. For $r>b$ it exceeds the excess by at least $r-b$ where $F_s\le b$ and by at least $-(r-b)$ elsewhere. Integrating and using the half-mass bound gives $A_s(H,r)\ge W_s(H)-b\,m(H)$. The band $(H,4H]$ has positive mass and meets $S$. Its selected readout lies in $[0,b]$, so the triangle inequality gives $A_s(H,F_s(v))\le W_s(H)+b\,m(H)$. For large $H$, the strict mass expansion gives $m(H)\le(5/4)\log H/(\pi M H)$. Since $F_s(4H)\le 4H/(\log H)^s$, the product $b\,m(H)$ is at most $E_s(H)$.
:::

Let $d_s(H)$ be the infimum of $A_s(H,F_s(v))$ over allowed sites $v\in S$, using the extension of $F_s$ below the high-ordinate range. The bounds and the [strict tail moment expansion](#thm-ou-rh-log-tail-two-terms) give
$$
d_s(H)=\frac{(\log H)^{2-s}}{\pi M(s-2)}+O\big((\log H)^{1-s}\big).
$$
For $L=\log(1/\epsilon)$ and $H=\epsilon^{-\kappa}$ with fixed $\kappa>0$, the optimal cost has order $L^{2-s}$, so a single tail site at this cutoff cannot give $o(L^{1-s})$ absolute readout distortion. For any choice $H=H(\epsilon)\to\infty$, the best one-site cost is $o(L^{1-s})$ exactly when $\log H/L^{(s-1)/(s-2)}\to\infty$. Indeed the normalized leading term is a positive constant times $\big(\log H/L^{(s-1)/(s-2)}\big)^{-(s-2)}$. An allowed site in the stated band achieves the same order of cost. The estimate concerns the positive reference measure on the ordinate tail. Joint survival error, multiple tail sites and the constrained signed-profile optimum require separate estimates.

#### A necessary number of tail sites

Fix the same $s>2$. For a nonempty finite set $\Gamma\subset\mathbb R$ of marks, let $n=|\Gamma|$ and write $D_s(H,\Gamma)=\int_{u>H}\min_{r\in\Gamma}|F_s(u)-r|\,dP_0(u)$. This is the smallest readout cost for a map using those marks on the tail, since the nearest mark minimizes the integrand at each ordinate.

::: {.theorem #thm-ou-rh-strict-tail-finite-sites title="Uniform lower bound for finite strict-tail grids" lean="D5/S3/Weil/ZetaTail/TailFiniteSites.referenceLaw_tail_finite_sites_lower"}
There is a constant $C_s>0$ such that for all sufficiently large $H$ and every nonempty finite $\Gamma$,
$$
D_s(H,\Gamma)\ge W_s(H)-C_s n\,(\log H)^{1-s}.
$$
:::

::: proof
For a mark $r$, bound its positive saving over the zero mark by $g_r(u)=(F_s(u)-|F_s(u)-r|)_+$. For $r\le0$ this is zero on the tail. For $r>0$ it is at most $r$ and can be positive only when $F_s(u)>r/2$. Put $R=r/2$, $B=\max(H,R)$ and $T=\max(H,R(\log B)^s)$. For large $H$ the condition $F_s(u)>R$ with $u>H$ implies $u>R$, since $(\log u)^s\ge1$. Thus $u>B$ and $u>R(\log B)^s$, so $u>T$. The strict mass bound gives $\int_{u>H}g_r\,dP_0\le r\,m(T)=O(r\log T/T)$. When $T=H$, use $R(\log B)^s\le H$ and $B\ge H$. Otherwise $T=R(\log B)^s$, and $\log T=\log R+s\log\log B\le(1+s)\log B$. Both cases bound the saving by $C_s(\log H)^{1-s}$ uniformly in $r$. The sum of the positive savings dominates the gain from choosing the nearest mark. Integrating that sum gives the bound.
:::

Write $a_s=1/(\pi M(s-2))$ and $\ell=\log H$. The moment expansion now gives $D_s(H,\Gamma)/\ell^{1-s}\ge a_s\ell-C_s n-O(1)$. If the site budget is at least one and grows as $o(\ell)$, the infimal distortion over allowed grids within that budget is asymptotic to $a_s\ell^{2-s}$. The lower bound holds for all grids and the preceding one-site construction supplies a matching upper bound. For $H=\epsilon^{-\kappa}$ with fixed $\kappa>0$, any grids meeting $D_s(H,\Gamma)=o((\log(1/\epsilon))^{1-s})$ must satisfy $\liminf_{\epsilon\downarrow0}n/\log(1/\epsilon)\ge a_s\kappa/C_s$.

The same estimate can be applied on a farther tail. Choose $B_s\ge0$ to bound the remainder in the normalized inequality and put
$$
\ell_*=\max\left\{\ell,\ 1+\frac{2(C_s n+B_s)}{a_s}\right\}.
$$
Use the same grid above $T=\exp(\ell_*)\ge H$. There $C_s n+B_s\le a_s\ell_*/2$, and the integrand is nonnegative on the portion below $T$. This gives $D_s(H,\Gamma)\ge (a_s/2)\ell_*^{\,2-s}$. With $H=\epsilon^{-\kappa}$ and $L=\log(1/\epsilon)$, the necessary condition strengthens to $n/L^{(s-1)/(s-2)}\to\infty$. Indeed the lower bound divided by $L^{1-s}$ is a positive constant times $(\ell_*/L^{(s-1)/(s-2)})^{2-s}$, and the second argument of the maximum defining $\ell_*$ is $(2C_s/a_s)n+O(1)$. The next subsection gives a matching budget when $2<s<3$.

#### A matching site budget for $2<s<3$

::: {.theorem #thm-ou-rh-strict-tail-adaptive-sites title="An adaptive grid of original tail sites" lean="D5/S3/Weil/ZetaTail/TailAdaptiveSites.referenceLaw_tail_adaptive_sites_upper"}
Fix $2<s<3$ and let $S$ contain $P_0$-almost every ordinate. There is a constant $K_s>0$, uniform over $S$, such that for all sufficiently large $H$, all $Y\ge\log H$ and $0<\theta\le1$, a measurable map $Q$ on the real line taking values in at most $K_sY/\theta+1$ sites in $S\cap(H,\infty)$ satisfies
$$
\int_{u>H}|F_s(u)-F_s(Q(u))|\,dP_0(u)
\le K_s(1+\theta)Y^{2-s}.
$$
:::

The threshold for $H$ may depend on $S$. To require actual zero ordinates as sites, intersect $S$ with their set. The reference law is a reweighted sum of point masses at those ordinates, so this intersection still has full measure. All selected sites lie above the positive cutoff.

::: proof
Double the band starts $b_j=2^j\log H$ up to the first terminal height $b_N\ge Y$, so $b_N\le2Y$. In each band $(b_j,2b_j]$ in log height, use cells of width at most $d_j=\theta(b_j/Y)^r$, where $r=(s-1)/2$. A cell is open on the left and closed on the right, including when the right endpoint is an atom. Select an allowed ordinate in each cell that meets $S$ and use the anchor from the one-site bound for the strict tail beyond $\exp(b_N)$. The assignment is constant on each cell, and unrepresented cells have zero $P_0$ mass. The anchor costs $O_s(Y^{2-s})$ on the outer tail.

For $w\ge s$, the derivative of $\log F_s(e^w)=w-s\log w$ lies in $[0,1]$. In a cell of width $d_j\le1$, the error is at most $(e^{d_j}-1)F_s(u)\le2d_jF_s(u)$. The first moment above $e^{b_j}$ bounds the band's cost by $O_s(d_jb_j^{2-s})$. There are at most $2b_j/d_j$ cells, since $b_j\ge1$. Both $b_j/d_j=(Y^r/\theta)b_j^p$ and $d_jb_j^{2-s}=(\theta/Y^r)b_j^p$ use $p=(3-s)/2>0$. The finite sum of $b_j^p$ is $O_s(Y^p)$, giving both bounds.
:::

At $H=\epsilon^{-\kappa}$ with fixed $\kappa>0$, put $L=\log(1/\epsilon)$. If the budget $n$ satisfies $n/L^{(s-1)/(s-2)}\to\infty$, take $\theta=1$ and $Y=n/(2K_s)$. Eventually $Y\ge\log H$ and $K_sY+1\le n$. The error divided by $L^{1-s}$ is bounded by $2K_s(Y/L^{(s-1)/(s-2)})^{2-s}$, which tends to zero. Together with the farther-tail lower bound, this gives a necessary and sufficient budget condition for the stated absolute readout precision when $2<s<3$. The next subsection treats the endpoint $s=3$. Joint survival error and the constrained signed-profile optimum require further estimates.

#### The critical exponent $s=3$

::: {.theorem #thm-ou-rh-strict-tail-critical-sites title="An upper bound at the critical exponent" lean="D5/S3/Weil/ZetaTail/TailCriticalSites.referenceLaw_tail_critical_sites_upper"}
Let $S$ have full $P_0$ measure. For all sufficiently large $H$ and every $Y\ge\log H$, put $J=\lceil\log_2(Y/\log H)\rceil$. There is a measurable map into at most $C Y(1+J)^2+1$ sites in $S\cap(H,\infty)$ with
$$
\int_{u>H}|F_3(u)-F_3(Q(u))|\,dP_0(u)\le C/Y.
$$
The constant $C$ is uniform in $S,H,Y$. The threshold for $H$ can depend on $S$.
:::

As in the subcritical case, intersect $S$ with the original ordinate set to require every site to be an original ordinate. The intersection still has full $P_0$ measure.

::: proof
As in the subcritical construction, use logarithmic bands with starts $b_j=2^j\log H$. The $J$ bands end at the first $b_J\ge Y$. For $0\le j<J$ take cell widths bounded by $d_j=b_j/[Y(1+J)]\le1$. Rounding the cell count up costs at most $2Y(1+J)$ sites per band. The strict first moment above $\exp(b_j)$ is $O(b_j^{-1})$, so the bound $2d_j F_3(u)$ within a cell gives error $O(1/[Y(1+J)])$ per band. Select representatives in the allowed set, use left-open and right-closed cells, and use one tail anchor above $\exp(b_J)$. Its error is $O(b_J^{-1})\le O(Y^{-1})$. When $J=0$, this anchor covers the entire strict tail.
:::

At $H=\epsilon^{-\kappa}$ with fixed $\kappa>0$, let $L=\log(1/\epsilon)$ and $q=n/[L^2(\log L)^2]$. If $q\to\infty$, choose $Y=L^2\min(L,\sqrt q)$. Since $Y\le L^3$, the band count is $O(\log L)$. The required site count divided by $n$ is $O(q^{-1/2})+1/n$, and the distortion divided by $L^{-2}$ tends to zero since $\min(L,\sqrt q)\to\infty$. To test necessity, the lower bound must account for the distortion across logarithmic bands that share one site budget.

#### The matching lower bound at $s=3$

::: {.theorem #thm-ou-rh-strict-tail-critical-sites-lower title="Necessity of the logarithmic factor" lean="D5/S3/Weil/ZetaTail/TailCriticalSitesLower.referenceLaw_tail_critical_sites_lower"}
Fix $\kappa,K>0$. There is a constant $c_{\kappa,K}>0$ such that, with $L=\log(1/\epsilon)$ and $H=\epsilon^{-\kappa}$, every measurable map $Q$ taking values in a set of at most $K L^2(\log L)^2$ real sites strictly above $H$ satisfies the following bound for all sufficiently small $\epsilon$.

$$
\int_{u>H}|F_3(u)-F_3(Q(u))|\,dP_0(u)\ge c_{\kappa,K}L^{-2}.
$$

This includes the case where every site must be an original ordinate.
:::

::: proof
Write $M_3(E)=\int_E F_3(u)\,dP_0(u)$. The cumulative zero count with its $O((\log u)^2)$ remainder bounds the count on $(u,v]$ by a constant times $(v-u)\log u+(\log u)^2$ for sufficiently large $u$ and $u\le v\le2u$. Each unit of that count contributes at most a constant times $1/[u(\log u)^3]$ to $M_3$. In a log-height band $(b,2b]$, a window of radius $r\le1/4$ around a site's log height therefore has weighted mass $O(r/b^2+e^{-b/2}/b)$. The core $(5b/4,7b/4]$ in log height has weighted mass at least a constant times $1/b$, by subtracting the two strict tail moments at its endpoints.

For the $m$ sites inside a band, remove their windows with $r=\min(1/4,\eta b/(m+1))$, where $\eta>0$ is sufficiently small. The widths remove at most a quarter of the lower bound on core mass. The count remainder removes at most another quarter for large $L$, since $b\ge \kappa L$ and the total site budget is polynomial in $L$. Points in the remaining core are separated by at least $r$ in log height from every site. Sites outside the band are separated by the core's margin. For log heights above 6, the derivative of $\log F_3(e^w)$ is at least $1/2$, which gives pointwise error at least $rF_3(u)/4$ on the remaining core. The band's contribution is thus bounded below by a constant times $1/(b+m+1)$.

Take $J=\lfloor\log_2 L\rfloor$ bands with starts $b_j=\kappa L\,2^j$ for $0\le j<J$. Their starting heights sum to at most $\kappa L^2$, and the site counts $m_j$ sum to at most the total budget $n$. The sum of $1/(b_j+m_j+1)$ is at least $J^2/(\kappa L^2+n+J)$ by Cauchy–Schwarz. Under the stated budget this is bounded below by a positive multiple of $L^{-2}$. The Lean kernel checks the full proof.
:::

The upper bound and this lower bound give a necessary and sufficient budget condition $n/[L^2(\log L)^2]\to\infty$ for absolute distortion $o(L^{-2})$ at $s=3$. For necessity, failure of divergence gives a subsequence with bounded budget ratio and hence normalized distortion bounded away from zero. The next estimate controls readout distortion and survival error together at the critical cutoff.

#### Joint errors at the critical cutoff

Let $w(u)=a\sqrt{1+B^2/u^2}$ be the sector time for $a,B>0$. One assignment $Q$ sends each tail ordinate to both the readout $F_3(Q(u))$ and the sector time $w(Q(u))$. The same graph coupling then controls absolute readout distortion and the survival error.

::: {.theorem #thm-ou-rh-strict-tail-critical-sites-joint title="One finite grid meets both critical error requirements" lean="D5/S3/Weil/ZetaTail/TailCriticalJointSites.referenceLaw_tail_critical_sites_joint"}
Put $\epsilon=e^{-L}$ and $H=e^{L/3}$. Let the allowed set of sites $S$ have full $P_0$ measure. Suppose the integer budget $n(L)$ satisfies $n(L)/[L^2(\log L)^2]\to\infty$. For each $\delta>0$ and all sufficiently large $L$, there is one measurable assignment $Q$ taking values in at most $n(L)$ sites in $S\cap(H,\infty)$ and satisfying both

$$
\int_{u>H}|F_3(u)-F_3(Q(u))|\,dP_0(u)\le\delta/L^2,
\qquad
\int_{u>H}\frac{|w(u)-w(Q(u))|}{\max(w(u),w(Q(u)))}\,dP_0(u)
\le\delta\epsilon/L .
$$

The source ordinate set is an admissible choice of $S$. The sector-time bound also holds for $B=0$, when the sector time is constant at $a$.
:::

::: proof
Split the strict tail at $R=HL$. Cover $(H,R]$ with left-open, right-closed logarithmic cells of width at most $d=1/[L^2\log L]$ and select a representative in each cell that contains an allowed site. The near mesh uses $O(L^2(\log L)^2)$ sites and the within-cell readout bound gives error $O(d/\log H)$. Use the critical readout grid on $(R,\infty)$. With $q=n(L)/[L^2(\log L)^2]$ and $Y=L^2\min(L,\sqrt q)$, the far readout error is $O(1/Y)$ and the two site counts together eventually fit within $n(L)$.

Rationalizing the square-root difference bounds the relative sector-time error by $(B^2/2)|u^{-2}-Q(u)^{-2}|$. This is at most $B^2d/H^2$ in a near cell and $B^2/(2R^2)$ in the far tail. Multiply each bound by its strict tail mass using $P_0((v,\infty))=O(\log v/v)$. Their sum is $O_B(\epsilon/(L\log L))$. The Lean kernel checks the full proof.
:::

Use the unnormalized strict-tail measure $\mu=P_0|_{(H,\infty)}$. Push $\mu$ forward by $u\mapsto(w(u),w(Q(u)))$ to couple the marginals $w_\#\mu$ and $(w\circ Q)_\#\mu$. For $B>0$, the readout on both marginals is $F_3$ composed with the inverse $u=aB/\sqrt{w^2-a^2}$. With fixed cap $\Delta$ and nonnegative part budgets, the same-tolerance comparison bounds the difference of the two values with homogeneous constraints and zero signed mass by $D+(C/\epsilon)M$. Here $D,C$ are the two distortion integrals scaled by $\Delta$, and $M$ is the larger first absolute readout moment scaled by $\Delta$. The source moment is $O(L^{-1})$, and the target moment is at most the source moment plus the absolute distortion. Thus $M=O(L^{-1})$, and the two distortion rates yield a value difference of $o(L^{-2})$ at tolerance $\epsilon$. A prescribed external residual and lower cutoffs require additional estimates. [Same-tolerance comparison](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.same_tolerance)

#### A sector-time error floor below the critical cutoff

Lowering the cutoff retains more variation in sector time. The first fixed-ratio interval of the tail already supplies a lower bound for the sector-time error of any joint assignment.

::: {.theorem #thm-ou-rh-strict-tail-subcritical-sector-lower title="A fixed budget multiple leaves a positive normalized sector-time error" lean="D5/S3/Weil/ZetaTail/TailSubcriticalSectorLower.referenceLaw_tail_subcritical_sector_lower"}
Fix $1/4<\kappa<1/3$ and $a,B,K>0$. Set $H=e^{\kappa L}$ and $w(u)=a\sqrt{1+B^2/u^2}$. There is a constant $C>0$ such that for all sufficiently large $L$, every integer budget $n\le K e^{(1-3\kappa)L}L^2$ and every measurable assignment $Q$ to at most $n$ sites in $[H,\infty)$ satisfy

$$
\int_{u>H}\frac{|w(u)-w(Q(u))|}{\max(w(u),w(Q(u)))}\,dP_0(u)
\ge C\,e^{-L}/L .
$$

The integral uses the strict tail with its original mass. Sites may be chosen from the original ordinates.
:::

::: proof
The interval $(H,2H]$ has mass bounded below by a positive multiple of $(\log H)/H$. Remove a window of radius proportional to $H/(n+1)$ around each site. After summing, the discrete count remainder divided by the band mass is bounded by a constant times $(n+1)\log H/H$. This ratio tends to zero under the budget because $4\kappa-1>0$. The surviving mass still has order $(\log H)/H$, and each surviving ordinate is separated from its assigned site. The difference of reciprocal squares and rationalization of the square roots bound the relative sector-time difference below pointwise by a positive multiple of $1/[H^2(n+1)]$. Multiplication gives the floor of order $(\log H)/[H^3(n+1)]$. The full proof is checked by the Lean kernel.
:::

A relative sector-time error of $o(e^{-L}/L)$ therefore requires $n/[e^{(1-3\kappa)L}L^2]\to\infty$. The same bound applies to assignments that also meet the absolute readout error requirement. The optimum with a prescribed external residual has its own lower-bound question.

#### A joint site budget below the critical cutoff

Below the critical cutoff, the sector-time error determines the required budget. On a bounded height interval, a common refinement of the logarithmic and reciprocal-square grids controls both costs on the same assignment.

::: {.theorem #thm-ou-rh-strict-tail-subcritical-joint title="The joint error budget below the critical cutoff" lean="D5/S3/Weil/ZetaTail/TailSubcriticalJointSites.referenceLaw_tail_subcritical_sites_joint_iff"}
Fix $1/4<\kappa<1/3$ and $a,B>0$. Set $H=e^{\kappa L}$ and let the allowed site set $S$ have full $P_0$ measure. For every $\delta>0$ and all sufficiently large $L$, there is a measurable assignment to at most $n(L)$ sites in $S\cap(H,\infty)$ whose absolute readout distortion is at most $\delta/L^2$ and whose integrated relative sector-time error is at most $\delta e^{-L}/L$ if and only if

$$
\frac{n(L)}{e^{(1-3\kappa)L}L^2}\longrightarrow\infty .
$$

The relative sector-time integrand is $|w(u)-w(Q(u))|/\max(w(u),w(Q(u)))$. Both integrals use the unnormalized strict tail of $P_0$. The allowed set $S$ can be the original ordinates.
:::

::: proof
Necessity follows from the sector-time lower bound. For sufficiency split the strict tail at $R=e^{L/3}$. On $(H,R]$, use a logarithmic grid of width $L^{-2}$ for the readout and a uniform grid in $H^2/u^2$ for sector time. Both labels can be ordered monotonically by height, so the number of occupied intersections is bounded by the sum of the cell counts up to a fixed additive constant. Choose an allowed point in each occupied intersection. The logarithmic grid costs $O(L^3)$ sites. A reciprocal-square grid with $m$ cells bounds the near sector-time error by a constant times $(\log H)/(mH^3)$. With $m=\lfloor n(L)/3\rfloor$, this is $o(e^{-L}/L)$. Relative readout variation within a cell is $O(L^{-2})$. Multiplying by the near first readout moment gives absolute distortion $O(L^{-3})$. On $(R,\infty)$ apply the critical cutoff theorem with the same budget of $m$ sites. That budget eventually also covers the near logarithmic cells, so the combined assignment meets the total budget. The full proof is checked by the Lean kernel.
:::

The budget controls both coupling costs for $1/4<\kappa<1/3$ and $B>0$.

#### A joint site budget at and below the quarter cutoff

At lower cutoffs, retaining the actual low ordinates exactly gives a sufficient budget with a different dependence on $L$.

::: {.theorem #thm-ou-rh-strict-tail-quarter-joint-upper title="A sufficient joint site budget at and below the quarter cutoff" lean="D5/S3/Weil/ZetaTail/TailQuarterJointSites.referenceLaw_tail_quarter_sites_joint_upper"}
Fix $0<\kappa\le 1/4$, $a>0$, and real $B$. Let $S$ be a measurable set of full $P_0$ measure. If
$$
\frac{n(L)}{e^{L/4}L^{5/4}}\longrightarrow\infty ,
$$
then for each $\delta>0$ and all sufficiently large $L$, one measurable assignment $Q$ to at most $n(L)$ sites in $S\cap(e^{\kappa L},\infty)$ attains absolute readout distortion at most $\delta/L^2$ and integrated relative sector-time error at most $\delta e^{-L}/L$. Both costs use the same integrands as above and the original mass of the strict tail.
:::

::: proof
Write $H=e^{\kappa L}$, $R=e^{L/4}L^{1/4}$, and $m=\lfloor n(L)/9\rfloor$. Fix each actual ordinate in $(H,R]$. The cumulative zero count bounds the number of these ordinates by $O(R\log R)$, which is $O(e^{L/4}L^{5/4})$. On $(R,e^{L/3}]$, refine logarithmic cells of width $L^{-2}$ with $m$ equal cells in $R^2/u^2$. The readout error is $O(L^{-3})$. The sector-time error is $O((\log R)/(mR^3))$. Since $R^4=e^LL$ and $m/(R\log R)\to\infty$, the latter is $o(e^{-L}/L)$. Above $e^{L/3}$, the critical joint theorem applies with $m$ sites. The three ranges assemble into one measurable assignment within budget.
:::

::: {.theorem #thm-ou-rh-strict-tail-quarter-joint-iff title="The sharp joint budget under separation of actual ordinates" lean="D5/S3/Weil/ZetaTail/TailQuarterJointSites.referenceLaw_tail_quarter_sites_joint_iff"}
Fix $0<\kappa\le 1/4$ and $a,B>0$. Suppose some $s>0$ gives at least $sR\log R$ actual ordinates in $(R,2R]$ with pairwise distance at least $1/\log R$ for every sufficiently large $R$. Then the budget condition above is necessary and sufficient for both errors, with any allowed set of full $P_0$ measure.
:::

::: proof
If the budget ratio stays bounded along an unbounded sequence, take $R=Ae^{L/4}L^{1/4}$ with a sufficiently large fixed $A$. In the coordinate $u^{-2}$ the selected ordinates have pairwise separation bounded below by a positive multiple of $R^{-3}/\log R$. Give each site a neighborhood of less than half that radius in this coordinate. Each site can cover at most one selected ordinate, so a positive fraction remain outside all the neighborhoods. Each contributes a mass bounded below by a positive multiple of $R^{-2}$ and a relative time error bounded below by a positive multiple of $R^{-3}/\log R$. Their total contribution is at least a positive multiple of $R^{-4}$, which has order $e^{-L}/L$ along that sequence. For sufficiency, any full-measure allowed set contains a measurable full-measure subset, to which the upper bound applies.
:::

The uniform unit-band bound proved below discharges the separation hypothesis. Write $L=\log T>0$. On $[0,1]$ the triangular weight $2(1-\alpha)$ lies between $0$ and $2$. The term $CLe^{-2L\alpha}$ therefore contributes at most $C(1-e^{-2L})\le C$ to the weighted integral, and the constant contributes $C$ because the triangular weight integrates to $1$. The triangular average is at most $2C$ for every $T\ge2$.

At \(T=2R\), integration turns each cosine into a nonnegative squared sinc. The product with the Lorentz weight is uniformly positive for \(|\gamma-\gamma'|\le2/\log R\). The triangular average therefore bounds the ordered close-pair count by \(O(R\log R)\), with multiplicity. Choose a maximal \(1/\log R\)-separated set of heights in \((R,2R]\). It covers the other heights within \(1/\log R\). Two zeros assigned to the same center lie within twice that distance. Cauchy–Schwarz bounds the square of the total multiplicity by the center count times the close-pair count. The dyadic zero count then gives \(\Omega(R\log R)\) distinct centers, supplying exactly the separation needed above. The optimum with a prescribed external residual requires a separate estimate. [Actual ordinate packing](lean:D5/S3/Weil/ZeroData/MeanSpacingOrdinatePacking.actual_ordinate_packing_of_bounded_triangular_average)

One step in the unit-band estimate follows from the zero count in unit-height windows. Take $T>1$ and any real $y$. Write $P_{T,y}(t)=\sum_{0<\gamma_j\le T}m_j e^{iy\gamma_j}p_{\gamma_j}(t)$, where $p_\gamma(t)=1/(\pi(1+(t-\gamma)^2))$. Outside $[0,T]$, group the centers in unit bins measured from the nearer endpoint. Successive reciprocal differences majorize the Cauchy kernels and bound the norm at distance $d$ by $O(\log(T+3)/(1+d))$, uniformly in $y$. Squaring and integrating shows that the whole Lorentz pair sum exceeds $2\pi\int_0^T|P_{T,y}(t)|^2\,dt$ by a nonnegative term of order at most $\log^2(T+3)$. If the multiplicity in each unit window $(t,t+1]$ is at most $A\log(t+3)$, with the same $A\ge1$ for every $t\ge0$, the difference is at most $4\pi(4A/\pi)^2\log^2(T+3)$. The estimate includes the upper endpoint and counts analytic multiplicities. For the zeta spectrum, the canonical unit-window count supplies the bound and the frozen critical-line theorem reduces the complex denominators in Lemma 4 to these real Cauchy denominators. [Cauchy energy at the finite cutoff](lean:D5/S3/Analytic/Oscillation/MontgomeryCauchyLocalization.montgomery_sub_cauchy_cutoff_energy) · [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Lemmas 3–4](https://arxiv.org/html/2306.04799v1#Thmlem4)

The interior calculation can use all the signed ordinates. For $T\ge2$, group the omitted positive ordinates between $T$ and $2T$ by their distance from $T$ and the reflected negative ordinates up to height $2T$ by their distance from $0$. On $0\le t\le T$ the two near contributions are bounded by constants times $\log(T+3)/(1+T-t)$ and $\log(T+3)/(1+t)$. Ordinates of greater absolute height contribute $O(\log(T+3)/T)$ by the inverse-square tail estimate. The finite sum is uniformly $O(\log(T+3))$ on the interval. Multiplying the pointwise error by the sum of the two norms and integrating gives an energy error $O(\log^3(T+3))$. The bound allows independent complex coefficients on the two signs as long as their norms do not exceed the corresponding multiplicities. [Signed Cauchy comparison](lean:D5/S3/Analytic/Oscillation/MontgomeryCauchyInterior.signed_cauchy_cutoff_energy)

In the zeta application, conjugation pairs the two signs and preserves analytic multiplicity. With $x\ge1$ and $y=\log x$, the frozen critical-line theorem sets $\delta=\Re\rho-1/2$ to zero in Lemma 4. Its full zero sum is then $2\pi$ times the signed density sum. If $L(x,T)$ is the integral of the squared modulus of the paper's full sum on $[0,T]$, the unnormalized Lorentz pair sum $\sum_{0<\gamma,\gamma'\le T} m_\gamma m_{\gamma'}\cos((\gamma-\gamma')\log x)\,4/(4+(\gamma-\gamma')^2)$ differs from $L(x,T)/(2\pi)$ by at most a constant times $\log^3(T+3)$, uniformly in $x$. [Full zero energy](lean:D5/S3/Analytic/Oscillation/MontgomeryCauchyInterior.actual_montgomery_full_zero_energy) · [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Lemma 4](https://arxiv.org/html/2306.04799v1#Thmlem4)

The arithmetic expression uses the shifted test $k_{x,t}(u)=e^{-|u-\log x|}e^{-itu}$ for $x\ge1$ and real $t$. With $h(z)=\int_{\mathbb R}k_{x,t}(u)e^{izu}\,du$ on the strip needed below, the frozen critical-line theorem identifies the spectral parameter of a nontrivial zero with its real ordinate $\gamma$. Thus $h(\gamma)=2e^{i(\gamma-t)\log x}/(1+(\gamma-t)^2)$. Its sum, counted with analytic multiplicity, differs from the signed zero sum above by the common phase $e^{-it\log x}$ and has the same squared modulus. [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Write $\psi$ for the digamma function and $m_\rho$ for the analytic multiplicity of a nontrivial zero. The exact identity is
$$
\sum_\rho m_\rho h(\operatorname{Im}\rho)
=h(i/2)+h(-i/2)
-\sum_{n\ge1}\frac{\Lambda(n)}{\sqrt n}\min(n/x,x/n)e^{-it\log n}
-\sum_{n\ge1}\frac{\Lambda(n)}{xn\sqrt n}e^{it\log n}
+\frac1{2\pi}\int_{\mathbb R}h(r)\bigl(\Re\psi(1/4+ir/2)-\log\pi\bigr)\,dr.
$$
The zero and both prime series converge absolutely, and the Gamma integrand is integrable. Approximation by compactly supported smooth tests preserves an exponential envelope in the test variable and a reciprocal-square envelope in the real Fourier variable at fixed $x,t$. These bounds justify passage to the limit in the compact-test formula. The arithmetic mean square requires further estimates of the right-hand terms as $x$ and $T$ vary. [Full Montgomery explicit formula](lean:D5/S3/Weil/ZetaExplicit/MontgomeryFullFormula.full_montgomery_explicit_formula) · [Lemma 1](https://arxiv.org/html/2306.04799v1#Thmlem1)

For the arithmetic side of the unit-band estimate, take any natural cutoff $N$, real $T\ge2$, and complex coefficients $a_n$. The finite polynomial $P_N(t)=\sum_{n=1}^N a_n e^{-it\log n}$ satisfies
$$
\int_0^T |P_N(t)|^2\,dt\le 32\pi\sum_{n=1}^N(T+n)|a_n|^2.
$$
The Fejér kernel at scale $1/T$ is at least $1/(8\pi T)$ on $[0,T]$. Its triangular Fourier transform removes pairs with $|\log m-\log n|>1/T$. For a fixed positive integer $n$, a contributing $m$ satisfies $|m-n|\le2n/T$, so the row contains at most $1+4n/T$ integers. Pair symmetry and $2|a_ma_n|\le |a_m|^2+|a_n|^2$ give the length weight. [Finite Dirichlet mean-square bound](lean:D5/S3/Analytic/Asymptotics/DirichletLengthMeanSquare.length_weighted_mean_square)

If $\sum_{n\ge1}|a_n|$ and $\sum_{n\ge1}(T+n)|a_n|^2$ converge, the first sum bounds all partial polynomials on $[0,T]$. Dominated convergence passes the finite inequality to the full series.

For the positive log-prime series, put $a_x(n)=\Lambda(n)\min(n/x,x/n)/\sqrt n$ for $n\ge1$. The uniform estimate is
$$
\int_0^T\left|\sum_{n\ge1}a_x(n)e^{-it\log n}\right|^2\,dt
\le 288\pi(\log 4+4)(T+x)\log(2x),\qquad x\ge1,\ T\ge2.
$$
The finite Dirichlet bound weights $|a_x(n)|^2$ by $T+n$. Chebyshev's cumulative von Mangoldt bound controls the head $n\le x$ and each shell $2^k x<n\le2^{k+1}x$. The shell bounds form a convergent geometric sum with a linear factor in $k$. Absolute convergence gives one integrable majorant for all partial polynomials on the interval, which transfers the finite-cutoff estimate to the series. Equation (2.19) gives a more precise asymptotic for the full energy when $T$ is large and $1\le x\le T$. [Forward prime mean square](lean:D5/S3/Weil/ZetaExplicit/MontgomeryForwardPrimeEnergy.positive_prime_mean_square) · [Equation (2.19)](https://arxiv.org/html/2306.04799v1#S2.E19)

For the Gamma integral, write $g(r)=\Re\psi(1/4+ir/2)-\log\pi$. At every real height $t$ and scale $x\ge1$,
$$
\left|\frac{1}{2\pi}\int_{\mathbb R}h(r)g(r)\,dr-\frac{g(t)}{x}\right|
\le \frac{1}{\pi}\int_{\mathbb R}\frac{8+\log(1+2|u|)}{1+u^2}\,du.
$$
Fourier inversion evaluates the integral of $h$ against $dr/(2\pi)$ as $k_{x,t}(0)=\exp(-|\log x|)=1/x$. This identity at $x\ge1$ puts the difference $g(r)-g(t)$ inside the integral. The Binet bound and the two ratios of the digamma argument norms bound this difference by $8+\log(1+2|r-t|)$. The exact modulus $|h(r)|=2/(1+(r-t)^2)$ gives the common integrable majorant after translating by $t$. The remainder bound is uniform in scale and height. [Centered Gamma bound](lean:D5/S3/Weil/ZetaExplicit/MontgomeryGammaRemainder.centered_gamma_integral_bound) · [Digamma asymptotics](https://dlmf.nist.gov/5.11.E2)

For the two pole values, the denominators of $h(i/2)$ and $h(-i/2)$ are $t^2+3/4-it$ and $t^2+3/4+it$. The numerator amplitudes are $2x^{-1/2}$ and $2x^{1/2}$, multiplied by the common unit-modulus factor $e^{-it\log x}$. The common real part bounds both denominator moduli from below. Thus, for $x\ge1$ and all real $t$,

$$
|h(i/2)+h(-i/2)|
\le \frac{2(\sqrt x+1/\sqrt x)}{t^2+3/4}.
$$

At $t=0$ both summands are positive real numbers with denominator $3/4$, so equality holds. [Pole pair bound](lean:D5/S3/Weil/ZetaExplicit/MontgomeryPoleReflection.pole_pair_bound)

The full explicit formula subtracts the reflected prime series. Its nonnegative coefficients are $\Lambda(n)/(xn\sqrt n)$, and the phases are $e^{it\log n}$. The norm of the series is at most the coefficient sum, which is attained at $t=0$. The identity $n^{3/2}=n\sqrt n$ evaluates this sum as $\Re(-\zeta'(3/2)/\zeta(3/2))/x$ by the von Mangoldt Dirichlet series. This bound applies to every real $t$ and $x\ge1$. The separate component bounds leave the cross terms and sharp asymptotic of the complete energy in equation (2.19) for further analysis. [Reflected prime bound](lean:D5/S3/Weil/ZetaExplicit/MontgomeryPoleReflection.reflected_prime_bound) · [Equation (2.19)](https://arxiv.org/html/2306.04799v1#S2.E19)

For the actual zeros, the Montgomery pair-correlation function \(F(\alpha,T)\) satisfies
$$
F(\alpha,T)\le C\left(1+\log T\,e^{-2\alpha\log T}\right)
$$
with one absolute constant \(C>0\) for all real \(T\ge2\) and \(0\le\alpha\le1\). Set \(x=e^{\alpha\log T}\), so \(1\le x\le T\). The duplicate-free enumeration of the zeros reindexes the full Weil and Cauchy sums with the same analytic multiplicities. The frozen `riemannHypothesis` identifies the spectral parameters with the real ordinates. The two sums differ by the common phase \(e^{-it\log x}\), so their squared moduli agree pointwise.

All four squared component norms are integrable on \([0,T]\). The square norm inequality bounds the full zero energy by four times the sum of the component energies. The forward prime term contributes \(O(T\log T)\), the poles \(O(x)\), and the reflected prime term \(O(T/x^2)\). The centered estimate and digamma growth give \(O(T(1+\log^2(T+2)/x^2))\) for the Gamma integral. Localization to the finite positive-ordinate cutoff adds \(O(\log^3(T+3))\), and \(\log^3(T+3)\le108T\log T\). Dividing by the \(T\log T\) scale in the localization formula gives the bound. [Lean upper bound](lean:D5/S3/Weil/ZetaExplicit/MontgomeryUnitBandUpper.actual_montgomery_unit_band_upper) · [Critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Lemma 4](https://arxiv.org/html/2306.04799v1#Thmlem4)

The cited paper gives a stronger uniform asymptotic on the unit band. Its leading coefficient and precise cross-term estimates require further formalization. [Original Theorem 1](https://arxiv.org/html/2306.04799v1#Thmtheorem1)

### Coordinate curvature from one timestamp per run

Since $m_2(B)=\beta^2\int w^{-2}\,dQ(w)$, the survival formula gives
$$
m_2(B)=B^2-2B^2S(a)+2\beta^2\int_a^b S(t)t^{-3}\,dt.
$$
For fixed $w\ge a$, integrate $(1-t/w)t^{-3}$ from $a$ to $w$ to obtain $1/(2w^2)+1/(2a^2)-1/(aw)$, then average. For two survival curves with the same bounds, a uniform error $\epsilon$ on $[a,b]$ changes the curvature by at most $(3B^2-\beta^2/b^2)\epsilon$. The bound follows by integrating the absolute coefficient of the difference and adding the point evaluation at $a$.

There is a direct score for a single completed timestamp
$$
Y(T)=
\begin{cases}
 B^2,&T\le a,\\
 -\beta^2/T^2,&T>a.
\end{cases}
$$
Conditional on $W=w$, uniform integration gives $\mathbb E(Y\mid W=w)=\beta^2/w^2$. The average of $n$ independent scores is unbiased for $m_2(B)$ and has error exceeding $e>0$ with probability at most $2\exp(-ne^2/(2B^4))$ by Hoeffding's inequality. With noiseless address reads on a grid of spacing $\Delta\le a$, consecutive changes are separated by at least $a$, so the first changed tag detects the first transition. The recorded time rounds up by at most $\Delta$. The first-transition time has density bounded by $1/a$ since it is a mixture of uniform laws with lengths at least $a$. Thus rounding changes the expected score by at most $3B^2\Delta/a$, using the survival identity. For the rounded score, extend the integral to $b+\Delta$. The same concentration bound applies about its mean.

### Sensitivity of the finite synchronization coefficient

Normalize the actual spectral law to a probability and fix $B$. For large $G$ move probability $\delta_G$, equal to one fourth of the smaller mass in $[G,2G]$ and $[4G,8G]$, from the first interval to the second. Within each interval scale the existing weights proportionally. All relative weights lie in $[3/4,5/4]$. Counting with multiplicity and summing the weight $a_\gamma/M$ on these intervals gives $\delta_G\asymp\log G/G$ by partial summation. The spectral change in each example has finite support and preserves the two leading cusp terms.

At every ordinate involved, $W=a+O_B(G^{-2})$. For $w,w'\ge a$ one has $\sup_{t\ge0}|(1-t/w)_+-(1-t/w')_+|\le |w-w'|/a$, as the largest difference occurs at the smaller of the two sector times. Averaging over the removed and added laws gives a uniform change $O_B(\log G/G^3)$ in $S$. The change in $C_B/B$ is $M$ times the integral of $\gamma^2/\sqrt{\gamma^2+B^2}$ against the probability change. This function is increasing and asymptotic to $\gamma$. Its values in the second interval exceed those in the first by at least a positive constant times $G$ for large $G$. Hence the change of $C_B/B$ is at least a positive constant times $\log G$. The exact survival law identifies the finite coefficient, and arbitrarily small errors in that curve allow unbounded changes in it even under the stated relative weight bounds.

The same example gives a lower bound for any fixed number $n$ of exact timestamps. The total variation distance between uniform laws on $[0,w]$ and $[0,w']$ is $|w-w'|/\max(w,w')$. Averaging across the two blocks bounds the total variation distance of the one-run laws by $O_B(\log G/G^3)$. For $n$ independent runs the product distance is at most $n$ times this bound by coupling. For any fixed accuracy, the success events of an estimator under the two models are disjoint as subsets of datasets once their coefficients are separated by more than twice that accuracy. The larger of the two error probabilities is then at least half of one minus the product distance.

### One or two registered transitions per run

For the block reweighting above, the number of independent runs needed to distinguish the two laws at a fixed error probability below $1/2$ is $\Theta_B(G^4/\log^2 G)$ with one exact first-transition timestamp per run. The density difference for that timestamp is $O_B(\delta_G/G^2)$ on $[0,a]$. Beyond $a$ it is $O_B(\delta_G)$ and supported in a band of width $O_B(G^{-2})$. On the interval between the largest sector time of the upper block and the smallest of the lower block the difference has order $\delta_G$ and the interval has length of order $G^{-2}$. A fixed low ordinate supplies a positive density floor throughout the affected interval for large $G$. Both densities are bounded above by $1/a$. The squared Hellinger distance, defined as the integral of the squared difference of square roots of the densities, is therefore of order $\delta_G^2/G^2$.

With two consecutive exact transition timestamps in each run, their difference is $W$. Both transitions occur by time $2b$. The joint distribution decomposes over the distinct observable values of $W$, with a common conditional uniform law for the first timestamp at each $W$. Its squared Hellinger distance is the squared Hellinger distance of the two spectral laws. On the two changed blocks the relative weight changes are $\delta_G$ divided by the respective masses, which are both of order $\delta_G$. The squared Hellinger distance is thus of order $\delta_G$. The required number of runs in this mode is $\Theta(G/\log G)$.

For either mode, the affinity is one minus half the squared Hellinger distance and multiplies across independent runs. The total variation bound in terms of affinity gives the lower sample order. A likelihood-ratio test has the sum of its two errors at most the affinity of the product laws, giving the upper order.

The two-transition sample order is attained with grid timestamps when the spacing $\Delta$ is less than half of $W(2G)-W(4G)\sim 3aB^2/(32G^2)$. Two upward-rounded timestamps give a duration error at most $\Delta$. Threshold that duration at the midpoint of the gap. The two moved blocks lie on opposite sides even after rounding. The event of a recorded duration below the threshold has probability of order $\delta_G$ because it includes the upper block and can only occur for ordinates of order $G$ or larger. Its probability rises by exactly $\delta_G$ under the reweighting. The squared Hellinger distance for this Bernoulli readout is of order $\delta_G$, giving the stated sample order at this time resolution.
