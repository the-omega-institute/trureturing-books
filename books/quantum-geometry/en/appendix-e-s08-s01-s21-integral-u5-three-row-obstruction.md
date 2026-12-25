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

For $n=4$ and $r=1$ the minimum obstruction has exactly three rows: $A_1$, $B_1$, $C_1$ all lie in the image of $U_4(\mathbb Z)$, the embedding preserves word length, so they are at pairwise distance $2$ in $U_4(\mathbb Z)$; and a fit in $U_4(\mathbb Z)$ would embed to a fit in $U_5(\mathbb Z)$. For $r\ge2$ the minimum obstruction has exactly four rows: the four-row obstruction of $U_3(\mathbb Z)$ remains an obstruction after embedding, and any three rows fit. The derivation of the last claim has three steps (`manual derivation`).

**Word length in $U_4(\mathbb Z)$.** Write an element as $X=[x_{12},x_{23},x_{34};\,x_{13},x_{24},x_{14}]$; the first three entries form the horizontal projection and the last three are called the deep coordinates. The product adds horizontal projections, and

$$
\begin{aligned}
(XY)_{13}&=x_{13}+y_{13}+x_{12}y_{23},\qquad (XY)_{24}=x_{24}+y_{24}+x_{23}y_{34},\\
(XY)_{14}&=x_{14}+y_{14}+x_{12}y_{24}+x_{13}y_{34}.
\end{aligned}
$$

The letters of axes $1$, $2$, $3$ are $[s,0,0;\,sb,0,sc]$, $[0,s,0;\,sa,sb,sab]$ and $[0,0,s;\,0,sb,sa]$, with $s=\pm1$ and arbitrary integers $a,b,c$. Letters of axis $1$ multiply by adding coordinates: products of $k\ge1$ letters of axis $1$ with the same sign $s$ are exactly the elements $[sk,0,0;\,\beta,0,\gamma]$, and products of one positive and one negative letter of axis $1$ are exactly the elements $[0,0,0;\,\beta,0,\gamma]$, with $\beta,\gamma$ arbitrary. Letters of axis $3$ give $[0,0,sk;\,0,\beta,\gamma]$ and $[0,0,0;\,0,\beta,\gamma]$ in the same way. A product of $k$ letters of axis $2$ with the same sign $s$ is $[0,sk,0;\,sA,sB,sC]$, where $A=\sum_ja_j$, $B=\sum_jb_j$ and $C=\sum_ja_jb_j$; a product of one positive and one negative letter of axis $2$ is $[0,0,0;\,a-a',b-b',ab-a'b']$.

Put $N=|x_{12}|+|x_{23}|+|x_{34}|$. Each letter moves the horizontal projection by one step, so $\ell(X)\ge N$ and $\ell(X)$ has the parity of $N$. Below, $R=[x_{12},0,0;\,\rho,0,\rho']$ and $K=[0,0,x_{34};\,0,\kappa,\kappa']$ denote products of $|x_{12}|$ letters of axis $1$ and of $|x_{34}|$ letters of axis $3$, $Q$ denotes a product of $|x_{23}|$ letters of axis $2$, and $P_1=[0,0,0;\,\beta,0,\gamma]$, $P_3=[0,0,0;\,0,\beta,\gamma]$ denote products of one positive and one negative letter of axis $1$ or of axis $3$.

(i) If the horizontal projection has at least two non-zero coordinates, then $\ell(X)=N$. When $x_{12}x_{23}\ne0$ take $Q=[0,x_{23},0;\,0,\beta,0]$, and $K=I$ if $x_{34}=0$; the deep coordinates of $RQK$ are $\rho+x_{12}x_{23}$, $\beta+\kappa+x_{23}x_{34}$ and $\rho'+x_{12}\beta+\kappa'+x_{12}\kappa+(\rho+x_{12}x_{23})x_{34}$, and adjusting $\beta$, $\rho$, $\rho'$ in turn gives arbitrary values. When $x_{23}=0$ the deep coordinates of $RK$ are $\rho$, $\kappa$ and $\rho'+\kappa'+x_{12}\kappa+\rho x_{34}$. When $x_{12}=0$ take $Q=[0,x_{23},0;\,\alpha,0,0]$; the deep coordinates of $QK$ are $\alpha$, $\kappa+x_{23}x_{34}$ and $\kappa'+\alpha x_{34}$.

