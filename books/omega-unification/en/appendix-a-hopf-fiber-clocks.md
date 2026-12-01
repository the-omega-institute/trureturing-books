# G.8 Timing the Hopf Fiber with Native Gates

Spinors on a single Hopf fiber share a reading on the base sphere. The spherical clock in Chapter 3 assigns length density $c/(1+|z|^2)$ in a stereographic chart. We fix the standard horizontal distribution and measure time along prescribed spinor arcs. [Return to the clock experiments in Chapter 3](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-fiber-clock-readouts).

## Two length scales from four-gate circuits {#ou-fiber-clock-circuits}

`ARGUED` Does the common base metric fix all timing on the three-dimensional spinor space? On the unit quaternion group choose a left-invariant Berger metric invariant under the right $U(1)$ action. In body coordinates let the tangent vector $q(xi+yj+zk)$ have squared norm $b^2x^2+a^2(y^2+z^2)$ with $a,b>0$. The differential of the Hopf map $q\mapsto qi\bar q$ doubles the $j,k$ directions in the unit base sphere and kills the $i$ direction. Rescaling for a Riemannian submersion thus gives base radius $a/2$, with horizontal plane always $q\,\mathrm{span}(j,k)$. Varying $b$ preserves base lengths, horizontal lifts and geometric loop phases while the fiber circumference is $2\pi b$. The preceding base density has scale $c=a$. This comparison assumes the specified homogeneous metric family.

`CERT` Native words calibrate the two scales separately. Start at $1$. Between consecutive gate outputs prescribe the short round great-circle arc and traverse it at common Berger speed $v>0$. This is an additional path and speed calibration. Three address sequences give the following complete signed vertex lists:

$$
\begin{aligned}
(15,6,15,6)&:\quad 1\to j\to-1\to-j\to1,\\
(6,10,6,10)&:\quad 1\to i\to-1\to-i\to1,\\
(15,6,6,10)&:\quad 1\to j\to-1\to-i\to1 .
\end{aligned}
$$

The body angle per leg is $\pi/2$. The first circuit has body axis $j$ throughout, the second $i$ throughout, and the third $j$ on the first two legs and $i$ on the last two. Direct quaternion products verify all entries. The durations are $2\pi a/v,\,2\pi b/v,\,\pi(a+b)/v$, respectively. The vertical-to-horizontal ratio gives $b/a$, and the mixed duration should equal the arithmetic mean of the first two. The horizontal half of the mixed circuit projects to a whole great circle on the base and lifts to $-1$. The remaining vertical half-circle closes the lift over the same base point. If address $30030$ is additionally required to preserve elapsed time on every path, it sends the fiber tangent $i$ at $1$ to the horizontal tangent $j$, forcing $b=a$. The endpoint matrix alone leaves this metric condition open.

## The small-gap limit near a quarter-turn allocation {#ou-fiber-quarter-turn-crossover}

`ARGUED` The candidate rotations lie in rotation-angle balls of radii $\alpha-t,\pi-\alpha-t$ around the identity and the half-turn about $i$. Two transverse unit probes report their rotated directions in a common laboratory frame. The clean box distance minimizes the maximum absolute coordinate difference over one rotation from each ball. Let $D_{\rm ax}$ be the largest such distance over probe directions and frames with one coordinate line parallel to $i$. The two axial witnesses have signed angles $\pm(\alpha-t)$ and $\pm(\alpha+t)$, with the same sign within each pair. Set $\alpha=\pi/4+\eta\sqrt t$, with $\eta$ fixed. Then

$$
\lim_{t\downarrow0}\frac{2\sin t-D_{\rm ax}(\alpha,t)}{t^2}
=\min\{(2\sqrt2-2)\eta^2,\sqrt2\}.
$$

