# G.12.2 Equal-Time Tip Corners and Joint Readouts

Near a tip the normal and actual metrics scale differently. The constructions below build equal-time intrinsic routes in that regime and derive the transport and clock readings that distinguish them. [Regular-latitude analysis](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

## The obstruction to tilted joins away from the waist {#ou-body-intrinsic-nonwaist-obstruction}

`ARGUED` Consider shrinking intrinsic three-leg routes converging to a regular latitude $\lambda_0$ of the body. Require both joins to be right in the actual and round normal metrics, and require the endpoint normal overlap to be the full product of the three consecutive overlaps. If the leading middle leg is angular and both leading outer legs have nonzero meridional components, then $\lambda_0=0$. A strictly feasible tangent length bracket alone can occur away from the waist, so it is necessary to retain both right-join equations beyond their tangent limits.

The actual and normal metrics have the forms $a_i^2d\lambda^2+r_i(\lambda)^2g_{S^2}$, with $(a_1,r_1)=(h,h\cos\lambda-1/2)$ and $(a_2,r_2)=(1,\cos\lambda)$. At the first join vertex $B$, use angular geodesic coordinates on the unit sphere and write $(\delta_A,y_A)$ and $(\delta_C,y_C)$ for the latitude and angular increments toward $A,C$. Use a scale $\epsilon$ with $\delta_A/\epsilon$ tending to a nonzero limit, $\delta_C=o(\epsilon)$ and $|y_C|/\epsilon$ tending to a positive limit. Both right conditions imply $y_A\cdot y_C=o(\epsilon^2)$.

Let $k_i=a_i^2/r_i^2$ and $\Gamma_i=-r_i r_i'/a_i^2$. For the logarithm of a geodesic with coordinate increment $(\delta,y)$, the latitude component is $\delta+\Gamma_i|y|^2/2+O(\epsilon^3)$ and the angular component is $y+(r_i'/r_i)\delta y+O(\epsilon^3)$. Divide each right-join inner product by $r_i^2$ and subtract the normal equation from the actual one. The common leading angular dot product cancels. Its correction is $o(\epsilon^3)$ by the leading right angle. Since $\delta_C=o(\epsilon)$, the remaining relation is
$$
0=(k_1-k_2)\delta_A\delta_C
  +\tfrac12(k_1\Gamma_1-k_2\Gamma_2)\delta_A|y_C|^2+o(\epsilon^3).
$$
Dividing by $\delta_A$, and using $k_1>k_2$, yields
$$
\delta_C=-\frac{\sin\lambda_0}{2(h/r_1(\lambda_0)+\sec\lambda_0)}|y_C|^2+o(\epsilon^2).
$$
At the other join $C$ the same computation applies with the nonzero meridional outer leg toward $D$ and the middle step toward $B$. The angular length $|y_C|$ is the same in either direction. The latitude increment changes sign, while the coefficient on the right has the same limit. Adding the two equations forces $\sin\lambda_0=0$, so the limiting regular latitude is the waist.

For an explicit tangent comparison, take $\cos\lambda_0=4/5$, $\sin\lambda_0=3/5$, and three equal leading normal lengths with $x=24/25$, $s=7/25$. Replace the waist angular metric scale by $R_{\mathrm{eff}}=r_1(\lambda_0)/\cos\lambda_0$. The same tangent formulas give $M>U>0$ and $\sqrt{M^2+U^2}<T<M+U$, with upper margin in $(0.00168,0.00169)$. The replay verifies this bracket. The nonzero cubic obstruction shows why these tangent lengths do not lift to simultaneous right joins at that latitude.

At every fixed nonzero regular latitude the leading design must therefore have one pure meridional leg and two pure angular legs if its transverse coefficient is nonzero. If the middle leg has a meridional component, the difference of the two tangent inner products makes both outer legs angular. Their mutual normal orthogonality then makes the middle leg purely meridional. If the middle leg is angular, the obstruction gives a purely angular outer leg, so normal orthogonality makes the remaining leg purely meridional. For the positive angular lengths $X>Y$ and meridional length $M$, the tangent length inequality still gives $M\le(\sqrt X-\sqrt Y)^2$, irrespective of order. Put $s=\sqrt{Y/X}$, $m=M/X$ and $e_{\mathrm{eff}}=R_{\mathrm{eff}}/h$. The curvature-calibrated leading coefficient is
$$
\frac{e_{\mathrm{eff}}m s^2}{8(1+s^4+e_{\mathrm{eff}}^2m^2)^{3/2}}.
$$
It increases in $e_{\mathrm{eff}}$ throughout the allowed range since $1+s^4>2e_{\mathrm{eff}}^2m^2$. The waist maximizes $e_{\mathrm{eff}}$. Thus the pure-leg coefficient at nonzero regular latitude is at most the meridian-middle waist bound $0.00209486$. The larger tilted optimum over families approaching a regular point can occur only at the waist.

## The obstruction persists on approaching a geometric tip {#ou-body-intrinsic-tip-tilt-obstruction}

`ARGUED` Near either geometric tip write $t>0$ for the normal latitude measured inward from that tip. The actual metric is $h^2dt^2+r(t)^2g_{S^2}$ with $r(t)=(\cos t+\sin t-1)/2$. The round normal metric is $dt^2+\rho(t)^2g_{S^2}$ with $\rho(t)=\cos(\pi/4-t)$. Consider shrinking intrinsic routes whose vertices tend to this tip and whose normal angles tend to zero. Suppose both joins are exactly right for the actual and normal geodesics and the latter have the full normal overlap product. A nondegenerate tilted leading shape with angular middle leg and nonzero meridional components on both outer legs is impossible, even when the scale of the distance to the tip is smaller than the route's normal-angle scale.

