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

## An explicit uniform improvement for clique size four {#sec-appe-chordal-four-strict-gap}

For every finite chordal graph of clique size at most four, round $\mathrm{SU}(2)$ gains with triangle defects at most $E$ admit a fit of radius at most $CE$, where $C=1249/625$. A finite path-power witness gives the lower bound. [Appendix E.8.1.9.4](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md)

With all vertex potentials free, the optimal uniform coefficient $C_*$ satisfies
$$
 \frac{32028155}{27496138}<C_*\le\frac{1249}{625}.
$$
Its exact value remains open. The upper bound has the following written proof.

**Spectral inequality.** Insert vertices in reverse perfect elimination order. Suppose a new vertex $a$ has three predecessors. Number them cyclically, put $c_i=x_i g_{ia}$ and $h_{ij}=x_i g_{ij}x_j^{-1}$, and write $h_i=h_{i,i+1}=\rho_i+v_i$ with $v_i$ imaginary. For $E<\pi$, the face bounds give $c_i\cdot(h_ic_{i+1})\ge k=\cos E$ and $f=\operatorname{Re}(h_0h_1h_2)\ge k$. Let $p=\sum_i w_i c_i$ be the closest point to zero in the convex hull of the centers, where $w_i\ge0$ and $\sum_i w_i=1$. Set $t=|p|$ and $s=\sum_i w_i^2$. Projection gives $p\cdot c_i\ge t^2$, with equality at every positive weight. For $t>0$, the direction $p/t$ gives cosines of at least $t$ on all new edges.

Set $h_{ii}=1$ and form the quaternionic Hermitian matrix $H_{ij}=\sqrt{w_iw_j}h_{ij}$. The real traces of its first three powers are $1,1,1-6w_0w_1w_2(1-f)$. Quaternionic unitary diagonalization and Newton's identities give the spectral polynomial $z^3-z^2+2w_0w_1w_2(1-f)$. When the constant term is positive, the sum of the eigenvalues is positive and their product negative, so exactly one is negative. When the constant term vanishes the roots are $1,0,0$. Write the eigenvalues as $\lambda_1\ge\lambda_2\ge0\ge -a$. Then
$$
 G(a)=a^2(1+a)\le2(1-k)/27,\qquad \lambda_1+\lambda_2=1+a,\qquad
 D(a)=\lambda_1-\lambda_2=\sqrt{1-2a-3a^2}.
$$
The Gram matrix of the unit columns $X_i=\sqrt{w_i}$, $Y_i=\sqrt{w_i}c_i$ gives eigenvalues $1+t,1-t,0$ for $XX^*+YY^*$. Rearrangement bounds its real trace pairing with $H$ above by $(1+t)\lambda_1+(1-t)\lambda_2$. Expanding the same trace in the original coordinates and applying the face bounds gives
$$
 k+(2-k)s+2\sum_i w_iw_{i+1}\rho_i\ \le\ 1+a+D(a)t. \tag{1}
$$
Set $b=\pi/4$, $k_0=1/\sqrt2$ and $a_0=(2k_0-1)/3$. Then $G(a_0)=2(1-k_0)/27$, $G'(a_0)=1/3$ and $k_0+(2-k_0)/3=1+a_0$. The tangent lower bound for $G$ gives $a\le A=a_0+2\epsilon/9$ whenever $k\ge k_0-\epsilon$, including negative $\epsilon$.

**Triangle separators near the critical defect.** Fix one set of parameters from the tables below. Maintain edge cosines of at least $m$ and, on every fitted triangle, maintain
$$
 \max_i\rho_i\ge M\quad\text{or}\quad B=\left|\sum_i v_i\right|^2\le B_0. \tag{2}
$$
Cyclic permutation preserves the imaginary sum and reversal changes its sign. Multiplying all potentials on the left by the same unit quaternion conjugates every residual and preserves $B$.

For $t\le M$, the bounds $0<A<.14$, $.8<D(A)<.817$ and $1-(1+3A)M/.8>0$ make the right side of (1) increasing in $a$ on $[0,A]$. The coefficient of $k$ on the left is $1-s\ge0$, so lower $k$ to $k_0-\epsilon$. Substitute $a=A$ on the right and use $2\sum_i w_iw_{i+1}=1-s$ to obtain
$$
 (2-k_0+\epsilon-m)(s-1/3)+2\sum_i w_iw_{i+1}(\rho_i-m)
 \le F(t)=.817t+8\epsilon/9-2m/3 . \tag{3}