(ii) If only $x_{12}\ne0$, then $\ell(X)=N$ when $x_{24}=0$ and $\ell(X)=N+2$ otherwise. A word of length $N$ contains only letters of axis $1$, so its product has $x_{24}=0$, and the elements with $x_{24}=0$ are exactly such products. The remaining elements are given by $RP_3=[x_{12},0,0;\,\rho,\beta,\rho'+\gamma+x_{12}\beta]$. The case in which only $x_{34}\ne0$ is the same with the condition $x_{13}=0$, and the remaining elements are given by $P_1K$.

(iii) If only $x_{23}\ne0$, then $\ell(X)\le N+2$, because the deep coordinates of $QP_1$ are $Q_{13}+\beta$, $Q_{24}$ and $Q_{14}+\gamma$, and $Q_{24}$ can be prescribed. If $|x_{23}|=1$ and $x_{14}=x_{23}x_{13}x_{24}$, then $X$ is a letter. If $|x_{23}|=2$, then $\ell(X)=2$ unless $x_{13}$ and $x_{24}$ are both even and $x_{14}$ is odd: by $2C-AB=(2a_1-A)(2b_1-B)$ it suffices to write $2C-AB=UV$ with $U\equiv A$ and $V\equiv B\pmod 2$; take $U=1$ when $A$ is odd, $V=1$ when $B$ is odd, and $U=2$ when $A$, $B$, $C$ are all even. If $|x_{23}|\ge3$, then $\ell(X)=N$: choose $a_3$ for the third letter so that $A-a_3$ is odd, put $b_3=0$ and give the letters from the fourth on zero parameters; this reduces to the case of two letters.

(iv) If the horizontal projection is zero, then $\ell(X)\le4$, because the deep coordinates of $P_1P_3$ are arbitrary. If $x_{13}=0$ or $x_{24}=0$, then $X$ has the form $P_3$ or $P_1$ and $\ell(X)\le2$. If $x_{13}x_{24}\ne0$ and $\gcd(x_{13},x_{24})$ divides $x_{14}$, then again $\ell(X)\le2$: one positive and one negative letter of axis $2$ give the deep coordinates $(A,B,aB+Ab-AB)$ with $A=a-a'$ and $B=b-b'$, and as $a,b$ run over the integers the third entry runs over all multiples of $\gcd(A,B)$.

**Conditions at a fixed horizontal centre.** Let $r\ge2$, let the rows $X_1,X_2,X_3$ be at pairwise distance at most $2r$, and write $h_j=h(X_j)=(h_{j1},h_{j2},h_{j3})$. Take $Z$ with horizontal projection $-c$ and deep coordinates $(u,v,w)$. Then $Y_j=X_jZ$ has horizontal projection $y_j=h_j-c$ and deep coordinates $u+\alpha_j$, $v+\beta_j$ and $w+h_{j1}v+\gamma_j$, where $\alpha_j=x^{(j)}_{13}-h_{j1}c_2$, $\beta_j=x^{(j)}_{24}-h_{j2}c_3$, and $\gamma_j$ does not depend on $u,v,w$. Assume $|y_j|_1\le r$. By the four items above, the following conditions guarantee $\ell(Y_j)\le r$, and each row uses at most one of them.

- $y_j=\lambda e_3$ with $|\lambda|\in\{r-1,r\}$: require $u=-\alpha_j$; say that row $j$ pins $u$. $y_j=\lambda e_1$ with $|\lambda|\in\{r-1,r\}$: require $v=-\beta_j$; say that row $j$ pins $v$.
- $y_j=\lambda e_2$ with $|\lambda|=1$ and $r=2$: require $w+h_{j1}v+\gamma_j=\lambda(u+\alpha_j)(v+\beta_j)$; call row $j$ an equation row.
- $y_j=\pm2e_2$ and $r\le3$: require that $u+\alpha_j$ and $v+\beta_j$ are not both even, or that $w+h_{j1}v+\gamma_j$ is even.
- $y_j=0$ and $r\le3$: require $(u+\alpha_j)(v+\beta_j)=0$, or that $\gcd(u+\alpha_j,v+\beta_j)$ divides $w+h_{j1}v+\gamma_j$.
- In all other cases there is no condition.

If all rows that pin $u$ require the same value, all rows that pin $v$ require the same value, and at most one row is an equation row, then some $(u,v,w)$ satisfies every condition. Indeed, a condition of the last two kinds can be met by one choice of $u$ (make $u+\alpha_j$ odd, or take $u=-\alpha_j$), and equally by one choice of $v$; once $u,v$ are fixed it is a single solvable congruence on $w$. An equation row determines $w$ for every $(u,v)$. Without an equation row, give each pinned coordinate its required value and hand the other conditions in turn to the coordinates that are not pinned and to $w$: three rows carry at most three conditions, at most two others if one coordinate is pinned, and at most one if both are. With one equation row, let it determine $w$; the remaining conditions, at most two, are pins or are handed to coordinates that are not pinned.

Two rows that pin $u$ have the same $(h_{j1},h_{j2})=(c_1,c_2)$, so they require the same value exactly when their entries $x_{13}$ agree; two rows that pin $v$ require the same value exactly when their entries $x_{24}$ agree. Say that two rows conflict at $c$ if they pin the same coordinate and require different values, or if both are equation rows. The distance hypothesis restricts conflicts. If $h_j-h_k=\Delta e_3$ with $\Delta\ne0$ and the two rows have different $x_{13}$, then $X_jX_k^{-1}$ has horizontal projection $\Delta e_3$ and its $(1,3)$ entry is $x^{(j)}_{13}-x^{(k)}_{13}\ne0$, so $d(X_j,X_k)=|\Delta|+2$ by (ii), and hence $|\Delta|\le2r-2$. The same holds along $e_1$ for $x_{24}$. So two rows on a common line in the direction $e_1$ or $e_3$ at distance more than $2r-2$ have the same corresponding deep coordinate.

**Choosing the centre.** Let $m$ be the coordinatewise median of $h_1,h_2,h_3$ and $d_j=|h_j-m|_1$. In each coordinate $m$ lies between any two rows, so $d_j+d_k=|h_j-h_k|_1\le2r$.

Case one: all three $d_j$ are at most $r$. Take $c=m$. If two rows $j,k$ conflict, they lie on a line $m+\mathbb Ze_i$, and not on the same side of $m$, since otherwise the median of the $i$-th coordinate would not be $m_i$. So their distance is the sum of their distances to $m$. For a conflict between pins this sum is at most $2r-2$, so both rows are at distance $r-1$ from $m$; two equation rows are at distance $1=r-1$ from $m$. Either way the third row $l$ has $i$-th coordinate $m_i$. Replace $c$ by $m+e$, where $e$ is a unit vector along another coordinate direction, pointing towards $h_l$ when $h_l\ne m$. Now $y_j$ and $y_k$ each have two non-zero coordinates and $\ell_1$ norm $r$, so they carry no condition; $|y_l|_1\le r$, only row $l$ can carry a condition, and no conflict remains.

Case two: some $d_j$ exceeds $r$. Let $d_1=r+\delta$ with $\delta\ge1$; then $d_2,d_3\le r-\delta$. Put $g=h_1-m$ and take $c=m+\tau$, where each coordinate of $\tau$ lies between $0$ and the corresponding coordinate of $g$; then $|y_1|_1=d_1-|\tau|_1$ and $|y_k|_1=d_k+|\tau|_1$ for $k=2,3$. First take $|\tau|_1=\delta$, so that $|y_1|_1=r$. Two observations. First, row $1$ does not conflict with row $k$: row $1$ is not an equation row; and if the two rows pin the same coordinate, then $c$ lies between them, their distance is $r+|y_k|_1\ge2r-1$, and they require the same value. Second, the norm of $y_k=(h_k-m)-\tau$ is the sum of the norms of the two terms, so every non-zero coordinate of $\tau$ is a non-zero coordinate of $y_k$; if rows $2$ and $3$ both lie on a line $c+\mathbb Ze_i$, then $\tau$ is parallel to $e_i$ and $h_2,h_3\in m+\mathbb Ze_i$.

(a) $g$ has at least two non-zero coordinates. If $\delta\ge2$, take $\tau$ with two non-zero coordinates, which is possible because $|g|_1=r+\delta\ge\delta$ and $g$ has two non-zero coordinates; then $y_2$ and $y_3$ also have two non-zero coordinates and carry no condition. If $\delta=1$ there are three cases. If $h_2=h_3=m$ and $r\ge3$, take any $\tau$; rows $2$ and $3$ are at distance $1\le r-2$ from $c$ and carry no condition. If $h_2=h_3=m$ and $r=2$, take instead $\tau$ with $|\tau|_1=2$ and two non-zero coordinates; then $y_2=y_3=-\tau$ carry no condition and $|y_1|_1=1$. If $h_2,h_3$ are not both equal to $m$, there is at most one direction $i$ with $h_2,h_3\in m+\mathbb Ze_i$; take $\tau$ to be the unit vector along another non-zero coordinate direction of $g$. By the second observation rows $2$ and $3$ do not pin the same coordinate, and since their distances to $c$ are not both $1$, they are not both equation rows.

(b) $g=\varepsilon d_1e_i$ has a single non-zero coordinate, with $\varepsilon=\pm1$; then $\tau=\varepsilon\delta e_i$. If $i=2$, all three $y$ have a non-zero second coordinate and no row pins a coordinate; if rows $2$ and $3$ are both equation rows, then $r=2$, $\delta=1$ and $h_2=h_3=m$, and one takes $\tau=2\varepsilon e_2$ instead, so that $y_2=y_3=-2\varepsilon e_2$ and only row $1$ is an equation row. If $i\in\{1,3\}$, all three $y$ have a non-zero $i$-th coordinate and there is no equation row. Suppose rows $2$ and $3$ conflict. Then $h_2,h_3\in m+\mathbb Ze_i$, the definition of the median gives $\min(d_2,d_3)=0$, say $h_2=m$, and since row $2$ is pinned, $\delta\ge r-1$. If $d_3=0$, the corresponding deep coordinate of row $1$ differs from that of row $2$ or row $3$, while row $1$ lies on a common line in the direction $e_i$ with that row at distance $d_1\ge2r-1$, contradicting the distance restriction above. If $d_3\ge1$, then $\delta=r-1$ and $d_3=1$, row $1$ is at distances $2r-1$ and $2r$ from rows $2$ and $3$, and all three rows have the same corresponding deep coordinate, contradicting the conflict.

In every case there is a centre without conflicts whose $\ell_1$ distance to each of the three horizontal projections is at most $r$, and therefore a fit exists. So for $r\ge2$, any three rows of $U_4(\mathbb Z)$ at pairwise distance at most $2r$ have a fit of radius $r$.

**The Jung constant at large scale (`Hand derivation`).** For general $n$, take the same letters in $U_n(\mathbb Z)$ and let $h$ again be the first superdiagonal; the horizontal projection traps the word metric between two copies of the $\ell_1^{n-1}$ distance. The lower bound is proved as in [@thm-appe-integral-u5-horizontal-bound]: every letter projects to a signed unit vector, so $\ell(X)\ge\|h(X)\|_1$. The upper bound uses commutators. For $j-i\ge2$ and every integer $t$,

$$
I+tE_{ij}=a\,\bigl(b\,a^{-1}b^{-1}\bigr),\qquad a=I+E_{i,i+1},\quad b=I+tE_{i+1,j}.
$$

Here $a$ is a letter and $b\,a^{-1}b^{-1}$ is a conjugate of the letter $I-E_{i,i+1}$, hence a letter, so $\ell(I+tE_{ij})\le2$ independently of $t$. Use $\|h(X)\|_1$ adjacent letters to produce the horizontal projection; the remaining factor has horizontal projection zero and, by the elimination order of E.8.1.21.1, is a product of at most $(n-1)(n-2)/2$ such transvections. Therefore

$$
\|h(X)-h(Y)\|_1\le d(X,Y)\le\|h(X)-h(Y)\|_1+(n-1)(n-2).
$$

Let $\rho_n(D)$ be the supremum of the least common ball radius over finite row families of pairwise distances at most $D$, and let $J(\ell_1^{n-1})$ be the Jung constant of real $\ell_1^{n-1}$, the supremum of the ratio of radius to diameter over bounded clouds. Project a row family to $\mathbb Z^{n-1}$, take an $\ell_1$ center, round it coordinate by coordinate, and use a group element with that horizontal projection as the center; this gives $\rho_n(D)\le J(\ell_1^{n-1})\,D+\tfrac{n-1}2+(n-1)(n-2)$. Conversely, scale a finite rational cloud in $\ell_1^{n-1}$ whose ratio is close to the supremum to an integral cloud and choose for each point a group element with that horizontal projection: the diameter grows by at most $(n-1)(n-2)$ and the radius does not decrease, because the horizontal projection of any center is a center in $\ell_1$. Hence

$$
\lim_{D\to\infty}\frac{\rho_n(D)}D=J(\ell_1^{n-1}).
$$

The right-hand side equals $3/4$ for $n=4,5,6,7$ and $7/8$ for $n=8$ (see [@rem-appe-lp-radius-insertion-projection-gap]), equals $7/8$ for $n=9,10$ ([@thm-appe-l1-jung-bounded-eight], [@thm-appe-l1-jung-bounded-nine]), and also equals $7/8$ for $n=11$ (a computer-assisted proof, see [E.8.1.19.5](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#e81195-the-open-problem-in-dimension-ten)). For $n\ge4$ it exceeds $1/2$, so for every sufficiently large $r$ there are row families of pairwise distances at most $2r$ without a radius-$r$ fit. Without the limit, the supremum of the ratio of radius to diameter is always $1$, since two adjacent group elements have diameter and radius $1$; the meaningful quantity is $\rho_n$ itself.

::: {.problem #prob-appe-integral-u5-larger-dimension-radius title="Integral group fitting in higher dimensions and at general radii"}
The frozen theorem [@thm-appe-integral-u5-minimum-three] gives the minimum obstruction size in $U_5(\mathbb Z)$ for conjugate-elementary word length at fitting radius $3$ and pairwise distance bound $6$; the manual derivation above shows that, when $U_n(\mathbb Z)$ is equipped with the analogous generating set of conjugates of signed adjacent transvections, the minimum obstruction size is three for every $n\ge5$ and every radius $r\ge1$, and also for $n=4$ at $r=1$; it is four for $n=3$ at every radius, and also for $n=4$ at every radius $r\ge2$. At large scale the Jung constant is $J(\ell_1^{n-1})$, by the hand derivation above; what is the exact value of $\rho_n(D)$ for finite $D$? More generally, what are the optimal chordal reconstruction constants in non-abelian nilpotent word metrics?
:::
