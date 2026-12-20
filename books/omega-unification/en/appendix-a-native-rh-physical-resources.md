# Physical length resources and spectral native clocks

## Actual arclength divergence and the sharp intrinsic transfer coefficient of the short RH native trajectory

`ARGUED / CERT` Use the complete corrected RH kernel $K$, mass $M=K(0)>0$, and $U=M-K$ from the preceding common-randomness realization. Fix a short span $H>0$ on which $U'>0$, $K''>0$, and $U(H)/M<1/2$. In particular $K''(x)=1/(2x)+O(1)$ and $U'(x)=(1/2)\log(1/x)+O(1)$ as $x\downarrow0$. Each original operation is an acute native gate with its prescribed inverse-Gauss minor arc lying entirely in the strict regular belt. Its cost is the actual metric length of that arc. A native sample trajectory has finitely many such operations on $[0,H]$, with several operations allowed at a station jump, and all its states lie in a single original native orbit.

### A uniform gate-to-deficit inequality on the full strict belt

For one operation write $p\in(0,1)$ for its signed normal overlap, $\phi=\arccos p$, and use unit-speed normal-angle parameter $t\in[0,\phi]$. Let $h(t)$ be the scalar coordinate of the normal, $J=h'$, $r=1-h^2>1/2$, and $P=h^2+J^2\in[0,1]$. The meridional component of the normal unit tangent is $J/\sqrt r$. The inverse-Gauss differential has meridional scale $1/\sqrt2$ and angular scale $\rho(r)=1/\sqrt2-1/(2\sqrt r)$. Consequently the physical speed is

$$V^2=\frac{J^2}{2r}+\rho(r)^2\left(1-\frac{J^2}{r}\right)=\rho(r)^2+J^2g(r)^2,\qquad g(r)^2=\frac{\sqrt r/\sqrt2-1/4}{r^2}.$$

The middle expression is also $J^2/(2r)+(1-P)\rho(r)^2/r$. Thus $V\ge |J|/\sqrt2$. The normal arc is a unit great-circle segment, so $h(t)=A\cos(t-\theta)$ for some $A=\sqrt P\in[0,1]$ and phase $\theta$. The integral of $|\sin|$ over any interval of length $\phi\in(0,\pi/2)$ is at least $2(1-\cos(\phi/2))$. To see this, use periodicity and reflection to place the interval midpoint at distance $b\in[0,\pi/2]$ from the nearest zero, with half-length $c=\phi/2$. The integral is $2-2\cos b\cos c$ for $b\le c$ and $2\sin b\sin c$ for $b\ge c$. Both are increasing in their respective ranges. It follows that

$$\frac{L}{1-p}\ge\frac{A}{2\sqrt2\cos^2(\phi/4)}\ge\frac{A}{2\sqrt2}.$$

When $A\ge1/2$ this gives the explicit analytic constant $1/(4\sqrt2)$. For $A\le1/2$, $\rho(r)\ge\rho(3/4)$ and $\phi/(1-\cos\phi)\ge\pi/2$. The latter ratio decreases on $(0,\pi/2]$ since $\phi\sin\phi-1+\cos\phi$ has derivative $\phi\cos\phi\ge0$ and vanishes at zero. Hence $L/(1-p)\ge(\pi/2)\rho(3/4)>1/(4\sqrt2)$, proving the same constant on the entire belt. The final strict inequality also follows directly from $\pi>3$ and $\sqrt{2/3}<5/6$.

A stronger uniform constant is $c_{\rm gate}=23/100$. For $P\ge1/2$, the amplitude inequality already gives $L/(1-p)\ge1/4$. For $y=P\in[0,1/2]$, $\rho(r)\ge\rho(1-y)$ and $g(r)^2\ge g(1)^2=1/\sqrt2-1/4$. Indeed $\rho'(r)>0$ and $(g^2)'(r)=(1/2-3\sqrt r/(2\sqrt2))/r^3<0$ on the belt. The integral triangle inequality for the two nonnegative components of the physical speed yields

$$\left(\frac{L}{1-p}\right)^2\ge \left(\frac{\pi}{2}\rho(1-y)\right)^2+\frac{g(1)^2y}{4}\ge\frac94\rho(1-y)^2+\frac{g(1)^2y}{4}.$$

The first term in the final expression decreases with $y$, and the second increases. For every $i=0,\ldots,127$ the exact rational cell $[i/256,(i+1)/256]$ therefore has lower bound

$$\frac94\rho\!\left(1-\frac{i+1}{256}\right)^2+\frac{g(1)^2i}{1024}>\left(\frac{23}{100}\right)^2.$$

The 144-bit outward interval replay `rh-native-physical-length-divergence-independent/verify.py` checks all 128 inequalities. Its least lower enclosure exceeds $0.0532139255$, whereas the target is $0.0529$. This yields $L\ge c_{\rm gate}(1-p)$ uniformly over all strictly regular acute prescribed arcs, with no uniform margin from the belt boundary.

### A positive intrinsic native transfer ratio

