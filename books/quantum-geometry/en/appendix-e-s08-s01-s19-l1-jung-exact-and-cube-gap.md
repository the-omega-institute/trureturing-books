# E.8.1.19 Exact $\ell_1$ Jung Constants and Cubic Chordal Gaps {#sec-appe-l1-jung-exact-cube-gap}

How large a ball is needed to enclose a cloud of diameter at most $1$ in real $\ell_1^d$? In dimensions eight and nine the exact Jung constant is $7/8$. In dimension ten the frozen upper bound is $25/28$, and a finite enumeration of the contact weights gives the exact value $7/8$. This step is a computer-assisted proof. In dimensions twelve and thirteen the exact value is $11/12$, the same as in dimension eleven, by a manual derivation from a weight count and the estimate for even splits. In dimension $2h$ with odd $h\ge7$, the sign partitions of the contact points give a cubic improvement, and counting labels by their weight deficits raises it to quadratic order by a manual derivation. The radius estimates can then control the edge residuals left by triangle defects on a chordal graph. [Hull radii and chordal reconstruction](appendix-e-s08-s01-s15-universal-lp-hull-proj-gap.md#sec-appe-universal-lp-hull-proj-gap)

The real coordinate space $\ell_1^d$ has norm $\|x\|_1=\sum_{k=1}^d |x_k|$. Write $F_d(r)$ for the assertion that every nonempty finite cloud $S\subset\ell_1^d$ of diameter at most $1$ has a center $c\in\ell_1^d$ with $\|y-c\|_1\le r$ for every $y\in S$. Allowing any nonempty cloud of diameter at most $1$ gives the assertion $A_d(r)$. Set $J(\ell_1^d)=\inf\{r:A_d(r)\}$. Positive diameters can be rescaled to $1$, and a cloud of diameter zero is covered by a ball centered at its sole site.

## E.8.1.19.1 Sign contacts and exact radii

Translate the center of a smallest enclosing ball for a finite cloud to the origin and write $R$ for its radius. The largest distance is a maximum of finitely many affine functions because $\|y-c\|_1=\max_{s\in\{-1,1\}^d}s\cdot(y-c)$. If the convex hull of the active signs excluded the origin, moving the center in a strictly separating direction would decrease all active values. The inactive values have a positive margin, so the radius would decrease. A minimum-support convex representation of zero gives $n\le d+1$ affinely independent signs $s_i$, corresponding contact sites $y_i$, and positive weights $\alpha_i$ with $s_i\cdot y_i=R$, $\sum_i\alpha_i=1$, and $\sum_i\alpha_i s_i=0$.

Each coordinate partitions the labels into a positive and a negative shore, each of weight $1/2$. At any label $j$, balance gives $R=\sum_i\alpha_i s_i\cdot(y_i-y_j)$. The term with $i=j$ vanishes and the other inner products are at most $1$, so $\alpha_j\le1-R$. The inequality $1\le n(1-R)$ gives the general bound $R\le d/(d+1)$. Each shore must also have at least $h$ labels whenever $(h-1)(1-R)<1/2$.

For a matching lower bound in seven coordinates, delete the constant column of the order-eight Sylvester matrix and scale the other columns by $1/8$. Distinct rows disagree in four coordinates and have distance $1$. Each column contains both signs equally often, so its mean absolute deviation from any proposed center coordinate is at least $1/8$. Summing the seven contributions forces radius at least $7/8$, and the origin attains it. Zero padding preserves both radius and diameter. More generally, given a Hadamard matrix of order $N\ge2$, normalize a column to all ones, delete it, and scale by $1/N$. The same calculation in $N-1$ coordinates attains the general bound $(N-1)/N$.

When each coordinate splits $2h$ contact labels evenly, uniform weights also balance the active signs. Write $\Phi$ for the sum of distances to a coordinatewise median, $T$ for the sum of unordered pair distances, and $W$ for the total length of the coordinate gaps that split the labels evenly. After sorting a coordinate, a gap of length $g$ with $b$ labels on its smaller side contributes $bg$ to $\Phi$ and $b(2h-b)g$ to $T$. Thus $T\ge(h+1)\Phi-hW$ and $W\le\Phi/h$. Balance of the active signs gives $2hR\le\Phi$.

Take a longest balanced gap and test the distance matrix $D$ against the sign vector $v$ of its cut. A gap of length $g$ with labels $U$ on one side contributes $g(\sum_{i\in U}v_i)^2$ to $-v^{\mathsf T}Dv/2$. For odd $h$, each balanced gap has squared sign sum at least $1$. The chosen gap has squared sum $h^2$ and length at least $W/d$. The quadratic form is also twice the sum of distances across the chosen cut minus $T$. Hence $T+cW\le2h^2$ for $c=1+(h^2-1)/d$. If $c\le h$, combining the inequalities yields $(h+c/h)\Phi\le2h^2$, and therefore $R\le h^2/(h^2+c)$. When $W=0$, any sign vector splitting the labels evenly gives the same bound.

::: {.theorem #thm-appe-l1-jung-finite-eight title="Exact finite-cloud radius in dimension eight" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.finiteJungBound_eight_iff"}
For every real $r$, $F_8(r)$ holds if and only if $7/8\le r$.
:::

::: {.proof #pf-appe-l1-jung-finite-eight}
The Sylvester cloud supplies the lower implication, because every admissible center has distance at least $7/8$ from one of its rows. For the reverse implication, pad an arbitrary eight-coordinate cloud by one zero coordinate, apply [@thm-appe-l1-jung-finite-nine], and project the center back to the first eight coordinates. Projection cannot increase the $\ell_1$ distance. Thus $7/8$ is both necessary and sufficient. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-finite-nine title="Exact finite-cloud radius in dimension nine" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.finiteJungBound_nine_iff"}
For every real $r$, $F_9(r)$ holds if and only if $7/8\le r$.
:::

::: {.proof #pf-appe-l1-jung-finite-nine}
The same Sylvester cloud gives the lower bound. For the upper bound, a radius exceeding $7/8$ forces every shore in the contact certificate to contain at least five of the at most ten contact labels. Each coordinate therefore splits the contacts into five and five. The balanced distance estimate then gives the sharper upper bound $75/86$, contradicting a radius above $7/8$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-bounded-eight title="Exact bounded-cloud radius in dimension eight" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_eight_iff"}
For every real $r$, $A_8(r)$ holds if and only if $7/8\le r$.
:::

::: {.proof #pf-appe-l1-jung-bounded-eight}
Fix a site of the cloud and intersect its closed radius-$r$ ball with the closed radius-$r$ balls centered at the other sites. Every finite intersection is nonempty by [@thm-appe-l1-jung-finite-eight]. The fixed ball is compact, so the whole family has a common point. The finite Sylvester cloud remains an admissible witness for the lower bound, so the bounded-cloud threshold is exactly $7/8$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-bounded-nine title="Exact bounded-cloud radius in dimension nine" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_nine_iff"}
For every real $r$, $A_9(r)$ holds if and only if $7/8\le r$.
:::

::: {.proof #pf-appe-l1-jung-bounded-nine}
Apply the same compactness argument to [@thm-appe-l1-jung-finite-nine]. The Sylvester witness supplies the matching lower bound. Hence the bounded-cloud Jung constant in nine coordinates is exactly $7/8$. The full proof is checked by the Lean kernel.
:::

## E.8.1.19.2 The cover in dimension ten

If the minimum radius in dimension ten exceeds $25/28$, each shore contains at least five labels, so $n$ is $10$ or $11$. With $n=10$, the balanced estimate gives $R\le125/142$. With $n=11$, flip signs coordinate by coordinate so the positive shore always has five labels. If a label belongs to none of the positive shores, deleting it gives the balanced estimate on ten labels. It remains to consider five-label shores that cover all eleven labels.

Put $u=1-R$, $\varepsilon_i=u-\alpha_i$, $\lambda=5u-1/2$, and $t=u-\lambda$. Each positive shore has total deficit $\lambda$, so coverage gives $0\le\varepsilon_i\le\lambda$ and $\alpha_i\ge t$. If $\lambda=0$, every deficit vanishes, giving $11u=1$, whereas $\lambda=0$ also gives $5u=1/2$. Thus $\lambda>0$. Dividing the deficits by $\lambda$ makes each shore have mass $1$ and the whole set have mass $(11u-1)/\lambda>5$.

A minimum cover uses six shores. The total mass rules out five. If every pair of distinct shores intersected in at least four labels, the four-label intersection of two distinct shores would lie in every shore, contradicting distinctness of the signs. Thus two shores cover at least seven labels and at most four more shores complete the cover. Each shore in a minimum cover has a label exclusive to it, and the sizes of the shores force six or seven such labels in total. Using the unit mass of every shore, these two configurations give a set $B$ of which each positive shore omits at most one label. Either $B$ has five labels and normalized mass at most $2$, or it has four labels and normalized mass at most $1$.

The same distance comparison works in dimension ten and in the even-dimensional family. Suppose there are $2h+1$ labels, with $h$ in every positive shore. Put $m=|B|$ and $L=\sum_{i\in B}\varepsilon_i/(2t)$. For each label $j$, the weighted signed slack over all other labels is $\varepsilon_j$. Expanding $1-s_i\cdot(y_i-y_j)$ coordinate by coordinate gives the deficit of the pair distance from $1$, plus twice the directed excess in same-sign coordinates. Each weight is at least $t$. Summing over unordered pairs in $B$ therefore bounds the distance contributed by opposite-sign coordinates from below by $\binom m2-L$.

In a coordinate with $k$ negative labels in $B$, the within-group opposite-sign distance is $k(m-k)$ times the difference of the positive and negative means in $B$. Raise complementary positive values below the positive mean to that mean and lower complementary negative values above the negative mean to that mean. The resulting cross-group opposite-sign distance is at least $G(k)=(m-k)(h+1-k)+k(h-m+k)$ times the same difference of means. Each displacement is bounded by an average of directed excesses, with multiplicity at most $m-1$ in the opposite-sign distance. If every nonconstant split obeys $G(k)\ge\rho k(m-k)$, summing over coordinates and subtracting the cost of the displacements gives

$$
m(2h+1-m)\ge\rho\left(\binom m2-L\right)-(m-1)L.
$$

The left side uses the diameter bound of $1$ on each cross-group pair. A constant-sign coordinate contributes zero within-group opposite-sign distance.

::: {.theorem #thm-appe-l1-jung-finite-ten title="Audited finite-cloud interval in dimension ten" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.finiteJungBound_ten_interval"}
$F_{10}(25/28)$ holds, every real $r$ satisfying $F_{10}(r)$ obeys $7/8\le r$, and $25/28<17/19$.
:::

::: {.proof #pf-appe-l1-jung-finite-ten}
For $R>25/28$, one has $\lambda<1/28$ and $t>1/14$. The five-label group thus has $L\le1/2$ and admits $\rho=21/4$. The four-label group has $L\le1/4$ and admits $\rho=17/3$. Since $k\le1$ in either group, substituting into the cross-group inequality gives $30\ge383/8$ or $28\ge191/6$, respectively. Both are impossible. Applying the Sylvester lower witness in ten coordinates proves that every admissible radius is at least $7/8$. The final strict inequality is exact rational arithmetic. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-bounded-ten title="Audited bounded-cloud interval in dimension ten" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_ten"}
$A_{10}(25/28)$ holds, every real $r$ satisfying $A_{10}(r)$ obeys $7/8\le r$, and $25/28<17/19$.
:::

::: {.proof #pf-appe-l1-jung-bounded-ten}
Compactness transfers the upper bound of [@thm-appe-l1-jung-finite-ten] to all clouds of diameter at most $1$. The Sylvester witness gives the lower bound for every bounded-cloud radius cap. The strict comparison with $17/19$ is retained from the audited finite statement. The full proof is checked by the Lean kernel.
:::

## E.8.1.19.3 Cubic savings for odd half-dimension

For a natural number $h\ge7$, put $H=h^2-h-1$, $u_0=(h-1)/(2H)$, and

$$
Q_{h,\kappa}=1-u_0-\frac{\kappa}{h^3}.
$$

If $R>Q_{h,\kappa}$, then $u=1-R<u_0+\kappa/h^3$. The weight bound forces at least $h$ labels on each shore, so $n=2h$ or $2h+1$. In the first case the balanced distance estimate applies. In the second case orient all smaller shores positively. If a label lies in none of them, delete it and apply the balanced estimate to the remaining labels. For odd $h$, in both balanced cases the resulting cap is at most $1-u_0-1/(4h^2)$, which suffices for the cubic bound.

In the remaining case the positive shores have $h$ labels and cover all $2h+1$ labels. Put $\lambda=hu-1/2$, $t=u-\lambda$, and choose one positive shore $B$. Each label has deficit at most $\lambda$, so its weight is at least $t$. If $k$ labels of $B$ lie in the negative shore of another coordinate, that shore's total deficit $(h+1)u-1/2$ is at most $(h+2-k)\lambda$. Rearranging gives $k\lambda\le2\lambda+H(u-u_0)$. This restriction on the integer $k$ determines a coefficient for comparing distances within the group and across its boundary.

::: {.theorem #thm-appe-l1-jung-even title="Cubic Jung saving in even dimensions" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_even"}
Let $h\ge7$ be an odd natural number. Then $A_{2h}(Q_{h,1/10})$ holds.
:::

::: {.proof #pf-appe-l1-jung-even}
A contact configuration violating $Q_{h,1/10}$ would have at least $h$ contacts on each coordinate shore. The balanced reduction and the one-label deletion argument leave a $2h+1$-contact configuration covered by $h$-label shores. For the selected shore, $m=h$ and $L=\lambda/(2t)\le21/(16h)$. The deficit comparison gives $k\le h/3$, using integer bounds at $h=7,9,11$. Thus $\rho=5/2+3/h$ is valid for every split. Substituting this $\rho$ and the bound for $L$ makes the right side of the cross-group inequality exceed $h(h+1)$. Compactness extends the finite bound to $A_{2h}$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-even-sharp title="Sharper cubic Jung saving for large even dimensions" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_even_sharp"}
Let $h\ge13$ be an odd natural number. Then $A_{2h}(Q_{h,1/4})$ holds.
:::

::: {.proof #pf-appe-l1-jung-even-sharp}
The argument is the same contact-to-clamping reduction, with the larger coefficient $1/4$. The finitely many odd values from $13$ through $29$ are discharged by the exact rational split bounds. For odd $h\ge31$, the deficit comparison gives $k\le2h/5$ and permits $\rho=13/6+5/(2h)$. Before subtracting the terms in $L$, the right side exceeds $h(h+1)$ by more than $2$. The two loss terms together are less than $2$. Compactness again extends the bound to $A_{2h}$. The full proof is checked by the Lean kernel.
:::

## E.8.1.19.4 From radius bounds to chordal reconstruction

Let $G=(V,E)$ be a finite simple chordal graph with a gain $g:V\times V\to\ell_1^d$ satisfying $g(y,x)=-g(x,y)$. Assume that the norm of $g(x,y)+g(y,z)-g(x,z)$ is at most $1$ on every ordered triangle. Insert vertices in reverse perfect elimination order, so the earlier neighbors of each new vertex form a clique. Each earlier neighbor $y$ of $x$ gives a candidate $c_y=u(y)+g(y,x)$ for the new potential. If the old residuals have norm at most $C$, then $c_y-c_z$ is the old residual $g(y,z)+u(y)-u(z)$ minus the triangle defect $g(y,z)+g(z,x)-g(y,x)$. Thus the candidate cloud has diameter at most $C+1$.

If $0\le q<1$ and $F_d(q)$ holds, rescaling gives a center of radius at most $q(C+1)$. Set $C=q/(1-q)$ so that $q(C+1)=C$ and the new edges obey the same cap. If there are no earlier neighbors, take the new potential to be zero. Reversing an edge negates its residual.

::: {.theorem #thm-appe-l1-jung-chordal-eight title="Chordal reconstruction cap in dimension eight" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_eight"}
Let $G$ be a finite simple chordal graph on $V$ and let $g:V\times V\to\ell_1^8$ be skew with triangle holonomy of norm at most $1$. There is a potential $u:V\to\ell_1^8$ such that every directed edge satisfies

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le7.
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-eight}
Use the ambient cap $q=7/8$ from [@thm-appe-l1-jung-finite-eight] in the chordal extension. The fixed-point formula gives $q/(1-q)=7$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-chordal-nine title="Chordal reconstruction cap in dimension nine" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_nine"}
Let $G$ be a finite simple chordal graph on $V$ and let $g:V\times V\to\ell_1^9$ be skew with triangle holonomy of norm at most $1$. There is a potential $u:V\to\ell_1^9$ such that every directed edge satisfies

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le7.
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-nine}
By [@thm-appe-l1-jung-finite-nine], the ambient cap is $q=7/8$. Substitution into $q/(1-q)$ gives the edge residual cap $7$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-chordal-ten title="Chordal reconstruction cap in dimension ten" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_ten"}
Let $G$ be a finite simple chordal graph on $V$ and let $g:V\times V\to\ell_1^{10}$ be skew with triangle holonomy of norm at most $1$. There is a potential $u:V\to\ell_1^{10}$ such that every directed edge satisfies

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le25/3.
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-ten}
Use $q=25/28$ from [@thm-appe-l1-jung-finite-ten]. The fixed-point conversion gives $q/(1-q)=(25/28)/(3/28)=25/3$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-l1-jung-chordal-even title="Chordal reconstruction from the even-dimensional cubic caps" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_even"}
Let $h\ge7$ be an odd natural number and $G$ a finite simple chordal graph on $V$. Suppose $\kappa=1/10$ or that $h\ge13$ and $\kappa=1/4$. For a skew gain $g:V\times V\to\ell_1^{2h}$ with triangle holonomy of norm at most $1$, there is a potential $u:V\to\ell_1^{2h}$ such that every directed edge satisfies

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le\frac{Q_{h,\kappa}}{1-Q_{h,\kappa}}.
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-even}
Use [@thm-appe-l1-jung-even] for $\kappa=1/10$ and [@thm-appe-l1-jung-even-sharp] for $\kappa=1/4$. The cap $Q_{h,\kappa}$ is nonnegative and strictly below one for the stated range, so the chordal extension applies and returns the fixed-point residual cap $Q_{h,\kappa}/(1-Q_{h,\kappa})$. The full proof is checked by the Lean kernel.
:::

## E.8.1.19.5 The exact value in dimension ten {#e81195-the-open-problem-in-dimension-ten}

A diameter bound constrains how much weight a contact point can carry. Put a minimum enclosing center at the origin. Choose contact points $y_i$ of norm $R$, norming signs $s_i\in\{\pm1\}^{10}$ and positive weights $\alpha_i$ with $\sum_i\alpha_i=1$ and $\sum_i\alpha_i s_i=0$. For each $j$ this gives $R=\sum_i\alpha_i s_i\cdot(y_i-y_j)\le1-\alpha_j$. Thus a gap in the possible values of the largest weight can exclude an entire range of candidate radii.

Consider a minimal certificate with eleven labels. Suppose that the smaller sign class in each coordinate contains five labels and that these ten classes, called shores, cover all eleven labels. Each shore has weight $1/2$. Its indicator is one row of an integer matrix $B$ whose first row consists of ones. Minimality makes $B$ invertible, since an affine dependence of the signs would allow one weight to be reduced to zero while preserving balance. In this setting the first possible maximum weight above $3/28$ is $4/37$.

To see the size of the finite calculation, write $D=|\det B|$. Subtract $5/11$ of the first row from each shore row. Each centered row has squared norm $30/11$, so Hadamard's inequality gives $D\le\sqrt{11}(30/11)^5<501$. By Cramer's rule $a_i=2D\alpha_i$ is an integer. Set $n=14\max_i a_i-3D$, $b_i=\max_j a_j-a_i$ and $K=(D+5n)/14$. The $b_i$ sum to $K$ on every shore and to $5K-n$ overall. Coverage gives $0\le b_i\le K$, and some $b_i$ is zero. A maximum weight strictly between the two endpoints requires $0<37n<D$.

There is a second volume test before the rank calculation. For $S=11\sum_i b_i^2-(5K-n)^2$, the squared projection of each centered row onto the direction of the centered $b$ is $h=D^2/(11S)$. Indeed its scalar product with the centered $b$ is $K-5(5K-n)/11=-D/11$. The ten projections have total squared length $10h$. In the other nine orthogonal directions the total is $10(30/11-h)$. Applying Hadamard's inequality to the columns in this basis and bounding the product of the nine squared norms by their mean to the ninth power gives

$$
D^2\le 110h\left[\frac{10}{9}\left(\frac{30}{11}-h\right)\right]^9.
$$

If $R>8/9$, the maximum weight satisfies $m<1/9$. On the branch $m>3/28$, the range to check is $0<9n<D$. The sum and volume tests leave $1{,}369{,}732{,}001$ nondecreasing integer profiles. For each one, take all five-element subsets of sum $K$ and adjoin the all-ones row to their indicators. Reduction modulo $503$ detects full rank because every nonzero determinant formed with the all-ones row has magnitude at most $500$. There are $96$ full-rank profiles. After normalization the possible maximum weights are $4/37,5/46,7/64,9/82,11/100,13/118$, with $9,33,28,14,6,6$ profiles respectively. For example, the nine profiles at $4/37$ give the same weights $(8,8,8,8,7,7,7,6,5,5,5)/74$. Each of the three lightest labels occurs in just one possible shore, so these three shores are forced. Choosing seven of the eighteen others gives $31{,}824$ sets, of which $11{,}784$ have full rank. [Exact tables for two of the lower-weight profiles](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

Which of these bases could support a cloud with radius close to $1-m$? For a given basis let $A$ have rows $(1,s_i)$ and write column $i$ of its inverse as $(\alpha_i,z_i)$. Fix a heaviest label $j$. Set $v_j=0$ and $v_i=1-s_i\cdot(y_i-y_j)\ge0$ for $i\ne j$. The identity $A(1-R,y_j)^T=e_j+v$ gives

$$
\sum_i\alpha_i v_i=\delta=1-m-R,\qquad y_j=z_j+\sum_i v_i z_i .
$$

Put $C=\max_i\|z_i\|_1/\min_i\alpha_i$. Every heaviest label satisfies $\|z_j\|_1\le1-m+(C-1)\delta$, and any two satisfy $\|z_j-z_k\|_1\le1+2C\delta$. The tables group bases by the largest such norm and distance and the value of $C$. Each row gives the number of bases and one representative set of ten shores. Shores are numbered lexicographically from one, and fractions are numerator-denominator pairs. If these bounds still admit $\delta<1/9-m$, take $t$ to be the coordinatewise sign of $z_j$ or $z_j-z_k$, with sign zero at zero. Since $v_j=0$, the projection $t\cdot(y_j-z_j)$ lies between $\delta\min_{i\ne j}(t\cdot z_i)/\alpha_i$ and the corresponding maximum. For the profile at $4/37$, the norm and distance bounds leave $72$ bases. The projection bound on all $72$ is $\delta\ge6/629>1/333=1/9-4/37$.

At maximum weight $5/46$, the three sorted weight vectors have numerators $(5,5,5,5,5,4,4,4,3,3,3)$, $(5,5,5,5,4,4,4,4,4,3,3)$ and $(10,10,10,9,9,8,8,7,7,7,7)$, with denominators $46,46,92$, respectively. The third profile has only fifteen legal shores. Choosing ten gives $3{,}003$ sets, of which $384$ have full rank. The projection bound gives $\delta\ge2/299>1/414=1/9-5/46$.

The first two profiles have a geometric obstruction. Write $d=41/46-R$. Group the heaviest contacts together and the lightest contacts together. In each coordinate, take the mean on each sign class in each group. The triangle inequality then compares the total cross-group distance with the opposite-sign distance within the heavy group. For the second profile, each nonconstant split of the four heavy labels has three on one side and one on the other. Both light labels lie on the minority side. Summing the eight cross-group distances and charging the directed errors gives $d\ge3/46$. For the first profile, either one or two of the five heavy labels lie on the negative shore. Round their same-sign coordinates to the value closest to zero. Write $H$ for the sum of the widths in columns with a single negative heavy label. The cross-group comparison gives $3H\le115d$. Each of the three light labels requires such a singleton column, so at least one of the ten negative pairs is missing. For that pair, express the rounded distances as sums of the widths of separating columns. Eliminating the other widths gives $H\ge1/4-7d/(2m)$. Combining the bounds yields $d\ge15/4232$, again excluding the proposed radius. [Proof note on cross-group comparisons](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md)

For the seven profiles with $m\ge7/64$, comparing a lighter contact $a$ with several heavy contacts at once rules out the last configurations. Assign some coordinates to heavy labels $j$ with the same sign as $a$ in that coordinate. Let $t_j$ take the sign of $s_a$ on the coordinates assigned to $j$ and zero elsewhere. Use each coordinate at most once. Write $v_a^{(j)}=1-s_a\cdot(y_a-y_j)$. On coordinates assigned to $j$, the positive excess of $s_{a,k}y_{j,k}$ over $s_{a,k}y_{a,k}$ sums to at most $v_a^{(j)}/2$, since the distance minus the signed inner product includes twice each positive excess. Hence

$$
R\ge\sum_j t_j\cdot z_j+
\delta\sum_{j:t_j\ne0}\min_{i\ne j}
\frac{t_j\cdot z_i-\mathbf 1_{i=a}/2}{\alpha_i}.
$$

For example, at weights $(9,9,9,8,8,7,7,7,6,6,6)/82$, eighteen of the $5{,}184$ full-rank bases pass the heavy-label projection tests. They are equivalent under permutations of equal-weight labels. Numbering the legal shores lexicographically from one, a representative uses shores $(1,2,4,6,7,8,9,10,13,16)$. Take $a=7$. Use coordinates $5,7$ with positive sign and $10$ with negative sign for the first heavy label. Give the second and third heavy labels coordinates $9$ and $8$, respectively, both with negative sign. Substitution gives $R\ge44/41-13\delta$. As $R=73/82-\delta$, this forces $\delta\ge5/328>1/738=1/9-m$.

These tests exclude $R>8/9$ for all seven profiles. At weights $(7,7,7,7,6,6,6,5,5,4,4)/64$, the lightest labels force two shores. Choosing eight of the other thirty gives $5{,}852{,}925$ sets. All $1{,}903{,}968$ full-rank bases violate a heavy-label norm or distance bound. To choose the coordinate assignments for the lighter-label test, maximize $s_{a,k}z_{j,k}$ over same-sign heavy labels and leave the coordinate unused if the maximum is nonpositive. Running the downloadable enumeration with Node.js and the argument `--eight-ninths` checks all $96$ full-rank profiles and the nine weight types requiring basis tests. [Exact tests on every basis](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-bases.md) · [Integer enumeration](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.mjs)

For $m\le3/28$, both the ten-label and omitted-label cases give $R\le125/142$. For a minimum six-shore cover put $e=25/28-R$. The cross-group distance bounds require $30\ge383/8-(1295/4)e$ or $28\ge191/6-(728/3)e$. If $R>8/9$, then $0\le e<1/252$, which contradicts both inequalities. In a five-shore cover, applying the same comparison to six saturated labels and five light labels gives $30\ge135/4-63(25/28-R)$. Four saturated labels and three lightest labels give $12\ge18-56(25/28-R)$. This excludes the proposed radius in every case. Compactness of closed balls transfers the written cap to bounded clouds. The frozen bound in [@thm-appe-l1-jung-bounded-ten] is $25/28$. [Proof note on cross-group comparisons](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md)

How far below $8/9$ can we place the enclosing radius? Divide each side of a coordinate axis into layers according to distance from zero. For instance, if the nonnegative values are $0,a,b$ with $0<a<b$, a layer of width $a$ contains the last two labels, and a layer of width $b-a$ contains only the last. Each layer adds its width to the norm of every point in it and to the distance of every pair it separates. Its label set $U$ is a nonempty subset of a five-element shore or its complement.

Give each label an integer $u_i$ and each unordered pair a nonnegative integer $v_{ij}$. Suppose every allowed layer satisfies

$$
\sum_{i\in U}u_i+\sum_{|U\cap\{i,j\}|=1}v_{ij}\ge0.
$$

Multiply by the layer width and sum over all layers in all coordinates. Each contact has norm $R$, and pairwise distances are at most one. If $\sum_i u_i<0$, the result is $R\le\sum_{i<j}v_{ij}/(-\sum_i u_i)$.

Fixing the half-weight shores of the coordinates also lets us reconstruct a cloud from its layer widths. Give each allowed layer $U$ a width $h_U\ge0$. Require the widths at each label to sum to $R$ and the widths separating each pair to sum to at most one. Assign each positive layer to one sign side that contains it. In that coordinate, add its signed width to every point in the layer. All increments at a given point within one coordinate have the same sign, so its norm is exactly $R$. The triangle inequality bounds each actual distance by the total width separating the pair. The norming signs have weighted sum zero, so every center lies at distance at least $R$ from some point. Thus a cloud is realizable in at most ten coordinates exactly when some feasible widths have all their positive layers covered by the sides of at most ten candidate shores.

For example, at weights $(5^4,4^5,1^2)/42$, each of the two light labels forces a shore containing all four heavy labels. Each remaining shore selects one heavy label and omits one middle label. Draw an edge between these two labels. An even cycle gives an alternating dependence among the shore rows, so a full-rank basis uses eight edges forming a tree on the nine labels. Conversely, the homogeneous equations along a tree force all middle-label variables to equal a common value $y$. The heavy variables then equal $-4y$, the light variables equal $16y$, and the all-ones row gives $21y=0$. Hence every spanning tree gives full rank. In the double star, one heavy label is adjacent to every middle label and one middle label is adjacent to every heavy label. An integer cut certificate and a ten-coordinate cloud of diameter one give the same radius $13/19$ for this basis. [Proof note on spanning-tree bases](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/spanning-tree-bases.md) Up to separate permutations of the heavy and middle labels, the $32{,}000$ spanning trees fall into $28$ classes. Reconstructing a cloud and checking an integer dual certificate in each class gives the sharp maximum $89/128$ for this weight type. Exactly one class attains it. [Certificates and clouds for all 28 classes](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/spanning-tree-bases.py)

The interval $3/28<m<1/9$ has the eleven weight types above. At $m=1/9$, put $D=9n$. The same volume and rank tests leave $227$ full-rank profiles among $377{,}012{,}039$ candidates, giving eighteen normalized types.

One type uses the dimension explicitly. For weights $(2^7,1^4)/18$, each positive shore contains four heavy labels and one light label. Some light label $a$ occurs in at most two of the ten positive shores. Each of these shores leaves three heavy labels on the negative side, so their negative sides together contain at most six heavy labels. We can therefore choose a heavy label $j$ that belongs to every positive shore containing $a$. Group the labels as $\{j\}$, the six other heavy labels, $\{a\}$ and the three other light labels. Use $u=(-28,-28,-14,-14)$ on these groups. The pair coefficients $v$ in the table satisfy the inequality on all $1{,}097$ allowed layers. Summing the label and pair coefficients gives $-252$ and $222$, respectively, hence $R\le37/42$. The certificates for all twenty-nine types cover $18{,}788$ layers in total. The largest of their radius bounds is $479/540$. [Integer cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

The restriction to ten columns sharpens the bounds for two types at $m=1/9$. For $(2^7,1^4)/18$, tracking which positive shores can contain each light label gives three cases, with caps $55/63,13/15,173/198$. For $(4^5,3^4,2^2)/36$, each positive shore containing a light label omits exactly one heavy label. For each of the two light labels, record the set of heavy labels omitted in this way. The two set sizes and their intersection size give twenty-six cases. Cut bounds exclude $R>7/8$ in fourteen. In the remaining cases, each shore without a light label selects a pair among the four medium labels. Draw an edge for each such pair. A bipartite component would give a null vector for the shore rows by alternating signs on the component and extending by zero. This vector is independent of $\alpha-\mathbf1/10$, contradicting the rank condition. Six cases remain, with $352{,}580$ full-rank bases up to the chosen label identifications. The norm and distance bounds exclude $330{,}196$ of them, and directed projections exclude the other $22{,}384$. The directed projections alone already exclude all of them. Together these estimates give the cap $7/8$ for all twenty-nine types. [Exact tests on every basis](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-bases.md) · [Program for the basis tests](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-bases.cpp)

For the next weight interval, $1/9<m\le9/80$, the integer conditions become $D<9n$ and $20n\le3D$. The volume test leaves $327$ nonempty ranges indexed by $(D,n)$. Of the $9{,}708{,}851{,}972$ candidate profiles, $174$ have full rank, giving $26$ normalized types. In increasing order, the maximum weights are $17/152,15/134,13/116,11/98,10/89,9/80$, with $1,4,4,9,1,7$ types, respectively. Apply the same layer inequality to each type. Among the certificates for all $15{,}153$ allowed layers, the largest radius bound is $571/686$, below the Sylvester radius $7/8$. Thus no extremal cloud has this range of weights. [Weight types, multiplicities and integer cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

For $9/80<m\le61/540$, the inequalities $20n>3D$ and $135n\le22D$ leave $110$ nonempty parameter ranges after the volume test. Of $8{,}072{,}997{,}527$ candidates, $164$ have full rank. Normalization gives three types at maximum weight $8/71$ and eighteen at $7/62$. Their cut certificates cover $12{,}437$ labelled layers. The largest radius bounds in the two groups are $37/46$ and $346/403$, both below $7/8$. [Cut coefficients and multiplicities by weight type](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

Take the indicators of the five-label shores as rows beneath an all-ones first row. The absolute determinant of this matrix is $D$. Doubling each shore row and subtracting the first row produces a sign matrix of order eleven with absolute determinant $2^{10}D$. Orrick's order-eleven maximum gives $D\le320$. Five-label shores sharpen this bound. Each of the ten sign rows has inner product $-1$ with the all-ones row, so that row is isolated in the graph joining rows whose inner product has absolute value three. None of the three candidate Gram matrices at $D=320$ has an isolated row. The order-eleven determinant spectrum therefore gives $D\le315$. [Proof note on the determinant bounds](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/determinant-bounds.md)

Five-label shores can attain $D=315$, but their maximum label weight then exceeds $1/8$. Orrick's Table 3 gives a single Gram class at this determinant. An explicit realization has sign Gram matrix $12I-J+4A$, where $J$ is the all-ones matrix and the graph of $A$ consists of two isolated vertices and three paths on three vertices. The all-ones row is isolated. For each label let $s$ indicate membership in the other isolated shore, and let $W$ count its center shores plus twice its leaf shores. Solving the balance equations with the inverse Gram matrix gives $300\alpha=-20+14s+6W$. The sums of $W$ for $s=1,0$ are $30,45$, and the combined sum of squares is $555$. If $m\le1/8$, the respective groups have $W\le7,9$ and every numerator $300\alpha$ is at most $36$. Coverage gives $W\ge5$ in the second group, since otherwise the five numerators on a shore containing the label sum to at most $4+4\cdot36<150$. The five nonnegative deficits $7-W$ therefore sum to $5$, the six deficits $9-W$ lie between $0$ and $4$ and sum to $9$, and their combined sum of squares must be $56$. The second group contributes at most $33$, forcing the first to contribute $25$. With two entries equal to four the second group contributes $33$, and with at most one it contributes at most $29$. The required $31$ is impossible. Thus the branch with $R>7/8$ only requires $D\le312$. [Realization of $D=315$ and the partition count](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/determinant-bounds.py)

On $61/540<m\le5/44$ the integer constraints are $135n>22D$ and $11n\le2D$. Of $950{,}257{,}805$ candidates, the enumerations modulo $503$ and $509$ return the same $324$ full-rank rows. They reduce to $66$ weight types. Integer cut certificates for $65$ types cover $37{,}028$ admissible layers and give radius bounds of at most $181/207<7/8$. [Maximal determinant in order eleven](https://doi.org/10.1007/s00184-005-0410-3) · [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

The remaining type has weights $(5^4,4^5,2^2)/44$. A five-label shore of half the total weight contains either two heavy and three middle labels or four heavy labels and one light label. Each light label belongs to exactly one such shore. Full coverage therefore uses two coordinates and leaves at most eight shores of the first kind. Each of these omits one pair of middle labels. Of the ten pairs among the five middle labels, at least two never occur as omitted pairs. These two pairs either intersect or are disjoint. In each case the fifty shores that respect this restriction admit $784$ layers. Their cut certificates give $R\le19/22$ and $R\le6/7$, respectively. With all sixty-two shores available the cut relaxation attains $289/330>7/8$, which shows where the ten-coordinate restriction enters. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

For $5/44<m\le4/35$ the spectrum of determinants of sign matrices of order eleven further restricts the search. Orrick proved that the list of absolute normalized determinants in Table 2 is complete for this order. Restricting $D$ to that list and imposing $11n>2D$ and $5n\le D$ leaves $53$ parameter ranges for the sum of squares. The enumerations modulo $503$ and $509$ each test $665{,}428{,}250$ candidates and return the same $320$ full-rank rows. The $82$ reduced weight types admit $45{,}629$ labeled layers. Every layer satisfies its integer cut certificate, and the largest certified bound is $13401/15320<7/8$. [Determinant spectrum, §6, Table 2](https://doi.org/10.1007/s00184-005-0410-3) · [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

For $4/35<m\le7/61$ the same spectrum and the conditions $5n>D$ and $61n\le13D$ leave $38$ parameter ranges. Both modular searches test $481{,}332{,}061$ candidates and return $320$ full-rank rows, which reduce to $91$ types. The largest bound certified over their $49{,}783$ labeled layers is $54655/62464$, below $7/8$ by $1/62464$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

On $7/61<m\le3/26$ the two modular searches return the same $1{,}174$ full-rank rows among $1{,}208{,}779{,}139$ candidates. They give $286$ reduced types. For $284$ of them the $157{,}946$ admissible layers give $R\le44799/51200<7/8$. For weights $(6^4,5^3,4^2,3,2)/52$ the unrestricted layer relaxation attains $7/8$. Its dual certificate at the closed threshold rules out a larger radius. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

The final type has weights $(3^5,2^5,1)/26$. Each five-label shore contains either four heavy labels and the light label, or three heavy and two middle labels. If at most two distinct light-label shores occur, their omitted heavy label can be restricted by relabeling to one of the first two. The resulting layers give $R\le7/8$. If at least three occur, at most seven coordinates remain for shores containing a middle pair. At least three of the ten middle pairs are missing. Among three missing edges one finds two disjoint edges, a triangle or a three-edge star. The corresponding bounds are $352/403$, $179/208$ and $7/8$. The four cases cover $3{,}857$ layers. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

Suppose each coordinate splits ten contact labels into five of each sign. Choose two labels with the fewest opposite-sign coordinates and call that number $s$. In the decomposition of distances into threshold layers, a layer containing $b$ labels contributes its width times $b^2$ to the sign quadratic form of its own coordinate. Summing the sixteen distances from the chosen pair to the other eight labels gives $R\le16/19$ when $s\le2$. If $s\ge4$, summing across coordinates counts the deficit of every pairwise distance from the diameter bound at least four times, giving $R\le11/13$. When $s=3$, the three median gaps contribute a signed sum of three widths to the difference of the distances from any other label to the chosen pair. Its absolute value is at least their sum minus twice the largest width. This gives $R\le1291/1510$, the largest of the three bounds. If one of eleven labels is absent from every five-label shore, deleting it leaves an equally weighted balanced certificate with the same radius, so this estimate also applies. [Proof note on cross-group comparisons](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md)

For eleven fully covered labels with $R>7/8$, counting the labels private to a minimum cover and comparing distances between groups shows that at most five shores suffice. The small-weight cover bound and the preceding distance estimates give $m>3/26$. On $3/26<m\le7/60$ the integer conditions are $13n>3D$ and $15n\le4D$. The order-eleven determinant spectrum and the volume bound leave $103$ parameter ranges. The searches modulo $503$ and $509$ each test $2{,}720{,}638{,}121$ candidates and return the same $2{,}209$ full-rank rows with multiplicity. Reconstructing the five-label shores of half the total weight and checking rank modulo $331$ gives $729$ reduced types. For $728$ types the integer cut certificates cover $393{,}350$ admissible layers. Their largest bound is $22399/25600<7/8$. [Proof note on cross-group comparisons](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md) · [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

For the remaining type $(7^4,6^2,5^2,4,3^2)/60$, the unrestricted layer relaxation attains $7/8$. In ten coordinates, consider the eight candidate shores containing three labels of weight seven, one of weight five and the label of weight four. Record each shore as an edge of the complete bipartite graph $K_{4,2}$, joining its omitted weight-seven label to its chosen weight-five label. On a four-cycle the indicator vectors of one pair of opposite edges have the same sum as those of the other pair. A full-rank choice of ten shores must therefore omit at least one of the eight. Permuting labels of equal weight lets us specify the omitted shore. Keeping the other forty-one candidates leaves $813$ admissible layers, whose certificate gives $240R\le208$, or $R\le13/15$. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

Consequently, $R>7/8$ requires $m>7/60$. On $7/60<m\le2/17$, the endpoint conditions $15n>4D$ and $17n\le5D$ leave $88$ nonempty parameter ranges. Each search, modulo $503$ and modulo $509$, tests $3{,}734{,}772{,}051$ candidates. They return the same $3{,}807$ full-rank rows with multiplicity. Reconstructing each row's five-label shores of half the total weight and checking rank modulo $331$ gives $1{,}277$ reduced types. For $1{,}274$ types, integer cut certificates cover $687{,}520$ labeled layers and give $R\le44799/51200<7/8$. For the weight numerators $(24,23,22,21,20,19,18,16,15,14,12)$, take the heaviest label as the center and distribute unit mass among the others. If every shore separates mass at least $t$ from the center, this much mass lies outside every layer containing the center. The contacts have equal norms, so the total width of the layers containing the center and omitting label $j$ is half the distance between the two points. Averaging over the mass gives $tR\le1/2$. The best separation fraction for these twelve shores is $3/5$, giving $R\le5/6$ for this type. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

The last two types show how the limit of ten coordinates enters the cut bound. For $(4^4,3^4,2^3)/34$, a shore contains either two heavy and three middle labels or three heavy labels, one middle label and one light label. If a heavy pair never occurs in the first kind of shore, the four candidates containing that pair can be removed from the first kind. If all six heavy pairs occur, at most four coordinates remain for the light labels, so some light label belongs to at most one chosen shore. The two cases give $R\le175/204$ and $R\le538/629$. For $(4^4,3^5,2,1)/34$, covering the two light labels takes at least two coordinates. At most eight shores can then use two heavy and three middle labels. Each of those shores omits a pair of middle labels. At least one of the ten pairs is never omitted. Keeping all $75$ candidates allowed by this condition gives $951$ layers and $R\le59/68$. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

Thus $R>7/8$ requires $m>2/17$. On $2/17<m\le9/76$, the conditions $17n>5D$ and $19n\le6D$ leave $63$ nonempty parameter ranges. The two modular searches each test $3{,}523{,}238{,}195$ candidates and return the same $3{,}879$ full-rank rows. Reconstructing the shore ranks modulo $331$ and reducing the weights gives $1{,}365$ types. Integer certificates for $1{,}364$ of these types cover $725{,}596$ labeled layers, each type giving $R\le44799/51200<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

The remaining type has weight numerators $(22,21,20,19,18,17,16,15,14,13,11)$. Ten coordinates omit at least two of its twelve possible shores. Number the shores lexicographically from one. At least one omitted shore has index other than eight. For each of those eleven omissions, choose a center and a distribution on the other labels. Every retained shore then separates at least $26/45$ of the mass from the center. This gives $R\le45/52<7/8$ and excludes the entire interval. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

If $R>7/8$, then $m=A/(2D)>9/76$. Put $k=38A-9D$, so that $m-9/76=k/(76D)$. For $k\ge2$, the bound $D\le320$ makes this increment greater than $1/(76\cdot249)$. For $k=1$, we have $D\equiv21\pmod{38}$. The largest integer in this class below $320$ is $287$, which the order-eleven determinant spectrum excludes. Hence $D\le249$ in this case. It follows that $m\ge59/498$. [Orrick, §6, Table 2](https://doi.org/10.1007/s00184-005-0410-3)

The full-rank condition on the five-label shores raises the minimum further. On $9/76<m\le5/42$, the endpoint conditions $19n>6D$ and $3n\le D$ leave $59$ nonempty ranges. The searches modulo $503$ and $509$ each test $4{,}937{,}612{,}145$ candidates and return the same $5{,}866$ full-rank rows with multiplicity. Checking every row modulo $331$ gives $1{,}978$ reduced weight types. Eleven attain the smallest maximum label weight, $41/346$. On $1{,}969$ types, integer cut certificates cover $1{,}050{,}422$ labeled layers and give $R\le28097/32112<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

Of the nine remaining types, six have full-shore optima strictly below $7/8$ and one has optimum $7/8$. Only $(5^3,4^4,3^3,2)/42$ and $(5^4,4^3,3^2,2^2)/42$ exceed that threshold when all shores are allowed, with optima $37/42$ and $3085/3507$, respectively. Both have maximum label weight $5/42$. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

Order the four groups by decreasing weight. Call a shore mixed if it selects two heavy labels, two middle labels and one light label. In the first type, if a particular heavy pair and light label never occur together on a mixed shore, the remaining $870$ layers give $R\le3568/4095$. A radius above $7/8$ therefore requires at least nine mixed shores, one for each combination of a heavy pair and a light label. The lightest label requires another shore containing three heavy labels, one middle label and itself. These two patterns use all ten coordinates. Assign the values $1,-2,2,-1$ to the four groups. The all-ones row and every shore row annihilate this vector, contradicting full rank.

In the second type, omitting a particular combination of a middle pair and a light label from the mixed shores gives $R\le28661/32760$. Thus at least six mixed shores are needed. Full rank requires another shore containing three heavy and two light labels, since otherwise the same vector lies in the null space. At most three coordinates can cover the two lightest labels, one per coordinate. One of these labels therefore belongs to just one selected shore. Fixing it and that shore leaves $855$ allowed layers and gives $R\le296/341<7/8$.

Consequently, a cloud with $R>7/8$ must have $m>5/42$. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

For $5/42<m\le11/92$, the endpoint conditions are $D<3n$ and $23n\le8D$. The order-eleven determinant spectrum and the volume bound leave $38$ parameter ranges. The searches modulo $503$ and $509$ each test $2{,}466{,}911{,}788$ candidates and return the same $4{,}367$ full-rank rows with multiplicity. Reconstructing the half-weight shores on the original labels and checking the ranks modulo $331$ gives $1{,}724$ normalized weight types. Their integer cut certificates cover $909{,}833$ admissible layers. The largest certified radius bound is $1786/2043<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

This excludes $R>7/8$ with $m\le11/92$. For $11/92<m\le3/25$, the conditions $23n>8D$ and $25n\le9D$ leave $40$ nonempty parameter ranges. The searches modulo $503$ and $509$ each test $3{,}322{,}606{,}595$ candidates and return the same $5{,}505$ full-rank rows with multiplicity. Checking the ranks modulo $331$ on the original labels gives $2{,}239$ normalized weight types. Integer certificates using all shores cover $1{,}188{,}762$ admissible layers. On $2{,}238$ of the types the largest radius bound is $445/509<7/8$.

The remaining type $(6^3,5^3,4^3,3,2)/50$ illustrates how the number of coordinates matters. With all $51$ shores allowed, rational widths and an integer dual certificate give the same optimum $7/8$. A shore with two sixes, one five and two fours has nine possible choices for its sixes and its five. If one choice is missing, the remaining $48$ shores and $852$ layers give $R\le283/325$. A second kind of shore contains three sixes, one five and the sole two. If one of its three choices of five is missing, the remaining $50$ shores and $859$ layers give $R\le971/1120$. Permutations of equal-weight labels make the choices within each kind equivalent. Covering all twelve choices would require twelve coordinates, so in dimension ten this type has $R\le283/325<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

A direct count of the selected shores sharpens the ten-dimensional bound for these weights. The $1{,}235$ integer dual certificates produce $216{,}103$ sets of admissible shores under permutations of equal-weight labels. They cover every choice of ten among the $51$ shores, and their largest radius bound is $587/680$. A rational cloud of eleven points in ten coordinates gives a lower bound. Each point has norm $5677/7002$, the pairwise distances range from $1316/3501$ to $1$, and the column signs balance under the specified contact weights. The ten shores used by this cloud admit $485$ layers. An integer dual for them gives the same radius $5677/7002$, so the cloud attains the optimum for its chosen shores. Over all ten-shore choices the optimum for these weights lies in $[5677/7002,587/680]$. [Coordinates needed for the weights $(6^3,5^3,4^3,3,2)/50$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

For these contact weights, how many balanced sign coordinates do eleven points of diameter one need to attain radius $7/8$? Each coordinate supplies a five-label shore of half the weight. Relabeling the nine omission certificates gives $45$ sets of shores that must all be hit. Six are singletons. The other $45$ shores fall into three groups of $15$, one for each label of weight $6/50$. Assign a shore containing one such label to that label. Assign a shore containing two of them to the missing label.

Restrict just one group and leave all other shores available. Integer duals exclude all $17$ covering orbits that use six shores in the group, so each group needs at least seven. With seven or eight shores, respectively one and fourteen orbits survive this test. Any set of at most $29$ shores can be extended to size $29$ by allowing zero widths. After the six forced shores are removed, the three group sizes must be $(7,7,9)$ or $(7,8,8)$. Fix the representative of the seven-shore orbit in the first group. All ten possibilities with seven in the second group are excluded. With eight in the second group, nine of $209$ possibilities survive. Choosing eight in the third group and imposing all covering conditions leaves $832$ combinations. Each has an integer cut bound strictly below $7/8$. Thus at least $30$ coordinates are needed.

A rational cloud in $30$ coordinates attains this minimum. All eleven points have norm $7/8$, and the pairwise distances range from $19/24$ to $1$. The signs in each column balance under the contact weights, so the weighted mean distance to any center is at least $7/8$. The origin attains this value. [Coordinates needed for the weights $(6^3,5^3,4^3,3,2)/50$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

How much radius does one coordinate cost? For the same contact weights, the optimum in at most $29$ coordinates is $3631/4150=7/8-1/16600$. There are $198$ integer dual certificates for this upper bound. For each certificate retain the shores on which every nonempty subset of either side satisfies the layer inequality. Permuting equal-weight labels produces $34{,}389$ distinct sets of admissible shores. Ordering the three group sizes as above and enumerating their subsets shows that every choice of $29$ shores lies in one of these sets. A rational cloud in $29$ coordinates attains the bound. Each of its eleven points has norm $3631/4150$, the pairwise distances range from $123/166$ to $1$, and the signs in each column balance under the contact weights. [Coordinates needed for the weights $(6^3,5^3,4^3,3,2)/50$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

Removing one more coordinate lowers the optimum to $2887/3300$. For $28$ coordinates, $303$ integer dual certificates yield $54{,}997$ distinct sets of admissible shores, covering every choice. A rational cloud in just $26$ coordinates attains the bound. All eleven points have norm $2887/3300$, and their pairwise distances range from $8/11$ to $1$. Appending one or two zero columns realizes the same radius in $27$ and $28$ coordinates. [Coordinates needed for the weights $(6^3,5^3,4^3,3,2)/50$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

With $25$ coordinates, the optimum falls by another $1/3300$. Here $204$ integer dual certificates produce $36{,}457$ sets of admissible shores covering every choice of $25$ shores. This gives $R_{25}\le481/550$. A rational eleven-point cloud attains the bound in just $24$ coordinates. Its signs balance in each column, and its pairwise distances range from $8/11$ to $1$. Thus $R_{24}=R_{25}=481/550$, and $26$ is the least number of coordinates needed to attain $2887/3300$. [Coordinates needed for the weights $(6^3,5^3,4^3,3,2)/50$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

For $3/25<m\le19/158$, the parameter $n=14A-3D$ satisfies $25n>9D$ and $79n\le29D$. The order-eleven determinant spectrum and the projected-volume bound leave $19$ nonempty parameter ranges. The searches modulo $503$ and $509$ each test $2{,}833{,}375{,}086$ candidates and give the same $2{,}537$ full-rank rows. Recomputing the ranks modulo $331$ on the original labels and reducing the weights gives $1{,}041$ types. Across all $545{,}457$ admissible layers, the largest upper bound from the integer cut certificates is $440/503=7/8-1/4024$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

The same layer inequalities apply on the next two intervals. For $19/158<m\le13/108$, the conditions $79n>29D$ and $27n\le10D$ leave $13$ nonempty parameter ranges. Each modular search tests $2{,}617{,}883{,}448$ candidates, with the same $1{,}815$ full-rank rows. Rechecking their ranks modulo $331$ on the original labels and reducing the weights gives $719$ types. The largest cut bound over their $385{,}008$ admissible layers is $443/507<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

For $13/108<m\le23/191$, we have $27n>10D$ and $191n\le71D$. The determinant spectrum and the projected-volume bound leave only $(D,A)=(245,59),(191,46)$. Each search tests $138{,}297{,}096$ candidates. Only the second pair produces full-rank rows. Its four rows give four weight types with ten half-weight shores each. They have $487,488,494,495$ distinct admissible layers, respectively, and their radius bounds $212/253,421/507,423/506,215/254$ are all below $7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

The interval $23/191<m\le10/83$ has six nonempty parameter ranges. Each modular search tests $493{,}815{,}867$ candidates and returns the same $1{,}526$ full-rank rows. Rechecking the ranks modulo $331$ on the original labels gives $217$ reduced types with maximum weight $33/274$ and $400$ with maximum weight $10/83$. Their certificates cover all $324{,}889$ admissible layers and yield $R\le443/507<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

On $10/83<m\le7/58$, the inequalities $83n>31D$ and $29n\le11D$, together with the determinant spectrum and the projected-volume bound, leave $22$ nonempty parameter ranges. The searches modulo $503$ and $509$ each test $2{,}985{,}275{,}414$ candidates and return the same multiset of full-rank rows. Rechecking these $4{,}168$ rows modulo $331$ on the original labels and removing common factors gives $1{,}767$ weight types. For $1{,}765$ types the integer cut certificates cover $935{,}451$ admissible layers, with largest upper bound $114625/131069<7/8$. For the weights $(21,21,20,19,18,16,14,13,12,11,9)/174$, rational layer widths and an integer dual on all $17$ shores give the same relaxation optimum $12509/15206<7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

The remaining weight type $(7^2,6^3,5^3,4^2,3)/58$ shows why the number of coordinates matters. Allowing all $44$ shores gives a relaxation optimum of $51/58>7/8$. Count the labels of weights $7,6,5,4,3$ on a five-label shore, in that order. The five possible patterns are $(1,2,2,0,0)$, $(1,3,0,1,0)$, $(2,0,3,0,0)$, $(2,1,1,1,0)$ and $(2,2,0,0,1)$. For example, the first pattern has six ways to choose its one label of weight $7$ and its two labels of weight $6$. If all shores with a specified choice are missing, an integer dual on the remaining shores gives $R\le26555/30798$. Exceeding this value therefore requires at least six distinct shores of the first pattern alone.

For each pattern, allow all shores of the other four patterns and classify the choices of up to three shores of the given pattern under permutations of equal-weight labels. The $68$ representatives cover $2{,}001$ labelled subsets. Each integer dual can be checked layer by layer on the original labels. Together with the duals for missing choices, they show that $R>26555/30798$ requires at least $(6,1,0,4,1)$ shores of the respective patterns. Each coordinate selects a single five-label shore, so at least twelve coordinates are needed. In ten or eleven dimensions this weight type therefore has $R\le26555/30798<7/8$. The same certificates show that $R\ge7/8$ requires at least $(6,4,1,6,2)$ shores, hence at least nineteen coordinates. [Coordinates needed for the weights $(7^2,6^3,5^3,4^2,3)/58$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-58.md)

Attaining the full optimum $51/58$ requires all three shores of the last pattern, since two give $R\le33113/37816<51/58$. The five patterns now require at least twenty coordinates in total. A rational cloud of eleven points in twenty coordinates attains the bound. Each point has norm $51/58$, the diameter is $1$, and the signs in each column balance the contact weights, so the origin is an optimal center. [Coordinates needed for the weights $(7^2,6^3,5^3,4^2,3)/58$](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-58.md)

On $7/58<m\le18/149$, the inequalities $29n>11D$ and $149n\le57D$, the determinant spectrum and the projected-volume bound leave six parameter ranges. The searches modulo $503$ and $509$ each test $961{,}864{,}569$ candidates and return the same $168$ full-rank rows. Checking their ranks modulo $331$ on the original labels gives $2,25,141$ types with maximum weight $25/207,43/356,18/149$, respectively. The integer cut certificates on all $82{,}349$ admissible layers give $R\le27/31=7/8-1/248$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

On $18/149<m\le15/124$, the inequalities $149n>57D$ and $31n\le12D$, the determinant spectrum and the projected-volume bound leave $13$ nonempty parameter ranges. The searches modulo $503$ and $509$ each test $863{,}417{,}289$ candidates and return the same $3{,}795$ full-rank rows with multiplicity. Rechecking their ranks modulo $331$ on the original labels and reducing the weights gives $1{,}548$ types with $818{,}883$ admissible layers in total. For $1{,}547$ types, the largest upper bound from the integer cut certificates is $111/127<7/8$. The $495$ admissible layers for the remaining type $(29,29,28,27,25,24,23,21,13,11,10)/240$ give $R\le7/8$. [Weight types and cut certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) On all eleven shores of this last type, a sharper integer dual gives $R\le49/64$. A rational cloud of eleven points using ten of these shores attains equality, so $49/64$ is the exact radius for this weight type in ten coordinates. [Weight types that need ten coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

Thus $R>7/8$ requires $A/D>15/62$. If also $A/D<53/219$, then $s=62A-15D$ and $t=53D-219A$ are positive integers. The identity $D=219s+62t\le320$ forces $s=t=1$, hence $D=281$. The normalized order-eleven determinant spectrum skips from $280$ to $282$. Consequently $m=A/(2D)\ge53/438$ and $R\le1-m\le385/438$. Compactness and the finite intersection property for closed balls extend the bound to bounded clouds.

<a id="prob-appe-l1-jung-ten-exact"></a>

The remaining segment $53/438\le m<1/8$ contains only finitely many weight types, so all of them can be listed. The integers $2D\alpha_i$ sum to $D$ on every selected shore. Remove their common factor and write the weights as $\alpha_i=w_i/(2N)$, where $w_1\ge\cdots\ge w_{11}$ are positive integers with no common factor and the numerators on every selected shore sum to $N$. Then $N$ divides $D$, and the maximal determinant $320\cdot2^{10}$ of a sign matrix of order eleven gives $N\le320$. In the projected-volume inequality $h$ depends only on the ratios of the weights, so $D$ on the left may be replaced by $N$. Every label lies on some shore, and the other four numerators on that shore sum to at most $w_1+w_2+w_3+w_4$, so $w_i\ge N-(w_1+w_2+w_3+w_4)$. For each $N\le320$, list the integer vectors satisfying these conditions and require that the five-label shores with numerator sum $N$, together with the all-one row, have rank eleven. Exactly $54{,}152$ weight types remain on this segment, and the largest $N$ among them is $270$.

For $54{,}150$ of these types a single integer cut certificate valid on all shores gives $R\le7/8$. The certificates for the other two, $(8^2,7^3,6^2,5^2,4,3)/66$ and $(11^2,10,9^2,8^2,7^2,5^2)/90$, use the number of coordinates. An integer dual is valid only for the shores whose layer inequalities it satisfies. To exceed $7/8$, the ten coordinates must therefore include at least one shore on which that dual fails. Take finitely many duals together with their images under permutations of equal-weight labels. No choice of ten shores meets all the resulting failure sets, so these two types also satisfy $R\le7/8$ in dimension ten.

**Theorem (a computer-assisted proof: a manual reduction, plus finite certificates checked in exact integer arithmetic by programs that share no code; the reduction cites the maximal determinant $320\cdot2^{10}$ of a sign matrix of order eleven).** The exact value in dimension ten is

$$
J(\ell_1^{10})=\frac78 .
$$

The argument has three branches. Suppose a finite cloud of diameter at most $1$ has radius $R>7/8$. Every label has weight at most $1-R<1/8$ and every sign class has weight $1/2$, so each class has at least five labels and there are ten or eleven contact labels.

In the first branch there are ten labels, five positive and five negative in every column. Let $c_{ij}$ be the number of coordinates in which labels $i,j$ have opposite signs, let $\Delta_{ij}=1-\|y_i-y_j\|_1\ge0$, let $h_U$ be the width of the layer $U$, and let $b=|U|\le5$. The signs of each column sum to zero over the ten labels, so the sign quadratic form of column $k$ satisfies $-\sum_{i<j}s_{i,k}s_{j,k}\|y_i-y_j\|_1=\sum_U h_U\bigl(\sum_{i\in U}s_{i,k}\bigr)^2$. Sum over the ten columns. A layer $U$ contributes $b^2h_U$ in its own column, and when $b$ is odd it contributes at least $h_U$ in each of the other nine. Since $\sum_{i<j}c_{ij}=250$, this gives

$$
50+\sum_{i<j}(10-2c_{ij})\Delta_{ij}\ \ge\ \sum_U h_U\bigl(b^2+9\cdot\mathbf 1_{2\nmid b}\bigr).
$$

If every $c_{ij}\ge4$, the left side is at most $50+2\sum_{i<j}\Delta_{ij}=140-2\sum_U h_U\,b(10-b)$. Add $\tfrac45$ times the inequality $\sum_U h_U\,b(10-b)\le45$. The coefficient of each $h_U$ is then at least $\tfrac{104}5b$, while $\sum_U h_U b=10R$, so $208R\le176$ and $R\le11/13$. If some pair of labels has opposite signs in at most three columns, every other column puts the pair on one side. When there are fewer than three such columns, add arbitrary five-five splits separating the pair to make three. Up to permutations of the other eight labels, the three splits have $57$ ordered positions. Each position has an integer dual that allows all $56$ splits keeping the pair together, and each gives $R\le0.8477$.

In the second branch there are eleven labels, one of which lies on no selected shore. It belongs to the side with six labels in every column. Delete it. The other ten labels split five against five in every column, equal weights still balance the signs, every point still has norm $R$, and the first branch applies.

In the third branch the selected shores cover all eleven labels. Repeating the enumeration from $m=1/11$ gives $15{,}781$ types with $m<53/438$. Four of them have $m\le3/28$, and on every other segment the number of types agrees with the counts above. Together with the last segment there are $69{,}933$ types. Duals valid on all shores exclude $69{,}918$ of them directly. The other fifteen use the restriction to at most ten coordinates, and all satisfy $R\le7/8$.

All three branches contradict $R>7/8$. Finite clouds therefore have radius at most $7/8$, and compactness extends the bound to bounded clouds. Padding the Sylvester cloud with zeros places it in dimension ten and gives the opposite inequality.

Thus $J(\ell_1^d)=7/8$ for $d=7,8,9,10$. For $d=11$ a Hadamard matrix of order twelve attains the general bound $d/(d+1)$, and the constant rises to $11/12$. Substituting $q=7/8$ in the chordal extension lowers the edge residual bound for chordal reconstruction in dimension ten to $q/(1-q)=7$, the same as in dimensions eight and nine. This residual bound depends on the same computer-assisted proof as the exact value in dimension ten. The frozen bounds in dimension ten remain $25/28$ and $25/3$.

## E.8.1.19.6 The exact values in dimensions twelve and thirteen {#sec-appe-l1-jung-twelve-thirteen}

Pad the eleven-dimensional Hadamard cloud with zeros and the ratio of radius to diameter is still $11/12$. Can one or two extra coordinates raise it? In dimensions twelve and thirteen they cannot.

**Exact values (`manual derivation`).** One has

$$
J(\ell_1^{11})=J(\ell_1^{12})=J(\ell_1^{13})=\frac{11}{12}.
$$

More generally, $J(\ell_1^{4k+1})\le1-\frac1{4k}$ for every integer $k\ge2$. If a Hadamard matrix of order $4k$ exists, then $J(\ell_1^{4k-1})=J(\ell_1^{4k})=J(\ell_1^{4k+1})=1-\frac1{4k}$.

Dimension twelve only needs a count of labels. Suppose a finite cloud of diameter at most $1$ has radius $R>11/12$. The contact configuration of E.8.1.19.1 has at most thirteen labels, each of weight at most $1-R<1/12$. In every coordinate the positive and negative shores each have weight $1/2$, while any six labels have total weight below $1/2$, so each shore has at least seven labels. The two shores then have at least fourteen labels together, a contradiction. The same count gives $J(\ell_1^{2h})\le1-\frac1{2h}$ in every even dimension: if $R>1-\frac1{2h}$, each shore has at least $h+1$ labels, and the total exceeds the maximum $2h+1$.

Dimension thirteen allows fourteen labels, so the count alone is no longer contradictory, but it forces every coordinate to split the labels exactly seven against seven. The estimate for even splits in E.8.1.19.1 now applies with $h=7$ and $d=13$. Here $c=1+48/13=61/13\le7$, hence

$$
R\le\frac{49}{49+61/13}=\frac{637}{698}<\frac{11}{12},
$$

contradicting $R>11/12$.

The general case $d=4k+1$ works in the same way. Put $h=2k+1\ge5$, so that $d=2h-1$ and $1-\frac1{4k}=1-\frac1{2h-2}$. If $R>1-\frac1{2h-2}$, every label has weight below $\frac1{2h-2}$, so each shore has at least $h$ labels. There are at most $2h$ labels, so every coordinate splits them evenly. In the estimate for even splits $c=1+\frac{h^2-1}{2h-1}$, and

$$
h-c=\frac{(h-1)(h-2)}{2h-1}\ge0,\qquad
(2h-3)c-h^2=\frac{2(h^2-5h+3)}{2h-1}>0,
$$

where the second inequality uses $h\ge5$. It is equivalent to $\frac{h^2}{h^2+c}<1-\frac1{2h-2}$, which contradicts the lower bound on $R$. Compactness extends the upper bound from finite to bounded clouds. The upper bounds in the lower dimensions follow by zero padding, because projecting the center back to the original coordinates does not increase distances. The reverse inequalities come from the cloud of a Hadamard matrix of order $4k$ and its zero paddings. For $k=3$ a Hadamard matrix of order $12$ exists, which gives the three equalities above. For $k=4$ the Sylvester matrix gives $J(\ell_1^{15})=J(\ell_1^{16})=J(\ell_1^{17})=15/16$.

These results are known in the literature. According to Li's introduction, Dol'nikov proved the upper bound in even dimensions and the equality criterion through Hadamard matrices, which together give the equalities in dimensions $4k-1$ and $4k$. The upper bound and the equality in dimension $4k+1$ are due to Li, who also covers $k=1$, that is, dimension five. [Dol'nikov, 1987](https://doi.org/10.1007/BF01138311) · [Li, 2026, Theorem 1.1 and Corollary 1.2](https://arxiv.org/abs/2610.14055)

Substituting $q=11/12$ in the chordal extension gives the edge residual bound $q/(1-q)=11$ for chordal reconstruction in dimensions eleven, twelve and thirteen. In dimension fourteen there can be fifteen labels, and neither argument suffices. The padded Hadamard cloud and [@thm-appe-l1-jung-even] give

$$
\frac{11}{12}\le J(\ell_1^{14})\le Q_{7,1/10}=\frac{130299}{140630}<0.92654,
$$

and this upper bound can still be lowered.

## E.8.1.19.7 Dimension fourteen and a quadratic saving {#sec-appe-l1-jung-fourteen}

Dimension fourteen allows a contact certificate with fifteen labels, while each shore needs only seven. How much radius can this one spare label buy? Write

$$
u_h=\frac{4h^2-2h-1+\sqrt{12h^2-12h+1}}{8h(h^2-1)} .
$$

**Upper bound (`manual derivation`).** For every odd $h\ge7$, $J(\ell_1^{2h})\le1-u_h$. In particular,

$$
\frac{11}{12}\le J(\ell_1^{14})\le1-\frac{181+\sqrt{505}}{2688}<0.924304 .
$$

Moreover, if a finite cloud of diameter at most $1$ in dimension fourteen has radius above $11/12$, then each of its contact configurations in the sense of E.8.1.19.1 has exactly fifteen labels, every coordinate splits them seven against eight, and every label lies on the side of seven in at least one coordinate.

The lower bound is the padded Hadamard cloud of order twelve. The number $u_h$ is the larger root of $p(u)=4h(h^2-1)u^2-(4h^2-2h-1)u+(h-1)$. With $u=\frac1{2h}+v$,

$$
p(u)=4h(h^2-1)v^2+(2h-3)v-\frac1{2h}.
$$

Hence $p\bigl(\frac1{2h}\bigr)<0$, while $p\bigl(\frac1{2h-2}\bigr)=\frac3{2(h-1)}>0$, so $\frac1{2h}<u_h<\frac1{2h-2}$. Expanding gives $u_h=\frac1{2h}+\frac{\sqrt3-1}{4h^2}+O(h^{-3})$, whereas $Q_{h,\kappa}$ gains only order $h^{-3}$ beyond $\frac1{2h}$. For every odd $h\ge7$ one has $1-u_h<Q_{h,1/4}<Q_{h,1/10}$: take $v=\frac1{2h(h^2-h-1)}+\frac1{4h^3}$, which is below $\frac{0.85}{h^3}$ for $h\ge7$, and substitution gives $p<0$.

Let a finite cloud of diameter at most $1$ have radius $R>1-\frac1{2h-2}$ and put $u=1-R$. Every label has weight at most $u<\frac1{2h-2}$, and $h-1$ labels weigh less than $1/2$, so each shore has at least $h$ labels. There are at most $2h+1$ labels, hence $2h$ or $2h+1$ of them. Use the layers of E.8.1.19.5: $h_U$ is the width of the layer $U$, every $U$ is contained in one side of some coordinate, every label $i$ satisfies $\sum_{U\ni i}h_U=R$, and the distance of two points is the total width of the layers containing exactly one of them.

**$2h$ labels.** Every coordinate splits them evenly. Let $c_{ij}$ be the number of coordinates in which labels $i,j$ have opposite signs, $\Delta_{ij}=1-\|y_i-y_j\|_1\ge0$, and $b=|U|\le h$. Add the sign quadratic forms of all coordinates. The layer $U$ contributes $b^2h_U$ in its own coordinate and, for odd $b$, at least $h_U$ in each of the other $2h-1$ coordinates, so

$$
2h^2+\sum_{i<j}(2h-2c_{ij})\Delta_{ij}\ \ge\ \sum_U h_U\bigl(b^2+(2h-1)\mathbf 1_{2\nmid b}\bigr).
$$

The sign vectors are distinct, so $c_{ij}\ge1$, and $\sum_{i<j}\Delta_{ij}=h(2h-1)-\sum_Uh_Ub(2h-b)$. After substitution, the coefficient of $h_U$ divided by $b$ equals $b+(2h-2)(2h-b)$, plus $\frac{2h-1}b$ for odd $b$, and it is smallest at $b=h$: each time $b$ drops by one the first two terms grow by $2h-3$, while the odd term is only $\frac{2h-1}h<2$ at $b=h$ and grows as $b$ decreases. This is where $h$ must be odd. Since $\sum_Uh_Ub=2hR$,

$$
R\le\frac{h(2h^2-2h+1)}{(2h-1)(h^2+1)} .
$$

The right-hand side is below $1-\frac1{2h-2}$, because this is equivalent to $h^2-6h+3>0$. So this case does not occur. For $h=7$ the right-hand side is $\frac{119}{130}<\frac{11}{12}$.

**$2h+1$ labels.** In every coordinate one shore has exactly $h$ labels. Call it $S$. Its complement has $h+1$ labels. If some label lies in none of the sets $S$, delete it. The remaining $2h$ labels are split evenly in every coordinate, their sign vectors are still distinct and their norms are still $R$, which is the previous case. So the sets $S$ may be assumed to cover all labels.

From $hu\ge\frac12$ we get $\lambda=hu-\frac12\ge0$. If $\lambda=0$, every weight in every $S$ equals $u$, and by covering all weights equal $u=\frac1{2h}$, so they do not sum to $1$. Hence $\lambda>0$. Put $e_i=(u-\alpha_i)/\lambda\ge0$. On every $S$ one has $\sum_{i\in S}e_i=1$, so $e_i\le1$ by covering. The total is

$$
E=\sum_ie_i=\frac{(2h+1)u-1}{hu-\frac12},
$$

and $u\le\frac1{2h-2}$ is equivalent to $E\ge3$. Put $f_i=1-e_i\in[0,1]$, and for a set $U$ of labels let $e(U)$ and $f(U)$ be the corresponding sums, so that $e(U)+f(U)=|U|$.

The layers containing both $i$ and $j$ have total width $R-\frac12\|y_i-y_j\|_1\ge R-\frac12$. Summing with the weights $f_j\ge0$,

$$
\sum_Uh_U|U|f(U)\ \ge\ (2h+1-E)\bigl((2h+1)R-h\bigr).
$$

On the other hand, let

$$
a=h-\frac{h+2-E}{hE-2h-1},\qquad c=\frac{(h-1)(h+2-E)}{hE-2h-1}.
$$

Then every layer satisfies $|U|f(U)\le a f(U)+c\,e(U)$, for the following reason. On $S$ one has $(f,e)=(h-1,1)$, on its complement $(f,e)=(h+2-E,E-1)$, and direct substitution gives equality at both. From $f\ge0$ on the complement we get $E\le h+2$, and $E\ge3$ gives $c\ge0$ and $a\ge h-1\ge h+2-E$. The difference $(f+e)f-af-ce$ is convex in $f$ and linear in $e$, so on the rectangle $0\le f\le f^*$, $0\le e\le e^*$ its maximum is attained at a corner, where $(f^*,e^*)$ is one of the two pairs above. The values at the four corners are $0$, $-ce^*$, $f^*(f^*-a)$ and $0$, none of them positive.

Sum over the layers, using $\sum_Uh_Uf(U)=R(2h+1-E)$ and $\sum_Uh_Ue(U)=RE$, and add the two equalities at $S$ and at its complement. This gives

$$
(2h+1-E)\bigl((2h+1)R-h\bigr)\le R\bigl[h(h-1)+(h+1)(h+2-E)\bigr],
$$

that is, $R(2h^2+2h-1-hE)\le h(2h+1-E)$. Insert $E$ and $R=1-u$ and multiply by $\lambda$: this is exactly $p(u)\ge0$. Since $u>\frac1{2h}$ and $p\bigl(\frac1{2h}\bigr)<0$, it follows that $u\ge u_h$. Compactness extends the result to bounded clouds. This completes the proof. The oddness of $h$ cannot be dropped: if $h$ is even and a Hadamard matrix of order $2h$ exists, E.8.1.19.6 gives $J(\ell_1^{2h})=1-\frac1{2h}>1-u_h$.

How far down can the bound for fifteen labels go if one looks only at the splits seven against eight and ignores the number of coordinates? There is an example with fifteen points in $\ell_1^{44}$ (`manual derivation`). Let $B_0,\dots,B_{10}$ be the eleven translates of the nonzero squares $\{1,3,4,5,9\}$ modulo $11$. Any two residue classes are separated by exactly six of them. Take eleven points corresponding to the residue classes modulo $11$ and four light points. The coordinates are labeled by a translate $B_b$ together with a light point $l$, forty-four in all. The six residue classes outside $B_b$ take the value $77$, the point $l$ takes the value $90$, and the other eight points take the value $-66$. Every point has norm $3168$, and any two points are at distance $3432$. Give each of the eleven points weight $2$ and each of the four light points weight $1$. The signs of every column balance, so the weighted mean distance from any center to the points is at least $3168$, with equality at the origin. The ratio of radius to diameter is exactly $\frac{3168}{3432}=\frac{12}{13}$. Every coordinate splits seven against eight, and every label lies on some side of seven. An argument that pushes the bound in dimension fourteen below $12/13$ must therefore use the fact that there are only fourteen coordinates. Whether $J(\ell_1^{14})$ equals $11/12$ is undetermined. None of the derivations above is formalized, and none is counted as Lean-verified.
