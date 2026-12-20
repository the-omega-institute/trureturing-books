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
