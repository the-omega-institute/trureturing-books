# E.8.1.21 The Smallest Three-Row Obstruction in the Integral Unitriangular Group {#sec-appe-integral-u5-three-row-obstruction}

Can one right multiplier move every matrix in a family of pairwise distances at most $6$ into the radius-$3$ ball about the identity? In the integral upper unitriangular group $U_5(\mathbb Z)$ with the word metric of conjugated elementary generators, two rows always fit and three can fail. The witness below admits a common fit on the first superdiagonal. The higher entries impose incompatible parity conditions. This is a group version of the Jung enclosing-radius problem in the preceding two sections. [Real $\ell_1$ Jung constants](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap) · [Sharp real Jung bounds and Schatten separations](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten)

## E.8.1.21.1 Coordinates, generators, and the horizontal lower bound

Use ten integer coordinates in column order for elements of $U_5(\mathbb Z)$. The diagonal entries are all $1$, and the entries below them are all $0$.

$$
\begin{aligned}
\mathbf a(X)&=(a_{12},a_{13},a_{23},a_{14},a_{24},a_{34},a_{15},a_{25},a_{35},a_{45}),\\
X&=\begin{pmatrix}
1&a_{12}&a_{13}&a_{14}&a_{15}\\
0&1&a_{23}&a_{24}&a_{25}\\
0&0&1&a_{34}&a_{35}\\
0&0&0&1&a_{45}\\
0&0&0&0&1
\end{pmatrix}.
\end{aligned}
$$

The tuples correspond bijectively to these matrices. Write $x_{ij},y_{ij}$ for the strictly upper entries of $X,Y$. Matrix multiplication gives

$$
(XY)_{ij}=x_{ij}+y_{ij}+\sum_{i<k<j}x_{ik}y_{kj}\qquad(i<j).
$$

The identity $I$ corresponds to the zero tuple. If $X=I+N$, then the strictly upper triangular matrix $N$ satisfies $N^5=0$, and $X^{-1}=I-N+N^2-N^3+N^4$.

Let $e_i$ be the $i$-th standard column vector and set $E_{ij}=e_i e_j^{\mathsf T}$. A letter is any conjugate in the group of $I+sE_{i,i+1}$, where $1\le i\le4$ and $s\in\{-1,1\}$. Take a column vector $u$ and a row vector $v$ with $u_i=v_{i+1}=1$, with $u$ supported on positions $1$ through $i$ and $v$ supported on positions $i+1$ through $5$. The letters of axis $i$ and sign $s$ are precisely $R_i(s;a,b,c)=I+suv$. The three integer parameters fill, in order, the entries of $u$ before its pivot and then the entries of $v$ after its pivot. The increment $suv$ is a rank-one rectangle.

Indeed, the conjugate $g(I+sE_{i,i+1})g^{-1}$ has this form with $u=ge_i$ and $v=e_{i+1}^{\mathsf T}g^{-1}$. Conversely, for given $u,v$, take

$$
g=\bigl(I+(u-e_i)e_i^{\mathsf T}\bigr)
   \bigl(I-e_{i+1}(v-e_{i+1}^{\mathsf T})\bigr).
$$

The increments in both factors are strictly upper triangular and square to zero. The identities $ge_i=u$ and $e_{i+1}^{\mathsf T}g^{-1}=v$ exhibit the specified $R_i(s;a,b,c)$ as a conjugate. Since $vu=0$, inverting a letter replaces $s$ by $-s$.

These letters generate the whole group. The elementary generators at adjacent positions belong to the generating set, and their powers give $I+tE_{i,i+1}$ for $t\in\mathbb Z$. For $i<k<j$, with $[P,Q]=PQP^{-1}Q^{-1}$, multiplication gives

$$
[I+tE_{ik},I+E_{kj}]=I+tE_{ij}.
$$

Induction on $j-i$ generates every elementary transvection. To eliminate the strictly upper entries in increasing order of $j-i$, right multiply by suitable $I+tE_{ij}$. Each operation changes only column $j$, in row $i$ and the rows above it, so the previously cleared superdiagonals stay zero.

