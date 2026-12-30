# Clock Tolerances and Spin Agreement

## Joint proper-time and transport tolerances {#ou-rh-thin-native-proper-budget}

Keep the explicit thin RH signed endpoints and exact full-span reset clock. Write $t=x_0$ for half the direct chord, $\beta$ for the source middle angle, $k=k(2/3)$ for the continuous middle stretch, $R=6+4\sqrt2$, $\mu=1/\sqrt2-1/2$ and $\lambda=1/\sqrt2$. Traverse each route at constant induced body arclength speed in the ultrastatic metric $-du^2+g_B$, with common arrival time $\mathcal T$. Let $L_c$ and $L_n$ denote the continuous and native body lengths. For a fixed dimensionless tolerance $d\ge0$, minimize either the registered relative tangent angle or the full raw prime common-report radius under
$$
|L_n-L_c|\le d\,\mu\beta .
$$
On competitors at the optimal transport scale this is asymptotically the same as a proper-time tolerance $2d\mu\sqrt{\lambda^2+\mu^2}\,t\beta/\mathcal T$. This follows by rationalizing $\sqrt{\mathcal T^2-L_n^2}-\sqrt{\mathcal T^2-L_c^2}$, using $L_n+L_c\sim4\sqrt{\lambda^2+\mu^2}\,t$. The statements below give pointwise limits for fixed $d$ after division by $t\beta$. The same limits hold with the corresponding proper-time tolerance for sampled routes. For the raw panel the two observation rolls are independent and fix the common departure axis.

Define the first middle-collapse length function and its two transport costs by
$$
\begin{aligned}
q&=(R-1)/\sqrt{R+1},&
f(b)&=\sqrt{b^2+R(b-1)^2}-k-q(b-1),\\
S(b)&=\sqrt{(b-1)^2+(b-k)^2/4},&
E(b)&=\Phi(|b-1|/2,|b-k|/4),
\end{aligned}
$$
for $b\ge0$. Here $\Phi(g,z)=2z$ if $g\le z$, and $\Phi(g,z)=z+\sqrt{2g^2-z^2}$ if $g\ge z$. Write $b_-(d)<b_+(d)$ for the roots of $f(b)=-d$ when used below. They are
$$
b_\pm(d)=1+\frac{q(k-d)-1\pm\sqrt{(1-q(k-d))^2-A(1-(k-d)^2)}}{A},
\qquad A=R+1-q^2 .
$$
In the second outer-collapse chart put
$$
z_d=\frac{\max\{0,k-\sqrt{(k+d)^2-1}\}}4,qquad
d_o=\sqrt{k^2+1}-k=0.1643907579\ldots .
$$
The optimal outer-chart angle and panel coefficients are $\sqrt{1+4z_d^2}$ and $z_d+\sqrt{1/2-z_d^2}$, respectively. They become $1$ and $1/\sqrt2$ from $d_o$ onward.

### Sampled three-arc routes

For the full prime panel set $b_E=(k+2)/3$, $d_E=-f(b_E)$, and let $b_\times\in(b_E,k)$ be the unique solution of $E(b_\times)=1/\sqrt2$. Put $d_\times=-f(b_\times)$. The sharp panel coefficient is
$$
\begin{cases}
z_d+\sqrt{1/2-z_d^2},&0\le d\le d_o,\\
1/\sqrt2,&d_o\le d\le d_\times,\\
E(b_+(d)),&d_\times\le d\le d_E,\\
(k-1)/3,&d\ge d_E,
\end{cases}
$$
where $d_\times=2.1188465902\ldots$ and $d_E=2.1399193737\ldots$.

For the registered angle put $b_S=(k+4)/5$, $C_S=(k-1)/\sqrt5$ and
$$
b_L=b_S-\frac2{\sqrt5}\sqrt{1-C_S^2},\qquad
d_L=-f(b_L),\qquad
d_M=k-\frac{1+A(b_S-1)}q,\qquad
d_S=-f(b_S).
$$
The sharp angle coefficient is
$$
\begin{cases}
\sqrt{1+4z_d^2},&0\le d\le d_o,\\
1,&d_o\le d\le d_L,\\
S(b_-(d)),&d_L\le d\le d_M,\\
S(b_+(d)),&d_M\le d\le d_S,\\
C_S,&d\ge d_S,
\end{cases}
$$
with $d_L=1.8720116050\ldots$, $d_M=2.1435662013\ldots$ and $d_S=2.2025409167\ldots$.