First consider an outer leg whose change in $t$ is bounded below by a constant times the normal-angle scale $\epsilon$, with angular extent $\alpha=O(\epsilon)$. On its actual geodesic the angular momentum $J=r^2\dot\theta$ is constant at unit physical speed, using the unit-sphere angular arclength $\theta$ in the oriented section. Thus
$$
\left|\frac{d\theta}{dr}\right|=
\frac{hJ}{r'(t)r\sqrt{r^2-J^2}}.
$$
The projected angular sweep can be taken along the shortest spherical arc. At a fixed radial path, replacing the sweep by that arc with its speed scaled down decreases the length if the original sweep was longer. Here $r'(t)$ stays between two positive constants. If it turned radially, the accumulated change in angle would be bounded below by a constant times $\arccos(J/r_{\max})$. In particular the difference of endpoint radii would be $O(r_{\max}\alpha^2)$, which contradicts its lower bound of order $\epsilon$. Hence the leg is monotone. Integrating the simpler lower bound proportional to $J/r^2$ gives $J\le C\alpha r_A r_B/|t_A-t_B|$ for endpoints $A,B$. Consequently $J/r_j=o(1)$ at either endpoint $j$, and the actual endpoint latitude slope per unit angle has magnitude at least a fixed multiple of $(r_B/r_A)|t_A-t_B|/\alpha$ at $B$. This follows by inverting the Clairaut formula and using $r_B^2-J^2\sim r_B^2$. The normal slope at $B$ is $O(|t_A-t_B|/\alpha)$ by the smooth normal metric. For a tilted leading shape both outer angular extents are nonzero at leading order, since their leading normal legs are mutually orthogonal.

Let $\beta$ be the angular extent of the middle leg $BC$ and $\Delta=t_C-t_B$ with $\Delta=o(\beta)$. Use normalized angular parameter on $[0,1]$ and write $P_B,P_C$ for the actual endpoint derivatives of the middle latitude graph. The corresponding normal endpoint derivatives are $O(|\Delta|+\beta^2)$. This follows from the smooth normal graph equation and bounded coefficients near the tip. At each join cancel the common angular cosine after dividing the actual and normal orthogonality equations by the angular speed products and the squared angular radii. The outer slope estimate and the squared radial-to-angular metric ratios then give
$$
|P_B|\le C r_B r_A (|\Delta|+\beta^2),\qquad
|P_C|\le C r_C r_D (|\Delta|+\beta^2).
$$
If the actual middle passes through the tip, the local geodesic condition fails. Indeed, for two equal radii taken close enough to the tip, a connecting angular arc at that radius is shorter than going through the tip whenever its angular extent is small. The two directions of such a passage would be the endpoint angular directions, since the incident geodesics with $J=0$ are radial. The angular graph therefore stays at $t>0$ and satisfies
$$
t_{ss}=\beta^2\frac{r r'}{h^2}
       +2\frac{r'}r t_s^2>0 .
$$
Here $s$ is the normalized angular parameter. The shortest actual legs stay in the tip neighborhood because their lengths tend to zero.

Put $r_* =\max(r_B,r_C)$ and $r_o=\max(r_A,r_D)$. Convexity bounds $|\Delta|$ by $\max(|P_B|,|P_C|)$. The latter two estimates give $|\Delta|=O(r_*r_o\beta^2)$ and the same bound for the entire graph's latitude change from its endpoints. Thus $r$ along the graph is comparable to $r_*$. Integrating the positive term in the graph equation then gives $P_C-P_B\ge c\beta^2 r_*$ for a fixed $c>0$. The endpoint estimates bound that difference by $O(r_*r_o\beta^2)$, a contradiction since $r_o\to0$.

If the leading middle leg has a nonzero meridional component, the above Clairaut estimate makes its actual tangent asymptotically radial. Any outer leg with its own leading meridional component has the same property at its join. This contradicts actual orthogonality, so both leading outer legs are purely angular, and normal orthogonality then makes the middle leg purely meridional. The estimate includes an exactly radial leg with zero angular momentum. If the leading middle leg is angular, the preceding contradiction forces at least one purely angular outer leg. Normal orthogonality makes the other one purely meridional. Therefore every nondegenerate leading normal shape at a geometric tip has one meridional and two angular legs. The next section determines the sharp leading normal readout for a singular equal-length family.

## Equal-time designs approaching a geometric tip {#ou-body-intrinsic-tip-equal-time}

`ARGUED` The singular tip limit has intrinsic equal-time designs whose three consecutive normal angles are asymptotically equal. Their leading spherical transverse readout attains the universal Cayley coefficient $1/(24\sqrt3)$. This separates the singular limit from the regular waist maximum. All the vertices have positive distance from the tip at each positive scale.

Use the inward normal latitude $t$ and the two radii of the preceding section. Set $\rho_0=\rho(0)=1/\sqrt2$ and choose a unit angular reference $n_0$. Use scaled coordinates $t=\epsilon T$, $n=\exp_{n_0}(\epsilon y/\rho_0)$, with $y$ in the two-dimensional angular tangent plane. The round normal metric divided by $\epsilon^2$ tends smoothly to Euclidean metric in $(T,y)$. The actual metric divided by $\epsilon^2$ has exact form
$$
h^2dT^2+\frac{r(\epsilon T)^2}{\rho_0^2} g_\epsilon(y),
$$
where $g_\epsilon(y)$ is the angular normal-coordinate metric on $dy$. It tends to the Euclidean angular metric as $\epsilon\to0$. The actual metric degenerates in the angular directions, but the short-geodesic endpoint and tangent equations extend smoothly on compact sets with $T>0$. Indeed $r(\epsilon T)=\epsilon T/2+O(\epsilon^2)$ there. In the Christoffel symbols, the logarithmic derivative in $T$ tends to $1/T$, the radial Christoffel coefficients on angular velocities are $O(\epsilon^2)$, and the angular-coordinate symbols tend to zero. The limiting affine geodesic equations are $T''=0$ and $y''+2(T'/T)y'=0$. For any two vertices with positive $T$, their solution has $T$ affine and angular velocity proportional to $T^{-2}$. Shooting to its terminal point has invertible velocity derivative, by the nonzero angular weight $\int_0^1T^{-2}ds$ and the independent radial equation. Thus the scaled actual logarithms are smooth for the endpoint pairs used below. For small positive scale these are the unique minimizing geodesics for the endpoint pairs used below. A radial path followed by a short angular step gives length at most $h\epsilon|T_1-T_0|+O(\epsilon^2)$. Since the actual length is at least $h\epsilon$ times the total variation of $T$, any minimizer stays within $O(\epsilon)$ of the interval between the endpoint latitudes in scaled coordinates. In particular it stays away from the tip on this scale. A minimizing path exists in a compact regular neighborhood by this same bound. At a fixed radial trace the angular path can be shortened to the shortest spherical arc, with instantaneous angular speed reduced in the same proportion. On an affine parametrization in $[0,1]$, angular momentum and the positive compact bounds on $T$ give uniformly bounded scaled angular velocity from its bounded scaled angular arc length. The radial equation then gives scaled radial acceleration $O(\epsilon^2)$, so the radial velocity converges to its limiting affine value. The angular velocity converges to the unique weighted interpolation from the limiting angular equation. All minimizing initial velocities are therefore in the same local shooting branch, where uniqueness follows from its invertible derivative.

Fix the first middle vertex at $B=(1/4,0,0)$. For the two-join route take reference vertices $A=(1/4,1,0)$, $C=(5/4,0,0)$ and $D=(5/4,0,1)$. As before, vary the meridional coordinates of $A,D$, the two angular coordinates of $C$ and the first angular component of $D-C$. Divide both actual geodesic inner products and all normal overlap defects by $\epsilon^2$. The two limiting actual inner products retain only the radial products, so their transverse derivatives with respect to the $A,D$ meridional variations are $h^2,-h^2$. The normal join equations retain the angular terms, giving independent derivatives in the two angular coordinates of $C$. Subtract the two normal join equations from the full product defect. The remaining limiting condition is the normal inner product of the two outer leg vectors, with derivative one in the first angular component of $D-C$. These five derivatives give an invertible Jacobian. The implicit function theorem gives exact two-join routes with full normal overlap product. Actual orthogonality at both joins further forces the outer radial displacements to be $O(\epsilon^2)$ in the scaled coordinates, since the angular terms of the divided inner products are of this order and the middle radial displacement tends to one. The actual endpoint radial slopes of a geodesic differ from its scaled endpoint radial displacement by $O(\epsilon^2)$ by the radial equation.

For the competing once-joined route, take the final angular displacement vector in the tangent limit to have length $v$ and satisfy $|q|^2=d_{\rm ang}\cdot q$, where $q$ is that vector and $d_{\rm ang}$ is the angular part of $D-A$. In this design $|d_{\rm ang}|=\sqrt2$. Choose a smooth branch of these vectors for $1\le v\le7/5$. The leading meridian displacement of the first leg is one. The divided actual equation therefore solves for the corner latitude near that of $D$. The normal equation has nonzero derivative normal to the angular circle condition. Thus both equations lift uniformly along the branch. The final leg's scaled radial displacement is $O(\epsilon^2)$ by the same actual orthogonality and radial equation.

An angular leg with scaled angular length tending to $w$ and latitude tending to $T$ has physical length $\epsilon^2 Tw/(2\rho_0)+O(\epsilon^3)$ on these smooth parameter branches. A leg with a nonzero limiting meridional displacement has length $h\epsilon$ times the absolute scaled radial displacement, with error $O(\epsilon^3)$. These statements follow by evaluating the smooth scaled geodesic velocities in the metric. The leading radial contributions of the two routes differ by only $O(\epsilon^3)$ because their endpoints coincide and their angular legs have scaled radial displacements of order $\epsilon^2$. Their respective angular contributions, after removing the common factor $\epsilon^2/(2\rho_0)$, tend to $3/2$ and $(5/4)v$. Since $5/4<3/2<7/4$, continuity in $v$ yields exact equal actual lengths at every sufficiently small positive scale. Traveling at the same constant physical speed gives equal coordinate and proper durations in the stated static spacetime.

The normal angles of the three-leg route are all $\epsilon+O(\epsilon^2)$. The full product clock is $3\epsilon^2/2+O(\epsilon^3)$ and is smoothly increasing for small positive $\epsilon$. Impose the Cayley overlap at any sufficiently large positive RH ordinate. The determinant formula for the normal transverse readout gives the leading coefficient $1/(24\sqrt3)$ on the $\gamma^{-2}$ scale. The normalized product bound by arithmetic and geometric means applies to the leading normal readout of every vanishing-angle family. The construction therefore reaches the sharp leading value for this readout over families converging to the singular tips.

## The same tip designs have distinct actual transport readings {#ou-body-intrinsic-tip-actual-readout}

`ARGUED` The exact equal-time construction above has two choices of once-joined route, corresponding to the two angular corner locations for a given final angular length. Use the endpoint normal displacement as the common oriented transverse axis, registered in the actual tangent space at $A$. The leading coefficients of the signed actual separation on the two choices are
$$
C_{\pm}=\frac{1/2\ \pm\ (6\sqrt{14}/25)((5/16)\log 5-3/4)}{12\sqrt3}.
$$
They are approximately $0.01338245$ and $0.03473007$. Both choices have normal-sphere short-arc separation with leading coefficient $1/(24\sqrt3)$. The two exact lengths, normal endpoint clock and constant-speed travel times agree on each pair.

The actual tangent space at a regular body point is the orthogonal complement of its Gauss normal in the ambient four-space. The tangent space of the normal sphere at that normal is the same subspace. Both Levi–Civita connections project the ambient derivative to this space. Consequently actual transport is round normal transport along the Gauss image of the actual geodesic. Its normal image has the angular velocity weighted by $T^{-2}$ in the scaled limit. The short normal geodesic between the same vertices instead has affine scaled latitude and affine angular position. [Actual connection as ambient tangential projection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

In the Euclidean limiting normal coordinates $(T,y)$, an edge with limiting latitude change from $a$ to $b$ and angular displacement $p$ has mixed area determined by $\int T\,dy$. The actual limit gives $\mu(a,b)p$ with
$$
\mu(a,b)=\frac{\int_0^1[a+(b-a)t]^{-1}dt}{\int_0^1[a+(b-a)t]^{-2}dt}
        =\frac{ab}{b-a}\log(b/a).
$$
The straight normal chord gives $(a+b)p/2$. For a closed scaled polygon its oriented area vector is one half the integral of the cross product of position and differential. Hence replacing a straight chord by this weighted curve adds the mixed area vector $(0,-p_2,p_1)(\mu(a,b)-(a+b)/2)$. The angular path is along its angular chord, so the angular area is unchanged. Curvature of the unit normal sphere identifies this area with the leading antisymmetric holonomy vector multiplied by $\epsilon^2$.

For the twice-joined route above the two angular legs stay at constant limiting latitude, and the meridian leg has $p=0$. Its leading area is therefore the straight polygon area. Orient so the displacement $d=(1,-1,1)$ dotted with that area is $1/2$. The once-joined triangle made of straight chords has zero dot product with $d$. Its actual first leg changes latitude from $1/4$ to $5/4$ and has $p=(-1,1)-q$, where $q$ is the final angular leg. Its second leg has constant limiting latitude. The actual return chord is common to the two loops and its contribution cancels. Thus the dot product of the actual difference with $d$ is
$$
\frac12+\bigl((5/16)\log 5-3/4\bigr)(q_1+q_2).
$$
The length match gives $|q|\to6/5$, and the right-join relation gives $(-1,1)\cdot q=|q|^2$. Therefore $q_1+q_2\to\pm6\sqrt{14}/25$. The analyzer divides by $\|d\|=\sqrt3$ and the Cayley clock gives $\epsilon^2\sim\gamma^{-2}/12$, yielding the two coefficients. For each sign the exact length match can be chosen smoothly, since the first nonvanishing divided length difference has nonzero derivative in the final angular leg length. The remainder is $O(\gamma^{-3})$ in each calibrated actual separation.

## Sharp actual transport in the meridian-middle tip family {#ou-body-intrinsic-tip-actual-sharp}

`ARGUED` In the tip scaling above allow any fixed positive limiting latitudes $a<b$. Start the first angular leg at the lower latitude, follow it by the meridian leg, and complete the route with the other angular leg at the higher latitude. Write $X,Y>0$ for the two scaled angular lengths in the normal metric, $M=b-a$ for the scaled meridian length, and $U=\sqrt{X^2+Y^2}$. The sharp supremum of the leading actual transverse coefficient within this family is $1/(12\sqrt3)$, with the analyzer registered on the endpoint normal direction.

The limiting vertices are $(a,X,0),(a,0,0),(b,0,0),(b,0,Y)$. The same two shooting constructions apply, since $M,X,Y$ are positive and the normal angular metric remains nondegenerate. If the one-join comparison has its angular leg last, its limiting angular length $v$ must satisfy
$$
v=Y+(a/b)X,\qquad v\le U
$$
by the second-order actual length condition. When $v<U$ the two signs of the angular corner lift and the exact equal-length equation has a simple root in the angular length parameter. If the one-join comparison has its angular leg first, the required normalized length is $X+(b/a)Y$, with the same upper bound $U$. These are the two possible leading arrangements for a nondegenerate one-join comparison. In the degenerate actual tangent metric one of the two scaled meridian displacements must vanish by actual orthogonality. The normal condition then fixes the angular circle, and the actual length check forces a positive limiting angular length on this leg.

Let $d=(M,-X,Y)$, and put $D=(a+b)/2-\mu(a,b)$. The triangle dot product with $d$ has magnitude at most $D v\sqrt{U^2-v^2}$ for either arrangement. Indeed the normal mixed-area correction is carried by the leg with nonzero meridian displacement. If $q$ is the angular leg's vector, the in-plane determinant with $(-X,Y)$ has absolute value $v\sqrt{U^2-v^2}$ since $|q|^2=(-X,Y)\cdot q$. The twice-joined polygon contributes $MXY/2$ in magnitude. The bounds $0<D<M/2$ follow by comparison of the weighted mean $\mu(a,b)$ with the midpoint and the lower endpoint. The former uses the strictly decreasing weight $T^{-2}$ against the increasing latitude $T$.

Write $S=M^2+U^2$. Dividing the dot product by $\|d\|=\sqrt S$ for the unit analyzer and using the Cayley scale $\epsilon^2\sim\gamma^{-2}/(4S)$ bounds the possible leading coefficient by
$$
\frac{MXY/2+Dv\sqrt{U^2-v^2}}{4S^{3/2}}
\le \frac{MU^2}{8S^{3/2}}
\le \frac1{12\sqrt3}.
$$
Here $XY\le U^2/2$, $v\sqrt{U^2-v^2}\le U^2/2$, and the last inequality maximizes at $M^2=U^2/2$. To approach equality choose $X=Y=M=1$ and send $a\downarrow0$ with $b=a+1$, after taking the short-route limit for each fixed $a$. The last-angular branch stays strictly feasible for small enough $a$. Its matching $v$ tends to one, and $D$ tends to $1/2$. The angular sign with constructive addition attains the bound in the iterated limit. The same upper bound holds for other permutations of the three pure leading legs in this scaling. The fixed positive latitude limits keep the endpoint equations in the same shooting charts. The leading radial leg of the twice-joined route has zero angular displacement, while the two angular legs have constant limiting latitude. Its mixed area therefore agrees with that of the straight normal polygon. The scalar triple product has the same magnitude $MXY/2$ in every order. In the once-joined route the leading meridian displacement lies entirely in one leg by actual orthogonality. The other leg's angular displacement, with length $v$, still obeys the same normal circle condition. Thus $v\le U$ and the area estimate above applies without the length formula for an angular leg in a specified position. Every matching corner stays at a positive limiting latitude. Indeed the common leading length is $h\epsilon M$, so its scaled radial variation must tend to the endpoint latitude difference. All normal legs in the comparison are acute, and the endpoint overlap is their product. Their normal angles are therefore bounded by the endpoint normal angle. The corner's scaled angular coordinates stay bounded as well. The bound and the preceding construction prove sharpness over all these fixed positive latitude limits. The next section treats the remaining radial scales and vanishing leading legs.

## The actual tip bound is uniform across radial scales {#ou-body-intrinsic-tip-actual-uniform}

`ARGUED` The sharp leading actual coefficient $1/(12\sqrt3)$ also bounds the full class of shrinking tip routes considered here, including vanishing leading legs. Both joins of the three-leg route and the single join of the competing route are right in the actual and normal metrics, all legs have acute positive normal angles, and the normal overlap product holds along both routes. Use actual minimizing geodesic legs and one endpoint-normal transverse analyzer. The upper bound concerns the magnitude of the difference between the two actual loops with a common return. The fixed-positive-latitude construction gives sharpness.

Take a sequence of shrinking routes and use the Euclidean norm $\epsilon$ of the three consecutive normal angles for scale. Every competing normal angle is at most the common endpoint normal angle, since the two positive overlaps multiply to the endpoint overlap and each is at most one. Thus all angular directions lie within $O(\epsilon)$ of one another. After translation to the first endpoint and division by $\epsilon$, use the limiting normal coordinates with one latitude and two physical normal angular coordinates. The three leading normal leg vectors are mutually orthogonal by expansion of the normal product conditions. Their squared lengths sum to one. The competing limiting leg vectors are orthogonal as well, and their sum is the same endpoint displacement. All these statements hold after passing to a subsequence. The unshifted latitudes divided by $\epsilon$ may diverge or tend to zero.

There is at most one leading leg with nonzero radial displacement in each route. For adjacent legs the monotone Clairaut estimate from the tip obstruction makes two such legs asymptotically radial at the common endpoint, contradicting exact actual orthogonality. This covers the once-joined route and any adjacent pair in the longer route. If the two outer legs have nonzero leading radial displacement but the middle leg has zero leading radial displacement, the two-endpoint argument from the tip obstruction still applies. In that argument the normal middle slope bound is $O(|\Delta|+\beta^2)$, so no lower bound on the middle angular length relative to $\epsilon$ is needed. If an outer leg is exactly radial, its actual right join directly forces the middle's radial derivative to vanish at that end. This is the same endpoint bound with zero left side. If the middle angular amplitude is exactly zero, its radial tangent gives the contradiction at a join directly. The convex graph bounds otherwise give the same contradiction even if the middle angle is of smaller order than $\epsilon$.

We next control the Gauss image of every leg. A minimizing geodesic may be taken with its angular projection on the shortest spherical arc, by the comparison at fixed radial trace. It cannot pass through the tip, because the angular sweep is small. If it turns radially, the same Clairaut estimate bounds the difference between either endpoint radius and the turning radius by $O(r_{\min}\epsilon^2)$, with $r_{\min}$ the turning radius. Indeed the angular sweep from the turn to radius $r_j$ dominates a constant times $\arccos(r_{\min}/r_j)$. This also holds for each side of any turn, and convexity in angular coordinates allows at most one. In all cases the radial coordinate remains between the endpoints up to $o(\epsilon)$ and has total variation $O(\epsilon)$. A leg with zero leading radial displacement therefore has the same mixed area to leading order as a straight chord. For a leg with radial displacement magnitude $M\epsilon+o(\epsilon)$, the correction to its mixed area in scaled coordinates is a rotation of the angular displacement in its two angular coordinates, multiplied by a signed scalar of magnitude at most $M/2+o(1)$. This follows by taking the angularly weighted mean latitude and comparing it with the midpoint. There is no need to evaluate that mean. The corresponding leading pure angular area agrees with the chord's, since the small angular projection follows a great circle. Curvature gives the leading antisymmetric transport from these areas, with an $o(\epsilon^2)$ remainder, since each Gauss image has normal length $O(\epsilon)$ and lies in an $O(\epsilon)$ normal-coordinate ball.

Write $d$ for the common leading normal endpoint displacement, $M$ for its meridional magnitude, and $U$ for the magnitude of its two angular components. If $M=0$, every leg has zero leading radial displacement. The leading area is then purely angular and its axial vector has zero dot product with $d$. Suppose $M>0$. If both other legs in the three-leg route are nonzero, they are angular and orthogonal. The radial leg is purely meridional by its normal orthogonality to both. Call their angular lengths $X,Y$, so $X^2+Y^2=U^2$. The three-leg loop's straight area dotted with $d$ has magnitude $MXY/2$, and its mixed area correction is zero. For the once-joined comparison, the two angular components form an orthogonal split, because one leg is purely angular to leading order and the two normal legs are orthogonal. The determinant of those angular components is at most $U^2/2$. Its straight triangle area has zero contraction with $d$ and its possible mixed correction has magnitude at most $MU^2/4$ after contraction. Thus the magnitude of the contracted difference is at most $MU^2/2$.

If at least one of the other three-leg vectors vanishes, its straight polygon contraction is zero. Its polar-moving leg can also carry an angular component. That component is perpendicular to the remaining purely angular leg by normal orthogonality, so the angular determinant is again at most $U^2/2$. Its contracted mixed correction is at most $MU^2/4$, as is the competing one-join correction. This gives the same bound in the degenerate case. The common actual return cancels in the difference.

Since $M^2+U^2=1$, the unit analyzer divides by $\|d\|=1$ and Cayley calibration gives $\epsilon^2\sim\gamma^{-2}/4$. Therefore every subsequential limiting leading coefficient is at most $MU^2/8\le1/(12\sqrt3)$. The previous iterated family reaches this bound as a supremum. Equivalently one may choose the positive limiting latitude of the lower endpoint from a sequence tending to zero, using each value only at large enough zero ordinates that its finite-scale readout approximates the corresponding limiting coefficient.

Together with the regular-point analysis this gives the global leading supremum for the specified intrinsic equal-time comparison and endpoint-normal analyzer. Every shrinking sequence has a subsequence whose normals converge either to a regular point or to one of the tips in the closed normal belt. At a regular point the inverse-curvature axis is the endpoint normal differential applied to the physical displacement, up to its positive scalar factor. Its leading coefficient is at most the waist value found above. The singular-tip value $1/(12\sqrt3)$ exceeds it and is approached by the explicit equal-time construction.

## An exact finite-scale maximum for the normal readout {#ou-body-intrinsic-tip-finite-normal-max}

`ARGUED` The tip construction can make all three consecutive normal angles exactly equal while preserving intrinsic equal travel times. For fixed endpoint normal overlap $w\in(0,1)$ sufficiently close to one, the maximum exact spherical transverse separation is
$$
\chi_{\max}(w)=\frac{(1-w^{2/3})^{3/2}}{2\sqrt{1-w^2}}.
$$
The comparison uses one and two actual right joins, with the round normal right conditions and full normal overlap product, in the same static constant-speed experiment as above.

In the tip shooting construction allow the three leading leg lengths to vary near one. At zero scale they are independent coordinates $X,M,Y$ of the reference vertices $(1/4,X,0),(1/4,0,0),(1/4+M,0,0),(1/4+M,0,Y)$. Keep the previous five adjustment variables. Add three equations prescribing each of the three normal overlaps to be $\cos\epsilon$. For a leg with endpoints $N_i,N_j$ the added defect is $2(\cos\epsilon-N_i\cdot N_j)/\epsilon^2$. It extends smoothly, and its limiting value is the squared length of the corresponding scaled normal leg minus one. The limiting Jacobian in the three length coordinates is $2I$. The original five limiting defects vanish for all three reference lengths, so their derivatives in these new coordinates vanish. The combined Jacobian is block triangular with invertible diagonal blocks. This gives exact normal angles $\epsilon$ on all three legs and leaves the reference shapes and second-order length bracket intact. The competing one-join lengths therefore still straddle the three-leg length, producing the exact match. Choosing $\epsilon=\arccos(w^{1/3})$ realizes the desired overlap.

To prove optimality, write $t_i>0$ for minus the logarithm of each consecutive positive normal overlap. Their sum is $-\log w$. The determinant in the exact transverse formula has magnitude $\prod_i(1-e^{-2t_i})^{1/2}$. The function $t\mapsto\log(1-e^{-2t})$ has strictly negative second derivative, so the determinant is maximized exactly at equal $t_i$. The one-join normal readout is zero and the endpoint denominator is fixed. The equal-angle tip design realizes the resulting upper bound.

At Cayley overlap $w=\gamma/\sqrt{\gamma^2+1/4}$ from a large positive RH ordinate, the exact maximum gives
$$
\chi_{\max}(w)=\frac{1}{24\sqrt3}\gamma^{-2}
-\frac{1}{192\sqrt3}\gamma^{-4}+O(\gamma^{-6}).
$$
If each of the two readings has additive error of magnitude at most $\eta$, deterministic separation for the optimal design holds exactly when $2\eta<\chi_{\max}(w)$. The two reports can coincide at equality.

## Recovering the tip scale ratio from actual transport {#ou-body-intrinsic-tip-ratio-inverse}

`ARGUED` In the meridian-middle tip family with equal leading normal lengths, normalize the meridian displacement to one and put $t=a/b$, where the scaled endpoint latitudes satisfy $b=a+1$. Use the once-joined comparison with its angular leg last. Strict tangent bracketing holds for $0<t<t_0=\sqrt2-1$. The leading normal transverse coefficient is $C_0=1/(24\sqrt3)$ for every $t$ and both corner choices. The leading actual coefficient in the same endpoint-normal axis is

$$
C_\pm(t)=C_0\pm\frac{H(t)}{12\sqrt3},\qquad
H(t)=\left[\frac{1+t}{2(1-t)}-\frac{t\log(1/t)}{(1-t)^2}\right]
(1+t)\sqrt{2-(1+t)^2}.
$$

The sign distinguishes the two corner locations. The coefficient determines $t$ uniquely on either branch, and the two open coefficient ranges are disjoint. The two leading normal angles of the one-join comparison can vary through the angular length condition. The common endpoint normal clock and the leading actual meridian length alone do not determine $t$.

Indeed the length match fixes final angular length $v=1+t$. Its two orthogonal angular components give determinant magnitude $v\sqrt{2-v^2}$. The mixed-area term for the varying-latitude edge is the difference $D=(a+b)/2-\mu(a,b)$, which gives the bracketed factor. Write $u=T-a$ so $0\le u\le1$. Then $D=1/2-\mathbb E_a[u]$ for the probability weight proportional to $(a+u)^{-2}$. Differentiating with respect to $a$ gives the derivative of $\mathbb E_a[u]$ as the covariance of $u$ and $-2/(a+u)$, which is strictly positive. The two factors are increasing functions of $u$, so the covariance is half the positive mean of the product of their differences on two independent draws. Thus $D$ decreases strictly. The other factor decreases strictly since its square is $1-((1+t)^2-1)^2$. Consequently $H$ decreases from $1/2$ to zero, with strictly negative derivative throughout the branch.

For the lower endpoint and the upper endpoint respectively, expansion gives

$$
\begin{aligned}
\tfrac12-H(t)&=t\log(1/t)-t+O(t^2\log(1/t)),\\
H(t)&=2^{5/4}D(t_0)\sqrt{t_0-t}+O((t_0-t)^{3/2}).
\end{aligned}
$$

These laws describe the inverse resolution of the limiting coefficient. A coefficient difference $e\downarrow0$ from the extreme at $t=0$ gives $t\asymp e/\log(1/e)$. A difference $e$ from the common value at $t=t_0$ gives $t_0-t\asymp e^2$. The branch sign is retained by the signed difference from $C_0$. These inversions refer to the limiting coefficients of an equal-time family with fixed $t$ before taking the Cayley scale to zero.

## Recovering the tip scale ratio from the second travel-time term {#ou-body-intrinsic-tip-length-ratio}

`ARGUED` Use the exact equal-normal-angle construction with positive limiting latitudes $a,b$, where $b=a+1$ and $t=a/b$ lies in $(0,\sqrt2-1)$. At prescribed consecutive normal angle $\epsilon$, the common actual arclength of the one- and two-join routes satisfies

$$
\ell(\epsilon,t)=h\epsilon+\frac{a+b}{2\rho_0}\epsilon^2+O_t(\epsilon^3),\qquad
a+b=\frac{1+t}{1-t}.
$$

The middle leg has scaled radial displacement $M(\epsilon)=1+O_t(\epsilon^2)$. In the shooting construction its scaled angular displacement is $O_t(\epsilon)$ by smooth dependence and the meridional reference. For a normal edge the spherical cosine law in latitude gives its cosine as the cosine of its latitude difference plus the product of the endpoint latitude cosines times the defect of the angular cosine from one. The latter defect is $O_t(\epsilon^4)$ for this middle edge. Since its prescribed normal angle is $\epsilon$, the normal latitude difference is $\epsilon+O_t(\epsilon^3)$. The middle actual length is $h\epsilon+O_t(\epsilon^3)$ by the radial length expansion. Each outer leg has scaled radial displacement $O_t(\epsilon^2)$ by actual orthogonality. Their limiting angular lengths in the scaled normal metric are one each, giving the two terms $a\epsilon^2/(2\rho_0)$ and $b\epsilon^2/(2\rho_0)$ in the actual length. This proves the expansion.

The endpoint normal clock fixes the angle through $\epsilon=\arccos(w^{1/3})$. At the Cayley overlap of a large positive RH ordinate the travel length is

$$
\ell(\gamma,t)=\frac{h}{\sqrt{12}\gamma}
+\frac{1+t}{24\rho_0(1-t)}\gamma^{-2}+O_t(\gamma^{-3}).
$$

The second coefficient is strictly increasing, with derivative $1/[12\rho_0(1-t)^2]$. An arclength report with absolute error $\eta$ changes the inferred second coefficient by at most $\gamma^2\eta$. On each compact subinterval of the admitted $t$ range, the inverse thus has error $O(\gamma^2\eta+\gamma^{-1})$ when the prescribed calibration and common speed are exact. The two competing corner signs share this arclength exactly. The signed actual transport recovers the remaining sign by the preceding formula.

## The cubic travel-length correction {#ou-body-intrinsic-tip-cubic-length}

The exact equal-angle family also gives the first finite-ordinate bias of the arclength inversion. With the preceding notation, the third-order expansion is

$$
\ell=h\epsilon+\frac{a+b}{2\rho_0}\epsilon^2+D(t)\epsilon^3+O_t(\epsilon^4),
\qquad D(t)=-\frac h4-\frac{3(a^2+b^2)}{4\rho_0}.
$$

Write the angular coordinate of the middle leg's terminal vertex as $\epsilon V+O_t(\epsilon^2)$ in the scaled chart based at its initial vertex, with the two reference outer directions $e_1,e_2$. In the unit meridional direction at a join, the tangential projection of the normal at the outer endpoint is

$$
\sin(\lambda_{\rm out}-\lambda_{\rm join})
+\sin\lambda_{\rm join}\cos\lambda_{\rm out}(1-\cos\theta)
=-\epsilon^2/2+O_t(\epsilon^3).
$$

Here $\lambda$ is ordinary spherical latitude, $\theta$ is the angular sweep on the unit two-sphere, and actual orthogonality gives $\lambda_{\rm out}-\lambda_{\rm join}=O_t(\epsilon^3)$. The product $\sin\lambda_{\rm join}\cos\lambda_{\rm out}$ tends to $-1/2$, and $\theta=\epsilon/\rho_0+O_t(\epsilon^2)$. The normal right-angle conditions at the initial and terminal middle vertices give $V_1=1/2$ and $V_2=1/2$ by comparing the order-three meridional and angular products, with the middle direction reversed at its terminal vertex. Its normal angle prescribed as $\epsilon$ thus forces the scaled meridional displacement to be $1-\epsilon^2/4+O_t(\epsilon^3)$. The middle leg's actual angular speed has size $O_t(\epsilon^3)$, so its actual length through order three is $h\epsilon(1-\epsilon^2/4)$.

For either outer leg of limiting scaled latitude $T\in\{a,b\}$, the normal angle fixes the angular sweep to $\epsilon/\rho(\epsilon T)+O_t(\epsilon^3)$. Actual geodesic shooting keeps its latitude within $O_t(\epsilon^3)$ of $\epsilon T$. Its actual radial velocity has order $\epsilon^3$ and affects arclength first at order four, since the angular velocity in the actual metric has order $\epsilon^2$. Consequently the outer length through order three is $\epsilon r(\epsilon T)/\rho(\epsilon T)$. Expanding the ratio gives $T\epsilon^2/(2\rho_0)-3T^2\epsilon^3/(4\rho_0)$.

The Cayley angle expands as $\epsilon=(\gamma^{-1}-5\gamma^{-3}/72)/\sqrt{12}+O(\gamma^{-5})$. Hence the measured normalized length $R_\gamma=\gamma^2(\ell-h/(\sqrt{12}\gamma))$ has the expansion

$$
R_\gamma=\frac{1+t}{24\rho_0(1-t)}+
\frac{D(t)-5h/6}{12^{3/2}\gamma}+O_t(\gamma^{-2}).
$$

Inverting the displayed two terms on a compact subinterval of the admitted $t$ range bounds the radial ratio error by $O(\gamma^2\eta+\gamma^{-2})$ for arclength error at most $\eta$. The leading coefficient has derivative bounded below there, and the finite-ordinate correction has bounded derivative of order $\gamma^{-1}$. Alternatively two ordinates $\gamma_1,\gamma_2$ with ratio bounded away from one and infinity cancel the bias in $(\gamma_2 R_{\gamma_2}-\gamma_1 R_{\gamma_1})/(\gamma_2-\gamma_1)$, with the same orders of model error and noise amplification.

The noise term is sharp using length alone. The normalized exact length is smooth in the two parameters after factoring out its leading power, by the geodesic shooting equations and the positive limiting angular speeds. Its derivative in $t$ is bounded above and below on any fixed compact subinterval. Two distinct ratios separated by a sufficiently small constant times $\min\{1,\gamma^2\eta\}$ can then give the same noisy arclength report. Any estimator has worst-case error at least half their separation.

## The finite-angle fold of the competing corners {#ou-body-intrinsic-tip-finite-fold}

The two angular-last comparison corners coalesce at a shifted ratio for nonzero angle. Write $t_0=\sqrt2-1$. Near the tangent corner, there are two equal-length choices for $t<t_{\rm c}(\epsilon)$, one for equality and none for $t>t_{\rm c}(\epsilon)$, with

$$
t_{\rm c}(\epsilon)=t_0+\left(\frac32-2\sqrt2\right)\epsilon+O(\epsilon^2).
$$

To compute the shift, let $S$ be the scaled angular chord from $A$ to $D$, and parameterize the short route by the angle $\phi$ of its last scaled angular chord $Q$ relative to $S$. At zero scale the normal condition is $|Q|=|S|\cos\phi=\sqrt2\cos\phi$. The actual join equation solves for the corner latitude near $D$, and the divided normal equation solves for the positive angular length near $\phi=0$. Their derivatives in the solved variables are nonzero, so the competing length is a smooth function after removal of the common radial term and division by $\epsilon^2$. Its leading value is $b\sqrt2\cos\phi/(2\rho_0)$. The maximum stays at $\phi=O(\epsilon)$ by its strictly negative second derivative at zero. Evaluating at $\phi=0$ therefore gives the maximum coefficient through order $\epsilon$.

The endpoint overlap $\cos^3\epsilon$ and endpoint latitude difference $\epsilon+O(\epsilon^3)$ give $|S|=\sqrt2[1-(a+b)\epsilon/2]+O(\epsilon^2)$ by the spherical cosine law. At $\phi=0$, the first leg approaches a meridian, so the radial component of the last leg's normal tangent projection is $-\epsilon^2|Q|^2/2+O(\epsilon^3)$. The first leg departs the corner with radial component $-\epsilon+O(\epsilon^3)$. The divided normal join condition is consequently $|Q|^2-S\cdot Q+\epsilon |Q|^2/2=O(\epsilon^2)$, yielding $|Q|=\sqrt2(1-b\epsilon)+O(\epsilon^2)$.

The scaled radial coordinate of $A$ exceeds that of $B$ by $a\epsilon^2/(8h^2\rho_0^2)+O(\epsilon^3)$, and that of $D$ exceeds that of $C$ by $b\epsilon^2/(8h^2\rho_0^2)+O(\epsilon^3)$. In both cases the actual radial velocity at the join is $O(\epsilon^3)$ in scaled coordinates, since the middle scaled angular velocity is $O(\epsilon)$. Integrating the radial acceleration of an outer leg, $\epsilon^2 T|Q|^2/(4h^2\rho_0^2)+O(\epsilon^3)$ at limiting latitude $T$, gives these endpoint displacements. Applying it at the competing corner gives $b\epsilon^2/(4h^2\rho_0^2)+O(\epsilon^3)$ for the scaled radial displacement on the last leg, where $|Q|^2\to2$ and the first leg's scaled angular velocity is $O(\epsilon)$. As $h^2=\rho_0^2=1/2$, the first short leg has scaled radial displacement $1+(1/4-b)\epsilon^2+O(\epsilon^3)$ by the middle-leg expansion. The third-order term in the maximal competing length is thus $h(1/4-b)-3\sqrt2 b^2/(4\rho_0)$.

Subtract the three-leg length and divide by $\epsilon^2$. At $\epsilon=0$ the result is $b(t_0-t)/(2\rho_0)$, with $t$ derivative $-b/(2\rho_0)$ at $t=t_0$. Its $\epsilon$ derivative there is $h(1/2-b)-3[(\sqrt2-1)b^2-a^2]/(4\rho_0)$. At $t=t_0$ the bracket is $1/\sqrt2$ and $b=1+1/\sqrt2$. The implicit function theorem gives the asserted shift. Strict concavity in $\phi$ yields the local two, one and zero counts by crossing the maximizing level. The formula applies with the angular leg last.

## Transport separates the two corners below the folded threshold {#ou-body-intrinsic-tip-fold-branch}

Let $\Delta=t_{\rm c}(\epsilon)-t>0$ and use the same endpoint-normal axis for both competing routes. With $\gamma$ the positive ordinate fixing the Cayley scale and $D_0=(a+b)/2-ab\log(b/a)$ at $t=t_0$, the difference of the two actual transport readings satisfies

$$
\gamma^2|\chi_+-\chi_-|
=\frac{2^{1/4}D_0}{3\sqrt3}\sqrt{\Delta}\,[1+O(\epsilon+\Delta)].
$$

The formula holds uniformly as $\epsilon,\Delta\downarrow0$ within the fold neighborhood. The two branches share the exact elapsed length, and their once-joined round-normal transverse readings are both zero.

To prove this, let $F(t,\epsilon,\phi)$ be the short-minus-long length divided by $\epsilon^2$, and let $m(t,\epsilon)$ be its maximum. With $b_0=b$ at $t=t_0$, one has $m=[b_0/(2\rho_0)+O(\epsilon+\Delta)]\Delta$. At the maximizing angle $\phi_m$, Taylor expansion with integral remainder writes $F=m-A(\phi-\phi_m)^2$ with smooth positive $A$ taking the value $b_0\sqrt2/(4\rho_0)$ at the limit. The smooth change of coordinate $v=\sqrt A(\phi-\phi_m)$ puts the two roots at $v=\pm\sqrt m$.

The normalized actual reading $\gamma^2\chi$ is smooth in these coordinates. The local transport equation is smooth in the shooting parameters and its closed-loop linear term vanishes, so the squared scale factors out. Its $\phi$ derivative in magnitude at the limiting fold is $D_0/(6\sqrt3)$. Indeed on the zero-scale equal-length curve, the angular area factor is $2\cos\phi\sin\phi$, and $dt/d\phi=0$ at the fold. The derivative thus follows from the signed actual transport coefficient across that curve. Subtracting the values at the two roots cancels the even terms and leaves the linear term in $\sqrt m$ with error $O(m^{3/2})$. This gives the formula.

For fixed calibrated $t$ in this neighborhood, if each report can have additive error up to $\eta$, the reports can be guaranteed distinct exactly when $2\eta<|\chi_+-\chi_-|$. Thus finite precision requires a gap from the shifted threshold on the order of $\gamma^4\eta^2$.

## Equal total duration and the retiming of the three legs {#ou-body-intrinsic-tip-clock-retiming}

The flat Taiji S-arc law adds two exact half-length contributions at the same Euclidean speed. In the equal-angle tip experiment all three normal legs instead occupy equal shares of the normal duration. This holds for either the prescribed normal short-arc clock or the additive logarithmic overlap clock. The intrinsic physical clock at fixed speed assigns those legs durations proportional to

$$
\frac{a\epsilon^2}{2\rho_0}+O_t(\epsilon^3),\qquad
h\epsilon+O_t(\epsilon^3),\qquad
\frac{b\epsilon^2}{2\rho_0}+O_t(\epsilon^3).
$$

Among increasing absolutely continuous retimings of the unit interval with positive essential infimum of the derivative, match the three leg boundaries under these two normalized clocks. Define the rate ratio as the essential supremum of the derivative divided by its essential infimum. Integration on each of the three intervals forces the rate ratio to be at least the largest ratio of their average slopes. Piecewise affine retiming attains equality. At fixed $t$ the least ratio is therefore

$$
\frac{2h\rho_0}{a\epsilon}+O_t(1)
=\frac{\sqrt{12}}{a}\gamma+O_t(1).
$$

The least symmetric bi-Lipschitz bound on a normalized retiming and its inverse is one third of this leading value. The largest average slope tends to three, while the smallest is $3a\epsilon/(2h\rho_0)+O_t(\epsilon^2)$. A joint endpoint report of physical duration and normal duration can therefore agree exactly while the matched interior clocks require increasing distortion. [The flat S-arc equality](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

## Rational gate resolution near the folded threshold {#ou-body-intrinsic-tip-fold-gates}

Carry the two closed-loop actual transport operators into the same registered tangent coordinates at the waist. Their common orientation identifies the normalized coordinate difference from the preceding comparison. At small positive $\Delta=t_{\rm c}(\epsilon)-t$ its size is of order $\gamma^{-2}\sqrt\Delta$.

The waist stabilizer construction with the native alphabet and one rational connector compiles both rotations this accurately in word length $O(\log\gamma+\log(1/\Delta))$. Apply the same spectral-gap approximation used for the fourth-order transport comparison with target operator error a sufficiently small constant times $\gamma^{-2}\sqrt\Delta$. Each antisymmetric readout changes by at most the operator error, so the compiled difference keeps its sign.

For the reverse inequality let $n,m$ be the respective maxima of native and connector letter counts of the two words. In the exact waist register all entries have denominators dividing $4^n25^m$. Their antisymmetric difference is therefore either zero or has magnitude at least $1/(2\cdot4^n25^m)$. Relative accuracy at most one half on the nonzero signal requires

$$
n\log4+m\log25\ \ge\ 2\log\gamma+\tfrac12\log(1/\Delta)+O(1).
$$

With the two coordinate probes represented by a common integer amplitude $H$, exact integral outputs put the same difference in $(2H)^{-1}\mathbb Z$. Thus the squared integer norm must be $\Omega(\gamma^4/\Delta)$. The fixed native alphabet has only finitely many normalized readout differences, so its coordinate precision alone cannot retain relative accuracy arbitrarily close to the fold. [Literal bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

## Recovering the radial ratio when the common speed is unknown {#ou-body-intrinsic-tip-unknown-speed}

On the actual static product spacetime, let $\mathcal T$ and $\tau$ be the coordinate and proper travel times at a common constant physical speed $v$, with speed of light $c$. Measuring both clocks recovers the physical length by

$$
\ell=c\sqrt{\mathcal T^2-\tau^2}.
$$

Fix a compact interval of allowed radial ratios with nonempty interior, and suppose $v\in[v_*,2v_*]$ is unknown, where $0<v_*\le c/4$. Both clock readings can have additive error of magnitude at most $\eta$. At a specified large Cayley ordinate $\gamma$, the deterministic minimax error for estimating the radial ratio from these clocks has order

$$
\min\{1,\gamma^2 c^2\eta/v_*\}.
$$

The constants are uniform in the speed range. For the upper bound, use the square root of the nonnegative part of the estimated length squared and the exact monotone arclength map on the interval. After multiplying by $c^2$, the difference of the squared clock readings has error at most $c^2[2(\mathcal T+\tau)\eta+2\eta^2]$. Dividing by the true length gives an error $O(c^2\eta/v_*)$ when $\gamma^2 c^2\eta/v_*$ is small. The derivative of the exact arclength in the radial ratio is bounded above and below by positive constants times $\gamma^{-2}$, giving the claimed error. For errors beyond this regime, the interval diameter bounds the error.

For the lower bound, choose two radial ratios separated by a small constant times $\min\{1,\gamma^2 c^2\eta/v_*\}$. Choose their speeds so that $\mathcal T$ is the same, first taking an interior speed and then scaling the second speed by the ratio of the two lengths. This stays in the prescribed range for large $\gamma$, since the lengths differ only at second order. Their proper times differ by the difference of their squared lengths divided by the product of $c^2$ and the sum of their proper times. The common coordinate duration and the bound $2v_*\le c/2$ make this difference $O(v_*/c^2)$ times the length difference, so the two proper-time reports may coincide. Any estimator incurs at least half the chosen separation on one of the two pairs. With exact speed available one can use the coordinate clock alone via $\ell=v\mathcal T$. The loss above comes from inferring the speed jointly with length at low speed.

## Length inversion with a noisy normal-overlap calibration {#ou-body-intrinsic-tip-noisy-overlap}

Suppose the true normal angle is allowed to vary in a continuous band $[\epsilon_0,2\epsilon_0]$ around a small scale chosen using the Cayley calibration. Let the positive end overlap $w=\cos^3\epsilon$ and the actual length be reported with errors bounded by $\eta_w$ and $\eta_\ell$. For radial ratio in a fixed compact subinterval of the open admissible range with nonempty interior, the jointly observed deterministic minimax error has order

$$
\min\{1,\epsilon_0^{-2}\eta_\ell+\epsilon_0^{-3}\eta_w\}.
$$

The exact smooth arclength has $\partial_t\ell\asymp\epsilon_0^2$ and $\partial_\epsilon\ell\asymp1$ on this band. The overlap derivative satisfies $-\partial_\epsilon w\asymp\epsilon_0$. Clip the reported overlap to its band, invert it for the angle, and use the corresponding exact monotone arclength map. The angle error is $O(\eta_w/\epsilon_0)$, and hence the induced length error is $O(\eta_w/\epsilon_0)$. Inverting the length gives the upper bound, using the interval diameter for large errors.

For the length-noise lower bound, keep the overlap fixed and vary the radial ratio by a sufficiently small constant times $\min\{1,\epsilon_0^{-2}\eta_\ell\}$. For the overlap-noise lower bound, keep the length fixed by the implicit function theorem near the middle of the angle band. The angle then changes with derivative in the ratio of order $\epsilon_0^2$, so the overlap difference is at most a constant times $\epsilon_0^3$ times the ratio difference. Varying the ratio by a sufficiently small constant times $\min\{1,\epsilon_0^{-3}\eta_w\}$ can produce the same joint report. The larger of the two lower bounds matches the sum up to a constant.

At scale $\epsilon_0\asymp\gamma^{-1}$ the overlap readout amplifies noise by order $\gamma^3$, while a directly measured angle amplifies its own noise by order $\gamma^2$. This compares two calibration instruments on a continuous neighborhood. If the ordinate label is supplied exactly, the earlier fixed-calibration inversion applies.

## Rational calibration on a fixed normal great circle {#ou-body-intrinsic-tip-rational-overlap}

For the continuous calibration band of the preceding experiment, require the end normal to be an exact rational unit vector on the great circle in a fixed registered coordinate plane. Let the reported overlap be its inner product with that axis. To keep overlap error at most $\epsilon_0^3\delta$ uniformly across the band for small $\delta>0$, the least worst-case primitive common denominator has order

$$
\epsilon_0^{-2}\delta^{-2}.
$$

Indeed write the true end angle as $\theta$, with $\cos\theta=w$ and set $\beta=\cot(\theta/2)$. This inverse half-angle parameter ranges over an interval whose width and endpoints are all of order $\epsilon_0^{-1}$. The overlap is $(\beta^2-1)/(\beta^2+1)$ and its derivative in $\beta$ is of order $\epsilon_0^3$. Thus the required overlap accuracy is equivalent, up to constants, to approximating $\beta$ within $\delta$. For the upper bound, use a rational $q/p$ by rounding $p\beta$, with $p$ of order $\delta^{-1}$. The rational unit vector has coordinates $(q^2-p^2,2pq)/(q^2+p^2)$. Reducing the fraction can only lower the common denominator, so it is at most of order $\epsilon_0^{-2}\delta^{-2}$.

For the lower bound, take an integer in the interior of the parameter interval and choose a target just above it by a sufficiently large constant times $\delta$. Any qualifying approximant is strictly above the integer and within a constant times $\delta$ of it. Since a reduced fraction $q/p$ strictly above an integer is at least $1/p$ away, $p$ is bounded below by a constant times $\delta^{-1}$. Its numerator is of order $p/\epsilon_0$. For a reduced parameter, the three integers $q^2-p^2,2pq,q^2+p^2$ have common factor at most two, so the primitive denominator has the claimed lower bound. For this one-plane encoding the primitive integer squared norm is the square of the denominator. The bound is uniform over the continuous band used for calibration error, while an individual known ordinate may admit a smaller denominator.

## Rational calibration with all three angular coordinates {#ou-body-intrinsic-tip-rational-sphere}

Allow the end normal to use the full rational unit three-sphere, and retain only its overlap with the registered axis. At the same uniform overlap tolerance $\epsilon_0^3\delta$, the least worst-case primitive denominator now has order

$$
\max\{\epsilon_0^{-2},\epsilon_0^{-1}\delta^{-1}\}.
$$

Write a reported overlap as $1-k/D$. Choose $k$ odd of order $\max\{1,\epsilon_0/\delta\}$, and choose an integer $D$ within a fixed additive constant of $k/(1-w)$. One can choose such a $D$ with $k(2D-k)\not\equiv7\pmod8$, since as $D$ runs over four consecutive integers these residues run over all four odd classes. The positive integer $k(2D-k)$ is odd. Legendre's three-square theorem therefore writes it as $x^2+y^2+z^2$ with integer coordinates. The unit quaternion $(D-k,x,y,z)/D$ has the required rational overlap. The rounding error is $O(\epsilon_0^4/k)$, so choosing the constant in the size of $k$ gives the stated tolerance. This uses all three imaginary coordinates of the same unit quaternion carrier as the Clifford–Hopf construction. [Clifford–Hopf carrier](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)

Conversely, throughout the band $1-w$ is comparable to $\epsilon_0^2$, so a qualifying rational overlap different from one has primitive denominator at least of order $\epsilon_0^{-2}$. For the second lower bound choose an integer $D_0$ of order $\epsilon_0^{-2}$ with $w_0=1-1/D_0$ in the interior of the band, and a target $w$ at distance $2\epsilon_0^3\delta$ above $w_0$. Any qualifying rational overlap differs from $w_0$ and is within $3\epsilon_0^3\delta$ of it. Fractions with denominators $D,D_0$ that differ have distance at least $1/(DD_0)$. This forces $D$ of order at least $\epsilon_0^{-1}\delta^{-1}$. Each lower bound concerns the registered scalar overlap, independent of how the other three coordinates are selected.

## Two ordinate clocks remove the unknown common speed {#ou-body-intrinsic-tip-two-ordinate-speed}

Repeat the actual equal-angle experiment at two known distinct angles $\epsilon_1,\epsilon_2$ in $[\epsilon_0,2\epsilon_0]$, using the same unknown constant speed $v\in[v_*,2v_*]$. Use just the two coordinate times $\mathcal T_i=\ell(\epsilon_i,t)/v$, each reported with error at most $\eta$. For radial ratios in a fixed compact interval with nonempty interior, the deterministic minimax error has order

$$
\min\left\{1,\frac{v_*\eta}{\epsilon_0|\epsilon_2-\epsilon_1|}\right\}.
$$

Write $F(\epsilon,t)=\ell(\epsilon,t)/\epsilon$ and $A(t)=(a+b)/(2\rho_0)$. The exact normalized time ratio is $R=\epsilon_1\mathcal T_2/(\epsilon_2\mathcal T_1)=F(\epsilon_2,t)/F(\epsilon_1,t)$. Its log derivative in $t$ equals the difference of the two values of $\partial_t\log F$. The mixed derivative $\partial_\epsilon\partial_t\log F$ is $A'(t)/h+O(\epsilon_0)$, bounded above and below by positive constants. Thus $|\partial_t R|\asymp|\epsilon_2-\epsilon_1|$, uniformly even when the angles almost coincide. Small report error changes $R$ by $O(v_*\eta/\epsilon_0)$. The exact monotone inverse with clipping to the allowed interval gives the upper bound.

For the lower bound, choose two ratios and choose their speeds with identical $\mathcal T_1$. This is possible starting at an interior speed, since the lengths at the first angle have ratio $1+O(\epsilon_0)$. Their $\mathcal T_2$ difference is at most a constant times $\epsilon_0|\epsilon_2-\epsilon_1|/v_*$ times their ratio difference. The two time reports can therefore coincide when the ratios are separated by a sufficiently small constant times the stated error order.

For comparable positive Cayley ordinates $\gamma_1,\gamma_2$ of size $\gamma$, the denominator scale is $\epsilon_0|\epsilon_2-\epsilon_1|\asymp|\gamma_2-\gamma_1|/\gamma^3$. This follows from differentiating the exact Cayley angle. Choosing ordinates separated by a constant fraction of $\gamma$ gives error of order $\min\{1,v_*\eta\gamma^2\}$ without measuring proper time.

## Joint length and transport inversion through the folded threshold {#ou-body-intrinsic-tip-joint-readout}

At a fixed small calibrated angle, parameterize the two corners by $z=\pm\sqrt{t_{\rm c}(\epsilon)-t}$. Write $A(z)$ for the normalized actual length and $J(z)$ for the normalized signed actual transport reading, both scaled by $\gamma^2$ after any fixed offset is removed. The two normalized observations are smooth near $z=0$. More precisely $A$ is a smooth function of $z^2$ with derivative bounded away from zero in magnitude, while $J'(0)$ has magnitude $2^{1/4}D_0/(6\sqrt3)+O(\epsilon)$. After fixing the sign convention $J$ is therefore strictly increasing on a uniform small interval. The smooth squared coordinate for the length maximum gives the parameterization, and the odd part of the transport reading gives its derivative.

Fix a small bound $r>0$ on $|z|$. If the absolute errors in unnormalized length and transport reports are at most $\eta_\ell,\eta_\chi$, the deterministic minimax error in $z^2$ has order

$$
\min\{r^2,\gamma^2\eta_\ell,r\gamma^2\eta_\chi\}.
$$

The length inverse gives the second term and the transport inverse followed by squaring gives the third, since the clipped estimate of $z$ has error at most a constant times $\gamma^2\eta_\chi$. For the lower bound choose two positive $z$ near $r/2$, separated by a sufficiently small constant times $\min\{r,\gamma^2\eta_\ell/r,\gamma^2\eta_\chi\}$. Their length difference is of order $r$ times their $z$ distance in normalized units, and their normalized transport difference is of order their $z$ distance. Both reports can coincide. Their $z^2$ difference gives the matching lower bound.

For the signed coordinate $z$ itself the minimax error has order $\min\{r,\gamma^2\eta_\chi\}$. The matching pair $z,-z$ has exactly the same length and can give the same transport report when its distance is sufficiently small. The shifted fold location is calibrated in this comparison.

## Length and transport recover the normal scale together {#ou-body-intrinsic-tip-self-calibrating-fold}

Near the finite-angle fold, take $z=\pm\sqrt{t_{\rm c}(\epsilon)-t}$, with $|z|\le r$ for a fixed small $r>0$. Let the true angle be unknown in $[\epsilon_0,2\epsilon_0]$. Report actual arclength $\ell$ and the signed actual transport contrast $\chi$ of the long route against the chosen short route, with independent absolute error bounds $\eta_\ell,\eta_\chi$. The minimax error in the signed fold coordinate has order

$$
\min\{r,\epsilon_0^{-1}\eta_\ell+\epsilon_0^{-2}\eta_\chi\}.
$$

Write the smooth observations as $\ell=h\epsilon+\epsilon^2A(\epsilon,z^2)$ and $\chi=\epsilon^2B(\epsilon,z)$. The limiting fold value is $B(0,0)=1/(2\sqrt3)$, and its $z$ derivative is bounded away from zero in magnitude in a uniform small neighborhood. The arclength has $\partial_\epsilon\ell\asymp1$ and $\partial_z\ell=O(\epsilon_0^2|z|)$. Holding length fixed and eliminating the angle therefore gives a transport derivative in $z$ of order $\epsilon_0^2$. At fixed $z$ the resulting transport derivative in length has order $\epsilon_0$, since $\partial_\epsilon\chi\asymp\epsilon_0$. Any two parameters consistent with the same pair of noisy reports have $z$ difference at most of order $\epsilon_0^{-1}\eta_\ell+\epsilon_0^{-2}\eta_\chi$. The exact inverse used here extends to a slightly enlarged angle band, so it also controls reports close to its endpoints.

For the transport-noise lower bound, hold arclength fixed near the middle of the angle band and vary $z$. The contrast changes by at most a constant times $\epsilon_0^2$ times the separation. For the length-noise lower bound, hold the contrast fixed. Then the angle changes with derivative in $z$ of order $\epsilon_0$, and the length derivative on that curve has the same order. Two parameter values separated by a sufficiently small constant times the corresponding noise term can give identical reports. Both pairs stay in the prescribed band, with separation capped by a constant times $r$. The larger of the two lower bounds has the order of their capped sum. This experiment estimates the continuous angle from arclength and transport without requiring a separate overlap measurement.

## Adding an overlap report to the joint fold inverse {#ou-body-intrinsic-tip-three-readouts}

If the same experiment also reports $w=\cos^3\epsilon$ with absolute error at most $\eta_w$, the minimax error for the signed fold coordinate is of order

$$
\min\!\left\{r,\ \epsilon_0^{-2}\eta_\chi+
\min\!\left(\epsilon_0^{-1}\eta_\ell,\epsilon_0^{-2}\eta_w\right)\right\}.
$$

The length and transport pair already gives the first calibration bound. The overlap recovers the angle to within $O(\eta_w/\epsilon_0)$ by the monotone angle inverse, which induces transport error $O(\eta_w)$ since $\partial_\epsilon\chi\asymp\epsilon_0$. The nonzero $z$ derivative of order $\epsilon_0^2$ gives the second calibration bound. Either pair therefore gives the corresponding upper bound.

For the transport-error lower bound, fix the angle and take opposite $z$ values. They have identical length and overlap. Their transport difference can be absorbed by the report error up to a separation of order $\min\{r,\epsilon_0^{-2}\eta_\chi\}$. For the joint calibration lower bound, vary $z$ while holding the contrast fixed as in the two-report experiment. The length and overlap derivatives on this curve have magnitudes of orders $\epsilon_0$ and $\epsilon_0^2$. Thus a coordinate separation of a sufficiently small constant times $\min\{r,\epsilon_0^{-1}\eta_\ell,\epsilon_0^{-2}\eta_w\}$ gives coinciding reports. Taking the larger of these two indistinguishability bounds gives the claimed order.

## Uniform overlap calibration from a common gate alphabet {#ou-body-intrinsic-tip-uniform-gate-calibration}

Start the normalized gate register at the same coordinate axis and require words over the native bilateral alphabet and rational connector to realize every target overlap in the continuous calibration band with error at most $\eta_w=\epsilon_0^3\delta$. If $n,m$ bound the counts of native and connector letters in every chosen word, all resulting overlaps lie in the common lattice $(4^n25^m)^{-1}\mathbb Z$. Covering a connected band of length comparable to $\epsilon_0^2$ by radius-$\eta_w$ intervals around that lattice forces their spacing to be at most $2\eta_w$. Indeed at greater spacing any connected covered interval lies in one component, which has length at most $2\eta_w$. Consequently

$$
n\log4+m\log25\ \ge\ 3\log(1/\epsilon_0)+\log(1/\delta)+O(1).
$$

For a constructive upper bound, pick for each target a real unit endpoint with that overlap. Its chord distance from the starting axis is $O(\epsilon_0)$. The connector's algebraic dense pure-factor alphabet approximates the endpoint to chord error of order at most $\epsilon_0^2\delta$ in word length $O(\log(1/\epsilon_0)+\log(1/\delta))$. For two unit vectors near the registered axis the overlap difference is half the difference of their squared chord distances from it. Thus the chord error gives overlap error at most $\eta_w$ with a sufficiently small approximation constant. A common product of the letter denominator bounds makes all prefixes of the selected bounded-length words legal on a single integer lift of the starting axis.

## Repeated measurements distinguish quadratic and signed fold readouts {#ou-body-intrinsic-tip-statistical-fold}

At a fixed small calibrated Cayley angle, observe either physical arclength or signed transport with independent Gaussian report errors of known standard deviations $\sigma_\ell$ and $\sigma_\chi$. Write $n$ for the number of repeated preparations and test the folded corner $z=0$ against nearby nonzero $z$. The two detection scales are

$$
\frac{\gamma\,\sigma_\ell^{1/2}}{n^{1/4}},\qquad
\frac{\gamma^2\sigma_\chi}{n^{1/2}}.
$$

The assertion concerns sequences for which the displayed scale tends to zero. A mean difference of magnitude $d$ in $n$ independent Gaussian reports with standard deviation $\sigma$ has relative entropy $nd^2/(2\sigma^2)$ against the null. At this fold the arclength mean changes by order $\gamma^{-2} z^2$, because the normalized length has nonzero derivative in $z^2$. The signed transport mean changes by order $\gamma^{-2}|z|$ because its normalized derivative in $z$ is nonzero. A ratio of $|z|$ to the corresponding detection scale tending to zero yields indistinguishable simple alternatives by Pinsker's inequality. If a lower bound on $|z|$ is larger than that scale by a factor tending to infinity, thresholding the absolute deviation of the sample mean from its null value gives vanishing errors uniformly in the fold neighborhood. The equal arclengths of the opposite signs give exactly equal Gaussian length laws.

The square-root inverse for the unsigned readout is the same local mechanism as the quadratic rate in the near-normalizer native endpoint process. The Poisson model retains the first-order angular perturbation in the literal addresses. The Gaussian model retains its fold coordinate in the oriented transport.

## Choosing the ordinate when the inversion uses a truncated expansion {#ou-body-intrinsic-tip-ordinate-choice}

Fix a compact interval inside the admissible ratio range with nonempty interior and a small absolute arclength tolerance $\eta$. When the inverse uses only the second coefficient, its worst-case error at a large Cayley ordinate has order

$$
\min\{1,\gamma^2\eta+\gamma^{-1}\}.
$$

The $\gamma^{-1}$ term is attained with noiseless data at an interior ratio. Indeed the omitted cubic contribution to the normalized arclength has coefficient $(D(t)-5h/6)/12^{3/2}$, which is strictly negative and bounded away from zero. The derivative of the inverse of the second coefficient is positive and bounded above and below on the interval. The noise lower bound follows from the exact arclength derivative through indistinguishable pairs. The upper bound follows from the same expansion and clipped inversion.

When the ordinate can be selected, the second-coefficient inverse therefore has optimal worst-case order $\eta^{1/3}$, attained with $\gamma$ of order $\eta^{-1/3}$. Including the explicit cubic correction gives the upper bound $O(\eta^{1/2})$ at an ordinate of order $\eta^{-1/4}$ by balancing $\gamma^2\eta$ with $\gamma^{-2}$. Both selections can use supplied positive zero ordinates. The Riemann–von Mangoldt count guarantees at least one in each multiplicative interval $[T,2T]$ for sufficiently large $T$. These rates apply to the indicated truncated inverse formulas. The exact arclength inverse has the noise bound from its exact derivative.

## Approaching the sharp tip coefficient at finite Cayley scale {#ou-body-intrinsic-tip-uniform-cubic}

Use the exact equal-normal-angle design with initial scaled latitude $a=\epsilon^3$ and angular-last competing corners. Orient the signed actual transverse contrast so the stronger branch is positive in the limit. With $\gamma$ fixed by $\cos^3\epsilon=\gamma/\sqrt{\gamma^2+1/4}$, the two contrasts have expansions

$$
\gamma^2\chi_{\rm strong}=\frac1{12\sqrt3}-\frac{\epsilon}{16\sqrt3}+O(\epsilon^2),
\qquad
\gamma^2\chi_{\rm weak}=-\frac{\epsilon}{48\sqrt3}+O(\epsilon^2).
$$

Both comparisons retain actual right joins, exact equal arclength and the same endpoint normal clock. The first family approaches the sharp leading bound at rate $\gamma^{-1}$ in the normalized contrast. At this joint scale the weak branch has negative signed contrast even though its fixed-positive-latitude leading coefficient is positive.

### Uniform shooting in the singular radial range

Write $R=r(\tau)$ for actual angular radius at normal latitude $\tau$. A spanning leg joins scaled latitudes $u<v$ with $u$ comparable to $a$, and $v$ and $v-u$ bounded away from zero. Set $R_a=r(\epsilon u)$, $R_b=r(\epsilon v)$ and $j=J/R_a$ for its Clairaut constant $J$. Its angular sweep is

$$
\theta=h j\int_{R_a/R_b}^1
\frac{dx}{r'(r^{-1}(R_a/x))\sqrt{1-j^2x^2}} .
$$

The change of variable is $x=R_a/R$. A minimizer uses the shortest angular great-circle sweep. It cannot pass through the tip, because that adds radial length $2h\epsilon u$, while a path making the angular sweep at the lower latitude adds $O(\epsilon^2u)$. A radial turn would require angular sweep bounded below by a positive constant, using the integral from the turning radius to the higher endpoint and the fact that the endpoint radius ratio tends to zero. Hence the spanning leg is monotone. The displayed integral determines $j=O(\epsilon)$ uniquely for small sweep, with derivative in $j$ bounded above and below. Its unit angular speeds at the lower and upper endpoints are $j$ and $jR_a/R_b$. Its length outside the radial contribution is

$$
hR_a j^2\int_{R_a/R_b}^1
\frac{dx}{r'(r^{-1}(R_a/x))\sqrt{1-j^2x^2}\,[1+\sqrt{1-j^2x^2}]}=O(\epsilon^3a).
$$

These bounds also hold after one derivative in the shooting variables for the stated endpoint regimes. In fact $R_a=O(\epsilon a)$, $\partial R_a=O(\epsilon a)$, and $R_a/R_b=O(a)$ with derivative $O(a)$. The derivative of $r^{-1}(R_a/x)$ is bounded by $C\epsilon a/x$ on the integration region. Its integral is $O(\epsilon a\log(1/a))$. The smooth angular chord amplitudes supply the other derivatives. Near a zero angular amplitude the vector form of the angular momentum is smooth, since $j/\theta$ depends smoothly on $\theta^2$.

For a short angular leg at scaled latitude comparable to $a$, solve in the rescaled latitude $T/a$ and angle $\theta/\epsilon$. The radius divided by $\epsilon a$ tends smoothly to half the rescaled latitude. A same-latitude comparison path bounds the minimizing length by order $\epsilon^2a$. The radial length bound keeps every minimizer at latitude comparable to $a$ in the scaled chart. The radial acceleration is of order $\epsilon^2$ and the angular equation is smooth in this chart. The lower outer latitude can therefore be adjusted as $a(1+\epsilon^2 U)$: in the unit tangent at the join the derivative of the radial component in $U$ is of order $\epsilon$, with positive limiting coefficient after division by $\epsilon$. At the high end use an additive $\epsilon^2 U$ adjustment with the same nondegeneracy. The actual right-join equations divided by $\epsilon$ then determine the two radial adjustments in a bounded neighborhood. The remaining six divided normal defects have the limiting triangular Jacobian of the fixed-latitude equal-angle construction, uniformly here by the integral estimates. This yields the two-join route. In the one-join calculation use the same high-end radial adjustment, solve the divided normal join near each limiting angular corner, and then divide the length match by $\epsilon^2$. Its derivative in the final angular chord length tends to $1/(2\rho_0)$ and the two limiting angular corners are transverse because the chord length tends to one and the available angular chord norm tends to $\sqrt2$. These invertible limits give both exact once-joined routes at every sufficiently small positive $\epsilon$.

### The signed cubic transport term

Use scaled coordinates $(T,y,z)$ in the inward latitude and an angular normal chart of radius $\rho_0$. At zeroth and first order the two-join vertices have the following coordinates. Each row records the pair $P_0,P_1$ in $P=P_0+\epsilon P_1+O(\epsilon^2)$.

| Vertex | $P_0$ | $P_1$ |
| --- | --- | --- |
| $A$ | $(0,1,0)$ | $(0,0,0)$ |
| $B$ | $(0,0,0)$ | $(0,0,0)$ |
| $C$ | $(1,0,0)$ | $(0,1/2,1/2)$ |
| $D$ | $(1,0,1)$ | $(0,1/2,-1/2)$ |
| $K_{\rm strong}$ | $(1,1,1)$ | $(0,-1/2,-1/2)$ |
| $K_{\rm weak}$ | $(1,0,0)$ | $(0,1/2,1/2)$ |

The local normal-sphere logarithm at the limiting tip normal, divided by $\epsilon$, is $P+\epsilon Q(P)+O(\epsilon^2)$ with $Q(T,y,z)=(-(y^2+z^2)/2,Ty,Tz)$. The lower angular length is one to first order. The two normal right conditions give the middle angular correction $(1/2,1/2)$. The upper prescribed angle and fixed endpoint overlap then give the $D$ row. To see the corresponding short-route correction, the upper short leg has leading angular norm one. Its initial actual radial component is negligible at the upper join, since the incoming spanning leg has upper unit angular speed $O(\epsilon a)$. Integrating the upper angular radial equation gives scaled radial increase $\epsilon^2/2+O(\epsilon^3)$, the same as for the final long leg. The lower angular radial increase is $O(\epsilon^2a)$, and both spanning legs exceed their radial lengths by $O(\epsilon^3a)$. The length match to cubic order therefore fixes both final angular chord norms at $1-\epsilon+O(\epsilon^2)$. The normal right equation in the logarithm chart gives the other angular component of each corner correction.

For a spanning leg the normalized angular sweep density in $T$ is bounded by $C u/T^2$. Its mean excess latitude above $u$ is $O(a\log(1/a))$. Thus in scaled logarithm coordinates the oriented area is within $O(a\log(1/a))$ of the broken path which first sweeps the angular chord at the lower latitude, then moves meridionally. Indeed the angular and meridional components of the area difference are controlled by the integral of $T-u$ against the angular sweep measure. The smooth quadratic chart correction obeys the same bound by integration along the strip between the spanning leg and this broken path. A short angular leg has constant scaled latitude and straight scaled angular chord up to $O(\epsilon^2)$ in position and first derivative. The replacement errors are therefore $O(\epsilon^2)$ in the scaled total area for $a=\epsilon^3$.

Close the comparison by following the long route and then reversing the short one. For a piecewise linear scaled segment $X\to Y$ with endpoint first corrections $X_1,Y_1$, its contribution to the leading area vector is $X\times Y/2$. Its first correction for the closed loop is the cross product of the segment mean of the linear endpoint correction plus $Q$ with $Y-X$. This follows by integrating the variation of $\frac12\oint P\times dP$. The resulting strong area vectors are $(-1,-1,1)$ and $(1/4,0,-1)$, and the weak ones are $(0,0,0)$ and $(-1/4,0,0)$. The common endpoint axis before normalization has coefficients $(1,-1,1)$ and $(0,1/2,1/2)$, which are orthogonal. In a radial parallel frame the curvature connection of the unit normal sphere has a linear term and remainder cubic in logarithm coordinates, by its symmetry under reversal of these coordinates. Transport with a loop of length $O(\epsilon)$ thus evaluates this oriented area up to $O(\epsilon^4)$. Transporting the endpoint axis to the radial frame changes the normalized axis by $O(\epsilon^2)$. Dotting the area vectors with the axis and using $\gamma^2\epsilon^2=1/12+O(\epsilon^2)$ gives the stated two expansions.

## Where the weak transport branch changes sign {#ou-body-intrinsic-tip-weak-sign}

Let the positive lower scaled latitude $a$ tend to zero together with the calibrated normal angle $\epsilon$. With the preceding orientation, set $a=\lambda\epsilon/\log(1/\epsilon)$ for a fixed $\lambda>0$. The weak branch satisfies

$$
\frac{12\sqrt3\,\gamma^2}{\epsilon}\chi_{\rm weak}
\longrightarrow \lambda-\tfrac14 .
$$

The sign is negative for $\lambda<1/4$ and positive for $\lambda>1/4$. There is a zero of the weak contrast at a lower scaled latitude $a_*(\epsilon)$ with $a_*(\epsilon)\sim\epsilon/[4\log(1/\epsilon)]$. The two comparison routes at this zero still satisfy the exact equal-length and right-join conditions.

The integral and shooting arguments above can hold $a$ fixed while expanding in $\epsilon$, uniformly for small positive $a$. In the spanning-leg integrals substitute $x=R_a/R$ and use $r(\epsilon T)=\epsilon T/2+O(\epsilon^2 T^2)$. For the endpoint angular velocities and the divided length and angle equations, the derivatives in $\epsilon$ through the required orders stay bounded. In particular $R_a/x$ is $O(\epsilon)$ over the entire integration region, and the lower integration limit and its scale derivatives are $O(a)$. In the low angular legs first rescale latitude by $a$ as above. The two scaled shooting systems and their first scale derivatives extend continuously to $a=0$ with invertible limiting shape Jacobians. For the transport integral, the angular density in scaled latitude, divided by the total sweep, has a bound $Ca/T^2$. Its scale derivatives at fixed scaled endpoints obey the same bound, since the density before normalization is proportional to $r(\epsilon T)^{-2}(1-J^2/r(\epsilon T)^2)^{-1/2}$. Under differentiation, terms from moving endpoints have bounded size in the scaled shooting variables. Write $r(z)=zf(z)$ with $f(0)=1/2$. After changing variables, $T f(\epsilon T)=u f(\epsilon u)/x$. The relative derivative of $u$ is bounded, so implicit differentiation gives $\partial_\epsilon T=O(T)$ throughout the region. The transformed sweep density and its scale derivative are bounded, and at each fixed $x>0$ both $T$ and its scale derivative tend to zero. In the area integral, integration by parts moves the $dT$ terms onto the angular sweep and the endpoints. The transformed integral then has dominated convergence in its first scale derivative. The angular measure and its scale correction concentrate at the lower latitude. The weighted excess latitude is $O(a\log(1/a))$. At zero scale the normalized angular density is $d\mu_a(T)\propto T^{-2}dT$. The scaled radial endpoint derivatives vanish to first order. Since $r(\epsilon T)=\epsilon T/2-\epsilon^2T^2/4+O(\epsilon^3)$ and $j=O(\epsilon)$, the derivative of this density in scale is $(T-\mathbb E_{\mu_a}[T])d\mu_a(T)$. Its total variation is $O(a\log(1/a))$. The logarithm chart area and endpoint axis therefore have continuous first scale corrections down to $a=0$, where the preceding cubic calculation supplies the correction.

Consequently the fixed-latitude leading coefficient and the cubic correction combine as

$$
12\sqrt3\,\gamma^2\chi_{\rm weak}
=\tfrac12-H\!\left(\frac{a}{1+a}\right)-\tfrac14\epsilon+o(\epsilon),
$$

where the scale remainder holds jointly as $a,\epsilon\downarrow0$. The fixed-latitude expansion gives $\tfrac12-H(a/(1+a))=a\log(1/a)-a+O(a^2\log(1/a))$. Substitution gives the stated limit, uniformly for $\lambda$ in a compact positive interval. The shooting branches vary continuously in $a$, so opposite signs on each side of $\lambda=1/4$ enclose a zero. Any zero in one fixed such bracket satisfies the claimed asymptotic by the uniform limit.

## Actual transport remains nonzero at the axial zero {#ou-body-intrinsic-tip-weak-hidden}

At the weak branch zero $a_*(\epsilon)$, compose actual transport along the long route with the inverse actual transport along the short one. In the same oriented frame as the signed cubic calculation, the vector of its antisymmetric part is

$$
\epsilon^3(-1/4,0,1/4)+o(\epsilon^3).
$$

Its norm is asymptotic to $\sqrt2\,\epsilon^3/4$, and the full transport differs between the two routes even at an exact zero of the endpoint-axis contrast. The displayed vector is perpendicular to the limiting endpoint axis $(1,-1,1)$.

To obtain the vector, keep the mixed-area correction of the weak spanning leg before projecting onto the axis. The limiting forward angular chord of that leg is $p=(-1,0)$. Relative to the broken path which sweeps at the lower latitude $a$, its mixed-area vector is $(0,-p_2,p_1)(\mu-a)$, where $\mu=a(1+a)\log((1+a)/a)$. The comparison reverses that leg, giving $(0,0,1)(\mu-a)$ in the closed-loop area to first order in $a\log(1/a)$. The weak leading broken-polygon area vanishes at $a=0$. Its change is $O(a)$ because the limiting angular-last corner varies smoothly with $a$ at this end of the family. The long route has a purely meridional middle leg at leading scale. The cubic area term at $a=0$ is $(-1/4,0,0)$ in the preceding calculation. The joint first-order expansion applies component by component before axial projection. Since $a_*\log(1/a_*)/\epsilon\to1/4$ and $a_*=o(\epsilon)$, the mixed-area term and the cubic term give the asserted vector.

## Compiling the transport that vanishes in the axial readout {#ou-body-intrinsic-tip-weak-hidden-gates}

At the axial zero, carry the full relative transport into the exact waist register and use the same axes as in the area calculation. Its antisymmetric vector has a coordinate of magnitude $\epsilon^3/4+o(\epsilon^3)=\Theta(\gamma^{-3})$. To retain its sign, the rational connector and the native bilateral gates can approximate this rotation to operator error at most a fixed small multiple of $\gamma^{-3}$ using $O(\log\gamma)$ letters. The algebraic pure-factor spectral gap gives this word length, and the antisymmetric coordinate changes by at most the operator error.

For a word of $n$ native and $m$ connector letters, the nonzero antisymmetric coordinate has magnitude at least $1/(2\cdot4^n25^m)$ in the same exact register. Relative error at most one half requires

$$
n\log4+m\log25\ \ge\ 3\log\gamma+O(1).
$$

With an integer coordinate probe of common amplitude $H$, exact integral output puts the antisymmetric report in $(2H)^{-1}\mathbb Z$. The squared norm of such an encoding is therefore $\Omega(\gamma^6)$. These precision bounds concern a registered direction perpendicular to the endpoint axis in the limit. The endpoint-axis report itself remains zero in this experiment.

## Logarithmic correction to the axial zero {#ou-body-intrinsic-tip-crossing-refinement}

Put $L=\log(1/\epsilon)$. The zero in the weak branch bracket satisfies

$$
a_*(\epsilon)=\frac{\epsilon}{4[L+\log L+\log4-1+o(1)]}.
$$

To control the error beyond the leading logarithm, use the exact transport on each spanning geodesic. In the oriented great-circle frame of its angular projection, the meridional and angular components rotate by the difference of the endpoint velocity angles, while the perpendicular angular axis is parallel. The rotation from the lower to the upper latitude in this frame is $\arcsin(J/R_b)-\arcsin(J/R_a)$. This follows from parallelism of the unit velocity and the identity that its angular component is $J/R$. Reversing the leg gives the inverse rotation with the reversed choice of angular axis. The vector form is smooth at zero angular sweep, since $j$ is odd in the sweep and $j/\theta$ is smooth in its square.

Write $r(\tau)=\tau f(\tau)$. In the variable $x=R_a/R$, the scaled latitude satisfies $T f(\epsilon T)=u f(\epsilon u)/x$. In the shooting variables the lower latitude has the form $u=aU$ with $U$ bounded above and below, and the upper latitude is bounded away from zero. For any fixed finite number of derivatives in scale and shooting variables, $T$ and these derivatives are bounded by $Ca/x$. Implicit differentiation uses the positive lower bound on $f(\epsilon T)+\epsilon T f'(\epsilon T)$. The lower integration endpoint is of order $a$ with derivatives of the same order. Differentiating the integral introduces endpoint terms, in which each $x$ derivative at that endpoint costs at most one inverse power of $a$ and is accompanied by a derivative of the endpoint of order $a$. The integrand's limit as $a\to0$ retains the factor $(1-j^2x^2)^{-1/2}$. The remaining dependence on latitude and its derivatives contributes at most $O(a\log(1/a))$ after integration. These estimates apply to the angular sweep and the radial excess divided by their indicated powers of scale.

The short angular legs depend smoothly on scale and shape variables in the rescaled coordinate $T/a$ at the lower endpoint, and in the original scaled coordinate at the upper endpoint. The divided shooting equations use the previously established vanishing orders of the join and length defects. Their uniform invertible Jacobians then bound each fixed finite number of scale derivatives of the shape variables, and their derivatives differ from their limiting $a=0$ values by $O(a\log(1/a))$. Smooth angular frame changes and the exact velocity-angle transport formula give the same control of the scale derivatives of the transport matrix. The common axis is normalized only after dividing its defining normal displacement by $\epsilon$, so its denominator has positive limit. In particular the transport contrast has a fourth-order Taylor remainder uniformly in $a$, and its third-order coefficient extends to $a=0$ with error $O(a\log(1/a))$.

The first two terms of the normalized weak contrast are therefore

$$
12\sqrt3\,\gamma^2\chi_{\rm weak}
=a\log(1/a)-a-\epsilon/4+
O\bigl(a^2\log(1/a)+\epsilon a\log(1/a)+\epsilon^2\bigr).
$$

At a zero in the bracket already established, put $B=\epsilon/(4a_*)$. The remainder divided by $\epsilon$ is $O(\epsilon)$ there. The last display gives $B-\log B=L+\log4-1+o(1)$ because $B\asymp L$, and hence $B=L+\log L+\log4-1+o(1)$. The correction applies to every zero within that bracket.

## Detecting actual transport without a registered axis {#ou-body-intrinsic-tip-weak-hidden-trace}

Write $R$ for the relative actual transport at the axial zero, viewed as a rotation of the three-dimensional tangent space. The skew vector found above gives the rotation angle and trace deficit

$$
\vartheta(R)\sim\frac{\sqrt2}{4}\epsilon^3,
\qquad
3-\operatorname{tr}R\sim\frac{\epsilon^6}{8}.
$$

Indeed the skew norm is $|\sin\vartheta(R)|$ and the trace deficit is $2(1-\cos\vartheta(R))$. Both observables are invariant under a common change of tangent frame. Bounded additive error at most $\eta$ in each of the identity and relative-transport trace reports allows deterministic distinction precisely when $2\eta<3-\operatorname{tr}R$.

In the exact waist register, a rational word $W$ with $n$ native and $m$ connector letters has $3-\operatorname{tr}W$ in $(4^n25^m)^{-1}\mathbb Z$. Achieving relative error at most one half on the nonzero deficit requires

$$
n\log4+m\log25\ \ge\ 6\log\gamma+O(1).
$$

If one uses integral outputs of three coordinate probes with common amplitude $H$, the trace deficit belongs to $H^{-1}\mathbb Z$, so the squared norm of each probe must be $\Omega(\gamma^{12})$.

The trace deficit can still be compiled with $O(\log\gamma)$ letters by approximating $R$ to operator error at most a sufficiently small constant times $\gamma^{-3}$. For any two orthogonal matrices $R,W$, the identity $3-\operatorname{tr}R=\|I-R\|_{\mathrm F}^2/2$ gives

$$
\big|\operatorname{tr}R-\operatorname{tr}W\big|
\le \tfrac12(\|I-R\|_{\mathrm F}+\|I-W\|_{\mathrm F})\|R-W\|_{\mathrm F}.
$$

Both distances to the identity are $O(\gamma^{-3})$ for this compilation. The error in the trace deficit is therefore at most a small constant times $\gamma^{-6}$, as required. The operator uses the same pure-factor spectral-gap construction as the oriented coordinate comparison.

## A native reference rotation recovers third-order trace sensitivity {#ou-body-intrinsic-tip-calibrated-trace}

Let $R$ be the relative actual transport at the axial zero. Use the oriented tangent coordinates of the cubic area computation to choose the Hurwitz reference $U$, a rotation of angle $2\pi/3$ about the axis $u=(1,1,-1)/\sqrt3$. At waist normal $i$, identify a tangent vector with the pure imaginary quaternion $Y$ by writing the ambient vector as $iY$. The native pair $(ih\bar i,h)$ for $h=(1+i+j-k)/2$ fixes the normal and acts on $Y$ by $Y\mapsto hY\bar h$. Both factors are native half-units. An unknown change of laboratory frame conjugates $R$ and $U$ by the same orthogonal matrix. The trace contrast

$$
M_U(R)=\operatorname{tr}(U^\mathsf T R)-\operatorname{tr}(UR)
$$

is invariant under this common change and has the expansion $M_U(R)=-\epsilon^3+o(\epsilon^3)$.

For an axis $n$ and angle $\vartheta$ of $R$, write its skew vector as $v=\sin(\vartheta)n$. The skew part of the reference has vector $\sin(2\pi/3)u$. In the trace, the symmetric part of $R$ cancels on subtraction, and the product of cross-product matrices has trace $-2u\cdot v$. Consequently $M_U(R)=4\sin(2\pi/3)u\cdot v$. At the axial zero the vector is $v=\epsilon^3(-1/4,0,1/4)+o(\epsilon^3)$, giving the stated coefficient.

The two trace reports can each have additive error at most $\eta$. The sign is guaranteed when $2\eta<|M_U(R)|$, and the reports can coincide at equality. The reference and its inverse are exact native waist rotations, with signed permutation matrices in the registered tangent coordinates. If a compiled word $W$ has $n$ native and $m$ connector letters, its contrast $M_U(W)$ lies in $(4^n25^m)^{-1}\mathbb Z$. Retaining relative accuracy at most one half on this nonzero contrast forces a denominator of order at least $\gamma^3$. The upper bound follows by approximating $R$ to a sufficiently small constant times $\gamma^{-3}$ in operator norm, which uses $O(\log\gamma)$ letters. The two traces then approximate their difference to order $\gamma^{-3}$. With a common integral probe amplitude $H$, the contrast lies in $H^{-1}\mathbb Z$, giving an integer squared norm lower bound of $\Omega(\gamma^6)$. The required reference is specified relative to the two routes and is carried with them under the unknown laboratory rotation.

## Four native trace references give direction-independent sensitivity {#ou-body-intrinsic-tip-native-trace-frame}

Let $u_1,\ldots,u_4$ be the four unit cube diagonals whose three coordinate signs have product $-1$. Use the native rotations $U_j$ of angle $2\pi/3$ about these axes. For any relative tangent rotation $R$ with skew vector $v$, the contrasts $M_j=\operatorname{tr}(U_j^\mathsf T R)-\operatorname{tr}(U_jR)$ satisfy

$$
M_j=2\sqrt3\,u_j\cdot v,\qquad
\sum_{j=1}^4 M_j^2=16\|v\|^2,\qquad
v=\frac{\sqrt3}{8}\sum_{j=1}^4M_j u_j .
$$

The four axes have zero sum and satisfy $\sum_j u_ju_j^\mathsf T=4I/3$. The squared sum of their contrasts therefore recovers the skew norm even when the signs of individual contrasts are omitted. The vector reconstruction uses those signs and transforms with the references under any common unknown frame change.

When the four contrast errors have magnitude at most $\eta$, the exact zero skew vector and an unknown vector of specified norm $r$ can be distinguished uniformly if and only if $\eta<r$. Indeed the frame identity gives $\max_j|M_j|\ge2r$, attained when $v$ lies along any coordinate axis. The report boxes for the zero and nonzero hypotheses intersect exactly when all corresponding coordinate differences are at most $2\eta$. Thus $r=\Theta(\epsilon^3)$ at the axial zero gives the oriented third-order precision without having to align one reference to the nonzero component.

Three of the four diagonals are enough to reconstruct the vector, with singular values $4,4,2$ for their contrast map. Their matrix of pairwise inner products has diagonal one and off-diagonal $-1/3$. No three native half-factor directions can give an isotropic positive weighted sum of the three squared contrasts. An isotropic sum of three rank-one terms in dimension three would make the three weighted columns orthogonal after a common rescaling, while distinct cube-diagonal axes are never orthogonal. The four-reference formula realizes this isotropy with exact native rotations.

There is also a sharp cost to dropping the fourth reference when each contrast has its own error bound. Let $A$ be the contrast matrix with any three of the four rows. Then $AA^\mathsf T=16I-4\mathbf 1\mathbf 1^\mathsf T$, and $\|A^{-1}m\|^2=(\|m\|^2+(\sum_i m_i)^2)/16$. On the report cube $\|m\|_\infty\le1$, this expression has maximum $3/4$, attained when all three coordinates are one. Hence $\min_{\|v\|=r}\|Av\|_\infty=2r/\sqrt3$. The sharp three-reference distinction condition is accordingly $\eta<r/\sqrt3$, compared with $\eta<r$ for four. Replacing a diagonal representative by its negative only changes the corresponding report sign.

The reconstruction formulas also give the exact minimax Euclidean error for an unrestricted vector with deterministic contrast errors. With four references, apply the transpose contrast matrix divided by $16$ to the reports. Its operator norm is $1/4$, and the four-dimensional error has Euclidean norm at most $2\eta$. This achieves error at most $\eta/2$. Two opposite coordinate-axis vectors of norm $\eta/2$ have the same admissible report zero, giving the matching lower bound. With three references, inverse reconstruction and the corresponding report cube instead give the sharp error $\sqrt3\eta/2$. The lower bound uses the opposites of the inverse image of the corner with all report errors equal to $\eta$. These two errors also hold on any fixed ball of skew vectors once $\eta$ is small enough for the lower-bound pairs to lie in that ball.

## Sharp trace sensitivity under independent reference tilts {#ou-body-intrinsic-tip-reference-mounting}

Give each native reference axis an unknown independent angular error at most $\alpha\in[0,\pi/2]$, and keep its rotation angle equal to $2\pi/3$. Let the true skew vector have norm $r$. For the sets of either four or three diagonal axes above, the least possible value of the largest absolute trace contrast is

$$
2\sqrt3\,r\,
\left[s_k\cos\alpha-\sqrt{1-s_k^2}\sin\alpha\right]_+,
\qquad s_4=\frac1{\sqrt3},\quad s_3=\frac13 ,
$$

where $[x]_+=\max\{x,0\}$. This takes the minimum over the direction of the skew vector and all allowed axis tilts. Thus the reference tilts alone can give a zero contrast at every reference exactly when $\alpha\ge\arcsin s_k$.

For a fixed unit skew direction $n$ and nominal unit axis $u$, let $x=|u\cdot n|$. The shortest rotation of $u$ into the plane orthogonal to $n$ has angle $\arcsin x$. Rotating toward that plane by at most $\alpha$ gives the least possible absolute dot product $\sin([\arcsin x-\alpha]_+)$. This quantity is nondecreasing in $x$. Independence of the tilts lets each reference attain its own minimum, so the largest contrast is controlled by $\max_j|u_j\cdot n|$. The corresponding minimum over directions is $s_k$ by the exact report-cube calculations for three and four references. Taking a direction attaining $s_k$ and tipping each axis toward the plane gives equality.

If the reported contrasts themselves additionally have independent absolute errors at most $\eta$, uniform deterministic distinction from zero skew is possible exactly when

$$
\eta<\sqrt3\,r\,
\left[s_k\cos\alpha-\sqrt{1-s_k^2}\sin\alpha\right]_+.
$$

The null report box has coordinate radii $\eta$. It intersects the box for a possible nonzero skew precisely when every true contrast has magnitude at most $2\eta$. This angular-tolerance model treats the tilt as an instrument error on the ideal native reference. The skew-axis rotation of the unknown laboratory frame can still be common to the measured and reference carriers.

## The order of a smooth frame-invariant readout {#ou-body-intrinsic-tip-frame-invariant-precision}

Let $F$ be any twice continuously differentiable scalar observable of the relative tangent rotation on a neighborhood of the identity. Assume it is invariant under conjugation by the unknown laboratory rotation. In the small-rotation coordinates $F(\exp K_b)$, where $K_bx=b\times x$, there is a real constant $\kappa_F$ with

$$
F(\exp K_b)=F(I)+\kappa_F\|b\|^2+o(\|b\|^2).
$$

Conjugation sends $b$ to $Qb$ for a laboratory rotation $Q$. The derivative at zero is an invariant linear functional on the three-dimensional rotation representation, so it vanishes. The invariant Hessian is a scalar multiple of the identity, as follows by testing coordinate half-turns and cyclic permutations. Therefore every such smooth observable changes by at most order $\epsilon^6$ at the axial zero, and the trace deficit has a nonzero coefficient at that order.

The rotation angle is also a conjugacy invariant and changes by order $\epsilon^3$. In the same local coordinates it is exactly $\|b\|$, with a nondifferentiable point at zero. If the instrument outputs a trace with absolute error at most $\eta$, inverting the trace to report the angle near identity allows error of order $\sqrt\eta$. The exact deficit is monotone in the angle, and at zero the adverse trace error $\eta$ corresponds to an angle of order $\sqrt\eta$. Thus the angle need not carry first-order directional information even when it can be measured directly. A joint reference as in the preceding experiment gives a smooth observable linear in the skew vector by keeping a relative direction.

## Four forward traces recover small rotations {#ou-body-intrinsic-tip-one-sided-trace}

The four native references also give a local inverse using a single trace for each reference. Let $R$ have angle $\vartheta$ near zero, with axis $n$ and skew vector $v=\sin\vartheta\,n$. For the four references $U_j$ of angle $2\pi/3$, put $m_j=\operatorname{tr}(U_j^\mathsf T R)$. Rodrigues' formula gives

$$
m_j=\sqrt3\,u_j\cdot v
+\tfrac12(1-\cos\vartheta)\bigl(3(u_j\cdot n)^2-1\bigr).
$$

Each reference has trace zero, and the symmetric and antisymmetric contributions in this formula sum separately to zero over the four axes. The map into the sum-zero report space is therefore smooth near $v=0$. Its derivative has first term $\sqrt3\,u_j\cdot v$, whose matrix has three singular values equal to $2$. The inverse function theorem gives a smooth local inverse from that report space. Three forward traces also have a local inverse, since any three of the four directions are linearly independent.

On the set $\|v\|\le r$ of rotations near the identity, with each forward trace error at most $\eta$, the four-reference deterministic minimax Euclidean error has lower bound $\eta$ for $\eta\le r$. Choose opposite skew vectors along one coordinate axis with norm $\eta$. Their symmetric report terms agree, and each trace difference has magnitude $2\eta$, so the report boxes meet. For the upper bound, project the four reported values onto the sum-zero space and apply the smooth local inverse. The projection does not increase Euclidean error, which is at most $2\eta$. The inverse derivative has operator norm at most $(1+O(r))/2$ throughout this range and a slightly enlarged neighborhood, yielding upper bound $(1+O(r))\eta$ for sufficiently small $\eta$ relative to $r$. Thus in the small-rotation regime the first-order reconstruction constant is one per unit of forward trace error.

The first-order minimax constant with three forward traces is $\sqrt3$. Let $A_3$ be the derivative consisting of three rows $\sqrt3\,u_j^\mathsf T$. The inverse cube calculation for the paired contrasts gives $\|A_3^{-1}\|_{\infty\to2}=\sqrt3$. Applying the smooth inverse gives an upper bound $(\sqrt3+O(r))\eta$ in the same range. For the lower bound take the opposite skew vectors $\pm A_3^{-1}(\eta\mathbf 1)$. The even terms in the trace formula agree and the two linear terms differ by $2\eta\mathbf 1$, so the reports can coincide. The three exact traces also determine the fourth by the sum-zero identity.

## Exact angular range of the four forward traces {#ou-body-intrinsic-tip-forward-trace-aperture}

Let $R$ be conjugation by the unit quaternion $q=c+x$ with $c>0$, so its rotation angle is $\vartheta=2\arccos c$. For the four references of the preceding experiment, write $h_j=(1+\sqrt3\,u_j)/2$ for their quaternion factors. These four vectors are an orthonormal basis of the ambient quaternion space. The relative trace formula gives

$$
1+m_j=4\langle h_j,q\rangle^2,\qquad
q=\frac12\sum_{j=1}^4\sqrt{1+m_j}\,h_j
\quad\text{if}\quad \vartheta\le\pi/3 .
$$

Indeed $\langle h_j,q\rangle=(c+\sqrt3\,u_j\cdot x)/2$ and $\vartheta\le\pi/3$ implies $c\ge\sqrt3\|x\|$. The four coordinates are nonnegative and can be recovered by their positive square roots. This gives injectivity on the entire closed angular ball of radius $\pi/3$. Every larger angular ball contains distinct rotations with the same four forward traces. At $q_*=(\sqrt3-u_1)/2$ the angle is $\pi/3$ and the first coordinate in the reference basis is zero. The unit seeds $\sqrt{1-d^2}\,q_*\pm d h_1$, for arbitrarily small positive $d$, have identical squared reference coordinates and are both in any larger ball. Their scalar coordinates are positive, so the two seeds represent different rotations.

At this limiting angular radius the inversion has sharp Euclidean noise order $\sqrt\eta$ for bounded error at most $\eta$ in each trace. Taking nonnegative square roots of the clipped reports gives an upper bound of this order, and normalizing the resulting quaternion preserves the order. For a lower bound use $q_*$ and the positive perturbation $\sqrt{1-d^2}\,q_*+d h_1$. Its scalar coordinate is at least that of $q_*$ for small $d$, so both lie in the closed angular ball. Every trace changes by at most $4d^2$, while the quaternion distance has order $d$. Taking $d$ of order $\sqrt\eta$ gives two seeds whose report boxes intersect. On each fixed smaller ball the reference coordinates have a positive lower bound, so the inverse is Lipschitz in the reports there.

## A fifth trace extends exact recovery to a right angle {#ou-body-intrinsic-tip-fifth-trace}

Add the plain trace of $R$ to the four native forward traces. The five reports identify every rotation of angle at most $\pi/2$. Any larger angular ball contains two distinct rotations with the same five reports. At the closed right-angle boundary, deterministic bounded trace error $\eta$ gives a sharp quaternion reconstruction error of order $\eta^{1/3}$.

In the native orthonormal basis write $q=\sum_j x_j h_j$ and choose its lift with positive real part. The four forward traces give the squares $x_j^2$ and the plain trace gives $\sum_j x_j=2\operatorname{Re}q$. A rotation of angle at most $\pi/2$ has $\sum_j x_j\ge\sqrt2$. At most one of the coordinates can be negative, since if two were negative the sum of the other two would be at most $\sqrt2$. If two sign assignments have equal sums, they either have equal signs at every nonzero coordinate or place their lone negative sign at two different coordinates of equal magnitude $d>0$. Those two coordinates cancel in the latter case, leaving a sum at most $\sqrt{2(1-2d^2)}<\sqrt2$. This proves injectivity. For any larger ball use $(d,-d,a,a)$ and $(-d,d,a,a)$ in the native basis, with $a=\sqrt{(1-2d^2)/2}$ and small positive $d$. Both have the same squared coordinates and sum $2a$, and their rotation angles tend to $\pi/2$ from above.

For the upper noise bound, compare any two unit lifts compatible with the same five reports. The differences of squared coordinates are $O(\eta)$ and the difference of their sums is $O(\eta)$, since the real parts have a positive lower bound. If the signs agree, the square-root bound gives distance $O(\sqrt\eta)$. When only one lift has a negative coordinate, comparison of the sums of absolute coordinates bounds its negative magnitude by $O(\sqrt\eta)$ as well. In the remaining case write the changing signed coordinate pairs as $(-p,q)$ and $(p',-q')$, where the four magnitudes are nonnegative. The sum condition and the bound on the remaining two coordinates in each lift give

$$
q-p\ \ge\ \frac{p^2+q^2}{\sqrt2},
\qquad
p'-q'\ \ge\ \frac{p'^2+q'^2}{\sqrt2}.
$$

Let $d$ be the largest of these four magnitudes. If $d$ exceeds a sufficiently large constant times $\sqrt\eta$, all four magnitudes are bounded below by a positive constant times $d$. This follows from $q\ge p$, $p'\ge q'$ and the $O(\sqrt\eta)$ differences between $p,p'$ and between $q,q'$. The squared report bounds then improve these two differences to $O(\eta/d)$. Adding the displayed inequalities yields $d^2=O(\eta/d)$, so the full lift distance is $O(\eta^{1/3})$. Selecting any compatible lift gives the uniform upper bound.

For the lower bound take lifts $(-p,q,a,a)$ and $(q,-p,a,a)$ with $q=p+4p^2$, $p>0$ small and $a=\sqrt{(1-p^2-q^2)/2}$. They have the same sum at least $\sqrt2$. Indeed the deficit $\sqrt2-2a$ is at most $\sqrt2(p^2+q^2)\le4p^2$ for sufficiently small $p$. All squared-coordinate differences are $O(p^3)$, whereas their separation is of order $p$. Taking $p$ to be a sufficiently small constant times $\eta^{1/3}$ produces compatible reports. The argument uses the same registered native axes under any common unknown laboratory rotation.

## How many inverse references extend recovery past a right angle {#ou-body-intrinsic-tip-inverse-reference-count}

Keep the four native forward traces and the plain trace, and add the forward trace against the inverse of a selected reference $h_j$. With $q=\sum_j x_jh_j$ and $c=\operatorname{Re}q=\sum_jx_j/2>0$, the inverse reference satisfies $\bar h_j=1-h_j$. Its report $\widetilde m_j$ therefore satisfies

$$
1+\widetilde m_j=4(c-x_j)^2,\qquad
x_j=\frac{c^2+x_j^2-(c-x_j)^2}{2c}.
$$

Every selected inverse reference gives the signed coordinate $x_j$. Three of them suffice for exact recovery on every closed angular ball of radius less than $\pi$, since the remaining coordinate follows from the sum. The inverse is Lipschitz on any fixed such ball. The denominator $c$ has a positive lower bound there, and $c$ itself is the positive square root of the quantity given by the plain trace. This reconstructor uses the same eight reports at every seed in the ball.

Any set of at most two inverse references leaves at least two indices unmeasured. Put the two varying coordinates of the same-report pair from the preceding section at those indices and put the two equal coordinates at the other indices. Their forward squares and sums match. The selected inverse reports also match because those coordinates themselves agree. This proves that the injectivity radius remains $\pi/2$ with at most two additional inverse references. At the closed right-angle boundary, the corresponding near-collision from the preceding section still agrees in all selected inverse reports and gives the same $\eta^{1/3}$ lower bound. The upper bound obtained without the inverse references continues to apply.

At angle $\pi$, $c=0$ and all inverse reports equal their forward counterparts. The exact ambiguity includes the three distinct half-turns about the coordinate axes in the imaginary basis, whose four forward squares each equal $1/4$. These statements concern rotations, with the two opposite quaternion lifts identified.

## The exact adaptive cost of inverse references {#ou-body-intrinsic-tip-adaptive-inverse-count}

After the four native forward traces and the plain trace, an exact inverse reference can test the sign at an adaptively selected coordinate. For a closed angle ball of radius $\Theta<\pi$, the smallest worst-case number of extra inverse reports is

| Radius of the angle ball | Extra inverse reports |
| --- | --- |
| $0\le\Theta\le\pi/2$ | $0$ |
| $\pi/2<\Theta<2\arccos(1/\sqrt3)$ | $1$ |
| $2\arccos(1/\sqrt3)\le\Theta<2\pi/3$ | $2$ |
| $2\pi/3\le\Theta<\pi$ | $3$ |

The first five reports give the four coordinate magnitudes and the positive coordinate sum $S=2\operatorname{Re}q$. The feasible negative subsets of the nonzero coordinates are exactly those whose total magnitude is half the difference between the sum of the magnitudes and $S$. Testing an inverse reference decides membership of its index in the unknown subset.

When $S>1$, no feasible subset has three negative coordinates, because only one positive coordinate would remain. A singleton and a pair cannot have the same total magnitude if they share an index. If they are disjoint and have the same total magnitude, the signed sum equals the remaining coordinate magnitude and is at most one. Thus all feasible subsets have the same size after omitting zero coordinates. Different singleton choices have equal magnitudes. An ambiguity among three singletons of common magnitude $d$ and remaining magnitude $a$ gives $S=a+d\le2/\sqrt3$ by $a^2+3d^2=1$. Four singleton choices give $S=1$. Two feasible pairs cannot be disjoint, since with equal pair sums this would give $S=0$. If there were three feasible pairs, they would form a star or a triangle. In a star the three leaves have the same magnitude $d$, and the center has magnitude $a$. One then has $S=d-a\le1$. In a triangle the three vertices have the same magnitude $d$, so $S=a-d\le1$. Both contradict $S>1$. Hence there are at most two candidates for $S>2/\sqrt3$, and at most three for $S>1$. Each membership query can split any remaining family with at least two candidates. With no restriction beyond $S>0$, three signed coordinates always determine the fourth.

For the sharp bounds, the two-coordinate indistinguishable pair above occurs arbitrarily close above $\pi/2$. Equality $S=2/\sqrt3$ allows the three singleton choices with magnitudes $(d,d,d,3d)$, $d=1/\sqrt{12}$. Each of the three possible changing indices can distinguish one candidate from the other two. Finally the four magnitudes all equal to $1/2$ and a single negative sign give $S=1$. Every inverse query can exclude at most one candidate on the branch in which the queried sign is positive, so three queries are necessary. These examples also assign the equality cases in the table.

## Inverse-reference precision near a half-turn {#ou-body-intrinsic-tip-inverse-near-half-turn}

Keep the four forward traces, the plain trace and three inverse references. On the seed set $c=\operatorname{Re}q\ge c_0$ with $0<c_0\le1/4$, the uniform deterministic minimax quaternion error with individual trace error at most $\eta$ has order

$$
\min\{1,\eta/c_0\}.
$$

Distances between rotations use the smaller quaternion chord distance over the two choices of sign. The constants are uniform as the allowed angle approaches $\pi$.

For the upper bound take any two compatible lifts with positive scalar parts $c,c'$, native coordinates $x_j,x'_j$, and relabel the measured inverse indices as $1,2,3$. The forward and plain traces bound the differences of $x_j^2$ and $c^2$ by $O(\eta)$. Combining these with the inverse traces gives $|c x_j-c'x'_j|=O(\eta)$ for the three measured indices. If both scalar parts are at least $1/8$, the bound on their squares gives $|c-c'|=O(\eta)$. Otherwise, for sufficiently small $\eta$, both are at most $1/4$. With $|x_1|,|x_2|,|x_3|\le1/10$, the unit length condition would give $|x_4|\ge\sqrt{97/100}$, and $|\sum_jx_j|>1/2$ would contradict $c\le1/4$. Thus one measured coordinate has magnitude at least $1/10$. The corresponding coordinate of the second lift has comparable magnitude for small $\eta$. The forward squares estimate the difference of these magnitudes by $O(\eta)$. The absolute products then give $|c-c'|=O(\eta)$. Dividing the three product differences by $c\ge c_0$ bounds the three signed coordinate differences by $O(\eta/c_0)$. The fourth follows from the coordinate sum. Selecting any compatible lift gives the upper bound, with a constant bound for larger errors.

For a matching pair put $(d,-d,a,b)$ and $(-d,d,a,b)$ in the native basis, with $a+b=2c_0$, $a^2+b^2=1-2d^2$ and $d>0$ sufficiently small. These equations have real solutions uniformly in $c_0$. The forward and plain traces agree exactly. For either coordinate that changes sign, the inverse trace difference has magnitude $16c_0d$. The other inverse reports agree. Taking $d$ a sufficiently small constant times $\min\{1,\eta/c_0\}$ produces a coincident report and two distinct rotations of chord distance $2\sqrt2\,d$. This lower bound even allows all four inverse references.

## A rational reference resolves the half-turn boundary {#ou-body-intrinsic-tip-cover-half-turn}

At angle $\pi$, write the quaternion lift as the pure imaginary unit vector $x=(x_1,x_2,x_3)$. Its sign represents the same rotation. The four native forward traces determine the three off-diagonal products $x_1x_2,x_1x_3,x_2x_3$. Indeed for the four native sign triples $\beta_j$ of product $-1$, one has $1+m_j=(\beta_j\cdot x)^2$. Expanding gives the constant $\|x\|^2=1$ plus twice a signed sum of the three off-diagonal products. The three sign columns are orthogonal on these four triples.

If all three components are nonzero, the products determine each squared component by taking the product of the two entries incident to it and dividing by the third. If exactly two components are nonzero, the support and their product are determined, while their squared sizes can be exchanged. With just one nonzero component the coordinate axis is undetermined. Add a forward trace against one rational reference quaternion with imaginary part $a$, where the three $a_i^2$ are pairwise distinct. Its squared overlap, after subtracting the already known mixed terms, gives $\sum_i a_i^2 x_i^2$. This distinguishes all the remaining pairs. For two nonzero components, exchanging their squared sizes changes the new reading by a nonzero multiple of their difference. For one nonzero component the reading is the corresponding $a_i^2$.

An admissible reference in the alphabet with the rational connector is obtained by multiplying the pure factors $g_i^2 g_j^4$, where $g_i=(3+4i)/5$ and $g_j=(3+4j)/5$. Its three squared imaginary coordinates are distinct. With the native alphabet alone, an extra available rotation is represented by a Hurwitz unit. Its squared imaginary coordinates either coincide or vanish at two indices. Therefore a single extra native reference cannot distinguish all three coordinate half-turns. Two native axial references suffice, by determining two squared components and obtaining the third from their sum.

The nine reports consisting of the four native forward traces, three selected inverse traces, the plain trace and the additional rational reference identify every tangent rotation. Away from angle $\pi$ this follows from the inverse-reference formula. At angle $\pi$ it follows from the product calculation above, and the plain trace distinguishes the half-turn boundary. The recovery is uniformly Lipschitz with respect to small deterministic report error. To verify this, the report map is smooth on the projective unit sphere. At a half-turn the difference of the forward and inverse squared overlaps for index $j$ gives the derivative of $2cx_j$ in the scalar direction, where $c=\operatorname{Re}q$ and $x_j$ here is the native-basis coordinate. At least one selected $x_j$ is nonzero because their four-coordinate sum vanishes and the lift has unit norm. On the tangent space of pure imaginary unit vectors, the off-diagonal product differentials already have trivial joint kernel with one or three nonzero components. With two nonzero components their only possible kernel occurs at equal absolute components, where the new weighted-square differential is nonzero because the two $a_i^2$ differ. Thus the derivative is injective at every half-turn. At positive scalar component the explicit inverse already gives injectivity of the derivative. Local inverse estimates and compactness give a uniform Lipschitz inverse, and a pair of nearby rotations with report separation at most a constant times their distance gives the matching linear lower order.

## Six registered traces are sufficient on the entire rotation group {#ou-body-intrinsic-tip-six-trace}

For a unit quaternion reference $h$, the relative trace gives $4\langle h,q\rangle^2-1$ on the unit quaternion lift $q$ of a rotation. The lift is known to have unit norm. Six fixed references suffice to determine the rotation on all of $\mathrm{SO}(3)$. Five cannot suffice, even with freely chosen real references. With deterministic absolute noise at most $\eta$ in each report, the six-reference design has uniform reconstruction error of order $\eta$ in projective chord distance.

Here is the criterion used to construct the six references. For each division of the six reference vectors into two sets, check that their orthogonal complements contain no pair of orthogonal nonzero vectors, one from each complement. Indeed for two unit lifts $q,q'$ their difference and sum are orthogonal. An equal report at a reference means that it annihilates at least one of those vectors. Conversely, given the two nonzero orthogonal vectors, scale them by a common factor so that the half-sum and half-difference are unit lifts. Their reports agree, and the two lifts give distinct rotations. With five references a split into three and two always admits this construction. The complement of the first three has dimension at least one, and that of the other two has dimension at least two, so the second vector can be chosen perpendicular to the first.

For six references the criterion means that every four are independent and that the two normal vectors of every complementary pair of triples have nonzero dot product. A dependent four-set would allow a split into four and two, and when the four-set is independent its complement is zero. With all four-sets independent, a three-set has a one-dimensional complement, so the dot product implements the remaining criterion. Use the following six quaternion rays, normalizing each to unit length for the actual report:

$$
(1,0,0,0),\ (0,1,0,0),\ (1,-1,-1,1),\ (1,-1,1,1),\
(49,-168,-168,576),\ (49,-168,-576,-168).
$$

The first four are native Hurwitz rays. The last two are represented by the factors $g_i^2g_j^2$ and $g_i^2g_k^2$ with $g_e=(3+4e)/5$, available from the rational connector and native conjugations. Run `python3 experiments/ch39-omega-research/replay/native-trace-reference-certificate.py` from the experiment repository root to verify the fifteen four-row determinants and the ten normal-vector dot products. It also checks that every five-element subset of the twelve native rays has a dependent four-set, or a triple whose nonzero normal lies in the span of the remaining pair. Either condition obstructs recovery with that native subset and an arbitrary sixth reference. In the latter case the other triple contains this pair, so its orthogonal complement is perpendicular to the normal of the first triple. Thus at least two references outside the native group are needed among six. Repeated references reduce the number of distinct observations and cannot improve this conclusion.

For stability, take any orthonormal pair of vectors $u,v$ in quaternion space. The maximum of $|\langle h_j,u\rangle\langle h_j,v\rangle|$ over the design has a positive lower bound by the criterion and compactness. For distinct rotations, take $u,v$ in the directions of the difference and sum of their lifts. Choose their signs so that the difference is the projective chord, and the sum has norm at least $\sqrt2$. Factoring the difference of squared reports then gives a lower bound proportional to that chord. The smooth trace formulas give the opposite bound. Any compatible lift recovers the rotation with error $O(\eta)$, and nearby lifts give the matching lower order. This result uses registered reference rotations and remains valid under an unknown common change of laboratory frame.

## Nine fixed traces are necessary with native references alone {#ou-body-intrinsic-tip-native-trace-minimum}

The twelve native rays form three orthonormal bases. They consist of the four coordinate rays and the two sets of half-units obtained by separating the signs of the three imaginary coordinates according to their product. Distinct unit vectors from different bases have absolute inner product $1/2$. Among nine fixed native references, full recovery of a unit quaternion up to sign holds exactly when three references are chosen from each basis. In particular eight fixed native references are insufficient, while there are $4^3=64$ successful sets of nine.

If at least two rays from one basis are omitted, take these two rays as candidate unit lifts. Every measured reference in that basis has overlap zero with both, and every measured reference in the other bases has squared overlap $1/4$ with both. Their relative trace reports therefore coincide. This rules out all sets with fewer than nine distinct references and all sets of nine with unequal basis counts. The difference between the two candidate lifts is a positive projective chord, so the obstruction holds even with exact traces.

For sufficiency, the four squared overlaps with each orthonormal basis sum to one. With three reports per basis, recover the omitted square by subtraction. The complete table of twelve squares gives the diagonal entries of $qq^\mathsf T$ from the coordinate rays. The eight half-unit squares give its six off-diagonal entries: expand their overlaps and take the signed averages against each nonconstant character of degree one or two in the three imaginary signs. Thus the table determines $qq^\mathsf T$ and hence the rotation. The same linear operations bound the error in that matrix by a constant times the largest report error. On unit quaternions,
$$
\|qq^\mathsf T-q'q'^\mathsf T\|_{\mathrm F}^2=2(1-\langle q,q'\rangle^2),
$$
which is comparable to squared projective chord distance. This gives uniform Lipschitz recovery with any successful nine-reference set and matches the exact reference budget for the full native table.

## Fixed trace budgets with missing or corrupted reports {#ou-body-intrinsic-tip-trace-report-errors}

Suppose up to $r$ trace reports are missing at known positions and up to $t$ of the remaining reports can have arbitrary errors at unknown positions. Every other report has deterministic absolute error at most $\eta$. The minimum number of fixed registered traces for uniformly $O(\eta)$ recovery on $\mathrm{SO}(3)$ is $6+r+2t$. At this minimum, the maximum native count is four and at least $2+r+2t$ must lie outside the native alphabet. The bounds apply to the entire rotation group and to the projective chord distance of the unit quaternion lift.

Write $s=r+2t$. To attain the bound, select a list of $6+s$ references such that every six satisfy the four-row and complementary-triple criterion. A compatible rotation fits all but at most $t$ of the received reports within $\eta$. Its good positions intersect the true rotation's good positions in at least six reports, where the two predictions differ by at most $2\eta$. The six-reference lower bound on report separation then gives $O(\eta)$ error, uniformly over the finitely many subsets.

For the converse, if a subset of $n-s$ reports cannot distinguish two rotations, the remaining positions can be used to make the two received lists identical. Erase up to $r$ positions, divide up to $2t$ other positions into two sets of at most $t$ each, and use one rotation's prediction on each set. Thus each rotation accounts for the list with no more than $t$ arbitrary changes. When $n\le s$, the same construction uses every position. With $n<6+s$, at most five common positions are necessary and even five freely chosen references have an ambiguity. At $n=6+s$, five native entries among the references also give an ambiguity. Keep these five and any sixth as the common subset. With five distinct native entries, the earlier five-native obstruction applies. With repeated entries the common subset has at most five distinct references.

To obtain four native references and $2+s$ connectors, retain the four native rays of the six-reference design. For each six-subset, regard its other entries as independent projective variables. Its determinant and normal-product conditions define a nonempty open dense set in the product of projective spheres. Indeed the subset's fixed native entries can always be completed to the displayed six-reference design by assigning the omitted native rays and its two connector rays to the variable positions. The finitely many bad determinant and normal-product loci are zero sets of real analytic functions on the connected product of unit spheres, and each function is nonzero at this completion. The finite intersection of the open dense sets is open and nonempty. It contains a tuple of available connectors since the powers of each $g_e^2$ are dense in its coordinate circle. Its real part $-7/25$ cannot be the cosine of a rational multiple of $\pi$, since twice that cosine would be a rational algebraic integer. Two coordinate circles generate the unit quaternions by Euler angle decomposition.

For one missing report, three connector references suffice in addition to the four native ones. Use the rays of
$$
(49,168,168,576),\ (49,168,-576,168),\ (14167,-2856,-5208,-2856).
$$
For one arbitrary corrupted report, add $(4375,-12648,8064,0)$ as the fourth connector. The integer certificate in the preceding section generates these four rays from signed words in $g_i^2,g_j^2,g_k^2$, and checks all 28 six-subsets of the eight-reference design. Each of the seven six-subsets of the one-erasure design is among these. The same stability comparison retains the $\gamma^{-3}$ transverse signal at the sharp axial zero when the bounded error on the good reports is sufficiently small relative to $\gamma^{-3}$.

## Repeated native reports with the same error budgets {#ou-body-intrinsic-tip-native-trace-report-errors}

Under the same missing and corrupted report model, restrict every reference to a native ray and allow repeated reports from the same ray. Set $s=r+2t$ and $m=s+1$. Then the least total number of reports is $3(2m+(m\bmod 2))$. With no omissions or corruptions the design requires nine reports. One erasure requires twelve and one arbitrary corrupted report requires twenty-one.

For any two rays in one of the three native bases, their multiplicities must sum to at least $m$. Otherwise all copies of both rays can be excluded from the common positions. The remaining native rays give identical predictions on the two omitted rays as candidate lifts, and the same erasure and corruption construction makes the entire received list ambiguous. If the multiplicity condition holds, removal of at most $s$ positions leaves at least three represented rays in every basis. Their joint reports suffice with a uniform Lipschitz error bound from the native nine-reference calculation.

In each basis let $a$ be the smallest multiplicity. For $a\le\lfloor m/2\rfloor$, each other multiplicity is at least $m-a$ and the total is at least $3m-2a$. For $a>\lfloor m/2\rfloor$, all four are at least $\lceil m/2\rceil$. These bounds give the claimed minimum in each basis, attained by multiplicities $(\lfloor m/2\rfloor,\lceil m/2\rceil,\lceil m/2\rceil,\lceil m/2\rceil)$. The three bases have disjoint rays so the three budgets add.

## A computable lower bound on the separation of trace reports {#ou-body-intrinsic-tip-trace-margin}

Normalize the six quaternion references $h_j$ to unit length. Let $D$ be the least absolute determinant of four distinct rows, and let $P$ be the least absolute inner product of the two cofactor normals from complementary triples. The cofactor normals here are formed from the normalized rows without rescaling the normals. Then for any two rotations with unit lifts $q,q'$ and projective chord distance $d$,
$$
\max_j |\operatorname{tr}(h_j^{-1}q)-\operatorname{tr}(h_j^{-1}q')|
\ \ge\ 4\min(D^2/16,P^2/36)\,d,
$$
where the trace is taken in the three-dimensional rotation representation. For more than six references, take the minima over all six-subsets. The same bound then holds for any six that remain in the common good positions.

To prove the bound, take distinct projective lifts and choose signs so that $q-q'$ has norm $d$. Let $u,v$ be the mutually orthogonal unit vectors in the directions of $q-q'$ and $q+q'$. Put $\delta=\max_j|\langle h_j,u\rangle\langle h_j,v\rangle|$. Each row has an overlap at most $\sqrt\delta$ in absolute value with at least one of $u,v$. Assign that row to one such direction. If a group has four rows, expand their determinant along the column given by that direction. The four cofactors have magnitude at most one by Hadamard's inequality, so $D\le4\sqrt\delta$.

Otherwise the partition is into two triples. For the triple assigned to $u$, write each row as its projection to $u^\perp$ plus its component along $u$. In the exterior product of the three rows, terms involving two or three components parallel to $u$ vanish. The terms involving one such component have combined norm at most $3\sqrt\delta$. Taking the cofactor normal gives a vector whose component perpendicular to $u$ has norm at most $3\sqrt\delta$. The second normal satisfies the corresponding bound with $v$. Each normal has norm at most one. Since $u$ and $v$ are orthogonal, their normals have inner product bounded by $6\sqrt\delta$ in absolute value. This yields $P\le6\sqrt\delta$. The difference of the two traces factors as $4\langle h_j,q-q'\rangle\langle h_j,q+q'\rangle$ and $\|q+q'\|\ge\sqrt2$, proving the stated bound.

For the six-reference design, exact replay gives $D=44268/390625$ and $P=9996/390625$. Its bound on trace separation exceeds $7.27\cdot10^{-5}d$. For the seven-reference and eight-reference designs the bounds exceed $1.64\cdot10^{-6}d$ and $4.68\cdot10^{-7}d$ on any six surviving references. These constants follow from rational arithmetic and suffice to convert a bound on good report error into an explicit reconstruction guarantee. If the relevant constant is $C$, any compatible lift lies within $2\eta/C$ of the true lift.

## The weak branch's three leading transport coordinates {#ou-body-intrinsic-tip-weak-transport-vector}

At a fixed scaled latitude $a>0$ in the weak branch bracket, write $b=1+a$, $t=a/b$, $v=1+t$ and $d_0=v^2-1$. Define $s=1-\sqrt{1-d_0^2}$, $k_y=(s+d_0)/2$ and $k_z=(s-d_0)/2$. Finally put $M=ab\log(b/a)-a$. The leading full relative transport in the preceding orientation is
$$
\lim_{\epsilon\downarrow0}\epsilon^{-2}V
=\bigl(-s/2,\ k_z(M-1),\ k_y+(1-k_y)M\bigr).
$$
The first and third entries already separate the routes at fixed positive $a$ in the strict bracket. The endpoint-axis projection is $[s/2+(1-s)M]/\sqrt3$, which reproduces the weak scalar coefficient.

Use the scaled vertices $A=(a,1,0)$, $B=(a,0,0)$, $C=(b,0,0)$ and $D=(b,0,1)$. The short-route angular chord length is $v$, and its high corner is $K=(b,k_y,k_z)$. The normal right condition gives $k_y^2+k_z^2=k_y+k_z$. The terminal angular chord length equation gives $k_y-k_z=d_0$. The root $s\to0$ gives the weak corner as $a\downarrow0$.

Before accounting for the curved spanning leg, the polygon $ABCDKA$ has area vector $(-s/2,-k_z/2,(1+k_y)/2)$, by summing the cross products of successive vertices and dividing by two. The spanning leg is reversed in this polygon. In the leading angular sweep of its forward leg the chord is $(k_y-1,k_z)$ and the latitude has mean $ab\log(b/a)$ under the normalized density proportional to $T^{-2}$ on $[a,b]$. Replacing the reversed straight chord by that sweep adds the mixed-area vector
$$
(0,\ k_z,\ 1-k_y)\,[ab\log(b/a)-(a+b)/2].
$$
This gives all three coordinates. In the small-$a$ expansion they are
$$
\bigl(-a^2+O(a^3),\ a+O(a^2\log(1/a)),\ a\log(1/a)+O(a^2\log(1/a))\bigr).
$$
In particular the mixed term along the third direction has no order-$a$ correction after accounting for the corner displacement.

The same vector formula applies to the other corner with $s=1+\sqrt{1-d_0^2}$. Near the fold, both corner locations tend to the common configuration with $s=1$. In the smooth squared-length coordinates used for the finite-angle fold, the scale-normalized transport remains continuous through this limit. The first coordinate therefore stays bounded away from zero near the fold. It also stays bounded away from zero on compact positive intervals of $a$ by the displayed formula, and on the strong branch down to $a=0$ by the limiting strong area. Only the weak corner in the singular tip regime can have a full transport gap smaller than order $\epsilon^2$.

## The full transport has a sharp cubic floor near the tip {#ou-body-intrinsic-tip-weak-transport-floor}

Keep the equal-normal-angle weak branch with the angular leg last. Let $a,\epsilon\downarrow0$ jointly and set $\lambda=a\log(1/a)/\epsilon$. In the oriented frame of the axial-zero calculation, the antisymmetric vector of the full relative transport satisfies
$$
\frac{V}{\epsilon^3}
=(-1/4,0,\lambda)
+O\bigl(\lambda/\log(1/a)+a\log(1/a)+\epsilon\bigr).
$$
The bound holds with one constant as $a,\epsilon$ vary independently near zero, including when $\lambda$ tends to infinity.

Indeed the leading weak-branch area is the mixed-area contribution $(0,0,\mu-a)$ from the reversed spanning leg, up to $O(a)$. This uses the smooth dependence of the broken polygon and of the angular chord on $a$. The exact mean has $\mu-a=a\log(1/a)+O(a)$. By the componentwise uniform transport expansion used for the logarithmic correction, the cubic area coefficient differs from $(-1/4,0,0)$ by $O(a\log(1/a))$, and the transport remainder after the cubic term is $O(\epsilon^4)$. Dividing these estimates by $\epsilon^3$ gives the displayed error bound.

In particular,
$$
\|V\|=\epsilon^3\sqrt{1/16+\lambda^2}\,(1+o(1)),
\qquad
3-\operatorname{tr}R=\epsilon^6(1/16+\lambda^2)\,(1+o(1)).
$$
The error is relative to the displayed sizes. This follows by dividing the vector remainder by $\sqrt{1/16+\lambda^2}$ and using that the relative rotation tends to the identity. Since its skew norm is $|\sin\vartheta(R)|$, the trace deficit is asymptotic to its squared skew norm. Thus every such shrinking weak-branch family has a full transport gap with $\liminf\|V\|/\epsilon^3\ge1/4$. This coefficient is attained by any $a=o(\epsilon/\log(1/\epsilon))$, for instance $a=\epsilon^3$. A family reaches the coefficient only if $\lambda\to0$. At the exact axial zero $\lambda\to1/4$, so its full transport is larger by a factor $\sqrt2$ than this sharp lower scale. In the same limit the scalar trace deficit is twice the sharp lower coefficient $1/16$ on the $\epsilon^6$ scale.

Together with the separation on the positive-latitude and strong-corner portions of this family, this gives the infimum of the full transport gap, to leading order, over the two angular-last branches for each sufficiently small $\epsilon$. It is $(1/4+o(1))\epsilon^3$. Indeed a sequence whose gap is at most of cubic order must lie in the shrinking weak-corner regime. The sharp cubic coefficient follows there from the joint estimate above. The routes retain exact right joins, exact common actual travel time at a single common speed, and the common exact endpoint clock throughout the family.

## The cubic obstruction survives unequal normal leg angles {#ou-body-intrinsic-tip-unequal-angles}

Prescribe the three normal angles as $\epsilon X,\epsilon M,\epsilon Y$, with $X,M,Y>0$ in a fixed compact set of positive triples. The middle leg is meridional to leading order. The once-joined route has its angular leg last. Calibrate the endpoint normal overlap by $\cos(\epsilon X)\cos(\epsilon M)\cos(\epsilon Y)=\gamma/\sqrt{\gamma^2+1/4}$ at a sufficiently large positive RH ordinate. For the weak corner and $a,\epsilon\downarrow0$, set $\lambda=a\log(1/a)/\epsilon$. The relative transport vector satisfies
$$
\epsilon^{-3}V=(-MXY/4,0,X\lambda)
+O\bigl(\lambda/\log(1/a)+a\log(1/a)+\epsilon\bigr).
$$
The error bound is uniform for the chosen triples. In particular the normalized full transport never vanishes in this shrinking regime.

The shooting systems extend from equal prescribed angles to these triples. At zero scale the variables for the two actual joins are the scaled radial shifts of the outer endpoints. Their nonzero derivatives follow from the short-leg radial equation and the positive angular lengths. For the three angle conditions the limiting derivatives in the chord lengths are $2X,2M,2Y$. The two normal joins determine the two middle-leg angular components, with nonzero derivatives of magnitudes $X,Y$. Subtracting these two constraints from the product clock defect leaves the remaining outer-leg angular inner product, with derivative of magnitude $X$. This gives an invertible limiting Jacobian. For the short route, first solve its actual right join by radial adjustment. The normal right join and equal length give the two angular coordinates of the high corner. As $a\downarrow0$, its last chord has length $Y$, whereas the available endpoint angular chord has length $\sqrt{X^2+Y^2}$. The two roots remain transverse. This gives the exact routes with their intrinsic length match, exact orthogonal joins in both metrics, and the common endpoint clock. The same changed variables in the spanning-leg integrals give uniform scale derivatives on the stated compact sets.

Use the lower endpoint of the middle leg as origin of the scaled angular coordinates, and write $b=a+M$. At $a=0$, the zeroth-order vertices are $A=(0,X,0)$, $B=(0,0,0)$, $C=(M,0,0)$ and $D=(M,0,Y)$. In the normal logarithm chart the added quadratic term is $Q(T,y,z)=(-(y^2+z^2)/2,Ty,Tz)$. The lower prescribed angle sets the first-order change of $A$ to zero. The middle prescribed angle kills the first radial correction of $C$. The normal joins then set the first angular corrections of $C$ to $(MX/2,MY/2)$, by matching the radial cross terms of $Q$ against the components along the two outer chords. The upper prescribed angle and endpoint overlap give the first angular corrections of $D$ as $(MX/2,-MY/2)$.

The weak high corner tends to $C$. Its upper short leg and the long route's upper short leg have the same leading angular length, $Y$, and zero initial radial velocity at $a=0$ to leading order. Their radial endpoint corrections from the radial geodesic equation agree through the order needed for the cubic length comparison. The spanning-leg excess lengths and the lower short-leg length vanish in the limiting divided comparison. Thus equality of the two upper angular lengths through first order fixes the first $z$ correction of the weak corner to $MY/2$. Its normal right join fixes the first $y$ correction to $MX/2$. The high corners therefore agree through first order in this comparison. In the broken-path limit of the spanning legs, the signed area difference at order $\epsilon$ in the scaled chart is the lower-plane triangle with angular vertices $(X,0)$, $(0,0)$ and $\epsilon(MX/2,MY/2)$. Its area vector divided by $\epsilon$ is $(-MXY/4,0,0)$. The quadratic logarithm correction agrees on the limiting coincident paths, so it contributes no further first-order difference.

At fixed small $a$, the forward spanning chord in the weak route is $(-X,0)+O(a)$. Its latitude mean is $(ab/M)\log(b/a)$. Reversing it in the comparison adds $(0,0,X)a\log(1/a)+O(a)$ to the zero-scale area. The other changes of the broken polygon are $O(a)$, since the weak corner is transverse at $a=0$. The componentwise uniform transport estimates give an $O(a\log(1/a))$ error in its cubic coefficient and an $O(\epsilon^4)$ transport remainder. Combining the two terms proves the vector expansion.

The limiting endpoint axis is $(M,-X,Y)/\sqrt{X^2+M^2+Y^2}$. Its weak signed readout changes sign at $\lambda=M^2/4$ in the limit. Bracketing and continuity give exact axial zeros with $\lambda\to M^2/4$ and a nonzero full transport at each such zero for sufficiently small scale. The sharp shrinking-regime full-vector coefficient on the $\gamma^{-3}$ scale is
$$
\frac{MXY}{32(X^2+M^2+Y^2)^{3/2}}.
$$
Indeed the least limiting norm on the $\epsilon^3$ scale is $MXY/4$, reached as $\lambda\to0$, and the product calibration gives $\epsilon\gamma\to1/(2\sqrt{X^2+M^2+Y^2})$. By the arithmetic and geometric mean inequality, equal angles uniquely maximize this coefficient up to common scaling of the triple.

## Equal scalar reports can conceal different leg proportions {#ou-body-intrinsic-tip-shape-ambiguity}

Normalize the prescribed normal-angle proportions by $X^2+M^2+Y^2=1$ and write $m=M$, $u=X^2$. Fix
$$
0<m<1/\sqrt2,\qquad m^2<u<1-m^2,\qquad u\ne1/2.
$$
For every sufficiently large positive RH ordinate, two sets of leg proportions can be chosen near the limiting pairs $(m,u)$ and $(m,1-u)$. They give exactly the same endpoint normal overlap and actual arclength, zero endpoint-axis report in both experiments, and exactly the same ordinary trace of the relative rotation. Their short and long routes within each experiment have the same actual elapsed and proper times at any common constant subluminal speed. Use the same oriented register for both experiments. Their full transport vectors differ at order $\gamma^{-3}$.

To see this, vary $m,u,\lambda$ near either of the two limiting profiles. Here $Y=\sqrt{1-m^2-u}$ and $a$ is the unique small positive solution of $a\log(1/a)=\lambda\epsilon$. The product overlap equation chooses $\epsilon$ continuously at each profile and gives $2\epsilon\gamma\to1$ uniformly. The joins and length match near the weak corner are continuous in these parameters. Let $\ell$ be the common route length, $\chi$ the signed endpoint-axis report, and $R$ the relative rotation. Normalize these three reports as follows.
$$
F_\gamma(m,u,\lambda)
=\left(2\gamma\ell/h,\ \epsilon^{-3}\chi,\ 1024\gamma^6(3-\operatorname{tr}R)\right).
$$
On a compact neighborhood of either profile this map converges uniformly to
$$
F_0(m,u,\lambda)=
\left(m,\ \sqrt{u(1-m^2-u)}(\lambda-m^2/4),\
m^2u(1-m^2-u)+16u\lambda^2\right).
$$
The length has leading term $hM\epsilon$. The transport vector expansion supplies the axial projection and the squared norm needed for the trace. The projection uses the endpoint axis $(M,-X,Y)$ with unit norm in this normalization. With the common return each loop rotation differs from identity by $O(\epsilon^2)$. Their paired antisymmetric reading and the axis projection of the relative rotation therefore differ by $O(\epsilon^4)$.

On the plane where the limiting axial observation is zero, one has $\lambda=m^2/4$, and the third observation becomes $m^2u(1-u)$. Thus both profiles yield the same target $y_0=(m,0,m^2u(1-u))$. Each is a regular preimage. The first observation fixes $m$, the second has a nonzero $\lambda$ derivative, and along their common constraint the third has derivative $m^2(1-2u)$ with respect to $u$. For either preimage, invert $F_0$ on a neighborhood of a small closed ball around $y_0$. There the map $g_\gamma=F_\gamma\circ F_0^{-1}$ is uniformly close to the identity. For large $\gamma$, the continuous map $y\mapsto y_0+y-g_\gamma(y)$ sends the ball into itself. Brouwer's fixed-point theorem gives a point with $g_\gamma(y)=y_0$. Taking disjoint neighborhoods of the two preimages gives the exact pair of profiles, with limits identified by uniform convergence and the local inverse. At either profile the third registered coordinate of $V$, multiplied by $\gamma^3$, tends to $m^2\sqrt{u}/32$ with its own limiting $u$. These two values differ.

The limiting projection also gives its local precision loss. With $m$ known and the correct side of $u=1/2$ specified, the normalized limiting trace determines $u$ through $u(1-u)$. This inverse has linear sensitivity to observation error on closed subintervals away from $1/2$. The optimal uniform error order on an admissible interval adjoining $1/2$ is the square root of the observation error, because $1/4-u(1-u)=(u-1/2)^2$. The signed full-vector coordinate avoids this quadratic loss locally.

[Endpoint-axis classes and trace noise](appendix-a-endpoint-axis-and-trace-noise.md)

## Finite-scale waist refinements

See the [regular equal-time construction](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time) for the limiting waist geometry.

### The optimal tilt shifts at finite Cayley scale {#ou-body-intrinsic-waist-optimal-tilt-shift}

`ARGUED` Write $z=\gamma^{-2}$ and maximize the exact normal transverse readout at fixed $z$ in the angular-middle intrinsic equal-time family. The maximizing tilt has
$$
\begin{aligned}
c(z)&=c_*+u_c z+O(z^2),& 0.0107754515&<u_c<0.0107754520,\\
s(z)&=s_*+u_s z+O(z^2),& -0.0179171483&<u_s<-0.0179171479 .
\end{aligned}
$$
Thus the longer outer normal leg grows relative to the shorter one, and the angular tilt decreases.

Near the limiting maximizer let $F(c,s)$ denote the leading coefficient on the tangent length cap, and $B(c,s)$ the normal readout's quartic loss on the corresponding finite-scale cap. The longer one-join branch has the same order throughout this neighborhood, so the formulas for the cubic length gap, the retreat and the quartic loss all extend smoothly in $c,s$. The scaled exact readout is $F(c,s)-z B(c,s)+O(z^2)$ there. The first derivative of its stationarity equation in $z$ gives
$$
\begin{pmatrix}u_c\\u_s\end{pmatrix}
=\bigl[\nabla^2 F(c_*,s_*)\bigr]^{-1}\nabla B(c_*,s_*).
$$
The replay evaluates the right side by interval differentiation and the two-dimensional inverse formula. The Hessian is negative definite, so the adjustment increases the optimized readout relative to keeping the limiting tilt fixed. The contribution from this adjustment first appears at order $z^3$, with coefficient $-\nabla B^{\mathsf T}(\nabla^2 F)^{-1}\nabla B/2>0$. The replay bounds the positive coefficient in $(0.0000235,0.0000237)$. This contribution is defined relative to the fixed-tilt readout at the same finite-scale cap.

### Gate resolution for the fourth-order transport comparison {#ou-body-intrinsic-waist-quartic-gates}

`ARGUED` Register the four loops for the actual and normal-sphere comparison in the tangent space at the waist normal $i$. For each instrument first carry the frame into the indicated measurement basis, and then use the same two coordinate directions in that register. Choose signs so the calibrated separation is positive. The difference of actual and normal separation is $\Delta B\gamma^{-4}+O(\gamma^{-6})$, with $\Delta B=B_*-B_{\mathrm{body}}>0$. This comparison uses only tangent rotations at a common normal. [One rational connector and exact waist stabilizers](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

If a compiled loop differs from its target by at most $\delta$ in operator norm, its antisymmetric coordinate readout differs by at most $\delta$. The total error for the four-loop subtraction is at most $4\delta$. Thus taking $\delta\le10^{-4}\gamma^{-4}$ preserves the sign of the fourth-order comparison for large $\gamma$. The waist stabilizer construction compiles each target rotation using the normalized factor pair $(ib\bar i,b)$ for a target unit quaternion $b$. Replacing $b$ by an approximant within $\varepsilon$ changes the action by at most $2\varepsilon$, since both factors are unit quaternions and the left factor is obtained by isometric conjugation. The one-sided generating set consists of the Hurwitz units and the coordinate-axis copies of $g^2$ and their inverses. Each generator has constant implementation cost by the pure-factor identities.

The one-sided generating set is finite, inverse-closed, algebraic and dense in $SU(2)$. Bourgain–Gamburd therefore gives an $L^2$ spectral gap for its lazy averaging operator $T$ on Haar probability. Write $\rho<1$ for the norm on functions of mean zero. For a target $b$, let $E$ and $F$ be the bi-invariant balls of radius $\varepsilon/2$ about the identity and $b$. Their common measure satisfies $\mu\asymp\varepsilon^3$. Then
$$
\langle \mathbf 1_F,T^N\mathbf 1_E\rangle
\ge\mu^2-\rho^N\mu(1-\mu)>0
$$
for $N=O(\log(1/\varepsilon))$. Some word of length at most $N$ takes a point of $E$ into $F$. Its distance from $b$ is less than $\varepsilon$ by the bi-invariant triangle inequality. Choosing $\varepsilon$ to be a sufficiently small constant times $\gamma^{-4}$ gives logarithmic bilateral word length with exact waist registration, and a polynomial bound on the product of step denominators. Multiplying a rational probe's integer lift by that product makes every prescribed prefix integral. [Bourgain–Gamburd spectral gap theorem](https://arxiv.org/abs/1108.6264)

For a lower bound on this prescribed compilation, let $n$ and $m$ be the respective maxima of native and connector letter counts among the four words. Every matrix entry in the waist register has denominator dividing $D=4^n25^m$. Their nonzero antisymmetric scalar difference must then have magnitude at least $1/(2D)$. Any compilation guaranteeing a relative error of at most one half on the true fourth-order difference therefore satisfies
$$
4^n25^m=\Omega(\gamma^4),\qquad
\sum_{j=1}^4 \text{length}(W_j)\ge\frac{4\log\gamma}{\log25}+O(1).
$$
If the frame is also implemented by a common rational word with denominator bound $D_f$, the same proof uses $D_f^2D$, since the frame acts on both sides of each measured matrix. The native alphabet alone has a finite normalized action. A sequence of its loop rotations converging to the identity must eventually equal the identity, so it cannot approximate these shrinking nonzero holonomies through quartic accuracy.

The required register size has an analogous bound. Use the two fixed coordinate probes with one common integer amplitude $H$. Each exact integer output coordinate is divided by $H$ in its normalized report. The antisymmetric difference of four such reports therefore lies in $(2H)^{-1}\mathbb Z$. Relative accuracy on the nonzero fourth-order signal requires $H=\Omega(\gamma^4)$, so the squared integer norm is $\Omega(\gamma^8)$. A common multiple of the four word denominator products makes both coordinate probes integral at every prescribed prefix and gives a polynomial upper bound in $\gamma$.
