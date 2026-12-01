# E.8.1.7 Reconstruction Bounds for $\mathrm{SU}(2)$ Gains on Chordal Graphs {#sec-appe-chordal-su2-sharp-bounds}

Think of each directed edge gain as a unit quaternion. Transport along two edges multiplies their gains in order. If transport along two sides of each ordered triangle differs from direct transport by at most $\delta$, can we pick a local frame at every vertex with a uniform bound on the error along each edge? For any finite connected chordal graph, the coefficient $\frac{434}{125}=3.472<\frac72<4$ improves the general group-valued bound in [@thm-appe-chordal-uniform-gain-potential]. Small defects and small cliques let us use the local geometry of the sphere to obtain tighter bounds.

Write $U=\{q\in\mathbb H:\|q\|=1\}$ for the group of unit real quaternions, identified with $\mathrm{SU}(2)$. Its round distance is $d(q,r)=\arccos(\operatorname{Re}(q\bar r))$, with values in $[0,\pi]$. Left and right multiplication by unit quaternions each preserve this distance.

## E.8.1.7.1 Gains, Triangle Defects, and Potentials

::: {.definition #def-appe-chordal-su2-skew title="Skew Gains" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2Skew"}
Let $V$ be any type, $G$ a simple graph on $V$, and $g:V\times V\to U$. The gain $g$ is skew on $G$ if $g(v,u)=g(u,v)^{-1}$ for every ordered pair $(u,v)$ of adjacent vertices.
:::

::: {.definition #def-appe-chordal-su2-triangle-bound title="Triangle Defect Bound" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2TriangleBound"}
Let $V$ be any type, $G$ a simple graph on $V$, $g:V\times V\to U$, and $\delta\in\mathbb R$. The triangle defect of $g$ on $G$ is at most $\delta$ if for every $u,v,w\in V$ with edges $uv,vw,uw$, we have $d(g(u,v)g(v,w),g(u,w))\le\delta$.
:::

::: {.definition #def-appe-chordal-su2-fits title="Error Bound for a Potential" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2Fits"}
Let $V$ be any type, $G$ a simple graph on $V$, $g:V\times V\to U$, $p:V\to U$, and $r\in\mathbb R$. The potential $p$ fits $g$ on $G$ with error at most $r$ if $d(g(u,v),p(u)^{-1}p(v))\le r$ for every ordered pair $(u,v)$ of adjacent vertices.
:::

## E.8.1.7.2 Reconstruction for Arbitrary Clique Size

::: {.theorem #thm-appe-chordal-su2-global title="Uniform Reconstruction Bound on Finite Connected Chordal Graphs" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_global_sharp"}
Let $V$ be a finite type, $G$ a connected simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. Let $\delta\in\mathbb R$ with $\delta\ge0$, and suppose the triangle defect of $g$ on $G$ is at most $\delta$. Then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $\frac{434}{125}\delta$.
:::

::: {.proof #pf-appe-chordal-su2-global}
**From shadows to caps.** Partition the graph into layers by distance from a root. For a connected component of the subgraph at or above a given layer, its shadow consists of its neighbors in the preceding layer. Chordality makes the shadow a clique. The root serves as the anchor for the first layer. For each higher layer, the shadow has a common neighbor one layer further back that serves as its anchor. For a new vertex $x$ in the component, transport from the anchor $a$ through each predecessor $i$ gives a candidate $q_i=g(a,i)g(i,x)$, with the identity gain used for coincident vertices. The gains between predecessors in the anchor frame are $h_{ij}=g(a,i)g(i,j)g(a,j)^{-1}$. The triangle bound controls the distances of $h_{ij}$, $q_i^{-1}h_{ij}q_j$, and $h_{ij}h_{jk}h_{ki}$ from the identity.

**From holonomy to a radius.** With convex weights $w_i$, form the quaternionic Hermitian matrix $M_{ij}=\sqrt{w_iw_j}\,h_{ij}$. View it as a self-adjoint operator on a real inner-product space and use the first, second, and third eigenvalue moments to control Rayleigh quotients. The third moment is controlled by the real parts of the triangle holonomies. For $0\le\delta<\arccos(9/16)$, if the origin were in the convex hull, Carathéodory's theorem would give a witness using at most $5$ candidates. The spectral moment estimate excludes this witness, so the candidates lie in an open hemisphere. Normalizing the nonzero point in their convex hull closest to the origin gives the cap center. For $0\le\delta\le4/5$, the candidate diameter is at most $2\delta$, and the spherical Jung bound gives radius $R=\arccos\sqrt{(3\cos^2\delta-1)/2}$. In the higher defect range, the closest point is a convex combination of at most $4$ contact points, and the spectral estimate supplies a lower bound on its norm through the closed-form cosine

$$
H(t)=\frac{(1+2t)(1-3t-3t^2)}{\sqrt{1-2t-2t^2}}.
$$

When $0\le t\le1/4$, $4t^2+4t-1\ge0$, and $1-6t^2-4t^3\le\cos\delta$, a certified $0<s\le H(t)$ gives a cap of radius $R=\arccos s$.

**From caps to edges.** Transport the frame along the shared anchors and use each cap center to assign the potential. Across layers, a common candidate transport compares the two ends of an edge with total error at most $2R$. For adjacent vertices in the same layer, chordality forces one predecessor set to lie inside the other. After transport along the edge, candidates indexed by the smaller set are within $\delta$ of their counterparts, and the corresponding gains between predecessors agree. Put $K=434/125$. In the first range $0\le\delta\le4/5$, projection of a convex combination compares the centers within a layer. For $\delta\le1/2$ the trigonometric estimate is direct, and on $[1/2,4/5]$ a certificate with $15$ rational subintervals completes the bound $3\delta$ on every edge. In the second range $4/5<\delta$ with $K\delta\le\pi$, a certificate with $22$ rational subintervals controls $2R$. Within a layer, lower bounds on three Rayleigh quotients for the common matrix force three unit columns to have sufficiently large projections on the same quaternionic eigenline. If the centers were farther apart than $K\delta$, the pairings of the columns would violate the overlap inequality for those projections. Both certificates verify the inequalities with rational endpoints and alternating-series bounds for sine and cosine. For $K\delta>\pi$, the diameter of the sphere allows a constant potential. Inverting gains and using bi-invariance gives the same bound on reverse edges. The full proof is checked by the Lean kernel.
:::

## E.8.1.7.3 Simplicial Insertion at Small Defect

In reverse perfect elimination order, the earlier neighbors of the vertex $a$ being inserted form a clique. Each such neighbor $i$ gives a candidate $p(i)g(i,a)$ that fits the edge $ia$ exactly. If the earlier edges have error at most $r$, then any two candidates are at distance at most $\delta+r$ by invariance under multiplication on either side and the triangle inequality. A cap of radius $r$ lets us assign its center to $a$ and keep the earlier potential values. With no earlier neighbor, use the identity. The same error bound holds on reverse edges.

::: {.theorem #thm-appe-chordal-su2-small-two title="Reconstruction Bound for Defect at Most $\pi/6$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_small_defect_two"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. Let $\delta\in\mathbb R$ with $0\le\delta\le\pi/6$, and suppose the triangle defect of $g$ on $G$ is at most $\delta$. Then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $2\delta$.
:::

::: {.proof #pf-appe-chordal-su2-small-two}
Take $r=2\delta$. The candidates are pairwise at distance at most $3\delta\le\pi/2$, so their inner products are nonnegative and their convex hull avoids the origin. The spherical Jung bound in real dimension $4$ gives a center with inner product at least $\sqrt{(1+3\cos(3\delta))/4}$ with every candidate. The double- and triple-angle identities factor the difference of the squared cosine bounds as $(1-c)(4c+1)(4c^2-3)/4$, where $c=\cos\delta\ge\sqrt3/2$. The difference is nonnegative, so the lower bound on the inner products is at least $\cos(2\delta)$, and each insertion preserves the error bound. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-chordal-su2-small-eight-fifths title="Reconstruction Bound for Defect at Most $1/10$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_small_defect_eight_fifths"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. Let $\delta\in\mathbb R$ with $0\le\delta\le1/10$, and suppose the triangle defect of $g$ on $G$ is at most $\delta$. Then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $\frac85\delta$.
:::

::: {.proof #pf-appe-chordal-su2-small-eight-fifths}
Take $r=\frac85\delta$, so the candidate diameter is at most $r+\delta=\frac{13}{5}\delta\le\pi/2$. By the double-angle formula, the squared comparison required by the spherical Jung bound becomes $\frac32\sin^2(\frac{13}{10}\delta)\le\sin^2(\frac85\delta)$. Bound the sine on the left by $\sin x\le x$ and the sine on the right by $\sin x\ge x-x^3/6$. The constants satisfy $\sqrt{3/2}\cdot\frac{13}{10}\le\frac{637}{400}\le\frac{14936}{9375}$, and $\delta\le1/10$ gives $\frac{14936}{9375}\delta\le\sin(\frac85\delta)$. This gives the required cap radius, including when $\delta=0$. The full proof is checked by the Lean kernel.
:::

## E.8.1.7.4 Reconstruction for Small Cliques

If every clique has at most $k$ vertices, the vertex being inserted forms a clique with its earlier neighbors, so there are at most $k-1$ candidates. Any set of at most $4$ candidates lies in a closed hemisphere. Take a unit normal to their affine span and choose its sign so that their common inner product with it is nonnegative. With a triangle defect bound and fewer candidates, the radius can be reduced further.

::: {.theorem #thm-appe-chordal-su2-clique-three title="Reconstruction Bound for Cliques of Size at Most Three" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueThree_su2_gain_potential_min"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. Let $\delta\in\mathbb R$ with $\delta\ge0$, and suppose the triangle defect of $g$ on $G$ is at most $\delta$. If every finite set of vertices forming a clique in $G$ has at most $3$ elements, then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $\min(\delta,\pi/2)$.
:::

::: {.proof #pf-appe-chordal-su2-clique-three}
For $\delta<\pi/2$, take $r=\delta$. There are at most $2$ candidates, at distance at most $2\delta<\pi$ from each other. The midpoint of their shortest spherical arc is within $\delta$ of both. A single candidate serves as its own center. For $\delta\ge\pi/2$, use a closed hemisphere at each insertion, including at equality. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-chordal-su2-clique-four title="Reconstruction Bound for Cliques of Size at Most Four" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFour_su2_gain_potential_two"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. Let $\delta\in\mathbb R$ with $\delta\ge0$, and suppose the triangle defect of $g$ on $G$ is at most $\delta$. If every finite set of vertices forming a clique in $G$ has at most $4$ elements, then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $2\delta$.
:::

::: {.proof #pf-appe-chordal-su2-clique-four}
For $\delta\le\pi/5$, the spherical Jung bound for at most $3$ candidates gives radius $2\delta$. For $\pi/5<\delta<\pi/4$, form the quaternionic Hermitian matrix using weights for the closest point of the candidate convex hull, repeating candidates to fill the list as needed. The first and second spectral moments are $1$ and $1$, and the triangle holonomies give the third moment a lower bound of $1-2(1-c)/9$, where $c=\cos\delta$. The old edge errors and the triangle defect give lower bounds on two Rayleigh quotients. A uniform endpoint estimate using $\sqrt{2}/2\le c\le5/6$ compares the moments with these quotients and excludes a closest point of norm below $\cos(2\delta)$. Normalizing that point gives the required center. At $\delta=\pi/4$ and above, the closed hemisphere radius $\pi/2$ is at most $2\delta$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-chordal-su2-clique-five title="Closed-Hemisphere Reconstruction for Cliques of Size at Most Five" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFive_su2_gain_potential_half_pi"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. If every finite set of vertices forming a clique in $G$ has at most $5$ elements, then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $\pi/2$.
:::

::: {.proof #pf-appe-chordal-su2-clique-five}
At each insertion there are at most $4$ candidates. Their affine span has dimension at most $3$. Use the unit normal of the closed hemisphere just described as the potential value. The extension needs only the clique bound and inversion on reverse edges, so it applies with arbitrary triangle defects. The full proof is checked by the Lean kernel.
:::

## E.8.1.7.5 Current Bounds and Estimates Awaiting Formalization

The optimal uniform coefficient remains open. Estimates beyond the results in this section include the universal upper coefficient $3.44569$ and the finite-curvature lower coefficient on the fourth power of a path $P_{2000}^4$, namely $1.241>\sqrt{3/2}$. For clique sizes at most $5$ and $6$, respectively, the upper coefficients are $\pi/\arccos(1/3)$ and $2\arccos(-1/4)/\arccos(1/6)$. These bounds and the tangent lower bound for the width-$4$ path-power family are proved in [Appendix E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2).

## Tetrahedra sharing a triangular face {#sec-appe-round-tetrahedra-common-face}

**Manual derivation.** For $m\ge1$, let $F_m$ have a triangle $012$ and $m$ further vertices, each joined to $0,1,2$, with no edges between these further vertices. The $m$ tetrahedra have the same three shared edge gains. Write $C(F_m)=\sup_{e>0}R/e$, using the maximum defect of all triangles, and let $C_{\rm flat}(F_m)$ restrict the supremum to assignments with identity holonomy on $012$. Then

$$
 C(F_m)<1,\qquad C_{\rm flat}(F_m)<\tfrac34\quad(m<\infty),\qquad
 \lim_{m\to\infty} C(F_m)=1,\qquad
 \lim_{m\to\infty} C_{\rm flat}(F_m)=\tfrac34 .
$$

Fix $x_0=1$ by common left multiplication. For shared potentials $x_i$ put $h_i=x_i g_{i,i+1}x_{i+1}^{-1}$, with indices modulo three. At a private apex $a$ the three preferred centers are $c_i=x_i g_{ia}$, and the corresponding triangle cosines are $\operatorname{Re}(h_i c_{i+1}c_i^{-1})$. The best minimum apex cosine equals $\operatorname{dist}(0,\operatorname{conv}\{c_0,c_1,c_2\})$. Indeed, for every unit $z$ the closest hull point $p$ gives $\min_i z\cdot c_i\le z\cdot p\le |p|$. When $p\ne0$, the choice $p/|p|$ attains this value because $(c_i-p)\cdot p\ge0$. When $p=0$, choose a unit vector perpendicular to the three centers in $\mathbb R^4$. Each apex can be fitted independently once the shared potentials are chosen.

**Strict bounds for finite $m$.** Let $\phi$ be the shared holonomy angle and choose its cube root $q$ of angle $\phi/3$. The recursion $x_{i+1}=q^{-1}x_i g_{i,i+1}$ gives three residuals $h_i=q$ and returns to $x_0=1$. The shared errors are at most $\pi/3$.

**An absolute radius bound for $m$ pages.** There is a universal $c>0$ such that $R\le\pi/2-c/\sqrt m$ for every assignment on $F_m$. Fix $x_0=1$. Take independent uniformly distributed $x_1,x_2$ on the unit quaternion sphere and consider a single page. Its centers $c_1,c_2$ are independent uniform points by right invariance, and $c_0$ is fixed. Let $\theta=d(c_0,c_1)$ and $Z$ be the Euclidean distance of $c_2$ from the real plane spanned by $c_0,c_1$, which has dimension two almost surely. Conditional on $c_1$, $Z^2$ is uniform on $[0,1]$. In orthonormal coordinates adapted to this plane, the parametrization $(\cos t\cos a,\cos t\sin a,\sin t\cos b,\sin t\sin b)$ has volume density proportional to $\sin t\cos t$, with $0\le t\le\pi/2$ and $Z=\sin t$. Also $\theta$ has density $2\sin^2\theta/\pi$ on $[0,\pi]$, so $\mathbb E[(\sin\theta)^{-2}]=2$. The volume $V$ of the parallelepiped on the three centers therefore satisfies

$$
 V=\sin\theta\,Z,\qquad
 \Pr(V<\varepsilon)\le\mathbb E\!\left[\frac{\varepsilon^2}{\sin^2\theta}\right]
 =2\varepsilon^2 .
$$

Let $\sigma_1\ge\sigma_2\ge\sigma_3$ be the singular values of the matrix with columns $c_0,c_1,c_2$. Their product is $V$ and their squares sum to $3$. Hence $\sigma_1\sigma_2\le3/2$. Every convex weight vector has norm at least $1/\sqrt3$, so the hull distance, and thus the best apex cosine, is at least $2V/(3\sqrt3)$.

Around the two equal-thirds shared potentials take round balls of radius $\pi/24$, each of normalized volume $b>0$. Inside their product the shared errors are at most $\pi/3+2(\pi/24)=5\pi/12$. The product has probability $b^2$. With $\varepsilon=b/(2\sqrt m)$, the union of all page events $V<\varepsilon$ has probability at most $2m\varepsilon^2=b^2/2$. Some pair of shared potentials in the product thus has $V\ge\varepsilon$ on every page, even though the pages use the same random pair. Fitting the apexes independently and using $\arccos u\le\pi/2-u$ for $0\le u\le1$ proves the bound with $c=\min\{\pi/12,b/(3\sqrt3)\}$. At the critical defect $e=\pi/2$ this gives $R/e\le1-2c/(\pi\sqrt m)$.

For $0<e<\pi/2$, normalize the spokes at $0$ and put $g_{12}=A=\exp(I\phi)$, with $\phi\le e$. At $x_1=x_2=1$ an apex has centers $1,y_1,y_2$ with $\operatorname{Re}y_j\ge\cos e$ and $d(y_1,Ay_2)\le e$. Its radius is at most $e$. Equality would require a convex combination with real part $\cos e$ and imaginary part zero. Only $y_1,y_2$ can occur, both with real part $\cos e$ and opposite imaginary parts of equal length. Then $d(y_1,y_2)=2e<\pi$. Equality in $d(y_1,y_2)\le d(y_1,Ay_2)+\phi\le2e$ forces $\phi=e$ and $Ay_2$ to be the unique midpoint $1$. Thus $y_1=A$, $y_2=A^{-1}$.

**A uniform fit for a fixed acute defect bound.** For every $0<E<\pi/2$ there exists $\delta(E)>0$ such that every $F_m$ assignment with defect at most $E$ satisfies $R\le E-\delta(E)$, independently of $m$. In the hub gauge, a common conjugation allows $A=g_{12}=\exp(I\phi)$ to use one fixed imaginary unit $I$, with $0\le\phi\le E$. Consider the compact set of all single-page data $(\phi,y_1,y_2)$ with $\operatorname{Re}y_i\ge\cos E$ and $d(y_1,Ay_2)\le E$. At $x_1=x_2=1$, the only data for which the apex requires radius $E$ are $\phi=E$, $y_1=\exp(IE)$, $y_2=\exp(-IE)$, by the midpoint argument above.

Put $s=\tfrac12\sin E$. The subset where $\operatorname{Im}y_1\cdot I>s$ and $\operatorname{Im}y_2\cdot I<-s$ is an open neighborhood of this exceptional point. Set $x_1=\exp(-It)$ and $x_2=\exp(It)$. Throughout this neighborhood the apex potential $1$ gives both moved centers real parts at least $\cos E\cos t+s\sin t>\cos E$ for every sufficiently small $t>0$. On the compact complement, continuity of the minimum apex radius gives an initial gap $\delta_0>0$ below $E$. Moving the shared potentials increases that radius by at most $t$. Choose one such $t<\min(\delta_0/2,E/3)$. The shared errors are $t,|\phi-2t|,t$, with maximum at most $\max(2t,E-2t)<E$. These three uniform margins give $\delta(E)$ for all possible pages together.

To control small defects, three unit centers at pairwise distances at most $t<2\pi/3$ have hull distance at least $\sqrt{(1+2\cos t)/3}$. Expand the squared norm of any convex combination with weights $\lambda_i$ and use $\sum_i\lambda_i^2\ge1/3$. Their radius is consequently at most

$$
 U(t)=\arcsin\!\left(\frac{2}{\sqrt3}\sin(t/2)\right).
$$

In the equal-thirds fit, $d(c_i,h_i c_{i+1})\le e$ gives $d(c_i,c_{i+1})\le e+\phi/3\le4e/3$. Thus $\limsup_{e\downarrow0} R/e\le 4/(3\sqrt3)<1$. When the shared face is flat one may take all $h_i=1$, giving $R\le U(e)$ for $e<2\pi/3$. The ratio $U(e)/e$ strictly increases from $1/\sqrt3$ to $3/4$. Indeed $U(0)=0$, and with $b=2/\sqrt3$ one has $U''(e)=b(b^2-1)\sin(e/2)/(4(1-b^2\sin^2(e/2))^{3/2})>0$. For $e\ge2\pi/3$ use $R<\pi/2$. For either class the positive-defect ratio is continuous on the compact set of gains with defect bounded away from zero. Combined with the small-defect estimates, the pointwise strict bounds yield the asserted strict bounds on each fixed finite graph.

**Pages forcing the coefficient $1$.** Fix the shared gains $g_{01}=g_{02}=1$, $g_{12}=I$ once for the entire graph. Given any trial $x_1,x_2$ whose shared errors are all below $\pi/2$, write $h_i=a_i(1+u_i)$ with $a_i>0$ real and $u_i$ imaginary. The product $h_0h_1h_2$ has real part zero. Quaternion multiplication gives

$$
 1=S+D,\qquad S=\sum_{i<j}u_i\cdot u_j,\qquad D=\det[u_0,u_1,u_2].
$$

Let $V=[u_0,u_1,u_2]$, let $H$ have zero diagonal and off-diagonal entries $1/2$, and set $B=VHV^T$. Then $\operatorname{tr} B=S$, $\det B=D^2/4$, and $H$ has eigenvalues $1,-1/2,-1/2$. If $V$ is singular, $\operatorname{tr} B=1$ and $B$ has at most one positive eigenvalue by its quadratic form, so its largest eigenvalue is at least $1$. If $V$ is invertible, congruence gives eigenvalues $\lambda,-\mu,-\nu$ with $\lambda,\mu,\nu>0$. If $\lambda<1$, then

$$
 1=S+D\le\lambda-\mu-\nu+2\sqrt{\lambda\mu\nu}
 \le\lambda+2(\sqrt\lambda-1)\sqrt{\mu\nu}<1 .
$$

Thus there is a unit imaginary $J$ with $J^TBJ\ge1$. Put $p_i=-u_i\cdot J$ and choose the sign of $J$ so $\sum_i\arctan p_i\ge0$. The real part of the ordinary complex product $\prod_i(1+\mathrm i p_i)$ equals $1-\sum_{i<j}p_i p_j=1-J^TBJ\le0$. Since the sum of the three principal arguments is in $[0,3\pi/2)$, it is at least $\pi/2$. Hence $b_i=\pi/2+\arctan p_i$ lie in $(0,\pi)$ and sum to at least $2\pi$. Take $\beta_i=2\pi b_i/\sum_j b_j$ and put

$$
 c_0=1,\qquad c_1=\exp(J\beta_0),\qquad
 c_2=\exp(J(\beta_0+\beta_1)),\qquad g_{ia}=x_i^{-1}c_i .
$$

The consecutive circular gaps $\beta_i\le b_i<\pi$ sum to $2\pi$, so the hull of the three centers contains zero. Their best apex radius at this trial is $\pi/2$. Each new triangle has cosine $a_i(\cos\beta_i+p_i\sin\beta_i)\ge0$, since $0\le\beta_i\le\pi/2+\arctan p_i$. The shared face itself has defect exactly $\pi/2$.

For $0<\eta<1/2$, take an $\eta/2$-net with centers in the compact set of trials whose shared errors are at most $r=\pi/2-\eta$. Use the maximum of the two round distances on $S^3\times S^3$. A maximal separated set suffices and has $O(\eta^{-6})$ points by packing disjoint product balls of radius $\eta/4$. Add one page just constructed for each net center. Changing trial by at most $\eta/2$ changes its page's optimal apex radius by at most $\eta/2$ by the triangle inequality. Consequently every trial in the set encounters a page costing at least $\pi/2-\eta/2$, and every trial outside already costs more than $r$ on a shared edge. The resulting finite graph has $e=\pi/2$ and $R\ge r$. Duplicating pages preserves both $e$ and $R$, so $C(F_m)$ tends to $1$, with $1-C(F_m)=O(m^{-1/6})$.

**A flat shared face at prescribed defect.** Set all three shared gains to $1$. At every fixed $0<e<2\pi/3$ the largest radius over finite books of defect exactly $e$ is $U(e)$, and some finite book attains it. Four pages suffice for $e\le\pi/2$. For each $2\pi/3\le e\le\pi$ the supremum is $\pi/2$, approached as the number of pages grows.

For the finite maximum put $k=\cos e\in(-1/2,1)$ and $s_k=\sqrt{(1+2k)/3}=\cos U(e)$. The upper bound comes from fitting the shared vertices exactly as above. Take three unit quaternions $y_0,y_1,y_2$ with pairwise dot products $k$. For example, with orthogonal imaginary units $I,J$, use

$$
 y_0=1,\quad y_1=k+\sqrt{1-k^2}\,I,\quad
 y_2=k+\sqrt{1-k^2}\,(bI+\sqrt{1-b^2}\,J),\qquad b=\frac{k}{1+k}.
$$

Write $y_{i+1}y_i^{-1}=k+v_i$ with subscripts modulo three. A rotation $O\in\mathrm{SO}(3)$ acts on the imaginary parts by quaternion conjugation. Place one page with gains $g_{ia}=O(y_i)$ for each chosen $O$. Each such page has defect exactly $e$. At a shared choice $x_0=1,x_1,x_2$, put $x_i^{-1}x_{i+1}=a_i+u_i$ with $u_i$ imaginary. The sum of pairwise cosines of its three apex centers $c_i=x_i g_{ia}$ is

$$
 \sum_i c_i\cdot c_{i+1}=k\sum_i a_i-\sum_i u_i\cdot Ov_i .
$$

If this sum is at most $3k$, their centroid has norm at most $s_k$ and the page requires radius at least $U(e)$. For $k\ge0$, take the four diagonal sign changes of determinant $+1$ in a fixed orthonormal basis. These rotations average to zero, so the average of the displayed sums is $k\sum_i a_i\le3k$. Thus one of the four pages works at every shared choice.

For $-1/2<k<0$ first treat a neighborhood of $x_1=x_2=1$. Take the twelve products of the four sign changes and the three cyclic coordinate permutations. Write $V=[v_0,v_1,v_2]$, $D=[u_0,u_1,u_2]$. Some such rotation satisfies $\sum_i u_i\cdot Ov_i\ge\|DV^T\|_F/3$. Indeed the three cyclic permutations partition the entries of $DV^T$ into three triples, one with squared norm at least $\|DV^T\|_F^2/3$. On that triple the four signed sums have mean zero and mean square equal to its squared norm. If their maximum is $t$, each sum $s$ belongs to $[-3t,t]$, so averaging $(t-s)(s+3t)\ge0$ gives mean square at most $3t^2$.

The Gram matrix $V^TV$ has diagonal $1-k^2$ and off-diagonal $k^2-k$. Indeed $(y_{i+2}y_{i+1}^{-1})(y_{i+1}y_i^{-1})$ has real part $k$. Its eigenvalues are $(1-k)^2$ on the constant vector and $(1-k)(1+2k)$ on its orthogonal plane, hence $\sigma_{\min}(V)>0$. Near the identity $a_i>0$, so $\sum_i(1-a_i)\le\sum_i|u_i|^2=\|D\|_F^2$. Since $\|DV^T\|_F\ge\sigma_{\min}(V)\|D\|_F$, the twelve pages give a cosine sum at most $3k$ whenever $a_i>0$ and $\|D\|_F\le\sigma_{\min}(V)/(3|k|)$. These conditions contain an open neighborhood of the identity.

For each remaining shared choice, we construct a page whose center centroid has norm strictly below $s_k$, with its three face cosines still at least $k$. Write $h_i=x_ix_{i+1}^{-1}=a_i+w_i$. Start with centers $c_i=O(y_i)$ and prescribe $g_{ia}=x_i^{-1}c_i$. The three face cosines are $ka_i-w_i\cdot Ov_i$. To arrange $w_i\cdot Ov_i\le0$ simultaneously, choose a unit imaginary $z\perp w_0,w_1$ and send $v_0$ to $|v_0|z$. Choose the sign of $z$ so $(v_2\cdot v_0)(w_2\cdot z)\le0$. Twisting $O$ about $z$ makes $w_1\cdot Ov_1=0$ since $w_1\perp z$. Two twists differing by $\pi$ both satisfy this equation. Their contributions to $w_2\cdot Ov_2$ have mean equal to the nonpositive axial contribution. Take the better choice. All face cosines are then at least $ka_i\ge k$.

At least two $h_i$ differ from $1$, because their product is $1$ and the shared choice differs from the identity. Those two faces have strict slack since $k<0$ and $a_i<1$. At the common vertex $j$ of their shared edges, the projection of the sum of the other two centers onto $c_j^\perp$ has squared norm $2+2k-4k^2=2(1-k)(1+2k)>0$. Move $c_j$ slightly against this projection on the unit sphere. Its two affected face cosines retain their slack, and the centroid norm strictly decreases from $s_k$. Now fix the resulting gains on this page. By continuity it requires radius greater than $U(e)$ throughout a neighborhood of the chosen shared trial. The compact complement of the identity neighborhood has a finite subcover by such pages. Together with the twelve pages at the identity they give a finite book of defect exactly $e$ attaining $U(e)$. The number needed in this compactness argument may depend on $e$.

At and above $e_*=2\pi/3$, use a finite net of normalized shared choices. At a net point choose a unit imaginary $J$ with all $w_i\cdot J\le0$. For three independent $w_i$ solve $w_i\cdot J'=-1$ and normalize. Otherwise take a normal to their span. Give this net point one page with $c_j=\exp(2\pi jJ/3)$ and $g_{ja}=x_j^{-1}c_j$ for $j=0,1,2$. Its centers sum to zero, and each face cosine is $-a_i/2-(\sqrt3/2)w_i\cdot J\ge-1/2$. At its net point this page requires radius $\pi/2$. For an $\varepsilon$-net in the maximum round metric on $S^3\times S^3$, the nearest page requires at least $\pi/2-\varepsilon$ at every trial by the triangle inequality. Add the page with three gains $(1,\exp(Ie),1)$ to make the defect exactly $e\in[e_*,\pi]$. Every fixed finite book satisfies $R<\pi/2$, so in this range the limiting radius is strictly above each finite-book value. At $e=e_*$ the resulting ratios tend to $3/4$.
