# Cosine Noise and Discrimination for Calibrated Paths

This page continues the exact terminal-matched route family in [Exact equivalence including the additive overlap clock](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence). Its readings use the full Poisson ordinate law from the [actual-arc RH phase law](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-rh-phase). We retain $L,A,C_*$ and the accumulated overlap clocks $C_i$ from that construction; $\kappa$ denotes the fixed gain and $C_T$ the common terminal clock. Calibration of the candidate paths and gain follows the experimental conditions in the sections below.

The grid error conditions and the two calibrated routes' prefix and terminal readings are presented together, proceeding from one shared ordinate to critical and supercritical noise.

## Grid readings and join recovery with bounded errors {#ou-calibrated-path-noise-grid}

A finite uniform grid can recover all join counts under a quantitative noise bound. On each sufficiently short leg of a fixed compact regular patch, the reset clock has $0<C''\le M$ in the physical arclength parameter, and the downward derivative jump at its end is at least $c$ times the leg length. Both assertions follow by differentiating the smooth local leg cost at zero and using the uniform positive lower bound on $|dN(e)|^2$. Denote the minimum physical leg length by $\ell_{\min}$, and choose a grid of spacing $h=L/N\le\ell_{\min}/4$, including both endpoints. If each clock reading has error at most $\varepsilon$ and
$$
 \frac{c\ell_{\min}h}{2}>Mh^2+8\varepsilon,
$$
flag every interior grid point whose measured second difference is less than $-4\varepsilon$. The number of contiguous clusters of flagged points is exactly the number of right joins.

Indeed a second difference at $s_i$ integrates the distributional second derivative against the tent $(h-|s-s_i|)_+$. The regular part is nonnegative and at most $Mh^2$. A join at $s_j$ contributes minus its derivative jump times the tent value there. A center with no join within distance $h$ cannot be flagged, even with second-difference error at most $4\varepsilon$. The nearest grid point to each join is interior and is within $h/2$, so the displayed condition guarantees a flag there. A single join affects at most two consecutive grid points. The spacing between distinct joins leaves a gap between their affected sets, by $\ell_{\min}\ge4h$.

For the family with $B(L)\sim b L>0$, the minimum physical length is $\ell_{\min}\sim bL^2$. A grid with $h\sim \alpha L^2$ and clock error at most $\epsilon_0 L^4$ satisfies the criterion for sufficiently small positive constants $\alpha,\epsilon_0$. The same count can be recovered from separate common-zero-reference Poisson phase means on that grid. The cumulative clock obeys $0\le C\le K L^2$ for a patch constant $K$. At fixed gain $\kappa$ the exact derivative formula gives $|\frac{d}{dC}F(\kappa C)|\ge c_\kappa\log(1/L)$ on $0<C\le KL^2$. Clip measured phase means to the corresponding interval $[F(\kappa K L^2),1]$ before inverting. A uniform phase error bounded by a sufficiently small constant times $L^4\log(1/L)$ then gives the required uniform clock error.

Suppose the full-law means are estimated from independent trials, with a single signed ordinate shared by all grid locations in each trial. For $K_{\mathrm{grid}}=O(L^{-1})$ locations, the ordinate's deficit $Y_i=1-\cos(\kappa\gamma C_i)$ lies in $[0,2]$ and has $\operatorname{Var}(Y_i)\le 2\mathbb E[Y_i]\le V L^2\log(1/L)$ uniformly at small $L$. The last inequality follows from the exact small-delay formula and $C_i\le K L^2$. With target error $e=a_0L^4\log(1/L)$ at each location, Bernstein's inequality and a union bound give a sufficient common trial count
$$
 n\ge
 \frac{2(V+2a_0/3)}{a_0^2}\,
 L^{-6}\frac{\log(2K_{\mathrm{grid}}/\eta)}{\log(1/L)}
$$
for joint failure probability at most $\eta$. Thus at fixed confidence $O(L^{-6})$ shared ordinate draws suffice. Independence is used across trials. The count of individual grid evaluations is $K_{\mathrm{grid}}n$ if each location is read separately.

## Join recovery within one shared ordinate trial {#ou-actual-geodesic-one-two-one-draw}

Sample one signed ordinate from the full width-$1/2$ Poisson law and keep it through all ordered analog cosine readings. Each reading is against the same zero-exposure reference. The values of the ordinate and the route label can both be erased. Write $q=\kappa|\gamma|$ for the unknown positive factor at fixed gain $\kappa$. The classical RH input and the bound for each actual zero give $q>10\kappa$. Since $0\le C(s)\le K L^2$, the event $qK L^2\le\pi/2$ has probability $1-O(L^2\log(1/L))$ by the full Poisson tail. On that event the principal inverse cosine returns $qC(s)$ at every grid point. Its unknown scale is the same throughout the trial, so the signs of its noiseless second differences recover the joins by the preceding grid criterion. [Actual zero frequency bound](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten)

For the terminal-matched middle-leg family, a single trial also recovers the join count with sufficiently small constant times $L^6$ bounded error in each cosine. Use the raw deficit $Y(s)=1-\cos(qC(s))$ on the same event. On each smooth leg $0\le Y''\le M_1 q^2 L^2$, since $C'=O(L)$, $C''$ is positive and bounded, and $0\le\sin(qC)\le qC$. The derivative drop at a join is $q\sin(qC)J$, where $J$ is the drop in $C'$. Each join has $C\ge c_0L^2$ from the first physical leg, whose fraction has a positive limit. Also $J\ge c_1 L^2$ from the physical minimum leg length. The inequality $\sin x\ge 2x/\pi$ on $[0,\pi/2]$ gives a drop at least $c_2 q^2 L^4$ in $Y'$. In the tent formula a center at distance at most $h/2$ from a join has a negative contribution of magnitude at least $c_2 q^2 L^4h/2$, and the positive contribution is at most $M_1 q^2 L^2h^2$. Choose $h\sim\alpha L^2$ with sufficiently small $\alpha>0$. The nearest-center difference is then at most $-c_3q^2L^6$ for a fixed $c_3>0$. The original flagging and clustering rule applies directly to the measured deficits, using $q>10\kappa$ for the uniform error tolerance.

## Sharp trial order with bounded cosine errors for the two calibrated paths {#ou-actual-geodesic-one-two-cosine-trial-order}

Consider the binary experiment in which one of the two exact terminal-matched paths is chosen with equal prior probabilities. The candidate paths and the fixed gain are calibrated. Each independent draw is shared between the ordered prefix at physical length $sL$ and the terminal reading at length $L$, for one fixed $s<\min(A,C_*)$. The ordinate is hidden. Allow adversarial analog errors of magnitude at most $\varepsilon$ on each reading, possibly depending on the actual ordinate. Suppose $\varepsilon\to0$ and $\varepsilon/L^4\to\infty$, and put $H_\varepsilon=\sqrt{\varepsilon}/L^2$. Then the minimax number of draws for success probability at least $1-\eta$, for fixed $0<\eta<1/2$, is $\Theta_\eta\!\left(\frac{H_\varepsilon}{\log H_\varepsilon}\right)$.

To see necessity, couple the two hypotheses by the same signed ordinates. For $|\gamma|\le cH_\varepsilon$ with a sufficiently small fixed $c>0$, every true analog deficit lies in $[0,q^2K^2 L^4/2]\subset[0,2\varepsilon]$, by $1-\cos x\le x^2/2$. The adversary can report the midpoint of the two true deficits at every requested time. All queries in that draw then agree, even if their times are chosen adaptively. With $p=\Pr(|\gamma|>cH_\varepsilon)$, the total variation distance between the two corrupted records is at most $1-(1-p)^n$ after $n$ draws. The Poisson tail gives $p\asymp\log H_\varepsilon/H_\varepsilon$. Bayes success under these two corruption rules is at most $1-(1-p)^n/2$, giving the lower bound.

For sufficiency let $C_T$ be the common terminal clock and $r_i=C_i(sL)/C_T$ the respective calibrated prefix ratios. The leading quadratic clock form gives $C_T/L^2\to c_T>0$. The explicit prefix clock gap gives two distinct limits for $r_i\in[0,1]$. Write $\theta=qC_T$. In a draw without aliasing, $\theta\le\pi/2$, the true terminal and prefix deficits are $T=1-\cos\theta$ and $P=1-\cos(r_i\theta)$. Accept a draw when its measured terminal deficit lies in $[D_0\varepsilon,10D_0\varepsilon]$, with a sufficiently large fixed $D_0\ge1$. At any such unaliased draw $\theta^2=O_{D_0}(\varepsilon)$ and $0\le P\le T$. The measured ratio differs from $P/T$ by at most $2/D_0$ using the individual error bounds and the measured denominator lower bound. Taylor expansion gives $P/T=r_i^2+O_{D_0}(\varepsilon)$. Thus classification by the nearest of the two squared ratios is correct on every unaliased accepted draw for sufficiently small $L$.

Every ordinate with $\theta\in[3,4]\sqrt{D_0\varepsilon}$ guarantees acceptance for either path, since the true terminal deficit is between $(9/2)D_0\varepsilon+O_{D_0}(\varepsilon^2)$ and $8D_0\varepsilon+O_{D_0}(\varepsilon^2)$. Its probability is $\asymp\log H_\varepsilon/H_\varepsilon$ by subtracting Poisson tails at positive multiples of $H_\varepsilon$, whose normalized endpoints tend to distinct constants. A draw with $\theta>\pi/2$ has probability $O(L^2\log(1/L))$. Over $O_\eta(H_\varepsilon/\log H_\varepsilon)$ draws this latter probability is $o(1)$. Indeed for $H_\varepsilon\le L^{-1}$ the product is $O(L\log(1/L))$, and for $H_\varepsilon>L^{-1}$ it is $O(\sqrt\varepsilon)$. With a sufficiently large constant in the trial count, a guaranteed accepted draw occurs with probability at least $1-\eta/2$. Use the first accepted draw and charge aliased draws to the remaining failure allowance. The upper procedure needs two time-addressed readings per draw.

## Exact one-trial error at the critical cosine noise scale {#ou-actual-geodesic-one-two-critical-noise}

