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
