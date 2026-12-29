# Shared-Roll Readouts for Native Primitive Words

## Fourth-order primitive radius and terminal backtracks {#ou-rh-thin-native-primitive-finite-span}

For the stated thin RH profile, set $x=x_0$ and retain the exact clock and exact constant-speed proper time. For every sufficiently short positive span the full raw panel is minimized by the two four-leg classes with three cheap traversals after the expensive leg. These two classes have the same optimum. The split backtrack class has radius greater by at least $0.1021x^4$ for short spans. The global radius has the expansion
$$
E_{\mathrm p}(x)=0.635578860959065284836\ldots\,x^2
  +0.74496165360548144264\ldots\,x^4+o(x^4).
$$

### The length comparison at a shared clock

Write $t$ for the cheap squared chord divided by the squared direct chord. Its cheap overlap is $1-2x^2t$. The exact clock determines the expensive overlap as $(1-2x^2)/(1-2x^2t)^3$. Thus the normalized expensive squared chord is $w_d+x^2b+O(x^4)$ with $w_d=1-3t$ and $b=6t-12t^2$. Use the leading data $(w_a,v_a)=(t,2t)$ and $(w_d,v_d)=(1-3t,1-2t)$, where $v$ is the fraction of the longitudinal height gain. Define
$$
\ell(w,v)=\sqrt{\mu^2w+Bv^2},\qquad
S(w,v)=\frac{Bv}{\ell(w,v)},\qquad
F(w,v)=\frac{(B+\mu/2)v^2-\mu w/2}{\ell(w,v)}.
$$
The normalized leading length of the full word is $L_0(t)=2(3\ell_a+\ell_d)$, with the subscripts indicating the cheap and expensive data. Write $U=\sqrt{t(1-4t)}$. The stated profile has endpoint-normal height tilt $(1/6+o(1))x^2$ and terminal height $2x-x^3+o(x^3)$.

For an arc whose squared angle is $4x^2w+x^4(4w_2+4w^2/3)+o(x^4)$, let its height increment be $2xv+x^3h_3+o(x^3)$ and its endpoint heights divided by $x$ tend to $H_0,H_1$. Its cubic body-length coefficient is
$$
\frac{\mu^2(w_2+w^2/3)}{\ell(w,v)}
+S(w,v)h_3+F(w,v)\frac{H_0^2+H_0H_1+H_1^2}{3}.
$$
Indeed the squared normal-arc body speed has quadratic height term $h^2[-\mu/2+(B+\mu/2)h_s^2]$ beside $\mu^2+Bh_s^2$. In the sine interpolation the cubic correction to the height has zero endpoint difference after its linear part is removed. Its derivative integrates to zero against the constant leading speed derivative. The remaining quadratic term averages the squared linear height, giving the last term.

With the height tilt set to zero, moving a short arc from the initial to the terminal side changes its cubic length coefficient by
$$
A=-4t S_a+4(1-2t)F_a.
$$
The corresponding reversal of position of the expensive arc, from the terminal to the initial side, changes it by
$$
D=4t S_d-8t F_d.
$$
Measured from three initial cheap traversals, the planar offsets are $3A+D$ for three terminal traversals, $2A$ for one initial and two terminal traversals, and $A+D$ for its reverse. These expressions include both the longitudinal correction of the planar height projection and the different average squared heights.

A physical rotation of the midpoint about the endpoint plane changes the cubic height increment by at most $U/3$. For repeated cheap traversals the exact leading mounting benefit is $U|3S_a-S_d|/3$. For the split route it is bounded above by $U(S_a+S_d)/3$. The latter follows by adding the absolute coefficients of the two short-arc projections, since the reflected midpoint has the same transverse norm. At $t=t_*$, outward evaluation gives $A=-0.09283394\ldots$, $D=-0.00660623\ldots$, and
$$
-A-D-U(S_a+S_d)/3>0.0849,qquad
-2A-U(S_a+S_d)/3>0.1711 .
$$
Hence either split orientation is strictly longer than the terminal repeat for the same clock and cheap-side parameter. The initial repeat is also strictly longer, since its mounting benefit equals the terminal repeat's. The strict comparisons hold uniformly near $t_*$.

The exact length of the terminal repeat is increasing with $t$ in this neighborhood, since $L_0'(t_*)>0$. Its physical mounting may minimize the middle height, because the length derivative with respect to that height tends to $S_d-3S_a>0$. The two word classes with the repeated terminal arc realize the same local range of triangle shapes and the same mountings, by their simple clock charts and the strict seed brackets. Thus they attain exactly the same largest length-matched $t$. Any split or initial repeat matches at smaller $t$.

### The optimized raw panel

The surviving triangle has zero axial Spin. Its weighted transverse radius $R_n$ is increasing in $t$ near the optimum, with leading value $x^2U$. Write $g=R_c-R_n>0$, $z=|Z_c|$, and $\tau=w_n^2-w_c^2>0$ for the comparison with the continuous target. The optimized full raw radius is
$$
\mathcal P(g,z+\tau)=z+\tau+\sqrt{2g^2-(z+\tau)^2}.
$$
The doubled-coordinate and signed real-corner bounds give the lower estimate. For aligned rolls at the balanced angle, $z/g$ and $\tau/g$ both tend to zero, so the direction tends to a diagonal. The unit Spin norm identity gives $\Delta(vv^{\mathsf T})/\tau$ tending to the diagonal transverse-direction projector, with the sign taken from continuous minus native. The diagonal factor enumeration bounds the non-real-factor active even halves by $(1/2+o(1))\tau$. Other rows have strict leading slack or are real-factor rows with their exact offsets. This proves attainment for the full paired panel and for the full forward panel. Both $g$ and $\tau$ decrease as $R_n$ increases, and the displayed radius increases in either argument in this regime.

The leading global certificate excludes all other word classes at a threshold strictly above the optimum, so only the three retained classes can minimize at short positive spans. The derivative of the panel radius with respect to $R_n$ tends to $-\sqrt2$. After matching lengths, the split length clearance has coefficient at least $0.08495178025\ldots$. Multiplying by $\sqrt2 U'(t_*)/L_0'(t_*)$ gives a leading radius clearance above $0.10215x^4$ and hence the stated short-span bound.

### The absolute fourth-order coefficient

Let $J_n,J_c$ be the cubic length coefficients at $t=t_*$ for the best terminal repeat and the continuous target. Put $H=2-4t$, $k=k(2/3)$, and use a subscript $b$ for $(w,v)=(1/2,1/2)$. The arc expansion above gives
$$
\begin{aligned}
J_n={}&3\left[\frac{\mu^2t^2}{3\ell_a}+S_a(-b-4t)
   +\frac{F_a}{3}(H^2+2H+4)\right]\
 &+\frac{\mu^2(b+w_d^2/3)}{\ell_d}+S_d(b-1+4t)
   +\frac{F_d}{3}H^2-\frac{U}{3}|3S_a-S_d|,\\
J_c={}&\frac{2\mu^2}{3\ell_b}-S_b+\frac83F_b+\mu k .
\end{aligned}
$$
For the target, the two outer angle squares are $2x^2+(4/3)x^4+o(x^4)$ and the two opposite midpoint-height shifts cancel in the length coefficient. The middle segment contributes $\mu k x^3+o(x^3)$. Thus the optimized chord parameter is $t=t_*+x^2(J_c-J_n)/L_0'(t_*)+o(x^2)$.

For the native triangle, the exact squared Spin vector from the three-overlap Gram determinant has its first two terms $x^4 t(1-4t)+x^6(t+5t^2-16t^3)$. The scalar weighting does not change the transverse coefficient at order $x^4$. For the continuous target the balanced reference triangle has transverse Spin $x^2/(2-x^2)$ and the known repair increases it by $x^4/4+o(x^4)$. Hence $R_c=x^2/2+x^4/2+o(x^4)$, $z=(k/4+o(1))x^4$, and $\tau=(1/4-U^2+o(1))x^4$. Inserting these in the optimized radius gives the fourth-order coefficient
$$
\sqrt2\left[\frac12-\frac{t+5t^2-16t^3}{2U}
  -U'\frac{J_c-J_n}{L_0'}\right]+\frac{k}{4}+\frac14-U^2 ,
$$
with all quantities evaluated at $t_*$. The replay encloses this coefficient and checks the exact-length and raw-trace formulas at two short positive spans.

## Exact prime prefixes for the optimal matched-time primitive routes {#ou-rh-thin-native-primitive-matched-prefix}

For sufficiently short positive spans at matched constant-speed proper time, the optimized primitive raw panel first attains its complete radius at positive zero 22 with both traversals, and at 118 with forward traces alone in the stated RH orientation. Reversing the ambient orientation while retaining the address convention changes the forward index to 59. The six addresses $5,12,13,18,19,22$ suffice with both traversals. The corresponding forward sets are $12,13,18,22,79,118$ and $5,13,19,20,22,59$. Six addresses are necessary in each convention.

