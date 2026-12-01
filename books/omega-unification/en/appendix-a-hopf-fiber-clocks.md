# Timing the Hopf fiber with native gates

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

At $q$ the three metric singular values of the differential, in no prescribed order, are $a/f(H(q)),\, f(H(F(q)))/a,\,1$. The remaining matched axes are horizontal at both ends. Let $C_F$ be the least constant for which every piecewise smooth curve $\sigma$ satisfies $C_F^{-1}\ell(\sigma)\le\ell(F\sigma)\le C_F\ell(\sigma)$. Since $F$ is bijective and $H$ is onto, integrating the three stretch bounds and testing shrinking arcs in extremal directions gives

$$
C_F=\max\!\left\{\frac{\max f}{a},\,\frac{a}{\min f}\right\}.
$$

Thus any one native gate that preserves timing to within a factor $C$ on all inputs and arbitrarily short arcs gives $a/C\le f\le Ca$ everywhere on the base. Conversely, this bound gives the same length bound for every native gate. Exact length preservation for one gate on all curves already forces $f\equiv a$. A closed loop tested at a single base point can measure the fiber scale there. The global criterion requires varying the input and probe direction.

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

`CERT` Prepare the same spinor $w+ri$ and repeat one native gate three times, recording the duration of each leg. For addresses $1,14,33$ the imaginary axes run through

$$
(i,k,j,i),\qquad(i,-j,-k,i),\qquad(i,-j,k,i).
$$

Direct multiplication of the two rotors verifies these signs. As $r\downarrow0$, the short round segment from axis $e$ to $e'$ has round angle $\alpha=\arccos(1-r^2)$ and its unit tangent tends to $(e'-e)/\sqrt2$. Together the three settings probe the six unoriented lines obtained by taking the sum and difference of each pair of coordinate axes.

`ARGUED` Allow the timing metric at the identity spinor to be any positive definite symmetric matrix $G$. Assume the metric is continuous, paths follow the prescribed short round arcs, and their common metric speed $v$ is calibrated. For distinct unit axes $e_b,e_c$ let $L_{bc}^\pm$ be the limits of $(vT/\alpha)^2$ along $(e_b\pm e_c)/\sqrt2$. Then

$$
S_{bc}=L_{bc}^++L_{bc}^-=G_{bb}+G_{cc},\qquad
G_{bc}=(L_{bc}^+-L_{bc}^-)/2 .
$$

For example, $G_{ii}=(S_{ij}+S_{ik}-S_{jk})/2$, and cycling indices gives the other diagonal entries. The cross terms test whether the proposed horizontal plane is orthogonal to the fiber. With speed known only to be common, the readings determine $G/v^2$. Within the class of settings that repeat one conjugating gate fixing the identity from this same preparation, any two settings cover at most five lines. Each line supplies a linear observation, and at most five equations leave room for a small perturbation of a positive definite matrix. Three settings are minimal in this experiment class for identifying general $G$. Retaining only the total circuit durations also loses information. For example, any diagonal matrix and the matrix obtained by interchanging two of its unequal diagonal entries have the same normalized total-time limits on these circuits.

`ARGUED` Use the reconstructed local metric to test equal time for one direct arc and two orthogonal legs. Start at $w+ri$ and apply addresses $65,910$ in order. The intermediate point is $w+rj$ and the endpoint is $w-ri$. Take the short round arcs between successive vertices and compare with the direct short arc between the two endpoints at the same speed. The direct arc is a separately prescribed experimental path. On shrinking to the identity spinor, the two oriented displacements divided by $r$ tend to $j-i,-i-j$. They are orthogonal in the round frame. Let $K$ be the ratio of the largest to smallest eigenvalue of $G$ on their plane. If $G$ is continuous and positive definite and both routes use a common metric speed, then

$$
\lim_{r\downarrow0}\frac{T_{\rm via}}{T_{\rm direct}}
=\frac{\|i-j\|_G+\|i+j\|_G}{2\|i\|_G}
\ \ge\ \sqrt{1+1/K}.
$$

Decompose $j=t i+h$ with $h$ orthogonal to $i$ in $G$. Apply convexity of $x\mapsto\sqrt{x^2+\|h\|_G^2/\|i\|_G^2}$ at $1\pm t$. Also $\|h\|_G^2\ge\lambda_{\min}$ since the round length of $j-ti$ is at least one. The bound is attained when $i$ and $j$ are eigenvectors of the largest and smallest eigenvalues, respectively.

If the two legs are also orthogonal in the timing metric, their length ratio lies between $1/\sqrt K$ and $\sqrt K$. The Pythagorean identity improves the sharp lower bound to $(1+\sqrt K)/\sqrt{1+K}$, attained with the two legs along the principal axes. For this microarc a bounded condition number in a positive definite local metric thus leaves a relative time gap as the paths shrink. Changing the clock law changes the conclusion. For example, the maximum norm on the tangent plane assigns one unit to each leg and two to the direct displacement $-2i$, giving exact equality of tangent times. Determining the law for realized paths requires an observation.

## Calibrating the fixed-lag comparison with two native rays {#ou-fiber-clock-affine-references}

The fixed-lag receiver estimates a positive fold's height from its calibrated click probability. When the comparator has a shared unknown offset and gain, two reference rays can be prepared from the same spinor. [The fixed-lag observation model](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)

