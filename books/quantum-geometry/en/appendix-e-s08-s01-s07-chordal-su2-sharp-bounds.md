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

## A strict uniform improvement for clique size four {#sec-appe-chordal-four-strict-gap}

**A strict improvement for clique size four.** There is an absolute $\eta>0$ such that every finite connected chordal graph of clique size at most four, with round $\mathrm{SU}(2)$ triangle defects at most $E\ge0$, admits a fit of radius at most $(2-\eta)E$. The frozen result [@thm-appe-chordal-su2-clique-four] gives coefficient $2$. The following written proof obtains the strict improvement by keeping an additional condition on each fitted triangle near $E=\pi/4$. It gives no numerical value for $\eta$.

Insert vertices in reverse perfect elimination order. For a new vertex $a$, its $s\le3$ predecessors form a clique. From their potentials $x_i$ form $c_i=x_i g_{ia}$ and $h_{ij}=x_i g_{ij}x_j^{-1}$. Here $h_{ji}=h_{ij}^{-1}$ and $h_{ii}=1$. The new edge cosines at potential $z$ are $c_i\cdot z$. The new face cosines are $\operatorname{Re}(\bar c_i h_{ij}c_j)$, and for three predecessors their old face cosine is $\operatorname{Re}(h_{12}h_{23}h_{31})$. The optimum new-edge cosine is the distance from zero to the convex hull of the $c_i$. Its nearest point $p$ gives a fitting direction $p/|p|$ when $p\ne0$, by $(c_i-p)\cdot p\ge0$. If $p=0$, a unit vector perpendicular to the at most three centers attains zero.

**Insertion below $\pi/4$.** Suppose $0<E<\pi/4$. Put $k=\cos E$, $u=\cos(2E)=2k^2-1$, and allow old edge cosines at least $u$. For one or two predecessors the midpoint gives radius at most $3E/2$, since two centers are at distance at most $2E+E$. For three predecessors take any convex weights $t_i$ and the quaternionic Hermitian matrix $H_{ij}=\sqrt{t_it_j}\,h_{ij}$. The sums of the first, second and third powers of its three real eigenvalues are

$$
 1,\qquad 1,\qquad 1-6t_1t_2t_3(1-f),\qquad
 f=\operatorname{Re}(h_{12}h_{23}h_{31}).
$$

Real traces equal the sums of the corresponding eigenvalue powers by quaternionic unitary diagonalization. In the quadratic trace $h_{ij}h_{ji}=1$ gives $\sum_{i,j}t_it_j=1$. In the cubic trace the six terms with three distinct indices have real factor $f$, and all repeated-index terms have factor $1$. Newton's identities give the characteristic polynomial $z^3-z^2+2t_1t_2t_3(1-f)$. Write the eigenvalues as $L\ge b\ge-n$, with $n\ge0$. When the constant term is positive the product and trace force exactly one negative eigenvalue. When it vanishes the eigenvalues are $1,0,0$. In either case

$$
 n^2(1+n)=2t_1t_2t_3(1-f)\le 2(1-k)/27,\qquad
 L+b=1+n,\qquad L-b=\sqrt{1-2n-3n^2}\le1-n .
$$

Take unit quaternion columns $X_i=\sqrt{t_i}$ and $Y_i=\sqrt{t_i}c_i$. Their two Rayleigh quotients sum to at least $(2+2u+2k)/3$, by the old edge and new face cosine bounds and $\sum t_i^2\ge1/3$. Put $w=|X^*Y|=|\sum_i t_i c_i|$. The two-column Gram matrix gives $S=XX^*+YY^*$ eigenvalues $1+w,1-w,0$. The sum of Rayleigh quotients is the real trace of $HS$. In orthonormal eigenbases of $H,S$ with descending eigenvalues $\lambda_i,\mu_j$, this is $\sum_{i,j}\lambda_i\mu_j|V_{ij}|^2$, where $V$ is the quaternionic unitary change of basis. The matrix $(|V_{ij}|^2)$ is doubly stochastic, hence a convex combination of permutation matrices. Rearrangement bounds the sum by $(1+w)L+(1-w)b$. If $w\le u$ this is at most $1+u+(1-u)n$. Subtracting this upper bound from the required lower bound gives

$$
 2(1-k)\left(\frac{k}{3}-(1+k)n\right).
$$