The short-prefix lower bound must apply before optimizing the route. At 22 the four unsigned geometric corners and the two doubled transverse axes yield, up to lower-order even terms, the leading norm
$$
\max(2X,2Y,X+Y+z),\qquad X^2+Y^2\ge g^2,
$$
where $g$ is the weighted transverse radial gap and $z$ the absolute axial gap. In units of $x_0^2$ a candidate yielding radius at most $e=0.635578861$ therefore satisfies
$$
g+z\le e,\qquad 2g^2\le e^2,\qquad
g^2\le e^2/4+(e/2-z)^2 .
$$
For the third inequality, when $z\le e/2$ the maximal squared transverse length occurs at $(e/2,e/2-z)$ or its swap. When $e/2\le z\le e$, the corner yields $g\le e-z\le e/2$. These bounds use no doubled axial row. The seven-leg reduction still applies because its area constraint uses only the two transverse axes. The one- and two-leg length exclusions and the vanishing-cost limit apply unchanged. An independent outward interval replay on the same $372$ clock-conic representatives, using the three displayed inequalities and the length equation, excludes every class except the three minimizing four-leg classes. The same leading constraints apply to either selected six-row set, since its four real corners have all four geometric signs up to row reversal.

All three surviving classes reduce by exact backtrack deletion to triangles with zero axial Spin. Near their matching lengths write $g=R_c-R_n>0$, $z=|Z_c|$, and $\tau=w_n^2-w_c^2>0$, with $c,n$ denoting the continuous target and native route. Then $g$ has order $x_0^2$, while $z/x_0^4\to z_0=k/4$ and $\tau/x_0^4\to\tau_0=1/4-t_*(1-4t_*)$. In particular $z_0>3\tau_0/2$. The paired corners impose $X+Y+z+\tau$ at all rolls. The four correctly signed forward corners impose the same bound, using indices through 118 or 59 according to the sign of the axial difference after ordering by transverse radius. Both horizontal doubled rows are present in each chosen set. Thus the corresponding optimized pair radius is the full balanced value $z+\tau+\sqrt{2g^2-(z+\tau)^2}$ already at these prefixes and selected sets.

For strictness, take an optimal full-panel pair and align the two rolls in a quadrant with distinct nonzero transverse coordinate magnitudes. The first-axis doubled row is absent before 22. Putting the larger coordinate on that axis and rotating slightly toward it decreases the active corner and leaves positive margin for the other rows. For forward traces before the claimed exact index, the last required signed corner is missing. In its quadrant the larger doubled axis is the only attaining type still present. A small common tilt toward the diagonal strictly decreases that doubled row, with the remaining rows still below the complete value. This argument also proves the minimum number of selected addresses: omitting either horizontal doubled-axis type or any one of the four required corner types allows the corresponding strict tilt.

### Fourth-order forward losses

Let $E_J$ be the optimized forward radius through fixed $J\ge22$ and $E_{\mathrm p}$ the optimized full primitive radius. In the stated orientation,
$$
E_{\mathrm p}(x_0)-E_J(x_0)
=(1-m_J)\tau_0 x_0^4+o(x_0^4),\qquad
m_J=\begin{cases}
-1,&22\le J\le87,\\
1/2,&88\le J\le117,\\
1,&J\ge118.
\end{cases}
$$
For the reversed ambient orientation $m_J=-1$ until 58 and $m_J=1$ from 59. The fourth-order radius coefficients in the stated orientation are $0.25007789697755\ldots$, $0.62124071444850\ldots$, and $0.74496165360548\ldots$.

For each pair near the optimum, the leading angular minimization gives a diagonal direction and transverse difference length $h/g\to1$. The identity $h^2-g^2=R_cR_n\|e_c-e_n\|^2$ forces the two rolled unit directions to have the same limit as the difference direction. Thus the signed even offsets of the active non-real corners are $\pm\tau/2+o(x_0^4)$, also under independent rolls. The real-factor offsets are exactly $\pm\tau$. The geometric corner with the opposite axial sign contributes at most $-z+\tau$ beyond the horizontal sum. Active rows with zero axial coordinate have even offset at most $\tau/2+o(x_0^4)$. Both are below $z-\tau$ because $z_0>3\tau_0/2$. The running largest matching corner offset in each quadrant, followed by the minimum of these maxima, gives the displayed $m_J$ by the certified address table. The non-real row at 88 supplies the intermediate value in the stated orientation.

The angular minimum with effective corner shift $z+m_J\tau$ is $\sqrt2 g+z+m_J\tau+o(x_0^4)$. The lower estimate uses $h\ge g$, and aligned rolls in a winning quadrant give the upper estimate. The short-prefix certificate forces the same leading triangular geometry along minimizing sequences for either radius. Applying the expansion on both sequences transfers the difference to the route infima. The replay checks the finite certificate and the direct traces on two exact-clock, exact-length model spans.

## The leading matched-time primitive spectrum before zero 22 {#ou-rh-thin-native-primitive-early-prefix}

Keep the thin RH endpoints, exact reset clock and constant-speed proper-time match. Let $t_*$ be the unique optimal four-leg length root and put $G=1/2-\sqrt{t_*(1-4t_*)}$. For the inversion-odd, forward raw, and paired raw panels, the optimized primitive radius divided by $x_0^2$ has the following limits.

| Positive-zero prefix | Leading radius |
|---|---:|
| $1$ | $0$ |
| $2$–$11$ | $G/\sqrt2=0.31778943047953\ldots$ |
| $12$–$21$ | $G=0.44942212256298\ldots$ |
| $22$ and later | $\sqrt2G=0.63557886095907\ldots$ |

At index 1 one factor is a pure unit in the second transverse direction. Both its odd trace and its quadratic even trace vanish when the two rolled Spin vectors have zero second transverse coordinate. Thus the first-prefix collision radius is exactly zero, including both traversals.

At 2 the two individual transverse rows imply $g\le\sqrt2E$, in units of $x_0^2$, for any radius coefficient $E$. In particular a competing coefficient at most $0.449422123/\sqrt2$ forces the normalized native cross norm $r=|A|/|D|^2$ above $1/20$, since $g=|1/2-R_n|$ with $R_n\le r$. At 12 the pure axial row and the two corners with opposite second signs imply $z\le E$ and $g^2\le E^2+z^2$. Indeed at fixed $z\le E$ the maximal transverse length is attained at transverse magnitudes $E,z$ after compatible roll signs. This follows from $|X-z|+|Y|\le E$ and $|X|,|Y|\le E$. To see that the same area floor applies, suppose first that $r\le1/4$ and write $R_n=\sqrt{r^2-z^2}$. Then
$$
g^2-z^2=1/4-R_n+2R_n^2-r^2\ge(1/2-r)^2,
$$
because the right-hand dependence on $R_n$ decreases over $[0,r]$. Thus $E\le0.449422123$ forces $r>1/20$ here as well. The case $r>1/4$ already satisfies the area floor.

The area floor and matched length give the same seven-leg reduction as for the full panel. In the vanishing-cost sector $R_n,z\to0$, so the two tested prefixes cost at least $1/(2\sqrt2)$ and $1/2$, respectively. The one- and two-leg exclusions continue to use the exact length equation. The outward interval replay checks all $372$ remaining clock-conic representatives twice, with the horizontal-only constraint from 2 and the two-corner constraint from 12. In each case only the three four-leg minimizing classes survive at the displayed cutoffs. Their leading radial gap is $G$ and their leading axial gap is zero.

For $2$ through $11$, opposite horizontal signs at equal magnitudes give the attainable leading radius $G/\sqrt2$. The row at 4 and the corner at 5 share the same horizontal sum, which vanishes there. At 12, using one transverse coordinate gives the attainable value $G$. Choosing the first transverse axis keeps that value through 21, including the doubled second-axis row at 13 and the remaining corners. Since raw and odd traces differ only in higher-order terms at these scales, the leading table holds in all three conventions. The replay checks twelve representative indices on two exact-clock, exact-length model spans.

### The fourth-order raw spectrum before zero 22

Let $z_0=k/4$, $\tau_0=1/4-t_*(1-4t_*)$, and $G_4=(0.74496165360548144264\ldots-z_0-\tau_0)/\sqrt2$. These are the axial gap, scalar-square gap, and optimized transverse-gap coefficients in units of $x_0^4$. More precisely the minimum transverse gap is $Gx_0^2+G_4x_0^4+o(x_0^4)$. For $2\le J\le21$ the optimized raw radius has fourth-order coefficient $a_JG_4+C_J$, where $a_J=1/\sqrt2$ through 11 and $a_J=1$ from 12 through 21. The table gives $C_J$.

