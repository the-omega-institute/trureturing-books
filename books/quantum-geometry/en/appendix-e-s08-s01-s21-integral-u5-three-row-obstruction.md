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

**The Jung constant at large scale (`manual derivation`).** For general $n$, take the same letters in $U_n(\mathbb Z)$ and let $h$ again be the first superdiagonal; the horizontal projection traps the word metric between two copies of the $\ell_1^{n-1}$ distance. The lower bound is proved as in [@thm-appe-integral-u5-horizontal-bound]: every letter projects to a signed unit vector, so $\ell(X)\ge\|h(X)\|_1$. The upper bound comes from a factorisation by rows. Let $x_i$ be the part of row $i$ of $X$ to the right of the diagonal, padded with zeros. Then

$$
X=(I+e_{n-1}x_{n-1})(I+e_{n-2}x_{n-2})\cdots(I+e_1x_1).
$$

Indeed, multiply from right to left: left multiplication by $I+e_ix_i$ only adds $x_iM$ to row $i$, and the rows of the previous product $M$ from row $i+1$ on are still rows of the identity, so what is added is exactly $x_i$. Write $h_i=x_{i,i+1}$. If $h_i\ne0$, then $I+e_ix_i$ is a product of $|h_i|$ axis-$i$ letters, all with $u=e_i$ and with the whole tail placed in the $v$ of the first letter. If $h_i=0$ and $x_i\ne0$, then $I+e_ix_i=\bigl(I+e_i(e_{i+1}^{\mathsf T}+x_i)\bigr)\bigl(I-e_ie_{i+1}^{\mathsf T}\bigr)$ is a product of two letters. Row $n-1$ has only the entry $h_{n-1}$. Therefore

$$
\|h(X)\|_1\le\ell(X)\le\|h(X)\|_1+2\,\#\{i\le n-2:h_i=0\},
$$

with equality throughout when $h(X)$ has no zero coordinate, and

$$
\|h(X)-h(Y)\|_1\le d(X,Y)\le\|h(X)-h(Y)\|_1+2(n-2).
$$

Equality on the left can be attained simultaneously. For $a\in\mathbb Z^{n-1}$ put $\sigma(a)=(I+E_{12})^{a_1}(I+E_{23})^{a_2}\cdots(I+E_{n-1,n})^{a_{n-1}}$. Merging adjacent powers one axis at a time shows that $\sigma(a)\sigma(b)^{-1}$ is the product, in the order $i=n-1,\ldots,1$, of conjugates of $(I+E_{i,i+1})^{a_i-b_i}$, a word of $\|a-b\|_1$ letters, so $d(\sigma(a),\sigma(b))=\|a-b\|_1$: $\sigma$ is an isometric section of the horizontal projection.

Let $\rho_n(D)$ be the supremum of the least common ball radius over finite row families of pairwise distances at most $D$, let $\nu_d(D)$ be the supremum of the least radius with a lattice-point centre over finite sets in $\mathbb Z^d$ of $\ell_1$ diameter at most $D$, and let $J(\ell_1^{n-1})$ be the Jung constant of real $\ell_1^{n-1}$, the supremum of the ratio of radius to diameter over bounded clouds. Taking one row of the family as the centre gives $\rho_n(D)\le D$, and likewise $\nu_d(D)\le D$. The horizontal projection of a centre is a lattice centre, and lifting a lattice set by $\sigma$ gives $\rho_n(D)\ge\nu_{n-1}(D)$; conversely, take a lattice centre of the projections, use any group element with that horizontal projection as the centre, and apply the upper bound above. Hence for all $n\ge3$ and $D\ge0$,

$$
\nu_{n-1}(D)\le\rho_n(D)\le\nu_{n-1}(D)+2(n-2),\qquad \nu_{n-1}(D)\le J(\ell_1^{n-1})\,D+\tfrac{n-1}2,
$$

the second inequality by rounding a real centre coordinate by coordinate. On the lower side, $J(\ell_1^d)$ is attained by a rational cloud: there are finitely many affinely independent sets of contact sign vectors, each has unique and rational weights $\alpha_i$, and maximising $\sum_i\alpha_i\,s_i\cdot y_i$ under the constraint of diameter at most $1$ is a linear program with rational coefficients; this sum never exceeds the radius, and the largest maximum equals $J(\ell_1^d)$ (see [E.8.1.19.1](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)). Scaling by a common denominator $q$ gives $\nu_d(D)\ge J(\ell_1^d)\,q\lfloor D/q\rfloor$. So for fixed $n$ the difference $\rho_n(D)-J(\ell_1^{n-1})\,D$ is bounded, and in particular

$$
\lim_{D\to\infty}\frac{\rho_n(D)}D=J(\ell_1^{n-1}).
$$

