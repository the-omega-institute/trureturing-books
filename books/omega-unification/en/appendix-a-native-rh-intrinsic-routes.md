# Intrinsic native routes at a thin middle leg

## Reconstructing and comparing the spatial legs

### Intrinsic minimizing legs at the thin middle-axis stations {#ou-rh-waist-one-join-intrinsic-leg}

Fix the thin middle-axis native stations, their signs and the endpoint reset clock. Compare each prescribed inverse-Gauss minor normal arc with the intrinsic minimizing leg joining the same body endpoints. Use the intrinsic minimizer of the common return edge when comparing the two new holonomies. Set $\lambda=1/\sqrt2$, $\mu=\lambda-1/2$ and $\kappa=1-\mu/\lambda=1/\sqrt2$. The two outer normal angles are $\alpha$, and the middle angle is $\beta\asymp\alpha^3$. The reset clock, a sum of endpoint negative log overlaps, remains exactly equal for the one-join and double-join itineraries under this replacement. The second join of the double itinerary acquires angle
$$
\frac{\pi}{2}+\left(\frac1{4\mu}+o(1)\right)\alpha\beta .
$$
The first join stays right, since its two legs are the waist arc and a meridian.

For a fine one-join split with the signed Spin choice matching the double itinerary at leading order, write $\Delta U_{\mathrm N}$ for the original weighted Spin gap and $\Delta U_{\mathrm B}$ for the gap after the intrinsic replacement. In the oriented waist basis $(E_1,E_2,E_3)$ with height axis $E_2$,
$$
\Delta U_{\mathrm B}-\Delta U_{\mathrm N}
=-\frac{\kappa}{48}\alpha^3\beta
\begin{cases}
E_1,&\text{angular leg first},\\
E_3,&\text{height-carrying leg first}
\end{cases}
+o(\alpha^3\beta).
$$
In particular the axial difference along the true normal departure axis decreases by $(1/96+o(1))\alpha^3\beta$. The lengths of the traveling legs, excluding the return, decrease by the following amounts in units of $\alpha^3\beta^2$, up to $o(1)$ in each coefficient:
$$
\begin{array}{c|c}
\text{double itinerary} &1/(96\mu)\\
\text{angular-first one join} &1/(360\mu)\\
\text{height-carrying-first one join} &(1/96+1/360)/\mu .
\end{array}
$$
Thus the traveling length gap of the double itinerary over the height-carrying-first one increases by $(1/(360\mu)+o(1))\alpha^3\beta^2$. On the native schedule this additional term is $(1/(2880\mu)+o(1))\alpha^9$.