| Prefix | Paired | Forward, stated orientation | Forward, reversed ambient orientation |
|---|---:|---:|---:|
| $2$–$7$ | $0$ | $0$ | $0$ |
| $8$–$9$ | $\tau_0/4$ | $0$ | $0$ |
| $10$–$11$ | $\tau_0/2$ | $\tau_0/4$ | $\tau_0/4$ |
| $12$–$15$ | $\tau_0$ | $\tau_0$ | $(\tau_0-z_0)/2$ |
| $16$–$18$ | $\tau_0$ | $\tau_0$ | $0$ |
| $19$–$21$ | $z_0+\tau_0$ | $z_0$ | $z_0$ |

Consider a pair in one of the three leading optimal classes. Any sequence attaining an early-prefix minimum to leading order has $h/g\to1$, where $h$ is the length of its rolled transverse difference. For indices through 11 this follows from the two transverse rows and their diagonal minimum. From 12 onward it follows from the two corners and the axis minimum when $z/g\to0$. In either case the two rolled transverse directions converge to the same direction $e$. Thus all active even offsets can be evaluated in that direction, including for independently rolled routes. If a gate's quaternion factors are $(r,a),(s,b)$, its even term divided by $x_0^4$ tends to $2\tau_0[(a\cdot e)(b\cdot e)-rs]$. To form a forward offset, multiply the sum of this even coefficient and the signed axial odd contribution by the sign of the leading odd row. For a paired offset apply that sign only to the axial term and add the absolute even coefficient.

For $2\le J\le11$, each leading active row is a single transverse coordinate in a diagonal direction. There are four allowed diagonals through 3, and the horizontal sum row at 4 leaves only the two opposite-sign diagonals. In each allowed quadrant take the largest signed offsets for the first and second coordinate. Their mean is the optimal correction in that quadrant, by balancing the two coordinates. Indeed a near-optimal roll has $h-g=O(x_0^4)$ and its angle differs from the diagonal by $O(x_0^2)$. Increasing $h$ only increases the leading transverse baseline at the correction scale. Aligned rolls and a common angular shift give the balancing upper bound.

For $12\le J\le21$ the limiting direction lies on a transverse axis, and the second-axis doubled row at 13 leaves only the first axis thereafter. Near an optimal axis the two corners with opposite minor-coordinate signs force the minor coordinate to be $O(x_0^4)$. In fact they contribute at least the absolute major coordinate plus the absolute minor coordinate minus $O(x_0^4)$, while the major coordinate is $h-O(\mathrm{minor}^2/h)$. At the correction scale, orient each active row to have positive leading contribution. If $v$ is the signed minor coordinate divided by $x_0^4$, its correction has form $s v+b$ with $s\in\{-1,0,1\}$ and offset $b$ from the signed rule above. If $b_s$ is the largest offset of each slope, the minimum over $v$ of this maximum is
$$
\max\left(b_0,\frac{b_{-1}+b_1}{2}\right).
$$
The lower estimate uses $h\ge g$. Aligned rolls with this balancing minor coordinate attain the upper estimate. Taking the smallest correction among the allowed axis signs gives $C_J$.

The archived address check supplies these maxima and minima by exact rational even factors and outward comparisons of $z_0,\tau_0$. The early-prefix leading certificate keeps all near-minimizers in the same three word classes. Their common minimum $g$ through order $x_0^4$ is achieved by the terminal-repeat geometry, so subtracting the common transverse baseline transfers each pair correction to the route infimum. The replay certifies the table and checks the direct forward and paired traces, including the zero-radius first row, for both orientations at two short spans.

## Finite-span shift of the primitive height-tilt switch {#ou-rh-thin-native-primitive-slack-switch-finite}

Keep the reset clock exact and fix the ratio of the cheap squared chord to the direct squared chord at $t=t_*$ from the leading primitive minimum. Write $x=x_0$, $s=x^2$, and let the height axis have transverse component of magnitude $\sigma s$. Compare the minimum body lengths over physical mountings of the terminal repeat and the larger-root split repeat. Near $\sigma=16.633190473\ldots$ their length equality is a unique analytic curve for short spans:
$$
\sigma_*(x)=16.63319047298\ldots+\eta x^2+O(x^4),
\qquad -13762.672670<\eta<-13762.672668 .
$$
The terminal repeat is shorter just below this curve and the split repeat is shorter just above it. This comparison holds at the common fixed cheap chord ratio and exact clock.

### Exact clock chart and mounting

Put $p=1-2st$ and $d=[1-(1-2s)/p^3]/(2s)$, with the removable value $d(0)=1-3t$. The clock gives normalized squared chord ratios $t,d,t,t$ for the split path. Let $a=1-t-d$, $b=d-t$. Its larger-root chart uses the positive root $r$ near $0.00006049463008763$ of
$$
(r+a)^2(r+2a)^2+b^2r^2-r(r+2a)^2=0.
$$
Set $X=-a/\sqrt r$, $Y=\sqrt r+a/\sqrt r$, and $Z=-b\sqrt r/(r+2a)$. The quartic enforces $Y^2+Z^2=1$. With common scalar coordinate $\sqrt{1-s(X^2+Y^2+Z^2)}$ and spatial coordinates scaled by $x$, use the successive triples
$$
(X,Y,Z),\quad(-Y,-Z,X),\quad(X,-Y,-Z),\quad(-Y,Z,-X),\quad(X,-Y,-Z).
$$
The direct normalized squared chord is $1$. The first two normalized squared chords have sum $1-a$ and difference $b$, so they are $t,d$; the half-turn gives the last two chords. The squared chord between the two off-plane vertices in the same normalization is $1-r-2a$. The positive root is simple. Outward evaluation brackets it and verifies the derivative sign.

Let $H_i$ be the longitudinal height of vertex $i$ divided by $x$, before tilting, and let $P_i$ be its endpoint-plane-orthogonal projection divided by $x$. With $w_{ij}$ the normalized squared chord between vertices, $w_{Si},w_{Fi}$ its chords from the start and finish,
$$
H_i=\frac{1+w_{Si}-w_{Fi}-2s w_{Si}}{\sqrt{1-s}},
\qquad
P_i\cdot P_j=2(w_{Si}+w_{Sj}-w_{ij})-4s w_{Si}w_{Sj}-H_iH_j .
$$
These formulas follow by orthogonal projection in the plane spanned by the start and finish. In an orthonormal transverse frame take the first axis along the surviving cheap midpoint projection. The normalized tilted heights are $\sqrt{1-\sigma^2s^2}\,H_i+\sigma s\,P_i\cdot n$ for a unit vector $n$. The terminal route uses the single midpoint between the expensive and cheap traversals, followed by three traversals of that cheap arc.

Write $U=\sqrt{t(1-4t)}$, and let $S_a,S_d$ be the cheap and expensive slopes of the leading length with respect to height gain. In the coefficient of $s$ in length divided by $x$, the split mounting contributes $\sigma n\cdot[(S_a-S_d)P_M-2S_aP_R]$, where $M,R$ are the off-plane vertices and the vectors are evaluated at $s=0$. The terminal mounting contributes $\sigma n\cdot(S_d-3S_a)P_M$. Both are nonzero linear forms. Their minimized contributions are $-2\sigma U D_{\rm split}$ and $-2\sigma U D_{\rm term}$, where
$$
D_{\rm split}=\sqrt{(S_d-S_a)^2+4S_a^2+4S_a(S_d-S_a)\left(\frac r{2U^2}-1\right)},
\qquad D_{\rm term}=|S_d-3S_a|.
$$
Here $r$ is evaluated at $s=0$. The planar cubic difference is $-A-D$ with the short-arc and long-arc offsets $A,D$ from the fourth-order primitive radius comparison. The interval calculation gives $D_{\rm split}>D_{\rm term}$ and isolates the zero $\sigma_0=(-A-D)/(2U(D_{\rm split}-D_{\rm term}))$.

### Length expansion and exact local switch

