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