`MODEL / ARGUED` Keep the two calibrated prefix and terminal readings above, with one hidden signed ordinate per trial and equal prior probabilities for the two paths. Write $C_i(sL)/L^2\to d_i$ and $C_T(L)/L^2\to d_T>0$ for the established clock limits. Relabel the paths so that the constants $a_i=\kappa^2d_i^2/2$ and $b=\kappa^2d_T^2/2$ satisfy $0\le a_0<a_1\le b$. Let $x_j=\gamma_j^2$ for the distinct positive actual ordinates in increasing order. Aggregate the two signs and analytic multiplicities into the atom masses $p_j=m_j/[Z(x_j+1/4)]$, where $Z=(2+\gamma_{\rm E}-\log(4\pi))/2$. For a fixed ordinate the pair of deficits, divided by $L^4$, tends to $(a_i x_j,bx_j)$. The terminal coordinate supplies a common scale reference even when the ordinate tag has been erased. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Let $c_L=\varepsilon/L^4\to c\in[0,\infty)$. Make a bipartite graph with one copy of the ordinate atoms per path, each vertex $j$ having weight $p_j$. Join $j$ on the left to $k$ on the right when $D_{jk}=\max\{|a_0x_j-a_1x_k|,b|x_j-x_k|\}\le 2c$. The inequality is exactly the intersection condition for the two limiting square error boxes. Only finitely many edges occur at bounded $c$. In fact, with $\Delta=a_1-a_0$ one has $\Delta x_k\le(1+a_0/b)D_{jk}$ and $x_j\le x_k+D_{jk}/b$. Give each edge arbitrarily large capacity and the source and sink edges the corresponding atom masses. Denote the maximum flow by $M_{\le}(c)$, and use $M_{<}(c)$ for the strict edge rule.

The one-trial minimax error $R_L$ lies between $M_{<}(c)/2$ and $M_{\le}(c)/2+O(L^2\log(1/L))$ for all sufficiently small $L$. In particular, away from edge thresholds it equals $M_{\le}(c)/2+O(L^2\log(1/L))$. More precisely, at a threshold the edges with $D_{jk}=2c$ are decided by the exact finite-$L$ cosine distances and $2\varepsilon$. Use this resulting graph in the same flow formula, with the same additive bound. The factor $1/2$ comes from the priors.

To see the finite-graph formula, a minimum-weight vertex cover has weight equal to the maximum flow by the cut theorem. The report boxes of uncovered opposite labels are disjoint. A deterministic decoder that honors all uncovered boxes therefore risks only the covered mass divided by two. For the reverse inequality let the decoder assign probability $f(z)$ to route 1 at report $z$. At any point shared by boxes $j,k$, its two conditional worst errors are at least $f(z)$ and $1-f(z)$, respectively. Multiply their sum bound by the flow on $jk$ and sum over all edges. Vertex capacities bound the result above by the total conditional error weighted by the atom masses. This bound uses only the freedom to choose a report separately at each ordinate and route. Deterministic corruption already gives the same minimax value, including against a decoder with private randomization.

To control the removed atoms at nonzero $L$, put $r_i=C_i(sL)/C_T(L)$ and $\theta=\kappa\gamma C_T(L)$. The probability of $\theta>\pi/2$ is $O(L^2\log(1/L))$ by the full Poisson tail. On the remaining atoms use the terminal deficit $T=1-\cos\theta$ as variable. The prefix deficit on route $i$ is $g_i(T)=1-\cos(r_i\theta)$, with Lipschitz constant at most one because $g_i'(T)=r_i\sin(r_i\theta)/\sin\theta$ for $\theta>0$. Also $g_1(T)-g_0(T)\ge (r_1^2-r_0^2)\theta^2/\pi \ge (2/\pi)(r_1^2-r_0^2)T$. The difference of the squared ratios stays bounded below by a positive constant. For overlapping boxes with terminal deficits $T$ on route 0 and $T'$ on route 1, we have $|T-T'|\le2\varepsilon$ and $|g_0(T)-g_1(T')|\le2\varepsilon$. The Lipschitz bound gives $g_1(T)-g_0(T)\le4\varepsilon$. Hence both $T,T'$ are $O(\varepsilon)$. The lower bound $1-\cos\theta\ge\theta^2/\pi$ puts both ordinates in a fixed bounded interval since $\varepsilon=O(L^4)$. Consequently the whole graph on unaliased atoms reduces to a fixed finite list of possible edges. Taylor convergence decides every strict inequality on that list. Ignoring the removed atoms costs at most their mass, and the flow lower bound still applies to the retained atoms. [One shared ordinate and its Poisson tail](#ou-actual-geodesic-one-two-one-draw)

