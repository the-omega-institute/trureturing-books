# E.8.1.14 The König–Lewis–Lin Bound and Strict Gaps for Chordal Reconstruction {#sec-appe-all-dim-kll-chordal-gap}

If the curl around each triangle has norm at most $1$, how small can a single vertex potential make every edge residual on a finite chordal graph? The König–Lewis–Lin (KLL) bound for real normed spaces depends only on the dimension. In dimension two, finite path powers with gains in the hexagonal norm approach the coefficient $\frac43$. From dimension $3$ onward, the same positive amount can be subtracted for every norm, graph, and gain in a given dimension. The exact coefficient when the unit ball is a regular octagon is given in [Appendix E.8.1.13](appendix-e-s08-s01-s13-exact-octagon-constant.md#sec-appe-exact-octagon-constant).

Let $V$ be a finite vertex set and $G$ a simple chordal graph on $V$, with adjacency denoted by $x\sim_G y$. Let $X$ be a finite-dimensional real normed space and $d=\dim_{\mathbb R}X$. A gain $g:V\times V\to X$ is admissible if $g(y,x)=-g(x,y)$ on every directed edge and $\|g(x,y)+g(y,z)+g(z,x)\|\le1$ on every ordered triangle, meaning $x\sim_G y$, $y\sim_G z$, and $x\sim_G z$. For a vertex potential $p:V\to X$, write $R_p(x,y)=g(x,y)+p(x)-p(y)$. The KLL coefficient is $K_d=\frac{2+(d-1)\sqrt{d+2}}{d+1}$, evaluated in the reals.

::: {.theorem #thm-appe-kll-strict title="A Uniform Strict Gap in Every Dimension at Least Three" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_strict_gap_all_dim_ge_three"}
For each natural number $d\ge3$, there exists a real $\delta>0$ such that for every real normed space $X$ of dimension $d$, every finite set $V$, every simple chordal graph $G$ on $V$, and every admissible gain $g:V\times V\to X$, there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le K_d-\delta$ on every directed edge.
:::

::: {.proof #pf-appe-kll-strict}
Take $\delta=10^{-75}/(\sqrt{d+2})^7$. The radicand is positive, so $\delta>0$. By [@thm-appe-kll-uniform-rate], each choice of $X,V,G,g$ admits the required potential. The full proof is checked by the Lean kernel.
:::

## E.8.1.14.1 From Spherical Moments to Reconstruction

Let $I$ be a finite index set, $u_i$ Euclidean unit vectors in $\mathbb R^d$, and $\nu_i$ nonnegative real weights. The dot product $\langle u,v\rangle=\sum_{a=0}^{d-1}u_a v_a$ is used for these spherical coordinates. Define three weighted moments.

$$
\begin{aligned}
M_0&=\left(\sum_i\nu_i\right)^2,\\
M_2&=\sum_{i,j}\nu_i\nu_j\langle u_i,u_j\rangle^2,\\
M_1&=\sum_{i,j}\nu_i\nu_j|\langle u_i,u_j\rangle|.
\end{aligned}
$$

::: {.theorem #thm-appe-kll-spherical-transfer title="A Spherical Moment Bound Gives a Chordal Reconstruction Bound" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.reconstruction_le_of_spherical_bound"}
Let $d\ge2$, let $X$ have real dimension $d$, let $V$ be a finite set, let $G$ be a simple chordal graph on $V$, and let $g:V\times V\to X$ be an admissible gain. Given a real $C$, suppose that for every finite index set $I$, every family of Euclidean unit vectors $u_i\in\mathbb R^d$, and every family of nonnegative real weights $\nu_i$, the conditions $M_0\le d$ and $M_2\le1$ imply $M_1\le C$. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le C$ on every directed edge.
:::

::: {.proof #pf-appe-kll-spherical-transfer}
Equip the finite product over directed edges with the supremum norm and set $(Da)(x,y)=a(x)-a(y)$. The gradient subspace is finite-dimensional, so the distance $\inf_a\|g-Da\|_\infty$ is attained. A norming functional on the quotient gives edge functionals $\phi_i$ with $\sum_i\|\phi_i\|\le1$. They satisfy $\sum_i\phi_i((Da)_i)=0$ on every gradient and $\sum_i\phi_i(g_i)=\|g-Da\|_\infty$ at a best approximation. Applying scalar reconstruction to each normalized functional gives scalar edge residuals $r_{ij}$ of absolute value at most $1$.

Write $\mu_i=\|\phi_i\|$. Map $X$ into the Euclidean edge space by multiplying each normalized observation by $\sqrt{\mu_i}$. The image has dimension $m$ at most $d$. Choose orthonormal coordinates on the image and let $P_i$ be the rows of its inclusion into the edge space, so $\sum_iP_iP_i^{\mathsf T}=I_m$. Put $\nu_i=\sqrt{\mu_i}\|P_i\|_2$ and pad the unit row directions with zeros to obtain directions in $\mathbb R^d$. A zero row has zero weight and can take any unit direction. Cauchy–Schwarz gives $M_0\le(\sum_i\mu_i)\sum_i\|P_i\|_2^2\le m\le d$. For $M_2$, apply $2ab\le a^2+b^2$ with $a=\sqrt{\mu_i}\|P_j\|_2$ and $b=\sqrt{\mu_j}\|P_i\|_2$. Summing by the row identity gives $M_2\le\sum_i\mu_i\le1$.

Choose $x_j\in X$ mapping to $P_j$. The coefficient $\sqrt{\mu_i}\langle P_i,P_j\rangle$ of the gradient term in the $j$th scalar fit is $\phi_i(x_j)$. Multiplying the scalar potential by $x_j$ makes this a gradient paired with the dual field, which annihilates it. Expanding the observations along the rows therefore gives the pairing $\sum_{i,j}\nu_i\nu_j r_{ij}\langle u_i,u_j\rangle\le M_1\le C$. Set $p=-a$. Each edge residual is bounded by the supremum norm on the product. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-kll-upper title="The Universal König–Lewis–Lin Reconstruction Bound" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_reconstruction_le"}
Let $d\ge2$, let $X$ have real dimension $d$, let $V$ be a finite set, let $G$ be a simple chordal graph on $V$, and let $g:V\times V\to X$ be an admissible gain. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le K_d$ on every directed edge.
:::

::: {.proof #pf-appe-kll-upper}
Put $s=1/\sqrt{d+2}$ and $c=1/(2s(1+s)^2)$. For $t=|\langle u_i,u_j\rangle|\in[0,1]$, the quartic majorant exceeds $t$ by $c(1-t)(t-s)^2(t+1+2s)$, which vanishes only at $s$ and $1$. The majorant has the form $A_d+B_dt^2-cH_4(t)$, with $H_4(t)=t^4-\frac{6}{d+4}t^2+\frac{3}{(d+2)(d+4)}$. Removing the trace terms from the fourth tensor powers of two unit vectors gives tensors whose inner product is $H_4$ of their correlation. Thus the weighted double sum of $H_4$ is a squared norm.

Comparing coefficients gives $A_d,B_d>0$ and $dA_d+B_d=K_d$. The weighted sum gives $M_1\le A_dM_0+B_dM_2\le K_d$, so [@thm-appe-kll-spherical-transfer] applies. The full proof is checked by the Lean kernel.
:::

## E.8.1.14.2 The Sharp Universal Bound in Dimension Two

::: {.theorem #thm-appe-kll-plane-upper title="The Planar Reconstruction Upper Bound" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_dim_two_le"}
Let $X$ be a two-dimensional real normed space, $V$ a finite set, $G$ a simple chordal graph on $V$, and $g:V\times V\to X$ an admissible gain. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le\frac43$ on every directed edge.
:::

::: {.proof #pf-appe-kll-plane-upper}
Substituting $d=2$ gives $K_2=\frac{2+(2-1)\sqrt{2+2}}{2+1}=\frac43$. Apply [@thm-appe-kll-upper]. The full proof is checked by the Lean kernel.
:::

Let $H=\{z\in\mathbb R^3:z_0+z_1+z_2=0\}$ be the hexagonal plane with the inherited supremum norm $\|z\|=\max_{0\le r<3}|z_r|$. Its unit ball is the intersection of the zero-sum plane with the cube $[-1,1]^3$.

::: {.theorem #thm-appe-kll-hexagon-dim title="Real Dimension of the Hexagonal Plane" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/KLLGap/Hexagon.finrank_pathHexagon"}
$\dim_{\mathbb R}H=2$.
:::

::: {.proof #pf-appe-kll-hexagon-dim}
The projection $z\mapsto(z_0,z_1)$ is a linear isomorphism onto $\mathbb R^2$ with inverse $(a,b)\mapsto(a,b,-a-b)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-kll-plane-tight title="A Finite Chordal Obstruction at Every Positive Planar Tolerance" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/KLLGap/Hexagon.kll_chordal_dim_two_tight"}
Let $\varepsilon>0$ be real. Then $\dim_{\mathbb R}H=2$, and there exist a natural number $n$, a simple chordal graph $G$ on $\operatorname{Fin}(n)=\{i\in\mathbb N:i<n\}$, and a function $g:\operatorname{Fin}(n)\times\operatorname{Fin}(n)\to H$ such that $g(j,i)=-g(i,j)$ for all vertex pairs, $\|g(i,j)+g(j,k)+g(k,i)\|\le1$ on all ordered triangles, and for every potential $u:\operatorname{Fin}(n)\to H$ there is a directed edge $xy$ with $\frac43-\varepsilon<\|g(x,y)+u(x)-u(y)\|$.
:::

::: {.proof #pf-appe-kll-plane-tight}
The dimension follows from [@thm-appe-kll-hexagon-dim]. Choose a natural number $m>16/\varepsilon$ and take the third power of a path on $3m+3$ vertices. The intervals $[i,i+3]$ intersect exactly when distinct vertices are adjacent, so this is an interval graph and hence chordal. The periodic gain from [@thm-appe-three-tree-path-lower] is skew on all vertex pairs and bounds the triangle curls. For every potential, it forces some edge residual to have norm at least $\frac{4m}{3m+4}$. Subtracting this lower bound from $\frac43$ gives $\frac{16}{3(3m+4)}<\varepsilon$, yielding the strict inequality. The full proof is checked by the Lean kernel.
:::

## E.8.1.14.3 Spectral Arithmetic and the High-Dimensional Bound

The quartic slack is small near the equiangular value $s$ and near the parallel value $1$. For $d\ge4$, put $D=d+2$, $q=\sqrt D$, and $L=\lceil\log_2 d\rceil+2$, keeping $s=1/q$ and $c=1/(2s(1+s)^2)$. For a Boolean $b$, define the following quantities.

$$
\begin{aligned}
n&=\begin{cases}2d+1 & d<64,\\ Ld+1 & d\ge64,\end{cases}\\
a&=\lfloor\sqrt{n-1}\rfloor+1,\\
w&=\begin{cases}1/(100nD(n^2+D)) & d<64,\\ 1/(100qa) & d\ge64,\ b=\mathrm{true},\\ 1/(100Da) & d\ge64,\ b=\mathrm{false},\end{cases}\\
\Delta(d,b)&=cw^2\begin{cases}(d-3)/(2D)-2dsw & d<64,\\ 1/(5L) & d\ge64.\end{cases}
\end{aligned}
$$

Here $w$ is the half-width of the correlation band centered at $s$, and $\Delta(d,b)$ is the corresponding Seidel gap.

::: {.theorem #thm-appe-kll-seidel-gap title="An Explicit Gap for Nonsquare and Even-Square Parameters" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_nonsquare_or_even_square"}
Let $d\ge4$ and let $b$ be Boolean. Assume that if $b=\mathrm{false}$, then $d+2$ is nonsquare. Assume also that if $b=\mathrm{true}$, then there is an even natural number $k$ with $k^2=d+2$. Let $X$ have real dimension $d$, let $V$ be a finite set, let $G$ be a simple chordal graph on $V$, and let $g:V\times V\to X$ be an admissible gain. Then $\Delta(d,b)>0$, and there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le K_d-\Delta(d,b)$ on every directed edge.
:::

::: {.proof #pf-appe-kll-seidel-gap}
Join distinct spherical indices when their absolute inner product lies in $[s-w,s+w]$. For a clique of $n$ indices, the signs of the inner products give an integer Seidel matrix $S$ with zero diagonal and off-diagonal entries $\pm1$. The Gram matrix has rank at most $d$ and is close to $I+S/q$. This bounds the sum of squared deviations from $-q$ for a selection of at least $n-d$ eigenvalues of $S$.

For nonsquare $D$, the eigenvalues $\pm q$ are algebraic conjugates with equal multiplicities. The product of nonzero eigenvalues of $S^2-DI$ is a nonzero integer and has absolute value at least $1$. For even integral $q$, rank modulo $2$ bounds the multiplicity of $-q$ by $1$, and the same integer product bound applies to $S+qI$. At the chosen half-width $w$, the bounds on the deviations and on the remaining eigenvalues would make the pertinent product smaller than $1$ in absolute value, ruling out the clique. The Motzkin–Straus inequality bounds the weighted pairs in the band by the clique number. The quartic slack outside the band supplies $\Delta(d,b)$. The arithmetic lower bound $\Delta(d,b)\ge1/(2^{100}q^7)>0$ gives positivity, and [@thm-appe-kll-spherical-transfer] gives the required potential. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-kll-gap-except-seven title="A Uniform Rate for Dimensions at Least Four Other Than Seven" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_of_four_le_ne_seven"}
Let $d\ge4$ and $d\ne7$. Let $X$ have real dimension $d$, let $V$ be a finite set, let $G$ be a simple chordal graph on $V$, and let $g:V\times V\to X$ be an admissible gain. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le K_d-\frac{1}{2^{100}(\sqrt{d+2})^7}$ on every directed edge.
:::

::: {.proof #pf-appe-kll-gap-except-seven}
If $d+2$ is nonsquare or the square of an even integer, apply [@thm-appe-kll-seidel-gap] and its lower bound for the gap. The remaining case is $d+2=k^2$ for an odd natural number $k$. Since $d\ge4$ and $d\ne7$, we have $k\ge5$ and thus $d\ge23$. The dimension-independent chordal reconstruction bound is $4$ by [@thm-appe-chordal-uniform-gain-potential]. For $d\ge18$ the estimate $\sqrt{d+2}\ge447/100$ gives $K_d\ge4+1/10$. Here $\sqrt{d+2}=k$, so $1/10\ge1/(2^{42}k^7)\ge1/(2^{100}k^7)$. The full proof is checked by the Lean kernel.
:::

## E.8.1.14.4 The Gaps in Dimensions Three and Seven and the Uniform Rate

Dimensions $3$ and $7$ correspond to $d+2=5$ and $d+2=9$, respectively. In these dimensions, equiangular tight frames control nearly extremal spherical data. Tightness means the sum of the outer products of the unit vectors is a scalar multiple of the identity. Equiangularity means that distinct directions have the same absolute inner product.

::: {.theorem #thm-appe-kll-gap-three title="An Explicit Gap in Every Three-Dimensional Real Norm" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_dim_three"}
Let $X$ be a three-dimensional real normed space, $V$ a finite set, $G$ a simple chordal graph on $V$, and $g:V\times V\to X$ an admissible gain. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le\frac{1+\sqrt5}{2}-10^{-75}$ on every directed edge.
:::

::: {.proof #pf-appe-kll-gap-three}
Here $K_3=\varphi=(1+\sqrt5)/2$. If the optimal residual exceeds the proposed bound, so does its dual pairing. The spherical slack identity then bounds the total-weight deficit, the fourth harmonic term, and the slack in the pair correlations. After normalizing the weights, correlations with two anchor lines and control of the normal coordinate place most of the mass near the $6$ lines of an exact icosahedral tight frame.

In the norm given by the exact frame, scalar chordal fits and the constraints among frame coordinates give the bound $C=\varphi(1-1/100000)$. The frame transfer uses radius $r=1/2000000$, so the scaled bound $C(1+2r)/(1-2r)$ is at most $(K_3+C)/2$. The out-of-cluster mass estimate and the total-weight deficit allow a tolerance of $10^{-75}$ in this transfer, and $10^{-75}\le(K_3-C)/2$. The original dual pairing is then at most $K_3-10^{-75}$, a contradiction. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-kll-gap-seven title="An Explicit Gap in Every Seven-Dimensional Real Norm" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_dim_seven"}
Let $X$ be a seven-dimensional real normed space, $V$ a finite set, $G$ a simple chordal graph on $V$, and $g:V\times V\to X$ an admissible gain. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le\frac52-\frac{1}{4800^2}$ on every directed edge.
:::

::: {.proof #pf-appe-kll-gap-seven}
Here $K_7=\frac52$. If the weighted sum of absolute inner products is below the target bound, it bounds the optimal residual directly. In the other case, the lower bound on the squared total weight forces the spherical data to have rank $7$. The nearly extremal data supply $28$ anchor lines with absolute correlations near $1/3$. Rounding gives a symmetric integer matrix $T$ with diagonal $3$ and off-diagonal entries $\pm1$. Every entry of $T^2-12T$ is even. The diagonal vanishes by direct calculation, and the squared error bounds every off-diagonal entry in absolute value by strictly less than $2$. Thus $T^2=12T$. The nonzero eigenvalues of $T/3$ are all $4$ and its trace is $28$, so it is the Gram matrix of an exact tight frame.

A localized fourth moment bounds the mass of the near-parallel clusters. Pairwise errors control the within-cluster variance and the centroid Gram matrix. Projection onto the row space of the exact frame gives an invertible linear alignment. In the exact frame norm, a weighted scalar cycle decomposition controls the outgoing contacts and gives the fit bound $\frac52(1-1/300)$. The radial and angular errors share a single spherical slack budget, so the transfer back to the original dual pairing yields the bound $\frac52-1/4800^2$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-kll-uniform-rate title="An Explicit Gap in Every Dimension at Least Three" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_omega_d_neg_seven_halves"}
Let $d\ge3$, let $X$ have real dimension $d$, let $V$ be a finite set, let $G$ be a simple chordal graph on $V$, and let $g:V\times V\to X$ be an admissible gain. Then there exists a vertex potential $p:V\to X$ satisfying $\|R_p(x,y)\|\le K_d-\frac{10^{-75}}{(\sqrt{d+2})^7}$ on every directed edge.
:::

::: {.proof #pf-appe-kll-uniform-rate}
For $d=3$ and $d=7$, we have $\sqrt{d+2}\ge1$, so the amount to subtract is at most $10^{-75}$, and $10^{-75}\le1/4800^2$. Apply [@thm-appe-kll-gap-three] and [@thm-appe-kll-gap-seven], respectively. The remaining dimensions satisfy $d\ge4$ and $d\ne7$, so apply [@thm-appe-kll-gap-except-seven] and $10^{-75}\le2^{-100}$. In each case the potential from the applicable edge bound works. The full proof is checked by the Lean kernel.
:::

The finite planar witnesses show that $\frac43$ is the optimal coefficient across all two-dimensional real norms and finite chordal graphs. The higher-dimensional theorems give a positive amount that can be subtracted. For a specific target norm one can also ask for the exact coefficient. For the regular octagon plane it is $\frac{1+\sqrt2}{2}$. See [@thm-appe-octagon-coefficient].