The 64 original gates act by $q\mapsto lq\bar r$, where each factor is one of the eight positive-scalar Hurwitz half-units. Products remain among the 24 Hurwitz units. Simultaneous negation of both factors preserves the operator, so the bilateral action has at most $24^2/2=288$ distinct operators and every orbit has at most 288 states. The exact replay verifies the group closure, all 288 distinct operators, the 64 original operators, and closure of the original letters under inversion.

A strictly admissible native word with distinct endpoints can have each section between repeated states deleted. The next original operation acts on the identical normal state and retains its prescribed regular arc. Repeating this deletion leaves at most $287$ operations, and the shortened total length is at most the original length. Write $q_i$ for the shortened sequence, $p_i=\langle q_{i-1},q_i\rangle$, $L_i$ for its costs and $m\le287$ for its number of operations. Cauchy-Schwarz in the real quaternion carrier gives

$$1-\langle q_0,q_m\rangle=\frac12\left\|\sum_{i=1}^m(q_i-q_{i-1})\right\|^2\le m\sum_{i=1}^m(1-p_i)\le\frac{287}{c_{\rm gate}}\sum_{i=1}^m L_i.$$

The coincident-endpoint case has zero deficit. Define the intrinsic transfer constant over all such finite original words with distinct endpoints by

$$C_*:=\inf_W\frac{L(W)}{D(W)},\qquad D(W)=1-\langle q_{\rm start},q_{\rm end}\rangle\in(0,2].$$

The result above gives $C_*\ge c_{\rm gate}/287>0$. A scalar-zero one-letter transfer with deficit $D\in(0,1)$ from the preceding carrier has length $(1/\sqrt2-1/2)\arccos(1-D)$. Taking $D\uparrow1$ gives $C_*\le(1/\sqrt2-1/2)\pi/2$. Inverting a word reverses the order and conjugates both half-unit factors of every letter. Each reverse letter remains original, each prescribed minor arc is traversed backwards, and its cost and admissibility are preserved. Thus any word between distinct endpoints provides two bidirectionally accessible labels, including endpoint deficits above one when internal operations are acute.

### Infinite exact mean length and sharp approximation asymptotics

Let $\mathcal L_H(\delta)$ be the infimum of expected actual length among measurable common-randomness native sample laws with uniform signed Gram error at most $\delta$ from $K(t-s)/M$ on $[0,H]^2$. Use right-continuous states, assigning all operations at a time to the half-open interval ending at that time. The word inequality applies independently to every interval. For an equal $n$-partition, summing costs and taking expectations gives

$$\mathcal L_H(\delta)\ge C_* n\left[\frac{U(H/n)}M-\delta\right],\qquad n\ge1.$$

At $\delta=0$, $nU(H/n)/M=(H/(2M))\log n+O_H(1)$ is unbounded. Every exact law of this type therefore has infinite expected actual length, despite finite actual length on each sample. At positive small error take $n=\lfloor H/(2M\delta)\rfloor$. Then $n\delta=O_H(1)$ and the cusp gives $\liminf_{\delta\downarrow0}\mathcal L_H(\delta)/\log(1/\delta)\ge C_*H/(2M)$.

For the upper bound, fix $\epsilon>0$ and choose one admissible word with deficit $D_*>0$, total cost $L_*$ and ratio $C_W=L_*/D_*<C_*+\epsilon$. Also choose a scalar-zero single-letter two-label carrier of acute deficit $D_0\in(2U(H)/M,1)$ and cost ratio $C_0$. Use the latter as the reference probability law. For each grid width $a\in(0,H]$ use a uniform shift and an independent sequence of fair binary labels indexed by $\mathbb Z$. Each change executes the chosen transfer word or its inverse. Use the word carrier at widths $0<a\le a_0$ and the scalar-zero carrier at $a>a_0$ and at the atom at $H$, where $a_0\in(0,H)$. The conditional expected endpoint deficit for stations at distance $x$ is $D(a)\min(x/a,1)/2$. Here $D(a)$ denotes the chosen carrier deficit.

The width density is $2aK''(a)/(M D(a))$ on $(0,H)$ and the atom has mass $2HU'(H)/(M D_0)$. With the scalar-zero carrier alone the total mass is $2U(H)/(MD_0)<1$. Substituting the word carrier on $(0,a_0]$ changes this mass by

$$\frac2M\left(\frac1{D_*}-\frac1{D_0}\right)\int_0^{a_0}aK''(a)\,da.$$

This tends to zero as $a_0\downarrow0$ since $aK''(a)=1/2+O(a)$. Choose $a_0$ sufficiently small that the total mass is at most one. Assign the remaining mass to a constant trajectory. The exact Gram identity follows from the conditional deficit and $U(x)=xU'(H)+\int_0^H\min(x,a)K''(a)\,da$. Every sample remains in its chosen single native orbit, including intermediate word states. Uniform shift and the independent two-sided label sequence make each component stationary on the real station-label line, which also holds for the mixture.