To prove these formulas, the exact-clock construction in the second outer chart supplies the finite upper scale. Thus every competitive sequence is covered by the full registered Spin exhaustion. For the panel this follows from its three doubled rows, since the lifts are near the identity. The first outer chart has a larger-scale transverse discrepancy. In the second middle chart the length residual has magnitude at least $\sqrt R-k+q>d_S$, so this chart is excluded throughout the constrained ranges below the unconstrained optima. In the remaining charts, the length residuals in units $\mu\beta$ are $f(b)$ in the first middle chart and $\sqrt{1+a^2}-k$ in the second outer chart, where $|a|$ is the signed transverse small chord parameter in absolute value. The second outer chart has normalized transverse weighted difference $1/2$ and smallest axial difference $||a|-k|/4$. Both costs improve when this axial difference decreases. The allowable $|a|$ nearest $k$ is $\min(k,\sqrt{(k+d)^2-1})$, which gives the outer expressions.

For $d\le d_S$ the first middle chart has no feasible $b\le0$, since $f$ decreases on that half-line and $f(0)>d_S$. A reversed axial sign increases the absolute axial mismatch, while the transverse mismatch stays the same. The matched sign therefore gives the lower costs $S(b)$ and $E(b)$, attainable by the existing exact-clock and roll constructions. The function $f$ is strictly convex, since the second derivative of its square-root term is $R/[b^2+R(b-1)^2]^{3/2}$. The negative level $-d$ has two roots in each range where they are used. Both roots satisfy the unsquared equation, by strict convexity and the positive limits of $f$ for large $|b|$. Squaring gives the displayed quadratic solutions. The allowed set $|f|\le d$ lies on the two outer sides of the roots and contains both roots at leading order. In each right or left side where the claimed minimizer lies, one can use lengths strictly inside a positive budget by small moves away from the roots.

For the panel, $E$ decreases on $[0,b_E]$ and increases on $[b_E,\infty)$. The left root satisfies $b_-(d)\le b_-(d_E)<1.14$. Its cost is consequently greater than $0.90$, while the outer chart always costs less than $0.75$. The right root decreases strictly with $d$, so its cost decreases until it reaches $E(b_E)$. The crossing at $b_\times$ is unique. It lies in the outer plateau range, as is verified by isolating $d_\times$ in $(2.11884,2.11885)$. Above $d_E$ the unconstrained minimizer is allowed in the limiting problem.

For the angle, completing the square gives $S(b)^2=C_S^2+5(b-b_S)^2/4$. Up to $d_S$ the closest eligible stretch on either side is its level root. The left root first reaches unit cost at $b_L$ and $d_L$, strictly after $d_o$. Indeed both middle costs exceed the outer coefficient on $[0,d_o]$, as follows from their monotonicity there and the bounds at $d_o$. On the plateau the first switch occurs on the left branch. The left and right root costs become equal precisely at $b_-(d)+b_+(d)=2b_S$. Their sum is $2+2(q(k-d)-1)/A$, strictly decreasing in $d$. This gives the displayed crossing $d_M\in(d_L,d_S)$, after which the right branch has smaller cost. At $d_S$ that branch reaches the unconstrained minimum. The interval comparisons for this proof use only the constants above and the explicit quadratic roots.

For every positive budget, a limiting optimum on its boundary is approached by the same geometric construction with strict budget slack. Its exact body length and transport have the desired asymptotic coefficients. At $d=0$ use the earlier exact length-matching outer lift. This proves attainment as a sharp asymptotic infimum under the exact clock and also yields the proper-time version, since on these competitors the normalized length and proper-time errors differ by $o(1)$.

### Primitive gate words

For a fixed $d<k$, all exact-clock primitive competitors satisfying the length budget have relative registered angle and full-panel radius at least a positive multiple of $t^2$. Otherwise their leading Spin would match, forcing two letters. The upper bound on the length of every such two-letter path is the balanced long-leg length plus $o(\beta)$, while the continuous repair adds $(\mu k+o(1))\beta$. The gap contradicts $d<k$. For $d>k$, the balanced two-letter lift lies within budget and gives the sharp angle coefficient $k/2$, and the exact primitive full-panel radius remains $2|Z_c|$. These strict comparisons leave the finite-span behavior at the critical tolerance $d=k$ dependent on the next terms of the actual profile.