Define $\ell(X)$ as the least length of a word with product $X$, with the empty word giving $I$. Reversing a word and inverting its letters gives $\ell(X^{-1})=\ell(X)$, and concatenation gives subadditivity. Thus $d(X,Y)=\ell(XY^{-1})$ is a metric and $d(XT,YT)=d(X,Y)$. Call $Z$ a common right fit at radius $3$ if every matrix row $X$ satisfies $\ell(XZ)\le3$. Equivalently, $Z^{-1}$ is a common ball center.

Define the horizontal projection $h(X)=(x_{12},x_{23},x_{34},x_{45})$ and its norm

$$
\|X\|_{\mathrm{hor}}=|x_{12}|+|x_{23}|+|x_{34}|+|x_{45}|.
$$

The product rule gives $h(XY)=h(X)+h(Y)$, and the map is onto $\mathbb Z^4$. Its kernel can be cleared using transvections at least two positions above the diagonal, all of which are commutators. Hence the kernel is the commutator subgroup, and $h$ realizes the abelianization.

::: {.theorem #thm-appe-integral-u5-horizontal-bound title="The horizontal $\ell_1$ norm bounds word length from below" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.horiz_l1_le_wordLen"}
For every nonnegative integer $k$ and every $X\in U_5(\mathbb Z)$, if $\ell(X)\le k$, then $\|X\|_{\mathrm{hor}}\le k$.
:::

::: {.proof #pf-appe-integral-u5-horizontal-bound}
A letter of axis $i$ and sign $s$ projects to a signed unit vector of $\mathbb Z^4$ in position $i$. The horizontal projection of a word is the sum of these vectors, each of $\ell_1$ norm $1$. Apply the triangle inequality to a representation with at most $k$ letters. The full proof is checked by the Lean kernel.
:::

## E.8.1.21.2 A common fit for two rows

::: {.theorem #thm-appe-integral-u5-two-row-fit title="Two rows at distance at most six admit a radius-three fit" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.two_rows_admit_length_three_fit"}
Let $X,Y\in U_5(\mathbb Z)$ satisfy $d(X,Y)\le6$. There is a $Z\in U_5(\mathbb Z)$ such that $\ell(XZ)\le3$ and $\ell(YZ)\le3$.
:::

::: {.proof #pf-appe-integral-u5-two-row-fit}
Split a word for $XY^{-1}$ of length at most six after its third letter. If it has fewer than three letters, take the second part to be empty. Call the successive products $P,Q$, so that $XY^{-1}=PQ$ and each part has length at most $3$. Take $Z=Y^{-1}Q^{-1}$. Then $XZ=P$ and $YZ=Q^{-1}$, both of word length at most $3$. The full proof is checked by the Lean kernel.
:::

## E.8.1.21.3 The three-row witness and its difference words

In the given coordinate order, take

$$
\begin{aligned}
\mathbf a(A)&=(0,1,-1,0,1,0,1,1,0,2),\\
\mathbf a(B)&=(0,1,1,0,2,0,-1,4,-1,-2),\\
\mathbf a(C)&=(0,0,0,1,1,3,0,0,0,0).
\end{aligned}
$$

Their horizontal projections are $(0,-1,0,2)$, $(0,1,0,-2)$, and $(0,0,3,0)$, respectively. The horizontal $\ell_1$ distance between each pair is $6$.

::: {.theorem #thm-appe-integral-u5-witness-distances title="The witness rows have pairwise distance at most six" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.three_row_witness_pairwise_dist_le_six"}
The rows $A,B,C$ above satisfy $d(A,B)\le6$, $d(A,C)\le6$, and $d(B,C)\le6$.
:::

::: {.proof #pf-appe-integral-u5-witness-distances}
Each of the three ordered differences has a six-letter representation. Each product below continues onto a second line.

$$
\begin{aligned}
AB^{-1}={}&R_2(-1;0,1,1) R_2(-1;0,0,0) R_4(1;1,0,1)\\
          &{}\cdot R_4(1;0,0,0) R_4(1;0,0,0) R_4(1;1,0,0),\\[2pt]
AC^{-1}={}&R_4(1;1,1,0) R_4(1;0,0,0) R_3(-1;4,-3,0)\\
          &{}\cdot R_3(-1;0,0,0) R_3(-1;0,0,0) R_2(-1;-1,0,0),\\[2pt]
BC^{-1}={}&R_4(-1;1,-4,1) R_4(-1;0,0,0) R_3(-1;4,2,0)\\
          &{}\cdot R_3(-1;0,0,0) R_3(-1;0,0,0) R_2(1;1,0,0).
\end{aligned}
$$

To verify the products, start at the identity and multiply in the indicated order. Right multiplication by a letter $I+suv$ updates the current product $M$ to $M+s(Mu)v$. To compute a difference $D=XY^{-1}$ on the left, solve $DY=X$ in increasing order of $j-i$ using $d_{ij}=x_{ij}-y_{ij}-\sum_{i<k<j}d_{ik}y_{kj}$. The two computations give the same tuples.

$$
\begin{aligned}
\mathbf a(AB^{-1})&=(0,0,-2,0,-1,0,2,-7,1,4),\\
\mathbf a(AC^{-1})&=(0,1,-1,-4,3,-3,1,1,0,2),\\
\mathbf a(BC^{-1})&=(0,1,1,-4,-2,-3,-1,4,-1,-2).
\end{aligned}
$$

The words give the three upper bounds, and [@thm-appe-integral-u5-horizontal-bound] shows that all three distances are exactly $6$. The full proof is checked by the Lean kernel.
:::

## E.8.1.21.4 Horizontal saturation and a parity contradiction

::: {.theorem #thm-appe-integral-u5-witness-obstruction title="The witness rows have no common radius-three fit" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.three_row_witness_no_length_three_fit"}
There is no $Z\in U_5(\mathbb Z)$ for which $\ell(AZ),\ell(BZ),\ell(CZ)$ are all at most $3$.
:::

::: {.proof #pf-appe-integral-u5-witness-obstruction}
Suppose such a $Z$ exists and write $h(Z)=(p,q,r,t)$. Apply [@thm-appe-integral-u5-horizontal-bound] to $AZ,BZ,CZ$ to obtain

$$
\begin{aligned}
|p|+|q-1|+|r|+|t+2|&\le3,\\
|p|+|q+1|+|r|+|t-2|&\le3,\\
|p|+|q|+|r+3|+|t|&\le3.
\end{aligned}
$$

Adding the first two inequalities and using $|q-1|+|q+1|\ge2$ and $|t+2|+|t-2|\ge4$ forces $p=r=0$. The third inequality then gives $q=t=0$.

The three translated rows now have horizontal norm $3$, so each representation of length at most three has exactly three letters. On $AZ$ use the horizontal linear functional $-(x_{23}-x_{45})$, and on $BZ$ use $x_{23}-x_{45}$. Each functional takes value $3$ at its product and at most $1$ on any letter. Each of the three letters must therefore give value $1$. Write $s$ for the entry in position $23$. For $AZ$ we have $s=-1$, and for $BZ$ we have $s=1$. The letters giving equality are of axis two and sign $s$ or of axis four and sign $-s$. The sum in position $23$ forces exactly one axis-two letter and two axis-four letters. For $CZ$, the functional with value $3$ at the product is $x_{34}$. It forces three positive axis-three letters by the same argument.

An axis-four letter has the identity in its upper-left $4\times4$ block. Taking the upper-left $4\times4$ block preserves multiplication of upper triangular matrices. Thus the sole axis-two letter determines entries $13,24,14$ of the product, wherever the letter appears. Those entries are $sa,sb,sab$, respectively, so each of $W=AZ,BZ$ satisfies $W_{14}=sW_{13}W_{24}$. The increments of the axis-three letters occur only in columns four and five. Their product has zero entry in position $13$, so $(CZ)_{13}=0$.

Write $a=z_{13}$, $b=z_{24}$, and $c=z_{14}$. Since $h(Z)=0$, the product rule gives

$$
\begin{aligned}
\bigl((AZ)_{13},(AZ)_{24},(AZ)_{14}\bigr)&=(1+a,1+b,c),\\
\bigl((BZ)_{13},(BZ)_{24},(BZ)_{14}\bigr)&=(1+a,2+b,c),\\
(CZ)_{13}&=a.
\end{aligned}
$$

It follows that $a=0$. Reducing the two product constraints modulo $2$ now gives $c\equiv1+b$ and $c\equiv b\pmod 2$, a contradiction. The full proof is checked by the Lean kernel.
:::

## E.8.1.21.5 The minimum obstruction and general radii

::: {.theorem #thm-appe-integral-u5-minimum-three title="The minimum obstruction has exactly three rows" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.integral_u5_min_obstruction_size_three"}
For every integer $0\le n\le2$, if $X_1,\ldots,X_n\in U_5(\mathbb Z)$ have pairwise distances at most $6$, then there is a $Z\in U_5(\mathbb Z)$ with $\ell(X_iZ)\le3$ for every row. There exist three rows of pairwise distances at most $6$ for which no such $Z$ exists.
:::

::: {.proof #pf-appe-integral-u5-minimum-three}
For zero rows take $Z=I$, which satisfies the vacuous condition. For one row take its inverse, giving product $I$. For two rows apply [@thm-appe-integral-u5-two-row-fit]. By [@thm-appe-integral-u5-witness-distances] and [@thm-appe-integral-u5-witness-obstruction], the three rows $A,B,C$ meet the distance constraint and give an obstruction. Symmetry handles the reversed pairs, and each row has distance zero from itself. The full proof is checked by the Lean kernel.
:::

For general radii and higher dimensions the same mechanism answers the first question completely (`manual derivation`; the part in $U_5(\mathbb Z)$ was also checked with the Lean kernel outside the repositories, is not frozen, and is not counted as Lean-verified): for every $n\ge5$ and every integer $r\ge1$, in the same kind of word metric on $U_n(\mathbb Z)$, a family of rows with pairwise distances at most $2r$ and no common fit of radius $r$ has at least three rows, and three rows suffice. The argument has three steps.

**Two rows always fit.** Let $d(X,Y)\le2r$. Cut a representation of $XY^{-1}$ by at most $2r$ letters in the middle, $XY^{-1}=PQ$, with at most $r$ letters in each of $P$ and $Q$; with $Z=Y^{-1}Q^{-1}$ we get $XZ=P$ and $YZ=Q^{-1}$. This step does not depend on $n$ or $r$.

**A three-row witness in $U_5(\mathbb Z)$.** Take the following three rows, all coordinates not listed being zero:

$$
\begin{aligned}
A_r&:\quad a_{13}=1,\quad a_{23}=-1,\quad a_{24}=1,\quad a_{45}=r-1,\\
B_r&:\quad a_{13}=1,\quad a_{23}=1,\quad a_{24}=2,\quad a_{45}=-(r-1),\\
C_r&:\quad a_{34}=r.
\end{aligned}
$$

Their horizontal projections are $(0,-1,0,r-1)$, $(0,1,0,-(r-1))$ and $(0,0,r,0)$, at pairwise $\ell_1$ distance $2r$, so by [@thm-appe-integral-u5-horizontal-bound] all three distances are at least $2r$. Increments add when letters of the same axis and sign are multiplied: a product of $k$ axis-four letters of sign $s$ can be any $P_4^{k}(s;x,y,z)=I+s\,(x,y,z,k,0)^{\mathsf T}e_5^{\mathsf T}$, and a product of $k$ axis-three letters of sign $s$ can be any $P_3^{k}(s;x,y)=I+s\,(x,y,k,0,0)^{\mathsf T}e_4^{\mathsf T}$, where $k\ge1$ and $x,y,z$ are arbitrary integers; for $k=0$ both denote $I$. Direct multiplication gives

$$
\begin{aligned}
A_rB_r^{-1}&=R_2(-1;0,1,0)\,R_2(-1;0,0,0)\,P_4^{2r-2}(1;0,r-1,0),\\
A_rC_r^{-1}&=P_3^{r}\bigl(-1;r,-(r+1)\bigr)\,R_2(-1;-1,0,0)\,P_4^{r-1}\bigl(1;0,-(r-1),r(r-1)\bigr),\\
B_rC_r^{-1}&=P_3^{r}(-1;r,r-2)\,R_2(1;1,0,0)\,P_4^{r-1}\bigl(-1;0,-2(r-1),r(r-1)\bigr).
\end{aligned}
$$

Each of the three words has $2r$ letters, so all three distances are exactly $2r$.

Suppose $Z$ makes $\ell(A_rZ)$, $\ell(B_rZ)$ and $\ell(C_rZ)$ all at most $r$, and write $h(Z)=(p,q,m,t)$. The horizontal lower bound gives

$$
\begin{aligned}
|p|+|q-1|+|m|+|t+r-1|&\le r,\\
|p|+|q+1|+|m|+|t-(r-1)|&\le r,\\
|p|+|q|+|m+r|+|t|&\le r.
\end{aligned}
$$

Adding the first two and using $|q-1|+|q+1|\ge2$ and $|t+r-1|+|t-(r-1)|\ge2(r-1)$ gives $p=m=0$; the third then gives $q=t=0$. So all three products have horizontal norm $r$, and every representation by at most $r$ letters has exactly $r$ letters. The functional $-x_{23}+x_{45}$ takes the value $r$ on $A_rZ$ and at most $1$ on each letter, so every letter of $A_rZ$ is either an axis-two letter of sign $-1$ or an axis-four letter of sign $1$; by the entry $23$, exactly one of them has axis two. Likewise $B_rZ$ contains exactly one axis-two letter, of sign $1$, the others being axis-four letters of sign $-1$; and the $r$ letters of $C_rZ$ are all axis-three letters of sign $1$. From here the argument is that of the proof of [@thm-appe-integral-u5-witness-obstruction]: axis-four letters have identity upper-left $4\times4$ submatrix, so $W=A_rZ,B_rZ$ satisfy $W_{14}=sW_{13}W_{24}$, where $s$ is the entry $23$ of $W$; the increments of axis-three letters lie in the fourth and fifth columns only, so $(C_rZ)_{13}=0$. Write $a=z_{13}$, $b=z_{24}$, $c=z_{14}$; by $h(Z)=0$ and the multiplication formula,

$$
\begin{aligned}
\bigl((A_rZ)_{13},(A_rZ)_{24},(A_rZ)_{14}\bigr)&=(1+a,1+b,c),\\
\bigl((B_rZ)_{13},(B_rZ)_{24},(B_rZ)_{14}\bigr)&=(1+a,2+b,c),\\
(C_rZ)_{13}&=a.
\end{aligned}
$$

Hence $a=0$, $c=-(1+b)$ and $c=2+b$, that is, $2b=-3$, which has no integer solution. So no such $Z$ exists. For $r=3$ these three rows are not the matrices $A$, $B$, $C$ above, but the mechanism is the same.

**Passing to $U_n(\mathbb Z)$.** Let $n\ge5$, and place $U_5(\mathbb Z)$ in the upper-left corner of $U_n(\mathbb Z)$, with the identity elsewhere. Letters of $U_5$, padded with zeros, are letters of $U_n$; conversely, taking the upper-left $5\times5$ submatrix is a group homomorphism that sends every letter of $U_n$ of axis $i\le4$ to a letter of $U_5$ of the same axis and sign, and every letter of axis $i\ge5$ to $I$. So the embedding does not change word length, and the three distances are still $2r$; if $Z\in U_n(\mathbb Z)$ were a fit of radius $r$ for the three rows, its upper-left $5\times5$ submatrix would be a fit in $U_5(\mathbb Z)$, contradicting the previous step. The same argument shows that, for fixed $r$, the minimum obstruction size does not increase with $n$.

**Smaller $n$.** For $n<5$ the same definitions give the following (`manual derivation`).

For $n=2$ the group is $\mathbb Z$ and word length is the absolute value. For a family of integers at pairwise distance at most $2r$, the maximum minus $r$ is at most the minimum plus $r$, and every integer between these two numbers is a common centre; so there is no obstruction.

For $n=3$ the minimum obstruction has exactly four rows, for every $r\ge1$. Write $X=(x,y,z)=(x_{12},x_{23},x_{13})$, with product $(x,y,z)(x',y',z')=(x+x',y+y',z+z'+xy')$; the letters are $(s,0,s\gamma)$ and $(0,s,s\alpha)$ with arbitrary integers $\alpha,\gamma$. Each letter moves the horizontal projection $(x,y)$ by one step; the coordinate $z$ is central, and changing the parameter of one letter changes the $z$ of a product by an arbitrary integer. Hence $\ell(X)=|x|+|y|$ when $(x,y)\ne(0,0)$. When $(x,y)=(0,0)$ and $z\ne0$, $X$ is not a letter and $X=(1,0,z)(-1,0,0)$, so $\ell(X)=2$.

Three rows always fit. The three horizontal projections are at pairwise $\ell_1$ distance at most $2r$; take their coordinatewise median $m$, which lies on an $\ell_1$ shortest path between each pair of projections, so at most one projection $p$ is at distance $D>r$ from $m$. If there is such a $p$, move $D-r$ steps from $m$ towards $p$ along a shortest path; otherwise stay at $m$. This gives a lattice point $q$ at distance at most $r$ from all three projections. For $r\ge2$ any $Z$ with $h(Z)=-q$ is a fit: a product with non-zero horizontal projection has word length equal to the $\ell_1$ norm of the projection, and a product with zero horizontal projection has word length at most $2$. For $r=1$ a product with zero horizontal projection must equal $I$, so one also needs that at most one row has horizontal projection exactly $q$: if there is such a row, take $Z$ to be its inverse, and otherwise take any $Z$ with $h(Z)=-q$. When the three projections are distinct, the point $q$ above already meets this requirement; when all three coincide, take a neighbour of the common projection instead; when exactly two coincide, take the third projection if it is adjacent to them, and otherwise the midpoint of a shortest path of length $2$ between the two.

Four rows can fail. Take the four rows with horizontal projections $(0,0)$, $(r,r)$, $(r,1-r)$, $(0,1)$, in this order, and $z=0$; the six distances are, in order, $2r$, $2r-1$, $1$, $2r-1$, $2r-1$, $2r$. A point at $\ell_1$ distance at most $r$ from both $(0,0)$ and $(r,r)$ satisfies $x+y=r$, and a point at distance at most $r$ from both $(0,1)$ and $(r,1-r)$ satisfies $x-y=r-1$; together these give $x=r-\tfrac12$, which is not an integer. So no lattice point can serve as horizontal centre, and there is no fit.

For $n=4$ and $r=1$ the minimum obstruction has exactly three rows: $A_1$, $B_1$, $C_1$ all lie in the image of $U_4(\mathbb Z)$, the embedding preserves word length, so they are at pairwise distance $2$ in $U_4(\mathbb Z)$; and a fit in $U_4(\mathbb Z)$ would embed to a fit in $U_5(\mathbb Z)$. For $r\ge2$, two rows always fit and the four-row obstruction of $U_3(\mathbb Z)$ remains an obstruction after embedding, so the minimum obstruction has three or four rows; which of the two is not known.

::: {.problem #prob-appe-integral-u5-larger-dimension-radius title="Integral group fitting in higher dimensions and at general radii"}
The frozen theorem [@thm-appe-integral-u5-minimum-three] gives the minimum obstruction size in $U_5(\mathbb Z)$ for conjugate-elementary word length at fitting radius $3$ and pairwise distance bound $6$; the manual derivation above shows that, when $U_n(\mathbb Z)$ is equipped with the analogous generating set of conjugates of signed adjacent transvections, the minimum obstruction size is three for every $n\ge5$ and every radius $r\ge1$, and four for $n=3$. For $n=4$ and $r\ge2$, is the minimum obstruction size three or four? What are the exact Jung constants of these metrics? More generally, what are the optimal chordal reconstruction constants in non-abelian nilpotent word metrics?
:::