Set $u=(1+i+j+k)/2$, $r=(1+i-j-k)/2$, and $v=(1-i+j-k)/2$, and use $[q_Du]$ as the comparison ray. Starting at the direct reference $q_D$, apply $7,330$ in that order to obtain $q_Du$, or $7,210$ to obtain $-q_Dr$. Under the address rule of §38.18, both words have successive left factors $\bar u$ and $u$. The right factors give $\bar r\bar v=u$ and $\bar r^2=-r$, respectively. Since $\langle u,r\rangle=0$, the outputs have squared fidelities $1$ and $0$ against the same ray. [Native gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/feef524bbca69206c1bdea00e1eb50fc9ca76eef/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

`MODEL` Let the actual click probability at nominal fidelity $t$ be $a+bt$ with $b>0$, sharing $a,b$ across all three groups. Given the click bit, the full records have two common fixed conditional laws. The retained score lies in $[-1,1]$ and its conditional means differ by $D>0$, so the mean at nominal fidelity $t$ is $A+Bt$ with $B=Db$. The population ratio $(\mu_f-\mu_0)/(\mu_1-\mu_0)$ gives the positive fold's nominal probability $p(h)$. With just one endpoint reference, different heights can give the same pair of full-record laws. For the zero-fidelity reference, fix $a=1/4$ and change $b_1=1/4$ to $b_2=b_1p(h_1)/p(h_2)$. For the unit-fidelity reference, keep $a+b=3/4$ and take $b_2=b_1(1-p(h_1))/(1-p(h_2))$. Both constructions have feasible click probabilities throughout the chosen band.

`ARGUED` Take counts $n_f,n_0,n_1>0$ with independent records within and across all three groups. Then estimate $p(h)$ by the ratio of sample mean differences, clip to the band of admitted probabilities, and invert. Return any admitted height if the sample denominator is nonpositive. Write

$$
V_{01}=\frac1{n_0}+\frac1{n_1},\qquad
V(t)=\frac1{n_f}+\frac{(1-t)^2}{n_0}+\frac{t^2}{n_1}.
$$

For $h\in[U/2,U]$ with $U\ge2$, put $\rho=(60/289)\delta/U^3$. The probability of a height error greater than $\delta$ is at most $2\exp(-B^2/[8V_{01}])+2\exp(-B^2\rho^2/[8V(p(h))])$. The first term bounds the probability that the sample denominator misses $B$ by more than $B/2$. The sample numerator minus the true probability times the sample denominator equals $E_f-(1-p)E_0-pE_1$, where the $E_j$ are the three mean errors. The second term bounds the probability that this quantity exceeds $B\rho/2$ in magnitude. Both terms follow from weighted Hoeffding bounds on independent bounded scores. Outside the two events, the probability error is at most $\rho$, giving height error at most $\delta$.

For $0<\delta\le U/8$, take the heights $U$ and $U-3\delta$. Their $\delta$-success intervals are disjoint. Put $p'=p(U-3\delta)$ and $g=p'-p(U)$. In the first preparation, assign the references click probabilities $1/4,3/4$, giving $b=1/2$. In the second, move those probabilities by $d_0,d_1$. The folded click probability changes by $bg+(1-p')d_0+p'd_1$. By weighted Cauchy–Schwarz, the sum of squared probability changes weighted by their record counts has minimum $(bg)^2/V(p')$. Equality is attained at $d_0=-(1-p')bg/[n_0V(p')]$ and $d_1=-p'bg/[n_1V(p')]$ with the corresponding folded change. Because $g\le1/8$ and $p'\in[1/4,1/2]$, these choices satisfy $-g\le d_0\le0$ and $-2g\le d_1\le0$. All probabilities stay in $[1/8,7/8]$, and the second gain is at least $1/4$.

The common-mixture chi-square bound gives relative entropy per record at most $64/7$ times the squared click-probability difference. Adding over independent records and using the two-point testing bound gives worst failure probability at least $\exp(-64(bg)^2/[7V(p')])/4$. Suppose the model admits both lower-bound preparations, the group counts are equal, and the cutoff and conditional laws are fixed, with positive lower bounds on the score contrast $D$ and the admitted gain $b$. Then for any fixed target failure probability $0<\alpha<1/4$, the bounds give sample size of order $U^6/\delta^2$. Application at actual zero heights also uses the classical RH critical-line calibration and the fixed prime-smoothed receiver.

### Height intervals with imperfect reference rays {#ou-fiber-reference-errors}

Keep the shared affine comparator and allow the actual reference fidelities to vary independently in $r_0\in[0,e_0]$ and $r_1\in[1-e_1,1]$, with $0\le e_i\le1/8$. Take $U\ge2$ and put $J=[p(U),p(U/2)]$ for the height band $[U/2,U]$. The reference scores bracket the fold score, so the population ratio $t=(\mu_f-\mu_0)/(\mu_1-\mu_0)$ lies in $(0,1)$. Since $p=(1-t)r_0+tr_1$, the nominal probabilities compatible with $t$ form exactly the interval

$$
I_t=J\cap[t(1-e_1),\,t+(1-t)e_0].
$$

The interval has a witness using the full record. Fix the actual reference click probabilities at $1/4,3/4$ and the actual fold click probability at $1/4+t/2$. Each $p\in I_t$ admits reference fidelities giving that ratio. Choose $b=1/[2(r_1-r_0)]$ and $a=1/4-br_0$. Since $a\ge1/6$ and $a+b\le5/6$, the resulting probabilities are valid throughout the fidelity interval. With the same click probabilities and conditional record laws in all three groups, these heights give identical full-record laws. An independent constraint on $a,b$ further restricts the feasible interval.

Let $l_t,u_t$ be the endpoints of a nonempty $I_t$. The midpoint of the height interval $[p^{-1}(u_t),p^{-1}(l_t)]$ guarantees worst absolute error of half its width for the given $t$. This is also attainable as a lower bound in the worst case with full records, since the common-law construction realizes both extremes. Write $E=e_0+e_1$ and $c=60/289$. The minimax population error $R$ is the supremum of these radii over nonempty $I_t$ on the continuous band. It obeys

$$
\min(U^3E/16,cU/16)\ \le\ R\ \le\ \min(U/4,U^3E/(2c)).
$$

The upper bound uses $|I_t|\le E$ and the height-band width $U/2$. For the lower bound take $t$ at the midpoint of $J$ and write $w=|J|$. Then $|I_t|=\min(te_1,w/2)+\min((1-t)e_0,w/2)\ge\min(E/4,w/2)$. Combine $w\ge c/(2U^2)$ with the earlier secant bounds for the same probability gap.

For unit spinors measure preparation error by the projective chord distance $d([x],[y])=\min(\|x-y\|,\|x+y\|)$. Chord budgets $s_i\le\sqrt2$ at the ideal endpoint rays allow sharp fidelity deviations $e_i=1-(1-s_i^2/2)^2$. At the coincident endpoint, the chord gives a lower bound on the squared inner product. At the orthogonal endpoint, the Pythagorean decomposition gives an upper bound. Rotating in the real plane spanned by the two ideal references attains both bounds. When $e_i\le1/8$, the height error floor is of order $\min(U,U^3(s_0^2+s_1^2))$. Common left multiplication by a unit spinor preserves both chord distance and squared fidelity, so the interval applies in a jointly rotated observation frame. Its application at actual zero heights uses the classical RH calibration above. For a specified discrete zero catalogue, intersect the height interval with the catalogue.

### When the two reference rays rotate together {#ou-fiber-common-reference-rotation}

`ARGUED` Keep the same fixed-lag comparison in the real unit-quaternion model. Let $u,r$ be the ideal unit-fidelity and zero-fidelity reference spinors, so $\langle u,r\rangle=0$. Hold the comparison ray $[u]$ and the fold preparation fixed while both references are left-multiplied by one unit quaternion $\lambda$. Let its projective chord from the identity be at most $s\le\sqrt2$, with $e=1-(1-s^2/2)^2\le1/8$. Put $v=\bar\lambda u$, $y=1-\langle u,v\rangle^2$, and $x=\langle r,v\rangle^2$. The actual reference fidelities are $x,1-y$. The identity $\langle u,v\rangle=\operatorname{Re}\lambda$ and the squared orthogonal projection bound give $0\le x\le y\le e$. Every point of this triangle is attainable. For a unit spinor $w$ orthogonal to $u,r$, choose $v=\sqrt{1-y}\,u+\sqrt{x}\,r+\sqrt{y-x}\,w$ and take $\lambda=u\bar v$.

Keep the shared affine comparator and common conditional record laws. Then $p=t+(1-t)x-ty$ and $0<t\le p/(1-e)\le50/119<1/2$. Evaluating the linear expression at the triangle's vertices gives the exact interval

$$
I_t^{\mathrm{rot}}=J\cap[t(1-e),\,t+(1-2t)e].
$$

With the common motion confined to the plane spanned by $u,r$, we have $x=y$ and the interval is $J\cap[t,\,t+(1-2t)e]$. Each feasible point can use the preceding affine calibration with actual reference click probabilities $1/4,3/4$ and fold probability $1/4+t/2$. Thus all three full-record laws can coincide across compatible heights. The minimax population error is the supremum of the inverse-height interval's half-width. At the midpoint $t$ of $J$, both $t$ and $1-2t$ are at least $1/4$. The compatible probability interval then has width at least $\min(e/2,|J|)$. With $c=60/289$, the same height-to-probability secant bounds give $\min(U^3e/8,cU/8)\le R\le\min(U/4,U^3e/(2c))$ on the continuous height band. If the comparison ray and target also move by the same left multiplication, all corresponding squared fidelities retain their original values.

**Inversion from finitely many records.** Take confidence intervals $[\ell_j,u_j]$ for the three groups $j=0,1,f$. For example, with fixed counts $n_j$ and independent observations within each group, use the bounded score sample means and radii $\sqrt{2\log(6/\alpha)/n_j}$ clipped to $[-1,1]$. The union bound gives simultaneous coverage with probability at least $1-\alpha$. When $u_0<\ell_1$, compatible ratios form the interval $T$ of points in $[0,50/119]$ satisfying

$$
\ell_f\le(1-t)u_0+t u_1,\qquad (1-t)\ell_0+t\ell_1\le u_f.
$$

The interpolated reference means attain every value between the two corresponding endpoint combinations. If $T=[t_-,t_+]$ is nonempty, monotonicity of both endpoints gives the probability confidence interval $J\cap[(1-e)t_-,\,e+(1-2e)t_+]$. Invert it to obtain a height interval. Return the entire height band when the reference intervals touch, reverse order or overlap, or when either intersection is empty. This fallback preserves coverage.

**Common rotation implemented by a finite gate word.** `ARGUED` Keep the comparison ray and fold preparation fixed, and allow the same word from §38.18 to act selectively on the two reference preparations. For $u=q_D(1+i+j+k)/2$ and $r=q_D(1+i-j-k)/2$, write $n=\bar u r=-j$. The word acts as $q\mapsto Lq\bar R$ with factors in the binary tetrahedral group of order 24. If both output rays are produced by one left multiplier $\lambda$, the first fixes $[\lambda]=[Lu\bar R\bar u]$ and the second requires $Rn\bar R=\pm n$. The admissible right factors are the eight axial units $\pm1,\pm i,\pm j,\pm k$. Requiring the signed outputs to agree restricts the right factor to $\pm1,\pm j$. This criterion tests the two prepared rays.

With $e\le1/8$, a scalar right factor gives only the projective identity. For a pure coordinate right factor, set $A=uR\bar u$. A half-coordinate left factor has imaginary norm $\sqrt3/2$, which falls below the required $|\operatorname{Re}\lambda|\ge\sqrt{7/8}$. Only the three coordinate axes $\ell$ on the left need to be tested. Then
$$
y=1-(\ell\cdot A)^2,\qquad
x=\big((\ell\times A)\cdot(u n\bar u)\big)^2.
$$
At most one squared component per row and column reaches $7/8$. The attainable set is finite for the fixed $q_D$.

Take $q_D=(143+24j)/145$ and $e=1/8$. The attainable pairs are exactly $(0,0)$ and $(0,d)$ with $d=(6864/21025)^2$. The second is reached by $L=k,R=j$, with fitted common left multiplier $q_D^{-2}$. Under the convention of §38.18, use $g_2,g_1,g_1,g_2$ in that order on the left, then $g_2,g_1$ on the right. The common scale $64\cdot290$ clears the initial denominators of the two homogeneous integer preparations and makes all six divisions by $2$ admissible.

At the population ratio $t$, the two preparations give $p=t$ and $p=(1-d)t$. When $p(U)/(1-d)>p(U/2)$, each admitted ratio gives a unique height. In the other cases the largest height gap occurs at $t=p(U)/(1-d)$. The population minimax radius for continuous heights is therefore
$$
\frac{U-p^{-1}(p(U)/(1-d))}{2}.
$$
In fact $|p'(h)|/p(h)$ decreases strictly for $h\ge1$, so the height gap decreases with $t$. Two admissible affine calibrations give equal click probabilities in the three groups at the maximizing pair, and the common conditional laws make their full records identical. When the ratio intervals touch at a single endpoint, the two heights still differ by $U/2$. For fixed $d>0$, sufficiently high bands give unique inversion because $p(U)$ and $p(U/2)$ both tend to $1/4$.

`ARGUED` To distinguish the two preparations with finitely many records, put $k=1-d$, $a=p(U)$ and $b=p(U/2)$. The separation between the ratio intervals is $\Delta=a/k-b$. If $\Delta>0$, set the threshold $\tau=(b+a/k)/2$. Take mutually independent records in the three groups, with counts $n_0,n_1,n_f>0$, scores in $[-1,1]$ and a population reference-mean difference of at least $G_0>0$. Classify by the sign of $\bar S_f-(1-\tau)\bar S_0-\tau\bar S_1$. Its expectation is $(\mu_1-\mu_0)(t-\tau)$, so weighted Hoeffding bounds the error probability by $\exp[-G_0^2\Delta^2/(8V(\tau))]$, with $V(t)=1/n_f+(1-t)^2/n_0+t^2/n_1$. If $\Delta\le0$ and the model admits the preceding pair of affine calibrations, a common ratio in the overlap gives identical full record laws and worst-case classification error at least $1/2$. With the click bit as score, both calibrations give reference-mean difference $1/2$.

For $\Delta>0$, the same $V$ controls the lower bound. Compare the original preparation at height $U/2$ with the rotated preparation at height $U$, whose ratio is $t_B=a/k$. Start with reference click probabilities $1/4,3/4$ in the first world and shift them by $r_0,r_1$ in the second. The fold click probability changes by $r_f=\Delta/2+(1-t_B)r_0+t_Br_1$. Cauchy–Schwarz under the constraint $r_f-(1-t_B)r_0-t_Br_1=\Delta/2$ gives a minimum weighted squared difference $\sum_{j=0,1,f}n_jr_j^2=\Delta^2/(4V(t_B))$. Equality uses $r_0=-\Delta(1-t_B)/(2n_0V(t_B))$ and $r_1=-\Delta t_B/(2n_1V(t_B))$. Since $t_B\in[1/4,1/2]$ and $0<\Delta<1/16$, the reference click gap in either world is at least $3/8$, all click probabilities lie in $[1/8,7/8]$, and the second world's gain $(1/2+r_1-r_0)/k$ and intercept $1/4+r_0$ sum to less than one.

If the model admits these calibrations and $G_0\le3/8$, use the click bit as the score. Two-point testing gives a worst-case classification error of at least $\tfrac14\exp[-16\Delta^2/(7V(t_B))]$, since the relative entropy of the full records is at most $64/7$ times the weighted squared difference. The upper and lower exponents have the same order because $V(t_B)\ge4V(\tau)/9$. For total count $N$, $V(\tau)\ge4/N$, with equality for real allocations $(n_f,n_0,n_1)=N(1,1-\tau,\tau)/2$. After classifying the preparation, the earlier reference-ratio inversion applies. On the continuous height band the slope bounds give an inverse amplification of order $U^3$. For fixed $d>0$, $\Delta$ tends to $d/(4k)$, so the classification count stays bounded at fixed confidence. The count for fixed height precision still grows on the order of $U^6$, with the lower bound already supplied by the [two-point comparison within the original preparation](#ou-fiber-clock-affine-references). Applying the bounds to an actual zero catalogue requires admissible preparations with the corresponding height separations and the stated record laws.

**Two separations in a finite zero catalogue.** `ARGUED` If the apparatus admits only a finite catalogue of heights, the ratio for candidate $(h,j)$ is $t(h,j)=p(h)/k_j$, with $k_0=1$ and $k_1=k$. Classifying the preparation uses the minimum ratio distance over pairs with different $j$. To recover height to within $\delta$, use instead the minimum ratio distance $g_\delta$ over pairs with $|h-h'|>2\delta$. If there are no such pairs, the midpoint of the full catalogue's height range already achieves the tolerance. For $g_\delta>0$, keep the candidates whose ratios lie strictly within $g_\delta/2$ of the estimated ratio. If the ratio error is smaller than $g_\delta/2$, the true candidate is retained and the remaining heights have diameter at most $2\delta$. Their range midpoint achieves the tolerance. For the lower bound, choose a pair attaining the minimum separation. When its ratio gap is below $1/16$ and each candidate admits the affine calibration constructed above for its respective case, the same weighted squared-difference witness applies.

`CERT` Take only the second, third, and fourth positive zeros, whose heights lie in $[31/2,31]$. Evaluate $p(h)/k_j$ on published ordinate enclosures using exact rational arithmetic. The cross-class ratio gap lies between $0.02969$ and $0.02970$, attained by the original preparation at zero 2 and the rotated preparation at zero 4. At $\delta=5/2$, the height gap $g_\delta$ lies between $0.00006478$ and $0.00006480$, attained by the original preparations at zeros 3 and 4. The critical-line theorem supplies the Cayley calibration for these candidates. The ordinate enclosures come from a separate numerical catalogue, and the preparations and comparator must satisfy the stated readout conditions. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Catalogue provenance and precision](https://www.lmfdb.org/zeros/zeta/Source) · [Three ordinates](https://www.lmfdb.org/zeros/zeta/list?N=2&limit=3).

The same catalogue gap criterion applies to [attitudes observed at departure and halfway across a spherical right triangle](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2). `ARGUED` For positive zero ordinate $h_j$, set the leg length to $e_j=2\arctan(1/(2h_j))$. The angle between the two attitudes is $a_j=\arcsin(\sin e_j/\sqrt2)$ on the direct route and $e_j$ on the wall route. The gate, initial fiber phase and laboratory frame are fixed within a trial. Given a preparation label $f(j)$, the threshold for identifying the route, measured in principal rotation angle per attitude, is
$$
r(f)=\tfrac14\min_{f(j)=f(k)}|a_j-e_k|.
$$
When each error is strictly smaller, the angle between the reports separates the candidates. The native right gates constrain the possible horizontal axes to two planes through the origin. A line in both planes supplies a common axis. The initial phases can align the two rotations about that axis, and fixed laboratory frames can split the angular gap evenly between the two readings, giving the same pair of reports at the threshold.

`CERT` Hide the index among the first 4,096 positive zeros. The closest pair uses zero 2,373 on the direct route and zero 3,582 on the wall route, giving $r\approx2.1424\times10^{-11}$ radians. Reporting the signs of $\cos(h_j\log p)$ at the six primes $2,3,5,7,11,13$ gives address 54 for both zeros, with the same sharp threshold. If the preparation device can look up one bit by index, the best table for this catalogue raises the threshold to about $4.5738\times10^{-8}$ radians. Giving different labels to all cross-route pairs less than $4r$ apart in angle requires coloring adjacent indices in the resulting graph differently. A two-color assignment attains the stated resolution, and an odd cycle of 1,825 edges gives the upper bound. [Zero ordinates and two interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296501635) · [Six-prime addresses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296566176) · [Optimal one-bit table and odd-cycle certificate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296639586)

**Guarantees under calibration bias.** `MODEL` Allow the fold's nominal probability to become $p(h)+e$ before the shared affine comparator, with $|e|\le\varepsilon\le1/16$. The offset is fixed across repeated trials, the full offset interval is allowed for each candidate, and the reference preparations follow the original model. The possible ratio for $(h,j)$ thus lies in the closed interval centered at $t(h,j)$ with half-width $\varepsilon/k_j$. An additional absolute error bound $r$ on the reported ratio increases every half-width by $r$.

`ARGUED` A uniform guarantee for the preparation label requires disjoint report intervals for every pair with different labels. A uniform height guarantee at tolerance $\delta$ requires disjoint report intervals for every pair with heights more than $2\delta$ apart. In either case each relevant pair must satisfy

$$
|t(h,j)-t(h',j')|>\varepsilon(1/k_j+1/k_{j'})+2r.
$$

The condition is also sufficient. Retain candidates whose report intervals contain the observation. They agree on the label, or the midpoint of their height range achieves tolerance $\delta$, according to the target. If the condition fails at $r=0$ and the model admits the earlier affine calibrations with reference clicks $1/4,3/4$ and common conditional record laws, the common ratio gives identical full record laws. If the incompatible candidates' ratio intervals have separation at least $g>0$, a statistical ratio error smaller than $g/2$ still gives the corresponding recovery guarantee.

`CERT` For the three zeros above, set $r=0$. The first $\varepsilon$ that prevents guaranteed classification lies in $(0.014,0.0141)$, attained by the original preparation at zero 2 and the rotated preparation at zero 4. For height tolerance $5/2$, the first such $\varepsilon$ lies in $(0.00003239,0.00003240)$, attained by zeros 3 and 4 within either fixed label. Both thresholds use rational interval arithmetic on the same ordinate enclosures.

**Canceling a shared bias with opposite folds.** `MODEL` Use the [two opposite folds of the same spherical right-angle cell](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock), retaining their orientation labels and sharing an affine comparator. Their nominal probabilities are $1/4\pm c(h)$, with $c(h)=p(h)-1/4$. Allow fixed offsets $e_+,e_-$ before the comparator, each of absolute value at most $\varepsilon\le1/16$, with an absolute half-difference at most $\eta\le\varepsilon$. In terms of their midpoint $e$ and half-difference $d$, the constraints are $|e|+|d|\le\varepsilon$ and $|d|\le\eta$. The midpoint and half-difference of the ratios $t_+,t_-$ are $m=(1/4+e)/k_j$ and $w=(c(h)+d)/k_j$. Taking the half-difference cancels the common bias $e$ and leaves a residual controlled by $\eta$.

`ARGUED` For two candidates, let $a=|1/(4k_j)-1/(4k_{j'})|$ and $b=|c(h)/k_j-c(h')/k_{j'}|$ be the absolute gaps of their unbiased midpoints and half-differences. Put $S=1/k_j+1/k_{j'}$. The distance between their permitted ratio sets in the original maximum norm is

$$
D=\max\{0,\ a+b-S\varepsilon,\ b-S\eta\}.
$$

The two candidates have perturbation sets of the same convex, centrally symmetric shape, scaled by $1/k_j$ and $1/k_{j'}$. Their difference set therefore has that shape scaled by $S$. The identity $\max(|\Delta m+\Delta w|,|\Delta m-\Delta w|)=|\Delta m|+|\Delta w|$ gives the lower bound from the total correction budget $S\varepsilon$ and the half-difference budget $S\eta$. To attain it, remove $y=\min(b,S\eta)$ from the half-difference gap and then remove $\min(a,S\varepsilon-y)$ from the midpoint gap. Setting $\eta=0$ recovers the distance $b+\max(0,a-S\varepsilon)$ for a fully shared offset.

If each reported ratio has absolute error at most $r$, a uniform label or height-tolerance guarantee holds exactly when every incompatible pair satisfies $D>2r$. If $D\le2r$, the midpoint of two ratio vectors attaining the minimum distance is a common report. With strict separation, retain compatible candidates and use their common label or the midpoint of their height range, as above.

For a known preparation label $j$ on the continuous height band $[H,U]$, take $H\ge1$ and $0<2\delta<U-H$. Here $a=0$, and $c$ is strictly decreasing and strictly convex on the band. The hardest incompatible height pairs approach $U-2\delta,U$. The uniform guarantee of height error at most $\delta$ holds exactly when $2\eta+2k_jr\le c(U-2\delta)-c(U)$. Equality still guarantees the tolerance because only heights strictly more than $2\delta$ apart are incompatible. For fixed $\delta$, the right-hand side is asymptotic to $\delta/(2U^3)$ as $U$ increases.

`CERT` For the same three zeros, set $\varepsilon=1/16$. All candidate pairs satisfy $a+b<S\varepsilon$. At $\eta=0$, the minimum $D$ for classifying the preparation lies in $(0.00001610,0.00001612)$, and for height tolerance $5/2$ it lies in $(0.00004867,0.00004870)$. At $r=0$, the same rational ordinate enclosures give the first colliding $\eta$ in $(0.00000760130,0.00000760132)$ and $(0.00002296991,0.00002296993)$, respectively. The critical pairs are the two preparations at zero 4 and the original preparation at zero 3 paired with the rotated preparation at zero 4. At each threshold, an incompatible pair already yields identical ratios in both orientations.

**Ratios and clicks with orientation labels removed.** `ARGUED` If the apparatus returns the two computed ratios as an unordered pair, sort both pairs and take the maximum coordinate difference. Matching in sorted order gives a distance no larger than cross matching. Swapping the two coordinates negates the half-difference and preserves the allowed offsets and report-error bounds. Thus for unordered reports the same formula for $D$ applies with $b$ replaced by $\big||w_0|-|w'_0|\big|$, where $w_0,w'_0$ are the nominal signed half-differences. Here $w_0=c(h)/k_j$ is positive, so the sharp preparation and height tolerances still apply. If the physical target includes the sign of the half-difference, $w_0$ and $-w_0$ give the same unordered report set.

`MODEL` Suppose the apparatus removes labels before aggregation and records only the total number $N$ of clicks in each pair. Each pair consists of independent Bernoulli trials in the two orientations, and the pairs are independent. The click probabilities are $u+v,u-v$, with a fixed common baseline $u$ bounded away from $0$ and $1$, and $v=g\,c(h)$ for a known gain $g>0$. This model sets the antisymmetric calibration offset to zero. The probabilities of $N=0,1,2$ in order are

$$
\big((1-u)^2-v^2,\ 2u(1-u)+2v^2,\ u^2-v^2\big).
$$

`ARGUED` On the continuous height band $[H,2H]$, for sufficiently large $H$, estimating height to a fixed absolute tolerance $\delta>0$ at fixed confidence greater than $1/2$ requires $\Theta(H^{10}/\delta^2)$ pairs when observing only $N$. Sample means estimate $u=\mathbb E N/2$ and $\Pr(N=2)$. Use them to estimate $v^2=u^2-\Pr(N=2)$, project onto its admissible interval, and invert. At fixed confidence both estimation errors are of order the reciprocal square root of the pair count, and $|(v^2)'|$ is of order $H^{-5}$ on the band. When the two labels are retained on every pair, half the signed click difference estimates $v$ directly, and $|v'|$ of order $H^{-3}$ gives $\Theta(H^6/\delta^2)$ pairs. For lower bounds, use two heights in the band separated by $3\delta$ with the same $u=1/2$. Bounds on the squared differences of the finite probability tables give per-pair relative entropies of at most $O(\delta^2 H^{-10})$ for the total and $O(\delta^2 H^{-6})$ for labeled clicks. Two-point testing gives the stated lower bounds.

**Sample lower bounds for actual zero catalogues.** `ARGUED` If the apparatus can prepare all positive zeros in $[H,2H]$, the [critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the bound on the argument term supply actual ordinates for the lower bound. Let $N_+(T)$ count with analytic multiplicity and include the upper endpoint. In the Riemann–von Mangoldt formula the derivative of the main term is $(2\pi)^{-1}\log(T/(2\pi))$ and the remainder is $S(T+0)+O(T^{-1})$. Applying the critical-line theorem to the estimate of Carneiro, Chandee and Milinovich gives $|S(T+0)|\le(1/4+o(1))\log T/\log\log T$ uniformly at endpoints in the band. Fix $\sigma>0$ and put $\ell=(\pi+\sigma)/\log\log H$. Across any window of length $\ell$ in the band, the main term increases by $((\pi+\sigma)/(2\pi)+o(1))\log H/\log\log H$. The change in the remainder has absolute value at most $(1/2+o(1))\log H/\log\log H$, so every $(t,t+\ell]\subset[H,2H]$ contains a zero. [Argument bound, Section 1 and Theorem 1](https://arxiv.org/pdf/1503.00955)

For $0<\delta\le H/10$, set $\tau=\max(\delta,\ell)$ and take one zero from each of the two windows starting at $3H/2$ and $3H/2+4\tau$. Their ordinates differ by between $3\tau$ and $5\tau$, hence by more than $2\delta$. Using these two points in place of the continuous height pair replaces $\delta^2$ by $\tau^2$ in the per-pair relative entropy bounds. This gives $\Omega(H^{10}/\tau^2)$ pairs with only totals and $\Omega(H^6/\tau^2)$ with labels retained. The previous estimators and derivative bounds give the corresponding upper bounds $O(H^{10}/\delta^2)$ and $O(H^6/\delta^2)$ uniformly over this range of $\delta$. If $\liminf_{H\to\infty}\delta\log\log H>0$, including fixed $\delta>0$, then $\tau=O(\delta)$ and the orders match. An apparatus restricted to a selected subcatalogue still needs a pair with comparable separation in that subcatalogue.

**Finite catalogues and the mean spacing scale.** `ARGUED` For a nonempty finite catalogue in $[H,2H]$, let $d_\delta$ be the smallest height difference strictly greater than $2\delta$. If no such pair exists, return the midpoint of the full height range. Otherwise, in the same click model at fixed confidence greater than $1/2$, estimating height to tolerance $\delta$ requires $\Theta(H^{10}/d_\delta^2)$ pairs with only totals and $\Theta(H^6/d_\delta^2)$ with labels retained. Let $G$ be the smallest gap on $v^2$ or $v$, respectively, among incompatible pairs. Estimate that scalar to error $G/3$, and retain the candidates within $G/3$ of the estimate. Their height range has width at most $2\delta$. The pair attaining $G$ gives the matching lower order by taking $u=1/2$ for both candidates. The derivative bounds give $G$ of order $H^{-5}d_\delta$ and $H^{-3}d_\delta$, respectively, with constants allowed to depend on the fixed gain.

To find a pair of actual zeros, it suffices to find two nonempty windows. Set $\ell_0=2\pi m/\log H$ for a sufficiently large fixed $m$. Riemann–von Mangoldt gives $N_+(t+\ell_0)-N_+(t)=m+S(t+\ell_0)-S(t)+O(\ell_0+H^{-1})$ in the band, omitting endpoints that coincide with zeros in the integral. Fujii's second-moment bound thus limits the measure of empty-window starts to $O(H\log(2+m)/m^2)$. Choose $m$ so this is less than $H/16$. Put $\tau_0=\max(\delta,\ell_0)$ and let the windows start at $t\in[H,5H/4]$ and $t+4\tau_0$. For $0\le\delta\le H/10$ both windows lie in the band for sufficiently large $H$. The two empty-window conditions exclude a total measure of at most $H/8$, so some pair of actual ordinates is separated by between $3\tau_0$ and $5\tau_0$. [Fujii's second moment, Proposition 2](https://arxiv.org/pdf/2503.15449v4#page=4)

Consequently, in the complete zero catalogue $d_\delta$ is at most a constant multiple of $\max(\delta,1/\log H)$. If $\liminf_{H\to\infty}\delta\log H>0$ and $\delta\le H/10$, this bound and $d_\delta>2\delta$ give matching sample orders. Finer accuracy can be quantified using the actual $d_\delta$ of the catalogue. The unconditional second moment gives the two-window witness. The frozen critical-line theorem supplies the Cayley coordinates for the corresponding actual-zero preparations.

## Which fiber timings survive a change of horizontal connection? {#ou-fiber-clock-connection-alias}

`CERT` Start at $x=(-109,25,63,-13)/\sqrt{16644}$, apply gates $30030,14$ to obtain $y,z$, and use gate $910$ to reach $z$ directly from $x$. The short round great-circle arcs form an exact right triangle. Also prepare the three conjugate vertices for a mirror experiment. [Integer calculation of the right angle](appendix-a-rational-orthogonal-gates.md). At $H(x)$ the unnormalized horizontal body coordinates of the first and direct tangents are $(5548,-9728)$ and $(5256,-8436)$, with determinant $4327440$. The other four projected arcs miss $H(x)$ because each real plane spanned by its endpoints intersects $\operatorname{span}_{\mathbb R}(x,xi)$ only at zero. Local base coordinates $(s,t)$ can thus put the two projected arcs on the coordinate axes, parametrized by their original round arc lengths.

`ARGUED` Fix the base metric $g_B$ and standard connection $\alpha_0=\langle dq,qi\rangle$, with initial fiber radius one. Allow total-space metrics $H^*g_B+\ell^2(\alpha_0+H^*d\chi)^2$. Take a smooth cutoff $\eta$ equal to one on $[-1/4,1/4]$ and zero outside $[-1/2,1/2]$. Choose $R>0$ small enough that the coordinate square misses the other four edges. Put $f(s)=s^2\eta(s/R)/R$, $\ell^{-1}=1+c f'(s)\eta(t/R)$, and $\chi=c p f(s)\eta(t/R)$. Here $c>0$ is small enough to keep $\ell>0$ and $p$ is the constant reading of $\alpha_0$ on the first leg's round unit tangent. Extend by the original metric outside the square. Along the first leg the lifted tangent gives exactly $p$ under $\ell(\alpha_0+d\chi)$. On the direct leg both perturbations have zero tangential contribution. All six prescribed arcs therefore retain their pointwise speeds. The connections differ by an exact form and give the same Hopf phase on every closed loop. Also $\chi$ vanishes at all prepared endpoints.

At the initial base point the original $d\ell=0$ changes to $d\ell=-2c\,ds/R$. There is an independent reading for this difference. At $(R/8,0)$ a complete fiber orbit has circumference relative to the initial fiber circumference $1/(1+c/4)$ in place of one. Thus these finitely many right and mirrored routes allow different fiber-length gradients even with full speed traces and closed-loop phases. Measuring a fiber circumference at another base point distinguishes the models.

## Approximating a continuous fiber phase with native words {#ou-fiber-phase-native-word-readouts}

`MODEL` How accurately can the $64$ native gates reproduce a continuous fiber phase $T_a(q)=q(\cos a+i\sin a)$ for $0\le a\le\pi/2$? Allow arbitrary word lengths and use the real operator norm on signed spinors. The closest single word has error $2\sin(\min(a,\pi/2-a)/2)$. On input $1$ every word outputs a Hurwitz unit. These are the $8$ signed coordinate units $\{\pm1,\pm i,\pm j,\pm k\}$ and the $16$ half-integral units $(\pm1\pm i\pm j\pm k)/2$, with four independent signs in the latter expression. The inner product of any of the $24$ possibilities with $\cos a+i\sin a$ is at most $\max(\cos a,\sin a)$. The identity minimizes the error for $0\le a\le\pi/4$, and right multiplication by $i$ minimizes it for $\pi/4\le a\le\pi/2$. At $a=\pi/4$ both give the same error $2\sin(\pi/8)$ on every unit spinor. Gates $1$ then $330$ implement right multiplication by $i$.

If the detector instead averages the signed output vectors over a random choice of words, the smallest operator error is $(\cos a+\sin a-1)/\sqrt2$. Every Hurwitz output $(w,x,y,z)$ of input $1$ satisfies $w+x\le1$. The perpendicular projection of the target onto $w+x=1$ lies on the edge from $1$ to $i$. Mixing the two corresponding right multiplications realizes that projection with the same error for every unit input. A detector that divides the averaged vector by its norm can even reproduce the target direction exactly on every input. Choose the two words with probabilities proportional to $\cos a$ and $\sin a$. The retained norm is then $1/(\cos a+\sin a)$, the greatest possible when the mean must point in the exact target direction for input $1$. Recording this norm distinguishes directional agreement from exact action on each spinor.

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

`MODEL / ARGUED` When the two readings share an ordinate, their dot product retains the spherical excess even after both gate addresses are erased. Horizontally lift the direct arc and its right-corner alternative from the same spinor, giving end states $q_D$ and $q_D\exp(iE/2)$. Use the [critical-line conclusion of classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and draw a positive ordinate $\gamma$ uniformly with multiplicity up to $T$. Conditional on that ordinate, draw six independent signs per gate with means $\cos(\gamma\log p)$, using $(2,3,5)$ on the left and $(7,11,13)$ on the right. Draw the two gates independently conditional on the same $\gamma$. Apply the first to the direct lift and the second to the test lift, then take the dot product of the resulting Hopf unit vectors. At a fixed direct frame its limiting mean is $(9/64)\cos E$. On the octant the direct baseline therefore tends to $9/64$ and the direct-versus-corner mean to zero. A fresh ordinate for each gate instead makes their mean dot product tend to zero.

To detect a small angle to first order, add a positive quarter turn to the test spinor. Fix $P,Q,\lambda>0$ and take leg lengths $P\epsilon,Q\epsilon$, where $\epsilon=\lambda\gamma/(\gamma^2+1/4)$. Use the orientation $\tan(E_\gamma/2)=\tan(P\epsilon/2)\tan(Q\epsilon/2)$ and a smooth direct frame with a limit as the legs shrink. Average with multiplicity over $T\le\gamma<2T$ and subtract the corner mean from the direct baseline at the same quarter-turn control. Multiplying the difference by $T^2$ gives the limit $9PQ\lambda^2/256$. This response uses the shared ordinate and the additional phase. [Conditional gate moments, quarter-turn control and octave computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298546612)

With a fixed instrument error, how many readings resolve the small turn? Calibrate the direct frame to the identity at each height and write the dot product as $a\cos E+b\sin E$. After drawing the addresses, toss one independent fair coin shared by both gates. On heads, flip the last two signs of each address whose six signs have positive product. On tails leave both addresses alone. Before applying the involution the two sine readings can have unequal weights at finite cutoff. For example, in the identity direct frame at $T=23$, the mean sine coefficient over the first two positive zeros is about $0.0240383$. [Independent two-zero calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300055461) The involution preserves $a$ and reverses $b$ for every pair. Averaging over the coin therefore balances the two sine readings at each actual ordinate. When the involution is applied, it costs at most two flips per address and one on average for uniform addresses. Both costs are minimal among simultaneous bijections that preserve every cosine coefficient and reverse every sine coefficient.

`MODEL / ARGUED` Put $\kappa=PQ\lambda^2/2$. Sample zeros uniformly with replacement from the octave $[T,2T)$, counting multiplicities. Prepare each pair independently and add independent Gaussian error of fixed standard deviation $\sigma>0$ to the scalar reading. The recorded data may include the ordinate. Erase the addresses, the coin and the individual flips. The direct-minus-corner mean difference satisfies $T^4\Delta_0\to21\kappa^2/1024$ at zero control and $T^2\Delta_+\to9\kappa/128$ at a positive quarter-turn. A fixed testing advantage requires $\Theta(T^8)$ independent readings at zero control and $\Theta(T^4)$ at quarter control. Thresholding the sample mean midway between the two expectations gives the upper bounds. At zero control, mirror symmetry cancels the first-order density change, giving one-sample relative entropy $O(E_\gamma^4)$. At quarter control it is $O(E_\gamma^2)$. Relative entropy adds over the independent samples, yielding the corresponding lower bounds. [Mirror control, optimal flip counts and finite-height replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299009577)

A tagged scalar population mean with nonzero response can also measure the signed transport angle. Suppose both routes share $r(t)=o+A\cos t+B\sin t$, with $A^2+B^2>0$ and stationary bias, gain and mounting phase. If a sampled right trigram can be rewritten before the gate is applied, one programmed native gate per trial realizes each of the four observed phases. Put $P(s,t,u)=(s,-u,t)$. In the preceding right-axis formula, $P$ sends the coordinates $(J,K)$ to $(-K,J)$. Keep the same underlying sampling law, left trigram and original left tag, and apply $P^m(s,t,u)$ on the right to rotate that axis by $m\pi/2$. Each signed quarter-turn changes exactly one bit. With opaque, immutable addresses, the eight right trigrams generate $24$ Hurwitz units. Only $\{\pm1,\pm i\}$ commute with $i$, giving pure fiber phases $0,\pi\bmod 2\pi$. A calibrated external phase shifter or the holonomy of an oriented octant loop and its reverse can then supply the additional pure fiber phase $q\mapsto q\exp(i\theta/2)$ at $\theta=\pm\pi/2$. [Address-by-address programmable-gate calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294771014)

Read $x=r(0),y=r(\pi/2)$ on the direct route and $z=r(E)$ on the broken one. If $|z-y|\ge|z-x|$, take $w=r(E+\pi/2)$ and set $(x_0,y_0)=(x,y)$. Otherwise take $w=r(E-\pi/2)$ and set $(x_0,y_0)=(y,x)$. Put $V=y_0+w-x_0-z$ and $U=z+w-x_0-y_0$. If $V^2+U^2>0$, the pair $(V^2-U^2,2VU)/(V^2+U^2)$ gives $(\cos\delta,\sin\delta)$, with $\delta=E$ in the first branch and $\delta=\pi/2-E$ in the second. If the selected branch gives $U=V=0$, all four readings agree and $E=0\bmod 2\pi$. Four adaptively chosen exact population means therefore recover the signed angle on the full circle. Three adaptive settings are insufficient, and the minimum for predetermined settings is five. [Identifiability lower bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294460374) · [Four quarter-turn settings and exact rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294551316)

::: {.theorem #thm-ou-native-adaptive-quarter-readout title="Four adaptive quadrature readings identify an oriented rotation" lean="D5/S3/Observer/Tomography/AdaptiveQuarterObserver.trace_identifies"}
Let $x,y,z,w$ be four readings in a linearly ordered commutative ring. A fit of the coordinates $(c,s)$ consists of $o,a,b$ with $a^2+b^2>0$, $c^2+s^2=1$, $x=o+a$, $y=o+b$ and $z=o+ac+bs$. It also requires $w=o+bc-as$ if $|z-x|\le|z-y|$, and $w=o+as-bc$ otherwise. Any two fits to the four readings give the same $(c,s)$.
:::

::: proof
In the first branch use $V,U$ above. The unit-circle identity gives $(V^2+U^2)c=V^2-U^2$ and $(V^2+U^2)s=2VU$. If $V^2+U^2>0$, cancel the common factor to compare the two fits. The other branch exchanges the reference readings and the corresponding rotation coordinates. When both auxiliary quantities vanish, the branch rule forces a constant record, and positive response energy forces $(c,s)=(1,0)$. The full proof is checked by the Lean kernel.
:::

## How much uncertainty does one Hopf direction leave in a signed comparison? {#ou-fiber-clock-signed-score-interval}

`ARGUED` Fix the reference imaginary axis $i$. Keep only $H_i(p),H_i(q)$ for two unit spinor preparations $p,q$, and let $\beta\in[0,\pi]$ be the angle between the two base directions. The signed AXIOM-Ω score is $K=(1+\langle p,q\rangle)/2$. Write the relative spinor as $\bar p q=w+xi+yj+zk$. The dot product on the base is $\cos\beta=2(w^2+x^2)-1$. Moving $q$ on its fiber by right multiplication by $e^{ti}$ preserves the two recorded directions and changes the signed overlap to $w\cos t-x\sin t$. Thus for the given pair of directions the attainable scores form exactly the interval

$$
\frac{1-\cos(\beta/2)}{2}\le K\le\frac{1+\cos(\beta/2)}{2}.
$$

For a single estimate under absolute error, the interval midpoint $1/2$ attains the smallest worst-case error $\cos(\beta/2)/2$. Opposite base directions determine the score $1/2$. Identical directions allow every score from zero to one. If a separate calibration establishes $\langle p,q\rangle\ge m\ge0$, put $M=\cos(\beta/2)\ge m$. The endpoints then become $(1+m)/2,(1+M)/2$ and the smallest worst-case error falls to $(M-m)/4$. For nearby preparations this identifies the additional information needed to obtain a correspondingly small error from one direction: proximity of the signed lifts must also be established.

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

A single right join can give exactly the same passage bits as the identity. Divide the three norm-$25$ quaternions $25,\ 20+15i,\ 16+12i+15j$ by $25$ to obtain $x,y,z$ on round unit $S^3$. The two short legs and the direct arc have overlaps $u=v=4/5$ and $w=16/25=uv$. The join is orthogonal and the two logarithmic book clocks both read $-K_0\log(16/25)$. The Gram formula gives a transport fidelity loss of $1/82$. In the common left-trivialized frame, folded transport followed by inverse direct transport has rotor proportional to $9+k$. Align that frame's $i,j,k$ with the three coordinate axes of the gate cube and use the relative rotor $X=(9+k)/\sqrt{82}$ as the gate seed. Compare it with the seed $X=1$. Their nearest-node angles are $\tau=2\arctan(1/9)$ and zero. For the former seed all eight self-match cosines are $121/123$, and every other turn is at least $\gamma-\tau$. Fix $\delta=\arccos(49/50)$. Since $121/123>49/50$ and $\tau,\delta<\delta_0<\gamma/2$, both seeds pass exactly the eight labels with $u_a=-u_b$. [Gram formula for direct and folded transport](appendix-a-hopf-fiber-clocks.md#ou-s3-transport-gram-deficit)

The labelled passage bits coincide, so the acceptance probabilities are exactly equal under any shared address weights. By [@thm-ou-ch03-imported-rh], all nontrivial zeros lie on the critical line. Fixing the seed and tolerance before sampling zeros with analytic multiplicity gives the existing depth-one weight $(1+O(1/\log T))/64$ per label, with $T$ now the zero-height cutoff. The recovered $\tau$ is an $\mathrm{SO}(3)$ angle. The geodesic distance on unit $S^3$ to the closer of the two lifts of the nearest node is $\tau/2$. The radius of the planar S-divider arc has its own length calibration. Applying this comparison to routes with one or two right joins on the minimal arc body requires corresponding paths and endpoint frames in the body's actual metric and connection. Converting the book reading to physical elapsed time also requires a speed law and clock calibration along those paths. [Six-prime law for fixed gate words](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [Routes with one and two right turns](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) · [Connection on the actual body boundary](appendix-a-hopf-fiber-clocks.md#ou-actual-body-holonomy)

### Can dot products from several axes recover the sign? {#ou-fiber-scalar-triad}

`ARGUED` Let two preparations rotate identical sets of reference needles. Each needle reports only the dot product $d_n=H_n(p)\cdot H_n(q)$ of its two final directions. Write the relative spinor as $\bar p q=w+v$ with imaginary part $v$. Quaternion conjugation gives $d_n=2w^2-1+2(v\cdot n)^2$. For two orthogonal needles $i,j$, put $A=(1+d_i)/2,\ B=(1+d_j)/2$. The attainable values of $t=w^2$ fill precisely

$$
\max(0,A+B-1)\le t\le \min(A,B).
$$

The three squared components of $v$ are $A-t,B-t,1-A-B+t$. For every $t$ in the interval, taking square roots produces a unit spinor. Adding the $k$ needle gives $w^2=(1+d_i+d_j+d_k)/4$.

Give the unit needles positive weights $a_n>0$ summing to $1$, and put $D=\sum_n a_n d_n$ and $M=\sum_n a_n nn^\mathsf T$. The formula above gives the bias of $(1+3D)/4$ relative to $w^2$ as $(3/2)v^\mathsf T(M-I/3)v$. The estimate is exact for every spinor precisely when $M=I/3$. At fixed $|w|$ the largest absolute bias is $(3/2)(1-w^2)\|M-I/3\|_{\rm op}$, attained on an eigenvector whose eigenvalue has largest absolute value for the centered matrix.

At a calibrated relative half-angle $0<c\le\pi/6$, do matching readings in a few directions determine the whole directional response? Use the [common clock for two orthogonal-axis rotations](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-orthogonal-turn-clock). Write the endpoint of the two-leg route as $q=e^{dU}$, where each leg has length $a$ and $d=\arccos(\cos^2a)$. The direct route follows the resultant axis to $p=e^{2aU}$. At the same speed both routes cover length $2a$ in the same time. As $a$ increases from zero to $\pi/4$, the relative half-angle $c=2a-d$ increases strictly from zero to $\pi/6$. Rotating both paths together changes their relative axis while preserving the clock and $c$. The probe frame stays fixed when comparing these preparations.

`ARGUED` Write $\bar p q=\cos c+\sin c\,u$ for a unit imaginary axis $u$. Set $P=uu^\mathsf T$ and $g=2\sin^2c$. Then $d_n=1-g+g\,n^\mathsf T P n$. The whole directional response determines the projector $P$, hence the unoriented axis. When the relative axes are $i$ and $j$, all four body-diagonal needles give $1-2g/3$ in both preparations. The reading along $i$ is $1$ in the first and $1-g$ in the second.

For a set $N$ of needles, let $A_N(D)=(n^\mathsf T Dn)_{n\in N}$ on the space of traceless symmetric matrices. Two different unoriented axes can give the same report precisely when the kernel contains a nonzero singular matrix. Its spectrum is $(t,-t,0)$, so dividing the matrix by $t$ gives the difference of two orthogonal axis projectors. With at most three needles, the five-dimensional space leaves a kernel of dimension at least two. An invertible matrix and its negative have determinants of opposite signs. A semicircle joining them within the kernel and avoiding the zero matrix must pass through a singular matrix. Four needles suffice exactly when the kernel is generated by a single invertible matrix. This is the tomography criterion for measurements under a rank constraint. [Heinosaari, Mazzarella and Wolf, Propositions 4–5](https://arxiv.org/html/1109.5478#S3.SS2)

Normalize $(1,1,1),(1,-1,1),(-1,1,1),(7,1,5)$ to obtain four needles. The first three zero-difference equations force the three off-diagonal entries to vanish. The fourth gives $49D_{11}+D_{22}+25D_{33}=0$. Together with zero trace this leaves a kernel generated by $K=\operatorname{diag}(1,1,-2)$. Four needles chosen only from the three coordinate axes and four body diagonals always leave a singular matrix in the kernel. With at most one coordinate needle, two unmeasured coordinate axes give the same report. With two coordinate needles and two diagonals, set the diagonal entries to zero and take the off-diagonal entries to be the cross product of the two sign rows. One component is zero, so the determinant vanishes. With three coordinate needles and one body diagonal, two off-diagonal entries can cancel in the diagonal reading, again leaving a singular matrix. Two coordinate axes and any three body diagonals span the full five-dimensional measurement space. Five needles are therefore minimal within these two native direction orbits.

For the four-needle design, the row Gram matrix is $G_{rs}=(n_r\cdot n_s)^2-1/3$. Substitution gives $G-I/16$ positive definite, so the smallest singular value of $A_N$ on the orthogonal complement of $K$ exceeds $1/4$. For a difference $D=P-P'$ of two fixed-axis projectors, $|\langle D,K\rangle|=3|D_{33}|\le3\|D\|_{\rm F}/\sqrt2$ and $\|K\|_{\rm F}=\sqrt6$. The distance of $D$ from the kernel is therefore at least $\|D\|_{\rm F}/2$. If the Euclidean distance between two four-needle reports is $\delta$, the projectors differ by at most $8\delta/g$ in Frobenius norm and readings in any additional direction differ by at most $4\sqrt2\,\delta$. If the axis can vary randomly and only means are retained, the four readings coincide for a fixed $k$ axis and a preparation choosing $i$ and $j$ with equal probability. The second moments differ by $-K/2$. The readings along $k$ differ by $g$.

`MODEL` Take classical RH as input and choose the positive zero with ordinate $\gamma$ near $14.134725$ in the [certified height window](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings). Calibrate the relative half-angle with the square root of the Cayley phase $(\rho-1)/\rho$ having positive real part, for $\rho=1/2+i\gamma$. This gives $c=\arctan(1/(2\gamma))$ and $g=2/(4\gamma^2+1)$. The two equal-clock preparations still agree exactly on the four body diagonals. The omitted coordinate needle distinguishes them by between $0.00249$ and $0.00250$. Using the zero label as an angle is a specified instrument calibration. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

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

## The global rational projective reflection of the minimal arc body {#ou-revolved-projective-reflection}

`ARGUED` Use the actual meridian equation of [quantum geometry §30.4.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md). Let $V$ be the two-coordinate transverse blind plane for the three-dimensional spindle, or the whole imaginary quaternion space for its four-dimensional analogue. For a nonzero projective spinor $q=[a+b]$ with $a>0$ and $0\ne b\in V$, write $x=a/\sqrt{a^2+B}$, $y=\sqrt B/\sqrt{a^2+B}$, $v=b/\sqrt B$ and $B=b\cdot b$. A boundary readout in the actual causal coordinates is

$$
U=\frac{1+y-x}{2},\qquad W=\frac{x+y-1}{2}v.
$$

Since $x^2+y^2=1$, the radial width $r=|W|$ obeys $(U-1/2)^2+(r+1/2)^2=1/2$. Conversely, for an ordinary boundary point use $x=1+r-U$, $y=U+r$, $v=W/r$. It has positive $x,y$ and lies on the unit circle of the labelled meridian. The scalar ray gives the past tip. All pure-imaginary rays give the future tip. Collapsing the pure-imaginary projective subspace to that one tip yields a continuous bijection from the compact projective quotient to the real revolved boundary, hence a homeomorphism. The solid interior has an additional relative radial coordinate.

The stated past–future map $(U,W)\mapsto(1-U,W)$ interchanges $x,y$ with $v$ preserved. Its global homogeneous rational realization on ordinary rays is

$$
F(a+b)=B+ab,\qquad F(F(q))=aBq,\qquad N(F(q))=B N(q),\qquad N(q)=a^2+B.
$$

The existing Omega ternary heap realizes this gate on an ordinary ray by $[b,q,1]=[b\bar q]=[B+ab]$, selecting the imaginary part $b$ of the current state. With the two tips exchanged separately, this is a projective involution, including on the rational boundary carrier. In the affine ray chart $t=b/a$ it is the rational inversion $t\mapsto t/(t\cdot t)$, with $0$ and infinity interchanged in the compactification. The formula also recovers the exact book chord-slope rule: $x=2m/(1+m^2)$, $y=(1-m^2)/(1+m^2)$, and replacing $m$ by $(1-m)/(1+m)$ exchanges the two entries. The named half-beat rays $[1+i]$, $[1+j]$ are fixed at the waist and have squared-norm class two. Ordinary rational rays can have algebraic real body readouts. The continuous past–future map on the projective quotient is well defined because the pure-imaginary tip has been collapsed.

The radial equivalence has a complete rational invariant. Set $J=a^2B/(a^2+B)^2$, equal to $x^2y^2$. For positive squared magnitudes $A,B,C,D$ one has the exact factorization

$$
AB(C+D)^2-CD(A+B)^2=(AD-BC)(BD-AC).
$$

Thus two positive radial ratios give equal $J$ precisely when they agree or are reciprocal. Together with the oriented transverse direction, this identifies exactly the original ray and its past–future reflection. The invariant determines the actual width through $r=(\sqrt{1+2\sqrt J}-1)/2$, and its maximum $1/4$ occurs exactly at the waist.

There is a precise comparison with cross-meridian spinor geometry. For $q=(a,b),p=(c,d)$ set $B=b\cdot b$, $D=d\cdot d$, $z=b\cdot d$. The homogeneous dot gives $F(q)\cdot F(p)=BD+acz$. Its squared change satisfies

$$
(F(q)\cdot F(p))^2-BD(q\cdot p)^2=(BD-a^2c^2)(BD-z^2).
$$

After division by $BDN(q)N(p)>0$ this is the exact change of projective fidelity. Along a meridian the direction factor vanishes. For noncollinear imaginary directions the overlap is preserved precisely when the two positive radial ratios are reciprocal. Its increase or decrease follows from the first factor. The actual Euclidean boundary metric has a different transverse scale: put $x=\cos\theta$, $y=\sin\theta$ and $r(\theta)=(\cos\theta+\sin\theta-1)/2$. Since $U'^2+r'^2=1/2$, the induced line element is $d\theta^2/2+r(\theta)^2d\Omega_V^2$, where $d\Omega_V^2$ is the unit direction-sphere metric. It is invariant under $\theta\mapsto\pi/2-\theta$. The meridian factor implements constant geometric arc speed for constant angular speed. The round spinor line element has transverse factor $\sin^2\theta$, which generally differs across the reflection. The two exact metric readings specify the geometric condition for an actual path-clock registration.

**Which native actions descend through this quotient?** `ARGUED` Write $\rho$ for the boundary registration above, and let $E=\mathbb R1\oplus V$, with $\dim V\ge2$. An orthogonal automorphism $L$ of $E$ makes $\rho L$ constant on the collapsed fiber $\mathbb P(V)$ exactly when $L(V)=V$. Indeed an invertible linear map sends distinct rays to distinct rays, so the whole image of $\mathbb P(V)$ cannot lie in an ordinary singleton fiber. It must remain in the collapsed fiber, and equal dimension gives equality. Conversely, preserving the sole nonsingleton fiber respects the equivalence relation. Orthogonality makes this equivalent to preserving the scalar ray. For a native operator initially defined on all quaternions, applying this criterion to a selected $E$ also requires $L(E)=E$.

Put $S=\{(1+\alpha_1i+\alpha_2j+\alpha_3k)/2:\alpha_j=\pm1\}$. On the whole-imaginary-space analogue, a native word endpoint $L(q)=Aq\bar B$, $A,B\in H$, descends exactly when

$$
L(1)=A\bar B=\pm1,\qquad A=\pm B,\qquad L=\pm\operatorname{Ad}_B.
$$

Here $H=Q_8\cup\{(\pm1\pm i\pm j\pm k)/2\}$ is the existing Hurwitz unit group, with $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. For $s=(1+i+j+k)/2$, the relations $s^3=-1$ and $sQ_8s^{-1}=Q_8$ give the three cosets $Q_8,Q_8s,Q_8s^2$ and their 24 elements. Native words generate all of $G=(H\times H)/\{\pm(1,1)\}$: ratios of two letters with a common second factor give $(u\bar v,1)$. The Hamming-distance-two ratios generate $Q_8$, while $u=s,v=\bar s$ gives $s^2$, where $s=(1+i+j+k)/2$ and $s^3=-1$. These ratios therefore generate $H$, and the same argument applies on the right. Conjugation $H\to\mathrm{SO}(3)$ has kernel exactly $\{\pm1\}$; its image consists of the four even sign changes from $Q_8$ and the three cyclic coordinate permutations from $s$. Thus exactly 24 signed word operators, or 12 projective actions, descend on the full-imaginary boundary. They act as $(U,W)\mapsto(U,R_BW)$, preserve the boundary metric above, fix both tips, and commute with $F$ because they preserve the scalar coordinate and imaginary squared norm. Since $F$ exchanges the tips, it is not one of these native actions.

For a single address both factors belong to $S$ and have scalar part $1/2$, excluding $A=-B$. Precisely the **8 of 64** letters with $A=B$ descend on this larger boundary. On the original selected $V=\operatorname{span}(i,j)$ one additionally needs $R_B(V)=V$. In the even-sign cyclic-permutation group, both nontrivial coordinate cycles move the $k$-axis. Only the four diagonal rotations $\operatorname{Ad}(Q_8)$ preserve the plane. The selected spindle therefore has 8 signed compatible word operators, or 4 projective actions; each equal-factor single letter is a nontrivial three-cycle, so **0 of 64** single letters qualifies globally. Even a word with a compatible net endpoint can have intermediate instructions leaving the selected plane. This classification changes neither the full alphabet nor its instruction paths.

**When does the same addressed clock survive reflection?** For a positive conjugation representative $L=\operatorname{Ad}_B$, write an ordinary ray as $q=a+b$, with $a>0$, $D=b\cdot b>0$, $N=a^2+D$, and $c=b\cdot R_Bb/D$. Applying the existing $F$ overlap formula to $q,Lq$ gives the raw normalized signed overlaps

$$
u=\frac{a^2+Dc}{N},\qquad u_F=\frac{D+a^2c}{N},\qquad
u_F-u=\frac{(D-a^2)(1-c)}{N}.
$$

When both edges belong to the actual acute domain $0<u,u_F<1$, injectivity of $-\log u$ makes clock equality equivalent to $D=a^2$ or $c=1$. The latter means $R_Bb=b$: a fixed edge of overlap one, excluded by the acute rule. The exact equality domain for nontrivial common-acute edges is therefore the waist. Every nonidentity such conjugation has moved directions with $0<c<1$, arbitrarily near a fixed axis; choosing unequal scalar and imaginary magnitudes there gives two acute edges with unequal clocks. The real projective waist contains every direction; the rational projective waist includes points such as $[1+i]$, but contains no rational unit spinor, since that would require rational $a$ with $a^2=1/2$. Although $F$ preserves rational rays, it need not preserve the subset admitting rational unit normalization.

Clock inequality also occurs with rational unit states on both sides. Take address $30030$, conjugation by $s$, with $q=(3+4i)/5$ and $Lq=(3+4j)/5$. The positive unit representatives of their reflected rays are $(4+3i)/5$ and $(4+3j)/5$. Hence

$$
u=9/25,\qquad u_F=16/25,\qquad
\tau=\log(25/9),\qquad \tau_F=\log(25/16).
$$

All four points lie in the selected $i,j$ plane; this local edge example does not make the address a global plane-preserving action. The ordinary formula is not evaluated at the tips: positive conjugation fixes a scalar input with overlap one, whereas distinct pure-imaginary directions can have positive acute duration although both registered endpoints are the future tip. The operator $-\operatorname{Ad}_B$ has the same projective endpoint action as the positive representative but reverses the raw signed overlap, so the two cannot be interchanged in the acute clock. A word endpoint also does not determine the sum of its instruction clocks. The boundary-metric isometry, signed overlap, word endpoint and summed instruction clock thus have distinct scopes; descent of the complete weighted kernel is tested [below for the stationary observation](#ou-boundary-native-observation).

The finite connector group has an intrinsic arithmetic limit. Every rational projective similarity has a positive rational squared-norm multiplier, so any finite alphabet of such maps and their inverses can change squared-norm class only by an element of a finite subgroup generated by those classes. The actual boundary reflection has multiplier $[B]$ varying with direction. On rational unit inputs this realizes infinitely many classes even for the two-coordinate blind plane. For any nonzero small rational vector $t\in V$, the unit spinor

$$
q=\frac{1-t\cdot t+2t}{1+t\cdot t}
$$

has positive scalar and imaginary norm-square class $[t\cdot t]$. Rescaling $t$ rationally preserves its class. The classes of $m^2+1$ for positive integers $m$ are infinite: otherwise let $m$ be the product of the finitely many primes in their square-free representatives. Then $m^2+1$ is coprime to them and would be a square, contrary to $m^2<m^2+1<(m+1)^2$. For example $q=(2+i+2j)/3$ is rational unit and has reflected ray $[5+2i+4j]$ of norm-square class five. The native alphabet preserves every class, and the binary-octahedral half-beat extension with multipliers one and two cannot reach this ray from that input. The exact nonlinear rational reflection supplies the full directional rule on the glued boundary. Its compositional kernel identities have integer polynomial formulations suitable for the strict Omega arithmetic ledger.

The homogeneous quadratic degree is minimal for a polynomial ray representative on the ordinary domain when $\dim V\ge2$. The coordinates $(B,ab_1,\ldots,ab_d)$ have no common polynomial factor, since the greatest common divisor of the last entries is $a$ and $B$ is independent of $a$. Any polynomial tuple representing the same ray on the rational open domain has all corresponding two-by-two minors zero identically, by polynomial identity on a Zariski-dense set. It is therefore a polynomial multiple of this relatively prime tuple, which forces its degree to be at least two and forces it to vanish on the scalar tip. This gives an exact arithmetic reason for the separate tip rule.

### Boundary registration and native stationary observations {#ou-boundary-native-observation}

Retain the full 64-address kernel $P$, group $G$, full-support height law $\mu$ and normalization $Z$ from the [full rational unit sphere extension in the transfer-spectrum appendix](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection), together with its real Haar preparation. We test the observations of these specified processes through the registration above, keeping their weights and preparations.

**When does boundary registration retain the transition law?** `ARGUED` Use the minimal-arc registration $\rho$ above, first on the whole-imaginary-space analogue with the full 64-address kernel. A quotient transition requires strong lumpability: for any $x,v$ in one registration fiber and every boundary event $D$, one must have $P^n(x,\rho^{-1}D)=P^n(v,\rho^{-1}D)$. The existing full rational kernel fails this condition for every strictly positive acute weight and every finite $n\ge1$.

Take rational unit spinors of the same squared-norm class one,

$$
x=i,\qquad v=(3i+4j)/5,\qquad
A=(1+i+j+k)/2,\qquad B=(1+i+j-k)/2.
$$

Both inputs register as the future tip $C$. The actual address $g(q)=Aq\bar B$ gives

$$
x\longmapsto y=(1+i+j-k)/2\longmapsto z=(1+i+j+k)/2,
\qquad x\cdot y=y\cdot z=1/2.
$$

Every native word has its left and right factors in $H=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$, so every state reachable from $x$ belongs to $H$. Since $v\notin H$, a word sending $v$ into $H$ would put $v$ in $H$ on applying its inverse, a contradiction. Both $y,z$ are ordinary boundary rays, with unit fibers $\{\pm y\}$ and $\{\pm z\}$. The inverse letter $g^{-1}$ is in the actual alphabet, and the return edge $y\to x$ also has overlap $1/2$. For odd $n$, prepend $(n-1)/2$ copies of $x\to y\to x$ and finish at $y$; for even $n\ge2$, prepend $(n-2)/2$ copies and finish with $x\to y\to z$. Every edge probability is strictly positive. Taking $D_n$ to be $\{\rho(y)\}$ or $\{\rho(z)\}$, respectively, gives

$$
P^n(x,\rho^{-1}D_n)>0,\qquad P^n(v,\rho^{-1}D_n)=0.
$$

This is a complete support obstruction at every finite block length, independent of the weight values or missing square classes. The original selected spindle with $V=\operatorname{span}(i,j)$ has an earlier domain failure: $y$ already has a nonzero $k$ coordinate.

The obstruction also applies to the specified stationary initial law. Put $T=P^n$, and let $Q$ be conditional expectation onto the $\rho$-measurable functions in $L^2(\mu)$. Reversibility gives the exact operator identity

$$
QT^2Q-(QTQ)^2=QT(I-Q)TQ=((I-Q)TQ)^*((I-Q)TQ).
$$

For $f=1_{\rho^{-1}D_n}=Qf$, its quadratic form is $\|(I-Q)Tf\|^2>0$: the values of $Tf$ differ at $x,v$ in the same fiber, and both points have positive mass. Equivalently, for the two-sided stationary hidden chain $X$, put $Y_j=\rho(X_{jn})$ and $r(q)=Tf(q)$. Conditional on $X_0$, the hidden past and future are independent; reversibility makes both conditional event probabilities equal to $r(X_0)$. Hence

$$
\begin{aligned}
&\mathbb E[1_{D_n}(Y_{-1})1_{D_n}(Y_1)\mid Y_0=C]
-\mathbb E[1_{D_n}(Y_1)\mid Y_0=C]^2\\
&\hspace{2em}=\operatorname{Var}_\mu(r(X_0)\mid Y_0=C)>0.
\end{aligned}
$$

A Markov observation would make past and future conditionally independent given the current observation, forcing this difference to vanish; in operator form its two-step transition would be the square of its one-step transition. The existing full-support stationary rational boundary observation is therefore non-Markov at every finite sampling block. This conclusion concerns the specified preparation and does not exclude every other initial law.

**Necessary finite-orbit and Haar exceptions.** On the existing twelve rays $H/\{\pm1\}$, only $[i],[j],[k]$ are merged. From each imaginary axial unit, the acute outputs are the eight half-units with that axis coordinate $+1/2$, all of overlap $1/2$. Each output has three addresses: in $A=yB\bar i$, the condition $\operatorname{Re}A=1/2$ reduces to three independent signs summing to one, with exactly three solutions; cyclic permutation gives $j,k$. Thus the three merged inputs all have the uniform projective output law on the eight ordinary octant rays, each of probability $1/8$, independently of the positive weight. Every other fiber is a singleton, so the summed kernel on this finite carrier is strongly lumpable, as are all its finite powers. This applies both to the [existing uniform twelve-reference preparation](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography) and to the distinct preparation induced by uniformly choosing 64 addresses. The former gives each ray mass $1/12$; the latter gives each of the four axial rays mass $1/8$ and each of the eight octant rays mass $1/16$, by the existing Hamming multiplicities. Both preparations are retained. This does not make every individual address descend, and $F([(1+i+j+k)/2])=[3+i+j+k]$ lies outside the twelve rays, so lumpability supplies no $F$-closure.

The real Haar boundary has a different exception. First pass to antipodal rays: the kernel descends because $g(-q)=-g(q)$ and the overlap weights agree. Now take

$$
\mathcal D=\{[q]:\operatorname{Re}(gq)\ne0\text{ for every }g\in G\}.
$$

Since $G$ is finite, its complement is a finite union of projective hyperplanes and is Haar null. The domain $\mathcal D$ is $G$-invariant and $\rho$ is injective there, so transporting the native chain by this bijection gives an almost-everywhere Markov factor on $\rho(\mathcal D)$. Global tip failure is not an almost-everywhere Haar no-go; the full-support rational law cannot discard these positive-mass fibers. This construction also does not supply closure of the original selected two-dimensional blind plane.

### Geometric reflection and native path pairings {#ou-boundary-native-geometric-reflection}

`ARGUED` Keeping the actual preparations above gives an exact one-time test of geometric $F$. Define the bounded reading on the entire real boundary by

$$
k(\rho([a+b]))=\frac{a^2}{a^2+b\cdot b},\qquad h=k-1/2.
$$

The reading $k$ is one at the past tip and zero at the future tip, so it respects the collapsed fiber. The existing norm identity for $F$, together with its separate tip swap, gives $k\circ F=1-k$ and $h\circ F=-h$ globally. Left multiplication by $1,i,j,k$ belongs to $G$ and permutes the four squared coordinates. Both the existing rational height law and real Haar law are $G$-invariant, so the four squared-coordinate means agree and sum to one. Consequently

$$
\mathbb E_\mu k=1/4,\qquad \mathbb E_\mu(k\circ F)=3/4.
$$

This follows from $G$-invariance, not from native stationarity alone. Thus $\rho_*\mu$ is not $F$-invariant; no alternative $F$-symmetric measure has been substituted. The rational law gives a direct tip check as well: $\{\pm1\}$ has mass $2/Z$, whereas the future tip contains the six imaginary axial units of total mass $6/Z$ and further positive-mass points such as $(3i+4j)/5$. Its mass is therefore strictly greater than $6/Z$. Both tips are null for real Haar measure.

In transfer-operator expressions, $h$ denotes its pullback $h\circ\rho$ to unit quaternions.

**Inserting geometric $F$ into the existing link reflection.** For the two-instruction path $Y_j=\rho(X_{2j})$, define the candidate transformation $(\Theta_FY)_j=F(Y_{1-j})$ on the ambient real boundary path space, and take the single future observable $\mathcal O(Y)=h(Y_1)$. This requires $h$ on the whole boundary, including points to which $F$ may send the rational-unit support. The definition does not assert that $\Theta_F$ preserves the native path law. Using $h\circ F=-h$ and the existing stationary self-adjoint $P$ gives

$$
\mathbb E[\overline{\mathcal O(\Theta_FY)}\mathcal O(Y)]
=-\langle h,P^2h\rangle_\mu=-\|Ph\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

The strict bound comes from the actual scalar orbit. At $1$, addresses of Hamming distance zero, two and three have overlaps $1,0,-1/2$, respectively, and are excluded by the acute rule. Exactly 24 distance-one addresses are admitted, all of overlap $1/2$ and with output scalar square $1/4$. Hence $Ph(1)=-1/4$ for every positive $w$, and the existing full-support rational law has $\mu(\{1\})=1/Z>0$. The reading $h$ vanishes on the waist, but this preparation is not confined to it. Ordinary time-index reflection gives the opposite sign, $+\|Ph\|^2$, and the existing two-instruction link reflection positivity remains valid.

The same strict negative bound extends to the [persistent RH-mark coupling specified in the transfer-spectrum appendix](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection) under its full hypotheses: fixed $\kappa>0$, finite absolute ordinates, the original probabilities $p_\lambda$, the same rational orbit measure, strictly positive reweighting, and the conditional instruction-by-instruction path composition by $P_\lambda$. The scalar outputs are unchanged, so $P_\lambda h(1)=-1/4$, and hiding the mark gives geometric pairing

$$
-\sum_\lambda p_\lambda\|P_\lambda h\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

Since $|h|\le1/2$ and each $P_\lambda$ is a contraction, the sum is dominated by $\sum p_\lambda/4$. When the mark is visible, the same mark-independent observable is already negative. This geometric candidate therefore differs from the existing positive OS reflection. It neither invalidates ordinary time reflection nor adds a geometric boundary clock or physical-time law to the model.

For continuous physical-time position paths, the [full position-algebra criterion](appendix-a-transfer-spectrum.md#ou-actual-position-os-obstruction) gives a separate result under local absolute continuity and its other stated hypotheses. This exact fixed two-instruction pairing uses no continuity or velocity hypothesis.

## The actual boundary transport of a short orthogonal pair {#ou-actual-body-holonomy}

`ARGUED` Use the induced Euclidean metric of the revolved arc boundary. On the two-direction section with $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$, let $u=(\theta-\pi/4)/\sqrt2$ be signed meridian arclength from the waist and $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$ its transverse width. The metric is $du^2+f(u)^2d\varphi^2$. In the four-dimensional body this section is totally geodesic because it is the fixed set of reflection of the third imaginary coordinate. In the oriented orthonormal section frame $(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi)$ the connection has $\nabla e_1=f'(u)d\varphi\,e_2$ and $\nabla e_2=-f'(u)d\varphi\,e_1$, from the Christoffel symbols $\Gamma^u_{\varphi\varphi}=-ff'$ and $\Gamma^\varphi_{u\varphi}=f'/f$. Thus parallel transport advances the vector angle by $-\int f'(u)d\varphi$, with $f'=(\cos\theta-\sin\theta)/\sqrt2$. The round spinor metric on the same chart gives angle $-\int\cos\theta\,d\varphi$. The actual reflection $(u,\varphi)\mapsto(-u,\varphi)$ negates the body connection angle and its frame map sends $e_1$ to $-e_1$, $e_2$ to $e_2$.

At a based loop away from the waist, prepare the oriented unit width gradient $X=\nabla f/|\nabla f|$ and analyze along $Y=e_2$. The signed scalar $\langle Y,P_\gamma X\rangle=\operatorname{sgn}(f'(u_{\rm base}))\sin J$, where $J$ is the loop transport angle. Both factors change sign under the actual past–future reflection, so their product is preserved. Reversing traversal at a fixed base negates its sine. At the waist the width gradient vanishes and conjugating a rotation by the reflected frame identifies $J$ with $-J$; an oriented waist reading needs a further frame direction or side label.

For an explicit prescribed loop, take the four rational rays $[4+3i],[4+3j],[3+4j],[3+4i]$ in order. The two longitudinal positions have widths $1/5$ and causal coordinates $2/5,3/5$. Connect along their latitudes and meridians, with latitude direction from angle 0 to $\pi/2$. The two folded routes have equal length and right joins. The meridian portions contribute zero to the body transport angle, and the two latitudes have connection coefficients $\pm1/(5\sqrt2)$, giving angle $-\pi/(5\sqrt2)$ around the comparison loop. The round connection coefficients on the same registered paths are $4/5$ and $3/5$, giving $-\pi/10$. Their spin lifts have half these angles. The vertices and the paths' circle coordinates admit exact rational parametrizations: the latitude direction uses $v=((1-t^2)i+2tj)/(1+t^2)$, the meridian uses the rational book slope. The prescribed non-waist latitudes need no claim of shortest geodesic. The body phase $e^{-i\pi/(5\sqrt2)}$ and its spin half-angle phase are transcendental by Gelfond–Schneider (they are values of a complex power of $-1$ with algebraic irrational exponent). Algebraic sine or cosine would make the corresponding phase algebraic by its quadratic equation. Hence finite rational heap and algebraic normalization operations alone cannot exactly evaluate these registered body transport matrix entries. The geometric causal coordinates and symbolic transport integrals remain exact.

There is also a genuine shortest-route comparison in the actual metric. Take the three rational rays

$$
A=[101+100i],\qquad B=[1+i],\qquad C=[10001+9999i+200j].
$$

Their $(u,\varphi)$ coordinates are $(-a,0),(0,0),(0,b)$ with $a=\arctan(1/201)/\sqrt2$ and $b=2\arctan(1/100)$. The folded route $F=A\to B\to C$ consists of a meridian geodesic followed by a waist latitude geodesic ($f'(0)=0$) and has a right join. Its length $a+f(0)b$ is below $1/100$. Every competing path of at most this length stays in $|u|<1/50$, where $f>1/6$ and $|f'|/f<1/5$ by the elementary sine and cosine bounds. A shortest path exists by constant-speed compactness on this regular band. In the full angular sphere, replacing any angular path with longer total angular variation than $b$ by the short great-circle arc at the same fractions of its angular arclength strictly shortens the path. Thus a shortest route lies in the indicated section.

Parametrize it with constant speed $L\le L_F$ on $[0,1]$. Its geodesic equation gives $|u''|\le L^2|f'|/f<L^2/5$. Its mean $u'$ is $a>1/1000$, so $u'>0$ everywhere. Clairaut's constant $p=f^2 d\varphi/d\ell$ is then in $(0,f(-a))$, since the angular displacement is positive. The equation

$$
 b=\int_{-a}^{0}\frac{p}{f(u)\sqrt{f(u)^2-p^2}}\,du
$$

is strictly increasing in $p$ in this range and thus gives uniqueness of the shortest path $D$. Its angular graph satisfies $u_{\varphi\varphi}=ff'+2(f'/f)u_\varphi^2>0$, so it lies below the chord $-a(1-\varphi/b)$. The body connection has zero integral along both legs of $F$. The loop $F$ followed by reversed $D$ has positive angle $J=\int_0^b f'(u(\varphi))d\varphi$. The bounds $f'\ge-u$ and $f'\le f'(-a)=1/\sqrt{40402}$ in this band give

$$
0<ab/2\le J\le b/\sqrt{40402}<1/10000.
$$

The signed analyzer above gives zero for direct followed by its own reverse and $\sin J$ for folded followed by reverse direct, with the same scores after past–future reflection. A deterministic closed score error below $\sin J/2$ is necessary and sufficient for disjoint report intervals. The shortest route has strictly less length, because a right corner at a regular point cannot minimize length. On the same registered curves the round loop integrand is $\cos(\pi/4+\sqrt2u)-1/\sqrt2$, strictly between zero and $f'(u)/\sqrt2$ for $-a\le u<0$. Its angle and spin half-angle differ from the body transports. These exact right-join routes and the reflection-invariant analyzer thus distinguish the geometric transport law on the actual arc boundary. The endpoint heap has chain-independent endpoint transports, so its closed comparison would be the identity. A joint registration of the actual metric parallel transport and the endpoint equivalence must account for this nontrivial holonomy.

## Bilateral rational rotors for the actual normal connection {#ou-body-normal-bilateral-rotor}

`ARGUED` Write the regular boundary of the revolved minimal-arc body as $X=(U,rv)$ with $x=\cos\theta$, $y=\sin\theta$, $h=x-y$, $M=x+y$, $U=(1-h)/2$, $r=(M-1)/2$ and $v\in S^{k-1}$ for $k=2,3$. The meridian derivative is $(M,hv)/2$ and the angular tangents are $(0,rw)$ with $w\cdot v=0$. Hence a unit normal is $N=(-h,Mv)/\sqrt2$. The cleared normal $n=\sqrt2N$ is rational whenever the book chord chart $x=2m/(1+m^2)$, $y=(1-m^2)/(1+m^2)$ and the unit direction $v$ are rational. The actual past–future reflection has ambient linear part $S=\operatorname{diag}(-1,1,\ldots,1)$ and sends $n$ to $Sn$. Its chord slope map is $m\mapsto(1-m)/(1+m)$.

For two unit normals $N,P$ with $c=N\cdot P>-1$, define

$$
B=PN^T-NP^T,\qquad C(P,N)=I+B+\frac{B^2}{1+c}.
$$

When $N=P$ this is the identity. Otherwise in the orthonormal plane basis $N,(P-cN)/\sqrt{1-c^2}$ it is the rotation matrix with cosine $c$ and positive sine $\sqrt{1-c^2}$, and fixes the common perpendicular. This follows from $BN=\sqrt{1-c^2}\,e$, $Be=-\sqrt{1-c^2}\,N$, and $1-(1-c^2)/(1+c)=c$. Thus $C\in SO(k+1)$ maps $N$ to $P$ and exactly maps the registered tangent hyperplanes. With cleared normals $n=\sqrt2N,p=\sqrt2P$ its entries are rational, since $B=(pn^T-np^T)/2$ and $c=n\cdot p/2$. Reversal gives $C(N,P)=C(P,N)^{-1}$ and actual simultaneous reflection gives $C(SP,SN)=S C(P,N)S^T$. Composing the steps in path order gives exact finite rational tangent isometries with these reflection and reversal laws.

For a $C^2$ normal path $N(t)$ of a body path, the ambient equation $Q'=A Q$, $Q(0)=I$, where $A=N'N^T-N(N')^T$, transports its normal by $AN=N'$ and its tangent vectors by $A V=-N(N'\cdot V)$. Therefore the induced tangent connection is exactly Levi-Civita, since the tangent component of the ambient derivative vanishes. The solution is special orthogonal. Let $\|N'\|\le M_1$, $\|N''\|\le M_2$. Then $\|A\|\le2M_1$, $\|A'\|\le2M_2$ in operator norm. On a step of length $\Delta$ with $M_1\Delta\le1$, Taylor's formula gives $\|B-\Delta A(t)\|\le M_2\Delta^2$, $\|B\|\le2M_1\Delta$, and $c\ge1/2$. Therefore $\|C-I-\Delta A(t)\|\le(M_2+4M_1^2)\Delta^2$. The exact step solution $E$ satisfies $\|E(s)-I\|\le2M_1s$ by orthogonality and the differential equation. Integration gives $\|E(\Delta)-I-\Delta A(t)\|\le(M_2+2M_1^2)\Delta^2$. Telescoping products of orthogonal factors proves the global error bound on a time interval of length $T$ with partition mesh $\epsilon$,

$$
\|C_{\rm path}-Q(T)\|\le (2M_2+6M_1^2)T\epsilon.
$$

For piecewise smooth paths sum the estimates on each smooth portion. Rational piecewise-linear chart paths have rational sampled cleared normals. For arbitrary smooth paths approximate the finitely many samples by rational chart vertices with normal error $o(\epsilon)$ on uniform partitions. When adjacent normal dots are bounded below by $1/2$, the displayed rational matrix formula is uniformly Lipschitz in both unit normals, so the accumulated perturbation also tends to zero. The formula is independent of the angular chart and preserves the tangent registration at each rational vertex, including when adjacent samples cross a chart boundary.

For $k=3$ identify the four ambient coordinates with quaternions. For unit normals the factors $a=(1+P\bar N)/\sqrt{2+2c}$ and $b=(1+\bar N P)/\sqrt{2+2c}$ are units and $aN=Nb$. Write $X=NY$. If $P\ne N$, put $b=\cos(\alpha/2)+e\sin(\alpha/2)$ with $\alpha=\arccos c$ and $e$ the imaginary unit along $\bar N P-c$. The map $aXb=NbYb$ multiplies by $b^2$ for $Y$ in $\operatorname{span}\{1,e\}$, while $eY=-Ye$ on the perpendicular imaginary plane gives $bYb=Y$. This is exactly $C(P,N)$. In particular, the identity and all tangent maps admit the bilateral form

$$
A=2+p\bar n,\qquad B_0=2+\bar n p,\qquad D=4(2+n\cdot p),\qquad C(P,N)X=\frac{AXB_0}{D}.
$$

Here $|A|^2=|B_0|^2=D>0$. Clearing the rational denominators realizes the step by the same left and right arithmetic operations as a bilateral quaternion FRACTRAN numerator, with state-dependent factors. The fixed native 64-letter alphabet would require its own factorization theorem. Applying the first step and then the second gives numerator $A_2A_1 X B_{0,1}B_{0,2}$ and multiplies their denominators. Reflection in ambient quaternion coordinates is $S(X)=-\bar X$ and satisfies $S(aXb)=\bar b S(X)\bar a$.

The spin lift along the actual normal path has differential equation $X'=\frac12 N'\bar N X+\frac12 X\bar N N'$. Indeed for $X=NY$, putting $d=\bar N N'$ gives the right side $N(dY+Yd)/2$. Since $d$ is imaginary, its value on real $Y$ is the normal derivative and on imaginary $Y$ it is $-N(d\cdot Y)$, exactly the induced tangent transport. The two unit factors solve $a'=(N'\bar N/2)a$ and $b'=b(\bar N N'/2)$, starting from one. The normalized finite edge factors have the same first-order expansions with second-order local errors. Along a closed path based at $N_0$, $aN_0b=N_0$ implies $b=\bar N_0\bar aN_0$, so in the tangent identification $X=N_0Y$ the holonomy is conjugation by $\bar N_0aN_0$ on imaginary $Y$. This retains the lifted spin sign as well as the ordinary tangent rotation.

There are even exact body paths for the finite rational matrices. The Gauss map $X\mapsto N$ has inverse on the normal belt $|N_0|<1/\sqrt2$, given by $h=-\sqrt2N_0$, $M=\sqrt{2-h^2}$, $v=N_{\rm vec}/|N_{\rm vec}|$, $x=(M+h)/2$, $y=(M-h)/2$. Pull back a shortest great-circle arc contained in this belt. Along that normal arc the ambient skew generator is the constant plane-rotation generator under constant angular speed. The actual parallel transport of its pullback is exactly $C(P,N)$. This path prescription uses normal arcs rather than shortest paths of the actual metric.

For an explicit noncommuting pair, use the cleared normals $n_0=(1,7,0,0)/5$, $n_1=(-1,7,0,0)/5$, $n_2=(1,0,7,0)/5$, $n_3=(1,0,0,7)/5$. These correspond to rational registered vertices, with $x,y$ equal to $3/5,4/5$ or their swap. The normal arcs in $0\to1\to2\to0$ and $0\to1\to3\to0$ stay in the regular belt. Their adjacent unit-normal dots are $24/25$, $-1/50$ or $1/50$. Along each spherical arc, normalizing a positive chord combination bounds its first-coordinate absolute value by $(1/(5\sqrt2))/\sqrt{(1+c)/2}\le\sqrt2/7<1/\sqrt2$. In the tangent basis $T=(7,-1,0,0)/5$, $E=(0,0,1,0)$, $G=(0,0,0,1)$ at $n_0$, direct rational matrix multiplication of the first loop $L$ and second loop $R$ gives

$$
\begin{aligned}
LT&=(49T-20E)/51,& LE&=(10T+49E)/51,& LG&=G,\\
RT&=(49T-20G)/51,& RE&=E,& RG&=(10T+49G)/51 .
\end{aligned}
$$

The $E,G$ coefficients of $LRT$ are $-980/2601,-20/51$, whereas those of $RLT$ are swapped. Thus the actual tangent holonomies of these specified paths through rational registered endpoints do not commute. The endpoint heap augments to a path transport with an exact rational bilateral action and quantitatively convergent metric connection. The actual body transport still depends on the path, as also witnessed by the prescribed meridian–latitude rectangle.

For the literal native 64 Hurwitz letters the normalized bilateral factors have half-integer entries. The normalized half-beat connectors on either side have entries in $\mathbb Z[1/2,\sqrt2]$, as does the diamond Householder. Every finite word in these maps has an orthogonal representative with entries in the same ring. Its rational entries must lie in $\mathbb Z[1/2]$ because $\sqrt2$ is irrational. Yet the first normal triangle above sends the unit tangent input $E$ to $(14,-2,49,0)/51$, which has nondyadic rational entries. Since both the target and each word's normalized output have unit norm, equality of their rays would require equality up to sign. Thus this single exact body holonomy reading cannot be implemented by any word of the given fixed alphabet, even when the word is selected using the input. The state-dependent rational bilateral factors give an explicit extension to realize it.

## Exact right-join normal clocks on actual arc paths {#ou-body-normal-right-join}

`ARGUED` The Gauss map of the regular body boundary has meridional scale $\sqrt2$ and angular scale $M/(\sqrt2 r)$. Indeed its normal is $N=(-h,Mv)/\sqrt2$, and differentiation in signed meridian arclength gives $h'=-\sqrt2 M$, $M'=\sqrt2 h$, hence $N'=(M,hv)$, which is $\sqrt2$ times the unit meridian tangent. In an angular unit direction, the derivative scales by $M/(\sqrt2 r)$. Therefore the meridian and angular orthogonal splitting is preserved by the normal map, with distinct scale factors.

For acute normal pairs define the nonlinear registered clock $\tau_N(X,Y)=-\log(N(X)\cdot N(Y))$. The actual reflection acts orthogonally on the normal, so this clock is reflection invariant. With rational cleared normals its overlap is rational. If two shortest normal great-circle arcs meet orthogonally at $N_B$ and have acute lengths $\alpha,\beta$, then $N_A=\cos\alpha\,N_B+\sin\alpha\,e$, $N_C=\cos\beta\,N_B+\sin\beta\,f$, where $e,f$ are orthogonal unit tangent vectors. Thus $N_A\cdot N_C=\cos\alpha\cos\beta$ and

$$
\tau_N(A,C)=\tau_N(A,B)+\tau_N(B,C).
$$

If the normal tangents at $B$ are respectively meridional and angular, the two inverse-Gauss paths meet orthogonally in the induced body metric as well. Provided their normal arcs lie within the regular belt, both the folded path and direct inverse-Gauss arc have the exact bilateral transport of the preceding construction. The scalar equality compares their normal-endpoint clocks. Actual shortest body geodesic length and path transport remain separate geometric observables.

For rational endpoints take cleared normals

$$
n_A=(-1,7,0,0)/5,\quad n_B=(1,7,0,0)/5,\quad n_C=(23,161,144,192)/205 .
$$

The last point has $h=-23/205$, $M=289/205$, $x=133/205$, $y=156/205$, and rational unit direction $(161,144,192)/289$. All three cleared normals have squared norm two. Their unit-normal dots are $24/25$, $23/41$, and $552/1025=(24/25)(23/41)$, respectively for $AB,BC,AC$. The initial normal tangent from $B$ to $C$ is angular because $n_C\cdot(7,-1,0,0)=0$, while $AB$ is meridional. Their shortest normal arcs stay in the regular belt. The absolute first coordinate at the endpoints is at most $1/(5\sqrt2)$ and all adjacent dots are positive, so normalizing a positive chord combination gives an absolute first coordinate at most $1/5<1/\sqrt2$. Thus these are actual body paths with a true orthogonal folded join and exact log-clock identity $\log(25/24)+\log(41/23)=\log(1025/552)$.

Along the loop $B\to C\to A\to B$, write $L=C(N_B,N_A)C(N_A,N_C)C(N_C,N_B)$. Exact rational multiplication in the tangent directions $T=(7,-1,0,0)/5$ and $E=(0,0,3/5,4/5)$ gives

$$
LT=\frac{1559}{1577}T+\frac{336}{1577}E,\qquad
LE=-\frac{168}{1577}T+\frac{1559}{1577}E .
$$

The perpendicular tangent direction is fixed. In the orthonormal frame $(T/\sqrt2,E)$, the signed angle has cosine $1559/1577$ and sine $168\sqrt2/1577$. The scalar once/twice time equality and the nonzero route-dependent actual holonomy therefore coexist. A signed transport reading distinguishes the folded and direct normal-clock routes without changing their common clock or their reflected equality.

The normal clock's exact orthogonal condition follows from the unequal Gauss scales. For nonzero actual body-orthogonal tangents $(p,v)$ and $(q,w)$ in the meridian–angular orthonormal splitting, $pq+v\cdot w=0$. Their Gauss images have inner product $2pq+(M^2/(2r^2))v\cdot w$. Since $M=2r+1$, the two scales are unequal, and this last product vanishes exactly when $pq=0$. For nondegenerate acute inverse-Gauss joins, additivity of the normal clock is equivalent to normal orthogonality, so $pq=0$ is also its exact condition among actual metric right joins. In the two-dimensional section one leg must be meridional and the other angular. In the three-dimensional boundary both may be angular. For any such nondegenerate normal right triangle with leg overlaps $a,b\in(0,1)$, write $s=\sqrt{1-a^2},t=\sqrt{1-b^2}$ and the normal endpoints as $N_A=aN_B+se$, $N_C=bN_B+tf$, $e\perp f$. Direct multiplication of the three plane rotations shows that the closed tangent map at $B$ sends $e$ to $((a+b)e-stf)/(1+ab)$ and $f$ to $(ste+(a+b)f)/(1+ab)$. It fixes their tangent perpendicular. One way to verify the first formula is to use $C(N_C,N_B)e=e$, $C(N_A,N_C)e=e-s(N_A+N_C)/(1+ab)$, and then apply $C(N_B,N_A)$. The second follows by orthogonality and determinant one. Hence the rotation never vanishes for strictly positive leg lengths. The explicit example has direct-versus-folded operator separation $6/\sqrt{1577}$, attained by a unit tangent in the rotated plane. With equal-radius closed vector-report error balls the two readings are distinguishable precisely when the radius is below $3/\sqrt{1577}$. For an isotropically prepared common unit tangent in dimension three, the mean normalized inner product of the two outputs is the normalized trace $(1+2(1559/1577))/3=1565/1577$. These readings are invariant under simultaneous actual reflection.

A universal scalar clock of intrinsic distance alone fails much more generally on actual geodesic right joins. In the two-dimensional regular meridian-angular section the metric $du^2+f(u)^2d\varphi^2$ has Gaussian curvature $K(u)=2+1/f(u)$, nonconstant on an open region. Two equal-length orthogonal minimizing geodesic legs of length $\rho$ at a base point $p$ in a strongly convex regular neighborhood have opposite-end distance $c_p(\rho)$ with

$$
c_p(\rho)^2=2\rho^2-\frac{K(p)}{3}\rho^4+O(\rho^5).
$$

For completeness, normal coordinates at $p$ give endpoint coordinates $x=\rho e_1$, $y=\rho e_2$ and metric $g_{ij}(z)=\delta_{ij}-R_{ikjl}(p)z^kz^l/3+O(|z|^3)$. The minimizing chord has acceleration $O(\rho^3)$ because its speed is $O(\rho)$ and the Christoffel symbols are $O(\rho)$, so its positions and velocities differ from the Euclidean segment by $O(\rho^3)$. The Euclidean energy cross term vanishes by fixed endpoints, and the curvature term on the linear chord is the constant $-K(p)|x\wedge y|^2/3=-K(p)\rho^4/3$. The cubic metric remainder contributes $O(\rho^5)$, proving the distance expansion.

Suppose a common finite real-valued function $A(d)$ of distance satisfies $A(c)=A(a)+A(b)$ at every sufficiently short actual geodesic right join in that region. No continuity or analyticity of $A$ is required. Choose two regular base points of different curvatures and a path joining them within a patch with a continuously varying orthonormal frame and a common convex radius. For all sufficiently small positive $\rho$, their equal-leg opposite-end distances $c_1(\rho),c_2(\rho)$ differ by the curvature expansion. Moving the base along the patch realizes every distance between them by continuity. At all these distances $A$ must equal $2A(\rho)$, so $A$ is constant on the entire interval. The midpoint $m(\rho)=(c_1(\rho)+c_2(\rho))/2$ is continuous, positive for $\rho>0$, and tends to zero as $\rho\downarrow0$. The intermediate-value theorem shows that every sufficiently small positive $d$ occurs as such a midpoint, interior to its interval of constancy. Thus $A$ is locally constant at every point of a full connected positive interval, and consequently constant there. Taking legs and their opposite-end distance inside that interval forces the constant to equal twice itself, hence to be zero. The curvature-dependent normal clock constructed above has explicit registered endpoint dependence and a specified path family, which is how it achieves the exact scalar equivalence.

## The Gram determinant measures direct and folded tangent transport {#ou-s3-transport-gram-deficit}

`ARGUED` On round unit $S^3$ in the quaternions, take three unit points $x,y,z$ with nonantipodal consecutive pairs and nonantipodal endpoints. Write $u=x\cdot y$, $v=y\cdot z$, $w=x\cdot z$. Compare actual shortest-arc Levi-Civita transport from $x$ to $z$, directly and via $y$, in the common left-trivialized tangent frames. For projective fidelity of their unit rotation spinors, the exact loss is

$$
1-\kappa_{\rm proj}=\frac{1+2uvw-u^2-v^2-w^2}{2(1+u)(1+v)(1+w)}.
$$

Indeed, the unit body increments $g=\bar x y$, $h=\bar y z$ have real parts $u,v$, and $gh=\bar x z$ has real part $w$. A short geodesic of body increment $\exp L$ satisfies the parallel equation $V'=-[L,V]/2$ in left coordinates, by the bi-invariant round Levi-Civita connection. Its rotor is represented by $1+\overline{\exp L}$, normalized by $\sqrt{2(1+\operatorname{Re}\exp L)}$. Thus the folded and direct rotors are represented by the conjugates of $p=(1+g)(1+h)$ and $q=1+gh$. Since $p=q+g+h$ and unit quaternion multiplication preserves the dot product, $p\cdot q=2(1+u+v+w)$. Their norm-square product is $8(1+u)(1+v)(1+w)$. Taking the squared normalized dot complement and expanding gives the determinant of the three-point Gram matrix in the numerator. Normalized quaternion conjugations on the imaginary tangent space agree exactly when their relative unit quaternion is real, hence equal to one of $\pm1$. This happens precisely at zero loss.

Writing $r=gh$, $\mathbf g=\operatorname{Im}g$ and $\mathbf r=\operatorname{Im}r$, multiplication gives $q\bar p=2(1+u+v+w+\mathbf g\times\mathbf r)$. The direct inverse after the folded route therefore rotates around $\mathbf g\times\mathbf r$. For $\delta=1-\kappa_{\rm proj}>0$, the terminal chord between the two transported copies of a common unit tangent $n$ has squared length $4\delta(1-(n\cdot a)^2)$, with $a$ the unit relative rotation axis. A fixed direction hides the difference exactly at the two axis poles. The largest chord is $2\sqrt{\delta}$, attained on directions perpendicular to that axis.

In the nondegenerate acute right-angle case the tangent vectors at $y$ have dot product $w-uv=0$. Hence $w=uv$. The logarithmic clock assigns $-K_0\log$ of the positive overlap to each leg, with $K_0>0$, so the direct and folded readings agree, and the loss becomes

$$
1-\kappa_{\rm proj}=\frac{(1-u)(1-v)}{2(1+uv)}>0.
$$

For an exact integer carrier, let $X,Y,Z$ have common squared norm $N>0$ and set $U=X\cdot Y$, $V=Y\cdot Z$, $W=X\cdot Z$, with $N+U,N+V,N+W>0$. In the formula above replace the numerator and denominator by $N^3+2UVW-N(U^2+V^2+W^2)$ and $2(N+U)(N+V)(N+W)$. The raw integer rotors are $\overline{(N+\bar X Y)(N+\bar Y Z)}$ and $\overline{N+\bar XZ}$. For example $X=(65,0,0,0)$, $Y=(39,52,0,0)$, $Z=(15,20,36,48)$ give $u=3/5$, $v=5/13$, $w=3/13$ and loss $1/10$. The two route transports are distinguished by their projective rotation spinors even when the additive clock values coincide. This comparison concerns the stated round connection and the common endpoint frames.

For the related real Bloch-triangle rotor identity, the pinned formalization gives `triangle_gram` and `shortest_gate_triangle_holonomy` in [ShortestGateHolonomy](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.lean).