## Clock and length discrepancies at full Spin agreement {#ou-rh-thin-native-spin-clock-time-gap}

Keep the signed endpoints of the explicit thin RH profile. Let $t=x_0$ be half the direct chord, $\beta\sim t^3$ the source middle angle, $c=1-2t^2$ the direct overlap, and $k=k(2/3)$ the continuous middle stretch. Allow a native three-arc route with positive acute legs sampled from any signed word orbit. Write $p_i$ for its three overlaps, $L_n,L_c$ for the native and continuous body lengths, $R=6+4\sqrt2$, $\mu=1/\sqrt2-1/2$, $Q=\sqrt{R+1}$ and $q=(R-1)/Q$. The continuous repair has exact overlap product $c$. Assume the native clock differs from it by $p_1p_2p_3-c=o(t^2)$ and the full registered relative tangent angle is $o(t\beta)$. Then the list below gives all possible subsequential limits of the joint discrepancies
$$
\left(\frac{p_1p_2p_3-c}{t\beta},\ \frac{L_n-L_c}{\mu\beta}\right).
$$
Each row is attainable with exact signed Spin equality after an endpoint-preserving registration. The middle rows use the same two configurations as the clock-constrained calculation. Outer configurations include reversal.

| Configuration | Clock discrepancy | Length discrepancy |
|---|---:|---:|
| First middle, $b=k$ | $2(1-k)$ | $\sqrt{k^2+R(k-1)^2}-k+Q(k-1)$ |
| First middle, $b=-k$ | $2(1+k)$ | $\sqrt{k^2+R(k+1)^2}-k-Q(k+1)$ |
| Second middle | $2$ | $\sqrt{k^2+R}-k-Q$ |
| First outer | $1$ | $\sqrt{k^2+1/4}-k-1/Q$ |
| Second outer | $2$ | $\sqrt{k^2+1}-k-2/Q$ |

The first outer configuration minimizes both absolute discrepancies. In particular, full Spin agreement requires an overlap-product discrepancy of at least $(1+o(1))t\beta$. Its sharp least absolute body-length discrepancy is $(0.2391426796\ldots+o(1))\mu\beta$. At constant induced body speed and a common fixed arrival, exact proper-time equality and full Spin agreement to $o(t\beta)$ together require a clock change already at order $t^2$. Here the lower-order exclusion concerns near-clock-matching three-arc native paths.

### Reduction without an exact product constraint

The approximate clock forces every leg to have angle $O(t)$ and gives the same leading sum of squared chords. The leading registered transport still gives the coplanarity and area equations of the finite classification. If the sampled path repeats a nonadjacent vertex, its two intervening arcs backtrack, so the closed return is the identity. Those repeats are excluded by the continuous nonzero leading Spin. A cyclic subgroup gives at most three vertices. In a nonrepeating Klein four word the middle overlap equals the direct overlap, and the approximate clock would force both outer angles to be $o(t)$. Its leading Spin would also vanish. Thus the same tetrahedral reduction applies, and the projective leading-area calculation leaves the two middle-collapse and the two outer-collapse charts. Reversal gives the corresponding last-leg charts and preserves full relative angle and total body length.

Write $x\sim t$, $\delta^2=y^2+z^2=o(t^2)$ in those charts, and denote by $M$ four times the transverse Spin radius. Let $M_0$ be the balanced reference triangle value at the same endpoints. The continuous repair has $M_c-M_0=t\beta+o(t\beta)$ and axial magnitude $(k/4+o(1))t\beta$. Without using the exact clock, the chart expansions for $M-M_0$ are
$$
2t(y-z)+o(t\delta),\qquad 2ty+o(t\delta),\qquad
-4tz+o(t\delta),\qquad -2tz+o(t\delta),
$$
respectively. For the middle charts, the midpoint radius is $t-z+O(\delta^2/t)$ or $t+O(\delta^2/t)$ and the longitudinal middle vector is $2y+o(\delta)$. The longitudinal midpoint differs from half the direct tangent length by $O(\delta+t^3)$, so its product with the middle vector contributes $o(t\delta)$. The two outer-chart expansions have already been obtained from the two fan triangles. In all four cases the large fan's positive denominator differs from the reference denominator by $O(t\delta+\delta^2)$, and the small fan vector is $O(t\delta)$. This makes the denominator and quaternion product corrections negligible in the difference at the displayed scale.

