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