$$
Both terms on the left are nonnegative and the first coefficient exceeds $1.29$. Feasibility requires $F(t)\ge0$. Put $S(t)=1/3+F(t)/1.29$. Since $(w_i-1/3)^2\le 2(s-1/3)/3$ and $s\le S(t)$, for $t\le M$ every weight is less than $W_M<1/2$, so all are positive. For $t\le T$ every weight is also less than $W_T$. The identity $w_iw_j=1/2-w_\ell+w_\ell^2-s/2$, with $\ell$ the third index, yields $w_iw_j>P_*$. Since $2(M-m)P_*>F(T)$, (3) forces every $\rho_i<M$.

For $t\le M$ put $q=\sqrt{1-t^2}$ and $d_i=(c_i-p)/q$. These are unit vectors orthogonal to $p$ with $\sum_i w_i d_i=0$. Now
$$
 2w_iw_j(d_i\cdot d_j)=w_\ell^2-w_i^2-w_j^2
 \le N=W_M^2-(1-W_M)^2/2<0.
$$
Since $2w_iw_j\le1/2$, we have $d_i\cdot d_j\le2N$ and $c_i\cdot c_j\le M^2+(1-M^2)2N<0$. The three $d_i$ span a real plane $P$. Common right multiplication by $\bar d_0$ sends it to $\operatorname{span}(1,I)$ and preserves all products $d_i\bar d_j$. Choose the orientation of the imaginary unit $I$ so the successive angles $\theta_i\in(\pi/2,\pi)$ sum to $2\pi$ and $d_i\bar d_{i+1}=\cos\theta_i-I\sin\theta_i$. The positive weights put the origin strictly inside the triangle, making each successive angle less than $\pi$. In the translated coordinates, $P^\perp$ is the imaginary plane perpendicular to $I$. For $t>0$ take $u=p/t$, using the translated $p$. For $t=0$ take any unit $u$ in $P^\perp$.

For $j=i+1$ we have $c_i\bar c_j=t^2+q^2d_i\bar d_j+qt(d_i-d_j)\bar u$, with the last product in the imaginary plane $I^\perp$. Write $d=|d_i-d_j|$ and $y=1+\cos\theta_i>0$, and let $v_\perp$ be the projection of $v_i$ onto that plane. The face cosine is $h_i\cdot(c_i\bar c_j)$, whose real contribution $\rho_i(c_i\cdot c_j)$ is nonpositive. Thus
$$
 q^2\sin\theta_i(-v_i\cdot I)\ge k-qt d\,|v_\perp|.
$$
Using $d\,|v_\perp|\le2$ gives $-v_i\cdot I\ge K_1/\sin\theta_i$ with $K_1=k_0-\epsilon-2M>0$. Then $d^2=2(2-y)$, $\sin^2\theta_i=y(2-y)$ and $|v_i|\le1$ give
$$
 d^2|v_\perp|^2\le2(2-y-K_1^2/y)\le4(1-K_1)<J^2.
$$
Substitution gives $-v_i\cdot I\ge(k_0-\epsilon-Jt)/\sin\theta_i$, with positive numerator. Convexity of $\csc$ on $(0,\pi)$ gives $\sum_i\csc\theta_i\ge2\sqrt3$. If $t\le T$, then $B\ge12(k_0-\epsilon-JT)^2>B_0$ and every $\rho_i<M$, in contradiction with (2). This also excludes $t=0$.

When $t\ge M$, choose $z=p/t$. Every new face has a new edge of cosine at least $M$. When $T<t<M$, take a unit $n\in P^\perp$ orthogonal to $u$. On the trial interval $|\psi|\le\arccos(m/t)$, the direction $z=u\cos\psi+n\sin\psi$ gives the same cosine $t\cos\psi\ge m$ on all new edges. The child face above old edge $ij$ has residuals $(h_i,c_j\bar z,z\bar c_i)$. The imaginary parts of the last two terms sum to $(c_j-c_i)\bar z$. The map $z\mapsto(d_j-d_i)\bar z$ sends $u,n$ to two orthogonal vectors of length $d$ in the imaginary plane $I^\perp$. Therefore
$$
 B_{\rm child}=\beta+A_i\cos(\psi-\phi_i),\qquad
 \beta=|v_i|^2+q^2d^2\le5-2y,\qquad A_i=2qd\,|v_\perp|.
