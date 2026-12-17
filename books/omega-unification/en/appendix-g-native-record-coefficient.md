# Optimizing the native independent-record coefficient

## Complement masks and the three-bit boundary {#ou-native-slot-complement-bound}

In the [conditional construction](appendix-g-native-bypass-depth.md#ou-native-slot-conditional) only masks of size at most three need nonnegative preliminary masses. This reduces the full-model bound to $C_*<2.024238$.

Fix the ratios and take $p=Cg^{2/3}$ on the same regular branch. Let $D_M$ be the negative part of the provisional zero-mode mass at a mask $M$ of size at least four. The debit ratios are bounded, so $D_M=O(Q(M))=O(p^4)$. At $N=M^c$ apply the [commuting correction](appendix-g-native-bypass-depth.md#ou-native-slot-advantage) with multiplier $D_M$, adding $D_M A_k$ at $N$ and $D_M B_k/6$ at each neighbour in mode $k$. It preserves the entire overlap table.

Write $\chi_N(H)=(-1)^{|N\cap H|}$. Since $A_6=1$ and $(-1)^j\chi_N(H)=\chi_M(H)$, move the new sixth-mode credit to mode zero at $M$. All even corrections are nonnegative. Negative corrections occur only at odd modes on masks of size at most three. There the original mass is at least a constant times $D\ell p^3$, which dominates the total debit $O(p^4)$ since $p=o(D\ell)$. This repairs all 22 large masks simultaneously.

Restrict the graph to masks of size at most three. Edges leaving this set contribute only $1/r$ at their retained end, arbitrarily small for a sufficiently large fixed ratio. The component with highest bit five has 16 vertices. It is connected by deleting optional bits. Every other nonempty mask component embeds by moving its highest bit to five and keeping all lower bits, preserving the number of later present bits. The empty mask is isolated. Thus the largest spectral radius $\rho_3$ occurs on this component.

For its adjacency matrix $G$ set $x=(6I+G)^{300}\mathbf1$. Every ratio $(Gx)_M/x_M$ lies between $4.91646455282$ and $4.91646455283$ by integer comparison. Applying the Perron ratios on retained edges and allowing strict slack for the boundary gives
$$
C_*\le[(2-\sqrt2)\rho_3]^{2/3}<2.024238.
$$

### Necessity for a restricted simulator

Keep the prescribed conditional pair masses, allowing the early probabilities to vary with $g$. Require the remaining draws to repeat an orthogonal endpoint with an arbitrary sign mask. For every $H$ partition its positions into two histories with $j=0$ or $1$ according to parity. A repeated draw with one-step overlap $c$ and mask $N$ gives
$$
\frac{1+c}{2}\chi_N(H)+\frac{1-c}{2}\chi_{N^c}(H).
$$

All Walsh coefficients of the residual are therefore nonnegative. From the provisional signed representation, the coefficient at $M$ before the pair debit and neighbour shifts is $A Q(M)+(1-A)Q(M^c)$ with $A=\sum_k u_k(1+\cos(k\pi/6))/2$. For retained masks this is at most $Q(M)$, and the shifts divided by that mass are $O(g/p)$. Hence the pair debit ratio is at most $1+o(1)$ at every retained vertex when $p\sim Cg^{2/3}$ with $C>0$.

On an internal edge with early probability $u$, its two exact debit ratios are $K/R$ and $KR$, where
$$
R=\sqrt{\frac{u(1-p)}{p(1-u)}},\qquad
K=\frac{2gv^2 q}{\beta p^{3/2}\sqrt{1-p}}.
$$
Weight by squared Perron coordinates and use the arithmetic-geometric mean inequality on each internal edge. This gives $K\rho_3\le1+o(1)$, forcing $C\ge[(2-\sqrt2)\rho_3]^{2/3}$ in this restricted class. The argument does not impose this lower bound on arbitrary native draws.
Commutativity alone does not ensure this Walsh positivity. Uniformly permute the quarter-turn exponents $k=(0,0,0,1,2,3)$ over the six positions on a common rotation plane. For any balanced partition of each difference set the empty-mask coefficient equals
$$
\frac1{64}\sum_{\substack{\delta\in\{-1,0,1\}^6\\\sum_i\delta_i\in\{0,1\}}}
\frac{\cos(\pi k\cdot\delta/2)}{\binom{\|\delta\|_1}{\#\{i:\delta_i=1\}}}
=-\frac1{60}.
$$
Indeed permutation averaging and summing over difference sets is equivalent to averaging the positive positions uniformly within each set. The finite sum uses only integer cosines. This example tests the sign argument alone.

## Transferring mass between triple masks {#ou-native-slot-double-transfer}

The [three-bit boundary](#ou-native-slot-complement-bound) can be improved by allowing commuting rotations to vary across positions. Under the same regular branch hypotheses we obtain $C_*<1.962593$.

Number the positions zero through five. For an exponent vector $k$ let $T(k)$ average $\cos(\pi k\cdot\delta/6)$ over permutations of its first five entries. These tables are realized by powers of the native rotation on its $\pi/6$ plane. Write $L(a,b,k)$ for the table with constant exponent $k$ increased by six at $a$ of the first five positions and by $6b$ at position five. Put
$$
H=L(2,1,0),\quad J=L(3,0,0),\quad
P=T(3,3,3,8,8,2),\quad R=T(4,4,4,9,9,3).
$$

The vector $H-\sqrt3 J+(96\sqrt3-160)(P+R)$ belongs to the span of $L(a,b,k)$ with $b=0,1$, $0\le a\le2-b$ and $0\le k\le5$. To verify this, group the 729 ternary differences by the counts of positive and negative entries among the first five and the last entry. For each exponent list sum twice the cosine on each of the 63 classes using the table
$$
(2,\sqrt3,1,0,-1,-\sqrt3,-2,-\sqrt3,-1,0,1,\sqrt3)
$$
indexed by $k\cdot\delta$ modulo twelve. These sums differ from the averaged entries only by a common row scaling. Elimination over $\mathbb Q(\sqrt3)$ gives rank 25 for the 30 columns, unchanged on adjoining the stated vector. Subtract its low-mask representation to get a zero table with positive coefficients on $P,R$.

Move the distinguished position five to position $a$ by permutation and multiply the zero table by $10x_a p^3(1-p)^3$. Use $x_4=0.05316543$, $x_5=0.14462702$ and zero elsewhere. Both triple orbits have ten members. Thus the available mass relative to $Q(M)$ on a triple becomes
$$
W(M)=1+\sum_{a\in M}x_a-\sqrt3\sum_{a\notin M}x_a .
$$
Use $W=1$ below this layer. Changes on smaller masks cost $O(p^3)$, absorbed by strict slack in mode zero and by the other available masses of order at least $Dp^2$ since $p=o(D)$. The large-mask complement repair still costs only $O(p^4)$ per affected entry.

For highest bit $m=1,\ldots,5$, the square of $W^{-1/2}GW^{-1/2}$ on the block of two-bit masks is
$$
\mathbf1\mathbf1^\top+\sum_{0\le i<j<m}
\frac{(e_i+2e_j)(e_i+2e_j)^\top}{W(\{i,j,m\})}.
$$
The singleton connects once to every pair and each triple has multiplicities one and two as displayed. Replacing $\sqrt3$ by $1.732050808$ decreases the budgets weakly while keeping them positive. For each resulting matrix $A_m$, rational arithmetic gives positive leading principal minors for $22.029864 I-A_m$. Thus every generalized Perron radius is below $\sqrt{22.029864}$. Using $Gz=\rho Wz$ gives load $\rho W(M)$ at each vertex by the same edge ratios. Keeping strict slack for boundary edges yields
$$
C_*\le[(2-\sqrt2)^2\,22.029864]^{1/3}<1.962593 .
$$

## Optimizing the six transfers {#ou-native-slot-transfer-envelope}

Consider all nonnegative amounts $x_0,\ldots,x_5$ in the [permuted transfers](#ou-native-slot-double-transfer) with all twenty triple budgets positive. Denote the displayed pair-block matrix there by $L_m(x)$ and the infimum of $\max_m\lambda_{\max}(L_m(x))$ by $F$. Then
$$
22.02986<F<22.029864.
$$

The preceding construction gives the upper bound. For the lower bound, summing the twenty budgets gives $20+10(1-\sqrt3)\sum_a x_a>0$, hence $\sum_a x_a<3$. Replace $\sqrt3$ by the smaller rational $1.73205080756887$. The budgets increase weakly, so the matrices decrease weakly in positive semidefinite order. Take the Rayleigh quotients $f_4,f_5$ of the resulting matrices on the following vectors
$$
z_4=(32206648,39268179,50295902,69936143),
\quad z_5=(30608165,35623535,42604611,52988705,56312949).
$$

Each quotient is convex since its nonconstant terms are nonnegative multiples of reciprocals of positive affine functions. At the preceding two-position choice $x^0$, put $v_m=f_m(x^0)$ and $d_m=\nabla f_m(x^0)$. With zero-based indices take
$$
t=\frac{d_5[4]}{d_5[4]-d_4[4]},\qquad d=t d_4+(1-t)d_5 .
$$
Direct rational substitution gives $0<t<1$. Weight the two supporting affine functions by $t,1-t$ and use the bound on the sum of the amounts. This yields
$$
F\ge t v_4+(1-t)v_5-d\cdot x^0+3\min(0,\min_i d[i])>22.02986 .
$$
Thus $[(2-\sqrt2)^2 F]^{1/3}$ lies between $1.962592$ and $1.962593$. The lower endpoint limits this particular family of spectral certificates. Other native constructions may improve the full coefficient.

## Arbitrary permutations of the two rotations {#ou-native-slot-orbit-cone}

In the [triple correction](#ou-native-slot-double-transfer), allow arbitrary nonnegative coefficients on every permutation of $(3,3,3,8,8,2)$ and $(4,4,4,9,9,3)$. Allow signed coefficients on the low masks of size at most two in modes zero through five and on the zero-mode triples. Among corrections with identically zero overlap table, the possible triple coefficients are exactly the nonnegative combinations of
$$
c_i(M)=(1+\sqrt3)1_{i\in M}-\sqrt3,\qquad i=0,\ldots,5.
$$
The earlier construction gives each generator. To prove necessity, average over permutations of any three positions. In the averaged table use one column per orbit with its total coefficient. Entries are sums of doubled cosines over the corresponding ternary difference orbit, as before.

The resulting 270 rows have 72 low columns, 38 rotation columns and eight triple columns. Elimination over $\mathbb Q(\sqrt3)$ gives ranks 101 and 97 with and without the triple columns. The projection of the kernel onto the triple coordinates therefore has dimension $8-101+97=4$. The three individually fixed generators and the average of the other three give four independent vectors there.

Let $V$ be the span of the six generators in the original twenty coordinates. Projection onto $V$ commutes with all permutations. The component perpendicular to $V$ of a feasible triple vector thus averages to zero under each three-position subgroup. Every triple is fixed by one such subgroup, so each coordinate of that component vanishes. The representation $\sum_i x_i c_i$ is unique, since comparing triples differing in one position forces all coefficients in a dependence to coincide and $\sum_i c_i\ne0$.

Now average over the first four positions, preserving $x_4,x_5$. Write $m(k)$ for the total mass on the resulting orbit of $k$. On the kernel of this 135-row matrix the following relations hold
$$
\begin{aligned}
x_4&=\tfrac{5+3\sqrt3}{768}[m(3,3,8,8,2,3)+m(4,4,9,9,3,4)],\\
x_5&=\tfrac{5+3\sqrt3}{768}[m(3,3,8,8,3,2)+m(4,4,9,9,4,3)].
\end{aligned}
$$
To check, eliminate the 48 low columns, project the kernel to the four triple and sixteen rotation coordinates, and test these identities on its four basis vectors. Convert each triple orbit total back to an individual coordinate by dividing by its orbit size. Both displayed expressions are nonnegative. Relabelling proves the assertion for every position. Thus the [six-transfer bound](#ou-native-slot-transfer-envelope) still applies to this larger choice of coefficients. Other rotation lists remain outside this argument.

## Transfers prescribed by a subset {#ou-native-slot-nested}

We first spell out how a spectral bound gives a probability law for any fixed finite combination of the transfers below. Use the [conditional preparation](appendix-g-native-bypass-depth.md#ou-native-slot-conditional) with $u=pr^2$. For $U=N\cup\{b\}$ and $V=U\cup\{a\}$ the unconditional mass $m_{abN}$ times the mask probabilities divided by $Q$ gives the two exact debits
$$
\frac{2gv^2 q}{\beta p\sqrt{u(1-u)}}\left(\frac{1-u}{1-p},\frac{u}{p}\right).
$$
Their limits are $(2-\sqrt2)C^{-3/2}(1/r,r)$. The mixed term belongs to this same normalized draw and adds no mass on the diagonal. On each nontrivial retained component take $Gz=\rho Wz$, $z>0$, and $r=z_U/z_V$. Thus the limiting load before the common factor is $(Gz)_M/z_M=\rho W(M)$. Replacing budgets by smaller positive ones increases the pair-block matrix in semidefinite order because each variable term is a positive rank-one matrix divided by a budget.

With strict spectral slack choose fixed large ratios on outgoing edges, which cost only $1/r$ at retained ends. There are finitely many terms, so all retained zero-mode masses are positive for small $g$. Signed low corrections of order $p^3$ fit below triples because the other modes there have mass at least of order $Dp^2$ and $p=o(D)$. Apply the [complement repair](#ou-native-slot-complement-bound) to all remaining deficits, whose total is $O(p^4)=o(D\ell p^3)$. The new commuting atoms have nonnegative weights. Every table identity includes the diagonal where each normalized draw equals one, so the final nonnegative masses sum to one.

Put $s=\sqrt3$. For any $b$-element subset $B$ of the six positions, $1\le b\le3$, the following changes of triple masses are possible in the [transfer construction](#ou-native-slot-double-transfer).
$$
d_B(M)=\mathbf1_{B\subseteq M}-s^b\mathbf1_{B\cap M=\varnothing}.
$$

Move $B$ to the last $b$ slots and average each exponent word within both groups independently. Use the following additional words, with A denoting ten.

~~~text
1  333882 444993
2  29992A 33342A 33392A 339922
3  222244 2222AA 224444 229999 23AAAA 248333 249333
   24AAAA 333249 33324A 333288 333388 348222 349222
   388222 44423A 4443AA 444489 44448A
~~~

Let $L(i,j,k)$ raise the constant exponent $k$ by six at $i$ positions outside and $j$ inside $B$. Form a matrix $T$ of the averaged tables in order of increasing $j,i,k$ (last index fastest), $i+j\le2$, $j\le b$, $0\le k\le5$, followed by the indicated words. As before sum doubled cosines of a representative word over each difference orbit. This multiplies each averaged row by twice its orbit size. Solve
$$
Tx=\binom{6-b}3\big(s^b L(3,0,0)-L(3-b,b,0)\big).
$$
Reduced row elimination over $\mathbb Q(s)$ with free variables zero gives consistent systems of respective (rows, columns, rank) $(63,32,27),(90,40,34),(100,55,49)$. All last $2,4,19$ entries respectively are positive. For $b=2$ they are $16,16,48,48$. Both triple orbits have size $\binom{6-b}3$, so moving the right side to the left gives exactly $d_B$ per triple. The diagonal ensures zero total change. Scaling by $x_B p^3(1-p)^3$ with fixed $x_B\ge0$ leaves the same lower-layer slack and complement repair as before.

The debit $s^b$ is minimal for this pattern with signed low terms and positive commuting grid draws. Pair each position of $B$ with a distinct outside position and pair the rest. For angles $a,c$ in each pair use the factor
$$
1-\cos(a-c)+(2-s)(\cos c-\cos a)
$$
when $a$ belongs to $B$, omitting the last term for outside pairs. For unequal cosines the ratio $(1-\cos(a-c))/|\cos c-\cos a|$ equals $|\sin((a-c)/2)/\sin((a+c)/2)|$. For odd grid differences it is at least $\tan(\pi/12)=2-s$ by parity of the sum, and for nonzero even differences modulo twelve at least $1/2$. Thus the product is nonnegative. By disjointness and product-to-sum it is linear in the table. Every low term has an equal pair and vanishes. Only masks splitting every pair contribute. There are $2^{3-b}$ such masks in each charged orbit, with respective scores $8(1\pm(2-s))^b$. Their ratio forces the claimed price.

## Optimizing all 41 subset transfers {#ou-native-slot-nested-envelope}

Let $F$ be the infimum of $\max_m\lambda_{\max}(L_m)$ with $W(M)=1+\sum_B x_B d_B(M)>0$ on every triple, $x_B\ge0$, $1\le |B|\le3$. Then
$$
21.512157964051<F<21.512157964053,\qquad
1.947096761397<((2-\sqrt2)^2F)^{1/3}<1.947096761398.
$$

At $x^0$ take the following amounts on the last one, two and three positions respectively, zero elsewhere.
$$
10^{-15}(100479783035649,99715240032364,52529267547405).
$$
Substitute $s_+=1.7320508075688773$ for $\sqrt3$ throughout the debits $s^{|B|}$. This decreases budgets weakly. Direct rational substitution gives positive budgets and positive leading principal minors of $21.512157964053 I-L_m$ for $2\le m\le5$. The remaining block has eigenvalue one.

For the lower bound substitute $s_-=1.7320508075688772$ instead. This increases budgets weakly on the entire feasible set. Let $f_m$ denote the resulting Rayleigh quotient on $z_m$, using the following rows in increasing order of $m$.
$$
\begin{aligned}
z_2&=(472207258648273,881487552311366),\\
z_3&=(368465567087231,501118538906101,783015539970760),\\
z_4&=(323296473572478,393740305233718,503434930413332,697854736352617),\\
z_5&=(306109514364808,355069339423490,422672503902449,517028730467533,578145289466821).
\end{aligned}
$$
Form $G$ with columns $\nabla f_m(x^0)$, and restrict its rows to the three active sets to get $G_A$. Solve $\mathbf1^\top t=1$, $G_A t=0$. Rational elimination gives a unique positive solution (approximately $0.003296,0.038653,0.213912,0.744139$), with all 38 remaining entries of $Gt$ strictly positive. Each quotient is convex by the reciprocal formula. Its tangent contributes to the following bound.
$$
\max_m\lambda_{\max}(L_m(x))\ge\sum_m t_m f_m(x^0)+(Gt)^\top x
\ge\sum_m t_m f_m(x^0)>21.512157964051.
$$
The last constant sum is independent of $x$. Bracket $\sqrt2$ between $1.4142135623730950$ and $1.4142135623730951$ to obtain the coefficient bounds. Only the upper endpoint transfers to the unrestricted native problem.

## A limit of the pair tests {#ou-native-slot-pair-obstruction}

Split the positions into two groups of three. For a triple meeting the second group in $j$ positions assign the mode-zero change
$$
(y_0,y_1,y_2,y_3)=(1,-1,s/3,-s/9),\qquad s=\sqrt3.
$$
This change passes all the [pair product tests](#ou-native-slot-nested) but cannot be completed to a zero table by signed low terms and nonnegative commuting grid draws.

There are $r=1$ or $3$ crossing pairs. Only split masks contribute. Summing over orientations of internal pairs gives a positive common factor. Up to positive scaling the test on the change is
$$
\sum_{u\in\{0,1\}^r}y_{|u|+(3-r)/2}
\prod_{i=1}^r (1+\epsilon_i(2u_i-1)(2-s)).
$$
For $\epsilon_i=\pm1$ direct substitution gives nonpositive values, with equality when all signs are positive. Intermediate tilts follow by multilinearity. Hence any positive atom must vanish on every such equality test, including those with untilted internal pairs.

Here is a finite separation certificate. Average within the two groups and use the preceding doubled cosine orbit sums with rows ordered by lexicographically sorted ternary triples in each group. Of the $364^2$ pairs of sorted exponent triples retain a word exactly when every matching contains an equal internal pair or a crossing pair $(a,c)$, first group first, satisfying
$$
1-\cos(a-c)+(2-s)(\cos a-\cos c)=0.
$$
This leaves 4320 words. Form a matrix with the low columns $L(i,j,k)$ from the $b=3$ case, the following 19 words, and the final column $Y=\sum_{j=0}^3\binom3j^2 y_j L(3-j,j,0)$.

~~~text
000033 699666 AAA22A 448888 222255 8BB888 2AA222 444488 033000 666699
255222 555225 88A399 335224 233229 113222 449334 888779 99A6AA
~~~

Solve the transposed system with right side the last unit vector and free variables zero. Elimination over $\mathbb Q(s)$ gives rank 50 and a consistent system. Taking the dot product of this solution with each retained column gives 170 distinct values, all nonnegative (compare opposite signs in $a+bs$ by comparing $a^2$ and $3b^2$). Thus the functional kills the low columns and scores one on $Y$. No nonnegative sum of retained columns can cancel it.

## Exact distance to the commuting grid cone {#ou-native-slot-grid-distance}

Let $K$ consist of all real changes on the twenty mode-zero triples that can be completed to a zero table by signed low terms and nonnegative commuting grid draws. For the [pair-test example](#ou-native-slot-pair-obstruction) $y$, the unique closest point in the maximum norm is $y-r\mathbf1$, where
$$
r=\frac{96387884\sqrt3-148202269}{137469036}
\in(0.136368478804,0.136368478805).
$$

Use the preceding orbit sums. Put $T_j=L(3-j,j,0)$, $n_j=\binom3j^2$, $E=\sum_j n_j T_j$ and $Y=\sum_j n_j y_j T_j$. Form $M$ with the 36 low columns in increasing $(j,i,k)$ order, the following 21 words and finally $E$.

~~~text
000039 01100B 029000 123223 145111 158888 22224A
233344 237333 244123 244337 245123 24A222 269666
33313B 33334B 344345 444149 455566 566677 666336
~~~

Take the pivot columns $J$ of $M$ and $I$ of $M^\top$ in their original order. Over $\mathbb Q(\sqrt3)$ both have size 52 and $J$ includes the last 22 columns. With $B=M_{I,J}$ compute $x=B^{-1}Y_I$. Direct substitution gives $M_{:,J}x=Y$, the last entry is $r$ and the 21 preceding entries are strictly negative. Moving these 21 terms to the other side realizes $y-r\mathbf1$.

Extend the last row of $B^{-1}$ by zero outside $I$ to a functional $g$. It kills all low columns and has $g(E)=1$, $g(Y)=r$ and $g(T_j)>0$ for all four indices. To check the grid, for each pair of nondecreasing triples in $\{0,\ldots,11\}$ multiply the doubled cosine orbit column by $57187118976g$. Write the result as $p+q\sqrt3$ with integral $p,q$. For opposite signs test $p(p^2-3q^2)>0$, otherwise test $p+q\ge0$. All 132496 columns pass, with 3340 zeros.

Average any completion of $z\in K$ within the two groups. This gives $\sum_M g(T_{j(M)})z_M\le0$, since the added draws have nonnegative scores. These twenty strictly positive weights sum to one and their weighted average on $y$ is $r$. Thus $\|y-z\|_\infty\ge r$, with equality only when every $y_M-z_M=r$. This also covers changes without group symmetry.

## A fourth transfer across two groups {#ou-native-slot-fourth-transfer}

With $s=\sqrt3$ take the [two groups](#ou-native-slot-grid-distance) in their original order. For a triple meeting the last group in $j$ positions one can realize the change
$$
h_j=(-1,-1,s/3,s/9)_j.
$$
Here the words list the **last group first**. Swap their halves before forming columns.

~~~text
000039 012333 015555 028333 033000 147444 22229B
224338 226336 228338 229888 23344A 3333AA 333456
337144 338144 369333 444147 4444BB 666226
~~~

Append these columns to the 36 low columns. Solving for $\sum_j n_j h_j T_j$ by reduced row elimination over $\mathbb Q(s)$ gives rank 50, a consistent system and, with free variables zero, strictly negative coefficients on all twenty appended columns. Moving them across gives positive draws. The low terms are absorbed as in the [subset construction](#ou-native-slot-nested).

Use the three nested transfers on the last one, two and three positions followed by $h$, with amounts
$$
10^{-14}(10038265113129,9023178427551,5255587394558,2836264364160).
$$
Use the [same pair blocks](#ou-native-slot-nested-envelope) and the same rational brackets for both roots. Round $s$ upward in debits and downward in credits. Every budget and every leading principal minor of $21.50303739436 I-L_m$ is positive by rational substitution. Thus $C_*<1.946821550483$ under the same branch hypotheses.

For a restricted lower bound allow the 41 previous directions and the twenty permutations of $h$. Every direction decreases the sum of budgets by more than four, so the sum of nonnegative amounts is below five. Reverse both roundings and use the previous convex support argument at the displayed amounts. Take the following Rayleigh vectors in increasing block order and weights $10^{-9}(3273548,38288256,214636876,743801320)$.

~~~text
472217875 881481865
368483298 501131526 782998884
328714521 403379557 521932638 675883139
308204760 358997779 429835966 509222317 576250027
~~~

For the weighted tangent $a+d^\top x$ direct rational evaluation gives $a+5\min(0,\min_i d_i)>21.50303$. Thus the coefficient for this family lies between $1.9468213$ and $1.946821550483$. The lower endpoint applies only to these 61 directions.

## All two-group symmetric transfers {#ou-native-slot-two-groups}

Allow sums of grid corrections as in the [grid cone](#ou-native-slot-grid-distance), each change invariant under permutations within two nonempty groups of its own choice. The sum need not have any symmetry. For the infimum $F$ of the maximum pair-block eigenvalue over positive triple budgets in this class,
$$
21.50303150742<F<21.503031507442,\qquad
1.94682137282<((2-\sqrt2)^2 F)^{1/3}<1.946821372821.
$$
Only the upper endpoint bounds the full native problem.

Add a fifth change to the [four previous transfers](#ou-native-slot-fourth-transfer). Its entries are $(1,0,-3)$ by intersection size with $\{0,1\}$. List these two positions last for orbit elimination. Append the following words to the 36 low columns for the four plus two split.

~~~text
22220B 22225B 22229B 299908 299968 333306 333316
333356 333846 338844 38888B 555511 555528 666633
~~~

Reduced row elimination for $4L(3,0,0)-12L(1,2,0)$ gives rank 44 and a consistent system. Taking free variables zero gives strictly negative coefficients on all 14 words, so moving them across supplies positive draws. In the previous order followed by the fifth change, take amounts
$$
10^{-15}(100371624456387,90252332092173,52301595270788,28008656251254,544212480625).
$$
Round $s=\sqrt3$ up to $1.7320508075688773$ in debits and down to $1.7320508075688772$ in credits, before taking powers. Denote the reduced budgets by $w_H$. Direct rational substitution gives positive budgets and positive leading principal minors of $21.503031507442 I-L_m(w)$.

For $m=2,\ldots,5$ take weights $t_m$ given by $10^{-15}(3272079939129,38286701786018,214649210905034,743792007369819)$ and the following vectors $z_m$.

~~~text
472217881843480 881481861451078
368788701475501 501951406538257 782329648638142
328823632128208 403648037554595 521626316648100 675906255713374
308275117715357 359147699457620 429693386020145 509229422663898 576219030296482
~~~

For $H=\{i,j,m\}$ with $i<j<m$, write $z=z_m$ and set
$$
q_H=\frac{t_m(z_i+2z_j)^2}{\|z\|^2w_H^2},\quad
a=\sum_m t_m\frac{(\mathbf1^\top z_m)^2}{\|z_m\|^2}+\sum_H q_H(2w_H-1).
$$
For actual budgets $1+d_H>0$, tangency of the reciprocal at $w_H$ bounds the maximum eigenvalue below by $a-q^\top d$.

Let $\epsilon=10^{-12}$. For each smaller group $S$ of size $b\le3$ (choose the group containing zero in a tie), form $v_j=\sum_{|H\cap S|=j}(q_H+\epsilon)$. The following finite check uses just 31 splits. Form columns of coefficients in ascending powers of $X$ from
$$
X^{(b-r)/2}(1+sX)^k(s+X)^{r-k},
\quad 0\le r\le b,\quad r\equiv b\pmod2,\quad 0\le k\le r.
$$
For every split, enumerating nonsingular selections of $b+1$ columns gives at least one inverse sending $v$ to a nonnegative vector. Each column is a [pair product test](#ou-native-slot-nested) up to positive scaling. Use $r$ crossing pairs with $k$ tilts favoring $S$. Each internal pair in $S$ forces one selected position, and each crossing pair gives the ratio $s$ between its two choices. Thus $(q+\epsilon\mathbf1)^\top d\le0$ separately for each summand and hence for their sum. Since $\sum_H d_H>-20$, rational evaluation gives $F\ge a-20\epsilon>21.50303150742$.

## A strict gain from three groups {#ou-native-slot-three-groups}

Use the groups $\{0,1\},\{2,3,4\},\{5\}$. Write $e$ for the fifth change of the [two-group bound](#ou-native-slot-two-groups), $d=d_{\{5\}}$, $s=\sqrt3$, and $j=|M\cap\{0,1\}|$. Define
$$
y(M)=(s/3,0,1)_j\left((1+s/3)\mathbf1_{5\in M}-1\right).
$$
Use the same orbit sums with permutations within each group. Write $T(f)$ for the sum of mode-zero triple columns weighted by $f(M)$ over all twenty masks. Take the 54 low columns (nine mask orbits times six modes), then $T(d),T(e)$ and the following words.

~~~text
444488 555599 555598 444478 0333A2 299996 29AAA0
141117 29AAAB 4404B3 141118 559999 19AAA0 332AA2
281999 5555A8 332259 385889 282999 381999 372282
184443 194443 484483 55999A 1A1112 382272 333772
294443 332268 297AAA 348888 382282 258888 4433BA
333782 2A2224 292224 4433AB 4433BB 463337 453338
~~~

Solve with right side $-T(y)$ by reduced row elimination over $\mathbb Q(s)$, free variables zero. The system is consistent of rank 89. The last 44 columns are pivots. The coefficients $\alpha,\beta$ on $T(d),T(e)$ are approximately $0.04364573,0.48940378$, and all 42 word coefficients exceed $0.10$. Thus $y+\alpha d+\beta e$ is a realizable change.

Use the first four preceding changes followed by this new one with amounts
$$
10^{-14}(9909214942609,9042274148150,4994982472909,2615181472286,684366771715).
$$
Using exact $\alpha,\beta$, reduce each change to $a+bs$ and use the preceding lower endpoint for $s$ if $b\ge0$, the upper otherwise. The resulting budgets exceed $0.253$. Rational substitution gives positive leading principal minors of $21.50260181 I-L_m$ for all five blocks. Hence $C_*<1.946808405$ on the same regular branch. This is strictly below the two-group lower endpoint even when each summand can use a different bipartition.

## Refined three-group coefficient bound {#ou-native-slot-three-groups-refined}

For the same regular obstructed branch in the independent-record model, the common coefficient satisfies $C_*<1.946779333$. Use the split $01\mid234\mid5$ of the preceding construction. Index a triple $M$ by $l=2|M\cap\{0,1\}|+\mathbf1_{5\notin M}$. Denote by $T_l$ the sum of the mode-zero triple columns with index $l$.

The replay `native-slot-three-groups-refined.py` uses 54 low-mask columns and 42 grid words on this split. Append $T_0,\ldots,T_4$ and solve with right hand side $T_5$. The rows are the sums of twice the cosine over the 180 ternary orbit classes. Over $\mathbb Q(\sqrt3)$ the resulting matrix has rank 92. Reduced elimination checks the full identity and gives positive coefficients exceeding $0.13$ for all 42 added words. The five triple coefficients, followed by $-1$ at index 5, give the fifth zero-table transfer $f$.

Apply the three suffix changes of sizes one, two and three, the previously checked half-split change, and $f$, with strengths
$$
10^{-14}(9492396544912,9053298955970,4792109854942,2677695794092,3420172646849).
$$
Adding these changes to one gives the triple budgets. Rational upper and lower endpoints for $\sqrt3$ give entrywise lower budgets $w_{ijm}>0.254$. For each $m=1,\ldots,5$ use
$$
L_m=\mathbf1\mathbf1^\top+\sum_{i<j<m}\frac{(e_i+2e_j)(e_i+2e_j)^\top}{w_{ijm}}.
$$
All leading principal minors of $21.50163852 I-L_m$ are positive. Replacing the lower budgets by the exact budgets decreases $L_m$ in semidefinite order. The same conditional pair construction and complementary-mask correction yield the coefficient bound, since $(2-\sqrt2)^2\cdot21.50163852<1.946779333^3$.
