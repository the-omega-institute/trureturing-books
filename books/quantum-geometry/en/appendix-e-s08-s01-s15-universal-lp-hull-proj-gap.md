# E.8.1.15 Improved $\ell_p^d$ Hull Radii and a Strict Projection Gap for Chordal Reconstruction {#sec-appe-universal-lp-hull-proj-gap}

Suppose the skew gains on a finite chordal graph have triangle defects of norm at most $1$. How small can one vertex potential make the residuals on all edges? The predecessors of a vertex supply a cloud of candidate potentials. Choosing a center in its convex hull turns a radius bound for the cloud into a reconstruction bound for the graph. In real $\ell_p^d$, this gives a reconstruction bound strictly below the absolute projection constant for $d\ge23$ and $1\le p\le2$, including both endpoints.

Let $V$ be a finite vertex set, and let $G$ be a simple chordal graph on $V$, with adjacency written $x\sim_G y$. For a real normed space $E$, call a gain $g:V\times V\to E$ admissible if $g(y,x)=-g(x,y)$ for all $x,y\in V$ and $\|g(x,y)+g(y,z)-g(x,z)\|\le1$ on every ordered triangle. The triangle condition is $x\sim_G y$, $y\sim_G z$, and $x\sim_G z$. For a potential $u:V\to E$, put $R_u(x,y)=g(x,y)+u(x)-u(y)$. Throughout, $d$ is a natural number and $p$ is real. The real coordinate space $\ell_p^d$ has norm $\|x\|_p=(\sum_i |x_i|^p)^{1/p}$. For $d\ge1$ and $1\le p\le2$, put $C_{d,p}=2(2d/(d+1))^{1/p}$. Write $\lambda(E)$ for the absolute projection constant of the real normed space $E$, defined below.