$$
Use the row $[l,r]$ containing $t$ and set $K=k_0-\epsilon-Jr>0$. The axial component bound gives $A_i^2\le8(2-y-K^2/y)$. The inequalities $A_i\le1+A_i^2/4$ and arithmetic–geometric mean give
$$
 \beta+cA_i\le5+5c-4K\sqrt{c(1+c)}<B_0.
$$
On the full circle each child's bad set $B_{\rm child}>B_0$ thus has length at most $2\arccos c$, and is empty when $A_i=0$. The row conditions $c>\sqrt3/2$ and $4c^3-3c>m/l$ imply $3\arccos c<\arccos(m/t)$. The three bad sets have total length less than the trial interval, so one direction preserves (2) on all three child faces.

With two predecessors, the centers are at distance at most $E+\arccos m<.8+\pi/2$. Their spherical midpoint gives cosines of at least $1-(.8+11/7)^2/8>M$ on the new edges. With at most one predecessor, choose freely or transport exactly. Each triangle is tested when its last vertex is inserted, so induction gives a fit of radius at most $\arccos m$.

**Coverage of the full defect range.** If the old edge radius is at most $R_0$, then $d(c_i,c_j)\le d(c_i,h_i c_j)+d(h_i c_j,c_j)\le E+R_0$. At $E=0$, exact old edges and zero face defects make the candidate centers agree, so the fit extends exactly. Put $H=.65$. For $0<E\le H$, use the target radius $CE$ in the induction. The three candidate centers have pairwise distances at most $(C+1)E<\pi$. Using $s\ge1/3$ gives
$$
 t^2\ge1-\tfrac43\sin^2((C+1)E/2).
$$
The ratio $\sin(CE)/\sin((C+1)E/2)$ decreases in this interval because $x\cot x$ decreases on $(0,\pi)$ and $C>1$. At $H$ the ratio exceeds $2/\sqrt3$. Since $CE<\pi/2$ throughout the interval, it follows that $t>\cos(CE)>0$.

For $H\le E\le U=.784824$, put $m_E=\cos(CE)$ and $A(E)=a_0+2(k_0-\cos E)/9$. The certificate gives $0<A(E)<.14$, $.8<D(A(E))<.86$ and $0<m_E<.3$. If $t\le m_E$, the right side of (1) is bounded above by setting $a=A(E)$ and $t=m_E$, since $1-(1+3a)t/D(a)>0$. Using $\rho_i\ge m_E$ and $2-k-m_E>0$, the left side is bounded below by $2(1+k+m_E)/3$. Thus we would have
$$
 \Delta(E)=1+A(E)+(D(A(E))-2/3)m_E-2(1+\cos E)/3\ \ge0.
$$
The terms in $\Delta'$ containing $A'$ give $A'(1+D'(A)m_E)>0$. The other terms sum to more than $(2/3)(.6)-2(.86-2/3)>0$, using $\sin E>.6$, $C<2$ and $D(A)>2/3$. The certificate gives $\Delta(U)<0$, so $t>m_E$ throughout. In both positive-defect ranges the midpoint for two predecessors has radius at most $(C+1)E/2\le CE$. With at most one predecessor the fit extends exactly.

Take $V=.7851$. All terminating decimals in the tables are exact rationals.

| Parameter | $U\le E\le V$ | $V\le E\le b+.00063$ |
|---|---:|---:|
| $\epsilon$ | $-.00021$ | $.00063$ |
| $m$ | $.002405$ | $.00186$ |
| $T$ | $.0048$ | $.0042$ |
| $M$ | $.0132$ | $.016$ |
| $B_0$ | $5.911$ | $5.9$ |
| $J$ | $1.130$ | $1.142$ |
| $W_T$ | $.367$ | $.372$ |
| $W_M$ | $.402$ | $.414$ |
| $P_*$ | $.1001$ | $.0985$ |