The first threshold is $c_* = \Delta\gamma_1^2/2$, and only the edge $(1,1)$ attains it. The certified boxes give $x_2>2x_1$. If $k\ge2$, the bound on $x_k$ yields $D_{jk}\ge\Delta x_2/(1+a_0/b)>\Delta x_1$. If $k=1$ and $j\ge2$, the terminal gap gives $D_{j1}\ge b(x_2-x_1)>\Delta x_1$. Thus below $c_*$ the limiting error is zero. Immediately above $c_*$ it is $p_1/2$, up to at least the smaller of those two distance bounds divided by two. At $c=c_*$ the ratio limit by itself allows either answer. The exact half-gap of the two lowest-ordinate prefix deficits divided by $L^4$ tends to $c_*$. Error sequences approaching this half-gap from above and below respectively keep and omit the first edge. [Certified first two actual ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

For $n$ independent draws, two sequences can give a common report exactly when their labels form a conflict edge in every coordinate. Apply the finite cover argument to this product graph, with each sequence weighted by the product of its original atom masses. The graph ignores every record with at least one aliased ordinate. This incurs an additive error of at most $O(nL^2\log(1/L))$, even when the reporting errors depend on the whole sequence. Away from thresholds let $M_n$ be the flow on the product of the limiting graph. On the first plateau the only product edge pairs the two constant sequences with ordinate $\gamma_1$, giving $M_n=p_1^n$ and leading minimax error $p_1^n/2$.

For a nonempty limiting edge set $E$, the exponential rate of $M_n$ is
$$
 \lim_{n\to\infty}-\frac1n\log M_n
 =\min_{q\,\mathrm{supported\ on}\,E}\max\{D(q_0\|p),D(q_1\|p)\}.
$$
Here $q$ is a probability table on the edges, $q_i$ are its marginals, and $D(u\|p)=\sum_j u_j\log(u_j/p_j)$ uses the original Poisson weights. To prove the formula, group sequences by their empirical distributions. An edge between two such classes has a joint empirical table on $E$. Simultaneously and uniformly permuting the coordinates of that edge gives uniform marginals on both classes. Scaling this coupling achieves a flow equal to the smaller of the two class masses. Every flow between those classes is bounded by that smaller mass. There are only polynomially many classes, and the multinomial formula gives a class of empirical law $u$ mass $\exp[-nD(u\|p)+O(\log n)]$. Approximating a minimizing $q$ by joint empirical tables supported on $E$ proves the formula. This rate describes the limit obtained by taking $L\to0$ at fixed $n$ and then $n\to\infty$.

## Leading one-trial advantage above the critical scale {#ou-actual-geodesic-one-two-supercritical-constant}

If $c_L=\varepsilon/L^4\to\infty$ while $\varepsilon\to0$, put $B_L=2c_L$ and $u_*=(1+a_0/b)/\Delta$. For the same two readings the one-trial advantage over guessing has the equivalent
$$
 \frac12-R_L\sim\frac{1}{8\pi Z\sqrt{u_*}}\,\frac{\log B_L}{\sqrt{B_L}}.
$$

First put $B=2c$ in the limiting graph. In units of $B$, write $y=x_k/B$ on the right and $x=x_j/B$ on the left. The diagonal can match every atom with $y\le u_0=1/\Delta$. No right atom with $y>u_*$ has an edge, by the bound on $x_k$. For $a_0=0$ these cutoffs coincide. For $a_0>0$, let $\alpha=a_1/a_0>1$, $\ell=1/b$ and $z_*=u_*-u_0=\ell/(\alpha-1)$. On the remaining right interval use $z=y-u_0>0$, and write $w=x-u_0$. The two inequalities for a conflict reduce to $\alpha z\le w\le z+\ell$. Indeed the prefix deficit inequality requires $w\ge\alpha z$, which already implies $x>y$. The other prefix inequality follows from $a_0(x-y)\le a_0/b\le1$.

The Riemann–von Mangoldt count and partial summation give $\Pr(|\gamma|>t)=(\log t)/(2\pi Zt)+O(1/t)$. Thus on intervals bounded away from zero, the law of $\gamma^2/B$ multiplied by $\sqrt B/\log B$ converges to the measure with density $\rho(y)=(8\pi Z)^{-1}y^{-3/2}$. For $0\le z\le z_*$ the inequality $z_*/u_0=a_0/b\le1/\alpha$ gives $\frac{u_0+\alpha z}{u_0+z}\le\frac{2\alpha}{1+\alpha}\le\sqrt\alpha, \qquad \alpha\rho(u_0+\alpha z)\ge\alpha^{1/4}\rho(u_0+z)$. Fix $0<\eta<z_*/2$. On $[\eta,z_* -\eta]$, the map $w=\alpha z+\delta$ with sufficiently small positive $\delta$ lies strictly between the two edge boundaries and retains the strict density inequality. Partition the interval into finitely many sufficiently short cells. Each right cell can be matched completely into its image on the left for all sufficiently large $B$. In fact every pair in the two cells is an edge by the strict margin, and the left cell has more mass by the limiting density inequality. The left cells are disjoint and above $u_0$, so this flow can be added to the diagonal flow. Letting $\eta\downarrow0$ now gives
$$
 1-M_{\le}(c)\sim \Pr(\gamma^2>B u_*)\sim\frac{1}{4\pi Z\sqrt{u_*}}\,\frac{\log B}{\sqrt B}.
$$

For the joint limit the same Lipschitz argument bounds both unaliased ordinate squares of any exact conflict by $O(c_L)$. The limiting graphs at radii of order $c_L$ have the same bound. On this bounded range of $\gamma^2/c_L$, the cosine deficits divided by $L^4c_L$ differ uniformly by $o(1)$ from the quadratic deficits divided by $c_L$. The cosine remainder contributes $O(\varepsilon)$ and the clock coefficients converge. Also every such ordinate is unaliased for small $L$, since $\kappa|\gamma|C_T=O(\sqrt\varepsilon)$. The unaliased finite-$L$ graph is therefore between the two limiting graphs at radii $c_L(1\pm o(1))$. Its risk differs from the full risk by at most the alias probability. This is $o(\log B_L/\sqrt{B_L})$. For $\sqrt{B_L}\le L^{-1}$ this follows from $L^2\sqrt{B_L}\le L$, and for $\sqrt{B_L}>L^{-1}$ it follows from $L^2\sqrt{B_L}=\sqrt{2\varepsilon}\to0$ and $\log B_L>2\log(1/L)$. The two flow bounds give the displayed advantage.

Put $q_L=\Pr(\gamma^2>B_Lu_*)$. If $nq_L\to t\in[0,\infty)$, the minimax error of $n$ draws tends to $e^{-t}/2$. A product flow of $n$ optimal unaliased single-draw flows has mass $(1-q_L+o(q_L))^n$. For an upper bound on all product flows, each right coordinate must be below the cutoff of the larger comparison graph. Its eligible mass is $(1-q_L+o(q_L))^n$ as well. The $n$-draw alias penalty is $o(1)$ because the single-draw alias probability is $o(q_L)$. In particular with these two fixed readings per draw the minimum trial count for target error $0<\eta<1/2$ is asymptotic to $\log(1/(2\eta))/q_L$.

## An endpoint chord distinguishes the matched arrivals

`ARGUED` On the [short matched branch](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence), the routes agree on the endpoints, intrinsic length, signed transport, and total normal-overlap clock. Use their common ordered endpoints to choose the forward unit tangent $h_B$ of the short intrinsic chord at the arrival. In a convex normal neighborhood it equals the gradient of the distance to the departure, evaluated at the arrival. The scalar $y=\langle h_B,T_{\rm end}\rangle$ is the one-sided derivative of the distance to the departure with respect to physical arclength. It is invariant under a common isometry, including reflection.

Put $C_*=1-A$ and $D=\sqrt{A^2+C_*^2}$ as in the matched construction. The common chord has initial and final unit tangent tending to $h$ in the radial frame because the rescaled endpoint displacement tends to $Dh$. The triple arrives with limit $(C_*h-Ak)/D$, and the pair arrives with limit $(Ah-C_*k)/D$. The terminal chord components therefore tend to $C_*/D$ and $A/D$, respectively. Their limiting gap is $|A-C_*|/D$, positive for every length choice of the switched branch. For $A=3/4$, the two limiting values are $1/\sqrt{10}$ and $3/\sqrt{10}$. For sufficiently small positive $L$, each is within $1/16$ of its limit. Reports with absolute error at most $1/8$ are classified by the threshold $2/\sqrt{10}$. The chord supplies the same intrinsic analyzer to both routes.

`MODEL / ARGUED` Prepare the arrival tangent as the Hopf vector and use $h_B$ for the analyzer of the prime-2 readout. In that protocol $J$ is the slope jump and $r=1/128$ is the controlled delay. For a common cutoff $T\ge10000$ and an absolute error at most $g_{\min}Jr/256$ in every raw mean, the reference-normalized result has absolute error below $1/8$. Thus this single terminal coordinate distinguishes the matched routes at an error allowance that does not shrink with the path length. The spectral sampling assumes the frozen classical RH and uses the same ordinate law in the route and reference channels. [Prime-2 readout and finite-height bound](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

There is also a comparison using the two endpoint tangents with a common gain and timing offset. Take each projection on the forward chord tangent at its own endpoint. At departure the limiting triple and pair projections are $A/D$ and $C_*/D$, in the opposite order from arrival. For $A=3/4$ and sufficiently short paths the departure projection minus the arrival projection exceeds $1/2$ on the triple and is below $-1/2$ on the pair, since $2/\sqrt{10}-1/8>1/2$. The difference of the two prime-2 contrasts has the same sign. The common pre-gain reference factor is at least $0.999Jr$ under the same cutoff, and subtracting the two contrasts has absolute error at most $2K\epsilon$ with $K<13$. At $\epsilon\le g_{\min}Jr/64$ the sign remains strict and identifies the route without a separate reference measurement.

The two endpoints may also use different offsets in $[-r,r]$ and different cutoffs at least $10000$, with full spectral normalization and the same gain. Within each endpoint contrast use the same offset and cutoff. The full-spectrum slope bound gives a pre-gain reference factor between $1.998Jr$ and $2.004Jr$. Here $K<12.1$ and $K\tau_T<0.9Jr$ by the positive-ordinate tail bound and $\log2/\sqrt2>7/15$. Hence each truncated factor lies between $1.09Jr$ and $2.91Jr$. For short enough paths each projection differs from its limit by less than $1/64$. On the triple the scaled departure-minus-arrival contrast is at least

$$
1.09\left(\frac{3}{\sqrt{10}}-\frac1{64}\right)-2.91\left(\frac{1}{\sqrt{10}}+\frac1{64}\right)=\frac{0.36}{\sqrt{10}}-\frac{1}{16}>\frac1{20},
$$

where the scale is $gJr$. The pair has contrast below the corresponding negative bound. Thus $\epsilon\le g_{\min}Jr/512$ still gives strict separation under independent endpoint timing and cutoff changes.

## Two endpoint tangent lines bound the middle leg

`ARGUED` Fix a compact patch in the smooth regular part of the body. Let two sufficiently short routes made of induced geodesics start and end at common points, with one and two actual right joins. Write $L$ for the greater of their total lengths, $m$ for the middle leg length of the three-leg route, and $\delta$ for the greater of the smaller angles between their tangent lines at the two endpoints. There is a patch-dependent constant $C$ with $m\le CL\delta$. Equality of both endpoint tangent lines therefore forces the middle leg to collapse, even on branches with $m$ of order $L^2$ or smaller.

Let $x$ be the join of the two-leg route and put $P(s)=\exp_x(se)$, $Q(t)=\exp_x(tf)$ along its supporting geodesics. At $x$ the unit vectors $e,f$ are orthogonal. In a common convex normal neighborhood the function

$$
\Phi(s,t)=\tfrac12 d(P(s),Q(t))^2
$$

has zero gradient and identity Hessian at $(0,0)$. The Hessian identity follows by expanding the squared distance to second order, which gives $|se-tf|^2/2=(s^2+t^2)/2$. For sufficiently short parameters the Hessian is at least $I/2$, uniformly over the compact patch and its orthonormal frames. Integrating the Hessian along the segment from the origin gives $\|(s,t)\|\le 2\|\nabla\Phi(s,t)\|$.

Let $a,b$ be the joins of the three-leg route. Starting at the common departure and arrival, follow the two supporting geodesics of the two-leg route for the respective outer-leg lengths of the three-leg route. Choose their orientations to have the acute angles defining $\delta$. This gives comparison vertices $P(s)$ and $Q(t)$. Smooth dependence of geodesic flow on the initial unit vector bounds each vertex displacement from $a$ or $b$ by $O(L\delta)$ and the difference of terminal tangent vectors in local coordinates by $O(\delta)$. The derivatives of half the squared distance between $a$ and $b$ along their respective outer tangents vanish by the right joins. On the common patch the differential of half the squared distance is Lipschitz in both points and is $O(L)$ for point pairs separated by $O(L)$, since it vanishes on the diagonal. Changing the points by $O(L\delta)$ and the tangents by $O(\delta)$ therefore changes each derivative by $O(L\delta)$. These changed derivatives, up to signs from the chosen orientations, are exactly the two components of $\nabla\Phi(s,t)$. Consequently $|s|+|t|=O(L\delta)$. The path from $a$ to $P(s)$, then through $x$ to $Q(t)$ and on to $b$, bounds $m=d(a,b)$ by $O(L\delta)$.

## Equal transport forces an endpoint angle bounded away from zero

`ARGUED` Impose equal total length and equal signed parallel transport as well as common endpoints. Fix $\mu>0$. When the outer lengths of the three-leg route are each at least $\mu L$ and differ by at least $\mu L$, the greater endpoint tangent-line angle has a positive lower bound for all sufficiently small $L$. The constants may depend on the compact regular patch and $\mu$. Adding the equal-clock constraint preserves this conclusion.

Suppose there is a sequence with $L\to0$ and $\delta\to0$. The preceding bound gives $B=m/L\to0$. Trivialize by parallel frames and pass to a convergent subsequence of the starting points, normalized lengths and triple frames. In the limit the triple has outer vectors $Ae_1,C_*e_3$, where $C_*=1-A$ and $A,C_*\ge\mu$, $|A-C_*|\ge\mu$. Its outer directions tend to perpendicular lines because they tend to the pair's two right-joined directions. The pair has the same normalized chord $d_*=Ae_1+C_*e_3$. Since its two directions lie on these same lines and its length fractions are nonnegative, comparing the two chord components forces its directed frame to agree with those of the triple and its length fractions to be $A,C_*$ in the same order.

The local endpoint construction used for the matched paths applies at this length root too. Use triple vectors $u=Ae_1$, $v=Be_2$ and $w=(1-A-B)(qe_1+\sqrt{1-q^2}e_3)$ in the developed frame. Describe a nearby pair frame by two tilts transverse to the limiting chord and a twist $\tau$ about the Euclidean chord. Their independent rotation generators give local coordinates on the rotation group. Take $\tau=0$ where the pair area is aligned with the triple's projected area. This alignment is smooth near the nonzero limiting area. At $L=B=q=0$ the first length fraction derivative of the scaled endpoint has chord component $(A-C_*)/D$, with $D=|d_*|$, and the two tilt derivatives span the chord's perpendicular plane. Thus the shared endpoint determines the length fraction and two tilts smoothly near the limit. Both implicit equations allow the base, developed frame and $A$ to vary as parameters. At $B=q=\tau=0$, the exact endpoint solution uses first fraction $A$ and zero tilts, and the actual pair and collapsed triple traverse the same legs for every small $L$.

Use the relative rotation logarithm divided by $L^2$ and transformed by the inverse curvature operator at the base, as in the matched-path construction. The regular body's positive sectional curvatures make this operator invertible. The resulting smooth map at $L=0$ is the difference of the area vectors in the developed frame, with a common sign convention. Its component along the Euclidean chord has nonzero derivative in $B$ of magnitude $AC_* /(2D)$. Indeed the triple area dotted with its chord is $\det(u,v,w)/2$, while the pair's area is perpendicular to that chord. The other derivatives in this component vanish at $B=q=\tau=0$. In the transverse plane, the $q$ derivative changes the aligned area difference with magnitude $AC_*/2$, from the planar areas $AC_*\sqrt{1-q^2}/2$ and $AC_*(1-q)/2$ at $B=0$. The twist derivative turns the nonzero area into the perpendicular direction. These three derivatives make the rotation equation locally invertible in $(B,q,\tau)$. Since the collapsed configuration solves it exactly for all $L$, the implicit function theorem forces $B=0$ in the neighborhood of the limit. This contradicts the positive middle lengths of the sequence and proves the uniform positive angle bound.

The dependence on the outer-leg imbalance is necessary. In the exact matched family at a fixed off-waist base, the switched length root has limiting endpoint angles with cosine $2AC_* /(A^2+C_*^2)$ at both ends. Choose $A\downarrow1/2$ through unequal splits and then choose $L$ sufficiently small for each split. Both angles tend to zero along this sequence, with positive middle lengths and exact equality of length, signed transport and total overlap clock.

## Exact clock and transport matches with equal outer legs {#ou-actual-balanced-one-two-match}

`ARGUED` Fix a regular base off the waist. For every sufficiently small positive total length $L$, there are induced-geodesic routes with one and two right joins that share endpoints, total length, signed transport and the total reset clock. The three-leg route can have equal outer lengths and a positive middle length of order $L^3$. This follows by resolving the coalescence of the two length roots.

In the developed frame use $u=Ae_1$, $v=Be_2$, $w=C(qe_1+\sqrt{1-q^2}e_3)$ with $A=(1-B)/2+d$ and $C=(1-B)/2-d$. Write $1/2+a$ for the first fraction of the two-leg route. At balance set $h=(e_1+e_3)/\sqrt2$, $k=(e_1-e_3)/\sqrt2$, $n=e_1\times e_3$ and $D_0=1/\sqrt2$. Mount the frame with $U\cdot h=0$ and $(U\cdot k)(U\cdot n)\ne0$, where $U$ is the meridian unit vector. Allow a rotation by $\theta$ in the $(h,k)$ plane from this mounting.

For the implicit equations extend $L$ and $B$ locally through zero by signed geodesic flow along the indicated developed directions. Parallel transport and the endpoint-normal cost extend smoothly across zero leg length. The physical middle leg will be positive on the final solution.

Use $q$ and two tilts of the pair frame to match the exact endpoints. At the balanced collapsed triangle the $q$ derivative has a nonzero chord component, since it contributes $e_1/2$ to the triple chord. The two tilts span the perpendicular plane. Use the remaining pair rotation $\tau$ about the Euclidean chord so that its zero value aligns the pair's area with the triple's projected area. These three rotation generators give local coordinates for the pair frame. The scaled actual endpoint equations extend smoothly to $L=0$ by normal coordinates, with their first $L$ derivatives zero there.

Compare the two signed transports after their common short radial return. Divide the relative rotation logarithm by $L^2$ and apply the inverse base curvature operator, taking the sign triple minus pair at $L=0$. Write $\Omega$ for this smooth vector. At $L=0$ it is the difference of Euclidean area vectors. Use its $h,k$ components to solve for $B,\tau$ after the endpoint equations have been solved. The $h$ derivative in $B$ is $1/(8D_0)$ by the chord determinant, and its derivative in $\tau$ vanishes. The $k$ derivative in $\tau$ is nonzero because it rotates the nonzero pair area. Thus these two equations and the endpoint equations determine the five variables smoothly, with $L,d,a,\theta$ free. At $L=0$, $\Omega=Fn$ and the common chord $u+v+w$ has $n$ component $-B$. Therefore $-FB=\Omega\cdot(u+v+w)=ACB\sqrt{1-q^2}/2$. At the center $F=0$ and $AC/2=1/8$, so $B=0$ throughout the small neighborhood at $L=0$. The chord then lies in the $(h,k)$ plane and the pair area is aligned at $\tau=0$.

Let $F=\Omega\cdot n$ after the elimination. With $x=1/4-d^2$ and $\beta=1/4-a^2$, exact Euclidean endpoint matching gives $q=1-\beta/x$ and

$$
 F(0,d,a,\theta)=\frac{\sqrt{\beta(2x-\beta)}-\beta}{2}
 =(a-d)(a+d)\frac{\beta}{\sqrt{\beta(2x-\beta)}+\beta}.
$$

At $a=d$ the collapsed triple and pair coincide exactly at every small $L$, so smooth division gives $F=(a-d)G$. At the center $\partial_a G=1/2$. The transport condition therefore gives the collapsed root and a single second root $a_-(L,d,\theta)$, with $a_-(0,d,\theta)=-d$. The solved middle fraction likewise has the form $B=L(a-d)b(L,d,a,\theta)$, since it vanishes both on the collapsed root and identically at $L=0$.

The scaled clock difference $\mathcal C=(C_3-C_2)/L^2$ also vanishes on $a=d$. Divide it by $a-d$ and restrict to the second root. At $L=0$ and $d\ne0$ the Euclidean switched-clock calculation gives $-2\langle S h_d,z_d\rangle/D_d$, where $h_d$ is the common chord direction, $D_d$ its norm, and $z_d=(AC/D_d)k_d$ the transverse component of the first vertex. Thus at the balanced center the divided clock is $-\langle S h,k\rangle$. Here $S=K_tI+(2-K_t)U\otimes U$ is the normal metric. The mounting makes the divided clock zero, with nonzero $\theta$ derivative $-(2-K_t)(U\cdot k)^2$. The implicit function theorem gives an exact clock-matched mounting $\theta(L,d)$ on the second root, including at $d=0$.

To determine the length sign at balance, write $G_m=K_m$, $\Delta=K_t-K_m$, $\lambda=f'/f$, and $c=\Delta\lambda(U\cdot n)/(3G_m)\ne0$ at the centered mounting. First keep $B=\tau=0$ and solve only the endpoint equations. In the Euclidean limit at $d=a=0$, varying $a$ moves the pair's first vertex with derivative $h/D_0$. The common chord and both area vectors have zero first derivative in $a$. This follows from $q=O(a^2)$ and the chord component $(1/2+a)^2/D$, while the transverse component has zero first derivative. The difference of first area moments thus has $a$ derivative $-(h/D_0)\otimes(n/8)/3$. The cubic curvature term used in the matched-path proof gives

$$
 \partial_{La}\Omega\big|_{B=\tau=0}
 =-\frac{1}{24D_0}\mathcal R^{-1}(\nabla_h\mathcal R)n
 =-\frac{c}{8D_0}h.
$$

The last equality follows from $U\cdot h=n\cdot h=0$, $\nabla_h U=\lambda h$, and $\mathcal R=G_m I+\Delta U\otimes U$. Endpoint parameter corrections start at order $L^2$ and leave this mixed derivative unchanged. Solving the $h$ equation now gives $\partial_{La} B=c$. For the remaining $n$ component, the endpoint-solved $B$ derivative is $-1/4$, the derivative in $\tau$ is zero, and the direct mixed derivative displayed above has zero $n$ component. Indeed the area of the pair has fixed magnitude at fixed $a$, while the first-order change of the aligned triple area is the derivative of $AC/2$ at $A=C=(1-B)/2$. Thus $\partial_L G=-c/4$. Since $\partial_a G=1/2$, the second root at $d=0$ has $a_-(L,0,\theta(L,0))=(c/2)L+O(L^2)$. The mounting variation does not affect this first coefficient because $a_-(0,0,\theta)=0$ for every nearby $\theta$.

It follows that $B=(c^2/2)L^2+O(L^3)$ at balance. Both outer fractions tend to $1/2$ and are equal identically by $d=0$. The positive middle length is $(c^2/2)L^3+O(L^4)$, with all endpoint, transport and clock equalities exact. The relative rotation logarithm vanishes and the continuous lifts near the identity give equality of the signed returns. With the same signed zero ordinate and calibrated gain, the two total spectral phases agree pointwise by equality of the total clock.

The chord-tangent separation on this branch is linear in $L$. The solved twist, like $B$, vanishes at $L=0$ and on the collapsed root, so it is $O(L^2)$ at balance. The endpoint solution gives $q=O(a^2)+O(L^2)=O(L^2)$, and the forward chord tends to the mounted $h$ with an $O(L^2)$ error. At $L=0$ the pair directions have derivatives $2e_3$ and $-2e_1$ with respect to $a$. Indeed the pair displacement at the first vertex has derivative $h/D_0=e_1+e_3$, and the first length increases and the second decreases at unit rate. The actual endpoint corrections and the change from developed to radial frames are $O(L^2)$. Therefore the triple's arrival chord projection minus the pair's is $\sqrt2a+O(L^2)=cL/\sqrt2+O(L^2)$, and at departure the leading difference has the opposite sign. The sharp error radius for comparing the two calibrated arrival coordinates is half the absolute projection difference, so it is $|c|L/(2\sqrt2)+O(L^2)$.

## Timing tolerance of the two endpoint contrasts {#ou-actual-balanced-prime-timing}

`MODEL / ARGUED` On the equal-outer-leg branch, measure the departure and arrival projections onto the forward tangent of the common chord at each endpoint. Use the prime-2 probe with the complete 28 conjugate zero pairs at cutoff 96 and retain the full spectral normalization. At each endpoint the eight samples use one offset $u_j$ and the same spectral law. The two offsets may vary independently over a specified closed interval $I$. One unknown positive gain $g\ge g_{\min}$ multiplies both endpoint contrasts within each trial, and either route may be fitted with any such gain. Each four-value baseline cancels. The two eight-sample contrasts have independent errors in $[-K\epsilon,K\epsilon]$, where $K=4+8\cosh(\eta h)$ and $\epsilon$ bounds the errors in the individual means. Both limits of each contrast error are attainable by choosing individual errors proportional to the coefficient signs. [Four-value probe and finite reference](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

Label the two clean projection pairs $(x_i,y_i)$ in order of increasing $x_i/y_i$. They lie in the positive quadrant for sufficiently short paths. Let $D_-$ and $D_+$ be the minimum and maximum of the finite spectral reference $D(u)$ on $I$, with $D_->0$. The two extreme vectors toward the other route are

$$
V_0=(D_+x_0,D_-y_0),\qquad V_1=(D_-x_1,D_+y_1).
$$

Write $\Delta=\det(V_1,V_0)$ and $S_i=V_{ix}+V_{iy}$. The exact critical per-sample error is

$$
 \epsilon_{\rm crit}=\frac{g_{\min}[\Delta]_+}{2K\min(S_0,S_1)}.
$$

If $\Delta\le0$, the intervals of attainable slopes overlap. Continuity of $D$ makes every intermediate scale available, and the common gain can increase to align magnitudes under the two candidate routes. This gives an exact collision. If $\Delta>0$, use the row $\ell_i=(V_{iy},-V_{ix})$. For any clean contrast vectors $w_0,w_1$, each row gives $\ell_i\cdot(w_1-w_0)\ge g_{\min}\Delta$. For $\ell_0$, the low route gives a nonpositive value and the high route gives at least $g_{\min}\Delta$ by monotonicity in its two endpoint scale factors. For $\ell_1$, the high route gives a nonnegative value and the low route gives at most $-g_{\min}\Delta$. Dividing the two bounds by the row norms gives distance at least $g_{\min}\Delta/\min(S_0,S_1)$ in the maximum norm. Fix the gain at its lower bound for the edge with the larger sum and scale the other edge to the same sum. Their difference achieves that distance. A threshold in the row with the smaller norm attains discrimination for $\epsilon<\epsilon_{\rm crit}$. At equality, the midpoint of the attaining pair is an admissible report for both routes.

`CERT` At cutoff 96 the full-normalized reference has a strict local maximum at $u_*$ in $(0.00031860950,0.00031860951)$, with value $D_*$ in $(0.10407334,0.10407336)$ and $M=-D''(u_*)$ in $(632.45,632.46)$. The replay checks the complete count at 96, evaluates the derivative with opposite strict signs at the two rational endpoints, and encloses a negative second derivative throughout their interval enlarged by $1/4096$ on both sides. On that enlarged interval the value is positive. All bounds use 160-bit ball arithmetic on the finite cosine sum.

Take $I=[u_* - \sigma,u_* + \sigma]$. For $\sigma=\rho\sqrt L$ and fixed $\rho\ge0$, Taylor's formula gives $D_+=D_*$ and $D_-=D_*-M\rho^2 L/2+O(L^{3/2})$. The balanced path expansions give $x_i,y_i=1/\sqrt2+O(L)$, with $x_1y_0-x_0y_1=|c|L+O(L^2)$. Substitution yields

$$
 \epsilon_{\rm crit}(L)=\frac{g_{\min}D_*}{2\sqrt2 K}
 \left[|c|-\frac{M\rho^2}{2D_*}\right]_+ L+O(L^{3/2}).
$$

For $\rho<\sqrt{2D_*|c|/M}$ the threshold has a positive linear leading term. At $\rho>\sqrt{2D_*|c|/M}$ the two routes have a common noiseless report for all sufficiently small $L$. At the critical value the cubic derivative settles the sign. The replay gives $D'''(u_*)\in(-342.684,-342.683)$, so

$$
\left(D_+/D_-\right)^2=1+\frac{M\sigma^2}{D_*}+\frac{|D'''(u_*)|\sigma^3}{3D_*}+O(\sigma^4).
$$

Since $(x_1/y_1)/(x_0/y_0)=1+2|c|L+O(L^2)$, the positive cubic term gives a noiseless collision at the critical $\rho$ as well. The crossover coefficient divided by $\sqrt{|c|}$ lies in $(0.01814,0.01815)$. Any positive fixed independent offset interval about the peak eventually allows a noiseless collision. At a center where $D'(u)\ne0$, the expansion $\log(D_+/D_-)=2|D'(u)|\sigma/D(u)+O(\sigma^2)$ gives the critical first-order width $\sigma\sim |c|D(u)L/(2|D'(u)|)$. Stationary calibration allows the timing width to scale as $\sqrt L$. The width $\sigma$ includes both the error of centering at $u_*$ and the remaining endpoint timing deviations.

The full RH spectrum gives a stationary reference as well. Write $D=P+E$ with $P(u)=2J\sinh(\eta r)\cosh(\eta u)/\eta$. In $E^{(j)}$ the two centered differences of the smooth background combine to the integral of $B^{(j+2)}$ over shifts in $[-h,h]\times[-r,r]$, averaged against the positive window $W_h$. Hence $|E^{(j)}|\le(\eta/Z)4rh\int W_h\sup|B^{(j+2)}|$. All lags stay in $[\log2-3h,\log2+3h]$. With $e^{-2s}<3/10$, the series for $B$ gives $|B'''|<32$, $|B''''|<207$. For each derivative, sum the first twelve terms of $\sum_{k\ge0}(2k+1/2)^j(3/10)^k$ and bound the tail by a geometric series of ratio $9/20$. The $2\cosh(s/2)$ term contributes less than one. Since $\int W_h<2h^2$ and $J>(2/5)\eta/Z$, the error bounds give $D'(-r)<0<D'(r)$ and $D''>0$ throughout. This gives a unique interior minimum, with $D_*>0$ by the full-spectrum slope bound. At this minimum $D'''=E'''-\eta^2 E'$. The integrated integrand $B^{(5)}-\eta^2B'''$ is strictly positive, since the hyperbolic term and the $k=0$ exponential cancel and each $k\ge1$ term is positive. Thus the same square-root law and critical noiseless collision hold with the full-spectrum values of $D_*$ and $M=D''(u_*)$.

## Four programmed shifts give fourth-order timing tolerance

`MODEL / CERT` Keep the finite spectrum at cutoff 96. At each endpoint use four copies of the eight-sample contrast with programmed offset shifts $s_j=(-19,-18,19,20)/1024$. The residual offset $u$ is common to these four copies at that endpoint. The cosine-sum formula defines $D(s_j+u)$ at all the programmed settings. For the four weights solve

$$
 \sum_j p_j=1,\qquad \sum_j p_jD^{(k)}(s_j)=0\quad(k=1,2,3),\qquad
 R(u)=\sum_j p_j D(s_j+u).
$$

The exact system is nonsingular and its weights are positive, approximately $(0.3714218246,0.1312685812,0.4277642951,0.0695452990)$. Ball arithmetic gives $0.01669351<R(0)<0.01669353$, $-361254.10<R^{(4)}(0)<-361254.08$ and $31974.44<R^{(5)}(0)<31974.47$. These settings use 32 primitive means per endpoint. Because the weights are positive and sum to one, the weighted contrast still has the exact error interval $[-K\epsilon,K\epsilon]$. The common gain multiplies the weighted endpoint projections just as before, with $R$ replacing $D$.

The center response $R(0)$ is maximal among positive or nonnegative mixtures on the grid $s=j/1024$, $-24\le j\le24$, with the same derivative constraints. Solve for a dual row whose value $\lambda_0+\sum_{k=1}^3\lambda_kD^{(k)}(s)$ equals $D(s)$ at the four chosen shifts. The replay certifies a strictly greater value at the other 45 shifts. Averaging the inequality with any feasible weights bounds their center response by $\lambda_0$, which the displayed mixture attains.

Let $M_4=-R^{(4)}(0)>0$. For independent endpoint offsets $|u|\le\sigma=\rho L^{1/4}$, the exact cone-distance formula gives

$$
 \epsilon_{\rm crit}(L)=\frac{g_{\min}R(0)}{2\sqrt2 K}
 \left[|c|-\frac{M_4\rho^4}{24R(0)}\right]_+L+O(L^{5/4}).
$$

The critical $\rho$ is $(24R(0)|c|/M_4)^{1/4}$, lying in $(0.0324516,0.0324517)|c|^{1/4}$. At this coefficient the offset-induced slope ratio has a positive term of order $L^{5/4}$ from $|R^{(5)}(0)|$, while the geometric ratio has remainder $O(L^2)$. The two route models therefore admit a common noiseless report at the critical coefficient. The leading subcritical bound is stable when both endpoints use the same calibrated weights with total $\ell^1$ error $o(L^{3/4})$, since on this timing scale the induced nonconstant part of the response perturbation is $O(\sigma\|\delta p\|_1)=o(L)$. The exact weights specify the critical statement.

If the four settings at either endpoint also have independent residual errors $|e_j|\le\tau L$ on top of the common $u$, the leading bracket becomes

$$
 \left[|c|-\frac{M_4\rho^4/24+2Q\tau}{R(0)}\right]_+,
 \qquad Q=\sum_j p_j|D'(s_j)|\in(7.39956,7.39957).
$$

Indeed, uniformly over $|u|\le\rho L^{1/4}$, the correction is $\sum_j p_j D'(s_j)e_j+O(L^{5/4})$. Choosing the independent signs realizes both endpoints of $[-Q\tau L,Q\tau L]$ to that order. The scale range therefore gains width $2Q\tau L$, and the cone-distance calculation gives the bracket above. This distinguishes the tolerance for the common offset from the tolerance for differences between settings.

## Two shifts attain the maximum center response on a continuous interval

`CERT` Allow any shifts in $[-24/1024,24/1024]$. Two positive weights suffice and attain the maximum possible center response among probability mixtures on this interval satisfying the three derivative constraints. Use weights $p,1-p$ and shifts $s_-,s_+$ near $(p,s_-,s_+)=(0.5026288082609661,-0.018301262909326276,0.018688614622100055)$. They are specified exactly by

$$
 pD^{(k)}(s_-)+(1-p)D^{(k)}(s_+)=0\qquad (k=1,2,3)
$$

in the cube of radius $10^{-12}$ about these displayed numbers. To verify existence and uniqueness there, multiply the three equations by a fixed matrix obtained from the midpoint inverse Jacobian. The map that subtracts this preconditioned residual from the parameter has maximum-norm derivative below $1/2$ on the cube and displaces its center by less than half the radius. The contraction theorem gives its unique fixed point. Invertibility of the preconditioner follows from the derivative bound and its square dimensions.

For the maximum claim, set $Q(s)=\lambda_0+\sum_{k=1}^3\lambda_kD^{(k)}(s)-D(s)$ and solve for $Q(s_\pm)=Q'(s_\pm)=0$. The interval replay checks $Q''>0$ on fixed neighborhoods of both shifts and $Q>0$ on the complement in $[-24/1024,24/1024]$. A probability mixture with the three derivative constraints therefore has center response at most $\lambda_0$, with equality for the two contact shifts. Its weights are unique by the stationarity equations on those shifts.

The two settings use 16 primitive means per endpoint. Their common-offset response $R$ has $0.01669734<R(0)<0.01669737$, $-361379<R^{(4)}(0)<-361378$ and $31979<R^{(5)}(0)<31980$. It obeys the same order-four timing law, with critical coefficient in $(0.0324506,0.0324509)|c|^{1/4}$. The positive fifth-order contribution to the offset range again gives a noiseless collision at this coefficient.

Two settings are necessary for the three derivative constraints on this interval. The replay gives $D'>0$ on the part to the left of the certified maximum neighborhood and $D'<0$ to its right. Inside the neighborhood, $D''<0$. Thus the unique stationary single-shift reference has a nonzero second derivative.

Order four is the largest order achievable by a probability mixture on this interval. The uniform ball bound $D^{(4)}(s)+8000D''(s)<-250000$ holds over the entire interval. Integrating it against any such mixture with $R''(0)=0$ gives $R^{(4)}(0)<-250000$.

## The largest prefix-clock gap on the equal-outer-leg branch {#ou-actual-balanced-prefix-clock}

`ARGUED` On the equal-outer-leg branch let $C_2(sL)$ and $C_3(sL)$ denote the accumulated endpoint-normal overlap clocks at the same arclength fraction $s$. In the limiting mounted frame put $v=\langle Se_1,e_1\rangle/2=\langle Se_3,e_3\rangle/2$ and $b=\langle Se_1,e_3\rangle$. Here $S=K_t I+(2-K_t)U\otimes U$, $U\cdot h=0$, and $b=(K_t-2)(U\cdot k)^2/2>0$. Then

$$
\max_{0\le s\le1}|C_2(sL)-C_3(sL)|=|c|\left(\frac v2+\frac b4\right)L^3+O(L^4),
$$

where $a=cL/2+O(L^2)$ is the offset of the first two-leg length fraction from $1/2$.

The coefficient simplifies to $|c|K_t/4$, since $2v+b=\langle Sh,h\rangle=K_t$.

For one leg starting at $x$ in unit direction $e$, the clock at length $\ell$ has smooth expansion $\frac12\langle S_xe,e\rangle\ell^2+J(x,e)\ell^3+O(\ell^4)$. The geodesic and the normal map are smooth on the compact local patch. On the two routes the corresponding outer starting points differ by $O(L^2)$, their directions differ by $O(L)$, and their elapsed leg lengths at a common $s$ differ by $O(L^2)$ uniformly. The cubic terms therefore differ by $O(L^4)$, including at the joins where elapsed lengths are clamped. The middle leg contributes $O(L^6)$ and shifts the time of its last join by $O(L^3)$. The smooth variation of the common mounting and the $O(L)$ displacement of the second leg's base from the start change common quadratic coefficients by $O(L)$. In the difference of the two routes these changes contribute $O(L^4)$, since the corresponding bases differ by $O(L^2)$ and the normalized elapsed lengths and directions differ by $O(L)$.

Write $f_x(s)=\min(s,x)^2+(s-x)_+^2$ and $g(s)=\min(s,1/2)^2-(s-1/2)_+^2$. The first and second pair directions differ from the triple directions by $2ae_3$ and $-2ae_1$ up to $O(L^2)$. The squared normal coefficients change by $2ab$ and $-2ab$, respectively, with the factor $1/2$ included in the coefficients. Thus uniformly in $s$,

$$
C_2(sL)-C_3(sL)=L^2\left[v(f_{1/2+a}(s)-f_{1/2}(s))+2ab\,g(s)\right]+O(L^4).
$$

Outside the kink, $|\partial_x f_x(s)|\le1+O(L)$ for $x$ between $1/2$ and $1/2+a$, and $0\le g(s)\le1/4$. Choose $s=1/2+ML$ with fixed $M>|c|/2$. Both first legs and the middle leg are complete there. The derivative of $f_x$ tends to one and $g(s)$ tends to $1/4$, with errors $O(L)$. This supplies the matching lower bound for the maximum.

For a fixed positive exposure gain $\kappa$, use the frozen-RH full-spectrum Poisson readout $F$ at width $1/2$. The small positive lag formula $F'(t)=[\log t+\gamma_{\rm E}+\log(2\pi)]/(4Z)+O(t)$ gives

$$
\max_s |F(\kappa C_2(sL))-F(\kappa C_3(sL))|
=\frac{\kappa|c|}{2Z}\left(\frac v2+\frac b4\right)L^3\log(1/L)+O(L^3).
$$

For $s$ bounded away from zero both clock arguments are comparable to $L^2$, so the derivative is $\log L/(2Z)+O(1)$. Near zero they are comparable to $s^2L^2$. Both paths still lie on their first legs there and the clock difference is $O(s^2L^3)$ by smooth dependence of the first-leg clock on its direction. The extra derivative term proportional to $\log s$ then contributes uniformly $O(L^3)$. The two exact terminal clocks and their full-spectrum readouts coincide at $s=1$.

If the probe uses one shared ordinate and measures the cosine of the relative phase of the two paths, its mean deficit is $1-F(\kappa|C_2(sL)-C_3(sL)|)$. The small-lag monotonicity of $F$ makes its maximum occur at the largest clock difference. Integration of the derivative formula gives the maximum deficit $3\kappa|c|K_t L^3\log(1/L)/(16Z)+O(L^3)$.

For a fixed finite positive symmetric spectral law normalized on the retained zeros, the mean $F_N$ has $F_N(0)=1$ and $F_N'(t)=-\mu_2t+O(t^3)$, where $\mu_2>0$ is the second moment. The maximum difference when reading each path against zero exposure is

$$
 \max_s|F_N(\kappa C_2(sL))-F_N(\kappa C_3(sL))|
 =\frac{\kappa^2\mu_2 v|c|K_t}{16}L^5+O(L^6).
$$

To see where this maximum occurs, use the common leading clock $v f_{1/2}(s)L^2$. Before both first legs finish, its product with the leading difference is bounded by $v b|c|/16$ in units of $L^5$. In the $O(L)$ band about $s=1/2$, the leading clock is $v/4$, and the difference coefficient is bounded by $|c|K_t/4$. Beyond that band the product in units of $v|c|L^5$ is $(s^2-s+1/2)(1-s)(v+bs)$. Its two summands decrease on $[1/2,1]$. The first has derivative proportional to $-3s^2+4s-3/2<0$. For the second use $t=s(1-s)$ and write it as $bt(1/2-t)$, which decreases as $t$ moves down from $1/4$. The choice $s=1/2+ML$ attains the required leading coefficient. With the same finite law in the relative-phase probe, the maximum deficit is $\kappa^2\mu_2 c^2 K_t^2 L^6/32+O(L^7)$.

## Sample complexity for independent binary readouts

`MODEL / ARGUED` Let each shot return a binary outcome with dark rate $p_i(s)=(1-F(\kappa C_i(sL)))/2$ for route $i$. Each shot uses a fresh spectral draw and fresh detector randomness. The shutter fraction may be chosen adaptively from earlier outcomes. For every fixed target error in $(0,1/2)$, the minimax number of shots for the balanced pair is of order $L^{-4}/\log(1/L)$ under the full spectrum and $L^{-6}$ under a fixed finite spectrum.

For the full spectrum the maximum of the standardized squared rate gap $I_L(s)=(p_2-p_3)^2/[p_3(1-p_3)]$ has leading coefficient $\kappa c^2K_t^2/(16Zv)$ at order $L^4\log(1/L)$. Indeed, at $s=1/2+ML$ the dark rates are asymptotic to $\kappa v L^2\log(1/L)/(16Z)$ and their absolute difference to $\kappa |c|K_tL^3\log(1/L)/(16Z)$. For a fixed fraction before the joining band the coefficient of the standardized squared gap is proportional to $b^2s^2/v$. After the band it is proportional to $(1-s)^2(v+bs)^2/[v f_{1/2}(s)]$, which decreases as the difference coefficient decreases and the common clock increases. Within the band use the uniform clock difference bound and $f_{1/2}(s)=1/4+O(L)$. At very early fractions the squared gap divided by the dark rate is bounded by a constant times $L^4 s^2(\log(1/L)+|\log s|+1)$. The term with $\log s$ is uniformly lower order, and the remaining bound can be made a small fraction of the maximum by choosing a sufficiently small early interval. This proves the stated maximum coefficient.

For a fixed finite spectrum use $p_i=\mu_2\kappa^2 C_i^2/4+O(C_i^4)$. Then $I_L(s)=\mu_2\kappa^2(C_2-C_3)^2(1+O(L))$ at positive fractions, uniformly because $|C_2-C_3|/C_i=O(L)$. Its maximum has leading coefficient $\mu_2\kappa^2 c^2K_t^2/16$ at order $L^6$. Set $I_L(0)=0$ in both models.

The relative dark-rate difference is $O(L)$ uniformly at positive fractions in both models. The Bernoulli divergence at any fraction is therefore bounded by a uniform multiple of $I_L(s)$. The chain rule for divergence applies to a common adaptive shutter policy under the two routes and bounds the joint divergence for $n$ shots by a constant times $n\max_s I_L(s)$. Pinsker's inequality forces the error toward $1/2$ if this product tends to zero, and gives an order lower bound for any fixed target error below $1/2$. For the upper bound use the deterministic shutter $s=1/2+ML$ on every shot. The midpoint of the two dark-rate predictions gives an error bounded by a constant divided by $nI_L(s)$, by the variance of the sample mean. This attains both orders.

If the retained spectral mass is a fixed $\beta\in(0,1)$ and the apparatus instead puts the full-normalized truncated sum $\beta F_N$ directly into the dark rate, the common rate tends to $(1-\beta)/2$. The maximum rate difference is still of order $L^5$, with the coefficient scaled by $\beta$. Then the largest standardized squared rate gap is of order $L^{10}$. The same divergence and midpoint arguments give a sample count of order $L^{-10}$ in this model.

## Growing the spectral cutoff with the route scale

`ARGUED` Normalize the spectral law on the zeros retained below $T(L)$. If $T(L)\to\infty$ and $T(L)L^2\to0$, the independent binary sample count has order $L^{-6}/(T(L)\log T(L))$. The cosine expansion is uniform because every argument is $O(T(L)L^2)$. The finite-spectrum standardized gap is then $(1+o(1))\mu_2(T)\kappa^2 (C_2-C_3)^2$, where $\mu_2(T)\sim N(T)/Z\sim T\log T/(2\pi Z)$ by the positive-ordinate count. The same shutter and divergence arguments apply.

At $T(L)=\Lambda/L^2$ for fixed $\Lambda>0$, the full-spectrum sample order $L^{-4}/\log(1/L)$ is already attained. To compute the shutter coefficient, put $\ell=\log(1/L)$ and $x_0=\kappa v/4$. At $s=1/2+ML$ the retained dark rate and the signed difference satisfy

$$
 p_i\sim\frac{L^2\ell}{2\pi Z}\int_0^\Lambda\frac{1-\cos(x_0 t)}{t^2}\,dt,
 \qquad
 p_2-p_3\sim\frac{\kappa cK_t L^3\ell}{8\pi Z}\int_0^\Lambda\frac{\sin(x_0t)}{t}\,dt.
$$

Indeed, the counting measures $(\pi L^2/\ell)\sum_{\gamma>0}\delta_{L^2\gamma}$ tend to Lebesgue measure on bounded intervals by the zero-count asymptotic. The positive-ordinate Poisson mass tends to $Z$. Apply the measure limit to the finite cosine sum for $p_i$ and its derivative with respect to $C_i$. The rescaled kernels converge uniformly away from zero and are uniformly bounded at zero, so restricting to an interval away from zero and then shrinking the omitted interval gives the two integrals. The sine integral is positive for every $x_0\Lambda>0$ by pairing successive positive and negative half-waves with decreasing weight $1/t$.

For the adaptive lower bound, the finite cosine sum gives a uniform derivative bound $O(C_iT\log T)$. Retaining a fixed positive fraction of the cutoff with phase arguments at most one gives a uniform lower bound of order $C_i^2T\log T$ on the dark rate at positive fractions. The standardized information is at most $O((C_2-C_3)^2 T\log T)=O(L^4\ell)$, so the divergence chain rule applies to any adaptive shutter. The two positive integrals at the fixed shutter attain this order.

## Coherent comparison against the common terminal clock {#ou-actual-balanced-terminal-reference}

`MODEL / ARGUED` On the balanced branch write $C_*=C_2(L)=C_3(L)$, and put $d_s=\kappa(C_2(sL)-C_3(sL))$ for a fixed $\kappa>0$. At the shutter $s_0=1/2+ML$ with fixed $M>|c|/2$, both first legs and the middle leg have finished. Then $D=|d_{s_0}|=\kappa|c|K_tL^3/4+O(L^4)$ and $D_{\max}=\max_s|d_s|=D+O(L^4)$. [Prefix-clock gap](#ou-actual-balanced-prefix-clock)

One comparison uses a coherent two-arm query. With the same signed spectral ordinate $\Gamma$ and an equal additive latency $u(\Gamma)$ on the two arms, arm zero acquires phase $\Gamma[\kappa C_*+u(\Gamma)]$ and arm one acquires phase $\Gamma[\kappa C_i(sL)+u(\Gamma)]$ on route $i$. The apparatus supplies an extra lag $\kappa[C_*-C_3(sL)]$ on arm one using the known route-three clock and the same ordinate. The resulting relative phase is zero on route three and $\Gamma d_s$ on route two. The common latency disappears even when it depends on the height. This interface assumes a programmable lag driven by the same hidden mark and coherent access to both phase arms. Its cost unit is one such comparison. Realization by the original 64 gates is an open implementation question.

Let each block use one independent hidden draw from a fixed symmetric law for $\Gamma$. The protocol chooses the block length $m\le B$ before the draw and pays for all $m$ slots. The choice can depend on previous blocks. The protocol may use adaptive shutters, quantum memory and auxiliary systems, and has access to the mark only through the relative-phase query. For a fixed target error in $(0,1/2)$ and a fixed bounded spectrum with $0<\mu_2=\mathbb E\Gamma^2$ and $|\Gamma|\le T$, the optimal worst-case comparison budget has order
$$
\Theta\!\left(\max\{D^{-1},(BD^2)^{-1}\}\right).
$$
The constants can depend on the law and target error, uniformly in the integer $B\ge1$. For the full unlabelled signed Poisson spectrum of width $1/2$ the order is
$$
\Theta\!\left(\frac{1}{D\log(1/D)}\right)
  =\Theta\!\left(\frac{L^{-3}}{\log(1/L)}\right)
$$
for every $B$, including unlimited reuse within each block.

For the lower bounds, fix an earlier classical record and a block length $m$. Let $\Phi_x$ be the block channel for a fixed scalar ordinate $x$, including its output record and all quantum memory. Adaptive shutters can be controlled by coherently stored outcome registers after dilating the intervening operations. In each comparison the generator is the controlled version of $d_s|1\rangle\langle1|$ and has norm at most $D_{\max}$. The query and its first two derivatives have operator norms bounded by $1,D_{\max},D_{\max}^2$, respectively. The product rule then bounds the first two derivatives of the full isometry by $mD_{\max}$ and $m^2D_{\max}^2$. Applying the product rule to its induced channel and tracing out inaccessible registers gives the corresponding diamond-norm bounds $2mD_{\max}$ and $4m^2D_{\max}^2$. Taylor expansion for the pair $x,-x$ cancels the first derivative at zero. Thus the diamond distance between their average and $\Phi_0$ is at most a constant times
$$
\min(1,m|x|D_{\max},m^2x^2D_{\max}^2).
$$
This estimate applies to the incoming memory with any auxiliary system. To sum over blocks, let each hybrid use route three before the block being replaced and route two afterward. Earlier records therefore follow the route-three law at every replacement. Condition on that record, apply the block bound and contract the trace distance under the subsequent protocol. With zero slots after termination, the expected sum of the announced lengths under route three is at most the worst-case budget $N$. This argument charges the announced slots even when the protocol stops using a mark early.

In the bounded case the averaged block bound is at most a constant times $m\min(TD_{\max},BT^2D_{\max}^2)$. The final trace distance must be bounded away from zero to achieve the target error, giving the lower order. For the upper order use $s_0$, a fresh $|+\rangle$ qubit for each mark, and $m=\min(B,\lfloor a/(TD)\rfloor)$ repetitions on that qubit for a fixed small $a>0$. Measuring in the $|\pm\rangle$ basis gives dark probability zero on route three and $\mathbb E\sin^2(m\Gamma d_{s_0}/2)\asymp\mu_2m^2D^2$ on route two. Reporting route two on the first dark event costs at most order $1/(mD^2)$ comparisons for the prescribed error.

For the full Poisson law the positive magnitudes have weights $(1/4+\gamma^2)^{-1}/Z$, where $Z$ is their positive-ordinate normalizer and zeros are counted with multiplicity. The Riemann–von Mangoldt count gives $\Pr(|\Gamma|>H)=O(\log H/H)$ for large $H$ by summing dyadic bands, and $\mathbb E[\Gamma^2;|\Gamma|\le H]=O(H\log H)$ by bounding each summand by $1/Z$. Averaging the quadratic block bound with cutoff $H=(mD_{\max})^{-1}$ gives $O(mD_{\max}[1+\log^+(1/(mD_{\max}))])$. When the cutoff is bounded, the constant channel bound yields the same estimate. Summing gives $O(ND\log(1/D))$ for the output distance. Fresh single comparisons at $s_0$ give dark probability $(1-F(D))/2\sim D\log(1/D)/(8Z)$ on route two and zero on route three, which attains the lower order. [Small-lag Poisson asymptotic](#ou-actual-balanced-prefix-clock)

### Retaining a growing band for the registered signed drive

Condition the Poisson law on $|\Gamma|\le T$, where $T\to\infty$ and $TD\to0$. Then the same block model has sharp comparison cost
$$
\Theta\!\left(\max\left\{\frac{1}{D\log T},\frac{1}{BT\log T\,D^2}\right\}\right).
$$
The conditional second moment is asymptotic to $T\log T/(2\pi Z)$ by the zero count, since $\gamma^2/(1/4+\gamma^2)=1-O(\gamma^{-2})$. For $mD_{\max}\le 1/T$ the averaged block distance is $O(m^2D_{\max}^2T\log T)$ by this moment. For $mD_{\max}>1/T$ use the full Poisson block bound divided by the retained mass, which tends to one. Its logarithmic factor is $O(\log T)$ in this range. In both ranges the bound divided by $m$ is $O(\min(BT\log T\,D^2,D\log T))$. The same adaptive block replacement gives the lower cost bound. Repeating $m=\min(B,\lfloor a/(TD)\rfloor)$ calls makes the dark probability of order $m^2D^2T\log T$. Its reciprocal times $m$ attains the displayed cost.

At $s_0$ the programmed lag $\tau=\kappa[C_*-C_3(s_0L)]$ is $\kappa vL^2/4+O(L^3)$. With the retained signed drive, use the zero–$\pi$ S arm and the outer semicircle in their common registered spin frame. At signed displacement $z$ from their midpoints their tangent lifts are $\exp(2|z|e)$ and $\exp(-ze)$, since the tangent-angle increments are $4|z|$ and $-2z$. The relative lift $V(z)=\exp((2|z|+z)e)$ gives $V(z)V(-z)^{-1}=\exp(2ze)$. Taking $z=\Gamma\tau/4$ and representing $e$ by $-iZ_{\rm P}$ for Pauli $Z_{\rm P}$ supplies the relative factor $e^{i\Gamma\tau}$. The four segments each use a displacement of absolute value $|\Gamma|\tau/4$, so a single echo remains in the registered arc charts up to height $T$ of order $L^{-2}$ when its constant is chosen small enough. With this cutoff, fresh marks require $\Theta(L^{-4}/\log(1/L))$ comparisons. Reusing each mark for order $L^{-1}$ comparisons already attains $\Theta(L^{-3}/\log(1/L))$. This connects the signed drive to the lag control. The coherent terminal and prefix phases are separate inputs to the comparison.

### Bounded residual relative latency

Suppose each comparison adds a relative lag $r$ in clock units after calibration, with $|r|\le\epsilon$. The nuisance choices can differ between the two path hypotheses and can depend on the mark and earlier blocks. For the bounded spectrum the same comparison order holds when $\epsilon\le\theta D$ for a fixed $\theta<1/2$. Repeat at $s_0$ on a single qubit for each block. The total residual has absolute value at most $m\epsilon$. Choose the fixed constant $a$ above small enough that all possible final phases stay in the first monotonic region of the dark probability. Pointwise in the mark, the route-three probability is at most $\sin^2(m|\Gamma|\epsilon/2)$ and the route-two probability is at least $\sin^2(m|\Gamma|(D-\epsilon)/2)$. Their difference is bounded below by a constant times $m^2\Gamma^2D(D-2\epsilon)$, by the product identity for the difference of two squared sines. Averaging gives a conditional probability gap of order $\mu_2m^2D^2$, and both conditional probabilities are bounded above by a constant times that scale. For a fixed number of blocks, the sum of the dark indicators minus their conditional means has variance bounded by the number of blocks times this upper bound. A count test with threshold midway between the two uniform conditional bounds therefore attains the same order. The exact-calibration case is admissible under the residual budget and supplies the lower bound.

At $\epsilon\ge D_{\max}/2$ the allowed choices $r_3(s)=d_s/2$ and $r_2(s)=-d_s/2$ give the same relative phase at every shutter and every mark. This produces identical observation laws under any allowed comparison policy. Together with $D_{\max}/D\to1$, the bounded-spectrum result locates the residual tolerance to leading order at $\kappa|c|K_t L^3/8$.

## Phase resolution of the original bilateral words {#ou-actual-balanced-native-phase-resolution}

`MODEL / ARGUED` Give the two coherent path arms controlled word endpoints $G_0,G_1$ from the signed bilateral Hurwitz group $G=(H\times H)/\{\pm(1,1)\}$. The four-mode carrier may have any initial complex density matrix $\rho$. Trace it out after the comparison. Words and preparations may be chosen by a classical mixture, even with access to the spectral mark. The input path qubit is arbitrary and its basis labels are preserved. In the $10$ coherence convention the output multiplier is $z=\operatorname{tr}(\rho G_0^\dagger G_1)$. This interface uses full coherent word endpoints and a fixed relative phase convention for their controlled lifts.

The attainable multipliers are exactly the convex hull of $\mu_{12}=\{e^{ij\pi/6}:0\le j<12\}$. A unit in $H$ has order dividing $12$, so each relative word $A=G_0^\dagger G_1$ satisfies $A^{12}=I$. Its spectral decomposition makes $z$ a convex combination of elements of $\mu_{12}$. For the reverse inclusion, take the literal word endpoint $A(q)=i q\bar u$ with $u=(1+i+j+k)/2$. Let $d=(1+i+j-k)/2$ and $b=(1+i-j+k)/2$. The two literal gates $(u,d)$ then $(d,b)$ give $(du,bd)=(i,u)$. Left multiplication by $i$ and right multiplication by $\bar u$ commute. In the complexification their product has characteristic polynomial $x^4-x^2+1$. Indeed the trace of $q\mapsto a q\bar b$ is $4\Re(a)\Re(b)$, so the traces of the first four powers are $0,2,0,-2$, giving the stated polynomial by Newton's identities. A fixed eigenstate of eigenvalue $e^{i\pi/6}$ with word $A^j$ on arm one and the identity on arm zero realizes each vertex. Classical mixing gives the whole polygon. [Native group and its generation](appendix-a-actual-body-transport.md)

Write $\mathcal D_z$ for the path channel with multiplier $z$. For a target phase channel $\mathcal D_{e^{i\theta}}$, its diamond distance to $\mathcal D_z$ is $|e^{i\theta}-z|$. The difference retains only the off-diagonal entries. It factors as $|e^{i\theta}-z|$ times a phase conjugation composed with $(\operatorname{id}-\operatorname{Ad}_{Z_{\rm P}})/2$, where $Z_{\rm P}$ is Pauli $Z$. The diamond norm of the last factor is one by the triangle inequality and a $|+\rangle$ test. For $0\le|\theta|\le\pi/6$ the orthogonal projection of the target onto the polygon lands on the adjacent side, so the optimal half-diamond error is
$$
\frac{\cos(\pi/12-|\theta|)-\cos(\pi/12)}{2}
=\frac{\sin(\pi/12)}{2}|\theta|+O(\theta^2).
$$
At every fixed nonzero ordinate of the terminal comparison, $\theta=\Gamma d_{s_0}$ and $D=|d_{s_0}|=\Theta(L^3)$. Hence the best channel approximation in this interface already has error of order $D$ even when the word selector knows the ordinate. A single unlabelled symmetric draw has the real multiplier $F(D)\in[-1,1]$. The two native phases $1,-1$ can reproduce that marginal exactly.

### Repeating the same relative word within a marked trial

Retain one carrier and relative word $A$ selected at the start of the trial. In the common frame make $m$ controlled applications of $A$ on arm one and the identity on arm zero. The observed moment is $\operatorname{tr}(\rho A^m)$ before mixing over preparations. A $|+\rangle$ input gives dark probability $p_m=(1-\Re\mathbb E\operatorname{tr}(\rho A^m))/2$. Consequently $p_{12}=0$ and
$$
p_2\le c_{\rm nat}p_1,\qquad c_{\rm nat}=4\cos^2(\pi/12)=2+\sqrt3 .
$$
For every nonidentity vertex $e^{i\phi}\in\mu_{12}$, $(1-\cos2\phi)/(1-\cos\phi)=4\cos^2(\phi/2)\le c_{\rm nat}$. The identity contributes zero to both probabilities. Equality is attainable by a mixture of the identity and a nearest nonidentity vertex, giving the line $p_2=c_{\rm nat}p_1$ for $0\le p_1\le\sin^2(\pi/12)$.

For a fixed nondegenerate bounded spectrum, the target probabilities $p_m^*=\mathbb E\sin^2(m\Gamma D/2)$ satisfy $p_m^*=\mu_2m^2D^2/4+O(D^4)$ for fixed $m$. The exact best uniform error for matching $(p_1^*,p_2^*)$ at sufficiently small $D$ is $(p_2^*-c_{\rm nat}p_1^*)/(1+c_{\rm nat})$. The inequality supplies the lower bound and moving the two coordinates by equal magnitudes in opposite directions lands on the attainable line segment. In either spectrum the twelve-call witness compares zero to $(1-F(12D))/2$. This is asymptotic to $36\mu_2D^2$ in the bounded model and $12D\log(1/D)/(8Z)$ for the full Poisson spectrum. These bounds concern the retained relative word interface. A new independently programmed word at each repetition or an intermediate nonnative measurement changes the observed moment law. [Terminal comparison and Poisson asymptotic](#ou-actual-balanced-terminal-reference)

### Two different relative words

The bounded-spectrum obstruction also holds when the two slots use different native relative words. Use the same randomized prescription for the carrier and ordered words $A,B$ across three tests. The tests bypass either slot or use both slots with product $AB$. The prescription is independent of which bypass is selected. Write $p_A,p_B,p_{AB}$ for the respective dark probabilities. The sharp inequality is
$$
p_{AB}\le \left(2+\frac{4\sqrt2}{3}\right)\frac{p_A+p_B}{2}.
$$
For each ordered pair set $Q_X=2I-X-X^\dagger$. Each of the three probabilities is $\operatorname{tr}(\rho Q_X)/4$ before mixing. For $k=2+4\sqrt2/3$, the finite matrix check is $k(Q_A+Q_B)-2Q_{AB}\succeq0$ on all $288^2$ ordered pairs. To reproduce the check, use the $24$ Hurwitz units with twice-coordinate integer numerators and keep one representative of simultaneous negation. Form $N_X=2X$, put $D_X=4I-N_X-N_X^\mathsf T$, and test $M=6(D_A+D_B-D_{AB})+4\sqrt2(D_A+D_B)$, where $N_{AB}=N_AN_B/2$. The coefficients of $\det(tI+M)$ are sums of principal minors and are nonnegative in exact $\mathbb Z[\sqrt2]$ arithmetic for every pair. Since $M$ is symmetric and this polynomial has no positive root, $M$ is positive semidefinite. An equality witness uses the unit pairs with doubled coordinates $((1,-1,-1,-1),(1,1,-1,-1))$ and $((1,1,-1,-1),(1,-1,1,-1))$. Here $\det M=0$ while $\det(D_A+D_B)>0$, so a unit vector in the kernel has a nonzero denominator.

The same carrier with $(B^{-1},A^{-1})$ exchanges $p_A,p_B$ and preserves $p_{AB}$. Mixing the witness equally with this reversal, then mixing with idle, reaches the line $p_A=p_B$, $p_{AB}=kp_A$ near zero. For the bounded ideal law, the three targets are $(p_1^*,p_1^*,p_2^*)$ and the exact best uniform error for sufficiently small $D$ is $(p_2^*-kp_1^*)/(1+k)$. It is asymptotic to $(4-k)\mu_2D^2/[4(1+k)]$. The three bypass tests use a common two-slot preparation even though the endpoint words may be different and their random choices correlated.

### Twelve slots with different relative words

A cycle test for the full Poisson law can also allow different words in all twelve slots. Fix one randomized recipe for an ordered list $A_1,\ldots,A_{12}$ and its input carrier. Use coherent bypasses and retain the same carrier throughout each test. A mixed carrier can be purified in an untouched reference. Within one draw let $v_0$ be the input vector and $v_k=A_k\cdots A_1v_0$. For $1\le k\le11$, use a two-arm test of the histories $\{1,\ldots,k\}$ and $\{1,\ldots,k-1,12\}$. Its dark probability is $q_k=\mathbb E\|v_k-A_{12}v_{k-1}\|^2/4$. In the ideal terminal comparison these histories have equal phase on every mark, so all eleven $q_k^*$ vanish.

The all-used versus all-bypassed test has dark probability $p_{\rm all}=\mathbb E\|v_{12}-v_0\|^2/4$. The last recurrence $v_{12}=A_{12}v_{11}$ is exact and $A_{12}^{12}=I$. Telescoping $v_{12}-A_{12}^{12}v_0$ and applying the triangle inequality in the space of square-integrable vectors gives
$$
\sqrt{p_{\rm all}}\le\sum_{k=1}^{11}\sqrt{q_k}.
$$
Thus matching the twelve test probabilities to maximum error $\epsilon$ requires $p_{12}^*-\epsilon\le121\epsilon$. For the full Poisson law this gives an error of order at least $D\log(1/D)$ even with slot-specific words. Conversely all identity words have maximum error $p_{12}^*$ in these tests. The resulting order is sharp for a single recipe held fixed across the bypass tests.
