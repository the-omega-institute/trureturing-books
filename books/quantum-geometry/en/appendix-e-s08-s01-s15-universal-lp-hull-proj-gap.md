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

At $p=1$ this radius method cannot give a gap for any $5\le d\le22$, even with the exact Jung constant $J(\ell_1^d)$; see [@rem-appe-lp-radius-insertion-projection-gap], which also bounds the optimal reconstruction coefficient of $\ell_1^d$ from both sides. This does not show that the gap fails there.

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

::: {.remark #rem-appe-lp-radius-insertion-projection-gap title="Insertion Directly in $\ell_p^d$: the Obstruction at $p=1$ and Two-Sided Bounds for the $\ell_1^d$ Reconstruction Constant"}
[@rem-appe-euclidean-endpoint-projection-gap] inserts vertices in the Euclidean norm and then returns to the $\ell_p$ norm, which costs the factor $d^{1/p-1/2}$ on the reconstruction side; [@rem-appe-lp-radius-projection-gap] runs the same insertion argument directly in $\ell_p^d$ and obtains the thresholds $P_d$ from stronger lower bounds on the projection constant. This remark first records the same comparison under two lower bounds that are convenient piece by piece, for the next remark to build on; it then gives the obstruction to the radius method at $p=1$ and two-sided bounds for the optimal reconstruction coefficient of $\ell_1^d$.

**Hand derivation.** Let $d\ge1$ and $1\le p\le2$, and put $\rho_{d,p}=\bigl(2^{1-p}d/(d+1)\bigr)^{1/p}$, the quantity $J_{d,p}$ of [@rem-appe-lp-radius-projection-gap], which is less than $1$. The upper-bound argument there gives a potential whose residual on every directed edge is at most

$$
Q_{d,p}=\frac{\rho_{d,p}}{1-\rho_{d,p}}.
$$

Since $C_{d,p}=4\rho_{d,p}$, we have $Q_{d,p}<C_{d,p}$ whenever $\rho_{d,p}<3/4$.

On the projection-constant side there are two lower bounds. One is $\lambda(\ell_p^d)\ge H_d\,d^{1/2-1/p}$ from [@rem-appe-euclidean-endpoint-projection-gap], which relies on the literature formula quoted there. The other is the interpolation of [Section E.8.1.15.4](#sec-appe-lp-hull-fourth-moment), which gives $\lambda(\ell_p^d)\ge L_{d,p}=(A_d^{2-p}(d/K)^{p-1})^{1/p}$ for every $d>0$, with $K=3-2/d$. Because $\log\rho_{d,p}=\tfrac1p\log\tfrac{2d}{d+1}-\log2$, the quantity $Q_{d,p}$ is strictly decreasing in $p$, while $H_d\,d^{1/2-1/p}$ is increasing in $p$. Hence $Q_{d,p_0}<H_d\,d^{1/2-1/p_0}$ at a single $p_0$ gives $Q_{d,p}<\lambda(\ell_p^d)$ on all of $[p_0,2]$. Moreover $\log L_{d,p}$ is an affine function of $1/p$ and so is monotone in $p$, which lets the stretch that needs $L_{d,p}$ be split into small intervals and compared at their endpoints.

Interval arithmetic at $200$ bits of precision confirms that, for every $d$ in the tables below and every $p\in[p_d',2]$, we have $Q_{d,p}<\max(H_d\,d^{1/2-1/p},L_{d,p})\le\lambda(\ell_p^d)$. Every $p_d'$ is at least the $P_d$ of [@rem-appe-lp-radius-projection-gap], so these two lower bounds do not improve the thresholds there; their use comes in the next remark.

| $d$ | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|
| $p_d'$ | 1.963 | 1.919 | 1.883 | 1.854 | 1.829 | 1.808 | 1.790 | 1.774 | 1.759 |

| $d$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
|---|---|---|---|---|---|---|---|---|---|
| $p_d'$ | 1.746 | 1.734 | 1.724 | 1.714 | 1.704 | 1.691 | 1.669 | 1.634 | 1.617 |

For $5\le d\le18$ it suffices to compare $Q_{d,p}$ with $H_d\,d^{1/2-1/p}$ at the single point $p_d'$. For $19\le d\le22$ the bound $L_{d,p}$ is used from $p_d'$ up to a point below $1.70$, and $H_d\,d^{1/2-1/p}$ after that. Once $0.001$ is subtracted from any $p_d'$, the quantity $Q_{d,p}$ is no longer below either of the two lower bounds, so moving further to the left needs a different estimate.

**Hand derivation.** Hull transfer and vertex-by-vertex insertion both use a single piece of information: a cloud of diameter $\delta$ is covered by a ball of radius $\rho\delta$. At $p=1$ this information is not enough, however far the constant $\rho$ is improved. Take a Hadamard matrix of order $N$, normalize its first column to all ones and delete it. The $N$ rows lie in $\mathbb R^{N-1}$, and after padding with zeros in every $\ell_p^d$ with $d\ge N-1$. Any two rows differ in exactly $N/2$ coordinates, so the $p$-th power of every pairwise distance equals $\tfrac N2\,2^p$. Each column has as many plus signs as minus signs, and $|1-c|^p+|1+c|^p\ge2$, so for an arbitrary point the $p$-th powers of its distances to the $N$ rows average at least $N-1$. A ball covering this cloud therefore has a radius-to-diameter ratio of at least

$$
\rho_N=\Bigl(2^{1-p}\,\frac{N-1}{N}\Bigr)^{1/p}.
$$

Consequently the bound from hull transfer is at least $4\rho_N$, and the bound from insertion is at least $\rho_N/(1-\rho_N)$. At $p=1$ take $N=4,8,16$ and use that $A_d$ is nondecreasing in $d$:

| $d$ | $N$ | $4\rho_N$ | $\rho_N/(1-\rho_N)$ | Upper bound for $\lambda(\ell_1^d)=A_d$ |
|---|---|---|---|---|
| $5,6$ | $4$ | $3$ | $3$ | $A_6=15/8$ |
| $7$ to $14$ | $8$ | $7/2$ | $7$ | $A_{14}=3003/1024$ |
| $15$ to $22$ | $16$ | $15/4$ | $15$ | $A_{22}=969969/262144$ |

In every row both methods give a bound larger than $\lambda(\ell_1^d)$. By $\lambda(\ell_p^d)\le d^{1-1/p}A_d$ and continuity, the same holds on a short stretch to the right of $p=1$. The remaining parameters therefore need a reconstruction estimate that does more than choose a center for a single cloud.

**Hand derivation.** At $p=1$ the gap itself may be absent, because the reconstruction constant can be bounded directly from both sides. Let $\kappa_d$ be the infimum of the numbers $C$ with the following property: on every finite chordal graph, every admissible gain with values in $\ell_1^d$ has a potential whose residual on every directed edge is at most $C$. It is the $c(\ell_1^d)$ of [@rem-appe-l1-low-dimensional-no-gap].

First the upper bound. Through the sign embedding $i_d$, an admissible $\ell_1^d$-valued gain becomes an $\ell_\infty(\Sigma_d)$-valued gain, and each of its coordinates is a real-valued gain with triangle defect at most $1$. The insertion argument of [@rem-appe-euclidean-endpoint-projection-gap] gives $R_1=1$ in dimension one, so each coordinate has a potential with residual at most $1$; together they form $u_\infty:V\to\ell_\infty(\Sigma_d)$. Take $u=T\circ u_\infty$, where $T$ is the averaging operator of E.8.1.15.3 with $Ti_d=\operatorname{id}$ and $\|Tf\|_1\le A_d\|f\|_\infty$. Then $R_u(x,y)=T\bigl(i_dg(x,y)+u_\infty(x)-u_\infty(y)\bigr)$ has norm at most $A_d$, that is, $\kappa_d\le A_d=\lambda(\ell_1^d)$.

Now the lower bound. Let $E$ be a real normed space and $k\ge2$. Take $c_0,\dots,c_{k-1}\in E$ with $\sum_ac_a=0$ and pairwise distances at most $1$, and take $\varphi_0,\dots,\varphi_{k-1}\in E^*$ with $\|\varphi_a\|\le1$ and $\sum_a\varphi_a=0$; indices are read modulo $k$. On $P_n^k$ choose the gain as in the proof of [@thm-appe-chordal-banach-limit-two]: for $i<j$, put $g(i,j)=2c_j$ when $j-i=k$ and $g(i,j)=-\sum_{i<a<j}c_a$ when $j-i<k$. The defect computation there uses only $\sum_ac_a=0$, so the defect of an increasing triangle is still $c_j$ or $c_j-c_\ell$; by $\|c_j\|\le\tfrac1k\sum_b\|c_j-c_b\|$ both have norm at most $1$. For an arbitrary potential let $M$ be the largest norm of an edge residual. When $k\le v<n$, the residual of the long edge minus the sum of the residuals of the $k$ adjacent edges equals $2c_v$. Apply $\varphi_v$ and sum over $v$: on complete windows $\sum\varphi=0$, each end leaves $k-1$ truncated windows, and a window containing $m$ functionals has norm at most $\min(m,k-m)$. When $k$ divides $n$ this gives

$$
2\,\frac{n-k}{k}\sum_{a}\varphi_a(c_a)\le\Bigl(n-k+\frac{k^2}{2}\Bigr)M .
$$

Now take the rows $h_a$ of the Hadamard matrix of order $N$ above and put $k=N$, $c_a=h_a/N$ and $\varphi_a=h_a$. All pairwise $\ell_1$ distances equal $1$, every column sums to zero, $\varphi_a$ has $\ell_\infty$ norm $1$, and $\varphi_a(c_a)=(N-1)/N$. Letting $n\to\infty$ gives $\kappa_d\ge2(N-1)/N$ for $d\ge N-1$. For $N=12$ and $N=20$ use the Paley matrix: $q=N-1$ is a prime congruent to $3$ modulo $4$, $\chi$ is the Legendre symbol modulo $q$, the first row consists of ones, the remaining entries of the first column are $-1$, and the remaining $q\times q$ block has diagonal entries $1$ and $(i,j)$ entry $\chi(j-i)$; for $q=11,19$ the pairwise orthogonality of the rows can be checked directly. For $N=4$ and $n=104$ the same construction gives the lower bound $75/53$, which is verified in Lean; see [@thm-appe-chordal-exact-l1-path104].

| $d$ | $N$ | Lower bound for $\kappa_d$ | Upper bound $A_d$ for $\kappa_d$ |
|---|---|---|---|
| $3,4$ | $4$ | $3/2$ | $A_3=A_4=3/2$ |
| $5,6$ | $4$ | $3/2$ | $A_5=A_6=15/8$ |
| $7$ to $10$ | $8$ | $7/4$ | $A_7=35/16$ to $A_{10}=315/128$ |
| $11$ to $14$ | $12$ | $11/6$ | $A_{11}=693/256$ to $A_{14}=3003/1024$ |
| $15$ to $18$ | $16$ | $15/8$ | $A_{15}=6435/2048$ to $A_{18}=109395/32768$ |
| $19$ to $22$ | $20$ | $19/10$ | $A_{19}=230945/65536$ to $A_{22}=969969/262144$ |

Hence $\kappa_3=\kappa_4=3/2=\lambda(\ell_1^d)$: in these two dimensions there is no strict gap at $p=1$. [@rem-appe-l1-low-dimensional-no-gap] reaches the same conclusion through the doubled-radius theorem and also covers $d=1,2$. For $5\le d\le22$, $\kappa_d$ lies in the interval of the table; for $d=5,6$ the end of this remark raises the lower bound to $35/23$ and $23/15$. A gap at $p=1$ exists exactly when $\kappa_d<A_d$; this holds for $d=5$ by [@rem-appe-l1-five-dimensional-gap] and for every odd $d\ge7$ by [@rem-appe-l1-odd-dimensional-gap].

The lower bounds this path construction can give stop at twice the Jung constant. Write $J(E)$ for the supremum of the radii needed by clouds of diameter at most $1$ in $E$. On one side, for every $c\in E$ the identity $\sum_a\varphi_a=0$ gives $\sum_a\varphi_a(c_a)=\sum_a\varphi_a(c_a-c)\le k\max_a\|c_a-c\|$. The infimum of the right-hand side over $c\in E$ is $k$ times the radius of the cloud $\{c_a\}$, so $\tfrac2k\sum_a\varphi_a(c_a)\le2J(E)$. On the other side, take any finite cloud in $\ell_1^d$ of diameter at most $1$ and radius $R>0$. The contact certificate of [E.8.1.19.1](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap) gives affinely independent signs $s_i$, contact sites $y_i$ and positive weights $\alpha_i$ with $\sum_i\alpha_i=1$, $\sum_i\alpha_is_i=0$ and $s_i\cdot y_i=R$. The weights are the unique solution of a linear system with rational coefficients, hence rational. Let $k$ be their common denominator, repeat label $i$ exactly $k\alpha_i$ times, and for each copy put $\varphi_a=s_i$ and $c_a=y_i-\sum_j\alpha_jy_j$. Both sets of conditions hold, and $\tfrac1k\sum_a\varphi_a(c_a)=\sum_i\alpha_is_i\cdot y_i=R$. Therefore

$$
\kappa_d\ge2J(\ell_1^d),
$$

and no choice of $c_a$ and $\varphi_a$ lets the path construction give more.

How far the table is from this limit depends on $J(\ell_1^d)$. The general bound $J(\ell_1^d)\le d/(d+1)$ of E.8.1.19.1 shows that the rows with $d=N-1$, that is, $d=3,7,11,15,19$, have reached it. For $d=8,9$ one has $J(\ell_1^d)=7/8$ by [@thm-appe-l1-jung-bounded-eight] and [@thm-appe-l1-jung-bounded-nine], so the limit is still $7/4$. For $d=4,5,6$ one has $J(\ell_1^d)=3/4$ and the limit is $3/2$; the argument follows.

Let $d\le6$ and suppose a finite cloud of diameter at most $1$ has radius $R>3/4$. By E.8.1.19.1 every weight is at most $1-R<1/4$ and both shores of every coordinate have weight $1/2$, so each shore contains at least three labels and $n\ge6$; also $n\le d+1$. For $d=4$ this is already a contradiction. For $d=5$ one gets $n=6$, and every coordinate splits the labels three against three. For $d=6$ either the same holds, or $n=7$ and every coordinate splits the labels three against four. For any such sign pattern, if vectors $w_{ab}\in\mathbb R^d$ satisfy $w_{ab}=-w_{ba}$ and $\sum_bw_{ab}=\alpha_as_a$, then

$$
R=\sum_a\alpha_as_a\cdot y_a=\sum_{a<b}w_{ab}\cdot(y_a-y_b)\le\sum_{a<b}\|w_{ab}\|_\infty ,
$$

because $\|y_a-y_b\|_1\le1$. Up to permutations of the labels, the sign patterns whose weights are unique and all below $1/4$ form $2$ classes for $d=5$, and for $d=6$ they form $5$ classes with six labels and $9$ classes with seven labels. Every class has a family of rational vectors for which the right-hand side equals $13/18$ when $d=5$, equals $13/18$ or $3/4$ for the six-label patterns with $d=6$, and is at most $31/42$ for the seven-label patterns. This contradicts $R>3/4$, while the zero-padded Hadamard cloud of order four has radius $3/4$. The finite intersection property of closed balls and compactness extend the conclusion to bounded clouds. The [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/quantum-geometry/replay/l1-jung-five-six-certificate.py) enumerates these sign patterns and checks every family of vectors in rational arithmetic; run it from the root of the experiments repository:

    python3 experiments/quantum-geometry/replay/l1-jung-five-six-certificate.py

For $d=10$ one has $J(\ell_1^{10})=7/8$ (a computer-assisted proof, see [E.8.1.19.5](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#e81195-the-open-problem-in-dimension-ten)), so the limit is again $7/4$. Hadamard matrices of orders $12,16,20$ exist, so by [E.8.1.19.6](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-twelve-thirteen) the constant $J(\ell_1^d)$ is $11/12$ for $d=12,13$, $15/16$ for $d=16,17$ and $19/20$ for $d=20,21$, and the limits are $11/6$, $15/8$ and $19/10$ respectively. Thus for $3\le d\le13$, $15\le d\le17$ and $19\le d\le21$ the lower bound in the table is all that the path construction can give. Raising the lower bound for $\kappa_d$ above $3/2$ at $d=5,6$ requires a different chordal graph or gain.

**Hand derivation.** Letting several strands advance at different speeds achieves this. Take points $x_0,\dots,x_{m-1}\in\ell_1^d$, positive integers $r_a$ and vectors $F_a\in\mathbb R^d$ with $\|x_a-x_b\|_1\le r_a+r_b$ and $\sum_aF_a=0$, and put $u_{ab}=(x_b-x_a)/(r_a+r_b)$, so that $\|u_{ab}\|_1\le1$. The chordal graph is built in three stages. First take $m$ pairwise adjacent start vertices; the $a$-th of them is the first end of strand $a$. Then repeat $T$ periods, each consisting of the same sequence of steps, in which strand $a$ takes exactly $r_a$ steps; a step of strand $a$ adds a new vertex $w$, joins it to all $m$ current ends, and lets $w$ replace the former end of that strand. Finally add a vertex $z$ joined to the $m$ ends. The $m$ current ends are pairwise adjacent at every moment, so the earlier neighbors of each vertex form a clique and the order in which the vertices are added is a perfect elimination order.

The gain is chosen as follows. Between start vertices take antisymmetric initial values $C^0_{ab}$. At a step of strand $a$, the gain from the former end to $w$ is $0$, and the gain from $w$ to the end of strand $b$ is the gain from the former end to it plus $u_{ab}$. Write $t_a$ for the last end of strand $a$ and put $g(t_a,z)=-Tx_a$. Every step of strand $a$ or of strand $b$ increases the gain between the ends of these two strands by $u_{ab}$, which adds up to $x_b-x_a$ per period. Hence there are only three kinds of triangle defects: a triangle through a new vertex and the former end of its strand has defect $\pm u_{ab}$; a triangle through $z$ has defect $\pm C^0_{ab}$; every other triangle has as defect a cyclic sum of the gains between three strand ends. The increment $x_b-x_a$ of a period has cyclic sum zero, so the cyclic sums repeat from period to period. It therefore suffices to check that $\|C^0_{ab}\|_1\le1$ and that the cyclic sums have norm at most $1$ for the initial values and after every step of the first period.

The lower bound comes from a closed flow. Give every directed edge $e=(x\to y)$ a vector $\varphi_e\in\mathbb R^d$ such that at every vertex the incoming and outgoing vectors have the same sum. For every potential $u$ one has $\sum_e\langle\varphi_e,u(x)-u(y)\rangle=0$, hence

$$
\sum_e\langle\varphi_e,g(x,y)\rangle=\sum_e\langle\varphi_e,R_u(x,y)\rangle\le\Bigl(\sum_e\|\varphi_e\|_\infty\Bigr)\max_e\|R_u(x,y)\|_1 .
$$

Write $N$ for the left side and $M$ for the sum in parentheses; then $\kappa_d\ge N/M$. Now put $F_a$ on the edge from the start vertex $0$ to each other start vertex $a$, on every edge of strand $a$, and on the edge from $t_a$ to $z$; since $\sum_aF_a=0$, this flow is closed. Gains vanish along the strands, so

$$
\begin{aligned}
N&=-T\sum_a\langle F_a,x_a\rangle+\sum_{a\ge1}\langle F_a,C^0_{0a}\rangle,\\
M&=T\sum_ar_a\|F_a\|_\infty+\sum_{a\ge1}\|F_a\|_\infty+\sum_a\|F_a\|_\infty .
\end{aligned}
$$

For $d=5$ take six strands, $C^0=0$, and thirteen steps per period in the order $1,0,2,3,4,5,1,0,2,3,4,5,1$, with the following data.

| $a$ | $x_a$ | $r_a$ | $F_a$ |
|---|---|---|---|
| $0$ | $(0,0,0,0,0)$ | $2$ | $2(1,-1,1,-1,1)$ |
| $1$ | $(2,-1,1,0,1)$ | $3$ | $3(-1,1,-1,-1,-1)$ |
| $2$ | $(0,-1,1,-2,0)$ | $2$ | $(1,1,-1,1,1)$ |
| $3$ | $(0,0,1,-2,1)$ | $2$ | $(1,-1,-1,1,-1)$ |
| $4$ | $(0,-1,0,-2,1)$ | $2$ | $(1,1,1,1,-1)$ |
| $5$ | $(2,0,0,-2,0)$ | $2$ | $2(-1,-1,1,1,1)$ |

The intersection condition and $\sum_aF_a=0$ can be checked directly, $-\sum_a\langle F_a,x_a\rangle=35$ and $\sum_ar_a\|F_a\|_\infty=23$. The cyclic sums of the first period have norm at most $1$, so the gain is admissible, with $N=35T$ and $M=23T+18$, that is, $\kappa_5\ge35T/(23T+18)$. At $T=55$ the graph has $722$ vertices and the ratio is $1925/1283>3/2$; letting $T\to\infty$ gives

$$
\kappa_5\ge\frac{35}{23}.
$$

For $d=6$ take seven strands with $r=(3,4,5,4,4,4,3)$, twenty-seven steps per period and initial values $C^0$ whose entries are integer multiples of $1/24$; then $N=115T+1$ and $M=75T+35$. At $T=22$ the ratio is $2531/1685>3/2$, and letting $T\to\infty$ gives $\kappa_6\ge23/15$. The points, flows, order and initial values of this case are written out in the replay program. The [proof](https://github.com/the-omega-institute/trureturing-experiments/blob/33cfb81fc8cb23c3e4560a0fbeeb2789fc537398/experiments/quantum-geometry/replay/chordal-strand-lower-bound.md) gives the computation for each kind of triangle; the [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/33cfb81fc8cb23c3e4560a0fbeeb2789fc537398/experiments/quantum-geometry/replay/chordal-strand-lower-bound-certificate.py) builds each graph with rational numbers, enumerates every triangle from the adjacency alone and checks the flow. Run it from the root of the experiments repository:

    python3 experiments/quantum-geometry/replay/chordal-strand-lower-bound-certificate.py

With equal radii and equal speeds the construction reduces to the path powers above. The constant $\kappa_5$ is strictly below $15/8$ by [@rem-appe-l1-five-dimensional-gap]. The upper bound for $\kappa_6$ is still $15/8$, and whether $\kappa_6<15/8$ is undetermined; strands of different speeds cannot give a lower bound above $23/15$ for $d=6$, see [@rem-appe-l1-six-dimensional-strands].

**Hand derivation.** For $d=5$ this upper bound is not attained on any single finite chordal graph: for every finite chordal graph $G$ there is a $C_G<15/8$ such that every admissible gain on $G$ with values in $\ell_1^5$ has a potential whose residual on every directed edge is at most $C_G$. This step treats one fixed graph; a bound that is uniform over all graphs is given in [@rem-appe-l1-five-dimensional-gap].

Fix $G$, and for an admissible gain $g$ write $\kappa(g)=\min_u\max\|R_u(x,y)\|_1$, the maximum over the directed edges. Replacing $g$ by its residual under an optimal potential changes neither $\kappa$ nor the triangle defects, and makes every edge norm at most $15/8$. Such gains form a closed bounded set and $\kappa$ is continuous, so some admissible gain $g^*$ maximizes $\kappa$, and it suffices to prove $\kappa(g^*)<15/8$. The number $\kappa(g^*)$ is the distance from $g^*$ to the subspace of differences of potentials, in the norm that takes the largest $\ell_1$ norm over the edges. By the finite-dimensional Hahn–Banach theorem there are vectors $\varphi(x,y)\in\mathbb R^5$ with $\varphi(y,x)=-\varphi(x,y)$, with $\sum_y\varphi(x,y)=0$ at every vertex $x$, with $\sum\|\varphi(x,y)\|_\infty=1$, and with $\sum\langle\varphi(x,y),g^*(x,y)\rangle=\kappa(g^*)$; both sums take each edge in one direction. By the condition at the vertices, the last sum does not change when $g^*$ is replaced by the residual $R_u$ of any potential. Take $u=T\circ u_\infty$ from the upper bound, and let $r_\varepsilon(x,y)$ be the value of $i_5g^*(x,y)+u_\infty(x)-u_\infty(y)$ at $\varepsilon$, which lies in $[-1,1]$. Then

$$
\langle\varphi(x,y),R_u(x,y)\rangle=\mathbb E\bigl[Z_{\varphi(x,y)}(\varepsilon)\,r_\varepsilon(x,y)\bigr]\le M_5(\varphi(x,y))\le\tfrac{15}{8}\|\varphi(x,y)\|_\infty .
$$

Suppose $\kappa(g^*)=15/8$. Then both inequalities are equalities on every edge with $\varphi(x,y)\ne0$. The function $M_5$ is convex and even in each coordinate, hence nondecreasing in the absolute value of each coordinate, and with four coordinates $\pm1$ and one equal to $t$ it is $(24+6|t|)/16$. So the second equality forces $\varphi(x,y)=m\,s$ with $m>0$ and $s\in\Sigma_5$. Then $Z_s$ takes odd values only, and the first equality forces $r_\varepsilon(x,y)=\operatorname{sgn}Z_s(\varepsilon)$ for every $\varepsilon$.

Take a perfect elimination order, in which the later neighbors of every vertex are pairwise adjacent, and let $v$ be its first vertex that carries a nonzero $\varphi$. The other ends of these edges also carry a nonzero $\varphi$, so they come after $v$; call them $x_1,\dots,x_k$, and note that they are pairwise adjacent. Write $\varphi(x_j,v)=m_js_j$, so that $\sum_jm_js_j=0$. For $j\ne l$ let $D$ be the cyclic sum of $g^*$ around the triangle $(x_j,x_l,v)$, so $\|D\|_1\le1$. The values of $r_\varepsilon$ on the three edges add up to $Z_D(\varepsilon)$, hence

$$
r_\varepsilon(x_j,x_l)=Z_D(\varepsilon)+\operatorname{sgn}Z_{s_j}(\varepsilon)-\operatorname{sgn}Z_{s_l}(\varepsilon)\in[-1,1].
$$

On the $\varepsilon$ with $Z_{s_j}(\varepsilon)>0>Z_{s_l}(\varepsilon)$ this forces $Z_D(\varepsilon)=-1$, so $D\ne0$ and all these $\varepsilon$ agree on every nonzero coordinate of $D$. But if $s_j$ and $s_l$ differ in $h\ge3$ coordinates, these $\varepsilon$ have no coordinate in common. Assume $s_j=\mathbf 1$; the condition says that the sum of the signs on the differing coordinates exceeds the absolute value of the sum on the others. With all differing coordinates equal to $1$ the others are free. After one differing coordinate is changed to $-1$ the sum is $h-2$, and the condition still holds when the others have sum $0$ for $h=3$, or are arbitrary for $h=4$; for $h=5$ there are no others. So $s_j$ and $s_l$ differ in at most two coordinates, $\langle s_j,s_l\rangle\ge1$, and therefore $\|\sum_jm_js_j\|_2^2\ge(\sum_jm_j)^2>0$, a contradiction.

The argument gives no gap that is uniform in the graph and no explicit value of $C_G$. [@rem-appe-l1-five-dimensional-gap] turns the equality conditions used here into quantitative estimates and obtains a uniform gap for chordal graphs of any length; whether there is a uniform gap for $d=6$ is undetermined, see [@rem-appe-l1-six-dimensional-strands]. The [full proof](https://github.com/the-omega-institute/trureturing-experiments/blob/c75b68809e29e598d807f6d54c896f0895689e20/experiments/quantum-geometry/replay/l1-five-bound-not-attained.md) also gives the optimal lower bound $(0,0,0,\tfrac14,\tfrac14,\tfrac58)$ for the combined deficit of two edges of one triangle that enter the same vertex with directions differing in $h$ coordinates; the [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/c75b68809e29e598d807f6d54c896f0895689e20/experiments/quantum-geometry/replay/l1-five-bound-not-attained-check.py) checks all $32\times32$ pairs of sign vectors in rational arithmetic. Run it from the root of the experiments repository:

    python3 experiments/quantum-geometry/replay/l1-five-bound-not-attained-check.py
:::

::: {.remark #rem-appe-lp-sign-average-projection-gap title="The optimal sign-average constant: projection constants and gaps near $p=1$"}
The projection-constant bounds of the previous remark are weak near $p=1$, because $L_{d,p}$ only interpolates between the $\ell_1$ estimate and the fourth-moment estimate. The trace estimate itself admits the optimal constant. Let $\Lambda_{d,p}=A_d$ for even $d$ and $\Lambda_{d,p}=A_{d-1}(d/(d-1))^{1/p}$ for odd $d$. Equality is attained at $\mathbf 1$ in the first case and at $\mathbf 1$ with one coordinate removed in the second.

**Hand derivation.** Write $r(s)=\Gamma(\tfrac{s+1}2)/(\sqrt\pi\,\Gamma(\tfrac s2+1))$ and $g(s)=s\,r(s)$. From $|y|=\tfrac2\pi\int_0^\infty(1-\cos ty)t^{-2}dt$ we get $M_d(x)=\tfrac2\pi\int_0^\infty(1-\prod_i\cos tx_i)t^{-2}dt$. For positive weights $w_i$ summing to $1$ on the support, the weighted arithmetic–geometric mean inequality gives $\prod_i|\cos tx_i|\le\sum_iw_i|\cos tx_i|^{1/w_i}$, hence

$$
M_d(x)\ge\sum_iw_i|x_i|\,g(1/w_i).
$$

Here $g(s)=\tfrac2\pi\int_0^\infty(1-|\cos v|^s)v^{-2}dv$. Folding the integral onto $[0,\pi/2]$ with $\sum_{k\in\mathbb Z}(v+k\pi)^{-2}=\sin^{-2}v$ and integrating by parts gives $g(s)=\tfrac{2s}\pi\int_0^{\pi/2}\cos^sv\,dv$, which is the Gamma form above. For even $d$, $g(d)=A_d$.

Let $\|x\|_p=1$, take $w_i=u_i=|x_i|^p$, and put $\Phi(u)=u^{1+1/p}g(1/u)$, $\mu=\Lambda_{d,p}d^{-1/p}$ and $U=\mu^p$. If some $|x_i|\ge\mu$, conditioning gives $M_d(x)\ge|x_i|\ge\mu$. Otherwise every $u_i<U$. For even $d$, if the tangent $\ell$ of $\Phi$ at $1/d$ satisfies $\ell(0)<0$ and lies below $\Phi$ on $(0,U]$, then $M_d(x)\ge\sum_i\ell(u_i)=d\,\Phi(1/d)=\mu$. For odd $d$, combine this bound with $M_d(x)\ge(A_d/d)\|x\|_1$ using weights $\theta$ and $1-\theta$. Choose $\theta$ so that $H(s)=s^{1-1/p}(\theta r(s)+(1-\theta)A_d/d)$ has zero derivative at $s=d-1$. If $H\ge\mu$ on $[1/U,\infty)$, then each coordinate contributes at least $\mu u_i$. These one-dimensional inequalities are checked at the exponents $p_1(d)$ below with $160$-bit interval arithmetic. $\Phi$ is increasing and $r$ is decreasing, and convexity near the tangency point is estimated piece by piece from the monotonicity of digamma and trigamma differences. Since $\log\|x\|_{1/t}$ is convex in $t$, the logarithm of the target constant is affine in $t$, and at $p=1$ the target inequality is $M_d(x)\ge(A_d/d)\|x\|_1$, the inequality $\Lambda_{d,p}\|x\|_p\le d^{1/p}M_d(x)$ holds for all $1\le p\le p_1(d)$. The trace estimate then gives $\lambda(\ell_p^d)\ge\Lambda_{d,p}$. For even $d$ this reads $\lambda(\ell_p^d)\ge\lambda(\ell_1^d)$.

| $d$ | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|
| $p_1(d)$ | 1.338 | 1.628 | 1.471 | 1.669 | 1.535 | 1.698 | 1.578 | 1.718 | 1.610 |

| $d$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
|---|---|---|---|---|---|---|---|---|---|
| $p_1(d)$ | 1.735 | 1.635 | 1.747 | 1.655 | 1.758 | 1.671 | 1.767 | 1.685 | 1.775 |

$\log C_{d,p}-\log\Lambda_{d,p}$ is affine in $1/p$ with positive slope. Hence $C_{d,p}<\Lambda_{d,p}$ exactly when $p>p^C_d$, where $p^C_d=\log\frac{2d}{d+1}/\log\frac{A_d}2$ for even $d$ and $p^C_d=\log\frac{2(d-1)}{d+1}/\log\frac{A_{d-1}}2$ for odd $d$. For $d=16,18,20,21,22$ we have $p^C_d\approx1.40019$, $1.24731$, $1.13757$, $1.05544$, $1.05441$ and $p_1(d)\ge p'_d$. Together with the previous remark, a reconstruction bound lies strictly below $\lambda(\ell_p^d)$ for every $p^C_d<p\le2$. For $d=15,17,19$, the hull cap is strictly below $\lambda(\ell_p^d)$ on $(p^C_d,p_1(d)]$ with $p^C_d\approx1.46210$, $1.27366$, $1.14720$. For $d=12,13,14$, direct insertion is strictly below $\lambda(\ell_p^d)$ on $[1.6187,1.718]$, $[1.5784,1.610]$ and $[1.5615,1.735]$. Between these intervals and the $[P_d,2]$ of [@rem-appe-lp-radius-projection-gap], a gap remains only for $d=13$, namely $(1.610,1.638)$, and [@rem-appe-lp-certificate-interpolation-gap] fills it. The check passes at the tabulated $p_1(d)$ and fails at $p_1(d)+0.001$: the interval test breaks down for $u$ near $U$ (for $d=5$ near $u\approx1/3$), where $U$ lies between $0.41$ and $0.47$, so one coordinate carries more than two fifths of the $\ell_p$ mass. This is a limit of this separable estimate, not a statement about $\lambda(\ell_p^d)$. The full proof is in the [note](https://github.com/the-omega-institute/trureturing-experiments/blob/5d8c13cdd9a047837a0dc5022912f02a5fde9d2c/experiments/quantum-geometry/lp-sign-projection-gap.md). The [replay script](https://github.com/the-omega-institute/trureturing-experiments/blob/5d8c13cdd9a047837a0dc5022912f02a5fde9d2c/experiments/quantum-geometry/replay/lp-sign-projection-gap-certificate.py) checks each of these intervals. Run it from the root of the experiments repository:

    python3 experiments/quantum-geometry/replay/lp-sign-projection-gap-certificate.py
:::

::: {.remark #rem-appe-lp-certificate-interpolation-gap title="Joining two lower bounds: the hole in dimension thirteen and thresholds in lower dimensions"}
For $d=13$ and $1.610<p<1.638$, the lower bounds verified in [@rem-appe-lp-radius-projection-gap] and [@rem-appe-lp-sign-average-projection-gap] do not reach far enough on their own, but there is no need to push the optimal sign-average constant past $p_1(13)$. The reconstruction bound lies more than two percent below $\Lambda_{13,p}$, so it is enough to start from the optimal estimate at $p_1(13)$ and interpolate towards a weaker estimate at $p=2$. Keep the notation above: $Q_{d,p}=\rho_{d,p}/(1-\rho_{d,p})$ is the direct insertion bound, $\Lambda_{d,p}$ is the optimal sign-average constant, and $p_1(d)$ is in the table of [@rem-appe-lp-sign-average-projection-gap].

**Interpolation (`manual derivation`).** Let $1\le p_0\le p_1(d)$ and $p_0\le p\le2$, and put $a=\frac{1/p_0-1/p}{1/p_0-1/2}\in[0,1]$. Then $\frac1p=\frac{1-a}{p_0}+\frac a2$ and $\|x\|_p\le\|x\|_{p_0}^{1-a}\|x\|_2^a$. [@rem-appe-lp-sign-average-projection-gap] gives $M_d(x)\ge\Lambda_{d,p_0}d^{-1/p_0}\|x\|_{p_0}$. Suppose that some constant $b>0$ also satisfies $M_d(x)\ge b\,\|x\|_2$ for all $x$. Raising the two inequalities to the powers $1-a$ and $a$ and multiplying gives $d^{1/p}M_d(x)\ge\Lambda_{d,p_0}^{1-a}(b\sqrt d)^a\|x\|_p$, and the trace estimate yields

$$
\lambda(\ell_p^d)\ge\Lambda_{d,p_0}^{1-a}\,(b\sqrt d)^{a}
\qquad(p_0\le p\le2).
$$

The fourth-moment estimate of [Section E.8.1.15.4](#sec-appe-lp-hull-fourth-moment) allows $b=(3-2/d)^{-1/2}$, and Szarek's inequality allows $b=1/\sqrt2$ (literature result, not formalized in this book; cited in [@rem-appe-lp-radius-projection-gap]). For $p_0>1$ the estimate at $p_0$ comes from the interval-arithmetic check at $p_1(d)$ in the sign-average remark, and the conclusions below for $10\le d\le14$ all rest on it.

**Endpoints suffice (`manual derivation`).** Put $t=1/p$. The logarithm of the right side above is affine in $t$. So is $\log\rho_{d,p}=t\log\frac{2d}{d+1}-\log2$, and $y\mapsto y-\log(1-e^y)$ is convex for $y<0$, so $\log Q_{d,p}$ is a convex function of $t$. Hence, if $Q_{d,p}$ is strictly below the right side at both ends of a parameter interval, it is strictly below it on the whole interval.

**Dimension thirteen (`manual derivation`).** Take $p_0=1.610$. At this end $a=0$, $Q_{13,p_0}<2.766$ and $\Lambda_{13,p_0}>2.844$. With $b=(3-2/13)^{-1/2}$, the right side at $p=1.638$ exceeds $2.77$, while $Q_{13,p}<2.70$. So the gap holds for $1.610\le p\le1.638$, without using Szarek's inequality. Together with $[1.5784,1.610]$ from [@rem-appe-lp-sign-average-projection-gap] and $[1.638,2]$ from [@rem-appe-lp-radius-projection-gap], the gap holds for all $1.5784\le p\le2$ when $d=13$.

**Dimensions ten, twelve and fourteen (`manual derivation`).** Take $p_0=p_1(d)$ and $b=1/\sqrt2$. At $p=2$ the right side is $\sqrt{d/2}\ge\sqrt5$, and $Q_{d,2}=R_d$ is smaller, since $R_{10}<2.07$, $R_{12}<2.12$ and $R_{14}<2.16$. For $p\le p_1(d)$ and even $d$, $\Lambda_{d,p}=A_d$ does not depend on $p$, while $Q_{d,p}$ is strictly decreasing in $p$. Solving $Q_{d,p}=A_d$ gives

$$
p^Q_d=\frac{\log\frac{2d}{d+1}}{\log\frac{2A_d}{1+A_d}},
\qquad p^Q_{10}\approx1.69768,\quad p^Q_{12}\approx1.61868,\quad p^Q_{14}\approx1.56141 .
$$

Each lies below the corresponding $p_1(d)$, where $p_1(10)=1.698$. So for $d=10,12,14$ the gap holds for all $p^Q_d<p\le2$. For $d=12,14$ this recovers the range already known; for $d=10$ it moves $P_{10}=1.726$ down to $p^Q_{10}$ (excluded).

**Dimensions five to nine and eleven.** Here we also mix in the uniform distribution $\Theta$ on the sphere and use its exact moment (`manual derivation`). Let $1<p\le2$ and $1/q=1-1/p$. By Jensen's inequality,

$$
\mathbb E\|\Theta\|_q\le N_{d,q}=\bigl(d\,\mathbb E|\Theta_1|^q\bigr)^{1/q}
=\left(\frac{d\,\Gamma(\frac d2)\,\Gamma(\frac{q+1}2)}{\sqrt\pi\,\Gamma(\frac{d+q}2)}\right)^{1/q}.
$$

Take $\xi=\Theta/N_{d,q}$ with probability $a$ and $\xi=d^{-1/q}\varepsilon$ with probability $1-a$, so that $\mathbb E\|\xi\|_q\le1$. Use $d\,\mathbb E|\langle\Theta,x\rangle|=H_d\|x\|_2$ for the spherical part and the estimate at $p_0$ for the sign part. The weighted arithmetic–geometric mean inequality then gives

$$
\lambda(\ell_p^d)\ge\left(\frac{H_d}{N_{d,q}}\right)^{a}\bigl(\Lambda_{d,p_0}\,d^{1/p-1/p_0}\bigr)^{1-a}
\qquad(p_0\le p\le2,\ p>1).
$$

For $p_0=1$ we have $a=1-\theta$, and this is the first lower bound of [@rem-appe-lp-radius-projection-gap] with the $N$ there replaced by $N_{d,q}$; on the range $4/3\le p\le2$ required there, $N_{d,q}\le N$. Take $p_0=p_1(11)=1.578$ for $d=11$ and $p_0=1$ in the other dimensions. The right side is then strictly above $Q_{d,p}$ on the whole interval $[P'_d,2]$:

| $d$ | 5 | 6 | 7 | 8 | 9 | 11 |
|---|---|---|---|---|---|---|
| $P'_d$ | 1.943 | 1.883 | 1.819 | 1.783 | 1.734 | 1.653 |

This table is a computer-assisted proof: two programs that share no code each checked the whole closed interval, one with outward-rounded interval arithmetic and Stirling's series with a remainder bound, the other with directed-rounding fixed-point integers and finite products, supplemented in even dimensions by elementary two-sided bounds for a quotient of Gamma functions. They also checked the comparisons above for $d=10,12,13,14$, but they do not recheck $p_1(d)$. In these four dimensions, with $p_0=p_1(d)$, the lower bound with the spherical part is likewise strictly above $Q_{d,p}$ on all of $[p_1(d),2]$, so the ranges above do not depend on Szarek's inequality. At $P'_d-0.001$, with the same choice of $p_0$, the right side is already below $Q_{d,p}$. This only shows where these estimates stop, not that the gap fails there.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.remark #rem-appe-l1-five-dimensional-gap title="The $\ell_1$ Endpoint Has a Gap in Dimension Five"}
Keep $\kappa_5$ from [@rem-appe-lp-radius-insertion-projection-gap] and write $\lambda=\lambda(\ell_1^5)=15/8$. The strict inequality obtained there graph by graph can be replaced by a bound that is uniform over all chordal graphs:

$$
\frac{35}{23}\le\kappa_5\le\frac{15}8-10^{-16}.
$$

So the gap at $p=1$ fails in dimensions one to four and holds in dimension five. Since $\|x\|_p\le\|x\|_1\le5^{1-1/p}\|x\|_p$, we have $c(\ell_p^5)\le5^{1-1/p}\kappa_5$ and $\lambda(\ell_p^5)\ge5^{1/p-1}\lambda$, so the gap also holds on a short segment to the right of $p=1$. The upper bound is a computer-assisted proof. Steps two, five and six use finite tables, verified in exact rational or integer arithmetic by two independently written programs; the other steps are a `manual derivation`.

**Step one, edges that are almost tight.** Suppose that an admissible gain $g$ on some finite chordal graph has optimal residual $c_0\ge\lambda-\delta$ with $\delta=10^{-16}$. Replace $g$ by its optimal residual, so that every edge has norm at most $c_0$. As in [@rem-appe-lp-radius-insertion-projection-gap], take the dual flow $\varphi$ and the scalar residuals $r_\varepsilon$, chosen with $r_{-\varepsilon}=-r_\varepsilon$. Then $\sum_e\|\varphi_e\|_\infty=1$, inflow equals outflow at every vertex, and

$$
c_0=\sum_e\mathbb E\bigl[Z_{\varphi_e}(\varepsilon)\,r_\varepsilon(e)\bigr].
$$

Call $m_e=\|\varphi_e\|_\infty$ the mass of the edge $e$, consider only edges with $m_e>0$, and write $\hat\varphi_e=\varphi_e/m_e$. The deficit $\Delta_e=\lambda-\mathbb E[Z_{\hat\varphi_e}r_\varepsilon(e)]$ is nonnegative and $\sum_em_e\Delta_e\le\delta$. If $\Delta_e\le1/1000$, then $M_5(\hat\varphi)\le(24+6\min_i|\hat\varphi_i|)/16$ shows that every coordinate of $\hat\varphi_e$ differs from that of some sign vector $s\in\Sigma_5$ by at most $\tfrac83\Delta_e$. Pairing the terms at $\varepsilon$ and $-\varepsilon$ gives $|r_\varepsilon(e)-\operatorname{sgn}Z_s(\varepsilon)|\le17\Delta_e$. Put $\eta=5\cdot10^{-8}$. Call an edge good if $\Delta_e\le\eta/17$, and call $s$ its label. The bad edges have total mass $\beta\le17\delta/\eta$. Take a perfect elimination order and direct every edge from its earlier to its later endpoint. The later neighbors of every vertex are pairwise adjacent.

**Step two, a finite check.** Good edges almost fix the geometry around them. Adding along triangles, the value of $r_\varepsilon$ between any two points of a clique is an integer combination of functions $\operatorname{sgn}Z_s(\varepsilon)$ plus a linear form $\langle\varepsilon,k\rangle$ in an unknown vector $k$. The only constraints are $|r_\varepsilon|\le1$ and that every triangle defect has $\ell_1$ norm at most $1$. Once the labels are given, the existence of a local configuration is therefore a finite linear feasibility problem. All edges below are assumed good, and an outgoing edge leads from a vertex to one of its later neighbors.

- (a) The labels of the outgoing edges of one vertex differ pairwise in at most two coordinates.
- (b) Let two outgoing edges of $y$ lead to $w,w'$ with labels $s,s'$ that differ in exactly one coordinate, and let $w$ be eliminated before $w'$. Then every outgoing label at $w$ is $s'$ or $-s$.
- (c) Let $c$ be a sign vector and let $c^i$ be $c$ with its $i$-th coordinate reversed. Let $y\to w$ be an outgoing edge of $y$ with label $s=c^i$, and suppose that $y$ also has outgoing edges to vertices eliminated after $w$ whose labels run through the other four $c^j$. Call $y\to w$ an edge of the first kind. Then every outgoing label at $w$ is $-s$. If they run through only three of the other four and $c^l$ is missing, call the edge one of the second kind. Then every outgoing label at $w$ is $-s$ or $s$ with its $l$-th coordinate reversed.
- (d) If two edges of the first kind, or one of the first and one of the second kind, enter the same vertex, their labels differ in $0$, $1$ or $4$ coordinates.
- (e) The following three-level branching does not exist. Start from a vertex with two outgoing edges whose labels differ in exactly two coordinates. Then repeatedly take, among the vertices reached and not yet processed, the one $v$ that is eliminated first. Let $s$ be the label of the edge that reached it, and follow from $v$ either one outgoing edge with the same label $s$ or two outgoing edges whose labels differ in exactly two coordinates. Whatever the choices, at most two vertices can be processed, never three.

The vertices reached in (b) to (e) may coincide. They are then treated as adjacent vertices with $r=0$, which leaves the constraints unchanged. Every excluded configuration comes with nonnegative rational multipliers for which the sum of the constraints is contradictory. The two programs use different unknowns and different solution methods. They agree on the $927$ linear problems of (a) to (d), of which $857$ are infeasible. For (e), both enumerate all branchings; some process two vertices and none processes three. With multipliers normalized to sum $1$, every contradiction has size more than $1/1000$. For good edges each constraint is off by at most $10\eta$, so the conclusions remain valid for them.

**Step three, mass does not grow.** For a vertex $v$ let $M_v^{\mathrm{out}},M_v^{\mathrm{in}}$ be the total masses of its outgoing and incoming edges, let $F_v$ be the sum of $\varphi$ over its outgoing edges, which is also the sum over its incoming edges, and put $x=\eta+\beta$. For every $\|f\|_1\le1$, each edge satisfies $\langle\hat\varphi_e,f\rangle\le1$. If all good outgoing labels at $v$ agree in some coordinate, take $f$ to be that coordinate. Then $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}$ is at most $\eta M_v^{\mathrm{out}}$ plus twice the mass of the bad outgoing edges. Otherwise, by (a), five labels $c^1,\dots,c^5$ all occur, and we call $v$ a star. If the lightest of these five labels has mass $\mu_v$, the bound must be increased by $2\mu_v$.

Order the five labels of a star by the elimination position of the last endpoint of each. All edges with the first label are of the first kind, all edges with the second label are of the first or second kind, and each of the two has mass at least $\mu_v$. Let $w$ be the endpoint of such an edge, and let $a_w,b_w$ be the masses of the edges of the first and second kind that enter it. Up to the error $\eta(M_w^{\mathrm{in}}+M_w^{\mathrm{out}})$ plus twice the mass of the bad outgoing edges,

$$
M_w^{\mathrm{in}}-M_w^{\mathrm{out}}\ge2a_w+\tfrac25b_w .
$$

If $w$ has good outgoing edges, then by (a) and (c) they carry a single label $t$, the edges of the first kind have label $-t$, and those of the second kind have label $-t$ or a label at one coordinate from $t$. Take $f=t/5$. If $w$ has no good outgoing edge, then $F_w$ comes from bad edges only, and it suffices to find $f$ that equals $1$ on every label of the first kind and is at least $-3/5$ on every label of the second kind. If there is no label of the first kind, take $f=0$. If there is one such label $s$, (d) allows $f=s/5$. Three distinct sign vectors cannot differ pairwise in $1$ or $4$ coordinates: the sum of the three distances is even, and each coordinate contributes at most $2$, so the sum is at most $10$. Only $1,1,4$ would remain, which violates the triangle inequality. Hence, by (d), there are at most two labels of the first kind. If there are two, every label of the second kind equals one of them, and the average over their common coordinates is a suitable $f$.

Summing over all vertices makes the left sides cancel and gives $\tfrac25\sum_v\mu_v\le2x$. Hence $\sum_v|M_v^{\mathrm{in}}-M_v^{\mathrm{out}}|\le24x$.

**Step four, labels agree.** Let a good edge $e$ with label $s$ enter $v$. If the good outgoing edges of $v$ carry a single label $t\ne s$, or if there are none, say that $e$ fails at level one. If this is the case after the edges failing at level $k$ have been removed from the outgoing edges of $v$, say that $e$ fails at level $k+1$. The levels increase. With $f=t/5$, each unit of incoming mass whose label is not $t$ contributes at least $2/5-\eta$. The total mass $L_k$ of the edges failing at level $k$ therefore satisfies

$$
L_{k+1}\le36.4\,x+5.2\,L_k,\qquad L_0=0,
$$

and $L_4\le6330x$.

After the edges failing at level four are removed, the good outgoing edges of every vertex carry a single label. Otherwise take two of them with different labels. These cannot differ in exactly one coordinate. By (b) and (a), the endpoint eliminated first would then have a single outgoing label different from the label that enters it, or none, and the edge entering it would fail at level one. So they differ in exactly two coordinates. The endpoint of an edge that does not fail at level $k+1$ has, after removal of the edges failing at level $k$, an outgoing edge with the same label or two outgoing edges with different labels, and in the second case the labels again differ in exactly two coordinates. In this way three vertices can be processed, contradicting (e). Let $s_v$ be the remaining label, or any label if none remains. The same $f$ shows that the good incoming edges with a label other than $s_v$ have total mass at most $36.4x+5.2L_4\le33000x$.

**Step five, paths in groups.** For $\varphi\ne0$ and $\tau$ uniform on $[-1,1]$, let the $i$-th coordinate of $s(\tau)$ be $1$ if $\varphi_i>\tau\|\varphi\|_\infty$ and $-1$ otherwise. Put $a_s(\varphi)=\|\varphi\|_\infty\mathbb P(s(\tau)=s)$. Then $\varphi=\sum_sa_s(\varphi)s$ and $\sum_sa_s(\varphi)=\|\varphi\|_\infty$. On a good edge with label $s$, the $\ell_1$ distance from $a(\varphi_e)$ to the point mass $m_e$ at $s$ is at most $2\eta m_e$. Sum $a(\varphi_e)$ over the incoming and over the outgoing edges of each vertex. By the two preceding steps, the $\ell_1$ norms of the differences add up to at most $8\cdot10^4x$ over all vertices.

Now divide the label mass into groups of paths as in step five of [@rem-appe-euclidean-gap-all-dimensions], where the labels of each group form a minimal zero-sum subset of $\Sigma_5$. Such a subset has at most six vectors. When its zero-sum coefficients are written as coprime positive integers, the enumeration by both programs shows that their sum is at most $10$, so every normalized coefficient is at least $1/10$. The total weight of all groups is therefore $B\le8\cdot10^5x$.

**Step six, contradiction.** Let one group have labels $s$ with normalized coefficients $\alpha_s$, let the path with label $s$ take $n_s$ steps with displacement $x_s$, and put $\rho_s=n_s+1+\lambda$. The estimate for closed walks on chordal graphs gives $\|x_s-x_t\|_1\le\rho_s+\rho_t$. For every minimal zero-sum subset there are rational vectors $f_{st}=-f_{ts}$ with $\sum_tf_{st}=\alpha_ss$ and $\sum_t\|f_{st}\|_\infty\le\tfrac{35}{23}\alpha_s$, so

$$
\sum_s\alpha_s\langle s,x_s\rangle=\sum_{\{s,t\}}\langle f_{st},x_s-x_t\rangle\le\frac{35}{23}\sum_s\alpha_s\rho_s .
$$

There are $484$ minimal zero-sum subsets containing $(1,1,1,1,1)$, and sign changes give the others. Each of the two programs enumerates them and verifies every family $f_{st}$ exactly. Sum over all groups. The weighted numbers of steps add up to $1$, hence

$$
\frac{15}8-\delta\le c_0\le\frac{35}{23}\Bigl(1+\frac{23}8B\Bigr)\le\frac{35}{23}+3.5\cdot10^6x .
$$

With $\delta=10^{-16}$ and $\eta=5\cdot10^{-8}$ we have $x\le8.4\cdot10^{-8}$, so the right side is less than $1.82$, a contradiction.

The inequality of step six also shows that the strands of different speeds in [@rem-appe-lp-radius-insertion-projection-gap] can do no better in dimension five. Write each $F_a$ as a combination of sign vectors as in step five, and split the resulting zero-sum mass into minimal zero-sum subsets. This gives

$$
-\sum_a\langle F_a,x_a\rangle\le\frac{35}{23}\sum_ar_a\|F_a\|_\infty .
$$

So for every choice of points, speeds and flow, the limit of the ratio as $T\to\infty$ is at most $35/23$. More generally, let $S$ be the sum over all vertices of the $\ell_1$ norm of the difference between the sums of $a(\varphi_e)$ over incoming and over outgoing edges. The grouping in step five gives $B\le5S$, so for every admissible gain

$$
c_0\le\frac{35}{23}\Bigl(1+\frac{23}8B\Bigr)\le\frac{35}{23}+\frac{175}8S .
$$

To exceed $35/23$ by a fixed amount, the label mass created and destroyed along the way must therefore have a positive lower bound that does not depend on the length of the graph. The constant $10^{-16}$ is explicit but not optimized. The exact value of $\kappa_5$ is still unknown. For the case $d=6$ see [@rem-appe-l1-six-dimensional-strands].

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.remark #rem-appe-l1-six-dimensional-strands title="The $\ell_1$ Endpoint in Dimension Six: Directions of Equality and the Strand Limit $23/15$"}
Keep $\kappa_6$ from [@rem-appe-lp-radius-insertion-projection-gap] and write $\lambda=\lambda(\ell_1^6)=A_6=15/8$. At present $23/15\le\kappa_6\le15/8$ is known, and whether $\kappa_6<15/8$ is undetermined. This remark records the parts of the argument in [@rem-appe-l1-five-dimensional-gap] that carry over to dimension six. Steps one and two give the directions of equality and the condition under which two of them are compatible at one vertex. Step three shows that the limit of the strands of different speeds for $d=6$ is exactly $23/15$, and that

$$
c_0\le\frac{23}{15}+\frac{1587}{40}S .
$$

Here $c_0$ is the optimal residual of any admissible gain with values in $\ell_1^6$ on a finite chordal graph, and $S$ is defined as at the end of [@rem-appe-l1-five-dimensional-gap], with $\Sigma_5$ replaced by $\Sigma_6$. Steps one and two are a manual derivation. Step three is a computer-assisted proof: the finite table it uses was verified in exact rational arithmetic by two programs that share no code, and the rest of its reasoning is a manual derivation.

**Step one, the directions of equality.** For $h\in[-1,1]^6$ arrange the $|h_i|$ in increasing order as $\mu_1\le\dots\le\mu_6$. Then

$$
M_6(h)\le\frac32+\frac38\mu_2 .
$$

The function $M_6$ is convex and even in each coordinate, hence nondecreasing in the absolute value of each coordinate, so $M_6(h)\le M_6(1,1,1,1,\mu_2,\mu_1)$. Put $S_4=\varepsilon_1+\dots+\varepsilon_4$; then $\mathbb E|S_4|=\tfrac32$. When $S_4\ne0$ we have $|S_4|\ge2\ge\mu_1+\mu_2$, and the average over $\varepsilon_5,\varepsilon_6$ is $|S_4|$. When $S_4=0$, which has probability $6/16$, the average is $\max(\mu_1,\mu_2)=\mu_2$. This is the stated bound, and equality holds when four coordinates are $\pm1$. Therefore $M_6(h)=15/8$ exactly when at least five coordinates are $\pm1$, that is, when $h$ lies in the union $\mathcal S$ of the $6\cdot2^5=192$ edges of the cube $[-1,1]^6$. Quantitatively, the $\ell_\infty$ distance from $h$ to $\mathcal S$ is at most $1-\mu_2\le\tfrac83\bigl(\tfrac{15}8-M_6(h)\bigr)$. When $h$ is interior to an edge of the cube, $Z_h$ vanishes nowhere, and its sign is the sign of the part of the sum that comes from the five fixed coordinates. When $h$ is a corner, that is, $h\in\Sigma_6$, $Z_h$ vanishes at $20$ of the $64$ points $\varepsilon$.

**Step two, directions of equality at one vertex.** Let $v,x,x'$ be pairwise adjacent, let $\varphi$ be nonzero on the edges $v\to x$ and $v\to x'$, let the deficits $\lambda-\mathbb E[Z_{\hat\varphi_e}r_\varepsilon(e)]$ of both edges be zero, and let their directions $\hat\varphi_e$ be $h$ and $h'$. By step one, $h,h'\in\mathcal S$, and $r_\varepsilon(v\to x)=\operatorname{sgn}Z_h(\varepsilon)$ wherever $Z_h\ne0$; the same holds for $h'$. Adding along the triangle gives $r_\varepsilon(x\to x')=r_\varepsilon(v\to x')-r_\varepsilon(v\to x)+Z_D(\varepsilon)$ with $\|D\|_1\le1$. Let $P$ be the set of $\varepsilon$ with $Z_h(\varepsilon)>0>Z_{h'}(\varepsilon)$. On $P$ we must have $Z_D(\varepsilon)=1$, so either $P$ is empty or some coordinate is constant on $P$. Call $h$ and $h'$ compatible when this condition holds.

Among the coordinates fixed at $\pm1$ in both $h$ and $h'$, let $q$ be the number where the signs differ. Exchanging $h$ and $h'$ turns $P$ into $-P$, and sign changes only transform $P$. So we may assume that all fixed coordinates of $h$ equal $1$ and that, if exactly one of the two is a corner, it is $h$. Let $b$ be the sum of $\varepsilon$ over these $q$ coordinates and $a$ its sum over the other coordinates fixed in both. If $h'$ is free at $j$ and $h_j=1$, put $u=\varepsilon_j$; if $h$ is free at $i$ and $h'_i=\pm1$, put $w=h'_i\varepsilon_i$. The numbers $t,t'\in(-1,1)$ are the values of the free coordinates of $h,h'$.

| Case | Condition for $P$ | $\langle h,h'\rangle$ | Compatible exactly when |
|---|---|---|---|
| both corners | $a+b>0>a-b$ | $6-2q$ | $q\le3$ |
| same free coordinate | $a+b>0>a-b$ | $5-2q+tt'$ | $q\le2$ |
| only $h$ a corner | $u+a+b>0>a-b$ | $5-2q+t'$ | $q\le2$ |
| free coordinates $i\ne j$ | $u+a+b>0>w+a-b$ | $4-2q\pm t+t'$ | $q\le1$ |

First let $q$ be at most the number in the table. Suppose that $q\ge1$ and that some $\varepsilon\in P$ has $b\le q-2$. In the first case this forces $b=1$ and $a=0$, but $a+b$ is even. In the second case $b\le0$, which contradicts $b>|a|$. In the third case $a<b\le0$ and $a+b$ is odd, so $u+a+b\le2b\le0$. In the fourth case $b=-1$ and $a$ is odd and positive, so $w+a-b>0$. All of these are impossible, so every coordinate with opposite signs equals $1$ on $P$. For $q=0$ the set $P$ is empty in the first three cases, and the fourth case forces $a=0$, $u=1$, $w=-1$.

Now let $q$ be larger. Take $b=q$ and $|a|\le1$. The conditions hold for both values of $u$ and of $w$, so $u$, $w$, every coordinate with equal signs and the common free coordinate take both values, and the coordinates with opposite signs take the value $1$. Next set any one coordinate with opposite signs to $-1$, so that $b=q-2$. In the first two cases take $|a|\le1$. In the third case take $u=1$ and $a=0,1,0$ for $q=3,4,5$ respectively. In the fourth case take $u=1$, $w=-1$ and $a=0,-1,0$ for $q=2,3,4$ respectively. The conditions hold each time, so no coordinate is constant on $P$.

Hence compatible directions satisfy $\langle h,h'\rangle\ge0$, with equality only when $h,h'\in\Sigma_6$ differ in exactly three coordinates. Since $\|h\|_2^2\ge5$, the outgoing edges at the first vertex that carries a nonzero $\varphi$ cannot all attain equality; otherwise $0=\|\sum_jm_jh_j\|_2^2\ge5\sum_jm_j^2>0$. For a fixed finite chordal graph $G$, the bound $\tfrac{15}8(1-2/|V|)$ of [@rem-appe-l1-low-dimensional-no-gap] is already strictly below $15/8$; what is obtained here is a local condition that does not depend on the size of the graph.

**Step three, the limit of the strands and a general inequality.** For a minimal zero-sum subset $Z$ of $\Sigma_6$ with normalized coefficients $\alpha_s$, let $\tau(Z)$ be the least constant $C$ for which there are $f_{st}=-f_{ts}\in\mathbb R^6$ with $\sum_tf_{st}=\alpha_ss$ and $\sum_t\|f_{st}\|_\infty\le C\alpha_s$ for every $s\in Z$. By linear programming duality, $\tau(Z)$ is also the largest value of $\sum_s\alpha_s\langle s,x_s\rangle$ subject to $\|x_s-x_t\|_1\le\rho_s+\rho_t$, $\rho_s\ge0$ and $\sum_s\alpha_s\rho_s=1$. Under permutations and sign changes of the coordinates, the minimal zero-sum subsets form $55$ orbits; those with $2,4,5,6,7$ vectors number $1,3,2,12,37$ respectively. When the zero-sum coefficients are written as coprime positive integers, their sum is at most $18$, so every normalized coefficient is at least $1/18$. The largest value of $\tau(Z)$ is $23/15$, attained by exactly two orbits. Two programs that share no code each enumerated all orbits and, for every orbit, verified in rational arithmetic one family $f_{st}$ and one family $x_s,\rho_s$ that give the same value, so all $55$ constants are exact.

The layer-cake decomposition and the grouping in step five of [@rem-appe-l1-five-dimensional-gap], and the summation in step six, also hold for $\Sigma_6$; one only replaces $35/23$ by $23/15$ and the bound $10$ on the sum of the coefficients by $18$. For strands of different speeds this gives

$$
-\sum_a\langle F_a,x_a\rangle\le\frac{23}{15}\sum_ar_a\|F_a\|_\infty .
$$

So for every choice of points, speeds and flow, the limit of the ratio as $T\to\infty$ is at most $23/15$, and the limit for the seven strands in [@rem-appe-lp-radius-insertion-projection-gap] is exactly this value.

For a general admissible gain, the label mass that disappears along the way and the label mass that is created each amount to $S/2$. Every group is eventually dissolved, and each unit of mass that disappears dissolves groups of total weight at most $18$. So the total weight of all groups satisfies $B\le18\cdot\tfrac S2=9S$, and

$$
c_0\le\frac{23}{15}\Bigl(1+\frac{23}8B\Bigr)\le\frac{23}{15}+\frac{1587}{40}S .
$$

Therefore, if $\kappa_6=15/8$, then along every sequence of admissible gains whose optimal residuals tend to $15/8$ the lower limit of $S$ is at least $\tfrac{41}{4761}$; excluding this would prove $\kappa_6<15/8$. For $d=5$, steps two to four of [@rem-appe-l1-five-dimensional-gap] use the conditions of near equality to show that $S$ is small. These steps do not carry over to $d=6$ as they stand, for two reasons. First, labels can differ in three coordinates. The vector $s=\mathbf 1$ is orthogonal to the vector $s'$ obtained by reversing the first three coordinates. With $D=e_1$, and with the values of $r_\varepsilon$ on the two edges chosen equal wherever $Z_s$ or $Z_{s'}$ vanishes, $|r_\varepsilon(x\to x')|\le1$ holds everywhere, so the constraints of one triangle do not exclude this pair of labels. The tables (a) to (e) would have to be redone over $\Sigma_6$, together with the directions interior to the edges of the cube and the unconstrained values at the zeros of the corners; this is not done here. Second, the layer-cake decomposition of a direction $h$ interior to an edge of the cube splits its mass between the two endpoints in the proportions $(1+t)/2$ and $(1-t)/2$, while for $r_\varepsilon=\operatorname{sgn}Z_h$ the deficit is zero for every $t$. So the deficits of the single edges alone do not control $S$; the conservation at the vertices is needed as well.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.remark #rem-appe-l1-odd-dimensional-gap title="The $\ell_1$ Endpoint Has a Gap in Every Odd Dimension from Seven On"}
Keep $\kappa_d$ and $A_d=\lambda(\ell_1^d)$ from [@rem-appe-lp-radius-insertion-projection-gap]. For every odd $d\ge7$,

$$
\kappa_d\le A_d-\frac1{300\,d^{\,d/2+3}} .
$$

In particular,

$$
\frac74\le\kappa_7\le\frac{35}{16}-10^{-8}.
$$

Since $c(\ell_p^d)\le d^{1-1/p}\kappa_d$ and $\lambda(\ell_p^d)\ge d^{1/p-1}A_d$, the gap in these dimensions also holds on a short segment to the right of $p=1$. The proof follows the framework of [@rem-appe-l1-five-dimensional-gap] but needs no finite tables. From dimension seven on, suppose that an almost tight edge leaves $y$ and that another almost tight edge with a different label leads from $y$ to a vertex eliminated later. Then the label of the first edge cannot continue at the next step, and mass is lost at once. All five steps below are a `manual derivation`.

**Step one, labelled edges.** Let $d\ge7$ be odd and write $\lambda=A_d$. Suppose that an admissible gain $g$ on some finite chordal graph has optimal residual $c_0\ge\lambda-\delta$, and replace $g$ by its optimal residual, so that every edge has norm at most $\lambda$. As in [@rem-appe-l1-five-dimensional-gap], take the dual flow $\varphi$, the scalar residuals $r_\varepsilon=-r_{-\varepsilon}$ and a perfect elimination order, and direct every edge from its earlier to its later endpoint. Use the formula in step five there to decompose the flow on each edge as $\varphi_e=\sum_sa_s(\varphi_e)s$ with $a_s\ge0$ and $\sum_sa_s(\varphi_e)=\|\varphi_e\|_\infty$. A pair $(e,s)$ with $a_s(\varphi_e)>0$ is called an edge labelled $s$, of mass $a_s(\varphi_e)$; the total mass is $1$. Since $\mathbb E|Z_s|=\lambda$ for every $s\in\Sigma_d$,

$$
\lambda-c_0=\sum_{e,s}a_s(\varphi_e)\,\Delta_{e,s},\qquad \Delta_{e,s}=\mathbb E\bigl[|Z_s(\varepsilon)|\bigl(1-\operatorname{sgn}Z_s(\varepsilon)\,r_\varepsilon(e)\bigr)\bigr]\ge0 .
$$

Because $d$ is odd, $|Z_s|\ge1$. Pairing the terms at $\varepsilon$ and $-\varepsilon$ gives $|r_\varepsilon(e)-\operatorname{sgn}Z_s(\varepsilon)|\le2^{d-1}\Delta_{e,s}$. Put $\eta=1/(4(d+2))$. Call a labelled edge good if $\Delta_{e,s}\le2^{1-d}\eta$ and bad otherwise. The bad edges have total mass $\beta\le2^{d-1}\delta/\eta=2^{d+1}(d+2)\delta$. The function $\operatorname{sgn}Z_s$ determines $s$ and $2\eta<2$, so an edge has at most one good label.

**Step two, how labels continue.** We first record a simple fact. Let $\|D\|_1\le1$, let $Z_D\ge1-\zeta$ on a set $P$ of sign vectors, and suppose that no coordinate is constant on $P$. For each $i$ choose $\varepsilon\in P$ with $D_i\varepsilon_i=-|D_i|$; this gives $2|D_i|\le\zeta$. Hence $1-\zeta\le\|D\|_1\le d\zeta/2$, that is, $\zeta\ge2/(d+2)$.

- (a) The labels of two good outgoing edges of one vertex differ in at most two coordinates.
- (b) Let two good outgoing edges of $y$ lead to $w,w'$ with labels $s\ne s'$, and let $w$ be eliminated before $w'$. Then every good outgoing edge of $w$ has label $s'$ or $-s$.

Write $r(a,b)$ for the value of $r_\varepsilon$ on the directed edge $a\to b$. Adding along the triangle gives $r(w,w')=r(y,w')-r(y,w)+Z_D$ with $\|D\|_1\le1$. Where $Z_s>0>Z_{s'}$, the bound $|r(w,w')|\le1$ gives $Z_D\ge1-2\eta$.

Proof of (a). Let $s=\mathbf 1$ and let $s'$ differ from it in $k\ge3$ coordinates. For odd $k$ take all $\varepsilon$ whose sum over the differing coordinates is $1$ and whose sum over the others is $0$; for even $k$ take all $\varepsilon$ whose sum over the differing coordinates is $2$ and whose sum over the others is $\pm1$. These $\varepsilon$ satisfy $Z_s>0>Z_{s'}$, and every coordinate takes both signs on them, which contradicts $2\eta<2/(d+2)$.

Proof of (b). By (a), $s$ and $s'$ differ in one or two coordinates. After a permutation and sign changes of the coordinates, both are $1$ on the other $n$ coordinates, while on the differing coordinates $s$ equals $e_0=1$ or $e_0=(-1,1)$ and $s'$ equals $-e_0$. Thus either $n=d-1\ge6$ is even, or $n=d-2\ge5$ is odd. Write $\varepsilon=(e_0,\varepsilon')$ and $\sigma=\sum_i\varepsilon'_i$, and call $\varepsilon'$ balanced if $|\sigma|\le1$. For balanced $\varepsilon'$ we have $Z_s>0>Z_{s'}$, so $Z_D(e_0,\varepsilon')\ge1-2\eta$. Averaging over $\varepsilon'$ and $-\varepsilon'$ shows that the inner product of $D$ with $e_0$ on the differing coordinates is at least $1-2\eta$, so the absolute values of the other components add up to at most $2\eta$. Therefore $Z_D(e_0,\varepsilon')\ge1-4\eta$ for every $\varepsilon'$. For unbalanced $\varepsilon'$ the numbers $Z_s$ and $Z_{s'}$ have the same sign. Altogether,

$$
r_\varepsilon(w,w')\le-1+2\eta\ \text{(balanced)},\qquad r_\varepsilon(w,w')\ge1-6\eta\ \text{(unbalanced)}.
$$

Let $w\to z$ be a good outgoing edge with label $t$. The vertices $z$ and $w'$ are adjacent or equal, so $r(z,w')=r(w,w')-r(w,z)+Z_{D'}$ with $\|D'\|_1\le1$; if they are equal, take $D'=0$, and the left side is $0$. Let $\tau$ be the inner product of $t$ with $e_0$ on the differing coordinates, let $t'$ be the part of $t$ on the other coordinates, and put $L(\varepsilon')=\langle t',\varepsilon'\rangle$, so that $Z_t(e_0,\varepsilon')=\tau+L(\varepsilon')$. Where $\varepsilon'$ is balanced and $Z_t>0$, we need $Z_{D'}\ge1-3\eta$; where it is unbalanced and $Z_t<0$, we need $Z_{D'}\le-1+7\eta$. Replacing $\varepsilon$ by $-\varepsilon$ in the second case, we see that $Z_{D'}\ge1-7\eta$ on

$$
P=\{(e_0,\varepsilon'):\varepsilon'\text{ balanced},\,L(\varepsilon')>-\tau\}\cup\{(-e_0,\varepsilon'):\varepsilon'\text{ unbalanced},\,L(\varepsilon')>\tau\}.
$$

Since $7\eta<2/(d+2)$, some coordinate is constant on $P$. As $|\tau|\le2$, every $\varepsilon'$ with $L(\varepsilon')\ge3$ occurs in $P$. For $\varepsilon'=t'$, and for $t'$ with any one coordinate reversed, $L$ equals $n$ and $n-2\ge3$. So none of the $n$ other coordinates is constant on $P$. The constant coordinate is therefore one of the differing coordinates, and one of the two sets is empty. The second set is nonempty: if $t'$ is unbalanced, it contains $\varepsilon'=t'$; if $t'$ is balanced, reversing one coordinate of the less frequent sign in $t'$ (any coordinate if both signs are equally frequent) gives an unbalanced $\varepsilon'$ with $L=n-2$. So the first set is empty. If $t'$ is not constant, take $t'_i\ne t'_j$ and a balanced $\varepsilon'$ with $\varepsilon'_i\ne\varepsilon'_j$. Exchanging these two entries changes $L$ by $4$, so one of the two vectors has $|L|\ge2$, and after a sign change if necessary we obtain a balanced vector with $L\ge2$. For odd $n$ the value of $L$ is odd, so $L\ge3$; for even $n$ we have $\tau=\pm1$. In both cases $L>-\tau$ and the first set is nonempty, a contradiction. Hence $t'=\pm(1,\dots,1)$. On balanced vectors $L$ then attains $1$ (for odd $n$) or vanishes identically (for even $n$), and emptiness of the first set forces $\tau=-2$ and $\tau=-1$, respectively. So $t$ equals $-e_0$ on the differing coordinates, which means $t=s'$ or $t=-s$.

The vectors $s'$ and $-s$ differ in at least $d-2\ge5$ coordinates, so by (a) they do not both occur. In the situation of (b), therefore, the good outgoing edges of $w$, if there are any, carry a single label, and it is different from $s$.

**Step three, the balance of mass.** Let $M_v^{\mathrm{out}},M_v^{\mathrm{in}}$ be the total masses of the outgoing and incoming edges of $v$, let $b_v$ be the mass of its bad outgoing edges, and let $F_v$ be the sum of $\varphi$ over its outgoing edges, which equals the sum over its incoming edges. For every $\|f\|_1\le1$,

$$
M_v^{\mathrm{in}}-M_v^{\mathrm{out}}=\sum_{\mathrm{in}}m\,(1-\langle s,f\rangle)-\sum_{\mathrm{out}}m\,(1-\langle s,f\rangle),
$$

where $m$ and $s$ are the mass and the label of a labelled edge, and every parenthesis lies between $0$ and $2$.

If $v$ has good outgoing edges, let $t_v$ be the label of the one whose endpoint is eliminated last; otherwise choose $t_v$ arbitrarily. Call a good outgoing edge a branch edge if its label differs from $t_v$, and let $p$ be the total mass of all branch edges in the graph. For a branch edge $y\to w$ with label $s$, suppose that at least two labels other than $s$ occur on good outgoing edges of $y$ whose endpoints are eliminated after $w$. Then by (b) the good outgoing edges of $w$ can only have label $-s$. Let $q$ be the total mass of such branch edges in the graph and $q_y$ the mass of those at $y$.

Let $w$ be a vertex entered by a branch edge. If $w$ has good outgoing edges, they carry a single label $t\ne s$; take $f=t/d$. Each unit of mass of branch edges contributes at least $2/d$, and each unit counted in $q$ contributes $2$. If $w$ has no good outgoing edge, take $f=0$; each unit contributes $1$. So $M_w^{\mathrm{in}}-M_w^{\mathrm{out}}$ is at least $2/d$ times the mass of the branch edges entering $w$, plus $1-2/d$ times the part of that mass counted in $q$, minus $2b_w$.

Now let $v$ be any other vertex. If all its good outgoing labels agree in some coordinate, or if it has no good outgoing edge, then $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}\le2b_v$. Otherwise, by (a), these labels differ pairwise in at most two coordinates and have no common coordinate. This forces all the vectors $c^1,\dots,c^d$ obtained from some $c\in\Sigma_d$ by reversing one coordinate to occur, with at most $c$ itself in addition. To see this, translate one of the labels to the empty set. The others become sets of at most two elements whose pairwise symmetric differences have at most two elements and whose union consists of all coordinates. If there is no two-element set, they are all the one-element sets. If there are two-element sets, these meet pairwise, and every one-element set is contained in every two-element set. If the two-element sets do not all share one point, they form a triangle and cover only three coordinates. So they are all the two-element sets containing some fixed point. Let $\mu_v$ be the smallest of the masses of the labels $c^1,\dots,c^d$, and take $f$ to be the corresponding coordinate; then $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}\le2\mu_v+2b_v$. Order these $d$ labels by the elimination position of the last endpoint of each. All edges with one of the first $d-2$ labels are counted in $q_v$, so $q_v\ge(d-2)\mu_v$.

Summing over all vertices makes the left sides cancel, and therefore

$$
\frac2d\,p+\Bigl(1-\frac2d-\frac2{d-2}\Bigr)q\le2\beta .
$$

For $d\ge7$ the parenthesis is positive, so $p\le d\beta$.

Next take $f=t_v/d$ at every $v$ with good outgoing edges and $f=0$ at the other vertices. On the outgoing side, branch edges contribute at most $4/d$ per unit and bad edges at most $2$. Let $\ell$ be the total mass in the graph of the good incoming edges whose label differs from $t_v$, where all good incoming edges are counted if $v$ has no good outgoing edge. Each unit of it contributes at least $2/d$. Summing gives $\ell\le2p+d\beta\le3d\beta$.

**Step four, grouping.** Let $N$ be the sum, over all vertices and all labels, of the excess of the outgoing over the incoming mass of that label, wherever it is positive. This is the label mass created along the way, and it equals the label mass that disappears. At a vertex $v$ with good outgoing edges the contribution is at most the mass of the outgoing edges with label other than $t_v$, plus the positive part of the sum of $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}$ and the mass of the incoming edges with label other than $t_v$. At a vertex without good outgoing edges it is at most $b_v$. By the estimates of the previous step,

$$
N\le\Bigl(1+\frac4d\Bigr)p+\Bigl(1-\frac2d\Bigr)\ell+4\beta\le(4d+2)\beta .
$$

Divide the label mass into groups of paths as in step five of [@rem-appe-euclidean-gap-all-dimensions], where the labels of each group form a minimal zero-sum subset of $\Sigma_d$. If the subset has $k$ vectors, its rank is $j=k-1\le d$, and the zero-sum relation is unique up to a factor. Choose $j$ linearly independent coordinate rows. The normalized coefficients $\alpha_s$ are proportional to the absolute values of the minors of order $j$. These minors have entries $\pm1$, none of them vanishes, they are multiples of $2^{j-1}$, and by Hadamard's inequality they are at most $j^{j/2}$. Hence

$$
\frac1{\alpha_s}\le1+\frac{j^{\,j/2+1}}{2^{j-1}}\le a_d,\qquad a_d=1+\frac{d^{\,d/2+1}}{2^{d-1}} .
$$

The second inequality holds because the middle expression increases with $j$: for $j\ge3$ the ratio of consecutive values of its fraction is greater than $\tfrac12\sqrt{j+1}\ge1$, and its first three values are $1$, $2$ and $\tfrac94\sqrt3$.

Each unit of mass that disappears dissolves groups of total weight at most $a_d$, and the remaining mass is regrouped with the created mass. The total weight of all groups is therefore $B\le a_dN$.

**Step five, contradiction.** Let one group have labels $s$ with normalized coefficients $\alpha_s$, let the path with label $s$ take $n_s$ steps with displacement $x_s$, and put $\rho_s=n_s+1+\lambda$. The estimate for closed walks on chordal graphs gives $\|x_s-x_t\|_1\le\rho_s+\rho_t$. Write $W=\sum_s\alpha_s\rho_s$ and let $k$ be the number of labels. Since $\sum_s\alpha_ss=0$, every $t$ in the group satisfies

$$
\sum_s\alpha_s\langle s,x_s\rangle=\sum_{s\ne t}\alpha_s\langle s,x_s-x_t\rangle\le\sum_{s\ne t}\alpha_s(\rho_s+\rho_t)=W+(1-2\alpha_t)\rho_t .
$$

If some $\alpha_t\ge1/2$, the right side is at most $W$. Otherwise average over $t$ with weights proportional to $\alpha_t/(1-2\alpha_t)$; the right side becomes $W\bigl(1+1/\sum_t\tfrac{\alpha_t}{1-2\alpha_t}\bigr)$. The function $x/(1-2x)$ is convex on $[0,1/2)$, so the sum in the denominator is at least $k/(k-2)$. Since $k\le d+1$,

$$
\sum_s\alpha_s\langle s,x_s\rangle\le\Bigl(2-\frac2k\Bigr)W\le\frac{2d}{d+1}\,W .
$$

Sum over all groups. The weighted numbers of steps add up to $1$, hence

$$
\lambda-\delta\le c_0\le\frac{2d}{d+1}\bigl(1+(1+\lambda)B\bigr),\qquad B\le(4d+2)\,a_d\,2^{d+1}(d+2)\,\delta .
$$

Take $\delta=1/(300\,d^{\,d/2+3})$. The inequality $2^{d+1}\le0.05\,d^{\,d/2+1}$ holds for $d=7$, and its right side grows by a factor greater than $2$ whenever $d$ increases by $1$. Hence $a_d2^{d+1}=2^{d+1}+4d^{\,d/2+1}\le4.05\,d^{\,d/2+1}$, and with $(4d+2)(d+2)\le\tfrac{270}{49}d^2$ we get $B\le1/13$. Write $C=2d/(d+1)$. For $d=7$ we have $(\lambda-C)/(C(1+\lambda))=4/51$; for $d=9$ this quotient exceeds $0.1$; for $d\ge11$ it exceeds $0.09$, because $C<2$ and $\lambda\ge A_{11}=693/256$. So $C(1+\lambda)B\le\tfrac{51}{52}(\lambda-C)$. In all these cases $\lambda-C\ge\tfrac7{16}$, so $\delta<\tfrac1{52}(\lambda-C)$, and the right side is less than $\lambda-\delta$, a contradiction. This proves the upper bound. For $d=7$ we have $300\cdot7^{13/2}<10^8$, which gives the stated $10^{-8}$; the lower bound $7/4$ comes from the table in [@rem-appe-lp-radius-insertion-projection-gap].

The estimate of step five holds in every dimension $d$. Write each $F_a$ of [@rem-appe-lp-radius-insertion-projection-gap] as a combination of sign vectors, and split the resulting zero-sum mass into minimal zero-sum subsets. This gives

$$
-\sum_a\langle F_a,x_a\rangle\le\frac{2d}{d+1}\sum_ar_a\|F_a\|_\infty .
$$

So the ratio given by strands of different speeds as $T\to\infty$ is at most $2d/(d+1)$. For $d=3,7,11,15,19$ the Hadamard construction there already attains this value, and strands cannot improve the lower bounds in the table. More generally, let $d\ge7$ be odd, let an admissible gain have optimal residual $c_0$, and compute $N$ from the corresponding dual flow; then $c_0\le\tfrac{2d}{d+1}\bigl(1+(1+A_d)a_dN\bigr)$. To raise the lower bound for $\kappa_7$ above $7/4$ by a fixed amount, the label mass created along the way must therefore have a positive lower bound that does not depend on the length of the graph.

Statement (b) fails for $d=5$: when two coordinates differ, $n=3$ and the only unbalanced $\varepsilon'$ are $\pm(1,1,1)$, so $w$ can have other outgoing labels. For $s=(-1,1,1,1,1)$ and $s'=(1,-1,1,1,1)$, for example, the label $(-1,1,1,1,-1)$ is possible, with both triangle defects equal to $(-\tfrac12,\tfrac12,0,0,0)$. This is why [@rem-appe-l1-five-dimensional-gap] has to check a three-level branching. In even dimensions $Z_s$ has zeros, where step one gives no value for $r_\varepsilon$, and the argument above does not apply. The constants here are explicit but not optimized, and the exact value of $\kappa_7$ is still unknown.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.remark #rem-appe-lp-low-dimensional-gap-all-exponents title="The Gap Holds for Every $1<p<\infty$ from Dimension Two On"}
Keep the notation $c(X)$ of [@rem-appe-l1-low-dimensional-no-gap]. For every $d\ge2$ and every $1<p<\infty$,

$$
c(\ell_p^d)<\lambda(\ell_p^d).
$$

In particular, for $d=2,3,4$ the gap fails at $p=1$ and holds on all of $1<p\le2$. The proof is by compactness and gives no size for the gap, so the explicit bounds of the preceding remarks keep their own content. The steps below follow [@rem-appe-euclidean-gap-all-dimensions]. The uniform measure on the Euclidean sphere is replaced by an optimal measure for $\ell_p^d$, and one more fact is needed: this measure has no atoms (step two). All steps are a `manual derivation`; the minimax theorem in step one is a `literature result` ([Sion, 1958](https://doi.org/10.2140/pjm.1958.8.171)).

Put $X=\ell_p^d$, $1/q=1-1/p$ and $X^*=\ell_q^d$. For a unit vector $v$ let $v^*=(\operatorname{sgn}(v_i)|v_i|^{p-1})_i$. This is the only unit functional with $v^*(v)=1$, and $v$ is the only unit vector with this property. The map $v\mapsto v^*$ is continuous. Both norms are strictly convex and are differentiable away from $0$.

**Step one, an optimal pair of measures.** Let $\sigma$ and $\pi$ range over the Borel probability measures on the unit spheres of $X^*$ and $X$. The kernel $|s(v)|$ is continuous, so the minimax theorem gives

$$
L=\max_\sigma\min_{\|v\|=1}d\int|s(v)|\,d\sigma(s)=\min_\pi\max_{\|s\|=1}d\int|s(v)|\,d\pi(v).
$$

Both extrema are attained, because the probability measures on a compact sphere form a weakly compact convex set. Taking $\sigma$ uniform shows $L>0$. Fix an optimal $\sigma$ and an optimal $\pi$, and put $w=d\,\pi$. Averaging over the signed coordinate permutations, which are isometries of $X$ and $X^*$, we may assume that $w$ is invariant under them. Write $W(s)=\int|s(v)|\,dw(v)$, so $W(s)\le L\|s\|$. The trace estimate for random functionals in [@rem-appe-lp-radius-projection-gap] applies to $\sigma$, because a partition of the sphere into small pieces approximates $\sigma$ by finitely supported measures. It gives $L\le\lambda(X)$. The operator $x\mapsto\int v^*(x)\,v\,dw(v)$ commutes with all signed permutations, so it is a scalar multiple of the identity. Its trace is $\int v^*(v)\,dw=d$. Hence

$$
x=\int v^*(x)\,v\,dw(v)\qquad(x\in X).
$$

Moreover $\int\!\int|s(v)|\,dw\,d\sigma=L$. So $\sigma$ is carried by the compact set $S=\{s:\|s\|=1,\ W(s)=L\}$, and $\int|s(v)|\,d\sigma(s)=L/d$ for every $v$ in the support of $w$.

**Step two, $w$ has no atoms.** Suppose $w(\{v_0\})=\kappa>0$. Let $s\in S$. If $s(v_0)=0$, choose $t\in X^*$ with $t(v_0)=1$. For $\epsilon>0$ convexity gives $W(s+\epsilon t)+W(s-\epsilon t)\ge2L+2\kappa\epsilon$, whereas the left side is at most $L(\|s+\epsilon t\|+\|s-\epsilon t\|)=2L+o(\epsilon)$, since the norm of $X^*$ is differentiable at $s$. This is impossible, so $s(v_0)\ne0$ for all $s\in S$, and by compactness $|s(v_0)|$ has a positive lower bound on $S$. Hence there is a convex neighborhood of $v_0$ on which every $s\in S$ keeps its sign. On it $v\mapsto\int|s(v)|\,d\sigma(s)$ is a linear function. This linear function is at least $\tfrac Ld\|v\|$ and equals $\tfrac Ld$ at $v_0$. Take $z$ not parallel to $v_0$ and a small $\epsilon>0$. Then $\|v_0+\epsilon z\|+\|v_0-\epsilon z\|\le2=\|(v_0+\epsilon z)+(v_0-\epsilon z)\|$, which contradicts strict convexity.

**Step three, $L>1$ and intersecting balls.** Let $\|s\|=1$ and let $x$ be the unit vector with $s(x)=1$. Then $1=\int v^*(x)s(v)\,dw\le W(s)\le L$. In particular $W(s)>0$. If $L=1$, then $|v^*(x)|=1$, that is $v=\pm x$, for almost every $v$ with $s(v)\ne0$. By step two this set of $v$ is null, so $W(s)=0$, a contradiction. Hence $L>1$.

There is a constant $E<L$ with the following property. If finitely many points $x_i\in X$ and radii $r_i>0$ satisfy $\|x_i-x_j\|\le r_i+r_j$, then some $c\in X$ satisfies $\|x_i-c\|\le Er_i$ for all $i$. Choose $c$ to minimize $R=\max_i\|x_i-c\|/r_i$, translate it to $0$, and assume $R>1$. By optimality and Carathéodory's theorem there are at most $d+1$ indices attaining the maximum, unit functionals $s_i$ with $s_i(x_i)=Rr_i$, and weights $\alpha_i>0$ with $\sum_i\alpha_i=1$ and $\sum_i\alpha_is_i=0$. Consider only these indices. Put $\beta(v)=\max_i(v^*(x_i)-r_i)$, which is continuous in $v$. Since $|v^*(x_i-x_j)|\le r_i+r_j$, we have $|v^*(x_i)-\beta(v)|\le r_i$. Therefore

$$
R\sum_i\alpha_ir_i=\sum_i\alpha_is_i(x_i)=\int\sum_i\alpha_i\bigl(v^*(x_i)-\beta(v)\bigr)s_i(v)\,dw\le\sum_i\alpha_ir_iW(s_i)\le L\sum_i\alpha_ir_i ,
$$

so $R\le L$. Suppose there were configurations with $R\to L$. From $Rr_j=\|x_j\|\le\|x_i\|+r_i+r_j$ we get $r_j\le\frac{R+1}{R-1}r_i$, so after scaling the largest radius to $1$ all radii stay in a compact subset of $(0,1]$ and all points stay bounded. A subsequence converges to a configuration with $R=L$, where indices of limit weight $0$ are dropped. All inequalities are then equalities. For almost every $v$ with $s_i(v)>0>s_j(v)$ this gives $v^*(x_i-x_j)=r_i+r_j\ge\|x_i-x_j\|$, so $v$ is the unit vector in the direction of $x_i-x_j$. By step two such $v$ form a null set. Hence for almost every $v$ the numbers $s_i(v)$ do not have opposite signs, and $\sum_i\alpha_is_i(v)=0$ makes them all zero. Then $W(s_i)=0$, a contradiction. So the supremum of $R$ is less than $L$, and we take $E\ge1$.

**Step four, the dual flow.** Let $g$ be an admissible gain on a finite chordal graph. As in step two of [@rem-appe-euclidean-gap-all-dimensions], for each $v$ there are scalar potentials $u_v$, continuous in $v$, with $r_v(x,y)=v^*(g(x,y))+u_v(x)-u_v(y)\in[-1,1]$. The potential $\int u_v\,v\,dw(v)$ has residuals $\int r_v(x,y)\,v\,dw(v)$ of norm at most $\max_{\|s\|=1}W(s)\le L$, so $c(X)\le L$. It remains to exclude $c(X)=L$. In that case, for every $\delta>0$ there are a graph and a gain with optimal residual $c_0\ge L-\delta$, and we may assume $\|g(x,y)\|\le c_0\le L$ on every edge. Linear duality gives antisymmetric $\varphi_e\in X^*$ of zero divergence with $\sum_e\|\varphi_e\|=1$ and $\sum_e\varphi_e(g_e)=c_0$. For $\varphi_e\ne0$ put $s_e=\varphi_e/\|\varphi_e\|$ and

$$
\Delta_e=\bigl(L-W(s_e)\bigr)+\int|s_e(v)|\bigl(1-\operatorname{sgn}(s_e(v))\,r_v(e)\bigr)\,dw(v)\ge0 .
$$

Zero divergence gives $c_0=\sum_e\int\varphi_e(v)\,r_v(e)\,dw(v)$, that is, $\sum_e\|\varphi_e\|\Delta_e=L-c_0\le\delta$.

**Step five, directions within one fan agree.** Let $y,z,z'$ form a triangle with $\varphi$ nonzero on $yz$ and $yz'$, let $s,s'$ be the directions of the edges from $y$ to $z,z'$, and put $C=g(y,z)+g(z,z')-g(y,z')$, so $\|C\|\le1$. From $r_v(z,z')\ge-1$ we get $1-v^*(C)\le(1-r_v(y,z))+(1+r_v(y,z'))$. Therefore

$$
\Delta_{yz}+\Delta_{yz'}\ge\bigl(L-W(s)\bigr)+\bigl(L-W(s')\bigr)+\int\min\{s(v)^+,(-s'(v))^+\}\bigl(1-v^*(C)\bigr)\,dw(v).
$$

The right side is continuous in $(s,s',C)$, and it is positive when $s\ne s'$. Indeed, if it is zero, then $s,s'\in S$ and $v^*(C)=1$ for almost every $v$ with $s(v)>0>s'(v)$. Since $\|C\|\le1$, this leaves at most one such $v$, so by step two the set $\{s>0>s'\}$ is null. The measure $w$ is even, so $\{s<0<s'\}$ is null as well. Hence $L\|s+s'\|\ge W(s+s')=W(s)+W(s')=2L$, and strict convexity gives $s=s'$. By compactness, for each $\omega\in(0,1]$ there is $\varrho(\omega)>0$ such that $\Delta_{yz}+\Delta_{yz'}\ge\varrho(\omega)$ whenever $\|s-s'\|\ge\omega$.

Take a perfect elimination order and direct every edge from its earlier to its later endpoint. The later neighbors of $y$ form a clique, so the outgoing directions at $y$ with $\Delta_e<\varrho/2$ differ pairwise by less than $\omega$, and all other edges have total mass at most $2\delta/\varrho$. For each $y$ choose one such outgoing direction as $s_y$, or any unit functional if there is none, and let $z_y$ be the unit vector with $s_y(z_y)=1$. Let $F_y$ be the sum of $\varphi$ over outgoing edges, which is also the sum over incoming edges. Each of $\sum_y\sum\|\varphi_e\|(1-s_e(z_y))$ over outgoing and over incoming edges equals $1-\sum_yF_y(z_y)$, and the outgoing form shows that this number is at most $\omega+4\delta/\varrho$. For $\tau>0$ let $\zeta(\tau)>0$ be the minimum of $1-s(z)$ over unit $s,z$ whose distance $\|s-z^*\|$ is at least $\tau$. It is positive because $z^*$ is the only unit functional with value $1$ at $z$. Hence $\sum_y\sum\|\varphi_e\|\,\|s_e-s_y\|$ over outgoing and incoming edges together is at most

$$
\gamma=2\tau+\frac4{\zeta(\tau)}\Bigl(\omega+\frac{4\delta}\varrho\Bigr).
$$

Choosing first $\tau$, then $\omega$, then $\delta$ makes $\gamma$ as small as we like.

**Step six, contradiction.** Choose $\varepsilon>0$ with $(1+\varepsilon)E<L$ and a simplicial polytope $Q\subset X^*$ with $B_{X^*}\subset Q\subset(1+\varepsilon)B_{X^*}$. Steps four and five of [@rem-appe-euclidean-gap-all-dimensions] now apply word for word with $\gamma$ in place of the bound $3\omega$ there; they use only the homogeneous Lipschitz decomposition of $X^*$ over the facets of $Q$, zero divergence and the elimination order. They split the label mass into groups. In each group the particle labels $s$ and weights $\alpha_s$ satisfy $\sum_s\alpha_s=1$ and $\sum_s\alpha_ss=0$, and the total weight $B$ of all groups is at most $K\gamma$, with $K$ depending only on $Q$. If the particle with label $s$ takes $n_s$ steps with displacement $x_s$, then $\|x_s-x_t\|\le n_s+n_t+2(1+L)$, because the gain on each joining edge has norm at most $L$. Apply step three with radii $n_s+1+L$ to get a center $c$. The pairing contributed by the group is

$$
\sum_s\alpha_ss(x_s)=\sum_s\alpha_ss(x_s-c)\le(1+\varepsilon)E\sum_s\alpha_s(n_s+1+L).
$$

Sum over all groups. The weighted numbers of steps add up to at most $1$, so $L-\delta\le c_0\le(1+\varepsilon)E\bigl(1+(1+L)K\gamma\bigr)$. Let $\gamma\to0$ and $\delta\to0$ with $Q$ fixed. This gives $L\le(1+\varepsilon)E<L$, a contradiction. Hence $c(X)<L\le\lambda(X)$.

The proof uses only that the norm is strictly convex and differentiable away from $0$, that $d\ge2$, and that every linear operator commuting with all linear isometries of $X$ is a scalar. At $p=1$ the norm has neither of the first two properties, and an optimal measure may have atoms. For $d=2$ and $p=1$, for instance, the measure giving mass $\tfrac12$ to each of the four points $(\pm\tfrac12,\pm\tfrac12)$ is optimal, with $L=1$. There the unit functional $(1,-1)$ attains $W(s)=L$ and vanishes at the atom $(\tfrac12,\tfrac12)$, which step two excludes when the norm of $X^*$ is differentiable.

**How the gap behaves in $p$.** Let $D$ be the Banach–Mazur distance of $X$ and $Y$. Then $c(X)\le D\,c(Y)$ and $\lambda(X)\le D\,\lambda(Y)$, so $c(\ell_p^d)$ and $\lambda(\ell_p^d)$ are continuous in $p\in[1,\infty)$. On every compact interval in $(1,\infty)$ the difference $\lambda-c$ therefore has a positive lower bound. For $d=2,3,4$ it tends to $0$ as $p\to1$, because both terms tend to $\lambda(\ell_1^d)$.

In dimension two the terms also agree to first order. With $a=2^{1/p}-1$,

$$
\frac{1+a}{1+a^2}\le\lambda(\ell_p^2)\le2^{1-1/p},\qquad
\lim_{p\to1^+}\frac{c(\ell_p^2)-1}{p-1}=\lim_{p\to1^+}\frac{\lambda(\ell_p^2)-1}{p-1}=\log2 .
$$

For the upper bound, $\ell_1^2$ is isometric to $\ell_\infty^2$, so $\lambda(\ell_1^2)=1$, and $2^{1/p-1}\|x\|_1\le\|x\|_p\le\|x\|_1$. For the lower bound, the function $t\mapsto(1+t^p)^{1/p}$ is convex on $[0,1]$ and agrees with $1+at$ at both ends, so $a\|v\|_1+(1-a)\|v\|_\infty\ge\|v\|_p$. Here $\|v\|_1$ is the sum of $|e_i(v)|$, and $\|v\|_\infty$ is half the sum of $|v_1+v_2|$ and $|v_1-v_2|$. Since $\|(1,\pm1)\|_q=2/(1+a)$, these functionals have total norm $2a+2(1-a)/(1+a)=2(1+a^2)/(1+a)$, and the trace estimate gives the bound.

Because $c\le\lambda$, only a lower bound for $c$ is still needed. Fix $0<b<1$, put $p=1+t$, and take the three points $(\tfrac12,0)$, $(0,\tfrac12)$ and $-(\gamma_t,\gamma_t)$ with $\gamma_t=\tfrac14-\tfrac t{10}$. The first two are at distance $D_t=2^{1/p-1}$. The logarithm of their distance to the third has derivative $-\tfrac15-\tfrac34\log\tfrac43-\tfrac14\log4<-\log2$ at $t=0$, so for small $t>0$ the diameter is $D_t$. The functionals $(1,-b)$, $(-b,1)$ and $-(1-b)(1,1)$ sum to zero. If all three points lie within $\rho$ of some center, evaluating these functionals at the points gives

$$
1+(1-b)\Bigl(\frac12-\frac t5\Bigr)\le\rho\Bigl(2(1+b^q)^{1/q}+(1-b)2^{1/q}\Bigr).
$$

Take the least such $\rho$ and scale the three points by $1/D_t$, so that their diameter is $1$. By [@thm-appe-chordal-exact-doubled-radius], $c(\ell_p^2)\ge2\rho/D_t$. Since $b^q$ is $o(t)$, the resulting lower bound equals $1+t\bigl(\log2-\tfrac{1-b}{3-b}(\tfrac25+\log2)\bigr)+o(t)$. Let $b\to1$.

None of the derivations above is formalized, and none is counted as Lean-verified.
:::

::: {.problem #prob-appe-lp-hull-lower-dimensional-projection-gap title="The Projection Gap in Lower Dimensions"}
Let $d$ be even with $6\le d\le22$. Is the optimal reconstruction coefficient of $\ell_1^d$ strictly below $\lambda(\ell_1^d)$, that is, does $\kappa_d<A_d$ hold ([@rem-appe-lp-radius-insertion-projection-gap])? For $d=6$ the known conditions are in [@rem-appe-l1-six-dimensional-strands]. The other parameters with $2\le d\le22$ and $1\le p\le2$ are settled by [@rem-appe-lp-low-dimensional-gap-all-exponents] for $p>1$, and at $p=1$ by [@rem-appe-l1-low-dimensional-no-gap], [@rem-appe-l1-five-dimensional-gap] and [@rem-appe-l1-odd-dimensional-gap]. Where the gap for $1<p<2$ is known only from the compactness proof, in particular for $d=2,3,4$, what explicit positive lower bound does $\lambda(\ell_p^d)-c(\ell_p^d)$ have?
:::