| Defect range | $l$ | $r$ | $c$ |
|---|---:|---:|---:|
| $[U,V]$ | $.0048$ | $.0052$ | $.93983$ |
| $[U,V]$ | $.0052$ | $.0068$ | $.93472$ |
| $[U,V]$ | $.0068$ | $.0118$ | $.91985$ |
| $[U,V]$ | $.0118$ | $.0132$ | $.89819$ |
| $[V,b+.00063]$ | $.0042$ | $.0051$ | $.93209$ |
| $[V,b+.00063]$ | $.0051$ | $.0087$ | $.92139$ |
| $[V,b+.00063]$ | $.0087$ | $.016$ | $.89968$ |

In the first range $\cos V>k_0+.00021$ gives $k\ge k_0-\epsilon$. In the second range the same condition follows from the unit Lipschitz bound for cosine. At the left endpoints, $\cos(CU)<.002405$ and $\cos(CV)<.00186$, respectively. If $CE\le\pi/2$, monotonicity of the cosine gives $\arccos m\le CE$ throughout each range. For $CE>\pi/2$ this follows from $m>0$. For $E\ge b+.00063$, choose a unit vector perpendicular to the at most three candidate centers at each insertion, obtaining radius at most $\pi/2$. The final join follows from $C(.00063)>(2-C)(22/7)/4>(2-C)b$.

The finite numerical conditions for both separator tables can be replayed with Python 3, including the Taylor bounds, defect-range joins, zero-projection exclusion and seven rotation rows. Each decision uses exact fractions, with decimal margins printed for readability. [Replay script](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/chordal-separator-bound.py)

