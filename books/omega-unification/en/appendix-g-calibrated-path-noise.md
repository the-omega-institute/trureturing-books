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

`MODEL / ARGUED` Prepare the arrival tangent as the Hopf vector and use $h_B$ for the analyzer of the prime-2 readout. In that protocol $J$ is the slope jump and $r=1/128$ is the controlled delay. For a common cutoff $T\ge10000$ and an absolute error at most $g_{\min}Jr/256$ in every raw mean, the reference-normalized result has absolute error below $1/8$. Thus this single terminal coordinate distinguishes the matched routes at an error allowance that does not shrink with the path length. The spectral sampling takes the frozen classical RH as input and uses the same ordinate law in the route and reference channels. [Prime-2 readout and finite-height bound](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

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

## Bounded time distortion leaves a cubic separation {#ou-actual-balanced-bilipschitz-retiming}

`ARGUED` Keep the two actual balanced routes, their physical arclength parameter on $[0,L]$, and the equal terminal overlap-clock value. Fix $0<m\le1\le M<\infty$. Allow an increasing bijection $\phi:[0,L]\to[0,L]$ with $m(t'-t)\le\phi(t')-\phi(t)\le M(t'-t)$ for all $t<t'$. Use a common clock scale. Then
$$
\inf_\phi\sup_{0\le t\le L}|C_2(\phi(t))-C_3(t)|=\Theta_{m,M}(L^3).
$$
The identity alignment gives the upper bound by the synchronous prefix expansion. The lower bound uses the reset of the clock derivative at the last join. [Synchronous prefix-clock gap](#ou-actual-balanced-prefix-clock)

Let $t_i$ be each route's last join time and $H_i=C_i(t_i)$. Both $t_i=L/2+O(L^2)$. At the common post-join shutter $s_0L$ the last leg has elapsed time $O(L^2)$ on both routes, so $C_i(s_0L)-H_i=O(L^4)$. The synchronous expansion therefore yields
$$
H_2-H_3=cK_tL^3/4+O(L^4).
$$
Set $A=|H_2-H_3|=\Theta(L^3)$. On any short leg, the endpoint-normal clock derivative with respect to its elapsed length $u$ is $2v_i u+O(u^2)$ by the smooth expansion, with $v_i$ bounded above and bounded away from zero in the common regular patch. Thus the last-leg clock after its join grows quadratically with positive coefficients bounded uniformly. On the last half of the first leg of route two its derivative is comparable to $L$.

Write $E=\|C_2\circ\phi-C_3\|_\infty$ and assume $E<A/2$, since otherwise the lower bound already holds. Put $w=\phi(t_3)$. Then $C_2(w)-H_2$ has the sign of $H_3-H_2$ and magnitude between $A/2$ and $3A/2$. If $w>t_2$, write $a=w-t_2$. Quadratic growth gives $a\asymp\sqrt A$. For $h=\lambda a$ with sufficiently small fixed $\lambda>0$, the retimed route-two clock increments by at least $c_1ma h$, while route three increments by at most $c_2h^2$. Choose $\lambda$ so the former exceeds the latter by a positive constant times $a^2$. The difference of these increments is at most $2E$, giving $E\gtrsim A$.

If $w<t_2$, set $a=t_2-w$. Since $C_2(t_2)-C_2(t_2/2)$ is of order $L^2$ while $A=O(L^3)$, $w$ lies in the last half of the first leg. The derivative bounds give $a\asymp A/L$. Take $h=a/(2M)$. The retimed route-two interval remains within the first leg and its clock increment is at least $c_1 m L h$. Route three again increments by at most $c_2h^2$. Here $h^2=o(A)$, so $2E\gtrsim A$. Both choices of $h$ lie within the last leg of route three for sufficiently small $L$.

With arbitrary increasing homeomorphisms there is an exact alignment $\phi=C_2^{-1}\circ C_3$, since both clocks are strictly increasing with identical endpoints. The nonzero join-height gap makes $\phi(t_3)$ a regular interior point of route two. In particular $\phi(t_3+h)-\phi(t_3)\asymp h^2$ as $h\downarrow0$ at fixed $L$, so the alignment lacks a positive bi-Lipschitz lower bound. Common rigid changes of the normal frame preserve every overlap and all these claims.

In the same-mark frozen-RH Poisson readout with fixed gain $\kappa>0$, the infimum over the bounded retimings of the largest deficit $1-F(\kappa|C_2(\phi(t))-C_3(t)|)$ has order $L^3\log(1/L)$. Each lag is uniformly $O(L^2)$. On this small interval the deficit is increasing, and at the cubic scale its asymptotic is proportional to lag times the logarithm of its reciprocal. [Small-lag spectral asymptotic](#ou-actual-balanced-prefix-clock)

### Exact feasibility criterion for a given tolerance

For a candidate uniform tolerance $E\ge0$, bound the retiming at each point by
$$
\ell_E(t)=C_2^{-1}\!\left(\max(0,C_3(t)-E)\right),\qquad
u_E(t)=C_2^{-1}\!\left(\min(C_2(L),C_3(t)+E)\right).
$$
At the endpoints set both bounds equal to the corresponding endpoint. A feasible retiming exists exactly when, for every $s<t$,
$$
\ell_E(s)+m(t-s)\le u_E(t),\qquad
\ell_E(t)-M(t-s)\le u_E(s).
$$
Necessity follows by combining the bounds with the two slope inequalities. For sufficiency define $\phi(t)$ as the supremum over $s\in[0,L]$ of $\ell_E(s)+m(t-s)$ for $t\ge s$ and $\ell_E(s)+M(t-s)$ for $t<s$. For each fixed $s$ the function has slopes in $[m,M]$, and the supremum preserves those two increment bounds. The term $s=t$ gives the lower obstacle. The pairwise inequalities give the upper obstacle. The endpoint constraints then make $\phi$ an increasing bijection with clock error at most $E$. This criterion applies at each $L$ also when the two distortion bounds depend on $L$.

### Sharp cost when the distortion bound varies with length

For a symmetric slope bound $[B^{-1},B]$ with arbitrary $B\ge1$, write $E_B(L)$ for the smallest uniform clock error. There are positive constants independent of $B$ and small $L$ for which
$$
E_B(L)\asymp\min\{L^3,L^2/B^2\}.
$$
Thus $B(L)\sqrt L\to\infty$ is necessary and sufficient for error $o(L^3)$. Under the same-mark Poisson readout, the optimum largest deficit is of order $E_B(L)\log(1/E_B(L))$.

The symmetric retiming class is invariant under taking inverses, and uniform clock error is preserved by the inverse change of variable. For the lower bound orient the retiming from the route with the higher join clock to the route with the lower join clock. Let $H_-$ be the last-join clock of the latter and $H_+$ the first-join clock of the former. The middle-leg clock is $O(L^6)$, so $A_0=H_+-H_-\asymp L^3$. Choose $x=\lambda\min(A_0,L^2/B^2)$ with a fixed sufficiently small $\lambda>0$. On the route with higher join clock, the times at clock heights $H_-+x/4$ and $H_-+x$ lie in the last half of its first leg. Their time difference is at most $Kx/L$, since the clock derivative there is bounded below by a positive multiple of $L$. If the uniform error is less than $x/16$, the corresponding retimed interval lies beyond the lower route's last join. Its two heights differ by at least $5x/8$ and are at most $17x/16$ above $H_-$. The quadratic growth from that join bounds its clock derivative by a constant times $\sqrt x$. Its time difference is therefore at least $k\sqrt x$. The upper slope limit then gives $k\sqrt x\le BKx/L$, contrary to the choice of $\lambda$. This proves the lower bound.

For the upper bound use the inverse clocks $T_i=C_i^{-1}$ on $[0,H_*]$, where $H_*=C_2(L)=C_3(L)$. For all $p<q$ and both routes, some common $K\ge1$ satisfies
$$
\frac{q-p}{KL}\le T_i(q)-T_i(p)\le K\sqrt{q-p}.
$$
The lower bound uses the physical clock derivative bound $KL$. For the upper bound the clock increment within each leg bounds a positive multiple of the elapsed time increment squared. Partitioning at the finitely many joins and applying Cauchy–Schwarz gives the displayed bound. Set $E=K^4 L^2/B^2$. If $E\ge H_*$, the identity retiming gives error at most $E$. Otherwise take $s<t$ and put $y=C_3(t)-C_3(s)$. The case $(s,t)=(0,L)$ satisfies the two feasibility inequalities directly. For all other pairs with $y\le E$, the padded clock intervals at $s,t$ overlap in the order $\ell_E(t)\le u_E(s)$, and the clock separation between $\ell_E(s)$ and $u_E(t)$ is at least $E$. This uses one padding even if one of the two points is an endpoint. The inverse bounds give $u_E(t)-\ell_E(s)\ge E/(KL)\ge(t-s)/B$. When $y>E$, the upper constraint follows from $\ell_E(t)-u_E(s)\le K\sqrt y\le B(t-s)$, and the lower constraint follows from $u_E(t)-\ell_E(s)\ge y/(KL)\ge(t-s)/B$. The criterion supplies a retiming with error at most $E$. Taking the better upper bound from this construction and synchronous alignment proves the stated order.

### Separate bounds on compression and expansion

Orient the alignment from the route with the higher join heights to the route with the lower heights, and retain $A_0=H_+-H_-$. For arbitrary bounds $0<m\le1\le M$, the optimal error in this orientation is
$$
\asymp\min\{A_0,\max(L^2/M^2,A_0m^2)\}.
$$
In the opposite orientation substitute $(1/M,1/m)$ for $(m,M)$. The proof for the upper slope limit uses the same two heights just above $H_-$ as in the symmetric case with $M$ in place of $B$. For the lower slope limit, suppose the error is less than $A_0/2$. The last join of the higher route then maps to the final leg of the lower route at elapsed time comparable to $\sqrt{A_0}$. An interval of source duration $h=\lambda m\sqrt{A_0}$ immediately after that join has a target clock increment at least $k m\sqrt{A_0}h$ and a source clock increment at most $K h^2$. A sufficiently small fixed $\lambda$ makes their difference at least a constant times $A_0m^2$.

For the upper bound let $E$ be a sufficiently large fixed multiple of $\max(L^2/M^2,A_0m^2)$. The identity suffices for the claimed order if $E>A_0/4$. In the remaining range the upper slope inequality follows from the inverse clock bounds with $M$ in place of $B$. To establish the lower slope inequality, use the higher route for the source and the lower route for the target in the obstacle criterion. For a height $z$ off the joins let $a_h(z),a_l(z)$ be their clock derivatives at height $z$. On the complement of
$$
S=[0,A_0]\cup[H_+,H_++2A_0]
$$
one has $a_l(z)\le K a_h(z)$. Below $H_+$ the source is still on its first leg and its derivative is comparable to $\sqrt z$, which bounds the target derivative up to a constant. Above $H_++2A_0$ the source is on its last leg, and the elapsed clock heights of the two final legs are comparable. On the $E$-neighborhood of $S$ inside $[0,H_*]$, the target derivative is at most $K\sqrt{A_0}$. Near zero this follows from the first-leg bound. Near $H_+$ it follows from the target's final-leg bound and $E\le A_0/4$.

For source heights $p<q$, the source time spent in $[p,q]\setminus S$ is at most $K$ times the target time between $p$ and $q$, by integrating the reciprocal derivatives. The source time spent in $[p,q]\cap S$ is at most $K\sqrt y$, where $y$ is the length of this height set, by the inverse square-root bound on at most two intervals. When $y>0$, the padded interval $[\max(0,p-E),\min(H_*,q+E)]$ contains the $E$-neighborhood of any height it meets in $S\cap[p,q]$, clipped to the clock range. This neighborhood has length at least $E$. It also contains the slow set of length $y$. The target time across the padded interval is consequently at least $\max(E,y)/(K\sqrt{A_0})$. Since $E$ is a sufficiently large multiple of $A_0m^2$, half of that target time covers $m$ times the source time in $S$. The other half covers the time outside $S$, because in the range $E\le A_0/4$ the same choice ensures $m\le1/(2K)$. For $y=0$ the estimate outside $S$ alone suffices. The resulting lower slope inequality completes the construction.

### Leading coefficient at the distortion transition

Suppose $B\sqrt L\to r\in(0,\infty)$. Put $a_0=|c|K_t/4$, let $v>0$ be the common limiting quadratic clock coefficient of the outer legs, and set $\rho=r/\sqrt v$. Then $E_B(L)/L^3\to e_*$, where
$$
e_*=\begin{cases}
1/(8\rho^2),&a_0\ge 3/(8\rho^2),\\
\text{the unique root in }(0,a_0)\text{ of }\sqrt{a_0-e}=\rho(a_0+e),&a_0<3/(8\rho^2).
\end{cases}
$$

Orient the retiming from the higher join heights to the lower. In the height coordinate $x=(z-H_-)/L^3$, the target inverse clock, referred to its last join and divided by $L^{3/2}$, converges uniformly on every bounded interval to $\sqrt{x_+/v}$. This follows from the final-leg expansion for $x>0$. For $x<0$, a change of height $O(L^3)$ before the target's last join takes $O(L^2)$ time on the first leg, plus at most the middle leg's $O(L^3)$ time. The source first leg ends at $x=a_0+o(1)$. On closed intervals below $a_0$ its inverse time increment between scaled heights $x<y$ is $L^2(y-x)(1+o(1))/v$, since its physical clock derivative is $vL+o(L)$ there. Throughout bounded scaled height intervals, including just after the source join, that derivative is at most $vL+o(L)$.

For a trial tolerance $eL^3$ with fixed $e>0$, the lower slope inequality holds for small $L$ by the preceding source-time estimate with $m=B^{-1}$. The limiting upper slope constraint is
$$
\sqrt{(y-e)_+}-\sqrt{(x+e)_+}\le\rho(y-x)\qquad (x<y\le a_0).
$$
Every strict violation with $y<a_0$ gives a violation at small positive $L$ by the inverse clock limits. The boundary $y=a_0$ follows by continuity. Conversely, a finite-$L$ violation of the upper inequality has clock interval length between $eL^3$ and $O(L^3)$ by the inverse clock bounds. It must be within $O(L^3)$ of $H_-$. Along any sequence of intervals farther away on the left, both routes are on their first legs and their clock derivatives at each height are comparable. Farther away on the right, the same comparability holds on the two final legs. These intervals obey the upper slope inequality as $B\to\infty$. For intervals within $O(L^3)$ of $H_-$, take a convergent subsequence of the scaled endpoints. A limiting upper endpoint $y>a_0$ would force order $L^{3/2}$ source time in the portion beyond the source's last join, whereas the target inverse difference is $O(L^{3/2})$ before multiplication of the source time by $B$. Therefore $y\le a_0$. The uniform upper bound on the source derivative and the target inverse limit imply the displayed inequality must be saturated or violated in the limit.

For $0<e<a_0$, set $u=y-e$ and $w=x+e$. Only $u>0$ and $w<u$ can constrain the inequality. For fixed $u$, the expression $\rho w-\sqrt{w_+}$ is maximized among $w\le u$ at $w=0$ or $w=u$, by convexity on $[0,u]$ and monotonicity on $(-\infty,0]$. The latter choice has strict surplus $2\rho e$. Thus the limiting constraint reduces to
$$
\max_{0\le u\le a_0-e}(\sqrt u-\rho u)\le2\rho e.
$$
The maximum occurs at $u=\min(a_0-e,1/(4\rho^2))$. The smallest feasible $e$ is exactly the stated $e_*$. For $e>e_*$ with $e<a_0$ the constraint has strict surplus on all pairs that could violate the finite-$L$ condition, so the compactness argument gives feasibility for small $L$. For $e<e_*$ a strict witness below $a_0$ gives infeasibility. Taking both limits proves the coefficient formula.

### Relative gain with the terminal reading retained

Write $C_h,C_l$ for the higher- and lower-join clocks and let $E_g(L)$ be the minimum uniform error allowing a positive static relative gain $g$ on $C_l\circ\phi$. Keep the endpoints in the uniform error. The gain is constant along a path and may be calibrated for each length $L$. A nonunit gain held fixed as $L\to0$ incurs endpoint error $\Theta(L^2)$. A fit of error $E$ satisfies $|g-1|H_*\le E$ at the terminal point, so $\|C_l\circ\phi-C_h\|_\infty\le2E$. If $E_0(L)$ is the optimum with unit relative gain for the same set of retimings, then $E_0(L)/2\le E_g(L)\le E_0(L)$. This keeps the order for both symmetric and asymmetric slope bounds. For a fixed retiming, write $P=C_l\circ\phi$ and $Q=C_h$. The exact error after optimizing gain is
$$
\sup_{s,t>0}\frac{|P(s)Q(t)-P(t)Q(s)|}{P(s)+P(t)}.
$$
Indeed, the constraints on the gain are the intervals $[(Q(t)-E)/P(t),(Q(t)+E)/P(t)]$ for $t>0$. The displayed quantity is the least $E$ for pairwise intersection. The endpoint interval is compact and lies in the positive half-line at the optimum, since unit gain gives error strictly below $H_*$. Pairwise intersection therefore supplies an admissible common gain. The $t=0$ constraint holds identically.

Let $B\sqrt L\to r\in(0,\infty)$, with $a_0,v,\rho$ as above. Since the two outer legs tend to half the total arclength, $H_-=vL^2/4+o(L^2)$ and $H_*=vL^2/2+o(L^2)$. Write $\eta_0=\lim H_-/H_*=1/2$. The calibrated leading coefficient $e_g=\lim E_g(L)/L^3$ is
$$
e_g=\begin{cases}
1/(8\rho^2),&a_0\ge (3+\eta_0)/(8\rho^2),\\
\text{the unique root in }(0,a_0/(1+\eta_0))\text{ of }\sqrt{a_0-(1+\eta_0)e}=\rho(a_0+(1-\eta_0)e),&a_0<(3+\eta_0)/(8\rho^2).
\end{cases}
$$

To prove this coefficient, test a tolerance $E=eL^3$. Its endpoint bound allows a shift $(g-1)H_-/L^3\le\eta_0 e+o(1)$ of the low join height in scaled units, with $g=1+O(L)$. The limiting inverse target clock about the shifted join $gH_-$ is still $\sqrt{x_+/v}$. The source first leg ends at scaled height at least $a_0-\eta_0 e+o(1)$. A strict violation of the limiting upper slope inequality with $y<a_0-\eta_0 e$ gives a violation for every admissible $g$ by using the heights $gH_-+xL^3$ and $gH_-+yL^3$. Thus the necessary condition is the preceding upper slope inequality on $x<y\le a_0-\eta_0 e$.

For sufficiency take a strictly feasible $e$ with $e<a_0/(1+\eta_0)$. Choose $g=1+(1-\tau)E/H_*$ with a sufficiently small fixed $\tau>0$. This changes the upper endpoint in the limiting inequality to $a_0-(1-\tau)\eta_0 e$, preserving strict slack on the pairs with $y-x\ge2e$. At finite $L$, the gain-adjusted time obstacles contain the unit-gain obstacles of tolerance $\tau E$, by the triangle inequality. The lower slope row is therefore feasible. Any violation of the upper slope row also violates the unit-gain upper row at tolerance $\tau E$. The preceding localization argument confines such a pair to a height interval of length $O(L^3)$ within $O(L^3)$ of $H_-$, with upper limiting source height at or below the first join. In the shifted coordinates the finite-$L$ violation would then saturate or violate the limiting upper slope inequality, against its strict slack. The resulting optimization is
$$
\max_{0\le u\le a_0-(1+\eta_0)e}(\sqrt u-\rho u)\le2\rho e.
$$
The same maximization over $u$ yields the two stated branches. If the physical observation assigns the free gain to the opposite route, taking the inverse retiming and replacing $g$ by $1/g$ multiplies the error by $1/g=1+O(L)$ for admissible fits. This preserves the leading coefficient.

For $B\sqrt L\to0$, the calibrated coefficient is $a_0/(1+\eta_0)$. Below this value the same two-height witness has a positive limiting left side and zero right side. For the upper bound set $e=a_0/(1+\eta_0)$ and use identity time with $g=1+eL^3/H_*$. At any fixed arclength fraction $s<1/2$ the leading signed high-minus-low clock gap is $|c|b s^2 L^3$, and the gain subtracts $2e s^2 L^3$. On $s>1/2$ the leading gap is $|c|(1-s)(v+bs)L^3$, decreasing to zero, and the gain subtracts an increasing quantity between $\eta_0e L^3$ and $eL^3$. In the shrinking join band the synchronous gap lies between $-o(L^3)$ and $(a_0+o(1))L^3$, while the gain subtracts $(\eta_0 e+o(1))L^3$. These bounds follow from the uniform prefix expansion and give error at most $(e+o(1))L^3$ on the whole route. [Uniform prefix expansion](#ou-actual-balanced-prefix-clock)

The same-mark spectral maximum depends only on the uniform clock error. The absolute clock gap is continuous, starts at zero and attains its maximum $E$. It therefore realizes every lag in $[0,E]$, and the spectral maximum at common gain $\kappa>0$ is $\max_{0\le x\le\kappa E}(1-F(x))$. This expression is an increasing function of the interval length in the weak sense. Since $E_g(L)$ tends to zero, optimizing the maximum gives $1-F(\kappa E_g(L))$ by continuity and small-lag monotonicity. In either regime with $E_g(L)\sim eL^3$, the leading spectral deficit is $3\kappa eL^3\log(1/L)/(4Z)$, where $Z$ is the positive-ordinate Poisson normalizer.

### The second transition when both joins of the lower clock are resolved

Suppose $B\sqrt L\to\infty$ and set $w=L^2/B^2$. If the lower-join route is the two-leg route, then $E_B(L)/w\to v/8$. If the lower-join route is the three-leg route, put $v_m=\langle Sn,n\rangle/2$, the limiting quadratic clock coefficient of its middle leg in the direction $-n$. Let $H_{l,1},H_{l,2}$ be its first and last join heights and set
$$
\sigma_L=\frac{H_{l,2}-H_{l,1}}{w}
\sim\frac{v_m c^4}{4}(BL^2)^2.
$$
The middle-leg length is $(c^2/2)L^3+O(L^4)$, giving the stated relation. If $\sigma_L\to\sigma\in[0,\infty]$, then
$$
\frac{E_B(L)}{w}\longrightarrow
\begin{cases}
\dfrac v2\max\!\left\{q_m\!\left(\min\{\sigma,v^2/(4v_m)\}\right),\ \dfrac14+\max(0,q_m(\sigma))\right\},&\sigma<\infty,\\
\dfrac v8\max\{1,v/v_m\},&\sigma=\infty,
\end{cases}
\qquad q_m(x)=\sqrt{x/v_m}-x/v.
$$
The coefficient is $v/8$ at $\sigma=0$ and reaches $v(1+v/v_m)/8$ at $\sigma=v^2/(4v_m)$. All these limits also hold after optimizing the static relative gain with the terminal observation retained. [Balanced geometry and middle-leg length](#ou-actual-balanced-one-two-match)

Orient the retiming from the higher join heights to the lower. In the exact obstacle criterion take $E=ew$ with fixed $e>0$. The lower slope row holds at small $L$, since its sufficient error from the asymmetric estimate is $O(A_0/B^2)=o(w)$. For a violation of the upper row the source clock interval has length at most $O(w)$ by the inverse clock bounds. It must lie within $O(w)$ of a reset height on the lower route. Near the origin both clocks have comparable first-leg derivatives at the same height. On the other parts of a lower-route leg, at clock distance $\gg w$ after its preceding reset, the upper bound $O(L)$ for the higher-route derivative and the lower bound proportional to the square root of that distance for the lower-route derivative give a ratio $o(B)$. Integrating inverse clock derivatives excludes violation on those intervals. The endpoint pair satisfies the row directly. Thus violations occur in interior intervals whose heights are near a lower reset. The higher route is still on its first leg throughout such intervals, with clock derivative $vL+o(L)$.

For an interior interval with source heights $p,q$, let $z_1=p+E$ and $z_2=q-E$. A violation requires $z_1<z_2$. Relative to a nearby lower reset, scale the two heights by $w$ and the target time by $\sqrt w$. If the scaled target inverse clock tends to $f$, the limiting upper-row feasibility condition for these pairs is
$$
\sup_{x\le y}\bigl(f(y)-f(x)-(y-x)/v\bigr)\le 2e/v.
$$
The source time of the padded interval is $(z_2-z_1+2E)(1+o(1))/(vL)$, and $B\sqrt w=L$. A strict limiting violation gives finite-$L$ source heights by setting $p=z_1-E,q=z_2+E$. Conversely, the localization and the interval bound give bounded scaled coordinates for any violating sequence after choosing a neighboring reset. Uniform convergence there rules out a violation when the limiting supremum has strict slack.

A single reset with coefficient $v_j$ gives $f(x)=\sqrt{x_+/v_j}$. Just before the reset the inverse change on the $w$ height scale is $o(\sqrt w)$, since the prior leg's accumulated height divided by $w$ tends to infinity. The supremum for this profile is $v/(4v_j)$, attained with initial height zero and final height $v^2/(4v_j)$. For two resets at finite scaled separation $\sigma$, use the first as origin. The inverse profile is zero on $x\le0$, equals $\sqrt{x/v_m}$ on $[0,\sigma]$, and equals $\sqrt{\sigma/v_m}+\sqrt{(x-\sigma)/v}$ on $[\sigma,\infty)$. This follows uniformly on bounded intervals from the smooth clock expansions based at the exact join heights. In the middle interval the maximal increment of $f(x)-x/v$ is $q_m(\min(\sigma,v^2/(4v_m)))$. For an interval reaching the final leg the best final-leg increment is $1/4$. The best contribution from a suffix of the middle leg is $\max(0,q_m(\sigma))$, since the concave function $q_m$ has its minimum on $[0,\sigma]$ at an endpoint. These options give the finite formula. For $\sigma_L\to\infty$, each bounded scaled interval sees at most one reset. Before the second reset the middle clock derivative is comparable to $\sqrt{H_{l,2}-H_{l,1}}\gg\sqrt w$, so that reset also has the single-reset profile. Taking the larger of the two single-reset values gives the infinite-separation formula.

For a gain-adjusted fit at the trial error $E=ew$, the endpoint constraint forces $g=1+O(w/L^2)$. The gain moves the exact reset heights by $O(w)$ and changes their separation divided by $w$ by $o(1)$ whenever the limit is finite. An infinite separation stays infinite. Centering at the shifted reset heights leaves the source derivative $vL+o(L)$ and all the limiting target profiles unchanged. The strict lower witnesses therefore apply uniformly to admissible gains. Unit gain gives the matching upper bound. Where $E_g(L)\sim ew$, the optimized same-mark spectral deficit is asymptotic to $\kappa ew\log(1/w)/(4Z)$.

### Finite zero cutoff at the two distortion scales

Use all positive critical-line ordinates $\gamma\le T$ with multiplicity and normalized signed weights proportional to $(1/4+\gamma^2)^{-1}$. Write $F_T$ for their characteristic function, $Z_T$ for the positive-ordinate normalizer and $Z=\lim_{T\to\infty}Z_T$. Either clock optimum above, with or without static gain, gives $D=\kappa E(L)\to0$ at common gain $\kappa>0$. For a fit of error $E$ the continuous absolute clock gap takes every value from zero to $E$. Optimizing the maximum measured deficit therefore gives exactly $G_T(D)=\max_{0\le t\le D}(1-F_T(t))$, by continuity and monotonicity of this envelope in $D$.

If $TD\to a\in(0,\infty]$, then
$$
G_T(D)\sim \frac{D\log(1/D)}{2\pi Z}I(a),\qquad
I(a)=\int_0^a\frac{1-\cos u}{u^2}\,du,\quad I(\infty)=\frac\pi2.
$$
If $T\to\infty$ and $TD\to0$, then $G_T(D)\sim D^2 T\log T/(4\pi Z)$. At fixed nonempty cutoff, $G_T(D)\sim \mu_2(T)D^2/2$, where $\mu_2(T)$ is the second moment of the normalized signed law.

Put $d=D$ and define $\nu_d=(d/\log(1/d))\sum_{\gamma>0}\delta_{d\gamma}$. The zero counting law gives convergence to $du/(2\pi)$ on bounded intervals. With $0\le q\le1$, the exact normalized deficit is
$$
\frac{1-F_T(qd)}{d\log(1/d)}=\frac1{Z_T}\int_{(0,Td]}\frac{1-\cos(qu)}{u^2+d^2/4}\,d\nu_d(u).
$$
Near zero the integrand is bounded by $1/2$ and the mass of $[0,\epsilon]$ has limit $\epsilon/(2\pi)$. For $u\ge R\ge2$, dyadic summation of the zero counting upper bound gives $\int_R^\infty 2u^{-2}\,d\nu_d(u)=O((1+\log R)/R)$ uniformly in small $d$. On the intervening compact interval the integrands converge uniformly in $q$, and weak convergence on a finite mesh of $q$ values followed by equicontinuity gives uniform convergence of the integrals. A finite moving cutoff causes no jump in the limit because the limiting measure has no atoms. The resulting limit is $qI(qa)/(2\pi Z)$, with value zero at $q=0$. It is increasing in $q$ and attains its maximum at $1$. The full integral is the Dirichlet integral after integration by parts. For $Td\to0$, the Taylor remainder is relatively $O((Td)^2)$ in the deficit at $d$, and each cosine deficit is increasing up to $d$. The second moment satisfies $\mu_2(T)\sim T\log T/(2\pi Z)$ since $\gamma^2/(1/4+\gamma^2)=1-O(\gamma^{-2})$. This also proves the fixed-cutoff assertion. [Poisson spectral normalization and zero counts](#ou-actual-balanced-terminal-reference)

At the second transition $BL^2\to\beta\in(0,\infty)$ one has $D\sim\kappa e L^6/\beta^2$, with $e$ given by the two-reset coefficient. A band with $TL^6\to h\in(0,\infty)$ retains the fraction $(2/\pi)I(\kappa e h/\beta^2)$ of the full leading spectral deficit. A cutoff growing faster than $L^{-6}$ retains the full coefficient. Slower growth gives the quadratic finite-band law. The same criterion with $D$ of order $L^3$ applies at the first distortion transition. For large $a$, the lost fraction is $2/(\pi a)+O(a^{-2})$ by integrating the cosine tail by parts. In the registered signed-displacement echo, $r$ echoes with displacement $\gamma d/(4r)$ multiply to the intended phase for signed lag $d$, including the common gain in $d$. With a fixed chart cap $z_{\max}$ they supply the band $TD\le4r z_{\max}$. [Signed displacement echo](#ou-actual-balanced-terminal-reference)

For cutoffs with $TD$ bounded below by a positive constant the finite-band result has the quantitative form
$$
G_T(D)=\frac{D}{2\pi Z_T}\bigl[\log(1/D)I(TD)+J(TD)\bigr]+O(D^2\log(1/D)),\qquad
J(a)=\int_0^a\frac{1-\cos u}{u^2}\log\!\frac{u}{2\pi}\,du.
$$
The error is uniform in such cutoffs, including $T=\infty$ with $Z_\infty=Z$. For a proof write the positive zero count as the integrated density $(2\pi)^{-1}\log(x/(2\pi))$ plus $O(\log(2+x))$, using the Riemann–von Mangoldt estimate. At lag $d$, partial summation against $f_d(x)=(1-\cos(dx))/(1/4+x^2)$ bounds the count error by a constant times
$$
|f_d(T)|\log(2+T)+\int_0^T|f'_d(x)|\log(2+x)\,dx.
$$
For $x\le1$ use $|f'_d(x)|=O(d^2x)$. For $1\le x\le1/d$, write $(1-\cos(dx))/x^2=d^2(1-\cos u)/u^2$ at $u=dx$. Its derivative is $O(d^4x)$ there and replacing $x^2$ by $1/4+x^2$ adds $O(d^2x^{-3})$ to the derivative estimate. For $x\ge1/d$ use $|f'_d(x)|=O(d/x^2+x^{-3})$. These bounds give $O(d^2\log(1/d))$, including the endpoint term. Replacing $1/4+x^2$ by $x^2$ in the smooth density integral costs $O(d^2)$ by $1-\cos(dx)\le d^2x^2/2$ and integrability of $|\log(x/(2\pi))|/(1/4+x^2)$. Substitution $u=dx$ gives the displayed two-term approximation for $1-F_T(d)$.

It remains to maximize. With $d=qD$ and $a=TD$, the leading term in units of $D/(2\pi Z_T)$ is $\log(1/D)\,qI(qa)$. The remaining smooth terms are $q\log(1/q)I(qa)+qJ(qa)$. They are uniformly bounded for $q\in[0,1]$, and their first derivatives are uniformly bounded for $q\in[1/2,1]$. The leading term has strictly positive derivative bounded below by a positive multiple of $\log(1/D)$ on this latter interval, since $a$ is bounded below. Its value at $q=1$ exceeds every value on $[0,1/2]$ by a positive multiple of $\log(1/D)$. The smooth approximation therefore has its maximum at $q=1$ for small $D$. The uniform remainder $O(D^2\log(1/D))$ transfers that value to the measured maximum.

### Comparison rate with coherent reuse of a marked ordinate

Consider the repeated-phase dark-port test in the terminal-reference interface. Each block draws one independent hidden mark from the band and makes $m$ coherent comparisons at a single shutter before the dark-port measurement. Count every slot and allow $1\le m\le R$. The maximum available absolute lag in a calibrated fit is $D$. The allowed lags fill $[0,D]$, so the largest probability of a dark event in an $m$-slot block is $G_T(mD)/2$. Define the largest dark probability per comparison by
$$
\mathcal R(T,D,R)=\max_{1\le m\le R}\frac{G_T(mD)}{2m}.
$$
For $T\to\infty$, $TD\to0$, and $RTD\to\beta\in[0,\infty]$, the sharp equivalents in this protocol are
$$
\mathcal R(T,D,R)\sim
\begin{cases}
RTD^2\log T/(8\pi Z), &\beta=0,\\
D\log T\, I(\beta)/(4\pi Z),&0<\beta<\infty,\\
D\log T/(8Z),&\beta=\infty.
\end{cases}
$$

For $mTD\to a\in(0,\infty)$, the finite-band formula gives $G_T(mD)/(2m)\sim D\log T\, I(a)/(4\pi Z)$. If $mTD\to0$, the quadratic formula gives $G_T(mD)/(2m)\sim mTD^2\log T/(8\pi Z)$. In the $\beta=0$ regime this estimate is uniform for all allowed $m$, and $m=R$ is optimal to leading order. When $0<\beta<\infty$, applying the two formulas along subsequences and using monotonicity of $I$ gives the upper bound, and $m=R$ attains it. When $\beta=\infty$, choose $m\le R$ such that $mTD\to\infty$ with $\log(mTD)=o(\log T)$. Then $mD\to0$ and the full-coefficient finite-band formula gives the claimed rate. For the upper bound, bounded $mTD$ is handled by the preceding formulas. If $mTD\to\infty$ and $mD\to0$, the logarithm in the normalized rate becomes $\log(1/(mD))\le\log T$. When $mD$ is bounded away from zero, the rate is $O(D)$ by the unit upper bound for a probability. This exhausts the possible maximizing subsequences.

At fixed missed-detection probability $\epsilon\in(0,1)$ and zero false detection, the optimal worst-case count within this dark-port protocol is $(\log(1/\epsilon)+o(1))/\mathcal R(T,D,R)$. Repeating the rate-achieving block attains it because its dark probability tends to zero. For the lower bound, choose any scheme with a competitive budget $N=O(1/\mathcal R)$. When $\beta>0$, every block has $mD\le ND=O(1/\log T)$, and when $\beta=0$ it has $mD\le RD=o(1)$. Hence all individual dark probabilities tend to zero uniformly, by continuity at the origin of the full characteristic function and the vanishing omitted mass. Conditional on any private random choices, along the all-bright history the logarithm of the reciprocal of the missed-detection probability is the sum of $-\log(1-p_m)=(1+o(1))p_m$. Each block contributes at most $(1+o(1))m\mathcal R$. Averaging over private randomness preserves the resulting uniform lower bound for the missed-detection probability. The earlier channel-comparison theorem gives order bounds for the wider class with general inter-query operations. [General block comparison bounds](#ou-actual-balanced-terminal-reference)

At the second distortion transition, $D\sim d_0L^6$ for $d_0>0$. For $T\asymp L^{-a}$ with $0<a<6$, the reuse transition is at $R$ of order $L^{-(6-a)}$. If $RTD\to\beta\in(0,\infty]$, the optimized rate in this protocol relative to the full-spectrum fresh-mark rate tends to $(a/6)(2/\pi)I(\beta)$. This factor includes both the retained bandwidth and the number of coherent comparisons sharing each newly drawn ordinate.

## First-order obstruction for native words and a fixed marked echo {#ou-actual-balanced-native-echo-lattice}

`MODEL / ARGUED` Supply the scalar-line echo $E_0(z)=I+(z-1)P_{e_0}$ on the four-mode carrier, with $z=e^{ix}$. Permit any finite word in the literal bilateral gates, this echo, and its inverse. The scalar-line echo itself is supplied as an input. Work in its fixed quaternion coordinates and compare whole-carrier linear maps with the prescribed phase. At $z=1$, a word implementing the target echo has constant endpoint $I$. Moving all bilateral factors to one end writes its generator $K=-iU'(0)$ as an integer sum of the projectors onto the twelve Hurwitz rays. The derivative here is with respect to $x$. The same conclusion holds if the scalar reflection is also included, since its enlarged group preserves those twelve rays. [Literal last-join controls](appendix-g-fixed-loop-phase-production.md#ou-actual-balanced-native-reflector)

For the half-coordinate Hurwitz rays use representatives $(1,\sigma_1,\sigma_2,\sigma_3)/2$. Let $A$ be the sum of their signed multiplicities in $K$. Let $b_j$ be the parity of the total multiplicity with $\sigma_j=-1$, with $b_0=0$. The coordinate-axis projectors add integers on the diagonal. Consequently
$$
4K_{jj}\equiv A\pmod4,\qquad
4K_{jk}\equiv A+2(b_j+b_k)\pmod4\quad(j\ne k).
$$
For the second congruence use that the parity of the occurrences with $\sigma_j\sigma_k=-1$ is $b_j+b_k$. In particular all differences of diagonal entries of $K$ are integers.

The two-echo construction at program overlap $1/3<c<1$ has a highest-degree projector on the ray $v_c=(0,1,\sqrt c,0)/\sqrt{1+c}$ in the canonical program and completion coordinates. Indeed the top quadratic coefficients of the second success row and its completion column are $\sqrt c/(1+c)$ and $c/(1+c)$. The diagonal differences of $P_{v_c}$ include $1/(1+c)$, so $K=P_{v_c}$ is impossible for these words in the same fixed frame. The obstruction holds with any number of inverse echoes. A word with $m$ signed echoes that agrees with $I+(z-1)P_{v_c}$ at $m+2$ distinct phases would give the same identity on the circle, by clearing negative powers and interpolating its entries. A single conjugated scalar-line echo on a continuously calibrated $v_c$ would supply the missing projector. [Two-echo construction](appendix-g-fixed-loop-phase-production.md#ou-actual-balanced-heralded-marked-copies)

At $c=1$ the exact smallest generator error is $1/\sqrt2$. To prove this, put $B=4(K-P_{v_1})$ and suppose $\|B\|<2\sqrt2$. Its entries are integers of the same parity, and each column has squared length less than $8$. When $A\equiv0\pmod4$, the columns indexed by $1,2$ have diagonal entries of magnitude two. Their off-diagonal entries are even and must vanish. Then $4K_{01}=4K_{02}=0$ forces $b_1=b_2=0$, while $4K_{12}=2$ contradicts the congruence. When $A\equiv2\pmod4$, columns $0,3$ have the diagonal entries of magnitude two, so their off-diagonal entries vanish. The entries $01,31,03$ of $4K$ would then all be zero, requiring each of $b_0+b_1,b_3+b_1,b_0+b_3$ to be odd, which is impossible.

For odd $A$ every entry of $B$ is $1$ or $-1$. Write $t_j=1$ on $\{1,2\}$ and zero on $\{0,3\}$. The congruences force $B_{jk}=a(-1)^{b_j+b_k+t_j t_k}$ for all entries, where $a=1$ for $A\equiv1$ and $a=-1$ for $A\equiv3$. Conjugation by the diagonal sign matrix removes $b$. The resulting sign matrix acts on the two block-constant vectors as $2\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, and vanishes on the two within-block differences. Its norm is $2\sqrt2$, a contradiction. The coordinate projector $P_{e_1}$ attains $1/\sqrt2$ at $c=1$. For $c<1$ the optimal generator error is at least $1/\sqrt2-\|P_{v_c}-P_{v_1}\|$, and the same coordinate word gives an upper bound $\sqrt{c/(1+c)}$. These converge to $1/\sqrt2$ as $c\to1$. The result concerns the first-order error of deterministic words on the given carrier with one fixed lag up to sign.

### Coherent selection of native coordinate words

Supply a calibrated selector ancilla, coherent control of the fixed coordinate words, and a clean query carrier on which the same mark drives $E_0(z)$. The selector can be prepared and accepted in calibrated states under coherent control of the signal bit. A clean query carrier can be switched reversibly between $e_0$ and $e_1$ by fixed native words. Under these inputs the entire degree-$r$ success row can be synthesized with $r$ forward echoes and a single terminal acceptance. The acceptance costs at most a constant factor in probability relative to the row construction.

Use canonical programs $e_0$ and $c e_0+b e_1$, where $b=\sqrt{1-c^2}$. Put $q_r(z)=r^{-1}\sum_{j=0}^{r-1}z^j$ and $a(z)=Aq_r(z)$ for the previous normalization $A^{-2}=2/(1+c)+4c/(r^2b^2)$. In these coordinates the two success rows needed on signal components $0,1$ are
$$
a(z)\left(1,\frac{1-c}{b}\right),\qquad a(z)\left(1,\frac{z-c}{b}\right).
$$
Write each as $\sum_{j,k}\alpha_{u,j,k}z^j\langle e_k|$, where $u$ is the signal component and $k\in\{0,1\}$. Their coefficient absolute sums $C_u$ satisfy
$$
C_0=A\left(1+\frac{1-c}{b}\right),\qquad
C_1=A\left(1+\frac{1-c+2c/r}{b}\right)\le3.
$$
For the second formula the coefficients of $(z-c)q_r(z)$ are $-c/r$ at zero, $(1-c)/r$ at degrees $1$ through $r-1$, and $1/r$ at degree $r$. The bound uses $A\le1$, $(1-c)/b\le1$, and $2Ac/(rb)\le\sqrt c$.

Prepare the selector with amplitudes $\sqrt{|\alpha_{u,j,k}|/3}$, completing its norm with one reserved label. Accept it against the state with the same amplitudes multiplied by $\operatorname{sgn}(\alpha_{u,j,k})$, completing that state with a different reserved label. These are fixed calibrated preparations for each signal component, and their controlled inverses can use a common terminal flag. Between preparation and acceptance, keep all selector labels unchanged. At echo slot $h=1,\dots,r$ route the clean query carrier into $e_0$ on labels with $j\ge h$, and into $e_1$ on all others. Uncompute the routing after the echo. This returns the clean carrier and multiplies each label by $z^j$ after the $r$ slots. A controlled native word $W_k$ acts on the program with $\langle e_0|W_k=\langle e_k|$. Accept the program on $e_0$. Such words exist because the signed coordinate units belong to the scalar orbit. For $e_1=i$, left multiplication by $-i$ gives the required sign.

The two reserved labels give zero cross amplitude. Contracting the remaining selector labels and the terminal program coordinate gives exactly one third of the specified success row for each signal component. Hence the accepted amplitude is $a(z)/3$ times $I$ on the first program and $a(z)/3$ times $D(z)$ on the second, with the same accepted ancillary state. For $|x|\le1/r$ this retains the optimal success order $\Theta(\min(1,r^2(1-c)))$ and the relative phase between the route labels. This construction uses calibrated coherent selection and acceptance as additional inputs. The carrier operations under each selector label use fixed native coordinate words and the same scalar-line echo. On acceptance the program copy has been consumed, and the clean query carrier has been returned.

### Uniform native preparation for rational calibration

In the same canonical program plane, assume the calibrated $c,b$ are rational. Remove the common real factor $A$ from the two success rows. All their remaining coefficients are rational. Take a common positive integer denominator $N$, and let $K$ be the smallest power of four at least $N\max_u(C_u/A)$. Prepare the same uniform selector on $K$ labels and accept against it on both signal components. Tensor preparations of the Hurwitz half-unit $(1+i+j+k)/2$ from the scalar state give this uniform selector. For a coefficient $m/N$ in a success row, use $|m|$ of the labels for its coordinate word and echo exponent, with an antipodal word for a negative sign. Fill unused labels with $W_2$ satisfying $\langle e_0|W_2=\langle e_2|$. They contribute zero on the program plane. This uses fixed reversible label control, the indicated native tensor preparations, and coherent coordinate acceptance.

The accepted amplitude is $f(z)=(N/K)q_r(z)$ times the required unitary. Since $K<4N\max_u(C_u/A)$ and $\max_u C_u\le3$, its magnitude is at least $|a(z)|/12$. Thus uniform native preparation attains the same small-phase success order for rational programs without overlap-dependent selector amplitudes.

For one-sided charged dark readout the calibration can also be rational when the actual overlap is arbitrary. Let the true second program be $c e_0+b e_1$, and implement the uniform-selector rows for a rational unit pair $\widehat c,\widehat b>0$ with $\widehat b\asymp b$. The first program remains $e_0$. On the second program the accepted diagonal entry on signal component $u$ becomes
$$
f(z)\left[c+\frac{b}{\widehat b}(z^u-\widehat c)\right].
$$
Its additive term common to the two components cancels in the dark port. On the first program both entries equal $f(z)$, so the charged dark probability is exactly zero there. On the second it is exactly $|f(z)|^2(b/\widehat b)^2\sin^2(x/2)$. Choosing a dyadic half-angle parameter $t$ of order $b$, then setting $\widehat c=(1-t^2)/(1+t^2)$ and $\widehat b=2t/(1+t^2)$, suffices. On the balanced branch $b=\Theta(L^2)$, one can take $t=1/n$ with a power of two $n=\Theta(L^{-2})$. Then $2nr$ is a common denominator and $K=O(n(r+n))$ labels suffice. The charged dark probability retains its order on the same Poisson sub-band. With inexact calibration this is a dark-readout statement. The exact accepted channel on arbitrary signals uses the exact calibrated pair.

### Reversible address decoding in the algorithm gate model

For the dyadic calibration $t=1/n$, with $n$ a power of two, the selector can be decoded by fixed reversible binary gates. Before the common normalization, multiply the two success rows by $N=2nr$ to obtain integer multiplicities. Both signal components use $r$ successive blocks of length $2n$ for $(e_0,j)$ with $0\le j<r$. On signal component zero, follow these by $r$ blocks of length $2$ for $(e_1,j)$. On signal component one, the $e_1$ part consists of a negative block of length $n^2-1$ at $j=0$, then $r-1$ blocks of length $2$ at $1\le j<r$, then a positive block of length $n^2+1$ at $j=r$. The remaining addresses select the dummy coordinate $e_2$. The thresholds are known integers depending on the calibration and depth.

Comparing the address with these thresholds determines its range, coordinate and sign. Subtract the start of a range and shift by $\log_2(2n)$ or by one to get the exponent inside its equal-length blocks. The first and last $e_1$ blocks on signal component one use the constant exponents $0$ and $r$. Reversible ripple-carry comparison and subtraction compute these labels into scratch using $O(\log K)$ Toffoli and CNOT gates and $O(\log K)$ scratch bits. Each of the $r$ slots uses a reversible comparison $j\ge h$, and the phase selection uncomputes that comparison and the coordinate routing. Applying the sign and coordinate word, uncomputing the labels, and projecting onto the same uniform selector leave precisely the scalar rows of the uniform construction. Any phase on a dummy branch is removed by its orthogonal coordinate acceptance. The logical cost is $r$ same-mark echoes and $O(r\log K)$ fixed gates.

The existing algorithm model supplies Toffoli, CNOT and one-qubit unitaries for these transformations. In a two-bit encoding of $(1,i,j,k)$, the unsigned coordinate permutations $X$ on the low and high bits are also literal bilateral words. Write $C_v(q)=vq\bar v$. They are $L_i C_j$ and $L_j C_k$, respectively. The antipodal sign can be written into a computed Boolean sign bit and used for phase kickback. The uniform address preparation and acceptance have the same coherent-address contract as the finite signed path sum. The application here requires that the algorithm-model controls and scalar-line echo share this encoding on the chosen carrier, with the same retained marker throughout a trial. [Algorithm gate semantics](https://github.com/the-omega-institute/trureturing/blob/94b2f1eb352be22982758484d65de5bd5aa6875d/D5/S3/Quantum/FourierCircuit/Components/GateModel/Algorithm.lean) · [Coherent address control](appendix-g-octant-path-clock-readouts.md#ou-octant-signed-path-sum)

### Binding the spinor echo to the scalar coordinate

Use the same two-bit encoding of the carrier and the signed displacement echo in the common spin frame. Write its ordinary qubit action as $Z(x)=\exp(-ix Z_{\rm P}/2)$, with $x=\Gamma d$. From the two carrier bits compute the predicate $[e_0]$ into a clean flag. Apply $Z(x)$ to the flag and to another qubit held in $|1\rangle$, using the same retained mark for both calls. Uncompute the predicate. On the flag the echo gives $e^{-ix/2}e^{ix[e_0]}$, and the second call gives $e^{ix/2}$, so the joint operation is exactly $I+(e^{ix}-1)P_{e_0}$. Both auxiliaries are returned. Because the cancellation is pointwise with the same scalar convention, the operation also preserves the intended off-diagonal blocks when the mark register is coherent. With a classical retained mark the phase $e^{-ix/2}$ of the first call cancels from its density operator, so the second call is only required for the joint phase convention.

Under unconditional ordinary spinor queries, two calls are minimal for this exact joint convention on a continuous hidden phase arc. Indeed, let $w=e^{ix/2}$. For any fixed circuit using one call, each matrix element of its dilating isometry is of the form $aw+bw^{-1}$. The action on a fixed coordinate orthogonal to $e_0$ has a nonzero constant matrix element if the mark coherence and prescribed phase are retained. Equality at three distinct $w$ values makes $aw^2-kw+b$ identically zero, where $k\ne0$ is that constant. This is impossible. The same argument covers ancillas with a successful environment common to all promised phases. Thus the reversible selector can use $2r$ ordinary spinor echoes in place of $r$ scalar-line echoes, with the same coherent transfer on the retained mark. This binding assumes access to the signed echo on the flag and the reference qubit, along with the common carrier encoding. [Signed-displacement echo](#ou-actual-balanced-terminal-reference)

## Route evidence and parity recovery with a shared echo mark {#ou-actual-balanced-echo-parity-recovery}

Bind the [signed displacement echo](#ou-actual-balanced-terminal-reference) to a fresh qubit in the common spin frame. Write $x_r=\Gamma d_r$ for the calibrated lag of route $r$. If the echo acts on this port as $Z(x_r)=\exp(-ix_r Z_{\rm P}/2)$, put $T=(I+iX)/\sqrt2$, so $TZ_{\rm P}T^\dagger=Y$. Applying $TZ(x_r)T^\dagger$ to $|0\rangle$ prepares $\cos(x_r/2)|0\rangle+\sin(x_r/2)|1\rangle$. Binding the two real amplitudes to $(1,i)$ gives the Hopf lift $e^{ix_r/2}$. Repeating the operation with the same mark prepares identical pure probe states. Coherent route control requires the echo's joint phase convention and return of the common reference. The binding between the actual path lag and this port remains part of the model.

Use delays $ah,bh$, with one signed zero shared by all $m$ conditionally product probes in a trial. Put $\gamma=|\Gamma|$, $t=h\gamma$, $u=at$ and $v=bt$. Write $\psi(u)$ for the product preparation at angle $u$. With signed height the pure-state trace distance is $\sqrt{1-\cos^{2m}((u-v)/2)}$. When only height is retained, the sign mixture gives one rank-one block in each parity space of $P=Z_{\rm P}^{\otimes m}$. Define

$$
p_s(u)=\tfrac12(1+s\cos^m u),\qquad
B_s(u,v)=\tfrac12[\cos^m((u-v)/2)+s\cos^m((u+v)/2)] .
$$

The trace distance is $D_{\rm abs}(t)=\frac12\sum_{s=\pm1}\sqrt{(p_s(u)+p_s(v))^2-4|B_s(u,v)|^2}$. Here $p_s$ is the squared projected norm and $B_s$ is the projected inner product. The two rank-one vectors in each block give the trace norm directly. For $|a|=|b|$, the two sign-averaged states coincide.

At fixed $m$ near zero, the signed distance starts with $\sqrt m\,|a-b|t/2$, and the unsigned distance starts with $|a^2-b^2|(m+\sqrt{3m^2-2m})t^2/8$. For the latter, expand in the Dicke basis. Dividing the second-order state difference by $(a^2-b^2)t^2/4$ gives $m(P_1-P_0)+\sqrt{\binom m2}(|0\rangle\langle2|+|2\rangle\langle0|)$, where $P_j$ projects onto excitation count $j$. Omit the two-excitation term at $m=1$.

Use the inverse-square zero law and let $Y=\min(H,h^{-1})$. For $Y\to\infty$ and $a\ne b$, the signed mean distance is asymptotic to $\sqrt m\,|a-b|h(\log Y)^2/(8\pi Z)$. Keeping just the sign has the same leading term. The linear terms of the low-height state differences point in a common matrix direction, and the quadratic remainder and high-height tail are $O(h\log Y)$. For unsigned height with $H\to\infty$ and $hH\to0$, the mean has the stated quadratic coefficient times $h^2H\log H/(2\pi Z)$. For $hH\to R\in(0,\infty]$, its leading term is $h\log(1/h)/(2\pi Z)$ times $\int_0^R D_{\rm abs}(t)\,dt/t^2$. Apply the rescaled zero count, the quadratic bound at zero and bounded trace distance in the inverse-square tail.

### Recovering route coherence from parity

Retaining the probes and tracing them out of the route marginal multiplies its off-diagonal entry by $\cos(\Gamma(d_0-d_1)/2)^m$. At each fixed mark the squared pure-probe trace distance and the squared route visibility sum to one. A common echo can center the delays so that $d_1=-d_0$ and $\psi_1=P\psi_0$. Measure parity $s$ and multiply the second route by $-1$ on an odd result. Each conditional probe vector then agrees across the two routes, exactly restoring route coherence when the outcomes are forgotten. The outcome probabilities are independent of the route. Individual computational-basis measurements followed by parity feedback also work. For a general center $d_c$, the feedback multiplier is $\langle\psi_1|P|\psi_0\rangle=\cos(\Gamma((d_0+d_1)/2-d_c))^m$, with both preparations already centered using $d_c$.

With a hidden mark, the largest recovered coherence modulus over probe measurements and relative path-phase feedback is $\|C\|_1$, where $C=\mathbb E_\Gamma|\psi_0(\Gamma)\rangle\langle\psi_1(\Gamma)|$. Effects $M_j$ yield $\sum_j|\operatorname{tr}(M_j C)|=|\operatorname{tr}(WC)|$ for suitable phases in $W=\sum_j e^{i\theta_j}M_j$. This is a contraction. The spectral measurement of the polar dual unitary attains the trace norm with its outcome phases as feedback. Exact recovery requires a common unitary pairing the two marked families in the same phase convention, equivalently equal Gram kernels. With distinct absolute delay ratios, two distinct fixed marks already give different kernels for small $h$. This criterion concerns the reduced route register. Joint coherence with a retained mark requires its own channel calculation.

The full spectrum gives a leading loss coefficient even after optimal feedback. Let $v_j=2^{-m/2}\sqrt{\binom mj}$ and $\lambda_j=j-m/2$. Put $Q=I-vv^\dagger$ and $B_{jk}=v_jv_k|a\lambda_j-b\lambda_k|$. In the generator eigenbasis, $C$ has entries $v_jv_k F(h(a\lambda_j-b\lambda_k))$ with $F(x)=\mathbb E\cos(\Gamma x)$. The zero count gives $1-F(x)=|x|\log(1/|x|)/(4Z)+O(|x|)$. For fixed $m$,

$$
1-\|C\|_1=\frac{h\log(1/h)}{4Z}
\bigl[v^\dagger Bv-\|QBQ\|_1\bigr]+O(h).
$$

Split off $v$ and remove the first-order off-diagonal blocks with independent near-identity unitaries on the left and right. The leading trace norm is the sum of the scalar block's magnitude and the trace norm of the complementary block. The bracket is at least $\int_{\mathbb R}(F_a(t)-F_b(t))^2\,dt$, where $F_a(t)=\sum_jv_j^2\mathbf1_{a\lambda_j>t}$ and likewise for $F_b$. Express the absolute distance as the integral of squared differences of indicators across real cuts. After centering, $QBQ$ becomes an integral of outer products of the centered indicator vectors. Bound its trace norm by twice the integral of their norm products and use $2xy\le x^2+y^2$. The weighted generator supports differ when $|a|\ne|b|$, making the leading coefficient strictly positive.

### Strictly guarded words for the parity measurement

On the $(1,i)$ plane, conjugation by $j$ acts as computational Pauli $Z$. At $q=e^{i\phi}$ put $C=\cos2\phi$ and $S=\sin2\phi$. The chronological address pairs $(2,13)$, $(30,195)$ and $(1,65)$ have endpoints $\operatorname{Ad}_j,-\operatorname{Ad}_j,\operatorname{Ad}_j$ on the whole quaternion carrier. Direct multiplication gives the two signed overlaps as $(C/2,(1-S)/2)$, $(-C/2,(1+S)/2)$ and $((1+C)/2,(1+C)/2)$, respectively. Choose the first when $C\ge1/\sqrt2$, the second when $C\le-1/\sqrt2$, and the third between these cases. Every overlap lies in $[\eta,1-\eta]$ for $\eta=(1-1/\sqrt2)/2$.

For centered paths, $C$ depends on absolute height and the common delay magnitude, so the same word can be selected on both paths at a given height. With a controlled word on the bound port, a balanced control qubit measured in the $X$ basis reads its two spectral projectors. Reversing the reported eigenvalue compensates for the known minus sign of the second word. The parity of the individual probe outcomes supplies the feedback. Word selection uses absolute height and the calibrated delay magnitude. Binding the controlled endpoints to the actual probes requires the same phase convention.

### Hidden-mark recovery as the number of probes grows

Let $h\downarrow0$ and $m\to\infty$, and put $u_m=h\sqrt m$. Keep the coherent branch phase of the echo, with generator $J_y=\sum Y_j/2$. Its standardized eigenvalues $X_m=2(j-m/2)/\sqrt m$ in the symmetric basis have the centered binomial law with weights $2^{-m}\binom mj$ in the blank state. Quantile coupling places $X_m$ and a standard normal $X$ on a common $L^2$ space. The central limit theorem and convergence of the second moment give $\|X_m-X\|_2\to0$. The unit probe vector $e^{-ia\Gamma u_mX_m/2}$ then converges for each fixed mark. The trace norm of a difference of unit rank-one products is at most the sum of the two vector errors, so the mark average also converges in trace norm.

If $u_m\to u<\infty$, the recovered optimum is the trace norm of the operator on Gaussian measure with kernel $F(u(ax-by)/2)$. With $d=|u_m-u|+|u_m|\|X_m-X\|_2$, its error bound is $C\mathbb E\min(1,d|\Gamma|)=O(d\log^2(e/d))$, by the truncated first moment and tail of the inverse-square law. For $0<u<\infty$ and $|a|\ne|b|$, two distinct marks have Gaussian Gram entry $e^{-a^2u^2(\Gamma-\Gamma')^2/8}$ in arm $a$ and a different entry in arm $b$. Exact recovery is therefore unavailable. Centering the generator fixes the coherent branch phase. Adding a scalar to it would add a mark-dependent argument to the kernel.

If $u_m\to\infty$ with both $a,b$ nonzero, optimal visibility returns to one. On any finite set of signed marks of mass at least $1-\epsilon$, the overlap $\cos^m(c h(\Gamma-\Gamma')/2)$ tends to zero for distinct marks in either arm $c=a,b$. Orthonormalize each finite family and pair the two orthonormal lists by one unitary. Its feedback loss on that mass tends to zero, and the tail costs at most $2\epsilon$. If exactly one lag vanishes, one probe family is constant and the recovered optimum tends to $(\sum_\Gamma p_\Gamma^2)^{1/2}$. Aggregate all multiplicities at each distinct signed height before squaring $p_\Gamma$. These optima allow a collective probe measurement and relative phase feedback.

The small-$u_m$ leading coefficient can also be controlled as $m$ grows. Let $P$ project onto the constant blank and let $S_m(t)$ average the two rank-one products for signed phase parameters $\pm t$. The standardized binomial fourth moments are uniformly bounded, so $\|P-S_m(t)\|_1=O(\min(t^2,1))$ and $\|S_m'(t)\|_1=O(\min(|t|,1))$. Apply partial summation to $(P-S_m(u_m\gamma))/\gamma^2$. The main term is $u_m\log(1/u_m)/(2\pi Z)$ times $\int_0^\infty(P-S_m(t))\,dt/t^2$, with $O(u_m)$ trace-norm error. The uniform bounds control both the counting remainder and the $\log t$ term from the main density. The cosine integral evaluates the operator integral as $\pi B_m/4$, where $B_m$ has kernel $|aX_m(x)-bX_m(y)|$.

The same domination and the quantile coupling give trace-norm convergence of $B_m$ to the kernel $|ax-by|$ on Gaussian measure, denoted by $B_\infty$. Put $Q=I-P$. When $m\to\infty$ and $u_m\to0$, the leading optimal loss is
$$
\frac{u_m\log(1/u_m)}{8 Z}
\bigl[\langle1,B_\infty 1\rangle-\|QB_\infty Q\|_1\bigr]
$$
for unequal delay magnitudes. The bracket is positive by the cut representation with the two scaled Gaussian distributions. It has order $(|a|-|b|)^2/(|a|+|b|)$. The squared distance between the two tail functions gives the lower bound $(\sqrt{2(a^2+b^2)}-|a|-|b|)/\sqrt\pi$. For the upper bound at nearby magnitudes, a unitary dilation in Gaussian measure aligns the two threshold indicators, followed by a two-dimensional rotation that fixes the constant blank. The square-root density factor differs from one in $L^2((1+|x|)\,d\mu)$ by order of the ratio difference. Its squared error integrated over the cuts is therefore of second order. At ratios bounded away from one, the elementary upper bound $O(|a|+|b|)$ has the required order.

### Recovery circuits for a finite catalog of marks

For the exact finite-catalog optimum, put the two probe families into column matrices $V_a,V_b$ and let $D$ hold the mark probabilities. Form $C=V_a D V_b^\dagger$ on the span of both families, of dimension at most $2N$ for $N$ marks. If $C=A\Sigma B^\dagger$ is a singular value decomposition on this span, the polar-dual unitary $U=BA^\dagger$ attains $\operatorname{tr}(UC)=\|C\|_1$. Extend it by identity on the orthogonal complement. This also covers singular probe Grams. Pairing separately orthonormalized columns suffices for the large-probe limit above. The polar choice gives the exact finite-catalog value.

With Toffoli, CNOT and arbitrary one-qubit rotations, first compress the symmetric probes to a register of dimension $m+1$ holding excitation count. At bit $n$, excitation $j$ expands as $\sqrt{(n-j)/n}|0\rangle|j\rangle+\sqrt{j/n}|1\rangle|j-1\rangle$. A controlled increment aligns the two counts, and a rotation selected by $j$ returns the current bit to $|0\rangle$. Repetition costs $O(m^2\log(m+1))$ gates. The at most $2N$ active spectral directions of $U$ can then be measured in the compressed register using $O(Nm)$ two-level rotations, each costing $O(\log(m+1))$ standard gates. Feed back the reported eigenphase to attain the finite-catalog visibility bound. These counts use the one-qubit rotation model. Applying the circuit requires gate control on the same probe ports.

### Probe budgets and periodic phases in a finite catalog

Let the signed catalog heights be $\gamma_i$ with normalized weights $p_i>0$, and put $D=\operatorname{diag}(p_i)$. The probe Gram matrix in arm $c$ is $G_c(i,j)=\cos^m(ch(\gamma_i-\gamma_j)/2)$. Orthonormalizing the two column families gives optimal recovered visibility $\|G_a^{1/2}D G_b^{1/2}\|_1$. It is the root fidelity $F$ of $L=D^{1/2}G_aD^{1/2}$ and $R=D^{1/2}G_bD^{1/2}$. If $\|G_c-I\|\le\delta<1$, set $\Delta=R-L$ and $S=\sum_{ij}|\Delta_{ij}|^2/(p_i+p_j)$. Then

$$
\frac{S}{4(1+\delta)}\le 1-F\le\frac{S}{4(1-\delta)}.
$$

For the lower bound choose optimal purification factors $A,B$, set $E=B-A$ and $M=(A+B)/2$, and use $\|E\|_{\rm HS}^2=2(1-F)$, $\Delta=EM^\dagger+ME^\dagger$ and $MM^\dagger\le(1+\delta)D$. The Hermitian solution of $KD+DK=\Delta$ satisfies $\operatorname{tr}(K\Delta)=S$ and $\operatorname{tr}(DK^2)=S/2$. Apply Cauchy–Schwarz to $2\operatorname{Re}\langle KM,E\rangle$. For the upper bound set $P_s=(1-s)L+sR$ and solve $K_sP_s+P_sK_s=\Delta$. Lifting from a factor of $L$ by $A_s'=K_sA_s$ gives $A_sA_s^\dagger=P_s$. The squared speed is $\operatorname{tr}(\Delta K_s)/2\le S/[2(1-\delta)]$, since $P_s\ge(1-\delta)D$ bounds the inverse Sylvester operator. The lifted path length squared bounds $2(1-F)$ above.

Let $d$ be the minimum height spacing, $c=\min(|a|,|b|)>0$ and $t=c^2mh^2d^2/8$. If $\max(|a|,|b|)h\,\operatorname{diam}(\{\gamma_i\})\le\pi$, the $k$-th neighbor on each side has overlap at most $e^{-tk^2}$ in height order, giving $\delta\le2\sum_{k\ge1}e^{-tk^2}$. At index separation $k$, the harmonic weights $p_ip_j/(p_i+p_j)$ sum to at most $1/2$. Thus

$$
1-F\le\frac{1}{4(1-\delta)}\sum_{k\ge1}e^{-2tk^2}.
$$

With omitted mass at most $\eta/4$, choosing $t\ge\max(\log8,\tfrac12\log(2/\eta))$ bounds full-spectrum loss by $\eta$. Omitting the tail changes recovered visibility by at most twice its mass. For a fixed catalog and unequal nonzero lag magnitudes, as $h\downarrow0$ and $h\sqrt m\to\infty$, the loss is asymptotic to $\frac12\cos^{2m}(chd/2)$ times the sum of the harmonic weights over the closest pairs. Larger spacings and the faster-decaying arm give lower-order terms. Replacing the cosine power by its Gaussian exponential in a relative asymptotic requires $mh^4d^4\to0$.

At fixed $h$, write $ch\gamma=\theta_{c,\gamma}+2\pi n_{c,\gamma}$ with $\theta_{c,\gamma}\in[0,2\pi)$. Along a fixed parity subsequence $e=m\bmod2$, the optimal visibility tends to the trace norm of $M_e$, with rows and columns indexed by the phase classes of the two arms and entries

$$
M_e(r,s)=\sum_{\theta_{a,\gamma}=r,\ \theta_{b,\gamma}=s}p_\gamma(-1)^{e(n_{a,\gamma}-n_{b,\gamma})}.
$$

Within one phase class the spinor lifts differ by the indicated sign. Distinct phase classes give asymptotically orthogonal probe products. First take the limit on a finite catalog. The tail mass then bounds the trace-norm error on the countable law. The limit is one precisely when the two partitions into phase classes agree and the relative spinor sign is constant within each common class. Equality in trace-norm duality requires every positive-weight edge to pair its row basis vector with a unique column basis vector and a common phase on that cell. The corresponding partial isometry attains equality. For equiprobable marks $\pm\gamma_0$, take $ah\gamma_0=\pi$ and $bh\gamma_0=2\pi$. There is one phase class per arm. The visibility is one for even $m$ and zero for odd $m$.

### Local parity feedback in the Bell encoding

Use the quaternion-to-Bell map with ordered images $\Phi_+,i\Phi_-,\Psi_-,i\Psi_+$ for $(1,i,j,k)$. Let $B$ be the Bell transform that applies a Hadamard to the first bit then $\mathrm{CNOT}_{1\to2}$. Let $P$ send $(u,v)$ to $(u\oplus v,u)$. The encoding is $W=BP(I\otimes S)$ with $S=\operatorname{diag}(1,i)$. Conjugation by $W$ takes the signed bilateral action $q\mapsto Lq\bar R$ to $U(L)\otimes\overline{U(R)}$. Each trigram factor acts on its Pauli axes by a signed permutation. On the original two-bit coordinate basis, $\operatorname{Ad}_j=I\otimes Z_{\rm P}$, so a controlled endpoint is a controlled $Z$. Its negative adds $Z_{\rm P}$ on the control. On the Bell port the same endpoint is $-Y\otimes Y$. [Two-qubit endpoint encoding](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md)

The centered lift $e^{i\phi}$ encodes as $(e^{i\phi}|00\rangle+e^{-i\phi}|11\rangle)/\sqrt2$. Local $Y$ outcomes $\mu,\nu\in\{\pm1\}$ have amplitude $(e^{i\phi}-\mu\nu e^{-i\phi})/(2\sqrt2)$. The opposite path has the same amplitude multiplied by $-\mu\nu$. The full outcome pair therefore has a path-independent law. Multiplying the second route by that factor restores reduced coherence, with a fixed measurement basis for every hidden mark.

For equatorial analyzer phases $\alpha,\beta$, the two centered amplitudes for each outcome differ by a phase independent of $\phi$ precisely when $\alpha+\beta$ is $0$ or $\pi$ modulo $2\pi$. Matching the two Fourier coefficients gives this condition. An analyzer-sum error $\epsilon$ from the chosen setting gives coherence multiplier $\cos\epsilon$ under the calibrated parity feedback, independent of the mark. With common small error and $m\epsilon^2\to0$, the $m$-probe loss is asymptotic to $m\epsilon^2/2$. This circuit uses a common Bell encoding, local readout and relative path-phase feedback on the actual echo ports.

### Joint recovery of the coherent path and zero mark

Retain the coherent path and mark registers. For $r=\pm1$ and mark $\gamma$, prepare probes in $\psi(r x_\gamma)=e^{-irx_\gamma J_y}|0\rangle^{\otimes m}$, with $x_{-\gamma}=-x_\gamma$. After measuring the probes, allow separate outcome-conditioned diagonal phase gates on the path and mark. With probe effects $Q_j$ and feedback phases $u_{r,j},v_{\gamma,j}$, the corrected environment vector is

$$
z_{r,\gamma}=\bigoplus_j u_{r,j}v_{\gamma,j}\sqrt{Q_j}\,\psi(r x_\gamma).
$$

The joint channel multiplies matrix entries by their Gram factors. Joint identity requires all corrected vectors to coincide. Ordinary centered Bell parity feedback gives identity on the path with residual mark Gram $\cos^m((x_\gamma-x_{\gamma'})/2)$.

On a sign-closed catalog, separate phase feedback gives joint identity precisely when $\cos^m(x_\gamma)$ is constant. To see necessity, the original within-mark overlap is $\cos^m(x_\gamma)=\langle z_{+,\gamma},\Omega^\dagger z_{-,\gamma}\rangle$, where $\Omega$ contains only the relative path phases across outcomes. Equal corrected vectors make this expression independent of the mark. The spectral-factor measurement below proves sufficiency and gives the optimum even when the cosine power varies.

With joint diagonal feedback, measure $J_y$ on the probes and read $\lambda=j-m/2$. The outcome law has the reference binomial weights. Its phase on the joint label is $e^{-ir\lambda x_\gamma}$. Apply $e^{i\lambda Z_{\rm path}\otimes X_{\rm mark}}$, with $X_{\rm mark}|\gamma\rangle=x_\gamma|\gamma\rangle$, to recover joint identity. When the same coherent mark can drive the path port, a centered echo with argument $-2\lambda x_\gamma$ gives this inverse. The integer repetition magnitude is at most $m$.

### Joint feedback from reversible probe preparation

The geometric echo on the original diameter-one curves is valid for all signed midpoint displacements $|z|\le\pi/4$. Both curves have length $\pi/2$, so no midpoint neighborhood can support a larger symmetric interval on either original arc. For $e=-iZ_{\rm P}$ and $z=rx_\gamma/4$, $V(z)V(-z)^{-1}=\exp(2ze)$ gives the centered probe rotation after the fixed basis change. The exact single-stroke band is $|x_\gamma|\le\pi$. The recorded tangent matrices alone constrain the geometric phase. Coherent preparation also requires the routing degrees of freedom to return to the common reference state. An unobserved route record can preserve every classical trajectory and clock value while erasing all off-diagonal path coherence. The field models below use a fixed geometric stroke and a separate mode coupling. [Original arc and signed echo](#ou-actual-balanced-terminal-reference)

A reversible version of the original single-probe preparation can supply this joint feedback on the probe port. Let $J$ adjoin a blank probe and the common reference to the path-and-mark register. The preparation $A$ has promised columns $AJ|r,\gamma\rangle=|r,\gamma\rangle e^{-irx_\gamma Y/2}|0\rangle|R\rangle$. Take $P=JJ^\dagger$ and let $Q_\sigma$ project the probe onto the $Y$ eigenstate $|y_\sigma\rangle=(|0\rangle+i\sigma|1\rangle)/\sqrt2$, for $\sigma=\pm1$. Put $S_E=I+(i-1)E$ for a projector $E$. The success weight is uniform, $J^\dagger A^\dagger Q_\sigma A J=I/2$, so
$$
A S_P A^\dagger S_{Q_\sigma} A J=(i-1)Q_\sigma AJ .
$$
Indeed, $APA^\dagger S_{Q_\sigma}AJ=(1+i)AJ/2$ and the coefficient on $AJ$ in the expansion is zero. The surviving term has phase $e^{3\pi i/4}e^{-i\sigma r x_\gamma/2}$ at each joint label. A fixed unitary sends $|y_\sigma\rangle$ back to the blank and removes the common phase. This gives a three-call scalar operation $B_\sigma$ with the reference returned. Its calculation only uses the promised columns of $A$. The related uniform-projection amplification is available in the pinned library. [Coherent uniform amplification](https://github.com/the-omega-institute/trureturing/blob/842ab5e36628660f45e4bb01645b5b1a9bc73eb7/D5/S3/Quantum/Recovery/CoherentUniformAmplification.lean)

For outcome $\lambda\ne0$ use $2|\lambda|$ copies with $\sigma=-\operatorname{sgn}\lambda$. This gives the joint inverse at cost at most $3m$ preparation or inverse calls on the same port. If the port supplies the full single-probe rotation on arbitrary input, sending a fixed $Y$ eigenstate extracts the phase with one call, reducing the cost to $m$. Both methods use coherent route and mark control with common-reference return. The three-call method additionally uses fixed phase shifts on the entire known blank subspace and the selected $Y$ eigenspace.

Realify the probe $(a,b)\in\mathbb C^2$ as $q=a+bj$. Then Pauli $Z$ is $q\mapsto iq(-i)$ and Pauli $Y$ is $q\mapsto iqj$. Chronological address words $(13,1001,6006)$, $(11,231)$ and $(13,273)$ give $-Z$, $Y$ and $-Y$ on the full carrier. Every elementary overlap in these words starting at the reference lift $1$ is $1/2$. An alternative three-call circuit uses these probe reflections. Append a fair coherent coin to $A$ to form $F$, and require coin one at success, making the uniform good weight $1/4$. With padded blank and good projectors $P',Q'$ and embedding $J'$, the ordinary reflection step gives $(2FP'F^\dagger-I)(I-2Q')FJ'=2Q'FJ'$. The two terms in the prepared subspace cancel by the weight $1/4$. The surviving coin and probe states are fixed and can be returned. This variant needs coherent controls on the padded projectors, a clean coin and a common reference. The address guard checks here start at the reference lift. [Native signed rotor alphabet](https://books.trureturing.org/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.html)

Even an unknown column phase $e^{i\chi_{r,\gamma}}$ can be undone if the same reversible $A$ prepared all the measured probes. In this case $B_\sigma$ includes that phase. Given $\lambda$, the counts are $n_\pm=m/2\pm\lambda$. Applying $(B_+^\dagger)^{n_+}(B_-^\dagger)^{n_-}$ cancels both the generator phase and the common preparation phase accumulated over $m$ calls. This is an exact recovery of the actual prepared experiment. A separately prescribed half-angle phase in an external signed convention requires a registered spinor phase. Shifting $rx_\gamma$ by $2\pi$ while shifting $\chi_{r,\gamma}$ by $\pi$ preserves the given preparation and flips that prescribed half-phase. The bounded zero–$\pi$ S-arc model still needs a coherent, reversible registration of its signed displacement on the probe port. [Signed displacement](#ou-actual-balanced-terminal-reference)

### Reference leakage in the reversible preparation echo

`MODEL / ARGUED` Let $P_0$ test the probe blank, $P=JJ^\dagger$ test the full blank, and $K=P_0-P$. The promised columns give $J^\dagger A^\dagger Y A J=0$, including when each column has an unknown phase. Define $V=A^\dagger Y A J$ and $\kappa=\|KV\|$. This is the largest amplitude in the probe blank with the reference orthogonal to $R$ after the reversible $Y$ test. The isometry $V$ gives $0\le\kappa\le1$. From $Q_\sigma=(I+\sigma Y)/2$,
$$
A^\dagger S_{Q_\sigma} A J=\frac{1+i}{2}J+\frac{\sigma(i-1)}2V.
$$
Using $P_0$ for the quarter phase in the three-call circuit gives exact joint operator error $\kappa$. Indeed, the phase difference is $(i-1)K$ and the following operations are unitary. Every $\kappa$ in $[0,1]$ is possible at fixed preparation columns. Start with the full logical $Y$ rotation and precede it by a rotation mixing $|0,R^\perp\rangle$ and $|1,R\rangle$ with sine $\kappa$. This leaves $|0,R\rangle$ fixed and puts a $\kappa$ component of $V$ in $K$.

Suppose $k$ independent copies of the same pure $R$ can be exchanged coherently with the original reference. Let $C$ cycle the $n=k+1$ registers, and let $P_C=n^{-1}\sum_{j=0}^{n-1}C^j$. This is the projector onto the fixed vectors of $C$. With a uniform index, apply the indexed cyclic power and invert the uniform preparation. Its index-zero block equals $P_C$. A quarter phase conditional on index zero and the probe blank, followed by uncomputation, gives the selective phase on the probe blank and $P_C$. For $n=2^t$, $t\ge1$, use Hadamards to prepare the index and controlled cyclic powers to select the permutation. For a $b$-qubit reference the forward and inverse selection use $2b((t-1)n+1)$ Fredkin gates, since power $2^j$ has $2^j$ cycles. Each Fredkin decomposes into one Toffoli and two CNOT gates. These controls contribute to the circuit duration.

This replacement acts exactly on the full blank. On $K$, the cyclic orbit of $u\otimes R^{\otimes k}$ for $u\perp R$ consists of $n$ orthogonal vectors, so its projection has norm $\|u\|/\sqrt n$. The factor $|i-1|$ from the selective phase cancels $|(i-1)/2|$ from the reversible $Y$ test. The exact joint error of the three-call extractor is therefore $\kappa/\sqrt{k+1}$. The same error holds for its adjoint on the clean input subspace because the ideal extractor preserves that subspace unitarily. Comparing each actual step with the corresponding ideal step gives a joint error bound of $m\kappa/\sqrt{k+1}$ for $m$ uses of the same copies, with the original $3m$ preparation or inverse calls. This bound includes accumulated disturbance of the copies.

The supplied blank-column contract takes $R$ as an input. The cyclic test requires an additional source of independent copies and controlled exchanges with the actual reference register. In the calibrated whole-period clock model below, both exposures instead act by scalars on the entire clock and carrier, including an opaque input reference. Selection of program $-r\sigma$ for the forward exposure and $r\sigma$ for the inverse gives $\exp(-ir\sigma\gamma d/2)$ throughout that reference space when $C_+-C_-=d/2$. With the selector uncomputed, this is the full probe $Y$ rotation, giving $\kappa=0$. A fixed $Y$ eigenstate extracts its phase in one call. This clock realization requires the programmed signed phase coupling and coherent program selection on the physical register.

### Equal-time spectral phases in the calibrated seam field

Use the positive rate $F$ calibrated at the fixed seam. The two literal acute legs from the common signed lift in the two-Hopf-reading construction have distinct overlaps $c_0,c_1$. At round speed $v>0$, their mean rates are $vK(-\log\cos L_j)/L_j$ with $L_j=\arccos c_j$. These means differ because $-\log\cos L$ integrates the strictly increasing function $\tan L$. At least one leg has nonconstant rate, since a constant rate along either leg would equal the rate at the common start. [Two Hopf readings and the exact overlap pair](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-two-hopf-readings)

On that leg write $q(s)$ for the signed lift at arclength $s$. An out-and-back prefix of length $a$ in each direction returns the starting lift, takes time $2a/v$ and accumulates $C(a)=(2/v)\int_0^a F(q(s))\,ds$. Two prefixes of lengths $u,a-u$ have the same total duration and returned lift. Their integral difference from the single prefix is $D=C(a)-C(u)-C(a-u)$. Some $a$ has $C(a)-2C(a/2)\ne0$. Otherwise repeated halving would give $C(a)/a=C'(0)$ at every $a$, forcing a constant rate. Continuous variation of $u$ from $0$ to $a/2$ realizes the interval between zero and this difference. Interchanging the paired programs supplies the other sign. This uses continuous control of a prefix turn at piecewise constant speed.

In the mode-field model a closed program of integral $C$ acts on the signed mark as $M(C)|\gamma\rangle=e^{i\gamma C}|\gamma\rangle$. The coherent permutation $R|\gamma\rangle=|-\gamma\rangle$ gives $R M(C)R=M(C)^\dagger$. Take a matched pair with $C_+-C_-=d/2$. In the probe's $Y$ eigenbasis, choose program $-r\sigma$ for a forward exposure and $r\sigma$ for its inverse-phase exposure, where $r$ is the path sign and $\sigma$ is the probe eigenvalue. This gives $e^{-ir\sigma\gamma d/2}$ at fixed duration $4a/v$ before control overhead, independent of the mark height. The mode-field coupling, coherent program controls and their return to the same reference vector are operational premises. The reference includes the turn, clock and routing registers and their branch phases.

Duration and returned signed lift agree for the matched programs, while the coherent spectral comparison has relative phase $e^{i\gamma D}$. At a given mark the path-channel half-diamond distance to zero relative phase is $|\sin(\gamma D/2)|$. With RH as input, the fixed-frequency Landau–Weyl argument makes the full-spectrum supremum one for every $D\ne0$. Hiding the mark and averaging under the signed inverse-square law instead gives distance $(1-\mathbb E\cos(\Gamma D))/2$, asymptotic to $|D|\log(1/|D|)/(8Z)$. Thus the former observations identify the matched programs, and the registered full spectral comparison identifies them exactly when the rate integrals agree.

### A one-component rate on the original S arc and semicircle

Use the signed lifts of the unit S arc and outer semicircle with the same proper-time history in the calibrated Berger metric. Their common planar speed is $v$. The outer Hopf height vanishes and the S-arc height is $h_i(s)=2/(1+\cos^2s)-1$. Right-fiber compensation preserves these heights. In coordinate time supply the positive spectator rate $F_0+b h_i$, where $F_0>|b|$. The field coefficient $b$ is an independent setting. Their outgoing integral difference is
$$
D=C_{\rm S}-C_{\rm O}=\frac{b\pi(\sqrt2-1)}{v}.
$$
This follows from $\int_0^\pi ds/(1+\cos^2s)=\pi/\sqrt2$ by $u=\tan s$ on the first half. The signed arrival lift and both clock histories agree. The mode phase distinguishes these trajectories by the same function $e^{i\gamma D}$. Calibrating $b=vd/[2\pi(\sqrt2-1)]$ supplies integral contrast $d/2$ for the two-exposure preparation. [The matched signed lifts and common proper time](appendix-g-s-arc-common-native-readout.md#s-arc-ordered-base-tracks)

For a clean closed carrier program with zero velocity at departure and return, prescribe the same arclength $s(t)=(\pi/2)(1-\cos(\omega t))$ in both lifts for $0\le t\le 2\pi/\omega$. Each lift retraces itself and returns to its signed start. The equal squared speeds per unit arclength give equal proper-time rates in this common time law. The integral difference is $2b/\omega$ times the positive finite integral $\int_0^\pi h_i(s)\,ds/\sqrt{s(\pi-s)}$, allowing exact tuning of $b$ in this version as well. The phase-rate coupling and coherent program control must preserve the calibrated geometry and return the controller degrees of freedom to the same reference vector.

With this original matched pair, calibrate the contrast $D>0$ and sample signed zero occurrences uniformly up to height $T$, including multiplicity. A balanced path and Pauli $X$ readout have mean $G_T(D)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma D)$. With RH as input, the fixed-base Landau limit gives $(N(T)/T)G_T(D)\to-\Lambda_{\mathbb R}(e^D)/(2\pi e^{D/2})$. The prime-power coefficient is therefore observable in this registered relative mode phase on two trajectories with equal clock histories and equal signed arrival. The uniform sampler and mode-field exposure are assumed in the readout. [Fixed-base Landau limit](appendix-c.md)

### Controller return in the signed two-exposure comparison

Suppose program $a=\pm1$ leaves a stationary pure controller record $u_a$ that is independent of the mark and of the order of the exposures. The signed comparison leaves the controller in $u_a\otimes u_{-a}$. A swap controlled by the program selection puts the two records in the same order on both branches. Equivalently assign one fresh register to each program. The differential mode phase is then applied to the joint labels and the ordered controller has a common output. A common reset can return that fixed output to the original blank.

A reversible version also handles records that depend on the magnitude of the mark. Let $J_c$ append a blank controller, let $U J_c|a,\gamma\rangle=e^{i\gamma C_a}|a,\gamma\rangle|u_a(\gamma)\rangle$, and let $R|\gamma\rangle=|-\gamma\rangle$. The blank compression of $W=U^\dagger R U R$ is diagonal with entries
$$
\langle a,\gamma|J_c^\dagger WJ_c|a,\gamma\rangle=e^{-2i\gamma C_a}k_{a,\gamma},
\qquad k_{a,\gamma}=\langle u_a(\gamma),u_a(-\gamma)\rangle .
$$
The inner product follows by applying the sign flips around the forward exposure, then testing against the promised output of $U J_c$. For the ideal logical phase $D=\operatorname{diag}(e^{-2i\gamma C_a})$, the columns of $WJ_c-J_cD$ have diagonal Gram entries $2-2\operatorname{Re} k_{a,\gamma}$. The exact uniform isometry error is therefore $\sup_{a,\gamma}\sqrt{2-2\operatorname{Re}k_{a,\gamma}}$. Sign-even records with the same vector give exact blank return. Known record phases can be compensated, replacing $\operatorname{Re}k$ by $|k|$. Take $C_+-C_-=d/4$ and use $W$ and its inverse with the opposite selectors to get $e^{-ir\sigma\gamma d/2}$ on path and probe labels. This version uses the actual program adjoint. If calibrated overlaps have a uniform positive lower bound in modulus, coherent attenuation to this bound followed by uniform amplification also gives exact blank return. [Exact coherent amplification](https://github.com/the-omega-institute/trureturing/blob/842ab5e36628660f45e4bb01645b5b1a9bc73eb7/D5/S3/Quantum/Recovery/CoherentUniformAmplification.lean)

After phase calibration let $c=\inf_{a,\gamma}|k_{a,\gamma}|$. Discarding the controller gives logical half-diamond error at most $1-c^2$. The blank part is a diagonal filter with entries $|k_{a,\gamma}|$, and the orthogonal part contributes a completely positive map. On a pure input the latter subtracts a positive operator from the ideal-minus-actual output. The remaining Gram difference has entries between zero and $1-c^2$ before weighting by the input amplitudes. A nonnegative Rayleigh vector gives the bound. For two opposite marks the real rotation example with corrected controller vectors $(c,\sqrt{1-c^2})$ and $(c,-\sqrt{1-c^2})$ attains it. A single forward exposure can measure the overlap modulus by coherently comparing the two mark signs and restoring the mark before reading the control visibility.

A readable qubit controller gives a measurement criterion. Let its pure records have Bloch vectors $b_i$ at the joint labels $i$. Use a refined rank-one POVM with effects $w_x(I+n_x\cdot\sigma)$ and align the scalar amplitudes by an outcome-dependent diagonal phase on the joint labels. The channel Gram is $B_{ij}=\sum_x w_x\sqrt{(1+n_x\cdot b_i)(1+n_x\cdot b_j)}$. Alignment attains the optimal phases for these outcomes because it entrywise maximizes the real Gram factors. The half-diamond error is $1-\inf_q q^\mathsf{T}Bq$, where $q$ is a probability vector. Indeed for pure input weights $p$ the trace norm reduces to the largest eigenvalue of $D_p(\mathbf1\mathbf1^\mathsf{T}-B)D_p$. Its maximizing Rayleigh vector can be taken nonnegative, giving the probability-vector optimization above. The same vector gives a lower bound for other phase choices. Exact recovery occurs precisely when the Bloch vectors lie in one affine plane. Every nonzero rank-one outcome of a successful protocol has equal probabilities across labels, so its measurement direction is normal to all their differences. Measurement along such a normal attains equality.

For four tetrahedral records this optimal error is $(2-\sqrt3)/4$. The tetrahedral POVM $E_x=(I+b_x\cdot\sigma)/4$ gives $B_{ij}=(1+\sqrt3)/3$ for $i\ne j$, and the minimum is at uniform $q$. For the matching bound on all measurements set $y_i=1+n\cdot b_i$ for a unit direction $n$. Then $\sum y_i=4$ and $\sum y_i^2=16/3$. At $h=2/3$ the quadratic $\sqrt h+(y-h)/(2\sqrt h)-(y-h)^2/[2\sqrt h(\sqrt2+\sqrt h)^2]$ bounds $\sqrt y$ above on $[0,2]$. Subtracting $\sqrt y$ factors as a nonnegative multiple of $(\sqrt y-\sqrt h)^2$. The sum of the quadratic bounds is fixed by the two moments and equals $\sqrt2+3\sqrt{2/3}$ at the direction of a tetrahedral vertex. Testing uniform $q$ yields squared mean at most $(2+\sqrt3)/4$ for every POVM, proving the bound. The four tetrahedral vectors can be obtained from the body-diagonal direction by the identity and the three axial conjugations in the signed address group. This criterion concerns controller measurement followed by a phase on the joint labels.

A second identical controller record can change this optimum. Two independently prepared copies of a pure record occupy the symmetric subspace. The three triplet Bell vectors are the spin-one zero directions along $x,y,z$. In direction $j$ the probability is $(1-b_{ij}^2)/2$, since projecting onto the opposite-outcome pair leaves only its symmetric combination. If the three squared Bloch components are the same for all labels, the Bell probabilities agree and outcome-conditioned phases erase the controller exactly. In particular two repeated tetrahedral records admit exact recovery. The extra exposure must repeat the controller state coherently on a fresh register, with its added logical phase included in the calibration.

For $n$ distinct record rays with pairwise overlap modulus at most $\rho<1$, $k$ repeated records suffice once $\binom n2\rho^k\le1$. The $k$-copy Gram entry $G_{ij}$ is the $k$th power of the original overlap. Express $G$ as a mixture of the identity and a unit phase correlation on each individual edge, with weights $|G_{ij}|$ and the remaining probability on the identity. Each edge is realized by sharing a random sign on its two labels with the specified relative phase and choosing independent signs elsewhere. The equal Gram matrices give an isometry from the controller records to vectors whose outcome magnitudes are label-independent. Its outcome coordinates are measured and the phases are corrected. For a dense Bloch-sphere family and any fixed positive $k$, an effective rank-one measurement amplitude is a homogeneous degree-$k$ polynomial in the spinor coordinates. A nonzero such polynomial has a projective zero. Exact phase recovery requires a constant amplitude modulus on the sphere by continuity, which would force every effective measurement vector to vanish.

For controller records on two nonpolar latitude circles, write $u_a(\phi)=\sqrt{1-p_a}|0\rangle+\sqrt{p_a}e^{i\phi}|1\rangle$ with $p_0<p_1$. With RH as input, a fixed nonzero multiple of $\gamma$ gives a dense set of longitudes by Landau and Weyl. A rank-one effect on $k$ copies has amplitude polynomial in $e^{i\phi}$ with Dicke weights $\nu_a(j)=\Pr(\operatorname{Bin}(k,p_a)=j)$. A polynomial with constant modulus on the circle is a monomial. If two coefficients are occupied, the highest nonzero harmonic in the squared modulus comes from their first and last indices. Completeness therefore forces a measurement that reveals all the Dicke probabilities, and exact erasure requires $\nu_0=\nu_1$.

There is a common measurement with an explicit exponentially small error. Split the Dicke indices into disjoint blocks $J_0,J_1$ at $k(p_0+p_1)/2$, and let $\delta_a$ be the discarded binomial probability on each program. Let $A_i$ and $B_j$ be the square roots of the two conditional binomial weights in $J_0,J_1$. Take the rank-one effects generated by $(B_j|i\rangle\pm A_i|j\rangle)/\sqrt2$ for all $i\in J_0,j\in J_1$. The two signs cancel their off-diagonal terms and completeness follows. Feedback using the phase of the assigned index gives the same normalized environment vector for both retained blocks. On the full states the common vector has amplitude $\sqrt{1-\delta_a}$, and the discarded components are odd in the sign coordinate. Their orthogonality to the common vector makes the half-diamond error at most $\max_a\delta_a$. In the pure-input Gram difference, subtract the positive Gram of the discarded components. The entries of the remaining unweighted matrix are between zero and $\max_a\delta_a$, giving this bound by a nonnegative Rayleigh vector. The discarded amplitudes have nonzero longitude frequencies of modulus at most $k$. Uniform weighting on $k+1$ equally spaced longitudes cancels them, with the same limiting test on a dense catalogue. Thus this protocol's exact half-diamond error is $\max_a\delta_a\le e^{-k(p_1-p_0)^2/2}$.

### A displacement controller for the mode phase

Let $X(C)f(x)=f(x-C)$ and $Z(\gamma)f(x)=e^{i\gamma x}f(x)$ on the oscillator controller. Direct evaluation gives
$$
Z(\gamma)X(C)Z(-\gamma)X(-C)=e^{i\gamma C} I .
$$
This returns every input state of the oscillator, including one entangled with other registers. The Fock-space version uses displacements $i\gamma/\sqrt2$ and $C/\sqrt2$ and the Weyl multiplication law. With $C=-r\sigma d/2$ from the two calibrated geometric programs, the four operations give the desired centered probe rotation. The port requires controlled displacements in a common frame and return of the separate drive controls. On straight pulses from vacuum the peak mean excitation is $(\gamma^2+C^2)/2$. Its mean over the full inverse-square zero law diverges, and the truncated mean has leading term $H\log H/(4\pi Z)$ for fixed $C$. [Fock-space Weyl multiplication](https://github.com/the-omega-institute/trureturing/blob/eda8e018957fb2881383050bc76389447998da5a/D5/S3/Quantum/Analysis/NullConeGravity/CCRFockWeyl.lean)

A commutator that returns every state of a finite $N$-dimensional controller up to one scalar has an $N$th-root phase by its determinant. All roots are attained by the finite clock and cyclic shift. Choosing the nearest root per logical label gives residual angles in $[-\pi/N,\pi/N]$ and half-diamond error at most $\sin(\pi/N)$ for $N\ge2$. For diagonal unitary channels the error is $\sqrt{1-r^2}$, with $r$ the distance from zero to the closed convex hull of residual phase factors. If $r>\cos(\pi/N)$, the closest point to zero confines all residual angles to an arc shorter than $2\pi/N$. Residues of dense target phases modulo $2\pi/N$ cannot fit inside that arc. Thus $\sin(\pi/N)$ is the optimal error in this class at any fixed nonzero lag on the full RH spectrum. Selecting the phase root coherently still requires access to the marked index. [Finite Weyl multiplication](https://github.com/the-omega-institute/trureturing/blob/eda8e018957fb2881383050bc76389447998da5a/D5/S3/Quantum/Algebra/WeylDisplacement.lean)

### Native words with one common returned reference

Let every coherent word choice return the same reference ray. Compose all words with the inverse of one of them so they stabilize the initial ray. The relative phases form the image of a stabilizer character. In the signed Hurwitz group of order 288 every eigenphase is a twelfth root. A common product eigenstate in the Bell encoding, with an axial eigenvector on one factor and a trigram eigenvector on the other, supplies orders four and six and generates all twelve roots. In the strict registered-lift guard subgroup of order 96, the two factors are either both coordinate units or both half units. Its eigenphase orders are $1,2,3,4,6$, so the largest common character image has order six. It is attained by an eigenstate of the admissible word with factors $(1+i+j+k)/2$ and $-(1+i+j-k)/2$. The finite phase-grid calculation gives optimal dense-spectrum half-diamond errors of $\sin(\pi/12)$ and $1/2$, respectively. A fixed real reference vector can only supply the relative phases $\pm1$ when the signed words return its ray.

Schmidt rank constrains the common Bell reference. Regard a normalized two-qubit reference as a coefficient matrix $M$ with Frobenius norm one. The signed left and right operations act as $UMV^\dagger$ with $U,V\in SU(2)$. If $M$ has nonzero determinant and returns up to $\lambda$, taking determinants gives $\lambda^2=1$. The six- and twelve-phase grids use product references. Write $\mathcal C=2|\det M|$. Even for continuous local rotations the optimal squared returned-vector error for prescribed phase $e^{i\phi}$ is $2-2\sqrt{1-\mathcal C^2\sin^2\phi}$. In Schmidt coordinates put $M=\operatorname{diag}(a,b)$. For fixed $U$ the real overlap maximized over $V$ is $\sqrt{\|A\|_F^2+2\operatorname{Re}\det A}$ with $A=e^{-i\phi}M^\dagger U M$, by Cauchy–Schwarz in the two entries defining an $SU(2)$ matrix. The determinant is fixed and $\|M^\dagger U M\|_F^2$ is maximized by a diagonal $U$ at $a^4+b^4$. This gives the stated norm bound for the discrete words too.

Each strictly admissible letter on the registered lift has overlap $1/2$. A letter followed by its inverse is an identity loop of length two. Three repeats of the same letter also act as identity, since both signed trigram factors cube to $-1$ and their simultaneous sign acts trivially. The overlap stays $1/2$ on those loops. Padding word lengths by twos and threes gives equal elapsed times and preserves the relative word phases. Attainment of the six-phase bound uses coherent word selection, the fixed complex reference preparation and return of the address controller. [Signed endpoint model](#ou-actual-balanced-native-phase-resolution)

If the observer discards an independent shared classical seed, the optimal channel error for the same root grid of order $N$ is $1-\operatorname{sinc}^2(\pi/N)$, where $\operatorname{sinc} x=\sin x/x$. To see the lower bound, take a balanced coherent input on target phases approximating a uniform angular grid. For any seed and projection direction, the average residual phase projected in that direction is bounded by the average of the largest cosine over the available roots. Its angular mean is $\operatorname{sinc}(\pi/N)$, with uniform convergence of the angular grid estimates. Averaging the squared overlap over seeds cannot exceed $\operatorname{sinc}^2(\pi/N)$. The same test bounds seeds with smaller grid orders.

For attainment, put $a=2\pi/N$ and write each target angle $\theta=a(m+f)$ with $0\le f<1$. With one shared uniform threshold $t$, choose root exponent $m+\mathbf1_{t<f}$. The residual phase is $e^{-iat}e^{ia\{t-f\}}$. Its Gram kernel is the autocorrelation of the periodic function $e^{ia\{t\}}$. Squared Fourier coefficients are its channel mixture weights, and the weight at zero is $\operatorname{sinc}^2(\pi/N)$. The corrected channel therefore has this identity weight and gives the matching upper bound. The native grids of orders twelve and six have optimal errors $1-36(2-\sqrt3)/\pi^2$ and $1-9/\pi^2$ under this observation. A finite marked catalogue realizes the same mixture with one seed for each interval between its fractional phase values.

### Exact return of a periodic quantum clock

A time-independent model can include the clock in the returned reference. Take $P=-i\partial_x$ on the periodic clock circle of circumference $T$. For program $a$, let $V_a(x)$ be its periodic carrier transport and $f_a(x)$ its bounded real calibrated phase rate. The closed S and outer programs supply periodic transports on the signed carrier. Set $C_a=\int_0^T f_a(x)\,dx$, $\bar f_a=C_a/T$, and $B_a(x)=\int_0^x(f_a-\bar f_a)$. Multiplication by $M_{a,\gamma}(x)=V_a(x)e^{i\gamma B_a(x)}$ is unitary and periodic. Define the self-adjoint operator on each label block by
$$
H_{a,\gamma}=M_{a,\gamma}PM_{a,\gamma}^\dagger-\gamma\bar f_a
=P+iV'_a(x)V_a(x)^\dagger-\gamma f_a(x).
$$
Conjugating the clock translation shows $e^{-iTH_{a,\gamma}}=e^{i\gamma C_a}I$ on the whole clock and carrier space, since $e^{-iTP}=I$. Sign reversal on the mark now gives the actual adjoint of the whole-period operation, including the clock. The direct sum over a countable signed catalogue is self-adjoint on its square-summable graph domain. The local translation generator uses the spectrum $2\pi\mathbb Z/T$. A semibounded counterpart uses $|P|$ in the conjugation and adds the integer offset $(2\pi/T)\lceil\gamma C_a/(2\pi)\rceil$ per label. It has the same whole-period phase and return. Its intermediate motion uses the two Fourier directions of $|P|$. On a finite mark band, modulating a smooth input packet by a sufficiently large positive clock frequency makes the backward Fourier component small. The clock-position couplings and coherent program selection are inputs of these Hamiltonian models.

A sampled carrier can use a finite cyclic clock instead. A step at address $j$ advances to $j+1$, transports the carrier by $V_{a,j+1}V_{a,j}^\dagger$, and supplies $e^{i\gamma c_{a,j}}$ for the programmed exposure $c_{a,j}$. After a whole cycle the transports telescope and each starting address has visited all exposures. The operator is exactly $e^{i\gamma\sum_j c_{a,j}}I$ on clock and carrier.

For the original constant-speed pair the outgoing height difference is $h(s)=4/(3+\cos 2s)-1$. Put $r=3-2\sqrt2$. Expanding the Poisson kernel and summing the Fourier modes at $n$ equally spaced arclength nodes gives
$$
\frac1n\sum_{j=0}^{n-1}h(\pi j/n)=\sqrt2-1+\frac{2\sqrt2(-r)^n}{1-(-r)^n}.
$$
The geometric quadrature error in phase is at most $(2\sqrt2\pi |b|H/v)r^n/(1-r^n)$ on $|\gamma|\le H$. The displayed discrete coefficient is positive for $n\ge2$ and can be used to calibrate $b$ to the desired whole-cycle phase. This requires the marked exposure on the finite clock step.

A finite phase grid can be used throughout this clock without accumulating a fresh rounding error on each link. Put $h=2\pi/N$, $C_j=\sum_{r<j}c_{a,r}$ and $m_j=\lfloor\gamma C_j/h+t\rfloor$. Use on link $j$ the root with exponent $m_{j+1}-m_j$, where $t=1/2$ gives nearest rounding or a single shared uniform $t$ gives the seed protocol. The exponents telescope on a full cycle, with $m_0=0$. The nearest-root error $\sin(\pi/N)$ and the discarded-seed error $1-\operatorname{sinc}^2(\pi/N)$ therefore hold independently of the number of clock links on a dense target set. On any segment that does not cross the origin of the clock addresses the unwrapped phase error is the difference of two cumulative rounding errors and is bounded by $h$. The controller must coherently select the programmed exponent at each link.

On a finite declared catalogue, certified zero-rank enclosures supply the centers $\widetilde\gamma$ for a reversible table of cumulative exponents. If $|\gamma-\widetilde\gamma|\le\eta$, the nearest-root whole-cycle angular error is at most $\pi/N+\eta|C_n|$. This bound holds at phase-cell ties. Use an odd nearest-root tie convention to invert the phase by flipping the signed mark. For a shared threshold $t$, flip both the mark and the threshold to $1-t$. The rounded exponent then reverses, with paired tie choices when needed. A finite threshold table can use symmetric intervals and their midpoints. A finite dyadic law on the exact signed occurrence labels can be prepared coherently in the fixed-rotation model by rotating successive bits according to the masses of the two child prefixes. If its total variation distance from the symmetric source law is at most $\epsilon$, the two positive-amplitude coherent preparations have overlap at least $1-\epsilon$ and trace distance at most $\sqrt{2\epsilon-\epsilon^2}$. [Finite signed occurrence labels and enclosures](appendix-c-finite-actual-zero-occurrence-source.md)

For separate feedback, there is a measurement that preserves the path and leaves only the mark's parity probabilities in the environment. For $m\ge1$ write $p_s(x)=(1+(-1)^s\cos^m x)/2$ for $s=0,1$. In the Dicke coordinates $2k+s$ of parity $s$, the probe amplitudes are $g_s(x)\sqrt{\binom m{2k+s}}\,t^k$, where $t=\tan^2(x/2)$, $g_0(x)=\cos^m(x/2)$ and $g_1(x)=\cos^{m-1}(x/2)\sin(x/2)$. The squared-norm polynomial
$$
P_s(t)=\sum_{k=0}^{d_s}\binom m{2k+s}t^{2k},\qquad d_s=\lfloor(m-s)/2\rfloor
$$
has roots $\pm i\beta_j$. For $s=0$ it is the half sum of $(1+t)^m$ and $(1-t)^m$. For $s=1$ it is their half difference divided by $t$. The ratio $(1+t)/(1-t)$ at any nonzero root is on the unit circle, so the inverse Cayley transform gives the imaginary pairs with $\beta_j>0$.

For a sign string $\sigma\in\{\pm1\}^{d_s}$, define $f_\sigma(t)=\sqrt{\binom m s}\prod_j(1+i\sigma_jt/\beta_j)$, with coefficients $a_{\sigma,k}$. Every factorization gives $|f_\sigma(t)|^2=P_s(t)$ on the real line. Orthogonality of the sign monomials gives $\mathbb E_\sigma[a_{\sigma,k}\overline{a_{\sigma,\ell}}]=\mathbf1_{k=\ell}\binom m{2k+s}$, since the diagonal expectations are the coefficients of $P_s$. Thus the rows with entries $2^{-d_s/2}a_{\sigma,k}/\sqrt{\binom m{2k+s}}$ form a complete measurement on that sector. Its probabilities are $2^{-d_s}p_s(x)$, including the points with $\cos(x/2)=0$ by continuity. Use the mark phase to remove each nonzero plus-path outcome phase and apply the relative path sign $(-1)^s$. The corrected environment is equivalent to the two-coordinate vector $w(x)=(\sqrt{p_0(x)},\sqrt{p_1(x)})$, with the same vector for both paths. The mark coherence multiplier for $x,y$ is $w(x)\cdot w(y)$.

A circuit can implement the rows after Dicke compression. Map each parity coordinate $k$ to a superposition of size-$k$ subsets $A$ of $\{1,\ldots,d_s\}$, with amplitudes proportional to $i^k\prod_{j\in A}\beta_j^{-1}$. With $e_{j,k}$ the degree-$k$ elementary symmetric polynomial of the suffix weights $\beta_j^{-2},\ldots,\beta_{d_s}^{-2}$, include bit $j$ with conditional probability $\beta_j^{-2}e_{j+1,k-1}/e_{j,k}$ given the remaining count $k$. Decrement the count when the bit is one. All branches end with zero remaining count. Hadamards and readout of the subset bits give the required sign monomials. This uses $O(m^2)$ rotation cases with logarithmic-size controls in the arbitrary one-qubit rotation model. The outcome and mark dependent phase still requires coherent phase control at the mark port.

For a balanced path and a prescribed pure coherent mark with law $\mu$, the optimal squared fidelity to the input over all separate phase schemes is
$$
F_{\rm in}^{\rm opt}=\bigl(\mathbb E_\mu\sqrt{p_0}\bigr)^2+\bigl(\mathbb E_\mu\sqrt{p_1}\bigr)^2.
$$
To prove the upper bound, refine any probe instrument to rank-one rows and allow separate feedback on the refined record. Write $E_x,O_x$ for the even and odd probe projections. For row $j$ with linear functional $L_j$ and relative path phase $e^{2i\alpha_j}$, the balanced-path amplitude, up to a common phase and a sign on the sine term, is $\cos\alpha_j L_j E_x+i\sin\alpha_j L_j O_x$. The mark phases can align its average at most to the average of its modulus. By the triangle inequality and Cauchy–Schwarz its squared modulus after averaging is bounded by $(\mathbb E_\mu|L_j E_x|)^2+(\mathbb E_\mu|L_j O_x|)^2$. Sum over $j$ and apply Minkowski to each outcome vector. Completeness gives $\sum_j|L_j E_x|^2=p_0(x)$ and $\sum_j|L_j O_x|^2=p_1(x)$, yielding the stated bound. The spectral-factor measurement attains it.

The same channel minimizes the worst-case half-diamond error. Put $\theta(x)=\tfrac12\arccos(\cos^m x)$ and $\Delta\theta=\sup_\gamma\theta(x_\gamma)-\inf_\gamma\theta(x_\gamma)$. The optimum is
$$
E_{\rm sep}=\tfrac12(1-\cos\Delta\theta).
$$
For the constructed channel, write $K$ for its nonnegative Gram matrix on the joint labels. A pure input with label weights $q$, including one with an auxiliary register, gives the trace-distance matrix $D_q^{1/2}(\mathbf1\mathbf1^\mathsf{T}-K)D_q^{1/2}$ up to an isometry. It has at most one positive eigenvalue. A maximizing unit Rayleigh vector $v$ may be taken nonnegative. The vector $y_i=\sqrt{q_i}v_i$ satisfies $\sum_i y_i\le1$, so maximizing the Rayleigh quotient over $q$ and $v$ reduces to maximizing $b^\mathsf{T}(\mathbf1\mathbf1^\mathsf{T}-K)b$ over probability vectors $b$. For the reverse inequality take $q=b$ and $v_i=\sqrt{b_i}$. Finite-support inputs approximate countable-support inputs. This gives one minus the minimum squared norm in the closed convex hull of $w(x_\gamma)$. Projection along the midpoint of the angular interval bounds that norm below by $\cos(\Delta\theta/2)$. Equal endpoint weights or limits attain it. The balanced-path fidelity bound with those same weights gives the matching lower bound for every separate phase scheme, by measuring the projection onto the original pure input.

On the full zero spectrum at any fixed $h\ne0$ with $x_\gamma=h\gamma$, put $z=e^{|nh|}>1$ for each nonzero integer $n$. With RH as input, the Landau sum at $z$ divided by $\sqrt z$, with conjugation if $nh<0$, gives $\sum_{0<\gamma\le T}e^{inh\gamma}=O_{h,n}(T)$. The zero count is asymptotic to $T\log T/(2\pi)$, so Weyl's criterion yields dense mark phases. The error is $1/2$ for odd $m$, and $(1-1/\sqrt2)/2$ for positive even $m$. At zero delay or with zero probes the error is zero. [Fixed-base Landau cutoff](appendix-c.md)

For the prescribed signed inverse-square zero law, the same optimal fidelity gives, at fixed $m\ge1$ as $h\downarrow0$,
$$
1-F_{\rm in}^{\rm opt}\sim\frac{h\log(1/h)}{\pi Z}
\int_0^\infty\left(1-\sqrt{\tfrac{1+\cos^m t}{2}}\right)\frac{dt}{t^2}.
$$
The even component's mean deficit follows from the rescaled zero count because the integrand's numerator is quadratic at zero and bounded in the tail. The odd component is $O(\min(|t|,1))$, so its mean is $O(h\log^2(1/h))$ and its square is lower order. For $m=1$ the integral is $1/2$. Substituting $t=2u$ and folding the even, $\pi$-periodic numerator gives half the integral of $(1-\cos u)/\sin^2 u$ from zero to $\pi/2$, which is $1/2$.

## Landau readout through a finite phase grid {#ou-landau-finite-phase-grid}

Use the zero–$\pi$ S arc and outer semicircle with the same proper-time history and the same signed arrival. The calibrated Hopf-height field produces contrast $D$. At a marked $\gamma$, set $\theta=\gamma D$. Let $Q_N(\theta)$ be the nearest $N$th-root phase with $N\ge2$, and put $\mu_N=\sin(\pi/N)/(\pi/N)$. The native common-reference model provides $N=12$ for the signed group and $N=6$ under the strict registered-lift guard.

Draw a uniform independent angle $\alpha$ on the full circle, program $Q_N(\theta+\alpha)$, and retain $\alpha$ for the readout. The first Fourier coefficient of $Q_N$ is $\mu_N$. Within each cell $x=2\pi j/N+u$, the product $Q_N(x)e^{-ix}$ is $e^{-iu}$, for $-\pi/N\le u<\pi/N$. Thus
$$
\frac{\mathbb E_\alpha[e^{-i\alpha}Q_N(\theta+\alpha)]}{\mu_N}=e^{i\theta}.
$$
Choose the $X$ or $Y$ quadrature with equal probability in the balanced path experiment. For result $s\in\{\pm1\}$, record $2s\cos\alpha/\mu_N$ in the $X$ case or $2s\sin\alpha/\mu_N$ in the $Y$ case. Its mean at a given mark is $\cos(\gamma D)$ and its magnitude is at most $2/\mu_N$. The marked phase program uses the chosen angle and retains the common reference.

For $M$ uniform midpoint offsets the angular quadrature has uniformly bounded error. The integrand $e^{-i\alpha}Q_N(\theta+\alpha)$ has total variation at most $2\pi+2N\sin(\pi/N)$. The midpoint quadrature error is at most this value divided by $2M$, by bounding each half-cell oscillation by its variation. A certified mark enclosure of radius $\eta$ adds at most $|D|\eta$ to the readout bias after the Fourier correction. For a fixed finite catalogue with exact inputs, a partition by its rounding boundaries also gives an exact finite integral by using the interval mean of $e^{-i\alpha}$.

Average over signed zero occurrences uniformly through height $T$, counting multiplicities. With RH as input and $D=\log x>0$, the expectation rescaled by $N(T)/T$ tends to $-\Lambda_{\mathbb R}(x)/(2\pi\sqrt x)$. The bounded estimator gives order $(N(T)/T)^2\epsilon^{-2}\log(1/\delta)$ independent trials for additive tolerance $\epsilon$ and failure probability $\delta$ on the rescaled finite-height mean. The arithmetic remainder from the Landau limit is separate. [Fixed-base Landau sum](appendix-c.md)

If finite marked and offset registers, their controlled phases, and their inverses are supplied, one can also estimate the same mean coherently. Keep the chosen offset and quadrature in the circuit, and with the bounded real outcome $Z$ rotate a flag to probability $(1+\mu_N Z/2)/2$. The success probability is $1/2+\mu_N G_T(D)/4$ for exact angular averaging. Here $G_T(D)$ is the unscaled cosine mean. Reflections about the preparation and success subspace give a two-dimensional rotation with eigenphases $\pm 2\arcsin\sqrt p$ for success probability $p$. Finite phase estimation and a median of independent rounds use order $(N(T)/T)\epsilon^{-1}\log(1/\delta)$ calls to the prepared port or its inverse at fixed grid order. This is a query count in the supplied finite circuit model. Coherent register construction and deterministic angle calibration have their own costs. The weighted readout and the coherent channel with the seed discarded are distinct observation maps.

The strict six-phase grid has an equal-duration realization using three addresses per phase. Use the common product eigenray with left eigenphase $e^{i\pi/3}$ for $(1+i+j+k)/2$ and right eigenphase $e^{-i\pi/3}$ before conjugation for $(1+i+j-k)/2$. The chronological words below have overlap $1/2$ at every step from the registered lift. Exact signed quaternion products give their phases on that reference.

| Exponent of $e^{i\pi/3}$ | Address word |
| ---: | --- |
| 0 | $(13,13,13)$ |
| 1 | $(11,11,30)$ |
| 2 | $(13,715,182)$ |
| 3 | $(13,1001,11)$ |
| 4 | $(13,13,2310)$ |
| 5 | $(13,154,231)$ |

Three addresses are minimal for a schedule returning one fixed initial reference ray with all six phases. An entangled reference gives only $\pm1$. A product reference attaining a primitive sixth phase uses body-diagonal eigenrays whose positive eigenangle generators have the same nonzero coset modulo the coordinate subgroup. If their powers are $x,y$ modulo six, the strict coset constraint is $x+y=0\bmod3$ and the relative phase is $e^{i(x-y)\pi/3}$. To get phase $-1$, this forces $(x,y)=(3,0)$ or $(0,3)$, both the signed action $-I$. Two literal trigrams cannot multiply to $-1$ on either side, since the second factor would have scalar part $-1/2$. This proves the lower bound.

The angular offset can be drawn from one root cell of length $a=2\pi/N$, since $e^{-i\alpha}Q_N(\theta+\alpha)$ is periodic with that period. In this cell the midpoint bias of the normalized complex estimator is at most $(a+2\sin(a/2))/(2M\mu_N)$. Alternatively, for $N\ge3$ use only the $X$ analyzer with offsets $u+ka$, where $u$ is uniform in one cell and $k$ is uniform on all root indices. The first harmonic of $\operatorname{Re}Q_N$ has coefficient $\mu_N/2$, because averaging $\exp(-2ika)$ gives zero. Then $2s\cos\alpha/\mu_N$ alone is unbiased for $\cos\theta$. For the real two-root grid the gain is $\mu_2$ and the factor is $s\cos\alpha/\mu_2$.

### Reference drift in the Landau readout

`MODEL / ARGUED` Allow the actual whole-period operation of program $a$ at mark $\gamma$ to be $e^{i\gamma C_a}E_a(\gamma)$ on the same return register, with $E_a$ unitary. Use the actual adjoint for the reverse exposure and set $C_+-C_-=D/2$. With $W_\gamma=E_+(\gamma)^\dagger E_-(\gamma)$, the two sign branches on the common reference $R$ give $e^{\mp i\gamma D/2}W_\gamma^{\pm1}R$. The balanced-path complex interference term is $e^{-i\gamma D}m_\gamma$, where $m_\gamma=\langle R,W_\gamma^2 R\rangle$. The finite-grid offset correction still returns this product if its offset acts only on the scalar phase and leaves $W_\gamma$ independent of the offset.

Suppose $\|(W_\gamma-I)R\|\le\varepsilon_T$ for all marks up to height $T$. Under the spectral law of $W_\gamma$ on $R$, write its eigenvalue as $e^{iu}$. Then $1-\operatorname{Re}m_\gamma=2\mathbb E\sin^2u\le2\varepsilon_T^2$ and $|\operatorname{Im}m_\gamma|\le2\varepsilon_T$. With RH as input and fixed $D>0$, the phases $\gamma D$ are equidistributed in the circle as $T\to\infty$. At each nonzero Fourier index the fixed-base [Landau sum](appendix-c.md) is $O(T)$, while $N(T)/T\to\infty$. For residuals that can depend on the mark and the cutoff, as $\varepsilon_T\to0$ the worst bias of the real Landau readout normalized by $1/T$ is
$$
\left(\frac4\pi+o(1)\right)\frac{N(T)}T\varepsilon_T.
$$
The imaginary term is multiplied by $\sin(\gamma D)$, whose absolute mean tends to $2/\pi$. The real term is of second order. To attain the leading constant, put $u=2\arcsin(\varepsilon_T/2)$ and choose scalar $W_\gamma=e^{iu\operatorname{sgn}(\sin(\gamma D))}I$, using either sign at a zero of the sine.

If $m_\gamma$ is real for each mark, put $q=2\varepsilon_T^2-\varepsilon_T^4/2$ for $0\le\varepsilon_T\le\sqrt2$. For $X=|e^{iu}-1|^2$ the real moment deficit satisfies $1-m_\gamma=\mathbb E(2X-X^2/2)\le q$ by concavity. The finite-height worst bias is $q/T$ times the larger of the positive and negative cosine sums. It is attained using two dimensions, $R=(1,1)/\sqrt2$ and $W_\gamma=\operatorname{diag}(e^{iu},e^{-iu})$ on the selected cosine sign, with identity elsewhere. Each one-sided cosine mean tends to $1/\pi$. The sharp bias is therefore $(2/\pi+o(1))(N(T)/T)\varepsilon_T^2$. Uniform preservation of the arithmetic limit in the two models requires $\varepsilon_T=o(1/\log T)$ and $\varepsilon_T=o(1/\sqrt{\log T})$, respectively.

The branch return error is $\|(W_\gamma-I)R\|$, while the interference uses the second moment. For example, $W_\gamma=Z$ on $R=|+\rangle$ gives ideal interference and sends the reference to $|-\rangle$ on both signs. At a different mark with $W=I$ the reference is $|+\rangle$. The reference then distinguishes those marks. An additional equal-duration stationary branch can test the return error directly. With the known scalar phase compensated, its $X$ comparison with the plus branch has minus probability $\|(W_\gamma-I)R\|^2/4$. It requires a coherent stationary branch that returns the same actual reference.

If the complex interference is ideal at every mark $j$, then $W_j^2R=R$ and both branches return $S_j=W_jR$ with $\langle R,S_j\rangle$ real. Conversely every such unit $S_j$ can be obtained by the reflection $I-2P_{R-S_j}$ when $S_j\ne R$, or the identity when $S_j=R$. After discarding the reference, the mark channel multiplies entry $(i,j)$ by $\langle S_j,S_i\rangle$ relative to the ideal scalar channel.

For a finite catalogue, assume $\|S_j-R\|\le\varepsilon\le\sqrt2$ and put $c=1-\varepsilon^2/2$. The largest half diamond distance of the mark channel from its ideal value is $1-c^2$. To see this, compress any pure input, including an auxiliary system, to its orthogonal label components with weights $p_j$. The ideal-minus-actual difference is the difference of a rank-one state and a positive operator, with trace zero. Its half trace norm equals its largest eigenvalue. A unit variational vector with components $v_j$ gives $q_j=\sqrt{p_j}\overline{v_j}$ and $\sum_j|q_j|\le1$. Its quadratic form is $|\sum q_j|^2-\|\sum q_j S_j\|^2$. With $t=|\sum q_j|$, projection onto $R$ gives $\|\sum q_j S_j\|\ge (((1+c)t-(1-c))/2)_+$, since $\langle R,S_j\rangle\in[c,1]$. The resulting upper bound increases on $0\le t\le1$ to $1-c^2$. Two marks with $S_\pm=cR\pm\sqrt{1-c^2}u$, $u$ a unit vector orthogonal to $R$, attain the bound on the balanced input. This needs two reference dimensions and two marks.

For a strict native example take the auxiliary quaternion reference $1$ and idle word $(13,2310)$. The active words $(11,5)$, $(13,715)$ and $(13,2)$ are involutions with outputs $-i$, $i$ and $-j$. Concatenate the idle and active words in either order. The four consecutive overlaps are $1/2$ in both orders for all three choices. The two signs therefore have identical duration and reference output at each mark. Choosing the words with outputs $-i$ and $-j$ gives orthogonal reference records across marks. Using $-i$ and $i$ attains the half diamond bound at $\varepsilon=\sqrt2$. The native exposures act on the auxiliary reference register alongside the matched arc transport.

Two addresses are minimal for a nontrivial hidden residual given directly by a literal word. For a single address both rotors cube to $-1$, so the bilateral action $M$ satisfies $M^3=I$. Then $M^2R=R$ forces $MR=R$.