Use normal latitude $w$ with signed normal height $\sin w$ and angular great-circle coordinate $\varphi$. The induced body metric in that section is $\lambda^2dw^2+F(w)^2d\varphi^2$, with $F(w)=\lambda\cos w-1/2$. The normal-sphere metric is $dw^2+\cos^2w\,d\varphi^2$. For a short leg of positive angular span $a$ the intrinsic minimizer lies in the angular great-circle section. Reflection fixing that section is an isometry, so local uniqueness of minimizing geodesics gives the assertion. Conservation of angular momentum makes its angular coordinate monotone. In a general metric of the displayed form its graph satisfies
$$
w''=FF'/\lambda^2+2(F'/F)(w')^2 .
$$
For the normal sphere use $F=\cos w,\lambda=1$. Let $w_{\mathrm B},w_{\mathrm N}$ be the two graphs with the same endpoint latitudes $w_0,w_1$, and $w_L$ their linear interpolant. For $a\asymp\alpha$ and $w_i=O(\beta)$ the two graphs obey $w=O(\beta)$, $w'=O(\beta/a)$, and $w-w_L=O(a^2\beta)$. One way to obtain the bounds is to invert the second derivative with zero Dirichlet data on the difference from $w_L$. Its solution operator has bounds $O(a^2)$ and $O(a)$ for function and derivative, respectively. On a fixed ball in the norm $\|w\|_\infty+a\|w'\|_\infty$, with radius a sufficiently large multiple of $\beta$, the graph right side is $O(\beta)$ and has Lipschitz bound $O(1+\beta^2/a^2)$ in that norm. The map is a contraction at short span. Its geodesic lies in the convex normal neighborhood of the endpoints.

The linear latitude coefficients of the two graph equations are $-\mu/\lambda$ and $-1$. With the above bounds their difference satisfies $(w_{\mathrm B}-w_{\mathrm N})''=\kappa w_L+o(\beta)$ uniformly, with zero endpoint values. In particular,
$$
(w_{\mathrm B}-w_{\mathrm N})'(0)
=-\frac{\kappa a}{6}(2w_0+w_1)+o(a\beta),\qquad
\int_0^a(w_{\mathrm B}-w_{\mathrm N})\,d\varphi
=-\frac{\kappa a^3}{24}(w_0+w_1)+o(a^3\beta).
$$
Along a section both normal paths have one fixed perpendicular tangent direction. Their meridian and azimuth tangent fields are the shared ambient unit tangent frames, whose transport angle is $\int\sin w\,d\varphi$. This follows by taking the tangent component of their ambient derivatives. The exact leg rotation difference thus has the second displayed coefficient about the section's oriented normal axis. For the last double leg, $a\sim\alpha$ and $w_0,w_1\sim\beta$. This outgoing inverse-Gauss arc starts with latitude slope zero. The intrinsic outgoing slope is $-(\kappa/2+o(1))\alpha\beta$. Its inner product with the incoming unit meridian is this slope multiplied to leading order by $\lambda/\mu$, giving the stated obtuse angle. For an angular-first fine one-join route the join on the waist stays right because the angular directions are orthogonal there and the first leg stays on the waist.

For the weighted Spin gap, the leading angular displacements of the two outer arcs are $\alpha E_1$ and $\alpha E_3$. Fine one-join splits matching the signed return have waypoint angular displacement $\alpha E_1+o(\alpha)$ from the start. This follows by reconstructing the waypoint from its signed triangle vector, whose $m$ coordinate is asymptotic to $-K/4$ and whose $u$ coordinate is $O(d)$, with $K=-\log c$. Its waypoint latitude is zero in the angular-first order and $\beta+o(\beta)$ in the other order. A long leg in direction $E$ has rotation-vector correction $-\kappa a^3(w_0+w_1)(E_2\times E)/24+o(a^3\beta)$. The common return cancels to leading order. Ordered products conjugate the leg corrections by rotations $I+O(\alpha)$, and the weighted Spin coordinates take one half of the leading rotation-vector correction. In the angular-first order only the differing latitude sum of the second long leg contributes to the gap. In the height-carrying-first order it is only the first long leg. This gives the two displayed vectors.

For the length loss, the first variation at the body geodesic vanishes at fixed endpoints. The second derivative of the angular-graph length integrand in $w'$ tends to $\lambda^2/\mu$. The terms containing the latitude difference are lower order because the difference is $O(a^2\beta)$ and its derivative is $O(a\beta)$. Consequently
$$
L_{\mathrm N}-L_{\mathrm B}
=\frac{\lambda^2}{2\mu}\int_0^a
   \big((w_{\mathrm B}-w_{\mathrm N})'\big)^2\,d\varphi+o(a^3\beta^2)
=\frac{a^3}{8\mu}\left(\frac{w_0w_1}{12}
                  +\frac{(w_1-w_0)^2}{45}\right)+o(a^3\beta^2).
$$
The second equality integrates the derivative of the Dirichlet solution with forcing $\kappa w_L$. The waist and meridian legs have no loss. A long leg between latitudes asymptotic to $\beta$ contributes $1/(96\mu)$, and one between zero and $\beta+o(\beta)$ contributes $1/(360\mu)$ in the specified units. The native middle relation is $\beta\sim\alpha^3/(2\sqrt2)$. The replay shoots the two graph equations at the actual native stations, integrates body length and connection angle, and checks the return products for the two retained-station shortcuts.

### Repair of the second intrinsic join at fixed endpoint clock {#ou-rh-waist-one-join-intrinsic-repair}

On the thin middle-axis native schedule fix the signed endpoints $A,D$ and the first interior station $P$. Let $Q$ be the native second station. Prescribe the shortest intrinsic legs and preserve their total endpoint reset clock. There is a continuous repair moving only $Q$ that makes both joins exactly right. The entire four-point normal Gram matrix still has the contiguous product form. In the angular great-circle section from $P$ to $D$, write normal latitude and signed azimuth as $(w,t)$ and take $P=(0,0)$, $Q=(\beta,0)$. The repaired station satisfies
$$
w-\beta=-(A_0+o(1))\alpha^2\beta,\qquad
t=-(A_0+o(1))\alpha\beta^2,\qquad
A_0=\frac{\lambda}{2(\lambda+\mu)} .
$$
The original reset amounts on the middle and last leg change by $-(A_0+o(1))\alpha^2\beta^2$ and its exact negative, respectively. Within the fixed signed orbit of the $64$ native gates, no nondegenerate single-station replacement achieves this repair.

Relative to the intrinsic itinerary at the unmodified stations, the repaired traveling length changes by
$$
-(\lambda A_0+o(1))\alpha^2\beta .
$$
In the registered waist frame the change of weighted Spin return from this station move is
$$
-\frac{A_0}{4}\alpha^3\beta E_1+o(\alpha^3\beta),
$$
including the common closing leg. Its signed axial projection on the true normal departure axis therefore changes by $-(A_0/(4\sqrt2)+o(1))\alpha^3\beta$. Together with intrinsic replacement of the original legs, this changes the double-minus-single axial gap from the prescribed inverse-Gauss comparison by $-(1/96+A_0/(4\sqrt2)+o(1))\alpha^3\beta$ when the selected single-join waypoint is held fixed.

Put $F(w)=\lambda\cos w-1/2$, where $\lambda=1/\sqrt2$, $\mu=F(0)$ and $\kappa=1-\mu/\lambda$. The normal latitude and azimuth of $D$ in the section based at $P$ are $W=\arcsin(\sin\beta\cos\alpha)$ and $\Phi=\operatorname{atan2}(\sin\alpha,\cos\alpha\cos\beta)$. Any sufficiently close waypoint in this section gives a first intrinsic right join, since the fixed waist leg arriving at $P$ is perpendicular to the section. This perpendicularity follows from the angular great-circle directions, and the section is totally geodesic. In particular the first normal join is right too. The product-clock equation at the moved station is
$$
\cos w\cos t\,
\big[\sin w\sin W+\cos w\cos W\cos(\Phi-t)\big]
=\cos\alpha\cos\beta .
$$
It fixes the product of the two last overlaps. Combined with the first normal right join, it also gives every contiguous subpath product of the four normals.

Write $w=\beta+\xi\alpha^2\beta$ and $t=\zeta\alpha\beta^2$ with bounded scaled variables. The clock residual, divided by $\alpha^2\beta^2$, converges in $C^1$ to $\zeta-\xi$. Indeed at $(\beta,0)$ the derivative of the product with respect to $w$ is asymptotic to $-\beta$, since the second overlap has zero latitude derivative. The derivative with respect to $t$ is asymptotic to $\alpha$. Taylor expansion on the bounded scaled variables gives the stated limit and its derivatives.

At the moved station the incoming unit tangent has angular component $(\mu/\lambda+o(1))t/\beta$ and positive meridian component tending to one. For this nearly meridional short leg, the conserved angular momentum $p$ is determined by
$$
t=\int_0^w\frac{\lambda p}{F(v)\sqrt{F(v)^2-p^2}}\,dv.
$$
Its upgoing branch has $p=O(t/\beta)$ and endpoint angular component $p/F(w)$. The integral gives the stated expansion with its derivatives on the scaled variables. For the outgoing leg, the graph equation and the Dirichlet estimate for a long leg give the initial latitude slope
$$
\frac{W-w}{\Phi-t}+\frac{\mu}{\lambda}\frac{\Phi-t}{6}(2w+W)
+o(\alpha\beta)
=-(\xi+\kappa/2)\alpha\beta+o(\alpha\beta).
$$
The expansion holds in $C^1$ in the scaled variables. The Dirichlet solution can be differentiated there because its defining map on the fixed rescaled interval is a smooth contraction, and the differentiated remainder is bounded by the same vanishing coefficient. The outgoing unit meridian component is its slope multiplied to leading order by $\lambda/\mu$. Thus the inner product of the two forward unit tangents at the second join, divided by $\alpha\beta$, converges in $C^1$ to
$$
\frac\mu\lambda\zeta-\frac\lambda\mu(\xi+\kappa/2).
$$
The two limiting linear equations have an invertible Jacobian and their common root is $\xi=\zeta=-A_0$. It follows that for every sufficiently short span the two exact residuals have a unique common root in a fixed small scaled neighborhood of this point. This supplies the continuous waypoint and exact angle.

For the native-orbit obstruction, any candidate in that signed orbit with the same total clock and a first intrinsic right join has short legs, since their positive reset amounts each stay below the total. The first intrinsic right join at the fixed waist station forces the angular departure of the next leg to be perpendicular to the waist arrival. Its short normal arc then also satisfies the first normal right condition. The clock equality implies that the candidate second station, used alone between $A$ and $D$, has the required positive one-join product clock. The native one-join classification on this thin branch leaves just the two original interior stations. Choosing $P$ collapses the middle leg. Choosing $Q$ retains the intrinsic obtuse defect. This proves the fixed-orbit obstruction. [Native one-join comparators in the same signed orbit](appendix-a-native-rh-spectral-realization.md)

The middle-leg reset change is $\tan\beta\,(w-\beta)+o(\alpha^2\beta^2)$, since the azimuth term is $O(t^2)$. The last reset change is its negative by the product equation. The near-meridian length changes by $\lambda(w-\beta)+o(\alpha^2\beta)$, using the same conserved momentum. The outgoing long leg changes by $O(|t|+\alpha\beta|w-\beta|)$ by first variation at its starting point, which is $o(\alpha^2\beta)$. The first leg and the closing leg share their endpoints with the original itinerary.

For the return phase inside the section, the repaired near-meridian leg contributes $O(\beta|t|)=o(\alpha^3\beta)$ to $\int\sin w\,d\varphi$. In normalized azimuth on the long leg, the derivative of the graph correction to linear interpolation with respect to the initial latitude is $O(\alpha^2)$, by the differentiated Dirichlet equation. Its derivative with respect to angular span is $O(\alpha\beta)$. Thus the new graph minus the old has leading interpolation from $w-\beta$ to zero. Moving its angular start by $t$ contributes only lower order. Consequently the phase change is $(\alpha/2)(w-\beta)+o(\alpha^3\beta)$. Its axis, transported to the starting frame, tends to $E_2\times E_3=E_1$. The weighted Spin vector multiplies the leading rotation angle by $1/2$, giving the claimed repair shift. The scripted replay solves the clock and intrinsic-cosine equations by independent quadrature and shooting and checks the displacement, length and phase coefficients.

### Same-clock intrinsic one-join comparators {#ou-rh-waist-one-join-intrinsic-comparator}

Fix the thin middle-axis endpoints and the native direct reset clock. Among all continuous one-join routes made of shortest intrinsic body legs, require a right join and positive acute reset factors with product $c$. The greatest traveling length is
$$
L_{\mathrm S,\max}=2\mu\alpha+O(\beta^2/\alpha).
$$
The repaired intrinsic double-right route from the preceding section has length $L_{\mathrm D}=2\mu\alpha+(\lambda+o(1))\beta$. Therefore $L_{\mathrm D}-L_{\mathrm S,\max}\sim\lambda\beta>0$. At constant body speed for each route and a common arrival time $\mathcal T$, the least proper-time excess of the one-join route over the double route is $(2\mu\lambda/\mathcal T+o(1))\alpha\beta$.

Here are the two intrinsic one-join families at near-balanced clock splits. Let $x,y$ be the adjacent normal overlaps with $xy=c$ and let $W=\arcsin H$ be the terminal normal latitude. At a fixed split with both angles asymptotic to $\alpha$, the first family has waypoint latitude zero. The second is obtained by moving the waypoint from the prescribed inverse-Gauss right join of latitude $w_{\mathrm N}=\arcsin(H/y)$ to latitude
$$
w_{\mathrm B}=w_{\mathrm N}-(A_0+o(1))\alpha^2\beta,\qquad
A_0=\frac{\lambda}{2(\lambda+\mu)} .
$$
Both solutions retain the two signs allowed by the normal waypoint circle. In the fine split regime, for the waypoint sign whose leading Spin matches the double route, let $\Delta U_{\mathrm N}$ be the difference of the prescribed returns at the original stations. Let $\Delta U_{\mathrm B}$ be the difference after restoring both intrinsic right joins of the double route and the intrinsic right join of the single route. Then
$$
\Delta U_{\mathrm B}-\Delta U_{\mathrm N}
=-\left(\frac{\kappa}{48}+\frac{A_0}{4}\right)\alpha^3\beta
\begin{cases}
E_1,&\text{waist waypoint},\\
E_3,&\text{shifted nonwaist waypoint}
\end{cases}
+o(\alpha^3\beta),\qquad \kappa=1-\mu/\lambda .
$$
In both cases the axial component along the true departure chord changes by $-(1/96+A_0/(4\sqrt2)+o(1))\alpha^3\beta$.

For the length bound, write $\theta_1,\theta_2$ for the two normal arc angles. The clock gives $\cos\theta_1\cos\theta_2=c=\cos^2\alpha\cos\beta$, so both are $O(\alpha)$ and every waypoint lies in an $O(\alpha)$ neighborhood of the waist start. Use angular normal coordinates centered at the start and normal latitude $w$. The round and body metrics at that center are respectively the identity and $\operatorname{diag}(\lambda^2,\mu^2,\mu^2)$. Both have vanishing first derivatives there. In the $O(\alpha)$ ball, the coordinate velocity of a geodesic over its unit affine parameter differs from its chord displacement by $O(\alpha\theta_i^2)$ at either endpoint. This follows by integrating the geodesic equation with Christoffel symbols $O(\alpha)$ and coordinate speed $O(\theta_i)$. The estimate is uniform when one angle is small. Metric differences from their respective waist-center matrices are $O(\alpha^2)$.

Consequently normal rightness from $xy=c$ and intrinsic rightness together give $|w(W-w)|\le C\alpha^2\theta_1\theta_2$ at the common waypoint. This follows by subtracting $\mu^2$ times the round chord inner product from the body chord inner product and using $\lambda^2-\mu^2>0$. Since $W=O(\beta)$, this gives $w=O(\alpha^2+\beta)=o(\alpha)$. The sum of body lengths is now $\mu(\theta_1+\theta_2)+o(\alpha)$ by the same differentiated-metric estimate, or by the triangle inequality applied to the latitude and angular chord components. The maximum leading normal angle sum is $2\alpha$, attained asymptotically only when $\theta_1/\alpha,\theta_2/\alpha\to1$. Indeed the normalized squared angles have sum tending to two, and their sum is then maximized uniquely at equal lengths. A balanced waist waypoint exists on the normal waypoint circle and gives an intrinsic right join. Thus every length-maximizing sequence has both angles asymptotic to $\alpha$, and both angular spans are asymptotic to $\alpha$ as well.

In this range the angular directions of each intrinsic edge and its corresponding normal arc at the waypoint agree. Let $s_1,s_2$ be the forward latitude slopes of the normal graphs and $t_1,t_2$ the intrinsic slopes. If the angular inner product at the joint is $\cos\chi$, exact normal rightness gives $\cos\chi=-s_1s_2/\cos^2w$. Intrinsic rightness gives $\cos\chi=-\lambda^2t_1t_2/F(w)^2$ with $F(w)=\lambda\cos w-1/2$. The waist case $w=0$ satisfies both equalities because the first leg remains in the waist. For $w\ne0$, the graph equations with equal angular endpoint spans give $t_1/s_1=1+O(\alpha^2)$ and $t_2-s_2=O(\alpha(|w|+|W|))$. The first bound is uniform near zero height because the incoming slopes are odd in $w$, with leading term $w/a_1$. The nonwaist angle equation becomes $t_2=M s_2$ with
$$
M=\frac{F(w)^2}{\lambda^2\cos^2w}\frac{s_1}{t_1}\longrightarrow\frac{\mu^2}{\lambda^2}<1 .
$$
It follows that $s_2=O(\alpha(|w|+|W|))$. The outgoing graph slope is $(W-w)/a_2+O(\alpha(|w|+|W|))$, yielding $|W-w|\le C\alpha^2(|w|+|W|)$. Thus $w=O(\beta)$ in both families. In this near-balanced range each body length is $\mu\theta_i+O(\beta^2/\alpha)$ by the graph estimate and the body length integrand. Concavity of $\arccos(e^{-t})$ near zero log clock gives $\theta_1+\theta_2\le2\arccos\sqrt c=2\alpha+O(\beta^2/\alpha)$. The balanced waist route attains the same estimate from below. The length formula of the repaired double route follows from the two outer lengths and its meridian leg, with station-repair change $O(\alpha^2\beta)$. Rationalizing the proper-time difference at common arrival gives the proper-time coefficient.

For the nonwaist root at each near-balanced split, the two angular spans are determined by the latitude and fixed reset factors:
$$
\cos a_1=x/\cos w,\qquad
\cos a_2=(y-\sin w\sin W)/(\cos w\cos W).
$$
At $w_{\mathrm N}$ the outgoing normal slope vanishes. In the $O(\alpha^2\beta)$ neighborhood the derivative of $s_2$ with respect to $w$ is $-(1+o(1))/\alpha$, by the normal endpoint slope formula. The Dirichlet slope comparison gives
$$
t_2-s_2=-\frac{\kappa}{6}a_2(2w+W)+o(\alpha\beta)
        =-(\kappa/2+o(1))\alpha\beta .
$$
The differentiated graph estimates give derivative $O(\alpha)$ for the correction in this neighborhood. Thus $t_2-Ms_2$ has derivative $-(1-\mu^2/\lambda^2+o(1))/\alpha$, and its unique root has $w-w_{\mathrm N}\sim-A_0\alpha^2\beta$, with $A_0=\kappa/[2(1-\mu^2/\lambda^2)]$. The waypoint-height inequalities are strict at these small latitudes and both reflected choices exist. The preceding estimate $|W-w|=O(\alpha^2\beta)$ puts every nonwaist solution near this root.

Finally, in the matching sign and fine split regime, the incoming and outgoing angular directions tend to $E_1,E_3$ and their spans are asymptotic to $\alpha$. At fixed $x,y$, reconstructing the waypoint from its latitude and normal chord projections shows that the latitude change also moves the angular point by $O((\beta/\alpha)|w_{\mathrm B}-w_{\mathrm N}|)=o(\alpha^3\beta)$. Intrinsic edge transport is smooth in its endpoints in the convex normal neighborhood, with uniformly bounded first derivative. This angular move contributes only $o(\alpha^3\beta)$ to the return. For the latitude change at fixed angular point, the old and new legs lie in the same sections. The meridian connector between their waypoints has zero section connection angle, so its two transports cancel in the return comparison. The variation of $\int\sin w\,d\varphi$ on each long leg is $(\alpha/2)(w_{\mathrm B}-w_{\mathrm N})+o(\alpha^3\beta)$ by the differentiated Dirichlet graph estimate. The section orientations are $E_2\times E_1=-E_3$ and $E_2\times E_3=E_1$. Consequently the weighted Spin change of the nonwaist single return is $(A_0/4)\alpha^3\beta(E_3-E_1)+o(\alpha^3\beta)$, with zero axial leading component. Combining the inverse-Gauss-to-intrinsic changes and the repaired double waypoint shift gives the displayed gap. The replay solves both one-join branches at the balanced split and checks the oriented return by ambient rotation matrices.

### Sharp intrinsic return gap at equal proper time {#ou-rh-waist-one-join-intrinsic-distance}

Fix the thin middle-axis endpoints and native reset clock. Compare the repaired double-right itinerary of shortest body legs with every same-clock, intrinsic right one-join itinerary in the common oriented departure frame. Close both with the common intrinsic return leg. Let $\epsilon=\beta/\alpha$ and let $\Theta_{\min}$ be the least relative principal rotation angle. Then
$$
\Theta_{\min}=\frac{\alpha\beta}{2}
\left(1-\frac38\epsilon^{2/3}+o(\epsilon^{2/3})\right).
$$
For any asymptotically minimizing family at the correction scale, the fraction of the log clock on the leg corresponding to the angular leg of the prescribed route is $1/2-\delta$ with
$$
\delta=\left(\frac12+o(1)\right)\epsilon^{2/3}.
$$
The same infimum holds with exact common proper time when a variable speed and a rest at the intermediate station are allowed in the ultrastatic model.

For localization, fix a smooth frame of the normal connection on the waist chart, with connection coefficients vanishing at the start. Each intrinsic geodesic and each minor normal arc remains within $O(\alpha)$ of the start. With unit affine parameter on an edge of normal angle $\theta=O(\alpha)$, their coordinate curves and velocities differ by $O(\alpha\theta^2)$, by the Christoffel estimate and the common endpoint chord. The local connection is $O(\alpha)$ with bounded derivative. Comparing its evaluations on the two velocities gives a generator difference of $O(\alpha\theta^3+\alpha^2\theta^2)$, hence an $O(\alpha^4)$ difference of edge transport. The normal connection computes the induced connection along each spatial path in the shared ambient tangent spaces. The same estimate therefore applies even when a clock split approaches a zero-length leg.

The repaired double return has leading vector $-\alpha^2E_2/4$ in the $U=w\mathbf v$ coordinates. A balanced intrinsic waist one-join route has gap $O(\alpha\beta)$, so any near-minimizer must have the same leading return. In the normal right triangle, the exact projective radius squared is $(1-x)(1-y)/[(1+x)(1+y)]$ for clock factors $xy=c$. At scale $\alpha^2$, its radius has a unique maximum at the balanced leading split. Attaining the double return's leading norm therefore requires both long angles to be asymptotic to $\alpha$ and the waypoint to have the matching signed reflection. The intrinsic comparator classification now applies. Its waypoint heights are $O(\beta)$, and for a given near-balanced split it pairs each intrinsic branch with its prescribed inverse-Gauss branch. The nonwaist latitude correction is $O(\alpha^2\beta)$ uniformly in this regime.

The two long-leg connection integrals differ by $O(\alpha^3\beta)$ under intrinsic replacement, by the Dirichlet graph estimate at these heights. The nonwaist movement also changes each section angle by $O(\alpha^3\beta)$. Its angular waypoint displacement is $O((\beta/\alpha)\alpha^2\beta)$, which is smaller at this scale. The double repair from the original native stations has the same $O(\alpha^3\beta)$ return change. Hence the signed weighted gap differs from the paired prescribed gap by $O(\alpha^3\beta)=o(d\epsilon^{2/3})$ uniformly along near-balanced matching comparisons, where $d\sim\alpha\beta/(4\sqrt2)$ is the prescribed axial gap.

Use the transverse split expansion of the prescribed locus. With $\delta=k\epsilon^{2/3}$ its squared transverse gap divided by $d^2$ is
$$
1+\epsilon^{2/3}(-4k+8k^4)+o(\epsilon^{2/3})
$$
uniformly for bounded $k$. The negative improvement of the angular coordinate is at most order $|\delta|+\alpha^2$, while the radial square loss is bounded below by a constant times $\delta^4/\epsilon^2$ when $|\delta|\gg\epsilon^{2/3}$. These estimates and the uniform intrinsic error again localize a minimizing split to bounded $k$. The quartic has unique minimum $-3/2$ at $k=1/2$. The prescribed axial gap is independent of the split. Including its square and transferring to the intrinsic returns gives the least squared $U$ difference
$$
d^2\left(2-\tfrac32\epsilon^{2/3}+o(\epsilon^{2/3})\right).
$$
For the near-identity lifts the relative angle is twice the norm of the $U$ difference, with relative error $O(\alpha^4)$ by differentiating the positive scalar lift chart. The native axial formula gives $2\sqrt2\,d=(\alpha\beta/2)(1+O(\alpha^2+\epsilon^2))$. Both errors have lower order than $\epsilon^{2/3}$, proving the angle formula.

For the proper-time matching, let $L_{\mathrm D},L_{\mathrm S}$ be the traveling lengths at a minimizing split, and let $\mathcal T>L_{\mathrm D}$ be fixed. The length loss of its near-balanced split is $O(\alpha\delta^2)=o(\beta)$, so $L_{\mathrm D}\sim 2\mu\alpha$ and $L_{\mathrm D}-L_{\mathrm S}\sim\lambda\beta$. Move the double itinerary at constant speed $L_{\mathrm D}/\mathcal T$. Its proper-time deficit from the elapsed time is
$$
B=\mathcal T-\sqrt{\mathcal T^2-L_{\mathrm D}^2}.
$$
On the single itinerary travel at constant spatial speed for a total duration
$$
t_{\rm move}=\frac{L_{\mathrm S}^2+B^2}{2B}
$$
and spend the remaining $\mathcal T-t_{\rm move}$ at the intermediate station. For sufficiently short spans $B<L_{\mathrm S}<L_{\mathrm D}$, which implies $L_{\mathrm S}<t_{\rm move}<\mathcal T$. The resulting proper time is precisely $\mathcal T-B$, by the identity $t_{\rm move}-\sqrt{t_{\rm move}^2-L_{\mathrm S}^2}=B$. The waiting duration satisfies
$$
\mathcal T-t_{\rm move}
=\frac{L_{\mathrm D}^2-L_{\mathrm S}^2}{2B}
\sim\frac{\lambda}{\mu}\mathcal T\,\epsilon .
$$
The reset factors depend only on the stations. The spatial parallel transport is invariant under this change of traversal and is the identity during rest. The schedule therefore realizes the sharp angle at equal proper time. The replay computes the repaired intrinsic loop, checks the quartic correction at three splits, and evaluates the exact proper-time schedule.

### Prime readouts of the intrinsic returns at equal proper time {#ou-rh-waist-one-join-intrinsic-panel}

Use the repaired thin middle-axis double-right itinerary and the continuous intrinsic right one-join competitors with the same endpoints and reset clock. Register the completed closed spatial returns in one oriented frame whose third axis $n$ is the departure chord. Allow a free common roll about $n$. For the first $N$ positive zero addresses, write $R_N^{\rm odd}$ and $R_N^{\rm raw}$ for the infimal per-reading error at which a common report becomes possible, using inversion-odd traces or both raw traces, respectively. Use RH as input to the prime phase rule. Set $\epsilon=\beta/\alpha$, let $d\sim\alpha\beta/(4\sqrt2)$ be the exact axial gap of the prescribed normal-arc comparison, and put $C=1/96+A_0/(4\sqrt2)$ with $A_0=\lambda/[2(\lambda+\mu)]$.

For either panel the radii have the following asymptotics along $\beta\asymp\alpha^3$.

| Prefix $N$ | Collision radius |
| --- | --- |
| $1$ | $0$ exactly |
| $2$–$4$ | $d/\sqrt2+o(d)$ |
| $5$–$6$ | $4d/5+o(d)$ |
| $7$–$17$ | $d+o(d)$ |
| $18$ | $6d/5+o(d)$ |
| $19$–$141$ | $2d-\tfrac34d\epsilon^{2/3}+o(d\epsilon^{2/3})$ |
| $N\ge142$ | $2d-(2C+o(1))\alpha^3\beta$ |

The full two-beat gate family has the same last expansion, uniformly over prefixes containing address $142$. The first prefix that reaches the full radius at leading order is $19$. For small $\alpha$, every prefix before $142$ has radius strictly less than the full panel.

For the time constraint, fix a common outward arrival $\mathcal T>0$ independent of $\alpha$. Let $L_{\mathrm D}$ and $L_{\mathrm S}$ be the intrinsic traveling lengths. The comparator length bound gives $L_{\mathrm S}<L_{\mathrm D}$ uniformly for small $\alpha$. Also $L_{\mathrm S}$ is bounded below by the endpoint distance of order $\alpha$. With $B=\mathcal T-\sqrt{\mathcal T^2-L_{\mathrm D}^2}=O(\alpha^2)$, this gives $B<L_{\mathrm S}<L_{\mathrm D}<\mathcal T$. The single route travels in $(L_{\mathrm S}^2+B^2)/(2B)$ at constant subluminal speed and waits at its join for the remaining time. The double route travels at constant speed over all of $\mathcal T$. These schedules give equal proper time exactly. Transport during the wait is the identity, so all comparisons below concern the completed spatial returns registered at the common arrival.

Write $V=(X,Y,z)=U_{\mathrm D}-U_{\mathrm S}$ in the rolled frame and $G=\sqrt{X^2+Y^2}$. At a gate with normalized odd row $r$, the half-gap in the odd trace is $|r\cdot V|$. The larger of the two raw half-gaps is $|r\cdot V|+|\Delta E|/2$, where $E$ is the even part of the trace. Coordinatewise midpoints attain the resulting error radius for each pair of routes. Both returns have $U=O(\alpha^2)$, and $E$ is a smooth even function of $U$ on the lift chart around the identity. Thus $|\Delta E|=O(\alpha^2\|V\|)$ uniformly over all native gates. Every row has coefficients of magnitude at most one except the doubled coordinate rows. Each doubled row comes from one scalar unit and one pure coordinate unit, so its even part vanishes identically. [Address rows and raw trace convention](appendix-g-matched-clock-prime-readouts.md#inversion-odd-traces-at-actual-zeros)

For $N\ge2$, any competitive pair has $G=O(d)$ because the first two rows observe the two transverse coordinates and the near-balanced witness has radius $O(d)$. Uniformly over all clock splits, the intrinsic-to-normal transport error is $O(\alpha^4)$, as in the preceding distance comparison. The double repair adds $O(\alpha^3\beta)$. Each normal one-join return has zero axial coordinate, so $z=O(d)$ even before localization. It follows that $\|V\|=O(d)$. The normal return has the same leading vector as the double return, forcing both long angles to be asymptotic to $\alpha$ and fixing the matching reflection. The classification of intrinsic comparators then pairs the route with one of the two prescribed split orders. The uniform comparison gives
$$
G\ge d\left(1-\tfrac34\epsilon^{2/3}+o(\epsilon^{2/3})\right),\qquad
z=d-(C+o(1))\alpha^3\beta .
$$

The uniform $O(\alpha^4)$ error puts the corresponding normal gap at $O(d)$. Its radius formula and balanced radial loss of order $\alpha^2\delta^2$ then give $|\delta|=O(\sqrt\epsilon)$ for the normalized split displacement. The log-clock formulas for $x,y$ and the angular span formulas in the comparator give $a_i/\alpha=1+O(|\delta|+\alpha^2+\epsilon^2)$ for both long spans once the waypoint height is $O(\beta)$. The height bound follows from the near-balanced comparator classification. The terminal latitude is $W=\arcsin(\cos\alpha\sin\beta)=\beta+O(\alpha^2\beta)$. The prescribed waypoints have latitudes zero and $w_N=\arcsin(\sin W/y)=\beta+O(\alpha^2\beta)$, respectively, since $1-y=O(\alpha^2)$ uniformly. The matched signed branch has ordered angular directions tending uniformly to $E_1,E_3$ by the split-circle reconstruction.

Rescale a long sectional graph as $w(\varphi)=\beta\ell(\varphi/a)$ for span $a$. For the body its equation on $[0,1]$ is
$$
\ell''=\frac{a^2 F(\beta\ell)F'(\beta\ell)}{\beta\lambda^2}
+2\beta\frac{F'(\beta\ell)}{F(\beta\ell)}(\ell')^2 .
$$
The normal version uses $F(w)=\cos w$ and $\lambda=1$. Both boundary values remain bounded. Subtract their common linear interpolant $\ell_L$ and invert the second derivative with zero Dirichlet values. The inverse is bounded from continuous forcing to the $C^1$ norm on the fixed interval, and the nonlinear map is a contraction with derivative $O(\alpha^2+\beta^2)$ on a fixed ball. It gives $\ell-\ell_L=O(\alpha^2+\beta^2)$. The difference of the two rescaled forcings is $\kappa a^2\ell_L+O(\alpha^4+\beta^2)$ with $\kappa=1-\mu/\lambda$. The integrated Dirichlet inverse of $\ell_L$ is $-(\ell_L(0)+\ell_L(1))/24$. Integrating $\sin w$ in the angular coordinate therefore gives the uniform correction $-\kappa a^3(w_0+w_1)/24+o(\alpha^3\beta)$.

For the nonwaist repair, write $w=w_N+\xi\alpha^2\beta$ with bounded $\xi$. The exact outgoing normal slope $s_2=(\sin W-y\sin w)/(\cos W\sin a_2)$ divided by $\alpha\beta$ equals $-\xi+o(1)$ uniformly, including its derivative in $\xi$. The rescaled Dirichlet estimate, differentiated on the same ball, gives $(t_2-s_2)/(\alpha\beta)=-\kappa/2+o(1)$ in $C^1$ in $\xi$, using the initial-slope coefficient $-\kappa a_2(2w+W)/6$. Thus the normalized right equation $t_2-Ms_2=0$ has residual tending in $C^1$ to $-(1-\mu^2/\lambda^2)\xi-\kappa/2$. Its uniform root is $\xi=-A_0+o(1)$. This shows the actual nonwaist latitude is also $\beta+O(\alpha^2\beta)$. At fixed clock overlaps the angular displacement for this move is $O((\beta/\alpha)\alpha^2\beta)=o(\alpha^3\beta)$, using $\beta\asymp\alpha^3$. The incident phase changes are $(a_i/2)(w-w_N)+o(\alpha^3\beta)$ from the linear interpolant, with the meridian connector contributing zero phase.

In the product of leg rotations, a correction inserted to the left of its leg is conjugated by the following legs. In a common smooth frame those conjugations are $I+O(\alpha)$, giving $o(\alpha^3\beta)$ error on each correction, and pairs of corrections have quadratic error. The common closing-leg change cancels to leading order for the two routes. Since $E_2\times E_1=-E_3$ and $E_2\times E_3=E_1$, the weighted vector corrections in units of $\alpha^3\beta$ are $-\kappa E_1/24$ for intrinsic replacement of the double route and $-A_0E_1/4$ for its station move. For the waist one-join route the replacement gives $-\kappa E_1/48$. For the nonwaist one-join route it gives $\kappa E_3/48-\kappa E_1/24$, and its station move gives $A_0(E_3-E_1)/4$. These coefficients include the factor $1/2$ from the rotation to the weighted vector. Subtraction gives $-(\kappa/48+A_0/4)E_1$ or $-(\kappa/48+A_0/4)E_3$ with uniform $o(1)$ remainders. Projecting onto $n\to(E_1+E_3)/\sqrt2$ yields $-C$ in both orders. The lower bound on $G$ follows from the prescribed quartic minimum and the uniform change $O(\alpha^3\beta)=o(d\epsilon^{2/3})$, with attainment to that precision at $\delta=\epsilon^{2/3}/2$.

At $N\ge142$ the doubled axial row forces a radius at least $2z$ on every competitive pair. Use the split $\delta=\epsilon^{2/3}/2$ and roll to $(G,0,z)$. Every other row has odd half-gap at most $\max(2G,G+z)$. The ensuing margin below $2z$ is of order $d\epsilon^{2/3}$, larger than the even error $O(\alpha^2d)$. All doubled axial rows attain $2z$ at this witness. For $19\le N<142$, the four signed corners give a lower bound $z+|X|+|Y|\ge z+G$. The same rolled witness has every odd half-gap at most $G+z$, since $G<z$ and the doubled axial row is absent. This proves the two expansions with their distinct correction scales.

For the earlier prefixes, rescale by $d$. Competitive pairs have $z/d=1+o(1)$ and $G/d\ge1-o(1)$. The even contribution is $o(d)$ on the witnesses. The first two rows force the bound $1/\sqrt2$ through address $4$, attained by the transverse diagonal $(1,-1)/\sqrt2$ of the near-balanced witness. Through $6$, an error bound $t<1$ on the scaled readings gives $|X/d|,|Y/d|\le t$ and $1-t-o(1)\le(X+Y)/d\le t$. For equal signs the transverse norm is at most $t+o(1)$. For opposite signs, the larger magnitude is at most $t$ and the smaller at most $2t-1+o(1)$. Thus $t^2+(2t-1)^2\ge1-o(1)$, which gives $t\ge4/5-o(1)$. The direction $(4,-3)/5$ attains this bound. The pure axial row at $7$ gives the bound $1$ through $17$. The direction $(1,0)$ attains it. At $18$ the two signed rows $z\pm(X+Y)$ and the doubled $Y$ row force $|(X+Y)/d|\le t-1+o(1)$ and $|Y/d|\le t/2$. Then $(3t/2-1)^2+(t/2)^2\ge1-o(1)$, so $t\ge6/5-o(1)$. The direction $(4,-3)/5$ satisfies every retained row at that bound.

For address $1$ alone, roll to $(G,0,z)$ continuously as the clock split varies. The two odd traces then agree. For a lift $(w,\mathbf v)$ the even half-trace at that address is $v_y(v_x+v_y-v_z)$. Write $A_i=U_{i,x}+U_{i,y}-U_{i,z}$ for route $i$, so the difference of the even half-traces is the common $U_y$ times
$$
\frac{A_{\mathrm D}}{w_{\mathrm D}^2}-\frac{A_{\mathrm S}}{w_{\mathrm S}^2}
=\frac{G-z}{w_{\mathrm D}^2}+O(\alpha^4d).
$$
The error follows from $A_{\mathrm S}=O(\alpha^2)$ and the derivative bound $O(\alpha^2)$ for $w^{-2}$ on the $U$ chart. For $\delta=k\epsilon^{2/3}$, the bracket divided by $d\epsilon^{2/3}$ tends uniformly to $-2k+4k^4$. The signs at $k=1/2$ and $k=1$ are opposite. Continuity gives an exact zero in each split order, with $k\to 2^{-1/3}$. At such a split both raw traces coincide.

The replay certifies the address signs and exact gate row types with Arb and integer Hamilton products. A numerical integration of the short geodesics checks both intrinsic split orders, the axial coefficient at two split scales, the sign change at address $1$, and the raw trace gaps of the stated witnesses.

### Exact prefix lengths for the intrinsic return panels {#ou-rh-waist-one-join-exact-raw-prefix}

Use the repaired thin middle-axis itineraries, the common oriented chord frame, and the equal-arrival, equal-proper-time schedules of the preceding comparison. On the native schedule $\beta=\alpha^3/(2\sqrt2)$, the shortest prefix attaining the complete inversion-odd panel radius is $142$, and the shortest prefix attaining the complete paired-raw radius is $446$, for all sufficiently small positive $\alpha$. If $R_*^{\rm raw}$ denotes the complete native radius, then uniformly for $142\le N<446$,
$$
R_*^{\rm raw}-R_N^{\rm raw}=(1/192+o(1))\alpha^5\beta .
$$

For odd traces the doubled coordinate rows and four signed corners already occur by $142$. Their maximum on $V=(X,Y,z)$ is $\max(2|X|,2|Y|,2|z|,|X|+|Y|+|z|)$. Every native row is bounded by this envelope. The smaller-prefix comparison supplies strictness before $142$.

To check paired raw traces, use $q=(w,\mathbf v)$ and $U=w\mathbf v$ with $w>0$. For Hurwitz gate factors $a,b$, the paired half-gap is
$$
|r\cdot V|+2\big|a_0b_0\Delta(w^2)+\Delta[(a_{\rm v}\cdot\mathbf v)(b_{\rm v}\cdot\mathbf v)]\big|,
\qquad r=-2(a_0b_{\rm v}+b_0a_{\rm v}) .
$$
Each profile consists of the odd row and the coefficients of the even quadratic, both taken up to overall sign independently. Integer Hamilton multiplication gives $46$ profiles in the full two-beat gate family. All $46$ occur among the first $446$ positive zero addresses. In the following list, a corner is written with its first coordinate positive. The scalar times half-unit profiles of all four corners occur by $19$. For the squares of half units, the first occurrences are $48$ for $(1,1,1)$, $82$ for $(1,-1,-1)$, $88$ for $(1,1,-1)$, and $446$ for $(1,-1,1)$. The Arb and integer replay verifies these data. This proves pointwise equality with the full raw panel from $446$ onward.

The axial derivative selects the height-first family. Let $Z_D=U_D\cdot n$, let $\delta$ denote the departure from the balanced log-clock fraction on the angular leg, and set
$$
a=\sqrt{1-2\delta},\qquad b=\sqrt{1+2\delta},\qquad \kappa=1-\mu/\lambda=1/\sqrt2 .
$$
For the matching reflection in each order, the weighted axial differences satisfy, in $C^1$ on a fixed small split interval,
$$
\begin{aligned}
z_{\rm waist}&=Z_D+\frac{\kappa}{48\sqrt2}ab^3\alpha^3\beta+O(\alpha^5\beta),\\
z_{\rm height}&=Z_D-\frac{\kappa}{48\sqrt2}(b^3a-2ba^3)\alpha^3\beta+O(\alpha^5\beta).
\end{aligned}
$$
For these coefficients the first and second angular directions $e,f$ have $E_2\times e=-f$ and $E_2\times f=e$ at leading order. The chord direction tends to $(ae+bf)/\sqrt2$ in the waist-first order and $(be+af)/\sqrt2$ in the height-first order. Substituting the end latitudes $(0,0,\beta)$ or $(0,\beta,\beta)$ into the long-leg connection change $-\kappa a_i^3(w_i+w_{i+1})/24$ and taking half of the rotation gives the two coefficients. The latitude repair at the height-first waypoint is $-A_0a^2\alpha^2\beta+o_{C^1}(\alpha^2\beta)$. Its leading vector is proportional to $a e-b f$, whose chord projection vanishes for every split. The prescribed single return has zero axial coordinate exactly.

For the error order, the short sectional graphs and the split reconstruction extend analytically in signed $\alpha$ and $\delta$. Normalize the angular spans by $\alpha$ and the latitude graph by $\beta$ on a unit interval. The graph equation uses a fixed Dirichlet inverse and has a contraction constant $O(\alpha^2+\beta^2)$. The nonwaist root is analytic after writing $w=w_N+\alpha^2\beta\xi$ and dividing the second-slope equation by $\alpha\beta$. The derivative of its limiting residual in $\xi$ is $-(1-\mu^2/\lambda^2)/a$, bounded away from zero. The holonomy of each analytic short graph extends by the connection differential equation in a smooth analytic frame. The isometry fixing the initial normal and negating its three tangent coordinates sends the geometry at $\alpha$ to that at $-\alpha$. It acts trivially on the initial rotation matrix by conjugation with $-I$. The analytical chord axis is the vector part of the endpoint divided by the signed chord sine, so it is even under this change. Thus each axial single return is even in $\alpha$. The leading $\alpha^3\beta$ term is of degree six and the next possible degree is eight. These analytic estimates also apply to the split derivatives. In particular the two equal balance coefficients have errors $o(\alpha^3\beta\epsilon^{2/3})$, and $\partial_\delta z/(\alpha^3\beta)$ tends to $1/48$ in the waist-first order and $-1/16$ in the height-first order as $\delta\to0$.

Set $s=\epsilon^{2/3}$ with $\epsilon=\beta/\alpha$. For either order the previous transverse expansions give, for bounded $k=\delta/s$,
$$
\frac{G-z}{d}=s(-2k+4k^4)+o_{C^1(k)}(s).
$$
Indeed the exact prescribed angular-coordinate formula gives the normalized discrepancy $\pm(1-2\delta)+O(\alpha^2+\epsilon^2)$, and the balanced-radius formula gives the radial discrepancy $\pm2\sqrt2\delta^2/\epsilon$ to leading order. Their analytic remainders give the same expansion after differentiation in $k$. The intrinsic change of the vector is $O(\alpha^3\beta)$ with the same bound on the split derivative on the fixed interval, by the rescaled connection and waypoint estimates above. This gives $o_{C^1(k)}(s)$ in the displayed formula. In the height-first family let $\delta_0$ be the root of $G=z$ near $2^{-1/3}s$. It is unique there for small $\alpha$, with $(G-z)'=(6+o(1))d$ uniformly when $\delta-\delta_0=o(s)$.

Every minimizing sequence for a panel containing the first $142$ addresses localizes to this family and to $\delta=\delta_0+o(s)$ at the scale relevant here. To see this, use any interior split with $0<\delta/s<2^{-1/3}$ and an axis roll to attain $2z$ exactly, since the transverse slack of order $ds$ absorbs the even terms $O(\alpha^2d)$. The first two rows give $G=O(d)$ for competitors, so the earlier localization applies. Then the four corners give $G+z\le2d+O(\alpha^2d)$. The radial loss estimate strengthens $|\delta|=O(\sqrt\epsilon)$ to $|\delta|=O(s)$, since outside this range the radial square loss $\asymp\delta^4/\epsilon^2$ dominates the linear angular improvement. The last display places every limit of $\delta/s$ in $[0,2^{-1/3}]$. Throughout this interval the height-first axial coefficient decreases at speed $\alpha^3\beta(1/16+o(1))$, whereas the waist-first coefficient increases at speed $\alpha^3\beta(1/48+o(1))$. The two origins differ by $O(\alpha^5\beta)=o(\alpha^3\beta s)$. Using the axial lower bound $2z$ and interior witnesses with $k$ arbitrarily close to $2^{-1/3}$ forces the stated order and split for minimizing sequences. The bounds apply to infima by using near minimizers with errors $o(\alpha^5\beta)$.

In that contact region the four corners force competitive rolls to approach one of the four signed coordinate axes in the transverse plane. The size of the strong coordinate is $G+o(d)$ and that of the axial coordinate is $z\sim d$. The mean of the two spin vectors points along the weak transverse axis to leading order, with magnitude $\alpha^2/4$. This follows from the common leading return $-\alpha^2E_2/4$ and the transverse discrepancy direction tending to the $u$ direction of the chord frame, because its radial component is $O(d\epsilon^{1/3})$. Write $v_*$ for the weak coordinate of the registered difference $V$. For $v_*=O(\alpha^2d)$ the strong coordinate equals $G+o(\alpha^2d)$. Each of the two angularly relevant corner square profiles therefore adds the even amount
$$
E=(1/2+o(1))\alpha^2d
$$
to its odd half-gap $G+z\pm v_*+o(\alpha^2d)$. In fact the square's even difference is half the absolute change of $w^2+(p\cdot\mathbf v)^2$ with $p\in\{\pm1\}^3$. For either angle-relevant square the mean of $p\cdot\mathbf v$ has magnitude $\alpha^2/4+o(\alpha^2)$ and its change has magnitude $2d+o(d)$. Also $\Delta(w^2)=o(\alpha^2d)$, because the leading mean spin is perpendicular to the leading difference. Scalar times half-unit corners then contribute only $o(\alpha^2d)$ in their even part. A pair of distinct half units with both strong and axial odd coefficients has opposite signs in the weak coordinate. Its even quadratic contains the square of the signed sum of strong and axial coordinates minus the weak square, and its even difference is $o(\alpha^2d)$. The only remaining rows that can tie at leading order are the doubled strong and axial coordinates, whose even parts vanish. These cases follow from the displayed paired formula using real parts $0,\pm1/2,\pm1$ for the Hurwitz units.

For the full panel the two square corners give least corner penalty $(1/2+o(1))\alpha^2d$ above $G+z$, reached at $v_*=0$ to this precision. Through $445$, every signed axis has at least one such square and both scalar corner profiles. Their maximum gives a penalty at least $E/2+o(\alpha^2d)$ since $\max(E\pm v_*,\mp v_*)\ge E/2$. The positive first-axis roll has exactly one of its two square corners, so shifting its weak coordinate to $-\alpha^2d/4$ attains this lower bound to the stated precision. These lower bounds also hold for rolls with $|v_*|/(\alpha^2d)$ unbounded in the same contact region, since the scalar corner maximum alone then exceeds $G+z$ by $|v_*|(1+o(1))$. Rolls away from the four axes have a larger excess of order $d$. Thus the least corner penalty constant $\eta$ is $1/2$ for the full family and $1/4$ for $142\le N<446$. Conversely the exhibited rolls have paired radius at most the maximum of $2z$, $2G$, and $G+z+(\eta+o(1))\alpha^2d$.

For fixed $\rho>0$ small, take $\delta_-=\delta_0-(\eta/6+\rho)\alpha^2$. Here $G<z$ and the chosen roll gives radius exactly $2z(\delta_-)$. At $\delta_+=\delta_0-(\eta/6-\rho)\alpha^2$, the corner lower bound exceeds $2z(\delta_+)$ by $(6\rho+o(1))\alpha^2d$. For splits below $\delta_+$ the decreasing axial bound suffices. For splits above it within the localized window, $G+z$ is increasing with derivative $(6+o(1))d$, and the uniform corner bound suffices. Letting $\rho$ decrease after taking the small-span limit confines each optimized radius to
$$
2z\left(\delta_0-\tfrac\eta6\alpha^2\right)+o(\alpha^5\beta).
$$
Inserting $z'=-(1/16+o(1))\alpha^3\beta$ yields the difference $\alpha^5\beta/192$ to leading order. Its coefficient is strictly positive. Together with pointwise saturation from $446$, this proves the two exact prefix lengths. All selected splits allow the equal-proper-time schedule, so the time condition does not alter either optimized radius.

The full raw radius can also be attained by just five selected addresses. Retain the four half-unit square corners and the doubled axial row, at $48,82,88,142,446$. Each corner square bounds its own odd row from below, so their maximum gives $|X|+|Y|+|z|$. This bound replaces the use of the first two rows and scalar corners in the localization of competitive routes. The two relevant squares on each signed axis give the same lower penalty $E+o(\alpha^2d)$, including for weak coordinates much larger than $\alpha^2d$. The same upper witness and contact comparison with $\eta=1/2$ apply. At a minimizing split of these five addresses the bracketing inequalities force $\delta=\delta_0-\alpha^2/12+o(\alpha^2)$. The minimum exists on the two local split families and the compact roll circle, since the localization confines all near minimizers to their interior. Thus $G<z$ at that minimum. The corner maximum and the radius bound imply a weak component $O(\alpha^2d)$. Both doubled transverse readings are bounded by $2G<2z$ there. Every active mixed half-unit or scalar corner is strictly dominated by the retained square corner maximum, which exceeds $G+z+|v_*|$ by $E+o(\alpha^2d)$. The inactive profiles have a gap of order $d$. Hence the full radius at that minimizing pair equals the five-address radius exactly.

All five profiles are necessary for this exact optimized radius among native raw readings. If the doubled axial row is absent, the axis witness at $\delta=s/2$ makes every remaining row at most $2z-c_1ds$ for some $c_1>0$, below the full optimum by the axial expansion. If a corner square is absent, use a signed transverse axis on which it is one of the two active squares. In the panel retaining every other profile, the weak offset toward the missing square reduces the corner penalty to $E/2+o(\alpha^2d)$. The contact witness with $\eta=1/4$ then gives a strictly smaller optimized radius, by the same $\alpha^5\beta/192$ comparison. Any smaller panel has at most that radius. These five types therefore give the minimum number of raw addresses as well as a realizing set.

Five addresses also suffice and are necessary for the full odd radius. The four odd corners first occur at $5,12,18,19$ and can be taken together with the doubled axial row at $142$. Their roll minimum at each split is $\max(2z,G+z)$ in the localized region, achieved by an axis roll. The same localization argument puts the global minimum on the height-first branch near $\delta_0$. There $2z$ decreases and $G+z$ increases, so the minimum is exactly $2z(\delta_0)$. The full odd panel has the same radius, since its two doubled transverse rows are at most $2G=2z$ on this witness. Removing the axial row gives a strictly smaller radius at the same interior witness as for paired traces. When one odd corner is missing, choose the signs of $(X,Y)$ to match that corner and let $|X|=|Y|=G/\sqrt2$. Take the height-first split $\delta=q\sqrt\epsilon$ with a small fixed $q>0$. The prescribed radial expansion and intrinsic error give $G/d\to\sqrt{1+8q^4}<\sqrt2$, and $z/d\to1$. Every remaining native odd row is then bounded by $2z$. For the other corners their largest value is $\max(z,|\sqrt2G-z|)$. For noncorner rows the bounds are $\sqrt2G$ and $z+G/\sqrt2$, apart from the doubled axial row. The height-first $z$ decreases strictly between $\delta_0$ and $q\sqrt\epsilon$. Thus the optimum without that corner is strictly smaller even when all other native rows are retained.

### Passage times and positions during the repaired middle leg {#ou-rh-waist-one-join-intrinsic-passage}

Keep the intrinsic thin middle-axis comparison and fix a common outward arrival $\mathcal T>0$. Run the double itinerary at constant speed. Let $I$ be the interval from its passage at the first join $P$ to its passage at the repaired second join $Q_*$. For either intrinsic one-join order with split $\delta=O(\epsilon^{2/3})$, a subluminal schedule can hold its waypoint throughout $I$ while matching the double route's total proper time exactly.

Write $a_1,h,a_2$ for the double route's traveling leg lengths, $L_{\mathrm D}=a_1+h+a_2$ and $v=L_{\mathrm D}/\mathcal T$. Here $a_i\sim\mu\alpha$ and $h\sim\lambda\beta$. The two moving windows outside $I$ have durations $t_i=a_i/v$. The one-join traveling lengths $s_i$ satisfy $s_i-a_i=O(\alpha|\delta|+\beta)$ and $s_1+s_2=a_1+a_2+o(\beta)$. Indeed the two long angles have first terms $\alpha(1\mp\delta)$ and quadratic errors $O(\alpha\delta^2+\beta^2/\alpha)$, and the short-latitude correction to their body lengths is $O(\beta^2/\alpha)$. In each moving window the smallest proper-time deficit at fixed length is $t_i f(s_i/t_i)$ with $f(x)=1-\sqrt{1-x^2}$, by convexity. Expanding at $v$ gives
$$
\sum_i t_i f(s_i/t_i)=(t_1+t_2)f(v)+o(\alpha\beta).
$$
The linear correction is $f'(v)o(\beta)$ and the quadratic correction is $O(\alpha^2\delta^2+\beta^2)=o(\alpha\beta)$. The double route's deficit exceeds this minimum by
$$
|I| f(v)+o(\alpha\beta)\sim (\lambda\mu/\mathcal T)\alpha\beta.
$$
In the first moving window, use speeds $s_1/t_1+b$ and $s_1/t_1-b$ on its two halves. The traveled length remains $s_1$. Increasing $b$ continuously from zero to a sufficiently large constant times $\sqrt{\alpha\beta}$ adds the required deficit because $f''(v)\to1$. Both speeds stay in $(0,1)$ since $\sqrt{\alpha\beta}=o(\alpha)$. The second moving window can keep constant speed. This gives the claimed exact schedule including both ends of the hold.

The least possible maximum simultaneous body distance over $I$, among same-clock intrinsic right one-join routes held throughout $I$ with equal proper time, is $(\lambda+o(1))\beta$. To attain this order with the sharp coefficient, choose the waist waypoint $P$ itself. Its reset product and intrinsic right angle are exact. The clock split from balance is $O(\epsilon^2)$, so the schedule above applies. Its maximum distance on the middle leg is the length $h$, attained at $Q_*$. Conversely, a competitive held waypoint is $O(\beta)$ from $P$ and its long angles tend to $\alpha$. The intrinsic classification gives waypoint latitude zero or $W+O(\alpha^2\beta)=\beta+o(\beta)$. The endpoints of $I$ have latitudes zero and $\beta+o(\beta)$, respectively. In the waist chart the body length bounds $\lambda$ times the absolute change in latitude. The more distant latitude therefore forces the lower bound $(\lambda+o(1))\beta$. Short minimizing paths between these nearby points stay in the chart.

At a split realizing the optimal correction for the completed return angle or the prefixes $19$–$141$, the simultaneous position distance over $I$ is instead
$$
\left(\frac{\mu}{\sqrt2}+o(1)\right)\alpha\epsilon^{2/3}
$$
uniformly over times in $I$. Write the waypoint normal as $(x,A n+M m+J u)$ in the start-based chord frame, where $s=\sqrt{1-c^2}$, $A=(y-cx)/s$, and $J^2=1-x^2-A^2-M^2$. The signed reflection matching the double return has positive $J$. At balance $A$ and $J$ are both asymptotic to $\alpha/\sqrt2$. Differentiation gives $|A'|\sim\sqrt2\alpha$ uniformly as $\delta\to0$. At balance $xx'+AA'=0$ exactly by $xy=c$ and $s^2=1-c^2$. The second derivative of $x^2+A^2$ is $O(\alpha^2)$ near balance. Since $M=O(\beta)$, the equation for $J^2$ then gives $J(\delta)-J(0)=O(\alpha\delta^2+\beta^2/\alpha)$. The angular station at balance differs from that of $P$ by $O(\alpha^3+\beta)$ by the same reconstruction, with $n\to(E_1+E_3)/\sqrt2$ and $u\to(E_1-E_3)/\sqrt2$. Hence at $\delta\sim\epsilon^{2/3}/2$, the leading angular displacement is $\pm\alpha\delta(E_1+E_3)$, the sign depending on the order. The waist body metric multiplies its length by $\mu$, and the double route's motion within $I$ changes the simultaneous distance only by $O(\beta)=o(\alpha\epsilon^{2/3})$.

In particular an $O(\beta)$ simultaneous position tolerance in this hold model forces $|\delta|=O(\epsilon)$ by the same station reconstruction. In that narrower range the transverse return gap is $d(1+O(\epsilon+\alpha^2))$, from the balanced radial loss and the uniform intrinsic transport estimate. The corner rows thus force a radius at least $2d-O(\alpha^3\beta)$ for every prefix $19$–$141$ under that tolerance. The balanced waist witness attains this order whenever the tolerance admits its middle-leg length. The completed-return gain of order $d\epsilon^{2/3}$ and the best simultaneous position fit therefore occur on different split scales within the shared-window model.

#### Sharp readout radius at a prescribed simultaneous position tolerance

On the native schedule $\beta=\alpha^3/(2\sqrt2)$, impose a maximum body distance of $r\beta$ throughout the hold window, with fixed $r>\lambda$. Set $L(r)=\sqrt{r^2-\lambda^2}/(2\mu)$ and use the earlier axial coefficient $C=1/96+A_0/(4\sqrt2)$. For every $N\ge19$, the constrained odd and paired raw radii are
$$
2d-2C\alpha^3\beta+\alpha^2d
\begin{cases}
\eta_N-L(r)+o(1),&19\le N<142,\\
\max(0,\eta_N-L(r))+o(1),&N\ge142.
\end{cases}
$$
For the odd panel $\eta_N=0$. For the raw panel $\eta_N$ equals $0$ through $87$, $1/4$ from $88$ through $445$, and $1/2$ from $446$ onward. Thus the full raw panel has the same axial coefficient as the odd panel at this scale once $r\ge\sqrt{\lambda^2+\mu^2}$. Through $445$, after the doubled axial row appears, the corresponding threshold is $\sqrt{\lambda^2+\mu^2/4}$. Each comparison still has exactly matched total proper time.

To get the coefficient of the position constraint, compare the angular waypoint with the original retained station in each order, $P$ for waist first and $Q$ for height first. The retained-station splits have $\delta=O(\epsilon^2)$, their angular points agree, and the intrinsic nonwaist repair at that clock changes angle by $o(\beta)$ as shown earlier. The chord-coordinate calculation above therefore gives horizontal displacement $\pm\alpha\delta(E_1+E_3)+o(\beta)$ for $\delta=O(\epsilon)$, with no order-$\beta$ horizontal intercept. The repaired middle leg moves horizontally by $o(\beta)$ uniformly by its small Clairaut momentum. The held latitude is either $0$ or $\beta+o(\beta)$, and the largest latitude gap over the interval is $\beta+o(\beta)$. In the short-span metric, the squared horizontal and latitude lengths add with coefficients $\mu^2$ and $\lambda^2$. Thus the maximum simultaneous distance divided by $\beta$ is
$$
\sqrt{\lambda^2+2\mu^2(\delta/\epsilon)^2}+o(1)
$$
uniformly for bounded $\delta/\epsilon$. The same-clock intrinsic classification covers all routes with distance $O(\beta)$ in this window. The tolerance permits $|\delta/\epsilon|\le\sqrt{2}L(r)+o(1)$, and every strict interior split is feasible for small $\alpha$.

In this narrower split range the two return differences satisfy $G-z=-2d\delta+o(\alpha^2d)$ in both orders. For the prescribed arcs, the retained-station value obeys $G/d=1+O(\epsilon^2)$ in each order, and the exact angular readout gives derivative $-2d+o(d)$ on $\delta=O(\epsilon)$. The radial part is $O(d\epsilon)$ there and affects the transverse norm only at order $d\epsilon^2$. The intrinsic correction is $-\sqrt2 C\alpha^3\beta$ along $E_1$ or $E_3$. Its axial projection and its projection on the matching transverse gap are both $-C\alpha^3\beta$, because the prescribed transverse gaps point to leading order along $u$ and $-u$, respectively. Hence subtracting the axial from the transverse gap cancels the body correction to this precision.

The corner minimax at $G,z\sim d$ then adds $\eta_N\alpha^2d+o(\alpha^2d)$ above $G+z$. For odd traces the corner maximum is attained by an axis roll. For raw traces, the scalar corners are present throughout $N\ge19$. Each signed axis has two potentially active square corners, each with even amount $\alpha^2d/2+o(\alpha^2d)$. Through $87$ at least one axis lacks both, giving zero leading penalty. At $88$ every axis has at least one, and up through $445$ one can use an axis with exactly one and offset its weak coordinate by half the even amount, as in the full-radius calculation. At $446$ both squares occur on every axis. The remaining active mixed gates have even error $o(\alpha^2d)$ at these rolls. Taking the largest admissible positive split to leading order gives $2\delta/\alpha^2=L(r)+o(1)$. For $r>\lambda$ this has $G<z$ with order-$\alpha^2d$ margin, so the transverse doubled rows are no larger than the corner bound at that witness. After $142$ the doubled axial row gives the additional floor $2z=2d-2C\alpha^3\beta+o(\alpha^2d)$ in both orders. The corner and axial bounds give the claimed optimum.

#### Allowing general retiming throughout the window

Allow any piecewise smooth monotone subluminal parametrization of the intrinsic single route, with exact common arrival and proper time. The least maximum simultaneous position error over $I$ is still $(\lambda+o(1))\beta$. On the scale $\delta=O(\epsilon)$ the sharp maximum error for a fixed order and split, optimized over parametrizations, is now
$$
\beta\left(\sqrt{\lambda^2+\mu^2(\delta/\epsilon)^2}+o(1)\right).
$$
Consequently the radius formula above holds with $L(r)$ replaced by $\sqrt{r^2-\lambda^2}/(\sqrt2\mu)$. The full raw threshold becomes $\sqrt{\lambda^2+\mu^2/2}$, and the threshold from $142$ through $445$ becomes $\sqrt{\lambda^2+\mu^2/8}$.

Suppose a competitor comes within $O(\beta)$ of the double route throughout $I$. At scale $\alpha$ its projection to the angular plane is a right triangle with endpoints $0,E_1+E_3$, since its clock enforces normal rightness and its height is $o(\alpha)$ by the intrinsic angle estimate. In the limit the competitor passes through $E_1$, which lies on the circle with diameter $[0,E_1+E_3]$. Every open chord of that circle lies strictly inside it. Thus the limit waypoint is $E_1$, including when considering sequences whose split might have approached a degenerate endpoint. This selects the matching reflection and gives $\delta=o(1)$. The split-circle reconstruction relative to the retained station puts the angular waypoint displacement at $\pm\alpha\delta(E_1+E_3)+o(\alpha|\delta|)+o(\beta)$. Along the incoming and outgoing angular legs, displacements from the waypoint have limiting directions $-E_1$ and $E_3$, uniformly on the short legs. A point of either leg within $O(\beta)$ of $P$ has angular arclength from the waypoint $O(\alpha|\delta|+\beta)$. Projecting its displacement from $P$ perpendicular to the corresponding leg direction gives $\alpha|\delta|+o(\alpha|\delta|)+o(\beta)$ in absolute value. Therefore $\delta=O(\epsilon)$ for all competitive reparametrizations.

For bounded $\delta/\epsilon$, scale the horizontal plane around $P$ by $\beta$. The two legs locally converge to rays from $\pm(\delta/\epsilon)(E_1+E_3)$ with directions $-E_1$ and $E_3$. The minimum horizontal distance to their union is $|\delta/\epsilon|$. If the signed common component is positive, the incoming ray cancels its $E_1$ coordinate. If it is negative, the outgoing ray cancels its $E_3$ coordinate. On all competitive points within $O(\beta)$ of the waypoint, the latitude differs from the waypoint latitude by $o(\beta)$, since the long-leg graph slopes are $O(\beta/\alpha)$. Therefore at the endpoint of $I$ at the opposite latitude, the distance is bounded below by the displayed formula. For attainment, hold at the projected point of the better ray, realized by taking the corresponding arclength along the single route to leading order. The double route's horizontal drift is $o(\beta)$ and its largest latitude difference from the hold is $\beta+o(\beta)$. To match proper time, split the single traveling length at this held point for the two moving windows. Each of the new lengths differs from the corresponding double outer length by $O(\beta)$, and their sum is still $a_1+a_2+o(\beta)$. The convex deficit estimate and the two-speed interpolation therefore give the same exact time schedule. The position condition now admits $|\delta/\epsilon|\le\sqrt{r^2-\lambda^2}/\mu+o(1)$, with feasibility for each strict interior split. The readout calculation uses this bound and otherwise depends only on the spatial return.

### Whole-route position distance with matched proper time {#ou-rh-waist-one-join-global-retiming}

Keep the repaired thin middle-axis geometry, the same direct reset clock and the common outward arrival time $\mathcal T>0$. Both routes may now vary their subluminal speeds throughout the outward journey. Minimize the maximum simultaneous intrinsic body distance over the entire journey, subject to exact equality of their total proper times. For either matching single-join order, along every near-balanced split $\delta=o(1)$ this infimum is
$$
\sqrt{\lambda^2\beta^2+\mu^2\alpha^2\delta^2}
  +o(\beta+\alpha|\delta|).
$$
The infimum over all same-clock, intrinsic right single-join routes is $(\lambda+o(1))\beta$. At the split $\delta\sim\epsilon^{2/3}/2$ selected by the closed-return angle and the addresses $19$–$141$, the whole-route distance is $(\mu/2+o(1))\alpha\epsilon^{2/3}$.

#### Passing from spatial synchronization to exact proper time

Let two spatial routes be parametrized by arclength, with lengths $L_1,L_2>0$. Their Fréchet distance is the infimum of the maximum pointwise spatial distance over pairs of continuous nondecreasing traversals from their initial to their final arclengths. In the ultrastatic metric, a route run at speed $v$ has proper-time deficit per unit coordinate time $f(v)=1-\sqrt{1-v^2}$. Write $g(v)=f(v)/v$ for $v>0$ and $g(0)=0$. If
$$
s=(L_1+L_2)/\mathcal T<1,
\qquad g(s)\max(L_1,L_2)<\min(L_1,L_2),
$$
the Fréchet distance equals the infimum with piecewise smooth subluminal schedules, common arrival at $\mathcal T$ and exact common total proper time.

Indeed, parametrize any monotone spatial coupling by the sum of the two arclengths, uniformly in coordinate time. Equal sums force equal individual arclengths, so common pauses collapse to well-defined points and each new progress function is $s$-Lipschitz. If required, mix each progress function with an arbitrarily small positive fraction of its own uniform traversal. The sum remains $st$, and both functions increase strictly. Choose a common deficit $B$ strictly between $g(s)\max(L_1,L_2)$ and $\min(L_1,L_2)$. Let $b_i=B/L_i$ and $v_i=2b_i/(1+b_i^2)$. Then $s<v_i<1$ and $g(v_i)=b_i$. On each cell of a time partition, traverse the prescribed arclength increment at speed $v_i$ and rest for the unused time. One can put half of each cell's motion at either edge so that the first departure and first arrival occur at $0$ and $\mathcal T$. Each route has deficit exactly $L_i g(v_i)=B$, since rest contributes zero deficit. Earlier and rescheduled arclengths lie between the same cell endpoints. Their summed difference is bounded by $s$ times the cell duration, which also bounds the uniform spatial cost of the adjustment. The grid can be refined and the uniform-traversal fraction decreased arbitrarily. Each admissible schedule is itself a monotone coupling, giving the reverse inequality. In the thin middle-axis model both lengths are asymptotic to $2\mu\alpha$ and $\mathcal T$ is fixed, so the stated condition holds. One can take $B=2g(s)\max(L_1,L_2)$ and have both moving speeds $O(\alpha)$.

#### Sharp spatial coupling on the full outward interval

Use angular exponential coordinates at the horizontal projection of the first double join $P$. The first double leg lies on the negative $e_1$ axis, and the angular projection of its last leg lies on the positive $e_3$ axis up to an initial angular shift $O(\alpha\beta^2)$. These axes are perpendicular by the first right join. Its middle leg has horizontal drift $o(\beta)$ and joins latitude $0$ to $\beta+o(\beta)$. Its angular endpoints can therefore be modeled by $(-A,0)$, $(0,0)$ and $(0,B_0)$ with $A,B_0\sim\alpha$, where the middle leg is stationary in the horizontal model.

For a matching single join set $\rho=\beta+\alpha|\delta|$. The split-circle reconstruction gives angular waypoint $a(e_1+e_3)+o(\rho)$ with $a=\alpha\delta$ or $-\alpha\delta$, according to the order. One can measure this displacement from the retained station in either order. The retained split is $O(\epsilon^2)$ and its angular point is the horizontal projection of $P$. At fixed clock factors the nonwaist intrinsic repair changes this angular point by $o(\beta)$. In the reconstructed chord coordinates, the derivative of the coordinate along the chord divided by $\alpha$ tends to $\pm\sqrt2$, while the orthogonal angular coordinate changes by $O(\alpha\delta^2+\beta^2/\alpha)$. This follows by differentiating $(y-cx)/\sqrt{1-c^2}$ and using the vanishing derivative at balance of the sum of $x^2$ and the squared chord coordinate. The angular projection of the height coordinate makes only an $O(\epsilon\beta)$ contribution. These estimates hold uniformly for $\delta=o(1)$ and give the stated waypoint displacement.

The angular projections of both single legs are uniformly within $o(\rho)$ of the straight segments through $(a,a)$ with the above shared endpoints, when parametrized by their angular arclength fractions. On the waist angular sphere, geodesic interpolation in exponential coordinates is smooth in both small endpoints and in the interpolation fraction $t$. Its derivative with respect to the second endpoint tends uniformly to $tI$, and with respect to the first to $(1-t)I$. The first reference leg ending at the coordinate origin is exactly radial, as is the last reference leg starting there. Moving the waypoint by $O(\rho)$ therefore incurs a linear change with error $o(\rho)$ along the entire leg. This compares along the full legs even if a chart estimate of order $\alpha^3$ by itself would be of order $\beta$. On both spatial routes all latitudes remain between $-o(\beta)$ and $\beta+o(\beta)$, from the uniform Dirichlet graph estimate on the long legs and monotone latitude on the repaired middle leg. The body metric in the shrinking chart gives distance to relative error $o(1)$ from the norm with horizontal weight $\mu$ and latitude weight $\lambda$.

In the horizontal models there is a monotone coupling whose error is at most $|a|$. For $a\ge0$, first match the incoming $x$ coordinates up to $x=0$ on the single incoming segment. Its ordinate there is $aA/(A+a)\in[0,a]$. Keep the single route at that point while the double route traverses its middle leg and then reaches this ordinate on the outgoing segment. Next match ordinates while the single route finishes its first segment, and continue matching ordinates along both outgoing segments. The unmatched coordinate has magnitude at most $a$ throughout. The case $a\le0$ follows by reversing both traversals and exchanging the horizontal coordinates with sign reversal. The case $a=0$ uses the radial coupling with a pause on the single route during the middle leg. Transfer this coupling to the true angular arcs via their normalized arclengths and to the full middle leg via its own progress. The latitude gap is always at most $\beta+o(\beta)$. This yields the asserted upper bound on the entire outward interval. The exact proper-time adjustment applies with any additional uniform error, so it preserves this infimum.

For the lower bound, select the endpoint of the double middle leg whose latitude is opposite the single waypoint, which has latitude $0$ or $\beta+o(\beta)$. Any single point competitive for matching that endpoint is $O(\rho)$ from $P$ and within angular arclength $O(\rho)$ of the single waypoint. Its latitude is the waypoint latitude plus $o(\beta)$ by the slope bound $O(\beta/\alpha)$ and $\rho=o(\alpha)$. In the horizontal chart its distance to the double endpoint is at least $|a|+o(\rho)$, since the two limiting rays from $(a,a)$ point along $-e_1$ and $e_3$. The distance from the origin to their union is $|a|$. The weighted product norm gives the claimed lower bound at that endpoint. Taking the retained waist waypoint gives an upper bound $(\lambda+o(1))\beta$ for the free choice of single route. Conversely, any competitive route for this free optimum must pass within $O(\beta)$ of both double joins. The circle with diameter $[0,E_1+E_3]$ in the scale-$\alpha$ angular limit forces the matching waypoint and gives $\delta=o(1)$ as in the passage comparison. The displayed whole-route bound then gives the same lower coefficient $\lambda$.

In particular, a fixed whole-route tolerance $r\beta$ with $r>\lambda$ has the same leading split aperture $|\delta/\epsilon|\le\sqrt{r^2-\lambda^2}/\mu+o(1)$ as the earlier passage-window tolerance with general retiming. Strict interior splits admit exact time schedules, so the constrained prime-readout formulas there also apply to whole-route position observations. The spatial return is independent of the schedules. The replay checks the two horizontal couplings and the time adjustment with exact rational arithmetic.

#### Matching observations of accumulated proper time

Fix a matching near-balanced split and a finite set of coordinate times in $[0,\mathcal T]$. The whole-route bound above can be attained to its displayed precision with the accumulated proper times equal at every one of those times. At the same position precision, their maximum proper-time discrepancy can be made arbitrarily small for each fixed sufficiently short route pair. The schedules can all use speeds $O(\alpha)$. Exact equality at every coordinate time is impossible for these same-clock itineraries, since it would imply equal spatial speeds almost everywhere and hence equal lengths. The intrinsic length comparison gives $L_{\rm D}-L_{\rm S}\ge(\lambda+o(1))\beta$.

To construct the schedules, use the finite spatial coupling above. Its initial and final pieces each pair two arclength increments of order $\alpha$. Every intermediate piece has increments of size $O(\rho)$, including the one-sided pieces. Use linear interpolation in intrinsic arclength within each paired piece. This changes the long-leg pairing by $O(\beta^2/\alpha)=o(\rho)$, since physical arclength per unit angle is $\mu+O(\beta^2/\alpha^2)$ by the sectional graph estimate. On the middle leg one can already use intrinsic arclength. The two progress functions now have finitely many corresponding nodes, including the common starts and ends.

Let $\sigma=\rho\sqrt{\rho/\alpha}=o(\rho)$. Mix the arclength nodes of each route with those of its own evenly spaced traversal, with mixing ratio $\sigma/\alpha$. All paired increments become positive, with each at least a constant times $\sigma$. The long paired increments remain comparable to $\alpha$, and the short ones remain $O(\rho)$. The maximum change in positions is $O(\sigma)$. On a paired piece with larger and smaller lengths $M_j,m_j$, choose the common proper-time deficit $B_j=m_j K\alpha/2$ for a fixed constant $K>0$. Moving at $g^{-1}(B_j/\ell)$ covers a length $\ell$ of this piece in $(\ell^2+B_j^2)/(2B_j)$ units of time. Both routes therefore fit in any piece duration exceeding $T_j^*=(M_j^2+B_j^2)/(2B_j)$. For a long piece this is $O(1/K)+O(K\alpha^2)$. For the short pieces their sum is $O(\rho^2/(K\alpha\sigma))+O(K\alpha\rho)=o(1)$ for fixed $K$. One can first choose $K$ large, then take $\alpha$ small enough that the sum of the required durations is below $\mathcal T$. Choose piece durations with that total arrival time.

Partition each piece into time cells, including all prescribed observation times as cell boundaries. Within each cell assign each route the fraction of its length proportional to the cell's duration. Traverse that length at its piece speed $g^{-1}(B_j/\ell)$ and spend the unused time at rest, with half of the movement at each end of the cell. The assigned deficits on the cell are the same for the two routes. They are precisely $B_j$ times the fraction of the piece duration. This gives exact equality of elapsed proper times at all cell boundaries and a uniform difference bounded by the largest cell deficit. Refining the grid decreases that discrepancy and the spatial error of the speed changes independently of the $O(\sigma)$ adjustment. All speeds are bounded by $2K\alpha$, and the positive increments give first departure and arrival at the stated end times. The construction preserves the sharp spatial coefficient and gives arbitrary finite exact proper-time observations.

A bound on speed changes gives a quantitative separation of the clock histories. Put $w=v_{\rm D}-v_{\rm S}$, $p=f(v_{\rm D})-f(v_{\rm S})$, $H(t)=\int_0^t p(u)\,du$ and $\Delta L=L_{\rm D}-L_{\rm S}>0$. For equal total proper time $H(0)=H(\mathcal T)=0$. Since $f'(v)\ge v$ on $[0,1)$, $p$ has the sign of $w$ and $|p|\ge |w|^2/2$. If $w$ has bounded variation, then
$$
\|H\|_\infty\operatorname{Var}(w)
\ge -\int_0^{\mathcal T}H\,dw
=\int_0^{\mathcal T}pw\,dt
\ge\tfrac12\int_0^{\mathcal T}|w|^3dt
\ge\frac{(\Delta L)^3}{2\mathcal T^2}.
$$
The equality is integration by parts and the final estimate is Hölder's inequality. In particular a bound $A$ on the absolute tangential acceleration of each route gives $\|H\|_\infty\ge(\Delta L)^3/(4A\mathcal T^3)$ for absolutely continuous speeds. If instead the set of times on which $w>0$ is the union of at most $J$ intervals up to null sets, then $\int p_+\le2J\|H\|_\infty$. On that set $\int w\ge\Delta L$, so Cauchy–Schwarz gives $\int p_+\ge(\Delta L)^2/(2\mathcal T)$. This yields $\|H\|_\infty\ge(\Delta L)^2/(4J\mathcal T)$. These lower bounds apply irrespective of the position tolerance and use the actual lengths of the two itineraries.

### Common rays for both intrinsic join orders {#ou-rh-waist-one-join-common-ray}

Fix the thin middle-axis configuration with $\beta=\alpha^3/(2\sqrt2)$ and positive middle height. Write $D$ for the double-join rotation and $S_{\rm w},S_{\rm h}$ for the waist-first and height-first single-join rotations with the matching reflection. Both single-join routes can attain the prescribed reset clock, exact common total proper time, and the sharp simultaneous position error $(\lambda+o(1))\beta$. The two relative rotation axes tend to the incoming and outgoing long-leg directions. Thus a ray can be preserved for either comparison individually. A single ray retained for both incurs a sharp worst-case vector discrepancy.

#### Relative axes and sharp ray discrepancies

Use the common chord frame $(n,u,m)$ of the signed-return calculation and let $U=w\mathbf v$ denote the weighted Spin vector. Let $d\sim\alpha\beta/(4\sqrt2)$ be the prescribed axial gap, set $C=1/96+A_0/(4\sqrt2)$ as in the intrinsic comparison, and put $d_{\rm B}=d-C\alpha^3\beta$. The whole-route position bound forces the matching reflection and $\delta=o(\beta/\alpha)$ at the sharp position coefficient. In either order the axial gap is $d_{\rm B}+o(\alpha^3\beta)$, and the transverse norm differs from this by $-2d\delta+o(\alpha^3\beta)=o(\alpha^3\beta)$. The radial component along $m$ is $O(d\beta/\alpha)$. The sign of the transverse component along $u=m\times n$ follows from the one-join signed formulas. Consequently the projections of $U_D-U_S$ to $m^\perp$ are
$$
 d_{\rm B}(n+u)+o(\alpha^3\beta)\quad\text{and}\quad
 d_{\rm B}(n-u)+o(\alpha^3\beta)
$$
for the waist-first and height-first orders respectively. These estimates hold uniformly on shrinking split windows $\delta=o(\beta/\alpha)$.

For the inverse-carried ray use the relative rotation $D S^{-1}$. Its positive-scalar lift has vector part
$$
 z_S=(U_D-U_S)+\overline{\mathbf v}\times(U_D-U_S)+O(\alpha^4d),\qquad
 \overline{\mathbf v}=\tfrac12(\mathbf v_D+\mathbf v_S)
                    =-\alpha^2m/4+o(\alpha^2).
$$
This follows from the quaternion product and $w_D,w_S=1+O(\alpha^4)$. The cross term is a common infinitesimal rotation to the needed order. In particular $|z_S|=\sqrt2d_{\rm B}+o(\alpha^3\beta)$ in both orders, and their axis lines converge to $E_1$ and $E_3$, respectively. For small positive $\alpha$ the axes are distinct and both angles lie in $(0,\pi/3)$. By the closed-subgroup classification of $SO(3)$, rotations of these angles in a proper infinite closed subgroup or a cyclic or dihedral subgroup must share an axis. The smallest nonzero rotation angle among the finite polyhedral groups is $2\pi/5$. Therefore the two relative rotations generate a dense subgroup of $SO(3)$. A closed right-compatible relation identifying $D$ with both single-join orders has both relative rotations in its identity class. Right compatibility makes that class a subgroup, and closedness then gives the full rotation group.

For two nonidentity relative rotations let their axis lines make the acute or right angle $\gamma$ and let their vector chord scales be $\ell_i=2|z_i|$. The exact minimum over unit retained rays of the larger inverse-transport difference is
$$
 \frac{\ell_1\ell_2\sin\gamma}
 {\sqrt{\ell_1^2+\ell_2^2+2\ell_1\ell_2\cos\gamma}} .
$$
Each error equals $\ell_i$ times the sine of the unoriented angle to its axis. The line-angle triangle inequality bounds the sum of the two angles below by $\gamma$. In the shorter sector between the axes, equalizing the weighted sines at angles $\theta$ and $\gamma-\theta$ attains the lower bound. Solving the equality gives the displayed value. For the two sharp-position branches the axis inner product is $o(\alpha^2)$ because the same infinitesimal rotation acts on $n+u$ and $n-u$, and the first radial corrections are perpendicular to both. Hence the best common retained ray has worst-case discrepancy $2d_{\rm B}+o(\alpha^3\beta)$. One attaining ray to this order is the chord $n$ rotated by the infinitesimal rotation vector $-\alpha^2m/4$. To separate the double route from either single route, the height ray $m$ attains the sharp uniform vector gap $2\sqrt2d_{\rm B}+o(\alpha^3\beta)$. Its upper bound is the operator gap of either balanced witness.

For a scalar self-correlation $k\cdot Rk$, the leading gaps with either inverse or forward transport are $-\alpha^2d\,k_m(k_n\pm k_u)+o(\alpha^2d)$. This follows from the symmetric quaternion rotation formula and the mean vector $-\alpha^2m/4$. The greatest guaranteed absolute gap is $\alpha^2d/2+o(\alpha^2d)$, since $|k_m|\min(|k_n+k_u|,|k_n-k_u|)\le1/2$. The ray $(m+n)/\sqrt2$ attains it with the same sign in both comparisons.

#### One prime address with a registered chord

Use RH as input for the same two-beat raw protocol, with the chord as the registered third axis and an unknown common roll. At an address with row $r=(r_\perp,r_z)$, the odd reading gap is $2|r\cdot(U_D-U_S)|$. For each order, varying the roll makes its transverse contribution fill an interval of radius $\|r_\perp\|G$ with $G=\|(U_D-U_S)_\perp\|$. The least odd gap over the roll is therefore $2(|r_z|z-\|r_\perp\|G)_+$, where $z=(U_D-U_S)_z$ and $x_+=\max(x,0)$. In either sharp-position branch $z,G=d_{\rm B}+o(\alpha^3\beta)$. The maximum of the two raw gaps at that address differs from the odd gap by the absolute even difference, which is $O(\alpha^2d)$. Consequently the guaranteed leading gap for either protocol and both orders is $2d(|r_z|-\|r_\perp\|)_++o(d)$. [Certified actual-zero rows and trace convention](appendix-g-matched-clock-prime-readouts.md#inversion-odd-traces-at-actual-zeros)

The first address with a positive leading coefficient is $7$, whose row is the signed axial unit vector. Address $142$ is the first with the maximal guaranteed gap, $4d_{\rm B}+o(\alpha^3\beta)$. Its row is the doubled axial unit vector up to sign, with zero even part. Indeed every row with $|r_z|=2$ has that form, and each row with $|r_z|\le1$ has guaranteed gap at most $2d+o(d)$. The address can thus be fixed before the single-join order and common roll are known.

#### Prime panels under arbitrary common registration

Suppose the same unknown rotation registers both compared returns, without fixing the chord. For a prefix let $K_N$ be the maximum squared norm of a vector satisfying $|r_j\cdot x|\le1$ for every retained row, with $K_N=\infty$ if the rows have rank below three. The smallest maximum odd gap over registrations is exactly $2\|U_D-U_S\|/\sqrt{K_N}$ for either order. The common rotation moves the difference over its entire sphere, and a farthest point of the row polytope gives the minimizing direction. The $O(\alpha^2d)$ even error gives the same leading term for the raw panel. Three independent rows are necessary for a positive leading coefficient. The first five actual addresses include such a triple, at $1,2,5$, and the first four have rank two.

From address $142$ onward the doubled coordinate rows and the signed corners give $K_N=1/2$. Indeed their constraints give $\|x\|_\infty\le1/2$ and $\|x\|_1\le1$, which imply $\|x\|^2\le1/2$. The point $(1/2,1/2,0)$ satisfies every row of the full gate family. This gives the guaranteed odd gap $4d_{\rm B}+o(\alpha^3\beta)$. The raw panel has the same second-order expansion. To attain it choose the common registration with $U_D-U_S$ parallel to $(1,1,0)$ and $\overline{\mathbf v}$ in the first two coordinate directions. Then $\overline{\mathbf v}_1+\overline{\mathbf v}_2=o(\alpha^2)$. The active odd rows have $|r_1+r_2|=2$. A doubled row has zero even part, and a scalar factor in a gate leaves an even term proportional to $w^2$, whose difference is $o(\alpha^2d)$. If both factors are half units, an active row forces the first two imaginary signs of each factor, after dividing by its scalar sign, to agree. Their dot products with $\overline{\mathbf v}$ are therefore $o(\alpha^2)$. The difference of the quadratic even terms is again $o(\alpha^2d)$ by expanding about the mean. A pure coordinate factor paired with a half unit has only one row coefficient of magnitude one, so it cannot be active. The other rows have a leading gap strictly below the doubled rows. This verifies the upper bound for the complete raw panel and all its prefixes from $142$ onward.

#### One common finite clock record for the three routes

At the balanced splits both single waypoints have angular projection within $o(\beta)$ of the double join's angular corner. Match the three arclengths linearly on the incoming and outgoing pieces and hold both single routes at their waypoints during the double middle piece. On each long leg, body arclength per unit angle is $\mu+O(\beta^2/\alpha^2)$ by the sectional graph estimate. Switching from angular fractions to arclength fractions therefore changes positions by $O(\beta^2/\alpha)=o(\beta)$. The latitudes throughout lie in $[-o(\beta),\beta+o(\beta)]$, so this is a joint spatial coupling with pairwise error at most $(\lambda+o(1))\beta$. Give each piece duration $\mathcal T/3$ and mix each progress function with a fraction $\sigma/\alpha$ of its uniform traversal over the whole interval, where $\sigma=\beta\sqrt{\beta/\alpha}$. This costs $o(\beta)$ in position and gives positive travel on all pieces. The minimum middle-piece length is of order $\sigma$ and the maximum is of order $\beta$.

On a piece of duration $t$, let $s_{\max}$ be the largest of the three travel lengths. Give all routes proper-time deficit $B=2t f(s_{\max}/t)$ on that piece, with $f(v)=1-\sqrt{1-v^2}$. For small spans $B$ is less than each length. This uses $B=O(\alpha^2)$ on the outer pieces and $B=O(\beta^2)=o(\sigma)$ in the middle. A length $s_i$ run at speed $g^{-1}(B/s_i)$, where $g(v)=f(v)/v$, can be completed within the piece since $B>t f(s_i/t)$. The speeds are $O(\alpha)$, since $g^{-1}(x)\le2x$ and $\beta^2/\sigma=o(\alpha)$. Partition each piece into arbitrarily fine cells with all prescribed observation times as cell boundaries. On a cell of duration $h$, cover $s_i h/t$ at the piece speed and rest for the unused time. Splitting the movement equally between the start and end of each cell gives first departure at $0$ and first arrival at $\mathcal T$. Each route incurs the same deficit $Bh/t$ in the cell, so all three proper times agree exactly at the prescribed times and at arrival. The maximum cell deficit bounds the between-observation discrepancy. The maximum cell progress bounds the spatial perturbation on each route. Both bounds tend to zero as the grid is refined. Thus the two distinct relative axes occur even when one double execution is compared with both single executions under a common finite clock record.

### Early raw prime gaps under arbitrary common registration {#ou-rh-waist-one-join-early-raw}

Use the sharp-position branches and let $M_N$ be the infimum over common $SO(3)$ registrations of the maximum absolute trace gap among the forward and inverse readings at the first $N$ positive zero addresses. The value for each single-join order satisfies
$$
\begin{aligned}
M_1&=0,\\
M_2=M_3=M_4&=\tfrac12\alpha^2d+o(\alpha^2d),\\
M_5=M_6&=2\sqrt{2/5}\,d_{\rm B}
  +\tfrac{3}{10}\sqrt{2/105}\,\alpha^2d+o(\alpha^2d).
\end{aligned}
$$
The equalities within each range refer to the displayed precision. Thus two addresses suffice for a positive raw gap. Five are needed at the scale $d$. At five addresses the even part adds a strictly positive second-order correction to the odd minimax value.

Let $V=U_D-U_S$, $\ell=\|V\|=\sqrt2d_{\rm B}+o(\alpha^2d)$ and $p=V/\ell$. Up to $o(\alpha^2)$ in the mean vector, write $\overline{\mathbf v}=(\alpha^2/4)m$ with unit $m\perp p$. Every such orientation is attainable to this accuracy by a common registration. The vector lift difference is $V+O(\alpha^4d)$. For the two gate factors write their integer coordinates as $(a_0,a)$ and $(b_0,b)$ in units of $1/4$. The even part of the raw trace is $(a_0b_0w^2+(a\cdot\mathbf v)(b\cdot\mathbf v))/4$. Since the leading difference of $w^2$ vanishes, the maximum of the two raw gaps at this address, divided by $2\ell$, is
$$
|r\cdot p|+\frac{\alpha^2}{32}
  |(a\cdot m)(b\cdot p)+(a\cdot p)(b\cdot m)|+o(\alpha^2).
$$
The estimates are uniform over registrations. The address factors below are those obtained from the actual-zero phase signs with RH as input. [Trace convention and row certificate](appendix-g-matched-clock-prime-readouts.md#inversion-odd-traces-at-actual-zeros)

At address $1$ the first factor is pure $y$. Rotate the plane containing both lift vectors into the $xz$ plane. Both raw traces at that address vanish for each route. For $2\le N\le4$, taking $p=e_3$ makes all odd gaps vanish. Any minimizing sequence must have $p$ within $O(\alpha^2)$ of $\pm e_3$, since the first two rows read the two transverse coordinates. At $p=e_3$ the bilinear expressions in the absolute value are $-8m_y$ and $8m_x$ at addresses $1,2$, and both vanish at $3,4$. As $m_x^2+m_y^2=1$ in the limiting plane, the smallest maximum even coefficient in the normalized gap is $1/(4\sqrt2)$. The nonnegative odd gaps give the lower bound. The unperturbed choice $p=e_3$, with $|m_x|=|m_y|=1/\sqrt2$, attains it to this order.

Through address $6$ the nonzero rows up to sign are $e_1,e_2,e_1+e_2,e_1+e_2-e_3$. The farthest points of their unit-slab polytope are $\pm(1,0,2)$ and $\pm(0,1,2)$. Indeed the projection on the first two coordinates is the hexagon $|x|,|y|,|x+y|\le1$, and the third coordinate ranges from $x+y-1$ to $x+y+1$. Evaluating the squared norm at the hexagon vertices and these interval endpoints gives maximum $5$ and the stated points. Thus the odd minimizers are these directions divided by $\sqrt5$.

At $p_*=(1,0,2)/\sqrt5$, the signed active rows with positive readout are $a_1=e_1$, $a_2=e_1+e_2$, $a_3=-e_1-e_2+e_3$, from addresses $2,4,5$. Their weighted mean with weights $(1,2,2)/5$ equals $p_*/\sqrt5$. The three restrictions to the tangent plane span it, and the positive weights put zero in the interior of their convex hull. The odd gap therefore grows at least linearly with angular distance near $p_*$. The other extremizers have the same property by exchange of $x,y$ or overall sign. Compactness and the $O(\alpha^2)$ even error localize every raw minimizer to $p=p_*+\alpha^2 h+O(\alpha^4)$ with bounded tangent $h$, using any one of the four extremizers and its local chart.

For fixed $m$, write $b_i$ for the leading even coefficients in the normalized gap on the three active rows. Minimizing $\max_i(a_i\cdot h+b_i)$ over the tangent plane gives $(b_1+2b_2+2b_3)/5$. The weighted average is a lower bound. The differences of the three tangent restrictions span the plane, so one can equalize the three affine expressions. Here the signed active rows at $(0,1,2)/\sqrt5$ and their weights are obtained by swapping $x,y$, with address $1$ in place of $2$.

At $(1,0,2)/\sqrt5$ put $m=(x,y,z)$, so $x=-2z$. The actual factors give $b_1=|y-7z|/(4\sqrt5)$, $b_2=|y-4z|/(4\sqrt5)$ and $b_3=0$. At $(0,1,2)/\sqrt5$ they give $b_1=|x-z|/(4\sqrt5)$, $b_2=|x-4z|/(4\sqrt5)$ and $b_3=0$, with $y=-2z$. Changing the overall sign of $p_*$ leaves the absolute coefficients unchanged. In either case the weighted coefficient has minimum $3/(20\sqrt{105})$. For the first case minimize $|y-7z|+2|y-4z|$ on $y^2+5z^2=1$. On each sign arc it is a positive linear form, whose minimum lies at an endpoint because its second derivative in circular angle is its negative. At $y=7z$ and $y=4z$ the values are $6/\sqrt{54}$ and $3/\sqrt{21}$. For the second case the corresponding values at $x=z$ and $x=4z$ are $6/\sqrt6$ and $3/\sqrt{21}$. The minimum is attained by cancelling the even term at address $4$ and tilting the difference direction by the optimal tangent shift. Multiplication by $2\ell$ yields the raw expansion.

### Second-order raw gaps at all full-rank prime prefixes {#ou-rh-waist-one-join-all-raw-prefixes}

Use the same common $SO(3)$ registration and sharp-position branches. For $N\ge5$ let $K_N$ be the squared radius of the odd unit-slab polytope, and let $R_N$ be the squared radius obtained from the even forms below. For either single-join order the raw gap is
$$
M_N=2\sqrt{2/K_N}\,d_{\rm B}
  +\frac{\alpha^2d}{\sqrt{2K_NR_N}}+o(\alpha^2d),
$$
where $R_N=\infty$ gives zero second-order term beyond the use of $d_{\rm B}$. The coefficients for every full-rank prefix are

| $N$ | $K_N$ | $R_N$ |
| --- | --- | --- |
| $5$–$6$ | $5$ | $175/3$ |
| $7$–$8$ | $3$ | $9/2$ |
| $9$ | $3$ | $63/32$ |
| $10$–$11$ | $3$ | $9/8$ |
| $12$ | $3$ | $1/2$ |
| $13$–$15$ | $9/4$ | $1377/676$ |
| $16$–$17$ | $9/4$ | $1017/676$ |
| $18$ | $3/2$ | $\infty$ |
| $19$–$26$ | $1$ | $\infty$ |
| $27$–$141$ | $1$ | $1$ |
| $142$ onward | $1/2$ | $\infty$ |

Let $x$ be a farthest point of $\{|r_i\cdot x|\le1:i\le N\}$ and set $K=\|x\|^2$. On the active set $I_x=\{i:|r_i\cdot x|=1\}$ use $s_i=(r_i\cdot x)r_i$, so $s_i\cdot x=1$. The restrictions of the $s_i$ to $x^\perp$ have zero in the interior of their convex hull. Indeed a nonzero tangent direction $h$ with all $s_i\cdot h\le0$ would make $x+th$ feasible for small positive $t$, with larger squared norm. This gives linear growth of the odd maximum away from the unit direction $p_*=x/\sqrt K$. Every optimizing registration of the raw traces is within $O(\alpha^2)$ of a farthest-point direction, by this local bound, compactness and uniform $O(\alpha^2d)$ even differences.

Use $a_i,b_i$ for the integer vector parts of the two gate factors, in units of $1/4$, and put
$$
L_i(m)=\tfrac18\big((a_i\cdot m)(b_i\cdot x)+(a_i\cdot x)(b_i\cdot m)\big),\qquad m\in x^\perp.
$$
For a unit mean direction $m$, the coefficient of $\alpha^2$ in the normalized gap $M_N/(2\|U_D-U_S\|)$ at this extremizer is the minimum over tangent shifts $h$ of
$$
\max_{i\in I_x}\big(s_i\cdot h+|L_i(m)|/(4\sqrt K)\big).
$$
The expansion follows from the quaternion even term and the freely oriented mean in the preceding section. The active signs are locally constant and inactive rows have a strict leading margin. The same compactness argument bounds tangent shifts along minimizing sequences. A prescribed tangent shift and mean direction are attained to the displayed precision by a common rotation of the two lifts.

By linear programming duality this minimum is $\Psi_x(m)/(4\sqrt K)$, where
$$
\Psi_x(m)=\max_{\lambda_i\ge0,\ \sum_{i\in I_x}\lambda_i s_i=x/K}
            \sum_{i\in I_x}\lambda_i|L_i(m)|.
$$
Dotting the constraint with $x$ gives $\sum_i\lambda_i=1$. A dual vertex has at most three independent active rows. Duplicate odd rows can carry different even forms, so at each row in a dual support one takes the maximum over the forms belonging to that row. The unit set $\{\Psi_x(m)\le1\}$ is a centrally symmetric intersection of slabs in $x^\perp$, obtained by choosing the signs of the forms in each dual vertex. Its squared radius is $R(x)$, taken as infinite when it is unbounded. Homogeneity gives $\min_{\|m\|=1}\Psi_x(m)=1/\sqrt{R(x)}$. Taking the largest $R(x)$ among the farthest odd points gives $R_N$. Multiplication by $2\|U_D-U_S\|=2\sqrt2d_{\rm B}+o(\alpha^2 d)$ gives the asserted formula.

In particular the second-order even contribution vanishes exactly when some farthest odd point has a common nonzero tangent kernel for all forms with positive weight in at least one feasible dual vector. The weights are nonnegative, so a zero dual objective forces every such form to vanish on that vector. A form on a repeated row can impose a new condition even when the odd geometry and its feasible dual weights are unchanged.

The finite calculation intersects triples of signed odd planes and retains feasible points of maximal squared norm. For each such point it solves the dual weight equations on independent supports of sizes one through three, expands the absolute values and intersects pairs of the resulting slab boundaries in the tangent plane. The linear forms, intersections and squared norms are rational. A rank below two for the mean constraints gives $R(x)=\infty$. The phase signs at the actual zeros are enclosed by interval arithmetic with RH as input. The replay also solves the tangent inequalities at the selected radii and checks the sharp raw witnesses on both intrinsic single-join orders at two short scales. The preceding full-panel argument covers all later addresses. [Actual-zero gate convention](appendix-g-matched-clock-prime-readouts.md#inversion-odd-traces-at-actual-zeros)

At $N=26,27$ the only farthest odd direction up to sign is $e_3$. Through $26$ its mean constraints reduce to $|m_x-m_y|\le1$. Address $27$ repeats the signed axial odd row of address $7$ and adds $|m_x+m_y|\le1$. In the mean plane this gives $R_{27}=1$. Thus the sharp gap increases by $\alpha^2d/\sqrt2+o(\alpha^2d)$ between these two prefixes even though the odd gap is the same.

#### A single registration for both comparisons

Now use one common rotation for the double return and both single returns together. Minimize the larger of the two raw panel gaps. Every prefix containing the first $142$ addresses has joint optimum
$$
4d_{\rm B}+\alpha^2d+o(\alpha^2d).
$$
The joint odd optimum at the same prefixes is $4d_{\rm B}+o(\alpha^2d)$. The two comparison differences have norms $\sqrt2d_{\rm B}+o(\alpha^2d)$. Their unit directions have inner product $o(\alpha^2)$ by the common chord-frame expansion. Their normalized mean directions both tend to the normal of their plane up to sign.

The farthest odd points for $K_N=1/2$ have exactly two nonzero coordinates of magnitude $1/2$. This is the equality case of $\|x\|^2\le\|x\|_\infty\|x\|_1$. To make both odd gaps leading-order optimal, the two directions must approach orthogonal diagonals of the same coordinate plane. Diagonals from different coordinate planes have inner product of magnitude $1/2$. A common rotation can place both actual directions within $o(\alpha^2)$ of the prescribed orthogonal pair, since their inner product is $o(\alpha^2)$. Both mean directions then tend to the remaining coordinate axis.

For either diagonal $p$, the odd active rows are the two doubled coordinate rows and rows whose two signed in-plane coefficients are those of $\sqrt2p$. A doubled row has zero even part. An active pair containing a scalar unit also has zero leading even term. If both factors are half units, their in-plane imaginary signs agree after division by their respective scalar signs. Their imaginary signs in the normal coordinate either cancel or give an axial coefficient of magnitude one in the row. In the first case the even term cancels. In the second case the two factors agree up to sign and the row is a signed corner. Call this a square corner, since its trace is a signed square. Substituting $m$ along the normal coordinate into the bilinear formula gives normalized even coefficient $\sqrt2/4$ at such a corner. All odd inactive rows have a strict leading margin. The common placement along the two diagonals therefore yields the claimed upper bound.

The actual addresses $48,82,88$ supply three distinct square corner classes up to overall sign. For any coordinate plane, the four possible classes partition into two pairs, one for each diagonal line. In each pair the two signed rows have opposite normal coefficients. With three classes present, one of the two comparison directions has both of its square corners present. Near the joint leading optimum each direction is within $O(\alpha^2)$ of its limiting diagonal, by the same linear growth argument. At the diagonal with both corners, a tangent shift $h$ adds opposite signed contributions $h_k,-h_k$ to the two active gaps, where $k$ is the normal coordinate. The even term of each is $\sqrt2/4$ at the normalized scale. The larger gap has second-order coefficient at least $\sqrt2/4$. Multiplying by $2\sqrt2d$ gives the lower bound $\alpha^2d$. This calculation uses one common registration throughout and is compatible with the common finite clock record of the three routes.

For $22\le N<142$ the joint raw and odd gaps are both $4d_{\rm B}+o(\alpha^2d)$. All four signed corner classes and the doubled $x,y$ rows are already present. A unit direction $p$ with $\max_i|r_i\cdot p|<\sqrt2$ has $\|p\|_1<\sqrt2$ and $|p_x|,|p_y|<1/\sqrt2$. The bound $\|p\|^2\le\|p\|_\infty\|p\|_1$ forces $|p_z|>1/\sqrt2$. Bessel's inequality precludes this for both directions of an orthogonal pair. Replacing the actual pair by its Gram–Schmidt orthogonalization changes its readings by $o(\alpha^2d)$ and gives the lower bound. For the upper bound put the first direction on $(1,1,0)/\sqrt2$ and the second on $e_3$ to within $o(\alpha^2)$. The second direction has a strict leading margin because the doubled $z$ row is absent. The mean at the first comparison tends to $(1,-1,0)/\sqrt2$ up to sign, so all its active even terms vanish at leading order by the earlier full-panel calculation. Before address $22$, aligning the pair with $e_1,e_3$ gives a smaller leading maximum, since neither corresponding doubled row has appeared. Thus address $142$ is the first to reach the joint full-panel expansion including its positive second-order term.

### Early prime gaps in a single three-return frame {#ou-rh-waist-one-join-joint-early}

Consider both sharp-position single-join comparisons in one unknown common $SO(3)$ frame. For the following prefixes, the minimum of the larger raw gap is
$$
J_N=2\sqrt2\,t_Nd_{\rm B}+\frac{c_N}{\sqrt2}\,\alpha^2d+o(\alpha^2d).
$$

| $N$ | $t_N$ | $c_N$ |
| --- | --- | --- |
| $1$ | $0$ | $1$ |
| $2$–$4$ | $1/2$ | $1/\sqrt2$ |
| $5$–$6$ | $(4+\sqrt5)/11$ | $(501+139\sqrt5)/1331$ |
| $7$ | $2/3$ | $2/3$ |
| $8$–$11$ | $2/3$ | $41/54$ |
| $12$ | $t_{12}$ | $c_{12}$ |
| $13$–$21$ | $1$ | $1$ |

At leading order let $p,q$ be the two orthogonal unit difference directions, and take $m=p\times q$ as the common mean direction up to sign. The actual inner product of the two unit differences is $o(\alpha^2)$, so the orthogonalization costs $o(\alpha^2d)$ in the raw gaps. The odd minimax $t_N$ is the least possible maximum of $|r_i\cdot v|$ for $v=p,q$ and $i\le N$. At a leading optimizer with $t_N>0$, an active row with signed row vector $s$ has rotational gradient $g=v\times s$. Write $B_i(v,m)=(a_i\cdot m)(b_i\cdot v)+(a_i\cdot v)(b_i\cdot m)$ using the integer vector parts of the gate factors. In the units of $c_N$ the correction is the minimum of $\max(g\cdot h+|B_i(v,m)|/8)$ over $h\in\mathbb R^3$. A rotation vector $\alpha^2h/4$ realizes the shift. For the isolated optimizers below the active gradients contain zero in the interior of their convex hull. They bound the odd maximum's increase below by a positive multiple of angular displacement. Any raw minimizer therefore lies within $O(\alpha^2)$ of a leading optimizer, which justifies the tangent minimax. Overall sign changes of either direction and their exchange leave its value unchanged. [Actual-zero gate convention](appendix-g-matched-clock-prime-readouts.md#inversion-odd-traces-at-actual-zeros)

At address $1$ both differences can be put in the $xz$ plane, giving zero odd part. Any raw optimizer lies within $O(\alpha^2)$ of that plane for both directions. The pure $y$ factor then gives $|B_1(v,m)|/8=|v_z-v_x|$ to leading order. For an orthonormal basis of the plane the two squared values sum to $2$. Taking $p=e_1,q=e_3$ makes both equal to $1$. Thus a single raw address has a sharp joint gap $\alpha^2d/\sqrt2+o(\alpha^2d)$.

At addresses $2$–$4$ the first two rows bound four horizontal entries of the orthonormal pair. Bessel's inequality gives a sum of their squares at least one, so the least maximum is at least $1/2$. Equality forces all four moduli to be $1/2$. Up to line signs the directions are $(s/2,t/2,\pm1/\sqrt2)$ with $s,t\in\{-1,1\}$. At address $4$ the sum row requires $st=-1$. The four coordinate gradients sum to zero and affinely span $\mathbb R^3$. Equalizing the four affine expressions attains their average even coefficient. The four values of $|B_i|$ consist of two copies each of $4\sqrt2+4$ and $4\sqrt2-4$. Their average divided by eight gives $c_N=1/\sqrt2$.

At addresses $5,6$ suppose the largest odd reading is $t<1/\sqrt3$. The first two rows give $|x|,|y|\le t$ for each unit direction, so after choosing line signs each has $z>t$. The remaining two nonzero rows give $z-t\le s=x+y\le t$. At fixed $s$ the two horizontal coordinates satisfy $x^2+y^2\le t^2+(s-t)^2$. Hence $z^2\ge1-t^2-(z-2t)^2$, or $z\ge t+\sqrt{(1-3t^2)/2}$. For the two directions with vertical coordinates $z_1,z_2$ and sums $s_1,s_2$, the bound $|x-y|\le2t-s$ gives
$$
p\cdot q\ge z_1z_2+t(s_1+s_2)-2t^2
            \ge z_1z_2+t(z_1+z_2)-4t^2.
$$
Orthogonality then forces $t+\sqrt{(1-3t^2)/2}\le (\sqrt5-1)t$. Its sharp threshold is $t_*=(4+\sqrt5)/11$. Equality forces the two directions $(t_*,t_*-1,3t_*-1)$ and $(t_*-1,t_*,3t_*-1)$, which are feasible. The active rows on the first direction are $2,5$ and on the second $1,5$. The four gradients are affinely independent. In this order their balancing weights are $(a,b,a,b)$ with $a=4/11-\sqrt5/110$ and $b=1/2-a$. Equalization therefore attains the weighted average of the four even coefficients. At address $5$ that coefficient vanishes in both comparisons. At addresses $2$ and $1$ the coefficients are $(113+20\sqrt5)/121$ and $(17+18\sqrt5)/121$, respectively. The resulting value is $(501+139\sqrt5)/1331$.

At addresses $7$–$11$ all three unit coordinate rows are present. If their largest reading on the pair is $t<1/\sqrt2$, every coordinate modulus is positive and is at least $u=\sqrt{1-2t^2}$. For orthogonality, one coordinate product must balance the other two after an overall sign change. That product is at most $t^2$. The other two terms have sum at least $2tu$. Indeed both two-coordinate vectors have length at least $\sqrt{1-t^2}$. At that length their positive-quadrant arcs with coordinate cap $t$ have endpoints $(t,u),(u,t)$. The least dot product is attained at opposite endpoints, by minimizing a positive linear form over each arc. Thus $t^2\ge2tu$, which gives $t\ge2/3$. At equality the coordinate magnitudes of each direction are a permutation of $(1,2,2)/3$. The balancing product is in a coordinate of modulus $2/3$ on both vectors, and the other two coordinates have interchanged magnitudes. Imposing the actual sum and corner rows leaves one pair of lines, represented by $p=(1,-2,-2)/3$ and $q=(2,-1,2)/3$.

The coordinate gradients on $(p,1),(p,7),(q,2),(q,7)$ affinely span three dimensions and balance with weights $(1,2,1,2)/6$. Their even coefficients at $N=7$ are $(8,1,12,7)/9$. Address $8$ replaces the first coefficient by $13/9$ at the same signed gradient. The other retained gates through $11$ give no greater coefficient at an active gradient. The weighted averages give the two stated minima, attained by equalizing the four active expressions.

At address $12$ the two corner inequalities combine to $|x-z|+|y|\le t$ for each direction. Let $u$ be the unique positive root of $9u^4+6u^3+u^2+3u-2=0$ and put
$$
t_{12}=(1+2u^2)^{-1/2},\qquad
c_{12}=\frac{t_{12}^3(6u^2-u+3)(18u^4+6u^3+38u^2+9u+15)}
              {(3u+1)(54u^4+60u^2+u+15)} .
$$
For any $t<1$ the combined constraint implies $xz\ge(1-t^2)/2+|y|(t-|y|)>0$. Choose line signs with positive $x,z$. Orthogonality requires opposite $y$ signs. Write the unit directions as $(x,y,z)$ and $(X,-Y,Z)$ with $y,Y>0$, and let $A=x+z$, $D=|x-z|$. The dot product is at least
$$
F(Y)=\tfrac A2\sqrt{2-3Y^2+2tY-t^2}-\tfrac D2(t-Y)-yY.
$$
Indeed $|X-Z|\le t-Y$ and $X+Z=\sqrt{2(1-Y^2)-(X-Z)^2}$. The bound is concave on $[0,t]$ with $F(0)>0$. Thus orthogonality requires $F(t)\le0$, or $y/A\ge \sqrt{(1-t^2)/2}/t$.

Put $s=t-y$. The sum row gives $x\le s$ and the corner bound gives $z\le x+s\le2s$. Therefore $1-y^2=x^2+z^2\le5s^2$, so $y\le y_0=(5t-\sqrt{6-5t^2})/6$. Also $A^2\ge2(1-y^2)-(t-y)^2$. The function $y/\sqrt{2(1-y^2)-(t-y)^2}$ increases on $[0,t]$, so $y/A\le y_0/[3(t-y_0)]$. This last bound increases with $t$ while $\sqrt{(1-t^2)/2}/t$ decreases. Equating them with $u=\sqrt{(1-t^2)/2}/t$ gives the quartic above. Its positive root lies in $(1/3,1/2)$. At equality the directions are $p=t_{12}(1,3u,2)/(1+3u)$ and $q=t_{12}(u,-1,u)$. They are feasible and orthonormal. The upper bound on $y$ forces $x=s,z=2s$, and strict positivity of $F(Y)$ for $Y<t$ at equality forces $Y=t$. Thus the pair of minimizing lines is unique.

For the tangent minimax use the active readings $(p,4),(p,12),(q,1),(q,12)$. Write $H=54u^4+60u^2+u+15$. Their balancing weights have numerators
$$
\big(2u(3u+1)(6u^2-u+3),\ 2u(3u+1)(3u^2+u+2),\
 (5-3u)(6u^2-u+3),\ u(5-3u)\big)
$$
over $H$. They are positive. The determinant of the affine gradient system after dividing each gradient by $t_{12}$ has magnitude $H/(3u+1)^2$. Equalizing the four readings yields $c_{12}$. Here the first and third even coefficients divided by $t_{12}^3$ are $(u+1)(9u^2+3u+4)/(3u+1)^2$ and $(6u^2+2u+3)/(3u+1)$, respectively. The other two are zero. Address $5$ on $q$ has slack twice the third even coefficient at this shift, and the other active $y$ readings on $q$ have smaller even coefficients at the same gradient. This proves the upper bound at the dual value.

At addresses $13$–$21$ the doubled $y$ row and the two corners already give $|y|\le1/2$ and $|x-z|\le1-|y|$ for any direction with maximum at most one. It follows that $xz\ge |y|(1-|y|)$. Choose line signs with nonnegative $x,z$. If both directions have $|y|>0$, their horizontal dot product is at least $2\sqrt{x_1z_1x_2z_2}\ge\sqrt{|y_1y_2|}>|y_1y_2|$. If exactly one has $y=0$, the horizontal dot product is positive as well. Orthogonality therefore gives $y=0$ in both, and the two lines must be $e_1,e_3$. They attain maximum one. At these axes the two corners give maximal tangent gradient at least $\max(|h_z|+h_y,|h_x|-h_y)$, strictly positive for every nonzero shift. The active pure coordinate readout at address $2$ has zero gradient and even coefficient one. At zero shift all active coefficients through $21$ are at most one, by the gate factors. This proves $c_N=1$ throughout this interval.

### Joint position cost of minimizing both return angles {#ou-rh-waist-one-join-joint-position}

Keep the thin middle-axis geometry and the common direct reset clock. Write $\epsilon=\beta/\alpha$ and $\rho=\alpha\epsilon^{2/3}$. Let $\delta_{\rm w}=k_{\rm w}\epsilon^{2/3}$ and $\delta_{\rm h}=k_{\rm h}\epsilon^{2/3}$ be the two matching single-join splits, with bounded $k_{\rm w},k_{\rm h}$. Compare one double-route execution and both single-route executions. Let $J_{\rm pos}$ be the infimum of the maximum simultaneous distance over all three pairs and the full outward interval, with a common arrival and equal accumulated proper times at any prescribed finite set of observation times. Then
$$
J_{\rm pos}
=\mu\rho\,\max\{|k_{\rm w}|,|k_{\rm h}|,|k_{\rm w}+k_{\rm h}|\}+o(\rho).
$$
In particular both single routes attain their sharp individual relative-angle corrections at $k_{\rm w},k_{\rm h}\to1/2$. Their joint position cost is then $(\mu+o(1))\rho$. The individual comparisons with the double route each have position cost $(\mu/2+o(1))\rho$.

In the angular chart of the whole-route distance calculation, the three models go from $(-A,0)$ to $(0,B)$ through $(s,s)$, where $A,B\sim\alpha$. The double route has $s=0$ and traverses its middle leg there. The two single waypoints have opposite split signs, so the other two $s$ values are $+\alpha\delta_{\rm w}$ and $-\alpha\delta_{\rm h}$ up to reversal of both signs. The discrepancy in this model is $o(\rho)$ along each outer leg, and the latitude discrepancy is $O(\beta)=o(\rho)$.

Use a single parameter $u$ from $-A$ to $B$. On a route with displacement $s$, match $x=u$ before its waypoint and $y=u$ after it. The resulting point is
$$
P_s(u)=
\begin{cases}
(u,s(A+u)/(A+s)),&u\le s,\\
(s(B-u)/(B-s),u),&u\ge s.
\end{cases}
$$
At $u=s$ the two formulas agree. For each fixed $u$, $\|\partial_s P_s(u)\|$ is bounded by $A/(A+s)$ on the first branch and $B/(B-s)$ on the second. Both bounds are $1+O(\rho/\alpha)$. Integrating in $s$ gives simultaneous pairwise error at most $(1+o(1))|s_i-s_j|$ in the angular model. Insert a pause of the two single-route parameters at $u=0$ while the double route traverses its middle leg. The body metric gives $(\mu+o(1))(\max s-\min s)+o(\rho)$ after transferring the coupling to the actual routes.

For the lower bound, consider the time when the route with $s_{\max}$ passes its waypoint. Within $O(\rho)$ of that waypoint the other extreme route is within $o(\rho)$ horizontally of the incoming and outgoing rays through $(s_{\min},s_{\min})$ in directions $-e_1,e_3$. The distance from $(s_{\max},s_{\max})$ to their union is $s_{\max}-s_{\min}$. Points outside this neighborhood cannot improve that leading lower bound. The horizontal weight is $\mu+o(1)$. This argument applies even when one extreme is the double route, since its middle leg projects to a single angular point up to $o(\rho)$.

#### Exact least speed cap with finite clock observations

The coupling also holds to $o(\rho)$ at uniform arclength fractions. In the planar model the slope along either exterior axis is $O(\rho/\alpha)$, so the arclength to a point of parameter $u$ is $A+u+O(\rho^2/\alpha)$. The angular exponential chart changes the length by $O(\alpha^3)=o(\rho)$ on each long segment. The actual piece endpoints and the fractional interpolation add $o(\rho)$ by the whole-route model and the sectional length density $\mu+O(\beta^2/\alpha^2)$. Traversing the double middle leg adds $O(\beta)=o(\rho)$. Thus all three physical arclengths at parameter $u$ are $\mu(A+u)+o(\rho)$ uniformly, including the pause. Setting $u=-A+(A+B)t/\mathcal T$ verifies the claim.

Let $L_{\rm D}$ be the double length and $l_{\min}=\min(L_{\rm w},L_{\rm h})$ the shorter of the single lengths. The double length exceeds each by $(\lambda+o(1))\beta$. Put $v=L_{\rm D}/\mathcal T$, $f(a)=1-\sqrt{1-a^2}$ and $g(a)=f(a)/a$ for $a>0$. The exact least common speed cap allowing equal total proper times is
$$
V_* = g^{-1}\!\left(\frac{L_{\rm D}}{l_{\min}}g(v)\right).
$$
Jensen's inequality gives a double deficit at least $L_{\rm D}g(v)$. A route of length $l_{\min}$ below speed cap $V$ has deficit at most $l_{\min}g(V)$. To attain equality, let the double route run at constant speed $v$. Each single route of length $L_i$ moves at speed $g^{-1}(L_{\rm D}g(v)/L_i)$ and rests in the unused time. In each time cell assign it the length $L_i$ times the fraction of $\mathcal T$ occupied by the cell. Its deficit then equals the double deficit exactly on that cell. Each prescribed observation time can be made a cell boundary. Divide the movement equally between the beginning and end of the cell to preserve the specified first departure and first arrival. The schedules approximate uniform arclength fractions with arbitrarily small error under refinement, so the joint position coefficient is attained at this exact cap. Equality of the entire proper-time functions would force equal speeds almost everywhere and hence equal lengths.

Relative to the exact cap $V_{\rm bal}$ for the same double route and the two balanced splits, the cap satisfies
$$
V_*-V_{\rm bal}
=\frac{\mu}{\mathcal T}\alpha\epsilon^{4/3}\max(k_{\rm w}^2,k_{\rm h}^2)
o(\alpha\epsilon^{4/3}).
$$
The two long-leg angles are reconstructed from their log-clock fractions $1/2\pm\delta_i$. Their summed angle changes from its balanced value by $-\alpha\delta_i^2+o(\alpha\epsilon^{4/3})$, by expanding $\arccos(e^{-x})$ at the balanced fraction. The latitude and intrinsic length corrections are $O(\beta^2/\alpha)=o(\alpha\epsilon^{4/3})$. Taking the shorter single length therefore subtracts $\mu\alpha\epsilon^{4/3}\max(k_{\rm w}^2,k_{\rm h}^2)$ from its balanced value to this precision. The derivative of the exact cap formula with respect to that length tends to $-1/\mathcal T$.

#### Continuous clock error with finitely many moving intervals

At this exact cap, require first departure at $0$, first arrival at $\mathcal T$, equality of final proper times, and at most $J\ge2$ connected moving intervals per single route up to null sets. With $B=L_{\rm D}g(v)$, the smallest possible maximum pairwise error of the entire proper-time histories is exactly
$$
\frac{B}{2(J-1)}\left(1-\frac{l_{\min}}{\mathcal T V_*}\right).
$$
The position coefficient above remains attainable. At the cap the double speed is constant and the shortest route must move at $V_*$ or rest, by equality in the two cap bounds. Its total rest time is $\mathcal T-l_{\min}/V_*$. There are at most $J-1$ positive-duration rest intervals because the route departs immediately and first arrives at the prescribed end time. On each rest interval the proper-time difference with the double route varies at rate $f(v)=B/\mathcal T$. Its variation is at most twice the maximum history error, giving the lower bound. The same constraints with $J=1$ are infeasible for the shorter route.

For attainment use $J-1$ equal cells of duration $h=\mathcal T/(J-1)$. Each single route uses its constant moving speed $V_i=g^{-1}(B/L_i)$ for time $p_i h$, where $p_i=L_i/(\mathcal T V_i)$. Place half the motion at each end of a cell. Neighboring runs join across cell boundaries, giving $J$ runs. The deficit of each route agrees with the double deficit at every boundary. In the first half cell the signed double-minus-single deficit difference is nonpositive, with absolute value
$$
f(v)\min\!\left(\frac{1-p_i}{p_i}t,\frac{h}{2}-t\right),\qquad 0\le t\le h/2 .
$$
The second half is its time reflection with the opposite sign. The magnitude increases with the rest fraction $1-p_i$, so the largest pairwise difference is the largest double-minus-shortest magnitude, attaining the formula. Each arclength deviates from its uniform fraction by $O(\mathcal T V_i(1-p_i)/(J-1))=O(\beta/(J-1))$, which is $o(\rho)$ at the angle scale. In particular the sharp history error is asymptotic to $\mu\lambda\alpha\beta/((J-1)\mathcal T)$.

#### Best common return-angle correction under a joint position budget

Fix a dimensionless budget $R\ge0$ at this scale, in the sense $J_{\rm pos}\le(\mu R+o(1))\rho$. The least possible maximum of the two relative principal rotation angles is
$$
\frac{\alpha\beta}{2}\left[1+(-k+2k^4)\epsilon^{2/3}
    +o(\epsilon^{2/3})\right],\qquad k=\min\{R/2,1/2\}.
$$
To see this, a competitive route must pass within $O(\rho)=o(\alpha)$ of both double joins. The scaled split circle selects the matching reflection and gives $\delta=o(1)$. The individual whole-route lower bounds then force $|\delta|=O(\epsilon^{2/3})$. The joint lower bound permits only $\max(|k_{\rm w}|,|k_{\rm h}|,|k_{\rm w}+k_{\rm h}|)\le R+o(1)$. For each relative angle the squared transverse expansion gives the correction $F(k_i)=-k_i+2k_i^4$. Negative $k_i$ cannot improve the maximum because $F(k_i)>0$, while the balanced pair has zero correction. For nonnegative $k_i$ the budget bounds their sum by $R+o(1)$, so at least one is at most $R/2+o(1)$. The function $F$ decreases to its minimum at $1/2$ on the nonnegative axis. Taking both splits at $\min\{R/2,1/2\}$ attains the resulting lower bound under one common finite clock record.

If the speed cap is also limited to $V_{\rm bal}+(\mu/\mathcal T)\alpha\epsilon^{4/3}(C+o(1))$ for $C\ge0$, the same optimum holds with $k=\min\{R/2,\sqrt C,1/2\}$. The cap estimate gives $|k_i|\le\sqrt C+o(1)$ for both orders. The exact-cap construction attains the spatial and finite clock constraints for the two equal optimal splits.

### The exact joint acceleration cap at the angle scale {#ou-rh-waist-one-join-joint-acceleration}

Keep the same double route and the two matching single routes with bounded $k_i$ at the return-angle scale $\rho=\alpha\epsilon^{2/3}$. Impose an absolute tangential acceleration bound $A>0$ on each scalar speed, with free endpoint speeds and fixed first departure and arrival at $0,T$. Let $v=L_{\rm D}/T$, $l=\min(L_{\rm w},L_{\rm h})$ and $\Delta=L_{\rm D}-l$. Here $\Delta\sim\lambda\beta$ and $\Delta=o(v^2)$. Use $f(u)=1-\sqrt{1-u^2}$.

For a length $L$ and trial cap $V$, write $m=TV-L$, $a=\sqrt{2Am}$, and set
$$
\Phi_A(V,L)=\left(T-\frac aA\right) f(V)+\frac1A\int_{V-a}^{V} f(u)\,du .
$$
For short spans the exact least common cap $V_A$ with equal total proper time is the unique root near $v$ of
$$
\Phi_A(V_A,l)=Tf(v).
$$
In particular, with $m_0=(3v\Delta/\sqrt{2A})^{2/3}$, it satisfies
$$
V_A-v\sim \frac{m_0}{T},\qquad V_A-V_*\sim\frac{m_0}{T}.
$$
Both the sharp joint position coefficient and the selected return-angle corrections hold at this cap.

#### Maximum deficit under a cap

Given $V,L$ with $0<a<V$ and $a/A<T$, let $q(t)=V-u(t)$ for any admissible speed $u$. Its mass is $m$. The decreasing rearrangement of $q$ is $A$-Lipschitz on $[0,T]$. Indeed, for any two levels between its minimum and maximum, continuity and the speed bound along a crossing force a time of at least their separation divided by $A$ in the intervening strip. Applying this strip bound to the inverse distribution gives the Lipschitz estimate for the rearrangement.

The function $Q(t)=(a-At)_+$ has the same mass as $q$. Subtract the decreasing rearrangement of $q$ from $Q$. The difference is nonincreasing while $Q>0$ and is nonpositive afterwards. Its integral is zero, so every prefix integral is nonnegative. Thus $Q$ majorizes $q$, and strict convexity of $q\mapsto f(V-q)$ gives the bound $\int_0^T f(u)\le\Phi_A(V,L)$. Equality requires the same distribution of defects as $Q$. Such a defect has maximum $a$ and positive support of length $a/A$. An interior maximum would have a larger positive support by the Lipschitz bound on both sides. Hence the maximum is at an endpoint. The endpoint triangle is then a pointwise lower bound for the defect, and their equal masses give equality everywhere. Both endpoint choices realize $\Phi_A$.

On this range, differentiating at fixed $L$ gives
$$
\partial_V\Phi_A=\left(T-\frac aA\right)
 \left(f'(V)-\frac{f(V)-f(V-a)}{a}\right)>0.
$$
At fixed $V$, $\partial_L\Phi_A=(f(V)-f(V-a))/a>0$. Thus the shortest single route supplies the strongest cap bound. The double deficit is at least $Tf(v)$ by Jensen's inequality. At the root run the double route uniformly at $v$ and each single route at its own rooted cap with an endpoint triangle. Each caps at most at $V_A$ by the length monotonicity.

To locate the roots, put $V=v+s m_0/T$ for fixed $s>0$. Then $m\sim s m_0$ at $L=l$, with $a=o(v)$ and $a/A=o(T)$. Taylor expansion at $L/T$ gives the maximal deficit increase over $Tf(L/T)$ as $(1+o(1))\sqrt{2A}m^{3/2}/3$. This uses $\int Q^2=2\sqrt{2A}m^{3/2}/3$ and the squared mean term $m^2/T=o(m^{3/2})$. The double minus single uniform deficit is $(1+o(1))v\Delta$. Values of $s$ below and above one therefore bracket the root in the validity range of the exact formula. Strict cap monotonicity gives uniqueness, and $V_*-v\sim\Delta/T=o(m_0/T)$ gives the stated excess. The arclength history of each rooted schedule differs from its uniform fraction by at most $TV-L=O(m_0)=o(\rho)$. The joint arclength coupling already proved therefore gives the sharp position bound.

#### Continuous and finitely sampled clocks

Write $a_*=\sqrt{2A(TV_A-l)}$. At $V_A$, the least possible maximum pairwise accumulated proper-time discrepancy over the full interval is exactly
$$
E_A=\frac1A\int_{V_A-a_*}^{v}\big(f(v)-f(u)\big)\,du
\sim v m_0 .
$$
The shortest single route and the double must saturate both deficit bounds. Their forced speeds are the endpoint triangle profile and the constant $v$. With the triangle at departure, the double-minus-single accumulated deficit increases until the single speed reaches $v$, then decreases strictly to zero at $T$. This gives the integral and a strictly positive discrepancy at every interior time. The other triangle orientation gives its time reflection in absolute value. For attainment of the joint bound choose both triangles at departure. A shorter single route has a larger plateau speed, and its initial speed is lower when the lengths differ. Otherwise its entire speed profile would dominate the longer route's and their total deficits would differ. The two profiles thus cross once. Their equal total deficits imply that the longer route's accumulated deficit remains between that of the shortest and that of the double. The outer pair gives the joint maximum. Finally $V_A-v=o(a_*)$ and $f'(v)\sim v$ give the displayed asymptotic.

#### Sharp additional cap for fixed interior observations

Let $0<t_1<\cdots<t_n<T$ be fixed and nonempty. Put $\tau=\max(t_1,T-t_n)$ and let $V_{A,\mathbf t}$ be the least cap with exact equal accumulated proper times at all these observations and at arrival. Then
$$
V_{A,\mathbf t}-V_A
\sim \frac{3v\Delta}{2AT}\left(\frac1\tau-\frac1T\right).
$$
The angular and spatial coefficients are unchanged. The exact unsampled cap gives a strict discrepancy at every interior time.

For the upper bound select the longer of the two endpoint cells, of duration $\tau$. Choose a nonnegative Lipschitz function $\phi$ supported on that cell with integral one and $\int\phi^2=\tau^{-1}+o(1)$. Take it nearly constant, with a transition to zero at the inner cell boundary over a width tending to zero more slowly than $m_0$. Set $q_{\rm D}=(TV-L_{\rm D})\phi$. At trial caps $V-V_A=O(m_0^2/a_*)$, its total deficit exceeds $Tf(v)$ by
$$
\frac{m_0^2}{2}\left(\frac1\tau-\frac1T\right)+o(m_0^2).
$$
Indeed its defect has mean $(TV-L_{\rm D})/T$ and variance given by $\int\phi^2-1/T$. Taylor expansion at the mean speed gives half this variance in the deficit since $f''\to1$. In the exact maximal single deficit, the difference of $f'(V)$ and the secant slope across $[V-a,V]$ equals $a^{-1}\int_0^a(a-s) f''(V-s)\,ds=(1+o(1))a/2$. Throughout the trial cap window $a/a_*\to1$ and $a/A=o(T)$. Integrating the exact cap derivative therefore gives a lift $(1+o(1))Ta_*(V-V_A)/2$ above $Tf(v)$. Choose $V-V_A$ a fixed factor above $m_0^2(\tau^{-1}-T^{-1})/(Ta_*)$. Then every single endpoint triangle exceeds the double deficit and fits inside the selected cell. The baseline defect $(TV-L_i)\phi$ gives a smaller deficit than the double by pointwise comparison. Interpolation of the baseline and triangle gives exact equality and preserves the speed and acceleration bounds. Off that cell all speeds equal $V$. Hence the common clock samples and the sharp spatial precision hold.

For the lower bound consider an admissible cap in this trial range. The shortest single deficit must be at least $Tf(v)$, so its defect $q$ with mass $m\sim m_0$ has $\int q^2\ge(1+o(1))2\sqrt{2A}m^{3/2}/3$. Let $Q_0=\max q$ and $q_0=\min q\le m/T$. The minimum-to-maximum crossing and the Lipschitz bound give
$$
\int q^2\le Q_0m-\frac1A\int_{q_0}^{Q_0}(Q_0s-s^2)\,ds
=Q_0m-\frac{Q_0^3}{6A}+o(m^{3/2}).
$$
Writing the cubic as $P(Q_0)$, its loss from the maximum is $P(a)-P(Q_0)=(Q_0-a)^2(Q_0+2a)/(6A)$ for $a=\sqrt{2Am}$. It follows that $Q_0/a\to1$. Around a peak, the defect dominates the clipped line of slope $A$ on both sides. The longer side has mass at least $Q_0^2/(2A)=(1+o(1))m$. If the shorter side extends a distance $d$ from the peak, its mass is at least $Q_0d'-A(d')^2/2$ with $d'=\min(d,Q_0/A)$. Since only $o(m)$ mass is left, $d=o(a/A)$. The longer-side triangle is then wholly inside the corresponding endpoint cell and carries $(1+o(1))m$ of the defect.

Equality of the sampled deficits on that cell forces the double defect there to have mass $m_0+o(m_0)$ as well. To see this, expand the cell deficits around $V$. The difference of linear terms is $f'(V)$ times the cell mass difference, and the quadratic terms are $O(m_0^{3/2})$. Dividing by $f'(V)\sim v$ gives mass difference $O(\Delta)=o(m_0)$. Cauchy–Schwarz in the endpoint cell, whose duration is at most $\tau$, forces double variance at least $m_0^2(\tau^{-1}-T^{-1})+o(m_0^2)$. The exact lift of the shortest maximum deficit must cover half this variance to leading order. The derivative of $\Phi_A$ therefore gives the matching cap increment $m_0^2(\tau^{-1}-T^{-1})/(Ta_*)$. Since $a_*\sim\sqrt{2Am_0}$, this is the stated premium. The lower and upper bounds use the same fixed set of observation times, and all constructed arclength errors are $O(m_0)=o(\rho)$.

### Acceleration caps on a fine uniform clock grid {#ou-rh-waist-one-join-accelerated-mesh}

Keep the three routes at bounded return-angle splits, with scalar tangential acceleration bound $A$, free endpoint speeds, and arrival time $T$. Use $v=L_{\rm D}/T$, $\Delta=L_{\rm D}-\min(L_{\rm w},L_{\rm h})\sim\lambda\beta$, $m_0=(3v\Delta/\sqrt{2A})^{2/3}$, and ramp time $t_0=\sqrt{2Am_0}/A$. Let $\ell=T/n$ and require exact equal accumulated proper times at every grid boundary. The sharp least common cap $V_\ell$ has the following two asymptotic regimes:
$$
\begin{aligned}
V_\ell-V_A&\sim \frac{3v\Delta}{2AT\ell}
&&\text{if }t_0\ll\ell\ll T,\\
V_\ell-v&\sim \frac{9v\Delta}{A\ell T}
&&\text{if }\frac{\sqrt{v\Delta/T}}{A}\ll\ell\ll t_0 .
\end{aligned}
$$
Here $V_A$ is the exact least cap for equal totals. Both regimes attain the sharp joint position coefficient at scale $\rho=\alpha\epsilon^{2/3}$ and preserve the chosen return angles.

#### Cells longer than the acceleration ramp

Use the fixed-observation construction in the first cell, with the double speed defect nearly flat there and tapering over a width of order $t_0$. It has total mass $m_0(1+o(1))$, squared integral $(1+o(1))m_0^2/\ell$, and slope $o(A)$. The single endpoint triangles fit in the cell. At $V-V_A=O(m_0^2/(Ta_*\ell))$, where $a_*=\sqrt{2A(TV_A-l_{\min})}$, the single maximal deficit lifts by $(1+o(1))Ta_*(V-V_A)/2$, and the double incurs extra deficit $(1+o(1))m_0^2/(2\ell)$. The same interpolation gives exact agreement on every later cell as well. This cap increment is $o(m_0/T)$ because $t_0\ll\ell$. The concentration argument for a near-maximal shortest defect again places all but $o(m_0)$ of its mass in an endpoint cell. Equality of the deficit integrals there transfers that mass to the double defect, so Cauchy–Schwarz gives the matching lower bound. The progress adjustment is $O(m_0)=o(\rho)$.

#### A sharp single-cell inequality

If $p\ge0$ is $A$-Lipschitz on a cell of duration $\ell$, then
$$
\int (p-\bar p)^2\le\frac{2A\ell}{9}\int p .
$$
Normalize the cell and slope bound to one, and denote the normalized mass by $r$. For $r\le1/2$, the endpoint triangle majorizes any such profile with the same mass. This gives variance at most $2\sqrt2\,r^{3/2}/3-r^2$. After division by $r$ its maximum is $2/9$ at $r=2/9$. For $r\ge1/2$, the variance is at most $1/12$ by integrating the squared Lipschitz bound on all pairs of times. Dividing by mass gives at most $1/6$. Equality in the sharp bound is realized by an endpoint triangle of height $2A\ell/3$ and a zero plateau.

#### Cells shorter than the acceleration ramp

For the lower bound it suffices to consider caps in the asserted upper range. The speed defects from $V$ then have mass $O(v\Delta/(A\ell))$ and, by the slope bound, maximum $O(\sqrt{v\Delta/\ell})=o(v)$ in the thin regime. On each cell let $p=V-u_{\rm S}$ and $q=V-u_{\rm D}$. Equality of the cell deficits and Taylor expansion about each mean give
$$
\ell(\bar p-\bar q)\le \frac{1+o(1)}{2v}\int(p-\bar p)^2 .
$$
For a positive mean difference, the difference of the two uniform-speed deficits is at least $(1+o(1))v\ell(\bar p-\bar q)$, and the double variance is nonnegative. For a nonpositive difference the inequality holds directly. The errors are uniform over cells. Sum this bound for the shortest single route and apply the sharp variance estimate. This gives $\Delta\le (1+o(1))A\ell(TV-l_{\min})/(9v)$ and the required lower bound.

For attainment take $N$ consecutive active cells starting at departure, where $N$ is the next odd integer above $(1+\eta)81v\Delta/(2A^2\ell^3)$ for a fixed $\eta>0$. The hypotheses give $N\to\infty$ and $N\ell=o(T)$. Put $d=2A\ell/9$ and give the double defect the value $d$ throughout those cells. On the next cell taper it linearly from $d$ to zero. Use zero defect thereafter. Set $V=v+d(N+1/2)\ell/T$ so the double has the exact prescribed length.

For each single route choose a height $a$ and use defect $b+(a-At)_+$ in the first cell, with $b$ chosen to match exactly the double deficit there. Alternate with its time reflection, so neighboring cells have continuous speeds. The permitted heights range from $0$, giving $b=d$, to a unique $a_{\max}$ for which $b=0$. The latter satisfies $a_{\max}=(2/3+o(1))A\ell$ by comparing mean defects with the cell clock equation. The matching plateau $b$ varies continuously in $[0,d]$. After the odd number of cells the single defect ends at $b$. In the taper cell let it rise from $b$ to $d$ and return to $b$ at slope magnitude $2d/\ell$, then fall to zero at slope $d/\ell$. This fits the cell exactly and has the same defect distribution as the double's linear taper. Levels below $b$ are crossed once at speed $d/\ell$, and levels above $b$ twice at speed $2d/\ell$. Hence the taper matches both lengths and clocks exactly.

At $a=0$ the two lengths coincide. At $a_{\max}$ the positive variance in each active cell gives single-minus-double defect mass $(1+o(1))2A^2\ell^3/(81v)$. This follows from the exact clock equation, the variance $4A^2\ell^3/81$ of the limiting triangle and $f'(V)\sim v$. Thus at $a_{\max}$ the total length reduction exceeds $\Delta$ for sufficiently short spans. By continuity choose a height separately for each single route to give its exact length. Every cell clock then agrees exactly. Letting $\eta$ decrease to zero proves the upper coefficient $9$.

Each completed cell changes a relative progress by at most $O(A^2\ell^3/v)$ in the construction, and each partial cell by $O(A\ell^2)$. Thus the two single progress functions differ from the double by $O(\Delta+A\ell^2)=o(\rho)$ uniformly. Using the double progress as common time parameter preserves the uniform-arclength coupling and hence the sharp joint spatial tolerance.

#### Bounds when the cell and ramp times are comparable

At $\ell/t_0\to c\in(0,\infty)$, the unsampled bound and the single-cell inequality give $\liminf T(V_\ell-v)/m_0\ge\max(1,3/c)$. The same alternating-cell construction with a fixed odd $N>27/(4c^3)$ gives $\limsup T(V_\ell-v)/m_0\le4c^2(N+1/2)/9$, since $A^2t_0^3=6v\Delta$.

In this regime the lower limit is strictly greater than one. If a subsequence attained one, the shortest defect would saturate the unsampled quadratic bound, while the double defect would have squared integral $o(m_0^{3/2})$. The near-extremal concentration argument places all but $o(m_0)$ of the shortest mass within an interval of length $O(t_0)$ adjacent to an endpoint. Enlarge it to the first or last fixed number of grid cells. The sampled clock equality transfers $m_0+o(m_0)$ to the double on their union. Cauchy–Schwarz there gives squared integral of order at least $m_0^2/t_0$, a contradiction.

The lower limit is also strictly greater than $3/c$. To verify this, normalize cells to length one and defects to units $A\ell$. The total mass of either defect is bounded. The sum of the absolute differences of the cell masses tends to zero. This follows from the cell clock equation expanded at $V$ and the factor $A\ell/f'(V)=o(1)$ between scaled quadratic energy and scaled mass. Both normalized defects have bounded heights by their mass and slope bounds. Hence their squared cell means make only an $o(1)$ contribution to the total squared difference. Attaining $3/c$ would force the sum of the double's within-cell variances to tend to zero, because the shortest route already needs the entire sharp single-cell bound for its squared gain. Some cell must have a shortest defect mass bounded below. Otherwise the endpoint-triangle variance estimate gives total variance at most a constant times the total mass times the square root of the largest cell mass, tending to zero. The double mass is therefore bounded below on such a cell as well. On unit cells the common Lipschitz bound upgrades vanishing variances to uniformly vanishing deviations from the means. Continuity then makes neighboring cell means uniformly close. For every fixed number of adjacent cells on the longer side, their masses are bounded below by the same positive constant up to $o(1)$. This contradicts the bounded total mass. The exact coefficient for fixed positive $c$ remains a separate optimization.

### Two-cell improvement in the finite-mesh acceleration problem {#ou-rh-waist-one-join-mesh-tail}

Use the double route, the two single routes and the acceleration normalization above. Write $a_0=At_0$, so that $a_0t_0=2m_0$ and $a_0^2t_0=6v\Delta$. Fix a ratio $\ell/t_0\to c>0$ as the span shrinks. The mass of the normalized double defect is $M=T(V-v)/(2m_0)$. For the shortest single, exact sampled clocks give equality of the normalized mass on each cell to leading order, and the integral of its squared defect minus the double's squared defect tends to $1/3$.

For $c\ge(25/4)^{1/3}$ let $M_1(c)$ be the smaller root of
$$
G_1(M,c)=\frac{(2M)^{3/2}}3-E(M,c)=\frac13,\qquad
E(M,d)=b^2d-\frac{2b^3}3,\qquad b=d-\sqrt{d^2-2M}.
$$
This is the smallest feasible mass in the limiting single-endpoint-cell problem. Write $D_-(c),D_+(c)$ for the lower and upper limits of the optimal normalized mass $T(V_\ell-v)/(2m_0)$ at fixed $c$. For every such finite $c$,
$$
D_+(c)<M_1(c).
$$
As $c\to\infty$, both limits satisfy
$$
D_\pm(c)=M_1(c)-\frac{1}{32c^4}-\frac{5}{64c^5}+O(c^{-6}).
$$
The coefficient for $T(V_\ell-v)/m_0$ improves by $1/(16c^4)$ at this order. The limits in this statement first shrink the span at fixed $c$.

#### The endpoint-cell value and a two-cell construction

In normalized units the cell length is $c$ and the slope bound is one. For mass $M\le c^2/2$ the maximal squared integral in the endpoint cell is $(2M)^{3/2}/3$, by the endpoint-triangle majorization. For the double defect with an inner endpoint value zero, the minimum is attained by $\min(b,c-t)$, where $M=bc-b^2/2$. In fact a defect with this endpoint value is bounded above by $c-t$. The displayed profile minimizes $q^2-2bq$ pointwise under that bound and has the prescribed mass. The same upper and lower bounds apply to any single occupied cell with both endpoints fixed to zero. The derivative of $G_1$ with respect to $M$ is $\sqrt{2M}-2b$. It vanishes at $b=2c/5$, $M=8c^2/25$, giving the maximum $4c^3/75$. This proves the threshold and root assertion.

Allow a value $u>0$ of the double defect at the first inner boundary. On the first cell use $q(t)=\min(b,c+u-t)$, and on the second use $q(c+s)=(u-s)_+$. For sufficiently small $u$, $q$ is continuous, $u<b$, and its total mass is $M=b(c+u)-b^2/2$. The single uses an endpoint triangle of mass $M-u^2/2$ in the first cell and a triangle with slopes $+1,-1$ of height $u/\sqrt2$ starting from zero at the second cell's left boundary. Its mass on the second cell is $u^2/2$. Thus the two cell masses agree separately. Their quadratic advantage is
$$
G_2(M,c,u)=\frac{(2M-u^2)^{3/2}}3+\frac{u^3}{3\sqrt2}-E(M,c+u).
$$
At fixed $M$, $\partial_d E(M,d)=-b^2$. In particular $\partial_u G_2(M,c,0)=b^2>0$. Choosing $u$ small at $M_1(c)$ gives a strict advantage above $1/3$. Continuity then permits a smaller $M$, also at the threshold where the two one-cell roots coincide.

For large $c$, write $b_0=b(M,c)$ and $a=\sqrt{2M}$ for $M$ near $M_1(c)$. Then $b_0\sim1/(2c)$ and $a\to1$. Uniformly for $u=O(c^{-2})$,
$$
G_2(M,c,u)-G_1(M,c)
=b_0^2u-\frac{a u^2}{2}+O(c^{-6}).
$$
This uses $\partial_d^2E(M,d)=2b(M,d)^2/(d-b(M,d))$ and the explicit cubic contribution of the second single triangle. Taking $u=b_0^2/a$ gives gain $b_0^4/(2a)+O(c^{-6})$. The derivative $\partial_MG_1(M,c)$ tends to one. By taking a mass within $O(c^{-6})$ above the root predicted by this gain, the strict margin needed for the following exact lifting is available.

#### Realizing exact sampled clocks and both single lengths

Any such pair of compact nonnegative normalized profiles with equal cell masses and quadratic advantage strictly above $1/3$ can be lifted. First scale both profiles by a common factor slightly below one and add small common nonnegative smooth interior bumps in each occupied cell. This gives a strict slope margin and a positive lower bound on the supports of two chosen correction bumps $h_j$, while keeping equal cell masses and strict energy advantage. Choose the perturbations small enough to preserve the desired cap bound. Rescale each cell to the actual ratio $\ell/t_0$ and let $q$ set the common cap by its exact double length.

For each single start from $p_\theta=(1-\theta)q+\theta p$, $0\le\theta\le1$. In cell $j$ add $r_j(\theta)h_j$ to its normalized defect. Its proper-time deficit relative to the double is computed using $f(s)=1-\sqrt{1-s^2}$ at the corresponding physical speeds. With zero correction, the linear terms cancel by equal cell masses, and the clock difference divided by the common time scale is $a_0^2\int_j(p_\theta^2-q^2)/2+o(a_0^2)$. The derivative with respect to $r_j$ is $-(1+o(1))a_0v\int_j h_j$, uniformly for corrections of size $O(a_0/v)$. This uses $a_0/v\to0$ and $f''(v)\to1$. Monotonicity gives a unique continuous correction of that size with exact clock equality. The chosen positive and slope margins preserve admissibility, and all later cells use zero defect.

At $\theta=0$ the corrections vanish. At $\theta=1$ the physical mass difference between the corrected single and the double is $(a_0^2t_0/(2v))(\int(p^2-q^2)+o(1))$. It exceeds $\Delta$ since $a_0^2t_0=6v\Delta$. Continuity therefore realizes each of the two required length differences separately with the same double profile and common cap. These controls differ from uniform arclength progress by $O(m_0)=o(\rho)$, which preserves the angle-scale position coefficient.

#### The matching large-$c$ lower bound

Normalize any competing schedules of bounded mass. Their normalized defect heights are bounded by the total mass and the unit Lipschitz bound. Expanding exact equality of the two cell clocks at the common cap and summing the absolute errors shows that their cell mass vectors differ in $\ell^1$ by $o(1)$ for each fixed $c$. More precisely the clock equation expresses each mass difference as $a_0/(2v)$ times the squared-integral difference plus an error whose total is $o(a_0/v)$. The prescribed length difference gives a total squared-integral advantage of $1/3+o(1)$. In the ensuing inequalities the cell masses can therefore be treated as equal after taking the shrinking-span limits at fixed $c$.

For large $c$ consider masses $M\le M_1(c)$. Let $x$ be a largest cell mass and $R=M-x$. Bounding the single's squared integral by the sum of its cell triangle values gives at most $(2\sqrt2/3)\,M\sqrt{x}$. Since the needed advantage is $1/3$, this forces $M,x\to1/2$ and $R\to0$ along near-minimal schedules as $c\to\infty$. Reflect the largest cell if needed so that it has a neighboring cell on its right. If the double's value at that boundary is $u$, its mass in the neighbor is at least $u^2/2$, so $u\le\sqrt{2R}$. Indeed $u\ge c$ would already force a mass at least $c^2/2$ there.

Within the largest cell the double is bounded above by $u+c-t$. The pointwise minimizer for its fixed mass $x$ is the corresponding clipped constant. If $b$ is its plateau and $0\le u<b$, its energy has derivative $-(b-u)^2$ with respect to $u$ at fixed $x$, as follows by differentiating $x=bc-(b-u)^2/2$. For larger $u$ the relaxed minimum is attained by a constant and has derivative zero. Since $b$ decreases with $u$, the energy saved from $u=0$ is at most $b(x,c)^2u$, where $b(x,c)=c-\sqrt{c^2-2x}$. The remaining single cells contribute a squared integral at most $(2R)^{3/2}/3$. The total advantage is therefore at most
$$
G_1(M,c)+b(M,c)^2\sqrt{2R}-(1-o(1))R
\ \le\ G_1(M,c)+\frac{1+o(1)}{32c^4}.
$$
The first inequality uses $R\to0$ and $\partial_MG_1\to1$ between $x$ and $M$. The second maximizes the quadratic in $\sqrt{2R}$ and uses $b(M,c)\sim1/(2c)$. Since $G_1(M,c)\le1/3$ and the advantage must reach $1/3$, the first inequality also forces $R=O(c^{-4})$ and hence $u=O(c^{-2})$.

For fixed $u$, retain the exact relaxed minimum of the double's largest cell at mass $M-R$. Its mass derivative is $2b$. Thus the sum of the two single triangle bounds minus this minimum is decreasing as $R$ ranges from $u^2/2$ to its actual value. Its derivative with respect to $R$ is $-\sqrt{2(M-R)}+\sqrt{2R}+2b$, which tends to $-1$ uniformly on this range. At $R=u^2/2$ the relaxed minimum on the largest cell is $E(M,c+u)-u^3/3$, because the missing second-cell triangle contributes $u^3/3$. The relaxed upper bound therefore equals $G_2(M,c,u)+(2-1/\sqrt2)u^3/3$. Since $u=O(c^{-2})$, maximizing the quadratic in the gain formula bounds the advantage by $G_1(M,c)+b_0^4/(2a)+O(c^{-6})$. This agrees with the constructive upper bound on the required mass to the stated precision.

Writing $b_1=b(M_1(c),c)$, the resulting mass improvement is
$$
\frac{b_1^4}{2\sqrt{2M_1(c)}\,\partial_M G_1(M_1(c),c)}+O(c^{-6})
=\frac{1}{32c^4}+\frac{5}{64c^5}+O(c^{-6}).
$$
Here $M_1(c)=1/2+1/(4c)+O(c^{-2})$ follows from $E(M,c)=M^2/c+O(c^{-3})$. Substituting $b_1=M_1(c)/c+O(c^{-3})$ and $\partial_MG_1=\sqrt{2M}-2b$ gives the second equality.

### The exact limiting variational problem at a fixed grid ratio {#ou-rh-waist-one-join-mesh-variational}

Fix $c>0$. Over finite grids of cells of length $c$, take nonnegative $1$-Lipschitz functions $p,q$ with free outer endpoint values, equal mass on every cell, and at least one whole cell on which both vanish. Require
$$
\int(p^2-q^2)\,dt\ge\frac13.
$$
Write $\mathcal M(c)$ for the infimum of their common total mass. Then the least physical cap with exact sampled clocks on the three routes satisfies
$$
\lim_{\mathrm{span}\to0,\ \ell/t_0\to c}\frac{T(V_\ell-v)}{2m_0}=\mathcal M(c).
$$
For fixed $c$, mass within $\varepsilon$ of the infimum is attainable with $O_c(\varepsilon^{-6})$ cells as $\varepsilon\downarrow0$. The function $\mathcal M(c)$ is locally Hölder continuous with exponent $2/3$.

#### Finite controls and strict energy margin

An extra cell can add arbitrarily small positive energy at vanishing mass cost. Take a triangle of height $h$ and slopes $+1,-1$ for $p$, and a triangle of height $h/2$ and slopes $+1/4,-1/4$ for $q$. Both have zero endpoint values when placed inside a cell of length $c>4h$. Both masses are $h^2$ and their squared-integral difference is $h^3/3$. Repeating these cells shows $\mathcal M(c)<\infty$ and gives a uniform mass bound on compact intervals of positive $c$. A single additional small triangle pair makes the energy requirement strict at arbitrarily small mass cost. Inserting a further zero cell preserves the required vacant cell.

A finite pair with strict energy margin lifts to exact physical clocks and both single lengths by the cellwise corrections above. Insert enough zero cells in the vacant cell to obtain the physical grid length. The first and last boundary profiles retain their positions. Dilation to the actual cell ratio and arbitrarily small positive and slope margins preserve the strict energy advantage. Thus the upper limit of the physical cap is at most $\mathcal M(c)$.

#### Truncating controls while preserving each retained cell mass

Consider normalized physical schedules along a sequence attaining the lower limit. Their masses are bounded by the upper construction. For the shortest single and the double, the summable clock expansion of the preceding section gives cell mass mismatch $o(1)$ in $\ell^1$ and total quadratic advantage $1/3+o(1)$. Dilation from the actual normalized cell length to $c$ and, if needed, scaling the amplitudes by a factor tending to one give slope bound one and preserve these limits.

Fix $0<\eta<c$ small and set $\zeta=\eta^2$ with $3\zeta<c$. Mark a cell at threshold $s$ if the supremum of at least one of its two defects exceeds $s$. When $s\le c$, such a cell contains a segment of length $s/2$ on which a defect is at least $s/2$. With both total masses bounded by a constant $M$, the number of marked cells is at most $8M/s^2$. Keep the maximal consecutive runs of cells marked at threshold $\zeta$ that contain a cell marked at threshold $\eta$. There are $O(M/\eta^2)$ such runs and $O(M/\zeta^2)$ retained cells. On discarded cells both defects are at most $\eta$, so the absolute squared-integral difference discarded is at most $2M\eta$.

At any cut between a retained run and a discarded cell, the two boundary values $u,v$ lie in $[0,\zeta]$ by continuity. Attach one repair cell of length $c$ toward the discarded side. Inside it, let the defects descend from $u,v$ to zero at unit slope. Their masses are $u^2/2,v^2/2$. Add a triangle of slopes $+1,-1$ to the profile with smaller mass once its descent is complete, with area $|u^2-v^2|/2$. The two descending pieces and the extra triangle fit, because the triangle has width at most $\sqrt2\zeta$ and can start at distance at most $\zeta$ from the cut. The repair cell has equal masses and zero values at its far endpoint. Its added mass is $O(\zeta^2)$ and its energy difference has size $O(\zeta^3)$. Reflect this construction at a left cut. Free endpoints of the physical grid retain their values.

Place the repaired runs together, with zero cells between them and a vacant cell in the grid. Preserve a retained initial run at the left endpoint and a retained final run at the right endpoint. The new profiles have total mass at most their original mass plus $O(M\zeta^2/\eta^2)$ and energy difference at least their original difference minus $O(M\eta+M\zeta^3/\eta^2)$. The number of cells is bounded by $O(M/\zeta^2)$ independently of the shrinking span. Pass to a subsequence of fixed finite grid length, adding zero cells if needed. The functions converge uniformly along a further subsequence by the common Lipschitz and height bounds. The mismatch on retained cells tends to zero, and the repairs agree in mass exactly. The limiting profiles therefore have exact cell mass equality and quadratic advantage at least $1/3-O(M\eta)$.

Use an extra triangle pair to restore the energy threshold at mass cost $O((M\eta)^{2/3})$. Letting $\eta\downarrow0$ proves $\mathcal M(c)$ is no greater than the physical lower limit. This supplies the matching bound. Applying the same truncation directly to exact finite near-minimizers eliminates the compactness step and proves the stated size bound. For bounded $M$ the mass excess is $O_c(\eta^{2/3})$ and the cell count is $O_c(\eta^{-4})$.

Finally, for $c'=\lambda c$ close to $c$, dilate time by $\lambda$ and multiply both amplitudes by $\min(1,\lambda)$. The new pair has slope bound one and exact cell mass equality. Its mass changes by $O(|c'-c|)$ and the energy shortfall below $1/3$, if any, is $O(|c'-c|)$. Repair that shortfall with a triangle pair of mass $O(|c'-c|^{2/3})$. The argument in both directions gives local Hölder continuity.

For every positive integer $k$, $\mathcal M(kc)\le\mathcal M(c)$. Insert a stretch of zero cells long enough to make the fine-grid count a multiple of $k$ and to contain an entire group of $k$ consecutive cells in the grouping from the left endpoint. The grouped masses still agree, and both total mass and energy remain the same.

#### The size of the fine-grid correction

As $c\downarrow0$, the limiting value satisfies
$$
\frac{3}{2c}+\frac{c^2}{1944}\ \le\ \mathcal M(c)\
\le\ \frac{3}{2c}
+\frac4{81}\left(\frac56-\frac1{3\sqrt2}\right)c^2+O(c^5).
$$
In particular the finite-grid correction above the leading fine-grid value has order $c^2$.

Divide both time and deficit by $c$. The grid now has unit cells, common total mass $B=\mathcal M(c)/c^2$ at the infimum and required energy $D=1/(3c^3)$. Let $d=2/9$. For a cell of common mass $r$ define its loss as $dr-\int(p^2-q^2)$ in these units. The sharp cell variance estimate bounds this below by
$$
\operatorname{Var}(q)+
\begin{cases}
r(\sqrt r-\sqrt d)^2,&0\le r\le1/2,\\
dr-1/12,&r\ge1/2.
\end{cases}
$$
All cell losses are nonnegative. A cell with mass in $[d/4,3d/4]$ contributes loss at least $d^2/256$, using $\sqrt3/2<7/8$. If all masses are at most $d/4$, then the variance bound gives total energy at most $3dB/4$, so the total loss is at least $D/4$. Otherwise, in the absence of an intermediate mass, there are adjacent cells whose masses differ by at least $d/2$. This follows by passing from an active cell to a vacant one. In a unit cell whose endpoint value differs from its mean by $e$, the Lipschitz bound gives variance at least $\int_0^e(e-t)^2\,dt=e^3/3$, since $e\le1$. At the shared endpoint the two deviations sum to at least $d/2$. Their variances consequently sum to at least $d^3/96=1/8748$. For $D\ge1$ all three cases give total loss at least $1/8748$. Hence $B\ge D/d+1/1944$.

For the upper bound take an odd number $N$ of active cells. Put the double at constant defect $r$ on those cells. The single alternates endpoint triangles of height $\sqrt{2r}$, so its last value is zero. The gain on each active cell is $g(r)=(2r)^{3/2}/3-r^2$. In the next cell let the double descend from $r$ to zero at unit slope. The single there takes an interior triangle of height $r/\sqrt2$ and slopes $+1,-1$. Both masses in that cell are $r^2/2$, and its energy gain is $-Kr^3$, where $K=(1-1/\sqrt2)/3$. Appending a zero cell makes the pair admissible.

Choose $N$ to be the nearest odd integer to $(D+Kd^3)/g(d)$. Since $g(d)=d^2$ and $g'(d)=d$, one can solve $Ng(r)-Kr^3=D$ with $r=d+O(D^{-1})$ for large $D$. All profiles then fit in their cells. The excess mass above $D/d$ is
$$
N\bigl(r-g(r)/d\bigr)+r^2/2+Kr^3/d
=d^2(1/2+K)+O(D^{-1}).
$$
The first term is $O(D^{-1})$ since $r-g(r)/d$ vanishes to second order at $d$. Multiplying by $c^2$ gives the asserted upper bound.

#### A certified finite-dimensional approximation

At fixed $c$ the infimum can be approximated by a finite quadratic optimization over piecewise-linear profiles. Start with the $N=O_c(\varepsilon^{-6})$ cells from the truncation bound. In each cell linearly interpolate on a uniform mesh of spacing $h=c/K$, with even $K$. The interpolation has slope bound one and uniform error at most $h$. Multiply both interpolants by $1-8h/c$ for sufficiently small $h$. Their mass difference in a cell has magnitude at most $2ch$. Add to the smaller-mass interpolant an appropriate multiple of the tent $\min(t,c-t)$ in local cell coordinates. This tent has integral $c^2/4$, so its coefficient is at most $8h/c$. The correction preserves nonnegativity, matches each cell mass, and keeps slope at most one. It vanishes at cell boundaries and leaves the common zero cell vacant. The midpoint is a mesh node.

For uniformly bounded total mass, all heights are bounded in terms of $c$. These operations change mass and energy by at most $C_cNh$. An energy shortfall can be filled with the same two triangles used above, with height rounded up to a multiple of $h$ so all breakpoints are mesh nodes. This adds mass at most $C_c((Nh)^{2/3}+h^2)$ and uses at most one extra cell. Append a zero cell if necessary. Taking $h$ sufficiently small compared with $\varepsilon^{3/2}/N$ gives total mass error at most $\varepsilon$.

At fixed mesh size and cell count, the nodal heights satisfy linear nonnegativity, Lipschitz, and trapezoidal mass-matching constraints. The energy condition is quadratic because on a mesh interval with endpoint values $u,v$, the squared integral is $h(u^2+uv+v^2)/3$. The required vacant cell is a finite choice of linear zero constraints. The objective is the linear total mass. For algebraic $c$ and tolerance, real polynomial optimization over these finitely many cases therefore gives a certified interval for $\mathcal M(c)$ of prescribed width.

#### An explicit enclosure at ratio two

The normalized cap mass satisfies $0.77557\le\mathcal M(2)<0.776228$. For the lower bound it suffices to exclude mass $M=77557/100000$. A smaller feasible mass could be increased to $M$ by inserting a cell with the same interior triangle on both routes into a common zero stretch and retaining a vacant cell. Let $x$ be the largest cell mass, $R=M-x$, $A(r)=(2r)^{3/2}/3$ and $g(r)=A(r)-r^2/2$. The endpoint-triangle and Cauchy–Schwarz bounds give a gain at most $g(r)$ per cell. Since $g(r)/r$ is increasing up to $M$, the total gain at $R\ge1/5$ is bounded by $Mg(M-1/5)/(M-1/5)<1/3$.

Reflect so that the largest cell has a right neighbor. If the double's value at the join is $u$, the neighbor's defect dominates $(u-s)_+$ in its local coordinate $s$. Since $M<1$, this gives $u^2/2\le R$ and a compulsory neighboring energy of at least $u^3/3$. Let $Q(x,u)$ be the relaxed minimum double energy for mass $x$ in the largest cell under the ceiling $u+2-t$. It equals $x^2/2$ for $u\ge x/2$. Otherwise the minimizer is the clipped constant $\min(b,u+2-t)$, with
$$
x=2b-(b-u)^2/2,\qquad
b=2+u-\sqrt{4+4u-2x},\qquad
Q(x,u)=b^2(2+u)-2b^3/3-u^3/3.
$$
This profile minimizes $z^2-2bz$ pointwise under the ceiling. Write $H(x,u)=Q(x,u)+u^3/3$. For $0\le u<x/2$ its $u$ derivative is $u^2-(b-u)^2=b(2u-b)$, using the mass constraint. The level $b$ decreases with $u$, so the minimum is at $u_0(x)=4-\sqrt{16-2x}$, where $b=2u_0$. For $u\ge x/2$ the function is increasing. Consequently
$$
L(x,U):=\min_{0\le u\le U}H(x,u)=H(x,\min(U,u_0(x))).
$$
This is increasing in $x$ because $Q$ increases with mass at fixed $u$. It is decreasing in $U$ because the minimization interval grows. Summing the single's bounds $A(r)$, using $\sum_{j\ne j_{\max}}r_j^{3/2}\le R^{3/2}$, and subtracting the compulsory double energy bounds the gain on $R\in[l,h]$ by
$$
A(M-l)+A(h)-L(M-h,\sqrt{2h}).
$$
The exact replay covers $[0,1/5]$ by $635$ rational intervals and bounds every displayed upper bound strictly below $1/3$. For a square root of a rational $z\ge0$ it uses endpoints $k/S,(k+1)/S$ with $S=2^{100}$ and $k=\operatorname{isqrt}(\lfloor z S^2\rfloor)$. At the minimizing $u$ the replay encloses $u$ and $b$ in rational intervals $[u_-,u_+]$ and $[b_-,b_+]$ and uses $b_-^2(2+u_-)-2b_+^3/3$ as a lower bound on $L$.

For the upper bound, use the two-cell profiles at $M=194057/250000$ and $u=281/2000$. The replay gives $G_2(M,2,u)-1/3>1.58\cdot10^{-7}$. The strict margin and continuity allow a slightly smaller mass. The exact sampled-clock lifting above applies with that margin and preserves the two single lengths and the common double length and cap in the shrinking-span limit.