The nonnegative root of $n^2(1+n)=2(1-k)/27$ decreases in $k$, while $k/[3(1+k)]$ increases. At $k_0=1/\sqrt2$ they agree at $n_0=(\sqrt2-1)/3$. Thus the difference is positive for $k_0<k<1$, which forces $w>\cos(2E)$. For $E$ in a compact subinterval of $(0,\pi/4)$, the three centers, three independent residual entries, and weights in the closed simplex range over a compact set subject to the closed edge and face bounds. The continuous function $\arccos(w)/E$ has maximum strictly below $2$ there. Taking the larger of this maximum and $3/2$ covers all predecessor counts and keeps the earlier edge errors at most $2E$.

**The limiting triangle at $E_0=\pi/4$.** Suppose the old edge cosines are nonnegative and all face angles are at most $E_0$. If $0$ lies in the convex hull of three centers, take weights with $w=0$. The spectral inequalities above still hold with $u=0$, $k=k_0$, and now their two ends coincide. Equality in $\sum t_i^2\ge1/3$ gives $t_i=1/3$. Equality in the two Rayleigh lower bounds gives $\operatorname{Re}h_{ij}=0$ and $\operatorname{Re}(\bar c_i h_{ij}c_j)=k_0$ on every pair. Thus $\sum c_i=0$, and the centers form an equilateral triangle on a great circle. Label them in cyclic order. For some imaginary unit $J$ one has $c_{i+1}c_i^{-1}=\exp(2\pi J/3)$ at all three indices, read modulo three. With $h_i=h_{i,i+1}$, the new face equations imply $h_i\cdot J=-\sqrt{2/3}$ for each of these pure imaginary quaternions.

In the real matrix with columns $h_i$, the row along $J$ is $-\sqrt{2/3}(1,1,1)$, of norm $\sqrt2$. The two transverse rows have total squared norm $1$. Hadamard's inequality gives $|\det[h_1,h_2,h_3]|\le\sqrt2/2$. The old face cosine is $-\det[h_1,h_2,h_3]\ge k_0$, so equality holds. Both transverse rows are perpendicular to $(1,1,1)$ and to each other, and have squared norm $1/2$. Their Gram contribution on the column indices is one half the projection onto $(1,1,1)^\perp$. Adding the axial contribution gives $h_i\cdot h_j=1/2$ for $i\ne j$.

Let $\mathcal B\subset(S^3)^3$ consist of triples of pure imaginary units with all pairwise inner products $1/2$. For a cyclic residual triple $T$ use the ambient distance $D(T)=\min_{B\in\mathcal B}\max_i|T_i-B_i|$, with Euclidean chord lengths. Changing the starting vertex permutes coordinates. Reversing orientation reverses their order and inverts each entry. Both operations are isometries preserving $\mathcal B$, since inversion negates a pure imaginary unit. Common left multiplication of the potentials also preserves $D$ by simultaneous conjugation. The same $D$ therefore applies to a face in every insertion order and orientation.

**Keeping all new triangles away from $\mathcal B$.** We first work at $E_0$ allowing all old edge cosines to be nonnegative. For any output $z$ the triangle on a predecessor edge $ij$ and the new vertex has cyclic triple

$$
 T_{ij}(z)=(h_{ij},\,c_j\bar z,\,z\bar c_i).
$$

For an admissible input $(h,c)$ with two or three predecessors, define $\Phi(h,c)=\max_{|z|=1,\ z\cdot c_i\ge0\ \forall i}\min_{i<j}D(T_{ij}(z))$. The feasible set is compact and nonempty, since a direction perpendicular to all centers is feasible. We claim $\inf_{h,c}\Phi(h,c)\ge2d$ for some $d>0$. Otherwise take a sequence with $\Phi\to0$ and a convergent subsequence with fixed predecessor count. The limiting quaternion data obey the same closed angle bounds. If zero is outside the limiting center hull, a direction with positive projection on every center makes both new edge cosines strictly positive in each child. All child distances are then strictly positive. The same direction is feasible on the subsequence with its minimum distance bounded away from zero, a contradiction. Two centers have distance at most $3\pi/4$, so the remaining case has three.