::: {.theorem #thm-appe-lp-hull-chordal-projection-gap title="A Strict Projection Gap for Chordal Reconstruction" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.lp_chordal_strictly_below_absProjConst"}
Let $d\ge23$ and $1\le p\le2$. Let $V$ be finite, let $G$ be a simple chordal graph on $V$, and let $g$ be an admissible gain with values in $\ell_p^d$. There exists a potential $u:V\to\ell_p^d$ such that $\|R_u(x,y)\|_p\le C_{d,p}$ on every directed edge and $C_{d,p}<\lambda(\ell_p^d)$, where $\lambda$ is the absolute projection constant.
:::

::: {.proof #pf-appe-lp-hull-chordal-projection-gap}
By [@thm-appe-lp-hull-chordal-cap], there is a potential with residual bound $C_{d,p}$. The sign-moment estimates give $C_{d,p}<\lambda(\ell_p^d)$ throughout $1\le p\le2$. [Comparison with the projection constant](#sec-appe-lp-hull-fourth-moment)
:::

## E.8.1.15.1 From Hull Centers to Edge Residuals

::: {.theorem #thm-appe-lp-hull-chordal-transfer title="From Hull Radius to Chordal Reconstruction" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.chordal_reconstruction_le_four_mul_hull_radius"}
Let $E$ be a real normed space, let $V$ be finite, let $G$ be a simple chordal graph on $V$, and let $g$ be an admissible gain with values in $E$. Let $r\in\mathbb R$ satisfy $r\ge1/2$. Assume that every nonempty finite set $S\subset E$ with $\|x-y\|\le2$ for all $x,y\in S$ admits a center $c\in\operatorname{conv}S$ with $\|y-c\|\le2r$ for all $y\in S$. Then there exists a potential $u:V\to E$ such that $\|R_u(x,y)\|\le4r$ on every directed edge.
:::

::: {.proof #pf-appe-lp-hull-chordal-transfer}
Root each connected component and group its vertices into breadth-first layers. Consider a component of the subgraph on layers $k$ and higher. Its neighbors in layer $k-1$ form its shadow. Two nonadjacent shadow vertices would have a shortest path through the component and a shortest path with interior in layers at most $k-2$, using their paths to the root for the latter. The interiors are separated by at least two layers, so the paths together give an induced cycle of length at least four. Hence the shadow is a clique.

For adjacent vertices in a layer, their predecessor sets lie in the shadow of the same component and are nested. Two exclusive predecessors would be adjacent in the shadow, giving a chordless quadrilateral with the original edge. For $k\ge2$, the vertices of the current shadow lie in the same parent component and are pairwise adjacent. Their nonempty predecessor sets are nested, so a vertex $a$ in the smallest set is a common predecessor in the parent's shadow. Use the root for the first layer. Let $A$ be the gain accumulated from the root along the chain of anchors up to $a$. At a vertex $x$, a predecessor $q$ gives the candidate $A+g(a,q)+g(q,x)$. Subtracting two candidates at $x$ leaves the difference of two triangle defects. A defect with repeated vertices vanishes, so the cloud has diameter at most $2$. Use a convex-hull center as the potential and set the root potential to $0$.

An edge out of the root has residual norm at most $2r$. On any other edge between layers, the candidate at the farther vertex obtained through this edge is the candidate at the nearer vertex through the farther component’s anchor, translated by the edge gain. The residual is the difference of the two centering errors, giving the bound $4r$. For a same-layer edge, translate the convex combination from the smaller predecessor set along the edge. Each of its candidates differs from the corresponding candidate in the larger cloud by at most one triangle defect. The convex combination therefore has error at most $1+2r\le4r$. Reversing an edge negates its residual, and the potentials on the components combine to give the result.
:::

For the radius estimate, first consider clouds of at most $d+1$ points. Suppose the weighted sum of $p$th powers of distances at the barycenter is at most $B$ for every probability vector. Then some point in the hull has every $p$th power of distance at most $B$. Indeed, the coordinatewise upper bounds of the powered distance vectors on the hull form a closed convex upper set. If the constant vector $(B,\ldots,B)$ lies outside it, strict separation gives a functional with nonnegative coefficients because the set is upward closed. Normalize the coefficients to a probability vector. The bound at its barycenter contradicts strict separation. Finally, intersect each powered-distance ball of threshold $B$ with the original hull and apply Helly's theorem. Any at most $d+1$ of these convex sets intersect at a center in the hull of their sites, so the full family intersects.

::: {.theorem #thm-appe-lp-hull-chordal-cap title="The Chordal Reconstruction Bound for $1\le p\le2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.lp_chordal_reconstruction_le"}
Let $d\ge1$ and $1\le p\le2$. Let $V$ be finite, let $G$ be a simple chordal graph on $V$, and let $g$ be an admissible gain with values in $\ell_p^d$. There exists a potential $u:V\to\ell_p^d$ such that $\|R_u(x,y)\|_p\le C_{d,p}$ on every directed edge.
:::

::: {.proof #pf-appe-lp-hull-chordal-cap}
For $1<p\le2$, put $a=p-1$ and $f(t)=\operatorname{sgn}(t)|t|^a$. For inputs of the same sign, subadditivity of $t^a$ gives $|f(x)-f(y)|\le|x-y|^a$. For opposite signs, concavity at their mean gives $|f(x)-f(y)|\le2^{1-a}|x-y|^a$. If $\sum_i w_i z_i=0$, expanding the pair sum of $(z_i-z_k)(f(z_i)-f(z_k))$ with weights $w_iw_k$ gives $2\sum_i w_i|z_i|^p$. The bound on $|f(x)-f(y)|$ thus gives $\sum_{i,k}w_iw_k|z_i-z_k|^p\ge2^{p-1}\sum_i w_i|z_i|^p$. At $p=1$, the same inequality follows by writing $z_i=\sum_k w_k(z_i-z_k)$ and using the triangle inequality.

Sum the scalar weighted pair inequality over the coordinates. The weighted pair cost, the sum of pairwise distances raised to $p$, bounds $2^{p-1}$ times the weighted cost at the barycenter. If the diameter is at most $D$, the pair cost is at most $(1-\sum_i w_i^2)D^p$ since the diagonal terms vanish. For at most $d+1$ weights, Cauchy–Schwarz gives $\sum_i w_i^2\ge1/(d+1)$. Convex separation and Helly's theorem now give the powered hull-radius bound $2^{1-p}dD^p/(d+1)$. Set $D=2$ and take the $p$th root to obtain the radius bound $2r=(2d/(d+1))^{1/p}$. Since $d\ge1$, we have $2r\ge1$, so [@thm-appe-lp-hull-chordal-transfer] gives the residual bound $4r=C_{d,p}$.
:::

## E.8.1.15.2 Radius Savings on Both Sides of $2$

For $1<p<2$, a barycenter cost close to the upper bound forces nearly uniform weights and nearly constant absolute values within each centered coordinate. These conditions force a square sign matrix with nearly orthogonal columns. For $p>2$, the least site weight enters a dual pair estimate, and the saving comes from combining that estimate with the loss when the weights deviate from uniformity.

Put $m=d+1$ and $B_{d,p}=2^{1-p}(1-1/m-(p-1)(2-p)/(280m^2))$.

::: {.theorem #thm-appe-lp-hull-strict-chordal-cap title="A Strict Improvement in Subquadratic Chordal Reconstruction" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.lp_chordal_reconstruction_strict_lt_two"}
Let $d+1\ge6$, $4\nmid d+1$, and $1<p<2$. Let $V$ be finite, let $G$ be a simple chordal graph on $V$, and let $g$ be an admissible gain with values in $\ell_p^d$. Set $r=B_{d,p}^{1/p}$. There exists a potential $u:V\to\ell_p^d$ such that $\|R_u(x,y)\|_p\le4r$ on every directed edge and $4r<C_{d,p}$.
:::

::: {.proof #pf-appe-lp-hull-strict-chordal-cap}
First establish the radius bound. Let $D$ be an upper bound for the diameter of a nonempty finite set $S\subset\ell_p^d$, so $D\ge0$. If $D=0$, its sole point is the center. If $D>0$, scale the diameter to at most $1$. By the reduction in the preceding section, it suffices to treat at most $m$ sites, repeating sites to obtain exactly $m$ indices. Let $H$ be the barycenter cost for arbitrary probability weights $w_i$ and let $P=\sum_{i,k}w_iw_k D_{ik}$ be the pair cost, with $D_{ik}=\|v_i-v_k\|_p^p$.

Write $h=(p-1)(2-p)$ and $\tau=h/(280m^2)$. Let $A_j$ be the largest absolute displacement from the barycenter in coordinate $j$. Divide that coordinate's centered values by $A_j$ to obtain $x_{ij}$ and put $b_j=(2A_j)^p$. If $A_j=0$, set $x_{ij}=0$. Then $|x_{ij}|\le1$, $\sum_i w_i x_{ij}=0$, and when $b_j>0$ some row has $|x_{ij}|=1$. Put $\mu_j=\sum_iw_i|x_{ij}|$ and $v_j=\sum_i w_i(|x_{ij}|-\mu_j)^2$. We have

$$
\begin{aligned}
D_{ik}&=\sum_j b_j(|x_{ij}-x_{kj}|/2)^p,\\
2^{p-1}H&=\tfrac12\sum_j b_j\sum_i w_i|x_{ij}|^p,\qquad
P-2^{p-1}H\ge\tfrac h4\sum_j b_jv_j.
\end{aligned}
$$

For the last inequality, use the signed power $f$ from the preceding section. For $a=p-1$ and $x,y\in[-1,1]$,

$$
|x-y|^p-2^{a-1}(x-y)(f(x)-f(y))
\ge h\,2^{p-3}(|x|-|y|)^2.
$$

For opposite signs, put $s=|x|+|y|>0$ and $t=(|x|-|y|)/s$. The left side equals $s^p(1-((1+t)^a+(1-t)^a)/2)$. By convexity of $u^{a-2}$, the function in parentheses has second derivative at least $h$ on $-1<t<1$. Its value and first derivative at $0$ are zero, so it is at least $ht^2/2$, including the endpoints by continuity. Now use $s\le2$. For equal signs, subadditivity of the power gives a lower bound of $(1-2^{a-1})|x-y|^p$. Convexity of the exponential gives $1-2^{a-1}\ge(1-a)/2\ge h2^{p-3}$, and here $|x-y|\le1$. Equality holds when both inputs are zero. In the weighted sum the centering condition cancels the cross terms, and the weighted pairwise squared difference of the magnitudes equals $2v_j$. This gives the vector estimate.

If $H>B_{d,p}$, then $1-1/m-2^{p-1}H<\tau$. The left side is the sum of three nonnegative terms, namely $\sum_i(w_i-1/m)^2$, $\sum_{i\ne k}w_iw_k(1-D_{ik})$, and $P-2^{p-1}H$. Each term is at most $\tau$, so

$$
\begin{aligned}
w_i&\ge c/m,\qquad c=97/100,\\
\sum_j b_jv_j&\le V_0,\qquad V_0=4\tau/h=1/(70m^2),\\
\sum_j b_j\sum_i w_i|x_{ij}|^p&\le2.
\end{aligned}
$$

The first line uses $h\le1/4$ and $\sqrt{\tau}\le(1-c)/m$. Set $\theta=67/100$ and retain the coordinates with $\mu_j\ge\theta$. Jensen's inequality bounds the retained sum of $b_j\mu_j^p$ by $2$, so the retained sum of $b_j$ is at most $2/\theta^2$. Each discarded coordinate of positive weight has some row with $|x_{ij}|=1$, so $v_j\ge(c/m)(1-\theta)^2$. The discarded sum of $b_j$ is at most $mV_0/(c(1-\theta)^2)$.

Let $e_{ij}$ be the sign of $x_{ij}$, with positive sign at zero. In a retained column set $T_{ij}=e_{ij}\sqrt{b_j\mu_j^p}/2$, and in a discarded column set $T_{ij}=0$. Write $\widehat D$ for the squared distance matrix of the rows of $T$, $J$ for the matrix with zeros on the diagonal and ones elsewhere, and $\|\cdot\|_F$ for the Frobenius norm. The function $t^p$ is Lipschitz on $[0,1]$ with constant at most $2$. In each retained coordinate, replacing $x_{ij}$ by $e_{ij}\mu_j$ therefore changes the normalized powered distance by at most $\bigl||x_{ij}|-\mu_j\bigr|+\bigl||x_{kj}|-\mu_j\bigr|$. Let $u_i$ be the sum of $b_j\bigl||x_{ij}|-\mu_j\bigr|$ over retained coordinates. Cauchy–Schwarz and $w_i\ge c/m$ give $\sum_i u_i^2\le(2/\theta^2)mV_0/c$. The error from retained coordinates is bounded entrywise by $u_i+u_k$, and the contribution from discarded coordinates is bounded entrywise by their total weight. The norm $\|D-J\|_F$ is at most the unweighted sum of off-diagonal shortfalls, which is at most $m^2\tau/c^2$. Combining these bounds gives

$$
\|\widehat D-J\|_F\le 2E_0
=\frac{2m}{c}\sqrt{\frac{2V_0}{\theta^2}}
 +\frac{m^2V_0}{c(1-\theta)^2}
 +\frac{m^2\tau}{c^2}.
$$

Let $\bar T$ be the mean of the rows of $T$ and put $Z=m\|\bar T\|_2^2$. In each retained column, $\sum_i w_i x_{ij}=0$ gives $|\sum_i w_i e_{ij}|\le\sqrt{v_j}/\mu_j$. Changing the weighted sign mean to the uniform mean costs at most $\sqrt{m\tau}$ by Cauchy–Schwarz. Multiply by the column scales and use the Euclidean triangle inequality, $\mu_j^{p-2}\le1/\theta$, and the bound $2$ for the retained sum of $b_j\mu_j^p$ to obtain

$$
Z\le\frac m4\left(\sqrt{\frac{V_0}{\theta}}+\sqrt{2m\tau}\right)^2.
$$

Center both rows and columns of $\widehat D$ and $J$, then multiply by $-1/2$. Expanding the squared distances gives the row Gram matrix of the centered matrix $T_c$ in the first case and $(I-\mathbf{1}\mathbf{1}^{\mathsf T}/m)/2$ in the second, where $\mathbf{1}$ is the all-ones column. Orthogonal projection contracts the Frobenius norm, so these matrices differ by at most $E_0$. On the orthogonal complement of $\mathbf{1}$, the eigenvalues of $T_cT_c^{\mathsf T}$, including zeros, agree with those of $T_c^{\mathsf T}T_c$. Thus $\|T_c^{\mathsf T}T_c-I/2\|_F\le E_0$. Restoring the row mean adds a rank-one term of norm $Z$ to the column Gram matrix. Append the column $\mathbf{1}/\sqrt{2m}$ to obtain the square matrix $M$. The new column has squared norm $1/2$, and the sum of squared inner products with the old columns is $Z/2$, counted twice in the Gram matrix. Hence

$$
\|M^{\mathsf T}M-I/2\|_F^2\le(E_0+Z)^2+Z<5/44.
$$

For the final inequality, $m\ge6$ and $h\le1/4$ give $E_0<329/1000$ and $Z<27/10000$ from the bounds above. Substituting yields the stated strict comparison.

Every column of $M$ is a scaled sign column. Let $\rho_{jk}$ be the inner product of the unscaled sign columns divided by $m$, and put $S_0=\sum_{j\ne k}\rho_{jk}^2$. If $m$ is odd, each inner product is odd, so $S_0\ge(m-1)/m\ge5/6$. If $m\equiv2\pmod4$, group columns by the parity of their negative signs. Columns in the same group have even Hamming distance, so their inner product is $2$ modulo $4$. There are at least $m(m-2)/2$ ordered pairs in the same group, giving $S_0\ge 2(m-2)/m\ge5/6$. Let $t$ be the minimum of the squared column norms and $1/2$. The diagonal part of the squared Gram error is at least $(1/2-t)^2$ and its off-diagonal part is at least $t^2 S_0$, including columns scaled to zero. Completing the square gives a lower bound of $S_0/(4(1+S_0))\ge5/44$, contradicting the upper bound.

Thus $H\le B_{d,p}$ for every probability vector. Convex separation and Helly's theorem give a convex-hull center for the normalized cloud. Rescaling gives $\|y-c\|_p^p\le B_{d,p}D^p$ for every $y\in S$.

Put $b_0=1-1/m-(p-1)(2-p)/(280m^2)$. Since $m\ge6$ and $(p-1)(2-p)\le1/4$, we have $b_0\ge1/2$ and hence $(2r)^p=2b_0\ge1$. Apply the radius estimate with $D=2$ and then [@thm-appe-lp-hull-chordal-transfer]. Since $(p-1)(2-p)>0$, we have $2b_0<2d/(d+1)$. Taking $p$th roots gives the strict comparison.
:::

For $p>2$ and $d\ge1$, use the same $m$ and define

$$
\begin{aligned}
A&=1-1/m,\qquad \delta=1/(md),\\
b&=(p-1)(1-2^{p/(p-1)-2})/m,\\
Q(y)&=\frac{A-\delta y^2}{2(1+b-by)}.
\end{aligned}
$$

If $2\delta\le b(A-\delta)$, take $y_*=1$. Otherwise use the formula below. Put $R=Q(y_*)$.

$$
y_*=\frac{bA}{\delta(1+b)+\sqrt{\delta^2(1+b)^2-b^2 A\delta}}.
$$

Let $d\ge1$ and $p>2$. Suppose $S\subset\ell_p^d$ is nonempty and finite and $D\in\mathbb R$ satisfies $\|x-y\|_p\le D$ for all $x,y\in S$. There exists $c\in\operatorname{conv}S$ such that $\|y-c\|_p^p\le RD^p$ for all $y\in S$. Moreover, $R<A/2$, and if $D>0$ then $RD^p<(A/2)D^p$.

Pad the small cloud to $m$ indices and choose probability weights. Let $\tau$ be the least weight and set $y=1-m\tau$.

Here is the dual estimate for the pair cost. Put $q=p/(p-1)$ and $k=1-2^{q-2}$. For real $u_i$, the weighted sum of $|u_i-u_j|^q$ is at most the weighted sum of $|u_i+u_j|^q$, both with weights $w_iw_j$. Indeed, $|s|^q$ is a positive constant times

$$
\int_0^\infty (1-\cos(ts))\,t^{-1-q}\,dt.
$$

The integral converges by the quadratic bound at zero and boundedness at infinity, and scaling from $|s|=1$ gives the formula, including $s=0$. In the difference of the two weighted sums the cosine subtraction gives the nonnegative integrand $2(\sum_i w_i\sin(tu_i))^2t^{-1-q}$.

For $x\ge z\ge0$, the function $(x+z)^q+(x-z)^q-2x^q$ decreases weakly with $x$, since $x^{q-1}$ is concave. Its value at $x=z$ is $(2^q-2)z^q$. Applying this to the two magnitudes gives

$$
|u_i+u_j|^q+|u_i-u_j|^q
\le 2(|u_i|^q+|u_j|^q)-(4-2^q)\min(|u_i|,|u_j|)^q.
$$

Average and use the cosine inequality. Keeping the diagonal terms in the subtracted sum bounds that sum below by $\sum_i w_i^2|u_i|^q\ge\tau\sum_i w_i|u_i|^q$. Thus the weighted difference cost is at most $2(1-k\tau)\sum_i w_i|u_i|^q$.

For centered scalar displacements $z_i$, take $u_i=\operatorname{sgn}(z_i)|z_i|^{p-1}$. Writing $H_0=\sum_i w_i|z_i|^p$ and $P_0=\sum_{i,j}w_iw_j|z_i-z_j|^p$, the weighted sum of $(z_i-z_j)(u_i-u_j)$ equals $2H_0$. Hölder's inequality bounds this by $P_0^{1/p}(2(1-k\tau)H_0)^{1/q}$. For $H_0>0$, rearrangement and the tangent inequality for the convex function $(1-t)^{-(p-1)}$ give

$$
P_0\ge 2H_0(1-k\tau)^{-(p-1)}\ge 2H_0(1+(p-1)k\tau).
$$

If $H_0=0$, the last bound holds by nonnegativity. Summing over the coordinates gives the factor $2(1+b-by)$ for the cloud.

Fixing a least weight and applying Cauchy–Schwarz to the other weights gives $\sum_i w_i^2\ge1/m+\delta y^2$. The diagonal terms vanish, so the pair cost is at most $(A-\delta y^2)D^p$ and the barycenter cost is at most $Q(y)D^p$.

The sign of the derivative of $Q$ is the sign of $bA-2\delta(1+b)y+b\delta y^2$. This polynomial is strictly decreasing on $[0,1]$ and positive at $0$. If its value at $1$ is nonnegative, the maximum is at $1$. Otherwise the smaller quadratic root is the unique maximizer, and rationalizing its numerator gives the displayed $y_*$. Since $b,\delta>0$ and $A\ge\delta$, for $y<1$ the denominator exceeds $2$ and the numerator is strictly below $A$ at $y=1$. Hence $R<A/2$. Convex separation and Helly reduction give the center. Multiplication by $D^p$ preserves strictness if $D>0$. If $D=0$, the cloud is a singleton and both scaled bounds are $0$.

## E.8.1.15.3 Projection Constants and Sign Averages

Let $X,Y$ be real normed spaces. Given a linear isometric embedding $e:X\to Y$, a projection onto $e(X)$ is a bounded linear operator $P:Y\to Y$ with $P(e(x))=e(x)$ and $P(y)\in e(X)$. The relative projection constant $\lambda(e)$ is the infimum of these operator norms. The absolute projection constant $\lambda(X)$ is the relative constant of the canonical embedding $J_X:X\to\ell_\infty(B_{X^*})$. Here $B_{X^*}$ is the closed unit ball of the continuous dual, $(J_X x)(f)=f(x)$, and $\ell_\infty(I)$ is the space of bounded real functions on $I$ with the supremum norm. Hahn–Banach ensures that $J_X$ is an isometry.

Let $X,Y$ be real normed spaces, let $I$ be any index set, and let $e:X\to Y$ and $i:X\to\ell_\infty(I)$ be linear isometric embeddings. If $P:\ell_\infty(I)\to\ell_\infty(I)$ is a projection onto $i(X)$, then there exists a projection $Q:Y\to Y$ onto $e(X)$ with $\|Q\|\le\|P\|$.

Extend each coordinate of $i\circ e^{-1}$ from $e(X)$ by Hahn–Banach. Each extended functional has norm at most $1$, so together they give a contraction $S:Y\to\ell_\infty(I)$ with $S\circ e=i$. Put $T=i^{-1}\circ P$. Then $T\circ i=\operatorname{id}_X$ and $\|T\|=\|P\|$. The operator $Q=e\circ T\circ S$ takes values in $e(X)$ and fixes that subspace. Submultiplicativity gives the norm bound. The coordinate extension also applies to an empty index set.

Let $X$ be a finite-dimensional real normed space, let $Y$ be a real normed space, and let $e:X\to Y$ be a linear isometric embedding. Then $\lambda(e)\le\lambda(X)$.

A finite-dimensional subspace admits a bounded projection. Extend the coordinate functionals of a basis to the ambient space and combine them with the basis vectors. Thus both sets of projection norms are nonempty and bounded below by $0$. Transfer each projection onto $J_X(X)$ to $e(X)$ to bound $\lambda(e)$ by its norm, then take the infimum.

Let $\Sigma_d=\{-1,1\}^d$ and let $\mathbb E$ denote the uniform average over it. For $x\in\mathbb R^d$, write $Z_x(\varepsilon)=\sum_i\varepsilon_i x_i$ and $M_d(x)=\mathbb E|Z_x|$, and write $\mathbf{1}$ for the all-ones vector. The sign embedding $i_d:\ell_1^d\to\ell_\infty(\Sigma_d)$ is given by $(i_dx)(\varepsilon)=Z_x(\varepsilon)$. Choosing $\varepsilon_i$ to match the sign of $x_i$ attains the $\ell_1$ norm.

For every natural number $d$, $\lambda(i_d)=\lambda(\ell_1^d)$.

Transfer projections in both directions between $J_{\ell_1^d}$ and $i_d$ to get both inequalities between their infima. The finite product with the supremum norm is linearly isometric to the bounded functions on the same index set, and conjugating a projection by that isometry preserves its norm. This also covers the zero space at $d=0$.

A trace bound turns sign averages into lower bounds for projection constants. For $d>0$ and $p\ge1$, suppose $L>0$ satisfies $L\|x\|_p\le d^{1/p}M_d(x)$ for every $x$. Put $X=\ell_p^d$ and use the sign functionals of norm at most $1$ $\xi_\varepsilon=d^{1/p-1}Z_{(\cdot)}(\varepsilon)$. The sum of their absolute evaluations is at least $c\|x\|_p$, where $c=2^d L/d$. For $f\in B_{X^*}$, this makes $cf$ a contraction on the image of the sign evaluation map in $\ell_1(\Sigma_d)$. Hahn–Banach extension gives coefficients $a_\varepsilon(f)$ with $|a_\varepsilon(f)|\le1$ and $cf(x)=\sum_\varepsilon a_\varepsilon(f)\xi_\varepsilon(x)$.

If $P$ projects onto the canonical copy, let $T=J_X^{-1}P$. Applying $T$ to the function identity just obtained gives $c\operatorname{id}_X=\sum_\varepsilon T(a_\varepsilon)\xi_\varepsilon$, a sum of rank-one operators. Taking traces gives $cd\le2^d\|T\|=2^d\|P\|$, hence $L\le\lambda(X)$.

For every natural number $d>0$, the sign mean gives the exact constant

$$
\lambda(\ell_1^d)=d\,2^{1-d}\binom{d-1}{\lfloor(d-1)/2\rfloor}.
$$

Put $A_d=M_d(\mathbf{1})$. Sign changes preserve the sign average, so first take $|x_i|$. Average over all coordinate permutations and use convexity of $M_d$ to get $M_d(x)\ge(A_d/d)\|x\|_1$. The trace estimate gives the lower bound $A_d$.

For the upper bound, define the $i$th coordinate of $Tf$ to be $\mathbb E[\varepsilon_i f(\varepsilon)]$. The signs have identity covariance, so $Ti_d=\operatorname{id}$. Maximizing the sign evaluations of $Tf$ gives $\|Tf\|_1\le A_d\|f\|_\infty$. Thus $i_dT$ is a projection of norm at most $A_d$. Since the sign embedding computes the absolute constant, it equals $A_d$. Grouping by the number $k$ of positive signs gives $A_d=2^{-d}\sum_{k=0}^d\binom{d}{k}|2k-d|$. Symmetry about $d/2$ and the identity $(d-2k)\binom{d}{k}=d(\binom{d-1}{k}-\binom{d-1}{k-1})$ reduce the sum to a telescoping sum over one half.

## E.8.1.15.4 From the Fourth Moment to the Strict Gap {#sec-appe-lp-hull-fourth-moment}

Let $d>0$ be a natural number and let $x\in\mathbb R^d$. Then

$$
\frac{\sqrt{\sum_i x_i^2}}{\sqrt{3-2/d}}\le M_d(x).
$$

Put $S_2=\sum_i x_i^2$. Terms with any odd power of a sign vanish upon averaging, so $\mathbb E Z_x^2=S_2$ and $\mathbb E Z_x^4=3S_2^2-2\sum_i x_i^4\le (3-2/d)S_2^2$. The last inequality uses $\sum_i x_i^4\ge S_2^2/d$. Two applications of Cauchy–Schwarz give $S_2^2\le M_d(x)\mathbb E|Z_x|^3$ and $(\mathbb E|Z_x|^3)^2\le S_2\mathbb E Z_x^4$. If $S_2>0$, combine the inequalities and cancel positive factors. If $S_2=0$, both sides vanish.

Let $d\ge23$ and $1\le p\le2$. Then $C_{d,p}<\lambda(\ell_p^d)$.

Put $a=2d/(d+1)$ and $K=3-2/d$. The $\ell_1$ lower bound for sign averages gives $A_d\|x\|_1\le dM_d(x)$, and the fourth-moment estimate gives $(d/K)\|x\|_2^2\le dM_d(x)^2$. Raise these inequalities to the powers $2-p$ and $p-1$, respectively, and multiply. Using Hölder's inequality in the form $\|x\|_p^p\le\|x\|_1^{2-p}\|x\|_2^{2(p-1)}$ gives $L\|x\|_p\le d^{1/p}M_d(x)$, where $L=(A_d^{2-p}(d/K)^{p-1})^{1/p}$. At each endpoint use the corresponding original inequality. The trace estimate gives $\lambda(\ell_p^d)\ge L$.

For $23\le d\le24$, we have $2a\le96/25<A_{23}\le A_d$. For $d\ge25$, we have $2a<4\le A_{25}\le A_d$. The numerical comparisons follow from the binomial formula. Monotonicity of $A_d$ follows because adding an independent sign cannot decrease the absolute mean. Also $K<3$ and $d+1\ge24$ give $4a<d/K$. Both endpoint comparisons are strict, and the nonnegative interpolation exponents $2-p$ and $p-1$ sum to $1$. Hence $L^p>(2a)^{2-p}(4a)^{p-1}=2^p a$, so $L>C_{d,p}$.

::: {.remark #rem-appe-euclidean-endpoint-projection-gap title="A Low-Dimensional Projection Gap from the Euclidean Endpoint"}
Take unit triangle defect in $\ell_2^5$. The hull bound $C_{5,2}=2\sqrt{5/3}$ exceeds the absolute projection constant $15/8$. Can five-dimensional geometry give a reconstruction bound below $15/8$ on every chordal graph? Write $H_d=\lambda(\ell_2^d)$. Rutovitz's formula for real Euclidean space is $H_d=d\,\Gamma(d/2)/(\sqrt\pi\,\Gamma((d+1)/2))$ (literature result, not formalized in this book). [Rutovitz, 1965](https://doi.org/10.1112/jlms/s1-40.1.241) · [Defant et al., Eq. (5)](https://arxiv.org/abs/2405.12123)

**Hand derivation.** Insert vertices in reverse perfect elimination order as in [@thm-appe-chordal-exact-hilbert-jung]. At a new vertex $v$, each earlier neighbor $i$ gives a candidate potential $u(i)+g(i,v)$. If the old edge residuals have norm at most $r$, the candidates have diameter at most $r+1$. Indeed, each pair of earlier neighbors is adjacent, so their candidate difference is the sum, up to signs, of an old edge residual and a triangle defect. If there are no earlier neighbors, choose any potential. The candidate set can be arbitrarily large, but every finite cloud in $\mathbb R^d$ of diameter $L$ fits in a ball of radius at most $j_d L$, where $j_d=\sqrt{d/(2d+2)}$. The center $c$ of the smallest enclosing ball belongs to the convex hull of its contact points, since otherwise moving toward that hull would decrease the radius. By Carathéodory's theorem, at most $d+1$ contact points $x_i$ have $c$ as a convex combination with weights $w_i$. The squared radius then equals $\tfrac12\sum_{i,k}w_iw_k\|x_i-x_k\|_2^2\le\tfrac12(1-\sum_iw_i^2)L^2\le j_d^2L^2$. Choose the center as the new potential. The bound $R_d=j_d/(1-j_d)=1/(\sqrt{2+2/d}-1)$ satisfies $j_d(R_d+1)=R_d$, so induction covers every edge. In dimension five, $R_5<15/8$.

For $1\le p\le2$ put $D=d^{1/p-1/2}$. Since $\|x\|_2\le\|x\|_p\le D\|x\|_2$, the Euclidean triangle defects are also at most $1$ and the potential just constructed has $\ell_p^d$ residuals at most $DR_d$. In the other direction, $\lambda(\ell_p^d)\ge H_d/D$. Let $J_2,J_p$ be the embeddings in the respective canonical $\ell_\infty$ spaces. Extend the maps $J_2x\mapsto J_px$ and $J_px\mapsto J_2x$ coordinatewise by Hahn–Banach to operators $A,B$ of norms at most $D,1$, respectively. Given any projection $P$ onto $J_p(\ell_p^d)$, the operator $BPA$ maps into $J_2(\ell_2^d)$ and fixes that subspace. Thus $H_d\le D\|P\|$, and taking the infimum gives the claimed estimate.

Put $T_d=H_d/R_d$. For $d>1$ with $T_d>1$, these two bounds give a strict gap precisely when

$$
d^{2/p-1}<T_d
\quad\Longleftrightarrow\quad
p>p_d=\frac{2\log d}{\log(dT_d)}.
$$

For $5\le d\le22$ the common interval is exactly $(p_5,2]$, with $p_5\approx1.964236$, so it includes all of $[1.97,2]$. A few endpoint comparisons suffice to locate the threshold. The formula gives $41/40<T_5=(15/8)(\sqrt{12/5}-1)<103/100$. For $d=6$, $7\le d\le9$, and $10\le d\le22$, respectively, lower bounds for $T_d$ are $H_6/R_6$, $H_7/R_9$, and $H_{10}/(1+\sqrt2)$, all greater than $16/15$. Here $R_d$ increases to $1+\sqrt2$, and $H_{d+2}/H_d=(d+2)/(d+1)$. Substitute $H_6=32/(5\pi)$, $H_7=35/16$, $H_8=256/(35\pi)$, $H_{10}=512/(63\pi)$, and $H_{11}=693/256$. Now $(103/100)^{50}<5$ and $(16/15)^{50}>22$, so the minimum of $\log T_d/\log d$ occurs at $d=5$. Also $(41/40)^{197}>5^3$, giving $p_5<1.97$. Direct substitution yields $H_d\le R_d$ for $1\le d\le4$, where this comparison leaves the Euclidean endpoint undecided. In dimensions $d\ge23$, [@thm-appe-lp-hull-chordal-projection-gap] covers the whole range $1\le p\le2$.
:::

::: {.remark #rem-appe-lp-radius-projection-gap title="A Projection Gap from the Radius of $\ell_p^d$ Itself"}
Enclosing the cloud in a ball of $\ell_p^d$ itself avoids the loss from comparison with the Euclidean norm. Let $5\le d\le22$. With $P_d$ from the table, the gap holds for every $P_d\le p\le2$.

| $d$ | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P_d$ | 1.948 | 1.892 | 1.833 | 1.797 | 1.750 | 1.726 | 1.688 | 1.670 | 1.638 |

| $d$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P_d$ | 1.624 | 1.597 | 1.586 | 1.513 | 1.425 | 1.253 | 1.223 | 1.090 | 1.085 |

**Upper bound (`manual derivation`).** Let $X$ be a finite-dimensional real normed space and let $0\le J<1$ be such that every finite cloud in $X$ of diameter at most $L$ lies in some ball of radius $JL$. Insert vertices in reverse perfect elimination order. If old edge residuals are at most $R$, the candidates have diameter at most $R+1$, and the new residuals can be made at most $J(R+1)$. Hence $R=J/(1-J)$ works on the whole chordal graph. No inner product is used. In $\ell_p^d$, the proof of [@thm-appe-lp-hull-chordal-cap] gives $J=J_{d,p}=(2^{1-p}d/(d+1))^{1/p}$. The reconstruction coefficient may therefore be taken as $\min\{4J_{d,p},\,J_{d,p}/(1-J_{d,p})\}$, where the first entry is $C_{d,p}$ and the second is used only when $J_{d,p}<1$. The second is smaller when $J_{d,p}<3/4$. If a Hadamard matrix of order $d+1$ exists, this $J_{d,p}$ is the exact Jung constant. Normalize one column to all ones and delete it. Any two of the resulting rows differ in exactly $(d+1)/2$ coordinates, and each coordinate has equally many signs of either kind, so convexity of $|t|^p$ makes the origin an optimal center. For general results on these constants see [Ivanov and Pichugov, 1990](https://doi.org/10.1007/BF01139599).

**Lower bound (`manual derivation`).** Put $\theta=2/p-1$, $1/q=1-1/p=(1-\theta)/2$, $A_d=\lambda(\ell_1^d)$ and $H_d=\lambda(\ell_2^d)$. The trace estimate above extends to every finitely supported random functional $\xi$: normalize each value and absorb its norm into the probability weight. If $\mathbb E\|\xi\|_q\le1$ and $d\,\mathbb E|\langle\xi,x\rangle|\ge L\|x\|_p$ for all $x$, then $\lambda(\ell_p^d)\ge L$. Divide the unit sphere into finitely many pieces of diameter at most $\eta$ and replace $\Theta$ by one point from each piece. Since $q\ge2\ge p$, this changes $\mathbb E\|\Theta\|_q$ and, uniformly for $\|x\|_p\le1$, $\mathbb E|\langle\Theta,x\rangle|$ by at most $\eta$. Letting $\eta\to0$ extends the estimate to $\Theta$ uniform on the Euclidean sphere, for which $d\,\mathbb E|\langle\Theta,x\rangle|=H_d\|x\|_2$. Let $4/3\le p\le2$. Since $2\le q\le4$, $\|\Theta\|_q^q\le(\sum_i\Theta_i^4)^{(q-2)/2}$ and $\mathbb E\sum_i\Theta_i^4=3/(d+2)$, Jensen's inequality gives $\mathbb E\|\Theta\|_q\le N=(3/(d+2))^{\theta/2}$. Take $\xi=\Theta/N$ with probability $1-\theta$ and $\xi=d^{-1/q}\varepsilon$ with probability $\theta$, where $\varepsilon$ is a uniform sign vector. The weighted arithmetic–geometric mean inequality, $dM_d(x)\ge A_d\|x\|_1$, and $\|x\|_p\le\|x\|_1^\theta\|x\|_2^{1-\theta}$ yield

$$
\lambda(\ell_p^d)\ge H_d^{1-\theta}A_d^{\theta}\left(\frac{d+2}{3d}\right)^{\theta(1-\theta)/2}
\qquad(4/3\le p\le2).
$$

Using sign vectors alone together with Szarek's inequality $M_d(x)\ge\|x\|_2/\sqrt2$ (literature result, not formalized in this book) gives

$$
\lambda(\ell_p^d)\ge A_d^{\theta}(d/2)^{(1-\theta)/2}
\qquad(1\le p\le2).
$$

[Szarek, 1976](https://doi.org/10.4064/sm-58-2-197-208)

**Comparison (`manual derivation`).** Let $17\le d\le22$. The logarithms of the second lower bound and of $C_{d,p}$ are affine in $\theta$. Their difference at $\theta=0$ is $\tfrac12\log\frac{d+1}{16}>0$, so the gap holds for each $\theta$ below.

$$
0\le\theta<\theta_d=\frac{\log\frac{d+1}{16}}{\log\frac{d^2}{(d+1)A_d^2}}.
$$

Substituting $p=2/(1+\theta)$ gives the entries for $d\ge17$, rounded up to three decimals. Let $5\le d\le16$. The logarithm $\ell(\theta)$ of the first lower bound is convex in $\theta$. Here $\log J_{d,p}$ is affine in $\theta$, and $\log\frac{J}{1-J}$ is a convex function of $\log J$. Put $\vartheta=2/P_d-1$. On $[0,\vartheta]$, $\ell$ is at least its tangent at $\vartheta$, and the logarithm of the residual bound is at most the chord between the endpoints. Two strict inequalities therefore suffice. One is $\ell(\vartheta)>\log\frac{J}{1-J}$ with $J=J_{d,P_d}$. The other is $\log H_d-\frac{\vartheta^2}2\log\frac{3d}{d+2}>\log R_d$.

**Check of the whole interval (`NUM`).** Three independently written programs, two using outward-rounded interval arithmetic and one using fixed-point integers with directed rounding, verified the strict comparison on the whole closed interval $[P_d,2]$ for every $d$ in the table. At $p=P_d-0.001$ these upper and lower bounds no longer give a gap, so for this method the table is sharp to three decimals.

At $p=1$ this radius method cannot give a gap for any $5\le d\le22$, even with the exact Jung constant $J(\ell_1^d)$. Padding Hadamard clouds by zeros shows that $J(\ell_1^d)$ is at least $3/4$, $7/8$ and $15/16$ for $d\ge3$, $d\ge7$ and $d\ge15$, respectively, so both candidate bounds $4J$ and $J/(1-J)$ are at least $3$, $7/2$ and $15/4$. On $5\le d\le6$, $7\le d\le14$ and $15\le d\le22$, however, $A_d$ is at most $A_6=15/8$, $A_{14}<3$ and $A_{22}<3.701$. This does not show that the gap fails there.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.remark #rem-appe-l1-low-dimensional-no-gap title="No Gap at the $\ell_1$ Endpoint in Dimensions One to Four"}
For a finite-dimensional real normed space $X$, let $c(X)$ be the infimum of the reconstruction coefficients valid for all finite chordal graphs and all admissible $X$-valued gains. The gap question asks whether $c(X)<\lambda(X)$.

**Upper bound and four low-dimensional values (`manual derivation`).** Always $c(X)\le\lambda(X)$. Pair the gain with each $f\in B_{X^*}$. By [@thm-appe-chordal-exact-group-walk-factors], on a chordal graph the gain sum around a simple cycle of length $\ell$ has absolute value at most $\ell-2$, so there are scalar potentials with every scalar residual at most $1$, and these potentials are uniformly bounded over $B_{X^*}$. Regard them as a potential in $\ell_\infty(B_{X^*})$ and apply a projection $P$ onto $J_X(X)$. The gain is unchanged and the residuals are at most $\|P\|$.

For $1\le d\le4$ we have $c(\ell_1^d)=\lambda(\ell_1^d)$, with values $1,1,3/2,3/2$, so the gap fails at $p=1$. The formula for $A_d$ gives the right-hand values. The reverse inequality uses [@thm-appe-chordal-exact-doubled-radius]. For $d=1,2$, take two points with first coordinates $0$ and $1$ and all other coordinates zero. After doubling their distance is $2$, so any center is at distance at least $1$ from one of them. For $d=3,4$, take the four points whose first three coordinates are $\frac14(1,1,1)$, $\frac14(1,-1,-1)$, $\frac14(-1,1,-1)$ and $\frac14(-1,-1,1)$, with fourth coordinate zero when $d=4$. Their pairwise distances are $1$. After doubling, each of the three coordinates has two values of either sign, so the mean distance from any center to the four points is at least $3/2$. Hence $c(\ell_1^d)$ is at least $1$ and $3/2$, respectively. For $d=1$, $\ell_p^1=\mathbb R$ and there is no gap for any $p$.

On each fixed finite chordal graph the scalar residual bound improves to $1-2/|V|$ for $|V|\ge3$, so the coefficient is still strictly below $\lambda(X)$. The absence of a gap means that no single smaller constant works for all chordal graphs.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.remark #rem-appe-euclidean-gap-all-dimensions title="The Euclidean Endpoint Has a Gap from Dimension Two On"}
Keep the notation $c(X)$ of the preceding remark. For every $d\ge2$, $c(\ell_2^d)<\lambda(\ell_2^d)=H_d$. This settles $d=2,3,4$, where $H_d$ equals $4/\pi$, $3/2$ and $16/(3\pi)$. The proof is by compactness and gives no size for the gap. By the norm comparison with $D=d^{1/p-1/2}$, the gap persists while $D^2<H_d/c(\ell_2^d)$. Thus for every $d\ge2$ there is $\eta_d>0$ such that the gap holds for $2-\eta_d<p\le2$.

All six steps below are a `manual derivation`.

**Step one, intersecting balls.** Let $x_i\in\mathbb R^d$ be finitely many points and $\rho_i>0$ with $\|x_i-x_j\|_2\le\rho_i+\rho_j$. Then some $c$ satisfies $\|x_i-c\|_2\le E\rho_i$, where $E=\sqrt{2d/(d+1)}$. Choose $c$ to minimize $R=\max_i\|x_i-c\|_2/\rho_i$, and assume $R\ge1$. By optimality and Carathéodory's theorem there are at most $d+1$ points attaining the maximum and weights $\gamma_i>0$ with $\sum_i\gamma_i=1$ such that $y_i=(x_i-c)/\rho_i$ satisfy $\sum_i\gamma_iy_i=0$. Expanding the distance condition gives $\langle y_i,y_j\rangle\ge\frac{R^2-1}2(\rho_i/\rho_j+\rho_j/\rho_i)-1\ge R^2-2$. Hence $0=\|\sum_i\gamma_iy_i\|_2^2\ge R^2-2+2\sum_i\gamma_i^2\ge R^2-2+2/(d+1)$, that is, $R\le E$. Moreover $E<H_d$, because $\sqrt{4/3}<4/\pi$, and for $d\ge3$ we have $E<\sqrt2<3/2\le H_d$.

**Step two, a dual flow.** Write $\lambda=H_d$ and let $\Theta$ be uniform on the unit sphere. Then $x=d\,\mathbb E\,\Theta\langle\Theta,x\rangle$, and $d\,\mathbb E|\langle s,\Theta\rangle|=\lambda$ for every unit vector $s$. Suppose $c(\ell_2^d)=\lambda$. For every $\delta>0$ there are a chordal graph and an admissible gain with optimal residual $c_0\ge\lambda-\delta$. By linear duality there are antisymmetric $\varphi_{xy}\in\mathbb R^d$, supported on edges and of zero divergence at every vertex, with $\sum\|\varphi_e\|_2=1$ and $\sum\langle\varphi_e,g_e\rangle=c_0$, both sums over undirected edges. Replacing $g$ by the optimal residual, we may assume $\|g_e\|_2\le\lambda$ without changing the triangle defects. For each $\theta$, let the scalar potential $u_\theta(y)$ be the maximum of $\sum(\langle\theta,g\rangle-1)$ over walks ending at $y$. The cycle estimate of the preceding remark shows that simple paths suffice, so $u_\theta$ is continuous in $\theta$ and the residual $r_\theta(x,y)=\langle\theta,g(x,y)\rangle+u_\theta(x)-u_\theta(y)$ lies in $[-1,1]$. Zero divergence gives $c_0=\sum_e d\,\mathbb E\langle\varphi_e,\Theta\rangle r_\Theta(e)$. From now on consider only edges with $\varphi_e\ne0$. With $s_e=\varphi_e/\|\varphi_e\|_2$ and $\Delta_e=d\,\mathbb E|\langle s_e,\Theta\rangle|(1-\operatorname{sgn}\langle s_e,\Theta\rangle\,r_\Theta(e))\ge0$, we obtain $\sum_e\|\varphi_e\|_2\Delta_e\le\delta$.

**Step three, directions within one fan agree.** Let $y,w,w'$ form a triangle with $\varphi$ nonzero on $yw$ and $yw'$, let $s,s'$ be the directions of the edges from $y$ to $w,w'$, and put $C=g(y,w)+g(w,w')-g(y,w')$. Where $\langle s,\theta\rangle>0>\langle s',\theta\rangle$, we have $\langle\theta,C\rangle\ge r_\theta(y,w)-r_\theta(y,w')-1$. Therefore

$$
\Delta_{yw}+\Delta_{yw'}\ge d\,\mathbb E\min\{\langle s,\Theta\rangle^+,\langle -s',\Theta\rangle^+\}(1-\langle\Theta,C\rangle).
$$

The right side is continuous in $(s,s',C)$. It is positive when $s\ne s'$. Indeed, $\langle s,\theta\rangle>0>\langle s',\theta\rangle$ defines a nonempty open set on the sphere, containing the direction of $s-s'$, while $\|C\|_2\le1$ implies that $1-\langle\theta,C\rangle$ vanishes at no more than one point, a null set when $d\ge2$. By compactness, for each $\omega\in(0,1]$ there is $\varrho(\omega)>0$ such that the left side is at least $\varrho(\omega)$ whenever $\|s-s'\|_2\ge\omega$. Take a perfect elimination order and direct every edge from its earlier to its later endpoint. The later neighbors of each vertex $y$ form a clique, so the outgoing directions with $\Delta_e<\varrho/2$ differ pairwise by less than $\omega$, and all other edges have total mass at most $2\delta/\varrho$. For each $y$ choose one such outgoing direction as $s_y$, or any unit vector if there is none. Let $F_y$ be the sum of $\varphi$ over outgoing edges. By zero divergence it is also the sum over incoming edges. Thus $\sum_y\sum\|\varphi_e\|_2(1-\langle s_e,s_y\rangle)$ has the same value for outgoing and for incoming edges, namely $1-\sum_y\langle F_y,s_y\rangle$, which is at most $\omega^2/2+4\delta/\varrho$. Take $\delta\le\varrho\omega^2/8$. By $1-\langle s,s'\rangle=\|s-s'\|_2^2/2$ and the Cauchy–Schwarz inequality, $\sum_y\sum\|\varphi_e\|_2\|s_e-s_y\|_2$ over outgoing and incoming edges together is at most $3\omega$.

**Step four, finitely many labels.** Choose $\varepsilon>0$ with $(1+\varepsilon)E<\lambda$, and a simplicial polytope $Q$ with the origin in its interior such that the unit ball $B$ satisfies $B\subset Q\subset(1+\varepsilon)B$. Let $\mathcal N$ be its vertex set. Every $\varphi$ is uniquely $\sum_{s\in\mathcal N}a_s(\varphi)s$ with $a_s\ge0$ in the cone over its facet. The map $a$ is positively homogeneous and Lipschitz, and $\sum_sa_s(\varphi)\le\|\varphi\|_2$. For each $y$, sum $a(\varphi_e)$ over incoming and outgoing edges to get $\nu_y^{\mathrm{in}}$ and $\nu_y^{\mathrm{out}}$. Both have weighted label sum $F_y$. Let $m_y^{\mathrm{in}},m_y^{\mathrm{out}}$ be the sums of $\|\varphi_e\|_2$ over incoming and outgoing edges. Compare each $a(\varphi_e)$ with $\|\varphi_e\|_2a(s_y)$. Since the two sums of $\varphi$ agree, $\lvert m_y^{\mathrm{in}}-m_y^{\mathrm{out}}\rvert\le\sum\|\varphi_e\|_2\|s_e-s_y\|_2$, summed over the incoming and outgoing edges of $y$. The previous step then gives $\sum_y\|\nu_y^{\mathrm{in}}-\nu_y^{\mathrm{out}}\|_1\le K\omega$, with $K$ depending only on $Q$. There are finitely many minimal zero-sum subsets of $\mathcal N$, each with unique normalized positive coefficients. Let $\alpha>0$ be the least of all these coefficients.

**Step five, paths in groups.** Process the vertices in elimination order. For each connected component of the processed vertices, its later neighbors are exactly those of its last processed vertex $y$. They form a clique, and $\varphi$ sums to zero across this cut. View label mass as particles moving along the edges, and partition the particles at one cut into groups whose labels and weights form a minimal zero-sum subset. When $y$ is processed, the common part of the incoming and outgoing labels moves on, and the differences disappear or are created. If particles of one group split among different outgoing edges, split the group proportionally, which leaves the total weight unchanged. A group containing a particle that disappears is dissolved. The remaining particles and the created ones have label sum zero and can be regrouped. Each unit of mass that disappears dissolves groups of total weight at most $1/\alpha$, so the total weight $B$ of all groups ever created is at most $2K\omega/\alpha$. When $y$ is processed, assign position $y$ to the particles that have arrived at $y$ or are created there, and assign to every other particle the later endpoint of its edge. For one component these positions lie in the clique formed by $y$ and its later neighbors. The positions of the particles of one group are therefore pairwise equal or adjacent when it is formed and again when it is dissolved. The last vertex of a connected component of the graph has no outgoing edges, and all remaining groups are dissolved there.

**Step six, contradiction.** Let one group have labels $s$ with weights $\alpha_s$, where $\sum_s\alpha_s=1$ and $\sum_s\alpha_ss=0$. Let the particle with label $s$ take $n_s$ steps with displacement $x_s=\sum g$. By [@thm-appe-chordal-exact-group-walk-factors], on a chordal graph the gain sum around a closed walk of length $\ell$ has norm at most $\ell$. Joining the endpoints of two paths by edges gives $\|x_s-x_t\|_2\le n_s+n_t+2(1+\lambda)$. Apply step one with radii $n_s+1+\lambda$ to get a center $c$. The pairing contributed by this group is

$$
\sum_s\alpha_s\langle s,x_s\rangle=\sum_s\alpha_s\langle s,x_s-c\rangle\le(1+\varepsilon)E\sum_s\alpha_s(n_s+1+\lambda).
$$

Sum over all groups. The weighted numbers of steps add up to the total label mass, which is at most $1$. Hence $\lambda-\delta\le c_0\le(1+\varepsilon)E(1+(1+\lambda)B)$. Fix $\varepsilon$ and $Q$, then let $\omega\to0$ with $\delta$ small enough. The right side tends to $(1+\varepsilon)E<\lambda$, a contradiction.

Step three uses the absence of flat pieces in the Euclidean sphere. In $\ell_1^d$ a single triangle defect can accommodate sign directions that differ in two coordinates, so this step fails and the argument does not apply at $p=1$.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.problem #prob-appe-lp-hull-lower-dimensional-projection-gap title="The Projection Gap in Lower Dimensions"}
Let $P_d$ be as in the table of [@rem-appe-lp-radius-projection-gap]. For $5\le d\le22$ and $1\le p<P_d$, is the optimal reconstruction coefficient of $\ell_p^d$ strictly below $\lambda(\ell_p^d)$? For $d=2,3,4$ the gap holds near $p=2$ and fails at $p=1$. At which exponents $1<p<2$ does it hold?
:::