::: {.theorem #thm-appe-chordal-su2-clique-five title="Closed-Hemisphere Reconstruction for Cliques of Size at Most Five" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFive_su2_gain_potential_half_pi"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to U$ skew on $G$. If every finite set of vertices forming a clique in $G$ has at most $5$ elements, then there is a potential $p:V\to U$ that fits $g$ on $G$ with error at most $\pi/2$.
:::

::: {.proof #pf-appe-chordal-su2-clique-five}
At each insertion there are at most $4$ candidates. Their affine span has dimension at most $3$. Use the unit normal of the closed hemisphere just described as the potential value. The extension needs only the clique bound and inversion on reverse edges, so it applies with arbitrary triangle defects. The full proof is checked by the Lean kernel.
:::

## E.8.1.7.5 Current Bounds and Estimates Awaiting Formalization

For chordal graphs made of tetrahedra sharing one edge, the sharp coefficients for finite page counts approach the prescribed-edge coefficient from below. See [Appendix E.8.1.16.7](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books).

The optimal uniform coefficient remains open. Estimates beyond the results in this section include the universal upper coefficient $3.44569$ and the finite-curvature lower coefficient on the fourth power of a path $P_{2000}^4$, namely $1.241>\sqrt{3/2}$. For clique sizes at most $5$ and $6$, respectively, the upper coefficients are $\pi/\arccos(1/3)$ and $2\arccos(-1/4)/\arccos(1/6)$. These bounds and the tangent lower bound for the width-$4$ path-power family are proved in [Appendix E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2).

## Tetrahedra sharing a triangular face {#sec-appe-round-tetrahedra-common-face}

**Manual derivation.** Let $F_m$ consist of a triangle $012$ and $m$ private apices, each joined to all three vertices of the triangle. Let $e$ be the largest triangle defect, $R$ the minimum worst-edge radius, and $C(F_m)=\sup_{e>0}R/e$ for round unit-quaternion gains. For every finite $m$, $C(F_m)<1$, and
$$
 1-C(F_m)=\Theta(m^{-1/2})\qquad(m\to\infty).
$$
A book with 36 pages already gives $R/e\ge2/3$, above the sharp single-tetrahedron coefficient $c_*$.

Gauge the gain on every spoke incident to vertex $0$ to the unit quaternion, and fix the potential $x_0=1$. Write $g_{12}=A=\exp(I\phi)$, with $\phi\le e$. For fixed shared potentials $x_1,x_2$, a page $a$ has centers $c_0=1$, $c_1=x_1g_{1a}$, $c_2=x_2g_{2a}$. Its best minimum apex cosine equals the distance $d_a$ from $0$ to their real convex hull. Indeed, if $v$ is the nearest hull point, any unit $z$ satisfies $\min_i z\cdot c_i\le z\cdot v\le\|v\|$. For $v\ne0$, the projection inequality gives equality at $z=v/\|v\|$. For $v=0$, take $z$ perpendicular to all three centers in $\mathbb R^4$. Each private apex can be fitted independently.

**Two angles force radius $\pi/2$.** Fix $A=I$ and a single real plane $P=\operatorname{span}\{I,J\}$ in imaginary quaternion space, with $I,J$ orthonormal. Choose $g_{1a},g_{2a}$ independently on its unit circle. All triangle cosines are zero. Indeed $\operatorname{Re}I=\operatorname{Re}g_{1a}=\operatorname{Re}g_{2a}=0$, and $\operatorname{Re}(I g_{2a}g_{1a}^{-1})=0$ because the three imaginary vectors are coplanar.

For any shared trial, the possible centers $c_1,c_2$ range over the unit circles of the real planes $P_1=x_1P$, $P_2=x_2P$ in $\mathbb R^4$. If the planes have nonzero intersection, take opposite unit centers in it. Otherwise $P_1\oplus P_2=\mathbb R^4$. Decompose $-1=v_1+v_2$ with $v_i\in P_i$ and choose $c_i=v_i/\|v_i\|$ whenever $v_i\ne0$. A zero summand allows any center on its circle. In either case $0\in\operatorname{conv}\{1,c_1,c_2\}$, so this page costs $\pi/2$.

For $n^2$ pages, take all ordered pairs from the regular $n$-gon on that same unit circle. Rounding the preceding two gains to the nearest vertices moves each center by round distance at most $\pi/n$. Every apex potential for the rounded page fits the original page with at most $\pi/n$ additional error. Thus $R\ge\pi/2-\pi/n$ while $e=\pi/2$. With $n=6$ this gives the stated 36-page bound. Taking $n=\lfloor\sqrt m\rfloor$ and duplicating pages gives $C(F_m)\ge1-2/\lfloor\sqrt m\rfloor$. A countable dense set of angle pairs forces radius $\pi/2$ by the same approximation.

**A uniform gap for finite $m$.** Put $q=\exp(I\phi/3)$ and first choose $x_1=q^{-1}$, $x_2=q$. The three cyclic shared residuals $h_i=x_i g_{i,i+1}x_{i+1}^{-1}$ (indices modulo three) all equal $q$. The perpendicular apex choices give $R\le\pi/2$. For any prescribed $e\in(\pi/2,\pi]$, append to the preceding grids the page $g_{1a}=\exp(Ie)$, $g_{2a}=1$. Its three apex defects are $e,0,e-\pi/2$, so the supremum of the absolute radius over all finite books of that defect is $\pi/2$. Each apex face gives $d(c_i,h_ic_{i+1})\le e$, so the centers have pairwise distances at most $s=e+\phi/3$. If $s\le2\pi/3$, every convex combination with weights $\lambda_i$ has squared norm at least $\cos s+(1-\cos s)\sum_i\lambda_i^2\ge(1+2\cos s)/3$. Since $U(s)\ge s/2$, including the shared errors $\phi/3\le s/2$, this gives
$$
 R\le U(s)=\arccos\sqrt{(1+2\cos s)/3}
           =\arcsin\!\left(\frac{2}{\sqrt3}\sin(s/2)\right).
$$
In particular $R\le U(4e/3)$ for $0<e\le\pi/2$. The function $U$ is strictly convex, since for $b=2/\sqrt3$ its second derivative is $b(b^2-1)\sin(s/2)/(4(1-b^2\sin^2(s/2))^{3/2})>0$ in the interior. As $U(0)=0$ and $U(2\pi/3)=\pi/2$, the ratio $U(4e/3)/e$ increases strictly to $1$.

Perturb $x_1,x_2$ independently and uniformly in round caps of radius $\delta=\pi/24$ around the equal-thirds choice. Each cap has normalized volume $p=(\delta-\sin\delta\cos\delta)/\pi$, and every shared error remains at most $\pi/3+2\delta=5\pi/12$. If $d_a\le t\le1/8$, choose convex weights giving hull norm at most $t$. Since $t\ge\lambda_0-(\lambda_1+\lambda_2)$, at least one of $\lambda_1,\lambda_2$ is at least $(1-t)/4>1/8$. Projecting the convex combination orthogonally to the span of $1$ and the other center puts the selected center within Euclidean distance $8t$ of that span. Conditional on the other shared frame, this center is uniform on a cap of volume $p$. For uniform measure on $S^3$ the squared distance to a fixed real two-plane is uniform on $[0,1]$, by polar coordinates in the plane and its orthogonal complement. A span of smaller dimension can be enlarged to a two-plane. Taking both choices of center gives $\Pr(d_a\le t)\le128t^2/p$.

Set $t_m=\sqrt{p/(256m)}$. With probability at least $1/2$ all $m$ hull distances exceed $t_m$, by the union bound. The shared cosines are at least $\cos(5\pi/12)>t_m$, so $R\le A_m=\arccos t_m$ for every assignment. The two radius bounds meet at
$$
 e_m=\tfrac34\arccos\!\left((3t_m^2-1)/2\right),\qquad U(4e_m/3)=A_m .
$$
For $0<e\le e_m$ use the increasing ratio $U(4e/3)/e$. For $e\ge e_m$ use the decreasing ratio $A_m/e$. Thus $C(F_m)\le A_m/e_m<1$. Since $A_m=\pi/2-t_m+O(t_m^3)$ and $e_m=\pi/2-(3\sqrt3/4)t_m^2+O(t_m^4)$, the gap is at least $(2/\pi)t_m+O(t_m^2)$. Together with the two-angle grid this proves the asserted order over all positive defects.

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

**When two pages suffice.** For a flat shared face and prescribed defect $0<E<2\pi/3$, the minimum number of pages attaining $U=U(E)$ is two exactly when $E\le\arccos(1/4)$. Put $k=\cos E$, $C=\cos U=\sqrt{(1+2k)/3}$ and $S=\sin U$. At the constant shared trial, the squared norm of any convex combination of a page's three gains $g_i$ is at least $k+(1-k)\sum_i\lambda_i^2\ge C^2$. A page costing $U$ must attain both equalities. Its unique minimizing weights are $1/3$ and every pair of gains has dot product $k$. Its centroid $p$ has norm $C$ and $g_i\cdot p=C^2$. Right multiplication of all three gains by $(p/C)^{-1}$ rotates all the page centers by the same isometry at every shared trial. The normalized gains are therefore $C+Sn_i$, with $n_i$ unit imaginary and $\sum_i n_i=0$.

Under $x_i=\exp(tu_i)$ with $u_i$ imaginary and $u_0=0$, the derivative of this page's squared hull distance at $t=0$ is $-(2CS/3)\sum_i u_i\cdot n_i$. The unique minimizing weights give this derivative by differentiating the squared norm at $\lambda_i=1/3$. A direction increasing all tight hull distances gives a strict fit, since the shared edges and all other pages have slack. One tight page always admits such a direction. Two tight pages admit one unless their nonzero gradients are antiparallel. Since each $n_i$ has unit length, antiparallel gradients force the two triples to be $C\pm Sn_i$ (the zero sums determine $n_0$).

For this opposite pair at arbitrary shared frames, put $A=\sum_i x_i/3$ and $B=\sum_i x_i n_i/3$. By Cauchy–Schwarz applied to $B=\sum_i(x_i-A)n_i/3$, we have $|B|^2\le1-|A|^2$. The two squared centroid norms average to
$$
 C^2|A|^2+S^2|B|^2.
$$
When $C\ge S$, this is at most $C^2$, so one page always costs at least $U$. The constant trial attains $U$. When $S>C$, take a unit imaginary $K$ normal to the $n_i$ plane and choose $x_i=\cos t+\sin t\,n_iK$. Since $n_iK$ is unit imaginary, these are unit frames. Conjugation by a quaternion rotating the plane by $120^\circ$ about $K$ cycles each moved triple, so it stays equilateral and its nearest hull point is its centroid. Those centroids are $C\cos t\pm SK\sin t$ because $n_iKn_i=K$. Both have squared norm $C^2\cos^2t+S^2\sin^2t>C^2$ for small nonzero $t$, and the shared errors are at most $2|t|$. Thus the pair admits a strict fit. Finally $C\ge S$ is equivalent to $\cos E\ge1/4$.

Thus the sharp flat-face coefficient over all finite books is $3/4$. For each fixed $m$ its coefficient is strictly smaller. Indeed $U(e)/e$ increases to $3/4$ as $e\uparrow2\pi/3$, and at or above that endpoint the uniform absolute bound $A_m<\pi/2$ applies. Taking the smaller of the two radius bounds already gives a strict ratio gap near the endpoint.