For an arc with normalized squared chord $w$, put $\theta=2\arcsin\sqrt{s w}$. If its tilted endpoint heights divided by $x$ are $h_0,h_1$, the normalized height on the arc is
$$
h(u)=\frac{h_0\sin((1-u)\theta)+h_1\sin(u\theta)}{\sin\theta},\qquad 0\le u\le1 .
$$
Write $m=1/\sqrt2$ and $\mu(u)=m-1/(2\sqrt{1-sh(u)^2})$. The exact normalized length is the integral of
$$
\sqrt{\frac{\theta^2}{s}\mu(u)^2+
       \frac{(m^2-\mu(u)^2)h'(u)^2}{1-sh(u)^2}} .
$$
The three coefficients through $s^2$ can be integrated by the five-node weights $(7,32,12,32,7)/90$ at $u=0,1/4,1/2,3/4,1$. Each coefficient is a polynomial of degree at most four in $u$: the normalized height has degrees at most $1,3,5$ at orders $0,1,2$ and the leading squared integrand is constant and positive. The coefficient of $s^2$ needs only the first derivative of $r(s)$, because its transverse occurrence in the height is multiplied by $s$. Implicit differentiation of the quartic supplies this derivative.

For $\sigma$ near $\sigma_0>0$, each route has a unique leading minimizing direction on the transverse circle, with positive angular second derivative after dividing the mounting-dependent part of the normalized length by $s$. Analytic continuation and the strict minimum on the compact circle give a unique nearby minimizing direction for short spans. Its $O(s)$ displacement leaves the $s^2$ coefficient of normalized length unchanged, by stationarity of the coefficient of $s$.

The replay evaluates the difference $J_5$ of the two $s^2$ coefficients at $\sigma_0$ with outward intervals, obtaining $J_5=-82.279021895\ldots$. After division of the length difference by $x^3$, its derivative in $\sigma$ at $s=0$ is $-2U(D_{\rm split}-D_{\rm term})<0$. The implicit function theorem now gives the stated switch, with $\eta=J_5/[2U(D_{\rm split}-D_{\rm term})]$. Direct inverse-Gauss length evaluations at $x=2^{-7}$ and $2^{-9}$ independently check the sign and scale of this correction.

## Height-tilt switch at exact matched proper time {#ou-rh-thin-native-primitive-slack-switch-matched}

In the symmetric continuous exact-clock model, let $x=x_0$ and let the height-axis tilt have magnitude $\sigma x^2$. Each nearby primitive candidate now adjusts its cheap squared-chord ratio to match the model's exact constant-speed proper time. Among the leading primitive classes, the terminal repeat has the largest matched cheap-chord ratio immediately below the switch, and the larger-root split repeat has it immediately above. The switch has the expansion
$$
\sigma_{\rm match}(x)=16.63319047298\ldots+\eta_{\rm match}x^2+O(x^4),
\qquad -15988.037141<\eta_{\rm match}<-15988.037137 .
$$

### The exact length branches

Put $s=x^2$. Write $F_T(s,t,\sigma)$ and $F_D(s,t,\sigma)$ for the mounting-minimized inverse-Gauss lengths divided by $x$ of the terminal and larger-root split repeats. Their common leading term $L_0(t)$ has $L_0'(t_*)>11$. Write $F_C(s,\sigma)$ for the continuous target length divided by $x$.

The target has midpoint spatial coordinates $(0,x(1+c(s)s),\pm kx^3/2)$, where $k$ is the continuous repair stretch. Their common scalar coordinate makes both midpoints unit. Dividing the target's clock residual by $s^2$ gives the leading equation $1-2c=0$, with derivative $-2$. Consequently $c(s)$ is analytic near $s=0$. The normalized outer lengths are analytic there, and the central length divided by $x$ is $s$ times an analytic function because its angle starts at order $x^3$ with positive coefficient. The target and both primitive branches have equal leading length at $t_*$.

The common leading slopes of the two target outer arcs cause any equal leading transverse height shift at the two midpoints to cancel in the cubic length coefficient. The height-axis tilt contributes to this coefficient only through those shifts. Thus the target's cubic coefficient remains
$$
J_C=\frac{2\mu^2}{3\ell_b}-S_b+\frac83F_b+\mu k
$$
with $(w_b,v_b)=(1/2,1/2)$ and the arc quantities from the [fourth-order primitive radius comparison](#ou-rh-thin-native-primitive-finite-span).

The two equations $F_T=F_C$ and $F_D=F_C$ each define a unique local analytic cheap-chord ratio $t_i(s,\sigma)$. In particular $t_T(0,\sigma)=t_*$ and, at the limiting tilt $\sigma_0$, the terminal root has expansion
$$
t_T(s,\sigma_0)=t_*+\zeta s+O(s^2),
\qquad
\zeta=\frac{J_C-J_T(t_*,\sigma_0)}{L_0'(t_*)}
=0.067751149078\ldots .
$$
Here $J_T$ is the coefficient of $s$ in $F_T$. The denominator is common to both equations, since the tilt vanishes at leading order.

### The moving-chord correction

Let $\Sigma(s,t)$ be the local tilt solving $F_D=F_T$ at a common $t$, as in the [fixed-chord switch](#ou-rh-thin-native-primitive-slack-switch-finite). The derivative of $(F_D-F_T)/s$ in $\sigma$ at the limiting crossing is strictly negative. Both ratios agree exactly when $\sigma=\Sigma(s,t_T(s,\sigma))$. Since $t_T(0,\sigma)$ is constant, implicit differentiation gives
$$
\eta_{\rm match}
=\partial_s\Sigma(0,t_*)+\partial_t\Sigma(0,t_*)\,\zeta .
$$
The first term is the fixed-chord coefficient. To evaluate the second, differentiate the simple quartic root in $t$ and substitute in $\Sigma(0,t)=(-A-D)/(2U(D_{\rm split}-D_{\rm term}))$. Outward evaluation gives $\partial_t\Sigma(0,t_*)=-32846.150955\ldots$ and certifies the displayed interval for $\eta_{\rm match}$.

For $\sigma$ below the switch, evaluating the split length at the terminal's matched ratio gives a positive length residual. The split length is strictly increasing in $t$ near $t_*$, so its matched ratio is smaller. The sign reverses above the switch.

### Remaining leading classes

At the limiting crossover the smaller split root has weaker mounting gain. Indeed $D_{\rm split}$ is strictly increasing in the quartic root since $S_d>S_a>0$. The cubic length disadvantage of the smaller root is greater than $0.0107$. On physical reversal the split mounting form changes sign and keeps its norm. The planar cubic disadvantage of the reversed order is $D-A>0.0862$. Moving all cheap traversals to the initial side keeps the terminal mounting benefit and gives cubic disadvantage $-3A-D>0.2851$. These positive margins persist near the switch, and each gives a smaller exact matched cheap ratio.

On every bounded interval $0\le\sigma\le B$ with $B>\sigma_0$, exactly one transition occurs among these classes for sufficiently small positive $x$. The two order-reversal disadvantages are independent of $\sigma$ at cubic order. The smaller split root trails the larger one for every $\sigma>0$, and at $\sigma=0$ both split roots trail the terminal repeat. Away from a neighborhood of $\sigma_0$, the leading winning cubic difference therefore has a strict uniform gap on the compact parameter set. The length expansion is uniform over the compact mounting circle and the bounded tilt interval. The local analytic switch supplies the ordering in the remaining neighborhood.

At two short positive spans, the replay solves the exact terminal length equation and evaluates the split residual at its root, using the same exact reset clock. The directly recovered normalized shift approaches the outward coefficient from the length expansion.

## Primitive raw-panel switch with a shared detector roll {#ou-rh-thin-native-primitive-common-roll-switch}

In the symmetric exact-clock target model, put $s=x_0^2$ and fix the physical height axis $\sqrt{1-\sigma^2s^2}\,T-\sigma s\,e_4$, where $T$ is the departure tangent and $e_4$ is perpendicular to the target radial plane. Impose the exact target proper time. After mounting the primitive path and the target in the same endpoint frame, allow one shared detector roll on their Spin vectors.

In this comparison the fourth-order switch persists, at
$$
15.05074633486<\sigma_{\rm shared}<15.05074633488.
$$
The terminal repeat wins below this slope to fourth order. The larger-root split repeat wins above it. For either complete raw panel, the split-minus-terminal difference of the optimized $x_0^4$ coefficients is
$$
-q(\sigma-\sigma_{\rm shared}),\qquad
0.00794477522843<q<0.00794477522845 .
$$
Here $\sigma$ is fixed and finite as $x_0$ tends to zero.

### Mounting constrained by the leading readout

Let $t=t_*$, $U=\sqrt{t(1-4t)}$, and use $S_a$ for the cheap-arc derivative with respect to longitudinal height gain. Every retained primitive path has exactly the triangle's transport, since its extra backtrack pair cancels. The leading target transverse Spin is the signed quarter-turn of its outward radial midpoint projection. The same relation holds for the surviving midpoint of each native triangle, in the common oriented endpoint plane. Aligning the leading transverse Spins therefore puts the native surviving midpoint along the target radial direction. Its projection onto the height-tilt direction vanishes at leading order. In particular the terminal repeat's cubic length coefficient is its planar value.

For the split word, let $M,R$ be the surviving and reflected off-plane vertices, and let $P_M,P_R$ be their endpoint-plane-orthogonal projections divided by $x_0$. At zero span, both have norm $2U$. Their normalized correlation is $\gamma=r/(2U^2)-1$, with $r$ the positive split quartic root. Once $P_M$ is aligned with the target radial axis, the magnitude of the component of $P_R$ perpendicular to it is $2U\sqrt{1-\gamma^2}$. The two signs of this component are realized by central inversion of the spatial seed, which commutes with every primitive gate, followed by orientation-preserving mounting to the same endpoints and radial axis.

In the cubic length, the split mounting term is $\sigma n\cdot[(S_a-S_d)P_M-2S_aP_R]$ for the unit height-tilt direction $n=-e_4$. With $n\cdot P_M=0$, the best aligned mounting gives $-4\sigma U S_a\sqrt{1-\gamma^2}$. Thus the split-minus-terminal cubic difference is
$$
G-B\sigma,\qquad G=-A-D,\qquad B=4U S_a\sqrt{1-\gamma^2}.
$$
The larger root maximizes $B$, since both correlations are negative and the larger root is nearer correlation zero. The two reversed orders have the same available aligned mounting gains and the strictly worse planar offsets established in the [matched-time length comparison](#ou-rh-thin-native-primitive-slack-switch-matched). The outward computation gives $\sigma_{\rm shared}=G/B$.

### Transfer to the optimized raw panel

Let $h$ be the transverse difference length before the common roll and $g=R_c-R_n>0$ the difference of the weighted transverse radii. The identity $h^2-g^2=R_cR_n\|u_c-u_n\|^2$ holds for their transverse unit directions. The doubled-axis rows and all real-factor signed corners of the full panel give the [balanced raw lower bound](#ou-rh-thin-native-primitive-matched-prefix)
$$
z+\tau+\sqrt{2h^2-(z+\tau)^2}
$$
in the near-aligned regime, where $z=|Z_c|$ and $\tau=w_n^2-w_c^2$. The leading minimax is $\sqrt2h$. At exact transverse alignment, the bound with $h=g$ is attained by a single common roll, because the two transverse directions already agree. The paired upper bound also bounds forward traces, and the forward signed corners give the corresponding lower bound.

The independent-roll leading certificate applies as a lower bound to the shared-roll problem. An aligned, exact-length branch attains the same leading coefficient, so minimizing sequences belong to the certified leading classes. Their relative transverse angle tends to zero, since any nonvanishing angle gives a strict excess in $h$ at leading order. Uniform expansion of the exact length equation then gives the same cubic coefficient as the limiting aligned word and its chosen seed sign. The inequality $h\ge g$ bounds the resulting fourth-order optimum from below. Exact alignment, which is an analytic physical rotation near each limiting alignment, attains that order while adjusting $t$ by the simple exact-length equation.

The difference of the matched $t$ corrections is $(B\sigma-G)/L_0'(t_*)$. At a common $t$, the transverse Spin radii of the two native triangles agree by their three overlaps. Their fourth-order radius difference consequently comes from the change of $t$. The derivative of the leading raw panel coefficient with respect to $t$ is $-\sqrt2\,U'(t_*)$, giving $q=\sqrt2\,U'(t_*)B/L_0'(t_*)$. The complete fourth-order minimum is the planar terminal coefficient $0.7451113611882162396\ldots$ minus $q\max(0,\sigma-\sigma_{\rm shared})$. The replay solves both exact length equations on each side of the switch and applies the same readout rotation to both Spin vectors before evaluating the archived paired and forward rows.

## Sixth-order shared-roll switch and optimal physical phase {#ou-rh-thin-native-primitive-common-roll-sixth}

Keep the symmetric target, the exact reset clock, the exact target proper time, and one shared detector roll of the [fourth-order switch](#ou-rh-thin-native-primitive-common-roll-switch). Write $s=x_0^2$ and $\sigma_0=\sigma_{\rm shared}$. There is a unique exact switch near $\sigma_0$ for short positive spans, with
$$
\sigma_{\rm opt}(x_0)=\sigma_0+\eta s+O(s^2),\qquad
-277.413112<\eta<-277.413110 .
$$
At $\sigma_0$ the optimal physical azimuths measured from signed transverse alignment are $0.1698876970895\ldots\,s+O(s^2)$ for the terminal repeat and $-0.2857664735594\ldots\,s+O(s^2)$ for the split repeat. They lower their respective raw radius coefficients at order $x_0^6$ by $0.00114837840819\ldots$ and $0.00324925436274\ldots$.

### Exact alignment axis

Base the target loop at the midpoint of the direct arc from the start to the finish. In the standard coordinates of the symmetric model, $J=\mathrm{diag}(1,-1,1,-1)$ fixes this base, exchanges the endpoints, and exchanges the two target interior vertices. It maps the loop to its reversal, so its closed parallel transport satisfies $J R J=R^{-1}$. The skew part of $R$ changes sign under $J$. The skew component in the plane of the departure direction and $e_4$ therefore vanishes, since both directions in that plane change sign. Rebasing to the start uses the direct arc in the endpoint plane, preserving $e_3,e_4$. Thus the target transverse Spin has exactly the same axis as the outward-radial native triangle, including at positive span. The signs agree by the leading triangle orientation.

### Angular minimization at exact proper time

Use $\phi$ for physical native azimuth measured from alignment. The normalized length equation has a unique analytic $t(s,\sigma,\phi)$ near $t_*$ for each of the two competing classes. For the chosen split chirality the transverse component of $P_R$ toward $-e_4$ is positive at $\phi=0$. Let $U=\sqrt{t_*(1-4t_*)}$, $\gamma=r/(2U^2)-1$ for the larger split root, and $S_a,S_d$ be the cheap- and long-arc height slopes. Differentiating the cubic mounting terms at $\phi=0$ gives
$$
J'_T=-2\sigma U(S_d-3S_a),\qquad
J'_D=2\sigma U(S_d-S_a+2S_a\gamma).
$$
In particular the cubic length term controls the angular derivative of the matched chord shift, via $-\partial_\phi J/L_0'(t_*)$.

If $g=R_c-R_n$ and $h$ is the transverse vector difference, then $h^2=g^2+2R_cR_n(1-\cos\phi)$. The full raw minimax after the common detector roll is $z+\tau+\sqrt{2h^2-(z+\tau)^2}$ near the aligned branches. The real-factor corners and doubled axes supply the bound. The strict gap to the non-real even offsets near the common diagonal persists for small $\phi$, so the same balanced common roll attains it. The axial and scalar signs remain fixed. Dividing the radius by $s$ gives an analytic function with positive angular Hessian at $s=\phi=0$. Its quadratic angular coefficient and linear angular coefficient at order $s$ are
$$
a_*=\frac{\sqrt2\, U}{2(1-2U)},\qquad
b_i=\kappa J'_i,\qquad \kappa=\frac{\sqrt2\,U'(t_*)}{L_0'(t_*)}.
$$
The first comes from the leading target and native weighted transverse magnitudes $1/2$ and $U$. The second is the radius change from the angular variation of the matched chord. The analytic minimizer has $\phi_i=-b_i s/(2a_*)+O(s^2)$ and reduces the radius by $R_i s^3+O(s^4)$, where $R_i=b_i^2/(4a_*)$. The leading shared-roll certificate forces every competing minimizer near the crossover into an aligned leading class. The strict fourth-order clearances discard the smaller root and the reversed orders there. The analytic local minimizers therefore give the branch minima for both complete panels.

### Movement of the switch

Let $B=4U S_a\sqrt{1-\gamma^2}$ and write $\sigma_0(t)=(-A-D)/B$ with the larger root at zero span. At $\sigma_0(t_*)$ and exact alignment, let $K_D-K_T$ be the difference of the coefficients of $s^2$ in the lengths divided by $x_0$. Let $\zeta=(J_C-J_T)/L_0'(t_*)$ be the common matched chord correction. The equality of the cubic coefficients at the switch gives
$$
\eta_{\rm align}=\frac{K_D-K_T}{B}+\sigma'_0(t_*)\zeta,\qquad
\eta=\eta_{\rm align}+\frac{R_T-R_D}{\kappa B}.
$$
For the length jets use the five-node exact coefficient integration from the [fixed-clock finite-span comparison](#ou-rh-thin-native-primitive-slack-switch-finite). At alignment the height of $M$ has no transverse term, and the extra reflected vertex contributes $+\sigma s$ times its positive projection onto $-e_4$. Differentiating the simple quartic gives the required first derivative in $s$ and the derivative in $t$ for $\sigma'_0(t_*)$. Outward evaluation encloses $\eta_{\rm align}=-277.148676\ldots$ and the stated $\eta$.

The optimized raw radius difference divided by $s^2$ is analytic, with derivative $-\kappa B<0$ in $\sigma$ at the limiting switch. The implicit function theorem gives the unique exact switch and the terminal-to-split ordering across it. The replay solves exact-length equations at two spans, evaluates both radii at alignment and at their leading optimal azimuths, and checks the reductions and the normalized movement of the switch.

## Exact shared-roll prefixes on both sides of the primitive switch {#ou-rh-thin-native-primitive-common-roll-prefix}

In the exact-clock, exact-matched-proper-time setting of the [phase-optimized shared roll](#ou-rh-thin-native-primitive-common-roll-sixth), the first complete-strength positive-zero prefix is still $22$ for paired traces and $118$ for forward traces. Reversing the ambient orientation in the same address convention gives forward prefix $59$. Six addresses are necessary and sufficient. The paired set is $\{5,12,13,18,19,22\}$. The forward sets are $\{12,13,18,22,79,118\}$ and $\{5,13,19,20,22,59\}$. The result holds throughout a fixed neighborhood of the limiting tilt for sufficiently short positive spans, including the exact finite-span switch.

The two doubled transverse axes and four signed or paired corners in each set give the same leading word-exclusion constraints as in the [independent-roll prefix certificate](#ou-rh-thin-native-primitive-matched-prefix). This applies to any shared-roll candidate. Exact clock and length matching in the known primitive classes attains the same leading coefficient, so any minimizing sequence for these sets is confined to those classes with relative transverse angle tending to zero.

Fix such a mounted candidate and put $h=\|R_c u_c-R_n u_n\|$, where $u_c,u_n$ are the transverse directions of the weighted Spin vectors. A shared roll rotates their vector difference. Let $z$ be the absolute axial gap and $\tau$ the positive scalar-square gap. The selected real-factor corners give the exact balanced lower value
$$
z+\tau+\sqrt{2h^2-(z+\tau)^2}
$$
at fixed candidate, since the common roll can put the difference direction in any quadrant. The complete panel attains this value for small physical phase by the same real-factor and non-real offset bounds as the phase-optimized full comparison. This proves equality of the optimized selected-set and full-panel radii after allowing physical mounting to vary.

At balanced azimuth the larger doubled axis and one appropriate corner type attain the full value, with the other doubled axis strictly below. If a doubled axis type is missing, put the larger component on it and rotate slightly toward that axis. This decreases the corner value, and the retained doubled axis stays below the full value. If an appropriate corner type is missing, choose its quadrant and rotate slightly toward the diagonal. The remaining attaining doubled axis decreases, and the other types have strict margin. These shared rolls preserve the exact mounted paths and their nonzero relative phase. At most five rows cannot cover both doubled axes and all four required types, so every such subset permits a strict decrease. The earliest prefixes follow from the first address of each required type.

The replay solves the matched length at nonzero physical phase for terminal and split examples on opposite sides. It uses common rotations to check complete-strength equality and strict losses at the previous prefix and after each single-address deletion, for all three conventions.

## Sixth-order forward-prefix losses under a shared detector roll {#ou-rh-thin-native-primitive-common-roll-prefix-loss}

Retain exact reset clock, exact target proper time and a shared detector roll. Put $s=x_0^2$, and write $E_\infty$ for the optimized full raw radius and $E_J$ for the optimized forward radius through zero $J\ge22$. The [fourth-order corner levels](#ou-rh-thin-native-primitive-matched-prefix) are
$$
m_J=\begin{cases}
-1&22\le J\le87,\\
1/2&88\le J\le117,\\
1&J\ge118
\end{cases}
$$
in the stated RH orientation. In the reversed orientation $m_J=-1$ through $58$ and $m_J=1$ from $59$. Write $I_J=1$ for the intermediate $m_J=1/2$ plateau and zero elsewhere.

Set $t=t_*$, $U=\sqrt{t(1-4t)}$, $g_0=1/2-U$, $z_0=k/4$, and $\tau_0=1/4-U^2$. For the winning primitive class let $t(s)=t_*+\zeta s+O(s^2)$ be its matched cheap-chord ratio. The oldest real plateau and the zero-88 plateau have
$$
\begin{aligned}
E_\infty-E_J={}&(1-m_J)\tau_0 s^2+\ell_J s^3+O(s^4),\\
\ell_J={}&(1-m_J)\left[\frac12-t-5t^2+16t^3-(1-8t)\zeta\right]\\
&+\frac{(z_0+m_J\tau_0)^2-(z_0+\tau_0)^2}{2\sqrt2\,g_0}
 - I_J\frac{z_0}{\sqrt2}.
\end{aligned}
$$
For $m_J=1$ the loss is exactly zero for sufficiently short spans. At the limiting shared-roll switch the branches have a common $\zeta$, so the two nonzero plateaus have sixth-order loss coefficients $0.28814027838171875\ldots$ and $-0.48723197781496285\ldots$, respectively.

### The non-real corner at zero 88

Let $L_c,L_n$ be the components of the weighted transverse vectors along the direction of their difference and $p$ their shared perpendicular component. In the winning quadrant the two active rows are the doubled larger axis and the reinforcing non-real corner at 88. Let $\theta$ be the balance angle, $c=\cos\theta+\sin\theta$ and $a=\cos\theta-\sin\theta$, taking the first axis as larger. The signed even half-gap of the non-real corner is
$$
\frac12(P_c^2-P_n^2-\tau),\qquad
P_i=\frac{cL_i+a p+Z_i}{w_i}.
$$
This follows from the exact factor identity for row 88. Interchanging which axis is larger reverses the sign of the $ap$ term. In the shared-roll matched primitive optimum, the [physical phase](#ou-rh-thin-native-primitive-common-roll-sixth) is $O(s)$, so $p=O(s^2)$. The difference has length $h=L_c-L_n$ of order $s$, while $z+\tau/2$ is of order $s^2$. The balance gives $a=O(s)$ and $c=\sqrt2+O(s^2)$.

Since $Z_c=z$ and $Z_n=0$, the axial cross term in the difference of squares is $2cL_c z+O(s^4)$. The $ap$ term contributes only at order $s^4$. Also $L_c=s/2+O(s^2)$ and $L_c^2-L_n^2=\tau+O(s^4)$. Spin scalar denominators differ from one by $O(s^2)$, giving errors of order $s^4$ here. The signed even half-gap is consequently
$$
\tau/2+(z_0/\sqrt2)s^3+O(s^4).
$$
All other corners in the winning quadrant have strict fourth-order slack, and the other quadrants have a larger fourth-order optimum. The two options for the larger doubled axis have the same expansion through $s^3$.

### Optimization and the switch

For the real plateaus the exact effective corner is $q=z+m_J\tau$. For the intermediate plateau it is $q=z+\tau/2+(z_0/\sqrt2)s^3+O(s^4)$. Balancing with the larger doubled axis gives $q+\sqrt{2h^2-q^2}$. Since $h=g_0s+O(s^2)$ and $q=O(s^2)$, the square-root correction is $-q^2/(2\sqrt2 h)+O(s^5)$. Subtracting the two balanced values gives the loss formula, using
$$
\tau=\tau_0 s^2+
\left[\frac12-(t+5t^2-16t^3)-(1-8t)\zeta\right]s^3+O(s^4).
$$
Here the $s^3$ term follows from the three-overlap triangle radius and $R_c=s/2+s^2/2+O(s^3)$.

The sixth-order angular quadratic and linear coefficients are common to the forward plateaus and the full panel. Indeed the difference of the balanced radii through $s^3$ is independent of the leading rescaled physical phase, because that phase changes the matched $t$ only from order $s^2$ onward. Thus every considered prefix has the same leading optimizing phases. At the limiting switch the sixth-order forward loss is also common to the two primitive branches, since they have the same $\zeta$. The first finite-span switch displacement for every $J\ge22$ is therefore the full-panel coefficient in $(-277.413112,-277.413110)$.

### Axis choice at zero 88

At the next order the choice of larger doubled coordinate is strict. For physical phase $\phi=s y+O(s^2)$, the common perpendicular component is $p=U y s^2/(2g_0)+O(s^3)$. In the negative horizontal quadrant the term $a p$ has opposite signs for the two choices of axis. The difference between their balanced radii, first-axis larger minus second-axis larger, is
$$
\frac{\sqrt2\,U(z_0+\tau_0/2)}{g_0}\,y s^4+O(s^5).
$$
Indeed the sign-changing even cross term at fixed angle is $a p(c h+z)$, with $a=(z_0+\tau_0/2)s/g_0+O(s^2)$ and $c h=\sqrt2\,g_0s+O(s^2)$. Rebalancing transfers a change in the corner half-gap to the radius with derivative $1+O(s)$. Near the switch, both choices have the same leading optimum $y$, so phase reoptimization on either axis only changes the displayed gap from order $s^5$ onward. The terminal repeat chooses the second axis as larger and the split repeat chooses the first.

The replay checks the row-88 factor identity and both finite address histories. It solves the exact length on opposite sides of the switch with nonzero physical phase, balances the actual archived rows, and verifies the loss through order $s^3$ and the axis distinction at order $s^4$.

## First prefix-dependent displacement of the shared-roll switch {#ou-rh-thin-native-primitive-common-roll-prefix-switch}

Let $\sigma_F(x_0)$ be the exact shared-roll, matched-proper-time switch for the full raw panel, and $\sigma_J(x_0)$ the switch for the forward prefix ending at $J\ge22$. Write $s=x_0^2$. The [common finite-span correction](#ou-rh-thin-native-primitive-common-roll-prefix-loss) is the term of order $s$ in both switches. Their first difference has order $s^2$:
$$
\sigma_J(x_0)-\sigma_F(x_0)=d_J x_0^4+O(x_0^6).
$$
In the stated RH orientation, $d_J=0.037828958873\ldots$ for $22\le J\le87$ and $d_J=-0.99285649784\ldots$ for $88\le J\le117$. In the reversed ambient orientation the first coefficient applies to $22\le J\le58$. The switches coincide once the prefix reaches full strength.

### Matched chords at the full-panel switch

Use $T,D$ for terminal and larger-root split. At the full switch, take each branch at its full-panel optimal physical phase $\phi_i=y_i s+O(s^2)$. Let $M_i=a_*y_i^2$ be its angular improvement coefficient from the [sixth-order calculation](#ou-rh-thin-native-primitive-common-roll-sixth). Write $\Delta f=f_D-f_T$ for differences at this switch, $U=\sqrt{t_*(1-4t_*)}$, and $U'=U'(t_*)$.

The two exact matched cheap-chord ratios have a common first correction, so $\Delta t=O(s^2)$ and $\Delta\tau=O(s^4)$. The equality of the full optimized radii implies $\Delta h=O(s^4)$: their balanced radius has derivative $\sqrt2+O(s)$ in the transverse separation $h$, bounded derivative in its corner offset, and the same target axial term $z$. To order $s^3$, the separation difference is
$$
\Delta h=-U's\,\Delta t+\frac{M_D-M_T}{\sqrt2}s^3+O(s^4).
$$
Indeed the phase contributes $a_*y_i^2s^3$ to the leading $\sqrt2 h$ term. The scalar-square gap has derivative $-2UU's^2+O(s^3)$ in the matched chord ratio. Consequently
$$
\Delta\tau=-\sqrt2\,U(M_D-M_T)s^4+O(s^5).
$$

### Prefix comparison at the same tilt

Write $E_F,E_J$ for the full and forward-prefix radii, $m=m_J$ for the signed corner level, and $I_J=1$ only when $m=1/2$. Let $g_0=1/2-U$, $z_0=k/4$, $\tau_0=1/4-U^2$, and
$$
A_{88}=\frac{\sqrt2\,U(z_0+\tau_0/2)}{2g_0}.
$$
For a real-factor plateau, the difference between the two branches' full-minus-prefix losses is $(1-m)\Delta\tau+O(s^5)$. The derivative of the balanced radius in its corner offset is $1+O(s)$, and the two separations differ by $O(s^4)$.

For the intermediate plateau, compare the row-88 even half-gaps at their balanced angles. Through $s^4$ the terms arising from $cL_c z$ and the axial-square term are common to the two branches: the target is the same, $L_c=R_c+O(s^3)$, and $c=\sqrt2+O(s^2)$. The term proportional to $a^2\tau$ also has the same coefficient, since $a/s\to(z_0+\tau_0/2)/g_0$. The remaining dependence on the branch comes from $\tau/2$ and the sign in the common perpendicular component. Choosing the better of the two axes lowers the row-88 radius by $A_{88}|y_i|s^4$ at that order. Thus
$$
\Delta(E_F-E_J)
=(1-m)\Delta\tau+I_J A_{88}(|y_D|-|y_T|)s^4+O(s^5).
$$
It suffices to evaluate this at the full-panel optimal phases. The prefix loss has derivative $O(s^4)$ in the rescaled phase, and the full-panel phase Hessian is of order $s^3$ and positive. Reoptimizing the phase changes the prefix value from this evaluation by $O(s^5)$.

Let $q=\sqrt2\,U'B/L_0'(t_*)>0$ be the fourth-order slope magnitude from the [shared-roll crossover](#ou-rh-thin-native-primitive-common-roll-switch). The derivative of the split-minus-terminal prefix radius in $\sigma$ is $-q s^2+O(s^3)$ near the full switch. At $\sigma_F$ the full difference is zero, so the root displacement is given by
$$
d_J=\frac{(1-m)\sqrt2\,U(M_D-M_T)-I_J A_{88}(|y_D|-|y_T|)}{q}.
$$
Outward arithmetic encloses the first value in $(0.037828958872,0.037828958875)$ and the intermediate value in $(-0.99285649785,-0.99285649783)$. Direct replay solves both exact matched-length equations at the same tilt $\sigma_0+\eta s$, the known approximation to $\sigma_F$, and measures the differences of the archived forward losses. The $O(s^2)$ approximation in tilt affects these coefficient measurements only beyond the order being tested.

## Absolute fourth-order tilt displacement of the full shared-roll switch {#ou-rh-thin-native-primitive-common-roll-full-switch}

Keep the symmetric continuous target, exact reset clock, exact matched proper time, and one shared detector roll. With $s=x_0^2$, the full-panel switch has the expansion
$$
\sigma_F(x_0)=\sigma_0+\eta_1 s+\eta_2 s^2+O(s^3),
\qquad -18708.92536424166<\eta_2<-18708.92536424163 .
$$
Here $\sigma_0=15.05074633486828\ldots$ and $\eta_1=-277.41311099707857\ldots$ are the [preceding terms](#ou-rh-thin-native-primitive-common-roll-sixth). In the first and intermediate incomplete forward plateaus, the [relative displacements](#ou-rh-thin-native-primitive-common-roll-prefix-switch) give absolute $s^2$ coefficients $-18708.88753528277171\ldots$ and $-18709.91822073948512\ldots$.

### Lengths through the seventh order in span

Evaluate both physical mountings at $\sigma=\sigma_0+\eta_1s$ with azimuth $\phi_i=y_i s$, where $y_i$ is the leading optimal phase of branch $i=T,D$. The exact optimizer differs by $O(s^2)$ in phase. The radius has angular Hessian of order $s$ and is stationary at the optimizer, so fixing this leading phase changes the optimized value by $O(s^5)$ and preserves the coefficient of $s^4$.

For a normalized squared chord $w$, the normalized angle square is
$$
\frac{\theta^2}{s}=4w+\frac43 sw^2+\frac{32}{45}s^2w^3+\frac{16}{35}s^3w^4+O(s^4).
$$
Use the sine-interpolation inverse-Gauss length formula of the [fixed-chord calculation](#ou-rh-thin-native-primitive-slack-switch-finite). Expanding its normalized integrand through $s^3$ gives polynomial coefficients of degree at most six in the arc parameter. The coefficient of $s^j$ in the normalized height has degree at most $2j+1$, its derivative degree at most $2j$, and the leading squared integrand is constant and positive. The closed seven-node rule on $0,1/6,\ldots,1$ with weights $(41,216,27,272,27,216,41)/840$ integrates the relevant coefficients exactly.

For the split path, retain the signed transverse projections from the quartic chart. Its normalized chord between the off-plane midpoints is $1-r-2a$, with $a=1-t-d$. The reflected transverse height contribution after the physical rotation is
$$
\sigma s\big(P_{\rm normal}\cos\phi_D-P_{\rm radial}\sin\phi_D\big).
$$
The surviving midpoint contribution is $-\sigma s P_M\sin\phi_D$. The corresponding terminal midpoint uses the same formula with its terminal phase. Only the first two derivatives of $r(s)$ enter the normalized length through $s^3$, since the projected transverse heights carry the factor $s$. Successive coefficients of the simple split quartic determine those derivatives.

Only the first two nonconstant terms of the target length divided by $x_0$ are needed. The outer overlaps are equal, and exact clock gives their square as $(1-2s)/(1-k^2s^3/2)$. The target outer normalized chord is therefore $1/2+s/4+(1/4-k^2/8)s^2+O(s^3)$. With $\chi=\sqrt{1-\sigma^2s^2}$, its two normalized interior heights through $s^2$ are $\chi(1-s/2-5s^2/8)\pm\sigma k s^2/2$. The central arc contributes $k\mu s-ks^2/4+O(s^3)$ to normalized length, where $\mu=1/\sqrt2-1/2$. Apply the arc integration to the two outer chords to obtain the target coefficients.

### Chord displacements and the full radius

Let $F_i(s,t)$ be the normalized length with the above tilt and phase, suppressing those two fixed arguments, and let $L_0(t)$ be its common leading term. Put $\lambda=L_0'(t_*)$. The terminal length equation determines $t_T=t_*+\zeta s+\xi s^2+O(s^3)$. Write $d_j$ for the coefficient of $s^j$ in $F_D(s,t_T)-F_T(s,t_T)$. The unknown cubic coefficient of $t_T$ drops out, because both lengths have the same leading function $L_0(t)$.

The true chord difference has the expansion $t_D-t_T=\delta_2s^2+\delta_3s^3+O(s^4)$, with
$$
\delta_2=-d_2/\lambda,\qquad
\delta_3=-(d_3+\lambda_1\delta_2)/\lambda ,
$$
where $\lambda_1$ is the coefficient of $s$ in $\partial_tF_D(s,t_T)$. For the planar terminal cubic $J_T(t)$ and the leading switch function $\sigma_0(t)=G(t)/B(t)$, one has $\lambda_1=L_0''(t_*)\zeta+J_T'(t_*)+B(t_*)\sigma_0'(t_*)$. This follows by differentiating the aligned split-minus-terminal cubic $G(t)-\sigma B(t)$ at $\sigma_0(t_*)$.

For a surviving native triangle let $p,q,c$ denote its three overlaps, $G_3$ its Gram matrix, and $S=1+p+q+c$. Its spherical triangle transport gives the exact squared Spin-vector length $v^2=\det G_3/(S^2+\det G_3)$. This is the half-angle identity $\tan(\Omega/2)=\sqrt{\det G_3}/S$ for its spherical excess. The normalized weighted transverse radius is $N=\sqrt{v^2(1-v^2)}/s$. For $p=1-2st$, $q=1-2sd$, and $c=1-2s$, compute $\det G_3/s^2$ directly as $16t(1-s)(1-st)-4(1+t-d-2st)^2$.

Write $D_2,D_3$ for the coefficients of $s^2,s^3$ in $N_D-N_T$. The target normalized weighted transverse radius is $C=1/2+s/2+O(s^2)$, and both native radii have the same constant and linear coefficients. Let $K_1$ be the coefficient of $s$ in $CN_T/[2(C-N_T)]$. Expanding the transverse separation gives the cubic coefficient of $(h_D-h_T)/s$ as $-D_3+K_1(y_D^2-y_T^2)$. The preceding switch coefficient cancels the quadratic separation coefficient. Target terms in the difference of scalar-square gaps cancel, and the coefficient of $s^3$ in $(\tau_D-\tau_T)/s$ is $-2UD_2$.

In the full balanced radius $z+\tau+\sqrt{2h^2-(z+\tau)^2}$, the common axial term cancels and the derivatives in $h,z+\tau$ tend to $\sqrt2,1$. The eighth-order coefficient of the split-minus-terminal radius at the truncated switch is therefore
$$
C_8=\sqrt2[-D_3+K_1(y_D^2-y_T^2)]-2UD_2 .
$$
Dividing by the positive fourth-order switch-slope magnitude yields $\eta_2$. The replay encloses each coefficient and directly solves the two exact matched-length equations at a common truncated tilt on two positive spans.

## Separating clock and proper-time residuals at the shared-roll switch {#ou-rh-thin-native-primitive-clock-time-response}

In the thin symmetric target model let $s=x_0^2$. Retain the same endpoints, physical height tilt $\sigma s$, and one shared detector roll. Prescribe a signed logarithmic reset-clock residual $\kappa s^2$ and a signed constant-speed target-length residual $\lambda x_0^3$. Thus a primitive path with overlaps $p_i$ has $\log(\prod_i p_i/(1-2s))=\kappa s^2$, and its inverse-Gauss length minus the target length is $\lambda x_0^3$. Constant-speed proper time is measured in length units.

Let $C_4$ be the quartic coefficient of the optimized full raw radius at the limiting switch tilt $\sigma_0$. Let $\eta$ be the first finite-span shift of the exact terminal/split switch, so its tilt is $\sigma_0+\eta s+O(s^2)$. The changes of these two coefficients are linear in the prescribed residuals:
$$
\begin{pmatrix}\Delta C_4\\[2pt]\Delta\eta\end{pmatrix}
=
\begin{pmatrix}
-0.0049590859157727\ldots&-1.2024796921293178\ldots\\
-2234.788205632184\ldots&-529.0726726883941\ldots
\end{pmatrix}
\begin{pmatrix}\kappa\\[2pt]\lambda\end{pmatrix}.
$$
The determinant is enclosed in $(-2684.66371664328,-2684.66371664326)$. In particular the radius-cancelling choice $\lambda=-0.00412404961866033\ldots\,\kappa$ leaves a switch response of $-2232.60628367814\ldots\,\kappa$.

### Two independent chord coordinates

Write $t,d$ for the normalized cheap and long squared chords. Their leading exact-clock relation is $d_0(t)=1-3t$. With the signed clock residual the exact long overlap is
$$
1-2sd=\frac{(1-2s)e^{\kappa s^2}}{(1-2st)^3}.
$$
At fixed $t$ the first correction to $d$ changes by $-\kappa/2$. Set $H_a=1+t-d$, $H_d=1+d-t$. The two leading heights of the off-plane vertices are $H_a,H_d$, and the equal height increments in the two words are $H_a/2$ for each cheap arc and $H_d/2$ for the long arc, in the units of the leading length function
$$
L(t,d)=2\bigl[3\ell(t,H_a/2)+\ell(d,H_d/2)\bigr],
\qquad
\ell(w,v)=\sqrt{\mu^2w+(m^2-\mu^2)v^2}.
$$
Here $m=1/\sqrt2$, $\mu=m-1/2$, with the arc quantities of the [fourth-order primitive comparison](#ou-rh-thin-native-primitive-finite-span). Put $L_*'=d[L(t,d_0(t))]/dt$ at $t=t_*$. If $\zeta$ is the first matched cheap-chord correction in either branch at the limiting switch, the length equation gives
$$
\Delta\zeta=\frac{\lambda+\kappa L_d/2}{L_*'},
$$
where the partial $L_d$ is evaluated at $(t_*,d_0(t_*))$.

The leading native transverse magnitude with independent chords is $U(t,d)=\sqrt{t-H_a^2/4}$. The first quartic coefficient changes by $-\sqrt2$ times the change of its first normalized radius correction. Writing $U_*'=d[U(t,d_0(t))]/dt$, this gives
$$
\Delta C_4=-\sqrt2\left(U_*'\Delta\zeta-\frac{\kappa}{2}U_d\right).
$$
The axial and scalar-square offsets have the same quartic terms throughout this residual scaling. Both competing branches give the same quartic value at the limiting tilt. The leading longer-word exclusions depend on the unchanged leading clock and length equations. The [strict cubic two-letter length deficit](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-spin-gap) persists near zero residual.

### Switching response and local separation

For independent leading chords, write $a=1-t-d$, $b=d-t$, and let $r$ be the larger quartic root as before. The shared-roll split advantage in the direction perpendicular to the surviving midpoint is determined by
$$
\rho^2=4t-H_a^2,\qquad
N^2=\rho^2-\frac{(2(r+a)-H_aH_d)^2}{\rho^2},\qquad B=2S_a N .
$$
Here $S_a,S_d$ are the arc length derivatives with respect to longitudinal gain, and $F_a,F_d$ their height-curvature coefficients. Comparing the first and last cheap traversal positions and the two long-arc positions gives the planar cubic gap
$$
G=2a(S_a-S_d)-2H_dF_a+2H_aF_d .
$$
The height-increment corrections differ by $2a$ for a cheap traversal and $-2a$ for the long traversal. The corresponding mean squared-height differences are $-2H_d$ and $2H_a$, giving the displayed formula.

The normalized cubic gap at a common $t,d$ is $G-\sigma B$. Define $\Sigma(t,d)=G/B$, write $\Sigma_*'=d[\Sigma(t,d_0(t))]/dt$, and evaluate $\Sigma_d$ at the limiting chords. The residual change of the first tilt displacement is
$$
\Delta\eta=\Sigma_*'\Delta\zeta-\frac{\kappa}{2}\Sigma_d .
$$
Indeed moving the matched chord and the independent long chord changes the zero of the cubic gap by those two derivatives. The leading physical optima in the two branches and their sixth-order angular gains depend only on the limiting chords and limiting tilt, so their contribution to $\eta$ is common for every prescribed residual. The nonzero shared-roll switch slope ensures a local exact switch for each fixed residual pair.

Outward series in the independent long chord differentiate the simple split root and the length and mounting forms. They certify the displayed response matrix. Writing its entries as $R_\kappa,R_\lambda,S_\kappa,S_\lambda$ in row order, the combination $\Delta\eta-(S_\lambda/R_\lambda)\Delta C_4$ is a direct clock readout with coefficient $S_\kappa-S_\lambda R_\kappa/R_\lambda=-2232.60628367814\ldots$. For sufficiently small positive $s$, the two measured outputs are the radius change at $\sigma_0$ divided by $s^2$ and the switch tilt change divided by $s$. Their derivatives extend to the certified response matrix at $s=0$. The finite-span raw optimum at $\sigma_0$ remains on the split branch in a neighborhood of the zero residual, because the unperturbed first displacement is strictly negative. The analytic local inverse therefore determines both residuals from the two measured outputs there. The direct replay prescribes clock and proper-time residuals independently, solves both exact length equations, and checks a pure proper-time residual and a radius-cancelling combined residual at two spans.

For fixed small tolerance bounds $|\kappa|\le K$ and $|\lambda|\le\Lambda$ near the switch, the optimized radius is attained at $\kappa=K,\lambda=\Lambda$ for sufficiently short spans. Both branch radius derivatives have the same strictly negative leading coefficients $R_\kappa,R_\lambda$, uniformly over the tolerance rectangle. The minimum of the branch values therefore decreases in each residual. The tolerance-constrained switch is the prescribed-residual switch at this corner.