The limiting centers are then equilateral. For the $j$th input the plane $K_j$ perpendicular to $c_2-c_1,c_3-c_1$ converges to their limiting orthogonal complement $K$, since the limiting differences are independent. All center projections coincide on $K_j$. On its unit circle the directions with nonnegative projection form a closed semicircle. If the common projection vanishes identically, select any closed semicircle of the feasible full circle. Write the chosen semicircle as $z\cdot p_j\ge0$ with $p_j$ unit in $K_j$. Pass to a subsequence with $p_j\to p\in K$. For each limiting child edge $i\ell$, membership in $\mathcal B$ requires $h_{i\ell}\cdot(c_\ell\bar z)=1/2$. This homogeneous real linear functional takes that value on at most two points of the unit circle in $K$, and nowhere if it vanishes identically. Choose a unit $z$ in the relative interior $z\cdot p>0$ avoiding all these finitely many points. Its normalized projections $z_j$ onto $K_j$ converge to $z$ and satisfy $z_j\cdot p_j>0$ for all large $j$. Thus $z_j$ is feasible and its child distances stay bounded away from zero, proving the claim.

Fix this $d$ and impose the closed constraint $D(T)\ge d$ on the predecessor triangle $T$ whenever there are three predecessors. The classification excludes zero from the center hull. Starting with an output whose child distances are at least $2d$, interpolate a short way toward a direction of strictly positive center projections and normalize. This yields $z\cdot c_i>0$ and $D(T_{ij}(z))>d$ simultaneously. Consequently there are $\kappa,\varepsilon>0$ such that all inputs with face angles at most $E_0+\kappa$, old edge cosines at least zero, and old triangle distance at least $d$ when applicable have an output with new edge cosines at least $\varepsilon$ and child distances at least $d$. Indeed, counterexamples for $\kappa=\varepsilon=1/j$ would have a convergent subsequence whose limit satisfies the closed constraints at $E_0$. The strict output at that limit has $z\cdot c_i>1/j$ and $D(T_{ij}(z))>d$ on every sufficiently late input, a contradiction.

The induction maintains two bounds after each insertion. Every fitted edge has cosine at least $\varepsilon$, and every fitted triangle has $D(T)\ge d$. Both hold on the empty graph. For zero or one predecessor choose the potential freely or fit the sole edge exactly. Otherwise the preceding extension applies, because the old triangle, when present, already satisfies the second bound. All old potentials retain their values, and every new triangle is one of the $T_{ij}(z)$. Thus both bounds propagate with the same constants independently of the graph size.

Set $r_0=\arccos\varepsilon<\pi/2=2E_0$. Choose $0<\xi<E_0-1/10$ small enough that $r_0<2(E_0-\xi)$. The preceding construction bounds the ratio by $r_0/(E_0-\xi)<2$ for $E_0-\xi\le E\le E_0+\kappa$. Above that interval the closed hemisphere insertion gives ratio at most $(\pi/2)/(E_0+\kappa)<2$. On $[1/10,E_0-\xi]$ the interior spectral estimate gives a uniform coefficient below $2$. For $0\le E\le1/10$ apply the frozen $8/5$ bound [@thm-appe-chordal-su2-small-eight-fifths], including exact fitting at $E=0$. The largest of these four coefficients is strictly below $2$, as required.

::: {.theorem #thm-appe-chordal-su2-clique-five title="Closed-Hemisphere Reconstruction for Cliques of Size at Most Five" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFive_su2_gain_potential_half_pi"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. If every finite set of vertices forming a clique in $G$ has at most $5$ elements, then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $\pi/2$.
:::

::: {.proof #pf-appe-chordal-su2-clique-five}
At each insertion there are at most $4$ candidates. Their affine span has dimension at most $3$. Use the unit normal of the closed hemisphere just described as the potential value. The extension needs only the clique bound and inversion on reverse edges, so it applies with arbitrary triangle defects. The full proof is checked by the Lean kernel.
:::

## E.8.1.7.5 Current Bounds and Estimates Awaiting Formalization

The optimal uniform coefficient remains open. Estimates beyond the results in this section include the universal upper coefficient $3.44569$ and the finite-curvature lower coefficient on the fourth power of a path $P_{2000}^4$, namely $1.241>\sqrt{3/2}$. For clique sizes at most $5$ and $6$, respectively, the upper coefficients are $\pi/\arccos(1/3)$ and $2\arccos(-1/4)/\arccos(1/6)$. These bounds and the tangent lower bound for the width-$4$ path-power family are proved in [Appendix E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2).
