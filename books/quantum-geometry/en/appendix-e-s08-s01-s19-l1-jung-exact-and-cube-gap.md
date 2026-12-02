# E.8.1.19 Exact $\ell_1$ Jung Constants and Cubic Chordal Gaps {#sec-appe-l1-jung-exact-cube-gap}

How large a ball is needed to enclose a cloud of diameter at most $1$ in real $\ell_1^d$? In dimensions eight and nine the exact Jung constant is $7/8$. In dimension ten the frozen upper bound is $25/28$. The contact weights give a written improvement to $158/177$. In dimension $2h$ with odd $h\ge7$, the sign partitions of the contact points give a cubic improvement. The radius estimates can then control the edge residuals left by triangle defects on a chordal graph. [Hull radii and chordal reconstruction](appendix-e-s08-s01-s15-universal-lp-hull-proj-gap.md#sec-appe-universal-lp-hull-proj-gap)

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

## E.8.1.19.5 The open problem in dimension ten

A diameter bound constrains how much weight a contact point can carry. Put a minimum enclosing center at the origin. Choose contact points $y_i$ of norm $R$, norming signs $s_i\in\{\pm1\}^{10}$ and positive weights $\alpha_i$ with $\sum_i\alpha_i=1$ and $\sum_i\alpha_i s_i=0$. For each $j$ this gives $R=\sum_i\alpha_i s_i\cdot(y_i-y_j)\le1-\alpha_j$. Thus a gap in the possible values of the largest weight can exclude an entire range of candidate radii.

Consider a minimal certificate with eleven labels. Suppose that the smaller sign class in each coordinate contains five labels and that these ten classes, called shores, cover all eleven labels. Each shore has weight $1/2$. Its indicator is one row of an integer matrix $B$ whose first row consists of ones. Minimality makes $B$ invertible, since an affine dependence of the signs would allow one weight to be reduced to zero while preserving balance. In this setting the first possible maximum weight above $3/28$ is $4/37$.

To see the size of the finite calculation, write $D=|\det B|$. Subtract $5/11$ of the first row from each shore row. Each centered row has squared norm $30/11$, so Hadamard's inequality gives $D\le\sqrt{11}(30/11)^5<501$. By Cramer's rule $a_i=2D\alpha_i$ is an integer. Set $n=14\max_i a_i-3D$, $b_i=\max_j a_j-a_i$ and $K=(D+5n)/14$. The $b_i$ sum to $K$ on every shore and to $5K-n$ overall. Coverage gives $0\le b_i\le K$, and some $b_i$ is zero. A maximum weight strictly between the two endpoints requires $0<37n<D$.

There is a second volume test before the rank calculation. For $S=11\sum_i b_i^2-(5K-n)^2$, the squared projection of each centered row onto the direction of the centered $b$ is $h=D^2/(11S)$. Indeed its scalar product with the centered $b$ is $K-5(5K-n)/11=-D/11$. The ten projections have total squared length $10h$. In the other nine orthogonal directions the total is $10(30/11-h)$. Applying Hadamard's inequality to the columns in this basis and bounding the product of the nine squared norms by their mean to the ninth power gives

$$
D^2\le 110h\left[\frac{10}{9}\left(\frac{30}{11}-h\right)\right]^9.
$$

After sorting the labels, the sum and volume tests leave $1{,}291{,}927$ integer profiles in the open gap. For each profile, collect all five-element subsets with sum $K$. Their indicators together with the all-ones row always have rank below eleven. Reduction modulo $503$ suffices because any nonsingular choice of ten shore rows and the all-ones row has determinant of magnitude at most $500$. At the endpoint the weights $(8,8,8,8,7,7,7,6,5,5,5)/74$ admit ten independent shores together with the all-ones row and cover every label. This realizes the balance equations. A cloud with maximum weight above $3/28$ in this class must have $R\le1-4/37=33/37$. [Exact enumeration and endpoint witness](../assets/jung-five-shore-weights.mjs)

The other contact types require distance information. Write $\delta=25/28-R$. In the remaining four-saturated-label case, replace same-sign coordinates of the saturated points by their group means. A pair's distance on opposite-sign coordinates initially lies in $[1-14\delta,1]$. Tracking the change only on the three-point side bounds the difference of two group widths by $11(14\delta)/3$. One group has just one positive-width coordinate. Comparing the other three groups with it gives $3/14\le1062\delta$. The six-saturated-label and six-shore estimates also exclude $\delta<1/4956$. Together with the weight gap and the reduction for fewer contacts, this gives the written upper bound $25/28-1/4956=158/177$. The frozen ten-dimensional upper bound in [@thm-appe-l1-jung-bounded-ten] is $25/28$. [Distance estimates and proof for all contact types](https://github.com/the-omega-institute/trureturing-books/issues/6020#issuecomment-7355459320)

::: {.problem #prob-appe-l1-jung-ten-exact title="Determine the Jung constant of $\ell_1^{10}$"}
What is the exact value of $J(\ell_1^{10})$? The known interval satisfies

$$
\frac78\le J(\ell_1^{10})\le\frac{158}{177}<\frac{25}{28}.
$$

The Sylvester cloud witnesses the lower endpoint. The weight and distance estimates above give the upper endpoint of this interval. The exact values in dimensions eight and nine are both $7/8$, and the even-dimensional caps for odd half-dimension are $Q_{h,\kappa}$. The chordal residual caps are $7$ in dimensions eight and nine, $25/3$ in dimension ten, and $Q_{h,\kappa}/(1-Q_{h,\kappa})$ for the corresponding even dimensions.
:::
