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
