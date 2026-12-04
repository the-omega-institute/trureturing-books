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

### Can seven columns of one fixed norm exist over every completion?

Squared length $4032$ already obstructs seven columns over the 7-adic field. Change the squared length to $4827$ and keep the same metric $Q=\operatorname{diag}(1,7,7)$. Now every completion admits a solution of the same equations. Write $V_n$ for the space of seven columns $U=(u_1,\ldots,u_7)$ satisfying $u_i^{\mathsf T}Q u_i=n$ and $UU^{\mathsf T}=(7n/3)Q^{-1}$.

::: {.proposition #prop-seven-slot-adelic-shell title="Adelic points on a fixed seven-slot norm shell" status="written-proof" proof="pf-seven-slot-adelic-shell" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426927515" request="https://github.com/the-omega-institute/trureturing-requests/issues/1509"}
For every prime $p\ge17$ and every $n\in\mathbb Q_p^\times$, $V_n(\mathbb Q_p)\ne\varnothing$. For $n=4827$ there are points over the reals and at the other six primes as well, and $V_{4827}(\mathbb Z_p)\ne\varnothing$ for all sufficiently large $p$. Hence $V_{4827}(\mathbb A_{\mathbb Q})\ne\varnothing$.
:::

::: {.proof #pf-seven-slot-adelic-shell}
For $p\ge17$ the nondegenerate ternary form is isotropic modulo $p$. Its null conic has projective coordinates $(1,t,t^2)$ after a change of basis. Choose seven distinct $t_i$ and put $F(T)=\prod_i(T-t_i)$. If all seven $(s-t_i)/F'(t_i)$ belong to one nonzero square class for some $s$, multiply by a common scalar to write them as $h_i^2$. Lagrange interpolation gives $\sum_i t_i^j/F'(t_i)=0$ for $0\le j\le5$, so $\sum_i h_i^2t_i^j=0$ for $0\le j\le4$. The columns $h_i(1,t_i,t_i^2)$ thus have zero norms and all six row inner products vanish. For $p>110000$ take $t_i=0,\ldots,6$. The Weil character-sum bound gives at least $(p-321\sqrt p-896)/128>0$ suitable choices of $s$. A finite quadratic-residue test covers $17\le p\le110000$. [Character-sum bound](https://doi.org/10.1016/j.jnt.2017.11.012) · [Finite prime certificate](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426927515)

This null solution is a smooth starting point. A differential relation among the column length and row Gram equations gives $(B+c_iQ)u_i=0$ for a symmetric $B$. The seven conic points are therefore eigenlines of $Q^{-1}B$. Representatives of any three form a basis, and a fourth has all three coordinates nonzero in that basis, forcing $Q^{-1}B$ to be scalar. The only relation comes from taking the trace. After dropping one redundant equation the Jacobian has rank twelve. For the prescribed $n$ choose $k\ge0$ so that $n'=p^{2k}n\in p\mathbb Z_p$. Multivariate Hensel lifting from the same point gives an element of $V_{n'}(\mathbb Z_p)$. Divide the columns by $p^k$.

At $p=2,3,5,11,13$ the factor $1609$ is a local square, so for $4827=3\cdot1609$ it suffices to realize squared length three. The local construction with two triangles gives seven tight unit columns for $\langle1,A,3A\rangle$, taking $A=1$ at $2,11,13$, $A=105/169$ at three and $A=21/25$ at five. These forms and $Q/3$ have determinant square class three. Both forms are isotropic at each of these places and hence isometric by splitting a hyperbolic plane. At seven, $4827\equiv4\pmod7$, so scale the local unit-length solution. Over the reals use an orthonormal basis and the four unit vertices of a regular tetrahedron. [Two local triangles](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-seven-slot-hasse) · [The 7-adic unit solution](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426828451)

To obtain integral points at almost all primes, introduce the homogenizing coordinate $h$ and multiply the fixed right sides by $h^2$. The smooth rational point above at $h=0$ in $\mathbb P^{21}$ lies on a unique geometrically irreducible component of dimension nine, defined over $\mathbb F_p$. All twelve equations have zero $h$ derivative there, giving a tangent direction with $dh\ne0$. The component therefore meets $h\ne0$. Removing $h=0$ and the zero set of a Jacobian minor of order twelve that is nonzero at the starting point discards bounded-degree loci of dimension at most eight. The Lang–Weil estimate gives $p^9+O(p^{17/2})$ points on the component and the removed loci have $O(p^8)$ points, with constants independent of $p$. Thus for all sufficiently large $p$ a smooth point remains in the chart $h=1$, where it lifts to an integral point. [Lang–Weil theorem](https://doi.org/10.2307/2372655)
:::

Rational solvability of the shell of squared length $4827$ and the possibility of a Brauer–Manin obstruction on it remain open. When the squared length may vary, seven is the sole remaining frame size. Its rational solvability determines the number of real components at half retention with rational representatives. [Real components and rational representatives](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-half-retention-field)