The right-hand side equals $3/4$ for $n=4,5,6,7$ and $7/8$ for $n=8$ (see [@rem-appe-lp-radius-insertion-projection-gap]), equals $7/8$ for $n=9,10$ ([@thm-appe-l1-jung-bounded-eight], [@thm-appe-l1-jung-bounded-nine]), also equals $7/8$ for $n=11$ (a computer-assisted proof, see [E.8.1.19.5](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#e81195-the-open-problem-in-dimension-ten)), and equals $11/12$ for $n=12,13,14$ ([E.8.1.19.6](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-twelve-thirteen)). Without the limit, the supremum of the ratio of radius to diameter is always $1$, since two adjacent group elements have diameter and radius $1$; the meaningful quantity is $\rho_n$ itself.

**Exact values at finite $D$ (`manual derivation`, except for the upper bound on $\rho_5$ for $7\le D\le18$, see below).** We have $\rho_n(0)=0$. For every integer $D\ge1$,

$$
\begin{aligned}
\rho_3(D)&=\nu_2(D)=\lfloor D/2\rfloor+1,\\
\rho_4(D)&=\nu_3(D)=\lceil 3D/4\rceil\quad(D\ne4),\qquad \rho_4(4)=4=\nu_3(4)+1,\\
\rho_5(D)&=\nu_4(D)=\lfloor 3D/4\rfloor+1\quad(D\ne5,6),\qquad \rho_5(D)=D=\nu_4(D)+1\quad(D=5,6).
\end{aligned}
$$

The values $\rho_5(5)$, $\rho_5(6)$ and $\rho_5(D)$ for $D\ge19$ are derived by hand; for $7\le D\le18$ the upper bound is a computer-assisted proof, and what was enumerated is stated at the end of this subsection. For all $n\ge4$ and $D\ge n-3$ we have $\rho_n(D)\ge\lceil(3D+n-4)/4\rceil$, and for all $n\ge3$ and $D\le2n-4$ we have $\rho_n(D)=D$ (the case $D\ge n$ is treated at the end of this subsection). The derivations follow in order. Separately, two programs that share no code checked these values of $\nu_2,\nu_3,\nu_4$ for $D\le12$ by exhaustive integer search (`NUM`); the derivations do not depend on them.

**Lower bounds for the lattice radius.** Both the diameter and the lattice radius of a product set $S\times S'$ are the sums over the two factors, so $\nu_{d+e}(D+E)\ge\nu_d(D)+\nu_e(E)$. Taking $S'=\{0,1\}^e$ gives $\nu_{d+e}(D+e)\ge\nu_d(D)+e$. From $\nu_1(D)=\lceil D/2\rceil$ we get $\nu_2(D)\ge\lceil(D-1)/2\rceil+1=\lfloor D/2\rfloor+1$. In dimension three take the four points $(0,0,0)$, $(0,q,m)$, $(p,0,m)$, $(p,q,0)$ with $p=\lceil D/2\rceil$ and $q=m=\lfloor D/2\rfloor$. The pairwise distances are sums of two of the numbers $p,q,m$, hence at most $D$. For any centre $c$ the four distances sum to at least $2(p+q+m)$, so the radius is at least $(p+q+m)/2$; if equality holds, $c$ lies in the box and the four distances are equal, so $c=(p/2,q/2,m/2)$. For $D=4k,4k+1,4k+2$ the number $(p+q+m)/2$ equals $3k$, $3k+\tfrac12$, $3k+\tfrac32$ in turn; for $D=4k+3$ it equals $3k+2$, but $q$ is odd and a lattice centre cannot attain equality. So $\nu_3(D)\ge\lceil3D/4\rceil$, hence $\nu_4(D)\ge\lceil3(D-1)/4\rceil+1=\lfloor3D/4\rfloor+1$, and in general $\nu_d(D)\ge\lceil(3D+d-3)/4\rceil$ for $d\ge3$ and $D\ge d-2$. The cube $\{0,1\}^D$, padded with zeros, gives $\nu_d(D)=D$ for $D\le d$, so $\rho_n(D)=D$ for $D\le n-1$.

**Upper bound for $\nu_2$.** Put $u=x+y$ and $v=x-y$. Lattice points correspond to integer pairs of equal parity, and the $\ell_1$ distance is $\max(|\Delta u|,|\Delta v|)$. The set lies in two intervals of length at most $D$; at radius $\lfloor D/2\rfloor+1$ the centre has at least two consecutive integer choices for each of $u$ and $v$, and they can be chosen with equal parity.

**Balanced quadruples.** Let $S\subset\mathbb Z^d$ have diameter at most $D$, and let $M_s=\max_{y\in S}s\cdot y$ for $s\in\{\pm1\}^d$. Then $M_s+M_{-s}\le D$, and a lattice point $c$ is within distance $R$ of all of $S$ if and only if $s\cdot c\ge M_s-R$ for all $s$. The parity of $s\cdot y$ does not depend on $s$; call it the parity of $y$. Fix $\eta\in\{0,1\}$ and let $M^\eta_s$ be the least integer not below $M_s$ with the parity of $\eta$. For centres with the parity of $R+\eta$ the condition becomes $s\cdot c\ge M^\eta_s-R$.

Let $s_1+s_2+s_3+s_4=0$, let $y_a$ attain $M_{s_a}$, and suppose that $k$ of these points have parity different from $\eta$. Then $\sum_aM_{s_a}=\tfrac14\sum_{a\ne b}s_a\cdot(y_a-y_b)$, where each of the twelve terms is at most $D$; for odd $D$ the two terms of a pair of equal parity, and for even $D$ the two terms of a pair of different parity, are at most $D-1$. Adding $k$ gives upper bounds for $\sum_aM^\eta_{s_a}$: always $3D+1$ for odd $D$; for even $D$, $3D$ if $k\le2$, $3D+1$ if $k=3$, and $3D+4$ if $k=4$. With two odd points, two even points and even $D$, $\sum_aM_{s_a}\le3D-2$. For an opposite pair, $M^\eta_s+M^\eta_{-s}\le D+2$.

**Upper bound for $\nu_3$.** For $D\le2$ the bound $\nu_3(D)\le D$ suffices. Let $D\ge3$ and $R=\lceil3D/4\rceil$, so that $2R\ge D+2$. Divide the eight sign vectors into two classes by the product of their entries; the four vectors of each class sum to zero. Let $a,b,c,d$ be the four with product $1$; lattice points correspond bijectively to quadruples of integers $l_a,\ldots,l_d$ of equal parity with sum zero, through $l_\sigma=\sigma\cdot c$. The condition is $M^\eta_\sigma-R\le l_\sigma\le R-M^\eta_{-\sigma}$. Both ends have the right parity and every interval is nonempty, so if $\sum M^\eta\le4R$ for each class, the sum can be moved to zero in steps of $2$. For odd $D$ we have $3D+1\le4R$ and either $\eta$ works. For even $D$ the sum $\sum M^\eta$ is even and can exceed $4R$ only if $k=4$ and $\sum M\ge3D-2$. If both values of $\eta$ failed, one class would be attained by odd points $y$ and one class by even points $z$, with the two sums adding up to at least $6D-4$, while every $y$ and every $z$ are at odd distance, at most $D-1$. If the classes are opposite, they form four opposite pairs and the total is at most $4(D-1)$, a contradiction; if they coincide, $M_{s_a}$ is attained both by an odd and by an even point, a parity contradiction.

**Upper bound for $\nu_4$.** For $D\le4$ we have $\lfloor3D/4\rfloor+1=D$. Let $D\ge5$ and $R=\lfloor3D/4\rfloor+1$; then $4R\ge3D+1$, with $4R\ge3D+2$ for even $D$, and $2R\ge D+2$. Write sign vectors as $(\sigma,\tau)$ with $\sigma\in\{\pm1\}^3$, abbreviated $\sigma^\pm$. Two kinds of balanced quadruples are used: (A) $\sigma$ runs through one class of the $\nu_3$ argument and $\tau$ is twice positive and twice negative; (B) $\sigma^+,(-\sigma)^+,\sigma'^-,(-\sigma')^-$ with $\sigma'\ne\pm\sigma$.

First choose $\eta$ so that $\sum M^\eta\le4R$ for all quadruples (A) and (B). For odd $D$ this is automatic. For even $D$, if both values of $\eta$ failed there would be two quadruples $Y$ and $Z$ with $\sum M=3D$, the four values of $Y$ attained by odd points and those of $Z$ by even points. The four coordinates of each quadruple use three two-two splittings; exactly two coordinates share a splitting, and the other two are called single. For a single coordinate $k$ the four vectors divide into two pairs with sums $2e_k$ and $-2e_k$. If $Y$ and $Z$ have a common single coordinate, combine a pair of $Y$ with a pair of $Z$ of opposite sum into a balanced quadruple; the remaining four vectors also form one, and both are attained by two odd and two even points, so the total is at most $6D-4<6D$, a contradiction. If there is no common single coordinate, let $i,j$ be single for $Y$ and $k,l$ single for $Z$. Then $Y$ is given by $x_k=\kappa x_ix_j$, $x_l=\delta x_k$, and $Z$ by $x_i=\kappa'x_kx_l$, $x_j=\varepsilon x_i$, with $\kappa,\delta,\kappa',\varepsilon=\pm1$. The vector $x_i=\kappa'\delta$, $x_j=\varepsilon\kappa'\delta$, $x_k=\kappa\varepsilon$, $x_l=\delta\kappa\varepsilon$ belongs to both, and its $M_s$ would be both odd and even, a contradiction.

Next slice along the fourth coordinate. For $c_4=t\in\mathbb Z$ let $g_\sigma(t)=\max(M^\eta_{\sigma^+}-t,\,M^\eta_{\sigma^-}+t)$. By the argument for $\nu_3$, the required $(c_1,c_2,c_3)$ exists as soon as $G(t)=\sum g_\sigma(t)\le4R$ for both classes and the four functions $H_\sigma(t)=g_\sigma(t)+g_{-\sigma}(t)$ satisfy $H_\sigma(t)\le2R$. These six functions are convex with integer breakpoints and take even values at integers. Each $G$ attains its minimum at an integer where the maxima can be attained with two positive and two negative $\tau$, so $\min G\le4R$ by (A); likewise $\min H_\sigma\le D+2\le2R$. So the six integer sublevel sets are nonempty integer intervals, and it suffices to prove that they intersect pairwise, for then they have a common $t$.

Suppose two sublevel sets are disjoint, the first one on the left, with greatest element $j$. Then the first function $f_1$ increases linearly on $[j,j+1]$ and the second function $f_2$ decreases linearly there, and $f_1(j+1)$ and $f_2(j)$ exceed their bounds by at least $2$. At the midpoint $j+\tfrac12$ a function of slope $\pm2$ exceeds its bound by at least $1$, and a function of slope $\pm4$ (only $G$ can have it) is at least its bound. Add the two midpoint values with weights that cancel $t$, and recall $4R\ge3D+1$. Below, a sextuple is a balanced family with weights $2,1,1,1,1$; with the point $y_j$ of weight $2$ as reference, $\sum_iw_is_i\cdot(y_i-y_j)\le4D$, which becomes at most $4D+6$ after rounding; for odd $D$ each point with the parity of $y_j$ loses $1$: if $y_j$ has the parity of $\eta$, rounding adds at most $4$; otherwise $y_j$ adds $2$ and the gains and losses of the other points cancel. So for odd $D$ the bound is $4D+4$.

- The two functions $G$, both of slope $\pm2$: the sum is at least $8R+2$. The eight vectors form either four opposite pairs, with sum at most $4D+8$, or two opposite pairs and one quadruple (B), with sum at most $2D+4+4R$. Both are less than $8R+2$.
- The two functions $G$, of slopes $\pm4$ and $\pm2$: the first plus twice the second is at least $12R+2\ge9D+5$; the vectors form three opposite pairs and one sextuple, with sum at most $7D+12$.
- The two functions $G$, both of slope $\pm4$: the sum is at least $8R$ and at most $4D+8$.
- $H_\sigma$ and a $G$ of slope $\pm2$: we may assume that $\sigma$ belongs to the class of $G$. The sum is at least $6R+2$. In $H_\sigma$ the vectors with $\sigma$ and $-\sigma$ have the same $\tau$. If the $\tau$ of $\sigma$ in $G$ is the opposite one, the vectors form an opposite pair and a quadruple (A), with sum at most $D+2+4R$; if it is the same, they form a sextuple, with sum at most $4D+4<6R+2$ for odd $D$ and at most $4D+6<6R+2$ for even $D\ge6$.
- $H_\sigma$ and a $G$ of slope $\pm4$: $2H_\sigma+G$ is at least $8R+2\ge6D+4$; the vectors form an opposite pair and a sextuple, with sum at most $5D+8$.
- $H_\sigma$ and $H_{\sigma'}$ with $\sigma'\ne\pm\sigma$: the sum is at least $4R+2$, but it is a quadruple (B), at most $4R$.

For $D\ge5$ every case is contradictory, so $\nu_4(D)=\lfloor3D/4\rfloor+1$.

**Small diameters in dimensions five and six (a computer-assisted proof).** We have $\nu_5(D)=\lceil(3D+2)/4\rceil$ for $2\le D\le12$ and $\nu_6(D)=\lceil(3D+3)/4\rceil$ for $3\le D\le9$. For $D\le d$ this is $\nu_d(D)=D$; the remaining values are $5,6,7,8,8,9,10$ for $\nu_5(D)$ with $D=6,\ldots,12$, and $6,7,8$ for $\nu_6(D)$ with $D=7,8,9$. The lower bound is the inequality $\nu_d(D)\ge\lceil(3D+d-3)/4\rceil$ above; the upper bound comes from an exhaustive search. Write $R_d(D)=\lceil(3D+d-3)/4\rceil$, which is non-decreasing in $D$. If $\nu_d(D)>R_d(D)$, there is a finite set $S$ of some diameter $D^\prime\le D$ such that every lattice point lies at distance more than $R_d(D)\ge R=R_d(D^\prime)$ from some point of $S$; since $\nu_d(D^\prime)\le D^\prime\le R_d(D^\prime)$ when $D^\prime\le d$, we must have $D^\prime>d$. Take two points of $S$ at distance $D^\prime$. After a translation, sign changes and a permutation of the coordinates they are $0$ and $x$, where the coordinates of $x$ are non-negative and non-increasing; there are finitely many such $x$. Then $S$ lies in the finite set of lattice points within $D^\prime$ of both $0$ and $x$, and centres at distance more than $R$ from $0$ or from $x$ are already excluded, so only the finitely many other centres remain to be excluded. For each $x$ a complete backtracking search takes, among the centres not yet excluded, one with the fewest candidate points that exclude it. The set $S$ must contain one of these candidates, and the search branches over them, keeping only candidates within $D^\prime$ of every point already chosen and discarding candidates already tried; a candidate within $D^\prime$ of all other remaining candidates can be added directly, without branching. For $d=5$ with $6\le D^\prime\le12$ and for $d=6$ with $7\le D^\prime\le9$ the search ran to completion and found no such $S$. Two programs that share no code completed all of these cases with the same outcome. By the rounding bound above and $J(\ell_1^5)=J(\ell_1^6)=3/4$, we have $\lceil(3D+2)/4\rceil\le\nu_5(D)\le\lfloor(3D+10)/4\rfloor$ for $D\ge13$ and $\lceil(3D+3)/4\rceil\le\nu_6(D)\le\lfloor3D/4\rfloor+3$ for $D\ge10$, with the two ends at most $2$ apart in both cases; whether the lower bound is always attained in these ranges is undetermined.

**The case $n=3$.** For $D=1$ we have $\rho_3(1)\le1$. For $D\ge2$ the radius $R=\lfloor D/2\rfloor+1$ is at least $2$, an element with non-zero horizontal projection has length equal to the norm of the projection, and an element with zero horizontal projection has length at most $2$; so any lattice centre of the projections can be lifted, and $\rho_3(D)=\nu_2(D)$.

**The case $n=4$.** For $D\le3$ we have $\lceil3D/4\rceil=D$. Let $D\ge5$ and $R=\lceil3D/4\rceil$; then $R\ge4$ and $2R-D\ge3$. Take a lattice centre $c$ of the projections and keep the notation used above for $U_4(\mathbb Z)$. With $r=R$, by (i) to (iv), for $R\ge4$ each row can carry only a pinning condition, whatever the number of rows: a row with $y_j=\lambda e_1$, $|\lambda|\in\{R-1,R\}$, pins $v$, and one with $y_j=\lambda e_3$ pins $u$. Without a conflict a fit exists. Suppose two rows $p,p'$ pin $v$ to different values; the case of $u$ reduces to this one by the automorphism $X\mapsto J(X^{-1})^{\mathsf T}J$, where $J$ is the antidiagonal permutation matrix, which preserves the set of letters and exchanges axis $i$ with axis $n-i$. The two rows lie on the same side of $c$, since otherwise their distance would be at least $2(R-1)+2>D$; let $y_p=\lambda e_1$ with $\lambda\ge R-1$, and similarly for $y_{p'}$. Replace $c$ by $c'=c+2e_1$. For any row $y$: if $y_1\ge2$, the distance to $c'$ drops by $2$; if $y_1\le2$, then $D\ge(\lambda-y_1)+|y_2|+|y_3|$ shows that the new distance is at most $D-\lambda+2\le D-R+3\le R$. At the new centre no row is pinned: on the positive side a pinned row would need $y_1\ge R+1$; a row $y=2e_1+\mu e_3$ with $|\mu|\ge R-1$ has norm above $R$; on the negative side a pinned row has $y_1\le3-R$, its $x_{24}$ differs from that of $p$ or $p'$, and its distance to that row is at least $(R-1)+(R-3)+2=2R-2>D$. So a fit exists and $\rho_4(D)=\nu_3(D)$.

For $D=4$ take $36$ rows: the four rows with horizontal projections $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$, $(-1,-1,1)$ and zero deep coordinates, and the rows $[0,0,0;\,\alpha,\beta,\gamma]$ with $\alpha,\beta\in\{0,1,2,3\}$ and $\gamma\in\{0,1\}$. By (i) and (iv) all pairwise distances are at most $4$. Suppose a centre gives radius $3$, and let $q$ be its horizontal projection. The four vertices $a$ satisfy $a\cdot(a-q)\le3$, and these four numbers sum to $12$, so $a\cdot q=0$ for all four and $q=0$. Hence $Z=[0,0,0;\,u,v,w]$, and $XZ=[0,0,0;\,u+\alpha,v+\beta,w+\gamma]$ has even length, which must be at most $2$. Choose $\alpha,\beta,\gamma$ so that $u+\alpha$ and $v+\beta$ are non-zero even numbers and $w+\gamma$ is odd. A word of length $2$ consists of two letters of the same axis and opposite signs, and by (iv) its product has $x_{13}=0$, or $x_{24}=0$, or $\gcd(x_{13},x_{24})$ dividing $x_{14}$, a contradiction. So $\rho_4(4)=4$. Here the noncommutative central directions raise the radius by $1$.

**The case $n=5$.** Let $e(X)=\ell(X)-\|h(X)\|_1$ and write $h=h(X)$. We first bound this excess.

- If $h$ has at most one zero coordinate, then $e=0$. Let $h_i=0$ with $i\le3$. Omit factor $i$ from the row factorisation, and for each $k>i$ replace $u=e_k$ in the first axis-$k$ letter by $e_k+\xi_ke_i$ with an integer $\xi_k$ to be chosen. The other rows are unchanged, and row $i$ becomes the sum of the vectors $s\,v$ of these first letters with coefficients $\xi_k$; the $v$ of axis $k$ starts with a $1$ in column $k+1$, so $\xi_{i+1},\ldots,\xi_4$ can be solved for in turn.
- If $h$ has exactly two zero coordinates, then $e\le2$; moreover $e=0$ if the zero coordinates are $\{2,4\}$ and $|h_3|\ge3$, or $\{1,3\}$ and $|h_2|\ge3$, or $\{1,4\}$ and $\max(|h_2|,|h_3|)\ge3$. For $\{3,4\}$, $\{2,4\}$ and $\{1,4\}$ the row factorisation gives $e\le2$, and $\{1,2\}$, $\{1,3\}$ reduce to the first two by the automorphism above. For $\{2,3\}$, the $u$ of one axis-four letter produces $x_{25},x_{35}$, and two axis-three letters of opposite signs produce $x_{24}$. For $\{2,4\}$ with $|h_3|\ge3$, use axis-three letters with $u=e_3+a_je_2$ and $v=e_4^{\mathsf T}+b_je_5^{\mathsf T}$; the sums $\sum a_j,\sum b_j,\sum a_jb_j$ must take prescribed values, which the three-letter argument in (iii) achieves. For $\{1,4\}$ with $|h_3|\ge3$, first obtain $x_{13}$ from the $u$ of the first axis-two letter and then obtain $x_{14},x_{15},x_{35}$ from the axis-three letters in the same way. The remaining cases follow by the automorphism.
- If $h$ has exactly one non-zero coordinate, then $e\le4$, and if $h=0$, then $e\le6$, both by the row factorisation (after the automorphism when $h_4$ is the only non-zero coordinate).

Let $R\ge\nu_4(D)$ with $R\ge6$ and $2R-D\ge11$; $R=\lfloor3D/4\rfloor+1$ satisfies these conditions for $D\ge19$. Take a lattice centre $c$ of the projections, so that every row $y=h_j-c$ has $\|y\|_1\le R$, and use any lift of it as the centre. Call a row with $\ell>R$ bad. There are three types of bad rows:

- I: exactly one non-zero coordinate, $\|y\|_1\ge R-3$.
- II: exactly two non-zero coordinates, one of them of absolute value $m\le2$, and $\|y\|_1\ge R-1$.
- III: the non-zero coordinates are in positions $\{1,2\}$, $\{3,4\}$ or $\{1,4\}$, both of absolute value at least $3$, and $\|y\|_1\ge R-1$.

If there is a bad row $p=\lambda e_i$ of type I, say with $\lambda>0$, replace $c$ by $c+4e_i$. Rows with $y_i\ge4$ lose $4$ in norm, and then either $e\le4$ or the row becomes zero; for rows with $y_i\le4$, the inequality $D\ge\|y-p\|_1$ bounds the new norm by $D-\lambda+4\le D-R+7\le R-4$, so they are not bad either, and new zero rows are not bad because $R\ge6$. No bad row remains.

If there is no bad row of type I but one, $p$, of type II, let its large coordinate be $p_i=\lambda>0$ and replace $c$ by $c+2e_i$. Rows with $y_i\ge2$ lose $2$ in norm and can only be bad of type I; rows with $y_i\le2$ get new norm at most $D-\lambda+m+2\le D-R+7\le R-4$ and are not bad. Remaining bad rows of type I are removed by the previous step.

If all bad rows are of type III, take one, $p$, with non-zero coordinates $i,j$, say both positive, and replace $c$ by $c+e_i+e_j$. Rows with $y_i,y_j\ge1$ lose $2$ in norm; rows with one of them $\ge1$ and the other $\le0$ keep their norm; for rows with $y_i,y_j\le0$, $D\ge\|y-p\|_1=\|y\|_1+\|p\|_1$ gives $\|y\|_1\le D-R+1$, so the new norm is at most $D-R+3<R-1$. If bad rows of type I or II appear now, finish by the previous two steps. Otherwise only type III occurs. A row whose coordinate $i$ is zero at the new centre had $y_i=1$: if $y_j\ge1$, its new norm is at most $R-2$; if $y_j\le0$, then $\|y-p\|_1=\|p\|_1+\|y\|_1-2$ and its new norm is at most $D-R+3$. The same holds for coordinate $j$. So the non-zero coordinates of a bad row are still $i$ and $j$, and by the classification above they have opposite signs. The two opposite-sign patterns cannot both occur, since two such rows would be at distance at least $2(R-1)>D$. Say all bad rows have $y_i<0<y_j$, and move the centre once more by $-e_i+e_j$. Applying the same conclusion to this step, a new bad row (if only type III occurs) must have $y_i,y_j$ of equal sign and of absolute value at least $3$; before the move its two coordinates also had equal sign and its norm was the same, still at least $R-1$, whereas before the move such equal-sign rows had norm at most $R-2$ or $D-R+3$, a contradiction. So all bad rows disappear.

Thus every $R$ satisfying the conditions above is an upper bound. This gives $\rho_5(D)=\nu_4(D)$ for $D\ge19$, and for $D\le4$ we have $\rho_5(D)\le D=\nu_4(D)$. For $n\ge6$ the argument no longer applies: a bad row can have three non-zero coordinates, and moving the centre along its sign direction increases the norm of some other rows.

**The values $\rho_5(5)=5$ and $\rho_5(6)=6$ (`manual derivation`).** For $D\le6$ we have $\rho_5(D)\le D$, so only the lower bounds are needed.

For $D=5$ take $72$ rows. Let $T$ be the set of the four vertices $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$, $(-1,-1,1)$ of the case $D=4$. The first $8$ rows are $\sigma(a,t)$ with $a\in T$ and $t\in\{0,1\}$; their pairwise distances equal the $\ell_1$ distances of the projections, at most $5$. The other $64$ rows are $(1\oplus B)(I+E_{12})$, where $B\in U_4(\mathbb Z)$ occupies rows and columns $2$ to $5$ and $B=[0,0,t;\,\alpha,\beta,\gamma]$ with $\alpha,\beta\in\{0,1,2,3\}$ and $\gamma,t\in\{0,1\}$. Two such rows $X,X'$ satisfy $XX'^{-1}=1\oplus BB'^{-1}$, which by (ii) and (iv) has length at most $4$ if $t=t'$ and at most $3$ if $t\ne t'$. The horizontal difference between such a row and $\sigma(a,t')$ has non-zero second and third coordinates and norm at most $5$; if the other two coordinates vanish, the norm is $2$ and $e\le2$, and otherwise $e=0$. So all pairwise distances are at most $5$. Suppose a centre gives radius $4$, with horizontal projection $(q,\tau)$. Since $\max(|\tau|,|\tau-1|)\ge1$, every $a\in T$ satisfies $\|a-q\|_1\le3$, so $q=0$ by the argument for $D=4$, and $\tau\in\{0,1\}$. Consider the $32$ rows with $t=\tau$: the horizontal projection of $XZ$ is $e_1$, and its lower right $4\times4$ submatrix is $BZ'$, where $Z'=[0,0,-\tau;\,u,v,w]$ is the lower right submatrix of $Z$. A word for $XZ$ contains at least one axis-one letter, and the lower right submatrix of an axis-one letter is $I$, so $\ell(XZ)\ge1+\ell(BZ')$. Hence $\ell(BZ')\le3$, and since $\ell(BZ')$ is even, it is at most $2$. Here $BZ'=[0,0,0;\,\alpha+u,\beta+v,\gamma+w-\tau\alpha]$; choose $\alpha,\beta$ so that the first two entries are non-zero even numbers and then $\gamma$ so that the third is odd, contradicting (iv). So $\rho_5(5)=5$.

For $D=6$, first note the following: if $h(X)=0$, $x_{13},x_{24},x_{35}\equiv4\pmod8$, $x_{14},x_{25}\equiv2\pmod4$ and $x_{15}$ is odd, then $\ell(X)=6$. Otherwise $X$ is a product of at most two pairs of letters, each pair of one axis and opposite signs. Since $x_{13}\ne0$ and $x_{35}\ne0$, one pair has axis $1$ or $2$ and the other axis $3$ or $4$. Axes $\{1,4\}$ give $x_{24}=0$. For axes $\{1,3\}$ and $\{2,4\}$ the lower right or upper left $4\times4$ submatrix has length at most $2$, so by (iv) $\gcd(x_{24},x_{35})\mid x_{25}$ or $\gcd(x_{13},x_{24})\mid x_{14}$, and neither holds. For axes $\{2,3\}$ let the axis-two letters have parameters $u=(a_\pm,1)$, $v=(1,b_\pm,c_\pm)$ and the axis-three letters $u=(p_\pm,q_\pm,1)$, $v=(1,r_\pm)$, and let $\varepsilon$ be the sum of the products of signs over the pairs in which an axis-two letter precedes an axis-three letter. Since $x_{13}$ and $x_{35}$ are even, $a_+\equiv a_-=:a$ and $r_+\equiv r_-=:r$. Writing $\Delta$ for the difference of a parameter between the positive and the negative letter, we have modulo $2$

$$
\begin{aligned}
x_{24}&\equiv\Delta b+\Delta q+\varepsilon,& x_{14}&\equiv a(\Delta b+\varepsilon)+\Delta p,\\
x_{25}&\equiv\Delta c+r(\Delta q+\varepsilon),& x_{15}&\equiv a\,\Delta c+r\,\Delta p+\varepsilon ar.
\end{aligned}
$$

Solving $x_{14}\equiv x_{25}\equiv0$ for $\Delta p$ and $\Delta c$ and substituting gives $x_{15}\equiv ar(\Delta b+\Delta q+\varepsilon)\equiv ar\,x_{24}\equiv0$, a contradiction.

Take the four rows $\sigma(h)$ with $h=(0,0,0,0)$, $(0,3,0,3)$, $(2,0,1,3)$, $(2,3,1,0)$, which are pairwise at distance $6$. For each of the following eight points $c$ add all rows with horizontal projection $c$ and deep coordinates $x_{13},x_{24},x_{35}\in\{0,\ldots,7\}$, $x_{14},x_{25}\in\{0,1,2,3\}$, $x_{15}\in\{0,1\}$:

$$
(1,1,0,1),\ (1,2,0,2),\ (0,1,1,1),\ (0,2,1,2),\ (2,1,0,2),\ (2,2,0,1),\ (1,1,1,2),\ (1,2,1,1).
$$

These eight points are exactly the lattice points within $\ell_1$ distance $5$ of all four $h$. The four distances sum to at least $18$, and to at least $22$ if some coordinate leaves the box $[0,2]\times[0,3]\times[0,1]\times[0,3]$, so $c$ lies in the box. With $s=c_1+c_3$ the conditions become $s+|c_2+c_4-3|\le2$ and $3-s+|c_2-c_4|\le2$, that is, $c_2=c_4\in\{1,2\}$ for $s=1$ and $\{c_2,c_4\}=\{1,2\}$ for $s=2$. The difference between a $c$ and an $h$ has at least three non-zero coordinates, so $e=0$ and the distance is at most $5$. In the difference between two points $c$ the first coordinate has absolute value at most $2$ and the others at most $1$; applying the bounds above according to the number of non-zero coordinates, together with $\ell\le6$ when $c=c'$, gives distance at most $6$. Suppose a centre gives radius $5$; its horizontal projection is one of the eight points $c$. For the rows over this $c$ we have $h(XZ)=0$, and choosing first $x_{13},x_{24},x_{35}$, then $x_{14},x_{25}$ and finally $x_{15}$ makes $XZ$ satisfy the congruences of the previous paragraph, so its length is $6$, a contradiction. So $\rho_5(6)=6$.

**The upper bound for $7\le D\le18$ (a computer-assisted proof).** Let $R=\lfloor3D/4\rfloor+1\ge6$. Since $\nu_4(D)=R$, we may assume that the horizontal projections of all rows lie in $\|h\|_1\le R$, a finite set. Two additions are needed. If only the second or only the third coordinate of $h$ is non-zero and its absolute value is at least $3$, then $e\le2$, because one pair of axis-four letters (or symmetrically axis-one letters) clears the last column and the remaining element of $U_4(\mathbb Z)$ has no excess by (iii). If moreover $x_{35}=0$ (symmetrically $x_{13}=0$), then $e=0$, because three axis-two letters of equal sign can give $\sum a_j,\sum b_j,\sum c_j,\sum a_jb_j,\sum a_jc_j$ any values. So the excess has an upper bound $E(h)$ depending only on $h$.

For $D=8$ and $10\le D\le18$ the bound $E$ alone suffices. If a family had no common ball of radius $R$, then for every lattice point $c$ some row would satisfy $\|h-c\|_1+E(h-c)>R$. Starting from $c=0$, the search repeatedly takes a centre $c$ with $\|c\|_1\le4$ that is not yet blocked and branches over all $h$ that block it and are within distance $D$ of the rows already chosen; the first row is taken up to sign changes and the reversing automorphism. The tree is finite, and for all ten values of $D$ the search ends without a solution.

For $D=7,9$ we have $D=2R-5$, and the search above does find solutions: there are sets of horizontal projections of diameter at most $D$ that block every centre with $\|c\|_1\le4$, so the deep coordinates are needed. Two facts are used.

First, if the horizontal difference $\delta$ of two rows has $\|\delta\|_1\ge D-1$, then $e=0$ by parity, and a shortest word for $XX'^{-1}$ contains only letters of the axes at which $\delta$ is non-zero. Hence the two rows have the same $x_{35}$ if $\delta_3=\delta_4=0$, the same $x_{24}$ if $\delta_2=\delta_3=0$, the same $x_{13}$ if $\delta_1=\delta_2=0$, the same lower right $4\times4$ submatrix if only $\delta_1$ is non-zero, and the same upper left $4\times4$ submatrix if only $\delta_4$ is non-zero.

Second, let all rows be within $R$ of $c$, let $y=h-c$ and $h(Z)=-c$, and call a row long if $\|y\|_1\ge R-1$. By the bounds on the excess, only rows of the following five types and their images under the reversing automorphism impose a requirement on $XZ$; every other row has $\ell(XZ)\le R$ for every $Z$.

- Type 1: a long row with only $y_1$ non-zero; it requires the lower right $4\times4$ submatrix of $XZ$ to be $I$.
- Type 2: only $y_1$ is non-zero and $\|y\|_1$ is $R-2$ or $R-3$; it requires the lower right submatrix to have length at most $2$.
- Type 3: a long row with $y_2\ne0$ and $y_3=y_4=0$; it requires the $(3,5)$ entry of $XZ$ to vanish.
- Type 4: a long row with exactly $y_1,y_4$ non-zero; it requires the $(2,4)$ entry of $XZ$ to vanish.
- Type 5: a long row with exactly $y_1,y_3$ non-zero and $|y_3|\le2$; it requires the lower right submatrix to be a product of $|y_3|$ axis-three letters of the sign of $y_3$.

If no $Z$ satisfies all requirements, then one of the following cases or its image under reversal occurs, where $\delta$ is the horizontal difference of the two rows named, and the two rows may have the same projection.

- (a) Two rows of type 1 have different lower right submatrices; or a row of type 3 and another row of type 3 or 1 have different $x_{35}$; or a row of type 4 and another row of type 4, a row of type 1 or a reversed row of type 1 have different $x_{24}$; or a row of type 1 and a reversed row of type 1 have different $x_{24}$.
- (b) A row of type 2 and another row of type 2 or 1 differ both in $x_{24}$ and in $x_{35}$, and $\|\delta\|_1+4\le D$.
- (c) Two rows of type 2 have different lower right submatrices, and there is a further row of type 3, 4 or 5 or a reversed row of type 1 or 2.
- (d) A row of type 5 and a row of type 1 satisfy $\|\delta\|_1+2\le D$; or two rows of type 5 have different $y_3$, or the same $y_3$ and different lower right submatrices.
- (e) Rows of types 2, 3 and 5 occur together.

The derivation is as follows (`manual derivation`). Suppose none of these cases occurs. Take $h(Z_0)=-c$, $Z=Z_0W$ and $h(W)=0$, and replace each $X$ by $XZ_0$. Multiplication by $W$ adds $w_{24}$, $w_{35}$ and $w_{25}+y_2w_{35}$ to $x_{24}$, $x_{35}$ and $x_{25}$ respectively; the upper left submatrix behaves symmetrically, and the two sides share only $w_{24}$. Consider the lower right submatrix first. If there are rows of type 1, their lower right submatrices agree by (a); choose $W$ so that all of them are $I$. By (a), the requirements of the rows of types 3 and 4 and of the reversed rows of type 1 on the lower right submatrix are met. By (b), the quotient of the lower right submatrices of a row of type 2 and a row of type 1 does not have length $4$, so its length is at most $2$. Since (d) does not occur, the horizontal difference between a row of type 5 and a row of type 1 has norm at least $D-1$, and by the first fact their quotient is the required product of letters. If there is no row of type 1 but two rows of type 2 have different lower right submatrices, then by (c) no other type imposes a requirement on the lower right submatrix; choose $W$ so that this submatrix is $I$ for one of these rows, and by (b) it has length at most $2$ for the other rows of type 2. In the remaining cases all rows of type 2 have the same lower right submatrix, and $w_{24}$ may be any value that meets the requirement of type 4: without a row of type 5, let $w_{35}$ be determined by the rows of type 3 or arbitrary, and then choose $w_{25}$ so that the $(2,5)$ entry of the rows of type 2 vanishes; with a row of type 5 and none of type 2, choose $w_{35}$ in the same way and solve the requirement of type 5 for $w_{25}$; with both, by (e) there is no row of type 3, so choose $w_{35}$ so that the $(3,5)$ entry of the rows of type 2 vanishes and then solve the requirement of type 5 for $w_{25}$. The argument for the upper left submatrix is symmetric. The requirements of the two sides on $w_{24}$ are compatible: by (a), the rows that require the $(2,4)$ entry to vanish agree there; and if one side has two rows of type 2 with different submatrices, then by (c) the other side imposes no requirement on $w_{24}$.

For every centre with $\|c\|_1\le4$ the search chooses either a row with $\|h-c\|_1>R$ or one of the cases above, and checks that the required differences are compatible with the equalities given by the first fact. All rows are within $R$ of $0$, so some case must occur at $c=0$. The cases at $c=0$ are eliminated one after another up to symmetry; by translation, an eliminated case cannot occur at any centre that has all rows within $R$, and this may be used afterwards. Two programs each list the cases at $c=0$; after identification by symmetry both find $282$ classes for $D=7$ and $390$ for $D=9$, and all are eliminated.

Both groups of searches were carried out by two programs that share no code, with the same outcome; the second program was written from the bound and the list of cases above alone and tabulates $E$ and the cases on its own. The bound and the list themselves rest on the derivations above. So $\rho_5(D)=\nu_4(D)$ for $7\le D\le18$.

**The equality $\rho_n(D)=D$ for $D\le2n-4$ (`manual derivation`).** For all $n\ge3$ and $0\le D\le2n-4$ we have $\rho_n(D)=D$. The upper bound $\rho_n(D)\le D$ is known, and so is the case $D\le n-1$; the remaining lower bounds are derived here. The endpoint $2(n-2)$ is the largest excess of an element with $h=0$, by steps two and three below.

Step one, raising the dimension: $\rho_{n+1}(D+1)\ge\rho_n(D)+1$. The letter set is invariant under conjugation, so $\ell$ is conjugation invariant and $d$ is invariant under both left and right multiplication. Take a finite family attaining $\rho_n(D)$, and for each of its elements $Y$ and each $t\in\{0,1\}$ take the row $(Y\oplus1)(I+tE_{n,n+1})$. The map $Y\mapsto Y\oplus1$ sends letters to letters, so by bi-invariance and the triangle inequality the distance between two rows is at most $d(Y,Y')+|t-t'|\le D+1$. Given $Z\in U_{n+1}(\mathbb Z)$, let $Z'$ be its upper left $n\times n$ submatrix and $\zeta$ its $(n,n+1)$ entry. Choose $t$ with $|t+\zeta|\ge1$ and then $Y$ with $\ell(YZ')\ge\rho_n(D)$. Passing to the upper left submatrix sends letters of axis $n$ to $I$ and other letters to letters, so a word for the product contains at least $\ell(YZ')$ letters of axes below $n$ and at least $|t+\zeta|$ letters of axis $n$; its length is at least $\rho_n(D)+1$.

It therefore suffices to prove $\rho_n(2n-4)=2n-4$ for $n\ge3$: for $n\le D\le2n-4$ put $k=D-n+4$, so that $4\le k\le n$, and raise the dimension $n-k$ times from $\rho_k(2k-4)=2k-4$ to obtain $\rho_n(D)\ge D$. From now on fix $n\ge3$ and write $m=n-1$ and $D=2m-2$.

Step two, an upper bound for the excess. Let $h(X)$ have $z\ge1$ zero coordinates, and let $G$ be the number of pairs of consecutive zero coordinates with some $|h_j|\ge3$ between them. Then

$$
\ell(X)\le\|h(X)\|_1+2(z-1-G).
$$

Let $\tau_0$ be the position of the first zero coordinate and $\tau_1<\cdots<\tau_G$ the right ends of these $G$ pairs. The axes $\tau_0,\ldots,\tau_G$ are not used; every other zero axis gets one positive and one negative letter, and every non-zero axis $j$ gets $|h_j|$ letters of equal sign. The total is the right-hand side, and it must be shown that $X$ can be written in this way. We prove by induction on $t$ that the upper left $\tau_t\times \tau_t$ submatrix of $X$ has such a word in which moreover the vectors $u$ of the letters generate $\mathbb Z^{\tau_t-1}$ (the first $\tau_t-1$ coordinates). For $t=0$ use the row factorisation, where $u$ runs through $e_j$ with $j<\tau_0$. Suppose the statement holds for $i=\tau_{t-1}$, put $i'=\tau_t$, and split the upper left $i'\times i'$ submatrix into blocks for the first $i$ and the last $i'-i$ indices:

$$
\begin{pmatrix}A&W\\0&B\end{pmatrix}=\begin{pmatrix}I&W_2\\0&B\end{pmatrix}\begin{pmatrix}A&W_1\\0&I\end{pmatrix},\qquad W=W_1+W_2.
$$

The $v$ of each letter for $A$ may be extended arbitrarily over the second group of columns, so $W_1=\sum_ks_kg_{k-1}u_kq_k$, where $g_{k-1}$ is the product of the first $k-1$ letters and the $q_k$ are arbitrary integer rows. The difference between $g_{k-1}u_k$ and $u_k$ is an integer combination of $u_1,\ldots,u_{k-1}$, so these vectors also generate $\mathbb Z^{i-1}$; hence the first $i-1$ rows of $W_1$ can be prescribed arbitrarily, while its row $i$ is zero. For $B$ use the row factorisation, with axes in decreasing order and $u=e_j$ for every letter, and replace the $u$ of the $k$-th letter by $e_j+\xi_ke_i$. The product of every $v$ with the $u=e_{j'}+\xi e_i$ (with $j'\le j$) of any later letter is zero, so row $i$ of $W_2$ is $\sum_ks_k\xi_kv_k$ and its other rows are zero. This row must equal row $i$ of $W$, whose entry in column $i+1$ is $h_i=0$. Between $\tau_{t-1}$ and $\tau_t$ there is an axis $j_0$ with $|h_{j_0}|\ge3$: the $\xi_k$ of its first three letters are $0$, $1$ and an integer to be determined, and those of its other letters are $0$; on every other axis the $\xi_k$ of the first letter is an integer to be determined and the others are $0$. The $v$ of axis $j$ starts with a $1$ in column $j+1$, so the unknown integers of the axes are determined successively for $j=i+1,i+2,\ldots$. Two vectors $u$ of axis $j_0$ differ by $e_i$, which together with the $e_j$ and $\mathbb Z^{i-1}$ generates $\mathbb Z^{i'-1}$. This completes the induction. Finally, split all of $X$ once more at $i=\tau_G$; now every axis in the second group is used, generation is no longer needed, and hence no $j_0$ is needed.

Step three, a lower bound for the length. Let the zero coordinates of $h(X)$ form $q$ maximal runs of consecutive positions, and suppose that

$$
x_{ij}\equiv2^{\,n-1-(j-i)}\pmod{2^{\,n-(j-i)}}\qquad(j\ge i+2).
$$

Then $\ell(X)\ge\|h(X)\|_1+2(z-q)$. A run $a,\ldots,b$ of zero coordinates corresponds to the diagonal submatrix with indices $a,\ldots,b+1$, and passing to it sends every letter whose axis is outside the run to $I$. Different runs use letters of different axes, and a non-zero axis $j$ needs at least $|h_j|$ letters. So it suffices to show that a $p\times p$ submatrix ($p\ge3$) with $h=0$ satisfying these congruences has length at least $2(p-2)$. A run of $p-1$ zero coordinates then uses at least $2(p-1)-2$ letters, which is trivial for $p=2$, and summing over the $q$ runs gives $2(z-q)$.

Suppose it is a product of fewer than $2(p-2)$ letters. On each axis half of the letters used are positive and half negative; let axis $j$ have $p_j$ pairs, so $\sum_jp_j\le p-3$. There are $p-1$ axes. If $r$ of them are unused, then $\sum(p_j-1)\le r-2$ over the used axes, so $r\ge2$; and since there are $r-1$ pairs of consecutive unused axes, for one of these pairs every axis in between is used by exactly one pair of letters. Pass to the diagonal submatrix bounded by this pair of unused axes, of size $p'\times p'$ say. It is a product of $N=2(p'-3)$ letters, two for each of the axes $2,\ldots,p'-2$. Let $2^\kappa$ be the exact power of $2$ dividing its upper right entry; by the congruences, all its other strictly upper triangular entries are divisible by $2^{\kappa+1}$. Over $\mathcal R=\mathbb Z/2^{\kappa+1}$ the product is therefore $I+2^\kappa\omega E_{1p'}$ with $\omega$ odd. For $p'=3$ there are no letters, a contradiction. For $p'>3$ expand the product as $I+\sum_ks_kg_{k-1}u_kv_k$. Let $\mathcal A$ be the matrix whose columns are coordinates $2$ to $p'-2$ of $s_kg_{k-1}u_k$, let $\alpha$ be the row of their first coordinates, let $\mathcal V$ be the matrix whose rows are coordinates $3$ to $p'-1$ of $v_k$, and let $w$ be the column of the last coordinates of $v_k$. Comparing entries gives

$$
\mathcal A\mathcal V=0,\qquad\mathcal Aw=0,\qquad\alpha\mathcal V=0,\qquad\alpha w=2^\kappa\omega\ne0.
$$

Choosing one letter for each axis gives a minor of order $p'-3$ in $\mathcal A$ and one in $\mathcal V$ that are units, because $g_{k-1}u_k$, like $u_k$, has a $1$ at the position of its axis and zeros after it. So $\mathcal A$ is surjective and $\mathcal V$ is injective, and both $\ker\mathcal A$ and the image of $\mathcal V$ have $|\mathcal R|^{p'-3}$ elements. The former contains the latter, so they are equal and $w=\mathcal Vx$ for some $x$. Then $\alpha w=\alpha\mathcal Vx=0$, a contradiction.

Step four, the set of horizontal projections. For an integer $a$ write $f(a)=|2a-1|-2$, an odd number not less than $-1$. Let $S$ be the set of $a\in\mathbb Z^m$ satisfying the following conditions: every block of consecutive terms of $f(a_1),\ldots,f(a_m)$ has sum at most $2$; a block containing the first or the last term has sum at most $0$; and the total sum is at most $-2$. A single term is at most $2$, so $a_j\in\{-1,0,1,2\}$ and $S$ is finite. The family consists of all rows whose horizontal projection lies in $S$ and whose deep coordinates $x_{ij}$ ($j\ge i+2$) run through $0,1,\ldots,2^{n-(j-i)}-1$.

Any two rows are at distance at most $D$. Let $\delta=a-a'$ be the horizontal difference and write $\varphi_j=|\delta_j|-2$ where $\delta_j\ne0$. From $|\delta_j|\le|a_j-\tfrac12|+|a'_j-\tfrac12|$ we get $\varphi_j\le\tfrac12(f(a_j)+f(a'_j))$, so over every block of consecutive non-zero coordinates $\sum\varphi_j$ satisfies the same three bounds as in the definition of $S$. If $\delta$ has no zero coordinate, the distance is $\|\delta\|_1=2m+\sum\varphi_j\le2m-2$. If it has one, then by step two the distance is at most $D+\sum\varphi_j-2G$. Split the non-zero coordinates into maximal runs. On a run touching either end $\sum\varphi_j\le0$; on a run between two zeros that contains some $|\delta_j|\ge3$ we have $\sum\varphi_j\le2$, and it is counted once in $G$; on every other run each $\varphi_j\le0$. So the distance is at most $D$.

Step five, no centre has radius $D-1$. Let an arbitrary centre $Z^{-1}$ with $Z\in U_n(\mathbb Z)$ be given; the distance from a row $X$ to it is $\ell(XZ)$. Put $c=-h(Z)$, which may be any lattice point. For $a\in S$ put $\delta=a-c$. If the zero coordinates of $\delta$ form $q\ge1$ maximal runs, let $\operatorname{val}(a)=\sum\varphi_j-2(q-1)$; if there are none, let $\operatorname{val}(a)=\sum\varphi_j+2$. Choosing the deep coordinates in the order of increasing $j-i$, we find a row $X$ of the family with projection $a$ such that $XZ$ satisfies the congruences of step three, because $(XZ)_{ij}$ is $x_{ij}$ plus a number depending only on $Z$ and on coordinates with smaller $j-i$. If there are $z\ge1$ zero coordinates, then $\|\delta\|_1=2(m-z)+\sum\varphi_j$, and step three gives $\ell(XZ)\ge\|\delta\|_1+2(z-q)=D+\operatorname{val}(a)$; when there is no zero coordinate, the same inequality is just $\ell(XZ)\ge\|\delta\|_1$. It remains to find $a\in S$ with $\operatorname{val}(a)\ge0$.

Write $f_j=f(c_j)$ and choose the $a_j$ one coordinate at a time. Either $a_j=c_j$, so that $\delta_j=0$, and we put $\epsilon_j=f_j$; or $a_j$ and $c_j$ lie on opposite sides of $\tfrac12$ and $f(a_j)=\epsilon_j\in\{-1,1\}$, so that $\delta_j\ne0$ and $\varphi_j=\tfrac12(f_j+\epsilon_j)$. Let $\mu_0=2$ and $\mu_j=\max(0,\mu_{j-1}+\epsilon_j)$. Then $\mu_j$ is the maximum of $0$, of the sums of the blocks ending at $j$, and of $2$ plus the sum of the first $j$ terms, so $a\in S$ if and only if every $\mu_j\le2$ and $\mu_m=0$. For a suffix $t,\ldots,m$ and $\mu\in\{0,1,2\}$, suppose $\mu_{t-1}=\mu$, and let $A_\mu$ and $B_\mu$ be the maximum over all admissible choices on the suffix of $\sum\varphi_j$ minus twice the number of non-zero runs ended by a later zero, or $-\infty$ if there is no admissible choice. Here $A$ assumes that the difference at coordinate $t-1$ is zero; $B$ assumes that it is non-zero, and then the run reaching $t-1$ is also counted once if a zero in the suffix ends it. Regard the whole sequence as preceded by a non-zero coordinate. If $\delta$ has a zero coordinate, the non-zero runs ended by a later zero are the $q-1$ runs between two zeros and exactly one more, the run reaching the front, so for $t=1$ we have $\max_{a\in S}\operatorname{val}(a)\ge B_2+2$. Let primes denote the values for the suffix $t+1,\ldots,m$, and write $f=f_t$ and $x^+=\max(0,x)$. Then

$$
\begin{aligned}
A_\mu&\ge A'_{(\mu+f)^+},\quad B_\mu\ge A'_{(\mu+f)^+}-2&&(\mu+f\le2),\\
A_\mu,\,B_\mu&\ge\tfrac12(f+\epsilon)+B'_{(\mu+\epsilon)^+}&&(\epsilon=\pm1,\ \mu+\epsilon\le2).
\end{aligned}
$$

We prove by induction on the length $L\ge1$ of the suffix: (1) $A_0\ge0$; (2) $B_0,B_1\ge-2$; (3) $A_1\ge0$ or $B_1\ge-1$; (4) $B_0\ge-1$ if $L=1$, and $B_2\ge-2$ if $L\ge2$.

- For $L=1$ the final state must be $0$. If $f=-1$, a zero difference gives $A_0,A_1\ge0$ and $\epsilon=-1$ gives $B_0,B_1\ge-1$; if $f\ge1$, then $\epsilon=-1$ shows that all four are at least $0$.
- For $L\ge2$ and $f=-1$ we have $A_0,A_1\ge A'_0\ge0$, $B_0,B_1\ge A'_0-2\ge-2$ and $B_2\ge\max(A'_1-2,\,B'_1-1)\ge-2$, where the last step uses (3).
- For $L\ge2$ and $f=1$ we have $A_0\ge\max(A'_1,\,1+B'_1)\ge0$ by (3), $B_0\ge1+B'_1\ge-1$, $B_1\ge\max(B'_0,\,1+B'_2)\ge-1$ by (4), and $B_2\ge B'_1\ge-2$.
- For $L\ge2$ and $f\ge3$ we have $A_0,B_0\ge2+B'_1\ge0$, $B_1\ge1+B'_0\ge-1$ and $B_2\ge1+B'_1\ge-1$.

Since $m\ge2$, (4) gives $B_2\ge-2$, so some $a\in S$ has $\operatorname{val}(a)\ge0$, and the corresponding row satisfies $\ell(XZ)\ge D$. Hence $\rho_n(2n-4)=2n-4$, and with step one the equality holds for all $D$ stated. For $n=4,5,6$ the set $S$ is respectively $\{0,1\}^3$; the $48$ points in which at most one of the coordinates $2$, $3$ is $-1$ or $2$ and all other coordinates lie in $\{0,1\}$; and the $128$ points in which at most one of the coordinates $2$, $3$, $4$ is $-1$ or $2$ and all other coordinates lie in $\{0,1\}$. No attempt is made here to minimise the number of rows.

By monotonicity $\rho_n(2n-3)$ is $2n-4$ or $2n-3$; it is $2n-4$ for $n=3,4,5,6$ (for $n=5$ by the computer-assisted proof above, for $n=6$ by the next paragraph) and undetermined for $n\ge7$. On the other hand, $\rho_n(D)\le J(\ell_1^{n-1})D+\tfrac{n-1}2+2(n-2)$ and the bound $J(\ell_1^{n-1})\le\tfrac{n-1}n$ of [E.8.1.19.1](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap) give $\rho_n(D)\le D-1$ for $D>\tfrac12n(5n-9)$, so for each $n$ only finitely many $D$ satisfy $\rho_n(D)=D$.

**$\rho_6(9)=8$ (a computer-assisted proof).** The lower bound follows from $\nu_5(9)=8$ above and $\rho_n(D)\ge\nu_{n-1}(D)$; a direct witness is the eleven points $(0,0,0,0,0)$, $(2,2,2,2,1)$, $(-3,-1,1,2,1)$, $(-3,1,2,0,0)$, $(-3,2,2,-1,0)$, $(1,-1,2,-1,1)$, $(2,-1,1,-1,0)$, $(2,-1,2,-1,1)$, $(2,2,1,2,0)$, $(-3,2,1,-1,1)$, $(-3,-1,2,2,0)$ of $\mathbb Z^5$, at pairwise distance at most $9$, while no lattice point is within distance $7$ of all of them; lifting by $\sigma$ gives the bound. Upper bound: suppose a family of rows has pairwise distances at most $9$ but lies in no ball of radius $8$. By $\nu_5(9)=8$ some lattice point $c$ is within distance $8$ of every horizontal projection (call such a $c$ a core centre); right multiplication is an isometry, so we may take $c=0$. Three lemmas proved by hand support the whole search. (a) If axis $i$ or axis $j$ carries a letter, changing one parameter of that letter adjusts $x_{i,j+1}$ at will and moves only the entries with row index at most $i$ and column index at least $j+1$; treating the entries in increasing order of $j-i$, only the entries whose two end axes are both unused remain constrained. (b) The separator lemma: let axis $k$ carry $N=\lvert h_k\rvert\ge3$ letters of one sign, with $a$ unused axes to its left and $b$ to its right; if $\min(a,b)\le1$, or $N\ge4$ and $\min(a,b)\le2$, then words for the left and right blocks combine into a word for the whole matrix with the same number of letters on every axis. The condition cannot be dropped: for $a=b=2$ and $N=3$ the $3\times3$ block to be realized must be a sum of three rank-one matrices $(a_t,1)^{\mathsf T}(1,b_t)$, and when both marginal sums are divisible by $3$ the inner $2\times2$ block has rank at most $1$ modulo $3$. (c) On a run of axes where the rows have equal horizontal projections, the least number of pairs is half of a bi-invariant length and hence a metric. By (a) and (b), if the horizontal projection $y$ of a row $X_pZ$ can leave at most one unused zero axis inside each segment between separators at the cost of at most $\lfloor(8-\lvert y\rvert_1)/2\rfloor$ extra pairs, the row lies in the ball for every $Z$ with horizontal projection $0$; exactly $2480$ demanding projections fail this test, forming $210$ classes under sign changes and reversal, and $(0,0,\pm3,0,0)$ is not among them, so the exceptional case of (b) never enters. The certificate excludes the demanding classes one by one: each node fixes some rows and some facts of the form "every word for the difference of two rows has at least so many pairs on this run of axes", prescribes $Z$ on some blocks so that one row is there exactly the shortest standard word, and requires some row of the family to be kept out of the ball. Either the horizontal projection of some row is at distance more than $8$ from $c$ (far), with one child for each possible projection; or all rows are within $8$ (near), so $c$ is a core centre, excluded types cannot occur, the row kept out is demanding, and each admissible choice of its unused axes forces at least one pair on some block, which yields facts about the difference of two rows and the level fact "at least $s+1-\ell$ pairs", where $\ell$ is the number of extra pairs spent on filling zero axes and $s$ the number of pairs allowed. Every case must match a child or contradict the facts already present; the contradiction test is that a shortest word for the difference of two rows has at most $(9-\lvert h_i-h_j\rvert_1)/2$ pairs, disjoint runs of axes add, and the triangle inequality of (c) transports the bounds. The certificate has $210$ roots, $41024$ nodes, $11438$ far cases and $368678$ near cases; three separately written checkers that share no code, each recomputing the candidate sets at every node, accept it, and all three reject every one of the $447$ variants obtained by deleting a subtree, clearing a near flag, dropping the prescription of $Z$ or strengthening a fact, as well as the certificate run with wrong parameters. Hence $\rho_6(9)=8$. This is not formalized and is not counted as Lean verification.

**$\rho_6(10)=9$ (a computer-assisted proof).** Here $\nu_5(10)=8$, and the two lower bounds above, $\rho_n(D)\ge\nu_{n-1}(D)$ and $\rho_n(D)\ge\lceil(3D+n-4)/4\rceil$, both give only $8$, while $\rho_6(10)=9$: at diameter $10$ the vertical entries make the required radius larger by $1$ than the horizontal projections require. For the lower bound take the sixteen points $(4,1,0,0,0)$, $(3,0,-1,1,0)$, $(0,2,0,1,3)$, $(3,1,-1,1,-1)$, $(-2,1,-1,1,0)$, $(1,1,0,-1,3)$, $(1,2,-1,0,4)$, $(0,2,0,2,-2)$, $(-1,2,0,1,-2)$, $(3,2,-1,0,1)$, $(-2,2,-1,0,2)$, $(2,1,0,0,3)$, $(-2,3,-1,0,1)$, $(-3,2,0,1,1)$, $(1,1,0,0,-2)$ and $(0,1,-1,1,-3)$ of $\mathbb Z^5$, call them $H$, and let $F$ be the set of all rows whose horizontal projection lies in $H$ and whose ten vertical entries lie in $\{0,\dots,7\}$. (d) If $h$ has $z$ zero coordinates, every row $X$ with horizontal projection $h$ satisfies $\ell(X)\le\lvert h\rvert_1+2\max(z-1,0)$. Proof: if there is a zero coordinate, set one zero axis $k$ aside. Write $X$ as $TY$, where $T=I+ce_6^{\mathsf T}$ carries the last column and $Y$ has last column $e_6$; the letters of axis $5$ have the form $I\pm ue_6^{\mathsf T}$ with $u_5=1$, and their product adds the $\pm u$, so $\lvert h_5\rvert$ letters of one sign if $h_5\ne0$, or one pair of opposite signs if $h_5=0$, give $T$, the $u$ of the first letter taking up arbitrary $c_1,\dots,c_4$. Repeat with the next-to-last column until axis $k$ is reached (down to column $2$ if there is no zero coordinate), then peel off the rows from the first one on in the same way; what is left is the $2\times2$ block of axis $k$ with entry $0$, the identity. For any two points of $H$ the bound for their difference is at most $10$, so $F$ has pairwise distances at most $10$. (e) A word of length at most $8$ with horizontal projection $y$ contains at most $\lfloor(8-\lvert y\rvert_1)/2\rfloor$ cancelling pairs of letters; if $i<j$ are consecutive axes carrying no letter, the block with rows and columns in $i,\dots,j+1$ is affected only by the letters of the axes strictly between them, so modulo $8$ it lies in the finite set of products of those letters, and $x_{i,i+2}=0$ if $j=i+1$. (f) Let $V\in U_5(\mathbb Z)$ have horizontal projection $0$, let $a_{13},a_{24},a_{35}$ be non-zero multiples of $4$, $a_{14}\equiv a_{25}\equiv2\pmod4$ and $a_{15}$ odd; then $\ell(V)=6$. By (d), $\ell(V)\le6$. If two pairs of letters sufficed, then by (e) no two adjacent axes could both be unused (otherwise $a_{i,i+2}=0$ for the corresponding $i$), so the axes used are $\{1,3\}$, $\{2,4\}$ or $\{2,3\}$, with one pair each. For $\{1,3\}$ the block with rows and columns in $2,\dots,5$ comes only from the pair on axis $3$; writing $\alpha_t$ (row $2$) and $\beta_t$ (column $5$) for their free parameters, $a_{24}=\alpha_1-\alpha_2$, $a_{35}=\beta_1-\beta_2$ and $a_{25}=\alpha_1\beta_1-\alpha_2\beta_2=\alpha_2a_{35}+a_{24}\beta_2+a_{24}a_{35}$, which is divisible by $4$, a contradiction; $\{2,4\}$ is symmetric. For $\{2,3\}$ the product of the two letters of one axis has no cross term, and the cross terms between the axes come only from pairs with the axis-$2$ letter before the axis-$3$ letter; since $a_{13}\equiv a_{35}\equiv0$, the row-$1$ parameters of the two axis-$2$ letters have a common residue $a$ modulo $4$ and the column-$5$ parameters of the two axis-$3$ letters a common residue $g$ modulo $4$, and multiplying out gives $a_{15}\equiv a\,a_{25}+g\,a_{14}-ag\,a_{24}\pmod4$, whose right side is even, a contradiction. Suppose $Z^{-1}$ is the centre of a ball of radius $8$ containing $F$, that is, $\ell(XZ)\le8$ for every row $X$ of $F$, and put $q=-h(Z)$; then every point of $H$ is within $\ell_1$-distance $8$ of $q$, and there are exactly $172$ such lattice points $q$. For each of them, two programs that share no code give a point $h\in H$ and a matrix $W$ with horizontal projection $y=h-q$, and check that every integer matrix with horizontal projection $y$ congruent to $W$ modulo $8$ has length greater than $8$ (one program enumerates all products of words of length at most $8$ modulo $4$, the other excludes the distributions of letters one by one as in (e)): for $156$ of the points $q$ classes modulo $4$ suffice; the other $16$ can only use a row of type $(\pm3,0,0,0,0)$ or its reversal, and taking the block of $W$ on the other four axes to satisfy the conditions of (f) makes the length at least $3+6=9$. Take for $X$ the row congruent to $WZ^{-1}$ modulo $8$ with horizontal projection $h$ and vertical entries in $\{0,\dots,7\}$; then $X\in F$, while $XZ$ has horizontal projection $y$ and is congruent to $W$ modulo $8$, a contradiction. So $F$ lies in no ball of radius $8$, and $\rho_6(10)\ge9$. The upper bound uses the method of the previous paragraph with radius $9$: by $\nu_5(10)=8$ some lattice point is within distance $9$ of every horizontal projection, and it is taken as the core centre; there are exactly $3088$ demanding projections in $254$ classes, and the certificate has $254$ roots, $7922$ nodes, $1442$ far cases and $41733$ near cases; three separately written checkers that share no code accept it, and all three reject all $23$ variants obtained by deleting a subtree, deleting a root, clearing a near flag or strengthening a fact, as well as the certificate run with wrong parameters. Hence $\rho_6(10)=9$; $\rho_6(D)$ for $D\ge11$ and $\rho_n(2n-3)$ for $n\ge7$ remain undetermined. This is not formalized and is not counted as Lean verification.

::: {.problem #prob-appe-integral-u5-larger-dimension-radius title="Integral group fitting in higher dimensions and at general radii"}
The frozen theorem [@thm-appe-integral-u5-minimum-three] gives the minimum obstruction size in $U_5(\mathbb Z)$ for conjugate-elementary word length at fitting radius $3$ and pairwise distance bound $6$; the manual derivation above shows that, when $U_n(\mathbb Z)$ is equipped with the analogous generating set of conjugates of signed adjacent transvections, the minimum obstruction size is three for every $n\ge5$ and every radius $r\ge1$, and also for $n=4$ at $r=1$; it is four for $n=3$ at every radius, and also for $n=4$ at every radius $r\ge2$. At large scale the Jung constant is $J(\ell_1^{n-1})$, $\rho_3$, $\rho_4$ and $\rho_5$ are determined for every $D$ ($\rho_5(D)$ for $7\le D\le18$ by a computer-assisted proof), $\rho_6(9)=8$, $\rho_6(10)=9>\nu_5(10)$, and $\rho_n(D)=D$ for $D\le2n-4$, by the derivations above. The exact values of $\rho_n(D)$ for $n=6$ and $D\ge11$ and for $n\ge7$ and $D\ge2n-3$ are undetermined, and so is whether $\rho_n(D)=\nu_{n-1}(D)$ for $n\ge6$ and all sufficiently large $D$. More generally, what are the optimal chordal reconstruction constants in non-abelian nilpotent word metrics?
:::