In the middle charts the exact axial determinant imposes $|z-y^2/x|=O(\beta)$ or $|z|=O(\beta)$. If $\delta/\beta$ were unbounded, either condition would force $z=o(\delta)$, so the transverse discrepancy would have order $t\delta$ by the displayed expansions. In the outer charts the axial determinant imposes $y=O(\beta+z^2/x)$, which would give $y=o(\delta)$ when $\delta/\beta$ is unbounded and yield the same contradiction. Hence $\delta=O(\beta)$ everywhere. Set $a=2y/\beta$ and $b=-2z/\beta$. The transverse and axial equalities give
$$
(a,b)=(1-b,b),\ |b|=k;qquad
(a,b)=(1,\pm k);qquad
(a,b)=(\pm k,1/2);qquad
(a,b)=(\pm k,1)
$$
as the respective limits. The signed axial value fixes one of the signs in a given oriented frame. If the frame orientation is reversed in the endpoint registration, the corresponding axial sign reverses, so the table records both middle possibilities and the outer values shared by both signs.

The two exact endpoint equations leave $a,b$ as independent scaled seed variables. In each chart the scaled transverse and signed axial formulas have a nonsingular limiting Jacobian in them. The transverse leading functions are $a+b,a,2b,b$, and the signed axial leading functions, up to a common fixed orientation sign, are $b/4,b/4,a/4,a/4$. The expansions hold with first derivatives on compact neighborhoods of the listed points. This follows by substituting $y=a\beta/2$, $z=-b\beta/2$ in the chord polynomials and smooth fan denominators, with $\beta/t^3$ treated as a parameter tending to one. The implicit function theorem therefore solves exact equality of the axial component and transverse radius with the continuous target. A common orthogonal registration fixes the endpoints and aligns the transverse Spin vectors. The near-identity lifts then agree exactly. This construction uses the actual target's established fan asymptotics, since its scaled target coordinates enter the local equations as parameters.

### Clock and body length

In the four charts the product residual divided by $t\beta$ tends, respectively, to $1+a-b,1+a,1,1+b$. These are the quadratic and pure quartic terms already computed for the four charts. Thus the clock column follows by substitution. Write $C$ for the normalized product discrepancy. The two long angles differ by $O(\beta)$ from the reference long angles and have summed change $-C\beta/\sqrt2+o(\beta)$. Indeed the difference of the two product logarithms is $-Ct\beta+o(t\beta)$, the short angles contribute only $O(\beta^2)$, and the derivatives of the two long log deficits are both asymptotic to $\sqrt2t$. This adds $-\mu C\beta/Q$ to the sum of the two long body lengths, by the long-leg angular derivative. The two long height gains have total change minus the short height gain up to $o(\beta)$. The gain derivative therefore adds $-\mu q a\beta$ in a middle chart and $o(\beta)$ in an outer chart, since the short outer gain is $o(\beta)$.

The short middle body length divided by $\mu\beta$ tends to $\sqrt{b^2+Ra^2}$, and the short outer one to $\sqrt{a^2+b^2}$. The continuous short length has coefficient $k$. These facts follow from the waist metric expansion and the sine interpolation of height along a short normal arc. Subtracting the continuous length gives
$$
\sqrt{b^2+Ra^2}-k-q a-C/Q
\quad\text{or}\quad
\sqrt{a^2+b^2}-k-C/Q
$$
in the middle and outer charts. Substituting the transport matches proves the length column. Exact interval evaluation places its five signed entries in $(11.3262,11.3263)$, $(-3.2072,-3.2070)$, $(-1.9988,-1.9987)$, $(-0.23915,-0.23913)$ and $(-0.39779,-0.39776)$. This also proves the two sharp absolute lower bounds. At fixed arrival under constant speed the proper-time gap is the body-length gap multiplied asymptotically by $2\sqrt{\lambda^2+\mu^2}t/\mathcal T$, so the same nonzero length lower bound excludes exact equality when the clock change is $o(t^2)$.