With the native probes $j,k$ held fixed, the corresponding limit is $\eta^2$ and allowing all laboratory frames gives the same value. The geodesic alignment bound for the two native axes is $2\sin t\cos(\alpha-\pi/4)$ near this angle. The planar frame at azimuth $\pi/4$ attains it for sufficiently small $t$ along the scaling above. Both the joint limit and the exact finite-gap result use the same transverse reports. [Native alignment calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297632925) · [The finite-gap threshold](https://github.com/the-omega-institute/trureturing-books/pull/4873)

### Two contact coordinates at quadratic order {#ou-fiber-quarter-turn-crossover-contact}

At the orthogonal aligned limit, let $X,Y$ be the transverse components of the two lifts divided by $t$ after removing the common axial quaternion phase. Put $\lambda=1+\sqrt2$, $A=\lambda|X|^2+\lambda^{-1}|Y|^2$, and $B=\operatorname{Im}(Y^2-X^2)$. The two near-saturated coordinates have transverse changes $A+B$ and $A-B$ in units of $t^2$. The opposite signs follow because the probes differ by $\pi/2$, so the anti-linear term changes sign in their two tangent frames. The axial entries require $|\operatorname{Re}(Y-X)|,|\operatorname{Im}(Y-X)|\le1$.

Let $a,b$ denote the geodesic projection losses of the two near-saturated coordinates at one contact, divided by $t^2$. The smallest quadratic readout is the minimum of $\max(A+B-a,A-B-b)$. Its deficit from zero is $(a+b)/2-H(|a-b|/2)$, where

$$
H(z)=
\begin{cases}
(\sqrt2-1)z,&0\le z\le2,\\
z^2/(2\sqrt2)+\sqrt2-z,&2\le z\le2\sqrt2,\\
z-\sqrt2,&z\ge2\sqrt2 .
\end{cases}
$$

By reflecting the diagonal one can take $z=(a-b)/2\ge0$ and minimize $A+|B-z|$. For $0\le\mu\le1$, complete the square in $A-\mu B$ at fixed $U=Y-X$. Its minimum is the quadratic form of $[(1-\mu^2)I-2\mu J]/(2\sqrt2)$ on $U$, where $J$ interchanges the two real coordinates. On the axial square this minimum is zero for $\mu\le\sqrt2-1$, and $(1-\mu^2-2\mu)/\sqrt2$ otherwise. The latter value uses a diagonal corner. Adding $\mu z$ and maximizing gives the displayed lower bound. Up to $z=2$ use $X=0$ and a diagonal $Y$ with $|Y|^2=z$. From $2$ to $2\sqrt2$, take $U$ at the diagonal corner and the square-completing lift pair with $\mu=z/\sqrt2-1$, giving $B=z$. Above $2\sqrt2$ use the pair at that endpoint, for which the cost grows with slope one.

### Passage to the two-contact optimum {#ou-fiber-quarter-turn-crossover-optimum}

Fix the first probe. Write the probe separation as $\pi/2+2v\sqrt t$ and the laboratory azimuth as $\pi/4+(u+v)\sqrt t$. In units of $\sqrt t$, the alignment offsets are $(\eta-u-v,\eta-u+v)$ at one contact and $(-\eta-u-v,-\eta-u+v)$ at the other. Squaring gives the geodesic projection losses in units of $t^2$. Thus the two deficits take the form $f(x,v)=x^2+v^2-H(2x|v|)$ with $x=|\eta-u|$ or $|\eta+u|$.

For $x>0$, put $z=2x|v|$. The first branch of $x^2+z^2/(4x^2)-H(z)$ has unrestricted minimum $(2\sqrt2-2)x^2$, feasible for $x^2\le1+\sqrt2$. The last has minimum $\sqrt2$ when $x^2\ge\sqrt2$ and a larger boundary value otherwise. On the middle branch the expression is concave or affine when $x^2\ge1/\sqrt2$, so an endpoint suffices. For $x^2<1/\sqrt2$ it increases on the middle branch. The two unrestricted minima cross within their joint feasibility interval. At $x=0$ use $v=0$. Hence $\min_v f(x,v)=\min\{(2\sqrt2-2)x^2,\sqrt2\}$. This is nondecreasing in $x$. One contact has $x\ge|\eta|$, and $u=0$ lets both use the same minimizing $v$.

To pass from the contact model to the measured distance, the geodesic witness bounds the minimum report difference by $2\sin t$. When the probe sine stays bounded away from zero, their reports and their cross product reconstruct the rotation with bounded inverse. The rotations in any minimizing pair are therefore $O(t)$ apart and have a common subsequential limit at one of the two axial contacts. Sign-coherent unit lifts are also $O(t)$ apart. Expand a directed near-saturated readout at the exact axial witness for that gap. The first real part is at least $\cos((\alpha-t)/2)$ and the second axial part is at least $\sin((\alpha+t)/2)$. The remaining components are positive square roots near the contact. Their smoothness gives positive inward coefficients and a remainder small relative to the sum of the inward deviations and squared transverse components.

One coordinate with geodesic projection loss $O(t^2)$ suffices to localize the pair. Completing the square in $A+B$ or $A-B$ gives a positive bound on the sum of squared transverse components up to a constant times the squared transverse difference. The difference is $O(t)$ before scaling. Absorbing the smooth remainder yields transverse components $O(t)$ and inward deviations $O(t^2)$. Both directed entries have positive inward coefficients, so discarding those contributions gives a lower bound on the measured norm. Conversely choose a scaled contact pair and set the inward deviations to zero. Each fixed transverse pair gives feasible unit lifts for small enough $t$. Scale the pair towards zero before sending $t$ to zero if it lies on the axial square boundary. The axial entries then have strict first-order slack, and the other planar entries have strict slack at the orthogonal limit.

These comparison designs yield deficit $O(t^2)$, forcing at least one coordinate at each contact of an optimizing design to have alignment error $O(\sqrt t)$. For a nonparallel, nonorthogonal limiting pair the same probe must saturate both contacts because the limiting shift is $\pi/2$ modulo the laboratory lines. Its two alignment offsets differ by $2\eta\sqrt t$, so the geodesic witnesses force deficit coefficient at least $\eta^2$. For an orthogonal limiting pair with an unbounded scaled azimuth or probe displacement, one entry has bounded loss at each contact and the other has divergent loss in units of $t^2$ on a subsequence. Use the one-coordinate minimizing pair from $\mu=1$ with strict axial slack. The suppressed entry has bounded transverse correction and cannot control the maximum. This forces coefficient at least $\sqrt2$.

A parallel limiting pair is excluded by taking successively larger fixed transverse test differences. In the coordinates of its saturated probe, take $Y-X=x+\mathrm{i}y$ at the rescaled level with $0<|y|<1$ fixed and $x$ of the opposite sign. Its axial entries depend only on $y$ in the limit. Both nearly parallel saturated probes have the same quadratic correction $\sqrt2xy$ after sign correction and square completion. Each fixed test is feasible for small enough $t$ and keeps all other entries slack. The coefficient of the deficit can thus exceed any fixed bound, contradicting the comparison designs. The remaining case has bounded scaled offsets and reduces to the two-contact optimum above.

### Persistence for the two native axes at finite gaps {#ou-fiber-quarter-turn-native-persistence}

For every fixed $0<t_0<t_*$, the best box distance over laboratory frames for $j,k$ stays equal to $2\sin t\cos(\alpha-\pi/4)$ near $(\pi/4,t_0)$. Here $t_*$ is the root of $\sqrt2\cos t_*-(\sqrt2-1)\sin t_*=1$. Characterize the central equality pairs in the frame at azimuth $\pi/4$. For the lifts write $a_j,b_j$ for their real and axial parts and $S_j=1-a_j^2-b_j^2$. In this subsection put $\ell=\pi/4-t_0$, $A=\cos(\ell/2)$, $\beta=\sin^2((\pi/4+t_0)/2)$, $Y=b_2^2$, $K=\cos\ell$, $h=\sin\ell$, $m=\sqrt2\sin t_0$, and $\kappa=1+1/\sqrt2$. Thus $Y\ge\beta$. Write $S_Y(a)=1-Y-a^2$. The positive balance root $a_+(Y)$ satisfies $2\sqrt Y\,a_+(Y)-h=S_Y(a_+(Y))/\sqrt2$.

The scaled balance value $m+\kappa S_\beta(a_+(\beta))$ exceeds $2m$. A pair attaining $2m$ satisfies $\kappa S_2+2(Y-\beta)\le m<\kappa S_\beta(a_+(\beta))$. Use the first-lift replacement of the finite-gap calculation with weak upper inequalities. After common conjugation by the half-turn about $j$ if needed, replace the first lift with the positive axial boundary lift at fixed $Y$ and signed difference $2a_2b_2-2a_1b_1$. This weakly decreases $s=|S_2-S_1|$ and strictly decreases $p=(a_1^2-b_1^2)-(a_2^2-b_2^2)$ unless the first lift is already axial at this endpoint. A strict decrease would contradict equality in the scaled planar objective $p+g(s,|2a_2b_2-2a_1b_1|)$. [Planar reduction and first-lift replacement](https://github.com/the-omega-institute/trureturing-books/pull/4873)

With the first lift fixed, the balance points and the $a_2=0$ endpoint have value strictly above $2m$. At the other endpoint $a_2=\sqrt{1-Y}$ the concave value has endpoint values $2m$ at $\beta$ and $2K>2m$ at $A^2$. Thus $Y=\beta$ is required, and concavity on each branch excludes every non-endpoint minimizer. The only two central minimizing pairs are the positive and negative axial geodesic pairs, both also minimizing the full report.

Continuity and compactness then force nearby minimizing pairs for azimuth $\pi/4$ to lie in those two neighborhoods. In the positive neighborhood, write the planar report with probes $j,k$ as its two columns. The lower-left entry minus the upper-right entry divided by two removes the anti-linear terms. In the difference of reports this gives $F_2-F_1$, where $F_j=F(a_j,b_j)$ and $F(a,b)=\sqrt2 ab-(a^2-b^2)/\sqrt2$. Here $\partial_b F>0$ and $\partial_a F<0$, since at both limiting lifts $a>b>0$. Removing the first transverse part at fixed $a_1$ increases $F_1$, and removing the second at fixed $b_2$ decreases $F_2$. The axial angle constraints then bound their difference below by $\sin(\alpha+t-\pi/4)-\sin(\alpha-t-\pi/4)$. Common conjugation handles the negative pair. The geodesic upper bound gives equality, uniformly for $t_0$ in any compact subinterval of $(0,t_*)$ by a finite cover. The same local derivative argument works as $(\alpha,t)\to(\pi/4,0)$ because nonparallel native probes localize the minimizing pair to a contact, proving the native joint limit.

### The native transition curve near the branch tie {#ou-fiber-quarter-turn-native-transition}

Now take $(\alpha,t)$ close to $(\pi/4,t_*)$. Keep the natives $j,k$ and first fix the azimuth $\phi=\pi/4$. Use $B=\sin((\alpha+t)/2)$, $\beta=B^2$, $h=\sin(\alpha-t)$, $M=2\sin\alpha\sin t$, and $N=2\cos\alpha\sin t$. Let $S_+=1-\beta-a_+^2$ with $2Ba_+-h=S_+/\sqrt2$. The canonical frame distance is

$$
\frac{M+\min(N,\kappa S_+)}{\sqrt2}.
$$

At the central parameters the equality argument uses $m=\kappa S_+$. The lower bounds $a_+/B\ge h/(2\beta)$ and $\sqrt2-1$ are both strictly larger than $\tan((\alpha-t)/2)$ there, so the weak inequalities still justify the first-lift replacement. The endpoint comparisons in the planar minimization now retain both the axial and the balance witnesses, with $Y=\beta$ in each. At a balance witness the transverse squared amplitude lies entirely in the smaller planar component and can have either sign there. The axial entries have absolute differences at most one. Therefore compactness localizes any nearby minimizer to an axial or balanced neighborhood. The axial neighborhood gives the geodesic value $(M+N)/\sqrt2$ by the antisymmetric projection estimate above.

In a balanced neighborhood the planar minimum remains $p+g(s,q)$ in the same scaled units, with $p>q>0$ and $q=2a_2b_2-2a_1b_1$. Replacing the first lift at fixed $Y$ and $q$ stays feasible, since the second lift has strictly positive transverse mass and $a_2/\sqrt Y>\tan((\alpha-t)/2)$ at the central witness. The replacement weakly decreases $p,s$. With the first lift axial, put $S=1-Y-a_2^2$. Below the balance point, $S+\sqrt{S^2-q^2}$ decreases with $a_2$ by $S'<0$ and $q'>0$. Above the point, $S+q$ increases locally because $a_2<\sqrt Y$. At the central root the latter inequality follows by testing the balance equation at $a_2=B$ and using $h<1/3$. The positive balance root decreases with $Y$, so $dS/dY\ge-1$ along it. Thus the full scaled balance value increases with $Y$ at rate at least $2-\kappa$ and is minimized at $\beta$. The axial entries of the balance witness remain below the planar value in this neighborhood.

For arbitrary laboratory frames, the upper bound $(M+N)/\sqrt2$ is attainable there exactly when

$$
(\cos\alpha+\sin\alpha)\cos t-
[\sin\alpha-(\sqrt2-1)\cos\alpha]\sin t\ge1 .
$$

For the canonical frame this follows by testing the balance equation at $a_2=\sqrt{1-\beta-\gamma N}$, where $\gamma=1/\kappa$. The balance value lies below the geodesic value exactly when $2B\sqrt{1-\beta-\gamma N}<\sin(\alpha+t)-\gamma N$. Both sides are positive near the tie. Squaring reduces the inequality to $4\beta-2\sin(\alpha+t)+\gamma N>0$, which reverses the displayed criterion.

To see that the criterion also applies when the frame varies, put $\delta=|\alpha-\pi/4|$. Both geodesic pairs must saturate the frame bound. If they use the same laboratory line, the two witnessing tangent lines are $2\delta$ apart in the projective angle, and the laboratory line must be their transverse midpoint. If they use different laboratory lines, the two tangents are $\pi/2-2\delta$ apart. Equality in the triangle inequality for the orthogonal laboratory lines puts both on the transverse circle, extending the arc of the tangents by $\delta$ at each end. These positions give the canonical transverse axes. If only the midpoint line is transverse and the complementary frame is tilted, then only one entry saturates at the positive contact. Vary the second lift at fixed axial part. The quadratic coefficient of the saturated entry can be made $\sin\phi-\cos\phi\tan((\alpha+t)/2)-1<0$ by the transverse phase. The other entries have strict slack, so the norm decreases. The same single-entry perturbation applies at $\delta=0$. Hence a frame attaining the upper bound must be canonical up to signs and coordinate permutations. Compactness of the frame space gives strict loss when the canonical balance branch is smaller.

The equality boundary is a smooth graph $t_c(\alpha)$ through $t_c(\pi/4)=t_*$, since the $t$-derivative of its left side is negative there. Its slope is

$$
t_c'(\pi/4)=-\frac{\sin t_*}{\sqrt2\sin t_*+(\sqrt2-1)\cos t_*}
=-0.4750152029\ldots .
$$

### Optimality of the planar frame on the balance branch {#ou-fiber-quarter-turn-native-frame-optimum}

The same two-branch formula gives the best distance over all frames near the tie. At the positive balance witness, write $F=(M+\kappa S_+)/\sqrt2$, $S=S_+$, and choose a positive real transverse square in laboratory coordinates. The difference of planar reports is then $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its axial row is $(z_p,z_q)$ with Euclidean norm $2\sqrt{S(1-S)}>0$. The axial row and the upper-left entry are strictly slack.

At fixed $b_2=B$, the derivatives of the two active off-diagonal absolute entries in $a_2$ are $L'=\sqrt2(B-a_+)>0$. The derivative of the active diagonal absolute entry is $H'=-\sqrt2(B+a_+)-2a_+<0$. Varying the squared transverse phase changes the two off-diagonal absolute entries oppositely, with speed $S$, and leaves the active diagonal unchanged to first order. Thus the two equations equalizing the three active entries have invertible derivative in $a_2$ and the phase. The implicit function theorem supplies feasible equalized witnesses in a neighborhood of the frame, with all other entries still slack.

For an infinitesimal laboratory rotation vector $\omega$ in the oriented canonical frame, the report rows change by $-[\omega]_\times$ acting on the report. The mean signed change of the two off-diagonal absolute entries and the signed change of the active diagonal are

$$
L_{\rm fr}=(F-S)\omega_3+(z_p\omega_1+z_q\omega_2)/2,\qquad
H_{\rm fr}=-F\omega_3-z_q\omega_1 .
$$

The equalized witness changes by $\ell(\omega)=(-H'L_{\rm fr}+L'H_{\rm fr})/(L'-H')$. Its transverse part is nonzero since $(z_p,z_q)\ne0$. At the tie $F=(1+\sqrt2)S$, its axial coefficient has numerator $S[(4+3\sqrt2)a_+-\sqrt2 B]>0$. Indeed, $a_+/B\ge\sqrt3-\sqrt2$ from the balance equation with $h\ge0$ and $\beta\le1/2$. Both nonzero components persist near the tie.

Conjugating the witness by quarter turns about $i$ preserves the candidate balls and permutes and signs the probe and laboratory coordinates. Its four copies rotate the transverse part of $\ell$ and preserve its axial part. Conjugating by the half-turn about $j$ reverses the axial part. For $\omega_3\ne0$, the average of the four copies with axial sign opposite $\omega_3$ is negative. For $\omega_3=0$, one of the four rotated transverse parts is negative on $\omega$. On the unit sphere the smallest orbit functional is therefore bounded above by a negative constant. The resulting smooth test pairs give distance at most $F-c\|\omega\|+O(\|\omega\|^2)$ with $c>0$ uniform near the tie.

By continuity and the central equality-frame characterization, every maximizing frame is near the canonical frame up to signed permutations when the parameters approach the tie. The geodesic upper bound gives optimality when its branch is smaller. When the balanced branch is smaller, the strict local descent of its witness bound gives optimality as well. The exact maximum over frames is therefore $(M+\min(N,\kappa S_+))/\sqrt2$ throughout this neighborhood.

## How much can a single gate stretch a path? {#ou-fiber-clock-distortion}

`ARGUED` Even when fiber length varies over the base, one native gate can test whether the three-dimensional timing metric is round. Fix the preceding base scale $a$ and the standard Hopf horizontal distribution. Replace the vertical scale $b$ by $f(H(q))>0$ for a smooth function on the base, where $H(q)=qi\bar q$. For a native gate $F(q)=Lq\bar R$, its differential acts in body coordinates by $u\mapsto Ru\bar R$. On each of the $64$ native gates, $Ri\bar R$ is one of $\pm j,\pm k$. The rotation thus takes the source vertical axis to a target horizontal axis and one source horizontal axis to the target vertical axis.

At $q$ the source fiber direction is stretched by $a/f(H(q))$, the horizontal direction sent to the target fiber by $f(H(F(q)))/a$, and the remaining horizontal direction by $1$. Let $C_F$ be the least constant such that $C_F^{-1}\ell(\sigma)\le\ell(F\sigma)\le C_F\ell(\sigma)$ for every piecewise smooth curve $\sigma$. Integrating along the curve gives the upper bound. Both $H$ and $H\circ F$ are onto, so shrinking probe arcs approach the stretch factors at the largest and smallest fiber scales. Thus $C_F=\max\{(\max f)/a,\,a/(\min f)\}$.

A single gate preserves timing within a factor $C$ at every starting point, for arbitrarily short probe arcs in every tangent direction, exactly when $a/C\le f\le Ca$ on the entire base. Under this condition all native gates satisfy the same length bound. In particular, one gate preserving length everywhere forces $f\equiv a$. The vertical half of the mixed circuit above can resolve the fiber scale at its starting base point. The global test also requires varying the starting point and probe direction.

## The best native laboratory frame across the entire quarter-turn allocation {#ou-fiber-native-all-frame-quarter-turn}

`ARGUED` Fix $\alpha=\pi/4$ and the native transverse probes $j,k$. Take one rotation from each of the rotation-angle balls of radii $\pi/4-t$ and $3\pi/4-t$ about the identity and the half-turn about $i$. A laboratory frame reports both rotated probes in its three orthogonal coordinates. Minimize the maximum absolute difference of these six coordinates over the pair of rotations, then maximize this distance over frames. For every $0<t\le\pi/4$, the planar frame turned by $\pi/4$ about $i$ attains this maximum.

Write $h=\sin(\pi/4-t)$, $\beta=(1-h)/2$, $B=\sqrt\beta$, $m=\sqrt{1-h^2}-h$, and $\kappa=1+1/\sqrt2$. Put

$$
a_*=\sqrt{1+\beta+\sqrt2h}-\sqrt{2\beta},
\qquad S=1-\beta-a_*^2,\qquad F=\frac{m+\kappa S}{\sqrt2}.
$$

The maximum distance is $\min(2\sin t,F)$. The planar aligned calculation proves that this value is attained. The geodesic witnesses bound all frames by $2\sin t$. To bound them by $F$ above the finite threshold $t_*$, the certificate below covers $0\le h\le1/4$. Indeed, at $h=1/4$ the expression $\sqrt2\cos t-(\sqrt2-1)\sin t$ exceeds one because $\sqrt{15}>1+2\sqrt2$. Its strict monotonicity in $t$ gives $h_*=\sin(\pi/4-t_*)<1/4$. For $t\ge t_*$, the strict witness bounds off the aligned frame give uniqueness up to signs and coordinate permutations. Left multiplication by the half-turn exchanges the balls and transfers the result to $\alpha=3\pi/4$. [Exact aligned-frame distance](https://github.com/the-omega-institute/trureturing-books/pull/4873) · [Balanced-witness derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Reducing the space of frames {#ou-fiber-native-frame-cover-chart}

A sign change makes a laboratory frame positively oriented while preserving the box norm. Relative to the aligned frame, lift its rotation to a unit quaternion. Among the proper signed laboratory coordinate permutations, choose one maximizing the absolute scalar part $q_0$ of that quaternion and choose its lift with $q_0>0$. Multiplication by signed quarter turns about each coordinate axis cannot increase $q_0$. Hence $|q_0\pm q_j|/\sqrt2\le q_0$ for each imaginary coordinate $q_j$. It follows that the chart

$$
q=\frac{(1,r_1,r_2,r_3)}{\sqrt{1+\|r\|^2}}
$$

satisfies $|r_j|\le\sqrt2-1$. Conjugating by a half-turn about $j$ or quarter turns about $i$ preserves both candidate balls and sends the two probes and the aligned laboratory axes to signed permutations of themselves. It rotates $r$ by the same spatial rotation. The half-turn lets us take $r_3\ge0$, and quarter turns put the first two components in the first quadrant. The replay covers the larger cube $0\le r_j\le27/64$.

### Interval witnesses away from the aligned frame {#ou-fiber-native-frame-cover-outer}

Each accepted box in the four variables $h,r_1,r_2,r_3$ uses one witness family. The first rotor is an axial boundary rotation with a fixed sign. The second has axial component $B$ and real part $\xi\sqrt{1-\beta}$, with a stored binary fraction $\xi\in[-1,1]$. Its transverse radius is $\sqrt{(1-\beta)(1-\xi^2)}$, with direction given by the normalization of two stored binary fractions. These choices produce exact admissible lifts for every $h$ in the box.

Candidate discovery chooses the constants using ordinary floating-point arithmetic. Acceptance encloses the six report differences and $F$ with outward intervals. Each difference must stay strictly between minus the interval lower bound for $F$ and that lower bound. The report rotation in chart coordinates is exact as a rational function of $r$. For a canonical vector $v$ its coordinates in the perturbed frame are

$$
v+\frac{2[r\times(r\times v)-r\times v]}{1+\|r\|^2}.
$$

Bisection retains both closed halves. Every outer box is accepted by these tests or lies wholly inside the local cube $|r_j|\le1/512$.

### A derivative bound on the local cube {#ou-fiber-native-frame-cover-local}

The positive balanced witness at $r=0$ has planar report difference $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its two off-diagonal entries and its lower-right entry saturate the norm, with axial entries strictly slack. Let $L'$ be the common derivative of the two off-diagonal absolute entries in the second lift's real part, and $H'$ the derivative of the lower-right absolute entry. They have opposite signs, $L'>0>H'$. A change of the squared transverse phase gives opposite derivatives to the two off-diagonal entries, with magnitude $S>0$.

Use the linear changes in the real part and squared transverse phase that equalize the three active derivatives at zero. If the desired phase change is $\delta\theta$, the replay rotates the transverse lift by the exact complex factor $(1-\tau^2+2\mathrm{i}\tau)/(1+\tau^2)$ with $\tau=\delta\theta/4$. This has the prescribed first derivative for the squared phase and keeps the transverse factor unit. The three common gradients in chart coordinates are $2\ell$ at zero, where $\ell$ denotes the derivative in physical rotation-vector coordinates.

The conjugation orbit rotates $\ell_\perp$ through four quarter turns and can reverse $\ell_3$. Consequently for each $r$ there is an orbit copy for which the linear change is bounded above by $-2\min(\|\ell_\perp\|/\sqrt2,\ell_3)\|r\|$, using $\ell_3>0$ for the positive witness. The replay verifies this positive coefficient and bounds the Euclidean norm of the gradient error for each of the three active entries by a strictly smaller number on each of 1024 intervals in $h$. It also verifies positive transverse mass and strict slack for all three other entries throughout the local cube. Integrating the enclosed gradients along the segment from zero to the chosen chart point then gives a witness of distance at most $F$.

The replay uses binary64 round-to-nearest followed by outward `nextafter` on each arithmetic operation. The acceptance tests use no trigonometric library values beyond the stored constants that define feasible witness directions. The checked run has 446,554 accepted outer boxes, 9,081 inner boxes and an empty pending list. The local gradient comparison has margin above $0.1982$. Run from the repository root with a binary64 C++17 toolchain.

```sh
c++ -std=c++17 -O2 -fno-fast-math -ffp-contract=off \
  books/omega-unification/replay/native-quarter-turn-frame-certificate.cpp \
  -o /tmp/native-quarter-turn-frame-certificate
/tmp/native-quarter-turn-frame-certificate
```

## Shrinking a three-gate circuit {#ou-fiber-clock-shrinking}

`ARGUED` Can a shrinking closed route resolve the fiber timing scale? Start at $q_0=w+ri$ with $w=\sqrt{1-r^2}$, $0<r<1$, and apply address $30030$ three times. Its vertices are $w+ri,w+rj,w+rk$ and back to the start. Join them by the prescribed short round great-circle arcs. The body angle of each leg is $\alpha=\arccos(1-r^2)$. Its body axis is the normalized imaginary part of $\bar q_{\rm start}q_{\rm end}$. The squared vertical components of these axes in order are $u,h,u$, where $u=(1-r^2)/(2-r^2)$ and $h=r^2/(2-r^2)$.

With the homogeneous Berger clock, divide the total duration $T_3$ by the nominal duration $a\alpha/v$ of one horizontal arc to obtain

$$
\frac{vT_3}{a\alpha}
=2\sqrt{1+((b/a)^2-1)u}+\sqrt{1+((b/a)^2-1)h}
\ \longrightarrow\ 1+\sqrt{2(1+(b/a)^2)} .
$$

The limit as $r\downarrow0$ is strictly increasing for $b/a>0$, so it determines that ratio. With a continuous variable fiber scale all three arcs shrink to $q=1$, and the same limit uses $b=f(i)$ at the chosen point. Since normalization divides by $\alpha$, recovering this exact limit with an absolute timer requires error $o(\alpha)$ in fixed time units. The prescribed round arcs give experimental paths even when the timing metric is anisotropic.

At $r^2=1/2$ all three weights equal $1/3$ and $\alpha=\pi/3$. Using the preceding horizontal half-circle duration $T_H=\pi a/v$ gives the exact single-loop inversion $b/a=\sqrt{3(T_3/T_H)^2-2}$ in the homogeneous model. This supplies an independent calibration at finite radius.

## The fiber clock gradient from two circuits {#ou-fiber-clock-gradient}

`ARGUED` Prepare two spinors $w\pm ri$ on the same Hopf fiber. Both project to $i$, but their circuits sample opposite sides of that point. To measure the direction in which the fiber clock speeds up, repeat gate $30030$ three times in one experiment and gate $910$ three times in another. Their cycles on imaginary axes are $i,j,k,i$ and $i,k,-j,i$, respectively. Keep the prescribed short round arcs, common metric speed $v$, and horizontal scale $a$. Write $\kappa=f/a$ for the positive fiber ratio on the base and $\kappa_0$ for its value at the pole. Set $B_m^\pm=vT_m^\pm/(a\alpha)$ and $D_m=(B_m^+-B_m^-)/(2r)$. For $\kappa$ of class $C^3$ near the pole,

$$
(D_{30030},D_{910})=
\frac{\kappa_0}{\sqrt{2(1+\kappa_0^2)}}
\bigl(\partial_j\kappa-\partial_k\kappa,\,\partial_j\kappa+\partial_k\kappa\bigr)_i+O(r^2).
$$

The mean of the two normalized readings for either gate is $1+\sqrt{2(1+\kappa_0^2)}+O(r^2)$. Calibrate the scale from the mean, then add and subtract the two differences to obtain independent directional derivatives.

On the first and last legs the squared vertical weight tends to $1/2$. On the middle leg it is $O(r^2)$. Write $q=1+rV+O(r^2)$ along the shrinking positive preparation. Then $H(q)=i+2r(V\times i)+O(r^2)$. The mean displacement coefficients of the first and last legs sum to $j-k$ for the first circuit and $j+k$ for the second. Switching preparation reverses all odd powers, and normalized arc interpolation is smooth in the signed radius. The centered difference therefore has remainder $O(r^2)$. If each duration has absolute error at most $\eta$, the difference incurs a further error $O(\eta/r^2)$ for fixed $a/v$. This sets a cost for shrinking the circuit at finite precision.

## The sharp quadratic loss for two calibrated transverse probes {#ou-fiber-transverse-quadratic-loss}

`ARGUED` Let the two candidates be rotation-angle balls of radii $\alpha-t$ and $\pi-\alpha-t$ about the identity and the half-turn about $i$. Choose any two transverse unit probes and a common orthogonal laboratory frame. Denote the largest achievable clean box distance by $D_{\rm free}(\alpha,t)$. Interchange the balls and rotate the laboratory frame if needed to take $0<\alpha<\pi/2$. For $\alpha\ne\pi/4$, put $a=\sin(2\alpha)$ and $r=\cos(2\alpha)$. Then

$$
\lim_{t\downarrow0}\frac{2\sin t-D_{\rm free}(\alpha,t)}{t^2}
=\frac{2\cos\alpha}{a}\,V(a,r).
$$

The optimizing designs align the two contact tangents with either the same laboratory line or two different lines. In the first family the probe separation is $2\alpha$ modulo $\pi$. The laboratory plane orthogonal to the common line may turn through an angle $\theta$ from the axial frame, with $0\le\theta\le\pi/4$ after changes of coordinate signs and labels. In the second family the probe separation is $2\alpha+\pi/2$ modulo $\pi$, and the third laboratory line is axial.

For $r>0$, the normalized coefficient $V$ and the corresponding design are given below. Define $F_{\rm diag}(a,r)=\max_{0\le y\le\sqrt2}y(\sqrt2-a-r y)$.

| Range | $V(a,r)$ | Aligned laboratory lines |
|---|---:|---|
| $a\le(\sqrt2-1)/2$ | $a(1+a)/r$ | Different lines |
| $(\sqrt2-1)/2\le a\le\sqrt2-1$ | $1/(4r)$ | Same line, $\theta=0$ |
| $a\ge\sqrt2-1$ | $F_{\rm diag}(a,r)$ | Same line, $\theta=\pi/4$ |

For $r<0$, let $b=-r$, and let $b_0\in(1/5,1/4)$ be the positive root of $4b_0^4+4b_0-1=0$. In the second row below, $\sin\theta=(1+b-\sqrt{2b(1+b)})/a$.

| Range | $V(a,r)$ | Aligned laboratory lines |
|---|---:|---|
| $0<b\le1/17$ | $2(1+b)-\sqrt2a$ | Same line, $\theta=\pi/4$ |
| $1/17\le b\le b_0$ | $(1+b+\sqrt{2b(1+b)})/2$ | Same line, variable $\theta$ |
| $b\ge b_0$ and $a\ge1/2$ | $1/(4b)$ | Different lines |
| $a\le1/2$ | $a(1-a)/b$ | Different lines |

### The contact problem {#ou-fiber-transverse-quadratic-contact}

The axial geodesic pairs use angles $\pm(\alpha-t)$ and $\pm(\alpha+t)$ with the same sign in each pair. Their report differences are $2\sin t$ times the corresponding directed contact tangent, which is independent of $t$. A design with leading coefficient one must have a saturated laboratory coordinate at each contact. If one probe supplies both, or if two probes saturate at one contact and either saturates at the other, then $2\alpha$ is a multiple of $\pi/2$. In the given angle range, the two contacts have different saturated probes. Comparing their tangent directions yields the two families above.

In coordinates based on the saturated probe, remove the common axial quaternion phase. Let $X,Y$ be the transverse parts of the two lifts, and let $\lambda=\cot(\alpha/2)$. At the positive contact, the saturated readout above the axial witness has transverse quadratic part

$$
\lambda |X|^2+\lambda^{-1}|Y|^2+\operatorname{Im}(Y^2-X^2).
$$

The two ball boundaries fix the first real part at $\cos((\alpha-t)/2)$ and the second axial part at $\sin((\alpha+t)/2)$. Near the positive contact, the remaining real or axial part is a positive square root. Its expansion gives the limiting coefficients $\lambda,\lambda^{-1}$. The horizontal readout block $z\mapsto w^2z+v^2\bar z$ contributes the last two terms. Deviations $\rho_1,\rho_2\ge0$ in the fixed components towards the interiors enter with strictly positive coefficients. The square roots are smooth in $|X|^2,|Y|^2,\rho_1,\rho_2$ near the contact, so the remainder after the linear and quadratic terms is $o(|X|^2+|Y|^2+\rho_1+\rho_2)$ as $t,X,Y,\rho_1,\rho_2$ tend to zero. For fixed $Y-X$, minimizing over $X$ gives $\cos\alpha\operatorname{Im}((Y-X)^2)$. The two quadratic matrices $\lambda I-J$ and $\lambda^{-1}I+J$ have sum $(\lambda+\lambda^{-1})I$ and product $(\lambda-\lambda^{-1})J$, where $J$ has off-diagonal entries one and diagonal entries zero.

The geodesic witness bounds the minimum report difference by $2\sin t$. Two nonparallel probes recover the rotation continuously with a local Lipschitz bound by taking the cross product of their reports. Thus the rotations in a minimizing pair are $O(t)$ apart and along any convergent subsequence have a common limit at one of the two contacts. Their transverse difference is $O(t)$. Completing the square gives a lower bound with a positive term of order $|X|^2$ plus the inward contributions, up to $O(t|X|+t^2)$ and a remainder that can be absorbed in the positive terms. Comparing with the geodesic bound gives transverse components $O(t)$ and inward deviations $O(t^2)$.

Write $Y-X=t(x+\mathrm{i}y)$ and let $d\in(0,\pi)$ be the probe separation in one family. The axial differences divided by $2t$ are $-y$ at the saturated probe and $u=x\sin d-y\cos d$ at the other. The geodesic displacement of the latter in the complementary transverse direction is $\sin d$ at this scale. For the same-line family with $c=\cos\theta$, $s=\sin\theta$, the non-saturated coordinate constraints are

$$
|y|\le1/c,\qquad |c\sin d+s u|\le1,\qquad |-s\sin d+c u|\le1.
$$

The largest absolute endpoint for $u$ is

$$
U=\max\left\{\frac{1-s\sin d}{c},
\min\left(\frac{1-c\sin d}{s},\frac{1+s\sin d}{c}\right)\right\},
$$

with $U=1$ at $\theta=0$. Because the quadratic term is invariant under simultaneous sign reversal of $x,y$, the worst quadratic loss at this contact is

$$
\frac{2\cos\alpha}{\sin d}\max_{0\le y\le1/c}y(U-y\cos d).
$$

In the different-line family the third line is axial, so $|y|\le1$ and $|u|\le1$. Here $\sin d=|r|$ and $\cos d=-\operatorname{sgn}(r)a$. The coefficient normalized by $2\cos\alpha/a$ is $(a/|r|)\max_{0\le y\le1}y(1+\operatorname{sgn}(r)a y)$.

An interior point of the constraints gives a feasible witness on the ball boundaries for small $t$. Boundary points are limits of interior points, since the geodesic witness has strict slack in each non-saturated entry. Together with the localization of minimizing pairs this gives the coefficient for a fixed design.

### Gap-dependent frames {#ou-fiber-transverse-quadratic-moving-frame}

For a sequence of optimizing designs, take a convergent subsequence. The fixed-frame $O(t^2)$ loss forces its limit to have leading coefficient one. At each contact its saturated coordinate is unique, while all other coordinates have first-order slack. The geodesic witnesses force those saturated laboratory lines to be aligned within $O(\sqrt t)$. The axial component of each line is $O(t)$. A larger component would allow a transverse change of size $t$ with the appropriate sign to yield a loss larger than order $t^2$, while the other entries retain their first-order slack.

After dividing by $t^2$, the limiting axial tilt contributes a linear term in $y$. The nonnegative loss $2\sin t$ times one minus the alignment dot product can also survive at this order. In the different-line family the constraint set at either contact is centrally symmetric, so the larger loss over a point and its negative is at least the untilted loss. In the same-line family the negative contact is obtained by conjugating with a half-turn in the probe plane and exchanging the roles of the two probes. Its directed saturated tangent and its normalized axial direction both reverse, so the coefficient of the linear tilt term is the same. Its complementary transverse direction stays fixed, which reflects the permissible axial interval. Therefore pairing $(x,y)$ at the positive contact and $(-x,-y)$ at the negative contact makes the larger linear contribution nonnegative. Taking the worst pair gives the same lower bound on the loss as at zero tilt. Fixed frames attain the resulting coefficient.

### Minimizing over the laboratory complement {#ou-fiber-transverse-quadratic-tilt}

In the same-line family put $d=2\alpha$, so that the normalized objective is $\max_{0\le y\le1/c}y(U-r y)$. The budget $U$ is $(1+as)/c$ when $c-s\ge a$, $(1-ac)/s$ when $c-s\le a$ and $(c+s)a\le1$, and $(1-as)/c$ when $(c+s)a\ge1$. The first region gives $U\ge1$, so its best value is at $\theta=0$.

For $r>0$, in the second and third regions the unconstrained quadratic maximum $U^2/(4r)$ decreases as $U$ decreases. In the second region $c\ge a$ because reaching $c=a$ for $a>1/\sqrt2$ would already give $a(c+s)\ge1$. In the third region $a\ge1/\sqrt2\ge s$. The derivatives of the two budget formulas then give the stated decrease. For the endpoint value $U/c-r/c^2$, put $z=\tan\theta$. The derivative in the second region has the sign of $z^2-1+a/\sqrt{1+z^2}-2r z^3$. The bounds $a/\sqrt{1+z^2}\le1/(1+z)$ and $r\ge\sqrt{2z}/(1+z)$ make this nonpositive. In the third region the derivative with respect to $s$ has numerator $-a(1+s^2)+2s(1-r)\le-a(1-s)^2$. Hence it suffices to compare $\theta=0,\pi/4$. The frames tie at $a=\sqrt2-1$, where $U(\pi/4)=1$. Comparing with the different-line coefficient gives a tie at $a=(\sqrt2-1)/2$ from $1=4a(1+a)$.

For $r=-b<0$ the optimizing $y$ is $1/c$. Since $U\ge(1-as)/c\ge b$, the same-line value is at least $2b$. The different-line value is already better for $b\ge1/(2\sqrt2)$. For the remaining $b$, the second region ends before $z=1/5$, and its derivative is negative since $z(z+z^2-1)/(1+z)+2b z^3<0$ there. The third region begins at $s<1/5$, where $(1+b-as)/(1-s^2)$ is less than $1+b$ and still decreasing. Its minimum occurs at $s=1/\sqrt2$ up to $b=1/17$. Beyond that value it occurs at the smaller root of $a s^2-2(1+b)s+a=0$. The resulting value meets the different-line value $1/(4b)$ at $b_0$. This yields the listed phases of the optimum.

### What the native gate alphabet preserves {#ou-fiber-transverse-native-mixtures}

The native bilateral words in Quantum Geometry §38.18 act by $q\mapsto Lq\bar R$ with Hurwitz unit factors. The common left factor can be absorbed into the laboratory frame. Each right factor sends the Hopf axis to a signed coordinate axis, so the available transverse directions are $\pm j,\pm k$. A mean of tags independent of the rotor, with a common left factor and a transverse mean direction, is $v=u j+w k$ with $|u|+|w|\le1$. For every pair of candidate rotations and every fixed laboratory coordinate, the absolute report difference on $v$ is bounded by the larger absolute report difference on $j,k$. The two unmixed axes are themselves admissible, so the optimum over fixed mixtures equals that for the two unmixed axes at every gap. [Native gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

The two native axes have best first-order coefficient $\cos(\operatorname{dist}(2\alpha,(\pi/2)\mathbb Z)/2)$ relative to $2\sin t$. At a generic angle this gives a first-order deficit, while freely calibrated transverse probes have the quadratic deficit above. The calibrated same-clock comparison in §38.18 uses classical RH for the unit Cayley radius. The deficit calculation applies to its two rotation-angle candidate sets once their observation geometry is specified. [Native frame calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297632925)

## What do three circuits with separate leg timings recover? {#ou-fiber-clock-local-metric}

Three circuits with separate leg timings supply the six directional readings needed to recover the local timing metric. [Calculation and conditioning](appendix-a-two-shape-tangent-clocks.md#ou-three-circuit-metric-recovery)

## Calibrating the fixed-lag comparison with two native rays {#ou-fiber-clock-affine-references}

For the derivation and calibration bounds, see [Calibrating the fixed-lag comparison with two native rays](appendix-a-two-shape-tangent-clocks.md#ou-fiber-clock-affine-references-calculation).

### Height intervals with imperfect reference rays {#ou-fiber-reference-errors}

For the derivation and calibration bounds, see [Height intervals with imperfect reference rays](appendix-a-two-shape-tangent-clocks.md#ou-fiber-reference-errors-calculation).

### When the two reference rays rotate together {#ou-fiber-common-reference-rotation}

For the derivation and calibration bounds, see [When the two reference rays rotate together](appendix-a-two-shape-tangent-clocks.md#ou-fiber-common-reference-rotation-calculation).

## Which fiber timings survive a change of horizontal connection? {#ou-fiber-clock-connection-alias}

`CERT` Start at $x=(-109,25,63,-13)/\sqrt{16644}$, apply gates $30030,14$ to obtain $y,z$, and use gate $910$ to reach $z$ directly from $x$. The short round great-circle arcs form an exact right triangle. Also prepare the three conjugate vertices for a mirror experiment. [Integer calculation of the right angle](appendix-a-rational-orthogonal-gates.md). At $H(x)$ the unnormalized horizontal body coordinates of the first and direct tangents are $(5548,-9728)$ and $(5256,-8436)$, with determinant $4327440$. The other four projected arcs miss $H(x)$ because each real plane spanned by its endpoints intersects $\operatorname{span}_{\mathbb R}(x,xi)$ only at zero. Local base coordinates $(s,t)$ can thus put the two projected arcs on the coordinate axes, parametrized by their original round arc lengths.

`ARGUED` Fix the base metric $g_B$ and standard connection $\alpha_0=\langle dq,qi\rangle$, with initial fiber radius one. Allow total-space metrics $H^*g_B+\ell^2(\alpha_0+H^*d\chi)^2$. Take a smooth cutoff $\eta$ equal to one on $[-1/4,1/4]$ and zero outside $[-1/2,1/2]$. Choose $R>0$ small enough that the coordinate square misses the other four edges. Put $f(s)=s^2\eta(s/R)/R$, $\ell^{-1}=1+c f'(s)\eta(t/R)$, and $\chi=c p f(s)\eta(t/R)$. Here $c>0$ is small enough to keep $\ell>0$ and $p$ is the constant reading of $\alpha_0$ on the first leg's round unit tangent. Extend by the original metric outside the square. Along the first leg the lifted tangent gives exactly $p$ under $\ell(\alpha_0+d\chi)$. On the direct leg both perturbations have zero tangential contribution. All six prescribed arcs therefore retain their pointwise speeds. The connections differ by an exact form and give the same Hopf phase on every closed loop. Also $\chi$ vanishes at all prepared endpoints.

At the initial base point the original $d\ell=0$ changes to $d\ell=-2c\,ds/R$. There is an independent reading for this difference. At $(R/8,0)$ a complete fiber orbit has circumference relative to the initial fiber circumference $1/(1+c/4)$ in place of one. Thus these finitely many right and mirrored routes allow different fiber-length gradients even with full speed traces and closed-loop phases. Measuring a fiber circumference at another base point distinguishes the models.

## The six exact arithmetic states of the native and half-beat words {#ou-fiber-six-state-native-continuation}

`ARGUED` Extend the 64 bilateral native letters by the rational left and right half-beat multipliers $1+i$ and $1+j$, and their rational inverses. The two sheets are indexed by $s=v_2(N(q))\bmod2$ for a nonzero rational quaternion $q$, where $N(q)=q\cdot q$. Scale the representative by a power of two to make its norm valuation exactly $s$. The remaining odd clearing denominator $D$ is irrelevant to the residue and can be any positive odd integer for which the following coordinates are integral. On sheet zero write $2Dq=B(X)$, and on sheet one write $2Dq=(1+i)B(X)$, with

$$
B(a,b,c,d)=(2a+d,2b+d,2c+d,d),\qquad X=(a,b,c,d)\in\mathbb Z^4.
$$

To justify this chart, express the normalized quaternion with a primitive integral numerator over a denominator $2^j D$. According as one, two, three or four numerator coordinates are odd, its norm valuation is $0,1,0,2$ respectively by squares modulo eight. Thus on sheet zero it has either an odd-norm integral numerator over an odd denominator, or four odd half-integral coordinates over an odd denominator. On sheet one it has two odd integral coordinates over an odd denominator. In the second case multiplication by the conjugate of $1+i$ gives four coordinates of common parity in the doubled chart. The displayed $B$ is the exact common-parity coordinate chart in both cases. Its inverse uses $d=B_z$ and the three even differences $(B_l-d)/2$.

The norm of $B(X)/2$ is $a^2+b^2+c^2+d(a+b+c)+d^2$. Modulo two this is $r+rd+d$ with $r=a+b+c\pmod2$. It is odd exactly when $(r,d\bmod2)\ne(0,0)$. Label the three possibilities $(1,0),(0,1),(1,1)$ by $k=0,1,2$ respectively. Odd rescaling acts trivially on these residues, so $(s,k)$ is intrinsic to the rational ray. Equivalently it records the integral or two strict half-integral Hurwitz residue classes after removing the sheet-one factor $1+i$.

For a native letter $q\mapsto a q\bar b$, let $A,B\in\{1,-1\}\subset\mathbb Z/3$ be the products of the three signs of the respective doubled trigrams $(1,\pm1,\pm1,\pm1)$. The exact continuation rule is

| Letter | Output from $(s,k)$ |
|:--|:--|
| native $(a,b)$ | $(s,k+(-1)^s A-B)$ |
| left multiplication by $1+i$ | $(1-s,k)$ |
| left multiplication by $1+j$ | $(1-s,k+(-1)^s)$ |
| right multiplication by $1+i$ | $(1-s,-k)$ |
| right multiplication by $1+j$ | $(1-s,1-k)$ |

All second coordinates are modulo three; inverse letters use inverse permutations. The normalized connector factor divides by two exactly when the source sheet is one. An inverse literal connector also has its original denominator two, which must be tracked separately in literal execution.

`CERT` The arbitrary-input rule has a finite integer certificate. Define $Q_0(X)=B(X),Q_1(X)=(1+i)B(X)$. The numerator matrix $M$ of a native letter is $Y\mapsto(2a)Y\overline{2b}$ with cleared denominator $E=4$, and for a connector it is the specified left or right integer multiplication with $E=2^s$. For each letter and source sheet, on each coordinate basis vector $e_l$ divide the integer output into the target chart and verify $M Q_s(e_l)=E Q_{s'}(v_l)$. The four decoded column vectors define the integer-linear map $C$ and hence the equality for every integer $X$. The kernel of the residue $(a+b+c,d)\bmod2$ is generated by $e_0+e_1,e_0+e_2$ and twice all integer vectors. Testing the two generators and the three residue representatives $(1,0,0,0),(0,0,0,1),(-1,0,0,1)$ proves the stated output rule for arbitrary $X$. Exact replay with all 64 native addresses and the eight forward/inverse connectors on both sheets gives 576 column identities, 288 kernel checks and 432 representative checks. These are finite cleared integer equalities and residue comparisons. The arbitrary word theorem then follows by induction on letters.

More explicitly, write $P$ for the unreduced integer output numerator on a prefix containing $n$ native letters and $m$ connectors of either direction, starting from $Q_s(X)$. Let $s'=(s+m)\bmod2$, $e=\lfloor(s+m)/2\rfloor$. The repeated chart identity gives $P=4^n2^e Q_{s'}(X')$. Set $T=P$ on sheet zero and $T=\overline{(1+i)}P$ on sheet one, and $L=4^n2^{e+s'}$. Then $T=L B(X')$. All its coordinates are zero modulo $2L$ for $k'=0$ and all are $L$ modulo $2L$ for $k'=1,2$. In the latter two cases their sum is respectively zero or $2L$ modulo $4L$. This recovers the exact residue of every prefix without a real normalization.

The six states are minimal for predicting the normalized residue test $k=0$ under all native continuations. Integer inputs $Q_s(R_k)$ for the six representatives in order $(0,0),(0,1),(0,2),(1,0),(1,1),(1,2)$ give the actual vectors $(2,0,0,0),(1,1,1,1),(-1,1,1,1),(2,2,0,0),(0,2,0,2),(-2,0,0,2)$. Test after each single address in order $(2,1,14,7)$. Their four-bit signatures are $0110,1000,0001,1001,0100,0010$, all distinct. Hence no smaller deterministic quotient can predict all of those tests. In particular addresses 1 and 30030 have identical shift on sheet zero but different shifts on sheet one. The same two native operations after a left $1+i$ connector on input $1$ produce respectively $1+k$ and $1+j$, which a subsequent native residue test distinguishes.

The four native shift pairs on the two sheets are $(0,\pm1),(\pm1,0)$, each from sixteen addresses. Thus the native words generate independent $C_3$ translations on the two sheets. The left $1+i$ connector swaps sheets, so the left-extended permutation group has order 18, isomorphic to $S_3\times C_3$. The right $1+i$ connector swaps sheets and negates the residue. The two commuting involutions act on the independent translation coordinates $(A,B)$ by separate signs, giving the group $S_3\times S_3$ of order 36. This is the exact arithmetic quotient of the corresponding $S_4\times S_4$ projective connector action (kernel the two Klein-four subgroups). Adding the half-beat diamond Householder yields the group of order 72 preserving or exchanging the two triples. These actions refer to specified normalized projective residues.

**Literal integer prefixes also read scale.** On a nonzero fixed rational lift keep $h=v_2(N(q))$ itself. Each forward connector increments $h$ and each inverse decrements it, while native letters preserve it. Membership of all coordinates in the dyadic rationals is invariant under these invertible dyadic matrices. If some coordinate has an odd denominator in lowest terms, every literal integer guard fails. For a dyadic input the endpoint is integral exactly when $h>0$, or $h=0$ and $k=0$, by the primitive norm chart above. Apply this to every prefix, including the initial state, to decide literal all-prefix execution. With forward and inverse connectors this height together with $k$ is necessary for arbitrary endpoint continuation: adjust two equal-height states to height zero by copies of the $1+i$ connector or its inverse (preserving $k$), then use a native shift to send just one residue to zero. For unequal heights adjust the larger to zero and the smaller becomes negative. Thus the finite projective quotient and raw integrality are linked by an exact computable scale counter. The word of four left $1+i$ connectors is $-4I$ and has identity ray action. Appending the inverse connector to input $1$ then gives $-2+2i$, whereas appending it to the empty word gives $(1-i)/2$. Only the former passes the integer guard. The 64-gate word algebra therefore retains additional arithmetic data when actual integer prefixes are part of the physical execution.

## Approximating a continuous fiber phase with native words {#ou-fiber-phase-native-word-readouts}

How much can one fixed fiber phase bring two entire lifted paths together? `MODEL / ARGUED` Horizontally lift the direct minor arc $PQ$ and the route $POQ$ through a right corner $O$ on the unit base sphere, starting from the same spinor. Set $a=|PO|$, $b=|OQ|$ with $0<a,b<\pi/2$, and $d=\arccos(\cos a\cos b)$. The base altitude from the corner to the direct arc is $h=\arctan((\cot^2a+\cot^2b)^{-1/2})$. In the standard metric of the unit quaternion sphere, the Fréchet distance under order-preserving retiming and the Hausdorff distance between the images both equal $h_3=\arcsin(\sin(a/2)\sin b/\sin d)$. Pair the corner with its perpendicular foot on the great circle of the direct lift. The nearest feet along the two lifted legs occur in order and their distances are greatest at the corner. The order of the two legs matters when the initial spinor is shared.

If the entire direct lift may be right-multiplied by one constant phase $e^{i\psi}$, the least distance falls to $h/2$. The Hopf projection to the unit base sphere expands distances by at most a factor of two. Adjusting the lift at the base foot to its nearest fiber point to the corner attains that lower bound. [The two horizontal lifts and their phase calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299845774)

A native word that must preserve the Hopf reading pointwise for all inputs has central left factor and right factor commuting with $i$. In the binary tetrahedral group the possible right factors are exactly $1,-1,i,-i$. The available relative phases are therefore multiples of $\pi/2$. For the acute legs above, each nonidentity phase already costs at least $\pi/2>h_3$ at the common start, so the best native adjustment is the identity. With a tunable phase, taking $a=p\epsilon,b=q\epsilon$ gives a saving over the common-start calibration of $p^5q\,\epsilon^3/[16(p^2+q^2)^{3/2}]+O(\epsilon^5)$. [The all-input constraint on native gates and the resolution of a tunable phase](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299950315)

`MODEL` How accurately can the $64$ native gates reproduce a continuous fiber phase $T_a(q)=q(\cos a+i\sin a)$ for $0\le a\le\pi/2$? Allow arbitrary word lengths and use the real operator norm on signed spinors. The closest single word has error $2\sin(\min(a,\pi/2-a)/2)$. On input $1$ every word outputs a Hurwitz unit. These are the $8$ signed coordinate units $\{\pm1,\pm i,\pm j,\pm k\}$ and the $16$ half-integral units $(\pm1\pm i\pm j\pm k)/2$, with four independent signs in the latter expression. The inner product of any of the $24$ possibilities with $\cos a+i\sin a$ is at most $\max(\cos a,\sin a)$. The identity minimizes the error for $0\le a\le\pi/4$, and right multiplication by $i$ minimizes it for $\pi/4\le a\le\pi/2$. At $a=\pi/4$ both give the same error $2\sin(\pi/8)$ on every unit spinor. Gates $1$ then $330$ implement right multiplication by $i$.

If the detector instead averages the signed output vectors over a random choice of words, the smallest operator error is $(\cos a+\sin a-1)/\sqrt2$. Every Hurwitz output $(w,x,y,z)$ of input $1$ satisfies $w+x\le1$. The perpendicular projection of the target onto $w+x=1$ lies on the edge from $1$ to $i$. Mixing the two corresponding right multiplications realizes that projection with the same error for every unit input. A detector that divides the averaged vector by its norm can even reproduce the target direction exactly on every input. Choose the two words with probabilities proportional to $\cos a$ and $\sin a$. The retained norm is then $1/(\cos a+\sin a)$, the greatest possible when the mean must point in the exact target direction for input $1$. Recording this norm distinguishes directional agreement from exact action on each spinor.

### Approximating a fiber phase with native words under Hopf observation {#ou-fiber-phase-hopf-direction-errors}

The single-word and randomized simulations above read signed spinors. Here the target is still right multiplication $T_a$, and each record yields a Hopf direction. The input is uniform over the $24$ Hurwitz spinors, and the word is sampled independently.

The numerical example below uses the [four-center preparation in Chapter 14](ch14-624-channels-and-memory-rank.md). The short-time error uses its [real-part cusp](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) and [signed slope](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-paired-ordinate-sine-derivative).

`MODEL` Averaging the Hopf directions on individual records gives another test of an attempted continuous fiber phase. Use all $24$ Hurwitz input spinors $q$ equally often, with a random native word $W$ chosen independently of the input. Write $h_n(q)=qn\bar q$. Record two correlations,

$$
I=\mathbb E[h_i(Wq)\cdot h_i(q)],\qquad C=\mathbb E[h_j(Wq)\cdot h_k(q)] .
$$

The first reads the preservation of the original fiber axis. The second reads a signed transverse rotation. The attainable pairs for arbitrary mixtures of arbitrary-length native words are exactly $|I|+|C|\le1$.

`ARGUED` For a fixed $Wq=u q\bar v$, averaging over the Hurwitz inputs replaces the left rotation $R_u$ by $(\operatorname{tr}R_u)I_3/3$ in the input frame. On the right the three axes are permuted cyclically up to sign. If $R_{\bar v}$ sends $j$ to $\pm k$, it carries $i$ away from the $i$ axis, so at most one correlation is nonzero for any word. Pure right actions attain $(1,0),(-1,0),(0,1),(0,-1)$, proving the claim by mixing. An exact fiber phase $q\mapsto qe^{ia}$ instead gives $(1,\sin(2a))$. The smallest possible maximum absolute error in these two correlations for a native mixture is $|\sin(2a)|/2$. For $0<a<\pi/2$ it is strictly positive even though the normalized signed-spinor mean in the preceding experiment reproduces the target direction exactly.

`MODEL` A clock using the shared signed ordinate sends $q$ to $qe^{i\gamma t/2}$ on each record. Consider its mean Hopf direction separately for every unit input $q$ and every unit analyzer axis $n$. In the frame of the input rotation $R_q$, the mean action on $n$ fixes $i$ and multiplies the transverse plane as a complex line by $F(t)=A+iB$. A simulator may sample any native word independently of $q,n$. Measure its error by the largest Euclidean difference of the two mean vectors over all $q,n$. If $|A|\le1-2|B|/3$, the smallest possible error is exactly $2|B|/3$.

`ARGUED` To bound the error from below, average the response in the input frame over the $24$ Hurwitz inputs. Let $I$ be the axial entry and $S$ half the difference of the two opposite off-diagonal transverse entries, signed so that the target gives $S=B$. A fixed word gives a tetrahedral rotation times the normalized trace of its left rotation. A right action carrying $j$ to $\pm k$ or $k$ to $\pm j$ has zero axial entry and at most one of those off-diagonal entries is nonzero. Hence $|S|\le(1-I)/2$ for every mixture. An error at most $\epsilon$ requires $I\ge1-\epsilon$ and $|S-B|\le\epsilon$. Conversely put weight $2|B|/3$ on the uniform mixture of the four pure right actions whose transverse skew has sign $B$ and magnitude $1/2$. Their mean has zero axial and diagonal entries and transverse skew of that same signed magnitude. With the remaining weight, mix the identity and right multiplication by $i$ to set the transverse real part to $A$. This attains the bound on the full sphere. For $B=0$ only the last two words are needed.

`CERT` At $t=1/7000$ the full four-center Poisson preparation of width $10^{-5}$ satisfies the real-part condition, and the optimal uniform error lies between $0.6664115762$ and $0.6664115771$. The interval retains each component's central atom and bounds all other signed ordinates by their total mass. The finite-word obstruction and the condition on $A,B$ apply to any phase distribution with that mean.

`ARGUED` The same simulator has an exact optimization for *every* complex mean phase $A+iB$. Put $u=1-|A|$, $b=|B|$ and write $x_+=\max(x,0)$. Its best uniform error is

$$
\min_{0\le f\le\min(1,2b)}\max\left\{ f,\ \sqrt{(f-u)_+^2+(b-f/2)^2}\right\}.
$$

To obtain the lower bound, average in the Hurwitz input frame and average the resulting matrix under conjugation by quarter turns around $i$. These averages preserve the target and cannot increase the operator error. Write $I$ for the resulting axial entry and $C+iS$ for the transverse block. Every native word satisfies $I+2|S|\le1$ and $|C|+2|S|\le1$. Taking $f=2|S|$ gives the displayed lower bound. A value above $2b$ is dominated by reducing it to $2b$. The mixtures just constructed attain every trial value with $I=1-f$, transverse skew of the target sign and the nearest allowed real part.

For a fixed nonzero ordinate $\gamma$, $F(t)=e^{i\gamma t}$ has $u/b\to0$. The optimum error is asymptotic to $2|\gamma t|/\sqrt5$. Indeed the transverse distance is minimized at $f=(4u+2b)/5$ in this regime and exceeds the axial error there. The full signed four-center clock instead has $u$ of order $|t|\log(1/|t|)$ and $b\sim|I'(0)t|$, where $I(t)=\Im F(t)$. Thus for all sufficiently small nonzero $t$ its optimal error is exactly $2|\Im F(t)|/3$. The positive and negative zero weights differ by $O(|\gamma|^{-3})$ in each remote pair, giving the finite signed slope. The change in the native simulation error depends on how the spectral law approaches the real point $1$.

`ARGUED` For the input-frame average used above, how many different native preparations are necessary? Overall spinor sign does not change its rotation, so combine antipodal inputs from the $24$ Hurwitz units into $12$ rays. Suppose the average of $R_q^T M R_q$ is required to equal $(\operatorname{tr} M)I_3/3$ for every real matrix $M$. Then **every one of the twelve rays must have weight $1/12$**. Each ray acts on coordinates by one of three cyclic permutations with one of four sign patterns of product $1$. The tests on diagonal matrix units require total weight $1/3$ in each permutation. For an off-diagonal matrix unit each permutation contributes to its own entry. Its sign is a product of two signs, equal to the third sign. The tests therefore require three vanishing weighted sign sums in each permutation. Inverting these sums together with the total weight gives four equal probabilities within that permutation.

This calibration has a sharp finite tolerance. If every matrix-unit test is accurate to $\eta$ in each entry, every ray probability differs from $1/12$ by at most $\eta$. Indeed each probability is one quarter of the permutation weight plus its three appropriately signed sums, all four terms enclosed to accuracy $\eta$. Omitting one ray therefore costs at least $1/12$ in some tested entry. The bound is attained by leaving the other three weights in its permutation unchanged and distributing the missing mass equally among the eight rays of the other two permutations. This minimum concerns a single distribution that calibrates the entire conjugation average.

### Calibration on real spinor rays {#ou-fiber-real-spinor-ray-calibration}

[Calibration on real spinor rays](appendix-a-native-frame-return-tests.md#ou-return-real-spinor-ray-calibration).

## Recovering a relative phase through a hidden native word {#ou-fiber-hidden-native-phase}

`MODEL` In the registered quaternion comparison, prepare fresh copies of $q_D=q$ and $q_B=q\exp(i\beta/2)$ with a common but unknown unit spinor $q$. Take the fixed alphabet $\beta\in\{0,\pi,+\alpha,-\alpha\}$, $0<\alpha\le\pi/2$. Before one shared hidden native gate word $G(z)=az\bar b$, choose a pure-right native tag $t$ and a candidate endpoint. The only report is the oriented vector $H_i(G(q_Dt))$ or $H_i(G(q_Bt))$ in a common output frame. For each report allow arbitrary additive Euclidean error at most $\eta$. The best uniform error threshold is $\eta<\sin(\alpha/4)$ for the signed sine or for the full relative phase pair. In this range four and five exposures, respectively, are sufficient and necessary in the worst case, even with adaptive tag selection.

`ARGUED` Let $(e_0,e_1,e_2)=(i,j,k)$ and $R_z$ denote quaternion conjugation by $z$. The projective Hurwitz group acts on these axes by cyclic permutations with even sign changes. Write each tag as $R_t e_l=s_t(l)e_{l+p(t)}$, with indices modulo three. For the hidden pulled-back axis $R_b^{-1}i=\sigma e_l$, put $M=\sigma R_{a q}$. The exact raw reports are

$$
D_t=s_t(l)M e_{l+p(t)},\qquad B_t=s_t(l)M R_i(\beta)e_{l+p(t)},
$$

where $R_i(\beta)$ is the rotation of signed angle $\beta$ about $i$. Every $l$ and orthogonal frame $M\in O(3)$ are jointly attainable, by choosing $\sigma=\det M$, an appropriate native pulled-back axis and a lift of $\sigma M$ to a unit quaternion. This keeps the dependence of each tag sign on the hidden axis.

Use the three cyclic tags $u^p$, $p=0,1,2$, $u=(1+i+j+k)/2$, with the empty word for $p=0$ and chronological address pairs $(30030,1001)$ and $(1,30)$ for $p=1,2$. The first pair gives $-u$ on the right, with its sign invisible to the Hopf readout. Abbreviate their reports by $D_p,B_p$. The three entries $(D_1\cdot B_0,D_0\cdot B_2,-D_1\cdot B_2)$ are $(0,0,\sin\beta)$, $(\sin\beta,0,0)$ or $(0,\sin\beta,0)$ as $l$ varies. Their sum recovers the sine from four exposures. A fifth exposure $B_1$ gives the cosine as $\min(D_0\cdot B_0,D_1\cdot B_1)$, since at least one of the two queried axes is transverse.

Normalize each noisy vector to unit length. Its angular error is at most $\arcsin\eta$ by the distance to its positive ray. A signed pair angle then has error at most $2\arcsin\eta$. The three sine-bearing angles ideally lie in $\{\pi/2-\alpha,\pi/2,\pi/2+\alpha\}$. Below the stated threshold nearest-level rounding recovers all three ideal values. A nonzero recovered sine determines the phase label. For zero sine, the fifth exposure distinguishes zero from $\pi$ by the maximum of the two same-tag angles, which is either zero or $\pi$ before noise.

For the exposure lower bound, reserve three observed orthogonal unit vectors indexed by the cyclic positions. Answer a query at a globally new position with its reserved vector. Leave $l$ free until a cyclic position is repeated at one endpoint or a position is shared across endpoints. In the first case fix the first queried position as axial, and in the second fix the shared position as axial. The prior distinct-axis responses can be realized for any such $l$. A repeated position now reports its previous vector multiplied by the known sign ratio $s_{\rm new}(l)s_{\rm old}(l)$. Sharing the axial position across endpoints uses the same sign ratio. All new positions still receive their reserved vectors.

With three queries across the two endpoints, this rule can make an endpoint's only cyclic position axial. Changing $\beta$ between $+\alpha$ and $-\alpha$ while holding the other endpoint's frame fixed gives identical replies. Replies from just one endpoint also admit both phases. Thus sine recovery requires four. With four queries and no shared transverse position, the transcript at phase zero is also realized at phase $\pi$ by changing the signs of the unobserved frame axes. Concretely choose a diagonal orthogonal correction equal to $+1$ on every axis queried at $D$, and equal to its entry in $R_i(\pi)$ on every axis queried at $B$. These assignments agree on shared axial positions. A shared transverse position can first occur only at query four, since the prior lock of $l$ consumed a repeat or a share. In that case the earlier responses involve only the axial direction and that transverse direction. Reflect the frame across their plane and replace $\alpha$ by $-\alpha$. This preserves the earlier observations and the final transverse observation after rotation. All changed frames are attainable in the hidden model, so these pairs of hypotheses also give identical adaptive transcripts. Full phase recovery therefore needs five exposures.

At the noise boundary there is a common transcript for every possible tag. Use the same hidden word and one initial $q_0$. Compare $q_D=q_B=q_0$ at phase zero with $q_D=q_0e^{-i\alpha/4}$ and $q_B=q_0e^{i\alpha/4}$ at phase $\alpha$. Each ideal report changes by a spatial rotation of magnitude $\alpha/2$ about the same registered axis, so the Euclidean difference is at most $2\sin(\alpha/4)$. Its midpoint is a valid report for both hypotheses when $\eta\ge\sin(\alpha/4)$. Their sine and full phases differ, proving the threshold even with arbitrarily many repeat exposures. The resulting signed value can be passed to the calibrated fixed RH Fejér readout when its independent zero law and lag command are available.

Which side of a single continuation gate carries the prime clock? Fix the Hopf readout $H_i(q)=qi\bar q$ and write the right trigram as $b=(1+si+tj+uk)/2$. With the left rotation undone, the pulled-back axis $\bar b i b=((st-u)j+(su+t)k)/2$ lies at one of the four vertices $j,k,-j,-k$, two trigrams per vertex. For uniform right trigrams with their labels erased, the transverse quarter-turn between the octant routes preserves the whole square law. If the right trigrams instead come from the cosine signs of $7,11,13$ at the first $100000$ tabulated positive zero ordinates, the total variation after a quarter-turn is $5447/100000$. [Square enumeration and zero-table calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294007564)

To isolate individual prime terms in the first moment, sample the six signs independently conditional on the positive ordinate $\gamma$, with respective means $\cos(\gamma\log p)$ for $p=2,3,5,7,11,13$. Use the critical-line location from [@thm-ou-ch03-imported-rh] and count zeros with analytic multiplicity. The conditional right-axis mean contains single-frequency and product terms from $7,11,13$. Landau's fixed-argument formula removes the products from the height sum scaled by $2\pi/T$, leaving the limit $w=(\log13)j/(2\sqrt{13})-(\log11)k/(2\sqrt{11})$. Here $N(T)$ counts positive zeros through $T$ with multiplicity. When the statistic is an ordinary mean for a uniform draw from those $N(T)$ heights, the corresponding multiplier is $L_T=2\pi N(T)/T$. Apply $L_T$ also to each class-conditional population mean below. Erasing the left trigram removes this leading vector because its eight rotations sum to zero. Retain the bit that marks one left trigram $a_0$, with signed weights $+1,-1$ for the two outcomes. The resulting scaled first moment tends to $R_{a_0}R_qw/4$. Taking the squared norms of the two limiting scaled conditional mean vectors and weighting them by the class probabilities gives $\|R_qw\|^2/7$, since the other seven rotations sum to $-R_{a_0}$. Retaining the first two left bits instead gives $\|R_qw\|^2/2$ in the same squared measure. [Prime terms and signed first moment](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294007564) · [Squared conditional signal](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294081712)

### A smoothed prime-power window for a same-clock gate comparison {#ou-same-clock-prime-gate-pairings}

The single-gate example kept a tag from one side. Suppose instead that two preparations report the same time and give each side the same distribution of tags. Can a directed reading still distinguish how the sides were paired?

**Clock and readout (`MODEL`).** Start every trial at the unit rotor $1$. Use left labels $(1,10)$ and right labels $(7,13)$ in that order, with their product giving the gate address $N$. As in §38.18.4, divisibility by $2,3,5$ and $7,11,13$ gives the left and right trigrams. A divisor contributes $+1$, and its absence contributes $-1$. For each sign triple $\sigma$, set $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. In the ternary transfer $[x,y,z]=xy^{-1}z$ on rational unit rotors, the gate first applies $[u_L,1,q]$ and then sends the result $x$ to $[x,u_R,1]$. This gives $q\mapsto u_Lq\bar u_R$. Traverse the short great-circle arc from $1$ to the gate output on the unit $S^3$ at the same angular speed $v>0$ in each cell. The round metric and these paths specify the clock here. Proper time on the actual arc body and timing along a two-leg orthogonal route require their own paths and metrics. [Bilateral gate encoding (§38.18.4)](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) · [Ternary comparison transfer (§1.3)](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/omega-math/en/ch01-axiom-omega-and-cic.md#def-ch01-axiom-omega) · [One and two orthogonal turns (§15.5.2)](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2)

**Four gate products (`ARGUED`).** Write $H_n(q)=qn\bar q$ and fix $d=(i+j)/\sqrt2$. Using $(2,0,0,0)$ as the integer representative of the input, each coordinate in the gate numerator is $\pm4$, so all four gates pass the divisibility test by $4$. Normalizing gives the outputs below. Each has real part $1/2$, so every trial takes $\arccos(1/2)/v=\pi/(3v)$.

| Cell $(a,b)$ | Address $N$ | Coordinates of $2q_N$ | $k\cdot H_k$ | $d\cdot H_d$ | $i\cdot H_k$ |
| --- | ---: | --- | ---: | ---: | ---: |
| $(0,0)$ | $7$ | $(1,-1,1,-1)$ | $0$ | $-1/2$ | $+1$ |
| $(0,1)$ | $13$ | $(1,1,-1,-1)$ | $0$ | $-1/2$ | $-1$ |
| $(1,0)$ | $70$ | $(1,-1,-1,1)$ | $0$ | $1/2$ | $-1$ |
| $(1,1)$ | $130$ | $(1,1,1,1)$ | $0$ | $1/2$ | $+1$ |

For example, the first cell uses $u_L=(1-i-j-k)/2$ and $u_R=(1+i-j-k)/2$. Then $q_7=u_L\bar u_R=(1-i+j-k)/2$, and conjugation sends $k$ to $i$ and $i+j$ to $-j-k$. The other three rows use the same multiplication.

**Pairing (`MODEL / ARGUED`).** Draw an initial cell $(a,b)$ with probability $w_N/Z$ from the window below, where $Z$ is the sum of the four weights. Independently draw a fair bit $F$. The positive preparation executes the gate in cell $(a\oplus F,b\oplus F)$ and the negative preparation executes the gate in cell $(a\oplus F,b\oplus F\oplus1)$. Conditional on any initial cell, each output side is uniform. Flipping both bits preserves the parity of $a+b$, and the extra flip reverses it. Put

$$
Z=w_7+w_{13}+w_{70}+w_{130},\qquad
D=w_7-w_{13}-w_{70}+w_{130},\qquad M=D/Z .
$$

In the positive preparation, each diagonal cell has probability $(1+M)/4$ and each off-diagonal cell has probability $(1-M)/4$. The negative preparation swaps the two probabilities. The control redraws the two uniform marginals independently, giving probability $1/4$ to every cell. In all three cases, the first self-projection is always $0$ and the second takes $\pm1/2$ equally often. The third reading has means $M,-M,0$, respectively. Even strictly positive weights can give $D=0$. The row-major weights $(1,2,3,4)$ give three identical laws.

In this table $H_k$ takes the directed values $+i,-i$. The two values are in the same projective class under `RayEquiv`, and squaring each reading gives $(i\cdot H_k)^2=1$ in every cell. Changing the sign of the entire rotor leaves $H_k$ unchanged. Rotating the analyzer from $i$ to $\cos\theta\,i+\sin\theta\,j$ multiplies all three directed means by $\cos\theta$. They all vanish at $\theta=\pi/2$.

**Four window weights (`MODEL / ARGUED`).** Weighting the addresses directly by $\Lambda(N)$ removes $70,130$, so before flipping, the left marginal is concentrated at one label. Use the residue convention of §38.18.4 to take the least prime $p_N\equiv N\pmod{71}$. These primes are $(7,13,283,59)$ in row order. Set $b_0=1/3200$ and let $U$ be the uniform density on $[-b_0,b_0]$. Let $\eta$ be the even smooth bump proportional to $\exp(-1/(1-(2x/b_0)^2))$ for $|x|<b_0/2$, zero elsewhere, with integral $1$. Define

$$
g=\mathbf1_{[-9b_0,9b_0]}*U^{*8}*\eta,\qquad
f_p(u)=g(u-\log p),\qquad W(u)=\sum_N f_{p_N}(u).
$$

The function $g$ equals $1$ for $|u|\le b_0/2$, has support of half-width $17.5b_0$, and integrates to $18b_0$. Route the part of $W$ in $|u-\log p_N|<18b_0$ to gate address $N$. The gate still reads divisibility bits from $N$. The four routing intervals are disjoint. Put $r=18b_0$ and enclose the integer range of each interval by $[p(1-r),p/(1-r)]$. Enumerating all prime powers $n\le285$ leaves just the representative $p$ in each interval. Thus $w_N=\sum_{n\ge2}\Lambda(n)f_{p_N}(\log n)/\sqrt n=\log p_N/\sqrt{p_N}$.

**Evaluating the same window from zeros (`ARGUED`).** Write $F_p(z)=\int f_p(u)e^{zu}\,du$ and $h_p(t)=\operatorname{Re}F_p(it)$. Use $w_p$ for the weight at representative $p$. Classical RH gives the critical-line form $1/2+i\gamma$ of the nontrivial zeros. By conjugate symmetry and $\zeta(1/2)\ne0$, applying the positive-half-line Guinand–Weil identity to $f_p$ gives

$$
\begin{aligned}
w_p &= B_p-2\sum_{\gamma>0}m_\gamma h_p(\gamma),\\
B_p &= \int f_p(u)\left[2\cosh(u/2)-\frac{e^{-u/2}}{1-e^{-2u}}\right]du\\
&=F_p(1/2)-\sum_{k\ge1}F_p(-1/2-2k).
\end{aligned}
$$

Here $m_\gamma$ is analytic multiplicity. The first term of the gamma kernel's geometric series cancels $F_p(-1/2)$. Keeping $k\le16$ leaves a remainder of at most $(18b_0)6^{-34}/(1-6^{-2})$, since $u>\log 6$ on the support. See [@thm-ou-ch03-imported-rh] and the [smooth-test identity in G.5.2](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes).

Convolution gives $h_p(t)=\cos(t\log p)(2\sin(9b_0t)/t)\operatorname{sinc}(b_0t)^8\widehat\eta(t)$, with $\operatorname{sinc}(x)=\sin(x)/x$ extended continuously at zero and $\widehat\eta(t)=\int\eta(u)\cos(tu)\,du$. Since $|\widehat\eta|\le1$, for $|t|>T>0$ we have $|h_p(t)|\le2\cdot3200^8/|t|^9$. On the critical line the two-sided first Li mass, counted with multiplicity, is $L=2+\gamma_E-\log(4\pi)$, where $\gamma_E$ is Euler's constant. Subtract the finite mass and multiply the remainder by the decreasing envelope at $T$. This bounds the omitted zero terms by

$$
E_T=\frac{2\cdot3200^8(T^2+1/4)}{T^9}
\left[L-2\sum_{0<\gamma\le T}\frac{m_\gamma}{\gamma^2+1/4}\right].
$$

[Frozen first Li mass identity](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum)

**Interval calculation (`CERT`).** Take $T=32768$. With Python-flint 0.9.0 and FLINT 3.6.0, `arb.zeta_nzeros` counts $39424$ positive zeros with multiplicity. Starting at index $1$, enclose the first $39425$ positive ordinates with `acb.zeta_zeros` at $72$ bits in batches of at most $2048$. The intervals are strictly disjoint, the real parts are all $1/2$, and the last two ordinates are approximately $32767.37149755632$ and $32768.06722190967$, strictly bracketing the cutoff. The number of distinct enclosures below the cutoff equals the count with multiplicity, so all enclosed roots below it are simple. The remaining first Li mass lies in $(9.28601846476108,9.28601846476110)\times10^{-5}$, giving $E_T<5.0340\times10^{-8}$. [FLINT 3.6.0 zero routines](https://github.com/flintlib/flint/tree/v3.6.0/src/acb_dirichlet) · [Python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

Evaluate the finite sum with $112$-bit Arb arithmetic. For $j=0,\ldots,24$, integrate $x^{2j}\exp(1/(x^2-1))$ from $0$ to $127/128$ with `acb.integral` at absolute and relative tolerances $2^{-90}$. The remaining endpoint integral is at most $e^{-16384/255}/128<2^{-98}$. Widen each interval by $2^{-98}$ to enclose the full moment $I_j$. Evaluate $\widehat\eta(t)$ using $P(z)=\sum_{j=0}^{24}(I_j/I_0)z^j/(2j)!$ at $z=-(b_0t/2)^2$. For $F_p(\lambda)$ use

$$
F_p(\lambda)=p^\lambda\frac{2\sinh(9b_0\lambda)}{\lambda}
\left(\frac{\sinh(b_0\lambda)}{b_0\lambda}\right)^8
\int\eta(u)\cosh(\lambda u)\,du .
$$

Enclose the last integral with $P((b_0\lambda/2)^2)$. Widen both kinds of polynomial evaluations by $2^{-70}$, which covers the Taylor remainder bounded by $512\cdot 6^{50}/50!$ because the cosine and hyperbolic cosine arguments have magnitude less than $6$. On the finite-zero side, including the gamma integral remainder, all four ball radii are less than $10^{-16}$. All four differ from the independently evaluated prime-side weights by less than $4\times10^{-14}$. Including the omitted zero terms, the total arithmetic error is less than $5.04\times10^{-8}$ per cell. Interval arithmetic on the prime-side values $\log p/\sqrt p$ gives $Z\approx2.313311003947714$ and

$$
0.094824743543422138 < M < 0.094824743543422139 .
$$

**Readout error (`ARGUED`).** With absolute error at most $e$ in each weight and $Z>4e$, the numerator and denominator each change by at most $4e$. Putting the two ratios over a common denominator bounds the mean error by $4e(1+|M|)/(Z-4e)$. For $e=5.04\times10^{-8}$ this is less than $9.6\times10^{-8}$. If the report uses a unit rotor and unit axes with chordal errors at most $\eta_q,\eta_k,\eta_i$ for the rotor, probe $k$ and analyzer $i$, respectively, substituting each in turn bounds the additional scalar error by $2\eta_q+\eta_k+\eta_i$. For instance, if the remaining direction, preparation and mean estimation errors total at most $0.02$ per report, the ideal gap $M$ between the positive preparation and the independent control exceeds four times the total error radius per report. The two report intervals are then separated by more than twice that radius. The $0.02$ is a prescribed budget. Timing, probe directions and joint sampling still require calibration in the same physical preparation.

### Two continuation readings with a shared ordinate {#ou-native-continuations-shared-ordinate}

`MODEL / ARGUED` When the two readings share an ordinate, their dot product retains the spherical excess even after both gate addresses are erased. Horizontally lift the direct arc and its right-corner alternative from the same spinor, giving end states $q_D$ and $q_D\exp(iE/2)$. Use the [critical-line conclusion of classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and draw a positive ordinate $\gamma$ uniformly with multiplicity up to $T$. Conditional on that ordinate, draw six independent signs per gate with means $\cos(\gamma\log p)$, using $(2,3,5)$ on the left and $(7,11,13)$ on the right. Draw the two gates independently conditional on the same $\gamma$. Apply the first to the direct lift and the second to the test lift, then take the dot product of the resulting Hopf unit vectors. At a fixed direct frame its limiting mean is $(9/64)\cos E$. On the octant the direct baseline therefore tends to $9/64$ and the direct-versus-corner mean to zero. A fresh ordinate for each gate instead makes their mean dot product tend to zero.

To detect a small angle to first order, add a positive quarter turn to the test spinor. Fix $P,Q,\lambda>0$ and take leg lengths $P\epsilon,Q\epsilon$, where $\epsilon=\lambda\gamma/(\gamma^2+1/4)$. Use the orientation $\tan(E_\gamma/2)=\tan(P\epsilon/2)\tan(Q\epsilon/2)$ and a smooth direct frame with a limit as the legs shrink. Average with multiplicity over $T\le\gamma<2T$ and subtract the corner mean from the direct baseline at the same quarter-turn control. Multiplying the difference by $T^2$ gives the limit $9PQ\lambda^2/256$. This response uses the shared ordinate and the additional phase. [Conditional gate moments, quarter-turn control and octave computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298546612)

With a fixed instrument error, how many readings resolve the small turn? Calibrate the direct frame to the identity at each height and write the dot product as $a\cos E+b\sin E$. After drawing the addresses, toss one independent fair coin shared by both gates. On heads, flip the last two signs of each address whose six signs have positive product. On tails leave both addresses alone. Before applying the involution the two sine readings can have unequal weights at finite cutoff. For example, in the identity direct frame at $T=23$, the mean sine coefficient over the first two positive zeros is about $0.0240383$. [Independent two-zero calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300055461) The involution preserves $a$ and reverses $b$ for every pair. Averaging over the coin therefore balances the two sine readings at each actual ordinate. When the involution is applied, it costs at most two flips per address and one on average for uniform addresses. Both costs are minimal among simultaneous bijections that preserve every cosine coefficient and reverse every sine coefficient.

`MODEL / ARGUED` Put $\kappa=PQ\lambda^2/2$. Sample zeros uniformly with replacement from the octave $[T,2T)$, counting multiplicities. Prepare each pair independently and add independent Gaussian error of fixed standard deviation $\sigma>0$ to the scalar reading. The recorded data may include the ordinate. Erase the addresses, the coin and the individual flips. The direct-minus-corner mean difference satisfies $T^4\Delta_0\to21\kappa^2/1024$ at zero control and $T^2\Delta_+\to9\kappa/128$ at a positive quarter-turn. A fixed testing advantage requires $\Theta(T^8)$ independent readings at zero control and $\Theta(T^4)$ at quarter control. Thresholding the sample mean midway between the two expectations gives the upper bounds. At zero control, mirror symmetry cancels the first-order density change, giving one-sample relative entropy $O(E_\gamma^4)$. At quarter control it is $O(E_\gamma^2)$. Relative entropy adds over the independent samples, yielding the corresponding lower bounds. [Mirror control, optimal flip counts and finite-height replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299009577)

`MODEL / ARGUED` Can the instrument detect a turn of known angle $0<E\le\pi$ in an unknown frame if each trial supplies two quadratures from each route? Work at one fixed ordinate. Write $v_\phi=(\cos\phi,\sin\phi)$ and let $R_E$ rotate the readout plane by $E$. The amplitude $r>0$ and unknown orientation $\phi$ are fixed across $N$ independent trials. Without a turn the two routes both have mean $rv_\phi$. With a turn their means are $rv_\phi$ and $rR_Ev_\phi$. Add independent centered Gaussian noise of variance $\sigma^2$ to each coordinate of each route. Let $X,Y$ be the reference and target sample means. Declaring a turn when $Y\cdot(R_E-I)X>0$ minimizes the worst-case error probability. The likelihood averaged over a uniform orientation increases with $\|X+R_{-\delta}Y\|$ for each candidate angle $\delta=0,E$. Subtracting the two squared norms gives the decision rule. Its two error probabilities coincide and are invariant under a common frame rotation.

Put $S=Nr^2/\sigma^2$ and $s=\sin(E/2)$. The matrix $B=(R_E-I)/(2s)$ is orthogonal, so $(Y+BX)/\sqrt2$ and $(Y-BX)/\sqrt2$ are independent Gaussian vectors. Comparing their squared lengths gives error probability $\Pr\{U>V\}$ for independent noncentral chi-squares $U\sim\chi^2_2(S(1-s))$ and $V\sim\chi^2_2(S(1+s))$. For $E=\pi/2$ and $S=4$, the error is about $0.1639075$. The minimum squared distance between the two sets of joint means is $4r^2[1-\cos(E/2)]$, giving large-sample error exponent $r^2\sin^2(E/4)/\sigma^2$ per observed pair. With a known reference orientation the simple-hypothesis exponent is $r^2\sin^2(E/2)/(2\sigma^2)$. In the critical-line height model here, $E_\gamma\sim\kappa/\gamma^2$, giving a leading exponent of $r^2\kappa^2/(16\sigma^2\gamma^4)$ per pair with a noisy reference. [Finite-sample test, exponent, and numerical calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301235480)

A tagged scalar population mean with nonzero response can also measure the signed transport angle. Suppose both routes share $r(t)=o+A\cos t+B\sin t$, with $A^2+B^2>0$ and stationary bias, gain and mounting phase. If a sampled right trigram can be rewritten before the gate is applied, one programmed native gate per trial realizes each of the four observed phases. Put $P(s,t,u)=(s,-u,t)$. In the preceding right-axis formula, $P$ sends the coordinates $(J,K)$ to $(-K,J)$. Keep the same underlying sampling law, left trigram and original left tag, and apply $P^m(s,t,u)$ on the right to rotate that axis by $m\pi/2$. Each signed quarter-turn changes exactly one bit. With opaque, immutable addresses, the eight right trigrams generate $24$ Hurwitz units. Only $\{\pm1,\pm i\}$ commute with $i$, giving pure fiber phases $0,\pi\bmod 2\pi$. A calibrated external phase shifter or the holonomy of an oriented octant loop and its reverse can then supply the additional pure fiber phase $q\mapsto q\exp(i\theta/2)$ at $\theta=\pm\pi/2$. [Address-by-address programmable-gate calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294771014)

Read $x=r(0),y=r(\pi/2)$ on the direct route and $z=r(E)$ on the broken one. If $|z-y|\ge|z-x|$, take $w=r(E+\pi/2)$ and set $(x_0,y_0)=(x,y)$. Otherwise take $w=r(E-\pi/2)$ and set $(x_0,y_0)=(y,x)$. Put $V=y_0+w-x_0-z$ and $U=z+w-x_0-y_0$. If $V^2+U^2>0$, the pair $(V^2-U^2,2VU)/(V^2+U^2)$ gives $(\cos\delta,\sin\delta)$, with $\delta=E$ in the first branch and $\delta=\pi/2-E$ in the second. If the selected branch gives $U=V=0$, all four readings agree and $E=0\bmod 2\pi$. Four adaptively chosen exact population means therefore recover the signed angle on the full circle. Three adaptive settings are insufficient, and the minimum for predetermined settings is five. [Identifiability lower bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294460374) · [Four quarter-turn settings and exact rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294551316)

::: {.theorem #thm-ou-native-adaptive-quarter-readout title="Four adaptive quadrature readings identify an oriented rotation" lean="D5/S3/Observer/Tomography/AdaptiveQuarterObserver.trace_identifies"}
Let $x,y,z,w$ be four readings in a linearly ordered commutative ring. A fit of the coordinates $(c,s)$ consists of $o,a,b$ with $a^2+b^2>0$, $c^2+s^2=1$, $x=o+a$, $y=o+b$ and $z=o+ac+bs$. It also requires $w=o+bc-as$ if $|z-x|\le|z-y|$, and $w=o+as-bc$ otherwise. Any two fits to the four readings give the same $(c,s)$.
:::

::: proof
In the first branch use $V,U$ above. The unit-circle identity gives $(V^2+U^2)c=V^2-U^2$ and $(V^2+U^2)s=2VU$. If $V^2+U^2>0$, cancel the common factor to compare the two fits. The other branch exchanges the reference readings and the corresponding rotation coordinates. When both auxiliary quantities vanish, the branch rule forces a constant record, and positive response energy forces $(c,s)=(1,0)$. The full proof is checked by the Lean kernel.
:::

## Raw-clock histories of the same native process {#ou-native-clock-history-identification}

`ARGUED` Under the observation contract for the [persistent native kernel and posterior](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail), a finite record, an exact population law and an infinite history have different identifying power. Use the same $G$-orbit $O$, finite duration set $T_O$, original address multiplicities $c_O(t)$, positive weights and fixed effective mark $z=\kappa\lambda$. Record complete rays and individual raw clocks, without preparing the same geometric point afresh or resampling the mark. The [complete classification and invariance](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure) of $\mathcal E$ determine every strictness condition below.

**A finite legal record never determines the mark.** At every finite supported mark, every original legal edge has strictly positive probability. Each finite legal record therefore has positive likelihood at every supported mark, giving $\pi_n(\lambda)>0$. With at least two marks, this refutes the assertion that every finite exact ray/raw-clock record uniquely determines its persistent ordinate. Even if an observer chooses when to stop from the observed history, a finite stopping prefix has positive probability under other marks and triggers the same stopping decision. Conditional on the initial ray, the countably many finite stopping prefixes thus cannot give a zero-error mark certificate. Single-step conditional distributions may nevertheless differ: statistical identifiability does not identify a parameter from a finite random realization.

**An exact conditional population law identifies the effective mark.** On a nonexceptional orbit choose distinct durations $t_1,t_2$ and put $b_j=c_O(t_j)w(e^{-t_j})$. If the exact conditional duration probabilities $f_j=f_{O,z}(t_j)$ for one fixed mark are known, then

$$
z=\frac{\log(f_1b_2/(f_2b_1))}{t_2-t_1}.
$$

This inverts the probability ratio of the original finite exponential family. For individual address probabilities omit $c_O$; for successor-ray probabilities use their address multiplicities. Known $\kappa$ then gives $\lambda$ by division. A population row already mixed over hidden marks of different paths is not the conditional row of an individual path and does not assign that path's realized mark. On $\mathcal E$ every future law is mark-independent, so even exact population knowledge cannot distinguish the marks.

**Infinite raw clocks identify the mark almost surely.** On one fixed nonexceptional orbit put

$$
m_O(z)=\sum_{t\in T_O}t f_{O,z}(t)=-\frac{d}{dz}\log D_O(z).
$$

Direct differentiation of the finite sum gives $m_O'(z)=-\operatorname{Var}_{O,z}(\tau)<0$. Thus $m_O$ is continuous and strictly decreasing. The conjugation symmetry already proved says that the next duration has the same $f_{O,z}$ law given the entire past and mark. Iterating conditional probabilities proves conditional IID sampling for every initial point, without irreducibility or recurrence to a state.

To justify the limiting passage explicitly, take bounded independent centered variables $Z_j=\tau_j-m_O(z)$. Independence and zero means give

$$
\mathbb E\left(\sum_{j=1}^n Z_j\right)^4
=n\mathbb EZ_1^4+3n(n-1)(\mathbb EZ_1^2)^2=O(n^2).
$$

For each fixed $\varepsilon>0$, the fourth-moment Markov inequality makes $\sum_n\Pr(|S_n/n-m_O(z)|>\varepsilon)<\infty$. The probability that any of these events occurs after $N$ is bounded by the corresponding tail sum. Sending $N\to\infty$ excludes infinitely many occurrences. Taking all positive rational $\varepsilon$ simultaneously yields

$$
S_n/n\longrightarrow m_O(z)\quad\text{almost surely}.
$$

Strict monotonicity recovers the unique $z$ and, with known gain, the same persistent $\lambda$. The proof applies separately to every finite supported mark; summing under the original countable prior retains probability one. Infinite history laws for different marks are mutually singular through their different limiting means, although all finite history laws have common support. This is not a claim for every legal infinite word. For example, choose a legal edge on a nonexceptional orbit and alternate its gate and inverse forever. Every finite prefix has positive likelihood at every mark, but the infinite word has probability zero at each mark. Each selected address has probability below one, so probabilities of the repeated prefixes tend to zero; its constant duration does not represent a typical sample.

The original preparation's exception survives the limiting passage. The Hurwitz orbit has 24 rational unit points and minimum height one, hence original mass $24/Z$. On this event every history, however long, is independent of the mark and the posterior stays $p$. Thus unconditional almost-sure recovery under the full rational height preparation is false; the complement on which the almost-sure identification conclusion applies has mass $1-24/Z$. Under the separately specified real Haar preparation the finite set $\mathcal E$ is null, giving the corresponding almost-sure recovery. On each fixed orbit $\min T_O>0$, so infinitely many instructions consume unbounded accumulated raw time. No infinite observation in finite physical time follows.

**Scope of finite-time and stability guarantees.** Let $t_*=\min T_O$, let $\Delta>0$ be the gap to the next duration, and put

$$
B_t=c_O(t)w(e^{-t}),\qquad C_O=\frac{\sum_{t>t_*}B_t}{B_{t_*}}.
$$

The original normalizer gives $\epsilon_z:=\Pr_z(\tau>t_*)\le C_Oe^{-z\Delta}$. Conditional on choosing a minimum-duration address at any state, all such addresses have equal weight, so their selection is uniform and independent of $z$. Couple the original path step by step to this limiting choice. The total-variation distance between the full addressed/ray path laws of length $n$ is at most $n\epsilon_z$. Two marks therefore have path laws at distance at most $n(\epsilon_z+\epsilon_{z'})$. The complete actual zero support is unbounded. For every fixed $n$, two distinct sufficiently high marks consequently have arbitrarily close laws, and optimal equal-prior binary testing success $(1+\mathrm{TV})/2$ approaches $1/2$. No fixed finite sample size gives a uniform nonzero testing advantage over all marks. A fixed raw-clock budget $T$ records at most $\lfloor T/t_*\rfloor+1$ completed or budget-crossing instructions. A budget-stopped record is a function of that finite prefix, so the same obstruction excludes a uniform finite raw-clock budget across the spectrum. The limiting choice serves as a comparison and does not replace the original process at any finite mark.

On a declared compact parameter interval $I\subset(0,\infty)$, continuous positive variance gives $c_I=\min_{z\in I}\operatorname{Var}_{O,z}(\tau)>0$. Put $R=\max T_O-\min T_O$. Taking expectations in $(\tau-\min T_O)(\max T_O-\tau)\ge0$ gives $\operatorname{Var}(\tau)\le(m_O(z)-\min T_O)(\max T_O-m_O(z))\le R^2/4$. Conditional independence then yields, for every $\varepsilon>0$,

$$
\Pr_z\big(|S_n/n-m_O(z)|\ge\varepsilon\big)
\le\frac{R^2}{4n\varepsilon^2}.
$$

If one additionally assumes error at most $\delta$ in each reported duration, the sample-mean error increases to at most $\varepsilon+\delta$. Project the reported mean onto $m_O(I)$ and invert. The mean value theorem bounds the $z$ error by $(\varepsilon+\delta)/c_I$, and the $\lambda$ error by this quantity divided by known $\kappa$. These bounds require true $z\in I$, calibrated relative weights and the declared duration-error contract. They do not control noisy ray reconstruction near guard boundaries. Variance tends to zero as $z\to\infty$, so this inverse bound has no uniform positive variance floor across the full spectrum.

<a id="ou-native-censored-epoch-filter"></a>

**Age censoring of an unfinished instruction.** [The complete filter and identification argument](appendix-h-native-reflection-and-elapsed-time.md#ou-native-censored-epoch-filter-detail)
extends the epoch posterior above to source-holding cuts, distinguishing observed age,
hidden stationary age, finite records and unbounded elapsed time.

Raw-clock histories concern the persistent spectral mark along one random path. The next experiment uses fresh copies of one calibrated input and known continuations to identify an unknown gate action.

<a id="ou-fiber-timed-native-corner-probe"></a>[Shutter timing for one intermediate Hopf reading](appendix-a-native-gate-calibration-and-clocks.md#ou-native-path-shutter-corner-probe).

<a id="ou-four-projective-continuation-readings"></a>[Identifying a gate action from four scalar readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings).

## How do three native right-corner phases determine one Hopf axis? {#ou-fiber-three-scale-corner-axis}

`MODEL` Use the same oriented unit axis $n$ in three independently prepared trials, with common quaternion coordinates $i,j,k$ fixed by left translation and a consistent phase sign. Give both legs of the right corner length $h$, $2h$ and $3h$ in the three respective trials. Start each trial at $q_t=(1+ti+tj+t^2k)/(1+t^2)$, where $t$ is the tangent of half that trial's leg length. The word endpoints of $W_i=(1,33)$ and $W_j=(1,65)$ specify the two short arcs. Close them with the reverse of the direct arc specified by $W_k=(1,14)$. Take the connection $\langle q^{-1}dq,n\rangle$. At leg length $s$ the signed phase integral is $J_n(s)=V(s)\cdot n$, where
$$
V(s)=(f-s\cos s,\ f\cos s-s,\ s\sin s),\qquad
f=\frac{\arccos(\cos^2 s)}{\sqrt{1+\cos^2 s}} .
$$
Even if the detector records only the complex phase $e^{-iJ_n}$, all three integrals lie in $(-\pi,\pi)$ for sufficiently small $h$, uniformly over unit axes. The principal argument then recovers the signed value with the specified convention. [Loop, connection and edge calculation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` Form the matrix $A_h$ with rows $V(mh)^\mathsf{T}$ for $m=1,2,3$. The three readings are $A_h n$. Write $v_r=(1,2^r,3^r)^\mathsf{T}$. In the orthonormal basis $k,(2i-j)/\sqrt5,(i+2j)/\sqrt5$, the edge formula above gives the three columns
$$
h^2v_2+O(h^4),\qquad
\frac{\sqrt5}{3}h^3v_3+O(h^5),\qquad
-\frac{1}{5\sqrt5}h^5v_5+O(h^7).
$$
Since $v_2\times v_3=(36,-18,4)$ and $(v_2\times v_3)\cdot v_5=432$, the determinant satisfies $|\det A_h|\sim144h^{10}/5$. The cross product of the first two columns has order five, and both other column pairs have higher orders. The operator norm of the second exterior power, the product of the two largest singular values, is therefore asymptotic to $(\sqrt5/3)\|v_2\times v_3\|h^5$. Dividing the absolute determinant by that product gives
$$
\sigma_{\min}(A_h)\sim\frac{216}{5\sqrt{2045}}\,h^5 .
$$

Thus the three readings determine $n$ uniquely for every sufficiently small positive $h$. If the three phase integrals have a joint Euclidean error of at most $\varepsilon$, linear inversion has axis error at most $\varepsilon/\sigma_{\min}(A_h)$. Knowing that the axis has unit length still gives the same worst-case error order. Choose a right singular vector $v$ for the smallest singular value and a unit vector $w$ perpendicular to it. The two unit axes $\sqrt{1-r^2}\,w\pm rv$ have readings exactly $2r\sigma_{\min}(A_h)$ apart. At $r=\min(1,\varepsilon/\sigma_{\min}(A_h))$ both allow the same noisy record, giving every estimator a worst-case error of at least $r$. Uniform recovery as $h\to0$ therefore requires and is ensured by $\varepsilon=o(h^5)$. If only two scales $ah,bh$ are retained, their row cross product has leading term $(\sqrt5/3)a^2b^2(b-a)h^5(i+2j)/\sqrt5$. Thus they are independent for sufficiently small positive $h$. The two unit axes along $V(ah)\times V(bh)$ both give two zero readings. This line tends to the line through $i+2j$ as $h\to0$.

`MODEL` If the base scale has rational $t=\tan(h/2)$ with $0<t<2-\sqrt3$, the three preparations use $t$, $2t/(1-t^2)$ and $(3t-t^3)/(1-3t^2)$, all rational and in $(0,1)$. For example, $t=1/20$ gives $40/399$ and $1199/7940$ for the other two settings. This constructs the three initial states, gate endpoints and their inner products exactly. Each initial state is supplied by the preparation. The phase values come from the chosen connection and the signed readout along the arcs.

### Can squared phases from twelve native loops at one scale determine the axis line? {#ou-fiber-tetrahedral-squared-phase-axis}

`MODEL` Keep the detector axis $n$ fixed and prepare twelve conjugates of the preceding right corner with the same leg length $h$. Address $30030$ cycles $i,j,k$. The words $W_i=(1,33)$ and $W_j=(1,65)$ give half-turns about the corresponding axes and generate the even coordinate sign changes. Write $P$ for one of the twelve resulting rotations. For the chosen native conjugation $q\mapsto u q\bar u$, prepare the conjugated initial state and word endpoints and traverse the conjugated short arcs. Conjugation is an isometry, so it preserves leg lengths, endpoint overlaps and logarithmic times. It sends $q^{-1}dq$ to $u(q^{-1}dq)\bar u$, so the loop integral vector becomes $PV(h)$. Rational initial coordinates give rational conjugated endpoints. The experiment rotates each loop with the detector calibration held fixed across trials. Rotating the detector axis along with the loop would preserve every inner product. [Native conjugations and edge convention](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

Suppose the detector reports the square of the real phase integral, $y_P=(n\cdot PV)^2$, where $V=(a,b,c)=V(h)$. A calibrated cosine detector also yields this reading at small phase. With $x=J^2$, the response $2(1-\cos J)=2(1-\cos\sqrt{x})=x+O(x^2)$ has a smooth inverse near zero. These readings require the specified detector response. [Frame readout with seven fixed rays](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)

`ARGUED` Give symmetric matrices the Frobenius norm and the twelve raw readings the Euclidean norm. Set $(\mathcal L_h D)_P=(PV)^\mathsf T D(PV)$. For each cyclic permutation, averaging over its four even sign changes applies one cyclic permutation of $(a^2,b^2,c^2)$ to the diagonal of $D$. If $C$ has these three rows, the map from the diagonal to all twelve readings has the singular values of $2C$. Since $a\sim2h^3/3$, $b\sim-h^3/3$ and $c\sim h^2$, the matrix $C/h^4$ tends to a permutation matrix. All three singular values of the diagonal map are therefore asymptotic to $2h^4$.

Across each group of four readings, the sign functions of the three cross terms are orthogonal to each other and to the constant. Write $E_{ij}$ for a matrix unit. Each off-diagonal basis direction $(E_{ij}+E_{ji})/\sqrt2$ has coefficient $\sqrt2(PV)_i(PV)_j$. Summing its square over the twelve readings gives each of the three off-diagonal columns the same length
$$
\lambda_h=\sqrt{8(a^2b^2+b^2c^2+c^2a^2)}
\sim \frac{2\sqrt{10}}{3}\,h^5 .
$$
These three columns are mutually orthogonal and orthogonal to all diagonal columns. For every sufficiently small $h>0$, the least singular value is therefore exactly $\lambda_h$. The twelve readings determine $nn^\mathsf T$. Its two signed unit representatives give identical data.

Actual axis lines attain this weakest gain. The lines through $(i+j)/\sqrt2$ and $(i-j)/\sqrt2$ have a purely off-diagonal projector difference of Frobenius length $\sqrt2$. Their readings are exactly $\sqrt2\lambda_h$ apart. More generally, the lines through $\cos\beta\,i\pm\sin\beta\,j$ have projector distance $\sqrt2|\sin(2\beta)|$ and reading distance exactly $\lambda_h$ times this value. At total measurement error at most $\varepsilon$, linear inversion estimates the projector with error at most $\varepsilon/\lambda_h$. Any two lines with reading distance at most $2\varepsilon$ allow the same midpoint record. Uniform recovery of the axis line as $h\to0$ is therefore possible precisely when $\varepsilon=o(h^5)$. This bound concerns absolute squared-phase errors on the twelve shrinking loops.

## How much uncertainty does one Hopf direction leave in a signed comparison? {#ou-fiber-clock-signed-score-interval}

`ARGUED` Fix the reference imaginary axis $i$. Keep only $H_i(p),H_i(q)$ for two unit spinor preparations $p,q$, and let $\beta\in[0,\pi]$ be the angle between the two base directions. The signed AXIOM-Ω score is $K=(1+\langle p,q\rangle)/2$. Write the relative spinor as $\bar p q=w+xi+yj+zk$. The dot product on the base is $\cos\beta=2(w^2+x^2)-1$. Moving $q$ on its fiber by right multiplication by $e^{ti}$ preserves the two recorded directions and changes the signed overlap to $w\cos t-x\sin t$. Thus for the given pair of directions the attainable scores form exactly the interval

$$
\frac{1-\cos(\beta/2)}{2}\le K\le\frac{1+\cos(\beta/2)}{2}.
$$

For a single estimate under absolute error, the interval midpoint $1/2$ attains the smallest worst-case error $\cos(\beta/2)/2$. Opposite base directions determine the score $1/2$. Identical directions allow every score from zero to one. If a separate calibration establishes $\langle p,q\rangle\ge m\ge0$, put $M=\cos(\beta/2)\ge m$. The endpoints then become $(1+m)/2,(1+M)/2$ and the smallest worst-case error falls to $(M-m)/4$. For nearby preparations this identifies the additional information needed to obtain a correspondingly small error from one direction: proximity of the signed lifts must also be established.

### Reading a radius from one Hopf direction {#ou-hopf-radius-camera}

Two spinors can point in the same direction on the base sphere while retaining a free fiber phase. Now suppose their base curves are already distinct. How much can a camera see if it records only some coordinates? `MODEL` Fix the instrument's fiber axis, or undo the action of a known right trigram on that axis. Write the outer semicircle at Cayley radius $R$ on the base sphere as $p_c(\phi)=(s\cos\phi,s\sin\phi,c)$, where $c=(1-R^2)/(1+R^2)$, $s=\sqrt{1-c^2}$ and $-\pi/2\le\phi\le\pi/2$. Compare it with the equatorial trajectory $p_0$ at the same progress. Frozen classical RH sets $c=0$ at actual nontrivial zeros. Complex points away from the line serve as calibration inputs.

`ARGUED` Mount one signed probe and let each interpretation choose a fixed mounting orientation. The probe $(1,0,0)$ on the test side and $(s,0,|c|)$ on the equatorial side both read $s\cos\phi$ throughout. If the instrument records the full base direction, the two endpoint separations on the sphere are $\pi-2\arcsin|c|$ and $\pi$. A common report requires a per-frame angular error of at least $\arcsin|c|/2$. Using the same mounting orientation and taking the geodesic midpoint at each time attains the bound.

Now mount two ordered orthogonal probes and measure error by Euclidean distance in the detector plane. With independent orientations, the first common report occurs at per-frame error $c^2/[2(2+\sqrt3s)]$. The equatorial detector plane always contains a horizontal unit direction. Along it the equatorial signal has amplitude one. If the corresponding test probe has vertical component of magnitude $z$, its amplitude is $s\sqrt{1-z^2}$ and its constant offset has magnitude $|c|z$. A half cycle contains both a zero and an absolute extremum of the sinusoidal part. Balancing these constraints at $z=|c|/(2+\sqrt3s)$ allows the other coordinate to agree throughout. Requiring a common mounting orientation raises the two-coordinate threshold to $(1-s)/2$. Whether a change of viewpoint can erase the radius signal depends on the coordinates retained and on whether the two preparations share a calibration. [Per-report lower bounds and attaining orientations](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299897261)

`ARGUED / CERT` If the right trigram can change which fiber axis the instrument reads, the trajectory on the base sphere changes too. Among the eight native right trigrams, two send $i$ to each of the four directions $\pm j,\pm k$. Behind one hidden gate, all four probes yield coplanar points at unit radius. For $0<|c|<1$, the vertical component of a transverse probe varies with $\cos(\delta+c\phi)$, while its horizontal components contain the frequencies $1+c$ and $1-c$. The angle $\delta$ is the unknown fixed initial phase. The highest frequency comes exclusively from the horizontal coordinates, so no affine plane contains the curve. Seven equally spaced exposures suffice to test this, even if the reference chooses its own exposure times. At $c=4/3141$ an interval certificate reduces the required number for the coplanarity test to five. With four exposures the oriented volume changes sign when the initial phase advances by $\pi$, so some phase makes it vanish. Two successive hidden native gates can return the probe to $i$ on the test side and send it to $k$ on the reference side, where the initial phase can set the same latitude. The two half circles of latitude run at the same speed and agree throughout after one fixed rotation. Reporting whether the gate word sends the instrument axis to the parallel or transverse class removes this ambiguity. [Native trigram enumeration, coplanarity and an exact two-letter match](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299986042)

`ARGUED / CERT` The mounting direction offers another choice. The Hurwitz unit core in chapter 14 of *Omega Mathematics* supplies the normalization of the native trigram rotors. For a unit probe $v=(v_1,v_2,v_3)$, conjugation by any native right word acts on the three axes by a signed permutation. The smallest transverse component length it can leave is $\sqrt{1-\max_j v_j^2}$. Mounting the probe along a body diagonal makes this length $\sqrt{2/3}$ for every word, the strongest guarantee among all orientations. A nonzero transverse component leaves the frequency $1+|c|$ in the horizontal coordinates of the calibration curve. Its vertical component still varies with $\delta+c\phi$, so adding an axial component preserves noncoplanarity. Nine equally spaced exposures suffice for native words of any fixed length. The instrument must support an oblique probe or a separate calibration of its mounting direction. [Frozen Hurwitz normalization](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) · [Oblique probe derivation and nine-frame calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300152336)

`ARGUED / CERT` For the shutter experiments below, mount the probe on a body diagonal. Each explanation may choose its own native gate word, laboratory orientation and initial phase, all fixed within a trial. The camera initially records the signed projection onto one fixed detector axis. The two-axis experiment adds a second, perpendicular detector axis. Take a calibration arc with $c=4/3141$. Write $x=0$ at the midpoint and $L=\pi/2$. The detector axis and initial phase can be chosen so that its scalar trace $F(x)$ is even and falls strictly from its peak $F(0)$ to its endpoint value $F(L)$ on the second half. On the unit-radius side, adjusting the latitude and detector axis gives the trace $F(L)+[F(0)-F(L)]\cos y$. Matching equal readings on each half defines a smooth relative clock $y(x)$. The clocks agree at departure, midpoint and arrival. Their relative rate stays between $0.9996129$ and $1.0010411$, and the one-axis recordings agree at every instant. Now record a second channel on the same trial, using the window isolating the prime two at spectral cutoff $Q=4096$, calibrated to read linearly in progress. For this pair of explanations to produce the same window report at every instant, the smallest allowed absolute error per reading is about $1.74\times10^{-7}$. [Relative clock construction, prime-window units and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300649263)

`ARGUED / CERT` Even with two more timing marks, one fixed detector axis can give identical recordings. Project the horizontal and vertical readings onto a unit vector whose tilt matches the readings a quarter of the way through the arc. Symmetry about the midpoint gives agreement at the three-quarter mark as well. At the same $c=4/3141$ the relative clock rate stays between $0.99993437$ and $1.00001663$. Between the five marks, the clocks differ by less than $2.201\times10^{-6}$ of the total duration. Ruling out this pair with the same prime-two window requires an absolute error per window reading of about $4.7\times10^{-9}$ or less. With exact synchronization at every exposure, seven is the minimum for an equally spaced one-axis camera that includes both endpoints. Six photographs can give exactly the same six numbers at the two radii. With seven, the half-sums and half-differences of readings reflected about the midpoint impose incompatible tilts on the same detector axis. At this calibration point the distinction survives an absolute error below $1.1584\times10^{-10}$ in each raw coordinate reading. [Six-frame example, seven-frame calculation and error bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300774264) [Tilt, relative clock and window threshold for five timing marks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300717136)

`ARGUED / CERT` How small an offset can seven readings resolve near the critical radius? For $0<|c|\le1/256$, let $\epsilon_7(c)$ be the smallest absolute error per reading that lets both radii fit the same seven reports. Then $10^{-5}c^2\le\epsilon_7(c)<0.252c^2$. The lower bound comes from imposing the even and odd constraints on the same detector axis. A vertical detector gives the upper bound because the height range it sees changes quadratically with the offset. The largest radius offset this scalar error can hide therefore scales as the square root of the error. [Quadratic error bounds throughout the neighborhood](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300849056) Sufficiently close to the critical radius, even six freely placed exposures can agree under two fixed detector orientations. Interpolation at the six times splits the signal into a constant, the fundamental harmonic and three further components. One initial phase and two detector-axis components can cancel all three. The same neighborhood works for every six-point schedule. [Matching any six chosen exposures](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300987618)

Continuous feedback has the same limit. Suppose six exposures include both endpoints and each new time depends continuously on earlier readings, with times strictly increasing for every admissible history. For each $0<c\le1/780$, fixed mountings exist for the two radii that give identical times and coordinates. The matching reference sinusoid varies continuously with the six times. Feeding its readings back into the shutter rule gives a fixed point that both trials reproduce. With a uniform eight-bit encoding of $[-1,1]$, all six raw coordinates can even lie in bin 23, counting from zero. [The six-exposure limit for feedback](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301787978)

Can five exposures distinguish the radii if the first reading determines the shutter times? Keep both endpoints and the midpoint, and place the other frames at $\pm rL$, with $L=\pi/2$. For every $0<c\le1/780$ and $1/5\le r\le2/3$, the two radii admit fixed mountings that agree on all five readings and start at $-\sqrt{2/3}$. At $c=4/3141$ the inner frames may lie at any $0<r<1$. One may even prescribe any $m\in[0.816,0.832]$ and obtain matching records that both start at $-m$. Whichever $r$ the camera chooses on receiving that value, some pair of mountings completes the same record. [A fixed common first reading](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302286417) · [First readings shared by all inner shutter positions](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303258969)

Now record a second, perpendicular unit axis at the same five instants. At $c=4/3141$ and $1/5\le r\le2/3$, at least one of the ten corresponding true coordinates differs by more than $3.891\times10^{-9}$ between the two radii. Each recorded coordinate can therefore tolerate an absolute error of $1.9455\times10^{-9}$. A single axis can be perpendicular to both the even and odd residuals. For two perpendicular axes to miss both residuals, the residuals must lie on the same normal line. A strict lower bound on their cross product gives the stated resolution. [Two-axis separation and the same-trial prime-window budget](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303258969)

A fine threshold on the first reading allows six exposures to guarantee separation. At $c=4/3141$, prepare two schedules on the unit time interval. The first divides the interval into five equal parts. The second uses $0,1/6,1/3,2/3,5/6,1$. A match requires equal endpoint values, so the first coordinate is the reference sinusoid’s constant term and is constrained by the attainable latitudes. Each schedule then admits only one first-reading magnitude for a match. Select the second schedule if the magnitude exceeds $0.815757654$ and the first otherwise. The rule sends each possible match to the other schedule. The threshold can vary by $9\times10^{-9}$ in either direction. [First-reading magnitudes for the two schedules](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301829181)

The six-exposure switch also depends on coordinate accuracy. With an exact threshold, an absolute error at most $4.990\times10^{-14}$ per frame guarantees separation. At an error allowance of $5.231\times10^{-14}$, the two radii admit mountings that give the same six-frame report. Allowing a threshold setting error of $5\times10^{-9}$ changes these bounds to $2.369\times10^{-14}$ and $2.474\times10^{-14}$, respectively. The latter matching pair uses the largest positive threshold offset. Both instruments select the schedule from the recorded first frame. Each of the other five reported coordinates is the midpoint of the two true values. [Separation bounds and matching six-frame reports](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302415617)

Drive the $Q=4096$ window isolating the prime $2$ by actual progress along the arc during the same trial. Write $t\in[0,1]$ for actual normalized arc progress. Calibrate the window center $u(t)$ in advance so that $R_Q(u(t))=R_Q(-2)+Wt$ throughout the passage, where $W=R_Q(2)-R_Q(-2)>0$. A trigger residual of at most $\eta$ in the raw reading then gives a progress error of at most $\eta/W$. Require every target reading to be reachable within the allowed time, including the first and last exposures. At each exposure the raw window measurement error and the trigger tolerance together may total at most $2.71\times10^{-17}$. The optical error may be as large as $10^{-18}$ and the independent timing error as large as $10^{-19}$ in normalized progress. The two endpoint readings from the actual zero spectrum and a bound on coordinate speed along the arc convert these into a total coordinate error below $2\times10^{-14}$ per frame. [Timing with the prime window](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302072893) · [Conversion to coordinate error](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302141466)

### Which seeds let a bilateral gate continue along the same oriented great circle? {#ou-bilateral-gate-continuation-fibers}

`ARGUED` Write the eight signed body diagonals as unit imaginary quaternions $u_a=(\pm i\pm j\pm k)/\sqrt3$. With $\alpha=\pi/3$, the normalized trigram factor is $r_a=e^{\alpha u_a}=(1+\sqrt3\,u_a)/2$. Starting at any unit seed $X\in S^3$, traverse the two factors of the gate as oriented great-circle arcs. Put $P=r_aX$, $u=\bar X u_aX$ and $v=-u_b$. The first leg is $Xe^{tu}$ and the second is $Pe^{tv}$, each for $0\le t\le\alpha$, ending at $Q=r_aX\bar r_b$. These lengths come from the product factorization. A compiled gate clock or a planar S-arc would require a separate calibration. [Bilateral gates in §15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

At $P$ the incoming and outgoing unit velocities are $Pu$ and $Pv$. The turn angle $\theta\in[0,\pi]$ therefore satisfies $\cos\theta=\zeta=u\cdot v=u_a\cdot H_v(X)$, where $H_v(X)=Xv\bar X$. Extending the first leg another $\alpha$ gives the heap continuation $Q_*=P\bar XP=r_a^2X$. With the seed and the continuation as respective references, the real parts of $\bar XQ=e^{\alpha u}e^{\alpha v}$ and $\bar Q_*Q=e^{-\alpha u}e^{\alpha v}$ give the signed overlaps

$$
s=\langle X,Q\rangle=\frac{1-3\zeta}{4},\qquad
s_*=\langle Q_*,Q\rangle=\frac{1+3\zeta}{4}.
$$

The signed AXIOM-Ω scores for the two references are $(1+s)/2$ and $(1+s_*)/2$. Squaring the overlaps gives the projective fidelities. Their difference determines the turn angle in the round metric.

$$
F=\kappa(X,Q)=\frac{(1-3\zeta)^2}{16},\qquad
F_*=\kappa(Q_*,Q)=\frac{(1+3\zeta)^2}{16},\qquad
\theta=\arccos\!\left(\tfrac43(F_*-F)\right).
$$

With absolute fidelity errors at most $\epsilon,\epsilon_*$ respectively, the estimate $\hat\zeta=\tfrac43(\hat F_*-\hat F)$ has absolute error at most $\Delta=\tfrac43(\epsilon+\epsilon_*)$. Applying arccosine to the right and left endpoints of $[\hat\zeta-\Delta,\hat\zeta+\Delta]\cap[-1,1]$ gives lower and upper bounds on the turn. Same-oriented continuation occurs exactly at $\zeta=1$, where $Q=Q_*$ and $s=-1/2$. The endpoint is orthogonal to the seed exactly at $\zeta=1/3$, a turn of $\arccos(1/3)$. At $X=1$ we have $\zeta=2d_H(a,b)/3-1$, so the two conditions select the $8$ gates with $d_H=3$ and the $24$ with $d_H=2$, respectively.

Conjugating the right factor selects the source axis $v=-u_b$, so the height read along the original axis is $u_a\cdot H_{u_b}(X)=-\zeta$. For example, take $u_a=v=(i+j+k)/\sqrt3$. The seeds $1$ and $i$ have the same fixed-axis reading $H_i(X)=i$. Conjugation by $i$ reverses $j,k$, so the two values of $\zeta$ are $1,-1/3$. Both seeds give $F=1/4$. Their signed overlaps $s$ are $-1/2,+1/2$ and their continuation fidelities $F_*$ are $1,0$.

Choose unit quaternions $A,B$ with $u_a=Ai\bar A$ and $v=Bi\bar B$. Writing $Y=\bar AXB=y_0+y_1i+y_2j+y_3k$ gives $\zeta=i\cdot(Yi\bar Y)=y_0^2+y_1^2-y_2^2-y_3^2$. In these coordinates the plane weights $\kappa_+(Y),\kappa_-(Y)$ of §15.5.3 are the squared radii. They determine the preimage of each latitude.

$$
y_0^2+y_1^2=(1+\zeta)/2,\qquad y_2^2+y_3^2=(1-\zeta)/2.
$$

For $-1<\zeta<1$ the preimage is a product of circles. Zero seed overlap gives the torus with radii $(\sqrt{2/3},\sqrt{1/3})$. Orthogonal leg tangents give $\zeta=0$, the equal-radius Clifford torus. At the poles $\zeta=\pm1$ the products reduce to the two Hopf core circles. The positive pole gives continuation and the negative pole gives retracing. The level $F=1/4$ comprises the continuation circle and the torus with radii interchanged, $(\sqrt{1/3},\sqrt{2/3})$.

Across arbitrary seeds, the three exact tests have different maximum gate counts. Same-oriented continuation reaches $8$, a right angle between the two leg tangents reaches $16$, and zero overlap with the seed reaches $24$. To count targets for one source line, order the absolute coordinates of its rotated image as $a\ge b\ge c\ge0$. The four absolute signed sums before division by $\sqrt3$ are $a+b+c,a+b-c,a-b+c,|a-b-c|$. Zero overlap requires $1/\sqrt3$, so the first sum is excluded. The other three attain that value together only at a body diagonal. Maximizing over all four source lines therefore gives the cube rotations. Outside the cube group, the next largest count is $18$, attained by $192$ projective rotations. Each maps one source to a body diagonal and the other three to images with absolute coordinates $((\sqrt5+1)/(2\sqrt3),(\sqrt5-1)/(2\sqrt3),0)$ up to permutation. After the body-diagonal image is fixed, the other three form one of two directed coordinate cycles, each with three proper assignments.

Orthogonal leg tangents instead require a zero signed sum. A source line contributes at most two signed targets unless its image is a face diagonal, when it contributes four. At most one source line can have a face-diagonal image, by the pairwise dot products. With that image fixed, the three remaining oriented images have azimuths $2\pi/3$ apart. Their orthogonal-target conditions reduce to $\sin t=\pm1/2$ or $\tan t=\pm\sqrt2$ on those azimuths. At most two of the three images give targets, and $t=\pi/6,5\pi/6,3\pi/2$ attains two. Simultaneously reversing source and target doubles the count, yielding $16$. [Exact maxima and equality witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299797851)

The exact counts also differ across the three tests. Continuation permits $0,2,8$ labels and orthogonal leg tangents permit $0,4,8,12,16$. Zero endpoint overlap permits $0,2,4,6,12,18,24$. For the last set, two source images with two target hits force a body-diagonal image through the tetrahedron constraints. With one body-diagonal image the other three images have equal target counts, since a third of a turn about the body diagonal permutes both the three images and the target set. Without a body-diagonal image, a single two-hit source leaves at most one additional target hit, as seen by comparing the eight cone equations modulo $2\pi/3$. Four single hits would define a permutation of the source and target lines. After composing with a cube rotation, the four diagonal constraints on the remaining rotation force a body-diagonal image. This rules out eight labels for zero endpoint overlap. The retained counts are attained. [Exact count sets and constructions](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300102821)

Fix the gate and draw $X$ from normalized Haar measure. Rotation invariance makes $H_v(X)$ uniform on the unit two-sphere. A strip of height $d\zeta$ has area $2\pi\,d\zeta$, so $\zeta$ is uniform on $[-1,1]$ and $s$ on $[-1/2,1]$. For $F=t$, the roots $s=\pm\sqrt t$ that lie in this interval give $\zeta=(1\mp4\sqrt t)/3$, respectively. For $t\ge0$, the CDF is the length of its intersection with $[-\sqrt t,\sqrt t]$ divided by $3/2$. Hence

$$
\Pr(F\le t)=
\begin{cases}
0 & t<0,\\
4\sqrt t/3 & 0\le t\le 1/4,\\
(1+2\sqrt t)/3 & 1/4<t<1,\\
1 & t\ge1.
\end{cases}
$$

The roots coincide at $t=0$. At $t=1/4$ the negative root reaches $-1/2$. Beyond that point only the positive root survives, reaching $1$ at $t=1$. This law assumes Haar seeds. Sampling seeds from Riemann zeros would require its own distributional argument.

Across the $64$ gates, continuation requires $H_v(X)=u_a$. Given one solution $X_0$, the solutions form the great circle $X_0e^{tv}$ because the unit quaternions commuting with $v$ are precisely $e^{tv}$. Simultaneously reversing source and target gives two gate labels on the same circle. Choose one orientation on each of the four source diagonals. Each source axis defines its own Hopf fibration, in which the eight signed targets select eight disjoint fibers. If fibers from different families meet at $X$, their tangent lines $\mathbb R Xv$ and $\mathbb R Xv'$ make angle $\arccos(1/3)$. Thus all $32$ circles are distinct.

A meeting specifies the images of two nonparallel signed axes. Those axes and their cross product determine a proper rotation uniquely from their images, so distinct circles meet in at most one projective point. For each dot product $+1/3$ or $-1/3$ there are $8\cdot3=24$ ordered pairs of signed diagonals. The $3!\,2^2=24$ proper signed coordinate permutations of the cube act freely on each set, since a rotation fixing a pair is the identity. The action is therefore transitive. Every compatible pair of axis correspondences is realized by exactly one cube rotation.

Conversely, each cube rotation selects one target for each of the four source axes, so four circles pass through it. Conjugation sends $X$ and $-X$ to the same rotation, and these are its two lifts. The $24$ projective nodes thus lift to $48$ signed seeds on $S^3$. Transitivity on the eight signed diagonals gives $24/8=3$ projective nodes (six signed points) per circle. Each node contributes three other circles, all distinct across the three nodes. Each circle meets nine others, giving $32\cdot9/2=144$ intersecting pairs. A seed off the circles, on just one circle, or at a node admits $0,2,8$ same-oriented gate labels, respectively.

`ARGUED` Fix a known seed $X$ and write $R=\operatorname{Ad}_X$. Allow a turn of at most $\delta$ between the oriented round arcs at $P$. A gate label $(a,b)$ then passes exactly when $\angle(Rv,u_a)\le\delta$, with $v=-u_b$. Suppose $0\le\delta<\delta_0=\arcsin(1/3)$ and put $\gamma=\arccos(1/3)=\pi/2-\delta_0$. Distinct signed targets are separated by at least $\gamma$. Since $2\delta<2\delta_0=\pi-2\gamma<\gamma$, each signed source can pass for at most one target. Reversing source and target together preserves the turn, so passing labels come in pairs.

Suppose directions on two distinct source lines pass. Reverse one source and its target together if necessary so that the ordered source pair $x,y$ makes angle $\gamma$. Rotation preserves this angle, and the spherical triangle inequality puts the angle of the ordered target pair within $2\delta$ of $\gamma$. The only angles between signed cube diagonals are $0,\gamma,\pi-\gamma,\pi$. The nearest other value is $2\delta_0$ away, so the target angle equals $\gamma$. By the ordered-pair count above, a unique proper cube rotation $C$ takes the two sources to their respective targets. At the endpoint the angles can differ. Choose targets separated by $\pi-\gamma$ and move inward by $\delta_0$ from each end of their shorter arc. The resulting points are $\gamma$ apart, so a proper rotation takes the source pair to them and both turns pass at $\delta=\delta_0$.

Measure $R$ relative to $C$ by the principal rotation angle $\tau\in[0,\pi]$ of $E=C^{-1}R$. This is their distance in $\mathrm{SO}(3)$. For a unit rotation axis $n$ and a unit vector $z$, the component perpendicular to $n$ sweeps out angle $\tau$ on a circle of radius $\sqrt{1-(n\cdot z)^2}$. The chord between the two directions therefore has length

$$
\|Ez-z\|=2\sin\bigl(\angle(Ez,z)/2\bigr)
=2\sin(\tau/2)\sqrt{1-(n\cdot z)^2}.
$$

For $z=x,y$ both chords have length at most $2\sin(\delta/2)$. The matrix $xx^{\mathsf T}+yy^{\mathsf T}$ has eigenvalues $1+1/3,1-1/3$ along $x+y,x-y$, respectively, and vanishes on their orthogonal complement. Hence $(n\cdot x)^2+(n\cdot y)^2\le4/3$, and at least one squared projection is at most $2/3$. The chord formula gives

$$
\tau\le\tau_\delta=2\arcsin\!\left(\sqrt3\sin(\delta/2)\right).
$$

On the short bisector $n=(x+y)/\|x+y\|$, both squared projections equal $2/3$. Taking $E$ to rotate about this axis through $\tau_\delta$ makes both turns for $R=CE$ exactly $\delta$, attaining the bound. For $\delta>0$, equality requires the sum of the squared projections to reach the top eigenvalue $4/3$, so the rotation axis must lie along this bisector. Also $\cos\tau_\delta=3\cos\delta-2>2\sqrt2-2>\cos(\pi/4)$, so $\tau_\delta<\pi/4$. Distinct proper cube rotations are at least $\pi/2$ apart, with equality for a quarter-turn about a face axis relative to the identity. Every other proper cube rotation is thus at distance at least $\pi/2-\tau>\tau$ from $R$, making $C$ uniquely closest.

For any fixed $0<\delta<\delta_0$, choose $n=(1,2,6)/\sqrt{41}$ and vary the seed $X=e^{\tau n/2}$ as $\tau$ runs from $0$ to $\pi/4$. The four body diagonals have squared projections $m^2/123$ on $n$, where $m=3,5,7,9$ are the values of $|\pm1\pm2\pm6|$. By the chord formula a source passes for its own direction exactly when

$$
\sin(\tau/2)\le\frac{\sin(\delta/2)}{\sqrt{1-m^2/123}}.
$$

These four thresholds increase strictly with $m$. Since $81/123<2/3$, even the largest is below $\sqrt3\sin(\delta/2)=\sin(\tau_\delta/2)<\sin(\pi/8)$. Throughout the rotation each source moves through a spherical angle of at most $\tau$. Its image stays at least $\gamma-\pi/4>\delta_0$ from every other signed target, since $\cos(\gamma-\delta_0)=4\sqrt2/9<\cos(\pi/4)$. Passing each threshold removes one antipodal pair of labels, giving the successive counts $8,6,4,2,0$.

If $X,\delta$ are fixed before drawing a zero with $0<\operatorname{Im}\rho\le T$, weighted by analytic multiplicity, the classical RH six-prime address law assigns probability $(1+O(1/\log T))/64$ to each depth-one address. Summing over the $N$ passing labels gives acceptance probability $(N/64)(1+O(1/\log T))$. The zero selects the gate label, and the seed and label determine the geometric turn. Converting that angle to a physical duration requires a clock calibration. [Six-prime word frequencies in Chapter 3](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

### Finite stationary laws for a logarithmic Hopf step {#ou-log-hopf-stationary-laws}

`ARGUED` On the signed unit quaternions write $q=z_1+z_2j$ and set $U=|z_1|^2$. Fix $K>0$ and a step $t\ne0$. Take $h(U)=-(K/2)\log U$ for $U>0$ and prescribe a single finite value $h(0)$ on the zero-amplitude fiber. Require the probability law to be invariant under each bilateral gate and under $F_t(q)=q\exp(ith(U))$. Round Haar probability is always stationary. Indeed, on $0<U<1$ write $z_1=\sqrt U e^{i\alpha}$ and $z_2=\sqrt{1-U}e^{i\beta}$. The three diagonal entries of the round metric are $1/[4U(1-U)],U,1-U$, so the volume density is constant. The map $F_t$ fixes $U$ and translates the angles by $(th(U),-th(U))$. The two endpoint fibers have Haar measure zero, and the bilateral gates are round isometries.

Let $T$ be the group of 24 Hurwitz units and $B$ the binary octahedral group of order 48. In each bilateral gate $q\mapsto r_aq\bar r_b$, both factors lie in $T$, so the gates preserve the two cosets of $T$ in $B$. Fixing the right factor and composing one gate with the inverse of another gives left multiplication by $r_a\bar r_c$. Taking $r_c$ on the opposite body diagonal to $r_a$ gives $r_a^2$. Also $(1+i+j+k)(1+i-j+k)/4=i$, where the second factor after normalization is the conjugate of a trigram factor. Cyclically permuting $i,j,k$ gives left multiplication by $j,k$, and squaring gives $-1$. Since $r_a^3=-1$, left multiplication by $r_a^2$ and $-1$ also gives left multiplication by $r_a^{-1}$. The eight $r_a$ and their negatives, together with $\pm1,\pm i,\pm j,\pm k$, exhaust $T$. Thus each coset is a transitive orbit of the bilateral gates.

On $T$, the only values of $U$ are $0,1/2,1$. Put $\zeta=e^{i\pi/4}$. Then $B=T\cup T\zeta$, and right multiplication by $\zeta$ preserves $U$, so the same three values occur in the other coset. The circle $\{e^{i\theta}\}$ meets $B$ in $\langle\zeta\rangle$, since its conjugation action must rotate the cube about the $i$ axis through a multiple of $\pi/2$. It meets $T$ in $\{\pm1,\pm i\}$. For $q\in B$, the point $F_t(q)$ stays in $B$ exactly when $\exp(ith(U))\in B$. If either $\theta_1=(Kt/2)\log2$ or $\theta_0=th(0)$ lies outside $(\pi/4)\mathbb Z$, points in both cosets leave $B$, so there is no common stationary probability supported on $B$. If both angles lie in $(\pi/2)\mathbb Z$, each coset is permuted and its uniform law is stationary. In the remaining case with both angles in $(\pi/4)\mathbb Z$, at least one value of $U$ sends points across the cosets. The map $F_t$ is invertible at fixed $U$, so it permutes $B$. Together with gate transitivity on each coset, this gives the uniform law on all 48 points as the unique common stationary law supported on $B$. [Derivation of the stationary laws and exceptional steps](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310238760)

### Which rotation can be recovered after the gate addresses are erased? {#ou-anonymous-gate-turn-spectrum}

`ARGUED` At one fixed seed $X$, let each signed gate report the angle between its two oriented arcs at the join. Erase the addresses, keeping all $64$ readings with multiplicity. If the instrument reads two fidelities, first pair them within each gate to form its cosine score $s_{uv}=4(F_*-F)/3=u\cdot Rv$. Here $R=\operatorname{Ad}_X$, and the target $u=u_a$ and source $v=-u_b$ each range over the set $V$ of eight directed unit body diagonals. With labels, the identity $\sum_{v\in V}vv^{\mathsf T}=(8/3)I$ recovers the whole matrix as $R=(9/64)\sum_{u,v}s_{uv}uv^{\mathsf T}$. The anonymous angles still give the distance to the nearest cube node throughout the following range.

Choose a nearest proper cube rotation $C$ and let $\tau$ be the principal angle of $E=C^{-1}R$. The eight turns with $u=Cv$ are at most $\tau$. Every other turn is at least $\gamma-\tau$ by the spherical triangle inequality, where $\gamma=\arccos(1/3)$. Hence for $\tau\le\gamma/2$ the largest eight cosines are precisely the values $v\cdot Ev$, including multiplicities. Ties at the boundary leave those values unchanged. Their mean $M$ follows from the second moment of the diagonals,

$$
M=\tfrac18\sum_{v\in V}v\cdot Ev=\tfrac13\operatorname{tr}E,
\qquad \cos\tau=\tfrac{3M-1}{2}.
$$

The readings can certify the range without identifying $C$. If at least four exact turns pass a tolerance $0\le\delta<\delta_0=\arcsin(1/3)$, at least two source lines pass, since each line contributes at most one antipodal pair of addresses. The two-line bound gives $\cos\tau\ge3\cos\delta-2>2\sqrt2-2>\sqrt{2/3}=\cos(\gamma/2)$. With sorted angular errors at most $\epsilon$, the certificate still applies if the fourth smallest reported angle plus $\epsilon$ is at most $\delta$. The radius $\gamma/2$ is sharp over all axes. Take $x,y\in V$ with $x\cdot y=1/3$ and rotate $x$ toward $y$ about $x\times y$ through $\gamma/2<\tau<\pi/4$. The identity remains the unique nearest node. The self-match of $x$ has turn $\tau$, while the turn to $y$ is only $\gamma-\tau$. The largest eight cosines now have a strictly greater sum than the eight self-matches. [Continuation bound from two source lines](appendix-a-hopf-fiber-clocks.md#ou-bilateral-gate-continuation-fibers)

For positive $\tau$ in the closed band, put the absolute coordinates of the unit axis $n$ of $E$ in order $a\ge b\ge c$. Each matching score satisfies $s=\cos\tau+(1-\cos\tau)(n\cdot v)^2$. For each of the upper eight scores form $t=\sqrt{3(s-\cos\tau)/(1-\cos\tau)}$. Halve the multiplicity of each value to account for antipodes. The four numbers in decreasing order are $a+b+c,\ a+b-c,\ a-b+c,\ |a-b-c|$. Writing the first three as $t_1,t_2,t_3$ gives

$$
(a,b,c)=\tfrac12(t_2+t_3,\ t_1-t_3,\ t_1-t_2).
$$

This identifies the remaining ambiguity on the band. Independent proper cube rotations of the source and target frames permute the scores, and transposing $R$ exchanges their two indices. Conversely, equal spectra give the same $\tau$ and $(a,b,c)$. After removing the respective nearest nodes, the axes differ by a signed coordinate permutation. A permutation of positive determinant gives cube conjugation. One of negative determinant gives the same axis map after transposing the rotation to reverse its axis and applying a proper cube conjugation. At $\tau=0$ the distance is zero and the residual axis is undefined.

The error bound depends on what is read. Suppose $\tau\le T\le\gamma/2$ is known and each reported angle differs from its true angle by at most $\epsilon$ under sorted matching. Sorting preserves any such entrywise error bound. Average the cosines of the eight smallest reported angles and clip the resulting estimate of $(3M-1)/2$ to $[\cos T,1]$ before taking its arccosine. Then

$$
|\widehat\tau-\tau|\le L(T)\epsilon,\qquad
L(T)=\sqrt{\frac{2+\cos T}{1+\cos T}}.
$$

Where the inverse is unclipped, its partial derivatives in the eight angles are nonnegative. At an inferred angle $t$ they sum to $3\,\overline{\sin\theta}/(2\sin t)$, with the bar denoting the eight-entry mean. Since $\overline{\sin\theta}\le\sqrt{1-M^2}$, this sum is at most $L(t)\le L(T)$. Integrate along the segment between the sorted angle lists and extend by continuity at the endpoints. A coordinate-axis rotation has eight equal matching angles, and varying them together attains the local slope. If the instrument instead reports only the scalar mean with additive error $|\widehat M-M|\le\eta$, the same clipped inverse has error at most $\arccos(\max\{\cos T,1-3\eta/2\})$. A given angular increment changes the cosine least at zero on this band. Reporting $1-\eta$ at zero attains the bound, which is asymptotic to $\sqrt{3\eta}$ for fixed $T>0$.

Keeping all $64$ cosines restores linear angular stability near zero. For $\tau<\delta_0$, sort the scores and the cube-node scores in decreasing order and take the Euclidean distance $D$ between the two lists. The node values $1,1/3,-1/3,-1$ have multiplicities $8,24,24,8$. The two end groups come from matching and antipodal directions. Each middle group starts an angular distance $\delta_0$ from a right angle, so its scores keep their sign. Sorting thus permutes entries only within equal baseline values. Applying the frame identity in both indices gives

$$
D^2=\sum_{u,v\in V}\bigl(u\cdot(E-I)v\bigr)^2
=\tfrac{64}{9}\|E-I\|_F^2=\tfrac{512}{9}\sin^2(\tau/2).
$$

If every cosine in the complete reported spectrum is within $\eta$ of its sorted match in the true spectrum, then $|\widehat D-D|\le8\eta$. Invert by $2\arcsin(3D/(16\sqrt2))$, clipping $D$ first to the interval for the known angular range. The absolute angular error is at most $(3/\sqrt2)\sec(\delta_0/2)\eta$.

A single right join can give exactly the same passage bits as the identity. Divide the three norm-$25$ quaternions $25,\ 20+15i,\ 16+12i+15j$ by $25$ to obtain $x,y,z$ on round unit $S^3$. The two short legs and the direct arc have overlaps $u=v=4/5$ and $w=16/25=uv$. The join is orthogonal and the two logarithmic book clocks both read $-K_0\log(16/25)$. The Gram formula gives a transport fidelity loss of $1/82$. In the common left-trivialized frame, folded transport followed by inverse direct transport has rotor proportional to $9+k$. Align that frame's $i,j,k$ with the three coordinate axes of the gate cube and use the relative rotor $X=(9+k)/\sqrt{82}$ as the gate seed. Compare it with the seed $X=1$. Their nearest-node angles are $\tau=2\arctan(1/9)$ and zero. For the former seed all eight self-match cosines are $121/123$, and every other turn is at least $\gamma-\tau$. Fix $\delta=\arccos(49/50)$. Since $121/123>49/50$ and $\tau,\delta<\delta_0<\gamma/2$, both seeds pass exactly the eight labels with $u_a=-u_b$. [Gram formula for direct and folded transport](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport)

The labelled passage bits coincide, so the acceptance probabilities are exactly equal under any shared address weights. The frozen critical-line theorem [@thm-ou-ch03-imported-rh] puts all nontrivial zeros on the critical line. Fixing the seed and tolerance before sampling zeros with analytic multiplicity gives the existing depth-one weight $(1+O(1/\log T))/64$ per label, with $T$ now the zero-height cutoff. The recovered $\tau$ is an $\mathrm{SO}(3)$ angle. The geodesic distance on unit $S^3$ to the closer of the two lifts of the nearest node is $\tau/2$. The radius of the planar S-divider arc has its own length calibration. On the actual arc body, the registered waist comparison gives an equal-time example with one and two right joins. [Six-prime law for fixed gate words](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [Routes with one and two right turns](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) · [Connection on the actual body boundary](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport) · [Waist routes on the actual boundary](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins)

### Can dot products from several axes recover the sign? {#ou-fiber-scalar-triad}

`ARGUED` Let two preparations rotate identical sets of reference needles. Each needle reports only the dot product $d_n=H_n(p)\cdot H_n(q)$ of its two final directions. Write the relative spinor as $\bar p q=w+v$ with imaginary part $v$. Quaternion conjugation gives $d_n=2w^2-1+2(v\cdot n)^2$. For two orthogonal needles $i,j$, put $A=(1+d_i)/2,\ B=(1+d_j)/2$. The attainable values of $t=w^2$ fill precisely

$$
\max(0,A+B-1)\le t\le \min(A,B).
$$

The three squared components of $v$ are $A-t,B-t,1-A-B+t$. For every $t$ in the interval, taking square roots produces a unit spinor. Adding the $k$ needle gives $w^2=(1+d_i+d_j+d_k)/4$.

Give the unit needles positive weights $a_n>0$ summing to $1$, and put $D=\sum_n a_n d_n$ and $M=\sum_n a_n nn^\mathsf T$. The formula above gives the bias of $(1+3D)/4$ relative to $w^2$ as $(3/2)v^\mathsf T(M-I/3)v$. The estimate is exact for every spinor precisely when $M=I/3$. At fixed $|w|$ the largest absolute bias is $(3/2)(1-w^2)\|M-I/3\|_{\rm op}$, attained on an eigenvector whose eigenvalue has largest absolute value for the centered matrix.

Each needle measures the return dot product in a chosen direction. With the eight labelled native readings also available, one additional needle can distinguish loop rotations that give the same native readings. The admissible angular error depends on whether the two routes share a mounting or use separate mountings. [Choice and mounting tolerance of the ninth probe](appendix-a-arc-body-transport.md#ou-native-tangent-probe-calibration)

At a calibrated relative half-angle $0<c\le\pi/6$, do matching readings in a few directions determine the whole directional response? Use the [common clock for two orthogonal-axis rotations](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock). Write the endpoint of the two-leg route as $q=e^{dU}$, where each leg has length $a$ and $d=\arccos(\cos^2a)$. The direct route follows the resultant axis to $p=e^{2aU}$. At the same speed both routes cover length $2a$ in the same time. As $a$ increases from zero to $\pi/4$, the relative half-angle $c=2a-d$ increases strictly from zero to $\pi/6$. Rotating both paths together changes their relative axis while preserving the clock and $c$. The probe frame stays fixed when comparing these preparations.

`ARGUED` Write $\bar p q=\cos c+\sin c\,u$ for a unit imaginary axis $u$. Set $P=uu^\mathsf T$ and $g=2\sin^2c$. Then $d_n=1-g+g\,n^\mathsf T P n$. The whole directional response determines the projector $P$, hence the unoriented axis. When the relative axes are $i$ and $j$, all four body-diagonal needles give $1-2g/3$ in both preparations. The reading along $i$ is $1$ in the first and $1-g$ in the second.

For a set $N$ of needles, let $A_N(D)=(n^\mathsf T Dn)_{n\in N}$ on the space of traceless symmetric matrices. Two different unoriented axes can give the same report precisely when the kernel contains a nonzero singular matrix. Its spectrum is $(t,-t,0)$, so dividing the matrix by $t$ gives the difference of two orthogonal axis projectors. With at most three needles, the five-dimensional space leaves a kernel of dimension at least two. An invertible matrix and its negative have determinants of opposite signs. A semicircle joining them within the kernel and avoiding the zero matrix must pass through a singular matrix. Four needles suffice exactly when the kernel is generated by a single invertible matrix. This is the tomography criterion for measurements under a rank constraint. [Heinosaari, Mazzarella and Wolf, Propositions 4–5](https://arxiv.org/html/1109.5478#S3.SS2)

Normalize $(1,1,1),(1,-1,1),(-1,1,1),(7,1,5)$ to obtain four needles. The first three zero-difference equations force the three off-diagonal entries to vanish. The fourth gives $49D_{11}+D_{22}+25D_{33}=0$. Together with zero trace this leaves a kernel generated by $K=\operatorname{diag}(1,1,-2)$. Four needles chosen only from the three coordinate axes and four body diagonals always leave a singular matrix in the kernel. With at most one coordinate needle, two unmeasured coordinate axes give the same report. With two coordinate needles and two diagonals, set the diagonal entries to zero and take the off-diagonal entries to be the cross product of the two sign rows. One component is zero, so the determinant vanishes. With three coordinate needles and one body diagonal, two off-diagonal entries can cancel in the diagonal reading, again leaving a singular matrix. Two coordinate axes and any three body diagonals span the full five-dimensional measurement space. Five needles are therefore minimal within these two native direction orbits.

For the four-needle design, the row Gram matrix is $G_{rs}=(n_r\cdot n_s)^2-1/3$. Substitution gives $G-I/16$ positive definite, so the smallest singular value of $A_N$ on the orthogonal complement of $K$ exceeds $1/4$. For a difference $D=P-P'$ of two fixed-axis projectors, $|\langle D,K\rangle|=3|D_{33}|\le3\|D\|_{\rm F}/\sqrt2$ and $\|K\|_{\rm F}=\sqrt6$. The distance of $D$ from the kernel is therefore at least $\|D\|_{\rm F}/2$. If the Euclidean distance between two four-needle reports is $\delta$, the projectors differ by at most $8\delta/g$ in Frobenius norm and readings in any additional direction differ by at most $4\sqrt2\,\delta$. If the axis can vary randomly and only means are retained, the four readings coincide for a fixed $k$ axis and a preparation choosing $i$ and $j$ with equal probability. The second moments differ by $-K/2$. The readings along $k$ differ by $g$.

`MODEL` Take the certified nontrivial zero with positive ordinate $\gamma$ near $14.134725$. The frozen Riemann Hypothesis theorem gives $\rho=1/2+i\gamma$. Calibrate the relative half-angle with the square root of the Cayley phase $(\rho-1)/\rho$ having positive real part. This gives $c=\arctan(1/(2\gamma))$ and $g=2/(4\gamma^2+1)$. The two equal-clock preparations still agree exactly on the four body diagonals. The omitted coordinate needle distinguishes them by between $0.00249$ and $0.00250$. Using the zero label as an angle is a specified instrument calibration. [Certified height window](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [Frozen Riemann Hypothesis theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

When the mounting persists across coherent calls, [return discrimination at an unknown height](appendix-a-two-shape-tangent-clocks.md#ou-untagged-coherent-hopf-returns) quantifies how many calls distinguish the direct route from the broken route.

Now fix the reference preparation $p=1$, observe every needle's dot product continuously, and calibrate the positive sign of $w$ at the start. On $-1<t<1$ put $b(t)=e^{-1/t^2}$, with $b(0)=0$. Use $q=w+\sqrt{1-w^2}\,i$ for both paths. The first has $w=b(t)$ throughout. The second takes $b(t)$ for $t\le0$ and $-b(t)$ for $t>0$. Both paths are smooth and give identical dot products on every needle at every time, yet their signed scores $(1+w)/2$ differ for $t>0$. If $w$ is additionally real analytic on a connected time interval and its sign is calibrated at a nonzero reading, the identity theorem gives a unique continuation of the sign along the path. Applying that restriction to an instrument requires independent evidence.

**Common space, observation sections, and action class.** Take $M=\mathbb R_t\times\mathrm{Sp}(1)$, with the latter calibrated by the Clifford--Hopf unit spinor $q=(1+jz)/\sqrt{1+|z|^2}$ from §38.18. Use the metric $-dt^2+g_{a,b}$, where
$g_{a,b}(q(xi+yj+zk),q(xi+yj+zk))=b^2x^2+a^2(y^2+z^2)$. For a fixed initial spinor $q_0$, define the two endpoint observations
$$
O_H=(T,\tau(T),H_i(q(T))),\qquad
O_S=(T,\tau(T),q_0^{-1}q(T)),
$$
where $H_i(q)=qi\bar q$ and $\tau(T)=\int_0^T\sqrt{1-\lVert\dot q\rVert_{g_{a,b}}^2}\,dt$. The common left action $q\mapsto gq$ is an isometry. When base coordinates are conjugated by the same $g$, $O_H$ is only transported in that common coordinate frame, while the relative spinor in $O_S$ is unchanged. The level set of the endpoint map $H_i$ is the whole fiber $qU(1)_i$. At fixed initial state $q_0$, coordinate time $T$ and proper time $\tau$, the possible endpoints for $O_H$ form the intersection of this fiber with the reachable set for that triple. Right multiplication transports the initial state together with the path. The signed relative spinor in $O_S$ recovers the endpoint from $q_0$. A projective reading identifies $q$ with $-q$ whenever both are reachable. Write a bilateral gate as $q\mapsto Lq\bar R$. Requiring its action on every input to equal right multiplication by $-i$ leaves only $(L,R)=(1,i)$ and $(-1,-i)$, which are the same action. A single fixed input has a larger stabilizer family. Thus uniqueness refers to the full-input operator class. The comparison below uses the same $T$, the same calibrated endpoint fiber, the same $\tau(T)$, and the signed terminal spinor. Base position and $\tau(t)$ along the route are finer observations.

## A common-clock interval with finite fiber slew {#ou-fiber-clock-finite-slew}

**MODEL falsifiable claim.** Fix the zero-$\pi$ S arc of §38.18.2 at the $R=1$ calibration. Parameterize both paths by common planar arclength $s\in[0,L]$ with $L=\pi$. The outer path has $|z|=1$, the inner path has $|z|=|\cos s|$, both use the same planar speed $v$, the S path stays horizontal, and the outer path adds right phase $\chi$ relative to its horizontal lift and uses $x(s)=-bv\,\chi'(s)\ge0$ to supply net fiber phase $-\pi/2$. Put $\beta=av\in(0,1)$, $A=\sqrt{1-\beta^2/4}$, $\mu=\beta(b/a)/2$, and
$$
m=\frac1L\int_0^L\sqrt{1-\frac{\beta^2}{(1+\cos^2s)^2}}\,ds .
$$
Require $x$ to vanish at both endpoints and take values in $[0,U]$ with $U<A$. Nonnegativity makes the compensating phase monotone. The speed profile $x$ is $\lambda$-Lipschitz. In the range
$$
0<\mu<\frac{\lambda L}{4},\qquad
p_-:=\sqrt{\lambda L\mu}\le U,\qquad
p_+:=\frac{\lambda L-\sqrt{(\lambda L)^2-4\lambda L\mu}}2\le U,
$$
let $f(x)=\sqrt{A^2-x^2}$ and
$$
F(x)=\frac12\left(xf(x)+A^2\arcsin\frac{x}{A}\right).
$$
Then the dimensionless terminal clock ratio $\tau(T)/T=L^{-1}\int_0^L f(x(s))\,ds$ of all admissible outer paths fills exactly the closed interval $[m_-,m_+]$, where
$$
m_+=\frac{2F(p_+)/\lambda+(L-2p_+/\lambda)f(p_+)}L,\qquad
m_- =\frac{2F(p_-)/\lambda+(L-2p_-/\lambda)A}L .
$$
The two paths can therefore have the same terminal clock reading exactly when $m\in[m_-,m_+]$. If the speed cap $U$ and mean $\mu$ are retained but the slope and endpoint constraints are removed, measurable profiles fill $[A+(\mu/U)(f(U)-A),f(\mu)]$. The chord of $f$ between $0$ and $U$ gives the lower bound, attained by spending a fraction $\mu/U$ at $U$ and the rest at zero. The constant profile attains the upper bound by concavity. Interpolating these two profiles preserves their mean and attains every value in between.

**Proof.** Write $\int_0^Lx=L\mu$. Under the endpoint and slope constraints, the flattest admissible profile is
$x_+(s)=\min(p_+,\lambda s,\lambda(L-s))$, whose area is $p_+L-p_+^2/\lambda=L\mu$. The most concentrated admissible profile is
$x_-(s)=\max(0,p_--\lambda|s-L/2|)$, whose area is $p_-^2/\lambda=L\mu$. Strict concavity of $f$ and layer-cake rearrangement, or successive two-level exchanges, place every admissible profile between these two profiles in convex order. Hence $x_-$ gives the lower integral bound and $x_+$ the upper bound. Direct integration gives $\int f=F/\lambda$ on each ramp and yields the displayed formulas. Convex combinations of the two profiles preserve the endpoints, mean, range, and Lipschitz bound. Their integrals vary continuously, so every intermediate value is attained. The action class here is the fixed monotone $U(1)_i$ compensation class. Allowing reverse fiber motion or changing endpoint speeds requires a new interval calculation.

**Independent replay.** Take $\beta=3/5$ and $b/a=1$, hence $\mu=3/10$, and choose $U=3/4$, $\lambda=1/2$. With $z=\tan(s/2)$ the integrand for $m$ becomes a decreasing rationally weighted integral on $[0,1]$. Four thousand ninety-six equal rational rectangles with outward-rounded square roots give
$$
0.897787532716<m<0.898099287069 .
$$
Here $A=0.953939201417$, $p_+=0.403807575162$, and $p_-=0.686468424648$, while the formula gives
$$
[m_-,m_+]=[0.874977035601,0.895297569688].
$$
Thus finite slew with zero endpoint fiber speed cannot match the clocks. With the same cap $U=3/4$ and measurable compensation, the baseline endpoints are approximately $0.808160043301$ and $0.905538513814$. The bound on $m$ lies strictly inside this interval. The half-sum of the two extremal speed profiles has exact mean $3/10$. Sampling its clock integrand at $s_k=(k+1/2)L/65536$, $0\le k<65536$, gives a midpoint average of approximately $0.887926308955$. RH enters only through the frozen Chapter 3 declaration D5/S3/Zeros/GRH.riemannHypothesis, which supplies $\rho=1/2+i\gamma$ and therefore $|(\rho-1)/\rho|=1$. It retains the Cayley radius and discards height, multiplicity, and spectral weights. No prime count, smoothing, or zero-side error term is used.

## Distinguishing the equal-clock S-arc and semicircle by their base tracks {#ou-s-arc-ordered-hopf-tracks}

The preceding section asks when the outer route can match the terminal proper time and fiber phase. Now let the instrument report oriented positions throughout the trip on the Hopf base sphere. Use the symmetric S-arc and upper outer semicircle of §38.18.2 of *Geometric Intuition of Quantum Computing*. The two inner semicircles each have radius $1/2$. The outer semicircle has radius $1$, and both routes have planar arclength $s\in[0,\pi]$. The Cayley calibration gives this same radius. For a nontrivial zero $\rho$, [@thm-ou-ch03-imported-rh] gives $\Re\rho=1/2$, so $|\rho-1|^2-|\rho|^2=1-2\Re\rho=0$ and $R=|(\rho-1)/\rho|=1$. The track calculation uses this radius alone and discards the zero ordinate, multiplicity, and spectral weight.

`MODEL` Use the Berger metric $g_{a,b}$ above, the standard connection $\alpha_q(\dot q)=\langle\dot q,qi\rangle$, and the spacetime metric $-dt^2+g_{a,b}$ with the speed of light set to one. Both routes leave the same signed spinor at the same constant planar speed $v>0$. The endpoint record includes coordinate time $t=s/v$, the proper-time history $\tau(t)$, the oriented base endpoints, and the phase relative to a common terminal fiber reference. The signed phase is read modulo $2\pi$ and the projective phase modulo $\pi$. The full record also includes $H(q(t))=qi\bar q$.

Here $\mathrm{Sp}(1)$ carries the heap $[x,y,z]=xy^{-1}z$ and the comparison $\kappa(x,y)=(1+\langle x,y\rangle)/2$. Unit multiplication on either side preserves the inner product. The Gram quadratic form for real coefficients $c_j$ is $((\sum_j c_j)^2+\|\sum_j c_j q_j\|^2)/2$. The comparison is one on equal spinors and zero at antipodes. Rational unit spinors give rational comparisons, while the continuous metric, connection, and time unit are model inputs. The heap preserves multiplication order, for example $[i,1,j]=k$ and $[j,1,i]=-k$.

A common change of frame $q\mapsto gq\bar u$ with $g\in\mathrm{Sp}(1)$ and $u\in U(1)_i$ preserves the metric and connection and induces one $\mathrm{SO}(3)$ rotation on the base. A bilateral gate $q\mapsto Lq\bar R$ preserves the oriented fiber axis if and only if $\bar R i R=i$. If the probe axis is carried along by the right spinor, the base readings still undergo just the common left rotation. Once the start and finish are aligned at $-e_x$ and $e_x$, the remaining calibration is a single rotation about the $x$ axis. A right fiber phase can vary along the route without affecting the recorded position, since $H(qe^{i\chi})=H(q)$.

**Constructing lifts with matching clocks (derivation within the model).** The section $q=(1+jz)/\sqrt{1+|z|^2}$ gives the connection form $\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$. Its integrals cancel on the two halves of the S-arc. The outer semicircle's polar angle decreases from $\pi$ to $0$, giving integral $-\pi/2$. With horizontal lifts from a common start, the S endpoint is therefore the outer endpoint multiplied on the right by $-i$. The spinors of §38.18.4 satisfy $g_2g_1=i$, so right multiplication by $\bar g_1$ and then $\bar g_2$ realizes this terminal correction.

To match proper time throughout the trip, put $\beta=av\in(0,1)$ and keep the S lift horizontal. The horizontal line element $a|dz|/(1+|z|^2)$ gives it a speed of $\beta/(1+\cos^2s)$, and the outer lift has horizontal speed $\beta/2$. Add a right phase $\chi(0)=0$ to the outer lift with

$$
h(s)=\sqrt{(1+\cos^2s)^{-2}-1/4},\qquad
\chi'(s)=-\frac ab h(s),\qquad
\frac ba=\frac2\pi\int_0^\pi h(s)\,ds .
$$

The magnitude of the outer vertical speed is $bv|\chi'|=\beta h(s)$. The squared spatial speeds agree pointwise and are below one. Integrating $d\tau=\sqrt{1-\|\dot q\|_{g_{a,b}}^2}\,dt$ gives the same proper-time history, while integrating $\chi'$ gives $\chi(\pi)=-\pi/2$, so the signed endpoints also agree. This construction sets the ratio $b/a$ and uses continuous fiber control.

**Sharp gap for order-preserving matching (`ARGUED`).** Measure Euclidean chords on the unit base sphere. For each permitted rotation and matching, take the largest chord between matched positions, then minimize that maximum. Keeping the clock pairs equal values of $s$. Keeping only the order of positions allows any continuous, strictly increasing map $\theta(s)$ fixing the endpoints of the interval. The latter minimum also bounds the equal-clock comparison from below. The lower bound holds for arbitrary pairings of points, so allowing weakly monotone matchings gives the same optimum.

In base coordinates $(-k,-j,i)$, direct quaternion conjugation gives $H(q)=N(z)=(2\Re z,2\Im z,1-|z|^2)/(1+|z|^2)$. The outer chart curve is $z_O(s)=-\cos s+i\sin s$, whose projection is a great semicircle. After alignment it is $C_w(\theta)=-\cos\theta\,e_x+\sin\theta\,w$ with unit $w=(0,w_y,w_z)$ and $\theta\in[0,\pi]$. On the first half of the S-arc take $z_S(s)=-\cos^2s+i\sin s\cos s$. The other half follows from $z_S(\pi-s)=-z_S(s)$. Setting $u=\cos^2s$ gives the base point

$$
P(s)=(X,Y,Z)=\frac{(\mp 2u,\ \pm 2\sqrt{u(1-u)},\ 1-u)}{1+u},
$$

where the upper signs are before the join and the lower signs after it. At the join $u=0$ gives $(0,0,1)$. At the two sites with $u=1/3$ the points are $(\mp1/2,\pm1/\sqrt2,1/2)$.

Write the unit normal to the plane of the outer route as $n=(0,n_y,n_z)$. With $\eta=|n_z|$, the largest absolute normal component among these three points is

$$
\max\left\{\eta,\frac{\sqrt{1-\eta^2}}{\sqrt2}+\frac{\eta}{2}\right\}.
$$

For $\eta>1/\sqrt2$ the first term exceeds $1/\sqrt2$. On $[0,1/\sqrt2]$ the second term is concave and has endpoint values $1/\sqrt2$ and $1/2+1/(2\sqrt2)$, so it reaches the lower bound $1/\sqrt2$ only at $\eta=0$. For a probe point $P$ attaining the largest normal component, every $\theta$ gives $P\cdot C_w(\theta)\le\sqrt{1-(P\cdot n)^2}\le1/\sqrt2$. Even with independent choices of the three outer times, at least one pair has chord distance at least $d_*=\sqrt{2-\sqrt2}$.

Take $w=e_z$. Orthogonally projecting $P(s)$ onto the $xz$ plane and normalizing gives the nearest outer point because $Z\ge0$. The projection has length at least $1/\sqrt2$, since

$$
\frac12-Y^2=\frac{(1-3u)^2}{2(1+u)^2}\ge0 .
$$

On the first half $X/Z=-2u/(1-u)$ increases from $-\infty$ to zero, and on the second half $X/Z=2u/(1-u)$ increases from zero to $+\infty$. The nearest-point parameter $\theta$ therefore increases continuously and strictly from $0$ to $\pi$. The largest chord is $d_*$ at $u=1/3$. Strictness of the normal bound forces the optimal plane to be the $xz$ plane. For $w=-e_z$ the nearest outer point to the join is at distance $\sqrt2$, so the optimal oriented semicircle is unique. This uniqueness concerns the base alignment. Quaternion lifts still have a sign and right fiber freedom. A small order-preserving perturbation of the matching away from the maximum error sites can also be optimal. If the left frame may vary along the route, set $\theta(s)=\arccos(-X(s))$ and then rotate about the endpoint axis separately at each point to align the transverse directions. This makes the positions coincide point by point.

**Keeping the common clock (`ARGUED`).** Set $\theta=s$. Pair the comparisons at $s$ and $\pi-s$ and put $Y_+=2\sqrt{u(1-u)}/(1+u)$. The smaller dot product is $2u^{3/2}/(1+u)+\sqrt{1-u}(w_z Z-|w_y|Y_+)$. Since $Z\ge0$, $w=e_z$ maximizes this expression for every pair at once. The smallest possible maximum chord is thus $d_{\rm clock}=\sqrt{2-2F(u_*)}$, where

$$
F(u)=\frac{2u^{3/2}+(1-u)^{3/2}}{1+u},\qquad
F'(u)=\frac{2\sqrt u(3+u)-\sqrt{1-u}(5+u)}{2(1+u)^2}.
$$

For $0<u<1$ the two terms of the difference in the numerator are positive. Comparing their squares gives the sign of $F'$ as the sign of $5u^3+33u^2+51u-25$. This polynomial is strictly increasing on $[0,1]$ and has opposite signs at the endpoints, so its unique interior root $u_*$ minimizes $F$. At $u_*$ one has $Z>0$, so every $w\ne e_z$ strictly lowers the smaller dot product for that pair. The optimal semicircle is unique here too. Already at $u=1/3$, one finds $F(1/3)=(1+\sqrt2)/(2\sqrt3)<1/\sqrt2$, proving $d_{\rm clock}>d_*$. To reproduce the numbers, bisect from rational endpoints $0,1$ until the sign-changing interval has width $2^{-64}$. This gives $u_*\approx0.387391098136$. Substitution in $F$ gives $d_{\rm clock}\approx0.783348633509$, while $d_*\approx0.765366864730$. For a direct check, set $s=\arccos\sqrt{u_*}$, calculate $qi\bar q$, and measure its chord to $C_{e_z}(s)$.

**Independent replay (`NUM`).** Use standard-library Python component quaternion multiplication to evaluate $qi\bar q$ from $q=(1+jz)/\sqrt{1+|z|^2}$. At the two symmetric sites with $u=1/3$, the three coordinate squares are $1/4,1/2,1/4$. Checking the nearest point on each semicircle for 1441 directions gives the minimum over that direction grid $0.765366864730$. Direct nearest-point checks on $2049+2$ ordered positions give the same value. Sixty-four rational bisection steps for the cubic root give $u_*=0.387391098136$ and the synchronized value $0.783348633509$. Adding any right-fiber phase leaves every base position unchanged and the nearest-point parameter strictly increasing. The numerical grids cross-check the values. The global arguments above establish sharpness.

**Position errors and the join (`ARGUED`).** Keep the oriented endpoint axis and base-sphere unit exactly calibrated. If each position report on either route can differ from its ideal value by at most $\epsilon$ in ambient $\mathbb R^3$, each pairwise chord changes by at most $2\epsilon$. Taking a maximum and then minimizing over alignments preserves this bound. For free matching, the three ordered probes already separate the two report classes when $\epsilon<d_*/2$. The threshold for the full synchronized position record is $d_{\rm clock}/2$. At equality the Euclidean midpoints of matched positions in an optimal alignment give a shared report. These midpoints may lie off the sphere.

The normal component and the orthogonal planar projection have operator norm one. On the optimal plane the projected length is at least $1/\sqrt2$, so the derivative of normalization at these projected points has norm at most $\sqrt2$. For error measured directly between signed unit quaternions, expand $H(q)-H(p)=(q-p)i\bar q+pi(\bar q-\bar p)$ to bound the forward gain by two. With $p=1$ and $q=e^{j\theta}$ the chord ratio tends to two as $\theta\to0$. An entire right fiber shares one reading, so the full quaternion distance has no corresponding inverse bound.

At the join put $\delta=s-\pi/2$. The coordinate formula gives $X=2\operatorname{sgn}(\delta)\delta^2+O(\delta^4)$, $Y=-2\delta+O(\delta^3)$, and $Z=1-2\delta^2+O(\delta^4)$. The common nonzero tangent $(0,-2,0)$ gives a $C^1$ curve. The one-sided accelerations are $(-4,0,-4)$ and $(4,0,-4)$, with difference $8e_x$. Projecting acceleration onto the sphere's tangent plane and dividing by the squared speed $4$ gives one-sided geodesic curvature vectors $-e_x$ and $e_x$. The outer great semicircle has zero geodesic curvature. Regular orientation-preserving reparametrizations and fixed base isometries preserve this distinction.

The same normal projection applies to a [direct arc and two orthogonal geodesic legs](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-right-phase-transport). If the legs meet at a right angle and have lengths $\alpha,\beta\in(0,\pi/2)$ on the unit sphere, resolve the endpoints along the pivot and the two orthogonal tangents there. The absolute scalar triple product is $\sin\alpha\sin\beta$, while the endpoint dot product is $\cos\alpha\cos\beta$. Dividing by the norm of the endpoint cross product gives the pivot's absolute normal component to the plane of the direct arc, $\sin\alpha\sin\beta/\sqrt{1-\cos^2\alpha\cos^2\beta}>0$. The S-arc has a common tangent at its join and is distinguished by its curvature jump.

`MODEL` The comparisons use a specified spacetime metric, connection, and position and phase scales. Implementing the Cayley radius and both clocks as physical measurements, calibrating the endpoint axis and errors, and realizing the allowed frame changes require independent instrument evidence.

### Planar timing, body proper time and native reachability {#ou-s-arc-actual-spindle-metric}

`ARGUED` Transfer the same stereographic report tracks to the selected actual spindle with the perpendicular Hopf chart. A plane point $z=\rho e^{i\phi}$ gives $\theta=\arctan\rho$, up to a common azimuth rotation. The body metric is $d\theta^2/2+r(\theta)^2d\phi^2$, where $r=(\cos\theta+\sin\theta-1)/2$. Let $s$ denote the common planar arclength. On the waist semicircle $\rho=1$ and $|\phi'|=1$, so the body speed per unit $s$ is $r_0=(\sqrt2-1)/2$. On the S-arc halves $\rho=|\cos s|$ and $|\phi'|=1$ almost everywhere. Their common join $\rho=0$ is the registered past tip. In these coordinates the squared body speed per unit $s$ is

$$
U(\rho)^2=\frac{1-\rho^2}{2(1+\rho^2)^2}
+\frac14\left(\frac{1+\rho}{\sqrt{1+\rho^2}}-1\right)^2.
$$

Rationalizing the angular radius deficit gives $r_0-r=(1-\rho)^2/[2(1+\rho^2)(\sqrt2+(1+\rho)/\sqrt{1+\rho^2})]$. Since $r_0+r<1$, the angular squared deficit is strictly below $(1-\rho)^2/[2(1+\rho^2)]$ for $\rho<1$. The radial term is at least this number since $1+\rho\ge(1-\rho)(1+\rho^2)$. Thus $U^2>r_0^2$ off the endpoints. At a common subluminal planar speed the two paths keep the same laboratory duration, but the actual S path has smaller static-product proper time. Both halves extend with bounded metric speed to the tip. Reflecting an entire body path preserves its metric speed and proper time. [Actual-metric proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306047373)

If timing is adjustable, the clock comparison has an exact threshold. Let $\ell_{\mathrm S}>\ell_{\mathrm o}$ be the two body lengths, let $T$ be the common duration, and allow body speed in $[0,c]$ with a fixed cap $0<c<1$. For length $\ell\le cT$, the attainable proper-time interval is $[T-\mu\ell,\sqrt{T^2-\ell^2}]$, with $\mu=c/(1+\sqrt{1-c^2})$. The chord and tangent bounds of the concave lapse give the two endpoints by capped motion with rest and by constant speed. Interpolating the speed controls attains the intervening times. The two clocks can agree exactly when

$$
T\ge\frac{\ell_{\mathrm S}^2+\mu^2\ell_{\mathrm o}^2}
{2\mu\ell_{\mathrm o}}.
$$

This is the condition $T-\mu\ell_{\mathrm o}\le\sqrt{T^2-\ell_{\mathrm S}^2}$. The threshold strictly exceeds $\ell_{\mathrm S}/c$, so both paths are feasible there. [Scheduling proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306156183)

If the scalar body speed also begins and ends at zero and is Lipschitz with constant $A>0$, use the convex deficit rate $F(u)=1-\sqrt{1-u^2}$. For a feasible length $\ell$, the smallest total deficit is

$$
D_{\min}=(T-2a/A)F(a)+\frac2A\int_0^a F(w)\,dw,\qquad
aT-a^2/A=\ell,\quad 0<a\le\min(c,AT/2).
$$

The optimizer is $\min(a,At,A(T-t))$. At clipped times every feasible speed is below this envelope, so the supporting line of slope $F'(a)$ gives the same integrated lower bound as on the central plateau.

For the largest deficit, let $h_*=\min(c,\sqrt{A\ell})$ and set

$$
B_\ell(h)=\frac{F(h)}h(\ell-h^2/A)+\frac2A\int_0^h F(w)\,dw .
$$

The maximum is $D_{\max}=B_\ell(h_*)$, attained by one saturated ramp to $h_*$, a plateau for the remaining distance and a saturated ramp back to zero. For a candidate with maximum $h$, the nonnegative function $F(h)w/h-F(w)$ must contribute at least twice its integral over $[0,h]$ divided by $A$, because the speed traverses the whole range up and down. This gives the bound $B_\ell(h)$, which increases for $h\le h_*$. The two paths have a common clock once $D_{\min}$ for the longer path falls to $D_{\max}$ for the shorter. The threshold is unique since the former decreases strictly with duration and the latter is fixed. This imposes a bound on scalar speed change along the given paths. [Scalar speed-slew proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306473205)

The finite-slew threshold approaches the unrestricted one from above with a positive correction of order $A^{-1}$. At small $A$, the threshold is $(\ell_{\mathrm S}/y+y)/\sqrt A+O(\sqrt A)$, where $y$ is the unique root in $(0,\sqrt{\ell_{\mathrm S}})$ of $3\ell_{\mathrm S}y-y^3=2\ell_{\mathrm o}^{3/2}$. The root follows by expanding $F(w)=w^2/2+O(w^4)$ in the two deficit formulas. [Limits of the speed-slew threshold](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306571612)

At the past tip the limiting registered ambient derivatives are $(-1,-v_-)/2$ and $(1,-v_-)/2$, where $v_-$ is the incoming azimuth. Their dot product is zero. A continuous ambient velocity on this registered S path therefore requires a zero-speed reset at the tip. With that additional reset and scalar slew, the two S halves have equal body length. The smallest total deficit is $2D_{\min}(\ell_{\mathrm S}/2;T/2)$ by convexity of the minimum deficit in duration. The largest is $2D_{\max}(\ell_{\mathrm S}/2)$. The common-clock threshold is strictly later than the one allowing through motion. At large $A$ the leading ramp correction doubles for the S path. [Tip geometry and reset threshold](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306682934)

For symmetric S samples near the tip the azimuths differ by $\pi$ and the common body radial distance is $u=\arctan(\sin t)/\sqrt2$. Their shortest report-sphere distances add through the pole. In the actual body, the tip expansion $r(\sqrt2u)=u/\sqrt2+O(u^2)$ gives cone angle separation $\pi/\sqrt2$. The cone chord and local metric comparison give direct distance $2u\sin(\pi/(2\sqrt2))+O(u^2)$, whereas the folded radial legs have length $2u$. The sampled S halves also have folded length $2u+O(u^3)$. At fixed duration $T$, the direct route gains proper time $(2/T)\cos^2(\pi/(2\sqrt2))u^2+O_T(u^3)$ when each route uses its own constant body speed. [Near-tip distance comparison](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306768517)

Exact rational samples expose a separate feasibility condition for the fixed native gates. The inverse registered ray of the rational stereographic point $z$ is $[1-(\Im z)i+(\Re z)j]$. Both paths start at $1-j$, of squared norm $2$. The S point $z=(-4+2i)/5$ gives ray $5-2i-4j$ of squared norm $45$, a different rational square class. The outer point $z=(-3+4i)/5$ gives ray with norm-$2$ representatives $\pm(1-4i/5-3j/5)$. Every native word preserves the norm and the dyadic coordinate ring of the start. The two stated samples are therefore unreachable by any word in the literal 64-letter alphabet. A rational state-dependent left factor $p\bar q/N(q)$ sends one designated rational representative $q$ to another $p$, with squared norm $N(p)/N(q)$. This makes the arithmetic resources needed for a rational edge explicit. [Exact rational checks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306246063)

## How accurately do four readings recover height? {#ou-four-exposure-box-height}

`ARGUED` Use the critical-line coordinates $W(h)=((h^2-p)/(h^2+p),2h\sqrt p/(h^2+p))$ with $p=(\lambda/2)^2>0$. The four single-gate readings at addresses $1,30,1001,30030$ share one unknown right phase. After correcting the known signs, the record is $uW(h)^{\mathsf T}$ with a unit phase vector $u$. Each reported entry has absolute error at most $\epsilon$. For preparations at actual zeros, the frozen theorem [@thm-ou-ch03-imported-rh] gives $\rho=1/2+ih$. Substitution into the calibrated Hopf readout gives $W(h)$. [Critical-line height readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

For candidate heights $x,y$, write $D=W(y)-W(x)$, $S=W(y)+W(x)$, $A=\|D\|_2$ and $B=\|S\|_2$. The candidate phase vectors $u$ at $y$ and $v$ at $x$ can differ. Write $u=ce+sf$, $v=ce-sf$ with $e,f$ orthonormal and $c,s\ge0$ satisfying $c^2+s^2=1$. The difference of the records can be written $ceD^{\mathsf T}+sfS^{\mathsf T}$. Each column contributes at least its Euclidean norm divided by $\sqrt2$ to the maximum entrywise difference. The maximum squared column norm is the maximum of the two affine functions $tD_i^2+(1-t)S_i^2$, where $t=c^2$. Its minimum is at an endpoint or at the balance point $t=B^2/4$. In fact $D$ and $S$ are orthogonal and $A^2+B^2=4$, so the balanced columns are orthogonal with length $AB/2$. At an endpoint the nonzero columns share a direction. In both cases a rotation of $e,f$ places the column directions along diagonals and attains the entrywise bound. If $A$ or $B$ vanishes, equal or opposite phases already give identical records. The resulting minimum box distance is

$$
\frac{1}{\sqrt2}\min\{\|D\|_\infty,\ \|S\|_\infty,\ AB/2\}.
$$

For reciprocal heights $xy=p$, take $W(x)=(-k,j)$ and $W(y)=(k,j)$ with $k,j>0$. The distance is $\sqrt2\,kj$. Closed error boxes intersect when the distance is at most $2\epsilon$, and the midpoint of a nearest record pair attains equality. [General box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289645403) · [Reciprocal-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

On the band $[H,2H]$ fix a target separation $Hd$ with $0<d\le1$, and put $t=d/(4-d)$. Any pair has chord length $A\le2(y-x)/(y+x)\le2/3$. The first bound follows from $(p+x^2)(p+y^2)-p(x+y)^2=(p-xy)^2$, with equality for distinct heights exactly at $p=xy$. The general distance is bounded above by $A\sqrt{1-A^2/4}/\sqrt2$, which is strictly increasing for $A\le2/3$. The top pair $H(2-d),2H$ therefore bounds the guarantee by $\sqrt2\,t\sqrt{1-t^2}$, with equality possible only at $p=H^2(4-2d)$.

At that scale, the critical-line $k$-coordinate secant bound gives $\|D\|_\infty\ge2t$ for every qualifying pair. It also gives $A\ge2t$. The sum has $\|S\|_\infty\ge B/\sqrt2\ge4/3$ by $A\le2/3$. All three terms of the distance formula reach the needed lower bound, and the top pair attains it. For a gap larger than $Hd$, the $k$-secant bound is strict by monotonicity. Thus the box distance is strictly larger as well. [Secant bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

For $0<\epsilon\le2/9$, let $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$ and $d_\epsilon=4t_\epsilon/(1+t_\epsilon)$. The top pair at separation $Hd_\epsilon$ can share a report at any scale because its best distance equals $2\epsilon$. Choosing the optimal scale for $d_\epsilon$ excludes any larger separation within the compact set of heights compatible with each report. Its extreme midpoint attains worst-case error $Hd_\epsilon/2$. At zero noise the height is identified exactly. When $\epsilon\ge2/9$, the two band endpoints can share a report at every scale, and returning the band center attains error $H/2$. [Continuous-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289894566)

[Actual arc-body registration and tangent transport](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) continues the geometric construction and its exact normal clock.

## The global rational projective reflection of the minimal arc body {#ou-revolved-projective-reflection}

See [The global rational projective reflection of the minimal arc body](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection).

### Boundary registration and native stationary observations {#ou-boundary-native-observation}

See [Boundary registration and native stationary observations](appendix-a-actual-body-transport.md#ou-boundary-native-observation).

### Geometric reflection and native path pairings {#ou-boundary-native-geometric-reflection}

See [Geometric reflection and native path pairings](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection).

## Normal transport on the actual boundary

For a direct and a folded path with the same starting point, compare boundary transport, its rotor representation, the clock reading, and the Gram deficit.

- <a id="ou-actual-body-holonomy"></a>[The actual boundary transport of a short orthogonal pair](appendix-a-actual-body-transport.md#ou-actual-body-holonomy)
- <a id="ou-body-normal-bilateral-rotor"></a>[Bilateral rational rotors for the actual normal connection](appendix-a-actual-body-transport.md#ou-body-normal-bilateral-rotor)
- <a id="ou-body-normal-right-join"></a>[Exact right-join normal clocks on actual arc paths](appendix-a-actual-body-transport.md#ou-body-normal-right-join)
- <a id="ou-s3-transport-gram-deficit"></a>[The Gram determinant measures direct and folded tangent transport](appendix-a-actual-body-transport.md#ou-s3-transport-gram-deficit)
