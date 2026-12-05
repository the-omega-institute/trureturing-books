# J.3.2 Three-dimensional integer tight frames and seven-slot rational projections {#sec-ternary-integer-tight-frames}

Each of the seven slots must carry weight $3/7$ in the three-dimensional image of the projection. A rational projection gives its image a rational basis. The Gram matrix of that basis determines how to measure lengths. We first classify the sizes of integer frames for the ordinary dot product, then use the seven equal weights to determine which other metric to consider. [Origin of the seven-slot problem](appendix-j-s03-s01-klein64-arithmetic-index.md#sec-klein64-arithmetic-index)

## How many slots can the standard dot product support?

Put $m$ integer columns $u_j$ in a matrix $U$ and let their common squared length be $n>0$. Every direction receives the same sum of squared projections precisely when $UU^{\mathsf T}=(mn/3)I_3$. The three rows must therefore be orthogonal and have the same length. For example, the four tetrahedral columns $(\pm1,\pm1,\pm1)$ with sign product one give second moment $4I_3$. At seven columns the obstruction already appears in the row sums of squares modulo eight.

::: {.theorem #thm-ternary-integer-frame-cardinalities title="Cardinalities of three-dimensional integer tight frames" status="written-proof" proof="pf-ternary-integer-frame-cardinalities" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426221522" request="https://github.com/the-omega-institute/trureturing-requests/issues/1499"}
For $m\ge3$, a tight frame of $m$ nonzero integer vectors of equal length exists in standard Euclidean three-space if and only if $m\notin\{5,7,10,13\}$. Columns may repeat.
:::

::: {.proof #pf-ternary-integer-frame-cardinalities}
Divide out every power of two common to all entries. If $4\mid n$, every coordinate would be even, since three squares can sum to zero modulo four only when all are even. This leaves three residue classes.

Suppose $n\equiv1\pmod4$. Each column has one odd entry. Write $G_i$ for the columns whose odd entry lies in row $i$, set $K_i=|G_i|$, and put $k=(n-1)/4\bmod2$. For $i\ne j$ set $e_{ij}=\sum_{a\in G_j}u_{ia}/2\bmod2$. Dividing the dot product of rows $i,j$ by two and reducing modulo two gives $e_{ij}=e_{ji}$. An odd square is one modulo eight, so the two even entries in a column, after division by two, sum to $k$ modulo two. Summing over $G_i$ gives $\sum_{j\ne i}e_{ji}=kK_i\bmod2$. The squared length of row $i$ is therefore $K_i+4\sum_{j\ne i}e_{ij}\equiv nK_i\pmod8$. Tightness and oddness of $n$ give $K_i\equiv3m\pmod8$. For $m=5,7,10,13$ the respective lower bounds on the sum of the three $K_i$ are $21,15,18,21$, each greater than $m$.

Suppose $n\equiv2\pmod4$. Each column has one even entry. Let $N_i$ count the columns whose even entry lies in row $i$. Orthogonality of the other two rows makes $N_i$ even, so $m$ is even. For $m=10$ the even entries in all columns have the same square modulo eight, either zero or four, as determined by $n$. Thus row $i$ gives $10-N_i\equiv10n/3\equiv4\pmod8$. Each $N_i$ is at least six, too many for ten columns. Finally, if $n\equiv3\pmod4$, all three coordinates $x,y,z$ are odd, whence $xy+xz+yz\equiv3\pmod4$ for each column. Summing the three row dot products gives $4\mid m$, excluding all four exceptional sizes.

For the constructions, repeat the standard orthogonal basis for multiples of three and take one or two tetrahedra for four or eight. For eleven columns use the following multiplicities.

| Column | $(3,0,0)$ | $(1,2,-2)$ | $(1,-2,2)$ | $(1,-2,-2)$ | $(2,1,2)$ | $(2,2,1)$ |
|---|---:|---:|---:|---:|---:|---:|
| Multiplicity | 2 | 2 | 2 | 3 | 1 | 1 |

Multiplication gives $n=9$ and $UU^{\mathsf T}=33I_3$. For sixteen, take each of the four sign choices $(1,\pm2,\pm2)$ three times and take $(3,0,0)$ four times. This gives $n=9$ and $UU^{\mathsf T}=48I_3$. Appending any number of copies of the triple $3e_1,3e_2,3e_3$ covers every $11+3r$ and $16+3r$ for $r\ge0$. [Complete proof](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426221522)
:::

Casazza, Lynch, Tremain and Woodland excluded five columns in Corollary 4.13 of *Integer Frames*. Problem 4.14 asks about sizes including seven, ten and eleven, and separately about the requirement that any three columns be linearly independent. The classification above answers the first question. [Original paper, page 10](https://arxiv.org/pdf/1307.4328#page=10)

## Which rational metric remains for seven slots?

::: {.proposition #prop-seven-slot-ternary-metric title="An integer metric for unrestricted seven-slot projections" status="written-proof" proof="pf-seven-slot-ternary-metric" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426116584" request="https://github.com/the-omega-institute/trureturing-requests/issues/1500"}
Let $Q=\operatorname{diag}(1,7,7)$. A rational orthogonal projection of size seven with constant diagonal $3/7$ exists if and only if there are a positive integer $n$ and an integer matrix $U$ with seven columns satisfying
$$u_j^{\mathsf T}Qu_j=n,\qquad UU^{\mathsf T}=\frac{7n}{3}Q^{-1}.$$
Such columns give a projection $P=3U^{\mathsf T}QU/(7n)$.
:::

::: {.proof #pf-seven-slot-ternary-metric}
Given $P$, its trace gives rank three. Multiply the dot product on its rational image by $7/3$ to obtain a positive definite ternary form $q$. Each $Pe_j$ has unit length for this form. In any rational basis let $V$ be their coordinate matrix and $G$ the matrix of $q$. Since $P^2=P=P^{\mathsf T}$, the frame operator for the original dot product is the identity on the image, giving $VV^{\mathsf T}=(7/3)G^{-1}$.

If $q$ is anisotropic at an odd prime $p$, diagonalize it locally into a unit block and a block with coefficients $p$ times units. Each nonempty block must remain anisotropic on reduction, since Hensel's lemma would lift any nonzero zero of its nondegenerate residue form. A nondegenerate ternary form over the residue field always has a nonzero zero, so the $p$-multiple block is nonempty. The valuation of the first block on a nonzero input is twice the minimum valuation of its coordinates. For the second block, add one. The different parities imply that every unit vector has integral coordinates. For a diagonal coefficient $p\epsilon$, tightness makes the row sum of squares $7/(3p\epsilon)$, which is integral only when $p=7$.

The even Clifford quaternion algebra determines the similarity class of a ternary form and ramifies exactly where the form is anisotropic. Positive definiteness and parity of the ramification set leave $\{\infty,2\}$ and $\{\infty,7\}$. The corresponding quaternion algebras are $(-1,-1)$ and $(-1,-7)$, with pure quaternion norms $I_3$ and $Q$, respectively. Change rational basis by this similarity and clear one common denominator for all columns. The scale enters the common squared norm $n$. The preceding theorem excludes the standard metric for seven columns. Conversely, substitution in the displayed formula gives $P^{\mathsf T}=P$, $P^2=P$, and diagonal entries $3/7$. [Ternary forms and quaternions](https://doi.org/10.1007/978-3-030-56694-4_5) · [Ramification classification](https://doi.org/10.1007/978-3-030-56694-4_14) · [Reduction to integer frames](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426116584)
:::

### Which frame sizes occur at one fixed squared length?

Extending the seven columns to $m$ gives the tightness equation $3UU^{\mathsf T}=mnQ^{-1}$. The coefficient seven in the metric also constrains the size of the frame.

::: {.proposition #prop-twisted-ternary-frame-cardinalities title="Frame sizes for the twisted metric at squared norm 4032" status="written-proof" proof="pf-twisted-ternary-frame-cardinalities" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426771064" request="https://github.com/the-omega-institute/trureturing-requests/issues/1506"}
For $m\ge1$ and $Q=\operatorname{diag}(1,7,7)$, the existence of an integer tight frame of $m$ columns of equal positive squared length implies $7\mid m$. At squared length $n=4032$, such a frame exists if and only if $7\mid m$ and $m\ge14$.
:::

::: {.proof #pf-twisted-ternary-frame-cardinalities}
Divide out any common factor of all entries. If $49\mid n$, then $x^2+7(y^2+z^2)=n$ first gives $7\mid x$. Since $-1$ is a nonsquare modulo seven it also gives $7\mid y,z$, a contradiction. If $7\nmid n$, the equation $21\sum y_j^2=mn$ gives $7\mid m$. If $v_7(n)=1$, every $x_j$ is divisible by seven, so $3\sum x_j^2=mn$ again gives $7\mid m$.

In the table $(t,y,z)$ denotes the column $(7t,y,z)$. Take all independent sign changes, retaining one of each pair of opposite columns. Multiplicities apply to the entire orbit. Finally multiply every column of the fourteen-slot frame by four.

| Slots | Generating triples $(t,y,z)$ with multiplicities | Diagonal of $UU^{\mathsf T}$ |
|---|---|---|
| $14$ | $(0,6,0),(0,0,6),(2,2,2),(1,5,2),(1,2,5)$ | $(18816,2688,2688)$ |
| $21$ | $2\times(9,0,3),(6,0,18),(5,20,1),(4,20,8),(2,8,22),(0,24,0),2\times(0,0,24)$ | $(28224,4032,4032)$ |

A triple with $e$ nonzero coordinates contributes $2^{e-1}$ columns and its cross terms cancel in pairs. The values of $7t^2+y^2+z^2$ are $36$ in the first row and $576$ in the second, giving $n=4032$ in both frames after scaling. These frames can therefore be concatenated. Every integer $r\ge2$ has the form $2a+3b$ for nonnegative integers $a,b$, so this realizes every $m=7r$ in the stated range.

It remains to exclude seven slots at this squared length. Since $v_7(4032)=1$, every $x_j$ is divisible by seven and the $y_j^2+z_j^2$ have one common nonzero residue. In $\mathbb F_{49}=\mathbb F_7[i]$ with $i^2=-1$, divide the seven elements $y_j+iz_j$ by the first. The resulting norm-one elements have squares in $\{1,-1,i,-i\}$. Their squares sum to zero by orthogonality and equal length of the two planar rows. For both coefficients the positive and negative counts differ by a multiple of seven. If both differences were zero the total number of terms would be even. Thus all seven squares coincide and the first makes them one. The planar columns lie on one line modulo seven, so all $s_j=-z_1y_j+y_1z_j$ are divisible by seven. Yet $\sum s_j^2=(n/3)(y_1^2+z_1^2)$ has valuation one, a contradiction. [Proof for the fixed norm shell](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426771064)
:::

### Which squared lengths admit a seven-slot frame over every completion?

Squared length $4032$ already obstructs seven columns over the 7-adic field. With the metric $Q=\operatorname{diag}(1,7,7)$ fixed, the allowable norms are determined by two finite places and the sign at infinity. Write $V_n$ for the space of seven columns $U=(u_1,\ldots,u_7)$ satisfying $u_i^{\mathsf T}Qu_i=n$ and $UU^{\mathsf T}=(7n/3)Q^{-1}$.

::: {.proposition #prop-seven-slot-adelic-shell title="Local square classes for a seven-slot norm shell" status="written-proof" proof="pf-seven-slot-adelic-shell" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7427191735" request="https://github.com/the-omega-institute/trureturing-requests/issues/1509"}
For $n\in\mathbb Q^\times$, the shell $V_n$ has an adelic point exactly when $n>0$, $n/3$ is a square in $\mathbb Q_2$ and $n$ is a square in $\mathbb Q_7$. At every other prime $p$ all nonzero $p$-adic norms occur. The least positive integer satisfying the rational local conditions is $11$, and the least positive multiple of three satisfying them is $51$.
:::

::: {.proof #pf-seven-slot-adelic-shell}
For $p\ge17$ the nondegenerate ternary form is isotropic modulo $p$. Its null conic has projective coordinates $(1,t,t^2)$ after a change of basis. Choose seven distinct $t_i$ and put $F(T)=\prod_i(T-t_i)$. If all seven $(s-t_i)/F'(t_i)$ belong to one nonzero square class for some $s$, multiply by a common scalar to write them as $h_i^2$. Lagrange interpolation gives $\sum_i t_i^j/F'(t_i)=0$ for $0\le j\le5$, so $\sum_i h_i^2t_i^j=0$ for $0\le j\le4$. The columns $h_i(1,t_i,t_i^2)$ thus have zero norms and all six row inner products vanish. For $p>110000$ take $t_i=0,\ldots,6$. The Weil character-sum bound gives at least $(p-321\sqrt p-896)/128>0$ suitable choices of $s$. A finite quadratic-residue test covers $17\le p\le110000$. [Character-sum bound](https://doi.org/10.1016/j.jnt.2017.11.012) · [Finite prime certificate](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426927515)

This null solution is a smooth starting point. A differential relation among the column length and row Gram equations gives $(B+c_iQ)u_i=0$ for a symmetric $B$. The seven conic points are therefore eigenlines of $Q^{-1}B$. Representatives of any three form a basis, and a fourth has all three coordinates nonzero in that basis, forcing $Q^{-1}B$ to be scalar. The only relation comes from taking the trace. After dropping one redundant equation the Jacobian has rank twelve. For the prescribed $n$ choose $k\ge0$ so that $n'=p^{2k}n\in p\mathbb Z_p$. Multivariate Hensel lifting from the same point gives an element of $V_{n'}(\mathbb Z_p)$. Divide the columns by $p^k$.

At $p=3,11$, take six distinct conic parameters directly over the local field of characteristic zero. Five weights $c/F'(t_i)$ can be chosen as squares and the sixth as a sum of two nonzero squares, giving seven columns. At $p=5,13$, take three distinct null lines with representatives $v_j$ and pair $v_j,\sqrt{-1}\,v_j$ on each, giving zero row Gram. A self-adjoint operator preserving the three lines has the same eigenvalue on each, since any two have nonzero inner product. Thus the six-column constraints have just the trace relation. Choose a seventh column of norm $n$, scale it sufficiently small, adjust the six column norms and their row Gram by the local inverse function theorem, and undo the scaling. This covers every odd prime except seven. [Small odd primes, nodes and weights](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7427010881)

At seven, scale to integral primitive columns. If $v_7(n)=1$, the preceding count in $\mathbb F_{49}$ contradicts the row second moment. If $49\mid n$, each first coordinate $x_i$ is divisible by seven and, since $-1$ is a nonsquare modulo seven, so are $y_i,z_i$. A primitive solution therefore has unit norm, and $n\equiv x_i^2\pmod7$ makes it a 7-adic square. Conversely, the smooth solution of squared length one can be scaled to any nonzero square. [The 7-adic unit solution](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426828451)

At two, let $P$ be the seven-slot projection, $d=3/7$, and $L$ the saturated integral lattice in its image. The Smith factors of the lattice give the integrality of $2P$, and the exact denominator of $P$ is two. Indeed, if $P$ were integral, every row of $E=I-P$ modulo two would have weight four. The complementary adjacency matrix $J+I+E\bmod2$ would be 2-regular and idempotent. Each cycle would then be a triangle, an impossibility on seven vertices. The rows of $2P$ modulo two instead generate a two-dimensional code whose three nonzero words each have weight four. Across any two basis words, the pairs $10,01,11$ occur twice each and $00$ once. [Smith factors and the denominator bound](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7427090089)

Let $j$ be the slot with pair $00$. Then $w=Pe_j$ is integral with $w\cdot w=d$, so $L=\mathbb Z_2w\perp N$ and every vector of $N$ has zero $j$th coordinate. Its Gram matrix is $2H$ for an even unimodular binary form $H$. Scaling the dot product on $L$ by $1/d$ gives $Q/n$, hence $n$ has the square class of $\det H$, which is three or seven modulo eight. In the latter case $H$ splits, giving an integral isotropic basis $u,v$ of $N$ with $u\cdot v=2b$ for a unit $b$. The projection diagonals give $u_i v_i=bd(1-(w_i/d)^2)$. For $i\ne j$ with $u_i$ even, $v_i$ is odd, forcing $w_i/d$ odd and hence $8\mid u_i$. Since $u_j=0$ and $u$ has four odd coordinates, $u\cdot u\equiv4\pmod8$, a contradiction. Only the square class of three remains. The two-triangle construction realizes squared length three at two, as its unit metric $\langle1,1,3\rangle$ and $Q/3$ are isotropic of the same determinant square class. Over the reals positive definiteness requires $n>0$, when an orthonormal basis and four unit tetrahedral vertices supply a solution. [Dyadic square class](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7427191735) · [Local triangles](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-seven-slot-hasse)

To obtain integral points at almost all primes, introduce the homogenizing coordinate $h$ and multiply the fixed right sides by $h^2$. The smooth rational point above at $h=0$ in $\mathbb P^{21}$ lies on a unique geometrically irreducible component of dimension nine, defined over $\mathbb F_p$. All twelve equations have zero $h$ derivative there, giving a tangent direction with $dh\ne0$. The component therefore meets $h\ne0$. Removing $h=0$ and the zero set of a Jacobian minor of order twelve that is nonzero at the starting point discards bounded-degree loci of dimension at most eight. The Lang–Weil estimate gives $p^9+O(p^{17/2})$ points on the component and the removed loci have $O(p^8)$ points, with constants independent of $p$. Thus for all sufficiently large $p$ a smooth point remains in the chart $h=1$, where it lifts to an integral point. [Lang–Weil theorem](https://doi.org/10.2307/2372655)
:::

For positive integers the allowed 2-adic square class has density $1/6$ and the allowed 7-adic class has density $7/16$. The Chinese remainder theorem gives their joint density $7/96$. The squared lengths $11,51,4827$ all satisfy the criterion. Existence of a rational point on these shells and the possibility of a Brauer–Manin obstruction remain open. When the squared length may vary, seven is the sole remaining frame size. Its rational solvability determines the number of real components at half retention with rational representatives. [Real components and rational representatives](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-half-retention-field)

### How can four given columns be completed?

The local criterion uses the squared length. Four chosen rational directions supply additional geometric data. Let $q=\operatorname{diag}(1,7,7)/n$, and let $v_1,\ldots,v_4$ be rational $q$-unit columns. The three missing columns must have frame operator
$$T=\tfrac73I-\sum_{i=1}^4 v_iv_i^{\mathsf T}q.$$
This operator is self-adjoint for $q$ and has trace three. Put $S=\operatorname{tr}((T-I)^2)/2$ and $C=\det(T-I)/2$.

::: {.proposition #prop-seven-slot-genus-four-completion title="Rational completions of four fixed columns" status="written-proof" proof="pf-seven-slot-genus-four-completion" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7428177265" request="https://github.com/the-omega-institute/trureturing-requests/issues/1520"}
If $T$ is positive definite with simple spectrum and $C\ne0$, these four columns admit only finitely many ordered rational completing triples. The three signed inner products $(x,y,z)$ of each triple lie on the affine part of the smooth genus-four curve
$$x^2+y^2+z^2=S,\qquad xyz=C.$$
Its Jacobian is isogenous over $\mathbb Q$ to $E_0\times E_1^3$, where
$$E_0:\ V^2=(Su-1)^2-4C^2u^3,\qquad E_1:\ V^2=Su^2-1-2Cu^3.$$
For each affine rational point, a square test in a separable cubic algebra decides whether its Gram matrix gives a completion. Every rational seven-slot solution can be reordered to give a slice satisfying these hypotheses.
:::

::: {.proof #pf-seven-slot-genus-four-completion}
Let $X$ be the matrix of the missing columns and $B=X^{\mathsf T}qX$. Since $XX^{\mathsf T}q=T$, the matrix $X$ is invertible and $TX=XB$. The diagonal of $B$ is one. Its three off-diagonal entries $x,y,z$ give characteristic polynomial $t^3-(x^2+y^2+z^2)t-2xyz$ for $B-I$. Comparing with $T-I$ gives the curve equations.

In projective coordinates $[x:y:z:w]$ the two surfaces have equations $x^2+y^2+z^2=Sw^2$ and $xyz=Cw^3$. Simple spectrum gives $S^3-27C^2\ne0$. On the affine chart, dependent gradients would force $x^2=y^2=z^2$, contradicting the discriminant condition. At each of the six geometric points at infinity, exactly one of $x,y,z$ vanishes and the two gradients are independent. This smooth complete intersection of type $(2,3)$ is connected over an algebraic closure, hence geometrically integral. Adjunction gives canonical bundle $\mathcal O(1)$ of degree six, hence genus four. Faltings' theorem gives finitely many rational points. An effective height bound for enumerating them would require further information. [Faltings' theorem](https://doi.org/10.1007/BF01388432)

The two elliptic cubics have discriminants $16C^2(S^3-27C^2)$ and $4(S^3-27C^2)$, respectively, and each model has a rational point at infinity. Put $u=1/x$. Both $(u,(y-z)/x)$ and $(-u,(y+z)/x)$ lie on $E_1$. Conversely points $(u,v),(-u,h)\in E_1$ with $u\ne0$ give $x=1/u$, $y=(h+v)/(2u)$ and $z=(h-v)/(2u)$. Cycling the three coordinates gives three maps to $E_1$, and $(1/x^2,(y^2-z^2)/x^2)$ gives a map to $E_0$. These maps extend over the smooth projective curve. Write $\omega=dx/[2x(y^2-z^2)]$. Differentiating the two curve equations shows that $\omega$ is invariant under cyclic permutation. The pullbacks of $du/V$ from $E_0$ and the three copies of $E_1$ are $-4\omega$, $-2(y+z)\omega$, $-2(z+x)\omega$ and $-2(x+y)\omega$, respectively. Their coefficients are an invertible linear combination of $1,x,y,z$. The complete intersection lies in no plane, so the four regular differentials are independent. The resulting map on Jacobians induces an isomorphism on differentials and is therefore an isogeny.

Construct $B$ from a candidate triple of inner products. Its characteristic polynomial agrees with that of $T$ and has simple roots, so an invertible rational $L$ satisfies $TL=LB$. Self-adjointness of $T$ makes $L^{\mathsf T}qL$ commute with $B$. The centralizer of $B$ is the separable cubic algebra $\mathbb Q[B]$, whose matrices are symmetric. Thus the completions are exactly $X=LF$ with $F\in\mathbb Q[B]$ and $F^2=(L^{\mathsf T}qL)^{-1}B$. This gives both $X^{\mathsf T}qX=B$ and $XX^{\mathsf T}q=T$. An invertible element in this product of number fields has at most eight square roots.

Finally, in any rational seven-slot solution keep the dyadic central slot and one slot from each of two different planar residue classes as the last three columns. They are independent. Their three inner products are nonzero at seven. At two the inner products with the central column are even, and the third has valuation $-1$. Thus $C\ne0$ and the three magnitudes cannot coincide. Strict arithmetic-geometric mean gives $S^3>27C^2$, so $T$ is positive definite with simple spectrum. Finiteness holds for each fixed choice of four columns. Existence over all such choices remains open. [Dyadic independence](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7427678370) · [Nonvanishing at seven](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7428052020) · [Slice proof](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7428177265)
:::

## Four roots at the vertices of a tetrahedron

Take the inner products of $(x,y,z)$ with the four cube corners $(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)$, in that order, and call the results $r_1,r_2,r_3,r_4$. The corners form a regular tetrahedron. Permuting its vertices gives the same four-point action that appears among the eight slots. The roots retain the signs of the correlations. For example, $x=(r_1+r_2)/2$. [The four-point action on the slots](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-octant-holonomy)

::: {.proposition #prop-seven-slot-quartic-cover title="The quartic splitting cover and its full real automorphism group" status="written-proof" proof="pf-seven-slot-quartic-cover" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7428904496" request="https://github.com/the-omega-institute/trureturing-requests/issues/1528"}
Suppose $S>0,\ C\ne0,\ S^3>27C^2$. Put $L=x^2y^2+y^2z^2+z^2x^2$. The correlation curve over the $L$-line is the degree-$24$ splitting cover of the quartic
$$s^4-2Ss^2-8Cs+S^2-4L.$$
Its group $S_4$ acts by permuting the vertices. These $24$ transformations are also all the real algebraic automorphisms of the smooth projective curve.
:::

::: {.proof #pf-seven-slot-quartic-cover}
Expanding $\prod_i(s-r_i)$ gives the quartic. Conversely, taking half the sum of $r_1$ with each of the other roots recovers $x,y,z$. The function field is the splitting field, and coordinate permutations and even sign changes already give $24$ permutations of the roots. The three finite critical points are the distinct roots of $s^3-Ss-2C$. Two equal critical values would give a quartic with two double roots. The vanishing cubic coefficient would then force it to be $(s^2-a^2)^2$, contrary to $C\ne0$. The three finite branch values each exchange two roots. Infinity gives a four-cycle.

By adjunction the given embedding is canonical. Its unique quadric is the zero locus of $Q=x^2+y^2+z^2-Sw^2$. The finite group of real automorphisms preserves this Lorentz form projectively and hence acts on the hyperboloid $Q=-1,\ w>0$. Sum any orbit and normalize the resulting future timelike vector to obtain a common fixed point. The even sign changes fix only the $w$-axis there, so each automorphism has a representative $(v,w)\mapsto(Av,w)$ with $A\in O(3)$. Write $p(v)=v_1v_2v_3$. The complete intersection ideal gives
$$p(Av)-Cw^3=\lambda\bigl(p(v)-Cw^3\bigr)+(b\cdot v+d w)Q.$$
Comparison of the $w^2v_i,\ wv_i^2,\ w^3$ coefficients gives $b=d=0$ and $\lambda=1$. Thus $A$ preserves the union of the three coordinate planes and is a signed permutation matrix with sign product one. [Proof of the quartic cover](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7428904496)
:::

The four roots record inner products. Recovering the columns also requires signs on the three eigendirections of the remaining operator $T$. Fixing the determinant of the three columns allows any two of those signs to change together.

::: {.proposition #prop-seven-slot-oriented-quartic-cover title="The degree-96 cover of oriented completions" status="written-proof" proof="pf-seven-slot-oriented-quartic-cover" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7428923752" request="https://github.com/the-omega-institute/trureturing-requests/issues/1528"}
Let $T$ be invertible and self-adjoint with simple spectrum, and let $C\ne0$. Over an algebraically closed field of characteristic zero, the curve $Y$ of three-column completions with a fixed determinant has genus thirteen. Its map to the correlation curve is an unramified cover of degree four. Its map to the $L$-line has degree $96$ and geometric deck group $V_4\times S_4$.
:::

::: {.proof #pf-seven-slot-oriented-quartic-cover}
Let $a,b,c$ be the roots of $f(s)=s^3-Ss-2C$. Over the $x$-line the correlation curve adjoins $y\pm z$, the square roots of $g_\pm=S-x^2\pm2C/x$. Use eigencoordinates for $T$ and write $B$ for the Gram matrix minus the identity, with $B_{23}=x$. The adjugate formula gives $(a^2-x^2)/f'(a)$ as the first diagonal entry of the spectral projection for $a$. Choosing its square root recovers a unit eigenvector from the first column of that projection. Repeat for $b$. The orientation determines the third eigenvector. Thus an oriented completion also adjoins the square roots of $a^2-x^2$ and $b^2-x^2$.

The four square classes have odd valuations on $\{0,a,b,c\},\{0,-a,-b,-c\}$ in either order, then on $\{\pm a\},\{\pm b\}$. These four support vectors are independent. The resulting degree-sixteen cover has seven branch points of inertia order two. Riemann–Hurwitz gives $2g(Y)-2=16(-2+7/2)=24$. Each of the seven points already ramifies on the correlation curve, so the relative fourfold cover is unramified. Left multiplication by orientation-preserving isometries commuting with $T$ gives the group $V_4$ of even sign changes on the eigendirections. Right multiplication by orientation-preserving signed permutation matrices gives $S_4$, acting faithfully on the four roots. These actions commute and intersect trivially. Their product has order $4\cdot24$, the degree of the cover. [Proof for oriented completions](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7428923752)
:::

Multiplying $x,y,z$ by $S/C$ makes the right side of both curve equations equal to $t=S^3/C^2$. This one-parameter model also determines how far one must extend its function field to obtain a generic point with affine coordinates.

::: {.proposition #prop-seven-slot-generic-quartic-degree title="Least degree of a generic affine point" status="written-proof" proof="pf-seven-slot-generic-quartic-degree" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7428809250" request="https://github.com/the-omega-institute/trureturing-requests/issues/1528"}
Let $t$ be an indeterminate over $\mathbf Q$. The smooth projective model of $x^2+y^2+z^2=xyz=t$ has index two over $\mathbf Q(t)$. The least extension degree over which it has an affine point is four.
:::

::: {.proof #pf-seven-slot-generic-quartic-degree}
Choose an ordering in which $t<0$. Every odd-degree extension embeds into a real closure for this ordering. The affine equations have no solution there, and the points at infinity require $\sqrt{-1}$. A quadratic constant extension supplies a point at infinity, so the greatest common divisor of the closed point degrees is two.

Write $k=\mathbf Q(t)$. The elliptic factor $E_1:Y^2=X^3+tX^2-4t^2$ has $E_1(k)=0$. Its invariants $c_4=16t^2,\ \Delta=256t^4(t-27)$ give minimal fibers of types $\mathrm{IV},\mathrm I_1,\mathrm I_1^*$ at $0,27,\infty$. The rational elliptic surface has geometric Picard number ten, so the Shioda–Tate formula gives rank $10-2-2-5=1$ over $\overline{\mathbf Q}(t)$. Torsion injects into the component groups of both additive fibers, of relatively prime orders three and four. Complex conjugation negates the nonzero section $(0,2it)$, so the torsion-free rank-one group has no nonzero invariant. [Fibers and ranks of elliptic surfaces](https://arxiv.org/abs/0907.0298)

In a quadratic extension, each of the three cyclic elliptic images of an affine point must sum with its conjugate to zero. Their horizontal coordinates $-2t/x,-2t/y,-2t/z$ all belong to $k$, which would give an affine point over $k$. For a degree-four example, set $z=1$. Then $(x+y)^2=3t-1$ and $(x-y)^2=-t-1$. These square classes have distinct simple zeros, so their square roots generate a biquadratic extension of degree four. [Function-field proof](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7428809250)
:::