For a cutoff $0<\eta<a_0$ move widths smaller than $\eta$ to the constant branch. The resulting uniform error is exactly $\delta(\eta)=M^{-1}\int_0^\eta aK''(a)\,da=(U(\eta)-\eta U'(\eta))/M\sim\eta/(2M)$. Its strictly increasing continuity follows from $K''>0$. At fixed width $a$ the expected number of label changes in $(0,H]$ is $H/(2a)$, and each change costs its chosen word length regardless of direction. The truncated law has expected actual length

$$\frac HM\left[C_W\int_\eta^{a_0}K''(a)\,da+C_0\int_{a_0}^H K''(a)\,da+C_0 U'(H)\right].$$

For the fixed choice of word and $a_0$ this is $HC_W\log(1/\eta)/(2M)+O_{H,W,a_0}(1)$. Since $\eta\sim2M\delta$, taking the small-error upper limit and then $\epsilon\downarrow0$ gives the sharp coefficient

$$\boxed{\displaystyle\lim_{\delta\downarrow0}\frac{\mathcal L_H(\delta)}{\log(1/\delta)}=\frac{H}{2M}C_*}.$$

The same coefficient holds under global stationarity because the upper construction is stationary and the lower bound applies to every law. In that class a finite expected cost defines a translation-invariant locally finite expected measure of station operations. Hence the expected cost of an interval of length $x$ is $x/H$ times the expected cost of $[0,H]$. The single-interval word bound gives $\mathcal L_{H,\mathrm{stat}}(\delta)\ge C_*H[U(x)/M-\delta]/x$ for all $0<x\le H$. At the unique small $\eta$ with $\delta(\eta)=\delta$, this yields the exact lower bound $C_*HU'(\eta)/M$. Infinite expected cost already satisfies it. No minimizing word or positive lower bound on the endpoint deficit of minimizing sequences is required because each fixed near-optimal word uses its own small but positive width cutoff $a_0$.

The preceding construction also extends to the three-label span $U(H)/M<2/3$. Use the scalar-zero three-label background with squared amplitude $\lambda_0\in(U(H)/M,2/3)$, distinct-label deficit $D_0=3\lambda_0/2$, and disagreement probability $2/3$. Its width density $aK''(a)/(M\lambda_0)$ and atom have total mass $U(H)/(M\lambda_0)<1$. Replace only widths in $(0,a_0]$ by the two-label word carrier as above. The probability mass change still tends to zero, and the expected cost at each width after weighting by its density is again proportional to cost divided by actual endpoint deficit. All conclusions above follow with the same $C_*$. Finally, a fixed upper bound on physical traversal speed gives the corresponding lower bound on elapsed physical time by dividing length by that speed. Station coordinates throughout are logarithmic labels, and the actual length of each operation is retained separately.

### Continuous native traversal with a physical speed limit

Suppose instead that the station coordinate itself is elapsed physical time and each trajectory traverses its prescribed acute inverse-Gauss arcs continuously, with finitely many operations on every compact time interval. Observations may occur inside an operation. An observation interval contains either part of one arc, or at most two partial acute arcs at its boundaries together with a word of complete original gates between them. Delete repeated vertex states from the complete word, retaining both partial arcs. The resulting connecting path has at most $287+2=289$ acute arc segments and no greater actual length than the observed interval. The uniform single-arc inequality applies to every partial arc because it is itself a shorter unit-normal great-circle segment in the same strict belt. Applying the preceding chord Cauchy-Schwarz argument to the shortened path gives

$$1-\langle q(s),q(t)\rangle\le\frac{289}{c_{\rm gate}}L_{[s,t]}.$$

If actual traversal speed is bounded by $v_{\max}$ along every sample, then $L_{[s,t]}\le v_{\max}(t-s)$. For a uniform signed Gram error $\delta$ this implies

$$v_{\max}\ge\frac{c_{\rm gate}}{289}\frac{U(x)/M-\delta}{x},\qquad 0<x\le H.$$

At $\delta=0$, the cusp gives an unbounded right side as $x\downarrow0$, excluding a finite speed limit for the exact Gram. At a sufficiently small positive $\delta$, choose $x=\eta$ with $\delta(\eta)=\delta$. Then

$$v_{\max}\ge\frac{c_{\rm gate}}{289M}U'(\eta)=\frac{c_{\rm gate}}{578M}\log(1/\delta)+O(1).$$

Here the observation time is physical elapsed time and partial arcs are observable. The instantaneous original-word grid construction above assigns physical length to transitions at logarithmic station labels and makes no such speed contract.

## Expected actual arc length for a random native spectral trajectory

`ARGUED` Use the complete corrected RH kernel $K$, its mass $M=K(0)>0$ and $U=M-K$. Fix a sufficiently short horizon $H$ on which $U'>0$ and $K''>0$. At any station-time jump allow finitely many consecutive acute original native gates. Each carries the actual length of its prescribed minor inverse-Gauss arc. The total actual length on a sample is the sum of these individual lengths, including the intermediate arcs within a jump. The common-randomness probability law may correlate every gate.

### Strict scalar-zero transfers

Let $\rho_0=1/\sqrt2-1/2$. For a scalar-zero normal arc of angle $\theta$, the actual length is exactly $\rho_0\theta$. Define $R_{\mathrm w}$ as the supremum of the endpoint signed deficit $D=1-A\cdot C$ divided by the total actual length $L$ of a nonconstant finite acute native word, all of whose intermediate normals have scalar coordinate zero.

For a word with endpoint angle $\Theta=\arccos(A\cdot C)\in[0,\pi]$, the ordinary spherical triangle inequality gives $L\ge\rho_0\Theta$. Consequently
$$
R_{\mathrm w}\le \frac{1-\cos\theta_*}{\rho_0\theta_*},
\qquad \tan(\theta_*/2)=\theta_*,\quad \pi/2<\theta_*<\pi.
$$
The derivative of $(1-\cos\theta)/\theta$ has the sign of $\theta-\tan(\theta/2)$ in $(0,\pi)$. The function $\tan(\theta/2)-\theta$ is strictly convex there, has right derivative $-1/2$ at zero and diverges to infinity at $\pi$, proving the unique positive interior maximizer.

The following exact original two-letter word yields a nearly matching lower bound:
$$
A=(-3j+4k)/5,\qquad B=(-3i-4j)/5,\qquad C=(-3i-4k)/5,
$$
$$
462(A)=B,\qquad770(B)=C .
$$
Their consecutive overlaps are $12/25,9/25$ and the endpoint overlap is $-16/25$. Each edge is strictly acute and scalar-zero throughout. The addresses are in the original squarefree dictionary with positive signs encoded by prime presence. Their inverses are the complementary addresses $30030/770$ and $30030/462$, so the reverse transfer has the same length. Exact quaternion arithmetic verifies both forward and reverse relations. Thus
$$
\frac{41/25}{\rho_0[\arccos(12/25)+\arccos(9/25)]}
\le R_{\mathrm w}\le
\frac{1-\cos\theta_*}{\rho_0\theta_*}.
$$
Numerically these bounds are approximately $3.48428$ and $3.49873$, respectively. Determining whether a native word attains the angular upper bound requires an additional finite-orbit optimization.

If only a single strictly acute letter is allowed per transfer, the supremum instead has the exact value $2/(\pi\rho_0)$. Indeed $(1-\cos\theta)/\theta$ is increasing on $(0,\pi/2]$. In the scalar-zero cyclic three-label carrier, the single-letter overlap $1-3\lambda/2$ can decrease arbitrarily close to zero while remaining positive, which proves sharpness.

### Exact stationary length resource in terms of the transfer efficiency

For a uniform Gram tolerance $\delta\ge0$ on $[0,H]^2$, put
$$
B_H(\delta)=\sup_{0<x\le H}\frac{(U(x)/M-\delta)_+}{x}.
$$
Consider stationary scalar-zero native jump trajectories whose expected actual length on $[0,H]$ is finite. Stationary means the marked process on the real line, with the same law after every time translation. The expected length measure of any interval of size $x$ is $x/H$ times the expected total on span $H$. This follows by additivity of the measure and stationarity. For each interval its constituent native word connects the two endpoint states, and its length is at least their deficit divided by $R_{\mathrm w}$. Taking expectations and using the Gram tolerance gives the lower bound
$$
\mathbb E L_H\ge \frac{H}{R_{\mathrm w}} B_H(\delta).
$$

This bound is the exact infimum for sufficiently short $H$. To prove sharpness, choose a sequence of bidirectional native transfers with efficiencies tending to $R_{\mathrm w}$. Their deficits $D$ can be bounded below by a fixed positive constant. Indeed for every transfer
$$
\rho_0 D/L\le D/\arccos(1-D)\le\sqrt{D/2},
$$
which tends to zero with $D$. Since the witnessed efficiency is positive, near-maximizers stay away from $D=0$. Take $H$ small enough that $D/2\ge U(H)/M$ for such a maximizing sequence.

Use two labels corresponding to the endpoints of a chosen transfer, with independent fair labels on the randomly shifted grid of width $a$. Every label change executes the word or its inverse. Conditional expected deficit at lag $x$ is $\lambda\min(x/a,1)$, where $\lambda=D/2$, and conditional expected total length over span $H$ is $HL/(2a)$. Let
$$
\delta(\eta)=\frac{U(\eta)-\eta U'(\eta)}M=\frac1M\int_0^\eta aK''(a)\,da .
$$
For $0<\delta<\delta(H)$ choose the unique $\eta\in(0,H)$ with $\delta(\eta)=\delta$. Give widths $a\in[\eta,H)$ density $aK''(a)/(M\lambda)$, put the atom $HU'(H)/(M\lambda)$ at $H$, and use constant paths for the remaining probability. The mass is at most one since $\lambda\ge U(H)/M$. The expected Gram error is exactly bounded by $\delta$, and integration gives
$$
\mathbb E L_H=\frac{HL}{MD}U'(\eta).
$$
The ratio in $B_H$ has derivative $(\delta-\delta(x))/x^2$ before taking its positive part, so its maximum here is $U'(\eta)/M$. Passing to the maximizing efficiencies establishes
$$
\inf\mathbb E L_H=\frac{H}{R_{\mathrm w}}B_H(\delta)
=\frac{HU'(\eta)}{MR_{\mathrm w}}\qquad (0<\delta<\delta(H)).
$$
For $\delta(H)\le\delta<U(H)/M$, use only the width-$H$ atom of mass $(U(H)/M-\delta)/\lambda$, with a constant path otherwise. The Gram residual increases from zero to $\delta$ because $U'(x)\ge U'(H)$, and the same calculation gives the infimum $(U(H)/M-\delta)/R_{\mathrm w}$. For $\delta\ge U(H)/M$ the constant path suffices. At $\delta=0$ the exact identity requires infinite expected actual length since $U(x)/x\to\infty$.

The small-tolerance asymptotic follows from $\eta=2M\delta+O(\delta^2)$ and the derivative cusp:
$$
\inf\mathbb E L_H=
\frac{H}{2MR_{\mathrm w}}
\left[\log\frac1{2M\delta}-1-2c_0\right]+O_H(\delta),
$$
where $c_0$ is the linear coefficient of $K$. The uniform angular bound and the explicit word give a narrow fully specified bracket for this logarithmic coefficient. Within the two-label independent-grid construction restricted to single-letter transfers, the sharp achievable resource is obtained by replacing $R_{\mathrm w}$ by $2/(\pi\rho_0)$. Correlated sequences of multiple jumps require the interval-level word efficiency in the universal lower bound.

### Full regular belt

A uniform finite upper bound for the deficit efficiency still holds if the scalar coordinate can vary throughout the strict regular belt. Write $\theta\in(0,\pi/2)$ for an acute arc's normal angle, $h(t)$ for its scalar height along the arc, $r=1-h^2$, $P=h^2+(h')^2$, and $f(r)=(\sqrt{r/2}-1/2)/r$. The actual speed is
$$
V^2=\frac{(h')^2}{2r}+f(r)^2(1-P)
=\frac{(h')^2}{2r}+f(r)^2(r-(h')^2).
$$
Here $1/2<r\le1$, $P\le1$, and $h''=-h$. In particular
$$
V\ge |h'|/\sqrt2,\qquad V\ge f(r)\sqrt r=1/\sqrt2-1/(2\sqrt r),
$$
the second inequality following because the coefficient $1/(2r)-f(r)^2$ of $(h')^2$ is nonnegative.

If $\max|h|\le1/2$, the second bound gives $L\ge(1/\sqrt2-1/\sqrt3)\theta\ge(1-\cos\theta)/(8\sqrt2)$. If $\max|h|>1/2$ and $\min|h|<1/4$, the first gives $L\ge1/(4\sqrt2)$. In the remaining case $h$ has constant sign and $|h|''\le-1/4$. The midpoint concavity estimate yields
$$
2|h(\theta/2)|-|h(0)|-|h(\theta)|\ge\theta^2/16 .
$$
The total variation of the height is at least this quantity, so $L\ge\theta^2/(16\sqrt2)\ge(1-\cos\theta)/(8\sqrt2)$. Thus every regular acute original arc satisfies the common bound
$$
L\ge\frac{1-\cos\theta}{8\sqrt2}.
$$

The bilateral Hurwitz group has 288 distinct signed linear maps, as verified by exact rational enumeration. Therefore every native orbit has at most 288 different states. A finite word can have all repeated-vertex loops removed without changing its endpoints or increasing length, leaving at most 287 edges with their original acute regularity. The Euclidean triangle inequality and the square-sum bound give the macro endpoint deficit $D\le287\sum D_{\mathrm{edge}}$. Applying the individual arc bound produces
$$
R_{\mathrm{belt}}\le 287\cdot8\sqrt2,
$$
where $R_{\mathrm{belt}}$ is the full-belt transfer supremum. This gives strict resource positivity and infinite expected total actual length for every exact stationary native law in the full regular belt. At tolerance $\delta$, the stationary expected-length infimum is bounded below by $HB_H(\delta)/(287\cdot8\sqrt2)$ and above by the scalar-zero infimum proved above. The argument does not determine the sharp full-belt efficiency.

### Finite speed

In an execution attaching actual lengths to log-time station jumps, operating at speed at most $v_{\max}$ requires physical duration at least $L_H/v_{\max}$ on each sample. The expected duration bounds follow directly. If instead the scalar-zero trajectory is a continuous physical path read at the same parameter times as the kernel, bounded speed $V_{\max}$ in this parameter gives
$$
D(x)\le 1-\cos(\min(\pi,V_{\max}x/\rho_0))
\le\frac{V_{\max}^2x^2}{2\rho_0^2}.
$$
Hence a uniform Gram tolerance $\delta$ implies
$$
V_{\max}\ge \rho_0\sup_{0<x\le H}
\frac{\sqrt{2(U(x)/M-\delta)_+}}x .
$$
An exact realization in that continuous waist model is impossible at bounded speed because of the logarithmic cusp. For small positive tolerances, take $x=4M\delta/\log(1/\delta)$. Then $U(x)/M=(2+o(1))\delta$, giving
$$
V_{\max}\ge (1+o(1))\frac{\rho_0\log(1/\delta)}{2\sqrt2\,M\sqrt\delta}.
$$
This bound refers to paths continuously read in the same time parameter.

## The sharp actual length of one acute inverse-Gauss arc

`ARGUED / CERT` For a strictly regular acute minor normal arc of angle φ let L denote actual inverse-Gauss arclength and D=1−cos φ its signed normal overlap deficit. The scalar height has the form h(t)=√P cos(t−τ) with P=h²+(h')². In the regular belt r=1−h²>1/2, put

  G(r)=(√r/√2−1/4)/r²,    V²=1/2−(1−P)G(r).

With φ=2a, the sharp fixed-angle minimum of L is

  L_min(2a)=min_(0≤P≤1/2) 2∫₀^a √[1/2−(1−P)G(1−P cos² t)] dt.

Indeed, G decreases, so at fixed P≤1/2 the speed is smallest near a scalar-height peak and the centered interval minimizes the integral. For P>1/2, a regular arc must lie inside one connected allowed phase interval. At angle x from its initial point the two belt boundaries give |h(x)|≤cos(min(x,2a−x))/√2. At equal r the speed increases with P, so integrating this bound gives a strictly higher length than the centered limiting P=1/2 profile. Each fixed-angle minimum occurs at an interior amplitude.

The sharp constant over all strictly regular acute arcs is L≥C_arc D, where

  C_arc=2∫₀^(π/4) √[1/2−(1−P_*)G(1−P_* cos² t)] dt,

and P_* is the unique stationary point of the right side as a function of amplitude on [0,27/200]. Outward interval certificates give 0.0448<P_*<0.0452 and

  0.32517110336445<C_arc<0.32517279557694.

The reduction to the right-angle limit follows from strict decrease of the centered quotient in a for P≤27/200, a direct small-angle bound, and an interval cover excluding the remaining amplitudes. The endpoint amplitude objective is strictly convex on [0,27/200]. Acute arcs attain arbitrarily close quotients as a→π/4 from below.

Native words and expected actual length

Unrestricted chains have endpoint cost ratio infimum zero. Fine acute chords approximate regular constant-height latitudes whose actual length tends to zero at the belt boundary while their endpoint normal deficit stays positive. A native orbit has at most 288 states from the bilateral Hurwitz action. After deleting loops, at most 287 original gate arcs remain. Cauchy-Schwarz and the single-arc estimate give L(W)≥(C_arc/287)D(W).

A three-gate counterexample gives an upper bound on the sharp native constant C_native=inf_W L(W)/D(W). Start from the unit normalization of (-641,-713,167,-229) and use addresses 3, 30030, 130 in chronological order. The consecutive unnormalized states are (-646,-708,-162,-234), (-646,-234,-708,-162), and (-641,229,-713,-167). Exact quaternion multiplication and outward interval arclength bounds certify strict regularity and acuteness, and give

  C_arc/287 ≤ C_native < 0.1902270554.

The sharp native transfer ratio is therefore strictly smaller than the single-arc constant. In the corrected RH trajectory model of short span H and spectral mass M, the minimum expected actual arclength at uniform signed Gram error δ is asymptotic to [H C_native/(2M)] log(1/δ). The exact determination of C_native remains open.

The same three original letters starting at the unit normalization of $(-66303,-66741,24844,-23073)$ yield the stronger certified upper bound $C_{\rm native}<879/5000=0.1758$. The common endpoint deficit is greater than $3/4$. The replay `native-word-three-gate-length-upper.py` computes the consecutive rational states exactly and checks strict regularity and an outward upper integral on all three arcs. The total length divided by the endpoint deficit is certified below $0.175749$.

The original letters $30030,165,462$ starting from the unit normalization of $(668379,361536,292208,580668)$ give a tighter certified bound $C_{\rm native}<0.164331$. Their signed endpoint deficit exceeds $0.68519$. The exact replay `native-word-three-gate-length-improved.py` verifies the rational quaternion states, strict regularity on every integration box and the upper length quotient.

The word $462,70,30030$ from the unit normalization of $(6819543,-2639900,-3785200,5674243)$ improves the certified global upper bound to $C_{\rm native}<0.1549$. The signed endpoint deficit exceeds $0.6439$. The exact replay `native-word-three-gate-length-1549.py` gives a ratio enclosure with upper bound $0.154842$.

## Small-deficit native words and exact stationary actual arclength

`ARGUED / CERT` Let W be a word in the original 64 bilateral Hurwitz gates, executed on unit quaternion normals along strictly regular acute minor inverse-Gauss arcs. Write L(W) for total actual arclength and D(W)=1−⟨q_start,q_end⟩ for the signed endpoint overlap deficit. Then

  lim_(d↓0) inf_{0<D(W)≤d} L(W)/D(W)=1/(2√2).

The original gate 10010 approaches this constant. In particular, with C_native=inf_{D(W)>0} L(W)/D(W), some d₀>0 bounds the deficit of every sufficiently near-minimizing transfer from below. This follows from the certified three-letter transfer 3, 30030, 130 with quotient less than 0.1902270554 and from 0.1902270554<1/(2√2).

Consider a sequence of words whose endpoint deficits are ε²→0 and whose quotients stay bounded. Loop deletion weakly decreases cost and leaves at most 287 gates, since a bilateral Hurwitz orbit has at most 288 states. Pass to a subsequence with fixed letters and initial normal limit Q*. The uniform positive single-arc length/deficit bound implies that every edge chord is O(ε). All vertices converge to Q*, and every gate in the selected word fixes Q*. Write the initial normal as Q*(w+v) with v imaginary. A fixed gate (l,r) obeys l=Q*r(Q*)⁻¹ and hence acts on v by R=Ad(r), an order-three tetrahedral rotation. Let R_j be the cumulative rotations, with R₀ the identity. The linear map v↦((R_j−I)v)_j has kernel F, the common fixed subspace of the R_j. All its components are O(ε), so the projection v_perp onto F^⊥ is O(ε). After extraction v_perp/ε→y, and

  ||R_m y−y||²=2,
  2D_j/ε²→||R_j y−R_(j−1)y||²,

where D_j is the deficit of the j-th arc.

Let h(t) be the scalar height on an arc with normal angle parameter t and put r_h=1−h². Its actual speed satisfies

  V≥|h'|/√(2r_h),    V≥1/√2−1/(2√r_h).

If Q* were in the interior of the regular belt, the second bound would imply a positive multiple of the endpoint normal chord length as a lower bound for total actual length. Bounded quotient forces |Re Q*|=1/√2. The first speed bound makes the difference between consecutive scalar heights O(ε²). Since the scalar height of the j-th vertex is (Re Q*)w−(Im Q*)·R_jv, all limiting tangent vertices R_jy lie on one level plane (Im Q*)·z=k′.

The fixing letters impose a restriction on this plane. Write n=Im Q*/||Im Q*||. The rotation Ad(Q*) is a signed quarter-turn about n. It sends the imaginary directions of the right rotors of the fixing letters to the imaginary directions of their left rotors. Both sets consist of signed cube diagonals. If two nonparallel right directions occur, their signed dot product is ±1/3. The 24 proper signed coordinate permutations act freely on either set of 24 ordered pairs with that dot product. The group therefore acts transitively on each set. A proper rotation is determined by its action on two nonparallel vectors, so Ad(Q*) is a proper signed coordinate permutation. For a signed permutation, trace 1 forces the underlying permutation to be a transposition whose unused coordinate is fixed with positive sign. The quarter-turn axis is therefore a coordinate axis. When the right directions have a common unoriented axis, their rotations generate a group of order three. Its distinct tangent orbit points are equidistant, and the sum of squared edge chords dominates the squared endpoint chord.

In the coordinate-axis case write the plane as z₁=k. The tetrahedral rotations are even sign changes followed by cyclic permutations. Each letter changes the cumulative cyclic permutation label. The available labels are exactly the cyclic permutations that bring an input coordinate of absolute value |k| to the first slot. One label permits only a constant path. With three labels, either y=0 or all absolute values agree and the level-plane orbit lies in a single antipodal pair centered at (k,0,0), because the sign of the first coordinate fixes the planar sign product. In either case the squared edge sum dominates the squared endpoint chord. With two labels, the points under each label form at most an antipodal pair centered at (k,0,0), and both pairs have the same radius. For k≠0 the planar sign product is fixed when both planar coordinates are nonzero, and a zero planar coordinate leaves at most two choices. For k=0 two coordinates of y vanish, giving at most two opposite points per label.

Every edge in the two-label case crosses between the two labelled antipodal pairs. In the complete bipartite graph on these pairs, the squared weights out of a vertex are c and d with c+d equal to the squared diameter. After deleting repeated labelled vertices, a same-pair antipodal path uses two edges and has squared-weight sum equal to the diameter squared. A cross-pair path either uses the direct edge or has three edges with total weight equal to the direct weight plus twice its complementary weight. Coinciding geometric vertices can retain their labels and zero weights. Thus

  Σ_j ||R_j y−R_(j−1)y||² ≥ ||R_m y−y||²=2.

All arcs of the sequence approach the same belt boundary, so r_h→1/2 and |h|→1/√2 uniformly. On each arc, g=|h| has g''=−g. Given a positive lower bound b for g and normal angle θ, midpoint concavity yields

  TV(h)≥2g(θ/2)−g(0)−g(θ)≥bθ²/4.

The radial speed bound and 1−cos θ≤θ²/2 then give L_j≥[1/(2√2)−o(1)]D_j uniformly over the fixed word. Summing and using the tangent chord inequality proves the lower limit.

For an approaching sequence let Q*=(1+i)/√2 and use the gate with r=(1+i+j+k)/2 and l=Q*r(Q*)⁻¹=(1+i−j+k)/2. The signs encode original address 10010. It maps Q*(√(1−ε²)+εj) to Q*(√(1−ε²)+εk). The two heights equal h₀=√(1−ε²)/√2, the overlap is 1−ε², and the squared crest is h₀²/(1−ε²/2)<1/2. Thus each sufficiently small ε>0 gives a strictly regular acute arc. Along it r_h=1/2+O(ε²), so the radial length contribution is (1+O(ε²))·2h₀[sec(θ/2)−1]. The angular speed contribution is O(ε²) because the transverse metric factor is 1/√2−1/(2√r_h). Its integral is O(ε³) since θ=O(ε). The actual length therefore has leading term θ²/(4√2), yielding the claimed limit after division by 1−cos θ.

Exact stationary cost in the entire regular belt

Let K be the corrected RH kernel, M=K(0), U=M−K, and take a short span H with U′>0 and K″>0 on (0,H]. Assume 2U(H)/M≤d₀, which holds for all sufficiently small H. For globally stationary native trajectories whose expected signed Gram kernel has uniform error at most δ on [0,H]², the infimum of expected actual arclength on this span is

  H C_native B_H(δ),    B_H(δ)=sup_(0<x≤H) (U(x)/M−δ)_+/x.

Here stationarity refers to the law of the marked trajectory on the real station-time line. Each interval's word costs at least C_native times its endpoint deficit. By stationarity and additivity, its expected length is x/H times the expectation on span H when the latter is finite. This proves the lower bound.

To approach it, use one near-minimizing transfer with deficit D≥d₀ and quotient L/D as close to C_native as desired. The reverse word uses complemented addresses, reverses each prescribed arc, and preserves length. On a uniformly shifted grid of width a, assign independent fair endpoint labels to the cells. Execute the word or its reverse on every changed label. At lag x, the expected deficit is λ min(x/a,1), where λ=D/2. The expected length on span H is HL/(2a).

Set δ(t)=[U(t)−tU′(t)]/M. For 0<δ<δ(H) take η∈(0,H) such that δ(η)=δ. Mix widths a∈[η,H) with density aK″(a)/(Mλ) and place mass HU′(H)/(Mλ) at H. Use a constant path for the remaining probability. The total nonconstant probability is at most U(H)/(Mλ)≤1 because λ≥d₀/2. The removed small widths give a nonnegative residual attaining δ at x≥η. The expected cost is HL U′(η)/(MD). Differentiating (U(x)/M−δ)/x gives (δ−δ(x))/x², so B_H(δ)=U′(η)/M. For δ(H)≤δ<U(H)/M, use a width-H atom of mass (U(H)/M−δ)/λ and constant paths otherwise. Its residual increases up to δ and yields B_H(δ)=(U(H)/M−δ)/H. For δ≥U(H)/M a constant path gives zero. Letting L/D tend to C_native proves the formula. At δ=0 the same mixture with all positive widths realizes the exact kernel, with locally finite paths on each sample. The logarithmic cusp U(x)/x→∞ forces infinite expected actual length.

The finite rotation facts and original address witness are checked by native-word-small-deficit-cost.py. The value of C_native at positive deficits remains an open variational problem.

### A lower bound from the signed Hurwitz overlap levels

For every strictly regular acute native word \(W\), the signed edge deficits \(D_j=1-\langle q_{j-1},q_j\rangle\) satisfy
\[
\sum_j D_j\ \ge\ \frac{1-\langle q_0,q_{\rm end}\rangle}{67}.
\]
Consequently \(C_{\rm native}\ge C_{\rm arc}/67>0.00485\). In the short-span stationary model above, the expected actual length is at least \(H C_{\rm arc} B_H(\delta)/67\).

Write each bilateral action as a real orthogonal matrix \(G\). The 288 actions give exactly 135 distinct symmetric parts \((G+G^\mathsf T)/2\). The zero form occurs, and the nonzero forms occur in opposite pairs. The replay verifies the count with integer columns for \(4G\). For any fixed \(q_0\) this gives at most 67 positive values of \(\langle q_0,Gq_0\rangle\), including \(1\). The distinct angular levels \(\arccos\langle q_0,Gq_0\rangle\) include \(0,\pi/2,\pi\), are symmetric about \(\pi/2\), and give at most 67 gaps on the first half.

Let \(\theta\) be the endpoint angular level. Every gap in \([0,\theta]\) is crossed by at least one edge of the word. The spherical triangle inequality bounds the change of level across an edge by its angle. Since \(f(s)=1-\cos s\) is increasing and superadditive on the acute interval, the deficit of that edge bounds the sum of \(f(\lambda)\) over the gaps of widths \(\lambda\) it crosses. Thus the edge deficit sum bounds the sum of \(f(\lambda)\) over all gaps in \([0,\theta]\).

If \(\theta\le\pi/2\), there are at most 67 gaps. Convexity of \(f\) and concavity of sine give \(\sum_\lambda f(\lambda)\ge m f(\theta/m)\ge f(\theta)/m\) for \(m\) gaps. For \(\theta>\pi/2\), a crossed gap of width at least \(1/4\) contributes more than \(2/67\), which suffices. Otherwise on all crossed gaps \(f(\lambda)\ge(99/100)\lambda^2/2\). Put \(x=\theta-\pi/2\). The gaps from \(0\) to \(\pi/2-x\) occur once, while those from \(\pi/2-x\) to \(\pi/2\) occur again in reflection. Weighted Cauchy–Schwarz with the at most 67 first-half gaps yields
\[
\sum_{\lambda\subset[0,\theta]}\lambda^2
\ \ge\ \frac{(\pi/2+(\sqrt2-1)x)^2}{67}.
\]
The tangent bound \(\sin x\le(1+x-\pi/4)/\sqrt2\) on \([0,\pi/2]\) gives
\[
\frac{99}{100}\bigl(\pi/2+(\sqrt2-1)x\bigr)^2\ge 2(1+\sin x)=2f(\theta).
\]
The replay checks a rational quadratic lower bound for this inequality by its negative discriminant and positive leading coefficient. This proves the deficit bound. The single-arc estimate \(L_j\ge C_{\rm arc}D_j\) then gives the actual-length bound.
